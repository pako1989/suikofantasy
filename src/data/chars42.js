// Dove finiscono i passi: chi combatte, nemici e scontri. ATTENZIONE: contiene la trama di questa storia.
import { CHARS, COMBOS, SKILLS, ENEMIES, FIGHTS } from './chars.js';
Object.assign(CHARS, {
  runaRn: { ...CHARS.runa, name: 'Runa', full: 'Runa', sk: [['lancioRn', 1], ['nenia42Rn', 1], ['lacci', 1], ['brinata', 8]], ris: 'sediciRn', bio: 'Ha freddo da una parte sola.' },
  grigioRn: { name: 'Grigio', full: 'Grigio', role: 'Fratello maggiore', st: { pv: [175, 20], pe: [40, 4], atk: [29, 3.6], dif: [17, 2.2], mag: [10, 1], res: [15, 2], vel: [15, .8] }, mov: 4, rng: 1, sk: [['morso42Rn', 1], ['traversoRn', 1], ['ringhioRn', 1]], ris: 'sediciRn', bio: 'Ha l\'anca che fa male. A chi? Appunto.' },
});
COMBOS.push({ id: 'trazaRn', pair: ['runaRn', 'grigioRn'], name: 'Da Che Parte lo Prendi', pow: 3, area: 1, delay: 22, d: 'Lui a sinistra, lei dall\'altra parte. Non se lo dicono da sedici anni. Colpisce un\'area e fa perdere tempo.' });
Object.assign(SKILLS, {
  lancioRn: { name: 'Lancia Lunga', kind: 'tec', ps: 14, pow: 1.8, range: 3, fx: 'shot', d: 'Prima si guarda dove va. Poi si tira dove andrà. Colpisce da lontano.' },
  nenia42Rn: { name: 'Odore di Casa', kind: 'arte', pe: 12, target: 'ally', range: 4, area: 1, heal: 1.8, cast: 4, el: 'acqua', fx: 'heal', d: 'Lana, zuppa e un po\' di cavolo. Cura chi sta nell\'area.' },
  sediciRn: { name: 'Sedici Inverni', kind: 'ris', target: 'allies', healPct: .55, revive: 1, buff: 'scudo', fx: 'heal', d: 'Di traverso, addosso a tutti. Cura il gruppo e rialza chi è a terra.' },
  morso42Rn: { name: 'Il Maggiore', kind: 'tec', ps: 14, pow: 1.9, range: 1, delay: 8, fx: 'slash', d: 'Un morso solo, senza discutere. Fa perdere tempo.' },
  traversoRn: { name: 'Di Traverso', kind: 'tec', ps: 18, target: 'self', taunt: 1, buff: 'scudo', fx: 'buff', d: 'Si mette in mezzo. I nemici attaccano lui, che è protetto.' },
  ringhioRn: { name: 'Ultimo Avviso', kind: 'tec', ps: 20, pow: 1.5, range: 2, area: 1, spinge: 1, fx: 'wind', d: 'Vuol dire «il prossimo passo è l\'ultimo». Colpisce un\'area e allontana.' },
  // nemici
  carica42Rn: { name: 'Carica', kind: 'tec', ps: 0, pow: 1.35, range: 2, spinge: 1, fx: 'smash' }, grufoloRn: { name: 'Zolle di Ghiaccio', kind: 'tec', ps: 0, pow: 1.1, range: 3, slow: 1, el: 'acqua', fx: 'ice' },
  zampataRn: { name: 'Zampata', kind: 'tec', ps: 0, pow: 1.45, range: 1, delay: 8, fx: 'slash' }, valangaRn: { name: 'Scrolla la Montagna', kind: 'tec', ps: 0, pow: 1.6, range: 9, area: 1, cast: 10, warn: 1, el: 'acqua', fx: 'quake' }, abbraccioRn: { name: 'Vieni Qui', kind: 'tec', ps: 0, pow: 1.3, range: 3, spinge: -2, fx: 'smash' }, ruggitoRn: { name: 'Era Dicembre', kind: 'arte', pe: 0, pow: 1.2, range: 6, slow: 1, cast: 4, fx: 'wind' },
});
const E = o => ({ mov: 4, rng: 1, gold: 0, ...o });
Object.assign(ENEMIES, {
  cinghialeRn: E({ name: 'Cinghiale di Neve', spr: 'cinghialeRn', lv: 8, pv: 118, atk: 34, dif: 13, mag: 20, res: 10, vel: 12, xp: 90, sk: [['carica42Rn', .3], ['grufoloRn', .2]], weak: 'fuoco', drop: ['pozione', .4], nota: 'Non è cattivo. È a casa sua, e nessuno bussa mai.' }),
  orsoRn: E({ name: 'Il Padrone della Tana', spr: 'orsoRn', big: 1, boss: 1, gd: 7, lv: 11, pv: 760, atk: 52, dif: 20, mag: 44, res: 18, vel: 14, xp: 400, sk: [['zampataRn', .26], ['ruggitoRn', .16], ['valangaRn', .22], ['abbraccioRn', .16]], weak: 'fuoco', nota: 'Dormiva da tre settimane. Stava sognando i mirtilli.' }),
});
Object.assign(FIGHTS, {
  cinghialiRn: { arena: 'raduraRn', noflee: 1, lieve: .9, foes: [['cinghialeRn', 5, 2], ['cinghialeRn', 5, 4]] },
  orsoRn: { lieve: .96, clemente: 1.04, arena: 'tanaRn', noflee: 1, music: 'boss', foes: [['orsoRn', 6, 3]], fasi: [
    { at: .66, sfx: 'quake', dice: [['runaRn', 'È sveglio da poco. Gli manca il sonno, non la fame.'], ['runaRn', 'Grigio dice di lasciargli una strada libera.']] },
    { at: .33, sfx: 'smash', dice: [['runaRn', 'Lo so che ti fa male. Lo so. Dopo.']] }] },
});
