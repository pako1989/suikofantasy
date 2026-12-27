// Prova delle persone ripetute nella storia principale: chi ha un nome sta solo nei suoi posti, e in una mappa non ci sono due persone con la stessa figura.
// Uso: python3 -m http.server 8123 & node test/passanti.cjs
const { chromium } = require('playwright');
// Dove può stare chi viene da Ponteluce e da Forte Falco. Gli altri nomi noti (Nane, Donna Elvira) viaggiano per davvero
const CASA = { bimbo: ['ponteluce', 'rocca'], bimba: ['ponteluce', 'rocca'], mercante: ['ponteluce', 'rocca'], donna: ['ponteluce', 'rocca'], contadino: ['ponteluce', 'rocca'], anziano: ['locanda', 'ponteluce', 'rocca'], oste: ['locanda', 'ponteluce', 'rocca'], minatore: ['locanda', 'ponteluce', 'rocca', 'miniera'], cuoco: ['forte', 'rocca'], sergente: ['forte', 'rocca', 'valico'], fabbro: ['forte', 'ponteluce', 'rocca'] };
// Figure in divisa o in serie: possono ripetersi
const SERIE = /^(bandito|soldato|soldatessa|mercenario|imperiale|recluta2?|balestriere|tiratore|dragoK|assistente|fante|vuoto)/;
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] }), p = await b.newPage(); let bad = 0; const ko = t => { bad++; console.log('ERRORE', t); }; p.on('pageerror', e => ko(e.stack)); await p.goto('http://localhost:8123/#prova'); await p.waitForFunction('window.ok', null, { timeout: 60000 });
  const o = await p.evaluate(async () => {
    const { g, S, MAPS, STORY, auto } = window.G, W = g.world, st = await import('/src/state.js'), { ANIME } = await import('/src/data/ritratti.js'), src = await (await fetch('/test/diario.cjs')).text(); auto.on = true; const ORD = eval(src.match(/const ORDINE = (\[.*?\]);/)[1]), out = [], senza = new Set();
    const maps = Object.keys(MAPS).filter(m => !/[A-Z]$/.test(m)).concat(['casaSara', 'casaUgo', 'fucinaP', 'bottegaP', 'mulinoP', 'casaMeta', 'casaAcqua', 'casaStufa', 'casaGiochi', 'casaMirta', 'casaBuca']);
    for (const t of ['missione', 'villaggioVisto', 'sera', 'cap2', 'ritorno', 'portoVisto', 'evasione', 'fine2', 'cap3', 'saya', 'amalia', 'fine3', 'cap4', 'vera', 'cento', 'fine4']) { const n = ORD.indexOf(t); if (n < 0) { out.push(['?', t]); continue; } st.newGame(); for (const k of ['aren', 'nives', 'brando', 'latta']) st.addMember(k, 5); for (const f of ORD.slice(0, n + 1)) S.flags[f] = f === 'luci' ? 'usa' : f === 'selene' ? 'dentro' : true; g.mode = 'world';
      for (const m of maps) { W.lock = 0; W.enter(m, 10, 10, 'up', true); const L = W.ents.filter(e => !e.hero && !e.fol && !e.foe && !e.ronda && typeof e.look === 'string'); for (const e of L) if (STORY.names[e.look] && !ANIME[e.look]) senza.add(e.look); out.push([m, t, L.map(e => e.look)]); } }
    return { out, senza: [...senza] };
  }).catch(e => { ko(e.stack); return { out: [], senza: [] }; });
  const visti = new Set(), una = t => { if (!visti.has(t)) { visti.add(t); ko(t); } };
  for (const [m, t, L] of o.out) { if (m === '?') { ko('tappa ignota ' + t); continue; } for (const l of L) { if (CASA[l] && !CASA[l].includes(m)) una(`${l} compare in ${m}`); if (!SERIE.test(l) && L.filter(q => q === l).length > 1) una(`${l} è doppio in ${m} (${t})`); } }
  for (const l of o.senza) ko('senza ritratto: ' + l); console.log(`${o.out.length} visite, ${new Set(o.out.flatMap(q => q[2] || [])).size} figure`); console.log(bad ? bad + ' errori' : 'Tutto a posto'); await b.close(); process.exit(bad ? 1 : 0);
})().catch(e => { console.log('ERRORE', e); process.exit(1); });
