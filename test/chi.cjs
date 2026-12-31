// «Chi è chi» nelle storie a parte: ogni persona che parla ha la sua riga (o è segnata come comparsa), nessuno compare prima di aver parlato, e nessuna riga nomina chi non si è ancora incontrato.
// Uso: python3 -m http.server 8123 & node test/chi.cjs [cartella per le schermate]
const { chromium } = require('playwright'), fs = require('fs'), path = require('path'), foto = process.argv[2];
(async () => {
  let bad = 0; const ko = t => { bad++; console.log('ERRORE', t); };
  // Chi parla in ogni storia, letto dai file: «id umore| testo» e C.say('id', ...)
  const D = path.join(__dirname, '../src/data'), file = fs.readdirSync(D), parla = {};
  for (const f of file.filter(f => /^story\d+\.js$/.test(f))) {
    const n = +f.match(/\d+/)[0]; if (n < 6) continue; const t = [f, `scene${n}.js`].filter(q => file.includes(q)).map(q => fs.readFileSync(D + '/' + q, 'utf8')).join('\n'), id = t.match(/chiudi\('(\w+)'/)?.[1]; if (!id) { ko(`${f}: non trovo di quale storia è`); continue; }
    const L = parla[id] ||= new Set(); for (const m of t.matchAll(/(?:^|[\n`'"])[ \t]*([a-zA-Z]\w*) [nfratsdcg]\|/g)) L.add(m[1]); for (const m of t.matchAll(/\bsay\('(\w+)'/g)) L.add(m[1]);
  }
  const b = await chromium.launch(), p = await b.newPage({ viewport: { width: 412, height: 860 } }); p.on('pageerror', e => ko(e.stack)); await p.goto('http://localhost:8123/#prova'); await p.waitForFunction('window.ok', null, { timeout: 60000 });
  const r = await p.evaluate(async parla => {
    const { S, g } = window.G, st = await import('/src/state.js'), { CHI, COMUNI } = await import('/src/data/chi.js'), { STORIE } = await import('/src/data/storie.js'), { STORY } = await import('/src/data/story.js'), { CHARS } = await import('/src/data/chars.js'), { LOOKS } = await import('/src/data/looks.js'), C = await import('/src/chi.js'), err = []; let righe = 0;
    const nomi = id => STORY.names[id] || CHARS[id]?.name || '', parole = id => (nomi(id).match(/[A-ZÈÒ][\p{L}]{2,}/gu) || []).filter(q => !/^(Il|La|Lo|L|Un|Una|Uno|Nonna|Donna|Don|Maestro|Capitan[oa]?|Signor[ae]?|Conte|Dottor|Soldato|Vecchio|Bambino|Ragazza|Fra|Professor|Professoressa|Commissario|Colonnello|Colonnella|Maresciallo|Avvocato|Giudice|Notaia|Ispettore|Cavalier|Tribuno|Sindaca|Maggiore|Gonfaloniera|Dama|Guardia|Compagnia|Silenzio|Linea|Numero|Sergente|Primo|Secondo|Fratello|Dottoressa|Bandito|Monte)$/.test(q));
    for (const s of STORIE) if (!CHI[s.id]) err.push(`${s.id}: manca in data/chi.js`); for (const id in CHI) if (!STORIE.some(s => s.id === id)) err.push(`${id}: in data/chi.js, ma la storia non c'è`);
    for (const id in CHI) {
      const V = CHI[id], tutti = [...new Set([...(parla[id] || []), ...Object.keys(V)])].filter(k => LOOKS[k] || STORY.names[k]); st.newGame(); S.storia = id; S.party = []; S.chi = {};
      if (!parla[id]?.length) err.push(`${id}: nessuno parla?`); if (C.incontrati().length) err.push(`${id}: elenco pieno prima di cominciare`);
      for (const k of Object.keys(V)) if (!LOOKS[k] && k !== 'voce') err.push(`${id}: ${k} non esiste`);
      for (const k of tutti) if (C.voce(k) === undefined) err.push(`${id}: ${k} (${nomi(k)}) parla ma non ha la sua riga`);
      const uno = (k, altri, dove) => { const v = C.incontrati().find(q => q.look === k); if (!v) return; if (!v.nome || !v.ruolo || !v.righe.length || /undefined|NaN|\\/.test(JSON.stringify(v).replace(/\\"/g, ''))) err.push(`${id}: scheda di ${k} incompleta: ${JSON.stringify(v)}`); const t = v.righe.join(' '); righe += v.righe.length; if (Math.max(...v.righe.map(q => q.length)) > 190) err.push(`${id}: ${k} troppo lungo`);
        for (const a of tutti) if (!altri.includes(a) && nomi(a) !== nomi(k)) for (const n of parole(a)) if (!altri.some(q => nomi(q).includes(n)) && new RegExp(`(^|[^\\p{L}])${n}([^\\p{L}]|$)`, 'u').test(t) && !(V[k] === undefined || V[k]?.[1] === 0)) err.push(`${id}: ${k} nomina ${n} ${dove}: «${t}»`); };
      for (const k of tutti) { if (C.voce(k) === null) { S.chi = {}; C.incontra(k); if (C.incontrati().length) err.push(`${id}: ${k} è una comparsa ma si vede`); continue; }
        S.chi = {}; C.incontra(k); if (C.incontrati().length !== 1) err.push(`${id}: ${k} da solo dà ${C.incontrati().length} schede`); uno(k, [k], 'prima di incontrarlo');
        for (const [q] of (Array.isArray(V[k]) ? V[k] : []).slice(1).filter(Array.isArray)) { if (typeof q !== 'string') continue; S.chi = {}; C.incontra(k, q.startsWith('n:') ? 'Altro' : undefined); const solo = C.incontrati()[0].righe.length; if (q.startsWith('n:')) { S.chi = {}; C.incontra(k, q.slice(2)); } else { if (!tutti.includes(q)) err.push(`${id}: ${k} ha un legame con ${q}, che nella storia non c'è`); S.chi = {}; C.incontra(k); C.incontra(q); uno(k, [k, q], 'con ' + q); } if (C.incontrati().find(v => v.look === k)?.righe.length <= solo) err.push(`${id}: il legame di ${k} con ${q} non compare`); }
      }
    }
    // Il nome è quello mostrato: chi si presenta con un altro nome resta così finché non si sa il vero. Fuori dalle storie a parte non si scrive niente
    S.storia = 'nord'; S.chi = {}; C.incontra('isabo', 'La contessa'); if (C.incontrati()[0].nome !== 'La contessa') err.push('il nome vero si vede prima'); C.incontra('isabo', 'Agata'); if (C.incontrati().length !== 1 || C.incontrati()[0].righe.length !== 2) err.push('il nome nuovo non aggiorna la scheda');
    for (const s of ['', 'occhi', 'giro']) { S.storia = s; S.chi = {}; C.incontra('ada'); if (Object.keys(S.chi).length) err.push(`si scrive anche in «${s}»`); }
    // Una partita salvata prima di questa pagina: c'è almeno il gruppo. Una partita nuova riparte vuota
    S.storia = 'carovana'; S.party = ['ambraCv', 'teseoCv']; delete S.chi; if (C.incontrati().length !== 2) err.push('partita vecchia: manca il gruppo'); C.incontra('liaCv'); if (C.incontrati().length !== 3) err.push('partita vecchia: non si riempie'); st.newGame(); if (Object.keys(S.chi).length) err.push('una partita nuova si porta dietro le persone di prima');
    return { err, righe };
  }, Object.fromEntries(Object.entries(parla).map(([k, L]) => [k, [...L]])));
  r.err.forEach(ko); console.log(`${Object.keys(parla).length} storie, ${r.righe} righe controllate`);
  // La pagina vera: dal Quaderno e da Rileggi, dopo battute dette davvero
  await p.waitForFunction(() => !document.getElementById('carica'), null, { timeout: 60000 });
  for (const [n, w, h] of [['v', 412, 860], ['o', 860, 390]]) {
    await p.setViewportSize({ width: w, height: h });
    await p.evaluate(async () => { const { g, S, ui, auto } = window.G, st = await import('/src/state.js'); st.newGame(); ui.vicini.length = 0; S.storia = 'carovana'; S.eroe = 'ambraCv'; for (const k of ['ambraCv', 'teseoCv']) st.addMember(k, 10); S.party = ['ambraCv', 'teseoCv']; S.obj = 'Partire'; g.mode = 'world'; g.world.enter('rocca', 21, 19, 'down', true); auto.on = true; for (const k of ['ambraCv', 'osteCv', 'nonnaCv', 'liaCv']) await g.world.C.say(k, 'Prova.'); auto.on = false; (await import('/src/menu.js')).openMenu(g); [...document.querySelectorAll('#menu nav button')].find(q => /Quaderno/.test(q.textContent)).click(); });
    const conta = s => p.evaluate(s => [...document.querySelectorAll(s)].filter(q => q.getBoundingClientRect().width > 100).length, s);
    if (await conta('#menu .persone .chi')) ko('il Quaderno si apre già sulle persone'); await p.click('#menu main .schede button:nth-child(2)'); await p.waitForFunction(() => [...document.querySelectorAll('#menu .persone img')].slice(0, 2).every(i => i.naturalWidth > 0), null, { timeout: 15000 }).catch(() => ko('ritratti che non arrivano'));
    if (await conta('#menu .persone .chi') !== 5) ko(`${n}: nel Quaderno ${await conta('#menu .persone .chi')} persone invece di 5`); if (foto) await p.screenshot({ path: `${foto}/chi_${n}1.png` });
    await p.click('#menu main .schede button:nth-child(1)'); if (await conta('#menu .persone .chi') || !/Obiettivo/.test(await p.textContent('#menu main'))) ko('non si torna agli appunti');
    await p.evaluate(async () => { (await import('/src/menu.js')).chiudiMenu(); window.G.ui.rileggi(); }); await p.click('#rileggi .schede button:nth-child(2)'); if (await conta('#rileggi .chi') !== 5) ko(`${n}: in Rileggi non ci sono le 5 persone`); if (!/Lia/.test(await p.textContent('#rileggi .chi h3'))) ko('in Rileggi non viene prima chi ha appena parlato'); if (foto) await p.screenshot({ path: `${foto}/chi_${n}2.png` }); await p.click('#rileggi header > .btn');
  }
  console.log(bad ? bad + ' errori' : 'Tutto a posto'); await b.close(); process.exit(bad ? 1 : 0);
})().catch(e => { console.log('ERRORE', e); process.exit(1); });
