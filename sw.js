/* FitPlan UA — кеш виключно статичних ресурсів. */
const PREFIX = 'fitplan-ua-atlas-' + self.registration.scope + '@';
const CACHE = PREFIX + 'registration-20261215-1';
const ASSETS = ["./","index.html","css/style.css","manifest.json","js/data.js","js/data2.js","js/data3.js","js/data4.js","js/data5.js","js/engine.js","js/engine2.js","js/core.js","js/views.js","js/views2.js","js/actions.js","js/actions2.js","js/features.js","js/native.js","js/api.js","js/assistant.js","js/boot.js","js/vendor/html5-qrcode.min.js","img/icon-192.png","img/icon-512.png","js/exercise-media.js","js/exercise-muscles.js","js/exercise-cards.js","img/ex/achilles/0.jpg","img/ex/achilles/1.jpg","img/ex/airbike/0.jpg","img/ex/airbike/1.jpg","img/ex/bandbridge/0.jpg","img/ex/bandbridge/1.jpg","img/ex/bandhip/0.jpg","img/ex/bandhip/1.jpg","img/ex/bandlat/0.jpg","img/ex/bandlat/1.jpg","img/ex/bandlat/2.jpg","img/ex/bandpress/0.jpg","img/ex/bandpress/1.jpg","img/ex/bandrow/0.jpg","img/ex/bandrow/1.jpg","img/ex/bandrow/2.jpg","img/ex/bandsq/0.jpg","img/ex/bandsq/1.jpg","img/ex/birddog/0.jpg","img/ex/birddog/1.jpg","img/ex/bridge/0.jpg","img/ex/bridge/1.jpg","img/ex/butterfly/0.jpg","img/ex/butterfly/1.jpg","img/ex/buttkick/0.jpg","img/ex/buttkick/1.jpg","img/ex/calf/0.jpg","img/ex/calf/1.jpg","img/ex/calf/2.jpg","img/ex/calfwall/0.jpg","img/ex/calfwall/1.jpg","img/ex/cat/0.jpg","img/ex/cat/1.jpg","img/ex/chest/0.jpg","img/ex/chest/1.jpg","img/ex/chest/2.jpg","img/ex/child/0.jpg","img/ex/child/1.jpg","img/ex/child/2.jpg","img/ex/chinup/0.jpg","img/ex/chinup/1.jpg","img/ex/closepush/0.jpg","img/ex/closepush/1.jpg","img/ex/cobra/0.jpg","img/ex/cobra/1.jpg","img/ex/cobra/2.jpg","img/ex/crossc/0.jpg","img/ex/crossc/1.jpg","img/ex/crunch/0.jpg","img/ex/crunch/1.jpg","img/ex/curl/0.jpg","img/ex/curl/1.jpg","img/ex/curl/2.jpg","img/ex/dbcalf/0.jpg","img/ex/dbcalf/1.jpg","img/ex/dbrow2/0.jpg","img/ex/dbrow2/1.jpg","img/ex/dbrow2/2.jpg","img/ex/deadbug/0.jpg","img/ex/deadbug/1.jpg","img/ex/dip/0.jpg","img/ex/dip/1.jpg","img/ex/dip/2.jpg","img/ex/floorpress/0.jpg","img/ex/floorpress/1.jpg","img/ex/flutter/0.jpg","img/ex/flutter/1.jpg","img/ex/flutter/2.jpg","img/ex/fold/0.jpg","img/ex/fold/1.jpg","img/ex/fold/2.jpg","img/ex/frontraise/0.jpg","img/ex/frontraise/1.jpg","img/ex/glutefig/0.jpg","img/ex/glutefig/1.jpg","img/ex/goblet/0.jpg","img/ex/goblet/1.jpg","img/ex/goblet/2.jpg","img/ex/hammer/0.jpg","img/ex/hammer/1.jpg","img/ex/hamseat/0.jpg","img/ex/hamseat/1.jpg","img/ex/hamseat/2.jpg","img/ex/heel/0.jpg","img/ex/heel/1.jpg","img/ex/highknees/0.jpg","img/ex/highknees/1.jpg","img/ex/highknees/2.jpg","img/ex/hipflex/0.jpg","img/ex/hipflex/1.jpg","img/ex/hipraise/0.jpg","img/ex/hipraise/1.jpg","img/ex/hugknee/0.jpg","img/ex/hugknee/1.jpg","img/ex/hyper/0.jpg","img/ex/hyper/1.jpg","img/ex/incpush/0.jpg","img/ex/incpush/1.jpg","img/ex/jumprope/0.jpg","img/ex/jumprope/1.jpg","img/ex/jumpsq/0.jpg","img/ex/jumpsq/1.jpg","img/ex/jumpsq/2.jpg","img/ex/kbarnold/0.jpg","img/ex/kbarnold/1.jpg","img/ex/kbdl/0.jpg","img/ex/kbdl/1.jpg","img/ex/kbpress/0.jpg","img/ex/kbpress/1.jpg","img/ex/kbrow/0.jpg","img/ex/kbrow/1.jpg","img/ex/kick/0.jpg","img/ex/kick/1.jpg","img/ex/kickback/0.jpg","img/ex/kickback/1.jpg","img/ex/lateral/0.jpg","img/ex/lateral/1.jpg","img/ex/lateralstr/0.jpg","img/ex/lateralstr/1.jpg","img/ex/legraise/0.jpg","img/ex/legraise/1.jpg","img/ex/lunge/0.jpg","img/ex/lunge/1.jpg","img/ex/lunge/2.jpg","img/ex/lungedb/0.jpg","img/ex/lungedb/1.jpg","img/ex/monster/0.jpg","img/ex/monster/1.jpg","img/ex/mtn/0.jpg","img/ex/mtn/1.jpg","img/ex/mtn/2.jpg","img/ex/neck/0.jpg","img/ex/neck/1.jpg","img/ex/onerow/0.jpg","img/ex/onerow/1.jpg","img/ex/plank/0.jpg","img/ex/plank/1.jpg","img/ex/plank/2.jpg","img/ex/plie/0.jpg","img/ex/plie/1.jpg","img/ex/press/0.jpg","img/ex/press/1.jpg","img/ex/pullapart/0.jpg","img/ex/pullapart/1.jpg","img/ex/pullup/0.jpg","img/ex/pullup/1.jpg","img/ex/pushup/0.jpg","img/ex/pushup/1.jpg","img/ex/pushup/2.jpg","img/ex/quad/0.jpg","img/ex/quad/1.jpg","img/ex/quad/2.jpg","img/ex/rdl/0.jpg","img/ex/rdl/1.jpg","img/ex/rdl/2.jpg","img/ex/rearlunge/0.jpg","img/ex/rearlunge/1.jpg","img/ex/revcrunch/0.jpg","img/ex/revcrunch/1.jpg","img/ex/revfly/0.jpg","img/ex/revfly/1.jpg","img/ex/row/0.jpg","img/ex/row/1.jpg","img/ex/russian/0.jpg","img/ex/russian/1.jpg","img/ex/seatglute/0.jpg","img/ex/seatglute/1.jpg","img/ex/shrug/0.jpg","img/ex/shrug/1.jpg","img/ex/shrug/2.jpg","img/ex/shstr/0.jpg","img/ex/shstr/1.jpg","img/ex/shstr/2.jpg","img/ex/sidebend/0.jpg","img/ex/sidebend/1.jpg","img/ex/sidebridge/0.jpg","img/ex/sidebridge/1.jpg","img/ex/sidebridge/2.jpg","img/ex/sidepl/0.jpg","img/ex/sidepl/1.jpg","img/ex/situp/0.jpg","img/ex/situp/1.jpg","img/ex/skip/0.jpg","img/ex/skip/1.jpg","img/ex/slbridge/0.jpg","img/ex/slbridge/1.jpg","img/ex/sldl/0.jpg","img/ex/sldl/1.jpg","img/ex/spinal/0.jpg","img/ex/spinal/1.jpg","img/ex/splitjump/0.jpg","img/ex/splitjump/1.jpg","img/ex/splitjump/2.jpg","img/ex/splitsq/0.jpg","img/ex/splitsq/1.jpg","img/ex/splitsq/2.jpg","img/ex/squat/0.jpg","img/ex/squat/1.jpg","img/ex/squat/2.jpg","img/ex/star/0.jpg","img/ex/star/1.jpg","img/ex/stepup/0.jpg","img/ex/stepup/1.jpg","img/ex/superman/0.jpg","img/ex/superman/1.jpg","img/ex/swing/0.jpg","img/ex/swing/1.jpg","img/ex/swing/2.jpg","img/ex/tricext/0.jpg","img/ex/tricext/1.jpg","img/ex/tricstr/0.jpg","img/ex/tricstr/1.jpg","img/ex/twist/0.jpg","img/ex/twist/1.jpg","img/ex/wallsit/0.jpg","img/ex/wallsit/1.jpg","img/ex/wallsit/2.jpg","img/ex/widepush/0.jpg","img/ex/widepush/1.jpg","img/ex/worlds/0.jpg","img/ex/worlds/1.jpg","js/exercise-schemes.js","js/profile-setup.js","js/onboarding.js","css/onboarding.css"];
const SHELL = new URL('index.html', self.registration.scope).href;
const STATIC = new Set(ASSETS.map(path => new URL(path, self.registration.scope).href));
const ROOT = self.registration.scope;

self.addEventListener('install', event => {
  // Не активувати неповний кеш: помилка залишає попередню версію активною.
  event.waitUntil(caches.open(CACHE).then(cache =>
    cache.addAll(ASSETS.map(path => new Request(new URL(path, ROOT), {
      credentials: 'omit', cache: 'reload'
    })))
  ).then(() => self.skipWaiting()));
});

self.addEventListener('activate', event => {
  // Не зачіпаємо кеші окремих збірок, які можуть бути на тому самому порту.
  event.waitUntil(caches.keys().then(keys => Promise.all(
    keys.filter(key => key.startsWith(PREFIX) && key !== CACHE)
      .map(key => caches.delete(key))
  )).then(() => self.clients.claim()));
});

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET' || request.headers.has('authorization')) return;
  const url = new URL(request.url);
  if (url.origin !== self.location.origin || url.search || !STATIC.has(url.href)) return;
  // Приватні API та невідомі URL не перехоплюються взагалі.
  if (request.mode === 'navigate') {
    if (![ROOT, SHELL].includes(url.href)) return;
    event.respondWith(fetch(request).catch(async () =>
      (await (await caches.open(CACHE)).match(SHELL)) ||
      new Response('Офлайн: сторінка недоступна', {status: 503, headers: {'Content-Type': 'text/plain; charset=utf-8'}})
    ));
    return;
  }
  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const saved = await cache.match(url.href);
    if (saved) return saved;
    // Не підмінюємо JavaScript, CSS або зображення HTML-сторінкою.
    return fetch(request).catch(() => new Response('Offline', {status: 503}));
  })());
});

self.addEventListener('notificationclick', event => {
  event.notification.close();
  event.waitUntil(self.clients.matchAll({type: 'window', includeUncontrolled: true}).then(clients => {
    for (const client of clients) {
      if (client.url.startsWith(ROOT) && 'focus' in client) return client.focus();
    }
    return self.clients.openWindow(SHELL);
  }));
});

