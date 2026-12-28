// Disegna la carta di fondo dell'atlante, quadri/mondo.webp: mare, terre, monti, boschi, fiume e strade. I luoghi li mette il gioco (src/mappamondo.js).
// Posti e strade vengono da src/data/mondo.js: se si spostano, va rifatta. Uso: node tools/mondo.cjs [prova.png] (con il nome di un file salva solo un'anteprima)
const { chromium } = require('playwright'), fs = require('fs'), path = require('path'), radice = path.join(__dirname, '..'), prova = process.argv[2];
(async () => {
  const { LUOGHI, STRADE } = await import(path.join(radice, 'src/data/mondo.js')), b = await chromium.launch(), p = await b.newPage();
  const out = await p.evaluate(([LUOGHI, STRADE, prova]) => {
    const K = 1.28, W = 1600, H = 1200, cv = document.createElement('canvas'); cv.width = W * K; cv.height = H * K; const x = cv.getContext('2d'), w = cv.width, hh = cv.height;
    const h = (i, j) => { const n = Math.sin(i * 127.1 + j * 311.7) * 43758.5453; return n - Math.floor(n); };
    const ns = (a, b) => { const i = Math.floor(a), j = Math.floor(b), u = a - i, v = b - j, s = u * u * (3 - 2 * u), t = v * v * (3 - 2 * v); return (h(i, j) * (1 - s) + h(i + 1, j) * s) * (1 - t) + (h(i, j + 1) * (1 - s) + h(i + 1, j + 1) * s) * t; };
    const fb = (a, b) => ns(a, b) * .5 + ns(a * 2, b * 2) * .27 + ns(a * 4, b * 4) * .15 + ns(a * 8, b * 8) * .08, E = (a, b, c, d, r, s) => 1 - Math.hypot((a - c) / r, (b - d) / s);
    // Le terre, poi quello che si toglie: il golfo a ponente, tre laghi, il mare attorno alla macchia bianca
    const terra = (a, b) => Math.max(E(a, b, 880, 560, 640, 520), E(a, b, 1220, 820, 430, 330), E(a, b, 640, 260, 430, 240), E(a, b, 1470, 640, 120, 120) * .9) + (fb(a / 150 + 9, b / 150) - .5) * 1.05
      - Math.max(0, E(a, b, 600, 900, 250, 210)) * .75 - Math.max(0, E(a, b, 790, 300, 95, 52)) * 1.2 - Math.max(0, E(a, b, 500, 652, 74, 42)) * 2.6 - Math.max(0, E(a, b, 990, 968, 62, 32)) * 3 - Math.max(0, E(a, b, 250, 1005, 260, 240)) * 2.4 - Math.max(0, E(a, b, 900, 1130, 170, 90)) * 1.6
      + Math.max(0, E(a, b, 545, 1112, 120, 72)) * 1.9;
    const D = new Float32Array(w * hh); for (let j = 0; j < hh; j++) for (let i = 0; i < w; i++) D[j * w + i] = terra(i / K, j / K);
    const T = (a, b) => D[Math.max(0, Math.min(hh - 1, b * K | 0)) * w + Math.max(0, Math.min(w - 1, a * K | 0))], im = x.createImageData(w, hh);
    for (let j = 0; j < hh; j++) for (let i = 0; i < w; i++) {
      const a = i / K, b = j / K, v = D[j * w + i], g = fb(a / 60, b / 60) - .5, k = (h(i, j) - .5) * 5; let c;
      if (v > .06) {
        const nev = Math.max(0, Math.min(1, (400 - b + g * 200) / 190)), des = Math.max(0, Math.min(1, 1.25 - Math.hypot((a - 1370) / 250, (b - 790) / 210) + g * .6)); c = [232, 212, 164];
        const mix = (q, t) => { c = c.map((z, n) => z + (q[n] - z) * t); }; mix([196, 200, 142], Math.max(0, .55 - des)); mix([238, 240, 240], nev * .85); mix([232, 184, 112], des * .8); mix([150, 116, 76], Math.max(0, 1 - (v - .06) * 7) * .45);
      } else { const o = .06 - v, ond = Math.sin(o * 95) * Math.max(0, 1 - o * 4.5); c = [150 - Math.min(1, o) * 70, 184 - Math.min(1, o) * 62, 180 - Math.min(1, o) * 40].map(z => z + ond * 9); }
      const q = Math.max(0, 60 - Math.min(a, b, W - a, H - b)) * .7; for (let n = 0; n < 3; n++) im.data[(j * w + i) * 4 + n] = c[n] + g * 34 + k - q; im.data[(j * w + i) * 4 + 3] = 255;
    }
    x.putImageData(im, 0, 0); x.fillStyle = '#4a3020'; for (let j = 1; j < hh - 1; j++) for (let i = 1; i < w - 1; i++) { const o = j * w + i; if (D[o] > .06 && (D[o + 1] <= .06 || D[o - 1] <= .06 || D[o + w] <= .06 || D[o - w] <= .06)) x.fillRect(i - 1.1, j - 1.1, 2.8, 2.8); }
    x.setTransform(K, 0, 0, K, 0, 0); x.lineCap = 'round'; x.lineJoin = 'round';
    const P = Object.values(LUOGHI), oc = (a, b, r) => P.some(q => Math.abs(q[1] - a) < 50 + r && b > q[2] - 40 - r && b < q[2] + 42), L = [];
    const semina = (t, cx, cy, rx, ry, n, s, m) => { for (let i = 0; i < n; i++) { const f = h(i, cx + t) * 6.3, r = Math.sqrt(h(cy + t, i)), a = cx + Math.cos(f) * rx * r, b = cy + Math.sin(f) * ry * r; if (T(a, b) > (t ? .1 : .12) && T(a, b - 14) > .08 && !oc(a, b, t ? 0 : 14)) L.push([b, t, a, t ? s : s * (.7 + h(i, i + 3) * .6), m]); } };
    // Monti e boschi: 0 monte, 1 abete
    semina(0, 1080, 260, 130, 110, 46, 30); semina(0, 700, 400, 60, 60, 12, 24); semina(0, 1190, 520, 90, 60, 18, 22); semina(0, 440, 160, 150, 70, 30, 25); semina(0, 880, 180, 100, 60, 22, 23); semina(0, 330, 420, 90, 70, 16, 22); semina(0, 845, 500, 60, 40, 8, 22); semina(0, 1290, 370, 80, 60, 14, 22); semina(0, 1450, 590, 60, 50, 8, 22);
    semina(1, 745, 220, 130, 72, 90, '#5c7a72'); semina(1, 660, 575, 120, 62, 90, '#5f7638'); semina(1, 985, 690, 90, 70, 50, '#6d7a3c'); semina(1, 1210, 900, 90, 80, 44, '#7a7a3a'); semina(1, 420, 610, 70, 50, 30, '#5f7a48'); semina(1, 800, 960, 60, 50, 22, '#6d7a3c'); semina(1, 1360, 500, 70, 50, 24, '#6d7a3c');
    // Il fiume Velo, dai monti al golfo
    const riv = (...p) => { for (const [l, c] of [[8, '#4a5a5a55'], [5.5, '#7db0bc']]) { x.lineWidth = l; x.strokeStyle = c; x.beginPath(); x.moveTo(...p[0]); for (let i = 1; i < p.length; i++) { const [a, b] = p[i - 1], [c2, d] = p[i]; x.quadraticCurveTo(a + (c2 - a) * .5 + 14 * (i % 2 ? 1 : -1), b + (d - b) * .5, c2, d); } x.stroke(); } };
    riv([1060, 340], [1000, 430], [945, 506], [890, 590], [828, 648], [770, 728], [690, 775], [640, 812]);
    x.setLineDash([3, 9]); x.lineWidth = 3; x.strokeStyle = '#7a4a2a'; for (const [a, b] of STRADE) { const p = LUOGHI[a], q = LUOGHI[b]; x.beginPath(); x.moveTo(p[1], p[2]); x.quadraticCurveTo((p[1] + q[1]) / 2 + 14, (p[2] + q[2]) / 2 - 10, q[1], q[2]); x.stroke(); } x.setLineDash([]);
    L.sort((a, b) => a[0] - b[0]); for (const [b, k, a, s] of L) if (!k) {
      const giro = () => { x.beginPath(); x.moveTo(a - s, b); x.lineTo(a - s * .15, b - s * 1.25); x.lineTo(a + s * .12, b - s * 1.05); x.lineTo(a + s, b); }; giro(); x.closePath(); x.fillStyle = b < 340 ? '#f4f2ea' : '#d8bf90'; x.fill();
      x.beginPath(); x.moveTo(a - s * .15, b - s * 1.25); x.lineTo(a + s * .12, b - s * 1.05); x.lineTo(a + s, b); x.lineTo(a + s * .2, b); x.lineTo(a + s * .02, b - s * .6); x.fillStyle = '#8a6a4a88'; x.fill(); x.lineWidth = 1.8; x.strokeStyle = '#4a3020'; giro(); x.stroke();
    } else { x.fillStyle = s; x.strokeStyle = '#33402c'; x.lineWidth = 1.3; x.beginPath(); x.moveTo(a - 7, b); x.lineTo(a, b - 19); x.lineTo(a + 7, b); x.closePath(); x.fill(); x.stroke(); }
    // Rosa dei venti, nel mare a ponente
    const [rx, ry] = [118, 845]; x.strokeStyle = '#4a3020'; x.fillStyle = '#efe0b8'; x.lineWidth = 2; x.beginPath(); x.arc(rx, ry, 38, 0, 7); x.stroke(); for (let i = 0; i < 8; i++) { x.save(); x.translate(rx, ry); x.rotate(i * Math.PI / 4); const l = i % 2 ? 30 : 54; x.beginPath(); x.moveTo(0, -l); x.lineTo(7, -8); x.lineTo(0, 0); x.closePath(); x.fillStyle = '#7a3a2a'; x.fill(); x.stroke(); x.beginPath(); x.moveTo(0, -l); x.lineTo(-7, -8); x.lineTo(0, 0); x.closePath(); x.fillStyle = '#efe0b8'; x.fill(); x.stroke(); x.restore(); }
    x.fillStyle = '#3a2418'; x.font = '700 22px Georgia, serif'; x.textAlign = 'center'; x.fillText('N', rx, ry - 60);
    return cv.toDataURL(prova ? 'image/png' : 'image/webp', .8);
  }, [LUOGHI, STRADE, prova]);
  const f = prova || path.join(radice, 'quadri/mondo.webp'); fs.writeFileSync(f, Buffer.from(out.split(',')[1], 'base64')); console.log(f, fs.statSync(f).size >> 10, 'KB'); await b.close();
})();
