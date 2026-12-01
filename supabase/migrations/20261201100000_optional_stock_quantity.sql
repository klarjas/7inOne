-- Optional counted stock.
-- stock          = availability flag set by the seller (1 in stock, 0 out of stock).
-- stock_quantity = optional count. NULL means unlimited (the default).
--                  When set, checkout cannot buy more than is left and decrements it;
--                  reaching 0 marks the item out of stock. Cancelling an order adds the
--                  quantity back and, if the item had sold out, puts it back in stock.
-- Function bodies are otherwise unchanged from 20261201090000; existing grants are kept.

alter table public.products add column if not exists stock_quantity integer
  check (stock_quantity is null or stock_quantity >= 0);
alter table public.product_variants add column if not exists stock_quantity integer
  check (stock_quantity is null or stock_quantity >= 0);

create or replace function public.place_marketplace_order(
  p_customer_id uuid,
  p_customer_name text,
  p_customer_phone text,
  p_delivery_address text,
  p_delivery_note text,
  p_payment_method text,
  p_items jsonb
)
returns uuid
language plpgsql
security definer
set search_path to 'public'
as $function$
declare
  v_order_id uuid;
  v_total numeric(12,2) := 0;
  v_item jsonb;
  v_product public.products%rowtype;
  v_variant public.product_variants%rowtype;
  v_variant_id uuid;
  v_qty integer;
  v_unit_price numeric(14,2);
  v_variant_label text;
  v_variant_sku text;
begin
  if coalesce(auth.jwt()->>'role', '') <> 'service_role'
    and (auth.uid() is null or auth.uid() <> p_customer_id) then
    raise exception 'Authentication required';
  end if;
  if length(trim(coalesce(p_customer_name,''))) < 2 then raise exception 'Customer name is required'; end if;
  if length(trim(coalesce(p_customer_phone,''))) < 6 then raise exception 'Valid phone number is required'; end if;
  if length(trim(coalesce(p_delivery_address,''))) < 5 then raise exception 'Delivery address is required'; end if;
  if p_payment_method not in ('cash_on_delivery','bank_transfer') then raise exception 'Invalid payment method'; end if;
  if jsonb_typeof(p_items) <> 'array' or jsonb_array_length(p_items) = 0 or jsonb_array_length(p_items) > 50 then
    raise exception 'Cart is empty or too large';
  end if;

  -- Validate every product and selected variant before creating the order.
  for v_item in select value from jsonb_array_elements(p_items)
  loop
    v_qty := (v_item->>'quantity')::integer;
    if v_qty < 1 or v_qty > 99 then raise exception 'Invalid quantity'; end if;
    select p.* into v_product
    from public.products p
    join public.vendors v on v.id = p.vendor_id
    where p.id = (v_item->>'product_id')::uuid
      and p.status = 'active'
      and v.status in ('approved','pending','rejected')
      and v.user_id <> p_customer_id
      and p.renewed_at >= now() - interval '7 days'
    for update of p;
    if not found then raise exception 'A product is no longer available or cannot be purchased by its owner'; end if;
    if v_product.stock <= 0 then raise exception 'Out of stock: %', v_product.title; end if;
    if v_product.stock_quantity is not null and v_product.stock_quantity < v_qty then
      raise exception 'Only % left for %', v_product.stock_quantity, v_product.title;
    end if;

    v_variant_id := nullif(v_item->>'variant_id','')::uuid;
    if v_variant_id is not null then
      select * into v_variant
      from public.product_variants
      where id = v_variant_id and product_id = v_product.id and is_active = true
      for update;
      if not found then raise exception 'The selected product option is no longer available'; end if;
      if v_variant.stock <= 0 then raise exception 'Out of stock: selected option %', v_variant.option_value; end if;
      if v_variant.stock_quantity is not null and v_variant.stock_quantity < v_qty then
        raise exception 'Only % left for selected option %', v_variant.stock_quantity, v_variant.option_value;
      end if;
      v_unit_price := v_variant.price;
    else
      v_unit_price := v_product.price;
    end if;
    v_total := v_total + (v_unit_price * v_qty);
  end loop;

  insert into public.orders(customer_id, customer_name, customer_phone, delivery_address,
    delivery_note, payment_method, payment_status, total)
  values(p_customer_id, trim(p_customer_name), trim(p_customer_phone), trim(p_delivery_address),
    nullif(trim(coalesce(p_delivery_note,'')),''), p_payment_method,
    case when p_payment_method = 'bank_transfer' then 'pending_verification' else 'unpaid' end,
    v_total)
  returning id into v_order_id;

  for v_item in select value from jsonb_array_elements(p_items)
  loop
    v_qty := (v_item->>'quantity')::integer;
    v_variant_id := nullif(v_item->>'variant_id','')::uuid;
    select p.* into v_product from public.products p
    where p.id = (v_item->>'product_id')::uuid for update;
    -- Re-check counted stock after earlier lines in this cart (same product listed twice).
    if v_product.stock_quantity is not null and v_product.stock_quantity < v_qty then
      raise exception 'Only % left for %', v_product.stock_quantity, v_product.title;
    end if;

    v_variant_label := null;
    v_variant_sku := null;
    if v_variant_id is not null then
      select * into v_variant from public.product_variants
      where id = v_variant_id and product_id = v_product.id and is_active = true
      for update;
      if not found or v_variant.stock <= 0
        or (v_variant.stock_quantity is not null and v_variant.stock_quantity < v_qty) then
        raise exception 'Selected option stock changed; please try again';
      end if;
      v_unit_price := v_variant.price;
      v_variant_label := concat_ws(': ', nullif(v_variant.option_name,''), v_variant.option_value);
      v_variant_sku := nullif(v_variant.sku,'');
      if v_variant.stock_quantity is not null then
        update public.product_variants
        set stock_quantity = stock_quantity - v_qty,
            stock = case when stock_quantity - v_qty <= 0 then 0 else stock end,
            updated_at = now()
        where id = v_variant_id;
      end if;
    else
      v_unit_price := v_product.price;
    end if;

    if v_product.stock_quantity is not null then
      update public.products
      set stock_quantity = stock_quantity - v_qty,
          stock = case when stock_quantity - v_qty <= 0 then 0 else stock end,
          updated_at = now()
      where id = v_product.id;
    end if;
    insert into public.order_items(order_id, product_id, vendor_id, quantity, unit_price, variant_id, variant_label, variant_sku)
    values(v_order_id, v_product.id, v_product.vendor_id, v_qty, v_unit_price, v_variant_id, v_variant_label, v_variant_sku);
  end loop;
  return v_order_id;
end;
$function$;

create or replace function public.update_vendor_order_fulfillment(
  p_order_id uuid,
  p_vendor_id uuid,
  p_status text
) returns text
language plpgsql
security definer
set search_path = public
as $$
declare
  v_item record;
  v_aggregate text;
begin
  if p_status not in ('processing','shipped','completed','cancelled') then
    raise exception 'Invalid order status';
  end if;

  perform 1 from public.orders where id = p_order_id for update;
  if not found then raise exception 'Order not found'; end if;
  if not exists (select 1 from public.order_items where order_id = p_order_id and vendor_id = p_vendor_id) then
    raise exception 'Order not found for this store';
  end if;

  for v_item in
    select id, product_id, variant_id, quantity, fulfillment_status
    from public.order_items
    where order_id = p_order_id and vendor_id = p_vendor_id
    for update
  loop
    if v_item.fulfillment_status = 'cancelled' and p_status <> 'cancelled' then
      raise exception 'A cancelled item cannot be reopened';
    end if;
    if v_item.fulfillment_status = 'shipped' and p_status = 'processing' then
      raise exception 'A shipped item cannot move back to processing';
    end if;
    if v_item.fulfillment_status = 'completed' and p_status <> 'completed' then
      raise exception 'A completed item cannot move to an earlier status';
    end if;
    if p_status = 'cancelled' and v_item.fulfillment_status in ('shipped','completed') then
      continue;
    end if;
    if p_status = 'cancelled' and v_item.fulfillment_status <> 'cancelled' then
      update public.products
      set stock_quantity = stock_quantity + v_item.quantity,
          stock = case when stock_quantity = 0 then 1 else stock end,
          updated_at = now()
      where id = v_item.product_id and stock_quantity is not null;
      if v_item.variant_id is not null then
        update public.product_variants
        set stock_quantity = stock_quantity + v_item.quantity,
            stock = case when stock_quantity = 0 then 1 else stock end,
            updated_at = now()
        where id = v_item.variant_id and stock_quantity is not null;
      end if;
    end if;
    update public.order_items
    set fulfillment_status = p_status
    where id = v_item.id;
  end loop;

  select case
    when count(*) > 0 and bool_and(fulfillment_status = 'cancelled') then 'cancelled'
    when count(*) > 0
      and bool_and(fulfillment_status in ('completed','cancelled'))
      and bool_or(fulfillment_status = 'completed') then 'completed'
    when bool_or(fulfillment_status = 'shipped') then 'shipped'
    when bool_or(fulfillment_status = 'processing') then 'processing'
    else 'pending'
  end into v_aggregate
  from public.order_items
  where order_id = p_order_id;

  update public.orders
  set status = v_aggregate, updated_at = now()
  where id = p_order_id;
  return v_aggregate;
end;
$$;

create or replace function public.admin_cancel_marketplace_order(
  p_order_id uuid,
  p_payment_status text default null
) returns boolean
language plpgsql
security definer
set search_path = public
as $$
declare
  v_item record;
begin
  if p_payment_status is not null
    and p_payment_status not in ('unpaid','pending_verification','paid','refunded') then
    raise exception 'Invalid payment status';
  end if;

  perform 1 from public.orders where id = p_order_id for update;
  if not found then raise exception 'Order not found'; end if;

  for v_item in
    select id, product_id, variant_id, quantity, fulfillment_status
    from public.order_items
    where order_id = p_order_id
    for update
  loop
    if v_item.fulfillment_status not in ('cancelled','shipped','completed') then
      update public.products
      set stock_quantity = stock_quantity + v_item.quantity,
          stock = case when stock_quantity = 0 then 1 else stock end,
          updated_at = now()
      where id = v_item.product_id and stock_quantity is not null;
      if v_item.variant_id is not null then
        update public.product_variants
        set stock_quantity = stock_quantity + v_item.quantity,
            stock = case when stock_quantity = 0 then 1 else stock end,
            updated_at = now()
        where id = v_item.variant_id and stock_quantity is not null;
      end if;
      update public.order_items
      set fulfillment_status = 'cancelled'
      where id = v_item.id;
    end if;
  end loop;

  update public.orders
  set status = 'cancelled',
      payment_status = coalesce(p_payment_status, payment_status),
      updated_at = now()
  where id = p_order_id;
  return true;
end;
$$;
