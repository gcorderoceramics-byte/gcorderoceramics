// Answers only for admin/preview/: the unpublished version from the cache, everything else from the real site.
addEventListener("install", () => skipWaiting());
addEventListener("fetch", (e) => {
  const url = new URL(e.request.url), root = new URL("preview/", registration.scope.replace(/preview\/$/, "")).pathname;
  if (url.origin !== location.origin || !url.pathname.startsWith(root)) return;
  const path = url.pathname.slice(root.length) || "index.html";
  e.respondWith((async () => {
    const kept = await (await caches.open("editor-preview")).match(url.origin + root + path);
    return kept || fetch(new URL("../" + path, url.origin + root.replace(/preview\/$/, "")));
  })());
});
