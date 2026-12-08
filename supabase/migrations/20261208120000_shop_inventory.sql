-- Private shop inventory («ស្តុក») for verified shops. Never shown publicly; only the backend reads/writes.
-- Locations (shop, warehouse…), items, stock per location, and a movement log for every change.
-- actor_id on every movement is ready for shop team members (later PR).

create table if not exists public.inventory_locations (
  id uuid primary key default gen_random_uuid(),
  vendor_id uuid not null references public.vendors(id) on delete cascade,
  name text not null,
  sort_order int not null default 0,
  created_at timestamptz not null default now()
);
create index if not exists inventory_locations_vendor_idx on public.inventory_locations(vendor_id);

create table if not exists public.inventory_items (
  id uuid primary key default gen_random_uuid(),
  vendor_id uuid not null references public.vendors(id) on delete cascade,
  name text not null,
  sku text,
  barcode text,
  category text,
  cost_price numeric(12,2),
  sell_price numeric(12,2),
  low_stock_at int not null default 0 check (low_stock_at >= 0),
  supplier text,
  note text,
  image_file_id text,
  image_message_id text,
  image_url text,
  product_id uuid references public.products(id) on delete set null,
  archived boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists inventory_items_vendor_idx on public.inventory_items(vendor_id) where not archived;
-- One barcode / SKU per shop (empty values allowed many times).
create unique index if not exists inventory_items_vendor_barcode_uidx on public.inventory_items(vendor_id, barcode) where barcode is not null and barcode <> '' and not archived;
create unique index if not exists inventory_items_vendor_sku_uidx on public.inventory_items(vendor_id, lower(sku)) where sku is not null and sku <> '' and not archived;

create table if not exists public.inventory_levels (
  item_id uuid not null references public.inventory_items(id) on delete cascade,
  location_id uuid not null references public.inventory_locations(id) on delete cascade,
  on_hand int not null default 0 check (on_hand >= 0),
  unavailable int not null default 0 check (unavailable >= 0),
  updated_at timestamptz not null default now(),
  primary key (item_id, location_id)
);
create index if not exists inventory_levels_location_idx on public.inventory_levels(location_id);

create table if not exists public.inventory_movements (
  id bigint generated always as identity primary key,
  vendor_id uuid not null references public.vendors(id) on delete cascade,
  item_id uuid not null references public.inventory_items(id) on delete cascade,
  location_id uuid not null references public.inventory_locations(id) on delete cascade,
  delta int not null,
  on_hand_after int not null,
  reason text not null check (reason in ('in','out','adjust','sale','import','initial')),
  note text,
  actor_id uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now()
);
create index if not exists inventory_movements_item_idx on public.inventory_movements(item_id, created_at desc);
create index if not exists inventory_movements_vendor_idx on public.inventory_movements(vendor_id, created_at desc);

-- Change stock in one step: lock the row, refuse to go below zero, write the log.
create or replace function public.inventory_apply_movement(
  p_vendor uuid, p_item uuid, p_location uuid, p_delta int, p_reason text, p_note text, p_actor uuid
) returns int
language plpgsql
as $$
declare
  current_qty int;
  next_qty int;
begin
  if not exists (select 1 from public.inventory_items where id = p_item and vendor_id = p_vendor and not archived) then
    raise exception 'inventory_item_not_found';
  end if;
  if not exists (select 1 from public.inventory_locations where id = p_location and vendor_id = p_vendor) then
    raise exception 'inventory_location_not_found';
  end if;
  insert into public.inventory_levels (item_id, location_id, on_hand) values (p_item, p_location, 0)
    on conflict (item_id, location_id) do nothing;
  select on_hand into current_qty from public.inventory_levels
    where item_id = p_item and location_id = p_location for update;
  next_qty := current_qty + p_delta;
  if next_qty < 0 then
    raise exception 'inventory_not_enough_stock';
  end if;
  update public.inventory_levels set on_hand = next_qty, updated_at = now()
    where item_id = p_item and location_id = p_location;
  if p_delta <> 0 then
    insert into public.inventory_movements (vendor_id, item_id, location_id, delta, on_hand_after, reason, note, actor_id)
      values (p_vendor, p_item, p_location, p_delta, next_qty, p_reason, nullif(btrim(coalesce(p_note, '')), ''), p_actor);
  end if;
  update public.inventory_items set updated_at = now() where id = p_item;
  return next_qty;
end;
$$;

alter table public.inventory_locations enable row level security;
alter table public.inventory_items enable row level security;
alter table public.inventory_levels enable row level security;
alter table public.inventory_movements enable row level security;
revoke all on public.inventory_locations, public.inventory_items, public.inventory_levels, public.inventory_movements from public, anon, authenticated;
grant all on public.inventory_locations, public.inventory_items, public.inventory_levels, public.inventory_movements to service_role;
revoke all on function public.inventory_apply_movement(uuid, uuid, uuid, int, text, text, uuid) from public, anon, authenticated;
grant execute on function public.inventory_apply_movement(uuid, uuid, uuid, int, text, text, uuid) to service_role;
