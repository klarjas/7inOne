-- Audiobook parts and account-synced playback progress.
-- Existing PDF books and library_reading_progress remain unchanged.
alter table public.library_books
  add column if not exists content_type text not null default 'pdf'
  check (content_type in ('pdf', 'audiobook'));

create table if not exists public.library_audiobook_parts (
  id uuid primary key default gen_random_uuid(),
  book_id uuid not null references public.library_books(id) on delete cascade,
  part_number integer not null check (part_number between 1 and 1000),
  title text not null default '' check (char_length(title) <= 160),
  youtube_url text not null check (char_length(youtube_url) <= 2048),
  youtube_video_id text not null check (youtube_video_id ~ '^[A-Za-z0-9_-]{11}$'),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (book_id, part_number),
  unique (id, book_id)
);

create index if not exists library_audiobook_parts_book_order_idx
  on public.library_audiobook_parts (book_id, part_number);

create table if not exists public.library_audiobook_progress (
  user_id uuid not null references auth.users(id) on delete cascade,
  book_id uuid not null references public.library_books(id) on delete cascade,
  part_id uuid not null,
  position_seconds integer not null default 0 check (position_seconds >= 0),
  updated_at timestamptz not null default now(),
  primary key (user_id, book_id),
  constraint library_audiobook_progress_part_book_fk
    foreign key (part_id, book_id)
    references public.library_audiobook_parts(id, book_id)
    on delete cascade
);

create index if not exists library_audiobook_progress_user_updated_idx
  on public.library_audiobook_progress (user_id, updated_at desc);

alter table public.library_audiobook_parts enable row level security;
alter table public.library_audiobook_progress enable row level security;
revoke all on public.library_audiobook_parts from anon, authenticated;
revoke all on public.library_audiobook_progress from anon, authenticated;
grant all on public.library_audiobook_parts to service_role;
grant all on public.library_audiobook_progress to service_role;
