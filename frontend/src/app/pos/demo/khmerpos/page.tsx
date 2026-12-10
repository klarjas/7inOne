import type { CSSProperties } from 'react';
import SiteFaviconSync from './favicon-sync';

export const metadata = {
  title: 'KhmerPOS Demo v1.0 | Phsar',
  description: 'KhmerPOS isolated interactive demo with sample data.',
  icons: { icon: '/marketplace/icons/phsar-512.svg' },
};

const frameStyle: CSSProperties = {
  display: 'block',
  width: '100%',
  height: '100dvh',
  border: 0,
  background: '#101820',
};

export default function KhmerPosDemoPage() {
  return (
    <main style={{ width: '100%', minHeight: '100dvh', overflow: 'hidden' }}>
      <SiteFaviconSync />
      <iframe
        title="KhmerPOS Demo v1.0"
        src="/pos/khmerpos/index.html"
        style={frameStyle}
        allow="clipboard-read; clipboard-write"
      />
    </main>
  );
}
