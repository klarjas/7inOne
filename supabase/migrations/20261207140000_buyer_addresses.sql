-- Buyer delivery addresses («អាសយដ្ឋាន» in the account): up to 3 per account, one is the default.
-- Checkout fills name, phone, address and note from the chosen one. Only the backend reads/writes this table.
create table if not exists public.buyer_addresses (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  label text not null default 'ផ្ទះ',
  recipient_name text not null,
  phone text not null,
  address text not null,
  note text,
  is_default boolean not null default false,
  created_at timestamptz not null default now()
);
create index if not exists buyer_addresses_user_idx on public.buyer_addresses(user_id);

alter table public.buyer_addresses enable row level security;
revoke all on public.buyer_addresses from public, anon, authenticated;
grant all on public.buyer_addresses to service_role;
