-- «បណ្ណាល័យ» library page (#library): one book can have up to three language versions (km / en / zh).
-- Book text never lives in the database: each language's Word file is split into small chunks that are
-- stored in the Telegram storage channel; the database keeps only Telegram file_ids and a chapter manifest.
-- First step: only shops owned by an Admin (e.g. AURORA Computer · A001) may post books.
-- Only the backend (service role) reads and writes these tables.

create table if not exists public.library_books (
  id uuid primary key default gen_random_uuid(),
  vendor_id uuid not null references public.vendors(id) on delete cascade,
  author text not null default '' check (char_length(author) <= 120),
  cover_file_id text,                      -- Telegram file_id of the cover (WEBP), served through the media proxy
  cover_message_id text,
  color_index smallint not null default 0 check (color_index between 0 and 11),
  -- shelf the book stands on in the library (the sign on each block of shelves)
  category text not null default 'other' check (category in ('novel', 'story', 'kids', 'education', 'history', 'business', 'technology', 'culture', 'other')),
  status text not null default 'draft' check (status in ('draft', 'published', 'hidden')),
  created_by uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index if not exists library_books_status_idx on public.library_books(status, updated_at desc);
create index if not exists library_books_vendor_idx on public.library_books(vendor_id);

create table if not exists public.library_book_versions (
  id uuid primary key default gen_random_uuid(),
  book_id uuid not null references public.library_books(id) on delete cascade,
  lang text not null check (lang in ('km', 'en', 'zh')),
  title text not null check (char_length(title) between 1 and 160),
  -- [{ "t": chapter title, "c": chunk index, "w": word count }]
  chapters jsonb not null default '[]'::jsonb,
  -- [{ "file_id": Telegram file_id, "message_id": "...", "bytes": gzip size }]
  chunks jsonb not null default '[]'::jsonb,
  word_count integer not null default 0 check (word_count >= 0),
  source_file_id text,                     -- original .docx kept in Telegram as a backup; never sent to readers
  source_message_id text,
  revision integer not null default 1,     -- bumped on every replacement; part of chunk URLs so caches stay correct
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),
  unique (book_id, lang)
);
create index if not exists library_book_versions_book_idx on public.library_book_versions(book_id);

alter table public.library_books enable row level security;
alter table public.library_book_versions enable row level security;
