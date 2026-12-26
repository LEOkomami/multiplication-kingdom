const CACHE_NAME = 'multi-kingdom-v41';
const ASSETS = [
    './',
    './index.html',
    './math-worksheets.js?v=1',
    './math-exam.js?v=4',
    './device-check.js',
    './style.css?v=41',
    './translations.js?v=37',
    './manifest.json',
    './icon-512.png'
];

self.addEventListener('install', (e) => {
    // Force this new SW to become the active one, kicking out the old one
    self.skipWaiting();
    e.waitUntil(
        caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS))
    );
});

self.addEventListener('activate', (e) => {
    // Clean up old caches so the user doesn't see stale files
    e.waitUntil(
        caches.keys().then((keys) => {
            return Promise.all(
                keys.map((key) => {
                    if (key.startsWith('multi-kingdom-v') && key !== CACHE_NAME) {
                        return caches.delete(key);
                    }
                })
            );
        })
    );
    // Take control of all pages immediately
    self.clients.claim();
});

self.addEventListener('fetch', (e) => {
    const url = new URL(e.request.url);
    const isCodeAsset = e.request.mode === 'navigate' ||
        (url.origin === self.location.origin && /\.(html|js|css)$/i.test(url.pathname));

    // 1) For HTML, JS, and CSS on our origin, try Network first (updating cache),
    //    falling back to Cache when offline so files never mix across versions.
    if (isCodeAsset) {
        e.respondWith(
            fetch(e.request)
                .then((res) => {
                    if (res && res.ok) {
                        const copy = res.clone();
                        caches.open(CACHE_NAME).then((cache) => cache.put(e.request, copy));
                    }
                    return res;
                })
                .catch(async () => {
                    const cache = await caches.open(CACHE_NAME);
                    const cached = await cache.match(e.request);
                    if (cached || e.request.mode !== 'navigate') return cached || Response.error();
                    return cache.match('./index.html');
                })
        );
        return;
    }

    // 2) For static media/manifest, look in Cache first, then Network.
    e.respondWith(
        caches.match(e.request).then((res) => res || fetch(e.request))
    );
});
