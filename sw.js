// Keeps a copy of the manual on the device, so the installed app opens without internet.
// It asks the web for a fresh file first and uses the saved copy when offline.
const BOX = 'civic-eg-13';
self.addEventListener('install', e => e.waitUntil((async () => { const c = await caches.open(BOX), html = await (await fetch('./', { cache: 'no-store' })).text(), files = [...html.matchAll(/(?:src|href)="([^":]+\.(?:js|css))"/g)].map(m => m[1]); await c.addAll(['./', 'manifest.webmanifest', ...files]); self.skipWaiting(); })()));
self.addEventListener('activate', e => e.waitUntil((async () => { for (const k of await caches.keys()) if (k !== BOX) await caches.delete(k); await self.clients.claim(); })()));
self.addEventListener('fetch', e => { const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin) return; e.respondWith((async () => { const c = await caches.open(BOX); try { const r = await fetch(e.request); if (r.ok) c.put(e.request, r.clone()); return r; } catch { return (await c.match(e.request, { ignoreSearch: true })) || Response.error(); } })()); });
