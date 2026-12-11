// POS API. The database RPC is the only path that changes inventory during checkout.
export function registerPosRoutes(app,{supabase,authenticate,clean,fail,upload,uploadToTelegram,imageUploadError,deleteTelegramMessage,mediaProxyUrl}) {
 const resolveShop=async(req,res,next)=>{
  try{
   const requested=clean(req.get('x-shop-id'),60);
   const {data:own}=await supabase.from('vendors').select('id,user_id,status,store_name,store_location,description,store_logo_file_id,store_logo_message_id').eq('user_id',req.user.id).maybeSingle();
   if(!requested||requested===own?.id){
    if(!own)return fail(res,403,'Open a shop to use POS.');
    if(own.status!=='approved')return fail(res,403,'Verify your shop before using POS.');
    req.vendor=own;req.shopRole='owner';req.perms=new Set(['stock_view','stock_edit','cost_view','team']);return next();
   }
   const {data:m}=await supabase.from('shop_members').select('id,role,permissions,locations,vendors(id,user_id,status,store_name,store_location,description,store_logo_file_id,store_logo_message_id)')
    .eq('vendor_id',requested).eq('user_id',req.user.id).eq('status','active').maybeSingle();
   if(!m||m.vendors?.status!=='approved')return fail(res,403,'You do not have access to this shop.');
   req.vendor=m.vendors;req.shopRole=m.role;req.perms=new Set(m.permissions||[]);
   req.allowedLocs=m.locations?.length?m.locations:null;return next();
  }catch(e){console.error('POS access failed:',e.message);return fail(res,500,'Could not open POS.');}
 };
 const guard=[authenticate,resolveShop];
 const need=p=>(req,res,next)=>req.perms.has(p)?next():fail(res,403,'You do not have permission for this action.');
 const locAllowed=(req,id)=>!req.allowedLocs||req.allowedLocs.includes(id);
 const rpcError=(res,e)=>{
  const m=String(e?.message||'');
  const cases=[['inventory_not_enough_stock',409,'Not enough available stock.'],['inventory_item_not_found',404,'Product not found.'],['inventory_location_not_found',404,'Stock location not found.'],['pos_cash_insufficient',400,'Cash received is less than the total.'],['pos_invalid_discount',400,'Discount is invalid.'],['pos_invalid_items',400,'Cart is invalid.'],['pos_invalid_payment_method',400,'Payment method is invalid.'],['pos_invalid_currency',400,'Currency is invalid.'],['pos_invalid_exchange_rate',400,'Exchange rate must be between 1,000 and 10,000.'],['pos_item_price_missing',400,'A product has no selling price.'],['pos_sale_not_pending',409,'This sale is no longer pending.'],['pos_sale_not_found',404,'Sale not found.'],['pos_not_qr_sale',400,'This is not a QR sale.']];
  const hit=cases.find(([key])=>m.includes(key));if(hit)return fail(res,hit[1],hit[2]);
  console.error('POS RPC failed:',m);return fail(res,500,'POS operation failed.');
 };
 async function locations(req){
  const {data,error}=await supabase.from('inventory_locations').select('id,name,sort_order').eq('vendor_id',req.vendor.id).order('sort_order').order('created_at');
  if(error)throw error;let rows=(data||[]).filter(x=>locAllowed(req,x.id));
  if(!rows.length&&req.shopRole==='owner'&&!(data||[]).length){
   const r=await supabase.from('inventory_locations').insert({vendor_id:req.vendor.id,name:'ហាង',sort_order:0}).select('id,name,sort_order').single();
   if(r.error)throw r.error;rows=[r.data];
  }return rows;
 }
 app.get('/api/pos/bootstrap',...guard,need('stock_view'),async(req,res)=>{
  try{
   const locs=await locations(req);if(!locs.length)return fail(res,403,'No stock location is assigned to your account.');
   const {data,error}=await supabase.from('inventory_items').select('id,name,sku,barcode,category,subcategory,sell_price,cost_price,image_url,inventory_levels(location_id,on_hand,unavailable)')
    .eq('vendor_id',req.vendor.id).eq('archived',false).order('name').limit(5000);
   if(error)throw error;
   const products=(data||[]).map(({inventory_levels:levels,...item})=>({...item,cost_price:req.perms.has('cost_view')?item.cost_price:null,
    levels:(levels||[]).filter(l=>locAllowed(req,l.location_id)).map(l=>({location_id:l.location_id,on_hand:l.on_hand,unavailable:l.unavailable}))}));
   res.set('Cache-Control','no-store').json({data:{shop:{id:req.vendor.id,name:req.vendor.store_name,role:req.shopRole},locations:locs,products,permissions:[...req.perms],can_view_cost:req.perms.has('cost_view')}});
  }catch(e){console.error('POS bootstrap failed:',e.message);return fail(res,500,'Could not load POS data.');}
 });
 app.post('/api/pos/checkout',...guard,need('stock_view'),async(req,res)=>{
  if(req.shopRole!=='owner'&&!req.perms.has('stock_edit'))return fail(res,403,'You do not have permission to sell from POS.');
  const location=clean(req.body?.location_id,60);if(!locAllowed(req,location))return fail(res,403,'This stock location is not assigned to you.');
  if(!Array.isArray(req.body?.items)||!req.body.items.length||req.body.items.length>100)return fail(res,400,'Add products to the cart.');
  const items=[];
  for(const x of req.body.items){const id=clean(x?.item_id,60),qty=Number(x?.quantity);if(!/^[0-9a-f-]{36}$/i.test(id)||!Number.isInteger(qty)||qty<1||qty>100000)return fail(res,400,'Cart quantity is invalid.');items.push({item_id:id,quantity:qty});}
  const discount=Number(req.body?.discount_amount||0),tax=Number(req.body?.tax_rate||0),currency=req.body?.currency==='KHR'?'KHR':req.body?.currency==='USD'?'USD':'';
  const method=req.body?.payment_method==='cash'?'cash':req.body?.payment_method==='qr'?'qr':'';
  const fx=Number(req.body?.exchange_rate??4100),cash=req.body?.cash_received==null?null:Number(req.body.cash_received);
  if(!currency||!method||!Number.isFinite(fx)||!Number.isFinite(discount)||discount<0||!Number.isFinite(tax)||tax<0||tax>30||(currency==='KHR'&&(fx<1000||fx>10000)))return fail(res,400,'Payment, exchange rate, discount or tax is invalid.');
  if(method==='cash'&&(cash===null||!Number.isFinite(cash)||cash<0))return fail(res,400,'Enter the cash received.');
  if((discount>0||tax>0)&&req.shopRole!=='owner'&&!req.perms.has('product_edit'))return fail(res,403,'Only the owner or manager can apply discount or tax.');
  const key=clean(req.body?.idempotency_key,100);
  const {data,error}=await supabase.rpc('pos_checkout',{p_vendor:req.vendor.id,p_location:location,p_actor:req.user.id,p_idempotency_key:key,p_items:items,
   p_payment_method:method,p_currency:currency,p_exchange_rate:fx,p_cash_received:cash,p_discount_amount:discount,p_tax_rate:tax,p_note:clean(req.body?.note,500)||null});
  if(error)return rpcError(res,error);return res.status(data?.replayed?200:201).json({data});
 });
 app.get('/api/pos/sales',...guard,need('stock_view'),async(req,res)=>{
  const limit=Math.min(Math.max(Number(req.query.limit)||50,1),100);
  let query=supabase.from('pos_sales').select('id,location_id,sale_no,subtotal,discount_amount,tax_amount,total,currency,exchange_rate,payment_method,payment_status,cash_received,change_due,cashier_id,created_at,paid_at,pos_sale_lines(id,item_name,sku,quantity,unit_price,line_total)')
   .eq('vendor_id',req.vendor.id).order('created_at',{ascending:false}).limit(limit);
  if(req.allowedLocs)query=query.in('location_id',req.allowedLocs);
  const {data,error}=await query;
  if(error){console.error('POS sales list failed:',error.message);return fail(res,500,'Could not load sales history.');}
  return res.json({data:data||[]});
 });
 app.post('/api/pos/sales/:id/verify-qr',...guard,need('stock_view'),async(req,res)=>{
  if(req.shopRole!=='owner'&&!req.perms.has('product_edit'))return fail(res,403,'Only the owner or manager can verify QR payments.');
  const id=clean(req.params.id,60);if(!/^[0-9a-f-]{36}$/i.test(id))return fail(res,400,'Sale ID is invalid.');
  const {data,error}=await supabase.rpc('pos_verify_qr_payment',{p_vendor:req.vendor.id,p_sale:id,p_actor:req.user.id,p_reference:clean(req.body?.reference,120)||null});
  if(error)return rpcError(res,error);return res.json({data});
 });
 app.post('/api/pos/sales/:id/cancel-pending',...guard,need('stock_view'),async(req,res)=>{
  if(req.shopRole!=='owner'&&!req.perms.has('product_edit'))return fail(res,403,'Only the owner or manager can cancel pending sales.');
  const id=clean(req.params.id,60);if(!/^[0-9a-f-]{36}$/i.test(id))return fail(res,400,'Sale ID is invalid.');
  const {data,error}=await supabase.rpc('pos_cancel_pending_sale',{p_vendor:req.vendor.id,p_sale:id,p_actor:req.user.id});
  if(error)return rpcError(res,error);return res.json({data});
 });
 app.get('/api/pos/reports',...guard,need('stock_view'),async(req,res)=>{
  try{
   const from=clean(req.query.from,10),to=clean(req.query.to,10);
   const start=/^\d{4}-\d{2}-\d{2}$/.test(from)?from+'T00:00:00.000Z':new Date(Date.now()-6*864e5).toISOString();
   const end=/^\d{4}-\d{2}-\d{2}$/.test(to)?to+'T23:59:59.999Z':new Date().toISOString();
   let query=supabase.from('pos_sales').select('id,location_id,total,currency,payment_status,created_at,pos_sale_lines(item_name,quantity,line_total,unit_cost)')
    .eq('vendor_id',req.vendor.id).eq('payment_status','paid').gte('created_at',start).lte('created_at',end).order('created_at',{ascending:false}).limit(5000);
   if(req.allowedLocs)query=query.in('location_id',req.allowedLocs);
   const {data,error}=await query;
   if(error)throw error;const rows=data||[],totals={},best={};let grossProfit=0,hasCost=req.perms.has('cost_view');
   for(const sale of rows){totals[sale.currency]=(totals[sale.currency]||0)+Number(sale.total||0);for(const line of sale.pos_sale_lines||[]){best[line.item_name]=(best[line.item_name]||0)+Number(line.quantity||0);if(hasCost&&line.unit_cost!=null)grossProfit+=Number(line.line_total)-Number(line.unit_cost)*Number(line.quantity);}}
   return res.json({data:{count:rows.length,totals,gross_profit:hasCost?grossProfit:null,best_sellers:Object.entries(best).map(([name,quantity])=>({name,quantity})).sort((a,b)=>b.quantity-a.quantity).slice(0,10)}});
  }catch(e){console.error('POS reports failed:',e.message);return fail(res,500,'Could not load sales report.');}
 });

 // POS settings are scoped to the verified shop resolved above. Only the owner or a team
 // member with the team permission can change shared settings.
 const canManageSettings=req=>req.shopRole==='owner'||req.perms.has('team');
 const settingsGuard=[...guard,need('stock_view')];
 const presetImage='/pos/settings/assets/categories/beverages.svg';
 const readSettings=async vendorId=>{
  const {data,error}=await supabase.from('pos_settings').select('shop_subtitle,display_style,logo_preset,categories').eq('vendor_id',vendorId).maybeSingle();
  if(error)throw error;
  return data||{shop_subtitle:'',display_style:'image-custom',logo_preset:null,categories:[]};
 };
 const shapeCategories=(categories=[])=>categories.map(cat=>({
  id:cat.id,name:cat.name,image:cat.image_file_id&&mediaProxyUrl?mediaProxyUrl(cat.image_file_id):(cat.image_preset||presetImage),
  image_file_id:cat.image_file_id||null,
  subcategories:Array.isArray(cat.subcategories)?cat.subcategories:[]
 }));
 const seedCategories=async vendorId=>{
  const {data,error}=await supabase.from('inventory_items').select('category').eq('vendor_id',vendorId).eq('archived',false).not('category','is',null).limit(5000);
  if(error)throw error;
  const names=[...new Set((data||[]).map(x=>String(x.category||'').trim()).filter(Boolean))].sort((a,b)=>a.localeCompare(b));
  return names.map((name,index)=>({id:'legacy-'+index,name,image:presetImage,subcategories:[]}));
 };
 const validCategories=(input,old=[])=>{
  if(!Array.isArray(input)||input.length>100) return null;
  const ids=new Set(),names=new Set();
  const result=[];
  for(const raw of input){
   const id=clean(raw?.id,64),name=clean(raw?.name,60);
   if(!id||!name||ids.has(id)||names.has(name.toLocaleLowerCase())||!Array.isArray(raw?.subcategories)||raw.subcategories.length>100)return null;
   ids.add(id);names.add(name.toLocaleLowerCase());
   const previous=old.find(x=>x.id===id);
   const imagePreset=typeof raw.image==='string'&&/^\/pos\/settings\/assets\/categories\/[a-z0-9-]+\.svg$/i.test(raw.image)?raw.image:(previous?.image_preset||presetImage);
   const subs=[],subIds=new Set(),subNames=new Set();
   for(const sub of raw.subcategories){
    const subId=clean(sub?.id,64),subName=clean(sub?.name,60);
    if(!subId||!subName||subIds.has(subId)||subNames.has(subName.toLocaleLowerCase()))return null;
    subIds.add(subId);subNames.add(subName.toLocaleLowerCase());
    subs.push({id:subId,name:subName});
   }
   result.push({id,name,image_preset:imagePreset,image_file_id:raw.clear_image?null:(previous?.image_file_id||null),image_message_id:raw.clear_image?null:(previous?.image_message_id||null),subcategories:subs});
  }
  return result;
 };
 app.get('/api/pos/settings',...settingsGuard,async(req,res)=>{
  try{
   const settings=await readSettings(req.vendor.id);
   const categories=settings.categories?.length?settings.categories:await seedCategories(req.vendor.id);
   return res.set('Cache-Control','no-store').json({data:{
    shop:{id:req.vendor.id,name:req.vendor.store_name,tagline:settings.shop_subtitle||'',store_location:req.vendor.store_location||'',description:req.vendor.description||'',logo:settings.logo_preset||(req.vendor.store_logo_file_id&&mediaProxyUrl?mediaProxyUrl(req.vendor.store_logo_file_id):null),logo_preset:settings.logo_preset||null,role:req.shopRole},
    displayStyle:settings.display_style||'image-custom',categories:shapeCategories(categories),permissions:[...req.perms],can_manage_settings:canManageSettings(req)
   }});
  }catch(e){console.error('POS settings load failed:',e.message);return fail(res,500,'Could not load POS settings.');}
 });
 app.patch('/api/pos/settings',...settingsGuard,async(req,res)=>{
  if(!canManageSettings(req))return fail(res,403,'Only the shop owner or an authorized manager can change POS settings.');
  try{
   const old=await readSettings(req.vendor.id),oldCategories=old.categories?.length?old.categories:await seedCategories(req.vendor.id);
   const subtitle=clean(req.body?.shop_subtitle,64);
   const shopName=req.body?.store_name===undefined?req.vendor.store_name:clean(req.body.store_name,80);
   const shopLocation=req.body?.store_location===undefined?req.vendor.store_location:clean(req.body.store_location,160);
   const description=req.body?.description===undefined?req.vendor.description:clean(req.body.description,500);
   if(shopName.length<2)return fail(res,400,'Shop name must contain at least 2 characters.');
   const displayStyle=['dropdown','image-custom','list'].includes(req.body?.display_style)?req.body.display_style:null;
   if(req.body?.display_style!==undefined&&!displayStyle)return fail(res,400,'Choose a valid category display style.');
   const logoPreset=req.body?.logo_preset===null?null:(typeof req.body?.logo_preset==='string'&&/^\/pos\/settings\/assets\/logo\/[a-z0-9-]+\.svg$/i.test(req.body.logo_preset)?req.body.logo_preset:old.logo_preset||null);
   const categories=req.body?.categories===undefined?oldCategories:validCategories(req.body.categories,oldCategories);
   if(!categories)return fail(res,400,'Category or subcategory details are invalid.');
   const nextById=new Map(categories.map(x=>[x.id,x]));
   // Keep inventory labels in sync when an existing category or subcategory is renamed.
   for(const before of oldCategories){
    const after=nextById.get(before.id);
    if(!after){
     const {count,error}=await supabase.from('inventory_items').select('id',{count:'exact',head:true}).eq('vendor_id',req.vendor.id).eq('category',before.name).eq('archived',false);
     if(error)throw error;if(count)return fail(res,409,'Move the products out of this category before deleting it.');
     continue;
    }
    if(before.name!==after.name){
     const {error}=await supabase.from('inventory_items').update({category:after.name,updated_at:new Date().toISOString()}).eq('vendor_id',req.vendor.id).eq('category',before.name).eq('archived',false);
     if(error)throw error;
    }
    for(const sub of before.subcategories||[]){
     const next=after.subcategories.find(x=>x.id===sub.id);
     if(!next){
      const {count,error}=await supabase.from('inventory_items').select('id',{count:'exact',head:true}).eq('vendor_id',req.vendor.id).eq('category',after.name).eq('subcategory',sub.name).eq('archived',false);
      if(error)throw error;if(count)return fail(res,409,'Move the products out of this subcategory before deleting it.');
     }else if(next.name!==sub.name){
      const {error}=await supabase.from('inventory_items').update({subcategory:next.name,updated_at:new Date().toISOString()}).eq('vendor_id',req.vendor.id).eq('category',after.name).eq('subcategory',sub.name).eq('archived',false);
      if(error)throw error;
     }
    }
   }
   const payload={vendor_id:req.vendor.id,shop_subtitle:subtitle,display_style:displayStyle||old.display_style||'image-custom',logo_preset:logoPreset,categories,updated_at:new Date().toISOString()};
   const {error}=await supabase.from('pos_settings').upsert(payload,{onConflict:'vendor_id'});
   if(error)throw error;
   const {error:shopError}=await supabase.from('vendors').update({store_name:shopName,store_location:shopLocation,description}).eq('id',req.vendor.id);
   if(shopError)throw shopError;
   if(shopName!==req.vendor.store_name){
    const {error:historyError}=await supabase.from('vendor_shop_name_history').insert({vendor_id:req.vendor.id,previous_store_name:req.vendor.store_name,new_store_name:shopName,changed_by_user_id:req.user.id});
    if(historyError){await supabase.from('vendors').update({store_name:req.vendor.store_name}).eq('id',req.vendor.id);throw historyError;}
   }
   for(const before of oldCategories){
    const after=nextById.get(before.id);
    if(before.image_message_id&&(!after||after.image_message_id!==before.image_message_id)&&deleteTelegramMessage){
     await deleteTelegramMessage(before.image_message_id).catch(error=>console.warn('Old POS category image cleanup failed:',error.message));
    }
   }
   return res.json({data:{shop:{name:shopName,store_location:shopLocation,description},shop_subtitle:subtitle,display_style:payload.display_style,logo_preset:logoPreset,categories:shapeCategories(categories)}});
  }catch(e){console.error('POS settings save failed:',e.message);return fail(res,500,'Could not save POS settings.');}
 });
 app.post('/api/pos/settings/categories/:categoryId/image',...settingsGuard,upload.single('image'),async(req,res)=>{
  if(!canManageSettings(req))return fail(res,403,'Only the shop owner or an authorized manager can change POS settings.');
  const file=req.file;if(!file)return fail(res,400,'Choose an image to upload.');
  const invalid=imageUploadError?.(file);if(invalid)return fail(res,400,invalid);
  let uploaded;
  try{
   const settings=await readSettings(req.vendor.id),categories=settings.categories?.length?settings.categories:await seedCategories(req.vendor.id);
   const category=categories.find(x=>x.id===clean(req.params.categoryId,64));if(!category)return fail(res,404,'Category not found.');
   const oldMessageId=category.image_message_id;
   uploaded=await uploadToTelegram(file);
   category.image_file_id=uploaded.fileId;category.image_message_id=uploaded.messageId;
   const {error}=await supabase.from('pos_settings').upsert({vendor_id:req.vendor.id,shop_subtitle:settings.shop_subtitle||'',display_style:settings.display_style||'image-custom',logo_preset:settings.logo_preset||null,categories,updated_at:new Date().toISOString()},{onConflict:'vendor_id'});
   if(error)throw error;
   if(oldMessageId&&deleteTelegramMessage)await deleteTelegramMessage(oldMessageId);
   return res.json({data:{image:mediaProxyUrl?mediaProxyUrl(uploaded.fileId):null}});
  }catch(e){
   if(uploaded?.messageId&&deleteTelegramMessage)await deleteTelegramMessage(uploaded.messageId);
   console.error('POS category image upload failed:',e.message);return fail(res,500,'Could not upload the category image.');
  }
 });
 app.post('/api/pos/settings/logo',...settingsGuard,upload.single('logo'),async(req,res)=>{
  if(!canManageSettings(req))return fail(res,403,'Only the shop owner or an authorized manager can change POS settings.');
  const file=req.file;if(!file)return fail(res,400,'Choose a logo image to upload.');
  const invalid=imageUploadError?.(file);if(invalid)return fail(res,400,invalid);
  let uploaded,updatedVendor=false;
  let settings;
  try{
   settings=await readSettings(req.vendor.id);
   uploaded=await uploadToTelegram(file);
   const {error}=await supabase.from('vendors').update({store_logo_file_id:uploaded.fileId,store_logo_message_id:uploaded.messageId}).eq('id',req.vendor.id);
   if(error)throw error;
   updatedVendor=true;
   const {error:settingsError}=await supabase.from('pos_settings').upsert({vendor_id:req.vendor.id,shop_subtitle:settings.shop_subtitle||'',display_style:settings.display_style||'image-custom',logo_preset:null,categories:settings.categories||[],updated_at:new Date().toISOString()},{onConflict:'vendor_id'});
   if(settingsError)throw settingsError;
   if(req.vendor.store_logo_message_id&&deleteTelegramMessage)await deleteTelegramMessage(req.vendor.store_logo_message_id);
   return res.json({data:{logo:mediaProxyUrl?mediaProxyUrl(uploaded.fileId):null}});
  }catch(e){
   if(updatedVendor)await supabase.from('vendors').update({store_logo_file_id:req.vendor.store_logo_file_id||null,store_logo_message_id:req.vendor.store_logo_message_id||null}).eq('id',req.vendor.id);
   if(uploaded?.messageId&&deleteTelegramMessage)await deleteTelegramMessage(uploaded.messageId);
   console.error('POS logo upload failed:',e.message);return fail(res,500,'Could not upload the shop logo.');
  }
 });
}
