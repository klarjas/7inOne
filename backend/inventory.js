// Private shop inventory («ស្តុក») — free for verified shops. Never shown publicly.
// Tables: supabase/migrations/20261208120000_shop_inventory.sql
// Every stock change goes through inventory_apply_movement() so it is atomic and logged.

const MAX_LOCATIONS = 10;
const MAX_ITEMS = 5000;
const REASONS = new Set(['in', 'out', 'adjust']);
const ITEM_FIELDS = 'id,name,sku,barcode,category,cost_price,sell_price,low_stock_at,supplier,note,image_url,product_id,created_at,updated_at';

export function registerInventoryRoutes(app, { supabase, authenticate, requireVendor, upload, uploadToTelegram, imageUploadError, deleteTelegramMessage, mediaProxyUrl, clean, fail }) {
  // Verified shops only; an unverified shop gets a clear code so the page can invite it to verify.
  const requireVerified = (req, res, next) => {
    if (req.vendor?.status !== 'approved') return res.status(403).json({ error: 'Inventory is free for verified shops. Verify your shop to use it.', code: 'not_verified' });
    return next();
  };
  const guard = [authenticate, requireVendor, requireVerified];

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
      const locations = await locationsFor(req.vendor.id);
      const { data: items, error } = await supabase.from('inventory_items').select(ITEM_FIELDS + ',inventory_levels(location_id,on_hand,unavailable)')
        .eq('vendor_id', req.vendor.id).eq('archived', false).order('name').limit(MAX_ITEMS);
      if (error) throw error;
      const shaped = (items || []).map(({ inventory_levels: levels, ...item }) => ({
        ...item, levels: Object.fromEntries((levels || []).map(l => [l.location_id, { on_hand: l.on_hand, unavailable: l.unavailable }]))
      }));
      const categories = [...new Set(shaped.map(i => i.category).filter(Boolean))].sort();
      res.set('Cache-Control', 'no-store');
      return res.json({ data: { locations, items: shaped, categories } });
    } catch (error) {
      console.error('Inventory load failed:', error.message);
      return fail(res, 500, 'Could not load inventory.');
    }
  });

  app.post('/api/inventory/locations', ...guard, async (req, res) => {
    const name = clean(req.body?.name, 60);
    if (!name) return fail(res, 400, 'Enter a location name.');
    const { count: n } = await supabase.from('inventory_locations').select('id', { count: 'exact', head: true }).eq('vendor_id', req.vendor.id);
    if ((n || 0) >= MAX_LOCATIONS) return fail(res, 400, 'A shop can have up to 10 locations.');
    const { data, error } = await supabase.from('inventory_locations').insert({ vendor_id: req.vendor.id, name, sort_order: n || 0 }).select('id,name,sort_order').single();
    if (error) return fail(res, 500, 'Could not add the location.');
    return res.status(201).json({ data });
  });
  app.patch('/api/inventory/locations/:id', ...guard, async (req, res) => {
    const name = clean(req.body?.name, 60);
    if (!name) return fail(res, 400, 'Enter a location name.');
    const { data, error } = await supabase.from('inventory_locations').update({ name }).eq('id', req.params.id).eq('vendor_id', req.vendor.id).select('id,name,sort_order').maybeSingle();
    if (error || !data) return fail(res, 404, 'Location not found.');
    return res.json({ data });
  });

  app.post('/api/inventory/items', ...guard, upload.single('image'), async (req, res) => {
    let media = null;
    try {
      const { values, error: invalid } = itemValues(req.body || {});
      if (invalid) return fail(res, 400, invalid);
      const { count: n } = await supabase.from('inventory_items').select('id', { count: 'exact', head: true }).eq('vendor_id', req.vendor.id).eq('archived', false);
      if ((n || 0) >= MAX_ITEMS) return fail(res, 400, 'Inventory is limited to 5000 items.');
      let stock = [];
      try { stock = JSON.parse(req.body?.stock || '[]'); } catch { return fail(res, 400, 'Invalid starting stock.'); }
      if (!Array.isArray(stock) || stock.some(s => count(s?.qty) === undefined)) return fail(res, 400, 'Starting stock must be whole numbers of 0 or more.');
      media = await attachImage(req.file, values);
      const { data: item, error } = await supabase.from('inventory_items').insert({ ...values, vendor_id: req.vendor.id }).select(ITEM_FIELDS).single();
      if (error) { if (media) await deleteTelegramMessage(media.messageId); media = null; return uniqueError(res, error); }
      for (const s of stock) {
        if (!s.qty) continue;
        const { error: moveError } = await move(req, item.id, String(s.location_id), s.qty, 'in', 'ស្តុកដំបូង');
        if (moveError) return rpcError(res, moveError);
      }
      return res.status(201).json({ data: item });
    } catch (error) {
      if (media) await deleteTelegramMessage(media.messageId);
      if (error.status === 400) return fail(res, 400, error.message);
      console.error('Inventory item create failed:', error.message);
      return fail(res, 502, 'Could not save the item. Please try again.');
    }
  });

  app.patch('/api/inventory/items/:id', ...guard, upload.single('image'), async (req, res) => {
    let media = null;
    try {
      const current = await itemFor(req, req.params.id);
      if (!current) return fail(res, 404, 'Item not found.');
      const { values, error: invalid } = itemValues(req.body || {});
      if (invalid) return fail(res, 400, invalid);
      media = await attachImage(req.file, values);
      values.updated_at = new Date().toISOString();
      const { data, error } = await supabase.from('inventory_items').update(values).eq('id', current.id).select(ITEM_FIELDS).single();
      if (error) { if (media) await deleteTelegramMessage(media.messageId); media = null; return uniqueError(res, error); }
      if (media && current.image_message_id) await deleteTelegramMessage(current.image_message_id);
      return res.json({ data });
    } catch (error) {
      if (media) await deleteTelegramMessage(media.messageId);
      if (error.status === 400) return fail(res, 400, error.message);
      console.error('Inventory item update failed:', error.message);
      return fail(res, 502, 'Could not save the item. Please try again.');
    }
  });

  // Delete = archive (the movement log stays for reports).
  app.delete('/api/inventory/items/:id', ...guard, async (req, res) => {
    const current = await itemFor(req, req.params.id);
    if (!current) return fail(res, 404, 'Item not found.');
    const { error } = await supabase.from('inventory_items').update({ archived: true, barcode: null, sku: null, updated_at: new Date().toISOString() }).eq('id', current.id);
    if (error) return fail(res, 500, 'Could not delete the item.');
    return res.json({ data: { id: current.id } });
  });

  // Stock in / out / adjust for one item at one location.
  app.post('/api/inventory/items/:id/move', ...guard, async (req, res) => {
    const reason = clean(req.body?.reason, 10);
    const delta = Number(req.body?.delta);
    if (!REASONS.has(reason) || !Number.isInteger(delta) || delta === 0 || Math.abs(delta) > 10_000_000) return fail(res, 400, 'Enter a whole number.');
    if ((reason === 'in' && delta < 0) || (reason === 'out' && delta > 0)) return fail(res, 400, 'Invalid stock change.');
    const { data, error } = await move(req, req.params.id, clean(req.body?.location_id, 60), delta, reason, clean(req.body?.note, 300));
    if (error) return rpcError(res, error);
    return res.json({ data: { on_hand: data } });
  });

  // Table edits: set «on hand» for several items at once; each difference is logged as an adjustment.
  app.post('/api/inventory/levels', ...guard, async (req, res) => {
    const changes = Array.isArray(req.body?.changes) ? req.body.changes.slice(0, 500) : [];
    if (!changes.length) return fail(res, 400, 'Nothing to save.');
    const results = [];
    for (const c of changes) {
      const target = count(c?.on_hand);
      if (target === undefined) return fail(res, 400, 'Stock must be whole numbers of 0 or more.');
      const itemId = clean(c.item_id, 60), locationId = clean(c.location_id, 60);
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
    return res.json({ data: (data || []).map(({ inventory_locations: loc, actor_id, ...m }) => ({ ...m, location_name: loc?.name || '', actor_name: names[actor_id] || '' })) });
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
}
