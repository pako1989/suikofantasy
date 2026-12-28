// Prova di «Spade di legno»: partite fino ai tre finali con scelte diverse, schemi, Quaderno, testi e riferimenti.
// Uso: python3 -m http.server 8123 & node test/legno.cjs [vere [0|1|2] [giro]]   («vere» combatte davvero gli scontri, senza animazioni)
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] }), p = await b.newPage({ viewport: { width: 412, height: 860 } });
  let bad = 0; p.on('pageerror', e => { bad++; console.log('ERRORE', e.stack); }); p.on('console', m => { if (m.type() === 'error') { bad++; console.log('ERRORE', m.text()); } });
  await p.goto('http://localhost:8123/#prova'); await p.waitForFunction('window.ok', null, { timeout: 25000 });
  const out = await p.evaluate(async ([vere, diff, solo]) => {
    const { mira } = await import('/test/mira.js'), { g, S, auto, STORY, T } = window.G, W = g.world, st = await import('/src/state.js'), { inizio, finita, finiVisti } = await import('/src/data/storie.js'), { FIGHTS, ITEMS } = await import('/src/data/chars.js'), { LOOKS } = await import('/src/data/looks.js'), { TRACKS } = await import('/src/data/music.js'), { MAPS } = await import('/src/data/maps.js'), { ENVS } = await import('/src/data/envs.js'), R = await import('/src/data/story57.js'), { quaderno } = await import('/src/quaderno.js');
    const err = new Set(), res = [], OK = 'nfratsdcg'; for (const [k, m] of Object.entries(MAPS)) if (/Vq$/.test(k)) { if (!ENVS[m.env]) err.add('atmosfera ' + k); if (m.music && !TRACKS[m.music]) err.add('musica ' + k); for (const c of m.chests || []) if (!ITEMS[c[3]]) err.add('forziere ' + c[3]); }
    auto.on = true; auto.err = e => err.add('scena: ' + e.stack.split('\n').slice(0, 4).join(' ')); let fine = 0, parole = 0, scontri = []; auto.end = () => { fine++; };
    auto.log = (n, t) => { if (n === 'SPOSTATO') { err.add('spostato ' + t); return; } parole += String(t).split(/\s+/).length; if (/undefined|NaN|\[object/.test(n + t)) err.add('testo: ' + t); };
    const vb = g.battle.bind(g); g.battle = async (id, o) => { if (!FIGHTS[id]) err.add('scontro ' + id); const r = vere ? await vb(id, o) : 'win'; scontri.push(id + (vere ? `(${r || ''} ${S.party.map(k => k.slice(0, 2) + S.roster[k].lv + ':' + Math.round(S.roster[k].pv / st.stats(k).pv * 100)).join('/')})` : '')); return r; };
    const add = W.add.bind(W); W.add = n => { if (!n.cre && !n.spr && !LOOKS[n.look]) err.add('comparsa ' + n.look); return add(n); };
    const passa = (x, y, r = 1) => { const q = 12, h = W.hero, V = [[1, 0], [-1, 0], [0, 1], [0, -1]], s = [Math.round(h.x / q), Math.round(h.y / q)], L = [s], vis = new Set([s.join()]); while (L.length) { const [i, j] = L.shift(); if (Math.hypot(i * q / T - x - .5, j * q / T - y - .5) <= r) return true; for (const [a, c] of V) { const k = [i + a, j + c]; if (!vis.has(k.join()) && W.free(k[0] * q, k[1] * q, h)) { vis.add(k.join()); L.push(k); } } } return false; };
    const vai = (n, x, y, r) => { if (!passa(x, y, r)) err.add(`non si arriva a ${n} in ${W.map}`); };
    const parla = async (id, volte = 1) => { const e = W.ents.find(q => (q.id === id || q.look === id) && q.talk); if (!e) { err.add(`manca ${id} in ${W.map}`); return; } vai('persona ' + id, e.x / T - .5, e.y / T - .5, 2); if (!mira(W, e)) err.add(`Azione non prende ${id} in ${W.map}`); for (let i = 0; i < volte; i++) await W.run(e.talk); };
    const usa = async (id, r = 2.8) => { const e = W.stage.prop(id); if (!e?.act) { err.add('niente da toccare: ' + id + ' in ' + W.map); return; } vai(id, e.x / T - .5, e.y / T - .3, r); if (!mira(W, e)) err.add(`Azione non prende ${id} in ${W.map}`); await W.run(e.act.run); };
    const pagina = () => { const m = document.createElement('div'); quaderno(m); if (/undefined|NaN/.test(m.textContent)) err.add('quaderno: ' + m.textContent.slice(0, 200)); return m.textContent; };
    // Gli schemi: un turno solo che va bene, il sentiero che passa da ogni posto ma non da tutti, una fila sola, e ogni regola serve
    const { soluzioni, marcia } = await import('/src/cordata.js'), A = await import('/src/carta.js'), perm = L => L.length < 2 ? [L] : L.flatMap((k, i) => perm([...L.slice(0, i), ...L.slice(i + 1)]).map(r => [k, ...r])), Z = soluzioni(R.FILA57);
    if (Z.length !== 1) err.add('file buone: ' + Z.map(f => f.join('-')).join(' ')); for (const r of R.FILA57.regole) { if (soluzioni({ ...R.FILA57, regole: R.FILA57.regole.filter(x => x !== r) }).length === Z.length) err.add('regola inutile ' + r.k); if (!perm(R.FILA57.gente.map(g => g.id)).some(f => marcia(R.FILA57, f).r === r.r)) err.add('regola che non decide ' + r.k); }
    const PO = R.SENTIERO.posti.map(q => q.id); for (const k of PO) if (!A.soluzione(R.SENTIERO, [k])) err.add('non si passa da ' + k); if (A.soluzione(R.SENTIERO, PO)) err.add('si passa da tutti i posti'); if (perm(['ottoneVq', 'pervincaVq', 'tonioVq']).filter(([x, y, z]) => R.buoni({ fuoco: [x], carro: [y], ponte: [z] })).length !== 1) err.add('turni');
    // [a chi lo dice, turni giusti, luoghi, fila giusta, ferro, racconta, si guarda in giro, finale]
    const V = [[0, 1, ['capre'], 1, 0, 0, 1, 1], [1, 0, ['cippo'], 0, 0, 1, 0, 2], [2, 0, ['carbonaia'], 1, 1, 0, 1, 3], [2, 1, [], 0, 0, 0, 1, 1]], TUTTI = ['bottegaVq', 'campoVq', 'campoMVq', 'campoNVq'], USA = ['esce57', 'fuoco57', 'sentiero57', 'ferro'];
    for (const vario of solo < 0 ? V.map((_, i) => i) : [solo]) {
      const v = V[vario]; let resta = 1; fine = parole = 0; scontri = []; localStorage.setItem('suikofantasy.auto', 'intatto');
      auto.guardia = q => ({ turni: v[1] ? q.giusto : { fuoco: ['tonioVq'], carro: ['ottoneVq'], ponte: ['pervincaVq'] } }); auto.carta = () => v[2]; auto.cordata = q => v[3] ? soluzioni(q)[0] : perm(q.gente.map(g => g.id)).find(f => marcia(q, f).perso);
      auto.pick = (q, l) => /difficolt/.test(q || '') ? diff : /non usa chiodi/.test(q || '') ? v[0] : /Quaranta spade di ferro/.test(q || '') ? (resta ? (resta = 0, 2) : v[4]) : /Lo racconta/.test(q || '') ? v[5] : 0;
      await inizio(g, 'legno');
      for (const k of [0, 1, 2, 3]) {
        if (W.map !== TUTTI[k]) err.add(`atto ${k}: ${W.map}`); if (!W.free(W.hero.x, W.hero.y, W.hero)) err.add('arrivo ostruito ' + k); if (R.attoVq() !== k) err.add('atto ' + R.attoVq()); if (S.party.length !== 1) err.add('gruppo ' + S.party); pagina();
        for (const c of Object.keys(R.COSE57[k])) if (v[6] && c !== 'ferro') { await usa(c); if (!R.vistoVq(c)) err.add('non visto ' + c); }
        for (const c of Object.keys(R.GENTE57[k])) await parla(c, 2); if (S.party.length !== 1) err.add('gruppo ' + S.party);
        await usa(USA[k]); if (k === 3 && !R.vistoVq('ferro')) err.add('non visto ferro'); if (k === 3 && !S.flags.finita) { if (R.attoVq() !== 3) err.add('chi ci pensa va avanti'); await usa('ferro'); }
      }
      if (R.versoVq() !== v[7]) err.add(`finale ${R.versoVq()} invece di ${v[7]} (${vario})`); if (scontri.length !== 5) err.add('scontri ' + scontri);
      const nomi = scontri.map(s => s.split('(')[0]).join(' '), vuole = ['pratoVq', v[1] ? 'cassaVq' : 'cassaTVq', v[0] === 2 ? 'gualdoVq' : 'segheriaVq', v[4] ? 'ponteFeVq' : v[3] ? 'ponteVq' : 'ponteTVq', v[4] ? 'grifaFeVq' : 'grifaVq'].join(' '); if (nomi !== vuole) err.add(`${vario}: ${nomi} invece di ${vuole}`);
      if (fine !== 1) err.add('fine ' + fine); if (!finita('legno') || !finiVisti('legno')[v[7] - 1]) err.add('non segna la fine'); if (localStorage.getItem('suikofantasy.auto') !== 'intatto') err.add('ha toccato il salvataggio del gioco'); if (!st.peek('legno.auto')) err.add('nessun salvataggio della storia');
      pagina(); res.push(`${vario}: ${parole} parole, scontri ${scontri.join(' ')}`);
    }
    for (const f of ['story57', 'scene57', 'chars57']) { const t = await (await fetch(`/src/data/${f}.js`)).text(); for (const m of t.matchAll(/(?:^\s*|`|'|\\n)([a-zA-Z]\w*) (\w)\| /gm)) { if (!OK.includes(m[2])) err.add(`${f}: espressione ${m[1]} ${m[2]}`); if (!LOOKS[m[1]]) err.add(`${f}: parla ${m[1]}`); } for (const m of t.matchAll(/music\('(\w+)/g)) if (!TRACKS[m[1]]) err.add(`${f}: musica ${m[1]}`); if (/—/.test(t)) err.add(`${f}: lineetta`); }
    return { res, err: [...err] };
  }, [process.argv[2] === 'vere', +(process.argv[3] ?? 1), +(process.argv[4] ?? -1)]).catch(e => ({ res: [], err: [e.stack] }));
  console.log(out.res.join('\n')); console.log(out.err.length ? 'PROBLEMI\n' + out.err.join('\n') : 'Nessun problema'); await b.close(); process.exit(bad || out.err.length ? 1 : 0);
})();
