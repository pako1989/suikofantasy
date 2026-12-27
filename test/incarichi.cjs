// Prova degli incarichi facoltativi della storia principale: si accettano, si raggiungono, finiscono nei modi previsti, pagano una volta sola e si chiudono quando la storia va avanti.
// Uso: python3 -m http.server 8123 & node test/incarichi.cjs
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] }), p = await b.newPage({ viewport: { width: 412, height: 860 } });
  let bad = 0; p.on('pageerror', e => { bad++; console.log('ERRORE', e.stack); }); p.on('console', m => { if (m.type() === 'error') { bad++; console.log('ERRORE', m.text()); } });
  await p.goto('http://localhost:8123/#prova'); await p.waitForFunction('window.ok', null, { timeout: 60000 });
  const out = await p.evaluate(async () => {
    const { mira } = await import('/test/mira.js'), { g, S, auto, T } = window.G, W = g.world, st = await import('/src/state.js'), { INCARICHI, elenco, testo } = await import('/src/data/incarichi.js'), { diario } = await import('/src/diario.js'), { ANIME } = await import('/src/data/ritratti.js');
    const err = new Set(), res = [], dette = new Set(); let parole = 0, sceglie = () => 0, vince = 'win'; auto.on = true; auto.err = e => err.add('scena: ' + e.stack.split('\n').slice(0, 3).join(' '));
    auto.pick = (q, l) => { const r = sceglie(q, l); return typeof r === 'number' ? r : 0; };
    auto.log = (n, t) => { if (n === 'SPOSTATO') { err.add('spostato ' + t); return; } if (!dette.has(t)) { dette.add(t); parole += t.split(/\s+/).length; } if (/undefined|NaN|\[object|—/.test(n + t)) err.add('testo: ' + t); };
    const vera = g.battle; g.battle = async () => vince;
    const nuova = (...f) => { st.newGame(); S.gold = 100; for (const k of ['aren', 'nives', 'brando']) st.addMember(k, 6); for (const k of ['missione', 'partenza', 'boscoVisto', 'brando', 'villaggioVisto', 'furto', ...f]) S.flags[k] = true; g.mode = 'world'; W.lock = 0; };
    const vai = (m, x, y) => { W.lock = 0; W.enter(m, x, y, 'down', true); W.lock = 0; W.hero.x = x * T + 12; W.hero.y = y * T + 19; const l = auto.log; auto.log = null; W.unstick(); auto.log = l; };
    const chi = id => W.ents.find(e => !e.fol && (e.id === id || e.look === id)), usa = async (e, n) => { if (!e) { err.add('manca ' + n); return; } if (!mira(W, e)) err.add(`Azione non prende ${n} in ${W.map}`); await W.run(e.talk || e.act.run); };
    const cosa = k => W.stage.props.find(q => q.k === k && q.segno), stato = id => S.flags['i_' + id] || 0, attesa = (id, n) => { if (stato(id) !== n) err.add(`${id}: stato ${stato(id)}, atteso ${n}`); };
    const pagina = () => { const d = document.createElement('div'); document.body.append(d); diario(d, g); const t = d.textContent; d.remove(); return t; };
    const CASA = ['casaUgo', 7, 8.5], ROCCA = ['rocca', 21, 21], PIAZZA = ['altariva', 26.5, 24.5];
    // 1. Il gatto: rifiutato, poi accettato, poi preso solo nel modo giusto
    nuova(); vai(...CASA); if (!elenco().nuovi.some(q => q.id === 'gatto') || !/qualcuno cerchi una mano/.test(pagina())) err.add('il Diario non accenna al gatto');
    if (!chi('zita').segno) err.add('manca il segno su Zita'); sceglie = () => 1; await usa(chi('zita'), 'Zita'); attesa('gatto', 0); sceglie = () => 0; await usa(chi('zita'), 'Zita'); attesa('gatto', 1); if (chi('zita').segno) err.add('segno rimasto su Zita'); await usa(chi('zita'), 'Zita'); attesa('gatto', 1);
    vai('ponteluce', 18.4, 18.6); for (let i = 0; i < 2; i++) { await usa(chi('priore'), 'Priore ' + i); if (S.flags.gattoN !== i + 1) err.add('gatto fermo a ' + S.flags.gattoN); if (!chi('priore')) err.add('gatto sparito'); }
    for (const r of [0, 2]) { sceglie = () => r; await usa(chi('priore'), 'Priore nel fieno'); if (S.flags.gattoN !== 2) err.add('gatto preso nel modo sbagliato'); } sceglie = () => 1; await usa(chi('priore'), 'Priore nel fieno'); if (S.flags.gattoN !== 3 || chi('priore')) err.add('gatto non preso');
    vai(...CASA); let oro = S.gold; await usa(chi('zita'), 'Zita'); attesa('gatto', 2); if (S.gold !== oro + 12) err.add('premio del gatto'); await usa(chi('priore'), 'Priore a casa'); oro = S.gold; for (let i = 0; i < 4; i++) await usa(chi('zita'), 'Zita'); if (S.gold !== oro) err.add('gatto pagato due volte'); if (!/Concluso[^]*Priore/.test(pagina())) err.add('il Diario non segna il gatto concluso'); res.push('Il gatto Priore: concluso');
    // La finestra si chiude: la sera l'incarico resta in sospeso e il gatto non c'è
    nuova(); sceglie = () => 0; vai(...CASA); await usa(chi('zita'), 'Zita'); S.flags.teo = S.flags.sera = true; vai('ponteluce', 18.4, 18.6); if (chi('priore')) err.add('gatto anche di sera'); if (!elenco().persi.length || !/In sospeso/.test(pagina())) err.add('il gatto non risulta in sospeso');
    // Otto pesi: niente bilancia senza pesi, chi smette non trova, Ada torna a vendere, due modi di chiudere, la paga dipende dalle pesate
    if (!ANIME.egisto) err.add('ritratto di Egisto'); const venduto = [], bott = g.world.C.shop; g.world.C.shop = async k => { venduto.push(k); };
    for (const v of [0, 1]) {
      const P = ['ponteluce', 9.4, 19.4]; nuova(); auto.pesa = () => null; vai(...P); sceglie = () => 1; await usa(chi('egisto'), 'Egisto'); attesa('pesi', 0); sceglie = () => 0; await usa(chi('egisto'), 'Egisto'); attesa('pesi', 1); await usa(chi('egisto'), 'Egisto'); if (chi('egisto').segno || W.stage.prop('pesaP')) err.add('pesi: segno o bilancia troppo presto');
      if (!chi('mercante').segno || chi('mercante').verb) err.add('Ada senza segno, o vende e basta'); await usa(chi('mercante'), 'Ada'); if (!S.flags.e_pesi || venduto.length !== v) err.add('pesi di Ada'); if (chi('mercante').verb !== 'Compra') err.add('Ada non vende più'); await usa(chi('mercante'), 'Ada vende'); if (venduto.length !== v + 1) err.add('bottega di Ada');
      const bil = () => W.stage.prop('pesaP'); await usa(bil(), 'bilancia'); if (S.flags.e_falso) err.add('peso trovato smettendo'); auto.pesa = () => v ? 5 : 3; await usa(bil(), 'bilancia'); if (!S.flags.e_falso || bil().act) err.add('bilancia'); await usa(chi('egisto'), 'Egisto'); attesa('pesi', 1);
      if (!chi('donna').segno) err.add('manca il segno su Sara'); await usa(chi('donna'), 'Sara'); if (!S.flags.e_sara || chi('donna').segno) err.add('Sara'); vai(...P); sceglie = () => 2; await usa(chi('egisto'), 'Egisto'); attesa('pesi', 1); sceglie = () => v; oro = S.gold; await usa(chi('egisto'), 'Egisto'); attesa('pesi', 2);
      if (S.gold !== oro + (v ? 20 : 40) || S.items.contrappesoE !== 1 || !!S.flags.e_detto !== !v) err.add('esito dei pesi'); for (let i = 0; i < 3; i++) { await usa(chi('egisto'), 'Egisto'); await usa(chi('donna'), 'Sara dopo'); } if (S.items.contrappesoE !== 1) err.add('due contrappesi'); if (/undefined|—/.test(testo(INCARICHI.find(q => q.id === 'pesi')))) err.add('Diario dei pesi');
      S.flags.teo = S.flags.sera = true; vai(...P); if (chi('egisto')) err.add('Egisto anche di sera'); res.push(`Otto pesi, uno no: concluso (${v ? 'tutti giusti' : 'il vero'})`);
    } g.world.C.shop = bott; delete auto.pesa;
    // 2. La lana: tutti e due i modi per ogni matassa, e lo scontro perso o lasciato non la regala
    for (const v of [0, 1]) {
      nuova('sera', 'fuoco', 'fine', 'cap2', 'consiglio1'); st.give('pozione', 2); vai(...ROCCA); sceglie = () => 0; await usa(chi('zita'), 'Zita alla Rocca'); attesa('lana', 1); sceglie = () => v;
      vai('brina', 24, 36); if (!v) { vince = 'flee'; await usa(cosa('cassa'), 'cassa'); if (S.flags.l_brina) err.add('lana presa scappando'); vince = 'win'; } const u = S.items.pozione; await usa(cosa('cassa'), 'cassa'); if (!S.flags.l_brina || cosa('cassa')) err.add('lana della Selva'); if (v && S.items.pozione !== u - 1) err.add('unguento non usato');
      vai('varco', 20, 20.4); await usa(cosa('lapide'), 'lapide'); if (!S.flags.l_varco) err.add('lana del Varco');
      vai('portoventa', 26, 24); oro = S.gold; await usa(chi('lanaia'), 'lanaiola'); if (S.gold !== oro - 20 * v) err.add('prezzo della lana'); if (chi('lanaia')) err.add('lanaiola rimasta');
      vai(...ROCCA); await usa(chi('zita'), 'Zita alla Rocca'); attesa('lana', 2); if (S.items.sciarpaZ !== 1) err.add('sciarpa'); await usa(chi('zita'), 'Zita alla Rocca'); if (S.items.sciarpaZ !== 1) err.add('due sciarpe'); res.push(`Un giro in più: concluso (${v ? 'con garbo' : 'con decisione'})`);
    }
    // Lo scontro vero: si vince, la lana arriva e lo schermo non resta nero
    nuova('sera', 'fuoco', 'fine', 'cap2', 'consiglio1'); S.flags.i_lana = 1; for (const k in S.roster) S.roster[k].lv = Math.max(S.roster[k].lv, 6); vai('brina', 24, 36); g.battle = vera; sceglie = () => 0; await usa(cosa('cassa'), 'cassa'); if (!S.flags.l_brina) err.add('scontro vero senza lana'); if (g.r.post.fade[3] > .01) err.add('schermo nero dopo lo scontro'); if (g.mode !== 'world') err.add('modo ' + g.mode); g.battle = async () => vince; res.push('Scontro vero alla Selva: vinto, schermo a posto');
    S.flags.cap3 = true; S.flags.i_lana = 1; if (elenco().persi.length !== 1) err.add('lana non in sospeso al capitolo 3');
    // 3. I fiori: le accuse sbagliate non chiudono, i due esiti sì
    for (const v of [0, 1]) {
      nuova('sera', 'fuoco', 'fine', 'cap2', 'consiglio1', 'cap3', 'volo', 'trono', 'amalia'); vai(...PIAZZA); sceglie = () => 0; await usa(chi('tilde'), 'Tilde'); attesa('fiori', 1); await usa(chi('tilde'), 'Tilde'); attesa('fiori', 1);
      for (const k of ['dama', 'gondoliere', 'mercenario', 'strilloA']) { if (!chi(k)?.segno) err.add('manca il segno su ' + k); await usa(chi(k), k); if (chi(k)?.segno) err.add('segno rimasto su ' + k); await usa(chi(k), k); }
      for (const r of [0, 1, 3, 4]) { sceglie = () => r; await usa(chi('tilde'), 'Tilde'); attesa('fiori', 1); } sceglie = q => /Chi lascia/.test(q) ? 2 : v; await usa(chi('tilde'), 'Tilde'); attesa('fiori', 2); if (S.items.spillaT !== 1 || !!S.flags.f_detto !== !v) err.add('esito dei fiori'); oro = S.gold; await usa(chi('tilde'), 'Tilde'); if (S.gold !== oro) err.add('fiori pagati due volte'); res.push('Fiori senza biglietto: concluso (' + (v ? 'segreto' : 'firmato') + ')');
    }
    if (!ANIME.tilde) err.add('ritratto di Tilde');
    // Il fischio di Momolo: chi smette non impara, il merlo arriva solo dopo il racconto, due modi di finire; durante la fuga nessuno è in giro
    if (!ANIME.bettina) err.add('ritratto di Bettina');
    for (const v of [0, 1]) {
      const CANALE = ['portoventa', 12.6, 26]; let esito = 0, sentite = 0; auto.melodia = f => { if (f.length < 4 || f.some(n => !(n >= 0 && n < 5))) err.add('frase sbagliata'); sentite++; return esito; };
      nuova('sera', 'fuoco', 'fine', 'cap2', 'consiglio1', 'portoVisto'); vai(...CANALE); sceglie = () => 1; await usa(chi('bettina'), 'Bettina'); attesa('fischio', 0); sceglie = () => 0; await usa(chi('bettina'), 'Bettina'); attesa('fischio', 1); await usa(chi('bettina'), 'Bettina'); if (chi('merloB') || chi('bettina').segno) err.add('merlo o segno troppo presto');
      S.flags.foscoVisto = true; vai(...CANALE); if (chi('gondoliere').segno) err.add('Nane: la trama viene prima'); S.flags.vino = true; vai(...CANALE);
      for (const [k, f] of [['gondoliere', 'b_pasta'], ['strillo', 'b_luce']]) { if (!chi(k).segno) err.add('manca il segno su ' + k); esito = null; await usa(chi(k), k); if (S.flags[f]) err.add('frase imparata smettendo: ' + k); esito = 0; await usa(chi(k), k); if (!S.flags[f] || chi(k).segno) err.add('frase di ' + k); await usa(chi(k), k); if (/undefined|—/.test(testo(INCARICHI.find(q => q.id === 'fischio')))) err.add('Diario del fischio'); }
      if (chi('merloB')) err.add('merlo prima del racconto'); if (!chi('bettina').segno) err.add('segno per il racconto'); await usa(chi('bettina'), 'Bettina racconta'); attesa('fischio', 1); await usa(chi('bettina'), 'Bettina'); esito = null; await usa(chi('merloB'), 'merlo'); if (S.flags.b_merlo) err.add('merlo imparato smettendo'); esito = 0; await usa(chi('merloB'), 'merlo'); if (!S.flags.b_merlo || chi('merloB')) err.add('merlo');
      S.flags.fosco = true; vai(...CANALE); if (chi('bettina')) err.add('Bettina durante la fuga'); S.flags.evasione = true; vai(...CANALE);
      sceglie = () => v; esito = null; await usa(chi('bettina'), 'Bettina'); attesa('fischio', 1); esito = v; oro = S.gold; await usa(chi('bettina'), 'Bettina'); attesa('fischio', 2); if (S.gold !== oro + (v ? 90 : 130) || S.items.fischiettoM !== 1 || !!S.flags.b_tutti !== !v) err.add('esito del fischio'); await usa(chi('bettina'), 'Bettina'); await usa(chi('merloB'), 'merlo a casa'); await usa(chi('strillo'), 'strillone'); if (S.items.fischiettoM !== 1) err.add('due fischietti'); if (sentite < 10) err.add('ascolti ' + sentite);
      S.flags.cap4 = true; vai(...CANALE); if (chi('bettina')) err.add('Bettina fuori tempo'); delete auto.melodia; res.push(`Il fischio di Momolo: concluso (${v ? 'segreto' : 'piazza'})`);
    }
    // 4. Le tre assenti: i modi sbagliati non bastano, scappare non regala la Badessa, e dopo le pecore pascolano al Bivio
    const C3 = ['sera', 'fuoco', 'fine', 'cap2', 'consiglio1', 'ritorno', 'evasione', 'fine2', 'cap3', 'dragan', 'volo', 'saya', 'trono', 'amalia', 'jun', 'fine3', 'cap4', 'vera', 'oreste'], BIVIO = ['bivio', 30, 16.4];
    if (!ANIME.remigioB) err.add('ritratto di Remigio');
    nuova(...C3); vai(...BIVIO); if (!chi('pastora').segno || chi('pMar')) err.add('gregge prima di accettare'); sceglie = () => 1; await usa(chi('pastora'), 'pastora'); attesa('gregge', 0); sceglie = () => 0; await usa(chi('pastora'), 'pastora'); attesa('gregge', 1); await usa(chi('pastora'), 'pastora');
    for (const [k, f] of [['pMar', 'g_mar'], ['pCon', 'g_con']]) { for (const r of [0, 2]) { sceglie = () => r; await usa(chi(k), k); if (S.flags[f]) err.add(k + ' presa nel modo sbagliato'); } sceglie = () => 1; await usa(chi(k), k); if (!S.flags[f]) err.add(k + ' non presa'); if (!chi(k) || chi(k).segno) err.add(k + ' non è al pascolo'); await usa(chi(k), k + ' al pascolo'); }
    vai('vetraia', 6, 15); sceglie = () => 1; await usa(chi('pBad'), 'Badessa'); sceglie = () => 0; vince = 'flee'; await usa(chi('pBad'), 'Badessa'); if (S.flags.g_bad) err.add('Badessa presa scappando'); vince = 'win'; await usa(chi('pBad'), 'Badessa'); if (!S.flags.g_bad || chi('pBad')) err.add('Badessa non presa');
    vai(...BIVIO); if (!chi('pastora').segno) err.add('segno finale sulla pastora'); await usa(chi('pastora'), 'pastora'); attesa('gregge', 2); await usa(chi('pBad'), 'Badessa al pascolo'); await usa(chi('pastora'), 'pastora'); if (S.items.campanaB !== 1) err.add('campanella'); res.push('Le tre assenti: concluso');
    // 5. La pratica: la pietra non si legge prima di avere sentito i due vicini, una sola risposta va bene, due modi di salutare il notaio
    for (const v of [0, 1]) {
      nuova(...C3, 'voci', 'cento', 'lumi'); S.flags.luci = v ? 'usa' : 'spegni'; vai(...ROCCA); sceglie = () => 0; await usa(chi('bimbo'), 'Pico'); attesa('atto', 1); await usa(chi('bimbo'), 'Pico'); vai(...BIVIO); const pietra = () => W.stage.prop('cippo');
      if (pietra().segno) err.add('pietra segnata troppo presto'); await usa(pietra(), 'pietra'); if (chi('carrettiere').verb) err.add('il carrettiere vende e basta'); await usa(chi('carrettiere'), 'carrettiere'); if (chi('carrettiere').verb !== 'Compra') err.add('il carrettiere non vende più'); await usa(chi('remigioB'), 'Remigio'); if (!pietra().segno) err.add('pietra senza segno');
      for (const r of [0, 1, 3]) { sceglie = () => r; await usa(pietra(), 'pietra'); if (S.flags.a_firma) err.add('firma sbagliata ' + r); } sceglie = () => 2; await usa(pietra(), 'pietra'); if (!S.flags.a_firma || pietra().segno) err.add('atto non firmato'); await usa(pietra(), 'pietra'); await usa(chi('remigioB'), 'Remigio'); await usa(chi('carrettiere'), 'carrettiere');
      vai(...ROCCA); sceglie = () => v; await usa(chi('bimbo'), 'Pico'); attesa('atto', 2); if (S.items.pennaN !== 1 || !!S.flags.a_resta !== !!v) err.add('esito della pratica'); await usa(chi('bimbo'), 'Pico'); vai(...BIVIO); await usa(pietra(), 'pietra'); await usa(chi('remigioB'), 'Remigio'); res.push(`Una pratica in sospeso: concluso (${v ? 'resta' : 'riposa'})`);
    }
    // 6. Il piatto: tre tracce, due modi di finire. Nel capitolo 5 chi è sparito non può essere ancora alla Rocca
    for (const v of [0, 1]) {
      nuova(...C3, 'voci', 'cento', 'lumi', 'fronte', 'fine4', 'cap5'); if (v) S.flags.salvata = 'celeste'; vai(...ROCCA); if (chi('minatore')) err.add('chi è sparito è ancora alla Rocca'); sceglie = () => 0; await usa(W.stage.prop('picconi'), 'picconi'); if (S.flags.t_picco) err.add('traccia senza incarico'); await usa(chi('donna'), 'Sara'); attesa('piatto', 1); await usa(chi('donna'), 'Sara');
      for (const [k, f] of [['sergente', 't_holt'], ['oste', 't_boc']]) { if (!chi(k)?.segno) err.add('manca il segno su ' + k); await usa(chi(k), k); if (!S.flags[f] || chi(k).segno) err.add('traccia di ' + k); await usa(chi(k), k); } await usa(chi('donna'), 'Sara'); attesa('piatto', 1); if (!W.stage.prop('picconi').segno) err.add('picconi senza segno'); await usa(W.stage.prop('picconi'), 'picconi'); if (!S.flags.t_picco || W.stage.prop('picconi').segno) err.add('traccia dei picconi');
      sceglie = () => v; await usa(chi('donna'), 'Sara'); attesa('piatto', 2); if (S.items.cucchiaioD !== 1 || !!S.flags.t_riga !== !!v) err.add('esito del piatto'); await usa(chi('donna'), 'Sara'); if (S.items.cucchiaioD !== 1) err.add('due cucchiai'); res.push(`Un piatto di troppo: concluso (${v ? 'riga' : 'piatto'})`);
    }
    // Quando la storia va avanti i favori lasciati a metà restano in sospeso, e le parole di Sara vanno bene comunque
    nuova(...C3, 'voci', 'cento', 'lumi', 'fronte'); S.flags.i_gregge = S.flags.i_atto = 1; if (elenco().persi.length !== 2) err.add('incarichi del capitolo 4 non in sospeso'); vai(...BIVIO); if (chi('pMar') || chi('pastora').segno) err.add('gregge fuori tempo'); await usa(chi('pastora'), 'pastora');
    nuova(...C3, 'fine4', 'cap5', 'soglia1'); vai(...ROCCA); await usa(chi('donna'), 'Sara'); attesa('piatto', 0);
    // Una storia a parte non vede gli incarichi; una partita appena cominciata neppure
    st.newGame(); if (elenco().nuovi.length || /Incarichi/.test(pagina())) err.add('incarichi a inizio partita'); for (const q of INCARICHI) for (const s of [0, 1, 2]) { S.flags['i_' + q.id] = s; if (/undefined|NaN|—/.test(testo(q))) err.add('Diario ' + q.id); }
    return { res, err: [...err], parole };
  }).catch(e => ({ res: [], err: [e.stack] }));
  console.log(out.res.join('\n')); console.log(`Parole diverse lette: ${out.parole}`); console.log(out.err.length ? 'PROBLEMI\n' + out.err.join('\n') : 'Nessun problema'); await b.close(); process.exit(bad || out.err.length ? 1 : 0);
})();
