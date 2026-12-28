// Prova di «Sotto la terza asse»: cinque partite fino ai tre finali, con nascondigli diversi, Quaderno, testi e riferimenti.
// Uso: python3 -m http.server 8123 & node test/casa.cjs [vere [0|1|2] [giro]]   («vere» combatte davvero gli scontri, senza animazioni)
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] }), p = await b.newPage({ viewport: { width: 412, height: 860 } });
  let bad = 0; p.on('pageerror', e => { bad++; console.log('ERRORE', e.stack); }); p.on('console', m => { if (m.type() === 'error') { bad++; console.log('ERRORE', m.text()); } });
  await p.goto('http://localhost:8123/#prova'); await p.waitForFunction('window.ok', null, { timeout: 25000 });
  const out = await p.evaluate(async ([vere, diff, solo]) => {
    const { mira } = await import('/test/mira.js'), { g, S, auto, STORY, T } = window.G, W = g.world, st = await import('/src/state.js'), { inizio, finita, finiVisti } = await import('/src/data/storie.js'), { FIGHTS, ITEMS } = await import('/src/data/chars.js'), { LOOKS } = await import('/src/data/looks.js'), { TRACKS } = await import('/src/data/music.js'), { MAPS } = await import('/src/data/maps.js'), { ENVS } = await import('/src/data/envs.js'), R = await import('/src/data/story47.js'), { quaderno } = await import('/src/quaderno.js');
    const err = new Set(), res = [], OK = 'nfratsdcg'; for (const [k, m] of Object.entries(MAPS)) if (/As$/.test(k)) { if (!ENVS[m.env]) err.add('atmosfera ' + k); if (m.music && !TRACKS[m.music]) err.add('musica ' + k); for (const c of m.chests || []) if (!ITEMS[c[3]]) err.add('forziere ' + c[3]); }
    auto.on = true; auto.err = e => err.add('scena: ' + e.stack.split('\n').slice(0, 4).join(' ')); let fine = 0, parole = 0, scontri = []; auto.end = () => { fine++; };
    auto.log = (n, t) => { if (n === 'SPOSTATO') { err.add('spostato ' + t); return; } parole += String(t).split(/\s+/).length; if (/undefined|NaN|\[object/.test(n + t)) err.add('testo: ' + t); };
    const vb = g.battle.bind(g); g.battle = async (id, o) => { if (!FIGHTS[id]) err.add('scontro ' + id); const r = vere ? await vb(id, o) : 'win'; scontri.push(id + (vere ? `(${r || ''} ${S.party.map(k => k.slice(0, 2) + S.roster[k].lv + ':' + Math.round(S.roster[k].pv / st.stats(k).pv * 100)).join('/')})` : '')); return r; };
    const add = W.add.bind(W); W.add = n => { if (!n.cre && !n.spr && !LOOKS[n.look]) err.add('comparsa ' + n.look); return add(n); };
    const passa = (x, y, r = 1) => { const q = 12, h = W.hero, V = [[1, 0], [-1, 0], [0, 1], [0, -1]], s = [Math.round(h.x / q), Math.round(h.y / q)], L = [s], vis = new Set([s.join()]); while (L.length) { const [i, j] = L.shift(); if (Math.hypot(i * q / T - x - .5, j * q / T - y - .5) <= r) return true; for (const [a, c] of V) { const k = [i + a, j + c]; if (!vis.has(k.join()) && W.free(k[0] * q, k[1] * q, h)) { vis.add(k.join()); L.push(k); } } } return false; };
    const vai = (n, x, y, r) => { if (!passa(x, y, r)) err.add(`non si arriva a ${n} in ${W.map}`); };
    const parla = async (id, volte = 1) => { const e = W.ents.find(q => (q.id === id || q.look === id) && q.talk); if (!e) { err.add(`manca ${id} in ${W.map}`); return; } vai('persona ' + id, e.x / T - .5, e.y / T - .5, 2); if (!mira(W, e)) err.add(`Azione non prende ${id} in ${W.map}`); for (let i = 0; i < volte; i++) await W.run(e.talk); };
    const usa = async (id, r = 2.8) => { const e = W.stage.prop(id); if (!e?.act) { err.add('niente da toccare: ' + id + ' in ' + W.map); return; } vai(id, e.x / T - .5, e.y / T - .3, r); if (!mira(W, e)) err.add(`Azione non prende ${id} in ${W.map}`); await W.run(e.act.run); };
    const pagina = () => { const m = document.createElement('div'); quaderno(m); if (/undefined|NaN/.test(m.textContent)) err.add('quaderno: ' + m.textContent.slice(0, 200)); return m.textContent; };
    // I nascondigli: un posto solo è pienamente giusto, ogni posto sbagliato ha un perché che si può sapere guardando, e chi sa tutto può arrivarci
    const N = await import('/src/nascondi.js'), TUTTO = R.COSE47.map(o => Object.values(o).flatMap(c => c[2])).flat(); for (const o of R.GENTE47) for (const k in o) if (typeof o[k] !== 'function') err.add('persona muta ' + k);
    for (const k of TUTTO) if (!R.FATTI[k]) err.add('fatto sconosciuto ' + k); for (const k in R.FATTI) for (const q of R.FATTI[k][0]) if (!N.POSTI[q]) err.add('posto sconosciuto ' + q);
    const esamina = (q, i) => { const P = Object.keys(N.POSTI), due = P.filter(k => q.posti[k]?.[0] === 2); if (due.length !== 1) err.add(`nascondiglio ${i}: ${due.length} posti giusti`); for (const k of P) { if (!q.posti[k] && !q.no?.[k]) err.add(`nascondiglio ${i}: manca ${k}`); if (q.posti[k]?.[0] === 0 && !q.note[k]?.length && !q.no?.[k]) err.add(`nascondiglio ${i}: niente spiega ${k}`); } if (!Object.values(q.posti).some(v => v[0] === 1)) err.add(`nascondiglio ${i}: manca una via di mezzo`); };
    const COSE = [['fuori0As', 'casa0As'], ['casa60As'], ['casa90As'], ['casa30As'], ['casa0As'], ['casa29As']];
    // [posto per ogni cosa, finale, che cosa si apre la prima sera, si guarda in giro]
    const G = [{ d: ['camino', 'gradino', 'architrave'], fine: 1, apre: [], gira: 1 }, { d: ['cantina', 'trave', 'gradino'], fine: 2, apre: ['trave', 'camino'], gira: 1 }, { d: ['trave', 'camino', 'pozzo'], fine: 3, apre: [], gira: 0 }, { d: ['architrave', 'gradino', 'architrave'], fine: 3, apre: ['architrave', 'gradino', 'cantina', 'pozzo', 'noce'], gira: 1 }, { d: ['pozzo', 'asse', 'architrave'], fine: 2, apre: [], gira: 1 }];
    for (const vario of solo < 0 ? [0, 1, 2, 3, 4] : [solo]) {
      const v = G[vario]; let n = 0, chiave = ''; fine = parole = 0; scontri = []; localStorage.setItem('suikofantasy.auto', 'intatto'); auto.nascondi = q => { if (v.gira && !v.apre.includes('architrave')) esamina(q, n); if (n === 2 && v.apre.includes('architrave') && q.posti.architrave[0] !== 0) err.add('aprire non cambia niente'); return v.d[n++]; };
      auto.pick = (q, l) => /difficolt/.test(q || '') ? diff : /Guardarci dentro/.test(q || '') ? +v.apre.includes(chiave) : 0;
      const casa = (m, n) => { if (W.map !== m) err.add(`${n}: ${W.map}`); if (!W.free(W.hero.x, W.hero.y, W.hero)) err.add('arrivo ostruito ' + n); pagina(); };
      await inizio(g, 'casa'); const visti = new Set();
      for (let k = 0; k < 6; k++) {
        casa(COSE[k].at(-1), 'atto ' + k); if (R.attoAs() !== k) err.add('atto ' + R.attoAs()); if (W.hero.look !== ['eddaAs', 'albinaAs', 'gerlandoAs', 'erminaAs', 'eddaAs', 'erminaAs'][k]) err.add('si guida ' + W.hero.look); if (S.party.length !== 1 || Object.keys(S.roster).length !== 1) err.add('gruppo ' + S.party);
        for (const m of COSE[k].slice().reverse()) {
          if (W.map !== m) { const e = MAPS[W.map].exits[0]; vai('uscita di ' + W.map, e.x + e.w / 2 - .5, e.y - .5, 1.6); W.enter(m, e.tx, e.ty, e.dir, true); if (!W.free(W.hero.x, W.hero.y, W.hero)) err.add('arrivo ostruito in ' + m); for (const d of MAPS[m].doors || []) vai('porta di ' + m, d.x, d.y, 1.4); }
          if (v.gira) for (const c of Object.keys(R.COSE47[k])) if (W.stage.prop(c)?.act) { chiave = c; await usa(c); visti.add(k + c); if (R.COSE47[k][c][3] && R.aperto(c) !== v.apre.includes(c)) err.add('apertura ' + c); }
          if (v.gira) for (const c of Object.keys(R.GENTE47[k])) if (W.ents.some(e => e.look === c)) { await parla(c, 2); visti.add(k + c); }
        }
        if (v.gira) for (const c of [...Object.keys(R.COSE47[k]), ...Object.keys(R.GENTE47[k])]) if (!visti.has(k + c)) err.add(`non si trova ${c} nell'atto ${k}`);
        if (k === 0 && W.map !== 'casa0As') W.enter('casa0As', 9, 10.6, 'up', true); if (k === 4) await parla('olmoGAs'); else await usa(k === 5 ? 'asse' : 'nicchia');
      }
      if (S.flags.doveAs.join() !== v.d.join()) err.add('nascosti ' + S.flags.doveAs); if (R.versoAs() !== v.fine) err.add(`finale ${R.versoAs()} invece di ${v.fine} (${vario})`); if (scontri.length !== 4) err.add('scontri ' + scontri); if (v.gira) for (const k in R.FATTI) if (!R.sa(k)) err.add('non si impara ' + k);
      if (fine !== 1) err.add('fine ' + fine); if (!finita('casa') || !finiVisti('casa')[v.fine - 1]) err.add('non segna la fine'); if (localStorage.getItem('suikofantasy.auto') !== 'intatto') err.add('ha toccato il salvataggio del gioco'); if (!st.peek('casa.auto')) err.add('nessun salvataggio della storia');
      pagina(); res.push(`${vario}: ${parole} parole, nascosti ${S.flags.nascAs}, scontri ${scontri.join(' ')}`);
    }
    for (const f of ['story47', 'scene47', 'chars47']) { const t = await (await fetch(`/src/data/${f}.js`)).text(); for (const m of t.matchAll(/(?:^\s*|`|'|\\n)([a-zA-Z]\w*) (\w)\| /gm)) { if (!OK.includes(m[2])) err.add(`${f}: espressione ${m[1]} ${m[2]}`); if (!LOOKS[m[1]]) err.add(`${f}: parla ${m[1]}`); if (m[1] === 'latta' && /[a-zà-ù]{3}/.test(t.slice(m.index + m[0].length).split(/\n|\\n|`|\$|'\)/)[0])) err.add(`${f}: Latta parla in minuscolo`); } for (const m of t.matchAll(/music\('(\w+)/g)) if (!TRACKS[m[1]]) err.add(`${f}: musica ${m[1]}`); if (/—/.test(t)) err.add(`${f}: lineetta`); }
    return { res, err: [...err] };
  }, [process.argv[2] === 'vere', +(process.argv[3] ?? 1), +(process.argv[4] ?? -1)]).catch(e => ({ res: [], err: [e.stack] }));
  console.log(out.res.join('\n')); console.log(out.err.length ? 'PROBLEMI\n' + out.err.join('\n') : 'Nessun problema'); await b.close(); process.exit(bad || out.err.length ? 1 : 0);
})();
