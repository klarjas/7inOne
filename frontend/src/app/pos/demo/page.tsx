import type { Metadata } from 'next';
import ProductLanding from '../../../components/product-landing';
import { platformConfig, platformProducts } from '../../../lib/platform-config';

export const metadata: Metadata = {
  title: `${platformProducts.pos.name} Demo | ${platformConfig.brandName}`,
  description: 'Isolated POS demo route. Interactive demo is not enabled yet.',
};

export default function PosDemoPage() {
  return <ProductLanding productKey="pos" demo />;
}
