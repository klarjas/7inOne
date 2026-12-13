const DB_NAME = 'phsar-pos-demo-media-v1';
const STORE_NAME = 'images';
const KEY_PREFIX = 'phsar-pos-demo-media:coffee-pos-001:';
const MAX_IMAGE_BYTES = 8 * 1024 * 1024;
const MAX_TOTAL_BYTES = 20 * 1024 * 1024;
const MAX_IMAGES = 10;

let dbPromise = null;
const objectUrls = new Map();

function openDb() {
  if (typeof indexedDB === 'undefined') {
    return Promise.reject(new Error('demo-media-unavailable'));
  }
  if (!dbPromise) {
    dbPromise = new Promise((resolve, reject) => {
      const request = indexedDB.open(DB_NAME, 1);
      request.onupgradeneeded = () => {
        const db = request.result;
        if (!db.objectStoreNames.contains(STORE_NAME)) {
          db.createObjectStore(STORE_NAME, { keyPath: 'key' });
        }
      };
      request.onsuccess = () => resolve(request.result);
      request.onerror = () => reject(request.error || new Error('demo-media-unavailable'));
    }).catch((error) => {
      dbPromise = null;
      throw error;
    });
  }
  return dbPromise;
}

export function getShopLogoKey() {
  return KEY_PREFIX + 'shop-logo';
}

export function getCategoryImageKey(categoryId) {
  return KEY_PREFIX + 'category-' + String(categoryId);
}

export function getProductImageKey(productId) {
  return KEY_PREFIX + 'product-' + String(productId);
}

export function getDemoMediaUrl(key) {
  return key ? (objectUrls.get(key) || '') : '';
}

export async function loadDemoMediaUrl(key) {
  if (!key) return '';
  const cached = objectUrls.get(key);
  if (cached) return cached;

  const db = await openDb();
  const blob = await new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readonly');
    const request = tx.objectStore(STORE_NAME).get(key);
    request.onsuccess = () => resolve(request.result ? request.result.blob : null);
    request.onerror = () => reject(request.error || new Error('demo-media-read'));
    tx.oncomplete = () => {};
    tx.onerror = () => reject(tx.error || new Error('demo-media-read'));
  });

  if (!(blob instanceof Blob)) return '';
  const url = URL.createObjectURL(blob);
  objectUrls.set(key, url);
  return url;
}

export async function saveDemoMedia(key, file) {
  if (!key || !file) throw new Error('demo-media-unavailable');
  if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type)) {
    throw new Error('demo-media-type');
  }
  if (file.size > MAX_IMAGE_BYTES) throw new Error('demo-media-size');

  const db = await openDb();
  await new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readwrite');
    const mediaStore = tx.objectStore(STORE_NAME);
    const request = mediaStore.getAll();
    let failure = null;

    request.onsuccess = () => {
      const records = request.result || [];
      const current = records.find((item) => item.key === key);
      const count = records.length - (current ? 1 : 0);
      const bytes = records.reduce((sum, item) => sum + (Number(item.size) || 0), 0)
        - (current ? (Number(current.size) || 0) : 0);

      if (count >= MAX_IMAGES || bytes + file.size > MAX_TOTAL_BYTES) {
        failure = new Error('demo-media-limit');
        tx.abort();
        return;
      }
      mediaStore.put({ key: key, blob: file, size: file.size, mime: file.type });
    };

    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(failure || tx.error || new Error('demo-media-save'));
    tx.onabort = () => reject(failure || tx.error || new Error('demo-media-save'));
    request.onerror = () => {
      failure = request.error || new Error('demo-media-save');
      tx.abort();
    };
  });

  const oldUrl = objectUrls.get(key);
  if (oldUrl) URL.revokeObjectURL(oldUrl);
  const url = URL.createObjectURL(file);
  objectUrls.set(key, url);
  return url;
}

export async function deleteDemoMedia(key) {
  if (!key) return;
  const db = await openDb();
  await new Promise((resolve, reject) => {
    const tx = db.transaction(STORE_NAME, 'readwrite');
    tx.objectStore(STORE_NAME).delete(key);
    tx.oncomplete = () => resolve();
    tx.onerror = () => reject(tx.error || new Error('demo-media-delete'));
    tx.onabort = () => reject(tx.error || new Error('demo-media-delete'));
  });

  const oldUrl = objectUrls.get(key);
  if (oldUrl) URL.revokeObjectURL(oldUrl);
  objectUrls.delete(key);
}
