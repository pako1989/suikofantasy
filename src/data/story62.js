// La traduttrice: dialoghi, frasi da tradurre e finali. ATTENZIONE: contiene tutta la trama di questa storia.
// Tre giorni in una dogana tagliata a metà dal confine, per firmare l'armistizio della guerra di «Contatevi» (story50.js: «sòren» è pace, «brùn» è fratello; il quarto inverno; l'ordine «restate dove siete»). Chi non ha finito quella storia non deve capirne niente qui: vedi dopoFila().
// Che cosa è successo davvero: cinque anni prima Vanda tradusse bene una lettera («vàrd»: di tutti e due). Qualcuno corresse «di tutti e due» in «nostro», e fu la guerra. Belcastro lo fece, Ragna se ne accorse e tacque. Tutti e due parlano le due lingue: Vanda serve solo a dare la colpa a qualcuno.
// A che punto si è in S.flags.attoTr (0 prima mattina, 1 prima sera, 2 seconda mattina, 3 seconda notte, 4 terza mattina), cose viste in visTr, com'è andata ogni trattativa in tonoTr (0 fedele, 1 addolcita, 2 indurita).
import { S, healAll } from '../state.js';
import { D } from './story.js';
import { chiudi, storia, finita } from './storie.js';
import { traduci, tono } from '../traduci.js';

export const PALCHI62 = {};
const palco = async (C, id, ms = 500) => { await PALCHI62[id](C); await C.fade(0, ms); };
export const NOMI62 = { vandaTr: 'Vanda', belcastroTr: 'Belcastro', ragnaTr: 'Ragna', timoTr: 'Timo', celsoTr: 'Celso', ghitaTr: 'Ghita', ormTr: 'Orm' };
export const attoTr = () => S.flags?.attoTr || 0, vistoTr = k => !!S.flags?.visTr?.[k], tonoTr = n => S.flags?.tonoTr?.[n] || 0;
// Il terzo finale c'è solo se almeno una trattativa è stata tradotta com'era: Timo lo può testimoniare
export const fedele = () => [0, 1].some(n => tonoTr(n) === 0);
const dopoFila = () => finita('fila');

export const OBIETTIVI62 = ['Guarda la dogana, poi siediti al tavolo', 'Ascolta come è andata, poi vai a dormire', 'Parla con tutti, poi siediti al tavolo', 'C\'è qualcuno sveglio: cerca nella stalla', 'Prepara il testo, poi siediti al tavolo'];

// ---------------------------------------------------------------- Le frasi. «lett» è quello che è stato detto davvero; ogni pezzo ha tre versioni: fedele, più dolce, più dura
export const FRASI62 = {
  pane: { titolo: 'Il generale Ragna parla', chi: 'ragnaTr', a: 'belcastroTr', orig: '«Deri skiòt pa vart brod. Vi vil vìta vem.»', dice: 'Aspettano. Hai il tempo di un respiro: tocca le parole, e scegli come arrivano di là del tavolo.', pezzi: [
    ['I vostri hanno sparato sul nostro pane.', 'Un nostro carro è stato colpito.', 'I vostri ci affamano, e si divertono.'], ['Vogliamo sapere', 'Vorremmo sapere', 'Ci direte subito'], ['chi ha dato l\'ordine.', 'com\'è potuto succedere.', 'chi dobbiamo appendere a un albero.']] },
  paura: { titolo: 'Il maresciallo Belcastro risponde', chi: 'belcastroTr', a: 'ragnaTr', orig: '«Era notte. Abbiamo visto un\'ombra grande, e abbiamo avuto paura.»', dice: 'Un maresciallo che dice «paura». Tocca le parole, e scegli come arrivano di là.', pezzi: [
    ['Era notte.', 'Era una notte brutta per tutti.', 'Di notte non si passa.'], ['Abbiamo visto un\'ombra grande,', 'Non si vedeva che cos\'era,', 'Quel carro non doveva esserci,'], ['e abbiamo avuto paura.', 'e ne siamo addolorati.', 'e lo rifaremmo.']] },
  nostri: { titolo: 'Il maresciallo Belcastro chiede', chi: 'belcastroTr', a: 'ragnaTr', orig: '«Ridateci i nostri. Anche quelli che non camminano più.»', dice: 'Ha tolto il cappello, per dirlo. Il cappello non si traduce.', pezzi: [
    ['Ridateci i nostri.', 'Vi preghiamo di restituirci i nostri.', 'I nostri li rivogliamo entro stasera.'], ['Anche quelli', 'Tutti quanti, anche quelli', 'Anche quello che resta di quelli'], ['che non camminano più.', 'che sono stati meno fortunati.', 'che ci avete ammazzato.']] },
  nomi: { titolo: 'Il generale Ragna risponde', chi: 'ragnaTr', a: 'belcastroTr', orig: '«Fìrti-en har ìngen nam. Vi grov dem mel varte brùn.»', dice: 'Non legge il foglio. Lo sa a memoria. Tocca le parole.', pezzi: [
    ['Quarantuno non hanno un nome.', 'Di quarantuno non siamo del tutto sicuri.', 'Quarantuno non li ha mai chiesti nessuno.'], ['Li abbiamo sepolti', 'Riposano', 'Li abbiamo messi sotto'], ['insieme ai nostri fratelli.', 'in un bel posto.', 'dove c\'era spazio.']] },
  errore: { titolo: 'Il generale Ragna detta il primo articolo', chi: 'ragnaTr', a: 'belcastroTr', orig: '«Krìg kom av et ord. Ordet var skrevet fel.»', dice: 'È la frase su di te. Loro la capiscono benissimo, in tutte e due le lingue: guarda in faccia chi vuoi, e scegli.', pezzi: [
    ['La guerra è venuta', 'La guerra è cominciata, dicono,', 'La guerra l\'hanno voluta'], ['da una parola.', 'da un malinteso.', 'per una parola sola.'], ['La parola era scritta sbagliata.', 'La parola era difficile.', 'La parola era giusta. L\'hanno cambiata dopo.']] },
};
const di = async (C, k) => { const v = await traduci(FRASI62[k]); (S.flags.dettoTr ||= {})[k] = v; return v; };

// ---------------------------------------------------------------- Che cosa si guarda. [quello che resta scritto, quello che succede]
export const COSE62 = [
  { linea: ['Il confine passa dentro la dogana, dipinto per terra. Passa anche sotto il tavolo.', `| Una riga bianca, larga un palmo. Entra dalla porta, attraversa la stanza, sale sul muro e se ne va.
      celsoTr n| La ridò ogni primavera. Quattro anni fa non è venuto nessuno a dirmi se spostarla.
      vandaTr n| E il tavolo?
      celsoTr f| Il tavolo è di tutti e due. Pesava troppo.`],
    stufa: ['La stufa sta di qua, il tubo esce di là. Il calore lo sentono tutti.', `| Una stufa sola. Sta di qua dalla riga. La legna sta di là.
      celsoTr n| Ieri i soldati hanno litigato venti minuti, a gesti. Poi hanno avuto freddo.
      | Adesso uno passa la legna e l'altra apre lo sportello. Nessuno ha firmato niente.`],
    frasario: ['Il «Frasario di guerra» l\'ho scritto io: trentadue pagine, due anni fa.', `| Sul davanzale, una copia unta del «Frasario di guerra». Trentadue pagine. «Mani in alto.» «Non sparate, sono un medico.»
      vandaTr n| «Dove tenete il pane?» ...Questa l'ho messa perché sembrava importante.
      celsoTr n| L'ha scritto lei?
      vandaTr t| Mi avevano chiesto solo «mani in alto». Le altre trentuno pagine le ho aggiunte io.`] },
  { carro: () => ['Il carro del pane, com\'è finito dopo le parole di oggi.', [`| Il carro del pane è ancora nel fosso, con le ruote per aria. Ma non è solo: due di qua e due di là lo tirano con una corda.
      ormTr n| Hiv!
      ghitaTr n| Issa!
      | Sono due parole diverse, e il carro si muove lo stesso.`, `| Il carro del pane è ancora nel fosso. Qualcuno di là ha steso una coperta per terra, lì davanti, e ha aspettato.
      ghitaTr t| Aspettano le scuse. Hanno capito che venivamo a portargliele, col cappello in mano. Il maresciallo ha detto questo?
      vandaTr t| ...Più o meno.
      ghitaTr n| Perché nessuno ce l'ha ordinato.`, `| Il carro del pane è ancora nel fosso. Accanto, piantate nella neve, ci sono sei baionette. Da una parte tre. Dall'altra tre.
      ghitaTr a| Stamattina quelle non c'erano. Che cosa si sono detti, là dentro?
      vandaTr t| Quello che gli ho fatto dire io.`][tonoTr(0)]],
    risata: ['Belcastro ha riso della battuta di Ragna. L\'ho tradotta solo dopo.', `| Il cappello del maresciallo, sul gancio. Vanda ripensa al pranzo.
      | Ragna aveva detto una cosa sul brodo, sottovoce, nella sua lingua: «Questo non ha mai visto una gallina». Belcastro aveva riso nel tovagliolo.
      | Poi lei l'aveva tradotta, e lui aveva riso ancora.
      vandaTr n| ...Rideva già.`],
    coperta: ['Anche la coperta degli ospiti ha la riga bianca in mezzo.', `| Una coperta piegata, appena stirata. Celso ci ha dipinto in mezzo la riga bianca.
      celsoTr n| È per la stanza degli ospiti. Il confine passa sotto il letto. Se si gira nel sonno, lo fa a suo rischio.`] },
  { elenco: ['L\'elenco dei prigionieri: trecentododici nomi. In fondo, quarantuno righe vuote.', `| Due elenchi, uno per lingua. Trecentododici nomi. Gli stessi, ma scritti a orecchio: Ferruccio è diventato «Feruk».
      | In fondo ci sono quarantuno righe vuote. Qualcuno le ha numerate lo stesso, una per una.`],
    sale: ['A cena Belcastro ha chiesto il sale. Ragna gliel\'ha passato prima che io aprissi bocca.', `| La saliera è rimasta dalla parte di Ragna.
      | Ieri sera Belcastro aveva detto: «Mi passa il sale?». Vanda aveva la bocca piena. Il sale era arrivato lo stesso.
      vandaTr n| ...Uno indica, l'altro capisce. Succede.
      | Prova a ricordare se il maresciallo aveva indicato. Aveva una forchetta in una mano e il pane nell'altra.`],
    carte: () => ['Ghita e Orm giocano a carte sulla riga, senza una parola in comune.', [`| Ghita e Orm giocano a carte seduti per terra, uno per parte. Le carte cadono esattamente sulla riga.
      ghitaTr r| Imbroglia! L'hai visto? Imbroglia!
      ormTr r| Ghita snìda! Snìda!
      | Si stanno dando del baro a vicenda, nelle due lingue, e sono tutti e due contentissimi.`, `| Il mazzo di carte è sulla riga, diviso in due mucchi. Ghita aspetta. Orm non si è ancora seduto.
      ghitaTr n| Dice che prima vuole le scuse per il pane. Tu gliele hai promesse. A me nessuno ha detto niente.`, `| Il mazzo di carte è ancora sulla riga. La partita è rimasta a metà.
      ghitaTr n| Stavo vincendo. Poi gli hanno detto che lo volevamo appendere a un albero.`][tonoTr(0)]] },
  {},
  { lettera: ['La lettera di cinque anni fa. Io avevo scritto «di tutti e due». Un\'altra mano ha scritto «nostro».', `| Il foglio che Timo le ha dato stanotte. Alla luce del giorno è peggio.
      | «Il Prato Alto è *vàrd*». Sotto, con la sua calligrafia di cinque anni fa: «Il Prato Alto è di tutti e due».
      | Le ultime quattro parole hanno sopra una riga dritta, fatta col righello. Accanto, con un inchiostro più caro: «nostro».
      vandaTr t| Cinque anni che ci penso di notte. Avevo la febbre, erano le tre, erano trenta pagine. «Sarò stata io.»
      vandaTr a| Una riga col *righello*.`],
    bozza: ['Il primo articolo del trattato dice che la guerra è nata da un errore di traduzione.', `| La bozza del trattato. Due colonne, due lingue. Il primo articolo è già scritto, e non l'ha scritto lei.
      | «La guerra è nata da un errore di traduzione. Nessuna delle due parti ne porta la colpa.»
      | Sotto c'è una riga vuota. Accanto, a matita: «firma della traduttrice».`],
    cannoni: ['Tre cannoni caricati a salve, puntati verso il cielo. Aspettano la firma.', `| Dalla finestra si vedono tre cannoni, puntati verso l'alto.
      ghitaTr n| A salve. Tre colpi, quando firmano. Così lo sentono anche quelli in montagna, che le lettere lì ci mettono una vita.
      | Orm conta con le dita, da dietro il vetro. Tre. Poi unisce le mani sotto la guancia, e chiude gli occhi: dopo si dorme.`] },
];

// ---------------------------------------------------------------- Con chi si parla. a la prima volta, b le altre
const T3 = (n, ...L) => () => L[tonoTr(n)];
export const GENTE62 = [
  { celsoTr: { a: `celsoTr f| Benvenuta alla dogana. *Vilkòm*. Io le dico tutte e due, così non sbaglio.
      vandaTr f| Lei le parla tutte e due?
      celsoTr n| No, no. Le mescolo. Quarant'anni di minestre: di qua chiedono «ancora», di là chiedono «mer». Il gesto è uguale.
      vandaTr n| E da che parte sta?
      celsoTr n| La cucina è di qua. Il gabinetto è di là. Faccia un po' lei.`, b: `celsoTr n| Il tavolo è pronto. Le sedie le ho messe uguali. Le ho anche misurate.` },
    ghitaTr: { a: `ghitaTr n| Sergente Ghita. Sono la sua scorta. Se quelli di là fanno scherzi, lei si butta sotto il tavolo.
      vandaTr n| Il tavolo è per metà di là.
      ghitaTr n| ...Allora si butti sotto la metà giusta.`, b: `ghitaTr n| Quello grosso, laggiù, mi fissa da un'ora. Come si dice «che hai da guardare»?
      vandaTr n| *Kva sér du?* Ma vuol dire anche «che cosa vedi». Dipende da come lo chiedi.` },
    timoTr: { a: `| Un ragazzo con le dita sporche d'inchiostro, seduto di là. Si alza troppo in fretta, e il calamaio lo segue.
      timoTr s| Io... scrivo. Io *poco* parlo. Dodici parole!
      vandaTr f| Sono undici più di molti generali.
      | Il ragazzo ride. Poi smette, di colpo, e si rimette a scrivere.`, b: `timoTr n| Dodici parole. Pane, neve, grazie...
      vandaTr n| *Tak*, Timo.
      timoTr f| Prego.
      | «Prego» non era fra le dodici.` } },
  { celsoTr: { a: T3(0, `celsoTr n| Ha visto? Hanno finito la minestra. Quando si offendono, la lasciano.`, `celsoTr n| Quelli di là hanno apparecchiato per due in più. Dicono che stasera vengono ospiti a chiedere scusa. Io non ho capito chi.`, `celsoTr t| Hanno lasciato la minestra. Tutti e due. In quarant'anni è successo una volta, e il giorno dopo è cominciata la guerra.`), b: `celsoTr n| Vada a dormire. Domani parlano dei morti, e lì ci vuole la voce ferma.` },
    belcastroTr: { a: `belcastroTr f| Signora Vanda. Lavoro eccellente. Lei ha una qualità rara, sa? Non si nota.
      vandaTr n| È un complimento?
      belcastroTr n| Per un interprete, il più grande. Tutti si fidano di quello che dice. Nessuno si chiede se l'ha detto lei.
      | Le versa da bere. Aspetta che lei finisca, prima di bere anche lui.
      belcastroTr n| L'ho voluta io, qui. Mi avevano fatto altri tre nomi. Ma lei conosce questa storia fin dal principio.
      @wait 500
      vandaTr t| ...Sì. Dal principio.`, b: `belcastroTr n| Dorma. Domani mi serve la sua voce.` },
    timoTr: { a: T3(0, `timoTr f| Oggi... bene. *Tutto* uguale. Tu dici quello che dicono.
      vandaTr n| È il mestiere.
      timoTr n| No. Io ne ho visti, di mestiere. Tu dici *quello* che dicono.`, `timoTr n| Oggi tu... più zucchero?
      vandaTr s| Come?
      timoTr n| Nel tè. Più zucchero.
      | Ma guarda il suo quaderno, non il tè.`, `timoTr t| Oggi tu... più sale?
      vandaTr s| Come?
      timoTr n| Nella minestra. Più sale.
      | Ma guarda il suo quaderno, non la minestra.`), b: `timoTr n| Buona notte. *Gòd nat.* Vedi? Quasi la stessa parola.` } },
  { ragnaTr: { a: `| Il generale Ragna mangia una mela col coltello, in piedi, davanti alla finestra.
      vandaTr n| *Gòd morn.*
      ragnaTr n| Il suo accento è di Sund. Sua madre?
      vandaTr f| Mia madre. Mio padre era di qua. A casa si litigava in due lingue, e io portavo i messaggi da una stanza all'altra.
      ragnaTr n| E li portava giusti?
      vandaTr n| No. Per questo sono rimasti insieme trent'anni.
      | Il generale quasi sorride. Parla la sua lingua, piano, scegliendo le parole. Eppure ogni tanto guarda Belcastro, in fondo alla stanza, come se dovesse sentire anche lui.`, b: `ragnaTr n| Oggi, i nomi. Li dica bene. Sono l'unica cosa che gli resta.` },
    celsoTr: { a: `celsoTr n| Le do una cosa. È tutta la mattina che la guardo e non so se dirgliela.
      vandaTr n| Che cosa?
      celsoTr n| Servo a tavola da quarant'anni. Quando uno non capisce, si vede qui.
      | Si tocca in mezzo alle sopracciglia.
      celsoTr n| Loro due non ce l'hanno. Quella piega lì. Mai.
      vandaTr n| Ci sono io che traduco.
      celsoTr n| Eh. Prima che traduca lei, dico.`, b: `celsoTr n| Magari è la minestra che spiana la fronte.` },
    ghitaTr: { a: `ghitaTr n| Mio fratello è nell'elenco. Numero centosette. L'hanno scritto «Mateo».
      vandaTr n| Con una T sola?
      ghitaTr f| Con una T sola. Me lo riprendo anche così.`, b: `ghitaTr t| Quelle quarantuno righe, lì in fondo. Qualcuno di loro ha una sorella che sta ancora leggendo i nomi.` } },
  { ormTr: { a: `| Orm è di guardia sulla riga, da solo. Ghita dorme. Hanno fatto un patto: uno veglia per tutti e due.
      ormTr n| *Sòren?*
      vandaTr n| Quasi. Domani, forse. *I morn.*
      | Lui annuisce. Poi indica la stalla, dove c'è una luce, e si mette un dito sulle labbra.`, b: `| Orm indica di nuovo la stalla. Poi si gira dall'altra parte: lui non ha visto nessuno.` } },
  { celsoTr: { a: `celsoTr n| Ha gli occhi di una che non ha dormito.
      vandaTr n| Celso. Lei lo sapeva, che quei due si capiscono?
      celsoTr t| Io servo la minestra. Una volta, cinque anni fa, l'ho servita a loro due. Soli. Hanno parlato fino a tardi, e nessuno traduceva.
      vandaTr a| E non l'ha detto a nessuno?
      celsoTr t| Me lo chiede lei adesso. Prima, nessuno.`, b: `celsoTr n| Il brodo è pronto. Quello lo capiscono tutti.` },
    ormTr: { a: `| Orm ha preparato una lanterna e un telo bianco, piegato in quattro. Lo mostra a Vanda tutto fiero.
      ormTr n| *Efter.* Dopo. Noi, su. Prendere tutti. Casa.
      vandaTr f| Hai imparato delle parole.
      ormTr f| Ghita. Dieci parole. *Undici*: «baro».`, b: `ormTr n| Dopo. Casa.` },
    timoTr: { a: `timoTr n| Io, dodici parole. Ricordi.
      | Lo dice forte, per chi sta passando. Poi, pianissimo, nella lingua di lei, senza un errore:
      timoTr n| Qualunque cosa scegli, scrivo quello che dici. Parola per parola.`, b: `timoTr n| Pane. Neve. Grazie.` } },
];

// ---------------------------------------------------------------- L'inizio
export async function apertura(C) {
  await palco(C, 'arrivo', 1100); C.music('triste');
  await D(C, `| Il quarto inverno di guerra. In fondo alla valle c'è una dogana, e in mezzo alla dogana passa il confine.
    | Nessuna delle due parti ha voluto andare a trattare a casa dell'altra. Allora hanno scelto una stanza che è a casa di tutti e due.
    @wait 500
    belcastroTr f| Signora Vanda! Finalmente. Il viaggio?
    vandaTr n| Lungo, maresciallo. Mi hanno fermata sei volte. Tre di qua, tre di là.
    belcastroTr r| Equilibrio perfetto. Buon segno.
    | Il maresciallo Belcastro ha sessant'anni, le mani curate, e l'aria di uno che ti tiene la porta. Comanda tutto quello che sta di qua.
    belcastroTr n| Il generale Ragna non parla la nostra lingua. Io non parlo la sua. Abbiamo tre giorni, e una persona sola che capisce tutti e due.
    vandaTr n| E se quella persona sbaglia?
    @wait 500
    belcastroTr n| Le parole sono sue, signora. Noi ci mettiamo solo gli eserciti.
    | Dall'altra parte della riga, una donna alta con un mantello di pelo guarda Vanda dalla testa ai piedi. Poi dice due parole.
    vandaTr n| Dice: «È stanca».
    belcastroTr n| Di già?
    vandaTr n| No. Io. Dice che *io* sono stanca.`);
}

// ---------------------------------------------------------------- Dopo ogni momento libero, quello che succede
const siedi = async (C, id) => { await palco(C, id); C.music('memoria'); };
const segna = n => { (S.flags.tonoTr ||= [])[n] = tono(...(n ? ['nostri', 'nomi'] : ['pane', 'paura']).map(k => S.flags.dettoTr[k])); };
export const passi = [
  // Primo giorno: il pane
  async C => {
    await siedi(C, 'tavolo');
    await D(C, `| Due sedie uguali, misurate. In mezzo, un po' più indietro, uno sgabello. È il posto di chi traduce.
      belcastroTr n| Cominciamo da una cosa piccola?
      | Vanda traduce. Ragna non risponde subito. Mette sul tavolo una pagnotta. È dura, e ha un buco tondo che la passa da parte a parte.`);
    await di(C, 'pane');
    const p = S.flags.dettoTr.pane;
    await D(C, `| ${p[2] === 2 ? 'Belcastro posa la mano sul tavolo, aperta. Dietro di lui Ghita ha fatto un passo avanti.' : p[2] === 1 ? 'Belcastro inclina la testa. Dietro di lui le spalle di Ghita scendono di un dito.' : 'Belcastro guarda il buco nella pagnotta. Poi guarda Vanda, un attimo solo.'}
      | Quando risponde, lo fa a voce bassa.`);
    await di(C, 'paura'); segna(0);
    await D(C, [`| Ragna non si muove. Poi dice una parola sola, e non al maresciallo.
      vandaTr n| «Anche noi.»
      @wait 700
      | Nessuno dei due aveva previsto una frase così. Si vede da come cercano, tutti e due, qualcosa da fare con le mani.
      | Prima di sera sono d'accordo su una cosa: di notte, sul pane, non si spara più. È un articolo di una riga. Vanda lo scrive due volte.`, `| Ragna annuisce, soddisfatta. Dice qualcosa ai suoi, e uno di loro esce di corsa.
      vandaTr n| Dice che... accetta le scuse. E che le aspetta stasera, davanti al carro.
      belcastroTr s| Quali scuse?
      | Vanda ha addolcito due frasi. Due sole. Adesso c'è una promessa sul tavolo, e nessuno l'ha fatta.
      | Prima di sera firmano comunque un articolo di una riga: di notte, sul pane, non si spara più.`, `| Ragna si alza. La sedia, misurata, cade all'indietro.
      vandaTr s| Dice... dice che se è così, può tornare a casa anche adesso.
      | Ci vuole un'ora, e una minestra, per rimetterla seduta. Prima di sera firmano un articolo di una riga: di notte, sul pane, non si spara più.
      | Lo firmano senza guardarsi.`][tonoTr(0)] + `
      timoTr n| ...
      | In fondo al tavolo, il ragazzo con l'inchiostro ha riempito due pagine. Vanda, che ha parlato per tutti, si accorge che lui non ha mai chiesto di ripetere.`);
  },
  // Prima notte: il foglio stampato
  async C => {
    await palco(C, 'stanza', 700); C.music(null);
    await D(C, `| Vanda dorme dalla parte di qua. Si è portata il lavoro a letto, come sempre.
      | Fra le carte di Ragna ce n'è una stampata. Un manifesto, di quelli che si incollano ai muri. Ha cinque anni.
      | «IL PRATO ALTO È NOSTRO. Lo scrivono loro stessi! Traduzione ufficiale della lettera del loro governo.»
      @wait 900
      | Vanda lo conosce. Lo conoscono tutti: è il manifesto che ha fatto partire i treni.
      vandaTr t| ...«Traduzione ufficiale.»
      | La traduzione l'ha fatta lei. Trenta pagine in una notte, con la febbre a trentanove. In mezzo c'era una parola, *vàrd*.
      vandaTr t| *Vàrd* è il prato dove portano le bestie quelli di sopra e quelli di sotto. Non è «nostro». È il contrario di «nostro».
      @wait 500
      vandaTr t| Come ho fatto a scrivere «nostro»?
      | Se lo chiede da cinque anni. Il frasario l'ha scritto per questo. Anche questo viaggio l'ha accettato per questo.
      | Belcastro, quella notte, era il capo della cancelleria. Era venuto lui a ritirare i fogli. Le aveva detto: «Eccellente lavoro».`);
  },
  // Secondo giorno: i nomi
  async C => {
    await siedi(C, 'tavolo2');
    await D(C, `| Il secondo giorno la pagnotta non c'è più. Ci sono due elenchi.`);
    await di(C, 'nostri');
    const p = S.flags.dettoTr.nostri;
    await D(C, `| ${p[2] === 2 ? 'Ragna chiude il coltellino della mela. Lo scatto si sente fino in fondo alla stanza.' : p[2] === 1 ? 'Ragna aggrotta la fronte, come davanti a un vestito troppo elegante.' : 'Ragna appoggia le due mani sull\'elenco, come per tenerlo fermo.'}`);
    await di(C, 'nomi'); segna(1);
    await D(C, [`| Belcastro non dice niente. Prende la penna, e in fondo all'elenco, accanto alla prima riga vuota, scrive: «fratello».
      | Poi alla seconda. Poi alla terza. Le fa tutte e quarantuno, e ci mette dieci minuti.
      ragnaTr t| *Brùn.*
      | Non c'è bisogno di tradurlo. Vanda tace. È la prima volta, in due giorni, che il silenzio è uguale da tutte e due le parti.`, `| Belcastro annuisce, e volta pagina.
      ghitaTr s| «In un bel posto»? Che posto? Si può andare a trovarli?
      | Vanda non sa rispondere. Ragna non ha parlato di nessun bel posto. Ha parlato di quarantuno uomini in una fossa coi suoi.
      | Ghita scrive sul suo foglio: «chiedere del bel posto». Lo sottolinea.`, `| Belcastro si rimette il cappello.
      ghitaTr a| Dove c'era *spazio*?
      | Orm non ha capito le parole. Ha capito la faccia. Appoggia la mano sul fucile, e Ghita sul suo, e per un momento la riga per terra è larga come un fiume.
      | È Celso che passa in mezzo, col brodo. Lo versa piano. Ci mette il più possibile.`][tonoTr(1)] + `
      @wait 600
      | I prigionieri si scambieranno domani, alla firma. Su questo sono d'accordo.
      belcastroTr n| Resta solo il primo articolo. Come è cominciata.
      | Traducendo, Vanda sente la propria voce che si abbassa.
      ragnaTr n| *I morn.*
      vandaTr n| «Domani.»`);
  },
  // Seconda notte: la stalla
  async C => {
    await palco(C, 'stalla', 700); C.music('triste');
    await D(C, `| Nella stalla ci sono due mule, una lanterna, e Timo con il quaderno sulle ginocchia.
      timoTr n| Chiudi la porta, per favore. Entra freddo.
      @wait 700
      vandaTr n| Questa era una frase intera.
      timoTr t| Sì.
      vandaTr n| Senza accento.
      timoTr t| Ho studiato sul suo frasario. Poi su tutto quello che trovavo. Mi hanno detto di dire «dodici parole», e di scrivere ogni volta che lei cambiava qualcosa.
      ${tonoTr(0) || tonoTr(1) ? 'timoTr n| Qualche volta l\'ha cambiata. L\'ho scritto. Ho scritto anche che secondo me voleva aiutare.' : 'timoTr f| Il quaderno è vuoto. Due giorni, e non ha cambiato niente. Non sapevo più che cosa scrivere, così ho disegnato le mule.'}
      vandaTr a| E il generale? Lo legge, il quaderno?
      @wait 600
      timoTr t| Al generale non serve. Il generale parla la vostra lingua meglio di me.
      @wait 800
      vandaTr s| ...
      | Il sale. La battuta sul brodo. La piega in mezzo alle sopracciglia.
      vandaTr n| Anche Belcastro.
      timoTr t| Anche Belcastro. Hanno studiato insieme, da ragazzi.
      vandaTr n| E allora io che cosa ci faccio, seduta in mezzo?`);
    await D(C, `| Timo tira fuori un foglio dal fondo del quaderno. È vecchio, piegato in quattro.
      timoTr t| Questo era nella borsa del generale. È la sua lettera. Quella di cinque anni fa. Ce la mandaste indietro, con la dichiarazione di guerra. Come prova.
      | Vanda riconosce la propria calligrafia. «Il Prato Alto è di tutti e due.»
      | Sopra, una riga dritta. E accanto un'altra mano: «nostro».
      @wait 1100
      vandaTr t| L'avevo scritto giusto.
      timoTr t| L'ha scritto giusto.
      vandaTr t| È la mano di Belcastro.
      timoTr n| Il generale se n'è accorta la mattina dopo. Bastava una lettera di risposta. Ma anche da noi c'era chi voleva quel prato.
      | Una mula sbuffa. Fuori, Orm batte i piedi per il freddo, uno per parte della riga.
      vandaTr n| Hanno bisogno di qualcuno che si sia sbagliato.
      timoTr t| Domani, il primo articolo. Lo hanno scritto insieme, loro due. Se firma, la guerra finisce a mezzanotte.
      vandaTr n| E se non firmo?
      timoTr t| Non lo so. Questo non l'hanno scritto.`);
    (S.flags.visTr ||= {}).lettera = 1; // il foglio ce l'ha comunque
  },
];

// ---------------------------------------------------------------- Terzo giorno: la firma e i tre finali
const COLPI = `| A mezzanotte sparano i tre cannoni, a salve. Uno. Due. Tre. Per la valle c'è chi si butta a terra, per abitudine, e aspetta il fischio.
  @wait 900
  | Il fischio non arriva.`;
const suPerLaMontagna = () => dopoFila() ? `| L'ultimo foglio della notte lo scrive Vanda, per i passi di montagna, dove nessuno sa ancora niente. «Restate dove siete. Verranno a prendervi loro, con le lanterne e un telo bianco.»
  vandaTr n| È chiaro? Si può capire male?
  timoTr n| È chiarissimo. Basta leggerlo.` : `| Orm e Ghita partono per i passi di montagna con le lanterne accese e il telo bianco. Lì nessuno sa ancora niente.`;
export async function ultima(C) {
  await siedi(C, 'tavolo3');
  await D(C, `| Il terzo giorno, sul tavolo, c'è un foglio solo. Due colonne, due lingue.
    belcastroTr n| Signora Vanda. Oggi facciamo la storia. Ha dormito?
    vandaTr n| No.
    | Ragna detta il primo articolo. Lo dice guardando il foglio. È la prima volta che non guarda in faccia nessuno.`);
  const v = await di(C, 'errore'), dura = v[2] === 2 || v[0] === 2;
  await D(C, `${dura ? `@wait 900
    | Non si muove nessuno. Ragna aveva detto un'altra cosa. Lo sa lei, e lo sa Belcastro, che la sua lingua non dovrebbe capirla.
    belcastroTr n| ...Il generale non ha detto questo.
    vandaTr n| E lei come lo sa, maresciallo?` : `| Belcastro annuisce prima della fine. Prima che Vanda abbia tradotto l'ultima parola.
    vandaTr n| Vi ho sentito annuire tutti e due, in tre giorni, sempre un po' prima.
    belcastroTr n| ...Prima di che cosa?
    vandaTr n| Di me.`}
    @wait 700
    | Vanda mette sul tavolo il foglio piegato in quattro. Lo mette esattamente sulla riga.
    ragnaTr t| Timo.
    | L'ha detto senza accento. Nella lingua di qua.
    belcastroTr n| Fuori tutti. Restano la signora, il generale e il ragazzo.`);
  await D(C, `belcastroTr n| Bene. Allora parliamo una lingua sola. Quale preferisce?
    vandaTr a| Perché?
    belcastroTr t| Il prato? Il prato era una scusa. Avevamo paura che lo prendeste voi. Avevo il righello in mano. Ci ho messo un secondo.
    ragnaTr t| Io ci ho messo di più. Una notte intera. Potevo scrivergli: «Hai capito male». Lo sapevo, che non aveva capito male.
    vandaTr a| E io cinque anni.
    @wait 800
    belcastroTr n| Senta. Se domani dico ai miei che la guerra l'ho cominciata io, con un righello, non torna a casa nessuno. Continuano. Per rabbia. Per far valere qualcosa a chi è morto.
    ragnaTr n| E i miei uguale. Ma un errore... un errore si perdona. Nessuno spara a un vocabolario.
    belcastroTr n| Serve un nome solo. A mezzanotte sparano a salve, e lunedì trecentododici persone dormono a casa. Lei ha portato messaggi da una stanza all'altra tutta la vita. Questo è l'ultimo.
    | La riga vuota è lì. Accanto, a matita: «firma della traduttrice».
    | Fuori dalla finestra, Ghita e Orm hanno ricominciato la partita. Aspettano.`);
  const L = ['«Firmo. Ho sbagliato io.»', '«No. Lo leggo a tutti, nelle due lingue.»']; if (fedele()) L.push('«C\'è una parola che non traduco.»');
  const s = await C.choose('Che cosa fa Vanda?', L); S.flags.finTr = s + 1; await FINI[s](C); return fine(C, s);
}
const FINI = [
  async C => {
    C.music('ninna');
    await D(C, `| Vanda prende la penna. È quella buona, quella dell'inchiostro caro.
      vandaTr n| Una cosa sola. Il foglio con la riga lo tengo io.
      belcastroTr n| Signora...
      vandaTr d| Non lo faccio vedere a nessuno. Ma voi due dovete sapere che c'è.
      | Firma. Scrive il suo nome per intero, con la bella calligrafia che hanno i traduttori, quella che nessuno guarda mai.
      ragnaTr t| *Tak.*
      vandaTr n| Non lo dica a me. Lo dica a Timo, che lo scriva.`);
    await palco(C, 'notte', 900); await D(C, COLPI + '\n' + suPerLaMontagna());
    await C.fade(1, 900); await palco(C, 'scuola', 1100); C.music('speranza');
    await D(C, `| Nei libri di scuola, di qua e di là, c'è la stessa frase: «La guerra dei quattro inverni nacque da un errore di traduzione». E poi un nome, fra parentesi.
      | Vanda non ha più tradotto per nessuno. Adesso vive alla dogana. Celso cucina, e lei fa lezione ai bambini, sul tavolo, che è di tutti e due.
      timoTr n| È arrivata la busta del maresciallo. Come ogni anno.
      vandaTr n| Rimandagliela.
      timoTr n| Come ogni anno.
      @wait 600
      ghitaTr n| Signora Vanda, mio figlio oggi ha letto il suo nome sul libro. Mi ha chiesto se era lei.
      vandaTr n| E tu?
      ghitaTr f| Gli ho detto di sì. Gli ho detto: «È quella che ha fatto tornare lo zio Matteo».
      | Vanda non trova la parola. In nessuna delle due lingue. Poi apre il quaderno dei bambini, alla lettera P, dove il frasario non diceva abbastanza, e aggiunge un esempio.`);
  },
  async C => {
    C.music('triste');
    await D(C, `| Vanda non prende la penna. Prende il foglio. Va alla finestra, e la apre.
      belcastroTr s| Signora. Ci pensi. *Ci pensi.*
      vandaTr d| Ci ho pensato cinque anni.`);
    await palco(C, 'cortile', 700);
    await D(C, `| Nel cortile ci sono sessanta soldati. Trenta di qua, trenta di là. Vanda sale sul carro del pane.
      vandaTr d| Questa è la lettera con cui è cominciata la guerra! Ve la leggo com'era. *Àcta: ek les det som det var!*
      | Legge una riga nella lingua di qua, una nella lingua di là. Quando arriva alla parola col segno sopra, la dice due volte. E poi dice chi ha fatto il segno, e chi l'ha visto e ha taciuto.
      @wait 1200
      | Nessuno grida. Sarebbe più facile.
      ghitaTr t| Per... per *quello*?
      ormTr t| *For det?*
      | Ghita si toglie il fucile dalla spalla. Lo appoggia per terra, sulla riga. Orm ci appoggia sopra il suo.
      ghitaTr n| Io vado a riprendermi mio fratello.`);
    await C.fade(1, 900); await palco(C, 'primavera', 1100); C.music('speranza');
    await D(C, `| Quella notte i cannoni non spararono a salve. Nella valle nessuno sparò più, ma nessuno aveva firmato niente, e la notizia salì sui monti con comodo.
      | I due comandanti furono richiamati la mattina dopo. Altri due arrivarono, e vollero ricominciare dall'inizio. La pace vera fu firmata a primavera, sullo stesso tavolo.
      timoTr n| Ventitré giorni.
      vandaTr t| E duecentoundici nomi. Li ho copiati io, nelle due lingue.
      timoTr t| Se avesse firmato...
      vandaTr t| Lo so. Lo so anche in tutte e due.
      @wait 900
      | Il trattato di primavera non parla di errori. Dice: «La guerra cominciò perché due persone, che sapevano la verità, preferirono tacere». Non c'è libro di scuola, di qua o di là, che non lo riporti.
      | Vanda tiene l'elenco nel frasario, a metà, dove si apre da solo. Quando le chiedono se ha fatto bene, traduce la domanda nell'altra lingua, per guadagnare tempo.`);
  },
  async C => {
    C.music('memoria');
    await D(C, `belcastroTr n| Quale parola?
      vandaTr d| Questa.
      | Tira una riga sul primo articolo. Senza righello. Poi scrive, nella colonna di qua: «Il Prato Alto è *vàrd*». E nella colonna di là: «Il Prato Alto è *vàrd*».
      belcastroTr n| Ma da noi non vuol dire niente.
      vandaTr n| Appunto. Chi vuole sapere che cosa vuol dire, dovrà andare di là a chiederlo.
      @wait 700
      vandaTr n| Niente traduzione, niente errore. Niente errore, niente colpevole. E nessuno dei due potrà mai più dire di aver capito «nostro».
      ragnaTr n| I miei vorranno sapere com'è cominciata.
      timoTr n| Ho tre giorni di quaderno, generale. ${tonoTr(0) || tonoTr(1) ? 'Quasi tutto uguale, parola per parola.' : 'Tutto uguale, parola per parola.'} Se lei dice che la signora sbaglia le traduzioni, io devo dire di no. Nelle due lingue.
      | Timo l'ha detto tutto d'un fiato, e adesso è molto rosso.
      @wait 800
      | Ragna guarda Belcastro. Belcastro guarda il foglio con la riga, quello vecchio, in mezzo al tavolo.
      vandaTr n| Quello viene con me. Se il prato torna di qualcuno, lo leggo a voce alta.
      belcastroTr t| ...È un ricatto.
      vandaTr n| È una nota della traduttrice.
      | Ragna ride. Una volta, corta. Poi firma per prima.`);
    await palco(C, 'notte', 900); await D(C, COLPI + '\n' + suPerLaMontagna());
    await C.fade(1, 900); await palco(C, 'prato', 1100); C.music('speranza');
    await D(C, `| A giugno, sul Prato Alto, ci sono due mandrie. I campanacci fanno due note diverse.
      ghitaTr n| Allora? Che cosa vuol dire, *vàrd*?
      ormTr n| Vuol dire... tua mucca mangia, mia mucca mangia. Poi noi mangiamo.
      ghitaTr r| È una parola sola e dice tutto questo?
      ormTr r| È una parola *grande*.
      @wait 600
      | Come sia cominciata la guerra, nei libri di scuola, non c'è. C'è una riga bianca, e una nota in fondo alla pagina: «Vedi traduttrice».
      timoTr n| Ne arrivano due o tre l'anno, a chiedere. Che cosa gli dice?
      vandaTr n| Gli chiedo in che lingua lo vogliono sapere. E poi glielo racconto nell'altra.
      | Nel nuovo frasario, alla lettera V, c'è una parola con accanto uno spazio vuoto. Vanda lo lascia così. È la traduzione migliore che ha trovato.`);
  },
];
async function fine(C, n) {
  chiudi('traduttrice', n); S.obj = ''; S.flags.finita = 1; healAll(); C.save(); await C.fade(1, 1500);
  await C.card('Fine', storia('traduttrice').fini[n]); await C.theEnd();
}
