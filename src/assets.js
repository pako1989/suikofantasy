// Genera all'avvio arredi e oggetti; persone e creature si disegnano quando compaiono (g.figure in main.js)
import { Atlas, Pix } from './art/pixel.js';
import { CREATURES, creatureFrames } from './art/creatures.js';
import { PROPS } from './art/props.js';
import './art/props2.js';
// Una posa di una creatura, da mettere nel foglio la prima volta che serve. Si tengono pronte le ultime disegnate: il foglio ogni tanto si svuota
const note = new Set(CREATURES), pronte = new Map();
export function creatura(n) {
  const [k, f] = n.split(':'); if (!note.has(k)) return null; let F = pronte.get(k); if (!F) { if (pronte.size > 39) pronte.delete(pronte.keys().next().value); pronte.set(k, F = creatureFrames(k)); }
  const p = F[f]; return p ? { p, ax: p.w / 2, ay: p.h - 2, k: 1 } : null;
}
export async function buildAtlas(progress = () => {}) {
  const A = new Atlas(2048), jobs = [];
  jobs.push(() => { const p = new Pix(32, 16); for (let y = 0; y < 16; y++) for (let x = 0; x < 32; x++) { const a = (x - 15.5) / 15, b = (y - 7.5) / 7, d = a * a + b * b; if (d < 1) { const i = (y * 32 + x) * 4; p.c[i + 3] = 255 * Math.min(1, (1 - d) * 2.2); } } A.add('ombra', p, 16, 8); });
  for (const k in PROPS) jobs.push(() => { const o = PROPS[k](); A.add('o:' + k, o.p, o.ax, o.ay); });
  let t = performance.now(); for (let i = 0; i < jobs.length; i++) { jobs[i](); if (performance.now() - t > 40) { progress(i / jobs.length); await new Promise(r => setTimeout(r)); t = performance.now(); } }
  A.chiudi(); progress(1); return A;
}
