import type { Metadata } from 'next';
import ProductLanding from '../../components/product-landing';
import { platformConfig, platformProducts } from '../../lib/platform-config';

export const metadata: Metadata = {
  title: `${platformProducts.pos.name} | ${platformConfig.brandName}`,
  description: platformProducts.pos.description,
};

export default function PosPage() {
  return <ProductLanding productKey="pos" />;
}
