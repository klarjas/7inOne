-- Job view counter (shown on job cards as 👁). Products already have view_count.
alter table public.jobs add column if not exists view_count bigint not null default 0;

-- Adds 1 atomically and returns the new count (called by the backend when a job page is opened).
create or replace function public.increment_job_view(p_job_id uuid)
returns bigint
language sql
security definer
set search_path = public
as $$
  update public.jobs set view_count = view_count + 1
  where id = p_job_id and status = 'active'
  returning view_count;
$$;

revoke all on function public.increment_job_view(uuid) from public, anon, authenticated;
