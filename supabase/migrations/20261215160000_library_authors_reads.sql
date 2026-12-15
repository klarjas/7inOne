-- «សៀវភៅ» books: authors (name + photo, chosen or created when posting a book) and reader counts
-- («សៀវភៅពេញនិយម» = books with the most readers; «អ្នកនិពន្ធពេញនិយម» = authors whose books have the most readers).
-- Photos live in the Telegram storage channel like book covers; the database keeps only the file_id.
-- Only the backend (service role) reads and writes these tables.

create table if not exists public.library_authors (
  id uuid primary key default gen_random_uuid(),
  name text not null check (char_length(btrim(name)) between 1 and 120),
  photo_file_id text,                      -- Telegram file_id (WEBP), served through the media proxy
  photo_message_id text,
  created_by uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create unique index if not exists library_authors_name_key on public.library_authors (lower(btrim(name)));

alter table public.library_books add column if not exists author_id uuid references public.library_authors(id) on delete set null;
alter table public.library_books add column if not exists read_count integer not null default 0 check (read_count >= 0);
create index if not exists library_books_author_idx on public.library_books(author_id);

-- Books posted before this change: one author per distinct name, then link the books to it.
insert into public.library_authors (name)
select distinct on (lower(btrim(b.author))) btrim(b.author)
from public.library_books b
where btrim(b.author) <> ''
  and not exists (select 1 from public.library_authors a where lower(btrim(a.name)) = lower(btrim(b.author)))
order by lower(btrim(b.author)), b.created_at;

update public.library_books b
set author_id = a.id
from public.library_authors a
where b.author_id is null and btrim(b.author) <> '' and lower(btrim(a.name)) = lower(btrim(b.author));

-- One row per reader per book: a reader is counted once, however often the book is opened.
-- reader = 'd:' + a random id kept by the reader's browser (no personal data).
create table if not exists public.library_book_reads (
  book_id uuid not null references public.library_books(id) on delete cascade,
  reader text not null check (char_length(reader) between 10 and 80),
  created_at timestamptz not null default now(),
  primary key (book_id, reader)
);

-- Count a reader once; returns the book's reader count.
create or replace function public.library_mark_read(p_book uuid, p_reader text)
returns integer
language plpgsql
security definer
set search_path = public
as $$
declare
  n integer;
begin
  insert into public.library_book_reads (book_id, reader) values (p_book, p_reader) on conflict do nothing;
  if found then
    update public.library_books set read_count = read_count + 1 where id = p_book returning read_count into n;
  else
    select read_count into n from public.library_books where id = p_book;
  end if;
  return coalesce(n, 0);
end;
$$;
revoke all on function public.library_mark_read(uuid, text) from public, anon, authenticated;
grant execute on function public.library_mark_read(uuid, text) to service_role;

alter table public.library_authors enable row level security;
alter table public.library_book_reads enable row level security;
