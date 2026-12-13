import type { CSSProperties } from 'react';
import SiteFaviconSync from '../khmerpos/favicon-sync';

export const metadata = {
  title: 'Coffee POS-001 | Phsar',
  description: 'Legacy Coffee POS demo with isolated sample data.',
  icons: {
    icon: '/marketplace/icons/phsar-512.svg',
    shortcut: '/marketplace/icons/phsar-512.svg',
    apple: '/marketplace/icons/phsar-512.svg',
  },
};

const frameStyle: CSSProperties = {
  display: 'block',
  width: '100%',
  height: '100dvh',
  border: 0,
  background: '#101820',
};

export default function PosDemoSlugPage() {
  return (
    <main style={{ width: '100%', minHeight: '100dvh', overflow: 'hidden' }}>
      <SiteFaviconSync />
      <iframe
        title="Coffee POS-001"
        src="/pos/khmerpos/index.html"
        style={frameStyle}
        allow="clipboard-read; clipboard-write"
      />
    </main>
  );
}
