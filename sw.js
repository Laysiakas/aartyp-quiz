const CACHE = "aartyp-quiz-v14";
const BASE = new URL("./", self.location.href).pathname;
const ASSETS = [
  BASE,
  BASE + "index.html",
  BASE + "styles.css?v=13",
  BASE + "data.js?v=13",
  BASE + "data-lt.js?v=13",
  BASE + "doctrine.js?v=13",
  BASE + "doctrine-lt.js?v=13",
  BASE + "app.js?v=13",
  BASE + "manifest.webmanifest",
  BASE + "icons/icon.svg",
  BASE + "icons/icon-192.png",
  BASE + "icons/icon-512.png",
  BASE + "icons/icon-maskable-512.png",
  BASE + "icons/apple-touch-icon.png"
];
self.addEventListener("install", e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (url.origin !== location.origin || !url.pathname.startsWith(BASE)) return;
  if (req.mode === "navigate") {
    e.respondWith(fetch(req).then(res => {
      const copy = res.clone();
      caches.open(CACHE).then(c => c.put(BASE + "index.html", copy));
      return res;
    }).catch(() => caches.match(BASE + "index.html")));
    return;
  }
  e.respondWith(caches.match(req).then(hit => {
    const net = fetch(req).then(res => {
      if (res && res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
      return res;
    }).catch(() => hit);
    return hit || net;
  }));
});
