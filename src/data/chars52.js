// Cose spaiate, capitolo 1: nemici e scontri. Si combatte in due: i numeri sono più bassi di quelli di chi affronta un gruppo di quattro. ATTENZIONE: contiene la trama di questa storia.
import { SKILLS, ENEMIES, FIGHTS } from './chars.js';
Object.assign(SKILLS, {
  strettaCs: { name: 'Stretta di Mano', kind: 'tec', ps: 0, pow: 1.4, range: 3, spinge: -1, fx: 'smash' }, solleticoCs: { name: 'Solletico', kind: 'tec', ps: 0, pow: 1.1, range: 1, delay: 12, fx: 'slash' },
  ritiratoCs: { name: 'Ritirato', kind: 'tec', ps: 0, pow: 1.2, range: 5, ruba: 1, fx: 'shot' }, antaCs: { name: 'Anta in Faccia', kind: 'tec', ps: 0, pow: 1.6, range: 1, spinge: 1, delay: 8, fx: 'smash' }, cassettiCs: { name: 'Tutti i Cassetti', kind: 'arte', pe: 0, pow: 1.75, range: 8, area: 1, cast: 12, warn: 1, el: 'terra', delay: 6, fx: 'quake' },
});
const E = o => ({ mov: 4, rng: 1, gold: 0, ...o });
Object.assign(ENEMIES, {
  guantoCs: E({ name: 'Guanto Spaiato', spr: 'guantoCs', lv: 24, pv: 560, atk: 98, dif: 44, mag: 80, res: 46, vel: 22, xp: 320, sk: [['strettaCs', .3], ['solleticoCs', .25]], weak: 'fuoco', drop: ['pozione3', .4], nota: 'Un sinistro. Cerca un destro. Nel frattempo si aggrappa.' }),
  armadioCs: E({ name: 'L\'Armadio', spr: 'armadioCs', big: 1, boss: 1, gd: 8, lv: 27, pv: 2200, atk: 78, dif: 62, mag: 72, res: 58, vel: 20, mov: 3, xp: 2200, sk: [['antaCs', .25], ['ritiratoCs', .22], ['cassettiCs', .22]], weak: 'fuoco', nota: 'Ha quattro piedi di leone, tutti di leoni diversi. Non è cattivo: gli hanno detto di non far passare nessuno.' }),
});
Object.assign(FIGHTS, {
  guantiCs: { arena: 'tettiCs', noflee: 1, clemente: .94, foes: [['guantoCs', 6, 2], ['guantoCs', 6, 4]] },
  armadioCs: { arena: 'ufficioCs', noflee: 1, music: 'boss', clemente: .82, foes: [['armadioCs', 6, 3]], fasi: [
    { at: .66, sfx: 'smash', dice: [['brando', 'Mi ha preso il martello!'], ['zaira', 'Te lo ridà. È un ufficio serio.']] },
    { at: .33, sfx: 'quake', dice: [['voceCs', 'Non rompetelo! È l\'unico con le chiavi!'], ['zaira', 'Tesoro, chiedilo a lui!']], sk: [['cassettiCs', .3], ['antaCs', .25], ['ritiratoCs', .2]] }] },
});
