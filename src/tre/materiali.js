// Materiali del mondo 3D: trame a pixel in scala di grigi, colorate dai vertici.
// Così tutta la scena ferma si disegna con una chiamata per trama.
import * as THREE from '../vendor/three.js';
import { noise, hash2, hex } from '../util.js';
export const lin = c => new THREE.Color().setRGB(c[0] / 255, c[1] / 255, c[2] / 255, THREE.SRGBColorSpace);
const colors = new Map(); export const tinta = c => { let q = colors.get(c); if (!q) colors.set(c, q = lin(hex(c))); return q; };
// Valori condivisi da tutti gli shader
export const U = { tempo: { value: 0 }, eroe: { value: new THREE.Vector4(0, 0, 0, 0) }, voce: { value: new THREE.Vector4(0, 0, 0, 0) }, nubi: { value: 0 }, lumi: { value: 0 }, notte: { value: 0 }, sole: { value: new THREE.Vector3(-.52, .74, .36) }, soleC: { value: new THREE.Color(0, 0, 0) }, cielo: { value: new THREE.Color(0, 0, 0) }, piove: { value: 0 } };
// Cerchi delle gocce: un punto a caso per casella, un cerchio che si allarga e svanisce. Serve al terreno e all'acqua
export const GOCCE = 'float gc(vec2 q, float t, float s){ vec2 i = floor(q), f = fract(q); float a = fract(sin(dot(i + s, vec2(41.3, 289.1))) * 43758.5), k = fract(t * .9 + a); vec2 o = .3 + .4 * vec2(fract(a * 17.3 + floor(t * .9 + a) * .37), fract(a * 91.7 + floor(t * .9 + a) * .61)); return step(abs(length((f - o) * vec2(1., 1.25)) - k * .3), .028) * (1. - k); }';
const S = 48;
const TRAME = {
  tegole: (i, j) => { const r = j / 6 | 0, a = (i + (r & 1) * 4) % 8, b = j % 6; if (a === 0 || b > 4.4 - Math.abs(a - 4) * .3) return -.42; return (hash2((i + (r & 1) * 4) % S >> 3, r + 40) - .5) * .34 + (b === 0 ? .14 : 0); },
  pietra: (i, j) => { const r = j / 8 | 0, k = i + (r & 1) * 6, a = k % 12, b = j % 8; if (!a || !b) return -.4; return (hash2(k % S / 12 | 0, r + 9) - .5) * .34 + (b === 1 ? .15 : 0); },
  mattoni: (i, j) => { const r = j / 6 | 0, k = i + (r & 1) * 6, a = k % 12, b = j % 6; if (!a || !b) return -.3; return (hash2(k % S / 12 | 0, r + 31) - .5) * .28 + (b === 1 ? .1 : 0); },
  blocchi: (i, j) => { const r = j / 12 | 0, k = i + (r & 1) * 12, a = k % 24, b = j % 12; if (!a || !b) return -.36; return (hash2(k % S / 24 | 0, r + 3) - .5) * .2 + (b === 1 || a === 1 ? .13 : 0) + (noise(i * .3, j * .3) - .5) * .12; },
  legno: (i, j) => i % 8 === 0 ? -.32 : Math.sin(i * .9 + noise(i * .4, j * .12) * 6) * .12 + (hash2(i >> 3, 5) - .5) * .16,
  muro: (i, j) => (noise(i * .3, j * .3) - .5) * .16,
  roccia: (i, j) => { const s = noise(i / 7, j / 13) * .6 + noise(i / 3.2, j / 4) * .4; return (Math.round(s * 5) / 5 - .5) * .75 - (j % 15 < 2 && s < .5 ? .22 : 0); },
  erba: (i, j) => (Math.round((noise(i / 5, j / 5) * .7 + hash2(i, j) * .4) * 4) / 4 - .5) * .4,
  liscio: () => 0,
};
function trama(k) {
  const d = new Uint8Array(S * S * 4); for (let j = 0; j < S; j++) for (let i = 0; i < S; i++) { const v = Math.max(.18, Math.min(1, .8 * (1 + TRAME[k](i, S - 1 - j) + (k === 'liscio' ? 0 : (hash2(i, j) - .5) * .09)))), o = (j * S + i) * 4; d[o] = v * 255; d[o + 1] = v * 252; d[o + 2] = Math.min(255, v * 255 + (1 - v) * 26); d[o + 3] = 255; }
  const t = new THREE.DataTexture(d, S, S); t.wrapS = t.wrapT = THREE.RepeatWrapping; t.colorSpace = THREE.SRGBColorSpace; t.magFilter = THREE.NearestFilter; t.minFilter = THREE.LinearMipmapLinearFilter; t.generateMipmaps = true; t.anisotropy = 4; t.repeat.set(.5, .5); t.needsUpdate = true; return t;
}
// Aggiunge a un materiale: apertura attorno al protagonista coperto e a chi sta parlando, ombre di nuvole
const RUMORE = 'float hh(vec2 p){ p=fract(p*vec2(.1031,.1130)); p+=dot(p,p.yx+33.33); return fract((p.x+p.y)*p.x*7.13+p.y*3.1); } float nn(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(hh(i),hh(i+vec2(1,0)),f.x),mix(hh(i+vec2(0,1)),hh(i+vec2(1,1)),f.x),f.y); }';
const APRE = 'bool copre(vec4 q, vec3 p) { if (q.w <= 0. || p.z >= q.z - .45) return false; float d = length((-p.xy / p.z - q.xy / q.z) * vec2(1., .8)) * q.z; vec2 g = floor(mod(gl_FragCoord.xy / 2., 2.)); return d < (.78 + .3 * (g.x == g.y ? 0. : 1.)) * q.w; }\n';
export function vesti(m, { apri, extra, uni = {}, vert = '', vmain = '', frag = '', norm = '', em = '', fine = '' } = {}) {
  m.onBeforeCompile = s => {
    Object.assign(s.uniforms, { uT: U.tempo, uEroe: U.eroe, uVoce: U.voce, uNubi: U.nubi, uLumi: U.lumi, uNotte: U.notte, uPiove: U.piove, uCielo: U.cielo }, uni);
    s.vertexShader = 'varying vec3 vMondo;\n' + vert + '\n' + s.vertexShader.replace('#include <project_vertex>', vmain + '\n#include <project_vertex>\nvMondo = (modelMatrix * vec4(transformed, 1.)).xyz;');
    s.fragmentShader = 'varying vec3 vMondo; uniform float uT, uNubi, uLumi, uNotte, uPiove; uniform vec3 uCielo; uniform vec4 uEroe, uVoce;\n' + APRE + RUMORE + '\n' + frag + '\n' + s.fragmentShader
      .replace('#include <clipping_planes_fragment>', '#include <clipping_planes_fragment>\n' + (apri ? 'if (copre(uEroe, vViewPosition) || copre(uVoce, vViewPosition)) discard;' : ''))
      .replace('#include <normal_fragment_maps>', '#include <normal_fragment_maps>\n' + norm)
      .replace('#include <emissivemap_fragment>', '#include <emissivemap_fragment>\n' + em)
      .replace('#include <opaque_fragment>', 'if (uNubi > 0.) { vec2 cn = vMondo.xz / 7. + uT * vec2(.05, .02); outgoingLight *= 1. - uNubi * .42 * (1. - smoothstep(.36, .62, nn(cn) * .6 + nn(cn * 2.1 + 7.) * .4)); }\n' + fine + '\n#include <opaque_fragment>');
  }; m.customProgramCacheKey = () => (extra || '') + (apri ? 'a' : '') + frag.length + norm.length + em.length + fine.length + vmain.length; return m;
}
// Ombra di contatto: pareti, case e arredi si scuriscono verso terra, così non sembrano appoggiati. Le facce rivolte in alto no
const PIEDE = 'outgoingLight *= 1. - .42 * (1. - smoothstep(0., .75, vMondo.y)) * (1. - max(0., dot(normal, (viewMatrix * vec4(0., 1., 0., 0.)).xyz)));';
const mats = new Map();
// tipo: una trama, oppure 'vetro' (finestre), 'luce' (sempre accesa), 'gemma' (cristalli)
export function materiale(k) {
  let m = mats.get(k); if (m) return m;
  if (TRAME[k]) m = vesti(new THREE.MeshLambertMaterial({ map: trama(k), vertexColors: true }), { apri: 1, extra: 'trama', fine: PIEDE });
  else m = vesti(new THREE.MeshLambertMaterial({ vertexColors: true }), { apri: 1, extra: k, em: { vetro: 'totalEmissiveRadiance += diffuseColor.rgb * mix(.35, 1.9, uNotte);', luce: 'totalEmissiveRadiance += diffuseColor.rgb * 2.6;', gemma: 'totalEmissiveRadiance += diffuseColor.rgb * (.55 + .12 * sin(uT * 1.4 + vMondo.x));' }[k] });
  m.userData.senzaOmbra = k === 'luce'; mats.set(k, m); return m;
}
