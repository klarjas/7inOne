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
  '+ បន្ថែមប្រភេទទំនិញ': ['+ Add category', '+ 添加分类'],
  'ប្តូររូបភាពប្រភេទទំនិញដែលបង្ហាញនៅលើផ្ទាំង POS': ['Change the category images shown in POS', '更换 POS 中显示的分类图片'],
  'ដករូប': ['Remove image', '移除图片'],
  'ប្តូររូប': ['Change image', '更换图片'],
  'រូបភាព': ['Image', '图片'],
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
  'ភាសា': ['Language', '语言'],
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
  'បានស្កេន': ['Scanned', '已扫描'],
  'សូមពិនិត្យ VAT និងអត្រា KHR · Check the VAT and KHR rate · 请检查 VAT 和 KHR 汇率': ['Please check the VAT and KHR rate.', '请检查增值税和瑞尔汇率。']
};

const EN_TO_KM = {
  'More': 'ច្រើនទៀត',
  'Inventory': 'សារពើភណ្ឌ',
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

Object.assign(MESSAGES, {
  'រូប JPG, PNG ឬ WEBP មួយមិនលើស 8MB · ប្រើសម្រាប់ការសាកល្បងនេះប៉ុណ្ណោះ': ['JPG, PNG or WEBP · Max 8MB per image · Demo only', 'JPG、PNG 或 WEBP 图片 · 单张最大 8MB · 仅用于演示'],
  'រូបទំនិញ': ['Product image', '商品图片'],
  'រូបសញ្ញាហាង': ['Store logo', '店铺标志'],
  'លុបរូប': ['Remove image', '移除图片'],
  'ប្រភេទទំនិញបានកែប្រែ': ['Category updated', '分类已更新'],
  'បានបន្ថែមប្រភេទទំនិញ': ['Category added', '分类已添加'],
  'រូប JPG, PNG ឬ WEBP មួយមិនលើស 8MB · សរុបមិនលើស 10 រូប / 20MB · រក្សាទុកក្នុងកម្មវិធីរុករកនេះ': ['JPG, PNG or WEBP · Max 8MB per image · 10 images / 20MB total · Stored in this browser', 'JPG、PNG 或 WEBP · 单张最大 8MB · 最多 10 张 / 共 20MB · 保存在此浏览器'],
  'អត្រាប្តូរប្រាក់បានរក្សាទុក': ['Exchange rates saved', '汇率已保存'],
  'បានរក្សាទុករូបសញ្ញាហាង': ['Store logo saved', '店铺标志已保存'],
  'បានដករូបសញ្ញាហាង': ['Store logo removed', '店铺标志已移除'],
  'បានរក្សាទុករូបភាពប្រភេទទំនិញ': ['Category image saved', '分类图片已保存'],
  'បានដករូបភាពប្រភេទទំនិញ': ['Category image removed', '分类图片已移除'],
  'សូមពិនិត្យ VAT និងអត្រាប្តូរប្រាក់ KHR': ['Please check the VAT and KHR exchange rate.', '请检查增值税和瑞尔汇率。'],
  'បានរក្សាទុកការកំណត់': ['Settings saved', '设置已保存'],
  'សូមបញ្ចូលអត្រាប្តូរប្រាក់ជាលេខធំជាងសូន្យទាំងអស់។': ['Enter a valid positive number for every exchange rate.', '请为每项汇率输入大于零的有效数字。'],
  'សូមបញ្ចូលឈ្មោះ តម្លៃធំជាងសូន្យ និងចំនួនស្តុកត្រឹមត្រូវ។': ['Enter a name, a price greater than zero, and a valid stock quantity.', '请输入名称、大于零的价格和有效库存数量。'],
  'សូមប្រើរូបភាព JPG, PNG ឬ WEBP': ['Choose a JPG, PNG or WEBP image.', '请选择 JPG、PNG 或 WEBP 图片。'],
  'រូបភាពមួយមិនត្រូវលើស 8MB': ['Each image must be 8MB or smaller.', '每张图片不得超过 8MB。'],
  'រូបភាព Demo សរុបមិនលើស 10 រូប និង 20MB': ['Demo storage is limited to 10 images and 20MB total.', '演示存储最多 10 张图片，总计 20MB。'],
  'មិនអាចបើកកន្លែងរក្សាទុករូបភាពបានទេ': ['Browser image storage is unavailable.', '浏览器图片存储不可用。'],
  'មិនអាចរក្សាទុករូបភាពបានទេ': ['Could not save the image.', '无法保存图片。'],
  'បានរក្សាទុកទំនិញ': ['Product saved', '商品已保存'],
  'បានលុបទំនិញ': ['Product deleted', '商品已删除'],
  'បានរក្សាទុកអតិថិជន': ['Customer saved', '客户已保存'],
  'បានរក្សាទុកអ្នកផ្គត់ផ្គង់': ['Supplier saved', '供应商已保存'],
  'ស្តុកបានកែប្រែ': ['Stock updated', '库存已更新'],
  'បានកត់ត្រាចំណាយ': ['Expense recorded', '支出已记录']
});

const MODULE_MESSAGES = {
  'Dashboard': ['ផ្ទាំងគ្រប់គ្រង', '仪表盘'],
  "Today's Revenue": ['ចំណូលថ្ងៃនេះ', '今日收入'],
  'Total Orders': ['ចំនួនការបញ្ជាទិញសរុប', '订单总数'],
  'FX Transactions': ['ប្រតិបត្តិការប្តូរប្រាក់', '兑换交易'],
  'Low Stock Alerts': ['ការជូនដំណឹងស្តុកជិតអស់', '低库存提醒'],
  'Best-Selling Products': ['ទំនិញលក់ដាច់ជាងគេ', '畅销商品'],
  'Recent Transactions': ['ប្រតិបត្តិការថ្មីៗ', '近期交易'],
  'Update Rates': ['កែប្រែអត្រាប្តូរប្រាក់', '更新汇率'],
  '+ New Exchange': ['+ ប្តូរប្រាក់ថ្មី', '+ 新建兑换'],
  'USD → KHR (Buy)': ['USD → KHR (ទិញ)', 'USD → KHR（买入）'],
  'KHR → USD (Sell)': ['KHR → USD (លក់)', 'KHR → USD（卖出）'],
  'THB → KHR (Buy)': ['THB → KHR (ទិញ)', 'THB → KHR（买入）'],
  'ID': ['លេខសម្គាល់', '编号'],
  'Date': ['កាលបរិច្ឆេទ', '日期'],
  'Pair': ['គូរូបិយប័ណ្ណ', '货币对'],
  'Customer Gives': ['អតិថិជនប្រគល់', '客户支付'],
  'Customer Receives': ['អតិថិជនទទួល', '客户收到'],
  'Rate': ['អត្រា', '汇率'],
  'Note': ['កំណត់សម្គាល់', '备注'],
  'Update FX Exchange Rates': ['កែប្រែអត្រាប្តូរប្រាក់ FX', '更新外汇汇率'],
  'USD Buy (KHR)': ['អត្រាទិញ USD (KHR)', 'USD 买入价（KHR）'],
  'USD Sell (KHR)': ['អត្រាលក់ USD (KHR)', 'USD 卖出价（KHR）'],
  'THB Buy (KHR)': ['អត្រាទិញ THB (KHR)', 'THB 买入价（KHR）'],
  'Cancel': ['បោះបង់', '取消'],
  'Save Rates': ['រក្សាទុកអត្រា', '保存汇率'],
  'Sales History': ['ប្រវត្តិការលក់', '销售记录'],
  'Order': ['ការបញ្ជាទិញ', '订单'],
  'Customer': ['អតិថិជន', '客户'],
  'Method': ['វិធីសាស្ត្រ', '方式'],
  'Total': ['សរុប', '总计'],
  'Status': ['ស្ថានភាព', '状态'],
  'Action': ['សកម្មភាព', '操作'],
  'Receipt': ['វិក្កយបត្រ', '收据'],
  'Void Order': ['បោះបង់វិក្កយបត្រ', '作废订单'],
  'This action marks the order as Cancelled.': ['សកម្មភាពនេះនឹងប្តូរស្ថានភាពការបញ្ជាទិញទៅជា «បានបោះបង់»។', '此操作会将订单标记为已取消。'],
  'Cancel Order': ['បោះបង់ការបញ្ជាទិញ', '取消订单'],
  'Print': ['បោះពុម្ព', '打印'],
  'Close': ['បិទ', '关闭'],
  'Products': ['ទំនិញ', '商品'],
  '+ Add Product': ['+ បន្ថែមទំនិញ', '+ 添加商品'],
  'SKU': ['លេខកូដ SKU', 'SKU 编码'],
  'Product': ['ទំនិញ', '商品'],
  'Price': ['តម្លៃ', '价格'],
  'Stock': ['ស្តុក', '库存'],
  'Edit': ['កែប្រែ', '编辑'],
  'Delete': ['លុប', '删除'],
  'Add New Product': ['បន្ថែមទំនិញថ្មី', '添加新商品'],
  'Product Image': ['រូបភាពទំនិញ', '商品图片'],
  'Choose Image': ['ជ្រើសរើសរូបភាព', '选择图片'],
  'Remove': ['ដកចេញ', '移除'],
  'Name *': ['ឈ្មោះ *', '名称 *'],
  'Price ($) *': ['តម្លៃ ($) *', '价格 ($) *'],
  'Category': ['ប្រភេទទំនិញ', '分类'],
  'Save Product': ['រក្សាទុកទំនិញ', '保存商品'],
  'Delete Product?': ['លុបទំនិញនេះ?', '删除此商品？'],
  'This product will be removed from your catalog.': ['ទំនិញនេះនឹងត្រូវបានដកចេញពីបញ្ជីទំនិញ។', '此商品将从商品目录中移除。'],
  'Categories': ['ប្រភេទទំនិញ', '分类'],
  'Add Category': ['បន្ថែមប្រភេទទំនិញ', '添加分类'],
  'Category Name *': ['ឈ្មោះប្រភេទទំនិញ *', '分类名称 *'],
  'e.g. Smoothies': ['ឧ. ភេសជ្ជៈក្រឡុក', '例如：冰沙'],
  'Edit Category': ['កែប្រភេទទំនិញ', '编辑分类'],
  'Customers': ['អតិថិជន', '客户'],
  '+ Add Customer': ['+ បន្ថែមអតិថិជន', '+ 添加客户'],
  'Name': ['ឈ្មោះ', '名称'],
  'Phone': ['លេខទូរស័ព្ទ', '电话'],
  'Points': ['ពិន្ទុ', '积分'],
  'Total Spent': ['ចំណាយសរុប', '累计消费'],
  'Add Customer': ['បន្ថែមអតិថិជន', '添加客户'],
  'Customer Name *': ['ឈ្មោះអតិថិជន *', '客户姓名 *'],
  'Suppliers': ['អ្នកផ្គត់ផ្គង់', '供应商'],
  '+ Add Supplier': ['+ បន្ថែមអ្នកផ្គត់ផ្គង់', '+ 添加供应商'],
  'Supplier': ['អ្នកផ្គត់ផ្គង់', '供应商'],
  'Contact': ['ទំនាក់ទំនង', '联系人'],
  'Add Supplier': ['បន្ថែមអ្នកផ្គត់ផ្គង់', '添加供应商'],
  'Supplier Name *': ['ឈ្មោះអ្នកផ្គត់ផ្គង់ *', '供应商名称 *'],
  'Contact Person': ['អ្នកទំនាក់ទំនង', '联系人'],
  'Inventory & Stock': ['សារពើភណ្ឌ និងស្តុក', '库存管理'],
  'Stock In / Out / Adjust': ['បញ្ចូល / ដក / កែសម្រួលស្តុក', '入库 / 出库 / 调整库存'],
  'Type': ['ប្រភេទប្រតិបត្តិការ', '类型'],
  'Qty': ['បរិមាណ', '数量'],
  'Warehouse': ['ឃ្លាំង', '仓库'],
  'Stock Operation': ['ប្រតិបត្តិការស្តុក', '库存操作'],
  'Operation': ['ប្រតិបត្តិការ', '操作'],
  'Quantity': ['ចំនួន', '数量'],
  'Stock In': ['បញ្ចូលស្តុក', '入库'],
  'Stock Out': ['ដកស្តុក', '出库'],
  'Adjustment': ['កែសម្រួលស្តុក', '库存调整'],
  'Apply': ['អនុវត្ត', '应用'],
  'Expenses': ['ចំណាយ', '支出'],
  '+ Add Expense': ['+ បន្ថែមចំណាយ', '+ 添加支出'],
  'Add Expense': ['បន្ថែមចំណាយ', '添加支出'],
  'Description *': ['ការពិពណ៌នា *', '说明 *'],
  'Ingredients': ['គ្រឿងផ្សំ', '原料'],
  'Utilities': ['ទឹក ភ្លើង និងសេវាកម្ម', '水电及公用事业'],
  'Packaging': ['សម្ភារៈវេចខ្ចប់', '包装材料'],
  'Rent': ['ថ្លៃជួល', '租金'],
  'Amount ($) *': ['ចំនួនទឹកប្រាក់ ($) *', '金额 ($) *'],
  'Description': ['ការពិពណ៌នា', '说明'],
  'Amount': ['ចំនួនទឹកប្រាក់', '金额'],
  '+ Add Category': ['+ បន្ថែមប្រភេទទំនិញ', '+ 添加分类'],
  'Reports': ['របាយការណ៍', '报告'],
  'Gross Sales': ['ការលក់សរុប', '销售总额'],
  'Total Expenses': ['ចំណាយសរុប', '总支出'],
  'Net Profit': ['ប្រាក់ចំណេញសុទ្ធ', '净利润'],
  'Settings': ['ការកំណត់', '设置'],
  'Store Name': ['ឈ្មោះហាង', '店铺名称'],
  'Address': ['អាសយដ្ឋាន', '地址'],
  'VAT Tax Rate (%)': ['អត្រាពន្ធ VAT (%)', '增值税率 (%)'],
  'Save Settings': ['រក្សាទុកការកំណត់', '保存设置'],
  'Store logo': ['រូបសញ្ញាហាង', '店铺标志'],
  'JPG, PNG, WEBP · Max 8MB · Demo browser storage': ['JPG, PNG, WEBP · Max 8MB · Demo browser storage', 'JPG、PNG、WEBP · 每张最大 8MB · 演示浏览器存储'],
  'JPG, PNG, WEBP · Max 3MB · Demo preview only': ['JPG, PNG, WEBP · Max 3MB · Demo preview only', 'JPG、PNG、WEBP · 最大 3MB · 仅演示预览'],
  'Product name and valid price are required.': ['សូមបញ្ចូលឈ្មោះទំនិញ និងតម្លៃត្រឹមត្រូវ។', '请输入商品名称和有效价格。'],
  'Category name is required.': ['សូមបញ្ចូលឈ្មោះប្រភេទទំនិញ។', '请输入分类名称。'],
  'Category not found.': ['រកមិនឃើញប្រភេទទំនិញទេ។', '未找到分类。'],
  'This category name already exists.': ['ឈ្មោះប្រភេទនេះមានរួចហើយ។', '该分类名称已存在。'],
  'Customer name is required.': ['សូមបញ្ចូលឈ្មោះអតិថិជន។', '请输入客户姓名。'],
  'Supplier name is required.': ['សូមបញ្ចូលឈ្មោះអ្នកផ្គត់ផ្គង់។', '请输入供应商名称。'],
  'Valid product and quantity required.': ['សូមជ្រើសរើសទំនិញ និងបញ្ចូលបរិមាណត្រឹមត្រូវ។', '请选择商品并输入有效数量。'],
  'Title and positive amount required.': ['សូមបញ្ចូលការពិពណ៌នា និងចំនួនទឹកប្រាក់ធំជាងសូន្យ។', '请输入说明和大于零的金额。'],
  'demo-media-type': ['សូមប្រើរូបភាព JPG, PNG ឬ WEBP', '请选择 JPG、PNG 或 WEBP 图片'],
  'demo-media-size': ['រូបភាពមួយមិនត្រូវលើស 8MB', '每张图片不得超过 8MB'],
  'demo-media-limit': ['រូបភាព Demo សរុបមិនលើស 10 រូប និង 20MB', '演示图片最多 10 张，总计 20MB'],
  'demo-media-unavailable': ['មិនអាចបើកកន្លែងរក្សាទុករូបភាពបានទេ', '浏览器图片存储不可用'],
};

Object.assign(EN_TO_KM, {
  'Add Product': 'បន្ថែមទំនិញ',
  'Name *': 'ឈ្មោះ *',
  'Price ($) *': 'តម្លៃ ($) *',
  'Stock': 'ស្តុក',
  'Category': 'ប្រភេទទំនិញ',
  'Edit': 'កែប្រែ',
  'Delete': 'លុប',
  'Remove': 'ដកចេញ',
  'Change': 'ប្តូរ',
  'Settings': 'ការកំណត់',
  'Products': 'ទំនិញ',
  'Customers': 'អតិថិជន',
  'Suppliers': 'អ្នកផ្គត់ផ្គង់',
  'Dashboard': 'ផ្ទាំងគ្រប់គ្រង',
  'Sales History': 'ប្រវត្តិការលក់',
  'Inventory & Stock': 'សារពើភណ្ឌ និងស្តុក',
  'Expenses': 'ចំណាយ',
  'Reports': 'របាយការណ៍',
  'Store Name': 'ឈ្មោះហាង',
  'Address': 'អាសយដ្ឋាន',
  'VAT Tax Rate (%)': 'អត្រាពន្ធ VAT (%)',
  'POS KHR Rate ($1 = ៛)': 'អត្រាប្តូរប្រាក់ POS ($1 = ៛)',
  'Save Settings': 'រក្សាទុកការកំណត់'
});

// Keep the English-to-Khmer fallback complete for every POS module label.
Object.entries(MODULE_MESSAGES).forEach(([english, translations]) => {
  if (!Object.prototype.hasOwnProperty.call(EN_TO_KM, english)) {
    EN_TO_KM[english] = translations[0];
  }
});

const MESSAGE_PATTERNS = [
  {
    regex: /^(?:Receipt · |វិក្កយបត្រ · |收据 · )(.+)$/,
    translate: (id) => language === 'en' ? `Receipt · ${id}` : language === 'zh-CN' ? `收据 · ${id}` : `វិក្កយបត្រ · ${id}`
  },
  {
    regex: /^(?:Edit |កែ |编辑 )(.+)$/,
    translate: (name) => language === 'en' ? `Edit ${name}` : language === 'zh-CN' ? `编辑 ${name}` : `កែ ${name}`
  },
  {
    regex: /^(?:Expenses \(\$|ចំណាយ \(\$|支出 \(\$)([0-9,.]+)\)$/,
    translate: (amount) => language === 'en' ? `Expenses ($${amount})` : language === 'zh-CN' ? `支出 ($${amount})` : `ចំណាយ ($${amount})`
  },
  {
    regex: /^(?:Cancel Order |បោះបង់ការបញ្ជាទិញ |取消订单 )(.+)[?？]$/,
    translate: (id) => language === 'en' ? `Cancel Order ${id}?` : language === 'zh-CN' ? `取消订单 ${id}？` : `បោះបង់ការបញ្ជាទិញ ${id}?`
  },
  {
    regex: /^(?:Order |ការបញ្ជាទិញ |订单 )(.+?)(?: cancelled| ត្រូវបានបោះបង់| 已取消)$/,
    translate: (id) => language === 'en' ? `Order ${id} cancelled` : language === 'zh-CN' ? `订单 ${id} 已取消` : `ការបញ្ជាទិញ ${id} ត្រូវបានបោះបង់`
  },
  {
    regex: /^(?:Total \(|សរុប \(|总计 \()(.+)\)$/,
    translate: (method) => language === 'en' ? `Total (${method})` : language === 'zh-CN' ? `总计 (${method})` : `សរុប (${method})`
  }
];

let language = 'km';
let observer;
let languageFadeTimer = null;
let queuedLanguage = null;

function translateText(value) {
  const key = value.trim();
  if (!key) return value;

  const moduleEntry = Object.entries(MODULE_MESSAGES)
    .find(([source, translations]) => source === key || translations.includes(key));
  if (moduleEntry) {
    if (language === 'en') return moduleEntry[0];
    return language === 'zh-CN' ? moduleEntry[1][1] : moduleEntry[1][0];
  }

  const entry = MESSAGES[key]
    || Object.entries(MESSAGES).find(([, translations]) => translations.includes(key))?.[1];
  if (entry) {
    if (language === 'en') return entry[0];
    if (language === 'zh-CN') return entry[1];
    return EN_TO_KM[key]
      || Object.entries(MESSAGES).find(([, translations]) => translations.includes(key))?.[0]
      || key;
  }

  for (const pattern of MESSAGE_PATTERNS) {
    const match = key.match(pattern.regex);
    if (match) return pattern.translate(...match.slice(1));
  }

  return value;
}

function isFadeTextNode(node) {
  return node?.parentElement?.classList?.contains('pos-language-fade-text') || false;
}

function translateTextNode(node) {
  if (!node || isFadeTextNode(node)) return;
  const original = node.nodeValue || '';
  const trimmed = original.trim();
  if (!trimmed) return;
  const translated = translateText(trimmed);
  if (translated !== trimmed) node.nodeValue = original.replace(trimmed, translated);
}

function translateAttributes(root) {
  if (!root?.querySelectorAll) return;
  root.querySelectorAll('[placeholder], [title], [aria-label], [alt]').forEach((element) => {
    ['placeholder', 'title', 'aria-label', 'alt'].forEach((attribute) => {
      const value = element.getAttribute(attribute);
      if (value) element.setAttribute(attribute, translateText(value));
    });
  });
}

function collectLanguageTextNodes(root) {
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT, {
    acceptNode(node) {
      const parent = node.parentElement;
      if (!parent) return NodeFilter.FILTER_REJECT;
      if (parent.closest('script, style, noscript, textarea, select, option, input, [contenteditable="true"]')) {
        return NodeFilter.FILTER_REJECT;
      }
      return (node.nodeValue || '').trim()
        ? NodeFilter.FILTER_ACCEPT
        : NodeFilter.FILTER_REJECT;
    }
  });
  const nodes = [];
  while (walker.nextNode()) nodes.push(walker.currentNode);
  return nodes;
}

function translateTree(root) {
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  const nodes = [];
  while (walker.nextNode()) nodes.push(walker.currentNode);
  nodes.forEach(translateTextNode);
  translateAttributes(root);
}

function applyLanguage(nextLanguage, { animate = false } = {}) {
  const normalized = ['km', 'en', 'zh-CN'].includes(nextLanguage) ? nextLanguage : 'km';
  if (normalized === language) return;

  if (languageFadeTimer) {
    queuedLanguage = normalized;
    syncLanguageSelects(normalized);
    return;
  }

  language = normalized;
  document.documentElement.lang = language === 'zh-CN' ? 'zh-CN' : language;
  document.documentElement.dataset.posLanguage = language;
  try { localStorage.setItem(STORAGE_KEY, language); } catch {}

  syncLanguageSelects(language);

  if (!animate || window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
    translateTree(document.body);
    return;
  }

  const updates = [];
  collectLanguageTextNodes(document.body).forEach((node) => {
    const original = node.nodeValue || '';
    const trimmed = original.trim();
    const translated = translateText(trimmed);
    if (translated === trimmed) return;

    let span = node.parentElement?.classList?.contains('pos-language-fade-text')
      ? node.parentElement
      : null;
    if (!span) {
      span = document.createElement('span');
      span.className = 'pos-language-fade-text';
      node.parentNode.replaceChild(span, node);
      span.appendChild(node);
    }
    span.classList.add('is-fading-out');
    updates.push({ span, translated, original });
  });
  translateAttributes(document.body);

  if (!updates.length) return;

  languageFadeTimer = window.setTimeout(() => {
    updates.forEach(({ span, translated, original }) => {
      const leading = original.match(/^\\s*/)?.[0] || '';
      const trailing = original.match(/\\s*$/)?.[0] || '';
      span.textContent = leading + translated + trailing;
    });
    requestAnimationFrame(() => {
      updates.forEach(({ span }) => span.classList.remove('is-fading-out'));
      languageFadeTimer = window.setTimeout(() => {
        languageFadeTimer = null;
        if (queuedLanguage && queuedLanguage !== language) {
          const next = queuedLanguage;
          queuedLanguage = null;
          applyLanguage(next, { animate: true });
        } else {
          queuedLanguage = null;
        }
      }, 230);
    });
  }, 230);
}

// Every language picker (header, Settings, mobile "More") shows the same current language.
function syncLanguageSelects(value) {
  document.querySelectorAll('#pos-language, [data-pos-language]').forEach((select) => { select.value = value; });
}

export function bindPosLanguageSelect(select) {
  if (!select) return;
  select.value = language;
  select.addEventListener('change', () => applyLanguage(select.value, { animate: true }));
}

export function initPosLanguage() {
  try { language = localStorage.getItem(STORAGE_KEY) || 'km'; } catch { language = 'km'; }
  const selector = document.getElementById('pos-language');
  if (selector) {
    selector.value = language;
    selector.addEventListener('change', () => applyLanguage(selector.value, { animate: true }));
  }
  const initialLanguage = language;
  language = 'km';
  applyLanguage(initialLanguage);

  if (observer) observer.disconnect();
  observer = new MutationObserver((records) => {
    records.forEach((record) => {
      if (record.type === 'characterData') translateTextNode(record.target);
      record.addedNodes.forEach((node) => {
        if (node.nodeType === Node.TEXT_NODE) translateTextNode(node);
        else if (node.nodeType === Node.ELEMENT_NODE) translateTree(node);
      });
    });
  });
  observer.observe(document.body, { childList: true, characterData: true, subtree: true });
}
