// Il primo nome: dialoghi, appelli e finali. ATTENZIONE: contiene tutta la trama di questa storia.
// Forte Falco, prima che arrivi la capitana Vesk. Holt ha ventisette anni, due occhi, e gli affidano il registro. Fatti che valgono: «Quando scrivi il nome di uno sul registro, diventa tuo» (story3.js); il piatto per chi arriva, «lo dice sempre» (story6.js); lo stivale, «una lunga storia» (story6.js); in aritmetica prendeva quattro.
// Che cosa è successo davvero: sul registro ci sono quarantaquattro nomi, e nel forte quarantatré persone. Isacco Forse non è mai esistito: la sergente Loris lo ha inventato il primo inverno, perché il quarantaquattresimo rancio andasse a chi arriva affamato al cancello. Chi arriva è Isacco finché non se la sente di dire il suo nome. Sono stati Isacco tutti, uno per volta: anche Holt.
// A che punto si è in S.flags.attoPn (0-2), cose viste in visPn, voti degli appelli in votiPn, prima domanda alla ragazza in primaPn (0 il nome, 1 se ha mangiato), finale in finPn.
import { S, healAll } from '../state.js';
import { D } from './story.js';
import { chiudi, storia } from './storie.js';
import { appello } from '../appello.js';

export const PALCHI64 = {};
const palco = async (C, id, ms = 500) => { await PALCHI64[id](C); await C.fade(0, ms); };
export const NOMI64 = { holtPn: 'Holt', lorisPn: 'Sergente Loris', cosmoPn: 'Cosmo', tesioPn: 'Tesio', ghinoPn: 'Ghino', mirettaPn: 'Ragazza', scarsiPn: 'Caporale Scarsi' };
export const attoPn = () => S.flags?.attoPn || 0, vistoPn = k => !!S.flags?.visPn?.[k];
export const puoChiedere = () => S.flags?.primaPn === 1;
export const OBIETTIVI64 = ['Gira per il forte, poi suona la campana', 'Scopri chi è Isacco, poi suona la campana', 'Leggi i vecchi registri, poi vai al cancello'];

// ---------------------------------------------------------------- Che cosa si guarda. [quello che resta scritto, quello che succede]
export const COSE64 = [
  { statua: ['La targa sotto il falco dice: «Qui si conta chi c\'è». Qualcuno ci ha graffiato sotto: «e chi non c\'è mangia lo stesso».', `| Il falco di pietra, in mezzo al cortile. Sulla targa c'è scritto: «Qui si conta chi c'è».
      | Sotto, con la punta di un coltello, qualcuno ha aggiunto: «e chi non c'è mangia lo stesso».
      holtPn n| Spiritosi.`],
    registro: ['Il registro è più pesante di quanto sembra. Quarantaquattro nomi. In aritmetica prendevo quattro.', `| Il registro. Copertina di cuoio, angoli mangiati. Pesa quanto un bambino di un anno, e bisogna tenerlo allo stesso modo.
      | Holt conta i nomi. Quarantaquattro. Li riconta, perché in aritmetica prendeva quattro. Quarantaquattro.
      holtPn n| Primo rigo: Loris, sergente. Ultimo rigo: Forse, Isacco.
      holtPn s| Forse come cognome, o forse come *forse*?`],
    paga: ['Sulla lista delle paghe Isacco Forse ha firmato tutti i mesi. Ogni volta con una calligrafia diversa.', `| La lista delle paghe. Quarantaquattro righe, quarantaquattro firme.
      | Isacco Forse ha firmato tutti i mesi. A marzo con una F enorme. Ad aprile con una F storta. A maggio con una crocetta, e accanto: «avevo le mani occupate».`] },
  { branda: ['La branda di Isacco è l\'unica rifatta bene. Le lenzuola sono pulite. Il cuscino non ha la conca.', `| La branda di Isacco. È la più vicina alla stufa, il posto migliore della caserma. Nessuno se lo contende.
      | Le coperte sono tirate, le lenzuola fresche di bucato. Holt appoggia una mano sul cuscino. Non c'è la conca di una testa.
      holtPn n| Uno che dorme in piedi.`],
    stivali: ['Sotto la branda di Isacco ci sono undici stivali. Sono tutti spaiati, e di misure diverse. Uno somiglia al mio destro.', `| Sotto la branda c'è una fila di stivali lucidati. Undici. Uno è da gigante, uno da ragazzo. Nessuno fa il paio con un altro.
      | Holt guarda l'ultimo. Poi guarda il suo piede destro, dove da tre anni porta uno stivale di una misura più piccola, che gli rovina la caviglia.
      holtPn s| ...Sono della stessa pelle.`],
    piatto: ['A tavola c\'è un piatto pieno e coperto, tutte le sere, all\'ultimo posto. Al mattino è vuoto e lavato.', `| La tavola è sparecchiata, tranne l'ultimo posto. C'è una scodella piena, con un piatto sopra perché non si freddi.
      holtPn n| Di chi è?
      ghinoPn n| Di Isacco. Mangia tardi.
      holtPn n| E se non viene?
      ghinoPn n| Viene sempre qualcuno.
      | Ghino si morde la lingua. Si vede proprio, il momento in cui se la morde.`] },
  { vecchio1: ['Registro del primo inverno. «Isacco Forse. Zoppica. Due scodelle. Non dice da dove». Dopo nove giorni la riga è tirata, e sotto c\'è scritto: «Tesio».', `| Il registro del primo inverno. L'ultima riga: «Forse, Isacco. Zoppica. Due scodelle. Non dice da dove».
      | Nove giorni dopo la riga è tirata, con cura. Sotto, un altro nome: «Tesio».
      | E sotto ancora, di nuovo: «Forse, Isacco».`],
    vecchio2: ['Secondo inverno. «Isacco Forse. Dice di essere un cuoco. Non è un cuoco». Poi: «Ghino». «Isacco Forse. Conta le uscite quando entra in una stanza». Poi: «Cosmo».', `| Secondo inverno. «Forse, Isacco. Dice di essere un cuoco. Non è un cuoco.» Riga tirata. «Ghino.»
      | «Forse, Isacco. Quando entra in una stanza conta le uscite.» Riga tirata. «Cosmo.»
      | Pagina dopo pagina. Isacco è alto, è basso, ha la tosse, ha paura dei cani, è una donna di sessant'anni, sono due fratelli.
      holtPn t| ...Sono loro. Sono tutti loro.`],
    vecchio3: ['Tre inverni fa. «Isacco Forse. Piange di notte e crede che non si senta. Gli manca uno stivale, dategliene uno». Ventidue giorni. Poi c\'è il mio nome.', `| Tre inverni fa. È la calligrafia della sergente, piccola e dritta.
      | «Forse, Isacco. Arrivato con la neve. Non parla. Piange di notte, e crede che non si senta. Gli manca uno stivale: dategliene uno.»
      @wait 1000
      | Holt smette di leggere. Si guarda il piede destro.
      | La riga è rimasta lì ventidue giorni. Poi è tirata. Sotto, con la stessa penna: «Holt. Lo ha detto a colazione, da solo. Non fateci caso, che si vergogna».
      holtPn c| ...
      holtPn t| Si sentiva, allora.`] },
];

// ---------------------------------------------------------------- Con chi si parla. a la prima volta, b le altre
export const GENTE64 = [
  { lorisPn: { a: `lorisPn n| Domani all'alba parte il carro. Il carro parte, e io ci sono sopra. Il ginocchio ha votato, e ha vinto lui.
      holtPn n| E chi tiene il registro?
      | Lei glielo appoggia sulle braccia. Così, come si passa un secchio.
      holtPn s| Io? Io perdo gli stivali!
      lorisPn n| Il registro è più grosso. Appello alla sera, a mezzanotte e all'alba. Chiami i nomi, ascolti chi risponde. Tutto lì.
      holtPn n| E se non risponde uno?
      lorisPn n| Rispondono sempre. È ascoltare la parte difficile.`, b: `lorisPn n| La campana è lì. Non morde. Gira pure, prima: conviene sapere com'è fatta una cosa, quando te la danno in braccio.` },
    cosmoPn: { a: `cosmoPn n| Holt col registro. Siamo rovinati. L'altro giorno ti sei perso andando al pozzo.
      holtPn n| C'era la nebbia.
      cosmoPn g| C'era il pozzo. Ci sei caduto dentro a metà.`, b: `cosmoPn n| Se mi chiami e non rispondo, sto contando le finestre. È un'abitudine.` },
    tesioPn: { a: `tesioPn n| Isacco? Certo che lo conosco. Alto.
      | Allarga la mano sopra la testa. Dall'altra parte del cortile, Cosmo la allarga all'altezza della cintura.
      holtPn n| Alto.
      tesioPn n| Quando sta in piedi.`, b: `tesioPn n| È un bravo ragazzo, Isacco. Un po' riservato.` } },
  { cosmoPn: { a: `holtPn n| Tesio dice che Isacco è alto. Tu dici basso. Ghino dice che ha la barba.
      cosmoPn n| Se l'è fatta.
      holtPn n| Quando?
      cosmoPn n| Prima di farsela crescere.
      @wait 500
      cosmoPn n| Senti, Holt. Tu l'hai conosciuto bene, Isacco. Meglio di me. Solo che non te lo ricordi così.`, b: `cosmoPn n| Lascialo dormire, Isacco. Ne ha avute, di giornate lunghe.` },
    ghinoPn: { a: `ghinoPn n| Quarantaquattro scodelle, tutte le sere. Io ne faccio quarantaquattro, e quarantaquattro tornano vuote.
      holtPn n| Ma siamo quarantatré.
      ghinoPn s| Sai contare?!
      holtPn n| Ho ricominciato tre volte.
      ghinoPn n| ...Holt. Il comando manda il rancio per quanti nomi ci sono scritti. Io questo ti dico. Il resto non l'hai saputo dal cuoco.`, b: `ghinoPn n| Zuppa di rape. Migliorerà. Non per merito mio.` } },
  { mirettaPn: { a: '', b: `| La ragazza tiene la scodella con due mani. È già vuota. Non la molla lo stesso.
      mirettaPn n| È buona.
      | Dalla cucina, attraverso il muro, qualcuno grida: «Nessuno me l'ha mai detto!»` },
    lorisPn: { a: `lorisPn n| Li hai letti?
      holtPn t| C'ero scritto anch'io.
      lorisPn n| Ventidue giorni. Cosmo ne ha messi quaranta. C'è stato uno che è rimasto Isacco fino a primavera, e poi se n'è andato senza dirlo. Va bene lo stesso.
      holtPn n| Perché non me l'ha detto subito, che non esiste?
      lorisPn n| Chi l'ha detto, che non esiste? Mangia da undici anni.
      @wait 600
      lorisPn n| Un nome è l'ultima cosa che uno ha. Quando arriva qui, a volte gli hanno tolto tutto il resto. Io non gliela chiedo. Gli do un posto, una scodella, e un nome da usare intanto. Poi, quando se la sente, lo dice lui.
      lorisPn n| E allora lo scrivi. E da quel momento è tuo.`, b: `lorisPn n| Fra poco è l'alba. Il registro ce l'hai tu.` },
    tesioPn: { a: `| Tesio ha una spalla fasciata e un sorriso da orecchio a orecchio.
      tesioPn f| Ho visto la lanterna muoversi, giù al bosco. Una lanterna da sola, di notte, o è una strega o è uno che ha freddo.
      holtPn a| E sei uscito senza dirlo a nessuno!
      tesioPn n| L'ho detto a Isacco.`, b: `tesioPn n| La prima volta che sono arrivato io, mi è venuta a prendere lei. Con un ginocchio solo che funzionava.` } },
];

// ---------------------------------------------------------------- Gli appelli. nota: com'è la sua voce sul registro; r: che cosa si è sentito
const V = (id, n, nota, suo, sente, r) => ({ id, n, nota, suo, sente, r });
export const APPELLI = [
  { titolo: 'L\'appello della sera', dice: 'Cinque nomi, cinque «Presente». Ma nel cortile Holt conta quattro persone, e ha contato bene: sono poche.', fatto: 'Isacco. Per lui ha risposto Cosmo, con la mano davanti alla bocca.', nomi: [
    V('lorisPn', 'Loris', 'Voce secca, senza fiato in più', 'secca', 'secca', '«Presente.» Secco, come una porta.'),
    V('cosmoPn', 'Cosmo', 'Fischia sulla S', 'fischio', 'fischio', '«Prezzente!» Con un fischio in mezzo.'),
    V('tesioPn', 'Tesio', 'Grida sempre, anche da vicino', 'grido', 'grido', '«PRESENTE!» Un piccione se ne va.'),
    V('ghinoPn', 'Ghino', 'Parla con la bocca piena', 'piena', 'piena', '«Prefente.» E poi un rumore di pane.'),
    V('isacco', 'Isacco', 'Voce bassa e tranquilla', 'bassa', 'fischio', '«Prezzente...» Piano. Ma con un fischio in mezzo.') ] },
  { titolo: 'L\'appello di mezzanotte', dice: 'In caserma è buio. Cinque «Presente». Holt questa volta tiene gli occhi chiusi, e ascolta e basta.', fatto: 'Tesio. Ha gridato Ghino, con la bocca piena. E Tesio non è in caserma.', nomi: [
    V('isacco', 'Isacco', 'Una voce ogni volta diversa: stasera tocca a Loris, che lo ha detto prima', 'secca', 'secca', '«Presente.» Secco. Loris non finge nemmeno.'),
    V('ghinoPn', 'Ghino', 'Parla con la bocca piena', 'piena', 'piena', '«Prefente.» Sta mangiando. A mezzanotte.'),
    V('tesioPn', 'Tesio', 'Grida sempre, anche da vicino', 'grido', 'piena', '«PREFENTE!» Un grido, e delle briciole.'),
    V('cosmoPn', 'Cosmo', 'Fischia sulla S', 'fischio', 'fischio', '«Prezzente.» Un fischio, vicino alla finestra.'),
    V('torre', 'Uno della torre', 'Risponde dall\'alto, con l\'eco', 'eco', 'eco', '«Presente... sente... sente...»') ] },
];
const chiama = async n => { (S.flags.votiPn ||= {})[n] = (await appello(APPELLI[n])).v; };

// ---------------------------------------------------------------- L'inizio
export async function apertura(C) {
  await palco(C, 'cortile', 1100); C.music('memoria');
  await D(C, `| Forte Falco, autunno. Qualche decina di brande, un pozzo, un cancello. Sul cancello, da tre anni, c'è Holt.
    | Ha ventisette anni e due occhi. Uno stivale gli sta giusto. L'altro no.
    lorisPn n| Holt.
    holtPn s| Non dormivo!
    lorisPn n| Lo so. Russi, quando dormi.
    @wait 500
    lorisPn n| Lascia il cancello. Ho una cosa più pesante.`);
}

// ---------------------------------------------------------------- Dopo ogni momento libero
export const passi = [
  async C => {
    await palco(C, 'cortile'); C.music('ninna');
    await D(C, `| La campana. Il cortile si riempie. Holt apre il registro, e gli cade. Lo raccoglie. Nessuno ride, ed è peggio.
      holtPn d| Appello della sera!
      | Gli altri trentotto rispondono dalle mura, dalle stalle, dalle cucine: sono al loro posto, li vede. Restano questi.`);
    await chiama(0);
    await D(C, `holtPn n| Cosmo. Hai risposto per Isacco.
      cosmoPn s| Io? No!
      holtPn n| Hai fischiato.
      cosmoPn n| ...Anche Isacco fischia.
      @wait 500
      | Holt guarda la sergente. La sergente guarda le nuvole.
      lorisPn n| Il registro ce l'hai tu.
      holtPn n| Qui c'è scritto quarantaquattro, e noi siamo quarantatré. O qualcuno è scappato, o qualcuno ruba una paga.
      lorisPn n| Oppure?
      holtPn n| Oppure cosa?
      lorisPn n| Niente. Ce n'è sempre una terza. Di solito ha fame.`);
  },
  async C => {
    await palco(C, 'branda'); C.music('ninna');
    await D(C, `| Mezzanotte. Holt fa l'appello al buio, a bassa voce, per non svegliare quelli che dormono. Gli rispondono anche loro. L'abitudine è una cosa forte.`);
    await chiama(1);
    await D(C, `holtPn a| Dov'è Tesio?
      | Nessuno risponde. Stavolta nessuno, davvero.
      ghinoPn t| È uscito. C'era una lanterna, giù al bosco. Ha detto: «Vado a vedere chi è».
      holtPn s| Da solo? Di notte? Con i lupi che scendono?
      ghinoPn t| Ha detto che tornava per l'appello.
      | Sul registro, la riga di Tesio è la seconda. Holt la guarda. Fino a stamattina era un nome come un altro.
      holtPn d| Tesio è *mio*. C'è scritto qui. Datemi una lanterna.
      lorisPn n| Due. Vengo anch'io.
      holtPn n| Il ginocchio?
      lorisPn n| Il ginocchio parte domani. Stanotte è ancora in servizio.`);
    await palco(C, 'bosco', 700); C.music('triste');
    await D(C, `| Il bosco. Una lanterna per terra. Una spalla che sanguina, e Tesio che sorride lo stesso.
      tesioPn n| Presente!
      | Dietro di lui c'è una ragazza. Avrà diciassette anni. Indossa una giubba verde della Lega, di due misure più grande, e tiene in mano un bastone come se fosse una spada.
      | E dietro a tutti e due, nel buio, degli occhi. Tanti.
      holtPn d| Sergente. Quanti sono?
      lorisPn n| Tu in aritmetica che voto avevi?`);
    await C.battle('lupiPn', { noflee: 1 }); healAll();
    await palco(C, 'bosco', 500); C.music('memoria');
    await D(C, `| I lupi se ne vanno. La ragazza non abbassa il bastone.
      | Guarda le spille col falco. Guarda il cancello, lontano. Sta contando i passi che ci sono fino al buio.
      | Holt si accorge di avere ancora il registro sotto il braccio. Se l'è portato dietro nel bosco, contro i lupi. Tutti aspettano che dica qualcosa.`);
    S.flags.primaPn = await C.choose('Che cosa le chiede?', ['«Come ti chiami?»', '«Hai mangiato?»']);
    await D(C, S.flags.primaPn ? `holtPn n| Hai mangiato?
      mirettaPn s| ...Che cosa?
      holtPn n| C'è della zuppa. Non è un granché.
      | Il bastone si abbassa di un palmo. Poi di un altro.
      mirettaPn t| ...No. Da martedì.
      | La sergente Loris non dice niente. Cammina davanti, così nessuno le vede la faccia.` : `holtPn n| Come ti chiami?
      | La ragazza fa un passo indietro. Il bastone si alza.
      mirettaPn n| ...Teresina.
      | Ci ha messo troppo. E dice quel nome come si prova una scarpa di un altro.
      holtPn n| Teresina. Bene. Lo scrivo.
      lorisPn n| Non scriverlo.
      holtPn s| Perché?
      lorisPn n| Dalle da mangiare, prima.`);
  },
];
// La ragazza, al corpo di guardia: la prima volta che le si parla
export const ragazza = () => `| La ragazza è seduta vicino alla stufa. È alla terza scodella. La giubba verde è appesa ad asciugare, e dentro il collo c'è cucito un nome: «Corsi, M.».
  | Holt l'ha visto. Lei ha visto che l'ha visto.
  ${S.flags.primaPn ? `mirettaPn n| Non me l'hai chiesto.
  holtPn n| No.
  mirettaPn n| Perché?
  holtPn n| Mi è venuta prima la zuppa.
  | Lei ci pensa. È la prima volta che si appoggia allo schienale.` : `mirettaPn n| Adesso lo scrivi?
  holtPn n| ...Non lo so. È il primo giorno.
  | Lei non si appoggia allo schienale. Tiene i piedi verso la porta.`}
  mirettaPn t| Mio padre aveva un debito. Sono venuti a prendere lui, ma lui non c'era. Allora hanno preso me. Hanno detto: due anni di giubba, e siamo pari. Poi a quelli che finiscono i due anni ne danno altri due.
  mirettaPn t| All'alba saranno qui. Il caporale Scarsi non perde mai niente. Se ne vanta.`;

// ---------------------------------------------------------------- L'alba e i tre finali
export async function ultima(C) {
  await palco(C, 'cancello', 900); C.music('triste');
  await D(C, `| L'alba. Il carro della sergente è pronto, coi cavalli attaccati. Non parte. Davanti al cancello ci sono quattro uomini in verde.
    scarsiPn n| Buongiorno. Caporale Scarsi, Lega di Valmora. Ho perso una recluta. È una cosa che non mi succede.
    holtPn n| Buongiorno.
    scarsiPn n| Voi tenete un registro. Le compagnie devono tenerlo, è nei patti. Chi c'è scritto sopra è vostro, e io non posso toccarlo. Chi non c'è scritto è mio. Semplice, no?
    | Allunga la mano.
    scarsiPn n| Me lo fa vedere?
    @wait 700
    | Holt si volta. La sergente è seduta sul carro, e si sta sistemando il ginocchio con grande attenzione. Quarantadue persone lo guardano. La ragazza è dietro di lui, a due passi.
    | L'ultima riga dice ancora: «Forse, Isacco». Sotto c'è posto per un nome solo.`);
  const L = ['Scrivere il suo nome: «Corsi, M.»', '«È Isacco Forse. È qui da undici anni.»']; if (puoChiedere()) L.push('Fare l\'appello.');
  const s = await C.choose('Il registro è aperto.', L); S.flags.finPn = s + 1; await FINI[s](C); return fine(C, s);
}
const piatto = `| Quella sera Ghino mette in tavola le scodelle. Holt ne aggiunge una, piena, all'ultimo posto, e ci appoggia sopra un piatto perché non si freddi.
      ghinoPn n| Per chi è?
      holtPn n| Per chi arriva.`;
const FINI = [
  async C => {
    C.music('memoria');
    await D(C, `| Holt appoggia il registro sul ginocchio e scrive. Gli viene storto. «Corsi, M. Soldato.»
      | Dietro di lui, qualcuno trattiene il fiato. È lei.
      holtPn d| È nostra. L'ho scritto adesso, ma l'ho scritto.
      scarsiPn n| Con l'inchiostro ancora bagnato.
      holtPn n| Asciuga in fretta. C'è vento.
      scarsiPn n| ...E il debito? Chi c'è scritto sopra è vostro, e sono vostri anche i suoi conti. Centoquaranta corone.
      holtPn n| Le pago io. Un po' al mese.
      scarsiPn n| Quanto prende al mese?
      holtPn n| Tre corone.
      | Il caporale fa il conto. Holt no: preferisce non sapere.`);
    await palco(C, 'tavola', 900); C.music('speranza');
    await D(C, `| Il carro è partito. Loris gli ha stretto la mano e gli ha detto solo: «Hai scritto in fretta».
      | Miretta Corsi resta. Tira bene, si alza presto, non si lamenta. Per un mese non parla con Holt.
      mirettaPn n| Mi hai salvata.
      holtPn n| Be'...
      mirettaPn n| Potevi chiedermelo. Era mio.
      @wait 800
      holtPn t| ...Sì. Hai ragione.
      | Ci mette quattro anni a pagare, e un po' di più a essere perdonato. Da allora, prima di scrivere un nome, aspetta. Anche se piove. Anche se c'è un caporale.
      ${piatto}`);
  },
  async C => {
    C.music('memoria');
    await D(C, `holtPn d| È Isacco Forse. È qui da undici anni. Legga pure.
      | Il caporale legge. Poi guarda la ragazza. Poi rilegge.
      scarsiPn n| Isacco.
      holtPn n| Famiglia numerosa. Avevano finito i nomi.
      scarsiPn n| Avrà diciassette anni.
      cosmoPn n| Li porta bene.
      scarsiPn n| Qui dice: «Alto. Barba».
      tesioPn n| SE L'È FATTA!
      @wait 700
      | Undici anni di paghe firmate, undici anni di ranci. È il soldato con le carte più in ordine di tutta la Marca. Il caporale chiude il registro.
      scarsiPn n| ...Buona giornata, signor Forse.`);
    await palco(C, 'tavola', 900); C.music('speranza');
    await D(C, `| Il carro è partito. Loris rideva così forte che si è dovuta tenere al sedile.
      | Però adesso Isacco esiste. Ha una faccia, una branda con la conca nel cuscino, e un caporale che sa com'è fatto. Quel nome non si può più dare a nessuno.
      | Lei lo porta per nove anni. Non scrive mai a casa, perché non saprebbe come firmare. Poi un giorno va da Holt, che ha i primi capelli grigi.
      mirettaPn n| Miretta. Mi chiamo Miretta. Volevo sentire come suonava.
      | E intanto, quella prima sera, c'era un altro problema: il quarantaquattresimo rancio adesso ha un padrone.
      ${piatto}
      ghinoPn s| E chi ce lo manda?
      holtPn n| Nessuno. È metà del mio.`);
  },
  async C => {
    C.music('memoria');
    await D(C, `| Holt non gli dà il registro. Lo apre, si schiarisce la voce, e chiama.
      holtPn d| Appello dell'alba! Loris!
      lorisPn n| Presente.
      holtPn d| Tesio!
      tesioPn n| PRESENTE!
      | Ghino. Cosmo. Gli altri. Uno per uno, con calma. Il caporale guarda l'orologio. Quarantatré.
      holtPn d| Forse, Isacco!
      @wait 1300
      | Nessuno risponde. Nessuno fischia, nessuno grida, nessuno ha la bocca piena. Quarantatré persone stanno zitte, e nessuna si volta.
      | Holt non si volta nemmeno lui. Aspetta. In aritmetica prendeva quattro, ma ad aspettare è bravissimo: fa la guardia.
      @wait 1300
      mirettaPn n| ...No.
      | Fa un passo avanti.
      mirettaPn d| Corsi, Miretta. *Presente.*
      | Holt scrive. Gli viene dritto.
      scarsiPn n| È la mia recluta! L'ha detto lei!
      lorisPn n| Ha risposto a un appello, caporale. Da adesso non è più un problema tuo. È un problema di quarantaquattro persone. Vuoi contarle?`);
    await palco(C, 'tavola', 900); C.music('speranza');
    await D(C, `| Il caporale le ha contate. Poi è andato via. Tornerà con delle carte, e un conto da pagare: lo divideranno in quarantaquattro.
      | Prima di partire la sergente Loris si è fatta ridare il registro. Ha guardato la riga nuova, e ha tirato quella vecchia. Poi, sotto, ha riscritto: «Forse, Isacco».
      lorisPn n| Il posto si lascia sempre.
      holtPn n| E se non arriva nessuno?
      lorisPn f| Holt. Tu a che ora sei arrivato?
      @wait 700
      holtPn n| ...Tardi. C'era la neve.
      lorisPn n| E la zuppa?
      holtPn t| Era calda.
      ${piatto}`);
  },
];
async function fine(C, n) {
  await D(C, `@wait 600
    | Passano gli inverni. Il registro finisce, e se ne compra un altro. Più grosso.`);
  chiudi('nome', n); S.obj = ''; S.flags.finita = 1; healAll(); C.save(); await C.fade(1, 1500);
  await C.card('Fine', storia('nome').fini[n]); await C.theEnd();
}
