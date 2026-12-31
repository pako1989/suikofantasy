// Prova del viaggio raccontato alla fine della storia principale: ogni compagno ha la sua frase, i fatti sono quelli della partita, resta scritto finale per finale, e chi si è perso non viene nominato.
// Uso: python3 -m http.server 8123 & node test/ricordo.cjs [cartella per le foto]
const { chromium } = require('playwright'), foto = process.argv[2], porta = process.env.PORTA || 8123;
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] }), p = await b.newPage({ viewport: { width: 412, height: 860 } }), err = [];
  p.on('pageerror', e => err.push(e.stack)); await p.goto(`http://localhost:${porta}/#prova`); await p.waitForFunction('window.ok', null, { timeout: 60000 }); await p.waitForFunction(() => !document.querySelector('#carica'));
  err.push(...await p.evaluate(async () => {
    const { S } = window.G, L = [], no = (c, t) => { if (!c) L.push(t); }, st = await import('/src/state.js'), { BASE, APRE, MANCA, ricordo } = await import('/src/data/ricordo.js'), { VENTI } = await import('/src/data/story5.js'), { FINALI, visti, scrivi } = await import('/src/data/finali.js');
    for (const k of VENTI) no(BASE[k], k + ': manca la frase'); for (const k in FINALI) no(APRE[k], k + ': manca l\'apertura');
    st.newGame(); for (const k of ['aren', ...VENTI]) st.addMember(k, 25); S.legami = { fianco: { 'brando+nives': 40, 'nives+zaira': 12, 'aren+runa': 9 }, salva: { 'nives:aren': 6, 'ione:brando': 1 }, copre: { 'brando:zaira': 1 }, parla: { ottavia: 1 } }; S.flags.opere = ['a', 'b']; S.flags.arresi = 1; S.flags.i_gatto = 2; S.roster.runa.evo = { [window.G.CHARS?.runa.sk[0][0] || (await import('/src/data/chars.js')).CHARS.runa.sk[0][0]]: 1 };
    const testo = r => r.L.map(q => q.join(' ')).join('\n'), r = ricordo('silenzio'), t = testo(r), di = k => r.L.find(q => q[0] === k)[2]; no(r.L.length === 20, 'compagni: ' + r.L.length); no(!/undefined|null|\$\{|—/.test(t + r.n), 'testo rotto');
    no(/al posto di Zaira\./.test(di('brando')) && /accanto a Nives/.test(di('brando')), 'Brando: ' + di('brando')); no(/in piedi Aren, tante volte/.test(di('nives')), 'Nives: ' + di('nives')); no(/in piedi Brando\./.test(di('ione')), 'Ione: ' + di('ione')); no(/imparato «/.test(di('runa')) && !/accanto a Aren/.test(di('runa')), 'Runa: ' + di('runa')); no(/20 compagni · 1 favore finito · 2 opere alla Rocca · 1 nemico lasciato andare/.test(r.n), r.n);
    S.flags.zairaPersa = 1; S.flags.kasimir = true; const u = ricordo('campana'); no(/guardie/.test(testo(u)) && /fianco sinistro/.test(testo(u)), 'le scelte non contano');
    // Chi è rimasto indietro sulla scala
    S.flags.tenuti = {}; for (const k of ['brando', 'goran', 'saya']) { S.flags.tenuti[k] = S.roster[k]; delete S.roster[k]; } const m = ricordo('maschera'), z = testo(m); no(!/Brando|Goran|Saya/.test(z) && m.L.filter(q => q[2] === MANCA).length === 3 && /^17 /.test(m.n), 'maschera: nomina chi non c\'è'); no(/Brando/.test(testo(ricordo('silenzio'))), 'silenzio: chi è tornato manca');
    scrivi({ ...visti(), f: { silenzio: 1, maschera: 1, venti: 1 }, viaggi: { silenzio: r, maschera: m } }); const { apriFinale } = await import('/src/epilogo.js'); apriFinale('gioco', 'venti'); no(!document.querySelector('#epilogo .viag'), 'viaggio dove non c\'è'); apriFinale('gioco', 'silenzio'); no(document.querySelectorAll('#epilogo .cp img').length === 20, 'volti nella pagina'); return L;
  }));
  const scatta = async (n, w, h) => { await p.setViewportSize({ width: w, height: h }); await p.evaluate(() => document.querySelector('#epilogo .viag').scrollIntoView()); await p.waitForTimeout(600); if (await p.evaluate(() => { const m = document.querySelector('#epilogo main'); return m.scrollWidth > m.clientWidth + 1; })) err.push(n + ': esce di lato'); if (foto) await p.screenshot({ path: `${foto}/${n}.png` }); };
  await scatta('viaggio', 412, 860); await scatta('viaggio-stretto', 360, 640); await scatta('viaggio-oriz', 860, 390);
  await p.evaluate(async () => { const { apriFinale } = await import('/src/epilogo.js'); apriFinale('gioco', 'maschera'); }); await scatta('viaggio-maschera', 412, 860);
  console.log(err.length ? 'PROBLEMI\n' + err.join('\n') : 'Nessun problema'); await b.close(); process.exit(err.length ? 1 : 0);
})();
