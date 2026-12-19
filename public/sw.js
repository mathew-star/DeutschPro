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

// ── Daily reminder (FCM web push) ──────────────────────────────────────────
// FCM delivers our data-only message as a standard push; the page never loads
// Firebase here. Every push shows a notification (browsers require it).

const DEFAULT_REMINDER = {
  title: "WortSchicht",
  body: "Your daily German is ready: a new word and five quick questions.",
  url: "/today?src=push",
  tag: "daily-reminder",
};

function pushText(value, fallback, max) {
  return typeof value === "string" && value.trim() ? value.trim().slice(0, max) : fallback;
}

/** Only same-origin paths may be opened from a notification. */
function safeReminderPath(value) {
  if (typeof value !== "string" || !value.startsWith("/") || value.startsWith("//")) return DEFAULT_REMINDER.url;
  try {
    const url = new URL(value, self.location.origin);
    return url.origin === self.location.origin ? url.pathname + url.search : DEFAULT_REMINDER.url;
  } catch {
    return DEFAULT_REMINDER.url;
  }
}

function parsePushPayload(json) {
  const data = json && typeof json === "object" ? json.data || json.notification || json : {};
  return {
    title: pushText(data.title, DEFAULT_REMINDER.title, 80),
    body: pushText(data.body, DEFAULT_REMINDER.body, 200),
    url: safeReminderPath(data.url),
    tag: pushText(data.tag, DEFAULT_REMINDER.tag, 40),
  };
}

self.addEventListener("push", (event) => {
  let json = null;
  try {
    json = event.data ? event.data.json() : null;
  } catch {
    json = null;
  }
  const message = parsePushPayload(json);
  event.waitUntil(
    self.registration.showNotification(message.title, {
      body: message.body,
      tag: message.tag,
      icon: "/icons/192",
      badge: "/icons/192",
      data: { url: message.url },
    }),
  );
});

self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  const path = safeReminderPath(event.notification.data && event.notification.data.url);
  const target = new URL(path, self.location.origin).href;
  event.waitUntil((async () => {
    const windows = await self.clients.matchAll({ type: "window", includeUncontrolled: true });
    const open = windows.find((client) => new URL(client.url).origin === self.location.origin);
    if (open) {
      await open.focus();
      try {
        await open.navigate(target);
        return;
      } catch {
        // Uncontrolled windows can't be navigated from here; open a fresh one.
      }
    }
    await self.clients.openWindow(target);
  })());
});
