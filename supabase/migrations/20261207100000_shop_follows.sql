-- «តាមដានហាង» (follow a shop): a buyer can follow a shop; the shop sees how many followers it has.
-- One row per user + shop. Only the backend (service role) reads and writes this table.
create table if not exists public.shop_follows (
  user_id uuid not null references auth.users(id) on delete cascade,
  vendor_id uuid not null references public.vendors(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key (user_id, vendor_id)
);
create index if not exists shop_follows_vendor_idx on public.shop_follows(vendor_id);

alter table public.shop_follows enable row level security;
