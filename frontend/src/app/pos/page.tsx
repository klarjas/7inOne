import Link from 'next/link';
import { platformConfig, platformProducts } from '../../lib/platform-config';
import styles from './page.module.css';

export const metadata = {
  title: `POS Platform | ${platformConfig.brandName}`,
  description: 'One POS platform for multiple point-of-sale systems.',
};

const systems = [
  {
    name: 'KhmerPOS',
    version: 'v1.0',
    description: 'ប្រព័ន្ធ POS សម្រាប់អាជីវកម្មទូទៅ',
    english: 'Point of sale for everyday businesses',
    chinese: '适用于日常商店的收银系统',
    href: '/pos/demo/khmerpos/',
    label: 'Demo',
  },
  {
    name: 'Phsar POS',
    version: 'Demo',
    description: 'សាកល្បងប្រព័ន្ធ POS ទូទៅរបស់ Phsar',
    english: 'Explore the Phsar POS sample terminal',
    chinese: '体验 Phsar 收银系统演示',
    href: '/pos/demo/',
    label: 'Demo',
  },
];

export default function PosPlatformPage() {
  return (
    <main className={styles.page}>
      <header className={styles.header}>
        <Link className={styles.brand} href="/pos/">
          <span className={styles.mark}>P</span>
          <span><b>{platformConfig.brandName} POS</b><small>Point of Sale Platform</small></span>
        </Link>
        <nav className={styles.nav}>
          <Link href={platformConfig.marketplacePath}>Marketplace</Link>
          <Link href="/pos/terminal/">POS Terminal</Link>
        </nav>
      </header>

      <section className={styles.hero}>
        <p className={styles.eyebrow}>ONE PLATFORM · MULTIPLE POS SYSTEMS</p>
        <h1>ប្រព័ន្ធ POS សម្រាប់អាជីវកម្មរបស់អ្នក</h1>
        <p className={styles.intro}>ជ្រើសរើសប្រព័ន្ធ POS និងសាកល្បង Demo មុនពេលទិញ។</p>
        <p className={styles.subIntro}>Choose a POS system and try its demo before purchasing.</p>
      </section>

      <section className={styles.section}>
        <div className={styles.sectionHeading}>
          <div><h2>ប្រព័ន្ធ POS</h2><p>Available POS systems · 可用收银系统</p></div>
          <span>{systems.length} systems</span>
        </div>
        <div className={styles.grid}>
          {systems.map((system) => (
            <article className={styles.card} key={system.name}>
              <div className={styles.cardTop}>
                <span className={styles.systemMark}>{system.name.slice(0, 1)}</span>
                <span className={styles.version}>{system.version}</span>
              </div>
              <h3>{system.name}</h3>
              <p>{system.description}</p>
              <p className={styles.translation}>{system.english}<br />{system.chinese}</p>
              <Link className={styles.demoLink} href={system.href}>សាកល្បង Demo <span>↗</span></Link>
            </article>
          ))}
        </div>
      </section>

      <section className={styles.terminal}>
        <div><h2>មានប្រព័ន្ធ POS រួចហើយ?</h2><p>ចូលទៅកាន់ POS Terminal របស់ហាងអ្នក។</p></div>
        <Link href={platformProducts.pos.terminalPath}>បើក POS Terminal <span>→</span></Link>
      </section>

      <footer className={styles.footer}>{platformConfig.brandName} · POS Platform</footer>
    </main>
  );
}
