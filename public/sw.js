/**
 * A self-destructing service worker.
 *
 * The Ferheng dictionary used to be served from the root of this origin as a PWA,
 * and registered its own service worker at this exact path. That worker caches the
 * dictionary's app shell and answers navigations to "/" from the cache, so without
 * this file every visitor who ever opened the dictionary would keep seeing it here
 * instead of this site — indefinitely, and invisibly to us.
 *
 * Browsers re-fetch the worker at its registered path on navigation. They find this
 * one, install it, and it removes itself and the caches it inherited, then reloads
 * any open tab so the visitor lands on the real page in the same visit.
 *
 * Keep this file until the old worker is gone from the wild (a year is safe); it
 * costs nothing and removing it early brings the stale cache back for anyone who
 * has not returned since.
 */
self.addEventListener("install", () => self.skipWaiting());

self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      await self.registration.unregister();
      const names = await caches.keys();
      await Promise.all(names.map((name) => caches.delete(name)));
      const clients = await self.clients.matchAll({ type: "window" });
      for (const client of clients) client.navigate(client.url);
    })(),
  );
});
