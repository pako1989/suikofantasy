// Guado Secco: due falsari, nemici e scontri. ATTENZIONE: contiene la trama di questa storia.
import { CHARS, COMBOS, SKILLS, ENEMIES, FIGHTS } from './chars.js';
Object.assign(CHARS, {
  corvoMp: { ...CHARS.corvo, sk: [['piuma', 1], ['falsapista', 1], ['cartelloMp', 1], ['sparire', 20]], bio: 'Due anni di mappe vendute, tre giorni di mappe sbagliate. La trave è sua.' },
  wandaMp: { name: 'Wanda', full: 'Wanda', role: 'Copista', st: { pv: [122, 15.5], pe: [66, 6.4], atk: [16, 2.1], dif: [13, 1.8], mag: [23, 3], res: [18, 2.3], vel: [15, 1] }, mov: 3, rng: 4, sk: [['macchiaMp', 1], ['teMp', 1], ['curvaMp', 1], ['finteMp', 8]], ris: 'vignaMp', bio: 'Trent\'anni con il naso sul foglio. Sposta gli eserciti di un dito alla volta.' },
});
COMBOS.push({ id: 'fontiMp', pair: ['corvoMp', 'wandaMp'], name: 'Fonti Attendibili', pow: 2.9, area: 1, delay: 28, d: 'Lui gira il cartello, lei sposta la strada. Colpisce un\'area e fa perdere molto tempo.' });
Object.assign(SKILLS, {
  cartelloMp: { name: 'Di Là', kind: 'tec', ps: 18, pow: 1.4, range: 2, spinge: 2, delay: 10, fx: 'smash', d: 'Un cartello stradale, usato dal lato sbagliato. Allontana di due caselle.' },
  macchiaMp: { name: 'Macchia', kind: 'arte', pe: 10, pow: 1.7, range: 5, area: 1, delay: 8, cast: 4, el: 'acqua', fx: 'time', d: 'Mezza boccetta d\'inchiostro. Colpisce un\'area e fa perdere tempo.' },
  teMp: { name: 'Tè sotto il Piattino', kind: 'arte', pe: 12, target: 'ally', range: 5, area: 1, heal: 1.75, cast: 4, fx: 'heal', d: 'È ancora caldo. Cura chi sta nell\'area.' },
  curvaMp: { name: 'Curva di Livello', kind: 'arte', pe: 12, target: 'ally', range: 5, area: 1, buff: 'scudo', cast: 3, fx: 'buff', d: 'Una collina dove prima non c\'era. Protegge chi sta nell\'area.' },
  finteMp: { name: 'Lago di Scorta', kind: 'arte', pe: 20, pow: 2.3, range: 6, area: 1, slow: 1, cast: 8, el: 'acqua', fx: 'time', d: 'Lo tiene arrotolato, per le emergenze. Colpisce un\'area e rallenta.' },
  vignaMp: { name: 'Sei Case, un Pozzo', kind: 'ris', target: 'allies', healPct: .55, revive: 1, buff: 'scudo', fx: 'heal', d: 'Per un momento, il paese c\'è. Cura tutti e rialza chi è a terra.' },
  // nemici
  spintaMp: { name: 'Stivale Bagnato', kind: 'tec', ps: 0, pow: 1.2, range: 1, fx: 'smash' }, pallaMp: { name: 'Palla di Neve', kind: 'tec', ps: 0, pow: 1.1, range: 4, delay: 6, el: 'acqua', fx: 'ice' },
  sottoMp: { name: 'Sottolineatura', kind: 'tec', ps: 0, pow: 1.4, range: 4, delay: 6, fx: 'slash' }, cancelMp: { name: 'Cancellatura', kind: 'arte', pe: 0, pow: 1.25, range: 6, ruba: 1, cast: 5, fx: 'slash' }, rettaMp: { name: 'Linea Retta', kind: 'arte', pe: 0, pow: 1.6, range: 9, area: 1, cast: 10, warn: 1, el: 'fuoco', fx: 'bolt' }, bozzaMp: { name: 'Da Rifare', kind: 'tec', ps: 0, pow: 1.4, range: 2, spinge: 2, fx: 'wind' },
});
const E = o => ({ mov: 4, rng: 1, gold: 0, ...o });
Object.assign(ENEMIES, {
  persoVMp: E({ name: 'Soldato Perso di Valmora', look: 'fanteVMp', lv: 8, pv: 128, atk: 35, dif: 12, mag: 24, res: 11, vel: 13, xp: 80, sk: [['spintaMp', .3], ['pallaMp', .25]], weak: 'fuoco', drop: ['pozione', .4], nota: 'Ha contato gli alberi per orientarsi. Erano trecento. Anche tornando indietro.' }),
  persoKMp: E({ name: 'Soldato Perso di Kharsa', look: 'fanteKMp', lv: 8, pv: 132, atk: 36, dif: 13, mag: 24, res: 10, vel: 12, xp: 80, sk: [['spintaMp', .3], ['pallaMp', .25]], weak: 'fuoco', drop: ['tisana', .4], nota: 'Divide la coperta con chiunque non gli chieda di che esercito è.' }),
  bozzeMp: E({ name: 'Foglio di Bozze', spr: 'foglioMp', lv: 8, pv: 96, atk: 32, dif: 9, mag: 30, res: 13, vel: 17, rng: 3, xp: 60, sk: [['sottoMp', .25]], weak: 'fuoco', drop: ['pozione', .3], nota: 'Più rosso che nero. Una volta era una lettera.' }),
  zelmannMp: E({ name: 'Zelmann, il Correttore', look: 'zelMp', boss: 1, gd: 6, lv: 11, pv: 680, atk: 50, dif: 20, mag: 48, res: 19, vel: 16, rng: 3, xp: 400, sk: [['sottoMp', .26], ['cancelMp', .16], ['rettaMp', .22], ['bozzaMp', .18]], weak: 'acqua', nota: 'Ha misurato la Marca a piedi. Due volte, perché la prima gli era venuta di un passo più corta.' }),
});
Object.assign(FIGHTS, {
  persiMp: { arena: 'bivioMp', noflee: 1, lieve: .82, foes: [['persoVMp', 5, 2], ['persoKMp', 5, 4]] },
  zelmannMp: { lieve: .84, clemente: .89, arena: 'mulinoMp', noflee: 1, music: 'boss', foes: [['zelmannMp', 6, 3], ['bozzeMp', 5, 1], ['bozzeMp', 5, 5]], fasi: [
    { at: .66, sfx: 'quake', dice: [['zelMp', 'Quel lago non era qui un minuto fa.'], ['wandaMp', 'Nemmeno lei.']] },
    { at: .33, sfx: 'smash', dice: [['zelMp', 'Una riga giusta. *Una*. È tutto quello che vi chiedo!'], ['corvoMp', 'Le righe giuste portano le persone dove le stanno aspettando.']] }] },
});
