-- Allow library_books.category to use any Admin-managed library_categories.key.
-- The original CHECK allowed only the nine built-in keys and rejected newly created categories.
-- Existing rows remain valid because the categories migration seeds all nine built-in keys.

ALTER TABLE public.library_books
  DROP CONSTRAINT IF EXISTS library_books_category_check;

ALTER TABLE public.library_books
  ADD CONSTRAINT library_books_category_fkey
  FOREIGN KEY (category)
  REFERENCES public.library_categories(key)
  ON UPDATE CASCADE
  ON DELETE RESTRICT;
