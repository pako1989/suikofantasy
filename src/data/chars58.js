// Cinque chiavi: chi combatte, nemici e scontri. ATTENZIONE: contiene la trama di questa storia.
// Si combatte in quattro su cinque: chi resta indietro lo sceglie chi gioca. `evita`: gli uomini del Consorzio non colpiscono chi lavora per loro, se possono scegliere un altro.
import { S } from '../state.js';
import { CHARS, COMBOS, SKILLS, ENEMIES, FIGHTS } from './chars.js';
Object.assign(CHARS, {
  zelmiraKc: { name: 'Zelmira', full: 'Zelmira Tagliavia', role: 'Palombara', st: { pv: [152, 18], pe: [48, 5], atk: [27, 3.3], dif: [18, 2.4], mag: [18, 2.2], res: [17, 2.2], vel: [15, 1] }, mov: 5, rng: 2, sk: [['fiocinaKc', 1], ['fiatoKc', 1], ['correnteKc', 1]], ris: 'risaleKc', bio: 'Va a prendere le cose che la gente lascia cadere in acqua.' },
  bartoloKc: { name: 'Bartolo', full: 'Bartolo', role: 'Minatore', st: { pv: [188, 21], pe: [36, 3], atk: [28, 3.4], dif: [22, 2.8], mag: [11, 1.4], res: [15, 2], vel: [10, .7] }, mov: 4, rng: 1, sk: [['picconeKc', 1], ['puntelloKc', 1], ['minaKc', 1]], ris: 'risaleKc', bio: 'Trent\'anni sotto terra. Taglia il pane a fette molto grosse.' },
  laviniaKc: { name: 'Lavinia', full: 'Lavinia Serra', role: 'Avvocata', st: { pv: [126, 15], pe: [66, 6], atk: [17, 2.2], dif: [14, 1.9], mag: [28, 3.4], res: [21, 2.7], vel: [14, .9] }, mov: 4, rng: 4, magA: 1, sk: [['obiezioneKc', 1], ['arringaKc', 1], ['cavilloKc', 1]], ris: 'risaleKc', bio: 'Va in miniera vestita da tribunale. Dentro sta gridando.' },
  medardoKc: { name: 'Medardo', full: 'Medardo', role: 'Giocatore', st: { pv: [130, 16], pe: [44, 4], atk: [25, 3.2], dif: [14, 1.9], mag: [18, 2.2], res: [15, 2], vel: [20, 1.2] }, mov: 6, rng: 4, sk: [['cartaKc', 1], ['rilancioKc', 1], ['passanteKc', 1]], ris: 'risaleKc', bio: 'Sa ascoltare le serrature. Con le persone ci prova.' },
  placidaKc: { name: 'Suor Placida', full: 'Suor Placida', role: 'Suora', st: { pv: [160, 19], pe: [60, 5.5], atk: [22, 2.8], dif: [18, 2.4], mag: [23, 2.8], res: [20, 2.6], vel: [12, .8] }, mov: 4, rng: 1, sk: [['mestoloKc', 1], ['minestronKc', 1], ['ramanzinaKc', 1]], ris: 'risaleKc', bio: 'Ventidue bambini a casa, e minestra per trenta.' },
});
COMBOS.push(
  { id: 'crolloKc', pair: ['zelmiraKc', 'bartoloKc'], name: 'Acqua e Pietra', pow: 3, area: 1, el: 'terra', delay: 10, d: 'Lei apre, lui butta giù. Colpisce un\'area e fa perdere tempo.' },
  { id: 'bancoKc', pair: ['laviniaKc', 'medardoKc'], name: 'Il Banco Perde', pow: 3.1, area: 0, delay: 14, d: 'Lei legge le regole, lui le aggira. Fa perdere tempo.' },
  { id: 'minestraKc', pair: ['zelmiraKc', 'placidaKc'], name: 'Prima si Mangia', healPct: .34, buff: 'scudo', target: 'allies', d: 'Dopo si discute. Cura e protegge tutti.' });
Object.assign(SKILLS, {
  risaleKc: { name: 'Si Risale Insieme', kind: 'ris', target: 'allies', healPct: .5, revive: 1, buff: 'scudo', fx: 'heal', d: 'Nessuno resta sotto. Cura il gruppo, lo protegge e rialza chi è a terra.' },
  fiocinaKc: { name: 'Fiocina', kind: 'tec', ps: 14, pow: 1.7, range: 4, spinge: -2, fx: 'shot', d: 'Con la corda attaccata. Tira il bersaglio di due caselle.' },
  fiatoKc: { name: 'Fiato Lungo', kind: 'arte', pe: 12, target: 'ally', range: 4, heal: 1.7, haste: 10, cast: 4, fx: 'heal', d: 'Uno, due, tre, giù. Cura un compagno e lo fa agire prima.' },
  correnteKc: { name: 'Corrente di Fondo', kind: 'arte', pe: 14, pow: 1.8, range: 5, area: 1, el: 'acqua', slow: 1, cast: 6, fx: 'ice', d: 'Quella che non si vede da sopra. Colpisce un\'area e può rallentare.' },
  picconeKc: { name: 'Piccone', kind: 'tec', ps: 14, pow: 1.9, range: 1, delay: 7, fx: 'smash', d: 'Trent\'anni di pratica. Fa perdere tempo.' },
  puntelloKc: { name: 'Puntello', kind: 'tec', ps: 18, target: 'self', taunt: 1, buff: 'scudo', fx: 'buff', d: 'Regge lui. I nemici attaccano lui, che è protetto.' },
  minaKc: { name: 'Fuoco alla Mina!', kind: 'tec', ps: 22, pow: 1.65, range: 4, area: 1, el: 'fuoco', fx: 'fire', d: 'Prima si grida, poi si lancia. Di solito. Colpisce un\'area.' },
  obiezioneKc: { name: 'Obiezione', kind: 'arte', pe: 11, pow: 1.9, range: 5, el: 'vento', delay: 10, cast: 4, fx: 'wind', d: 'Al momento giusto. Fa perdere tempo.' },
  arringaKc: { name: 'Arringa', kind: 'arte', pe: 14, target: 'ally', area: 1, range: 4, buff: 'furia', haste: 8, cast: 4, fx: 'buff', d: 'Convince perfino lei. Chi sta nell\'area colpisce più forte e agisce prima.' },
  cavilloKc: { name: 'Cavillo', kind: 'arte', pe: 16, pow: 1.75, range: 5, area: 1, el: 'tempo', slow: 1, cast: 6, fx: 'time', d: 'Comma sette, seconda riga. Colpisce un\'area e può rallentare.' },
  cartaKc: { name: 'Carta Tagliente', kind: 'tec', ps: 12, pow: 1.75, range: 5, hits: 2, fx: 'shot', d: 'Due, dallo stesso mazzo. Colpisce due volte.' },
  rilancioKc: { name: 'Rilancio', kind: 'tec', ps: 16, target: 'self', haste: 20, buff: 'furia', fx: 'buff', d: 'Tutto quello che ha. Agisce prima e colpisce più forte.' },
  passanteKc: { name: 'Il Mazzo per Aria', kind: 'tec', ps: 20, pow: 1.5, range: 5, area: 1, slow: 1, el: 'vento', fx: 'wind', d: 'Cinquantadue distrazioni. Colpisce un\'area e può rallentare.' },
  mestoloKc: { name: 'Mestolo', kind: 'tec', ps: 14, pow: 1.8, range: 1, spinge: 2, fx: 'smash', d: 'Di ferro. Spinge di due caselle.' },
  minestronKc: { name: 'Minestra', kind: 'arte', pe: 13, target: 'ally', area: 1, range: 4, heal: 1.7, cast: 4, fx: 'heal', d: 'Ce n\'è per tutti. Cura chi sta nell\'area.' },
  ramanzinaKc: { name: 'Ramanzina', kind: 'arte', pe: 12, pow: 1.7, range: 4, el: 'luce', delay: 9, cast: 5, fx: 'bolt', d: 'La stessa che fa ai bambini. Fa perdere tempo.' },
  // nemici
  segaKc: { name: 'Ali a Sega', kind: 'tec', ps: 0, pow: 1.3, range: 1, delay: 5, fx: 'slash' }, manganKc: { name: 'Fuori di Qui', kind: 'tec', ps: 0, pow: 1.35, range: 1, spinge: 1, fx: 'smash' }, arpioneKc: { name: 'Arpione', kind: 'tec', ps: 0, pow: 1.3, range: 3, spinge: -2, fx: 'shot' },
  zampaKc: { name: 'Zampata', kind: 'tec', ps: 0, pow: 1.4, range: 2, delay: 7, fx: 'smash' }, scaricoKc: { name: 'Acqua di Scarico', kind: 'arte', pe: 0, pow: 1.5, range: 6, area: 1, slow: 1, cast: 8, warn: 1, el: 'acqua', fx: 'ice' },
  clausolaKc: { name: 'Clausola', kind: 'tec', ps: 0, pow: 1.45, range: 2, delay: 9, fx: 'slash' }, firmaKc: { name: 'Firmi Qui', kind: 'tec', ps: 0, pow: 1.35, range: 5, spinge: -2, fx: 'slash' }, chiusuraKc: { name: 'Chiusura del Cantiere', kind: 'arte', pe: 0, pow: 1.55, range: 9, area: 1, cast: 9, warn: 1, el: 'acqua', fx: 'ice' },
});
const E = o => ({ mov: 4, rng: 1, gold: 5, ...o });
// Chi lavora per il Consorzio, quando sta dall'altra parte: controvoglia
const contro = (look, o) => E({ look, lv: 11, pv: 330, atk: 48, dif: 18, mag: 34, res: 16, vel: 13, gold: 0, xp: 140, weak: 'luce', ...o });
Object.assign(ENEMIES, {
  alaKc: E({ name: 'Alasega della Fonda', spr: 'pipistrello', fly: 1, lv: 9, pv: 122, atk: 46, dif: 13, mag: 12, res: 11, vel: 17, mov: 5, xp: 90, sk: [['segaKc', .32]], weak: 'vento', drop: ['tisana', .3], nota: 'Da vent\'anni nessuno le accende una luce in faccia. Non ne sentiva la mancanza.' }),
  uomoKc: E({ name: 'Uomo del Consorzio', look: 'uomoKc', lv: 10, pv: 156, atk: 46, dif: 16, mag: 12, res: 13, vel: 13, xp: 115, sk: [['manganKc', .32]], weak: 'fuoco', drop: ['pozione', .3], nota: 'Gli hanno detto: quattro vecchi e una pescivendola.' }),
  scafaKc: E({ name: 'Palombaro del Consorzio', look: 'scafaKc', lv: 10, pv: 200, atk: 44, dif: 21, mag: 14, res: 13, vel: 10, rng: 2, nuota: 1, xp: 125, sk: [['arpioneKc', .32]], weak: 'terra', drop: ['pozione', .3], nota: 'Lo scafandro pesa ottanta chili. Se cade bisogna chiamare qualcuno.' }),
  vascaKc: E({ name: 'L\'Ospite della Vasca', spr: 'granchioCv', big: 1, boss: 1, nuota: 1, gd: 6, lv: 11, pv: 1500, atk: 92, dif: 23, mag: 78, res: 19, vel: 14, rng: 2, xp: 380, gold: 0, sk: [['zampaKc', .34], ['scaricoKc', .26]], weak: 'vento', nota: 'È entrato piccolo da un tubo, una ventina d\'anni fa. Poi non ci è più passato.' }),
  ravelliKc: E({ name: 'Ispettore Ravelli', look: 'ravelliKc', boss: 1, gd: 6, lv: 13, pv: 1700, atk: 104, dif: 22, mag: 90, res: 21, vel: 17, mov: 5, rng: 2, nuota: 1, xp: 520, gold: 0, sk: [['clausolaKc', .28], ['firmaKc', .2], ['chiusuraKc', .24]], weak: 'terra', nota: 'Non alza mai la voce. Manda una fattura.' }),
  bartoloEKc: contro('bartoloKc', { name: 'Bartolo', dif: 22, vel: 10, sk: [['zampaKc', .2]], nota: 'Guarda per terra. Colpisce lo stesso.' }), laviniaEKc: contro('laviniaKc', { name: 'Lavinia', rng: 4, pv: 270, sk: [['clausolaKc', .2]], nota: 'Sa benissimo di avere torto.' }),
  medardoEKc: contro('medardoKc', { name: 'Medardo', rng: 4, pv: 270, vel: 17, sk: [['firmaKc', .2]], nota: 'Per una volta non sorride.' }), placidaEKc: contro('placidaKc', { name: 'Suor Placida', sk: [['manganKc', .2]], nota: 'Conta fino a ventidue, sottovoce.' }),
});
const ALTO = ['112222211', '122333221', '223333322', '223333322', '122333221', '112222211'], evita = () => S.flags.trKc;
const ravelli = (foes, o) => ({ arena: 'dentroKc', clemente: 1.15, foes: [['ravelliKc', 6, 2], ...foes], noflee: 1, music: 'boss', marea: { alt: ALTO, ciclo: [0, 1, 2, 1], ogni: 7 }, ...o });
const FASI = (...L) => L.map(([at, sfx, ...dice]) => ({ at, sfx, dice }));
Object.assign(FIGHTS, {
  lampadeKc: { arena: 'lampadeKc', foes: [['alaKc', 5, 1], ['alaKc', 6, 3], ['alaKc', 7, 0], ['alaKc', 7, 5]], noflee: 1 },
  dormitoKc: { arena: 'dormeKc', evita, lieve: 1.08, clemente: 1.15, foes: [['uomoKc', 5, 2], ['scafaKc', 6, 4], ['uomoKc', 7, 1], ['scafaKc', 8, 3]], noflee: 1 },
  pompeKc: { arena: 'pompeKc', lieve: 1.14, clemente: 1.29, foes: [['vascaKc', 6, 2]], noflee: 1, music: 'boss', marea: { alt: ALTO, ciclo: [0, 1, 2, 2, 1], ogni: 6 }, fasi: FASI([.5, 'quake', ['zelmiraKc', 'L\'acqua sale! Cercate un punto alto!']]) },
  ravelliKc: ravelli([['uomoKc', 7, 4]], { fasi: FASI([.6, 'quake', ['ravelliKc', 'Sette minuti d\'aria. Io li fatturo.']], [.25, 'bell', ['ravelliKc', 'Era soltanto un *foglio*!'], ['zelmiraKc', 'Erano undici.']]) }),
  ravelliLKc: ravelli([['uomoKc', 7, 4]], { fasi: FASI([.6, 'quake', ['ravelliKc', 'Vedo che siete già in quattro. Mi risparmiate un modulo.']], [.25, 'bell', ['ravelliKc', 'Era soltanto un *foglio*!'], ['zelmiraKc', 'Erano undici.']]) }),
});
const VOLTA = FASI([.6, 'quake', ['ravelliKc', 'Vi presento l\'unica persona ragionevole, qui dentro.']], [.25, 'bell', ['ravelliKc', 'Era soltanto un *foglio*!'], ['zelmiraKc', 'Erano undici.']]);
Object.assign(FIGHTS, { ravellibartoloKc: ravelli([['bartoloEKc', 6, 4]], { fasi: VOLTA }), ravellilaviniaKc: ravelli([['laviniaEKc', 7, 4]], { fasi: VOLTA }), ravellimedardoKc: ravelli([['medardoEKc', 7, 4]], { fasi: VOLTA }), ravelliplacidaKc: ravelli([['placidaEKc', 6, 4]], { fasi: VOLTA }) });
