import {
  MOCK_CATEGORIES,
  MOCK_PRODUCTS,
  MOCK_CUSTOMERS,
  MOCK_SUPPLIERS,
  MOCK_SALES,
  MOCK_FX_RATES,
  MOCK_FX_HISTORY,
  MOCK_STOCK_HISTORY,
  MOCK_EXPENSES,
  MOCK_SETTINGS
} from '../data/mockData.js';

const LEGACY_DEMO_STATE_KEY = 'phsar-pos-demo-legacy-v1:coffee-pos-001';

function readSavedDemoState() {
  let saved = {};
  try {
    if (typeof localStorage !== 'undefined') {
      saved = JSON.parse(localStorage.getItem(LEGACY_DEMO_STATE_KEY) || '{}') || {};
      const modern = JSON.parse(localStorage.getItem('phsar-pos-demo-settings:coffee-pos-001') || 'null');
      if (modern && modern.shop) {
        saved.settings = { ...(saved.settings || {}) };
        if (typeof modern.shop.name === 'string' && modern.shop.name.trim()) {
          saved.settings.storeName = modern.shop.name;
        }
        if (typeof modern.shop.logo === 'string' && modern.shop.logo.startsWith('phsar-pos-demo-media:')) {
          saved.settings.logoKey = modern.shop.logo;
        }
      }
    }
  } catch {}
  return saved && typeof saved === 'object' ? saved : {};
}

function initialCategories(savedCategories) {
  const defaults = MOCK_CATEGORIES.map((category) => ({
    ...category,
    subcategories: [...(category.subcategories || [])]
  }));
  if (!Array.isArray(savedCategories)) return defaults;

  const valid = savedCategories.filter((category) => category
    && typeof category.id === 'string'
    && typeof category.name === 'string'
    && category.id !== 'cat-all');
  const byId = new Map(valid.map((category) => [category.id, category]));
  const merged = defaults.map((category) => {
    const saved = byId.get(category.id);
    return saved
      ? { ...category, ...saved, subcategories: Array.isArray(saved.subcategories) ? saved.subcategories : category.subcategories }
      : category;
  });
  const known = new Set(defaults.map((category) => category.id));
  valid.forEach((category) => {
    if (!known.has(category.id)) {
      merged.push({ ...category, subcategories: Array.isArray(category.subcategories) ? category.subcategories : [] });
    }
  });
  return merged;
}

class PosStore {
  constructor() {
    this.listeners = [];
    const savedDemo = readSavedDemoState();
    this.state = {
      activeRoute: 'pos',
      searchQuery: '',
      selectedCategoryId: 'cat-all',
      discountPercent: 0,
      cashReceived: 0,
      selectedCustomerId: 'cust-walkin',
      cart: [],
      heldOrders: [],
      categories: initialCategories(savedDemo.categories),
      products: [...MOCK_PRODUCTS],
      customers: [...MOCK_CUSTOMERS],
      suppliers: [...MOCK_SUPPLIERS],
      sales: [...MOCK_SALES],
      fxRates: { ...MOCK_FX_RATES },
      fxHistory: [...MOCK_FX_HISTORY],
      stockHistory: [...MOCK_STOCK_HISTORY],
      expenses: [...MOCK_EXPENSES],
      settings: { ...MOCK_SETTINGS, ...(savedDemo.settings || {}) },
      warehouseFilter: 'Main Store'
    };
  }

  subscribe(fn) {
    this.listeners.push(fn);
    return () => { this.listeners = this.listeners.filter(l => l !== fn); };
  }

  persistDemoSettings() {
    try {
      if (typeof localStorage !== 'undefined') {
        localStorage.setItem(LEGACY_DEMO_STATE_KEY, JSON.stringify({
          settings: this.state.settings,
          categories: this.state.categories
        }));
      }
    } catch {}
  }

  notify() {
    this.persistDemoSettings();
    this.listeners.forEach(fn => fn(this.state));
  }

  setRoute(route) {
    this.state.activeRoute = route;
    this.notify();
  }

  setSearch(query) {
    this.state.searchQuery = query;
    this.notify();
  }

  setCategory(categoryId) {
    this.state.selectedCategoryId = categoryId;
    this.notify();
  }

  setDiscount(percent) {
    this.state.discountPercent = Math.max(0, Math.min(100, Number(percent) || 0));
    this.notify();
  }

  setCashReceived(amount) {
    this.state.cashReceived = Math.max(0, Number(amount) || 0);
    this.notify();
  }

  addQuickCash(delta) {
    this.state.cashReceived = Number((this.state.cashReceived + delta).toFixed(2));
    this.notify();
  }

  setKhrRate(rate) {
    const num = parseInt(rate, 10);
    if (num > 0) {
      this.state.settings.khrRate = num;
      this.notify();
    }
  }

  setCustomer(customerId) {
    this.state.selectedCustomerId = customerId;
    this.notify();
  }

  getFilteredProducts() {
    const q = this.state.searchQuery.trim().toLowerCase();
    return this.state.products.filter(p => {
      const catOk = this.state.selectedCategoryId === 'cat-all' || p.categoryId === this.state.selectedCategoryId;
      const searchOk = !q || p.nameKh.toLowerCase().includes(q) || p.nameEn.toLowerCase().includes(q) || p.sku.includes(q) || (p.barcode && p.barcode.includes(q));
      return catOk && searchOk;
    });
  }

  addToCart(productId) {
    const prod = this.state.products.find(p => p.id === productId);
    if (!prod || prod.stock <= 0) return false;
    const existing = this.state.cart.find(c => c.productId === productId);
    if (existing) {
      if (existing.qty >= prod.stock) return false;
      existing.qty += 1;
    } else {
      this.state.cart.push({
        productId,
        name: prod.nameKh,
        nameEn: prod.nameEn,
        imageUrl: prod.imageUrl || '',
        imageDataUrl: prod.imageDataUrl || '',
        imageKey: prod.imageKey || '',
        price: prod.price,
        qty: 1
      });
    }
    this.notify();
    return true;
  }

  updateCartQty(index, delta) {
    const item = this.state.cart[index];
    if (!item) return;
    const prod = this.state.products.find(p => p.id === item.productId);
    const nextQty = item.qty + delta;
    if (nextQty <= 0) {
      this.state.cart.splice(index, 1);
    } else if (!prod || nextQty <= prod.stock) {
      item.qty = nextQty;
    }
    this.notify();
  }

  clearCart() {
    this.state.cart = [];
    this.state.discountPercent = 0;
    this.state.cashReceived = 0;
    this.notify();
  }

  getCartTotals() {
    const subtotal = this.state.cart.reduce((sum, i) => sum + i.price * i.qty, 0);
    const discount = subtotal * (this.state.discountPercent / 100);
    const taxable = Math.max(0, subtotal - discount);
    const tax = taxable * (this.state.settings.taxRate / 100);
    const grandTotal = taxable + tax;
    const khrTotal = Math.round(grandTotal * this.state.settings.khrRate);
    const changeUSD = Math.max(0, this.state.cashReceived - grandTotal);
    const changeKHR = Math.round(changeUSD * this.state.settings.khrRate);
    return { subtotal, discount, tax, grandTotal, khrTotal, changeUSD, changeKHR };
  }

  holdCurrentOrder() {
    if (!this.state.cart.length) return false;
    const customer = this.state.customers.find(c => c.id === this.state.selectedCustomerId);
    this.state.heldOrders.unshift({
      id: 'HOLD-' + Math.floor(100 + Math.random() * 900),
      time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      customerName: customer ? customer.name : 'Walk-in',
      customerId: this.state.selectedCustomerId,
      discountPercent: this.state.discountPercent,
      items: JSON.parse(JSON.stringify(this.state.cart))
    });
    this.clearCart();
    this.notify();
    return true;
  }

  resumeOrder(holdId) {
    const idx = this.state.heldOrders.findIndex(h => h.id === holdId);
    if (idx === -1) return false;
    const held = this.state.heldOrders[idx];
    this.state.cart = held.items;
    this.state.selectedCustomerId = held.customerId;
    this.state.discountPercent = held.discountPercent;
    this.state.heldOrders.splice(idx, 1);
    this.notify();
    return true;
  }

  completeCheckout({ paymentMethod = 'Cash', tenderCurrency = 'USD', cashReceived = null } = {}) {
    const { subtotal, discount, tax, grandTotal } = this.getCartTotals();
    if (!this.state.cart.length) return { ok: false, error: 'មិនទាន់មានទំនិញក្នុងវិក្កយបត្រ' };

    const received = cashReceived !== null ? cashReceived : this.state.cashReceived;
    const customer = this.state.customers.find(c => c.id === this.state.selectedCustomerId);
    const orderId = 'INV-' + (1049 + this.state.sales.length);

    this.state.cart.forEach(item => {
      const prod = this.state.products.find(p => p.id === item.productId);
      if (prod) prod.stock = Math.max(0, prod.stock - item.qty);
    });

    const saleRecord = {
      id: orderId,
      date: new Date().toISOString().slice(0, 16).replace('T', ' '),
      customerName: customer ? customer.name : 'ភ្ញៀវទូទៅ (Walk-in)',
      items: JSON.parse(JSON.stringify(this.state.cart)),
      subtotal,
      discount,
      tax,
      total: grandTotal,
      paymentMethod,
      tenderCurrency,
      cashReceived: received,
      status: 'Paid'
    };

    this.state.sales.unshift(saleRecord);
    this.clearCart();
    this.notify();
    return { ok: true, sale: saleRecord };
  }

  recordFxExchange({ pair, giveAmount, receiveAmount, giveCurrency, receiveCurrency, rate, note }) {
    if (!giveAmount || giveAmount <= 0) return { ok: false, error: 'សូមបញ្ចូលចំនួនទឹកប្រាក់ត្រឹមត្រូវ' };
    const record = {
      id: 'FX-' + (503 + this.state.fxHistory.length),
      date: new Date().toISOString().slice(0, 16).replace('T', ' '),
      pair,
      giveAmount,
      giveCurrency,
      receiveAmount,
      receiveCurrency,
      rate,
      note: note || '-'
    };
    this.state.fxHistory.unshift(record);
    this.notify();
    return { ok: true, record };
  }

  saveProduct(productData) {
    const nameKh = String(productData.nameKh || '').trim();
    const price = Number(productData.price);
    const stock = Number(productData.stock);
    if (!nameKh || !Number.isFinite(price) || price <= 0 || !Number.isInteger(stock) || stock < 0) {
      return { ok: false, error: 'Product name and valid price are required.' };
    }

    const id = productData.id || 'p-' + Date.now();
    const idx = this.state.products.findIndex(product => product.id === id);
    const normalized = { ...productData, id, nameKh, price, stock };
    if (idx !== -1) {
      this.state.products[idx] = { ...this.state.products[idx], ...normalized };
    } else {
      this.state.products.unshift({ icon: 'coffee', badge: 'ថ្មី', ...normalized });
    }
    this.notify();
    return { ok: true, id };
  }

  deleteProduct(id) {
    this.state.products = this.state.products.filter(p => p.id !== id);
    this.notify();
  }

  saveCategory(catData) {
    const name = String(catData.name || '').trim();
    if (!name) return { ok: false, error: 'Category name is required.' };
    // Names must be unique (case-insensitive); a category may keep its own name when edited.
    const taken = this.state.categories.some(category => category.id !== catData.id
      && String(category.name || '').trim().toLocaleLowerCase() === name.toLocaleLowerCase());
    if (taken) return { ok: false, error: 'This category name already exists.' };
    if (catData.id) {
      const index = this.state.categories.findIndex(category => category.id === catData.id);
      if (index < 0 || catData.id === 'cat-all') return { ok: false, error: 'Category not found.' };
      this.state.categories[index] = { ...this.state.categories[index], ...catData, name };
      this.notify();
      return { ok: true, id: catData.id };
    } else {
      // The new id is set last: catData.id is undefined here and must not overwrite it
      // (that left new categories without an id, so Edit did nothing and they vanished on reload).
      const { id: _unused, ...fields } = catData;
      let id = 'cat-' + Date.now();
      while (this.state.categories.some(category => category.id === id)) id += '-1';
      this.state.categories.push({ subcategories: [], ...fields, id, name });
      this.notify();
      return { ok: true, id };
    }
  }

  saveCustomer(custData) {
    if (!custData.name) return { ok: false, error: 'Customer name is required.' };
    this.state.customers.push({ id: 'cust-' + Date.now(), points: 0, totalSpent: 0, ...custData });
    this.notify();
    return { ok: true };
  }

  saveSupplier(supData) {
    if (!supData.name) return { ok: false, error: 'Supplier name is required.' };
    this.state.suppliers.push({ id: 'sup-' + Date.now(), ...supData });
    this.notify();
    return { ok: true };
  }

  adjustStock({ productId, type, qty, warehouse }) {
    const prod = this.state.products.find(p => p.id === productId);
    const num = Number(qty);
    if (!prod || !Number.isFinite(num) || !Number.isInteger(num) || num <= 0) {
      return { ok: false, error: 'Valid product and quantity required.' };
    }
    if (type === 'Stock In') prod.stock += num;
    else if (type === 'Stock Out') prod.stock = Math.max(0, prod.stock - num);
    else prod.stock = num;
    this.state.stockHistory.unshift({
      id: 'STK-' + (92 + this.state.stockHistory.length),
      date: new Date().toISOString().slice(0, 16).replace('T', ' '),
      product: prod.nameKh,
      type,
      qty: type === 'Stock Out' ? `-${num}` : type === 'Stock In' ? `+${num}` : `=${num}`,
      warehouse: warehouse || this.state.warehouseFilter
    });
    this.notify();
    return { ok: true };
  }

  addExpense(expData) {
    const title = String(expData.title || '').trim();
    const amount = Number(expData.amount);
    if (!title || !Number.isFinite(amount) || amount <= 0) {
      return { ok: false, error: 'Title and positive amount required.' };
    }
    this.state.expenses.unshift({
      id: 'EXP-' + (22 + this.state.expenses.length),
      date: new Date().toISOString().slice(0, 10),
      ...expData,
      title,
      amount
    });
    this.notify();
    return { ok: true };
  }

  cancelSale(orderId) {
    const sale = this.state.sales.find(s => s.id === orderId);
    if (sale) sale.status = 'Cancelled';
    this.notify();
  }

  updateSettings(newSettings) {
    this.state.settings = { ...this.state.settings, ...newSettings };
    this.notify();
    return { ok: true };
  }

  updateCategoryImage(categoryId, imageKey) {
    const category = this.state.categories.find(item => item.id === categoryId);
    if (!category) return { ok: false, error: 'Category not found.' };
    category.imageKey = imageKey || '';
    this.notify();
    return { ok: true };
  }

  updateFxRates(newRates) {
    this.state.fxRates = { ...this.state.fxRates, ...newRates };
    this.notify();
    return { ok: true };
  }
}

export const store = new PosStore();
