// Il mondo dopo, capitolo 5: chi si unisce al gruppo, nemici e scontri. ATTENZIONE: contiene la fine del seguito.
import { CHARS, COMBOS, SKILLS, ITEMS, ENEMIES, FIGHTS } from './chars.js';
Object.assign(CHARS, {
  brandoAp: { ...CHARS.brando, name: 'L\'altro Brando', full: 'Brando Tarsk, quello che dormiva', role: 'Oste in ritardo', bio: 'Si è svegliato perché gli mancava il mestolo. Sostiene che la sua minestra fosse migliore. Nessuno può smentirlo.' },
  nivesAp: { ...CHARS.nives, name: 'L\'altra Nives', full: 'Nives Kosel, quella che dormiva', role: 'Medica in arretrato', bio: 'Ha un mondo intero di visite arretrate. La prima cosa che chiede sono le mani.' },
  pesatriceX: { name: 'La Pesatrice', full: 'La Pesatrice', role: 'Inventario', st: { pv: [124, 16], pe: [70, 6.6], atk: [19, 2.7], dif: [16, 2.3], mag: [23, 3], res: [17, 2.3], vel: [13, .7] }, mov: 3, rng: 3, sk: [['taraAp', 1], ['pareggioAp', 1], ['grammoAp', 1], ['stortaAp', 1]], ris: 'patteAp', bio: 'Pesa da sempre. Da poco ha imparato a lasciare le cose storte, e ne parla come di un viaggio all\'estero.' },
});
COMBOS.push(
  { id: 'mestoloAp', pair: ['arenZ', 'brandoAp'], name: 'Il Mestolo Giusto', pow: 3.9, area: 0, el: 'fuoco', delay: 30, d: 'Uno lancia il mestolo, l\'altro sa già dove cadrà. Tre colpi sul bordo: vuol dire che è buona.' },
  { id: 'ostiAp', pair: ['brando', 'brandoAp'], name: 'Due Osti', healPct: .5, buff: 'scudo', target: 'allies', d: 'Litigano sul sale, e intanto servono tutti. Cura e protegge il gruppo.' },
  { id: 'contrappesoAp', pair: ['arenX2', 'pesatriceX'], name: 'Contrappeso', pow: 3.3, area: 1, el: 'vento', delay: 24, d: 'Lui salta su un piatto, il nemico parte dall\'altro. Colpisce un\'area.' });
Object.assign(SKILLS, {
  taraAp: { name: 'Tara', kind: 'tec', ps: 18, pow: 1.6, range: 2, delay: 14, fx: 'smash', d: 'Toglie dal conto quello che non serve. Di solito, l\'equilibrio. Fa perdere tempo al bersaglio.' },
  pareggioAp: { name: 'Fare Pari', kind: 'arte', pe: 16, range: 6, target: 'ally', heal: 2, cast: 5, fx: 'heal', d: 'Rimette sul piatto quello che è stato tolto. Cura un compagno.' },
  grammoAp: { name: 'Un Grammo di Troppo', kind: 'arte', pe: 20, pow: 1.8, range: 6, area: 1, el: 'vento', cast: 8, fx: 'bolt', d: 'Leggerissimo, e nel posto sbagliato. Colpisce un\'area.' },
  stortaAp: { name: 'Che Resti Storta', kind: 'arte', pe: 18, range: 6, target: 'ally', heal: .8, buff: 'furia', cast: 4, fx: 'buff', d: 'Lascia pendere le cose dalla parte di un compagno. Lo cura un poco e lo rende più forte.' },
  patteAp: { name: 'Pari e Patta', kind: 'ris', target: 'foes', pow: 2.7, el: 'vento', delay: 22, fx: 'bolt', d: 'Mette tutti i nemici su un piatto solo, e poi alza l\'altro. Colpisce tutti i nemici.' },
  // nemici
  soffioAp: { name: 'Soffio sul Collo', kind: 'tec', ps: 0, pow: 1.4, range: 2, delay: 8, fx: 'slash' }, brividoAp: { name: 'Brivido', kind: 'arte', pe: 0, pow: 1.35, range: 5, area: 1, cast: 8, slow: 1, el: 'acqua', fx: 'ice' },
  gambaAp: { name: 'Gamba che Balla', kind: 'tec', ps: 0, pow: 1.55, range: 1, delay: 14, fx: 'smash' },
  assenzaAp: { name: 'Nessuno a Tavola', kind: 'arte', pe: 0, pow: 1.55, range: 8, area: 1, cast: 12, warn: 1, el: 'acqua', slow: 1, fx: 'ice' }, trascinaAp: { name: 'Si Accomodi', kind: 'tec', ps: 0, pow: 1.7, range: 3, delay: 14, fx: 'smash' },
  invernoAp: { name: 'Il Primo Inverno', kind: 'arte', pe: 0, pow: 1.9, range: 9, area: 2, cast: 18, warn: 1, el: 'acqua', delay: 8, fx: 'ice' },
});
Object.assign(ITEMS, { mestolinoAp: { name: 'Mestolino di Scorta', slot: 'acc', mod: { atk: 12, dif: 10, pv: 120 }, price: 0, d: 'Attacco +12, Difesa +10, PV +120. Piccolo, ammaccato, sempre pronto. Per quando qualcuno prende quello grande.' } });
const E = o => ({ mov: 4, rng: 1, ...o });
Object.assign(ENEMIES, {
  spifferoAp: E({ name: 'Spiffero', spr: 'spifferoAp', lv: 24, pv: 540, atk: 108, dif: 44, mag: 100, res: 48, vel: 21, rng: 2, xp: 310, gold: 0, sk: [['soffioAp', .3], ['brividoAp', .3]], weak: 'fuoco', drop: ['pozione3', .4] }),
  sediaAp: E({ name: 'Sedia Vuota', spr: 'sediaAp', lv: 24, pv: 760, atk: 120, dif: 62, mag: 60, res: 42, vel: 14, mov: 3, xp: 350, gold: 0, sk: [['gambaAp', .4]], weak: 'terra', drop: ['tisana3', .35] }),
  vuotoAp: E({ name: 'Il Posto Vuoto', spr: 'vuotoAp', big: 1, boss: 1, gd: 9, lv: 27, pv: 6300, atk: 134, dif: 64, mag: 130, res: 64, vel: 25, rng: 2, xp: 2600, gold: 0, sk: [['assenzaAp', .3], ['trascinaAp', .3]], weak: 'fuoco', nota: 'Non odia nessuno. Vuole solo che qualcuno si sieda.' }),
});
const freddo = 'Il freddo esce dalle crepe. ';
Object.assign(FIGHTS, {
  spifferiAp: { arena: 'pianaAp', lieve: .88, foes: [['spifferoAp', 6, 1], ['spifferoAp', 6, 5], ['sediaAp', 7, 3]], noflee: 1, music: 'battaglia', meta: { k: 'proteggi', titolo: 'Proteggi Primo', chi: 'primoTn', nome: 'Primo', x: 0, y: 1, pv: .85, perso: 'Gli Spifferi hanno portato via Primo per dodici passi. Poi Secondo l\'ha ripreso per la tunica.', spiega: freddo + 'Cerca Primo, e <b>Primo non deve cadere</b>. Chi si difende accanto a lui lo ripara. Le cure funzionano anche su di lui.' } },
  ponteAp: { arena: 'rivaAp', lieve: .88, foes: [['sediaAp', 6, 1], ['sediaAp', 6, 5], ['spifferoAp', 7, 3]], noflee: 1, music: 'battaglia', meta: { k: 'resisti', titolo: 'La riva', turni: 15, almeno: 3, arrivi: [['spifferoAp', 8, 2], ['sediaAp', 8, 4], ['spifferoAp', 8, 3]], perso: 'La riva ha ceduto di un passo. Brando ha detto un numero, e l\'ha ripresa.', spiega: freddo + 'Dalla riva ne salgono sempre altri: basta che <b>qualcuno resti in piedi</b> finché il conto dei vostri turni arriva a zero.' } },
  boscoAp: { arena: 'pianaAp', lieve: .84, foes: [['spifferoAp', 5, 2], ['spifferoAp', 5, 4], ['sediaAp', 6, 3, { name: 'Sedia di Primo', scappa: 1, sk: [], mov: 2, pv: 700 }]], noflee: 1, music: 'lama', meta: { k: 'ferma', titolo: 'Ferma la sedia piccola', turni: 13, perso: 'La sedia è arrivata alla crepa. Loredana le ha tirato una corda, e lei è tornata indietro offesa.', spiega: 'Una Sedia Vuota <b>porta il freddo verso il paese</b>. Conta solo lei: va fermata prima che finiscano i vostri turni.' } },
  campoAp: { arena: 'pianaAp', lieve: .9, foes: [['sediaAp', 5, 2], ['spifferoAp', 6, 0], ['spifferoAp', 6, 5], ['sediaAp', 7, 3]], noflee: 1, music: 'battaglia' },
  vuotoAp: { arena: 'vuotoAp', lieve: .94, clemente: .85, foes: [['vuotoAp', 6, 3], ['sediaAp', 4, 5]], music: 'boss', noflee: 1, fasi: [
    { at: .66, sfx: 'smash', dice: [['arenX2', 'Vuole che ci sediamo.'], ['arenZ', 'Io ci stavo per cascare. È comoda, da lontano.'], ['aren', 'Restiamo in piedi. Cena in piedi.']], foes: [['spifferoAp', 4, 0]] },
    { at: .33, sfx: 'quake', dice: [['primoTn', 'È il mio freddo! Lo conosco! Quando fa così ha paura!'], ['giudiceX', 'Signori. La corte vi prega di sbrigarvi.'], ['aren', 'Tutti e tre. Al tre.']], sk: [['invernoAp', .3], ['assenzaAp', .25], ['trascinaAp', .25]] }] },
});
