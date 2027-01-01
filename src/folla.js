// La gente per strada: passanti che camminano da un posto all'altro e scenette fra due di loro, coi fumetti sopra la testa (testi in src/data/folla.js).
// Non sono solidi, non si possono fermare e non si salvano: solo S.strada ricorda le scenette già viste. Con `auto` (prove) non ci sono, salvo auto.folla.
import { S } from './state.js';
import { T } from './util.js';
import { ui, el, auto, esc } from './ui.js';
import { cammino } from './guida.js';
import { PIAZZE, BESTIE } from './data/folla.js';
import { LOOKS } from './data/looks.js';
const px = v => v * T + T / 2, py = v => v * T + 20, PASSO = 30, VICINO = T * 1.1, FRA = 25;
let di = null, P = null, gente = [], fumi = [], scena = null, tScena = 0, tDice = 0;
const caso = L => L[Math.floor(Math.random() * L.length)], lontano = (a, b) => Math.hypot(a.x - b.x, a.y - b.y);
const pulisci = () => { for (const f of fumi) f.d.remove(); fumi = []; };
const fumetto = (e, t, s) => { fumi = fumi.filter(f => f.e !== e || (f.d.remove(), 0)); fumi.push({ e, t: s, d: el('div', 'fum win', esc(t), ui.hud) }); };
const via = (W, e) => { W.ents = W.ents.filter(q => q !== e); gente = gente.filter(q => q !== e); };
// La strada fino a un posto; null se non ci si arriva davvero
export const strada = (W, e, [x, y]) => { const p = cammino(W, px(x), py(y), 14, e); return p && Math.hypot(p.at(-1)[0] - px(x), p.at(-1)[1] - py(y)) < T ? p : null; };
const nuovo = (W, look, [x, y], o) => { const e = W.add({ look, id: 'passa_' + look, x, y, dir: 'down', solid: 0, passa: 1, a: .01, cre: BESTIE[look]?.[0], ...o }); e.eco = 0; e.lena = LOOKS[look].child ? 1.5 : 1; e.fadeTo = 1; gente.push(e); return e; };
function cammina(W, e, dt) {
  if (!e.via?.length) { e.mv = false; return true; } const [x, y] = e.via[0], dx = x - e.x, dy = y - e.y, d = Math.hypot(dx, dy), h = W.hero, k = lontano(e, h);
  // Se il gruppo gli sta davanti aspetta un momento, poi passa
  if (k < VICINO && (h.x - e.x) * dx + (h.y - e.y) * dy > 0 && (e.fermo = (e.fermo || 0) + dt) < 1.6) { e.mv = false; return false; } if (k > VICINO * 1.4) e.fermo = 0;
  const v = PASSO * Math.max(e.fretta || 1, e.lena) * dt; e.mv = true; if (d <= v) { e.x = x; e.y = y; e.via.shift(); } else { e.face(dx, dy); e.x += dx / d * v; e.y += dy / d * v; } return false;
}
function avvia(W, s) {
  // Se uno dei due sta già passeggiando, ci va lui: mai due persone uguali per strada
  const [a, b] = s.chi.map((l, i) => { const g = gente.find(q => q.look === l); if (g) { g.scena = 2; g.pausa = 0; return g; } return nuovo(W, l, s.da[i], { scena: 1 }); }); a.via = strada(W, a, s.dove[0]); b.via = strada(W, b, s.dove[1]); if (!a.via || !b.via) { for (const q of [a, b]) if (q.scena === 1) via(W, q); else q.scena = 0; (S.strada ||= []).push(s.id); return; }
  for (const q of [a, b]) q.fretta = Math.max(1, Math.min(2, q.via.length * 12 / PASSO / 7)); // chi è lontano si sbriga
  scena = { s, e: [a, b], n: -1, t: 0 };
}
function recita(W, dt) {
  const { s, e } = scena, arrivati = e.map(q => scena.fine ? 0 : cammina(W, q, dt));
  if (scena.fine) { for (const q of e) if (q.scena === 1 && cammina(W, q, dt)) { q.fadeTo = 0; if (q.a < .06) via(W, q); } if (!gente.some(q => q.scena === 1)) { scena = null; tScena = FRA; } return; }
  if (!arrivati.every(Boolean)) return; if (scena.n < 0) { e.forEach((q, i) => q.setDir(s.dove[i][2])); if (lontano(W.hero, e[0]) > T * 7) return; scena.n = 0; scena.t = .5; }
  if ((scena.t -= dt) > 0) return; const r = s.t[scena.n++];
  if (!r) { (S.strada ||= []).push(s.id); scena.fine = 1; e.forEach((q, i) => { q.fretta = 1; if (q.scena === 1) q.via = strada(W, q, s.da[i]) || []; else { q.scena = 0; q.via = []; } }); return; }
  const q = e[r[0]], t = 1.7 + r[1].length * .06; fumetto(q, r[1], t); scena.t = t + .25; if (lontano(W.hero, q) < T * 7) { const n = 'Per strada'; ui.log.push([n, r[1]]); } auto.log?.('strada', r[1]);
}
export function folla(W, dt) {
  if (di !== W.stage) { di = W.stage; pulisci(); gente = []; scena = null; tScena = 4; tDice = 2; P = !S.storia && !S.flags.cap5 && (!auto.on || auto.folla) && PIAZZE[W.map] || null; if (P?.se && !P.se()) P = null; if (P) { const F = [...P.gente].sort(() => Math.random() - .5).slice(0, P.quanti); for (const l of F) { const g = caso(P.giri); if (g) nuovo(W, l, g).pausa = Math.random() * 3; } } }
  if (!P && !gente.length) return; if (S.flags.cap5 || S.storia) { for (const e of [...gente]) via(W, e); pulisci(); P = null; return; }
  // Durante una scena della storia chi passa si ferma, e si scansa se è sopra a qualcuno
  if (W.lock) { if (fumi.length) pulisci(); for (const e of gente) { e.mv = false; e.fadeTo = W.ents.some(q => q !== e && !q.passa && !q.hidden && lontano(q, e) < T * 1.3) ? 0 : 1; } return; }
  for (const e of gente) if (!e.scena) { e.fadeTo = 1; if ((e.pausa = (e.pausa || 0) - dt) > 0) { e.mv = false; continue; } if (cammina(W, e, dt)) { e.via = strada(W, e, caso(P.giri)) || []; e.pausa = 1 + Math.random() * 4; } }
  if (scena) recita(W, dt); else if ((tScena -= dt) < 0) { tScena = 1; const s = P.scene.find(q => !(S.strada || []).includes(q.id) && q.se() && lontano(W.hero, { x: px(q.dove[0][0]), y: py(q.dove[0][1]) }) < T * 9); if (s) avvia(W, s); }
  if ((tDice -= dt) < 0) { tDice = .5; const e = !scena && !fumi.length && gente.find(q => !q.detto && !q.scena && q.a > .8 && lontano(q, W.hero) < T * 1.6); if (e) { e.detto = 1; tDice = 9; fumetto(e, caso(BESTIE[e.look]?.[1] || P.dice), 2.2); } }
  for (const f of [...fumi]) { if ((f.t -= dt) < 0 || !W.ents.includes(f.e)) { f.d.remove(); fumi.splice(fumi.indexOf(f), 1); continue; } const [x, y] = W.g.r.toScreen(f.e.x, f.e.y, 46), w = f.d.offsetWidth / 2 + 6; f.d.style.visibility = x < -20 || y < 0 || x > innerWidth + 20 || y > innerHeight ? 'hidden' : ''; f.d.style.left = Math.max(w, Math.min(innerWidth - w, x)) + 'px'; f.d.style.top = y + 'px'; }
}
