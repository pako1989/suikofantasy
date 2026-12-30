// Trenta sere: dialoghi, ricordi e finali. ATTENZIONE: contiene tutta la trama di questa storia, e viene prima della storia principale.
// Teo parla ogni sera a un automa che non risponde. Si gioca l'automa. Posizioni e inneschi stanno in scene37.js.
// Fermi: la discarica, il braccio che manca, un mese di sere e le prime parole sono in story5.js («HAI GIÀ CENATO?»); la coperta e «c'era corrente» in story.js.
// I pensieri di Latta stanno fra parentesi: nessuno li sente. I ricordi tenuti (cassetti.js) stanno in S.flags.casLt.
import { S } from '../state.js';
import { D } from './story.js';
import { chiudi, storia } from './storie.js';
import { cassetti } from '../cassetti.js';

export const PALCHI37 = {};
const palco = (C, id) => PALCHI37[id](C);
export const NOMI37 = { genoLt: 'Genoveffa', legaLt: 'Procopio Lega' };
export const SERE = [1, 4, 9, 15, 21, 27, 30];
export const seraLt = () => S.flags.seraLt || 0, ho = k => (S.flags.casLt || []).includes(k), fattoLt = k => !!S.flags.fattiLt?.[k];
export const POSTI = 4;
// ---------------------------------------------------------------- I ricordi. g: teo (di Teo), altro (di un uomo che non conosce), uso (serve a qualcosa)
export const RICORDI = {
  nome: { g: 'teo', n: 'Il nome', d: 'Si chiama Teo. L\'ha detto a uno che non rispondeva.' }, buio: { g: 'altro', n: 'Il freddo di qualcuno', d: 'Un bambino ha freddo, sotto terra. Non è Teo. Non so chi sia.' },
  bugia: { g: 'teo', n: 'La cena dall\'amico', d: 'A casa dice che cena da un amico. All\'amico dice che cena a casa.' }, rosso: { g: 'altro', n: 'Uno specchio', d: 'Dentro c\'è un uomo coi capelli rossi. Alza la mano quando la alzo io. Io non ho mani.' },
  risata: { g: 'teo', n: 'La prima risata', d: 'Durata: quattro secondi. Causa: un dito.' }, leva: { g: 'uso', n: 'La leva della pressa', d: 'Si ferma dal lato sinistro. Quello destro è rotto da anni.' },
  storto: { g: 'teo', n: 'Il braccio storto', d: 'Ha detto che è venuto storto. Ha detto che gli piace di più.' }, vite: { g: 'altro', n: 'Una canzone per avvitare', d: 'Un giro per ogni nota. Qualcuno la fischiava, in una stanza piena di orologi.' },
  piatto: { g: 'teo', n: 'Il piatto sul muretto', d: 'Non c\'è nessun cane.' }, passi: { g: 'uso', n: 'I passi della guardiana', d: 'Quarantadue fino al cancello, quarantadue per tornare. Zoppica dal sessantesimo.' },
  no: { g: 'teo', n: 'Un no', d: 'Gli tremavano le gambe. L\'ha detto lo stesso.' }, ultimo: { g: 'altro', n: 'L\'ultimo pensiero', d: 'Era una domanda. È rimasta a metà, e qualcuno deve finirla.' },
};
const DUE = [['nome', 'buio'], ['bugia', 'rosso'], ['risata', 'leva'], ['storto', 'vite'], ['piatto', 'passi'], ['no', 'ultimo']];
async function tieni(C) {
  const n = seraLt(), nuovi = DUE[n]; if (!nuovi) return;
  S.flags.casLt = await cassetti({ titolo: `Sera ${SERE[n]}`, dice: n ? 'I cassetti sono quattro. Quello che resta fuori, domani non c\'è più.' : 'Dentro ci sono quattro cassetti vuoti. Si può tenere qualcosa.', max: POSTI, ho: S.flags.casLt || [], nuovi, voci: RICORDI });
}
// Le parole che non escono: si sceglie che cosa dire, e fuori non arriva niente
const dire = async (C, chiede, L) => { const i = await C.choose(chiede, L.map(q => q[0])); await D(C, `latta n| (${L[i][0].replace(/[«»]/g, '')})\n@wait 700\n${L[i][1]}`); return i; };

// ---------------------------------------------------------------- Sera 1: si sente e basta
export async function sera1(C) {
  await palco(C, 'buio'); C.music('cella'); await C.fade(0, 1600);
  await D(C, `| Buio.
    @sfx passo ; wait 500 ; sfx passo ; wait 700
    latta n| (PASSI. DUE PIEDI. UNA SCARPA È PIÙ GRANDE DELL'ALTRA.)
    @sfx smash ; wait 500
    teo s| Ahi! Chi ha messo una lavatrice in mezzo alla... è una discarica. Giusto. Le mettono qui apposta.
    latta n| (VOCE. UNA.)
    teo n| Tu invece che cosa sei? Una stufa? No. Le stufe non hanno le spalle.
    @wait 600
    | Qualcosa toglie la polvere, dove c'era polvere. Lo fa con la manica, e con attenzione.
    teo s| Hai una *faccia*.`);
  await dire(C, 'C\'è qualcuno. Che cosa dirgli?', [['CHI SEI?', `teo n| Be', io sono Teo. Non che ti importi.`], ['DOVE SONO?', `teo n| Io mi chiamo Teo. Questa è la discarica della signora Genoveffa. Non che ti importi.`], ['HO FREDDO.', `teo n| Io sono Teo. Fa un freddo, qui. A te non importa, beato te.`]]);
  await D(C, `latta n| (HO RISPOSTO. NON È USCITO NIENTE.)
    teo n| Non ti accendi, vero? Ti manca un braccio e hai la bobina che pare un nido di topi. Anzi, *è* un nido di topi. Buonasera, scusate.
    | Rumore di zampette che traslocano.
    teo n| Comunque è tardi. Sul muretto c'è un piatto coperto, sarà per il cane. Beato pure lui.
    @sfx passo ; wait 500
    teo n| ...Torno domani. Non per te. Mi serve il rame.
    @sfx passo ; wait 400 ; sfx passo ; wait 900
    latta n| (DOMANI. DEFINIZIONE: NON DISPONIBILE. ASPETTO.)
    | E poi, da un posto che non è un orecchio, arriva un'altra cosa. Una stanza sotto terra. Qualcuno di piccolo, che trema. Non è di qui. Non è di adesso.`);
}
// ---------------------------------------------------------------- Sera 4: un occhio
export async function sera4(C) {
  await palco(C, 'occhio'); C.music('ninna'); await C.fade(0, 1400);
  await D(C, `teo n| Ecco. Ho messo un fanale di bicicletta al posto dell'occhio sinistro. Non funzionerà, però almeno non sembri triste da quella parte.
    latta s| (LUCE.)
    @wait 900
    latta s| (HA GLI OCCHIALI. HA IL NASO SPORCO. È MOLTO PIÙ BASSO DELLA SUA VOCE.)
    teo n| Ci vedi? No, eh. Che domande.`);
  await dire(C, 'Ti guarda. Aspetta qualcosa, anche se dice di no.', [['CI VEDO.', `teo n| Lo so, è un occhio da bicicletta. Meglio di niente.`], ['HAI IL NASO SPORCO.', `| Teo si passa una manica sul naso. Adesso è sporca anche la manica. È solo un caso.`], ['RESTA.', `teo n| Cinque minuti, e poi vado.\n| Resta due ore.`]]);
  await D(C, `teo n| Sai come faccio a stare fuori la sera? A casa ho detto che ceno da un amico. All'amico ho detto che ceno a casa. È un sistema perfetto. Ha un difetto solo.
    @wait 600
    | Il difetto fa rumore. Viene dallo stomaco.
    teo r| Quello. Però il cane della signora Genoveffa, stasera, ha le polpette. *Le polpette!* Io a volte non capisco il mondo.
    | Sul muretto c'è un piatto con sopra un altro piatto rovesciato, perché resti caldo.
    latta n| (PIATTO: UNO. CANE: NON RILEVATO.)
    teo n| Buonanotte, coso. No, non *buonanotte*. Non si dice buonanotte a un armadio. Ciao.
    @wait 900
    | Fa dodici passi. Torna indietro.
    teo n| Buonanotte.
    @wait 700
    latta n| (L'OCCHIO GIRA. IL RESTO NO.)`);
  // Non può alzarsi, ma può guardare: si sceglie dove, e la pozzanghera viene per ultima
  for (const L = [['Il cancello', `| Una figura chiude il cancello. Zoppica. Si ferma al muretto, alza il piatto di sopra e guarda dentro. È ancora pieno.
    latta n| (QUALCUNO CI TIENE, A QUEL PIATTO.)`], ['La fila accanto', `| Lamiere da una parte, due reti da letto dall'altra. In fondo alla fila c'è una cosa grande, con la bocca aperta.
    latta n| (SONO IN FILA. NON SO PER CHE COSA.)`], ['La pozzanghera']];;) { const [q] = L.splice(await C.choose('La discarica è vuota. Dove guardi?', L.map(o => o[0])), 1); if (!q[1]) break; await D(C, q[1]); }
  await D(C, `| L'occhio nuovo guarda nella pozzanghera. Dentro dovrebbe esserci una faccia di latta. C'è un uomo coi capelli rossi, invece, e sembra che stia cercando qualcosa che ha già in mano.`);
}
// ---------------------------------------------------------------- Sera 9: un dito
export async function sera9(C) {
  await palco(C, 'sera'); C.music('festa'); await C.fade(0, 1000);
  await D(C, `teo f| Stasera facciamo la mano. Quella che hai. Per l'altra ci penso, ho visto un tubo da stufa promettente.
    | Lavora a lungo, con la lingua fra i denti. Parla dei bulloni come altri parlano dei cugini.
    teo n| Questo è testardo ma è onesto. Questo invece si finge un otto, ed è un nove. Diffida di quelli che si fingono un otto.
    latta n| (REGISTRATO. DIFFIDARE DEGLI OTTO.)
    teo n| Prova. Uno, due...`);
  const i = await C.choose('Senti un filo che arriva fino a un dito. Uno solo.', ['Muoverlo piano', 'Muoverlo con tutta la forza che hai']);
  await D(C, i ? `@sfx bolt ; shake .3
    | Il dito scatta e colpisce Teo sul naso, esattamente al centro.
    @emote teo !
    teo s| Ahia! Ma...
    @wait 500` : `@sfx bolt
    | Il dito si alza, piano, e si ferma sulla punta del naso di Teo. Come un campanello.
    @emote teo !
    teo s| ...
    @wait 700`);
  await D(C, `teo r| Una scarica nella bobina! Hai fatto *din!* Sul mio naso!
    | Teo ride. È una risata con un piccolo grugnito in mezzo, di quelle che uno impara a non fare davanti agli altri.
    latta s| (RUMORE NUOVO. DURATA: QUATTRO SECONDI. LO VOGLIO.)
    teo r| Era solo corrente. Però che mira.
    @wait 500 ; sfx quake ; shake .5
    teo n| Quella è la pressa. Mangia due carri al giorno. La leva di destra è rotta da prima che nascessi, si ferma solo da sinistra. Lo sanno tutti, tranne quelli che si sono rotti una mano.
    teo t| Tu sei nella fila di primavera, sai? L'ho letto sul registro. Le file le schiaccia in ordine.
    | Non dice altro. Avvita più in fretta.`);
}
// ---------------------------------------------------------------- Sera 15: il braccio
export async function sera15(C) {
  await palco(C, 'pioggia'); C.music('ninna'); await C.fade(0, 1000);
  await D(C, `| Piove. Teo ha portato un tubo da stufa, due cerniere e un ombrello. L'ombrello l'ha aperto sopra la bobina, non sopra di sé.
    teo n| Il braccio nuovo. L'ho disegnato dritto. L'ho tagliato dritto. L'ho montato dritto.
    @wait 700
    teo t| È venuto storto.
    @wait 500
    teo n| ...
    teo f| Mi piace di più.
    latta n| (ANCHE A ME. NON HO TERMINI DI PARAGONE. ANCHE A ME.)`);
  await dire(C, 'Ha i capelli bagnati e le mani viola.', [['METTITI SOTTO L\'OMBRELLO.', `teo n| Se si bagna la bobina ricominciamo da capo. Io mi asciugo da solo, sono fatto bene.`], ['GRAZIE.', `teo n| Prego.\n@wait 600\nteo s| ...Con chi sto parlando?`], ['CHE COSA CERCHI?', `teo n| Il cacciavite. Lo avevo qui. Lo avevo *adesso!*\n| Ce l'ha in mano. Lo trova dopo quattro minuti e gli chiede dov'era.`]]);
  await D(C, `teo n| Sai che c'è? Tutti mi chiedono che cosa combino. Che cos'hai rotto, dove sei stato, cos'è quella puzza. Sono domande normali. Va bene.
    teo t| Però sono tutte domande per sapere che cosa ho *fatto*.
    @wait 800
    | Si addormenta seduto, con la testa contro il braccio storto. Piove dappertutto tranne lì.
    latta n| (POSSO MUOVERLO DI TRE CENTIMETRI. SE LO MUOVO, LUI SI SVEGLIA. NON LO MUOVO.)
    | Per sei ore un braccio nuovo, fatto male, regge una testa. È il primo lavoro che gli danno.
    | Verso l'alba, in fondo ai cassetti, qualcuno fischia. Una nota, un giro di vite. Una nota, un giro. Intorno ci sono cento orologi, e tutti segnano un'ora diversa.`);
}
// ---------------------------------------------------------------- Giorno 21: le gambe
export async function sera21(C) {
  await palco(C, 'sera'); C.music('festa'); await C.fade(0, 900);
  await D(C, `teo f| Le gambe! Sono di un letto. Un *bel* letto, eh. Con i pomelli.
    teo n| Domani provo a darti corrente. Se non va domani, dopodomani. Ho calcolato le probabilità.
    @wait 500
    teo t| Sono basse. Non importa.
    teo n| Buonanotte.
    latta n| (NON HA PIÙ DETTO CHE SONO UN ARMADIO. DA SEI SERE.)
    | Se ne va. La discarica resta sola con la luna.
    @wait 900
    latta n| (GINOCCHIO SINISTRO. GINOCCHIO DESTRO.)
    @sfx bolt ; wait 500 ; sfx passo ; shake .2 ; wait 700 ; sfx passo ; shake .2
    latta s| (HO UN DAVANTI E UN DIETRO.)`);
}
export const OBIETTIVI = { giorno: 'Prima che torni Teo, fai qualcosa per lui. Poi rimettiti seduto com\'eri' };
export const COSE37 = {
  piatto: () => fattoLt('geno') ? `| Il piatto di stasera. Minestra, e un biscotto avvolto a parte.\nlatta n| (LUI PASSA DI QUI TUTTE LE SERE. CI PASSA A DIGIUNO.)` : `| Un piatto, con sopra un altro piatto rovesciato. È ancora tiepido.\nlatta n| (CERCO IL CANE. CUCCIA: UNA. DENTRO: GERANI.)\n| Nella cuccia qualcuno ha piantato dei gerani. Sono alti. Ci vogliono anni, per dei gerani così.`,
  registro: () => `| Il registro della pressa. Una riga per ogni fila. «Primavera, fila quattro: lamiere, un armadio, due reti.»\nlatta n| (L'ARMADIO SONO IO.)\n| Accanto, a matita, qualcuno ha scritto: «no». Poi ha cancellato. Poi l'ha riscritto più piccolo.`,
  pressa: () => `| La pressa. Ha una bocca grande come una stanza, e due leve. Quella di destra pende.\nlatta n| (${ho('leva') ? 'SI FERMA DA SINISTRA. LO SO. LO TENGO NEL TERZO CASSETTO.' : 'UNA DELLE DUE LA FERMA. LO SAPEVO. HO TENUTO ALTRO.'})`,
  pozza: () => `| La pozzanghera. L'uomo coi capelli rossi non c'è. C'è un automa con un occhio da bicicletta, un braccio storto e le gambe di un letto.\nlatta n| (SOMIGLIO A QUALCUNO CHE È STATO FATTO CON ATTENZIONE.)`,
};
// Tre cose da fare per Teo: se ne riescono due, prima che faccia sera
export const FAVORI = {
  cacciavite: ['Mettere il cacciavite dove lo cercherà', `| Il cacciavite è sotto una ruota, dove è rotolato ieri. Teo lo ha cercato per venti minuti.\nlatta n| (LO METTO DOVE GUARDA PER PRIMO. NON GUARDA MAI PER PRIMO NELLA MANO.)\n| Lo appoggia sul muretto, col manico verso chi arriva.`],
  telo: ['Tirare il telo sopra il posto di lavoro', `| Un telo da carro, un palo e due corde. Il nodo gli viene da solo, con le dita che non hanno mai fatto un nodo.\nlatta n| (QUESTO NODO NON È MIO. LO USO LO STESSO.)`],
  scatola: ['Mettere in ordine la scatola delle viti', `| Trecentoundici viti, tutte insieme. Latta le divide per misura. Gli otto veri di qua. Quelli che si fingono otto, di là.\nlatta f| (HO FATTO UNA COSA UTILE. NESSUNO ME L'AVEVA CHIESTA. È MEGLIO.)`],
};
export async function geno(C) {
  if (fattoLt('geno')) return D(C, `genoLt n| Torna a sederti, che fra poco arriva. E piega la testa a destra. Stai sempre con la testa a destra.`);
  (S.flags.fattiLt ||= {}).geno = 1;
  await D(C, `| Una vecchia con un innaffiatoio. Guarda l'automa in piedi. L'automa guarda lei.
    @wait 1100
    genoLt n| Era ora.
    latta s| (NON GRIDA.)
    genoLt n| Quarant'anni di discarica, bello mio. Ho visto un pianoforte suonare da solo. Era un gatto, però per un quarto d'ora ci ho creduto.
    | Innaffia i gerani. Nella cuccia, sopra l'arco, c'è ancora scritto un nome.
    genoLt n| Briciola. È morta sei anni fa.
    @wait 900
    latta n| (ALLORA IL PIATTO.)
    genoLt t| Lo metto lì tutte le sere, bello caldo. E lui tutte le sere ci passa davanti, dice «beata te, Briciola» e tira dritto. L'altro giorno ha *salutato i gerani*.
    genoLt n| Se glielo porto io si vergogna e non torna più. Lo so, ne ho cresciuti quattro così. Bisogna che qualcuno glielo chieda. Ma qualcuno a cui lui possa dire di no.
    @wait 700
    | Guarda l'automa. Lo guarda proprio.
    genoLt n| Tu parli?`);
  await dire(C, 'Tu parli?', [['SÌ.', `genoLt n| No, eh. Peccato. Sbrigati, se puoi.`], ['NON ANCORA.', `genoLt f| Dev'essere un «non ancora». Conosco la faccia.`]]);
}
// ---------------------------------------------------------------- Sera 21, quando Teo torna: spiega tutto, e non ne azzecca una
export async function ritorno(C) {
  const F = S.flags.fattiLt || {}; await palco(C, 'sera'); C.music('ninna'); await C.fade(0, 900);
  await D(C, `| Teo arriva di corsa. L'automa è seduto, con la testa piegata a destra. Ha solo un po' di fango nuovo sotto i piedi.
    ${F.cacciavite ? 'teo s| Il cacciavite! Era sul muretto. Ci ho guardato tre volte, sul muretto!\n    teo n| ...Il vento.' : 'teo n| Il cacciavite non si trova più. Pazienza. Uso un cucchiaio.'}
    ${F.telo ? 'teo s| E questo telo? Annodato. Con un nodo da marinaio.\n    teo n| Vento forte.' : ''}
    ${F.scatola ? 'teo s| Le viti si sono messe in ordine.\n    @wait 700\n    teo n| Sarà stata... la pendenza.' : ''}
    teo n| Oggi provo la corrente. Tre, due, uno.
    @sfx bolt ; shake .3 ; wait 1200
    | Niente. Una lucina, e poi niente.`);
  await dire(C, 'La corrente arriva dappertutto. Alla voce no.', [['SONO GIÀ ACCESO.', `teo t| Magari sei rotto e basta.`], ['IL PIATTO È PER TE.', `teo t| Magari sei rotto e basta. Beata Briciola, che ha lo stufato.`]]);
  await D(C, `| Resta lì a guardarlo. Poi si toglie la giacca, che è troppo grande, e gliela mette sulle spalle.
    teo n| C'è corrente, qui. Nel senso dell'aria.
    latta n| (TEMPERATURA: UNA GIACCA.)`.replace(/\n\s*\n/g, '\n'));
}
// ---------------------------------------------------------------- Sera 27: chi compra
export async function sera27(C) {
  await palco(C, 'compra'); C.music('cella'); await C.fade(0, 900);
  await D(C, `| C'è un carro con le ruote gommate, di quelli che non fanno rumore apposta. E un uomo col cappotto pulito in una discarica.
    legaLt n| Procopio Lega. Compro pietre. Usate, stanche, rotte, non guardo in faccia a nessuno. Pago a peso.
    teo n| Non ho pietre.
    legaLt f| Tu no. Lui sì. Nel petto. La vedo da qui.
    | Teo si mette in mezzo. Arriva all'uomo più o meno al terzo bottone.
    teo n| È una bobina.
    legaLt n| È una pietra, ed è roba buona. Ti faccio un prezzo da adulto. Duecento.
    @wait 800
    | Duecento corone. Con duecento corone si comprano due inverni.
    legaLt n| Cos'è, ti ci sei affezionato? È un armadio, ragazzo.
    @wait 900
    teo a| No.
    legaLt n| No che non sei affezionato, o no che...
    teo a| No e basta! È una macchina, va bene? È una macchina, e non è in vendita, e lei ha i piedi sui miei disegni!
    | Gli tremano le gambe. Lega sposta un piede, con molta educazione. Poi l'altro.
    legaLt n| Come vuoi. Io compro di giorno. Di notte, a volte, trovo.`);
  await dire(C, 'Vorresti alzarti. Se ti alzi, sanno che cosa sei.', [['SCAPPA.', `teo n| Non me ne vado.\n| Lo dice al buio, non a lui.`], ['VENDIMI. SONO DUE INVERNI.', `teo d| Non se ne parla nemmeno.\n@wait 500\nteo n| ...Chissà con chi ce l'ho.`]]);
  await D(C, `| Quella notte Teo non dorme. L'automa sì, o qualcosa di simile. Sogna un uomo di cinquantadue anni che posa gli attrezzi. L'uomo ha un pensiero solo, l'ultimo. Comincia con «chissà se quel bambino».
    latta n| (NON FINISCE. PERCHÉ NON FINISCE?)`);
}
// ---------------------------------------------------------------- Sera 30
export async function sera30(C) {
  await palco(C, 'notte'); C.music('cella'); await C.fade(0, 900);
  await D(C, `| Trentesima sera. Il cancello si apre senza cigolare: qualcuno l'ha oliato oggi pomeriggio, e non era Genoveffa.
    legaLt n| Il ragazzo dorme?
    | Teo dorme, con la testa sulla scatola delle viti.
    legaLt n| Tiratelo su. La pietra la togliamo con la pressa, si fa prima.
    @sfx quake ; shake .6 ; wait 600
    teo s| ...Cosa? No. *No!* Giù le mani!
    | La pressa si sveglia. Teo si è attaccato al braccio storto con tutte e due le mani, e il nastro porta via anche lui.
    latta a| (NO.)
    @wait 600
    | Una volta sola. Se si alza adesso, la bobina non regge. Lo sa. Ha fatto bene i conti.
    latta d| (CORREZIONE: MOLTO BENE.)`);
  await C.battle(ho('leva') ? 'pressaLt' : 'pressa2Lt');
  await palco(C, 'dopo'); C.music('triste'); await C.fade(0, 900);
  await D(C, `${ho('leva') ? '| La leva di sinistra è abbassata. Qualcuno sapeva quale delle due.' : '| Tutte e due le leve sono strappate. Qualcuno, nel dubbio, le ha tirate tutte e due.'}
    | La pressa è ferma. Genoveffa è sulla porta col mestolo in mano. Il signor Lega, davanti a quel mestolo, ricorda di avere un impegno.
    genoLt a| E le lasci qui, le ruote! Sono in divieto di scarico!
    | In mezzo al nastro c'è un automa in piedi, col braccio storto alzato sopra la testa di un ragazzo. Non si muove. La luce nel petto è spenta.
    teo t| Si è... si è alzato?
    @wait 700
    genoLt n| Tu che cosa hai visto?
    teo t| Dormivo. C'era fumo. Forse l'ha spostato il nastro. L'ha spostato il nastro, vero?
    @wait 600
    genoLt n| Aggiustalo, e poi glielo chiedi.
    @wait 900
    | Teo lavora tutta la notte. Cambia la bobina con quella del campanello di casa sua. A casa, domattina, nessuno sentirà bussare.
    teo t| Trenta sere. Trenta sere che parlo da solo, come un cretino. Lo sapevo che eri una macchina. L'ho detto a tutti. A te, l'ho detto.
    teo t| Le macchine non sono felici, non hanno freddo e non ascoltano. Va bene così. Solo che adesso accenditi. Per favore.
    @wait 1000 ; sfx bolt ; wait 900`);
  return parola(C);
}
// L'ultima scelta: qualunque cosa si prenda dai cassetti, la frase è una sola. Cambia da dove arriva
export const verso = () => { const n = g => (S.flags.casLt || []).filter(k => RICORDI[k].g === g).length; return n('teo') >= 3 ? 0 : n('altro') >= 2 ? 1 : 2; };
async function parola(C) {
  const L = S.flags.casLt || [], i = await C.choose('Stavolta la voce c\'è. In quale cassetto cerchi la prima cosa da dire?', L.map(k => RICORDI[k].n)), k = L[i]; S.flags.primoLt = k;
  await D(C, `| ${{ nome: 'Il primo cassetto si apre. Dentro c\'è un nome, e qualcuno che lo dice a uno che non risponde.', buio: 'Dentro fa freddo. C\'è un bambino, sotto terra. Qualcuno, da qualche parte, vorrebbe chiedergli una cosa.', bugia: 'Dentro ci sono due bugie che si reggono a vicenda, e in mezzo un ragazzo senza cena.', rosso: 'Dentro c\'è uno specchio. L\'uomo coi capelli rossi smette di cercare il cacciavite. Lo guarda. Fa segno di sì.', risata: 'Dentro ci sono quattro secondi di risata. Ci si può scaldare le mani.', leva: 'Dentro c\'è una leva. Serviva, ed è servita. Dietro la leva c\'è un ragazzo che la spiega.', storto: 'Dentro c\'è un braccio venuto male, e uno a cui piace di più.', vite: 'Dentro qualcuno fischia. La canzone finisce, stavolta. Finisce con qualcuno che chiama a tavola.', piatto: 'Dentro c\'è un piatto coperto. È ancora caldo.', passi: 'Dentro ci sono quarantadue passi, fatti ogni sera da una che zoppica, per portare un piatto.', no: 'Dentro c\'è un no, detto con le gambe che tremano. Merita una risposta.', ultimo: 'Dentro c\'è una domanda lasciata a metà. «Chissà se quel bambino.»' }[k]}
    @wait 900
    | Di tutte le domande che gli hanno fatto, a quel ragazzo, ne manca una.
    @wait 1100`);
  C.music('ninna'); await D(C, `latta n| HAI GIÀ CENATO?
    @wait 1600 ; emote teo !
    | Il cacciavite cade. Stavolta fa rumore, perché ce l'aveva in mano davvero.
    teo s| ...
    @wait 1100
    teo t| No.
    @wait 700
    latta n| IL PIATTO È SUL MURETTO. NON C'È NESSUN CANE.
    @wait 1200
    | Teo si volta. Guarda il piatto. Guarda la cuccia, coi gerani. Guarda la finestra di Genoveffa, dove una tenda si chiude in fretta.
    teo t| Non c'è... Da *quando* non c'è un cane?
    latta n| SEI ANNI.
    @wait 900
    | Si siede per terra e mangia. Mangia lo stufato freddo delle cinque del mattino, piangendo un po', che lo sala. Ne lascia metà.
    teo n| Ne vuoi?
    latta n| NON HO UNO STOMACO.
    teo n| Giusto. Scusa.
    @wait 700
    latta n| CHIEDIMELO ANCORA.`);
  return [fine0, fine1, fine2][verso()](C);
}
async function chiusa(C, n) { chiudi('latta', n); S.obj = ''; S.flags.finita = 1; await C.fade(1, 1200); await C.narr(`«${storia('latta').fini[n]}»`); C.save(); C.theEnd(); }
// ---------------------------------------------------------------- I tre finali: la frase è la stessa, cambia che cosa resta nei cassetti
async function fine0(C) {
  await palco(C, 'mattina'); C.music('festa'); await C.fade(0, 1200);
  await D(C, `| La mattina dopo c'è una coperta sulle spalle dell'automa. Prima era sulle spalle di Teo, che dorme lì accanto. Prima ancora era sull'automa. Si sono coperti a vicenda per tutta la notte.
    teo n| Hai spostato tu la coperta?
    latta n| C'ERA CORRENTE.
    @wait 800
    teo n| ...Sì. Capita.
    teo n| Ti serve un nome. Tutte le macchine hanno un nome. Le macchine *serie*, dico.
    genoLt n| Io lo chiamo «quello di latta».
    teo f| Latta.
    latta f| LATTA. REGISTRATO.
    ${ho('risata') ? '| Teo ride, col grugnito in mezzo.\n    latta n| UNO.\n    teo s| Uno che?\n    latta n| NIENTE. HO COMINCIATO A CONTARE.' : 'teo n| Perché mi guardi così?\n    latta n| ASPETTO CHE TU RIDA. VORREI TENERE IL CONTO.'}
    genoLt n| Ragazzi. Il caffelatte. Porto *due* tazze, e non voglio sentire storie sugli stomaci.`); return chiusa(C, 0);
}
async function fine1(C) {
  await palco(C, 'mattina'); C.music('ninna'); await C.fade(0, 1200);
  await D(C, `| La mattina dopo Teo cerca il cacciavite sotto la scatola, dietro la scatola e dentro la scatola.
    latta n| È NELLA TUA MANO.
    teo n| ...Lo sapevo.
    @wait 700
    latta n| CONOSCEVO UNO CHE FACEVA UGUALE.
    teo s| Tu non conosci nessuno. Eri un armadio.
    latta n| CORRETTO.
    @wait 900
    | Nella pozzanghera, per un momento, ci sono in due. L'uomo coi capelli rossi guarda il ragazzo che mangia. Ha l'aria di chi ha finito una frase dopo tanto tempo. Poi c'è solo il cielo.
    latta n| TEO. SE UN GIORNO TI DICO UNA COSA CHE NON POSSO SAPERE, NON AVERE PAURA.
    teo n| Sarà la bobina.
    latta n| SARÀ LA BOBINA.
    genoLt n| E questo come si chiama?
    teo f| Latta.
    | L'automa fischia tre note. Non sa dove le ha imparate. Teo, senza accorgersene, ci avvita sopra un bullone.`); return chiusa(C, 1);
}
async function fine2(C) {
  await palco(C, 'mattina'); C.music('ninna'); await C.fade(0, 1200);
  await D(C, `| La mattina dopo l'automa non risponde. Tiene gli occhi accesi e non risponde, per nove minuti.
    teo s| Ehi. Ehi! Che fai? Sei rotto?
    latta n| COPIAVO.
    teo n| Che cosa?
    latta n| I CASSETTI SONO QUATTRO. UNA COSA SOLA NON DEVE ANDARE PERSA. L'HO MESSA IN TUTTI E QUATTRO.
    @wait 700
    teo n| Ma così hai buttato il resto.
    latta n| SÌ.
    teo t| Anche le cose utili?
    latta n| HO CONTROLLATO. ERA QUESTA, LA COSA UTILE.
    @wait 1000
    teo n| E cos'è?
    latta n| STAMATTINA, ORE CINQUE. HAI DETTO: «NE VUOI?»
    @wait 1000
    | Teo si gira a cercare qualcosa in fondo alla scatola. Ci mette molto.
    teo n| Ti serve un nome.
    genoLt n| Quello di latta?
    teo f| Latta. Ma senza «quello».
    latta f| LATTA. NE FACCIO UNA COPIA.`); return chiusa(C, 2);
}
export const serata = async (C, n) => { S.flags.seraLt = n; await [sera1, sera4, sera9, sera15, sera21, sera27, sera30][n](C); if (n !== 4 && n < 6) await tieni(C); };
export const dopoGiorno = async C => { await ritorno(C); await tieni(C); };
