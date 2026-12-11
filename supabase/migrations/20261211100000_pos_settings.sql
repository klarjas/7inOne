-- Persistent POS settings and category metadata.
-- Run after 20261209120000_pos_sales.sql.
alter table public.inventory_items
  add column if not exists subcategory text;

create index if not exists inventory_items_vendor_category_subcategory_idx
  on public.inventory_items(vendor_id, category, subcategory)
  where not archived;

create table if not exists public.pos_settings (
  vendor_id uuid primary key references public.vendors(id) on delete cascade,
  shop_subtitle text not null default '',
  display_style text not null default 'image-custom'
    check (display_style in ('dropdown','image-custom','list')),
  logo_preset text,
  categories jsonb not null default '[]'::jsonb
    check (jsonb_typeof(categories) = 'array'),
  updated_at timestamptz not null default now()
);

alter table public.pos_settings enable row level security;
revoke all on public.pos_settings from public, anon, authenticated;
grant all on public.pos_settings to service_role;
