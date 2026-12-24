const CACHE_NAME = "sam-pwa-v19-mosque-directory-editor";
const ASSETS = [
  "./",
  "./index.html",
  "./style.css",
  "./app.js",
  "./api-client.js",
  "./manifest.json",
  "./Logo SAM Original.png",
  "./Logo SAM Putih.png",
  "./assets/mosque-community-unsplash.jpg"
];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE_NAME).then((c) => c.addAll(ASSETS)));
  self.skipWaiting();
});

self.addEventListener("activate", (e) => {
  e.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET") return;
  const requestUrl = new URL(e.request.url);
  // Let the browser load Google Fonts and other third-party resources directly.
  if (requestUrl.origin !== self.location.origin) return;
  e.respondWith(
    fetch(e.request).catch(async () => {
      const cached = await caches.match(e.request);
      return cached || new Response("Offline: resource is not cached.", {
        status: 503,
        statusText: "Service Unavailable",
        headers: { "Content-Type": "text/plain; charset=utf-8" }
      });
    })
  );
});
