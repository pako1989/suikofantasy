// Prova di «Il primo nome»: gioca dall'inizio alla fine con scelte diverse, e controlla che ogni appello abbia una soluzione sola.
// Uso: python3 -m http.server 8123 & node test/nome.cjs [vere] [giro 0-3]
const { chromium } = require('playwright'), solo = /^\d$/.test(process.argv.at(-1)) ? [+process.argv.at(-1)] : [0, 1, 2, 3], vere = process.argv.includes('vere');
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] }), p = await b.newPage({ viewport: { width: 412, height: 860 } }), err = [];
  p.on('pageerror', e => { err.push(e.stack); console.log('PAGINA', e.stack); }); p.on('console', m => { if (m.type() === 'error' && !/404/.test(m.text())) { err.push(m.text()); console.log('ERRORE', m.text()); } });
  await p.goto('http://localhost:8123/#prova'); await p.waitForFunction('window.ok', null, { timeout: 60000 });
  const esito = await p.evaluate(async ([solo, vere]) => {
    const { inizio, finita, finiVisti } = await import('/src/data/storie.js'), R = await import('/src/data/story64.js'), { mira } = await import('/test/mira.js');
    const A = await import('/src/appello.js'), { g, S, auto } = window.G, W = g.world, err = new Set(), log = []; localStorage.clear(); auto.on = true; let fine = 0, parole = 0, terza = 0, scontri = []; const vera = g.battle.bind(g); g.battle = async (id, o) => { scontri.push(id); return vere ? vera(id, o) : 'win'; }; g.theEnd = async () => { fine++; };
    auto.log = (chi, t) => { const s = String(t || ''); parole += (s.match(/[\wàèéìòù']+/g) || []).length; if (/undefined|NaN|\[object|\$\{|=>/.test(s)) err.add('testo rotto: ' + s.slice(0, 70)); }; const sleep = ms => new Promise(r => setTimeout(r, ms)), quiete = async () => { for (let i = 0; W.lock && i < (vere ? 60000 : 900); i++) await sleep(5); if (W.lock) err.add('bloccato: ' + S.map + ' ' + S.obj); };
    const usa = async id => { const p = W.stage.prop(id); if (!p?.act) return err.add('oggetto: ' + id + ' in ' + S.map); if (!mira(W, p)) err.add(id + ' irraggiungibile in ' + S.map); await W.run(p.act.run); await quiete(); }, parla = async id => { const e = W.get(id); if (!e?.talk) return err.add('persona: ' + id + ' in ' + S.map); if (!mira(W, e)) err.add(id + ' irraggiungibile in ' + S.map); await W.run(e.talk); await quiete(); };
    // Gli appelli: ne manca uno solo, ha risposto per lui un altro della fila, e ogni voce è di una persona sola
    for (const q of R.APPELLI) { const m = A.mancano(q); if (m.length !== 1) err.add(q.titolo + ': mancano ' + m); if (!A.doppio(q)) err.add(q.titolo + ': nessuno ha risposto due volte'); if (new Set(q.nomi.map(x => x.suo)).size !== q.nomi.length) err.add(q.titolo + ': due voci uguali'); }
    // [prima domanda, finale, il terzo c'è?, errori agli appelli]
    const V = [[1, 2, 1, 0], [0, 0, 0, 1], [1, 1, 1, 3], [0, 1, 0, 0]], MAPPE = ['fortePn', 'casermaPn', 'guardiaPn'], LEVA = ['campana', 'campana', 'cancello'];
    for (const n of solo) {
      const v = V[n]; fine = parole = terza = 0; scontri = []; auto.appello = () => v[3]; auto.pick = (q, l) => /Che cosa le chiede/.test(q || '') ? v[0] : /Il registro è aperto/.test(q || '') ? (terza = l.length > 2 ? 1 : 0, v[1]) : 0;
      await inizio(g, 'nome'); await quiete();
      for (let k = 0; k < 3; k++) {
        if (S.map !== MAPPE[k] || R.attoPn() !== k) { err.add(`${n}: atteso ${MAPPE[k]}, si è in ${S.map} (${R.attoPn()})`); break; } if (S.obj !== R.OBIETTIVI64[k]) err.add('obiettivo: ' + S.obj);
        if (n !== 1) for (const c of Object.keys(R.COSE64[k])) { await usa(c); if (!R.vistoPn(c)) err.add('non segnata: ' + c); } for (const c of Object.keys(R.GENTE64[k])) { await parla(c); await parla(c); }
        await usa(LEVA[k]);
      }
      if (fine !== 1) err.add(n + ': fine ' + fine); if (scontri.join() !== 'lupiPn') err.add(n + ': scontri ' + scontri); if (terza !== v[2]) err.add(`${n}: la terza risposta ${terza ? 'c\'è' : 'manca'}`); if (!finita('nome') || !finiVisti('nome')[v[1]]) err.add(n + ': finale non segnato');
      log.push(`${n}: finale ${v[1]}, ${parole} parole`);
    }
    return { log, err: [...err] };
  }, [solo, vere]);
  console.log(esito.log.join('\n')); err.push(...esito.err); console.log(err.length ? 'PROBLEMI\n' + [...new Set(err)].join('\n') : 'Nessun problema'); await b.close(); process.exit(err.length ? 1 : 0);
})();
