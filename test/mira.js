// Per le prove: camminando da dove si è, c'è un punto da cui il pulsante Azione prende proprio questa cosa o persona?
export function mira(W, e) {
  const q = 8, h = W.hero, s = [Math.round(h.x / q), Math.round(h.y / q)], L = [s], vis = new Set([s.join()]), era = [h.x, h.y, h.dir, h.flip], torna = r => { [h.x, h.y, h.dir, h.flip] = era; W.findTarget(); return r; };
  while (L.length) {
    const [i, j] = L.shift(), x = i * q, y = j * q;
    if (Math.hypot(e.x - x, e.y - y) < 56) { h.x = x; h.y = y; h.face(e.x - x, e.y - y); W.findTarget(); if (W.tg === e) return torna(true); }
    for (const [a, c] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) { const k = [i + a, j + c], n = k.join(); if (!vis.has(n) && W.free(k[0] * q, k[1] * q, h)) { vis.add(n); L.push(k); } }
  }
  return torna(false);
}
