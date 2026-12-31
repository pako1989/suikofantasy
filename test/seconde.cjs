// Prova di «Le seconde scelte»: partite fino ai tre finali con scelte diverse, schemi, Quaderno, testi e riferimenti.
// Uso: python3 -m http.server 8123 & node test/seconde.cjs [vere [0|1|2] [giro 0-5]]   («vere» combatte davvero gli scontri, senza animazioni)
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] }), p = await b.newPage({ viewport: { width: 412, height: 860 } });
  let bad = 0; p.on('pageerror', e => { bad++; console.log('ERRORE', e.stack); }); p.on('console', m => { if (m.type() === 'error') { bad++; console.log('ERRORE', m.text()); } });
  await p.goto('http://localhost:8123/#prova'); await p.waitForFunction('window.ok', null, { timeout: 25000 });
  const out = await p.evaluate(async ([vere, diff, solo]) => {
    const { mira } = await import('/test/mira.js'), { g, S, auto, STORY, T } = window.G, W = g.world, st = await import('/src/state.js'), { inizio, finita, finiVisti } = await import('/src/data/storie.js'), { FIGHTS, ITEMS } = await import('/src/data/chars.js'), { LOOKS } = await import('/src/data/looks.js'), { TRACKS } = await import('/src/data/music.js'), { MAPS } = await import('/src/data/maps.js'), { ENVS } = await import('/src/data/envs.js'), R = await import('/src/data/story59.js'), { quaderno } = await import('/src/quaderno.js');
    const err = new Set(), res = [], OK = 'nfratsdcg'; for (const [k, m] of Object.entries(MAPS)) if (/Sz$/.test(k)) { if (!ENVS[m.env]) err.add('atmosfera ' + k); if (m.music && !TRACKS[m.music]) err.add('musica ' + k); for (const c of m.chests || []) if (!ITEMS[c[3]]) err.add('forziere ' + c[3]); }
    auto.on = true; auto.err = e => err.add('scena: ' + e.stack.split('\n').slice(0, 4).join(' ')); let fine = 0, parole = 0, scontri = []; auto.end = () => { fine++; };
    auto.log = (n, t) => { if (n === 'SPOSTATO') { err.add('spostato ' + t); return; } parole += String(t).split(/\s+/).length; if (/undefined|NaN|\[object/.test(n + t)) err.add('testo: ' + t); };
    const vb = g.battle.bind(g); g.battle = async (id, o) => { if (!FIGHTS[id]) err.add('scontro ' + id); if (S.party.length !== 4) err.add(`${id}: in ${S.party.length}`); const r = vere ? await vb(id, o) : 'win'; scontri.push(id + (vere ? `(${r || ''} ${S.party.map(k => k.slice(0, 2) + S.roster[k].lv + ':' + Math.round(S.roster[k].pv / st.stats(k).pv * 100)).join('/')})` : '')); return r; };
    const add = W.add.bind(W); W.add = n => { if (!n.cre && !n.spr && !LOOKS[n.look]) err.add('comparsa ' + n.look); return add(n); };
    const passa = (x, y, r = 1) => { const q = 12, h = W.hero, V = [[1, 0], [-1, 0], [0, 1], [0, -1]], s = [Math.round(h.x / q), Math.round(h.y / q)], L = [s], vis = new Set([s.join()]); while (L.length) { const [i, j] = L.shift(); if (Math.hypot(i * q / T - x - .5, j * q / T - y - .5) <= r) return true; for (const [a, c] of V) { const k = [i + a, j + c]; if (!vis.has(k.join()) && W.free(k[0] * q, k[1] * q, h)) { vis.add(k.join()); L.push(k); } } } return false; };
    const vai = (n, x, y, r) => { if (!passa(x, y, r)) err.add(`non si arriva a ${n} in ${W.map}`); };
    const parla = async (id, volte = 1) => { const e = W.ents.find(q => (q.id === id || q.look === id) && q.talk); if (!e) { err.add(`manca ${id} in ${W.map}`); return; } vai('persona ' + id, e.x / T - .5, e.y / T - .5, 2); if (!mira(W, e)) err.add(`Azione non prende ${id} in ${W.map}`); for (let i = 0; i < volte; i++) await W.run(e.talk); };
    const usa = async (id, r = 2.8) => { const e = W.stage.prop(id); if (!e?.act) { err.add('niente da toccare: ' + id + ' in ' + W.map); return; } vai(id, e.x / T - .5, e.y / T - .3, r); if (!mira(W, e)) err.add(`Azione non prende ${id} in ${W.map}`); await W.run(e.act.run); };
    const pagina = () => { const m = document.createElement('div'); quaderno(m); if (/undefined|NaN/.test(m.textContent)) err.add('quaderno: ' + m.textContent.slice(0, 200)); return m.textContent; };
    // Il bluff: più fama più ci credono, chi ne ha già sentita una meno, chi sa mai; la minaccia mantenuta rende, quella dimenticata costa
    { const { Core } = await import('/src/battle-core.js'), sf = S.flags; S.flags = { famaSz: 60 }; const vecchi = [S.party, S.roster]; S.roster = {}; S.party = []; for (const k of ['argiaSz', 'gaudenzioSz', 'tolomeoSz', 'settimioSz']) { st.addMember(k, 9); } S.party = Object.keys(S.roster);
      const c = new Core('rondaSz', () => .3), u = c.units[0], v = c.units.find(q => q.kind === 'fanteSz'), cane = c.units.find(q => q.kind === 'cagnaSz'); if (c.fama !== 60) err.add('fama ' + c.fama); const p60 = c.crede(v); c.fama = 90; if (!(c.crede(v) > p60)) err.add('la fama non conta'); c.fama = 60; if (c.crede(cane) !== 0) err.add('il cane ci crede');
      v.x = u.x + 2; v.y = u.y; const at = v.at; c.exec(u, { k: 'bluff', target: v }); if (!v.st.paura || v.at <= at || v.x !== u.x + 3) err.add('bluff riuscito: ' + [v.st.paura, v.at - at, v.x - u.x]); if (!(c.crede(v) < p60)) err.add('ci crede ancora uguale'); const f = c.fama; c.hurt([], u, v, { pow: 1, basic: 1 }); if (v.st.paura || c.fama <= f) err.add('minaccia mantenuta: ' + c.fama);
      v.st.paura = 1; const g = c.fama; c.startTurn(v); if (c.fama >= g) err.add('minaccia dimenticata: ' + c.fama); c.rand = () => .99; const h = c.fama; c.exec(u, { k: 'bluff', target: cane }); if (!cane.st.furia || c.fama >= h) err.add('bluff fallito'); [S.party, S.roster] = vecchi; S.flags = sf; }
    // [Settimio va (0) o resta (1), si dice (0) o no (1), si fonde (0) o no (1), si guarda in giro, finale, discorso]
    const V = [[0, 0, 1, 1, 1, ['noi', 'bucato', 'mura']], [1, 1, 0, 1, 2, ['casa', 'vittoria', 'drago']], [1, 0, 0, 1, 3, ['noi', 'mura', 'drago']], [1, 0, 1, 0, 1, ['drago', 'casa', 'mura']], [0, 1, 0, 0, 2, ['noi', 'bucato', 'mura']], [0, 0, 0, 0, 3, ['mura', 'vittoria', 'noi']]], TUTTI = ['guardSz', 'piazzaSz', 'campoSz', 'criptaSz', 'portaGSz'], USA = ['balcone59', 'gora59', 'bomba59', 'scala59', 'sportello59'];
    for (const vario of solo < 0 ? V.map((_, i) => i) : [solo]) {
      const v = V[vario]; fine = parole = 0; scontri = []; localStorage.setItem('suikofantasy.auto', 'intatto'); auto.discorso = () => v[5];
      auto.pick = (q, l) => /difficolt/.test(q || '') ? diff : /Settimio aspetta/.test(q || '') ? v[0] : /parlerà alla città/.test(q || '') ? v[1] : /ferro delle quattro/.test(q || '') ? v[2] : 0;
      await inizio(g, 'scelte');
      for (const k of [0, 1, 2, 3, 4]) {
        if (W.map !== TUTTI[k]) err.add(`atto ${k}: ${W.map}`); if (!W.free(W.hero.x, W.hero.y, W.hero)) err.add('arrivo ostruito ' + k); if (R.attoSz() !== k) err.add('atto ' + R.attoSz()); if (S.party.length !== 1) err.add('gruppo ' + S.party); pagina();
        for (const c of Object.keys(R.COSE59[k])) if (v[4]) { await usa(c); if (!R.vistoSz(c)) err.add('non visto ' + c); }
        for (const c of Object.keys(R.GENTE59[k])) await parla(c === 'quarto' ? R.quartoSz() : c, 2);
        await usa(USA[k]);
      }
      if (R.versoSz() !== v[4]) err.add(`finale ${R.versoSz()} invece di ${v[4]} (${vario})`);
      const nomi = scontri.map(s => s.split('(')[0]).join(' '), vuole = ['portaSz', 'rondaSz', 'bombardaSz', ['', 'finaleNSz', 'finaleSSz', 'finaleFSz'][v[4]]].join(' '); if (nomi !== vuole) err.add(`${vario}: ${nomi} invece di ${vuole}`);
      if (fine !== 1) err.add('fine ' + fine); if (!finita('scelte') || !finiVisti('scelte')[v[4] - 1]) err.add('non segna la fine'); if (localStorage.getItem('suikofantasy.auto') !== 'intatto') err.add('ha toccato il salvataggio del gioco'); if (!st.peek('scelte.auto')) err.add('nessun salvataggio della storia');
      pagina(); res.push(`${vario}: fama ${S.flags.famaSz}, ${parole} parole, scontri ${scontri.join(' ')}`);
    }
    for (const f of ['story59', 'scene59', 'chars59']) { const t = await (await fetch(`/src/data/${f}.js`)).text(); for (const m of t.matchAll(/(?:^\s*|`|'|\\n)([a-zA-Z]\w*) (\w)\| /gm)) { if (!OK.includes(m[2])) err.add(`${f}: espressione ${m[1]} ${m[2]}`); if (!LOOKS[m[1]]) err.add(`${f}: parla ${m[1]}`); } for (const m of t.matchAll(/music\('(\w+)/g)) if (!TRACKS[m[1]]) err.add(`${f}: musica ${m[1]}`); if (/—/.test(t)) err.add(`${f}: lineetta`); }
    return { res, err: [...err] };
  }, [process.argv[2] === 'vere', +(process.argv[3] ?? 1), +(process.argv[4] ?? -1)]).catch(e => ({ res: [], err: [e.stack] }));
  console.log(out.res.join('\n')); console.log(out.err.length ? 'PROBLEMI\n' + out.err.join('\n') : 'Nessun problema'); await b.close(); process.exit(bad || out.err.length ? 1 : 0);
})();
