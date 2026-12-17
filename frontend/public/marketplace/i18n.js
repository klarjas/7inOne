/* ==========================================================================
   7inOne Site Internationalization Foundation
   - Supported locales: Khmer, Simplified Chinese, English
   - Language switching is blocked until the target catalog covers every
     registered UI key. This prevents partially translated mixed-language UI.
   - This module intentionally exposes no language picker by itself.
   ========================================================================== */
(function (global) {
  'use strict';

  const STORAGE_KEY = '7inone:locale';
  const DEFAULT_LOCALE = 'km';
  const LOCALES = Object.freeze({
    km: Object.freeze({ nativeName: 'ខ្មែរ', direction: 'ltr' }),
    'zh-CN': Object.freeze({ nativeName: '简体中文', direction: 'ltr' }),
    en: Object.freeze({ nativeName: 'English', direction: 'ltr' })
  });

  const catalogs = Object.create(null);
  const requiredKeys = new Set();
  let currentLocale = DEFAULT_LOCALE;

  function normalizeLocale(locale) {
    const value = String(locale || '').trim();
    if (value === 'zh' || value.toLowerCase() === 'zh-cn') return 'zh-CN';
    if (value.toLowerCase().startsWith('km')) return 'km';
    if (value.toLowerCase().startsWith('en')) return 'en';
    return Object.prototype.hasOwnProperty.call(LOCALES, value) ? value : null;
  }

  function getSavedLocale() {
    try {
      return normalizeLocale(global.localStorage.getItem(STORAGE_KEY)) || DEFAULT_LOCALE;
    } catch (_) {
      return DEFAULT_LOCALE;
    }
  }

  function registerCatalog(locale, catalog) {
    const normalized = normalizeLocale(locale);
    if (!normalized) throw new Error('Unsupported 7inOne locale.');
    if (!catalog || typeof catalog !== 'object' || Array.isArray(catalog)) {
      throw new TypeError('A locale catalog must be a plain object.');
    }
    catalogs[normalized] = Object.freeze({ ...(catalogs[normalized] || {}), ...catalog });
    return getCatalogStatus(normalized);
  }

  function registerRequiredKeys(keys) {
    if (!Array.isArray(keys)) throw new TypeError('Required translation keys must be an array.');
    keys.forEach((key) => {
      // Translation keys are exact source strings; preserve intentional leading/trailing spaces.
      if (typeof key === 'string' && key.trim()) requiredKeys.add(key);
    });
    return requiredKeys.size;
  }

  function getCatalogStatus(locale) {
    const normalized = normalizeLocale(locale);
    if (!normalized) return { locale: null, ready: false, missing: [] };
    const catalog = catalogs[normalized] || {};
    const missing = Array.from(requiredKeys).filter((key) =>
      typeof catalog[key] !== 'string' || !catalog[key].trim()
    );
    return { locale: normalized, ready: requiredKeys.size > 0 && Object.keys(catalog).length > 0 && missing.length === 0, missing };
  }

  function t(key, values, locale) {
    const targetLocale = normalizeLocale(locale) || currentLocale;
    const catalog = catalogs[targetLocale] || {};
    const template = catalog[key];
    if (typeof template !== 'string' || !template.trim()) {
      throw new Error('Missing translation "' + key + '" for locale "' + targetLocale + '".');
    }
    if (!values || typeof values !== 'object') return template;
    return template.replace(/\{([a-zA-Z0-9_]+)\}/g, (match, name) =>
      Object.prototype.hasOwnProperty.call(values, name) ? String(values[name]) : match
    );
  }

  function apply(root) {
    const scope = root && typeof root.querySelectorAll === 'function' ? root : global.document;
    if (!scope) return;
    const nodes = [];
    if (scope.nodeType === 1 && scope.matches && scope.matches('[data-i18n]')) nodes.push(scope);
    nodes.push(...scope.querySelectorAll('[data-i18n]'));
    nodes.forEach((node) => {
      const key = node.getAttribute('data-i18n');
      if (key) node.textContent = t(key);
    });
    const attrNodes = scope.querySelectorAll('[data-i18n-attr]');
    attrNodes.forEach((node) => {
      const entries = (node.getAttribute('data-i18n-attr') || '').split(';');
      entries.forEach((entry) => {
        const separator = entry.indexOf(':');
        if (separator < 1) return;
        const attribute = entry.slice(0, separator).trim();
        const key = entry.slice(separator + 1).trim();
        if (attribute && key) node.setAttribute(attribute, t(key));
      });
    });
    if (global.document && global.document.documentElement) {
      global.document.documentElement.lang = currentLocale;
      global.document.documentElement.dir = LOCALES[currentLocale].direction;
    }
  }

  function setLanguage(locale) {
    const normalized = normalizeLocale(locale);
    if (!normalized) throw new Error('Unsupported 7inOne locale.');
    const status = getCatalogStatus(normalized);
    if (!status.ready) {
      const sample = status.missing.slice(0, 5).join(', ');
      throw new Error(
        'Language switch blocked: ' + normalized + ' catalog is incomplete (' +
        status.missing.length + ' missing keys' + (sample ? ': ' + sample : '') + ').'
      );
    }
    currentLocale = normalized;
    try { global.localStorage.setItem(STORAGE_KEY, normalized); } catch (_) {}
    apply();
    global.dispatchEvent(new CustomEvent('7inone:locale-change', {
      detail: { locale: currentLocale }
    }));
    return currentLocale;
  }


  const marketplaceCatalogs = {
    km: {
    "ស្ថានភាព": "ស្ថានភាព",
    "ប្រភេទតម្លៃ": "ប្រភេទតម្លៃ",
    "ថ្មី": "ថ្មី",
    "ចាស់": "ចាស់",
    "ទើបមកដល់": "ទើបមកដល់",
    "Free": "Free",
    "Pay": "Pay",

    "ផ្សារទិញលក់កម្ពុជា": "ផ្សារទិញលក់កម្ពុជា",
    "ទីតាំងរបស់អ្នក": "ទីតាំងរបស់អ្នក",
    "ប្រទេសកម្ពុជា": "ប្រទេសកម្ពុជា",
    "អ្នកតាមដាន": "អ្នកតាមដាន",
    "នាក់អនឡាញ": "នាក់អនឡាញ",
    "គ្រប់ប្រភេទ": "គ្រប់ប្រភេទ",
    "ស្វែងរកទំនិញដែលអ្នកចង់បាន...": "ស្វែងរកទំនិញដែលអ្នកចង់បាន...",
    "ស្វែងរក": "ស្វែងរក",
    "ប្រកាស": "ប្រកាស",
    "រក្សាទុក": "រក្សាទុក",
    "ទំនិញដែលបានរក្សាទុក": "ទំនិញដែលបានរក្សាទុក",
    "ផលិតផលដែលអ្នកចាប់អារម្មណ៍": "ផលិតផលដែលអ្នកចាប់អារម្មណ៍",
    "ការបញ្ជាទិញ": "ការបញ្ជាទិញ",
    "ការជូនដំណឹង": "ការជូនដំណឹង",
    "ភ្ញៀវ": "ភ្ញៀវ",
    "មិនទាន់ចូលគណនី": "មិនទាន់ចូលគណនី",
    "សួស្តី!": "សួស្តី!",
    "សូមស្វាគមន៍មកកាន់ 7inOne": "សូមស្វាគមន៍មកកាន់ 7inOne",
    "គណនីរបស់ខ្ញុំ": "គណនីរបស់ខ្ញុំ",
    "គ្រប់គ្រងហាង": "គ្រប់គ្រងហាង",
    "ផ្ទាំងគ្រប់គ្រង": "ផ្ទាំងគ្រប់គ្រង",
    "ចូល / ប្តូរគណនី": "ចូល / ប្តូរគណនី",
    "ប្រភេទប្រកាស": "ប្រភេទប្រកាស",
    "ទាំងអស់": "ទាំងអស់",
    "ផលិតផល": "ផលិតផល",
    "ការងារ": "ការងារ",
    "អចលនទ្រព្យ": "អចលនទ្រព្យ",
    "ប្រភេទទាំងអស់": "ប្រភេទទាំងអស់",
    "ប្រកាសទាំងអស់": "ប្រកាសទាំងអស់",
    "ប្រភេទផលិតផល": "ប្រភេទផលិតផល",
    "ទំនិញទាំងអស់": "ទំនិញទាំងអស់",
    "កំពុងផ្ទុកទំនិញ...": "កំពុងផ្ទុកទំនិញ...",
    "រកមិនឃើញទំនិញទេ": "រកមិនឃើញទំនិញទេ",
    "សាកល្បងពាក្យស្វែងរក ឬប្រភេទផ្សេងទៀត។": "សាកល្បងពាក្យស្វែងរក ឬប្រភេទផ្សេងទៀត។",
    "7INONE MARKETPLACE": "ទីផ្សារអនឡាញ 7INONE",
    "Discover something you’ll love.": "ស្វែងរកអ្វីដែលអ្នកនឹងពេញចិត្ត។",
    "Explore trusted shops and great finds.": "ស្វែងរកហាងដែលគួរឱ្យទុកចិត្ត និងទំនិញល្អៗ។",
    "NEW ARRIVALS": "ទំនិញថ្មីៗ",
    "Find your next favorite thing.": "ស្វែងរកទំនិញដែលអ្នកចូលចិត្តបន្ទាប់។",
    "Browse new products from local sellers.": "មើលទំនិញថ្មីៗពីអ្នកលក់ក្នុងស្រុក។",
    "7INONE PICKS": "ជម្រើសពិសេសពី 7INONE",
    "Good finds. One marketplace.": "ទំនិញល្អៗ នៅក្នុងផ្សារតែមួយ។",
    "Shop across categories in one place.": "ទិញទំនិញគ្រប់ប្រភេទនៅកន្លែងតែមួយ។",
    "Marketplace highlights": "ចំណុចពិសេសនៃផ្សារ",
    "Featured banners": "បដាពិសេស",
    "Featured promotion placeholder": "រូបភាពជំនួសសម្រាប់ប្រូម៉ូសិន",
    "New arrivals placeholder": "រូបភាពជំនួសសម្រាប់ទំនិញថ្មី",
    "Special offers placeholder": "រូបភាពជំនួសសម្រាប់ការផ្តល់ជូនពិសេស",
    "Previous banner": "បដាមុន",
    "Next banner": "បដាបន្ទាប់",
    "Banner 1": "បដា១",
    "Banner 2": "បដា២",
    "Banner 3": "បដា៣",
    "Shop new arrivals placeholder": "រូបភាពជំនួសសម្រាប់ទំនិញថ្មី",
    "Featured deals placeholder": "រូបភាពជំនួសសម្រាប់ការផ្តល់ជូន",
    "EXPLORE MORE": "ស្វែងយល់បន្ថែម",
    "New arrivals": "ទំនិញថ្មីៗ",
    "Featured finds": "ទំនិញពិសេស",
    "ប្រព័ន្ធសម្រាប់លក់": "ប្រព័ន្ធសម្រាប់លក់",
    "ផលិតផលឌីជីថល": "ផលិតផលឌីជីថល",
    "ជ្រើសរើសប្រព័ន្ធអាជីវកម្មដែលអ្នកត្រូវការ។": "ជ្រើសរើសប្រព័ន្ធអាជីវកម្មដែលអ្នកត្រូវការ។",
    "ប្រព័ន្ធ POS": "ប្រព័ន្ធ POS",
    "ប្រព័ន្ធ Website": "ប្រព័ន្ធ Website",
    "ប្រព័ន្ធគ្រប់គ្រងស្តុក": "ប្រព័ន្ធគ្រប់គ្រងស្តុក",
    "ប្រព័ន្ធភោជនីយដ្ឋាន": "ប្រព័ន្ធភោជនីយដ្ឋាន",
    "ប្រព័ន្ធកក់សេវាកម្ម": "ប្រព័ន្ធកក់សេវាកម្ម",
    "ប្រព័ន្ធគិតលុយ និងគ្រប់គ្រងការលក់សម្រាប់ហាង។": "ប្រព័ន្ធគិតលុយ និងគ្រប់គ្រងការលក់សម្រាប់ហាង។",
    "បង្កើត Website សម្រាប់អាជីវកម្ម និងហាងរបស់អ្នក។": "បង្កើត Website សម្រាប់អាជីវកម្ម និងហាងរបស់អ្នក។",
    "គ្រប់គ្រងទំនិញ ចំនួនស្តុក និងប្រវត្តិចេញចូល។": "គ្រប់គ្រងទំនិញ ចំនួនស្តុក និងប្រវត្តិចេញចូល។",
    "គ្រប់គ្រងតុ ការកុម្ម៉ង់ និងការទូទាត់។": "គ្រប់គ្រងតុ ការកុម្ម៉ង់ និងការទូទាត់។",
    "គ្រប់គ្រងការកក់ និងកាលវិភាគសេវាកម្ម។": "គ្រប់គ្រងការកក់ និងកាលវិភាគសេវាកម្ម។",
    "អាចប្រើបាន": "អាចប្រើបាន",
    "កំពុងរៀបចំ": "កំពុងរៀបចំ",
    "នឹងមានក្នុងពេលឆាប់ៗ": "នឹងមានក្នុងពេលឆាប់ៗ",
    "មើលព័ត៌មាន": "មើលព័ត៌មាន",
    "សាកល្បង Demo": "សាកល្បង Demo",
    },
    'zh-CN': {
    "ស្ថានភាព": "状态",
    "ប្រភេទតម្លៃ": "价格类型",
    "ថ្មី": "全新",
    "ចាស់": "二手",
    "ទើបមកដល់": "最新到货",
    "Free": "免费",
    "Pay": "付费",

    "ផ្សារទិញលក់កម្ពុជា": "柬埔寨线上交易市场",
    "ទីតាំងរបស់អ្នក": "您的位置",
    "ប្រទេសកម្ពុជា": "柬埔寨",
    "អ្នកតាមដាន": "关注者",
    "នាក់អនឡាញ": "人在线",
    "គ្រប់ប្រភេទ": "所有类别",
    "ស្វែងរកទំនិញដែលអ្នកចង់បាន...": "搜索您想要的商品...",
    "ស្វែងរក": "搜索",
    "ប្រកាស": "发布",
    "រក្សាទុក": "收藏",
    "ទំនិញដែលបានរក្សាទុក": "已收藏的商品",
    "ផលិតផលដែលអ្នកចាប់អារម្មណ៍": "您感兴趣的商品",
    "ការបញ្ជាទិញ": "订单",
    "ការជូនដំណឹង": "通知",
    "ភ្ញៀវ": "访客",
    "មិនទាន់ចូលគណនី": "尚未登录",
    "សួស្តី!": "您好！",
    "សូមស្វាគមន៍មកកាន់ 7inOne": "欢迎来到 7inOne",
    "គណនីរបស់ខ្ញុំ": "我的账户",
    "គ្រប់គ្រងហាង": "管理店铺",
    "ផ្ទាំងគ្រប់គ្រង": "管理后台",
    "ចូល / ប្តូរគណនី": "登录 / 切换账户",
    "ប្រភេទប្រកាស": "发布类别",
    "ទាំងអស់": "全部",
    "ផលិតផល": "商品",
    "ការងារ": "工作",
    "អចលនទ្រព្យ": "房地产",
    "ប្រភេទទាំងអស់": "所有类别",
    "ប្រកាសទាំងអស់": "所有发布",
    "ប្រភេទផលិតផល": "商品类别",
    "ទំនិញទាំងអស់": "所有商品",
    "កំពុងផ្ទុកទំនិញ...": "正在加载商品...",
    "រកមិនឃើញទំនិញទេ": "未找到商品",
    "សាកល្បងពាក្យស្វែងរក ឬប្រភេទផ្សេងទៀត។": "请尝试其他搜索词或类别。",
    "7INONE MARKETPLACE": "7INONE 网上商城",
    "Discover something you’ll love.": "发现心仪好物。",
    "Explore trusted shops and great finds.": "探索值得信赖的店铺与精选好物。",
    "NEW ARRIVALS": "新品上架",
    "Find your next favorite thing.": "发现下一件心仪好物。",
    "Browse new products from local sellers.": "浏览本地卖家的新品。",
    "7INONE PICKS": "7INONE 精选",
    "Good finds. One marketplace.": "好物汇聚，一站购齐。",
    "Shop across categories in one place.": "一个平台，选购多个品类。",
    "Marketplace highlights": "市场亮点",
    "Featured banners": "精选横幅",
    "Featured promotion placeholder": "促销占位图",
    "New arrivals placeholder": "新品占位图",
    "Special offers placeholder": "特惠占位图",
    "Previous banner": "上一个横幅",
    "Next banner": "下一个横幅",
    "Banner 1": "横幅 1",
    "Banner 2": "横幅 2",
    "Banner 3": "横幅 3",
    "Shop new arrivals placeholder": "新品店铺占位图",
    "Featured deals placeholder": "精选优惠占位图",
    "EXPLORE MORE": "探索更多",
    "New arrivals": "新品上架",
    "Featured finds": "精选好物",
    "ប្រព័ន្ធសម្រាប់លក់": "系统商城",
    "ផលិតផលឌីជីថល": "数字产品",
    "ជ្រើសរើសប្រព័ន្ធអាជីវកម្មដែលអ្នកត្រូវការ។": "选择您需要的商业系统。",
    "ប្រព័ន្ធ POS": "POS 收银系统",
    "ប្រព័ន្ធ Website": "网站系统",
    "ប្រព័ន្ធគ្រប់គ្រងស្តុក": "库存管理系统",
    "ប្រព័ន្ធភោជនីយដ្ឋាន": "餐厅管理系统",
    "ប្រព័ន្ធកក់សេវាកម្ម": "预约管理系统",
    "ប្រព័ន្ធគិតលុយ និងគ្រប់គ្រងការលក់សម្រាប់ហាង។": "适用于商店的收银和销售管理系统。",
    "បង្កើត Website សម្រាប់អាជីវកម្ម និងហាងរបស់អ្នក។": "为您的企业和商店创建网站。",
    "គ្រប់គ្រងទំនិញ ចំនួនស្តុក និងប្រវត្តិចេញចូល។": "管理商品、库存数量和出入库记录。",
    "គ្រប់គ្រងតុ ការកុម្ម៉ង់ និងការទូទាត់។": "管理餐桌、订单和付款。",
    "គ្រប់គ្រងការកក់ និងកាលវិភាគសេវាកម្ម។": "管理预约和服务日程。",
    "អាចប្រើបាន": "可用",
    "កំពុងរៀបចំ": "准备中",
    "នឹងមានក្នុងពេលឆាប់ៗ": "即将推出",
    "មើលព័ត៌មាន": "查看详情",
    "សាកល្បង Demo": "试用演示",
    },
    en: {
    "ស្ថានភាព": "Condition",
    "ប្រភេទតម្លៃ": "Price type",
    "ថ្មី": "New",
    "ចាស់": "Used",
    "ទើបមកដល់": "Just arrived",
    "Free": "Free",
    "Pay": "Paid",

    "ផ្សារទិញលក់កម្ពុជា": "Cambodia Marketplace",
    "ទីតាំងរបស់អ្នក": "Your location",
    "ប្រទេសកម្ពុជា": "Cambodia",
    "អ្នកតាមដាន": "Followers",
    "នាក់អនឡាញ": "online",
    "គ្រប់ប្រភេទ": "All categories",
    "ស្វែងរកទំនិញដែលអ្នកចង់បាន...": "Search for products...",
    "ស្វែងរក": "Search",
    "ប្រកាស": "Post",
    "រក្សាទុក": "Saved",
    "ទំនិញដែលបានរក្សាទុក": "Saved products",
    "ផលិតផលដែលអ្នកចាប់អារម្មណ៍": "Products you’re interested in",
    "ការបញ្ជាទិញ": "Orders",
    "ការជូនដំណឹង": "Notifications",
    "ភ្ញៀវ": "Guest",
    "មិនទាន់ចូលគណនី": "Not signed in",
    "សួស្តី!": "Hello!",
    "សូមស្វាគមន៍មកកាន់ 7inOne": "Welcome to 7inOne",
    "គណនីរបស់ខ្ញុំ": "My account",
    "គ្រប់គ្រងហាង": "Manage shop",
    "ផ្ទាំងគ្រប់គ្រង": "Admin dashboard",
    "ចូល / ប្តូរគណនី": "Sign in / Switch account",
    "ប្រភេទប្រកាស": "Listing types",
    "ទាំងអស់": "All",
    "ផលិតផល": "Products",
    "ការងារ": "Jobs",
    "អចលនទ្រព្យ": "Real estate",
    "ប្រភេទទាំងអស់": "All categories",
    "ប្រកាសទាំងអស់": "All listings",
    "ប្រភេទផលិតផល": "Product categories",
    "ទំនិញទាំងអស់": "All products",
    "កំពុងផ្ទុកទំនិញ...": "Loading products...",
    "រកមិនឃើញទំនិញទេ": "No products found",
    "សាកល្បងពាក្យស្វែងរក ឬប្រភេទផ្សេងទៀត។": "Try another search term or category.",
    "7INONE MARKETPLACE": "7INONE MARKETPLACE",
    "Discover something you’ll love.": "Discover something you’ll love.",
    "Explore trusted shops and great finds.": "Explore trusted shops and great finds.",
    "NEW ARRIVALS": "NEW ARRIVALS",
    "Find your next favorite thing.": "Find your next favorite thing.",
    "Browse new products from local sellers.": "Browse new products from local sellers.",
    "7INONE PICKS": "7INONE PICKS",
    "Good finds. One marketplace.": "Good finds. One marketplace.",
    "Shop across categories in one place.": "Shop across categories in one place.",
    "Marketplace highlights": "Marketplace highlights",
    "Featured banners": "Featured banners",
    "Featured promotion placeholder": "Featured promotion placeholder",
    "New arrivals placeholder": "New arrivals placeholder",
    "Special offers placeholder": "Special offers placeholder",
    "Previous banner": "Previous banner",
    "Next banner": "Next banner",
    "Banner 1": "Banner 1",
    "Banner 2": "Banner 2",
    "Banner 3": "Banner 3",
    "Shop new arrivals placeholder": "Shop new arrivals placeholder",
    "Featured deals placeholder": "Featured deals placeholder",
    "EXPLORE MORE": "EXPLORE MORE",
    "New arrivals": "New arrivals",
    "Featured finds": "Featured finds",
    "ប្រព័ន្ធសម្រាប់លក់": "Systems for Sale",
    "ផលិតផលឌីជីថល": "Digital Products",
    "ជ្រើសរើសប្រព័ន្ធអាជីវកម្មដែលអ្នកត្រូវការ។": "Choose the business system you need.",
    "ប្រព័ន្ធ POS": "POS System",
    "ប្រព័ន្ធ Website": "Website System",
    "ប្រព័ន្ធគ្រប់គ្រងស្តុក": "Stock Management System",
    "ប្រព័ន្ធភោជនីយដ្ឋាន": "Restaurant Management System",
    "ប្រព័ន្ធកក់សេវាកម្ម": "Service Booking System",
    "ប្រព័ន្ធគិតលុយ និងគ្រប់គ្រងការលក់សម្រាប់ហាង។": "Cashier and sales management system for shops.",
    "បង្កើត Website សម្រាប់អាជីវកម្ម និងហាងរបស់អ្នក។": "Create a website for your business and shop.",
    "គ្រប់គ្រងទំនិញ ចំនួនស្តុក និងប្រវត្តិចេញចូល។": "Manage products, stock levels and inventory movement history.",
    "គ្រប់គ្រងតុ ការកុម្ម៉ង់ និងការទូទាត់។": "Manage tables, orders and payments.",
    "គ្រប់គ្រងការកក់ និងកាលវិភាគសេវាកម្ម។": "Manage bookings and service schedules.",
    "អាចប្រើបាន": "Available",
    "កំពុងរៀបចំ": "In preparation",
    "នឹងមានក្នុងពេលឆាប់ៗ": "Coming soon",
    "មើលព័ត៌មាន": "View details",
    "សាកល្បង Demo": "Try demo",
    }
  };
  const marketplaceKeys = ["ផ្សារទិញលក់កម្ពុជា","ទីតាំងរបស់អ្នក","ប្រទេសកម្ពុជា","អ្នកតាមដាន","នាក់អនឡាញ","គ្រប់ប្រភេទ","ស្វែងរកទំនិញដែលអ្នកចង់បាន...","ស្វែងរក","ប្រកាស","រក្សាទុក","ទំនិញដែលបានរក្សាទុក","ផលិតផលដែលអ្នកចាប់អារម្មណ៍","ការបញ្ជាទិញ","ការជូនដំណឹង","ភ្ញៀវ","មិនទាន់ចូលគណនី","សួស្តី!","សូមស្វាគមន៍មកកាន់ 7inOne","គណនីរបស់ខ្ញុំ","គ្រប់គ្រងហាង","ផ្ទាំងគ្រប់គ្រង","ចូល / ប្តូរគណនី","ប្រភេទប្រកាស","ទាំងអស់","ផលិតផល","ការងារ","អចលនទ្រព្យ","ប្រភេទទាំងអស់","ប្រកាសទាំងអស់","ប្រភេទផលិតផល","ទំនិញទាំងអស់","កំពុងផ្ទុកទំនិញ...","រកមិនឃើញទំនិញទេ","សាកល្បងពាក្យស្វែងរក ឬប្រភេទផ្សេងទៀត។"];
  marketplaceKeys.push("7INONE MARKETPLACE","Discover something you’ll love.","Explore trusted shops and great finds.","NEW ARRIVALS","Find your next favorite thing.","Browse new products from local sellers.","7INONE PICKS","Good finds. One marketplace.","Shop across categories in one place.");
  marketplaceKeys.push("Marketplace highlights","Featured banners","Featured promotion placeholder","New arrivals placeholder","Special offers placeholder","Previous banner","Next banner","Banner 1","Banner 2","Banner 3","Shop new arrivals placeholder","Featured deals placeholder","EXPLORE MORE","New arrivals","Featured finds");
  marketplaceKeys.push("ប្រព័ន្ធសម្រាប់លក់","ផលិតផលឌីជីថល","ជ្រើសរើសប្រព័ន្ធអាជីវកម្មដែលអ្នកត្រូវការ។","ប្រព័ន្ធ POS","ប្រព័ន្ធ Website","ប្រព័ន្ធគ្រប់គ្រងស្តុក","ប្រព័ន្ធភោជនីយដ្ឋាន","ប្រព័ន្ធកក់សេវាកម្ម","ប្រព័ន្ធគិតលុយ និងគ្រប់គ្រងការលក់សម្រាប់ហាង។","បង្កើត Website សម្រាប់អាជីវកម្ម និងហាងរបស់អ្នក។","គ្រប់គ្រងទំនិញ ចំនួនស្តុក និងប្រវត្តិចេញចូល។","គ្រប់គ្រងតុ ការកុម្ម៉ង់ និងការទូទាត់។","គ្រប់គ្រងការកក់ និងកាលវិភាគសេវាកម្ម។","អាចប្រើបាន","កំពុងរៀបចំ","នឹងមានក្នុងពេលឆាប់ៗ","មើលព័ត៌មាន","សាកល្បង Demo");
  marketplaceKeys.push("ស្ថានភាព","ប្រភេទតម្លៃ","ថ្មី","ចាស់","ទើបមកដល់","Free","Pay");
  registerRequiredKeys(marketplaceKeys);
  Object.keys(marketplaceCatalogs).forEach((locale) => registerCatalog(locale, marketplaceCatalogs[locale]));

  // Keep the selected locale synchronized when another tab changes it.
  global.addEventListener('storage', (event) => {
    if (event.key !== STORAGE_KEY) return;
    const nextLocale = normalizeLocale(event.newValue) || DEFAULT_LOCALE;
    if (nextLocale !== DEFAULT_LOCALE && !getCatalogStatus(nextLocale).ready) return;
    currentLocale = nextLocale;
    apply();
    global.dispatchEvent(new CustomEvent('7inone:locale-change', {
      detail: { locale: currentLocale }
    }));
  });

  const savedLocale = getSavedLocale();
  if (savedLocale === DEFAULT_LOCALE || getCatalogStatus(savedLocale).ready) {
    currentLocale = savedLocale;
  }
  // Apply the saved locale to the document before styles are evaluated.
  if (global.document && global.document.documentElement) {
    global.document.documentElement.lang = currentLocale;
    global.document.documentElement.dir = LOCALES[currentLocale].direction;
  }

  global.SiteI18n = Object.freeze({
    locales: LOCALES,
    defaultLocale: DEFAULT_LOCALE,
    get locale() { return currentLocale; },
    t,
    apply,
    setLanguage,
    registerCatalog,
    registerRequiredKeys,
    getCatalogStatus
  });
})(window);
