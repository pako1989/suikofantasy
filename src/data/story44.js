// Manca qualcosa: dialoghi, ricette e finali. ATTENZIONE: contiene tutta la trama di questa storia, e viene dopo la storia principale.
// Fosco è chiamato a giudicare una zuppa. Fermi nella storia principale: ventidue anni a togliere l'appetito alla gente, lo chiamavano il Sarto, ha smesso per una pesca; ogni sera lasciava aperta una finestra alla Scuola di Vetro, e se ne sono andati in diciannove, Zaira la quarta (story2.js, chats.js, legami.js).
// Tre giorni (S.flags.giornoFs), tre cose da guardare al giorno (COSE44) e una pentola (PENTOLE, assaggio.js). Com'è venuta sta in S.flags.pentFs (0-2).
import { S } from '../state.js';
import { D } from './story.js';
import { chiudi, storia } from './storie.js';
import { assaggio } from '../assaggio.js';

export const PALCHI44 = {};
const palco = (C, id) => PALCHI44[id](C);
export const NOMI44 = { foscoFs: 'Fosco', quagliaFs: 'Notaia Quaglia', ubaldoFs: 'Ubaldo', cleliaFs: 'Clelia', pioFs: 'Pio' };
export const giornoFs = () => S.flags.giornoFs || 0, vistoFs = k => !!S.flags.vistiFs?.[k], contoFs = () => (S.flags.pentFs || []).reduce((a, b) => a + b, 0);

// ---------------------------------------------------------------- Che cosa si guarda. [quello che resta scritto, quello che succede, la regola: la controlla la prova]
const prima = (a, b) => s => !s.includes(a) || !s.includes(b) || s.indexOf(a) < s.indexOf(b);
export const COSE44 = [
  { tagliere: ['La cipolla va per prima.', `| Il tagliere è consumato in un punto solo, a sinistra, vicino al fuoco. L'incavo ha la forma di mezza cipolla.\nfoscoFs f| Cinquant'anni di cipolle, sempre per prime. Una donna di principi.`, s => s[0] === 'cipolla'],
    dispensa: ['Niente sedano, in questa casa.', `| Vasi, vasetti, barattoli. Ognuno con la sua etichetta. Su uno, vuoto, c'è scritto: «*Sedano. No.*»\nfoscoFs n| Chiaro. Affettuoso. Definitivo.`, s => !s.includes('sedano')],
    grattugia: ['La crosta entra dopo i fagioli.', `| Dietro la grattugia c'è un foglietto unto: «*La crosta DOPO i fagioli, Ubaldo. DOPO.*»\nubaldoFs n| Avevo nove anni.\ncleliaFs n| Ne aveva trenta.`, prima('fagioli', 'crosta')] },
  { botte: ['Il vino a fuoco spento: per ultimo.', `| Una botte piccola, con il mestolo appeso. Sul coperchio, a gesso: «*A FUOCO SPENTO, sennò canta.*»\nfoscoFs n| Il vino che bolle canta, sì. Poi si dimentica le parole.`, s => !s.includes('vino') || s.at(-1) === 'vino'],
    arnia: ['Miele e vino mai nella stessa pentola.', `| Un'arnia dipinta di giallo. Le api vanno e vengono, molto occupate, come impiegate.\npioFs n| La nonna diceva che il miele e il vino litigano. Uno dei due si offende sempre. Di solito il vino.`, s => !(s.includes('miele') && s.includes('vino'))],
    spago: ['I funghi subito dopo il lardo.', `| Funghi infilati in uno spago, ad asciugare. All'inizio dello spago c'è legato un pezzetto di cotenna.\nfoscoFs f| Il lardo apre la strada, i funghi seguono. È scritto con lo spago. Che calligrafia.`, s => !s.includes('funghi') || !s.includes('lardo') || s.indexOf('funghi') === s.indexOf('lardo') + 1] },
  { bottiglia: ['C\'è qualcosa di amaro. Va dopo le castagne.', `| Uno scaffale di conserve. Dietro alle pesche sciroppate, contro il muro, c'è una bottiglia piccola. Vuota. Pulitissima.
      | Sul tappo di ceralacca c'è un segno: un ago, e un filo che ci passa dentro.
      @music null ; wait 900
      | Fosco non la tocca. Rimane con la mano a mezz'aria, come quando si riconosce qualcuno per strada, e si spera di sbagliare.
      quagliaFs n| Olio santo?
      foscoFs c| ...No.
      | L'ago e il filo. Lo mettevano i sarti sulle etichette. Lo metteva anche lui.
      foscoFs t| Notaia, sia gentile. Non la tocchi. Poi si lavi le mani lo stesso.
      | Si mette una goccia d'acqua sul dito, sfiora il bordo, e annusa. Dopo vent'anni è ancora lì. Mandorla, foglia bagnata, buona educazione.
      foscoFs n| Nella pentola ci doveva essere qualcosa di amaro. Dopo le castagne, che sono dolci e coprono. Non serviva al sapore.`, prima('castagne', 'ruta')],
    vaso: ['La ruta c\'è. E il miele va subito dopo.', `| Sotto la finestrella della cantina c'è un vaso. Dentro, una pianta bassa, grigia, con le foglie a cucchiaio. L'unica che qualcuno abbia continuato ad annaffiare.
      pioFs n| Quella è la ruta della nonna. Puzza. Io la annaffio perché lei ha detto: «Le zucche si arrangiano, la ruta no.»
      foscoFs n| ...Tutti i giorni?
      pioFs n| Tutti. Ne metteva un pizzico, e poi il miele, sennò la sputavo.
      | Fosco si siede sul primo gradino. Ruta amara. Due foglie a testa.
      foscoFs c| Lo sapevamo in due. Io, e chi l'ha scoperto a tavola.`, s => s.includes('ruta') && s[s.indexOf('ruta') + 1] === 'miele'],
    tacche: ['Il vino non c\'entra: lo beveva Gualberto.', `| Sul muro ci sono delle tacche, a gruppi di dieci. Fatte con un coltello da cucina.
      quagliaFs n| Bottiglie di vino?
      | Lui passa il dito sulle tacche. Poi prende la misura della bottiglia piccola, con due dita, dall'alto in basso.
      foscoFs n| Una per ogni sera in cui lì dentro il livello era più basso.
      quagliaFs s| Quante sono?
      foscoFs n| Quattrocentododici.
      | L'ultima tacca è lunga, e finisce con un punto. Sotto: «*Gualberto beve solo vino, da stasera. Il vino lo tengo io.*»`, s => !s.includes('vino')] },
];

// ---------------------------------------------------------------- Le pentole
const I = { cipolla: ['Cipolla', '#c8a0d0'], fagioli: ['Fagioli', '#a8503a'], zucca: ['Zucca', '#f0943a'], crosta: ['Crosta', '#e8c860'], pane: ['Pane', '#b8804a'], sedano: ['Sedano', '#8ac05a'], lardo: ['Lardo', '#f0c8c0'], funghi: ['Funghi', '#98704a'], castagne: ['Castagne', '#7a4430'], vino: ['Vino', '#a02a4a'], miele: ['Miele', '#ffb83a'], alloro: ['Alloro', '#5a8a5a'], ruta: ['Ruta', '#9ab0a0'] };
const ing = (...K) => Object.fromEntries(K.map(k => [k, I[k]]));
export const PENTOLE = [
  { titolo: 'La zuppa di Ubaldo', dice: 'Se la ricorda così: «quella del lunedì». Quattro cose, in quest\'ordine. Quale, non lo sa.', ing: ing('fagioli', 'pane', 'cipolla', 'crosta', 'sedano', 'zucca'), sol: ['cipolla', 'fagioli', 'zucca', 'crosta'], prove: 6 },
  { titolo: 'La zuppa di Clelia', dice: '«Quella della festa. Forte. Mi ha fatto piangere, ma ero giovane.» Quattro cose, in ordine.', ing: ing('vino', 'castagne', 'miele', 'funghi', 'cipolla', 'lardo', 'alloro'), sol: ['lardo', 'funghi', 'castagne', 'vino'], prove: 7 },
  { titolo: 'La zuppa di Ersilia', dice: 'Quella vera. Quella di tutte le sere. Nessuno l\'ha mai raccontata, perché nessuno se n\'era accorto.', ing: ing('zucca', 'miele', 'vino', 'cipolla', 'ruta', 'crosta', 'castagne'), sol: ['cipolla', 'castagne', 'ruta', 'miele'], prove: 7 },
];
const saputo = n => Object.entries(COSE44[n]).filter(([k]) => vistoFs(k)).map(([, v]) => v[0]);
const cucina = async (C, n) => { const r = await assaggio({ ...PENTOLE[n], sa: saputo(n) }); (S.flags.pentFs ||= [])[n] = r.v; return r.v; };

// ---------------------------------------------------------------- L'arrivo
export async function apertura(C) {
  await palco(C, 'tavola'); C.music('villaggio'); await C.fade(0, 1200);
  await D(C, `| Per ventidue anni Fosco ha cucinato per persone che non arrivavano alla frutta. Era il suo mestiere. Lo faceva benissimo.
    | Poi ha assaggiato una pesca. Adesso fa il cuoco, e alla fine del pranzo la gente si alza. Lui ogni volta ci rimane bene.
    quagliaFs d| Silenzio, prego! Notaia Perpetua Quaglia, testamenti, dogane e liti fra vicini. Do lettura.
    quagliaFs n| «*Io, Ersilia Bondi, anni ottantuno, sana di mente e di stomaco, lascio la casa, la vigna e la pentola grande a chi rifà la mia zuppa. Quella di sempre. Giudichi il signor Fosco, cuoco. Non l'ho mai incontrato. Ma quasi.*»
    @wait 700
    foscoFs n| Quasi?
    quagliaFs n| C'è scritto «quasi». Io le parole le leggo, non le giudico.
    ubaldoFs f| Ubaldo, il figlio! Commercio in tappi. La zuppa di mamma la so a memoria. Quella del lunedì! C'erano dentro... delle cose.
    cleliaFs n| Clelia. La nuora. Vedova dell'altro figlio, quello che lavorava. La zuppa era quella della festa, e lui non sa bollire l'acqua.
    pioFs n| Io sono Pio. Ho otto anni. Ho fame.
    foscoFs f| Finalmente qualcuno che capisce di cucina.`);
}
// ---------------------------------------------------------------- Le sere
async function primaSera(C) {
  await palco(C, 'fuochi'); C.music('ninna'); await C.fade(0, 900);
  await D(C, `| La pentola grande è così grande che ha un nome. Si chiama Teresa.
    ubaldoFs f| Allora! Il lunedì! Io tornavo da scuola, e c'era quell'odore... giallo.
    foscoFs n| Giallo.
    ubaldoFs n| Un giallo robusto.
    | Fosco si rimbocca le maniche. Ha avuto clienti più vaghi.`); const v = await cucina(C, 0);
  await palco(C, 'assaggio'); await C.fade(0, 600);
  await D(C, `${v === 2 ? `| Ubaldo mette in bocca il cucchiaio, e gli cascano le spalle. Tutti e quarantasei gli anni gli cascano, dalle spalle.\nubaldoFs t| È lunedì.` : v ? `ubaldoFs n| È... martedì. Quasi mercoledì. Ma ci siamo vicini.\nfoscoFs n| La ringrazio. Un tempo mi dicevano soltanto «ah».` : `| Ubaldo mastica a lungo. È una zuppa, e lui la mastica.\nubaldoFs n| È... originale.\npioFs n| Vuol dire che fa schifo.\nfoscoFs f| Lo so, giovanotto. Ho fatto il tuo stesso mestiere, da piccolo: dire le cose.`}
    cleliaFs n| Buona. Però non è la sua. Manca qualcosa.
    ubaldoFs t| ...Sì. Manca qualcosa.
    | Tutti guardano Pio.
    pioFs n| Manca la nonna.
    @wait 900
    | Nessuno finisce la frase. Clelia si alza a prendere il pane, e ci mette più del necessario.
    foscoFs n| Mi scusi, signorino. Dove si sedeva, la nonna?
    pioFs n| Non si sedeva. Girava. Assaggiava dalle scodelle di tutti. *Prima* di noi. Papà diceva che era golosa.
    | Il cucchiaio di Fosco si ferma. Fosco lo guarda finché non riparte.`);
  await palco(C, 'cortile'); C.music('brina'); await C.fade(0, 900);
  await D(C, `| Mezzanotte. Dal cortile arriva un rumore di pentola che cammina.
    foscoFs n| Teresa?
    | Tre persone stanno portando via la pentola grande. Una ci è dentro.
    @sfx crollo
    quagliaFs a| FERMI! Quel recipiente è parte di un *asse ereditario*!
    | In camicia da notte, con il codice sotto il braccio. Il codice pesa quattro chili. L'ultima volta che l'ha tirato a qualcuno, la causa è finita subito.
    foscoFs n| Signori, vi prego. Domani avete il servizio del pranzo.`); C.music('battaglia'); await C.battle('cuginoFs'); C.music('brina'); await C.fade(0, 500);
  await D(C, `quagliaFs n| Chi vi manda?
    | I tre si guardano. Quello nella pentola alza una mano.
    | «La Trattoria del Cugino. Vogliamo la ricetta. Da noi la zuppa la rimandano indietro. L'ultima volta *con un biglietto*.»
    foscoFs t| Che cosa diceva, il biglietto?
    | «Coraggio.»
    | Fosco ci pensa. Poi gli insegna a fare il soffritto, lì in cortile, a mezzanotte. Ci mettono un'ora. Uno prende appunti sulla manica.`);
}
async function secondaSera(C) {
  await palco(C, 'fuochi2'); C.music('ninna'); await C.fade(0, 900);
  await D(C, `cleliaFs n| La festa della vendemmia. Avevo vent'anni, e mi avevano appena presentata. Lei mi ha messo davanti una scodella e mi ha guardata mangiare.
    cleliaFs n| Come si guarda un ponte quando ci passa sopra un carro.
    foscoFs n| E poi?
    cleliaFs t| E poi ha detto: «Bene. Tu resti viva.» Ho pensato che fosse un modo di dire.
    @wait 700
    foscoFs n| ...È un modo di dire curioso.`); const v = await cucina(C, 1);
  await palco(C, 'assaggio2'); await C.fade(0, 600);
  await D(C, `${v === 2 ? `| Clelia assaggia. Chiude gli occhi. Quando li riapre ha vent'anni, e ce li ha per circa quattro secondi.\ncleliaFs t| Suonavano un valzer. Lui mi ha pestato un piede.` : v ? `cleliaFs n| C'è la festa. La musica è di un'altra festa. Ma si balla.` : `cleliaFs n| Ho mangiato di peggio. A pagamento.\n| Lo dice con gratitudine. Per Clelia è una carezza.`}
    ubaldoFs n| Però...
    cleliaFs n| Sì.
    pioFs n| Manca qualcosa.
    ubaldoFs n| Ha provato il sale?
    | Fosco non lo guarda neanche. Certe domande si perdonano meglio di spalle.
    foscoFs n| Una curiosità. Il marito della signora Ersilia.
    ubaldoFs f| Papà! Gualberto! Quello del ritratto. Un sant'uomo. Voleva vendere la vigna, mamma no. Per anni non si sono detti una parola. E poi, da un giorno all'altro... pace. Lei gli portava la zuppa a letto. Tutte le sere, finché è mancato. Di vecchiaia! Con la scodella in mano!
    foscoFs n| Un matrimonio felice.
    cleliaFs n| Un matrimonio *lungo*.
    | Dal ritratto, Gualberto guarda la pentola. Il pittore gli ha fatto gli occhi un po' troppo aperti.
    pioFs n| La nonna diceva sempre una cosa, quando ci dava la zuppa. «È per chi non si sa.»
    foscoFs s| Come?
    pioFs n| «Un pizzico a tutti. È per chi non si sa.»`);
  await palco(C, 'porta'); C.music(null); await C.fade(0, 900);
  await D(C, `| Quella notte Fosco non dorme. È seduto in cucina, al buio, davanti alla porta della cantina. L'odore passa da sotto. È leggerissimo.
    | Mandorla. Foglia bagnata.
    foscoFs c| No.
    | Esistono molti odori, al mondo. Aspetta che sia mattina, per avere torto con la luce.`);
}
// ---------------------------------------------------------------- Il terzo giorno, tutto di seguito
async function terzo(C) {
  await palco(C, 'fuochi3'); C.music('memoria'); await C.fade(0, 900);
  await D(C, `| Fosco cucina da solo. Ha mandato via tutti con gentilezza, e la notaia con una scusa. La notaia è rimasta dietro la porta. È il suo lavoro.
    foscoFs n| Cipolla. Castagne. Fin qui è una zuppa.
    | Ha in mano due foglie grigie. Le guarda come una lettera senza mittente.
    foscoFs t| E da qui in poi è un'altra cosa.`); const v = await cucina(C, 2);
  await D(C, `${v === 2 ? `| L'amaro arriva dopo, in fondo alla gola, e un attimo più tardi il miele lo prende per mano. È lei. È esattamente lei. Fosco non l'ha mai conosciuta, e la riconosce.` : `| Non torna. Allora scende Pio, in calzini. Assaggia, scuote la testa, sale sullo sgabello. Le sue mani lo sanno: due foglie, poi il cucchiaio di miele, poi lo lecca.\npioFs n| Così. La guardavo tutte le sere.\n| È lei. Fosco non l'ha mai conosciuta, e la riconosce.`}
    @sfx quake ; shake .7
    | Il profumo scende dalle scale della cantina. E sotto, qualcosa si sveglia.`);
  await palco(C, 'radice'); C.music('cella'); await C.fade(0, 700);
  await D(C, `quagliaFs s| La cantina ha appena... respirato.
    | Per quattrocentododici sere una donna ha trovato una goccia di troppo in una scodella, e l'ha buttata lì, in fondo, sulla radice della vite vecchia. Sempre nello stesso punto.
    foscoFs n| Ha bevuto per più di un anno quello che era per lei.
    | La radice si alza. Ha grappoli neri, e un'enorme fame arretrata.
    quagliaFs d| È parte dell'asse ereditario anche questa?
    foscoFs n| No, notaia. Questa è mia.`); C.music('boss'); await C.battle('viteFs'); C.music('memoria'); await C.fade(0, 600);
  await D(C, `| La vite si affloscia. Fosco le versa addosso un mestolo di zuppa. Le radici si aprono piano, come una mano. In mezzo c'è un vasetto, con un foglio arrotolato.
    foscoFs n| «*Al signor Sarto.*»
    @wait 900
    foscoFs c| «*La sua bottiglia l'ha comprata mio marito, vent'anni fa, per via della vigna. L'ho capito alla prima cucchiaiata: sono una cuoca.*»
    foscoFs c| «*Non sapevo mai in quale scodella finisse. In casa c'erano i ragazzi. Così ho curato la pentola: un pizzico a tutti, per chi non si sa. Quattrocentododici sere.*»
    foscoFs c| «*Poi si è ammalato lui, per conto suo, e voleva solo la mia zuppa. Gliel'ho fatta. Ho continuato con la ruta. Ormai era venuta buona così.*»
    foscoFs t| «*Ho chiesto in giro di lei. Mi dicono che adesso fa il cuoco. Allora questa ricetta è sua per metà. Non la butti. Ersilia.*»
    | Fosco piega il foglio in quattro. Poi in otto. Poi non si può più piegare.
    quagliaFs t| Signor Fosco. Io ho visto molti testamenti. Le conviene sedersi.
    foscoFs n| Dopo. Si raffredda.`);
  await palco(C, 'verita'); C.music('ninna'); await C.fade(0, 900);
  await D(C, `| Quattro scodelle. Ubaldo assaggia, e posa il cucchiaio. Clelia assaggia, e non lo posa più.
    pioFs f| C'è!
    ubaldoFs t| È lei. È mamma. Tutte le sere. Che cos'era? Che cosa mancava?
    cleliaFs n| È amara. Sotto. Non me n'ero mai accorta.
    | Lo guardano tutti e tre. Dal muro lo guarda anche Gualberto.`);
  const s = await C.choose('«Che cosa mancava?»', ['Dire tutto', 'Dire solo la propria parte', '«Rosmarino.»']); S.flags.sceltaFs = s; await finale(C, s);
}
// ---------------------------------------------------------------- I finali
export const versoFs = () => { const s = S.flags.sceltaFs; return s === 2 ? 1 : s === 0 && contoFs() >= 3 ? 3 : 2; };
const FINI = () => ({
  1: [['verita', `foscoFs n| Rosmarino.
    ubaldoFs r| Il ROSMARINO! Ma certo! Che stupidi!
    | Clelia guarda la scodella. Poi le mani di lui. Non dice niente, e lo dice con molta precisione.`], ['partenza', `| La casa va a tutti e tre: così decide il giudice, e la notaia mette il timbro. Ubaldo apre una trattoria. Sull'insegna c'è scritto: «*Da Ersilia. Zuppa col rosmarino.*»
    | È buona. I clienti ripuliscono la scodella. Poi, sulla porta, si fermano un momento con il cappello in mano.
    | «Ottima. Manca qualcosa, ma poco.»
    @wait 700
    | Alla Rocca, sul davanzale della cucina, da quell'autunno c'è un vaso grigio che puzza. E il cuoco, la sera, prima di servire, assaggia dalla scodella di tutti.
    | Dicono che sia goloso.`]],
  2: [['verita', `${S.flags.sceltaFs === 0 ? `| Lui racconta. Tutto, dall'inizio. Il marito, la bottiglia, le tacche. Ma ha sbagliato troppe zuppe, in quella cucina, e a metà gli occhi di Ubaldo sono già altrove.
    ubaldoFs a| Papà? Papà era un *sant'uomo*! Lei non sa neanche mettere in fila una cipolla!
    foscoFs t| ...Ha ragione. Allora le dico solo quello che so con certezza. La bottiglia era mia.` : `foscoFs n| Ruta. È un antidoto. In questa casa, vent'anni fa, è arrivata una bottiglia. L'avevo riempita io. Era il mio mestiere.
    foscoFs t| Per chi fosse, non glielo dico.`}
    @wait 900
    | Il silenzio dura quanto una pentola che non bolle. Ubaldo è rosso, poi bianco. Clelia conta qualcosa: gli anni, le scodelle, i posti a tavola. Si volta verso il ritratto. Poi non lo guarda più.
    cleliaFs n| Non me lo dica. L'ho chiesto alla zuppa.
    | Si alza. Prende la quinta scodella. La riempie, la posa davanti a lui, e resta in piedi finché non lo vede sedersi.
    cleliaFs n| Mangi. Un pizzico a tutti.
    foscoFs t| Signora, io non credo di...
    cleliaFs n| Appunto. Per chi non si sa.`], ['partenza', `| La mattina dopo la casa è di chi la vuole, e la vogliono in tre. Il ritratto di Gualberto adesso sta in cantina. Clelia dice che è per l'umidità.
    pioFs n| Torna?
    foscoFs n| Se mi invitate.
    pioFs n| Lunedì c'è la zuppa.
    foscoFs f| Allora lunedì.
    | Ci va. Ogni lunedì, per tutto l'inverno. Arriva sempre in anticipo e bussa sempre, anche se la porta è aperta.`]],
  3: [['verita', `| Fosco si asciuga le mani, si toglie il grembiule e lo piega sulla sedia. Quello che deve dire non si dice in grembiule.
    foscoFs n| Ruta. È un antidoto. Vostro padre comprò una bottiglia da me. Era per lei, per via della vigna. Lei lo scoprì a tavola e non disse niente a nessuno. Curò la pentola. Per più di un anno, ogni sera, ha salvato chiunque ci fosse seduto.
    foscoFs t| Lo chiamavano il Sarto. Sono io.
    @wait 1200
    ubaldoFs t| Papà.
    | Guarda il ritratto. Lo guarda a lungo, come si guarda un conto che non torna e che si è già pagato.
    pioFs n| Quindi la zuppa era buona *contro il nonno*?
    | Clelia fa un rumore. È una risata, o ci assomiglia molto. Poi piange. Poi tutte e due le cose, e Ubaldo le tiene la mano, e la scodella, e non sa quale delle due stia versando.
    ubaldoFs t| E lei gliel'ha portata a letto. Tutte le sere.
    cleliaFs n| Era fatta così. Cucinava per chi c'era.`], ['tavola2', `quagliaFs d| Do lettura della conclusione. La casa va «a chi rifà la mia zuppa». L'ha rifatta il signor Fosco. Tecnicamente, è sua.
    ubaldoFs s| Come, sua?
    foscoFs s| Come, mia?
    quagliaFs n| Io le parole le leggo.
    | Lui guarda la cucina. Teresa, il tagliere con la mezza cipolla, la finestra sopra l'acquaio. Va a provarla. Non chiude bene.
    foscoFs n| Allora ve la rendo. A una condizione. Questa finestra non la fate aggiustare.
    cleliaFs n| Entra freddo.
    foscoFs f| Sì. Entra anche il resto.`], ['finestra', `| Febbraio. La notte più fredda dell'anno. Clelia scende per un rumore e trova, in piedi sull'acquaio, un uomo sulla trentina, magro, con le mani in alto. Si muove senza far scricchiolare niente. Certe cose si imparano da piccoli.
    | «Era aperta», dice lui. «Non rubo. Volevo solo...»
    | Clelia lo guarda come si guarda un ponte. Poi mette sul fuoco Teresa.
    cleliaFs n| Un pizzico a tutti. Si sieda.
    @wait 700
    | Il giorno dopo, alla Rocca, arriva un biglietto. Fosco lo legge in piedi, vicino alla stufa. Lo legge due volte. Poi lo porta a Zaira, senza dire niente.
    | «*Ne è entrato uno. Dice di essere uscito da una finestra al terzo piano, da bambino. Dice che era il settimo. Mangia.*»`]],
});
async function finale(C, s) {
  const f = versoFs(); C.music(f === 1 ? 'triste' : 'speranza'); for (const [q, t] of FINI()[f]) { if (q !== 'verita') { await palco(C, q); await C.fade(0, 1000); } await D(C, t); } await C.fade(1, 1200);
  chiudi('zuppa', f - 1); S.obj = ''; S.flags.finita = 1; await C.narr(`«${storia('zuppa').fini[f - 1]}»`); C.save(); C.theEnd();
}
export const sere = [primaSera, secondaSera, terzo];
export const OBIETTIVI44 = ['Guarda la cucina di Ersilia, poi vai ai fornelli', 'Guarda il cortile, poi torna in cucina', 'Guarda la cantina, poi sali ai fornelli'];

// ---------------------------------------------------------------- Chi c'è in giro
const due = (a, b) => C => D(C, (S.met[a.slice(0, 40)] = (S.met[a.slice(0, 40)] ?? -1) + 1) ? b : a);
export const GENTE44 = [
  { quagliaFs: due(`quagliaFs n| Il testamento è valido. L'ho riletto undici volte. La parola «zuppa» compare otto volte, la parola «figlio» due.`, `quagliaFs n| Se qualcuno litiga, mi chiami. Ho i moduli.`), ubaldoFs: due(`ubaldoFs f| Lei assaggia, io mi commuovo, la notaia timbra. In mezz'ora siamo a posto!`, `ubaldoFs n| Le servono dei tappi? Ne ho per ogni cosa. Anche per le orecchie di Clelia.`), cleliaFs: due(`cleliaFs n| Quella pentola l'ho lavata io per vent'anni. Ubaldo crede che si lavi da sola.`, `cleliaFs n| Guardi pure. Non rompa niente. Se rompe, non me lo dica.`), pioFs: due(`pioFs n| Lei è un cuoco vero? E perché cammina senza fare rumore?\nfoscoFs n| Per non svegliare gli ingredienti.`, `pioFs n| Io ho svegliato una rapa, una volta.`) },
  { quagliaFs: due(`quagliaFs n| La causa più lunga che ho seguito riguardava una gallina. È morta prima della sentenza. Hanno proseguito con l'uovo.`, `quagliaFs n| L'uovo ha vinto.`), ubaldoFs: due(`ubaldoFs n| Stanotte ho sognato mamma. Mi diceva: «Dopo i fagioli, Ubaldo.»`, `ubaldoFs n| Papà quella vigna la voleva vendere a un conte. Meno male che poi ha cambiato idea. Da un giorno all'altro! Un sant'uomo.`), cleliaFs: due(`cleliaFs n| Lei non beve dal bicchiere finché non bevono gli altri. Me ne sono accorta ieri. Lo faceva anche mia suocera.`, `cleliaFs n| Non è una critica. È una cosa che ho visto.`), pioFs: due(`pioFs n| La nonna mi ha insegnato le tabelline con i pizzichi. Cinque scodelle per due foglie fa dieci.\nfoscoFs n| ...Foglie di che cosa?\npioFs n| Della pianta che puzza.`, `pioFs n| Sei scodelle fa dodici. Quando c'erano ospiti.`) },
  { quagliaFs: due(`quagliaFs n| Io sto qui, vicino alle scale. Non è paura. È posizione.`, `quagliaFs n| Quella radice prima era più in là. Lo metto a verbale?`), pioFs: due(`pioFs n| La nonna qui sotto ci veniva da sola. Diceva: «Vado a dare da bere alla vite.» Ma la vite non beve la zuppa.`, `pioFs n| Vero?`) },
];
