-- «សៀវភៅ» categories («ប្រភេទ», decision 2026-12-16): the Admin adds, renames and removes them in the books page.
-- library_books.category keeps the key. Removing a category moves its books to 'other' («ផ្សេងៗ», which stays).
-- Only the backend (service role) reads and writes this table.

create table if not exists public.library_categories (
  key text primary key check (key ~ '^[a-z0-9_-]{1,40}$'),
  name_km text not null check (char_length(btrim(name_km)) between 1 and 60),
  name_en text check (name_en is null or char_length(name_en) <= 60),
  name_zh text check (name_zh is null or char_length(name_zh) <= 60),
  sort integer not null default 100,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- the categories used so far
insert into public.library_categories (key, name_km, name_en, name_zh, sort) values
  ('novel', 'ប្រលោមលោក', 'Novels', '小说', 10),
  ('story', 'រឿងខ្លី', 'Short stories', '短篇故事', 20),
  ('kids', 'កុមារ', 'Children', '儿童', 30),
  ('education', 'អប់រំ', 'Education', '教育', 40),
  ('history', 'ប្រវត្តិសាស្ត្រ', 'History', '历史', 50),
  ('business', 'ធុរកិច្ច', 'Business', '商业', 60),
  ('technology', 'បច្ចេកវិទ្យា', 'Technology', '科技', 70),
  ('culture', 'សាសនា និងវប្បធម៌', 'Religion & culture', '宗教与文化', 80),
  ('other', 'ផ្សេងៗ', 'Other', '其他', 1000)
on conflict (key) do nothing;

alter table public.library_categories enable row level security;
revoke all on public.library_categories from anon, authenticated;
