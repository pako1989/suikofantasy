// Prova dei colpi in due dei nemici comuni (src/data/coppie.js): si preparano, si fermano in tutti i modi, chi si sposta non è colpito, e non compaiono dove non devono.
// Uso: python3 -m http.server 8123 & node test/coppie.cjs [cartella per le schermate]
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] }), p = await b.newPage({ viewport: { width: 412, height: 860 } }); let bad = 0; p.on('pageerror', e => { bad++; console.log('ERRORE', e.stack); });
  await p.goto('http://localhost:8123/#prova'); await p.waitForFunction('window.ok', null, { timeout: 60000 });
  const r = await p.evaluate(async () => {
    const { S } = window.G, st = await import('/src/state.js'), { Core } = await import('/src/battle-core.js'), { FIGHTS, ENEMIES } = await import('/src/data/chars.js'), { COPPIE } = await import('/src/data/coppie.js'), err = [], no = (c, t) => { if (!c) err.push(t); };
    const PR = 'chars.js|chars2.js|chars3.js|chars4.js|chars5.js'; void PR; const nuova = lv => { st.newGame(); for (const k of ['aren', 'nives', 'brando', 'runa']) st.addMember(k, lv); S.items = {}; st.healAll(); };
    // Ogni coppia esiste davvero in almeno uno scontro senza capi e senza obiettivo
    const adatti = d => Object.keys(FIGHTS).filter(id => { const f = FIGHTS[id]; if (f.meta || f.tut || f.foes.some(q => ENEMIES[q[0]].boss)) return false; const K = f.foes.map(q => q[0]), i = K.indexOf(d.di[0]); return i >= 0 && K.some((k, j) => j !== i && k === d.di[1]); });
    const prepara = (d, id, lv = 12) => { nuova(lv); if (d.st) S.storia = 'x'; const c = new Core(id); c.turn = 9; const g = c.alive(1).find(u => u.kind === d.di[0]), a = c.coppia(g); if (!a) return {}; const ev = c.exec(g, a); return { c, g, a, ev, m: a.mate }; };
    for (const d of COPPIE) {
      const L = adatti(d); no(L.length, d.id + ': nessuno scontro'); if (!L.length) continue; const q = prepara(d, L[0]); no(q.c, d.id + ': non si prepara'); if (!q.c) continue; const { c, g, m, ev } = q;
      no(g.casting && g.casting === m.casting && c.casts.length === 1 && ev[0].t === 'cast' && ev[0].m === m, d.id + ': non sono in due'); no(!c.coppia(g), d.id + ': due volte'); for (const u of [g, m]) no(u.at > c.casts[0].at, d.id + ': chi prepara agisce prima del colpo');
      // Il colpo arriva dove era segnato: chi si è spostato non lo prende
      const T = c.targets(c.casts[0].cell, 1, 0); for (const v of c.alive(0)) if (T.includes(v)) { v.x = c.casts[0].cell.x > 4 ? 0 : c.casts[0].cell.x + 3; v.y = c.alive(0).indexOf(v); } const pv = c.alive(0).map(v => v.pv), k = c.casts.pop(); c.resolveCast(k); no(c.targets(k.cell, 1, 0).length || c.alive(0).every((v, i) => v.pv === pv[i]), d.id + ': colpisce chi si è spostato'); no(!g.casting && !m.casting, d.id + ': restano fermi dopo il colpo');
      // Fermarlo: guardia, ritardo, abbattimento, dell'uno o dell'altro
      for (const chi of ['g', 'm']) for (const come of ['guardia', 'ritardo', 'giu']) { const z = prepara(d, L[0]), v = z[chi], e = [], er = z.c.alive(0)[0]; if (come === 'guardia') z.c.incrina(e, v, v.gd); if (come === 'ritardo') { v.pv = v.maxPv = 99999; z.c.hurt(e, er, v, { pow: .1, delay: 5 }); } if (come === 'giu') { v.pv = 1; z.c.hurt(e, er, v, { pow: 2 }); } no(!z.c.casts.length && !z.g.casting && !z.m.casting && z.c.fermate === 1 && e.some(q => q.t === 'stop'), `${d.id}: ${come} su ${chi} non lo ferma`); }
      // Senza spostarsi fa male, ma non abbatte da solo chi sta bene
      // Cento colpi: quello tipico sta sotto il 60% dei PV, e neanche il peggiore, con un critico, abbatte
      const lv = Math.max(4, ENEMIES[d.di[0]].lv), Q = []; let chi = ''; for (let i = 0; i < 100; i++) { const z = prepara(d, L[0], lv), v = z.c.targets(z.c.casts[0].cell, 1, 0)[0]; chi = v.id; z.c.resolveCast(z.c.casts.pop()); Q.push(1 - v.pv / v.maxPv); } Q.sort((a, b) => a - b);
      const P = [Q[0], Q[50], Q[99]].map(q => Math.round(q * 100)); no(P[0] > 8 && P[1] < 60 && P[2] < 90, `${d.id}: danno ${P.join('/')}% dei PV a ${chi}`); err.out = (err.out || []).concat(`${d.name}: ${P[1]}% PV, al massimo ${P[2]}% (${chi}, livello ${lv})`);
    }
    // Dove non deve esserci
    nuova(12); S.storia = 'zaira'; let c = new Core('ladri'); c.turn = 9; no(!c.coppia(c.alive(1)[0]), 'compare in una storia a parte'); c = new Core('soldatiAs'); c.turn = 9; no(c.coppia(c.alive(1)[0]), 'nelle storie a parte non compare neanche con `st`'); S.storia = undefined; c = new Core('allenaR'); c.turn = 9; no(!c.coppia(c.alive(1)[0]), 'compare in uno scontro con obiettivo'); c = new Core('ladri'); no(!c.coppia(c.alive(1)[0]), 'compare al primo turno');
    // Partite intere: capita spesso, qualche volta si ferma, e gli scontri finiscono
    const conta = {}; for (const id of ['ladri', 'mina1', 'varco1', 'vostrad1', 'teatro1', 'lume2', 'bianca2']) { if (FIGHTS[id].meta) continue; let v = 0, du = 0, fe = 0; const lv = ENEMIES[FIGHTS[id].foes[0][0]].lv + 1; for (let i = 0; i < 40; i++) { nuova(lv); const k = new Core(id); let n = 0; while (!k.status() && n++ < 600) { k.intenti(); const q = k.next(); if (q.cast) { k.resolveCast(q.cast); continue; } k.startTurn(q.u); k.exec(q.u, k.ai(q.u)); } if (n > 599) err.push(id + ' non finisce'); v += k.status() === 'win'; du += !!k.duo; fe += k.fermate; } conta[id] = `vinte ${v}/40, colpi in due ${du}, fermati ${fe}`; }
    if (!Object.values(conta).some(t => +t.match(/due (\d+)/)[1] > 10)) err.push('non capita mai'); return { err: [...err], out: err.out, conta };
  }).catch(e => ({ err: [e.stack], out: [], conta: {} }));
  console.log(r.out.join('\n')); for (const k in r.conta) console.log(k, r.conta[k]); console.log(r.err.length ? 'PROBLEMI\n' + r.err.join('\n') : 'Nessun problema'); await b.close(); process.exit(bad || r.err.length ? 1 : 0);
})();
