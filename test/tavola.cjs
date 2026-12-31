// Prova di «Un Vohl a tavola»: gioca dall'inizio alla fine parlando o tacendo, e controlla che i silenzi e i finali vadano d'accordo.
// Uso: python3 -m http.server 8123 & node test/tavola.cjs [giro 0-4]
const { chromium } = require('playwright'), solo = /^\d$/.test(process.argv.at(-1)) ? [+process.argv.at(-1)] : [0, 1, 2, 3, 4];
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] }), p = await b.newPage({ viewport: { width: 412, height: 860 } }), err = [];
  p.on('pageerror', e => { err.push(e.stack); console.log('PAGINA', e.stack); }); p.on('console', m => { if (m.type() === 'error' && !/404/.test(m.text())) { err.push(m.text()); console.log('ERRORE', m.text()); } });
  await p.goto('http://localhost:8123/#prova'); await p.waitForFunction('window.ok', null, { timeout: 60000 });
  const esito = await p.evaluate(async solo => {
    const { inizio, finita, finiVisti } = await import('/src/data/storie.js'), R = await import('/src/data/story63.js'), { mira } = await import('/test/mira.js');
    const { g, S, auto } = window.G, W = g.world, err = new Set(), log = []; localStorage.clear(); auto.on = true; g.battle = async id => { err.add('scontro ' + id); return 'win'; }; let fine = 0, parole = 0, terza = 0, duelli = 0, esitoD = 'win'; g.duel = async id => { duelli++; if (id !== 'padreVt') err.add('duello ' + id); return esitoD; }; g.theEnd = async () => { fine++; };
    auto.log = (chi, t) => { const s = String(t || ''); parole += (s.match(/[\wàèéìòù']+/g) || []).length; if (/undefined|NaN|\[object|\$\{|=>/.test(s)) err.add('testo rotto: ' + s.slice(0, 70)); }; const sleep = ms => new Promise(r => setTimeout(r, ms)), quiete = async () => { for (let i = 0; W.lock && i < 900; i++) await sleep(5); if (W.lock) err.add('bloccato: ' + S.map + ' ' + S.obj); };
    const usa = async id => { const p = W.stage.prop(id); if (!p?.act) return err.add('oggetto: ' + id + ' in ' + S.map); if (!mira(W, p)) err.add(id + ' irraggiungibile in ' + S.map); await W.run(p.act.run); await quiete(); }, parla = async id => { const e = W.get(id); if (!e?.talk) return err.add('persona: ' + id + ' in ' + S.map); if (!mira(W, e)) err.add(id + ' irraggiungibile in ' + S.map); await W.run(e.talk); await quiete(); };
    for (const t of R.CENE.flat()) if (t.sil.length < 2 || t.sil.length > 3 || t.risp.length < 2) err.add('cena: ' + t.dice);
    // [che cosa si fa a ogni domanda (-1 si tace), finale, il terzo c'è?, silenzi portati in fondo]
    const Q = R.CENE.flat(), V = [[() => -1, 2, 1, 8], [() => 0, 0, 0, 0], [() => 1, 1, 0, 0], [i => i < 3 ? -1 : 1, 2, 1, 3], [i => i === 2 ? 0 : -1, 1, 0, 7]], MAPPE = ['salaVt', 'salaBVt', 'salaCVt'];
    for (const n of solo) {
      const v = V[n]; fine = parole = duelli = 0; terza = 0; esitoD = n % 2 ? 'lose' : 'win'; auto.tavola = q => v[0](Q.findIndex(t => t.dice === q.dice)); auto.pick = (q, l) => { if (!/Che cosa fa Kasimir/.test(q || '')) return 0; terza = l.length > 2 ? 1 : 0; return v[1]; };
      await inizio(g, 'tavola'); await quiete();
      for (let k = 0; k < 3; k++) {
        if (S.map !== MAPPE[k] || R.attoVt() !== k) { err.add(`${n}: atteso ${MAPPE[k]}, si è in ${S.map} (${R.attoVt()})`); break; } if (S.obj !== R.OBIETTIVI63[k]) err.add('obiettivo: ' + S.obj);
        if (n !== 1) for (const c of Object.keys(R.COSE63[k])) { await usa(c); if (!R.vistoVt(c)) err.add('non segnata: ' + c); } for (const c of Object.keys(R.GENTE63[k])) { await parla(c); await parla(c); }
        await usa('tavola');
      }
      if (fine !== 1) err.add(n + ': fine ' + fine); if (duelli !== 1) err.add(n + ': duelli ' + duelli); if (terza !== v[2]) err.add(`${n}: la terza risposta ${terza ? 'c\'è' : 'manca'}`); if (R.zitto() !== v[3]) err.add(n + ': silenzi ' + R.zitto()); if (!finita('tavola') || !finiVisti('tavola')[v[1]]) err.add(n + ': finale non segnato');
      log.push(`${n}: finale ${v[1]}, ${parole} parole`);
    }
    return { log, err: [...err] };
  }, solo);
  console.log(esito.log.join('\n')); err.push(...esito.err); console.log(err.length ? 'PROBLEMI\n' + [...new Set(err)].join('\n') : 'Nessun problema'); await b.close(); process.exit(err.length ? 1 : 0);
})();
