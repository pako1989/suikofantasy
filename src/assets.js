// Genera tutta la grafica all'avvio
import { Atlas, Pix } from './art/pixel.js';
import { charFrames, CHAR_AX, CHAR_AY } from './art/characters.js';
import { CREATURES, creatureFrames } from './art/creatures.js';
import { PROPS } from './art/props.js';
import './art/props2.js';
import { LOOKS } from './data/looks.js';
export async function buildAtlas(progress = () => {}) {
  const A = new Atlas(2048), jobs = [];
  jobs.push(() => { const p = new Pix(32, 16); for (let y = 0; y < 16; y++) for (let x = 0; x < 32; x++) { const a = (x - 15.5) / 15, b = (y - 7.5) / 7, d = a * a + b * b; if (d < 1) { const i = (y * 32 + x) * 4; p.c[i + 3] = 255 * Math.min(1, (1 - d) * 2.2); } } A.add('ombra', p, 16, 8); });
  for (const k in LOOKS) jobs.push(() => { const f = charFrames(LOOKS[k]); for (const n in f) A.add(k + ':' + n, f[n], CHAR_AX, CHAR_AY); });
  for (const k of CREATURES) jobs.push(() => { const f = creatureFrames(k); for (const n in f) A.add(k + ':' + n, f[n], f[n].w / 2, f[n].h - 2); });
  for (const k in PROPS) jobs.push(() => { const o = PROPS[k](); A.add('o:' + k, o.p, o.ax, o.ay); });
  let t = performance.now(); for (let i = 0; i < jobs.length; i++) { jobs[i](); if (performance.now() - t > 40) { progress(i / jobs.length); await new Promise(r => setTimeout(r)); t = performance.now(); } }
  A.chiudi(); progress(1); return A;
}
