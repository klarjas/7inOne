import { store } from '../store.js';
import { openDrawer, closeDrawer, openConfirmModal, showToast } from './Drawer.js';
import { getDemoMediaUrl, loadDemoMediaUrl } from '../demo-media.js';

function escapeHtml(value) {
  return String(value == null ? '' : value).replace(/[&<>"']/g, (char) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  })[char]);
}

function safeImageSrc(value) {
  const source = String(value || '').trim();
  if (/^(blob:|https?:\/\/|\/)/i.test(source)) return escapeHtml(source);
  if (/^data:image\/(?:jpeg|png|webp);base64,[a-z0-9+/=]+$/i.test(source)) return escapeHtml(source);
  return '';
}

function productImageMarkup(product, className = '') {
  const alt = escapeHtml(product.nameKh || '');
  if (product.imageKey) {
    return `<img class="${className}" data-demo-media-key="${escapeHtml(product.imageKey)}" alt="${alt}" loading="lazy">`;
  }
  const source = safeImageSrc(product.imageDataUrl || product.imageUrl);
  return source
    ? `<img class="${className}" src="${source}" alt="${alt}" loading="lazy">`
    : getIconSvg(product.icon);
}

function itemImageMarkup(item, className) {
  const alt = escapeHtml(item.name || '');
  if (item.imageKey) {
    return `<img class="${className}" data-demo-media-key="${escapeHtml(item.imageKey)}" alt="${alt}" loading="lazy">`;
  }
  const source = safeImageSrc(item.imageDataUrl || item.imageUrl);
  return source
    ? `<img class="${className}" src="${source}" alt="${alt}" loading="lazy">`
    : `<div class="${className} cart-item-image-placeholder" aria-hidden="true">${getIconSvg('coffee')}</div>`;
}

function hydrateDemoMediaImages(root) {
  root.querySelectorAll('img[data-demo-media-key]').forEach((image) => {
    const key = image.dataset.demoMediaKey;
    loadDemoMediaUrl(key).then((url) => {
      if (url && image.isConnected && image.dataset.demoMediaKey === key) image.src = url;
    }).catch(() => {
      if (image.isConnected) image.remove();
    });
  });
}

function getIconSvg(type) {
  if (type === 'coffee') {
    return '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M17 8h1a4 4 0 1 1 0 8h-1"/><path d="M3 8h14v9a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4Z"/><line x1="6" x2="6" y1="2" y2="4"/><line x1="10" x2="10" y1="2" y2="4"/><line x1="14" x2="14" y1="2" y2="4"/></svg>';
  }
  if (type === 'bell') {
    return '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 8a6 6 0 0 1 12 0c0 7 3 9 3 9H3s3-2 3-9"/><path d="M10.3 21a1.94 1.94 0 0 0 3.4 0"/></svg>';
  }
  return '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z"/><path d="M3 6h18"/><path d="M16 10a4 4 0 0 1-8 0"/></svg>';
}

export function renderPosTerminal(container) {
  const state = store.state;
  const products = store.getFilteredProducts();
  const totals = store.getCartTotals();
  const itemCount = state.cart.reduce((s, i) => s + i.qty, 0);

  container.innerHTML = `
    <div class="pos-layout">
      <section class="pos-catalog">
        <div class="pos-search-row">
          <div class="search-box">
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#64748B" stroke-width="2"><circle cx="11" cy="11" r="8"/><path d="m21 21-4.3-4.3"/></svg>
            <input id="pos-search" type="text" value="${state.searchQuery}" placeholder="ស្វែងរកឈ្មោះទំនិញ ឬ វាយលេខ Barcode..." />
          </div>
          <button id="btn-open-fx" class="btn btn-outline" style="border-color:var(--color-primary-border);color:var(--color-primary);">ប្តូរប្រាក់ (FX)</button>
        </div>

        <div class="category-pills">
          ${state.categories.map(cat => {
            const mediaUrl = cat.imageKey ? getDemoMediaUrl(cat.imageKey) : '';
            return `
              <button class="cat-pill ${state.selectedCategoryId === cat.id ? 'active' : ''}" data-cat="${cat.id}">
                <span class="cat-pill-content">
                  ${cat.imageKey ? `<img class="cat-pill-image" data-cat-image="${cat.id}" src="${mediaUrl}" alt="" ${mediaUrl ? '' : 'hidden'}>` : ''}
                  <span>${cat.name}</span>
                </span>
              </button>
            `;
          }).join('')}
        </div>

        ${products.length === 0 ? `
          <div class="card" style="text-align:center;padding:40px;color:var(--color-text-muted);">
            <strong>រកមិនឃើញទំនិញទេ</strong>
          </div>
        ` : `
          <div class="product-grid">
            ${products.map(p => {
              const khrPrice = Math.round(p.price * state.settings.khrRate);
              return `
                <button class="product-card" data-prod-id="${escapeHtml(p.id)}">
                  <div class="prod-card-top">
                    <div class="prod-icon-box">
                      ${productImageMarkup(p)}
                      ${(() => {
                        const selectedQty = state.cart.reduce((total, item) => total + (item.productId === p.id ? item.qty : 0), 0);
                        return selectedQty > 0 ? `<span class="prod-qty-badge" aria-hidden="true">${selectedQty}</span>` : '';
                      })()}
                    </div>
                    ${p.badge ? `<span class="prod-badge">${escapeHtml(p.badge)}</span>` : ''}
                  </div>
                  <div>
                    <div class="prod-title">${escapeHtml(p.nameKh)}</div>
                    <div class="prod-sub">${escapeHtml(p.nameEn)} · #${escapeHtml(p.sku)}</div>
                  </div>
                  <div class="prod-price-row">
                    <span class="prod-usd tabular">$${p.price.toFixed(2)}</span>
                    <span class="prod-khr tabular">${khrPrice.toLocaleString()} ៛</span>
                  </div>
                </button>
              `;
            }).join('')}
          </div>
        `}
      </section>

      <aside class="cart-panel">
        <div class="cart-header">
          <div style="display:flex;align-items:center;gap:8px;">
            <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="var(--color-primary)" stroke-width="2"><circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/></svg>
            <strong style="font-size:14px;">វិក្កយបត្របច្ចុប្បន្ន</strong>
            <span class="demo-pill tabular">${itemCount}</span>
          </div>
          <button id="btn-clear-cart" class="btn btn-ghost-danger btn-sm">សម្អាត</button>
        </div>

        ${state.cart.length === 0 ? `
          <div class="cart-empty">
            <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" style="opacity:0.4;"><circle cx="8" cy="21" r="1"/><circle cx="19" cy="21" r="1"/><path d="M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12"/></svg>
            <div style="font-size:13px;font-weight:600;">មិនទាន់មានទំនិញក្នុងវិក្កយបត្រ</div>
            <div style="font-size:11.5px;">ចុចលើទំនិញខាងឆ្វេង ឬស្កេន Barcode</div>
          </div>
        ` : `
          <div class="cart-items">
            ${state.cart.map((item, idx) => `
              <div class="cart-item">
                ${itemImageMarkup(item, 'cart-item-image')}
                <div class="cart-item-info" style="min-width:0;">
                  <div style="font-size:13px;font-weight:700;">${escapeHtml(item.name)}</div>
                  <div class="tabular" style="font-size:11.5px;color:var(--color-primary);">$${(item.price * item.qty).toFixed(2)}</div>
                </div>
                <div class="qty-box">
                  <button data-qty-idx="${idx}" data-delta="-1">-</button>
                  <span class="tabular">${item.qty}</span>
                  <button data-qty-idx="${idx}" data-delta="1">+</button>
                </div>
              </div>
            `).join('')}
          </div>
        `}

        <div class="cart-checkout-box">
          <div class="calc-row">
            <span>បញ្ចុះតម្លៃ (Discount %):</span>
            <div style="display:flex;align-items:center;gap:4px;">
              <input id="cart-discount-inp" class="mini-input tabular" type="number" min="0" max="100" value="${state.discountPercent}" />
              <span>%</span>
            </div>
          </div>
          <div class="calc-row">
            <span>សរុបរង (Subtotal):</span>
            <span class="tabular">$${totals.subtotal.toFixed(2)}</span>
          </div>
          <div class="calc-row" style="align-items:flex-start;">
            <strong style="color:var(--color-text-primary);">សរុបត្រូវបង់ (Total):</strong>
            <div style="text-align:right;">
              <div class="tabular" style="font-size:20px;font-weight:800;color:var(--color-primary);line-height:1.1;">$${totals.grandTotal.toFixed(2)}</div>
              <div class="tabular" style="font-size:12px;color:var(--color-amber);font-weight:700;">${totals.khrTotal.toLocaleString()} ៛</div>
            </div>
          </div>

          <div class="calc-row">
            <span>ប្រាក់ទទួល ($):</span>
            <div style="display:flex;gap:6px;align-items:center;">
              <button id="btn-exact-cash" class="btn btn-outline btn-sm">គ្រប់ចំនួន</button>
              <input id="cart-cash-inp" class="mini-input active-green tabular" type="number" step="0.01" value="${state.cashReceived.toFixed(2)}" />
            </div>
          </div>

          <div class="quick-cash-grid">
            <button class="btn btn-outline btn-sm" data-quick-cash="1">+$1</button>
            <button class="btn btn-outline btn-sm" data-quick-cash="5">+$5</button>
            <button class="btn btn-outline btn-sm" data-quick-cash="10">+$10</button>
            <button class="btn btn-outline btn-sm" data-quick-cash="20">+$20</button>
          </div>

          <div class="calc-row">
            <span>ប្រាក់អាប់ (Change):</span>
            <span class="tabular" style="font-weight:700;color:var(--color-text-primary);">$${totals.changeUSD.toFixed(2)} <span style="color:var(--color-amber);">| ${totals.changeKHR.toLocaleString()} ៛</span></span>
          </div>

          <button id="btn-pay-now" class="btn btn-primary btn-lg" style="width:100%;">
            គិតលុយ &amp; ព្រីនវិក្កយបត្រ
          </button>
        </div>
      </aside>
    </div>

    <div class="mobile-cart-bar">
      <div>
        <div class="tabular" style="font-size:11px;color:var(--color-text-muted);">${itemCount} មុខ · ${totals.khrTotal.toLocaleString()} ៛</div>
        <div class="tabular" style="font-size:17px;font-weight:800;color:var(--color-primary);">$${totals.grandTotal.toFixed(2)}</div>
      </div>
      <div style="display:flex;gap:8px;">
        <button id="btn-mobile-fx" class="btn btn-outline btn-sm">FX</button>
        <button id="btn-mobile-pay" class="btn btn-primary btn-sm">គិតលុយ ›</button>
      </div>
    </div>
  `;

  hydrateDemoMediaImages(container);

  // Restore locally saved category thumbnails for this isolated demo.
  state.categories.filter(category => category.imageKey).forEach(category => {
    loadDemoMediaUrl(category.imageKey).then((url) => {
      if (!url) return;
      const image = Array.from(container.querySelectorAll('[data-cat-image]'))
        .find(item => item.dataset.catImage === category.id);
      if (image) {
        image.src = url;
        image.hidden = false;
      }
    }).catch(() => {});
  });

  // Bindings
  const searchInp = document.getElementById('pos-search');
  searchInp.oninput = (e) => store.setSearch(e.target.value);
  searchInp.onkeydown = (e) => {
    if (e.key === 'Enter') {
      const match = store.state.products.find(p => p.barcode === e.target.value.trim() || p.sku === e.target.value.trim());
      if (match) {
        store.addToCart(match.id);
        store.setSearch('');
        showToast(`បានស្កេន ${match.nameKh}`);
      }
    }
  };

  container.querySelectorAll('[data-cat]').forEach(b => { b.onclick = () => store.setCategory(b.dataset.cat); });
  container.querySelectorAll('[data-prod-id]').forEach(c => {
    c.onclick = () => {
      if (!store.addToCart(c.dataset.prodId)) showToast('អស់ស្តុក!');
    };
  });
  container.querySelectorAll('[data-qty-idx]').forEach(b => {
    b.onclick = () => store.updateCartQty(Number(b.dataset.qtyIdx), Number(b.dataset.delta));
  });

  document.getElementById('cart-discount-inp').onchange = (e) => store.setDiscount(e.target.value);
  document.getElementById('cart-cash-inp').onchange = (e) => store.setCashReceived(e.target.value);
  document.getElementById('btn-exact-cash').onclick = () => store.setCashReceived(totals.grandTotal.toFixed(2));
  container.querySelectorAll('[data-quick-cash]').forEach(b => {
    b.onclick = () => store.addQuickCash(Number(b.dataset.quickCash));
  });

  document.getElementById('btn-clear-cart').onclick = () => {
    if (!store.state.cart.length) return;
    openConfirmModal({
      title: 'សម្អាតវិក្កយបត្រ?',
      message: 'ទំនិញទាំងអស់ក្នុងវិក្កយបត្របច្ចុប្បន្ននឹងត្រូវលុប។',
      confirmLabel: 'សម្អាត',
      onConfirm: () => store.clearCart()
    });
  };

  document.getElementById('btn-pay-now').onclick = () => openPaymentDrawer();
  document.getElementById('btn-open-fx').onclick = () => openFxExchangeDrawer();
  document.getElementById('btn-mobile-fx').onclick = () => openFxExchangeDrawer();
  document.getElementById('btn-mobile-pay').onclick = () => openPaymentDrawer();
}

export function openPaymentDrawer() {
  if (!store.state.cart.length) {
    showToast('សូមជ្រើសរើសទំនិញជាមុនសិន');
    return;
  }

  let method = 'Cash';
  let currency = 'USD';
  let received = store.state.cashReceived > 0
    ? store.state.cashReceived
    : Number(store.getCartTotals().grandTotal.toFixed(2));

  const renderPay = () => {
    const totals = store.getCartTotals();
    const changeUSD = currency === 'USD'
      ? Math.max(0, received - totals.grandTotal)
      : Math.max(0, (received - totals.khrTotal) / store.state.settings.khrRate);
    const changeKHR = Math.round(changeUSD * store.state.settings.khrRate);

    openDrawer({
      title: `វិក្កយបត្របច្ចុប្បន្ន (${store.state.cart.length})`,
      variant: 'checkout',
      bodyHtml: `
        <div class="checkout-line-items">
          ${store.state.cart.map((item, index) => `
            <div class="checkout-line-item">
              <div class="checkout-line-info">
                <div class="checkout-line-name">${escapeHtml(item.name)}</div>
                <div class="checkout-line-meta">$${item.price.toFixed(2)} × ${item.qty} = $${(item.price * item.qty).toFixed(2)}</div>
              </div>
              <div class="checkout-qty-control" aria-label="កែចំនួនទំនិញ">
                <button type="button" data-qty-index="${index}" data-qty-delta="-1" aria-label="បន្ថយចំនួន">−</button>
                <span>${item.qty}</span>
                <button type="button" data-qty-index="${index}" data-qty-delta="1" aria-label="បន្ថែមចំនួន">+</button>
              </div>
            </div>
          `).join('')}
        </div>

        <div class="checkout-summary">
          <div class="checkout-summary-row checkout-subtotal">
            <span>សរុប</span>
            <strong>$${totals.subtotal.toFixed(2)}</strong>
          </div>
          <div class="checkout-summary-row">
            <label for="checkout-discount">បញ្ចុះតម្លៃ (%)</label>
            <input id="checkout-discount" class="form-input tabular" type="number" min="0" max="100" step="1" value="${store.state.discountPercent}" />
          </div>
          <div class="checkout-summary-row">
            <label for="checkout-cash">ប្រាក់ទទួល ($)</label>
            <div class="checkout-cash-field">
              <button type="button" id="checkout-fill-total" class="btn btn-outline btn-sm">គ្រប់ចំនួន</button>
              <input id="checkout-cash" class="form-input tabular" type="number" min="0" step="0.01" value="${received}" />
            </div>
          </div>
          <div class="checkout-summary-row checkout-change">
            <span>ប្រាក់អាប់</span>
            <strong id="checkout-change-value">$ ${changeUSD.toFixed(2)} · +${changeKHR.toLocaleString()} ៛</strong>
          </div>
        </div>

        <div class="checkout-payment-method">
          <label for="checkout-method">វិធីទូទាត់</label>
          <select id="checkout-method" class="form-input">
            <option value="Cash" ${method === 'Cash' ? 'selected' : ''}>Cash</option>
            <option value="KHQR" ${method === 'KHQR' ? 'selected' : ''}>KHQR</option>
            <option value="Card" ${method === 'Card' ? 'selected' : ''}>Card</option>
          </select>
          <select id="checkout-currency" class="form-input" aria-label="រូបិយប័ណ្ណទទួល">
            <option value="USD" ${currency === 'USD' ? 'selected' : ''}>USD ($)</option>
            <option value="KHR" ${currency === 'KHR' ? 'selected' : ''}>KHR (៛)</option>
          </select>
        </div>
        <div id="pay-err" class="form-error" style="display:none;"></div>
      `,
      footerHtml: `<button class="btn btn-outline" id="pay-cancel">បោះបង់</button><button class="btn btn-primary" id="pay-confirm">បញ្ជាក់ &amp; ព្រីនវិក្កយបត្រ</button>`,
      onMount: (body, footer) => {
        const updateSummary = () => {
          const current = store.getCartTotals();
          const change = currency === 'USD'
            ? Math.max(0, received - current.grandTotal)
            : Math.max(0, (received - current.khrTotal) / store.state.settings.khrRate);
          const changeRiel = Math.round(change * store.state.settings.khrRate);
          body.querySelector('.checkout-subtotal strong').textContent = '$' + current.subtotal.toFixed(2);
          body.querySelector('#checkout-change-value').textContent = '$' + change.toFixed(2) + ' · +' + changeRiel.toLocaleString() + ' ៛';
        };

        body.querySelectorAll('[data-qty-index]').forEach(button => {
          button.onclick = () => {
            store.updateCartQty(Number(button.dataset.qtyIndex), Number(button.dataset.qtyDelta));
            if (!store.state.cart.length) { closeDrawer(); return; }
            renderPay();
          };
        });
        body.querySelector('#checkout-discount').oninput = event => {
          store.setDiscount(event.target.value);
          updateSummary();
        };
        body.querySelector('#checkout-cash').oninput = event => {
          received = Math.max(0, Number(event.target.value) || 0);
          store.setCashReceived(received);
          updateSummary();
        };
        body.querySelector('#checkout-fill-total').onclick = () => {
          const current = store.getCartTotals();
          received = currency === 'USD' ? Number(current.grandTotal.toFixed(2)) : current.khrTotal;
          body.querySelector('#checkout-cash').value = received;
          store.setCashReceived(received);
          updateSummary();
        };
        body.querySelector('#checkout-method').onchange = event => { method = event.target.value; };
        body.querySelector('#checkout-currency').onchange = event => {
          currency = event.target.value;
          const current = store.getCartTotals();
          received = currency === 'USD' ? Number(current.grandTotal.toFixed(2)) : current.khrTotal;
          body.querySelector('#checkout-cash').value = received;
          updateSummary();
        };
        footer.querySelector('#pay-cancel').onclick = closeDrawer;
        footer.querySelector('#pay-confirm').onclick = () => {
          const current = store.getCartTotals();
          const required = currency === 'USD' ? current.grandTotal : current.khrTotal;
          if (method === 'Cash' && received < required - 0.01) {
            const err = body.querySelector('#pay-err');
            err.textContent = 'ប្រាក់ទទួលមិនគ្រប់ចំនួនត្រូវបង់ទេ!';
            err.style.display = 'block';
            return;
          }
          const res = store.completeCheckout({ paymentMethod: method, tenderCurrency: currency, cashReceived: received });
          if (res.ok) {
            closeDrawer();
            showToast(`វិក្កយបត្រ ${res.sale.id} ទូទាត់រួចរាល់!`);
          } else {
            const err = body.querySelector('#pay-err');
            err.textContent = res.error || 'មិនអាចទូទាត់បានទេ';
            err.style.display = 'block';
          }
        };
      }
    });
  };

  renderPay();
}

export function openFxExchangeDrawer() {
  const rates = store.state.fxRates;
  let pair = 'USD_TO_KHR';
  let giveAmount = 100;
  let note = '';

  const computeFx = () => {
    if (pair === 'USD_TO_KHR') return { rate: rates.USD_TO_KHR_BUY, giveC: 'USD', recC: 'KHR', rec: Math.round(giveAmount * rates.USD_TO_KHR_BUY) };
    if (pair === 'KHR_TO_USD') return { rate: rates.USD_TO_KHR_SELL, giveC: 'KHR', recC: 'USD', rec: Number((giveAmount / rates.USD_TO_KHR_SELL).toFixed(2)) };
    return { rate: rates.THB_TO_KHR_BUY, giveC: 'THB', recC: 'KHR', rec: Math.round(giveAmount * rates.THB_TO_KHR_BUY) };
  };

  const renderFx = () => {
    const fx = computeFx();
    openDrawer({
      title: 'សេវាប្តូរប្រាក់ (Currency Exchange)',
      bodyHtml: `
        <div class="card" style="display:flex;justify-content:space-between;font-size:12.5px;font-weight:700;">
          <span>USD ⇄ KHR</span>
          <span style="color:var(--color-primary);">ទិញ: ${rates.USD_TO_KHR_BUY} ៛ · លក់: ${rates.USD_TO_KHR_SELL} ៛</span>
        </div>
        <div class="form-group">
          <label class="form-label">ទិសដៅប្តូរប្រាក់</label>
          <div style="display:grid;grid-template-columns:repeat(3,1fr);gap:8px;">
            <button type="button" class="btn ${pair === 'USD_TO_KHR' ? 'btn-primary' : 'btn-outline'}" data-pair="USD_TO_KHR">USD → KHR</button>
            <button type="button" class="btn ${pair === 'KHR_TO_USD' ? 'btn-primary' : 'btn-outline'}" data-pair="KHR_TO_USD">KHR → USD</button>
            <button type="button" class="btn ${pair === 'THB_TO_KHR' ? 'btn-primary' : 'btn-outline'}" data-pair="THB_TO_KHR">THB → KHR</button>
          </div>
        </div>
        <div class="form-group">
          <label class="form-label">ប្រាក់ភ្ញៀវប្រគល់ (${fx.giveC})</label>
          <input id="fx-give-input" class="form-input tabular" type="number" value="${giveAmount}" />
        </div>
        <div style="background:var(--color-primary-soft);border:1px solid var(--color-primary-border);padding:14px;border-radius:var(--radius-sm);">
          <div style="font-size:12px;font-weight:700;color:var(--color-primary);">ប្រាក់ត្រូវប្រគល់ជូនភ្ញៀវ (${fx.recC})</div>
          <div id="fx-receive-val" class="tabular" style="font-size:24px;font-weight:800;color:var(--color-primary);margin-top:4px;">
            ${fx.recC === 'USD' ? '$' + fx.rec.toFixed(2) : fx.rec.toLocaleString() + ' ៛'}
          </div>
        </div>
        <div class="form-group">
          <label class="form-label">កំណត់សម្គាល់ (Optional)</label>
          <input id="fx-note-input" class="form-input" value="${note}" placeholder="ឧ. ក្រដាស $100 ថ្មី" />
        </div>
        <div id="fx-error" class="form-error" style="display:none;"></div>
      `,
      footerHtml: `<button class="btn btn-outline" id="fx-cancel">បោះបង់</button><button class="btn btn-primary" id="fx-submit">បញ្ជាក់ការប្តូរប្រាក់</button>`,
      onMount: (body, footer) => {
        body.querySelectorAll('[data-pair]').forEach(b => {
          b.onclick = () => {
            pair = b.dataset.pair;
            giveAmount = pair === 'KHR_TO_USD' ? 412000 : pair === 'THB_TO_KHR' ? 1000 : 100;
            renderFx();
          };
        });
        body.querySelector('#fx-give-input').oninput = (e) => {
          giveAmount = parseFloat(e.target.value) || 0;
          const u = computeFx();
          body.querySelector('#fx-receive-val').textContent = u.recC === 'USD' ? '$' + u.rec.toFixed(2) : u.rec.toLocaleString() + ' ៛';
        };
        body.querySelector('#fx-note-input').oninput = (e) => { note = e.target.value; };
        footer.querySelector('#fx-cancel').onclick = closeDrawer;
        footer.querySelector('#fx-submit').onclick = () => {
          const u = computeFx();
          const res = store.recordFxExchange({ pair: pair.replace('_TO_', ' → '), giveAmount, receiveAmount: u.rec, giveCurrency: u.giveC, receiveCurrency: u.recC, rate: u.rate, note });
          if (!res.ok) {
            const err = body.querySelector('#fx-error');
            err.textContent = res.error;
            err.style.display = 'block';
            return;
          }
          closeDrawer();
          showToast(`ប្តូរប្រាក់ ${res.record.id} ជោគជ័យ!`);
        };
      }
    });
  };
  renderFx();
}
