-- Paid library access, KHQR payment review and account entitlements.
-- All money is USD; all membership calendar arithmetic uses Asia/Phnom_Penh.
alter table public.library_books
  add column if not exists access_type text not null default 'free'
    check (access_type in ('free', 'paid')),
  add column if not exists original_price numeric(12,2),
  add column if not exists sale_price numeric(12,2);

alter table public.library_books
  add constraint library_books_paid_prices_check
  check (
    (access_type = 'free' and original_price is null and sale_price is null)
    or
    (access_type = 'paid' and sale_price is not null and sale_price > 0
      and (original_price is null or original_price >= sale_price))
  ) not valid;

create table if not exists public.library_payment_settings (
  id smallint primary key default 1 check (id = 1),
  monthly_price numeric(12,2) not null default 3.00 check (monthly_price >= 0),
  khqr_file_id text,
  khqr_message_id text,
  khqr_recipient_name text not null default '',
  khqr_version integer not null default 0 check (khqr_version >= 0),
  updated_by uuid references auth.users(id) on delete set null,
  updated_at timestamptz not null default now()
);
insert into public.library_payment_settings(id) values (1) on conflict (id) do nothing;

create table if not exists public.library_payment_settings_audit (
  id bigint generated always as identity primary key,
  previous_monthly_price numeric(12,2),
  previous_khqr_file_id text,
  previous_khqr_recipient_name text,
  previous_khqr_version integer,
  monthly_price numeric(12,2) not null,
  khqr_file_id text,
  khqr_recipient_name text not null default '',
  khqr_version integer not null,
  changed_by uuid references auth.users(id) on delete set null,
  changed_at timestamptz not null default now()
);

create table if not exists public.library_memberships (
  user_id uuid primary key references auth.users(id) on delete cascade,
  starts_at timestamptz not null,
  expires_at timestamptz not null,
  updated_at timestamptz not null default now(),
  check (expires_at > starts_at)
);

create table if not exists public.library_book_entitlements (
  user_id uuid not null references auth.users(id) on delete cascade,
  book_id uuid not null references public.library_books(id) on delete cascade,
  payment_request_id uuid,
  granted_at timestamptz not null default now(),
  primary key (user_id, book_id)
);

create table if not exists public.library_payment_requests (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  book_id uuid references public.library_books(id) on delete restrict,
  payment_type text not null check (payment_type in ('membership', 'book')),
  months smallint,
  amount numeric(12,2) not null check (amount >= 0),
  khqr_version integer not null,
  receipt_file_id text not null,
  receipt_message_id text,
  receipt_mime_type text not null default 'application/octet-stream',
  receipt_sha256 text not null unique,
  status text not null default 'pending' check (status in ('pending', 'approved', 'rejected')),
  reviewed_by uuid references auth.users(id) on delete set null,
  reviewed_at timestamptz,
  rejection_note text,
  created_at timestamptz not null default now(),
  constraint library_payment_requests_payment_shape_check check (
    (payment_type = 'membership' and book_id is null and months is not null and months in (1,2,3))
    or
    (payment_type = 'book' and book_id is not null and months is null)
  )
);
create index if not exists library_payment_requests_status_created_idx
  on public.library_payment_requests(status, created_at desc);
create index if not exists library_payment_requests_user_created_idx
  on public.library_payment_requests(user_id, created_at desc);
-- A buyer may have only one unresolved purchase request for the same paid book.
create unique index if not exists library_payment_requests_one_pending_book_idx
  on public.library_payment_requests(user_id, book_id)
  where payment_type = 'book' and status = 'pending';

alter table public.library_books enable row level security;
alter table public.library_payment_settings enable row level security;
alter table public.library_payment_settings_audit enable row level security;
alter table public.library_memberships enable row level security;
alter table public.library_book_entitlements enable row level security;
alter table public.library_payment_requests enable row level security;

-- Service-role-only access: the application backend derives the user from the verified Auth session.
revoke all on public.library_payment_settings, public.library_payment_settings_audit,
  public.library_memberships, public.library_book_entitlements, public.library_payment_requests from anon, authenticated;
grant all on public.library_payment_settings, public.library_payment_settings_audit,
  public.library_memberships, public.library_book_entitlements, public.library_payment_requests to service_role;

create or replace function public.library_has_book_access(p_user uuid, p_book uuid)
returns boolean
language sql stable security definer
set search_path = public
as $$
  select exists (
    select 1 from public.library_books b
    where b.id = p_book and b.status = 'published'
      and (b.access_type = 'free'
        or exists (select 1 from public.library_book_entitlements e where e.user_id = p_user and e.book_id = p_book)
        or exists (select 1 from public.library_memberships m where m.user_id = p_user and m.expires_at > now()))
  );
$$;
revoke all on function public.library_has_book_access(uuid, uuid) from public, anon, authenticated;
grant execute on function public.library_has_book_access(uuid, uuid) to service_role;

create or replace function public.library_add_calendar_months(p_start timestamptz, p_months integer)
returns timestamptz
language plpgsql immutable
set search_path = public
as $body$
declare
  v_local timestamp;
  v_month_start timestamp;
  v_last_day integer;
  v_target timestamp;
begin
  if p_months is null or p_months not between 1 and 3 then raise exception 'INVALID_MEMBERSHIP_MONTHS'; end if;
  v_local := p_start at time zone 'Asia/Phnom_Penh';
  v_month_start := date_trunc('month', v_local) + make_interval(months => p_months);
  v_last_day := extract(day from (v_month_start + interval '1 month - 1 day'))::integer;
  v_target := v_month_start
    + make_interval(days => least(extract(day from v_local)::integer, v_last_day) - 1)
    + (v_local - date_trunc('day', v_local));
  return v_target at time zone 'Asia/Phnom_Penh';
end;
$body$;
revoke all on function public.library_add_calendar_months(timestamptz, integer) from public, anon, authenticated;
grant execute on function public.library_add_calendar_months(timestamptz, integer) to service_role;

-- Update the active KHQR settings and append the audit record in one transaction.
create or replace function public.library_update_payment_settings(
  p_monthly_price numeric,
  p_khqr_file_id text,
  p_khqr_message_id text,
  p_khqr_recipient_name text,
  p_qr_changed boolean,
  p_updated_by uuid
)
returns jsonb
language plpgsql security definer
set search_path = public
as $settings$
declare
  v_previous public.library_payment_settings%rowtype;
  v_updated public.library_payment_settings%rowtype;
begin
  select * into v_previous
    from public.library_payment_settings
    where id = 1
    for update;
  if not found then raise exception 'PAYMENT_SETTINGS_NOT_FOUND'; end if;

  update public.library_payment_settings
    set monthly_price = p_monthly_price,
        khqr_file_id = coalesce(p_khqr_file_id, v_previous.khqr_file_id),
        khqr_message_id = coalesce(p_khqr_message_id, v_previous.khqr_message_id),
        khqr_recipient_name = p_khqr_recipient_name,
        khqr_version = v_previous.khqr_version + case when p_qr_changed or p_khqr_file_id is not null or p_khqr_recipient_name is distinct from v_previous.khqr_recipient_name then 1 else 0 end,
        updated_by = p_updated_by,
        updated_at = now()
    where id = 1
    returning * into v_updated;

  insert into public.library_payment_settings_audit(
    previous_monthly_price, previous_khqr_file_id, previous_khqr_recipient_name, previous_khqr_version,
    monthly_price, khqr_file_id, khqr_recipient_name, khqr_version, changed_by
  ) values (
    v_previous.monthly_price, v_previous.khqr_file_id, v_previous.khqr_recipient_name, v_previous.khqr_version,
    v_updated.monthly_price, v_updated.khqr_file_id, v_updated.khqr_recipient_name, v_updated.khqr_version, p_updated_by
  );

  return to_jsonb(v_updated);
end;
$settings$;
revoke all on function public.library_update_payment_settings(numeric, text, text, text, boolean, uuid) from public, anon, authenticated;
grant execute on function public.library_update_payment_settings(numeric, text, text, text, boolean, uuid) to service_role;

create or replace function public.library_approve_payment(p_request uuid, p_admin uuid)
returns jsonb
language plpgsql security definer
set search_path = public
as $$
declare
  v_req public.library_payment_requests%rowtype;
  v_now timestamptz := now();
  v_start timestamptz;
  v_expiry timestamptz;
  v_local timestamp;
  v_month_start timestamp;
  v_last_day integer;
  v_target timestamp;
begin
  select * into v_req from public.library_payment_requests where id = p_request for update;
  if not found then raise exception 'PAYMENT_NOT_FOUND'; end if;
  if v_req.status <> 'pending' then raise exception 'PAYMENT_ALREADY_REVIEWED'; end if;

  if v_req.payment_type = 'book' then
    if exists (select 1 from public.library_book_entitlements where user_id = v_req.user_id and book_id = v_req.book_id) then
      raise exception 'BOOK_ALREADY_OWNED';
    end if;
    if not exists (select 1 from public.library_books where id = v_req.book_id and status = 'published' and access_type = 'paid') then
      raise exception 'BOOK_NOT_PAYABLE';
    end if;
    insert into public.library_book_entitlements(user_id, book_id, payment_request_id)
      values (v_req.user_id, v_req.book_id, v_req.id)
      on conflict (user_id, book_id) do nothing;
  else
    -- Serialize all membership approvals for this account, including the first purchase
    -- when no library_memberships row exists yet.
    perform 1 from auth.users where id = v_req.user_id for update;
    if not found then raise exception 'PAYMENT_USER_NOT_FOUND'; end if;

    select expires_at into v_expiry
      from public.library_memberships
      where user_id = v_req.user_id
      for update;
    if v_expiry is not null and v_expiry > v_now then
      v_start := v_expiry;
    else
      v_start := v_now;
    end if;

    -- Calendar-month addition in Cambodia local time, clamped to the target month's last day.
    v_expiry := public.library_add_calendar_months(v_start, v_req.months);

    insert into public.library_memberships(user_id, starts_at, expires_at, updated_at)
      values (v_req.user_id, v_start, v_expiry, v_now)
      on conflict (user_id) do update
        set starts_at = excluded.starts_at, expires_at = excluded.expires_at, updated_at = excluded.updated_at;
  end if;

  update public.library_payment_requests
    set status = 'approved', reviewed_by = p_admin, reviewed_at = v_now
    where id = v_req.id and status = 'pending';
  if not found then raise exception 'PAYMENT_ALREADY_REVIEWED'; end if;
  return jsonb_build_object('id', v_req.id, 'user_id', v_req.user_id,
    'payment_type', v_req.payment_type, 'expires_at', v_expiry);
end;
$$;
revoke all on function public.library_approve_payment(uuid, uuid) from public, anon, authenticated;
grant execute on function public.library_approve_payment(uuid, uuid) to service_role;
