// Quadri illustrati: introduzione e intermezzi fra i capitoli. Ogni quadro è dipinto a bassa risoluzione, a strati, con gli sprite del gioco.
import { Audio } from './audio.js';
import { ui, el, auto } from './ui.js';
import { opts } from './state.js';
import { noise, hash2, clamp, lerp, hex, rng, css } from './util.js';
import { SCENE, RACCONTI } from './data/racconti.js';
let A = null; const foto = new Map();
export const atlante = a => { A = a; };
const tela = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return c; };
// Uno sprite dell'atlante come tela, eventualmente tinto: tinta 'colore', forza 0-1
export function sprite(n, tinta, k = 1) {
  const id = n + (tinta ? tinta + k : ''); if (foto.has(id)) return foto.get(id); const e = A.get(n); if (!e) return null;
  const c = tela(e.w, e.h), x = c.getContext('2d'), im = x.createImageData(e.w, e.h); for (let y = 0; y < e.h; y++) im.data.set(A.c.subarray(((e.y + y) * A.s + e.x) * 4, ((e.y + y) * A.s + e.x + e.w) * 4), y * e.w * 4); x.putImageData(im, 0, 0);
  if (tinta) { x.globalCompositeOperation = 'source-atop'; x.globalAlpha = k; x.fillStyle = tinta; x.fillRect(0, 0, e.w, e.h); } c.ax = e.ax; c.ay = e.ay; foto.set(id, c); return c;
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
  metti(n, X, Y, o = {}) { const c = sprite(n, o.t, o.k ?? 1); if (!c) return this; const x = this.x, s = o.s || 1; x.save(); x.globalAlpha = o.a ?? 1; x.translate(Math.round(X), Math.round(Y)); if (o.f) x.scale(-1, 1); x.imageSmoothingEnabled = s !== 1; x.drawImage(c, Math.round(-c.ax * s), Math.round(-c.ay * s), Math.round(c.width * s), Math.round(c.height * s)); x.restore(); return this; }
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
const misura = () => { const w = innerWidth, h = innerHeight, s = Math.max(1, Math.min(w, h) / 206); return [Math.ceil(w / s), Math.ceil(h / s)]; };
// Mostra un racconto. Si tocca per andare avanti, «Salta» lo chiude. Torna quando è finito.
export let attivo = 0; // mentre si racconta, il mondo sotto non si disegna
export async function racconta(id) {
  if (auto.on) { auto.log?.('RACCONTO', id); return; } const R = RACCONTI[id]; ui.endSay(); Audio.music(R.musica); attivo++;
  const d = el('div', '#quadri', '<canvas></canvas><i class="buio"></i><div class="fascia"><p></p><span class="av hide">▼</span></div><button class="btn win salta">Salta</button>', ui.root), cv = d.querySelector('canvas'), x = cv.getContext('2d'), buio = d.querySelector('.buio'), p = d.querySelector('p'), av = d.querySelector('.av'), attesa = ms => new Promise(r => setTimeout(r, ms));
  let q = null, qi = 0, t0 = 0, via = false, avanti = null, raf; const crea = i => { const [w, h] = misura(); if (cv.width !== w || cv.height !== h) { cv.width = w; cv.height = h; } return new Quadro(R.quadri[i][0], w, h); };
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
  const tutto = async () => { for (qi = 0; qi < R.quadri.length && !via; qi++) { p.textContent = ''; if (qi) { buio.style.opacity = 1; await Promise.race([attesa(520), fine]); if (via) return; } q = crea(qi); t0 = 0; await attesa(40); buio.style.opacity = 0; await Promise.race([attesa(700), fine]); for (const t of R.quadri[qi].slice(1)) { if (via) return; await riga(t); } } };
  await Promise.race([tutto(), fine]); via = true; buio.style.opacity = 1; d.querySelector('.fascia').style.opacity = 0; await attesa(520); cancelAnimationFrame(raf); removeEventListener('resize', gira); removeEventListener('keydown', tasti, true); attivo--; d.remove();
}
// Un quadro piccolo e fermo, per il Diario
export function anteprima(id, w = 206, h = 116) { const c = tela(w, h), q = new Quadro(RACCONTI[id].quadri[0][0], w, h); q.disegna(c.getContext('2d'), 30, .5); return c; }
