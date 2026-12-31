// Cose spaiate, capitolo 1: Refurtiva. ATTENZIONE: viene dopo «Il mondo dopo» e ne contiene la fine.
// Un furto al contrario: Zaira deve rimettere sei cose dove stavano, di notte, senza che nessuno se ne accorga. V() è il finale «Venti fili».
import { S } from '../state.js';
import { D, F, set } from './story.js';
import { CHATS } from './chats.js';
import { visti, scrivi } from './finali.js';
import { chiudi, storia } from './storie.js';

export const PALCHI52 = {};
const palco = (C, id) => PALCHI52[id](C);
export const NOMI52 = { voceCs: 'Una voce' };
export const V = () => S.flags.mondo === 'venti';
const nodo = () => V() ? `latta n| È UN BEL NODO.` : `| Teo se lo rigira fra le dita. Poi se lo mette in tasca, e la mano resta lì.`;

// ================================================================ Le tre case
// cose: o che cosa si ha in tasca, giusto il posto, si quando la si posa lì. posti: n, t che cosa si vede (l'indizio), no perché non va bene (la prova lo pretende per ogni posto sbagliato)
export const SCRICCHIOLII = 4;
export const CASE52 = {
  ada: { chi: 'mercante', nome: 'Ada', dorme: `| Ada dorme sulla sedia, con la chiave della cassa al collo. All'orecchio destro ha un orecchino d'argento, a goccia. Dorme appoggiata dall'altra parte.\n| Russa in due tempi, come una sega.`,
    cose: {
      orecchino: { n: 'l\'orecchino', o: 'Un orecchino d\'argento, a goccia. Ce n\'è sempre un altro.', giusto: 'comodino', male: `mercante a| Il mio orecchino! Era in un posto dove non l'ho messo! Io so sempre dove metto le cose. *Qualcuno ha toccato la mia roba.*`, bene: `mercante n| L'orecchino? Sul comodino. Dove vuoi che fosse. Ieri non ci vedevo, avevo la luce negli occhi.` },
      piatto: { n: 'il piatto da bilancia', o: 'Un piatto da bilancia, d\'ottone. Sotto c\'è saldata una goccia di piombo: pesa più di quel che dice.', giusto: 'farina', male: `mercante s| E questo che ci fa qui?\n| Se lo infila sotto il grembiule, svelta. È diventata tutta rossa.\nmercante a| Non è mio. Non l'ho mai visto. *Nessuno guardi.*`, bene: `| Ada infila una mano nella farina, fino al gomito. Tocca qualcosa. Le si spiana la faccia.\nmercante f| Tutto a posto. Vedova Lisi! Due etti! ...Come sono venuti abbondanti.` },
    },
    posti: {
      bilancia: { l: 'la bilancia', t: `| La bilancia del banco. Due bracci, due piatti di ferro, tutti e due al loro posto. Qui non manca niente.\nzaira n| Ada ha detto che le hanno rubato un piatto. Di *questa*, no.`, no: { orecchino: 'Sul banco ci passa mezza Ponteluce. L\'avrebbe visto prima di cena.', piatto: 'Due piatti ci sono già. Tre sono troppi, anche per una bilancia onesta.' } },
      specchio: { l: 'lo specchio', t: `| Uno specchio, con un chiodino all'altezza dell'orecchio. Attorno al chiodo la vernice è nuova. Non ci ha mai appeso niente.`, no: { orecchino: 'La vernice è intatta: quel chiodo non lo usa.', piatto: 'Un piatto appeso allo specchio. Nemmeno il mercante più furbo.' } },
      comodino: { l: 'il comodino', t: `| Un bicchiere d'acqua, gli occhiali, un cuscinetto di velluto. Sul velluto è rimasto un segno, a forma di goccia. Uno solo.\nzaira n| Se ne toglie uno. Quello dalla parte che dorme.`, no: { piatto: 'Sul comodino, accanto all\'acqua. Se lo beve.' } },
      cassa: { l: 'la cassa', t: `| Il lucchetto ci mette quanto uno starnuto. Dentro c'è il solito quaderno. «Debito: niente.» «Debito: niente.»\nzaira f| Ancora. Non impari proprio, tu.`, no: { orecchino: 'La cassa la apre dieci volte al giorno. Ieri l\'ha aperta undici.', piatto: 'La cassa la apre dieci volte al giorno. Ieri l\'ha aperta undici.' } },
      farina: { l: 'la madia della farina', t: `| La madia. La farina è liscia, tranne in fondo, dove c'è un'impronta tonda, larga due mani. Odora di ottone.\n| Sul coperchio, dentro, a matita: «Lisi. Renna. Quelli del crollo.»\nzaira s| ...Un piatto truccato. Per dare *di più*.`, no: { orecchino: 'Finisce nel pane. E poi in un cliente.' } },
      sacchi: { l: 'i sacchi', t: `| Fagioli. Le cuciture sono di ieri, lo spago è ancora bianco. Chi li apre poi li deve ricucire.`, no: { orecchino: 'Cuciti ieri sera. E ieri sera l\'orecchino mancava già.', piatto: 'Cuciti ieri sera. E ieri sera il piatto mancava già.' } },
    } },
  ugo: { chi: 'contadino', nome: 'Ugo', dorme: `| Ugo dorme sulla sedia, abbracciato a una zucca. La zucca ha la copertina.\ncontadino c| ...è segreta...`,
    cose: {
      stivale: { n: 'lo stivale', o: 'Uno stivale sinistro, di gomma. È asciutto, ma sulla suola il fango è ancora molle.', giusto: 'stufa', male: `contadino s| Lo stivale! È tornato! Ma io lì non ce lo metto mai.\n| Ci pensa. Si illumina.\ncontadino f| Allora *cammina*. Lo sapevo. Li ho sempre trattati bene.`, bene: `contadino n| Erano tutti e due accanto alla stufa. Al caldo. Ieri ne ho visto uno. Si vede che l'altro era più timido.` },
      sale: { n: 'la saliera', o: 'Una saliera a forma di zucca. È piena fino all\'orlo.', giusto: 'semi', male: `| Nives è passata a misurargli la pressione. Ha visto la saliera prima di lui.\nnives a| UGO.\ncontadino t| ...Me l'hanno rimessa dove si vede.`, bene: `contadino n| La saliera? Quale saliera? Io non ne ho una da marzo.\n| Lo dice guardando Nives. Poi, piano, dà due colpetti alla cassettiera dei semi.` },
    },
    posti: {
      scarpiera: { l: 'la scarpiera', t: `| Una scarpiera nuovissima. Non ha mai visto una suola. Accanto alla finestra dell'orto, invece, c'è una strada di fango.\nzaira n| Entra dalla finestra. Un uomo di mestiere.`, no: { stivale: 'È pulito. Ugo gli stivali qui non li ha mai lasciati.', sale: 'Fra le scarpe. Nemmeno Ugo.' } },
      stufa: { l: 'la stufa', t: `| Lo stivale destro è qui, girato verso il caldo. Accanto, sul mattone, c'è un cerchio umido. È della misura di un altro stivale.`, no: { sale: 'Si scalda, si attacca, e domani esce un mattone.' } },
      tavola: { l: 'la tavola', t: `| Una pepiera a forma di zucca, sola. Sotto c'è un biglietto. «Ugo: NIENTE SALE. Nives.» È sottolineato tre volte. La terza ha bucato la carta.`, no: { stivale: 'Sulla tavola gli stivali portano male. E c\'è già la zucca che ci mangia.', sale: 'Sotto il biglietto di Nives. Tanto vale denunciarlo.' } },
      credenza: { l: 'la credenza', t: `| Piatti, tazze, un dito di polvere. Sulla polvere è passato un dito vero, da sinistra a destra. Ha lasciato una firma: «Controllato, lunedì. N.»`, no: { stivale: 'Fra le tazze. No.', sale: 'Nives qui guarda ogni lunedì. E oggi è domenica.' } },
      semi: { l: 'la cassettiera dei semi', t: `| Quaranta cassettini. «Zucca.» «Zucca.» «Zucca, ma lunga.» In uno, fra i semi, ci sono dei granelli bianchi. Zaira ne assaggia uno.\nzaira g| Contrabbando. In casa propria. Mi commuove.`, no: { stivale: 'Il cassettino più grande tiene sei semi e un\'opinione.' } },
      letto: { l: 'il letto', t: `| Il letto è rifatto. Al centro, sotto le coperte, c'è la forma di una zucca. Ugo dorme sulla sedia per lasciarle il posto.`, no: { stivale: 'Fango nel letto della zucca. Non me lo perdonerebbe.', sale: 'Sale nel letto della zucca. È quasi una minaccia.' } },
    } },
  mina: { chi: 'fabbro', nome: 'Mina', dorme: `| Mina dorme seduta, a braccia conserte, come una che aspetta di avere ragione. Non russa. Fa più paura così.`,
    cose: {
      guanto: { n: 'il guanto da forgia', o: 'Un guanto da forgia, il destro. Il palmo è bruciato in una riga sola, stretta, come se avesse sempre tenuto la stessa cosa.', giusto: 'secchio', male: `fabbro n| Il guanto. Lì.\n| Lo guarda. Guarda il secchio. Guarda Zaira, per un tempo lunghissimo.\nfabbro n| Chi l'ha messo lì non ha mai preso un secchio caldo.`, bene: `fabbro n| Il guanto è sul secchio. Dove deve stare. ...Avrò guardato male.\n| È una cosa che Mina non dice mai. Se n'è accorta anche lei.` },
      candeliere: { n: 'il candeliere', o: 'Un candeliere d\'ottone. Ne esiste un altro uguale. Sotto è inciso: «Per quando ceniamo».', giusto: 'cassapanca', male: `| Mina esce con il candeliere in mano. Non è arrabbiata. È peggio.\nfabbro t| Questo non lo tengo fuori. Chi me l'ha tirato fuori?\n| Nessuno risponde. Lo riporta dentro, coperto con il grembiule.`, bene: `donna n| E il candeliere?\nfabbro n| Quale candeliere?\n| Lo dice piano. Poi rientra, e da dentro si sente chiudere una cassapanca, con molta cura.` },
    },
    posti: {
      incudine: { l: 'l\'incudine', t: `| L'incudine è pulita. Mina la spazza ogni sera e ci passa sopra la mano. Nuda.`, no: { guanto: 'Sull\'incudine non lascia mai niente. Lo sanno anche i gatti.', candeliere: 'Sull\'incudine le cose ci vanno per essere cambiate. Questo no.' } },
      ganci: { l: 'i ganci', t: `| Due ganci, un guanto: il sinistro. L'altro gancio è arrugginito. Non ci si appende niente da anni.`, no: { guanto: 'Il gancio è arrugginito. Il destro qui non ci torna mai.', candeliere: 'Un candeliere appeso. Al massimo diventa un\'arma.' } },
      secchio: { l: 'il secchio', t: `| Il secchio dell'acqua per i ferri. Il manico è di metallo, sottile. È nero dappertutto, tranne in mezzo: lì è lucido, per la larghezza di una mano.\nzaira n| Qualcosa ci sta avvolto intorno. Sempre.`, no: { candeliere: 'In acqua. Un modo come un altro per non cenare più.' } },
      mensola: { l: 'la mensola', t: `| Un candeliere d'ottone, solo, lucido. Accanto ci starebbe il gemello. Ma la polvere è tutta uguale: lì accanto non c'è niente da anni.\nzaira t| Ha detto che gliel'hanno rubato. Non ha detto da dove.`, no: { guanto: 'Un guanto bruciato accanto all\'argenteria. Mina ha i suoi difetti, ma è ordinata.', candeliere: 'Bella coppia. Però la polvere dice che non stanno insieme da un pezzo.' } },
      cassapanca: { l: 'la cassapanca', t: `| Lenzuola buone. Due tovaglioli. Un vestito chiaro, mai messo. Sul fondo la stoffa ha preso la forma di un piede di candeliere.\n| Zaira richiude piano. Non l'avevano perso. L'avevano messo via.`, no: { guanto: 'Fra le lenzuola buone. Puzzerebbero di carbone fino al giorno delle nozze.' } },
      tavolo: { l: 'il tavolo', t: `| Un piatto, un bicchiere, una sedia. Un'altra sedia è contro il muro, e ci stanno sopra i ferri vecchi.`, no: { guanto: 'Sul tavolo ci mangia. Una volta sola al giorno, e di corsa.', candeliere: 'Sul tavolo c\'è posto per una candela sola. L\'ha deciso lei.' } },
    } },
};
export const ORDINE52 = Object.keys(CASE52);
export const messi = k => (S.flags?.messiCs || {})[k] || {}, fatta = k => !!S.flags.fatteCs?.[k], fatte = () => ORDINE52.filter(fatta).length;
export const giuste = () => ORDINE52.reduce((n, k) => n + Object.entries(messi(k)).filter(([c, p]) => CASE52[k].cose[c].giusto === p).length, 0);
export const verso = () => giuste() === 6 ? 2 : giuste() > 3 ? 1 : 0;
export const meta = () => F('sera52') ? 'Si fa sera. Brando ti aspetta alla locanda' : F('alba52') ? 'È quasi l\'alba. Torna in soffitta, al mulino, prima che qualcuno si svegli' : fatte() < 3 ? `Rimetti a posto la refurtiva: la bottega, la casa di Ugo, la fucina.\nCase fatte: ${fatte()} su 3` : 'Torna da Brando, al pozzo';

// ================================================================ 1. Il sacco
export async function inizio(C) {
  await C.card('Cose spaiate', 'Capitolo uno: Refurtiva', 3600); await palco(C, 'soffitta'); C.music('ninna'); await C.fade(0, 1400);
  await D(C, `| Zaira Nott si sveglia in una soffitta che conosce, con addosso un cappotto che conosce, e accanto un sacco che non conosce.
    | Dentro qualcosa fa *clin*.
    zaira n| No.
    @pose zaira -
    | Guarda le finestre. Chiuse. Guarda la botola. Chiusa. Guarda il sacco.
    zaira n| No, no, no. Io non lavoro la domenica.
    | Lo apre con due dita. Un orecchino. Uno stivale. Una saliera a forma di zucca. Un guanto da fabbro. Un candeliere. Un piatto da bilancia.
    zaira s| ...Uno. *Uno* stivale. Chi è che ruba uno stivale?
    @sfx knock ; wait 500
    brando n| Zaira. Sei lì?
    zaira n| Dipende.
    brando n| In piazza c'è gente. A tutti è sparita la metà di qualcosa.
    @wait 700
    zaira g| Che coincidenza.`);
  C.spawn('brando', 11.4, 8.4, 'left'); await D(C, `@walk brando 9.4 7.4 50
    | Brando sale dalla botola, prima le spalle, poi il resto. Vede il sacco. Vede lo stivale. Vede lei.
    @wait 900
    brando n| Sei stata tu?
    zaira t| Dillo ancora con quella faccia.
    brando n| Quale faccia?
    zaira t| Quella di uno che mi crede già.
    brando n| Allora no. Bene.
    @pose brando sit
    | Si siede sul bordo della botola. Il pavimento si lamenta.
    zaira s| Tutto qui?
    brando n| Tu dividi le cose in parti uguali. Chi ha rubato questa roba ha preso solo una metà e ha lasciato l'altra lì. Tu l'avresti trovato di cattivo gusto.
    @wait 500
    zaira f| ...È di *pessimo* gusto.
    | A ogni oggetto è legato un cartellino, con uno spago azzurro. Su tutti c'è scritta la stessa cosa. «Ritirato.»`);
  await C.fade(1, 700); await palco(C, 'piazza'); C.music('villaggio'); await C.fade(0, 900);
  await D(C, `mercante a| Un orecchino! Era di mia madre! E un piatto della bilancia!
    contadino t| Lo stivale sinistro. È il mio preferito.
    donna n| Hai un piede preferito?
    contadino n| Uno per forza.
    fabbro n| Un guanto. E... un'altra cosa.
    donna n| Che cosa?
    fabbro n| Un'altra cosa.
    @emote mercante !
    mercante a| Io lo so chi c'è, in questo paese, che apre i lucchetti! Dorme nella soffitta del mulino!
    @wait 500
    | Nessuno guarda Zaira. La stanno non-guardando in undici.
    teo n| Lo spago. Me lo fate vedere?
    @walk teo 17.8 16.5 50
    | Ada ne ha un pezzetto, rimasto impigliato alla madia. Teo se lo avvicina agli occhiali.
    teo s| È cerato. Si usa per legare i fili nelle bobine. Così non si muovono e non si confondono. Io lo compro a Vostrad, ma questo è... è vecchio. È *molto* vecchio. Però non è ancora in vendita.
    mercante a| E che vuol dire?
    teo n| Non lo so. È una frase che non mi è venuta bene.
    ${nodo()}
    @emote doraX !
    doraX n| Hanno giocato a nascondino.
    brando n| Chi, piccola?
    doraX n| Le cose. Una si nasconde e l'altra conta.
    @wait 700
    mercante d| Domattina, a mezzogiorno, le guardie. E si guarda in tutte le soffitte.`);
  await C.fade(1, 700); await palco(C, 'soffitta2'); C.music('duello'); await C.fade(0, 900);
  await D(C, `brando n| Portiamo il sacco in piazza, e diciamo com'è andata.
    zaira n| «Buongiorno, ho qui tutta la vostra roba, ma non sono stata io.» L'ho già detta, tesoro. Tre volte. Una era perfino vero.
    brando n| E allora?
    @wait 500
    zaira g| Allora la rimetto a posto.
    brando s| Di nascosto?
    zaira d| Stanotte. Ogni cosa esattamente dove stava. Così domani uno guarda, la trova, e dice: «Che scemo, era qui». Se una cosa non è mai mancata, nessuno l'ha rubata.
    | Brando ci pensa. Si vede che ci pensa: si gratta la cicatrice.
    brando n| È un furto.
    zaira f| È un furto *al contrario*. Non l'ha mai fatto nessuno. Capisci? È un *primato*.
    brando n| E come lo sai, dove stavano?
    zaira n| Me lo dice la casa. Le case sono pettegole. Basta non fare rumore, e guardare bene *prima*.
    brando n| Io che faccio?
    zaira g| Tu stai al pozzo e fischi se arriva qualcuno.
    brando t| Non so fischiare.
    @wait 600
    zaira n| ...Tossisci.`);
}

// ================================================================ 2. Fuori, di notte
// Prima dell'alba, e la sera: chi c'è in giro e che cosa dice
export const brandoA = [`brando n| Dove c'era la porta adesso c'è il muro. L'ho toccato.
    zaira n| E com'è?
    brando n| Muro.`, `brando n| Vai a dormire. Fra poco Sara apre la finestra, e se ti trova qui con quella scarpa in mano devi spiegarle anche la scarpa.`];
export const SERA52 = {
  mercante: () => [S.flags.dettoCs ? `mercante n| Il cardine della madia era rotto davvero. Adesso mi tocca anche ringraziarla.` : `mercante n| Stanotte le finestre le chiudo tutte.\n@wait 400\nmercante n| Quasi tutte.`],
  contadino: () => [`contadino n| Stamattina ho cercato per un'ora quello che mancava. Non mancava niente, però ho ritrovato un martello del novantuno.`],
  fabbro: () => [S.flags.dettoCs ? `fabbro n| La sedia in più è quella vicino al fuoco. Lo dico per la prossima volta.` : `fabbro n| Per le bruciature ho una pomata. Non chiedo niente. La pomata è lì.`],
  donna: () => [`donna n| Le guardie sono ripartite con due pagnotte a testa. Nel verbale hanno scritto «pane».`],
};
export const brandoN = [`brando n| Coff.
    zaira s| Arriva qualcuno?
    brando n| No. Provavo.`, `brando n| Come va?
    zaira f| Ho rimesso una cosa a posto e mi è venuta voglia di lavarmi le mani.
    brando n| È l'onestà. Poi passa.`, `brando n| Il letto di Ada scricchiola?
    zaira n| Dorme sulla sedia. Dormono tutti sulla sedia, in questo paese. Aspettano i ladri.
    brando n| E tu passi lo stesso?
    zaira g| Aspettano quelli che *prendono*.`];
export const entra = k => ({ ada: `| La bottega. La porta ha tre serrature. Ada ne chiude una sola, e lascia la chiave nella toppa. Tre serrature sono per farsi vedere.`, ugo: `| La casa di Ugo. La porta è aperta. C'è un cartello: «Spingere piano, dorme».`, mina: `| La fucina. Il fuoco è basso, le ombre sono grandi. Qui le serrature le fa lei: Zaira passa dal camino della forgia, spento da un'ora, e ci lascia due sopracciglia.` })[k];
export const sveglia = k => ({ ada: `mercante c| ...due etti... e mezzo...\nzaira n| (Sta cambiando sogno. Basta guardare: adesso si mette giù e basta.)`, ugo: `contadino c| ...chi è... se è per la gara, siamo in uno...\nzaira n| (Si muove. Basta guardare: adesso si mette giù e basta.)`, mina: `| Mina apre un occhio. Uno solo. Zaira diventa un attaccapanni.\n@wait 900\n| L'occhio si chiude.\nzaira n| (Basta guardare. Adesso si mette giù e basta.)` })[k];
export const esce = k => ({ ada: `| Fuori, Zaira si accorge di avere sei monete in meno. Le ha lasciate accanto alla madia. Non se lo ricorda, e preferisce così.`, ugo: `| Prima di uscire rimbocca la copertina alla zucca. Poi si guarda intorno, per essere sicura che non l'abbia vista nessuno.`, mina: `| Zaira resta un momento sulla porta. Una sedia al tavolo, una contro il muro.\nzaira t| (A volte una cosa è in due pezzi perché qualcuno ha deciso così.)` })[k];

// Dopo la prima casa: chi altro non dorme
export async function finestra(C) {
  set('finestraCs'); await palco(C, 'finestra'); C.music('ninna'); await C.fade(0, 700); await D(C, `doraX n| Rubi?
    @emote zaira !
    | Dietro il vaso della locanda c'è Dora, in camicia da notte e scarpe grandi. Mangia un pezzo di pane con molta calma.
    zaira n| Tu dovresti dormire.
    doraX n| Anche tu.
    @wait 500
    zaira n| Non rubo. Rimetto a posto.
    doraX n| È un gioco?
    zaira g| È nascondino, ma con le cose. Si vince se nessuno si accorge che hai giocato.
    @walk doraX 14.6 9.8 40
    doraX n| Io a nascondino vinco sempre. Una volta mi sono nascosta così bene che hanno smesso di cercarmi.
    @wait 700
    | Lo dice come si dice un punteggio. Zaira si abbassa alla sua altezza.
    zaira n| Senti. Ti insegno una cosa da professionisti. Quando hai paura che ti sentano, tutti trattengono il fiato. È un errore. Poi devi respirare tutto insieme, e ti sentono fino a Vostrad.
    doraX n| E che si fa?
    zaira n| Si conta. Piano. Uno quando respiri, due quando no.
    | Dora prova. Uno. Due. Uno. Due. Ha una scarpa slacciata, e mentre conta se la allaccia. Fa un fiocco grande, storto, con un'orecchia sola.
    zaira f| Quello non terrà mai.
    doraX n| Tiene. È che non lo sa fare nessun altro.
    @wait 600
    brando c| Coff. Coff.
    zaira n| A letto, tesoro. Non mi hai vista.
    doraX d| Chi?
    | Brava. *Molto* brava.
    @walk doraX 13.8 8.6 40 ; sfx door`); C.remove('doraX'); await D(C, `| Zaira resta a guardare la porta chiusa. Alla Scuola di Vetro una così l'avrebbero presa subito.
    zaira d| (Appunto.)`);
}

// Dopo la seconda casa: qualcuno sul tetto
export async function tetti(C) {
  set('tettiCs'); await palco(C, 'tetti'); C.music('lama'); await C.fade(0, 700);
  await D(C, `voceCs n| Acqua.
    @emote zaira !
    | Viene dall'alto. È una voce allegra, un po' roca. Non si capisce di che età.
    voceCs n| Acqua, acqua. Quella non andava lì. O forse sì. Non te lo dico.
    zaira a| Chi sei?
    @cam 6.8 11.6 1200
    | Sul tetto della bottega c'è qualcuno seduto, con le gambe che dondolano. Un cappuccio. Un guanto bianco: uno solo. In mano ha uno spago azzurro, e ci fa un nodo, senza guardare.
    voceCs n| Sei brava. Le altre volte le trovavano a mezzogiorno. Tu le *rimetti*.
    zaira n| Quali altre volte?
    @wait 500
    voceCs n| Ops.
    @cam 8 14 700
    zaira d| Sei tu che mi hai messo il sacco in soffitta.
    voceCs n| Dovevo posarlo un momento. Pesava. E tu sei l'unica, in questo paese, che quando trova un sacco non chiama nessuno.
    | Tira lo spago. Da sotto la grondaia, dai comignoli, dalla bocca del pozzo si sfilano dei guanti. Sono vuoti. Sono tutti sinistri.
    voceCs n| Loro cercano il compagno. Si accontentano di qualunque mano. Scusa, eh.
    @walk brando 9.4 15.4 80
    brando n| COFF. COFF COFF.
    zaira a| *Adesso?*
    brando t| Ho visto una mano che camminava. Ho aspettato di essere sicuro.`);
  await C.battle('guantiCs'); C.music('lama'); await D(C, `| I guanti ricadono, molli. Uno resta aggrappato al pollice di Brando.
    brando n| Che faccio?
    zaira n| Tienilo. Finché non trova di meglio.
    | Sul tetto non c'è più nessuno. C'è solo il nodo, legato al comignolo. È un fiocco grande, storto, con un'orecchia sola.
    zaira n| ...Dove l'ho già visto?`);
}

// ================================================================ 3. La porta
export async function porta(C) {
  await palco(C, 'pozzo'); C.music('triste'); await C.fade(0, 700); await D(C, `zaira n| Fatto. Sei cose, tre case, nessuno sveglio.
    brando n| Il sacco è vuoto?
    | Zaira lo rovescia. Non cade niente. Però il sacco non sta giù: in fondo c'è ancora un peso.
    @wait 600
    | Infila il braccio fino alla spalla. Tocca una cosa piccola, dura. Cuoio.
    @wait 900
    | È una scarpa. Da bambina. La destra. Il laccio è fatto con una striscia di tenda.
    @pose zaira sit
    zaira s| ...
    brando n| Di chi è, questa?
    @wait 1100
    zaira t| Di nessuno.
    | C'è un cartellino anche qui. Non dice «Ritirato». «Destra, misura ventinove. Manca la sinistra. È rimasta in una stanza al terzo piano, ai piedi di qualcuno.»
    @sfx door
    @emote brando !
    voceCs n| Fuochino.
    @cam 32.6 12.8 900
    | Nel muro del mulino c'è una porta. Stasera, venendo, non c'era. È piccola, dipinta di azzurro, e ha una targhetta d'ottone.
    | «Ufficio Cose Spaiate. Si riceve quando capita.»
    @wait 500
    brando n| Zaira. Aspettiamo le guardie.
    @pose zaira -
    | Lei è già dentro.`);
  await C.fade(1, 700); await palco(C, 'ufficio'); C.music('memoria'); await C.fade(0, 1200); await D(C, `| Cassetti.
    @cam 11 5.4 1800
    | Cassetti dal pavimento al soffitto. Migliaia, tutti uguali, tutti con la loro etichetta. Una lampada azzurra. Un ticchettio lento, caldo, che non è un orologio.
    brando s| Quanti sono?
    @cam 11 8.4 900
    | Zaira passa un dito sulle etichette. «Guanto rosso, sinistro.» «Alfiere, bianco.» «Batacchio, da mucca.» Ogni tanto un cassetto è aperto, vuoto. Dentro c'è un foglietto: «Appaiato. Grazie».
    zaira n| Non è un magazzino. Guarda i bordi. Sono consumati. Qualcuno li apre tutte le sere, uno per uno.
    brando n| Per prendere la roba?
    zaira t| Per vedere se c'è ancora.
    @sfx door ; shake .2
    voceCs t| Non dovevate entrare. Quando si entra poi si vuole mettere in ordine. Mettono tutti in ordine!
    zaira d| Vieni fuori.
    voceCs a| Se ogni cosa trova la sua, i cassetti si svuotano. E quando sono vuoti *tutti*... no. No, no. Tana. Conto io. Uno, due, tre...
    @shake .8 ; sfx quake
    | La parete in fondo si stacca dal muro. Ha i piedi. Quattro, di leone, tutti spaiati.
    brando n| L'armadio.
    zaira n| Lo vedo, che è un armadio.
    brando n| Non mi sembra contento.`);
  await C.battle('armadioCs'); C.music('memoria'); await palco(C, 'ufficio2'); await C.fade(0, 800); await D(C, `| L'armadio si siede. Dagli sportelli escono tre bottoni, un calzino, e un sospiro.
    @wait 500
    | Dove stava lui, il muro è nudo. C'è un cassetto solo, più vecchio degli altri. Il legno è chiaro, l'etichetta è quasi cancellata. Si legge soltanto: «NON».
    zaira n| Non che cosa?
    | Allunga la mano. Una mano le prende il polso.
    @wait 700
    | Un guanto bianco. Uno solo. L'altra mano, quella nuda, è piena di macchie e di vene. È la mano di una persona molto vecchia.
    voceCs t| Quello no. Ti prego.
    @wait 900
    | Zaira ha tenuto tante mani, nella vita, mentre facevano altro. Sa riconoscere una mano che ruba. Sa riconoscere una mano che ha paura.
    zaira n| ...Va bene.
    voceCs s| Va bene?
    zaira n| Regola numero uno. Mai rubare a chi ha meno di te.
    @wait 800
    | La mano la lascia. La lampada azzurra trema, si abbassa. Il ticchettio perde un colpo, poi riprende.
    voceCs t| È stanco. Deve riposare. Andate, andate. Acqua. *Acqua.*
    @flash ; sfx door`);
  C.music(null); await C.fade(1, 500); set('alba52');
}

// ================================================================ 4. Mezzogiorno
export async function mattina(C) {
  await palco(C, 'mezzogiorno'); C.music('villaggio'); await C.fade(0, 1000); const L = k => Object.keys(CASE52[k].cose).map(c => CASE52[k].cose[c][messi(k)[c] === CASE52[k].cose[c].giusto ? 'bene' : 'male']).join('\n');
  await D(C, `| Mezzogiorno. Ci sono due guardie, undici curiosi, e un muro del mulino in cui non c'è nessuna porta.
    donna n| Allora. Ada, che cosa manca?`); for (const k of ORDINE52) { if (k !== 'ada') await D(C, k === 'ugo' ? `donna n| Ugo?` : `donna n| Mina?`); await D(C, L(k)); }
  const g = giuste(), v = verso(); await D(C, [`| Si guardano. Quello che mancava c'è. Ma è tutto un po' storto, come una casa dopo che è passata una zia.
    mercante a| Qualcuno è *entrato*.
    contadino f| E ci ha riportato la roba!
    mercante a| Peggio!`, `| Si guardano. Quello che mancava c'è. Quasi tutto dove doveva essere.
    donna n| Quindi ieri avete guardato male. In tre. Nello stesso momento.
    mercante n| ...C'era poca luce.`, `| Si guardano. Non manca niente. Non è mai mancato niente.
    donna n| Ho fatto venire due guardie da Forte Falco.
    mercante n| Hanno fame? Ho del pane.
    | È il furto più perfetto della storia di Ponteluce. Non c'è neanche il furto.`][v]);
  await D(C, `@walk donna 15.6 15.2 40
    donna n| Zaira. Tu dov'eri, stanotte?
    @wait 500
    | Potrebbe rispondere dormendo. L'ha fatto tante volte, e una volta dormiva davvero.`);
  const r = await C.choose('Sara aspetta. Non sembra una domanda cattiva.', ['«In soffitta. A dormire.»', '«A casa vostra. In tutte e tre.»']); S.flags.dettoCs = r; await D(C, r ? `zaira n| A casa vostra. In tutte e tre.
    @wait 900
    mercante s| A casa *mia*?
    zaira n| La tua madia ha bisogno di un cardine. ${messi('mina').candeliere === 'cassapanca' ? 'E tu, Mina, hai delle belle lenzuola.' : 'Mina, il tuo camino tira benissimo.'}
    | Mina la guarda. Poi guarda le sue sopracciglia, che sono una e mezza.
    fabbro n| Dal camino.
    zaira n| Dal camino.
    @wait 700
    fabbro n| La prossima volta bussa. Ho una sedia in più.
    @wait 500
    mercante a| Ma ha *confessato*!
    contadino n| Che cosa? A me non manca niente.` : `zaira n| In soffitta. A dormire.
    donna n| Hai le sopracciglia bruciate.
    zaira n| Sogni agitati.
    @wait 700
    | Sara annuisce. Fa due passi. Torna indietro.
    donna n| Quando mio marito era nella miniera, ogni domenica trovavo del pane sul davanzale. Non ho mai chiesto a nessuno dov'era, la notte.
    @wait 500
    donna f| Ho solo smesso di chiudere la finestra.`);
  set('sera52');
}
export async function locanda(C) {
  const v = verso(); await C.fade(1, 800); await palco(C, 'locanda'); C.music('ninna'); await C.fade(0, 1000); const seg = visti().seguito || {}; await D(C, `| La sera, da Brando. Sul tavolo storto c'è una scarpa da bambina.
    brando n| Mi dici di chi è?
    @wait 600
    zaira n| Alla Scuola di Vetro si dormiva in venti, in una stanza. Se avevi delle scarpe, dormivi con le scarpe addosso. Se no la mattina non le avevi più.
    zaira n| Io e un'altra ne avevamo un paio in due. Lei la sinistra, io la destra. Così non conveniva rubarcele. Chi se ne fa, di una?
    brando n| E camminavate?
    zaira f| A braccetto. Eravamo *velocissime*.
    @wait 900
    | Gira la scarpa. Sulla suola c'è una tacca, fatta con un coltello. Metà di una tacca.
    zaira t| La notte che me ne sono andata, la finestra era alta. Lei mi ha tenuto la scala. Ho detto: «Poi tocca a te». E sono scesa.
    brando n| E lei?
    zaira t| Non ha mai lasciato la scala. Se la lasciava, cadevo.
    @wait 1100
    zaira t| Avevo undici anni. Ho corso con una scarpa sola fino al fiume. Lì l'ho buttata. Non volevo più saperne, di metà.
    zaira t| Per questo faccio sempre le parti uguali, tesoro. Una volta le ho fatte male.
    @wait 800
    brando n| Come si chiamava?
    zaira t| ...Non lo so. Lì non avevamo nomi. La chiamavo «Sinistra».
    @sfx door
    @emote brando !`); C.spawn('doraX', 13.6, 10.6, 'up'); C.spawn('teo', 11.4, 10.8, 'up'); await D(C, `@walk doraX 14.2 9.6 50 ; walk teo 10.4 9.5 50
    teo n| Scusate. Erano sulla porta. Tutti in fila, appesi per lo spago.
    | Posa sul tavolo una manciata di cartellini. Azzurri. Brando li conta due volte, come i piatti.
    brando n| Ventuno.
    @wait 500
    | Su ognuno c'è un nome. Nives. Ottavia. Goran. Vera. ${V() ? 'Ione. ' : ''}Dragan. Ci sono tutti. Quello di Brando dice: «Manca la risposta. Undici parole, spedite da Kharsa».
    brando s| Kharsa? Io non conosco nessuno a...
    | Si ferma. Rilegge. Si siede.
    zaira n| E il tuo, Teo?
    @wait 700
    | Teo tiene il suo girato verso il petto.
    teo t| Non si legge. C'è scritto solo... è cancellato. Tante volte. Tante volte la stessa parola.
    ${V() ? 'teo n| Latta dice che è un errore di stampa.' : ''}
    @wait 700
    doraX n| E io?
    | Zaira trova l'ultimo. È più consumato degli altri: gli angoli sono tondi, come le cose tenute in tasca per anni. Lo legge. Lo rilegge. Poi si abbassa, all'altezza della bambina.
    zaira n| Il tuo dice che non ti manca niente.
    doraX f| Lo sapevo!
    | Dora torna in cucina, saltando. Zaira aspetta che la porta si chiuda. Poi passa il cartellino a Brando.
    @wait 800
    | «Dora. Non manca niente.»
    | E sotto, più piccolo, con un'altra penna:
    @wait 900
    | «*Per ora.*»`);
  C.sfx('bell'); await C.wait(500); await D(C, `| Zaira si infila il cappotto. Lega la scarpa allo zaino, dove si vede.
    brando n| Dove vai?
    zaira n| Al terzo piano. C'è una finestra che non chiude.
    zaira g| E una che mi tiene la scala da vent'anni.`);
  await C.fade(1, 1200); await C.card('Cose spaiate', `Fine del capitolo uno: ${storia('spai1').fini[v]}`, 4800);
  const w = visti(); w.spaiate = { ...w.spaiate, mondo: S.flags.mondo, c1: v, detto: S.flags.dettoCs }; scrivi(w); chiudi('spai1', v); set('finita'); S.obj = ''; C.save(); C.theEnd();
}

// ================================================================ Al pozzo, fra una casa e l'altra
CHATS.push(
  { id: 'csScala', storia: 'spai1', t: 'Il mestiere', who: ['zaira', 'brando'], bond: null, if: () => fatte() > 0, txt: `brando n| Ti piace? Rimettere le cose.
zaira n| È uguale a prenderle. Solo che dopo non scappi.
brando n| E che fai, dopo?
zaira t| È questo il problema, omone. Dopo resti.` },
  { id: 'csMezza', storia: 'spai1', t: 'Mezza cosa', who: ['zaira', 'brando'], bond: null, if: () => F('tettiCs'), txt: `brando n| Quello sul tetto. Rubava solo metà.
zaira n| Chi ruba una cosa intera la vuole. Chi ne ruba mezza vuole che l'altra resti ad aspettare.
brando n| A che serve, una cosa che aspetta?
zaira t| A non buttarla.` },
);
