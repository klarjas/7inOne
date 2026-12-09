import type { Metadata } from 'next';
import ProductLanding from '../../../components/product-landing';
import { platformConfig, platformProducts } from '../../../lib/platform-config';

export const metadata: Metadata = {
  title: `${platformProducts.website.name} Demo | ${platformConfig.brandName}`,
  description: 'Isolated website builder demo route. Interactive demo is not enabled yet.',
};

export default function WebsiteDemoPage() {
  return <ProductLanding productKey="website" demo />;
}
