// Prova delle case di Portoventa, Vostrad e Altariva: si entra e si esce da ogni porta, tutto si raggiunge, le scelte pagano una volta sola, il pacco arriva e la risposta torna, fuori dai loro giorni sono chiuse.
// Uso: python3 -m http.server 8123 & node test/case2.cjs
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] }), p = await b.newPage({ viewport: { width: 412, height: 860 } });
  let bad = 0; p.on('pageerror', e => { bad++; console.log('ERRORE', e.stack); }); p.on('console', m => { if (m.type() === 'error') { bad++; console.log('ERRORE', m.text()); } });
  await p.goto('http://localhost:8123/#prova'); await p.waitForFunction('window.ok', null, { timeout: 60000 });
  const out = await p.evaluate(async () => {
    const { mira } = await import('/test/mira.js'), { g, S, auto, MAPS, STORY, T } = window.G, W = g.world, st = await import('/src/state.js'), { LOOKS } = await import('/src/data/looks.js'), { OSSERVA } = await import('/src/data/osserva.js'), { CASE2 } = await import('/src/data/case2.js'), { ANIME } = await import('/src/data/ritratti.js'), { DOVE } = await import('/src/data/diario.js'), { elenco } = await import('/src/data/incarichi.js');
    const err = new Set(), res = []; let battute = 0, scelta = 0; auto.on = true; auto.err = e => err.add('scena: ' + e.stack.split('\n').slice(0, 3).join(' ')); auto.pick = (q, l) => /Accettare/.test(q) ? 0 : Math.min(scelta, l.length - 1); auto.log = (n, t) => { if (n === 'SPOSTATO') { err.add('spostato ' + t); return; } battute++; if (/undefined|NaN|\[object|—/.test(n + t)) err.add('testo: ' + t); };
    const passa = (x, y, r) => { const q = 12, h = W.hero, L = [[Math.round(h.x / q), Math.round(h.y / q)]], v = new Set([L[0].join()]); while (L.length) { const [i, j] = L.shift(); if (Math.hypot(i * q - x, j * q - y) <= r) return true; for (const [a, c] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const k = [i + a, j + c]; if (!v.has(k.join()) && W.free(k[0] * q, k[1] * q, h)) { v.add(k.join()); L.push(k); } } } return false; };
    const BASE = { portoventa: ['cap2', 'portoVisto'], vostrad: ['cap2', 'cap3', 'dragan', 'volo', 'saya', 'selene'], altariva: ['cap2', 'cap3', 'dragan', 'volo', 'saya', 'selene', 'trono', 'amalia'] }, POSTO = { portoventa: [22, 15], vostrad: [23.5, 32.6], altariva: [26.5, 34] };
    const nuova = f => { st.newGame(); for (const k of ['aren', 'nives', 'brando']) st.addMember(k, 14); for (const k of f) S.flags[k] = true; g.mode = 'world'; }, in_ = c => { W.lock = 0; W.enter(c, ...POSTO[c], 'down', true); W.lock = 0; };
    const visita = async (act, volte = 3) => {
      const [m, citta, x, y] = CASE2[act]; in_(citta); if (!passa(x * T + 12, (y + 1) * T + 10, 14)) err.add('non si arriva alla porta ' + act); if (DOVE[m] !== citta) err.add('Diario ' + m);
      await W.run(C => STORY.shop(act, C)); if (W.map !== m) { err.add(`${act} porta in ${W.map}`); return; } if (!W.free(W.hero.x, W.hero.y, W.hero)) err.add('ingresso ostruito ' + m);
      const n0 = W.ents.filter(q => q.talk && !q.fol).length; if (!n0) err.add('nessuno in ' + m);
      for (const id of [...W.stage.props.filter(q => q.act).map(q => q.id || q.o?.id || q.k), ...W.ents.filter(q => q.talk && !q.fol).map(q => '@' + q.id)]) for (let i = 0; i < volte; i++) { const q = id[0] === '@' ? W.ents.find(e => !e.fol && e.id === id.slice(1)) : W.stage.props.find(e => e.act && (e.id || e.o?.id || e.k) === id); if (!q) { err.add(`sparito ${id} in ${m}`); break; } if (!i) { if (!passa(q.x, q.y, 34)) err.add(`non si raggiunge ${id} in ${m}`); else if (!mira(W, q)) err.add(`Azione non prende ${id} in ${m}`); if (q.look && !LOOKS[q.look]) err.add('aspetto ' + q.look); if (q.look && !ANIME[q.look]) err.add('ritratto ' + q.look); } await W.run(q.talk || q.act.run); }
      for (const k in OSSERVA[m] || {}) if (W.stage.props.filter(q => q.k === k).length < OSSERVA[m][k].length) err.add(`${m}: mancano ${k}`);
      const e = MAPS[m].exits[0]; if (!passa((e.x + 1.5) * T, (e.y - .3) * T, 16)) err.add('non si esce da ' + m); W.enter(e.to, e.tx, e.ty, e.dir, true); if (!W.free(W.hero.x, W.hero.y, W.hero)) err.add('uscita ostruita da ' + m);
    };
    for (const s of [0, 1, 2]) {
      scelta = s; battute = 0; nuova(BASE.portoventa); await visita('casaMeta'); if (!S.flags.c_meta) err.add('la casa resta a metà'); await visita('casaMeta'); await visita('casaAcqua'); if (!!S.flags.c_tacche !== (s === 0)) err.add('tacca con scelta ' + s);
      const conta = () => JSON.stringify(S.items); let q = conta(); await visita('casaMeta'); if (s === 0) await visita('casaAcqua'); if (conta() !== q) err.add('doni ripetuti a Portoventa');
      for (const f of BASE.altariva) S.flags[f] = true; if (s) { S.flags.i_fiori = 2; if (s === 1) S.flags.f_detto = true; }
      await visita('casaMirta'); if (S.flags.p_dato) err.add('pacco consegnato senza averlo'); await visita('casaStufa'); if (!S.flags.c_storia) err.add('storia non raccontata');
      await visita('casaGiochi'); if (S.flags.i_pacco !== 1) err.add('pacco non accettato'); if (S.items.ombrelloL) err.add('premio in anticipo'); if (!elenco().corso.some(q => q.id === 'pacco')) err.add('incarico assente dal Diario');
      await visita('casaMirta'); if (!S.flags.p_dato) err.add('pacco non consegnato'); await visita('casaBuca'); await visita('casaGiochi'); if (S.flags.i_pacco !== 2 || S.items.ombrelloL !== 1) err.add(`pacco: stato ${S.flags.i_pacco}, premio ${S.items.ombrelloL}`);
      q = conta(); for (const k in CASE2) if (k !== 'casaAcqua' || s === 0) await visita(k, 2); if (conta() !== q) err.add('doni ripetuti'); res.push(`scelta ${s}: ${battute} battute`);
    }
    // Rifiutare il pacco non lo chiude per sempre
    nuova(BASE.altariva); const pk = auto.pick; auto.pick = () => 1; in_('vostrad'); await W.run(C => STORY.shop('casaGiochi', C)); await W.run(W.ents.find(e => e.look === 'ottokar').talk); if (S.flags.i_pacco) err.add('rifiuto non rispettato'); auto.pick = pk; await W.run(W.ents.find(e => e.look === 'ottokar').talk); if (S.flags.i_pacco !== 1) err.add('non si può accettare dopo');
    // Chiuse fuori dai loro giorni e nelle storie a parte
    for (const [f, k] of [[['cap2', 'portoVisto', 'fosco'], ['casaMeta', 'casaAcqua']], [['cap2', 'cap3', 'dragan', 'volo'], ['casaStufa', 'casaGiochi']], [['cap3', 'trono'], ['casaMirta', 'casaBuca']], [[...BASE.altariva, 'portoVisto', 'cap4'], Object.keys(CASE2)]]) { nuova(f); for (const act of k) { const c = CASE2[act][1]; in_(c); await W.run(C => STORY.shop(act, C)); if (W.map !== c) err.add(`${act} aperta con ${f}`); } }
    return { res, err: [...err] };
  }).catch(e => ({ res: [], err: [e.stack] }));
  console.log(out.res.join('\n')); console.log(out.err.length ? 'PROBLEMI\n' + out.err.join('\n') : 'Nessun problema'); await b.close(); process.exit(bad || out.err.length ? 1 : 0);
})();
