/* SwiftTech Tz service worker: makes the site installable and usable offline.
 * - Pages: network first, fall back to the last copy, then to /offline.html.
 * - Built files (/assets/*): cache first (their names change on every release).
 * - Photos, icons, fonts: show the cached copy and refresh it in the background.
 * - Never touches other sites (Supabase, YouTube) or non-GET requests.
 */
const VERSION = "v1";
const PAGES = `swift-pages-${VERSION}`;
const STATIC = `swift-static-${VERSION}`;
const MEDIA = `swift-media-${VERSION}`;
const PRECACHE = ["/offline.html", "/icons/icon-192.png", "/favicon.png", "/manifest.webmanifest"];

self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(STATIC).then((c) => c.addAll(PRECACHE)).then(() => self.skipWaiting()));
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((k) => k.startsWith("swift-") && ![PAGES, STATIC, MEDIA].includes(k))
            .map((k) => caches.delete(k)),
        ),
      )
      .then(() => self.clients.claim()),
  );
});

async function trim(cacheName, max) {
  const cache = await caches.open(cacheName);
  const keys = await cache.keys();
  for (let i = 0; i < keys.length - max; i++) await cache.delete(keys[i]);
}

self.addEventListener("fetch", (event) => {
  const req = event.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  const sameOrigin = url.origin === self.location.origin;
  const isFont = url.hostname === "fonts.gstatic.com" || url.hostname === "fonts.googleapis.com";
  if (!sameOrigin && !isFont) return;
  // Server functions and APIs must always be live.
  if (sameOrigin && (url.pathname.startsWith("/_server") || url.pathname.startsWith("/api/"))) return;

  if (req.mode === "navigate") {
    event.respondWith(
      fetch(req)
        .then((res) => {
          if (res.ok) {
            const copy = res.clone();
            caches.open(PAGES).then((c) => c.put(req, copy)).then(() => trim(PAGES, 40));
          }
          return res;
        })
        .catch(async () => (await caches.match(req)) || caches.match("/offline.html")),
    );
    return;
  }

  if (sameOrigin && url.pathname.startsWith("/assets/")) {
    event.respondWith(
      caches.match(req).then(
        (hit) =>
          hit ||
          fetch(req).then((res) => {
            if (res.ok) {
              const copy = res.clone();
              caches.open(STATIC).then((c) => c.put(req, copy));
            }
            return res;
          }),
      ),
    );
    return;
  }

  const media =
    isFont ||
    /\.(png|jpe?g|webp|gif|svg|ico|woff2?)$/i.test(url.pathname) ||
    url.pathname.startsWith("/__l5e/");
  if (media) {
    event.respondWith(
      caches.open(MEDIA).then(async (cache) => {
        const hit = await cache.match(req);
        const refresh = fetch(req)
          .then((res) => {
            if (res.ok || res.type === "opaque") {
              cache.put(req, res.clone()).then(() => trim(MEDIA, 150));
            }
            return res;
          })
          .catch(() => hit);
        return hit || refresh;
      }),
    );
  }
});

self.addEventListener("message", (event) => {
  if (event.data === "skip-waiting") self.skipWaiting();
});

// Daily study reminders.
self.addEventListener("push", (event) => {
  let data = {};
  try {
    data = event.data?.json() ?? {};
  } catch {
    // keep the defaults
  }
  event.waitUntil(
    self.registration.showNotification(data.title || "SwiftTech Tz", {
      body: data.body || "Your lesson is waiting.",
      icon: "/icons/icon-192.png",
      tag: "daily-reminder",
      data: { url: data.url || "/academy" },
    }),
  );
});

self.addEventListener("notificationclick", (event) => {
  event.notification.close();
  const url = new URL(event.notification.data?.url || "/academy", self.location.origin).href;
  event.waitUntil(self.clients.openWindow(url));
});
