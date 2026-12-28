// Contatevi: chi combatte, nemici e scontri. ATTENZIONE: contiene la trama di questa storia.
import { S } from '../state.js';
import { CHARS, COMBOS, SKILLS, ENEMIES, FIGHTS } from './chars.js';
Object.assign(CHARS, {
  tulliaFl: { name: 'Tullia', full: 'Tullia', role: 'Sergente', st: { pv: [158, 19], pe: [46, 4], atk: [27, 3.4], dif: [18, 2.4], mag: [16, 2], res: [16, 2.1], vel: [15, .9] }, mov: 5, rng: 1, sk: [['piccozzaFl', 1], ['contateviFl', 1], ['cordaFl', 1]], ris: 'tuttiFl', bio: 'Conta. Se rispondono tutti, dorme.' },
  folcoFl: { name: 'Folco', full: 'Folco', role: 'Caporale di cucina', st: { pv: [182, 21], pe: [38, 3], atk: [25, 3.1], dif: [23, 2.9], mag: [11, 1.4], res: [15, 2], vel: [10, .7] }, mov: 4, rng: 1, sk: [['paiuoloFl', 1], ['dietroFl', 1], ['paneFl', 1]], ris: 'tuttiFl', bio: 'Otto dita, quarant\'anni di servizio e gli occhi sempre stanchi.' },
  ornellaFl: { name: 'Ornella', full: 'Ornella', role: 'Medica', st: { pv: [130, 16], pe: [68, 7], atk: [17, 2.2], dif: [15, 2], mag: [23, 2.9], res: [19, 2.4], vel: [13, .8] }, mov: 4, rng: 4, sk: [['cucireFl', 1], ['statisticaFl', 1], ['saleFl', 1]], ris: 'tuttiFl', bio: 'Dice le cose come stanno. Una volta sola non l\'ha fatto.' },
  mirellaFl: { name: 'Mirella', full: 'Mirella', role: 'Esploratrice', st: { pv: [132, 16], pe: [44, 4], atk: [26, 3.3], dif: [14, 1.9], mag: [15, 1.9], res: [14, 1.9], vel: [19, 1.2] }, mov: 6, rng: 4, sk: [['fiondaFl', 1], ['valangaFl', 1], ['spintaFl', 1]], ris: 'tuttiFl', bio: 'Passa dove gli altri non passano. Poi si gira a vedere chi manca.' },
  sorenFl: { get name() { return S.flags?.elekFl ? 'Elek' : 'Sòren'; }, full: 'Il prigioniero', role: 'Prigioniero', st: { pv: [148, 18], pe: [48, 5], atk: [26, 3.2], dif: [16, 2.1], mag: [17, 2.1], res: [15, 2], vel: [15, .9] }, mov: 5, rng: 2, sk: [['mezzoFl', 1], ['niFl', 1], ['otoFl', 1]], ris: 'tuttiFl', bio: 'Ripete sempre la stessa parola. Ha imparato a dire otto.' },
});
COMBOS.push(
  { id: 'cordataFl', pair: ['tulliaFl', 'folcoFl'], name: 'Venticinque Anni', pow: 3, area: 0, delay: 16, d: 'Lui tiene la corda, lei si lancia. Lo facevano già quando lei era alta un metro. Fa perdere tempo.' },
  { id: 'unottoFl', pair: ['tulliaFl', 'sorenFl'], name: 'Dall\'Uno all\'Otto', pow: 2.9, area: 1, slow: 1, d: 'Il primo e l\'ultimo della fila. Colpisce un\'area e può rallentare.' },
  { id: 'rancioFl', pair: ['folcoFl', 'ornellaFl'], name: 'Mangia e Zitto', healPct: .36, buff: 'scudo', target: 'allies', d: 'Lui ha il pane, lei ha l\'ago. Cura e protegge tutti.' });
Object.assign(SKILLS, {
  tuttiFl: { name: 'Contatevi', kind: 'ris', target: 'allies', healPct: .5, revive: 1, buff: 'scudo', fx: 'heal', d: 'Chi risponde, c\'è. Cura il gruppo, lo protegge e rialza chi è a terra.' },
  piccozzaFl: { name: 'Piccozza', kind: 'tec', ps: 14, pow: 1.8, range: 1, delay: 6, fx: 'slash', d: 'Serve per salire. Fa perdere tempo.' },
  contateviFl: { name: 'Fate Silenzio', kind: 'arte', pe: 13, target: 'ally', area: 1, range: 4, heal: 1.6, buff: 'scudo', cast: 4, fx: 'heal', d: 'Un respiro tutti insieme, prima di ricominciare. Cura e protegge chi sta nell\'area.' },
  cordaFl: { name: 'Tira la Corda', kind: 'tec', ps: 20, pow: 1.7, range: 4, spinge: -2, fx: 'slash', d: 'Chi è legato viene. Tira il bersaglio di due caselle.' },
  paiuoloFl: { name: 'Paiolo', kind: 'tec', ps: 14, pow: 1.75, range: 1, delay: 9, fx: 'smash', d: 'Ha nutrito una compagnia. Fa perdere tempo.' },
  dietroFl: { name: 'Vai Dietro', kind: 'tec', ps: 18, target: 'self', taunt: 1, buff: 'scudo', fx: 'buff', d: 'Lo dice a tutti, da sempre. I nemici attaccano lui, che è protetto.' },
  paneFl: { name: 'Pane in Tasca', kind: 'tec', ps: 16, target: 'ally', range: 3, heal: 1.9, fx: 'heal', d: 'Nello zaino gela. Cura un compagno.' },
  cucireFl: { name: 'Fammi Vedere', kind: 'arte', pe: 14, target: 'ally', range: 5, heal: 2.4, cast: 4, fx: 'heal', d: 'Cura molto un compagno. Anche se dice che è un graffio.' },
  statisticaFl: { name: 'Statistica', kind: 'arte', pe: 13, pow: 1.8, range: 5, slow: 1, cast: 4, fx: 'time', d: 'Tre su dieci. Indovina chi sono i tre. Può rallentare.' },
  saleFl: { name: 'Alcol e Sale', kind: 'arte', pe: 15, pow: 1.7, range: 4, area: 1, el: 'fuoco', cast: 5, fx: 'fire', d: 'Brucia. Vuol dire che funziona. Colpisce un\'area.' },
  fiondaFl: { name: 'Sasso Tondo', kind: 'tec', ps: 12, pow: 1.7, range: 5, delay: 6, fx: 'shot', d: 'Li sceglie uno per uno. Fa perdere tempo.' },
  valangaFl: { name: 'Neve dal Ramo', kind: 'tec', ps: 20, pow: 1.5, range: 4, area: 1, slow: 1, el: 'acqua', fx: 'ice', d: 'Un colpo al ramo giusto. Colpisce un\'area e può rallentare.' },
  spintaFl: { name: 'Ti Spingo Io', kind: 'arte', pe: 11, target: 'ally', range: 4, haste: 16, buff: 'furia', cast: 3, fx: 'buff', d: 'Fa agire prima un compagno, e lo fa colpire più forte.' },
  mezzoFl: { name: 'Spalla Bassa', kind: 'tec', ps: 14, pow: 1.75, range: 2, spinge: 1, fx: 'smash', d: 'Non vuole far male. Sposta di una casella.' },
  niFl: { name: 'Ni!', kind: 'tec', ps: 18, pow: 1.6, range: 3, delay: 14, el: 'vento', fx: 'wind', d: 'Vuol dire no. Si capisce benissimo. Fa perdere molto tempo.' },
  otoFl: { name: 'Oto', kind: 'arte', pe: 14, target: 'ally', area: 1, range: 4, heal: 1.4, buff: 'scudo', cast: 4, fx: 'heal', d: 'Otto. C\'è anche lui. Cura e protegge chi sta nell\'area.' },
  // nemici
  lanternaFl: { name: 'Alza la Lanterna', kind: 'tec', ps: 0, pow: .9, range: 3, fx: 'fire' }, gridaFl: { name: 'Grida Qualcosa', kind: 'tec', ps: 0, pow: .3, range: 9, fx: 'wind' },
  baionettaFl: { name: 'Baionetta', kind: 'tec', ps: 0, pow: 1.4, range: 1, delay: 6, fx: 'slash' }, fucileFl: { name: 'Fucilata', kind: 'tec', ps: 0, pow: 1.3, range: 5, fx: 'shot' },
  brunFl: { name: 'Per Brùn', kind: 'tec', ps: 0, pow: 1.5, range: 2, spinge: 1, fx: 'slash' }, abbottonaFl: { name: 'Sciabolata', kind: 'tec', ps: 0, pow: 1.45, range: 3, delay: 8, fx: 'slash' }, notteFl: { name: 'Tre Notti Senza Dormire', kind: 'arte', pe: 0, pow: 1.5, range: 9, area: 1, cast: 9, warn: 1, el: 'vento', fx: 'wind' },
});
const E = o => ({ mov: 4, rng: 1, gold: 0, ...o }), V = o => E({ name: 'Il Capitano', look: 'varnFl', boss: 1, gd: 6, lv: 12, pv: 1500, atk: 92, dif: 22, mag: 74, res: 20, vel: 17, rng: 1, mov: 5, xp: 500, sk: [['brunFl', .28], ['abbottonaFl', .24], ['notteFl', .22]], weak: 'fuoco', ...o });
Object.assign(ENEMIES, {
  sagomaFl: E({ name: 'Sagoma con la Lanterna', look: 'sagomaFl', lv: 8, pv: 104, atk: 27, dif: 12, mag: 14, res: 10, vel: 11, xp: 70, sk: [['lanternaFl', .3]], weak: 'acqua', nota: 'Tiene la lanterna alta e accesa. Strano, per uno che insegue.' }),
  chiaraFl: E({ name: 'Sagoma Chiara', look: 'chiaraFl', lv: 8, pv: 92, atk: 10, dif: 10, mag: 10, res: 10, vel: 12, xp: 60, sk: [['gridaFl', .9]], weak: 'acqua', nota: 'Agita qualcosa di chiaro sopra la testa. Grida sempre la stessa cosa.' }),
  cacciaFl: E({ name: 'Uomo del Passo', look: 'cacciaFl', lv: 10, pv: 132, atk: 36, dif: 15, mag: 12, res: 12, vel: 14, rng: 2, xp: 105, sk: [['baionettaFl', .26], ['fucileFl', .28]], weak: 'fuoco', drop: ['pozione', .4], nota: 'Tre notti fa portava una lanterna. Adesso la tiene spenta.' }),
  varnFl: V({ nota: 'Un cappotto da capitano, abbottonato male. Cerca qualcuno, e sa già che non lo trova.' }),
  varnSFl: V({ nota: 'Non combatte per il passo. Il passo è di tutti, da tre giorni.' }),
});
Object.assign(FIGHTS, {
  crestaFl: { arena: 'crestaFl', noflee: 1, foes: [['sagomaFl', 6, 1], ['chiaraFl', 7, 3], ['sagomaFl', 6, 5]] },
  lagoFl: { arena: 'lagoFl', noflee: 1, foes: [['cacciaFl', 6, 1], ['cacciaFl', 7, 3], ['cacciaFl', 6, 5]] },
  varnFl: { arena: 'pratoFl', noflee: 1, clemente: .93, music: 'boss', foes: [['varnFl', 6, 3]], fasi: [
    { at: .66, sfx: 'wind', dice: [['varnFl', 'Brùn! Disott onn, brùn!'], ['tulliaFl', 'Non mi interessa come si chiama!']] },
    { at: .33, sfx: 'bell', dice: [['varnFl', '...Sòren. Tu sai, sòren?'], ['tulliaFl', 'Che c\'entra lui, adesso?']] }] },
  varnSFl: { arena: 'pratoFl', noflee: 1, lieve: 1.18, clemente: 1.04, music: 'boss', foes: [['varnSFl', 6, 3]], meta: { k: 'resisti', titolo: 'In piedi', turni: 16, almeno: 1, arrivi: [['varnSFl', 6, 3]], perso: 'Non è rimasto in piedi nessuno.', spiega: 'Quest\'uomo non va battuto. Basta che <b>qualcuno resti in piedi</b> finché non ha più la forza di alzare la spada.' }, fasi: [
    { at: .8, sfx: 'wind', dice: [['varnSFl', 'Brùn! Disott onn, brùn!'], ['sorenFl', 'Varn... *sòren*.']] }] },
});
