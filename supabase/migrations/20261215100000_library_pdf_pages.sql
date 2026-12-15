-- «សៀវភៅ» books become PDF only (2026-12-15).
-- The Admin's browser turns each PDF page into small WEBP images (phone «s», PC «l», tiny placeholder «t»)
-- and uploads them in bundles of a few pages; every bundle is one document in the Telegram storage channel.
-- The database keeps only the bundle file_ids and byte offsets (no page images, no book text).
-- Older Word (text) versions keep format = 'text' and stay in the table, hidden from readers.

alter table public.library_book_versions
  add column if not exists format text not null default 'text',
  add column if not exists page_count integer not null default 0,
  add column if not exists page_ratio numeric(6,4),
  -- { "s": [bundle], "l": [bundle], "t": [bundle] }; bundle = { "from", "count", "file_id", "message_id", "off": [byte offsets, count + 1] }
  add column if not exists pages jsonb not null default '{}'::jsonb;

do $$
begin
  if not exists (select 1 from pg_constraint where conname = 'library_book_versions_format_check') then
    alter table public.library_book_versions
      add constraint library_book_versions_format_check check (format in ('text', 'pdf'));
  end if;
  if not exists (select 1 from pg_constraint where conname = 'library_book_versions_page_count_check') then
    alter table public.library_book_versions
      add constraint library_book_versions_page_count_check check (page_count between 0 and 2000);
  end if;
end $$;

-- For PDF versions, «chapters» holds the PDF contents: [{ "t": title, "p": page index }].
comment on column public.library_book_versions.chapters is 'text: [{t, c (first chunk), w}] · pdf: [{t, p (page index)}]';
