// Trenta sere: Latta da solo, prima che parli, e quello che c'è di notte in una discarica. ATTENZIONE: contiene la trama di questa storia.
import { CHARS, SKILLS, ENEMIES, FIGHTS } from './chars.js';
Object.assign(CHARS, {
  lattaLt: { name: 'L\'automa', full: 'Un automa senza nome', role: 'Rottame', st: { pv: [260, 24], pe: [40, 4], atk: [25, 3.2], dif: [22, 2.6], mag: [16, 2], res: [15, 1.8], vel: [15, .8] }, mov: 4, rng: 1, sk: [['stortoLt', 1], ['fanaleLt', 1], ['lettoLt', 1], ['giaccaLt', 1]], ris: 'trentaLt', bio: 'Un occhio da bicicletta, un braccio da stufa, le gambe di un letto. Ascolta molto.' },
});
Object.assign(SKILLS, {
  stortoLt: { name: 'Braccio Storto', kind: 'tec', ps: 14, pow: 1.7, range: 1, delay: 10, fx: 'smash', d: 'Arriva da dove nessuno se lo aspetta. Nemmeno lui. Fa perdere tempo.' },
  fanaleLt: { name: 'Fanale di Bicicletta', kind: 'arte', pe: 9, pow: 1.5, range: 5, slow: 1, el: 'vento', cast: 3, fx: 'bolt', d: 'Un occhio che funziona anche quando dovrebbe stare spento. Può rallentare.' },
  lettoLt: { name: 'Gambe di Letto', kind: 'tec', ps: 20, pow: 1.55, range: 1, area: 1, spinge: 2, fx: 'smash', d: 'Con i pomelli. Allontana di due caselle chi sta intorno al bersaglio.' },
  giaccaLt: { name: 'Temperatura: Una Giacca', kind: 'arte', pe: 11, target: 'self', healPct: .3, buff: 'scudo', cast: 3, fx: 'heal', d: 'È troppo grande per lui, figurarsi per Teo. Cura e protegge.' },
  trentaLt: { name: 'Trenta Sere', kind: 'ris', pow: 3.8, range: 2, area: 1, delay: 24, fx: 'smash', d: 'Tutto quello che gli hanno detto, in un colpo solo. Colpisce un\'area.' },
  morsoLt: { name: 'Rosicchiare', kind: 'tec', ps: 0, pow: 1.2, range: 1, fx: 'slash' }, limaLt: { name: 'Limatura', kind: 'arte', pe: 0, pow: 1.1, range: 4, cast: 4, fx: 'bolt' },
  mascellaLt: { name: 'Mascella', kind: 'tec', ps: 0, pow: 1.4, range: 2, delay: 6, fx: 'smash' }, nastroLt: { name: 'Nastro', kind: 'tec', ps: 0, pow: 1.1, range: 5, spinge: -2, fx: 'smash' }, chiudeLt: { name: 'Tutto Dentro', kind: 'arte', pe: 0, pow: 1.7, range: 9, area: 1, cast: 13, warn: 1, el: 'terra', fx: 'smash' },
});
const E = o => ({ mov: 4, rng: 1, gold: 0, ...o });
Object.assign(ENEMIES, {
  topoLt: E({ name: 'Topo di Limatura', spr: 'topoLt', lv: 3, pv: 74, atk: 24, dif: 9, mag: 20, res: 8, vel: 15, mov: 5, xp: 30, sk: [['morsoLt', .3], ['limaLt', .16]], weak: 'vento', drop: ['pozione', .4], nota: 'Abitavano nella bobina. Sono stati sfrattati, e non l\'hanno presa bene.' }),
  pressaLt: E({ name: 'La Pressa', spr: 'pressaLt', big: 1, boss: 1, gd: 4, lv: 6, pv: 620, atk: 46, dif: 18, mag: 44, res: 15, vel: 12, rng: 2, mov: 2, xp: 200, sk: [['mascellaLt', .26], ['nastroLt', .2], ['chiudeLt', .24]], weak: 'vento', nota: 'Mangia due carri al giorno. Non è cattiva: nessuno le ha mai detto quando fermarsi.' }),
});
const pressa = o => ({ arena: 'nastroLt', noflee: 1, music: 'boss', foes: [['pressaLt', 5, 2, o]], meta: { k: 'proteggi', titolo: 'Tieni Teo fuori dalla pressa', chi: 'teo', nome: 'Teo', x: 0, y: 3, pv: 1, perso: 'La pressa si è richiusa.', spiega: 'Teo è incastrato nel nastro, e <b>non deve cadere</b>. Chi si difende accanto a lui lo ripara.' }, fasi: [
  { at: .66, sfx: 'quake', dice: [['teo', 'Mi si è incastrata la manica! Lasciami, che ti... *lasciami!*'], ['lattaLt', '(NO.)']] },
  { at: .33, sfx: 'bolt', dice: [['genoLt', 'La leva! Ragazzi, la leva!'], ['lattaLt', '(BOBINA: SETTE PER CENTO. BASTA.)']] }] });
Object.assign(FIGHTS, {
  topiLt: { arena: 'discaLt', noflee: 1, foes: [['topoLt', 5, 1], ['topoLt', 6, 3], ['topoLt', 5, 5]] },
  pressaLt: { ...pressa({}), clemente: 1.1 }, pressa2Lt: pressa({ pv: 740 }), // la seconda: chi non ricorda quale leva la ferma
});
