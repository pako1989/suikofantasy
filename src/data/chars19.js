// Il mondo dopo: nemici e scontri. ATTENZIONE: contiene la trama del seguito.
import { SKILLS, ITEMS, ENEMIES, FIGHTS } from './chars.js';
Object.assign(SKILLS, {
  assenzaX: { name: 'Qui C\'era Qualcosa', kind: 'arte', pe: 0, pow: 1.35, range: 5, cast: 7, el: 'tempo', fx: 'bolt' }, presaX: { name: 'Mani di Nessuno', kind: 'tec', ps: 0, pow: 1.4, range: 1, delay: 8, fx: 'slash' },
  tonfoX: { name: 'Peso Morto', kind: 'tec', ps: 0, pow: 1.5, range: 3, dash: 1, delay: 14, fx: 'smash' },
  taraX: { name: 'Tara', kind: 'arte', pe: 0, pow: 1.45, range: 7, area: 1, slow: 1, cast: 12, warn: 1, el: 'terra', fx: 'smash' }, grammoX: { name: 'Un Grammo di Troppo', kind: 'tec', ps: 0, pow: 1.7, range: 4, delay: 16, fx: 'shot' },
  pariX: { name: 'Pari e Patta', kind: 'arte', pe: 0, pow: 1.85, range: 9, area: 2, cast: 18, warn: 1, el: 'tempo', delay: 8, fx: 'smash' },
});
Object.assign(ITEMS, { fioccoX: { name: 'Fiocco Giallo', slot: 'acc', mod: { pv: 160, vel: 3 }, price: 0, d: 'PV +160, Velocità +3. Era su una scarpa. La scarpa, dice Dora, corre lo stesso.' } });
const E = o => ({ mov: 4, rng: 1, ...o });
Object.assign(ENEMIES, {
  mancaX: E({ name: 'Mancanza', spr: 'mancaX', fly: 1, lv: 20, pv: 430, atk: 92, dif: 38, mag: 84, res: 40, vel: 18, xp: 240, gold: 0, sk: [['assenzaX', .3], ['presaX', .3]], weak: 'fuoco', drop: ['pozione3', .4], nota: 'Il posto di una cosa che non c\'è più.' }),
  pesoX: E({ name: 'Contrappeso', spr: 'pesoX', lv: 20, pv: 620, atk: 100, dif: 58, mag: 50, res: 34, vel: 13, mov: 3, xp: 280, gold: 0, sk: [['tonfoX', .4]], weak: 'vento', drop: ['tisana3', .35] }),
  pesatriceX: E({ name: 'La Pesatrice', look: 'pesatriceX', boss: 1, gd: 9, lv: 22, pv: 3000, atk: 102, dif: 50, mag: 94, res: 50, vel: 21, rng: 3, xp: 1600, gold: 0, sk: [['taraX', .3], ['grammoX', .3]], weak: 'vento', nota: 'Chiede scusa in anticipo. Poi colpisce esattamente quanto serve.' }),
});
Object.assign(FIGHTS, {
  rivaX: { arena: 'rivaX', lieve: .8, foes: [['mancaX', 6, 1], ['mancaX', 7, 4]], noflee: 1, music: 'brina', meta: { k: 'proteggi', titolo: 'Proteggi Dora', chi: 'doraX', nome: 'Dora', x: 0, y: 3, pv: .7, perso: 'Dora è scivolata di nuovo nel fiume.', spiega: 'Le Mancanze vengono per la bambina, e <b>non deve cadere</b>. Chi si difende accanto a lei la ripara. Le cure funzionano anche su di lei.' } },
  ansa1X: { arena: 'ansaX', lieve: .85, foes: [['mancaX', 6, 2], ['mancaX', 7, 4]] },
  ansa2X: { arena: 'ansaX', lieve: .85, foes: [['pesoX', 6, 2], ['mancaX', 7, 4]] },
  pesatriceX: { arena: 'moloX', lieve: .87, clemente: .88, foes: [['pesatriceX', 6, 3], ['pesoX', 7, 1]], music: 'boss', noflee: 1, fasi: [
    { at: .66, sfx: 'smash', dice: [['pesatriceX', 'Interessante. Lei pesa più di quello che dice la scheda.'], ['brando', 'È l\'arrosto.'], ['nives', 'È l\'arrosto.']], foes: [['mancaX', 8, 5]] },
    { at: .33, sfx: 'quake', dice: [['pesatriceX', 'Smettetela di aiutarvi. Mi falsate la misura.'], ['aren', 'È un\'abitudine.']], sk: [['pariX', .3], ['taraX', .25], ['grammoX', .25]] }] },
});
