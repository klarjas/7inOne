// «សៀវភៅ» books posted by Admin-owned shops (e.g. AURORA Computer · A001), read like real books.
//
// Format: PDF only. The Admin's browser turns each PDF page into small WEBP images (phone «s» · PC «l» ·
// tiny blurred placeholder «t») and uploads them in bundles of a few pages; each bundle is one document in
// the Telegram storage channel (few messages → no Telegram rate-limit wait). The database keeps only the
// bundle file_ids and byte offsets. A reader downloads one page image at a time; URLs carry the version
// revision and never change, so browsers and this server cache them. Older Word (text) versions stay in the
// database but are not shown to readers until a PDF replaces them.

export const LIBRARY_LANGS = ['km', 'en', 'zh'];
export const LIBRARY_CATEGORIES = ['novel', 'story', 'kids', 'education', 'history', 'business', 'technology', 'culture', 'other'];
const cleanCategory = value => (LIBRARY_CATEGORIES.includes(String(value || '')) ? String(value) : 'other');
const COVER_MAX_BYTES = 10 * 1024 * 1024;
const PAGE_KINDS = ['s', 'l', 't'];             // phone · PC · placeholder
const BUNDLE_MAX_BYTES = 18 * 1024 * 1024;      // under Telegram's 20MB bot download limit
const BUNDLE_MAX_PAGES = 64;
const MAX_PAGES = 2000;
const CACHE_MAX_BYTES = 96 * 1024 * 1024;       // bundles kept in memory (most-read books stay warm)
const VERSION_TTL_MS = 60 * 1000;
const isWebp = buf => buf.length > 12 && buf.toString('latin1', 0, 4) === 'RIFF' && buf.toString('latin1', 8, 12) === 'WEBP';

export function registerLibraryRoutes(app, deps) {
  const {
    supabase, authenticate, requireAdmin, upload, telegram, telegramStorageChatId, assertTelegramStorageConfig,
    uploadToTelegram, downloadTelegramDocumentBuffer, mediaProxyUrl, clean, fail
  } = deps;

  // ---- in-memory cache of page bundles (by Telegram file_id), newest last ----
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
  const isPdf = v => v?.format === 'pdf' && Number(v.page_count) > 0;
  const publicVersion = v => ({
    lang: v.lang, title: v.title, format: v.format || 'text', pages: Number(v.page_count) || 0,
    ratio: Number(v.page_ratio) || 1.414, toc: isPdf(v) ? (v.chapters || []) : [], revision: v.revision, updated_at: v.updated_at
  });
  const sortVersions = list => [...list].sort((a, b) => LIBRARY_LANGS.indexOf(a.lang) - LIBRARY_LANGS.indexOf(b.lang));

  async function loadBooks({ includeDrafts = false, id = null } = {}) {
    let query = supabase.from('library_books')
      .select('id,vendor_id,author,category,cover_file_id,color_index,status,created_at,updated_at,vendors(id,store_name,public_shop_id),library_book_versions(lang,title,chapters,format,page_count,page_ratio,revision,updated_at)')
      .order('updated_at', { ascending: false }).limit(500);
    query = includeDrafts ? query.neq('status', 'hidden') : query.eq('status', 'published');
    if (id) query = query.eq('id', id);
    const { data, error } = await query;
    if (error) throw error;
    return (data || []).map(b => ({
      id: b.id, author: b.author, category: b.category || 'other', color_index: b.color_index, status: b.status,
      cover_url: coverUrl(b), updated_at: b.updated_at,
      shop: b.vendors ? { id: b.vendors.id, store_name: b.vendors.store_name, public_shop_id: b.vendors.public_shop_id } : null,
      // readers see only PDF versions; the Admin list also shows older Word versions (to replace them)
      versions: sortVersions((b.library_book_versions || []).filter(v => includeDrafts || isPdf(v))).map(publicVersion)
    })).filter(b => includeDrafts || b.versions.length);
  }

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

  // Published PDF version rows, cached briefly so page requests do not each hit the database.
  const versionCache = new Map();
  const dropVersion = (id, lang) => versionCache.delete(id + ':' + lang);
  async function publishedPdfVersion(id, lang) {
    const key = id + ':' + lang, hit = versionCache.get(key);
    if (hit && Date.now() - hit.at < VERSION_TTL_MS) return hit.row;
    const { data: book } = await supabase.from('library_books').select('id,status').eq('id', id).maybeSingle();
    let row = null;
    if (book?.status === 'published') {
      const { data } = await supabase.from('library_book_versions').select('format,page_count,pages,revision').eq('book_id', id).eq('lang', lang).maybeSingle();
      if (isPdf(data)) row = data;
    }
    versionCache.set(key, { row, at: Date.now() });
    if (versionCache.size > 500) versionCache.delete(versionCache.keys().next().value);
    return row;
  }
  const bundleLoads = new Map();   // one Telegram download per bundle, even when many pages ask at once
  async function bundleBuffer(fileId) {
    const hit = cacheGet(fileId); if (hit) return hit;
    if (!bundleLoads.has(fileId)) {
      bundleLoads.set(fileId, downloadTelegramDocumentBuffer(fileId)
        .then(buf => { cachePut(fileId, buf); return buf; })
        .finally(() => bundleLoads.delete(fileId)));
    }
    return bundleLoads.get(fileId);
  }

  // One page image: /api/library/books/:id/:lang/pages/:n?s=s|l|t&r=<revision>
  app.get('/api/library/books/:id/:lang/pages/:n', async (req, res) => {
    const id = clean(req.params.id, 64);
    const lang = clean(req.params.lang, 4);
    const n = Number(req.params.n);
    const kind = PAGE_KINDS.includes(String(req.query.s)) ? String(req.query.s) : 's';
    if (!LIBRARY_LANGS.includes(lang) || !Number.isInteger(n) || n < 0 || n >= MAX_PAGES) return fail(res, 400, 'Invalid page.');
    try {
      const version = await publishedPdfVersion(id, lang);
      if (!version || n >= version.page_count) return fail(res, 404, 'Page not found.');
      const bundle = (version.pages?.[kind] || []).find(x => n >= x.from && n < x.from + x.count);
      if (!bundle?.file_id) return fail(res, 404, 'Page not found.');
      const buf = await bundleBuffer(bundle.file_id);
      const k = n - bundle.from, start = Number(bundle.off[k]), end = Number(bundle.off[k + 1]);
      if (!(end > start) || end > buf.length) return fail(res, 502, 'Page data is damaged.');
      // The URL carries ?r=<revision>; a replaced book gets a new revision, so this response never goes stale.
      res.set('Cache-Control', 'public, max-age=31536000, immutable');
      res.set('Content-Type', 'image/webp');
      res.set('X-Content-Type-Options', 'nosniff');
      return res.send(buf.subarray(start, end));
    } catch (error) {
      console.error('Library page failed:', error.message);
      return fail(res, 502, 'មិនអាចផ្ទុកទំព័រសៀវភៅបានទេ។ សូមព្យាយាមម្ដងទៀត។');
    }
  });

  // ---------- Admin shops only ----------
  const adminOnly = [authenticate, requireAdmin];

  app.get('/api/admin/library/shops', ...adminOnly, async (_req, res) => {
    try { return res.json({ data: await adminShopIds() }); }
    catch (error) { return fail(res, 500, error.message); }
  });

  app.get('/api/admin/library/books', ...adminOnly, async (_req, res) => {
    try { return res.json({ data: await loadBooks({ includeDrafts: true }) }); }
    catch (error) { return fail(res, 500, error.message); }
  });

  async function saveCover(file) {
    if (!file) return null;
    const stored = await uploadToTelegram(file, COVER_MAX_BYTES);
    return { cover_file_id: stored.fileId, cover_message_id: stored.messageId };
  }

  app.post('/api/admin/library/books', ...adminOnly, upload.single('cover'), async (req, res) => {
    try {
      const vendorId = clean(req.body.vendor_id, 64);
      const shops = await adminShopIds();
      if (!shops.some(s => s.id === vendorId)) return fail(res, 403, 'មានតែហាងរបស់ Admin ទេដែលអាចផុសសៀវភៅ។');
      const cover = await saveCover(req.file);
      const row = {
        vendor_id: vendorId,
        author: clean(req.body.author, 120),
        category: cleanCategory(req.body.category),
        color_index: Math.max(0, Math.min(11, Number(req.body.color_index) || 0)),
        status: 'draft',
        created_by: req.user.id,
        ...(cover || {})
      };
      const { data, error } = await supabase.from('library_books').insert(row).select('id').single();
      if (error) throw error;
      return res.status(201).json({ data: { id: data.id } });
    } catch (error) {
      console.error('Library create failed:', error.message);
      return fail(res, 400, error.message || 'មិនអាចបង្កើតសៀវភៅបានទេ។');
    }
  });

  app.patch('/api/admin/library/books/:id', ...adminOnly, upload.single('cover'), async (req, res) => {
    try {
      const id = clean(req.params.id, 64);
      const patch = { updated_at: new Date().toISOString() };
      if (req.body.author !== undefined) patch.author = clean(req.body.author, 120);
      if (req.body.category !== undefined) patch.category = cleanCategory(req.body.category);
      if (req.body.color_index !== undefined) patch.color_index = Math.max(0, Math.min(11, Number(req.body.color_index) || 0));
      if (req.body.clear_cover === 'true') { patch.cover_file_id = null; patch.cover_message_id = null; }
      const cover = await saveCover(req.file);
      if (cover) Object.assign(patch, cover);
      if (req.body.status === 'hidden') patch.status = 'hidden';
      const { error } = await supabase.from('library_books').update(patch).eq('id', id);
      if (error) throw error;
      const [book] = await loadBooks({ includeDrafts: true, id });
      return res.json({ data: book || null });
    } catch (error) {
      console.error('Library update failed:', error.message);
      return fail(res, 400, error.message || 'មិនអាចរក្សាទុកបានទេ។');
    }
  });

  // PDF posting, step 1 (repeated): one bundle of page images (WEBP, back to back) for one size.
  // Body: file, kind (s|l|t), from (first page), off (JSON byte offsets, count + 1 numbers from 0 to file size).
  app.post('/api/admin/library/books/:id/versions/:lang/bundles', ...adminOnly, upload.single('file'), async (req, res) => {
    const id = clean(req.params.id, 64);
    const lang = clean(req.params.lang, 4);
    const kind = String(req.body.kind || '');
    const from = Number(req.body.from);
    let off; try { off = JSON.parse(String(req.body.off || '[]')).map(Number); } catch { off = []; }
    const buf = req.file?.buffer;
    if (!LIBRARY_LANGS.includes(lang) || !PAGE_KINDS.includes(kind) || !Number.isInteger(from) || from < 0 || from >= MAX_PAGES) return fail(res, 400, 'Invalid bundle.');
    if (!buf?.length || buf.length > BUNDLE_MAX_BYTES) return fail(res, 400, 'Bundle too large.');
    const count = off.length - 1;
    const okOffsets = count >= 1 && count <= BUNDLE_MAX_PAGES && off[0] === 0 && off[count] === buf.length && off.every((v, i) => Number.isInteger(v) && (i === 0 || v > off[i - 1]));
    if (!okOffsets) return fail(res, 400, 'Invalid page offsets.');
    for (let k = 0; k < count; k += 1) if (!isWebp(buf.subarray(off[k], off[k + 1]))) return fail(res, 400, 'Pages must be WEBP images.');
    try {
      const { data: book } = await supabase.from('library_books').select('id,status').eq('id', id).maybeSingle();
      if (!book || book.status === 'hidden') return fail(res, 404, 'Book not found.');
      const sent = await sendDocument(buf, `book-${id}-${lang}-${kind}${from}.bin`, 'application/octet-stream');
      cachePut(sent.fileId, buf);
      return res.json({ data: { kind, from, count, file_id: sent.fileId, message_id: sent.messageId, off } });
    } catch (error) {
      console.error('Library bundle upload failed:', error.message);
      return fail(res, 502, 'មិនអាចផុសទំព័របានទេ៖ ' + clean(error.message, 200));
    }
  });

  // PDF posting, step 2: save the version (title, page count, page shape, contents, bundles of every size).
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
    // every size must cover pages 0..pageCount-1 exactly, in order
    const pages = {};
    for (const kind of PAGE_KINDS) {
      const list = Array.isArray(body.bundles?.[kind]) ? body.bundles[kind] : [];
      let next = 0;
      const clean_ = [];
      for (const x of list) {
        const off = Array.isArray(x?.off) ? x.off.map(Number) : [];
        const count = Number(x?.count);
        if (Number(x?.from) !== next || !Number.isInteger(count) || count < 1 || off.length !== count + 1 || typeof x.file_id !== 'string' || !x.file_id || x.file_id.length > 200) {
          return fail(res, 400, 'ទំព័រមិនគ្រប់ (' + kind + ')។');
        }
        clean_.push({ from: next, count, file_id: x.file_id, message_id: clean(String(x.message_id || ''), 40), off });
        next += count;
      }
      if (next !== pageCount) return fail(res, 400, 'ទំព័រមិនគ្រប់ (' + kind + ')។');
      pages[kind] = clean_;
    }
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
        pages, chapters: toc, chunks: [], word_count: 0, source_file_id: null, source_message_id: null,
        revision: (previous?.revision || 0) + 1, updated_at: now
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

  app.delete('/api/admin/library/books/:id', ...adminOnly, async (req, res) => {
    const bookId = clean(req.params.id, 64);
    const { error } = await supabase.from('library_books').update({ status: 'hidden', updated_at: new Date().toISOString() }).eq('id', bookId);
    if (error) return fail(res, 400, error.message);
    LIBRARY_LANGS.forEach(l => dropVersion(bookId, l));
    return res.json({ data: { ok: true } });
  });
}
