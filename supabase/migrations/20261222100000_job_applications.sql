-- «ដាក់ពាក្យ» on jobs: one application per person and job, with a CV file (kept in the Telegram
-- storage channel, never public) or answers written in the form.
-- Only the backend (service role) reads and writes this table; people see their own through the API.
-- Run this file BEFORE deploying the backend.
create table if not exists public.job_applications (
  id uuid primary key default gen_random_uuid(),
  job_id uuid not null references public.jobs(id) on delete cascade,
  applicant_id uuid not null references auth.users(id) on delete cascade,
  full_name text not null check (char_length(trim(full_name)) between 2 and 120),
  phone text not null check (char_length(phone) between 6 and 40),
  kind text not null check (kind in ('cv','form')),
  cv_file_id text,
  cv_message_id text,
  cv_mime_type text,
  education text not null default '' check (char_length(education) <= 200),
  experience text not null default '' check (char_length(experience) <= 2000),
  skills text not null default '' check (char_length(skills) <= 500),
  note text not null default '' check (char_length(note) <= 1000),
  viewed_at timestamptz,
  created_at timestamptz not null default now(),
  unique (job_id, applicant_id),
  check ((kind = 'cv' and cv_file_id is not null) or (kind = 'form' and char_length(trim(experience)) > 0))
);
create index if not exists job_applications_job_idx on public.job_applications(job_id, created_at desc);
create index if not exists job_applications_applicant_idx on public.job_applications(applicant_id, created_at desc);
create index if not exists saved_listings_listing_idx on public.saved_listings(listing_type, listing_id);

alter table public.job_applications enable row level security;
revoke all on table public.job_applications from anon, authenticated;
grant all on table public.job_applications to service_role;

-- How many people applied to / saved each job (numbers only).
create or replace function public.job_engagement_counts(p_job_ids uuid[])
returns table (job_id uuid, application_count bigint, save_count bigint)
language sql stable
set search_path = ''
as $$
  select ids.id,
    (select count(*) from public.job_applications a where a.job_id = ids.id),
    (select count(*) from public.saved_listings s where s.listing_type = 'job' and s.listing_id = ids.id::text)
  from unnest(p_job_ids) as ids(id);
$$;
revoke all on function public.job_engagement_counts(uuid[]) from public, anon, authenticated;
grant execute on function public.job_engagement_counts(uuid[]) to service_role;
