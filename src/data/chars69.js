// Bandiera gialla: una dottoressa, un nostromo, una mozza e un cuoco. Chi sta male combatte peggio: `malato` dice quanto (0-3), regola in eroe() di battle-core.js. ATTENZIONE: contiene la trama di questa storia.
import { S } from '../state.js';
import { CHARS, COMBOS, SKILLS, ENEMIES, FIGHTS } from './chars.js';
import '../coreo69.js';
const come = k => () => Math.min(3, S.flags?.salQr?.[k] ?? 0);
Object.assign(CHARS, {
  eleonoraQr: { name: 'Eleonora', full: 'Eleonora Soldani', role: 'Medico di bordo', st: { pv: [164, 18], pe: [54, 4.6], atk: [20, 2.6], dif: [16, 2.3], mag: [24, 3.1], res: [19, 2.6], vel: [14, 1] }, mov: 4, rng: 2, sk: [['bisturiQr', 1], ['impaccoQr', 1], ['saliQr', 1]], ris: 'giroQr', bio: 'Scrive tutto, dorme poco e mangia dopo. Il «dopo» dura da una settimana.' },
  gusmanoQr: { name: 'Gusmano', full: 'Gusmano', role: 'Nostromo', malato: come('gusmanoQr'), st: { pv: [214, 24], pe: [34, 2.8], atk: [27, 3.5], dif: [20, 2.8], mag: [12, 1.6], res: [15, 2.1], vel: [12, .8] }, mov: 4, rng: 1, sk: [['cimaQr', 1], ['spallataQr', 1], ['cavoQr', 1]], ris: 'ancoraQr', bio: 'Ha scritto «sto benissimo» sulla porta della cuccetta.' },
  nibbiaQr: { name: 'Nibbia', full: 'Nibbia', role: 'Mozza', malato: come('nibbiaQr'), st: { pv: [150, 17], pe: [44, 3.6], atk: [24, 3.2], dif: [14, 2.1], mag: [19, 2.5], res: [15, 2.1], vel: [18, 1.2] }, mov: 6, rng: 4, sk: [['fiocinaQr', 1], ['sartieQr', 1], ['stormoQr', 1]], ris: 'coffaQr', bio: 'Vive in cima all\'albero. Scende per mangiare e per dire che cosa ha visto.' },
  zeffirinoQr: { name: 'Zeffirino', full: 'Zeffirino', role: 'Cuoco di bordo', malato: come('zeffirinoQr'), st: { pv: [186, 21], pe: [46, 3.8], atk: [24, 3.1], dif: [17, 2.4], mag: [21, 2.8], res: [17, 2.4], vel: [13, .9] }, mov: 4, rng: 1, sk: [['mestoloQr', 1], ['brodoQr', 1], ['fornelloQr', 1]], ris: 'pentoloneQr', bio: 'Cucina per mare da trentotto anni. Assaggia sempre tutto, prima degli altri.' },
});
COMBOS.push(
  { id: 'corsiaQr', pair: ['eleonoraQr', 'zeffirinoQr'], name: 'Brodo e Bende', heal: .32, buff: 'scudo', all: 1, solo: 'bandiera', d: 'Uno riempie la ciotola, l\'altra stringe la benda. Cura e protegge tutti.' },
  { id: 'arrembaggioQr', pair: ['gusmanoQr', 'nibbiaQr'], name: 'Issa!', pow: 3, area: 1, delay: 16, solo: 'bandiera', d: 'Lui tira la cima, lei è attaccata dall\'altra parte. Colpisce un\'area e fa perdere tempo.' });
Object.assign(SKILLS, {
  bisturiQr: { name: 'Taglio Netto', kind: 'tec', ps: 16, pow: 1.65, range: 2, delay: 10, fx: 'slash', d: 'Poco profondo, dove fa smettere. Fa perdere tempo.' },
  impaccoQr: { name: 'Fasciatura', kind: 'arte', pe: 11, target: 'ally', range: 4, heal: 2.1, cast: 3, fx: 'heal', d: 'Tre giri e un nodo. Cura molto un compagno.' },
  saliQr: { name: 'Sali da Svenuti', kind: 'arte', pe: 12, pow: 1.7, range: 4, area: 1, el: 'luce', slow: 1, cast: 4, fx: 'bolt', d: 'Bruciano gli occhi a tutti, svenuti o no. Colpisce un\'area e rallenta.' },
  giroQr: { name: 'Giro di Visite', kind: 'ris', target: 'allies', healPct: .5, buff: 'scudo', fx: 'heal', d: 'Passa da tutti, uno per uno, in fretta. Cura e protegge il gruppo.' },
  cimaQr: { name: 'Cima al Collo', kind: 'tec', ps: 16, pow: 1.5, range: 3, spinge: -2, delay: 8, fx: 'slash', d: 'Prende al laccio e tira a sé.' },
  spallataQr: { name: 'Fuori Bordo', kind: 'tec', ps: 18, pow: 1.75, range: 1, spinge: 2, fx: 'smash', d: 'Una spallata che sposta di due caselle.' },
  cavoQr: { name: 'Mi Annoio a Letto', kind: 'tec', ps: 20, target: 'self', buff: 'scudo', taunt: 1, fx: 'buff', d: 'Sta benissimo, e lo dice forte. I nemici se la prendono con lui.' },
  ancoraQr: { name: 'Giù l\'Ancora', kind: 'ris', pow: 4.4, range: 3, area: 1, el: 'acqua', delay: 28, fx: 'smash', d: 'Quella vera. Colpisce un\'area.' },
  fiocinaQr: { name: 'Fiocina', kind: 'tec', ps: 15, pow: 1.7, range: 5, delay: 6, fx: 'shot', d: 'Dall\'alto, con la corda per riprenderla.' },
  sartieQr: { name: 'Su per le Sartie', kind: 'tec', ps: 16, target: 'ally', range: 5, haste: 22, svelta: 70, fx: 'wind', d: 'Fa vedere la strada più corta. Un compagno agisce molto prima.' },
  stormoQr: { name: 'Stormo', kind: 'arte', pe: 11, pow: 1.6, range: 5, area: 1, el: 'vento', cast: 4, fx: 'wind', d: 'Un fischio, e i gabbiani credono che ci sia da mangiare. Colpisce un\'area.' },
  coffaQr: { name: 'Giù dalla Coffa', kind: 'ris', pow: 4.3, range: 5, el: 'vento', delay: 24, fx: 'slash', d: 'Dodici metri di caduta, con la mira.' },
  mestoloQr: { name: 'Mestolata', kind: 'tec', ps: 14, pow: 1.7, range: 1, delay: 12, fx: 'smash', d: 'Ferro battuto, un litro e mezzo. Fa perdere tempo.' },
  brodoQr: { name: 'Brodo Caldo', kind: 'arte', pe: 13, target: 'ally', range: 4, area: 1, heal: 1.5, cast: 4, fx: 'heal', d: 'Cura chi è vicino. Il sale lo aggiunge dopo.' },
  fornelloQr: { name: 'Fornello Alto', kind: 'arte', pe: 12, pow: 1.75, range: 3, area: 0, el: 'fuoco', cast: 3, fx: 'fire', d: 'Una padella d\'olio, e gente che si sposta.' },
  pentoloneQr: { name: 'Pentolone per Trenta', kind: 'ris', pow: 4.1, range: 4, area: 1, el: 'fuoco', delay: 22, fx: 'fire', d: 'Rovesciato dalla parte giusta. Colpisce un\'area.' },
  // gli altri
  tizzoneQr: { name: 'Tizzone', kind: 'tec', ps: 0, pow: 1.3, range: 3, el: 'fuoco', fx: 'fire' }, rematoQr: { name: 'Remo di Piatto', kind: 'tec', ps: 0, pow: 1.35, range: 2, spinge: 1, fx: 'smash' }, pugnoQr: { name: 'Pugno Chiuso', kind: 'tec', ps: 0, pow: 1.4, range: 1, fx: 'smash' }, retataQr: { name: 'Rete', kind: 'tec', ps: 0, pow: 1, range: 4, slow: 1, fx: 'slash' },
  bastaQr: { name: 'Basta Così', kind: 'tec', ps: 0, pow: 1.5, range: 1, delay: 10, fx: 'smash' }, scialuppaQr: { name: 'Largo alla Scialuppa', kind: 'arte', pe: 0, pow: 1.45, range: 9, area: 1, cast: 9, warn: 1, fx: 'smash' },
  portaQr: { name: 'Presa da Pilota', kind: 'tec', ps: 0, pow: 1.4, range: 2, spinge: -1, fx: 'smash' }, fameQr: { name: 'Fame', kind: 'tec', ps: 0, pow: 1.6, range: 1, delay: 8, fx: 'smash' }, ganciQr: { name: 'Ganci da Carico', kind: 'arte', pe: 0, pow: 1.5, range: 9, area: 1, cast: 10, warn: 1, el: 'acqua', fx: 'slash' },
});
const E = o => ({ mov: 4, rng: 1, gold: 0, ...o });
Object.assign(ENEMIES, {
  torciaEQr: E({ name: 'Uomo con la torcia', look: 'torciaQr', lv: 8, pv: 210, atk: 38, dif: 14, mag: 28, res: 12, vel: 13, rng: 2, xp: 70, sk: [['tizzoneQr', .35]], weak: 'acqua', nota: 'Ha paura del fuoco anche lui. Lo tiene lontano dal corpo.' }),
  remoEQr: E({ name: 'Donna col remo', look: 'remoQr', lv: 8, pv: 240, atk: 41, dif: 16, mag: 10, res: 13, vel: 11, rng: 2, xp: 75, sk: [['rematoQr', .35]], weak: 'vento', nota: 'Rema da tre ore, per venire a fare una cosa che non vuole fare.' }),
  marinaioEQr: E({ name: 'Marinaio', look: 'marinaioQr', lv: 9, pv: 260, atk: 44, dif: 17, mag: 10, res: 13, vel: 13, xp: 90, sk: [['pugnoQr', .3], ['retataQr', .2]], weak: 'fuoco', nota: 'Non dorme bene da una settimana. Sente respirare quelli di là.' }),
  sestilioEQr: E({ name: 'Sestilio', look: 'sestilioQr', boss: 1, gd: 4, lv: 10, pv: 900, atk: 64, dif: 19, mag: 50, res: 16, vel: 15, xp: 240, sk: [['bastaQr', .35], ['scialuppaQr', .22]], weak: 'luce', nota: 'Chiede scusa prima di ogni colpo. Il colpo arriva lo stesso.' }),
  affamatoEQr: E({ name: 'Uomo col sacco vuoto', look: 'torciaQr', lv: 10, pv: 230, atk: 45, dif: 15, mag: 10, res: 13, vel: 12, xp: 100, sk: [['pugnoQr', .3]], weak: 'terra', nota: 'Il sacco è grande. Ci entrano otto giorni di pane per quattro persone: li ha contati.' }),
  morganteEQr: E({ name: 'Morgante', look: 'morganteQr', boss: 1, gd: 5, lv: 12, pv: 1620, atk: 82, dif: 21, mag: 70, res: 18, vel: 14, mov: 4, rng: 1, xp: 420, sk: [['fameQr', .3], ['portaQr', .25], ['ganciQr', .22]], weak: 'fuoco', nota: 'Il pilota del porto. Non mangia da due giorni, e colpisce come se avesse mangiato.' }),
});
Object.assign(FIGHTS, {
  torceQr: { arena: 'ponteNQr', clemente: 1.12, music: 'battaglia', noflee: 1, terra: { fuoco: [[4, 1], [5, 4], [6, 0]] }, foes: [['torciaEQr', 6, 2], ['torciaEQr', 7, 4], ['remoEQr', 6, 5], ['remoEQr', 7, 1]] },
  rivoltaQr: { arena: 'ponteAQr', music: 'battaglia', noflee: 1, foes: [['sestilioEQr', 6, 3], ['marinaioEQr', 6, 1], ['marinaioEQr', 6, 5]], fasi: [{ at: .5, sfx: 'hit', dice: [['sestilioEQr', 'Scusa, Gusmano.'], ['gusmanoQr', 'Prego. *Tieni.*']] }] },
  fameQr: { arena: 'ponteNQr', music: 'boss', noflee: 1, foes: [['morganteEQr', 6, 3], ['affamatoEQr', 7, 1], ['affamatoEQr', 7, 5]], fasi: [
    { at: .66, sfx: 'smash', dice: [['morganteEQr', 'È *bianca!* Si vede da qui che è bianca!'], ['zeffirinoQr', 'È per questo che ci sono cascato anch\'io!']] },
    { at: .33, sfx: 'wind', dice: [['morganteEQr', 'Se è veleno... perché siete ancora vivi?'], ['eleonoraQr', 'Perché abbiamo smesso.']] }] },
});
