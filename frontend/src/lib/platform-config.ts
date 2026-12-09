/**
 * Platform-wide identity and product routes.
 * Change the brand in one place; never hardcode the current brand/domain in product pages.
 * NEXT_PUBLIC_PLATFORM_BRAND can override the default at build time.
 */
export const platformConfig = Object.freeze({
  brandName: process.env.NEXT_PUBLIC_PLATFORM_BRAND?.trim() || 'Phsar',
  tagline: process.env.NEXT_PUBLIC_PLATFORM_TAGLINE?.trim() || 'One platform. Multiple business tools.',
  marketplacePath: '/marketplace/',
});

export const platformProducts = Object.freeze({
  pos: {
    key: 'pos',
    name: 'POS System',
    path: '/pos/',
    demoPath: '/pos/demo/',
    description: 'Point of sale and shop operations.',
  },
  website: {
    key: 'website',
    name: 'Website Builder',
    path: '/website/',
    demoPath: '/website/demo/',
    description: 'Create a website for your business.',
  },
});

export type PlatformProductKey = keyof typeof platformProducts;
