'use client';

import { useEffect } from 'react';

const DEMO_BASE_PATH = '/pos/demo/';

function makeSlug(value: string) {
  return value
    .normalize('NFKD')
    .replace(/[\u0300-\u036f]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '') || 'pos-demo';
}

export default function SiteFaviconSync() {
  useEffect(() => {
    let active = true;

    const syncBranding = async () => {
      // Favicon is declared statically in the page metadata and legacy HTML.
      // Do not replace it with a delayed API request after hydration.

      try {
        const response = await fetch('/api/site/pos-demo-card', { cache: 'no-store' });
        if (!response.ok) return;
        const result = await response.json();
        const title = String(result?.data?.title || '').trim();
        if (!active || !title) return;

        document.title = title + ' | Phsar';
        const iframe = document.querySelector('iframe');
        iframe?.setAttribute('title', title);

        const currentPath = window.location.pathname.replace(/\/+$/, '');
        if (currentPath.startsWith(DEMO_BASE_PATH)) {
          const nextPath = DEMO_BASE_PATH + makeSlug(title);
          if (currentPath !== nextPath) {
            window.history.replaceState(window.history.state, '', nextPath + window.location.search + window.location.hash);
          }
        }
      } catch (error) {
        console.warn('Could not sync POS demo branding:', error);
      }
    };

    void syncBranding();
    const onFocus = () => { void syncBranding(); };
    const onVisibilityChange = () => { if (document.visibilityState === 'visible') void syncBranding(); };
    window.addEventListener('focus', onFocus);
    document.addEventListener('visibilitychange', onVisibilityChange);

    return () => {
      active = false;
      window.removeEventListener('focus', onFocus);
      document.removeEventListener('visibilitychange', onVisibilityChange);
    };
  }, []);

  return null;
}
