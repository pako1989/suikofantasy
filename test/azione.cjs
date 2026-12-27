// Prova del pulsante Azione: andando dritti verso una persona si parla con lei, anche dietro un banco, e ogni oggetto da osservare si può ancora guardare.
// Uso: python3 -m http.server 8123 & node test/azione.cjs
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] }), p = await b.newPage(); let bad = 0; p.on('pageerror', e => { bad++; console.log('ERRORE', e.stack); });
  await p.goto('http://localhost:8123/#prova'); await p.waitForFunction('window.ok', null, { timeout: 60000 });
  const r = await p.evaluate(async () => {
    const { g, S, MAPS } = window.G, st = await import('/src/state.js'), { mira } = await import('/test/mira.js'), W = g.world, CHIUSE = new Set(['cella', 'cellaI', 'monteZ']) /* dietro una grata */, ANCHE = { cantinaTn: [33.4, 10], ripostiglioTn: [26, 14.6] } /* stanze divise in due: di là si arriva abbassandosi, e lo prova dopo4.cjs */, err = new Set(); let persone = 0, cose = 0; g.mode = 'world';
    const tappe = [[], ['missione', 'partenza', 'boscoVisto', 'brando', 'villaggioVisto'], ['missione', 'partenza', 'boscoVisto', 'brando', 'villaggioVisto', 'furto', 'zairaFine', 'celeste', 'minieraOk', 'minieraVista', 'teoVisto', 'teo', 'rovineViste', 'porta', 'custode', 'ione', 'sera', 'seraVista', 'danza', 'fine', 'cap2']];
    for (const F of tappe) for (const m in MAPS) {
      const c = MAPS[m].save || Object.values(MAPS).flatMap(q => [...(q.exits || []), ...(q.doors || [])]).filter(e => e.to === m).map(e => [e.tx, e.ty])[0]; if (!c) continue;
      st.newGame(); for (const k of ['aren', 'nives']) st.addMember(k, 5); for (const f of F) S.flags[f] = true; if (/D$/.test(m)) S.storia = 'rotta'; W.lock = 0; W.enter(m, c[0], c[1] + (MAPS[m].save ? 1 : 0), 'up', true); W.lock = 0;
      const h = W.hero; for (const e of W.ents) if (e.talk && !e.foe && !e.hidden && (!e.quando || e.quando(W, e))) for (const [dx, dy] of [[0, 1], [1, 0], [-1, 0]]) {
        // Si cammina dritti verso la persona finché qualcosa ferma
        let x = e.x + dx * 60, y = e.y + dy * 60; if (!W.free(x, y, h)) continue; while (W.free(x - dx * 2, y - dy * 2, h) && Math.hypot(x - e.x, y - e.y) > 6) { x -= dx * 2; y -= dy * 2; }
        if (Math.hypot(e.x - x, e.y - y) > 40) continue; persone++; h.x = x; h.y = y; h.face(e.x - x, e.y - y); W.findTarget(); if (W.tg !== e) { const t = W.tg; err.add(`${m}: davanti a ${e.look} il pulsante prende ${t?.k || t?.look || 'niente'} (${Math.round(Math.hypot(e.x - x, e.y - y))})`); }
      }
      W.enter(m, c[0], c[1] + (MAPS[m].save ? 1 : 0), 'up', true); for (const o of W.stage.props) if (o.act && !CHIUSE.has(m)) { cose++; if (!mira(W, o) && !(ANCHE[m] && (() => { const h = W.hero, p = [h.x, h.y]; h.x = ANCHE[m][0] * 24; h.y = ANCHE[m][1] * 24; const r = mira(W, o); [h.x, h.y] = p; return r; })())) err.add(`${m}: non si prende ${o.k} ${Math.round(o.x / 24)},${Math.round(o.y / 24)}`); }
    }
    return { persone, cose, err: [...err] };
  });
  console.log(`${r.persone} approcci a persone, ${r.cose} oggetti`); console.log(r.err.length ? 'PROBLEMI\n' + r.err.join('\n') : 'Tutto a posto'); await b.close(); process.exit(bad || r.err.length ? 1 : 0);
})();
