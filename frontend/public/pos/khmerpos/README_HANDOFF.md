# BrewCraft Cafe POS & Currency Exchange — ChatGPT Integration Handoff

## 1. Project Summary
A clean, simple, Drawer-First Point of Sale (POS) frontend built with **HTML5, CSS3 (Design Tokens, zero `!important`), and Vanilla JavaScript (ES Modules)** for a Coffee Shop with integrated **Currency Exchange (FX: USD ⇄ KHR / THB)**.

## 2. Design Tokens (`styles/tokens.css`)
- **Primary Brand**: `--color-primary: #0F766E` (hover `#0D5E58`, soft `#F0FDFA`)
- **FX Exchange Accent**: `--color-fx: #047857` (soft `#ECFDF5`)
- **Surfaces**: Canvas `#F8FAFC`, Card/Drawer `#FFFFFF`, Sidebar Rail `#0F172A`
- **Typography**: `Inter`, `Kantumruy Pro`, `Noto Sans Khmer` with `tabular-nums` on prices/totals
- **Radii**: `8px` (`--radius-sm`), `12px` (`--radius-md`), `16px` (`--radius-lg`)
- **Drawer Widths**: `440px` desktop, `min(480px, 85vw)` tablet, bottom sheet (`92vh`) mobile

## 3. File Structure
- `index.html` — App shell, sidebar/rail, mobile bottom nav, drawer & modal containers
- `styles/tokens.css` — All CSS custom properties (design tokens)
- `styles/main.css` — Responsive layouts (`>=1440px`, `768px–1439px`, `<=767px`) & component styles
- `data/mockData.js` — Separated mock datasets (Products, Categories, Customers, Suppliers, Sales, FX Rates/History, Stock, Expenses, Settings)
- `js/store.js` — Centralized `PosStore` state & business logic
- `js/components/Drawer.js` — Reusable Drawer-First + Critical Confirmation Modal + Toast controller
- `js/components/PosTerminal.js` — POS Terminal, Cart, Hold/Resume, Payment Drawer, FX Exchange Drawer
- `js/components/Modules.js` — FX Module, Dashboard, Sales History, Products, Categories, Customers, Suppliers, Inventory, Expenses, Reports, Settings
- `js/app.js` — Route dispatcher & keyboard shortcuts (`F2` search, `Esc` close drawer)

## 4. Component & Data Contracts
- **`PosStore` (`js/store.js`)**:
  - `addToCart(productId, variantNote, unitPriceOverride)`
  - `updateCartQty(index, delta)` / `removeCartItem(index)` / `clearCart()`
  - `getCartTotals()` -> `{ subtotal, discount, tax, grandTotal, khrTotal }`
  - `completeCheckout({ paymentMethod, tenderCurrency, cashReceived })` -> `{ ok, sale }`
  - `recordFxExchange({ pair, giveAmount, receiveAmount, giveCurrency, receiveCurrency, rate, note })` -> `{ ok, record }`
  - `saveProduct(data)` / `deleteProduct(id)` / `adjustStock(data)` / `saveCustomer(data)` / `saveSupplier(data)` / `addExpense(data)` / `updateSettings(data)`
- **`openDrawer({ title, bodyHtml, footerHtml, wide, onMount })`** (`js/components/Drawer.js`)
- **`openConfirmModal({ title, message, confirmLabel, onConfirm })`** (Delete / Void / Clear Cart only)

## 5. Required Backend APIs (For ChatGPT Integration)
Do not invent endpoints; map your existing backend routes to these `PosStore` actions:
1. **Catalog**: `GET /products`, `POST /products`, `PUT /products/:id`, `DELETE /products/:id`, `GET /categories`, `POST /categories`
2. **Checkout & Sales**: `POST /sales`, `GET /sales`, `POST /sales/:id/void`
3. **Currency Exchange (FX)**: `GET /fx/rates`, `PUT /fx/rates`, `GET /fx/transactions`, `POST /fx/transactions`
4. **CRM & Suppliers**: `GET/POST /customers`, `GET/POST /suppliers`
5. **Inventory & Finance**: `GET /inventory/history`, `POST /inventory/adjust`, `GET/POST /expenses`, `GET/PUT /settings`

## 6. Integration Instructions
1. Serve `pos-app/` via your web server or Vite/Express static folder (ES Modules require HTTP, not `file://`).
2. Replace `MOCK_*` imports in `js/store.js` with async `fetch()` calls to your existing APIs.
3. Preserve `styles/tokens.css` and `styles/main.css` (zero `!important`).
