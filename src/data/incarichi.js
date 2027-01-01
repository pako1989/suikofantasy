// Gli incarichi facoltativi della storia principale: piccoli favori, uno per tappa. Nessuno è obbligatorio e nessuno anticipa la trama.
// Gli incarichi dei capitoli 4 e 5 stanno in incarichi2.js.
// Per aggiungerne uno: una voce in INCARICHI (la legge anche il Diario), poi chi lo affida e i suoi inneschi qui sotto.
// Lo stato sta in S.flags['i_' + id]: niente, 1 accettato, 2 concluso.
import { S } from '../state.js';
import { STORY, D, F, set } from './story.js';
import { ITEMS } from './chars.js';
import { LOOKS } from './looks.js';
import { ui } from '../ui.js';
import { Audio } from '../audio.js';
export const stato = id => S.flags['i_' + id] || 0;
export const corso = id => stato(id) === 1, fatto = id => stato(id) === 2;
const LANE = { l_brina: 'Selva di Brina, al campo abbandonato', l_varco: 'Varco Grigio, fra le lapidi', l_porto: 'Portoventa, alle bancarelle' }, lane = () => Object.keys(LANE).filter(F).length;
const INDIZI = { f_dama: 'Stivali pesanti, e asciutti.', f_bimbo: 'I fiori erano appesi al chiodo più alto.', f_nane: 'Un odore di olio per lame.', f_merc: 'Il mercenario dice di essere allergico ai fiori. Lo dice tenendo la porta aperta con il gomito.' }, indizi = () => Object.keys(INDIZI).filter(F).length;
export const INCARICHI = [
  { id: 'gatto', t: 'Il gatto Priore', cap: 1, dove: 'Ponteluce', premio: 'tisane e qualche corona', aperto: () => !F('cap5') && F('villaggioVisto') && !F('sera') && !F('fuoco'), ora: () => S.flags.gattoN > 2 ? 'Priore ha restituito il gomitolo: riportalo a Nonna Zita, a casa di Ugo.' : ['Il gatto di Nonna Zita ha rubato un gomitolo rosso. L\'ultima volta era vicino al pozzo.', 'Priore è scappato verso il mulino.', 'Priore è andato dalle parti del fieno, a sud-est.'][S.flags.gattoN || 0], poi: 'Il gomitolo è tornato nella coperta. Il gatto pure, ma solo per dormirci sopra.' },
  { id: 'lana', t: 'Un giro in più', cap: 2, dove: 'Rocca Sommersa', premio: 'una sciarpa fatta a mano', aperto: () => F('consiglio1') && !F('cap3'), ora: () => lane() === 3 ? 'I tre gomitoli ci sono: tornare da Nonna Zita, alla Rocca.' : `La coperta di Nonna Zita copre undici persone, e alla Rocca sono di più. Serve lana da tre posti: ${Object.entries(LANE).map(([k, v]) => F(k) ? `${v} (trovata)` : v).join('; ')}.`, poi: 'La coperta ha un giro in più. Adesso ci stanno tutti, anche chi diceva di non avere freddo.' },
  { id: 'fiori', t: 'Fiori senza biglietto', cap: 3, dove: 'Altariva', premio: 'una spilla', aperto: () => F('amalia') && !F('cap4'), ora: () => `Ogni notte qualcuno lascia fiori di Tilde alla porta del teatro, senza biglietto. ${Object.keys(INDIZI).filter(F).map(k => INDIZI[k]).join(' ') || 'Bisogna chiedere in piazza chi ha visto qualcosa.'}${indizi() >= 3 ? ' Forse basta: si può tornare da Tilde.' : ''}`, poi: () => F('f_detto') ? 'Il mercenario ha firmato un biglietto. Con il nome sbagliato, dall\'emozione.' : 'Il segreto è rimasto un segreto. I fiori, da allora, hanno un nastro in più.' },
  { id: 'pacco', t: 'Un pacco senza bolli', cap: 3, dove: 'Vostrad', premio: 'un ombrellino di latta', aperto: () => F('saya') && !F('cap4'), ora: () => F('p_dato') ? 'Mirta ha aperto il pacco e ha mandato una risposta. Riportala a Ottokar, a Vostrad.' : 'Ottokar, giocattolaio di Vostrad, ha un pacco per la nipote. La posta non passa il confine. Mirta abita ad Altariva, a ovest, di qua dal canale largo.', poi: 'Un carillon ad Altariva, una chiave a Vostrad. Per sentirlo devono stare nella stessa stanza, e adesso hanno un motivo per aspettare.' },
];
const voce = id => INCARICHI.find(q => q.id === id);
// Quello che mostra il Diario: in corso, conclusi, rimasti in sospeso, e dove c'è ancora qualcuno che chiede una mano
export const elenco = () => ({ corso: INCARICHI.filter(q => corso(q.id) && q.aperto()), fatti: INCARICHI.filter(q => fatto(q.id)), persi: INCARICHI.filter(q => corso(q.id) && !q.aperto()), nuovi: INCARICHI.filter(q => !stato(q.id) && q.aperto()) });
// Gli obiettivi dopo i quali non si può più tornare indietro, e gli incarichi che ci restano: il riquadro dell'obiettivo e il Diario lo dicono prima. Un incarico nuovo va aggiunto alla sua riga: lo controlla test/partita.cjs
export const ULTIMI = {
  'Oltrepassa la porta': ['gatto', 'pesi', 'ruota', 'visite'], 'Trova Ottavia Rell al piano di sopra': ['farina'], 'Riposati alla Rocca. L\'inverno è vicino': ['lana'],
  'Rientra alla Rocca per cominciare il capitolo 4': ['fiori', 'pacco', 'fischio', 'stelle', 'pegni'], // solo nelle partite salvate prima della 0.174.0
  'La notte più lunga: raggiungi il Palazzo dei Cento Specchi': ['fiori', 'pacco', 'fischio', 'stelle', 'pegni', 'domani', 'mezze', 'tazza'], 'Scendi nel pozzo sotto il tronco centrale': ['numero', 'porta'],
  'Raggiungi la Vetraia: Sarn e Livia sono già là': ['gregge', 'atto', 'conta', 'dove'], 'La torre è aperta. Quando sei pronto, entra': ['piatto', 'fogli', 'chiavi', 'teatro', 'otto'],
};
export const restano = () => S.storia ? [] : INCARICHI.filter(q => ULTIMI[S.obj]?.includes(q.id) && corso(q.id) && q.aperto());
// Lo mostra il riquadro dell'obiettivo. Sta qui e non in guida.js: importare gli incarichi da un file caricato prima della storia cambia l'ordine in cui i luoghi si riempiono
ui.favori = () => { const n = restano().length; return n ? `<small class="prima">Prima, se vuoi: ${n > 1 ? n + ' favori da finire' : 'un favore da finire'}</small>` : ''; };
export const testo = q => { const f = fatto(q.id) ? q.poi : q.aperto() ? q.ora : q.rimasto?.() || 'La strada è andata avanti, e questo favore è rimasto indietro.'; return typeof f === 'function' ? f() : f; };
export const accetta = (C, id) => { S.flags['i_' + id] = 1; Audio.sfx('ok'); ui.toast(`Nuovo incarico: <b>${voce(id).t}</b>. Lo trovi nel Diario`); C.save(); };
export const chiudi = (C, id) => { S.flags['i_' + id] = 2; Audio.sfx('join'); ui.toast(`Incarico concluso: <b>${voce(id).t}</b>`); C.save(); };
// Chi affida un incarico: prima lo chiede, poi ascolta come va, e dopo torna a dire le sue cose di sempre
export const affida = (id, chiede, si, no, attesa, pronto, fine, sempre) => async C => {
  if (fatto(id) || !voce(id).aperto()) return sempre(C); C.scene();
  if (!stato(id)) { await D(C, chiede); if (await C.choose('Accettare l\'incarico?', ['Volentieri', 'Adesso no'])) return D(C, no); await D(C, si); accetta(C, id); return rifai(C); }
  if (!pronto()) return D(C, attesa()); if (await fine(C) === false) return; chiudi(C, id); rifai(C);
};
// Dopo un cambiamento gli abitanti e le cose da toccare si aggiornano senza uscire dalla mappa
export const TOGLI = ['priore', 'lanaia'], VESTI = [];
export const rifai = C => { const W = C.W; W.ents = W.ents.filter(e => !TOGLI.includes(e.id)); W.sync(); for (const n of STORY.npcs(W.map)) { const e = W.ents.find(q => !q.fol && q.id === (n.id || n.look)); if (e) { e.talk = n.talk; e.segno = n.segno; e.verb = n.verb; } } veste(W.map, W); };

LOOKS.tilde = { ...LOOKS.donna, hair: '#e2bc62', style: 'braid', hat: 'paglia', coat: '#8a6ab0', scarf: '#f09ab8', skirt: '#5a4478', eye: '#4a9a6a' };
LOOKS.norma = { ...LOOKS.donna, hair: '#8a8f9c', style: 'bun', coat: '#3f6a9a', skirt: '#2f4a6a', trim: '#e8dcc0' };
Object.assign(STORY.names, { tilde: 'Tilde' });
Object.assign(ITEMS, {
  sciarpaZ: { name: 'Sciarpa di Nonna Zita', slot: 'acc', mod: { dif: 5, res: 5 }, price: 0, d: 'Difesa +5, Resistenza +5. È lunga il doppio del necessario. Per sicurezza.' },
  spillaT: { name: 'Spilla di Tilde', slot: 'acc', mod: { atk: 8, vel: 4 }, price: 0, d: 'Attacco +8, Velocità +4. Un fiore di rame. Punge chi se lo merita.' },
});

// ---------------------------------------------------------------- 1. Il gatto Priore
const GATTO = [[15.6, 20.3, 'left'], [35, 14.6, 'left'], [44, 29.4, 'left']];
const gatto = async C => {
  const n = S.flags.gattoN || 0; C.scene();
  if (n < 2) { await D(C, [`| Un gatto arancione, con un gomitolo rosso in bocca. Vi guarda come si guarda un impiegato in ritardo.\nnives n| Priore? Bravo. Dammi il gomitolo.\n| Priore ci pensa. Poi decide di no.`, `| Priore è seduto accanto al mulino. Il filo rosso attraversa mezzo paese, e lui lo sa benissimo.\naren n| Piano. Gli animali sentono la paura.\nnives g| La tua, soprattutto.\n| Aren fa un passo. Priore ne fa dodici.`][n]); S.flags.gattoN = n + 1; await C.walk('priore', ...[[21, 18.8], [35, 18.6]][n], 150); C.sfx('passo'); ui.toast(['È scappato verso il mulino', 'È scappato a sud-est, verso il fieno'][n]); C.save(); return rifai(C); }
  await D(C, `| Priore è nel fieno. Il gomitolo adesso è molto più piccolo, e il paese molto più rosso.`);
  const r = await C.choose('Priore vi fissa. Muove solo la punta della coda.', ['Prenderlo di corsa', 'Sedersi e non guardarlo', 'Spiegargli la situazione']);
  if (r === 1) { await D(C, `| Aren si siede nel fieno e guarda da un'altra parte. Passa un minuto. Ne passano due.\n| Qualcosa di tiepido gli sale sulle ginocchia, gira su sé stesso tre volte e lascia cadere un gomitolo umido.\nnives f| Non hai fatto niente.\naren f| Appunto.`); S.flags.gattoN = 3; C.save(); return rifai(C); }
  await D(C, r ? `nives n| Il gomitolo è di Nonna Zita. Serve a una coperta. Tu hai il pelo, tu non hai problemi.\n| Priore ascolta fino in fondo. Poi si gira dall'altra parte. Ha capito tutto, e non è d'accordo.` : `| Aren si tuffa. Il fieno è morbido. Il gatto non c'è.\nnives r| Hai il fieno anche nelle orecchie!\n| Priore è tornato esattamente dov'era prima. Aspetta il bis.`); await D(C, `| Forse bisogna provare in un altro modo.`);
};
// ---------------------------------------------------------------- 2. Un giro in più
const lana = {
  l_brina: async C => { await D(C, `| Una cassa dell'esercito, coperta di brina. Dentro c'è una matassa di lana grigia, buona, mai usata. Sopra la lana dormono due lupi.\nnives n| Hanno trovato il posto più caldo della Selva.`); const cibo = S.items.pozione > 0, r = await C.choose('I lupi hanno un occhio aperto.', ['Farsi avanti', ...(cibo ? ['Lasciare un Unguento e aspettare'] : [])]); if (r) { C.give('pozione', -1); if (!S.items.pozione) delete S.items.pozione; await D(C, `| Un lupo annusa il barattolo. Lo lecca. Decide che la cassa, in fondo, era scomoda.\naren n| Sapeva di menta.\nnives n| Lo so. L'ho fatto io. Nessuno di voi si è mai leccato i baffi.`); } else { const e = await C.battle('brina1'); await C.fade(0, 300); if (e !== 'win') return false; await D(C, `aren n| Potevamo svegliarli con più garbo.`); } },
  l_varco: async C => { await D(C, `| A una delle lapidi è annodata una sciarpa di lana, lavata da poco. C'è un biglietto, cucito con il filo.\n| «Se hai freddo, prendila. Lui te l'avrebbe data. La mamma.»\n@wait 400\naren t| ...La prendiamo?\nnives n| L'ha messa qui perché qualcuno la prendesse.\n| Nives scioglie il nodo piano. Al suo posto lega un nastro, così la pietra non resta a mani vuote.`); },
  l_porto: async C => { await D(C, `| La lana di Portoventa è tinta di blu, e costa come se il blu lo avessero inventato loro.\n| «Venti corone», dice la donna della bancarella. «È lana di capra di mare.»\naren s| Esistono?\n| «Per venti corone, sì.»`); const r = await C.choose('Venti corone per una matassa.', ['Raccontarle a chi serve', ...(S.gold >= 20 ? ['Pagare e basta'] : [])]); if (r) { C.gold(-20); await D(C, `| Paga, e la donna aggiunge un gomitolo piccolo. «Per la capra», dice.`); } else await D(C, `aren n| È per una coperta. È lunga undici persone. Ne mancano ancora.\n| La donna guarda la lana. Guarda i vostri mantelli. Sbuffa.\n| «Portatela via. Ma sotto, in un angolo, dove non si vede, ci cucite il mio nome. Norma. Con una enne sola non mi offendo, ma con due è giusto.»`); if (!r) set('norma'); },
};
const prendi = k => async C => { C.scene(); if (await lana[k](C) === false) return; set(k); Audio.sfx('chest'); ui.toast(`Lana trovata: <b>${lane()} su 3</b>`); C.save(); rifai(C); };
// ---------------------------------------------------------------- 3. Fiori senza biglietto
const TESTIMONI = {
  dama: ['f_dama', `dama n| Fiori? Li ho sentiti arrivare, stanotte. Stivali. Pesanti. E asciutti, caro: il marmo bagnato fa un rumore molto più volgare.`],
  strilloA: ['f_bimbo', `strilloA n| Li ho visti, i fiori! Erano appesi al chiodo più alto, sopra il manifesto. Io non ci arrivo neanche saltando. Ho provato. Per scienza.`],
  gondoliere: ['f_nane', `gondoliere n| Io la notte ho i piedi a mollo, siora fioraia lo sa. Però dal ponte è passato uno che odorava di olio. Non quello per l'insalata. Quello per le lame.`],
  mercenario: ['f_merc', `mercenario s| Fiori? Quali fiori? Io sono allergico.\n| Dice così, e intanto tiene la porta del magazzino aperta con il gomito. Dentro, in un elmo pieno d'acqua, c'è un mazzo di anemoni.\nmercenario n| Quello è... un elmo.`],
};
const accusa = async C => {
  await D(C, `tilde n| Allora? Chi è che mi compra i fiori di giorno e li regala di notte?`); const N = ['Il gondoliere', 'La signora con il vaso', 'Il mercenario', 'Il piccolo strillone', 'Non lo so ancora'], r = await C.choose('Chi lascia i fiori alla porta del teatro?', N); if (r === 4) return false;
  if (r !== 2) { await D(C, [`tilde n| Nane? Nane dove passa lascia una pozzanghera. E alla porta era asciutto.`, , , `tilde r| Quel bambino mi arriva alla cintura! I fiori erano sul chiodo alto.`][r] || `tilde n| Lei? Lei i fiori li porta in testa, non li regala. E poi non ha mai messo un paio di stivali in vita sua.`); await D(C, `| Bisogna ripensarci.`); return false; }
  await D(C, `tilde s| Il soldato? Quello che fa finta di starnutire?\n@wait 300\ntilde f| ...Ecco perché li paga sempre con le monete contate. E sono per la suggeritrice. Quella che sta nella buca, e che nessuno vede mai.\ntilde n| Tutte le sere dice le parole degli altri. Magari le piacerebbe averne due sue.`);
  const s = await C.choose('Tilde guarda il soldato, dall\'altra parte della piazza.', ['Convincerlo a firmare', 'Tenere il segreto']);
  if (s === 0) { set('f_detto'); await D(C, `| Il soldato ascolta, diventa del colore degli anemoni e chiede una penna. Scrive per dieci minuti. Poi consegna il biglietto a Tilde.\ntilde r| C'è scritto solo il nome!\nmercenario s| È quello giusto?\ntilde f| No, caro. Hai scritto «Anemone».`); }
  else await D(C, `tilde n| Giusto. Un segreto così non si rompe, si annaffia.\n| Aggiunge al mazzo di stasera un nastro giallo. Il soldato, da lontano, se ne accorge. Non dice niente, ma smette di starnutire.`);
  C.give('spillaT', 1); C.gold(120); await D(C, `tilde n| Questa la portate voi. L'ha fatta mio padre. Diceva che un fiore di rame è l'unico che si può mettere in tasca.`); return true;
};

// ---------------------------------------------------------------- Chi c'è e che cosa si tocca
const una = { npcs: STORY.npcs, dress: STORY.dress };
STORY.npcs = m => {
  const L = una.npcs(m); if (S.storia) return L; const z = L.find(n => n.look === 'zita');
  const chiede = id => voce(id).aperto() && !stato(id);
  if (m === 'casaUgo' && z) {
    const sempre = z.talk; z.segno = chiede('gatto') || corso('gatto') && S.flags.gattoN > 2; z.talk = affida('gatto', `zita t| Avete visto un gatto? Arancione. Si chiama Priore, perché si alza tardi e pretende silenzio.\nzita n| Mi ha rubato il gomitolo rosso. Quello buono. Senza, la coperta resta zoppa.`, `zita f| Bravi. L'ultima volta era vicino al pozzo. Non chiamatelo per nome: fa finta di essere un altro.`, `zita n| Non importa. Tanto torna. Il gatto, dico. Il gomitolo no.`, () => `zita n| Trovato? No? Seguite il filo. Rosso, lungo, da una parte c'è il gatto.`, () => S.flags.gattoN > 2, async C => { await D(C, `zita f| Il mio gomitolo! È un po' masticato. Non importa, la lana masticata tiene più caldo.\n| Priore è entrato dietro di voi, come se fosse stata un'idea sua. Sale sulla coperta, gira tre volte e chiude la questione.\nzita n| Ecco. Tenete. Sono le mie tisane. E due corone per il disturbo. Di più non ne ho, ma ho altre tisane.`); C.give('tisana', 3); C.gold(12); }, sempre);
    if (fatto('gatto')) L.push({ look: 'gatto', cre: 'gatto', id: 'priore', x: 9.6, y: 5.6, dir: 'left', talk: C => D(C, `| Priore apre un occhio, vi riconosce e lo richiude. È quasi affetto.`) });
  }
  if (m === 'ponteluce' && corso('gatto') && voce('gatto').aperto() && (S.flags.gattoN || 0) < 3) { const [x, y, d] = GATTO[S.flags.gattoN || 0]; L.push({ look: 'gatto', cre: 'gattoL', id: 'priore', x, y, dir: d, segno: 1, talk: gatto }); }
  if (m === 'rocca' && z && F('consiglio1')) {
    const sempre = z.talk; z.segno = chiede('lana') || corso('lana') && lane() === 3; z.talk = affida('lana', `zita n| La coperta copre undici persone. Le ho contate. Poi ho contato la gente, e non ho dormito.\nzita n| Mi serve altra lana. Tre matasse. Da tre posti diversi, che così la coperta impara la strada.`, `zita f| Alla Selva c'è il campo dei soldati, quello vuoto: loro la lana ce l'hanno sempre. A Varco Grigio ci andavano le tessitrici. E a Portoventa si trova tutto, basta non chiedere il prezzo ad alta voce.`, `zita n| Fate con comodo. Il freddo non ha fretta, ha solo costanza.`, () => `zita n| ${lane() ? `Siamo a ${lane()}. Bene. La coperta si allunga anche solo a sentirlo.` : 'La Selva, il Varco, Portoventa. Se vi perdete, seguite il freddo: è là che serve.'}`, () => lane() === 3, async C => { await D(C, `| Nonna Zita posa le tre matasse in fila: grigia, bianca, blu. Le guarda a lungo.\nzita n| Questa è di uno che è partito. Questa è di uno che non è tornato.${F('norma') ? '\nzita f| E questa è di Norma, con una enne sola. In un angolo, dove non si vede. Me lo segno.' : '\nzita n| E questa l\'avete pagata troppo.'}\n@wait 400\n| Lavora tutta la notte. La mattina la coperta attraversa la grotta da una parte all'altra. Sotto ci sono tutti, anche quelli che dicevano di non avere freddo.${fatto('gatto') ? '\n| In mezzo, esattamente nel punto più caldo, c\'è Priore.' : ''}\nzita n| È avanzato un pezzo. Non l'ho fatto apposta. ...Va bene, l'ho fatto apposta. Tieni il collo coperto.`); C.give('sciarpaZ', 1); C.give('pozione2', 2); }, sempre);
  }
  if (m === 'portoventa' && corso('lana') && voce('lana').aperto() && !F('l_porto')) L.push({ look: 'norma', id: 'lanaia', name: 'Lanaiola', x: 29.6, y: 25.4, dir: 'down', segno: 1, talk: prendi('l_porto') });
  if (m === 'altariva' && voce('fiori').aperto() && F('amalia')) {
    L.push({ look: 'tilde', x: 29.4, y: 20.6, dir: 'down', segno: chiede('fiori') || corso('fiori') && indizi() >= 3, talk: affida('fiori', `tilde n| Rose, anemoni, un'ortica per chi se la merita. ...Voi siete gente che risolve le cose, si vede dalle scarpe.\ntilde n| Ogni notte qualcuno lascia i miei fiori alla porta del teatro. Senza biglietto. Li compra da me, capite? Uno dei miei clienti è innamorato, e io non so quale!`, `tilde f| In piazza vedono tutti tutto. Basta chiedere: la signora con il vaso, il gondoliere, il soldato, il piccolo strillone.`, `tilde n| Peccato. Un'ortica per il viaggio?`, () => `tilde n| Ancora niente? Chiedete in piazza. Con tre indizi, di solito, si trova anche un cuore.`, () => indizi() >= 3, accusa, C => D(C, F('f_detto') ? `tilde f| Ha riscritto il biglietto. Adesso il nome è giusto. È sbagliato quello di lei.` : `tilde n| Stasera ha comprato due mazzi. Uno era per me. Dice che è per la discrezione.`)) });
    if (corso('fiori')) for (const n of L) { const q = TESTIMONI[n.look]; if (!q || F(q[0]) || !n.talk) continue; n.segno = 1; n.talk = async C => { C.scene(); await D(C, q[1]); set(q[0]); ui.toast(`Indizio: <b>${INDIZI[q[0]].split('.')[0]}</b>`); C.save(); rifai(C); }; }
  }
  return L;
};
// Solo le cose degli incarichi: si può richiamare senza ripetere l'arredo della mappa
function veste(m, W) {
  for (const f of VESTI) f(m, W);
  const st = W.stage, k = { brina: 'l_brina', varco: 'l_varco' }[m]; if (!k) return; const serve = corso('lana') && voce('lana').aperto() && !F(k);
  const p = m === 'varco' ? st.props.filter(q => q.k === 'lapide')[2] : st.prop('cassaLana') || serve && st.addProp('cassa', 39.4, 23, { id: 'cassaLana' }); if (!p) return;
  if (serve && !p.segno) { p.prima = p.act; p.act = { l: m === 'brina' ? 'Apri' : 'Guarda', run: prendi(k) }; p.segno = 1; } else if (!serve && p.segno) { p.act = p.prima || null; p.segno = 0; }
}
STORY.dress = (m, W) => { una.dress(m, W); if (!S.storia) veste(m, W); };
