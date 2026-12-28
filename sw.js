// AOG Feldeditor – Service Worker: macht den Editor installierbar und startet ihn auch ohne Internet.
// Immer zuerst aus dem Netz (Updates kommen sofort), nur ohne Verbindung aus dem Zwischenspeicher.
// Kartenbilder werden nicht gespeichert (zu groß) – offline bleibt die Karte grau, Bearbeiten geht trotzdem.
const CACHE = 'aogfe-1';
const LEAFLET = 'https://cdnjs.cloudflare.com/ajax/libs/leaflet/';

self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));

self.addEventListener('fetch', e => {
  const req = e.request, url = new URL(req.url);
  if (req.method !== 'GET') return;
  const own = url.origin === self.location.origin;
  if (!own && !req.url.startsWith(LEAFLET)) return;           // Kartenbilder usw.: normal laden
  e.respondWith((async () => {
    const cache = await caches.open(CACHE);
    try {
      const res = await fetch(req);
      if (res.ok || res.type === 'opaque') {                  // Leaflet kommt ohne CORS (opaque) – trotzdem merken
        // ältere Fassungen derselben Datei (anderer ?v=…) wegräumen
        if (own && url.search) for (const k of await cache.keys()) {
          const u = new URL(k.url);
          if (u.pathname === url.pathname && u.search !== url.search) cache.delete(k);
        }
        cache.put(req, res.clone());
      }
      return res;
    } catch (err) {
      const hit = await cache.match(req, req.mode === 'navigate' ? { ignoreSearch: true } : undefined);
      if (hit) return hit;
      throw err;
    }
  })());
});
