/**
 * Platform-wide identity and product routes.
 * Keep routes relative to the current origin so the domain can change without code edits.
 * NEXT_PUBLIC_PLATFORM_BRAND can override the display brand at build time.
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
    // The /pos landing page was removed; the POS entry point is its demo list.
    path: '/pos/demo/',
    terminalPath: '/pos/terminal/',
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
