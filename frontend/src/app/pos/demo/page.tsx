import { redirect } from 'next/navigation';

export const metadata = {
  title: 'Coffee POS-001 | Phsar',
  description: 'Redirect to the canonical legacy POS demo.',
};

export default function PosDemoPage() {
  redirect('/pos/demo/coffee-pos-001/');
}
