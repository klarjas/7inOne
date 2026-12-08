// Private shop inventory («ស្តុក») — free for verified shops. Never shown publicly.
// Tables: supabase/migrations/20261208120000_shop_inventory.sql, 20261208140000_shop_team.sql
// Every stock change goes through inventory_apply_movement() so it is atomic and logged.
// A request works on the caller's own shop, or — with the x-shop-id header — on a shop where the
// caller is an active team member; each route then checks that member's permissions.
import { randomBytes } from 'node:crypto';

const MAX_LOCATIONS = 10;
const MAX_ITEMS = 5000;
const REASONS = new Set(['in', 'out', 'adjust']);
const ITEM_FIELDS = 'id,name,sku,barcode,category,cost_price,sell_price,low_stock_at,supplier,note,image_url,product_id,created_at,updated_at';
export const SHOP_PERMISSIONS = ['stock_view', 'stock_edit', 'product_edit', 'product_delete', 'cost_view', 'locations', 'team'];
const MEMBER_ROLES = new Set(['manager', 'stock', 'seller', 'custom']);
const MAX_MEMBERS = 20;
const INVITE_DAYS = 7;

export function registerInventoryRoutes(app, { supabase, authenticate, upload, uploadToTelegram, imageUploadError, deleteTelegramMessage, mediaProxyUrl, clean, fail }) {
  // Which shop, and what may this person do there? Verified shops only.
  const resolveShop = async (req, res, next) => {
    try {
      const requested = clean(req.get('x-shop-id'), 60);
      const { data: own } = await supabase.from('vendors').select('id,user_id,status,store_name').eq('user_id', req.user.id).maybeSingle();
      if (!requested || requested === own?.id) {
        if (!own) return res.status(403).json({ error: 'Open a shop to use inventory.', code: 'no_shop' });
        if (own.status === 'blocked') return fail(res, 403, 'This shop is blocked.');
        if (own.status !== 'approved') return res.status(403).json({ error: 'Inventory is free for verified shops. Verify your shop to use it.', code: 'not_verified' });
        Object.assign(req, { vendor: own, shopRole: 'owner', perms: new Set(SHOP_PERMISSIONS), allowedLocs: null });
        return next();
      }
      const { data: member } = await supabase.from('shop_members').select('id,role,permissions,locations,vendors(id,user_id,status,store_name)')
        .eq('vendor_id', requested).eq('user_id', req.user.id).eq('status', 'active').maybeSingle();
      if (!member || member.vendors?.status !== 'approved') return res.status(403).json({ error: 'You no longer have access to this shop.', code: 'no_access' });
      Object.assign(req, { vendor: member.vendors, shopRole: member.role, memberId: member.id, perms: new Set(member.permissions || []), allowedLocs: member.locations?.length ? member.locations : null });
      return next();
    } catch (error) {
      console.error('Inventory shop check failed:', error.message);
      return fail(res, 500, 'Could not open inventory.');
    }
  };
  const need = perm => (req, res, next) => req.perms.has(perm) ? next() : res.status(403).json({ error: "You don't have permission for this.", code: 'forbidden' });
  const guard = [authenticate, resolveShop, need('stock_view')];
  const locAllowed = (req, id) => !req.allowedLocs || req.allowedLocs.includes(id);
  // A member without «cost_view» never receives cost prices.
  const shapeItem = (req, item) => req.perms.has('cost_view') ? item : { ...item, cost_price: null };

  const money = value => {
    if (value === undefined || value === null || value === '') return null;
    const n = Number(value);
    if (!Number.isFinite(n) || n < 0 || n > 1e9) return undefined;
    return Math.round(n * 100) / 100;
  };
  const count = (value, max = 10_000_000) => {
    const n = Number(value);
    return Number.isInteger(n) && n >= 0 && n <= max ? n : undefined;
  };
  const rpcError = (res, error) => {
    const msg = String(error?.message || '');
    if (msg.includes('inventory_not_enough_stock')) return fail(res, 400, 'Not enough stock for this change.');
    if (msg.includes('inventory_item_not_found')) return fail(res, 404, 'Item not found.');
    if (msg.includes('inventory_location_not_found')) return fail(res, 404, 'Location not found.');
    console.error('Inventory movement failed:', msg);
    return fail(res, 500, 'Could not update stock.');
  };
  const uniqueError = (res, error) => {
    if (error?.code === '23505') return fail(res, 409, 'Another item already uses this barcode or SKU.');
    console.error('Inventory item save failed:', error?.message);
    return fail(res, 500, 'Could not save the item.');
  };
  const move = (req, itemId, locationId, delta, reason, note) => supabase.rpc('inventory_apply_movement', {
    p_vendor: req.vendor.id, p_item: itemId, p_location: locationId, p_delta: delta, p_reason: reason, p_note: note || null, p_actor: req.user.id
  });

  async function locationsFor(vendorId) {
    let { data, error } = await supabase.from('inventory_locations').select('id,name,sort_order').eq('vendor_id', vendorId).order('sort_order').order('created_at');
    if (error) throw error;
    if (!data.length) {
      // First visit: every shop starts with one location, «ហាង».
      const created = await supabase.from('inventory_locations').insert({ vendor_id: vendorId, name: 'ហាង', sort_order: 0 }).select('id,name,sort_order').single();
      if (created.error) throw created.error;
      data = [created.data];
    }
    return data;
  }
  async function itemFor(req, id) {
    const { data } = await supabase.from('inventory_items').select('id,image_message_id').eq('id', id).eq('vendor_id', req.vendor.id).eq('archived', false).maybeSingle();
    return data;
  }
  function itemValues(body) {
    const values = {
      name: clean(body.name, 160),
      sku: clean(body.sku, 64) || null,
      barcode: clean(body.barcode, 64).replace(/\s+/g, '') || null,
      category: clean(body.category, 60) || null,
      supplier: clean(body.supplier, 120) || null,
      note: clean(body.note, 1000) || null,
      cost_price: money(body.cost_price),
      sell_price: money(body.sell_price),
      low_stock_at: body.low_stock_at === undefined || body.low_stock_at === '' ? 0 : count(body.low_stock_at, 1_000_000)
    };
    if (values.name.length < 1) return { error: 'Enter the item name.' };
    if (values.cost_price === undefined || values.sell_price === undefined) return { error: 'Prices must be numbers of 0 or more.' };
    if (values.low_stock_at === undefined) return { error: 'The low-stock level must be a whole number of 0 or more.' };
    return { values };
  }
  async function attachImage(file, values) {
    if (!file) return null;
    const invalid = imageUploadError(file);
    if (invalid) throw Object.assign(new Error(invalid), { status: 400 });
    const media = await uploadToTelegram(file);
    Object.assign(values, { image_file_id: media.fileId, image_message_id: media.messageId, image_url: mediaProxyUrl(media.fileId) });
    return media;
  }

  // Everything the page needs in one call: locations, items with stock per location, categories.
  app.get('/api/inventory', ...guard, async (req, res) => {
    try {
      const locations = (await locationsFor(req.vendor.id)).filter(l => locAllowed(req, l.id));
      const { data: items, error } = await supabase.from('inventory_items').select(ITEM_FIELDS + ',inventory_levels(location_id,on_hand,unavailable)')
        .eq('vendor_id', req.vendor.id).eq('archived', false).order('name').limit(MAX_ITEMS);
      if (error) throw error;
      const shaped = (items || []).map(({ inventory_levels: levels, ...item }) => ({
        ...shapeItem(req, item), levels: Object.fromEntries((levels || []).filter(l => locAllowed(req, l.location_id)).map(l => [l.location_id, { on_hand: l.on_hand, unavailable: l.unavailable }]))
      }));
      const categories = [...new Set(shaped.map(i => i.category).filter(Boolean))].sort();
      res.set('Cache-Control', 'no-store');
      const me = { role: req.shopRole, is_owner: req.shopRole === 'owner', permissions: [...req.perms], shop: { id: req.vendor.id, store_name: req.vendor.store_name } };
      return res.json({ data: { locations, items: shaped, categories, me } });
    } catch (error) {
      console.error('Inventory load failed:', error.message);
      return fail(res, 500, 'Could not load inventory.');
    }
  });

  app.post('/api/inventory/locations', ...guard, need('locations'), async (req, res) => {
    const name = clean(req.body?.name, 60);
    if (!name) return fail(res, 400, 'Enter a location name.');
    const { count: n } = await supabase.from('inventory_locations').select('id', { count: 'exact', head: true }).eq('vendor_id', req.vendor.id);
    if ((n || 0) >= MAX_LOCATIONS) return fail(res, 400, 'A shop can have up to 10 locations.');
    const { data, error } = await supabase.from('inventory_locations').insert({ vendor_id: req.vendor.id, name, sort_order: n || 0 }).select('id,name,sort_order').single();
    if (error) return fail(res, 500, 'Could not add the location.');
    return res.status(201).json({ data });
  });
  app.patch('/api/inventory/locations/:id', ...guard, need('locations'), async (req, res) => {
    const name = clean(req.body?.name, 60);
    if (!name) return fail(res, 400, 'Enter a location name.');
    const { data, error } = await supabase.from('inventory_locations').update({ name }).eq('id', req.params.id).eq('vendor_id', req.vendor.id).select('id,name,sort_order').maybeSingle();
    if (error || !data) return fail(res, 404, 'Location not found.');
    return res.json({ data });
  });

  app.post('/api/inventory/items', ...guard, need('product_edit'), upload.single('image'), async (req, res) => {
    let media = null;
    try {
      const { values, error: invalid } = itemValues(req.body || {});
      if (invalid) return fail(res, 400, invalid);
      const { count: n } = await supabase.from('inventory_items').select('id', { count: 'exact', head: true }).eq('vendor_id', req.vendor.id).eq('archived', false);
      if ((n || 0) >= MAX_ITEMS) return fail(res, 400, 'Inventory is limited to 5000 items.');
      let stock = [];
      try { stock = JSON.parse(req.body?.stock || '[]'); } catch { return fail(res, 400, 'Invalid starting stock.'); }
      if (!Array.isArray(stock) || stock.some(s => count(s?.qty) === undefined)) return fail(res, 400, 'Starting stock must be whole numbers of 0 or more.');
      // Starting stock needs «stock_edit» and an allowed location; cost needs «cost_view».
      stock = req.perms.has('stock_edit') ? stock.filter(s => locAllowed(req, String(s.location_id))) : [];
      if (!req.perms.has('cost_view')) values.cost_price = null;
      media = await attachImage(req.file, values);
      const { data: item, error } = await supabase.from('inventory_items').insert({ ...values, vendor_id: req.vendor.id }).select(ITEM_FIELDS).single();
      if (error) { if (media) await deleteTelegramMessage(media.messageId); media = null; return uniqueError(res, error); }
      for (const s of stock) {
        if (!s.qty) continue;
        const { error: moveError } = await move(req, item.id, String(s.location_id), s.qty, 'in', 'ស្តុកដំបូង');
        if (moveError) return rpcError(res, moveError);
      }
      return res.status(201).json({ data: shapeItem(req, item) });
    } catch (error) {
      if (media) await deleteTelegramMessage(media.messageId);
      if (error.status === 400) return fail(res, 400, error.message);
      console.error('Inventory item create failed:', error.message);
      return fail(res, 502, 'Could not save the item. Please try again.');
    }
  });

  app.patch('/api/inventory/items/:id', ...guard, need('product_edit'), upload.single('image'), async (req, res) => {
    let media = null;
    try {
      const current = await itemFor(req, req.params.id);
      if (!current) return fail(res, 404, 'Item not found.');
      const { values, error: invalid } = itemValues(req.body || {});
      if (invalid) return fail(res, 400, invalid);
      if (!req.perms.has('cost_view')) delete values.cost_price;  // keep the cost the member cannot see
      media = await attachImage(req.file, values);
      values.updated_at = new Date().toISOString();
      const { data, error } = await supabase.from('inventory_items').update(values).eq('id', current.id).select(ITEM_FIELDS).single();
      if (error) { if (media) await deleteTelegramMessage(media.messageId); media = null; return uniqueError(res, error); }
      if (media && current.image_message_id) await deleteTelegramMessage(current.image_message_id);
      return res.json({ data: shapeItem(req, data) });
    } catch (error) {
      if (media) await deleteTelegramMessage(media.messageId);
      if (error.status === 400) return fail(res, 400, error.message);
      console.error('Inventory item update failed:', error.message);
      return fail(res, 502, 'Could not save the item. Please try again.');
    }
  });

  // Delete = archive (the movement log stays for reports).
  app.delete('/api/inventory/items/:id', ...guard, need('product_delete'), async (req, res) => {
    const current = await itemFor(req, req.params.id);
    if (!current) return fail(res, 404, 'Item not found.');
    const { error } = await supabase.from('inventory_items').update({ archived: true, barcode: null, sku: null, updated_at: new Date().toISOString() }).eq('id', current.id);
    if (error) return fail(res, 500, 'Could not delete the item.');
    return res.json({ data: { id: current.id } });
  });

  // Stock in / out / adjust for one item at one location.
  app.post('/api/inventory/items/:id/move', ...guard, need('stock_edit'), async (req, res) => {
    const reason = clean(req.body?.reason, 10);
    const delta = Number(req.body?.delta);
    if (!REASONS.has(reason) || !Number.isInteger(delta) || delta === 0 || Math.abs(delta) > 10_000_000) return fail(res, 400, 'Enter a whole number.');
    if ((reason === 'in' && delta < 0) || (reason === 'out' && delta > 0)) return fail(res, 400, 'Invalid stock change.');
    const locationId = clean(req.body?.location_id, 60);
    if (!locAllowed(req, locationId)) return fail(res, 403, "You don't have permission for this location.");
    const { data, error } = await move(req, req.params.id, locationId, delta, reason, clean(req.body?.note, 300));
    if (error) return rpcError(res, error);
    return res.json({ data: { on_hand: data } });
  });

  // Table edits: set «on hand» for several items at once; each difference is logged as an adjustment.
  app.post('/api/inventory/levels', ...guard, need('stock_edit'), async (req, res) => {
    const changes = Array.isArray(req.body?.changes) ? req.body.changes.slice(0, 500) : [];
    if (!changes.length) return fail(res, 400, 'Nothing to save.');
    const results = [];
    for (const c of changes) {
      const target = count(c?.on_hand);
      if (target === undefined) return fail(res, 400, 'Stock must be whole numbers of 0 or more.');
      const itemId = clean(c.item_id, 60), locationId = clean(c.location_id, 60);
      if (!locAllowed(req, locationId)) return fail(res, 403, "You don't have permission for this location.");
      const { data: level } = await supabase.from('inventory_levels').select('on_hand').eq('item_id', itemId).eq('location_id', locationId).maybeSingle();
      const delta = target - (level?.on_hand || 0);
      if (!delta) { results.push({ item_id: itemId, location_id: locationId, on_hand: target }); continue; }
      const { data, error } = await move(req, itemId, locationId, delta, 'adjust', clean(c.note, 300));
      if (error) return rpcError(res, error);
      results.push({ item_id: itemId, location_id: locationId, on_hand: data });
    }
    return res.json({ data: results });
  });

  app.get('/api/inventory/items/:id/history', ...guard, async (req, res) => {
    const current = await itemFor(req, req.params.id);
    if (!current) return fail(res, 404, 'Item not found.');
    const { data, error } = await supabase.from('inventory_movements')
      .select('id,delta,on_hand_after,reason,note,created_at,location_id,actor_id,inventory_locations(name)')
      .eq('item_id', current.id).order('created_at', { ascending: false }).limit(100);
    if (error) return fail(res, 500, 'Could not load the history.');
    const actorIds = [...new Set((data || []).map(m => m.actor_id).filter(Boolean))];
    const { data: people } = actorIds.length ? await supabase.from('profiles').select('id,display_name').in('id', actorIds) : { data: [] };
    const names = Object.fromEntries((people || []).map(p => [p.id, p.display_name]));
    return res.json({ data: (data || []).filter(m => locAllowed(req, m.location_id)).map(({ inventory_locations: loc, actor_id, ...m }) => ({ ...m, location_name: loc?.name || '', actor_name: names[actor_id] || '' })) });
  });

  // «ចលនាស្តុក»: latest stock movements of the whole shop (only the locations this person may use).
  app.get('/api/inventory/movements', ...guard, async (req, res) => {
    let query = supabase.from('inventory_movements')
      .select('id,item_id,delta,on_hand_after,reason,note,created_at,location_id,actor_id,inventory_locations(name),inventory_items(name,image_url)')
      .eq('vendor_id', req.vendor.id).order('created_at', { ascending: false }).limit(150);
    const loc = clean(req.query.location, 64);
    if (loc) {
      if (!locAllowed(req, loc)) return fail(res, 403, "You don't have permission for this location.");
      query = query.eq('location_id', loc);
    } else if (req.allowedLocs) query = query.in('location_id', req.allowedLocs.length ? req.allowedLocs : ['00000000-0000-0000-0000-000000000000']);
    const { data, error } = await query;
    if (error) return fail(res, 500, 'Could not load the history.');
    const actorIds = [...new Set((data || []).map(m => m.actor_id).filter(Boolean))];
    const { data: people } = actorIds.length ? await supabase.from('profiles').select('id,display_name').in('id', actorIds) : { data: [] };
    const names = Object.fromEntries((people || []).map(p => [p.id, p.display_name]));
    return res.json({ data: (data || []).map(({ inventory_locations: l, inventory_items: it, actor_id, ...m }) => ({ ...m, location_name: l?.name || '', item_name: it?.name || '', item_image_url: it?.image_url || '', actor_name: names[actor_id] || '' })) });
  });

  // Barcode scanner / search box: exact barcode or SKU.
  app.get('/api/inventory/lookup', ...guard, async (req, res) => {
    const code = clean(req.query.code, 64).replace(/\s+/g, '');
    if (!code) return fail(res, 400, 'Enter a barcode.');
    const base = () => supabase.from('inventory_items').select('id').eq('vendor_id', req.vendor.id).eq('archived', false).limit(1);
    const byBarcode = await base().eq('barcode', code);
    if (byBarcode.error) return fail(res, 500, 'Could not search.');
    if (byBarcode.data?.length) return res.json({ data: byBarcode.data[0] });
    // SKU is matched without case; escape LIKE wildcards so the code is taken literally.
    const bySku = await base().ilike('sku', code.replace(/[\\%_]/g, m => '\\' + m));
    if (bySku.error) return fail(res, 500, 'Could not search.');
    return res.json({ data: bySku.data?.[0] || null });
  });

  // ---- Team («ក្រុមការងារ»): the owner, or a member with «team», manages members. ----
  const cleanPerms = list => [...new Set((Array.isArray(list) ? list : []).map(String))].filter(p => SHOP_PERMISSIONS.includes(p));
  async function memberValues(req, body, current = null) {
    const role = MEMBER_ROLES.has(String(body?.role)) ? String(body.role) : 'custom';
    let permissions = cleanPerms(body?.permissions);
    if (!permissions.includes('stock_view')) permissions = ['stock_view', ...permissions];
    // Only the owner can give or take away «team».
    if (req.shopRole !== 'owner') permissions = permissions.filter(p => p !== 'team').concat(current?.permissions?.includes('team') ? ['team'] : []);
    let locations = null;
    if (Array.isArray(body?.locations) && body.locations.length) {
      const { data: locs } = await supabase.from('inventory_locations').select('id').eq('vendor_id', req.vendor.id);
      const valid = new Set((locs || []).map(l => l.id));
      locations = body.locations.map(String).filter(id => valid.has(id));
      if (!locations.length) locations = null;
    }
    return { role, permissions, locations, label: clean(body?.label, 60) || null };
  }
  const newCode = () => randomBytes(8).toString('base64url').replace(/[-_]/g, '').slice(0, 10).toUpperCase();
  async function teamMember(req, id) {
    const { data } = await supabase.from('shop_members').select('id,user_id,role,permissions,locations,status').eq('id', id).eq('vendor_id', req.vendor.id).maybeSingle();
    return data;
  }

  app.get('/api/inventory/team', ...guard, need('team'), async (req, res) => {
    const { data, error } = await supabase.from('shop_members')
      .select('id,user_id,role,permissions,locations,status,label,invite_code,invite_expires_at,created_at,accepted_at')
      .eq('vendor_id', req.vendor.id).order('created_at');
    if (error) return fail(res, 500, 'Could not load the team.');
    const ids = (data || []).map(m => m.user_id).filter(Boolean);
    const { data: people } = ids.length ? await supabase.from('profiles').select('id,display_name,avatar_url').in('id', ids) : { data: [] };
    const byId = Object.fromEntries((people || []).map(p => [p.id, p]));
    const { data: owner } = await supabase.from('profiles').select('id,display_name,avatar_url').eq('id', req.vendor.user_id).maybeSingle();
    const now = Date.now();
    return res.json({ data: {
      owner: { name: owner?.display_name || '', avatar_url: owner?.avatar_url || null, is_me: req.vendor.user_id === req.user.id },
      members: (data || []).map(m => ({
        ...m, name: byId[m.user_id]?.display_name || '', avatar_url: byId[m.user_id]?.avatar_url || null, is_me: m.user_id === req.user.id,
        invite_code: m.status === 'invited' && new Date(m.invite_expires_at).getTime() > now ? m.invite_code : null,
        invite_expired: m.status === 'invited' && new Date(m.invite_expires_at).getTime() <= now
      }))
    } });
  });

  // Invite = a member row with a one-time code; the person opens the link and accepts.
  app.post('/api/inventory/team', ...guard, need('team'), async (req, res) => {
    const { count: n } = await supabase.from('shop_members').select('id', { count: 'exact', head: true }).eq('vendor_id', req.vendor.id);
    if ((n || 0) >= MAX_MEMBERS) return fail(res, 400, 'A shop can have up to 20 team members.');
    const values = await memberValues(req, req.body);
    const { data, error } = await supabase.from('shop_members').insert({
      ...values, vendor_id: req.vendor.id, status: 'invited', invited_by: req.user.id,
      invite_code: newCode(), invite_expires_at: new Date(Date.now() + INVITE_DAYS * 864e5).toISOString()
    }).select('id,role,permissions,locations,status,label,invite_code,invite_expires_at').single();
    if (error) { console.error('Team invite failed:', error.message); return fail(res, 500, 'Could not create the invite.'); }
    return res.status(201).json({ data });
  });
  app.patch('/api/inventory/team/:id', ...guard, need('team'), async (req, res) => {
    const current = await teamMember(req, req.params.id);
    if (!current) return fail(res, 404, 'Team member not found.');
    if (current.user_id === req.user.id) return fail(res, 400, "You can't change your own permissions.");
    if (req.shopRole !== 'owner' && current.permissions?.includes('team')) return fail(res, 403, 'Only the shop owner can change this member.');
    const values = await memberValues(req, req.body, current);
    const { data, error } = await supabase.from('shop_members').update(values).eq('id', current.id).select('id,role,permissions,locations,status,label').single();
    if (error) return fail(res, 500, 'Could not save permissions.');
    return res.json({ data });
  });
  app.post('/api/inventory/team/:id/renew', ...guard, need('team'), async (req, res) => {
    const current = await teamMember(req, req.params.id);
    if (!current || current.status !== 'invited') return fail(res, 404, 'Invite not found.');
    const { data, error } = await supabase.from('shop_members').update({ invite_code: newCode(), invite_expires_at: new Date(Date.now() + INVITE_DAYS * 864e5).toISOString() })
      .eq('id', current.id).select('id,invite_code,invite_expires_at').single();
    if (error) return fail(res, 500, 'Could not renew the invite.');
    return res.json({ data });
  });
  app.delete('/api/inventory/team/:id', ...guard, need('team'), async (req, res) => {
    const current = await teamMember(req, req.params.id);
    if (!current) return fail(res, 404, 'Team member not found.');
    if (current.user_id === req.user.id) return fail(res, 400, "You can't remove yourself.");
    if (req.shopRole !== 'owner' && current.permissions?.includes('team')) return fail(res, 403, 'Only the shop owner can remove this member.');
    const { error } = await supabase.from('shop_members').delete().eq('id', current.id);
    if (error) return fail(res, 500, 'Could not remove the member.');
    return res.json({ data: { id: current.id } });
  });

  // Invite link: anyone signed in can preview it and accept it.
  async function inviteFor(code) {
    const { data } = await supabase.from('shop_members').select('id,vendor_id,role,permissions,status,invite_expires_at,vendors(id,user_id,store_name,status,store_logo_file_id)')
      .eq('invite_code', clean(code, 20).toUpperCase()).eq('status', 'invited').maybeSingle();
    return data;
  }
  app.get('/api/inventory/invites/:code', authenticate, async (req, res) => {
    const invite = await inviteFor(req.params.code);
    if (!invite || invite.vendors?.status !== 'approved') return fail(res, 404, 'This invite link is not valid.');
    const expired = new Date(invite.invite_expires_at).getTime() <= Date.now();
    return res.json({ data: {
      shop: { id: invite.vendor_id, store_name: invite.vendors.store_name, store_logo_url: invite.vendors.store_logo_file_id ? mediaProxyUrl(invite.vendors.store_logo_file_id) : null },
      role: invite.role, permissions: invite.permissions, expired, is_owner: invite.vendors.user_id === req.user.id
    } });
  });
  app.post('/api/inventory/invites/:code/accept', authenticate, async (req, res) => {
    const invite = await inviteFor(req.params.code);
    if (!invite || invite.vendors?.status !== 'approved') return fail(res, 404, 'This invite link is not valid.');
    if (new Date(invite.invite_expires_at).getTime() <= Date.now()) return fail(res, 410, 'This invite link has expired. Ask the shop for a new one.');
    if (invite.vendors.user_id === req.user.id) return fail(res, 400, 'You already own this shop.');
    const { data: existing } = await supabase.from('shop_members').select('id').eq('vendor_id', invite.vendor_id).eq('user_id', req.user.id).maybeSingle();
    if (existing) return fail(res, 409, 'You are already in this shop team.');
    const { error } = await supabase.from('shop_members').update({ user_id: req.user.id, status: 'active', accepted_at: new Date().toISOString(), invite_code: null })
      .eq('id', invite.id).eq('status', 'invited');
    if (error) return fail(res, 500, 'Could not join the team.');
    return res.json({ data: { shop_id: invite.vendor_id, store_name: invite.vendors.store_name } });
  });

  // Shops this person can open in «ស្តុក»: their own (if verified) and the teams they are in.
  app.get('/api/inventory/shops', authenticate, async (req, res) => {
    const [{ data: own }, { data: memberships }] = await Promise.all([
      supabase.from('vendors').select('id,store_name,status,store_logo_file_id').eq('user_id', req.user.id).maybeSingle(),
      supabase.from('shop_members').select('role,vendors(id,store_name,status,store_logo_file_id)').eq('user_id', req.user.id).eq('status', 'active')
    ]);
    const logo = v => v?.store_logo_file_id ? mediaProxyUrl(v.store_logo_file_id) : null;
    const shops = [];
    if (own?.status === 'approved') shops.push({ id: own.id, store_name: own.store_name, store_logo_url: logo(own), role: 'owner' });
    (memberships || []).filter(m => m.vendors?.status === 'approved').forEach(m => shops.push({ id: m.vendors.id, store_name: m.vendors.store_name, store_logo_url: logo(m.vendors), role: m.role }));
    return res.json({ data: shops });
  });
  // Leave a team (the member themself).
  app.delete('/api/inventory/shops/:id/membership', authenticate, async (req, res) => {
    const { error } = await supabase.from('shop_members').delete().eq('vendor_id', req.params.id).eq('user_id', req.user.id);
    if (error) return fail(res, 500, 'Could not leave the team.');
    return res.json({ data: { id: req.params.id } });
  });
}
