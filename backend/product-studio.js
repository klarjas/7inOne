import multer from 'multer';
import { randomUUID } from 'node:crypto';

const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 15 * 1024 * 1024, files: 1, fields: 12 }
});

const API = 'https://api.github.com';
const safeId = value => /^[a-f0-9-]{36}$/i.test(String(value || ''));
const clean = (value, max = 120) => String(value ?? '').trim().replace(/[\\u0000-\\u001f]/g, '').slice(0, max);
const jsonHeaders = token => ({
  Authorization: `Bearer ${token}`,
  Accept: 'application/vnd.github+json',
  'X-GitHub-Api-Version': '2022-11-28',
  'Content-Type': 'application/json'
});

async function githubRequest(token, path, options = {}) {
  const response = await fetch(API + path, {
    ...options,
    headers: { ...jsonHeaders(token), ...(options.headers || {}) },
    signal: AbortSignal.timeout(20_000)
  });
  const body = await response.json().catch(() => ({}));
  if (!response.ok) {
    const error = new Error(clean(body.message || `GitHub API returned HTTP ${response.status}`, 240));
    error.status = response.status;
    throw error;
  }
  return body;
}

function zipSignature(buffer) {
  if (!Buffer.isBuffer(buffer) || buffer.length < 4) return false;
  return buffer[0] === 0x50 && buffer[1] === 0x4b &&
    ((buffer[2] === 0x03 && buffer[3] === 0x04) ||
     (buffer[2] === 0x05 && buffer[3] === 0x06) ||
     (buffer[2] === 0x07 && buffer[3] === 0x08));
}

function registerProductStudioRoutes(app, { authenticate, requireAdmin }) {
  const config = () => ({
    token: process.env.PRODUCT_STUDIO_GITHUB_TOKEN,
    repo: clean(process.env.PRODUCT_STUDIO_GITHUB_REPO || 'klarjas/7inOne', 100),
    branch: clean(process.env.PRODUCT_STUDIO_GITHUB_BRANCH || 'product-studio-inbox', 100),
    baseBranch: clean(process.env.PRODUCT_STUDIO_BASE_BRANCH || 'main', 100)
  });

  async function ensureWritableBranch(token, repo, branch, baseBranch) {
    if (!branch || branch === baseBranch) {
      throw new Error('Product Studio uploads must use a dedicated non-production branch.');
    }
    try {
      await githubRequest(token, `/repos/${repo}/git/ref/heads/${encodeURIComponent(branch)}`);
    } catch (error) {
      if (error.status !== 404) throw error;
      const base = await githubRequest(token, `/repos/${repo}/git/ref/heads/${encodeURIComponent(baseBranch)}`);
      await githubRequest(token, `/repos/${repo}/git/refs`, {
        method: 'POST',
        body: JSON.stringify({ ref: `refs/heads/${branch}`, sha: base.object.sha })
      });
    }
  }

  app.get('/api/admin/product-studio', authenticate, requireAdmin, async (req, res) => {
    const { token, repo, branch } = config();
    if (!token) return res.json({ configured: false, repo, branch, items: [], runs: [] });
    try {
      const [registry, actions] = await Promise.all([
        githubRequest(token, `/repos/${repo}/contents/product-studio/registry?ref=${encodeURIComponent(branch)}`).catch(error => error.status === 404 ? [] : Promise.reject(error)),
        githubRequest(token, `/repos/${repo}/actions/runs?per_page=50`).catch(error => error.status === 404 || error.status === 403 ? { workflow_runs: [] } : Promise.reject(error))
      ]);
      const files = Array.isArray(registry) ? registry.filter(item => item.type === 'file' && item.name.endsWith('.json')) : [];
      const items = await Promise.all(files.map(async file => {
        try {
          const entry = await githubRequest(token, `/repos/${repo}/contents/${file.path}?ref=${encodeURIComponent(branch)}`);
          return JSON.parse(Buffer.from(entry.content || '', 'base64').toString('utf8'));
        } catch { return null; }
      }));
      const runs = (actions.workflow_runs || []).filter(run => String(run.name || '').includes('Product Studio'));
      return res.json({ configured: true, repo, branch, items: items.filter(Boolean).sort((a,b) => String(b.createdAt).localeCompare(String(a.createdAt))), runs });
    } catch (error) {
      console.error('Product Studio dashboard load failed:', error.message);
      return res.status(502).json({ error: 'មិនអាចអានទិន្នន័យពី GitHub បានទេ។ សូមពិនិត្យ GitHub Token និងសិទ្ធិរបស់វា។' });
    }
  });

  app.post('/api/admin/product-studio/upload', authenticate, requireAdmin,
    (req, res, next) => {
      console.info('[Product Studio upload diagnostic]', {
        stage: 'server-request-received',
        contentType: String(req.headers['content-type'] || '').split(';')[0]
      });
      next();
    },
    upload.single('file'),
    (req, res, next) => {
      const body = req.body || {};
      let metadataKeys = [];
      try {
        const raw = body.metadata;
        const metadata = typeof raw === 'string' ? JSON.parse(raw) : raw;
        if (metadata && typeof metadata === 'object' && !Array.isArray(metadata)) {
          metadataKeys = Object.keys(metadata).sort();
        }
      } catch {}
      console.info('[Product Studio upload diagnostic]', {
        stage: 'server-multipart-parsed',
        bodyKeys: Object.keys(body).sort(),
        metadataKeys,
        hasProductName: typeof body.productName === 'string' && !!body.productName.trim(),
        hasCategory: typeof body.category === 'string' && !!body.category.trim(),
        hasSubcategory: typeof body.subcategory === 'string' && !!body.subcategory.trim(),
        hasMetadata: typeof body.metadata === 'string' && !!body.metadata.trim(),
        hasFile: !!req.file
      });
      next();
    },
    async (req, res) => {
    const { token, repo, branch, baseBranch } = config();
    if (!token) return res.status(503).json({ error: 'Product Studio មិនទាន់ភ្ជាប់ GitHub Token ទេ។' });
    const file = req.file;
    if (!file || !zipSignature(file.buffer)) return res.status(400).json({ error: 'សូមជ្រើសរើស ZIP file ត្រឹមត្រូវ។' });
    if (file.size > 15 * 1024 * 1024) return res.status(413).json({ error: 'ZIP file ត្រូវតូចជាង ឬស្មើ 15 MB។' });

    const id = randomUUID();
    const filename = clean(file.originalname, 100).replace(/[^a-zA-Z0-9._-]/g, '-').replace(/^[-.]+/, '') || 'product.zip';
    if (!filename.toLowerCase().endsWith('.zip')) return res.status(400).json({ error: 'ឯកសារត្រូវមាន .zip extension។' });
    // Accept both the structured metadata payload and individual multipart fields.
    // Individual fields are a compatibility fallback for browsers/proxies that omit
    // or reorder the metadata part in multipart requests.
    let metadata = {};
    try {
      const rawMetadata = req.body?.metadata;
      if (typeof rawMetadata === 'string' && rawMetadata.trim()) metadata = JSON.parse(rawMetadata);
      else if (rawMetadata && typeof rawMetadata === 'object' && !Array.isArray(rawMetadata)) metadata = rawMetadata;
    } catch {
      return res.status(400).json({ error: 'ព័ត៌មានផលិតផលមិនត្រឹមត្រូវទេ។ សូមបំពេញម្ដងទៀត។' });
    }
    const pickField = (...values) => values.find(value => typeof value === 'string' && value.trim()) || '';
    const productName = clean(pickField(metadata.productName, req.body?.productName, req.body?.product_name), 100);
    const category = clean(pickField(metadata.category, req.body?.category), 60);
    const subcategory = clean(pickField(metadata.subcategory, req.body?.subcategory), 60);
    const styleName = clean(pickField(metadata.styleName, req.body?.styleName, req.body?.style_name), 100);
    if (!productName || !category || !subcategory) {
      const missing = [
        !productName ? 'ឈ្មោះផលិតផល' : '',
        !category ? 'Category' : '',
        !subcategory ? 'Subcategory' : ''
      ].filter(Boolean).join(', ');
      return res.status(400).json({ error: 'សូមបំពេញ៖ ' + missing + '។' });
    }

    const sourcePath = `product-studio/uploads/${id}/${filename}`;
    const entryPath = `product-studio/registry/${id}.json`;
    const entry = {
      id, productName, category, subcategory, styleName,
      originalFilename: filename, sizeBytes: file.size,
      sourcePath, sourceCommit: null, createdAt: new Date().toISOString(),
      uploadedBy: clean(req.user?.email || req.user?.id, 120),
      status: 'Uploaded', demoUrl: null, rollbackOf: null
    };
    try {
      await ensureWritableBranch(token, repo, branch, baseBranch);
      const saved = await githubRequest(token, `/repos/${repo}/contents/${sourcePath}`, {
        method: 'PUT',
        body: JSON.stringify({
          message: `Product Studio: upload ${id}`,
          branch,
          content: file.buffer.toString('base64')
        })
      });
      entry.sourceCommit = saved.commit?.sha || null;
      await githubRequest(token, `/repos/${repo}/contents/${entryPath}`, {
        method: 'PUT',
        body: JSON.stringify({
          message: `Product Studio: register ${id}`,
          branch,
          content: Buffer.from(JSON.stringify(entry, null, 2)).toString('base64')
        })
      });
      await githubRequest(token, `/repos/${repo}/dispatches`, {
        method: 'POST',
        body: JSON.stringify({
          event_type: 'product-studio-upload',
          client_payload: { upload_id: id, source_path: sourcePath, source_commit: entry.sourceCommit }
        })
      });
      return res.status(201).json({ ok: true, item: entry, validation: 'queued' });
    } catch (error) {
      console.error('Product Studio upload failed:', error.message);
      return res.status(502).json({ error: 'រក្សាទុក ZIP ឬបញ្ជូនទៅ GitHub Actions មិនបានទេ។ សូមពិនិត្យ Token permissions និង GitHub logs។' });
    }
  });

  app.post('/api/admin/product-studio/:id/rollback', authenticate, requireAdmin, async (req, res) => {
    const { token, repo, branch, baseBranch } = config();
    if (!token) return res.status(503).json({ error: 'Product Studio មិនទាន់ភ្ជាប់ GitHub Token ទេ។' });
    const targetId = String(req.body?.versionId || '');
    if (!safeId(req.params.id) || !safeId(targetId)) return res.status(400).json({ error: 'Version ID មិនត្រឹមត្រូវ។' });
    try {
      await ensureWritableBranch(token, repo, branch, baseBranch);
      const target = await githubRequest(token, `/repos/${repo}/contents/product-studio/registry/${targetId}.json?ref=${encodeURIComponent(branch)}`);
      const version = JSON.parse(Buffer.from(target.content || '', 'base64').toString('utf8'));
      if (version.id !== targetId || version.status === 'Validation Failed') return res.status(400).json({ error: 'មិនអាច Rollback ទៅ version នេះបានទេ។' });
      const rollbackId = randomUUID();
      const record = {
        ...version, id: rollbackId, status: 'Rollback Requested',
        rollbackOf: targetId, createdAt: new Date().toISOString(),
        uploadedBy: clean(req.user?.email || req.user?.id, 120),
        note: 'Rollback request recorded only. No production code or deployment was changed.'
      };
      await githubRequest(token, `/repos/${repo}/contents/product-studio/registry/${rollbackId}.json`, {
        method: 'PUT',
        body: JSON.stringify({
          message: `Product Studio: record rollback request ${rollbackId}`,
          branch,
          content: Buffer.from(JSON.stringify(record, null, 2)).toString('base64')
        })
      });
      return res.status(201).json({ ok: true, item: record, applied: false });
    } catch (error) {
      console.error('Product Studio rollback record failed:', error.message);
      return res.status(502).json({ error: 'មិនអាចកត់ត្រា Rollback request បានទេ។' });
    }
  });
}

export { registerProductStudioRoutes };
