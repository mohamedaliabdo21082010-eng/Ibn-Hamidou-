const CACHE_NAME = 'ibn-hamido-v4'; // غيرنا الرقم لـ 4 عشان يجبره يدور على تحديث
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

// تثبيت الـ Service Worker
self.addEventListener('install', (e) => {
  // بنستخدم skipWaiting عشان التحديث يشتغل فوراً من غير ما يقفل التطبيق
  self.skipWaiting(); 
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

// جلب الملفات (لو في نت يجيب الجديد ويحدث الكاش، لو مفيش نت يجيب من الكاش)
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

// استقبال أمر التحديث من ملف script.js
self.addEventListener('message', (event) => {
  if (event.data && event.data.action === 'skipWaiting') {
    self.skipWaiting();
  }
});
