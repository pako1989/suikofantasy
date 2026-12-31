// Prova di «Cinque chiavi»: partite fino ai tre finali con scelte diverse, schemi, Quaderno, testi e riferimenti.
// Uso: python3 -m http.server 8123 & node test/cinque.cjs [vere [0|1|2] [giro 0-11]]   («vere» combatte davvero gli scontri, senza animazioni)
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] }), p = await b.newPage({ viewport: { width: 412, height: 860 } });
  let bad = 0; p.on('pageerror', e => { bad++; console.log('ERRORE', e.stack); }); p.on('console', m => { if (m.type() === 'error') { bad++; console.log('ERRORE', m.text()); } });
  await p.goto('http://localhost:8123/#prova'); await p.waitForFunction('window.ok', null, { timeout: 25000 });
  const out = await p.evaluate(async ([vere, diff, solo]) => {
    const { mira } = await import('/test/mira.js'), { g, S, auto, STORY, T } = window.G, W = g.world, st = await import('/src/state.js'), { inizio, finita, finiVisti } = await import('/src/data/storie.js'), { FIGHTS, ITEMS } = await import('/src/data/chars.js'), { LOOKS } = await import('/src/data/looks.js'), { TRACKS } = await import('/src/data/music.js'), { MAPS } = await import('/src/data/maps.js'), { ENVS } = await import('/src/data/envs.js'), R = await import('/src/data/story58.js'), { quaderno } = await import('/src/quaderno.js');
    const err = new Set(), res = [], OK = 'nfratsdcg'; for (const [k, m] of Object.entries(MAPS)) if (/Kc$/.test(k)) { if (!ENVS[m.env]) err.add('atmosfera ' + k); if (m.music && !TRACKS[m.music]) err.add('musica ' + k); for (const c of m.chests || []) if (!ITEMS[c[3]]) err.add('forziere ' + c[3]); }
    auto.on = true; auto.err = e => err.add('scena: ' + e.stack.split('\n').slice(0, 4).join(' ')); let fine = 0, parole = 0, scontri = []; auto.end = () => { fine++; };
    auto.log = (n, t) => { if (n === 'SPOSTATO') { err.add('spostato ' + t); return; } parole += String(t).split(/\s+/).length; if (/undefined|NaN|\[object/.test(n + t)) err.add('testo: ' + t); };
    const vb = g.battle.bind(g); g.battle = async (id, o) => { if (!FIGHTS[id]) err.add('scontro ' + id); if (S.party.length !== 4) err.add(`${id}: in ${S.party.length}`); if (FIGHTS[id].foes.some(([k]) => k.replace('EKc', 'Kc') === R.trKc()) && S.party.includes(R.trKc())) err.add(id + ': sta da due parti'); const r = vere ? await vb(id, o) : 'win'; scontri.push(id + (vere ? `(${r || ''} ${S.party.map(k => k.slice(0, 2) + S.roster[k].lv + ':' + Math.round(S.roster[k].pv / st.stats(k).pv * 100)).join('/')})` : '')); return r; };
    const add = W.add.bind(W); W.add = n => { if (!n.cre && !n.spr && !LOOKS[n.look]) err.add('comparsa ' + n.look); return add(n); };
    const passa = (x, y, r = 1) => { const q = 12, h = W.hero, V = [[1, 0], [-1, 0], [0, 1], [0, -1]], s = [Math.round(h.x / q), Math.round(h.y / q)], L = [s], vis = new Set([s.join()]); while (L.length) { const [i, j] = L.shift(); if (Math.hypot(i * q / T - x - .5, j * q / T - y - .5) <= r) return true; for (const [a, c] of V) { const k = [i + a, j + c]; if (!vis.has(k.join()) && W.free(k[0] * q, k[1] * q, h)) { vis.add(k.join()); L.push(k); } } } return false; };
    const vai = (n, x, y, r) => { if (!passa(x, y, r)) err.add(`non si arriva a ${n} in ${W.map}`); };
    const parla = async (id, volte = 1) => { const e = W.ents.find(q => (q.id === id || q.look === id) && q.talk); if (!e) { err.add(`manca ${id} in ${W.map}`); return; } vai('persona ' + id, e.x / T - .5, e.y / T - .5, 2); if (!mira(W, e)) err.add(`Azione non prende ${id} in ${W.map}`); for (let i = 0; i < volte; i++) await W.run(e.talk); };
    const usa = async (id, r = 2.8) => { const e = W.stage.prop(id); if (!e?.act) { err.add('niente da toccare: ' + id + ' in ' + W.map); return; } vai(id, e.x / T - .5, e.y / T - .3, r); if (!mira(W, e)) err.add(`Azione non prende ${id} in ${W.map}`); await W.run(e.act.run); };
    const pagina = () => { const m = document.createElement('div'); quaderno(m); if (/undefined|NaN/.test(m.textContent)) err.add('quaderno: ' + m.textContent.slice(0, 200)); return m.textContent; };
    // Gli indizi: con la lampada e un'altra cosa si arriva sempre a una persona sola, con uno mai; ogni indizio va d'accordo con chi è stato
    S.flags ||= {}; for (const tr of R.QUATTRO) { S.flags.trKc = tr; const I = Object.keys(R.INDIZI58); for (const k of I) { if (!R.INDIZI58[k].va(tr)) err.add(`${k} scagiona ${tr}`); if (R.sospetti([k]).length !== 2) err.add(`${k} da solo: ${R.sospetti([k])}`); if (k !== 'lume' && R.sospetti(['lume', k]).join() !== tr) err.add(`lume e ${k}: ${R.sospetti(['lume', k])} per ${tr}`); } if (R.sospetti(I).join() !== tr) err.add('tutti gli indizi: ' + tr); }
    delete auto.traditore; { const v = [], c = S.flags; for (let i = 0; i < 9; i++) v.push(R.pesca()); if (new Set(v.slice(0, 4)).size !== 4 || new Set(v.slice(4, 8)).size !== 4 || v.some((k, i) => k === v[i - 1])) err.add('estrazione: ' + v); }
    // [chi è, chi si accusa (0 giusto, 1 sbagliato, 2 nessuno), legato, firma, si guarda in giro, finale, chi resta indietro]
    const V = [[0, 0, 0, 0, 1, 1, 0], [1, 1, 0, 0, 0, 2, 1], [2, 2, 0, 0, 1, 2, 2], [3, 0, 1, 0, 1, 2, 3], [1, 0, 0, 0, 0, 1, 2], [2, 0, 1, 1, 1, 3, 0], [0, 1, 0, 1, 0, 3, 3], [3, 0, 0, 0, 1, 1, 1], [0, 0, 1, 0, 1, 2, 1], [3, 1, 0, 0, 1, 2, 0], [2, 0, 0, 0, 1, 1, 3], [0, 2, 0, 0, 0, 2, 1]], TUTTI = ['fondaKc', 'lampadeKc', 'dormeKc', 'pompeKc', 'dentroKc'], USA = ['giu0', 'giu1', 'giu2', 'tavolo58', 'cassa58'];
    for (const vario of solo < 0 ? V.map((_, i) => i) : [solo]) {
      const v = V[vario], tr = R.QUATTRO[v[0]], altro = R.QUATTRO[(v[0] + 1) % 4]; let ripensa = 1; fine = parole = 0; scontri = []; localStorage.setItem('suikofantasy.auto', 'intatto'); auto.traditore = tr;
      auto.taccuino = q => { if (!q.accusa) return null; if (v[4] && q.indizi.length !== 4) err.add('indizi ' + q.indizi.length); if (ripensa) { ripensa = 0; return null; } return [tr, altro, 'nessuno'][v[1]]; };
      auto.pick = (q, l) => /difficolt/.test(q || '') ? diff : /Chi resta indietro/.test(q || '') ? v[6] : /ha ancora la sua chiave/.test(q || '') ? v[2] : /aspetta, con la penna/.test(q || '') ? v[3] : 0;
      await inizio(g, 'cinque');
      for (const k of [0, 1, 2, 3, 4]) {
        if (W.map !== TUTTI[k]) err.add(`atto ${k}: ${W.map}`); if (!W.free(W.hero.x, W.hero.y, W.hero)) err.add('arrivo ostruito ' + k); if (R.attoKc() !== k) err.add('atto ' + R.attoKc()); if (S.party.length !== 1) err.add('gruppo ' + S.party); if (R.trKc() !== tr) err.add('non è ' + tr); pagina();
        for (const c of Object.keys(R.COSE58[k])) if (v[4]) { await usa(c); if (!R.vistoKc(c)) err.add('non visto ' + c); }
        for (const c of Object.keys(R.GENTE58[k])) await parla(c, 2); if (document.getElementById('taccuinoKc')?.classList.contains('hide') !== false) err.add('manca il taccuino ' + k); await R.apriTaccuino();
        await usa(USA[k]); if (k === 3) { if (R.attoKc() !== 3) err.add('chi ci pensa va avanti'); await usa(USA[3]); }
      }
      if (R.versoKc() !== v[5]) err.add(`finale ${R.versoKc()} invece di ${v[5]} (${vario})`);
      const nomi = scontri.map(s => s.split('(')[0]).join(' '), vuole = ['lampadeKc', 'dormitoKc', 'pompeKc', ...(v[3] ? [] : [v[1] ? 'ravelli' + tr : v[2] ? 'ravelliLKc' : 'ravelliKc'])].join(' '); if (nomi !== vuole) err.add(`${vario}: ${nomi} invece di ${vuole}`);
      if (fine !== 1) err.add('fine ' + fine); if (!finita('cinque') || !finiVisti('cinque')[v[5] - 1]) err.add('non segna la fine'); if (localStorage.getItem('suikofantasy.auto') !== 'intatto') err.add('ha toccato il salvataggio del gioco'); if (!st.peek('cinque.auto')) err.add('nessun salvataggio della storia');
      pagina(); res.push(`${vario} (${tr}): ${parole} parole, scontri ${scontri.join(' ')}`);
    }
    for (const f of ['story58', 'scene58', 'chars58']) { const t = await (await fetch(`/src/data/${f}.js`)).text(); for (const m of t.matchAll(/(?:^\s*|`|'|\\n)([a-zA-Z]\w*) (\w)\| /gm)) { if (!OK.includes(m[2])) err.add(`${f}: espressione ${m[1]} ${m[2]}`); if (!LOOKS[m[1]]) err.add(`${f}: parla ${m[1]}`); } for (const m of t.matchAll(/music\('(\w+)/g)) if (!TRACKS[m[1]]) err.add(`${f}: musica ${m[1]}`); if (/—/.test(t)) err.add(`${f}: lineetta`); }
    return { res, err: [...err] };
  }, [process.argv[2] === 'vere', +(process.argv[3] ?? 1), +(process.argv[4] ?? -1)]).catch(e => ({ res: [], err: [e.stack] }));
  console.log(out.res.join('\n')); console.log(out.err.length ? 'PROBLEMI\n' + out.err.join('\n') : 'Nessun problema'); await b.close(); process.exit(bad || out.err.length ? 1 : 0);
})();
