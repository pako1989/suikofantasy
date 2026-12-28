// Una parola l'una: chi combatte, nemici e scontri. ATTENZIONE: contiene la trama di questa storia.
import { CHARS, COMBOS, SKILLS, ENEMIES, FIGHTS } from './chars.js';
Object.assign(CHARS, {
  goranGf: { ...CHARS.goran, name: 'Goran', full: 'Goran Ferro', role: 'Fabbro di porte', sk: [['battuta', 1], ['sogliaGf', 1], ['braci', 1], ['lamiera', 9]], ris: 'tieneGf', bio: 'Undici parole al giorno. Di solito gliene avanzano.' },
  nelaGf: { name: 'Nela', full: 'Nela', role: 'Apprendista', st: { pv: [92, 12], pe: [52, 5], atk: [22, 3], dif: [11, 1.7], mag: [17, 2.3], res: [13, 1.8], vel: [17, .9] }, mov: 5, rng: 1, sk: [['tenaglieGf', 1], ['zuppaGf', 1], ['grandineGf', 1]], ris: 'tieneGf', bio: 'Ha camminato nove giorni. Uno ha sbagliato strada, quindi otto.' },
});
COMBOS.push({ id: 'ferroCaldoGf', pair: ['goranGf', 'nelaGf'], name: 'Finché È Caldo', pow: 3, area: 1, delay: 20, d: 'Lei tiene fermo, lui batte. Ha detto «tic». Colpisce un\'area e fa perdere tempo.' });
Object.assign(SKILLS, {
  sogliaGf: { name: 'Largo Uguale', kind: 'tec', ps: 18, target: 'self', taunt: 1, buff: 'scudo', fx: 'buff', d: 'Si siede sulla soglia. I nemici attaccano lui, che è protetto.' },
  tieneGf: { name: 'Quella Tiene', kind: 'ris', target: 'allies', healPct: .5, revive: 1, buff: 'scudo', fx: 'heal', d: 'Una porta di quercia, fatta bene. Cura il gruppo, lo protegge e rialza chi è a terra.' },
  tenaglieGf: { name: 'Sul Piede', kind: 'tec', ps: 12, pow: 1.7, range: 1, delay: 10, fx: 'hit', d: 'Con le tenaglie. Fa perdere tempo, e la voglia di tornare.' },
  zuppaGf: { name: 'Hai Mangiato?', kind: 'arte', pe: 12, target: 'ally', range: 4, area: 1, heal: 1.9, cast: 4, el: 'terra', fx: 'heal', d: 'Pane e zuppa. Cura chi sta nell\'area.' },
  grandineGf: { name: 'Cento Domande', kind: 'arte', pe: 16, pow: 1.8, range: 4, area: 1, slow: 1, cast: 5, el: 'fuoco', fx: 'fire', d: 'E perché? E quanto? E poi? Colpisce un\'area e rallenta.' },
  // nemici
  saccoGf: { name: 'Sacco in Testa', kind: 'tec', ps: 0, pow: 1.25, range: 1, delay: 8, fx: 'smash' }, chiodoGf: { name: 'Manciata di Chiodi', kind: 'tec', ps: 0, pow: 1.1, range: 4, slow: 1, fx: 'shot' },
  timbroGf: { name: 'Timbro', kind: 'tec', ps: 0, pow: 1.5, range: 1, delay: 8, fx: 'smash' }, moraGf: { name: 'Mora del Trenta', kind: 'arte', pe: 0, pow: 1.3, range: 6, area: 1, cast: 6, el: 'tempo', slow: 1, fx: 'time' }, pignoraGf: { name: 'Pignoramento', kind: 'tec', ps: 0, pow: 1.25, range: 3, spinge: -2, fx: 'hit' }, sfrattoGf: { name: 'Ultimo Avviso', kind: 'tec', ps: 0, pow: 1.7, range: 9, area: 1, cast: 10, warn: 1, fx: 'quake' },
});
const E = o => ({ mov: 4, rng: 1, gold: 0, ...o });
Object.assign(ENEMIES, {
  ferrivecchiGf: E({ name: 'Ferrovecchio', look: 'ferroGf', lv: 8, pv: 112, atk: 34, dif: 13, mag: 14, res: 10, vel: 12, xp: 80, sk: [['saccoGf', .32]], weak: 'fuoco', drop: ['pozione', .4], nota: 'Ruba soltanto cose arrugginite. È una questione di principio.' }),
  ferrivecchiaGf: E({ name: 'Ferravecchia', look: 'ferroaGf', lv: 8, pv: 88, atk: 30, dif: 10, mag: 18, res: 11, vel: 16, rng: 2, xp: 80, sk: [['chiodoGf', .35]], weak: 'terra', drop: ['tisana', .4], nota: 'È quella che dice agli altri di fare piano. Urlando.' }),
  riscoGf: E({ name: 'Riscossore, Modello Nove', spr: 'riscoGf', big: 1, boss: 1, gd: 7, lv: 11, pv: 760, atk: 52, dif: 24, mag: 46, res: 17, vel: 13, xp: 400, sk: [['timbroGf', .26], ['moraGf', .18], ['sfrattoGf', .2], ['pignoraGf', .16]], weak: 'fuoco', nota: 'I Modelli dall\'uno all\'otto erano troppo gentili.' }),
});
Object.assign(FIGHTS, {
  ferriGf: { arena: 'nottevGf', noflee: 1, foes: [['ferrivecchiGf', 5, 2], ['ferrivecchiaGf', 7, 3], ['ferrivecchiGf', 5, 4]] },
  riscoGf: { arena: 'portavGf', noflee: 1, clemente: 1.12, music: 'boss', foes: [['riscoGf', 6, 3]], fasi: [
    { at: .66, sfx: 'quake', dice: [['bollaGf', 'Non la porta! Cioè, sì, la porta! Attenzione al registro!'], ['nelaGf', 'Gli è caduta una vite! Ne ho una io! Non gliela do!']] },
    { at: .33, sfx: 'smash', dice: [['nelaGf', 'La porta tiene?'], ['goranGf', 'Tiene.']] }] },
});
