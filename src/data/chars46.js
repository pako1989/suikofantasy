// Pareggio: chi combatte, nemici e scontri. ATTENZIONE: contiene la trama di questa storia.
import { CHARS, COMBOS, SKILLS, ENEMIES, FIGHTS } from './chars.js';
Object.assign(CHARS, {
  ottaviaOt: { ...CHARS.ottavia, name: 'Ottavia', full: 'Ottavia Rell', role: 'Esaminatrice', sk: [['scacco', 1], ['cavallo', 1], ['arrocco', 1], ['forchetta', 9]], ris: 'pareggioOt', bio: 'Insufficiente. L\'ha fatto incorniciare.' },
  prospOt: { name: 'Prospero', full: 'Prospero Alvisi', role: 'Primo del corso', st: { pv: [122, 15], pe: [44, 4], atk: [26, 3.3], dif: [15, 2], mag: [12, 1.6], res: [13, 1.8], vel: [15, .8] }, mov: 4, rng: 1, sk: [['stoccataOt', 1], ['guardiaOt', 1], ['rincorsaOt', 1]], ris: 'pareggioOt', bio: 'Sa tutte le regole. Da ieri sera ne sa una in meno.' },
});
COMBOS.push({ id: 'attaccoOt', pair: ['ottaviaOt', 'prospOt'], name: 'Attacco alla Scoperta', pow: 3, area: 1, delay: 18, d: 'Lui si sposta, e dietro c\'era lei. Colpisce un\'area e fa perdere tempo.' });
Object.assign(SKILLS, {
  pareggioOt: { name: 'Ci State Tutti', kind: 'ris', target: 'allies', healPct: .55, revive: 1, buff: 'scudo', fx: 'heal', d: 'La manovra più lunga. Cura il gruppo, lo protegge e rialza chi è a terra.' },
  stoccataOt: { name: 'Stoccata da Manuale', kind: 'tec', ps: 10, pow: 1.75, range: 1, delay: 6, fx: 'slash', d: 'Pagina quarantuno, figura B. Fa perdere tempo.' },
  guardiaOt: { name: 'Stia Dietro di Me', kind: 'tec', ps: 12, target: 'ally', range: 3, buff: 'scudo', fx: 'buff', d: 'Protegge qualcuno. Quella sul manuale non c\'era.' },
  rincorsaOt: { name: 'Rincorsa', kind: 'tec', ps: 18, pow: 1.5, range: 3, area: 1, spinge: 1, fx: 'smash', d: 'Senza filo, ma con parecchia convinzione. Colpisce un\'area e sposta di una casella.' },
  // nemici
  alabardaOt: { name: 'Asta di Traverso', kind: 'tec', ps: 0, pow: 1.25, range: 2, spinge: 1, fx: 'hit' }, chiaviOt: { name: 'Mazzo di Chiavi', kind: 'tec', ps: 0, pow: 1.1, range: 4, delay: 8, fx: 'shot' },
  dardoOt: { name: 'Dardo a Credito', kind: 'tec', ps: 0, pow: 1.25, range: 5, fx: 'shot' }, tagliolaOt: { name: 'Tagliola', kind: 'tec', ps: 0, pow: 1.05, range: 3, slow: 1, fx: 'hit' },
  arretratiOt: { name: 'Arretrati', kind: 'tec', ps: 0, pow: 1.5, range: 1, fx: 'smash' }, interessiOt: { name: 'Con gli Interessi', kind: 'tec', ps: 0, pow: 1.3, range: 3, spinge: -2, fx: 'slash' }, serrataOt: { name: 'Chiudete la Valle', kind: 'tec', ps: 0, pow: 1.75, range: 9, area: 1, cast: 10, warn: 1, fx: 'quake' },
});
const E = o => ({ mov: 4, rng: 1, gold: 0, ...o });
Object.assign(ENEMIES, {
  attendOt: E({ name: 'Attendente', look: 'attendOt', lv: 8, pv: 122, atk: 33, dif: 14, mag: 12, res: 10, vel: 13, rng: 2, xp: 90, sk: [['alabardaOt', .3], ['chiaviOt', .2]], weak: 'vento', drop: ['pozione', .4], nota: 'Lega i nastri. Non ha mai chiesto che cosa volessero dire, e lo sa benissimo.' }),
  mercOt: E({ name: 'Mercenario', look: 'mercOt', lv: 9, pv: 128, atk: 35, dif: 13, mag: 14, res: 11, vel: 14, rng: 4, xp: 100, sk: [['dardoOt', .28], ['tagliolaOt', .22]], weak: 'tempo', drop: ['tisana', .4], nota: 'Tre passi avanti, tre indietro. Da un anno, a credito.' }),
  trincaOt: E({ name: 'Capitan Trinca', look: 'trincaOt', boss: 1, gd: 7, lv: 11, pv: 620, atk: 50, dif: 21, mag: 26, res: 18, vel: 14, xp: 420, sk: [['arretratiOt', .26], ['interessiOt', .22], ['serrataOt', .2]], weak: 'vento', nota: 'Ha scritto dodici lettere. La tredicesima l\'ha scritta con settantadue uomini.' }),
});
Object.assign(FIGHTS, {
  corridoioOt: { arena: 'corridoioOt', noflee: 1, foes: [['attendOt', 5, 2], ['attendOt', 5, 4]] },
  trincaOt: { arena: 'guadoOt', lieve: .86, clemente: .92, noflee: 1, music: 'boss', foes: [['trincaOt', 5, 3], ['mercOt', 7, 2]], fasi: [
    { at: .66, sfx: 'quake', dice: [['trincaOt', 'Sa quanto costa un anno di zuppa per settantadue persone?'], ['ottaviaOt', 'Millenovecento corone. È anche poco.']] },
    { at: .33, sfx: 'quake', dice: [['trincaOt', 'Lei è l\'unica che ha fatto il conto!'], ['ottaviaOt', 'Lo so. Per questo le conviene smettere di tirarmi addosso.']] }] },
});
