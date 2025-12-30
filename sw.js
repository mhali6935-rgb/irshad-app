const cacheName = "guidance-app-v1";
const filesToCache = [
  "index.html",
  "cases.html",
  "forms.html",
  "form1.html",
  "form2.html",
  "form3.html",
  "form4.html"
];

self.addEventListener("install", event => {
  event.waitUntil(
    caches.open(cacheName).then(cache => cache.addAll(filesToCache))
  );
});

self.addEventListener("fetch", event => {
  event.respondWith(
    caches.match(event.request).then(response => {
      return response || fetch(event.request);
    })
  );
});
