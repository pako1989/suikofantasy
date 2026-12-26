// Prova delle case di Ponteluce: si entra e si esce da ogni porta, tutto si raggiunge, i debiti di Brando finiscono nei due modi, la sera e la notte sono chiuse.
// Uso: python3 -m http.server 8123 & node test/case.cjs
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] }), p = await b.newPage({ viewport: { width: 412, height: 860 } });
  let bad = 0; p.on('pageerror', e => { bad++; console.log('ERRORE', e.stack); }); p.on('console', m => { if (m.type() === 'error') { bad++; console.log('ERRORE', m.text()); } });
  await p.goto('http://localhost:8123/#prova'); await p.waitForFunction('window.ok', null, { timeout: 60000 });
  const out = await p.evaluate(async () => {
    const { mira } = await import('/test/mira.js'), { g, S, auto, MAPS, STORY, T } = window.G, W = g.world, st = await import('/src/state.js'), { LOOKS } = await import('/src/data/looks.js'), { OSSERVA } = await import('/src/data/osserva.js');
    const err = new Set(), res = []; let battute = 0, scelta = 0; auto.on = true; auto.err = e => err.add('scena: ' + e.stack.split('\n').slice(0, 3).join(' ')); auto.pick = () => scelta; auto.log = (n, t) => { if (n === 'SPOSTATO') { err.add('spostato ' + t); return; } battute++; if (/undefined|NaN|\[object/.test(n + t)) err.add('testo: ' + t); };
    const passa = (x, y, r) => { const q = 12, h = W.hero, L = [[Math.round(h.x / q), Math.round(h.y / q)]], v = new Set([L[0].join()]); while (L.length) { const [i, j] = L.shift(); if (Math.hypot(i * q - x, j * q - y) <= r) return true; for (const [a, c] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const k = [i + a, j + c]; if (!v.has(k.join()) && W.free(k[0] * q, k[1] * q, h)) { v.add(k.join()); L.push(k); } } } return false; };
    const CASE = { bottega: 'bottegaP', fucina: 'fucinaP', mulino: 'mulinoP', casaSara: 'casaSara', casaUgo: 'casaUgo' }, D = MAPS.ponteluce.doors, CONTI = { contiA: 'bottegaP', contiM: 'fucinaP', contiU: 'mulinoP' };
    const nuova = (oro, ...f) => { st.newGame(); S.gold = oro; for (const k of ['aren', 'nives', 'brando']) st.addMember(k, 4); for (const k of ['missione', 'partenza', 'boscoVisto', 'brando', 'villaggioVisto', 'furto', ...f]) S.flags[k] = true; g.mode = 'world'; W.lock = 0; W.enter('ponteluce', 18.4, 17.6, 'down', true); };
    for (const [oro, s, esito] of [[100, 0, 'b_pagati'], [100, 1, 'b_dopo'], [5, 0, 'b_dopo']]) {
      nuova(oro); scelta = s; battute = 0;
      for (const [act, m] of Object.entries(CASE)) {
        if (W.map !== 'ponteluce') err.add('non si torna in paese: ' + W.map); const d = D.find(q => q.act === act); if (!d) { err.add('porta ' + act); continue; } if (!passa(d.x * T + 12, (d.y + 1) * T + 10, 12)) err.add('non si arriva alla porta ' + act);
        await W.run(C => STORY.shop(act, C)); if (W.map !== m) { err.add(`${act} porta in ${W.map}`); continue; } if (!W.free(W.hero.x, W.hero.y, W.hero)) err.add('ingresso ostruito ' + m);
        for (const q of [...W.stage.props.filter(q => q.act), ...W.ents.filter(q => q.talk && !q.fol)]) { const n = q.id || q.o?.id || q.k; if (!passa(q.x, q.y, 34)) err.add(`non si raggiunge ${n} in ${m}`); else if (!mira(W, q)) err.add(`Azione non prende ${n} in ${m}`); if (q.look && !LOOKS[q.look]) err.add('aspetto ' + q.look); for (let i = 0; i < (q.talk ? 5 : 2); i++) await W.run(q.talk || q.act.run); }
        for (const k in OSSERVA[m] || {}) if (W.stage.props.filter(q => q.k === k).length < OSSERVA[m][k].length) err.add(`${m}: mancano ${k}`);
        const x = MAPS[m].exits[0]; if (!passa((x.x + 1.5) * T, (x.y - .3) * T, 16)) err.add('non si esce da ' + m); W.enter(x.to, x.tx, x.ty, x.dir, true); if (!W.free(W.hero.x, W.hero.y, W.hero)) err.add('uscita ostruita da ' + m);
      }
      if (!S.flags[esito]) err.add(`debiti: atteso ${esito}`); if (S.flags.b_pagati && S.flags.b_dopo) err.add('debiti chiusi due volte'); if (S.gold < 0 || S.gold !== oro - (esito === 'b_pagati' ? 30 : 0)) err.add('corone ' + S.gold); res.push(`${esito} con ${oro} corone: ${battute} battute`);
    }
    // Senza Brando i registri si leggono e basta; la sera e la notte non si entra; Nonna Zita c'è anche dopo
    nuova(100); S.party = ['aren', 'nives']; delete S.roster.brando; for (const [k, m] of Object.entries(CONTI)) { W.enter(m, 6, 8, 'up', true); await W.run(W.stage.prop(k).act.run); } if (Object.keys(S.flags).some(k => /^b_/.test(k))) err.add('debiti senza Brando');
    for (const f of [['teo', 'sera'], ['teo', 'sera', 'fuoco']]) { nuova(100, ...f); W.lock = 0; for (const act in CASE) { await W.run(C => STORY.shop(act, C)); if (W.map !== 'ponteluce') { err.add(`${act} aperta con ${f}`); W.enter('ponteluce', 18, 17, 'down', true); } } if (W.ents.some(e => e.look === 'zita') !== (f.length === 2)) err.add('Zita con ' + f); }
    for (const [m, x, y, f] of [['ponteluce', 18, 18, ['teo', 'sera', 'seraVista']], ['rocca', 21, 21, ['fine', 'cap2', 'consiglio1']]]) { nuova(100, ...f); W.lock = 0; W.enter(m, x, y, 'down', true); W.lock = 0; const z = W.ents.find(e => e.look === 'zita'); if (!z) err.add('manca Zita in ' + m); else { if (!mira(W, z)) err.add('Azione non prende Zita in ' + m); if (!passa(z.x, z.y, 34)) err.add('Zita irraggiungibile in ' + m); await W.run(z.talk); } }
    for (const m of Object.values(CASE)) { const t = JSON.stringify(OSSERVA[m] || {}); if (/—/.test(t)) err.add('lineetta in ' + m); }
    return { res, err: [...err] };
  }).catch(e => ({ res: [], err: [e.stack] }));
  console.log(out.res.join('\n')); console.log(out.err.length ? 'PROBLEMI\n' + out.err.join('\n') : 'Nessun problema'); await b.close(); process.exit(bad || out.err.length ? 1 : 0);
})();
