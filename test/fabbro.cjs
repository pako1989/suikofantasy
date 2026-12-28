// Prova di «Una parola l'una»: tre partite fino ai tre finali, spendendo le parole in modi diversi, Quaderno, testi e riferimenti.
// Uso: python3 -m http.server 8123 & node test/fabbro.cjs [vere [0|1|2] [giro]]   («vere» combatte davvero gli scontri, senza animazioni)
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] }), p = await b.newPage({ viewport: { width: 412, height: 860 } });
  let bad = 0; p.on('pageerror', e => { bad++; console.log('ERRORE', e.stack); }); p.on('console', m => { if (m.type() === 'error') { bad++; console.log('ERRORE', m.text()); } });
  await p.goto('http://localhost:8123/#prova'); await p.waitForFunction('window.ok', null, { timeout: 25000 });
  const out = await p.evaluate(async ([vere, diff, solo]) => {
    const { mira } = await import('/test/mira.js'), { g, S, auto, STORY, T } = window.G, W = g.world, st = await import('/src/state.js'), { inizio, finita, finiVisti } = await import('/src/data/storie.js'), { FIGHTS, ITEMS } = await import('/src/data/chars.js'), { LOOKS } = await import('/src/data/looks.js'), { TRACKS } = await import('/src/data/music.js'), { MAPS } = await import('/src/data/maps.js'), { ENVS } = await import('/src/data/envs.js'), R = await import('/src/data/story43.js'), { quaderno } = await import('/src/quaderno.js');
    const err = new Set(), res = [], OK = 'nfratsdcg'; for (const [k, m] of Object.entries(MAPS)) if (/Gf$/.test(k)) { if (!ENVS[m.env]) err.add('atmosfera ' + k); if (m.music && !TRACKS[m.music]) err.add('musica ' + k); for (const c of m.chests || []) if (!ITEMS[c[3]]) err.add('forziere ' + c[3]); }
    auto.on = true; auto.err = e => err.add('scena: ' + e.stack.split('\n').slice(0, 4).join(' ')); let fine = 0, parole = 0, scontri = []; auto.end = () => { fine++; };
    auto.log = (n, t) => { if (n === 'SPOSTATO') { err.add('spostato ' + t); return; } parole += String(t).split(/\s+/).length; if (/undefined|NaN|\[object/.test(n + t)) err.add('testo: ' + t); };
    const vb = g.battle.bind(g); g.battle = async (id, o) => { if (!FIGHTS[id]) err.add('scontro ' + id); const r = vere ? await vb(id, o) : 'win'; scontri.push(id + (vere ? `(${r || ''} ${S.party.map(k => k.slice(0, 2) + S.roster[k].lv + ':' + Math.round(S.roster[k].pv / st.stats(k).pv * 100)).join('/')})` : '')); return r; };
    const add = W.add.bind(W); W.add = n => { if (!n.cre && !n.spr && !LOOKS[n.look]) err.add('comparsa ' + n.look); return add(n); };
    const passa = (x, y, r = 1) => { const q = 12, h = W.hero, V = [[1, 0], [-1, 0], [0, 1], [0, -1]], s = [Math.round(h.x / q), Math.round(h.y / q)], L = [s], vis = new Set([s.join()]); while (L.length) { const [i, j] = L.shift(); if (Math.hypot(i * q / T - x - .5, j * q / T - y - .5) <= r) return true; for (const [a, c] of V) { const k = [i + a, j + c]; if (!vis.has(k.join()) && W.free(k[0] * q, k[1] * q, h)) { vis.add(k.join()); L.push(k); } } } return false; };
    const vai = (n, x, y, r) => { if (!passa(x, y, r)) err.add(`non si arriva a ${n} in ${W.map}`); };
    const parla = async (id, volte = 1) => { const e = W.ents.find(q => (q.id === id || q.look === id) && q.talk); if (!e) { err.add(`manca ${id} in ${W.map}`); return; } vai('persona ' + id, e.x / T - .5, e.y / T - .5, 2); if (!mira(W, e)) err.add(`Azione non prende ${id} in ${W.map}`); for (let i = 0; i < volte; i++) await W.run(e.talk); };
    const usa = async (id, r = 2.8) => { const e = W.stage.prop(id); if (!e?.act) { err.add('niente da toccare: ' + id + ' in ' + W.map); return; } vai(id, e.x / T - .5, e.y / T - .3, r); if (!mira(W, e)) err.add(`Azione non prende ${id} in ${W.map}`); await W.run(e.act.run); };
    const pagina = () => { const m = document.createElement('div'); quaderno(m); if (/undefined|NaN/.test(m.textContent)) err.add('quaderno: ' + m.textContent.slice(0, 200)); return m.textContent; };
    // I colloqui: ogni frase si può dire bene con poche parole, ogni senso usa parole che ci sono, e in un giorno la borsa basta per tutti
    const SP = await import('/src/spende.js'), giorni = [], prova = (k, q) => { const P = SP.parole(q).map(SP.nuda); for (const s of q.sensi) for (const w of s.p) if (!P.includes(w)) err.add(`${k}: «${w}» non è nella frase`); q.sensi.forEach((s, i) => { const L = s.p.map(w => P.indexOf(w)); if (!L.includes(-1) && SP.capisce(q, L) !== s) err.add(`${k}: il senso ${i} non si raggiunge`); }); const b = SP.soluzione(q); if (!b) err.add(k + ': non si può dire bene'); if (SP.capisce(q, P.map((_, i) => i))?.v !== 2) err.add(k + ': la frase intera non basta'); return b?.length || 9; };
    R.COLLOQUI.forEach((G, n) => { let t = 0; for (const [k, q] of Object.entries(G)) t += prova(k, q); if (R.SERE[n]) t += prova(R.SERE[n].id, R.SERE[n]); if (t > R.BORSE[n]) err.add(`giorno ${n}: servono ${t} parole`); giorni.push(`${t} su ${R.BORSE[n]}`); }); prova('ultima', R.ULTIMA);
    const G = [{ v: 2, fine: 3 }, { v: 1, fine: 2 }, { v: 0, fine: 1 }, { v: 2, muto: 1, fine: 2 }, { v: 0, fine: 1, ultima: 1 }], MAPPE = ['varco1Gf', 'varco2Gf', 'varco3Gf'];
    for (const vario of solo < 0 ? [0, 1, 2, 3, 4] : [solo]) {
      const v = G[vario]; fine = parole = 0; scontri = []; localStorage.setItem('suikofantasy.auto', 'intatto'); auto.spende = q => { if (!v.v) return v.ultima && q.titolo === R.ULTIMA.n ? SP.soluzione(q) : []; const P = SP.parole(q).map(SP.nuda), s = q.sensi.find(s => s.v === v.v); return s ? s.p.map(w => P.indexOf(w)).sort((a, b) => a - b) : SP.soluzione(q); };
      auto.pick = (q, l) => /difficolt/.test(q || '') ? diff : l.includes('Non ancora') ? 0 : vario % l.length;
      const casa = (m, n) => { if (W.map !== m) err.add(`${n}: ${W.map}`); if (!W.free(W.hero.x, W.hero.y, W.hero)) err.add('arrivo ostruito ' + n); pagina(); };
      await inizio(g, 'fabbro');
      for (const k of [0, 1, 2]) {
        casa(MAPPE[k], 'giorno ' + k); if (R.giornoGf() !== k) err.add('giorno ' + R.giornoGf()); for (const c of ['cardini43', 'carro43']) await usa(c); if (k < 2) await usa('diciannove');
        if (!v.muto) for (const [c] of R.GENTE43(k)) { await parla(c, 3); } if (k < 2 && R.borsaGf() < 0) err.add('borsa in rosso'); if (k < 2 && !v.muto) for (const c of Object.keys(R.COLLOQUI[k])) if (R.dettoGf(c) !== v.v) err.add(`${c}: ${R.dettoGf(c)}`); await usa(k < 2 ? 'incudine43' : 'diciannove');
      }
      if (R.versoGf() !== v.fine) err.add(`finale ${R.versoGf()} invece di ${v.fine}`); if (scontri.length !== 2) err.add('scontri ' + scontri);
      if (fine !== 1) err.add('fine ' + fine); if (!finita('fabbro') || !finiVisti('fabbro')[v.fine - 1]) err.add('non segna la fine'); if (localStorage.getItem('suikofantasy.auto') !== 'intatto') err.add('ha toccato il salvataggio del gioco'); if (!st.peek('fabbro.auto')) err.add('nessun salvataggio della storia');
      pagina(); res.push(`${vario}: ${parole} parole, detto ${R.contoGf()}, scontri ${scontri.join(' ')}, squadra ${Object.entries(S.roster).map(([k, m]) => k + ' ' + m.lv)}`);
    }
    res.push('parole che servono: ' + giorni.join(' · '));
    for (const f of ['story43', 'scene43', 'chars43']) { const t = await (await fetch(`/src/data/${f}.js`)).text(); for (const m of t.matchAll(/(?:^\s*|`|'|\\n)([a-zA-Z]\w*) (\w)\| /gm)) { if (!OK.includes(m[2])) err.add(`${f}: espressione ${m[1]} ${m[2]}`); if (!LOOKS[m[1]]) err.add(`${f}: parla ${m[1]}`); if (m[1] === 'latta' && /[a-zà-ù]{3}/.test(t.slice(m.index + m[0].length).split(/\n|\\n|`|\$|'\)/)[0])) err.add(`${f}: Latta parla in minuscolo`); } for (const m of t.matchAll(/music\('(\w+)/g)) if (!TRACKS[m[1]]) err.add(`${f}: musica ${m[1]}`); if (/—/.test(t)) err.add(`${f}: lineetta`); }
    return { res, err: [...err] };
  }, [process.argv[2] === 'vere', +(process.argv[3] ?? 1), +(process.argv[4] ?? -1)]).catch(e => ({ res: [], err: [e.stack] }));
  console.log(out.res.join('\n')); console.log(out.err.length ? 'PROBLEMI\n' + out.err.join('\n') : 'Nessun problema'); await b.close(); process.exit(bad || out.err.length ? 1 : 0);
})();
