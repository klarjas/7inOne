# Platform product architecture

## Product hierarchy

- Marketplace is the main platform and storefront: `/marketplace/`.
- POS is a separately routed product: `/pos/`, with its future demo at `/pos/demo/`.
- Website Builder is a separately routed product: `/website/`, with its future demo at `/website/demo/`.
- Marketplace does not have a demo route.

## Brand and URLs

- Product pages read the brand name and tagline from `frontend/src/lib/platform-config.ts`.
- `NEXT_PUBLIC_PLATFORM_BRAND` and `NEXT_PUBLIC_PLATFORM_TAGLINE` can override defaults at build time.
- Product paths are defined in `platformProducts`; pages must use these values rather than hardcoding the current domain.
- Internal links are relative paths, so a domain change does not require changing product route logic.

## Boundaries

- Product pages live under separate Next.js route folders.
- Marketplace's existing public app remains at `frontend/public/marketplace/` and is not moved or rewritten by this foundation change.
- No POS sales API, Website Builder editor, demo data, payment processing, or database tables are created by this scaffold.
- Future POS transactions must use the existing authenticated shop/stock services and must never write stock directly from the browser.
- Demo implementations must use isolated demo data and must not mutate real shop inventory, sales, or payments.

## Current status

The four product routes are available as branded preparation pages. Demo routes clearly state that interactive testing is not enabled yet; they are not presented as working demos.
