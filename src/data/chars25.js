// Posta d'inverno: protagonisti, nemici e scontri. ATTENZIONE: contiene la trama di questa storia.
import { CHARS, COMBOS, SKILLS, ITEMS, ENEMIES, FIGHTS } from './chars.js';
Object.assign(CHARS, {
  lidiaPo: { name: 'Lidia', full: 'Lidia Arnò', role: 'Postina, da otto giorni', st: { pv: [118, 15], pe: [60, 5], atk: [22, 3], dif: [13, 1.9], mag: [14, 1.8], res: [14, 1.9], vel: [16, .9] }, mov: 5, rng: 2, sk: [['timbroPo', 1], ['espressoPo', 1], ['raccomandataPo', 5], ['buonaPo', 8]], ris: 'tornaPo', bio: 'Ha vent\'anni, una divisa troppo larga e un regolamento imparato a memoria. L\'articolo uno dice che la posta si consegna. Non dice entro quando.' },
  ferminoPo: { name: 'Fermino', full: 'Fermino Arbel', role: 'Postino in pensione', st: { pv: [132, 16], pe: [78, 7], atk: [19, 2.6], dif: [16, 2.3], mag: [20, 2.7], res: [18, 2.4], vel: [10, .6] }, mov: 3, rng: 1, sk: [['bastonePo', 1], ['grappinoPo', 1], ['scorciaPo', 5], ['fiatoPo', 8]], ris: 'trentaPo', bio: 'Quarant\'anni di valle nelle ginocchia. Si è offerto di accompagnare la nuova. Nessuno gli ha chiesto perché.' },
  smilzaPo: { name: 'Smilza', full: 'Ginevra Tosk, detta Smilza', role: 'Contrabbandiera', st: { pv: [108, 14], pe: [52, 4.6], atk: [25, 3.4], dif: [12, 1.7], mag: [10, 1.3], res: [12, 1.7], vel: [18, 1] }, mov: 5, rng: 1, sk: [['doganaPo', 1], ['doppiofPo', 1], ['neveocchiPo', 5]], ris: 'mercePo', bio: 'Porta oltre il passo zucchero, sale e calze di lana. Dice che la posta è l\'unica merce che non ha mai toccato: porta male a chi non è il destinatario.' },
});
COMBOS.push(
  { id: 'vecchiaPo', pair: ['lidiaPo', 'ferminoPo'], name: 'Vecchia Posta, Nuova Posta', pow: 2.8, area: 1, el: 'fuoco', delay: 18, d: 'Lui dice dove, lei ci arriva prima. Colpisce un\'area.' },
  { id: 'franchigiaPo', pair: ['lidiaPo', 'smilzaPo'], name: 'In Franchigia', pow: 3, area: 0, el: 'vento', delay: 20, d: 'Una ha il timbro, l\'altra non lo ha mai chiesto a nessuno. Insieme passano ovunque.' },
  { id: 'fiaschettaPo', pair: ['ferminoPo', 'smilzaPo'], name: 'La Fiaschetta', healPct: .45, buff: 'furia', target: 'allies', d: 'Merce non dichiarata. Cura e scalda tutto il gruppo.' });
Object.assign(SKILLS, {
  timbroPo: { name: 'Timbro a Secco', kind: 'tec', ps: 18, pow: 1.5, range: 1, delay: 12, fx: 'smash', d: 'Data, luogo e firma. In fronte. Fa perdere tempo al bersaglio.' },
  espressoPo: { name: 'Espresso', kind: 'tec', ps: 20, target: 'self', buff: 'furia', haste: 1, fx: 'buff', d: 'Arriva prima. È il suo mestiere.' },
  raccomandataPo: { name: 'Raccomandata', kind: 'tec', ps: 32, pow: 2, range: 5, fx: 'shot', d: 'Non si può rifiutare. Colpisce da lontano.' },
  buonaPo: { name: 'Buone Notizie', kind: 'arte', pe: 16, heal: 1.7, range: 5, area: 1, target: 'ally', cast: 7, fx: 'heal', d: 'Non sempre ne ha. Allora le dice con la faccia. Cura i compagni in un\'area.' },
  tornaPo: { name: 'Al Mittente', kind: 'ris', target: 'foes', pow: 2.4, el: 'vento', delay: 18, fx: 'wind', d: 'Una tempesta di buste che torna da dove è venuta. Colpisce tutti i nemici.' },
  bastonePo: { name: 'Bastone da Neve', kind: 'tec', ps: 16, pow: 1.5, range: 1, delay: 16, fx: 'smash', d: 'Serve a sentire se sotto c\'è il vuoto. O un ginocchio. Fa perdere tempo.' },
  grappinoPo: { name: 'Un Sorso e Via', kind: 'arte', pe: 11, heal: 1.8, range: 4, target: 'ally', cast: 4, fx: 'heal', d: 'Alla genziana. Brucia anche dove non passa. Cura un compagno.' },
  scorciaPo: { name: 'La Scorciatoia', kind: 'arte', pe: 14, pow: 1.5, range: 5, area: 1, el: 'terra', slow: 1, cast: 7, fx: 'quake', d: 'Sa quale lastra di neve regge e quale no. Colpisce un\'area e rallenta.' },
  fiatoPo: { name: 'Il Fiato del Vecchio', kind: 'arte', pe: 18, pow: 1.8, range: 5, el: 'fuoco', cast: 7, fx: 'fire', d: 'Genziana, un fiammifero e nessun rispetto per le sopracciglia.' },
  trentaPo: { name: 'Trent\'Anni di Giri', kind: 'ris', target: 'allies', healPct: .5, revive: 1, buff: 'scudo', fx: 'heal', d: '«In piedi. Manca poco.» Lo dice sempre, e non è mai vero. Cura tutti e rialza chi è a terra.' },
  doganaPo: { name: 'Niente da Dichiarare', kind: 'tec', ps: 18, pow: 1.6, range: 1, delay: 8, fx: 'slash', d: 'Il coltello c\'era. Adesso non c\'è più. È lì.' },
  doppiofPo: { name: 'Doppio Fondo', kind: 'tec', ps: 24, pow: 1.35, range: 3, area: 1, fx: 'shot', d: 'Dallo zaino escono cose che non dovrebbero starci. Colpisce un\'area.' },
  neveocchiPo: { name: 'Neve negli Occhi', kind: 'tec', ps: 28, pow: 1.4, range: 3, area: 1, slow: 1, el: 'acqua', fx: 'ice', d: 'Scorretto. Efficace. Rallenta chi colpisce.' },
  mercePo: { name: 'Tutta la Merce', kind: 'ris', pow: 3.6, range: 4, area: 1, el: 'terra', delay: 22, fx: 'smash', d: 'Venti chili di sale grosso, da un\'altezza notevole. Colpisce un\'area.' },
  // nemici
  morsoPo: { name: 'Morso Gelato', kind: 'tec', ps: 0, pow: 1.45, range: 1, delay: 8, fx: 'slash' }, beccoPo: { name: 'Becco Lesto', kind: 'tec', ps: 0, pow: 1.35, range: 1, delay: 10, fx: 'slash' },
  slavinaPo: { name: 'Slavina', kind: 'arte', pe: 0, pow: 1.45, range: 7, area: 1, cast: 11, warn: 1, el: 'acqua', slow: 1, fx: 'ice' }, soffocaPo: { name: 'Abbraccio Bianco', kind: 'tec', ps: 0, pow: 1.5, range: 2, delay: 12, fx: 'ice' },
  colpoPo: { name: 'Tre Colpi', kind: 'arte', pe: 0, pow: 1.5, range: 8, area: 1, cast: 11, warn: 1, el: 'terra', fx: 'quake' }, travePo: { name: 'Trave', kind: 'tec', ps: 0, pow: 1.6, range: 2, delay: 14, fx: 'smash' }, buioPo: { name: 'Secondo Giorno', kind: 'arte', pe: 0, pow: 1.75, range: 9, area: 2, cast: 17, warn: 1, el: 'terra', delay: 8, fx: 'quake' },
});
Object.assign(ITEMS, { guantiPo: { name: 'Guanti Spaiati', slot: 'acc', mod: { dif: 4, vel: 2, pv: 24 }, price: 0, d: 'Difesa +4, Velocità +2, PV +24. Uno da sciatore, uno da sposa. Le gazze ci tenevano molto.' } });
const E = o => ({ mov: 4, rng: 1, ...o });
Object.assign(ENEMIES, {
  lupoPo: E({ name: 'Lupo del Freddo', spr: 'lupoB', lv: 8, pv: 150, atk: 40, dif: 19, mag: 14, res: 15, vel: 16, mov: 5, xp: 70, gold: 8, sk: [['morsoPo', .35]], weak: 'fuoco', drop: ['pozione', .45], branco: 'lupi' }),
  ladraPo: E({ name: 'Gazza Postale', spr: 'ladraPo', fly: 1, lv: 8, pv: 118, atk: 36, dif: 14, mag: 14, res: 16, vel: 19, mov: 5, xp: 66, gold: 20, sk: [['beccoPo', .35]], weak: 'terra', drop: ['tisana', .35], nota: 'Colleziona cose che brillano e cose che riguardano gli altri.' }),
  manoPo: E({ name: 'Mano di Neve', spr: 'manoPo', lv: 9, pv: 176, atk: 40, dif: 22, mag: 34, res: 20, vel: 11, mov: 3, rng: 2, xp: 80, gold: 0, sk: [['soffocaPo', .3], ['slavinaPo', .3]], weak: 'fuoco', nota: 'Una valanga è fatta di tante cose leggere che si tengono per mano.' }),
  colpoPo: E({ name: 'Il Rintocco del Corno', spr: 'colpoPo', big: 1, boss: 1, gd: 7, lv: 11, pv: 1850, atk: 52, dif: 26, mag: 48, res: 24, vel: 14, rng: 2, xp: 700, gold: 0, sk: [['colpoPo', .3], ['travePo', .3]], weak: 'vento', nota: 'Tre colpi, e poi silenzio. Da trent\'anni aspetta che qualcuno risponda.' }),
});
Object.assign(FIGHTS, {
  lupiPo: { arena: 'nevePo', clemente: .92, foes: [['lupoPo', 6, 1], ['lupoPo', 7, 4]], noflee: 1 },
  notturnoPo: { arena: 'nevePo', foes: [['lupoPo', 6, 2], ['ladraPo', 7, 4]], noflee: 1 },
  gazzePo: { arena: 'nevePo', foes: [['ladraPo', 6, 1], ['ladraPo', 5, 3, { name: 'Gazza con la Lettera', scappa: 1, sk: [], mov: 2, pv: 150 }], ['ladraPo', 6, 5]], noflee: 1, music: 'lama', meta: { k: 'ferma', titolo: 'Riprendi la lettera', turni: 10, perso: 'La gazza ha raggiunto il nido. Poi ha letto l\'indirizzo, e l\'ha riportata indietro offesa.', spiega: 'Una gazza <b>ha rubato una lettera</b> e scappa verso il nido. Conta solo lei: fermala prima che finiscano i vostri turni.' } },
  valangaPo: { arena: 'passoPo', foes: [['manoPo', 6, 1], ['manoPo', 6, 5]], noflee: 1, music: 'boss', meta: { k: 'resisti', titolo: 'Il passo', turni: 12, almeno: 2, arrivi: [['manoPo', 8, 3], ['manoPo', 8, 2], ['manoPo', 8, 4]], perso: 'La neve vi ha riportati indietro di cento passi. Fermino ha detto una parola che nel regolamento non c\'è.', spiega: 'La neve scende, e <b>non finisce</b>. Basta che qualcuno resti in piedi finché il conto dei vostri turni arriva a zero.' } },
  colpoPo: { arena: 'galleriaPo', clemente: .89, foes: [['colpoPo', 6, 3]], music: 'boss', noflee: 1, fasi: [
    { at: .6, sfx: 'quake', dice: [['ferminoPo', 'Sono i loro colpi. Li conosco. Li ho aspettati tutta la notte.'], ['lidiaPo', 'Allora rispondiamo. Forte.']], foes: [['manoPo', 4, 1]] },
    { at: .28, sfx: 'quake', dice: [['ferminoPo', 'Sono qui! Mi sentite? Sono *qui*!']], sk: [['buioPo', .3], ['colpoPo', .25], ['travePo', .25]] }] },
});
// In due, senza Smilza, il capo è un po' più piccolo
FIGHTS.colpoDuePo = { ...FIGHTS.colpoPo, lieve: .75, clemente: .88, foes: [['colpoPo', 6, 3, { pv: 1450, atk: 45, mag: 41 }]] };
