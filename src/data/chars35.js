// Prima mangiano le bestie: chi vive alla Cambiata, nemici e scontri. ATTENZIONE: contiene la trama di questa storia.
import { S } from '../state.js';
import { CHARS, COMBOS, SKILLS, ENEMIES, FIGHTS, ITEMS } from './chars.js';
// Com'è stata avvicinata la bestia, volta per volta: 'mano', 'corda' o 'libero' (lo decide governo.js)
export const modi = () => S.flags.modiDr || [], volteDr = k => modi().filter(q => q === k).length;
Object.assign(CHARS, {
  gelsaDr: { name: 'Gelsa', full: 'Gelsa Strame', role: 'Stalliera', st: { pv: [140, 17], pe: [58, 6], atk: [21, 2.9], dif: [17, 2.3], mag: [19, 2.5], res: [16, 2.1], vel: [16, 1.1] }, mov: 4, rng: 1, sk: [['forconeDr', 1], ['bruscaDr', 1], ['fischioDr', 1], ['stallaDr', 10]], ris: 'mandriaDr', bio: 'Riconosce un cavallo dal passo e una persona da come lo lega. Dorme poco, mangia per ultima.' },
  santeDr: { name: 'Sante', full: 'Sante Morso', role: 'Capostalla', st: { pv: [168, 20], pe: [44, 4], atk: [23, 3], dif: [20, 2.6], mag: [16, 2.1], res: [17, 2.2], vel: [9, .7] }, mov: 3, rng: 1, sk: [['staccioDr', 1], ['fumoDr', 1], ['redineDr', 10]], ris: 'quarantaDr', bio: 'Settantaquattro anni, quaranta dei quali alla Cambiata. Degli altri trentaquattro non parla.' },
  manlioDr: { name: 'Manlio', full: 'Manlio Strame', role: 'Trombettiere', st: { pv: [148, 18], pe: [52, 5], atk: [23, 3.1], dif: [16, 2.1], mag: [17, 2.2], res: [15, 2], vel: [18, 1.2] }, mov: 4, rng: 2, sk: [['caricaDr', 1], ['svegliaDr', 1], ['ritirataDr', 10]], ris: 'silenzioDr', bio: 'Due anni di guerra. Ha imparato nove squilli e a dormire in piedi. Il secondo gliel\'avevano insegnato i cavalli.' },
  // Non obbedisce per forza: come si comporta al suo turno dipende da come lo si è avvicinato
  pastinaDr: { name: 'Pastina', full: 'Pastina', role: 'Bestia', st: { pv: [190, 23], pe: [40, 4], atk: [27, 3.6], dif: [20, 2.6], mag: [24, 3.2], res: [19, 2.5], vel: [15, 1] }, mov: 5, rng: 1, sk: [['morsoDr', 1], ['starnutoDr', 1], ['codaDr', 10]], ris: 'fiatoDr', bio: 'Prende il nome da quello in cui è caduto.',
    turno(core, u) {
      const M = modi(), k = M.at(-1); if (!k) return null; if (u.ascolta) { u.ascolta = 0; return { dice: 'Ti ascolta' }; }
      if (k === 'corda') return { dice: 'La corda tira', male: .035 };
      if (k === 'libero') { if (!u.foga) { u.foga = 1; u.atk = Math.round(u.atk * 1.18); u.mag = Math.round(u.mag * 1.18); } return { solo: 1, dice: 'Decide lui' }; }
      if (volteDr('mano') > 1) return null; u.volta = !u.volta; return u.volta ? { dice: 'Ti guarda' } : { solo: 1, dice: 'Fa di testa sua' };
    } },
});
COMBOS.push(
  { id: 'fratelliDr', pair: ['gelsaDr', 'manlioDr'], name: 'Alzati, è Tardi', pow: 2.9, area: 0, el: 'vento', delay: 20, d: 'Lui suona, lei toglie la coperta. Funzionava anche a sei anni. Fa perdere molto tempo.' },
  { id: 'mestiereDr', pair: ['gelsaDr', 'santeDr'], name: 'Il Mestiere', healPct: .36, buff: 'scudo', target: 'allies', d: 'Quattro mani, una brusca, nessuna parola. Cura e protegge tutti.' },
  { id: 'minestraDr', pair: ['gelsaDr', 'pastinaDr'], name: 'Minestra Bollente', pow: 2.9, area: 1, el: 'fuoco', delay: 14, d: 'Lei lancia il secchio, lui ci soffia sopra. Colpisce un\'area.' });
Object.assign(SKILLS, {
  forconeDr: { name: 'Forcone', kind: 'tec', ps: 18, pow: 1.6, range: 2, spinge: 1, fx: 'slash', d: 'Come con il fieno, ma il fieno non insulta. Allontana il bersaglio di una casella.' },
  bruscaDr: { name: 'Brusca e Striglia', kind: 'arte', pe: 11, target: 'ally', range: 4, heal: 1.8, buff: 'scudo', cast: 4, fx: 'heal', d: 'Dal collo alla groppa, sempre nel verso del pelo. Cura e protegge.' },
  fischioDr: { name: 'Fischio', kind: 'tec', ps: 14, target: 'self', chiama: 18, buff: 'scudo', fx: 'buff', d: 'Due note, la seconda più bassa. Pastina agisce prima, e a quel turno ti ascolta. Protegge anche te.' },
  stallaDr: { name: 'Calcio di Mula', kind: 'tec', ps: 28, pow: 2.1, range: 1, delay: 14, el: 'terra', fx: 'smash', d: 'Gliel\'ha insegnato una mula. Fa perdere tempo.' },
  mandriaDr: { name: 'Cancello Aperto', kind: 'ris', target: 'foes', pow: 2.6, el: 'terra', delay: 20, fx: 'quake', d: 'Ventidue cavalli hanno sentito il fischio. Colpisce tutti e fa perdere tempo.' },
  staccioDr: { name: 'Colpo di Badile', kind: 'tec', ps: 18, pow: 1.65, range: 1, delay: 8, fx: 'smash', d: 'Lento, basso, preciso. Fa perdere tempo.' },
  fumoDr: { name: 'Due Tiri di Pipa', kind: 'tec', ps: 20, target: 'ally', area: 1, range: 3, buff: 'scudo', haste: 10, fx: 'buff', d: 'Non c\'è mai stata una fretta vera. Chi sta nell\'area è protetto e agisce prima.' },
  redineDr: { name: 'Redini Corte', kind: 'arte', pe: 14, pow: 1.7, range: 5, slow: 1, delay: 10, el: 'terra', cast: 5, fx: 'quake', d: 'Le mani si ricordano una cosa che lui vorrebbe dimenticare. Può rallentare.' },
  quarantaDr: { name: 'Quarant\'Anni', kind: 'ris', pow: 4.1, range: 4, area: 1, el: 'terra', delay: 20, fx: 'quake', d: 'Tutti quelli di cui non parla, in una volta sola. Colpisce un\'area.' },
  caricaDr: { name: 'Carica', kind: 'tec', ps: 18, pow: 1.6, range: 4, el: 'vento', fx: 'wind', d: 'Uno squillo in faccia. Da vicino è peggio di una lancia.' },
  svegliaDr: { name: 'Sveglia', kind: 'arte', pe: 13, target: 'ally', area: 1, range: 4, buff: 'furia', haste: 14, cast: 4, fx: 'buff', d: 'Chi sta nell\'area attacca più forte e agisce prima. Nessuno ringrazia.' },
  ritirataDr: { name: 'Ritirata', kind: 'arte', pe: 16, pow: 1.6, range: 5, area: 1, delay: 10, el: 'vento', cast: 5, fx: 'wind', d: 'La suona benissimo. Colpisce un\'area e fa perdere tempo.' },
  silenzioDr: { name: 'Il Silenzio', kind: 'ris', target: 'foes', pow: 2.5, el: 'vento', delay: 24, fx: 'wind', d: 'Lo squillo della sera. Per un momento smettono tutti.' },
  morsoDr: { name: 'Morso', kind: 'tec', ps: 14, pow: 1.7, range: 1, fx: 'slash', d: 'I denti sono nuovi. Vanno provati.' },
  starnutoDr: { name: 'Starnuto', kind: 'arte', pe: 10, pow: 1.65, range: 4, area: 1, el: 'fuoco', cast: 4, fx: 'fire', d: 'È la paglia. Colpisce un\'area.' },
  codaDr: { name: 'Coda', kind: 'tec', ps: 24, pow: 1.7, range: 1, area: 1, spinge: 1, fx: 'smash', d: 'Si gira per guardarsi intorno, e intorno non c\'è più nessuno. Colpisce un\'area e allontana.' },
  fiatoDr: { name: 'Fiato di Minestra', kind: 'ris', target: 'foes', pow: 2.8, el: 'fuoco', delay: 14, fx: 'fire', d: 'Sa ancora un po\' di brodo. Colpisce tutti.' },
  // nemici
  azzannaDr: { name: 'Azzanno', kind: 'tec', ps: 0, pow: 1.35, range: 1, fx: 'slash' }, reteDr: { name: 'Rete da Vitelli', kind: 'tec', ps: 0, pow: 1.1, range: 3, slow: 1, delay: 8, fx: 'slash' }, saccoDr: { name: 'Svelto, nel Sacco', kind: 'tec', ps: 0, pow: 1.45, range: 1, fx: 'smash' },
  cavezzaDr: { name: 'Cavezza', kind: 'tec', ps: 0, pow: 1.4, range: 4, spinge: -2, fx: 'slash' }, misuraDr: { name: 'Prendere le Misure', kind: 'arte', pe: 0, pow: 1.5, range: 9, area: 1, cast: 9, warn: 1, el: 'terra', fx: 'quake' },
  avantiDr: { name: 'Avanti!', kind: 'tec', ps: 0, pow: 1.45, range: 2, spinge: 1, fx: 'smash' }, dietroDr: { name: 'Indietro!', kind: 'tec', ps: 0, pow: 1.3, range: 5, spinge: -2, fx: 'slash' }, fuocoDr: { name: 'Fuoco!', kind: 'arte', pe: 0, pow: 1.5, range: 9, area: 1, cast: 9, warn: 1, el: 'fuoco', fx: 'fire' }, tuttiDr: { name: 'Tutti gli Ordini Insieme', kind: 'arte', pe: 0, pow: 1.75, range: 9, area: 2, cast: 15, warn: 1, delay: 8, el: 'terra', fx: 'quake' },
});
Object.assign(ITEMS, { ferroDr: { name: 'Ferro Senza Chiodi', slot: 'acc', mod: { dif: 3, vel: 2, pv: 30 }, price: 0, d: 'Difesa +3, Velocità +2, PV +30. Troppo largo per qualunque cavallo.' } });
const E = o => ({ mov: 4, rng: 1, gold: 0, ...o });
Object.assign(ENEMIES, {
  lupoDr: E({ name: 'Lupo d\'Ottobre', spr: 'grigio', lv: 8, pv: 122, atk: 39, dif: 11, mag: 10, res: 11, vel: 18, mov: 5, xp: 62, sk: [['azzannaDr', .35]], weak: 'fuoco', drop: ['pozione', .4], nota: 'Di solito alla Cambiata non ci vengono. Stavolta c\'è un odore nuovo.' }),
  sgherroDr: E({ name: 'Uomo del Conte', look: 'sgherroDr', lv: 9, pv: 138, atk: 42, dif: 15, mag: 12, res: 12, vel: 13, xp: 70, sk: [['reteDr', .24], ['saccoDr', .24]], weak: 'vento', drop: ['tisana', .4], nota: 'Ha un sacco vuoto e l\'aria di chi è pagato a peso.' }),
  braceDr: E({ name: 'Dottor Brace', look: 'braceDr', boss: 1, gd: 5, lv: 10, pv: 1020, atk: 82, dif: 20, mag: 78, res: 20, vel: 16, rng: 2, mov: 4, xp: 360, sk: [['cavezzaDr', .34], ['misuraDr', .28]], weak: 'vento', nota: 'Sa tutto dei draghi, tranne perché non ce ne sono più. <b>Cavezza</b> tira a sé di due caselle.' }),
  bardaturaDr: E({ name: 'La Bardatura', spr: 'bardaturaDr', big: 1, boss: 1, gd: 7, lv: 12, pv: 2400, atk: 103, dif: 24, mag: 96, res: 21, vel: 14, rng: 2, mov: 3, xp: 720, sk: [['avantiDr', .24], ['dietroDr', .22], ['fuocoDr', .24]], weak: 'fuoco', nota: 'Quaranta selle, e nessuno sotto. Ha ubbidito così a lungo che ha imparato a farlo da sola.' }),
});
const FINE = { arena: 'stradeDr', noflee: 1, music: 'boss', fasi: [
  { at: .66, sfx: 'bell', dice: [['santeDr', 'Non gridate! *Nessuno gridi più niente!* Fa tutto quello che sente!'], ['manlioDr', 'Dillo a tremila persone, Sante.']] },
  { at: .33, sfx: 'quake', dice: [['gelsaDr', 'È vuota. Sta cercando qualcuno da mettere dentro.'], ['santeDr', 'Guarda le briglie, non gli occhi. Gli occhi non ci sono.']], sk: [['tuttiDr', .28], ['avantiDr', .24], ['fuocoDr', .24]] }] };
Object.assign(FIGHTS, {
  lupiDr: { arena: 'cortileDr', foes: [['lupoDr', 5, 1], ['lupoDr', 6, 4]], noflee: 1 },
  razziaDr: { arena: 'cortileLDr', foes: [['sgherroDr', 7, 0], ['sgherroDr', 7, 2], ['sgherroDr', 7, 3], ['sgherroDr', 7, 5]], campo: { w: 12, muri: [[5, 0], [5, 1], [5, 4], [5, 5]], alto: [[2, 1], [3, 1]] }, noflee: 1 },
  braceDr: { arena: 'selleriaDr', noflee: 1, music: 'boss', foes: [['braceDr', 5, 3], ['sgherroDr', 4, 1], ['sgherroDr', 4, 5]], fasi: [{ at: .5, sfx: 'knock', dice: [['braceDr', 'Non gli faccio male. Gli insegno a *stare*.'], ['gelsaDr', 'Ci sta già. È lei che si muove troppo.']], foes: [['sgherroDr', 6, 0]] }] },
  bardaturaDr: { ...FINE, foes: [['bardaturaDr', 5, 2]] },
});
