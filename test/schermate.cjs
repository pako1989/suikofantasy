// Prova delle schermate: menu, Diario, botteghe, Quaderno di ogni storia, elenchi degli scontri e titolo, su tre misure di schermo.
// Cerca testi tagliati o fuori dal bordo, immagini rotte, pulsanti troppo bassi, testo poco leggibile sul suo fondo, parole come «undefined». Con «foto <cartella>» salva le immagini.
// Uso: python3 -m http.server 8123 & node test/schermate.cjs
const { chromium } = require('playwright'), foto = process.argv[2] === 'foto' && process.argv[3];
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] }), tutti = []; let viste = 0;
  await Promise.all([[360, 640], [412, 860], [844, 390]].map(async ([w, h]) => {
    const n = `${w}x${h}`, p = await b.newPage({ viewport: { width: w, height: h } }), out = new Set(); let qui = 'avvio', num = 0;
    p.on('pageerror', e => out.add(`${qui}: ${e.message}`)); await p.goto('http://localhost:8123/#prova'); await p.waitForFunction('window.ok', null, { timeout: 60000 });
    const occhio = () => { const tinte = s => [...(s || '').matchAll(/rgba?\(([^)]+)\)/g)].map(m => { const [r, g, b, a = 1] = m[1].split(/[ ,\/]+/).map(Number); return [r, g, b, a]; }); window.guasti = () => {
      const L = new Set();
      for (const e of document.querySelectorAll('#menu *, #titolo *, #battaglia *, #libro *, .win, button')) {
        const r = e.getBoundingClientRect(), c = getComputedStyle(e); if (!r.width || !r.height || c.visibility === 'hidden' || c.display === 'inline' && e.tagName !== 'IMG') continue;
        const t = (e.textContent || '').trim().slice(0, 40), chi = `${e.tagName.toLowerCase()}${typeof e.className === 'string' && e.className ? '.' + e.className.trim().replace(/ +/g, '.') : ''} «${t}»`; let scorre = 0;
        for (let s = e.parentElement; s; s = s.parentElement) if (s.tagName !== 'MAIN' && /auto|scroll/.test(getComputedStyle(s).overflowX) && s.scrollWidth > s.clientWidth + 2) scorre = 1;
        if (!scorre && (r.right > innerWidth + 1 || r.left < -1)) L.add(`fuori dallo schermo: ${chi}`);
        if (e.clientWidth && !e.matches('.logo') && !e.querySelector('input[type=range]') && !(e instanceof SVGElement) && !/auto|scroll/.test(c.overflowX) && e.scrollWidth > e.clientWidth + 2) L.add(`testo che non ci sta: ${chi} ${e.scrollWidth} in ${e.clientWidth}`);
        if (e.tagName === 'IMG' && e.getAttribute('src') && e.complete && !e.naturalWidth) L.add(`immagine rotta: ${e.src.slice(0, 90)}`);
        if (e.tagName === 'BUTTON' && r.height < 32) L.add(`pulsante basso: ${chi} ${Math.round(r.height)}`);
        if (/undefined|NaN|\[object/.test(t)) L.add(`parola sbagliata: ${chi}`);
        // Contrasto del testo con quello che ha dietro: 4,5 a 1, oppure 3 a 1 se è grande. I pulsanti spenti e il testo sopra un'immagine non contano
        if ([...e.childNodes].some(q => q.nodeType === 3 && q.textContent.trim()) && !e.closest(':disabled, svg')) {
          const pila = []; let op = 1, quadro = 0; for (let s = e; s; s = s.parentElement) { const k = getComputedStyle(s); op *= +k.opacity; if (/url\(/.test(k.backgroundImage)) quadro = 1; const G = tinte(k.backgroundImage); if (G.length) pila.push(G); const B = tinte(k.backgroundColor)[0]; if (B?.[3]) pila.push([B]); if ([G, B ? [B] : []].some(q => q.length && q.every(x => x[3] > .98))) break; }
          const sopra = (f, d) => [0, 1, 2].map(i => f[i] * f[3] + d[i] * (1 - f[3])); let fondi = [[14, 16, 34]]; for (const P of pila.reverse()) fondi = P.flatMap(q => fondi.map(d => sopra(q, d))).slice(0, 24);
          const f = tinte(c.webkitTextFillColor)[0], luce = q => { const [r, g, b] = q.map(x => (x /= 255) <= .04045 ? x / 12.92 : ((x + .055) / 1.055) ** 2.4); return .2126 * r + .7152 * g + .0722 * b; };
          if (!quadro && f?.[3] && op > .05) { const px = parseFloat(c.fontSize), serve = px >= 24 || px >= 18.6 && +c.fontWeight >= 700 ? 3 : 4.5, v = Math.min(...fondi.map(d => { const a = luce(sopra([f[0], f[1], f[2], f[3] * op], d)), b = luce(d); return (Math.max(a, b) + .05) / (Math.min(a, b) + .05); })); if (v < serve - .05) L.add(`contrasto ${v.toFixed(1)} invece di ${serve}: ${chi}`); }
        }
      } return [...L]; }; };
    await p.evaluate(occhio);
    const vedi = async d => { qui = d; await p.waitForTimeout(90); num++; for (const g of await p.evaluate(() => window.guasti())) out.add(`${d}: ${g}`); if (foto) await p.screenshot({ path: `${foto}/${n}_${String(num).padStart(2, '0')}.png` }); };
    const tocca = (sel, i) => p.evaluate(([s, i]) => { const e = document.querySelectorAll(s)[i]; if (!e) return ''; e.click(); return e.textContent.slice(0, 20); }, [sel, i]);
    const chiudi = () => p.evaluate(async () => (await import('/src/menu.js')).chiudiMenu());
    // Una partita piena: tutti i compagni, tutti gli oggetti, tutte le voci
    await p.evaluate(async () => {
      const { g, S } = window.G, st = await import('/src/state.js'), { ITEMS } = await import('/src/data/chars.js'), { VENTI } = await import('/src/data/story5.js'), { BESTIE } = await import('/src/data/bestiario.js'), { LIBRI } = await import('/src/data/libri.js'), { PESCI } = await import('/src/data/pesca.js'), ids = L => Array.isArray(L) ? L.map(v => v.id) : Object.keys(L);
      st.newGame(); for (const k of ['aren', ...VENTI]) if (!S.roster[k]) st.addMember(k, 24); S.party = ['aren', 'nives', 'brando', 'latta']; for (const k in ITEMS) S.items[k] = 3; for (let i = 1; i <= 5; i++) S.flags['cap' + i] = S.flags['fine' + i] = 1;
      S.bestie = Object.fromEntries(ids(BESTIE).map(k => [k, 5])); S.libri = ids(LIBRI); S.flags.po = { t: ['l1', 'l2', 'l3', 'l4'], r: ['l1'], a: {} }; S.pesci = Object.fromEntries(ids(PESCI).map(k => [k, 42])); S.gold = 99999; S.obj = 'Un obiettivo piuttosto lungo, che va a capo e continua ancora un poco'; g.mode = 'world'; g.world.enter('rocca', 21, 19, 'down', true); (await import('/src/menu.js')).openMenu(g);
    });
    for (let i = 0; i < 7; i++) {
      const t = await tocca('#menu nav button', i); await vedi(t); const s = i === 4 ? 6 : 0;
      for (let j = 0; j < s; j++) { const u = await tocca('#menu main .schede button', j); await vedi(`${t}, ${u}`); const k = await p.evaluate(() => { const B = [...document.querySelectorAll('#menu main button')].filter(b => !b.closest('.schede') && !b.closest('.racconti') && !/letto/.test(b.textContent)), q = B[Math.min(2, B.length - 1)]; if (!q) return ''; q.click(); return q.textContent.slice(0, 20); }); if (k) { await vedi(`${t}, ${u}, ${k}`); await p.evaluate(() => { document.querySelector('#libro')?.remove(); }); await tocca('#menu nav button', i); } }
    } await chiudi();
    for (const s of ['zaira', 'goran']) { await p.evaluate(async s => { (await import('/src/menu.js')).openShop(window.G.g, s); }, s); const k = await p.evaluate(() => document.querySelectorAll('#menu nav button').length - 1); for (let i = 0; i < k; i++) await vedi(`bottega ${s}, ${await tocca('#menu nav button', i)}`); await chiudi(); }
    for (const s of await p.evaluate(async () => (await import('/src/data/storie.js')).STORIE.map(s => s.id))) { await p.evaluate(async s => { const { g, S } = window.G; S.storia = s; S.flags = {}; (await import('/src/menu.js')).openMenu(g); }, s); await tocca('#menu nav button', 4); await vedi(`Quaderno di ${s}`); await chiudi(); }
    // La pagina delle parole de «Il paese che dimentica»: vuota, poi con due scelte
    await p.evaluate(async () => { const { S, auto } = window.G, R = await import('/src/data/story31.js'), { vocabolario } = await import('/src/vocabolario.js'); S.storia = 'smemora'; S.flags = {}; auto.on = false; vocabolario({ titolo: 'Seconda notte', max: 3, voci: Object.keys(R.PAROLE).filter(k => R.PAROLE[k].notte === 2).map(k => ({ id: k, d: R.PAROLE[k].d })) }); }); await vedi('vocabolario'); await p.evaluate(() => { for (const i of [0, 1, 2]) document.querySelectorAll('#parole .voce')[i].click(); }); await vedi('vocabolario pieno'); await p.evaluate(() => { document.querySelector('#parole .scrivi').click(); }); await p.waitForFunction(() => !document.querySelector('#parole'));
    // Il centralino di «Pronto, chi parla?»: tre luci accese, poi due fili e una presa scelta
    await p.evaluate(async () => { const { S, auto } = window.G, R = await import('/src/data/story33.js'), { centralino } = await import('/src/centralino.js'); S.storia = 'centralino'; S.flags = {}; auto.on = false; centralino({ titolo: 'Le undici e mezza', dice: 'Tre luci, tre fili. Se ne ascolta una sola.', posti: R.POSTI, cavi: 3, chiama: [{ da: 'cava', vuole: 'amalia', dice: 'chiede Amalia. Non dice per favore, poi lo dice.' }, { da: 'osteria', vuole: 'forno', dice: 'chiede il forno. «È per il pane.»' }, { da: 'stalla', vuole: 'medico', dice: 'chiede la dottoressa. «Per trentuno pazienti.»' }] }); }); await vedi('centralino'); await p.evaluate(() => { for (const k of ['cava', 'amalia', 'osteria', 'forno', 'stalla']) document.querySelector(`#centralino [data-id=${k}]`).click(); }); await vedi('centralino pieno'); await p.evaluate(() => { document.querySelector('#centralino [data-id=medico]').click(); document.querySelector('#centralino .via').click(); }); await p.waitForFunction(() => !document.querySelector('#centralino'));
    // La zavorra di «Traslochi celesti»: tutte e dieci le cose, poi con una scelta
    await p.evaluate(async () => { const { S, auto } = window.G, R = await import('/src/data/story32.js'), { zavorra } = await import('/src/zavorra.js'); S.storia = 'trasloco'; S.flags = {}; auto.on = false; zavorra({ titolo: 'La tempesta ci tira giù', dove: 'Sotto le nuvole c\'è Monte Zitto. Si sente una campana.', serve: 4, voci: R.K.map(k => ({ id: k, n: R.COSE[k].n, d: R.COSE[k].a, p: R.COSE[k].p })) }); }); await vedi('zavorra'); await p.evaluate(() => { for (const i of [0, 7]) document.querySelectorAll('#zavorra .cosa')[i].click(); }); await vedi('zavorra piena'); await p.evaluate(() => { document.querySelector('#zavorra .giu').click(); }); await p.waitForFunction(() => !document.querySelector('#zavorra'));
    // Il carico di «La carovana»: vuoto, poi pieno
    await p.evaluate(async () => { const { S, auto } = window.G, R = await import('/src/data/story29.js'), { carico } = await import('/src/carico.js'); S.storia = 'carovana'; S.flags = {}; auto.on = false; carico(R.schedaCarico()); }); await vedi('carico'); await p.evaluate(() => { for (const k of ['lia', 'benia']) document.querySelector(`#carico [data-id=${k}]`).click(); }); await vedi('carico pieno'); await tocca('#carico .via', 0); if (await p.$('#carico')) out.add('carico: non si chiude');
    // La carta del viaggio di «Posta d'inverno»: appena aperta e con una tappa scelta
    await p.evaluate(async () => { const { g, S } = window.G, R = await import('/src/data/story25.js'); S.storia = 'posta'; S.flags = {}; const c = R.giro(); c.qui = 'rifugioPo'; c.luce = 1; c.caldo = 3; c.g = 3; window.G.auto.on = false; R.carta(g.world.C); }); await vedi('carta del viaggio');
    await tocca('#viaggio .mete button', 4); await vedi('carta del viaggio, scelta'); await tocca('#viaggio .resta', 0); if (await p.$('#viaggio')) out.add('carta del viaggio: non si chiude');
    // I fornelli, con la dispensa piena
    await p.evaluate(async () => { const { S, auto } = window.G, { cucina, COSE } = await import('/src/cucina.js'), { CLIENTI } = await import('/src/data/story27.js'); S.storia = 'coperto'; S.flags = {}; auto.on = false; window.piatto = cucina({ ...CLIENTI.istrici, ho: Object.keys(COSE) }); for (const k of ['pane', 'crosta']) document.querySelector(`#fornelli [data-k=${k}]`).click(); }); await vedi('fornelli'); await p.evaluate(async () => { for (let i = 0; i < 2; i++) document.querySelector('#fornelli .servi').click(); await window.piatto; window.G.auto.on = true; });
    // Il pubblico della recita, con una battuta da scegliere
    await p.evaluate(async () => { const { g, S, auto } = window.G, R = await import('/src/data/story26.js'); S.storia = 'recita'; S.flags = { pr_tuono: 1 }; auto.on = false; window.battuta = R.improvvisa(g.world.C, 'Chi cammina, di notte, nella mia casa?', [['Siete voi, sire. Vi alzate e vi cercate.', { p: 1 }, ''], ['Il cielo, sire! E ha perso la pazienza!', { l: 2 }, '', 'tuono']]); }); await vedi('pubblico della recita');
    await p.evaluate(async () => { window.G.auto.on = true; document.querySelector('#scelte button:last-of-type').disabled = false; document.querySelector('#scelte button:last-of-type').click(); await window.battuta; (await import('/src/platea.js')).nascondi(); }); if (await p.$('#platea')) out.add('pubblico della recita: non si chiude');
    // Gli elenchi di uno scontro, per chi ha più mosse
    await p.evaluate(async () => { const { g, S, auto } = window.G, st = await import('/src/state.js'); delete S.storia; S.flags = {}; auto.on = false; st.healAll(); g.battle(Object.keys((await import('/src/data/chars.js')).FIGHTS)[0], { story: 1 }); window.passo = setInterval(() => g.tick(.05, false), 16); }); qui = 'scontro';
    try {
      // Chi apre lo scontro dipende dal caso: chi non ha arti si difende e lascia il turno
      await p.waitForFunction(() => { const B = [...document.querySelectorAll('button')].filter(q => q.offsetParent), c = n => B.find(q => q.textContent === n); if (c('Arti')) return true; c('Difendi')?.click(); return false; }, null, { timeout: 45000, polling: 200 }); await vedi('scontro');
      for (const v of ['Arti', 'Tecniche', 'Oggetti']) { const c = await p.evaluate(v => { const q = [...document.querySelectorAll('button')].find(q => q.offsetParent && q.textContent === v && !q.disabled); q?.click(); return !!q; }, v); if (!c) continue; await vedi(`scontro, ${v}`); await p.evaluate(() => [...document.querySelectorAll('button')].find(q => q.offsetParent && /Indietro|Annulla/.test(q.textContent))?.click()); await p.waitForTimeout(60); }
    } catch (e) { out.add('scontro: ' + e.message.split('\n')[0]); }
    // Il titolo e le sue schermate
    await p.goto('http://localhost:8123/?titolo'); await p.waitForFunction('window.ok', null, { timeout: 60000 }); await p.evaluate(occhio); await p.waitForSelector('#titolo'); await vedi('titolo');
    for (const v of ['Altre storie', 'Novità', 'Opzioni']) { await p.evaluate(v => [...document.querySelectorAll('#titolo button')].find(q => q.textContent.startsWith(v)).click(), v); await vedi(`titolo, ${v}`); await p.evaluate(() => document.querySelector('#menu nav .x').click()); }
    viste += num; for (const x of out) tutti.push(`${n} ${x}`); await p.close();
  }));
  console.log(`${viste} schermate`); console.log(tutti.length ? 'PROBLEMI\n' + tutti.slice(0, 60).join('\n') : 'Nessun problema'); await b.close(); process.exit(tutti.length ? 1 : 0);
})();
