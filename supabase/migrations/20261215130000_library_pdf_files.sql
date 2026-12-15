-- «សៀវភៅ» books: read the original PDF directly (2026-12-15). No more WEBP page images.
-- The PDF is stored in the Telegram storage channel in parts of at most 18 MB; the database keeps only
-- the part file_ids and sizes. Readers fetch byte ranges through /api/library/books/:id/:lang/pdf.

alter table public.library_book_versions
  -- [{ "file_id": Telegram file_id, "message_id": "...", "bytes": part size }], in order
  add column if not exists pdf_parts jsonb not null default '[]'::jsonb,
  add column if not exists pdf_bytes bigint not null default 0;

do $$
begin
  if exists (select 1 from pg_constraint where conname = 'library_book_versions_page_count_check') then
    alter table public.library_book_versions drop constraint library_book_versions_page_count_check;
  end if;
  alter table public.library_book_versions
    add constraint library_book_versions_page_count_check check (page_count between 0 and 5000);
end $$;

-- Owner's decision: delete the WEBP page versions posted earlier today (format 'pdf' without a PDF file).
-- Safe to run again: versions that hold a real PDF (pdf_bytes > 0) are kept.
delete from public.library_book_versions where format = 'pdf' and pdf_bytes = 0;

-- Books left without any version go back to draft (Admin sees them and can post a PDF again).
update public.library_books b set status = 'draft', updated_at = now()
where b.status = 'published'
  and not exists (select 1 from public.library_book_versions v where v.book_id = b.id);

-- The «pages» column (WEBP bundles) is no longer used; it is kept so the running server works until the deploy.
