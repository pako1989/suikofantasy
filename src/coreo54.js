// Coreografia di «Cose spaiate», capitolo 3. Stesse regole di coreo.js.
import { Audio } from './audio.js';
import { COMBO, mattoni } from './coreo.js';
const { charge, quake } = mattoni, FUOCO = [1, .6, .25], VETRO = [.55, .9, 1];
Object.assign(COMBO, {
  // Lui spara da qualche parte. Lei disegna in aria la curva giusta, tre punti; la palla ci passa e arriva
  async verificaNs(B, a, b, x, y) {
    a.pose = 'wind'; b.pose = 'cast'; Audio.sfx('buff'); await charge(B, a, FUOCO, .35); a.pose = 'atk'; Audio.sfx('smash'); B.fx.burst(a.x + 10, a.y - 22, FUOCO, 16, 90, .4, 4, 10); await B.w(260);
    for (let i = 1; i < 4; i++) { const q = i / 4; Audio.sfx('ok'); B.fx.ring(b.x + (x - b.x) * q, b.y - 20 + (y - b.y) * q - Math.sin(q * 3.14) * 40, VETRO, 16, .5); await B.w(150); }
    Audio.sfx('quake'); quake(B, 1.2); B.fx.ring(x, y, VETRO, 60, .5); B.fx.ring(x, y, FUOCO, 90, .6); B.fx.burst(x, y - 14, FUOCO, 34, 150, .6, 5, 14); await B.w(420);
  },
});
