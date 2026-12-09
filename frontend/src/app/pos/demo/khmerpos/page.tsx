import type { CSSProperties } from 'react';

export const metadata = {
  title: 'KhmerPOS Demo v1.0 | Phsar',
  description: 'KhmerPOS isolated interactive demo with sample data.',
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
      <a
        href="/marketplace/index.html#category/systems"
        style={{ position: 'fixed', zIndex: 10, top: 12, right: 12, minHeight: 38, display: 'inline-flex', alignItems: 'center', justifyContent: 'center', padding: '0 14px', border: '1px solid #66c0f4', borderRadius: 10, background: 'rgba(16,24,34,.86)', color: '#8ecdf1', fontSize: 13, fontWeight: 600, textDecoration: 'none', backdropFilter: 'blur(10px)' }}
      >
        ទិញឥឡូវនេះ
      </a>
      <iframe
        title="KhmerPOS Demo v1.0"
        src="/pos/khmerpos/index.html"
        style={frameStyle}
        allow="clipboard-read; clipboard-write"
      />
    </main>
  );
}
