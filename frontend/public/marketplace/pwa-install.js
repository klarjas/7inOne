(function () {
  'use strict';
  const button = document.getElementById('pwaInstallBtn');
  if (!button) return;

  let installPrompt = null;
  const isAndroidChrome = () => {
    const ua = window.navigator.userAgent || '';
    return /Android/i.test(ua) &&
      /Chrome\/[\d.]+/i.test(ua) &&
      !/(EdgA|EdgiOS|OPR|SamsungBrowser|UCBrowser|YaBrowser|DuckDuckGo)/i.test(ua);
  };
  const isPhoneViewport = () =>
    window.matchMedia && window.matchMedia('(max-width: 700px)').matches;
  const isInstalled = () =>
    (window.matchMedia && window.matchMedia('(display-mode: standalone)').matches) ||
    window.navigator.standalone === true;
  const translate = (key) => {
    try { return window.SiteI18n ? window.SiteI18n.t(key) : key; }
    catch (_) { return key; }
  };
  const canOfferInstall = () => isAndroidChrome() && isPhoneViewport() && !isInstalled();
  const syncButton = () => {
    button.hidden = !canOfferInstall();
  };

  syncButton();
  window.addEventListener('resize', syncButton);
  window.addEventListener('orientationchange', syncButton);

  window.addEventListener('beforeinstallprompt', (event) => {
    if (!canOfferInstall()) return;
    event.preventDefault();
    installPrompt = event;
    syncButton();
  });
  window.addEventListener('appinstalled', () => {
    installPrompt = null;
    syncButton();
  });

  button.addEventListener('click', async () => {
    if (!canOfferInstall()) { syncButton(); return; }
    if (installPrompt) {
      const promptEvent = installPrompt;
      installPrompt = null;
      await promptEvent.prompt();
      const choice = await promptEvent.userChoice;
      if (choice && choice.outcome === 'accepted') syncButton();
      return;
    }
    window.alert(translate('សូមបើកម៉ឺនុយ Browser (⋮) ហើយជ្រើស Install app ឬ Add to Home Screen។'));
  });
})();