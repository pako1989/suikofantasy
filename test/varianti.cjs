// Prova degli scontri che si incontrano girando: nella stessa mappa mai due volte lo stesso, avversari su caselle libere, e a Normale le varianti si vincono come lo scontro di partenza.
// Uso: python3 -m http.server 8123 & node test/varianti.cjs
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(), p = await b.newPage(); let bad = 0; const ko = t => { bad++; console.log('ERRORE', t); }; p.on('pageerror', e => ko(e.stack));
  await p.goto('http://localhost:8123/#prova'); await p.waitForFunction('window.ok', null, { timeout: 60000 });
  const r = await p.evaluate(async () => {
    const { S, MAPS } = window.G, st = await import('/src/state.js'), { Core } = await import('/src/battle-core.js'), { FIGHTS, ENEMIES } = await import('/src/data/chars.js'), { VARIANTI } = await import('/src/data/varianti.js'), err = [], no = (c, t) => c || err.push(t), chi = f => FIGHTS[f].foes.map(q => q[0]).sort().join();
    const PRIMA = ['bosco', 'miniera', 'rovine', 'brina', 'varco', 'cella', 'valico', 'caldaie', 'altariva', 'galleria', 'lume', 'bivio', 'vetraia', 'pozzo', 'ponteB', 'scala', 'boscoI', 'cellaI', 'valicoI', 'sottoJ', 'boscoY', 'salinaQ', 'ansaX', 'dirittaH', 'lettoUd', 'mareTn', 'boscoTn']; let n = 0;
    for (const [m, d] of Object.entries(MAPS)) { const L = (d.foes || []).map(f => f[0]); for (const f of L) no(FIGHTS[f], `${m}: scontro ${f}`); if (!PRIMA.includes(m)) continue; n += L.length; no(new Set(L).size === L.length, `${m}: lo stesso scontro più volte (${L})`); no(new Set(L.map(chi)).size === L.length, `${m}: due scontri con gli stessi avversari`); }
    for (const [m, i, id, da] of VARIANTI) {
      no(MAPS[m].foes[i]?.[0] === id, `${id}: non è al suo posto`); no(chi(id) !== chi(da), id + ': avversari uguali a ' + da); const lv = Math.max(...FIGHTS[id].foes.map(q => ENEMIES[q[0]].lv || 1));
      const gioca = f => { let w = 0; for (let k = 0; k < 8; k++) { st.newGame(); S.diff = 1; for (const q of ['aren', 'nives', 'brando', 'latta']) { st.addMember(q, lv + 1); S.roster[q].wl = 1 + Math.floor(lv / 4); } S.items = { pozione2: 3 }; st.healAll(); const c = new Core(f); const posti = c.units.map(u => u.x + ',' + u.y); no(new Set(posti).size === posti.length, f + ': due sulla stessa casella'); for (const u of c.alive(1)) no(!(c.cose || []).some(q => q.x === u.x && q.y === u.y) && !(FIGHTS[f].campo?.muri || []).some(q => q[0] === u.x && q[1] === u.y), f + ': ' + u.id + ' sopra a qualcosa'); let n = 0; while (!c.status() && n++ < 500) { c.intenti(); const q = c.next(); if (q.cast) { c.resolveCast(q.cast); continue; } c.startTurn(q.u); c.exec(q.u, c.ai(q.u)); } w += c.status() === 'win'; } return w; };
      let a = gioca(da), z = gioca(id), quante = 8; /* otto partite oscillano: se sembra più duro si rigioca cinque volte tanto */ if (z < a - 2) { for (let k = 0; k < 5; k++) { a += gioca(da); z += gioca(id); } quante = 48; } no(z >= a - quante * .25, `${id}: vinti ${z} su ${quante}, ${da} ${a}`);
    }
    return { err: [...new Set(err)], n, v: VARIANTI.length };
  }).catch(e => { ko(e.stack); return { err: [] }; }); r.err.forEach(ko);
  console.log(`${r.n} scontri per strada, ${r.v} varianti`, bad ? bad + ' errori' : 'Tutto a posto'); await b.close(); process.exit(bad ? 1 : 0);
})().catch(e => { console.log('ERRORE', e); process.exit(1); });
