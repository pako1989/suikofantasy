// Prova di «Ferro dolce»: gioca dall'inizio alla fine con finali diversi.
// Uso: python3 -m http.server 8123 & node test/ferro.cjs [vere] [giro 0-3]
const { chromium } = require('playwright'), solo = /^\d$/.test(process.argv.at(-1)) ? [+process.argv.at(-1)] : [0, 1, 2, 3], vere = process.argv.includes('vere');
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] }), p = await b.newPage({ viewport: { width: 412, height: 860 } }), err = [];
  p.on('pageerror', e => { err.push(e.stack); console.log('PAGINA', e.stack); }); p.on('console', m => { if (m.type() === 'error' && !/404/.test(m.text())) { err.push(m.text()); console.log('ERRORE', m.text()); } });
  await p.goto('http://localhost:8123/#prova'); await p.waitForFunction('window.ok', null, { timeout: 60000 });
  const esito = await p.evaluate(async ([solo, vere]) => {
    const { inizio, finita, finiVisti } = await import('/src/data/storie.js'), R = await import('/src/data/story74.js'), G = await import('/src/governo.js'), { mira } = await import('/test/mira.js');
    const { g, S, auto } = window.G, W = g.world, err = new Set(), log = []; localStorage.clear(); auto.on = true; let fine = 0, parole = 0, terza = 0, scontri = []; const vera = g.battle.bind(g), vuole = (x, t) => { if (!x) err.add(t); };
    g.battle = async (id, o) => { scontri.push(id); if (S.party.length !== 3) err.add('squadra in ' + id); return vere ? vera(id, o) : 'win'; }; g.theEnd = async () => { fine++; };
    auto.log = (chi, t) => { const s = String(t || ''); parole += (s.match(/[\wàèéìòù']+/g) || []).length; if (/undefined|NaN|\[object/.test(s)) err.add('testo: ' + s); };
    const pausa = ms => new Promise(r => setTimeout(r, ms)), quiete = async () => { for (let i = 0; i < 3000 && W.lock; i++) await pausa(5); };
    const usa = async id => { const p = W.stage.prop(id); if (!p?.act) return err.add('oggetto: ' + id + ' in ' + S.map); if (!mira(W, p)) err.add(id + ' irraggiungibile in ' + S.map); await W.run(p.act.run); await quiete(); };
    // I tre ferri: la strada buona c'è, chiede qualche mossa, e avanza un po' di caldo. Le figure dicono a parole quello che si vede
    R.FERRI.forEach((q, i) => { const via = G.soluzione({ d: q.d, p: q.p, v: q.v, mosse: q.mosse, secchi: q.secchi }); vuole(via && via.length >= 4 && via.length <= q.mosse - 1, `ferro ${i}: ${via}`); log.push(`ferro ${i}: ${via}`); });
    const viste = new Set(); for (let p = 0; p < 4; p++) for (let v = 0; v < 3; v++) viste.add(R.ferro({ p, v }).match(/aria-label="([^"]+)"/)[1]); vuole(viste.size === 12, 'figure uguali'); vuole(Object.values(R.FRASI74).filter(q => q.v).length === 3, 'frasi vere');
    const MAPPE = ['fucina74Fd', 'piazza74Fd', 'sera74Fd', 'buio74Fd'], VAI = ['banco', 'stufa74', 'sedia', 'incudine74'];
    for (const n of solo) {
      fine = parole = terza = 0; scontri = []; auto.governo = () => ['mano', 'corda', 'libero', 'mano'][n]; auto.discorso = (T, m) => n === 2 ? T.filter(k => R.FRASI74[k].v) : n === 1 ? T.filter(k => !R.FRASI74[k].v) : T.slice(0, m); auto.pick = (q, l) => /prende il fuoco Mina/.test(q) ? (terza = l.length > 2 ? 1 : 0, Math.min(n, 2) % l.length) : 0;
      await inizio(g, 'ferro'); await quiete();
      for (let k = 0; k < 4; k++) {
        if (S.map !== MAPPE[k] || R.attoFd() !== k || S.obj !== R.OBIETTIVI74[k]) { err.add(`${n}: atteso ${k}, ${S.map} ${R.attoFd()} ${S.obj}`); break; }
        if (n !== 3) for (const c of Object.keys(R.COSE74[k])) { await usa(c); if (!R.vistoFd(c)) err.add('non segnata: ' + c); }
        for (const c of R.genteFd(k)) { const e = W.get(c); if (!e?.talk || !mira(W, e)) { err.add('persona: ' + c + ' ' + k); continue; } for (let i = 0; i < 2; i++) { await W.run(e.talk); await quiete(); } }
        await usa(VAI[k]);
      }
      if (fine !== 1) err.add(n + ': fine ' + fine); if (scontri.join() !== 'lupiFd,stufaFd') err.add(n + ': scontri ' + scontri); if (terza !== (n === 3 ? 0 : 1)) err.add(`${n}: la terza strada ${terza ? 'c\'è' : 'manca'}`); if (!finita('ferro') || !finiVisti('ferro')[S.flags.finFd]) err.add(n + ': finale non segnato'); if (S.flags.dettoFd !== [1, 0, 2, 1][n]) err.add(`${n}: detto ${S.flags.dettoFd}`);
      log.push(`${n}: finale ${S.flags.finFd}, ${parole} parole, ${scontri}`);
    }
    return { log, err: [...err] };
  }, [solo, vere]);
  console.log(esito.log.join('\n')); err.push(...esito.err); console.log(err.length ? 'PROBLEMI\n' + [...new Set(err)].join('\n') : 'Nessun problema'); await b.close(); process.exit(err.length ? 1 : 0);
})();
