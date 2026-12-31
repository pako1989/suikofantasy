// Buonasera a tutti e tre: le tre facce di Lucilla, ognuna con il suo modo di combattere, e gli uomini di Cardone.
import { CHARS, COMBOS, SKILLS, ENEMIES, FIGHTS } from './chars.js';
import '../coreo65.js';
Object.assign(CHARS, {
  lucillaCn: { name: 'Lucilla', full: 'Lucilla Serra', role: 'Lampionaia', st: { pv: [168, 19], pe: [46, 3.8], atk: [23, 3], dif: [17, 2.4], mag: [22, 2.9], res: [18, 2.4], vel: [13, .9] }, mov: 4, rng: 2, sk: [['ceroCn', 1], ['ceracaldaCn', 1]], ris: 'ottantottoCn', bio: 'Accendeva ottantotto candele senza scendere dalla scala. Le conta ancora.' },
  artemisiaCn: { name: 'Artemisia', full: 'Donna Artemisia', role: 'Una signora di passaggio', st: { pv: [170, 19], pe: [44, 3.6], atk: [25, 3.3], dif: [17, 2.4], mag: [18, 2.4], res: [18, 2.4], vel: [14, .9] }, mov: 4, rng: 1, sk: [['ventaglioCn', 1], ['riverenzaCn', 1]], ris: 'ricevimentoCn', bio: 'Tiene il ventaglio come una spada, e viceversa.' },
  doraCn: { name: 'Dora', full: 'Dora delle candele', role: 'Venditrice', st: { pv: [178, 20], pe: [46, 3.8], atk: [22, 2.8], dif: [17, 2.4], mag: [25, 3.3], res: [17, 2.3], vel: [12, .8] }, mov: 4, rng: 2, sk: [['ceroCn', 1], ['ceracaldaCn', 1]], ris: 'ottantottoCn', bio: 'Ha sempre dei cerini. Non è mai colpa sua, se poi qualcosa brucia.' },
  onorinaCn: { name: 'Onorina', full: 'La signorina Onorina', role: 'Restauratrice', st: { pv: [160, 18], pe: [48, 4], atk: [24, 3.1], dif: [16, 2.3], mag: [22, 2.9], res: [18, 2.4], vel: [15, 1] }, mov: 4, rng: 3, sk: [['filodoroCn', 1], ['verniceCn', 1]], ris: 'soffittoCn', bio: 'Non parla. Il filo d\'oro da doratore, invece, fischia.' },
});
COMBOS.push({ id: 'cambiofacciaCn', pair: ['artemisiaCn', 'doraCn'], name: 'Cambio di Faccia', pow: 2.9, area: 1, delay: 20, el: 'fuoco', solo: 'maschere', d: 'Una si inchina. Quella che si rialza è un\'altra.' });
Object.assign(SKILLS, {
  ventaglioCn: { name: 'Colpo di Ventaglio', kind: 'tec', ps: 22, pow: 1.75, range: 1, area: 1, delay: 14, fx: 'slash', d: 'Chiuso taglia. Aperto spinge.' },
  riverenzaCn: { name: 'Riverenza', kind: 'tec', ps: 26, pow: 1.9, range: 2, area: 0, delay: 12, fx: 'slash', d: 'Si inchina, e il nemico perde tempo a chiedersi perché.' },
  ceroCn: { name: 'Cero Acceso', kind: 'arte', pe: 12, pow: 1.8, el: 'fuoco', range: 4, area: 1, cast: 5, fx: 'fire', d: 'Tre corone l\'uno. Questo lo regala.' },
  ceracaldaCn: { name: 'Cera Calda', kind: 'arte', pe: 12, target: 'ally', heal: 1.6, range: 4, area: 1, cast: 4, fx: 'heal', d: 'Cura chi è vicino. Scotta un po\', poi passa.' },
  filodoroCn: { name: 'Filo d\'Oro', kind: 'tec', ps: 22, pow: 1.85, range: 3, area: 0, delay: 12, fx: 'slash', d: 'Teso fra due dita. Fa perdere tempo a chi ci inciampa.' },
  verniceCn: { name: 'Vernice Fresca', kind: 'arte', pe: 14, pow: 1.6, el: 'acqua', range: 4, area: 1, cast: 5, fx: 'wind', d: 'C\'era scritto, di non toccare.' },
  ricevimentoCn: { name: 'Ricevimento del Giovedì', kind: 'ris', pow: 4.2, range: 2, area: 1, el: 'vento', delay: 30, fx: 'slash', d: 'Si prega di portare i guanti.' },
  ottantottoCn: { name: 'Ottantotto', kind: 'ris', pow: 4.3, range: 4, area: 1, el: 'fuoco', delay: 30, fx: 'fire', d: 'Le accende tutte. Contando sottovoce.' },
  soffittoCn: { name: 'Il Cielo Sopra', kind: 'ris', pow: 4.2, range: 4, area: 1, el: 'vento', delay: 30, fx: 'slash', d: 'Un soffitto pieno di stelle. Pesano.' },
  spallataCn: { name: 'Spallata', kind: 'tec', ps: 0, pow: 1.4, range: 1, area: 0, fx: 'smash' },
  martellataCn: { name: 'Martellata', kind: 'tec', ps: 0, pow: 1.7, range: 1, area: 1, delay: 14, fx: 'smash' },
});
const E = o => ({ mov: 4, rng: 1, ...o });
Object.assign(ENEMIES, {
  sgherroCn: E({ name: 'Facchino di Cardone', look: 'sgherroCn', lv: 8, pv: 175, atk: 34, dif: 15, mag: 8, res: 12, vel: 11, xp: 60, gold: 30, sk: [['spallataCn', .35]], weak: 'fuoco' }),
  zampaCn: E({ name: 'Zampa', look: 'zampaCn', boss: 1, lv: 10, pv: 1040, atk: 50, dif: 19, mag: 8, res: 15, vel: 12, xp: 200, gold: 150, sk: [['martellataCn', .4]], weak: 'vento', nota: 'Sa contare fino a uno.' }),
});
const vicolo = n => ({ arena: 'vicoloCn', foes: [['sgherroCn', 6, 2], ['sgherroCn', 7, 4], ['sgherroCn', 7, 6]].slice(0, n), music: 'rovine', noflee: 1, ...(n > 2 && { lieve: .72 }) });
const teatro = n => ({ arena: 'teatroCn', foes: [['zampaCn', 6, 3], ['sgherroCn', 7, 1], ['sgherroCn', 7, 5], ['sgherroCn', 5, 5]].slice(0, n), music: 'boss', noflee: 1, lieve: n > 3 ? .85 : .95, fasi: [{ at: .5, sfx: 'smash', dice: [['zampaCn', 'Eravate una! Vi ho contata!'], ['artemisiaCn', 'Conti di nuovo.']] }] });
Object.assign(FIGHTS, { vicoloCn: vicolo(2), vicolo2Cn: vicolo(3), teatroCn: teatro(3), teatro2Cn: teatro(4) });
