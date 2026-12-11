import { createInitialState } from "../data/seed.js";

function clone(data) {
  return JSON.parse(JSON.stringify(data));
}

class SettingsStore {
  constructor() {
    this.state = createInitialState();
    this.listeners = new Set();
    this.token = null;
    this.saveQueue = Promise.resolve();
    this.loading = true;
    this.ui = {
      viewport: "desktop",
      mobileTab: "settings",
      previewCategoryId: this.state.categories[0]?.id || null,
      previewSubcategory: "All",
    };
    window.addEventListener("message", (event) => {
      if (event.origin !== window.location.origin) return;
      if (event.data?.type === "POS_SETTINGS_AUTH") this.setAuth(event.data.accessToken || null);
    });
  }

  subscribe(listener) {
    this.listeners.add(listener);
    return () => this.listeners.delete(listener);
  }

  emit(persist = true) {
    this.listeners.forEach((fn) => fn(this.state, this.ui));
    if (persist && this.token) this.queueSave();
  }

  getState() { return this.state; }
  getUI() { return this.ui; }

  async request(path, options = {}) {
    const response = await fetch(path, {
      ...options,
      headers: {
        ...(options.body instanceof FormData ? {} : { "content-type": "application/json" }),
        Authorization: `Bearer ${this.token}`,
        ...(options.headers || {}),
      },
    });
    const body = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(body.error || "Could not save POS settings.");
    return body.data;
  }

  async setAuth(token) {
    if (!token || token === this.token) return;
    this.token = token;
    this.loading = true;
    this.listeners.forEach((fn) => fn(this.state, this.ui));
    try {
      const data = await this.request("/api/pos/settings");
      if (!data.can_manage_settings) throw new Error("Only the shop owner or an authorized manager can manage POS settings.");
      this.state = {
        shop: {
          name: data.shop.name || "",
          tagline: data.shop.tagline || "",
          logo: data.shop.logo_preset ? data.shop.logo_preset.replace('/pos/settings/', '') : (data.shop.logo || "assets/logo/phsar-logo-default.svg"),
          storeLocation: data.shop.store_location || "",
          description: data.shop.description || "",
          logoPreset: data.shop.logo_preset || null,
        },
        displayStyle: data.displayStyle || "image-custom",
        categories: (data.categories || []).map((cat) => ({ ...cat, image: cat.image?.startsWith('/pos/settings/') ? cat.image.replace('/pos/settings/', '') : cat.image })),
      };
      this.ensureValidPreviewCategory();
      this.emit(false);
    } catch (error) {
      this.state = {
        shop: { name: "", tagline: "", logo: "assets/logo/phsar-logo-default.svg", storeLocation: "", description: "", logoPreset: null },
        displayStyle: "image-custom",
        categories: [],
      };
      this.emit(false);
      window.dispatchEvent(new CustomEvent("pos-settings-error", { detail: error.message }));
    } finally {
      this.loading = false;
      document.body.classList.remove('is-auth-loading');
      this.listeners.forEach((fn) => fn(this.state, this.ui));
    }
  }

  setViewport(viewport) {
    this.ui.viewport = viewport;
    this.listeners.forEach((fn) => fn(this.state, this.ui));
  }

  setMobileTab(tab) {
    this.ui.mobileTab = tab;
    this.listeners.forEach((fn) => fn(this.state, this.ui));
  }

  setPreviewFilter(categoryId, subcategory = "All") {
    this.ui.previewCategoryId = categoryId;
    this.ui.previewSubcategory = subcategory;
    this.listeners.forEach((fn) => fn(this.state, this.ui));
  }

  createSnapshot() { return clone(this.state); }

  restoreSnapshot(snapshot) {
    this.state = clone(snapshot);
    this.ensureValidPreviewCategory();
    this.emit();
  }

  async updateShop(patch) {
    const nextShop = { ...this.state.shop, ...patch };
    try {
      if (patch.name !== undefined && !patch.name.trim()) throw new Error("Shop name is required.");
      if (patch.logoFile instanceof File) {
        const form = new FormData();
        form.set("logo", patch.logoFile);
        const uploaded = await this.request("/api/pos/settings/logo", { method: "POST", body: form });
        nextShop.logo = uploaded.logo || nextShop.logo;
        nextShop.logoPreset = null;
      } else if (patch.logo && (patch.logo.startsWith("/pos/settings/assets/logo/") || patch.logo.startsWith("assets/logo/"))) {
        nextShop.logoPreset = patch.logo.startsWith('assets/') ? '/pos/settings/' + patch.logo : patch.logo;
      }
      this.state = { ...this.state, shop: nextShop };
      const saved = await this.queueSave();
      if (saved === false) throw new Error("Could not save POS settings.");
      this.emit(false);
    } catch (error) {
      window.dispatchEvent(new CustomEvent("pos-settings-error", { detail: error.message }));
      throw error;
    }
  }

  setDisplayStyle(displayStyle) {
    this.state = { ...this.state, displayStyle };
    this.emit();
  }

  addCategory({ name, image, imageFile = null, subcategories = [] }) {
    const created = {
      id: `cat-${Date.now()}`,
      name: name.trim(),
      image,
      imageFile,
      subcategories: subcategories.map((sub, idx) => ({
        id: sub.id || `sub-${Date.now()}-${idx}`,
        name: sub.name.trim(),
      })),
    };
    this.state = { ...this.state, categories: [...this.state.categories, created] };
    this.ui.previewCategoryId = created.id;
    this.ui.previewSubcategory = "All";
    this.emit();
    return created;
  }

  updateCategory(categoryId, patch) {
    this.state = {
      ...this.state,
      categories: this.state.categories.map((cat) => cat.id === categoryId ? { ...cat, ...patch } : cat),
    };
    this.ensureValidPreviewCategory();
    this.emit();
  }

  deleteCategory(categoryId) {
    this.state = { ...this.state, categories: this.state.categories.filter((cat) => cat.id !== categoryId) };
    this.ensureValidPreviewCategory();
    this.emit();
  }

  reorderCategories(fromIndex, toIndex) {
    if (fromIndex === toIndex || fromIndex < 0 || toIndex < 0 || fromIndex >= this.state.categories.length || toIndex >= this.state.categories.length) return;
    const next = [...this.state.categories];
    const [moved] = next.splice(fromIndex, 1);
    next.splice(toIndex, 0, moved);
    this.state = { ...this.state, categories: next };
    this.emit();
  }

  resetToDefaults() {
    this.state = createInitialState();
    this.ui.previewCategoryId = this.state.categories[0]?.id || null;
    this.ui.previewSubcategory = "All";
    this.emit();
  }

  async queueSave() {
    if (!this.token) return;
    const snapshot = this.state;
    this.saveQueue = this.saveQueue.then(async () => {
      const categories = snapshot.categories.map((cat) => ({
        id: cat.id,
        name: cat.name,
        image: cat.imageFile ? "/pos/settings/assets/categories/beverages.svg" : (cat.image?.startsWith('assets/') ? '/pos/settings/' + cat.image : cat.image),
        clear_image: Boolean(cat.clearImage),
        subcategories: cat.subcategories.map((sub) => ({ id: sub.id, name: sub.name })),
      }));
      await this.request("/api/pos/settings", {
        method: "PATCH",
        body: JSON.stringify({
          store_name: snapshot.shop.name || "",
          store_location: snapshot.shop.storeLocation || "",
          description: snapshot.shop.description || "",
          shop_subtitle: snapshot.shop.tagline || "",
          display_style: snapshot.displayStyle,
          logo_preset: snapshot.shop.logoPreset || null,
          categories,
        }),
      });
      for (const cat of snapshot.categories) {
        const current = this.state.categories.find((item) => item.id === cat.id);
        if (current) current.clearImage = false;
      }
      for (const cat of snapshot.categories) {
        if (!(cat.imageFile instanceof File)) continue;
        const form = new FormData();
        form.set("image", cat.imageFile);
        const uploaded = await this.request(`/api/pos/settings/categories/${encodeURIComponent(cat.id)}/image`, { method: "POST", body: form });
        const current = this.state.categories.find((item) => item.id === cat.id);
        if (current && uploaded.image) current.image = uploaded.image;
        if (current) { delete current.imageFile; current.clearImage = false; }
      }
      this.listeners.forEach((fn) => fn(this.state, this.ui));
    }).catch(async (error) => {
      // Re-read the server state after a rejected save so the UI cannot remain ahead of the database.
      try {
        const data = await this.request("/api/pos/settings");
        this.state = {
          shop: { name: data.shop.name || "", tagline: data.shop.tagline || "", logo: data.shop.logo_preset ? data.shop.logo_preset.replace('/pos/settings/', '') : (data.shop.logo || "assets/logo/phsar-logo-default.svg"), storeLocation: data.shop.store_location || "", description: data.shop.description || "", logoPreset: data.shop.logo_preset || null },
          displayStyle: data.displayStyle || "image-custom",
          categories: (data.categories || []).map((cat) => ({ ...cat, image: cat.image?.startsWith('/pos/settings/') ? cat.image.replace('/pos/settings/', '') : cat.image })),
        };
        this.ensureValidPreviewCategory();
        this.listeners.forEach((fn) => fn(this.state, this.ui));
      } catch (reloadError) {
        console.error('Could not reload POS settings after save failure:', reloadError);
      }
      window.dispatchEvent(new CustomEvent("pos-settings-error", { detail: error.message }));
      return false;
    });
    return this.saveQueue;
  }

  ensureValidPreviewCategory() {
    const exists = this.state.categories.some((cat) => cat.id === this.ui.previewCategoryId);
    if (!exists) {
      this.ui.previewCategoryId = this.state.categories[0]?.id || null;
      this.ui.previewSubcategory = "All";
    }
  }
}

export const store = new SettingsStore();
