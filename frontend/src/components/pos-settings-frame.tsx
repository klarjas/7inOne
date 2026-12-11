'use client';

import { useEffect, useRef, useState } from 'react';
import { getSupabaseBrowserClient } from '../lib/supabase';

export default function PosSettingsFrame() {
  const frame = useRef<HTMLIFrameElement>(null);
  const [token, setToken] = useState<string | null>(null);
  const [loaded, setLoaded] = useState(false);
  const [checking, setChecking] = useState(true);
  const [access, setAccess] = useState<boolean | null>(null);
  const [accessMessage, setAccessMessage] = useState('');

  useEffect(() => {
    const client = getSupabaseBrowserClient();
    let active = true;
    client.auth.getSession().then(({ data }) => {
      if (active) {
        setToken(data.session?.access_token || null);
        setChecking(false);
      }
    });
    const { data: { subscription } } = client.auth.onAuthStateChange((_event, session) => {
      if (active) setToken(session?.access_token || null);
    });
    return () => {
      active = false;
      subscription.unsubscribe();
    };
  }, []);

  useEffect(() => {
    if (!token) { setAccess(null); return; }
    setAccess(null);
    setAccessMessage('');
    let active = true;
    fetch('/api/pos/settings', { headers: { Authorization: 'Bearer ' + token } })
      .then(async response => {
        const body = await response.json().catch(() => ({}));
        if (!response.ok) throw new Error(body.error || 'Could not verify POS settings access.');
        if (active) {
          setAccess(Boolean(body.data?.can_manage_settings));
          setAccessMessage(body.data?.can_manage_settings ? '' : 'Only the shop owner or an authorized manager can manage POS settings.');
        }
      })
      .catch(error => { if (active) { setAccess(false); setAccessMessage(error.message || 'Could not verify POS settings access.'); } });
    return () => { active = false; };
  }, [token]);

  useEffect(() => {
    if (!loaded || !token || access !== true) return;
    frame.current?.contentWindow?.postMessage(
      { type: 'POS_SETTINGS_AUTH', accessToken: token },
      window.location.origin,
    );
  }, [loaded, token, access]);

  if (checking) {
    return <main style={{ minHeight: '100vh', display: 'grid', placeItems: 'center', color: '#64748b', fontSize: 13 }}>កំពុងពិនិត្យការចូលគណនី...</main>;
  }

  if (!token) {
    return (
      <main style={{ minHeight: '100vh', display: 'grid', placeItems: 'center', padding: 24, color: '#475569', textAlign: 'center' }}>
        <div>
          <p style={{ fontSize: 16, fontWeight: 600 }}>សូមចូលគណនីហាងជាមុនសិន</p>
          <p style={{ fontSize: 13 }}>Sign in to your shop account to manage POS settings.</p>
          <a href="/marketplace/" style={{ color: '#287ca8', fontSize: 13 }}>ត្រឡប់ទៅ Marketplace</a>
        </div>
      </main>
    );
  }

  if (access === false) {
    return <main style={{ minHeight: '100vh', display: 'grid', placeItems: 'center', padding: 24, color: '#475569', textAlign: 'center' }}><div><p style={{ fontSize: 15, fontWeight: 600 }}>មិនមានសិទ្ធិគ្រប់គ្រង POS Settings</p><p style={{ fontSize: 13 }}>{accessMessage}</p><a href="/pos/terminal/" style={{ color: '#287ca8', fontSize: 13 }}>ត្រឡប់ទៅ POS Terminal</a></div></main>;
  }

  if (access !== true) return <main style={{ minHeight: '100vh', display: 'grid', placeItems: 'center', color: '#64748b', fontSize: 13 }}>កំពុងផ្ទៀងផ្ទាត់សិទ្ធិ POS Settings...</main>;

  return (
    <main style={{ minHeight: '100vh', background: '#f1f5f9' }}>
      <iframe
        ref={frame}
        title="Phsar POS Settings"
        src="/pos/settings/index.html"
        onLoad={() => setLoaded(true)}
        style={{ display: 'block', width: '100%', height: '100vh', minHeight: 720, border: 0, background: 'transparent' }}
      />
    </main>
  );
}
