/**
 * Service worker: stale-while-revalidate for everything this app owns.
 *
 * Why not a precache manifest? Vite hashes filenames on every build, so a
 * hand-written list would rot immediately. Instead we cache what is actually
 * requested and serve it from cache on the next visit. After one online visit
 * the whole app works offline; after each deploy the new files replace the old
 * ones in the background.
 *
 * Bump CACHE_VERSION when you want to force every old entry out.
 */

const CACHE_VERSION = 'v1';
const CACHE_NAME = `svenska-tillsammans-${CACHE_VERSION}`;

// The shell that must be there for a cold offline start.
const PRECACHE = ['./', './index.html', './manifest.webmanifest'];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(CACHE_NAME)
      // `reload` avoids seeding the cache from the HTTP cache's stale copy.
      .then((cache) => cache.addAll(PRECACHE.map((url) => new Request(url, { cache: 'reload' }))))
      .catch(() => {
        /* a failed precache must not block activation */
      })
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))),
      )
      .then(() => self.clients.claim()),
  );
});

/**
 * The page tells us which assets it actually loaded.
 *
 * Vite hashes filenames, so a hard-coded precache list would rot on every
 * build. And on a very first visit the JS and CSS are fetched *before* this
 * worker takes control, so the fetch handler never sees them - meaning a
 * learner who opens the app once and then loses connectivity would get a blank
 * page. The page posts its resource list here as soon as we are active.
 */
self.addEventListener('message', (event) => {
  const data = event.data;
  if (!data || data.type !== 'CACHE_URLS' || !Array.isArray(data.urls)) return;

  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) =>
      Promise.all(
        data.urls.map((url) =>
          cache
            .match(url)
            // Never re-download something already cached, and never let one
            // failed asset reject the whole batch.
            .then((hit) => (hit ? null : cache.add(url).catch(() => null))),
        ),
      ),
    ),
  );
});

self.addEventListener('fetch', (event) => {
  const request = event.request;
  if (request.method !== 'GET') return;

  const url = new URL(request.url);
  // Fonts are bundled with the app, so everything worth caching is
  // same-origin. Anything else goes straight to the network.
  if (url.origin !== self.location.origin) return;

  // Navigations: network first, so a fresh deploy is picked up immediately,
  // falling back to the cached shell when offline.
  if (request.mode === 'navigate') {
    event.respondWith(
      fetch(request)
        .then((response) => {
          const copy = response.clone();
          caches.open(CACHE_NAME).then((cache) => cache.put('./index.html', copy));
          return response;
        })
        .catch(() =>
          caches
            .match('./index.html')
            .then((cached) => cached ?? new Response('Offline', { status: 503 })),
        ),
    );
    return;
  }

  // Everything else: serve from cache immediately, refresh in the background.
  event.respondWith(
    caches.match(request).then((cached) => {
      const network = fetch(request)
        .then((response) => {
          if (response && response.status === 200) {
            const copy = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(request, copy));
          }
          return response;
        })
        .catch(() => cached);
      return cached ?? network;
    }),
  );
});
