/**
 * MOCK DATA LAYER (KhmerPOS Cafe & Mart + Currency Exchange)
 * Separated from UI and business logic for clean ChatGPT API integration.
 */

export const MOCK_CATEGORIES = [
  { id: 'cat-all', name: 'ទាំងអស់', subcategories: [] },
  { id: 'cat-drinks', name: 'ភេសជ្ជៈ (Drinks)', subcategories: ['Coffee', 'Matcha', 'Soda'] },
  { id: 'cat-food', name: 'អាហារ & នំ (Food)', subcategories: ['Bakery', 'Noodle'] },
  { id: 'cat-mart', name: 'គ្រឿងទេស/ទំនិញ (Mart)', subcategories: ['Water', 'Energy', 'Snacks'] }
];

export const MOCK_PRODUCTS = [
  { id: 'p-1', sku: '885001', barcode: '885001', nameKh: 'កាហ្វេទឹកដោះគោទឹកកក', nameEn: 'Iced Latte', categoryId: 'cat-drinks', price: 1.75, stock: 45, minStock: 10, badge: 'ពេញនិយម', icon: 'coffee' , imageUrl: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=640&auto=format&fit=crop'},
  { id: 'p-2', sku: '885002', barcode: '885002', nameKh: 'អាមេរិកាណូទឹកកក', nameEn: 'Iced Americano', categoryId: 'cat-drinks', price: 1.50, stock: 38, minStock: 10, badge: '', icon: 'coffee' , imageUrl: 'https://images.unsplash.com/photo-1517701604599-bb29b565090c?w=640&auto=format&fit=crop'},
  { id: 'p-3', sku: '885003', barcode: '885003', nameKh: 'តែបៃតងទឹកដោះគោ', nameEn: 'Matcha Green Tea', categoryId: 'cat-drinks', price: 2.00, stock: 28, minStock: 8, badge: 'លក់ដាច់', icon: 'coffee' , imageUrl: 'https://images.unsplash.com/photo-1515823064-d6e0c04616a7?w=640&auto=format&fit=crop'},
  { id: 'p-4', sku: '885004', barcode: '885004', nameKh: 'ផាសិនសូដា', nameEn: 'Passion Soda', categoryId: 'cat-drinks', price: 1.50, stock: 30, minStock: 8, badge: '', icon: 'coffee' , imageUrl: 'https://images.unsplash.com/photo-1546173159-315724a31696?w=640&auto=format&fit=crop'},
  { id: 'p-5', sku: '885005', barcode: '885005', nameKh: 'នំប៉័ងប៉ាតេពិសេស', nameEn: 'Khmer Pate Bread', categoryId: 'cat-food', price: 1.75, stock: 16, minStock: 5, badge: '', icon: 'bell' , imageUrl: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=640&auto=format&fit=crop'},
  { id: 'p-6', sku: '885006', barcode: '885006', nameKh: 'នំក្រូសង់ប័រ', nameEn: 'Butter Croissant', categoryId: 'cat-food', price: 1.50, stock: 6, minStock: 8, badge: 'ថ្មី', icon: 'bell' , imageUrl: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=640&auto=format&fit=crop'},
  { id: 'p-7', sku: '885007', barcode: '885007', nameKh: 'មីកំប៉ុង Mama', nameEn: 'Instant Cup Noodle', categoryId: 'cat-food', price: 0.75, stock: 50, minStock: 12, badge: '', icon: 'bell' , imageUrl: 'https://images.unsplash.com/photo-1569718212165-3a8278d5f624?w=640&auto=format&fit=crop'},
  { id: 'p-8', sku: '885008', barcode: '885008', nameKh: 'ទឹកបរិសុទ្ធ 500ml', nameEn: 'Pure Water 500ml', categoryId: 'cat-mart', price: 0.25, stock: 120, minStock: 24, badge: '', icon: 'bag' , imageUrl: 'https://images.unsplash.com/photo-1523362628745-0c100150b504?w=640&auto=format&fit=crop'},
  { id: 'p-9', sku: '885009', barcode: '885009', nameKh: 'ភេសជ្ជៈប៉ូវកម្លាំង Sting', nameEn: 'Sting Energy 330ml', categoryId: 'cat-mart', price: 0.75, stock: 64, minStock: 12, badge: '', icon: 'bag' , imageUrl: 'https://images.unsplash.com/photo-1622543925917-763c34d1a86e?w=640&auto=format&fit=crop'},
  { id: 'p-10', sku: '885010', barcode: '885010', nameKh: 'ទឹកដោះគោឆៅ Meiji', nameEn: 'Fresh Milk 200ml', categoryId: 'cat-mart', price: 0.85, stock: 22, minStock: 8, badge: '', icon: 'bag' , imageUrl: 'https://images.unsplash.com/photo-1550583724-b2692b85b150?w=640&auto=format&fit=crop'},
  { id: 'p-11', sku: '885011', barcode: '885011', nameKh: 'ស្ករគ្រាប់ Mint', nameEn: 'Mint Candy Pack', categoryId: 'cat-mart', price: 0.50, stock: 40, minStock: 10, badge: '', icon: 'bag' , imageUrl: 'https://images.unsplash.com/photo-1582058091505-f87a2e55a40f?w=640&auto=format&fit=crop'},
  { id: 'p-12', sku: '885012', barcode: '885012', nameKh: 'ដំឡូងបំពង Lay\'s', nameEn: 'Potato Chips', categoryId: 'cat-mart', price: 1.25, stock: 18, minStock: 6, badge: '', icon: 'bell' , imageUrl: 'https://images.unsplash.com/photo-1566478989037-eec170784d0b?w=640&auto=format&fit=crop'}
];

export const MOCK_CUSTOMERS = [
  { id: 'cust-walkin', name: 'ភ្ញៀវទូទៅ (Walk-in)', phone: '-', points: 0, totalSpent: 0 },
  { id: 'cust-1', name: 'ដារ៉ា សុខ (Dara)', phone: '012 345 678', points: 145, totalSpent: 184.50 },
  { id: 'cust-2', name: 'សុភា ចាន់ (Sophea)', phone: '077 889 900', points: 320, totalSpent: 412.00 }
];

export const MOCK_SUPPLIERS = [
  { id: 'sup-1', name: 'Mondulkiri Coffee Roasters', contact: 'បូរី គីម', phone: '023 880 112', category: 'កាហ្វេ' },
  { id: 'sup-2', name: 'Phnom Penh Mart Supply', contact: 'រដ្ឋា ពៅ', phone: '011 456 789', category: 'ទំនិញម៉ាត' }
];

export const MOCK_SALES = [
  {
    id: 'INV-1048',
    date: '2026-12-10 00:45',
    customerName: 'ដារ៉ា សុខ (Dara)',
    items: [{ name: 'កាហ្វេទឹកដោះគោទឹកកក', qty: 2, price: 1.75 }, { name: 'នំប៉័ងប៉ាតេពិសេស', qty: 1, price: 1.75 }],
    subtotal: 5.25,
    discount: 0,
    tax: 0,
    total: 5.25,
    paymentMethod: 'Cash',
    status: 'Paid'
  },
  {
    id: 'INV-1047',
    date: '2026-12-09 23:20',
    customerName: 'ភ្ញៀវទូទៅ (Walk-in)',
    items: [{ name: 'តែបៃតងទឹកដោះគោ', qty: 1, price: 2.00 }],
    subtotal: 2.00,
    discount: 0,
    tax: 0,
    total: 2.00,
    paymentMethod: 'KHQR',
    status: 'Paid'
  }
];

export const MOCK_FX_RATES = {
  USD_TO_KHR_BUY: 4080,
  USD_TO_KHR_SELL: 4120,
  THB_TO_KHR_BUY: 116
};

export const MOCK_FX_HISTORY = [
  { id: 'FX-502', date: '2026-12-10 00:15', pair: 'USD → KHR', giveAmount: 100, giveCurrency: 'USD', receiveAmount: 408000, receiveCurrency: 'KHR', rate: 4080, note: 'ក្រដាស $100 ថ្មី' },
  { id: 'FX-501', date: '2026-12-09 21:30', pair: 'KHR → USD', giveAmount: 412000, giveCurrency: 'KHR', receiveAmount: 100, receiveCurrency: 'USD', rate: 4120, note: '-' }
];

export const MOCK_STOCK_HISTORY = [
  { id: 'STK-91', date: '2026-12-09 18:00', product: 'កាហ្វេទឹកដោះគោទឹកកក', type: 'Stock In', qty: '+20', warehouse: 'Main Store' },
  { id: 'STK-90', date: '2026-12-09 14:20', product: 'នំក្រូសង់ប័រ', type: 'Stock Out', qty: '-10', warehouse: 'Main Store' }
];

export const MOCK_EXPENSES = [
  { id: 'EXP-21', date: '2026-12-09', category: 'Ingredients', title: 'ទឹកដោះគោស្រស់ & ទឹកកក', amount: 35.00 },
  { id: 'EXP-20', date: '2026-12-08', category: 'Utilities', title: 'ភ្លើង & អ៊ីនធឺណិត', amount: 95.00 }
];

export const MOCK_SETTINGS = {
  storeName: 'ម៉ាត & កាហ្វេ ភ្នំពេញ',
  cashierName: 'សុខា (Admin)',
  address: 'ភ្នំពេញ, កម្ពុជា',
  taxRate: 0,
  khrRate: 4100,
  printer: 'Thermal 80mm'
};
