const STORAGE_KEY = 'phsar-pos-demo-language:coffee-pos-001';

const MESSAGES = {
  'ផ្ទាំងគិតលុយ (POS)': ['POS Terminal', 'POS 收银台'],
  'សេវាប្តូរប្រាក់ (FX)': ['Currency Exchange (FX)', '货币兑换 (FX)'],
  'របាយការណ៍លក់': ['Sales Reports', '销售报告'],
  'ទំនិញ & ស្តុក': ['Products & Stock', '商品与库存'],
  'អតិថិជន & អ្នកផ្គត់ផ្គង់': ['Customers & Suppliers', '客户与供应商'],
  'ចំណាយ & របាយការណ៍': ['Expenses & Reports', '支出与报告'],
  'ការកំណត់ (Settings)': ['Settings', '设置'],
  'សាកល្បងស្កេន Barcode': ['Barcode Scanner Demo', '条码扫描演示'],
  'ស្កេនទំនិញចៃដន្យ': ['Scan Random Product', '随机扫描商品'],
  'កំពុងបើកលក់ (Online)': ['Online', '营业中'],
  'ប្តូរប្រាក់ (FX)': ['Exchange (FX)', '兑换 (FX)'],
  'ទាំងអស់': ['All', '全部'],
  'ភេសជ្ជៈ (Drinks)': ['Drinks', '饮料'],
  'រូបភាពប្រភេទទំនិញ': ['Category images', '分类图片'],
  'ប្តូររូបភាពប្រភេទទំនិញដែលបង្ហាញនៅលើផ្ទាំង POS': ['Change the category images shown in POS', '更换 POS 中显示的分类图片'],
  'ប្តូររូប': ['Change image', '更换图片'],
  'ដករូប': ['Remove image', '移除图片'],
  'មិនទាន់មានរូបភាព': ['No image yet', '暂无图片'],
  'កាហ្វេ': ['Coffee', '咖啡'],
  'ម៉ាចា': ['Matcha', '抹茶'],
  'សូដា': ['Soda', '苏打'],
  'ទូទៅ': ['General', '通用'],
  'អាហារ & នំ (Food)': ['Food & Bakery', '食品与烘焙'],
  'គ្រឿងទេស/ទំនិញ (Mart)': ['Mart', '杂货'],
  'ស្វែងរកឈ្មោះទំនិញ ឬ វាយលេខ Barcode...': ['Search product name or enter barcode...', '搜索商品名称或输入条码...'],
  'រកមិនឃើញទំនិញទេ': ['No products found', '未找到商品'],
  'វិក្កយបត្របច្ចុប្បន្ន': ['Current Order', '当前订单'],
  'សម្អាត': ['Clear', '清空'],
  'មិនទាន់មានទំនិញក្នុងវិក្កយបត្រ': ['No items in the order yet', '订单中还没有商品'],
  'ចុចលើទំនិញខាងឆ្វេង ឬស្កេន Barcode': ['Select a product or scan a barcode', '选择商品或扫描条码'],
  'បញ្ចុះតម្លៃ (Discount %):': ['Discount (%):', '折扣 (%)：'],
  'សរុបរង (Subtotal):': ['Subtotal:', '小计：'],
  'សរុបត្រូវបង់ (Total):': ['Total:', '总计：'],
  'ប្រាក់ទទួល ($):': ['Cash received ($):', '收到现金 ($)：'],
  'គ្រប់ចំនួន': ['Exact Amount', '刚好'],
  'ប្រាក់អាប់ (Change):': ['Change:', '找零：'],
  'គិតលុយ & ព្រីនវិក្កយបត្រ': ['Checkout & Print Receipt', '结账并打印收据'],
  'គិតលុយ ›': ['Checkout ›', '结账 ›'],
  'បិទ': ['Close', '关闭'],
  'បោះបង់': ['Cancel', '取消'],
  'បញ្ជាក់': ['Confirm', '确认'],
  'បញ្ជាក់ & ព្រីន': ['Confirm & Print', '确认并打印'],
  'ទូទាត់ & ព្រីនវិក្កយបត្រ': ['Payment & Receipt', '付款与收据'],
  'វិធីទូទាត់ (Payment Method)': ['Payment Method', '付款方式'],
  'រូបិយប័ណ្ណទទួល (Tender Currency)': ['Tender Currency', '收款货币'],
  'ដុល្លារ ($)': ['US Dollar ($)', '美元 ($)'],
  'រៀល (៛)': ['Riel (៛)', '瑞尔 (៛)'],
  'ប្រាក់ទទួលមិនគ្រប់ចំនួនត្រូវបង់ទេ!': ['The amount received is insufficient.', '收到的金额不足。'],
  'សូមជ្រើសរើសទំនិញជាមុនសិន': ['Please select a product first.', '请先选择商品。'],
  'អស់ស្តុក!': ['Out of stock!', '库存不足！'],
  'Categories': ['Categories', '分类'],
  'Add Category': ['Add Category', '添加分类'],
  'Category Name *': ['Category Name *', '分类名称 *'],
  'Save': ['Save', '保存'],
  'Edit': ['Edit', '编辑'],
  'Delete': ['Delete', '删除'],
  'Settings': ['Settings', '设置'],
  'Store Name': ['Store Name', '店铺名称'],
  'Address': ['Address', '地址'],
  'VAT Tax Rate (%)': ['VAT Tax Rate (%)', '增值税率 (%)'],
  'POS KHR Rate ($1 = ៛)': ['POS KHR Rate ($1 = ៛)', 'POS 瑞尔汇率 ($1 = ៛)'],
  'Save Settings': ['Save Settings', '保存设置'],
  'Products': ['Products', '商品'],
  'Customers': ['Customers', '客户'],
  'Suppliers': ['Suppliers', '供应商'],
  'Dashboard': ['Dashboard', '仪表盘'],
  'Sales History': ['Sales History', '销售记录'],
  'Inventory & Stock': ['Inventory & Stock', '库存管理'],
  'Expenses': ['Expenses', '支出'],
  'Add Product': ['Add Product', '添加商品'],
  'Product Image': ['Product Image', '商品图片'],
  'Choose Image': ['Choose Image', '选择图片'],
  'Remove': ['Remove', '移除'],
  'Name *': ['Name *', '名称 *'],
  'Price ($) *': ['Price ($) *', '价格 ($) *'],
  'Stock': ['Stock', '库存'],
  'Category': ['Category', '分类'],
  'Change': ['Change', '更换'],
  'English': ['English', '英语'],
  'ខ្មែរ': ['Khmer', '高棉语'],
  '中文简体': ['Simplified Chinese', '简体中文'],
  'អត្រាប្តូរប្រាក់:': ['Exchange Rate:', '汇率：'],
  'សាកល្បងសម្រួលគ្រប់អេក្រង់: ទូរស័ព្ទ · Tablet · កុំព្យូទ័រ': ['Responsive demo: Phone · Tablet · Desktop', '响应式演示：手机 · 平板 · 电脑'],
  'អ្នកគិតលុយ: សុខា (Admin)': ['Cashier: Sokha (Admin)', '收银员：Sokha（管理员）'],
  'ទំនិញ': ['Products', '商品'],
  'លក់': ['Sales', '销售'],
  'កំណត់': ['Settings', '设置'],
  'ផាសិនសូដា': ['Passion Soda', '百香果苏打'],
  'កាហ្វេទឹកដោះគោទឹកកក': ['Iced Latte', '冰拿铁'],
  'អាមេរិកាណូទឹកកក': ['Iced Americano', '冰美式'],
  'តែបៃតងទឹកដោះគោ': ['Matcha Green Tea', '抹茶绿茶'],
  'នំប៉័ងប៉ាតេពិសេស': ['Khmer Pate Bread', '高棉肉酱面包'],
  'នំក្រូសង់ប័រ': ['Butter Croissant', '黄油羊角面包'],
  'មីកំប៉ុង Mama': ['Instant Cup Noodle', 'Mama 方便面'],
  'ទឹកបរិសុទ្ធ 500ml': ['Pure Water 500ml', '纯净水 500ml'],
  'ភេសជ្ជៈប៉ូវកម្លាំង Sting': ['Sting Energy 330ml', 'Sting 能量饮料 330ml'],
  'ទឹកដោះគោឆៅ Meiji': ['Fresh Milk 200ml', '明治鲜奶 200ml'],
  'ស្ករគ្រាប់ Mint': ['Mint Candy Pack', '薄荷糖'],
  'ដំឡូងបំពង Lay\'s': ["Lay's Potato Chips", 'Lay’s 薯片'],
  'ប្តូរប្រាក់ / New FX': ['Exchange / New FX', '兑换 / 新建兑换'],
  'រកមិនឃើញទំនិញទេ': ['No products found', '未找到商品'],
  'បានស្កេន': ['Scanned', '已扫描'],
  'សូមពិនិត្យ VAT និងអត្រា KHR · Check the VAT and KHR rate · 请检查 VAT 和 KHR 汇率': ['Please check the VAT and KHR rate.', '请检查增值税和瑞尔汇率。']
};

const EN_TO_KM = {
  'Dashboard': 'ផ្ទាំងគ្រប់គ្រង',
  'Sales History': 'ប្រវត្តិការលក់',
  'Products': 'ទំនិញ',
  'Categories': 'ប្រភេទទំនិញ',
  'Customers': 'អតិថិជន',
  'Suppliers': 'អ្នកផ្គត់ផ្គង់',
  'Inventory & Stock': 'សារពើភណ្ឌ និងស្តុក',
  'Expenses': 'ចំណាយ',
  'Reports': 'របាយការណ៍',
  'Settings': 'ការកំណត់',
  'Store Name': 'ឈ្មោះហាង',
  'Address': 'អាសយដ្ឋាន',
  'VAT Tax Rate (%)': 'អត្រាពន្ធ VAT (%)',
  'POS KHR Rate ($1 = ៛)': 'អត្រាប្តូរប្រាក់ POS ($1 = ៛)',
  'Save Settings': 'រក្សាទុកការកំណត់',
  'Category Images · រូប Category · 分类图片': 'រូបភាពប្រភេទទំនិញ',
  'Change Image · ប្តូររូប · 更换图片': 'ប្តូររូបភាព',
  'Remove · លុប · 移除': 'លុបរូបភាព',
  'Store Logo · រូប Logo ហាង · 店铺标志': 'រូបសញ្ញាហាង',
  'Change · ប្តូរ · 更换': 'ប្តូរ',
  'Category Name *': 'ឈ្មោះប្រភេទទំនិញ *',
  'Add Category': 'បន្ថែមប្រភេទទំនិញ',
  'Edit Category': 'កែប្រភេទទំនិញ',
  'Save': 'រក្សាទុក',
  'Cancel': 'បោះបង់',
  'Products & Stock': 'ទំនិញ និងស្តុក',
  'Customers & Suppliers': 'អតិថិជន និងអ្នកផ្គត់ផ្គង់',
  'Expenses & Reports': 'ចំណាយ និងរបាយការណ៍',
  'Online': 'កំពុងដំណើរការ',
  'Current Order': 'វិក្កយបត្របច្ចុប្បន្ន',
  'Payment Method': 'វិធីទូទាត់',
  'Tender Currency': 'រូបិយប័ណ្ណទទួល',
  'Subtotal:': 'សរុបរង៖',
  'Total:': 'សរុបត្រូវបង់៖',
  'Change:': 'ប្រាក់អាប់៖'
};

let language = 'km';
let observer;

function translateText(value) {
  const key = value.trim();
  const entry = MESSAGES[key] || Object.entries(MESSAGES).find(([, translations]) => translations.includes(key))?.[1];
  if (!entry) return value;
  if (language === 'en') return entry[0];
  if (language === 'zh-CN') return entry[1];
  return EN_TO_KM[key] || Object.entries(MESSAGES).find(([, translations]) => translations.includes(key))?.[0] || key;
}

function translateTree(root) {
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  const nodes = [];
  while (walker.nextNode()) nodes.push(walker.currentNode);
  nodes.forEach((node) => {
    const original = node.nodeValue || '';
    const trimmed = original.trim();
    if (!trimmed) return;
    const translated = translateText(trimmed);
    if (translated !== trimmed) node.nodeValue = original.replace(trimmed, translated);
  });

  root.querySelectorAll('[placeholder], [title], [aria-label]').forEach((element) => {
    ['placeholder', 'title', 'aria-label'].forEach((attribute) => {
      const value = element.getAttribute(attribute);
      if (value) element.setAttribute(attribute, translateText(value));
    });
  });
}

function applyLanguage(nextLanguage) {
  language = ['km', 'en', 'zh-CN'].includes(nextLanguage) ? nextLanguage : 'km';
  document.documentElement.lang = language === 'zh-CN' ? 'zh-CN' : language;
  document.documentElement.dataset.posLanguage = language;
  try { localStorage.setItem(STORAGE_KEY, language); } catch {}
  translateTree(document.body);
  const selector = document.getElementById('pos-language');
  if (selector) selector.value = language;
}

export function initPosLanguage() {
  try { language = localStorage.getItem(STORAGE_KEY) || 'km'; } catch { language = 'km'; }
  const selector = document.getElementById('pos-language');
  if (selector) {
    selector.value = language;
    selector.addEventListener('change', () => applyLanguage(selector.value));
  }
  applyLanguage(language);
  if (observer) observer.disconnect();
  observer = new MutationObserver((records) => {
    records.forEach((record) => {
      if (record.type === 'characterData' && record.target.nodeType === Node.TEXT_NODE) {
        const original = record.target.nodeValue || '';
        const trimmed = original.trim();
        if (trimmed) {
          const translated = translateText(trimmed);
          if (translated !== trimmed) record.target.nodeValue = original.replace(trimmed, translated);
        }
      }
      record.addedNodes.forEach((node) => {
        if (node.nodeType === Node.TEXT_NODE) {
          const original = node.nodeValue || '';
          const trimmed = original.trim();
          if (trimmed) {
            const translated = translateText(trimmed);
            if (translated !== trimmed) node.nodeValue = original.replace(trimmed, translated);
          }
        } else if (node.nodeType === Node.ELEMENT_NODE) {
          translateTree(node);
        }
      });
    });
  });
  observer.observe(document.body, { childList: true, characterData: true, subtree: true });
}
