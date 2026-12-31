/* Ledger PWA registration — isolated from application startup. */
(() => {
  if (!('serviceWorker' in navigator)) {
    console.error('[Ledger PWA] This browser does not support service workers.');
    return;
  }

  const registerLedgerWorker = async () => {
    try {
      const scriptURL = new URL('./sw.js', document.baseURI);
      const scopeURL = new URL('./', document.baseURI);
      const registration = await navigator.serviceWorker.register(scriptURL.href, {
        scope: scopeURL.pathname,
        updateViaCache: 'none'
      });
      console.info('[Ledger PWA] Service worker registration accepted:', registration.scope);

      registration.addEventListener('updatefound', () => {
        const worker = registration.installing;
        if (!worker) return;
        worker.addEventListener('statechange', () => {
          console.info('[Ledger PWA] Worker state:', worker.state);
          if (worker.state === 'redundant') {
            console.error('[Ledger PWA] Worker became redundant; inspect the sw.js response and browser console.');
          }
        });
      });

      await navigator.serviceWorker.ready;
      console.info('[Ledger PWA] Service worker is activated and ready.');
    } catch (error) {
      console.error('[Ledger PWA] Service worker registration failed:', error);
    }
  };

  if (document.readyState === 'complete') registerLedgerWorker();
  else window.addEventListener('load', registerLedgerWorker, { once: true });
})();
