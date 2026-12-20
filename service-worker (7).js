// UniMaster offline support. Notes and the app itself work without internet
// after the first visit. Login, payments and exams still need internet.
const V = 'unimaster-v3';
const CORE = ['./', 'index.html', 'manifest.json', 'english-content.js', 'geography-content.js', 'psychology-content.js', 'fallacy-sketches.js'];
const CDN = ['https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.57.4/dist/umd/supabase.min.js'];

self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(V).then(c => Promise.all([
      ...CORE.map(u => c.add(u).catch(() => {})),
      ...CDN.map(u => c.add(new Request(u, { mode: 'cors' })).catch(() => {}))
    ])).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys().then(keys => Promise.all(keys.filter(k => k !== V).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

const withTimeout = (p, ms) => Promise.race([p, new Promise((_, r) => setTimeout(() => r(new Error('timeout')), ms))]);

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.hostname.endsWith('supabase.co')) return; // never cache login or database calls

  // Opening the app: try the network briefly, otherwise use the saved copy
  if (req.mode === 'navigate') {
    e.respondWith(
      withTimeout(fetch(req), 4000).then(res => {
        const copy = res.clone();
        caches.open(V).then(c => c.put(req, copy));
        return res;
      }).catch(() =>
        caches.match(req, { ignoreSearch: true })
          .then(r => r || caches.match('./') || caches.match('index.html'))
      )
    );
    return;
  }

  // Everything else: serve the saved copy fast and refresh it in the background
  const ok = url.origin === location.origin || ['cdn.jsdelivr.net', 'fonts.googleapis.com', 'fonts.gstatic.com'].includes(url.hostname);
  if (!ok) return;
  e.respondWith(
    caches.open(V).then(c => c.match(req).then(hit => {
      const net = fetch(req).then(res => {
        if (res && (res.ok || res.type === 'opaque')) c.put(req, res.clone());
        return res;
      }).catch(() => hit);
      return hit || net;
    }))
  );
});
