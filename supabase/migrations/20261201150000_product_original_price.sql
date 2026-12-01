-- Optional "original price" (before discount). When it is higher than price,
-- the product shows a strikethrough price and a -% badge, and can appear in
-- the home page «បញ្ចុះតម្លៃ» (deals) block.
alter table public.products
  add column if not exists original_price numeric(12,2);

alter table public.products
  drop constraint if exists products_original_price_check;
alter table public.products
  add constraint products_original_price_check check (original_price is null or original_price >= 0);

create index if not exists products_discount_idx
  on public.products (status)
  where original_price is not null;
