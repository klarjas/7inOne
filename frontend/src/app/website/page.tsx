import type { Metadata } from 'next';
import ProductLanding from '../../components/product-landing';
import { platformConfig, platformProducts } from '../../lib/platform-config';

export const metadata: Metadata = {
  title: `${platformProducts.website.name} | ${platformConfig.brandName}`,
  description: platformProducts.website.description,
};

export default function WebsitePage() {
  return <ProductLanding productKey="website" />;
}
