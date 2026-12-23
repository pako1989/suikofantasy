// Duelli e battaglie campali: si legge l'intenzione dell'avversario nelle sue parole.
import { T, wait } from './util.js';
import { Stage } from './scene.js';
import { ARENAS } from './data/maps.js';
import { S, stats, diff } from './state.js';
import { ui, el, auto, esc } from './ui.js';
import { Fx } from './fx.js';
import { Audio } from './audio.js';
// 0 batte 1, 1 batte 2, 2 batte 0
export const DUELS = {
  kasimir: { kind: 'duello', arena: 'rovine', music: 'duello', me: ['aren', 'Aren'], foe: ['kasimir', 'Kasimir'], pv: [100, 110], moves: [['Attacca', 'batte la Guardia'], ['Guardia', 'batte il Colpo'], ['Colpo mortale', 'batte l\'Attacco']], order: [0, 1, 2],
    say: [['«La vostra guardia è aperta a sinistra.»', '«Avanzo. Con permesso.»', '«Una lezione di scherma di base, dunque.»'], ['«Fate pure. Io ho tutto il tempo.»', '«Mostratemi cosa insegnano a Forte Falco.»', '«Un Vohl sa aspettare.»'], ['«Chiedo scusa in anticipo.»', '«Finiamola con una stoccata sola.»', '«Questo colpo ha il nome di mio padre.»']] },
  ponte: { kind: 'guerra', arena: 'fuoco', music: 'guerra', me: ['aren', 'Difensori di Ponteluce'], foe: ['soldato', 'Compagnia nera'], pv: [100, 120], moves: [['Carica', 'travolge gli Arcieri'], ['Arcieri', 'colpiscono gli Incendiari'], ['Assalto a fuoco', 'spezza la Carica']], order: [0, 1, 2],
    say: [['I cavalli raspano. Gli ufficiali abbassano le visiere.', 'Tamburi veloci dall\'altra riva. Le lance si allineano.', '«Compagnia, al trotto!» grida qualcuno.'], ['Una fila si inginocchia. Senti il legno degli archi.', 'Silenzio. Poi cento corde che si tendono.', '«Aspettate il segnale. Mirate alto.»'], ['Odore di olio. Piccole luci si accendono nel fumo.', 'Qualcuno passa di mano in mano delle torce.', '«Bruciate tutto quello che si muove.»']] },
};
// Relazione: la mossa m batte la mossa BEAT[m]
const BEAT = { duello: [1, 2, 0], guerra: [1, 2, 0] };
export class Duel {
  constructor(g, id, o = {}) {
    const D = this.D = DUELS[id]; this.g = g; this.o = o; this.stage = new Stage(g.r, g.atlas, ARENAS[D.arena]); this.fx = new Fx(g.r); this.pv = [...D.pv]; this.max = [...D.pv]; this.t = 0; this.shake = 0; const war = D.kind === 'guerra'; const mk = (look, x, y, flip) => ({ look, fr: 'idle', flip, x: x * T, y: y * T, x0: x * T, a: 1, blob: 26, an: Math.random() * 4, fl: 0 });
    this.A = war ? [] : [mk(D.me[0], 6, 8.4, false)]; this.B = war ? [] : [mk(D.foe[0], 10, 8.4, true)]; if (war) { const L = ['minatore', 'contadino', 'brando', 'minatore', 'contadino', 'minatore'], P = S.party.filter(p => p !== 'aren' && p !== 'brando'); [...['aren'], ...P, ...L].slice(0, 9).forEach((k, i) => this.A.push(mk(k, 5.6 - (i / 3 | 0) * 1.1, 6.4 + (i % 3) * 1.7 + (i / 3 | 0) * .3, false))); for (let i = 0; i < 12; i++) this.B.push(mk(['imperiale', 'balestriere', 'magoimp', 'imperiale'][i / 3 | 0], 10.2 + (i / 3 | 0) * 1.05, 6.3 + (i % 3) * 1.7 + (i / 3 | 0) * .3, true)); }
    this.ents = [...this.A, ...this.B]; this.root = el('div', '#duello', '', ui.root); this.dV = el('div', 'vs', '', this.root); this.dF = el('div', 'fr win', '', this.root); this.dB = el('div', '', '', this.root); this.bar();
  }
  bar() { const p = i => Math.max(0, this.pv[i] / this.max[i] * 100); this.dV.innerHTML = [0, 1].map(i => `<div class="win"><b>${esc(i ? this.D.foe[1] : this.D.me[1])}</b><div class="bar ${i ? 'bad' : ''}"><i style="width:${p(i)}%"></i></div></div>`).join(''); }
  w(ms) { return auto.on ? null : wait(ms); }
  async start() {
    Audio.music(this.D.music); await this.g.fade(0, 300); const war = this.D.kind === 'guerra', beat = BEAT[this.D.kind]; let last = -1, spy = 0, hammer = 0, heal = 1, charge = 1, boost = 0; const has = id => S.party.includes(id) || S.roster[id]; let n = 0; let tip = `${war ? 'Leggi i segnali del nemico' : 'Ascolta Kasimir'}: quello che ${war ? 'fa' : 'dice'} rivela la prossima mossa.`;
    while (this.pv[0] > 0 && this.pv[1] > 0) {
      let m = Math.floor(Math.random() * 3); if (m === last && Math.random() < .6) m = (m + 1) % 3; last = m; const line = this.D.say[m][n++ % this.D.say[m].length]; this.dF.innerHTML = (tip ? `<b>${tip}</b>` : '') + line; tip = '';
      const c = auto.on ? (Math.random() < .75 ? beat.indexOf(m) : Math.floor(Math.random() * 3)) : await new Promise(res => { this.dB.innerHTML = ''; if (war) { const O = el('div', 'ord', '', this.dB); const b = (t, f, off) => { const q = el('button', 'btn win', t, O); q.disabled = off; q.onclick = () => { Audio.sfx('ok'); f(); q.disabled = true; }; }; if (has('zaira')) b('Zaira: spia', () => { spy++; this.dF.innerHTML = `<b>Zaira torna dal fumo</b>Stanno preparando: ${this.D.moves[m][0]}.`; }, spy >= 2); if (has('brando')) b('Brando: colpo doppio', () => { boost = 1; hammer = 1; this.dF.innerHTML = '<b>Brando sputa per terra</b>«La prossima la sentono fino alla capitale.»'; }, !!hammer); if (has('nives') && heal) b('Nives: soccorsi', () => { heal = 0; this.pv[0] = Math.min(this.max[0], this.pv[0] + 30); this.bar(); Audio.sfx('heal'); }, !heal); void charge; } const R = el('div', 'tre', '', this.dB); this.D.moves.forEach(([a, d], i) => { const q = el('button', 'win', `${a}<small>${d}</small>`, R); q.onclick = () => { this.dB.innerHTML = ''; res(i); }; }); });
      const r = c === m ? 0 : beat[c] === m ? 1 : -1; await this.clash(r, c, m); const k = stats('aren').lv ? 1 : 1; let a = 0, b = 0; const rnd = () => 18 + Math.random() * 8; if (r > 0) b = rnd() * 1.25 * (boost ? 2 : 1); else if (r < 0) a = rnd(); else { a = 7; b = 9 * (boost ? 2 : 1); } boost = 0; void k; this.pv[0] -= Math.round(a * diff().dmg); this.pv[1] -= Math.round(b); this.bar(); tip = r > 0 ? `${this.D.moves[c][0]} batte ${this.D.moves[m][0]}: colpo pieno!` : r < 0 ? `${this.D.moves[m][0]} batte ${this.D.moves[c][0]}: hai sbagliato lettura.` : 'Stessa mossa: vi colpite a vicenda.'; await this.w(450);
    }
    const win = this.pv[1] <= 0; await this.w(500); await this.g.fade(1, 400); this.root.remove(); this.stage.free(); return win ? 'win' : 'lose';
  }
  async clash(r, c, m) {
    const war = this.D.kind === 'guerra'; const run = (L, d) => L.forEach(e => { e.vx = d; e.pose = 'wind'; }); run(this.A, war ? 55 : 95); run(this.B, war ? -55 : -95); await this.w(war ? 620 : 330); [...this.A, ...this.B].forEach(e => { e.vx = 0; e.pose = 'hit'; }); const X = 8 * T, fxs = ['slash', war ? 'shot' : 'slash', war ? 'fire' : 'smash'];
    const N = war ? 7 : 1; for (let i = 0; i < N; i++) { const y = war ? (6 + Math.random() * 4) * T : 8.2 * T, x = X + (r > 0 ? 1 : r < 0 ? -1 : 0) * (war ? 22 : 10) + (Math.random() - .5) * (war ? 80 : 4); this.fx.play(r >= 0 ? fxs[c] : fxs[m], x, y, war ? 0 : 1); } Audio.sfx(war ? 'smash' : 'crit'); if (war) Audio.sfx('slash'); this.shake = .9; this.stop = .1; const H = r > 0 ? this.B : r < 0 ? this.A : [...this.A, ...this.B]; H.forEach(e => { e.fl = 1; e.pose = 'hurt'; }); if (war) { const L = r >= 0 ? this.B : this.A; const f = r >= 0 ? this.pv[1] / this.max[1] : this.pv[0] / this.max[0]; const live = L.filter(e => !e.gone); if (live.length > Math.ceil(f * L.length * .8) && live.length > 2) live[live.length - 1].gone = 1; } await this.w(420); this.ents.forEach(e => { e.pose = null; e.home = 1; }); await this.w(war ? 420 : 320);
  }
  tap() {} update(dt) { this.t += dt; if (this.stop > 0) { this.stop -= dt; dt *= .06; } this.fx.update(dt); this.shake = Math.max(0, this.shake - dt * 2); for (const e of this.ents) { e.an += dt * 2.6; if (e.vx) e.x += e.vx * dt; if (e.home) { e.x += (e.x0 - e.x) * Math.min(1, dt * 9); if (Math.abs(e.x - e.x0) < .5) { e.x = e.x0; e.home = 0; } } e.fl = Math.max(0, e.fl - dt * 4); if (e.gone) e.a = Math.max(0, e.a - dt * 1.4); e.fr = e.vx ? 'side' + [0, 1, 0, 2][Math.floor(e.an * 4) % 4] : e.pose || (Math.floor(e.an) % 2 ? 'idle2' : 'idle'); } }
  draw() { const r = this.g.r, s = this.shake ** 2 * 8 * this.g.shakeK; r.begin(8 * T + Math.sin(this.t * 47) * s, 7.6 * T + Math.sin(this.t * 59) * s, this.stage.env); if (this.stage.env.amb[0] < .4) { r.light(6 * T, 6 * T, 170, [1, .85, .65], .8, 60); r.light(10 * T, 6 * T, 170, [.7, .8, 1], .8, 60); } this.stage.draw(this.ents.filter(e => e.a > 0), r.time, null); this.fx.draw(); r.end(); }
}
