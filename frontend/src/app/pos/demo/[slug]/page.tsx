import PosTerminal from '../../../../components/pos-terminal';

export const metadata = {
  title: 'Coffee POS Demo | Phsar',
  description: 'Isolated Coffee POS demo with sample data.',
  icons: {
    icon: '/marketplace/icons/phsar-512.svg',
    shortcut: '/marketplace/icons/phsar-512.svg',
    apple: '/marketplace/icons/phsar-512.svg',
  },
};

export default function PosDemoSlugPage() {
  return <PosTerminal demo demoSlug="coffee-pos-001" />;
}
