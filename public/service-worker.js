const CACHE_VERSION = "pc-v1";
const STATIC_CACHE = `pc-static-${CACHE_VERSION}`;
const PAGES_CACHE = `pc-pages-${CACHE_VERSION}`;
const ASSETS_CACHE = `pc-assets-${CACHE_VERSION}`;
const CURRENT_CACHES = new Set([STATIC_CACHE, PAGES_CACHE, ASSETS_CACHE]);

const OFFLINE_URL = "/offline";
const MAX_ASSET_ENTRIES = 80;

const PRECACHE_URLS = [
  OFFLINE_URL,
  "/logo.png",
  "/icons/icon-192x192.png",
  "/icons/icon-512x512.png",
  "/icons/apple-touch-icon.png",
  "/manifest.webmanifest",
  "/manifest.json",
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches
      .open(STATIC_CACHE)
      .then((cache) =>
        Promise.allSettled(
          PRECACHE_URLS.map((url) =>
            cache.add(new Request(url, { cache: "reload" })),
          ),
        ),
      )
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((names) =>
        Promise.all(
          names
            .filter((name) => name.startsWith("pc-") && !CURRENT_CACHES.has(name))
            .map((name) => caches.delete(name)),
        ),
      )
      .then(() => self.clients.claim()),
  );
});

self.addEventListener("message", (event) => {
  if (event.data && event.data.type === "SKIP_WAITING") {
    self.skipWaiting();
  }
});

function isCacheableResponse(response) {
  return Boolean(response && response.ok && response.type === "basic");
}

async function trimCache(cacheName, maxEntries) {
  const cache = await caches.open(cacheName);
  const keys = await cache.keys();
  if (keys.length <= maxEntries) return;
  const excess = keys.slice(0, keys.length - maxEntries);
  await Promise.all(excess.map((req) => cache.delete(req)));
}

async function networkFirstPage(request) {
  const cache = await caches.open(PAGES_CACHE);
  try {
    const response = await fetch(request);
    if (isCacheableResponse(response)) {
      cache.put(request, response.clone());
    }
    return response;
  } catch {
    const cachedPage = await cache.match(request);
    if (cachedPage) return cachedPage;
    const offlinePage = await caches.match(OFFLINE_URL);
    if (offlinePage) return offlinePage;
    return new Response("Offline — Print Circuit", {
      status: 503,
      headers: { "Content-Type": "text/plain; charset=utf-8" },
    });
  }
}

async function cacheFirst(request, cacheName) {
  const cache = await caches.open(cacheName);
  const cached = await cache.match(request);
  if (cached) return cached;
  const response = await fetch(request);
  if (isCacheableResponse(response)) {
    cache.put(request, response.clone());
  }
  return response;
}

async function staleWhileRevalidate(request, cacheName) {
  const cache = await caches.open(cacheName);
  const cached = await cache.match(request);
  const networkPromise = fetch(request)
    .then(async (response) => {
      if (isCacheableResponse(response)) {
        await cache.put(request, response.clone());
        trimCache(cacheName, MAX_ASSET_ENTRIES);
      }
      return response;
    })
    .catch(() => null);

  if (cached) return cached;
  const response = await networkPromise;
  return (
    response ||
    new Response("", { status: 504, statusText: "Gateway Timeout" })
  );
}

function isStaticAsset(pathname) {
  return (
    pathname.startsWith("/_next/static/") ||
    pathname.startsWith("/icons/") ||
    pathname === "/logo.png" ||
    pathname === "/favicon.ico" ||
    pathname === "/icon.png" ||
    pathname === "/apple-icon"
  );
}

const MEDIA_EXT_RE = /\.(?:png|jpe?g|webp|avif|gif|svg|woff2?|ico)$/i;

function isMediaAsset(pathname) {
  if (pathname.startsWith("/_next/image")) return true;
  if (!MEDIA_EXT_RE.test(pathname)) return false;
  return (
    pathname.startsWith("/products/") ||
    pathname.startsWith("/services/") ||
    pathname.startsWith("/work/") ||
    pathname.startsWith("/showcase/") ||
    pathname.startsWith("/clients/") ||
    pathname.startsWith("/team/")
  );
}

self.addEventListener("fetch", (event) => {
  const { request } = event;
  if (request.method !== "GET") return;

  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;

  // Never cache or intercept API submissions or sensitive form endpoints.
  if (url.pathname.startsWith("/api/")) return;

  // Always prefer live network for pages so product prices & catalog stay current.
  if (request.mode === "navigate") {
    event.respondWith(networkFirstPage(request));
    return;
  }

  // Next.js RSC payload requests must also stay fresh so prices/catalog don't go stale.
  if (url.searchParams.has("_rsc") || request.headers.get("RSC") === "1") {
    return;
  }

  if (isStaticAsset(url.pathname)) {
    event.respondWith(cacheFirst(request, STATIC_CACHE));
    return;
  }

  if (isMediaAsset(url.pathname)) {
    event.respondWith(staleWhileRevalidate(request, ASSETS_CACHE));
  }
});
