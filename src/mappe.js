// Le mappe del Diario: la carta della Marca e, luogo per luogo, la pianta disegnata dagli ambienti del gioco.
import { S } from './state.js';
import { el, esc } from './ui.js';
import { sprite } from './quadri.js';
import { bakeTerrain } from './art/terrain.js';
import { Stage } from './scene.js';
import { MAPS } from './data/maps.js';
import { STORY } from './data/story.js';
import { mondo } from './data/diario.js';
import { LUOGHI, STRADE, DOVE, ambienti, nomeLuogo } from './data/mappe.js';
import { T, noise, hash2, clamp, rng } from './util.js';
const INK = [74, 52, 34], CARTA = [238, 219, 176], tela = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
// Porta un disegno sui toni dell'inchiostro. k: quanto colore resta
function seppia(c, k = .4) { const x = c.getContext('2d'), im = x.getImageData(0, 0, c.width, c.height), d = im.data; for (let i = 0; i < d.length; i += 4) { if (!d[i + 3]) continue; const L = Math.pow((d[i] * .3 + d[i + 1] * .55 + d[i + 2] * .15) / 255, .72); for (let j = 0; j < 3; j++) d[i + j] = d[i + j] * k + (INK[j] + (CARTA[j] - INK[j]) * L) * (1 - k); } x.putImageData(im, 0, 0); return c; }
const timbri = new Map(); function timbro(n) { if (!timbri.has(n)) { const s = sprite('o:' + n), c = tela(s.width, s.height); c.getContext('2d').drawImage(s, 0, 0); c.ax = s.ax; c.ay = s.ay; timbri.set(n, seppia(c, .55)); } return timbri.get(n); }
// --- La carta della Marca ---
const W = 1000, H = 1240, COSTA = [[1010, 560], [960, 600], [975, 680], [930, 745], [950, 830], [890, 930], [905, 1010], [800, 1090], [700, 1120], [600, 1165], [470, 1150], [350, 1180], [200, 1130], [90, 1150], [-20, 1100]];
let base = null;
function fondo() {
  if (base) return base; const c = tela(W, H), x = c.getContext('2d'), r = rng(9), im = x.createImageData(W / 2, H / 2), p = tela(W / 2, H / 2);
  for (let Y = 0; Y < H / 2; Y++) for (let X = 0; X < W / 2; X++) { const v = noise(X / 40, Y / 40) * .5 + noise(X / 9, Y / 9) * .3 + hash2(X, Y) * .2, b = Math.min(X, Y, W / 2 - X, H / 2 - Y), q = .86 + v * .2 - Math.max(0, 1 - b / 38) * (.16 + noise(X / 12, Y / 12) * .16), i = (Y * W / 2 + X) * 4; im.data[i] = 240 * q; im.data[i + 1] = 221 * q; im.data[i + 2] = 180 * q; im.data[i + 3] = 255; }
  p.getContext('2d').putImageData(im, 0, 0); x.drawImage(p, 0, 0, W, H);
  // mare e costa
  const riva = () => { x.beginPath(); x.moveTo(W + 40, COSTA[0][1]); for (let i = 0; i < COSTA.length - 1; i++) { const [a, b] = COSTA[i], [e, f] = COSTA[i + 1]; for (let k = 0; k < 8; k++) { const t = k / 8, n = (noise(i * 3 + t * 3, 5) - .5) * 34; x.lineTo(a + (e - a) * t + n * .6, b + (f - b) * t + n); } } x.lineTo(-40, 1100); };
  x.save(); riva(); x.lineTo(-40, H + 40); x.lineTo(W + 40, H + 40); x.closePath(); x.fillStyle = 'rgba(96,142,140,.42)'; x.fill(); x.clip(); x.strokeStyle = 'rgba(50,80,84,.4)'; x.lineWidth = 2; for (let i = 0; i < 80; i++) { const X = r() * W, Y = 560 + r() * 680; x.beginPath(); x.arc(X, Y, 9, 3.5, 5.9); x.stroke(); } x.restore();
  for (const [w, a] of [[22, .08], [12, .12], [4, .9]]) { riva(); x.strokeStyle = `rgba(74,52,34,${a})`; x.lineWidth = w; x.lineJoin = 'round'; x.stroke(); }
  // terre dei due vicini, a tinta leggera
  for (const [X, Y, col] of [[60, 470, '170,60,40'], [960, 440, '50,120,80']]) { const g = x.createRadialGradient(X, Y, 60, X, Y, 330); g.addColorStop(0, `rgba(${col},.26)`); g.addColorStop(1, `rgba(${col},0)`); x.fillStyle = g; x.fillRect(0, 0, W, H); }
  // fiume e lago
  const fiume = (P, w) => { for (const [k, col] of [[w + 4, 'rgba(74,52,34,.75)'], [w, '#9dbab0']]) { x.beginPath(); x.moveTo(...P[0]); for (let i = 1; i < P.length - 1; i++) x.quadraticCurveTo(...P[i], (P[i][0] + P[i + 1][0]) / 2, (P[i][1] + P[i + 1][1]) / 2); x.lineTo(...P.at(-1)); x.strokeStyle = col; x.lineWidth = k; x.lineCap = 'round'; x.stroke(); } };
  fiume([[455, 560], [430, 660], [490, 720], [450, 830], [510, 900], [530, 1000], [600, 1060], [606, 1158]], 11);
  for (const [k, col] of [[4, 'rgba(74,52,34,.8)'], [0, '#9dbab0']]) { x.beginPath(); for (let i = 0; i < 40; i++) { const a = i / 40 * 6.283, n = .86 + noise(Math.cos(a) * 2 + 9, Math.sin(a) * 2 + 9) * .34; x[i ? 'lineTo' : 'moveTo'](500 + Math.cos(a) * (112 * n + k), 205 + Math.sin(a) * (66 * n + k)); } x.closePath(); x.fillStyle = col; x.fill(); }
  // monti, colline e boschi a penna
  const monte = (X, Y, s) => { x.beginPath(); x.moveTo(X - s, Y); x.lineTo(X - s * .2, Y - s * 1.15); x.lineTo(X, Y - s * 1.3); x.lineTo(X + s, Y); x.closePath(); x.fillStyle = '#ead6a8'; x.fill(); x.beginPath(); x.moveTo(X, Y - s * 1.3); x.lineTo(X + s, Y); x.lineTo(X + s * .25, Y); x.lineTo(X + s * .1, Y - s * .6); x.closePath(); x.fillStyle = 'rgba(110,82,54,.5)'; x.fill(); x.beginPath(); x.moveTo(X - s, Y); x.lineTo(X - s * .2, Y - s * 1.15); x.lineTo(X, Y - s * 1.3); x.lineTo(X + s, Y); x.strokeStyle = 'rgba(74,52,34,.85)'; x.lineWidth = 2.4; x.stroke(); };
  const M = []; for (let i = 0; i < 26; i++) M.push([190 + i * 25 + r() * 14, 335 + Math.sin(i * .7) * 16 + (i % 2) * 30 + r() * 10, 20 + r() * 15]); for (let i = 0; i < 9; i++) M.push([170 + r() * 160, 200 + r() * 70, 17 + r() * 12]); for (let i = 0; i < 7; i++) M.push([620 + r() * 130, 770 + r() * 50, 14 + r() * 9]); for (let i = 0; i < 5; i++) M.push([420 + r() * 130, 545 + r() * 30, 14 + r() * 8]); M.sort((a, b) => a[1] - b[1]).forEach(m => { if (Math.hypot(m[0] - 510, m[1] - 380) > 34) monte(...m); });
  x.strokeStyle = 'rgba(74,52,34,.55)'; x.lineWidth = 2; for (let i = 0; i < 40; i++) { const X = 60 + r() * 860, Y = 560 + r() * 520; if (x.isPointInPath && Y > 1060 - Math.abs(X - 300) * .1) continue; x.beginPath(); x.arc(X, Y, 10 + r() * 8, 3.6, 5.8); x.stroke(); }
  const pianta = (X, Y) => { x.fillStyle = 'rgba(96,110,66,.75)'; x.beginPath(); x.arc(X, Y - 9, 7, 0, 7); x.fill(); x.strokeStyle = 'rgba(74,52,34,.8)'; x.lineWidth = 1.6; x.stroke(); x.beginPath(); x.moveTo(X, Y - 2); x.lineTo(X, Y + 4); x.stroke(); }; const P = []; for (let i = 0; i < 34; i++) P.push([270 + r() * 150, 890 + r() * 90]); for (let i = 0; i < 24; i++) P.push([395 + r() * 150, 440 + r() * 80]); P.sort((a, b) => a[1] - b[1]).forEach(q => pianta(...q));
  const scrivi = (t, X, Y, s, col, sp = 0) => { x.font = `italic ${s}px "Palatino Linotype",Palatino,"Noto Serif",Georgia,serif`; x.textAlign = 'center'; x.letterSpacing = sp + 'px'; x.lineWidth = 7; x.strokeStyle = 'rgba(238,219,176,.75)'; x.strokeText(t, X, Y); x.fillStyle = col; x.fillText(t, X, Y); x.letterSpacing = '0px'; };
  scrivi('Impero', 150, 640, 40, '#8a3426', 4); scrivi('di Kharsa', 150, 684, 40, '#8a3426', 4); scrivi('Lega', 850, 556, 40, '#2f6844', 4); scrivi('di Valmora', 850, 600, 40, '#2f6844', 4); scrivi('La Marca', 200, 1040, 58, '#4a3422', 8); scrivi('verso le Secche', 500, 1196, 26, '#3c5c5c', 3);
  // rosa dei venti e cornice
  x.save(); x.translate(890, 1140); for (let i = 0; i < 8; i++) { x.rotate(Math.PI / 4); const L = i % 2 ? 58 : 30; x.beginPath(); x.moveTo(0, -L); x.lineTo(9, -9); x.lineTo(0, 0); x.closePath(); x.fillStyle = 'rgba(74,52,34,.9)'; x.fill(); x.beginPath(); x.moveTo(0, -L); x.lineTo(-9, -9); x.lineTo(0, 0); x.closePath(); x.fillStyle = 'rgba(190,150,100,.9)'; x.fill(); } x.restore(); scrivi('N', 890, 1074, 28, '#4a3422');
  x.strokeStyle = 'rgba(74,52,34,.7)'; x.lineWidth = 3; x.strokeRect(22, 22, W - 44, H - 44); x.lineWidth = 1.4; x.strokeRect(30, 30, W - 60, H - 60); return base = c;
}
export const visitati = () => LUOGHI.filter(l => ambienti(l[0]).length);
export function carta() {
  const c = tela(W, H), x = c.getContext('2d'), V = visitati(), ha = Object.fromEntries(V.map(l => [l[0], l])); x.drawImage(fondo(), 0, 0);
  x.strokeStyle = '#a5402c'; x.lineWidth = 5; x.lineCap = 'round'; x.setLineDash([3, 13]); for (const [a, b, lungo] of STRADE) if (ha[a] && ha[b]) { const [, X, Y] = ha[a], [, U, Z] = ha[b], k = lungo ? 60 : 16; x.beginPath(); x.moveTo(X, Y); x.quadraticCurveTo((X + U) / 2 + (Z - Y) / 100 * k * .4, (Y + Z) / 2 - (U - X) / 100 * k * .4, U, Z); x.stroke(); } x.setLineDash([]);
  for (const [, X, Y, d, s] of [...V].sort((a, b) => a[2] - b[2])) { const t = timbro(d), k = s * .82; x.fillStyle = 'rgba(74,52,34,.28)'; x.beginPath(); x.ellipse(X, Y, t.width * k * .5 + 4, 9, 0, 0, 7); x.fill(); x.imageSmoothingQuality = 'high'; x.drawImage(t, X - t.ax * k, Y - t.ay * k, t.width * k, t.height * k); }
  return c;
}
// --- La pianta di un ambiente ---
const NASCOSTI = p => p.k === 'foglio' || /^forziere/.test(p.k), fatte = new Map(), finto = a => ({ createTex() {}, freeTex() {}, a });
// L'ambiente com'è adesso, senza toccare quello in cui si sta giocando
function scena(m, g) { if (g.world.map === m && g.world.stage) return g.world.stage; const st = new Stage(finto(), g.atlas, MAPS[m]); if (MAPS[m].save) st.addProp('salvataggio', ...MAPS[m].save); try { STORY.dress?.(m, { stage: st, ents: [], map: m }); } catch (e) { console.warn(e); } return st; }
function terreno(m, st) {
  if (fatte.has(m)) return fatte.get(m); const t = bakeTerrain(st.rows, MAPS[m].theme), c = tela(t.W, t.H), x = c.getContext('2d'), im = new ImageData(t.C, t.W, t.H), d = im.data;
  for (let y = 0; y < t.H; y++) for (let X = 0; X < t.W; X++) { const i = (y * t.W + X) * 4, q = st.rows[y / T | 0][X / T | 0]; if (q === ' ') { d[i + 3] = 0; continue; } if (d[i + 3] < 250) { const a = d[i + 3] / 255, w = y % 9 === 0 && noise(X / 9, y) > .5 ? 1.12 : 1; d[i] = d[i] * a + 104 * w * (1 - a); d[i + 1] = d[i + 1] * a + 150 * w * (1 - a); d[i + 2] = d[i + 2] * a + 160 * w * (1 - a); d[i + 3] = 255; } }
  x.putImageData(im, 0, 0); if (fatte.size > 3) fatte.delete(fatte.keys().next().value); fatte.set(m, c); return c;
}
export function pianta(m, g) {
  const st = scena(m, g), b = terreno(m, st), c = tela(b.width, b.height), x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(b, 0, 0);
  for (const p of [...st.props].sort((a, q) => a.y - q.y)) { if (NASCOSTI(p) || p.k === 'salvataggio') continue; const s = sprite('o:' + p.k); if (!s) continue; const X = Math.round(p.x - s.ax), Y = Math.round(p.y - 2 - s.ay); x.drawImage(s, X, Y); if (p.k === 'cascata') for (let i = 0; i < s.width; i += 2) { x.fillStyle = i % 6 ? 'rgba(255,255,255,.5)' : 'rgba(70,120,140,.5)'; for (let k = 0; k < 4; k++) x.fillRect(X + i, Y + hash2(i, k) * 90, 1, 28); } }
  seppia(c, .36); const im = x.getImageData(0, 0, c.width, c.height), d = im.data; // bordi consumati, come su un foglio
  for (let y = 0; y < c.height; y++) for (let X = 0; X < c.width; X++) { const e = Math.min(X, y, c.width - X, c.height - y); if (e > 34) { X = Math.max(X, c.width - 35); continue; } d[(y * c.width + X) * 4 + 3] *= clamp((e - noise(X / 9, y / 9) * 20) / 9); } x.putImageData(im, 0, 0);
  return { c, st };
}
// --- Schermate ---
// Solo geografia: niente nomi sulle uscite, persone, botteghe o cristalli, per non suggerire dove andare.
export function mappe(main, g, { tasto, mostra, stato }) {
  // Una mappa si può ingrandire e scorrere col dito; il primo sguardo cade su di noi, o al centro
  const zoom = (r, f, punto) => { const z = tasto('Ingrandisci', 'btn', () => { const s = f.classList.toggle('grande'); z.textContent = s ? 'Riduci' : 'Ingrandisci'; if (s) { const [a, b] = punto() || [.5, .5]; f.scrollLeft = a * f.scrollWidth - f.clientWidth / 2; f.scrollTop = b * f.scrollHeight - f.clientHeight / 2; } }, r); };
  if (stato.luogo && ambienti(stato.luogo).length) return pagina(stato.luogo, stato.amb); const V = visitati(), qui = DOVE[S.map], n = el('div', 'full naviga', '<h3 class="titolo-mappa">La Marca</h3>', main), f = el('div', 'full foglio-mappa mondo', '', main), dentro = el('div', 'dentro', '', f); dentro.append(carta());
  zoom(n, f, () => { const l = V.find(q => q[0] === qui); return l && [l[1] / 1000, l[2] / 1240]; });
  for (const [id, X, Y, , , l] of V) { const b = tasto(`<span>${esc(nomeLuogo(id))}</span>`, 'pin ' + l + (id === qui ? ' qui' : ''), () => { stato.luogo = id; stato.amb = null; mostra(); }, dentro); b.style.left = X / 10 + '%'; b.style.top = Y / 12.4 + '%'; }
  el('p', 'full nota', `${qui ? `<b class="punto"></b> Siete qui: ${esc(MAPS[S.map].name)}. ` : ''}La carta si riempie con i luoghi già visti. Toccandone uno si apre la sua mappa.`, main);
  function pagina(id, amb) {
    const L = ambienti(id), m = L.includes(amb) ? amb : L.includes(S.map) ? S.map : L[0], v = mondo().find(q => q.id === id), n = el('div', 'full naviga', '', main), h = g.world.hero; tasto('‹ La Marca', 'btn', () => { stato.luogo = null; mostra(); }, n);
    if (L.length > 1) { const r = el('div', 'full schede', '', main); for (const a of L) tasto(esc(MAPS[a].name), a === m ? 'on' : '', () => { stato.amb = a; mostra(); }, r); } else el('h3', 'full titolo-mappa', esc(MAPS[m].name), main);
    const f = el('div', 'full foglio-mappa luogo', '', main), dentro = el('div', 'dentro', '<p class="attesa">Aren srotola la mappa…</p>', f), R = MAPS[m].build().rows, w = R[0].length, a = R.length, io = m === S.map ? [h.x / T / w, h.y / T / a] : null; dentro.style.aspectRatio = `${w}/${a}`; f.style.setProperty('--w', w); zoom(n, f, () => io);
    setTimeout(() => { if (!f.isConnected) return; dentro.innerHTML = ''; dentro.append(pianta(m, g).c); if (io) { const b = el('i', 'segno', '', dentro); b.style.left = io[0] * 100 + '%'; b.style.top = io[1] * 100 + '%'; } }, 30);
    if (v) el('div', 'win full scheda', `<div class="sp"><small>Dal Diario</small>${v.righe.map(t => `<p>${esc(t)}</p>`).join('')}</div>`, main);
  }
}
