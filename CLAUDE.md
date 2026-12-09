# 7inOne – notes for Claude

## Talking with the owner
- Reply in **Khmer** (ខ្មែរ). Keep it short and clear.
- Workflow: make a branch → open a PR → show screenshots (light **and** dark theme) → ask
  «តើឲ្យខ្ញុំ merge ដែរឬទេ?». Merge only when the owner says **merge**.

## Images
- **Every uploaded image goes to Telegram.** Use `uploadToTelegram()` in `backend/server.js`
  and save only `file_id`, `telegram_message_id` and `image_url: mediaProxyUrl(fileId)`.
  Never store images in Supabase Storage, on disk, or as base64 in the database.
- Validate with `imageUploadError(file, maxBytes)` (JPG / PNG / WEBP only).

## Design taste (important)
- The owner does **not** like heavy / bold / solid styles («ដិត»):
  no solid blue or dark buttons, no thick or messy borders, no bold everywhere.
- Prefer: light tints (`--theme-accent-soft` background + `--theme-accent` text),
  plain text, thin dividers, few borders, font-weight 500–600.
- **Main buttons** (submit / create / save) use the outline style of «បង្កើតគណនី» (`#authSubmit`):
  transparent background, `1px solid var(--theme-accent)`, accent text, radius 12px, height 44px,
  weight 600; `--theme-accent-soft` only on `:active` (tap). Never a solid or gradient fill.
- **Hover changes colour only** (text / icon → `--theme-accent`): never add a background, border,
  outline or shadow on `:hover`. Keep `:focus-visible` outlines for keyboard users.
- **States and small labels have no background** (e.g. «✓ មានក្នុងកន្ត្រក», «អស់ស្តុក», badges): plain
  accent / muted text with an icon. Do not add a tinted fill (`--theme-accent-soft`) behind them.
- **Do not wrap things in bordered boxes/cards by default** — it looks cluttered («ស្អេកស្អាស»).
  Use real-app patterns instead: segmented controls (grey track + white pill) for choices,
  plain list rows with thin dividers, spacing and soft background tints to group content.
- Overlay controls on photos/videos: see-through "glass"
  (`rgba(255,255,255,.14)` + `backdrop-filter: blur`).
- Short labels: e.g. «ឆាត», «មានស្តុក / អស់ស្តុក» (put the full text in `aria-label` / `title`).
- Everything must look right in both themes: `html[data-theme="colorful"]` (light) and
  `html[data-theme="dark"]`. Use the `--theme-*` CSS variables, never hard-coded colours.
- Product cards everywhere use the standard home card (`productCard`).

## Feedback on every action (every new feature)
- Every action must **react** so the site feels alive: saving, editing, uploading, deleting,
  adding to cart, following, switching tabs. Never let a tap do nothing visible.
- Use the shared helpers in `app.js` (do not invent new ones):
  - Spinner → ✓ / shake: automatic for any `api()` / `apiUploadWithProgress()` call that is not GET,
    on the button that was just pressed (`uxBusy` / `uxDone`). Pass `{ silent: true }` only for
    background calls (polling, autosave).
  - `uxFlash(el or selector)`: soft highlight on the row/card that just changed, after re-render.
  - `await uxRemove(row)`: fade a row out before removing it (delete, unfollow…).
  - `uxIn(el)`: new tab/panel content eases in.
  - Photo upload: add `ux-uploading` to the photo while it uploads (dim + spinner), show the
    new photo in place right away.
  - Cart badge pops by itself when the count grows.
- Keep it light: short animations, colour/tint only, respect `prefers-reduced-motion`.

## No blinking, no jumping (every change)
- Never set `html{scroll-behavior:smooth}` (or any page-wide smooth scroll). Ask for smooth scrolling in JS
  only where it is wanted (e.g. the ↑ back-to-top button).
- Back / Forward must show the page **exactly where it was, at once**: `showView()` saves each view's scroll
  (`viewScroll`, `history.scrollRestoration = 'manual'`) and restores it in the same frame; the view gets
  `.is-restored` (no fade-in). Do not scroll to the top or replay animations on history navigation.
- A CSS entrance animation plays again every time a hidden view is shown again (`display:none` → visible).
  Play fade-ins once only (e.g. `img-shown`, `home-revealed`, product cards `cd-shown`) or not at all when
  coming back. Test it: open a page, scroll to the bottom, open an item, press Back, and take ~10 screenshots in a
  row — every frame must look the same.
- Back to a page that is still in memory (e.g. product → Back → same category): just `showView()` it
  again — do not reopen it (no filter reset, no reload, no re-render).
- Do not rebuild a list with `innerHTML` when its data did not change; keep the already-loaded `<img>` nodes
  (see `homeSetHtml`) so photos never reload or blink.
- Background saves (view counts, «បានមើល», presence, autosave) pass `{ silent: true }`; taps that only open
  something (cards, links, logo, menus) never get the ✓ / spinner (`UX_NAV`).

## Phone and PC (every change)
- Every change must be built for **phones too**, not only PC. On phones it should look and feel
  like a real mobile app (e.g. swipe rows with scroll-snap, bottom bars, large touch targets,
  `:active` feedback instead of hover).
- Phone and PC layouts are **different on purpose**: do not just shrink the PC layout.
  Keep the content order the same, but design each layout for its screen.
- Screenshots for every PR: PC **and** phone (e.g. 390×844), light **and** dark theme.

## Code layout
- Frontend SPA: `frontend/public/marketplace/` (`index.html`, `app.js`, `style.css`,
  `theme.css`, `category-page.css`, `mobile-responsive.css`).
- `style.css` has many legacy rules. Add new rules as a block at the **end** of `style.css`
  with enough specificity (e.g. `html body #view-product …`) instead of editing old rules.
- **Never use `!important`** — not in new CSS, not in changed CSS, not in inline styles, for any
  change from now on. When an old rule wins, fix or narrow that old rule at its source (e.g. make
  it apply only in the state where it is needed), use a more specific selector, or use a property
  the old rule does not touch. Do not "win" with `!important`. (Old `!important` rules already in
  the code may be narrowed or removed when you touch them.)
- Backend: `backend/server.js` (Express + Supabase).

## Translation (always)
- The site has 3 languages: **ខ្មែរ (km)**, **English (en)**, **简体中文 (zh-CN)**.
  Write UI text in Khmer, and **every** new text must also get English and Chinese.
- Add each exact text to `MARKETPLACE_UI_MESSAGES` in `app.js`:
  `"ខ្មែរ": { 'zh-CN': "中文", en: "English" },`
  This covers visible text and `aria-label`, `title`, `placeholder`, toasts and server
  error messages shown to users.
- **Every entry needs both `en` and `'zh-CN'`** — also entries keyed by an English server message
  (`"Item not found.": { km: "…", 'zh-CN': "…", en: "Item not found." }`). One missing text makes the
  language switcher refuse English / 中文 for everyone. `npm run check` runs `scripts/check-i18n.mjs` to catch it.
- Text with numbers (e.g. «នៅសល់ 5», «3 ការវាយតម្លៃ») needs a regex in
  `MARKETPLACE_MESSAGE_PATTERNS`.
- Before opening a PR, switch the language selector to English and 中文 and check the
  new screens: no Khmer text left except user content (names, comments, titles).

## Database
- Migrations live in `supabase/migrations/`. They are **not** applied automatically:
  the owner runs each new file in the Supabase SQL Editor. Always tell the owner which file
  to run, and whether to run it before or after deploying the backend.
- **Always paste the full SQL of every new migration in the chat** (one code block, ready to copy
  into the Supabase SQL Editor), together with the file name, when opening the PR and again after merge.
- Stock: `stock` is an in-stock flag (1 = មានស្តុក, 0 = អស់ស្តុក, set by the seller).
  `stock_quantity` is optional (NULL = unlimited). Checkout only decrements a set quantity.

## Testing
- Serve `frontend/public` with `python3 -m http.server 8765` and test with Playwright,
  mocking `/api/**`. Put test images in `frontend/public/_gtest/` and delete them before
  committing.
- Khmer screenshots need the Khmer fonts. At the start of a session, before the first
  screenshot, install them from the repo (they are for screenshots only, the site does not load them):
  `mkdir -p ~/.local/share/fonts && cp docs/fonts/*/*.ttf ~/.local/share/fonts/ && fc-cache -f`


## Phsar Product Studio (all products and systems)
- Use one centralized **Phsar Product Studio** workflow for every installable or sellable system, not POS alone: POS styles, website templates/systems, Stock Management, and future products/modules.
- Product Studio is a product lifecycle manager, not merely a ZIP upload form. Track upload status, source ZIP/link, extracted folder, GitHub branch/commit, validation/review status, demo URL, product category/subcategory, version history, PR status, approval/rejection, and rollback availability.
- Admin upload flow: upload or register the source ZIP in the Phsar Admin Dashboard → store/reference the source safely in GitHub → run a code-based extraction and validation workflow (GitHub Actions where suitable) → report the exact result and source commit. Prefer free GitHub capabilities and existing hosting; do not add paid AI APIs or paid services without the owner's explicit cost approval.
- ChatGPT does not continuously monitor new dashboard uploads. After an upload, the owner must share its upload ID, GitHub link, commit, or PR in chat so it can be inspected. Never claim automatic AI review or background monitoring that has not actually been implemented.
- For every imported source, inspect the archive structure, README, entry point, dependencies, framework/runtime, UI, existing features, backend/API/auth/data needs, security risks, and build/run requirements before integration. Report missing or unsupported capabilities honestly; do not invent features.
- ZIP safety is mandatory: reject path traversal, unsafe symlinks, unexpected executable content, archive bombs/oversized files, and embedded secrets. Never commit .env files, credentials, tokens, private keys, or user data. Do not execute untrusted imported scripts as part of inspection.
- Preserve the imported product's **original UI 100%** by default: do not redesign or change layout, colours, typography, icons, animations, interactions, button positions, or responsive behaviour. Only make the minimum necessary integration changes to connect existing backend/API/auth/data. If any UI change is unavoidable, stop and explain exactly why and what would change; wait for explicit owner approval before doing it.
- Never overwrite an existing product, style, category, or version during import. Give each import its own isolated folder and version; create a new version or style instead of replacing an existing one. Confirm the proposed product name, main category, subcategory, style, and version with the owner before integrating. Reuse existing categories where appropriate; do not create duplicates or guess.
- Demo/preview must be isolated from production: use test data and test credentials, and do not read, modify, or expose real customer, seller, shop, inventory, order, or payment data. A demo must not silently connect to production APIs or perform real payments.
- Product lifecycle: upload → extract/validate → inspect → propose classification/version → build isolated demo → test → owner reviews and gives feedback → propose fixes → obtain explicit permission before code changes → retest → owner reviews again → open PR → owner explicitly says **Merge** → merge. The owner handles deployment/publication unless they explicitly authorize otherwise.
- Provide a clear revision history and a safe rollback path for each product/version. Rejected or superseded versions remain preserved unless the owner explicitly asks to remove them.
- Dashboard status should distinguish at least: Uploaded, Extracting, Validation Failed, Ready for Review, Demo Ready, Changes Requested, Approved for PR, PR Open, Merged, and Published. Do not label an item Published merely because a PR was merged; verify deployment/publication separately.
- Product Studio applies equally to POS, websites, Stock Management, and all future product systems. Keep products modular and independently versioned; do not mix unrelated product source folders or let one import break another.
- Keep the workflow free-first where practical, but disclose GitHub Actions, hosting, storage, bandwidth, and platform quota limits. Never promise unlimited free usage.
