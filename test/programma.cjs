// Prova di «Fuori programma»: gioca dall'inizio alla fine con finali diversi.
// Uso: python3 -m http.server 8123 & node test/programma.cjs [vere] [giro 0-3]
const { chromium } = require('playwright'), solo = /^\d$/.test(process.argv.at(-1)) ? [+process.argv.at(-1)] : [0, 1, 2, 3], vere = process.argv.includes('vere');
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] }), p = await b.newPage({ viewport: { width: 412, height: 860 } }), err = [];
  p.on('pageerror', e => { err.push(e.stack); console.log('PAGINA', e.stack); }); p.on('console', m => { if (m.type() === 'error' && !/404/.test(m.text())) { err.push(m.text()); console.log('ERRORE', m.text()); } });
  await p.goto('http://localhost:8123/#prova'); await p.waitForFunction('window.ok', null, { timeout: 60000 });
  const esito = await p.evaluate(async ([solo, vere]) => {
    const { inizio, finita, finiVisti } = await import('/src/data/storie.js'), R = await import('/src/data/story73.js'), { mira } = await import('/test/mira.js'), Q = await import('/src/cordata.js');
    const { g, S, auto } = window.G, W = g.world, err = new Set(), log = []; localStorage.clear(); auto.on = true; let fine = 0, parole = 0, terza = 0, scontri = []; const vera = g.battle.bind(g), vuole = (x, t) => { if (!x) err.add(t); };
    g.battle = async (id, o) => { scontri.push(id); if (S.party.length !== 3) err.add('squadra in ' + id); return vere ? vera(id, o) : 'win'; }; const te = g.theEnd; g.theEnd = async (...a) => { fine++; if (vere) return; };
    auto.log = (chi, t) => { const s = String(t || ''); parole += (s.match(/[\wàèéìòù']+/g) || []).length; if (/undefined|NaN|\[object/.test(s)) err.add('testo: ' + s); };
    const pausa = ms => new Promise(r => setTimeout(r, ms)), quiete = async () => { for (let i = 0; i < 3000 && W.lock; i++) await pausa(5); };
    const usa = async id => { const p = W.stage.prop(id); if (!p?.act) return err.add('oggetto: ' + id + ' in ' + S.map); if (!mira(W, p)) err.add(id + ' irraggiungibile in ' + S.map); await W.run(p.act.run); await quiete(); };
    // Le scalette: c'è sempre almeno un modo giusto, ognuna delle cose da sapere serve, e con lo zio per primo
    S.flags ||= {}; for (const n of [0, 1, 2]) { const q = R.scaletta(n), L = Q.soluzioni(q); vuole(L.length > 0 && L.every(f => f[0] === 'ubaldoFp'), 'scaletta impossibile: ' + n); for (const r of q.regole) vuole(Q.soluzioni({ ...q, regole: q.regole.filter(x => x !== r) }).length > L.length, 'regola inutile: ' + n + ' ' + r.k); log.push(`scaletta ${n}: ${L.length} modi`); }
    const MAPPE = ['montepicchioFp', 'treFontaneFp', 'salitaFp', 'altariva73Fp'], VAI = ['gong', 'gong', 'gong', 'panche'];
    for (const n of solo) {
      fine = parole = terza = 0; scontri = []; const sba = q => { const s = new Set(Q.soluzioni(q).map(f => f.join())), g = q.gente.map(x => x.id).slice(1), giro = (f, m) => { if (!m.length) { const L = ['ubaldoFp', ...f]; return s.has(L.join()) ? null : L; } for (const k of m) { const r = giro([...f, k], m.filter(x => x !== k)); if (r) return r; } return null; }; return giro([], g); };
      auto.cordata = q => n % 2 ? sba(q) : Q.soluzioni(q)[0]; auto.pick = (q, l) => /ultima scaletta/.test(q) ? (terza = l.length > 2 ? 1 : 0, [2, 0, 1, 1][n]) : 0;
      await inizio(g, 'programma'); await quiete();
      for (let k = 0; k < 4; k++) {
        if (S.map !== MAPPE[k] || R.attoFp() !== k || S.obj !== R.OBIETTIVI73[k]) { err.add(`${n}: atteso ${k}, ${S.map} ${R.attoFp()} ${S.obj}`); break; }
        if (n !== 3) for (const c of Object.keys(R.COSE73[k])) { await usa(c === 'porta73' ? 'carro' : c); if (!R.vistoFp(c)) err.add('non segnata: ' + c); }
        for (const c of R.genteFp(k)) { const e = W.get(c); if (!e?.talk || !mira(W, e)) { err.add('persona: ' + c + ' ' + k); continue; } for (let i = 0; i < 2; i++) { await W.run(e.talk); await quiete(); } }
        await usa(VAI[k]);
      }
      if (fine !== 1) err.add(n + ': fine ' + fine); if (scontri.join() !== 'rimborsoFp,contessaFp,doreFp') err.add(n + ': scontri ' + scontri); if (terza !== (n === 3 ? 0 : 1)) err.add(`${n}: la terza strada ${terza ? 'c\'è' : 'manca'}`); if (!finita('programma') || !finiVisti('programma')[S.flags.finFp]) err.add(n + ': finale non segnato');
      if (S.flags.guaiFp.filter(Boolean).length !== (n % 2 ? 3 : 0)) err.add(n + ': guai ' + S.flags.guaiFp); log.push(`${n}: finale ${S.flags.finFp}, ${parole} parole, ${scontri}`);
    }
    return { log, err: [...err] };
  }, [solo, vere]);
  console.log(esito.log.join('\n')); err.push(...esito.err); console.log(err.length ? 'PROBLEMI\n' + [...new Set(err)].join('\n') : 'Nessun problema'); await b.close(); process.exit(err.length ? 1 : 0);
})();
