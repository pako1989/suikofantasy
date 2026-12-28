// Spade di legno: chi combatte, nemici e scontri. ATTENZIONE: contiene la trama di questa storia.
// Cinque scontri su campo largo (`campo`): qui il campo è il gioco. Ripari, alture, bandiere, acqua ai lati. Le varianti (T: in ritardo, Fe: col ferro) dipendono dalle scelte.
import { CHARS, COMBOS, SKILLS, ENEMIES, FIGHTS } from './chars.js';
Object.assign(CHARS, {
  bertaVq: { name: 'Berta', full: 'Berta', role: 'Falegname', st: { pv: [150, 18], pe: [50, 5], atk: [27, 3.3], dif: [18, 2.4], mag: [16, 2], res: [16, 2.1], vel: [14, .9] }, mov: 5, rng: 1, sk: [['toccoVq', 1], ['postoVq', 1], ['piallaVq', 1]], ris: 'colazioneVq', bio: 'Fa le spade per tutti e due. Le pesa sempre, e non sa perché.' },
  ottoneVq: { name: 'Ottone', full: 'Ottone', role: 'Portabandiera', st: { pv: [176, 20], pe: [40, 3], atk: [23, 2.9], dif: [21, 2.7], mag: [12, 1.5], res: [16, 2.1], vel: [11, .7] }, mov: 4, rng: 2, sk: [['astaVq', 1], ['quaVq', 1], ['sordoVq', 1]], ris: 'colazioneVq', bio: 'Quattro Guerre, quattro sconfitte. La bandiera non è mai caduta senza di lui.' },
  pervincaVq: { name: 'Pervinca', full: 'Pervinca', role: 'Capraia', st: { pv: [122, 15], pe: [46, 4], atk: [25, 3.2], dif: [13, 1.8], mag: [16, 2], res: [14, 1.9], vel: [19, 1.2] }, mov: 6, rng: 5, sk: [['tappoVq', 1], ['paglioneVq', 1], ['capraVq', 1]], ris: 'colazioneVq', bio: 'Vede le capre nere di notte. Le altre cose, di conseguenza.' },
  gualdoVq: { name: 'Gualdo', full: 'Gualdo', role: 'Fornaio', st: { pv: [184, 21], pe: [44, 4], atk: [28, 3.4], dif: [20, 2.6], mag: [14, 1.8], res: [15, 2], vel: [11, .7] }, mov: 4, rng: 1, sk: [['palaVq', 1], ['infornaVq', 1], ['pagnottaVq', 1]], ris: 'colazioneVq', bio: 'Capitano di Valdilà. Sul pane non accetta discussioni, sul resto ci mette anni.' },
});
COMBOS.push(
  { id: 'festoneVq', pair: ['bertaVq', 'ottoneVq'], name: 'Festoni e Meloni', pow: 2.9, area: 1, delay: 10, d: 'Lei dà l\'ordine, lui capisce altro. Funziona. Colpisce un\'area e fa perdere tempo.' },
  { id: 'pontileVq', pair: ['bertaVq', 'gualdoVq'], name: 'Regola Diciannove', pow: 3.1, area: 0, delay: 14, d: 'Uno per parte, come da bambini. Fa perdere tempo.' },
  { id: 'greggeVq', pair: ['ottoneVq', 'pervincaVq'], name: 'Strette e Antipatiche', healPct: .34, buff: 'scudo', target: 'allies', d: 'Come le capre davanti al lupo. Cura e protegge tutti.' });
Object.assign(SKILLS, {
  colazioneVq: { name: 'Dopo Colazione', kind: 'ris', target: 'allies', healPct: .5, revive: 1, buff: 'scudo', fx: 'heal', d: 'Regola uno. Cura il gruppo, lo protegge e rialza chi è a terra.' },
  toccoVq: { name: 'Toccato!', kind: 'tec', ps: 14, pow: 1.8, range: 1, delay: 7, fx: 'slash', d: 'Punta tonda, polso fermo. Fa perdere tempo.' },
  postoVq: { name: 'Ognuno al Suo Posto', kind: 'arte', pe: 13, target: 'ally', area: 1, range: 4, heal: 1.5, buff: 'furia', cast: 4, fx: 'heal', d: 'Sa le trentadue regole. Cura chi sta nell\'area e lo fa colpire più forte.' },
  piallaVq: { name: 'Colpo di Pialla', kind: 'tec', ps: 20, pow: 1.6, range: 2, spinge: 2, fx: 'smash', d: 'Toglie il superfluo. Spinge di due caselle.' },
  astaVq: { name: 'Asta Lunga', kind: 'tec', ps: 14, pow: 1.7, range: 2, spinge: 1, fx: 'slash', d: 'Tre metri di bandiera. Sposta di una casella.' },
  quaVq: { name: 'VALDIQUA!', kind: 'tec', ps: 18, target: 'self', taunt: 1, buff: 'scudo', fx: 'buff', d: 'Si sente in due valli. I nemici attaccano lui, che è protetto.' },
  sordoVq: { name: 'Come Dici?', kind: 'arte', pe: 12, target: 'ally', range: 4, haste: 16, buff: 'scudo', cast: 3, fx: 'buff', d: 'Capisce male, ma in fretta. Fa agire prima un compagno e lo protegge.' },
  tappoVq: { name: 'Tappo di Sughero', kind: 'tec', ps: 12, pow: 1.7, range: 5, delay: 6, fx: 'shot', d: 'In fronte, di solito. Fa perdere tempo.' },
  paglioneVq: { name: 'Paglia negli Occhi', kind: 'tec', ps: 20, pow: 1.5, range: 5, area: 1, slow: 1, el: 'vento', fx: 'wind', d: 'Regola ventisei: la paglia vale. Colpisce un\'area e può rallentare.' },
  capraVq: { name: 'Fischio alla Capra', kind: 'tec', ps: 18, pow: 1.7, range: 5, spinge: -2, fx: 'smash', d: 'Contessa arriva da dietro. Tira il bersaglio di due caselle.' },
  palaVq: { name: 'Pala del Pane', kind: 'tec', ps: 14, pow: 1.85, range: 1, spinge: 1, fx: 'smash', d: 'È di legno, quindi è regolare. Sposta di una casella.' },
  infornaVq: { name: 'Inforna', kind: 'tec', ps: 20, pow: 1.65, range: 2, area: 1, el: 'fuoco', fx: 'fire', d: 'Farina, aria e una scintilla. Colpisce un\'area.' },
  pagnottaVq: { name: 'Pagnotta', kind: 'tec', ps: 16, target: 'ally', range: 4, heal: 2, fx: 'heal', d: 'Calda. Pesa il giusto. Cura un compagno.' },
  // nemici
  giocoVq: { name: 'Toccato Tu!', kind: 'tec', ps: 0, pow: 1.3, range: 1, delay: 5, fx: 'slash' }, sugheroVq: { name: 'Tappo di Valdilà', kind: 'tec', ps: 0, pow: 1.25, range: 5, fx: 'shot' },
  fornoVq: { name: 'Pala Larga', kind: 'tec', ps: 0, pow: 1.45, range: 1, spinge: 1, fx: 'smash' }, farinaVq: { name: 'Sacco di Farina', kind: 'arte', pe: 0, pow: 1.4, range: 5, area: 1, slow: 1, cast: 7, warn: 1, el: 'vento', fx: 'wind' },
  lanciaVq: { name: 'Lancia Bassa', kind: 'tec', ps: 0, pow: 1.4, range: 2, delay: 6, fx: 'slash' }, paratoVq: { name: 'Colpo di Scudo', kind: 'tec', ps: 0, pow: 1.3, range: 1, spinge: 1, fx: 'smash' }, saleVq: { name: 'Acqua e Sale', kind: 'arte', pe: 0, pow: 1.3, range: 4, slow: 1, cast: 6, el: 'acqua', fx: 'ice' },
  verbaleVq: { name: 'A Verbale', kind: 'tec', ps: 0, pow: 1.45, range: 2, delay: 9, fx: 'slash' }, orarioVq: { name: 'Fuori Orario', kind: 'tec', ps: 0, pow: 1.35, range: 5, spinge: -2, fx: 'slash' }, sgomberoVq: { name: 'Sgombero del Ponte', kind: 'arte', pe: 0, pow: 1.6, range: 9, area: 1, cast: 9, warn: 1, el: 'vento', fx: 'wind' },
});
const E = o => ({ mov: 4, rng: 1, gold: 4, ...o }), G = o => E({ name: 'Maggiore Grifa', look: 'grifaVq', boss: 1, gd: 6, lv: 13, pv: 1720, atk: 94, dif: 23, mag: 76, res: 21, vel: 18, mov: 5, gold: 0, xp: 500, sk: [['verbaleVq', .28], ['orarioVq', .2], ['sgomberoVq', .22]], weak: 'fuoco', ...o });
Object.assign(ENEMIES, {
  valdVq: E({ name: 'Uno di Valdilà', look: 'valdVq', lv: 8, pv: 118, atk: 29, dif: 13, mag: 12, res: 11, vel: 12, xp: 75, sk: [['giocoVq', .32]], weak: 'vento', nota: 'Ha fatto colazione due volte, per sicurezza.' }),
  tiroVq: E({ name: 'Una di Valdilà', look: 'tiroVq', lv: 8, pv: 92, atk: 26, dif: 11, mag: 13, res: 11, vel: 14, rng: 5, xp: 75, sk: [['sugheroVq', .34]], weak: 'fuoco', nota: 'I tappi li mette da parte da sette anni. Il vino se lo sono bevuto gli altri.' }),
  gualdoEVq: E({ name: 'Gualdo', look: 'gualdoVq', boss: 1, gd: 5, lv: 10, pv: 980, atk: 62, dif: 20, mag: 50, res: 16, vel: 14, mov: 4, xp: 320, gold: 0, sk: [['fornoVq', .3], ['farinaVq', .26]], weak: 'acqua', nota: 'È arrabbiato perché ci è rimasto male. È il modo peggiore di essere arrabbiati.' }),
  fanteVq: E({ name: 'Soldato del Conte', look: 'fanteVq', lv: 10, pv: 138, atk: 36, dif: 15, mag: 12, res: 12, vel: 13, rng: 2, xp: 110, sk: [['lanciaVq', .32]], weak: 'fuoco', drop: ['pozione', .3], nota: 'Vent\'anni e le scarpe strette. Gli hanno detto che era una cosa di cinque minuti.' }),
  scudoVq: E({ name: 'Soldato con lo Scudo', look: 'scudoVq', lv: 10, pv: 172, atk: 32, dif: 21, mag: 10, res: 14, vel: 10, xp: 115, sk: [['paratoVq', .3]], weak: 'vento', nota: 'Sta davanti agli altri. È il motivo per cui gliel\'hanno dato.' }),
  bendaVq: E({ name: 'Infermiera del Conte', look: 'bendaVq', lv: 10, pv: 108, atk: 22, dif: 12, mag: 27, res: 16, vel: 13, rng: 4, xp: 115, sk: [['saleVq', .3]], weak: 'fuoco', drop: ['tisana', .3], nota: 'Ha portato bende per quaranta. Se ne è chiesta il motivo per tutto il viaggio.' }),
  grifaVq: G({ nota: 'Non odia nessuno. Ha un orario.' }), grifaFeVq: G({ pv: 1420, nota: 'Le avevano detto: contadini coi bastoni.' }),
});
const POS = [[1, 2], [0, 1], [0, 4], [1, 4]], ACQUA = w => Array.from({ length: w - 6 }, (_, i) => [[i + 3, 0], [i + 3, 5]]).flat();
const PONTE = { w: 13, pos: [[2, 2], [1, 3], [0, 2], [0, 4]], muri: ACQUA(13) }, REGGI = (turni, perso) => ({ k: 'resisti', titolo: 'Tenete il ponte', turni, almeno: 3, arrivi: [['fanteVq', 12, 2], ['scudoVq', 12, 3], ['bendaVq', 12, 1], ['fanteVq', 12, 4]], perso, spiega: 'Sono in sessanta e ne arrivano sempre altri: non serve batterli tutti. Basta che <b>qualcuno resti in piedi</b> finché non si stancano. Il ponte è stretto: chi viene spinto contro il bordo si fa male.' });
const ponte = (turni, o) => ({ arena: 'ponteVq', foes: [['scudoVq', 6, 2], ['fanteVq', 8, 3], ['bendaVq', 10, 2]], campo: PONTE, noflee: 1, music: 'guerra', meta: REGGI(turni, 'Il ponte è del Conte. E voi siete a bagno.'), ...o });
const grifa = (id, o) => ({ arena: 'ponteVq', foes: [[id, 7, 2]], campo: { ...PONTE, alto: [[6, 2], [6, 3]] }, noflee: 1, music: 'boss', ...o });
const LADRI = turni => ({ arena: 'notteVq', foes: [['fanteVq', 9, 2, { name: 'Uomo con la cassa', scappa: 1, sk: [], mov: 2, pv: 330, nota: 'Sotto il mantello ha dei bottoni lucidi. La cassa pesa: va piano.' }], ['fanteVq', 5, 1], ['scudoVq', 5, 4]], campo: { w: 14, pos: POS, muri: [[3, 1], [3, 4], [8, 0], [8, 3], [10, 5]] }, noflee: 1, meta: { k: 'ferma', titolo: 'Ferma la cassa', turni, perso: 'Il carretto è sparito nel bosco. Con quaranta spade.', spiega: 'Conta solo chi porta la <b>cassa</b>: va fermato prima che finiscano i vostri turni. Gli altri si mettono in mezzo.' } });
Object.assign(FIGHTS, {
  pratoVq: { arena: 'pratoVq', clemente: 1.15, foes: [['valdVq', 7, 2], ['valdVq', 8, 4], ['tiroVq', 11, 1]], campo: { w: 14, pos: POS, muri: [[5, 1], [5, 4], [9, 2], [9, 5]], alto: [[11, 1], [12, 1], [3, 3], [3, 2]] }, noflee: 1, music: 'festa', meta: { k: 'bandiere', titolo: 'Prendi le bandiere', posti: [[4, 4], [8, 1], [12, 3]], spiega: 'È la Guerra: contano le bandiere, non chi le difende. <b>Fermati su una bandiera</b> per prenderla. Resta tua anche se te ne vai, finché un avversario non ci torna sopra. Dalle balle basse si colpisce più forte.' } },
  cassaVq: LADRI(15), cassaTVq: LADRI(12),
  segheriaVq: { arena: 'segheriaVq', lieve: 1.08, clemente: 1.22, foes: [['fanteVq', 7, 2], ['scudoVq', 6, 4], ['bendaVq', 10, 3], ['fanteVq', 11, 1]], campo: { w: 13, pos: POS, muri: [[5, 0], [5, 2], [8, 4], [8, 5]], alto: [[10, 1], [11, 1], [10, 0], [11, 0]] }, noflee: 1 },
  gualdoVq: { arena: 'segheriaVq', lieve: 1.05, clemente: 1.16, foes: [['gualdoEVq', 7, 3]], campo: { w: 13, pos: POS, muri: [[5, 0], [5, 2], [8, 4], [8, 5]], alto: [[10, 1], [11, 1], [10, 0], [11, 0]] }, noflee: 1, music: 'duello', fasi: [
    { at: .6, sfx: 'smash', dice: [['gualdoEVq', 'Tutto bene, capitana? *Tutto bene?*'], ['bertaVq', 'No! Contento? No!']] }, { at: .25, sfx: 'bell', dice: [['gualdoEVq', 'Ecco. Bastava dire così.']] }] },
  ponteVq: ponte(20, { lieve: 1.2, clemente: 1.4 }), ponteTVq: ponte(24, { lieve: 1.2, clemente: 1.36 }), ponteFeVq: ponte(14, { lieve: .8 }),
  grifaVq: grifa('grifaVq', { clemente: 1.05, fasi: [{ at: .66, sfx: 'bell', dice: [['grifaVq', 'Ore diciassette e trentuno. Siete in ritardo sulla sconfitta.'], ['ottoneVq', 'Io la aspetto da ventotto anni, può aspettare lei!']] }, { at: .3, sfx: 'wind', dice: [['grifaVq', 'Perché non vi *sedete*?'], ['bertaVq', 'Perché non ci ha ancora toccati.']] }] }),
  grifaFeVq: grifa('grifaFeVq', { lieve: .9, clemente: 1.08, fasi: [{ at: .5, sfx: 'wind', dice: [['grifaFeVq', 'Avevo ordini per un graffio! *Uno!*'], ['gualdoVq', 'Anche noi.']] }] }),
});
