// Mentono tutti: un'inquisitrice in licenza, un tamburino, nemici e scontri. ATTENZIONE: contiene la trama di questa storia.
import { CHARS, COMBOS, SKILLS, ENEMIES, FIGHTS } from './chars.js';
Object.assign(CHARS, {
  seleneSl: { ...CHARS.selene, sk: [['verbale', 1], ['sentenza', 1], ['smentitaSl', 1], ['assolto', 8]], bio: 'In licenza. Il cuscino gliel\'ha messo in valigia suo fratello. Il taccuino, no.' },
  nandoSl: { name: 'Nando', full: 'Nando', role: 'Tamburino', st: { pv: [150, 18], pe: [52, 5], atk: [23, 3], dif: [17, 2.2], mag: [17, 2.2], res: [15, 1.9], vel: [12, .8] }, mov: 3, rng: 1, sk: [['bacchettaSl', 1], ['rulloSl', 1], ['minestraSl', 1], ['ritirataSl', 8]], ris: 'undiciSl', bio: 'Doveva dare il segnale dell\'attacco. Ha contato le case, e ha smesso di suonare.' },
});
COMBOS.push({ id: 'verbaleSl', pair: ['seleneSl', 'nandoSl'], name: 'Letto e Sottoscritto', pow: 2.9, area: 1, delay: 26, d: 'Lui batte il tempo, lei detta. Colpisce un\'area e fa perdere molto tempo.' });
Object.assign(SKILLS, {
  smentitaSl: { name: 'Contraddizione', kind: 'arte', pe: 12, pow: 1.7, range: 4, delay: 16, fx: 'time', d: '«Prima ha detto il contrario.» Chi la riceve si ferma a pensarci: perde molto tempo.' },
  bacchettaSl: { name: 'Bacchettata', kind: 'tec', ps: 15, pow: 1.75, range: 1, delay: 8, fx: 'smash', d: 'Sulle nocche, a tempo. Fa perdere tempo.' },
  rulloSl: { name: 'Davanti Io', kind: 'tec', ps: 18, target: 'self', taunt: 1, buff: 'scudo', fx: 'buff', d: 'Un rullo di tamburo. I nemici attaccano lui, che è protetto.' },
  minestraSl: { name: 'Minestra del Giovedì', kind: 'arte', pe: 12, target: 'ally', range: 3, area: 1, heal: 1.8, cast: 4, fx: 'heal', d: 'È arrivata ancora calda. Cura chi sta nell\'area.' },
  ritirataSl: { name: 'Falsa Ritirata', kind: 'tec', ps: 26, pow: 2, range: 3, area: 1, spinge: 1, fx: 'wind', d: 'Suona il segnale sbagliato, e qualcuno ci crede sempre. Colpisce un\'area e allontana.' },
  undiciSl: { name: 'Undici Case', kind: 'ris', target: 'allies', healPct: .55, revive: 1, buff: 'scudo', fx: 'heal', d: 'Le conta ancora, una per una. Cura tutti e rialza chi è a terra.' },
  // nemici
  lacciSl: { name: 'Laccio', kind: 'tec', ps: 0, pow: 1.1, range: 3, slow: 1, fx: 'slash' }, dardoSl: { name: 'Dardo Storto', kind: 'tec', ps: 0, pow: 1.25, range: 4, fx: 'shot' },
  frustaSl: { name: 'Schiocco', kind: 'tec', ps: 0, pow: 1.35, range: 3, delay: 6, fx: 'slash' }, tagliaSl: { name: 'Taglia Raddoppiata', kind: 'arte', pe: 0, pow: 1.3, range: 6, slow: 1, cast: 4, fx: 'time' }, incendioSl: { name: 'Chiedo Scusa a una Pipa', kind: 'arte', pe: 0, pow: 1.6, range: 9, area: 1, cast: 10, warn: 1, el: 'fuoco', fx: 'fire' }, tiraSl: { name: 'Venga Qui', kind: 'tec', ps: 0, pow: 1.3, range: 4, spinge: -2, fx: 'slash' },
});
const E = o => ({ mov: 4, rng: 1, gold: 0, ...o });
Object.assign(ENEMIES, {
  cercaSl: E({ name: 'Cercatore', look: 'cercaSl', lv: 8, pv: 120, atk: 33, dif: 12, mag: 24, res: 11, vel: 13, rng: 3, xp: 90, sk: [['dardoSl', .3], ['lacciSl', .22]], weak: 'acqua', drop: ['pozione', .4], nota: 'Divide sempre in parti uguali. Poi rifà la divisione.' }),
  orlacSl: E({ name: 'Orlac, Compratore di Taglie', look: 'orlacSl', boss: 1, gd: 6, lv: 11, pv: 700, atk: 51, dif: 20, mag: 48, res: 19, vel: 16, rng: 3, xp: 400, sk: [['frustaSl', .26], ['tagliaSl', .18], ['incendioSl', .22], ['tiraSl', .18]], weak: 'acqua', nota: 'Compra una persona a venti e la rivende a trenta. Ha gli stivali sempre puliti: cammina nelle orme degli altri.' }),
});
Object.assign(FIGHTS, {
  cercaSl: { arena: 'sentieroSl', noflee: 1, lieve: .82, foes: [['cercaSl', 5, 2], ['cercaSl', 5, 4]] },
  orlacSl: { lieve: .84, clemente: .93, arena: 'piazzaSl', noflee: 1, music: 'boss', foes: [['orlacSl', 6, 3], ['cercaSl', 5, 1], ['cercaSl', 5, 5]], fasi: [
    { at: .66, sfx: 'quake', dice: [['orlacSl', 'Un\'inquisitrice che protegge un disertore. Quanto mi daranno per lei?'], ['seleneSl', 'In triplice copia.']] },
    { at: .33, sfx: 'smash', dice: [['orlacSl', 'Mentite tutti! Tutto il paese!'], ['nandoSl', 'Sì. Ma con affetto.']] }] },
});
