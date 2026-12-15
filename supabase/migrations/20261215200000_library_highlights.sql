-- «សៀវភៅ» highlights: each signed-in reader's own marker strokes on a book page (decision 2026-12-15).
-- One row per reader, book, language and page; strokes = [{ c: colour, o: strength 20–75, p: [x, y, …] }]
-- in page units (0–1). Only the backend (service role) reads and writes this table; a reader gets only their own rows.

create table if not exists public.library_highlights (
  user_id uuid not null references auth.users(id) on delete cascade,
  book_id uuid not null references public.library_books(id) on delete cascade,
  lang text not null check (lang in ('km', 'en', 'zh')),
  page integer not null check (page >= 0 and page < 5000),
  strokes jsonb not null default '[]'::jsonb check (jsonb_typeof(strokes) = 'array'),
  updated_at timestamptz not null default now(),
  primary key (user_id, book_id, lang, page)
);
create index if not exists library_highlights_book_idx on public.library_highlights (book_id);

alter table public.library_highlights enable row level security;
revoke all on public.library_highlights from anon, authenticated;
