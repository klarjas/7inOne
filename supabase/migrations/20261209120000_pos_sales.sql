-- POS sales ledger. Apply after shop inventory, shop team, and inventory ledger migrations.
alter table public.inventory_movements drop constraint if exists inventory_movements_reason_check;
alter table public.inventory_movements add constraint inventory_movements_reason_check
  check (reason in ('in','out','adjust','sale','import','initial','return_in','return_out','damage','loss','expiry','transfer_out','transfer_in','transfer_shortage','transfer_overage','transfer_receipt_adjustment'));

create table if not exists public.pos_sales (
 id uuid primary key default gen_random_uuid(), vendor_id uuid not null references public.vendors(id) on delete cascade,
 location_id uuid not null references public.inventory_locations(id), sale_no text not null, idempotency_key text not null,
 cashier_id uuid references auth.users(id) on delete set null, subtotal numeric(14,2) not null check(subtotal>=0),
 discount_amount numeric(14,2) not null default 0 check(discount_amount>=0), tax_rate numeric(5,2) not null default 0 check(tax_rate between 0 and 30),
 tax_amount numeric(14,2) not null default 0 check(tax_amount>=0), total numeric(14,2) not null check(total>=0),
 currency text not null check(currency in ('USD','KHR')), exchange_rate numeric(12,2) not null default 1,
 payment_method text not null check(payment_method in ('cash','qr')),
 payment_status text not null default 'pending' check(payment_status in ('pending','paid','cancelled','refunded')),
 cash_received numeric(14,2), change_due numeric(14,2), note text,
 created_at timestamptz not null default now(), paid_at timestamptz,
 unique(vendor_id,sale_no), unique(vendor_id,idempotency_key)
);
create index if not exists pos_sales_vendor_created_idx on public.pos_sales(vendor_id,created_at desc);
create index if not exists pos_sales_vendor_status_idx on public.pos_sales(vendor_id,payment_status,created_at desc);

create table if not exists public.pos_sale_lines (
 id uuid primary key default gen_random_uuid(), sale_id uuid not null references public.pos_sales(id) on delete cascade,
 vendor_id uuid not null references public.vendors(id) on delete cascade,
 item_id uuid references public.inventory_items(id) on delete set null, item_name text not null, sku text, barcode text,
 quantity int not null check(quantity>0), unit_price numeric(12,2) not null check(unit_price>=0),
 unit_cost numeric(12,2), line_total numeric(14,2) not null check(line_total>=0), created_at timestamptz not null default now()
);
create index if not exists pos_sale_lines_sale_idx on public.pos_sale_lines(sale_id);
create index if not exists pos_sale_lines_vendor_idx on public.pos_sale_lines(vendor_id,created_at desc);

create table if not exists public.pos_payments (
 id uuid primary key default gen_random_uuid(), vendor_id uuid not null references public.vendors(id) on delete cascade,
 sale_id uuid not null references public.pos_sales(id) on delete cascade,
 method text not null check(method in ('cash','qr')), amount numeric(14,2) not null check(amount>=0),
 currency text not null check(currency in ('USD','KHR')), status text not null default 'pending'
 check(status in ('pending','paid','cancelled','refunded')), reference text,
 verified_by uuid references auth.users(id) on delete set null, created_at timestamptz not null default now(), verified_at timestamptz
);
create index if not exists pos_payments_sale_idx on public.pos_payments(sale_id);

alter table public.pos_sales enable row level security;
alter table public.pos_sale_lines enable row level security;
alter table public.pos_payments enable row level security;
revoke all on public.pos_sales,public.pos_sale_lines,public.pos_payments from public,anon,authenticated;
grant all on public.pos_sales,public.pos_sale_lines,public.pos_payments to service_role;

create or replace function public.pos_checkout(
 p_vendor uuid,p_location uuid,p_actor uuid,p_idempotency_key text,p_items jsonb,
 p_payment_method text,p_currency text,p_exchange_rate numeric default 4100,
 p_cash_received numeric default null,p_discount_amount numeric default 0,p_tax_rate numeric default 0,p_note text default null
) returns jsonb language plpgsql security definer set search_path=public as $$
declare
 old_sale public.pos_sales%rowtype; v_sale uuid; v_no text; v_item public.inventory_items%rowtype;
 v_line jsonb; v_item_id uuid; v_qty int; v_stock int; v_base numeric(14,2):=0;
 v_subtotal numeric(14,2); v_discount numeric(14,2); v_tax numeric(14,2); v_total numeric(14,2);
 v_fx numeric(12,2); v_cash numeric(14,2); v_change numeric(14,2); v_method text; v_currency text; v_seen uuid[]:='{}';
begin
 if p_vendor is null or p_actor is null then raise exception 'pos_invalid_context'; end if;
 if length(coalesce(p_idempotency_key,''))<12 or length(p_idempotency_key)>100 then raise exception 'pos_invalid_idempotency_key'; end if;
 if jsonb_typeof(p_items)<>'array' or jsonb_array_length(p_items)<1 or jsonb_array_length(p_items)>100 then raise exception 'pos_invalid_items'; end if;
 v_method:=lower(coalesce(p_payment_method,'')); v_currency:=upper(coalesce(p_currency,''));
 if v_method not in ('cash','qr') then raise exception 'pos_invalid_payment_method'; end if;
 if v_currency not in ('USD','KHR') then raise exception 'pos_invalid_currency'; end if;
 v_fx:=case when v_currency='KHR' then p_exchange_rate else 1 end;
 if v_fx is null or v_fx<1000 or v_fx>10000 then raise exception 'pos_invalid_exchange_rate'; end if;
 if not exists(select 1 from inventory_locations where id=p_location and vendor_id=p_vendor) then raise exception 'inventory_location_not_found'; end if;
 perform pg_advisory_xact_lock(hashtext(p_vendor::text||':'||p_idempotency_key));
 select * into old_sale from pos_sales where vendor_id=p_vendor and idempotency_key=p_idempotency_key;
 if found then return jsonb_build_object('sale_id',old_sale.id,'sale_no',old_sale.sale_no,'total',old_sale.total,'currency',old_sale.currency,'payment_status',old_sale.payment_status,'replayed',true); end if;
 for v_line in select value from jsonb_array_elements(p_items) loop
  v_item_id:=nullif(v_line->>'item_id','')::uuid; v_qty:=(v_line->>'quantity')::int;
  if v_item_id is null or v_qty is null or v_qty<1 or v_qty>100000 or v_item_id=any(v_seen) then raise exception 'pos_invalid_items'; end if;
  v_seen:=array_append(v_seen,v_item_id);
  select * into v_item from inventory_items where id=v_item_id and vendor_id=p_vendor and not archived for update;
  if not found then raise exception 'inventory_item_not_found'; end if;
  if v_item.sell_price is null or v_item.sell_price<0 then raise exception 'pos_item_price_missing'; end if;
  insert into inventory_levels(item_id,location_id,on_hand) values(v_item_id,p_location,0) on conflict(item_id,location_id) do nothing;
  select il.on_hand-il.unavailable into v_stock from inventory_levels il where il.item_id=v_item_id and il.location_id=p_location for update;
  if v_stock<v_qty then raise exception 'inventory_not_enough_stock'; end if;
  v_base:=v_base+round(v_item.sell_price*v_qty,2);
 end loop;
 v_subtotal:=round(v_base*v_fx,2); v_discount:=round(coalesce(p_discount_amount,0),2);
 if v_discount<0 or v_discount>v_subtotal then raise exception 'pos_invalid_discount'; end if;
 if coalesce(p_tax_rate,0)<0 or coalesce(p_tax_rate,0)>30 then raise exception 'pos_invalid_tax'; end if;
 v_tax:=round((v_subtotal-v_discount)*coalesce(p_tax_rate,0)/100,2);
 v_total:=round(v_subtotal-v_discount+v_tax,2); v_cash:=coalesce(p_cash_received,0);
 if v_method='cash' and v_cash<v_total then raise exception 'pos_cash_insufficient'; end if;
 v_change:=case when v_method='cash' then v_cash-v_total else 0 end;
 v_no:='POS-'||to_char(now(),'YYYYMMDD')||'-'||upper(substr(replace(gen_random_uuid()::text,'-',''),1,8));
 insert into pos_sales(vendor_id,location_id,sale_no,idempotency_key,cashier_id,subtotal,discount_amount,tax_rate,tax_amount,total,currency,exchange_rate,payment_method,payment_status,cash_received,change_due,note,paid_at)
 values(p_vendor,p_location,v_no,p_idempotency_key,p_actor,v_subtotal,v_discount,coalesce(p_tax_rate,0),v_tax,v_total,v_currency,v_fx,v_method,
 case when v_method='cash' then 'paid' else 'pending' end,case when v_method='cash' then v_cash else null end,v_change,nullif(btrim(coalesce(p_note,'')),''),case when v_method='cash' then now() else null end)
 returning id into v_sale;
 for v_line in select value from jsonb_array_elements(p_items) loop
  v_item_id:=(v_line->>'item_id')::uuid; v_qty:=(v_line->>'quantity')::int;
  select * into v_item from inventory_items where id=v_item_id and vendor_id=p_vendor and not archived;
  insert into pos_sale_lines(sale_id,vendor_id,item_id,item_name,sku,barcode,quantity,unit_price,unit_cost,line_total)
  values(v_sale,p_vendor,v_item_id,v_item.name,v_item.sku,v_item.barcode,v_qty,round(v_item.sell_price*v_fx,2),
   case when v_item.cost_price is not null then round(v_item.cost_price*v_fx,2) else null end,round(v_item.sell_price*v_fx*v_qty,2));
  update inventory_levels il set on_hand=il.on_hand-v_qty,updated_at=now() where il.item_id=v_item_id and il.location_id=p_location;
  insert into inventory_movements(vendor_id,item_id,location_id,delta,on_hand_after,reason,note,actor_id,unit_cost,total_cost,unit_price,total_price,reference_type,reference_id)
  select p_vendor,v_item_id,p_location,-v_qty,il.on_hand,'sale',v_no,p_actor,v_item.cost_price,
   case when v_item.cost_price is not null then round(v_item.cost_price*v_qty,2) else null end,
   v_item.sell_price,round(v_item.sell_price*v_qty,2),'pos_sale',v_sale
  from inventory_levels il where il.item_id=v_item_id and il.location_id=p_location;
 end loop;
 insert into pos_payments(vendor_id,sale_id,method,amount,currency,status)
 values(p_vendor,v_sale,v_method,v_total,v_currency,case when v_method='cash' then 'paid' else 'pending' end);
 return jsonb_build_object('sale_id',v_sale,'sale_no',v_no,'subtotal',v_subtotal,'discount_amount',v_discount,'tax_amount',v_tax,'total',v_total,'currency',v_currency,'exchange_rate',v_fx,'payment_status',case when v_method='cash' then 'paid' else 'pending' end,'cash_received',case when v_method='cash' then v_cash else null end,'change_due',v_change,'replayed',false);
end $$;

create or replace function public.pos_verify_qr_payment(p_vendor uuid,p_sale uuid,p_actor uuid,p_reference text default null)
returns jsonb language plpgsql security definer set search_path=public as $$
declare s public.pos_sales%rowtype;
begin
 select * into s from pos_sales where id=p_sale and vendor_id=p_vendor for update;
 if not found then raise exception 'pos_sale_not_found'; end if;
 if s.payment_method<>'qr' then raise exception 'pos_not_qr_sale'; end if;
 if s.payment_status<>'pending' then raise exception 'pos_sale_not_pending'; end if;
 update pos_sales set payment_status='paid',paid_at=now() where id=s.id;
 update pos_payments set status='paid',verified_by=p_actor,verified_at=now(),reference=nullif(btrim(coalesce(p_reference,'')),'') where sale_id=s.id and vendor_id=p_vendor and status='pending';
 return jsonb_build_object('sale_id',s.id,'payment_status','paid');
end $$;

create or replace function public.pos_cancel_pending_sale(p_vendor uuid,p_sale uuid,p_actor uuid)
returns jsonb language plpgsql security definer set search_path=public as $$
declare s public.pos_sales%rowtype; ln record; qty_after int;
begin
 select * into s from pos_sales where id=p_sale and vendor_id=p_vendor for update;
 if not found then raise exception 'pos_sale_not_found'; end if;
 if s.payment_status<>'pending' then raise exception 'pos_sale_not_pending'; end if;
 for ln in select * from pos_sale_lines where sale_id=s.id and vendor_id=p_vendor order by item_id loop
  insert into inventory_levels(item_id,location_id,on_hand) values(ln.item_id,s.location_id,0) on conflict(item_id,location_id) do nothing;
  update inventory_levels il set on_hand=il.on_hand+ln.quantity,updated_at=now()
   where il.item_id=ln.item_id and il.location_id=s.location_id returning il.on_hand into qty_after;
  insert into inventory_movements(vendor_id,item_id,location_id,delta,on_hand_after,reason,note,actor_id,unit_cost,total_cost,reference_type,reference_id)
  values(p_vendor,ln.item_id,s.location_id,ln.quantity,qty_after,'return_in',s.sale_no,p_actor,
   case when ln.unit_cost is not null then round(ln.unit_cost/nullif(s.exchange_rate,0),2) else null end,
   case when ln.unit_cost is not null then round(ln.unit_cost*ln.quantity/nullif(s.exchange_rate,0),2) else null end,'pos_sale',s.id);
 end loop;
 update pos_sales set payment_status='cancelled' where id=s.id;
 update pos_payments set status='cancelled' where sale_id=s.id and vendor_id=p_vendor;
 return jsonb_build_object('sale_id',s.id,'payment_status','cancelled');
end $$;

revoke all on function public.pos_checkout(uuid,uuid,uuid,text,jsonb,text,text,numeric,numeric,numeric,numeric,text) from public,anon,authenticated;
revoke all on function public.pos_verify_qr_payment(uuid,uuid,uuid,text) from public,anon,authenticated;
revoke all on function public.pos_cancel_pending_sale(uuid,uuid,uuid) from public,anon,authenticated;
grant execute on function public.pos_checkout(uuid,uuid,uuid,text,jsonb,text,text,numeric,numeric,numeric,numeric,text) to service_role;
grant execute on function public.pos_verify_qr_payment(uuid,uuid,uuid,text) to service_role;
grant execute on function public.pos_cancel_pending_sale(uuid,uuid,uuid) to service_role;
