// Prova delle storie brevi (Il Crepuscolo delle Corone, Il giuramento spezzato, Il Retaggio dei Cento, L'Ombra delle Aquile): dall'inizio alla fine con scelte diverse e scontri veri.
// Uso: python3 -m http.server 8123 & node test/brevi.cjs
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] }), p = await b.newPage({ viewport: { width: 412, height: 860 } });
  let bad = 0; p.on('pageerror', e => { bad++; console.log('ERRORE', e.stack); }); p.on('console', m => { if (m.type() === 'error') { bad++; console.log('ERRORE', m.text()); } });
  await p.goto('http://localhost:8123/#prova'); await p.waitForFunction('window.ok', null, { timeout: 60000 });
  const out = await p.evaluate(async () => {
    const { mira } = await import('/test/mira.js'), { g, S, auto, MAPS, STORY } = window.G, W = g.world, st = await import('/src/state.js'), { inizio, finita, STORIE } = await import('/src/data/storie.js'), { FIGHTS } = await import('/src/data/chars.js'), { LOOKS } = await import('/src/data/looks.js'), { T } = await import('/src/util.js');
    const { scrivi } = await import('/src/data/finali.js'), err = new Set(), res = []; let fine = 0, scontri = [], vario = 0;
    auto.on = true; auto.err = e => err.add('scena: ' + e.stack.split('\n').slice(0, 3).join(' ')); auto.end = () => { fine++; }; auto.log = (n, t) => { if (/undefined|NaN|\[object/.test(n + t)) err.add('testo: ' + t); };
    let perse = 0; auto.pick = (q, l) => /difficolt/.test(q || '') ? 1 : Math.min(vario, l.length - 1);
    // Ogni scontro si combatte davvero. Dopo dieci sconfitte di fila lo scontro è fuori portata
    const { Core } = await import('/src/battle-core.js'), gioca = id => { const c = new Core(id); let n = 0; while (!c.status() && n++ < 600) { c.intenti(); const q = c.next(); if (q.cast) { c.resolveCast(q.cast); continue; } c.startTurn(q.u); c.exec(q.u, c.ai(q.u)); } return c.status(); };
    g.battle = async id => { if (!FIGHTS[id]) { err.add('scontro ' + id); return 'win'; } st.healAll(); let n = 1; while (gioca(id) !== 'win') if (++n > 10) { err.add(`${S.storia}: ${id} fuori portata al livello ${S.roster[S.eroe].lv}`); break; } perse += n - 1; scontri.push(id); st.healAll(); return 'win'; };
    const passa = (x, y, w) => { const q = 12, h = W.hero, L = [[Math.round(h.x / q), Math.round(h.y / q)]], v = new Set([L[0].join()]); while (L.length) { const [i, j] = L.shift(); if (i * q > x * T && i * q < (x + w) * T && Math.abs(j * q / T - y - .5) < 1.3) return true; for (const [a, c] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const k = [i + a, j + c]; if (!v.has(k.join()) && W.free(k[0] * q, k[1] * q, h)) { v.add(k.join()); L.push(k); } } } return false; };
    const usa = async l => { const e = W.stage.props.find(q => q.act?.l === l); if (!e) { err.add(`${S.storia}: niente da toccare «${l}» in ${W.map}`); return; } if (!mira(W, e)) err.add(`${S.storia}: Azione non prende «${l}» in ${W.map}`); await W.run(e.act.run); };
    const esci = async to => { const x = MAPS[W.map].exits.find(q => q.to === to), h = W.map; if (!passa(x.x, x.y, x.w)) err.add(`${S.storia}: non si arriva all'uscita ${to} da ${h}`); const alt = STORY.exit?.(h, to); if (!alt && x.need && !S.flags[x.need]) err.add(`${S.storia}: uscita ${to} chiusa`); if (alt) await W.run(alt); else W.enter(to, x.tx, x.ty, x.dir, true); };
    const GIRO = {
      expansion: async () => { await usa('Esamina i registri'); await esci('catacombe'); await usa('Ispeziona i documenti'); await esci('trono'); await usa('Esamina la stele'); },
      brando: async () => { if (MAPS.forte.name === 'Forte Falco') err.add('brando: il forte non cambia nome'); for (const e of W.ents.filter(q => q.talk)) await W.run(e.talk); await esci('bosco'); if (W.map !== 'forte') err.add('brando: si esce prima del tempo'); await usa('Ispeziona'); await usa('Spezza la spada'); await esci('bosco'); if (W.map !== 'passo') err.add('brando: dopo il forte ' + W.map); await usa('Ispeziona'); await usa('Accampati al falò'); await usa('Accampati al falò'); },
      spinoff: async () => { await usa('Riposa'); await usa('Tocca il braciere'); await usa('Esamina la stele'); await usa('Tocca il braciere'); await usa('Esamina la stele'); },
      aquile: async () => { await usa('Incontra il contatto'); await usa('Incontra il contatto'); },
    };
    // Nel menu: prima le storie curate, e quella nascosta non si vede finché non è già cominciata
    const { altreStorie } = await import('/src/salvataggi.js'), nomi = () => { const m = document.createElement('div'); altreStorie(m, {}); return [...m.querySelectorAll('h3')].map(e => e.textContent); }, N = nomi(); if (N[0] !== 'Il colpo di Zaira') err.add('prima storia ' + N[0]); if (N.includes('L\'Ombra delle Aquile')) err.add('storia nascosta visibile'); if (N.length !== STORIE.length - 1) err.add('storie nel menu ' + N.length);
    for (const id of Object.keys(GIRO)) for (vario of [0, 1, 2]) {
      scrivi({}); if (finita(id)) err.add(id + ': già finita'); fine = 0; scontri = []; perse = 0; localStorage.setItem('suikofantasy.auto', 'intatto'); await inizio(g, id); for (const k of S.party) if (!LOOKS[k]) err.add('aspetto ' + k); await GIRO[id]();
      if (fine !== 1) err.add(`${id}: fine ${fine}`); if (!finita(id)) err.add(`${id}: non segna la fine`); if (localStorage.getItem('suikofantasy.auto') !== 'intatto') err.add(id + ': ha toccato il salvataggio del gioco');
      res.push(`${id} ${vario}: scontri ${scontri.join(' ')}, sconfitte prima di vincere ${perse}`);
    }
    if (!nomi().includes('L\'Ombra delle Aquile')) err.add('chi ha già cominciato la storia nascosta non la ritrova'); S.storia = null; if (MAPS.forte.name !== 'Forte Falco') err.add('il forte non riprende il suo nome');
    return { res, err: [...err] };
  }).catch(e => ({ res: [], err: [e.message] }));
  // Ritratti: anime per chi comincia e, una volta sola, per chi aveva già opzioni salvate; poi vale la scelta fatta
  const R = async o => { await p.evaluate(v => { for (const k of Object.keys(localStorage)) if (/opzioni/.test(k)) localStorage.removeItem(k); if (v) localStorage.setItem('suikofantasy.opzioni', v); }, o && JSON.stringify(o)); await p.reload(); await p.waitForFunction('window.ok'); return p.evaluate(async () => (await import('/src/state.js')).opts.ritratti); };
  for (const [n, o, v] of [['nuovo', null, 1], ['vecchie opzioni', { ritratti: 0, mus: .5 }, 1], ['classici scelti', { ritratti: 0, anime: 1 }, 0]]) { const r = await R(o); if (r !== v) out.err.push(`ritratti, ${n}: ${r}`); }
  console.log(out.res.join('\n')); console.log(out.err.length ? 'PROBLEMI\n' + out.err.join('\n') : 'Nessun problema'); await b.close(); process.exit(bad || out.err.length ? 1 : 0);
})();
