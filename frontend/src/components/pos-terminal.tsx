'use client';

import { type ChangeEvent, type KeyboardEvent, useCallback, useEffect, useMemo, useState } from 'react';
import { getSupabaseBrowserClient } from '../lib/supabase';
import { platformConfig } from '../lib/platform-config';
import styles from './pos-terminal.module.css';

type Product={id:string;name:string;sku?:string|null;barcode?:string|null;category?:string|null;subcategory?:string|null;sell_price:number|null;image_url?:string|null;levels?:{location_id:string;on_hand:number;unavailable:number}[]};
type Location={id:string;name:string};
type Line={product:Product;quantity:number};
type Sale={id:string;sale_no:string;total:number;currency:string;payment_method:string;payment_status:string;created_at:string;pos_sale_lines?:{item_name:string;quantity:number;unit_price:number;line_total:number}[]};
type Locale='km'|'en'|'zh';
const demoProducts:Product[]=[
{id:'d1',name:'កាហ្វេកំប៉ុង',sku:'DR-001',category:'ភេសជ្ជៈ',sell_price:1.25,levels:[{location_id:'demo',on_hand:24,unavailable:0}]},
{id:'d2',name:'ទឹកសុទ្ធ 500ml',sku:'DR-002',category:'ភេសជ្ជៈ',sell_price:.5,levels:[{location_id:'demo',on_hand:60,unavailable:0}]},
{id:'d3',name:'នំបុ័ងសាំងវិច',sku:'FD-001',category:'អាហារ',sell_price:1.75,levels:[{location_id:'demo',on_hand:12,unavailable:0}]},
{id:'d4',name:'ស្ករគ្រាប់',sku:'FD-002',category:'អាហារ',sell_price:.25,levels:[{location_id:'demo',on_hand:100,unavailable:0}]},
{id:'d5',name:'សាប៊ូលាងដៃ',sku:'HC-001',category:'ប្រើប្រាស់',sell_price:2.5,levels:[{location_id:'demo',on_hand:18,unavailable:0}]},
{id:'d6',name:'ក្រដាសជូតមាត់',sku:'HC-002',category:'ប្រើប្រាស់',sell_price:1,levels:[{location_id:'demo',on_hand:32,unavailable:0}]},
{id:'d7',name:'ទឹកផ្លែឈើ',sku:'DR-003',category:'ភេសជ្ជៈ',sell_price:1.5,levels:[{location_id:'demo',on_hand:20,unavailable:0}]},
{id:'d8',name:'មីកញ្ចប់',sku:'FD-003',category:'អាហារ',sell_price:.75,levels:[{location_id:'demo',on_hand:45,unavailable:0}]}
];
const demoProductsByIndustry:Record<'cafe'|'mart'|'club',Product[]> = {
 cafe:[
  {id:'c1',name:'តែឡេមុនទឹកកក',sku:'CF-001',category:'Beverages',subcategory:'Iced Tea',sell_price:2.25,levels:[{location_id:'demo',on_hand:30,unavailable:0}]},
  {id:'c2',name:'ស្មូទីស្វាយ Passion',sku:'CF-002',category:'Beverages',subcategory:'Smoothies',sell_price:3.5,levels:[{location_id:'demo',on_hand:25,unavailable:0}]},
  {id:'c3',name:'កាហ្វេ Espresso',sku:'CF-003',category:'Specialty Coffee',subcategory:'Espresso',sell_price:2.1,levels:[{location_id:'demo',on_hand:20,unavailable:0}]},
  {id:'c4',name:'Iced Latte',sku:'CF-004',category:'Specialty Coffee',subcategory:'Iced Latte',sell_price:2.8,levels:[{location_id:'demo',on_hand:18,unavailable:0}]},
  {id:'c5',name:'Croissant ប័រ',sku:'FD-001',category:'Fresh Bakery',subcategory:'Croissants',sell_price:2.4,levels:[{location_id:'demo',on_hand:12,unavailable:0}]},
  {id:'c6',name:'នំប៉័ង Sourdough',sku:'FD-002',category:'Fresh Bakery',subcategory:'Sourdough',sell_price:4.5,levels:[{location_id:'demo',on_hand:16,unavailable:0}]},
  {id:'c7',name:'ដំឡូងបំពង',sku:'SN-001',category:'Snacks & Pantry',subcategory:'Chips & Crackers',sell_price:1.8,levels:[{location_id:'demo',on_hand:32,unavailable:0}]},
  {id:'c8',name:'គ្រាប់ស្វាយចន្ទី',sku:'SN-002',category:'Snacks & Pantry',subcategory:'Roasted Nuts',sell_price:4.9,levels:[{location_id:'demo',on_hand:20,unavailable:0}]},
  {id:'c9',name:'ផ្លែស្វាយស្រស់',sku:'PR-001',category:'Fresh Produce',subcategory:'Seasonal Fruits',sell_price:3.2,levels:[{location_id:'demo',on_hand:15,unavailable:0}]},
  {id:'c10',name:'នំស្រទាប់ស្លឹកតើយ',sku:'DS-001',category:'Pastries & Sweets',subcategory:'Slice Cakes',sell_price:3.6,levels:[{location_id:'demo',on_hand:10,unavailable:0}]}
 ],
 mart:demoProducts,
 club:[
  {id:'k1',name:'សំបុត្រចូល Club',sku:'TK-001',category:'សំបុត្រ',sell_price:5,levels:[{location_id:'demo',on_hand:100,unavailable:0}]},
  {id:'k2',name:'ភេសជ្ជៈ Soft Drink',sku:'DR-001',category:'ភេសជ្ជៈ',sell_price:2,levels:[{location_id:'demo',on_hand:40,unavailable:0}]},
  {id:'k3',name:'Cocktail Mocktail',sku:'DR-002',category:'ភេសជ្ជៈ',sell_price:4,levels:[{location_id:'demo',on_hand:25,unavailable:0}]},
  {id:'k4',name:'អាហារសម្រន់',sku:'FD-001',category:'អាហារ',sell_price:3.5,levels:[{location_id:'demo',on_hand:18,unavailable:0}]},
  {id:'k5',name:'កក់តុ VIP',sku:'SV-001',category:'សេវាកម្ម',sell_price:20,levels:[{location_id:'demo',on_hand:8,unavailable:0}]}
 ]
};
const labels={
 km:{title:'ប្រព័ន្ធលក់ POS',terminal:'ផ្ទាំងលក់',sales:'ប្រវត្តិលក់',reports:'របាយការណ៍',search:'ស្វែងរក ឬស្កេន Barcode',all:'ទាំងអស់',cart:'កន្ត្រក',empty:'មិនទាន់មានទំនិញ',subtotal:'សរុបរង',discount:'បញ្ចុះតម្លៃ',tax:'ពន្ធ %',total:'សរុបត្រូវបង់',cash:'សាច់ប្រាក់',qr:'QR Payment',received:'ប្រាក់ទទួល',change:'ប្រាក់អាប់',checkout:'បញ្ចប់ការលក់',clear:'សម្អាត',location:'ទីតាំងស្តុក',currency:'រូបិយប័ណ្ណ',exchange:'អត្រា 1 USD = KHR',pending:'រង់ចាំបញ្ជាក់',paid:'បានទូទាត់',verify:'បញ្ជាក់ QR',print:'បោះពុម្ពបង្កាន់ដៃ',loading:'កំពុងផ្ទុក...',login:'សូមចូលគណនីហាង ដើម្បីប្រើ POS។',noProducts:'មិនទាន់មានទំនិញក្នុងស្តុក។',success:'ការលក់បានរក្សាទុក។',failed:'មិនអាចបញ្ចប់ការលក់បានទេ។',count:'វិក្កយបត្រ',revenue:'ចំណូល',best:'ទំនិញលក់ដាច់',demo:'របៀបសាកល្បង',buyNow:'ទិញឥឡូវនេះ',demoNote:'ទិន្នន័យ Demo ដាច់ដោយឡែក។ មិនប៉ះពាល់ស្តុក ឬការលក់ពិតទេ.',receipt:'បង្កាន់ដៃ',status:'ស្ថានភាព',date:'កាលបរិច្ឆេទ',action:'សកម្មភាព',noSales:'មិនទាន់មានប្រវត្តិលក់។',cashShort:'ប្រាក់ទទួលមិនគ្រប់ទេ។',stock:'ស្តុក',close:'បិទ',settings:'ការកំណត់',shopIdentity:'ព័ត៌មានហាង',shopDesc:'ព័ត៌មានដែលបង្ហាញនៅលើ POS និងវិក្កយបត្រ។',shopLogo:'រូប Logo ហាង',shopName:'ឈ្មោះហាង',branch:'សាខា / ពាក្យពិពណ៌នា',changeImage:'ប្តូររូបភាព',imageHint:'អាចប្រើ JPG, PNG ឬ WEBP (អតិបរមា 8MB ក្នុងមួយរូប)។',imageSaved:'រូបភាពត្រូវបានរក្សាទុកក្នុង Demo។',fileTypeError:'សូមជ្រើសរើសរូប JPG, PNG ឬ WEBP។',fileSizeError:'រូបភាពធំពេក។ ទំហំអតិបរមា 8MB។',fileLimitError:'ទំហំរូបភាព Demo សរុបអាចប្រើបាន 20MB និងមិនលើស 10 រូប។',uploadFailed:'មិនអាចរក្សាទុករូបភាពបានទេ។ សូមសាកល្បងម្តងទៀត។',categoryDisplay:'របៀបបង្ហាញ Category',categoryDisplayDesc:'ជ្រើសរើសរបៀបបង្ហាញប្រភេទទំនិញនៅលើផ្ទាំងលក់។',dropdown:'Dropdown',dropdownDesc:'ជ្រើសរើសតាមបញ្ជី',imageCustom:'រូបភាពផ្ទាល់ខ្លួន',imageCustomDesc:'បង្ហាញជារូបភាព',list:'បញ្ជី',listDesc:'បង្ហាញជាជួរបញ្ជី',categories:'Categories និង Subcategories',categoryHint:'ការកែប្រែត្រូវបានរក្សាទុកក្នុង Demo នេះប៉ុណ្ណោះ។',addCategory:'បន្ថែម Category',newCategory:'Category ថ្មី',categoryName:'ឈ្មោះ Category',subcategories:'Subcategories (បំបែកដោយសញ្ញាក្បៀស)',remove:'លុប',livePreview:'មើលជាមុន POS',livePreviewDesc:'ទិដ្ឋភាពគំរូតាមរបៀប Category ដែលបានជ្រើស។'},
 en:{title:'Point of Sale',terminal:'Terminal',sales:'Sales history',reports:'Reports',search:'Search or scan barcode',all:'All',cart:'Cart',empty:'Your cart is empty',subtotal:'Subtotal',discount:'Discount',tax:'Tax %',total:'Total due',cash:'Cash',qr:'QR payment',received:'Cash received',change:'Change',checkout:'Complete sale',clear:'Clear',location:'Stock location',currency:'Currency',exchange:'1 USD = KHR',pending:'Pending',paid:'Paid',verify:'Verify QR',print:'Print receipt',loading:'Loading...',login:'Sign in to your shop account to use POS.',noProducts:'No inventory products yet.',success:'Sale saved.',failed:'Could not complete sale.',count:'Receipts',revenue:'Revenue',best:'Best sellers',demo:'Demo mode',buyNow:'Buy now',demoNote:'Isolated demo data. Real inventory and sales are not affected.',receipt:'Receipt',status:'Status',date:'Date',action:'Action',noSales:'No sales yet.',cashShort:'Cash received is insufficient.',stock:'Stock',close:'Close',settings:'Settings',shopIdentity:'Shop identity',shopDesc:'Information shown on the POS register and receipts.',shopLogo:'Shop logo',shopName:'Shop name',branch:'Branch / tagline',changeImage:'Change image',imageHint:'Use JPG, PNG or WEBP (maximum 8MB per image).',imageSaved:'Image saved in this demo.',fileTypeError:'Choose a JPG, PNG or WEBP image.',fileSizeError:'Image is too large. The limit is 8MB.',fileLimitError:'Demo images are limited to 10 files and 20MB total.',uploadFailed:'Could not save the image. Please try again.',categoryDisplay:'Category display style',categoryDisplayDesc:'Choose how categories appear on the register.',dropdown:'Dropdown',dropdownDesc:'Compact selector',imageCustom:'Image custom',imageCustomDesc:'Visual image tiles',list:'List',listDesc:'Scannable category rows',categories:'Categories & subcategories',categoryHint:'Changes are saved in this demo only.',addCategory:'Add category',newCategory:'New category',categoryName:'Category name',subcategories:'Subcategories (comma separated)',remove:'Remove',livePreview:'Live POS preview',livePreviewDesc:'Preview of the selected category style.'},
 zh:{title:'收银系统',terminal:'收银台',sales:'销售记录',reports:'报表',search:'搜索或扫描条码',all:'全部',cart:'购物车',empty:'购物车为空',subtotal:'小计',discount:'折扣',tax:'税率 %',total:'应付总额',cash:'现金',qr:'二维码支付',received:'实收现金',change:'找零',checkout:'完成销售',clear:'清空',location:'库存位置',currency:'货币',exchange:'1 美元 = 瑞尔',pending:'待确认',paid:'已支付',verify:'确认二维码支付',print:'打印收据',loading:'加载中...',login:'请登录商店账户以使用 POS。',noProducts:'暂无库存商品。',success:'销售已保存。',failed:'无法完成销售。',count:'订单数',revenue:'收入',best:'畅销商品',demo:'演示模式',buyNow:'立即购买',demoNote:'独立演示数据，不会影响真实库存或销售。',receipt:'收据',status:'状态',date:'日期',action:'操作',noSales:'暂无销售记录。',cashShort:'实收现金不足。',stock:'库存',close:'关闭',settings:'设置',shopIdentity:'店铺信息',shopDesc:'显示在收银台和收据上的信息。',shopLogo:'店铺标志',shopName:'店铺名称',branch:'分店 / 标语',changeImage:'更换图片',imageHint:'支持 JPG、PNG 或 WEBP（每张最大 8MB）。',imageSaved:'图片已保存在此演示中。',fileTypeError:'请选择 JPG、PNG 或 WEBP 图片。',fileSizeError:'图片过大。最大限制为 8MB。',fileLimitError:'演示图片最多 10 张，总大小不超过 20MB。',uploadFailed:'无法保存图片，请重试。',categoryDisplay:'分类显示方式',categoryDisplayDesc:'选择收银台上分类的显示方式。',dropdown:'下拉菜单',dropdownDesc:'紧凑选择器',imageCustom:'自定义图片',imageCustomDesc:'图片磁贴',list:'列表',listDesc:'分类行列表',categories:'分类和子分类',categoryHint:'更改仅保存在此演示中。',addCategory:'添加分类',newCategory:'新分类',categoryName:'分类名称',subcategories:'子分类（用逗号分隔）',remove:'删除',livePreview:'POS 实时预览',livePreviewDesc:'所选分类样式的预览。'}
} satisfies Record<Locale,Record<string,string>>;

function buildDemoReport(items:Sale[]){
 const totals:Record<string,number>={},best:Record<string,number>={};
 for(const sale of items){totals[sale.currency]=(totals[sale.currency]||0)+Number(sale.total||0);for(const line of sale.pos_sale_lines||[])best[line.item_name]=(best[line.item_name]||0)+Number(line.quantity||0);}
 return {count:items.length,totals,best_sellers:Object.entries(best).map(([name,quantity])=>({name,quantity})).sort((a,b)=>b.quantity-a.quantity).slice(0,10)};
}
const DEMO_MEDIA_PREFIX='phsar-pos-demo-media:',DEMO_MEDIA_DB='phsar-pos-demo-media-v1',DEMO_MEDIA_STORE='images';
const DEMO_MAX_IMAGE_BYTES=8*1024*1024,DEMO_MAX_TOTAL_BYTES=20*1024*1024,DEMO_MAX_IMAGES=10;
type DemoMediaRecord={key:string;blob:Blob;size:number;mime:string};
function openDemoMediaDb():Promise<IDBDatabase>{return new Promise((resolve,reject)=>{if(typeof indexedDB==='undefined'){reject(new Error('demo-media-unavailable'));return;}const request=indexedDB.open(DEMO_MEDIA_DB,1);request.onupgradeneeded=()=>{const db=request.result;if(!db.objectStoreNames.contains(DEMO_MEDIA_STORE))db.createObjectStore(DEMO_MEDIA_STORE,{keyPath:'key'});};request.onsuccess=()=>resolve(request.result);request.onerror=()=>reject(request.error||new Error('demo-media-unavailable'));});}
async function saveDemoMedia(key:string,file:File):Promise<void>{
 if(!['image/jpeg','image/png','image/webp'].includes(file.type))throw new Error('demo-media-type');
 if(file.size>DEMO_MAX_IMAGE_BYTES)throw new Error('demo-media-size');
 const db=await openDemoMediaDb();return new Promise((resolve,reject)=>{const tx=db.transaction(DEMO_MEDIA_STORE,'readwrite'),store=tx.objectStore(DEMO_MEDIA_STORE),request=store.getAll();let failure:Error|null=null;
 request.onsuccess=()=>{const records=request.result as DemoMediaRecord[],current=records.find(item=>item.key===key),count=records.length-(current?1:0),bytes=records.reduce((sum,item)=>sum+item.size,0)-(current?.size||0);if(count>=DEMO_MAX_IMAGES||bytes+file.size>DEMO_MAX_TOTAL_BYTES){failure=new Error('demo-media-limit');tx.abort();return;}store.put({key,blob:file,size:file.size,mime:file.type} satisfies DemoMediaRecord);};
 tx.oncomplete=()=>{db.close();resolve();};tx.onerror=()=>{db.close();reject(failure||tx.error||new Error('demo-media-save'));};tx.onabort=()=>{db.close();reject(failure||tx.error||new Error('demo-media-save'));};});
}
async function readDemoMedia(key:string):Promise<Blob|null>{const db=await openDemoMediaDb();return new Promise((resolve,reject)=>{const tx=db.transaction(DEMO_MEDIA_STORE,'readonly'),request=tx.objectStore(DEMO_MEDIA_STORE).get(key);request.onsuccess=()=>resolve((request.result as DemoMediaRecord|undefined)?.blob||null);request.onerror=()=>reject(request.error||new Error('demo-media-read'));tx.oncomplete=()=>db.close();tx.onerror=()=>{db.close();reject(tx.error||new Error('demo-media-read'));};});}
async function deleteDemoMedia(key:string):Promise<void>{const db=await openDemoMediaDb();return new Promise((resolve,reject)=>{const tx=db.transaction(DEMO_MEDIA_STORE,'readwrite');tx.objectStore(DEMO_MEDIA_STORE).delete(key);tx.oncomplete=()=>{db.close();resolve();};tx.onerror=()=>{db.close();reject(tx.error||new Error('demo-media-delete'));};tx.onabort=()=>{db.close();reject(tx.error||new Error('demo-media-delete'));};});}
export default function PosTerminal({demo=false,demoSlug}:{demo?:boolean;demoSlug?:string}){
 const [locale,setLocale]=useState<Locale>('km'),[products,setProducts]=useState<Product[]>(demo?demoProducts:[]),[locations,setLocations]=useState<Location[]>(demo?[{id:'demo',name:'ហាង Demo'}]:[]);
 const [demoStyle,setDemoStyle]=useState<'a'|'b'>('a'),[demoIndustry,setDemoIndustry]=useState<'cafe'|'mart'|'club'>('cafe');
 const [demoProductsReady,setDemoProductsReady]=useState(false);
 useEffect(()=>{if(!demo)return;const params=new URLSearchParams(window.location.search);const industry=params.get('industry');const selected: 'cafe'|'mart'|'club'=industry==='mart'?'mart':industry==='club'?'club':'cafe';setDemoIndustry(selected);setDemoStyle(params.get('style')==='b'?'b':'a');let initial=demoProductsByIndustry[selected];if(demoSlug==='coffee-pos-001'){try{const saved=localStorage.getItem('phsar-pos-demo-products:'+demoSlug);if(saved){const parsed=JSON.parse(saved);if(Array.isArray(parsed))initial=parsed;}}catch{}setDemoProductsReady(true);}setProducts(initial);},[demo,demoSlug]);

 const [locationId,setLocationId]=useState(demo?'demo':''),[cart,setCart]=useState<Line[]>([]),[search,setSearch]=useState(''),[category,setCategory]=useState('all'),[subcategory,setSubcategory]=useState('all');
 const [posSettings,setPosSettings]=useState<any>(()=>demo&&demoSlug==='coffee-pos-001'?({
  shop:{name:'Phsar Fresh & Café',tagline:'BKK1 Flagship • Phnom Penh',logo:'/pos/settings/assets/logo/phsar-logo-default.svg'},
  displayStyle:'image-custom',
  categories:[
   {id:'cat-beverages',name:'Beverages',image:'/pos/settings/assets/categories/beverages.svg',subcategories:[{id:'sub-iced-tea',name:'Iced Tea'},{id:'sub-smoothies',name:'Smoothies'},{id:'sub-soft-drinks',name:'Soft Drinks'}]},
   {id:'cat-coffee',name:'Specialty Coffee',image:'/pos/settings/assets/categories/coffee-beans.svg',subcategories:[{id:'sub-espresso',name:'Espresso'},{id:'sub-iced-latte',name:'Iced Latte'},{id:'sub-pour-over',name:'Pour Over'}]},
   {id:'cat-bakery',name:'Fresh Bakery',image:'/pos/settings/assets/categories/bakery.svg',subcategories:[{id:'sub-croissants',name:'Croissants'},{id:'sub-sourdough',name:'Sourdough'},{id:'sub-buns',name:'Savory Buns'}]},
   {id:'cat-snacks',name:'Snacks & Pantry',image:'/pos/settings/assets/categories/snacks.svg',subcategories:[{id:'sub-chips',name:'Chips & Crackers'},{id:'sub-nuts',name:'Roasted Nuts'}]},
   {id:'cat-produce',name:'Fresh Produce',image:'/pos/settings/assets/categories/produce.svg',subcategories:[{id:'sub-fruits',name:'Seasonal Fruits'},{id:'sub-greens',name:'Leafy Greens'}]},
   {id:'cat-desserts',name:'Pastries & Sweets',image:'/pos/settings/assets/categories/desserts.svg',subcategories:[{id:'sub-cakes',name:'Slice Cakes'},{id:'sub-pudding',name:'Custard & Pudding'}]}
  ]
}):null);
 const [tab,setTab]=useState<'terminal'|'sales'|'reports'|'settings'>('terminal'),[sales,setSales]=useState<Sale[]>([]),[report,setReport]=useState<any>(null);
 const [payment,setPayment]=useState<'cash'|'qr'>('cash'),[currency,setCurrency]=useState<'USD'|'KHR'>('USD'),[exchange,setExchange]=useState('4100');
 const [demoSettingsReady,setDemoSettingsReady]=useState(false);
 const [demoMediaUrls,setDemoMediaUrls]=useState<Record<string,string>>({});
 useEffect(()=>{
  if(!demo||demoSlug!=='coffee-pos-001')return;
  let active=true;
  const restore=async()=>{
   let savedSettings:any=null;
   try{const saved=localStorage.getItem('phsar-pos-demo-settings:'+demoSlug);if(saved){const parsed=JSON.parse(saved);if(parsed?.shop&&Array.isArray(parsed.categories)&&['dropdown','image-custom','list'].includes(parsed.displayStyle)){savedSettings=parsed;setPosSettings(parsed);}}}catch{}
   const mediaKeys=[savedSettings?.shop?.logo,...(savedSettings?.categories||[]).map((item:any)=>item.image)].filter((value:any)=>typeof value==='string'&&value.startsWith(DEMO_MEDIA_PREFIX)) as string[];
   const resolved=await Promise.all(mediaKeys.map(async key=>{try{const blob=await readDemoMedia(key);return blob?[key,URL.createObjectURL(blob)] as [string,string]:null;}catch{return null;}}));
   if(!active)return;
   setDemoMediaUrls(old=>({...old,...Object.fromEntries(resolved.filter(Boolean) as [string,string][])}));
   setDemoSettingsReady(true);
  };
  void restore();
  return()=>{active=false;};
 },[demo,demoSlug]);
 useEffect(()=>{if(!demo||demoSlug!=='coffee-pos-001'||!demoProductsReady)return;try{localStorage.setItem('phsar-pos-demo-products:'+demoSlug,JSON.stringify(products));}catch{}},[demo,demoSlug,demoProductsReady,products]);
 useEffect(()=>{
  if(!demo||demoSlug!=='coffee-pos-001'||!demoSettingsReady||!posSettings)return;
  try{localStorage.setItem('phsar-pos-demo-settings:'+demoSlug,JSON.stringify(posSettings));}catch{}
 },[demo,demoSlug,demoSettingsReady,posSettings]);

 const [cash,setCash]=useState(''),[discount,setDiscount]=useState('0'),[tax,setTax]=useState('0'),[busy,setBusy]=useState(false),[loading,setLoading]=useState(!demo);
 const [error,setError]=useState(''),[notice,setNotice]=useState(''),[lastSale,setLastSale]=useState<any>(null),[shopName,setShopName]=useState(demo?`${platformConfig.brandName} POS Demo`:'POS');
 const t=labels[locale],fx=currency==='KHR'?(Number(exchange)||4100):1;
 const demoImageSrc=(value?:string)=>!value?'':value.startsWith(DEMO_MEDIA_PREFIX)?(demoMediaUrls[value]||''):value;
 const uploadDemoImage=async(event:ChangeEvent<HTMLInputElement>,target:'shop'|'category',categoryId?:string)=>{const file=event.currentTarget.files?.[0];event.currentTarget.value='';if(!file||!demo||demoSlug!=='coffee-pos-001')return;const key=DEMO_MEDIA_PREFIX+demoSlug+':'+(target==='shop'?'shop-logo':'category-'+categoryId);try{await saveDemoMedia(key,file);const url=URL.createObjectURL(file);setDemoMediaUrls(old=>{if(old[key])URL.revokeObjectURL(old[key]);return {...old,[key]:url};});if(target==='shop')setPosSettings((old:any)=>({...old,shop:{...old.shop,logo:key}}));else setPosSettings((old:any)=>({...old,categories:old.categories.map((item:any)=>item.id===categoryId?{...item,image:key}:item)}));setError('');setNotice(t.imageSaved);}catch(error){const reason=error instanceof Error?error.message:'';setError(reason==='demo-media-type'?t.fileTypeError:reason==='demo-media-size'?t.fileSizeError:reason==='demo-media-limit'?t.fileLimitError:t.uploadFailed);}};
 const industryName=demoIndustry==='cafe'?(locale==='en'?'Cafe':locale==='zh'?'咖啡店':'ហាងកាហ្វេ'):demoIndustry==='mart'?(locale==='en'?'Mart':locale==='zh'?'超市':'ម៉ាត'):(locale==='en'?'Club':locale==='zh'?'俱乐部':'ក្លឹប');
 const displayShopName=demo?(posSettings?.shop?.name||`${platformConfig.brandName} ${industryName} POS Demo`):shopName;
 const money=(n:number,c: string=currency)=>new Intl.NumberFormat(locale==='km'?'km-KH':locale==='zh'?'zh-CN':'en-US',{minimumFractionDigits:c==='KHR'?0:2,maximumFractionDigits:c==='KHR'?0:2}).format(n)+' '+c;
 const available=(p:Product)=>{const l=p.levels?.find(x=>x.location_id===locationId);return l?Math.max(0,l.on_hand-l.unavailable):0;};
 const posCategories=posSettings?.categories||[];
 const categories=useMemo(()=>['all',...Array.from(new Set((posCategories.length?posCategories.map((c:any)=>c.name):products.map(p=>p.category)).filter(Boolean) as string[]))],[products,posSettings]);
 const activePosCategory=posCategories.find((c:any)=>c.name===category);
 const subcategoryOptions=activePosCategory?.subcategories||[];
 const filtered=useMemo(()=>products.filter(p=>(category==='all'||p.category===category)&&(subcategory==='all'||p.subcategory===subcategory)&&[p.name,p.sku,p.barcode].some(v=>(v||'').toLowerCase().includes(search.toLowerCase()))),[products,category,subcategory,search]);
 const subtotal=cart.reduce((n,x)=>n+(Number(x.product.sell_price)||0)*x.quantity,0)*fx;
 const off=Math.min(Math.max(0,Number(discount)||0),subtotal),taxAmount=(subtotal-off)*Math.min(30,Math.max(0,Number(tax)||0))/100,total=subtotal-off+taxAmount;
 const cashAmount=Number(cash)||0,change=Math.max(0,cashAmount-total);
 const refresh=useCallback(async()=>{
  if(demo){setLoading(false);return;}setLoading(true);setError('');
  try{const c=getSupabaseBrowserClient(),{data:{session}}=await c.auth.getSession();if(!session){setError(t.login);return;}
   const r=await fetch('/api/pos/bootstrap',{headers:{Authorization:'Bearer '+session.access_token}}),j=await r.json();if(!r.ok)throw new Error(j.error||t.failed);
   setProducts(j.data.products||[]);setLocations(j.data.locations||[]);setLocationId(v=>v||j.data.locations?.[0]?.id||'');setShopName(j.data.shop?.name||'POS');
   try{const sr=await fetch('/api/pos/settings',{headers:{Authorization:'Bearer '+session.access_token}}),sj=await sr.json();if(sr.ok){setPosSettings(sj.data);setShopName(sj.data.shop?.name||j.data.shop?.name||'POS');}}catch{}
  }catch(e){setError(e instanceof Error?e.message:t.failed);}finally{setLoading(false);}
 },[demo,t.login,t.failed]);
 useEffect(()=>{refresh();},[refresh]);
 const loadSales=useCallback(async()=>{if(demo){try{const saved=localStorage.getItem('phsar-pos-demo-sales:'+demoSlug),parsed=saved?JSON.parse(saved):[];setSales(Array.isArray(parsed)?parsed:[]);}catch{setSales([]);}return;}try{const c=getSupabaseBrowserClient(),{data:{session}}=await c.auth.getSession();if(!session)return;
  const r=await fetch('/api/pos/sales',{headers:{Authorization:'Bearer '+session.access_token}}),j=await r.json();if(!r.ok)throw new Error(j.error);setSales(j.data||[]);
 }catch(e){setError(e instanceof Error?e.message:t.failed);}},[demo,demoSlug,t.failed]);
 const loadReport=useCallback(async()=>{if(demo){let items:Sale[]=[];try{const saved=localStorage.getItem('phsar-pos-demo-sales:'+demoSlug),parsed=saved?JSON.parse(saved):[];if(Array.isArray(parsed))items=parsed;}catch{}setReport(buildDemoReport(items));return;}try{const c=getSupabaseBrowserClient(),{data:{session}}=await c.auth.getSession();if(!session)return;
  const r=await fetch('/api/pos/reports',{headers:{Authorization:'Bearer '+session.access_token}}),j=await r.json();if(!r.ok)throw new Error(j.error);setReport(j.data);
 }catch(e){setError(e instanceof Error?e.message:t.failed);}},[demo,demoSlug,t.failed]);
 useEffect(()=>{if(tab==='sales')loadSales();if(tab==='reports')loadReport();},[tab,loadSales,loadReport]);
 const add=(p:Product)=>{if(available(p)<=0)return;setCart(old=>{const x=old.find(a=>a.product.id===p.id);return x?old.map(a=>a.product.id===p.id?{...a,quantity:Math.min(available(p),a.quantity+1)}:a):[...old,{product:p,quantity:1}];});};
 const scan=(e:KeyboardEvent<HTMLInputElement>)=>{if(e.key!=='Enter')return;const q=search.trim().toLowerCase(),p=products.find(x=>(x.barcode||'').toLowerCase()===q||(x.sku||'').toLowerCase()===q);if(p){add(p);setSearch('');}};
 const setQty=(id:string,n:number)=>setCart(old=>old.map(x=>x.product.id===id?{...x,quantity:Math.min(available(x.product),Math.max(0,n))}:x).filter(x=>x.quantity>0));
 const checkout=async()=>{
  if(!cart.length||busy)return;if(payment==='cash'&&cashAmount<total){setError(t.cashShort);return;}
  setBusy(true);setError('');setNotice('');
  try{let result:any;
   if(demo){const saleNo='DEMO-'+Date.now(),createdAt=new Date().toISOString(),lines=cart.map(x=>({name:x.product.name,quantity:x.quantity,price:Number(x.product.sell_price)*fx}));result={sale_no:saleNo,total,currency,payment_status:payment==='cash'?'paid':'pending',payment_method:payment,change_due:change,created_at:createdAt,lines};const demoSale:Sale={id:saleNo,sale_no:saleNo,total,currency,payment_method:payment,payment_status:payment==='cash'?'paid':'pending',created_at:createdAt,pos_sale_lines:cart.map(x=>({item_name:x.product.name,quantity:x.quantity,unit_price:Number(x.product.sell_price)*fx,line_total:Number(x.product.sell_price)*x.quantity*fx}))};const nextSales=[demoSale,...sales].slice(0,500);setSales(nextSales);try{localStorage.setItem('phsar-pos-demo-sales:'+demoSlug,JSON.stringify(nextSales));}catch{}setReport(buildDemoReport(nextSales));
    setProducts(old=>old.map(p=>({...p,levels:p.levels?.map(l=>l.location_id===locationId?{...l,on_hand:Math.max(0,l.on_hand-(cart.find(x=>x.product.id===p.id)?.quantity||0))}:l)})));
   }else{const c=getSupabaseBrowserClient(),{data:{session}}=await c.auth.getSession();if(!session)throw new Error(t.login);
    const r=await fetch('/api/pos/checkout',{method:'POST',headers:{'content-type':'application/json',Authorization:'Bearer '+session.access_token},body:JSON.stringify({
     location_id:locationId,items:cart.map(x=>({item_id:x.product.id,quantity:x.quantity})),payment_method:payment,currency,exchange_rate:fx,
     cash_received:payment==='cash'?cashAmount:null,discount_amount:off,tax_rate:Number(tax)||0,idempotency_key:crypto.randomUUID()
    })}),j=await r.json();if(!r.ok)throw new Error(j.error||t.failed);result=j.data;
   }
   setLastSale({...result,lines:result.lines||cart.map(x=>({name:x.product.name,quantity:x.quantity,price:Number(x.product.sell_price)*fx})),created_at:result.created_at||new Date().toISOString()});
   setCart([]);setCash('');setDiscount('0');setNotice(t.success);if(!demo)await refresh();
  }catch(e){setError(e instanceof Error?e.message:t.failed);}finally{setBusy(false);}
 };
 const verify=async(s:Sale)=>{try{const c=getSupabaseBrowserClient(),{data:{session}}=await c.auth.getSession();if(!session)return;
  const r=await fetch('/api/pos/sales/'+s.id+'/verify-qr',{method:'POST',headers:{'content-type':'application/json',Authorization:'Bearer '+session.access_token},body:JSON.stringify({})}),j=await r.json();if(!r.ok)throw new Error(j.error);await loadSales();
 }catch(e){setError(e instanceof Error?e.message:t.failed);}};
 return <main className={styles.shell + (demo && demoStyle==='b' ? ' '+styles.styleB : '')}>
  <header className={styles.header}><a className={styles.brand} href="/marketplace/"><span className={styles.mark}>{posSettings?.shop?.logo&&demoImageSrc(posSettings.shop.logo)?<img src={demoImageSrc(posSettings.shop.logo)} alt=""/>:'P'}</span><span><b>{displayShopName}</b><small>{posSettings?.shop?.tagline||t.title}</small></span></a><div className={styles.headerActions}>{demo&&<span className={styles.demoTag}>{t.demo} · POS {demoStyle.toUpperCase()}</span>}{!demo&&<a href="/pos/settings/">POS Settings</a>}<select aria-label="Language" value={locale} onChange={e=>setLocale(e.target.value as Locale)}><option value="km">ខ្មែរ</option><option value="en">English</option><option value="zh">中文</option></select><a href="/marketplace/">Marketplace ↗</a></div></header>
  {demo&&<div className={styles.demoNote}>{t.demoNote}</div>}
  <div className={styles.toolbar}><nav className={styles.tabs}><button className={tab==='terminal'?styles.active:''} onClick={()=>setTab('terminal')}>{t.terminal}</button><button className={tab==='sales'?styles.active:''} onClick={()=>setTab('sales')}>{t.sales}</button><button className={tab==='reports'?styles.active:''} onClick={()=>setTab('reports')}>{t.reports}</button>{demo&&demoSlug==='coffee-pos-001'&&<button className={tab==='settings'?styles.active:''} onClick={()=>setTab('settings')}>{t.settings}</button>}</nav><label className={styles.location}>{t.location}<select value={locationId} onChange={e=>setLocationId(e.target.value)}>{locations.map(l=><option key={l.id} value={l.id}>{l.name}</option>)}</select></label></div>
  {error&&<div className={styles.error} role="alert">{error}</div>}{notice&&<div className={styles.notice} role="status">{notice}</div>}
  {loading?<div className={styles.loading}>{t.loading}</div>:null}
  {tab==='terminal'&&<section className={styles.workspace}><div className={styles.catalog}>
   <div className={styles.search}><input value={search} onChange={e=>setSearch(e.target.value)} onKeyDown={scan} placeholder={t.search}/><span>⌕</span></div>
   <div className={styles.categories + (posSettings?.displayStyle==='list'?' '+styles.categoryList:posSettings?.displayStyle==='image-custom'?' '+styles.categoryImageGrid:'')}>
    {posSettings?.displayStyle==='dropdown' ? (
     <select aria-label="Category" value={category} onChange={e=>{setCategory(e.target.value);setSubcategory('all');}}>
      {categories.map(c=><option key={c} value={c}>{c==='all'?t.all:c}</option>)}
     </select>
    ) : posSettings?.displayStyle==='image-custom'&&posCategories.length ? (
     <>
      <button className={category==='all'?styles.chosen:''} onClick={()=>{setCategory('all');setSubcategory('all');}}>{t.all}</button>
      {posCategories.map((c:any)=><button key={c.id} className={category===c.name?styles.chosen:styles.categoryImageButton} onClick={()=>{setCategory(c.name);setSubcategory('all');}}>
       {c.image&&<img src={demoImageSrc(c.image)} alt="" className={styles.categoryImage}/>}<span>{c.name}</span>
      </button>)}
     </>
    ) : (
     categories.map(c=><button key={c} className={category===c?styles.chosen:''} onClick={()=>{setCategory(c);setSubcategory('all');}}>{c==='all'?t.all:c}</button>)
    )}
   </div>
   {subcategoryOptions.length>0&&(
    <div className={styles.subcategories}>
     <button className={subcategory==='all'?styles.subcategoryChosen:''} onClick={()=>setSubcategory('all')}>{t.all}</button>
     {subcategoryOptions.map((sub:any)=><button key={sub.id} className={subcategory===sub.name?styles.subcategoryChosen:''} onClick={()=>setSubcategory(sub.name)}>{sub.name}</button>)}
    </div>
   )}
   {!loading&&products.length===0?<p className={styles.emptyPage}>{t.noProducts}</p>:<div className={styles.productGrid}>{filtered.map(p=><button key={p.id} className={styles.product} disabled={available(p)<=0} onClick={()=>add(p)}>
    <span className={styles.productImage}>{p.image_url?<img src={p.image_url} alt=""/>:p.name.slice(0,1)}</span><b>{p.name}</b><small>{p.sku||p.category||''}</small><strong>{money((Number(p.sell_price)||0)*fx)}</strong><small>{t.stock}: {available(p)}</small>
   </button>)}</div>}
  </div><aside className={styles.cart}><div className={styles.cartHeading}><h2>{t.cart}</h2><button onClick={()=>setCart([])}>{t.clear}</button></div>
   {cart.length===0?<div className={styles.cartEmpty}>{t.empty}</div>:<div className={styles.cartLines}>{cart.map(x=><div className={styles.cartLine} key={x.product.id}><div><b>{x.product.name}</b><small>{money(Number(x.product.sell_price)*fx)}</small></div><div className={styles.qty}><button onClick={()=>setQty(x.product.id,x.quantity-1)}>−</button><span>{x.quantity}</span><button onClick={()=>setQty(x.product.id,x.quantity+1)}>+</button></div><strong>{money(Number(x.product.sell_price)*x.quantity*fx)}</strong></div>)}</div>}
   <div className={styles.totals}><div><span>{t.subtotal}</span><b>{money(subtotal)}</b></div><label>{t.discount}<input type="number" min="0" value={discount} onChange={e=>setDiscount(e.target.value)}/></label><label>{t.tax}<input type="number" min="0" max="30" value={tax} onChange={e=>setTax(e.target.value)}/></label><div className={styles.total}><span>{t.total}</span><b>{money(total)}</b></div></div>
   <div className={styles.pay}><div className={styles.methods}><button className={payment==='cash'?styles.selected:''} onClick={()=>setPayment('cash')}>{t.cash}</button><button className={payment==='qr'?styles.selected:''} onClick={()=>setPayment('qr')}>{t.qr}</button></div>
    <label className={styles.currency}>{t.currency}<select value={currency} onChange={e=>setCurrency(e.target.value as 'USD'|'KHR')}><option value="USD">USD</option><option value="KHR">KHR</option></select></label>
    {currency==='KHR'&&<label className={styles.cashField}>{t.exchange}<input type="number" min="1000" max="10000" value={exchange} onChange={e=>setExchange(e.target.value)}/></label>}
    {payment==='cash'&&<><label className={styles.cashField}>{t.received}<input type="number" min="0" value={cash} onChange={e=>setCash(e.target.value)}/></label><div className={styles.total}><span>{t.change}</span><b>{money(change)}</b></div></>}
    <button className={styles.checkout} disabled={!cart.length||busy||!locationId} onClick={checkout}>{busy?'…':t.checkout}</button>
   </div>
  </aside></section>}
  {tab==='settings'&&demo&&demoSlug==='coffee-pos-001'&&<section className={styles.demoSettings}>
   <section className={styles.demoSettingsCard}>
    <header><div><h2>{t.shopIdentity}</h2><p>{t.shopDesc}</p></div></header>
    <div className={styles.demoShopFields}>
     <div className={styles.demoLogoField}><span>{t.shopLogo}</span><div className={styles.demoLogoRow}>{demoImageSrc(posSettings?.shop?.logo)?<img src={demoImageSrc(posSettings.shop.logo)} alt={t.shopLogo} className={styles.demoLogoPreview}/>:<span className={styles.demoLogoFallback}>P</span>}<label className={styles.demoUploadButton}>{t.changeImage}<input type="file" accept="image/jpeg,image/png,image/webp" onChange={e=>void uploadDemoImage(e,'shop')}/></label></div><small>{t.imageHint}</small></div>
     <label>{t.shopName}<input value={posSettings?.shop?.name||''} onChange={e=>setPosSettings((v:any)=>({...v,shop:{...v.shop,name:e.target.value}}))}/></label>
     <label>{t.branch}<input value={posSettings?.shop?.tagline||''} onChange={e=>setPosSettings((v:any)=>({...v,shop:{...v.shop,tagline:e.target.value}}))}/></label>
    </div>
   </section>
   <section className={styles.demoSettingsCard}>
    <header><div><h2>{t.categoryDisplay}</h2><p>{t.categoryDisplayDesc}</p></div></header>
    <div className={styles.demoStyleOptions}>
     {([{id:'dropdown',name:t.dropdown,desc:t.dropdownDesc},{id:'image-custom',name:t.imageCustom,desc:t.imageCustomDesc},{id:'list',name:t.list,desc:t.listDesc}] as const).map(x=><button type="button" key={x.id} className={posSettings?.displayStyle===x.id?styles.demoStyleActive:''} onClick={()=>setPosSettings((v:any)=>({...v,displayStyle:x.id}))}><b>{x.name}</b><small>{x.desc}</small></button>)}
    </div>
   </section>
   <section className={styles.demoSettingsCard}>
    <header><div><h2>{t.categories} ({posSettings?.categories?.length||0})</h2><p>{t.categoryHint}</p></div><button type="button" onClick={()=>setPosSettings((v:any)=>({...v,categories:[...v.categories,{id:'cat-'+Date.now(),name:t.newCategory,image:'/pos/settings/assets/categories/beverages.svg',subcategories:[]}]}))}>+ {t.addCategory}</button></header>
    <div className={styles.demoCategoryRows}>
     {(posSettings?.categories||[]).map((cat:any)=><div className={styles.demoCategoryRow} key={cat.id}>
      <label className={styles.demoCategorySwatch} title={t.changeImage} aria-label={t.changeImage}><img src={demoImageSrc(cat.image)} alt={cat.name}/><span>✎</span><input type="file" accept="image/jpeg,image/png,image/webp" onChange={e=>void uploadDemoImage(e,'category',cat.id)}/></label>
      <label>{t.categoryName}<input value={cat.name} onChange={e=>{const name=e.target.value;setProducts((items:any[])=>items.map((product:any)=>product.category===cat.name?{...product,category:name}:product));setCategory(current=>current===cat.name?name:current);setPosSettings((v:any)=>({...v,categories:v.categories.map((item:any)=>item.id===cat.id?{...item,name}:item)}));}}/></label>
      <label>{t.subcategories}<input value={(cat.subcategories||[]).map((x:any)=>x.name).join(', ')} onChange={e=>{const names=e.target.value.split(',').map((name:string)=>name.trim()),oldSubs=cat.subcategories||[];setProducts((items:any[])=>items.map((product:any)=>{if(product.category!==cat.name)return product;const index=oldSubs.findIndex((sub:any)=>sub.name===product.subcategory);return index>=0&&names[index]?{...product,subcategory:names[index]}:product;}));setPosSettings((v:any)=>({...v,categories:v.categories.map((item:any)=>item.id===cat.id?{...item,subcategories:names.map((name:string,i:number)=>({id:item.subcategories?.[i]?.id||'sub-'+Date.now()+'-'+i,name})).filter((sub:any)=>sub.name)}:item)}));}}/></label>
      <button type="button" aria-label={t.remove+' '+cat.name} onClick={()=>{if(typeof cat.image==='string'&&cat.image.startsWith(DEMO_MEDIA_PREFIX)){const key=cat.image;void deleteDemoMedia(key).then(()=>setDemoMediaUrls(old=>{if(old[key])URL.revokeObjectURL(old[key]);const next={...old};delete next[key];return next;})).catch(()=>{});}setCategory(v=>v===cat.name?'all':v);setSubcategory('all');setProducts((items:any[])=>items.map((product:any)=>product.category===cat.name?{...product,category:'Uncategorized',subcategory:undefined}:product));setPosSettings((v:any)=>({...v,categories:v.categories.filter((item:any)=>item.id!==cat.id)}));}}>{t.remove}</button>
     </div>)}
    </div>
   </section>
   <section className={styles.demoSettingsCard}>
    <header><div><h2>{t.livePreview}</h2><p>{t.livePreviewDesc}</p></div></header>
    <div className={styles.demoLivePreview}>
     <div className={styles.demoLiveShop}><b>{posSettings?.shop?.name}</b><small>{posSettings?.shop?.tagline}</small></div>
     <div className={styles.demoLiveCategories}>
      {(posSettings?.categories||[]).map((cat:any)=><button type="button" key={cat.id} onClick={()=>{setCategory(cat.name);setSubcategory('all');setTab('terminal');}}>{cat.image&&<img src={demoImageSrc(cat.image)} alt=""/>}<span>{cat.name}</span></button>)}
     </div>
     <div className={styles.demoLiveProducts}>{products.slice(0,4).map(p=><div key={p.id}><small>{p.category}</small><b>{p.name}</b><span>{money(Number(p.sell_price)||0,'USD')}</span></div>)}</div>
    </div>
   </section>
  </section>}
  {tab==='sales'&&<section className={styles.panel}><h2>{t.sales}</h2>{sales.length===0?<p>{t.noSales}</p>:<div className={styles.tableWrap}><table><thead><tr><th>{t.receipt}</th><th>{t.date}</th><th>{t.total}</th><th>{t.status}</th><th>{t.action}</th></tr></thead><tbody>{sales.map(s=><tr key={s.id}><td>{s.sale_no}</td><td>{new Date(s.created_at).toLocaleString()}</td><td>{money(Number(s.total),s.currency)}</td><td>{s.payment_status==='paid'?t.paid:t.pending}</td><td>{!demo&&s.payment_method==='qr'&&s.payment_status==='pending'?<button onClick={()=>verify(s)}>{t.verify}</button>:'—'}</td></tr>)}</tbody></table></div>}</section>}
  {tab==='reports'&&<section className={styles.panel}><h2>{t.reports}</h2>{report?<><div className={styles.stats}><div><small>{t.count}</small><b>{report.count}</b></div>{Object.entries(report.totals||{}).map(([c,v])=><div key={c}><small>{t.revenue} · {c}</small><b>{money(Number(v),c)}</b></div>)}</div><h3>{t.best}</h3>{(report.best_sellers||[]).map((p:any)=><div className={styles.bestRow} key={p.name}><span>{p.name}</span><b>{p.quantity}</b></div>)}</>:<p>{t.loading}</p>}</section>}
  {lastSale&&<div className={styles.overlay}><section className={styles.receipt}><header><b>{displayShopName}</b><span>{t.receipt}</span><small>{lastSale.sale_no}</small><small>{new Date(lastSale.created_at).toLocaleString()}</small></header>{lastSale.lines.map((x:any,i:number)=><div className={styles.receiptLine} key={i}><span>{x.name} × {x.quantity}</span><b>{money(x.price*x.quantity,lastSale.currency)}</b></div>)}<div className={styles.total}><span>{t.total}</span><b>{money(lastSale.total,lastSale.currency)}</b></div><p>{lastSale.payment_status==='paid'?t.paid:t.pending}</p><div className={styles.receiptActions}><button onClick={()=>window.print()}>{t.print}</button><button onClick={()=>setLastSale(null)}>{t.close}</button></div></section></div>}
 </main>;
}
