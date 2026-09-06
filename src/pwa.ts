/**
 * Service worker registration.
 *
 * Deliberately quiet: if anything fails (unsupported browser, file:// URL,
 * insecure origin) the app carries on working online. Offline support is a
 * bonus, never a requirement.
 *
 * Skipped entirely during `npm run dev` so an old cached bundle can never
 * shadow a file you just edited.
 */
export function registerServiceWorker(): void {
  if (import.meta.env.DEV) return;
  if (typeof navigator === 'undefined' || !('serviceWorker' in navigator)) return;

  window.addEventListener('load', () => {
    // `import.meta.env.BASE_URL` keeps this correct on a GitHub Pages sub-path.
    const url = `${import.meta.env.BASE_URL}sw.js`;
    navigator.serviceWorker
      .register(url, { scope: import.meta.env.BASE_URL })
      .then(() => navigator.serviceWorker.ready)
      .then((registration) => primeOfflineCache(registration))
      .catch(() => {
        /* offline support is optional - never surface this to the learner */
      });
  });
}

/**
 * Hand the worker the list of files this page actually loaded.
 *
 * On a first visit the bundle and fonts are fetched before the worker takes
 * control, so its fetch handler never sees them. Without this step the cache
 * would hold the HTML shell but not the JavaScript that renders it - and a
 * learner who opens the app once and then loses connectivity would be left
 * with a blank screen. That is precisely the case this app has to survive.
 */
function primeOfflineCache(registration: ServiceWorkerRegistration): void {
  const worker = registration.active;
  if (!worker) return;

  const fromDom = [
    ...Array.from(document.querySelectorAll<HTMLScriptElement>('script[src]')).map((el) => el.src),
    ...Array.from(
      document.querySelectorAll<HTMLLinkElement>('link[rel="stylesheet"], link[rel="manifest"]'),
    ).map((el) => el.href),
  ];

  // Fonts are loaded lazily by the CSS, so they only show up here.
  const fromTiming = performance
    .getEntriesByType('resource')
    .map((entry) => entry.name)
    .filter((name) => /\.(woff2?|css|js|png|json|webmanifest)(\?|$)/i.test(name));

  const urls = Array.from(new Set([...fromDom, ...fromTiming])).filter((u) =>
    u.startsWith(window.location.origin),
  );

  if (urls.length > 0) worker.postMessage({ type: 'CACHE_URLS', urls });
}
