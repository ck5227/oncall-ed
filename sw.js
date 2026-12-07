/* On Call: ED — 離線快取(service worker)。
   目的:第二次開啟時不必重新下載;教室網路不穩或斷線時仍能玩(成績單要等有網路才傳得出去)。
   規則:
   - 只處理本站的 GET。成績單後端、Grok 等其他網域的連線完全不經過這裡。
   - 首頁(index.html)一律先問網路,3 秒內沒有回應才用上次存的;所以更新版本後,有網路的人一定拿到新版。
   - 程式與樣式的網址帶有 ?v=版本號,內容不會變,存過就直接用;存新版時順手刪掉同一檔案的舊版。
   - 圖片先用存的,同時在背景更新。 */
const CACHE = 'oced-1';
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (e) => e.waitUntil(
  caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE && k.indexOf('oced-') === 0).map((k) => caches.delete(k)))).then(() => self.clients.claim())
));
const put = async (req, res) => {
  if (!res || !res.ok || res.type !== 'basic') return;
  const c = await caches.open(CACHE); await c.put(req, res);
  const u = new URL(req.url);
  if (u.search) { for (const k of await c.keys()) { const ku = new URL(k.url); if (ku.pathname === u.pathname && ku.search !== u.search) c.delete(k); } }
};
const timeout = (ms) => new Promise((r) => setTimeout(() => r(null), ms));
self.addEventListener('fetch', (e) => {
  const req = e.request; if (req.method !== 'GET') return;
  const u = new URL(req.url); if (u.origin !== self.location.origin) return;
  if (/\/tests\/|\/backend\/|\/docs\/|\/sw\.js$/.test(u.pathname)) return;
  if (req.mode === 'navigate') {
    e.respondWith((async () => {
      const net = fetch(req).then((res) => { e.waitUntil(put(req, res.clone())); return res; }).catch(() => null);
      const first = await Promise.race([net, timeout(3000)]);
      if (first) return first;
      const hit = await caches.match(req, { ignoreSearch: true });
      return hit || (await net) || new Response('離線中,而且這個瀏覽器還沒有存過遊戲。Offline and nothing cached yet.', { status: 503, headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
    })());
    return;
  }
  e.respondWith((async () => {
    const hit = await caches.match(req);
    const net = () => fetch(req).then((res) => { e.waitUntil(put(req, res.clone())); return res; });
    if (hit) { if (!u.search) e.waitUntil(net().catch(() => null)); return hit; }
    return net();
  })());
});
