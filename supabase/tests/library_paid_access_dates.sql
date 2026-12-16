-- Run after migration 20261216150000_library_paid_access_khqr.sql.
-- Verifies calendar months, Cambodia UTC+7 conversion, month-end clamping and leap years.
do $$
begin
  if not exists (
    select 1
    from pg_constraint
    where conrelid = 'public.library_payment_requests'::regclass
      and conname = 'library_payment_requests_payment_shape_check'
      and pg_get_constraintdef(oid) ilike '%months IS NOT NULL%'
  ) then
    raise exception 'Membership payment months must be NOT NULL';
  end if;

  begin
    perform public.library_add_calendar_months('2026-12-16 00:00:00+00'::timestamptz, null);
    raise exception 'NULL membership months were accepted';
  exception
    when others then
      if sqlerrm <> 'INVALID_MEMBERSHIP_MONTHS' then raise; end if;
  end;

  if public.library_add_calendar_months('2026-12-16 00:00:00+00'::timestamptz, 1) <> '2027-01-16 00:00:00+00'::timestamptz then raise exception 'Dec 16 + 1 month failed'; end if;
  if public.library_add_calendar_months('2026-12-16 00:00:00+00'::timestamptz, 2) <> '2027-02-16 00:00:00+00'::timestamptz then raise exception 'Dec 16 + 2 months failed'; end if;
  if public.library_add_calendar_months('2026-12-16 00:00:00+00'::timestamptz, 3) <> '2027-03-16 00:00:00+00'::timestamptz then raise exception 'Dec 16 + 3 months failed'; end if;
  if public.library_add_calendar_months('2025-01-31 03:00:00+00'::timestamptz, 1) <> '2025-02-28 03:00:00+00'::timestamptz then raise exception 'Jan 31 non-leap clamp failed'; end if;
  if public.library_add_calendar_months('2024-01-31 03:00:00+00'::timestamptz, 1) <> '2024-02-29 03:00:00+00'::timestamptz then raise exception 'Jan 31 leap-year clamp failed'; end if;
  if public.library_add_calendar_months('2026-03-31 03:00:00+00'::timestamptz, 1) <> '2026-04-30 03:00:00+00'::timestamptz then raise exception 'Mar 31 clamp failed'; end if;
  if public.library_add_calendar_months('2026-05-31 03:00:00+00'::timestamptz, 1) <> '2026-06-30 03:00:00+00'::timestamptz then raise exception 'May 31 clamp failed'; end if;
  if public.library_add_calendar_months('2026-12-31 03:00:00+00'::timestamptz, 1) <> '2027-01-31 03:00:00+00'::timestamptz then raise exception 'Year rollover failed'; end if;
end;
$$;
