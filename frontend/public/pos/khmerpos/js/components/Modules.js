import { bindPosLanguageSelect } from '../i18n.js';
import { store } from '../store.js';
import { openDrawer, closeDrawer, openConfirmModal, showToast } from './Drawer.js';
import { openFxExchangeDrawer } from './PosTerminal.js';
import {
  getShopLogoKey,
  getCategoryImageKey,
  getProductImageKey,
  loadDemoMediaUrl,
  saveDemoMedia,
  deleteDemoMedia
} from '../demo-media.js';

export function renderDashboard(container) {
  const paidSales = store.state.sales.filter(s => s.status === 'Paid');
  const revenue = paidSales.reduce((sum, s) => sum + s.total, 0);
  const lowStockCount = store.state.products.filter(p => p.stock <= p.minStock).length;

  container.innerHTML = `
    <div class="module-page">
      <div class="page-header">
        <h1 class="page-title">Dashboard</h1>
        <button class="btn btn-fx" id="dash-fx-btn">ប្តូរប្រាក់ (FX)</button>
      </div>

      <div class="kpi-grid">
        <div class="kpi-card"><div class="kpi-label">Today's Revenue</div><div class="kpi-value tabular">$${escapeHtml(revenue.toFixed(2))}</div></div>
        <div class="kpi-card"><div class="kpi-label">Total Orders</div><div class="kpi-value tabular">${escapeHtml(paidSales.length)}</div></div>
        <div class="kpi-card"><div class="kpi-label">FX Transactions</div><div class="kpi-value tabular">${escapeHtml(store.state.fxHistory.length)}</div></div>
        <div class="kpi-card"><div class="kpi-label">Low Stock Alerts</div><div class="kpi-value tabular" style="color:var(--color-warning);">${escapeHtml(lowStockCount)}</div></div>
      </div>

      <div style="display:grid;grid-template-columns:repeat(auto-fit,minmax(320px,1fr));gap:16px;">
        <div class="card">
          <h3 style="margin-bottom:12px;">Best-Selling Products</h3>
          ${store.state.products.slice(0, 4).map(p => `
            <div style="display:flex;justify-content:space-between;padding:8px 0;border-bottom:1px solid var(--color-border);">
              <span>${escapeHtml(p.nameKh)}</span>
              <strong class="tabular">$${escapeHtml(p.price.toFixed(2))}</strong>
            </div>
          `).join('')}
        </div>

        <div class="card">
          <h3 style="margin-bottom:12px;">Recent Transactions</h3>
          ${store.state.sales.slice(0, 5).map(s => `
            <div style="display:flex;justify-content:space-between;padding:8px 0;border-bottom:1px solid var(--color-border);">
              <div><strong>${escapeHtml(s.id)}</strong> <span style="font-size:12px;color:var(--color-text-muted);">· ${escapeHtml(s.customerName)}</span></div>
              <strong class="tabular">$${escapeHtml(s.total.toFixed(2))}</strong>
            </div>
          `).join('')}
        </div>
      </div>
    </div>
  `;
  container.querySelector('#dash-fx-btn').onclick = openFxExchangeDrawer;
}

export function renderCurrencyExchange(container) {
  const { fxRates, fxHistory } = store.state;
  container.innerHTML = `
    <div class="module-page">
      <div class="page-header">
        <h1 class="page-title">សេវាប្តូរប្រាក់ (FX)</h1>
        <div style="display:flex;gap:8px;">
          <button class="btn btn-outline" id="btn-edit-rates">Update Rates</button>
          <button class="btn btn-fx" id="btn-new-fx">+ New Exchange</button>
        </div>
      </div>

      <div class="kpi-grid">
        <div class="kpi-card"><div class="kpi-label">USD → KHR (Buy)</div><div class="kpi-value tabular">៛${escapeHtml(fxRates.USD_TO_KHR_BUY.toLocaleString())}</div></div>
        <div class="kpi-card"><div class="kpi-label">KHR → USD (Sell)</div><div class="kpi-value tabular">៛${escapeHtml(fxRates.USD_TO_KHR_SELL.toLocaleString())}</div></div>
        <div class="kpi-card"><div class="kpi-label">THB → KHR (Buy)</div><div class="kpi-value tabular">៛${escapeHtml(fxRates.THB_TO_KHR_BUY)}</div></div>
      </div>

      <div class="card table-wrap">
        <table class="data-table">
          <thead><tr><th>ID</th><th>Date</th><th>Pair</th><th>Customer Gives</th><th>Customer Receives</th><th>Rate</th><th>Note</th></tr></thead>
          <tbody>
            ${fxHistory.map(fx => `
              <tr>
                <td><strong>${escapeHtml(fx.id)}</strong></td>
                <td>${escapeHtml(fx.date)}</td>
                <td><span class="badge badge-info">${escapeHtml(fx.pair)}</span></td>
                <td class="tabular">${escapeHtml(fx.giveAmount.toLocaleString())} ${escapeHtml(fx.giveCurrency)}</td>
                <td class="tabular"><strong>${escapeHtml(fx.receiveAmount.toLocaleString())} ${escapeHtml(fx.receiveCurrency)}</strong></td>
                <td class="tabular">${escapeHtml(fx.rate)}</td>
                <td>${escapeHtml(fx.note)}</td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    </div>
  `;
  container.querySelector('#btn-new-fx').onclick = openFxExchangeDrawer;
  container.querySelector('#btn-edit-rates').onclick = () => {
    openDrawer({
      title: 'Update FX Exchange Rates',
      bodyHtml: `
        <div class="form-group"><label class="form-label">USD Buy (KHR)</label><input id="r-buy" class="form-input" type="number" value="${escapeHtml(fxRates.USD_TO_KHR_BUY)}" /></div>
        <div class="form-group"><label class="form-label">USD Sell (KHR)</label><input id="r-sell" class="form-input" type="number" value="${escapeHtml(fxRates.USD_TO_KHR_SELL)}" /></div>
        <div class="form-group"><label class="form-label">THB Buy (KHR)</label><input id="r-thb" class="form-input" type="number" value="${escapeHtml(fxRates.THB_TO_KHR_BUY)}" /></div>
        <div id="r-error" class="form-error" style="display:none;"></div>
      `,
      footerHtml: `<button class="btn btn-outline" id="r-cancel">Cancel</button><button class="btn btn-fx" id="r-save">Save Rates</button>`,
      onMount: (body, footer) => {
        footer.querySelector('#r-cancel').onclick = closeDrawer;
        footer.querySelector('#r-save').onclick = () => {
          const nextRates = {
            USD_TO_KHR_BUY: Number(body.querySelector('#r-buy').value),
            USD_TO_KHR_SELL: Number(body.querySelector('#r-sell').value),
            THB_TO_KHR_BUY: Number(body.querySelector('#r-thb').value)
          };
          if (Object.values(nextRates).some(value => !Number.isFinite(value) || value <= 0)) {
            showFieldError(body, '#r-error', 'សូមបញ្ចូលអត្រាប្តូរប្រាក់ជាលេខធំជាងសូន្យទាំងអស់។');
            return;
          }
          store.updateFxRates(nextRates);
          closeDrawer();
          showToast('អត្រាប្តូរប្រាក់បានរក្សាទុក');
        };
      }
    });
  };
}

export function renderSalesHistory(container) {
  container.innerHTML = `
    <div class="module-page">
      <div class="page-header"><h1 class="page-title">Sales History</h1></div>
      <div class="card table-wrap">
        <table class="data-table">
          <thead><tr><th>Order</th><th>Date</th><th>Customer</th><th>Method</th><th>Total</th><th>Status</th><th>Action</th></tr></thead>
          <tbody>
            ${store.state.sales.map(s => `
              <tr>
                <td><strong>${escapeHtml(s.id)}</strong></td>
                <td>${escapeHtml(s.date)}</td>
                <td>${escapeHtml(s.customerName)}</td>
                <td>${escapeHtml(s.paymentMethod)}</td>
                <td class="tabular"><strong>$${escapeHtml(s.total.toFixed(2))}</strong></td>
                <td><span class="badge ${s.status === 'Paid' ? 'badge-success' : 'badge-danger'}">${escapeHtml(s.status)}</span></td>
                <td><button class="btn btn-outline btn-sm" data-view-sale="${escapeHtml(s.id)}">Receipt</button></td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    </div>
  `;
  container.querySelectorAll('[data-view-sale]').forEach(btn => {
    btn.onclick = () => {
      const s = store.state.sales.find(x => x.id === btn.dataset.viewSale);
      openDrawer({
        title: `Receipt · ${s.id}`,
        bodyHtml: `
          <div style="text-align:center;border-bottom:1px dashed var(--color-border-strong);padding-bottom:12px;">
            <strong>${escapeHtml(store.state.settings.storeName)}</strong>
            <div style="font-size:12px;color:var(--color-text-muted);">${escapeHtml(store.state.settings.address)}</div>
            <div style="font-size:12px;margin-top:4px;">${escapeHtml(s.date)} · ${escapeHtml(s.customerName)}</div>
          </div>
          ${s.items.map(i => `<div style="display:flex;justify-content:space-between;font-size:13px;"><span>${escapeHtml(i.name)} × ${escapeHtml(i.qty)}</span><span class="tabular">$${escapeHtml((i.price * i.qty).toFixed(2))}</span></div>`).join('')}
          <div style="border-top:1px dashed var(--color-border-strong);padding-top:10px;display:flex;justify-content:space-between;font-weight:800;">
            <span>Total (${escapeHtml(s.paymentMethod)})</span><span class="tabular">$${escapeHtml(s.total.toFixed(2))}</span>
          </div>
        `,
        footerHtml: s.status === 'Paid'
          ? `<button class="btn btn-danger" id="void-sale-btn">Void Order</button><button class="btn btn-primary" onclick="window.print()">Print</button>`
          : `<button class="btn btn-outline" id="close-sale-btn">Close</button>`,
        onMount: (_, footer) => {
          const voidBtn = footer.querySelector('#void-sale-btn');
          if (voidBtn) {
            voidBtn.onclick = () => {
              openConfirmModal({
                title: `Cancel Order ${s.id}?`,
                message: 'This action marks the order as Cancelled.',
                confirmLabel: 'Cancel Order',
                onConfirm: () => { store.cancelSale(s.id); closeDrawer(); showToast(`Order ${s.id} cancelled`); }
              });
            };
          }
          const closeBtn = footer.querySelector('#close-sale-btn');
          if (closeBtn) closeBtn.onclick = closeDrawer;
        }
      });
    };
  });
}

export function renderProducts(container) {
  container.innerHTML = `
    <div class="module-page">
      <div class="page-header">
        <h1 class="page-title">Products</h1>
        <button class="btn btn-primary" id="btn-add-product">+ Add Product</button>
      </div>
      <div class="card table-wrap">
        <table class="data-table">
          <thead><tr><th>SKU</th><th>Product</th><th>Price</th><th>Stock</th><th>Action</th></tr></thead>
          <tbody>
            ${store.state.products.map(p => `
              <tr>
                <td class="tabular">${escapeHtml(p.sku)}</td>
                <td><span class="product-table-thumb">${productThumbMarkup(p)}</span><strong>${escapeHtml(p.nameKh)}</strong></td>
                <td class="tabular">$${escapeHtml(p.price.toFixed(2))}</td>
                <td><span class="badge ${p.stock <= p.minStock ? 'badge-warning' : 'badge-success'}">${escapeHtml(p.stock)}</span></td>
                <td>
                  <button class="btn btn-outline btn-sm" data-edit-prod="${escapeHtml(p.id)}">Edit</button>
                  <button class="btn btn-ghost-danger btn-sm" data-del-prod="${escapeHtml(p.id)}">Delete</button>
                </td>
              </tr>
            `).join('')}
          </tbody>
        </table>
      </div>
    </div>
  `;

  const openProdDrawer = (prod = null) => {
    openDrawer({
      title: prod ? `Edit ${prod.nameKh}` : 'Add New Product',
      bodyHtml: `
        <div class="form-group"><label class="form-label">Product Image</label>
          <div class="product-image-editor">
            <div id="p-image-preview" class="product-image-preview">${safeImageSrc(prod?.imageDataUrl || prod?.imageUrl) ? `<img src="${safeImageSrc(prod?.imageDataUrl || prod?.imageUrl)}" alt="">` : '<span>រូបទំនិញ</span>'}</div>
            <div class="product-image-actions">
              <label class="btn btn-outline btn-sm" for="p-image-file">Choose Image</label>
              <button type="button" class="btn btn-ghost-danger btn-sm" id="p-image-remove" ${prod?.imageKey || prod?.imageDataUrl || prod?.imageUrl ? '' : 'disabled'}>Remove</button>
              <input id="p-image-file" type="file" accept="image/jpeg,image/png,image/webp" hidden>
              <small>JPG, PNG, WEBP · Max 8MB · Demo browser storage</small>
            </div>
          </div>
        </div>
        <div class="form-group"><label class="form-label">Name *</label><input id="p-name" class="form-input" value="${prod ? escapeHtml(prod.nameKh) : ''}" /></div>
        <div class="form-group"><label class="form-label">SKU</label><input id="p-sku" class="form-input" value="${prod ? escapeHtml(prod.sku) : 'CF-' + Math.floor(100 + Math.random() * 899)}" /></div>
        <div class="form-group"><label class="form-label">Category</label>
          <select id="p-cat" class="form-select">
            ${store.state.categories.filter(c => c.id !== 'cat-all').map(c => `<option value="${escapeHtml(c.id)}" ${prod && prod.categoryId === c.id ? 'selected' : ''}>${escapeHtml(c.name)}</option>`).join('')}
          </select>
        </div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;">
          <div class="form-group"><label class="form-label">Price ($) *</label><input id="p-price" class="form-input" type="number" step="0.01" value="${escapeHtml(prod ? prod.price : 3.50)}" /></div>
          <div class="form-group"><label class="form-label">Stock</label><input id="p-stock" class="form-input" type="number" value="${escapeHtml(prod ? prod.stock : 25)}" /></div>
        </div>
        <div id="p-err" class="form-error" style="display:none;"></div>
      `,
      footerHtml: `<button class="btn btn-outline" id="p-cancel">Cancel</button><button class="btn btn-primary" id="p-save">Save Product</button>`,
      onMount: (body, footer) => {
        let imageFile = null;
        let imageUrl = safeImageSrc(prod?.imageDataUrl || prod?.imageUrl);
        let previewObjectUrl = '';
        let removeImageRequested = false;
        const imageKey = prod?.imageKey || '';
        const imageInput = body.querySelector('#p-image-file');
        const imagePreview = body.querySelector('#p-image-preview');
        const removeImage = body.querySelector('#p-image-remove');
        const error = body.querySelector('#p-err');
        const renderImagePreview = () => {
          imagePreview.innerHTML = imageUrl ? `<img src="${escapeHtml(imageUrl)}" alt="">` : '<span>រូបទំនិញ</span>';
          removeImage.disabled = !(imageUrl || imageFile || imageKey);
        };

        if (imageKey) {
          loadDemoMediaUrl(imageKey).then((url) => {
            if (url && !imageFile && !removeImageRequested && imagePreview.isConnected) {
              imageUrl = url;
              renderImagePreview();
            }
          }).catch(() => {});
        }

        imageInput.onchange = () => {
          const file = imageInput.files?.[0];
          if (!file) return;
          error.style.display = 'none';
          if (!/^image\/(jpeg|png|webp)$/i.test(file.type)) {
            showFieldError(body, '#p-err', 'សូមប្រើរូបភាព JPG, PNG ឬ WEBP');
            imageInput.value = '';
            return;
          }
          if (file.size > 8 * 1024 * 1024) {
            showFieldError(body, '#p-err', 'រូបភាពមួយមិនត្រូវលើស 8MB');
            imageInput.value = '';
            return;
          }
          if (previewObjectUrl) URL.revokeObjectURL(previewObjectUrl);
          imageFile = file;
          removeImageRequested = false;
          previewObjectUrl = URL.createObjectURL(file);
          imageUrl = previewObjectUrl;
          renderImagePreview();
          imageInput.value = '';
        };

        removeImage.onclick = () => {
          if (previewObjectUrl) URL.revokeObjectURL(previewObjectUrl);
          previewObjectUrl = '';
          imageFile = null;
          imageUrl = '';
          removeImageRequested = true;
          imageInput.value = '';
          renderImagePreview();
        };

        footer.querySelector('#p-cancel').onclick = () => {
          if (previewObjectUrl) URL.revokeObjectURL(previewObjectUrl);
          closeDrawer();
        };

        footer.querySelector('#p-save').onclick = async () => {
          const name = body.querySelector('#p-name').value.trim();
          const price = Number(body.querySelector('#p-price').value);
          const stockValue = Number(body.querySelector('#p-stock').value);
          if (!name || !Number.isFinite(price) || price <= 0 || !Number.isInteger(stockValue) || stockValue < 0) {
            showFieldError(body, '#p-err', 'សូមបញ្ចូលឈ្មោះ តម្លៃធំជាងសូន្យ និងចំនួនស្តុកត្រឹមត្រូវ។');
            return;
          }

          const productId = prod?.id || 'p-' + Date.now();
          const productImageKey = getProductImageKey(productId);
          try {
            if (imageFile) await saveDemoMedia(productImageKey, imageFile);
            if (removeImageRequested && imageKey) await deleteDemoMedia(imageKey);

            const result = store.saveProduct({
              id: productId,
              nameKh: name,
              nameEn: name,
              sku: body.querySelector('#p-sku').value.trim(),
              categoryId: body.querySelector('#p-cat').value,
              price,
              stock: stockValue,
              minStock: 8,
              imageKey: removeImageRequested ? '' : imageFile ? productImageKey : imageKey,
              imageDataUrl: imageFile || removeImageRequested ? '' : prod?.imageDataUrl || '',
              imageUrl: imageFile || removeImageRequested ? '' : prod?.imageUrl || ''
            });
            if (!result.ok) {
              showFieldError(body, '#p-err', result.error);
              if (imageFile && !prod?.imageKey) await deleteDemoMedia(productImageKey).catch(() => {});
              return;
            }
            if (previewObjectUrl) URL.revokeObjectURL(previewObjectUrl);
            closeDrawer();
            showToast('បានរក្សាទុកទំនិញ');
          } catch (mediaError) {
            if (imageFile && !prod?.imageKey) await deleteDemoMedia(productImageKey).catch(() => {});
            showDemoMediaError(mediaError);
          }
        };
      }
    });
  };

  hydrateProductImages(container, store.state.products);
  container.querySelector('#btn-add-product').onclick = () => openProdDrawer();
  container.querySelectorAll('[data-edit-prod]').forEach(b => {
    b.onclick = () => openProdDrawer(store.state.products.find(p => p.id === b.dataset.editProd));
  });
  container.querySelectorAll('[data-del-prod]').forEach(b => {
    b.onclick = () => openConfirmModal({
      title: 'Delete Product?',
      message: 'This product will be removed from your catalog.',
      confirmLabel: 'Delete',
      onConfirm: async () => {
        const product = store.state.products.find(item => item.id === b.dataset.delProd);
        if (product?.imageKey) {
          try { await deleteDemoMedia(product.imageKey); } catch {}
        }
        store.deleteProduct(b.dataset.delProd);
        showToast('បានលុបទំនិញ');
      }
    });
  });
}

function openCategoryDrawer(category = null) {
  // Image changes are staged here and only saved when the owner presses Save.
  let stagedFile = null;
  let removeImage = false;
  let previewUrl = '';
  const releasePreview = () => { if (previewUrl) URL.revokeObjectURL(previewUrl); previewUrl = ''; };

  openDrawer({
    title: category ? 'Edit Category' : 'Add Category',
    bodyHtml: `
      <div class="form-group">
        <label class="form-label">រូបភាព</label>
        <div class="demo-category-drawer-image">
          <div class="demo-category-image-preview demo-category-drawer-preview">
            <img id="c-image-preview" alt="" hidden>
            <span id="c-image-placeholder" role="img" aria-label="មិនទាន់មានរូបភាព">▧</span>
          </div>
          <div class="demo-settings-logo-actions">
            <label class="btn btn-outline btn-sm"><span>ប្តូររូប</span>
              <input id="c-image-file" type="file" accept="image/jpeg,image/png,image/webp" hidden>
            </label>
            <button class="btn btn-ghost-danger btn-sm" type="button" id="c-image-remove"><span>ដករូប</span></button>
          </div>
        </div>
        <small class="demo-settings-hint">រូប JPG, PNG ឬ WEBP មួយមិនលើស 8MB · សរុបមិនលើស 10 រូប / 20MB · រក្សាទុកក្នុងកម្មវិធីរុករកនេះ</small>
      </div>
      <div class="form-group">
        <label class="form-label">Category Name *</label>
        <input id="c-name" class="form-input" placeholder="e.g. Smoothies" value="${category ? escapeHtml(category.name) : ''}" />
      </div>
      <div id="c-error" class="form-error" style="display:none;"></div>
    `,
    footerHtml: `<button class="btn btn-outline" id="c-cancel">Cancel</button><button class="btn btn-primary" id="c-save">Save</button>`,
    onMount: (body, footer) => {
      const preview = body.querySelector('#c-image-preview');
      const placeholder = body.querySelector('#c-image-placeholder');
      const removeButton = body.querySelector('#c-image-remove');
      const showImage = (url) => {
        preview.hidden = !url;
        placeholder.hidden = Boolean(url);
        if (url) preview.src = url; else preview.removeAttribute('src');
        removeButton.disabled = !url;
      };
      showImage('');
      if (category?.imageKey) {
        loadDemoMediaUrl(category.imageKey).then((url) => {
          if (url && !stagedFile && !removeImage) showImage(url);
        }).catch(() => {});
      }

      body.querySelector('#c-image-file').onchange = (event) => {
        const input = event.currentTarget;
        const file = input.files && input.files[0];
        input.value = '';
        if (!file) return;
        releasePreview();
        stagedFile = file;
        removeImage = false;
        previewUrl = URL.createObjectURL(file);
        showImage(previewUrl);
      };
      removeButton.onclick = () => {
        releasePreview();
        stagedFile = null;
        removeImage = true;
        showImage('');
      };

      footer.querySelector('#c-cancel').onclick = () => { releasePreview(); closeDrawer(); };
      footer.querySelector('#c-save').onclick = async () => {
        const result = store.saveCategory({
          id: category?.id,
          name: body.querySelector('#c-name').value.trim()
        });
        if (!result.ok) {
          const error = body.querySelector('#c-error');
          error.textContent = result.error;
          error.style.display = 'block';
          return;
        }
        const categoryId = result.id;
        try {
          if (stagedFile) {
            const key = getCategoryImageKey(categoryId);
            await saveDemoMedia(key, stagedFile);
            store.updateCategoryImage(categoryId, key);
          } else if (removeImage && category?.imageKey) {
            try { await deleteDemoMedia(category.imageKey); } catch {}
            store.updateCategoryImage(categoryId, '');
          }
        } catch (error) {
          // The name is already saved; keep the drawer open so the owner can pick another image.
          showDemoMediaError(error);
          return;
        }
        releasePreview();
        closeDrawer();
        showToast(category ? 'ប្រភេទទំនិញបានកែប្រែ' : 'បានបន្ថែមប្រភេទទំនិញ');
      };
    }
  });
}

export function renderCategories(container) {
  const categories = store.state.categories.filter(category => category.id !== 'cat-all');
  container.innerHTML = `
    <div class="module-page">
      <div class="page-header">
        <h1 class="page-title">Categories</h1>
        <button class="btn btn-primary" id="btn-add-cat">+ Add Category</button>
      </div>
      <div class="kpi-grid">
        ${categories.map(category => `
          <div class="kpi-card">
            <strong>${escapeHtml(category.name)}</strong>
            <div style="font-size:12px;color:var(--color-text-muted);margin-top:4px;">${escapeHtml(category.subcategories.join(', ') || 'General')}</div>
            <button class="btn btn-outline btn-sm" type="button" data-edit-category="${escapeHtml(category.id)}" style="margin-top:10px;">Edit</button>
          </div>
        `).join('')}
      </div>
    </div>
  `;

  container.querySelector('#btn-add-cat').onclick = () => openCategoryDrawer();
  container.querySelectorAll('[data-edit-category]').forEach(button => {
    button.onclick = () => {
      const category = store.state.categories.find(item => item.id === button.dataset.editCategory);
      if (category) openCategoryDrawer(category);
    };
  });
}

export function renderCustomers(container) {
  container.innerHTML = `
    <div class="module-page">
      <div class="page-header"><h1 class="page-title">Customers</h1><button class="btn btn-primary" id="btn-add-cust">+ Add Customer</button></div>
      <div class="card table-wrap">
        <table class="data-table">
          <thead><tr><th>Name</th><th>Phone</th><th>Points</th><th>Total Spent</th></tr></thead>
          <tbody>
            ${store.state.customers.map(c => `<tr><td><strong>${escapeHtml(c.name)}</strong></td><td>${escapeHtml(c.phone)}</td><td class="tabular">${escapeHtml(c.points)}</td><td class="tabular">$${escapeHtml(c.totalSpent.toFixed(2))}</td></tr>`).join('')}
          </tbody>
        </table>
      </div>
    </div>
  `;
  container.querySelector('#btn-add-cust').onclick = () => {
    openDrawer({
      title: 'Add Customer',
      bodyHtml: `
        <div class="form-group"><label class="form-label">Customer Name *</label><input id="cu-name" class="form-input" /></div>
        <div class="form-group"><label class="form-label">Phone</label><input id="cu-phone" class="form-input" /></div>
        <div id="cu-error" class="form-error" style="display:none;"></div>
      `,
      footerHtml: `<button class="btn btn-outline" id="cu-cancel">Cancel</button><button class="btn btn-primary" id="cu-save">Save</button>`,
      onMount: (body, footer) => {
        footer.querySelector('#cu-cancel').onclick = closeDrawer;
        footer.querySelector('#cu-save').onclick = () => {
          const res = store.saveCustomer({ name: body.querySelector('#cu-name').value.trim(), phone: body.querySelector('#cu-phone').value.trim() });
          if (!res.ok) {
            showFieldError(body, '#cu-error', res.error);
            return;
          }
          closeDrawer();
          showToast('បានរក្សាទុកអតិថិជន');
        };
      }
    });
  };
}

export function renderSuppliers(container) {
  container.innerHTML = `
    <div class="module-page">
      <div class="page-header"><h1 class="page-title">Suppliers</h1><button class="btn btn-primary" id="btn-add-sup">+ Add Supplier</button></div>
      <div class="card table-wrap">
        <table class="data-table">
          <thead><tr><th>Supplier</th><th>Contact</th><th>Phone</th><th>Category</th></tr></thead>
          <tbody>
            ${store.state.suppliers.map(s => `<tr><td><strong>${escapeHtml(s.name)}</strong></td><td>${escapeHtml(s.contact)}</td><td>${escapeHtml(s.phone)}</td><td>${escapeHtml(s.category)}</td></tr>`).join('')}
          </tbody>
        </table>
      </div>
    </div>
  `;
  container.querySelector('#btn-add-sup').onclick = () => {
    openDrawer({
      title: 'Add Supplier',
      bodyHtml: `
        <div class="form-group"><label class="form-label">Supplier Name *</label><input id="su-name" class="form-input" /></div>
        <div class="form-group"><label class="form-label">Contact Person</label><input id="su-contact" class="form-input" /></div>
        <div class="form-group"><label class="form-label">Phone</label><input id="su-phone" class="form-input" /></div>
        <div id="su-error" class="form-error" style="display:none;"></div>
      `,
      footerHtml: `<button class="btn btn-outline" id="su-cancel">Cancel</button><button class="btn btn-primary" id="su-save">Save</button>`,
      onMount: (body, footer) => {
        footer.querySelector('#su-cancel').onclick = closeDrawer;
        footer.querySelector('#su-save').onclick = () => {
          const res = store.saveSupplier({ name: body.querySelector('#su-name').value.trim(), contact: body.querySelector('#su-contact').value.trim(), phone: body.querySelector('#su-phone').value.trim(), category: 'General' });
          if (!res.ok) {
            showFieldError(body, '#su-error', res.error);
            return;
          }
          closeDrawer();
          showToast('បានរក្សាទុកអ្នកផ្គត់ផ្គង់');
        };
      }
    });
  };
}

export function renderInventory(container) {
  container.innerHTML = `
    <div class="module-page">
      <div class="page-header">
        <h1 class="page-title">Inventory &amp; Stock</h1>
        <button class="btn btn-primary" id="btn-stock-adj">Stock In / Out / Adjust</button>
      </div>
      <div class="card table-wrap">
        <table class="data-table">
          <thead><tr><th>Date</th><th>Product</th><th>Type</th><th>Qty</th><th>Warehouse</th></tr></thead>
          <tbody>
            ${store.state.stockHistory.map(h => `<tr><td>${escapeHtml(h.date)}</td><td><strong>${escapeHtml(h.product)}</strong></td><td><span class="badge badge-info">${escapeHtml(h.type)}</span></td><td class="tabular">${escapeHtml(h.qty)}</td><td>${escapeHtml(h.warehouse)}</td></tr>`).join('')}
          </tbody>
        </table>
      </div>
    </div>
  `;
  container.querySelector('#btn-stock-adj').onclick = () => {
    openDrawer({
      title: 'Stock Operation',
      bodyHtml: `
        <div class="form-group"><label class="form-label">Product</label>
          <select id="st-prod" class="form-select">${store.state.products.map(p => `<option value="${escapeHtml(p.id)}">${escapeHtml(p.nameKh)} (Cur: ${escapeHtml(p.stock)})</option>`).join('')}</select>
        </div>
        <div class="form-group"><label class="form-label">Operation</label>
          <select id="st-type" class="form-select"><option>Stock In</option><option>Stock Out</option><option>Adjustment</option></select>
        </div>
        <div class="form-group"><label class="form-label">Quantity</label><input id="st-qty" class="form-input" type="number" min="1" step="1" value="10" /></div>
        <div id="st-error" class="form-error" style="display:none;"></div>
      `,
      footerHtml: `<button class="btn btn-outline" id="st-cancel">Cancel</button><button class="btn btn-primary" id="st-save">Apply</button>`,
      onMount: (body, footer) => {
        footer.querySelector('#st-cancel').onclick = closeDrawer;
        footer.querySelector('#st-save').onclick = () => {
          const res = store.adjustStock({
            productId: body.querySelector('#st-prod').value,
            type: body.querySelector('#st-type').value,
            qty: body.querySelector('#st-qty').value
          });
          if (!res.ok) {
            showFieldError(body, '#st-error', res.error);
            return;
          }
          closeDrawer();
          showToast('ស្តុកបានកែប្រែ');
        };
      }
    });
  };
}

export function renderExpenses(container) {
  const totalExp = store.state.expenses.reduce((s, e) => s + e.amount, 0);
  container.innerHTML = `
    <div class="module-page">
      <div class="page-header"><h1 class="page-title">Expenses ($${escapeHtml(totalExp.toFixed(2))})</h1><button class="btn btn-primary" id="btn-add-exp">+ Add Expense</button></div>
      <div class="card table-wrap">
        <table class="data-table">
          <thead><tr><th>ID</th><th>Date</th><th>Category</th><th>Description</th><th>Amount</th></tr></thead>
          <tbody>
            ${store.state.expenses.map(e => `<tr><td><strong>${escapeHtml(e.id)}</strong></td><td>${escapeHtml(e.date)}</td><td>${escapeHtml(e.category)}</td><td>${escapeHtml(e.title)}</td><td class="tabular">$${escapeHtml(e.amount.toFixed(2))}</td></tr>`).join('')}
          </tbody>
        </table>
      </div>
    </div>
  `;
  container.querySelector('#btn-add-exp').onclick = () => {
    openDrawer({
      title: 'Add Expense',
      bodyHtml: `
        <div class="form-group"><label class="form-label">Description *</label><input id="ex-title" class="form-input" /></div>
        <div class="form-group"><label class="form-label">Category</label><select id="ex-cat" class="form-select"><option>Ingredients</option><option>Utilities</option><option>Packaging</option><option>Rent</option></select></div>
        <div class="form-group"><label class="form-label">Amount ($) *</label><input id="ex-amt" class="form-input" type="number" min="0.01" step="0.01" /></div>
        <div id="ex-error" class="form-error" style="display:none;"></div>
      `,
      footerHtml: `<button class="btn btn-outline" id="ex-cancel">Cancel</button><button class="btn btn-primary" id="ex-save">Save</button>`,
      onMount: (body, footer) => {
        footer.querySelector('#ex-cancel').onclick = closeDrawer;
        footer.querySelector('#ex-save').onclick = () => {
          const res = store.addExpense({ title: body.querySelector('#ex-title').value.trim(), category: body.querySelector('#ex-cat').value, amount: parseFloat(body.querySelector('#ex-amt').value) });
          if (!res.ok) {
            showFieldError(body, '#ex-error', res.error);
            return;
          }
          closeDrawer();
          showToast('បានកត់ត្រាចំណាយ');
        };
      }
    });
  };
}

export function renderReports(container) {
  const salesTotal = store.state.sales.filter(s => s.status === 'Paid').reduce((sum, s) => sum + s.total, 0);
  const expTotal = store.state.expenses.reduce((sum, e) => sum + e.amount, 0);
  container.innerHTML = `
    <div class="module-page">
      <div class="page-header"><h1 class="page-title">Reports</h1></div>
      <div class="kpi-grid">
        <div class="kpi-card"><div class="kpi-label">Gross Sales</div><div class="kpi-value tabular">$${escapeHtml(salesTotal.toFixed(2))}</div></div>
        <div class="kpi-card"><div class="kpi-label">Total Expenses</div><div class="kpi-value tabular">$${escapeHtml(expTotal.toFixed(2))}</div></div>
        <div class="kpi-card"><div class="kpi-label">Net Profit</div><div class="kpi-value tabular" style="color:var(--color-success);">$${escapeHtml((salesTotal - expTotal).toFixed(2))}</div></div>
      </div>
    </div>
  `;
}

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

function productThumbMarkup(product) {
  if (product.imageKey) return `<img data-product-image="${escapeHtml(product.id)}" alt="${escapeHtml(product.nameKh)}" loading="lazy" decoding="async">`;
  const source = safeImageSrc(product.imageDataUrl || product.imageUrl);
  return source ? `<img src="${source}" alt="${escapeHtml(product.nameKh)}" loading="lazy" decoding="async">` : '—';
}

function hydrateProductImages(root, products) {
  root.querySelectorAll('[data-product-image]').forEach((image) => {
    const product = products.find(item => String(item.id) === image.dataset.productImage);
    if (!product || !product.imageKey) return;
    loadDemoMediaUrl(product.imageKey).then((url) => {
      if (url && image.isConnected) image.src = url;
      else if (image.isConnected) image.closest('.product-table-thumb')?.replaceChildren(document.createTextNode('—'));
    }).catch(() => {
      if (image.isConnected) image.closest('.product-table-thumb')?.replaceChildren(document.createTextNode('—'));
    });
  });
}

function showFieldError(body, selector, message) {
  const error = body.querySelector(selector);
  if (!error) return;
  error.textContent = message;
  error.style.display = 'block';
}

function showDemoMediaError(error) {
  const reason = error instanceof Error ? error.message : '';
  const messages = {
    'demo-media-type': 'សូមប្រើរូបភាព JPG, PNG ឬ WEBP',
    'demo-media-size': 'រូបភាពមួយមិនត្រូវលើស 8MB',
    'demo-media-limit': 'រូបភាព Demo សរុបមិនលើស 10 រូប និង 20MB',
    'demo-media-unavailable': 'មិនអាចបើកកន្លែងរក្សាទុករូបភាពបានទេ'
  };
  showToast(messages[reason] || 'មិនអាចរក្សាទុករូបភាពបានទេ');
}

function applyDemoHeaderLogo(url) {
  const image = document.getElementById('header-logo-image');
  const fallback = document.getElementById('header-logo-fallback');
  if (!image) return;
  if (url) {
    image.src = url;
    image.hidden = false;
    if (fallback) fallback.hidden = true;
  } else {
    image.src = '/api/site/logo?v=' + Date.now();
    image.hidden = false;
    if (fallback) fallback.hidden = true;
    image.onerror = () => {
      image.hidden = true;
      if (fallback) fallback.hidden = false;
    };
  }
}

export function renderSettings(container) {
  const s = store.state.settings;
  const editableCategories = store.state.categories.filter(category => category.id !== 'cat-all');
  container.innerHTML = `
    <div class="module-page">
      <div class="page-header"><h1 class="page-title">Settings</h1></div>
      <div class="card" style="max-width:600px;display:flex;flex-direction:column;gap:14px;">
        <div class="form-group">
          <label class="form-label">ភាសា</label>
          <select class="form-input" data-pos-language aria-label="ភាសា"><option value="km">ខ្មែរ</option><option value="en">English</option><option value="zh-CN">中文简体</option></select>
        </div>
        <div class="form-group">
          <label class="form-label">រូបសញ្ញាហាង</label>
          <div class="demo-settings-logo-row">
            <div class="demo-settings-logo-preview"><img id="set-logo-preview" src="/api/site/logo?v=initial" alt="រូបសញ្ញាហាង"></div>
            <div class="demo-settings-logo-actions">
              <label class="btn btn-outline btn-sm" for="set-logo-file">ប្តូររូប</label>
              <input id="set-logo-file" type="file" accept="image/jpeg,image/png,image/webp" hidden>
              <button class="btn btn-ghost-danger btn-sm" id="set-logo-remove" type="button">លុបរូប</button>
              <small>រូប JPG, PNG ឬ WEBP មួយមិនលើស 8MB · ប្រើសម្រាប់ការសាកល្បងនេះប៉ុណ្ណោះ</small>
            </div>
          </div>
        </div>
        <div class="form-group"><label class="form-label">Store Name</label><input id="set-name" class="form-input" value="${escapeHtml(s.storeName)}" /></div>
        <div class="form-group"><label class="form-label">Address</label><input id="set-addr" class="form-input" value="${escapeHtml(s.address)}" /></div>
        <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;">
          <div class="form-group"><label class="form-label">VAT Tax Rate (%)</label><input id="set-tax" class="form-input" type="number" min="0" max="30" step="0.01" value="${escapeHtml(Number(s.taxRate) || 0)}" /></div>
          <div class="form-group"><label class="form-label">POS KHR Rate ($1 = ៛)</label><input id="set-khr" class="form-input" type="number" min="1" value="${escapeHtml(Number(s.khrRate) || 4100)}" /></div>
        </div>
        <button class="btn btn-primary" id="btn-save-settings" style="align-self:flex-start;">Save Settings</button>
      </div>

      <div class="card demo-category-image-settings" style="max-width:600px;margin-top:16px;">
        <div class="page-header">
          <h3 class="page-title" style="font-size:16px;">រូបភាពប្រភេទទំនិញ</h3>
          <button class="btn btn-outline btn-sm" type="button" id="btn-settings-add-cat">+ បន្ថែមប្រភេទទំនិញ</button>
        </div>
        <p class="demo-settings-hint">ប្តូររូបភាពប្រភេទទំនិញដែលបង្ហាញនៅលើផ្ទាំង POS</p>
        <div class="demo-category-image-list">
          ${editableCategories.map(category => `
            <div class="demo-category-image-row" data-category-row="${escapeHtml(category.id)}">
              <div class="demo-category-image-preview">
                <img data-category-preview="${escapeHtml(category.id)}" alt="" hidden>
                <span data-category-placeholder="${escapeHtml(category.id)}" role="img" aria-label="មិនទាន់មានរូបភាព">▧</span>
              </div>
              <div class="demo-category-image-name">
                <strong>${escapeHtml(category.name)}</strong>
                <small>${(category.subcategories.length ? category.subcategories : ['ទូទៅ']).map(subcategory => `<span>${escapeHtml(subcategory)}</span>`).join(', ')}</small>
              </div>
              <div class="demo-category-image-actions">
                <button class="btn btn-outline btn-sm" type="button" data-category-edit="${escapeHtml(category.id)}"><span>Edit</span></button>
                <button class="btn btn-ghost-danger btn-sm" type="button" data-category-remove="${escapeHtml(category.id)}" aria-label="ដករូប" title="ដករូប" ${category.imageKey ? '' : 'disabled'}><span>ដករូប</span></button>
              </div>
            </div>
          `).join('')}
        </div>
        <small class="demo-settings-hint">រូប JPG, PNG ឬ WEBP មួយមិនលើស 8MB · សរុបមិនលើស 10 រូប / 20MB · រក្សាទុកក្នុងកម្មវិធីរុករកនេះ</small>
      </div>
    </div>
  `;

  bindPosLanguageSelect(container.querySelector('[data-pos-language]'));

  const logoPreview = container.querySelector('#set-logo-preview');
  const logoKey = s.logoKey || '';
  if (logoKey) {
    loadDemoMediaUrl(logoKey).then((url) => {
      if (logoPreview && url) logoPreview.src = url;
    }).catch(() => {});
  }
  logoPreview.onerror = () => { logoPreview.hidden = true; };
  logoPreview.onload = () => { logoPreview.hidden = false; };

  editableCategories.forEach((category) => {
    if (!category.imageKey) return;
    loadDemoMediaUrl(category.imageKey).then((url) => {
      const preview = Array.from(container.querySelectorAll('[data-category-preview]'))
        .find(item => item.dataset.categoryPreview === category.id);
      const placeholder = Array.from(container.querySelectorAll('[data-category-placeholder]'))
        .find(item => item.dataset.categoryPlaceholder === category.id);
      if (preview && url) {
        preview.src = url;
        preview.hidden = false;
        if (placeholder) placeholder.hidden = true;
      }
    }).catch(() => {});
  });

  container.querySelector('#set-logo-file').onchange = async (event) => {
    const input = event.currentTarget;
    const file = input.files && input.files[0];
    input.value = '';
    if (!file) return;
    const previousSrc = logoPreview?.src || '';
    const temporaryUrl = URL.createObjectURL(file);
    if (logoPreview) {
      logoPreview.src = temporaryUrl;
      logoPreview.hidden = false;
    }
    try {
      const key = getShopLogoKey();
      const url = await saveDemoMedia(key, file);
      if (logoPreview) {
        logoPreview.src = url;
        logoPreview.hidden = false;
      }
      URL.revokeObjectURL(temporaryUrl);
      store.updateSettings({ logoKey: key });
      applyDemoHeaderLogo(url);
      showToast('បានរក្សាទុករូបសញ្ញាហាង');
    } catch (error) {
      URL.revokeObjectURL(temporaryUrl);
      if (logoPreview && previousSrc) logoPreview.src = previousSrc;
      showDemoMediaError(error);
    }
  };

  container.querySelector('#set-logo-remove').onclick = async () => {
    const key = store.state.settings.logoKey || getShopLogoKey();
    const defaultLogoUrl = '/api/site/logo?v=' + Date.now();
    if (logoPreview) {
      logoPreview.hidden = false;
      logoPreview.onerror = () => { logoPreview.hidden = true; };
      logoPreview.src = defaultLogoUrl;
    }
    try { await deleteDemoMedia(key); } catch {}
    store.updateSettings({ logoKey: '' });
    applyDemoHeaderLogo('');
    showToast('បានដករូបសញ្ញាហាង');
  };

  container.querySelectorAll('[data-category-edit]').forEach((button) => {
    button.onclick = () => {
      const category = store.state.categories.find(item => item.id === button.dataset.categoryEdit);
      if (category) openCategoryDrawer(category);
    };
  });

  container.querySelectorAll('[data-category-remove]').forEach((button) => {
    button.onclick = async () => {
      const categoryId = button.dataset.categoryRemove;
      const category = store.state.categories.find(item => item.id === categoryId);
      if (!category) return;
      try {
        if (category.imageKey) await deleteDemoMedia(category.imageKey);
      } catch {}
      store.updateCategoryImage(categoryId, '');
      showToast('បានដករូបភាពប្រភេទទំនិញ');
    };
  });

  container.querySelector('#btn-settings-add-cat').onclick = () => openCategoryDrawer();

  container.querySelector('#btn-save-settings').onclick = () => {
    const taxRate = Number(container.querySelector('#set-tax').value);
    const khrRate = Number(container.querySelector('#set-khr').value);
    if (!Number.isFinite(taxRate) || taxRate < 0 || taxRate > 30 || !Number.isFinite(khrRate) || khrRate <= 0) {
      showToast('សូមពិនិត្យ VAT និងអត្រាប្តូរប្រាក់ KHR');
      return;
    }
    store.updateSettings({
      storeName: container.querySelector('#set-name').value.trim() || 'POS Demo',
      address: container.querySelector('#set-addr').value.trim(),
      taxRate,
      khrRate
    });
    showToast('បានរក្សាទុកការកំណត់');
  };
}
