// Prova de «La versione ufficiale»: partite fino ai tre finali con scelte diverse, schemi, Quaderno, testi e riferimenti.
// Uso: python3 -m http.server 8123 & node test/cronaca.cjs [vere [0|1|2] [giro]]   («vere» combatte davvero gli scontri, senza animazioni)
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] }), p = await b.newPage({ viewport: { width: 412, height: 860 } });
  let bad = 0; p.on('pageerror', e => { bad++; console.log('ERRORE', e.stack); }); p.on('console', m => { if (m.type() === 'error') { bad++; console.log('ERRORE', m.text()); } });
  await p.goto('http://localhost:8123/#prova'); await p.waitForFunction('window.ok', null, { timeout: 25000 });
  const out = await p.evaluate(async ([vere, diff, solo]) => {
    const { mira } = await import('/test/mira.js'), { g, S, auto, STORY, T } = window.G, W = g.world, st = await import('/src/state.js'), { inizio, finita, finiVisti } = await import('/src/data/storie.js'), { FIGHTS, ITEMS } = await import('/src/data/chars.js'), { LOOKS } = await import('/src/data/looks.js'), { TRACKS } = await import('/src/data/music.js'), { MAPS, ARENAS } = await import('/src/data/maps.js'), { ENVS } = await import('/src/data/envs.js'), R = await import('/src/data/story61.js'), { quaderno } = await import('/src/quaderno.js');
    const err = new Set(), res = [], OK = 'nfratsdcg'; for (const [k, m] of Object.entries(MAPS)) if (/Vu$/.test(k)) { if (!ENVS[m.env]) err.add('atmosfera ' + k); if (m.music && !TRACKS[m.music]) err.add('musica ' + k); }
    auto.on = true; auto.err = e => err.add('scena: ' + e.stack.split('\n').slice(0, 4).join(' ')); let fine = 0, parole = 0, scontri = []; auto.end = () => { fine++; };
    auto.log = (n, t) => { if (n === 'SPOSTATO') { err.add('spostato ' + t); return; } parole += String(t).split(/\s+/).length; if (/undefined|NaN|\[object/.test(n + t)) err.add('testo: ' + t); };
    const vb = g.battle.bind(g); g.battle = async (id, o) => { if (!FIGHTS[id]) err.add('scontro ' + id); const r = vere ? await vb(id, o) : 'win'; scontri.push(id + (vere ? `(${r || ''} ${S.party.map(k => k.slice(0, 2) + S.roster[k].lv + ':' + Math.round(S.roster[k].pv / st.stats(k).pv * 100)).join('/')})` : '')); return r; };
    const add = W.add.bind(W); W.add = n => { if (!n.cre && !n.spr && !LOOKS[n.look]) err.add('comparsa ' + n.look); return add(n); };
    const passa = (x, y, r = 1) => { const q = 12, h = W.hero, V = [[1, 0], [-1, 0], [0, 1], [0, -1]], s = [Math.round(h.x / q), Math.round(h.y / q)], L = [s], vis = new Set([s.join()]); while (L.length) { const [i, j] = L.shift(); if (Math.hypot(i * q / T - x - .5, j * q / T - y - .5) <= r) return true; for (const [a, c] of V) { const k = [i + a, j + c]; if (!vis.has(k.join()) && W.free(k[0] * q, k[1] * q, h)) { vis.add(k.join()); L.push(k); } } } return false; };
    const vai = (n, x, y, r) => { if (!passa(x, y, r)) err.add(`non si arriva a ${n} in ${W.map}`); };
    const parla = async (id, volte = 1) => { const e = W.ents.find(q => (q.id === id || q.look === id) && q.talk); if (!e) { err.add(`manca ${id} in ${W.map}`); return; } vai('persona ' + id, e.x / T - .5, e.y / T - .5, 2); if (!mira(W, e)) err.add(`Azione non prende ${id} in ${W.map}`); for (let i = 0; i < volte; i++) await W.run(e.talk); };
    const usa = async (id, r = 2.8) => { const e = W.stage.prop(id); if (!e?.act) { err.add('niente da toccare: ' + id + ' in ' + W.map); return; } vai(id, e.x / T - .5, e.y / T - .3, r); if (!mira(W, e)) err.add(`Azione non prende ${id} in ${W.map}`); await W.run(e.act.run); };
    const pagina = () => { const m = document.createElement('div'); quaderno(m); if (/undefined|NaN/.test(m.textContent)) err.add('quaderno: ' + m.textContent.slice(0, 200)); return m.textContent; };
    // Gli schemi: una risposta sola, e ogni risposta sbagliata ha la sua spiegazione
    const B = await import('/src/bugie.js'), A = await import('/src/appaia.js'); for (const q of R.VERBALI61) { const s = B.soluzioni(q); if (s.length !== 1) err.add(`${q.titolo}: soluzioni ${s.length}`); for (const t of B.tutte(q)) if (q.no(t) === undefined || q.no(t) === '') err.add(q.titolo + ': errore senza spiegazione ' + t); }
    const N = R.NOTTE61, z = A.soluzioni(N); if (z.length !== 1 || JSON.stringify(Object.entries(z[0]).sort()) !== JSON.stringify(Object.entries(N.va).sort())) err.add('notte: ' + JSON.stringify(z)); for (const a in N.A) for (const c in N.B) if (N.va[a] !== c && !/momento|Potrebbe/.test(A.perche(N, a, c))) err.add(`notte: ${a} ${c} senza spiegazione`);
    // Ogni battaglia c'è due volte sullo stesso campo
    for (const n of [1, 2, 3]) { const [l, v] = [FIGHTS[`libro${n}Vu`], FIGHTS[`vero${n}Vu`]]; if (l.campo !== v.campo) err.add('campo diverso ' + n); if (!ARENAS[l.arena] || !ARENAS[v.arena]) err.add('arena ' + n); }
    // [Generale: 0 lo contraddice, 1 lo lascia raccontare; lo dice a Iolanda (0 sì); sul leggio; documenti giusti; si guarda in giro; finale]
    const V = [[1, 0, 2, 1, 1, 2], [0, 1, 0, 0, 1, 0], [0, 0, 1, 1, 0, 1], [1, 1, 0, 1, 0, 0]], TUTTI = ['archivioVu', 'piazzaVu', 'collinaVu', 'collinaTVu', 'archivioNVu'], USA = ['scrivania61', 'osteria61', 'tomba', null, 'leggio'];
    for (const vario of solo < 0 ? V.map((_, i) => i) : [solo]) {
      const v = V[vario]; let resta = 1, scelte = 0; fine = parole = 0; scontri = []; localStorage.setItem('suikofantasy.auto', 'intatto');
      auto.bugie = q => v[3] ? B.soluzioni(q)[0] : B.tutte(q).find(t => q.no(t)); auto.appaia = () => v[3] ? 0 : 3;
      auto.pick = (q, l) => { if (/difficolt/.test(q || '')) return diff; if (/guarda la collina/.test(q || '')) return v[0]; if (/Iolanda guarda/.test(q || '')) return v[1]; if (/sul leggio/.test(q || '')) { scelte = l.length; return resta ? (resta = 0, l.length - 1) : v[2]; } return 0; };
      await inizio(g, 'cronaca');
      for (const k of [0, 1, 2, 3, 4]) {
        if (W.map !== TUTTI[k]) err.add(`atto ${k}: ${W.map}`); if (!W.free(W.hero.x, W.hero.y, W.hero)) err.add('arrivo ostruito ' + k); if (R.attoVu() !== k) err.add('atto ' + R.attoVu()); if (S.party.join() !== 'erminiaVu' || W.hero.hidden) err.add('gruppo ' + S.party); pagina();
        for (const c of Object.keys(R.COSE61[k])) if (v[4] && c !== USA[k]) { await usa(c); if (!R.vistoVu(c)) err.add('non visto ' + c); }
        for (const c of Object.keys(R.GENTE61[k])) if (!(k === 3 && c === 'oddoneVu')) await parla(c, 2); if (k === 3) { await parla('oddoneVu'); continue; }
        await usa(USA[k]); if (k === 4 && !S.flags.finita) { if (R.attoVu() !== 4) err.add('chi ci pensa va avanti'); await usa('leggio'); }
      }
      if (scelte !== (v[0] ? 4 : 3)) err.add(`scelte sul leggio ${scelte} (${vario})`); if (S.flags.leggeVu !== v[5]) err.add('finale ' + S.flags.leggeVu);
      const nomi = scontri.map(s => s.split('(')[0]).join(' '); if (nomi !== 'libro1Vu vero1Vu libro2Vu vero2Vu libro3Vu vero3Vu') err.add(`${vario}: ${nomi}`);
      if (fine !== 1) err.add('fine ' + fine); if (!finita('cronaca') || !finiVisti('cronaca')[v[5]]) err.add('non segna la fine'); if (localStorage.getItem('suikofantasy.auto') !== 'intatto') err.add('ha toccato il salvataggio del gioco'); if (!st.peek('cronaca.auto')) err.add('nessun salvataggio della storia');
      pagina(); res.push(`${vario}: ${parole} parole, scontri ${scontri.join(' ')}`);
    }
    for (const f of ['story61', 'scene61', 'chars61']) { const t = await (await fetch(`/src/data/${f}.js`)).text(); for (const m of t.matchAll(/(?:^\s*|`|'|\\n)([a-zA-Z]\w*) (\w)\| /gm)) { if (!OK.includes(m[2])) err.add(`${f}: espressione ${m[1]} ${m[2]}`); if (!LOOKS[m[1]]) err.add(`${f}: parla ${m[1]}`); } for (const m of t.matchAll(/music\('(\w+)/g)) if (!TRACKS[m[1]]) err.add(`${f}: musica ${m[1]}`); if (/—/.test(t)) err.add(`${f}: lineetta`); for (const m of t.matchAll(/^\s*(?:\w+ \w)?\| (.*)$/gm)) if (m[1].split(String.fromCharCode(96))[0].length > 215) err.add(`${f}: battuta lunga (${m[1].length}) ${m[1].slice(0, 60)}`); }
    return { res, err: [...err] };
  }, [process.argv[2] === 'vere', +(process.argv[3] ?? 1), +(process.argv[4] ?? -1)]).catch(e => ({ res: [], err: [e.stack] }));
  console.log(out.res.join('\n')); console.log(out.err.length ? 'PROBLEMI\n' + out.err.join('\n') : 'Nessun problema'); await b.close(); process.exit(bad || out.err.length ? 1 : 0);
})();
