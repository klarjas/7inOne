// 7inOne «Order Bot»: a second Telegram bot, separate from the upload/login bot.
// Buyers follow their orders; sellers get new orders with ✅/❌/🚚 buttons.
// Env (Render): ORDER_BOT_TOKEN, ORDER_BOT_WEBHOOK_SECRET (32–256 chars [A-Za-z0-9_-]), PUBLIC_APP_URL.
// Tables: supabase/migrations/20261207120000_order_bot.sql (order_bot_links, order_bot_link_tokens).
import { randomBytes, createHash, timingSafeEqual } from 'node:crypto';

export function registerOrderBotRoutes(app, { supabase, authenticate }) {
  const fail = (res, status, message) => res.status(status).json({ error: message });
  const clean = (value, max = 500) => String(value ?? '').trim().slice(0, max);
  const sha256 = value => createHash('sha256').update(String(value)).digest('hex');
  const missingTable = error => ['42P01', 'PGRST205'].includes(error?.code);
  const token = () => process.env.ORDER_BOT_TOKEN || '';
  const configured = () => Boolean(token());
  const esc = value => String(value ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
  const money = value => '$' + Number(value || 0).toLocaleString('en-US', { maximumFractionDigits: 2 });
  const shortId = id => '#' + String(id || '').slice(0, 8).toUpperCase();
  // Website address for the webhook and «បើកក្នុង 7inOne» links: PUBLIC_APP_URL if set, otherwise the
  // address real visitors use (e.g. https://phsar.onrender.com). RENDER_EXTERNAL_URL can be an old
  // service name that no longer answers, so it is not used.
  let seenBase = '';
  const appUrl = () => clean(process.env.PUBLIC_APP_URL || seenBase || '', 500).replace(/\/$/, '');
  const requestBase = req => req ? `${req.get('x-forwarded-proto') || req.protocol}://${req.get('host')}`.replace(/\/$/, '') : '';

  async function bot(method, body) {
    if (!configured()) throw new Error('ORDER_BOT_TOKEN is not set');
    const response = await fetch(`https://api.telegram.org/bot${token()}/${method}`, {
      method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify(body || {})
    });
    const payload = await response.json().catch(() => ({}));
    if (!payload.ok) throw new Error(payload.description || `Telegram ${method} failed`);
    return payload.result;
  }
  const send = (chatId, text, buttons) => bot('sendMessage', {
    chat_id: chatId, text, parse_mode: 'HTML', disable_web_page_preview: true,
    ...(buttons ? { reply_markup: { inline_keyboard: buttons } } : {})
  });
  let botUsername = clean(process.env.ORDER_BOT_USERNAME || '', 80).replace(/^@/, '');
  async function username() {
    if (!botUsername) botUsername = (await bot('getMe')).username || '';
    return botUsername;
  }
  let webhookReadyFor = '';
  async function ensureWebhook(req) {
    const secret = process.env.ORDER_BOT_WEBHOOK_SECRET || '';
    if (!/^[A-Za-z0-9_-]{32,256}$/.test(secret)) throw new Error('Set ORDER_BOT_WEBHOOK_SECRET in Render (32–256 letters/numbers).');
    if (req && /^https:\/\//i.test(requestBase(req))) seenBase = requestBase(req);
    const base = appUrl();
    if (!base) throw new Error('Waiting for the first visit (or set PUBLIC_APP_URL) to know the website address.');
    if (!/^https:\/\//i.test(base)) throw new Error('The order bot webhook needs an HTTPS PUBLIC_APP_URL.');
    const url = base + '/api/order-bot/webhook';
    if (webhookReadyFor === url) return;
    await bot('setWebhook', { url, secret_token: secret, allowed_updates: ['message', 'callback_query'], drop_pending_updates: false });
    webhookReadyFor = url;
  }
  // Connect the bot to this server as soon as it starts (and retry), so «Start» answers
  // even before anyone presses «ភ្ជាប់ Telegram» on the website.
  async function setupWebhookOnBoot(attempt = 1) {
    if (!configured()) return;
    try { await ensureWebhook(null); console.log('Order bot webhook ready:', webhookReadyFor); }
    catch (error) {
      console.error('Order bot webhook setup failed (try ' + attempt + '):', error.message);
      if (attempt < 5) setTimeout(() => setupWebhookOnBoot(attempt + 1), attempt * 15000);
    }
  }
  if (process.env.PUBLIC_APP_URL) setTimeout(() => setupWebhookOnBoot(), 3000);
  // Without PUBLIC_APP_URL: the first real visit to the website sets the webhook to its address.
  let lastTry = 0;
  app.use((req, _res, next) => { if (configured() && !webhookReadyFor && Date.now() - lastTry > 60000 && (lastTry = Date.now()) && req.get('host') && !/localhost|127\.0\.0\.1/.test(req.get('host'))) ensureWebhook(req).catch(error => console.error('Order bot webhook setup failed:', error.message)); next(); });

  function webhookAllowed(req) {
    const supplied = req.get('x-telegram-bot-api-secret-token') || '';
    const expected = process.env.ORDER_BOT_WEBHOOK_SECRET || '';
    return Boolean(expected && supplied && supplied.length === expected.length && timingSafeEqual(Buffer.from(supplied), Buffer.from(expected)));
  }

  async function linkFor(userId) {
    if (!userId) return null;
    const { data, error } = await supabase.from('order_bot_links').select('*').eq('user_id', userId).maybeSingle();
    if (error && !missingTable(error)) console.error('Order bot link read failed:', error.message);
    return data || null;
  }
  async function linkByChat(chatId) {
    const { data } = await supabase.from('order_bot_links').select('*').eq('telegram_chat_id', chatId).maybeSingle();
    return data || null;
  }

  // Free gifts come from «កាដូ: …» / «Free gift: …» lines in the product description (same rule as the website).
  function giftsOf(description) {
    const gifts = [];
    String(description || '').replace(/\r/g, '').split('\n').forEach(raw => {
      const line = raw.trim().replace(/^[-•*]\s*/, '').replace(/^\*\*(.*?)\*\*\s*/, '$1 ');
      const match = line.match(/^(?:free|free gift|gift|កាដូ|អំណោយ|ឈុតពិសេសក្នុងប្រអប់|របស់មានក្នុងប្រអប់|included in (?:the )?box)\s*[:：-]\s*(.+)$/i);
      if (match) gifts.push(match[1].trim());
    });
    return [...new Set(gifts)];
  }
  function itemLines(items) {
    return items.map(item => {
      const lines = [`• ${esc(item.products?.title || 'ទំនិញ')}${item.variant_label ? ' · ' + esc(item.variant_label) : ''} × ${Number(item.quantity || 1)} — ${money(Number(item.unit_price || 0) * Number(item.quantity || 0))}`];
      const gifts = giftsOf(item.products?.description);
      if (gifts.length) lines.push(`   🎁 ថែម៖ ${esc(gifts.join(', '))}`);
      return lines.join('\n');
    }).join('\n');
  }
  const payLabel = order => {
    const method = order.payment_method === 'bank_transfer' ? 'KHQR / ផ្ទេរប្រាក់' : order.payment_method === 'cash_on_delivery' ? 'ប្រាក់សុទ្ធពេលទទួល' : (order.payment_method || '');
    const status = order.payment_status === 'paid' ? 'បានបង់' : order.payment_status === 'pending_verification' ? 'រង់ចាំផ្ទៀងផ្ទាត់' : '';
    return method + (status ? ` (${status})` : '');
  };
  const STATUS = {
    pending: ['🆕', 'ការបញ្ជាទិញថ្មី'], processing: ['✅', 'ហាងបានទទួលយក · កំពុងរៀបចំ'], shipped: ['🚚', 'កំពុងដឹកជញ្ជូន'],
    completed: ['📦', 'បានបញ្ចប់'], cancelled: ['❌', 'បានបោះបង់']
  };
  const sellerButtons = (orderId, status) => {
    const open = appUrl() ? [[{ text: '📦 បើកក្នុង 7inOne', url: appUrl() + '/marketplace/index.html#seller' }]] : [];
    if (status === 'pending') return [[{ text: '✅ ទទួលយក', callback_data: 'st:processing:' + orderId }, { text: '❌ បោះបង់', callback_data: 'st:cancelled:' + orderId }], ...open];
    if (status === 'processing') return [[{ text: '🚚 ដឹកជញ្ជូនឥឡូវ', callback_data: 'st:shipped:' + orderId }], ...open];
    if (status === 'shipped') return [[{ text: '📦 បញ្ចប់', callback_data: 'st:completed:' + orderId }], ...open];
    return open;
  };

  async function loadOrder(orderId) {
    const { data } = await supabase.from('orders')
      .select('id,customer_id,customer_name,customer_phone,delivery_address,delivery_note,payment_method,payment_status,total,created_at,order_items(id,vendor_id,quantity,unit_price,variant_label,fulfillment_status,products(title,description),vendors(id,user_id,store_name))')
      .eq('id', orderId).maybeSingle();
    return data || null;
  }

  // A buyer placed an order: confirm to the buyer, alert each seller in it.
  async function notifyOrderPlaced(orderId) {
    if (!configured()) return;
    try {
      const order = await loadOrder(orderId);
      if (!order) return;
      const items = order.order_items || [];
      const buyer = await linkFor(order.customer_id);
      if (buyer?.notify_buyer) {
        const shops = [...new Set(items.map(i => i.vendors?.store_name).filter(Boolean))].join(', ');
        await send(buyer.telegram_chat_id, `🛒 <b>បានទទួលការបញ្ជាទិញ ${shortId(order.id)}</b>\n${itemLines(items)}\n<b>សរុប ${money(order.total)}</b> · ${esc(payLabel(order))}${shops ? `\n🏪 ${esc(shops)}` : ''}\n\nយើងនឹងប្រាប់អ្នកពេលហាងទទួលយក និងដឹកជញ្ជូន។`).catch(e => console.error('Order bot buyer notify failed:', e.message));
      }
      const byVendor = new Map();
      items.forEach(item => { const v = item.vendors; if (!v?.user_id) return; if (!byVendor.has(v.user_id)) byVendor.set(v.user_id, []); byVendor.get(v.user_id).push(item); });
      for (const [userId, vendorItems] of byVendor) {
        const seller = await linkFor(userId);
        if (!seller?.notify_seller) continue;
        const total = vendorItems.reduce((sum, i) => sum + Number(i.unit_price || 0) * Number(i.quantity || 0), 0);
        await send(seller.telegram_chat_id,
          `🔔 <b>ការបញ្ជាទិញថ្មី ${shortId(order.id)}</b>\n${itemLines(vendorItems)}\n<b>សរុប ${money(total)}</b> · ${esc(payLabel(order))}\n👤 ${esc(order.customer_name || 'អ្នកទិញ')}${order.customer_phone ? ' · ' + esc(order.customer_phone) : ''}${order.delivery_address ? '\n📍 ' + esc(order.delivery_address) : ''}${order.delivery_note ? '\n📝 ' + esc(order.delivery_note) : ''}`,
          sellerButtons(order.id, 'pending')).catch(e => console.error('Order bot seller notify failed:', e.message));
      }
    } catch (error) { console.error('Order bot notifyOrderPlaced failed:', error.message); }
  }
  // A seller changed the status (website or bot button): tell the buyer.
  async function notifyOrderStatus(orderId, status) {
    if (!configured() || !STATUS[status]) return;
    try {
      const order = await loadOrder(orderId);
      const buyer = order && await linkFor(order.customer_id);
      if (!buyer?.notify_buyer) return;
      const [icon, label] = STATUS[status];
      const where = status === 'shipped' && order.delivery_address ? `\nទៅ៖ ${esc(order.delivery_address)}` : '';
      await send(buyer.telegram_chat_id, `${icon} <b>${esc(label)}</b> ${shortId(order.id)}${where}`);
    } catch (error) { console.error('Order bot notifyOrderStatus failed:', error.message); }
  }
  // A buyer made a price offer: tell the seller (only if they turned this on).
  async function notifyOffer(offer) {
    if (!configured() || !offer?.vendor_id) return;
    try {
      const { data: vendor } = await supabase.from('vendors').select('user_id').eq('id', offer.vendor_id).maybeSingle();
      const seller = vendor && await linkFor(vendor.user_id);
      if (!seller?.notify_offers) return;
      const { data: product } = await supabase.from('products').select('title,price').eq('id', offer.product_id).maybeSingle();
      await send(seller.telegram_chat_id, `🏷 <b>សំណើតថ្លៃថ្មី</b>\n${esc(product?.title || 'ទំនិញ')} · ${money(product?.price)} → <b>${money(offer.offer_price)}</b>${offer.message ? '\n“' + esc(offer.message) + '”' : ''}`);
    } catch (error) { console.error('Order bot notifyOffer failed:', error.message); }
  }

  // ---- Account settings ----
  app.get('/api/me/order-bot', authenticate, async (req, res) => {
    const link = await linkFor(req.user.id);
    let name = '';
    if (configured()) { name = await username().catch(() => ''); ensureWebhook(req).catch(() => {}); }
    res.set('Cache-Control', 'no-store');
    res.json({ data: { configured: configured(), bot_username: name, linked: link ? {
      telegram_username: link.telegram_username, linked_at: link.linked_at,
      notify_buyer: link.notify_buyer, notify_seller: link.notify_seller, notify_offers: link.notify_offers
    } : null } });
  });
  app.post('/api/me/order-bot/connect', authenticate, async (req, res) => {
    if (!configured()) return fail(res, 503, 'Bot តាមដានការបញ្ជាទិញមិនទាន់កំណត់នៅ Render ទេ។');
    try {
      await ensureWebhook(req);
      const name = await username();
      const raw = randomBytes(24).toString('base64url');
      const { error } = await supabase.from('order_bot_link_tokens').insert({ token_hash: sha256(raw), user_id: req.user.id, expires_at: new Date(Date.now() + 15 * 60 * 1000).toISOString() });
      if (error) { console.error('Order bot token insert failed:', error.message); return fail(res, 503, missingTable(error) ? 'សូមដំណើរការ SQL migration សម្រាប់ Bot ការបញ្ជាទិញជាមុនសិន។' : 'មិនអាចភ្ជាប់ Telegram បានទេ។'); }
      res.json({ data: { url: `https://t.me/${name}?start=link_${raw}`, bot_username: name } });
    } catch (error) { console.error('Order bot connect failed:', error.message); fail(res, 503, 'មិនអាចភ្ជាប់ Telegram បានទេ។'); }
  });
  app.patch('/api/me/order-bot', authenticate, async (req, res) => {
    const patch = {};
    ['notify_buyer', 'notify_seller', 'notify_offers'].forEach(key => { if (typeof req.body?.[key] === 'boolean') patch[key] = req.body[key]; });
    if (!Object.keys(patch).length) return fail(res, 400, 'Nothing to update');
    const { data, error } = await supabase.from('order_bot_links').update(patch).eq('user_id', req.user.id).select('notify_buyer,notify_seller,notify_offers').maybeSingle();
    if (error || !data) return fail(res, 404, 'Telegram មិនទាន់ភ្ជាប់ទេ។');
    res.json({ data });
  });
  app.delete('/api/me/order-bot', authenticate, async (req, res) => {
    const link = await linkFor(req.user.id);
    await supabase.from('order_bot_links').delete().eq('user_id', req.user.id);
    if (link && configured()) await send(link.telegram_chat_id, 'បានផ្តាច់ Telegram ពីគណនី 7inOne។ អ្នកនឹងលែងទទួលដំណឹងការបញ្ជាទិញទៀតហើយ។').catch(() => {});
    res.json({ data: { linked: null } });
  });

  // ---- Webhook ----
  async function ordersText(userId) {
    const { data } = await supabase.from('orders').select('id,total,status,created_at,order_items(fulfillment_status)').eq('customer_id', userId).order('created_at', { ascending: false }).limit(8);
    if (!data?.length) return 'អ្នកមិនទាន់មានការបញ្ជាទិញទេ។';
    return '📋 <b>ការបញ្ជាទិញរបស់អ្នក</b>\n' + data.map(o => {
      const st = (o.order_items || []).map(i => i.fulfillment_status || 'pending');
      const key = st.length && st.every(s => s === 'cancelled') ? 'cancelled' : ['pending', 'processing', 'shipped', 'completed'].find(s => st.includes(s)) || o.status || 'pending';
      const [icon, label] = STATUS[key] || ['•', key];
      return `${icon} ${shortId(o.id)} · ${money(o.total)} · ${esc(label)}`;
    }).join('\n');
  }
  async function todayText(userId) {
    const { data: vendor } = await supabase.from('vendors').select('id').eq('user_id', userId).maybeSingle();
    if (!vendor) return 'គណនីនេះមិនមានហាងទេ។';
    const start = new Date(); start.setHours(0, 0, 0, 0);
    const { data } = await supabase.from('order_items').select('order_id,quantity,unit_price,fulfillment_status,orders!inner(created_at)').eq('vendor_id', vendor.id).gte('orders.created_at', start.toISOString());
    const rows = data || [];
    const orders = new Set(rows.map(r => r.order_id)).size;
    const toShip = new Set(rows.filter(r => ['pending', 'processing'].includes(r.fulfillment_status || 'pending')).map(r => r.order_id)).size;
    const revenue = rows.filter(r => r.fulfillment_status !== 'cancelled').reduce((sum, r) => sum + Number(r.unit_price || 0) * Number(r.quantity || 0), 0);
    return `📊 <b>ថ្ងៃនេះ</b>\nការបញ្ជាទិញថ្មី ${orders} · ត្រូវរៀបចំ/ដឹក ${toShip}\nតម្លៃសរុប ${money(revenue)}`;
  }
  const HELP = '🤖 <b>7inOne · តាមដានការបញ្ជាទិញ</b>\n/orders — ការបញ្ជាទិញរបស់ខ្ញុំ\n/today — សង្ខេបថ្ងៃនេះ (អ្នកលក់)\n/help — ជំនួយ';

  app.post('/api/order-bot/webhook', async (req, res) => {
    if (!webhookAllowed(req)) return fail(res, 401, 'Unauthorized webhook');
    res.sendStatus(200);
    try {
      const callback = req.body?.callback_query;
      if (callback) {
        const answer = text => bot('answerCallbackQuery', { callback_query_id: callback.id, text, show_alert: false }).catch(() => {});
        const match = /^st:(processing|shipped|completed|cancelled):([0-9a-f-]{36})$/.exec(String(callback.data || ''));
        const link = match && await linkByChat(callback.from?.id);
        if (!match || !link) return answer('សូមភ្ជាប់គណនីជាមុនសិន។');
        const [, status, orderId] = match;
        const { data: vendor } = await supabase.from('vendors').select('id,status').eq('user_id', link.user_id).maybeSingle();
        if (!vendor || vendor.status === 'blocked') return answer('គណនីនេះមិនមែនជាហាងទេ។');
        const { data: own } = await supabase.from('order_items').select('id').eq('order_id', orderId).eq('vendor_id', vendor.id).limit(1);
        if (!own?.length) return answer('រកមិនឃើញការបញ្ជាទិញនេះទេ។');
        const { error } = await supabase.rpc('update_vendor_order_fulfillment', { p_order_id: orderId, p_vendor_id: vendor.id, p_status: status });
        if (error) return answer(clean(error.message, 180) || 'មិនអាចកែស្ថានភាពបានទេ។');
        const [icon, label] = STATUS[status];
        await answer(`${icon} ${label}`);
        const msg = callback.message;
        if (msg) {
          await bot('editMessageReplyMarkup', { chat_id: msg.chat.id, message_id: msg.message_id, reply_markup: { inline_keyboard: sellerButtons(orderId, status) } }).catch(() => {});
          await send(msg.chat.id, `${icon} ${esc(label)} ${shortId(orderId)} · អ្នកទិញបានទទួលដំណឹង`).catch(() => {});
        }
        void notifyOrderStatus(orderId, status);
        return;
      }
      const message = req.body?.message;
      if (!message || message.chat?.type !== 'private') return;
      const chatId = message.chat.id;
      const textValue = clean(message.text, 300);
      if (textValue.startsWith('/start')) {
        const payload = textValue.split(/\s+/, 2)[1] || '';
        if (payload.startsWith('link_')) {
          const raw = payload.slice(5);
          const { data: row } = /^[A-Za-z0-9_-]{20,80}$/.test(raw)
            ? await supabase.from('order_bot_link_tokens').select('token_hash,user_id,expires_at,consumed_at').eq('token_hash', sha256(raw)).maybeSingle()
            : { data: null };
          if (!row || row.consumed_at || new Date(row.expires_at).getTime() < Date.now()) {
            await send(chatId, 'តំណភ្ជាប់នេះបានប្រើរួច ឬផុតកំណត់។ សូមចុច «ភ្ជាប់ Telegram» ម្ដងទៀតក្នុង 7inOne › គណនី។');
            return;
          }
          await supabase.from('order_bot_link_tokens').update({ consumed_at: new Date().toISOString() }).eq('token_hash', row.token_hash);
          // One Telegram ↔ one 7inOne account: drop any older link of this chat.
          await supabase.from('order_bot_links').delete().eq('telegram_chat_id', chatId).neq('user_id', row.user_id);
          const { error } = await supabase.from('order_bot_links').upsert({
            user_id: row.user_id, telegram_chat_id: chatId, telegram_username: clean(message.from?.username, 64) || null, linked_at: new Date().toISOString()
          }, { onConflict: 'user_id' });
          if (error) { console.error('Order bot link save failed:', error.message); await send(chatId, 'មិនអាចភ្ជាប់គណនីបានទេ។ សូមសាកល្បងម្ដងទៀត។'); return; }
          const { data: profile } = await supabase.from('profiles').select('display_name').eq('id', row.user_id).maybeSingle();
          await send(chatId, `✅ <b>បានភ្ជាប់ជាមួយគណនី 7inOne</b>${profile?.display_name ? ' · ' + esc(profile.display_name) : ''}\nអ្នកនឹងទទួលដំណឹងការបញ្ជាទិញនៅទីនេះ។\n\n${HELP}`);
          return;
        }
        const link = await linkByChat(chatId);
        await send(chatId, link ? HELP : 'សូមស្វាគមន៍មកកាន់ 7inOne 👋\nដើម្បីតាមដានការបញ្ជាទិញ សូមចូល 7inOne › គណនី › ចុច «ភ្ជាប់ Telegram»។');
        return;
      }
      const link = await linkByChat(chatId);
      if (!link) { await send(chatId, 'Telegram នេះមិនទាន់ភ្ជាប់ជាមួយគណនី 7inOne ទេ។ សូមចូល 7inOne › គណនី › «ភ្ជាប់ Telegram»។'); return; }
      if (/^\/orders\b/.test(textValue)) { await send(chatId, await ordersText(link.user_id)); return; }
      if (/^\/today\b/.test(textValue)) { await send(chatId, await todayText(link.user_id)); return; }
      await send(chatId, HELP);
    } catch (error) { console.error('Order bot webhook failed:', error.message); }
  });

  // Important account notices (e.g. a post removed by admin): sent whenever the account is linked.
  async function notifyUser(userId, html) {
    if (!configured() || !userId) return;
    try { const link = await linkFor(userId); if (link?.telegram_chat_id) await send(link.telegram_chat_id, html); }
    catch (error) { console.error('Order bot notifyUser failed:', error.message); }
  }
  return { notifyOrderPlaced, notifyOrderStatus, notifyOffer, notifyUser };
}
