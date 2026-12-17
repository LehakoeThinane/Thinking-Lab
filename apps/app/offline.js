/* global VERSION, FILES, self, caches, URL, Request, fetch */
// The build supplies the version and static asset list. Never cache user requests, auth callbacks or API responses.
const prefix = "thinking-lab-web:" + self.registration.scope + ":";
const name = prefix + VERSION;
const scope = self.registration.scope;
const absolute = path => new URL(path, scope).href;
const shell = new Set(FILES.map(absolute));
self.addEventListener("install", event => {
  event.waitUntil(caches.open(name).then(cache => cache.addAll([...shell].map(url => new Request(url, { cache: "reload" })))));
});
self.addEventListener("activate", event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(k => k.startsWith(prefix) && k !== name).map(k => caches.delete(k)));
    await self.clients.claim();
  })());
});
self.addEventListener("fetch", event => {
  const request = event.request;
  if (request.method !== "GET" || !request.url.startsWith(scope) || request.headers.has("range") || request.headers.has("authorization")) return;
  const file = request.url.slice(scope.length);
  if (file.includes("?")) return;
  const page = request.mode === "navigate" && (file === "" || file === "index.html");
  const url = page ? absolute("index.html") : request.url;
  if (!shell.has(url)) return;
  event.respondWith(caches.open(name).then(cache => cache.match(url)).then(stored => stored || fetch(request)));
});
