// Riapre ogni salvataggio fatto durante una prova e controlla che si possa andare avanti: o parte una scena, o c'è qualcosa da toccare, un passaggio o una porta.
// Uso (con il server acceso): OUT=/tmp/esito.txt node -r ./tools/riapri.cjs test/zaira.cjs
// Voci: CHIUSO (niente da fare e nessun modo di uscire), ERRORE (la partita non si riapre), FERMO (la scena non finisce entro 20 secondi).
const pw = require('playwright'), fs = require('fs'), L = pw.chromium.launch.bind(pw.chromium), OUT = process.env.OUT || '/tmp/riapri.txt';
const prendi = () => { const w = window, V = w.SALVATI = new Map(), segna = Storage.prototype.setItem; Storage.prototype.setItem = function (k, t) { if (!w.RIAPRE && !/\.bak$|opzioni/.test(k)) { try { const d = JSON.parse(t); if (d?.map && d.roster) { const c = [d.storia || 'princ', d.map, d.obj].join('|'), n = Object.keys(d.flags || {}).length; const q = V.get(c) || new Map(); if (!q.has(n) && q.size < 4) q.set(n, t); V.set(c, q); } } catch { /* non è una partita */ } } return segna.call(this, k, t); }; };
const riapri = async () => {
  const w = window; w.RIAPRE = 1; const { riporta } = await import('/src/ripresa.js').catch(() => ({})); const { g, S, auto, MAPS, STORY } = w.G, W = g.world, R = [], dorme = ms => new Promise(r => setTimeout(r, ms)); let errore = ''; auto.on = true; auto.err = e => { errore = String(e?.message || e); }; let n = 0;
  for (const [c, q] of w.SALVATI) for (const t of q.values()) {
    n++; errore = ''; for (const k in S) delete S[k]; Object.assign(S, JSON.parse(t)); W.lock = 0; const di = `${c} | fatti ${q.size > 1 ? Object.keys(S.flags).length : ''}`;
    try { W.enter(S.map, S.x, S.y, S.dir); } catch (e) { R.push(`ERRORE | ${di} | ${e.message}`); continue; }
    const scena = W.lock > 0, m = W.map; for (let i = 0; W.lock > 0 && i < 400; i++) await dorme(50);
    if (W.lock > 0) { R.push(`FERMO | ${di}`); break; } if (errore) R.push(`ERRORE | ${di} | ${errore}`); if (scena && W.map !== m) continue;
    const come = riporta?.(W); if (come === 'fine') { if (S.obj) R.push(`CHIUSO | ${di}`); continue; } if (come === 'torna') R.push(`riportato | ${di} | ${W.map}`); for (let i = 0; W.lock > 0 && i < 400; i++) await dorme(50);
    const d = MAPS[W.map], via = (d.exits || []).length + (d.doors || []).length + (STORY.zones[W.map] || []).filter(z => !z.if || z.if()).length, gente = W.ents.filter(e => e.talk && !e.hidden && !e.dop && (!e.quando || e.quando(W, e))).length, cose = W.stage.props.filter(p => p.act && !/^ch/.test(p.o?.id || '') && p.k !== 'salvataggio').length;
    if (!via && !gente && !cose && !W.ents.some(e => e.foe)) R.push(`CHIUSO | ${di}`);
  }
  return { n, R };
};
pw.chromium.launch = async o => { const b = await L(o), nuova = b.newPage.bind(b), chiudi = b.close.bind(b), P = []; b.newPage = async o => { const p = await nuova(o); await p.addInitScript(prendi); P.push(p); return p; }; b.close = async () => { for (const p of P) { try { const r = await Promise.race([p.evaluate(riapri), new Promise((_, no) => setTimeout(() => no(new Error('tempo finito')), 90000))]); fs.appendFileSync(OUT, `salvataggi ${r.n}\n${r.R.join('\n')}${r.R.length ? '\n' : ''}`); } catch (e) { fs.appendFileSync(OUT, 'NON FINITO ' + String(e.message).slice(0, 200) + '\n'); } } return chiudi(); }; return b; };
