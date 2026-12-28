// Cose spaiate, capitolo 4: chi combatte allo sportello, combinazione, nemici e scontri. ATTENZIONE: contiene la trama di questa storia.
import { CHARS, COMBOS, SKILLS, ENEMIES, FIGHTS } from './chars.js';
Object.assign(CHARS, {
  doraUf: { name: 'Dora', full: 'Dora', role: 'Impiegata', st: { pv: [138, 17], pe: [70, 7], atk: [22, 3], dif: [17, 2.2], mag: [19, 2.5], res: [18, 2.3], vel: [16, 1] }, mov: 4, rng: 1, sk: [['timbroUf', 1], ['tanaUf', 1], ['modulobUf', 1]], ris: 'apertoUf', bio: 'Diciannove anni di sportello. A nascondino vince sempre, e i guanti li perde uno alla volta.' },
});
COMBOS.push({ id: 'praticaCUf', solo: 'spai4', pair: ['vera', 'doraUf'], name: 'Pratica Conclusa', pow: 3, area: 1, el: 'luce', delay: 10, d: 'Una trova la risposta giusta, l\'altra ci mette il timbro. Colpisce un\'area e fa perdere tempo.' });
Object.assign(SKILLS, {
  timbroUf: { name: 'Respinto', kind: 'tec', ps: 14, pow: 1.75, range: 1, spinge: 1, delay: 6, fx: 'smash', d: 'Un timbro solo, ben dato. Allontana di una casella e fa perdere tempo.' },
  tanaUf: { name: 'Tana!', kind: 'tec', ps: 20, target: 'self', area: 2, buff: 'scudo', fx: 'buff', d: 'Chi è vicino alla tana è salvo. Protegge i compagni intorno.' },
  modulobUf: { name: 'Modulo Bis', kind: 'arte', pe: 12, target: 'ally', range: 4, heal: 1.7, ridai: 1, cast: 3, el: 'luce', fx: 'heal', d: 'Una copia di tutto, per sicurezza. Cura una persona e le restituisce una mossa portata via.' },
  apertoUf: { name: 'Orario Prolungato', kind: 'ris', target: 'allies', healPct: .5, revive: 1, buff: 'scudo', fx: 'heal', d: '«Stasera si chiude più tardi.» Cura tutti, li protegge e rialza chi è a terra.' },
  // nemici
  taglioUf: { name: 'Taglio di Carta', kind: 'tec', ps: 0, pow: 1.4, range: 1, fx: 'slash' }, avvisoUf: { name: 'Secondo Avviso', kind: 'tec', ps: 0, pow: 1.1, range: 4, delay: 8, fx: 'shot' },
  firmaquiUf: { name: 'Firmi Qui', kind: 'arte', pe: 0, pow: 1.65, range: 9, area: 1, cast: 7, warn: 1, el: 'tempo', fx: 'quake' }, mancaUf: { name: 'Manca un Allegato', kind: 'arte', pe: 0, pow: 1.05, range: 7, ruba: 1, el: 'tempo', fx: 'time' }, codaUf: { name: 'Si Metta in Coda', kind: 'arte', pe: 0, pow: 1.1, range: 8, spinge: 2, delay: 6, el: 'vento', fx: 'wind' },
});
const E = o => ({ mov: 4, rng: 1, gold: 0, ...o });
Object.assign(ENEMIES, {
  sollecitoUf: E({ name: 'Secondo Sollecito', spr: 'sollecitoUf', fly: 1, lv: 26, pv: 330, atk: 150, dif: 40, mag: 120, res: 42, vel: 24, xp: 300, sk: [['taglioUf', .3], ['avvisoUf', .25]], weak: 'fuoco', drop: ['tisana3', .4], nota: 'Comincia con «Gentilissima». Finisce con «come già scritto».' }),
  praticaUf: E({ name: 'La Pratica Inevasa', spr: 'praticaUf', big: 1, boss: 1, gd: 16, lv: 28, pv: 2300, atk: 158, dif: 56, mag: 146, res: 54, vel: 27, mov: 2, rng: 2, xp: 2700, sk: [['firmaquiUf', .26], ['mancaUf', .2], ['codaUf', .16]], weak: 'fuoco', nota: 'Trentatré anni di lettere senza risposta. Non è cattiva. Chiede.' }),
});
Object.assign(FIGHTS, {
  sollecitiUf: { arena: 'salaUf', noflee: 1, clemente: .9, foes: [['sollecitoUf', 6, 2], ['sollecitoUf', 7, 3], ['sollecitoUf', 6, 4]] },
  praticaUf: { arena: 'salaUf', noflee: 1, music: 'boss', clemente: .82, foes: [['praticaUf', 6, 3], ['sollecitoUf', 5, 1]], fasi: [
    { at: .66, sfx: 'smash', dice: [['vera', 'Che cosa vuole? Ci sarà scritto, da qualche parte!'], ['vecUf', 'Non risponda! Se le risponde, poi *torna!*']] },
    { at: .33, sfx: 'quake', dice: [['doraUf', 'Gentile signora! La sua domanda è stata... è stata letta!'], ['vera', 'Si è fermata un secondo. Lo rifaccia!']], sk: [['firmaquiUf', .3], ['mancaUf', .22], ['codaUf', .18]] }] },
});
