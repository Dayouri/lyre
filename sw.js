// Stores the whole app on install and serves it from that copy, so it opens offline.
// There is no skipWaiting(): a new version waits until every window of the app is closed,
// so it never replaces files while someone is tuning.

const VERSION = 'e5b782b550'; // written by `npm run build`, from the contents of FILES
const PREFIX = 'lyre-'; // other sites on the same github.io domain share the cache storage
const CACHE = PREFIX + VERSION;

const FILES = [
    './',
    'styles.css',
    'manifest.webmanifest',
    'fonts/hanken-grotesk-latin.woff2',
    'icons/favicon.png',
    'icons/icon-192.png',
    'icons/icon-512.png',
    'icons/icon-maskable-512.png',
];

self.addEventListener('install', event => {
    // 'reload' skips the browser's HTTP cache, which could still hold files of the last version
    const requests = FILES.map(file => new Request(file, { cache: 'reload' }));
    event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(requests)));
});

self.addEventListener('activate', event => {
    event.waitUntil(caches.keys().then(names => Promise.all(
        names.filter(name => name.startsWith(PREFIX) && name !== CACHE).map(name => caches.delete(name))
    )));
});

self.addEventListener('fetch', event => {
    const { request } = event;
    if (request.method !== 'GET' || !request.url.startsWith(self.registration.scope)) return;

    event.respondWith((async () => {
        const url = new URL(request.url);
        url.search = ''; // ?debug opens the same page
        url.pathname = url.pathname.replace(/\/index\.html$/, '/');
        const cache = await caches.open(CACHE);
        return await cache.match(url.href) || fetch(request);
    })());
});
