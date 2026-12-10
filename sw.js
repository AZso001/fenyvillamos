
const CACHE_NAME = "fenyvillamos-v2.0";

const FILES = [
  "./",
  "./index.html",
  "./data.js",
  "./manifest.json",
  "./icon-192.png",
  "./icon-512.png"
];

self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(FILES))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(
        keys
          .filter(key =>
            key.startsWith("fenyvillamos") &&
            key !== CACHE_NAME
          )
          .map(key => caches.delete(key))
      ))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", event => {
  if (event.request.method !== "GET") return;

  if (new URL(event.request.url).origin
      !== self.location.origin) return;

  event.respondWith(
    fetch(event.request)
      .then(response => {
        if (response.ok) {
          const copy = response.clone();

          event.waitUntil(
            caches.open(CACHE_NAME)
              .then(cache =>
                cache.put(event.request, copy)
              )
          );
        }

        return response;
      })
      .catch(async () => {
        const cache = await caches.open(CACHE_NAME);

        const cached = await cache.match(
          event.request,
          {ignoreSearch: true}
        );

        if (cached) return cached;

        if (event.request.mode === "navigate") {
          const page = await cache.match("./index.html");
          if (page) return page;
        }

        return new Response("Offline – nincs elérhető adat.", {
          status: 503,
          headers: {
            "Content-Type": "text/plain; charset=utf-8"
          }
        });
      })
  );
});
