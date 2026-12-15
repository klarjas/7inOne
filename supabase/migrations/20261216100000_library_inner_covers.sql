-- «សៀវភៅ» covers inside the book (decision 2026-12-16): when the PDF has no cover, the Admin ticks
-- «ក្របមុខ» and/or «ក្របក្រោយ» and picks a picture for each. The reader then shows the front picture before the
-- first PDF page and the back picture after the last one (the book shuts on it). Without a front picture of its own,
-- the card cover is used. Pictures live in the Telegram storage channel like the card cover; only file ids are kept.

alter table public.library_books add column if not exists front_cover boolean not null default false;
alter table public.library_books add column if not exists front_cover_file_id text;
alter table public.library_books add column if not exists front_cover_message_id text;
alter table public.library_books add column if not exists back_cover boolean not null default false;
alter table public.library_books add column if not exists back_cover_file_id text;
alter table public.library_books add column if not exists back_cover_message_id text;
