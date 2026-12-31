// Pronto, chi parla?: chi combatte, echi e scontri. ATTENZIONE: contiene la trama di questa storia.
import { CHARS, COMBOS, SKILLS, ENEMIES, FIGHTS, ITEMS } from './chars.js';
Object.assign(CHARS, {
  orsolaLz: { name: 'Orsola', full: 'Orsola Binda', role: 'Centralinista di notte', st: { pv: [136, 16], pe: [66, 6], atk: [21, 2.8], dif: [16, 2.1], mag: [22, 2.9], res: [18, 2.3], vel: [16, 1] }, mov: 4, rng: 2, sk: [['spinottoLz', 1], ['tisentoLz', 1], ['incrocioLz', 5]], ris: 'tutteLz', bio: 'Licenziata in città perché ascoltava le telefonate. Le ascolta ancora, ma adesso è di notte.' },
  brizioLz: { name: 'Brizio', full: 'Brizio Corda', role: 'Guardafili', st: { pv: [170, 20], pe: [46, 5], atk: [25, 3.3], dif: [20, 2.6], mag: [14, 1.9], res: [15, 2], vel: [11, .8] }, mov: 3, rng: 1, sk: [['strettaLz', 1], ['scossaLz', 1], ['stagnolaLz', 5]], ris: 'ventisetteLz', bio: 'Una gamba non si piega, per una lite con il palo diciannove. Conosce gli altri ventisei per nome.' },
  savinaLz: { name: 'Savina', full: 'Savina Rosada', role: 'Fornaia', st: { pv: [150, 18], pe: [58, 6], atk: [24, 3.1], dif: [17, 2.2], mag: [19, 2.6], res: [16, 2.1], vel: [14, .9] }, mov: 4, rng: 1, sk: [['infornaLz', 1], ['micheLz', 1], ['farinaLz', 5]], ris: 'treLz', bio: 'Lascia suonare tre volte. Poi fa da sola.' },
});
COMBOS.push(
  { id: 'filoLz', pair: ['orsolaLz', 'brizioLz'], name: 'Linea Diretta', pow: 2.9, area: 1, el: 'luce', delay: 18, d: 'Lui tende il filo, lei infila lo spinotto. Risponde qualcuno di molto arrabbiato. Colpisce un\'area.' },
  { id: 'paneLz', pair: ['orsolaLz', 'savinaLz'], name: 'Pane e Telefono', healPct: .38, buff: 'scudo', target: 'allies', d: 'Chi ha fame non ascolta, chi mangia sì. Cura e protegge tutti.' },
  { id: 'monteLz', pair: ['brizioLz', 'savinaLz'], name: 'Porta Chiusa', pow: 3.1, area: 0, el: 'terra', delay: 22, d: 'Lui la regge, lei la sbatte. Fa perdere molto tempo.' });
Object.assign(SKILLS, {
  spinottoLz: { name: 'Spinotto', kind: 'tec', ps: 18, pow: 1.5, range: 4, spinge: -1, slow: 1, fx: 'slash', d: 'Filo, presa, strattone. Avvicina di una casella e rallenta.' },
  tisentoLz: { name: 'Ti Sento', kind: 'arte', pe: 12, target: 'ally', range: 5, heal: 1.8, buff: 'scudo', cast: 4, fx: 'heal', d: 'Certe volte basta che dall\'altra parte ci sia qualcuno. Cura e protegge un compagno.' },
  incrocioLz: { name: 'Linee Incrociate', kind: 'arte', pe: 16, pow: 1.7, range: 5, area: 1, el: 'luce', delay: 12, cast: 6, fx: 'holy', d: 'Tutti parlano con tutti. Nessuno capisce niente. Colpisce un\'area e fa perdere tempo.' },
  tutteLz: { name: 'Tutte le Linee', kind: 'ris', target: 'foes', pow: 2.7, el: 'luce', delay: 22, fx: 'holy', d: 'Trentasette telefoni, uno squillo solo. Colpisce tutti e fa perdere tempo.' },
  strettaLz: { name: 'Mezzo Giro in Più', kind: 'tec', ps: 18, pow: 1.6, range: 1, spinge: 1, fx: 'smash', d: 'Il manuale dice di fermarsi prima. Spinge via di una casella.' },
  scossaLz: { name: 'Scossa', kind: 'tec', ps: 22, pow: 1.55, range: 3, area: 1, el: 'luce', fx: 'holy', d: '«Non toccare quel filo.» Lo toccano sempre. Colpisce un\'area.' },
  stagnolaLz: { name: 'Stagnola', kind: 'tec', ps: 24, target: 'ally', area: 1, range: 3, buff: 'scudo', haste: 10, fx: 'buff', d: 'Ripara tutto, anche le persone. Chi sta nell\'area è protetto e agisce prima.' },
  ventisetteLz: { name: 'Ventisette Pali', kind: 'ris', pow: 4.2, range: 4, area: 1, el: 'terra', delay: 20, fx: 'smash', d: 'Li chiama per nome. Arrivano. Colpisce un\'area.' },
  infornaLz: { name: 'Colpo di Pala', kind: 'tec', ps: 18, pow: 1.6, range: 2, el: 'fuoco', dot: 1, fx: 'fire', d: 'La pala è ancora calda. Può bruciare.' },
  micheLz: { name: 'Pane del Giorno Prima', kind: 'arte', pe: 14, target: 'ally', area: 1, range: 4, heal: 1.25, cast: 4, fx: 'heal', d: 'È il più buono. Cura chi sta nell\'area.' },
  farinaLz: { name: 'Nuvola di Farina', kind: 'arte', pe: 14, pow: 1.5, range: 4, area: 1, slow: 1, el: 'vento', cast: 5, fx: 'wind', d: 'Per un po\' non si vede niente. Per molto si starnutisce. Colpisce un\'area e rallenta.' },
  treLz: { name: 'Al Terzo Squillo', kind: 'ris', pow: 1.6, hits: 3, range: 3, el: 'fuoco', fx: 'fire', d: 'Uno. Due. Al terzo fa da sola.' },
  // nemici
  ripetiLz: { name: 'Buonasera Buonasera', kind: 'tec', ps: 0, pow: .72, hits: 2, range: 3, fx: 'slash' }, fischioLz: { name: 'Fischio nei Denti', kind: 'arte', pe: 0, pow: 1.4, range: 5, el: 'vento', slow: 1, cast: 6, fx: 'wind' },
  cesoiaLz: { name: 'Taglio Netto', kind: 'tec', ps: 0, pow: 1.4, range: 1, fx: 'slash' }, ordineLz: { name: 'In Regola!', kind: 'tec', ps: 0, pow: 1.45, range: 2, spinge: 1, fx: 'smash' },
  domattinaLz: { name: 'Domattina', kind: 'tec', ps: 0, pow: 1.3, range: 3, delay: 16, ruba: 1, fx: 'slash' }, accavallaLz: { name: 'Tutti Insieme', kind: 'arte', pe: 0, pow: 1.5, range: 9, area: 1, cast: 9, warn: 1, el: 'vento', fx: 'wind' }, cantoLz: { name: 'Canta la Pietra', kind: 'arte', pe: 0, pow: 1.7, range: 9, area: 2, cast: 15, warn: 1, delay: 8, el: 'terra', fx: 'smash' },
});
Object.assign(ITEMS, { cuffiaLz: { name: 'Cuffia di Amalia', slot: 'acc', mod: { mag: 3, res: 2, pv: 20 }, price: 0, d: 'Magia +3, Resistenza +2, PV +20. Quarant\'anni di segreti. Non ne ha perso uno.' }, scarponeLz: { name: 'Scarpone Chiodato', slot: 'acc', mod: { dif: 3, atk: 2, pv: 20 }, price: 0, d: 'Difesa +3, Attacco +2, PV +20. Il compagno è ancora in cima al palo diciannove.' } });
const E = o => ({ mov: 4, rng: 1, gold: 0, ...o });
Object.assign(ENEMIES, {
  ecoLz: E({ name: 'Eco', spr: 'ecoLz', lv: 8, pv: 118, atk: 33, dif: 12, mag: 27, res: 15, vel: 15, rng: 2, xp: 64, sk: [['ripetiLz', .3], ['fischioLz', .2]], weak: 'terra', drop: ['tisana', .4], nota: 'Avanzo di una telefonata. Non è cattivo: vorrebbe solo finire la frase.' }),
  uomoLz: E({ name: 'Uomo della cava', look: 'cesoiaLz', lv: 8, pv: 138, atk: 36, dif: 16, mag: 12, res: 12, vel: 12, xp: 64, sk: [['cesoiaLz', .32]], weak: 'vento', drop: ['pozione', .4], nota: 'Lo pagano a giornata. Oggi non abbastanza.' }),
  rovisLz: E({ name: 'Rovis', look: 'rovisLz', boss: 1, gd: 5, lv: 10, pv: 880, atk: 50, dif: 21, mag: 24, res: 17, vel: 14, mov: 4, xp: 320, sk: [['ordineLz', .34]], weak: 'vento', nota: 'Dice «in regola» con una piccola pausa prima.' }),
  ronzioLz: E({ name: 'Il Ronzio', spr: 'ronzioLz', big: 1, boss: 1, gd: 7, lv: 12, pv: 2500, atk: 62, dif: 24, mag: 58, res: 21, vel: 14, rng: 3, mov: 3, xp: 700, sk: [['domattinaLz', .3], ['accavallaLz', .3]], weak: 'terra', nota: 'Undici anni di chiamate senza risposta. <b>Domattina</b> toglie una mossa per tre turni.' }),
});
Object.assign(FIGHTS, {
  echiLz: { arena: 'paloLz', foes: [['ecoLz', 5, 1], ['ecoLz', 6, 3], ['ecoLz', 5, 5]], noflee: 1 },
  cesoieLz: { arena: 'casaLz', clemente: 1.26, foes: [['rovisLz', 5, 3], ['uomoLz', 4, 1], ['uomoLz', 4, 5]], noflee: 1, music: 'boss', fasi: [{ at: .5, sfx: 'knock', dice: [['rovisLz', 'Sono *in regola!* In regola!'], ['savinaLz', 'La pausa. L\'ha fatta anche adesso.']], foes: [['uomoLz', 6, 0]] }] },
  viaLz: { arena: 'viaLz', foes: [['ecoLz', 5, 1], ['ecoLz', 6, 3], ['ecoLz', 5, 5]], noflee: 1 },
  viaMoltiLz: { arena: 'viaLz', foes: [['ecoLz', 5, 0], ['ecoLz', 6, 2], ['ecoLz', 6, 4], ['ecoLz', 5, 6]], noflee: 1 },
  ronzioLz: { arena: 'montagnaLz', clemente: .97, foes: [['ronzioLz', 5, 2]], noflee: 1, music: 'boss', fasi: [
    { at: .66, sfx: 'bell', dice: [['ronzioLz', 'Buonasera. Mi senti. Mi *senti*. Domattina.'], ['orsolaLz', 'Ti sento. Continua.']], foes: [['ecoLz', 7, 5]] },
    { at: .33, sfx: 'quake', dice: [['brizioLz', 'Canta più forte! La roccia si apre!'], ['savinaLz', 'Tre squilli. Sono finiti.']], sk: [['cantoLz', .28], ['domattinaLz', .28], ['accavallaLz', .24]] }] },
});
