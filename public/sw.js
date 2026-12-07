// Minimal offline support for the installed app. Only caches this device's own responses; no analytics, no third parties.
const VERSION = "olw-v1";
const STATIC = ["/icons/icon-192.png"];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(VERSION).then((c) => c.addAll(STATIC)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== VERSION).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});

const cacheable = (res) => res && res.ok && !res.redirected && res.type === "basic";

self.addEventListener("fetch", (e) => {
  const req = e.request;
  const url = new URL(req.url);
  if (req.method !== "GET" || url.origin !== location.origin || url.pathname.startsWith("/api/unlock")) return;

  const isAsset = url.pathname.startsWith("/_next/static") || url.pathname.startsWith("/icons/") || url.pathname.startsWith("/api/media/");
  if (isAsset) {
    // cache-first: fonts, scripts, photos
    e.respondWith(caches.match(req).then((hit) => hit || fetch(req).then((res) => {
      if (cacheable(res)) { const cp = res.clone(); caches.open(VERSION).then((c) => c.put(req, cp)); }
      return res;
    })));
    return;
  }
  if (req.mode === "navigate") {
    // network-first so changes show up; fall back to the last good copy when offline
    e.respondWith(fetch(req).then((res) => {
      if (cacheable(res)) { const cp = res.clone(); caches.open(VERSION).then((c) => c.put(req, cp)); }
      return res;
    }).catch(() => caches.match(req).then((hit) => hit || caches.match("/"))));
  }
});
