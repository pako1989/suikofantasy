// Quadri illustrati: introduzione e intermezzi fra i capitoli. Ogni quadro è dipinto a bassa risoluzione, a strati, con gli sprite del gioco.
import { Audio } from './audio.js';
import { ui, el, auto } from './ui.js';
import { opts } from './state.js';
import { noise, hash2, clamp, lerp, hex, rng, css } from './util.js';
import { SCENE, RACCONTI } from './data/racconti.js';
import { ILLUSTRAZIONI } from './data/illustrazioni.js';
let A = null; const foto = new Map();
export const atlante = a => { A = a; };
const tela = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
// Uno sprite dell'atlante come tela, eventualmente tinto: tinta 'colore', forza 0-1
export function sprite(n, tinta, k = 1) {
  const id = n + (tinta ? tinta + k : ''); if (foto.has(id)) return foto.get(id); const e = A.vivo(n); if (!e) return null; // le persone si disegnano quando servono; in stile anime hanno più punti di un pixel (`c.k`)
  const w = e.tw || e.w, h = e.th || e.h, c = tela(w, h), x = c.getContext('2d'), im = x.createImageData(w, h); for (let y = 0; y < h; y++) im.data.set(A.c.subarray(((e.y + y) * A.s + e.x) * 4, ((e.y + y) * A.s + e.x + w) * 4), y * w * 4); x.putImageData(im, 0, 0);
  if (tinta) { x.globalCompositeOperation = 'source-atop'; x.globalAlpha = k; x.fillStyle = tinta; x.fillRect(0, 0, w, h); } c.k = w / e.w; c.ax = e.ax; c.ay = e.ay; foto.set(id, c); return c;
}
const BAYER = [0, 8, 2, 10, 12, 4, 14, 6, 3, 11, 1, 9, 15, 7, 13, 5].map(v => v / 16 - .47);
// Pennello di uno strato: W e H sono quelle della tela, O è la riga di terra, cx il centro
class Pennello {
  constructor(W, H, O) { this.W = W; this.H = H; this.O = O; this.cx = W / 2; this.c = tela(W, H); this.x = this.c.getContext('2d'); this.x.imageSmoothingEnabled = true; }
  // Cielo a fasce retinate: [quota 0-1, colore]…
  cielo(...S) {
    const { W, O, x } = this, H = this.H, im = x.createImageData(W, H), C = S.map(([k, c]) => [k * O, hex(c)]); const N = 26;
    for (let y = 0; y < H; y++) for (let X = 0; X < W; X++) {
      const q = clamp(Math.floor((y / O) * N + BAYER[(y & 3) * 4 + (X & 3)] * 1.6 + .5) / N) * O; let i = 0; while (i < C.length - 2 && q > C[i + 1][0]) i++; const [a, p] = C[i], [b, r] = C[i + 1], t = clamp((q - a) / (b - a || 1)), o = (y * W + X) * 4; for (let j = 0; j < 3; j++) im.data[o + j] = lerp(p[j], r[j], t); im.data[o + 3] = 255;
    } x.putImageData(im, 0, 0); return this;
  }
  stelle(n = 70, col = '#fff', giu = .7) { const r = rng(5); this.x.fillStyle = col; for (let i = 0; i < n; i++) { this.x.globalAlpha = .25 + r() * .7; this.x.fillRect(r() * this.W | 0, r() * this.O * giu | 0, 1, 1); } this.x.globalAlpha = 1; return this; }
  disco(X, Y, r, col) { const x = this.x; x.fillStyle = col; for (let y = -r; y <= r; y++) { const w = Math.round(Math.sqrt(r * r - y * y)); x.fillRect(X - w | 0, Y + y | 0, w * 2, 1); } return this; }
  alone(X, Y, r, col, a = .5) { const x = this.x, g = x.createRadialGradient(X, Y, 0, X, Y, r), c = hex(col); g.addColorStop(0, css(c, a)); g.addColorStop(.4, css(c, a * .35)); g.addColorStop(1, css(c, 0)); x.globalCompositeOperation = 'lighter'; x.fillStyle = g; x.fillRect(X - r, Y - r, r * 2, r * 2); x.globalCompositeOperation = 'source-over'; return this; }
  nubi(seme, y0, y1, col, soglia = .52, a = .8) { const { W, x } = this, c = hex(col); for (let y = y0 | 0; y < y1; y++) for (let X = 0; X < W; X++) { const v = noise(X / 34 + seme, y / 9) * .6 + noise(X / 13 + seme * 3, y / 5) * .4, f = Math.min(1, (y - y0) / 12, (y1 - y) / 12); if (v * f > soglia + BAYER[(y & 3) * 4 + (X & 3)] * .06) { x.fillStyle = css(c, a * (v > soglia + .1 ? 1 : .6)); x.fillRect(X, y, 1, 1); } } return this; }
  // Profilo di colline o montagne. f(X) dà la quota sopra la terra; col2 è il colore di cresta (neve o luce)
  profilo(f, col, col2, cresta = 2) { const { W, H, O, x } = this; for (let X = 0; X < W; X++) { const y = Math.round(O - f(X - this.cx, X)); x.fillStyle = col; x.fillRect(X, y, 1, H - y); if (col2) { x.fillStyle = col2; x.fillRect(X, y, 1, cresta + (cresta > 2 ? hash2(X, 3) * cresta : 0)); } } return this; }
  monti(seme, base, amp, passo, col, col2, cresta) { return this.profilo(X => base + amp * (1 - Math.abs(noise(X / passo + seme, seme) * 2 - 1)) + 4 * noise(X / 7 + seme, 1), col, col2, cresta); }
  colli(seme, base, amp, passo, col, col2, cresta) { return this.profilo(X => base + amp * noise(X / passo + seme, seme) + 1.5 * noise(X / 5, seme), col, col2, cresta); }
  terra(col, col2, seme = 1) { const { W, H, O, x } = this, a = hex(col), b = hex(col2); for (let y = O; y < H; y++) for (let X = 0; X < W; X++) { const v = noise(X / 11 + seme, y / 4) * .7 + hash2(X, y) * .3, k = 1 - (y - O) / (H - O) * .45; x.fillStyle = css((v > .52 ? b : a).map(q => q * k)); x.fillRect(X, y, 1, 1); } return this; }
  // Sprite con i piedi in (X, Y). o: s scala, t tinta, k forza, f specchiato, a trasparenza
  metti(n, X, Y, o = {}) { const c = sprite(n, o.t, o.k ?? 1); if (!c) return this; const x = this.x, s = o.s || 1, w = c.width / c.k, h = c.height / c.k; x.save(); x.globalAlpha = o.a ?? 1; x.translate(Math.round(X), Math.round(Y)); if (o.f) x.scale(-1, 1); x.imageSmoothingEnabled = s !== 1 || c.k !== 1; x.imageSmoothingQuality = 'high'; x.drawImage(c, Math.round(-c.ax * s), Math.round(-c.ay * s), Math.round(w * s), Math.round(h * s)); x.restore(); return this; }
  riq(X, Y, w, h, col, a = 1) { this.x.globalAlpha = a; this.x.fillStyle = col; this.x.fillRect(Math.round(X), Math.round(Y), Math.round(w), Math.round(h)); this.x.globalAlpha = 1; return this; }
  // Finestrelle accese sparse in un rettangolo
  luci(X, Y, w, h, n, col, seme = 1) { const r = rng(seme); for (let i = 0; i < n; i++) this.riq(X + r() * w, Y + r() * h, 1 + (r() > .6), 1 + (r() > .4), col, .6 + r() * .4); return this; }
}
// Cose che si muovono: neve, brace, lucciole, fumo, bagliori
class Vivo {
  constructor(x, W, H, O) { Object.assign(this, { x, W, H, O, cx: W / 2 }); }
  part(kind, n, t, col, o = {}) {
    const { x, W, H } = this; x.fillStyle = col; for (let i = 0; i < n; i++) {
      const a = hash2(i, 1), b = hash2(i, 2), v = .5 + hash2(i, 3), w = Math.sin(t * v + i); let X, Y, k = 1, s = 1;
      if (kind === 'neve') { X = a * W + t * 7 * v + w * 5; Y = b * H + t * 17 * v; s = v > 1.1 ? 2 : 1; k = .8; } else if (kind === 'sale') { X = a * W + w * 4; Y = b * H - t * 12 * v; s = v > 1.1 ? 2 : 1; k = .85; } else if (kind === 'brace') { X = a * W + t * 6 + w * 6; Y = b * H - t * 20 * v; k = .5 + .5 * Math.sin(t * 6 * v + i); } else { X = a * W + Math.sin(t * .4 * v + i) * 14; Y = (o.y0 || 0) + b * ((o.y1 || H) - (o.y0 || 0)) + Math.cos(t * .5 * v + i) * 8; k = Math.max(0, Math.sin(t * v + i * 2)); }
      x.globalAlpha = k * (o.a ?? 1); x.fillRect(((X % W) + W) % W | 0, kind === 'luce' ? Y | 0 : ((Y % H) + H) % H | 0, s, s);
    } x.globalAlpha = 1;
  }
  alone(X, Y, r, col, a = .5) { Pennello.prototype.alone.call(this, X, Y, r, col, a); }
  fumo(X, Y, t, col, h = 60, s = 1) { const { x } = this; x.fillStyle = col; for (let i = 0; i < 16; i++) { const k = (t * .06 + i / 16) % 1, r = Math.round((2 + k * 7) * s), px = X + k * k * 26 * s + Math.sin(i * 2 + t * .5) * 3 * k; x.globalAlpha = (1 - k) * .34 * Math.min(1, k * 8); for (let y = -r; y <= r; y++) { const w = Math.round(Math.sqrt(r * r - y * y)); x.fillRect(px - w | 0, Y - k * h + y | 0, w * 2, 1); } } x.globalAlpha = 1; }
  metti(...a) { return Pennello.prototype.metti.call(this, ...a); }
  riq(...a) { return Pennello.prototype.riq.call(this, ...a); }
}
const BORDO = 30;
export class Quadro {
  constructor(id, W, H) { this.W = W; this.H = H; this.O = Math.round(H * (W > H ? .58 : .62)); const s = this.s = SCENE[id]; this.L = s.strati.map(([p, f]) => { const q = new Pennello(W + BORDO * 2, H, this.O); f(q); return [p, q.c]; }); }
  // k va da 0 a 1 lungo la carrellata, t sono i secondi
  disegna(x, t, k) { const pan = (k - .5) * (this.s.corsa ?? 30); x.globalAlpha = 1; for (const [i, [p, c]] of this.L.entries()) { x.drawImage(c, Math.round(-BORDO - pan * p), 0); const f = this.s.vivo?.[i]; if (f) { x.save(); x.translate(Math.round(-pan * p), 0); f(new Vivo(x, this.W, this.H, this.O), t); x.restore(); } } }
}
// Le illustrazioni si scaricano quando servono; se non arrivano resta il quadro a pixel
const lastre = new Map();
const lastra = id => { if (!opts.quadri || !ILLUSTRAZIONI[id]) return null; let l = lastre.get(id); if (!l) { l = new Image(); l.src = `quadri/${id}.webp`; l.pronta = l.decode().then(() => true, () => { lastre.delete(id); return false; }); lastre.set(id, l); } return l; };
const macchie = new Map(); // un punto di luce sfumato per ogni colore
const macchia = col => { let c = macchie.get(col); if (!c) { c = tela(64, 64); const x = c.getContext('2d'), g = x.createRadialGradient(32, 32, 0, 32, 32, 32), h = hex(col); g.addColorStop(0, css(h, 1)); g.addColorStop(.3, css(h, .45)); g.addColorStop(1, css(h, 0)); x.fillStyle = g; x.fillRect(0, 0, 64, 64); macchie.set(col, c); } return c; };
// Un'illustrazione a tutto schermo: la camera scorre piano, le luci respirano e davanti passa l'aria (neve, brace, lucciole, foglie, goccioline)
export class Illustrazione {
  constructor(id, img, W, H, piena) { Object.assign(this, { id, img, W, H, piena, s: ILLUSTRAZIONI[id] }); }
  disegna(x, t, k) {
    const { img, W, s } = this, H = this.H * (this.piena ? 1 : .91), // in basso c'è la fascia del testo: la figura resta sopra
      w = img.naturalWidth, h = img.naturalHeight, [a, b, z0 = 1.06] = s.da || [.35, .4], [c, d, z1 = 1.14] = s.a || [.65, .5], z = lerp(z0, z1, k) + Math.sin(t * .17) * .006, q = Math.max(W / w, H / h) * z, iw = w * q, ih = h * q, X = -clamp(lerp(a, c, k) * iw - W / 2, 0, iw - W), Y = -clamp(lerp(b, d, k) * ih - H * .42, 0, ih - H), u = Math.min(W, H) / 412;
    x.globalCompositeOperation = 'source-over'; x.globalAlpha = 1; x.fillStyle = '#05060c'; x.fillRect(0, 0, W, this.H); x.imageSmoothingQuality = 'high'; x.drawImage(img, X, Y, iw, ih); x.globalCompositeOperation = 'lighter';
    for (const [lx, ly, r, col, f = .3, v = 1.4] of s.luci || []) { const R = r * iw * (1 + Math.sin(t * v + lx * 9) * .06); x.globalAlpha = f * (.72 + Math.sin(t * v * 1.3 + ly * 7) * .2 + Math.sin(t * v * 3.1 + lx * 20) * .08); x.drawImage(macchia(col), X + lx * iw - R, Y + ly * ih - R, R * 2, R * 2); }
    for (const [tipo, n, col, v = 1] of s.aria || []) { if (['neve', 'foglie', 'cenere'].includes(tipo)) x.globalCompositeOperation = 'source-over'; else x.globalCompositeOperation = 'lighter'; const m = macchia(col); for (let i = 0; i < n; i++) this.granello(x, m, tipo, i, t * v, u, X * .5); }
    x.globalAlpha = 1; x.globalCompositeOperation = 'source-over';
  }
  granello(x, m, tipo, i, t, u, X0) {
    const { W, H } = this, a = hash2(i, 1), b = hash2(i, 2), v = .5 + hash2(i, 3), P = hash2(i, 4), w = Math.sin(t * v + i), giro = (q, M) => ((q % M) + M) % M; let X = a * W, Y = b * H, r = 2, k = .8, sx = 1; // P: quanto è vicino
    if (tipo === 'neve') { X += t * 16 * v * u + w * 12 * u; Y += t * (26 + P * 60) * u; r = 2 + P * P * 7; k = .9 - P * .45; } else if (tipo === 'cenere') { X += t * 9 * v * u + w * 18 * u; Y += t * (12 + P * 20) * u; r = 1.6 + P * 3; k = .7; } else if (tipo === 'sale') { X += w * 8 * u; Y -= t * (18 + P * 34) * u; r = 1.8 + P * P * 5; k = .85; } else if (tipo === 'brace') { X += t * 12 * u + w * 16 * u; Y -= t * (30 + P * 50) * u; r = 1.8 + P * 3; k = .55 + .45 * Math.sin(t * 6 * v + i); } else if (tipo === 'foglie') { X += t * 26 * v * u + w * 22 * u; Y += t * (20 + P * 26) * u; r = 3 + P * 3; k = .85; sx = .35 + Math.abs(Math.sin(t * 2 * v + i)) * .65; } else { X += Math.sin(t * .4 * v + i) * 34 * u; Y += Math.cos(t * .5 * v + i) * 24 * u; r = 2.2 + P * 5; k = Math.max(0, Math.sin(t * v + i * 2)) * .9; }
    r *= u * 1.6; x.globalAlpha = clamp(k); x.drawImage(m, giro(X + X0, W + 40) - 20 - r * sx, giro(Y, H + 40) - 20 - r, r * 2 * sx, r * 2);
  }
}
const misura = () => { const w = innerWidth, h = innerHeight, s = Math.max(1, Math.min(w, h) / 206); return [Math.ceil(w / s), Math.ceil(h / s)]; };
// Mostra un racconto. Si tocca per andare avanti, «Salta» lo chiude. Torna quando è finito.
export let attivo = 0; // mentre si racconta, il mondo sotto non si disegna
export async function racconta(id) {
  if (auto.on) { auto.log?.('RACCONTO', id); return; } const R = RACCONTI[id]; ui.endSay(); Audio.music(R.musica); attivo++;
  const d = el('div', '#quadri', '<canvas></canvas><i class="buio"></i><div class="fascia"><p></p><span class="av hide">▼</span></div><button class="btn win salta">Salta</button>', ui.root), cv = d.querySelector('canvas'), x = cv.getContext('2d'), buio = d.querySelector('.buio'), p = d.querySelector('p'), av = d.querySelector('.av'), attesa = ms => new Promise(r => setTimeout(r, ms));
  let q = null, qi = 0, t0 = 0, via = false, avanti = null, raf; const tenda = (w, h) => { if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; } }; for (const [n] of R.quadri) lastra(n);
  const crea = i => { const n = R.quadri[i][0], l = lastra(n), si = !!l?.naturalWidth; cv.classList.toggle('illustrato', si); if (si) { const D = Math.min(devicePixelRatio || 1, opts.q > 1 ? 2 : 1.25), w = Math.round(innerWidth * D), h = Math.round(innerHeight * D); tenda(w, h); return new Illustrazione(n, l, w, h); } const [w, h] = misura(); tenda(w, h); return new Quadro(n, w, h); };
  const giro = t => { raf = requestAnimationFrame(giro); if (!q) return; t0 ||= t; const s = (t - t0) / 1000, k = clamp(s / 22); q.disegna(x, s + 20, k * k * (3 - 2 * k)); }; raf = requestAnimationFrame(giro);
  const gira = () => { if (q) q = crea(qi); }; addEventListener('resize', gira);
  const fine = new Promise(r => { d.querySelector('.salta').onclick = e => { e.stopPropagation(); if (via) return; via = true; Audio.sfx('no'); r(); avanti?.(); }; }); d.onclick = () => avanti?.();
  const tasti = e => { if (e.repeat) return; if (e.code === 'Escape' || e.code === 'KeyX') d.querySelector('.salta').click(); else if (['Enter', 'Space', 'KeyZ'].includes(e.code)) avanti?.(); else return; e.preventDefault(); e.stopPropagation(); }; addEventListener('keydown', tasti, true);
  const vel = [26, 50, 110, 1e6][opts.txt];
  const riga = async t => {
    p.innerHTML = ''; const a = el('span', '', '', p), b = el('span', '', '', p); b.style.visibility = 'hidden'; b.textContent = t; let pronto = false; avanti = () => { pronto = true; };
    const s0 = performance.now(); while (!pronto && !via) { const n = Math.floor((performance.now() - s0) * vel / 1000); a.textContent = t.slice(0, n); b.textContent = t.slice(n); if (n >= t.length) break; await attesa(28); }
    a.textContent = t; b.textContent = ''; if (via) return; av.classList.remove('hide'); await new Promise(r => { avanti = r; }); avanti = null; av.classList.add('hide'); if (!via) Audio.sfx('passo');
  };
  const tutto = async () => { for (qi = 0; qi < R.quadri.length && !via; qi++) { p.textContent = ''; if (qi) { buio.style.opacity = 1; await Promise.race([attesa(520), fine]); if (via) return; } await Promise.race([lastra(R.quadri[qi][0])?.pronta, attesa(4000), fine]); if (via) return; q = crea(qi); t0 = 0; await attesa(40); buio.style.opacity = 0; await Promise.race([attesa(700), fine]); for (const t of R.quadri[qi].slice(1)) { if (via) return; await riga(t); } } };
  await Promise.race([tutto(), fine]); via = true; buio.style.opacity = 1; d.querySelector('.fascia').style.opacity = 0; await attesa(520); cancelAnimationFrame(raf); removeEventListener('resize', gira); removeEventListener('keydown', tasti, true); attivo--; d.remove();
}
// Un quadro piccolo e fermo, per il Diario
export function anteprima(id, w = 206, h = 116) {
  const n = RACCONTI[id].quadri[0][0], c = tela(w, h), l = lastra(n), pixel = () => new Quadro(n, w, h).disegna(c.getContext('2d'), 30, .5); if (!l) { pixel(); return c; }
  l.pronta.then(si => { if (!si) return pixel(); c.width = w * 2; c.height = h * 2; c.classList.add('illustrato'); new Illustrazione(n, l, w * 2, h * 2, true).disegna(c.getContext('2d'), 30, .5); }); return c;
}
