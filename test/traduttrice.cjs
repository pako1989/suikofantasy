// Prova di «La traduttrice»: gioca dall'inizio alla fine traducendo in modi diversi, e controlla che le conseguenze vadano d'accordo con quello che si è detto.
// Uso: python3 -m http.server 8123 & node test/traduttrice.cjs [giro 0-4]
const { chromium } = require('playwright'), solo = /^\d$/.test(process.argv.at(-1)) ? [+process.argv.at(-1)] : [0, 1, 2, 3, 4];
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] }), p = await b.newPage({ viewport: { width: 412, height: 860 } }), err = [];
  p.on('pageerror', e => { err.push(e.stack); console.log('PAGINA', e.stack); }); p.on('console', m => { if (m.type() === 'error' && !/404/.test(m.text())) { err.push(m.text()); console.log('ERRORE', m.text()); } });
  await p.goto('http://localhost:8123/#prova'); await p.waitForFunction('window.ok', null, { timeout: 60000 });
  const esito = await p.evaluate(async solo => {
    const { inizio, finita, finiVisti } = await import('/src/data/storie.js'), R = await import('/src/data/story62.js'), A = await import('/src/traduci.js'), { mira } = await import('/test/mira.js');
    const { g, S, auto } = window.G, W = g.world, err = new Set(), log = []; localStorage.clear(); auto.on = true; g.battle = async id => { err.add('scontro ' + id); return 'win'; }; let fine = 0, parole = 0, detto = '', terza = 0; g.theEnd = async () => { fine++; };
    auto.log = (chi, t) => { const s = String(t || ''); parole += (s.match(/[\wàèéìòù']+/g) || []).length; detto += s + '\n'; if (/undefined|NaN|\[object|\$\{|=>/.test(s)) err.add('testo rotto: ' + s.slice(0, 70)); }; const sleep = ms => new Promise(r => setTimeout(r, ms)), quiete = async () => { for (let i = 0; W.lock && i < 900; i++) await sleep(5); if (W.lock) err.add('bloccato: ' + S.map + ' ' + S.obj); };
    const usa = async id => { const p = W.stage.prop(id); if (!p?.act) return err.add('oggetto: ' + id + ' in ' + S.map); if (!mira(W, p)) err.add(id + ' irraggiungibile in ' + S.map); await W.run(p.act.run); await quiete(); }, parla = async id => { const e = W.get(id); if (!e?.talk) return err.add('persona: ' + id + ' in ' + S.map); if (!mira(W, e)) err.add(id + ' irraggiungibile in ' + S.map); await W.run(e.talk); await quiete(); };
    for (const [k, q] of Object.entries(R.FRASI62)) for (const x of q.pezzi) if (x.length !== 3 || new Set(x).size !== 3) err.add('pezzi di ' + k);
    if ([[0, 0, 0], [0, 0, 1], [1, 1, 0], [2, 2, 0], [1, 2, 1], [2, 1, 2]].map(v => A.tono(v)).join() !== '0,0,1,2,1,2') err.add('il tono non torna');
    // [versione scelta il primo giorno, il secondo, il terzo, finale, il terzo finale c'è?]
    const V = [[0, 0, 0, 2, 1], [1, 1, 1, 0, 0], [2, 2, 2, 1, 0], [0, 2, 2, 2, 1], [1, 0, 0, 0, 1]], G = { pane: 0, paura: 0, nostri: 1, nomi: 1, errore: 2 }, MOSSE = ['tavolo', 'camera', 'tavolo', 'stalla', 'tavolo'], MAPPE = ['doganaTr', 'doganaSTr', 'doganaBTr', 'cortileNTr', 'doganaCTr'];
    for (const n of solo) {
      const v = V[n]; fine = parole = 0; detto = ''; terza = 0; auto.traduci = q => { const k = Object.keys(R.FRASI62).find(k => R.FRASI62[k] === q); return q.pezzi.map(() => v[G[k]]); }; auto.pick = (q, l) => { if (!/Che cosa fa Vanda/.test(q || '')) return 0; terza = l.length > 2 ? 1 : 0; return v[3]; };
      await inizio(g, 'traduttrice'); await quiete();
      for (let k = 0; k < 5; k++) {
        if (S.map !== MAPPE[k] || R.attoTr() !== k) { err.add(`${n}: atteso ${MAPPE[k]}, si è in ${S.map} (${R.attoTr()})`); break; } if (S.obj !== R.OBIETTIVI62[k]) err.add('obiettivo: ' + S.obj);
        if (n !== 1) for (const c of Object.keys(R.COSE62[k])) { await usa(c); if (!R.vistoTr(c)) err.add('non segnata: ' + c); } for (const c of Object.keys(R.GENTE62[k])) { await parla(c); await parla(c); }
        await usa(MOSSE[k]);
      }
      if (fine !== 1) err.add(n + ': fine ' + fine); if (terza !== v[4]) err.add(`${n}: la terza risposta ${terza ? 'c\'è' : 'manca'}`); if (R.tonoTr(0) !== v[0] || R.tonoTr(1) !== v[1]) err.add(n + ': tono ' + S.flags.tonoTr); if (!finita('traduttrice') || !finiVisti('traduttrice')[v[3]]) err.add(n + ': finale non segnato');
      if (/bel posto». Lo sottolinea/.test(detto) !== (v[1] === 1)) err.add(n + ': il bel posto'); if (/Il quaderno è vuoto/.test(detto) !== !(v[0] || v[1])) err.add(n + ': il quaderno di Timo');
      log.push(`${n}: finale ${v[3]}, ${parole} parole`);
    }
    return { log, err: [...err] };
  }, solo);
  console.log(esito.log.join('\n')); err.push(...esito.err); console.log(err.length ? 'PROBLEMI\n' + [...new Set(err)].join('\n') : 'Nessun problema'); await b.close(); process.exit(err.length ? 1 : 0);
})();
