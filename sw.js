/* Offline support. Every file the app needs is cached on first visit,
   then served from the cache so the app opens with no data.
   When you change any file, bump VERSION so returning users get the update. */
const VERSION = "v1";
const CACHE = `provisional-${VERSION}`;
const FILES = [
  "./",
  "index.html",
  "styles.css",
  "manifest.webmanifest",
  "fonts/overpass-latin.woff2",
  "icons/icon-192.png",
  "icons/icon-512.png",
  "icons/apple-touch-icon.png",
];

self.addEventListener("install", (e) => {
  e.waitUntil(
    caches
      .open(CACHE)
      .then((c) => c.addAll(FILES))
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((k) => k.startsWith("provisional-") && k !== CACHE)
            .map((k) => caches.delete(k)),
        ),
      )
      .then(() => self.clients.claim()),
  );
});

self.addEventListener("fetch", (e) => {
  const req = e.request;
  // Only handle this site's own files. Links to other sites go straight to the network.
  if (req.method !== "GET" || new URL(req.url).origin !== location.origin) return;
  e.respondWith(
    caches.match(req, { ignoreSearch: true }).then(
      (hit) =>
        hit ||
        fetch(req).catch(() =>
          req.mode === "navigate" ? caches.match("index.html") : Response.error(),
        ),
    ),
  );
});
