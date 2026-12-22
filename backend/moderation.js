// Admin «ពិនិត្យការផុស»: find a shop by its ID or a post by its code (P-XXXXXXXX), delete posts,
// tell the owner why (🔔 on the website + Telegram), and close the shop on the 3rd violation.
// Table: supabase/migrations/20261207160000_moderation.sql (moderation_actions, profiles.posting_blocked_at).
import { randomUUID } from 'node:crypto';

export const MAX_STRIKES = 3;
export const MODERATION_REASONS = {
  fake: 'ព័ត៌មានក្លែងក្លាយ / បោកប្រាស់',
  banned: 'ទំនិញហាមឃាត់',
  image: 'រូបភាពមិនសមរម្យ',
  spam: 'ផុសស្ទួន / Spam',
  other: 'ផ្សេងៗ'
};
// Short list of what may not be posted (same as «ច្បាប់ការប្រើប្រាស់»), sent with every notice.
const RULES_SHORT = 'ហាមផុស៖ ព័ត៌មានក្លែងក្លាយ · គ្រឿងញៀន · អាវុធ · ឯកសារក្លែង · ទំនិញលួច/ក្លែងក្លាយ · សត្វព្រៃការពារ · ថ្នាំគ្មានច្បាប់ · ល្បែងស៊ីសង · សេវាផ្លូវភេទ · រូបអាសអាភាស/ហិង្សា · Spam';

export const postCode = id => 'P-' + String(id || '').replace(/-/g, '').slice(0, 8).toUpperCase();

export function registerModerationRoutes(app, { supabase, authenticate, requireAdmin, mediaProxyUrl, deleteTelegramMessage, jobApplications, notifyUser }) {
  const fail = (res, status, message) => res.status(status).json({ error: message });
  const clean = (value, max = 500) => String(value ?? '').trim().slice(0, max);
  const nowIso = () => new Date().toISOString();
  const missingTable = error => ['42P01', 'PGRST205', '42703'].includes(error?.code);
  const esc = value => String(value ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

  const SOURCES = [
    { type: 'job', label: 'ការងារ', table: 'jobs', report: 'job' },
    { type: 'property', label: 'អចលនទ្រព្យ', table: 'property_listings', report: 'real_estate' },
    { type: 'rental', label: 'ផ្ទះ/បន្ទប់ជួល', table: 'rentals' },
    { type: 'land', label: 'ដី', table: 'land_listings' },
    { type: 'house_sale', label: 'ផ្ទះលក់', table: 'house_sale_listings' },
    { type: 'social_post', label: 'Community Post', table: 'social_posts' }
  ];
  const PRODUCT_FIELDS = 'id,vendor_id,title,price,status,created_at,product_images(file_id,image_url,telegram_message_id,sort_order),vendors(id,user_id,store_name,public_shop_id,status,store_logo_file_id)';
  const VENDOR_FIELDS = 'id,user_id,store_name,public_shop_id,status,store_logo_file_id,contact_phone,store_location,address,document_file_id';

  // vendors keep the logo as a Telegram file id; the website needs a URL.
  const withLogo = v => v ? { ...v, store_logo_url: v.store_logo_file_id ? mediaProxyUrl(v.store_logo_file_id) : null } : v;
  const reportType = type => type === 'product' ? 'product' : SOURCES.find(s => s.type === type)?.report || null;
  function productRow(p) {
    const img = [...(p.product_images || [])].sort((a, b) => (a.sort_order ?? 0) - (b.sort_order ?? 0))[0];
    return {
      type: 'product', type_label: 'ផលិតផល', id: p.id, code: postCode(p.id), title: p.title || '', price: p.price,
      status: p.status, created_at: p.created_at, owner_id: p.vendors?.user_id || null, vendor: withLogo(p.vendors) || null,
      image_url: img?.file_id ? mediaProxyUrl(img.file_id) : (img?.image_url || null)
    };
  }
  function sourceRow(source, r) {
    const gallery = Array.isArray(r.image_gallery) ? r.image_gallery : [];
    const fileId = r.image_file_id || gallery[0]?.file_id;
    return {
      type: source.type, type_label: source.label, id: r.id, code: postCode(r.id),
      title: r.title || r.caption || '', price: r.price ?? r.rent_amount ?? r.salary_min ?? null, price_max: r.salary_max ?? null,
      status: r.status || 'active', created_at: r.created_at, owner_id: r.user_id || null, vendor: null,
      image_url: fileId ? mediaProxyUrl(fileId, r.image_mime_type) : null
    };
  }
  // Report counts (⚑) for a list of posts.
  async function withReports(rows) {
    const byType = {};
    rows.forEach(r => { const t = reportType(r.type); if (t) (byType[t] ||= []).push(String(r.id)); });
    const counts = new Map();
    for (const [type, ids] of Object.entries(byType)) {
      const { data, error } = await supabase.from('listing_reports').select('listing_id').eq('listing_type', type).eq('status', 'pending').in('listing_id', ids);
      if (error) { if (missingTable(error)) continue; throw error; }
      (data || []).forEach(x => counts.set(type + ':' + x.listing_id, (counts.get(type + ':' + x.listing_id) || 0) + 1));
    }
    return rows.map(r => ({ ...r, reports: counts.get(reportType(r.type) + ':' + r.id) || 0 }));
  }
  // Attach the shop (if any) to posts made by plain accounts, so admin sees who posted.
  async function withOwners(rows) {
    const ids = [...new Set(rows.filter(r => !r.vendor && r.owner_id).map(r => r.owner_id))];
    if (!ids.length) return rows;
    const [{ data: vendors }, { data: profiles }] = await Promise.all([
      supabase.from('vendors').select(VENDOR_FIELDS).in('user_id', ids),
      supabase.from('profiles').select('id,display_name').in('id', ids)
    ]);
    return rows.map(r => r.vendor || !r.owner_id ? r : {
      ...r, vendor: withLogo((vendors || []).find(v => v.user_id === r.owner_id)) || null,
      owner: (profiles || []).find(p => p.id === r.owner_id) || null
    });
  }
  // Violations so far for each owner (shown as «ការព្រមាន N/3» before deleting).
  async function withStrikes(rows) {
    const ids = [...new Set(rows.map(r => r.owner_id).filter(Boolean))];
    if (!ids.length) return rows;
    const { data, error } = await supabase.from('moderation_actions').select('user_id,batch_id').in('user_id', ids).limit(5000);
    if (error) return rows;
    const sets = new Map();
    (data || []).forEach(x => { if (!sets.has(x.user_id)) sets.set(x.user_id, new Set()); sets.get(x.user_id).add(x.batch_id); });
    return rows.map(r => ({ ...r, strikes: sets.get(r.owner_id)?.size || 0 }));
  }
  async function strikesFor(userId) {
    if (!userId) return { count: 0, last: null };
    const { data, error } = await supabase.from('moderation_actions').select('batch_id,created_at').eq('user_id', userId).order('created_at', { ascending: false }).limit(500);
    if (error) { if (missingTable(error)) return { count: 0, last: null, missing: true }; throw error; }
    return { count: new Set((data || []).map(x => x.batch_id)).size, last: data?.[0]?.created_at || null };
  }
  async function loadPost(type, id) {
    if (type === 'product') {
      const { data, error } = await supabase.from('products').select(PRODUCT_FIELDS).eq('id', id).maybeSingle();
      if (error) throw error;
      return data ? { row: productRow(data), raw: data } : null;
    }
    const source = SOURCES.find(s => s.type === type);
    if (!source) return null;
    const { data, error } = await supabase.from(source.table).select('*').eq('id', id).maybeSingle();
    if (error) { if (missingTable(error)) return null; throw error; }
    return data ? { row: sourceRow(source, data), raw: data, source } : null;
  }
  async function postsByCode(hex) {
    const lo = `${hex}-0000-0000-0000-000000000000`, hi = `${hex}-ffff-ffff-ffff-ffffffffffff`;
    const found = [];
    const { data: products, error } = await supabase.from('products').select(PRODUCT_FIELDS).gte('id', lo).lte('id', hi).limit(5);
    if (!error) found.push(...(products || []).map(productRow));
    for (const source of SOURCES) {
      const { data, error: e } = await supabase.from(source.table).select('*').gte('id', lo).lte('id', hi).limit(5);
      if (!e) found.push(...(data || []).map(r => sourceRow(source, r)));
    }
    return found;
  }
  async function postsOfShop(vendor) {
    const rows = [];
    const { data: products, error } = await supabase.from('products').select(PRODUCT_FIELDS).eq('vendor_id', vendor.id).neq('status', 'archived').order('created_at', { ascending: false }).limit(500);
    if (error) throw error;
    rows.push(...(products || []).map(productRow));
    for (const source of SOURCES) {
      const { data, error: e } = await supabase.from(source.table).select('*').eq('user_id', vendor.user_id).order('created_at', { ascending: false }).limit(300);
      if (e) { if (missingTable(e)) continue; throw e; }
      rows.push(...(data || []).map(r => ({ ...sourceRow(source, r), vendor })));
    }
    return rows.sort((a, b) => Date.parse(b.created_at || 0) - Date.parse(a.created_at || 0));
  }

  // Search: a post code (P-1A2B3C4D / 1a2b3c4d / full id) or a shop ID (S-1024, A001) or a shop name.
  app.get('/api/admin/moderation/search', authenticate, requireAdmin, async (req, res) => {
    const q = clean(req.query.q, 80);
    if (!q) return fail(res, 400, 'សូមវាយ ID ហាង ឬកូដផុស។');
    try {
      const code = q.match(/^(?:P-?)?([0-9a-f]{8})(?:-[0-9a-f-]*)?$/i);
      if (code && (/^P-?/i.test(q) || /^[0-9a-f]{8}$/i.test(q) || q.length === 36)) {
        const posts = await withStrikes(await withReports(await withOwners(await postsByCode(code[1].toLowerCase()))));
        if (posts.length || /^P-?/i.test(q)) return res.json({ data: { kind: 'posts', posts, max_strikes: MAX_STRIKES } });
      }
      const upper = q.toUpperCase();
      const variants = [...new Set([upper, upper.replace(/-/g, ''), upper.replace(/^([A-Z]+)-?(\d+)$/, '$1-$2')])];
      let { data: shops, error } = await supabase.from('vendors').select(VENDOR_FIELDS).in('public_shop_id', variants).limit(5);
      if (error) throw error;
      if (!shops?.length) ({ data: shops } = await supabase.from('vendors').select(VENDOR_FIELDS).ilike('store_name', `%${q.replace(/[%_,()]/g, ' ')}%`).limit(8));
      if (!shops?.length) return res.json({ data: { kind: 'none' } });
      shops = shops.map(withLogo);
      if (shops.length > 1) return res.json({ data: { kind: 'shops', shops } });
      const shop = shops[0];
      const [posts, strikes] = await Promise.all([postsOfShop(shop).then(withReports), strikesFor(shop.user_id)]);
      res.json({ data: { kind: 'shop', shop, posts: posts.map(p => ({ ...p, owner_id: p.owner_id || shop.user_id, strikes: strikes.count })), strikes: strikes.count, max_strikes: MAX_STRIKES } });
    } catch (error) {
      console.error('Moderation search failed:', error.message);
      fail(res, 500, 'មិនអាចស្វែងរកបានទេ។');
    }
  });

  // Reported posts waiting for review (the first thing admin sees).
  app.get('/api/admin/moderation/reports', authenticate, requireAdmin, async (_req, res) => {
    try {
      const { data, error } = await supabase.from('listing_reports').select('listing_type,listing_id,reason,created_at').eq('status', 'pending').order('created_at', { ascending: false }).limit(300);
      if (error) { if (missingTable(error)) return res.json({ data: [], total: 0 }); throw error; }
      const groups = new Map();
      (data || []).forEach(r => {
        const key = r.listing_type + ':' + r.listing_id;
        if (!groups.has(key)) groups.set(key, { listing_type: r.listing_type, id: r.listing_id, reasons: [], last: r.created_at });
        groups.get(key).reasons.push(r.reason);
      });
      const rows = [];
      for (const g of [...groups.values()].slice(0, 40)) {
        const type = g.listing_type === 'real_estate' ? 'property' : g.listing_type;
        const post = await loadPost(type, g.id).catch(() => null);
        if (post) rows.push({ ...post.row, reasons: g.reasons.slice(0, 5), reported_at: g.last });
      }
      const out = await withStrikes(await withReports(await withOwners(rows)));
      res.json({ data: out, total: groups.size, max_strikes: MAX_STRIKES });
    } catch (error) {
      console.error('Moderation reports failed:', error.message);
      fail(res, 500, 'មិនអាចផ្ទុករបាយការណ៍បានទេ។');
    }
  });
  app.post('/api/admin/moderation/reports/dismiss', authenticate, requireAdmin, async (req, res) => {
    const type = reportType(clean(req.body?.type, 30)), id = clean(req.body?.id, 80);
    if (!type || !id) return fail(res, 400, 'Invalid post');
    const { error } = await supabase.from('listing_reports').update({ status: 'dismissed' }).eq('listing_type', type).eq('listing_id', id).eq('status', 'pending');
    if (error) return fail(res, 400, 'មិនអាចធ្វើបានទេ');
    res.json({ data: { dismissed: true } });
  });

  // Delete one or more posts with a reason. One request = one violation (strike) per owner.
  app.post('/api/admin/moderation/delete', authenticate, requireAdmin, async (req, res) => {
    const items = (Array.isArray(req.body?.items) ? req.body.items : []).slice(0, 100)
      .map(i => ({ type: clean(i?.type, 30), id: clean(i?.id, 80) })).filter(i => i.type && i.id);
    const reasonKey = MODERATION_REASONS[req.body?.reason] ? req.body.reason : 'other';
    const note = clean(req.body?.note, 600);
    if (!items.length) return fail(res, 400, 'សូមជ្រើសការផុស។');
    const probe = await supabase.from('moderation_actions').select('id', { head: true, count: 'exact' }).limit(1);
    if (missingTable(probe.error)) return fail(res, 503, 'សូមដំណើរការ SQL migration សម្រាប់ការពិនិត្យការផុសជាមុនសិន។');
    try {
      const byOwner = new Map();
      const done = [];
      for (const item of items) {
        const post = await loadPost(item.type, item.id);
        if (!post) continue;
        const { row, raw } = post;
        if (item.type === 'product') {
          const { count } = await supabase.from('order_items').select('id', { count: 'exact', head: true }).eq('product_id', row.id);
          if ((count || 0) > 0) await supabase.from('products').update({ status: 'archived', updated_at: nowIso() }).eq('id', row.id);
          else {
            const { error } = await supabase.from('products').delete().eq('id', row.id);
            if (error) throw error;
            for (const image of raw.product_images || []) if (image.telegram_message_id) await deleteTelegramMessage(image.telegram_message_id).catch(() => {});
          }
        } else {
          const removeCvs = item.type === 'job' ? await jobApplications.cvCleanupFor(row.id) : null;
          const { error } = await supabase.from(post.source.table).delete().eq('id', row.id);
          if (error) throw error;
          await removeCvs?.();
          const messages = [raw.image_message_id, ...(Array.isArray(raw.image_gallery) ? raw.image_gallery.map(g => g?.message_id) : [])].filter(Boolean);
          for (const m of new Set(messages.map(String))) await deleteTelegramMessage(m).catch(() => {});
        }
        const rt = reportType(item.type);
        if (rt) await supabase.from('listing_reports').update({ status: 'actioned' }).eq('listing_type', rt).eq('listing_id', String(row.id)).eq('status', 'pending');
        done.push(row);
        if (row.owner_id) { if (!byOwner.has(row.owner_id)) byOwner.set(row.owner_id, []); byOwner.get(row.owner_id).push(row); }
      }
      const results = [];
      for (const [userId, rows] of byOwner) {
        const strike = (await strikesFor(userId)).count + 1;
        const blocked = strike >= MAX_STRIKES;
        const batch = randomUUID();
        const vendorId = rows.find(r => r.vendor?.id)?.vendor?.id || (await supabase.from('vendors').select('id').eq('user_id', userId).maybeSingle()).data?.id || null;
        const { error } = await supabase.from('moderation_actions').insert(rows.map(r => ({
          batch_id: batch, user_id: userId, vendor_id: vendorId, admin_id: req.user.id, post_type: r.type, post_id: String(r.id),
          post_code: r.code, post_title: clean(r.title, 200), reason: reasonKey, note: note || null, strike, blocked
        })));
        if (error) throw error;
        if (blocked) {
          if (vendorId) await supabase.from('vendors').update({ status: 'blocked', reviewed_at: nowIso(), review_note: 'បិទដោយស្វ័យប្រវត្តិ៖ បំពានច្បាប់ការផុស ' + MAX_STRIKES + ' ដង' }).eq('id', vendorId);
          await supabase.from('profiles').update({ posting_blocked_at: nowIso() }).eq('id', userId);
          await supabase.from('profiles').update({ role: 'customer' }).eq('id', userId).eq('role', 'vendor');
        }
        const list = rows.slice(0, 5).map(r => `📦 ${esc(r.title || r.type_label)}\n🔖 ${r.code}`).join('\n') + (rows.length > 5 ? `\n… +${rows.length - 5}` : '');
        const tail = blocked
          ? `⛔ <b>ហាង/គណនីរបស់អ្នកត្រូវបានបិទ</b> ព្រោះបំពានច្បាប់ ${MAX_STRIKES} ដង។ សូមទាក់ទង Admin ក្នុង Live Chat។`
          : `ការព្រមាន ${strike}/${MAX_STRIKES} — បើបំពានដល់ ${MAX_STRIKES} ដង ហាងរបស់អ្នកនឹងត្រូវបិទ។`;
        notifyUser?.(userId, `⚠️ <b>7inOne · ការផុសរបស់អ្នកត្រូវបានលុប</b>\n\n${list}\n❗ មូលហេតុ៖ ${esc(MODERATION_REASONS[reasonKey])}${note ? '\n📝 ' + esc(note) : ''}\n\n${tail}\n\n${RULES_SHORT}`);
        results.push({ user_id: userId, strike, blocked });
      }
      res.json({ data: { deleted: done.length, owners: results, max_strikes: MAX_STRIKES } });
    } catch (error) {
      console.error('Moderation delete failed:', error.message);
      fail(res, 500, 'មិនអាចលុបការផុសបានទេ។');
    }
  });

  // Re-open a shop / account that was closed.
  app.post('/api/admin/moderation/unblock', authenticate, requireAdmin, async (req, res) => {
    const userId = clean(req.body?.user_id, 80);
    if (!userId) return fail(res, 400, 'Invalid account');
    const { data: vendor } = await supabase.from('vendors').select('id,document_file_id,verification_telegram_files,status').eq('user_id', userId).maybeSingle();
    const docs = vendor?.verification_telegram_files || {};
    const verified = Boolean(vendor?.document_file_id) || ['owner_with_id', 'id_card', 'shop_front'].every(kind => docs[kind]?.file_id);
    if (vendor?.status === 'blocked') await supabase.from('vendors').update({ status: verified ? 'approved' : 'pending', reviewed_at: nowIso(), review_note: null }).eq('id', vendor.id);
    if (verified) await supabase.from('profiles').update({ role: 'vendor' }).eq('id', userId).neq('role', 'admin');
    await supabase.from('profiles').update({ posting_blocked_at: null }).eq('id', userId);
    res.json({ data: { unblocked: true } });
  });

  // The owner's side: notices about removed posts (🔔).
  app.get('/api/me/notices', authenticate, async (req, res) => {
    const { data, error } = await supabase.from('moderation_actions').select('id,batch_id,post_type,post_code,post_title,reason,note,strike,blocked,read_at,created_at').eq('user_id', req.user.id).order('created_at', { ascending: false }).limit(30);
    if (error) return res.json({ data: [], max_strikes: MAX_STRIKES });
    res.set('Cache-Control', 'no-store');
    res.json({ data: (data || []).map(n => ({ ...n, reason_label: MODERATION_REASONS[n.reason] || n.reason })), max_strikes: MAX_STRIKES });
  });
  app.post('/api/me/notices/read', authenticate, async (req, res) => {
    await supabase.from('moderation_actions').update({ read_at: nowIso() }).eq('user_id', req.user.id).is('read_at', null);
    res.json({ data: { read: true } });
  });
}

// Accounts closed for repeated violations cannot publish new posts.
export async function postingBlocked(supabase, userId) {
  const { data, error } = await supabase.from('profiles').select('posting_blocked_at').eq('id', userId).maybeSingle();
  return !error && Boolean(data?.posting_blocked_at);
}
