// Copy this file to the ROOT of each site: glacio.in/muhsin-sw.js and
// owners-app/muhsin-sw.js . A service worker only controls its own origin.
self.addEventListener("push", event => {
  let data = {};
  try { data = event.data ? event.data.json() : {}; } catch (e) {}
  const title = data.title || "GLACIO";
  const options = {
    body: data.body || "",
    tag: data.tag || "glacio",
    renotify: true,
    data: { url: data.url || "/" }
  };
  if (data.icon) { options.icon = data.icon; options.badge = data.icon; }
  event.waitUntil(self.registration.showNotification(title, options));
});
self.addEventListener("notificationclick", event => {
  event.notification.close();
  const url = (event.notification.data && event.notification.data.url) || "/";
  event.waitUntil(clients.matchAll({ type: "window", includeUncontrolled: true }).then(list => {
    for (const c of list) if ("focus" in c) { c.navigate(url); return c.focus(); }
    return clients.openWindow(url);
  }));
});
