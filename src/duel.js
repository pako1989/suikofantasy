// Duelli e battaglie campali: si legge l'intenzione dell'avversario nelle sue parole.
import { T, wait } from './util.js';
import { Stage } from './scene.js';
import { ARENAS } from './data/maps.js';
import { S, diff, eroe } from './state.js';
import { CHARS } from './data/chars.js';
import { ui, el, auto, esc } from './ui.js';
import { Fx } from './fx.js';
import { Audio } from './audio.js';
import { portraitURL } from './art/portraits.js';
// 0 batte 1, 1 batte 2, 2 batte 0
export const DUELS = {
  kasimir: { kind: 'duello', arena: 'rovine', music: 'duello', me: ['aren', 'Aren'], foe: ['kasimir', 'Kasimir'], pv: [100, 110], moves: [['Attacca', 'batte la Guardia'], ['Guardia', 'batte il Colpo'], ['Colpo mortale', 'batte l\'Attacco']], order: [0, 1, 2],
    say: [['«La vostra guardia è aperta a sinistra.»', '«Avanzo. Con permesso.»', '«Una lezione di scherma di base, dunque.»'], ['«Fate pure. Io ho tutto il tempo.»', '«Mostratemi cosa insegnano a Forte Falco.»', '«Un Vohl sa aspettare.»'], ['«Chiedo scusa in anticipo.»', '«Finiamola con una stoccata sola.»', '«Questo colpo ha il nome di mio padre.»']] },
  ponte: { kind: 'guerra', arena: 'fuoco', music: 'guerra', me: ['aren', 'Difensori di Ponteluce'], foe: ['soldato', 'Compagnia nera'], pv: [100, 120], moves: [['Carica', 'travolge gli Arcieri'], ['Arcieri', 'colpiscono gli Incendiari'], ['Assalto a fuoco', 'spezza la Carica']], order: [0, 1, 2],
    say: [['I cavalli raspano. Gli ufficiali abbassano le visiere.', 'Tamburi veloci dall\'altra riva. Le lance si allineano.', '«Compagnia, al trotto!» grida qualcuno.'], ['Una fila si inginocchia. Senti il legno degli archi.', 'Silenzio. Poi cento corde che si tendono.', '«Aspettate il segnale. Mirate alto.»'], ['Odore di olio. Piccole luci si accendono nel fumo.', 'Qualcuno passa di mano in mano delle torce.', '«Bruciate tutto quello che si muove.»']] },
  // capitolo 2
  cardo: { kind: 'guerra', arena: 'varco', music: 'guerra', me: ['aren', 'Uomini della Rocca'], foe: ['mercenario', 'Esattori della Lega'], foes: ['mercenario', 'tiratore', 'mercenario'], army: ['sergente', 'soldato', 'minatore', 'soldatessa', 'contadino', 'soldato'], pv: [100, 100], moves: [['Carica', 'travolge i Tiratori'], ['Tiratori', 'colpiscono i Sabotatori'], ['Sabotatori', 'spezzano la Carica']], order: [0, 1, 2],
    say: [['«Chi arriva per primo prende doppia paga!»', 'Scudi in alto, passo svelto. Qualcuno conta fino a tre.', 'Cardo abbassa il braccio di scatto, spazientito.'], ['«Non rovinate la merce! Da lontano!»', 'Le balestre vengono appoggiate sui muri crollati.', 'Una fila si ferma. Troppo ordinata per essere stanca.'], ['Mancano quattro uomini. Un attimo fa c\'erano.', '«Passate dal vecchio pozzo. In silenzio.»', 'Un corvo si alza in volo dietro le case vuote.']] },
  scacchi: { kind: 'duello', arena: 'cella', music: 'consiglio', tip: 'Ascolta Ottavia: ogni frase tradisce la prossima mossa.', me: ['aren', 'Aren'], foe: ['ottavia', 'Ottavia'], pv: [90, 90], moves: [['Offensiva', 'supera la Difesa'], ['Difesa', 'smonta il Sacrificio'], ['Sacrificio', 'rompe l\'Offensiva']], order: [0, 1, 2],
    say: [['«Ho fretta. Tra un\'ora cambiano la guardia.»', '«Vediamo se sai indietreggiare.»', '«Il centro è mio. Come sempre.»'], ['«Prego, entra pure. La porta è aperta.»', '«Non c\'è niente da vedere qui. Davvero.»', '«Ho passato quattro mesi in una stanza. So aspettare.»'], ['«Oh. Che distratta. Ho lasciato indietro la torre.»', '«Certe cose si perdono volentieri.»', '«Quanto vale una regina, secondo te?»']] },
  valico: { kind: 'guerra', arena: 'valico', music: 'guerra', me: ['aren', 'La Rocca'], foe: ['imperiale', 'Avanguardia di Kharsa'], foes: ['imperiale', 'magoimp', 'balestriere', 'imperiale'], army: ['sergente', 'soldato', 'minatore', 'soldatessa', 'contadino', 'soldato'], pv: [110, 130], moves: [['Carica', 'travolge gli Arcieri'], ['Arcieri', 'colpiscono i Genieri'], ['Genieri', 'fermano la Carica']], order: [0, 1, 2],
    say: [['Un corno lungo. La neve vibra sotto i piedi.', '«Lance basse! Passo di corsa!»', 'I tamburi accelerano, e nessuno sembra comandarli.'], ['«Vento da est! Correggete di due dita!»', 'Una riga nera di figure si ferma sul crinale.', 'Per un momento non si sente più niente. Neanche il vento.'], ['Odore di carbone. Qualcuno trascina dei cavi nella neve.', '«Fate spazio alle macchine!»', 'Le prime file si aprono in due, come una tenda.']] },
};
// Ordini speciali dei compagni nelle battaglie campali. Ognuno si usa una volta (Zaira due).
// f riceve lo stato del turno { m: mossa nemica, boost, guard, again } e restituisce il testo da mostrare
const ORDERS = {
  zaira: ['spia', 2, (d, q) => ['Zaira torna senza un graffio', `Stanno preparando: ${d.D.moves[q.m][0]}.`]],
  ottavia: ['prevede', 2, (d, q) => ['Ottavia non alza gli occhi dalla mappa', `«${d.D.moves[q.m][0]}. Ovviamente.»`]],
  brando: ['colpo doppio', 1, (d, q) => { q.boost = 2; return ['Brando sputa per terra', '«La prossima la sentono fino alla capitale.»']; }],
  nives: ['soccorsi', 1, d => { d.cure(30); return ['Nives passa tra le file', '«In piedi. Tu no. Tu sì.»']; }],
  goran: ['scudi', 1, (d, q) => { q.guard = 1; return ['Goran pianta il martello nella neve', 'Il prossimo colpo subito farà metà danno.']; }],
  runa: ['branco', 1, d => { d.pv[1] -= 16; d.bar(); Audio.sfx('slash'); return ['Runa ulula. Qualcuno risponde', 'Ombre grigie attraversano le retrovie nemiche.']; }],
  kasimir: ['stratagemma', 1, (d, q) => { q.again = 1; return ['Kasimir indica un punto sulla neve', 'Se sbagli la prossima lettura, il nemico colpisce a vuoto.']; }],
  fosco: ['rancio', 1, d => { d.cure(20); return ['Fosco serve qualcosa di caldo', '«Nessuno muore a stomaco vuoto. È maleducazione.»']; }],
  ortensia: ['suggerisce', 2, (d, q) => ['Ortensia muove appena le labbra', `«Adesso dicono: ${d.D.moves[q.m][0]}. Lo dicono sempre.»`]],
  nino: ['sbarramento', 1, (d, q) => { q.guard = 1; return ['Nino mette il remo di traverso', 'Il prossimo colpo subito farà metà danno.']; }],
  pia: ['botto', 1, d => { d.pv[1] -= 16; d.bar(); Audio.sfx('fire'); return ['PIA HA FINITO DI CONTARE', 'Mezza fila avversaria ha i coriandoli negli occhi.']; }],
  anselmo: ['riconteggio', 1, d => { d.cure(28); return ['Anselmo ricontrolla chi è in piedi', '«Siamo più di quanti pensassimo. Capita spesso.»']; }],
  berta: ['spalle larghe', 1, (d, q) => { q.guard = 1; return ['Berta si mette davanti alla caldaia', '«Di qui non esce niente.» Il prossimo colpo farà metà danno.']; }],
  duilio: ['orecchio', 2, (d, q) => ['Duilio chiude gli occhi e ascolta', `«Adesso serve questo: ${d.D.moves[BEAT.guerra.indexOf(q.m)][0]}.»`]],
  isabo: ['maniche su', 1, d => { d.cure(28); return ['Agata si rimbocca le maniche di seta', '«Contessa, lei tiri da quella parte. Io da questa.»']; }],
  nivesP: ['prima fila', 1, d => { d.cure(28); return ['Nives passa fra i secchi con la borsa aperta', '«Tu, siediti. Tu, no. Tu, respira.»']; }],
  brandoP: ['straordinario', 1, (d, q) => { q.boost = 2; return ['Brando si toglie il grembiule e lo piega', '«Questa la segno doppia.» La prossima difesa vale il doppio.']; }],
  ioneP: ['ascolta', 2, (d, q) => ['Ione chiude gli occhi', `«Tirano il filo di qui. Serve questo: ${d.D.moves[BEAT.guerra.indexOf(q.m)][0]}.»`]],
  holt: ['di qui no', 1, (d, q) => { q.guard = 1; d.cure(12); return ['Holt si pianta in mezzo alla strada', 'Il prossimo colpo subito farà metà danno.']; }],
};
// Relazione: la mossa m batte la mossa BEAT[m]
const BEAT = { duello: [1, 2, 0], guerra: [1, 2, 0] };
export class Duel {
  constructor(g, id, o = {}) {
    const D = this.D = DUELS[id]; this.g = g; this.o = o; this.stage = new Stage(g.r, g.atlas, ARENAS[D.arena]); this.fx = new Fx(g.r); this.pv = [...D.pv]; this.max = [...D.pv]; this.t = 0; this.shake = 0; const war = D.kind === 'guerra'; const mk = (look, x, y, flip) => ({ look, fr: 'idle', flip, x: x * T, y: y * T, x0: x * T, a: 1, blob: 26, an: Math.random() * 4, fl: 0 });
    this.A = war ? [] : [mk(D.me[0], 6, 8.4, false)]; this.B = war ? [] : [mk(D.foe[0], 10, 8.4, true)]; if (war) { const L = D.army || ['minatore', 'contadino', 'brando', 'minatore', 'contadino', 'minatore'], FO = D.foes || ['imperiale', 'balestriere', 'magoimp', 'imperiale'], P = S.party.filter(p => p !== eroe() && p !== 'brando'); [eroe(), ...P, ...L].slice(0, 9).forEach((k, i) => this.A.push(mk(k, 5.6 - (i / 3 | 0) * 1.1, 6.4 + (i % 3) * 1.7 + (i / 3 | 0) * .3, false))); for (let i = 0; i < 12; i++) this.B.push(mk(FO[(i / 3 | 0) % FO.length], 10.2 + (i / 3 | 0) * 1.05, 6.3 + (i % 3) * 1.7 + (i / 3 | 0) * .3, true)); }
    this.ents = [...this.A, ...this.B]; this.root = el('div', '#duello', '', ui.root); this.dV = el('div', 'vs', '', this.root); this.dF = el('div', 'fr win', '', this.root); this.dP = war ? null : el('div', 'volti', '<img alt=""><img alt="">', this.root); this.dB = el('div', 'mosse', '', this.root); this.bar(); this.volti(); this.mag = this.mag0 = war ? 1 : 1.4;
  }
  bar() { const p = i => Math.max(0, this.pv[i] / this.max[i] * 100); this.dV.innerHTML = [0, 1].map(i => `<div class="win"><b>${esc(i ? this.D.foe[1] : this.D.me[1])}</b><div class="bar ${i ? 'bad' : ''}"><i style="width:${p(i)}%"></i></div></div>`).join(''); }
  // i due sfidanti in primo piano: reagiscono a ogni scambio
  volti(a = 'd', b = 'd') { if (this.dP) [[this.D.me[0], a], [this.D.foe[0], b]].forEach(([k, ex], i) => { this.dP.children[i].src = portraitURL(k, ex); }); }
  w(ms) { return auto.on ? null : wait(ms); }
  cure(n) { this.pv[0] = Math.min(this.max[0], this.pv[0] + n); this.bar(); Audio.sfx('heal'); }
  async start() {
    Audio.music(this.D.music); await this.g.fade(0, 300); const war = this.D.kind === 'guerra', beat = BEAT[this.D.kind], used = {}, ord = war ? Object.keys(ORDERS).filter(id => S.roster[id]) : []; let last = -1, n = 0, tip = this.D.tip || (war ? 'Leggi i segnali del nemico: quello che fa rivela la prossima mossa.' : `Ascolta ${this.D.foe[1]}: quello che dice rivela la prossima mossa.`);
    while (this.pv[0] > 0 && this.pv[1] > 0) {
      let m = Math.floor(Math.random() * 3); if (m === last && Math.random() < .6) m = (m + 1) % 3; last = m; const q = { m, boost: 1, guard: 0, again: 0 }, line = this.D.say[m][n++ % this.D.say[m].length]; if (n > 1) this.volti(); const show = (a, b) => { this.dF.innerHTML = (a ? `<b>${a}</b>` : '') + b; }; show(tip, line);
      const c = auto.on ? (Math.random() < .75 ? beat.indexOf(m) : Math.floor(Math.random() * 3)) : await new Promise(res => {
        this.dB.innerHTML = ''; if (ord.length) { const O = el('div', 'ord', '', this.dB); for (const id of ord) { const [t, max, f] = ORDERS[id]; if ((used[id] || 0) >= max) continue; const b = el('button', 'btn win', `${CHARS[id].name}: ${t}`, O); b.onclick = () => { Audio.sfx('ok'); used[id] = (used[id] || 0) + 1; b.disabled = true; const [x, y] = f(this, q); show(x, `${y}<br>${line}`); if (this.pv[1] <= 0) { this.dB.innerHTML = ''; res(-1); } }; } }
        const R = el('div', 'tre', '', this.dB); this.D.moves.forEach(([a, d], i) => { const b = el('button', 'win', `${a}<small>${d}</small>`, R); b.onclick = () => { this.dB.innerHTML = ''; res(i); }; });
      });
      if (c < 0) break; let r = c === m ? 0 : beat[c] === m ? 1 : -1; const saved = r < 0 && q.again; if (saved) r = 0; await this.clash(r, c, m); const rnd = () => 18 + Math.random() * 8; let a = 0, b = 0; if (saved) b = 0; else if (r > 0) b = rnd() * 1.25 * q.boost; else if (r < 0) a = rnd(); else { a = 7; b = 9 * q.boost; }
      this.pv[0] -= Math.round(a * diff().dmg * (q.guard ? .5 : 1)); this.pv[1] -= Math.round(b); this.bar(); const [mc, mm] = [this.D.moves[c][0], this.D.foeMoves?.[m] || this.D.moves[m][0]]; tip = saved ? 'Il nemico colpisce a vuoto: lo stratagemma ha funzionato.' : r > 0 ? `${mc} batte ${mm}: ${this.D.dolce ? 'passo perfetto!' : 'colpo pieno!'}` : r < 0 ? `${mm} batte ${mc}: hai sbagliato ${this.D.dolce ? 'passo' : 'lettura'}.` : this.D.dolce ? 'Stesso passo: vi trovate a metà strada.' : this.D.pari ? this.D.pari : 'Stessa mossa: vi colpite a vicenda.'; await this.w(450);
    }
    const win = this.pv[1] <= 0; await this.w(500); await this.g.fade(1, 400); this.root.remove(); this.stage.free(); return win ? 'win' : 'lose';
  }
  async clash(r, c, m) {
    const war = this.D.kind === 'guerra'; const run = (L, d) => L.forEach(e => { e.vx = d; e.pose = 'wind'; }); run(this.A, war ? 55 : 95); run(this.B, war ? -55 : -95); this.stretta = 1; await this.w(war ? 620 : 330); [...this.A, ...this.B].forEach(e => { e.vx = 0; e.pose = 'hit'; }); const X = 8 * T, dolce = this.D.dolce, fxs = dolce ? ['wind', 'buff', 'time'] : ['slash', war ? 'shot' : 'slash', war ? 'fire' : 'smash'];
    const N = war ? 7 : 1; for (let i = 0; i < N; i++) { const y = war ? (6 + Math.random() * 4) * T : 8.2 * T, x = X + (r > 0 ? 1 : r < 0 ? -1 : 0) * (war ? 22 : 10) + (Math.random() - .5) * (war ? 80 : 4); this.fx.play(r >= 0 ? fxs[c] : fxs[m], x, y, war ? 0 : 1); } Audio.sfx(war ? 'smash' : dolce ? 'time' : 'crit'); if (war) Audio.sfx('slash'); this.shake = dolce ? 0 : .9; this.stop = .1; if (r) this.volti(r > 0 ? 'd' : 's', r > 0 ? 's' : 'd'); const H = r > 0 ? this.B : r < 0 ? this.A : [...this.A, ...this.B]; if (!dolce) H.forEach(e => { e.fl = 1; e.pose = 'hurt'; }); if (war) { const L = r >= 0 ? this.B : this.A; const f = r >= 0 ? this.pv[1] / this.max[1] : this.pv[0] / this.max[0]; const live = L.filter(e => !e.gone); if (live.length > Math.ceil(f * L.length * .8) && live.length > 2) live[live.length - 1].gone = 1; } await this.w(420); this.ents.forEach(e => { e.pose = null; e.home = 1; }); this.stretta = 0; await this.w(war ? 420 : 320);
  }
  tap() {} update(dt) { this.t += dt; if (this.stop > 0) { this.stop -= dt; dt *= .06; } this.fx.update(dt); this.shake = Math.max(0, this.shake - dt * 2); this.mag += (this.mag0 * (this.stretta && this.g.shakeK > .2 ? 1.2 : 1) - this.mag) * Math.min(1, dt * 7); for (const e of this.ents) { e.an += dt * 2.6; if (e.vx) e.x += e.vx * dt; if (e.home) { e.x += (e.x0 - e.x) * Math.min(1, dt * 9); if (Math.abs(e.x - e.x0) < .5) { e.x = e.x0; e.home = 0; } } e.fl = Math.max(0, e.fl - dt * 4); if (e.gone) e.a = Math.max(0, e.a - dt * 1.4); e.fr = e.vx ? 'side' + [0, 1, 0, 2][Math.floor(e.an * 4) % 4] : e.pose || (Math.floor(e.an) % 2 ? 'idle2' : 'idle'); } }
  draw() { const r = this.g.r, s = this.shake ** 2 * 8 * this.g.shakeK; r.begin(8 * T + Math.sin(this.t * 47) * s, 7.6 * T + Math.sin(this.t * 59) * s, this.stage.env, this.mag, true); if (this.stage.env.amb[0] < .4) { r.light(6 * T, 6 * T, 170, [1, .85, .65], .8, 60); r.light(10 * T, 6 * T, 170, [.7, .8, 1], .8, 60); } this.stage.draw(this.ents.filter(e => e.a > 0), r.time, null); this.fx.draw(); r.end(); }
}
