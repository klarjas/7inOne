-- «Order Bot»: a second Telegram bot (separate from the upload/login bot) to follow orders.
-- order_bot_links: which Telegram chat belongs to which 7inOne account, and what it wants to hear about.
-- order_bot_link_tokens: one-time «ភ្ជាប់ Telegram» links (15 minutes). Only the backend reads/writes these.
create table if not exists public.order_bot_links (
  user_id uuid primary key references auth.users(id) on delete cascade,
  telegram_chat_id bigint not null unique,
  telegram_username text,
  notify_buyer boolean not null default true,
  notify_seller boolean not null default true,
  notify_offers boolean not null default false,
  linked_at timestamptz not null default now()
);

create table if not exists public.order_bot_link_tokens (
  token_hash text primary key,
  user_id uuid not null references auth.users(id) on delete cascade,
  expires_at timestamptz not null,
  consumed_at timestamptz
);
create index if not exists order_bot_link_tokens_user_idx on public.order_bot_link_tokens(user_id);

alter table public.order_bot_links enable row level security;
alter table public.order_bot_link_tokens enable row level security;
revoke all on public.order_bot_links, public.order_bot_link_tokens from public, anon, authenticated;
grant all on public.order_bot_links, public.order_bot_link_tokens to service_role;
