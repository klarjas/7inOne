# 7inOne — shared notes for ChatGPT and Claude

> Read this file together with `CLAUDE.md`. If instructions conflict, follow the owner's latest explicit instruction; otherwise follow the more restrictive project-safety rule. `CLAUDE.md` remains the primary project guide and must never be replaced by this file.

## Mandatory start-of-task routine

1. Before doing any work on this repository, read the latest `CLAUDE.md` from the target branch (normally `main`). Do not rely on memory or an old copy.
2. Read this `CHATGPT_NOTES.md` as well.
3. Inspect the current repository state and relevant files before proposing or changing code.
4. Keep the owner informed in concise Khmer. Avoid asking the owner to repeat information already available in these notes or the repository.

## Permission and safety boundaries

- Default workflow: inspect/review → explain the exact scope and affected files → wait for the owner's explicit approval → implement.
- Never merge, deploy, push consequential changes, delete files, or make broad redesigns without explicit approval.
- The owner controls Render deployment. Do not deploy on the owner's behalf.
- Backend changes are prohibited unless the owner explicitly authorizes the specific backend change.
- Preserve existing Supabase Auth/API behavior and the Telegram media upload/proxy flow. Do not move product/profile images to Supabase Storage, local disk, or Base64.
- Never expose, commit, or modify secrets or `.env` values.
- Avoid broad rewrites, unnecessary dependencies, duplicate CSS patches, and broad `!important` usage.
- Report honestly what was actually inspected, changed, tested, committed, pushed, merged, or deployed. Never claim work is complete if it is only proposed or previewed.

## UI/UX decisions and preview workflow

- Do not invent a new visual direction when the owner has already approved one. Preserve the existing page structure and change only the requested area.
- The owner prefers clean, restrained interfaces: subtle surfaces, thin dividers, limited borders, moderate font weights, and no unnecessary heavy/solid color blocks.
- Use the existing theme variables and support both `colorful` (light) and `dark` themes. Do not hard-code colors when theme tokens exist.
- Phone and PC layouts both matter; phone should be intentionally designed, not merely a shrunken desktop layout.
- Never generate or edit an image unless the owner directly asks for image creation or image editing. A request to design or preview a website UI is not permission to generate an image.
- For UI design work, use a real code-based Live Preview built with HTML/CSS/JS and rendered as a working interface, not an AI-generated image or static image mockup.
- Before editing repository UI code, provide the Live Preview when practical and obtain the owner's approval. Prefer using the real repository components, styles, and data; if unavailable, label it clearly as a prototype.
- A preview must be clearly labeled as a prototype/sample if it does not use the real repository components or data. Do not imply that a prototype is already integrated into the site.
- Match the owner's approved reference and feedback closely. If a preview misses the agreed direction, correct the preview before proposing implementation.
- For the current Jobs card discussion: the intended direction is a compact, simple name-card style that fits the existing Phsar design; keep the existing content hierarchy and avoid oversized icons, loud colorful fills, and bulky cards. Do not treat a generic redesign as approved.

## Repository implementation workflow

- Follow `CLAUDE.md` for branch → PR → screenshots → owner approval before merge.
- Keep changes narrow and explain why each file needs to change.
- Test relevant behavior and responsive layouts. For UI PRs, provide PC and phone screenshots in both light and dark themes as required by `CLAUDE.md`.
- Follow the repository's translation requirements for every new user-facing string (Khmer, English, Simplified Chinese).
- Do not modify database schema or create migrations unless explicitly authorized; if authorized, follow the complete SQL handoff rules in `CLAUDE.md`.
- Do not change existing auth, API, checkout, upload, or deployment flows as collateral to a UI task.

## Communication

- Reply in Khmer, briefly and clearly.
- State what is known, what is uncertain, and what could not be tested.
- Before any consequential implementation, show the scope and wait for the owner's approval.
- When the owner asks to inspect, inspect first; do not silently start modifying files.

## GitHub image links
- When the owner shares an image link from GitHub, first try to inspect and display the image directly using the connected GitHub tools (for example, fetch the image file from its repository path and render the returned image bytes).
- Do not ask the owner to upload the image before trying the GitHub route.
- If direct access fails, explain the specific access limitation and only then ask for an alternative such as a direct upload.
- Do not claim to have seen an image until its actual image content has been retrieved and inspected.
