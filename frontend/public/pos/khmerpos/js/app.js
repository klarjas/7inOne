import { store } from './store.js';
import { closeDrawer, closeConfirmModal, showToast } from './components/Drawer.js';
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

  const fxRateEl = document.getElementById('sidebar-fx-rate');
  if (fxRateEl) fxRateEl.textContent = `1$ = ${store.state.settings.khrRate.toLocaleString()}៛`;
}

async function loadDemoCardBranding() {
  const nameElement = document.querySelector('.header-name');
  if (!nameElement) return;
  try {
    const response = await fetch('/api/site/pos-demo-card', { cache: 'no-store' });
    if (!response.ok) return;
    const result = await response.json();
    const title = String(result?.data?.title || '').trim();
    if (!title) return;
    nameElement.textContent = title;
    document.title = title + ' — POS Demo';
  } catch (error) {
    console.warn('Could not load POS demo card title:', error.message);
  }
}

function init() {
  const themeButton = document.getElementById('btn-theme-toggle');
  const applyTheme = (theme) => {
    const nextTheme = theme === 'colorful' ? 'colorful' : 'dark';
    document.documentElement.dataset.theme = nextTheme;
    if (themeButton) themeButton.textContent = nextTheme === 'colorful' ? '◐ Dark' : '☀ Colorful';
  };
  let savedTheme = 'dark';
  try { savedTheme = localStorage.getItem('khmerpos-theme') || 'dark'; } catch {}
  applyTheme(savedTheme);
  if (themeButton) {
    themeButton.onclick = () => {
      const nextTheme = document.documentElement.dataset.theme === 'colorful' ? 'dark' : 'colorful';
      applyTheme(nextTheme);
      try { localStorage.setItem('khmerpos-theme', nextTheme); } catch {}
    };
  }

  document.querySelectorAll('[data-route]').forEach(btn => {
    btn.onclick = () => store.setRoute(btn.dataset.route);
  });

  const khrInput = document.getElementById('header-khr-input');
  if (khrInput) {
    khrInput.onchange = (e) => {
      store.setKhrRate(e.target.value);
      showToast(`អត្រាប្តូរប្រាក់ $1 = ${store.state.settings.khrRate.toLocaleString()} ៛`);
    };
  }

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

  void loadDemoCardBranding();
  store.subscribe(renderApp);
  renderApp();
}

if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
