import type { CSSProperties } from 'react';
import SiteFaviconSync from './favicon-sync';

export const metadata = {
  title: 'KhmerPOS Demo v1.0 | Phsar',
  description: 'KhmerPOS isolated interactive demo with sample data.',
  icons: { icon: 'data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' rx='14' fill='%232B74B8'/%3E%3Ctext x='32' y='47' font-family='Arial,sans-serif' font-size='44' font-weight='700' text-anchor='middle' fill='%23fff'%3E7%3C/text%3E%3C/svg%3E' },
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
