// Venerdì da Brando: dialoghi, brindisi e finali. ATTENZIONE: contiene la fine di dieci storie brevi, e viene dopo la storia principale.
// Una sera sola. A tavola c'è chi ha già la sua storia finita (OSPITI), e parla secondo l'ultimo finale visto (come()). Chi manca è una sedia vuota, senza dire di chi.
// Prima si parla con tutti, poi si servono i piatti e Brando dice tre frasi (discorso.js): ognuna è di qualcuno, e gli torna indietro. Le parole di due ospiti insieme stanno in COPPIE45.
import { S } from '../state.js';
import { D } from './story.js';
import { visti } from './finali.js';
import { chiudi, storia, finita } from './storie.js';
import { discorso } from '../discorso.js';

export const PALCHI45 = {};
const palco = (C, id) => PALCHI45[id](C);
export const OSPITI = { corvo: 'guado', selene: 'bugie', runa: 'orme', goran: 'fabbro', fosco: 'zuppa', latta: 'latta', ottavia: 'esame', oreste: 'debito', saya: 'scuse' }; const TUTTI = Object.keys(OSPITI).length; // chi, e la sua storia
// L'ultimo finale visto. Chi aveva finito prima che si tenesse il conto ha solo l'elenco: vale il più lontano
export const come = id => { const v = visti(), q = Object.keys(v.fini?.[id] || {}).map(Number); return v.ultimo?.[id] ?? (q.length ? Math.max(...q) : 0); };
export const presenti = () => S.flags.tavolaVn || Object.keys(OSPITI).filter(k => finita(OSPITI[k]));
export const sentito = k => !!S.flags.sentitiVn?.[k], pronti = () => presenti().every(sentito);
const CONTO = ['zero', 'uno', 'due', 'tre', 'quattro', 'cinque', 'sei', 'sette', 'otto', 'nove', 'dieci', 'undici'];
const f = k => come(OSPITI[k] || k);

// ---------------------------------------------------------------- Prima di cena
export async function apertura(C) {
  S.flags.tavolaVn = presenti(); const n = presenti().length, vuote = TUTTI - n;
  await palco(C, 'prima'); C.music('villaggio'); await C.fade(0, 1400);
  await D(C, `| Un altro venerdì. Da Brando e basta. Tre tavoli sono stati spinti uno contro l'altro, e quello storto fa da capotavola.
    nellaBu n| Balla tutta la fila.
    brando f| È una tavolata viva.
    nellaBu n| È una frana con la tovaglia.
    ${['| Nella ha smesso di essere in prova. Lo ha deciso sua madre, che è arrivata un venerdì, ha assaggiato la minestra, e si è messa il grembiule senza dire una parola.\n    nellaBu n| Oggi mia madre è a comprare il sale. Ne ha preso tanto. Dice che è per *lei*.', '| Il muro dei piatti rotti è alla terza colonna. Nella ha cominciato a rompere quelli brutti per primi.\n    nellaBu n| È una strategia.', '| Sotto le tacche dei piatti rotti c\'è un nome, scritto col gesso da una mano grande. Nella non l\'ha cancellato. Ha solo raddrizzato la prima O.\n    nellaBu n| Sono tornata per il gessetto. Che sia chiaro.\n    brando n| Chiarissimo.'][come('conti')]}
    @wait 400
    nellaBu n| ${CONTO[TUTTI][0].toUpperCase() + CONTO[TUTTI].slice(1)} sedie. Quanti hanno risposto?
    brando n| ${n === TUTTI ? 'Tutti.' : CONTO[n][0].toUpperCase() + CONTO[n].slice(1) + '.'}
    nellaBu ${n === TUTTI ? 's| Tutti *tutti*?' : `n| E ${vuote === 1 ? 'l\'altra' : `le altre ${CONTO[vuote]}`}?`}
    brando ${n === TUTTI ? 't| Tutti. Ho riletto ${CONTO[TUTTI]} volte. Poi ho bruciato la minestra.' : 'n| Le lascio. Una sedia mangia poco.'}`);
  await C.fade(1, 600); await palco(C, 'arrivi'); C.sfx('door'); await C.fade(0, 900);
  for (const k of presenti()) await D(C, ARRIVA[k]);
  await D(C, `nellaBu n| La minestra vuole ancora un quarto d'ora.
    brando n| Allora faccio il giro.
    nellaBu n| E poi, a tavola, tre frasi. L'oste le dice sempre.
    brando s| Tre? *In fila?*
    nellaBu f| Ascolti gli altri, prima. Così le ruba.`);
}
const ARRIVA = {
  corvo: `| La porta si apre e non entra nessuno. Quando si richiude, c'è un uomo con un becco seduto sulla trave.
    brando n| Scendi. La trave non è apparecchiata.
    corvo n| Verificavo le uscite. Sono due e mezza.`,
  selene: `@sfx hit ; wait 300
    | Due colpi esatti. Entra una donna dritta come una riga. Guarda l'orologio, poi il cartello con gli orari, poi Brando.
    selene n| L'invito dice «verso le otto». Verso, da che parte?
    brando f| Da questa. Entra.`,
  runa: `@sfx door ; wait 300
    | Entra il freddo. Poi un muso grigio. Poi, attaccata al muso, una ragazza con una pelle sulle spalle.
    runa n| Grigio dice che la tua porta è bassa.
    brando n| È lui che è alto.
    runa n| Anche questo, dice.`,
  goran: `@sfx door ; wait 300
    | La porta cigola. Smette. Quello che entra è grande quanto lo stipite, e ha già in mano la boccetta dell'olio.
    goran n| Fatto.
    brando f| Buonasera anche a te.`,
  fosco: `| Fosco è in cucina. Nessuno l'ha sentito entrare. Ha già assaggiato la minestra, e ha una mano sugli occhi.
    fosco n| Brando. Che cosa ti ha fatto, il sedano?
    brando a| È un ospite. Gli ospiti stanno di *là*.`,
  latta: `@sfx bolt ; wait 400
    | Sulla soglia si ferma un automa. Si pulisce i piedi sullo stuoino. Uno. L'altro. Poi di nuovo il primo.
    latta f| BUONASERA. HO PORTATO DUE TAZZE. NON BEVO.
    brando t| ...Lo so, per chi è l'altra. Vieni.`,
  ottavia: `| Dietro la porta qualcuno spinge. Poi una voce spiega, con calma, che una porta fatta così deve per forza aprirsi verso dentro.
    @sfx door ; wait 300
    ottavia n| Si tira. L'avevo detto.
    brando n| Hai detto il contrario.
    ottavia f| Come ipotesi.
    | Aspetta un secondo. Brando applaude. Lo fa sempre, con lei, e sempre come se fosse la prima volta.`,
  oreste: `@sfx knock ; wait 300
    oreste d| Permesso! Ser Oreste di Valdombra, per servirvi, e una signora che resta fuori per scelta sua!
    | Alla finestra compare una testa grigia. Guarda la minestra. Poi, con più interesse, le tende.
    brando n| La signora mangia?
    oreste n| Ha già cominciato.`,
  saya: `| Fuori qualcuno spazza la neve dal gradino. Un passo, mezzo giro, un passo. Nessuno gliel'ha chiesto.
    @sfx door ; wait 300
    saya n| Scusi il ritardo.
    nellaBu n| È in anticipo di dieci minuti.
    saya s| Allora scusi l'anticipo.
    brando n| E lui non entra?
    saya f| Appena finisce. Dice che è un bel gradino, e che chi ci abita non se ne cura.`,
};

// ---------------------------------------------------------------- Quello che racconta ognuno, e quello che posa in tavola. Secondo il suo finale
export const PORTA = {
  corvo: () => [`corvo n| ${['Ho portato un fico.\nbrando s| Un fico? A dicembre?\ncorvo n| Viene da un albero che a quell\'altezza non può vivere. Gliel\'abbiamo detto. Non ci ascolta.\ncorvo t| Tre anni che lo piantiamo. Quest\'anno ne ha fatto uno.\n| Lo posa in mezzo alla tavola. È grande come una noce, e molto brutto.\nbrando n| Chi lo mangia?\ncorvo n| Nessuno. È una prova.', 'Ho portato un nodo.\n| È uno spago da legna, legato in un modo che Brando non ha mai visto. Corvo lo posa sul piatto come se fosse di vetro.\ncorvo n| Ogni inverno lascio della legna in un posto. Ogni inverno ne trovo dell\'altra, legata così.\nbrando n| E chi è?\ncorvo n| Potrei scoprirlo in due giorni. È il mio mestiere.\nbrando n| E?\ncorvo f| Due giorni è pochissimo. Non ho mai trovato il tempo.', 'Ho portato una mappa. Vera.\nbrando s| Le fai anche *vere*?\n| Sei case, un pozzo, un fico. Il fico sembra un cavolo.\nbrando n| E questo dov\'è?\ncorvo t| Non c\'è più. Lo metto su tutte le carte. Così chi va in guerra, per un momento, si chiede chi ci abitava.\nbrando n| Funziona?\ncorvo n| Un capitano, uno solo, mi ha chiesto il nome della signora. L\'ho lasciato vincere a carte.'][f('corvo')]}`, 'fico'],
  selene: () => [['selene n| Pane. Di Pietralenta. L\'ha fatto una signora che mente malissimo.\nbrando n| E l\'hai arrestata?\nselene n| Ho mangiato da lei. Sette volte.\nselene f| Il figlio è a casa. Ha ripreso a lamentarsi della minestra. Lei dice che è il rumore più bello che c\'è.\nbrando n| E tu dormi?\nselene n| Nove ore. Ieri dieci. Ho verificato: si può.', 'selene n| Una busta. Mi serve un francobollo.\nbrando n| Ancora il giovedì?\nselene n| Ogni giovedì. Oggi ho scritto che la gamba è guarita, che ha conosciuto una ragazza, e che lei gli fa la minestra troppo salata.\nselene t| Ho dovuto inventare la ragazza. Ci ho messo due ore. Le ho dato i capelli rossi.\nbrando n| E non ti fa male, dire bugie?\nselene n| Le dico a una persona sola. Lei sa che sono bugie. Io so che lo sa.\nselene c| Non trovo la parola, per questa cosa. Di sicuro non è «reato».', 'selene n| Una calza. La seconda è in viaggio.\nbrando s| *Una?*\nselene n| Il ragazzo ha scritto che ne ha perse due. Sua madre ne ha spedite due, da posti diversi. Il postino dice che così, se fermano il sacco, almeno un piede arriva.\nselene f| Ho controllato il percorso. È un buon sistema. L\'ho proposto all\'Impero.\nbrando n| E l\'Impero?\nselene n| Ha chiesto a che cosa servisse la calza.'][f('selene')], 'pane'],
  runa: () => [['runa n| Un pezzo di slitta. Rossa.\n| È un listello dipinto, coi bordi arrotondati da tanti giri di carta vetrata.\nruna n| Oddo ne fa una nuova ogni anno. La piccola cresce. Le vecchie Grigio le mastica.\nbrando n| E lui, la zampa?\nruna t| Quando nevica gli fa male. Allora si sdraia, e la piccola gli ci si siede sopra.\nruna f| È un segreto: pesa troppo. Lui dice di no.', 'runa n| Un cuscino. Per terra, vicino alla stufa.\nbrando n| Per il lupo?\nruna n| Per Isa. Domani. Oggi ha la tosse. Grigio l\'ha contata tre volte ed è uscito malvolentieri.\nruna f| Poi il lupo sul cuscino ci va lui. Ma prima si dice che è per Isa.', 'runa n| Un osso.\n| È storto, e ha dei segni di denti molto piccoli.\nbrando n| ...Grazie.\nruna n| È in prestito. Grigio lo porta alla piccola, lei lo rimanda. Ogni volta torna un po\' più corto.\nruna t| La gente lascia le cose e se ne va. Questo invece va e viene.\nruna f| È la mia cosa preferita che puzza.'][f('runa')], 'osso'],
  goran: () => [['goran n| Cardine.\n| Lo posa sul tavolo. È storto, e pulitissimo.\nbrando n| È per la mia porta?\ngoran n| No. Di Nela.\n| Lascia passare un po\' di tempo. Con Goran si impara a lasciarlo passare.\ngoran t| Viene a Natale. Resta due giorni. Poi tre.\nbrando n| E quest\'anno?\ngoran f| Ha chiesto un letto.', 'goran n| Chiodi. Li ha fatti lei.\n| Sono undici. Nove sono dritti.\nbrando f| Buoni!\ngoran n| Due no.\nbrando n| E perché li hai portati?\ngoran f| Sono i primi.', 'goran n| Mi hanno chiesto un discorso.\n| È la frase più lunga che gli abbia sentito dire dall\'estate. Brando si siede.\nbrando s| Un altro?\ngoran n| Per la ventesima porta. Ho detto di no.\nbrando n| E loro?\ngoran n| Hanno riso. Hanno scritto «no» sul muro. Con la data.\n| Posa sulla tavola un bicchiere scheggiato. È quello con cui hanno brindato.\ngoran f| È un bel no.'][f('goran')], 'cardine'],
  fosco: () => [['fosco n| Un vasetto. Non annusarlo.\n| Troppo tardi.\nbrando a| Che *roba* è?!\nfosco n| Ruta. Serve in una zuppa. Una famiglia crede che ci vada il rosmarino, e io gliel\'ho lasciato credere.\nbrando n| E ti pesa?\nfosco t| La sera, prima di servire, assaggio dalla scodella di tutti. Dicono che sono goloso.\nfosco n| Tu puoi pensarlo. Ma a voce alta di\' «goloso».', 'fosco n| Una scodella.\nbrando n| Ne ho dodici.\nfosco n| Hai dodici piatti fondi. Questa è la quinta di un servizio da quattro. Me la fanno trovare al mio posto ogni lunedì.\nfosco t| Lunedì scorso non c\'era. L\'aveva presa il bambino, per il gatto. Mi hanno chiesto scusa in tre.\nfosco f| Non mi avevano mai chiesto scusa per una scodella. Me la sono fatta prestare per farvela vedere.', 'fosco n| Una finestra.\nbrando s| Hai portato una *finestra*?\nfosco n| Un pezzo. La maniglia. L\'hanno cambiata, perché chiudeva troppo bene.\n| La posa sulla tavola. È di ottone, consumata da una parte sola.\nfosco t| Ne sono entrati altri due. Una mangia in piedi. L\'altro ha chiesto se poteva lavare i piatti, e ha pianto lavandoli.\nfosco f| Zaira ci va la domenica. Bussa *alla porta*. Non l\'avevo mai vista farlo.'][f('fosco')], 'vasetto'],
  latta: () => [['latta n| UNA TAZZA È MIA. UNA TAZZA È SUA.\n| Le posa vicine. Gira i manici nella stessa direzione.\nbrando t| E la coperta?\nlatta n| LA PORTO SEMPRE. C\'È CORRENTE.\nbrando n| Stasera la stufa va a tutta, Latta.\nlatta n| LO SO. SULLA COPERTA LUI DICEVA: «CAPITA». LA TENGO PER QUANDO CAPITA.', 'latta n| UNA TAZZA È MIA. UNA TAZZA È SUA.\n| Dentro la seconda c\'è un cacciavite.\nbrando n| Quello è...\nlatta n| CORRETTO. LO CERCAVA OGNI MATTINA. ERA SEMPRE NELLA SUA MANO.\nlatta t| ADESSO È SEMPRE NELLA MIA. NON L\'HO ANCORA PERSO. CI STO PROVANDO.\nbrando s| A *perderlo*?\nlatta n| PER CERCARLO.', 'latta n| UNA TAZZA È MIA. UNA TAZZA È SUA.\n| Versa il caffelatte in tutte e due. Poi si volta verso Brando.\nlatta n| NE VUOI?\nbrando f| No, grazie. Ceno fra poco.\nlatta n| VA BENE. È LA FRASE CHE MI PIACE DIRE. LE RISPOSTE VANNO BENE TUTTE.'][f('latta')], 'tazze'],
  ottavia: () => [['ottavia n| Una torre.\n| È di legno, piccola, col bordo mangiato da un topo o da un pensiero.\nottavia n| Gioco a scacchi per lettera con una bambina di undici anni. Alla nona mossa mi lascia la torre scoperta. Crede che non me ne accorga.\nbrando n| E tu la prendi?\nottavia t| Lascio scoperta la mia. Sono otto mesi che nessuna delle due vince.\nottavia f| È la partita migliore della mia vita. Non posso pubblicarla.', 'ottavia n| Una banderuola. L\'ho raddrizzata per tre giorni, su un mulino. Poi me l\'hanno spedita.\nbrando n| È storta.\nottavia n| Era dritta. L\'hanno piegata loro, prima di spedirla: settantadue uomini. Dicono che dritta non la riconoscevano.\nbrando n| E segna il vento?\nottavia f| Segna quello dell\'anno scorso. È utilissima, se si vuole capire dove si è sbagliato.', 'ottavia n| Un compito in classe. Il mio.\n| In alto c\'è un voto. È in rosso, ed è scritto con la calligrafia di una bambina.\nbrando s| Insufficiente?\nottavia n| Il lunedì correggo io, il martedì correggono loro. Dicono che ho dimenticato di chiedere come si chiamavano.\nbrando n| E avevano ragione?\nottavia t| Tutti e trenta. È stata una giornata orribile.\nottavia f| Domenica non vedevo l\'ora che tornasse martedì.'][f('ottavia')], 'torre'],
  oreste: () => [['oreste n| Un ramo di pero.\n| Ha undici gemme, e una è già aperta. Qualcuno ci ha legato intorno uno spago, con un nodo da arciere.\noreste n| Il giovedì siamo in quattro, sotto quell\'albero. La signora porta lo stufato. Berengario conta le frecce ad alta voce, e adesso il conto torna.\nbrando n| E il posto accanto?\noreste t| Lo spazzo ancora. Poi ci si siede chi arriva.\noreste f| Ieri un cane. Educatissimo.', 'oreste n| Un quaderno. Non l\'ho scritto io.\n| Ogni pagina ha una calligrafia diversa. Un fratello. Un\'amica. Uno che fischiava. Accanto a un nome c\'è il disegno di un paio di scarpe.\nbrando n| E tu che cosa fai?\noreste n| Reggo l\'inchiostro. E parlo del tempo.\noreste t| La gente dice: non mi ricordo più niente. Poi le si chiede se pioveva.\noreste f| Pioveva quasi sempre.', 'oreste n| Un battente. Di Valdombra.\n| È di ferro, a forma di mano, lucido per l\'uso.\noreste n| Ogni venerdì busso, e la signora apre, e mi dice: lei deve essere un amico di mio figlio.\nbrando n| Ogni *venerdì*?\noreste f| Le viene sempre meglio. L\'ultima volta ha aggiunto: e com\'è cresciuto!\noreste t| Oggi le ho detto che facevo tardi. Mi ha prestato il battente. Così, dice, mi ricordo di tornare.'][f('oreste')], 'pero'],
  saya: () => [['saya n| Un sasso. Scusi.\n| È piatto, tondo e liscio. Lo posa sulla tavola in modo che non faccia rumore.\nsaya n| Si mette sotto il tallone. Me l\'ha spedito una bambina, con un biglietto: «Promemoria».\nbrando n| Promemoria di che cosa?\nsaya t| In autunno abbiamo riacceso il camino, su alla scuola. Il fumo non aveva ancora passato il tetto che erano già tutti sulle scale. Con le pentole.\nsaya f| Eravamo undici. Lei ne aveva confermati undici. Ha contato anche il cinghiale.', 'saya n| Un registro. Delle presenze.\n| Sei righe. Accanto a ogni nome c\'è un segno, e accanto all\'ultimo i segni sono tutti uguali: «nuovo».\nsaya n| Il sesto allievo si iscrive ogni mattina. Mi chiede se è qui che si insegna la spada.\nbrando t| E lei?\nsaya n| Gli dico di sì, e come mi chiamo. Lui dice: che bel nome.\nsaya f| L\'altro giorno l\'ha detto alla pentola. Mi sono offesa. È stato bellissimo.', 'saya n| Una lista. È una copia. L\'originale sta nella sua manica.\n| È una striscia di carta, piegata in tre, e poi un angolo. Brando la apre. Continua ad aprirla.\nbrando s| Quanti *sono*?\nsaya n| Quaranta. Scrive di notte. L\'ultimo è un signore che aveva chiesto la strada.\nsaya t| Al mattino la trova, la legge tutta, e mi dice: quanta gente. Chissà chi ha la fortuna di conoscerla.\nsaya f| In fondo c\'è lei. «Brando (sale).»'][f('saya')], 'sasso'],
};
// Le frasi che Brando può dire a tavola. Quelle degli ospiti si imparano ascoltandoli; le sue ce le ha già, e si sente
const SUE = {
  sale: { t: '«Il sale ce l\'ho messo.»', r: `| Silenzio. Tutti assaggiano. Tutti guardano altrove.\nnellaBu n| Le voglio bene lo stesso.\nbrando a| L'*ho messo*!\n| Dal fondo della tavola qualcuno fa passare la saliera, di mano in mano, senza farsi vedere. La vedono tutti.` },
  lungo: { t: '«Un discorso breve: nel lontano inverno del...»', r: `| Brando arriva fino alla seconda virgola. Nella gli mette in mano il mestolo.\nnellaBu n| Bellissimo. Si raffredda.` },
};
const FRASE = {
  nella: { t: '«Ventuno piatti rotti. Nessuno era vuoto.»', r: `nellaBu s| ...L'ha contato anche lei?\nbrando n| Tutte le sere. Dopo che sei andata a letto.\nnellaBu t| Il quattordici era mezzo vuoto.\nbrando f| Mezzo *pieno*. Era il mio.` },
  corvo: { t: '«Si può portare la legna senza sapere a chi.»', r: `| Corvo guarda la tavola. Il becco nasconde quasi tutto. Quasi.\ncorvo n| Fonte attendibile?\nbrando f| La migliore.\ncorvo f| Allora la metto agli atti.` },
  selene: { t: '«Dormite. Domani provate a dormire un\'ora di più.»', r: `selene n| È un ordine?\nbrando n| È un brindisi.\nselene n| Ne prendo nota come ordine. Funziona meglio.\n| Scrive. Poi, sotto, disegna una casa. È storta, e sembra che ci stia bene qualcuno.` },
  runa: { t: '«Quando torna, puzza. Fatelo entrare lo stesso.»', r: `| Sotto la tavola qualcosa di molto grosso si sposta, e tre persone perdono una scarpa.\nruna f| Dice che ha capito che è lui.\nruna f| Dice anche: grazie, tu.` },
  goran: { t: '«Dopo è una parola lunga. Mangiamo adesso.»', r: `| Goran alza gli occhi dal piatto. Era già vuoto. Lo spinge avanti di un dito.\ngoran n| Ancora.\n| Di tutta la sera, è la parola che a Brando piace di più.` },
  fosco: { t: '«Uno in più si trova sempre. Basta non chiudere bene.»', r: `| Fosco non dice niente. Si alza, va alla finestra, la socchiude di due dita, e torna a sedersi.\nnellaBu n| Entra freddo.\nfosco f| Sì. È lì per quello.` },
  latta: { t: '«Chiedete sempre: hai già cenato?»', r: `| L'automa posa la tazza. Gli occhi si accendono un po' di più.\nlatta n| QUATTRO COPIE. E ADESSO UNA QUI.\nlatta f| STO CONTANDO CHI ASCOLTAVA. TUTTI. È UN BUON POSTO DOVE METTERLA.` },
  ottavia: { t: '«Contateli prima. E contateli dopo.»', r: `| Ottavia posa il bicchiere. Poi fa una cosa che non ha mai fatto: aspetta un secondo, e l'applauso lo comincia lei.\nbrando s| È per me?\nottavia n| Era giusta. Non ho niente da aggiungere.\n| Sta zitta quasi un minuto. Qualcuno, preoccupato, le versa dell'acqua.` },
  oreste: { t: '«È occupato? No. Prego.»', r: `| Ser Oreste si alza. Ci mette un po', per via del ginocchio. Si mette sull'attenti davanti a un oste col mestolo.\noreste t| Quarant'anni ho risposto l'altra cosa.\nbrando n| Lo so.\noreste f| Questa è più corta. E ci sta più gente.` },
  saya: { t: '«Qui non si chiede scusa. Al massimo, dopo cena.»', r: `| Saya apre la bocca. La richiude. Si guarda intorno, cercando qualcosa di cui non scusarsi.\nsaya s| Scusi, è che...\nnellaBu n| Eccola.\nsaya f| Niente. Mi passa il pane?\n| È la prima volta che lo chiede per prima. Dal fondo della tavola ne arrivano quattro.` },
};
export const frasi = () => ({ ...Object.fromEntries(['nella', ...presenti()].filter(sentito).map(k => [k, FRASE[k]])), ...SUE });

// ---------------------------------------------------------------- Due ospiti insieme. Trentasei coppie, una volta sola
export const COPPIE45 = {
  'corvo selene': `selene n| Nove anni fa ho comprato una mappa. Dodici corone. Ho camminato un giorno intero verso un ponte.\ncorvo n| E il ponte?\nselene n| Era un lago.\ncorvo n| ...Bello?\nselene c| Molto. È la cosa peggiore che posso dire di quella mappa.`,
  'corvo runa': `runa n| Hai girato la casa tre volte, prima di entrare.\ncorvo s| Non ho lasciato impronte.\nruna n| No. Hai lasciato i posti dove non volevi lasciarle.\n| Corvo ci pensa per tutta la sera. A un certo punto prende appunti.`,
  'corvo goran': `| Corvo apre una carta e indica un punto a nord, dove c'è scritto «nessuno».\ncorvo n| Questa è vecchia. Quanti siete, adesso?\ngoran n| Ventitré.\n| Lui cancella e corregge. Goran guarda la cifra asciugarsi.\ngoran n| Ventiquattro. In primavera.`,
  'corvo fosco': `corvo n| Da che parte sei entrato?\nfosco n| Da che parte sei entrato tu?\n| Si guardano. È la conversazione più rilassata che abbiano avuto da settimane.`,
  'corvo latta': `latta n| IL BECCO È UN FILTRO?\ncorvo n| È un'abitudine.\nlatta n| ANCHE IL MIO BRACCIO STORTO. POTREBBERO RADDRIZZARLO. POI CHI LO RICONOSCE.`,
  'runa selene': `selene n| Lei non sa mentire. È vero?\nruna n| Sì.\nselene n| Come mi trova?\nruna n| Stanca. Però meno. Hai un occhio più riposato dell'altro.\n| Selene si guarda nel cucchiaio, prima da un lato, poi dall'altro.\nselene s| ...È esatto.`,
  'goran selene': `| Selene controlla la sedia di Goran: quattro gambe, tutte alla stessa altezza.\nselene n| È l'unica dritta di tutta la sala.\ngoran n| L'ho limata.\nselene n| Quando?\ngoran n| Adesso.`,
  'fosco selene': `| La prima scodella è davanti a loro. Selene aspetta che cominci Fosco. Fosco aspetta che cominci Selene.\nnellaBu n| Qual è il problema?\nselene n| Non mangio mai per prima.\nfosco n| Nemmeno io.\n| Vanno avanti così finché Nella infila un cucchiaio in tutte e due le scodelle. Poi li guarda male, da viva.`,
  'latta selene': `latta n| LEI HA SCRITTO: «LICENZA». PER QUANTE ORE È STATA IN LICENZA?\nselene n| Quattro. Poi ho trovato qualcosa da fare.\nlatta n| ANCH'IO. TRENTA SERE. NON POTEVO MUOVERMI. È STATO IL PERIODO IN CUI HO LAVORATO DI PIÙ.`,
  'goran runa': `| Goran e Runa sono seduti vicini. Nessuno dei due parla. Passano così due minuti, poi cinque.\nnellaBu n| Hanno litigato?\nruna s| No. Stiamo chiacchierando.\ngoran n| Sì.`,
  'fosco runa': `| Un muso grigio è appoggiato sulle ginocchia di Fosco. Ha gli occhi di uno che non mangia da un secolo.\nfosco n| Ha già cenato?\nruna n| Due volte. Ma non sa mentire neanche lui: guarda la coda.\n| La coda batte. Un pezzo di formaggio, misteriosamente, cade.`,
  'latta runa': `latta n| IL LUPO RUSSA A OTTANTA BATTITI AL MINUTO.\nruna f| Quando è contento.\nlatta n| HO REGISTRATO. SE UNA NOTTE LUI NON C'È, TE LO FACCIO SENTIRE.\n| Runa non dice niente. Poi si toglie la pelle dalle spalle, e la mette sulle spalle a lui. Non serve. Se la tiene.`,
  'fosco goran': `fosco n| Cipolle?\ngoran n| Tante.\nfosco n| Quante è «tante»?\n| Goran apre una mano. Poi l'altra. Fosco lo guarda con un rispetto nuovo.`,
  'goran latta': `| Quando l'automa si muove, il ginocchio sinistro fa tre note. Goran ha già la boccetta dell'olio in mano.\nlatta n| NO, GRAZIE. È UNA CANZONE.\n| Goran si ferma. Rimette il tappo.\ngoran n| Bella.`,
  'fosco latta': `latta n| ANALISI DELLA MINESTRA. NESSUN VELENO.\n| Fosco smette di mescolare.\nfosco t| È il complimento più bello che mi abbiano fatto in ventidue anni.\nlatta n| NESSUN SALE, ANCHE.\nfosco n| Quello lo dicevamo dopo.`,
  'corvo ottavia': `| Ottavia guarda una carta di Corvo. La guarda da vicino, poi da lontano, poi al contrario.\nottavia n| La quarta casa è fuori posto. Di un dito.\ncorvo n| Sì.\nottavia n| L'hai fatto apposta?\ncorvo n| Secondo te?\n| Ottavia apre la bocca. La richiude. Fuori, da qualche parte, abbaia un cane.\nottavia t| ...Non lo so.\ncorvo f| Ecco. Adesso il metodo lo conosci.`,
  'ottavia selene': `ottavia n| Quante volte ha avuto torto, in vita sua?\nselene n| Due.\nottavia f| Io una. A nove anni.\nselene n| Ha appena sbagliato sala, per appendere il cappotto. Quello è lo stanzino delle scope.\n| Silenzio.\nselene n| Due pari.`,
  'ottavia runa': `runa n| Perché ti fermi, dopo che hai parlato?\nottavia s| Non mi fermo.\nruna n| Un secondo. Sempre. Lo fa anche Grigio, quando porta un osso. Aspetta che gli si dica «bravo».\n| Ottavia cerca un'obiezione. Ne trova tre, tutte deboli.\nruna f| Brava.\n| Ci vuole molto più di un secondo, prima che riesca a rispondere.`,
  'goran ottavia': `| Ottavia parla da undici minuti. Si è già fatta due obiezioni da sola, e le ha vinte tutte e due.\nottavia n| ...e quindi, per necessità, il ponte regge. Lei che cosa ne pensa?\ngoran n| No.\n| Lei rifà i conti sul tovagliolo. Una volta, due. Poi piega il tovagliolo e se lo mette in tasca.\nottavia n| Undici minuti li avrei voluti sapere prima.`,
  'fosco ottavia': `fosco n| Lei ha studiato i veleni?\nottavia n| Quarantadue. A memoria.\nfosco n| Quarantatré.\nottavia s| Qual è il quarantatreesimo?\n| Fosco guarda la pentola di Brando. Poi guarda lei. Non dice niente, da gran signore.`,
  'corvo oreste': `corvo n| Alla seconda battaglia di Colle Ferro dovevo esserci. Avevo il raffreddore. Mi sono addormentato.\n| Oreste posa il cucchiaio. Lo guarda a lungo.\noreste n| Giovanotto. Alla prima c'erano quattromila uomini svegli, e nessuno ha visto niente.\ncorvo t| Avrei dovuto...\noreste f| Dovrebbe mettersi una sciarpa.`,
  'oreste selene': `selene n| Lei per quarant'anni ha dichiarato sempre la stessa cosa. Senza variazioni.\noreste n| Una. Il quinto anno ho detto «forse».\nselene n| E poi?\noreste n| Poi ho chiesto scusa e l'ho tolto.\n| Selene chiude il taccuino, che era aperto per abitudine.\nselene c| Il testimone più attendibile che abbia mai incontrato, e nel fascicolo c'era scritto «matto».`,
  'oreste runa': `runa n| La tua cavalla dice che non sai fare i nodi.\noreste s| Lo dice *lei*?\nruna n| Ogni notte si slega, fa un giro, e si rilega. Così non ci resti male.\n| Oreste guarda la finestra. La finestra mastica.\noreste f| Anche lui non sapeva farli.`,
  'goran oreste': `| Goran si toglie una cosa di tasca e la mette davanti a Oreste. È una lastrina di pietra. Liscia.\noreste s| Non c'è scritto niente.\ngoran n| No.\n| Ci pensa. Con Goran bisogna aspettare, e Oreste è molto bravo ad aspettare.\ngoran n| È per dopo. Tra molto.\noreste f| La voglio storta anch'io.`,
  'fosco oreste': `fosco n| Le verdure le ha spinte sotto il pane.\noreste d| Calunnie!\nfosco n| Sono un professionista. So come si nasconde una cosa in un piatto.\n| Pausa. Oreste sposta il pane. Le carote sono in fila, sull'attenti.\noreste n| ...Aspettavano rinforzi.`,
  'latta oreste': `latta n| IL TUO GINOCCHIO E IL MIO FANNO LA STESSA NOTA. UN FA.\noreste s| Il mio prevede la pioggia.\nlatta n| IL MIO LA TEME.\n| Si guardano le ginocchia. Poi si alzano e si siedono, tre volte, a tempo. È quasi musica.`,
  'oreste ottavia': `ottavia n| Il suo amico invisibile, a scacchi, mi ha battuta quattro volte.\noreste n| Era imbattibile. Barava.\nottavia s| *Barava?* E lei non me l'ha detto?\noreste n| Signora, lei sosteneva che non esistesse.\n| Ottavia apre la bocca. Conta fino a tre. La richiude.\nottavia t| ...Che peccato. Avrei voluto la rivincita.`,
  'latta ottavia': `latta n| HO GIOCATO LA NOSTRA PARTITA DI SCACCHI MENTRE TI SEDEVI. TUTTE LE VERSIONI.\nottavia f| E chi vince?\nlatta n| IN QUASI TUTTE, IO. MA CE N'È UNA IN CUI RIDI. HO SCELTO QUELLA.\n| Ottavia si aggiusta gli occhiali. Ci mette molto, per occhiali così piccoli.\nottavia t| Allora muovi per primo, vigliacco.`,
  'corvo saya': `corvo n| Duecentododici gradini. Sulla mia carta sono duecentoundici.\nsaya n| Uno è rotto. Lo saltano tutti.\ncorvo n| E lei?\nsaya n| Io mi scuso e lo salto.\n| Corvo corregge la carta. Accanto al numero scrive: «più uno, con permesso».`,
  'saya selene': `| Selene sposta la sedia per far passare Saya. Saya sposta la sua per far passare Selene.\nsaya n| Prego.\nselene n| Dopo di lei.\n| Il corridoio è libero da un pezzo. Nessuna delle due passa. Alla fine passa Nella, con le scodelle, in mezzo.`,
  'runa saya': `runa n| Quello che spazza, fuori. Sa di riso e di carta.\nsaya n| È il mio maestro.\nruna n| Grigio gli è andato vicino. Lui gli ha detto buonasera. Poi gli è riandato vicino, e lui gli ha detto buonasera.\nruna f| Grigio c'è andato sei volte. Dice che è la persona più educata che abbia mai conosciuto.`,
  'goran saya': `| Goran le guarda le scarpe. Poi le toglie di mano la spada, la estrae di un dito, la rimette dentro.\ngoran n| Bene.\nsaya f| La olio ogni sera.\ngoran n| Si sente.\nsaya s| Scusi, da che cosa?\ngoran n| Da niente.\n| Per un fabbro è il rumore migliore che possa fare una lama.`,
  'fosco saya': `fosco n| Lei è entrata dalla porta, ha chiesto permesso alla porta, e l'ha ringraziata.\nsaya n| Mi ha fatta passare.\nfosco n| In trent'anni di mestiere non ho mai visto un ingresso così sospetto.\nsaya n| Scusi.\nfosco f| Continui, continui. Nessuno la fermerà mai.`,
  'latta saya': `latta n| LEI HA DETTO «SCUSI» UNDICI VOLTE DA QUANDO È ENTRATA.\nsaya s| Scusi.\nlatta n| DODICI. IO HO UN PROBLEMA SIMILE CON «HAI GIÀ CENATO».\n| Saya ci riflette.\nsaya c| Forse è la stessa parola.\nlatta f| LA METTO VICINA ALL'ALTRA.`,
  'ottavia saya': `ottavia n| Il numero di duelli che ha vinto dimostra che non aveva alcun motivo di scusarsi prima.\nsaya n| Mi scusavo per quello.\nottavia n| Per averli vinti? Ma non poteva ancora *saperlo*.\nsaya n| ...\nottavia s| Lo sapeva.\nsaya c| Scusi.`,
  'oreste saya': `oreste n| Dopo di lei, madamigella.\nsaya n| Scusi, prima lei.\noreste d| Giammai!\nsaya n| Mi permetto di insistere.\n| Si contendono l'ultima fetta di torta. Nessuno dei due la vuole prendere. Un muso grigio passa sotto la tavola e chiude la questione.`,
};
const chiave = (a, b) => [a, b].sort().join(' ');
export const coppiaPer = k => presenti().filter(j => j !== k && sentito(j)).map(j => chiave(j, k)).find(q => COPPIE45[q] && !S.flags.coppieVn?.[q]);
const TACE = { corvo: 'corvo n| Tutto regolare. Lo dico io, quindi controllate.', selene: 'selene n| Ho riposato dodici minuti a occhi aperti. Vada pure.', runa: 'runa n| Grigio dice: quando si mangia?', goran: '| Goran annuisce. È una conversazione intera.', fosco: 'fosco n| La minestra. Io la guardo da qui. Lei lo sente.', latta: 'latta n| ASPETTO. SONO BRAVISSIMO.', oreste: 'oreste n| Il ginocchio dice minestra entro un quarto d\'ora.', ottavia: 'ottavia n| Ho una teoria sulla minestra. La dico dopo, così ho ragione a stomaco pieno.', saya: 'saya n| Aspetto volentieri. Se do fastidio aspetto in piedi.' };
// Chi è a tavola, quando gli si parla: prima la sua storia, poi quelle in due, poi una battuta
export const parla = k => async C => {
  if (!sentito(k)) { await D(C, PORTA[k]()[0]); (S.flags.sentitiVn ||= {})[k] = 1; C.sfx('ok'); return; }
  const q = coppiaPer(k); if (!q) return D(C, TACE[k]); await D(C, COPPIE45[q]); (S.flags.coppieVn ||= {})[q] = 1;
};
export const nella = async C => {
  if (!sentito('nella')) { await D(C, `nellaBu n| Ventuno. Più quello di ieri, che era già incrinato e non lo conto.\nbrando n| Li conti, e io li ricompro.\nnellaBu n| Se vuole smetto.\nbrando n| Di romperli?\nnellaBu f| Di contarli.`); (S.flags.sentitiVn ||= {}).nella = 1; return; }
  const m = presenti().filter(k => !sentito(k)).length; return D(C, m ? `nellaBu n| ${m === 1 ? 'Ce n\'è ancora uno' : `Ce ne sono ancora ${CONTO[m]}`} che ha portato qualcosa. Si vede da come tiene${m === 1 ? '' : 'no'} le mani.` : 'nellaBu n| La minestra è pronta. La pentola è sulla stufa, le tre frasi sono sue.');
};

// ---------------------------------------------------------------- A tavola
export async function cena(C) {
  const n = presenti().length; await palco(C, 'cena'); C.music('ninna'); await C.fade(0, 900);
  await D(C, `| ${n + 2} scodelle. Brando le riempie una per una, e a ognuna batte tre colpi di mestolo sul bordo della pentola.
    @sfx hit ; wait 350 ; sfx hit ; wait 350 ; sfx hit ; wait 500
    | In mezzo alla tavola c'è quello che hanno portato. Non si mangia quasi niente.
    nellaBu n| Le tre frasi.
    | Brando si alza. È la parte che gli viene peggio: gli tremano le ginocchia, e balla tutta la fila.`);
  const V = frasi(), L = await discorso({ titolo: 'Tre frasi in piedi', dice: 'Quello che si è sentito prima di cena si può restituire. In quest\'ordine.', max: 3, voci: V, tasto: 'Alza il bicchiere' }); S.flags.detteVn = L;
  for (const k of L) await D(C, `brando n| ${V[k].t.slice(1, -1)}\n${V[k].r}`);
  const sue = L.filter(k => SUE[k]).length;
  await D(C, sue ? `nellaBu n| ${sue === 2 ? 'Una su tre era buona.' : 'Due su tre erano buone.'}\nbrando n| È la mia media col sale.` : `| Nessuno applaude. Mangiano. Per un oste è molto meglio.\nnellaBu f| Le ha rubate tutte.\nbrando f| Erano le migliori della sala.`);
  return finale(C);
}
async function finale(C) {
  const n = presenti().length; await C.fade(1, 900); await palco(C, 'tardi'); C.music('memoria'); await C.fade(0, 1200);
  await D(C, `| Tardi. La stufa è bassa. Se ne vanno uno alla volta, e ognuno, passando, raddrizza la propria sedia.
    | Quello che hanno portato resta sulla tavola. Nella fa per toglierlo. Poi prende uno strofinaccio e ci spolvera intorno.
    nellaBu n| E ${n < TUTTI ? 'le altre sedie' : 'le sedie'}?
    brando n| Lasciale fuori.`);
  await D(C, n < TUTTI ? `nellaBu n| ${TUTTI - n === 1 ? 'Ne manca uno' : `Ne mancano ${CONTO[TUTTI - n]}`}.
    brando n| Non mancano. Arrivano.
    | Prende il gessetto. Sul muro, dall'altra parte rispetto ai piatti rotti, fa una colonna nuova. ${n === 1 ? 'Una tacca' : CONTO[n][0].toUpperCase() + CONTO[n].slice(1) + ' tacche'}, e poi lo spazio per ${TUTTI - n === 1 ? 'un\'altra' : `altre ${CONTO[TUTTI - n]}`}.
    nellaBu n| Venerdì prossimo?
    brando f| È sempre venerdì, qui. Basta apparecchiare.` : `| Nella conta le sedie. Le riconta. Va al muro, controlla le tacche, e torna.
    nellaBu s| Sono ${CONTO[TUTTI + 1]}.
    brando n| ${CONTO[TUTTI][0].toUpperCase() + CONTO[TUTTI].slice(1)}.
    nellaBu n| ${CONTO[TUTTI][0].toUpperCase() + CONTO[TUTTI].slice(1)} c'erano. Una l'ha messa lei. Adesso. L'ho vista.
    @wait 600
    brando t| Una volta me ne sono andato senza gridare. Da allora, ogni sera, ne metto una per chi non mi ha sentito.
    nellaBu n| E se non viene nessuno?
    brando n| Si siede lei. Una sedia, dopo che ha retto per una vita, un po' se lo merita.
    @wait 900 ; sfx hit ; wait 500 ; sfx hit ; wait 500 ; sfx hit ; wait 900
    | Tre colpi. Vuol dire che è buona. Solo che questa volta vengono dalla porta.
    | Fuori c'è qualcuno. Ha freddo, ha visto la luce, e non sa se è tardi.
    brando f| Hai già cenato?
    @sfx door ; wait 700
    nellaBu f| Ventidue scodelle. Vado a romperne una per fare posto.`);
  await C.fade(1, 1200); chiudi('venerdi', n === TUTTI ? 1 : 0); S.obj = ''; S.flags.finita = 1; await C.narr(n === TUTTI ? `«${storia('venerdi').impresa}»` : 'Le sedie libere restano dove sono. Quando una delle altre storie brevi finisce, si torna a cena.'); C.save(); C.theEnd();
}
export const OBIETTIVI45 = { giro: 'Fai il giro: senti che cosa ha portato ognuno', servi: 'La minestra è pronta: vai alla stufa' };
export const COSE45 = {
  muro: C => D(C, `| Ventuno tacche, col gesso. Accanto alla quindicesima c'è scritto «mamma». Non è un piatto. ${come('conti') ? 'È un giorno in cui Nella ha scritto a casa.' : 'È il giorno che è arrivata.'}`),
  sedia: C => D(C, '| Una sedia libera. Qualcuno l\'ha spolverata lo stesso.\n| Sul piatto c\'è un biglietto, col ricciolo: «Quando può».'),
  banco: C => D(C, '| Agnese, Rosa e Tommaso, in fila sul bancone. Stasera hanno tutti e tre un nastro. Nessuno ha il coraggio di chiedere.'),
};
