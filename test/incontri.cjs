// Prova delle conversazioni fra compagni di capitoli diversi: si aprono solo quando devono, si ascoltano davvero al falò, e nessun compagno resta con meno di tre conversazioni.
// Uso: python3 -m http.server 8123 & node test/incontri.cjs [cartella per le schermate]
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] }), dir = process.argv[2]; let bad = 0; const ko = t => { bad++; console.log('ERRORE', t); };
  const p = await b.newPage({ viewport: { width: 412, height: 860 }, hasTouch: true, isMobile: true }); p.on('pageerror', e => ko(e.stack)); p.on('console', m => m.type() === 'error' && ko(m.text()));
  await p.goto('http://localhost:8123/#prova'); await p.waitForFunction('window.ok', null, { timeout: 60000 });
  const r = await p.evaluate(async () => {
    const { S, g, auto, STORY } = window.G, W = g.world, st = await import('/src/state.js'), { CHATS, chatsNow } = await import('/src/data/chats.js'), { INCONTRI: I6 } = await import('/src/data/chats6.js'), { INCONTRI2 } = await import('/src/data/chats7.js'), INCONTRI = [...I6, ...INCONTRI2], { CHARS } = await import('/src/data/chars.js'), { LOOKS } = await import('/src/data/looks.js');
    const err = [], no = (c, t) => { if (!c) err.push(t); }, detti = []; auto.on = true; auto.muto = 1; auto.err = e => err.push(e.stack); auto.log = (n, t) => detti.push(t);
    const TUTTI = ['nives', 'brando', 'zaira', 'latta', 'runa', 'goran', 'fosco', 'ottavia', 'kasimir', 'ione', 'celeste', 'dragan', 'saya', 'selene', 'amalia', 'milo', 'vera', 'oreste', 'corvo', 'ilaria'];
    const FASI = ['cap2', 'cap3', 'cap4', 'cento', 'cap5', 'ilaria5', 'fine2', 'fine3', 'oreste', 'melaSalva'];
    const nuova = f => { st.newGame(); for (const k of TUTTI) if (!S.roster[k]) st.addMember(k, 20); S.party = ['aren', 'nives', 'brando', 'zaira']; for (const k of FASI.slice(0, f)) S.flags[k] = 1; };
    const id = new Set(); for (const c of CHATS) { no(!id.has(c.id), 'due conversazioni con lo stesso nome: ' + c.id); id.add(c.id); }
    // Una alla volta: chiuse all'inizio, aperte dopo, mai senza uno dei due; ascoltate al falò restano segnate
    nuova(0); for (const c of INCONTRI) no(!chatsNow().includes(c), c.id + ': aperta troppo presto');
    let parole = 0; for (const c of INCONTRI) {
      nuova(FASI.length); no(chatsNow().includes(c), c.id + ': non si apre'); for (const k of c.who) { const q = S.roster[k]; delete S.roster[k]; no(!chatsNow().includes(c), `${c.id}: si apre senza ${k}`); S.roster[k] = q; }
      for (const l of c.txt.split('\n')) { const i = l.indexOf('|'), [w, u = 'n'] = l.slice(0, i).trim().split(/\s+/); no(i >= 0, `${c.id}: riga senza barra: ${l.slice(0, 40)}`); if (w) no((CHARS[w] || LOOKS[w]) && 'nfratsdcg'.includes(u) && u.length === 1, `${c.id}: chi parla? ${w} ${u}`); no(!/—|undefined/.test(l), c.id + ': testo'); }
      for (const d of CHATS) if (d !== c) S.chat[d.id] = 1; detti.length = 0; await W.enter('rocca', 24, 20, 'down', true); W.lock = 0; auto.pick = () => 0; await W.run(C => W.camp(C)); no(S.chat[c.id], c.id + ': al falò non si ascolta'); const righe = c.txt.split('\n').length; no(detti.length >= righe, `${c.id}: dette ${detti.length} righe su ${righe}`); parole += c.txt.split(/\s+/).length;
    }
    // Al falò nessuno sta sopra un altro, contando anche chi è sempre accanto a qualcuno (la gemella di Milo, il lupo di Runa)
    const vera = W.siediti.bind(W); let coppie = 0; for (const c of CHATS.filter(c => !c.storia && (c.who.includes('milo') || c.who.includes('runa')))) for (const [m, x, y] of [['rocca', 24, 20], ['rocca', 14, 20]]) {
      nuova(FASI.length); await W.enter(m, x, y, 'down', true); W.lock = 0; const alzati = vera(c.who), P = W.ents.filter(e => e.pose === 'sit' && !e.hidden).flatMap(e => [[e.id, e.x, e.y], ...(LOOKS[e.look]?.pet ? [[LOOKS[e.look].pet, e.x - 21, e.y + 3]] : [])]); coppie++;
      for (const [i, a] of P.entries()) for (const b of P.slice(i + 1)) no(Math.hypot(a[1] - b[1], a[2] - b[2]) > 19, `${c.id} (${m} ${x}): ${a[0]} e ${b[0]} uno sopra l'altro`); alzati(); }
    const conta = {}; for (const k of TUTTI) conta[k] = CHATS.filter(c => !c.storia && c.who.includes(k)).length; for (const k in conta) no(conta[k] >= 3, `${k}: solo ${conta[k]} conversazioni`);
    return { err, conta, n: INCONTRI.length, parole };
  }).catch(e => ({ err: [e.stack] }));
  r.err.forEach(ko); console.log(`conversazioni ${r.n}, parole ${r.parole}`, JSON.stringify(r.conta));
  console.log(bad ? 'NO' : 'Tutto a posto'); await b.close(); process.exit(bad ? 1 : 0);
})();
