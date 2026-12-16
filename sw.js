const CACHE = "d3xx-shell-v4";
self.addEventListener("install", (event) => event.waitUntil((async () => {
  const cache = await caches.open(CACHE);
  for (const path of ["/", "/manifest.webmanifest", "/d3xx-icon.svg"]) { const response = await fetch(path, { cache: "reload" }); if (response.ok) await cache.put(path, response); }
  await self.skipWaiting();
})()));
self.addEventListener("activate", (event) => event.waitUntil((async () => {
  for (const key of await caches.keys()) if (key.startsWith("d3xx-shell-") && key !== CACHE) await caches.delete(key);
  await self.clients.claim();
})()));
self.addEventListener("fetch", (event) => {
  const request = event.request;
  const url = new URL(request.url);
  if (request.method !== "GET" || url.origin !== self.location.origin) return;
  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const hit = await cache.match(request);
    if (hit) return hit;
    try {
      const response = await fetch(request);
      if (response.ok) await cache.put(request, response.clone());
      return response;
    } catch {
      if (request.mode === "navigate") return (await cache.match("/")) || new Response("D3XX offline shell unavailable.", { status: 503 });
      return new Response("D3XX offline asset unavailable.", { status: 503 });
    }
  })());
});
