const CACHE_NAME = "bep-nha-minh-pwa-v21";
const PRECACHE = [
  "./", "./index.html", "./css/main.css", "./css/bep2.css",
  "./data/meals-data.js", "./data/foods-data.js", "./js/bep2-matcher.js", "./data/bep2-catalog.js",
  "./js/app.js", "./js/bep2-store.js", "./js/bep2-fridge.js", "./js/bep2-planner.js", "./js/bep2-shopping.js", "./js/bep2-home.js", "./js/bep2-nutrition.js", "./js/bep2-cat-room.js", "./js/bep2-cats.js",
  "./logo.svg", "./icon-192.png", "./icon-512.png", "./manifest.webmanifest", "./cats/cats.json", "./cats/ca-kho.svg"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(PRECACHE)).catch(() => {})
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    )
  );
  self.clients.claim();
});

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  const url = new URL(event.request.url);
  if (url.origin !== self.location.origin || url.pathname.startsWith("/api/")) return;

  const isCodeOrHtml =
    url.pathname.endsWith("/") ||
    url.pathname.endsWith(".html") ||
    url.pathname.endsWith(".js") ||
    url.pathname.endsWith(".css");

  if (isCodeOrHtml) {
    event.respondWith(
      fetch(event.request)
        .then((res) => {
          if (res && res.ok) {
            const clone = res.clone();
            caches.open(CACHE_NAME).then((c) => c.put(event.request, clone));
          }
          return res;
        })
        .catch(() => caches.match(event.request).then((r) => r || (url.pathname.endsWith("/") ? caches.match("./index.html") : undefined)))
    );
    return;
  }

  event.respondWith(
    caches.match(event.request).then((cached) => {
      if (cached) return cached;
      return fetch(event.request).then((res) => {
        if (res && res.ok) {
          const clone = res.clone();
          caches.open(CACHE_NAME).then((c) => c.put(event.request, clone));
        }
        return res;
      });
    })
  );
});
