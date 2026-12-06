self.addEventListener('install', e => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('push', e => {
  let d = {};
  try { d = e.data.json(); } catch (_) { d = { title: 'طقس التجمع', body: e.data ? e.data.text() : '' }; }
  const opt = { body: d.body || '', icon: 'icon-512.png', badge: 'icon.png', data: { url: d.url || './' } };
  if (d.tag) opt.tag = d.tag;
  e.waitUntil(self.registration.showNotification(d.title || 'طقس التجمع', opt));
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  const url = (e.notification.data && e.notification.data.url) || './';
  e.waitUntil(clients.matchAll({ type: 'window', includeUncontrolled: true }).then(list => {
    for (const c of list) { if ('focus' in c) return c.focus(); }
    return clients.openWindow(url);
  }));
});
