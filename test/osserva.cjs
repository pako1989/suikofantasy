// Prova di «Guarda ancora»: ogni testo nuovo di ORA ha il suo oggetto sulla mappa, ci si arriva, compare solo dal suo momento in poi e una volta letto il pulsante torna quello di sempre.
// Uso: python3 -m http.server 8123 & node test/osserva.cjs
const { chromium } = require('playwright'), porta = process.env.PORTA || 8123;
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] }), p = await b.newPage({ viewport: { width: 412, height: 860 } });
  let bad = 0; p.on('pageerror', e => { bad++; console.log('ERRORE', e.stack); });
  await p.goto(`http://localhost:${porta}/#prova`); await p.waitForFunction('window.ok', null, { timeout: 60000 });
  const r = await p.evaluate(async () => {
    const { g, S, auto, STORY, T } = window.G, W = g.world, st = await import('/src/state.js'), { ORA, OSSERVA, adesso } = await import('/src/data/osserva.js'), err = [], CAP = ['cap2', 'cap3', 'cap4', 'cap5']; auto.on = true; let letti = 0;
    const parte = (m, c) => { st.newGame(); st.addMember('aren', 20); st.addMember('nives', 20); for (const k of CAP.slice(0, CAP.indexOf(c) + 1)) S.flags[k] = 1; for (const k of ['consiglio1', 'dragan', 'volo', 'trono', 'amalia', 'vera', 'voci', 'runa', 'fosco']) S.flags[k] = 1; W.lock = 0; W.enter(m, 3, 3, 'up', true); };
    const cosa = (k, i) => W.stage.props.filter(q => q.k === k)[i];
    for (const [m, k, i, c, t] of ORA) { const nome = `${m} ${k} ${i} ${c}`;
      if (!OSSERVA[m]?.[k]?.[i]) err.push(nome + ': manca il primo testo'); if (/—|–/.test(t)) err.push(nome + ': trattino'); if (t.length > 190) err.push(`${nome}: lungo ${t.length}`);
      const prima = CAP[CAP.indexOf(c) - 1]; parte(m, prima); if (adesso(m, k, i)?.[3] === c) err.push(nome + ': compare troppo presto'); if (cosa(k, i)?.act?.l === 'Guarda ancora' && !adesso(m, k, i)) err.push(nome + ': pulsante sbagliato');
      parte(m, c); const q = cosa(k, i); if (!q) { err.push(nome + ': manca sulla mappa'); continue; } if (q.act?.l !== 'Guarda ancora') { err.push(`${nome}: pulsante ${q.act?.l}`); continue; }
      const h = W.hero; let arriva = 0; for (let dx = -3; dx <= 3 && !arriva; dx++) for (let dy = -2; dy <= 3 && !arriva; dy++) for (const [dir, flip] of [['up'], ['down'], ['side', false], ['side', true]]) { h.x = q.x + dx * T * .5; h.y = q.y + dy * T * .5; h.dir = dir; h.flip = flip; if (!W.free(h.x, h.y, h)) continue; W.findTarget(); if (W.tg === q) { arriva = 1; break; } } if (!arriva) err.push(nome + ': non ci si arriva');
      try { await W.run(async C => q.act.run(C)); } catch (e) { err.push(nome + ': ' + e.message); continue; }
      if (q.act.l === 'Guarda ancora') err.push(nome + ': resta da leggere'); W.enter(m, 3, 3, 'up', true); if (cosa(k, i).act.l === 'Guarda ancora') err.push(nome + ': tornando è di nuovo da leggere'); letti++;
    }
    return { n: ORA.length, letti, err };
  });
  for (const e of r.err) { bad++; console.log('ERRORE', e); } console.log(`${r.letti} su ${r.n} letti`); console.log(bad ? bad + ' errori' : 'Tutto a posto'); await b.close(); process.exit(bad ? 1 : 0);
})();
