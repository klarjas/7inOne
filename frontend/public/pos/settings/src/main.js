// Keep the embedded settings and POS preview in the same selected theme as Phsar.
function syncParentTheme() {
  try {
    if (window.parent === window) return;
    const parentRoot = window.parent.document.documentElement;
    const parentStyles = window.parent.getComputedStyle(parentRoot);
    const themeNames = [
      "--theme-page", "--theme-header", "--theme-surface", "--theme-surface-raised",
      "--theme-surface-soft", "--theme-text", "--theme-heading", "--theme-muted",
      "--theme-border", "--theme-accent", "--theme-accent-strong", "--theme-accent-soft",
      "--theme-success", "--theme-warning", "--theme-danger", "--theme-shadow",
    ];
    const root = document.documentElement;
    themeNames.forEach((name) => {
      const value = parentStyles.getPropertyValue(name).trim();
      if (value) root.style.setProperty(name, value);
    });
    const theme = parentRoot.dataset.theme === "dark" ? "dark" : "colorful";
    root.dataset.theme = theme;
    root.style.colorScheme = theme === "dark" ? "dark" : "light";
  } catch (error) {
    // Standalone previews retain their local fallback theme if the parent is unavailable.
  }
}

syncParentTheme();
try {
  if (window.parent !== window) {
    const parentRoot = window.parent.document.documentElement;
    new MutationObserver(syncParentTheme).observe(parentRoot, {
      attributes: true,
      attributeFilter: ["data-theme", "class", "style"],
    });
  }
} catch (error) {
  // Cross-origin parents are intentionally ignored.
}

import { store } from "./state/store.js";
import { icons } from "./components/icons.js";
import { ToastManager } from "./components/Toast.js";
import { Drawer } from "./components/Drawer.js";
import { renderShopIdentityCard } from "./components/ShopIdentityCard.js";
import { renderDisplayStyleSelector } from "./components/DisplayStyleSelector.js";
import { renderCategoryManager } from "./components/CategoryManager.js";
import { renderPosLivePreview } from "./components/PosLivePreview.js";
import { openShopEditDrawer } from "./components/ShopEditDrawer.js";
import { openCategoryEditDrawer } from "./components/CategoryEditDrawer.js";

const workspaceEl = document.getElementById("workspace");
const settingsColEl = document.getElementById("settings-column");
const previewColEl = document.getElementById("preview-column");
const desktopBtn = document.getElementById("viewport-desktop-btn");
const mobileBtn = document.getElementById("viewport-mobile-btn");
const mobileTabSettingsBtn = document.getElementById("mobile-tab-settings");
const mobileTabPreviewBtn = document.getElementById("mobile-tab-preview");

const drawer = new Drawer(
  document.getElementById("drawer-backdrop"),
  document.getElementById("drawer")
);
const toast = new ToastManager(document.getElementById("toast-container"));

// Inject TopBar icons
desktopBtn.innerHTML = `${icons.monitor}<span>Desktop</span>`;
mobileBtn.innerHTML = `${icons.smartphone}<span>Mobile</span>`;

function isMobileMode(ui) {
  return ui.viewport === "mobile" || window.innerWidth <= 768;
}

function handleEditShop() {
  const state = store.getState();
  const ui = store.getUI();
  openShopEditDrawer({
    drawer,
    shop: state.shop,
    isMobileSim: ui.viewport === "mobile",
    onSave: (patch) => {
      store.updateShop(patch).then(() => toast.show("Shop identity updated")).catch(() => {});
    },
  });
}

function handleAddCategory() {
  const ui = store.getUI();
  openCategoryEditDrawer({
    drawer,
    category: null,
    isMobileSim: ui.viewport === "mobile",
    onSave: (payload) => {
      const created = store.addCategory(payload);
      toast.show(`Added "${created.name}"`);
    },
  });
}

function handleEditCategory(categoryId) {
  const state = store.getState();
  const ui = store.getUI();
  const category = state.categories.find((c) => c.id === categoryId);
  if (!category) return;

  openCategoryEditDrawer({
    drawer,
    category,
    isMobileSim: ui.viewport === "mobile",
    onSave: (patch) => {
      store.updateCategory(categoryId, patch);
      toast.show(`Updated "${patch.name}"`);
    },
    onDelete: (id) => handleDeleteCategory(id),
  });
}

function handleDeleteCategory(categoryId) {
  const state = store.getState();
  const target = state.categories.find((c) => c.id === categoryId);
  if (!target) return;

  const snapshot = store.createSnapshot();
  store.deleteCategory(categoryId);
  toast.show(`Deleted "${target.name}"`, {
    actionLabel: "Undo",
    onAction: () => {
      store.restoreSnapshot(snapshot);
      toast.show(`Restored "${target.name}"`);
    },
  });
}

function render(state, ui) {
  // Viewport simulation & mobile tab state
  const simMobile = ui.viewport === "mobile";
  workspaceEl.classList.toggle("is-mobile-sim", simMobile);
  workspaceEl.dataset.mobileTab = ui.mobileTab;

  desktopBtn.classList.toggle("is-active", !simMobile);
  mobileBtn.classList.toggle("is-active", simMobile);
  desktopBtn.setAttribute("aria-pressed", String(!simMobile));
  mobileBtn.setAttribute("aria-pressed", String(simMobile));

  mobileTabSettingsBtn.classList.toggle("is-active", ui.mobileTab === "settings");
  mobileTabPreviewBtn.classList.toggle("is-active", ui.mobileTab === "preview");

  // Render Settings Column
  settingsColEl.innerHTML = "";
  settingsColEl.appendChild(
    renderShopIdentityCard({
      shop: state.shop,
      onEditShop: handleEditShop,
    })
  );
  settingsColEl.appendChild(
    renderDisplayStyleSelector({
      displayStyle: state.displayStyle,
      onSelectStyle: (styleId) => {
        store.setDisplayStyle(styleId);
        toast.show("Display style updated");
      },
    })
  );
  settingsColEl.appendChild(
    renderCategoryManager({
      categories: state.categories,
      onAddCategory: handleAddCategory,
      onEditCategory: handleEditCategory,
      onDeleteCategory: handleDeleteCategory,
      onReorderCategories: (fromIdx, toIdx) => {
        store.reorderCategories(fromIdx, toIdx);
      },
    })
  );

  // Render Live POS Preview Column
  previewColEl.innerHTML = "";
  previewColEl.appendChild(
    renderPosLivePreview({
      state,
      ui,
      onSelectCategory: (catId) => store.setPreviewFilter(catId, "All"),
      onSelectSubcategory: (catId, subName) =>
        store.setPreviewFilter(catId, subName),
    })
  );
}

// TopBar & Tab Listeners
desktopBtn.addEventListener("click", () => {
  if (drawer.isOpen()) drawer.close();
  store.setViewport("desktop");
});

mobileBtn.addEventListener("click", () => {
  if (drawer.isOpen()) drawer.close();
  store.setViewport("mobile");
});



mobileTabSettingsBtn.addEventListener("click", () => {
  store.setMobileTab("settings");
});

mobileTabPreviewBtn.addEventListener("click", () => {
  store.setMobileTab("preview");
});

window.addEventListener("resize", () => {
  if (drawer.isOpen() && isMobileMode(store.getUI())) {
    // Keep drawer responsive cleanly on resize
  }
});

// Subscribe & Initial Render
store.subscribe(render);
render(store.getState(), store.getUI());

window.addEventListener("pos-settings-error", (event) => {
  toast.show(event.detail || "Could not save POS settings.");
});
