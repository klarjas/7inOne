'use client';

import { useEffect } from 'react';

const DEFAULT_FAVICON = 'data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' rx='14' fill='%232B74B8'/%3E%3Ctext x='32' y='47' font-family='Arial,sans-serif' font-size='44' font-weight='700' text-anchor='middle' fill='%23fff'%3E7%3C/text%3E%3C/svg%3E';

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
