// Costruisce in 3D la mappa di uno Stage: terreno a rilievo, pareti, acqua, arredi fermi.
import * as THREE from '../vendor/three.js';
import { hash2, noise } from '../util.js';
import { bakeTerrain } from '../art/terrain.js';
import { Pezzi, modello, haModello } from './modelli.js';
import './modelli3.js';
import './modelli4.js'; import './modelli5.js';
import { U, GOCCE, vesti, tinta } from './materiali.js';
export const ORLO = 6; // caselle aggiunte tutt'attorno, per non vedere mai la fine del mondo
const PARETI = {
  avorio: ['liscio', '#ded6c8', 2.6, 'liscio', '#a89eb0'], bianca: ['roccia', '#a0805e', 2, 'erba', '#a4b89c'],
  sabbia: ['roccia', '#b98f5a', 1.8, 'liscio', '#d2b076'],
  vetro: ['roccia', '#7da2cc', 2.8, 'liscio', '#2c4468'],
  ferro: ['mattoni', '#6f6a7c', 3, 'liscio', '#26242f'], marmo: ['blocchi', '#c9b8c4', 3, 'liscio', '#4a3f52'], cielo: ['muro', '#8fb0e0', .1, 'liscio', '#6f92d0'],
  terra: ['roccia', '#a0805e', 2, 'erba', '#6f9c56'], roccia: ['roccia', '#8d8088', 2.9, 'liscio', '#3a3542'], neve: ['roccia', '#8b93a8', 2.2, 'liscio', '#dbe6f4'], forte: ['pietra', '#a8a4b0', 2.7, 'pietra', '#8d8a98'], rovina: ['blocchi', '#cdc8b8', 3, 'liscio', '#4a5260'], interno: ['muro', '#d8bc92', 2.5, 'liscio', '#2a2024'], citta: ['mattoni', '#cfab92', 2.8, 'liscio', '#6a5a6e'], cella: ['mattoni', '#8a8592', 2.6, 'liscio', '#2c2a36'],
};
const VS_ACQUA = 'varying vec3 p; void main(){ vec4 w = modelMatrix * vec4(position, 1.); p = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }';
const FS_ACQUA = `uniform float t, piove; uniform vec3 luce, neb, sole, soleC, cielo; uniform vec2 nebD; uniform sampler2D suolo; uniform vec4 area; uniform float giu; uniform vec4 lp[6]; uniform vec3 lc[6]; varying vec3 p;
float h(vec2 q){ return fract(sin(dot(q, vec2(127.1, 311.7))) * 43758.5); } vec2 hh(vec2 q){ return vec2(h(q), h(q + 7.7)); }
float vo(vec2 q){ vec2 i = floor(q), f = fract(q); float a = 9., b = 9.; for (int y = -1; y < 2; y++) for (int x = -1; x < 2; x++) { vec2 g = vec2(x, y), o = .5 + .4 * sin(t * .9 + 6.28 * hh(i + g)); float d = length(g + o - f); if (d < a) { b = a; a = d; } else if (d < b) b = d; } return b - a; }
float ns(vec2 q){ vec2 i = floor(q), f = fract(q); f = f * f * (3. - 2. * f); return mix(mix(h(i), h(i + vec2(1., 0.)), f.x), mix(h(i + vec2(0., 1.)), h(i + 1.), f.x), f.y); }
${GOCCE}
float onda(vec2 q, float n){ return ns(q * vec2(1.25, 3.9) + vec2(n * 1.4 + t * .12, -t * .3)); }
void main(){ vec3 V = normalize(cameraPosition - p); float ombra = 1.;
 if (giu > .5) { q2: ; }
 vec2 q = giu > .5 ? vec2(p.x * 1.6, p.y * .55 + t * 2.6) : p.xz; q = floor(q * 24.) / 24.; if (giu < .5) q.y -= floor(t * 7.2) / 24.;
 if (giu < .5) { for (int i = 1; i < 9; i++) { vec3 s = p + V * (float(i) / 8. * ${'.42'} / V.y); vec4 g = texture2D(suolo, (s.xz - area.xy) / area.zw); if (g.a > .5) { vec3 b = vec3(.16, .1, .06) * (.35 + float(i) / 8.) * (.8 + .4 * h(floor(s.xz * vec2(9., 9.)))); float fb = smoothstep(nebD.x, nebD.y, distance(cameraPosition, p)); gl_FragColor = vec4(mix(b * luce, neb, fb), 1.); return; } } float o = texture2D(suolo, (p.xz + vec2(-.3, -.2) - area.xy) / area.zw).a; ombra = 1. - .35 * o; }
 vec3 c;
 if (giu > .5) { float v = vo(q * vec2(1.5, .95)), w = vo(q * vec2(2.8, 1.7) + 5.); c = mix(vec3(.015, .09, .2), vec3(.03, .24, .38), smoothstep(.0, .6, w)) + vec3(.1, .22, .3); c = mix(vec3(.5, .86, .95), c, step(.06, v)) * luce; }
 else {
  // fondale più chiaro vicino a riva, onde lunghe e basse, creste sottili, schiuma lungo la sponda
  float riva = 0., orlo = 0., w0 = ns(p.xz * 1.7 + t * .5); for (int i = 0; i < 6; i++) { float a = float(i) * 1.047; vec2 d = vec2(cos(a), sin(a)); riva += texture2D(suolo, (p.xz + d * 1.15 - area.xy) / area.zw).a; orlo = max(orlo, texture2D(suolo, (p.xz + d * (.1 + .14 * w0) - area.xy) / area.zw).a); }
  float n = ns(q * vec2(.75, 1.1) + vec2(ns(q * .6 + t * .16) * 1.6, t * .14)), e = onda(q, n), g = 1. - abs(e * 2. - 1.), prof = floor((n * .55 + e * .45 + riva * .07) * 7. + .5) / 7.;
  c = mix(vec3(.010, .062, .15), vec3(.026, .2, .33), smoothstep(.2, .85, prof)); c = mix(c, vec3(.06, .36, .42), smoothstep(.5, 4.5, riva) * .55);
  c = mix(c, vec3(.3, .68, .8), step(.93, g) * smoothstep(.46, .6, n) * .75); c = mix(c, vec3(.72, .93, .98), step(.5, orlo) * step(.34, w0) * .7); c *= luce * ombra;
  // i lumi si specchiano, rotti dalle onde
  vec3 N = normalize(vec3((onda(q + vec2(.06, 0.), n) - e) * 1.5, 1., (onda(q + vec2(0., .06), n) - e) * 1.9)), R = reflect(-V, N);
  // guardata di taglio l'acqua prende il colore del cielo; il sole (o la luna) ci lascia una scia che luccica
  c = mix(c, cielo, (.06 + .5 * pow(1. - V.y, 3.)) * (.55 + .45 * n)); float sc = max(dot(normalize(vec3(R.x * .7, R.y * .8, R.z)), normalize(vec3(sole.x * .35, sole.y * .55, -.8))), 0.), lu = step(.72, h(floor(q * vec2(6., 12.)) + floor(t * 3.) * .13)) * step(.5, g); c += soleC * ombra * (1. - piove) * (pow(sc, 40.) * .3 + pow(sc, 20.) * lu * .7);
  if (piove > 0.) c += cielo * piove * (gc(q * 1.7, t, 0.) + gc(q * 2.3 + 5., t * 1.2, 9.)) * .8;
  for (int i = 0; i < 6; i++) { vec3 L = lp[i].xyz - p; float d = length(L), k = 1. - smoothstep(lp[i].w * .6, lp[i].w * 1.7, d); if (k > 0.) c += lc[i] * k * (pow(max(dot(L / d, R), 0.), 48.) * .85 + .035); }
 }
 float f = smoothstep(nebD.x, nebD.y, distance(cameraPosition, p)); gl_FragColor = vec4(mix(c, neb, f), 1.); }`.replace(' if (giu > .5) { q2: ; }\n', '');
// Fuori dai finestrini: neve di notte che scorre, solchi del vento e il chiarore dei vagoni
const FS_FUORI = `uniform float t, corsa, passo, mare, piove; uniform vec3 sole, soleC, cielo; uniform vec3 c1, c2, c3, c4; uniform vec3 luce, neb; uniform vec2 nebD; uniform sampler2D suolo; uniform vec4 area; uniform vec4 lp[6]; uniform vec3 lc[6]; varying vec3 p;
float h(vec2 q){ return fract(sin(dot(q, vec2(127.1, 311.7))) * 43758.5); }
float ns(vec2 q){ vec2 i = floor(q), f = fract(q); f = f * f * (3. - 2. * f); return mix(mix(h(i), h(i + vec2(1., 0.)), f.x), mix(h(i + vec2(0., 1.)), h(i + 1.), f.x), f.y); }
${GOCCE}
void main(){ vec3 V = normalize(cameraPosition - p);
 for (int i = 1; i < 9; i++) { vec3 s = p + V * (float(i) / 8. * .42 / V.y); vec4 g = texture2D(suolo, (s.xz - area.xy) / area.zw); if (g.a > .5) { float a = float(i) / 8.; gl_FragColor = vec4(mix(vec3(.075, .05, .04), vec3(.2, .13, .08), step(.62, a) * step(a, .8)) * luce * 1.6, 1.); return; } }
 vec2 w = floor(p.xz * 24.) / 24., q = vec2(w.x + corsa, w.y); float d = ns(q * vec2(.32, .5)) * .6 + ns(q * vec2(.9, 1.7) + 3.) * .4, cr = ns(q * vec2(.55, 3.2) + d * 2.);
 vec3 c = mix(c1, c2, floor(smoothstep(.2, .8, d) * 5. + .5) / 5.); c = mix(c, c3, step(.8, cr) * .4); c = mix(c, c4, step(.93, ns(q * 1.9 + 9.)) * .7); c = mix(c, c3 * 1.15, step(.985, h(floor(q * 12.))) * .7);
 float sc = step(.8, ns(vec2(w.x * .35 + corsa * 1.3, floor(w.y * 9.) * 3.1))) * passo; c = mix(c, vec3(.62, .72, .92), sc * .3);
 float o = 0.; for (int i = 0; i < 6; i++) { float a = float(i) * 1.047; o += texture2D(suolo, (p.xz + vec2(cos(a), sin(a)) * .8 - area.xy) / area.zw).a; } c *= 1. - .07 * o; c *= luce;
 // Il mare aperto prende il colore del cielo; il sole o la luna ci lasciano una scia che luccica e si allarga venendo avanti
 if (mare > .5) { float lo = 1. - V.y, ax = (w.x - cameraPosition.x - sole.x * 9.) / max(4., cameraPosition.z - w.y), sc = exp(-ax * ax * 34.), on = ns(w * vec2(1.1, 5.) + vec2(t * .15, -t * .5)), lu = step(.66, h(floor(w * vec2(7., 13.)) + floor(t * 3.) * .17)); c = mix(c, cielo * (.6 + .5 * d), .05 + .42 * lo * lo); c += soleC * (1. - piove) * sc * (step(.6, on) * .28 + step(.52, on) * lu * .5); if (piove > 0.) c += cielo * piove * gc(w * 1.7, t, 0.) * .7; }
 for (int i = 0; i < 6; i++) { float l = distance(lp[i].xyz, p), k = 1. - smoothstep(0., lp[i].w * 1.5, l); c += lc[i] * k * k * .16 * (.6 + d); }
 float f = smoothstep(nebD.x, nebD.y, distance(cameraPosition, p)); gl_FragColor = vec4(mix(c, neb, f), 1.); }`;
// Sotto la torre: un cielo di fili, a più profondità, con qualche perla di luce che li percorre
const FS_FILI = `uniform float t, rado; uniform vec3 neb; uniform vec2 nebD; uniform sampler2D suolo; uniform vec4 area; varying vec3 p;
float h(float q){ return fract(sin(q * 127.1) * 43758.5); } float h2(vec2 q){ return fract(sin(dot(q, vec2(127.1, 311.7))) * 43758.5); }
float ns(vec2 q){ vec2 i = floor(q), f = fract(q); f = f * f * (3. - 2. * f); return mix(mix(h2(i), h2(i + vec2(1., 0.)), f.x), mix(h2(i + vec2(0., 1.)), h2(i + 1.), f.x), f.y); }
void main(){ vec3 V = normalize(cameraPosition - p);
 for (int i = 1; i < 9; i++) { vec3 s = p + V * (float(i) / 8. * .42 / V.y); vec4 g = texture2D(suolo, (s.xz - area.xy) / area.zw); if (g.a > .5) { float a = float(i) / 8.; gl_FragColor = vec4(vec3(.2, .17, .24) * (.25 + a * .9), 1.); return; } }
 vec2 w = floor(p.xz * 24.) / 24., k = V.xz / V.y; vec3 c = mix(vec3(.012, .012, .045), vec3(.045, .025, .095), smoothstep(.3, .8, ns((w - k * 9.) * .16 + t * .02))); c += vec3(.02, .05, .09) * smoothstep(.45, .9, ns((w - k * 7.) * .24 - t * .03));
 vec2 st = floor((w - k * 12.) * 7.); float hs = h2(st); c += vec3(.8, .85, 1.) * step(.986, hs) * (.3 + .3 * sin(t * 1.4 + hs * 900.));
 for (int L = 0; L < 4; L++) { float l = float(L), P = 1. + l * 2.3; vec2 q = w - k * P; float sl = (l - 1.5) * .22, X = (q.x + q.y * sl + sin(q.y * .22 + t * .16 + l * 2.) * .5) * (1.15 + l * .35), i = floor(X), a = h(i + l * 57.); if (a < rado) continue; float off = abs(fract(X) - .3 - a * .4), gr = .022 + l * .008;
  vec3 col = a > .95 ? vec3(.9, .16, .2) : a > .88 ? vec3(.3, .75, .95) : vec3(1., .72, .3); float lu = (1. - l * .2); float fi = step(off, gr), al = exp(-off * 16.) * .09, pe = fract(q.y * .07 + (a - .5) * t * .22 + a * 9.); pe = smoothstep(.93, 1., pe);
  c += col * lu * (fi * (.22 + pe * 1.5) + al * (1. + pe * 5.)); }
 float f = smoothstep(nebD.x, nebD.y, distance(cameraPosition, p)); gl_FragColor = vec4(mix(c, neb, f * .8), 1.); }`;
// Che cosa c'è fuori dai muri: colori del suolo (ombra, luce, creste, sassi) e alberi
const NEVE = ['pinoN', 'pinoN2', 'pinoN3', 'seccoN'], V3 = (...a) => new THREE.Vector3(...a);
const LUOGHI = {
  1: { c: [V3(.13, .2, .4), V3(.4, .52, .78), V3(.62, .74, .95), V3(.05, .07, .13)], k: NEVE },
  neve: { c: [V3(.13, .2, .4), V3(.4, .52, .78), V3(.62, .74, .95), V3(.05, .07, .13)], k: NEVE },
  prato: { c: [V3(.045, .12, .035), V3(.15, .27, .07), V3(.24, .36, .1), V3(.16, .1, .05)], k: ['albero', 'albero2', 'pino', 'albero'] },
  lastrico: { c: [V3(.1, .09, .12), V3(.2, .17, .2), V3(.27, .23, .25), V3(.05, .05, .07)], k: ['casaA', 'casaA2', 'casaA', 'casaA2'], file: [[-1.2, 5.2, 0], [-4.4, 4.6, 1]] },
  nuvole: { c: [V3(.07, .1, .26), V3(.36, .4, .62), V3(.6, .62, .8), V3(.07, .1, .26)], k: [], v: .5 },
  grotta: { c: [V3(.05, .035, .09), V3(.16, .12, .24), V3(.24, .2, .36), V3(.02, .015, .04)], k: [] },
  mare: { c: [V3(.015, .06, .13), V3(.05, .19, .3), V3(.45, .66, .78), V3(.015, .06, .13)], k: [], v: .1 },
};
export const FUORI = { corsa: { value: 0 }, passo: { value: 0 }, luce: { value: new THREE.Color(.42, .46, .6) } };
export const ACQUA = { t: U.tempo, sole: U.sole, soleC: U.soleC, cielo: U.cielo, piove: U.piove, luce: { value: new THREE.Color(1, 1, 1) }, neb: { value: new THREE.Color() }, nebD: { value: new THREE.Vector2(40, 80) }, lp: { value: Array.from({ length: 6 }, () => new THREE.Vector4()) }, lc: { value: Array.from({ length: 6 }, () => new THREE.Color(0, 0, 0)) } };
const tex = (d, w, h, srgb) => { const t = new THREE.DataTexture(new Uint8Array(d.buffer), w, h); if (srgb) t.colorSpace = THREE.SRGBColorSpace; t.magFilter = THREE.NearestFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.anisotropy = 4; t.needsUpdate = true; return t; };
// Gli ultimi terreni restano pronti: tornare in una mappa appena lasciata è immediato
const pronti = new Map(); function cotto(rows, tema) { const k = tema + rows.join(); let t = pronti.get(k); if (t) pronti.delete(k); else { t = bakeTerrain(rows, tema); if (pronti.size > 3) pronti.delete(pronti.keys().next().value); } pronti.set(k, t); return t; }
// Quando piove il suolo si scurisce, si fanno pozze che prendono il colore del cielo e ci cadono dentro le gocce
const BAGNATO = 'if (uPiove > 0.) { vec2 bq = floor(vMondo.xz * 24.) / 24.; float pz = smoothstep(.6, .62, nn(bq * .5 + 3.) * .62 + nn(bq * 1.5) * .38); vec3 bv = normalize(cameraPosition - vMondo); float fr = .1 + .5 * pow(1. - bv.y, 2.), on = nn(bq * vec2(1.4, 4.) + uT * .25); outgoingLight *= 1. - uPiove * (.18 + .42 * pz); outgoingLight = mix(outgoingLight, uCielo * (.5 + .9 * step(.6, on)), uPiove * pz * fr); outgoingLight += uCielo * uPiove * gc(bq * 1.6, uT, 0.) * mix(.25, 1.1, pz); }';
const terreno = (C, N) => vesti(new THREE.MeshLambertMaterial({ map: C, alphaTest: .5 }), { extra: 'suolo', uni: { rilievo: { value: N } }, frag: 'uniform sampler2D rilievo;\n' + GOCCE, norm: 'vec4 rl = texture2D(rilievo, vMapUv); { vec2 q = rl.xy * 2. - 1.; normal = normalize((viewMatrix * vec4(normalize(vec3(q.x * .8, sqrt(max(.1, 1. - dot(q, q))), q.y * .8)), 0.)).xyz); }', em: 'totalEmissiveRadiance += diffuseColor.rgb * texture2D(rilievo, vMapUv).z * 2.;', fine: BAGNATO });
const acquario = (C, fuori, luogo, W, H) => new THREE.ShaderMaterial({ uniforms: { ...ACQUA, ...(fuori ? FUORI : {}), ...(luogo ? Object.fromEntries(luogo.c.map((v, i) => ['c' + (i + 1), { value: v }])) : { rado: { value: fuori === 'fili' ? .5 : .84 } }), mare: { value: fuori === 'mare' ? 1 : 0 }, suolo: { value: C }, area: { value: new THREE.Vector4(-ORLO, -ORLO, W, H) }, giu: { value: 0 } }, vertexShader: VS_ACQUA, fragmentShader: fuori && !luogo ? FS_FILI : fuori ? FS_FUORI : FS_ACQUA });
// Un pezzetto per ogni tipo di materiale delle mappe: serve al motore per preparare i programmi grafici prima che servano
export function campioni() {
  const g = new THREE.Group(), B = new Pezzi(), t = tex(new Uint8Array(4), 1, 1); for (const k of ['liscio', 'vetro', 'luce', 'gemma']) B.add(new THREE.BoxGeometry(.1, .1, .1), k, '#888888'); B.chiudi(g); const q = new THREE.PlaneGeometry(.1, .1);
  for (const m of [terreno(t, t), acquario(t, null, null, 1, 1), acquario(t, 'fili', null, 1, 1), acquario(t, 'mare', LUOGHI.mare, 1, 1)]) g.add(new THREE.Mesh(q, m)); return g;
}
export class Mondo {
  constructor(st) {
    this.st = st; this.g = new THREE.Group(); this.butta = []; const R0 = st.rows, w = st.w, h = st.h, O = ORLO, cl = (v, m) => Math.max(0, Math.min(m - 1, v));
    this.rows = Array.from({ length: h + O * 2 }, (_, y) => Array.from({ length: w + O * 2 }, (_, x) => { const c = R0[cl(y - O, h)][cl(x - O, w)]; return c; }).join('')); const W = w + O * 2, H = h + O * 2; this.W = W; this.H = H; this.at = (x, y) => this.rows[y + O]?.[x + O] ?? '#';
    if (this.fuori = st.def.fuori) { const Q = this.rows, piano = c => c && c !== '#' && c !== ' ', cinto = (x, y) => { for (let a = -1; a < 2; a++) for (let b = -1; b < 2; b++) if (y + b - O < h && piano(Q[y + b]?.[x + a])) return 1; }; this.luogo = LUOGHI[this.fuori]; this.rows = Q.map((r, y) => [...r].map((c, x) => !this.luogo ? c === ' ' || c === '#' && !cinto(x, y) ? '~' : c : this.fuori !== 1 ? c === ' ' && this.luogo.v || y - O >= h && c !== '#' || c === '#' && !cinto(x, y) ? '~' : c : c !== '#' || piano(Q[y + 1]?.[x]) || piano(Q[y - 1]?.[x]) ? c : '~').join('')); }
    const t = cotto(this.rows, st.def.theme), C = tex(t.C, t.W, t.H, 1), N = tex(t.N, t.W, t.H); this.butta.push(C, N); const pg = new THREE.PlaneGeometry(W, H); pg.rotateX(-Math.PI / 2); pg.translate(w / 2, 0, h / 2); const u = pg.attributes.uv; for (let i = 0; i < u.count; i++) u.setY(i, 1 - u.getY(i));
    const m = terreno(C, N);
    const s = new THREE.Mesh(pg, m); s.receiveShadow = true; this.g.add(s); this.butta.push(pg, m);
    if (this.rows.some(r => /[~L]/.test(r))) { const a = new THREE.Mesh(pg, acquario(C, this.fuori, this.luogo, W, H)); a.position.y = -.42; this.g.add(a); this.butta.push(a.material); }
    this.pareti(); this.fermi = null; this.firma = null;
  }
  alto(x, y) { // altezza della parete in quella casella, 0 se non è parete
    const at = this.at; if (at(x, y) !== '#') return 0; const H = PARETI[this.st.def.theme][2], libero = c => c !== '#' && c !== ' ' && !(this.fuori && c === '~'); let su = 0, giu = 0; for (let k = 1; k <= 4 && !su; k++) if (libero(at(x, y - k))) su = k; for (let k = 1; k <= 3 && !giu; k++) if (libero(at(x, y + k))) giu = k; if (giu && su && su + giu <= 3) return .95; if (su) return Math.min(H, .28 + (su - 1) * .34); return H;
  }
  pareti() {
    const O = ORLO, { w, h } = this.st, [k, c, , kt, c0] = PARETI[this.st.def.theme], ct = this.fuori === 1 || this.fuori === 'neve' ? '#b9c8e6' : this.luogo ? '#6a5040' : c0, B = new Pezzi(), org = k === 'roccia', q = new Map(), alt = (x, y) => { const i = x + ',' + y; if (!q.has(i)) q.set(i, this.alto(x, y)); return q.get(i); }; let qualcosa = 0;
    const jit = (x, y, z) => org ? [x + (noise(x * 1.7, z * 1.7 + y) - .5) * .7, y + (y > .1 ? (noise(x * .9 + 9, z * .9) - .5) * .9 : 0), z + (noise(x * 1.7 + 30, z * 1.7 + y) - .5) * .7] : [x, y, z];
    const G = { lati: [[], []], cima: [[], []] }, quad = (T, a, b, cc, d, uv) => { const P = [a, b, cc, a, cc, d], V = [uv[0], uv[1], uv[2], uv[0], uv[2], uv[3]]; for (let i = 0; i < 6; i++) { T[0].push(...P[i]); T[1].push(...V[i]); } };
    for (let y = -O; y < h + O; y++) for (let x = -O; x < w + O; x++) {
      const a = alt(x, y); if (!a) continue; qualcosa = 1; const p = (X, Y, Z) => jit(X, Y, Z); quad(G.cima, p(x, a, y + 1), p(x + 1, a, y + 1), p(x + 1, a, y), p(x, a, y), [[x, -y - 1], [x + 1, -y - 1], [x + 1, -y], [x, -y]]);
      for (const [dx, dy, x0, z0, x1, z1] of [[0, 1, x, y + 1, x + 1, y + 1], [1, 0, x + 1, y + 1, x + 1, y], [-1, 0, x, y, x, y + 1], [0, -1, x + 1, y, x, y]]) { const b = alt(x + dx, y + dy); if (b >= a) continue; const n = Math.max(1, Math.round((a - b) / 1)); const u0 = dx ? z0 : x0, u1 = dx ? z1 : x1; for (let i = 0; i < n; i++) { const Y0 = b + (a - b) * i / n, Y1 = b + (a - b) * (i + 1) / n; quad(G.lati, p(x0, Y0, z0), p(x1, Y0, z1), p(x1, Y1, z1), p(x0, Y1, z0), [[u0, Y0], [u1, Y0], [u1, Y1], [u0, Y1]]); } }
    }
    if (!qualcosa) return; for (const [n, kk, cc] of [['lati', k, c], ['cima', kt, ct]]) { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.BufferAttribute(new Float32Array(G[n][0].flat()), 3)); g.setAttribute('uv', new THREE.BufferAttribute(new Float32Array(G[n][1].flat()), 2)); g.computeVertexNormals(); B.add(g, kk, cc); }
    // Zoccolo e cornice di legno negli interni, merlatura chiara nelle altre pareti
    const th = this.st.def.theme; if (th !== 'terra' && !org) for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) { const a = alt(x, y); if (a < 1.5 || this.at(x, y + 1) === '#') continue; const g = (hh, yy, d, kk, cc) => { const b = new THREE.BoxGeometry(1, hh, d); B.add(b, kk, cc, x + .5, yy, y + 1 + d / 2 - .02); }; if (th === 'interno') { g(.7, .35, .06, 'legno', '#8a6040'); g(.08, .74, .1, 'legno', '#a87a50'); g(.14, a - .07, .12, 'legno', '#7a5236'); if (x % 3 === 0) { const b = new THREE.BoxGeometry(.16, a - .8, .08); B.add(b, 'legno', '#7a5236', x, .78 + (a - .8) / 2, y + 1.03); } } else { g(.16, a - .08, .12, k, ct === '#2c2a36' ? '#a09ba8' : '#e2dccf'); g(.24, .12, .1, k, '#8a8692'); } }
    B.chiudi(this.g);
  }
  // Gli arredi con un modello sono uniti insieme: si rifanno solo quando cambiano
  arredi() {
    const L = this.st.props.filter(p => haModello(p.k)), f = L.length + L.reduce((a, p) => a + p.k.length * (p.o.burn ? 7 : 1), 0) + L.map(p => p.k).join(); if (f === this.firma) return; this.firma = f; if (this.fermi) { this.g.remove(this.fermi); this.fermi.traverse(o => o.geometry?.dispose()); }
    this.fermi = new THREE.Group(); const B = new Pezzi(); for (const p of L) { B.t = p.o.burn ? .3 : 1; modello(B, p.k, p.x / 24, p.y / 24); } B.t = 1; B.chiudi(this.fermi); this.g.add(this.fermi);
  }
  // Alberi oltre il bordo, dove la mappa finisce in un bosco
  orlo(at) {
    if (this.bordo) return this.bordo; const st = this.st, L = [], K = [...new Set(st.props.filter(p => /^(albero|autunno|rosa|pino|secco)/.test(p.k) && p.o.nofoot).map(p => p.k))]; if (K.length) for (let y = -ORLO; y < st.h + ORLO; y++) for (let x = -ORLO; x < st.w + ORLO; x++) { if (x >= 0 && y >= 0 && x < st.w && y < st.h) continue; const cx = Math.max(0, Math.min(st.w - 1, x)), cy = Math.max(0, Math.min(st.h - 1, y)); if (!st.legno?.has(cx + ',' + cy) || (x + y) % 2 || hash2(x + 50, y + 50) > .92) continue; L.push({ k: K[hash2(x + 9, y + 70) * K.length | 0], x: (x + .5 + (hash2(x, y + 99) - .5) * .5) * 24, y: (y + 1) * 24, ph: x, o: {}, fade: 1, bordo: 1 }); } return this.bordo = L;
  }
  // Gli abeti che passano fuori dai finestrini, davanti e dietro ai vagoni
  passano(corsa, tx) {
    const L = [], K = this.luogo.k, H = this.st.h + (this.fuori === 1 ? 2.2 : 3.4); if (K.length) for (const [z, d, n] of this.luogo.file || [[-1.4, 2.6, 0], [-3.2, 1.9, 1], [-5, 1.6, 2], [H, 4.7, 3], [H + 1.8, 2.8, 4]]) for (let i = Math.floor((tx + corsa - 13) / d); i < (tx + corsa + 13) / d; i++) { const a = hash2(i, n * 31 + 5); if (a > .8) continue; const b = hash2(i + 40, n * 17); L.push({ k: K[b * 3.4 | 0], x: ((i + a * .8) * d - corsa) * 24, y: (z + (b - .5) * (this.luogo.file ? .4 : 1.3)) * 24, ph: i, o: {}, fade: 1, bordo: 1, pw: 0, giu: 1 }); } return L;
  }
  getta() { this.g.removeFromParent(); this.g.traverse(o => { if (o.geometry) o.geometry.dispose(); }); for (const b of this.butta) b.dispose(); }
}
void tinta;
