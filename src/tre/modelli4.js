// Modelli 3D degli edifici e degli arredi del capitolo 4 (gli sprite sono in src/art/props4.js).
import * as THREE from '../vendor/three.js';
import { rng } from '../util.js';
import { ARREDI, box, cil, palla, toro, cono, sasso, timpano, buio } from './modelli.js';
const ORO = '#e0b04a', FER = '#4a4652', LEG = '#8a5e3e', TRA = '#6b4630', NEVE = '#eef4fc', LUCE = '#ffd88a', G = Math.PI;
// Lastra di vetro: un ottaedro schiacciato
const lastra = (r, h) => { const g = new THREE.SphereGeometry(1, 4, 2).toNonIndexed(); g.scale(r, h, r * .45); g.computeVertexNormals(); return g; };
const vetro = (c1, c2, H, R, n) => (A, s) => {
  const r = rng(s * 13 + n); A(cil(.09, .2, H * .62, 6), 'gemma', buio(c1, .62), 0, H * .31, -.4); for (const k of [-1, 1]) A(cil(.04, .07, H * .32, 5), 'gemma', buio(c1, .7), k * R * .28, H * .58, -.4, 0, 0, -k * .85);
  for (let i = 0; i < n; i++) { const a = i * 2.4 + s, d = R * (.25 + r() * .6), y = H * (.6 + r() * .36); A(lastra(.26 + r() * .2, .34 + r() * .34), 'gemma', buio(i % 3 ? c2 : c1, .55 + r() * .35), Math.cos(a) * d, y, -.4 + Math.sin(a) * d, r() * .9 - .45, r() * 3, r() * .9 - .45); }
};
const tenda = (c, c2) => A => {
  A(box(4.6, 1.5, 2), 'muro', c, 0, .75, -1.1); for (const s of [1, -1]) A(box(4.8, .08, 1.5), 'muro', s > 0 ? c : buio(c, .8), 0, 2, -1.1 + s * .6, s * .72); for (const s of [-1, 1]) A(timpano(2.1, 1, .06), 'muro', buio(c, .85), s * 2.28, 1.5, -1.1, 0, G / 2);
  A(box(4.9, .16, .06), 'liscio', c2, 0, 1.46, .02); for (let i = 0; i < 10; i++) A(cono(.2, .3, 3), 'liscio', i % 2 ? c2 : ORO, -2.16 + i * .48, 1.28, .03, G); A(timpano(1.1, 1.3, .05), 'liscio', '#2c2432', 0, 0, -.08); A(cil(.04, .04, .9, 6), 'legno', TRA, 0, 2.8, -1.1); A(box(.6, .32, .03), 'liscio', c2, .3, 3.05, -1.1);
};
const ruota = (A, x, z, r = .36) => { A(cil(r, r, .1, 14), 'legno', '#5a3a2a', x, r, z, G / 2); A(cil(r * .7, r * .7, .12, 12), 'legno', LEG, x, r, z, G / 2); A(cil(.07, .07, .16, 8), 'liscio', ORO, x, r, z, G / 2); };
Object.assign(ARREDI, {
  // --- la Vetraia ---
  alberoV: vetro('#5fb4d0', '#a6ecf4', 3.9, 1.15, 13), alberoV2: vetro('#7a90dc', '#c0ccff', 3.4, 1.05, 11), alberoV3: vetro('#58c0b4', '#b4f4e0', 4.5, 1.25, 14), secoloV: vetro('#8a7fd8', '#e0c8ff', 3.1, 1, 11),
  cespuglioV: (A, s) => { for (let i = 0; i < 6; i++) A(cono(.13, .4 + (i * 7 + s) % 5 * .09, 4), 'gemma', i % 2 ? '#5fa8b4' : '#5080b4', -.4 + i * .16, .22, -.4 + (i % 3 - 1) * .16, 0, i, (i - 2.5) * -.14); },
  schegge: (A, s) => { const r = rng(s + 2); for (let i = 0; i < 10; i++) A(lastra(.1 + r() * .1, .1 + r() * .08), 'gemma', i % 3 ? '#7ab8c8' : '#8f88cc', (r() - .5) * 2, .06, -.4 + (r() - .5) * .8, r() * 2, r() * 3); },
  grandeV: A => {
    const r = rng(31), C = ['#5fa8d8', '#86d8ec', '#a89cec', '#c0ecf8']; const t = new THREE.CylinderGeometry(1, 1.55, 6.4, 9).toNonIndexed(); t.computeVertexNormals(); A(t, 'gemma', '#33527c', 0, 3.2, -1.9);
    // Vene di luce e scaglie appoggiate alla corteccia
    for (let i = 0; i < 26; i++) { const a = r() * 6.283, y = r() * 5.4, R = 1.52 - y * .085; A(lastra(.26 + r() * .2, .7 + r() * .8), 'gemma', buio(C[i % 4], .55 + r() * .4), Math.cos(a) * R, .5 + y, -1.9 + Math.sin(a) * R, Math.sin(a) * -.1, -a, Math.cos(a) * .1 + r() * .3 - .15); }
    for (let i = 0; i < 6; i++) { const a = .4 + i * .46, R = 1.56; A(box(.03, .9 + i % 3 * .6, .03), 'luce', '#3f8fc0', Math.cos(a) * R, 1.4 + (i * 5) % 4 * .5, -1.9 + Math.sin(a) * R, -.08, 0, (i % 3 - 1) * .12); }
    for (const [x, z, a] of [[-2.2, -1.2, 1.25], [2.2, -1.2, -1.25], [-1.6, -.5, 1.1], [1.7, -.5, -1.1]]) A(cil(.12, .4, 2.2, 6), 'gemma', '#4a78a8', x, .3, z, .2, 0, a); for (const s of [-1, 1]) for (const [y, l, a] of [[5.4, 3.6, .95], [6.2, 3, .5]]) A(cil(.12, .34, l, 6), 'gemma', '#3f6a9a', s * Math.sin(a) * l * .5, y + .5, -1.9, 0, 0, -s * a);
    for (let i = 0; i < 90; i++) { const a = r() * 6.283, d = Math.sqrt(r()), y = r(); A(lastra(.42 + r() * .42, .5 + r() * .6), 'gemma', buio(C[i % 4], .5 + r() * .4), Math.cos(a) * d * 4.6 * (1 - y * .45), 5.9 + y * 3.2, -1.9 + Math.sin(a) * d * 2.8, r() - .5, r() * 3, r() - .5); }
  },
  bocca: A => { A(cil(1.25, 1.25, .04, 22), 'liscio', '#121a34', 0, .03, -.8); A(cil(.8, .8, .05, 18), 'gemma', '#2f64a0', 0, .035, -.8); for (let i = 0; i < 13; i++) { const a = i / 13 * 6.283; A(cono(.2, .4 + i % 3 * .22, 4), 'gemma', i % 2 ? '#7cc4d4' : '#7088cc', Math.cos(a) * 1.35, .2, -.8 + Math.sin(a) * 1.1, 0, i, Math.cos(a) * -.25); } },
  // --- Monte Lume ---
  osservatorio: A => {
    A(box(8.7, .3, 3.2), 'pietra', '#6a7288', 0, .15, -1.6); A(box(8.4, 3.1, 3), 'pietra', '#9aa2b6', 0, 1.8, -1.6); A(box(8.8, .26, 3.3), 'pietra', '#6a7288', 0, 3.42, -1.6); A(box(8.6, .1, 3.1), 'liscio', NEVE, 0, 3.58, -1.6);
    const c = new THREE.SphereGeometry(2.6, 22, 11, 0, G * 2, 0, G / 2); A(c, 'liscio', '#8aa6bc', 0, 3.6, -1.7); A(toro(2.6, .12, 26), 'liscio', '#5f7a90', 0, 3.66, -1.7, G / 2); for (let i = 0; i < 6; i++) { const t = new THREE.TorusGeometry(2.61, .04, 4, 18, G); A(t, 'liscio', '#5f7a90', 0, 3.6, -1.7, 0, i * G / 6); } const f = new THREE.SphereGeometry(2.66, 6, 10, G * .43, G * .14, 0, G / 2); A(f, 'liscio', '#1c2236', 0, 3.6, -1.7);
    A(cil(.34, .3, 2.6, 12), 'liscio', ORO, .3, 5.6, .1, .75, 0, -.2); A(cil(.38, .38, .12, 12), 'luce', '#a6f0ff', .52, 6.5, 1.02, .75, 0, -.2);
    A(box(1.5, 2, .2), 'pietra', '#5a6278', 0, 1.2, -.12); A(box(1.15, 1.75, .12), 'legno', '#8a5a3a', 0, 1.1, -.02); A(palla(.06), 'liscio', ORO, .4, 1.1, .06); for (const x of [-3.2, -1.9, 1.9, 3.2]) { A(box(.86, 1.3, .1), 'liscio', '#3a4258', x, 2, -.1); A(box(.68, 1.1, .1), 'vetro', LUCE, x, 2, -.06); A(box(.06, 1.1, .1), 'liscio', '#3a4258', x, 2, -.03); }
  },
  telescopio: A => { for (let i = 0; i < 3; i++) A(cil(.05, .06, 1.35, 6), 'legno', TRA, Math.cos(i * 2.1 + .5) * .32, .62, -.4 + Math.sin(i * 2.1 + .5) * .26, Math.sin(i * 2.1 + .5) * -.42, 0, Math.cos(i * 2.1 + .5) * .42); A(cil(.24, .17, 1.8, 12), 'liscio', ORO, .1, 1.6, -.4, 0, 0, -.85); A(cil(.26, .26, .08, 12), 'luce', '#8fe6ff', .8, 2.2, -.4, 0, 0, -.85); A(cil(.1, .1, .3, 8), 'liscio', FER, -.66, .94, -.4, 0, 0, -.85); },
  cassetti: A => { const r = rng(7); A(box(3, 2.5, .6), 'legno', '#6a4a38', 0, 1.25, -.5); A(box(3.15, .12, .72), 'legno', LEG, 0, 2.54, -.5); for (let j = 0; j < 7; j++) for (let i = 0; i < 7; i++) { const x = -1.23 + i * .41, y = .25 + j * .33, ap = r() < .3; A(box(.36, .27, .1), 'liscio', ap ? '#2a1e22' : '#a07856', x, y, -.18); if (ap) A(sasso(.1), 'gemma', r.pick(['#6fd0f5', '#b58af5', '#8ff0c8', '#f5c87a']), x, y, -.1); else A(palla(.03, 5, 4), 'liscio', ORO, x, y, -.12); } },
  grammofono: A => { A(box(1, .55, .7), 'legno', LEG, 0, .28, -.4); A(box(1.1, .08, .8), 'legno', '#a8704a', 0, .58, -.4); A(cil(.04, .04, .5, 6), 'liscio', ORO, 0, .85, -.5); A(new THREE.LatheGeometry([[.05, 0], [.1, .3], [.26, .55], [.52, .72]].map(p => new THREE.Vector2(...p)), 14), 'liscio', ORO, 0, 1, -.52, .95); A(sasso(.12), 'gemma', '#8fe6ff', .25, .74, -.3); A(cil(.025, .025, .3, 5), 'liscio', FER, .62, .32, -.4, 0, 0, G / 2); },
  // --- il Bivio e i due campi ---
  pero: (A, s) => { const r = rng(s + 6); A(cil(.16, .28, 2, 7), 'legno', '#6a5446', 0, 1, -.4); for (const [x, z, l, a, b] of [[-.55, 0, 1.7, .75, 0], [.55, .1, 1.6, -.8, 0], [0, .3, 1.5, 0, .7], [-.1, -.4, 1.7, .15, -.6]]) A(cil(.04, .11, l, 5), 'legno', '#6a5446', x, 2.4, -.4 + z, b, 0, a); for (let i = 0; i < 30; i++) { const a = r() * 6.28, d = .4 + r() * 1.1; A(sasso(.09 + r() * .06), 'liscio', i % 4 ? '#f8f2ec' : '#a8c878', Math.cos(a) * d, 2.4 + r() * 1.1, -.4 + Math.sin(a) * d * .8); } },
  tomba: A => { A(box(1.9, .1, 1.1), 'erba', '#7aa85c', 0, .05, -.5); A(box(1.3, 1.1, .24), 'liscio', '#c0c0cc', 0, .6, -.65); A(cil(.65, .65, .24, 18), 'liscio', '#c0c0cc', 0, 1.15, -.65, G / 2); A(box(1.02, .8, .05), 'liscio', '#d4d4de', 0, .72, -.52); for (let i = 0; i < 8; i++) A(palla(.08, 6, 5), 'liscio', ['#f0a8c0', '#f8e6a8', '#f8f4ee'][i % 3], -.75 + i * .21, .18, -.15 + (i % 2) * .1); },
  tendaR: tenda('#b84850', '#e0b860'), tendaVe: tenda('#42946c', '#f0e0a8'),
  cannone: A => { A(cil(.2, .27, 1.8, 12), 'liscio', '#565866', .15, .85, -.45, 0, 0, G / 2 + .16); A(cil(.24, .24, .12, 12), 'liscio', '#6c6e7c', 1, 1, -.45, 0, 0, G / 2 + .16); A(palla(.13), 'liscio', '#565866', -.78, .7, -.45); for (const z of [-.75, -.15]) ruota(A, 0, z, .44); A(box(1.4, .14, .2), 'legno', LEG, -.75, .36, -.45, 0, 0, .35); },
  carroP: A => { A(box(2.6, .1, 1.1), 'legno', LEG, 0, .62, -.5); for (const z of [-1.02, .02]) A(box(2.6, .5, .08), 'legno', '#9a6a48', 0, .9, z); for (const x of [-1.28, 1.28]) A(box(.08, .5, 1.1), 'legno', '#9a6a48', x, .9, -.5); for (const x of [-.8, .8]) for (const z of [-1.1, .1]) ruota(A, x, z); A(cil(.05, .05, 1.2, 6), 'legno', TRA, 1.85, .5, -.5, 0, 0, G / 2 - .15); },
  // --- il pozzo ---
  martelli: A => { A(box(5.1, .16, .2), 'legno', TRA, 0, 2, -.4); for (const x of [-2.5, 2.5]) A(box(.18, 2.1, .2), 'legno', TRA, x, 1.05, -.4); for (let i = 0; i < 11; i++) { const x = -2.2 + i * .44; A(cil(.05, .05, 1.5, 6), 'legno', i % 3 ? '#8a6242' : '#6a655e', x, 1.05, -.2, .08); A(box(.36, .3, .28), 'liscio', ['#8a90a0', '#9a7868', '#747888'][i % 3], x, 1.72, -.16, .08); A(cil(.065, .065, .24, 6), 'legno', '#4a3226', x, .7, -.23, .08); } },
  strato: A => { for (let i = 0; i < 6; i++) A(box(3.1 - (i % 2) * .16, .38, .7), 'gemma', ['#26486e', '#2f5a80', '#384a86'][i % 3], 0, .2 + i * .39, -.45); A(box(.6, .16, .1), 'legno', LEG, -.8, 1.7, -.08); A(cil(.12, .12, .06, 10), 'liscio', '#d0c8b8', .5, 1.3, -.08, G / 2); A(box(.45, .06, .06), 'liscio', '#d0c8b8', .8, 1.3, -.08); A(box(.7, .34, .1), 'legno', '#7a5236', .6, .55, -.08); for (const [x, y] of [[-.4, .5], [1.1, 1.9], [-1.2, 1.1]]) A(sasso(.09), 'luce', '#c8f4ff', x, y, -.06); },
});
