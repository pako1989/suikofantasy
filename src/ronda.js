// Guardie di ronda: camminano su un percorso, vedono solo davanti a sé e si possono sorprendere alle spalle.
// Un abitante con `ronda: [[x, y], ...]` (caselle) diventa una guardia; chi scopre il protagonista chiama e.scoperto(world, e).
import { T, clamp } from './util.js';
const px = v => v * T + T / 2, py = v => v * T + 20;
const VISTA = T * 4.1, LARGO = .74; // quanto lontano vede, e coseno di metà del cono
const verso = e => e.dir === 'side' ? [e.flip ? -1 : 1, 0] : [0, e.dir === 'up' ? -1 : 1];
const libera = (W, x0, y0, x1, y1) => { const n = Math.ceil(Math.hypot(x1 - x0, y1 - y0) / 8); for (let i = 1; i < n; i++) if (W.stage.blocked(x0 + (x1 - x0) * i / n, y0 + (y1 - y0) * i / n)) return false; return true; };
export const alleSpalle = (W, e) => { const h = W.hero, [a, b] = verso(e), dx = h.x - e.x, dy = h.y - e.y, d = Math.hypot(dx, dy) || 1; return !e.fuori && (dx * a + dy * b) / d < .1; };
export function ronda(W, e, dt) {
  if (e.fuori) return; const h = W.hero, dx = h.x - e.x, dy = h.y - e.y, d = Math.hypot(dx, dy), [a, b] = verso(e);
  const vede = (W.grace || 0) < W.t && (d < T * .8 ? (dx * a + dy * b) / (d || 1) > .1 : d < VISTA && (dx * a + dy * b) / d > LARGO) && libera(W, e.x, e.y, h.x, h.y);
  e.vis = clamp((e.vis || 0) + (vede ? dt * (d < VISTA * .5 ? 2.2 : 1.1) : -dt * .8), 0, 1);
  if (e.vis > .05 && !e.sosp) { e.sosp = 1; W.emote(e, '?', 700); } if (e.vis === 0) e.sosp = 0;
  if (e.vis >= 1) { e.vis = 0; e.mv = false; W.run(() => e.scoperto(W, e)); return; }
  if (vede) { e.mv = false; return; } // si ferma a guardare meglio
  if (e.pausa > 0) { e.pausa -= dt; e.mv = false; return; }
  const [x, y] = e.ronda[e.tappa ||= 0], tx = px(x) - e.x, ty = py(y) - e.y, k = Math.hypot(tx, ty), v = (e.passo || 34) * dt;
  if (k <= v) { e.x = px(x); e.y = py(y); e.tappa = (e.tappa + 1) % e.ronda.length; e.pausa = 1.1; e.mv = false; } else { e.mv = true; e.face(tx, ty); e.x += tx / k * v; e.y += ty / k * v; }
}
// La luce della lanterna mostra fin dove arriva lo sguardo; diventa rossa quando la guardia si insospettisce
export function lanterna(r, e, sopra) {
  if (e.fuori) return; const [a, b] = verso(e), s = e.vis || 0, c = [1, .82 - s * .5, .45 - s * .3];
  for (let i = 1; i < 4; i++) { const x = e.x + a * i * T * 1.15, y = e.y + b * i * T * 1.15; if (sopra) r.fx(x, y - 2, 13 + i * 4, c, .13 + s * .1); else if (i < 3) r.light(x, y, 30 + i * 13, c, .8, 8); }
}
