// Prova di «Non correre»: gioca dall'inizio alla fine con finali diversi, e controlla la ricerca sulla mappa (src/caccia.js).
// Uso: python3 -m http.server 8123 & node test/correre.cjs [vere] [giro 0-3]
const { chromium } = require('playwright'), solo = /^\d$/.test(process.argv.at(-1)) ? [+process.argv.at(-1)] : [0, 1, 2, 3], vere = process.argv.includes('vere');
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] }), p = await b.newPage({ viewport: { width: 412, height: 860 } }), err = [];
  p.on('pageerror', e => { err.push(e.stack); console.log('PAGINA', e.stack); }); p.on('console', m => { if (m.type() === 'error' && !/404/.test(m.text())) { err.push(m.text()); console.log('ERRORE', m.text()); } });
  await p.goto('http://localhost:8123/#prova'); await p.waitForFunction('window.ok', null, { timeout: 60000 });
  const esito = await p.evaluate(async ([solo, vere]) => {
    const { inizio, finita, finiVisti } = await import('/src/data/storie.js'), R = await import('/src/data/story70.js'), { mira } = await import('/test/mira.js'), Q = await import('/src/caccia.js'), { CACCE } = await import('/src/data/maps70.js'), { cammino } = await import('/src/guida.js');
    const { g, S, auto } = window.G, W = g.world, T = 24, err = new Set(), log = []; localStorage.clear(); auto.on = true; let fine = 0, parole = 0, terza = 0, scontri = []; const vera = g.battle.bind(g), vuole = (x, t) => { if (!x) err.add(t); };
    g.battle = async (id, o) => { scontri.push(id); if (S.party.length !== 4) err.add('squadra in ' + id); return vere ? vera(id, o) : 'win'; }; const te = g.theEnd; g.theEnd = async (...a) => { fine++; if (vere) return; };
    auto.log = (chi, t) => { const s = String(t || ''); parole += (s.match(/[\wàèéìòù']+/g) || []).length; if (/undefined|NaN|\[object/.test(s)) err.add('testo: ' + s); };
    const pausa = ms => new Promise(r => setTimeout(r, ms)), quiete = async () => { for (let i = 0; i < 3000 && W.lock; i++) await pausa(5); };
    const usa = async id => { const p = W.stage.prop(id); if (!p?.act) return err.add('oggetto: ' + id + ' in ' + S.map); if (!mira(W, p)) err.add(id + ' irraggiungibile in ' + S.map); await W.run(p.act.run); await quiete(); };
    // La caccia, giocata a passi di un trentesimo di secondo. `come`: 'piano' va alla meta e si nasconde se serve, 'dritta' cammina e basta, 'alberi' si ferma quando è vista, 'corre' va dritta di corsa, 'ferma' non si muove
    const DT = 1 / 30, passo = v => { const h = W.hero, L = passo.L; let k = 104 * W.andatura * v * DT; h.mv = !!L.length; while (k > 0 && L.length) { const [x, y] = L[0], d = Math.hypot(x - h.x, y - h.y); if (d <= k) { h.x = x; h.y = y; k -= d; L.shift(); } else { h.x += (x - h.x) / d * k; h.y += (y - h.y) / d * k; k = 0; } } };
    const gioca = (come, max) => {
      const C = CACCE[S.map], meta = W.stage.prop(C.meta), nasc = Array.from({ length: C.nasc }, (_, i) => W.stage.prop('n' + (i + 1))), via = (o, v = 26) => cammino(W, o.x, o.y, v)?.slice(1) || null; let t = 0, dove = null, attesa = 0; passo.L = come === 'ferma' ? [] : via(meta) || (err.add('nessuna strada per ' + C.meta + ' in ' + S.map), []); if (come === 'corre') Q.corri(1);
      for (; t < max; t += DT) {
        const s = Q.stato(); if (!s) return { preso: 1, t }; const h = W.hero, e = s.bestia, d = Math.hypot(h.x - e.x, h.y - e.y) / T; if (come !== 'ferma' && Math.hypot(h.x - meta.x, h.y - meta.y) < T * 1.6) return { preso: 0, t };
        if (come === 'piano') {
          if (s.nasc) { attesa += DT; if (d > 6.5 && s.f === 'giro' || attesa > 40) { Q.esci(); passo.L = via(meta) || []; dove = null; attesa = 0; } }
          else if (d < 7.5 && !dove) { const L = nasc.map(o => [o, via(o)]).filter(([, l]) => l).sort((a, b) => a[1].length - b[1].length)[0]; if (L && L[1].length * T < T * 12) { dove = L[0]; passo.L = L[1]; } }
          else if (dove && (!passo.L.length || Math.hypot(h.x - dove.x, h.y - dove.y) < T * 1.3)) { Q.nasconditi(dove.o.id); attesa = 0; }
          else if (dove && d > 9) { dove = null; passo.L = via(meta) || []; }
        }
        const st = Q.stato(), sta = (come === 'piano' || come === 'alberi') && st && (st.f === 'vede' || st.f === 'annusa' || st.f === 'giro' && d < 4 && !st.nasc && come === 'alberi' && Math.hypot(st.bestia.x - h.x, st.bestia.y - h.y) < 60); if (!st?.nasc && !sta) passo(1); else W.hero.mv = false; W.ogni?.(DT);
      }
      return { preso: 0, t, scaduta: come !== 'ferma' };
    };
    const misura = async (n, prese) => {
      const m = S.map, ris = {}; for (const come of ['piano', 'alberi', 'dritta', 'corre', 'ferma']) { ris[come] = []; for (let i = 0; i < (come === 'ferma' ? 1 : 5); i++) {
        S.flags.presaNc = prese; const run = W.run; let presa = 0; W.run = f => { presa++; return Promise.resolve(); }; const [x, y, dir] = CACCE[m].via; W.enter(m, x, y, dir, true); vuole(Q.stato(), 'la caccia non parte in ' + m); vuole(Q.stato()?.bestia.id === 'bestiaNc', 'senza bestia'); for (let k = 0, w = i * 2.3; k < w; k += DT) W.ogni?.(DT);
        const r = gioca(come, come === 'ferma' ? 60 : 200); W.run = run; if (presa !== r.preso) err.add(`${m} ${come}: presa ${presa}, ${r.preso}`); ris[come].push(r); Q.smetti(); } }
      const s = k => ris[k].map(r => (r.preso ? 'X' : r.scaduta ? '?' : '') + Math.round(r.t)).join(' '); log.push(`caccia ${m} (prese ${prese}): piano ${s('piano')} · alberi ${s('alberi')} · dritta ${s('dritta')} · di corsa ${s('corre')} · ferma alla partenza ${s('ferma')}`);
      vuole(ris.piano.filter(r => !r.preso && !r.scaduta).length > 2, `${m}: piano non ci si arriva quasi mai`); vuole(ris.alberi.every(r => !r.preso || r.t > 200), `${m}: chi sta fermo viene preso`); vuole(ris.corre.filter(r => r.preso).length > 2, `${m}: di corsa si passa sempre`); vuole(ris.ferma.every(r => !r.preso), `${m}: si viene presi appena entrati`);
      S.flags.presaNc = 0; const [x, y, dir] = CACCE[m].via; W.enter(m, x, y, dir, true);
    };
    const MAPPE = ['locandaNc', 'borgoNNc', 'borgoNc', 'selvaNNc', 'borgoANc', 'lagoNNc'], VAI = ['scala', 'fienile', 'ponticello', 'carbonaia', 'cancello', 'lago'];
    for (const n of solo) {
      fine = parole = terza = 0; scontri = []; auto.pick = (q, l) => /Che cosa fa Ilde/.test(q) ? (terza = l.length > 2 ? 1 : 0, Math.min(n, 2) % l.length) : 0;
      await inizio(g, 'correre'); await quiete();
      for (let k = 0; k < 6; k++) {
        if (S.map !== MAPPE[k] || R.attoNc() !== k || S.obj !== R.OBIETTIVI70[k]) { err.add(`${n}: atteso ${k}, ${S.map} ${R.attoNc()} ${S.obj}`); break; }
        if (k % 2) {
          if (!Q.stato()) err.add('nessuno cerca in ' + S.map); if (n === solo[0]) { await misura(n, 0); }
          for (let i = 1; i <= CACCE[S.map].nasc; i++) { const o = W.stage.prop('n' + i); if (!mira(W, o)) err.add(`nascondiglio ${i} irraggiungibile in ${S.map}`); await W.run(o.act.run); if (Q.stato()?.nasc !== 'n' + i || !W.hero.hidden) err.add('non si nasconde: ' + i); await W.run(o.act.run); if (Q.stato()?.nasc || W.hero.hidden) err.add('non esce: ' + i); }
          if (n === 1) for (let i = 0; i < 2; i++) { const da = R.prese(), s = Q.stato(), e = s.bestia; W.hero.x = e.x + 6; W.hero.y = e.y + 6; W.hero.mv = true; for (let j = 0; j < 9 && Q.stato(); j++) W.ogni?.(.05); await pausa(30); await quiete(); if (R.prese() !== da + 1 || R.attoNc() !== k || !Q.stato()) err.add(`presa ${k}: ${R.prese()} ${R.attoNc()} ${!!Q.stato()}`); }
        } else {
          if (n !== 3) for (const c of Object.keys(R.COSE70[k / 2])) { await usa(c); if (!R.vistoNc(c)) err.add('non segnata: ' + c); }
          for (const c of R.genteNc(k)) { const e = W.get(c); if (!e?.talk || !mira(W, e)) { err.add('persona: ' + c + ' ' + k); continue; } for (let i = 0; i < 2; i++) { await W.run(e.talk); await quiete(); } }
        }
        await usa(VAI[k]);
      }
      if (fine !== 1) err.add(n + ': fine ' + fine); if (scontri.join() !== 'lupiNc,levaNc,mugghioNc') err.add(n + ': scontri ' + scontri); if (terza !== (n === 3 ? 0 : 1)) err.add(`${n}: la terza strada ${terza ? 'c\'è' : 'manca'}`); if (!finita('correre') || !finiVisti('correre')[S.flags.finNc]) err.add(n + ': finale non segnato'); if (Q.stato()) err.add('la caccia non smette');
      log.push(`${n}: finale ${S.flags.finNc}, ${parole} parole, prese ${R.prese()}, ${scontri}`);
    }
    return { log, err: [...err] };
  }, [solo, vere]);
  console.log(esito.log.join('\n')); err.push(...esito.err); console.log(err.length ? 'PROBLEMI\n' + [...new Set(err)].join('\n') : 'Nessun problema'); await b.close(); process.exit(err.length ? 1 : 0);
})();
