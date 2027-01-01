// Quinto incarico del capitolo 5, a Ponteluce ferma, solo per chi ha Kasimir con sé: i suoi otto uomini, e sette nomi. Le regole comuni sono in incarichi.js, la fila da ritrovare in ../cordata.js. ATTENZIONE: contiene la trama.
// Fermi nella storia: nel bosco Kasimir ha mandato a casa gli otto, senza giubba, «dispersi», e non ne parla mai (occhi.js, `kasimir`); l'ultimo nome dell'appello è Ruben, Amos ha la lanterna, Lenz il cavallo;
// Ruben ha retto una trave con la spalla, è a Vostrad nel capitolo 3 e ha una molletta sulla lancia (oggi.js). Le cose prese, qui, tornano al loro posto (Zaira, story5.js); quelle date restano (il biglietto di Selene).
// S.flags: i_otto, ot_<chi> (guardato), ot_nome (ritrovato), ot_err (appelli sbagliati), ot_scelta (1 un ordine, 2 il nome e basta).
import { S } from '../state.js';
import { STORY, D, F, set, dentro } from './story.js';
import { ITEMS } from './chars.js';
import { LOOKS } from './looks.js';
import { CHATS } from './chats.js';
import { ui } from '../ui.js';
import { Audio } from '../audio.js';
import { cordata } from '../cordata.js';
import { regia, palco } from './scene3.js';
import { INCARICHI, accetta, chiudi, corso, fatto, stato, rifai } from './incarichi.js';

LOOKS.hannesRp = { ...LOOKS.imperiale, hair: '#4a3424', helm: '#5a6068', plume: '#d8a640', beard: '#4a3424' };
LOOKS.korbRp = { ...LOOKS.imperiale, skin: '#d09a70', helm: '#8088a0', plume: '#c8304a' };
LOOKS.veitRp = { ...LOOKS.imperiale, skin: '#d0a078', hair: '#7a6450', style: 'short', scarf: '#a89878' };
LOOKS.oskarRp = { ...LOOKS.imperiale, hair: '#6a4a34', style: 'spiky' };
Object.assign(STORY.names, { hannesRp: 'Hannes', korbRp: 'Korb', veitRp: 'Veit', oskarRp: 'Oskar' });

const ci = () => F('bianca') && !F('soglia1') && dentro('kasimir'), aperto = ci;
// Dove sono nella piazza: vanno tutti a ovest, sparsi, come gente che passa per caso
const OTTO = {
  amos: { l: 'magoimp', n: 'Amos', c: 'con la lanterna', x: 5.8, y: 18.4 }, hannes: { l: 'hannesRp', n: 'Hannes', c: 'coi baffi', x: 8.8, y: 17.2 }, korb: { l: 'korbRp', n: 'Korb', c: 'con due zaini', x: 11.6, y: 19.4 },
  oskar: { l: 'oskarRp', n: 'Oskar', c: 'che mastica', x: 12.8, y: 17 }, veit: { l: 'veitRp', n: 'Veit', c: 'col gomito alzato', x: 16, y: 17.6 }, lenz: { l: 'balestriere', n: 'Lenz', c: 'con la briglia', x: 17.4, y: 20.4 },
}, K = Object.keys(OTTO), mancano = () => K.filter(k => !F('ot_' + k));
const RUBEN = [20, 17.4, 'right'], TILO = [23.4, 17.8, 'right'];

INCARICHI.push({ id: 'otto', t: 'Otto su otto', cap: 5, dove: 'Ponteluce, tutte le volte', premio: 'una stelletta', aperto,
  ora: () => mancano().length ? `Nella piazza di Ponteluce, in mezzo a un esercito fermo, sette uomini vanno dalla parte sbagliata. Erano otto: di uno Kasimir ha perso il nome. Se ritrova l'ordine dell'appello, il nome arriva da solo. ${mancano().length > 1 ? 'Da guardare ancora' : 'Manca solo'}: ${mancano().map(k => `${OTTO[k].n}, ${OTTO[k].c}`).join('; ')}.` : 'Kasimir si ricorda di tutti, tranne uno. L\'appello finiva sempre con Ruben: si fa davanti a lui, in piazza, dalla parte del ponte.',
  poi: () => S.flags.ot_scelta === 2 ? 'Gli uomini di Kasimir sono otto, e hanno otto nomi. Uno ce l\'ha scritto al polso, fermato con una molletta da bucato.' : 'Gli uomini di Kasimir sono otto, e hanno otto nomi. Uno, al polso, ha un ordine: il primo che Kasimir firma senza il grado.' });
ITEMS.stellettaK = { name: 'Stelletta Scucita', slot: 'acc', mod: { atk: 10, vel: 6, res: 10 }, price: 0, d: 'Attacco +10, Velocità +6, Resistenza +10. Sul colletto di un tenente era un grado. In mano a un esploratore è una stella.' };

// L'appello. Le regole si ritrovano guardando gli uomini: una fila sola le rispetta tutte
const dopo = (a, b) => p => p[b] === p[a] + 1;
export const APPELLO19 = () => ({ titolo: 'L\'appello della sera', dice: 'In che ordine li chiamava? Tocca un uomo e poi un altro per scambiarli di posto.', tasto: 'Appello', fermo: 'Amos rispondeva per primo. Anche quando non toccava a lui.', via: 'Al buio. Tutto d\'un fiato.', torna: 1, fissi: 1,
  gente: [['magoimp', 'Amos', 'Ha la lanterna. Risponde prima di essere chiamato.'], ['veitRp', 'Veit', 'Dà gomitate a chi viene dopo di lui.'], ['korbRp', 'Korb', 'Porta lo zaino di suo cugino.'], ['imperiale', 'Ruben', 'L\'ultimo. Sempre.'], ['oskarRp', 'Oskar', 'Il cugino di Korb. Mastica.'], ['recluta', '...', 'La faccia c\'è. Il nome no.'], ['balestriere', 'Lenz', 'Parla col cavallo.'], ['hannesRp', 'Hannes', 'Sordo da una parte. Nega.']].map(([id, n, d]) => ({ id, n, d })),
  regole: [
    { sa: 1, chi: ['hannesRp', 'magoimp'], d: 'Hannes ci sente poco. Va subito dopo Amos, che grida: così capisce che si è cominciato.', va: dopo('magoimp', 'hannesRp'), perde: 'hannesRp', r: 'kasimir c| Amos... No. Hannes non ha sentito. Dice «eh?», e mi tocca ricominciare.' },
    { sa: 1, chi: ['korbRp', 'oskarRp'], d: 'Korb e Oskar sono cugini, e vanno di fila: prima Korb, subito dopo Oskar.', va: dopo('korbRp', 'oskarRp'), perde: 'oskarRp', r: 'kasimir c| Korb. E poi... No. Quei due, se li chiamo staccati, si offendono.' },
    { sa: 1, chi: ['oskarRp', 'balestriere'], d: 'Oskar non può stare accanto a Lenz: lo sente parlare col cavallo, e ride.', va: p => Math.abs(p.oskarRp - p.balestriere) !== 1, perde: 'oskarRp', r: 'kasimir c| Oskar... No. Sta ridendo. Ha Lenz accanto, e il cavallo non è d\'accordo.' },
    { sa: 1, chi: ['veitRp', 'recluta'], d: 'Veit dava una gomitata a quello subito dopo di lui, perché si incantava.', va: dopo('veitRp', 'recluta'), perde: 'recluta', r: 'kasimir c| Veit. E poi una gomitata... A chi? No. Lì non c\'è il ragazzo.' },
    { sa: 1, chi: ['balestriere', 'imperiale'], d: 'Lenz arriva tardi dalla stalla. Ce lo porta Ruben, che viene subito dopo.', va: dopo('balestriere', 'imperiale'), perde: 'balestriere', r: 'kasimir c| Lenz... No, è presto. È ancora nella stalla.' },
    { sa: 1, chi: ['imperiale'], d: 'Ruben è l\'ultimo. Dopo di lui si poteva dormire.', va: (p, n) => p.imperiale === n - 1, perde: 'imperiale', r: 'kasimir c| Ruben... E ne resta fuori qualcuno. No. Dopo Ruben non c\'era più nessuno.' },
  ] });

// Kasimir può essere in squadra o ai piedi della torre: quando serve, è qui
const vicino = (C, x, y, d) => { if (C.W.get('kasimir')) return () => {}; C.spawn('kasimir', x, y, d, { compagno: 1 }); return () => C.remove('kasimir'); };
const metti = (C, x, y, d) => { if (C.W.get('kasimir')) C.place('kasimir', x, y, d); else C.spawn('kasimir', x, y, d, { compagno: 1 }); C.W.get('kasimir').hidden = false; };
const fermi = () => [...K.map(k => [OTTO[k].l, OTTO[k].x, OTTO[k].y, 'left', { id: k + 'Rp', still: 1 }]), ['imperiale', ...RUBEN, { id: 'rubenRp', still: 1 }]];
const ESERCITO = [['tribuno', 25.4, 17, 'right', { still: 1 }], ['recluta', 24, 16.8, 'right', { id: 'k1', still: 1 }], ['recluta', ...TILO, { id: 'tiloRp', still: 1 }]];
// In scena ci sono loro due, e Selene se viaggia con noi: la bancarella e gli altri compagni coprirebbero i soldati
const prepara = (C, x, y, d) => { const st = C.W.stage; st.props = st.props.filter(p => p.k !== 'bancarella' || Math.abs(p.x / 24 - 18.4) > 2); C.place('aren', x, y, d); C.W.hero.hidden = false; metti(C, 18.6, 17.4, 'right'); if (S.party.includes('selene')) { C.place('selene', 20.6, 19.4, 'up'); C.W.get('selene').hidden = false; } };
const PALCO = {
  sette: palco({ map: 'ponteB', x: 17.4, y: 18.8, dir: 'right', buio: 1, soli: 1, cam: [19.4, 16.8], cast: [...fermi(), ...ESERCITO], altri: [['selene', 20.6, 19.4, 'up']], prima: C => prepara(C, 17.4, 18.8, 'right') }),
  nome: palco({ map: 'ponteB', x: 17.4, y: 18.8, dir: 'right', buio: 1, soli: 1, cam: [19.8, 17], cast: [...fermi(), ...ESERCITO], prima: C => { prepara(C, 17.4, 18.8, 'right'); if (S.party.includes('selene')) C.W.get('selene').hidden = true; } }),
};
const SCENE = [
  { id: 'sette', run: async C => {
    await PALCO.sette(C); C.music('bianca'); await C.fade(0, 600);
    await D(C, `| Tutti i soldati di Kharsa hanno il viso a est e un piede avanti. Lui no. Lui andava via.
| Si è fermato a metà di un passo, e si è girato verso il ponte. Sulla punta della lancia c'è una molletta da bucato.
@emote kasimir !
kasimir s| ...Ruben.
${S.met?.ruben3 !== undefined ? `aren n| L'ho visto a Vostrad. Mi ha detto di dirti che stava bene.
kasimir t| Lo dice sempre. Lo diceva anche con una trave sulla spalla.` : `aren n| È uno dei tuoi?
kasimir n| È uno degli otto.`}
@wait 400
aren t| Credevo fossero morti. Quella notte, al ponte, eri solo.
kasimir t| Ve l'ho lasciato credere. Li avevo mandati a casa io, prima. Senza giubba, per i sentieri alti. «Dispersi.»
kasimir c| Finché nessuno li cercava, erano vivi. Così non li ho cercati nemmeno io.`);
    await C.cam(12.4, 17.4, 1700); await D(C, `kasimir s| Là. Dietro il pozzo. E laggiù, con la lanterna.
| Altri sei. Camminano sparsi, ognuno per conto suo, come gente che passa per caso. Nessuno passa per caso con la schiena così dritta.`); await C.cam(19.6, 16.8, 1200);
    await D(C, `aren n| Li hanno ripresi. E loro stavano scappando.
kasimir d| Eseguivano. È diverso.
@wait 500
kasimir f| È l'ultimo ordine che ho dato. Sono passate tre stagioni, e lo stanno ancora eseguendo.
| Li conta, con un dito, come fanno i bambini. Arriva in fondo. Ricomincia.
kasimir n| Sette.
aren n| Avevi detto otto.
kasimir n| Otto. Li ho chiamati ogni sera, per due anni. Ruben, Lenz, Amos, Hannes, Korb, Oskar, Veit. E...
@wait 900
| La bocca gli resta aperta. È la stessa faccia di Ruben.`);
    C.music('triste'); await D(C, `aren t| La campana. Un nome alla volta.${dentro('selene') ? `
selene n| Otto fascicoli. Li ho tenuti in mano, ho risposto a otto madri. Sette li saprei recitare.
selene t| Dell'ottavo mi ricordo il peso.` : ''}
kasimir s| Ruben si è girato per chiamarlo. E non ha trovato che cosa gridare.
@wait 700
kasimir d| La mia testa l'ha perso. La bocca forse no. L'appello lo facevo al buio, tutto d'un fiato. Se ritrovo l'ordine, il nome arriva da solo, come la parola dopo in una canzone.`);
    if (await C.choose('Accettare l\'incarico?', ['Volentieri', 'Adesso no'])) { await D(C, `kasimir n| Certo. Tanto sono fermi.
kasimir f| Non mi hanno mai ubbidito così bene.`); return; }
    await D(C, `kasimir n| Guardiamoli uno per uno. Ognuno stava in fila dove stava per un motivo. Mai lo stesso motivo.`); accetta(C, 'otto');
  } },
  { id: 'nome', run: async C => {
    await PALCO.nome(C); C.music(null); await C.fade(0, 500);
    await D(C, `| Kasimir si mette davanti a Ruben, con i talloni uniti. Chiude gli occhi.
kasimir c| Terza Lancia. Appello.
kasimir c| Amos. Hannes. Korb. Oskar. Veit.
@wait 300
kasimir c| Tilo.
@wait 1100
kasimir s| ...
aren n| Non fermarti.
kasimir c| Lenz. Ruben.
@wait 600
@music memoria
kasimir s| Tilo. Si chiama Tilo. Ha diciannove anni, e si guardava sempre le maniche, come se fossero di un altro.
aren n| E dov'è?
| Lo sa Ruben. È lì girato da quando il tempo si è seduto. Basta guardare dove guarda lui.`);
    await C.walk('kasimir', 22.1, 17.7, 52); C.face('kasimir', 'right'); await C.walk('aren', 21.6, 19.3, 70); C.face('aren', 'right'); await C.cam(23.6, 17.4, 900);
    await D(C, `| È in fila con gli altri, davanti al ponte. Il piede avanti, la lancia bassa. Però non guarda il nemico. Si guarda le maniche.
kasimir t| Gli altri sono usciti dalla riga quando Ruben li ha chiamati.
aren t| E il suo nome non c'era più.
kasimir c| Ha sentito chiamare tutti. Avrà pensato che lui doveva restare.
@wait 900
| Kasimir gli si avvicina all'orecchio e lo dice. Piano, e poi forte. Accanto all'elmo c'è una goccia di pioggia. Non cade.
kasimir t| Non mi sente.
aren n| Adesso no. Ma quando riparte sa leggere.
@wait 600
| Kasimir ha sempre con sé la penna. Scrive ogni sera, da quando lo conoscono. Tira fuori un foglio, lo appoggia sul ginocchio, e non comincia.
kasimir n| Ne ho scritte tante. Non ne ho mai spedita una. Non so come si scrive una lettera che arriva.`);
    const r = await C.choose('Che cosa scrivere a Tilo?', ['Un ordine: «Tilo. Riposo. A casa.»', 'Il nome, e basta: «Tilo.»']); S.flags.ot_scelta = r + 1;
    await D(C, r ? `| Una parola sola. Ci mette più che per quattro pagine.
kasimir c| L'ordine ce l'aveva già. Gli mancava solo di essere chiamato.` : `| «Tilo. Riposo. A casa, per i sentieri alti. Gli altri sono avanti, e ti aspettano.»
aren n| E la firma?
| La penna scrive «Ten.», e si ferma. Kasimir ci tira sopra una riga. Sotto scrive soltanto «Kasimir».`);
    await D(C, `aren n| Qui le cose tornano da sole dov'erano. Zaira ci prova da stamattina con una moneta.
kasimir n| Quella l'ha presa. Questa è data.
| Va da Ruben, e dalla lancia gli sfila la molletta.
kasimir n| In prestito. Gliela rendi tu, Tilo. Così lo devi raggiungere per forza.
| Ferma il foglio al polsino, dove lui lo vede per primo. Poi tutti e due fanno un passo indietro, e aspettano.
@wait 1600
| La molletta resta lì. Il foglio anche.`);
    C.music('speranza'); await D(C, `kasimir s| ...
kasimir f| È arrivata.
@wait 600
| Poi si porta una mano al colletto. C'è una stelletta, piccola, cucita dalla parte di dentro. Strappa il filo coi denti.
aren s| Ce l'avevi ancora?
kasimir n| Dove non si vede. Mi dicevo che era per abitudine.
kasimir n| Un tenente non può mandare a casa otto uomini. Kasimir sì. Tenetela voi. A un esploratore, una stella serve di più.
@wait 500
| Si rimette dritto. Guarda la piazza, la lanterna in fondo, il ragazzo con la molletta al polso. Questa volta conta senza il dito.
kasimir c| Otto su otto.`);
    C.give('stellettaK', 1); if (!S.flags.ot_err) C.give('tisana5', 2); set('ot_nome'); chiudi(C, 'otto');
  } },
];
const scena = regia(SCENE);

// Che cosa si vede di ognuno, e che cosa si ricorda Kasimir
const GUARDA = {
  amos: [`| Porta una lanterna accesa. È di quelle della festa: l'unica cosa gialla in tutta la piazza.`, `kasimir f| Amos. Cominciavo sempre da lui. Rispondeva «presente» prima che aprissi il registro. Gridando.`],
  hannes: [`| Ha i baffi, e la testa piegata da una parte, come chi cerca di sentire.`, `kasimir n| Hannes. È sordo da un orecchio. Lo chiamavo subito dopo Amos: quando sentiva gridare, capiva che si era cominciato.
aren n| E tu lo sapevi?
kasimir n| Lo sapevano tutti. Lui era convinto di no.`],
  korb: [`| Ha due zaini. Uno sulla schiena, e uno davanti, abbracciato come un bambino.`, `kasimir n| Korb. Il secondo zaino è di Oskar, suo cugino. Andavano di fila: prima Korb, subito dopo Oskar. Una sera li ho chiamati staccati, e non mi hanno rivolto la parola fino a Passo Lungo.`],
  oskar: [`| Ha le mani in tasca, e una guancia piena. È lo stesso boccone da chissà quanto.`, `kasimir n| Oskar. In due anni non l'ho mai visto deglutire.
kasimir f| Accanto a Lenz non ce lo potevo mettere. Lo sentiva parlare col cavallo, e rideva. Con la bocca piena.`],
  veit: [`| Ha il gomito alzato, come se stesse dando un colpetto a qualcuno che gli cammina accanto. Accanto non c'è nessuno.`, `kasimir n| Veit. Dava una gomitata a quello dopo di lui, a ogni appello. Perché si incantava.
@wait 500
kasimir t| Quello dopo di lui. Ecco dove stava.`],
  lenz: [`| Ha in mano una briglia, e sta dicendo qualcosa. Il cavallo non c'è. È già passato.`, `kasimir n| Lenz. Arrivava sempre tardi, dalla stalla. Ce lo portava Ruben, per un orecchio, e si metteva subito dopo di lui. Così Lenz non tornava indietro.`],
};
const occhiata = k => async C => {
  C.scene(); const v = 'ot_' + k; if (!corso('otto') || F(v)) return D(C, F(v) ? GUARDA[k][0] : GUARDA[k][0] + '\n| Tutti vanno a est. Lui va a ovest.');
  const via = vicino(C, OTTO[k].x + (OTTO[k].x < 15 ? 1.4 : -1.4), OTTO[k].y + .5, OTTO[k].x < 15 ? 'left' : 'right'); await D(C, GUARDA[k].join('\n')); via(); set(v); Audio.sfx('ok'); ui.toast(mancano().length ? `L'appello: <b>${K.length - mancano().length} su ${K.length}</b>` : 'Kasimir è pronto per l\'appello, davanti a Ruben'); C.save(); rifai(C);
};
const ruben = async C => {
  C.scene(); if (fatto('otto')) return D(C, '| Ruben guarda ancora verso il ponte, con la bocca aperta. Da vicino, adesso, si capisce quale parola sta per dire. Ha la lingua contro i denti. È una T.');
  if (!aperto()) return D(C, '| Un lanciere fermo, girato verso il ponte. Sulla lancia ha una molletta.'); if (!stato('otto')) return scena('sette', 'ponteB', 18.8, 18.4, 'right')(C);
  if (mancano().length) return D(C, `kasimir n| Ruben era l'ultimo. Dopo il suo nome si poteva dormire. ${mancano().length > 1 ? 'Mi mancano' : 'Mi manca'} ${mancano().map(k => OTTO[k].n).join(', ')}. Sono sparsi per la piazza, verso ovest.`);
  for (;;) { ui.endSay?.(); const r = await cordata(APPELLO19()); if (!r) return D(C, 'kasimir n| Un momento. Riprendo fiato.'); if (!r.perso) break; S.flags.ot_err = (S.flags.ot_err || 0) + 1; await D(C, r.r); }
  await scena('nome', 'ponteB', 21, 18.8, 'right')(C);
};
const tilo = C => D(C, S.flags.ot_scelta === 2 ? '| Si guarda le maniche. Su una c\'è un foglio, fermato con una molletta. «Tilo.» È la prima cosa che leggerà.' : '| Si guarda le maniche. Su una c\'è un foglio, fermato con una molletta. «Riposo. A casa.» È la prima cosa che leggerà.');

const una = STORY.npcs;
STORY.npcs = m => {
  const L = una(m); if (S.storia || m !== 'ponteB' || !L.length || !ci()) return L;
  for (const k of K) L.push({ look: OTTO[k].l, id: k + 'Rp', x: OTTO[k].x, y: OTTO[k].y, dir: 'left', still: 1, solid: 0, verb: 'Guarda', name: fatto('otto') || F('ot_' + k) ? OTTO[k].n : 'Soldato di Kharsa', talk: occhiata(k), segno: corso('otto') && !F('ot_' + k) ? 1 : 0 });
  L.push({ look: 'imperiale', id: 'rubenRp', x: RUBEN[0], y: RUBEN[1], dir: RUBEN[2], still: 1, solid: 0, verb: corso('otto') && !mancano().length ? 'Appello' : 'Guarda', name: stato('otto') ? 'Ruben' : 'Soldato di Kharsa', talk: ruben, segno: !stato('otto') || corso('otto') && !mancano().length ? 1 : 0 });
  if (fatto('otto')) { const t = L.find(n => n.id === 'k2'); if (t) Object.assign(t, { talk: tilo, name: 'Tilo', verb: 'Guarda' }); }
  return L;
};

// Più avanti, al falò: chi conta i soldati di mestiere
CHATS.push({ id: 'dOtto', t: 'Un errore di conteggio', who: ['corvo', 'kasimir'], if: () => fatto('otto') && F('cap5'), con: { i_otto: 2, cap5: true }, txt: `corvo n| Ottocentodue soldati, dalla parte di Kharsa. Li ho contati tre volte. Ho segnato anche sette errori.
kasimir n| Errori?
corvo n| Uomini girati dalla parte sbagliata. In un rapporto si scrive così.
@wait 300
kasimir n| E a chi va, questo rapporto?
corvo n| Non me l'ha chiesto nessuno.
@wait 400
corvo n| Poi ho visto un ragazzo con un foglio al polso. Non l'ho letto.
kasimir s| Davvero?
corvo c| No.
@wait 600
kasimir t| E nel rapporto che cosa è rimasto?
corvo n| Settecentonovantaquattro. Nessun errore.
kasimir n| Ne mancano otto.
corvo n| Dispersi. Si dice così?
@wait 500
kasimir f| Si dice così.` });
