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
      <iframe
        title="KhmerPOS Demo v1.0"
        src="/pos/khmerpos/index.html"
        style={frameStyle}
        allow="clipboard-read; clipboard-write"
      />
    </main>
  );
}
