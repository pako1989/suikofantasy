// Quante parole si leggono di fila senza tornare a camminare: elenca le scene più lunghe di una storia, mentre la sua prova la gioca.
// Uso (con il server acceso): MIN=400 OUT=/tmp/lungo.txt node -r ./tools/lungo.cjs test/zaira.cjs
// Una riga per scena: parole, minuti (150 parole al minuto), mappa e obiettivo da cui parte, inizio della prima e dell'ultima battuta; poi le soste (scontri) con le parole lette fin lì.
const pw = require('playwright'), fs = require('fs'), L = pw.chromium.launch.bind(pw.chromium), OUT = process.env.OUT || '/tmp/lungo.txt', MIN = +(process.env.MIN || 400);
const conta = () => {
  const { g, S, auto } = window.G, W = g.world, R = window.LUNGHE = [], pr = Object.getPrototypeOf(W), run = pr.run; let q = null, vero = auto.log;
  const senti = (n, t) => { if (q && n !== 'SPOSTATO' && n !== 'RACCONTO') { const s = String(t); q.p += s.split(/\s+/).filter(Boolean).length; q.a ||= s.slice(0, 50); q.z = s.slice(0, 50); } return vero?.(n, t); };
  Object.defineProperty(auto, 'log', { get: () => senti, set: f => { vero = f; }, configurable: true });
  let vb = g.battle; Object.defineProperty(g, 'battle', { get: () => { const f = vb; return (id, o) => { if (q && !q.s.at(-1)?.startsWith(`${id} `)) q.s.push(`${id} ${q.p}`); return f.call(g, id, o); }; }, set: f => { vb = f; }, configurable: true });
  pr.run = async function (fn) { const mia = !q; if (mia) q = { p: 0, s: [], m: this.map, st: S.storia, o: String(S.obj || '').slice(0, 40) }; try { return await run.call(this, fn); } finally { if (mia) { R.push(q); q = null; } } };
};
pw.chromium.launch = async o => { const b = await L(o), nuova = b.newPage.bind(b), chiudi = b.close.bind(b), P = []; b.newPage = async o => { const p = await nuova(o), aspetta = p.waitForFunction.bind(p); p.waitForFunction = async (...a) => { const r = await aspetta(...a); if (!P.includes(p)) { P.push(p); await p.evaluate(conta); } return r; }; return p; }; b.close = async () => { for (const p of P) try { const r = await p.evaluate(() => window.LUNGHE); fs.appendFileSync(OUT, `== ${process.argv[1]}\n` + r.filter(x => x.p >= MIN).sort((a, b) => b.p - a.p).map(x => `${x.p} parole, ${Math.round(x.p / 15) / 10} min | ${x.m} | ${x.o} | ${x.a} … ${x.z} | ${x.s.join(', ')}`).join('\n') + '\n'); } catch (e) { fs.appendFileSync(OUT, 'NON FINITO ' + e.message + '\n'); } return chiudi(); }; return b; };
