// Prova del bestiario: tutti i nemici della storia principale ci sono, il conto sale solo quando si vince, le schede si aprono, le partite vecchie ritrovano le loro voci.
// Uso: python3 -m http.server 8123 & node test/bestiario.cjs
const { chromium } = require('playwright'), fs = require('fs'), path = require('path');
const dir = path.join(__dirname, '../src/data'), storia = ['story', 'story2', 'story3', 'story4', 'story5', 'scene3', 'scene4', 'scene5', 'maps', 'maps2', 'maps3', 'maps4', 'maps5', 'incarichi'].map(f => path.join(dir, f + '.js')).filter(f => fs.existsSync(f)).map(f => fs.readFileSync(f, 'utf8')).join('\n');
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] }), p = await b.newPage({ viewport: { width: 412, height: 860 } });
  let bad = 0; const ko = t => { bad++; console.log('ERRORE', t); }; p.on('pageerror', e => ko(e.stack)); p.on('console', m => { if (m.type() === 'error') ko(m.text()); });
  await p.goto('http://localhost:8123/#prova'); await p.waitForFunction('window.ok', null, { timeout: 60000 });
  const out = await p.evaluate(async storia => {
    const { g, S, auto, ui } = window.G, st = await import('/src/state.js'), B = await import('/src/data/bestiario.js'), { FIGHTS, ENEMIES } = await import('/src/data/chars.js'), { sprite } = await import('/src/quadri.js'), { LOOKS } = await import('/src/data/looks.js'), { diario } = await import('/src/diario.js'), err = [], ids = B.BESTIE.map(x => x[0]); auto.on = true;
    const n = {}; for (const id in FIGHTS) if (storia.includes(`'${id}'`)) for (const [k] of FIGHTS[id].foes || []) n[k] = (n[k] || 0) + 1; delete n.manichino;
    for (const k in n) if (!ids.includes(k)) err.push('manca ' + k); if (new Set(ids).size !== ids.length) err.push('doppie');
    for (const [id, cap, ...t] of B.BESTIE) { const e = ENEMIES[id]; if (!e) { err.push('nemico ' + id); continue; } if (!n[id]) err.push('mai incontrato ' + id); if (B.soglia(id) > n[id]) err.push(`${id}: ne servono ${B.soglia(id)}, ce ne sono ${n[id]}`); if (e.spr ? !sprite(e.spr + ':idle') : !LOOKS[e.look] && e.look !== 'vuoto') err.push('figura ' + id); if (/—|undefined/.test(t.join())) err.push('testo ' + id); }
    const pagina = f => { const d = document.createElement('div'); document.body.append(d); diario(d, g); const r = f(d); d.remove(); return r; }, scheda = d => [...d.querySelectorAll('.schede button')].find(q => /Bestiario/.test(q.textContent)).click();
    const partita = (...f) => { st.newGame(); for (const k of ['aren', 'nives', 'brando']) st.addMember(k, 9); for (const k of f) S.flags[k] = true; g.mode = 'world'; g.world.lock = 0; g.world.enter('bosco', 40, 25, 'left', true); };
    // Uno scontro vero, vinto: le voci si aprono, e alla terza vittoria si completano
    partita('missione'); if (B.bestie().length) err.push('bestiario non vuoto'); await g.battle('bosco1'); if (B.quanti('lupo') !== 2 || B.bestie()[0].righe.length !== 1) err.push('dopo uno scontro: ' + JSON.stringify(S.bestie)); await g.battle('bosco1'); if (B.quanti('lupo') !== 4 || B.bestie()[0].righe.length !== 2) err.push('voce non completa');
    pagina(d => { scheda(d); if (!/Lupo d'Ombra/.test(d.textContent) || /Ragno di Quarzo/.test(d.textContent) || /Capitolo 2/.test(d.textContent)) err.push('elenco'); d.querySelector('.facce button').click(); if (!/Punto debole[^]*Abitudini/.test(d.textContent)) err.push('scheda'); });
    // Il conto si salva; le storie a parte non lo toccano
    const copia = JSON.parse(JSON.stringify(S)); if (copia.bestie.lupo !== 4) err.push('salvataggio'); S.storia = 'zaira'; if (B.battuti(['lupo']).length || S.bestie.lupo !== 4) err.push('storia a parte'); delete S.storia;
    // Una partita di prima, al capitolo 3: ritrova quello che ha già passato, non anticipa il resto
    partita('missione', 'fine', 'cap2', 'fine2', 'cap3'); const v = B.capitoli(); if (v.length !== 3 || v[0].voci.some(q => !q.q) || v[2].voci.some(q => q.q)) err.push('partita vecchia'); pagina(d => { scheda(d); if (/Cerimoniera|Inquisitrice/.test(d.textContent)) err.push('anticipazioni'); });
    // Ogni scheda si apre, a metà e intera
    for (const k of [1, 9]) { S.bestie = Object.fromEntries(ids.map(i => [i, k])); S.letto = {}; pagina(d => { scheda(d); const q = d.querySelectorAll('.facce button').length; if (q !== ids.length) err.push('schede ' + q); d.querySelector('.facce button').click(); for (let i = 0; i < ids.length; i++) { if (/undefined|NaN|\[object/.test(d.textContent)) err.push('scheda ' + i); d.querySelector('[aria-label=Successiva]').click(); } }); if (B.bestie().some(z => S.letto[z.k] !== z.righe.length)) err.push('novità non spente'); }
    return { err, n: ids.length, parole: B.BESTIE.flatMap(x => x.slice(2)).join(' ').split(/\s+/).length };
  }, storia).catch(e => ({ err: [e.stack] }));
  out.err.forEach(ko); console.log(`Voci ${out.n}, parole ${out.parole}`); console.log(bad ? bad + ' errori' : 'Tutto a posto'); await b.close(); process.exit(bad ? 1 : 0);
})();
