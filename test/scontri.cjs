// Prova delle regole di battaglia: ogni scontro arriva alla fine, la guardia si spezza e si riprende, i nemici fanno quello che annunciano.
// Uso: python3 -m http.server 8123 & node test/scontri.cjs
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] }), p = await b.newPage(); let bad = 0; p.on('pageerror', e => { bad++; console.log('ERRORE', e.stack); });
  await p.goto('http://localhost:8123/#prova'); await p.waitForFunction('window.ok', null, { timeout: 60000 });
  const out = await p.evaluate(async () => {
    const { S } = window.G, st = await import('/src/state.js'), { Core } = await import('/src/battle-core.js'), { FIGHTS, ENEMIES, SKILLS } = await import('/src/data/chars.js'), err = new Set(); let scontri = 0, rotture = 0, riprese = 0, annunci = 0;
    let persi = 0; for (const debole of [0, 1]) for (const [id, f] of Object.entries(FIGHTS)) {
      if (!f.foes || f.kind || !Array.isArray(f.foes[0])) continue; scontri++; st.newGame(); const lv = Math.max(...f.foes.map(q => ENEMIES[q[0]].lv || 1)); for (const k of ['aren', 'nives', 'brando', 'latta']) { st.addMember(k, debole ? 1 : lv); S.roster[k].wl = 1 + Math.floor(lv / 4); } S.items = { pozione2: 3, sale: 1 }; st.healAll();
      const c = new Core(id); let n = 0; if (f.tut && c.units.some(u => u.gdMax)) err.add(id + ': guardia nella prova');
      while (!c.status() && n++ < 600) {
        c.intenti(); for (const u of c.alive(1)) { const d = c.previsto(u); if (!Number.isFinite(d) || d < 0) err.add(`${id}: danno previsto ${d}`); if (u.gd < 0 || u.gd > u.gdMax) err.add(`${id}: guardia ${u.gd}`); if (u.rotta && (u.casting || u.piano)) err.add(id + ': agisce senza guardia'); }
        const q = c.next(); let ev; if (q.cast) ev = c.resolveCast(q.cast); else { const u = q.u, piano = u.piano, rotta = u.rotta; ev = c.startTurn(u); if (ev.some(e => e.t === 'ripresa')) riprese++; const a = c.ai(u); if (rotta && a.k !== 'salta') err.add(id + ': non perde il turno'); if (u.side && piano) { annunci++; if (piano.k !== a.k || piano.id !== a.id || piano.k !== 'move' && piano.target !== a.target) { if (piano.k !== 'move') err.add(`${id}: annuncia ${piano.id || piano.k} e fa ${a.id || a.k}`); } } if (a.k === 'atk' && !a.to) err.add(id + ': attacca da troppo lontano'); ev = c.exec(u, a); }
        rotture += ev.flatMap(e => [e, ...(e.ev || [])]).filter(e => e.t === 'rotta').length; c.intenti();
      }
      if (c.status() === 'lose') persi++; if (n >= 600) err.add(id + ': non finisce');
    } void SKILLS; if (!persi) err.add('nessuna sconfitta provata'); if (!rotture || !riprese) err.add('nessuna guardia spezzata'); return { r: `${scontri} scontri, ${rotture} guardie spezzate, ${riprese} riprese, ${annunci} intenzioni mantenute, ${persi} sconfitte`, err: [...err] };
  });
  console.log(out.r); console.log(out.err.length ? 'PROBLEMI\n' + out.err.join('\n') : 'Tutto a posto'); await b.close(); process.exit(bad || out.err.length ? 1 : 0);
})();
