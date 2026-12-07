const CACHE_NAME = "wortschicht-pages-v1";
const STATIC_CACHE = "wortschicht-static-v1";
const OFFLINE_URL = "/offline.html";
const MAX_PAGES = 30;
const MAX_STATIC_ASSETS = 120;

self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(CACHE_NAME).then((cache) => cache.add(OFFLINE_URL)));
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then(async (keys) => {
      await Promise.all(keys.filter((key) => key.startsWith("wortschicht-") && key !== CACHE_NAME && key !== STATIC_CACHE).map((key) => caches.delete(key)));
      await self.clients.claim();
    }),
  );
});

function canCachePage(url) {
  if (url.origin !== self.location.origin || url.search) return false;
  if (url.pathname === "/") return true;
  if (/^\/(?:test\/session|test\/result|blog\/write|blog\/my-posts)(?:\/|$)/.test(url.pathname)) return false;
  return /^\/(?:test|vocabulary|blog)(?:\/|$)/.test(url.pathname);
}

function isStaticAsset(url) {
  return url.origin === self.location.origin && url.pathname.startsWith("/_next/static/");
}

async function trimPages(cache) {
  const keys = (await cache.keys()).filter((request) => new URL(request.url).pathname !== OFFLINE_URL);
  if (keys.length <= MAX_PAGES) return;
  await cache.delete(keys[0]);
}

async function trimStaticAssets(cache) {
  const keys = await cache.keys();
  if (keys.length <= MAX_STATIC_ASSETS) return;
  await cache.delete(keys[0]);
}

self.addEventListener("fetch", (event) => {
  if (event.request.method !== "GET") return;
  const url = new URL(event.request.url);

  if (isStaticAsset(url)) {
    event.respondWith((async () => {
      const cache = await caches.open(STATIC_CACHE);
      const cached = await cache.match(event.request);
      if (cached) return cached;
      const response = await fetch(event.request);
      if (response.ok) {
        try {
          await cache.put(event.request, response.clone());
          await trimStaticAssets(cache);
        } catch {
          // Storage quotas must not interrupt an online request.
        }
      }
      return response;
    })());
    return;
  }

  if (event.request.mode !== "navigate") return;

  event.respondWith((async () => {
    const cache = await caches.open(CACHE_NAME);

    try {
      const response = await fetch(event.request);
      const cacheControl = response.headers.get("Cache-Control") ?? "";
      if (canCachePage(url) && response.ok && !/private|no-store/i.test(cacheControl)) {
        try {
          await cache.put(event.request, response.clone());
          await trimPages(cache);
        } catch {
          // Storage quotas must not replace a successful response with offline UI.
        }
      }
      return response;
    } catch {
      return (canCachePage(url) && await cache.match(event.request))
        || await cache.match(OFFLINE_URL)
        || Response.error();
    }
  })());
});
