// LearnAIQ service worker: shows reminder notifications, even when the app is closed.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(self.clients.claim()));

self.addEventListener('push', (event) => {
  let msg = { title: 'LearnAIQ', body: 'You have a reminder', url: '/planner' };
  try { msg = { ...msg, ...event.data.json() }; } catch { /* keep default */ }
  event.waitUntil(self.registration.showNotification(msg.title, {
    body: msg.body,
    icon: 'https://media.base44.com/images/public/6ac10c9c17c9cbffa98cad95/fc331ff37_0DF12634-F664-4373-BC4A-39C8FC472B19.png',
    badge: 'https://media.base44.com/images/public/6ac10c9c17c9cbffa98cad95/fc331ff37_0DF12634-F664-4373-BC4A-39C8FC472B19.png',
    data: { url: msg.url },
  }));
});

self.addEventListener('notificationclick', (event) => {
  event.notification.close();
  const url = event.notification.data?.url || '/';
  event.waitUntil(self.clients.matchAll({ type: 'window' }).then((wins) => {
    for (const w of wins) { if ('focus' in w) { w.navigate(url); return w.focus(); } }
    return self.clients.openWindow(url);
  }));
});
