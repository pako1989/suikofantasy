// «Intanto»: scene brevi dei compagni in città. Chi c'è, quando, dove sta, che cosa dice; avviso toccabile; ritorno al punto di partenza.
// Uso: python3 -m http.server 8123 & node test/intanto.cjs [cartella per le foto]
const { chromium } = require('playwright'), porta = process.env.PORTA || 8123, foto = process.argv[2];
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] }), err = [];
  const apri = async (w, h) => {
    const p = await b.newPage({ viewport: { width: w, height: h } }); p.on('pageerror', e => err.push(e.stack));
    if (foto) await p.route('**/src/main.js*', async r => { const q = await r.fetch(); await r.fulfill({ response: q, body: (await q.text()).replace("if (location.hash !== '#prova') { title(); requestAnimationFrame", "{ if (location.hash !== '#prova') title(); requestAnimationFrame") }); });
    await p.goto(`http://localhost:${porta}/#prova`); await p.waitForFunction('window.ok', null, { timeout: 60000 }); return p;
  };
  const prepara = async () => {
    const { S, g, auto, T } = window.G, W = g.world, st = await import('/src/state.js'), I = await import('/src/data/intanto.js'), M = await import('/src/intanto.js'), { CHARS } = await import('/src/data/chars.js'), { LOOKS } = await import('/src/data/looks.js');
    const P = { listino: [], gabbiano: ['portoVisto'], spezie: ['portoVisto', 'fosco'], inchini: ['saya'], rimedio: ['dragan'], fornaio: ['selene'], cappello: ['amalia'], ringhiera: ['milo'], statua: ['oreste'], pedinare: ['corvo'], biglietto: ['vera'] };
    window.Q = { S, g, auto, T, W, st, I, M, CHARS, LOOKS, per: q => { st.newGame(); for (const [k] of q.chi) { const c = k === 'teo' ? 'latta' : k === 'mela' ? 'milo' : k; if (!S.roster[c]) st.addMember(c, 9); } for (const f of P[q.id] || ['portoVisto', 'amalia']) S.flags[f] = 1; g.mode = 'world'; W.lock = 0; } };
  };
  const p = await apri(412, 860); await p.evaluate(prepara);
  const r = await p.evaluate(async () => {
    const { S, g, auto, T, W, st, I, M, CHARS, LOOKS, per } = window.Q, { cose } = await import('/src/daffare.js'), L = [], no = (c, t) => { if (!c) L.push(t); }; let parole = 0; const conta = {};
    no(new Set(I.INTANTO.map(q => q.id)).size === I.INTANTO.length, 'id ripetuti');
    for (const q of I.INTANTO) {
      per(q); const righe = q.txt.trim().split('\n').map(l => l.trim()); for (const [k] of q.chi) { if (CHARS[k]) conta[k] = (conta[k] || 0) + 1; no(LOOKS[k], `${q.id}: aspetto ${k}`); }
      for (const l of righe) { const m = l.match(/^(?:([a-z]+) ([nfratsdcg]))?\| (.+)$/); no(m, `${q.id}: riga «${l.slice(0, 40)}»`); if (!m) continue; no(!m[1] || q.chi.some(c => c[0] === m[1]), `${q.id}: parla ${m[1]}, che non c'è`); no(m[3].length <= 185, `${q.id}: battuta lunga ${m[3].length}`); no(!/[—]|\baren\b/i.test(m[3]), `${q.id}: «${m[3]}»`); parole += m[3].split(/\s+/).length; }
      const s0 = W.stage; W.enter(q.map, q.cam[0], q.cam[1] + 2, 'up', true); W.lock = 0; const st0 = W.stage;
      for (const [k, x, y] of q.chi) { no(!st0.blocked(x * T + T / 2, y * T + 20), `${q.id}: ${k} dentro un muro`); no(Math.abs(x - q.cam[0]) <= 3.5, `${q.id}: ${k} fuori dallo schermo`); for (const e of W.ents) if (!e.hero && !e.fol && !e.foe && !q.chi.some(c => c[0] === e.id)) no(Math.hypot(e.x - (x * T + T / 2), e.y - (y * T + 20)) > T * .8, `${q.id}: ${k} sopra ${e.id || e.look}`); }
      no(I.pronteI(q.map).some(z => z.id === q.id), q.id + ': non è pronta'); no(cose().some(z => z.intanto === q.id), q.id + ': manca nel Diario');
      const voci = []; auto.log = (a, t) => voci.push(t); const prima = [S.map, Math.round(W.hero.x), Math.round(W.hero.y)], oro = S.gold, ogg = JSON.stringify(S.items); auto.on = true; await M.guardaI(W, q); auto.on = false; auto.log = null;
      no(W.lock === 0, q.id + ': gioco fermo'); no(!W.hero.hidden, q.id + ': chi guida è sparito'); no(S.map === prima[0] && Math.abs(W.hero.x - prima[1]) < 3 && Math.abs(W.hero.y - prima[2]) < 3, `${q.id}: non si torna dove si era`); no(S.gold === oro && JSON.stringify(S.items) === ogg, q.id + ': c\'è un premio');
      no(voci.length >= righe.length, `${q.id}: ${voci.length} battute su ${righe.length}`); no(!I.pronteI(q.map).some(z => z.id === q.id), q.id + ': si ripete'); no(new Set(W.ents.filter(e => !e.foe && e.id).map(e => e.id)).size === W.ents.filter(e => !e.foe && e.id).length, q.id + ': due persone uguali');
      for (const [k] of q.chi) { per(q); delete S.roster[k === 'teo' ? 'latta' : k === 'mela' ? 'milo' : k]; no(!I.pronteI(q.map).some(z => z.id === q.id), `${q.id}: parte senza ${k}`); }
    }
    per(I.INTANTO[1]); S.storia = 'zaira'; no(!I.pronteI().length, 'anche nelle storie a parte'); S.storia = null; return { L, parole, conta };
  });
  err.push(...r.L); console.log(`${r.parole} parole;`, Object.entries(r.conta).map(([k, n]) => `${k} ${n}`).join(', '));
  // L'avviso: compare da solo, non ferma niente, si tocca, e dopo un po' se ne va
  const v = await p.evaluate(async () => { const { S, auto, W, I, per } = window.Q, { intanto } = await import('/src/intanto.js'), q = I.INTANTO.find(z => z.id === 'pesce'); per(q); S.flags.intanto = { gabbiano: 1, guardare: 1, spezie: 1 }; auto.on = false; auto.muto = 0; W.visti_ = {}; W.t += 999; W.enter(q.map, 41, 24, 'up', true); W.lock = 0; document.querySelector('#voce')?.remove(); for (let i = 0; i < 90; i++) intanto(W, .1); const e = document.querySelector('#intanto'); if (!e) return 'l\'avviso non compare'; const R = e.getBoundingClientRect(); if (W.lock) return 'l\'avviso ferma il gioco'; if (R.width < 100 || R.height < 44) return `avviso piccolo ${R.width}×${R.height}`; for (let i = 0; i < 150; i++) intanto(W, .1); if (document.querySelector('#intanto')) return 'l\'avviso resta'; W.visti_ = {}; W.t += 999; for (let i = 0; i < 90; i++) intanto(W, .1); const f = document.querySelector('#intanto'); if (!f) return 'l\'avviso non torna'; f.click(); await new Promise(r => setTimeout(r, 300)); return W.lock || W.cur ? '' : 'toccandolo non succede niente'; });
  if (v) err.push(v); await p.close();
  if (foto) for (const [w, h] of [[412, 860], [860, 390]]) { const p = await apri(w, h); await p.evaluate(prepara); const n = await p.evaluate(() => window.Q.I.INTANTO.length);
    for (let i = 0; i < n; i++) { if (process.env.SOLO && !process.env.SOLO.split(',').includes(String(i))) continue; const id = await p.evaluate(async i => { const { S, W, auto, I, M, per, g } = window.Q, q = I.INTANTO[i]; per(q); auto.on = false; auto.muto = 1; W.enter(q.map, q.cam[0], q.cam[1] + 2, 'up', true); await g.fade(0, 1); W.lock = 0; M.guardaI(W, q); return q.id; }, i); await p.waitForTimeout(2600); await p.screenshot({ path: `${foto}/i_${w > h ? 'o' : 'v'}_${String(i).padStart(2, 0)}_${id}.png` }); await p.evaluate(async () => { const { W, auto } = window.Q; auto.on = true; for (let k = 0; k < 400 && W.lock; k++) { window.G.ui.adv?.(); await new Promise(r => setTimeout(r, 20)); } }); } await p.close(); }
  console.log(err.length ? 'PROBLEMI\n' + err.join('\n') : 'Nessun problema'); await b.close(); process.exit(err.length ? 1 : 0);
})();
