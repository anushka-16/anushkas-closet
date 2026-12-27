// Keeps the app shell available offline. Pieces, looks and photos (/api) are never kept here,
// so nothing private is left behind once the closet is locked.
const CACHE = 'closet-shell-v2'

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(['/', '/manifest.webmanifest', '/textures/kiss-print.jpg'])))
  self.skipWaiting()
})

self.addEventListener('activate', (e) => {
  e.waitUntil(caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k)))))
  self.clients.claim()
})

self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url)
  if (e.request.method !== 'GET' || url.origin !== location.origin) return
  if (url.pathname.startsWith('/.netlify/') || url.pathname.startsWith('/api/')) return
  // Every page is the same shell, so they share one copy.
  const page = e.request.mode === 'navigate'
  // Network first, cache as fallback
  e.respondWith(
    fetch(e.request)
      .then((res) => {
        if (res.ok) {
          const copy = res.clone()
          e.waitUntil(caches.open(CACHE).then((c) => c.put(page ? '/' : e.request, copy)))
        }
        return res
      })
      .catch(() => caches.match(page ? '/' : e.request).then((r) => r || Response.error())),
  )
})
