/* Warehouse Monitor - service worker: shell cepat & bisa dipasang. Data (Supabase/Jubelio) tidak pernah di-cache. */
const V = "wm-v1";
const SHELL = ["./", "manifest.webmanifest", "icon-192.png"];
self.addEventListener("install", (e) => { e.waitUntil(caches.open(V).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting())); });
self.addEventListener("activate", (e) => { e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== V).map((k) => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener("fetch", (e) => {
  const r = e.request; if (r.method !== "GET") return;
  const u = new URL(r.url);
  if (u.origin !== location.origin) return; // supabase, cdn: langsung ke jaringan
  e.respondWith(fetch(r).then((res) => { if (res.ok) { const c = res.clone(); caches.open(V).then((x) => x.put(r.mode === "navigate" ? "./" : r, c)); } return res; })
    .catch(() => caches.match(r.mode === "navigate" ? "./" : r)));
});
