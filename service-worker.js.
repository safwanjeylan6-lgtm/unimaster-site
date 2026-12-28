// UniMaster offline support.
// The app and the notes work without internet after the first visit.
// Login and payments need internet. Exams and papers are saved by index.html.
// Change the version number on every update so phones download the new files.
const V = 'unimaster-v6';
const CORE = ['./', 'index.html', 'manifest.json', 'english-content.js', 'geography-content.js', 'psychology-content.js', 'fallacy-sketches.js', 'icon-192.png', 'icon-512.png'];
const CDN = ['https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.57.4/dist/umd/supabase.min.js'];
const CROSS = ['cdn.jsdelivr.net', 'fonts.googleapis.com', 'fonts.gstatic.com'];

self.addEventListener('install', e => {
  e.waitUntil(
    caches.open(V).then(c => Promise.all([
      ...CORE.map(u => c.add(new Request(u, { cache: 'reload' })).catch(() => {})),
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
const stripSearch = u => { const x = new URL(u); x.search = ''; return x.href; };
const offlinePage = () => new Response('<meta name="viewport" content="width=device-width,initial-scale=1"><body style="font-family:sans-serif;padding:32px;text-align:center"><h2>You are offline</h2><p>Open UniMaster once with internet, then your notes will work offline.</p></body>', { status: 503, headers: { 'Content-Type': 'text/html; charset=utf-8' } });

// save a fresh copy under the exact address and under the address without ?v=
function store(req, res) {
  if (!res || !(res.ok || res.type === 'opaque')) return;
  const a = res.clone(), b = res.clone();
  caches.open(V).then(c => {
    c.put(req, a);
    if (new URL(req.url).search) c.put(stripSearch(req.url), b);
  });
}

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);
  if (url.hostname.endsWith('supabase.co')) return; // never save login or database calls

  const sameOrigin = url.origin === location.origin;
  if (!sameOrigin && !CROSS.includes(url.hostname)) return;

  // Opening the app: the network first (4 seconds), then the saved copy
  if (req.mode === 'navigate') {
    e.respondWith(
      withTimeout(fetch(req), 4000).then(res => { store(req, res); return res; })
        .catch(() => caches.match(req, { ignoreSearch: true })
          .then(r => r || caches.match('./'))
          .then(r => r || caches.match('index.html'))
          .then(r => r || offlinePage()))
    );
    return;
  }

  // The app's own files: the network first (3 seconds) so updates show at once, otherwise the saved copy
  if (sameOrigin) {
    e.respondWith(
      caches.match(req).then(exact => {
        const net = fetch(req).then(res => { store(req, res); return res; });
        return withTimeout(net, 3000).catch(() =>
          exact || caches.match(req, { ignoreSearch: true }).then(r => r || net)
        );
      })
    );
    return;
  }

  // Fonts and the Supabase script: the saved copy first, refreshed in the background
  e.respondWith(
    caches.match(req).then(hit => {
      const net = fetch(req).then(res => { store(req, res); return res; }).catch(() => hit);
      return hit || net;
    })
  );
});
