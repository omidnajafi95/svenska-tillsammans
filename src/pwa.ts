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
    navigator.serviceWorker.register(url, { scope: import.meta.env.BASE_URL }).catch(() => {
      /* offline support is optional - never surface this to the learner */
    });
  });
}
