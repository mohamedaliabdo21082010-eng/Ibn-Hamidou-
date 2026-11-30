const CACHE_NAME = 'ibn-hamido-v2'; // غيرنا الرقم لـ 2 عشان يجبر التطبيق يتحدث
const ASSETS = [
  './',
  './index.html',
  './style.css',
  './script.js',
  './manifest.json',
  './icon-192.png.jpg.jpg',
  './icon-512.png.jpg.jpg',
  './logo.png.jpg.jpg',
  './ad-banner.png.png'
];

// تثبيت الـ Service Worker وتحميل الملفات
self.addEventListener('install', (e) => {
  self.skipWaiting(); // يجبر التحديث إنه يحصل فوراً
  e.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      return cache.addAll(ASSETS).catch(err => console.log('Error caching assets', err));
    })
  );
});

// تفعيل وحذف الكاش القديم
self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((keys) => {
      return Promise.all(
        keys.map((key) => {
          if (key !== CACHE_NAME) {
            return caches.delete(key);
          }
        })
      );
    }).then(() => self.clients.claim())
  );
});

// جلب الملفات (لو في نت يجيب الجديد، لو مفيش يجيب من الكاش)
self.addEventListener('fetch', (e) => {
  e.respondWith(
    fetch(e.request).then((response) => {
      // تحديث الكاش بالنسخة الجديدة لو النت شغال
      return caches.open(CACHE_NAME).then((cache) => {
        cache.put(e.request, response.clone());
        return response;
      });
    }).catch(() => {
      // لو النت فصل، هات النسخة المحفوظة
      return caches.match(e.request);
    })
  );
});
