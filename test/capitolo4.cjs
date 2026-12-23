// Prova del capitolo 4: tutte le scene in ordine, senza mappe. Uso: python3 -m http.server 8123 & node test/capitolo4.cjs
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] }), p = await b.newPage({ viewport: { width: 412, height: 860 } });
  let bad = 0; p.on('pageerror', e => { bad++; console.log('ERRORE', e.stack); }); p.on('console', m => { if (m.type() === 'error') { bad++; console.log('ERRORE', m.text()); } else if (m.type() === 'log') console.log(m.text()); });
  await p.goto('http://localhost:8123/#prova'); await p.waitForFunction('window.ok', null, { timeout: 60000 });
  const out = await p.evaluate(async () => {
    const { g, S, auto, STORY } = window.G, W = g.world, st = await import('/src/state.js'), { SCENE4, GENTE4, VOCI4, ascolta } = await import('/src/data/story4.js'), { CHARS, SKILLS, ENEMIES, FIGHTS, COMBOS, ITEMS } = await import('/src/data/chars.js'), { LOOKS } = await import('/src/data/looks.js'), { CHATS } = await import('/src/data/chats.js'), { TRACKS } = await import('/src/data/music.js'), { RIS, COMBO } = await import('/src/coreo.js');
    const err = new Set(), OK = 'nfratsdcg', res = [];
    for (const [k, c] of Object.entries(CHARS)) { for (const [s] of c.sk) if (!SKILLS[s]) err.add('tecnica ' + s); if (!SKILLS[c.ris]) err.add('risonanza ' + c.ris); if (!RIS[c.ris]) err.add('coreografia ' + c.ris); if (!LOOKS[k]) err.add('aspetto ' + k); }
    for (const c of COMBOS) { if (!COMBO[c.id]) err.add('coreografia ' + c.id); if (c.pair.some(k => !CHARS[k])) err.add('coppia ' + c.id); if (COMBOS.filter(q => q.id === c.id).length > 1) err.add('combo doppia ' + c.id); }
    for (const [k, e] of Object.entries(ENEMIES)) { if (e.look && !LOOKS[e.look]) err.add('aspetto ' + k); for (const [s] of e.sk || []) if (!SKILLS[s]) err.add('tecnica nemica ' + s); if (e.drop && !ITEMS[e.drop[0]]) err.add('oggetto ' + e.drop[0]); }
    for (const [k, f] of Object.entries(FIGHTS)) { for (const [e] of f.foes) if (!ENEMIES[e]) err.add('nemico ' + e); if (f.music && !TRACKS[f.music]) err.add('musica ' + k); }
    for (const c of CHATS) { if (CHATS.filter(q => q.id === c.id).length > 1) err.add('dialogo doppio ' + c.id); if (c.bond && !COMBOS.some(q => q.id === c.bond)) err.add('legame ' + c.bond); }
    const parla = (n, t) => { if (/undefined|NaN|\[object/.test(n + t)) err.add('testo: ' + t); };
    auto.on = true; auto.err = e => { throw e; }; auto.end = () => {}; let words = 0, lines = 0, ch = 0, scontri = {}; auto.log = (n, t) => { lines++; words += String(t).split(/\s+/).length; parla(n, t); };
    const BASE = ['aren', 'nives', 'brando', 'latta', 'ione', 'runa', 'goran', 'fosco', 'ottavia', 'dragan', 'saya', 'amalia', 'milo'], nuova = (con, pick) => { st.newGame(); for (const k of [...BASE, ...con]) st.addMember(k, 19); S.flags = { cap2: 1, fine2: 1, piano: 1, ritorno: 1, evasione: 1, cap3: 1, milo: 1, specchi: 1, fine3: 1, verita: ['sarn', 'livia', 'nessuno'][pick] }; S.map = 'rocca'; g.mode = 'world'; W.enter('rocca', 20, 20, 'down', true); };
    g.battle = async id => { if (!FIGHTS[id]) err.add('scontro ' + id); scontri[id] = 1; return 'win'; };
    for (const con of [['kasimir', 'selene', 'zaira', 'celeste'], [], ['kasimir', 'selene'], ['zaira']]) for (const pick of [0, 1, 2]) {
      words = lines = ch = 0; scontri = {}; nuova(con, pick); auto.pick = (q, l) => { ch++; return Math.min(pick, l.length - 1); };
      for (const s of SCENE4) { if (!S.flags[s.need]) err.add(`${s.id}: manca ${s.need}`); try { await W.run(s.run); } catch (e) { err.add(`${s.id} [${con}] ${pick}: ${e.stack.split('\n').slice(0, 3).join(' ')}`); } if (s.fatto && !S.flags[s.fatto]) err.add(`${s.id}: non segna ${s.fatto}`); }
      for (const z of Object.values(GENTE4)) for (const f of Object.values(z)) for (let i = 0; i < 3; i++) await W.run(f);
      for (const v of VOCI4) await W.run(C => ascolta(C, v)); if (!S.items.piccoloCoro) err.add('manca il premio delle voci'); if (Object.keys(S.flags.via || {}).length) err.add('qualcuno non è tornato');
      for (const c of CHATS) { try { c.if?.(); } catch (e) { err.add('condizione ' + c.id); } }
      res.push(`${con.join('+') || 'nessuno'} scelta ${pick}: ${words} parole, ${lines} battute, ${ch} scelte, scontri ${Object.keys(scontri).join(' ')}, compagni ${Object.keys(S.roster).length}`);
    }
    // interlocutori ed espressioni nei testi scritti
    for (const f of ['story4', 'chats4']) { const t = await (await fetch(`/src/data/${f}.js`)).text(); for (const m of t.matchAll(/(?:^\s*|`|\\n)([a-zA-Z]\w*) (\w)\| /gm)) { if (!OK.includes(m[2])) err.add(`${f}: espressione ${m[1]} ${m[2]}`); if (!LOOKS[m[1]] && !STORY.names[m[1]]) err.add(`${f}: parla ${m[1]}, sconosciuto`); } for (const m of t.matchAll(/music\('(\w+)'/g)) if (!TRACKS[m[1]]) err.add(`${f}: musica ${m[1]}`); for (const m of t.matchAll(/give\('(\w+)'/g)) if (!ITEMS[m[1]]) err.add(`${f}: oggetto ${m[1]}`); for (const m of t.matchAll(/[^\n]*—[^\n]*/g)) err.add(`${f}: lineetta in ${m[0].slice(0, 60)}`); }
    return { res, err: [...err] };
  }).catch(e => ({ res: [], err: [e.message] }));
  console.log(out.res.join('\n')); console.log(out.err.length ? 'PROBLEMI\n' + out.err.join('\n') : 'Nessun problema'); await b.close(); process.exit(bad || out.err.length ? 1 : 0);
})();
