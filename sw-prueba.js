// Copia de prueba: la app pide rutas desde la raíz («/src/…», «/assets/…»). El código sale
// de esta copia; programas y afiches, de la app publicada (los mismos).
const BASE = '/otrofestiv-prueba';
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (u.origin !== location.origin || e.request.method !== 'GET' || e.request.mode === 'navigate') return;
  const ruta = u.pathname.startsWith(BASE + '/') ? u.pathname.slice(BASE.length) : u.pathname;
  const deLaApp = /^\/(assets|festivals|catalogo)\//.test(ruta);
  e.respondWith(deLaApp ? fetch('https://otrofestiv.app' + ruta + u.search, { mode: 'cors', credentials: 'omit' })
    : fetch(BASE + ruta + u.search, { cache: 'no-cache' }));
});
