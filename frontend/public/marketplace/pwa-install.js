(function () {
  'use strict';
  const button = document.getElementById('pwaInstallBtn');
  if (!button) return;
  let installPrompt = null;
  const isInstalled = () =>
    (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) ||
    window.navigator.standalone === true;
  const translate = (key) => {
    try { return window.SiteI18n ? window.SiteI18n.t(key) : key; }
    catch (_) { return key; }
  };
  if (isInstalled()) { button.hidden = true; return; }
  button.hidden = false;
  window.addEventListener('beforeinstallprompt', (event) => {
    event.preventDefault();
    installPrompt = event;
    button.hidden = false;
  });
  window.addEventListener('appinstalled', () => {
    installPrompt = null;
    button.hidden = true;
  });
  button.addEventListener('click', async () => {
    if (isInstalled()) { button.hidden = true; return; }
    if (installPrompt) {
      const promptEvent = installPrompt;
      installPrompt = null;
      await promptEvent.prompt();
      const choice = await promptEvent.userChoice;
      if (choice && choice.outcome === 'accepted') button.hidden = true;
      return;
    }
    const isIOS = /iphone|ipad|ipod/i.test(window.navigator.userAgent) ||
      (window.navigator.platform === 'MacIntel' && window.navigator.maxTouchPoints > 1);
    const message = isIOS
      ? 'សូមចុច Share រួចជ្រើស Add to Home Screen ដើម្បីដំឡើងកម្មវិធី។'
      : 'សូមបើកម៉ឺនុយ Browser (⋮) ហើយជ្រើស Install app ឬ Add to Home Screen។';
    window.alert(translate(message));
  });
})();
