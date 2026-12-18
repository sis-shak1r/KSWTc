// firebase-messaging-sw.js — วางไว้โฟลเดอร์เดียวกับ index.html (https://sis-shak1r.github.io/test/)
importScripts('https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/10.12.2/firebase-messaging-compat.js');

firebase.initializeApp({
  apiKey: 'AIzaSyDympXGNEhI29Ruhy71pxeuwxlOcoueyag',
  authDomain: 'smart-islam-school.firebaseapp.com',
  projectId: 'smart-islam-school',
  storageBucket: 'smart-islam-school.firebasestorage.app',
  messagingSenderId: '24882421588',
  appId: '1:24882421588:web:8203a395a5ba46f8acf2c1'
});

const APP_URL = 'https://sis-shak1r.github.io/KSWTc/';
const ICON = APP_URL + 'favicon.png';

const messaging = firebase.messaging();

// เซิร์ฟเวอร์ส่งแบบ data-only → แสดงแจ้งเตือนเองที่นี่ (ทำงานเมื่อแอพปิดอยู่/อยู่เบื้องหลัง)
messaging.onBackgroundMessage((payload) => {
  const d = payload.data || {};
  return self.registration.showNotification(d.title || 'KSW KRU', {
    body: d.body || '',
    icon: ICON,
    badge: ICON,
    tag: 'n-' + (d.notificationId || Date.now()),
    data: { id: d.notificationId || '', link: d.link || '' }
  });
});

self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  const id = (event.notification.data && event.notification.data.id) || '';
  event.waitUntil((async () => {
    const list = await clients.matchAll({ type: 'window', includeUncontrolled: true });
    for (const c of list) {
      if (c.url.indexOf(APP_URL) === 0 && 'focus' in c) {
        await c.focus();
        c.postMessage({ type: 'open-notification', id: id });
        return;
      }
    }
    await clients.openWindow(APP_URL + (id ? '?n=' + encodeURIComponent(id) : ''));
  })());
});
