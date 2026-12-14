// «សៀវភៅ» library: books posted by Admin-owned shops (e.g. AURORA Computer · A001), read like real books.
//
// Storage: the text of each language version is split into small gzip chunks (a few chapters each),
// and every chunk is stored as a document in the Telegram storage channel. The database keeps only
// Telegram file_ids plus a small chapter manifest, so a reader downloads just the chapters being read.
// Chunk URLs carry the version revision and never change, so browsers and this server can cache them.
import zlib from 'node:zlib';
import { promisify } from 'node:util';
import mammoth from 'mammoth';

const gzip = promisify(zlib.gzip);
const gunzip = promisify(zlib.gunzip);

export const LIBRARY_LANGS = ['km', 'en', 'zh'];
export const LIBRARY_CATEGORIES = ['novel', 'story', 'kids', 'education', 'history', 'business', 'technology', 'culture', 'other'];
const cleanCategory = value => (LIBRARY_CATEGORIES.includes(String(value || '')) ? String(value) : 'other');
const DOCX_MAX_BYTES = 20 * 1024 * 1024;
const COVER_MAX_BYTES = 10 * 1024 * 1024;
const CHUNK_TARGET_BYTES = 48 * 1024;   // uncompressed JSON per chunk (≈ 8–15 KB after gzip)
const MAX_CHUNKS = 200;                  // ≈ 9 MB of text per language: far beyond a normal book
const CACHE_MAX_BYTES = 32 * 1024 * 1024;

const ENTITIES = { amp: '&', lt: '<', gt: '>', quot: '"', apos: "'", nbsp: ' ' };
const decodeEntities = s => String(s).replace(/&(#x[0-9a-f]+|#\d+|[a-z]+);/gi, (m, e) => {
  if (e[0] === '#') {
    const code = e[1] === 'x' || e[1] === 'X' ? parseInt(e.slice(2), 16) : parseInt(e.slice(1), 10);
    return Number.isFinite(code) && code > 0 && code < 0x110000 ? String.fromCodePoint(code) : '';
  }
  return ENTITIES[e.toLowerCase()] ?? m;
});
const plainText = html => decodeEntities(String(html).replace(/<br\s*\/?>/gi, ' ').replace(/<[^>]+>/g, '')).replace(/\s+/g, ' ').trim();

function countWords(text, lang) {
  try {
    let n = 0;
    for (const s of new Intl.Segmenter(lang, { granularity: 'word' }).segment(text)) if (s.isWordLike) n += 1;
    return n;
  } catch { return text.split(/\s+/).filter(Boolean).length; }
}
export function detectScript(text) {
  const km = (text.match(/[ក-៿]/g) || []).length;
  const zh = (text.match(/[一-鿿]/g) || []).length;
  const en = (text.match(/[A-Za-z]/g) || []).length;
  const max = Math.max(km, zh, en);
  if (!max) return null;
  return max === km ? 'km' : max === zh ? 'zh' : 'en';
}

// Word → chapters. Heading 1/2 starts a chapter; text before the first heading becomes an untitled
// first chapter, and a short first line there is taken as the book title. Images and tables are skipped.
export async function docxToChapters(buffer) {
  const { value: html } = await mammoth.convertToHtml({ buffer }, { convertImage: mammoth.images.imgElement(() => ({ src: '' })) });
  const chapters = [];
  let current = null;
  for (const m of String(html).matchAll(/<(h[1-6]|p|li)(?:\s[^>]*)?>([\s\S]*?)<\/\1>/gi)) {
    const text = plainText(m[2]);
    if (!text) continue;
    if (/^h[12]$/i.test(m[1])) { current = { t: text.slice(0, 200), p: [] }; chapters.push(current); continue; }
    if (!current) { current = { t: '', p: [] }; chapters.push(current); }
    current.p.push(text);
  }
  let docTitle = '';
  if (chapters[0] && !chapters[0].t && chapters[0].p[0] && chapters[0].p[0].length < 80) {
    docTitle = chapters[0].p.shift();
    if (!chapters[0].p.length) chapters.shift();
  }
  return { chapters: chapters.filter(c => c.t || c.p.length), docTitle };
}

// Chapters → chunks of about CHUNK_TARGET_BYTES. Small chapters share a chunk; a long chapter is split
// across several chunks (its later parts are marked `cont`). Manifest: [{ t, c (first chunk), w }].
export function buildChunks(chapters, lang) {
  const chunks = [];
  const manifest = [];
  let cur = [];
  let size = 2;
  const flush = () => { if (cur.length) { chunks.push({ chapters: cur }); cur = []; size = 2; } };
  chapters.forEach((ch, i) => {
    const words = countWords(ch.t + ' ' + ch.p.join(' '), lang);
    if (size > CHUNK_TARGET_BYTES * 0.6) flush();
    manifest.push({ t: ch.t, c: chunks.length, w: words });
    let part = { i, t: ch.t, p: [] };
    cur.push(part);
    size += Buffer.byteLength(ch.t) + 24;
    for (const para of ch.p) {
      const bytes = Buffer.byteLength(para) + 4;
      if (size + bytes > CHUNK_TARGET_BYTES && part.p.length) {
        flush();
        part = { i, t: ch.t, p: [], cont: true };
        cur.push(part);
        size = 2 + Buffer.byteLength(ch.t) + 24;
      }
      part.p.push(para);
      size += bytes;
    }
  });
  flush();
  return { chunks, manifest };
}

export function registerLibraryRoutes(app, deps) {
  const {
    supabase, authenticate, requireAdmin, upload, telegram, telegramStorageChatId, assertTelegramStorageConfig,
    uploadToTelegram, downloadTelegramDocumentBuffer, mediaProxyUrl, clean, fail
  } = deps;

  // ---- small in-memory cache of chunk buffers (gzip), newest last ----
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
  const publicVersion = v => ({
    lang: v.lang, title: v.title, chapters: v.chapters || [], chunks: (v.chunks || []).length,
    word_count: v.word_count, revision: v.revision, updated_at: v.updated_at
  });
  const sortVersions = list => [...list].sort((a, b) => LIBRARY_LANGS.indexOf(a.lang) - LIBRARY_LANGS.indexOf(b.lang));

  async function loadBooks({ includeDrafts = false, id = null } = {}) {
    let query = supabase.from('library_books')
      .select('id,vendor_id,author,category,cover_file_id,color_index,status,created_at,updated_at,vendors(id,store_name,public_shop_id),library_book_versions(lang,title,chapters,chunks,word_count,revision,updated_at)')
      .order('updated_at', { ascending: false }).limit(500);
    query = includeDrafts ? query.neq('status', 'hidden') : query.eq('status', 'published');
    if (id) query = query.eq('id', id);
    const { data, error } = await query;
    if (error) throw error;
    return (data || []).map(b => ({
      id: b.id, author: b.author, category: b.category || 'other', color_index: b.color_index, status: b.status,
      cover_url: coverUrl(b), updated_at: b.updated_at,
      shop: b.vendors ? { id: b.vendors.id, store_name: b.vendors.store_name, public_shop_id: b.vendors.public_shop_id } : null,
      versions: sortVersions(b.library_book_versions || []).map(publicVersion)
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

  app.get('/api/library/books/:id/:lang/chunks/:n', async (req, res) => {
    const id = clean(req.params.id, 64);
    const lang = clean(req.params.lang, 4);
    const n = Number(req.params.n);
    if (!LIBRARY_LANGS.includes(lang) || !Number.isInteger(n) || n < 0 || n >= MAX_CHUNKS) return fail(res, 400, 'Invalid chunk.');
    try {
      const { data: book } = await supabase.from('library_books').select('id,status').eq('id', id).maybeSingle();
      if (!book || book.status !== 'published') return fail(res, 404, 'Book not found.');
      const { data: version } = await supabase.from('library_book_versions').select('chunks,revision').eq('book_id', id).eq('lang', lang).maybeSingle();
      const chunk = version?.chunks?.[n];
      if (!chunk?.file_id) return fail(res, 404, 'Chunk not found.');
      const key = chunk.file_id;
      let gz = cacheGet(key);
      if (!gz) { gz = await downloadTelegramDocumentBuffer(chunk.file_id); cachePut(key, gz); }
      // The URL includes ?r=<revision>; a replaced book gets a new revision, so this response never goes stale.
      res.set('Cache-Control', 'public, max-age=31536000, immutable');
      res.set('Content-Type', 'application/json; charset=utf-8');
      res.set('X-Content-Type-Options', 'nosniff');
      res.set('Vary', 'Accept-Encoding');
      if (/\bgzip\b/.test(String(req.headers['accept-encoding'] || ''))) {
        res.set('Content-Encoding', 'gzip');
        return res.send(gz);
      }
      return res.send(await gunzip(gz));
    } catch (error) {
      console.error('Library chunk failed:', error.message);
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

  // Upload / replace one language version from a Word file.
  app.put('/api/admin/library/books/:id/versions/:lang', ...adminOnly, upload.single('file'), async (req, res) => {
    const id = clean(req.params.id, 64);
    const lang = clean(req.params.lang, 4);
    if (!LIBRARY_LANGS.includes(lang)) return fail(res, 400, 'Invalid language.');
    const file = req.file;
    if (!file?.buffer?.length) return fail(res, 400, 'សូមជ្រើសឯកសារ Word (.docx)។');
    if (file.size > DOCX_MAX_BYTES) return fail(res, 400, 'ឯកសារធំពេក (អតិបរមា 20MB)។');
    if (!/\.docx$/i.test(String(file.originalname || '')) || file.buffer.subarray(0, 4).toString('binary') !== 'PK\u0003\u0004') {
      return fail(res, 400, 'សូមជ្រើសឯកសារ Word (.docx) ប៉ុណ្ណោះ។');
    }
    try {
      const { data: book } = await supabase.from('library_books').select('id,status').eq('id', id).maybeSingle();
      if (!book || book.status === 'hidden') return fail(res, 404, 'Book not found.');

      let parsed;
      try { parsed = await docxToChapters(file.buffer); }
      catch { return fail(res, 400, 'មិនអាចអានឯកសារ Word នេះបានទេ។'); }
      if (!parsed.chapters.length) return fail(res, 400, 'ឯកសារនេះគ្មានអត្ថបទទេ។');
      const { chunks, manifest } = buildChunks(parsed.chapters, lang);
      if (chunks.length > MAX_CHUNKS) return fail(res, 400, 'សៀវភៅវែងពេក។');
      const title = clean(req.body.title, 160) || parsed.docTitle || clean(String(file.originalname).replace(/\.docx$/i, ''), 160) || '—';

      // Upload chunks one by one (Telegram rate limits), then the original .docx as a backup.
      const stored = [];
      for (let n = 0; n < chunks.length; n += 1) {
        const gz = await gzip(Buffer.from(JSON.stringify(chunks[n]), 'utf8'), { level: 9 });
        const sent = await sendDocument(gz, `book-${id}-${lang}-${n}.json.gz`, 'application/gzip');
        stored.push({ file_id: sent.fileId, message_id: sent.messageId, bytes: gz.length });
        cachePut(sent.fileId, gz);
      }
      const source = await sendDocument(file.buffer, `book-${id}-${lang}.docx`, 'application/vnd.openxmlformats-officedocument.wordprocessingml.document');

      const { data: previous } = await supabase.from('library_book_versions').select('revision').eq('book_id', id).eq('lang', lang).maybeSingle();
      const now = new Date().toISOString();
      const row = {
        book_id: id, lang, title,
        chapters: manifest.map(c => ({ t: c.t, c: c.c, w: c.w })),
        chunks: stored,
        word_count: manifest.reduce((sum, c) => sum + c.w, 0),
        source_file_id: source.fileId, source_message_id: source.messageId,
        revision: (previous?.revision || 0) + 1,
        updated_at: now
      };
      const { error } = await supabase.from('library_book_versions').upsert(row, { onConflict: 'book_id,lang' });
      if (error) throw error;
      await supabase.from('library_books').update({ status: 'published', updated_at: now }).eq('id', id);
      const [result] = await loadBooks({ includeDrafts: true, id });
      return res.json({ data: result || null, detected: detectScript(parsed.chapters.map(c => c.t + ' ' + c.p.join(' ')).join(' ')) });
    } catch (error) {
      console.error('Library version upload failed:', error.message);
      return fail(res, 502, 'មិនអាចផុសឯកសារនេះបានទេ៖ ' + clean(error.message, 200));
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
    const { count } = await supabase.from('library_book_versions').select('id', { count: 'exact', head: true }).eq('book_id', id);
    if (!count) await supabase.from('library_books').update({ status: 'draft', updated_at: new Date().toISOString() }).eq('id', id);
    const [book] = await loadBooks({ includeDrafts: true, id });
    return res.json({ data: book || null });
  });

  app.delete('/api/admin/library/books/:id', ...adminOnly, async (req, res) => {
    const { error } = await supabase.from('library_books').update({ status: 'hidden', updated_at: new Date().toISOString() }).eq('id', clean(req.params.id, 64));
    if (error) return fail(res, 400, error.message);
    return res.json({ data: { ok: true } });
  });
}
