// Lexi sirve la aplicación y las ilustraciones guardadas cuando no hay conexión.
const V = 'lexi-pwa-68';
const ILUSTRACIONES = 'lexi-pwa-ilustraciones';
const BASE = new URL('./', self.location.href);
const CORE = ['./', 'index.html', 'manifest.webmanifest', 'icons/icon-192.png', 'icons/icon-512.png',
  'fonts/fredoka.woff', 'fonts/fredoka-ext.woff', 'fonts/fredoka-fina.woff',
  'fonts/inter-400.woff', 'fonts/inter-500.woff', 'fonts/inter-600.woff'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(V).then(c => c.addAll(CORE)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys
    .filter(key => key.startsWith('lexi-pwa-') && key !== V && key !== ILUSTRACIONES)
    .map(key => caches.delete(key)))).then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const request = e.request, url = new URL(request.url);
  if (request.method !== 'GET' || url.origin !== BASE.origin || !url.pathname.startsWith(BASE.pathname)) return;
  const ilustracion = url.pathname.startsWith(new URL('img/palabras/', BASE).pathname);
  e.respondWith(responder(request, ilustracion));
});

async function responder(request, ilustracion) {
  const nombre = ilustracion ? ILUSTRACIONES : V;
  let respuesta;
  try {
    respuesta = await fetch(request);
  } catch {
    const cache = await caches.open(nombre);
    const guardada = await cache.match(request);
    if (guardada) return guardada;
    if (request.mode === 'navigate') {
      const inicio = await cache.match('index.html');
      if (inicio) return inicio;
    }
    return new Response('Recurso no disponible sin conexión', { status: 503 });
  }
  if (respuesta.ok && (!ilustracion || /^image\//i.test(respuesta.headers.get('Content-Type') || ''))) {
    try {
      const cache = await caches.open(nombre);
      await cache.put(request, respuesta.clone());
    } catch { /* Si el dispositivo no tiene espacio, la respuesta de red sigue siendo válida. */ }
  }
  return respuesta;
}
