/* Офлайн-кеш Академії. Файли з ?v= незмінні: беремо з кешу. Сторінку і config: спершу мережа. Фото товарів: кеш, потім мережа. */
var C = "jb-v1", IMG = "jb-img-v1";
self.addEventListener("install", function (e) { self.skipWaiting(); });
self.addEventListener("activate", function (e) {
  e.waitUntil(caches.keys().then(function (ks) { return Promise.all(ks.filter(function (k) { return k !== C && k !== IMG; }).map(function (k) { return caches.delete(k); })); }).then(function () { return self.clients.claim(); }));
});
self.addEventListener("fetch", function (e) {
  var r = e.request; if (r.method !== "GET") return;
  var u = new URL(r.url);
  if (u.hostname === "img.justbuy.work") {
    e.respondWith(caches.open(IMG).then(function (c) { return c.match(r).then(function (hit) { return hit || fetch(r).then(function (res) { c.put(r, res.clone()); return res; }); }); }));
    return;
  }
  if (u.origin !== location.origin) return;
  var versioned = /[?&]v=/.test(u.search);
  if (versioned) {
    e.respondWith(caches.open(C).then(function (c) { return c.match(r).then(function (hit) { return hit || fetch(r).then(function (res) { if (res.ok) c.put(r, res.clone()); return res; }); }); }));
  } else {
    e.respondWith(fetch(r).then(function (res) { if (res.ok) { var cp = res.clone(); caches.open(C).then(function (c) { c.put(r, cp); }); } return res; }).catch(function () { return caches.match(r).then(function (hit) { return hit || caches.match("./"); }); }));
  }
});
