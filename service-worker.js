const CACHE_NAME = "open-play-shell-v42";
const APP_SHELL = [
  "./",
  "./index.html",
  "./legal.html",
  "./styles.css",
  "./culture-experience.css",
  "./open-play-blue-theme.css",
  "./culture-experience.js",
  "./public/music/mixkit-forest-mist-whispers-148.mp3",
  "./public/music/mixkit-latin-lovers-39.mp3",
  "./public/music/mixkit-smooth-like-jazz-24.mp3",
  "./public/music/mixkit-spanish-heart-974.mp3",
  "./app.js",
  "./i18n.js",
  "./discover.js",
  "./international-culture.js",
  "./design.js",
  "./personaje-leo-matiz.html",
  "./leo-matiz-language.js",
  "./community.js",
  "./lecturas.html",
  "./lecturas.js",
  "./editorial-content.js",
  "./editorial.css",
  "./manifest.json",
  "./icons/open-play.svg",
  "./images/rolando-camelo.jpg"
];

self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(APP_SHELL))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener("activate", event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(key => key.startsWith("open-play-shell-") && key !== CACHE_NAME).map(key => caches.delete(key))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener("fetch", event => {
  const request = event.request;
  const url = new URL(request.url);
  if (request.method !== "GET" || url.origin !== self.location.origin) return;

  // Approved community comments must always be fetched fresh after moderation.
  if (url.pathname.endsWith("/community-approved.json")) {
    event.respondWith(fetch(request, { cache: "no-store" }));
    return;
  }

  if (request.mode === "navigate") {
    event.respondWith(
      fetch(request).then(response => {
        const copy = response.clone();
        caches.open(CACHE_NAME).then(cache => cache.put("./index.html", copy));
        return response;
      }).catch(() => caches.match(request).then(cached => cached || caches.match("./index.html")))
    );
    return;
  }

  event.respondWith(
    caches.match(request).then(cached => {
      if (cached) return cached;
      return fetch(request).then(response => {
        if (response.ok) {
          const copy = response.clone();
          caches.open(CACHE_NAME).then(cache => cache.put(request, copy));
        }
        return response;
      });
    })
  );
});