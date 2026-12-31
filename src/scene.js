// Mappa caricata: terreno cotto, oggetti, collisioni, luci, particelle
import { T, rng, TAU } from './util.js';
import { bakeTerrain, BLOCK } from './art/terrain.js';
import { FOOT, LIGHTS } from './art/props.js';
import { ENVS } from './data/envs.js';
import { LOOKS } from './data/looks.js';
import { abito } from './abiti.js';
export class Stage {
  constructor(r, atlas, def) {
    this.r = r; this.A = atlas; this.def = def; const b = def.build(); this.rows = b.rows; this.w = b.rows[0].length; this.h = b.rows.length; this.setEnv(def.env);
    this.legno = b.wood; this.solid = b.rows.map((row, y) => [...row].map((c, x) => BLOCK.has(c) || b.wood.has(x + ',' + y) ? 1 : 0));
    this.props = b.props.map(([k, x, y, o = {}]) => ({ k, x: x * T + T / 2, y: y * T + T, o, ph: (x * 7 + y * 13) % TAU, fade: 1 })); for (const p of this.props) this.foot(p, 1);
    this.water = []; b.rows.forEach((row, y) => { let s = -1; for (let x = 0; x <= row.length; x++) { const wet = '~b'.includes(row[x] || '#') || (row[x] && row[x] !== '#' && row[x] !== ' ' && ['~'].some(c => (b.rows[y][x + 1] === c || b.rows[y][x - 1] === c || b.rows[y + 1]?.[x] === c || b.rows[y - 1]?.[x] === c))); if (wet && s < 0) s = x; if (!wet && s >= 0) { this.water.push([s * T, y * T, (x - s) * T, T]); s = -1; } } });
    this.motes = []; this.seed = rng(7); this.fires = [];
  }
  setEnv(n) { this.envName = n; this.env = ENVS[n]; this.motes = []; }
  free() { this.r.freeTex(this.tex); this.tex = null; this.v3?.getta(); this.v3 = null; }
  // Il terreno 2D si prepara al primo disegno: con la grafica 3D non serve
  terreno() { const t = bakeTerrain(this.rows, this.def.theme); return this.r.makeTex(t.W, t.H, t.C, t.N); }
  foot(p, v) { const f = p.o.nofoot ? [0, 0] : FOOT[p.k] || [1, 1]; p.f = f; if (!f[0]) return; const cx = p.x / T, by = Math.round(p.y / T); const x0 = Math.round(cx - f[0] / 2); for (let y = by - f[1]; y < by; y++) for (let x = x0; x < x0 + f[0]; x++) if (this.solid[y]?.[x] !== undefined && !(v === 0 && BLOCK.has(this.rows[y][x]))) this.solid[y][x] = v; }
  prop(id) { return this.props.find(p => p.o.id === id); }
  swap(id, k) { const p = this.prop(id); if (!p) return; this.foot(p, 0); p.k = k; this.foot(p, 1); }
  addProp(k, x, y, o = {}) { const p = { k, x: x * T + T / 2, y: y * T + T, o, ph: x, fade: 1 }; this.props.push(p); this.foot(p, 1); return p; }
  blocked(x, y) { const a = this.solid[Math.floor(y / T)]; return !a || a[Math.floor(x / T)] !== 0; }
  spr(n, x, y, o = {}) {
    const e = this.A.vivo(n); if (!e) return; const s = o.s || 1, sx = o.sx || s, sy = o.sy || s; const px = o.flip ? x - (e.w - e.ax) * sx : x - e.ax * sx, py = y - e.ay * sy; o.py = e.ay / e.h; this.r.quad(this.A.tex, e.x, e.y, e.tw || e.w, e.th || e.h, px, py, e.w * sx, e.h * sy, o);
  }
  shadow(n, x, y, o = {}) {
    const e = this.A.vivo(n); if (!e) return; const q = e.tw ? e.tw / e.w : 1, k = this.env.shadow || 0; if (o.blob !== 0) { const w = o.blob || 26; const b = this.A.get('ombra'); this.r.quad(this.A.tex, b.x, b.y, b.w, b.h, x - w / 2, y - w / 4 + 1, w, w / 2, { kind: 1, a: .34 * (o.a ?? 1) }); }
    if (k) { const h = e.ay * .5, sk = e.ay * .42, px = o.flip ? x - (e.w - e.ax) : x - e.ax; this.r.quad(this.A.tex, e.x, e.y + e.ay * q, e.w * q, -e.ay * q, px + sk, y - 1, e.w, h, { kind: 1, a: k * (o.a ?? 1), skew: -sk, flip: o.flip }); }
  }
  draw(ents, t, hero) {
    this.A.frame();
    if (this.r.m3) return this.r.m3.stage(this, ents, t, hero);
    const r = this.r, env = this.env; this.tex ||= this.terreno(); const wc = env.amb[0] < .3 ? [.2, .36, .62] : [.26, .56, .74]; for (const [x, y, w, h] of this.water) r.water(x, y, w, h, wc, .04);
    r.quad(this.tex, 0, 0, this.tex.w, this.tex.h, 0, 0, this.tex.w, this.tex.h); this.under?.(r, t);
    const L = []; for (const p of this.props) L.push(p); for (const e of ents) if (!e.hidden) L.push(e); L.sort((a, b) => a.y - b.y);
    for (const p of L) if (p.k) { if (!['lanterna', 'corda', 'torcia', 'cascata'].includes(p.k)) this.shadow('o:' + p.k, p.x, p.y - 2, { blob: Math.min(90, (p.f?.[0] || 1) * 26) }); } else if (p.draw) { } else this.shadow(p.sp || abito(p.look) + ':' + p.fr, p.x, p.y, { flip: p.flip, blob: p.blob || 24, a: p.a ?? 1 });
    for (const p of L) {
      if (p.k) {
        const e = this.A.get('o:' + p.k); if (!e) continue; let a = 1; const tall = e.h > 50; if (tall) for (const h of [hero, this.voce || this.vicina]) if (h && h !== p && p.y > h.y + 2 && Math.abs(h.x - p.x) < e.w * .46 && h.y > p.y - e.h + 12) a = .42; p.fade += (a - p.fade) * .15;
        const sway = /albero|pino|rosa|autunno|erbaAlta/.test(p.k) ? Math.sin(t * 1.1 + p.ph) * 1.7 : /stendardo/.test(p.k) ? Math.sin(t * 2 + p.ph) * 1.1 : 0; const o = { a: p.fade, skew: sway }; if (p.o.burn) { o.tint = [.34, .24, .24]; }
        let y = p.y; if (p.k === 'salvataggio') y -= 6 + Math.sin(t * 2) * 3; if (p.k === 'cascata') { r.water(p.x - 34, p.y - 116, 68, 112, [.62, .86, .98], .22); for (let i = 0; i < 5; i++) r.fx(p.x - 28 + (t * 37 + i * 13) % 56, p.y - 4 - (t * 21 + i * 5) % 10, 9, [.5, .7, .8], .18); }
        else this.spr('o:' + p.k, p.x, y - 2, o);
        const l = LIGHTS[p.k]; if (l && !p.o.burn) { const day = env.sun && env.sun[0] > .6 ? .35 : this.envName === 'festa' && /lampione|lanterna|corda/.test(p.k) ? .5 : 1, fl = /torcia|falo|stufa|forn|brac|cald/.test(p.k) ? .86 + Math.sin(t * 11 + p.ph) * .07 + Math.sin(t * 17.3 + p.ph * 2) * .07 : /crist|stele|grande/.test(p.k) ? .9 + Math.sin(t * 1.4 + p.ph) * .12 : 1; r.light(p.x, p.y - l[3], l[1], l[0], l[2] * fl * day); if (/torcia|falo/.test(p.k)) this.flame(p.x, p.y - l[3] + 3, p.k === 'falo' ? 1.5 : .7, t, p.ph); if (day > .4 && /lampione(?!V)|lanterna|corda/.test(p.k)) r.fx(p.x, p.y - l[3], 26, l[0], .3); }
        if (p.o.burn) { const w = e.w * .36; for (let i = 0; i < 5; i++) this.flame(p.x - w + i * w / 2, p.y - 14 - ((i * 37) % 50), 1.9 + (i % 3) * .4, t + i * 1.7, p.ph + i); r.light(p.x, p.y - 26, 170, [1, .42, .14], 1.15 + Math.sin(t * 9 + p.ph) * .2); }
      } else if (p.draw) p.draw(this, t); else { const pet = LOOKS[p.look]?.pet; if (pet && !p.d && !p.nopet) this.spr(pet + ':' + (p.fr === 'hit' ? 'hit' : Math.sin(t * 2.4 + 1) > 0 ? 'idle' : 'idle2'), p.x + (p.flip ? 21 : -21), p.y + 3, { flip: p.flip, a: p.a ?? 1, s: LOOKS[p.look].petS || .74, fl: p.fl || 0 }); this.spr(p.sp || abito(p.look) + ':' + p.fr, p.x, p.y - (p.z || 0), { flip: p.flip, a: p.a ?? 1, fl: p.fl || 0, tint: p.tint, rot: p.rot, s: p.s, em: p.em || 0, sx: p.sx, sy: p.sy }); if (p.lit) r.light(p.x, p.y - 20, p.lit[1], p.lit[0], p.lit[2]); }
    }
    for (const f of this.fires) { this.flame(f[0], f[1], f[2], t, f[0]); r.light(f[0], f[1] - 8, 90 * f[2], [1, .45, .16], 1 + Math.sin(t * 10 + f[0]) * .2); }
    this.particles(t);
  }
  flame(x, y, s, t, ph) { const r = this.r; for (let i = 0; i < 6; i++) { const k = ((t * 1.5 + i / 6 + ph) % 1), w = Math.sin(t * 5 + i * 2 + ph) * 2.5 * s * k; r.fx(x + w + (i % 3 - 1) * 2.4 * s, y - k * 20 * s, (8 - k * 6) * s, [1, .5 - k * .32, .12], (1 - k) * .55); } }
  particles(t) {
    const r = this.r, kind = this.env.parts; if (!kind) return; const W = r.vw + 40, H = r.vh + 40, N = { foglie: 16, polline: 34, lucciole: 30, brace: 60, polvere: 30, eco: 40, neve: 90, sospesa: 90, bufera: 100, pioggia: 150, pioggiaSu: 150 }[kind], S0 = this.seed; const n = Math.round(N * Math.min(1.6, W * H / 90000));
    while (this.motes.length < n) this.motes.push([S0() * W, S0() * H, S0() * TAU, .5 + S0()]); const wrap = (v, m) => ((v % m) + m) % m;
    for (const [a, b, ph, s] of this.motes) {
      let x = a, y = b, sz = 2.4, c = [1, 1, .8], al = .5; const w = Math.sin(t * s + ph);
      if (kind === 'foglie') { x += t * 14 * s + w * 10; y += t * 11 * s; sz = 2.6; c = [.95, .75, .35]; al = .5; } if (kind === 'polline') { x += t * 5 * s + w * 8; y += -t * 3 * s + Math.cos(t * .7 + ph) * 6; al = .3 + w * .25; c = [1, .95, .65]; } if (kind === 'lucciole') { x += Math.sin(t * .5 * s + ph) * 26; y += Math.cos(t * .4 * s + ph * 2) * 18; al = Math.max(0, Math.sin(t * 1.3 * s + ph * 3)) * .85; c = [.75, 1, .4]; sz = 4.5; }
      if (kind === 'brace') { x += Math.sin(t * s + ph) * 14 + t * 10; y -= t * 32 * s; c = [1, .45, .12]; sz = 2.6 * s + 1; al = .85; } if (kind === 'polvere') { x += t * 3 * s; y += w * 9 - t * 2; c = [.8, .8, 1]; al = .18 + w * .1; } if (kind === 'eco') { y -= t * 8 * s; x += w * 7; c = s > 1 ? [.7, .5, 1] : [.4, 1, .9]; al = .3 + w * .28; sz = 2.8; }
      if (kind === 'sospesa') { x += Math.sin(t * .35 + ph) * 8; y += Math.sin(t * .5 + ph * 3) * 6; sz = 1.6 + s * 1.2; c = [.9, .96, 1]; al = .5 + Math.sin(t * 1.1 + ph * 5) * .3; } if (kind === 'neve') { x += t * 9 * s + w * 9; y += t * 30 * s; sz = 1.3 + s * 1.1; c = [.95, .98, 1]; al = .62; } if (kind === 'bufera') { const f = ph > 5; x += t * (f ? 22 : 74) * s; y += f ? -t * 26 * s : t * 38 * s; sz = 1.4 + s; c = f ? [1, .45, .15] : [.95, .97, 1]; al = f ? .8 : .6; }
      if (kind === 'pioggia' || kind === 'pioggiaSu') { const su = kind === 'pioggiaSu' ? -.4 : 1; x -= t * 130 * s * su; y += t * 330 * s * su; const X = r.cx - 20 + wrap(x - r.cx, W), Y = r.cy - 20 + wrap(y - r.cy, H); for (let i = 0; i < 4; i++) r.fx(X + i * 1.3, Y - i * 3.2, 1.8, [.7, .82, 1], .5 - i * .1); continue; }
      r.fx(r.cx - 20 + wrap(x - r.cx, W), r.cy - 20 + wrap(y - r.cy, H), sz, c, Math.max(0, al));
    }
  }
}
