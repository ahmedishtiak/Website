/* Taival service worker: offline support.
   App files: network first (always fresh when online), cache fallback when offline.
   Pictures, recorded audio and fonts: cache first, in a media cache that survives app updates.
   Bump VERSION with every published change: open pages reload themselves only when it changes. */
const VERSION = "taival-202612312330";
const MEDIA = "taival-media-v1";
const CORE = [
  "./", "index.html", "manifest.webmanifest", "css/app.css",
  "data/core.js", "data/advanced.js", "data/grammar-adv2.js", "data/vocab-adv.js", "data/readers-adv.js",
  "data/phrases-adv.js", "data/phrases-adv2.js", "data/idioms-adv.js", "data/dialogues-adv.js", "data/inflwords.js", "data/vocab-common.js", "data/compare.js", "data/finland.js", "data/pics.js",
  "audio/index.js", "js/inflect.js", "js/core.js", "js/audio.js", "js/examples.js", "js/curriculum.js", "js/srs.js", "js/views.js", "js/practice.js", "js/games.js", "js/blocks.js", "js/compare.js", "js/finland.js", "js/app.js", "js/pwa.js", "js/sky.js",
  "img/icons/icon-192.png", "img/icons/icon-512.png", "img/icons/maskable-512.png", "img/icons/apple-touch-180.png"
];
const FONT_HOSTS = ["fonts.googleapis.com", "fonts.gstatic.com"];

self.addEventListener("install", e => {
  self.skipWaiting(); // a new version takes over at once; no waiting for every window to close
  e.waitUntil(caches.open(VERSION).then(c => c.addAll(CORE)));
});
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== VERSION && k !== MEDIA).map(k => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("message", e => { if (e.data === "skipWaiting") self.skipWaiting(); });

async function networkFirst(req) {
  const cache = await caches.open(VERSION);
  try {
    const res = await fetch(req, { cache: "no-cache" }); // always check the server, never an old browser copy
    if (res.ok) cache.put(req, res.clone());
    return res;
  } catch (err) {
    const hit = await cache.match(req, { ignoreSearch: true }) || (req.mode === "navigate" && await cache.match("index.html"));
    if (hit) return hit;
    throw err;
  }
}
async function cacheFirst(req) {
  const cache = await caches.open(MEDIA);
  const hit = await cache.match(req.url);
  if (hit) return hit;
  // fetch the whole file (media elements may ask for a byte range) so the cached copy is complete
  const res = await fetch(req.url, { mode: req.mode === "no-cors" ? "no-cors" : "cors", credentials: "same-origin" }).catch(() => fetch(req));
  if (res.ok || res.type === "opaque") cache.put(req.url, res.clone());
  return res;
}
self.addEventListener("fetch", e => {
  const req = e.request; if (req.method !== "GET") return;
  const url = new URL(req.url);
  if (FONT_HOSTS.includes(url.hostname)) { e.respondWith(cacheFirst(req)); return; }
  if (url.origin !== location.origin) return;
  if (/\/(img|audio)\/.+\.(png|webp|jpg|svg|mp3|ogg|webm)$/.test(url.pathname)) { e.respondWith(cacheFirst(req)); return; }
  e.respondWith(networkFirst(req));
});
