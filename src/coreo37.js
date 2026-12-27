// Coreografia di «Trenta sere». Stesse regole di coreo.js.
import { Audio } from './audio.js';
import { RIS, mattoni } from './coreo.js';
const { dash, charge, quake } = mattoni, LUNA = [.8, .9, 1], CALDO = [1, .8, .42], LATTA = [.62, .66, .74], BIANCO = [1, 1, 1];
Object.assign(RIS, {
  // Trenta luci, una per sera, si accendono intorno e finiscono tutte nel braccio
  async trentaLt(B, u, x, y) {
    const v = u.v, n = 30; B.fx.add(1.7, k => { for (let i = 0; i < n; i++) { const su = Math.min(1, Math.max(0, k * 2.2 - i / n)), giu = Math.max(0, (k - .72) / .28), a = i / n * 6.283 - k * 1.4, R = 58 * (1 - giu); if (su) B.g.r.fx(v.x + Math.cos(a) * R, v.y - 18 + Math.sin(a) * R * .42, 5 + su * 3, i % 5 ? CALDO : LUNA, su); } }, 0, { base: v.y + 60 });
    for (let i = 0; i < 6; i++) { Audio.sfx('text'); await B.w(180); } await charge(B, v, CALDO, .5); v.pose = 'atk'; await dash(B, v, x - 22, y + 4, .16, LATTA); Audio.sfx('smash'); Audio.sfx('crit'); B.g.flash(); quake(B, 3); B.fx.burst(x, y - 14, CALDO, 90, 200, 1, 8, 60); B.fx.burst(x, y - 8, LATTA, 40, 130, .9, 7, 60); B.fx.ring(x, y, BIANCO, 70, .5); await B.w(460);
  },
});
