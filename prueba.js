// Fecha fija en enero de 2027 (la entrada del recap sale del 5 al 31) y arranque con el sw listo.
if (!/[?&]simTime=/.test(location.search)) location.replace(location.pathname + '?simTime=2027-01-10T12:00:00-05:00');
window.__pruebaLista = navigator.serviceWorker.register('/otrofestiv-prueba/sw-prueba.js', { scope: '/otrofestiv-prueba/' })
  .then(() => navigator.serviceWorker.controller || new Promise(r => navigator.serviceWorker.addEventListener('controllerchange', r, { once: true })));
