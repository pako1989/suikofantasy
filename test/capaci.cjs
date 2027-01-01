// Prova di «Chi ci pensa?» (src/data/capaci.js): ogni ostacolo si vede, si raggiunge, e ogni compagno adatto lo supera una volta sola, con lo stesso premio; chi non ha nessuno di adatto lo sa e può tornare.
// Uso: python3 -m http.server 8123 & node test/capaci.cjs
const { chromium } = require('playwright'), porta = process.env.PORTA || 8123;
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] }), p = await b.newPage({ viewport: { width: 412, height: 860 } }), err = []; p.on('pageerror', e => err.push(e.stack)); p.on('console', m => { if (m.type() === 'error') err.push(m.text()); });
  await p.goto(`http://localhost:${porta}/#prova`); await p.waitForFunction('window.ok', null, { timeout: 60000 });
  const r = await p.evaluate(async () => {
    const { g, S, auto, T } = window.G, W = g.world, L = new Set(), st = await import('/src/state.js'), { CAPACI, adatti, risolto, resta } = await import('/src/data/capaci.js'), { mira } = await import('/test/mira.js'), { PROPS, FOOT } = await import('/src/art/props.js'), { CHARS, ITEMS } = await import('/src/data/chars.js'), { LOOKS } = await import('/src/data/looks.js'), { cose } = await import('/src/daffare.js');
    auto.on = true; auto.muto = 1; auto.err = e => L.add('scena: ' + e.stack.split('\n').slice(0, 3).join(' ')); let parole = 0, scene = 0, righe = []; auto.log = (n, t) => righe.push([n, String(t)]);
    const nuova = (m, squadra, fuori = []) => { st.newGame(); S.diff = 1; S.map = m; for (const k of [...squadra, ...fuori]) st.addMember(k, 10); S.party = [...new Set(['aren', ...squadra])].slice(0, 4); W.lock = 0; const q = CAPACI[m]; W.enter(m, q.x + .5, q.y + 2, 'up', true); return W.stage.prop('capace'); };
    const tocca = async p => { righe = []; await W.run(C => p.act.run(C)); return righe.map(q => q[1]).join(' '); };
    const passa = (da, a) => { const q = 12, ok = (i, j) => W.free(i * q, j * q, W.hero), s = [Math.round(da[0] / q), Math.round(da[1] / q)], Q = [s], V = new Set([s.join()]); while (Q.length) { const [i, j] = Q.shift(); if (Math.hypot(i * q - a[0], j * q - a[1]) < T * 1.3) return true; for (const [x, y] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const k = [i + x, j + y]; if (!V.has(k.join()) && ok(...k)) { V.add(k.join()); Q.push(k); } } } return false; };
    for (const [m, q] of Object.entries(CAPACI)) {
      for (const k of [q.k, q.a]) if (!PROPS[k] || !FOOT[k]) L.add(`${m}: manca il disegno ${k}`); for (const k in q.premio) if (!ITEMS[k]) L.add(`${m}: premio ${k}`);
      if (Object.keys(q.chi).length < (m === 'bosco' ? 2 : 4)) L.add(m + ': pochi compagni adatti'); for (const k in q.chi) if (!CHARS[k]) L.add(`${m}: chi è ${k}?`);
      // Si vede, si raggiunge da un forziere della mappa, e non copre né blocca quello che c'era
      let p = nuova(m, ['nives', 'brando']); if (!p) { L.add(m + ': manca'); continue; } if (!p.segno) L.add(m + ': nessun richiamo'); if (!mira(W, p)) L.add(m + ': il pulsante Azione non lo prende');
      const f = W.stage.props.filter(z => /^forziere/.test(z.k)).map(z => [z.x, z.y + 10]).filter(([x, y]) => W.free(x, y, W.hero)); if (!f.length) L.add(m + ': nessun punto di partenza'); else if (!f.some(a => passa(a, [p.x, p.y + 8]))) L.add(m + ': non ci si arriva'); if (!f.every(a => passa(f[0], a))) L.add(m + ': chiude una strada');
      for (const z of W.stage.props) if (z !== p && Math.abs(z.x - p.x) < T * .9 && Math.abs(z.y - p.y) < T * .8) L.add(`${m}: sopra a ${z.k}`);
      // Ogni compagno adatto, da solo con Aren
      for (const k in q.chi) for (const extra of k === 'brando' || k === 'kasimir' ? [0, 1] : [0]) {
        p = nuova(m, [k]); if (extra) S.flags.goran = S.flags.kasimirCella = 1; const prima = { ...S.items }; auto.pick = (t, l) => { if (t !== 'Chi ci pensa?' || l[0] !== CHARS[k].name || l.length !== 2) L.add(`${m}/${k}: scelta ${l}`); return 0; }; const t = await tocca(p); scene++;
        if (risolto(m) !== k) L.add(`${m}/${k}: non superato`); for (const i in q.premio) if ((S.items[i] || 0) - (prima[i] || 0) !== q.premio[i]) L.add(`${m}/${k}: premio sbagliato ${i}`);
        const per = t.split(/\s+/).length; parole += per; if (/undefined|NaN|\[object/.test(t)) L.add(`${m}/${k}: testo rotto`); for (const [n, x] of righe) if (x.length > 205 && n !== 'SCELTA') L.add(`${m}/${k}: battuta lunga ${x.length}: ${x.slice(0, 50)}`);
        if (W.stage.prop('capace').k !== q.a) L.add(m + ': resta chiuso'); const dopo = JSON.stringify(S.items), due = await tocca(W.stage.prop('capace')); if (JSON.stringify(S.items) !== dopo) L.add(m + ': premio due volte'); if (!due || /undefined/.test(due)) L.add(m + ': niente da guardare dopo');
        W.enter(m, q.x + .5, q.y + 2, 'up', true); const z = W.stage.prop('capace'); if (z.k !== q.a || z.segno) L.add(m + ': rientrando torna chiuso');
      }
      // Lasciare stare non costa niente; senza nessuno di adatto lo si dice, e il Diario se ne ricorda solo lì
      const k0 = Object.keys(q.chi)[0]; p = nuova(m, [k0]); if (resta(m)) L.add(m + ': nel Diario prima di averlo visto'); auto.pick = (t, l) => l.length - 1; await tocca(p); if (risolto(m) || S.flags.capaci) L.add(m + ': lasciar stare conta'); if (!cose().some(c => c.id === 'capace' && c.map === m)) L.add(m + ': non è nel Diario');
      const no = Object.keys(CHARS).find(k => LOOKS[k] && !q.chi[k] && !['aren'].includes(k) && ['celeste', 'selene', 'ione', 'dragan', 'milo'].includes(k)); p = nuova(m, [no]); auto.pick = () => L.add(m + ': chiede a nessuno') && 0; if (!/Qui servirebbe .*Per adesso non c'è nessuno/.test(await tocca(p))) L.add(m + ': non dice che cosa serve'); if (resta(m)) L.add(m + ': nel Diario senza nessuno');
      p = nuova(m, [no], [k0]); if (!/si può cambiare squadra/.test(await tocca(p))) L.add(m + ': non dice di cambiare squadra'); if (adatti(m).length) L.add(m + ': adatto chi è fuori'); await new Promise(r => setTimeout(r));
    }
    // Nelle storie a parte non c'è
    st.newGame(); S.storia = 'zaira'; S.map = 'bosco'; W.lock = 0; W.enter('bosco', 31, 26, 'up', true); if (W.stage.prop('capace')) L.add('compare nelle storie a parte'); S.storia = '';
    const volte = {}; for (const q of Object.values(CAPACI)) for (const k in q.chi) volte[k] = (volte[k] || 0) + 1; return { L: [...L], parole, scene, volte };
  });
  console.log(r.scene + ' scene, in media ' + Math.round(r.parole / r.scene) + ' parole; ' + Object.entries(r.volte).map(q => q.join(' ')).join(', ')); err.push(...r.L);
  console.log(err.length ? 'PROBLEMI\n' + [...new Set(err)].slice(0, 40).join('\n') : 'Nessun problema'); await b.close(); process.exit(err.length ? 1 : 0);
})();
