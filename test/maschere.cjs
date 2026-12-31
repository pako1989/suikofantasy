// Prova di «Buonasera a tutti e tre»: gioca dall'inizio alla fine con facce e finali diversi, e controlla i colloqui.
// Uso: python3 -m http.server 8123 & node test/maschere.cjs [vere] [giro 0-3]
const { chromium } = require('playwright'), solo = /^\d$/.test(process.argv.at(-1)) ? [+process.argv.at(-1)] : [0, 1, 2, 3], vere = process.argv.includes('vere');
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] }), p = await b.newPage({ viewport: { width: 412, height: 860 } }), err = [];
  p.on('pageerror', e => { err.push(e.stack); console.log('PAGINA', e.stack); }); p.on('console', m => { if (m.type() === 'error' && !/404/.test(m.text())) { err.push(m.text()); console.log('ERRORE', m.text()); } });
  await p.goto('http://localhost:8123/#prova'); await p.waitForFunction('window.ok', null, { timeout: 60000 });
  const esito = await p.evaluate(async ([solo, vere]) => {
    const { inizio, finita, finiVisti } = await import('/src/data/storie.js'), R = await import('/src/data/story65.js'), { mira } = await import('/test/mira.js');
    const { g, S, auto } = window.G, W = g.world, err = new Set(), log = []; localStorage.clear(); auto.on = true; let fine = 0, parole = 0, terza = 0, scontri = []; const vera = g.battle.bind(g); g.battle = async (id, o) => { scontri.push(id); return vere ? vera(id, o) : 'win'; }; g.theEnd = async () => { fine++; };
    auto.log = (chi, t) => { const s = String(t || ''); parole += (s.match(/[\wàèéìòù']+/g) || []).length; if (/undefined|NaN|\[object|\$\{|=>/.test(s)) err.add('testo rotto: ' + s.slice(0, 70)); }; const sleep = ms => new Promise(r => setTimeout(r, ms)), quiete = async () => { for (let i = 0; W.lock && i < (vere ? 60000 : 900); i++) await sleep(5); if (W.lock) err.add('bloccato: ' + S.map + ' ' + S.obj); };
    const usa = async id => { const p = W.stage.prop(id); if (!p?.act) return err.add('oggetto: ' + id + ' in ' + S.map); if (!mira(W, p)) err.add(id + ' irraggiungibile in ' + S.map); await W.run(p.act.run); await quiete(); };
    // Ogni persona ha una faccia sola che la fa parlare, e una faccia diversa per ciascuna. Si arriva in tempo a tutte e tre
    const giuste = Object.values(R.GIUSTA); if (new Set(giuste).size !== 3 || giuste.some(k => !R.FACCE.includes(k))) err.add('facce giuste: ' + giuste); for (const k in R.PARLA) if (Object.keys(R.PARLA[k]).sort().join() !== [...R.FACCE].sort().join()) err.add('colloqui di ' + k);
    // Per ogni giro: che cosa si fa ogni giorno. Una faccia vuol dire cambiarsi, 'e', 'c' e 's' bussare alle tre porte; r che cosa resta, i chi entra a cena
    const N = { e: 'eufemiaCn', c: 'cardoneCn', s: 'serafinoCn', a: 'artemisiaCn', d: 'doraCn', o: 'onorinaCn' }, V = [
      { f: [['e', 'a', 's'], ['o', 'c'], []], r: 1, cena: [0, 1, 2], fin: 2, prove: 3, sosp: 1 },
      { f: [['e', 'o', 's'], ['e', 'a', 'c'], ['s']], r: 2, cena: [1, 0, 0], fin: 0, prove: 2, sosp: 5 },
      { f: [['c'], ['a', 'e', 's'], ['o', 'c']], r: 0, cena: [0, 1, 2], fin: 1, prove: 2, sosp: 1 },
      { f: [[], [], []], r: 0, cena: [0, 1, 2], fin: 0, prove: 0, sosp: 0 }];
    for (const n of solo) {
      const v = V[n]; fine = parole = terza = 0; scontri = []; let vuole = null, cena = 0;
      auto.pick = (q, l) => /Chi esce dal teatrino/.test(q) ? l.findIndex(x => R.NOMEF[vuole].toLowerCase() === x.toLowerCase()) : /Che cosa resta/.test(q) ? v.r : /Chi entra/.test(q) ? v.cena[cena++] : /guarda in alto/.test(q) ? (terza = l.length > 2 ? 1 : 0, v.fin) : 0;
      await inizio(g, 'maschere'); await quiete();
      for (let k = 0; k < 3; k++) {
        if (S.map !== 'piazzaCn' || R.attoCn() !== k || R.ore() !== R.ORE) { err.add(`${n}: atteso giorno ${k}, ${S.map} ${R.attoCn()} ore ${R.ore()}`); break; }
        if (n !== 3) for (const c of Object.keys(R.COSE65[k])) { await usa(c); if (!R.vistoCn(c)) err.add('non segnata: ' + c); }
        for (const c of Object.keys(R.GENTE65[k])) { const e = W.get(c); if (!e?.talk || !mira(W, e)) { err.add('persona: ' + c); continue; } for (let i = 0; i < 2; i++) { await W.run(e.talk); await quiete(); } }
        for (const m of v.f[k]) { const h = R.ore(); if (N[m] in R.PARLA) { await usa(N[m]); } else { vuole = N[m]; await usa('burattini'); if (R.faccia() !== vuole) err.add('faccia: ' + R.faccia()); } if (R.ore() !== h - 1) err.add(`${n}: ore ${h} -> ${R.ore()} dopo ${m}`); if (S.obj !== R.obiettivo()) err.add('obiettivo: ' + S.obj); if (W.hero.look !== R.faccia()) err.add('si vede ' + W.hero.look); }
        if (k === 2) { if (R.prove().length !== v.prove) err.add(`${n}: prove ${R.prove()}`); }
        await usa('orologio');
      }
      if (fine !== 1) err.add(n + ': fine ' + fine); if (scontri.length !== 2) err.add(n + ': scontri ' + scontri); if (R.sospetto() !== v.sosp) err.add(`${n}: sospetto ${R.sospetto()}, atteso ${v.sosp}`); if (terza !== (v.prove === 3 ? 1 : 0)) err.add(`${n}: la terza risposta ${terza ? 'c\'è' : 'manca'}`); if (!finita('maschere') || !finiVisti('maschere')[v.fin]) err.add(n + ': finale non segnato');
      log.push(`${n}: finale ${v.fin}, ${parole} parole, ${scontri}`);
    }
    return { log, err: [...err] };
  }, [solo, vere]);
  console.log(esito.log.join('\n')); err.push(...esito.err); console.log(err.length ? 'PROBLEMI\n' + [...new Set(err)].join('\n') : 'Nessun problema'); await b.close(); process.exit(err.length ? 1 : 0);
})();
