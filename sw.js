// Ini adalah Service Worker sederhana agar Chrome mengenali web sebagai Aplikasi
self.addEventListener('install', (e) => {
  console.log('[Service Worker] Install');
});

self.addEventListener('fetch', (e) => {
  // Biarkan kosong, hanya untuk memenuhi syarat PWA Android
});
