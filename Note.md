# 7inOne / Phsar — Canonical Project Notes

> **Mandatory:** Before any repository inspection that may lead to a change, and always before editing, read this complete file from the target branch. Do not rely on memory, cached copies, or the old contents of `CLAUDE.md` / `CHATGPT_NOTES.md`. If this file is missing or cannot be read, stop before editing and tell the owner.
>
> This is the single source of truth for project rules. Add or update future project guidance here only. Keep `CLAUDE.md` and `CHATGPT_NOTES.md` as short entry-point pointers to this file.

## 1. Communication and decision authority

- Communicate with the owner in Khmer (ខ្មែរ), briefly, clearly, and practically.
- Avoid asking the owner to repeat information already present in this file or the repository.
- Be explicit about what is known, uncertain, inspected, changed, tested, committed, pushed, merged, or deployed. Never claim work is complete if it is only proposed, previewed, or partially implemented.
- The owner's latest explicit instruction takes precedence over older preferences. If instructions conflict and there is no clear latest decision, stop and ask rather than silently choosing. Follow the more restrictive safety rule in the meantime.
- The owner controls deployment (including Render). Do not deploy on the owner's behalf unless the owner explicitly authorizes that specific deployment.
- `https://phsar.onrender.com/` is a temporary/current Render address, not a permanent canonical domain. Do not hardcode it throughout the application or assume it will remain unchanged. The owner may change the domain in the future; keep the production base URL centralized/configurable (prefer environment or deployment configuration where appropriate), and update references consistently when the owner supplies the replacement domain. Do not deploy or change the domain without explicit authorization.

## 2. Mandatory work and approval workflow

1. Read this complete `Note.md` from the target branch first.
2. Inspect the current repository state and the relevant files; do not rely on old copies.
3. Explain the proposed scope, reason, affected files, risks, and tests before consequential implementation.
4. Wait for the owner's explicit approval (e.g. **អនុញ្ញាត**) before editing code, changing backend/database behavior, deleting files, redesigning, or making other consequential changes.
5. Work on a dedicated branch and keep changes narrow.
6. Test the relevant behavior and responsive layouts; report any test that could not be run.
7. Open a PR and provide concise review evidence for the changed behavior and tests.
8. Wait for the owner's explicit **Merge** instruction. Never merge without it.
9. The owner handles deployment/publication unless explicitly authorized otherwise.

- Do not push consequential changes, delete files, make broad redesigns, or merge without explicit approval.
- Group related changes into a coherent PR rather than making scattered patches.
- Do not report a change as merged until the merge is actually verified.

## 3. Repository safety and protected systems

- Backend changes are prohibited unless the owner explicitly authorizes the specific backend change.
- Do not modify database schema or create migrations unless explicitly authorized.
- Preserve existing Supabase Auth, API, checkout, Telegram upload, and deployment behavior. Do not change these flows as collateral to an unrelated task.
- Preserve the Telegram media pipeline: uploaded product/profile images go through `uploadToTelegram()` in `backend/server.js`; save only `file_id`, `telegram_message_id`, and `image_url: mediaProxyUrl(fileId)`. Serve media through the existing Telegram proxy route. Never move these images to Supabase Storage, local disk, or Base64 in the database.
- Validate image uploads with `imageUploadError(file, maxBytes)`; accepted formats are JPG, PNG, and WEBP. Respect the configured limits (currently intended max 10 images / 20 MB).
- Never expose, commit, or modify secrets, credentials, tokens, private keys, or `.env` values. Never commit `.env` files or user data.
- Avoid broad rewrites, unnecessary dependencies, duplicate CSS patches, and unrelated changes.
- Do not add paid AI APIs or paid services without the owner's explicit cost approval.

## 4. UI/UX and preview requirements

### Protected book-reading experience
- **Strictly prohibited:** Do not change, redesign, restructure, or alter the existing book-reading experience without the owner's explicit prior authorization for that specific change.
- This protection covers the reading layout, page structure, page-turn/flip interaction and animation, PDF rendering, reading controls, navigation, typography, and all other reader UI/UX behavior.
- This restriction applies even when the proposed change is intended as a bug fix, performance improvement, loading-state improvement, skeleton update, or visual enhancement.
- Authorization to modify another Library feature does not imply authorization to change the book-reading experience.
- If a bug or issue is found inside the reader, report the issue and proposed fix first. Do not modify the reader until the owner explicitly approves it.
- When an approved change is limited to another Library feature, preserve the existing reading experience and verify that its behavior remains unchanged.

### Preserve the approved design
- Do not invent a new visual direction when the owner has already approved one. Preserve existing page structure and change only the requested area.
- The owner prefers clean, restrained interfaces: subtle surfaces, thin dividers, limited borders, moderate font weights, and no unnecessary heavy/solid color blocks.
- Avoid heavy/bold/solid styles («ដិត»): no solid blue or dark buttons, thick or messy borders, or bold everywhere.
- Prefer light tints (`--theme-accent-soft` background + `--theme-accent` text), plain text, thin dividers, few borders, and font-weight 500–600.
- Main buttons (submit/create/save) follow the outline style of «បង្កើតគណនី» (`#authSubmit`): transparent background, `1px solid var(--theme-accent)`, accent text, 12px radius, 44px height, weight 600; use `--theme-accent-soft` only on `:active`. Never use solid or gradient fills for these buttons.
- Hover changes colour only (text/icon to `--theme-accent`): do not add background, border, outline, or shadow on `:hover`. Keep `:focus-visible` outlines for keyboard users.
- States and small labels (e.g. «✓ មានក្នុងកន្ត្រក», «អស់ស្តុក», badges) have no background; use plain accent/muted text with an icon, not tinted fills.
- Do not wrap elements in bordered boxes/cards by default. Prefer real-app patterns: segmented controls (grey track + white pill), plain list rows with thin dividers, spacing, and soft background tints to group content.
- Overlay controls on photos/videos use see-through glass styling (e.g. `rgba(255,255,255,.14)` with `backdrop-filter: blur`).
- Keep short labels (e.g. «ឆាត», «មានស្តុក / អស់ស្តុក») and put full text in `aria-label` / `title` where appropriate.
- Support both `html[data-theme="colorful"]` (light) and `html[data-theme="dark"]`. Use `--theme-*` CSS variables rather than hard-coded colours.
- Product cards use the standard home card (`productCard`).
- Never generate or edit an image unless the owner directly asks for image creation or editing. A request to design or preview a website UI is not permission to generate an image.
- For UI design work, use a real code-based Live Preview built with HTML/CSS/JS and rendered as a working interface, not an AI-generated image or static image mockup.
- Before editing repository UI code, provide the Live Preview when practical and obtain the owner's approval. Prefer real repository components, styles, and data; if unavailable, label it clearly as a prototype.
- Clearly label a preview as prototype/sample if it does not use real repository components or data. Never imply a prototype is already integrated.
- Match approved references and feedback closely. If a preview misses the agreed direction, correct it before proposing implementation.
- Current Jobs card direction: compact, simple name-card style fitting Phsar; preserve content hierarchy; avoid oversized icons, loud colorful fills, and bulky cards. A generic redesign is not approved.

## 5. Interaction feedback and motion stability

### Feedback for every action
- Every action must visibly react (saving, editing, uploading, deleting, adding to cart, following, switching tabs); never let a tap appear to do nothing.
- Use shared helpers in `app.js`, not newly invented alternatives:
  - Spinner → ✓ / shake: automatic for any `api()` / `apiUploadWithProgress()` call that is not GET, on the pressed button (`uxBusy` / `uxDone`). Pass `{ silent: true }` only for background calls (polling, autosave).
  - `uxFlash(el or selector)`: soft-highlight the changed row/card after re-render.
  - `await uxRemove(row)`: fade a row out before removing it.
  - `uxIn(el)`: ease new tab/panel content in.
  - Photo upload: add `ux-uploading` while uploading (dim + spinner) and show the new photo in place immediately.
  - Cart badge pops automatically when the count grows.
- Keep animations short and subtle, use colour/tint only, and respect `prefers-reduced-motion`.

### Drawer and overlay motion
- A Drawer must enter and exit naturally from its intended screen edge; it must not pop abruptly, bounce, jerk, jitter, or feel forced.
- Prefer animating `transform` and `opacity`; avoid animating layout-affecting properties (such as `left`, `top`, `width`, or margins) when they cause reflow or visible position jumps.
- Keep the Drawer and its backdrop transition synchronized. Fade the backdrop opacity smoothly in step with the Drawer opening and closing.
- Keep the Drawer dimensions and position stable throughout the transition. Prevent duplicate event handlers, repeated state toggles, overlapping transitions, or competing CSS rules from interrupting or restarting the motion.
- On close, allow the exit transition to finish before hiding or removing the Drawer from the rendered UI, where the component architecture permits.
- Use a consistent, restrained duration and easing curve for opening and closing. Do not add exaggerated bounce or overshoot.
- Respect `prefers-reduced-motion` by reducing or removing non-essential movement.
- Verify opening and closing on both PC and phone, in both `colorful` and `dark` themes. Check that the backdrop stays synchronized and that the page content, Drawer position, and scroll position do not jump.
- When fixing motion, diagnose and correct the underlying state, lifecycle, event, or CSS conflict. Preserve the approved Drawer design, placement, dimensions, content, and existing functionality; change motion behavior only unless the owner separately approves more.

### No blinking, jumping, or scroll resets
- Never set page-wide `html{scroll-behavior:smooth}`; use JS smooth scrolling only for specific requested actions (e.g. back-to-top).
- Back/Forward must restore the exact previous page position immediately: `showView()` saves each view's scroll (`viewScroll`, `history.scrollRestoration = 'manual'`) and restores it in the same frame; add `.is-restored` to avoid fade-in. Do not scroll to top or replay animations on history navigation.
- Entrance animations must not replay every time a hidden view becomes visible. Play fade-ins once only (e.g. `img-shown`, `home-revealed`, product cards `cd-shown`) or not at all when returning.
- Test history stability: open a page, scroll to the bottom, open an item, press Back, and verify that the previous scroll position remains stable without blinking or jumping.
- Returning to a page still in memory (e.g. product → Back → same category) should show the existing view again; do not reopen it, reset filters, reload, or re-render.
- Do not rebuild a list with `innerHTML` when its data has not changed; preserve loaded `<img>` nodes (see `homeSetHtml`) so photos do not reload or blink.
- Background saves (view counts, «បានមើល», presence, autosave) use `{ silent: true }`. Navigation-only taps (cards, links, logo, menus) never show ✓ / spinner (`UX_NAV`).

## 6. Phone, PC, and themes

- Build every change for phones as well as PC. Phone UI should feel like a real mobile app (e.g. swipe rows with scroll-snap, bottom bars, large touch targets, `:active` feedback instead of hover).
- Phone and PC layouts are intentionally different; do not merely shrink the desktop layout. Keep content order consistent while designing for each screen.
- Verify responsive behavior and both `colorful` and `dark` themes with browser-based tests where applicable.

## 7. Frontend, backend, CSS, and translations

### Code locations
- Frontend SPA: `frontend/public/marketplace/` (`index.html`, `app.js`, `style.css`, `theme.css`, `category-page.css`, `mobile-responsive.css`).
- Backend: `backend/server.js` (Express + Supabase).

### CSS
- `style.css` contains many legacy rules. Add new rules as a block at the **end** of `style.css` with enough specificity (e.g. `html body #view-product …`) instead of scattering new rules through the file. Inspect the cascade first and avoid duplicate/conflicting patches. If an old rule wins, prefer fixing or narrowing that old rule at its source (e.g. make it apply only in the state where it is needed), or use a properly scoped/more specific selector or a property the old rule does not touch.
- **Never use `!important`** in new CSS, changed CSS, or inline styles. Existing `!important` rules may be narrowed or removed when the touched code requires it. Do not use `!important` to override another rule.

### Translation (always — completeness is mandatory)
- Supported languages: Khmer (`km`), English (`en`), Simplified Chinese (`zh-CN`). Treat these three locales as one required set; a feature is not translation-complete if even one locale is missing a required key.
- Write new UI/source text in Khmer and provide a meaningful, reviewed translation for every user-facing string in English and Simplified Chinese. Do not leave the Khmer source text copied into the English or Chinese value as a placeholder.
- The Marketplace currently has two translation registries that must not be confused:
  - `frontend/public/marketplace/i18n.js`: `marketplaceCatalogs` and `marketplaceKeys` power `SiteI18n` and the language-switch completeness gate. When adding a `data-i18n` / `data-i18n-attr` key or another required Marketplace key, add the exact key to the required-key list and provide a non-empty value for it in **all three** catalogs: `km`, `en`, and `zh-CN`.
  - `frontend/public/marketplace/app.js`: add each exact user-facing message to `MARKETPLACE_UI_MESSAGES`, using the existing shape `"ខ្មែរ": { 'zh-CN': "中文", en: "English" }`. This includes visible text, `aria-label`, `title`, `placeholder`, toasts, and server error messages shown to users.
- For `MARKETPLACE_UI_MESSAGES`, every entry must include non-empty `en` and `'zh-CN'` values, including entries keyed by an English server message (e.g. `"Item not found.": { km: "…", 'zh-CN': "…", en: "Item not found." }`). Preserve the exact source key, including punctuation, spacing and Unicode; do not create near-duplicate keys for the same message.
- Whenever a new `SiteI18n` required key is added, update all three catalogs in the same change. Whenever a message is added to `MARKETPLACE_UI_MESSAGES`, provide both translations in the same change. Do not postpone translations to a later PR or assume a fallback will make the catalog complete.
- Dynamic text must preserve the same placeholder names in every locale. Numeric/dynamic messages (e.g. «នៅសល់ 5», «3 ការវាយតម្លៃ») need the appropriate regex entry in `MARKETPLACE_MESSAGE_PATTERNS`; translate the surrounding text while preserving the runtime values.
- **Mandatory pre-PR verification:** run `npm run check` and `npm run translation:scan`. Inspect the scanner report, not only its process exit code: each supported catalog must show `ready: true` and an empty `missing` list; runtime messages must have zero missing English/Chinese values; HTML translation references must have zero missing references. Review any untranslated-text candidates manually.
- `npm run check` runs `scripts/check-i18n.mjs` for `MARKETPLACE_UI_MESSAGES`; it does not by itself prove that every `SiteI18n` locale catalog contains every required key. The translation scanner reports catalog readiness, but its current strict failure condition does not include catalog readiness. Therefore, explicitly inspect the `km`, `en`, and `zh-CN` catalog statuses and missing-key lists until the checker is enhanced and verified to fail on incomplete catalogs.
- Before opening a PR, switch the language selector to English and Simplified Chinese on every affected screen and verify the rendered UI. No Khmer UI text should remain except intentional user-generated content (names, comments, titles). Test the actual language switch; do not infer success merely because the selector is visible or the default Khmer view works.
- If a catalog is incomplete or language switching is blocked, do not hide the warning, weaken the required-key gate, silently fall back to Khmer, or claim the task is complete. Find every missing key, add the correct translations to the correct registry/catalogs, rerun the checks, and verify all three locales before requesting review or Merge.
- When reporting translation work, state which locales were checked, the catalog readiness/missing-key result, the scripts run, and whether the language switch was tested in the browser.

## 8. Database and SQL handoff

- Migrations live in `supabase/migrations/` and are not applied automatically. The owner runs each new migration file in the Supabase SQL Editor.
- Always tell the owner the migration filename and whether it must run before or after deploying the backend.
- When a migration is authorized and created, paste its complete SQL in one ready-to-copy code block in chat when opening the PR and again after merge, together with the filename.
- Stock semantics: `stock` is an in-stock flag (1 = មានស្តុក, 0 = អស់ស្តុក, set by the seller). `stock_quantity` is optional (`NULL` = unlimited). Checkout only decrements a set quantity.

## 9. Testing and review

- Run `npm run check` where applicable.
- For frontend browser testing, serve `frontend/public` with `python3 -m http.server 8765` and use Playwright, mocking `/api/**`.
- Put test images in `frontend/public/_gtest/` and remove them before committing.
- Before PR, test English and Simplified Chinese translations on affected screens.
- State test results and limitations honestly.

## 10. Phsar Product Studio — all products and systems

- Use one centralized **Phsar Product Studio** workflow for every installable or sellable system, not POS alone: POS styles, website templates/systems, Stock Management, and future products/modules.
- Product Studio is a product lifecycle manager, not merely a ZIP upload form. Track upload status, source ZIP/link, extracted folder, GitHub branch/commit, validation/review status, demo URL, product category/subcategory, version history, PR status, approval/rejection, and rollback availability.
- Admin upload flow: upload/register source ZIP in Phsar Admin Dashboard → store/reference source safely in GitHub → run code-based extraction and validation (GitHub Actions where suitable) → report exact result and source commit. Prefer free GitHub capabilities and existing hosting; do not add paid AI APIs or paid services without explicit cost approval.
- ChatGPT does not continuously monitor new dashboard uploads. After an upload, the owner must share its upload ID, GitHub link, commit, or PR in chat for inspection. Never claim automatic AI review or background monitoring unless actually implemented.
- For each imported source, inspect archive structure, README, entry point, dependencies, framework/runtime, UI, existing features, backend/API/auth/data requirements, security risks, and build/run requirements before integration. Report missing or unsupported capabilities honestly; do not invent features.
- ZIP safety is mandatory: reject path traversal, unsafe symlinks, unexpected executable content, archive bombs/oversized files, and embedded secrets. Never commit `.env`, credentials, tokens, private keys, or user data. Do not execute untrusted imported scripts during inspection.
- Preserve imported product's **original UI 100%** by default: do not redesign or change layout, colours, typography, icons, animations, interactions, button positions, or responsive behaviour. Only make minimum necessary integration changes to connect existing backend/API/auth/data. If a UI change is unavoidable, stop, explain exactly why and what would change, and wait for explicit approval.
- Never overwrite an existing product, style, category, or version during import. Give each import its own isolated folder and version; create a new version/style instead of replacing an existing one. Confirm proposed product name, main category, subcategory, style, and version with the owner before integration. Reuse existing categories where appropriate; do not create duplicates or guess.
- Demo/preview must be isolated from production: use test data and test credentials; do not read, modify, or expose real customer, seller, shop, inventory, order, or payment data. A demo must not silently connect to production APIs or perform real payments.
- Product lifecycle: upload → extract/validate → inspect → propose classification/version → build isolated demo → test → owner reviews and gives feedback → propose fixes → obtain explicit permission before code changes → retest → owner reviews again → open PR → owner explicitly says **Merge** → merge. The owner handles deployment/publication unless explicitly authorized otherwise.
- Provide clear revision history and safe rollback for each product/version. Rejected or superseded versions remain preserved unless the owner explicitly asks to remove them.
- Dashboard statuses should distinguish at least: Uploaded, Extracting, Validation Failed, Ready for Review, Demo Ready, Changes Requested, Approved for PR, PR Open, Merged, and Published. Do not label an item Published merely because a PR was merged; verify deployment/publication separately.
- Product Studio applies equally to POS, websites, Stock Management, and all future product systems. Keep products modular and independently versioned; do not mix unrelated product source folders or let one import break another.
- Keep the workflow free-first where practical, but disclose GitHub Actions, hosting, storage, bandwidth, and platform quota limits. Never promise unlimited free usage.

## 11. Project-specific product and architecture decisions

- Marketplace is the parent product; POS is a separate product/folder. Keep architecture rename-friendly.
- POS is sold as a product and must offer a live demo before purchase.
- POS has multiple styles and subcategories (e.g. Café/Coffee, Mart, Club; Coffee POS A/B). Importing a ZIP creates a new style/version; it must never overwrite another style.
- Product category pages should follow the product-list presentation and show accurate counts.
- Stock Management is a shared standard multi-store system, not tied to one shop. Each shop can view/manage only its own authorized stock and product listings.
- Product/profile/store photos must continue through the Telegram channel pipeline and media proxy; preserve existing Supabase auth/API and Telegram upload functionality.
- Keep the platform free-first where practical and avoid paid recurring services unless the owner approves the cost.

## 12. Communication and repository-specific handling

- When the owner shares an image link from GitHub, first try to inspect and display the actual image directly using connected GitHub tools (for example, fetch the image file from its repository path and render the returned image bytes). Do not ask the owner to upload the image before trying the GitHub route. If direct access fails, explain the specific access limitation and only then ask for an alternative such as a direct upload. Never claim to have seen an image until its actual image content has been retrieved and inspected.
- If the owner asks to inspect, inspect first; do not silently start modifying files.
- When a UI change is requested, distinguish clearly between a working prototype/preview and code integrated into the repository.


---

# 13. Developer codebase navigation — verified repository map

> **Purpose:** Repository-wide navigation index. Use it to locate a feature before editing. It covers the whole 7inOne / Phsar repository, not only Marketplace Category pages.
>
> **Verified snapshot:** default branch main, commit fd6de63ea01082a3cbab05c73f4ed69484f80260, checked 2026-12-14. The recursive Git tree contained 211 tracked files and 61 SQL migration files at this snapshot. Counts and paths will change; refresh this map from the target branch before relying on it.
>
> **Accuracy rule:** Paths and entry points below were checked against the repository tree and source files. Descriptions identify the observed responsibility or entry-point role; they do not promise that a file contains every part of a feature. Before changing a feature, follow its call chain and inspect the current implementation, API route, SQL/RPC and styles together. Never infer a missing feature from a filename.

## 13.1 Quick feature lookup

| Work requested | First place to inspect | Related implementation |
|---|---|---|
| Marketplace home, search, category, product, cart, checkout, account, seller/admin | frontend/public/marketplace/index.html and app.js | style.css, theme.css, category-page.css, mobile-responsive.css, i18n.js, backend/server.js |
| Category results / category filters | index.html IDs marketplaceCategoryPage, view-category, categoryViewMount | app.js functions renderCategoryPage, openCategoryPage, leaveCategoryPage, renderProducts, loadProducts; category-page.css |
| Any Marketplace category page | Same Marketplace Category Page entry points; find the category key/slug and taxonomy data in app.js | Do not create a separate Next.js route unless architecture is intentionally changed and approved |
| Product cards / product detail | app.js functions productCard, renderProducts and product-detail helpers | index.html view mounts, style.css, product APIs in backend/server.js |
| Marketplace language | i18n.js and app.js translation catalogs | scripts/check-i18n.mjs and scripts/scan-marketplace-translations.mjs |
| Marketplace theme | theme.css | theme controls in index.html/app.js; layout styles in style.css |
| Marketplace phone layout | mobile-responsive.css | matching desktop rules in style.css and structure in index.html |
| Buyer account / profile / addresses / follows | Marketplace account/profile sections in app.js | backend/account-home.js, backend/server.js and SQL migrations |
| Seller dashboard / products / orders / shop | Marketplace seller sections in app.js and seller IDs in index.html | backend/server.js, my-posts.js, inventory.js, seller-chat.js |
| Admin / moderation / platform settings | Marketplace admin sections in app.js and admin IDs in index.html | backend/server.js, moderation.js, product-studio.js |
| POS demo | frontend/src/app/pos/demo/[slug]/page.tsx | iframe target frontend/public/pos/khmerpos/index.html and its demo modules |
| Live POS terminal | frontend/src/app/pos/terminal/page.tsx | frontend/src/components/pos-terminal.tsx, pos-terminal.module.css, backend/pos.js and inventory SQL |
| POS shop settings | frontend/src/app/pos/settings/page.tsx | pos-settings-frame.tsx, frontend/public/pos/settings/, backend/pos.js |
| Product Studio | frontend/src/app/product-studio/page.tsx | product-studio-panel.tsx, product-studio.module.css, backend/product-studio.js and GitHub Actions workflow |
| Website product page / demo scaffold | frontend/src/app/website/page.tsx and website/demo/page.tsx | product-landing.tsx, product-landing.module.css, platform-config.ts |
| Shared stock management | Marketplace stock view and POS terminal | backend/inventory.js, backend/pos.js and inventory migrations |
| Buyer/seller chat | Marketplace chat UI in app.js | backend/seller-chat.js |
| Support chat | Marketplace support chat UI in app.js | backend/support-chat.js |
| Telegram order notifications | Marketplace account/order UI | backend/order-bot.js |
| Database changes | Exact feature migration first | supabase/migrations/, schema.sql and owning backend module |
| Android wrapper / APK | capacitor.config.json and capacitor-web/ | .github/workflows/build-android-apk.yml |

## 13.2 Top-level repository map

| Path | Responsibility |
|---|---|
| .github/workflows/ | CI, Product Studio ZIP validation and Android APK automation |
| backend/ | Express API, auth/authorization, Supabase, Telegram media and feature route modules |
| capacitor-web/ | Minimal Capacitor web shell and offline fallback |
| docs/ | Architecture, POS system/settings notes, image source notes and screenshot fonts |
| frontend/ | Next.js routes/components plus static Marketplace, POS demo and POS settings apps |
| scripts/ | Translation checks/scans, Marketplace CSS build, UI screenshots and Windows sync/update helpers |
| supabase/ | Schema snapshots, standalone SQL scripts and ordered migrations |
| package.json | Root npm workspaces and primary build/check scripts |
| package-lock.json | Locked npm dependency graph; do not edit by hand |
| tailwind.config.js | Root Tailwind configuration |
| capacitor.config.json | Capacitor application configuration |
| README.md | Project overview, stack, setup and feature summary |
| Note.md | Canonical project rules and this code navigation guide |
| CLAUDE.md, CHATGPT_NOTES.md | Short entry-point pointers to Note.md; do not create a second source of project rules |
| CHECK-SYSTEM.bat, ONE-CLICK-SETUP.bat, ONE-CLICK-SETUP-NOTE.txt, SETUP-PC.bat, START-LOCAL.bat, START-AUTO-SYNC.bat | Windows setup, local start, system check and sync helper entry points; inspect each script before running/changing it |

## 13.3 Frontend — Marketplace

**Main directory:** frontend/public/marketplace/

Marketplace is a static HTML/CSS/JavaScript application served from the Next.js public directory. Its main pages are views inside one SPA; do not assume every view has its own frontend/src/app route.

| File | Responsibility |
|---|---|
| index.html | Main document shell: header/navigation, home/category/product/store/profile/seller/stock/admin view containers, menus, dialogs, form fields and asset loading order |
| app.js | Main Marketplace behavior and feature orchestration. Very large file; search the function names in Section 13.4 and inspect nearby callers |
| i18n.js | Khmer, Simplified Chinese and English locale foundation, catalog registration/completeness and language application |
| style.css | Main Marketplace component/layout styles and legacy CSS rules; inspect cascade before editing |
| theme.css | Shared theme tokens and Dark / Colorful theme values |
| category-page.css | Category results layout, filters, sort controls and results bar |
| mobile-responsive.css | Small-screen presentation layer |
| tailwind.css | Generated/compiled utility CSS asset; inspect build script before editing generated output |
| pwa-install.js | PWA installation behavior |
| manifest.webmanifest | Static Marketplace web app manifest |
| icons/phsar-192.svg, icons/phsar-512.svg | Phsar PWA/app icon assets |
| frontend/public/marketplace.html | Redirect document that forwards to /marketplace/index.html |

### Actual Marketplace HTML anchors

Search these IDs in index.html, then find their references in app.js.

| View | IDs / anchors |
|---|---|
| Home | view-home, homeTopCarousel, homeDeals, homeCategoriesTitle, homeJobsRail, homePropertyList |
| Category results | marketplaceCategoryPage, view-category, categoryViewMount, categoryPageBreadcrumb, categoryResultsTitle, marketplaceTaxonomySidebar, marketplaceSubcategoryFilters, categoryResultsBar, productGrid, productLoadMore, productGridSentinel |
| Product detail | view-product, productDetail |
| Storefront | view-store, storefrontContent |
| Profile/account | view-profile (`.acc2` home: `.acc2-band`, `.acc2-sheet`, `.acc2-cols`, `#accOrderTrack`, `#accOrderBot`, `#accFeed`; `.acc-panel` section page), profileTabContent, profileForm, telegramSecurityModal |
| Seller | view-seller, sellerDashboardContent, sellerTabProducts, sellerTabJobs, sellerTabProperty, sellerTabOrders, sellerTabOffers, sellerTabShop |
| Stock | view-stock, stockApp |
| Admin | view-admin, adminPageTitle, adminVendorApplicationsPanel, adminSupplierProductsPanel, adminSmartGalleryPanel, adminModSearch |
| Shared navigation | searchForm, siteLanguageControl, themeToggleBtn, notificationMenu, profileMenu |

## 13.4 Marketplace JavaScript — main function map

Search exact function names in frontend/public/marketplace/app.js.

| Feature | Main symbols |
|---|---|
| API/session | api, apiRequest, apiUploadWithProgress, apiUploadRequest, loadIdentity, refreshSession, requireLogin |
| Navigation/scroll | showView, overlayBackGuard, syncBodyScrollLock |
| Branding/startup | applySiteBranding, applyFavicon, renderAppSplashScreen, syncHeader, applyMaintenanceUI |
| Products/cards | productCard, renderProducts, loadProducts, productImage, productDetailContentParts, renderProductDescriptionHtml |
| Category taxonomy/filters | normalizeTaxonomyText, inferMarketplaceSubcategory, renderCategoryTypeTree, renderMarketplaceSubcategoryFilters, renderCategoryActiveFilters, renderCategorySpecFilters, updateMarketplaceSubcategoryCounts, removeCategoryFilter |
| Category page | renderCategoryPage, openCategoryPage, leaveCategoryPage, updateMarketplaceCategoryHeading, renderCategoryDrawer, openCategoryDrawer, closeCategoryDrawer, renderCategoryNotFound |
| Jobs | openJobsPage, renderJobDetailMarkup, relatedJobsOf, bindJobRelated, renderJobsSidebar, renderJobsFilters, jobMatchesFilters, jobCardHtml, jobListRowHtml, openJobApply, openJobApplicants |
| UX feedback | uxBusy, uxDone, uxFlash, uxRemove, uxIn, toast |
| POS system-sale card | loadKhmerPosDemoCardSettings, openSystemSaleCardEditor, closeSystemSaleCardEditor, marketplaceCard |
| Account/profile | Account and profile sections in app.js; search the current section headings, profile form IDs and event handlers; do not assume a single renderAccount function exists |
| Seller/shop | Seller section in app.js; shop settings, product/order tabs, renewals and seller action handlers |
| Admin | Admin section in app.js; vendor/product moderation, supplier products, gallery and platform settings |
| Inventory | Stock section in app.js; renderInventory and stock action handlers |

For cart/checkout, search the current app.js for cart state, cart view and checkout event handlers before editing; do not rely on a guessed symbol name.

### Posting forms (ផលិតផល / ការងារ / អចលនទ្រព្យ) — function and feature records

| Location | Purpose; caller / route; related files and tests |
|---|---|
| `frontend/public/marketplace/app.js` — `openListingTypeChooser()` | Opens «តើអ្នកចង់បង្ហោះអ្វី?» (`#listingTypeModal`); called by `#postAdBtn` / `#mobilePostBtn` / `#floatingPostBtn` / bottom-bar «ប្រកាស» (`data-action="post-ad"`); choices `[data-create-kind]` open the forms below; `book` (Admin only, hidden for others) opens the book post drawer `openBookDrawer(null)` |
| `frontend/public/marketplace/app.js` — `renderProductForm()`, `openJobListingForm()`, `openPropertyListingForm()` | Open `#productFormModal` / `#jobFormModal` / `#propertyFormModal`, restore drafts (`restorePostingDraft()`), start the location picker; markup in `index.html` |
| `frontend/public/marketplace/app.js` — `submitNewListing()` | Job/property submit (`#jobListingForm`, `#propertyListingForm`) → `POST /api/jobs` / `POST /api/real-estate` (`backend/server.js`); requires location to district (`district_code`) |
| `frontend/public/marketplace/app.js` — `initCambodiaLocationPicker()` | Fills the hidden province/district/commune/village selects from `loadCambodiaGeo()` (`GET /api/locations/cambodia`), writes `location` + `*_code` inputs and `[data-location-summary]`; used by all posting forms and the post edit form (`[data-location-picker="edit"]`) |
| `frontend/public/marketplace/app.js` — `enhanceLocationPicker()` | Replaces the four visible selects with one `.loc-pick-btn` (selects stay hidden and are still what is saved); called at the start of `initCambodiaLocationPicker()`; styles `.loc-pick-btn` in `style.css` |
| `frontend/public/marketplace/app.js` — `openLocationStepSheet()` | Step list `.loc-sheet` (province → district → commune → village, search, back, «បញ្ចប់ត្រឹមនេះ»); sets each hidden select and fires `change`; phone Back via `overlayBackGuard()`; scroll lock via `syncBodyScrollLock()`; styles `.loc-sheet*` in `style.css` |
| `frontend/public/marketplace/app.js` — `openFilledPostMore()` | Opens optional groups `<details class="post-more">` that already hold a value; called from `openModal()` and `restorePostingDraft()`; groups and styles in `index.html` / `style.css` (`.post-more`) |
| `frontend/public/marketplace/app.js` — `DRAWER_MOTION_MS`, `prefersReducedMotion()` | Shared drawer/sheet motion duration (260 ms) and reduced-motion check (Note.md §5); used by `openCategoryFilterDrawer()` / `closeCategoryFilterDrawer()`, `openSellerChatImageSendSheet()` and `openLocationStepSheet()` |
| `frontend/public/marketplace/style.css` — block «Posting forms» at the end; `theme.css` colorful `.field` rule | Phone full-screen forms (≤640px), sticky header/submit bar, lighter fields, chooser bottom sheet; the old colorful `#jobFormModal/#propertyFormModal .field` rule was removed from `theme.css` so the new field style applies |
| Translations | `MARKETPLACE_UI_MESSAGES` in `app.js`: «ជ្រើសរើសទីតាំង», «ស្រុក/ខណ្ឌ», «រកមិនឃើញ», «លក្ខខណ្ឌ និងអត្ថប្រយោជន៍», «ទំនាក់ទំនង និងតំណ», «វីដេអូ និងផែនទី», «Google Maps តំណ», «YouTube Video តំណ» |
| Tests | `npm run check`, `npm run translation:scan`; Playwright (mocked `/api/**`, geo rows): location path → codes, draft restore, job submit payload, EN/中文 switch, Colorful/Dark, phone/PC |

### CSS brace check after merges (fix 2026-12-22)

Resolving the `style.css` conflict for #732 dropped the `}` closing the phone `@media (max-width:1023px)` block of the inline Library Admin, so every rule after it (Account on PC, …) was nested in that phone query and never applied on PC. After any `style.css` conflict, check that braces balance (comments and strings removed, `{` count = `}` count) before pushing.

### Admin «គ្រប់គ្រង KHQR និងការទូទាត់» inside the Admin page (decision 2026-12-22)

| Location | Purpose; caller / route; related files and tests |
|---|---|
| `frontend/public/marketplace/library-payment.js` `showLibraryAdminInline()` (`window.showLibraryAdminInline`), called by `switchAdminPanel('library-payments')` in `app.js`; `style.css` block «Admin «គ្រប់គ្រង KHQR និងការទូទាត់» inside the Admin page» at the end | Owner: no drawer. The Library Admin (tabs «សំណើទូទាត់ / សៀវភៅ / អ្នកប្រើប្រាស់ / កំណត់ KHQR», search, request list, detail, KHQR form) is shown inside the Admin panel `[data-admin-panel="library-payments"]`: the same `#adminDrawer` markup is moved there once and marked `.is-inline` (never `.open`, so no scroll lock; × / Escape only return to the list). PC: list 280–340px + detail side by side; books / users / KHQR use the full width with the tabs on top (`#adminDrawer[data-library-tab]`). Phone: list, then detail with «← បញ្ជី». Icons fixed (clipboard / book / users / barcode; nav item wallet) — the old names did not exist and all showed the same sparkle. `renderPaymentRequestDetail()` keeps the request detail hidden on the other tabs. Tests: Playwright PC 1440 / phone 390, Colorful / Dark — panel in place, no scroll lock, request list, KHQR form loads, Escape keeps the page |

### Library Admin «សៀវភៅ» tab (decision 2026-12-22)

| Location | Purpose; caller / route; related files and tests |
|---|---|
| `frontend/public/marketplace/library-payment.js` `loadLibraryAdminBooks()`, `renderLibraryAdminBooks()`, `libraryBookAction()`; `index.html` `#libraryAdminBooksPanel`; `style.css` block «Library Admin «សៀវភៅ» / «អ្នកប្រើប្រាស់» tabs» | Owner: books are edited here, so the pencil on the book cards of the category page is removed. The tab lists every book from `GET /api/admin/library/books` (drafts and hidden included): cover, title, author, PDF / 🎧, Free or price, «លាក់» / «ព្រាង» tags, readers. Search (title / author) and filters ទាំងអស់ / PDF / សំឡេង / Paid / លាក់ · ព្រាង. Actions: ✏️ opens the existing post drawer (`openBookDrawer`, the library list is loaded first if needed), 🗑 deletes after an `appDialog` confirm (`DELETE /api/admin/library/books/:id`). Hide / show back (owner approved backend 2026-12-22): ⊘ sends `{status:'hidden'}`, 👁 sends `{status:'published'}`; `PATCH /api/admin/library/books/:id` now accepts `published` only when the book has a PDF (`library_book_versions.pdf_bytes > 0`) or, for an audiobook, at least one `library_audiobook_parts` row (else 400 with a Khmer message); drafts have no hide/show button. «អ្នកប្រើប្រាស់» tab: new read-only `GET /api/admin/library/users` (Admin only, no schema change) joins `library_memberships`, `library_book_entitlements` and approved `library_payment_requests` per user (membership dates, books owned, total paid, last paid) with `profiles.display_name`/`avatar_url` and the auth email, newest payer first, max 500; the tab shows search and filters ទាំងអស់ / សមាជិកកំពុងប្រើ / ផុតកំណត់ / ទិញសៀវភៅ. Inline drawer: the tabs are never made inert and stay on top on phones (`syncLibraryAdminDrawerPanels()`). Tests: Playwright PC 1440 / phone 390, km / EN — filters, search, edit opens the drawer, delete sends DELETE after confirm, no pencils on `#category/books` |

### Admin «Watermark រូបភាព» panel (decision 2026-12-22)

| Location | Purpose; caller / route; related files and tests |
|---|---|
| `frontend/public/marketplace/index.html` `#adminImageWatermarkPanel` (inside `[data-admin-panel="watermark"]`); `app.js` `bindImageWatermarkControls()`, `syncImageWatermarkPreview()`; `style.css` block «Admin «Watermark រូបភាព»» at the end | Owner: no popup. The settings (on/off, text, size, colour, opacity, drag-to-place preview, «រក្សាទុក Watermark») sit directly in the Admin Watermark panel. The old `#imageWatermarkModal` popup and the «⚙️ កំណត់ Watermark» button are removed; same field ids and the same `PATCH /api/admin/image-watermark`. The preview uses the first product image as its sample, or a dark sample (`.is-sample`) when there is none; it is re-sized by a `ResizeObserver` because the panel is hidden when it is bound. Owner-approved checks (2026-12-22): text required and size 8–96 checked before saving (Khmer toast, `aria-invalid`, focus), save button busy / no double save (`uxBusy`/`uxDone`), «បើក Watermark» off dims and locks the other fields, arrow keys move the watermark (Shift = 5%), leaving the panel with unsaved edits asks first (`imageWatermarkDirty`, `appDialog`). All `appDialog` titles now use `--theme-heading` (was a fixed light colour, unreadable on light themes). Tests: Playwright (mocked `/api/**`) PC/phone, Colorful/Dark, EN — fields show in the panel, preview text follows the field, save sends the PATCH |

### Header «ប្រភេទ» menu beside search (decision 2026-12-22)

| Location | Purpose; caller / route; related files and tests |
|---|---|
| `frontend/public/marketplace/app.js` `enhanceSearchCategoryPicker()` (menu `.search-category-menu.is-grid`), refreshed from `renderMarketplaceTaxonomyNavigation()` and after category photos change; `style.css` block «Header «ប្រភេទ» menu» at the end | Owner: like Houtly — two columns, each row a picture + name with a line under it. Picture = the Admin category photo (`state.siteBranding.categoryImages`) when set, else the category icon (`MARKETPLACE_TAXONOMY[*].icon`); «ប្រភេទទាំងអស់» grid icon, «ការងារ» briefcase. Selected row in the accent colour (no ✓). Same `#searchCategory` select and behaviour (jobs opens the job listings). Phones still hide this picker. Tests: Playwright PC 1440 / 1024, Colorful/Dark, km/EN/中文 — 10 rows in 2 columns, picking «ទូរស័ព្ទ» opens `#category/phones` |

### Category route restore without a #hash (fix 2026-12-21)

| Location | Purpose; caller / route; related files and tests |
|---|---|
| `frontend/public/marketplace/app.js` — `showView()` (`sessionStorage` `ecomstore.categoryRoute`) and boot (`bootRouteParts` just before `isLibraryRoute`) | Coming back without a `#hash` (Google sign-in return, plain reload of the site address) used to restore `ecomstore.activeView = 'category'` with no category, open `#category/all` and show «រកមិនឃើញប្រភេទ… (all / all)». `showView('category')` now also saves the real category route (e.g. `category/books`, `category/computers`; never `category/all`); at boot, when the view comes from `sessionStorage` and the address has no category, that route is reopened, else Home. Inline restore script in `index.html` is unchanged. Tests: Playwright (mocked `/api/**`): books → address without hash → books; computers → computers; old session without the saved route → Home; `#access_token=…` → no «all / all» |

### Category Page — exact location

- Category results toolbar keeps Sort and Grid/List controls; condition and Free/Paid filters live in the left sidebar. On phones, the sidebar remains available through its Filter drawer trigger.
- Sidebar subcategory and detailed-type choices with a zero count are hidden unless that choice is currently active; an active choice remains visible so it can be cleared.

1. Structure/mounts: frontend/public/marketplace/index.html — search marketplaceCategoryPage, view-category and categoryViewMount.
2. Main behavior: frontend/public/marketplace/app.js — renderCategoryPage() and openCategoryPage(). Related functions: leaveCategoryPage(), renderProducts(), loadProducts() and taxonomy/filter renderers.
3. Category styling: frontend/public/marketplace/category-page.css.
4. Theme variables: frontend/public/marketplace/theme.css.
5. Phone layout: frontend/public/marketplace/mobile-responsive.css.
6. Language: app.js message catalogs and i18n.js.
7. Data/API: category and listing endpoints in backend/server.js plus the relevant Supabase tables/migrations.
8. There is no dedicated Next.js route folder for each Marketplace category in the current tree. Category results are rendered by the Marketplace SPA.

### Category page and chat — function and feature records

| Location | Purpose; caller / route; related files and tests |
|---|---|
| `frontend/public/marketplace/app.js` — `mainCategoryChipsHtml()` | Main category chips on the category page (`#categorySubcategoryTiles`); shows the admin photo from `state.siteBranding.categoryImages[id]` (same photos as home tiles via `renderHomeTaxonomyTiles()`), icon when none; called by `renderCategoryPage()` and the jobs page; styles `.category-subcategory-icon.has-image` in `category-page.css`; admin upload `POST /api/admin/category-image` in `backend/server.js` |
| `frontend/public/marketplace/app.js` — `refreshMainCategoryChips()` | Redraws the main category chips only when their HTML changed; called after config load in `boot()` and after `uploadCategoryImage()` / `removeCategoryImage()` |
| `frontend/public/marketplace/app.js` — `sideRowHtml()`, `sideGroupHtml()`, `syncCategorySidebar()`; `style.css` block «Category sidebar: one look for every category» at the end | The filter sidebar of every `#category/...` page (products, property, jobs, books) and its phone Drawer (owner 2026-12-22). Titled blocks fold (`.side-toggle`), rows are `.side-row` (name, plain number; no dots, icons or number pills), more than 10 rows show 8 + «មើលបន្ថែម», empty choices are left out unless chosen. Call `syncCategorySidebar()` after drawing any part. «ស្ថានភាព» shows for products only; «ប្រភេទតម្លៃ» for products and books (on books it filters `access_type`). Books: «អ្នកនិពន្ធទាំងអស់» is a `.side-row.is-link` under «រកមើលតាម». Tests: Playwright PC 1440 / phone 390, Colorful / Dark, km / EN / 中文 |
| `frontend/public/marketplace/app.js` — `isCurrentCategorySelection()` | True when the category page already shows that category + sub-category with no extra list filter; the category click handler returns early so tapping the current category does not redraw or jump |
| `frontend/public/marketplace/app.js` — `openCategoryFilterDrawer()`, `closeCategoryFilterDrawer()` | Phone (≤640px) «តម្រង»: the existing filter sidebar (`aside.amazon-filter-sidebar`) opens as a right side drawer; opened by `#categoryFilterToggle`; closed by `[data-close-category-filters]` (× / backdrop / «មើលលទ្ធផល»), phone Back (`overlayBackGuard()`), `hashchange` and `showView()` when leaving the category view; classes `filter-drawer-open` / `filter-drawer-closing` / `filter-drawer-seen` on `#view-category`; scroll lock in `syncBodyScrollLock()`; markup (head, backdrop, footer) in `index.html`; styles at the end of `style.css`; motion uses `DRAWER_MOTION_MS` / `prefersReducedMotion()` |
| `frontend/public/marketplace/app.js` — `openSellerChat()` | Opens a buyer–seller conversation in `#sellerChatModal` (cached thread at once, then `loadUnifiedSellerChatInbox()` / thread load); focuses `#sellerChatInput` only on mouse/keyboard devices (`(hover: hover) and (pointer: fine)`) — on phone/tablet the keyboard opens only when the person taps the box; called from the chat list rows (`[data-unified-chat]` in `#sellerChatInboxList`), `startBuyerSellerChat()` (product), `startStoreChat()` (shop) and `startListingPosterChat()` (job/property poster) |
| `frontend/public/marketplace/app.js` — `holdSellerChatWidth()` | PC: when `#sellerChatModal` opens from closed, adds `tg-no-resize` for two frames so the panel slides in at its final width (no grow/shrink); the width still animates when switching list ↔ conversation while open; called by `openSellerChat()` and `openSellerChatInbox()`; CSS `.tg-chat.tg-no-resize .tg-shell` in `style.css` |
| `frontend/public/marketplace/app.js` — `showSellerChatHeaderFromInbox()` | While an uncached conversation loads, fills the header name/photo/role from the chat list row (`state.chatInbox`) so only the messages are a skeleton; called by `openSellerChat()` |
| `frontend/public/marketplace/app.js` — `chatInboxSkeleton()`, `rememberChatInboxCount()` | Chat list skeleton built with the real row classes (`.tg-row-wrap` / `.tg-av` / `.tg-l1` / `.tg-l2`) and as many rows as the last loaded list (`localStorage` key `phsar.chatInboxCount`, 1–8, default 3); used by `renderSellerChatInbox()`; count saved by `loadUnifiedSellerChatInbox()` |
| `frontend/public/marketplace/app.js` — `sellerChatMessagesSkeleton()`, `rememberChatThreadShape()` | Message skeleton with the same sides and kinds (text / long / image / product) as the last 8 real messages of that conversation (`localStorage` key `phsar.chatSkShape:<conversationId>`; only side + kind, never message text); shape saved by `applySellerChatThread()` on a fresh load; styles `.chat-sk-*` in `style.css` |
| `frontend/public/marketplace/index.html` — chat list header | No refresh button: the list reloads by itself on open (`openSellerChatInbox()`), after sending, on new messages (`startSellerChatPolling()`), and about every 20 s while open (`sendSitePresence()`) |
| `frontend/public/marketplace/app.js` — `openProductFromChat()` | Product card / pinned product in buyer–seller chat; on phone (≤767px) closes the full-screen chat with `minimizeSellerChatPanel()` before `openProduct()`; called from `#sellerChatMessages` click/keydown and `#sellerChatPinned` |
| `frontend/public/marketplace/app.js` — `openSellerChatImageSendSheet()` | Telegram-style preview sheet (`.chat-photo-sheet`: «បោះបង់» / send) after a photo is picked in `#sellerChatImageInput`; checks JPG/PNG/WEBP and 8 MB; phone Back via `overlayBackGuard()`; styles `.chat-photo-sheet*` in `style.css` |
| `frontend/public/marketplace/app.js` — `sendSellerChatImage()` | Uploads the photo (`POST /api/seller-chat/conversations/:id/image` in `backend/seller-chat.js`), shows it at once from `state.chatOutbox`, keeps the local copy in `state.chatLocalImages[messageId]` until the stored Telegram-proxy photo loads (no empty flash); called by `openSellerChatImageSendSheet()` |
| Tests for the rows above | `npm run check`, `npm run translation:scan`; Playwright with mocked `/api/**` (phone 390px / PC 1400px, Colorful / Dark): drawer open/close frames and Back, same-category tap, chat card on phone vs PC, photo sheet and no-blink timeline |

### Product detail page — function and feature records

| Location | Purpose; caller / route; related files and tests |
|---|---|
| `frontend/public/marketplace/app.js` — `renderProductDetail()` | Product detail markup in `#productDetail` (`#view-product`); opened by `openProduct()` / `showView('product')`. PC: `.product-hero-grid` = gallery (original size) + `.product-detail-info` panel that holds title/price, seller, spec, description, location/safety **and reviews** (`.product-trust-reviews-grid` → `renderProductReviewsSection()`); below the hero only «ទំនិញស្រដៀងគ្នា». Phone (≤640px) uses the `k24DetailHtml()` layout and does not show the hero |
| `frontend/public/marketplace/style.css` — block «Product detail PC: app-style info panel» at the end | ≥1024px (2026-12-22, owner: no frame line and the page keeps scrolling: the panel has no border and `overscroll-behavior:auto`, so when the panel reaches its end the wheel scrolls the page on; under the seller card the tabs «ការពិពណ៌នា | ការវាយតម្លៃពីអ្នកទិញ | លក្ខណៈបច្ចេកទេស | ទីតាំង» (4th tab added 2026-12-22; every embedded map has a clear `.detail-map-shield` button on top so the wheel scrolls the page and Google's «Use ctrl + scroll to zoom the map» note never shows — a click adds `.is-active` to use the map until the pointer leaves; shown only when `renderProductDetailLocation()` returns a section — place, map and the buyer-safety tips; its own «ទីតាំង» heading hidden; `pdTab` falls back to «ការពិពណ៌នា» when a product has no place) (`.pd-tabs`, `[data-pd-tab-pick]`, `.product-detail-info[data-pd-tab]`, `state.productDetailTab`, back to «ការពិពណ៌នា» when another product opens; the tab bar sticks to the very top of the panel (`top:-20px` + 28px top padding so it also covers the panel's 20px top padding — with `top:0` scrolled text showed above the tabs, fixed 2026-12-22); each section's own heading is hidden; description tab also holds warranty and report/share; phone hides the tabs and keeps its layout); specs = two columns of soft boxes, name small on top and value below — owner chose demo «A»); tablet/PC (≥641px, 2026-12-22): «ទំនិញស្រដៀងគ្នា» shares the product card — one soft card behind both: the wrapper `.product-detail-page:has(> .product-hero-grid + .product-related-section)` carries the hero's own gradient (145deg `--theme-surface` → `--theme-surface-raised`, radius 22px, gap 0), the hero and the related section are transparent with no border, a thin inset line between them; the white info panel stays on top of the soft card (owner's reference screenshot): the info panel is as tall as the gallery (`contain:size`), scrolls on its own (`overscroll-behavior:contain`), list rows with thin dividers, buy bar `.product-primary-actions` pinned at the panel bottom (`.product-heading-block{display:contents}` + `order`), reviews in one column; hides `#floatingPostBtn` on this view. No `!important` |
| `PRODUCT_SHEET_SECTIONS.reviews` in `app.js` | Still `.product-trust-reviews-grid` (class unchanged after moving it into the panel), so the 641–760px «ការវាយតម្លៃពីអ្នកទិញ» sheet keeps working |
| Tests | `npm run check`, `npm run translation:scan`; Playwright (mocked `/api/**`): PC 1440 / 1280, 900, phone 390; Colorful / Dark; panel scroll to reviews; EN / 中文 switch |

### Job detail page on PC / tablet (owner-approved design 2026-12-22)

| Location | Purpose; caller / route; related files and tests |
|---|---|
| `frontend/public/marketplace/app.js` — `renderJobDetailMarkup()` (`.jd2` block), `renderProductDetailSkeleton('job')`, `jobContactListHtml(item, mapUrl, { mapButton })` | Route `#product/job/:id`, ≥641px: header card (photo, title, company, time; salary, «ដាក់ពាក្យ» soft accent button without border, chat and heart icon buttons), one facts row with icons («ចំនួន 1 នាក់»), description with skills · benefits · documents side by side, contact card with map and «មើលផែនទី» button, code / share / report. Phone (≤640px) keeps `k24DetailHtml()`. «ដាក់ពាក្យ» opens the application drawer (see «Job applications» below) |
| `app.js` — `JOB_KINDS`, `jobKindOf()`, `relatedJobsOf()`, `bindJobRelated()` | «ការងារ…ផ្សេងទៀត» shows only jobs of the same kind (Delivery → only Delivery), read from the title / position because posters often leave the category on «ផ្សេងៗ»; no known kind → same category; «ផ្សេងៗ» without a kind → same title; none → section hidden (`settleSimilar()` in `openMarketplaceListing()` removes the placeholders when the list arrives or fails). PC: 8 cards (four in a row), 4 more near the end of the list (`IntersectionObserver`); the list is `state.recentJobs` (max 100 from `GET /api/marketplace/listings?type=job`). To add a kind: one row in `JOB_KINDS` + its translation |
| `specifications.documents` (comma-separated text) | New optional field «ឯកសារត្រូវភ្ជាប់» in `#jobListingForm` (`[data-listing-spec="documents"]`) and the job edit form (`[data-edit-spec="documents"]`); saved with the existing `specifications`, no backend or database change |
| `item.save_count`, `item.application_count` | Sent by the listings API from RPC `job_engagement_counts`; before its migration is run both are left out and the page hides them. `syncListingSaveButtons()` updates `[data-save-count]` |
| `frontend/public/marketplace/style.css` — block «Job page on PC / tablet» at the end | `.jd2*`, theme variables only, no `!important` |
| Tests | `npm run check`, `npm run translation:scan`; Playwright (mocked `/api/**`): PC 1440 / 1100 / 800, phone 390; Colorful / Dark; load more to the end, Delivery / IT / no match, code copy, save count, documents in both forms, km / EN / 中文 |

### Job applications («ដាក់ពាក្យ», decision 2026-12-22)

Decision: one application per person and job. The applied count goes up when an application is sent; «បានមើល» is counted separately, when the poster opens the CV or the written answers.

| Location | Purpose; caller / route; related files and tests |
|---|---|
| `supabase/migrations/20261222100000_job_applications.sql` | Table `job_applications` (service role only), RPC `job_engagement_counts(uuid[])`, index on `saved_listings`. Run BEFORE deploying the backend; until then applying answers 503 and counts are hidden |
| `backend/job-applications.js` — `createJobApplications()` (`withJobCounts`, `cvCleanupFor`), `registerJobApplicationRoutes()` | `POST /api/jobs/:id/applications` (multipart, `kind` cv / form, max 20 an hour), `GET /api/me/job-applications`, poster only: `GET /api/jobs/:id/applications`, `POST …/:applicationId/viewed`; poster or applicant: `GET …/:applicationId/cv`. CV files are in the Telegram storage channel; their file id is never sent to the browser. Deleting a job (my-posts, moderation, expiry) removes its CV files |
| `app.js` — `jobApplyButtonHtml()`, `onJobApplyButton()`, `loadMyJobApplications()`, `openJobApply()`, `jobApplied()` | Button on the PC and phone job page: «ដាក់ពាក្យ» / «បានដាក់ពាក្យ» / «អ្នកដាក់ពាក្យ» (own job). Drawer `#jobApplyDrawer`; what was typed stays if it is closed by mistake |
| `app.js` — `openJobApplicants()`, `jobDrawer()`, `openJobDrawer()`, `closeJobDrawer()` | Drawer `#jobApplicantsDrawer`, also from «ប្រកាសរបស់ខ្ញុំ» (`data-my-post-action="applicants"`). CV fetched with the login token and shown by `openPdfViewer()` / `openReviewPhotoViewer()` |
| `style.css` — block «Job applications» at the end | `.job-drawer`, `.job-apply*`, `.job-applicant*` |
| Tests | Migration run twice on PostgreSQL 16; API through PostgREST (privacy, own / expired job, double tap, cleanup); Playwright with mocked API: PC 1440, phone 390, Colorful / Dark, km / EN / 中文 |

### Books («សៀវភៅ», #category/books) — function and feature records

Decision (2026-12-15): books live inside the normal category page (no separate library page, no 3D). `#library` links redirect to `#category/books`.

Decision (2026-12-15, replaces the WEBP-pages decision of the same day): books are **the original PDF, read directly** with pdf.js — no conversion, no page-flip / 3D. The Admin uploads the PDF in parts of 2 MB (decision 2026-12-15; one Telegram document each, 3 at a time, a failed part tried twice more; books posted before keep their ≤18 MB parts and read as they are, posting again makes them 2 MB; no compression); readers fetch only the byte ranges the pages need. Reader: one page on a phone, two pages close together on PC (cover alone, then 1–2, 3–4 …; «១/២ ទំព័រ» switch), pages turn like a real book (decision 2026-12-15, «បត់សន្លឹក»: a leaf turns around the spine and shows the next page on its back; one page on a phone lifts away; cover ↔ inside: the cover swings open or shut while the book slides to the middle); the two pages meet at the spine with a curved shadow and stacked page edges (no gap); swipe / drag (not zoomed) or ‹ › turns pages; zoom with the mouse wheel, ＋ －, double tap / double click (175%) or two fingers (100–250%, ＋ － in ×1.25 steps; the «100%» button shows the level and returns to 100%; a page turn goes back to 100%; pages redrawn sharp); opening: a stand-in Khmer-style cover (Angkor Wat drawing from the owner, faded flag, «សូមរង់ចាំបន្តិច…») at the real page size (the «ផ្កាយដុះកន្ទុយ» loading line at the top was removed on 2026-12-15 at the owner's request: waiting shows only as the page skeletons, whose shine runs in 1 s), then the real cover appears little by little («magic»); other pages wait as soft lines of text on paper, and a book read before shows the pages last seen, blurred, at once (`bookSnapSave()` keeps a 240 px JPEG of the shown pages for the last 6 books in `phsar:books:snap`, `bookSnapFor()`), then the real page fades in; zoomed, drag with the left mouse button / finger moves the page. «ពណ៌ក្រដាស» in the bar (decision 2026-12-15): ពណ៌សៀវភៅចាស់ / ពណ៌ស្ទើរចាស់ / ពណ៌សស្រាលៗ (`#bookReaderPaper`, `data-paper` on `#bookReader`, the colour is multiplied into the drawn page canvas itself (`BOOK_PAPER`, cache key includes the colour; never CSS `mix-blend-mode` — some graphics cards dropped it during a turn and the page under looked blank), sheet background and the waiting pages (soft lines, blurred snapshot, also on a turning leaf) `--book-paper`, so a page still loading has the same paper colour, kept in `phsar:books:paper`, default soft white). Full screen (no address bar): on when a book opens (`bookFullscreen(true)` inside the «អាន» tap), ⛶ `#bookReaderFull` at the top right switches (peek button moves left of it), off when the book closes; Esc only leaves full screen; hidden where the browser cannot (iPhone Safari). When the screen changes size (full screen on/off, window resized) `bookRelayout` measures again at once (also while the book is still loading, so the stand-in is full size and in the middle) and keeps the drawn pages, only resized, until the sharper drawing replaces them — never a flash of the waiting page. Opening is soft: the reader fades in; the book is never hidden (owner: «មិនគួលាក់សៀវភៅ»): when full screen turns on/off it stays where it is, and once the screen has its final size (`bookSettle`) it glides (grows/shrinks, `bookGlideRelayout`) to its new size in the middle. The page behind and the full-screen backdrop take the desk colour (`html[data-theme].book-reading`, needed to beat theme.css), so no white/black strip shows while the screen grows. The book is measured from the stage's own size (`clientWidth/Height`), not its on-screen box. Shut book (decision 2026-12-15): the front cover and a last page that stands alone (the back of the book) are shown in the middle; turning into/out of them the leaf turns and the book slides to/from the middle (`bookTurnAnim`, front vs back). `.book-spread` is `width:fit-content`, else a single page stretched to the old two-page width during the turn and the shut book stayed off-centre. Leaving a book: full screen ends and the reader fades away over the books page (`is-closing`, 0.35 s). Turning a page (decision 2026-12-15): speed like a real page (owner: «មិនគួរលឿនចឹងពេក») — 1 s a page, 1.15 s the cover, `cubic-bezier(.6,.04,.3,1)` (lifted slowly, faster through the middle, laid down gently); the leaf turns at once (owner: waiting before the turn felt stuck; replaces the earlier «turn only when drawn»): a page not drawn yet shows its waiting page on the leaf and the spread (soft lines, or the blurred page last seen — never blank paper, `bookTurnFace()`), the real page appears softly when ready (text revealed top to bottom over the waiting page, 0.8 s, `canvas.is-fade` mask; at once with reduced motion). The next and previous pages are drawn ahead at once (in parallel), then one more spread forward. ‹ › sit beside the book on PC and under the page on a phone (hidden while zoomed on a phone). The earlier WEBP versions were deleted by the owner's SQL (2026-12-15).

| Location | Purpose; caller / route; related files and tests |
|---|---|
| `frontend/public/marketplace/index.html` — `#bookReader` (`#bookReaderBack` see-through back button at the top left, always shown except while the bar is open; `#bookStage` → `#bookHost` → `.book-spread` (`.is-two`) → `.book-sheet` canvases (`.book-wait` while loading); `.book-turn` overlay (`.book-under`, `.book-leaf` → `.book-face`) during a page turn; `#bookZoomIn` / `#bookZoomOut` / `#bookZoomLevel`, `#bookArrowPrev` / `#bookArrowNext`, `#bookSlider`, `#bookReaderToc`, `#bookReaderSpread`), `#bookDrawer` (PDF slots) | The sheet for a tapped book, the PDF reader and the Admin post/edit drawer. The results use the category page (`#categoryViewMount`) |
| `frontend/public/marketplace/app.js` — `openBooksPage()`, `leaveBooksPage()`, `booksPageOn()`, `state.booksPage` (`{ cat }`) | Route `#category/books` (and old `#library`); reached from Home tile `[data-home-books]`, category chip `[data-category-books]` and the category drawer; like `openJobsPage()`: `#view-category.is-books-page`, `showView('category')`. `leaveBooksPage()` runs from `openCategoryPage()`, `openJobsPage()` and `showView()` (other views) |
| `app.js` — `renderBooksGrid()`, `renderBooksSidebar()`, `bookHistory()`, `renderProducts()` (early branch), `libToggleSave()`, `BOOK_CATEGORIES`, `booksRowsHtml()`, `bookTopAuthors()`, `bookAuthorKey()`, `bookAuthorPhotoHtml()`, `bookCountRead()` | Covers in `#productGrid` (`.books-grid.is-books`); no «ផុសសៀវភៅ» button and no count line on the books page (2026-12-15: Admin posts a book from «ប្រកាស» → «សៀវភៅ», `[data-create-kind="book"]` in `#listingTypeModal`, shown only to Admin by `openListingTypeChooser()`, opens `openBookDrawer(null)`; `#categoryResultCount` hidden there, the whole `#categoryResultsBar` hidden ≥1024px); while the list loads: skeleton author circles, popular covers and cards (as many as last time, `phsar:books:lastCount`, 6–18); a cover / author photo shows a shimmer behind it until the picture paints over it (covers, decision 2026-12-21: behind the shimmer a faint, blurred Angkor Wat drawing `frontend/public/marketplace/img/book-cover-wait.jpg` — 200×300 copy of the owner's `book-wait.jpg` with the flag removed — also on skeleton cards; styles «Library image skeletons» and «Skeleton book cards» in `style.css`; the reader's own stand-in cover is unchanged) (the picture is never hidden — a missed load event once left covers grey; `bookMarkLoadedCovers()` + load / error listeners only stop the shimmer); no book sheet since 2026-12-15 — tapping the cover (`.book-open[data-book-open]`) opens the reader at once — the «អាន» / «អានបន្ត» button under the cards was removed on 2026-12-16 (owner); the reading bar on the cover shows progress; under the title, option «A» chosen by the owner: 🕒 time since posted (`bookAgo()`: ថ្មីៗ / Nម៉ោង / Nថ្ងៃ / Nខែ / Nឆ្នាំ, uses `created_at` (sent by the list since 2026-12-16), else `updated_at`), 📄 pages, 👁 readers (`bookCompact()`: 12k) — `bookCardStatsHtml()`, one line on PC, wraps on a phone; the language chip on the cover has no fill, no border and no box-shadow — only a soft text-shadow on the white text (owner, after trying a frame and a box-shadow: «ដក box shadow ប្រើ text shadow វិញ») (the PDF warms on pointerdown), ☆ on the cover saves; title one line with «…» (full title in `title`); reading progress only as the bar on the cover (2026-12-22, owner: «ដិតពេក និងធំពេក» — now a thin 3px white line on a faint track, no glow, no round knob); left column restyled 2026-12-22: muted small headings, no divider lines between groups, chosen row = soft accent pill (no left bar; the site-wide `.store-filter-link.active` bar and the old `#categorySubFilter` `!important` rules are narrowed to skip `.is-books-page`), line icons for ទាំងអស់ / សៀវភៅជាសំឡេង / ប្រវត្តិអាន / សៀវភៅរក្សាទុក (`ROW_ICON` in `renderBooksSidebar()`), a dot for book categories, counts in small round chips, «អ្នកនិពន្ធទាំងអស់» as a borderless soft button; on «ទាំងអស់» (not searching) two rows on top, each one line that fits (`.books-row.is-authors` up to 10 / `.is-popular` up to 9 per line, smaller on narrow screens, never cut; `grid-auto-rows:0`) with «មើលទាំងអស់» / «បង្រួម» (`[data-books-row-all]`, `state.booksPage.rowsOpen`, hidden by `booksRowsFit()` when all fit; popular keeps up to 60): «អ្នកនិពន្ធពេញនិយម» (authors by their books' readers, then book count; tap = `state.booksPage.author` filter + «មើលទាំងអស់»; the same filter from the left column trigger «អ្នកនិពន្ធទាំងអស់» (`booksAuthorSelectHtml()`, `[data-books-authors-open]`): no inline dropdown; it opens the existing `#booksAllDrawer` via `openBooksAll('all-authors')`, showing every author (photo or initials + name + book count) in a grid; on a phone the existing «តម្រង» drawer closes before the authors Drawer opens; choosing an author applies the same `state.booksPage.author` filter; the selected-author note's «មើលទាំងអស់» clears it; while an author is chosen the «សៀវភៅពេញនិយម» row is hidden and all of that author's books show) and «សៀវភៅពេញនិយម» (top 10 by `read_count`, «N អ្នកអាន»; no rank number on the covers); `bookCountRead()` posts once per book per browser (`phsar:books:counted`, random `phsar:books:device`, no personal data); Admin «ផុសសៀវភៅ» (no «អានបន្ត» row since 2026-12-15); left column (phone: «តម្រង» drawer) = «ប្រភេទ»: ទាំងអស់ + every book category (empty ones dimmed), then «សៀវភៅរបស់ខ្ញុំ»: «ប្រវត្តិអាន» (books with progress, last read first) and «សៀវភៅរក្សាទុក» (`[data-books-cat]` = all / category / recent (reading history) / saved — «recent», because «history» is the ប្រវត្តិសាស្ត្រ category); saved books `phsar:books:saved`; books show in pages of `BOOKS_PAGE_SIZE` (24): «បង្ហាញបន្ថែម» (`#categoryShowMore`, `state.booksPage.pages`, reset when category / author / search changes) adds the next page. Sidebar/grid write only when the markup changed |
| `app.js` — `loadLibraryBooks()`, `openBook()`, `closeBook()`, `bookOpenDoc()` (shared pdf.js documents, started when the sheet opens), `bookLoadVersion()`, `bookShow()`, `bookPageCanvas()` (cache near the current page), `bookTurn()`, `bookGoTo()`, `bookZoomAt()` / `bookApplyZoom()` / `bookSharpen()`, `bookPlaceArrows()`, `bindBookReader()` (pointer gestures, wheel, keys), `bookIsPdf()` / `bookLangs()` / `bookVersion()` | Book list API and the PDF reader (`/api/library/books/:id/:lang/pdf?r=` with `disableAutoFetch` + 256 KB ranges); `openBook()` shows the stand-in pages at once (size from the version's `ratio`), `bookShow()` keeps them and fills them in; pdf.js and one shared `PDFWorker` load while the books page is open; contents from the PDF outline; progress is account-only in `library_reading_progress` (latest language / reader page / percentage per user + book), loaded by `bookProgressLoad()` and saved by `bookSaveProgress()` through authenticated APIs; guests can read but do not save progress; one account syncs across devices. The legacy local `phsar:books:progress` key is no longer read or written. |
| `app.js` — `openBookDrawer()`, `bookReadPdf()`, `bookUploadPdf()`, `bookRenderPdfPage()`, `saveBookDraft()`, `deleteBookDraft()`, `loadPdfJs()` | Admin shops only: cover (or page 1 as cover), author, category, one PDF per language (km/en/zh, ≤200 MB); checks pages / outline / language, then uploads the file in 2 MB parts (`BOOK_PART_BYTES`) and saves the version. While posting, «បង្រួមចុះ» (`#bookDrawerMinimize`, also Back / closing) hides the panel and the posting goes on: the % shows as a ring on the book's cover (`bookUploads`, `bookUploadBadgeHtml()`, `bookUploadShow()`; a new book's draft card appears at once) and in the pill `#bookUploadPill` (bottom left, tap = open the panel again, `bookDrawerRestore()`); a problem opens the panel again; leaving the site asks first (`onbeforeunload`); a second post waits for the first. Any browser. pdf.js from `vendor/pdfjs/` (Apache-2.0) |
| `app.js` — `bookWaitHtml()`, `bookMakeSpread()`, `bookPutCanvas()` (how: `magic` / `fade` / at once), `bookCloneCanvas()`, `bookTurnAnim()` + `bookFinishTurn()` (one turn at a time; a new turn ends the running one; the new pages lie ready underneath and the old ones stay on screen as `.book-spread.is-leaving` until the leaf is ready; pages under the leaf sit at `translateZ(-2px)` so the landing leaf never flickers behind them; a page already drawn appears at once, only a page that had to load fades in), `bookZoomLabel()`, `BOOK_ZMAX` / `BOOK_ZSTEP` | Opening look, page turn and zoom level of the reader; called from `openBook()`, `bookShow()`, `bookLoadVersion()`, `closeBook()`, `bookApplyZoom()`; reduced motion: no turn / magic. Stand-in cover picture `frontend/public/marketplace/img/book-wait.jpg` (owner's Angkor Wat drawing + faded flag). Translations «សូមរង់ចាំបន្តិច…», «ទំហំដើម» in `MARKETPLACE_UI_MESSAGES` |
| Reader waiting look and page-turn sound (owner request 2026-12-21, explicitly authorized reader change) — `app.js` `bookWaitHtml()`, `bookWaitTextHtml()` + `BOOK_WAIT_TEXT`, `bookFlipSound()` (called in `bookTurnAnim()` when the leaf starts), `bookSyncSoundBtn()`; `index.html` `#bookSoundBtn`; `style.css` `.book-wait-note`, `.book-wait-text`, `#bookSoundBtn`; `img/book-wait.jpg` | Stand-in cover: the flag above Angkor Wat removed; «សូមរង់ចាំបន្តិច…» larger (`clamp(18px,2.6vmin,24px)`, weight 600) with a gold shine moving across it and a gentle float (`bookWaitNoteShine`, `bookWaitFloat`; still with reduced motion). A page not drawn yet (no blurred snapshot) shows soft, blurred Khmer text (title + paragraphs made from short Khmer proverbs / educational sayings in `BOOK_WAIT_TEXT`, owner 2026-12-21; never real book text; kept blurred so it cannot be read, `filter:blur(2.4px)`, sized with `cqw`) instead of grey lines. Page turn plays only the owner's recording `frontend/public/marketplace/sound/book-page.mp3` (owner-supplied «book opening» sound, at its **original level and speed**: only the first 0.15 s of silence trimmed with tiny fades, stereo 128 kbps, 0.99 s, 16 KB), loaded once when a book opens (`bookLoadPageSound()`) and played through Web Audio with no gain or pitch change; no made-up sound and no fallback (owner 2026-12-21: the louder copy / made-up sound was «too loud, not natural»); 🔊 `#bookSoundBtn` in the reader bar turns it off/on (`phsar:books:sound`, default on). Translation «សំឡេងបើកទំព័រ». |
| `frontend/public/marketplace/style.css` — blocks ««សៀវភៅ» books (#category/books)…», ««សៀវភៅ» results inside the category page» and ««សៀវភៅ» reader: pages like a real book…» at the end | Covers, sheet, reader, drawer; category-page grid 6/5/4/3 columns (PC → phone), hides sort / view toggle / «ស្ថានភាព» on the books page |
| `app.js` — `loadBookAuthors()`, `renderBookAuthorPick()`, `bindBookAuthorPick()`, `bookAuthorNewReset()`; `index.html` `#bookAuthorPick`, `#bookAuthorNew` (`#bookAuthorNewPhoto` / `#bookAuthorNewFile`, `#bookAuthorNewName`, `#bookAuthorNewSave`) | Post drawer «អ្នកនិពន្ធ»: search existing authors (`GET /api/admin/library/authors`) or create one with name + photo (square 400 px in the browser → `POST /api/admin/library/authors` → Telegram WEBP like the cover); ✏️ `[data-ap-edit]` next to «ប្ដូរ» edits the chosen author in the same form (`bookDraft.editAuthorId` → `PATCH /api/admin/library/authors/:id`, new name and / or photo; every loaded book of that author updates at once); the book saves `author_id` (+ name) |
| `backend/library.js` — `registerLibraryRoutes()`, `publishedPdfVersion()` (60 s cache), `partBuffer()` (96 MB part cache, one Telegram download per part), `sendPdf()`, `prefetchAfter()` (read-ahead, decision 2026-12-15: after a range has been sent — never before or during it — the next 2 parts (1 if parts are over 4 MB) are downloaded from Telegram into the cache; at most 4 at once; failures ignored) | PDF range requests have their own rate limit (1500 a minute per IP, `LIBRARY_PDF_PATH` in `backend/server.js`) instead of the general `/api` 120 a minute; the reader retries opening once after 1.5 s under a fresh address (`&f=…`, skips an error a browser kept) before «មិនអាចផ្ទុកសៀវភៅបានទេ…»; a PDF error answers `Cache-Control: no-store` (a kept 502 once broke a book until it was posted again; #666 also fetched the first part before the headers and was reverted by #667 — do not delay the headers); Admin part uploads (`LIBRARY_PART_PATH`) are outside the general limit too; `GET /api/library/books` (PDF versions only; with `author_id`, `author_photo_url`, `read_count`; author name from `library_authors`), `POST /api/library/books/:id/read` (`{ device }` → RPC `library_mark_read`, once per reader per book, at most 120 new counts an hour per IP), Admin `GET`/`POST /api/admin/library/authors` (same name in any case returns the existing author; a new photo replaces the old), `PATCH /api/admin/library/authors/:id` (name and / or photo; another author with the same name → 409 «មានអ្នកនិពន្ធឈ្មោះនេះរួចហើយ។»; the books' `author` text follows the new name), `author_id` on book create / update (`authorFields()`), `GET`/`HEAD /api/library/books/:id/:lang/pdf?r=<revision>` (HTTP Range → 206, immutable), Admin `POST …/versions/:lang/parts` (one part ≤18 MB, new posts 2 MB → Telegram, `MAX_PARTS` 160) and `PUT …/versions/:lang/pdf` (manifest), other `/api/admin/library/*`; registered in `backend/server.js` |
| `supabase/migrations/20261214100000_library_books.sql`, `20261215100000_library_pdf_pages.sql`, `20261215130000_library_pdf_files.sql`, `20261215160000_library_authors_reads.sql` (`library_authors` name + Telegram photo, `library_books.author_id` / `read_count`, `library_book_reads` (book, reader) once, RPC `library_mark_read`; old author names turned into authors) | `library_books` (incl. `category`) and `library_book_versions` (`format`, `page_count`, `page_ratio`, `pdf_parts` `[{file_id, message_id, bytes}]`, `pdf_bytes`; `chapters` = PDF contents `[{t, p}]`; `pages` no longer used) |
| Book categories («ប្រភេទ», decision 2026-12-16) — `app.js` `bookCats()`, `bookCategoryLabel()`, `loadBookCategories()`, `openBookCats()`, `renderBookCats()`, `bindBookCats()`; `index.html` `#bookCatsDrawer`; `backend/library.js` `loadCategories()` (60 s cache, built-in list until the table exists), `GET /api/library/categories`, Admin `POST` / `PATCH` / `DELETE /api/admin/library/categories[/:key]`; `supabase/migrations/20261216120000_library_categories.sql` (`library_categories` key, name_km / name_en / name_zh, sort; the 9 old categories as first rows) and `20261216140000_library_category_dynamic_keys.sql` (removes the fixed 9-key CHECK and adds a foreign key to `library_categories.key`) | Admin: pencil next to «ប្រភេទ» in the books sidebar opens the editor drawer (right on PC, bottom sheet on phone): add, rename (Khmer required, English / 中文 optional — shown in that site language, else Khmer) and delete (books move to «ផ្សេងៗ», which cannot be deleted; confirm first). `library_books.category` stores any existing key from `library_categories`; unknown keys are normalized to `other`. The foreign key prevents saving a category key that does not exist. |
| Covers inside the book («ក្របក្នុងសៀវភៅ», decision 2026-12-16) — `app.js` `bookLay()`, `bookPageKind()`, `bookPdfIndex()`, `bookFrontUrl()` / `bookBackUrl()`, `bookLoadImage()`, `renderBookInnerCovers()`, `bookInnerCoverForm()`; `index.html` `#bookFrontOn` / `#bookFrontInput` / `#bookFrontPreview`, `#bookBackOn` / `#bookBackInput` / `#bookBackPreview`; `backend/library.js` `coverFields` (multer: cover, front_image, back_image), `innerCoverPatch()`, list fields `front_cover`, `front_image_url`, `back_cover`, `back_image_url` (read without them until the SQL is run, `innerCoverOffAt`, tried again every 2 min); `supabase/migrations/20261216100000_library_inner_covers.sql` | For PDFs without a cover the Admin ticks «ក្របមុខ» (picture optional: the card cover otherwise) and/or «ក្របក្រោយ» (picture needed; save stays off until chosen). Reader pages: [front] + PDF pages + [one plain page only so the back cover stands alone] + [back]; the front opens like a cover, the book shuts on the back in the middle. Covers are drawn as pictures into the page canvas (no highlights on them); highlights, the contents list and «ហាយឡាយរបស់ខ្ញុំ» keep PDF page numbers. |
| All-authors / popular drawer (decision 2026-12-15; sidebar trigger updated 2026-12-17) — `app.js` `openBooksAll(kind)`, `bindBooksAllDrawer()`; `index.html` `#booksAllDrawer` (`#booksAllTitle`, `#booksAllBody`) | The «មើលទាំងអស់» action on the popular-author / popular-book rows and the sidebar «អ្នកនិពន្ធទាំងអស់» trigger reuse one drawer (right side on PC, bottom sheet up to 88% on a phone). The sidebar trigger opens all authors; a selected author filters the books on the page; the selected-author note's «មើលទាំងអស់» clears the filter. Popular-row drawer actions still show all authors or books in a grid; an author → that author's books on the page; a book → opens it. The rows no longer expand in place («បង្រួម» gone). |
| Paid Library access / KHQR payments — `frontend/public/marketplace/index.html` Admin panel `data-admin-panel="library-payments"`, chat-style `#adminDrawer.admin-chat-drawer`, `#bookAccessAdminOpen`, `#bookAccessType`, `[data-book-access-pick]`; `app.js` `switchAdminPanel()`, `syncBookAccessOptions()`, `bindBookDrawer()`; `library-payment.js` `openLibraryAdminSettingsDrawer()`, `closeLibraryAdminSettingsDrawer()`, `setLibraryAdminTab()`, `renderPaymentRequestList()`, `renderPaymentRequestDetail()`, `openPaymentAdmin()`; `style.css` `.admin-chat-drawer`, `.admin-chat-layout`, `.admin-chat-list-col`, `.admin-chat-detail-col`; `backend/library.js` payment settings, request submission, `GET /api/library/my-access`; SQL RPCs `library_update_payment_settings()`, `library_approve_payment()`, `library_has_book_access()`, `library_add_calendar_months()`; migration `supabase/migrations/20261216150000_library_paid_access_khqr.sql`; SQL checks `supabase/tests/library_paid_access_dates.sql` | KHQR settings also show inside the post drawer's «KHQR និងការទូទាត់» tab; Library Admin is shown inside the Admin page «គ្រប់គ្រង KHQR និងការទូទាត់» in a right-side Drawer that reuses the Book Upload drawer shell: same 520px desktop width, full-height edge alignment, header spacing, close control, backdrop and slide motion; phone uses the same full-screen drawer. The drawer opens to a four-tab Admin menu (payment requests, books and users — books/users marked for the next phase — and KHQR settings); selecting a request or settings tab switches to its detail view with «← បញ្ជី» to return. Request APIs and approve/reject actions remain unchanged. Payment requests use the existing payment-request API; selecting one shows its details and the existing approve/reject actions. The Admin panel is temporarily moved into the Drawer and restored to its original Admin-page location on close. Free/Paid buttons sync with the native access value and show/hide book price fields. Buyer payment / history / support drawers remain separate. `library-payment.js` `requestBookOpen()` checks the signed-in buyer's `/api/library/my-access` payment list before opening the payment drawer; if the same book already has a `pending` request, it shows the translated «កំពុងរង់ចាំការពិនិត្យ» status and does not reopen the payment form. A rejected request can start a new payment flow; approved entitlement still opens the reader. Existing payment APIs, entitlements, receipt versioning and Cambodia calendar-month approvals are unchanged. Settings + audit are atomic; membership approvals serialize on the Auth user row. Migration must run before deploying the backend routes. |
| Reading progress sync (decision 2026-12-16) — `app.js` `bookProgressLoad()`, `bookProgress()`, `bookSaveProgress()`; `backend/library.js` `GET /api/library/progress`, `PUT /api/library/books/:id/progress`; `supabase/migrations/20261216130000_library_reading_progress.sql` | Guests can read but never save personal reading position. Signed-in readers save one latest position per account + book (language, reader page, percentage, updated time); opening on another device with the same account resumes there. Progress history is account-scoped; saved-book choices remain separate/local. Migration must run before deploying the backend that uses these routes. |
| Highlights («ហាយឡាយ», decision 2026-12-15) — `app.js` `bookMarksLoad()`, `bookMarksSave()` + `bookMarksFlush()` (PUT 0.7 s after drawing, one page at a time), `bookMarksPaint()` / `bookMarksSvg()`, `bookMarksRenderList()`; `index.html` `#bookMarkBtn`, `#bookMarkTools` (yellow / green / pink, eraser, `#bookMarkLevel` strength 20–75 %, «បិទហាយឡាយ»), `#bookMarksMenu` «ហាយឡាយរបស់ខ្ញុំ»; `backend/library.js` `GET /api/library/progress` (signed-in account's latest position per book), `PUT /api/library/books/:id/progress` (signed in; validates published PDF + language + page and upserts by account + book), `GET /api/library/books/:id/highlights`, `PUT /api/library/books/:id/highlights/:lang/:page` (signed in; a reader sees only their own; ≤ 200 strokes a page, ≤ 300 points a stroke, colours and 0–1 checked); `supabase/migrations/20261215200000_library_highlights.sql` (`library_highlights` user + book + lang + page → strokes jsonb, RLS on, service role only) | Scanned books have no words to select, so a highlight is a marker stroke kept in page units (0–1) and drawn as SVG over the page (one group per colour + strength, so crossing strokes do not darken); it follows zoom, screen size and the page turn. Signing in is required (not signed in: message + sign-in, leaving full screen first so the sign-in can show). Highlights show only once their page is drawn (`.book-sheet:has(> canvas) .book-marks`), fading in with it — never over the waiting page. While marking, the mouse pointer is never hidden: it is a round tip the size of the stroke in the chosen colour and strength (eraser: an empty ring), resized with zoom (`markCursor`); the reading rule that hides the pointer skips `.marking`. While marking, one finger / the mouse draws (two fingers still zoom, ‹ › still turn) and the bar stays away. |
| Tests | `npm run check`, `npm run translation:scan`; Playwright (mocked `/api/**`): PC 1366, phone 390; Colorful / Dark; Home tile → books, «ប្រលោមលោក» / «បានទុក», sheet + Back, «អាន» → reader + Back, other category / jobs chip and Back, direct `#library`; EN / 中文 switch |
| Tests (authors / popular) | Playwright (mocked `/api/**`) PC 1366 Colorful / phone 390 Dark: rows order by readers; sidebar «អ្នកនិពន្ធទាំងអស់» opens the existing all-authors Drawer (no dropdown), selecting an author filters books, «មើលទាំងអស់» clears the filter, phone Filter Drawer closes before the authors Drawer opens; title «…», «អាន» / «អានបន្ត» opens the reader at once and counts the read once, back button closes; Admin drawer: edit shows the author, search, pick, create with photo; EN / 中文. `library.js` routes on a local Express server with a fake Supabase: read counted once per device, draft 404, bad device 400, author create / same name / empty name, book create with `author_id`, unknown author 400; migration parsed with pglast |
| Tests (page turn, no flicker) | Animations paused at 99.9 % vs the finished page: 0 changed pixels for flip forward / back (PC two pages, phone one page) and cover close; open shows only the page-edge shadow appearing |
| Tests (page turn) | Playwright with the owner's 165-page PDF served by a mocked Range route: PC 1366 Colorful / phone 390 Dark — stand-in cover same size as the real cover, magic reveal, cover opens / closes, flip forward and back, rapid clicks (one spread left, right page), zoom 250% max and «100%», EN / 中文 («One moment…» / «请稍候…», «Original size» / «原始大小») |
| Tests (PDF) | Real `library.js` on a local Express server with in-memory Supabase / Telegram: Admin posts the owner's 165-page 1.9 MB PDF in 0.8 s (1 part) and a 55 MB PDF in 19 s (4 parts); reader on simulated 4G: tap «អាន» → first page 0.61 s (PC) / 1.04 s (phone, CPU ×4), Range requests only, ‹ › / swipe, wheel zoom + left-drag move, slider jump, Back, progress; a page in the last part of the 55 MB book; old WEBP version hidden |

### Account home («គណនី», app style) — function and feature records

| Location | Purpose; caller / route; related files and tests |
|---|---|
| `frontend/public/marketplace/index.html` — `#view-profile .acc2` (`.acc2-band` with `#accBellBtn`, help `[data-open-rules]`, settings; `.acc2-who` with `#profileAvatar`, `#profileHeadingName`, `#profileEditBtn`; `.acc2-sheet` shortcuts + `#profileApplyTop` strip; `.acc2-cols` «ការបញ្ជាទិញរបស់ខ្ញុំ» / «សេវាកម្មរបស់ខ្ញុំ»; `.acc-panel` with `#profileTabContent`; `.acc2-feed-wrap` `#accFeed`) | App-style account home (blue band, white sheet, order status row, services, «សម្រាប់អ្នក» feed). Section pages still open in `.acc-panel` via `[data-profile-tab]` (`#view-profile.is-section-open` hides the home) |
| `frontend/public/marketplace/app.js` — `renderAccountOverview()`, `renderAccountFeed()`, `ACCOUNT_ORDER_GROUPS`, `ACCOUNT_ORDER_FILTER_LABELS`, `orderGroupOf()` | Called from `renderProfileTab()` (overview): order badges `[data-order-count]`, latest active order row `#accOrderTrack`, `renderOrderBotCard()` into `#accOrderBot`, feed from `home.new_from_follows` + loaded listings with `productCard()` (`state.accountFeed`) |
| `app.js` — delegated click handler «ការបញ្ជាទិញរបស់ខ្ញុំ» (before the address-form submit handler) | `[data-order-filter]` → `state.orderFilter` + history tab with `.acc2-filter` chips; `#accBellBtn` → `#mobileNotifBtn` (≤1023px) or `#notificationBtn`; `#accFeed` card view/save/store. `selectProfileTab` and header «ការបញ្ជាទិញ» reset the filter. Chat unread also updates `#accChatBadge` in the inbox renderer |
| `frontend/public/marketplace/style.css` — block «Account home (app style)» at the end; `#view-profile.is-section-open .acc-back` (global); legacy `#profileApplyTop` pill narrowed to `.acc-identity-actions` | Band gradient `--acc2-band` (Colorful / Dark), glass buttons, sheet overlap, 5-column grids, feed 5/3/2 columns, phone ≤640px full width. No `!important`; band text uses ID selectors because a legacy `:is(... #listingTitle)` heading rule has ID weight |
| `style.css` block «Account home on PC (≥1024px)» at the end (decision 2026-12-22, owner: PC looked «រញ៉េរញ៉ៃ») | PC only, CSS only: `.acc2` becomes a grid — left 300px = who-I-am card (plain surface card, no coloured band, owner) + one menu list (shortcuts and «សេវាកម្មរបស់ខ្ញុំ» as icon + name rows, Admin / shop strip, «ចាកចេញ» last), right = «ការបញ្ជាទិញរបស់ខ្ញុំ» then «សម្រាប់អ្នក» (4 columns, 5 from 1280px). `.acc2-cols` is `display:contents` so its two cards take their own places. A section (`#view-profile.is-section-open`) opens in the right column and the left menu stays. Phone (≤1023px) unchanged. Owner 2026-12-22 (later): on PC the page uses the same 1440px frame as the header (`.shell.account-shell` `min(1440px, 100% - 32px)`, left column 320px); for the Admin (`body.is-site-admin`) the account page hides «ផ្ទាំងអ្នកគ្រប់គ្រង» (`#profileApplyTop`), «គ្រប់គ្រងហាង» and «គ្រប់គ្រងស្តុក» on every screen — the Admin page stays in the avatar menu; sellers and buyers keep them |
| Translations | `MARKETPLACE_UI_MESSAGES` block «account home (app style)» in app.js (en / zh-CN) |
| Tests | `npm run check`, `npm run translation:scan`; Playwright (mocked `/api/**`): phone 390, PC 1366; Colorful / Dark; buyer and shop account; status → filtered history → back; bell; feed card → product → back keeps scroll; EN / 中文 switch |

### Shop dashboard «ហាង» tab (phone app style) — function and feature records

| Location | Purpose; caller / route; related files and tests |
|---|---|
| `frontend/public/marketplace/index.html` — `#sellerTabShop` (`.sd-si-hero` wraps cover, logo, `#sellerShopStats`, `#sellerShopKpis`; `#sellerShopFields`; `.sd-si-acts` with `[data-sd-view-shop]` / `[data-sd-share-shop]`) | «គ្រប់គ្រងហាង» → «ហាង»: one shop card (cover, logo, name, ★ rating, three numbers), «ព័ត៌មានហាង» rows, «មើលហាង» / «ចែករំលែកហាង» |
| `frontend/public/marketplace/app.js` — `renderSellerHead()` (phone `#sellerHeadShop`) | Phone header is the page title «គ្រប់គ្រងហាង» + verify link (unverified) + share + add (`[data-sd-add]`); the shop is no longer repeated above the tabs. PC sidebar `#sellerSideShop` unchanged |
| `app.js` — `renderSellerShopFields()`, `SHOP_FIELDS`, `state.sellerShopKpi` (set in `renderSeller()` from `/api/vendor/overview`) | Renders name/meta (`.sd-si-statline` on PC, `.sd-si-rate` on phone), KPI tiles and one row per field with `[data-si-edit]` (whole row opens the editor; ✏️ stays on PC; the name row shows on PC only while editing). Keyboard Enter/Space on a row; save via `saveSellerShopProfile()` → `PATCH /api/vendor/profile` (unchanged) |
| `app.js` — seller dashboard click handler (`#sellerShareShop, [data-sd-share-shop]`, `#sellerViewShop, [data-sd-view-shop]`) | Share sheet / open own storefront |
| `frontend/public/marketplace/style.css` — block ««គ្រប់គ្រងហាង» → «ហាង» (phone)» at the end | ≤760px card layout, tap rows, outline action buttons, hides the site footer on `#view-seller` (`body:has(#view-seller.active) > footer`); ≥761px only hides the phone-only parts. No `!important` |
| Tests | `npm run check`, `npm run translation:scan`; Playwright (mocked `/api/**`): phone 390, PC 1366; Colorful / Dark; row edit + cancel, PC name ✏️; unverified shop «ការប្រកាស» tab; EN / 中文 switch |

### Phone home (≤640px): blocks without boxes, hiding header row — function and feature records

| Location | Purpose; caller / route; related files and tests |
|---|---|
| `frontend/public/marketplace/app.js` — `syncHomeHeader(instant)` + scroll listener (just before «ត្រឡប់ទៅខាងលើ») | Home on phone: scrolling past 60px adds `is-compact` to `body > header.hd` (logo `.site-brand-lockup` and `.hd-actions` language/theme fade out; header slides up by `--hd-hide` so only the search box stays); removed only at ≤2px (top). Called by the scroll listener and by `showView()` (instant, so Back restores without animation); off on other views and above 640px |
| `frontend/public/marketplace/index.html` — `body > header.hd .hd-actions` | Class on the right-side header group (language, theme, …) used by the compact header |
| `frontend/public/marketplace/style.css` — block «Phone home: blocks without boxes…» at the end | ≤640px: 8px sides (`.home-top-sections`, `.home-layout-shell`); categories, deals, jobs and property without background/border, one thin line between them; swipe rows (`#homeJobsList`, `#homeDeals`, `#homePropertyList`) run to the right edge; compact-header transform/opacity (reduced motion: no transition). Old `!important` paddings/margins for `.home-categories-card`, `.home-jobs-panel`, `#homeJobsList` removed at source (tablet/PC computed styles verified unchanged) |
| Tests | `npm run check`, `npm run translation:scan`; Playwright (mocked `/api/**`): phone 390 Colorful / Dark (scroll 30 → 400 → 30 → 3 → 0, product → Back keeps compact at the same position, no sideways scroll), tablet 800 and PC 1366 computed styles identical to `main`; EN / 中文 |

## 13.5 Next.js routes and shared React components

**App Router:** frontend/src/app/

| File | Route / purpose |
|---|---|
| page.tsx | / — redirects to /marketplace/index.html |
| layout.tsx | Root HTML/body layout and default metadata |
| globals.css | Global Next.js styles |
| dashboard/page.tsx | /dashboard/ — authenticated buyer/vendor/admin dashboard; embeds Product Studio for Admin |
| pos/demo/page.tsx | /pos/demo/ — redirects to canonical demo slug |
| pos/demo/[slug]/page.tsx | /pos/demo/:slug/ — demo wrapper; currently iframes /pos/khmerpos/index.html |
| pos/demo/khmerpos/page.tsx | Legacy POS demo route implementation; inspect before changing legacy URL behavior |
| pos/demo/khmerpos/favicon-sync.tsx | Demo favicon synchronization |
| pos/terminal/page.tsx | /pos/terminal/ — React POS terminal route |
| pos/settings/page.tsx | /pos/settings/ — POS settings route wrapper |
| product-studio/page.tsx | /product-studio/ — standalone Product Studio |
| product-studio/embed/page.tsx | Embedded Product Studio |
| product-studio/product-studio.module.css | Product Studio styles |
| website/page.tsx | /website/ — Website Builder product landing page |
| website/demo/page.tsx | /website/demo/ — Website Builder preparation/demo page |

**Shared components:** frontend/src/components/

| File | Responsibility |
|---|---|
| pos-terminal.tsx | React POS terminal: authenticated shop session, inventory products, cart/sale UI and POS API workflows |
| pos-terminal.module.css | POS terminal styles |
| pos-settings-frame.tsx | Auth/session gate and iframe bridge for static POS settings; sends access token through same-origin postMessage |
| product-landing.tsx | Shared product landing/demo presentation used by Website Builder |
| product-landing.module.css | Product landing/demo styles |
| product-studio-panel.tsx | Product Studio upload/list/status/demo/version/rollback UI |

**Shared libraries:** frontend/src/lib/

| File | Responsibility |
|---|---|
| platform-config.ts | Brand name/tagline and product route registry; relative paths keep domain changes centralized |
| site-locale.ts | Next.js locale preference and dashboard translation helpers |
| supabase.ts | Singleton Supabase browser client using public URL/anon-key environment variables |

**Frontend config:** frontend/package.json, next.config.mjs, postcss.config.mjs, tsconfig.json, next-env.d.ts and .env.example.

## 13.6 POS demo — legacy standalone application

**Directory:** frontend/public/pos/khmerpos/

The current /pos/demo/:slug/ Next.js route wraps this static application in an iframe. It is an isolated browser demo, not the authenticated live POS terminal.

| File | Responsibility |
|---|---|
| index.html | Demo shell, navigation, panels, drawer/modal mounts and asset loading |
| README_HANDOFF.md | POS demo handoff/design notes |
| data/mockData.js | Demo categories, products, customers, suppliers, sales, FX rates/history, stock history, expenses and settings |
| js/app.js | Demo bootstrap and route-to-renderer registry |
| js/store.js | Demo state store, initialization and browser-local demo persistence |
| js/i18n.js | Demo language translation/application |
| js/demo-media.js | Demo media URL loading and local demo media persistence helpers |
| js/components/Drawer.js | Drawer, confirmation modal and toast controls |
| js/components/PosTerminal.js | Demo register/cart/payment and currency-exchange drawer |
| js/components/Modules.js | Demo Dashboard, FX, sales history, products, categories, customers, suppliers, inventory, expenses, reports and settings |
| styles/tokens.css | Demo design tokens |
| styles/main.css | Demo layout/component styles |

The route registry in js/app.js includes pos, fx, dashboard, sales, products, categories, customers, suppliers, inventory, expenses, reports and settings. Keep mock data separate from real shop inventory, sales, customers and payments.

**Navigation note:** the sidebar and phone bottom bar / «More» list no longer show FX, Dashboard, Customers & Suppliers and Expenses & Reports (owner decision). Their routes and renderers are kept in `js/app.js` / `js/components/Modules.js` as retained legacy entries; they are not reachable from the demo menus.

| Location | Purpose; caller / route; related files and tests |
|---|---|
| `frontend/public/pos/khmerpos/js/components/Modules.js` — `openCategoryDrawer()` | Add/Edit category drawer (image preview, change/remove image, name); image is staged and saved on Save via `saveDemoMedia()` / `deleteDemoMedia()` (`js/demo-media.js`) and `store.updateCategoryImage()`; called from Settings (`#btn-settings-add-cat`, `[data-category-edit]`) and the Categories page (`#btn-add-cat`, `[data-edit-category]`) |
| `frontend/public/pos/khmerpos/js/store.js` — `saveCategory()` | Creates/updates a demo category; returns `{ ok, id }` so a new category can get its image |
| `frontend/public/pos/khmerpos/js/i18n.js` — `bindPosLanguageSelect()` | Binds any extra language picker (Settings, phone «More») to the demo language; all pickers stay in sync (`syncLanguageSelects()`); called from `js/app.js` (More drawer) and `renderSettings()` in `Modules.js` |
| `frontend/public/pos/khmerpos/js/app.js` — `syncStoreCardLogo()`, `watchHeaderLogo()` | Desktop (≥1440px) hides the top bar; the sidebar store card shows the same logo as `#header-logo-image`; `watchHeaderLogo()` is started in `init()`, `syncStoreCardLogo()` runs in `renderApp()`; styles `.store-status-logo` / `.sidebar-desktop-actions` in `styles/main.css` |
| `frontend/public/pos/khmerpos/index.html` + `js/app.js` — `[data-theme-toggle]`, `#sidebar-khr-input` | Desktop sidebar BuyNow / theme toggle and editable KHR rate (same `store.setKhrRate()` as `#header-khr-input`) |
| Tests for the rows above | `npm run check`; Playwright 1600 / 1100 / 390px, Dark / Colorful: category add/edit with image, language switch from More and Settings, sidebar rate and theme |

## 13.7 POS settings — static app embedded in Next.js

**Directory:** frontend/public/pos/settings/

| File/folder | Responsibility |
|---|---|
| index.html | Settings app shell and asset loading |
| src/main.js | Bootstrap, parent theme sync, responsive/mobile mode, action handlers and render |
| src/state/store.js | Settings state, subscriptions, persistence queue and iframe message bridge |
| src/data/seed.js | Default shop/category/display-style data and preset assets |
| src/components/ShopIdentityCard.js | Shop identity card |
| src/components/ShopEditDrawer.js | Shop name/tagline/logo edit drawer |
| src/components/CategoryManager.js | Category list, reorder and management UI |
| src/components/CategoryEditDrawer.js | Category name/image/subcategory edit drawer |
| src/components/DisplayStyleSelector.js | Category display style selector |
| src/components/PosLivePreview.js | Live POS register preview |
| src/components/Drawer.js | Shared settings drawer |
| src/components/Toast.js | Settings toast/feedback UI |
| src/components/icons.js | SVG icon definitions |
| src/styles/tokens.css | Settings design tokens |
| src/styles/base.css | Base typography/reset |
| src/styles/layout.css | Main settings and responsive layout |
| src/styles/components.css | Settings component styles |
| assets/categories/*.svg | Preset category illustrations |
| assets/logo/*.svg | Preset shop logos |

Current display styles: dropdown, image-custom and list. The Next.js host is frontend/src/components/pos-settings-frame.tsx; server persistence/access checks are in backend/pos.js; additional notes are in docs/pos-settings.md. **Route cross-check:** the current Next.js route tree exposes the authenticated terminal at /pos/terminal/. The older docs/pos-system.md still describes /pos/ as the terminal route; treat the current App Router file and platform-config.ts as the route implementation, and update the older doc only in a separately scoped documentation change.

## 13.8 Product Studio and Website Builder

### Product Studio

| Path | Responsibility |
|---|---|
| frontend/src/app/product-studio/page.tsx | Standalone Product Studio route |
| frontend/src/app/product-studio/embed/page.tsx | Embedded Product Studio route |
| frontend/src/app/product-studio/product-studio.module.css | Product Studio styles |
| frontend/src/components/product-studio-panel.tsx | Upload, classification, status, validation runs, demo/version and rollback UI |
| backend/product-studio.js | Authenticated Product Studio list/upload/rollback API and GitHub integration |
| .github/workflows/product-studio-validate.yml | Repository-dispatch ZIP validation; must not execute imported code |
| frontend/src/app/dashboard/page.tsx | Admin dashboard tab embeds Product Studio |

Product Studio is shared across product types, not POS-only. Follow Section 10 for ZIP safety, original UI preservation, isolated versions/demos and approval rules.

### Website Builder

| Path | Responsibility |
|---|---|
| frontend/src/app/website/page.tsx | Website Builder landing route |
| frontend/src/app/website/demo/page.tsx | Website Builder demo/preparation route |
| frontend/src/components/product-landing.tsx | Shared landing/demo component |
| frontend/src/components/product-landing.module.css | Landing/demo styles |
| frontend/src/lib/platform-config.ts | Website product name, description and route values |

**Current limitation at verified snapshot:** Website Builder is a product landing/preparation scaffold. Its demo copy says interactive testing is not enabled yet. Do not describe it as a completed website editor unless later implementation is inspected and verified.

## 13.9 Backend — Express server and feature modules

**Main entry:** backend/server.js

server.js is the Express + Next.js integration point. It initializes middleware, shared Supabase/auth helpers, Telegram/media helpers, core Marketplace APIs and registers feature modules. At the verified snapshot it had 5,179 lines and 125 direct app.get/post/put/patch/delete route declarations. Search the current route declaration rather than duplicating a route in another module.

| File | Responsibility |
|---|---|
| server.js | Server bootstrap, shared middleware, auth/admin/vendor helpers, Telegram media upload/proxy, core Marketplace APIs, Next.js integration and module registration |
| account-home.js | Buyer account home, saved delivery addresses and followed shops; /api/me/addresses, /api/me/follows, /api/me/account-home |
| inventory.js | Private shop stock locations/items/levels/movements/history/transfers/team/invites; /api/inventory/* |
| moderation.js | Admin moderation search/reports/delete/unblock and user notices; /api/admin/moderation/* and /api/me/notices* |
| job-applications.js | Apply to a job (CV or written), the poster's applicant list, private CV streaming, applied / saved counts |
| my-posts.js | Owner-scoped list/update/delete across supported post types; /api/my-posts |
| order-bot.js | Separate Telegram order-notification bot linking/preferences/webhook; /api/me/order-bot* and /api/order-bot/webhook |
| pos.js | Authenticated POS bootstrap/checkout/sales/payment verification/cancellation/reports/settings; /api/pos/* |
| product-studio.js | Product Studio list/upload/rollback API; /api/admin/product-studio* |
| seller-chat.js | Buyer/seller conversations, preferences, archive and text/voice/image/location messages; /api/seller-chat/* |
| shopping-assistant.js | Rate-limited assistant chat endpoint; /api/assistant/chat; model endpoint/config is environment-driven |
| support-chat.js | User/Admin support conversations, messages and archives; /api/chat* and /api/admin/chats* |

### POS endpoints — backend/pos.js

| Method | Endpoint | Purpose |
|---|---|---|
| GET | /api/pos/bootstrap | Authenticated shop/POS bootstrap |
| POST | /api/pos/checkout | Transactional sale creation; database RPC is the stock-changing path |
| GET | /api/pos/sales | Shop-scoped sales history |
| POST | /api/pos/sales/:id/verify-qr | Verify pending QR payment |
| POST | /api/pos/sales/:id/cancel-pending | Cancel pending QR sale |
| GET | /api/pos/reports | Sales reports |
| GET | /api/pos/settings | Read shop POS settings |
| PATCH | /api/pos/settings | Save shop POS settings |
| POST | /api/pos/settings/categories/:categoryId/image | Upload category image |
| POST | /api/pos/settings/logo | Upload shop logo |

### Other feature API families

| Module | Endpoint family |
|---|---|
| Inventory | /api/inventory/* — locations, items, movements, levels, history, transfers, lookup, team and invitations |
| Seller chat | /api/seller-chat/* — inbox, conversations, preferences, messages, voice, image and location |
| Support chat | /api/chat* and /api/admin/chats* — support messages, archives and Admin conversations |
| Product Studio | /api/admin/product-studio, /api/admin/product-studio/upload, /api/admin/product-studio/:id/rollback |
| Moderation | /api/admin/moderation/* and /api/me/notices* |
| Owner posts | /api/my-posts and /api/my-posts/:type/:id |
| Buyer account | /api/me/addresses*, /api/me/follows and /api/me/account-home |
| Order bot | /api/me/order-bot* and /api/order-bot/webhook |
| Shopping assistant | /api/assistant/chat |
| Library | /api/library/books*, /api/admin/library/* (backend/library.js) |

Core Marketplace APIs (products, categories, listings, vendors, orders, offers, reviews, saved items, branding/config, Telegram account/login/media and Admin management) remain in backend/server.js. Exact route inventory changes over time; search the current declaration and inspect its middleware, handler and database objects.

Backend workspace files also include backend/package.json and backend/.env.example. The latter is a variable-name template only. Never copy real secrets into docs or commits.

## 13.10 Supabase database and migration index

**Directory:** supabase/

| Path | Responsibility |
|---|---|
| schema.sql | Schema snapshot/reference; verify freshness before treating it as migration source of truth |
| migrations/ | Ordered incremental database changes; inspect exact SQL and dependencies before database work |
| p2p_marketplace_migration.sql | Standalone P2P marketplace SQL |
| site_branding_migration.sql | Standalone site branding SQL |
| support_chat_archives.sql | Support chat archive SQL |
| telegram_account_security.sql | Telegram account security SQL |
| telegram_login_widget.sql | Telegram login widget SQL |

### Migration index at verified snapshot — 62 files

Filenames are navigation clues, not substitutes for reading SQL. Check dependencies and production state before proposing or applying any migration.

**Seller/buyer chat and seller lifecycle**
- 20261116080000_seller_buyer_chat_and_marketplace_realtime.sql
- 20261116085530_index_seller_message_sender.sql
- 20261116094240_seller_store_chat_product_cards.sql
- 20261116094337_seller_chat_optional_product_pointer.sql
- 20261116094552_seller_chat_backfill_current_product_card.sql
- 20261116110000_seller_voice_chat_preferences.sql
- 20261116143000_seller_chat_image_location.sql
- 20261116190000_product_renewal_lifecycle.sql
- 20261117130000_optional_seller_verification.sql
- 20261117130500_seller_shop_profile_fields.sql
- 20261117131500_marketplace_security_fixes.sql
- 20261117190000_vendor_media_links.sql

**Listings, community, taxonomy and location**
- 202611190001_listing_image_gallery.sql
- 20261119120000_community_photo_feed.sql
- 20261119133000_community_photo_stories.sql
- 20261119160000_unified_marketplace_listings.sql
- 20261119180000_detailed_marketplace_categories.sql
- 20261119190000_cambodia_village_locations.sql
- 20261119200000_profile_default_location.sql
- 20261119210000_listing_poster_chat.sql
- 20261119235900_unified_listing_save_reports.sql
- 20261120010000_universal_my_posts_lifecycle.sql
- 20261120120000_vendor_media_multiple_posts.sql
- 20261120130000_youtube_shorts_links.sql
- 20261120143000_vendor_youtube_shorts_caption.sql
- 20261120150000_shorts_product_showcase.sql
- 20261120_add_listing_youtube_video_url.sql

**Products, suppliers, gifts and assistant**
- 20261121090000_product_variants.sql
- 20261121100000_supplier_product_sources.sql
- 20261121100500_supplier_variant_sources.sql
- 20261121130000_checkout_product_variants.sql
- 20261121220000_add_public_shop_ids.sql
- 20261122100000_smart_product_gallery_candidates.sql
- 20261123000000_create_supplier_registry.sql
- 20261123050000_drop_unused_social_feed_tables.sql
- 20261123100000_drop_retired_social_stories.sql
- 20261123140638_product_gift_images.sql
- 20261123140858_lock_product_gift_images_to_service_role.sql
- 20261123175500_assistant_knowledge_system.sql
- 20261124010000_ananta_training_jobs.sql
- 20261124020000_ananta_telegram_sessions.sql
- 20261124030000_remove_ananta_bot.sql

**Stock, orders, account, moderation and POS**
- 20261130120000_restore_variant_stock_on_cancel.sql
- 20261201090000_stock_is_availability_flag.sql
- 20261201100000_optional_stock_quantity.sql
- 20261201120000_seller_review_images.sql
- 20261201130000_seller_chat_archive.sql
- 20261201140000_product_tags.sql
- 20261201150000_product_original_price.sql
- 20261202100000_recently_viewed.sql
- 20261202180000_job_view_count.sql
- 20261207100000_shop_follows.sql
- 20261207120000_order_bot.sql
- 20261207140000_buyer_addresses.sql
- 20261207160000_moderation.sql
- 20261208100000_seller_verification_docs_and_latin_shop_ids.sql
- 20261208120000_shop_inventory.sql
- 20261208140000_shop_team.sql
- 20261209100000_inventory_ledger_transfers.sql
- 20261209120000_pos_sales.sql
- 20261211100000_pos_settings.sql
- 20261214100000_library_books.sql
- 20261215100000_library_pdf_pages.sql
- 20261215130000_library_pdf_files.sql
- 20261215160000_library_authors_reads.sql
- 20261215200000_library_highlights.sql
- 20261216100000_library_inner_covers.sql
- 20261216120000_library_categories.sql
- 20261216130000_library_reading_progress.sql
- 20261216140000_library_category_dynamic_keys.sql
- 20261216150000_library_paid_access_khqr.sql

**Database rule:** Migrations are not applied automatically. Follow Section 8 of this Note. Never modify schema/migrations without explicit authorization for that specific database change.

## 13.11 Scripts, automation and workflows

### Root scripts

| Path | Purpose / entry point |
|---|---|
| scripts/check-i18n.mjs | Validates Marketplace translation catalog completeness; included in npm run check |
| scripts/scan-marketplace-translations.mjs | Scans Marketplace source for translation strings; npm run translation:scan |
| scripts/build-marketplace-css.mjs | Builds/generated Marketplace CSS as part of prebuild |
| scripts/ui-screenshots.mjs | Playwright UI screenshot capture used by CI |
| scripts/AUTO-SYNC.ps1 | Windows auto-sync helper |
| scripts/LIVE-GITHUB-UPDATE.ps1 | Windows live GitHub update helper |
| scripts/ONE-WINDOW-CONTROLLER.ps1 | Windows one-window controller helper |
| scripts/UPDATE-FROM-GITHUB.ps1 | Windows update-from-GitHub helper |

Inspect PowerShell scripts before execution; they may change local files or Git state.

### GitHub Actions

| Workflow | Trigger / purpose |
|---|---|
| .github/workflows/ci.yml | Push/PR CI: npm install, npm run check, Next.js build, browser install and PC/mobile Light/Dark screenshots |
| .github/workflows/product-studio-validate.yml | Repository-dispatch ZIP validation; validates archive safety and metadata without executing imported code |
| .github/workflows/build-android-apk.yml | Manual or relevant-main-path Android debug APK build using Capacitor |

### Capacitor wrapper

| Path | Responsibility |
|---|---|
| capacitor.config.json | Capacitor app ID/name/web directory configuration |
| capacitor-web/index.html | Minimal app launch shell |
| capacitor-web/offline.html | Offline/connection error page |
| .github/workflows/build-android-apk.yml | Generates/syncs Android project and builds debug APK |

## 13.12 Docs and static assets

| Path | Responsibility |
|---|---|
| docs/platform-product-architecture.md | Marketplace/POS/Website product boundaries, route strategy and scaffold limitations |
| docs/pos-system.md | Live POS routes, API, migration dependencies and checkout rules |
| docs/pos-settings.md | POS settings iframe, persistence, API and display styles |
| docs/gift-image-sources.md | Sources and usage notes for generic product gift fallback images |
| docs/fonts/README.md | Screenshot-only font installation notes |
| docs/fonts/Kantumruy_Pro/ | Kantumruy Pro font files and OFL license |
| docs/fonts/Metal/ | Metal font and OFL license |
| docs/fonts/Suwannaphum/ | Suwannaphum font files and OFL license |

The fonts under docs/fonts/ are documented as screenshot/test assets, not website runtime fonts.

## 13.13 Commands and checks

Run from repository root unless stated otherwise.

| Command | What it does |
|---|---|
| npm install | Installs root npm workspaces |
| npm run check | JavaScript syntax checks for backend and selected static POS/Marketplace files, then translation completeness validation |
| npm run build | Runs frontend Next.js production build; root prebuild runs Marketplace CSS build first |
| npm run translation:scan | Runs Marketplace translation scanner |
| npm run dev --workspace frontend | Starts Next.js frontend development server |
| npm run dev --workspace backend | Starts Express backend in watch mode |
| npm start | Starts backend/server.js |
| python3 -m http.server 8765 --directory frontend/public | Serves public static assets for browser testing, per project test guidance |

Exact command behavior is defined by the current root/workspace package.json files. Never report a check as passed unless it was actually run and its result inspected.

## 13.14 Safe feature-change trace

Before changing a feature, trace all relevant layers:

1. Entry point: URL, HTML view ID, React route or user action.
2. UI: component/function that renders the view and handles the interaction.
3. Styles: owning CSS/module file, theme variables and mobile overrides.
4. Language: all user-visible strings and translation catalog entries.
5. API: exact endpoint and registration location; identify auth, role and shop-scope middleware.
6. Backend: handler/module, validation, Telegram/media helper or business logic.
7. Database: table, RLS policy, RPC and migration dependencies.
8. Tests: existing syntax/i18n/build/browser tests and relevant regression checks.
9. Impact review: shared components, other routes, both themes, phone/PC and legacy demo behavior.

Do not change a similarly named file until the actual route and call chain prove it owns the behavior. A feature may span several files and layers.

## 13.15 Navigation index maintenance rules

### Function and feature location records

- Whenever a new feature, module, component, API handler, shared/reusable function, or important entry point is created, add its verified location to this navigation index in the **same PR** as the implementation.
- Record the exact repository-relative file path and the actual exported symbol, component name, function name, route, or handler name. A file path without the symbol/entry point is not sufficient when the file contains multiple functions.
- For each record, briefly state: (1) purpose/responsibility, (2) where it is called or how users reach it, and (3) important related files or dependencies. For features spanning layers, include the UI, styles, translations, API/backend, database migration/RPC, and relevant tests where applicable.
- Document new shared/reusable functions and functions that serve as feature entry points or important business logic. Small private helper functions used only inside one file may be grouped under that file's responsibility instead of creating a separate index row for every trivial helper.
- Verify paths and symbol names against the implementation on the target branch before documenting them. Never guess a path, describe planned code as implemented, or list a file/symbol that does not exist.
- When a function or feature is renamed, moved, split, or removed, update its record in the same PR. Remove obsolete locations only after confirming the old path/symbol is no longer active; identify intentionally retained legacy code as legacy.
- Keep records concise and navigational; put detailed design/behavior documentation in the appropriate feature document when needed, and link to it from this index.
- Suggested record format: `| `path/to/file` — `functionName()` | Purpose; caller/route; important related files and tests |`.

- Update this index in the same PR whenever a change adds, removes, renames or materially relocates a route, module, API family, migration, workflow or important entry point.
- Keep the quick lookup and detailed file map consistent.
- For every new feature, document its user-facing route/view, UI entry file, main symbols/components, CSS, translations, API/backend module, database migration/RPC and tests.
- When a file has multiple responsibilities, describe only the relevant responsibility and point to the symbols/sections that prove it.
- Remove stale paths only after confirming they no longer exist on the target branch; distinguish legacy routes/assets from active routes.
- Refresh the repository tree and relevant source files from the target branch before changing this map. Do not rely on this snapshot's file counts or cached paths.
- Keep this index navigational. Detailed implementation rules and owner approvals remain in Sections 1–12 above.

## 13.16 Audiobooks — YouTube parts and listening progress

**Feature scope:** Audiobooks are a separate Library book type. Existing PDF books and the protected PDF reader remain unchanged.

| Path | Responsibility / entry point |
|---|---|
| `frontend/public/marketplace/index.html` — `#bookDrawer`, `#audiobookPlayerDrawer` | Admin book drawer selects PDF or audiobook, accepts a cover and ordered YouTube parts; compact player drawer contains one book's playlist and playback controls. |
| `frontend/public/marketplace/index.html` + `app.js` — `.book-type-tabs` (`[data-book-type-pick]`), `renderBookDrawer()` | Decision 2026-12-21 (owner): the post drawer opens with two tabs at the top, «សៀវភៅ PDF» | «សៀវភៅជាសំឡេង» (segmented control, styles `#bookDrawer .book-type-tab*` at the end of `style.css`). A tab sets the hidden `#bookType` select and fires `change`; `renderBookDrawer()` marks the active tab and, when editing (type locked), disables the other tab. Third tab «⚙️ KHQR និងការទូទាត់» (`[data-book-khqr-open]`, decision 2026-12-21, owner: «ដាក់វាចូលក្នុង tab») shows the KHQR settings **inside the post drawer**: `bookDrawerSetTab('khqr' | 'form')` in `app.js` (`#bookDrawer.is-khqr-tab` hides the post fields and footer) moves the existing `#libraryPaymentSettingsForm` into `#bookKhqrMount` with `window.mountLibraryKhqrSettings()` and puts it back with `window.restoreLibraryKhqrSettings()` (`library-payment.js`) when another tab is chosen, the drawer closes, or the Library Admin drawer opens; same form, same `PUT /api/admin/library/payment-settings`. `openLibraryAdminSettingsDrawer(opener, tab)` also accepts an optional start tab. It replaces the old «⚙️ កំណត់ KHQR និងការទូទាត់» link (`#bookAccessAdminOpen`, removed) under Free/Paid. PDF tab shows cover, «ក្របក្នុងសៀវភៅ» and the PDF language slots; audiobook tab shows cover, title and the Part list only. `.book-field` / `.book-audio-fields` use `:not([hidden])` so `hidden` really hides them. |
| `frontend/public/marketplace/app.js` — `renderBookAudioParts()`, `saveBookDraft()` | Admin audiobook form and save flow. The `#bookAudioParts` click handler redraws the Part list only for «＋ បន្ថែម Part» / «ដកចេញ» (fix 2026-12-21: redrawing on every click replaced the input just tapped, so typing / Backspace went nowhere); after adding, focus moves to the new Part title. New audiobooks use `PUT /api/admin/library/books/:id/audiobook`. |
| `frontend/public/marketplace/app.js` — `openAudiobook()`, `bindAudiobookPlayer()`, `audioSaveProgress()` | Opens the YouTube IFrame API player, navigates ordered parts, and saves/resumes the current part and timestamp. Logged-in progress syncs to the account; signed-out free listening falls back to this browser. |
| `frontend/public/marketplace/style.css` — audiobook styles at end of file | Scoped upload-part and responsive right-side player drawer styling; uses theme variables. |
| `backend/library.js` — `registerLibraryRoutes()` audiobook routes | Admin saves validated YouTube parts; authenticated users load/save account progress with the existing `library_has_book_access` entitlement check. |
| `supabase/migrations/20261220100000_library_audiobooks.sql` | Adds `library_books.content_type`, ordered YouTube part records, and one account-scoped current listening position per book. Owner runs this SQL in Supabase before using the audiobook backend. |

**Access control:** Public book listings include YouTube parts only for free audiobooks. Paid audiobook parts are returned only by the authenticated audiobook endpoint after `library_has_book_access` confirms entitlement; account progress reads/writes use the same check. Keep the part table inaccessible to `anon` and `authenticated` SQL roles.

**Operational notes:** YouTube playback requires network access to YouTube and its IFrame API. The cover continues through the existing Telegram upload pipeline. The player drawer intentionally does not display a large book cover or a list of other books. Do not modify the existing PDF reader when extending audiobook behavior.

- 2026-12-22 (owner «នៅលើphone អត់ស្អាតសោះ»): phone product page (`k24DetailHtml({ specGrid: true })`, products only) shows «លក្ខណៈបច្ចេកទេស» as 2-column soft boxes (name small on top, value bold, no «៖») and «ការពិពណ៌នា» as its own section with its own heading (hidden when empty); jobs and property keep the one description list. Styles: block «Phone product page» at the end of `style.css`.
- 2026-12-22: Action feedback v2 (owner «ការរចនាប្រតិកម្មមិនទាន់ទំនើប», demo approved «អនុញ្ញាត»; same in 7inOne and Houtly): busy = the label fades and a thin gradient arc spins in the button's own colour (width stays); done = a green disc pops in and its white ✓ draws itself with a soft green ring, and the table/list row the button sits in (`tr`, `[data-ux-row]`, `.inv-row`) glows green and fades (`uxDone` calls `uxFlash`); failed = short shake with a red tint. `toast()` stacks up to 3 (newest on top) instead of replacing, has a coloured icon disc, a 2.5px countdown bar (3.2s, errors 4.8s) that pauses on hover, a light spring in (from the right on PC) and slides out; reduced motion: no animation, timed close. Block «Action feedback v2» at the end of `style.css`.
