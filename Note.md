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
7. Open a PR and provide review evidence, including required screenshots for UI changes.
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

### No blinking, jumping, or scroll resets
- Never set page-wide `html{scroll-behavior:smooth}`; use JS smooth scrolling only for specific requested actions (e.g. back-to-top).
- Back/Forward must restore the exact previous page position immediately: `showView()` saves each view's scroll (`viewScroll`, `history.scrollRestoration = 'manual'`) and restores it in the same frame; add `.is-restored` to avoid fade-in. Do not scroll to top or replay animations on history navigation.
- Entrance animations must not replay every time a hidden view becomes visible. Play fade-ins once only (e.g. `img-shown`, `home-revealed`, product cards `cd-shown`) or not at all when returning.
- Test history stability: open a page, scroll to the bottom, open an item, press Back, and capture about 10 consecutive screenshots; every frame should remain stable.
- Returning to a page still in memory (e.g. product → Back → same category) should show the existing view again; do not reopen it, reset filters, reload, or re-render.
- Do not rebuild a list with `innerHTML` when its data has not changed; preserve loaded `<img>` nodes (see `homeSetHtml`) so photos do not reload or blink.
- Background saves (view counts, «បានមើល», presence, autosave) use `{ silent: true }`. Navigation-only taps (cards, links, logo, menus) never show ✓ / spinner (`UX_NAV`).

## 6. Phone, PC, themes, and screenshots

- Build every change for phones as well as PC. Phone UI should feel like a real mobile app (e.g. swipe rows with scroll-snap, bottom bars, large touch targets, `:active` feedback instead of hover).
- Phone and PC layouts are intentionally different; do not merely shrink the desktop layout. Keep content order consistent while designing for each screen.
- Every UI PR must include screenshots for PC and phone (e.g. 390×844), in both light/colorful and dark themes.
- Before the first Khmer screenshot in a session, install screenshot fonts from the repository:
  `mkdir -p ~/.local/share/fonts && cp docs/fonts/*/*.ttf ~/.local/share/fonts/ && fc-cache -f`
  These fonts are for screenshots only; the site does not load them.

## 7. Frontend, backend, CSS, and translations

### Code locations
- Frontend SPA: `frontend/public/marketplace/` (`index.html`, `app.js`, `style.css`, `theme.css`, `category-page.css`, `mobile-responsive.css`).
- Backend: `backend/server.js` (Express + Supabase).

### CSS
- `style.css` contains many legacy rules. Add new rules as a block at the **end** of `style.css` with enough specificity (e.g. `html body #view-product …`) instead of scattering new rules through the file. Inspect the cascade first and avoid duplicate/conflicting patches. If an old rule wins, prefer fixing or narrowing that old rule at its source (e.g. make it apply only in the state where it is needed), or use a properly scoped/more specific selector or a property the old rule does not touch.
- **Never use `!important`** in new CSS, changed CSS, or inline styles. Existing `!important` rules may be narrowed or removed when the touched code requires it. Do not use `!important` to override another rule.

### Translation (always)
- Supported languages: Khmer (`km`), English (`en`), Simplified Chinese (`zh-CN`).
- Write UI text in Khmer and provide every new user-facing string in English and Chinese too.
- Add each exact text to `MARKETPLACE_UI_MESSAGES` in `app.js`, using the shape `"ខ្មែរ": { 'zh-CN': "中文", en: "English" }`. This includes visible text, `aria-label`, `title`, `placeholder`, toasts, and server error messages shown to users.
- Every entry must include both `en` and `'zh-CN'`, including entries keyed by an English server message (e.g. `"Item not found.": { km: "…", 'zh-CN': "…", en: "Item not found." }`). One missing translation can make the language switcher refuse English/Chinese for everyone.
- Numeric/dynamic text (e.g. «នៅសល់ 5», «3 ការវាយតម្លៃ») needs a regex entry in `MARKETPLACE_MESSAGE_PATTERNS`.
- `npm run check` runs `scripts/check-i18n.mjs` to validate completeness.
- Before opening a PR, switch the language selector to English and Chinese and check new screens; no Khmer should remain except user-generated content (names, comments, titles).

## 8. Database and SQL handoff

- Migrations live in `supabase/migrations/` and are not applied automatically. The owner runs each new migration file in the Supabase SQL Editor.
- Always tell the owner the migration filename and whether it must run before or after deploying the backend.
- When a migration is authorized and created, paste its complete SQL in one ready-to-copy code block in chat when opening the PR and again after merge, together with the filename.
- Stock semantics: `stock` is an in-stock flag (1 = មានស្តុក, 0 = អស់ស្តុក, set by the seller). `stock_quantity` is optional (`NULL` = unlimited). Checkout only decrements a set quantity.

## 9. Testing and review

- Run `npm run check` where applicable.
- For frontend browser testing, serve `frontend/public` with `python3 -m http.server 8765` and use Playwright, mocking `/api/**`.
- Put test images in `frontend/public/_gtest/` and remove them before committing.
- For UI PRs, provide the required PC/phone and light/dark screenshots. Use Khmer screenshot fonts as described above.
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
