-- Each side of a chat can archive it for themselves (Messenger-style).
-- A conversation counts as archived for that side while no newer message has
-- arrived since the archive time, so a new message brings it back to the inbox.

alter table public.seller_conversations
  add column if not exists archived_by_buyer_at timestamptz,
  add column if not exists archived_by_seller_at timestamptz;
