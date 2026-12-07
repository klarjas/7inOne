// Buyer account: saved delivery addresses, followed shops, and the account home
// (reviews already written + new products from followed shops).
// Table: supabase/migrations/20261207140000_buyer_addresses.sql (buyer_addresses). Follows use shop_follows.
export function registerAccountHomeRoutes(app, { supabase, authenticate, productMaxAgeMs, mediaProxyUrl }) {
  const fail = (res, status, message) => res.status(status).json({ error: message });
  const clean = (value, max = 500) => String(value ?? '').trim().slice(0, max);
  const missingTable = error => ['42P01', 'PGRST205'].includes(error?.code);
  const MAX_ADDRESSES = 3;
  const ADDRESS_FIELDS = 'id,label,recipient_name,phone,address,note,is_default,created_at';
  const uuid = /^[0-9a-f-]{36}$/i;

  // ---- Addresses ----
  const readAddress = body => ({
    label: clean(body?.label, 40) || 'ផ្ទះ',
    recipient_name: clean(body?.recipient_name, 100),
    phone: clean(body?.phone, 30),
    address: clean(body?.address, 1000),
    note: clean(body?.note, 300) || null
  });
  const addressError = a => (!a.recipient_name ? 'សូមបញ្ចូលឈ្មោះអ្នកទទួល។' : !/^[+\d][\d\s-]{5,}$/.test(a.phone) ? 'លេខទូរស័ព្ទមិនត្រឹមត្រូវ។' : a.address.length < 5 ? 'សូមបញ្ចូលអាសយដ្ឋានឲ្យបានច្បាស់។' : '');
  async function listAddresses(userId) {
    const { data, error } = await supabase.from('buyer_addresses').select(ADDRESS_FIELDS).eq('user_id', userId).order('is_default', { ascending: false }).order('created_at', { ascending: true });
    if (error) { if (!missingTable(error)) console.error('Addresses read failed:', error.message); return { data: [], missing: missingTable(error) }; }
    return { data: data || [] };
  }
  app.get('/api/me/addresses', authenticate, async (req, res) => {
    const { data } = await listAddresses(req.user.id);
    res.set('Cache-Control', 'no-store');
    res.json({ data });
  });
  app.post('/api/me/addresses', authenticate, async (req, res) => {
    const a = readAddress(req.body);
    const problem = addressError(a); if (problem) return fail(res, 400, problem);
    const { data: existing, missing } = await listAddresses(req.user.id);
    if (missing) return fail(res, 503, 'សូមដំណើរការ SQL migration សម្រាប់អាសយដ្ឋានជាមុនសិន។');
    if (existing.length >= MAX_ADDRESSES) return fail(res, 400, 'រក្សាទុកអាសយដ្ឋានបានច្រើនបំផុត 3 ប៉ុណ្ណោះ។');
    const makeDefault = !existing.length || req.body?.is_default === true;
    if (makeDefault && existing.length) await supabase.from('buyer_addresses').update({ is_default: false }).eq('user_id', req.user.id);
    const { data, error } = await supabase.from('buyer_addresses').insert({ ...a, user_id: req.user.id, is_default: makeDefault }).select(ADDRESS_FIELDS).single();
    if (error) { console.error('Address insert failed:', error.message); return fail(res, 400, 'មិនអាចរក្សាទុកអាសយដ្ឋានបានទេ។'); }
    res.status(201).json({ data });
  });
  app.patch('/api/me/addresses/:id', authenticate, async (req, res) => {
    if (!uuid.test(req.params.id)) return fail(res, 404, 'Not found');
    const a = readAddress(req.body);
    const problem = addressError(a); if (problem) return fail(res, 400, problem);
    const { data, error } = await supabase.from('buyer_addresses').update(a).eq('id', req.params.id).eq('user_id', req.user.id).select(ADDRESS_FIELDS).maybeSingle();
    if (error || !data) return fail(res, 404, 'រកមិនឃើញអាសយដ្ឋាននេះទេ។');
    res.json({ data });
  });
  app.post('/api/me/addresses/:id/default', authenticate, async (req, res) => {
    if (!uuid.test(req.params.id)) return fail(res, 404, 'Not found');
    const { data: row } = await supabase.from('buyer_addresses').select('id').eq('id', req.params.id).eq('user_id', req.user.id).maybeSingle();
    if (!row) return fail(res, 404, 'រកមិនឃើញអាសយដ្ឋាននេះទេ។');
    await supabase.from('buyer_addresses').update({ is_default: false }).eq('user_id', req.user.id);
    await supabase.from('buyer_addresses').update({ is_default: true }).eq('id', row.id);
    res.json({ data: (await listAddresses(req.user.id)).data });
  });
  app.delete('/api/me/addresses/:id', authenticate, async (req, res) => {
    if (!uuid.test(req.params.id)) return fail(res, 404, 'Not found');
    const { data: row } = await supabase.from('buyer_addresses').select('id,is_default').eq('id', req.params.id).eq('user_id', req.user.id).maybeSingle();
    if (!row) return fail(res, 404, 'រកមិនឃើញអាសយដ្ឋាននេះទេ។');
    await supabase.from('buyer_addresses').delete().eq('id', row.id);
    const { data: rest } = await listAddresses(req.user.id);
    if (row.is_default && rest[0]) await supabase.from('buyer_addresses').update({ is_default: true }).eq('id', rest[0].id);
    res.json({ data: (await listAddresses(req.user.id)).data });
  });

  // ---- Followed shops ----
  const publicSince = () => new Date(Date.now() - productMaxAgeMs).toISOString();
  async function followedVendors(userId) {
    const { data, error } = await supabase.from('shop_follows').select('vendor_id,created_at,vendors(id,store_name,store_logo_file_id,public_shop_id,status,store_location)').eq('user_id', userId).order('created_at', { ascending: false });
    if (error) { if (!missingTable(error)) console.error('Follows read failed:', error.message); return []; }
    return (data || []).filter(row => row.vendors && row.vendors.status !== 'blocked');
  }
  app.get('/api/me/follows', authenticate, async (req, res) => {
    const rows = await followedVendors(req.user.id);
    const ids = rows.map(r => r.vendor_id);
    const counts = new Map(), fresh = new Map();
    if (ids.length) {
      const { data: products } = await supabase.from('products').select('vendor_id,created_at').in('vendor_id', ids).eq('status', 'active').gte('renewed_at', publicSince()).limit(5000);
      const weekAgo = Date.now() - 7 * 864e5;
      (products || []).forEach(p => {
        counts.set(p.vendor_id, (counts.get(p.vendor_id) || 0) + 1);
        if (new Date(p.created_at).getTime() >= weekAgo) fresh.set(p.vendor_id, (fresh.get(p.vendor_id) || 0) + 1);
      });
    }
    res.set('Cache-Control', 'no-store');
    res.json({ data: rows.map(r => ({ ...r.vendors, store_logo_url: r.vendors.store_logo_file_id && mediaProxyUrl ? mediaProxyUrl(r.vendors.store_logo_file_id) : null, verified: r.vendors.status === 'approved', followed_at: r.created_at, product_count: counts.get(r.vendor_id) || 0, new_count: fresh.get(r.vendor_id) || 0 })) });
  });

  // ---- Account home: which completed orders still need a review + new products from followed shops ----
  app.get('/api/me/account-home', authenticate, async (req, res) => {
    const [reviewsRes, follows] = await Promise.all([
      supabase.from('seller_reviews').select('vendor_id,order_id').eq('buyer_id', req.user.id),
      followedVendors(req.user.id)
    ]);
    const ids = follows.map(r => r.vendor_id);
    let fresh = [];
    if (ids.length) {
      const { data } = await supabase.from('products')
        .select('id,title,price,original_price,stock,stock_quantity,vendor_id,created_at,product_images(id,file_id,image_url,sort_order),vendors(store_name,status)')
        .in('vendor_id', ids).eq('status', 'active').gte('renewed_at', publicSince()).order('created_at', { ascending: false }).limit(8);
      fresh = data || [];
    }
    res.set('Cache-Control', 'no-store');
    res.json({ data: { reviewed: reviewsRes.data || [], follows_count: follows.length, new_from_follows: fresh } });
  });
}
