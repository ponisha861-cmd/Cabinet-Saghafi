/* کش سایت کابینت ثقفی
   وقتی فایل‌های سایت را عوض کردی، عدد VERSION را یکی بالا ببر
   تا بازدیدکننده‌ها نسخهٔ جدید را بگیرند. */
const VERSION = 'v2';
const CACHE = 'saghafi-' + VERSION;

self.addEventListener('install', (e) => {
  self.skipWaiting();
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin) return;

  // صفحهٔ HTML: اول شبکه (تا متن‌های جدید زود دیده شوند)، اگر نبود از کش
  if (req.mode === 'navigate') {
    e.respondWith(
      fetch(req)
        .then((res) => {
          const copy = res.clone();
          caches.open(CACHE).then((c) => c.put(req, copy));
          return res;
        })
        .catch(() => caches.match(req).then((r) => r || caches.match('./')))
    );
    return;
  }

  // عکس، فونت، CSS و JS: اول کش، همزمان در پس‌زمینه به‌روز می‌شود
  e.respondWith(
    caches.match(req).then((cached) => {
      const fresh = fetch(req)
        .then((res) => {
          if (res && res.ok) {
            const copy = res.clone();
            caches.open(CACHE).then((c) => c.put(req, copy));
          }
          return res;
        })
        .catch(() => cached);
      return cached || fresh;
    })
  );
});
