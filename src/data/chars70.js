// Non correre: una censitrice con la canna per misurare, un boscaiolo con un braccio e mezzo, un falegname sui trampoli e una vecchia che fila. ATTENZIONE: contiene la trama di questa storia.
import { CHARS, COMBOS, SKILLS, ENEMIES, FIGHTS } from './chars.js';
import '../coreo70.js';
Object.assign(CHARS, {
  ildeNc: { name: 'Ilde', full: 'Ilde Marani', role: 'Censitrice', st: { pv: [174, 19], pe: [46, 3.8], atk: [23, 3], dif: [17, 2.4], mag: [21, 2.8], res: [18, 2.5], vel: [15, 1] }, mov: 4, rng: 2, sk: [['cannaNc', 1], ['appelloNc', 1], ['fermiNc', 1]], ris: 'contoNc', bio: 'Conta tutto: scalini, bottoni, preti. Quando il conto torna, si preoccupa.' },
  carmineNc: { name: 'Carmine', full: 'Carmine', role: 'Boscaiolo', st: { pv: [214, 24], pe: [32, 2.6], atk: [28, 3.6], dif: [20, 2.8], mag: [11, 1.5], res: [15, 2.1], vel: [12, .8] }, mov: 4, rng: 1, sk: [['accettaNc', 1], ['ceppoNc', 1], ['davantiNc', 1]], ris: 'abeteNc', bio: 'Un braccio e mezzo. Dice che per l\'accetta ne serve uno, e per il resto si arrangia.' },
  delmoNc: { name: 'Delmo', full: 'Delmo', role: 'Sindaco e falegname', st: { pv: [178, 20], pe: [40, 3.2], atk: [24, 3.1], dif: [17, 2.4], mag: [17, 2.3], res: [16, 2.2], vel: [16, 1.1] }, mov: 6, rng: 2, sk: [['trampoloNc', 1], ['pialaNc', 1], ['versoNc', 1]], ris: 'mascheraNc', bio: 'Cammina male per terra e benissimo a due metri d\'altezza.' },
  aldinaNc: { name: 'Aldina', full: 'Aldina', role: 'Filatrice', st: { pv: [152, 17], pe: [60, 5], atk: [15, 2], dif: [15, 2.1], mag: [27, 3.4], res: [21, 2.8], vel: [13, .9] }, mov: 4, rng: 3, sk: [['gomitoloNc', 1], ['tisanaNc', 1], ['nebbiaNc', 1]], ris: 'trentaNc', bio: 'Ottantun anni, due ferri da calza e un orecchio che sente nevicare.' },
});
COMBOS.push(
  { id: 'alberiNc', pair: ['ildeNc', 'aldinaNc'], name: 'Fate gli Alberi', heal: .32, buff: 'scudo', all: 1, solo: 'correre', d: 'Fermi tutti, dove siete. Cura e protegge il gruppo.' },
  { id: 'gambeNc', pair: ['carmineNc', 'delmoNc'], name: 'Tu Fai le Gambe', pow: 3, area: 1, delay: 18, solo: 'correre', d: 'Uno sopra, l\'altro sotto, nove anni di prove. Colpisce un\'area e fa perdere tempo.' });
Object.assign(SKILLS, {
  cannaNc: { name: 'Prendere le Misure', kind: 'tec', ps: 15, pow: 1.65, range: 2, delay: 8, fx: 'slash', d: 'Due metri di legno di faggio, con le tacche. Fa perdere tempo.' },
  appelloNc: { name: 'Presente!', kind: 'tec', ps: 16, target: 'ally', range: 5, haste: 22, svelta: 70, fx: 'buff', d: 'Chiama un nome, e chi è chiamato si muove. Un compagno agisce molto prima.' },
  fermiNc: { name: 'Fermi Dove Siete', kind: 'arte', pe: 12, pow: 1.55, range: 4, area: 1, el: 'vento', slow: 1, cast: 4, fx: 'wind', d: 'La voce che si usa per contare un cortile. Colpisce un\'area e rallenta.' },
  contoNc: { name: 'Il Conto Torna', kind: 'ris', target: 'allies', healPct: .5, buff: 'scudo', fx: 'heal', d: 'Uno, due, tre, quattro. Ci sono tutti. Cura e protegge il gruppo.' },
  accettaNc: { name: 'Accetta', kind: 'tec', ps: 17, pow: 1.85, range: 1, fx: 'smash', d: 'Con un braccio solo. Il peso fa il resto.' },
  ceppoNc: { name: 'Ceppo che Rotola', kind: 'tec', ps: 18, pow: 1.5, range: 3, spinge: 2, fx: 'smash', d: 'Un calcio a un ceppo. Sposta di due caselle.' },
  davantiNc: { name: 'Dietro di Me', kind: 'tec', ps: 20, target: 'self', buff: 'scudo', taunt: 1, fx: 'buff', d: 'Si mette in mezzo. I nemici se la prendono con lui.' },
  abeteNc: { name: 'Giù l\'Abete', kind: 'ris', pow: 4.4, range: 4, area: 1, el: 'terra', delay: 26, fx: 'smash', d: 'Cade dove ha detto lui. Colpisce un\'area.' },
  trampoloNc: { name: 'Colpo di Trampolo', kind: 'tec', ps: 16, pow: 1.7, range: 2, spinge: 1, fx: 'smash', d: 'Dall\'alto, con una gamba lunga due metri. Sposta di una casella.' },
  pialaNc: { name: 'Pialla', kind: 'tec', ps: 17, pow: 1.6, range: 1, delay: 14, fx: 'slash', d: 'Leva una scheglia dalla guardia. Fa perdere tempo.' },
  versoNc: { name: 'Il Verso', kind: 'arte', pe: 11, pow: 1.6, range: 4, area: 1, el: 'terra', cast: 4, fx: 'wind', d: 'Senza corno, a gola. Gli viene bene lo stesso. Colpisce un\'area.' },
  mascheraNc: { name: 'Nove Anni di Mestiere', kind: 'ris', pow: 4.2, range: 4, area: 1, el: 'terra', delay: 24, fx: 'smash', d: 'Trampoli, corna e una gran voglia di fare paura. Colpisce un\'area.' },
  gomitoloNc: { name: 'Gomitolo', kind: 'arte', pe: 10, pow: 1.6, range: 4, el: 'terra', slow: 1, cast: 3, fx: 'bolt', d: 'Un filo intorno alle caviglie. Rallenta.' },
  tisanaNc: { name: 'Tisana Bollente', kind: 'arte', pe: 12, target: 'ally', range: 4, area: 1, heal: 1.7, cast: 4, fx: 'heal', d: 'Non si chiede che cosa c\'è dentro. Cura chi è vicino.' },
  nebbiaNc: { name: 'Fiato di Dicembre', kind: 'arte', pe: 13, pow: 1.75, range: 4, area: 1, el: 'acqua', cast: 5, fx: 'ice', d: 'Il freddo che entra da sotto la porta. Colpisce un\'area.' },
  trentaNc: { name: 'Trentaquattro Coperte', kind: 'ris', target: 'allies', healPct: .55, buff: 'scudo', fx: 'heal', d: 'Le ha filate tutte lei. Cura e protegge il gruppo.' },
  // gli altri
  morsoNc: { name: 'Morso di Paura', kind: 'tec', ps: 0, pow: 1.35, range: 1, fx: 'slash' }, fugaNc: { name: 'Via di Qui', kind: 'tec', ps: 0, pow: 1.1, range: 1, spinge: 1, fx: 'smash' },
  calcioNc: { name: 'Calcio di Fucile', kind: 'tec', ps: 0, pow: 1.4, range: 1, delay: 8, fx: 'smash' }, salvaNc: { name: 'Fuoco!', kind: 'arte', pe: 0, pow: 1.5, range: 9, area: 1, cast: 10, warn: 1, el: 'fuoco', fx: 'shot' }, ordineNc: { name: 'Fermo o Sparo', kind: 'tec', ps: 0, pow: 1.45, range: 5, slow: 1, fx: 'shot' },
  spintaNc: { name: 'Lì', kind: 'tec', ps: 0, pow: 1.3, range: 2, spinge: 2, fx: 'smash' }, raccogliNc: { name: 'Raccogliere', kind: 'tec', ps: 0, pow: 1.35, range: 3, spinge: -2, delay: 8, fx: 'smash' }, mugghioANc: { name: 'Mugghio', kind: 'arte', pe: 0, pow: 1.35, range: 9, area: 1, cast: 10, warn: 1, el: 'terra', fx: 'wind' },
});
const E = o => ({ mov: 4, rng: 1, gold: 0, ...o });
Object.assign(ENEMIES, {
  lupoENc: E({ name: 'Lupo in fuga', spr: 'lupo', lv: 8, pv: 250, atk: 42, dif: 15, mag: 10, res: 12, vel: 17, mov: 6, xp: 80, sk: [['morsoNc', .35], ['fugaNc', .25]], weak: 'fuoco', nota: 'Non guarda voi. Guarda la porta da cui è entrato.' }),
  levaENc: E({ name: 'Soldato della leva', look: 'levaNc', lv: 9, pv: 270, atk: 43, dif: 16, mag: 26, res: 13, vel: 13, rng: 4, xp: 95, sk: [['calcioNc', .3]], weak: 'vento', nota: 'Ha vent\'anni e una lista di nomi in tasca. Il primo è il suo.' }),
  isottaENc: E({ name: 'Tenente Isotta', look: 'isottaNc', boss: 1, gd: 5, lv: 11, pv: 1150, atk: 70, dif: 20, mag: 56, res: 17, vel: 15, rng: 4, xp: 320, sk: [['ordineNc', .32], ['salvaNc', .24], ['calcioNc', .2]], weak: 'terra', nota: 'Dodici ragazzi persi in autunno. Ne sa i nomi, e li ripete prima di dormire.' }),
  mugghioENc: E({ name: 'Il Mugghio', spr: 'mugghioVNc', boss: 1, big: 1, gd: 9, lv: 13, pv: 9000, atk: 104, dif: 26, mag: 88, res: 22, vel: 24, mov: 4, rng: 2, xp: 420, sk: [['raccogliNc', .3], ['spintaNc', .3], ['mugghioANc', .2]], weak: 'luce', nota: 'Non cerca di farvi male. Pesa mezza tonnellata, ed è convinto che siate fuori posto.' }),
});
Object.assign(FIGHTS, {
  lupiNc: { arena: 'carbonaiaNc', music: 'battaglia', noflee: 1, foes: [['lupoENc', 6, 1], ['lupoENc', 7, 2], ['lupoENc', 7, 4], ['lupoENc', 6, 5]] },
  levaNc: { arena: 'raduraNc', clemente: 1.1, music: 'battaglia', noflee: 1, terra: { ghiaccio: [[4, 1], [4, 2], [5, 5]] }, foes: [['isottaENc', 7, 3], ['levaENc', 6, 1], ['levaENc', 6, 5]], fasi: [{ at: .5, sfx: 'shot', dice: [['isottaENc', 'Ne ho lasciati dodici in un fosso! *Questi* li riporto a casa!'], ['carmineNc', 'E allora abbassa quel fucile, che ce n\'è una fila lì dietro!']] }] },
  mugghioNc: { arena: 'lagoNc', lieve: 1.4, clemente: .98, music: 'boss', noflee: 1, terra: { ghiaccio: [[8, 1], [8, 2], [8, 3], [8, 4], [7, 0], [7, 5]] }, foes: [['mugghioENc', 6, 3]], meta: { k: 'resisti', titolo: 'Non correre', turni: 20, almeno: 1, arrivi: [['mugghioENc', 6, 3]], perso: 'Non c\'è più nessuno fra lui e la fila.', spiega: 'È troppo forte, e non serve batterlo. Basta che <b>qualcuno resti in piedi</b>, davanti alla fila, finché non si ferma lui.' }, fasi: [] },
});
