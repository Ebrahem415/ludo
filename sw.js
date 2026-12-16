'use strict';
// Change RELEASE when the app shell changes. Cache names are isolated per app path.
const RELEASE = '1';
const PREFIX = `ludo-pwa:${self.registration.scope}:`;
const CACHE = PREFIX + RELEASE;
const APP = new URL(self.registration.scope);
const SHELL = ['index.html', 'manifest.webmanifest', 'install.js', 'icon-180.png', 'icon-192.png', 'icon-512.png'];
const assetURLs = new Set(SHELL.map(path => new URL(path, APP).href));
const indexURL = new URL('index.html', APP).href;
self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(SHELL)));
});
self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    for (const key of await caches.keys()) {
      if (key.startsWith(PREFIX) && key !== CACHE) await caches.delete(key);
    }
    await self.clients.claim();
  })());
});
self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin !== APP.origin) return;
  const appNavigation = request.mode === 'navigate' && url.pathname.startsWith(APP.pathname);
  if (appNavigation) {
    event.respondWith((async () => {
      try {
        const fresh = await fetch(request);
        const cache = await caches.open(CACHE);
        cache.put(indexURL, fresh.clone());
        return fresh;
      } catch (e) {
        return (await caches.match(indexURL)) || (await caches.match(request)) || Response.error();
      }
    })());
    return;
  }
  if (assetURLs.has(url.href)) {
    event.respondWith((async () => {
      const cached = await caches.match(url.href);
      const network = fetch(request).then(response => {
        if (response && response.ok) caches.open(CACHE).then(cache => cache.put(url.href, response.clone()));
        return response;
      }).catch(() => cached);
      return cached || network;
    })());
  }
});
