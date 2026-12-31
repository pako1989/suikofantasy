// A primavera: dialoghi, colloqui e finali. ATTENZIONE: contiene la trama di questa storia, e il capitolo 4 della principale (i fatti di story4.js valgono: Leandro, le undici monete, il cavallo, Colle Ferro).
// Tre tappe (S.flags.tappaDb, 0-2). A ogni tappa tre cose da guardare (COSE48) e una persona a cui far dire una cosa senza dirla (COLLOQUI48, schermo in fardire.js); com'è andata in S.flags.dettoDb (0-2).
import { S } from '../state.js';
import { D } from './story.js';
import { chiudi, storia } from './storie.js';
import { debito as bis } from './bis.js';
import { fardire } from '../fardire.js';

export const PALCHI48 = {};
const palco = (C, id) => PALCHI48[id](C);
export const NOMI48 = { oresteDb: 'Oreste', cavallaDb: 'Primavera', pastoraDb: 'La pastora', bereDb: 'Berengario', egidiaDb: 'Egidia', ladroDb: 'Mercante di cavalli' };
export const tappaDb = () => S.flags?.tappaDb || 0, vistoDb = k => !!S.flags?.vistiDb?.[k], detto = i => S.flags?.dettoDb?.[i];

// ---------------------------------------------------------------- Le cose da guardare: [verbo, che cosa si legge, che cosa si nota (serve nel colloquio)]
export const COSE48 = [
  {
    bisaccia: ['Conta', `| Oreste conta le monete sul palmo del guanto. Undici. Le riconta, perché a settantadue anni uno si fida meno del dieci che dell'undici.
      | Sono vecchie. Una ha un morso.
      oresteDb t| Le mordeva. Per vedere se erano buone. Le mordeva *tutte*, anche le mie.`, 'Le monete sono avvolte in un pezzo di stoffa a righe. Un grembiule.'],
    zoccoli: ['Guarda', `| Gli zoccoli della cavalla sono fasciati con strisce di lenzuolo, contro i sassi. Nodi piccoli, fatti bene. Fango secco fino al ginocchio.
      oresteDb n| Chi ti ha portata qui ti vuole bene, signora. E ha fatto una strada pessima.`, 'La cavalla ha fatto una strada di fango. Chi parla della *cavalla* prima o poi parla della *strada*.'],
    bancarella: ['Guarda', `| Il banco dei formaggi. Un quaderno appeso a uno spago: le vendite della settimana. Accanto a ogni riga c'è disegnato il tempo che faceva.
      | Martedì, una nuvola. Una forma sola.`, 'La pastora si ricorda i clienti col tempo che faceva. Prima la *pioggia*, poi il *formaggio*.'],
  },
  {
    frecce: ['Guarda', `| Punte di freccia, su uno scaffale. Migliaia, pulite, in file da cento. Ogni fila ha un cartellino con un numero.
      | L'ultimo posto dell'ultima fila è vuoto. Il cartellino dice: «24».
      oresteDb n| Uno che tiene il posto. Ne conosco un altro.`, 'Berengario conta le *frecce*. Ma a farlo parlare è il *conto* che non torna. Poi di nuovo le frecce.'],
    branda: ['Guarda', `| Una branda. La coperta è piegata dalla parte dei piedi, come la piega chi si alza spesso. Sul davanzale undici tazze di camomilla.`, 'Berengario non dorme. Il *gufo* lo tiene sveglio, e di *notte* si sogna.'],
    collina: ['Guarda', `| Colle Ferro. Non è alto. Oreste se lo ricordava enorme, con il cielo rosso dietro. È una collina con l'erba.
      | Si mette dove stava quel giorno. Il piede trova il posto da solo.
      oresteDb t| Ero qui. E lui era là, a sistemarsi i capelli.`, 'Dalla capanna si vede bene il punto dove Oreste è caduto. Di lì, *quel giorno*, qualcuno tirava.'],
  },
  {
    tavola: ['Guarda', `| Due piatti, due bicchieri, due sedie. Una sedia ha la paglia consumata. L'altra è nuova da quarant'anni.
      | Davanti alla sedia nuova, il piatto è caldo.`, 'La *tavola* è per due. Il *tè* è per due. Forse una *tazza* spiega i *due piatti*.'],
    scala: ['Guarda', `| La scala che porta di sopra. In cima c'è una porta, e sotto la porta esce odore di mele.
      | Lo stipite ha delle tacche. Salgono fino all'altezza dell'elmo di Oreste. La prima è al ginocchio.
      oresteDb n| ...Le mele crescono molto, da queste parti.`, 'Di sopra c\'è una *stanza*. Egidia ci arriva solo parlando di *dormire*, e la prima volta dice una bugia.'],
    gancio: ['Guarda', `| Accanto alla porta ci sono due ganci. A uno c'è uno scialle. All'altro un paio di guanti da uomo, vecchi.
      | Sono di pelle buona. Hanno una O cucita dentro.
      oresteDb s| Questi sono *miei*!`, 'Oreste qui c\'è già stato, quarant\'anni fa. Egidia si ricorda di quella *visita*, e di *quella cosa* che disse.'],
  },
];
const note = i => Object.keys(COSE48[i]).filter(vistoDb).map(k => COSE48[i][k][2].replace(/\*/g, ''));

// ---------------------------------------------------------------- I colloqui
export const COLLOQUI48 = [
  () => ({ titolo: 'La pastora', chi: 'pastoraDb', meta: 'chi ha legato la cavalla', pazienza: 9, dice: '«Io non ho visto niente. E chi mi ha chiesto di non dirlo mi ha chiesto anche di non dire che me l\'ha chiesto.»', basta: 'Guarda il cielo, il banco, le scarpe. Poi comincia a impacchettare.', sa: note(0), da: ['cavalla', 'pioggia', 'formaggio'], quasi: ['zoccoli'], v: {
    cavalla: { n: 'La cavalla', r: [{ t: 'Quale cavalla? Ah. *Quella*. Bella. Ci sarà nata, sotto quel pero.' }] },
    pioggia: { n: 'La pioggia', r: [{ t: 'Martedì è venuta giù a secchi. La *strada* di Valdombra era una minestra.', apre: ['strada'] }] },
    formaggio: { n: 'Il formaggio', r: [{ dopo: 'pioggia', t: 'Con la pioggia non vendo. Martedì una forma sola, a una che *batteva i denti*.', apre: ['denti'] }, { t: 'È quello buono. Lei lo sa: sono quarant\'anni che lo mangia in piedi.' }] },
    strada: { n: 'La strada', r: [{ dopo: 'cavalla', t: 'Con quel fango? Per forza le hanno fasciato gli *zoccoli*. Con un lenzuolo buono, poi.', apre: ['zoccoli'] }, { t: 'Va a Valdombra, passando da Colle Ferro. Chi ha fretta ci mette due giorni. Chi ha paura, quarant\'anni.' }] },
    zoccoli: { n: 'Gli zoccoli', r: [{ t: 'Ricamato. C\'era una E, in un angolo. Uno non taglia un lenzuolo così per una bestia. Lo taglia per... be\'. Io non so per chi.' }] },
    denti: { n: 'Quella che batteva i denti', r: [{ dopo: 'zoccoli', t: 'Eh, tremava, povera donna, e intanto tagliava il lenzuolo, e io le ho detto: signora *Egidia*, si sieda almeno... Oh.', fine: 1 }, { t: 'Ho detto «una»? Ho detto «uno». Alto. Coi baffi. Lo cerchi lontano da qui.' }] },
  } }),
  () => ({ titolo: 'Berengario', chi: 'bereDb', meta: 'che cosa ha visto quel giorno', pazienza: 11, dice: '«Ho sbagliato tutti i tiri, quel giorno. Me l\'hanno confermato in tanti. Può scriverlo, se scrive.»', basta: 'Si alza e chiude la finestra. Fuori il gufo continua lo stesso.', sa: note(1), da: ['frecce', 'gufo', 'colle'], quasi: ['davanti'], v: {
    frecce: { n: 'Le frecce', r: [{ dopo: 'conto', t: 'Ne avevo ventiquattro. Ne ho ritrovate ventitré. Ogni anno scavo un po\' più in là. La *ventiquattresima* non c\'è.', apre: ['ultima'] }, { t: 'Le raccolgo e le pulisco. Quattromila e dodici. Tengo il *conto*, così qualcuno lo tiene.', apre: ['conto'] }] },
    conto: { n: 'Il conto', r: [{ t: 'Non torna. Un arciere lo sente, quando il conto non torna. È come avere un sasso nello stivale, ma nella testa.' }] },
    gufo: { n: 'Il gufo', r: [{ t: 'Chiede «chi». Tutta la *notte*. E io che ne so, chi. Vada a chiederlo a un altro.', apre: ['notte'] }] },
    notte: { n: 'La notte', r: [{ t: 'Dormo poco. Quando dormo faccio sempre lo stesso *sogno*, e allora preferisco il gufo.', apre: ['sogno'] }] },
    colle: { n: 'Il colle', r: [{ t: 'Bella vista. Io stavo qui, con gli altri della Lega. *Quel giorno* c\'era il sole negli occhi.', apre: ['giorno'] }] },
    giorno: { n: 'Quel giorno', r: [{ t: 'Un cavaliere, laggiù. Baffi neri, fermo come un palo. Un bersaglio facile. Sbagliato. Peccato. Cioè, *per fortuna*.' }] },
    sogno: { n: 'Il sogno', r: [{ t: 'Tiro a uno. E ce n\'è un altro che gli passa *davanti*. Poi mi sveglio. Tutte le volte lì.', apre: ['davanti'] }] },
    ultima: { n: 'La ventiquattresima', r: [{ t: 'L\'ho tirata. Le dita se lo ricordano. Ma se l\'ho tirata, e non è per terra... No. No, me l\'hanno detto tutti.' }] },
    davanti: { n: 'Quello che passa davanti', r: [{ dopo: 'ultima', t: 'Si è messo in mezzo. Stava ridendo, si sistemava i capelli. Non ho sbagliato. *L\'ho colpito.* L\'ho colpito io, e poi mi hanno detto che non c\'era nessuno.', fine: 1 }, { t: 'È un sogno. Davanti non c\'era nessuno. Ho chiesto per un mese, a tutti. Mi hanno mandato dal medico.' }] },
  } }),
  () => ({ titolo: 'Egidia', chi: 'egidiaDb', meta: 'per chi è il secondo piatto', pazienza: 13, dice: '«Si sieda. No, non lì. Quella... quella balla.»', basta: 'Si alza a sciacquare una tazza pulita. La sciacqua a lungo.', sa: note(2), da: ['te', 'tavola'], quasi: ['cosa', 'stanza'], v: {
    te: { n: 'Il tè', r: [{ dopo: 'tavola', t: 'Anche del tè ne faccio sempre una *tazza* di troppo. È un difetto della teiera.', apre: ['tazza'] }, { t: 'È melissa. Fa *dormire*. Così dicono quelli che dormono.', apre: ['dormire'] }] },
    tavola: { n: 'La tavola', r: [{ t: 'È sempre stata così. *Due piatti*. Le mani vanno da sole, uno mica ci pensa.', apre: ['piatti'] }] },
    tazza: { n: 'La tazza di troppo', r: [{ t: 'La butto. Ogni sera. Le ortiche sotto la finestra sono le più calme della valle.' }] },
    dormire: { n: 'Dormire', r: [{ t: 'Io dormo giù, vicino alla stufa. Di sopra c\'è una *stanza*, ma fa freddo.', apre: ['stanza'] }] },
    piatti: { n: 'I due piatti', r: [{ dopo: 'tazza', t: 'Se me lo chiedevano, dicevo: aspetto una *visita*. Quarant\'anni è una visita molto in ritardo, vero?', apre: ['visita'] }, { t: 'Uno è mio.' }] },
    visita: { n: 'La visita', r: [{ t: 'Una volta è venuto qualcuno. Un cavaliere coi baffi neri, tutto fasciato. Gli ho dato il tè. E gli ho detto *una cosa*.', apre: ['cosa'] }] },
    cosa: { n: 'Quella cosa', r: [{ t: 'Gli ho detto che non avevo mai avuto... Era vero. In quel momento, era *vero*. Lui mi ha ringraziata per il tè.' }] },
    stanza: { n: 'La stanza di sopra', r: [{ dopo: 'cosa', t: 'Non sono mele. C\'è un letto. È corto: gli uscivano i *piedi*.', apre: ['piedi'] }, { t: 'Ci tengo le mele.' }] },
    piedi: { n: 'I piedi', r: [{ t: 'Il sinistro lo teneva storto. Glielo dicevo sempre, dalla finestra, davanti a tutti: il piede, Leandro! Il piede! E lui... *Mio figlio* rideva.', fine: 1 }] },
  } }),
];
async function parla(C, i) { const r = await fardire(COLLOQUI48[i]()); (S.flags.dettoDb ||= [])[i] = r.v; return r.v; }

// ---------------------------------------------------------------- 1. Il Bivio di Sant'Orso
export async function apertura(C) {
  await palco(C, 'pero'); C.music('speranza'); await C.fade(0, 1400);
  await D(C, `| Bivio di Sant'Orso, primo giorno di marzo. La guerra è finita, il mondo è rimasto in piedi, e ser Oreste di Valdombra è tornato a prendere il suo cuscino.
    oresteDb n| Buongiorno, Leandro. Alba regolare. Ginocchio: sereno. Sono di passaggio. Non sono più in servizio.
    | Il pero, che era secco da trent'anni, ha un fiore. Uno solo, un po' storto.
    | Al pero è legata una cavalla.
    @wait 900
    oresteDb s| ...
    @cam 11.6 8.4 900
    | È grigia, tonda, di mezza età. Ha un cartellino al collo. C'è scritto: «Primavera».
    cavallaDb n| *Sbuffa.*
    oresteDb t| «Il cavallo te lo rendo a primavera.» Così diceva. «Ti ho legato il cavallo al pero.» E io gli ho dato del bugiardo.`);
  await D(C, `| Oreste si toglie l'elmo, lo guarda dentro, se lo rimette. Poi fa il giro della cavalla. È vera anche dall'altra parte.
    oresteDb d| I morti non legano i cavalli. E quello lì, da vivo, non sapeva fare i nodi. Qualcuno è stato *qui*. Qualcuno sapeva.
    pastoraDb n| Buongiorno, ser Oreste. Bella giornata. Che bella cavalla. Io non so niente.
    | Non glielo aveva ancora chiesto nessuno.`);
}
const bivio = async C => {
  await palco(C, 'banco'); C.music('villaggio'); await C.fade(0, 600);
  await D(C, `oresteDb n| Signora. Lei ha giurato di non dire una cosa.
    pastoraDb s| Chi gliel'ha detto?
    oresteDb n| Lei. Adesso. Non si preoccupi: io non chiedo. Un giuramento è un giuramento.
    | Si siede sull'erba, accanto al banco. Lei in quarant'anni lo ha sempre visto in piedi. Quasi le cade il coltello.
    oresteDb n| E poi c'è una regola. Se una cosa la dico io, è la parola di un vecchio. Deve dirla un altro. Allora è vera. Parliamo del tempo.`); const v = await parla(C, 0);
  await D(C, v === 2 ? `pastoraDb s| Non l'ho detto!
    oresteDb n| Non ho sentito niente. Ho settantadue anni.
    pastoraDb t| È una signora vecchia vecchia. È arrivata a piedi, da Valdombra, due giorni di fango. Ha legato la cavalla, ha guardato la tomba, e se n'è andata subito. Le ho chiesto perché non aspettava. Ha detto: «Perché mi vergogno».
    | Oreste si alza. Conosceva una Egidia. Le ha preso il tè, una volta. Quarant'anni fa.` : v ? `| La pastora si tappa la bocca con tutte e due le mani, e un pezzo di formaggio.
    oresteDb n| Una strada di fango. Un lenzuolo con una E. Va bene così, signora. Il giuramento è salvo.
    pastoraDb t| Se passa da Colle Ferro, ser Oreste... la saluti. Cioè, no. Non saluti nessuno.` : `| Il banco è chiuso. La pastora no, ma quasi.
    oresteDb n| Le ho rovinato un giuramento. Le chiedo scusa.
    pastoraDb t| Lei chiede sempre le cose come se bussasse con la spada.
    | La cavalla, intanto, si è girata da sola verso la strada. Se una sa la strada, conviene andarle dietro.`);
  await bis(C); await D(C, `@pose oresteDb -
    oresteDb d| Primavera! Al passo. Io vado a piedi: ci siamo appena conosciuti.
    @sfx passo ; wait 500
    | Fanno mezzo miglio. Poi, da dietro una siepe, escono tre signori molto gentili. Hanno corde, sacchi e un'opinione sui cavalli altrui.
    @arriva ladroDb 24.4 14.6 left
    ladroDb n| Nonno, che combinazione. Compriamo cavalli. Paghiamo con la salute.
    oresteDb d| In guardia...
    | Si ricorda di una signorina che chiedeva sempre scusa.
    oresteDb d| ...*prego*.`); C.music('battaglia'); await C.battle('ladriDb'); C.music('speranza'); await C.fade(0, 500);
  await D(C, `| La cavalla ne ha seduto uno in un cespuglio di rovi. Con precisione.
    oresteDb s| Dove l'ha imparato?
    cavallaDb n| *Mastica qualcosa.* È un cappello.
    oresteDb f| Lui avrebbe riso per un'ora.`);
};

// ---------------------------------------------------------------- 2. Colle Ferro
const colle = async C => {
  await palco(C, 'capanna'); C.music('memoria'); await C.fade(0, 600);
  await D(C, `bereDb n| Prego, entri. È il custode? No, il custode sono io. Berengario. Tengo le frecce.
    oresteDb n| Quali?
    bereDb n| Tutte. La gente dopo una battaglia raccoglie le spade. Le frecce le lascia. Poi ci cresce l'erba sopra, e i bambini si fanno male.
    | Sul gancio c'è una vecchia giubba della Lega. Oreste la guarda. Berengario guarda che lui la guarda.
    bereDb t| Stavo dall'altra parte. Se vuole uscire, capisco.
    oresteDb n| Ho il ginocchio stanco. Resto.
    @wait 500
    | Fuori, nel buio, qualcosa di grosso si posa sul tetto.
    | «*Chi?*»
    bereDb t| Lo sente anche lei? Meno male.
    oresteDb c| Lo sento da quarant'anni. È la prima cosa che mi dissero, quando mi svegliai.`); const v = await parla(C, 1);
  await D(C, v === 2 ? `| Nella capanna non si muove niente. Berengario si guarda le dita come se fossero di un altro.
    bereDb t| Quarant'anni che mi dicono: tranquillo, hai sbagliato. E io li ringraziavo.
    oresteDb t| A me dicevano: tranquillo, non è mai esistito.
    | Si guardano. Sono le uniche due persone al mondo ad aver visto la stessa cosa, dai due lati.
    bereDb t| Lei era il palo. Coi baffi neri.
    oresteDb n| Ero io. Quella freccia era mia.
    bereDb t| Mi dica come si chiamava.
    | Oreste apre la bocca. Poi scuote la testa, e gli indica il tetto.
    oresteDb d| Non a me. Lo dica a *lui*.` : v ? `bereDb t| Uno che passa davanti. È solo un sogno. Vero?
    | Oreste potrebbe dirglielo. Ce l'ha in bocca. Ma se lo dice lui è la parola di un vecchio.
    oresteDb t| I sogni, alla nostra età, sono quasi tutti ricordi con il cappello storto.
    | Berengario non risponde. Ma tira giù dal chiodo il vecchio arco, e lo segue fuori.` : `oresteDb t| Si chiamava Leandro. Aveva trent\'anni. Era davanti a me.
    | Lo dice piano, ma lo dice lui. Berengario lo guarda con una gentilezza terribile. Quella dolce. Oreste la conosce bene.
    bereDb n| Certo. Certo, signore. Vuole una camomilla?
    | Oreste esce da solo, col ginocchio che fa male. Dietro di lui, dopo un poco, la porta si riapre.`);
  await palco(C, 'nebbia'); C.music('cella'); await C.fade(0, 800);
  await D(C, `| Sulla collina è salita la nebbia. In cima, sopra un mucchio di elmi arrugginiti, c'è un gufo. È alto come un campanile di campagna, e ha gli occhi fatti di due scudi.
    | «*Chi?*»
    | È quello che resta di una domanda, quando per quarant'anni nessuno risponde.
    bereDb t| Io ci ho provato. Gli ho detto: nessuno. Si è ingrossato.
    oresteDb d| Bella forza. Primavera, dietro di me. Anzi, davanti. Anzi, fate come volete, tanto fa come vuole.
    oresteDb d| IN GUARDIA! PREGO!`); C.music('boss'); await C.battle('gufoDb'); C.music('memoria'); await C.fade(0, 700);
  await D(C, `| Il gufo è a terra. È diventato un gufo normale. Ha anche l'aria di vergognarsi un po'.
    | «*Chi?*»
    ${v === 2 ? `| Oreste non dice niente. Aspetta. Berengario si toglie il cappello.
    bereDb t| Uno che rideva. Si sistemava i capelli. L'ho ucciso io, il ventuno di ottobre, e nessuno me lo ha mai lasciato dire.
    @wait 700
    | Il gufo ci pensa. Poi sbadiglia, e vola via. È la prima notte, in quarant'anni, che su Colle Ferro si sente solo il vento.
    bereDb t| La ventiquattresima... Non era per terra perché non era per terra.
    | Toglie il cartellino dal posto vuoto. Lo dà a Oreste.` : `oresteDb d| Leandro di Valdombra. Cavaliere. Rideva ai funerali.
    @wait 500
    | Il gufo ci pensa. Vola via, ma si ferma sull'albero dopo. Una risposta sola non gli basta: ne aspetta un'altra. ${v ? '\n    bereDb t| ...Si sistemava i capelli?\n    | L\'ha detto così piano che forse l\'ha solo pensato. Ma il gufo ha girato la testa.' : '\n    | Berengario, sulla porta, non dice niente. Però quella notte lascia la finestra aperta.'}`}`);
  await D(C, `| La cavalla è già sulla strada di Valdombra. Aspetta. Batte uno zoccolo, uno solo, come chi ha l'arrosto nel forno.`);
};

// ---------------------------------------------------------------- 3. Valdombra
const casa = async C => {
  await palco(C, 'tavola'); C.music('ninna'); await C.fade(0, 700);
  await D(C, `egidiaDb n| Non ho visto nessuna cavalla.
    | La cavalla ha la testa nella finestra della cucina. Sta mangiando il basilico.
    egidiaDb n| ...Quella è di un'altra.
    oresteDb n| Non chiedo niente, signora. Passavo.
    | È minuscola. Avrà novant'anni. Quarant'anni fa gli aveva versato il tè senza che le tremasse la mano. Adesso trema.
    egidiaDb t| Lei ha i baffi bianchi.
    oresteDb n| Li ho lasciati al sole.
    egidiaDb n| Tè?
    oresteDb n| Volentieri. In piedi.
    | Si guarda le gambe. Poi la sedia.
    oresteDb n| Seduto.`); const v = await parla(C, 2);
  await palco(C, 'tavola2'); C.music(v === 2 ? 'memoria' : 'ninna'); await C.fade(0, 700);
  await D(C, v === 2 ? `| «Mio figlio.» Lo ha detto. È rimasto lì, sul tavolo, in mezzo ai piatti, e non se ne va.
    egidiaDb t| Mi è tornato tutto una notte sola. L'inverno scorso. C'era una luce sopra le colline, e io stavo asciugando un piatto. L'altro.
    egidiaDb t| E la prima cosa che ho pensato non è stata «Leandro». È stata: quel cavaliere. Era venuto a dirmelo. E io gli ho detto che era matto.
    oresteDb t| Lei mi ha detto che non aveva mai avuto figli. Poi mi ha dato da mangiare per due.
    egidiaDb s| ...
    oresteDb f| Signora, è per quello che non ho mai smesso. Tutti gli altri dicevano no con la bocca e no con le mani. Lei no. Lei aveva *apparecchiato*.` : v ? `| Egidia rimette a posto la tazza. Sbaglia mensola. La rimette sull'altra.
    egidiaDb t| C'è una parola che non mi viene. Ce l'ho davanti tutti i giorni, a mezzogiorno e alla sera. Le mani la sanno.
    oresteDb t| Le mani sono brave. Le mie sapevano un piede sinistro.
    egidiaDb t| Lei era venuto a dirmelo. Allora.
    oresteDb n| E lei aveva apparecchiato per due. Mi è bastato per quarant'anni, signora.` : `oresteDb t| È per suo figlio, signora. Il secondo piatto. Si chiama Leandro.
    | Egidia chiude gli occhi. Lo sapeva già. Lo sa dall'inverno. Ma voleva essere lei a dirlo, una volta, a qualcuno. Se lo stava tenendo per quello.
    egidiaDb t| Sì. Lo so.
    @wait 600
    oresteDb t| ...Sono un vecchio stupido.
    egidiaDb t| È un vecchio che ha aspettato molto. È diverso. Non tanto.`);
  await D(C, `egidiaDb n| Le undici monete erano nella sua giacca. C'era anche un foglio. «Devo a Oreste: undici monete, un cavallo, i guanti, e la fine della barzelletta.»
    oresteDb s| La *fine*?
    egidiaDb n| Per i guanti, sono lì. Il cavallo l'ho comprato io. Ho venduto il campo. Tanto ci crescevano solo le ortiche. Calmissime.
    oresteDb t| E la barzelletta?
    | Egidia arrossisce fino alla cuffia.
    egidiaDb n| È del *vescovo*. Gliel'ho insegnata io.`);
  return finale(C);
};

// ---------------------------------------------------------------- I finali
export const versoDb = () => { const d = S.flags.dettoDb || []; return d.every(v => v === 2) ? 1 : d[2] === 0 ? 3 : 2; };
const FINI = () => ({ // si legge al momento: il secondo finale dipende da com'è andata
  1: [['tomba', `| Il primo giorno di primavera, quella vera, al Bivio di Sant'Orso arrivano una cavalla, un carretto e tre persone.
    | Egidia scende da sola. Non vuole aiuto. Va fino alla lapide, e ci passa sopra una mano, come si fa con i capelli di uno che sta per uscire.
    egidiaDb t| È storta.
    oresteDb f| L'abbiamo fatta fare così.
    egidiaDb f| Si sarebbe arrabbiato tantissimo.
    | Berengario è rimasto indietro, col cappello in mano. Ha portato un fagotto. Dentro ci sono ventitré punte di freccia, pulite.
    bereDb t| Signora. Io sono quello che...
    egidiaDb t| Lo so. Me l'ha detto lui. Che lei è l'altro che lo ha visto.
    @wait 900
    | Egidia ci mette un po'. Poi si sposta di mezzo passo. Sull'erba c'è posto per quattro.
    egidiaDb t| Mi dica com'era. Quel giorno. Lei che lo guardava.
    bereDb t| ...Bello, signora. Rideva.`], ['tomba2', `| Più tardi, Egidia racconta la barzelletta del vescovo. Tutta. Fino alla fine.
    | La fine non la scriviamo qui. Ci sono di mezzo una capra, un campanile e la parola «ostensorio». La pastora deve sedersi. Berengario piange, e per una volta è per ridere.
    oresteDb s| Ma allora... quarant'anni... la sbagliava *apposta*!
    egidiaDb n| Così la gente restava ad aspettare il finale. E lui aveva qualcuno seduto accanto.
    @wait 800
    | Passa una donna con i piedi stanchi. Guarda l'ombra del pero, che da stamattina ha undici fiori.
    | «Scusate. È occupato?»
    | Oreste guarda il posto accanto a sé. Lo guarda bene. Poi si sposta un po'.
    oresteDb f| No, signora. Prego.`]],
  2: [['tavola3', `| Oreste resta a cena. Poi resta a dormire: di sopra, fra le mele, che non ci sono mai state. Dal letto gli escono i piedi.
    | A colazione Egidia gli mette davanti una tazza. Poi ne prende una terza. La guarda, e non la butta.
    egidiaDb t| È rimasta una cosa a metà.
    oresteDb n| Più di una. ${detto(1) !== 2 ? 'Su quella collina c\'è ancora un gufo che chiede.' : detto(2) !== 2 ? 'Qui, a questa tavola, c\'è ancora una parola.' : 'Al bivio c\'è una signora con un giuramento sullo stomaco.'} Io ho un cavallo, e nessun impegno.
    egidiaDb n| E allora torni. Il giovedì faccio lo stufato.
    oresteDb d| Giovedì. Agli ordini.`], ['strada', `| E così ogni settimana, sulla strada fra Valdombra e il Bivio, passa un vecchio cavaliere su una cavalla grigia. Si ferma a tutte le porte. Beve quello che gli danno. Parla del tempo.
    | Non chiede mai niente. Ma la gente, chissà perché, dopo un poco si mette a raccontare. Un fratello. Un'amica. Uno che fischiava. Le parole tornano fuori una alla volta, come i gatti.
    oresteDb n| Lei come ha detto che si chiamava, suo fratello?
    @wait 600
    | Oreste non lo scrive. Lo fa scrivere a loro.
    cavallaDb n| *Sbuffa.*
    oresteDb f| Hai ragione. Al passo. Non c'è fretta. Li prendiamo tutti.`]],
  3: [['notte', `| Quella notte Oreste non riesce a dormire. Ha aspettato per quarant'anni che lo dicesse un altro. E quando mancava così poco, l'ha detto lui.
    | Verso l'alba scende le scale, piano, con gli stivali in mano. Vuole andarsene senza svegliarla.
    egidiaDb n| Fugge?
    | È seduta a tavola, al buio. Ci sono due piatti. Uno è pieno.
    egidiaDb n| Glielo volevo dire bene. Mi ero preparata. Mi sono anche pettinata.
    oresteDb t| Signora...
    egidiaDb n| Quindi adesso esca. Bussi. Io le apro, e facciamo da capo.
    @wait 800
    oresteDb s| Da *capo*?`], ['soglia', `| Oreste esce. Si liscia i baffi. Bussa.
    @sfx knock ; wait 500 ; sfx door ; wait 400
    egidiaDb d| Buongiorno, cavaliere. Che piacere. Lei deve essere un amico di mio figlio.
    @wait 1000
    | Ci ha messo quarant'anni, ed è venuta benissimo.
    oresteDb t| Sì, signora. Sono un amico di Leandro.
    egidiaDb t| Allora si sieda. È pronto. Quello è il suo posto: lui è sempre in ritardo.
    | Si siede. La sedia non balla. Non aveva mai ballato.`]],
});
async function finale(C) {
  const f = versoDb(); await C.fade(1, 800); for (const [q, t] of FINI()[f]) { await palco(C, q); C.music(q === 'tomba2' || q === 'strada' || q === 'soglia' ? 'speranza' : 'ninna'); await C.fade(0, 1000); await D(C, t); await C.fade(1, 900); }
  chiudi('debito', f - 1); S.obj = ''; S.flags.finita = 1; await C.narr(`«${storia('debito').fini[f - 1]}»`); C.save(); C.theEnd();
}
export const giri = [bivio, colle, casa];
export const OBIETTIVI48 = ['Guarda la cavalla e il banco, poi parla con la pastora', 'Guarda la capanna e il colle, poi parla con Berengario', 'Guarda la cucina, poi siediti con Egidia'];
