// Prova di «Il Gioco dell'Oca del Conte»: gioca dall'inizio alla fine con finali diversi, e controlla i tabelloni: una sola fila di dadi per ognuno, e la schermata giocata davvero.
// Uso: python3 -m http.server 8123 & node test/oca.cjs [vere] [giro 0-2]
const { chromium } = require('playwright'), solo = /^\d$/.test(process.argv.at(-1)) ? [+process.argv.at(-1)] : [0, 1, 2], vere = process.argv.includes('vere');
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] }), p = await b.newPage({ viewport: { width: 412, height: 860 } }), err = [];
  p.on('pageerror', e => { err.push(e.stack); console.log('PAGINA', e.stack); }); p.on('console', m => { if (m.type() === 'error' && !/404/.test(m.text())) { err.push(m.text()); console.log('ERRORE', m.text()); } });
  await p.goto('http://localhost:8123/#prova'); await p.waitForFunction('window.ok', null, { timeout: 60000 });
  const esito = await p.evaluate(async ([solo, vere]) => {
    const { inizio, finita, finiVisti } = await import('/src/data/storie.js'), R = await import('/src/data/story68.js'), { mira } = await import('/test/mira.js'), O = await import('/src/oca.js');
    const { g, S, auto } = window.G, W = g.world, err = new Set(), log = []; localStorage.clear(); auto.on = true; let fine = 0, parole = 0, terza = 0, scontri = []; const vera = g.battle.bind(g);
    for (const q of R.TAVOLI) {
      const s = O.soluzioni(q); if (s.length !== 1) err.add(`${q.titolo}: ${s.length} soluzioni`); if (q.dadi.some(n => n < 1 || n > 6)) err.add(q.titolo + ': dado');
      for (const [n, c] of Object.entries(q.cas)) if (+n <= q.da || +n >= q.a || c[1] !== undefined && (c[0] === 'ponte' ? c[1] <= +n || c[1] >= q.a : c[1] >= +n || c[1] < q.da) || q.cas[c[1]]) err.add(`${q.titolo}: casella ${n}`);
      // Ogni segno deve contare: senza, la fila giusta non sarebbe più quella
      for (const n of Object.keys(q.cas)) { const cas = { ...q.cas }; delete cas[n]; if (O.soluzioni({ ...q, cas }).join() === s.join()) log.push(`(${q.titolo}: la casella ${n} è solo da evitare)`); }
    }
    g.battle = async (id, o) => { scontri.push(id); if (S.party.length !== { pedineOc: 2, sedieOc: 3, dadoOc: 3 }[id] || !S.party.includes('zelindaOc')) err.add('squadra in ' + id + ': ' + S.party); return vere ? vera(id, o) : 'win'; }; g.theEnd = async () => { fine++; };
    auto.log = (chi, t) => { const s = String(t || ''); parole += (s.match(/[\wàèéìòù']+/g) || []).length; if (/undefined|NaN|\[object|\$\{|=>/.test(s)) err.add('testo rotto: ' + s.slice(0, 70)); }; const sleep = ms => new Promise(r => setTimeout(r, ms)), quiete = async () => { for (let i = 0; W.lock && i < (vere ? 60000 : 900); i++) await sleep(5); if (W.lock) err.add('bloccato: ' + S.map + ' ' + S.obj); };
    const usa = async id => { const p = W.stage.prop(id); if (!p?.act) return err.add('oggetto: ' + id + ' in ' + S.map); if (!mira(W, p)) err.add(id + ' irraggiungibile in ' + S.map); await W.run(p.act.run); await quiete(); };
    const MAPPE = ['villaOc', 'stazioneOc', 'locandaOc', 'mareOc', 'sedieOc', 'cucinaOc'], VAI = ['uno', 'treno', 'scala', 'secchio', 'cartellino', 'piatti'];
    for (const n of solo) {
      fine = parole = terza = 0; scontri = []; let resta = 1; auto.oca = () => n; auto.pick = (q, l) => /delle attese/.test(q) ? (terza = l.length > 2 ? 1 : 0, n) : resta && l[1] === 'Non ancora' ? 1 : 0;
      await inizio(g, 'oca'); await quiete();
      for (let k = 0; k < 6; k++) {
        if (S.map !== MAPPE[k] || R.attoOc() !== k || S.obj !== R.OBIETTIVI68[k]) { err.add(`${n}: atteso ${k}, ${S.map} ${R.attoOc()} ${S.obj}`); break; }
        if (S.party.join() !== 'zelindaOc') err.add('gira in ' + S.party); if (k === 3) { resta = 0; await usa(VAI[k]); await usa(VAI[k]); if (R.attoOc() !== 3) err.add('il pozzo si lascia senza regola'); }
        resta = 1; for (const c of Object.keys(R.COSE68[k])) if (n !== 1 || c === 'regolamento') { await usa(c); if (!R.vistoOc(c)) err.add('non segnata: ' + c); }
        if (n !== 1) for (const c of Object.keys(R.GENTE68[k])) for (let i = 0; i < (c === 'settimiaOc' ? 1 : 2); i++) { const e = W.get(c); if (!e?.talk || !mira(W, e)) { err.add('persona: ' + c + ' ' + k); break; } await W.run(e.talk); await quiete(); if (c === 'settimiaOc' && W.get(c)) err.add('resta'); }
        resta = 0; await usa(VAI[k]);
      }
      if (fine !== 1) err.add(n + ': fine ' + fine); if (scontri.join() !== 'pedineOc,sedieOc,dadoOc') err.add(n + ': scontri ' + scontri); if (terza !== (n === 1 ? 0 : 1)) err.add(`${n}: la terza risposta ${terza ? 'c\'è' : 'manca'}`); if (!finita('oca') || !finiVisti('oca')[n]) err.add(n + ': finale non segnato'); if (S.flags.dadiOc?.join() !== Array(4).fill([2, 1, 1][n]).join()) err.add('dadi: ' + S.flags.dadiOc);
      log.push(`${n}: ${parole} parole, ${scontri}`);
    }
    // La schermata, con i dadi veri: prima una mossa a caso e «Ricomincia», poi la fila giusta
    auto.on = false; const q = R.TAVOLI[1], fatto = O.oca(q), el = () => document.querySelector('#tavoloca'), tocca = async v => { const b = [...el().querySelectorAll('.dadi button')].find(x => x.getAttribute('aria-label') === 'Avanti di ' + v); if (!b) return err.add('manca il dado ' + v); b.click(); for (let i = 0; i < 400 && el().querySelector('.speso'); i++) await sleep(30); };
    await tocca(1); el().querySelector('.daccapo').click(); for (const v of O.soluzioni(q)[0]) await tocca(+v); if (!el().classList.contains('fatta')) err.add('schermata: ' + el().querySelector('.dice').textContent); else { el().querySelector('.daccapo').click(); const r = await fatto; if (r.v !== 1 || r.errori !== 1 || el()) err.add('esito ' + JSON.stringify(r)); }
    return { log, err: [...err] };
  }, [solo, vere]);
  console.log(esito.log.join('\n')); err.push(...esito.err); console.log(err.length ? 'PROBLEMI\n' + [...new Set(err)].join('\n') : 'Nessun problema'); await b.close(); process.exit(err.length ? 1 : 0);
})();
