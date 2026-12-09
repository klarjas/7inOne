-- Stock ledger valuation and warehouse transfers.
-- Apply after 20261208120000_shop_inventory.sql and 20261208140000_shop_team.sql.

alter table public.inventory_movements
  drop constraint if exists inventory_movements_reason_check;
alter table public.inventory_movements
  add constraint inventory_movements_reason_check
  check (reason in (
    'in','out','adjust','sale','import','initial',
    'return_in','return_out','damage','loss','expiry',
    'transfer_out','transfer_in','transfer_shortage','transfer_overage','transfer_receipt_adjustment'
  ));

alter table public.inventory_movements
  add column if not exists unit_cost numeric(12,2),
  add column if not exists total_cost numeric(20,2),
  add column if not exists unit_price numeric(12,2),
  add column if not exists total_price numeric(20,2),
  add column if not exists reference_type text,
  add column if not exists reference_id uuid;

create table if not exists public.inventory_transfers (
  id uuid primary key default gen_random_uuid(),
  vendor_id uuid not null references public.vendors(id) on delete cascade,
  transfer_no text not null,
  source_location_id uuid not null references public.inventory_locations(id),
  destination_location_id uuid not null references public.inventory_locations(id),
  status text not null default 'draft'
    check (status in ('draft','in_transit','partially_received','completed','cancelled')),
  note text,
  created_by uuid references auth.users(id) on delete set null,
  dispatched_by uuid references auth.users(id) on delete set null,
  received_by uuid references auth.users(id) on delete set null,
  created_at timestamptz not null default now(),
  dispatched_at timestamptz,
  received_at timestamptz,
  unique (vendor_id, transfer_no),
  check (source_location_id <> destination_location_id)
);
create index if not exists inventory_transfers_vendor_created_idx
  on public.inventory_transfers(vendor_id, created_at desc);

create table if not exists public.inventory_transfer_lines (
  id uuid primary key default gen_random_uuid(),
  transfer_id uuid not null references public.inventory_transfers(id) on delete cascade,
  item_id uuid not null references public.inventory_items(id),
  quantity_sent int not null check (quantity_sent > 0),
  quantity_received int not null default 0 check (quantity_received >= 0),
  unit_cost numeric(12,2),
  discrepancy_reason text,
  created_at timestamptz not null default now(),
  unique (transfer_id, item_id)
);
create index if not exists inventory_transfer_lines_transfer_idx
  on public.inventory_transfer_lines(transfer_id);

alter table public.inventory_transfers enable row level security;
alter table public.inventory_transfer_lines enable row level security;
revoke all on public.inventory_transfers, public.inventory_transfer_lines from public, anon, authenticated;
grant all on public.inventory_transfers, public.inventory_transfer_lines to service_role;

create or replace function public.inventory_dispatch_transfer(
  p_vendor uuid, p_transfer uuid, p_actor uuid
) returns jsonb
language plpgsql
as $$
declare
  t public.inventory_transfers%rowtype;
  line record;
  current_qty int;
  next_qty int;
begin
  select * into t from public.inventory_transfers
    where id = p_transfer and vendor_id = p_vendor for update;
  if not found then raise exception 'inventory_transfer_not_found'; end if;
  if t.status <> 'draft' then raise exception 'inventory_transfer_not_draft'; end if;

  for line in
    select l.*, i.name, i.vendor_id as item_vendor_id, i.archived as item_archived
    from public.inventory_transfer_lines l
    join public.inventory_items i on i.id = l.item_id
    where l.transfer_id = t.id
    for update of l
  loop
    if line.item_vendor_id <> p_vendor or line.item_archived then
      raise exception 'inventory_item_not_found';
    end if;
    insert into public.inventory_levels(item_id,location_id,on_hand)
      values(line.item_id,t.source_location_id,0)
      on conflict(item_id,location_id) do nothing;
    select on_hand into current_qty from public.inventory_levels
      where item_id=line.item_id and location_id=t.source_location_id for update;
    if current_qty < line.quantity_sent then
      raise exception 'inventory_not_enough_stock';
    end if;
    next_qty := current_qty - line.quantity_sent;
    update public.inventory_levels set on_hand=next_qty,updated_at=now()
      where item_id=line.item_id and location_id=t.source_location_id;
    insert into public.inventory_movements(
      vendor_id,item_id,location_id,delta,on_hand_after,reason,note,actor_id,
      unit_cost,total_cost,reference_type,reference_id
    ) values (
      p_vendor,line.item_id,t.source_location_id,-line.quantity_sent,next_qty,
      'transfer_out',t.transfer_no,p_actor,line.unit_cost,
      case when line.unit_cost is not null then round(line.unit_cost*line.quantity_sent,2) else null end,'transfer',t.id
    );
  end loop;

  if not exists(select 1 from public.inventory_transfer_lines where transfer_id=t.id) then
    raise exception 'inventory_transfer_empty';
  end if;
  update public.inventory_transfers set status='in_transit',dispatched_by=p_actor,dispatched_at=now()
    where id=t.id;
  return jsonb_build_object('id',t.id,'status','in_transit');
end;
$$;

create or replace function public.inventory_receive_transfer(
  p_vendor uuid, p_transfer uuid, p_lines jsonb, p_finalize boolean, p_actor uuid
) returns jsonb
language plpgsql
as $$
declare
  t public.inventory_transfers%rowtype;
  entry jsonb;
  line public.inventory_transfer_lines%rowtype;
  desired int;
  received_delta int;
  current_qty int;
  reason_text text;
  regular_delta int;
  over_delta int;
begin
  select * into t from public.inventory_transfers
    where id=p_transfer and vendor_id=p_vendor for update;
  if not found then raise exception 'inventory_transfer_not_found'; end if;
  if t.status not in ('in_transit','partially_received') then
    raise exception 'inventory_transfer_not_receivable';
  end if;
  if jsonb_typeof(p_lines) <> 'array' then raise exception 'inventory_transfer_invalid_receipt'; end if;

  for entry in select * from jsonb_array_elements(p_lines)
  loop
    select * into line from public.inventory_transfer_lines
      where id=(entry->>'line_id')::uuid and transfer_id=t.id for update;
    if not found then raise exception 'inventory_transfer_line_not_found'; end if;
    desired := (entry->>'quantity_received')::int;
    if desired < 0 or desired > 10000000 then
      raise exception 'inventory_transfer_invalid_quantity';
    end if;
    reason_text := nullif(btrim(coalesce(entry->>'discrepancy_reason','')),'');
    if desired <> line.quantity_sent and p_finalize and reason_text is null then
      raise exception 'inventory_transfer_discrepancy_reason_required';
    end if;
    received_delta := desired - line.quantity_received;
    if received_delta <> 0 then
      insert into public.inventory_levels(item_id,location_id,on_hand)
        values(line.item_id,t.destination_location_id,0)
        on conflict(item_id,location_id) do nothing;
      select on_hand into current_qty from public.inventory_levels
        where item_id=line.item_id and location_id=t.destination_location_id for update;
      if received_delta < 0 then
        if current_qty < abs(received_delta) then
          raise exception 'inventory_transfer_correction_exceeds_available_stock';
        end if;
        update public.inventory_levels set on_hand=on_hand+received_delta,updated_at=now()
          where item_id=line.item_id and location_id=t.destination_location_id;
        insert into public.inventory_movements(
          vendor_id,item_id,location_id,delta,on_hand_after,reason,note,actor_id,
          unit_cost,total_cost,reference_type,reference_id
        ) values (
          p_vendor,line.item_id,t.destination_location_id,received_delta,current_qty+received_delta,
          'transfer_receipt_adjustment',coalesce(reason_text,t.transfer_no),p_actor,line.unit_cost,
          case when line.unit_cost is not null then round(line.unit_cost*abs(received_delta),2) else null end,'transfer',t.id
        );
      else
        update public.inventory_levels set on_hand=on_hand+received_delta,updated_at=now()
          where item_id=line.item_id and location_id=t.destination_location_id;
        regular_delta := greatest(least(desired,line.quantity_sent)-line.quantity_received,0);
        over_delta := received_delta-regular_delta;
        if regular_delta > 0 then
          insert into public.inventory_movements(
            vendor_id,item_id,location_id,delta,on_hand_after,reason,note,actor_id,
            unit_cost,total_cost,reference_type,reference_id
          ) values (
            p_vendor,line.item_id,t.destination_location_id,regular_delta,current_qty+regular_delta,
            'transfer_in',coalesce(reason_text,t.transfer_no),p_actor,line.unit_cost,
            case when line.unit_cost is not null then round(line.unit_cost*regular_delta,2) else null end,'transfer',t.id
          );
        end if;
        if over_delta > 0 then
          insert into public.inventory_movements(
            vendor_id,item_id,location_id,delta,on_hand_after,reason,note,actor_id,
            unit_cost,total_cost,reference_type,reference_id
          ) values (
            p_vendor,line.item_id,t.destination_location_id,over_delta,current_qty+received_delta,
            'transfer_overage',coalesce(reason_text,t.transfer_no),p_actor,line.unit_cost,
            case when line.unit_cost is not null then round(line.unit_cost*over_delta,2) else null end,'transfer',t.id
          );
        end if;
      end if;
    end if;
    update public.inventory_transfer_lines
      set quantity_received=desired,
          discrepancy_reason=coalesce(reason_text,discrepancy_reason)
      where id=line.id;
  end loop;

  if p_finalize then
    if exists(select 1 from public.inventory_transfer_lines
      where transfer_id=t.id and quantity_received <> quantity_sent
        and coalesce(discrepancy_reason,'')='') then
      raise exception 'inventory_transfer_discrepancy_reason_required';
    end if;
    update public.inventory_transfers set status='completed',received_by=p_actor,received_at=now()
      where id=t.id;
    insert into public.inventory_movements(
      vendor_id,item_id,location_id,delta,on_hand_after,reason,note,actor_id,
      unit_cost,total_cost,reference_type,reference_id
    )
    select p_vendor,l.item_id,t.source_location_id,0,
      coalesce((select on_hand from public.inventory_levels
        where item_id=l.item_id and location_id=t.source_location_id),0),
      'transfer_shortage',coalesce(l.discrepancy_reason,t.transfer_no),p_actor,l.unit_cost,
      case when l.unit_cost is not null then round(l.unit_cost*greatest(l.quantity_sent-l.quantity_received,0),2) else null end,
      'transfer',t.id
    from public.inventory_transfer_lines l
    where l.transfer_id=t.id and l.quantity_received < l.quantity_sent;
    return jsonb_build_object('id',t.id,'status','completed');
  end if;

  if exists(select 1 from public.inventory_transfer_lines where transfer_id=t.id and quantity_received > 0) then
    update public.inventory_transfers set status='partially_received' where id=t.id;
    return jsonb_build_object('id',t.id,'status','partially_received');
  end if;
  update public.inventory_transfers set status='in_transit' where id=t.id;
  return jsonb_build_object('id',t.id,'status','in_transit');
end;
$$;

revoke all on function public.inventory_dispatch_transfer(uuid,uuid,uuid) from public,anon,authenticated;
revoke all on function public.inventory_receive_transfer(uuid,uuid,jsonb,boolean,uuid) from public,anon,authenticated;
grant execute on function public.inventory_dispatch_transfer(uuid,uuid,uuid) to service_role;
grant execute on function public.inventory_receive_transfer(uuid,uuid,jsonb,boolean,uuid) to service_role;


-- Keep the existing movement RPC contract while recording valuation snapshots.
create or replace function public.inventory_apply_movement(
  p_vendor uuid, p_item uuid, p_location uuid, p_delta int, p_reason text, p_note text, p_actor uuid
) returns int
language plpgsql
as $$
declare
  current_qty int;
  next_qty int;
  item_cost numeric(12,2);
  item_price numeric(12,2);
begin
  select cost_price,sell_price into item_cost,item_price
    from public.inventory_items
    where id=p_item and vendor_id=p_vendor and not archived;
  if not found then raise exception 'inventory_item_not_found'; end if;
  if not exists (select 1 from public.inventory_locations where id=p_location and vendor_id=p_vendor) then
    raise exception 'inventory_location_not_found';
  end if;
  insert into public.inventory_levels(item_id,location_id,on_hand)
    values(p_item,p_location,0)
    on conflict(item_id,location_id) do nothing;
  select on_hand into current_qty from public.inventory_levels
    where item_id=p_item and location_id=p_location for update;
  next_qty := current_qty+p_delta;
  if next_qty < 0 then raise exception 'inventory_not_enough_stock'; end if;
  update public.inventory_levels set on_hand=next_qty,updated_at=now()
    where item_id=p_item and location_id=p_location;
  if p_delta <> 0 then
    insert into public.inventory_movements(
      vendor_id,item_id,location_id,delta,on_hand_after,reason,note,actor_id,
      unit_cost,total_cost,unit_price,total_price
    ) values (
      p_vendor,p_item,p_location,p_delta,next_qty,p_reason,
      nullif(btrim(coalesce(p_note,'')),''),p_actor,
      item_cost,case when item_cost is not null then round(item_cost*abs(p_delta),2) else null end,
      case when p_reason='sale' then item_price else null end,
      case when p_reason='sale' and item_price is not null then round(item_price*abs(p_delta),2) else null end
    );
  end if;
  update public.inventory_items set updated_at=now() where id=p_item;
  return next_qty;
end;
$$;
