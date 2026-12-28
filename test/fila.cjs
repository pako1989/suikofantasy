// Prova di «Contatevi»: partite fino ai tre finali, con file diverse e morti diversi, Quaderno, testi e riferimenti.
// Uso: python3 -m http.server 8123 & node test/fila.cjs [vere [0|1|2] [giro]]   («vere» combatte davvero gli scontri, senza animazioni)
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] }), p = await b.newPage({ viewport: { width: 412, height: 860 } });
  let bad = 0; p.on('pageerror', e => { bad++; console.log('ERRORE', e.stack); }); p.on('console', m => { if (m.type() === 'error') { bad++; console.log('ERRORE', m.text()); } });
  await p.goto('http://localhost:8123/#prova'); await p.waitForFunction('window.ok', null, { timeout: 25000 });
  const out = await p.evaluate(async ([vere, diff, solo]) => {
    const { mira } = await import('/test/mira.js'), { g, S, auto, STORY, T } = window.G, W = g.world, st = await import('/src/state.js'), { inizio, finita, finiVisti } = await import('/src/data/storie.js'), { FIGHTS, ITEMS } = await import('/src/data/chars.js'), { LOOKS } = await import('/src/data/looks.js'), { TRACKS } = await import('/src/data/music.js'), { MAPS } = await import('/src/data/maps.js'), { ENVS } = await import('/src/data/envs.js'), R = await import('/src/data/story50.js'), { quaderno } = await import('/src/quaderno.js');
    const err = new Set(), res = [], OK = 'nfratsdcg'; for (const [k, m] of Object.entries(MAPS)) if (/Fl$/.test(k)) { if (!ENVS[m.env]) err.add('atmosfera ' + k); if (m.music && !TRACKS[m.music]) err.add('musica ' + k); for (const c of m.chests || []) if (!ITEMS[c[3]]) err.add('forziere ' + c[3]); }
    auto.on = true; auto.err = e => err.add('scena: ' + e.stack.split('\n').slice(0, 4).join(' ')); let fine = 0, parole = 0, scontri = []; auto.end = () => { fine++; };
    auto.log = (n, t) => { const chi50 = Object.entries(R.NOMI50).find(([k, v]) => v === n)?.[0] || n; if (S.flags.mortiFl?.[chi50] && S.storia === 'fila') err.add(`parla da morto: ${n}: ${t}`); if (n === 'SPOSTATO') { err.add('spostato ' + t); return; } parole += String(t).split(/\s+/).length; if (/undefined|NaN|\[object/.test(n + t)) err.add('testo: ' + t); };
    const vb = g.battle.bind(g); g.battle = async (id, o) => { if (!FIGHTS[id]) err.add('scontro ' + id); const r = vere ? await vb(id, o) : 'win'; scontri.push(id + (vere ? `(${r || ''} ${S.party.map(k => k.slice(0, 2) + S.roster[k].lv + ':' + Math.round(S.roster[k].pv / st.stats(k).pv * 100)).join('/')})` : '')); return r; };
    const add = W.add.bind(W); W.add = n => { if (!n.cre && !n.spr && !LOOKS[n.look]) err.add('comparsa ' + n.look); return add(n); };
    const passa = (x, y, r = 1) => { const q = 12, h = W.hero, V = [[1, 0], [-1, 0], [0, 1], [0, -1]], s = [Math.round(h.x / q), Math.round(h.y / q)], L = [s], vis = new Set([s.join()]); while (L.length) { const [i, j] = L.shift(); if (Math.hypot(i * q / T - x - .5, j * q / T - y - .5) <= r) return true; for (const [a, c] of V) { const k = [i + a, j + c]; if (!vis.has(k.join()) && W.free(k[0] * q, k[1] * q, h)) { vis.add(k.join()); L.push(k); } } } return false; };
    const vai = (n, x, y, r) => { if (!passa(x, y, r)) err.add(`non si arriva a ${n} in ${W.map}`); };
    const parla = async (id, volte = 1) => { const e = W.ents.find(q => (q.id === id || q.look === id) && q.talk); if (!e) { err.add(`manca ${id} in ${W.map}`); return; } vai('persona ' + id, e.x / T - .5, e.y / T - .5, 2); if (!mira(W, e)) err.add(`Azione non prende ${id} in ${W.map}`); for (let i = 0; i < volte; i++) await W.run(e.talk); };
    const usa = async (id, r = 2.8) => { const e = W.stage.prop(id); if (!e?.act) { err.add('niente da toccare: ' + id + ' in ' + W.map); return; } vai(id, e.x / T - .5, e.y / T - .3, r); if (!mira(W, e)) err.add(`Azione non prende ${id} in ${W.map}`); await W.run(e.act.run); };
    const pagina = () => { const m = document.createElement('div'); quaderno(m); if (/undefined|NaN/.test(m.textContent)) err.add('quaderno: ' + m.textContent.slice(0, 200)); return m.textContent; };
    // Le file: le prime due notti si può salvare tutti, la terza no. Ogni regola serve, e ognuna ha una fila in cui è lei a decidere
    const { soluzioni, marcia } = await import('/src/cordata.js'), giri = L => L.length < 2 ? [L] : L.flatMap((k, i) => giri([...L.slice(0, i), ...L.slice(i + 1)]).map(r => [k, ...r])), numeri = [];
    const file = (q, n) => { const Z = soluzioni(q), ids = q.gente.map(g => g.id); numeri.push(`notte ${n}, in ${ids.length}: ${Z.length} file buone`); if (n < 2 ? !Z.length : Z.length) err.add(`notte ${n}: ${Z.length} file buone`); if (n === 2) return; if (Z.length > 60) err.add(`notte ${n}: troppo facile`);
      const tutte = giri(ids.slice(1)).map(f => [ids[0], ...f]); for (const r of q.regole) { if (r.chi.some(k => !G50[k])) err.add('regola su nessuno ' + r.k); if (soluzioni({ ...q, regole: q.regole.filter(x => x !== r) }).length === Z.length) err.add(`notte ${n}: regola inutile ${r.k}`); const f = tutte.find(f => marcia(q, f).r === r.r); if (!f) err.add(`notte ${n}: la regola ${r.k} non decide mai`); else if (!ids.includes(marcia(q, f).perso)) err.add(`notte ${n}: si perde ${marcia(q, f).perso}`); } };
    const G50 = R.NOMI50, senza = (q, r) => giri(q.gente.map(g => g.id).slice(1)).map(f => ['tulliaFl', ...f]).find(f => marcia(q, f).r === q.regole.find(x => x.k === r).r);
    // [regola rotta la prima notte, la seconda, chi resta ultimo la terza, si guarda in giro, si apre la lettera, si tace, finale, morti]
    const V = [[0, 0, 0, 1, 0, 0, 1, 1], ['ponte', 'mani', 'folcoFl', 1, 0, 0, 2, 4], ['gamba', 'passi', 'sorenFl', 0, 0, 1, 3, 4], [0, 0, 0, 0, 1, 0, 1, 1], [0, 'ghiaccio', 'nevioFl', 0, 0, 0, 2, 3], ['lume', 0, 'ornellaFl', 1, 0, 1, 3, 3], ['legato', 'chiude', 'folcoFl', 0, 0, 1, 3, 4], ['piccolo', 0, 'mirellaFl', 0, 0, 0, 2, 3]], TUTTI = ['casermaFl', 'grottaFl', 'cantonieraFl'], SOLO = { lettera: 1 };
    for (const vario of solo < 0 ? V.map((_, i) => i) : [solo]) {
      const v = V[vario]; let resta = 1; fine = parole = 0; scontri = []; localStorage.setItem('suikofantasy.auto', 'intatto');
      auto.cordata = q => { const n = R.attoFl(); if (vario < 5) file(q, n); if (n === 2) { if (resta) { resta = 0; return null; } if (!q.no(['tulliaFl', 'cescoFl'])) err.add('Cesco può restare ultimo'); return [...q.gente.map(g => g.id).filter(k => k !== v[2]), v[2]]; } return v[n] ? senza(q, v[n]) : soluzioni(q)[0]; };
      auto.pick = (q, l) => /difficolt/.test(q || '') ? diff : /da leggere gi/.test(q || '') ? v[4] : /Folco è seduto/.test(q || '') ? (v[3] && v[6] !== 1 ? 0 : 2) : /Che cosa fa Tullia/.test(q || '') ? v[5] : 0;
      const casa = (m, n) => { if (W.map !== m) err.add(`${n}: ${W.map}`); if (!W.free(W.hero.x, W.hero.y, W.hero)) err.add('arrivo ostruito ' + n); pagina(); };
      await inizio(g, 'fila');
      for (const k of [0, 1, 2]) {
        casa(TUTTI[k], 'atto ' + k); if (R.attoFl() !== k) err.add('atto ' + R.attoFl()); if (S.party.length !== 1) err.add('gruppo ' + S.party);
        for (const c of Object.keys(R.COSE50[k])) if (v[3] || SOLO[c]) { await usa(c); if (S.flags.finita) break; if (!R.vistoFl(c)) err.add('non visto ' + c); }
        if (S.flags.finita) break; for (const c of Object.keys(R.GENTE50[k])) if (R.vivo(c) && c !== 'folcoFl') await parla(c, 2);
        await parla('folcoFl'); if (S.flags.finita) break; for (const r of Object.keys(R.REGOLE50[k])) if (!R.sai(r)) err.add('nessuno dice ' + r);
        await usa('fila50'); if (k === 2 && !S.flags.finita) { if (R.attoFl() !== 2 || !W.free(W.hero.x, W.hero.y, W.hero)) err.add('chi resta non resta'); await usa('fila50'); }
      }
      if (R.versoFl() !== v[6]) err.add(`finale ${R.versoFl()} invece di ${v[6]} (${vario})`); if (Object.keys(S.flags.mortiFl).length !== v[7]) err.add(`${vario}: morti ${Object.keys(S.flags.mortiFl)}`); if (scontri.length !== 3) err.add('scontri ' + scontri);
      if (fine !== 1) err.add('fine ' + fine); if (!finita('fila') || !finiVisti('fila')[v[6] - 1]) err.add('non segna la fine'); if (localStorage.getItem('suikofantasy.auto') !== 'intatto') err.add('ha toccato il salvataggio del gioco'); if (!st.peek('fila.auto')) err.add('nessun salvataggio della storia');
      pagina(); res.push(`${vario}: ${parole} parole, morti ${Object.keys(S.flags.mortiFl)}, scontri ${scontri.join(' ')}`);
    }
    res.push([...new Set(numeri)].join(' · '));
    for (const f of ['story50', 'scene50', 'chars50']) { const t = await (await fetch(`/src/data/${f}.js`)).text(); for (const m of t.matchAll(/(?:^\s*|`|'|\\n)([a-zA-Z]\w*) (\w)\| /gm)) { if (!OK.includes(m[2])) err.add(`${f}: espressione ${m[1]} ${m[2]}`); if (!LOOKS[m[1]]) err.add(`${f}: parla ${m[1]}`); if (m[1] === 'latta' && /[a-zà-ù]{3}/.test(t.slice(m.index + m[0].length).split(/\n|\\n|`|\$|'\)/)[0])) err.add(`${f}: Latta parla in minuscolo`); } for (const m of t.matchAll(/music\('(\w+)/g)) if (!TRACKS[m[1]]) err.add(`${f}: musica ${m[1]}`); if (/—/.test(t)) err.add(`${f}: lineetta`); }
    return { res, err: [...err] };
  }, [process.argv[2] === 'vere', +(process.argv[3] ?? 1), +(process.argv[4] ?? -1)]).catch(e => ({ res: [], err: [e.stack] }));
  console.log(out.res.join('\n')); console.log(out.err.length ? 'PROBLEMI\n' + out.err.join('\n') : 'Nessun problema'); await b.close(); process.exit(bad || out.err.length ? 1 : 0);
})();
