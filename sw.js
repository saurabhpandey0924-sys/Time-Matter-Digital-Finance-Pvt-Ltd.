// Minimal no-op service worker to prevent 404/500 logs from previously registered localhost workers.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", () => {
  self.clients.claim();
  self.registration.unregister();
});
