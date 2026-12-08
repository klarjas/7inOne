-- 1) Seller verification: three documents instead of one.
--    { "owner_with_id": {...}, "id_card": {...}, "shop_front": {...} }
--    each value: { "file_id", "message_id", "mime_type", "uploaded_at" } (Telegram references).
--    The name contains "telegram" so the API strips it from every public vendor payload.
alter table public.vendors
  add column if not exists verification_telegram_files jsonb not null default '{}'::jsonb;

-- 2) Public shop IDs use Latin letters only.
--    The first letter of a Khmer store name gave IDs like «ព005»; use «S» instead.
create or replace function public.assign_public_shop_id()
returns trigger
language plpgsql
as $$
declare
  prefix text := upper(left(btrim(coalesce(new.store_name, '')), 1));
begin
  if new.public_shop_id is null or btrim(new.public_shop_id) = '' then
    if prefix !~ '^[A-Z]$' then
      prefix := 'S';
    end if;
    new.public_shop_id := prefix || lpad(nextval('public.vendor_shop_id_seq')::text, 3, '0');
  end if;
  return new;
end;
$$;

-- Fix existing IDs that start with a non-Latin letter (keeps the number when it is free).
do $$
declare
  r record;
  candidate text;
begin
  for r in
    select id, public_shop_id from public.vendors
    where public_shop_id is not null and public_shop_id !~ '^[A-Za-z0-9]+$'
  loop
    candidate := 'S' || coalesce(nullif(substring(r.public_shop_id from '[0-9]+$'), ''), lpad(nextval('public.vendor_shop_id_seq')::text, 3, '0'));
    while exists (select 1 from public.vendors where public_shop_id = candidate and id <> r.id) loop
      candidate := 'S' || lpad(nextval('public.vendor_shop_id_seq')::text, 3, '0');
    end loop;
    update public.vendors set public_shop_id = candidate where id = r.id;
  end loop;
end;
$$;
