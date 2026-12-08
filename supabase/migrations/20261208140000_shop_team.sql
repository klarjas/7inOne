-- Shop team for «ស្តុក»: the owner invites people with a link and sets what each one may do.
-- The owner is not stored here (vendors.user_id); members are. Only the backend reads/writes.
--   permissions: stock_view, stock_edit, product_edit, product_delete, cost_view, locations, team
--   locations:   null = every location; otherwise the inventory_locations ids this member may use
--   status:      invited (link not used yet) → active
create table if not exists public.shop_members (
  id uuid primary key default gen_random_uuid(),
  vendor_id uuid not null references public.vendors(id) on delete cascade,
  user_id uuid references auth.users(id) on delete cascade,
  role text not null default 'seller' check (role in ('manager','stock','seller','custom')),
  permissions text[] not null default '{stock_view}',
  locations uuid[],
  status text not null default 'invited' check (status in ('invited','active')),
  invite_code text unique,
  invite_expires_at timestamptz,
  label text,
  invited_by uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now(),
  accepted_at timestamptz
);
create index if not exists shop_members_vendor_idx on public.shop_members(vendor_id);
create index if not exists shop_members_user_idx on public.shop_members(user_id) where status = 'active';
-- One membership per person per shop.
create unique index if not exists shop_members_vendor_user_uidx on public.shop_members(vendor_id, user_id) where user_id is not null;

alter table public.shop_members enable row level security;
revoke all on public.shop_members from public, anon, authenticated;
grant all on public.shop_members to service_role;
