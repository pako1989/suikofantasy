// Prova di «A primavera»: tre partite fino ai tre finali, con colloqui diversi, Quaderno, testi e riferimenti.
// Uso: python3 -m http.server 8123 & node test/debito.cjs [vere [0|1|2] [giro]]   («vere» combatte davvero gli scontri, senza animazioni)
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] }), p = await b.newPage({ viewport: { width: 412, height: 860 } });
  let bad = 0; p.on('pageerror', e => { bad++; console.log('ERRORE', e.stack); }); p.on('console', m => { if (m.type() === 'error') { bad++; console.log('ERRORE', m.text()); } });
  await p.goto('http://localhost:8123/#prova'); await p.waitForFunction('window.ok', null, { timeout: 25000 });
  const out = await p.evaluate(async ([vere, diff, solo]) => {
    const { mira } = await import('/test/mira.js'), { g, S, auto, STORY, T } = window.G, W = g.world, st = await import('/src/state.js'), { inizio, finita, finiVisti } = await import('/src/data/storie.js'), { FIGHTS, ITEMS } = await import('/src/data/chars.js'), { LOOKS } = await import('/src/data/looks.js'), { TRACKS } = await import('/src/data/music.js'), { MAPS } = await import('/src/data/maps.js'), { ENVS } = await import('/src/data/envs.js'), R = await import('/src/data/story48.js'), { quaderno } = await import('/src/quaderno.js');
    const err = new Set(), res = [], OK = 'nfratsdcg'; for (const [k, m] of Object.entries(MAPS)) if (/Db$/.test(k)) { if (!ENVS[m.env]) err.add('atmosfera ' + k); if (m.music && !TRACKS[m.music]) err.add('musica ' + k); for (const c of m.chests || []) if (!ITEMS[c[3]]) err.add('forziere ' + c[3]); }
    auto.on = true; auto.err = e => err.add('scena: ' + e.stack.split('\n').slice(0, 4).join(' ')); let fine = 0, parole = 0, scontri = []; auto.end = () => { fine++; };
    auto.log = (n, t) => { if (n === 'SPOSTATO') { err.add('spostato ' + t); return; } parole += String(t).split(/\s+/).length; if (/undefined|NaN|\[object/.test(n + t)) err.add('testo: ' + t); };
    const vb = g.battle.bind(g); g.battle = async (id, o) => { if (!FIGHTS[id]) err.add('scontro ' + id); const r = vere ? await vb(id, o) : 'win'; scontri.push(id + (vere ? `(${r || ''} ${S.party.map(k => k.slice(0, 2) + S.roster[k].lv + ':' + Math.round(S.roster[k].pv / st.stats(k).pv * 100)).join('/')})` : '')); return r; };
    const add = W.add.bind(W); W.add = n => { if (!n.cre && !n.spr && !LOOKS[n.look]) err.add('comparsa ' + n.look); return add(n); };
    const passa = (x, y, r = 1) => { const q = 12, h = W.hero, V = [[1, 0], [-1, 0], [0, 1], [0, -1]], s = [Math.round(h.x / q), Math.round(h.y / q)], L = [s], vis = new Set([s.join()]); while (L.length) { const [i, j] = L.shift(); if (Math.hypot(i * q / T - x - .5, j * q / T - y - .5) <= r) return true; for (const [a, c] of V) { const k = [i + a, j + c]; if (!vis.has(k.join()) && W.free(k[0] * q, k[1] * q, h)) { vis.add(k.join()); L.push(k); } } } return false; };
    const vai = (n, x, y, r) => { if (!passa(x, y, r)) err.add(`non si arriva a ${n} in ${W.map}`); };
    const parla = async (id, volte = 1) => { const e = W.ents.find(q => (q.id === id || q.look === id) && q.talk); if (!e) { err.add(`manca ${id} in ${W.map}`); return; } vai('persona ' + id, e.x / T - .5, e.y / T - .5, 2); if (!mira(W, e)) err.add(`Azione non prende ${id} in ${W.map}`); for (let i = 0; i < volte; i++) await W.run(e.talk); };
    const usa = async (id, r = 2.8) => { const e = W.stage.prop(id); if (!e?.act) { err.add('niente da toccare: ' + id + ' in ' + W.map); return; } vai(id, e.x / T - .5, e.y / T - .3, r); if (!mira(W, e)) err.add(`Azione non prende ${id} in ${W.map}`); await W.run(e.act.run); };
    const pagina = () => { const m = document.createElement('div'); quaderno(m); if (/undefined|NaN/.test(m.textContent)) err.add('quaderno: ' + m.textContent.slice(0, 200)); return m.textContent; };
    // I colloqui: ogni argomento si può aprire, la strada esiste e sta nella pazienza, e chi tocca gli argomenti a caso di solito non ci arriva
    const { soluzione, gioca, risposta } = await import('/src/fardire.js'); const numeri = R.COLLOQUI48.map((f, i) => {
      const q = f(), via = soluzione(q), id = Object.keys(q.v); if (!via) { err.add('colloquio senza strada ' + i); return ''; } if (via.length + 2 > q.pazienza) err.add(`colloquio ${i}: ${via.length} domande su ${q.pazienza}`); const L = Object.values(q.v).flatMap(v => v.r); for (const k of id) { if (!q.da.includes(k) && !L.some(r => r.apre?.includes(k))) err.add(`colloquio ${i}: ${k} non si apre mai`); if (!q.v[k].r.some(r => !r.dopo)) err.add(`colloquio ${i}: ${k} senza risposta di base`); } for (const k of [...q.quasi, ...L.flatMap(r => [...(r.apre || []), ...[].concat(r.dopo || [])])]) if (!q.v[k]) err.add(`colloquio ${i}: ${k} non esiste`); if (L.filter(r => r.fine).length !== 1) err.add('colloquio con più fini ' + i);
      let si = 0; for (let n = 0; n < 2000; n++) { const A = new Set(q.da), P = []; let u = ''; while (P.length < q.pazienza) { const l = [...A].filter(k => k !== u), k = l[Math.floor(Math.random() * l.length)], r = risposta(q, k, u); P.push(k); for (const x of r.apre || []) A.add(x); u = k; if (r.fine) break; } if (gioca(q, P).v === 2) si++; } if (si > 700) err.add(`colloquio ${i}: a caso riesce ${si / 20}%`); return `${via.length} domande su ${q.pazienza}, a caso ${Math.round(si / 20)}%`; });
    const quasi = q => { const via = soluzione(q); return via.slice(0, -1); };
    const G = [{ e: [2, 2, 2], fine: 1 }, { e: [1, 2, 2], fine: 2 }, { e: [2, 1, 0], fine: 3 }, { e: [0, 0, 1], fine: 2 }], TUTTI = ['bivioDb', 'capannaDb', 'casaDb'], CHI = ['pastoraDb', 'bereDb', 'egidiaDb'];
    for (const vario of solo < 0 ? [0, 1, 2, 3] : [solo]) {
      const v = G[vario]; let n = 0; fine = parole = 0; scontri = []; localStorage.setItem('suikofantasy.auto', 'intatto'); auto.fardire = q => { const k = v.e[n++]; return k === 2 ? soluzione(q) : k ? quasi(q) : []; };
      auto.pick = (q, l) => /difficolt/.test(q || '') ? diff : 0;
      const casa = (m, n) => { if (W.map !== m) err.add(`${n}: ${W.map}`); if (!W.free(W.hero.x, W.hero.y, W.hero)) err.add('arrivo ostruito ' + n); pagina(); };
      await inizio(g, 'debito');
      for (const k of [0, 1, 2]) {
        casa(TUTTI[k], 'tappa ' + k); if (R.tappaDb() !== k) err.add('tappa ' + R.tappaDb()); if (vario !== 3) for (const c of Object.keys(R.COSE48[k])) { if (c === 'zoccoli') await parla('cavallaDb'); else await usa(c); if (!R.vistoDb(c)) err.add('non visto ' + c); }
        if (!k) { await usa('tomba48'); await usa('cartello48'); } else await usa('finestra48'); await parla(CHI[k]);
      }
      if (S.flags.dettoDb.join() !== v.e.join()) err.add('colloqui ' + S.flags.dettoDb); if (R.versoDb() !== v.fine) err.add(`finale ${R.versoDb()} invece di ${v.fine}`); if (scontri.length !== 2) err.add('scontri ' + scontri);
      if (fine !== 1) err.add('fine ' + fine); if (!finita('debito') || !finiVisti('debito')[v.fine - 1]) err.add('non segna la fine'); if (localStorage.getItem('suikofantasy.auto') !== 'intatto') err.add('ha toccato il salvataggio del gioco'); if (!st.peek('debito.auto')) err.add('nessun salvataggio della storia');
      pagina(); res.push(`${vario}: ${parole} parole, colloqui ${S.flags.dettoDb}, scontri ${scontri.join(' ')}, squadra ${Object.entries(S.roster).map(([k, m]) => k + ' ' + m.lv)}`);
    }
    res.push('colloqui: ' + numeri.join(' · '));
    for (const f of ['story48', 'scene48', 'chars48']) { const t = await (await fetch(`/src/data/${f}.js`)).text(); for (const m of t.matchAll(/(?:^\s*|`|'|\\n)([a-zA-Z]\w*) (\w)\| /gm)) { if (!OK.includes(m[2])) err.add(`${f}: espressione ${m[1]} ${m[2]}`); if (!LOOKS[m[1]]) err.add(`${f}: parla ${m[1]}`); if (m[1] === 'latta' && /[a-zà-ù]{3}/.test(t.slice(m.index + m[0].length).split(/\n|\\n|`|\$|'\)/)[0])) err.add(`${f}: Latta parla in minuscolo`); } for (const m of t.matchAll(/music\('(\w+)/g)) if (!TRACKS[m[1]]) err.add(`${f}: musica ${m[1]}`); if (/—/.test(t)) err.add(`${f}: lineetta`); }
    return { res, err: [...err] };
  }, [process.argv[2] === 'vere', +(process.argv[3] ?? 1), +(process.argv[4] ?? -1)]).catch(e => ({ res: [], err: [e.stack] }));
  console.log(out.res.join('\n')); console.log(out.err.length ? 'PROBLEMI\n' + out.err.join('\n') : 'Nessun problema'); await b.close(); process.exit(bad || out.err.length ? 1 : 0);
})();
