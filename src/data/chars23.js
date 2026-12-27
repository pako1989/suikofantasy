// Il mondo dopo, capitolo 4: chi si unisce al gruppo, nemici e scontri. ATTENZIONE: contiene la trama del seguito.
import { CHARS, COMBOS, SKILLS, ITEMS, ENEMIES, FIGHTS } from './chars.js';
Object.assign(CHARS, {
  giudiceX: { name: 'Il giudice', full: 'Il giudice del fiume', role: 'Corte suprema', st: { pv: [118, 15.4], pe: [72, 6.8], atk: [18, 2.6], dif: [16, 2.2], mag: [23, 3], res: [18, 2.4], vel: [10, .6] }, mov: 3, rng: 1, sk: [['martelloTn', 1], ['rinvioTn', 1], ['silenzioTn', 1], ['sentenzaTn', 1]], ris: 'verdettoTn', bio: 'Siede sotto il fiume da milleduecento anni. Porta al collo una chiave, e dice di non sapere che cosa apra.' },
});
COMBOS.push(
  { id: 'contoTn', pair: ['arenZ', 'giudiceX'], name: 'Conto alla Rovescia', pow: 3.4, area: 1, el: 'tempo', delay: 26, d: 'Uno conta in avanti, l\'altro all\'indietro. Si incontrano a metà, e lì di solito c\'è un nemico. Colpisce un\'area.' },
  { id: 'nauticoTn', pair: ['barcaiolaX', 'giudiceX'], name: 'Diritto Nautico', pow: 3.8, area: 0, el: 'acqua', delay: 30, d: 'Lui legge l\'articolo, lei lo applica col remo. Un colpo solo, molto regolare.' });
Object.assign(SKILLS, {
  martelloTn: { name: 'Ordine!', kind: 'tec', ps: 18, pow: 1.6, range: 1, delay: 16, fx: 'smash', d: 'Il martelletto, in testa, con una certa formalità. Fa perdere tempo al bersaglio.' },
  rinvioTn: { name: 'Rinvio', kind: 'arte', pe: 16, range: 6, target: 'ally', heal: 1.4, buff: 'scudo', cast: 5, fx: 'heal', d: 'Il colpo in arrivo è rimandato a data da destinarsi. Cura e protegge un compagno.' },
  silenzioTn: { name: 'Silenzio in Aula', kind: 'arte', pe: 20, pow: 1.7, range: 6, area: 1, slow: 1, el: 'tempo', cast: 8, fx: 'bolt', d: 'Non alza la voce. Colpisce e rallenta un\'area.' },
  sentenzaTn: { name: 'Articolo Uno', kind: 'arte', pe: 24, pow: 2.3, range: 5, el: 'acqua', cast: 9, fx: 'ice', d: 'Il fiume, in piedi, per un momento solo. Colpisce un nemico.' },
  verdettoTn: { name: 'Così è Deciso', kind: 'ris', target: 'foes', pow: 2.7, el: 'acqua', delay: 22, fx: 'ice', d: 'Un colpo di martelletto, e il fiume si alza a sentire. Colpisce tutti i nemici.' },
  // nemici
  graffioTn: { name: 'Zampata di Lanugine', kind: 'tec', ps: 0, pow: 1.4, range: 1, delay: 8, fx: 'slash' }, starnutoTn: { name: 'Nuvola di Polvere', kind: 'arte', pe: 0, pow: 1.3, range: 5, area: 1, cast: 8, slow: 1, el: 'vento', fx: 'bolt' },
  bavaglioTn: { name: 'Manica Lunga', kind: 'tec', ps: 0, pow: 1.5, range: 3, delay: 12, fx: 'smash' }, frustaTn: { name: 'Abbottonato', kind: 'arte', pe: 0, pow: 1.4, range: 5, cast: 7, slow: 1, el: 'tempo', fx: 'bolt' },
  nienteTn: { name: 'Niente di Niente', kind: 'arte', pe: 0, pow: 1.55, range: 8, area: 1, cast: 12, warn: 1, el: 'terra', fx: 'bolt' }, abbraccioTn: { name: 'Abbraccio Stretto', kind: 'tec', ps: 0, pow: 1.7, range: 2, delay: 16, fx: 'smash' },
  nottataTn: { name: 'Notte Fonda', kind: 'arte', pe: 0, pow: 1.9, range: 9, area: 2, cast: 18, warn: 1, el: 'terra', delay: 8, fx: 'smash' },
});
Object.assign(ITEMS, { biscottoTn: { name: 'Biscotto della Toga', slot: 'acc', mod: { pv: 160, dif: 10, res: 10 }, price: 0, d: 'PV +160, Difesa +10, Resistenza +10. Durissimo. Nessuno l\'ha mai mangiato, e per questo funziona ancora.' } });
const E = o => ({ mov: 4, rng: 1, ...o });
Object.assign(ENEMIES, {
  gattinoTn: E({ name: 'Gatto di Polvere', spr: 'gattoTn', lv: 23, pv: 500, atk: 104, dif: 46, mag: 92, res: 44, vel: 19, xp: 290, gold: 0, sk: [['graffioTn', .35], ['starnutoTn', .25]], weak: 'acqua', drop: ['pozione3', .4] }),
  cappottoneTn: E({ name: 'Uomo Cappotto', spr: 'cappottoTn', lv: 23, pv: 700, atk: 114, dif: 58, mag: 96, res: 44, vel: 13, mov: 3, xp: 330, gold: 0, sk: [['bavaglioTn', .35], ['frustaTn', .25]], weak: 'fuoco', drop: ['tisana3', .35] }),
  buioTn: E({ name: 'Il Buio', spr: 'buioTn', big: 1, boss: 1, gd: 9, lv: 26, pv: 7200, atk: 142, dif: 62, mag: 134, res: 62, vel: 25, rng: 2, xp: 2300, gold: 0, sk: [['nienteTn', .3], ['abbraccioTn', .3]], weak: 'tempo', nota: 'Ha undici occhi e ha paura del buio. Cioè di restare solo.' }),
});
Object.assign(FIGHTS, {
  gattoTn: { arena: 'mareTn', lieve: .9, foes: [['gattinoTn', 5, 2], ['gattinoTn', 5, 4], ['gattinoTn', 6, 3, { name: 'Gatto con la sciarpa', spr: 'gattoSTn', scappa: 1, sk: [], mov: 2, pv: 620 }]], noflee: 1, music: 'lama', meta: { k: 'ferma', titolo: 'Riprendi la sciarpa', turni: 13, perso: 'Il gatto è sparito sotto un\'isola con la sciarpa. Dora ci ha infilato un braccio fino alla spalla, e l\'ha ripresa da sola.', spiega: 'Un Gatto di Polvere ha <b>preso la sciarpa di Dora</b>. Conta solo lui: va fermato prima che finiscano i vostri turni.' } },
  candelaTn: { arena: 'boscoTn', lieve: .82, foes: [['cappottoneTn', 6, 1], ['cappottoneTn', 6, 5], ['gattinoTn', 7, 3]], noflee: 1, music: 'battaglia', meta: { k: 'resisti', titolo: 'La candela', turni: 15, almeno: 3, arrivi: [['cappottoneTn', 8, 2], ['gattinoTn', 8, 4], ['cappottoneTn', 8, 3]], perso: 'La candela si è piegata fino a terra. Poi Dora ci ha soffiato sopra al contrario, che è una cosa che sa fare solo lei.', spiega: 'Dora ripara la candela con le mani. Ne arriveranno sempre altri: basta che <b>qualcuno resti in piedi</b> finché il conto dei vostri turni arriva a zero.' } },
  polvereTn: { arena: 'mareTn', lieve: .85, foes: [['gattinoTn', 6, 2], ['gattinoTn', 7, 4]] },
  appesiTn: { arena: 'boscoTn', lieve: .85, foes: [['cappottoneTn', 6, 2], ['gattinoTn', 7, 4]] },
  buioTn: { arena: 'buioTn', clemente: .85, foes: [['buioTn', 6, 3], ['cappottoneTn', 4, 5]], music: 'boss', noflee: 1, fasi: [
    { at: .66, sfx: 'smash', dice: [['doraX', 'Non è cattivo! È *spaventato*!'], ['giudiceX', 'Lo ero anch\'io, signorina. Si fanno danni lo stesso.']], foes: [['gattinoTn', 4, 0]] },
    { at: .33, sfx: 'quake', dice: [['aren', 'Si sta facendo più grande!'], ['arenZ', 'No. È che gli occhi li ha aperti tutti.'], ['giudiceX', 'Ti ho lasciato mio fratello. Lo so. Adesso ridammelo.']], sk: [['nottataTn', .3], ['nienteTn', .25], ['abbraccioTn', .25]] }] },
});
