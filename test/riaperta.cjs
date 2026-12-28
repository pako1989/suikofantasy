// Prova di chi riapre una partita salvata dentro una scena, in un luogo senza uscite: deve tornare dove si gioca (src/ripresa.js), anche con i salvataggi vecchi.
// Per tutti i salvataggi di una storia: tools/riapri.cjs. Uso: python3 -m http.server 8123 & node test/riaperta.cjs
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(), c = await b.newContext({ viewport: { width: 412, height: 860 } }), p = await c.newPage(), err = [], no = t => err.push(t); p.on('pageerror', e => no('errore: ' + e.message));
  const apri = async (h = '#prova') => { await p.goto('about:blank'); await p.goto('http://localhost:8123/' + h); await p.waitForFunction('window.ok', null, { timeout: 60000 }); };
  await apri();
  const r = await p.evaluate(async () => {
    const { g, S, auto, MAPS } = window.G, W = g.world, { RITORNO, riporta, chiuso } = await import('/src/ripresa.js'), { newGame, addMember } = await import('/src/state.js'), R = [], E = []; auto.on = true;
    const parti = (st, m, f = {}) => { newGame(); if (st !== 'princ') { S.storia = st; addMember('odillaOb', 8); S.party = ['odillaOb']; } Object.assign(S.flags, f); S.obj = 'Prova'; W.lock = 0; W.enter(m, 8, 9, 'down', true); };
    for (const st in RITORNO) for (const m in RITORNO[st]) { const f = st === 'princ' ? { cap2: 1, cap3: 1, dragan: 1, volo: 1 } : { capOb: 1 }; parti(st, m, f); if (!chiuso(W)) E.push(`${m} non è più un luogo chiuso: togliere la voce`); const come = riporta(W), q = RITORNO[st][m]; for (let i = 0; W.lock && i < 200; i++) await new Promise(r => setTimeout(r, 50)); if (come !== 'torna') E.push(`${m}: ${come || 'resta lì'}`); if (!MAPS[q[0]]) E.push('mappa che non esiste: ' + q[0]); if (chiuso(W)) E.push(`${m}: anche ${W.map} è chiuso`); if (!W.free(W.hero.x, W.hero.y, W.hero)) E.push(`${m}: riporta dentro un ostacolo`); R.push(`${m} -> ${W.map}`); }
    // Un luogo da cui si esce resta com'è
    parti('princ', 'forte'); if (riporta(W)) E.push('sposta anche dal forte'); if (W.map !== 'forte') E.push('forte cambiato');
    // Per la prova vera: un salvataggio bloccato e uno di una storia finita, come li scriveva La regina ha tre battute fino alla 0.84.0: senza dire che era finita
    parti('princ', 'circo', { cap2: 1, cap3: 1, amalia: 1, milo: 1 }); S.when = Date.now(); const blocco = JSON.stringify(S); parti('princ', 'forte'); S.storia = 'recita'; S.map = 'corteSp'; S.obj = 'Prova'; S.when = Date.now(); return { R, E, blocco, finita: JSON.stringify(S) };
  });
  err.push(...r.E); console.log(r.R.join('\n'));
  // Dal titolo, con «Continua», come lo farebbe chi gioca. I salvataggi si scrivono da una pagina senza gioco: il gioco, chiudendosi, salva da solo e li coprirebbe
  const continua = async (k, d) => { await p.goto('about:blank'); await p.goto('http://localhost:8123/package.json'); await p.evaluate(([k, d]) => { localStorage.clear(); localStorage.setItem(k, d); }, [k, d]); await apri(''); await p.getByText('Continua', { exact: false }).first().click({ timeout: 30000 }); };
  const pre = 'suikofantasy.';
  await continua(pre + 'auto', r.blocco); await p.waitForFunction(k => { try { return JSON.parse(localStorage.getItem(k)).map === 'altariva'; } catch { return false; } }, pre + 'auto', { timeout: 20000 }).catch(() => no('«Continua» lascia nel luogo chiuso'));
  await continua(pre + 'recita.auto', r.finita); await p.waitForFunction(() => /Questa storia è finita/.test(document.body.innerText), null, { timeout: 20000 }).catch(() => no('una storia finita non lo dice')); await p.waitForFunction(() => /Altre storie/.test(document.querySelector('#titolo')?.innerText || ''), null, { timeout: 40000 }).catch(() => no('dopo una storia finita non si torna al titolo'));
  await b.close(); console.log(err.length ? 'PROBLEMI\n' + err.join('\n') : 'Nessun problema'); process.exit(err.length ? 1 : 0);
})();
