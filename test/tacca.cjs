// Prova di «Mezza tacca»: gioca dall'inizio alla fine con finali diversi.
// Uso: python3 -m http.server 8123 & node test/tacca.cjs [vere] [giro 0-3]
const { chromium } = require('playwright'), solo = /^\d$/.test(process.argv.at(-1)) ? [+process.argv.at(-1)] : [0, 1, 2, 3], vere = process.argv.includes('vere');
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] }), p = await b.newPage({ viewport: { width: 412, height: 860 } }), err = [];
  p.on('pageerror', e => { err.push(e.stack); console.log('PAGINA', e.stack); }); p.on('console', m => { if (m.type() === 'error' && !/404/.test(m.text())) { err.push(m.text()); console.log('ERRORE', m.text()); } });
  await p.goto('http://localhost:8123/#prova'); await p.waitForFunction('window.ok', null, { timeout: 60000 });
  const esito = await p.evaluate(async ([solo, vere]) => {
    const { inizio, finita, finiVisti } = await import('/src/data/storie.js'), R = await import('/src/data/story72.js'), { mira } = await import('/test/mira.js'), Q = await import('/src/fardire.js');
    const { g, S, auto } = window.G, W = g.world, err = new Set(), log = []; localStorage.clear(); auto.on = true; let fine = 0, parole = 0, terza = 0, scontri = []; const vera = g.battle.bind(g), vuole = (x, t) => { if (!x) err.add(t); };
    g.battle = async (id, o) => { scontri.push(id); if (S.party.length !== (id === 'ponteMt' ? 4 : 3)) err.add('squadra in ' + id); return vere ? vera(id, o) : 'win'; }; const te = g.theEnd; g.theEnd = async (...a) => { fine++; if (vere) return; };
    auto.log = (chi, t) => { const s = String(t || ''); parole += (s.match(/[\wàèéìòù']+/g) || []).length; if (/undefined|NaN|\[object/.test(s)) err.add('testo: ' + s); };
    const pausa = ms => new Promise(r => setTimeout(r, ms)), quiete = async () => { for (let i = 0; i < 3000 && W.lock; i++) await pausa(5); };
    const usa = async id => { const p = W.stage.prop(id); if (!p?.act) return err.add('oggetto: ' + id + ' in ' + S.map); if (!mira(W, p)) err.add(id + ' irraggiungibile in ' + S.map); await W.run(p.act.run); await quiete(); };
    // Chi ha fatto la tacca: con tutti e tre gli indizi resta una persona sola, e nessun indizio è di troppo. Il tenente: la via più corta c'è, e sta nella pazienza
    const I = Object.keys(R.INDIZI72); vuole(R.sospetti72(I).join() === R.VERA, 'gli indizi non portano a una persona sola'); for (const k of I) vuole(R.sospetti72(I.filter(x => x !== k)).length > 1, 'indizio di troppo: ' + k);
    S.flags ||= {}; const q0 = R.COLLOQUIO72(), via = Q.soluzione(q0); vuole(via && via.length <= q0.pazienza - 1 && via.length >= 4, 'colloquio: ' + via); log.push('colloquio: ' + via);
    const MAPPE = ['paese72Mt', 'fienileMt', 'mulinoKMt', 'notte72Mt'], VAI = ['panca', 'cesta', 'cesta', 'panca'];
    for (const n of solo) {
      fine = parole = terza = 0; scontri = []; auto.taccuino = q => [R.VERA, 'nessuno', 'canutoMt', 'bastianoMt'][n]; auto.fardire = q => [Q.soluzione(q), ['neve', 'giovedi', 'camicia'], ['nerio'], ['neve']][n]; auto.pick = (q, l) => /Che cosa dice Orso/.test(q) ? (terza = l.length > 2 ? 1 : 0, Math.min(n, 2) % l.length) : 0;
      await inizio(g, 'tacca'); await quiete();
      for (let k = 0; k < 4; k++) {
        if (S.map !== MAPPE[k] || R.attoMt() !== k || S.obj !== R.OBIETTIVI72[k]) { err.add(`${n}: atteso ${k}, ${S.map} ${R.attoMt()} ${S.obj}`); break; }
        if (n !== 3) for (const c of Object.keys(R.COSE72[k])) { await usa(c); if (!R.vistoMt(c)) err.add('non segnata: ' + c); }
        for (const c of R.genteMt(k)) { const e = W.get(c); if (!e?.talk || !mira(W, e)) { err.add('persona: ' + c + ' ' + k); continue; } for (let i = 0; i < 2; i++) { await W.run(e.talk); await quiete(); } }
        await usa(VAI[k]);
      }
      if (fine !== 1) err.add(n + ': fine ' + fine); if (scontri.join() !== 'cinghialiMt,rissaMt,ponteMt') err.add(n + ': scontri ' + scontri); if (terza !== (n === 3 ? 0 : 1)) err.add(`${n}: la terza strada ${terza ? 'c\'è' : 'manca'}`); if (!finita('tacca') || !finiVisti('tacca')[S.flags.finMt]) err.add(n + ': finale non segnato');
      log.push(`${n}: finale ${S.flags.finMt}, ${parole} parole, ${scontri}`);
    }
    return { log, err: [...err] };
  }, [solo, vere]);
  console.log(esito.log.join('\n')); err.push(...esito.err); console.log(err.length ? 'PROBLEMI\n' + [...new Set(err)].join('\n') : 'Nessun problema'); await b.close(); process.exit(err.length ? 1 : 0);
})();
