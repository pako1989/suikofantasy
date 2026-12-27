// Prova della schermata «Novità»: una voce per la versione attuale, ordine e date, segno arancione prima e dopo la lettura, filtri.
// Uso: python3 -m http.server 8123 & node test/novita.cjs
const { chromium } = require('playwright'), foto = process.argv[2];
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] }), p = await b.newPage({ viewport: { width: 360, height: 640 } }), err = [];
  p.on('pageerror', e => err.push('ERRORE ' + e.stack)); p.on('console', m => { if (m.type() === 'error') err.push('ERRORE ' + m.text()); });
  const apri = async () => { await p.goto('http://localhost:8123/?titolo' + Math.random()); await p.waitForSelector('#titolo .due button', { timeout: 60000 }); await p.waitForTimeout(300); }, segno = () => p.evaluate(() => !!document.querySelector('#titolo .due sup')), vuole = (n, a, v) => { if (a !== v) err.push(`${n}: ${a} invece di ${v}`); };
  const tocca = t => p.evaluate(t => { const q = [...document.querySelectorAll('button')].find(q => q.textContent.trim().startsWith(t)); if (!q) throw Error('manca ' + t); q.click(); }, t);
  await apri(); vuole('segno per chi comincia', await segno(), false);
  const dati = await p.evaluate(async () => { const { NOVITA } = await import('/src/data/novita.js'), { VERSION, DATE } = await import('/src/version.js'); return { NOVITA, VERSION, DATE }; }), N = dati.NOVITA, n = v => v.split('.').reduce((a, q) => a * 1000 + +q, 0);
  vuole('voce della versione attuale', N[0].v, dati.VERSION); vuole('data', N[0].g, dati.DATE); for (const [i, q] of N.entries()) { if (i && !(n(q.v) < n(N[i - 1].da || N[i - 1].v))) err.push('ordine ' + q.v); if (q.da && n(q.da) >= n(q.v)) err.push('intervallo ' + q.v); if (!q.t || !q.L.length || !q.k.length || q.k.some(k => !['storie', 'gioco', 'aspetto'].includes(k)) || /—|undefined/.test(JSON.stringify(q))) err.push('voce ' + q.v); }
  // Chi giocava già: il segno c'è, la voce più recente è segnata e aperta; dopo la lettura sparisce
  await p.evaluate(() => { const k = Object.keys(localStorage).find(k => /opzioni/.test(k)), o = JSON.parse(localStorage.getItem(k)); delete o.letta; localStorage.setItem(k, JSON.stringify(o)); });
  await p.evaluate(async () => { const st = await import('/src/state.js'); st.newGame(); st.addMember('aren', 1); if (!st.save('1')) throw Error('non salva'); }); await apri(); vuole('segno per chi giocava', await segno(), true); if (foto) await p.screenshot({ path: foto + '1.png' });
  await tocca('Novità'); await p.waitForSelector('.novita details'); vuole('voci', await p.locator('.novita details').count(), N.length); vuole('segnate', await p.locator('.novita .nuova[open]').count(), 1); if (foto) await p.screenshot({ path: foto + '2.png' });
  for (const [t, k] of [['Storie', 'storie'], ['Gioco', 'gioco'], ['Aspetto', 'aspetto']]) { await tocca(t); vuole('filtro ' + t, await p.locator('.novita details').count(), N.filter(q => q.k.includes(k)).length); }
  const quarta = p.locator('.novita details').nth(4); await quarta.locator('summary').click(); vuole('si apre toccando', await quarta.evaluate(d => d.open), true);
  await p.evaluate(() => document.querySelector('#menu nav .x').click()); vuole('segno dopo la lettura', await segno(), false); await apri(); vuole('segno al ritorno', await segno(), false);
  // Chi ha saltato qualche versione le trova segnate tutte
  await p.evaluate(v => { const k = Object.keys(localStorage).find(k => /opzioni/.test(k)), o = JSON.parse(localStorage.getItem(k)); o.letta = v; localStorage.setItem(k, JSON.stringify(o)); }, N[3].v); await apri(); await tocca('Novità'); vuole('versioni saltate', await p.locator('.novita .nuova').count(), 3);
  console.log(`${N.length} voci`); console.log(err.length ? 'PROBLEMI\n' + err.join('\n') : 'Nessun problema'); await b.close(); process.exit(err.length ? 1 : 0);
})();
