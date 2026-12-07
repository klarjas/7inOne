-- Admin «ពិនិត្យការផុស»: every post removed by admin is recorded here.
-- One admin action (batch_id) = one violation for the owner; the 3rd violation closes the shop/account.
-- The owner sees these as notices (🔔). Only the backend reads/writes this table.
create table if not exists public.moderation_actions (
  id uuid primary key default gen_random_uuid(),
  batch_id uuid not null,
  user_id uuid not null references auth.users(id) on delete cascade,
  vendor_id uuid,
  admin_id uuid references auth.users(id) on delete set null,
  post_type text not null,
  post_id text not null,
  post_code text not null,
  post_title text,
  reason text not null,
  note text,
  strike int not null default 1,
  blocked boolean not null default false,
  read_at timestamptz,
  created_at timestamptz not null default now()
);
create index if not exists moderation_actions_user_idx on public.moderation_actions(user_id, created_at desc);

alter table public.moderation_actions enable row level security;
revoke all on public.moderation_actions from public, anon, authenticated;
grant all on public.moderation_actions to service_role;

-- Accounts closed for repeated violations cannot publish new posts.
alter table public.profiles add column if not exists posting_blocked_at timestamptz;
