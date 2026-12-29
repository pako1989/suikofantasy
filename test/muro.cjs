// Prova di «Non aprite a nessuno»: tre partite fino ai tre finali, con turni di guardia giusti e sbagliati, lavori diversi, Quaderno, testi e riferimenti.
// Uso: python3 -m http.server 8123 & node test/muro.cjs [vere [0|1|2] [giro]]   («vere» combatte davvero gli scontri, senza animazioni)
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] }), p = await b.newPage({ viewport: { width: 412, height: 860 } });
  let bad = 0; p.on('pageerror', e => { bad++; console.log('ERRORE', e.stack); }); p.on('console', m => { if (m.type() === 'error') { bad++; console.log('ERRORE', m.text()); } });
  await p.goto('http://localhost:8123/#prova'); await p.waitForFunction('window.ok', null, { timeout: 25000 });
  const out = await p.evaluate(async ([vere, diff, solo]) => {
    const { mira } = await import('/test/mira.js'), { g, S, auto, STORY, T } = window.G, W = g.world, st = await import('/src/state.js'), { inizio, finita, finiVisti } = await import('/src/data/storie.js'), { CHATS, chatsNow } = await import('/src/data/chats.js'), { FIGHTS, COMBOS, ITEMS } = await import('/src/data/chars.js'), { LOOKS } = await import('/src/data/looks.js'), { TRACKS } = await import('/src/data/music.js'), { MAPS } = await import('/src/data/maps.js'), { D } = await import('/src/data/story.js'), { ENVS } = await import('/src/data/envs.js'), R = await import('/src/data/story36.js'), { quaderno } = await import('/src/quaderno.js');
    const err = new Set(), res = [], OK = 'nfratsdcg'; for (const [k, m] of Object.entries(MAPS)) if (/Mu$/.test(k)) { if (!ENVS[m.env]) err.add('atmosfera ' + k); if (m.music && !TRACKS[m.music]) err.add('musica ' + k); for (const c of m.chests || []) if (!ITEMS[c[3]]) err.add('forziere ' + c[3]); }
    auto.on = true; auto.err = e => err.add('scena: ' + e.stack.split('\n').slice(0, 4).join(' ')); let fine = 0, parole = 0, scontri = []; auto.end = () => { fine++; };
    auto.log = (n, t) => { if (n === 'SPOSTATO') { err.add('spostato ' + t); return; } parole += String(t).split(/\s+/).length; if (/undefined|NaN|\[object/.test(n + t)) err.add('testo: ' + t); };
    const vb = g.battle.bind(g); g.battle = async (id, o) => { if (!FIGHTS[id]) err.add('scontro ' + id); const r = vere ? await vb(id, o) : 'win'; scontri.push(id + (vere ? `(${r || ''} ${S.party.map(k => k.slice(0, 2) + S.roster[k].lv + ':' + Math.round(S.roster[k].pv / st.stats(k).pv * 100)).join('/')})` : '')); return r; };
    const add = W.add.bind(W); W.add = n => { if (!n.cre && !n.spr && !LOOKS[n.look]) err.add('comparsa ' + n.look); return add(n); };
    const passa = (x, y, r = 1) => { const q = 12, h = W.hero, V = [[1, 0], [-1, 0], [0, 1], [0, -1]], s = [Math.round(h.x / q), Math.round(h.y / q)], L = [s], vis = new Set([s.join()]); while (L.length) { const [i, j] = L.shift(); if (Math.hypot(i * q / T - x - .5, j * q / T - y - .5) <= r) return true; for (const [a, c] of V) { const k = [i + a, j + c]; if (!vis.has(k.join()) && W.free(k[0] * q, k[1] * q, h)) { vis.add(k.join()); L.push(k); } } } return false; };
    const vai = (n, x, y, r) => { if (!passa(x, y, r)) err.add(`non si arriva a ${n} in ${W.map}`); }, casse = () => { for (const c of MAPS[W.map].chests || []) vai('forziere ' + c[0], c[1], c[2], 2); };
    const parla = async (id, volte = 1) => { const e = W.ents.find(q => (q.id === id || q.look === id) && q.talk); if (!e) { err.add(`manca ${id} in ${W.map}`); return; } vai('persona ' + id, e.x / T - .5, e.y / T - .5, 2); if (!mira(W, e)) err.add(`Azione non prende ${id} in ${W.map}`); for (let i = 0; i < volte; i++) await W.run(e.talk); };
    const usa = async (id, r = 2.8) => { const e = W.stage.prop(id); if (!e?.act) { err.add('niente da toccare: ' + id + ' in ' + W.map); return; } vai(id, e.x / T - .5, e.y / T - .3, r); if (!mira(W, e)) err.add(`Azione non prende ${id} in ${W.map}`); await W.run(e.act.run); };
    const tutti = async () => { for (const e of W.ents.filter(q => q.talk && !q.fol && !q.cre)) await parla(e.look, 4); }, riposa = async () => { for (let i = 0; i < 9 && chatsNow().length; i++) { const c = chatsNow()[0]; await W.run(C => D(C, c.txt)); S.chat[c.id] = 1; } };
    const pagina = () => { const m = document.createElement('div'); quaderno(m); if (/undefined|NaN/.test(m.textContent)) err.add('quaderno: ' + m.textContent.slice(0, 200)); return m.textContent; };
    // Ogni notte un turno in cui reggono tutti c'è, anche senza aver riparato niente e con chiunque manchi
    const K = Object.keys(R.REGGE), P3 = R.POSTI.map(p => p.id), giusta = L => { let r = null; const T0 = { levante: [], ponente: [], cancello: [] }, f = i => { if (r) return; if (i === L.length) { r = JSON.parse(JSON.stringify(T0)); return; } for (const p of P3) if (T0[p].length < 2 && R.regge(L[i], p)) { T0[p].push(L[i]); f(i + 1); T0[p].pop(); } }; f(0); return r; };
    S.flags = {}; for (const via of [[], ...K.map(k => [k]), ...K.flatMap(k => K.map(j => [k, j]))]) if (!giusta(K.filter(k => !via.includes(k)))) err.add('nessun turno giusto senza ' + via);
    // bene: tutti al posto giusto; male: al posto attaccato va chi non regge, e la squadra altrove
    const POSTO = () => P3[R.giornoMu()], bene = q => ({ turni: giusta(q.gente.map(g => g.id)), noi: POSTO() });
    const male = q => { const p = POSTO(), L = q.gente.map(g => g.id), no = L.find(k => !R.regge(k, p)); if (!no) return bene(q); const T0 = { levante: [], ponente: [], cancello: [] }; T0[p].push(no); for (const k of L) if (k !== no) T0[P3.find(x => T0[x].length < 2)].push(k); return { turni: T0, noi: P3.find(x => x !== p) }; };
    const G = [{ guardia: [bene, bene, male], risp: 0, fine: 0, opere: ['campana', 'stufa', 'lanterne'], tutto: 1 }, { guardia: [male, male, male], risp: 0, fine: 1, opere: [], tutto: 0 }, { guardia: [bene, male, bene], risp: 1, fine: 2, opere: ['parapetto', 'lanterne', 'stufa'], tutto: 1 }];
    for (const vario of solo < 0 ? [0, 1, 2] : [solo]) {
      const v = G[vario]; fine = parole = 0; scontri = []; localStorage.setItem('suikofantasy.auto', 'intatto'); auto.guardia = q => v.guardia[R.giornoMu()](q);
      auto.pick = (q, l) => { q ||= ''; if (/difficolt/.test(q)) return diff; if (/Rispondere/.test(q)) return v.risp ? 0 : 1; if (/risponde Tosca/.test(q)) { if (l.length !== (v.risp ? 3 : 2)) err.add('scelte finali ' + l.length); return v.fine; } return 0; };
      const casa = (m, n) => { if (W.map !== m) err.add(`${n}: ${W.map}`); if (!W.free(W.hero.x, W.hero.y, W.hero)) err.add('arrivo ostruito ' + n); pagina(); };
      // Mai un salvataggio a metà di una scena: riaprendo la partita ci si troverebbe in un posto senza uscite. I segnalibri (`.tappe`) e gli scontri vinti (`.vinti`) non sono partite: i primi contengono l'ultimo momento libero, non questo: li riapre tools/tappe.cjs
      const segna = Object.getPrototypeOf(localStorage).setItem; Storage.prototype.setItem = function (k, t) { if (/^suikofantasy\.muro/.test(k) && !/\.(tappe\+?|vinti)$/.test(k) && !/^(cortile|stanzone)/.test(W.map) && !S.flags.finita) err.add('salva a metà scena: ' + W.map); return segna.call(this, k, t); };
      await inizio(g, 'muro'); casa('cortileMu', 'inizio'); const va = (m, x, y) => W.enter(m, x, y, 'down', true);
      for (let n = 0; n < 3; n++) {
        if (R.giornoMu() !== n) err.add(`giorno ${R.giornoMu()} invece di ${n}`); casse(); if (v.tutto) { await tutti(); for (const k of ['bacheca', 'ponente', 'levante']) await usa(k); }
        va('stanzoneMu', 11, 12); casa('stanzoneMu', 'stanzone'); casse(); if (v.tutto) { await tutti(); for (const k of ['brande', 'tavola']) await usa(k); } else if (n === 2) await parla('moseMu'); casa('stanzoneMu', 'dopo lo stanzone'); await riposa();
        const o = v.opere[n]; va(o === 'stufa' ? 'stanzoneMu' : 'cortileMu', ...(o === 'stufa' ? [11, 12] : [20, 15])); if (o) { await usa(o); if (!R.fatta(o)) err.add('lavoro non fatto ' + o); await usa(o); }
        va('cortileMu', 20, 15); pagina(); await usa('cancello'); if (n < 2) casa('cortileMu', 'mattina ' + n);
      }
      Storage.prototype.setItem = segna; const gelo = R.gelati().length; if (vario === 1 && gelo !== 3) err.add('gelati ' + R.gelati());
      if (fine !== 1) err.add('fine ' + fine); if (!finita('muro') || !finiVisti('muro')[v.fine]) err.add('non segna la fine'); if (localStorage.getItem('suikofantasy.auto') !== 'intatto') err.add('ha toccato il salvataggio del gioco'); if (!st.peek('muro.auto')) err.add('nessun salvataggio della storia');
      res.push(`${vario}: ${parole} parole, gelati ${R.gelati()}, scontri ${scontri.join(' ')}, squadra ${Object.entries(S.roster).map(([k, m]) => k + ' ' + m.lv)}`);
    }
    for (const c of CHATS.filter(c => c.storia === 'muro')) if (!COMBOS.some(q => q.id === c.bond)) err.add('legame ' + c.bond);
    for (const f of ['story36', 'scene36', 'chars36']) { const t = await (await fetch(`/src/data/${f}.js`)).text(); for (const m of t.matchAll(/(?:^\s*|`|'|\\n)([a-zA-Z]\w*) (\w)\| /gm)) { if (!OK.includes(m[2])) err.add(`${f}: espressione ${m[1]} ${m[2]}`); if (!LOOKS[m[1]]) err.add(`${f}: parla ${m[1]}`); } for (const m of t.matchAll(/music\('(\w+)/g)) if (!TRACKS[m[1]]) err.add(`${f}: musica ${m[1]}`); if (/—/.test(t)) err.add(`${f}: lineetta`); }
    return { res, err: [...err] };
  }, [process.argv[2] === 'vere', +(process.argv[3] ?? 1), +(process.argv[4] ?? -1)]).catch(e => ({ res: [], err: [e.stack] }));
  console.log(out.res.join('\n')); console.log(out.err.length ? 'PROBLEMI\n' + out.err.join('\n') : 'Nessun problema'); await b.close(); process.exit(bad || out.err.length ? 1 : 0);
})();
