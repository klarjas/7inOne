-- Product tags chosen by the seller when posting (e.g. "សម្រាប់សិស្ស", "Gaming").
-- tags      : the tags as shown on the product page (max 10, set by the API)
-- tags_text : lowercase copy of all tags, kept in step by a trigger, used by search
--             (PostgREST cannot run ILIKE on an array column).

alter table public.products
  add column if not exists tags text[] not null default '{}',
  add column if not exists tags_text text not null default '';

create or replace function public.products_sync_tags_text()
returns trigger
language plpgsql
as $$
begin
  new.tags_text := lower(array_to_string(coalesce(new.tags, '{}'), ' | '));
  return new;
end;
$$;

drop trigger if exists products_sync_tags_text on public.products;
create trigger products_sync_tags_text
  before insert or update of tags on public.products
  for each row execute function public.products_sync_tags_text();

create index if not exists products_tags_gin on public.products using gin (tags);
