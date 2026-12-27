// Trova i difetti di scena: chi parla coperto, dentro un muro o sopra un altro, persone e forzieri nascosti. Si aggiunge a una prova già esistente, che gioca la storia.
// Uso (con il server acceso): OUT=/tmp/esito.txt node -r ./tools/occhio.cjs test/zaira.cjs
// Voci: MURO, SOPRA, COPERTO (chi parla), NASCOSTO (persone), COSA, BAULE, ASSENTE (chi parla senza essere in scena: spesso è voluto). COPERTO, COSA e BAULE ora si aprono da soli (Stage.vicina, Stage.voce).
const pw = require('playwright'), fs = require('fs'), L = pw.chromium.launch.bind(pw.chromium);
const COD = `;(() => { if (!window.G) return; let ok_; Object.defineProperty(window, "ok", { get: () => ok_, set: v => { if (v && !ok_) parti(); ok_ = v; } }); const parti = () => { const { g, S, T } = window.G, W = g.world, V = window.OCCHIO = {}, C = W.C, say = C.say;
let CH = ''; import('/src/data/chats.js').then(m => { CH = m.CHATS.map(c => c.txt).join(' '); });
const nota = (k, t) => { const c = k + ' | ' + (S.storia || 'princ') + ' | ' + W.map + ' | ' + t; V[c] = (V[c] || 0) + 1; };
const nella = e => (e.x / T).toFixed(1) + ',' + (e.y / T - 1).toFixed(1), vede = e => !e.hidden && !e.dop && e.a !== 0;
const coperta = (x, y, w, h, me) => { let m = 0, chi = ''; for (const p of W.stage.props) { if (p === me) continue; const e = W.stage.A.get('o:' + p.k); if (!e || p.y <= y + 2) continue; const px = p.x - e.ax, py = p.y - e.ay, ox = Math.max(0, Math.min(x + w / 2, px + e.w) - Math.max(x - w / 2, px)), oy = Math.max(0, Math.min(y, py + e.h) - Math.max(y - h, py)), q = ox * oy / (w * h) * (/albero|pino|autunno|rosa|secco/.test(p.k) ? .85 : 1); if (q > m) { m = q; chi = p.k; } } return [m, chi]; };
C.say = function (who, text, ...r) { const o = say.call(this, who, text, ...r); try { const e = W.visto(W.get(who)); const t = who + ': ' + String(text).slice(0, 60);
 if (!e) { if (!CH.includes(String(text))) nota('ASSENTE', t); } else if (vede(e) && !e.fol) { const f = this && W.cam.t; const dx = Math.abs(e.x - W.hero.x), dy = Math.abs(e.y - W.hero.y);
  const s = W.stage.solid[Math.floor((e.y - 2) / T)]; if (!e.hero && !e.pose && !e.z && (!s || s[Math.floor(e.x / T)])) nota('MURO', nella(e) + ' ' + who);
  for (const q of W.ents) if (q !== e && vede(q) && !q.fol && !q.cre && !q.eco && !e.eco && !q.pose && !e.pose && Math.hypot(q.x - e.x, q.y - e.y) < 11) nota('SOPRA', nella(e) + ' ' + [q.look, e.look].sort());
  const [m, k] = coperta(e.x, e.y, 26, 42); if (m > .6) nota('COPERTO', nella(e) + ' ' + who + ' da ' + k + ' ' + m.toFixed(1)); } } catch (x) { nota('X', x.message); } return o; };
const en = W.enter.bind(W); W.enter = (...a) => { const r = en(...a); try { for (const e of W.ents) if (e.talk && !e.hidden && !e.fol) { const [m, k] = coperta(e.x, e.y, 26, 42); if (m > .55) nota('NASCOSTO', nella(e) + ' ' + e.look + ' da ' + k + ' ' + m.toFixed(1)); for (const q of W.ents) if (q !== e && q.talk && !q.hidden && Math.hypot(q.x - e.x, q.y - e.y) < 11) nota('SOPRA', nella(e) + ' ' + [q.look, e.look].sort()); }
 for (const p of W.stage.props) if (p.act && !p.act.piano) { const e = W.stage.A.get('o:' + p.k); if (!e) continue; const [m, k] = coperta(p.x, p.y, e.w, e.h, p); if (m > .6) nota('COSA', nella(p) + ' ' + (p.o.id || p.k) + ' da ' + k + ' ' + m.toFixed(1)); }
 for (const c of W.stage.def.chests || []) { const [m, k] = coperta(c[1] * T + T / 2, c[2] * T + T, 24, 20); if (m > .6) nota('BAULE', c[0] + ' ' + c[1] + ',' + c[2] + ' da ' + k + ' ' + m.toFixed(1)); } } catch (x) { nota('X', x.message); } return r; };
}; })();`;
const out = {}; 
pw.chromium.launch = async (...a) => { const b = await L(...a), n = b.newPage.bind(b), cl = b.close.bind(b), P = []; b.newPage = async (...x) => { const p = await n(...x); P.push(p); await p.route('**/src/main.js', async r => { const q = await r.fetch(); r.fulfill({ response: q, body: (await q.text()) + COD }); }); return p; };
 b.close = async () => { for (const p of P) try { Object.assign(out, await p.evaluate(() => window.OCCHIO || {})); } catch {} fs.writeFileSync(process.env.OUT, Object.entries(out).map(([k, v]) => k + ' x' + v).join('\n') + '\n'); return cl(); }; return b; };
