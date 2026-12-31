// Prova di «Bandiera gialla»: gioca dall'inizio alla fine con finali e cure diverse, e controlla le regole della corsia.
// Uso: python3 -m http.server 8123 & node test/bandiera.cjs [vere] [giro 0-3]
const { chromium } = require('playwright'), solo = /^\d$/.test(process.argv.at(-1)) ? [+process.argv.at(-1)] : [0, 1, 2, 3], vere = process.argv.includes('vere');
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] }), p = await b.newPage({ viewport: { width: 412, height: 860 } }), err = [];
  p.on('pageerror', e => { err.push(e.stack); console.log('PAGINA', e.stack); }); p.on('console', m => { if (m.type() === 'error' && !/404/.test(m.text())) { err.push(m.text()); console.log('ERRORE', m.text()); } });
  await p.goto('http://localhost:8123/#prova'); await p.waitForFunction('window.ok', null, { timeout: 60000 });
  const esito = await p.evaluate(async ([solo, vere]) => {
    const { inizio, finita, finiVisti } = await import('/src/data/storie.js'), R = await import('/src/data/story69.js'), { mira } = await import('/test/mira.js'), Q = await import('/src/corsia.js'), { Core } = await import('/src/battle-core.js');
    const { g, S, auto } = window.G, W = g.world, err = new Set(), log = []; localStorage.clear(); auto.on = true; let fine = 0, parole = 0, terza = 0, scontri = []; const vera = g.battle.bind(g), vuole = (x, t) => { if (!x) err.add(t); };
    // Ogni sistemazione possibile in tre notti: si può sempre andare a dormire, e con le cure giuste non muore nessuno
    { const id = Object.keys(R.PRIMA), S3 = ['dose', 'letto', 'piedi']; let stati = [JSON.stringify(R.PRIMA)], salvi = 0;
      for (let n = 0; n < 3; n++) { const poi = new Set(); for (const s of stati) { const v = JSON.parse(s), q = { ...R.schemaQr(n), gente: id.filter(k => v[k] < 4).map(k => ({ id: k, n: k, v: v[k], forte: R.PASSEGGERI.includes(k) ? 0 : 1 })) }; vuole(!Q.manca(q, Q.daSola(q)), `notte ${n}: daSola non va: ${Q.manca(q, Q.daSola(q))} ${s}`); let quante = 0; for (let c = 0; c < 3 ** q.gente.length; c++) { const L = {}; let r = c; for (const p of q.gente) { L[p.id] = S3[r % 3]; r = Math.floor(r / 3); } if (Q.manca(q, L)) continue; quante++; poi.add(JSON.stringify({ ...v, ...Q.notte(q, L) })); } vuole(quante, `notte ${n}: nessuna sistemazione da ${s}`); } stati = [...poi]; }
      salvi = stati.filter(s => Object.values(JSON.parse(s)).every(v => v < 4)).length; vuole(salvi && salvi < stati.length, 'le notti non contano niente'); vuole(stati.every(s => id.every(k => R.PASSEGGERI.includes(k) || JSON.parse(s)[k] < 4)), 'è morto chi combatte'); log.push(`corsia: ${stati.length} modi di finire, ${salvi} con tutti vivi`); }
    { const V = R.VISITA69; vuole(V.cause.slice(1).every(c => V.v[c.k] && c.no), 'visita: una causa sbagliata senza smentita'); }
    let malus = 0; g.battle = async (id, o) => { scontri.push(id); if (S.party.length !== 4) err.add('squadra in ' + id); for (const u of new Core(id, () => .5).units) if (!u.side && u.id !== 'eleonoraQr') { const v = R.saluteQr(u.id); if ((u.mal || 0) !== v) err.add(`${id}: ${u.id} sta ${v}, e combatte ${u.mal}`); malus += v; } return vere ? vera(id, o) : 'win'; }; g.theEnd = async () => { fine++; };
    // Come si cura in ogni giro: 0 da sola; 1 le dosi a chi combatte, e muoiono; 2 bene, con chi può in piedi; 3 da sola, senza guardare niente
    const ORD = { 1: ['gusmanoQr', 'zeffirinoQr'], 2: ['leopoldaQr', 'ombrettaQr', 'eligioQr'] }; let giro = 0;
    auto.corsia = q => { if (giro !== 1 && giro !== 2) return Q.daSola(q); const L = {}, C = q.gente; for (const p of C) L[p.id] = p.v > 1 ? 'letto' : 'piedi'; const P = giro === 1 ? C.filter(p => ORD[1].includes(p.id)) : [...C].sort((a, b) => b.v - a.v); let n = 0; for (const p of P) { if (n >= q.dosi) break; const prova = { ...L, [p.id]: 'dose' }; if (!Q.manca(q, prova)) { L[p.id] = 'dose'; n++; } } const m = Q.manca(q, L); if (m) { err.add('corsia ' + giro + ': ' + m); return Q.daSola(q); } return L; };
    auto.log = (chi, t) => { const s = String(t || ''); parole += (s.match(/[\wàèéìòù']+/g) || []).length; const M = !S.flags.finita && S.storia === 'bandiera' && R.morti().map(k => R.NOMI69[k]); if (M && chi && M.includes(String(chi)) ) err.add('parla chi è morto: ' + chi + ' ' + s.slice(0, 40)); if (/undefined|NaN|\[object|\$\{|=>/.test(s)) err.add('testo rotto: ' + s.slice(0, 70)); }; const sleep = ms => new Promise(r => setTimeout(r, ms)), quiete = async () => { for (let i = 0; W.lock && i < (vere ? 60000 : 900); i++) await sleep(5); if (W.lock) err.add('bloccato: ' + S.map + ' ' + S.obj); };
    const usa = async id => { const p = W.stage.prop(id); if (!p?.act) return err.add('oggetto: ' + id + ' in ' + S.map); if (!mira(W, p)) err.add(id + ' irraggiungibile in ' + S.map); await W.run(p.act.run); await quiete(); };
    const MAPPE = ['ponteQr', 'sottoQr', 'stivaQr', 'ponteNQr'], VAI = ['botola', 'lume', 'sacco', 'corda'];
    for (const n of solo) {
      giro = n; fine = parole = terza = 0; scontri = []; auto.pick = (q, l) => /Che cosa fa Eleonora/.test(q) ? (terza = l.length > 2 ? 1 : 0, Math.min(n, 2) % l.length) : 0;
      await inizio(g, 'bandiera'); await quiete();
      for (let k = 0; k < 4; k++) {
        if (S.map !== MAPPE[k] || R.attoQr() !== k || S.obj !== R.OBIETTIVI69[k]) { err.add(`${n}: atteso ${k}, ${S.map} ${R.attoQr()} ${S.obj}`); break; }
        if (n !== 3) for (const c of Object.keys(R.COSE69[k])) { await usa(c); if (!R.vistoQr(c)) err.add('non segnata: ' + c); }
        for (const c of [...R.genteQr(k), ...(k === 2 ? [] : ['nibbiaQr'])]) { const e = W.get(c); if (!e?.talk || !mira(W, e)) { err.add('persona: ' + c + ' ' + k); continue; } for (let i = 0; i < 2; i++) { await W.run(e.talk); await quiete(); } }
        for (const c of R.morti()) if (W.get(c)) err.add('è morto e sta lì: ' + c);
        await usa(VAI[k]);
      }
      if (fine !== 1) err.add(n + ': fine ' + fine); if (scontri.join() !== 'torceQr,rivoltaQr,fameQr') err.add(n + ': scontri ' + scontri); if (terza !== (n === 3 ? 0 : 1)) err.add(`${n}: la terza strada ${terza ? 'c\'è' : 'manca'}`); if (!finita('bandiera') || !finiVisti('bandiera')[S.flags.finQr]) err.add(n + ': finale non segnato'); if (n === 1 && R.morti().length < 1) err.add('1: non è morto nessuno'); if (n === 2 && R.morti().length) err.add('2: è morto qualcuno');
      log.push(`${n}: finale ${S.flags.finQr}, ${parole} parole, morti ${R.morti().length}, ${scontri}`);
    }
    if (!malus) err.add('nessuno ha combattuto malato'); return { log, err: [...err] };
  }, [solo, vere]);
  console.log(esito.log.join('\n')); err.push(...esito.err); console.log(err.length ? 'PROBLEMI\n' + [...new Set(err)].join('\n') : 'Nessun problema'); await b.close(); process.exit(err.length ? 1 : 0);
})();
