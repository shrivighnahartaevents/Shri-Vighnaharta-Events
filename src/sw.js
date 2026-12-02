const PREFIX = "sve-";
const SHELL = PREFIX + "shell-v1";
const PAGES = PREFIX + "pages-v1";
const ASSETS = PREFIX + "assets-v1";
const shellFiles = [
  "/offline.html",
  "/manifest.webmanifest",
  "/icons/icon-192.png",
  "/icons/icon-512.png",
  "/icons/icon-maskable-512.png",
];
const publicPage =
  /^\/(?:about|services(?:\/[a-z0-9-]+)?|gallery|our-events(?:\/[a-z0-9-]+)?|reviews|contact|privacy-policy|terms-and-conditions)?\/?$/;
const isAsset = (url) =>
  url.origin === self.location.origin &&
  !url.search &&
  url.pathname.startsWith("/assets/") &&
  !url.pathname.endsWith(".mp3");

self.addEventListener("install", (event) => {
  event.waitUntil(caches.open(SHELL).then((cache) => cache.addAll(shellFiles)));
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    (async () => {
      const keys = await caches.keys();
      await Promise.all(
        keys
          .filter((key) => key.startsWith(PREFIX) && ![SHELL, PAGES, ASSETS].includes(key))
          .map((key) => caches.delete(key)),
      );
      await self.clients.claim();
    })(),
  );
});

async function remember(cache, key, response, max) {
  await cache.put(key, response);
  const existing = await cache.keys();
  await Promise.all(
    existing.slice(0, Math.max(existing.length - max, 0)).map((entry) => cache.delete(entry)),
  );
}

self.addEventListener("message", (event) => {
  const { type, path, assets } = event.data || {};
  if (
    type !== "SAVE_PUBLIC_PAGE" ||
    typeof path !== "string" ||
    !publicPage.test(path) ||
    path.startsWith("//")
  )
    return;
  event.waitUntil(
    (async () => {
      const address = new URL(path, self.location.origin).href;
      const pages = await caches.open(PAGES);
      if (!(await pages.match(address))) {
        const response = await fetch(address, { credentials: "omit" });
        if (response.ok && response.headers.get("Content-Type")?.includes("text/html"))
          await remember(pages, address, response, 30);
      }
      const assetCache = await caches.open(ASSETS);
      for (const asset of Array.isArray(assets) ? assets.slice(0, 20) : []) {
        const url = new URL(asset, self.location.origin);
        if (!isAsset(url) || (await assetCache.match(url.href))) continue;
        const response = await fetch(url.href, { credentials: "omit" });
        if (response.ok) await remember(assetCache, url.href, response, 110);
      }
    })().catch(() => {}),
  );
});

self.addEventListener("fetch", (event) => {
  const { request } = event;
  const url = new URL(request.url);
  if (request.method !== "GET" || url.origin !== self.location.origin) return;
  // Let the host respond to range requests so Android browsers can seek and decode audio.
  if (request.destination === "audio" || request.headers.has("Range")) return;
  if (request.mode === "navigate" && publicPage.test(url.pathname)) {
    event.respondWith(
      (async () => {
        const cache = await caches.open(PAGES);
        const path = url.origin + url.pathname;
        try {
          const result = await fetch(request);
          if (
            result.ok &&
            !url.search &&
            result.headers.get("Content-Type")?.includes("text/html")
          ) {
            await remember(cache, path, result.clone(), 30).catch(() => {});
          }
          return result;
        } catch {
          return (
            (await cache.match(path)) || (await caches.match("/offline.html")) || Response.error()
          );
        }
      })(),
    );
    return;
  }
  if (isAsset(url) || (!url.search && shellFiles.includes(url.pathname))) {
    event.respondWith(
      (async () => {
        const cache = await caches.open(ASSETS);
        const cached =
          (await cache.match(request)) || (await (await caches.open(SHELL)).match(request));
        if (cached) return cached;
        const response = await fetch(request);
        if (response.ok) await remember(cache, request, response.clone(), 110).catch(() => {});
        return response;
      })(),
    );
  }
});
