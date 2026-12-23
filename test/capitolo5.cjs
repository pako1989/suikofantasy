// Prova del capitolo 5: tutte le scene in ordine, senza mappe. Uso: python3 -m http.server 8123 & node test/capitolo5.cjs
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] }), p = await b.newPage({ viewport: { width: 412, height: 860 } });
  let bad = 0; p.on('pageerror', e => { bad++; console.log('ERRORE', e.stack); }); p.on('console', m => { if (m.type() === 'error') { bad++; console.log('ERRORE', m.text()); } else if (m.type() === 'log') console.log(m.text()); });
  await p.goto('http://localhost:8123/#prova'); await p.waitForFunction('window.ok', null, { timeout: 60000 });
  const out = await p.evaluate(async () => {
    const { g, S, auto, STORY } = window.G, W = g.world, st = await import('/src/state.js'), { SCENE5, GENTE5, VENTI, TUTTI_ECHI, ascoltaEco, leggiPorta, accesi, caduti } = await import('/src/data/story5.js'), { CHARS, SKILLS, ENEMIES, FIGHTS, COMBOS, ITEMS } = await import('/src/data/chars.js'), { LOOKS } = await import('/src/data/looks.js'), { CHATS } = await import('/src/data/chats.js'), { TRACKS } = await import('/src/data/music.js'), { RIS, COMBO } = await import('/src/coreo.js');
    const err = new Set(), OK = 'nfratsdcg', res = [];
    for (const [k, c] of Object.entries(CHARS)) { for (const [s] of c.sk) if (!SKILLS[s]) err.add('tecnica ' + s); if (!SKILLS[c.ris]) err.add('risonanza ' + c.ris); if (!RIS[c.ris]) err.add('coreografia ' + c.ris); if (!LOOKS[k]) err.add('aspetto ' + k); }
    for (const c of COMBOS) { if (!COMBO[c.id]) err.add('coreografia ' + c.id); if (c.pair.some(k => !CHARS[k])) err.add('coppia ' + c.id); if (COMBOS.filter(q => q.id === c.id).length > 1) err.add('combo doppia ' + c.id); }
    for (const [k, e] of Object.entries(ENEMIES)) { if (e.look && !LOOKS[e.look]) err.add('aspetto ' + k); for (const [s] of e.sk || []) if (!SKILLS[s]) err.add('tecnica nemica ' + s); if (e.drop && !ITEMS[e.drop[0]]) err.add('oggetto ' + e.drop[0]); }
    for (const [k, f] of Object.entries(FIGHTS)) { for (const [e] of f.foes) if (!ENEMIES[e]) err.add('nemico ' + e); if (f.music && !TRACKS[f.music]) err.add('musica ' + k); }
    for (const c of CHATS) { if (CHATS.filter(q => q.id === c.id).length > 1) err.add('dialogo doppio ' + c.id); if (c.bond && !COMBOS.some(q => q.id === c.bond)) err.add('legame ' + c.bond); }
    const parla = (n, t) => { if (/undefined|NaN|\[object/.test(n + t)) err.add('testo: ' + t); };
    auto.on = true; auto.err = e => { throw e; }; auto.end = () => {}; let words = 0, lines = 0, ch = 0, scontri = {}; auto.log = (n, t) => { lines++; words += String(t).split(/\s+/).length; parla(n, t); };
    const BASE = ['aren', 'nives', 'brando', 'latta', 'ione', 'runa', 'goran', 'fosco', 'ottavia', 'dragan', 'saya', 'amalia', 'milo', 'vera', 'oreste', 'corvo'], TUTTI = ['kasimir', 'selene', 'zaira', 'celeste'];
    const nuova = con => { st.newGame(); for (const k of [...BASE, ...con]) st.addMember(k, 23); S.flags = { cap2: 1, fine2: 1, piano: 1, ritorno: 1, evasione: 1, cap3: 1, milo: 1, specchi: 1, fine3: 1, cap4: 1, fine4: 1, sogno: con.length % 3 }; S.map = 'rocca'; g.mode = 'world'; W.enter('rocca', 20, 20, 'down', true); };
    g.battle = async id => { if (!FIGHTS[id]) err.add('scontro ' + id); scontri[id] = 1; return 'win'; }; g.duel = async () => 'win'; const { visti } = await import('/src/data/finali.js');
    // [nome, compagni, ascoltare gli echi, Ilaria (0 subito, 1 la seconda volta, 2 mai), quanti restano alle porte, scelta finale, finale atteso]
    const PIANI = [['tutti', TUTTI, 1, 0, 0, 2, 'venti'], ['echi', [], 1, 1, 0, 2, 'venti'], ['senza Ilaria', TUTTI, 1, 2, 0, 2, 'silenzio'], ['senza echi', ['zaira'], 0, 0, 0, 2, 'silenzio'], ['uno resta', TUTTI, 1, 0, 1, 2, 'silenzio'], ['corda', ['kasimir', 'selene'], 0, 1, 2, 0, 'campana'], ['tre restano', [], 1, 0, 3, 0, 'maschera'], ['tre restano, filo', TUTTI, 1, 0, 3, 1, 'silenzio']];
    for (const [nome, con, echi, il, restano, fin, atteso] of PIANI) for (const vario of nome === 'tutti' ? [0, 1, 2] : [1]) {
      words = lines = ch = 0; scontri = {}; st.store.set('suikofantasy.finali', '{}'); nuova(con); let porta = 0;
      auto.pick = (q, l) => { ch++; q ||= ''; if (/Ilaria non chiede/.test(q)) return il ? 1 : vario ? 2 : 0; if (/posto libero/.test(q)) return il === 2 ? 1 : 0; if (/porta/.test(q) && l.length === 2) return porta++ < restano ? 1 : 0; if (/La corda oscilla/.test(q)) return Math.min(fin, l.length - 1); return Math.min(vario, l.length - 1); };
      for (const s of SCENE5) {
        if (!S.flags[s.need]) err.add(`${s.id}: manca ${s.need}`); if (s.id === 'vigilia') { if (echi) for (const k of TUTTI_ECHI()) await W.run(C => ascoltaEco(C, k)); await W.run(leggiPorta); }
        try { await W.run(s.run); } catch (e) { err.add(`${s.id} [${nome}]: ${e.stack.split('\n').slice(0, 3).join(' ')}`); } if (s.fatto && !S.flags[s.fatto]) err.add(`${s.id}: non segna ${s.fatto}`);
      }
      const v = Object.keys(visti().f || {}).join(); if (v !== atteso) err.add(`${nome}: finale ${v}, atteso ${atteso}, nomi ${accesi()}, restano ${caduti()}`);
      for (const z of Object.values(GENTE5)) for (const f of Object.values(z)) for (let i = 0; i < 3; i++) if (typeof f === 'function') await W.run(f);
      for (const c of CHATS) { try { c.if?.(); } catch (e) { err.add('condizione ' + c.id); } }
      // Le mappe devono caricarsi in ogni stato
      for (const [m, x, y] of [['ponteB', 20, 19], ['casaP', 8, 10], ['scala', 14, 57], ['porte', 15, 20], ['vetta', 12, 17], ['telaio', 16, 27], ['rocca', 21, 19], ['aeronave', 8, 10]]) W.enter(m, x, y, 'up', true);
      res.push(`${nome} ${vario}: finale ${v}, ${words} parole, ${lines} battute, ${ch} scelte, scontri ${Object.keys(scontri).join(' ')}, nomi ${accesi()}`);
    }
    // interlocutori ed espressioni nei testi scritti
    for (const f of ['story5', 'finali', 'chats5']) { const t = await (await fetch(`/src/data/${f}.js`)).text(); for (const m of t.matchAll(/(?:^\s*|`|\\n)([a-zA-Z]\w*) (\w)\| /gm)) { if (!OK.includes(m[2])) err.add(`${f}: espressione ${m[1]} ${m[2]}`); if (!LOOKS[m[1]] && !STORY.names[m[1]]) err.add(`${f}: parla ${m[1]}, sconosciuto`); } for (const m of t.matchAll(/music\('(\w+)'/g)) if (!TRACKS[m[1]]) err.add(`${f}: musica ${m[1]}`); for (const m of t.matchAll(/give\('(\w+)'/g)) if (!ITEMS[m[1]]) err.add(`${f}: oggetto ${m[1]}`); for (const m of t.matchAll(/[^\n]*—[^\n]*/g)) err.add(`${f}: lineetta in ${m[0].slice(0, 60)}`); }
    return { res, err: [...err] };
  }).catch(e => ({ res: [], err: [e.message] }));
  console.log(out.res.join('\n')); console.log(out.err.length ? 'PROBLEMI\n' + out.err.join('\n') : 'Nessun problema'); await b.close(); process.exit(bad || out.err.length ? 1 : 0);
})();
