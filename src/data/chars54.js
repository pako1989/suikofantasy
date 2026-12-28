// Cose spaiate, capitolo 3: combinazione, nemici e scontri. ATTENZIONE: contiene la trama di questa storia.
import { COMBOS, SKILLS, ENEMIES, FIGHTS } from './chars.js';
import './chars10.js';
COMBOS.push({ id: 'verificaNs', solo: 'spai3', pair: ['dragan', 'vera'], name: 'Storia Verificata', pow: 3, area: 1, el: 'fuoco', delay: 10, d: 'Lui la racconta grossa. Lei calcola la traiettoria. Colpisce un\'area e fa perdere tempo.' });
Object.assign(SKILLS, {
  moduloNs: { name: 'Modulo Unico', kind: 'tec', ps: 0, pow: 1.2, range: 3, delay: 8, fx: 'shot' }, timbriNs: { name: 'Doppio Timbro', kind: 'tec', ps: 0, pow: 1.5, range: 1, fx: 'smash' },
  rafficaNs: { name: 'Raffica', kind: 'arte', pe: 0, pow: 1.3, range: 7, spinge: 2, el: 'vento', fx: 'wind' }, risucchioNs: { name: 'Tutti a Nord', kind: 'arte', pe: 0, pow: 1.2, range: 8, spinge: -2, el: 'vento', fx: 'time' },
  spilliNs: { name: 'Pioggia d\'Aghi', kind: 'arte', pe: 0, pow: 1.7, range: 9, area: 1, cast: 7, warn: 1, el: 'vento', fx: 'bolt' }, puntaNs: { name: 'Punta', kind: 'tec', ps: 0, pow: 1.5, range: 1, fx: 'slash' },
});
const E = o => ({ mov: 4, rng: 1, gold: 0, ...o });
Object.assign(ENEMIES, {
  dogKNs: E({ name: 'Agente di Kharsa', look: 'dogK', lv: 25, pv: 420, atk: 170, dif: 46, mag: 130, res: 40, vel: 21, rng: 2, xp: 300, sk: [['moduloNs', .3]], weak: 'fuoco', drop: ['pozione3', .4], nota: 'Prima della pace multava quelli di Valmora. Adesso ci va in mensa.' }),
  dogVNs: E({ name: 'Agente di Valmora', look: 'dogV', lv: 25, pv: 400, atk: 170, dif: 42, mag: 140, res: 44, vel: 23, xp: 300, sk: [['timbriNs', .3]], weak: 'fuoco', drop: ['tisana3', .4], nota: 'Ha un timbro nuovo, con due stemmi. Pesa il doppio.' }),
  agoNs: E({ name: 'Ago Smarrito', spr: 'agoNs', fly: 1, lv: 25, pv: 200, atk: 118, dif: 40, mag: 115, res: 40, vel: 25, xp: 220, sk: [['puntaNs', .35]], weak: 'luce', drop: ['tisana3', .35], nota: 'Sa benissimo dov\'è il nord. È che non glielo chiede più nessuno.' }),
  rosaNs: E({ name: 'La Rosa dei Venti', spr: 'rosaNs', big: 1, boss: 1, fisso: 1, gd: 18, lv: 28, pv: 2600, atk: 166, dif: 60, mag: 148, res: 58, vel: 33, mov: 0, rng: 8, xp: 2700, sk: [['rafficaNs', .24], ['risucchioNs', .2], ['spilliNs', .24]], weak: 'fuoco', nota: 'Trentadue punte, e nessuna direzione. Finché gira, chi si cerca si passa accanto.' }),
});
Object.assign(FIGHTS, {
  unificataNs: { arena: 'ponteNs', noflee: 1, clemente: .9, foes: [['dogKNs', 6, 2], ['dogVNs', 7, 3], ['dogKNs', 6, 4]] },
  rosaNs: { arena: 'rosaNs', noflee: 1, music: 'boss', clemente: .82, foes: [['rosaNs', 6, 3], ['agoNs', 5, 1]], fasi: [
    { at: .66, sfx: 'wind', dice: [['vera', 'Gira a destra! Sempre a destra!'], ['dragan', 'E noi andiamo a sinistra. Ho una certa esperienza.']] },
    { at: .33, sfx: 'quake', dice: [['livia', 'Capitano! Quattro fischi! Li ho sentiti!'], ['dragan', 'Sono tre, signorina. *Sono loro.*']], sk: [['spilliNs', .3], ['rafficaNs', .24], ['risucchioNs', .18]] }] },
});
