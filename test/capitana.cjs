// Prova della storia «La Capitana»: dall'inizio alla fine con scelte diverse, strade percorribili, testi e riferimenti.
// Uso: python3 -m http.server 8123 & node test/capitana.cjs [vere]   («vere» combatte davvero gli scontri, senza animazioni)
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] }), p = await b.newPage({ viewport: { width: 412, height: 860 } });
  let bad = 0; p.on('pageerror', e => { bad++; console.log('ERRORE', e.stack); }); p.on('console', m => { if (m.type() === 'error') { bad++; console.log('ERRORE', m.text()); } });
  await p.goto('http://localhost:8123/#prova'); await p.waitForFunction('window.ok', null, { timeout: 60000 });
  const out = await p.evaluate(async vere => {
    const { mira } = await import('/test/mira.js');
    const { g, S, auto, STORY } = window.G, W = g.world, T = 24, st = await import('/src/state.js'), { inizio, finita } = await import('/src/data/storie.js'), { CHATS, chatsNow } = await import('/src/data/chats.js'), { CHARS, SKILLS, ENEMIES, FIGHTS, COMBOS, ITEMS } = await import('/src/data/chars.js'), { LOOKS } = await import('/src/data/looks.js'), { TRACKS } = await import('/src/data/music.js'), { RIS, COMBO } = await import('/src/coreo.js'), { MAPS, ARENAS } = await import('/src/data/maps.js'), { DUELS } = await import('/src/duel.js'), { RACCONTI, SCENE } = await import('/src/data/racconti.js'), { RICORDI, VISITE } = await import('/src/data/story6.js');
    const err = new Set(), res = [], OK = 'nfratsdcg', { T: TT } = await import('/src/util.js'); void T; const dopp = COMBOS.map(c => c.id).filter((c, i, L) => L.indexOf(c) !== i); if (dopp.length) err.add('combo doppia ' + dopp);
    for (const [k, c] of Object.entries(CHARS)) { for (const [s] of c.sk) if (!SKILLS[s]) err.add('tecnica ' + s); if (!SKILLS[c.ris] || !RIS[c.ris]) err.add('risonanza ' + c.ris); if (!LOOKS[k]) err.add('aspetto ' + k); }
    for (const c of COMBOS) if (!COMBO[c.id]) err.add('coreografia ' + c.id);
    for (const [k, e] of Object.entries(ENEMIES)) { if (e.look && !LOOKS[e.look]) err.add('aspetto ' + k); for (const [s] of e.sk || []) if (!SKILLS[s]) err.add('tecnica nemica ' + s); if (e.drop && !ITEMS[e.drop[0]]) err.add('oggetto ' + e.drop[0]); }
    for (const [k, f] of Object.entries(FIGHTS)) { for (const [e] of [...f.foes, ...(f.fasi || []).flatMap(q => q.foes || [])]) if (!ENEMIES[e]) err.add(`nemico ${e} in ${k}`); if (f.arena && !ARENAS[f.arena]) err.add('arena ' + k); for (const q of f.fasi || []) for (const [s] of q.sk || []) if (!SKILLS[s]) err.add('tecnica di fase ' + s); }
    for (const c of CHATS.filter(c => c.storia)) if (c.bond !== null && !COMBOS.some(q => q.id === c.bond)) err.add('legame ' + c.bond);
    for (const R of Object.values(RACCONTI)) for (const [s] of R.quadri) if (!SCENE[s]) err.add('quadro ' + s);
    auto.on = true; auto.err = e => err.add('scena: ' + e.stack.split('\n').slice(0, 4).join(' ')); let fine = 0, parole = 0, battute = 0, scontri = []; auto.end = () => { fine++; };
    auto.log = (n, t) => { if (n === 'SPOSTATO') { err.add('spostato ' + t); return; } battute++; parole += String(t).split(/\s+/).length; if (/undefined|NaN|\[object/.test(n + t)) err.add('testo: ' + t); };
    const vb = g.battle.bind(g), vd = g.duel.bind(g); g.battle = async (id, o) => { scontri.push(id); if (!FIGHTS[id]) err.add('scontro ' + id); const r = vere ? await vb(id, o) : 'win'; if (vere) scontri[scontri.length - 1] += `(${r || ''} ${S.party.map(k => Math.round(S.roster[k].pv / st.stats(k).pv * 100)).join('/')})`; return r; }; g.duel = async (id, o) => { scontri.push(id); if (!DUELS[id]) err.add('duello ' + id); return vere ? vd(id, o) : 'win'; };
    const add = W.add.bind(W); W.add = n => { if (!n.cre && !n.spr && !LOOKS[n.look]) err.add('comparsa ' + n.look); return add(n); };
    // Dal punto in cui si è si può arrivare camminando fino a (x, y)?
    const passa = (x, y, r = 1) => { const q = 12, h = W.hero, D = [[1, 0], [-1, 0], [0, 1], [0, -1]], ok = (i, j) => W.free(i * q, j * q, h), s = [Math.round(h.x / q), Math.round(h.y / q)], L = [s], vis = new Set([s.join()]); let meta = null; while (L.length) { const [i, j] = L.shift(); if (Math.hypot(i * q / TT - x - .5, j * q / TT - y - .5) <= r) { meta = [i, j]; break; } for (const [a, c] of D) { const k = [i + a, j + c]; if (!vis.has(k.join()) && ok(...k)) { vis.add(k.join()); L.push(k); } } } return meta; };
    const vai = (n, x, y, r) => { if (!passa(x, y, r)) err.add(`non si arriva a ${n} in ${W.map}`); };
    const zona = async (n, c = 0) => { const L = STORY.zones[W.map].filter(z => z.if()), z = L[c]; if (!z) { err.add('zona assente ' + n); return; } vai(n, z.x + z.w / 2 - .5, z.y + z.h / 2 - .5, Math.max(1.6, Math.min(z.w, z.h) / 2)); W.hero.x = (z.x + z.w / 2) * TT; await W.run(z.run); };
    const tocca = async (l, id) => { const e = W.stage.props.find(q => q.act?.l === l && (!id || q.o?.id === id || q.id === id)); if (!e) { err.add(`niente da toccare: ${l} in ${W.map}`); return; } await W.run(e.act.run); };
    const parlaTutti = async () => { for (const e of [...W.ents]) if (e.talk && !e.foe) { vai('persona ' + e.id, e.x / TT - .5, e.y / TT - .5, 2); if (!mira(W, e)) err.add(`Azione non prende ${e.id} in ${W.map}`); for (let i = 0; i < 3; i++) await W.run(e.talk); } }, casse = () => { for (const c of MAPS[W.map].chests || []) vai('forziere ' + c[0], c[1], c[2], 2); };
    for (const vario of vere ? [1] : [0, 1, 2, 3]) {
      fine = parole = battute = 0; scontri = []; localStorage.setItem('suikofantasy.auto', 'intatto'); W.g.shop = async () => {}; const viste = [];
      auto.pick = (q, l) => { if (/Una sera libera/.test(q || '')) { const i = vario % 2 ? l.length - 2 : 0; viste.push(l[i].split(',')[0]); return i; } if (/^Mancano|^Manca/.test(q || '')) return 0; if (/difficolt/.test(q || '')) return 1; const ric = l.findIndex(x => /\(ricordo\)/.test(x)); if (vario === 3 && ric >= 0) return l.length - 1; return Math.min(vario, l.length - 1); };
      await inizio(g, 'capitana'); if (!S.flags.sembra) err.add('prologo'); await tocca('Guarda'); await tocca('Guarda la porta'); for (let i = 0; i < 4; i++) await zona('passo ' + i); await zona('cancello');
      if (W.map !== 'boscoI') err.add('dopo il prologo: ' + W.map); casse(); for (const f of MAPS.boscoI.foes) vai('nemico', f[1], f[2]); vai('uscita', 46.4, 24.6); if (vere) for (const f of ['boscoI1', 'boscoI2', 'boscoI3']) { await g.battle(f, { story: 1 }); st.healAll(); }
      W.enter('ponteI', 1.6, 18.5, 'right'); await new Promise(r => setTimeout(r, 60)); while (W.lock) await new Promise(r => setTimeout(r, 30)); if (!S.flags.arrivo) err.add('arrivo'); await parlaTutti(); await zona('ballo'); await parlaTutti(); await zona('dravec');
      if (W.map !== 'ufficioI') err.add('dopo la festa: ' + W.map); let giri = 0;
      while (!S.flags.zero && giri++ < 16) {
        for (const c of chatsNow()) await W.run(C => W.C && (async () => { const { D } = await import('/src/data/story.js'); await D(C, c.txt); S.chat[c.id] = 1; })());
        if (giri === 3) { W.enter('forteI', 17, 9.6, 'down', true); await parlaTutti(); casse(); W.enter('ufficioI', 6.5, 7.4, 'up', true); }
        await tocca('Calendario');
        if (W.map === 'cellaI') { await tocca('Apri', 'grata'); if (S.flags.grataI) err.add('grata senza chiave'); vai('chiave', 30, 14.4, 2); await tocca('Guarda'); await tocca('Apri', 'grata'); casse(); await zona('Ottavia'); }
        if (W.map === 'valicoI') { casse(); for (const f of MAPS.valicoI.foes) vai('nemico', f[1], f[2]); await zona('Sarn'); }
      }
      if (W.map !== 'primaI') err.add('dopo l\'ultimo giorno: ' + W.map); await tocca('Guarda la porta'); await zona('bambino'); await zona('forte'); if (fine !== 1) err.add('fine ' + fine); if (!finita('capitana')) err.add('non segna la fine');
      if (localStorage.getItem('suikofantasy.auto') !== 'intatto') err.add('ha toccato il salvataggio del gioco'); if (!st.peek('capitana.auto')) err.add('nessun salvataggio della storia');
      res.push(`${vario}: ${parole} parole, ${battute} battute, ricordi ${Object.keys(S.flags.ric || {}).join(' ')}, scontri ${scontri.join(' ')}, squadra ${Object.entries(S.roster).map(([k, m]) => k + ' ' + m.lv)}`);
    }
    if (Object.keys(RICORDI).length !== Object.keys(VISITE).length) err.add('ricordi e visite');
    for (const f of ['story6', 'scene6', 'chars6', 'racconti']) { const t = await (await fetch(`/src/data/${f}.js`)).text(); for (const m of t.matchAll(/(?:^\s*|`|\\n)([a-zA-Z]\w*) (\w)\| /gm)) { if (!OK.includes(m[2])) err.add(`${f}: espressione ${m[1]} ${m[2]}`); if (!LOOKS[m[1]] && !STORY.names[m[1]]) err.add(`${f}: parla ${m[1]}`); } for (const m of t.matchAll(/(?:music\('|@music |; music )(\w+)/g)) if (!TRACKS[m[1]]) err.add(`${f}: musica ${m[1]}`); for (const m of t.matchAll(/give\('(\w+)'/g)) if (!ITEMS[m[1]]) err.add(`${f}: oggetto ${m[1]}`); for (const m of t.matchAll(/[^\n]*—[^\n]*/g)) err.add(`${f}: lineetta`); }
    return { res, err: [...err] };
  }, process.argv[2] === 'vere').catch(e => ({ res: [], err: [e.message] }));
  console.log(out.res.join('\n')); console.log(out.err.length ? 'PROBLEMI\n' + out.err.join('\n') : 'Nessun problema'); await b.close(); process.exit(bad || out.err.length ? 1 : 0);
})();
