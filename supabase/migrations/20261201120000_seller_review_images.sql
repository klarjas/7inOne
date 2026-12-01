-- Photos attached to a buyer's seller review (up to 5 per review).
-- Images are stored like product images (Telegram file + media proxy URL).
-- Only the server (service role) reads and writes this table; the public sees
-- the photos through GET /api/vendors/:id/ratings.

create table if not exists public.seller_review_images (
  id uuid primary key default gen_random_uuid(),
  review_id uuid not null references public.seller_reviews(id) on delete cascade,
  file_id text not null,
  telegram_message_id bigint,
  image_url text not null,
  sort_order integer not null default 0 check (sort_order between 0 and 4),
  created_at timestamptz not null default now()
);

create index if not exists seller_review_images_review_idx
  on public.seller_review_images(review_id, sort_order);

alter table public.seller_review_images enable row level security;
