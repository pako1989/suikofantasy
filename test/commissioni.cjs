// Prova delle commissioni: ogni richiesta con ogni coppia possibile, chi non può andare, gli scontri che contano e quelli che no, doni e legami una volta sola, richiamo sulla bacheca, schermo vero su tre misure.
// Uso: python3 -m http.server 8123 & node test/commissioni.cjs [cartella per le foto]
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 412, height: 860 } }), err = [], foto = process.argv[2]; p.on('pageerror', e => err.push(e.stack));
  await p.goto('http://localhost:8123/#prova'); await p.waitForFunction('window.ok', null, { timeout: 60000 }); await p.waitForFunction(() => !document.querySelector('#carica'), null, { timeout: 30000 }).catch(() => {});
  const r = await p.evaluate(async () => {
    const { g, S, auto } = window.G, st = await import('/src/state.js'), Q = await import('/src/data/commissioni.js'), { CHARS, ITEMS } = await import('/src/data/chars.js'), { STORY } = await import('/src/data/story.js'), { bacheca } = await import('/src/bacheca.js'), err = [], no = (c, t) => { if (!c) err.push(t); }; auto.on = true; let coppie = 0, parole = 0;
    const TUTTI = [...new Set(Q.COMMISSIONI.flatMap(q => Object.keys(q.chi)))], CAP = ['cap2', 'cap3', 'cap4'], nuova = () => { st.newGame(); for (const k of ['aren', ...TUTTI]) st.addMember(k, 10); S.party = ['aren']; };
    // I testi
    for (const q of Q.COMMISSIONI) {
      const K = Object.keys(q.chi); no(K.length >= 4, q.id + ': pochi adatti'); for (const k of K) no(CHARS[k], q.id + ': ' + k); for (const k in q.ps) no(k === k.split('+').sort().join('+') && k.split('+').every(x => K.includes(x)), `${q.id}: coppia ${k}`); for (const [k] of q.dono) no(ITEMS[k], `${q.id}: dono ${k}`);
      for (const [k, t] of [q.txt, q.fine, ...Object.entries(q.chi), ...Object.values(q.ps)]) { no(!k || STORY.names[k] || CHARS[k], 'firma ' + k); no(t && t.length < 230 && !/—|undefined/.test(t), `${q.id} ${k}: ${t.length} caratteri`); parole += t.split(/\s+/).length; }
    }
    no(TUTTI.length >= 18, 'compagni usati ' + TUTTI.length);
    // Quando compaiono
    nuova(); no(!Q.chieste().length && !Q.nuoviC(), 'richieste prima del capitolo 2'); let prima = 0; for (const c of CAP) { S.flags[c] = 1; no(Q.chieste().length > prima, 'niente di nuovo al ' + c); prima = Q.chieste().length; } no(prima === Q.COMMISSIONI.length, 'ne mancano');
    // Ogni coppia
    for (const q of Q.COMMISSIONI) { const K = Object.keys(q.chi); for (const [i, a] of K.entries()) for (const b of K.slice(i + 1)) {
      nuova(); CAP.forEach(c => S.flags[c] = 1); coppie++; S.party = ['aren', a]; no(!Q.manda(q, a, b), 'parte chi è in squadra'); S.party = ['aren']; no(!Q.manda(q, a, a), 'parte uno solo'); no(Q.manda(q, a, b), `${q.id} ${a} ${b} non partono`); no(!Q.manda(Q.COMMISSIONI.find(x => x !== q), a, b), 'due insieme');
      no(!Q.cammina(['aren', a]) && Q.inGiro().manca === Q.GIRI, 'conta anche se combattono'); for (let n = 1; n <= Q.GIRI; n++) no(Q.cammina(['aren']) === (n === Q.GIRI), 'ritorno sbagliato'); no(!Q.cammina(['aren']) && Q.tornati() && Q.nuoviC() === 1, 'non sono tornati');
      const inv = {}, dai = (k, n) => { inv[k] = (inv[k] || 0) + n; }; Q.accogli(dai); no(q.dono.every(([k, n]) => inv[k] === n) && !Q.accogli(dai).length, 'doni'); no(S.legami.fianco[[a, b].sort().join('+')] === Q.AFFIATA, 'legame'); no(Q.racconto(q).length === 3 + !!q.ps[[a, b].sort().join('+')] && !Q.chieste().includes(q) && !Q.manda(q, a, b), 'racconto o ripetizione');
    } }
    // Nelle altre storie niente; con uno solo adatto non si chiede
    nuova(); CAP.forEach(c => S.flags[c] = 1); S.storia = 'zaira'; no(!Q.chieste().length && !Q.inGiro() && !Q.cammina(['aren']), 'in un\'altra storia'); S.storia = undefined; for (const k of TUTTI) if (k !== 'brando') delete S.roster[k]; no(!Q.chieste().length, 'chiede a uno solo');
    // Scontro vero: battle.js conta
    nuova(); CAP.forEach(c => S.flags[c] = 1); S.party = ['aren', 'nives', 'runa', 'saya']; Q.manda(Q.COMMISSIONI[0], 'brando', 'zaira'); S.flags.comm.via.n = Q.GIRI - 1; for (const k in S.roster) S.roster[k].lv = 30; st.healAll(); g.mode = 'world'; g.world.enter('rocca', 21, 18, 'up', true); const o = g.world.stage.prop('sugheroB'); no(o, 'manca la bacheca'); for (let i = 0; i < 5 && !Q.tornati(); i++) await g.battle('allenaF', { noretry: 1 }); no(Q.tornati(), 'lo scontro vero non conta');
    window.Q = Q; window.nuova = () => { nuova(); CAP.forEach(c => S.flags[c] = 1); S.party = ['aren', 'nives', 'runa']; auto.on = false; }; window.apri = () => { window.chiusa = 0; bacheca().then(() => { window.chiusa = 1; }); }; return { err, coppie, parole };
  }).catch(e => ({ err: [e.stack] })); err.push(...r.err);
  const scatta = async n => { if (foto) await p.screenshot({ path: `${foto}/comm-${n}.png` }); };
  for (const [n, w, h] of [['v', 412, 860], ['o', 860, 390], ['s', 360, 640]]) {
    await p.setViewportSize({ width: w, height: h }); await p.evaluate(() => { window.nuova(); window.apri(); }); const tocca = t => p.locator('#bacheca button', { hasText: t }).first().click({ timeout: 4000 }), misura = async t => { const q = await p.evaluate(() => { const d = document.querySelector('#bacheca'), r = d.getBoundingClientRect(); return { lato: d.scrollWidth - d.clientWidth, giu: d.scrollHeight - d.clientHeight, top: r.top, bot: innerHeight - r.bottom, bassi: [...d.querySelectorAll('button')].filter(b => b.getBoundingClientRect().height < 43).length }; }); if (q.lato > 1 || q.giu > 1 || q.top < 0 || q.bot < 0 || q.bassi) err.push(`${n} ${t}: ${JSON.stringify(q)}`); };
    try {
      await misura('elenco'); await tocca('Commissioni'); await misura('commissioni'); await scatta(n + '1'); await tocca('Il mulo'); await misura('scelta'); if (!await p.locator('#bacheca .pri').isDisabled()) err.push('parte senza nessuno'); if (!await p.locator('#bacheca .chi button', { hasText: 'Runa' }).isDisabled()) err.push('Runa è in squadra ma si sceglie');
      await tocca('Brando'); await tocca('Teo'); await tocca('Kasimir'); if (await p.locator('#bacheca .chi [aria-pressed=true]').count() !== 2) err.push('non sono due'); await scatta(n + '2'); await tocca('Partono'); if (!await p.evaluate(() => window.Q.inGiro())) err.push('non partono'); await misura('in giro'); await scatta(n + '3'); await tocca('Indietro');
      await p.evaluate(() => { for (let i = 0; i < 9; i++) window.Q.cammina(['aren']); }); await tocca('Chiudi'); await p.evaluate(() => window.apri()); await tocca('sono tornati'); await misura('racconto'); await scatta(n + '4'); await tocca('Indietro'); await tocca('Il mulo'); await tocca('Indietro'); await tocca('Indietro'); await tocca('Chiudi'); if (!await p.evaluate(() => window.chiusa)) err.push('non si chiude');
    } catch (e) { err.push(n + ': ' + e.message.split('\n').slice(0, 3).join(' ')); await p.evaluate(() => document.querySelector('#bacheca')?.remove()); }
  }
  console.log(`${r.coppie} coppie, ${r.parole} parole`); await b.close(); console.log(err.length ? 'PROBLEMI\n' + [...new Set(err)].join('\n') : 'Nessun problema'); process.exit(err.length ? 1 : 0);
})();
