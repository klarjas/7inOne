import { store } from './store.js';
import { initPosLanguage, bindPosLanguageSelect } from './i18n.js';
import { loadDemoMediaUrl } from './demo-media.js';
import { openDrawer, closeDrawer, closeConfirmModal, showToast } from './components/Drawer.js';
import { renderPosTerminal } from './components/PosTerminal.js';
import {
  renderDashboard,
  renderCurrencyExchange,
  renderSalesHistory,
  renderProducts,
  renderCategories,
  renderCustomers,
  renderSuppliers,
  renderInventory,
  renderExpenses,
  renderReports,
  renderSettings
} from './components/Modules.js';

const ROUTES = {
  pos: renderPosTerminal,
  fx: renderCurrencyExchange,
  dashboard: renderDashboard,
  sales: renderSalesHistory,
  products: renderProducts,
  categories: renderCategories,
  customers: renderCustomers,
  suppliers: renderSuppliers,
  inventory: renderInventory,
  expenses: renderExpenses,
  reports: renderReports,
  settings: renderSettings
};

function renderApp() {
  const activeRoute = store.state.activeRoute;
  const mainEl = document.getElementById('main-view');
  const renderer = ROUTES[activeRoute] || renderPosTerminal;
  renderer(mainEl);

  document.querySelectorAll('[data-route]').forEach(btn => {
    btn.classList.toggle('active', btn.dataset.route === activeRoute);
  });

  const salesBadge = document.getElementById('sidebar-sales-badge');
  if (salesBadge) salesBadge.textContent = store.state.sales.length;

  ['header-khr-input', 'sidebar-khr-input'].forEach((id) => {
    const input = document.getElementById(id);
    if (input && document.activeElement !== input) input.value = store.state.settings.khrRate;
  });

  syncStoreCardLogo();

  const storeNameEl = document.getElementById('demo-store-name');
  if (storeNameEl) storeNameEl.textContent = store.state.settings.storeName || 'POS Demo';
}

// The sidebar store card shows the same logo as the header (header brand is hidden on desktop).
function syncStoreCardLogo() {
  const source = document.getElementById('header-logo-image');
  const wrap = document.getElementById('store-status-logo');
  const target = document.getElementById('store-status-logo-image');
  if (!source || !wrap || !target) return;
  const visible = !source.hidden && Boolean(source.getAttribute('src'));
  wrap.hidden = !visible;
  if (visible && target.src !== source.src) target.src = source.src;
}

function watchHeaderLogo() {
  const source = document.getElementById('header-logo-image');
  if (!source) return;
  new MutationObserver(syncStoreCardLogo).observe(source, { attributes: true, attributeFilter: ['src', 'hidden'] });
}

async function loadDemoCardBranding() {
  const nameElement = document.querySelector('.header-name');
  const logoImage = document.getElementById('header-logo-image');
  const logoFallback = document.getElementById('header-logo-fallback');
  const favicon = document.querySelector('link[rel~="icon"]');

  if (favicon) {
    favicon.href = '/marketplace/icons/phsar-192.svg?v=2';
    favicon.type = 'image/svg+xml';
  }

  if (logoImage) {
    logoImage.addEventListener('load', () => {
      logoImage.hidden = false;
      if (logoFallback) logoFallback.hidden = true;
    }, { once: true });
    logoImage.addEventListener('error', () => {
      logoImage.hidden = true;
      if (logoFallback) logoFallback.hidden = false;
    }, { once: true });
    logoImage.src = '/api/site/logo?v=' + Date.now();
    const savedLogoKey = store.state.settings.logoKey;
    if (savedLogoKey) {
      loadDemoMediaUrl(savedLogoKey).then((url) => {
        if (!url || store.state.settings.logoKey !== savedLogoKey) return;
        logoImage.src = url;
        logoImage.hidden = false;
        if (logoFallback) logoFallback.hidden = true;
      }).catch(() => {});
    }
  }

  if (!nameElement) return;
  try {
    const response = await fetch('/api/site/pos-demo-card', { cache: 'no-store' });
    if (!response.ok) throw new Error('Brand title request failed');
    const result = await response.json();
    const title = String(result?.data?.title || '').trim();
    if (!title) throw new Error('Brand title is empty');
    nameElement.textContent = title;
    nameElement.hidden = false;
    document.title = title + ' | Phsar';
  } catch (error) {
    nameElement.textContent = 'POS Demo';
    nameElement.hidden = false;
    document.title = 'POS Demo | Phsar';
    console.warn('Could not load POS demo card title:', error.message);
  }
}

function init() {
  initPosLanguage();
  const themeButtons = document.querySelectorAll('[data-theme-toggle]');
  const applyTheme = (theme) => {
    const nextTheme = theme === 'colorful' ? 'colorful' : 'dark';
    document.documentElement.dataset.theme = nextTheme;
    themeButtons.forEach((button) => { button.textContent = nextTheme === 'colorful' ? '◐ Dark' : '☀ Colorful'; });
  };
  let savedTheme = 'dark';
  try { savedTheme = localStorage.getItem('khmerpos-theme') || 'dark'; } catch {}
  applyTheme(savedTheme);
  themeButtons.forEach((button) => {
    button.onclick = () => {
      const nextTheme = document.documentElement.dataset.theme === 'colorful' ? 'dark' : 'colorful';
      applyTheme(nextTheme);
      try { localStorage.setItem('khmerpos-theme', nextTheme); } catch {}
    };
  });

  document.querySelectorAll('[data-route]').forEach(btn => {
    btn.onclick = () => store.setRoute(btn.dataset.route);
  });

  const moreButton = document.getElementById('mobile-nav-more');
  if (moreButton) {
    moreButton.onclick = () => {
      moreButton.classList.add('active');
      const items = [
        ['categories', 'Categories'], ['inventory', 'Inventory'],
        ['settings', 'Settings']
      ];
      openDrawer({
        title: 'More',
        bodyHtml: '<label class="mobile-more-language"><span>ភាសា</span><select class="form-input" data-pos-language aria-label="ភាសា"><option value="km">ខ្មែរ</option><option value="en">English</option><option value="zh-CN">中文简体</option></select></label>'
          + '<nav class="mobile-more-list">' + items.map(([route, label]) =>
          '<button type="button" class="mobile-more-item" data-more-route="' + route + '">' + label + '</button>'
        ).join('') + '</nav>',
        onMount: (body) => {
          bindPosLanguageSelect(body.querySelector('[data-pos-language]'));
          body.querySelectorAll('[data-more-route]').forEach((item) => {
            item.onclick = () => { closeDrawer(); moreButton.classList.remove('active'); store.setRoute(item.dataset.moreRoute); };
          });
        }
      });
    };
  }

  // Header (tablet/phone) and sidebar (desktop) both edit the same KHR rate.
  ['header-khr-input', 'sidebar-khr-input'].forEach((id) => {
    const khrInput = document.getElementById(id);
    if (!khrInput) return;
    khrInput.onchange = (e) => {
      store.setKhrRate(e.target.value);
      showToast(`អត្រាប្តូរប្រាក់ $1 = ${store.state.settings.khrRate.toLocaleString()} ៛`);
    };
  });

  const simBtn = document.getElementById('btn-sim-barcode');
  if (simBtn) {
    simBtn.onclick = () => {
      const list = store.state.products;
      const randomProd = list[Math.floor(Math.random() * list.length)];
      if (randomProd) {
        store.addToCart(randomProd.id);
        showToast(`ស្កេន Barcode #${randomProd.sku}: ${randomProd.nameKh}`);
      }
    };
  }

  document.getElementById('drawer-backdrop').onclick = closeDrawer;
  document.getElementById('drawer-close-btn').onclick = closeDrawer;
  document.getElementById('confirm-cancel-btn').onclick = closeConfirmModal;

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeDrawer();
      closeConfirmModal();
    }
    if (e.key === 'F2') {
      const search = document.getElementById('pos-search');
      if (search) { e.preventDefault(); search.focus(); }
    }
  });

  watchHeaderLogo();
  void loadDemoCardBranding();
  store.subscribe(renderApp);
  renderApp();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
