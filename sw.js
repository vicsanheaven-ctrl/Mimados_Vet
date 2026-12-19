self.addEventListener("install", (event) => {
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(self.clients.claim());
});

self.addEventListener("fetch", (event) => {
  // Mantiene el comportamiento normal de red para que Supabase siempre esté actualizado
  event.respondWith(fetch(event.request));
});
