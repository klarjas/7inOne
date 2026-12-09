'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import styles from './product-landing.module.css';
import { platformConfig, platformProducts, type PlatformProductKey } from '../lib/platform-config';

type Locale = 'km' | 'en' | 'zh';
type Props = { productKey: PlatformProductKey; demo?: boolean };

const copy = {
  km: {
    back: 'ត្រឡប់ទៅ Marketplace',
    demo: 'បរិស្ថានសាកល្បង',
    product: 'ផលិតផល',
    preparing: 'កំពុងរៀបចំ',
    productIntro: 'ផលិតផលនេះកំពុងស្ថិតក្នុងដំណាក់កាលរៀបចំ។ ព័ត៌មានកញ្ចប់ និងមុខងារនឹងបង្ហាញនៅពេលបើកដំណើរការ។',
    demoIntro: 'ទំព័រ Demo ត្រូវបានរៀបចំរួចជាមូលដ្ឋាន ប៉ុន្តែការសាកល្បងមុខងារមិនទាន់បើកទេ។',
    safety: 'ទំព័រនេះមិនភ្ជាប់ទៅ Stock ឬការលក់របស់ហាងពិតទេ។',
    openDemo: 'មើលទំព័រ Demo',
    viewProduct: 'មើលផលិតផល',
    main: 'Marketplace ជាផលិតផលមេ',
    locale: 'ភាសា',
  },
  en: {
    back: 'Back to Marketplace',
    demo: 'Demo environment',
    product: 'Product',
    preparing: 'Coming soon',
    productIntro: 'This product is being prepared. Plans and features will appear here when it is ready to launch.',
    demoIntro: 'The demo route is scaffolded, but interactive testing is not enabled yet.',
    safety: 'This page is not connected to real shop inventory or sales.',
    openDemo: 'View demo page',
    viewProduct: 'View product',
    main: 'Marketplace is the main platform',
    locale: 'Language',
  },
  zh: {
    back: '返回 Marketplace',
    demo: '演示环境',
    product: '产品',
    preparing: '即将推出',
    productIntro: '该产品正在准备中。正式上线后将在此显示套餐和功能。',
    demoIntro: '演示页面路由已建立，但交互式试用尚未开放。',
    safety: '此页面不会连接真实商店的库存或销售数据。',
    openDemo: '查看演示页面',
    viewProduct: '查看产品',
    main: 'Marketplace 是主平台',
    locale: '语言',
  },
} satisfies Record<Locale, Record<string, string>>;

function detectLocale(): Locale {
  if (typeof window === 'undefined') return 'km';
  const saved = window.localStorage.getItem('platform-locale');
  if (saved === 'km' || saved === 'en' || saved === 'zh') return saved;
  const language = window.navigator.language.toLowerCase();
  if (language.startsWith('zh')) return 'zh';
  if (language.startsWith('en')) return 'en';
  return 'km';
}

export default function ProductLanding({ productKey, demo = false }: Props) {
  const [locale, setLocale] = useState<Locale>('km');
  const product = platformProducts[productKey];
  const t = copy[locale];

  useEffect(() => setLocale(detectLocale()), []);

  function changeLocale(value: Locale) {
    setLocale(value);
    window.localStorage.setItem('platform-locale', value);
  }

  return (
    <main className={styles.page}>
      <header className={styles.topbar}>
        <Link className={styles.brand} href={platformConfig.marketplacePath}>
          <span className={styles.brandMark}>{platformConfig.brandName.slice(0, 1).toUpperCase()}</span>
          <span>{platformConfig.brandName}</span>
        </Link>
        <div className={styles.topActions}>
          <label className={styles.languageLabel}>
            <span>{t.locale}</span>
            <select value={locale} onChange={event => changeLocale(event.target.value as Locale)} aria-label={t.locale}>
              <option value="km">ខ្មែរ</option>
              <option value="en">English</option>
              <option value="zh">简体中文</option>
            </select>
          </label>
          <Link className={styles.backLink} href={platformConfig.marketplacePath}>{t.back}</Link>
        </div>
      </header>

      <section className={styles.content}>
        <div className={styles.eyebrow}>{demo ? t.demo : t.product}</div>
        <div className={styles.productMark}>{productKey === 'pos' ? 'POS' : 'WEB'}</div>
        <h1>{product.name}</h1>
        <p className={styles.status}>{t.preparing}</p>
        <p className={styles.description}>{demo ? t.demoIntro : t.productIntro}</p>
        {demo && <p className={styles.safety}>{t.safety}</p>}
        <div className={styles.actions}>
          {!demo && <Link className={styles.outlineButton} href={product.demoPath}>{t.openDemo}</Link>}
          {demo && <Link className={styles.outlineButton} href={product.path}>{t.viewProduct}</Link>}
          <Link className={styles.textLink} href={platformConfig.marketplacePath}>{t.back}</Link>
        </div>
      </section>

      <footer className={styles.footer}>
        <span>{platformConfig.brandName}</span>
        <span>{t.main}</span>
      </footer>
    </main>
  );
}
