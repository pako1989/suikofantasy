// Scusi il ritardo: chi combatte, nemici e scontri. ATTENZIONE: contiene la trama di questa storia.
import { CHARS, COMBOS, SKILLS, ENEMIES, FIGHTS } from './chars.js';
Object.assign(CHARS, {
  sayaSk: { ...CHARS.saya, name: 'Saya', full: 'Saya Kiri', role: 'Allieva', sk: [['estrai', 1], ['attesa', 1], ['foglia', 1], ['respiraSk', 1]], ris: 'ritardoSk', bio: 'Conosce la forma fino a metà. L\'altra metà era per domani.' },
  junSk: { name: 'Jun', full: 'Jun Hakuro', role: 'Spazza', st: { pv: [112, 13], pe: [60, 5], atk: [25, 3.4], dif: [15, 2], mag: [16, 2.1], res: [16, 2.1], vel: [17, .95] }, mov: 4, rng: 1, sk: [['spazzaSk', 1], ['teSk', 1], ['correggeSk', 1]], ris: 'ritardoSk', bio: 'Non sa perché tiene la scopa così. Però la tiene benissimo.' },
});
COMBOS.push({ id: 'passoSk', pair: ['sayaSk', 'junSk'], name: 'Un Passo, Mezzo Giro, Giù', pow: 3, area: 1, delay: 16, d: 'Lui spazza, lei arriva dietro. Colpisce un\'area e fa perdere tempo.' });
Object.assign(SKILLS, {
  ritardoSk: { name: 'Tenuto in Caldo', kind: 'ris', target: 'allies', healPct: .55, revive: 1, buff: 'scudo', fx: 'heal', d: 'Una scodella coperta con un fazzoletto. Cura il gruppo, lo protegge e rialza chi è a terra.' },
  respiraSk: { name: 'Un Respiro', kind: 'arte', pe: 14, target: 'ally', range: 3, heal: 1.7, buff: 'scudo', cast: 3, el: 'luce', fx: 'heal', d: 'Il tallone sollevato, le spalle giù. Cura una persona e la protegge.' },
  spazzaSk: { name: 'Colpo di Scopa', kind: 'tec', ps: 15, pow: 1.6, range: 2, area: 1, spinge: 1, fx: 'wind', d: 'Spazza davanti a sé e sposta di una casella chi ci trova.' },
  teSk: { name: 'Tè per Quattro', kind: 'arte', pe: 16, target: 'allies', heal: 1.15, cast: 4, el: 'acqua', fx: 'heal', d: 'Cura tutto il gruppo. Avanza sempre una tazza.' },
  correggeSk: { name: 'La Terra Non Scappa', kind: 'tec', ps: 20, pow: 2, range: 1, delay: 14, fx: 'slash', d: 'Corregge la postura di chi ha davanti. Fa perdere tempo.' },
  // nemici
  foderoSk: { name: 'Colpo di Fodero', kind: 'tec', ps: 0, pow: 1.3, range: 1, delay: 8, fx: 'smash' }, impastoSk: { name: 'Batti il Riso', kind: 'tec', ps: 0, pow: 1.5, range: 1, area: 1, cast: 5, warn: 1, fx: 'quake' }, lancioSk: { name: 'Dolce Volante', kind: 'tec', ps: 0, pow: 1.05, range: 4, slow: 1, fx: 'shot' },
  caricaSk: { name: 'Carica del Daimyo', kind: 'tec', ps: 0, pow: 1.5, range: 3, dash: 1, spinge: 1, fx: 'smash' }, scavaSk: { name: 'Scava', kind: 'tec', ps: 0, pow: 1.3, range: 5, area: 1, cast: 6, warn: 1, fx: 'quake' }, seccatoSk: { name: 'Si È Offeso', kind: 'tec', ps: 0, target: 'self', area: 0, buff: 'furia', fx: 'buff' },
  primoSk: { name: 'Il Colpo Semplice', kind: 'tec', ps: 0, pow: 1.4, range: 2, fx: 'slash' }, mezzoSk: { name: 'Mezzo Giro', kind: 'tec', ps: 0, pow: 1.2, range: 2, area: 1, spinge: 1, fx: 'wind' }, domandaSk: { name: 'La Domanda', kind: 'tec', ps: 0, pow: 1.9, range: 9, cast: 9, warn: 1, delay: 8, fx: 'slash' },
});
const E = o => ({ mov: 4, rng: 1, gold: 0, ...o });
Object.assign(ENEMIES, {
  tamoSk: E({ name: 'Tamo il Terribile', look: 'tamoSk', lv: 8, pv: 190, atk: 33, dif: 14, mag: 10, res: 10, vel: 9, xp: 140, sk: [['foderoSk', .3], ['impastoSk', .2]], weak: 'acqua', drop: ['pozione', .4], nota: 'La spada è arrugginita nel fodero. Il cesto è per dopo.' }),
  nipoteSk: E({ name: 'Nipote di Tamo', look: 'nipoteSk', lv: 7, pv: 78, atk: 27, dif: 10, mag: 10, res: 9, vel: 14, rng: 3, xp: 70, sk: [['lancioSk', .35]], weak: 'terra', drop: ['tisana', .4], nota: 'Tira i dolci venuti male. Anche alcuni venuti bene.' }),
  daimyoSk: E({ name: 'Il Daimyo', spr: 'daimyoSk', big: 1, boss: 1, gd: 6, lv: 9, pv: 560, atk: 44, dif: 18, mag: 20, res: 13, vel: 12, xp: 260, sk: [['caricaSk', .28], ['scavaSk', .2], ['seccatoSk', .1]], weak: 'fuoco', nota: 'Tre quintali di cinghiale. Viene ogni autunno per i cachi.' }),
  maestroSk: E({ name: 'Maestro Jun', look: 'junSk', boss: 1, gd: 6, lv: 11, pv: 560, atk: 42, dif: 18, mag: 20, res: 17, vel: 17, xp: 400, sk: [['primoSk', .26], ['mezzoSk', .2], ['domandaSk', .2]], weak: 'terra', nota: 'Non sa contro chi si batte. Sa benissimo come.' }),
});
Object.assign(FIGHTS, {
  tamoSk: { arena: 'cortileSk', noflee: 1, foes: [['nipoteSk', 7, 2], ['tamoSk', 5, 3], ['nipoteSk', 7, 4]] },
  daimyoSk: { arena: 'cortileSk', noflee: 1, clemente: 1.42, foes: [['daimyoSk', 6, 3]], fasi: [{ at: .5, sfx: 'quake', dice: [['junSk', 'Mi scusi, lei. Lì ho appena spazzato.'], ['sayaSk', 'Maestro, è un cinghiale.'], ['junSk', 'L\'ho notato. Ma si può essere educati.']] }] },
  maestroSk: { arena: 'salaSk', noflee: 1, clemente: .97, music: 'lama', foes: [['maestroSk', 6, 3]], fasi: [
    { at: .66, sfx: 'cut', dice: [['junSk', 'La spada è una domanda. Lo sapeva?'], ['sayaSk', 'Sì. Non mi ha mai detto quale.']] },
    { at: .33, sfx: 'cut', dice: [['junSk', 'Ah. Era semplice. «Ha mangiato?»']] }] },
});
