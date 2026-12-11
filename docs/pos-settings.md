# POS Settings

The authenticated settings page is available at `/pos/settings/`. It hosts the approved UI from the Testdemo123 prototype and sends the signed-in Supabase access token to the same-origin iframe with `postMessage`; the static prototype does not store shop data in browser local storage.

## Persistence

Apply `supabase/migrations/20261211100000_pos_settings.sql` in the Supabase SQL Editor before enabling the page. This migration:
- creates the service-role-only `pos_settings` table;
- adds `inventory_items.subcategory`;
- adds a shop/category/subcategory lookup index.

The migration is intentionally not applied automatically. Follow the repository's database migration approval procedure.

## API

- `GET /api/pos/settings` reads the authenticated shop's POS identity, category layout, and categories.
- `PATCH /api/pos/settings` saves the shop subtitle, display style, ordered categories, and subcategories. Category renames update existing inventory item category labels; deletion is rejected while products still use that category/subcategory.
- `POST /api/pos/settings/categories/:categoryId/image` uploads a custom category image through the existing Telegram media pipeline.
- `POST /api/pos/settings/logo` uploads a shop logo through the existing Telegram media pipeline.

Settings writes require the shop owner or a member with the `team` permission. Existing POS checkout and inventory movement RPCs are unchanged.

## Display styles

- `dropdown`
- `image-custom`
- `list`

Preset SVGs are served from this directory's `assets/` folder. Custom images retain Telegram file/message IDs and are served through the existing media proxy.
