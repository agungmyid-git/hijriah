// Service worker: simpan file aplikasi agar bisa dipakai offline.
const VERSION = "v7";
const CACHE = "hijriah-" + VERSION;
const ASSETS = ["/", "/index.html", "/style.css", "/sky.webp", "/simulasi-3d", "/orbit-earth_atmos_2048.jpg", "/orbit-moon_1024.jpg", "/orbit-earth_clouds_1024.png", "/astro.js", "/table.js", "/data.js", "/hijri.js", "/app.js", "/manifest.webmanifest",
  "/icons/favicon.svg", "/icons/icon-192.png", "/icons/icon-512.png", "/icons/maskable-512.png", "/icons/apple-touch-icon.png", "/fonts/jakarta.woff2", "/favicon.ico"];

self.addEventListener("install", (e) => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(ASSETS)).then(() => self.skipWaiting()));
});
self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
// Jaringan dulu (agar selalu versi terbaru), cache bila offline.
self.addEventListener("fetch", (e) => {
  const req = e.request;
  if (req.method !== "GET" || new URL(req.url).origin !== location.origin) return;
  e.respondWith(
    fetch(req).then(res => {
      if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
      return res;
    }).catch(() => caches.match(req, { ignoreSearch: true }).then(r => r || caches.match("/index.html")))
  );
});
