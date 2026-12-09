# POS System

## Routes
- `/pos/`: authenticated shop POS terminal.
- `/pos/demo/`: isolated in-browser sample data; it never calls the POS API.

## Backend API
- `GET /api/pos/bootstrap`: shop locations, inventory products, prices and available quantities.
- `POST /api/pos/checkout`: transactional sale creation; server reads trusted product prices and atomically updates inventory.
- `GET /api/pos/sales`: latest 100 sales, scoped to shop and assigned locations.
- `POST /api/pos/sales/:id/verify-qr`: owner/manager manual QR payment confirmation.
- `POST /api/pos/sales/:id/cancel-pending`: owner/manager cancellation of a pending QR sale; restores its stock.
- `GET /api/pos/reports`: paid sales, totals by currency, best sellers, and gross profit only when cost-view permission is present.

All endpoints require a Supabase access token. Shop membership is resolved server-side. Client-supplied vendor IDs and prices are not trusted. A member is restricted to their assigned inventory locations. POS uses the existing inventory tables and records every checkout/cancel movement in `inventory_movements`.

## Database migration
Apply `supabase/migrations/20261209120000_pos_sales.sql` in Supabase SQL Editor after:
1. `20261208120000_shop_inventory.sql`
2. `20261208140000_shop_team.sql`
3. `20261209100000_inventory_ledger_transfers.sql`

Apply the migration before deploying the backend. It creates POS sale, line and payment tables, denies direct client access with RLS, and grants the transactional RPCs to `service_role`.

## Checkout rules
- The RPC validates shop ownership, active inventory, location, selling price and available quantity under row locks.
- A per-shop idempotency key prevents duplicate sale submission.
- USD is the inventory base price. KHR checkout stores the exchange-rate snapshot (UI default 4,100 KHR/USD, editable per checkout) and snapshots converted receipt prices.
- Cash sales are marked paid immediately. QR sales remain pending until the owner/manager verifies the payment through the dashboard. No bank/payment-provider API is connected in this implementation.
- Pending QR sales reserve stock by decrementing it at checkout. Cancelling a pending sale restores the stock and writes a `return_in` movement.
- Demo data is local to the browser and cannot read or mutate shop inventory.

## Current scope / follow-up
The core terminal, cart, cash/QR state, KHR conversion, receipt print layout, sales list, QR manual verification, cancellation API, and basic reports are included. Bank QR integration, customer accounts/credit, partial returns/refunds, cash drawer opening/closing, offline synchronization, receipt branding settings, and report exports require a separate implementation before POS should be marketed as a complete commercial system.
