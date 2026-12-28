// Prova di «Venerdì da Brando»: si apre al momento giusto, da due ospiti a nove, con tutti i finali delle altre storie; brindisi diversi, impresa, testi e riferimenti.
// Uso: python3 -m http.server 8123 & node test/venerdi.cjs
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] }), p = await b.newPage({ viewport: { width: 412, height: 860 } });
  let bad = 0; p.on('pageerror', e => { bad++; console.log('ERRORE', e.stack); }); p.on('console', m => { if (m.type() === 'error') { bad++; console.log('ERRORE', m.text()); } });
  await p.goto('http://localhost:8123/#prova'); await p.waitForFunction('window.ok', null, { timeout: 25000 });
  const out = await p.evaluate(async () => {
    const { mira } = await import('/test/mira.js'), { g, S, auto, T } = window.G, W = g.world, st = await import('/src/state.js'), { inizio, finita, riuscita, chiudi, storia } = await import('/src/data/storie.js'), { scrivi } = await import('/src/data/finali.js'), { LOOKS } = await import('/src/data/looks.js'), { TRACKS } = await import('/src/data/music.js'), R = await import('/src/data/story45.js'), { quaderno } = await import('/src/quaderno.js');
    const err = new Set(), res = [], OK = 'nfratsdcg'; auto.on = true; auto.err = e => err.add('scena: ' + e.stack.split('\n').slice(0, 4).join(' ')); let fine = 0, parole = 0, testi = new Set(); auto.end = () => { fine++; };
    auto.log = (n, t) => { if (n === 'SPOSTATO') { err.add('spostato ' + t); return; } testi.add(t); parole += String(t).split(/\s+/).length; if (/undefined|NaN|\[object/.test(n + t)) err.add('testo: ' + t); };
    g.battle = async id => { err.add('scontro ' + id); return 'win'; };
    const add = W.add.bind(W); W.add = n => { if (!n.cre && !n.spr && !LOOKS[n.look]) err.add('comparsa ' + n.look); return add(n); };
    const passa = (x, y, r = 1) => { const q = 12, h = W.hero, V = [[1, 0], [-1, 0], [0, 1], [0, -1]], s = [Math.round(h.x / q), Math.round(h.y / q)], L = [s], vis = new Set([s.join()]); while (L.length) { const [i, j] = L.shift(); if (Math.hypot(i * q / T - x - .5, j * q / T - y - .5) <= r) return true; for (const [a, c] of V) { const k = [i + a, j + c]; if (!vis.has(k.join()) && W.free(k[0] * q, k[1] * q, h)) { vis.add(k.join()); L.push(k); } } } return false; };
    const vai = (n, x, y, r) => { if (!passa(x, y, r)) err.add(`non si arriva a ${n} in ${W.map}`); };
    const parla = async (id, volte = 1) => { const e = W.ents.find(q => (q.id === id || q.look === id) && q.talk); if (!e) { err.add(`manca ${id} in ${W.map}`); return; } vai('persona ' + id, e.x / T - .5, e.y / T - .5, 2); if (!mira(W, e)) err.add(`Azione non prende ${id} in ${W.map}`); for (let i = 0; i < volte; i++) await W.run(e.talk); };
    const usa = async (id, r = 2.8) => { const e = W.stage.prop(id); if (!e?.act) { err.add('niente da toccare: ' + id + ' in ' + W.map); return; } vai(id, e.x / T - .5, e.y / T - .3, r); if (!mira(W, e)) err.add(`Azione non prende ${id} in ${W.map}`); await W.run(e.act.run); };
    const pagina = () => { const m = document.createElement('div'); quaderno(m); if (/undefined|NaN/.test(m.textContent)) err.add('quaderno: ' + m.textContent.slice(0, 200)); return m.textContent; };
    // Quando si apre: «Il conto, per favore» e altre due
    const V = storia('venerdi'), TUTTI = Object.values(R.OSPITI); scrivi({ f: { venti: 1 } }); if (V.aperta()) err.add('aperta senza niente'); chiudi('guado', 0); chiudi('orme', 1); chiudi('zuppa', 2); if (V.aperta()) err.add('aperta senza la locanda'); chiudi('conti', 0); if (!V.aperta()) err.add('non si apre');
    scrivi({ f: { venti: 1 }, conti: 1, guado: 1, orme: 1, fini: { guado: { 0: 1, 2: 1 } } }); if (R.come('guado') !== 2 || R.come('orme') !== 0) err.add('vecchi salvataggi: finale sbagliato'); chiudi('guado', 0); if (R.come('guado') !== 0) err.add('non vale l\'ultimo finale');
    const G = [{ chi: ['guado', 'bugie'], f: 0, frasi: ['sale', 'lungo', 'nella'] }, { chi: ['orme', 'fabbro', 'latta'], f: 1, frasi: ['runa', 'sale', 'goran'] }, { chi: TUTTI, f: 2 }, { chi: TUTTI, f: 0 }, { chi: TUTTI, f: 1, frasi: ['oreste', 'fosco', 'ottavia'] }, { chi: ['debito', 'guado'], f: 1, frasi: ['oreste', 'corvo', 'nella'] }, { chi: ['zuppa', 'latta', 'esame'], f: 2, frasi: ['fosco', 'latta', 'ottavia'] }, { chi: ['scuse', 'orme'], f: 0, frasi: ['saya', 'runa', 'nella'] }];
    for (const [i, q] of G.entries()) {
      scrivi({ f: { venti: 1 } }); chiudi('conti', q.f); for (const k of q.chi) chiudi(k, q.f); if (!V.aperta()) err.add('chiusa ' + i); fine = parole = 0; testi = new Set(); localStorage.setItem('suikofantasy.auto', 'intatto'); auto.pick = () => 0;
      const D = q.frasi || Object.keys(R.OSPITI).slice(i % 2 * 3, i % 2 * 3 + 3); auto.discorso = L => { for (const k of D) if (!L.includes(k)) err.add(`${i}: manca la frase ${k}`); return D; };
      await inizio(g, 'venerdi'); const P = R.presenti(); if (P.length !== q.chi.length) err.add(`${i}: ospiti ${P}`); if (W.map !== 'locVn' || !W.free(W.hero.x, W.hero.y, W.hero)) err.add('arrivo ' + i); pagina();
      const vuote = W.stage.props.filter(p => /^sedia_/.test(p.o.id || '')); if (vuote.length !== TUTTI.length - P.length) err.add(`${i}: sedie vuote ${vuote.length}`); for (const s of vuote) await usa(s.o.id);
      await usa('muro'); await usa('banco'); await usa('stufa'); if (fine) err.add('si serve prima del giro'); await parla('nellaBu', 2);
      for (const k of P) { await parla(k); if (!R.sentito(k)) err.add('non sentito ' + k); if (!W.stage.prop('dono_' + k)) err.add('niente in tavola da ' + k); } if (S.obj !== R.OBIETTIVI45.servi) err.add('obiettivo ' + S.obj);
      for (const k of P) await parla(k, 6); await parla('nellaBu'); const n = P.length * (P.length - 1) / 2; if (Object.keys(S.flags.coppieVn || {}).length !== n) err.add(`${i}: coppie ${Object.keys(S.flags.coppieVn || {}).length} su ${n}`); pagina();
      W.enter('locVn', 10, 12.8, 'up', true); for (const k of P) if (!W.stage.prop('dono_' + k)) err.add('dono perso ' + k); await usa('stufa');
      if (fine !== 1 || !finita('venerdi')) err.add('fine ' + fine); if (riuscita('venerdi') !== (P.length === TUTTI.length)) err.add('impresa ' + i); if (localStorage.getItem('suikofantasy.auto') !== 'intatto') err.add('ha toccato il salvataggio del gioco'); if (!st.peek('venerdi.auto')) err.add('nessun salvataggio della storia');
      res.push(`${i}: ${P.length} ospiti, finale ${q.f}, ${parole} parole, frasi ${S.flags.detteVn}`);
    }
    for (const f of ['story45', 'scene45']) { const t = await (await fetch(`/src/data/${f}.js`)).text(); for (const m of t.matchAll(/(?:^\s*|`|'|\\n)([a-zA-Z]\w*) (\w)\| /gm)) { if (!OK.includes(m[2])) err.add(`${f}: espressione ${m[1]} ${m[2]}`); if (!LOOKS[m[1]]) err.add(`${f}: parla ${m[1]}`); if (m[1] === 'latta' && /[a-zà-ù]{3}/.test(t.slice(m.index + m[0].length).split(/\n|\\n|`|\$|'[,)\]]/)[0])) err.add(`${f}: Latta parla in minuscolo`); } for (const m of t.matchAll(/music\('(\w+)/g)) if (!TRACKS[m[1]]) err.add(`${f}: musica ${m[1]}`); if (/—/.test(t)) err.add(`${f}: lineetta`); }
    return { res, err: [...err] };
  }).catch(e => ({ res: [], err: [e.stack] }));
  console.log(out.res.join('\n')); console.log(out.err.length ? 'PROBLEMI\n' + out.err.join('\n') : 'Nessun problema'); await b.close(); process.exit(bad || out.err.length ? 1 : 0);
})();
