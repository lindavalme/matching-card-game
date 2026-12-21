// Twinzy service worker: lets the game open and play with no connection.
// The build (see vite.config.js) fills in the version and the list of files below.
self.__BUILD__ = { version: 'dev', files: [] }

const { version, files } = self.__BUILD__
const SHELL = `twinzy-shell-${version}`   // the app itself; replaced on every new build
const FONTS = 'twinzy-fonts'              // Google Fonts; kept between builds

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(SHELL).then(cache => cache.addAll(files)).then(() => self.skipWaiting())
  )
})

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys()
      .then(keys => Promise.all(
        keys.filter(key => key.startsWith('twinzy-shell-') && key !== SHELL).map(key => caches.delete(key))
      ))
      .then(() => self.clients.claim())
  )
})

self.addEventListener('fetch', event => {
  const request = event.request
  if (request.method !== 'GET') return
  const url = new URL(request.url)

  if (url.origin === self.location.origin) {
    // Pages: the live one when online, the saved one when not
    if (request.mode === 'navigate') {
      event.respondWith(fetch(request).catch(() => caches.match('/index.html', { ignoreVary: true })))
      return
    }
    // Everything the build lists (scripts, styles, icons, voice clips): saved copy first
    event.respondWith(
      caches.open(SHELL).then(cache => cache.match(request, { ignoreVary: true })).then(saved => saved || fetch(request))
    )
    return
  }

  // Fonts: show the saved copy straight away and refresh it in the background
  if (url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com') {
    event.respondWith(
      caches.open(FONTS).then(async cache => {
        const saved = await cache.match(request)
        const refresh = fetch(request)
          .then(response => {
            if (response.ok || response.type === 'opaque') cache.put(request, response.clone())
            return response
          })
          .catch(() => saved)
        return saved || refresh
      })
    )
  }
})
