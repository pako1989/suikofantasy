// Guarda i segnalibri che una storia si è messa da sola (src/tappe.js) e li riapre tutti, uno per uno: da ognuno si deve poter andare avanti.
// Uso (con il server acceso): OUT=/tmp/esito.txt node -r ./tools/tappe.cjs test/zaira.cjs
// Voci: CHIUSO (niente da fare e nessun modo di uscire), ERRORE, FERMO (la scena d'ingresso non finisce).
const pw = require('playwright'), fs = require('fs'), L = pw.chromium.launch.bind(pw.chromium), OUT = process.env.OUT || '/tmp/tappe.txt';
const prendi = () => { const w = window, V = w.FINITI = new Map(), segna = Storage.prototype.setItem; Storage.prototype.setItem = function (k, t) { if (/\.tappe$/.test(k)) V.set(k, t); return segna.call(this, k, t); }; };
const riapri = async () => {
  const w = window, { riporta, chiuso } = await import('/src/ripresa.js'), T = await import('/src/tappe.js'), { g, S, auto } = w.G, W = g.world, R = [], dorme = ms => new Promise(r => setTimeout(r, ms)); let errore = ''; auto.on = true; auto.err = e => { errore = String(e?.message || e); };
  for (const [k, t] of w.FINITI) {
    const id = k.split('.').at(-2), q = JSON.parse(t); R.push(`${id}: ${q.L.length} segnalibri, ${Math.round(t.length / 1024)} KB${q.mezzo ? ', giro a metà' : ''}`);
    for (const [i, u] of q.L.entries()) {
      errore = ''; const d = i ? T.rimetti(q.L[0].d, u.d) : u.d; for (const x in S) delete S[x]; Object.assign(S, JSON.parse(JSON.stringify(d))); g.mode = 'world'; W.lock = 0; const di = `${i + 1} | ${u.n} | ${u.m} | ${u.q ? u.q.map(x => x.join(' » ')).join(' / ').slice(0, 160) : u.o}`; R.push('  ' + di);
      if (d.storia !== id || d.tappe !== i + 1) R.push(`ERRORE | ${di} | numero ${d.tappe}`);
      try { W.enter(S.map, S.x, S.y, S.dir); } catch (e) { R.push(`ERRORE | ${di} | ${e.message}`); continue; }
      const scena = W.lock > 0, m = W.map; for (let j = 0; W.lock > 0 && j < 400; j++) await dorme(50); if (W.lock > 0) { R.push(`FERMO | ${di}`); break; } if (errore) R.push(`ERRORE | ${di} | ${errore}`); if (scena && W.map !== m) continue; if (chiuso(W) && !scena) R.push(`CHIUSO | ${di}`);
    }
  }
  return R;
};
pw.chromium.launch = async o => { const b = await L(o), nuova = b.newPage.bind(b), chiudi = b.close.bind(b), P = []; b.newPage = async o => { const p = await nuova(o); await p.addInitScript(prendi); P.push(p); return p; }; b.close = async () => { for (const p of P) { try { const r = await Promise.race([p.evaluate(riapri), new Promise((_, no) => setTimeout(() => no(new Error('tempo finito')), 90000))]); fs.appendFileSync(OUT, r.join('\n') + '\n'); } catch (e) { fs.appendFileSync(OUT, 'NON FINITO ' + String(e.message).slice(0, 200) + '\n'); } } return chiudi(); }; return b; };
