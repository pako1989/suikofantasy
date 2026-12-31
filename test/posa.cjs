// Prova di «Fermi così»: gioca dall'inizio alla fine con finali diversi, e controlla che ogni registro abbia una soluzione sola.
// Uso: python3 -m http.server 8123 & node test/posa.cjs [giro 0-2]
const { chromium } = require('playwright'), solo = /^\d$/.test(process.argv.at(-1)) ? [+process.argv.at(-1)] : [0, 1, 2], vere = false;
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] }), p = await b.newPage({ viewport: { width: 412, height: 860 } }), err = [];
  p.on('pageerror', e => { err.push(e.stack); console.log('PAGINA', e.stack); }); p.on('console', m => { if (m.type() === 'error' && !/404/.test(m.text())) { err.push(m.text()); console.log('ERRORE', m.text()); } });
  await p.goto('http://localhost:8123/#prova'); await p.waitForFunction('window.ok', null, { timeout: 60000 });
  const esito = await p.evaluate(async ([solo, vere]) => {
    const { inizio, finita, finiVisti } = await import('/src/data/storie.js'), R = await import('/src/data/story66.js'), { mira } = await import('/test/mira.js');
    const A = await import('/src/appaia.js'), { g, S, auto } = window.G, W = g.world, err = new Set(), log = []; localStorage.clear(); auto.on = true; let fine = 0, parole = 0, terza = 0, scontri = []; const vera = g.battle.bind(g); g.battle = async (id, o) => { scontri.push(id); return vere ? vera(id, o) : 'win'; }; g.theEnd = async () => { fine++; };
    auto.log = (chi, t) => { const s = String(t || ''); parole += (s.match(/[\wàèéìòù']+/g) || []).length; if (/undefined|NaN|\[object|\$\{|=>/.test(s)) err.add('testo rotto: ' + s.slice(0, 70)); }; const sleep = ms => new Promise(r => setTimeout(r, ms)), quiete = async () => { for (let i = 0; W.lock && i < (vere ? 60000 : 900); i++) await sleep(5); if (W.lock) err.add('bloccato: ' + S.map + ' ' + S.obj); };
    const usa = async id => { const p = W.stage.prop(id); if (!p?.act) return err.add('oggetto: ' + id + ' in ' + S.map); if (!mira(W, p)) err.add(id + ' irraggiungibile in ' + S.map); await W.run(p.act.run); await quiete(); }, parla = async id => { const e = W.get(id); if (!e?.talk) return err.add('persona: ' + id + ' in ' + S.map); if (!mira(W, e)) err.add(id + ' irraggiungibile in ' + S.map); await W.run(e.talk); await quiete(); };
    // I registri: una soluzione sola, e il nome che resta fuori cambia ogni volta
    for (const q of R.REGISTRI) { const L = A.soluzioni(q); if (L.length !== 1 || JSON.stringify(L[0]) !== JSON.stringify(q.va)) err.add(q.titolo + ': soluzioni ' + JSON.stringify(L)); if (Object.keys(q.B).length !== Object.keys(q.A).length + 1) err.add(q.titolo + ': quanti nomi'); }
    // [finale, si guarda tutto?, errori nei registri]
    const V = [[2, 1, 0], [0, 0, 2], [1, 1, 5]], MAPPE = ['paesePs', 'partenzaLPs', 'paesePs', 'rifugioLPs', 'paese2Ps', 'posaLPs'];
    for (const n of solo) {
      const v = V[n]; fine = parole = terza = 0; scontri = []; auto.appaia = () => v[2]; auto.pick = (q, l) => /Che cosa le dice/.test(q || '') ? (terza = l.length > 2 ? 1 : 0, v[0]) : 0;
      await inizio(g, 'posa'); await quiete();
      for (let k = 0; k < 6; k++) {
        if (S.map !== MAPPE[k] || R.attoPs() !== k) { err.add(`${n}: atteso ${MAPPE[k]}, si è in ${S.map} (${R.attoPs()})`); break; } if (S.obj !== R.OBIETTIVI66[k]) err.add('obiettivo: ' + S.obj);
        if (k % 2) { await usa('macchina'); if (R.attoPs() !== k) err.add('si esce senza aver ascoltato'); }
        else if (v[1]) for (const c of Object.keys(R.COSE66[k])) { await usa(c === 'retro' ? 'vetrina' : c); if (!R.vistoPs(c)) err.add('non segnata: ' + c); }
        for (const c of Object.keys(R.GENTE66[k])) { await parla(c); await parla(c); }
        await usa(k % 2 ? 'macchina' : 'studio');
      }
      if (fine !== 1) err.add(n + ': fine ' + fine); if (scontri.length) err.add(n + ': scontri ' + scontri); if (terza !== v[1]) err.add(`${n}: la terza risposta ${terza ? 'c\'è' : 'manca'}`); if (!finita('posa') || !finiVisti('posa')[v[0]]) err.add(n + ': finale non segnato');
      log.push(`${n}: finale ${v[0]}, ${parole} parole`);
    }
    return { log, err: [...err] };
  }, [solo, vere]);
  console.log(esito.log.join('\n')); err.push(...esito.err); console.log(err.length ? 'PROBLEMI\n' + [...new Set(err)].join('\n') : 'Nessun problema'); await b.close(); process.exit(err.length ? 1 : 0);
})();
