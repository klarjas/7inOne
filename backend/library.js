// «សៀវភៅ» books posted by Admin-owned shops (e.g. AURORA Computer · A001), read like real books.
//
// Format: the original PDF (no conversion). The Admin's browser uploads it in parts of at most 18 MB
// (under Telegram's 20 MB bot download limit); every part is one document in the Telegram storage channel
// and the database keeps only the part file_ids and sizes. Readers open the PDF with pdf.js through
// /api/library/books/:id/:lang/pdf, which answers HTTP Range requests, so a reader downloads only the parts
// of the file that the pages being read need. URLs carry the version revision and never change, so browsers
// and this server cache them. Older Word (text) versions stay in the database, hidden from readers.

import { createHash } from 'node:crypto';

export const LIBRARY_LANGS = ['km', 'en', 'zh'];
export const LIBRARY_CATEGORIES = ['novel', 'story', 'kids', 'education', 'history', 'business', 'technology', 'culture', 'other'];
// Built-in categories (used until the library_categories table exists; also its first rows, see migration 20261216120000)
const BUILTIN_CATEGORIES = [
  ['novel', 'ប្រលោមលោក', 'Novels', '小说'], ['story', 'រឿងខ្លី', 'Short stories', '短篇故事'], ['kids', 'កុមារ', 'Children', '儿童'],
  ['education', 'អប់រំ', 'Education', '教育'], ['history', 'ប្រវត្តិសាស្ត្រ', 'History', '历史'], ['business', 'ធុរកិច្ច', 'Business', '商业'],
  ['technology', 'បច្ចេកវិទ្យា', 'Technology', '科技'], ['culture', 'សាសនា និងវប្បធម៌', 'Religion & culture', '宗教与文化'], ['other', 'ផ្សេងៗ', 'Other', '其他']
].map(([key, name_km, name_en, name_zh], i) => ({ key, name_km, name_en, name_zh, sort: key === 'other' ? 1000 : (i + 1) * 10 }));
const COVER_MAX_BYTES = 10 * 1024 * 1024;
// New books are posted in parts of 2 MB, so a page needs only a small download from Telegram; books posted
// before (parts up to 18 MB) are still read as they are.
const PART_MAX_BYTES = 18 * 1024 * 1024;        // one Telegram document; under the 20 MB bot download limit
const MAX_PARTS = 160;                           // 2 MB parts: a PDF of up to ~320 MB
const MAX_PAGES = 5000;
const CACHE_MAX_BYTES = 96 * 1024 * 1024;       // PDF parts kept in memory (most-read books stay warm)
const VERSION_TTL_MS = 60 * 1000;

export function registerLibraryRoutes(app, deps) {
  const {
    supabase, authenticate, requireAdmin, upload, telegram, telegramStorageChatId, assertTelegramStorageConfig,
    uploadToTelegram, downloadTelegramDocumentBuffer, mediaProxyUrl, clean, fail
  } = deps;

  // ---- in-memory cache of PDF parts (by Telegram file_id), newest last ----
  const cache = new Map();
  let cacheBytes = 0;
  const cacheGet = key => { const v = cache.get(key); if (v) { cache.delete(key); cache.set(key, v); } return v; };
  const cachePut = (key, buf) => {
    if (cache.has(key)) return;
    cache.set(key, buf); cacheBytes += buf.length;
    while (cacheBytes > CACHE_MAX_BYTES && cache.size) {
      const [k, v] = cache.entries().next().value; cache.delete(k); cacheBytes -= v.length;
    }
  };

  const sleep = ms => new Promise(r => setTimeout(r, ms));
  // Send one file to the storage channel. Telegram limits how fast a bot may post (HTTP 429 «retry after N»).
  async function sendDocument(buffer, filename, mime) {
    assertTelegramStorageConfig();
    for (let attempt = 1; ; attempt += 1) {
      const form = new FormData();
      form.append('chat_id', telegramStorageChatId());
      form.append('document', new Blob([buffer], { type: mime }), filename);
      form.append('disable_notification', 'true');
      try {
        const msg = await telegram('sendDocument', { method: 'POST', body: form });
        const m = msg?.message || msg?.channel_post || msg;
        if (!m?.document?.file_id) throw new Error('Telegram did not return a document file_id.');
        return { fileId: m.document.file_id, messageId: String(m.message_id || '') };
      } catch (error) {
        const wait = Number(String(error.message).match(/retry after (\d+)/i)?.[1] || 0);
        if (wait && attempt < 5) { await sleep((wait + 1) * 1000); continue; }
        throw error;
      }
    }
  }

  async function adminShopIds() {
    const { data: admins, error } = await supabase.from('profiles').select('id').eq('role', 'admin');
    if (error) throw error;
    const ids = (admins || []).map(a => a.id);
    if (!ids.length) return [];
    const { data: shops, error: shopError } = await supabase.from('vendors').select('id,store_name,public_shop_id,user_id').in('user_id', ids);
    if (shopError) throw shopError;
    return shops || [];
  }

  const coverUrl = book => book.cover_file_id ? mediaProxyUrl(book.cover_file_id, 'image/webp') : null;
  const authorPhotoUrl = a => a?.photo_file_id ? mediaProxyUrl(a.photo_file_id, 'image/webp') : null;
  const publicAuthor = a => ({ id: a.id, name: a.name, photo_url: authorPhotoUrl(a) });
  const isPdf = v => v?.format === 'pdf' && Number(v.pdf_bytes) > 0 && Array.isArray(v.pdf_parts) && v.pdf_parts.length > 0;
  const publicVersion = v => ({
    lang: v.lang, title: v.title, format: isPdf(v) ? 'pdf' : (v.format === 'pdf' ? 'old' : 'text'), pages: Number(v.page_count) || 0,
    ratio: Number(v.page_ratio) || 1.414, bytes: Number(v.pdf_bytes) || 0, toc: isPdf(v) ? (v.chapters || []) : [],
    revision: v.revision, updated_at: v.updated_at
  });
  const sortVersions = list => [...list].sort((a, b) => LIBRARY_LANGS.indexOf(a.lang) - LIBRARY_LANGS.indexOf(b.lang));

  // Front / back cover pictures inside the book (migration 20261216100000). Until that SQL has been run the
  // columns do not exist; the list is then read without them, so books keep working.
  const INNER_COVER_COLS = ',front_cover,front_cover_file_id,back_cover,back_cover_file_id';
  let innerCoverOffAt = 0;   // when the columns were found missing; tried again after 2 minutes
  async function loadBooks({ includeDrafts = false, id = null } = {}) {
    const run = cols => {
      let query = supabase.from('library_books')
        .select('id,vendor_id,author,author_id,read_count,category,cover_file_id,color_index,status,content_type,access_type,original_price,sale_price,created_at,updated_at' + cols + ',vendors(id,store_name,public_shop_id),library_authors(id,name,photo_file_id),library_book_versions(lang,title,chapters,format,page_count,page_ratio,pdf_parts,pdf_bytes,revision,updated_at),library_audiobook_parts(id,part_number,title,youtube_url,youtube_video_id)')
        .order('updated_at', { ascending: false }).limit(500);
      query = includeDrafts ? query.neq('status', 'hidden') : query.eq('status', 'published');
      if (id) query = query.eq('id', id);
      return query;
    };
    const tryCols = !innerCoverOffAt || Date.now() - innerCoverOffAt > 120000;
    let { data, error } = await run(tryCols ? INNER_COVER_COLS : '');
    if (tryCols && !error) innerCoverOffAt = 0;
    if (error && tryCols && /front_cover|back_cover/.test(String(error.message))) {
      innerCoverOffAt = Date.now();
      ({ data, error } = await run(''));
    }
    if (error) throw error;
    return (data || []).map(b => ({
      id: b.id, content_type: b.content_type || 'pdf', audiobook_parts: (includeDrafts || (b.access_type || 'free') === 'free' ? (b.library_audiobook_parts || []) : []).sort((a, z) => a.part_number - z.part_number), access_type: b.access_type || 'free', original_price: b.original_price == null ? null : Number(b.original_price), sale_price: b.sale_price == null ? null : Number(b.sale_price), author: b.library_authors?.name || b.author, category: b.category || 'other', color_index: b.color_index, status: b.status,
      author_id: b.author_id || null, author_photo_url: authorPhotoUrl(b.library_authors), read_count: Number(b.read_count) || 0,
      cover_url: coverUrl(b), created_at: b.created_at, updated_at: b.updated_at,
      front_cover: Boolean(b.front_cover), front_image_url: b.front_cover_file_id ? mediaProxyUrl(b.front_cover_file_id, 'image/webp') : null,
      back_cover: Boolean(b.back_cover), back_image_url: b.back_cover_file_id ? mediaProxyUrl(b.back_cover_file_id, 'image/webp') : null,
      shop: b.vendors ? { id: b.vendors.id, store_name: b.vendors.store_name, public_shop_id: b.vendors.public_shop_id } : null,
      // readers see only PDF versions; the Admin list also shows older Word versions (to replace them)
      versions: sortVersions((b.library_book_versions || []).filter(v => includeDrafts || isPdf(v) || b.content_type === 'audiobook')).map(publicVersion)
    })).filter(b => includeDrafts || (b.content_type === 'audiobook' ? (b.access_type === 'paid' || b.audiobook_parts.length > 0) : b.versions.length));
  }

  const adminOnly = [authenticate, requireAdmin];
  // ---------- categories («ប្រភេទ», decision 2026-12-16): the Admin adds, renames and removes them ----------
  let catCache = null, catAt = 0, catTable = true;
  async function loadCategories(fresh = false) {
    if (!fresh && catCache && Date.now() - catAt < 60000) return catCache;
    let list = BUILTIN_CATEGORIES;
    const { data, error } = await supabase.from('library_categories').select('key,name_km,name_en,name_zh,sort').order('sort', { ascending: true }).order('created_at', { ascending: true });
    catTable = !error;
    if (!error && Array.isArray(data) && data.length) list = data;
    if (!list.some(c => c.key === 'other')) list = [...list, BUILTIN_CATEGORIES.at(-1)];
    catCache = list; catAt = Date.now();
    return list;
  }
  const cleanCategory = async value => {
    const key = String(value || '');
    return (await loadCategories()).some(c => c.key === key) ? key : 'other';
  };
  const catNames = body => {
    const name_km = clean(body?.name_km, 60), name_en = clean(body?.name_en, 60), name_zh = clean(body?.name_zh, 60);
    if (!name_km) throw Object.assign(new Error('សូមដាក់ឈ្មោះប្រភេទជាភាសាខ្មែរ។'), { status: 400 });
    return { name_km, name_en: name_en || null, name_zh: name_zh || null };
  };
  const needTable = res => { if (catTable) return false; fail(res, 503, 'សូម run SQL ប្រភេទសៀវភៅជាមុនសិន។'); return true; };
  app.get('/api/library/categories', async (_req, res) => {
    try { res.set('Cache-Control', 'public, max-age=60'); return res.json({ data: await loadCategories() }); }
    catch (error) { console.error('Library categories failed:', error.message); return res.json({ data: BUILTIN_CATEGORIES }); }
  });
  app.post('/api/admin/library/categories', ...adminOnly, async (req, res) => {
    try {
      const list = await loadCategories(true); if (needTable(res)) return undefined;
      if (list.length >= 60) return fail(res, 400, 'ប្រភេទច្រើនពេកហើយ។');
      const names = catNames(req.body);
      if (list.some(c => c.name_km === names.name_km)) return fail(res, 409, 'មានប្រភេទឈ្មោះនេះរួចហើយ។');
      const key = 'c' + Date.now().toString(36) + Math.random().toString(36).slice(2, 5);
      const sort = Math.max(0, ...list.filter(c => c.key !== 'other').map(c => Number(c.sort) || 0)) + 10;
      const { error } = await supabase.from('library_categories').insert({ key, ...names, sort });
      if (error) throw error;
      return res.status(201).json({ data: await loadCategories(true) });
    } catch (error) { return fail(res, error.status || 500, error.status ? error.message : 'មិនអាចបន្ថែមប្រភេទបានទេ។'); }
  });
  app.patch('/api/admin/library/categories/:key', ...adminOnly, async (req, res) => {
    try {
      const key = clean(req.params.key, 40), list = await loadCategories(true); if (needTable(res)) return undefined;
      if (!list.some(c => c.key === key)) return fail(res, 404, 'រកមិនឃើញប្រភេទ។');
      const names = catNames(req.body);
      if (list.some(c => c.key !== key && c.name_km === names.name_km)) return fail(res, 409, 'មានប្រភេទឈ្មោះនេះរួចហើយ។');
      const { error } = await supabase.from('library_categories').update({ ...names, updated_at: new Date().toISOString() }).eq('key', key);
      if (error) throw error;
      return res.json({ data: await loadCategories(true) });
    } catch (error) { return fail(res, error.status || 500, error.status ? error.message : 'មិនអាចកែប្រភេទបានទេ។'); }
  });
  // removing a category moves its books to «ផ្សេងៗ» («other» itself cannot be removed)
  app.delete('/api/admin/library/categories/:key', ...adminOnly, async (req, res) => {
    try {
      const key = clean(req.params.key, 40), list = await loadCategories(true); if (needTable(res)) return undefined;
      if (key === 'other') return fail(res, 400, 'មិនអាចលុប «ផ្សេងៗ» បានទេ។');
      if (!list.some(c => c.key === key)) return fail(res, 404, 'រកមិនឃើញប្រភេទ។');
      const { error: moveError } = await supabase.from('library_books').update({ category: 'other' }).eq('category', key);
      if (moveError) throw moveError;
      const { error } = await supabase.from('library_categories').delete().eq('key', key);
      if (error) throw error;
      return res.json({ data: await loadCategories(true) });
    } catch (error) { return fail(res, 500, 'មិនអាចលុបប្រភេទបានទេ។'); }
  });

  // ---------- public ----------
  app.get('/api/library/books', async (_req, res) => {
    try {
      res.set('Cache-Control', 'public, max-age=60, stale-while-revalidate=300');
      return res.json({ data: await loadBooks() });
    } catch (error) {
      console.error('Library list failed:', error.message);
      return fail(res, 500, 'មិនអាចផ្ទុកបញ្ជីសៀវភៅបានទេ។');
    }
  });

  // A reader opened the book: counted once per reader (browser id) per book — «សៀវភៅពេញនិយម».
  const readHits = new Map();   // ip → { n, at }: at most 120 new counts an hour from one address
  app.post('/api/library/books/:id/read', async (req, res) => {
    const id = clean(req.params.id, 64);
    const device = String(req.body?.device || '');
    if (!/^[A-Za-z0-9_-]{8,64}$/.test(device)) return fail(res, 400, 'Invalid reader.');
    const ip = String(req.ip || ''), now = Date.now(), hit = readHits.get(ip);
    if (hit && now - hit.at < 3600000 && hit.n >= 120) return res.json({ data: { counted: false } });
    if (!hit || now - hit.at >= 3600000) readHits.set(ip, { n: 1, at: now }); else hit.n += 1;
    if (readHits.size > 5000) readHits.delete(readHits.keys().next().value);
    try {
      const { data: book } = await supabase.from('library_books').select('id,status').eq('id', id).maybeSingle();
      if (book?.status !== 'published') return fail(res, 404, 'Book not found.');
      const { data, error } = await supabase.rpc('library_mark_read', { p_book: id, p_reader: 'd:' + device });
      if (error) throw error;
      return res.json({ data: { counted: true, read_count: Number(data) || 0 } });
    } catch (error) {
      console.error('Library read count failed:', error.message);
      return fail(res, 500, 'Could not count the read.');
    }
  });

  // Published PDF version rows, cached briefly so range requests do not each hit the database.
  const versionCache = new Map();
  const dropVersion = (id, lang) => versionCache.delete(id + ':' + lang);
  async function publishedPdfVersion(id, lang) {
    const key = id + ':' + lang, hit = versionCache.get(key);
    if (hit && Date.now() - hit.at < VERSION_TTL_MS) return hit.row;
    const { data: book } = await supabase.from('library_books').select('id,status,access_type').eq('id', id).maybeSingle();
    let row = null;
    if (book?.status === 'published') {
      const { data } = await supabase.from('library_book_versions').select('format,pdf_parts,pdf_bytes,revision').eq('book_id', id).eq('lang', lang).maybeSingle();
      if (isPdf(data)) row = { ...data, access_type: book.access_type || 'free' };
    }
    versionCache.set(key, { row, at: Date.now() });
    if (versionCache.size > 500) versionCache.delete(versionCache.keys().next().value);
    return row;
  }
  const partLoads = new Map();   // one Telegram download per part, even when many requests ask at once
  async function partBuffer(fileId) {
    const hit = cacheGet(fileId); if (hit) return hit;
    if (!partLoads.has(fileId)) {
      partLoads.set(fileId, downloadTelegramDocumentBuffer(fileId)
        .then(buf => { cachePut(fileId, buf); return buf; })
        .finally(() => partLoads.delete(fileId)));
    }
    return partLoads.get(fileId);
  }
  // Read-ahead (decision 2026-12-15): after a range is sent, the next parts of the book are downloaded from
  // Telegram into the cache, so turning on finds them ready. Only after the answer has ended (never delaying it),
  // at most PREFETCH_MAX at once, failures ignored (the reader's own request will try again).
  const PREFETCH_MAX = 4;
  let prefetching = 0;
  function prefetchAfter(parts, lastIndex) {
    const small = Number(parts[lastIndex]?.bytes) <= 4 * 1024 * 1024;
    const next = parts.slice(lastIndex + 1, lastIndex + 1 + (small ? 2 : 1));
    for (const part of next) {
      if (prefetching >= PREFETCH_MAX) return;
      if (!part?.file_id || cache.has(part.file_id) || partLoads.has(part.file_id)) continue;
      prefetching += 1;
      partBuffer(part.file_id).catch(() => {}).finally(() => { prefetching -= 1; });
    }
  }

  // The PDF itself: /api/library/books/:id/:lang/pdf?r=<revision>. Answers «Range: bytes=a-b» with 206,
  // downloading from Telegram only the parts that the range touches.
  const sendPdf = async (req, res, headOnly) => {
    const id = clean(req.params.id, 64);
    const lang = clean(req.params.lang, 4);
    if (!LIBRARY_LANGS.includes(lang)) return fail(res, 400, 'Invalid language.');
    try {
      const version = await publishedPdfVersion(id, lang);
      if (!version) return fail(res, 404, 'Book not found.');
      if (version.access_type === 'paid') {
        const token = req.headers.authorization?.replace(/^Bearer\s+/i, '');
        if (!token) return fail(res, 401, 'សូមចូលគណនីដើម្បីអានសៀវភៅនេះ។');
        const { data: authData, error: authError } = await supabase.auth.getUser(token);
        if (authError || !authData?.user) return fail(res, 401, 'សម័យចូលគណនីមិនត្រឹមត្រូវទេ។');
        const { data: allowed, error: accessError } = await supabase.rpc('library_has_book_access', { p_user: authData.user.id, p_book: id });
        if (accessError) throw accessError;
        if (!allowed) return fail(res, 403, 'សៀវភៅនេះត្រូវការសមាជិកភាព ឬការទិញសៀវភៅជាមុនសិន។');
      }
      const total = Number(version.pdf_bytes);
      let start = 0, end = total - 1, partial = false;
      const range = String(req.headers.range || '');
      const m = range.match(/^bytes=(\d*)-(\d*)$/);
      if (m && (m[1] || m[2])) {
        if (m[1]) { start = Number(m[1]); end = m[2] ? Math.min(Number(m[2]), total - 1) : total - 1; }
        else { start = Math.max(0, total - Number(m[2])); end = total - 1; }
        if (!(start <= end) || start >= total) { res.set('Content-Range', 'bytes */' + total); return res.status(416).end(); }
        partial = true;
      }
      // The URL carries ?r=<revision>; a replaced book gets a new revision, so this response never goes stale.
      res.set('Cache-Control', version.access_type === 'paid' ? 'private, no-store' : 'public, max-age=31536000, immutable');
      res.set('Content-Type', 'application/pdf');
      res.set('Accept-Ranges', 'bytes');
      res.set('X-Content-Type-Options', 'nosniff');
      res.set('Content-Disposition', 'inline');
      res.set('Content-Length', String(end - start + 1));
      if (partial) { res.status(206); res.set('Content-Range', `bytes ${start}-${end}/${total}`); }
      if (headOnly) return res.end();
      let offset = 0, lastIndex = -1;
      for (const [index, part] of version.pdf_parts.entries()) {
        const size = Number(part.bytes);
        const from = Math.max(start, offset), to = Math.min(end, offset + size - 1);
        if (from <= to) {
          if (res.destroyed) return;
          const buf = await partBuffer(part.file_id);
          if (!res.write(buf.subarray(from - offset, to - offset + 1))) await new Promise(r => res.once('drain', r));
          lastIndex = index;
        }
        offset += size;
        if (offset > end) break;
      }
      res.end();
      if (lastIndex >= 0) setImmediate(() => prefetchAfter(version.pdf_parts, lastIndex));
      return undefined;
    } catch (error) {
      console.error('Library PDF failed:', error.message);
      if (res.headersSent) return res.destroy();
      // an error must never be kept by a browser or a proxy (a kept 502 once broke a book until it was posted again)
      res.set('Cache-Control', 'no-store');
      return fail(res, 502, 'មិនអាចផ្ទុកសៀវភៅបានទេ។ សូមព្យាយាមម្ដងទៀត។');
    }
  };
  app.head('/api/library/books/:id/:lang/pdf', (req, res) => sendPdf(req, res, true));
  app.get('/api/library/books/:id/:lang/pdf', (req, res) => sendPdf(req, res, false));

  // ---------- KHQR settings, payment requests and access entitlements ----------
  const paymentSettings = async () => {
    const { data, error } = await supabase.from('library_payment_settings').select('monthly_price,khqr_file_id,khqr_recipient_name,khqr_version,updated_at').eq('id', 1).single();
    if (error) throw error;
    return data;
  };
  app.get('/api/library/payment-settings', async (_req, res) => {
    try {
      const settings = await paymentSettings();
      res.set('Cache-Control', 'no-store');
      return res.json({ data: { monthly_price: Number(settings.monthly_price), khqr_url: settings.khqr_file_id ? mediaProxyUrl(settings.khqr_file_id, 'image/webp') : null, khqr_recipient_name: settings.khqr_recipient_name, khqr_version: settings.khqr_version } });
    } catch (error) { return fail(res, 503, 'មិនទាន់កំណត់ KHQR សម្រាប់ការទូទាត់ទេ។'); }
  });
  app.get('/api/admin/library/payment-settings', ...adminOnly, async (_req, res) => {
    try { const settings = await paymentSettings(); return res.json({ data: { ...settings, khqr_url: settings.khqr_file_id ? mediaProxyUrl(settings.khqr_file_id, 'image/webp') : null } }); }
    catch (error) { return fail(res, 503, 'មិនអាចផ្ទុកការកំណត់ទូទាត់បានទេ។'); }
  });
  app.put('/api/admin/library/payment-settings', ...adminOnly, upload.single('khqr'), async (req, res) => {
    try {
      const monthlyPrice = Number(req.body.monthly_price);
      const recipient = clean(req.body.khqr_recipient_name, 120).trim();
      if (!Number.isFinite(monthlyPrice) || monthlyPrice <= 0 || monthlyPrice > 100000 || !recipient) return fail(res, 400, 'សូមបញ្ចូលតម្លៃសមាជិកភាព និងឈ្មោះអ្នកទទួល KHQR។');
      const previous = await paymentSettings();
      let stored = null;
      if (req.file) {
        const b = req.file.buffer;
        const valid = (b?.[0] === 0xff && b?.[1] === 0xd8 && b?.[2] === 0xff)
          || (b?.length >= 8 && b.subarray(0, 8).equals(Buffer.from([0x89,0x50,0x4e,0x47,0x0d,0x0a,0x1a,0x0a])))
          || (b?.length >= 12 && b.toString('ascii',0,4) === 'RIFF' && b.toString('ascii',8,12) === 'WEBP');
        if (!valid) return fail(res, 400, 'KHQR ត្រូវជារូប JPG, PNG ឬ WEBP។');
        stored = await uploadToTelegram(req.file, COVER_MAX_BYTES);
      }
      const { data, error } = await supabase.rpc('library_update_payment_settings', {
        p_monthly_price: monthlyPrice,
        p_khqr_file_id: stored?.fileId || null,
        p_khqr_message_id: stored?.messageId || null,
        p_khqr_recipient_name: recipient,
        p_qr_changed: Boolean(stored || recipient !== previous.khqr_recipient_name),
        p_updated_by: req.user.id
      });
      if (error) throw error;
      return res.json({ data });
    } catch (error) { console.error('Library payment settings failed:', error.message); return fail(res, 400, 'មិនអាចរក្សាទុកការកំណត់ទូទាត់បានទេ។'); }
  });

  app.post('/api/library/payment-requests', authenticate, upload.single('receipt'), async (req, res) => {
    try {
      const paymentType = req.body.payment_type === 'membership' ? 'membership' : 'book';
      const months = paymentType === 'membership' ? Number(req.body.months) : null;
      const bookId = paymentType === 'book' ? clean(req.body.book_id, 64) : null;
      if (paymentType === 'membership' && ![1,2,3].includes(months)) return fail(res, 400, 'សូមជ្រើសរយៈពេលសមាជិកភាព។');
      if (paymentType === 'book' && !/^[0-9a-f-]{36}$/i.test(bookId || '')) return fail(res, 400, 'សៀវភៅមិនត្រឹមត្រូវ។');
      const file = req.file;
      const b = file?.buffer;
      const isPdfReceipt = b?.length >= 5 && b.toString('ascii',0,5) === '%PDF-';
      const isImageReceipt = b && ((b[0] === 0xff && b[1] === 0xd8 && b[2] === 0xff)
        || (b.length >= 8 && b.subarray(0,8).equals(Buffer.from([0x89,0x50,0x4e,0x47,0x0d,0x0a,0x1a,0x0a])))
        || (b.length >= 12 && b.toString('ascii',0,4) === 'RIFF' && b.toString('ascii',8,12) === 'WEBP'));
      if (!b?.length || b.length > 20 * 1024 * 1024 || !(isPdfReceipt || isImageReceipt)) return fail(res, 400, 'សូមដាក់បង្កាន់ដៃជា JPG, PNG, WEBP ឬ PDF មិនលើស 20MB។');
      const settings = await paymentSettings();
      if (!settings.khqr_file_id || !settings.khqr_version) return fail(res, 503, 'Admin មិនទាន់កំណត់ KHQR ទេ។');
      if (Number(req.body?.khqr_version) !== Number(settings.khqr_version)) return fail(res, 409, 'KHQR ត្រូវបាន Admin ប្តូរថ្មី។ សូមផ្ទុក KHQR ឡើងវិញ ហើយពិនិត្យឈ្មោះអ្នកទទួលម្ដងទៀត។');
      let amount = Number(settings.monthly_price) * months;
      if (paymentType === 'book') {
        const { data: book, error } = await supabase.from('library_books').select('id,status,access_type,sale_price').eq('id', bookId).maybeSingle();
        if (error) throw error;
        if (!book || book.status !== 'published' || book.access_type !== 'paid') return fail(res, 404, 'រកមិនឃើញសៀវភៅដែលត្រូវទិញ។');
        const { data: has, error: accessError } = await supabase.rpc('library_has_book_access', { p_user: req.user.id, p_book: bookId });
        if (accessError) throw accessError;
        if (has) return fail(res, 409, 'គណនីនេះមានសិទ្ធិអានសៀវភៅនេះរួចហើយ។');
        const { data: pendingBook, error: pendingError } = await supabase.from('library_payment_requests')
          .select('id').eq('user_id', req.user.id).eq('book_id', bookId).eq('payment_type', 'book').eq('status', 'pending').maybeSingle();
        if (pendingError) throw pendingError;
        if (pendingBook) return fail(res, 409, 'មានសំណើទិញសៀវភៅនេះកំពុងរង់ចាំ Admin ពិនិត្យរួចហើយ។');
        amount = Number(book.sale_price);
      }
      const expectedAmount = Number(req.body.expected_amount);
      if (!Number.isFinite(expectedAmount) || Math.round(expectedAmount * 100) !== Math.round(amount * 100)) return fail(res, 409, 'តម្លៃបានផ្លាស់ប្តូរ។ សូមផ្ទុកព័ត៌មានទូទាត់ឡើងវិញ ហើយពិនិត្យចំនួនប្រាក់ម្ដងទៀត។');
      const receiptHash = createHash('sha256').update(b).digest('hex');
      const { data: duplicate } = await supabase.from('library_payment_requests').select('id').eq('receipt_sha256', receiptHash).maybeSingle();
      if (duplicate) return fail(res, 409, 'បង្កាន់ដៃនេះត្រូវបានដាក់ស្នើរួចហើយ។');
      const stored = await uploadToTelegram(file, 20 * 1024 * 1024);
      const receiptMime = isPdfReceipt ? 'application/pdf' : b[0] === 0xff ? 'image/jpeg' : b[0] === 0x89 ? 'image/png' : 'image/webp';
      const row = { user_id: req.user.id, payment_type: paymentType, months, book_id: bookId, amount, khqr_version: settings.khqr_version, receipt_file_id: stored.fileId, receipt_message_id: stored.messageId, receipt_mime_type: receiptMime, receipt_sha256: receiptHash };
      const { data, error } = await supabase.from('library_payment_requests').insert(row).select('id,status,amount,payment_type,months,book_id,created_at').single();
      if (error?.code === '23505') return fail(res, 409, 'បង្កាន់ដៃនេះត្រូវបានដាក់ស្នើរួចហើយ។');
      if (error) throw error;
      return res.status(201).json({ data });
    } catch (error) { console.error('Library payment request failed:', error.message); return fail(res, 400, 'មិនអាចដាក់សំណើទូទាត់បានទេ។'); }
  });

  app.get('/api/library/my-access', authenticate, async (req, res) => {
    try {
      const [{ data: membership, error: memberError }, { data: entitlements, error: entitlementError }, { data: requests, error: requestError }] = await Promise.all([
        supabase.from('library_memberships').select('starts_at,expires_at').eq('user_id', req.user.id).maybeSingle(),
        supabase.from('library_book_entitlements').select('book_id,granted_at').eq('user_id', req.user.id).limit(1000),
        supabase.from('library_payment_requests').select('id,payment_type,book_id,months,amount,status,created_at,rejection_note').eq('user_id', req.user.id).order('created_at', { ascending: false }).limit(50)
      ]);
      if (memberError || entitlementError || requestError) throw memberError || entitlementError || requestError;
      const bookIds = [...new Set((requests || []).map(row => row.book_id).filter(Boolean))];
      const { data: paymentBooks, error: paymentBooksError } = bookIds.length
        ? await supabase.from('library_books').select('id,library_book_versions(title,lang)').in('id', bookIds)
        : { data: [], error: null };
      if (paymentBooksError) throw paymentBooksError;
      const titles = new Map((paymentBooks || []).map(book => {
        const versions = book.library_book_versions || [];
        const preferred = versions.find(version => version.lang === 'km') || versions[0];
        return [book.id, preferred?.title || ''];
      }));
      const payments = (requests || []).map(row => ({ ...row, book_title: row.book_id ? (titles.get(row.book_id) || '') : null }));
      res.set('Cache-Control', 'no-store');
      return res.json({ data: { membership: membership || null, books: entitlements || [], payments } });
    } catch (error) { return fail(res, 503, 'មិនអាចផ្ទុកសិទ្ធិអានបានទេ។'); }
  });

  app.get('/api/admin/library/payment-requests', ...adminOnly, async (_req, res) => {
    try {
      const { data: rows, error } = await supabase.from('library_payment_requests')
        .select('id,user_id,book_id,payment_type,months,amount,khqr_version,receipt_file_id,receipt_mime_type,receipt_sha256,status,created_at,reviewed_at,rejection_note')
        .order('created_at', { ascending: false }).limit(300);
      if (error) throw error;
      const ids = [...new Set((rows || []).map(x => x.user_id))];
      const bookIds = [...new Set((rows || []).map(x => x.book_id).filter(Boolean))];
      const [{ data: profiles, error: profileError }, { data: books, error: booksError }] = await Promise.all([
        ids.length ? supabase.from('profiles').select('id,display_name').in('id', ids) : Promise.resolve({ data: [], error: null }),
        bookIds.length ? supabase.from('library_books').select('id,library_book_versions(title,lang)').in('id', bookIds) : Promise.resolve({ data: [], error: null })
      ]);
      if (profileError || booksError) throw profileError || booksError;
      const users = new Map((profiles || []).map(p => [p.id, p]));
      const titles = new Map((books || []).map(book => {
        const versions = book.library_book_versions || [];
        const preferred = versions.find(version => version.lang === 'km') || versions[0];
        return [book.id, preferred?.title || ''];
      }));
      const data = await Promise.all((rows || []).map(async row => {
        const auth = await supabase.auth.admin.getUserById(row.user_id);
        return { ...row, book_title: row.book_id ? (titles.get(row.book_id) || '') : null, receipt_url: mediaProxyUrl(row.receipt_file_id, row.receipt_mime_type || 'application/octet-stream'), user: { id: row.user_id, display_name: users.get(row.user_id)?.display_name || '', email: auth.data?.user?.email || '' } };
      }));
      return res.json({ data });
    } catch (error) { console.error('Library payment list failed:', error.message); return fail(res, 503, 'មិនអាចផ្ទុកសំណើទូទាត់បានទេ។'); }
  });

  // Admin «អ្នកប្រើប្រាស់» tab (owner 2026-12-22): everyone who has paid, read-only.
  app.get('/api/admin/library/users', ...adminOnly, async (_req, res) => {
    try {
      const [{ data: members, error: membersError }, { data: owned, error: ownedError }, { data: paid, error: paidError }] = await Promise.all([
        supabase.from('library_memberships').select('user_id,starts_at,expires_at').limit(2000),
        supabase.from('library_book_entitlements').select('user_id,book_id').limit(5000),
        supabase.from('library_payment_requests').select('user_id,amount,reviewed_at,created_at').eq('status', 'approved').limit(5000)
      ]);
      if (membersError || ownedError || paidError) throw membersError || ownedError || paidError;
      const people = new Map();
      const person = id => { if (!people.has(id)) people.set(id, { user_id: id, membership_starts_at: null, membership_expires_at: null, book_count: 0, total_paid: 0, last_paid_at: null }); return people.get(id); };
      (members || []).forEach(m => Object.assign(person(m.user_id), { membership_starts_at: m.starts_at, membership_expires_at: m.expires_at }));
      (owned || []).forEach(o => { person(o.user_id).book_count += 1; });
      (paid || []).forEach(p => {
        const row = person(p.user_id), at = p.reviewed_at || p.created_at;
        row.total_paid = Math.round((row.total_paid + Number(p.amount || 0)) * 100) / 100;
        if (at && (!row.last_paid_at || at > row.last_paid_at)) row.last_paid_at = at;
      });
      const ids = [...people.keys()].slice(0, 500);
      const { data: profiles, error: profileError } = ids.length ? await supabase.from('profiles').select('id,display_name,avatar_url').in('id', ids) : { data: [], error: null };
      if (profileError) throw profileError;
      const names = new Map((profiles || []).map(p => [p.id, p]));
      const data = await Promise.all(ids.map(async id => {
        const auth = await supabase.auth.admin.getUserById(id).catch(() => null);
        const profile = names.get(id) || {};
        return { ...people.get(id), name: profile.display_name || '', avatar_url: profile.avatar_url || '', email: auth?.data?.user?.email || '' };
      }));
      data.sort((a, b) => String(b.last_paid_at || '').localeCompare(String(a.last_paid_at || '')));
      return res.json({ data });
    } catch (error) { console.error('Library users list failed:', error.message); return fail(res, 503, 'មិនអាចផ្ទុកបញ្ជីអ្នកប្រើប្រាស់បានទេ។'); }
  });

  app.post('/api/admin/library/payment-requests/:id/approve', ...adminOnly, async (req, res) => {
    const id = clean(req.params.id, 64);
    if (!/^[0-9a-f-]{36}$/i.test(id)) return fail(res, 400, 'សំណើមិនត្រឹមត្រូវ។');
    try {
      const { data, error } = await supabase.rpc('library_approve_payment', { p_request: id, p_admin: req.user.id });
      if (error) {
        const msg = String(error.message || '');
        if (msg.includes('PAYMENT_ALREADY_REVIEWED')) return fail(res, 409, 'សំណើនេះត្រូវបានពិនិត្យរួចហើយ។');
        if (msg.includes('PAYMENT_NOT_FOUND')) return fail(res, 404, 'រកមិនឃើញសំណើទូទាត់។');
        if (msg.includes('BOOK_ALREADY_OWNED')) return fail(res, 409, 'គណនីនេះមានសិទ្ធិអានសៀវភៅនេះរួចហើយ។');
        throw error;
      }
      return res.json({ data });
    } catch (error) { console.error('Library payment approval failed:', error.message); return fail(res, 400, 'មិនអាចអនុម័តការទូទាត់បានទេ។'); }
  });
  app.post('/api/admin/library/payment-requests/:id/reject', ...adminOnly, async (req, res) => {
    const id = clean(req.params.id, 64), note = clean(req.body?.note, 300).trim();
    if (!/^[0-9a-f-]{36}$/i.test(id)) return fail(res, 400, 'សំណើមិនត្រឹមត្រូវ។');
    if (!note) return fail(res, 400, 'សូមបញ្ចូលមូលហេតុនៃការបដិសេធ។');
    try {
      const { data, error } = await supabase.from('library_payment_requests').update({ status: 'rejected', reviewed_by: req.user.id, reviewed_at: new Date().toISOString(), rejection_note: note || null }).eq('id', id).eq('status', 'pending').select('id,status').maybeSingle();
      if (error) throw error;
      if (!data) return fail(res, 409, 'សំណើនេះត្រូវបានពិនិត្យរួចហើយ ឬមិនមានទេ។');
      return res.json({ data });
    } catch (error) { return fail(res, 400, 'មិនអាចបដិសេធសំណើបានទេ។'); }
  });

  // ---------- highlights: each signed-in reader's own marker strokes, by book, language and page ----------
  // A stroke is { c: colour, o: strength 20–75, p: [x, y, x, y, …] } in page units (0–1). Only the reader sees them.
  const MARK_COLORS = ['yellow', 'green', 'pink'];
  const MARK_STROKES = 200, MARK_NUMBERS = 600;   // one page stays well under the 1 MB request limit
  const cleanStrokes = list => {
    if (!Array.isArray(list) || list.length > MARK_STROKES) return null;
    const out = [];
    for (const m of list) {
      if (!m || !MARK_COLORS.includes(m.c) || !Array.isArray(m.p) || m.p.length < 2 || m.p.length > MARK_NUMBERS || m.p.length % 2) return null;
      const o = Math.round(Number(m.o) || 40);
      if (o < 20 || o > 75) return null;
      const p = m.p.map(Number);
      if (p.some(v => !Number.isFinite(v) || v < 0 || v > 1)) return null;
      out.push({ c: m.c, o, p: p.map(v => Math.round(v * 10000) / 10000) });
    }
    return out;
  };
  const markParams = req => {
    const id = clean(req.params.id, 64), lang = String(req.params.lang || ''), page = Number(req.params.page);
    if (!/^[0-9a-f-]{36}$/i.test(id) || !LIBRARY_LANGS.includes(lang) || !Number.isInteger(page) || page < 0 || page >= MAX_PAGES) return null;
    return { id, lang, page };
  };
  // Reading position belongs to the signed-in account, not this browser/device.
  app.get('/api/library/progress', authenticate, async (req, res) => {
    try {
      const { data, error } = await supabase.from('library_reading_progress')
        .select('book_id,lang,page,pct,updated_at')
        .eq('user_id', req.user.id)
        .order('updated_at', { ascending: false })
        .limit(2000);
      if (error) throw error;
      res.set('Cache-Control', 'no-store');
      return res.json({ data: data || [] });
    } catch (error) {
      console.error('Library reading progress load failed:', error.message);
      return fail(res, 503, 'Reading progress is temporarily unavailable.');
    }
  });

  app.put('/api/library/books/:id/progress', authenticate, async (req, res) => {
    const id = clean(req.params.id, 64);
    const lang = String(req.body?.lang || '');
    const page = Number(req.body?.page);
    const pct = Number(req.body?.pct);
    if (!/^[0-9a-f-]{36}$/i.test(id) || !LIBRARY_LANGS.includes(lang) ||
        !Number.isInteger(page) || page < 0 || page >= MAX_PAGES ||
        !Number.isFinite(pct) || pct < 0 || pct > 1) {
      return fail(res, 400, 'Invalid reading position.');
    }
    try {
      const { data: book, error: bookError } = await supabase.from('library_books')
        .select('id,status').eq('id', id).maybeSingle();
      if (bookError) throw bookError;
      if (book?.status !== 'published') return fail(res, 404, 'Book not found.');

      const { data: version, error: versionError } = await supabase.from('library_book_versions')
        .select('page_count').eq('book_id', id).eq('lang', lang).eq('format', 'pdf').maybeSingle();
      if (versionError) throw versionError;
      if (!version || page > Number(version.page_count || 0) + 2) return fail(res, 400, 'Invalid reading page.');

      const { error } = await supabase.from('library_reading_progress').upsert({
        user_id: req.user.id,
        book_id: id,
        lang,
        page,
        pct: Math.round(pct * 10000) / 10000,
        updated_at: new Date().toISOString()
      }, { onConflict: 'user_id,book_id' });
      if (error) throw error;
      res.set('Cache-Control', 'no-store');
      return res.json({ data: { saved: true } });
    } catch (error) {
      console.error('Library reading progress save failed:', error.message);
      return fail(res, 503, 'Reading progress could not be saved.');
    }
  });

  app.get('/api/library/books/:id/highlights', authenticate, async (req, res) => {
    const id = clean(req.params.id, 64);
    if (!/^[0-9a-f-]{36}$/i.test(id)) return fail(res, 400, 'Invalid book.');
    try {
      const { data, error } = await supabase.from('library_highlights').select('lang,page,strokes').eq('user_id', req.user.id).eq('book_id', id).limit(MAX_PAGES);
      if (error) throw error;
      const out = {};
      for (const row of data || []) (out[row.lang] = out[row.lang] || {})[row.page] = row.strokes || [];
      res.set('Cache-Control', 'no-store');
      return res.json({ data: out });
    } catch (error) {
      console.error('Library highlights load failed:', error.message);
      return fail(res, 500, 'មិនអាចផ្ទុកហាយឡាយបានទេ។');
    }
  });
  app.put('/api/library/books/:id/highlights/:lang/:page', authenticate, async (req, res) => {
    const at = markParams(req);
    if (!at) return fail(res, 400, 'Invalid page.');
    const strokes = cleanStrokes(req.body?.strokes);
    if (!strokes) return fail(res, 400, 'Invalid highlights.');
    try {
      const { data: book } = await supabase.from('library_books').select('id,status').eq('id', at.id).maybeSingle();
      if (book?.status !== 'published') return fail(res, 404, 'Book not found.');
      const key = { user_id: req.user.id, book_id: at.id, lang: at.lang, page: at.page };
      const { error } = strokes.length
        ? await supabase.from('library_highlights').upsert({ ...key, strokes, updated_at: new Date().toISOString() }, { onConflict: 'user_id,book_id,lang,page' })
        : await supabase.from('library_highlights').delete().eq('user_id', key.user_id).eq('book_id', key.book_id).eq('lang', key.lang).eq('page', key.page);
      if (error) throw error;
      return res.json({ data: { saved: strokes.length } });
    } catch (error) {
      console.error('Library highlights save failed:', error.message);
      return fail(res, 500, 'មិនអាចរក្សាទុកហាយឡាយបានទេ។');
    }
  });

  // ---------- Admin shops only ----------

  app.get('/api/admin/library/shops', ...adminOnly, async (_req, res) => {
    try { return res.json({ data: await adminShopIds() }); }
    catch (error) { return fail(res, 500, error.message); }
  });

  app.get('/api/admin/library/books', ...adminOnly, async (_req, res) => {
    try { return res.json({ data: await loadBooks({ includeDrafts: true }) }); }
    catch (error) { return fail(res, 500, error.message); }
  });

  // ---- authors (name + photo), chosen or created in the post drawer ----
  app.get('/api/admin/library/authors', ...adminOnly, async (_req, res) => {
    try {
      const { data, error } = await supabase.from('library_authors').select('id,name,photo_file_id').order('name').limit(2000);
      if (error) throw error;
      return res.json({ data: (data || []).map(publicAuthor) });
    } catch (error) { return fail(res, 500, error.message); }
  });
  // Create an author; the same name (any case) returns the author that already exists (a new photo replaces the old one).
  app.post('/api/admin/library/authors', ...adminOnly, upload.single('photo'), async (req, res) => {
    try {
      const name = clean(req.body.name, 120).replace(/\s+/g, ' ').trim();
      if (!name) return fail(res, 400, 'សូមវាយឈ្មោះអ្នកនិពន្ធ។');
      const photo = req.file ? await uploadToTelegram(req.file, COVER_MAX_BYTES) : null;
      const { data: rows, error: findError } = await supabase.from('library_authors').select('id,name,photo_file_id').ilike('name', name.replace(/[\\%_]/g, m => '\\' + m)).limit(1);
      if (findError) throw findError;
      let author = rows?.[0] || null;
      if (author && photo) {
        const { data, error } = await supabase.from('library_authors').update({ photo_file_id: photo.fileId, photo_message_id: photo.messageId, updated_at: new Date().toISOString() }).eq('id', author.id).select('id,name,photo_file_id').single();
        if (error) throw error;
        author = data;
      } else if (!author) {
        const { data, error } = await supabase.from('library_authors').insert({ name, created_by: req.user.id, ...(photo ? { photo_file_id: photo.fileId, photo_message_id: photo.messageId } : {}) }).select('id,name,photo_file_id').single();
        if (error) throw error;
        author = data;
      }
      return res.status(201).json({ data: publicAuthor(author) });
    } catch (error) {
      console.error('Library author save failed:', error.message);
      return fail(res, 400, error.message || 'មិនអាចរក្សាទុកអ្នកនិពន្ធបានទេ។');
    }
  });
  // Edit an author: new name and / or new photo (every book of the author shows it at once).
  app.patch('/api/admin/library/authors/:id', ...adminOnly, upload.single('photo'), async (req, res) => {
    try {
      const id = clean(req.params.id, 64);
      const { data: author, error: findError } = await supabase.from('library_authors').select('id,name,photo_file_id').eq('id', id).maybeSingle();
      if (findError) throw findError;
      if (!author) return fail(res, 404, 'រកមិនឃើញអ្នកនិពន្ធ។');
      const patch = { updated_at: new Date().toISOString() };
      if (req.body.name !== undefined) {
        const name = clean(req.body.name, 120).replace(/\s+/g, ' ').trim();
        if (!name) return fail(res, 400, 'សូមវាយឈ្មោះអ្នកនិពន្ធ។');
        if (name.toLowerCase() !== String(author.name).trim().toLowerCase()) {
          const { data: same, error: sameError } = await supabase.from('library_authors').select('id').ilike('name', name.replace(/[\\%_]/g, m => '\\' + m)).limit(1);
          if (sameError) throw sameError;
          if (same?.length && same[0].id !== id) return fail(res, 409, 'មានអ្នកនិពន្ធឈ្មោះនេះរួចហើយ។');
        }
        patch.name = name;
      }
      if (req.file) { const photo = await uploadToTelegram(req.file, COVER_MAX_BYTES); patch.photo_file_id = photo.fileId; patch.photo_message_id = photo.messageId; }
      const { data, error } = await supabase.from('library_authors').update(patch).eq('id', id).select('id,name,photo_file_id').single();
      if (error) throw error;
      // keep the books' own author text (search, old readers) the same as the author's name
      if (patch.name) { const { error: bookError } = await supabase.from('library_books').update({ author: patch.name }).eq('author_id', id); if (bookError) throw bookError; }
      return res.json({ data: publicAuthor(data) });
    } catch (error) {
      console.error('Library author edit failed:', error.message);
      return fail(res, 400, error.message || 'មិនអាចរក្សាទុកអ្នកនិពន្ធបានទេ។');
    }
  });
  async function authorFields(authorId) {
    const id = clean(authorId, 64);
    if (!id) return { author_id: null };
    const { data, error } = await supabase.from('library_authors').select('id,name').eq('id', id).maybeSingle();
    if (error) throw error;
    if (!data) throw new Error('រកមិនឃើញអ្នកនិពន្ធ។');
    return { author_id: data.id, author: data.name };
  }

  async function saveCover(file) {
    if (!file) return null;
    const stored = await uploadToTelegram(file, COVER_MAX_BYTES);
    return { cover_file_id: stored.fileId, cover_message_id: stored.messageId };
  }
  // Covers inside the book: a tick and a picture each for the front and the back (the front picture is optional:
  // without one, the card cover is used). Fields: front_cover / back_cover ('true' / 'false'), files front_image / back_image.
  const coverFields = upload.fields([{ name: 'cover', maxCount: 1 }, { name: 'front_image', maxCount: 1 }, { name: 'back_image', maxCount: 1 }]);
  const fileOf = (req, name) => req.files?.[name]?.[0] || null;
  async function innerCoverPatch(req) {
    const patch = {};
    if (req.body.front_cover !== undefined) patch.front_cover = req.body.front_cover === 'true';
    if (req.body.back_cover !== undefined) patch.back_cover = req.body.back_cover === 'true';
    const front = fileOf(req, 'front_image'), back = fileOf(req, 'back_image');
    if (front) { const s = await uploadToTelegram(front, COVER_MAX_BYTES); Object.assign(patch, { front_cover_file_id: s.fileId, front_cover_message_id: s.messageId }); }
    if (back) { const s = await uploadToTelegram(back, COVER_MAX_BYTES); Object.assign(patch, { back_cover_file_id: s.fileId, back_cover_message_id: s.messageId }); }
    if (req.body.clear_front_image === 'true' && !front) Object.assign(patch, { front_cover_file_id: null, front_cover_message_id: null });
    return patch;
  }

  app.post('/api/admin/library/books', ...adminOnly, coverFields, async (req, res) => {
    try {
      const vendorId = clean(req.body.vendor_id, 64);
      const shops = await adminShopIds();
      if (!shops.some(s => s.id === vendorId)) return fail(res, 403, 'មានតែហាងរបស់ Admin ទេដែលអាចផុសសៀវភៅ។');
      const cover = await saveCover(fileOf(req, 'cover'));
      const inner = await innerCoverPatch(req);
      const accessType = req.body.access_type === 'paid' ? 'paid' : 'free';
      const originalPrice = req.body.original_price === '' || req.body.original_price == null ? null : Number(req.body.original_price);
      const salePrice = req.body.sale_price === '' || req.body.sale_price == null ? null : Number(req.body.sale_price);
      if (accessType === 'paid' && (!Number.isFinite(salePrice) || salePrice <= 0 || (originalPrice != null && (!Number.isFinite(originalPrice) || originalPrice < salePrice)))) return fail(res, 400, 'តម្លៃសៀវភៅមិនត្រឹមត្រូវ។');
      const row = {
        content_type: req.body.content_type === 'audiobook' ? 'audiobook' : 'pdf',
        access_type: accessType, original_price: accessType === 'paid' ? originalPrice : null, sale_price: accessType === 'paid' ? salePrice : null,
        vendor_id: vendorId,
        author: clean(req.body.author, 120),
        ...(req.body.author_id ? await authorFields(req.body.author_id) : {}),
        category: await cleanCategory(req.body.category),
        color_index: Math.max(0, Math.min(11, Number(req.body.color_index) || 0)),
        status: 'draft',
        created_by: req.user.id,
        ...(cover || {}),
        ...inner
      };
      const { data, error } = await supabase.from('library_books').insert(row).select('id').single();
      if (error) throw error;
      return res.status(201).json({ data: { id: data.id } });
    } catch (error) {
      console.error('Library create failed:', error.message);
      return fail(res, 400, error.message || 'មិនអាចបង្កើតសៀវភៅបានទេ។');
    }
  });

  app.patch('/api/admin/library/books/:id', ...adminOnly, coverFields, async (req, res) => {
    try {
      const id = clean(req.params.id, 64);
      const patch = { updated_at: new Date().toISOString() };
      if (req.body.content_type !== undefined) patch.content_type = req.body.content_type === 'audiobook' ? 'audiobook' : 'pdf';
      if (req.body.access_type !== undefined) {
        const accessType = req.body.access_type === 'paid' ? 'paid' : 'free';
        const originalPrice = req.body.original_price === '' || req.body.original_price == null ? null : Number(req.body.original_price);
        const salePrice = req.body.sale_price === '' || req.body.sale_price == null ? null : Number(req.body.sale_price);
        if (accessType === 'paid' && (!Number.isFinite(salePrice) || salePrice <= 0 || (originalPrice != null && (!Number.isFinite(originalPrice) || originalPrice < salePrice)))) return fail(res, 400, 'តម្លៃសៀវភៅមិនត្រឹមត្រូវ។');
        Object.assign(patch, { access_type: accessType, original_price: accessType === 'paid' ? originalPrice : null, sale_price: accessType === 'paid' ? salePrice : null });
      }
      if (req.body.author !== undefined) patch.author = clean(req.body.author, 120);
      if (req.body.author_id !== undefined) Object.assign(patch, await authorFields(req.body.author_id));
      if (req.body.category !== undefined) patch.category = await cleanCategory(req.body.category);
      if (req.body.color_index !== undefined) patch.color_index = Math.max(0, Math.min(11, Number(req.body.color_index) || 0));
      if (req.body.clear_cover === 'true') { patch.cover_file_id = null; patch.cover_message_id = null; }
      const cover = await saveCover(fileOf(req, 'cover'));
      if (cover) Object.assign(patch, cover);
      Object.assign(patch, await innerCoverPatch(req));
      if (req.body.status === 'hidden') patch.status = 'hidden';
      // Admin «សៀវភៅ» tab (owner 2026-12-22): show a hidden book again — only when it has something to read or listen to.
      if (req.body.status === 'published') {
        const [{ data: current }, { count: fileCount }] = await Promise.all([
          supabase.from('library_books').select('content_type').eq('id', id).maybeSingle(),
          supabase.from('library_book_versions').select('lang', { count: 'exact', head: true }).eq('book_id', id).gt('pdf_bytes', 0)
        ]);
        let ready = Number(fileCount || 0) > 0;
        if (current?.content_type === 'audiobook') {
          const { count: partCount } = await supabase.from('library_audiobook_parts').select('id', { count: 'exact', head: true }).eq('book_id', id);
          ready = Number(partCount || 0) > 0;
        }
        if (!ready) return fail(res, 400, 'សៀវភៅនេះមិនទាន់មានឯកសារ ឬ Part ទេ ទើបមិនអាចបង្ហាញបាន។');
        patch.status = 'published';
      }
      const { error } = await supabase.from('library_books').update(patch).eq('id', id);
      if (error) throw error;
      LIBRARY_LANGS.forEach(lang => dropVersion(id, lang));
      if (Object.keys(patch).some(k => k.startsWith('front_cover') || k.startsWith('back_cover'))) innerCoverOffAt = 0;   // the columns exist
      const [book] = await loadBooks({ includeDrafts: true, id });
      return res.json({ data: book || null });
    } catch (error) {
      console.error('Library update failed:', error.message);
      return fail(res, 400, error.message || 'មិនអាចរក្សាទុកបានទេ។');
    }
  });

  // PDF posting, step 1 (repeated): one part of the PDF file (the whole file when it is under 18 MB).
  app.post('/api/admin/library/books/:id/versions/:lang/parts', ...adminOnly, upload.single('file'), async (req, res) => {
    const id = clean(req.params.id, 64);
    const lang = clean(req.params.lang, 4);
    const index = Number(req.body.index);
    const buf = req.file?.buffer;
    if (!LIBRARY_LANGS.includes(lang) || !Number.isInteger(index) || index < 0 || index >= MAX_PARTS) return fail(res, 400, 'Invalid part.');
    if (!buf?.length || buf.length > PART_MAX_BYTES) return fail(res, 400, 'Part too large.');
    if (index === 0 && buf.toString('latin1', 0, 5) !== '%PDF-') return fail(res, 400, 'សូមជ្រើសឯកសារ PDF ប៉ុណ្ណោះ។');
    try {
      const { data: book } = await supabase.from('library_books').select('id,status').eq('id', id).maybeSingle();
      if (!book || book.status === 'hidden') return fail(res, 404, 'Book not found.');
      const sent = await sendDocument(buf, `book-${id}-${lang}-${index}.pdf${index ? '.part' : ''}`, 'application/octet-stream');
      cachePut(sent.fileId, buf);
      return res.json({ data: { index, file_id: sent.fileId, message_id: sent.messageId, bytes: buf.length } });
    } catch (error) {
      console.error('Library part upload failed:', error.message);
      return fail(res, 502, 'មិនអាចផុសឯកសារបានទេ៖ ' + clean(error.message, 200));
    }
  });

  // PDF posting, step 2: save the version (title, pages, page shape, contents, parts in order).
  app.put('/api/admin/library/books/:id/versions/:lang/pdf', ...adminOnly, async (req, res) => {
    const id = clean(req.params.id, 64);
    const lang = clean(req.params.lang, 4);
    if (!LIBRARY_LANGS.includes(lang)) return fail(res, 400, 'Invalid language.');
    const body = req.body || {};
    const pageCount = Number(body.page_count);
    const ratio = Number(body.ratio);
    const title = clean(body.title, 160);
    if (!title) return fail(res, 400, 'សូមបញ្ចូលចំណងជើង។');
    if (!Number.isInteger(pageCount) || pageCount < 1 || pageCount > MAX_PAGES) return fail(res, 400, 'ចំនួនទំព័រមិនត្រឹមត្រូវ។');
    if (!(ratio > 0.3 && ratio < 4)) return fail(res, 400, 'Invalid page shape.');
    const list = Array.isArray(body.parts) ? body.parts : [];
    if (!list.length || list.length > MAX_PARTS) return fail(res, 400, 'ឯកសារមិនគ្រប់។');
    const parts = [];
    for (const x of list) {
      const bytes = Number(x?.bytes);
      if (typeof x?.file_id !== 'string' || !x.file_id || x.file_id.length > 200 || !Number.isInteger(bytes) || bytes < 1 || bytes > PART_MAX_BYTES) return fail(res, 400, 'ឯកសារមិនគ្រប់។');
      parts.push({ file_id: x.file_id, message_id: clean(String(x.message_id || ''), 40), bytes });
    }
    const total = parts.reduce((sum, x) => sum + x.bytes, 0);
    const toc = (Array.isArray(body.toc) ? body.toc : []).slice(0, 300)
      .map(t => ({ t: clean(t?.t, 200), p: Number(t?.p) }))
      .filter(t => t.t && Number.isInteger(t.p) && t.p >= 0 && t.p < pageCount);
    try {
      const { data: book } = await supabase.from('library_books').select('id,status').eq('id', id).maybeSingle();
      if (!book || book.status === 'hidden') return fail(res, 404, 'Book not found.');
      const { data: previous } = await supabase.from('library_book_versions').select('revision').eq('book_id', id).eq('lang', lang).maybeSingle();
      const now = new Date().toISOString();
      const row = {
        book_id: id, lang, title, format: 'pdf', page_count: pageCount, page_ratio: Math.round(ratio * 10000) / 10000,
        pdf_parts: parts, pdf_bytes: total, chapters: toc, chunks: [], word_count: 0,
        source_file_id: null, source_message_id: null, revision: (previous?.revision || 0) + 1, updated_at: now
      };
      const { error } = await supabase.from('library_book_versions').upsert(row, { onConflict: 'book_id,lang' });
      if (error) throw error;
      await supabase.from('library_books').update({ status: 'published', updated_at: now }).eq('id', id);
      dropVersion(id, lang);
      const [result] = await loadBooks({ includeDrafts: true, id });
      return res.json({ data: result || null });
    } catch (error) {
      console.error('Library PDF save failed:', error.message);
      return fail(res, 502, 'មិនអាចរក្សាទុកសៀវភៅបានទេ៖ ' + clean(error.message, 200));
    }
  });

  app.patch('/api/admin/library/books/:id/versions/:lang', ...adminOnly, async (req, res) => {
    const id = clean(req.params.id, 64);
    const lang = clean(req.params.lang, 4);
    const title = clean(req.body?.title, 160);
    if (!LIBRARY_LANGS.includes(lang) || !title) return fail(res, 400, 'សូមបញ្ចូលចំណងជើង។');
    const { error } = await supabase.from('library_book_versions').update({ title, updated_at: new Date().toISOString() }).eq('book_id', id).eq('lang', lang);
    if (error) return fail(res, 400, error.message);
    const [book] = await loadBooks({ includeDrafts: true, id });
    return res.json({ data: book || null });
  });

  app.delete('/api/admin/library/books/:id/versions/:lang', ...adminOnly, async (req, res) => {
    const id = clean(req.params.id, 64);
    const lang = clean(req.params.lang, 4);
    if (!LIBRARY_LANGS.includes(lang)) return fail(res, 400, 'Invalid language.');
    const { error } = await supabase.from('library_book_versions').delete().eq('book_id', id).eq('lang', lang);
    if (error) return fail(res, 400, error.message);
    dropVersion(id, lang);
    const { count } = await supabase.from('library_book_versions').select('id', { count: 'exact', head: true }).eq('book_id', id);
    if (!count) await supabase.from('library_books').update({ status: 'draft', updated_at: new Date().toISOString() }).eq('id', id);
    const [book] = await loadBooks({ includeDrafts: true, id });
    return res.json({ data: book || null });
  });


  // ---------- Audiobooks: YouTube parts and account-synced listening position ----------
  const youtubeVideoId = value => {
    const raw = String(value || '').trim();
    if (/^[A-Za-z0-9_-]{11}$/.test(raw)) return raw;
    try {
      const u = new URL(raw);
      if (u.hostname === 'youtu.be' || u.hostname.endsWith('.youtu.be')) return (u.pathname.split('/').filter(Boolean)[0] || '').slice(0, 11);
      if (u.hostname === 'youtube.com' || u.hostname.endsWith('.youtube.com')) {
        const id = u.searchParams.get('v') || u.pathname.match(/\/(?:embed|shorts|live)\/([A-Za-z0-9_-]{11})/)?.[1] || '';
        return id;
      }
    } catch {}
    return '';
  };

  app.put('/api/admin/library/books/:id/audiobook', ...adminOnly, async (req, res) => {
    const id = clean(req.params.id, 64);
    const title = clean(req.body?.title, 160);
    const rawParts = Array.isArray(req.body?.parts) ? req.body.parts : [];
    if (!/^[0-9a-f-]{36}$/i.test(id) || !title || !rawParts.length || rawParts.length > 200) {
      return fail(res, 400, 'សូមបញ្ចូលចំណងជើង និង Part យ៉ាងហោចណាស់ ១។');
    }
    const parts = [];
    for (let i = 0; i < rawParts.length; i += 1) {
      const item = rawParts[i] || {};
      const url = String(item.youtube_url || item.url || '').trim();
      const videoId = youtubeVideoId(url);
      const partTitle = clean(item.title || ('Part ' + String(i + 1).padStart(2, '0')), 160);
      if (!/^[A-Za-z0-9_-]{11}$/.test(videoId) || !url || url.length > 2048 || !partTitle) return fail(res, 400, 'តំណ YouTube ឬឈ្មោះ Part មិនត្រឹមត្រូវ។');
      parts.push({ book_id: id, part_number: i + 1, title: partTitle, youtube_url: url, youtube_video_id: videoId });
    }
    try {
      const { data: book, error: bookError } = await supabase.from('library_books').select('id,status').eq('id', id).maybeSingle();
      if (bookError) throw bookError;
      if (!book || book.status === 'hidden') return fail(res, 404, 'Book not found.');
      const { data: previous, error: previousError } = await supabase.from('library_book_versions').select('revision').eq('book_id', id).eq('lang', 'km').maybeSingle();
      if (previousError) throw previousError;
      const now = new Date().toISOString();
      const { error: versionError } = await supabase.from('library_book_versions').upsert({
        book_id: id, lang: 'km', title, format: 'text', page_count: 0, page_ratio: null,
        chapters: [], chunks: [], word_count: 0, source_file_id: null, source_message_id: null,
        revision: (Number(previous?.revision) || 0) + 1, updated_at: now
      }, { onConflict: 'book_id,lang' });
      if (versionError) throw versionError;
      const { error: insertError } = await supabase.from('library_audiobook_parts').upsert(parts, { onConflict: 'book_id,part_number' });
      if (insertError) throw insertError;
      const { error: deleteError } = await supabase.from('library_audiobook_parts').delete().eq('book_id', id).gt('part_number', parts.length);
      if (deleteError) throw deleteError;
      const { error: updateError } = await supabase.from('library_books').update({ content_type: 'audiobook', status: 'published', updated_at: now }).eq('id', id);
      if (updateError) throw updateError;
      const [result] = await loadBooks({ includeDrafts: true, id });
      return res.json({ data: result || null });
    } catch (error) {
      console.error('Audiobook save failed:', error.message);
      return fail(res, 500, 'មិនអាចរក្សាទុកសៀវភៅសំឡេងបានទេ។');
    }
  });


  app.get('/api/library/books/:id/audiobook', authenticate, async (req, res) => {
    const id = clean(req.params.id, 64);
    if (!/^[0-9a-f-]{36}$/i.test(id)) return fail(res, 400, 'Invalid book.');
    try {
      const { data: access, error: accessError } = await supabase.rpc('library_has_book_access', { p_user: req.user.id, p_book: id });
      if (accessError) throw accessError;
      if (!access) return fail(res, 403, 'សូមទិញសិទ្ធិ ឬចូលគណនីដែលមានសិទ្ធិដើម្បីស្តាប់។');
      const { data: book, error: bookError } = await supabase.from('library_books')
        .select('id,content_type,status').eq('id', id).maybeSingle();
      if (bookError) throw bookError;
      if (!book || book.status !== 'published' || book.content_type !== 'audiobook') return fail(res, 404, 'Book not found.');
      const { data, error } = await supabase.from('library_audiobook_parts')
        .select('id,part_number,title,youtube_url,youtube_video_id').eq('book_id', id).order('part_number', { ascending: true });
      if (error) throw error;
      res.set('Cache-Control', 'private, no-store');
      return res.json({ data: data || [] });
    } catch (error) {
      console.error('Audiobook parts load failed:', error.message);
      return fail(res, 503, 'មិនអាចផ្ទុកបញ្ជី Part បានទេ។');
    }
  });

  app.get('/api/library/books/:id/audiobook-progress', authenticate, async (req, res) => {
    const id = clean(req.params.id, 64);
    if (!/^[0-9a-f-]{36}$/i.test(id)) return fail(res, 400, 'Invalid book.');
    try {
      const { data: access, error: accessError } = await supabase.rpc('library_has_book_access', { p_user: req.user.id, p_book: id });
      if (accessError) throw accessError;
      if (!access) return fail(res, 403, 'សូមទិញសិទ្ធិ ឬចូលគណនីដែលមានសិទ្ធិដើម្បីស្តាប់។');
      const { data, error } = await supabase.from('library_audiobook_progress')
        .select('book_id,part_id,position_seconds,updated_at').eq('user_id', req.user.id).eq('book_id', id).maybeSingle();
      if (error) throw error;
      res.set('Cache-Control', 'no-store');
      return res.json({ data: data || null });
    } catch (error) {
      console.error('Audiobook progress load failed:', error.message);
      return fail(res, 503, 'មិនអាចផ្ទុកទីតាំងស្តាប់បានទេ។');
    }
  });

  app.put('/api/library/books/:id/audiobook-progress', authenticate, async (req, res) => {
    const id = clean(req.params.id, 64), partId = clean(req.body?.part_id, 64);
    const position = Number(req.body?.position_seconds);
    if (!/^[0-9a-f-]{36}$/i.test(id) || !/^[0-9a-f-]{36}$/i.test(partId) ||
        !Number.isInteger(position) || position < 0 || position > 86400 * 30) {
      return fail(res, 400, 'Invalid listening position.');
    }
    try {
      const { data: access, error: accessError } = await supabase.rpc('library_has_book_access', { p_user: req.user.id, p_book: id });
      if (accessError) throw accessError;
      if (!access) return fail(res, 403, 'សូមទិញសិទ្ធិ ឬចូលគណនីដែលមានសិទ្ធិដើម្បីស្តាប់។');
      const { data: part, error: partError } = await supabase.from('library_audiobook_parts')
        .select('id').eq('id', partId).eq('book_id', id).maybeSingle();
      if (partError) throw partError;
      if (!part) return fail(res, 400, 'Invalid audiobook part.');
      const { error } = await supabase.from('library_audiobook_progress').upsert({
        user_id: req.user.id, book_id: id, part_id: partId,
        position_seconds: position, updated_at: new Date().toISOString()
      }, { onConflict: 'user_id,book_id' });
      if (error) throw error;
      res.set('Cache-Control', 'no-store');
      return res.json({ data: { saved: true } });
    } catch (error) {
      console.error('Audiobook progress save failed:', error.message);
      return fail(res, 503, 'មិនអាចរក្សាទុកទីតាំងស្តាប់បានទេ។');
    }
  });

  app.delete('/api/admin/library/books/:id', ...adminOnly, async (req, res) => {
    const bookId = clean(req.params.id, 64);
    const { error } = await supabase.from('library_books').update({ status: 'hidden', updated_at: new Date().toISOString() }).eq('id', bookId);
    if (error) return fail(res, 400, error.message);
    LIBRARY_LANGS.forEach(l => dropVersion(bookId, l));
    return res.json({ data: { ok: true } });
  });
}
