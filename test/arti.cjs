// Prova degli elementi e degli elenchi delle mosse: ogni elemento usato esiste, la scheda di ogni personaggio si disegna, e in uno scontro vero l'elenco Arti si apre.
// Uso: python3 -m http.server 8123 & node test/arti.cjs
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] }), p = await b.newPage({ viewport: { width: 412, height: 860 } }), err = []; let dove = 'avvio';
  p.on('pageerror', e => err.push(dove + ': ' + e.message));
  // Due cose con lo stesso nome interno: la seconda copre la prima senza dire niente (è successo a tre tecniche)
  await p.addInitScript(() => { const una = Object.assign; window.DOPPI = []; Object.assign = (t, ...L) => { if (t && typeof t === 'object' && Object.keys(t).length > 14) for (const s of L) if (s && typeof s === 'object') for (const k in s) if (s[k] && t[k] && t[k] !== s[k] && typeof s[k] === 'object' && typeof t[k] === 'object') window.DOPPI.push(`${k}: «${t[k].name || ''}» coperto da «${s[k].name || ''}»`); return una(t, ...L); }; });
  await p.goto('http://localhost:8123/#prova'); await p.waitForFunction('window.ok', null, { timeout: 60000 }); err.push(...await p.evaluate('window.DOPPI')); dove = 'schede';
  const r = await p.evaluate(async () => {
    const { ELEM, SKILLS, COMBOS, ENEMIES, FIGHTS, CHARS } = await import('/src/data/chars.js'), st = await import('/src/state.js'), { S, G } = { S: window.G.S }, { openMenu, chiudiMenu } = await import('/src/menu.js'), no = [], g = window.G.g; void G;
    for (const [n, L, k] of [['mossa', SKILLS, 'el'], ['nemico', ENEMIES, 'weak'], ['combo', Object.fromEntries(COMBOS.map(c => [c.id, c])), 'el']]) for (const [id, v] of Object.entries(L)) if (v[k] && !ELEM[v[k]]) no.push(`${n} ${id}: elemento «${v[k]}» sconosciuto`);
    for (const [id, v] of Object.entries(SKILLS)) { if (!v.kind) no.push(`mossa ${id}: senza tipo`); if (v.kind === 'tec' && typeof v.ps !== 'number' || v.kind === 'arte' && typeof v.pe !== 'number') no.push(`mossa ${id}: senza costo`); }
    for (const [id, f] of Object.entries(FIGHTS)) for (const q of f.foes || []) if (q[3]?.weak && !ELEM[q[3].weak]) no.push(`scontro ${id}: elemento sconosciuto`);
    let schede = 0; for (const id of Object.keys(CHARS)) { st.newGame(); S.eroe = id; st.addMember(id, 30); st.healAll(); try { openMenu(g); const T = [...document.querySelectorAll('button')].filter(q => /Tecniche|Abilit|Gruppo/.test(q.textContent)); for (const t of T) { t.click(); } schede += document.querySelectorAll('.tecnica').length ? 1 : 0; } catch (e) { no.push(`scheda di ${id}: ${e.message}`); } chiudiMenu(); document.querySelectorAll('#menu').forEach(q => q.remove()); }
    return { no, schede, n: Object.keys(CHARS).length, luce: Object.keys(CHARS).filter(k => CHARS[k].sk.some(([s]) => SKILLS[s].kind === 'arte' && SKILLS[s].el === 'luce')) };
  }); err.push(...r.no); if (r.schede !== r.n) err.push(`schede con le tecniche: ${r.schede} su ${r.n}`);
  // Uno scontro vero, con chi usa l'elemento che mancava: si aspetta il suo turno e si apre l'elenco
  dove = 'scontro'; const chi = r.luce[0]; if (!chi) err.push('nessuno usa la luce');
  await p.evaluate(async chi => { const { S, auto } = window.G, g = window.G.g, st = await import('/src/state.js'); st.newGame(); S.eroe = chi; st.addMember(chi, 60); st.healAll(); auto.on = false; g.mode = 'world'; g.world.enter('ponteluce', 14, 20, 'down', true); g.battle('lupiB' in (await import('/src/data/chars.js')).FIGHTS ? 'lupiB' : Object.keys((await import('/src/data/chars.js')).FIGHTS)[0], { story: 1 }); window.passo = setInterval(() => g.tick(.05, false), 16); }, chi);
  try { await p.waitForFunction(() => [...document.querySelectorAll('button')].some(q => q.textContent === 'Arti' && q.offsetParent), null, { timeout: 45000 }); const n = await p.evaluate(async () => { [...document.querySelectorAll('button')].find(q => q.textContent === 'Arti').click(); await new Promise(k => setTimeout(k, 300)); return [...document.querySelectorAll('i.el')].map(q => q.textContent); }); if (!n.includes('Luce')) err.push(`Arti di ${chi}: ${n.join() || 'elenco vuoto'}`); } catch (e) { err.push('scontro: ' + e.message.split('\n')[0]); }
  console.log(`${r.schede} schede, luce: ${r.luce.join(', ')}`); console.log(err.length ? 'PROBLEMI\n' + err.join('\n') : 'Nessun problema'); await b.close(); process.exit(err.length ? 1 : 0);
})();
