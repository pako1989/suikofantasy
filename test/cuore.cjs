// Prova del filo sentimentale: nasce solo se le scelte l'hanno preparato, in ogni combinazione; la dichiarazione dell'ultima sera, i finali con e senza, le due conversazioni nate dagli scontri.
// Uso: python3 -m http.server 8123 & node test/cuore.cjs
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] }); let bad = 0; const ko = t => { bad++; console.log('ERRORE', t); };
  const p = await b.newPage({ viewport: { width: 412, height: 860 } }); p.on('pageerror', e => ko(e.stack)); p.on('console', m => m.type() === 'error' && ko(m.text()));
  await p.addInitScript(() => localStorage.setItem('suikofantasy.opzioni', JSON.stringify({ g3: 0, q: 1 }))); await p.goto('http://localhost:8123/#prova'); await p.waitForFunction('window.ok', null, { timeout: 60000 });
  const r = await p.evaluate(async () => {
    const { S, g, auto, T, STORY } = window.G, W = g.world, st = await import('/src/state.js'), { VENTI } = await import('/src/data/story5.js'), { ui } = await import('/src/ui.js');
    const err = new Set(); let par = []; auto.on = true; auto.muto = 1; auto.err = e => err.add(e.stack.split('\n').slice(0, 3).join(' ')); auto.log = (n, t) => { par.push(t); if (/undefined|NaN|\[object|—/.test(n + t)) err.add('testo: ' + t); };
    const tappe = ['missione', 'partenza', 'fuocoVisto', 'fine', 'cap2', 'consiglio1', 'evasione', 'piano', 'fine2', 'cap3', 'volo', 'saya', 'selene', 'amalia', 'specchi', 'fine3', 'cap4', 'vera', 'oreste', 'lumi', 'corvo', 'fine4', 'cap5', 'bianca', 'ilaria5'];
    const nuova = (fino, piu = {}) => { st.newGame(); for (const k of tappe.slice(0, tappe.indexOf(fino) + 1)) S.flags[k] = 1; for (const k of ['aren', ...VENTI]) if (!S.roster[k]) st.addMember(k, 24); S.party = ['aren', 'nives', 'brando', 'latta']; Object.assign(S.flags, piu); g.mode = 'world'; W.lock = 0; par = []; }; const parole = t => t.join(' ').split(/\s+/).length; let tot = 0;
    const { vicini, dichiara } = await import('/src/data/cuore.js'), { CHATS, chatsNow } = await import('/src/data/chats.js'), { FINALI } = await import('/src/data/finali.js').then(m => m), C0 = CHATS.filter(c => c.cuore); void FINALI;
    // Tutte le combinazioni delle tre scelte, compreso chi non le ha registrate
    const V = [undefined, 0, 1, 2]; let n = 0; for (const a of V) for (const b2 of V) for (const c of V) { const f = {}; if (a !== undefined) f.ioneScelta = a; if (b2 !== undefined) f.ioneInverno = b2; if (c !== undefined) f.ioneVeglia = c; nuova('ilaria5', f); const q = (a === 0) + (b2 === 0) + (c === 0 || c === 2); if (vicini() !== q) err.add('conto ' + JSON.stringify(f)); const L = chatsNow().filter(x => x.cuore && x.who[0] === 'ione').length; if (L !== Math.min(2, q)) err.add(`conversazioni ${L} con ${q}`); n++; }
    // La dichiarazione: ogni risposta, e niente se non è preparata
    const scelta = ui.choose; for (const f of [{ ioneScelta: 0, ioneInverno: 0 }, { ioneScelta: 0, ioneVeglia: 2 }, { ioneInverno: 0, ioneVeglia: 0 }, { ioneScelta: 0, ioneInverno: 0, ioneVeglia: 0 }]) for (const r of [0, 1, 2]) { nuova('ilaria5', { ...f, vigiliaIone: 0 }); W.enter('ponteB', 26, 18.6, 'right', true); await W.run(async C => { C.spawn('ione', 28, 18.6, 'left'); const ch = C.choose; C.choose = async () => r; await dichiara(C); C.choose = ch; }); if (S.flags.amore !== (r < 2 ? 1 : 0)) err.add('amore ' + S.flags.amore); if (!par.some(t => t.includes('Ti amo'))) err.add('manca la dichiarazione'); if (r === 0) tot += parole(par); } ui.choose = scelta;
    nuova('ilaria5', { ioneScelta: 0 }); W.enter('ponteB', 26, 18.6, 'right', true); await W.run(async C => { C.spawn('ione', 28, 18.6, 'left'); await dichiara(C); }); if (S.flags.amore !== undefined || par.length) err.add('sboccia senza motivo');
    // Nives e Kasimir
    nuova('ilaria5'); if (chatsNow().some(c => c.id === 'cTe')) err.add('il tè arriva subito'); S.legami = { fianco: { 'kasimir+nives': 5 }, combo: {}, salva: {}, detti: [], intese: [] }; if (!chatsNow().some(c => c.id === 'cTe')) err.add('il tè non arriva'); S.legami.fianco['kasimir+nives'] = 12; if (chatsNow().some(c => c.id === 'cLettera')) err.add('la lettera prima del tè'); S.chat = { cTe: 1 }; if (!chatsNow().some(c => c.id === 'cLettera')) err.add('la lettera non arriva');
    // Si giocano tutte
    for (const c of C0) { nuova('ilaria5', { ioneScelta: 0, ioneInverno: 0, ioneVeglia: 0 }); S.legami = { fianco: { 'kasimir+nives': 12 }, combo: {}, salva: {}, detti: [], intese: [] }; for (const o of CHATS) if (o !== c) S.chat[o.id] = 1; W.enter('rocca', 21, 26, 'up', true); await W.run(C => W.camp(C)); if (!S.chat[c.id]) err.add(c.id + ' non si gioca'); tot += parole(par); }
    // Nei finali: una riga in più solo a chi l'ha detto
    const t = await (await fetch('/src/data/finali.js')).text(); if ((t.match(/F\('amore'\)|flags\.amore/g) || []).length < 3) err.add('i finali non lo ricordano');
    // Il seguito se ne ricorda, mondo per mondo (le partite intere le giocano le prove dopo*.cjs)
    { const { scrivi, visti } = await import('/src/data/finali.js'), { ricordaAmore, ama, inPiu, ultima } = await import('/src/data/cuore2.js'), v0 = visti(); for (const [a, m, vuole] of [[undefined, 'venti', false], [{ venti: 1 }, 'venti', true], [{ venti: 1, silenzio: 0 }, 'silenzio', false], [{ silenzio: 1 }, 'silenzio', true]]) { st.newGame(); S.storia = 'dopo5'; S.flags.mondo = m; scrivi({ f: { [m]: 1 }, ...(a ? { amori: a } : {}) }); ricordaAmore(m); if (ama() !== vuole || !!ultima() !== vuole || !!inPiu().length !== (vuole && m === 'venti')) err.add('seguito ' + m + JSON.stringify(a)); } scrivi(v0); }
    if (C0.length !== 4) err.add('conversazioni ' + C0.length);
    return { err: [...err], tot };
  }).catch(e => ({ err: [e.stack] }));
  r.err.forEach(ko); console.log(`parole ${r.tot}`); console.log(bad ? 'NO' : 'Tutto a posto'); await b.close(); process.exit(bad ? 1 : 0);
})();
