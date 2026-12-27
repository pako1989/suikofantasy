// Funzionamento senza rete. Codice: prima la rete, poi la copia salvata. Ritratti, quadri e musiche: prima la copia, che si rinnova da sola, e restano fra una versione e l'altra.
const C = 'suikofantasy-0.47.0', MEDIA = 'suikofantasy-media', grande = u => /\/(ritratti|quadri|audio)\//.test(new URL(u).pathname);
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil((async () => {
  const m = await caches.open(MEDIA);
  for (const n of await caches.keys()) if (n.startsWith('suikofantasy-') && n !== C && n !== MEDIA) {
    const v = await caches.open(n); for (const q of await v.keys()) if (grande(q.url) && !await m.match(q)) { const r = await v.match(q); if (r) await m.put(q, r); }
    await caches.delete(n);
  }
  await self.clients.claim();
})()));
self.addEventListener('fetch', e => {
  const q = e.request; if (q.method !== 'GET' || new URL(q.url).origin !== location.origin) return;
  const M = grande(q.url), rete = fetch(q).then(r => { if (r.status === 200) { const c = r.clone(); e.waitUntil(caches.open(M ? MEDIA : C).then(k => k.put(q, c)).catch(() => {})); } return r; });
  const copia = async () => await (await caches.open(M ? MEDIA : C)).match(q, { ignoreSearch: true }) || caches.match(q, { ignoreSearch: true });
  if (!M) { e.respondWith(rete.catch(async x => await copia() || Promise.reject(x))); return; }
  rete.catch(() => {}); e.waitUntil(rete.catch(() => {})); e.respondWith(copia().then(r => r || rete));
});
