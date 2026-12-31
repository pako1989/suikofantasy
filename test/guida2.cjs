// Prova della guida nelle storie a parte (src/data/guida2.js). Rigioca le prove delle storie e, a ogni passo, chiede alla guida dove andare:
// quando l'obiettivo si compie deve averlo fatto proprio la cosa indicata, e da ogni mappa la strada deve esistere. Ogni voce deve servire almeno una volta.
// Uso: python3 -m http.server 8123 & node test/guida2.cjs [storia]
const { spawn } = require('child_process'), PROVE = { ferro: 'ferro', programma: 'programma', tacca: 'tacca', polvere: 'polvere', correre: 'correre', bandiera: 'bandiera', oca: 'oca', giganti: 'giganti', posa: 'posa', nome: 'nome', tavola: 'tavola', traduttrice: 'traduttrice', orecchio: 'orecchio', scelte: 'seconde', cronaca: 'cronaca', cinque: 'cinque', legno: 'legno', spai5: 'spai5', spai4: 'spai4', spai3: 'spai3', spai2: 'spai2', spai1: 'spai1', ese1: 'ese1', fila: 'fila', scuse: 'scuse', debito: 'debito', casa: 'casa', esame: 'esame', venerdi: 'venerdi', zuppa: 'zuppa', fabbro: 'fabbro', orme: 'orme', bugie: 'bugie', guado: 'guado', conti: 'conti', faro: 'faro', capitana: 'capitana', zaira: 'zaira', nord: 'nord', primo: 'primo', rotta: 'rotta', corone: 'corone', torneo: 'torneo', mostro: 'mostro', fantasmi: 'fantasmi', ricordi: 'ricordi', dopo1: 'dopo', dopo2: 'dopo2', dopo4: 'dopo4', dopo5: 'dopo5', giallo: 'giallo', recita: 'recita', coperto: 'coperto', testimone: 'testimone', carovana: 'carovana', fratelli: 'fratelli', smemora: 'smemora', trasloco: 'trasloco', centralino: 'centralino', carta: 'carta', drago: 'drago', muro: 'muro' };
// Gira nella pagina, prima che la prova cominci
const spia = async () => {
  const { S, G: _ } = { S: window.G.S }, { g, T } = window.G, W = g.world, guida = await import('/src/guida.js'), { GUIDE } = await import('/src/data/guida2.js'), run = Object.getPrototypeOf(W).run, R = window.SPIA = { usate: [], err: [], fatti: 0, strade: 0 }, viste = new Set(), indice = () => (GUIDE[S.storia] || []).findIndex(([k]) => typeof k === 'string' ? S.obj.startsWith(k) : k.test(S.obj)), no = t => { if (!R.err.includes(t)) R.err.push(t); };
  // Il lume e la catena si possono toccare anche prima di avere seguito l'obiettivo
  const guarda = () => {
    if (W.lock || !S.storia || !S.obj) return null; const i = indice(), v = i >= 0 && guida.voce(W); if (!v) return null; if (!R.usate.includes(i)) R.usate.push(i); const q = guida.meta(W), dove = `${S.obj.slice(0, 60)} (${W.map})`;
    if (!viste.has(W.map + S.obj + v)) { viste.add(W.map + S.obj + v); if (!q && (v[0] !== W.map || v.length > 1)) no(`nessuna strada: ${dove}`); else if (q) { R.strade++; if (!guida.cammino(W, q.x, q.y)) no(`cammino chiuso: ${dove} verso ${q.x / T | 0},${q.y / T | 0}`); } } return { i, v, q };
  };
  W.run = async function (f) {
    const a = guarda(), o = S.obj, m = W.map, cose = a && typeof a.v[1] === 'string' && a.v[0] === m ? [...W.ents.filter(e => e.talk).map(e => [e.id || e.look, e.talk]), ...W.stage.props.filter(p => p.act).map(p => [p.o?.id, p.act.run])].filter(q => q[1] === f).map(q => q[0]) : [];
    const r = await run.call(this, f); if (a && S.obj !== o && indice() !== a.i) { R.fatti++; if (a.v[0] !== m && !a.q?.via) no(`${o}: indica ${a.v[0]}, si compie in ${m}`); if (cose.length && !cose.includes(a.v[1]) && !['lumeCu', 'catenaH'].includes(cose[0])) no(`${o}: indica ${a.v[1]}, si compie con ${cose}`); } guarda(); return r;
  };
};
if (process.env.SPIA) {
  // Agganciata alla prova di una storia: ogni pagina prende la spia
  const pw = require('playwright'), lancia = pw.chromium.launch.bind(pw.chromium);
  pw.chromium.launch = async o => { const b = await lancia(o), nuova = b.newPage.bind(b), chiudi = b.close.bind(b), P = []; b.newPage = async o => { const p = await nuova(o), ev = p.waitForFunction.bind(p); P.push(p); p.waitForFunction = async (f, ...a) => { const r = await ev(f, ...a); if (/window\.ok/.test(f)) await p.evaluate(spia); return r; }; return p; }; b.close = async () => { for (const p of P) console.log('SPIA' + JSON.stringify(await p.evaluate(() => window.SPIA))); return chiudi(); }; return b; };
} else (async () => {
  const L = Object.keys(PROVE).filter(k => !process.argv[2] || k === process.argv[2]), err = [], usate = {}, coda = [...L];
  const una = k => new Promise(res => { let t = ''; const c = spawn(process.execPath, ['-r', __filename, `test/${PROVE[k]}.cjs`], { env: { ...process.env, SPIA: k } }); c.stdout.on('data', d => { t += d; }); c.stderr.on('data', d => { t += d; }); c.on('close', () => { const m = /SPIA(\{.*\})/.exec(t); if (!m) err.push(k + ': la prova non è partita ' + t.slice(0, 300)); else { const r = JSON.parse(m[1]); usate[k] = r.usate; console.log(`${k}: ${r.fatti} obiettivi compiuti, ${r.strade} strade`); for (const e of r.err) err.push(k + ': ' + e); } res(); }); });
  await Promise.all([0, 1, 2].map(async () => { while (coda.length) await una(coda.shift()); }));
  const b = await require('playwright').chromium.launch(), p = await b.newPage(); await p.goto('http://localhost:8123/#prova'); await p.waitForFunction('window.ok', null, { timeout: 60000 }); const G = await p.evaluate(async () => { const { GUIDE } = await import('/src/data/guida2.js'); return Object.fromEntries(Object.entries(GUIDE).map(([k, l]) => [k, l.map(q => String(q[0]))])); }); await b.close();
  for (const k in G) if (!PROVE[k]) err.push('storia senza prova: ' + k); for (const k of L) (G[k] || []).forEach((v, i) => { if (usate[k] && !usate[k].includes(i)) err.push(`${k}: voce mai usata: ${v}`); });
  console.log(err.length ? 'PROBLEMI\n' + err.join('\n') : 'Nessun problema'); process.exit(err.length ? 1 : 0);
})();
