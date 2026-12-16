-- Account-only reading position for the Books reader.
-- One latest position per account and book; progress is shared across the user's devices.
create table if not exists public.library_reading_progress (
  user_id uuid not null references auth.users(id) on delete cascade,
  book_id uuid not null references public.library_books(id) on delete cascade,
  lang text not null check (lang in ('km', 'en', 'zh')),
  page integer not null check (page >= 0 and page < 5000),
  pct numeric(6,5) not null default 0 check (pct >= 0 and pct <= 1),
  updated_at timestamptz not null default now(),
  primary key (user_id, book_id)
);

create index if not exists library_reading_progress_user_updated_idx
  on public.library_reading_progress (user_id, updated_at desc);

alter table public.library_reading_progress enable row level security;
revoke all on public.library_reading_progress from anon, authenticated;
