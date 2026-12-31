// Il Gioco dell'Oca del Conte: una perita, un'oca, un postino. E quello che il tabellone ci mette contro.
import { CHARS, COMBOS, SKILLS, ENEMIES, FIGHTS } from './chars.js';
import '../coreo68.js';
Object.assign(CHARS, {
  zelindaOc: { name: 'Zelinda', full: 'Zelinda Arpa', role: 'Perita stimatrice', st: { pv: [168, 19], pe: [50, 4.2], atk: [22, 2.9], dif: [17, 2.4], mag: [23, 3], res: [18, 2.5], vel: [14, 1] }, mov: 4, rng: 2, sk: [['metroOc', 1], ['stimaOc', 1], ['ricevutaOc', 1]], ris: 'totaleOc', bio: 'Dà un prezzo alle cose da vent\'anni. Ha sbagliato una volta sola, e non sa ancora quale.' },
  pancraziaOc: { name: 'Pancrazia', full: 'Pancrazia', role: 'Arbitro', st: { pv: [184, 21], pe: [44, 3.6], atk: [25, 3.3], dif: [17, 2.4], mag: [18, 2.4], res: [16, 2.2], vel: [16, 1.1] }, mov: 5, rng: 1, sk: [['beccoOc', 1], ['falloOc', 1], ['starnazzoOc', 1]], ris: 'quattordiciOc', bio: 'È un\'oca. Conosce il regolamento a memoria, e non le piace come è scritto.' },
  tibaldoOc: { name: 'Tibaldo', full: 'Tibaldo Vento', role: 'Postino', st: { pv: [178, 20], pe: [48, 4], atk: [23, 3], dif: [18, 2.5], mag: [21, 2.8], res: [17, 2.4], vel: [15, 1] }, mov: 5, rng: 3, sk: [['raccomandataOc', 1], ['cartolinaOc', 1], ['espressoOc', 1]], ris: 'arretratiOc', bio: 'Undici anni in fondo a un pozzo. La posta, però, l\'ha smistata lo stesso.' },
});
COMBOS.push(
  { id: 'regolaOc', pair: ['zelindaOc', 'pancraziaOc'], name: 'Regola Scritta Male', pow: 2.9, area: 1, delay: 18, el: 'tempo', solo: 'oca', d: 'Una trova il cavillo. L\'altra fischia. Colpisce un\'area e fa perdere tempo.' },
  { id: 'consegnaOc', pair: ['zelindaOc', 'tibaldoOc'], name: 'Firmi Qui', heal: .3, buff: 'scudo', all: 1, solo: 'oca', d: 'Una ricevuta, un pacco, un po\' di ragù. Cura e protegge tutti.' });
Object.assign(SKILLS, {
  metroOc: { name: 'Metro a Nastro', kind: 'tec', ps: 16, pow: 1.65, range: 3, delay: 12, fx: 'slash', d: 'Due metri e quaranta. Quando torna indietro, torna di colpo. Fa perdere tempo.' },
  stimaOc: { name: 'Difetto Nascosto', kind: 'arte', pe: 12, pow: 1.85, range: 4, area: 0, el: 'tempo', cast: 4, fx: 'bolt', d: 'Ne trova sempre uno. Basta guardare dove gli altri hanno verniciato.' },
  ricevutaOc: { name: 'Ricevuta', kind: 'arte', pe: 11, target: 'ally', range: 4, area: 1, heal: 1.6, cast: 4, fx: 'heal', d: 'Certifica che il danno non c\'è mai stato. Cura chi è vicino.' },
  totaleOc: { name: 'Totale', kind: 'ris', pow: 4.3, range: 4, area: 1, el: 'tempo', delay: 28, fx: 'bolt', d: 'Tira la riga in fondo alla pagina. Colpisce un\'area.' },
  beccoOc: { name: 'Becco Ufficiale', kind: 'tec', ps: 14, pow: 1.75, range: 1, delay: 8, fx: 'slash', d: 'È nel regolamento. Pagina due, in piccolo.' },
  falloOc: { name: 'Fallo!', kind: 'tec', ps: 20, pow: 1.1, range: 4, delay: 26, fx: 'wind', d: 'Fischia, e indica. Il nemico discute, e intanto perde molto tempo.' },
  starnazzoOc: { name: 'Reclamo', kind: 'arte', pe: 11, pow: 1.6, range: 3, area: 1, el: 'vento', cast: 4, fx: 'wind', d: 'A voce alta, con le ali aperte. Colpisce un\'area.' },
  quattordiciOc: { name: 'Quattordici Oche', kind: 'ris', target: 'foes', pow: 3, el: 'vento', delay: 24, fx: 'wind', d: 'Le altre tredici stavano aspettando. Colpisce tutti.' },
  raccomandataOc: { name: 'Raccomandata', kind: 'tec', ps: 16, pow: 1.7, range: 4, delay: 8, fx: 'shot', d: 'Va consegnata a mano. Anche da lontano.' },
  cartolinaOc: { name: 'Cartolina', kind: 'arte', pe: 12, target: 'ally', range: 5, heal: 1.8, buff: 'scudo', cast: 4, fx: 'heal', d: '«Sto bene, spero di te.» Cura e protegge.' },
  espressoOc: { name: 'Espresso', kind: 'tec', ps: 18, target: 'ally', range: 5, haste: 24, svelta: 70, fx: 'buff', d: 'Consegna in giornata. Un compagno agisce molto prima.' },
  arretratiOc: { name: 'Undici Anni di Arretrati', kind: 'ris', pow: 4.2, range: 4, area: 1, el: 'terra', delay: 28, fx: 'smash', d: 'Tutta insieme. Colpisce un\'area.' },
  // il tabellone
  passaOc: { name: 'Tocca a Me', kind: 'tec', ps: 0, pow: 1.35, range: 1, spinge: 1, fx: 'smash' }, rotolaOc: { name: 'Rotolata', kind: 'tec', ps: 0, pow: 1.4, range: 3, dash: 1, fx: 'smash' },
  gambaOc: { name: 'Gamba Zoppa', kind: 'tec', ps: 0, pow: 1.4, range: 1, delay: 10, fx: 'smash' }, accomodatiOc: { name: 'Si Accomodi', kind: 'tec', ps: 0, pow: 1.1, range: 3, delay: 20, fx: 'smash' },
  unoOc: { name: 'Uno', kind: 'tec', ps: 0, pow: .8, range: 2, fx: 'smash' }, quattroOc: { name: 'Quattro', kind: 'tec', ps: 0, pow: 1.5, range: 4, dash: 1, delay: 8, fx: 'smash' }, seiOc: { name: 'Sei', kind: 'arte', pe: 0, pow: 1.6, range: 9, area: 1, cast: 12, warn: 1, el: 'terra', fx: 'quake' }, dueDueOc: { name: 'Di Nuovo Due', kind: 'tec', ps: 0, pow: 1.3, range: 2, area: 1, fx: 'smash' },
});
const E = o => ({ mov: 4, rng: 1, gold: 0, ...o });
Object.assign(ENEMIES, {
  pedinaOc: E({ name: 'Segnaposto rosso', spr: 'pedinaROc', lv: 8, pv: 250, atk: 40, dif: 15, mag: 10, res: 13, vel: 11, xp: 80, sk: [['passaOc', .3], ['rotolaOc', .25]], weak: 'fuoco', nota: 'Gioca dal 1741. Non ha mai superato la ventotto.' }),
  pedinaVerOc: E({ name: 'Segnaposto verde', spr: 'pedinaVOc', lv: 8, pv: 230, atk: 38, dif: 14, mag: 10, res: 13, vel: 14, xp: 80, sk: [['rotolaOc', .4]], weak: 'vento', nota: 'Dice che i dadi ce l\'hanno con lui. Ha ragione.' }),
  pedinaGiaOc: E({ name: 'Segnaposto giallo', spr: 'pedinaGOc', lv: 8, pv: 270, atk: 42, dif: 17, mag: 10, res: 14, vel: 9, xp: 80, sk: [['passaOc', .4]], weak: 'tempo', nota: 'Bara. Lo sanno tutti, e perde lo stesso.' }),
  sediaCOc: E({ name: 'Sedia da cucina', spr: 'sediaCOc', lv: 9, pv: 280, atk: 44, dif: 16, mag: 10, res: 14, vel: 12, xp: 95, sk: [['gambaOc', .3], ['accomodatiOc', .2]], weak: 'fuoco', nota: 'Vuole che qualcuno ci si sieda. Insiste.' }),
  sediaRCOc: E({ name: 'Sedia buona', spr: 'sediaRCOc', lv: 9, pv: 320, atk: 48, dif: 18, mag: 10, res: 15, vel: 10, xp: 110, sk: [['accomodatiOc', .35]], weak: 'vento', nota: 'Quella che si tiene per gli ospiti. Non l\'ha mai usata nessuno.' }),
  dadoCOc: E({ name: 'Il Dado', spr: 'dadoCOc', boss: 1, big: 1, gd: 5, lv: 11, pv: 1950, atk: 81, dif: 20, mag: 76, res: 17, vel: 14, xp: 380, sk: [['quattroOc', .3], ['dueDueOc', .25], ['unoOc', .15], ['seiOc', .22]], weak: 'vento', nota: 'Fa quello che esce. Con l\'<b>uno</b> tira il fiato, con il <b>sei</b> conviene spostarsi.' }),
});
Object.assign(FIGHTS, {
  pedineOc: { arena: 'stazioneOc', music: 'battaglia', noflee: 1, foes: [['pedinaOc', 6, 3], ['pedinaVerOc', 6, 5], ['pedinaGiaOc', 7, 1]] },
  sedieOc: { arena: 'sedieOc', music: 'battaglia', noflee: 1, lieve: 1.12, foes: [['sediaRCOc', 7, 3], ['sediaCOc', 6, 1], ['sediaCOc', 6, 5], ['sediaCOc', 7, 6]] },
  dadoOc: { arena: 'salaOc', music: 'boss', noflee: 1, clemente: 1.12, foes: [['dadoCOc', 6, 3]], fasi: [
    { at: .66, sfx: 'smash', dice: [['pancraziaOc', 'Il regolamento dice che il Dado si tira. Non dice *chi* lo tira!'], ['tibaldoOc', 'Io ho le mani occupate! C\'è il piatto!']] },
    { at: .33, sfx: 'quake', dice: [['zelindaOc', 'Ha uno spigolo consumato. A sinistra. Qualcuno ci ha *barato*, con questo.'], ['pancraziaOc', 'Il giallo! *Lo sapevo!*']] }] },
});
