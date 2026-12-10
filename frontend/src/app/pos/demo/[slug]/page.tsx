import type { CSSProperties } from 'react';
import SiteFaviconSync from '../khmerpos/favicon-sync';

export const metadata = {
  title: 'POS Demo | Phsar',
  description: 'Interactive POS demo with sample data.',
  icons: { icon: '/marketplace/icons/phsar-512.svg' },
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
        title="POS Demo"
        src="/pos/khmerpos/index.html"
        style={frameStyle}
        allow="clipboard-read; clipboard-write"
      />
    </main>
  );
}
