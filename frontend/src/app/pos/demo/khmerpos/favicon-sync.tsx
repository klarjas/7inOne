'use client';

import { useEffect } from 'react';

const DEFAULT_FAVICON = '/marketplace/icons/phsar-512.svg';

export default function SiteFaviconSync() {
  useEffect(() => {
    const syncFavicon = () => {
      let favicon = '';
      try {
        const brand = JSON.parse(localStorage.getItem('7inone:brand') || 'null');
        favicon = typeof brand?.favicon === 'string' ? brand.favicon.trim() : '';
      } catch {
        favicon = '';
      }

      let link = document.querySelector<HTMLLinkElement>('link[rel~="icon"]');
      if (!link) {
        link = document.createElement('link');
        link.rel = 'icon';
        document.head.appendChild(link);
      }

      if (favicon) {
        link.removeAttribute('type');
        link.href = favicon;
      } else {
        link.type = 'image/svg+xml';
        link.href = DEFAULT_FAVICON;
      }
    };

    syncFavicon();
    window.addEventListener('storage', syncFavicon);
    return () => window.removeEventListener('storage', syncFavicon);
  }, []);

  return null;
}
