// Prova di «Braccia in alto»: gioca dall'inizio alla fine con finali diversi, e controlla la regola del vapore.
// Uso: python3 -m http.server 8123 & node test/giganti.cjs [vere] [giro 0-2]
const { chromium } = require('playwright'), solo = /^\d$/.test(process.argv.at(-1)) ? [+process.argv.at(-1)] : [0, 1, 2], vere = process.argv.includes('vere');
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] }), p = await b.newPage({ viewport: { width: 412, height: 860 } }), err = [];
  p.on('pageerror', e => { err.push(e.stack); console.log('PAGINA', e.stack); }); p.on('console', m => { if (m.type() === 'error' && !/404/.test(m.text())) { err.push(m.text()); console.log('ERRORE', m.text()); } });
  await p.goto('http://localhost:8123/#prova'); await p.waitForFunction('window.ok', null, { timeout: 60000 });
  const esito = await p.evaluate(async ([solo, vere]) => {
    const { inizio, finita, finiVisti } = await import('/src/data/storie.js'), R = await import('/src/data/story67.js'), { mira } = await import('/test/mira.js'), { Core, VAPMAX } = await import('/src/battle-core.js'), { SKILLS } = await import('/src/data/chars.js');
    const { g, S, auto } = window.G, W = g.world, err = new Set(), log = []; localStorage.clear(); auto.on = true; let fine = 0, parole = 0, terza = 0, scontri = []; const vera = g.battle.bind(g);
    // La regola: il vapore sale a ogni turno, fa più male, si spende, e oltre il massimo si perde il turno. Provata alla prima partita, sul primo scontro
    let provata = 0; const vapore = id => {
      provata = 1; const c = new Core(id, () => .5), u = c.units.find(q => q.id === 'costanteGg'), e = c.units.find(q => q.id === 'egleGg'), v = c.units.find(q => q.side), vuole = (x, t) => { if (!x) err.add('vapore: ' + t); };
      vuole(u.vap === 2 && v.vap === 1 && e.vap === undefined, 'inizio'); c.startTurn(u); vuole(u.vap === 3, 'non sale'); const M = SKILLS.maglioGg, a = c.dmg(u, v, M, false)[0]; u.vap = 5; vuole(c.dmg(u, v, M, false)[0] > a * 1.2, 'non fa più male');
      u.ps = 100; u.vap = 1; vuole(!c.cost(u, 'sfogoGg') && c.cost(u, 'maglioGg'), 'costo'); u.vap = 3; u.x = v.x - 1; u.y = v.y; c.exec(u, { k: 'sk', id: 'maglioGg', cell: { x: v.x, y: v.y }, target: v }); vuole(u.vap === 2, 'non si spende');
      e.ps = 100; v.vap = 4; e.x = v.x - 2; e.y = v.y; const ev = c.exec(e, { k: 'sk', id: 'troppoGg', cell: { x: v.x, y: v.y }, target: v }); vuole(v.vap === 1 && v.salta === 1 && JSON.stringify(ev.map(q => [q.t, ...(q.ev || []).map(z => z.t)])).includes('sfiata'), 'la valvola degli altri'); vuole(c.ai(v).k === 'salta', 'il turno perso'); v.vap = 1; c.vapora([], v, -2); vuole(v.vap === 0, 'secchiata'); vuole(VAPMAX === 5, 'tacche');
    };
    g.battle = async (id, o) => { scontri.push(id); if (!provata) vapore(id); if (S.party.length !== (id === 'finaleGg' ? 4 : 3) || !S.party.includes('costanteGg')) err.add('squadra in ' + id + ': ' + S.party); return vere ? vera(id, o) : 'win'; }; g.theEnd = async () => { fine++; };
    auto.log = (chi, t) => { const s = String(t || ''); parole += (s.match(/[\wàèéìòù']+/g) || []).length; if (/undefined|NaN|\[object|\$\{|=>/.test(s)) err.add('testo rotto: ' + s.slice(0, 70)); }; const sleep = ms => new Promise(r => setTimeout(r, ms)), quiete = async () => { for (let i = 0; W.lock && i < (vere ? 60000 : 900); i++) await sleep(5); if (W.lock) err.add('bloccato: ' + S.map + ' ' + S.obj); };
    const usa = async id => { const p = W.stage.prop(id); if (!p?.act) return err.add('oggetto: ' + id + ' in ' + S.map); if (!mira(W, p)) err.add(id + ' irraggiungibile in ' + S.map); await W.run(p.act.run); await quiete(); };
    const MAPPE = ['officinaGg', 'piazzaGg', 'sottoGg', 'piazzaSGg'], VAI = ['forno', 'fonderia', 'quarta', 'fonderia'];
    for (const n of solo) {
      fine = parole = terza = 0; scontri = []; auto.pick = (q, l) => /Che cosa dice Egle/.test(q) ? (terza = l.length > 2 ? 1 : 0, n) : 0;
      await inizio(g, 'giganti'); await quiete();
      for (let k = 0; k < 4; k++) {
        if (S.map !== MAPPE[k] || R.attoGg() !== k || S.obj !== R.OBIETTIVI67[k]) { err.add(`${n}: atteso ${k}, ${S.map} ${R.attoGg()} ${S.obj}`); break; }
        if (n !== 1) for (const c of Object.keys(R.COSE67[k])) { await usa(c); if (!R.vistoGg(c)) err.add('non segnata: ' + c); }
        for (const c of Object.keys(R.GENTE67[k])) { const e = W.get(c); if (!e?.talk || !mira(W, e)) { err.add('persona: ' + c + ' ' + k); continue; } for (let i = 0; i < 2; i++) { await W.run(e.talk); await quiete(); } }
        await usa(VAI[k]);
      }
      if (fine !== 1) err.add(n + ': fine ' + fine); if (scontri.join() !== 'palio1Gg,palio2Gg,finaleGg') err.add(n + ': scontri ' + scontri); if (terza !== (n === 1 ? 0 : 1)) err.add(`${n}: la terza risposta ${terza ? 'c\'è' : 'manca'}`); if (!finita('giganti') || !finiVisti('giganti')[n]) err.add(n + ': finale non segnato');
      log.push(`${n}: ${parole} parole, ${scontri}`);
    }
    return { log, err: [...err] };
  }, [solo, vere]);
  console.log(esito.log.join('\n')); err.push(...esito.err); console.log(err.length ? 'PROBLEMI\n' + [...new Set(err)].join('\n') : 'Nessun problema'); await b.close(); process.exit(err.length ? 1 : 0);
})();
