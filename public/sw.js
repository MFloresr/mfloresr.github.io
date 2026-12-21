// Service worker de mfloresr.com: guarda los archivos propios con hash (código, estilos, tipografías) para que
// abra rápido. Las páginas y la API van siempre en vivo (el contenido cambia y no se guarda nada de nadie).
const CACHE = 'mfloresr-v1'
const ICONO = '/pwa/icon-192.png'

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(CACHE).then((c) => c.add(ICONO)).then(() => self.skipWaiting()))
})

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((claves) => Promise.all(claves.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim()),
  )
})

self.addEventListener('fetch', (event) => {
  const { request } = event
  if (request.method !== 'GET') return
  const url = new URL(request.url)
  if (url.origin !== self.location.origin) return
  // Next.js nombra estos archivos con un hash: no cambian nunca, así que basta con guardarlos
  if (url.pathname.startsWith('/_next/static/')) {
    event.respondWith(
      caches.match(request).then(
        (guardado) =>
          guardado ??
          fetch(request).then((respuesta) => {
            if (respuesta.ok) {
              const copia = respuesta.clone()
              caches.open(CACHE).then((c) => c.put(request, copia))
            }
            return respuesta
          }),
      ),
    )
  }
})
