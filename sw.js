// Bei Änderungen am Offline-Paket die Version erhöhen.
const prefix = 'stack-' + self.registration.scope + '-'
const version = prefix + 'v11'
const files = ['index.html', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png', 'apple-touch-icon.png', 'maskable-512.png', 'favicon.png']
const urls = new Set(files.map(file => new URL(file, self.registration.scope).href))

self.addEventListener('install', event => {
  event.waitUntil(caches.open(version).then(cache => cache.addAll(
    Array.from(urls, url => new Request(url, {cache: 'reload'}))
  )))
})

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    for (const key of await caches.keys()) {
      if (key.startsWith(prefix) && key !== version) await caches.delete(key)
    }
    await self.clients.claim()
  })())
})

self.addEventListener('fetch', event => {
  const request = event.request
  const url = new URL(request.url)
  url.search = ''
  if (request.method !== 'GET' || !urls.has(url.href)) return

  // Online die aktuelle Version laden, bei Netzausfall die letzte erfolgreiche.
  const response = fetch(request)
  const cache = caches.open(version)
  event.waitUntil(response.then(async result => {
    if (result.status === 200 && !result.redirected) {
      const copy = result.clone()
      await (await cache).put(url.href, copy)
    }
  }).catch(() => {}))
  event.respondWith(response.catch(async () => (await cache).match(url.href)))
})
