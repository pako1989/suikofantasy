// La testimone non ricorda niente: protagonisti, nemici e scontri. ATTENZIONE: contiene la trama di questa storia.
// L'Usciere si affronta tre volte all'indietro: la prima che si gioca è la terza che succede, e lui è già ammaccato.
import { CHARS, COMBOS, SKILLS, ENEMIES, FIGHTS } from './chars.js';
Object.assign(CHARS, {
  daliaTe: { name: 'Dalia', full: 'Dalia Ferraris', role: 'Meccanica di traghetti e testimone', st: { pv: [138, 16], pe: [54, 5], atk: [24, 3.2], dif: [16, 2.2], mag: [14, 1.9], res: [14, 1.9], vel: [15, .9] }, mov: 4, rng: 1, sk: [['chiaveTe', 1], ['bulloniTe', 1], ['verbaleTe', 5], ['contessaTe', 8]], ris: 'obiezioneTe', bio: 'Non dimentica niente: compleanni, debiti, bulloni. Quattrocentododici, sul traghetto. Una notte, però, le manca tutta.' },
  violaTe: { name: 'Viola', full: 'Viola Ferri', role: 'Sposa, fra sette ore', st: { pv: [116, 14], pe: [66, 6], atk: [20, 2.7], dif: [13, 1.8], mag: [19, 2.6], res: [16, 2.1], vel: [17, 1] }, mov: 5, rng: 2, sk: [['bouquetTe', 1], ['brindisiTe', 1], ['trentaTe', 5]], ris: 'ripensoTe', bio: 'Quando si arrabbia non parla: conta. Se arriva a trenta e sei ancora lì, ti dice che cos\'ha.' },
  cosimoTe: { name: 'Lo Zio', full: 'Lo Zio, dell\'altra parte', role: 'Parente di qualcuno', st: { pv: [152, 18], pe: [50, 4], atk: [25, 3.3], dif: [17, 2.3], mag: [12, 1.6], res: [15, 2], vel: [12, .8] }, mov: 4, rng: 2, sk: [['remoTe', 1], ['reteTe', 1], ['lanternaTe', 5]], ris: 'sponteTe', bio: 'I parenti di lei pensano che sia dei parenti di lui. I parenti di lui pensano che sia dei parenti di lei. Il prosciutto lo ha legato bene.' },
  martaTe: { name: 'Marta', full: 'Marta Ferri', role: 'Madre della sposa', st: { pv: [134, 16], pe: [62, 6], atk: [21, 2.8], dif: [17, 2.3], mag: [17, 2.3], res: [17, 2.2], vel: [12, .8] }, mov: 3, rng: 1, sk: [['mestoloTe', 1], ['camomillaTe', 1], ['scarpaTe', 5]], ris: 'valzerTe', bio: 'Diciannove anni che non guarda il lago. Stamattina canticchia, e non sa che cosa.' },
});
COMBOS.push(
  { id: 'cimaTe', pair: ['daliaTe', 'cosimoTe'], name: 'Tira la Cima', pow: 2.9, area: 0, el: 'acqua', delay: 20, d: 'Lui la lancia, lei la stringe con la chiave inglese. Il nemico arriva da solo.' },
  { id: 'galoppoTe', pair: ['violaTe', 'cosimoTe'], name: 'Un Cavallo Basso', pow: 2.7, area: 1, el: 'terra', delay: 18, d: 'Schiena dritta, talloni bassi. La capra pensa al resto. Colpisce un\'area.' },
  { id: 'damigellaTe', pair: ['daliaTe', 'violaTe'], name: 'Damigella d\'Onore', healPct: .4, buff: 'furia', target: 'allies', d: 'Una le regge lo strascico, l\'altra le regge tutto il resto. Cura il gruppo e lo incoraggia.' },
  { id: 'braccioTe', pair: ['violaTe', 'martaTe'], name: 'Dammi il Braccio', healPct: .45, buff: 'scudo', target: 'allies', d: 'Ventidue passi, in due. Cura e protegge tutto il gruppo.' });
Object.assign(SKILLS, {
  chiaveTe: { name: 'Chiave Inglese', kind: 'tec', ps: 16, pow: 1.55, range: 1, delay: 14, fx: 'smash', d: 'Del ventidue. Fa perdere tempo al bersaglio.' },
  bulloniTe: { name: 'Manciata di Bulloni', kind: 'tec', ps: 24, pow: 1.3, range: 4, area: 1, fx: 'shot', d: 'Li ha contati prima di lanciarli. Colpisce un\'area.' },
  verbaleTe: { name: 'Messa a Verbale', kind: 'arte', pe: 12, pow: 1.5, range: 5, el: 'luce', cast: 6, slow: 1, fx: 'holy', d: '«Alle ore tre e dodici, lei ha fatto *questo*.» Colpisce e rallenta.' },
  contessaTe: { name: 'Contessa!', kind: 'tec', ps: 34, pow: 1.9, range: 4, el: 'terra', delay: 10, fx: 'smash', d: 'Un fischio, uno scalpiccio, una capra. Non si sa mai da che parte arriva.' },
  obiezioneTe: { name: 'Io C\'Ero', kind: 'ris', pow: 3.9, range: 4, area: 1, el: 'luce', delay: 24, fx: 'holy', d: 'Dice che cosa sta per succedere un secondo prima che succeda. Poi succede. Colpisce un\'area.' },
  bouquetTe: { name: 'Bouquet', kind: 'tec', ps: 16, pow: 1.45, range: 4, fx: 'shot', d: 'Chi lo prende in faccia si sposa entro l\'anno.' },
  brindisiTe: { name: 'Brindisi', kind: 'arte', pe: 13, heal: 1.5, range: 5, area: 1, target: 'ally', cast: 6, fx: 'heal', d: 'Agli sposi! Che poi sarebbe lei. Cura i compagni in un\'area.' },
  trentaTe: { name: 'Uno, Due, Tre...', kind: 'arte', pe: 17, pow: 1.85, range: 4, area: 1, el: 'fuoco', cast: 9, fx: 'fire', d: 'Meglio non essere lì quando arriva a trenta. Colpisce un\'area.' },
  ripensoTe: { name: 'Sì, lo Voglio', kind: 'ris', target: 'allies', healPct: .5, revive: 1, buff: 'furia', fx: 'heal', d: 'Lo dice una volta sola, e si sente fino all\'altra riva. Cura tutti e rialza chi è a terra.' },
  remoTe: { name: 'Colpo di Remo', kind: 'tec', ps: 18, pow: 1.6, range: 2, delay: 10, el: 'acqua', fx: 'smash', d: 'Quattro metri di frassino. Tiene lontani i lucci e le persone.' },
  reteTe: { name: 'Rete', kind: 'tec', ps: 24, pow: 1.25, range: 4, area: 1, slow: 1, fx: 'shot', d: 'Si apre in aria e si chiude da sola. Colpisce un\'area e rallenta.' },
  lanternaTe: { name: 'Lanterna di Poppa', kind: 'arte', pe: 13, heal: 1.8, range: 5, target: 'ally', cast: 5, fx: 'heal', d: 'Serve a far vedere dov\'è casa. Cura un compagno.' },
  sponteTe: { name: 'All\'Altra Riva', kind: 'ris', target: 'foes', pow: 2.5, el: 'acqua', delay: 20, fx: 'ice', d: 'Il lago si alza, e il traghettatore ci sta in piedi. Colpisce tutti.' },
  mestoloTe: { name: 'Mestolo di Ferro', kind: 'tec', ps: 16, pow: 1.55, range: 1, delay: 12, fx: 'smash', d: 'Serve per la minestra. Quasi sempre.' },
  camomillaTe: { name: 'Camomilla', kind: 'arte', pe: 12, heal: 1.9, range: 4, target: 'ally', cast: 4, fx: 'heal', d: '«Bevi, che ti passa.» Passa. Cura un compagno.' },
  scarpaTe: { name: 'La Scarpa della Festa', kind: 'tec', ps: 24, pow: 1.7, range: 4, delay: 12, fx: 'shot', d: 'La suola è consumata, ma la mira no. Colpisce da lontano.' },
  valzerTe: { name: 'Quel Valzer', kind: 'ris', target: 'foes', pow: 2.6, el: 'luce', delay: 22, fx: 'holy', d: 'Non sa dove l\'ha sentito. I piedi, invece, lo sanno benissimo. Colpisce tutti.' },
  // nemici
  timbroTe: { name: 'Fuori Orario', kind: 'tec', ps: 0, pow: 1.5, range: 2, delay: 14, fx: 'smash' }, chiaviTe: { name: 'Mazzo di Chiavi', kind: 'arte', pe: 0, pow: 1.4, range: 6, area: 1, cast: 9, warn: 1, el: 'vento', fx: 'wind' },
  beccoTe: { name: 'Beccata', kind: 'tec', ps: 0, pow: 1.45, range: 1, delay: 8, fx: 'slash' }, sibiloTe: { name: 'Sibilo', kind: 'arte', pe: 0, pow: 1.25, range: 5, area: 1, cast: 8, warn: 1, el: 'vento', slow: 1, fx: 'wind' },
  lancettaTe: { name: 'Lancetta', kind: 'tec', ps: 0, pow: 1.4, range: 1, delay: 10, fx: 'slash' },
  braccioOraTe: { name: 'Mezzogiorno', kind: 'tec', ps: 0, pow: 1.65, range: 3, delay: 14, fx: 'smash' }, dodiciTe: { name: 'Dodici Colpi', kind: 'arte', pe: 0, pow: 1.5, range: 9, area: 1, cast: 11, warn: 1, el: 'luce', fx: 'holy' }, zeroTe: { name: 'Mai Successo', kind: 'arte', pe: 0, pow: 1.8, range: 9, area: 2, cast: 17, warn: 1, el: 'vento', delay: 8, fx: 'wind' },
});
const E = o => ({ mov: 4, rng: 1, ...o }), USC = o => E({ name: 'L\'Usciere', spr: 'usciereTe', big: 1, boss: 1, lv: 9, dif: 22, res: 20, vel: 14, rng: 2, gold: 0, sk: [['timbroTe', .35], ['chiaviTe', .28]], weak: 'acqua', ...o });
Object.assign(ENEMIES, {
  ocaTe: E({ name: 'Oca del Sindaco', spr: 'ocaTe', lv: 9, pv: 150, atk: 38, dif: 15, mag: 24, res: 15, vel: 17, mov: 5, xp: 70, gold: 5, sk: [['beccoTe', .35], ['sibiloTe', .2]], weak: 'fuoco', drop: ['pozione', .4], nota: 'Morde. Il sindaco lo dice a tutti, per correttezza.' }),
  minutoTe: E({ name: 'Minuto', spr: 'minutoTe', lv: 9, pv: 118, atk: 37, dif: 17, mag: 18, res: 15, vel: 20, mov: 5, xp: 60, gold: 0, sk: [['lancettaTe', .3]], weak: 'acqua', nota: 'Se ne perde uno, ne passano altri.' }),
  usciereCTe: USC({ pv: 640, gd: 4, atk: 44, mag: 36, xp: 300, nota: 'Un occhio nero, la livrea strappata, panna su una spalla. Dice che è la terza volta.' }),
  usciereBTe: USC({ pv: 900, gd: 5, lv: 10, atk: 47, mag: 40, xp: 360, nota: 'La livrea ha uno strappo solo. Sulla manica c\'è scritto, a matita: «signorina con remo».' }),
  usciereATe: USC({ spr: 'usciereVTe', pv: 1100, gd: 5, lv: 11, atk: 50, mag: 43, xp: 420, nota: 'La livrea è perfetta. Non ha mai perso. Non ancora.' }),
  oraTe: E({ name: 'L\'Ora Esatta', spr: 'oraTe', big: 1, boss: 1, gd: 7, lv: 12, pv: 1900, atk: 58, dif: 26, mag: 50, res: 24, vel: 14, rng: 2, xp: 700, gold: 0, sk: [['braccioOraTe', .3], ['dodiciTe', .3]], weak: 'terra', nota: 'Vuole che i conti tornino. Che tornino le persone, no.' }),
});
Object.assign(FIGHTS, {
  usciereCTe: { arena: 'piazzaTe', clemente: 1.6, foes: [['usciereCTe', 6, 3]], noflee: 1, music: 'boss' },
  ocheTe: { arena: 'ortoTe', clemente: 1.15, foes: [['ocaTe', 6, 1], ['ocaTe', 7, 3], ['ocaTe', 6, 5]], noflee: 1 },
  usciereBTe: { arena: 'piazzaTe', clemente: 1.15, foes: [['usciereBTe', 6, 2], ['minutoTe', 5, 5]], noflee: 1, music: 'boss', fasi: [{ at: .5, sfx: 'quake', dice: [['cosimoTe', 'Quella era la sua fetta!'], ['daliaTe', 'L\'ha *presa*, no?']] }] },
  minutiTe: { arena: 'arcoTe', clemente: 1.15, foes: [['minutoTe', 6, 1], ['minutoTe', 7, 3], ['minutoTe', 6, 5]], noflee: 1, meta: { k: 'proteggi', titolo: 'Proteggi lo sposo', chi: 'saverioTe', nome: 'Saverio', x: 0, y: 1, pv: .8, perso: 'I Minuti hanno toccato lo sposo. È tornato alle nove di sera, e non sa perché piange.', spiega: 'I Minuti vogliono lo sposo, e <b>non deve cadere</b>. Chi si difende accanto a lui lo ripara. Le cure funzionano anche su di lui.' } },
  usciereATe: { arena: 'moloATe', clemente: 1.27, foes: [['usciereATe', 6, 3]], noflee: 1, music: 'boss', fasi: [{ at: .5, sfx: 'quake', dice: [['cosimoTe', 'Signorina, lei è sempre così?'], ['daliaTe', 'Da domattina, sì.']] }] },
  oraTe: { arena: 'piazzaMTe', clemente: 0.93, foes: [['oraTe', 6, 3]], noflee: 1, music: 'boss', fasi: [
    { at: .62, sfx: 'quake', dice: [['martaTe', 'Non so chi è che difendiamo. Però lo *difendiamo*.']], foes: [['minutoTe', 5, 5]] },
    { at: .3, sfx: 'bell', dice: [['violaTe', 'Ventotto. Ventinove...'], ['daliaTe', 'State indietro. Arriva a trenta.']], sk: [['zeroTe', .3], ['dodiciTe', .25], ['braccioOraTe', .25]] }] },
});
