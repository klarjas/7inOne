import PosTerminal from '../../../../components/pos-terminal';

export const metadata = {
  title: 'Coffee POS Demo | Phsar',
  description: 'Isolated Coffee POS demo with sample data.',
};

export default function PosDemoSlugPage() {
  return <PosTerminal demo demoSlug="coffee-pos-001" />;
}
