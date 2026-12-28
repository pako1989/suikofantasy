// Cose spaiate, capitolo 2: chi combatte, nemici e scontri. ATTENZIONE: contiene la trama di questa storia.
import { CHARS, COMBOS, SKILLS, ENEMIES, FIGHTS } from './chars.js';
Object.assign(CHARS, {
  tobiaDl: { name: 'Tobia', full: 'Tobia Renn', role: 'Fornaio', st: { pv: [140, 17], pe: [56, 6], atk: [23, 3.1], dif: [17, 2.2], mag: [18, 2.4], res: [17, 2.2], vel: [14, .9] }, mov: 4, rng: 1, sk: [['palaDl', 1], ['farinaDl', 1], ['panecaldoDl', 1]], ris: 'svegliaDl', bio: 'Si alza alle tre. Sa battere il tempo, ma non lo dice.' },
});
COMBOS.push({ id: 'stortoDl', pair: ['brando', 'tobiaDl'], name: 'Due Dritti e Uno Storto', pow: 3, area: 1, el: 'terra', delay: 12, d: 'Tre colpi. Il terzo scappa sempre. Colpisce un\'area e fa perdere tempo.' });
Object.assign(SKILLS, {
  palaDl: { name: 'Pala da Forno', kind: 'tec', ps: 14, pow: 1.7, range: 2, spinge: 1, fx: 'smash', d: 'Infila, solleva, spinge. Allontana di una casella.' },
  farinaDl: { name: 'Nuvola di Farina', kind: 'arte', pe: 10, pow: 1.5, range: 4, area: 1, cast: 4, delay: 6, el: 'terra', fx: 'quake', d: 'Negli ingranaggi, soprattutto. Colpisce un\'area e fa perdere tempo.' },
  panecaldoDl: { name: 'Pane Caldo', kind: 'arte', pe: 12, target: 'ally', range: 4, heal: 1.7, ridai: 1, cast: 3, el: 'terra', fx: 'heal', d: 'Cura una persona e le restituisce una mossa portata via.' },
  svegliaDl: { name: 'La Sveglia', kind: 'ris', target: 'allies', healPct: .5, revive: 1, buff: 'scudo', fx: 'heal', d: 'Con dodici anni di ritardo. Cura il gruppo, lo protegge e rialza chi è a terra.' },
  // nemici
  zacDl: { name: 'Zac', kind: 'tec', ps: 0, pow: 1.35, range: 1, fx: 'slash' }, ritaglioDl: { name: 'Ritaglio', kind: 'tec', ps: 0, pow: 1, range: 4, ruba: 1, fx: 'shot' },
  omissisDl: { name: 'Omissis', kind: 'arte', pe: 0, pow: 1.1, range: 7, ruba: 1, el: 'tempo', fx: 'time' }, lameDl: { name: 'Due Lame', kind: 'tec', ps: 0, pow: 1.55, range: 1, delay: 8, fx: 'slash' }, inchiostroDl: { name: 'Riga Nera', kind: 'arte', pe: 0, pow: 1.7, range: 9, area: 1, cast: 7, warn: 1, el: 'tempo', delay: 6, fx: 'quake' },
});
const E = o => ({ mov: 4, rng: 1, gold: 0, ...o });
Object.assign(ENEMIES, {
  forbiciDl: E({ name: 'Forbici d\'Ufficio', spr: 'forbiciDl', fly: 1, lv: 25, pv: 430, atk: 200, dif: 44, mag: 170, res: 42, vel: 24, xp: 300, sk: [['zacDl', .3], ['ritaglioDl', .2]], weak: 'terra', drop: ['pozione3', .4], nota: 'Tagliano dove c\'è la riga. Se la riga non c\'è, la immaginano.' }),
  censoraDl: E({ name: 'La Censora', spr: 'censoraDl', big: 1, boss: 1, fisso: 1, gd: 18, lv: 28, pv: 2800, atk: 211, dif: 62, mag: 192, res: 58, vel: 44, mov: 0, rng: 8, xp: 2600, sk: [['lameDl', .2], ['omissisDl', .24], ['inchiostroDl', .24]], weak: 'terra', nota: 'Modello 4. Ha ascoltato dodici anni di «ti voglio bene», e ha tolto il «ti».' }),
});
Object.assign(FIGHTS, {
  forbiciDl: { arena: 'piazzaDl', noflee: 1, clemente: .9, foes: [['forbiciDl', 6, 2], ['forbiciDl', 7, 3], ['forbiciDl', 6, 4]] },
  censoraDl: { arena: 'mezzoDl', noflee: 1, music: 'boss', clemente: .9, foes: [['censoraDl', 6, 3]], fasi: [
    { at: .66, sfx: 'slash', dice: [['tobiaDl', 'Ha tagliato quello che stavo dicendo!'], ['selene', 'Lo ripeta. È l\'unica cosa che non ha mai saputo gestire.']] },
    { at: .33, sfx: 'quake', dice: [['brando', 'Ragazzo! Tu il tempo lo sai ancora battere?'], ['tobiaDl', '...Sì.'], ['brando', 'E allora *svegliala*!']], sk: [['inchiostroDl', .3], ['lameDl', .22], ['omissisDl', .2]] }] },
});
