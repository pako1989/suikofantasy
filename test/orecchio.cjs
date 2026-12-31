// Prova di «A orecchio»: gioca dall'inizio alla fine con scelte diverse, e controlla i passi da riconoscere e il buio che si apre.
// Uso: python3 -m http.server 8123 & node test/orecchio.cjs [giro 0-3]
const { chromium } = require('playwright'), solo = /^\d$/.test(process.argv.at(-1)) ? [+process.argv.at(-1)] : [0, 1, 2, 3];
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] }), p = await b.newPage({ viewport: { width: 412, height: 860 } }), err = [];
  p.on('pageerror', e => { err.push(e.stack); console.log('PAGINA', e.stack); }); p.on('console', m => { if (m.type() === 'error' && !/404/.test(m.text())) { err.push(m.text()); console.log('ERRORE', m.text()); } });
  await p.goto('http://localhost:8123/#prova'); await p.waitForFunction('window.ok', null, { timeout: 60000 });
  const esito = await p.evaluate(async solo => {
    const { inizio, finita, finiVisti } = await import('/src/data/storie.js'), R = await import('/src/data/story60.js'), A = await import('/src/andatura.js'), { mira } = await import('/test/mira.js'), st = await import('/src/state.js');
    const { g, S, auto, MAPS, ui } = window.G, W = g.world, err = new Set(), log = [], T = 16; localStorage.clear(); auto.on = true; g.battle = async id => { err.add('scontro ' + id); return 'win'; }; let fine = 0, parole = 0, detto = ''; g.theEnd = async () => { fine++; };
    auto.log = (chi, t) => { const s = String(t || ''); parole += (s.match(/[\wàèéìòù']+/g) || []).length; detto += s + '\n'; if (/undefined|NaN|\[object|\$\{/.test(s)) err.add('testo rotto: ' + s.slice(0, 70)); }; const sleep = ms => new Promise(r => setTimeout(r, ms)), quiete = async () => { for (let i = 0; W.lock && i < 900; i++) await sleep(5); if (W.lock) err.add('bloccato: ' + S.map + ' ' + S.obj); };
    const usa = async id => { const p = W.stage.prop(id); if (!p?.act) return err.add('oggetto: ' + id + ' in ' + S.map); if (!mira(W, p)) err.add(id + ' irraggiungibile in ' + S.map); await W.run(p.act.run); await quiete(); }, parla = async id => { const e = W.get(id); if (!e?.talk) return err.add('persona: ' + id + ' in ' + S.map); if (!mira(W, e)) err.add(id + ' irraggiungibile in ' + S.map); await W.run(e.talk); await quiete(); };
    // I passi: le impronte sono tutte diverse, una sola è quella giusta, e ogni errore ha la sua spiegazione
    for (const q of R.ANDATURE) { const K = Object.keys(q.gente), I = K.map(k => A.impronta(q.gente[k].p)); if (new Set(I).size !== I.length) err.add(q.titolo + ': impronte uguali'); const buone = K.filter(k => A.riconosce(q, k)); if (buone.join() !== q.chi) err.add(q.titolo + ': ' + buone.join()); for (const k of K) if (k !== q.chi && !q.no[k]) err.add(q.titolo + ': manca il perché di ' + k); if (/[^lPsk.]/.test(q.p + K.map(k => q.gente[k].p).join(''))) err.add(q.titolo + ': passo sconosciuto'); }
    // [cosa detta, finale, si ascolta tutto, errori nei passi]
    const V = [[0, 0, 1, 0], [1, 1, 1, 1], [0, 2, 0, 2], [1, 0, 0, 0]], MOSSE = ['letto60', 'porta60', 'casa60', 'cancello60', 'cancello60', 'fontana', 'chiodo60', 'porta60'], MAPPE = ['casaAo', 'casaNAo', 'corteAo', 'corteNAo', 'piazzaAo', 'piazzaNAo', 'ponteAo', 'casaFAo'];
    for (const n of solo) {
      const v = V[n]; fine = parole = 0; detto = ''; auto.andatura = () => v[3]; auto.pick = (q, l) => /pennino/.test(q || '') ? v[0] : /due dita/.test(q || '') ? v[1] : 0;
      await inizio(g, 'orecchio'); await quiete();
      for (let k = 0; k < 8; k++) {
        if (S.map !== MAPPE[k] || R.attoAo() !== k) { err.add(`${n}: atteso ${MAPPE[k]}, si è in ${S.map} (${R.attoAo()})`); break; } if (S.obj !== R.OBIETTIVI60[k]) err.add('obiettivo: ' + S.obj);
        if (v[2]) { for (const c of Object.keys(R.COSE60[k])) { await usa(c); if (!R.vistoAo(c)) err.add('non segnata: ' + c); } } for (const c of Object.keys(R.GENTE60[k])) { await parla(c); await parla(c); }
        await usa(MOSSE[k]);
      }
      if (fine !== 1) err.add(n + ': fine ' + fine); if (!finita('orecchio') || !finiVisti('orecchio')[v[1]]) err.add(n + ': finale non segnato'); if (S.flags.dettaAo !== v[0]) err.add('dettatura'); if (/Non aspettarmi», mi hai detto/.test(detto) !== !!v[0]) err.add('la lettera sulla tomba non è quella dettata');
      log.push(`${n}: finale ${v[1]}, ${parole} parole`);
    }
    // Il buio: si apre dove c'è un rumore, e resta chiuso altrove
    auto.on = false; delete auto.andatura; const E = await import('/src/orecchi.js'); E.vista(1); S.storia = 'orecchio'; S.flags = {}; g.mode = 'world'; W.lock = 0; g.r.post.fade[3] = 0; W.enter('casaAo', 5, 8.4, 'right', true); for (let i = 0; i < 25; i++) { const f = W.inquadra(W.focus(), .2); W.cam.x = f[0]; W.cam.y = f[1]; } g.tick(0, true); await sleep(300); const c = document.querySelector('#orecchi'); if (!c) err.add('manca il buio'); else {
      const al = (x, y) => { const s = g.r.toScreen(x, y, 8), d = c.getContext('2d').getImageData(Math.round(s[0] / 2), Math.round(s[1] / 2), 1, 1).data; return d[3]; }, h = W.hero; if (al(h.x, h.y) > 170) err.add('chi guida non si vede'); const X = h.x + 64, Y = h.y; let min = 255; const lontano = al(h.x, h.y + 90); if (lontano < 200) err.add('troppa luce lontano: ' + lontano); E.batti(); for (let i = 0; i < 25; i++) { await sleep(60); min = Math.min(min, al(X, Y)); } if (min > 200) err.add('il bastone non apre il buio: ' + min); if (!document.querySelector('#batti')) err.add('manca il pulsante'); E.vista(0); await sleep(200); if (al(h.x, h.y + 90)) err.add('alla luce resta buio'); }
    S.storia = null; await sleep(120); if (document.querySelector('#orecchi') || document.querySelector('#batti')) err.add('il buio resta fuori dalla storia');
    return { log, err: [...err] };
  }, solo);
  console.log(esito.log.join('\n')); err.push(...esito.err); console.log(err.length ? 'PROBLEMI\n' + [...new Set(err)].join('\n') : 'Nessun problema'); await b.close(); process.exit(err.length ? 1 : 0);
})();
