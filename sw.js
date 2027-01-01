// Funzionamento senza rete, e avvio immediato: il codice di una versione si scarica tutto insieme, poi si usa sempre la copia.
// Una versione nuova si prepara di nascosto e aspetta: subentra al prossimo avvio, o quando si tocca «Aggiorna» nel titolo (src/rete.js). Così non si mescolano mai file di versioni diverse.
// Ritratti, quadri e musiche: prima la copia, restano fra una versione e l'altra e si rinnovano una volta per versione.
const V = '0.202.0', C = 'suikofantasy-' + V, MEDIA = 'suikofantasy-media', grande = u => /\/(ritratti|quadri|audio)\//.test(new URL(u).pathname);
const segno = u => new URL('_rinnovati' + new URL(u).pathname, registration.scope).href; // file grandi già richiesti con questa versione
// Parte dalla pagina e segue gli import: qualunque file manchi, la versione nuova non si installa e resta quella di prima
async function prepara() {
  const c = await caches.open(C), base = registration.scope, visti = new Set(), Q = []; const agg = u => { if (!visti.has(u)) { visti.add(u); Q.push(u); } }; let attivi = 0;
  for (const u of ['./', 'index.html', 'manifest.webmanifest', 'icona-192.png', 'icona-512.png', 'css/stile.css', 'src/main.js']) agg(new URL(u, base).href);
  const uno = async u => {
    const r = await fetch(u, { cache: 'no-cache' }); if (r.status !== 200) throw Error(`${u}: ${r.status}`); const t = /\.js$/.test(u) && await r.clone().text(); await c.put(u, r);
    if (t) for (const m of t.matchAll(/(?:\bfrom|\bimport)\s*\(?\s*'(\.[^']+\.js)'/g)) agg(new URL(m[1], u).href);
    if (/\/src\/version\.js$/.test(u) && !t.includes(`'${V}'`)) throw Error('pubblicazione non ancora completa');
  };
  await new Promise((si, no) => { const via = () => { if (!Q.length && !attivi) si(); while (Q.length && attivi < 8) { attivi++; uno(Q.shift()).then(() => { attivi--; via(); }, no); } }; via(); });
}
self.addEventListener('install', e => e.waitUntil(prepara().catch(async x => { await caches.delete(C); throw x; })));
self.addEventListener('message', e => { if (e.data === 'passa') self.skipWaiting(); else if (e.data === 'versione') e.ports[0]?.postMessage(V); });
self.addEventListener('activate', e => e.waitUntil((async () => {
  const m = await caches.open(MEDIA); if (!await (await caches.open(C)).match('src/main.js')) await prepara().catch(() => {}); // le pagine fino alla 0.50.1 cancellavano le copie altrui
  for (const n of await caches.keys()) if (n.startsWith('suikofantasy-') && n !== C && n !== MEDIA) {
    const v = await caches.open(n); for (const q of await v.keys()) if (grande(q.url) && !/_rinnovati/.test(q.url) && !await m.match(q)) { const r = await v.match(q); if (r) await m.put(q, r); }
    await caches.delete(n);
  }
  await self.clients.claim();
})()));
self.addEventListener('fetch', e => {
  const q = e.request; if (q.method !== 'GET' || new URL(q.url).origin !== location.origin) return;
  const M = grande(q.url);
  const rete = async () => { const r = await fetch(q); if (r.status === 200) { const c = r.clone(); e.waitUntil((async () => { await (await caches.open(M ? MEDIA : C)).put(q, c); if (M) await (await caches.open(C)).put(segno(q.url), new Response('')); })().catch(() => {})); } return r; };
  e.respondWith((async () => {
    const r = await (await caches.open(M ? MEDIA : C)).match(q, { ignoreSearch: true }); if (!r) return rete();
    if (M) e.waitUntil((async () => { if (!await (await caches.open(C)).match(segno(q.url))) await (await rete()).arrayBuffer(); })().catch(() => {}));
    return r;
  })());
});
