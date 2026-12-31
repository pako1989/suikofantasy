// Prova di «Sette giorni di polvere»: gioca dall'inizio alla fine con finali diversi, e controlla la corsa dei carri (src/corsa.js).
// Uso: python3 -m http.server 8123 & node test/polvere.cjs [vere] [giro 0-3]
const { chromium } = require('playwright'), solo = /^\d$/.test(process.argv.at(-1)) ? [+process.argv.at(-1)] : [0, 1, 2, 3], vere = process.argv.includes('vere');
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] }), p = await b.newPage({ viewport: { width: 412, height: 860 } }), err = [];
  p.on('pageerror', e => { err.push(e.stack); console.log('PAGINA', e.stack); }); p.on('console', m => { if (m.type() === 'error' && !/404/.test(m.text())) { err.push(m.text()); console.log('ERRORE', m.text()); } });
  await p.goto('http://localhost:8123/#prova'); await p.waitForFunction('window.ok', null, { timeout: 60000 });
  const esito = await p.evaluate(async ([solo, vere]) => {
    const { inizio, finita, finiVisti } = await import('/src/data/storie.js'), R = await import('/src/data/story71.js'), { mira } = await import('/test/mira.js'), Q = await import('/src/corsa.js');
    const { g, S, auto } = window.G, W = g.world, err = new Set(), log = []; localStorage.clear(); auto.on = true; let fine = 0, parole = 0, terza = 0, scontri = []; const vera = g.battle.bind(g), vuole = (x, t) => { if (!x) err.add(t); };
    g.battle = async (id, o) => { scontri.push(id); if (S.party.length !== (id === 'renierSg' ? 4 : 3)) err.add('squadra in ' + id); return vere ? vera(id, o) : 'win'; }; const te = g.theEnd; g.theEnd = async (...a) => { fine++; if (vere) return; };
    auto.log = (chi, t) => { const s = String(t || ''); parole += (s.match(/[\wàèéìòù']+/g) || []).length; if (/undefined|NaN|\[object/.test(s)) err.add('testo: ' + s); };
    const pausa = ms => new Promise(r => setTimeout(r, ms)), quiete = async () => { for (let i = 0; i < 3000 && W.lock; i++) await pausa(5); };
    const usa = async id => { const p = W.stage.prop(id); if (!p?.act) return err.add('oggetto: ' + id + ' in ' + S.map); if (!mira(W, p)) err.add(id + ' irraggiungibile in ' + S.map); await W.run(p.act.run); await quiete(); };
    // La corsa: ogni strada ha una via senza buche, i pezzi giusti contano, e da ultimi non si viene raggiunti
    if (!vere) {
      const TP = [...R.TAPPE71, { titolo: 'settima', ...R.FINALE71 }];
      TP.forEach((t, i) => {
        const q = { ...t, n: 230, rivali: R.RIVALI71.map(r => ({ ...r, rango: r.sa })) }, s = Q.strada(q); for (let x = 0; x < 230; x++) if (s.every(l => l[x] === 'b')) err.add(`${t.titolo}: buche su tutta la strada`); vuole(JSON.stringify(s) === JSON.stringify(Q.strada(q)), 'la strada cambia ogni volta');
        const L = Q.adatti(s, R.HO[Math.min(i, 2)]), M = o => L.map(m => o.reduce((a, k) => a + Q.prova(q, m, k).posto, 0) / o.length), P = M([.6, .8, 1]), h = P.length >> 1, me = l => l.reduce((a, b) => a + b, 0) / l.length; log.push(`${t.titolo}: ${JSON.stringify(Object.fromEntries(Object.entries(Q.quote(s)).map(([k, v]) => [k, +v.toFixed(2)])))} · migliori ${P.slice(0, 3).map(v => v.toFixed(1))}, peggiori ${P.slice(-3).map(v => v.toFixed(1))}, ${Q.prova(q, L[0], .9).t.toFixed(0)}-${Q.prova(q, L.at(-1), .9).t.toFixed(0)} s`);
        vuole(P[0] <= 3.4, `${t.titolo}: con i pezzi giusti si arriva ${P[0]}`); vuole(me(P.slice(-h)) > me(P.slice(0, h)) + 1.2, `${t.titolo}: i pezzi non contano`);
      });
      const q = { ...R.FINALE71, n: 230, rivali: R.RIVALI71.slice(0, 6).map(r => ({ ...r, rango: r.sa })) }, u = Q.prova(q, ['rigate', 'rinforzato', 'muli'], .6), l = Q.prova(q, ['rigate', 'rinforzato', 'muli'], .6, () => 1), sc = 237 / R.SCOPA71; log.push(`da ultima: ${u.t.toFixed(0)} s (${u.posto}°), sempre piano ${l.t.toFixed(0)} s, chi chiude arriva in ${sc.toFixed(0)} s`); vuole(u.posto === 7 && u.t < sc - 4, 'da ultima non ci si riesce'); vuole(l.t > sc, 'chi chiude la corsa non raggiunge mai nessuno');
    }
    const MAPPE = ['borgo71Sg', 'acquatortaSg', 'piediSg', 'fontaseccaSg'], VAI = ['carro', 'carro', 'carro', 'fuoco'];
    for (const n of solo) {
      fine = parole = terza = 0; scontri = []; const corse = []; auto.corsa = q => { corse.push(q.titolo); return q.ultimo ? 7 : [1, 7, 3, 5][n]; }; auto.pick = (q, l) => /l'ultima tappa/.test(q) ? (terza = l.length > 2 ? 1 : 0, Math.min(n, 2) % l.length) : 0;
      await inizio(g, 'polvere'); await quiete();
      for (let k = 0; k < 4; k++) {
        if (S.map !== MAPPE[k] || R.attoSg() !== k || S.obj !== R.OBIETTIVI71[k]) { err.add(`${n}: atteso ${k}, ${S.map} ${R.attoSg()} ${S.obj}`); break; }
        if (n !== 3) for (const c of Object.keys(R.COSE71[k])) { await usa(c); if (!R.vistoSg(c)) err.add('non segnata: ' + c); }
        for (const c of R.genteSg(k)) { const e = W.get(c); if (!e?.talk || !mira(W, e)) { err.add('persona: ' + c + ' ' + k); continue; } for (let i = 0; i < 2; i++) { await W.run(e.talk); await quiete(); } }
        await usa(VAI[k]);
      }
      if (fine !== 1) err.add(n + ': fine ' + fine); if (scontri.join() !== 'zanniSg,sellaSg,renierSg') err.add(n + ': scontri ' + scontri); if (terza !== (n === 3 ? 0 : 1)) err.add(`${n}: la terza strada ${terza ? 'c\'è' : 'manca'}`); if (!finita('polvere') || !finiVisti('polvere')[S.flags.finSg]) err.add(n + ': finale non segnato'); if (corse.length !== (n === 2 ? 3 : 4)) err.add(`${n}: corse ${corse}`);
      log.push(`${n}: finale ${S.flags.finSg}, ${parole} parole, arrivi ${R.postiSg()}, ${scontri}`);
    }
    return { log, err: [...err] };
  }, [solo, vere]);
  console.log(esito.log.join('\n')); err.push(...esito.err); console.log(err.length ? 'PROBLEMI\n' + [...new Set(err)].join('\n') : 'Nessun problema'); await b.close(); process.exit(err.length ? 1 : 0);
})();
