// «Chi è chi» nelle storie a parte: una riga per ogni persona, che compare solo dopo averla sentita parlare (S.chi, src/chi.js).
// CONTIENE TRAMA. Ogni voce: [ruolo, riga, [condizione, legame], ...]
// - la riga dice solo quello che si sa la prima volta che la persona parla: il resto va in un legame, con la sua condizione
// - condizione: l'id di un'altra persona già incontrata, 'n:Nome' (questa persona adesso si presenta così) o una funzione che legge S.flags
// - 0 al posto di ruolo o riga: vale quello di CHARS (role, bio). '=id' da solo, o al posto del ruolo seguito da ruolo e riga: è la stessa persona di un'altra voce
// - null: comparsa, non si elenca. Chi non ha voce qui prende quella di COMUNI, poi quella di CHARS
export const COMUNI = {
  mercante: ['Mercante', 'Ha una bottega a Ponteluce. Vende quasi tutto, e sa il prezzo del resto.'],
  contadino: ['Contadino', 'Coltiva i campi di Ponteluce e commenta quelli degli altri.'],
  bimbo: ['Bambino di Ponteluce', 'Corre, domanda, tocca. In quest\'ordine.'],
  bimba: ['Bambina di Ponteluce', 'Sa sempre che cosa sta succedendo, e lo dice.'],
  donna: ['Moglie di un minatore', 'Vive a Ponteluce e tiene d\'occhio tutta la piazza.'],
  minatore: ['Capo dei minatori', 'Conosce la miniera di Ponteluce una galleria alla volta.'],
  oste: ['Oste', 'Tiene la locanda di Ponteluce.'],
  fabbro: ['Fabbra', 'Lavora il ferro a Ponteluce. Le sue porte reggono.'],
  cuoco: ['Cuoco del forte', 'Cucina per tutto Forte Falco.'],
  soldato: ['Soldato', 'Sentinella a Forte Falco.'],
  soldatessa: ['Soldatessa', 'Presta servizio a Forte Falco.'],
  sergente: ['Sergente', 'Serve a Forte Falco, e ne conosce ogni porta.'],
  nonna: ['Vedova', 'Parla di suo marito al presente.'],
  anziano: ['Il più vecchio di Ponteluce', 'Ha un ricordo per ogni occasione.'],
  gondoliere: ['Gondoliere', 'Porta la gente sui canali di Portoventa, e intanto ascolta.'],
  maschera: ['Invitata', 'Una signora di Portoventa, mascherata per il Carnevale.'],
  dama: ['Signora di Portoventa', 'Frequenta i salotti e ha un\'opinione su tutti.'],
  celeste: ['Veggente', 'Anziana e cieca. Vede più degli altri lo stesso.'],
  teo: ['Inventore', 'Ripara, smonta, inventa. Dice «non che mi importi» quando gli importa.', ['latta', 'Sta sempre con Latta, e gli parla come a una persona.']],
  latta: ['Automa', 'Grande, di metallo, molto educato.', ['teo', 'È inseparabile da Teo.']],
};
const DOPO = {
  doraX: ['Bambina', 'Sette anni e una scarpa sola. È arrivata col fiume, contando.'],
  registroX: ['Tiene il libro dei nomi', 'Ogni nome ha un posto, e ogni posto un nome solo.'],
  arenZ: ['Campanaro', 'Un altro Aren ancora, coi capelli mezzi bianchi. Ha contato molto.'],
  pesatriceX: [0, 'Pesa i mondi, e si accorge se c\'è qualcosa di troppo.'],
  soldatoX: ['Soldato di guardia', 'Sorveglia il ponte sull\'altra sponda, e senza un ordine non si muove.'],
  vecchiaX: ['Anziana', 'Lavora a maglia sulla riva del fiume. Fa guanti.'],
  gemelloX: ['Ragazzino', 'Ha una bussola rotta e aspetta sua sorella.'],
};
export const CHI = {
  capitana: {
    ilariaB: ['Bambina', 'Ha una sciarpa troppo lunga, ed è sola nella neve.'], holtG: ['Sergente di guardia', 'Di turno alla porta del forte, la notte della neve.', ['ilariaB', 'È lui che apre alla bambina.']],
    holt: [0, 0, ['ilaria', 'È il sergente di Ilaria, da quando lei è capitana.']], tommaso: ['Falegname', 'Abita a Ponteluce.', ['agata', 'È il marito di Agata.']], agata: ['Fornaia', 'Fa il pane a Ponteluce.', ['tommaso', 'È la moglie di Tommaso.']],
    piero: ['Guardiano della chiusa', 'La sente scricchiolare da trent\'anni, e nessuno gli dà retta.'], dravec: ['Capitano imperiale', 'Comanda la Terza Lancia.'],
    ottavia: [0, 0, ['gabelliere', 'Deve soldi all\'esattore Cardo.']], gabelliere: ['Esattore', 'Fa pagare tutto: le visite, la candela, la mora.'], tribuno: ['Tribuno imperiale', 'Comanda i soldati dell\'impero al valico.', ['kasimir', 'Kasimir è un suo ufficiale.']],
    campanaro: ['L\'uomo della campana', 'Porta una maschera.', ['ilaria', 'Conosce Ilaria per nome.']], arenB: ['Bambino', 'Gira con un amico di nome Bruno, che non parla.'], arenS: ['=aren'],
  },
  zaira: {
    zaira: [0, 0, ['clelia', 'È iscritta alla Gilda di Donna Clelia.']], conteZ: ['Conte rovinato', 'Nel suo palazzo non sono rimaste nemmeno le sedie.'], fermo: ['Uomo della Gilda', 'Non parla: mostra cartelli già scritti.', ['clelia', 'Lavora per Donna Clelia.']],
    gildano: ['Socio della Gilda', 'Ladro iscritto e in regola con la quota.'], gildana: ['Socia della Gilda', 'Ha più anni di mestiere di tutti gli altri.'], clelia: ['Capo della Gilda dei Ladri', 'Ha scritto il Regolamento, e offre biscotti all\'anice.'],
    guardiaZ: ['Guardia', 'Lavora al Monte della Pazienza, il banco dei pegni.'], geremia: ['Fornaio', 'Ha impegnato la sua pala al Monte della Pazienza.'], vanni: ['Attore', 'Grandissimo, quando si ricorda le battute.', ['ortensia', 'Gliele suggeriva Ortensia.']],
    ortensia: [0, 0, ['vanni', 'Suggeriva le battute al Grande Vanni.']], nino: [0, 0, ['esattoreL', 'È indietro con le rate del Monte.']], esattoreL: ['Esattore del Monte', 'Passa a riscuotere le rate scadute.'], contabile: ['Contabile del Monte', 'Fa le offerte per conto del Direttore.'], maggiordomo: ['Maggiordomo', 'Sa da quale ingresso deve passare ognuno.'],
  },
  nord: {
    aurelio: ['Capotreno', 'Da quarant\'anni su questa linea, che stanotte fa l\'ultimo viaggio.', ['emma', 'È il superiore di Emma.']], aurelioB: '=aurelio', berta: [0, 0, ['aurelio', 'Lavora da sempre con Aurelio.']],
    tino: ['Passeggero senza biglietto', 'Qualcuno che viaggiava nascosto.'], pace: ['Passeggera', 'Viaggia con una gallina, che si chiama il Generale.'], zoppi: ['Ispettore', 'All\'arrivo deve firmare la chiusura della linea.'],
    isabo: ['Passeggera di prima classe', 'Viaggia per una festa di nozze a Cima Brina.', ['n:Agata', 'In realtà è la cameriera: si era scambiata il posto con la contessa.']], agataT: ['Passeggera di prima classe', 'Viaggia insieme alla contessa.', ['n:Isabò', 'La contessa vera è lei.']], vallettoT: ['Automa', 'Serve in carrozza ristorante.'], operaioT: ['Automa', 'Fa lavori di fatica sulla linea.'],
  },
  primo: {
    arenG: [0, 0, ['ioneT', 'Ha conosciuto Ione qui a Ponteluce.']], arenP: [0, 0, ['ilariaB', 'È il papà della bambina.']], nivesP: ['=nivesU', 'Medica di Ponteluce', 'Adesso è lei il medico del paese.'], brandoU: [0, 0, ['oste', 'Mangia da Gualtiero, e il conto cresce.']], brandoP: ['=brandoU', 'Cuoco, a ore', 'Doveva fermarsi una settimana.'],
    vuoto: ['La torre', 'Una voce senza faccia, che vuole ogni cosa al suo posto.'], ioneP: ['=ioneT', 'Mamma, sarta, fornaia', 'I cucchiai li ha finiti. Adesso conta le mattine.', ['ilariaB', 'È la mamma della bambina.']], ilariaB: ['Bambina', 'Sa contare fino a quaranta e uno.', ['ioneP', 'È la figlia di Ione.']],
    capR: ['Capitano', 'Comanda i rossi, e vuole il ponte.', ['capV', 'Lo stesso ponte che vuole il capitano verde.']], capV: ['Capitano', 'Comanda i verdi, e vuole il ponte.', ['capR', 'Lo stesso ponte che vuole il capitano rosso.']], fanteR: null, fanteV: null,
  },
  rotta: {
    dragan: [0, 0, ['bice', 'È il capitano della Malanotte, la nave di Bice e degli altri.']], bice: [0, 0, ['dragan', 'È la nostroma di Dragan.']], tarcisio: ['Cuoco di bordo', 'Fa da mangiare sulla Malanotte, e si commuove facilmente.'], gegio: [0, 0, ['carmela', 'Sta per sposare Carmela.']], carmela: ['Promessa sposa', 'Domenica si sposa.', ['gegio', 'Con Gegio.']],
    nanni: ['Fuochista', 'Capisce le macchine dal rumore. Le persone, meno.'], greta: ['Ispettrice', 'Dogana di Kharsa. Tiene moltissimo a essere arrivata prima.', ['sassi', 'È in gara con il cavalier Sassi.']], sassi: ['Doganiere', 'Dogana di Valmora. Cortese, purché si sappia.', ['greta', 'È in gara con l\'ispettrice Halm.']],
    zefira: ['Regina del mercato', 'Le mancano solo storie nuove.', ['dragan', 'Aspetta da Dragan un pappagallo.']], ulisse: ['Guardiano di un faro', 'Tiene aperto anche se non viene mai nessuno.'], marfa: ['Anziana di Treluci', 'Accende i lumi del paese.', ['livia', 'Conosce Livia, la maestra, e la sgrida volentieri.']],
  },
  corone: {
    nellaE: ['Profuga', 'Lascia la capitale con un baule di lenzuola.'], predoneE: ['Predone', 'Ferma chi passa sulla strada, e la chiama dogana.'], tobiaE: ['Portiere del palazzo', 'Da quarant\'anni apre e chiude le stesse porte.'], guardiaE: ['Guardia del palazzo', 'È ancora al suo posto. Quasi tutti gli altri no.'],
    cancE: ['Cancelliere', 'Sta chiudendo l\'impero come si chiude un archivio.', ['aethel', 'Conosce Aethel da prima dell\'esilio.']], teclaE: ['Bambina', 'Cerca carta per il suo aquilone.'], marE: ['Maresciallo', 'Vuole bruciare tutto entro l\'alba.'], leoneE: ['Bambino', 'Porta una corona e un titolo molto lungo.'], vespera: [0, 0, ['cancE', 'Lavora nell\'archivio del Cancelliere.']],
  },
  borgo: {
    pepaQ: ['Bambina', 'Sa tutto di tutti, e fa da guida al nuovo postino.'], ersiliaQ: ['Fornaia', 'Vende il pane e ascolta ogni cosa.', ['marisol', 'È la madre di Marisol.']], marisol: [0, 0, ['ersiliaQ', 'È la figlia di Ersilia.']], olimpiaQ: ['Sindaca', 'Organizza la Sagra del Sale. Prima di lunedì non legge niente.'],
    nestoreQ: ['Maestro d\'ascia', 'Lavora il legno in riva all\'acqua.', ['baldoQ', 'È il fratello di Baldo. Non si parlano.']], baldoQ: ['Pescatore', 'Se è una bolletta, è in mare.', ['nestoreQ', 'È il fratello di Nestore. Non si parlano.']],
  },
  torneo: {
    banditoreJ: ['Banditore', 'Annuncia gli incontri, le quote e i propri errori.'], galeazzoJ: ['Conte', 'È il padrone delle Lame di Corte, i favoriti del torneo.'], tagliolaJ: ['Concorrente', 'Non bara: interpreta.'], guardiaJ: ['Guardia', 'Lavora per il Conte.'], ginepraSp: ['Falegname di passaggio', 'Aggiusta quello che si rompe.'],
    gesuaJ: ['Concorrente', 'Combatteva mascherata, con due amiche.', ['mutaJ', 'È lei la Compagnia del Silenzio, con Pinuccia e Amabile.']], nardoJ: ['Arrotino', 'È sotto gli spalti da molto tempo.', ['bruna', 'È il padre di Bruna.']], bruna: [0, 0, ['nardoJ', 'È la figlia di Nardo.']], alaricoJ: ['Campione', 'Vince da sei anni, e comincia a chiedersi perché.', ['galeazzoJ', 'Combatte per il conte Galeazzo.']],
    ippolitaJ: ['Gonfaloniera', 'In città l\'ultima parola è la sua.'], mutaJ: ['Concorrenti', 'Combattono coperti e non parlano mai.'],
  },
  mostro: {
    ottoneY: ['Podestà', 'Ha undici malati e ha scritto al forte quattro volte.'], meoY: ['Bambino', 'Era quello messo peggio, e adesso ha fame.'], zenoY: ['Bevitore di vino', 'Non tocca l\'acqua da quarant\'anni.'], nunzioY: ['Mugnaio', 'È fra i malati. Dice di aver visto il mostro.'],
    sildaY: ['Paesana', 'Va a prendere l\'acqua per tutti.', ['bettaY', 'È la figlia di Betta.']], bettaY: ['Levatrice', 'Ha fatto nascere tutto il paese.', ['sildaY', 'È la madre di Silda.']], roccoY: ['Capo dei Lupai', 'Dà la caccia ai mostri per venderne le corna.'], ivo: [0, 0, ['roccoY', 'Cacciatore anche lui, ma non è dei Lupai.']],
  },
  fantasmi: {
    nilde: [0, 0, ['ademaro', 'Ademaro la accompagna nei casi.']], pellegrino: [0, 0, ['nilde', 'Lavora nell\'ufficio di Nilde.']], ademaro: [0, 0, ['nilde', 'Accompagna Nilde nei casi.']], musettaR: ['Cliente', 'Da undici anni sente un pianoforte che non arriva mai alla fine.'], fulvioR: ['Pianista', 'Aspetta ancora il suo pubblico.', ['musettaR', 'È lui che tiene sveglia la signora Musetta.']],
    bombardaR: ['Cliente', 'Sente passi in soffitta, e gli sparisce il formaggio.'], giannettoR: ['Bambino', 'Sa scrivere, e ha fame.', ['bombardaR', 'Era lui nella soffitta del Colonnello.']], custodeR: ['Custode del cimitero', 'Regola l\'orologio sui pianti della notte.'], almaR: ['Ricamatrice', 'È sepolta con il nome sbagliato, e non le va giù.'], stralciR: ['Avvocato', 'Recupero crediti. Gli interessi sono la parte che preferisce.', ['nilde', 'Vuole riscuotere da Nilde un vecchio debito della ditta.']],
  },
  ricordi: {
    alviseW: ['Fornaio', 'La domenica apparecchia per due, e vive da solo.'], lampW: ['Lampionaio', 'Accende la via la sera.'], severaW: ['Giudice', 'Firma le sentenze con il nome di un\'altra, e non sa perché.'], leteW: ['Dottoressa', 'Dirige la Casa Lete, dove si va a dimenticare.', ['tilla', 'Ha già visto Tilla, quando era più piccola.']],
    ninoW: ['Cliente', 'Ha diciotto corone, un ombrello e una zia che gli manca.', ['bereniceW', 'È il nipote di Berenice.']], bereniceW: ['Ombrellaia', 'Vende ombrelli neri. Dice che sta benissimo.', ['ninoW', 'È la zia di Nino.']],
  },
  dopo1: { ...DOPO, doraX: ['Bambina', 'È arrivata col fiume. Sta contando, e gioca a nascondino.'], arenX: ['Nella memoria di Dora', 'Ha i capelli lunghi, un braccio storto, e sorride moltissimo.', ['doraX', 'Dora giocava a nascondino con lui.']], arenX2: ['Un altro Aren', 'Aspetta seduto, dall\'altra parte.'] },
  dopo2: { ...DOPO, arenX2: [0, 0, ['doraX', 'È stato lui ad affidare Dora al fiume.']], barcaiolaX: 0 },
  dopo3: { ...DOPO, arenX2: [0, 0, ['doraX', 'È stato lui ad affidare Dora al fiume.']], elioUd: ['Soldato', 'Malato, in infermeria.', ['nives', 'Lo cura Nives, che non dorme mai.']], arenM: '=aren', campanaro: ['L\'uomo della campana', 'Porta una maschera.'] },
  dopo4: { ...DOPO, voce: null, arenX2: [0, 0, ['doraX', 'È stato lui ad affidare Dora al fiume.']], secondoTn: ['Bambino', 'Conta ad alta voce. Poi verrà a cercare.'], primoTn: ['Bambino', 'È nascosto da un bel po\', e si annoia.', ['secondoTn', 'Gioca a nascondino con chi conta.']] },
  dopo5: {
    ...DOPO, voce: null, arenX2: [0, 0, ['doraX', 'È stato lui ad affidare Dora al fiume.']], giudiceX: [0, 0, ['primoTn', 'È il fratello di Primo: contava lui.']], primoTn: ['Bambino', 'È rimasto nascosto per molto, molto tempo.', ['giudiceX', 'È il fratello del giudice.']], brandoAp: [0, 0, ['brando', 'Viene da un altro mondo, e su come si cucina non va d\'accordo con Brando.']], nivesAp: [0, 0, ['nives', 'Viene da un altro mondo, come il terzo Aren.']], lattaAp: ['Automa', 'Viene da un altro mondo.', ['latta', 'È uguale a Latta, più o meno.']],
    fornaioAp: ['Fornaio', 'Parla per duemila persone che si alzano alle tre. Gli serve legna.'], pescaAp: ['Pescatrice', 'La sua gente abitava sull\'acqua. La terra le pare troppo zitta.'], montAp: ['Montanaro', 'Non si lamenta. Però il cielo è storto.'], vegliaAp: ['Soldato', 'Quarta compagnia. Non vuole più fare la guardia.'], maestraAp: ['Maestra', 'Trecento alunni, e nessuno arriva in orario.'], gomitoloAp: ['Nonna', 'Tiene legate a un filo milleottocento persone.'],
  },
  giallo: { maestroGi: ['Padrone di Villa Quarzi', 'Costruisce cose che si muovono. Ha invitato tutti a cena.'], cuocoX: [0, 0, ['maestroGi', 'È il cuoco del Maestro.']], attriceX: [0, 0, ['maestroGi', 'È ospite del Maestro.']], orologiaiaX: [0, 0, ['maestroGi', 'È ospite del Maestro.']] },
  posta: {
    lidiaPo: [0, 0, ['delfoPo', 'Lavora per il direttore Delfo.'], ['ferminoPo', 'Fermino la accompagna nel giro.']], delfoPo: ['Direttore', 'Comanda l\'ufficio postale. Le consegne difficili le rimanda a primavera.'], rosalbaPo: ['Mugnaia', 'Tiene la porta sempre aperta: suo marito è un po\' in ritardo.'], pinoPo: ['Segantino', 'Ha un muro in mezzo alla segheria.', ['tilioPo', 'Tilio è suo fratello. Si parlano solo attraverso gli altri.']], tilioPo: ['Segantino', 'Ha un muro in mezzo alla segheria.', ['pinoPo', 'Pino è suo fratello. Si parlano solo attraverso gli altri.']],
    amerigoPo: ['Eremita', 'Non riceve, e non aspetta posta.'], clotildePo: ['Padrona del rifugio', 'Tiene un tavolo riservato da prima che nascesse.'], ofeliaPo: ['Misura il vento', 'Qui non arriva posta: arrivano i dati.', ['ferminoPo', 'Da bambina riceveva le caramelle da Fermino.']], saturninaPo: ['Abitante di Cornovento', 'D\'inverno, lassù, non si vede mai nessuno.'],
  },
  recita: {
    taddeoSp: [0, 0, ['lapoSp', 'È il padre di Lapo.']], lapoSp: [0, 0, ['taddeoSp', 'È il figlio di Taddeo.']], ginepraSp: [0, 0, ['taddeoSp', 'Lavora nella compagnia di Taddeo.']], ursinoSp: ['Ciambellano', 'Parla per il Duca, e conta i minuti di ritardo.'], berengariaSp: ['Prima attrice', 'Doveva fare la regina.', ['taddeoSp', 'È la stella della compagnia di Taddeo.']], fiammettaSp: ['Costumista e attrice', 'Fa di tutto, e lo cuce anche.'], celsoSp: ['Suggeritore', 'Balbetta sempre, tranne quando suggerisce.'],
    ludovicaSp: ['Critica', 'È venuta per scrivere che cosa ne pensa.'], ducaSp: ['Duca', 'Non esce dal castello da vent\'anni. Ha voluto lui questa recita.'], arrigoSp: ['Ragazzo di corte', 'Porta l\'acqua al Duca, e lo osserva.'], guardiaSp: null,
  },
  coperto: {
    tessaCu: [0, 0, ['foscaCu', 'Fosca vorrebbe comprarle la locanda.'], ['olgaCu', 'È la nipote di Olga.']], foscaCu: ['Ostessa', 'Tiene la locanda di sotto, e ha già pronta un\'offerta.'], olindoCu: ['Fornaio', 'I dolci li fa e basta. Non li tocca, dice.'], zaffiraCu: ['Sarta', 'Viene dalla città, e lo ricorda a tutti.'], learcoCu: ['Maestro', 'È qui solo per l\'inverno. Da diciannove anni.'],
    adeleCu: ['Paesana', 'Ha metà di un giardino.', ['egidioCu', 'È la moglie di Egidio. In mezzo c\'è una staccionata.']], egidioCu: ['Paesano', 'Ha l\'altra metà del giardino.', ['adeleCu', 'È il marito di Adele. In mezzo c\'è una staccionata.']], tappoCu: [0, 0, ['tessaCu', 'Serviva già ai tavoli prima di Tessa.']], olgaCu: ['Cuoca', 'Teneva la locanda, e il suo registro.', ['tessaCu', 'È la zia di Tessa.']],
  },
  testimone: {
    daliaTe: [0, 0, ['violaTe', 'È la testimone di Viola.']], martaTe: [0, 0, ['violaTe', 'È la madre di Viola.']], violaTe: [0, 0, ['saverioTe', 'Sposa Saverio.'], ['martaTe', 'È la figlia di Marta.']], irideTe: ['Suocera', 'Si è svegliata scalza, con una rosa nei capelli.', ['saverioTe', 'È la madre dello sposo.']], saverioTe: ['Sposo', 'Oggi si sposa. Quasi certamente.', ['violaTe', 'Con Viola.']],
    basilioTe: ['Sindaco', 'Ha delle oche, e una fascia da portare alla cerimonia.'], placidoTe: ['Parroco', 'Deve celebrare le nozze.'], gemmaTe: ['Musicista', 'Suona la fisarmonica alla festa.'], cosimoTe: 0,
  },
  carovana: {
    ambraCv: [0, 0, ['diomiCv', 'È la figlia di Diomira.']], teseoCv: [0, 0, ['ambraCv', 'Fa la guardia per Ambra.'], ['nerinaCv', 'È il fratello di Nerina.']], osteCv: ['Oste', 'Fa la minestra con metà dell\'acqua.'], nonnaCv: ['Passeggera', 'Fa una sciarpa da sessant\'anni, sempre la stessa.'], liaCv: ['Bambina', 'Porta una conchiglia, e la ascolta.'], beniaCv: ['Costruttore di barche', 'Ne fa una da quarant\'anni, in mezzo alla sabbia.'],
    fulgeCv: ['Compagnia dei Pozzi', 'Ha acqua e fretta, e cerca un posto fino a Foce.'], campanCv: ['Campanaro', 'Suona quando c\'è nebbia: è il regolamento.'], pastoreCv: ['Pastore', 'Ha poche pecore, e le conosce tutte.'], zobeiCv: ['In attesa', 'Aspetta un bambino, fra una settimana o dieci giorni.', ['campanCv', 'Vuole arrivare a Foce: qui c\'è solo Lino.']], nerinaCv: ['Capo dei predoni', 'Fa pagare il passaggio in acqua.', ['teseoCv', 'È la sorella di Teseo.']], predoneCv: ['Predone', 'È destro. Il nome serve a confondere.', ['nerinaCv', 'Prende ordini da Nerina.']],
    ildaCv: ['Studiosa', 'Studia i pesci di pietra del deserto.'], diomiCv: ['Custode di una luce', 'Conta anche lei, da molto tempo.', ['ambraCv', 'È la madre di Ambra.']],
  },
  fratelli: {
    ansaldoFb: ['Traghettatore', 'Porta tutti, da una sponda e dall\'altra.', ['nellinoFb', 'È il padre di Nello.'], ['martinGFb', 'È il padre di Martino.']], nellinoFb: ['Bambino', 'Il più piccolo dei due fratelli.', ['martinGFb', 'È il fratello di Martino.']], martinGFb: ['Ragazzo', 'Il più grande dei due fratelli.', ['nellinoFb', 'È il fratello di Nello.']], martinoFb: ['=martinGFb', 0, 0, ['nellinoFb', 'È il fratello di Nello.']], nelloFb: ['=nellinoFb', 0, 0, ['martinoFb', 'È il fratello di Martino.']],
    redaFb: ['Colonnella', 'Vuole finire la diga, e sa quanti nomi ci sono nel registro.', ['martinoFb', 'È il comandante di Martino.']], regioFb: ['Soldato', 'Ha paura dei tuoni.', ['martinoFb', 'Serve con Martino.']], delmaFb: ['Fornaia di Guado', 'Un forno, dice, non si sposta.'], tullioFb: ['Anziano di Guado', 'Ha ottantun anni e non si muove da casa sua.'], pulceFb: ['Bambino di Guado', 'Si preoccupa dei pesci.'],
    zelindaFb: ['Voce dei Vallivi', 'Guida l\'assemblea: d\'accordo sul non essere d\'accordo.'], vallivoFb: ['Uno dei Vallivi', 'La diga la butterebbe giù subito.'], brascoFb: [0, 0, ['nelloFb', 'Sta con Nello e i Vallivi.']], lauroFb: 0,
  },
  smemora: {
    odillaOb: [0, 0, ['virgilioOb', 'È arrivata in paese col carro di Virgilio.']], emilioOb: ['Sindaco', 'Accoglie tutti con molta allegria. Forse troppa.'], ritaOb: ['Fornaia', 'Ogni tanto le manca una parola.', ['emilioOb', 'Il sindaco la interrompe spesso.']], lelloOb: ['Falegname', 'Fa sedie, e gli vengono piccole.'], matildeOb: ['Magliaia', 'Fa maglie rosse, tutte corte uguali.'], umaOb: ['Bambina', 'L\'unica che si vede in paese.'], ilarioOb: ['Pescatore', 'Pesca dalla riva. Sul lago non ci va.'],
  },
  trasloco: {
    nillaTc: [0, 0, ['isauraTc', 'Isaura è la sua cliente.']], zanobiTc: [0, 0, ['nillaTc', 'Lavora con Nilla, sulla mongolfiera.']], bolliTc: ['Ufficiale giudiziario', 'Ha un elenco, e vuole indietro tutto quello che c\'è scritto.'], lambertoTc: ['Nipote ed erede', 'Dispiaciutissimo per la zia. E per i mobili.', ['bolliTc', 'Clorinda Bolli lavora per la sua eredità.']], mugnaiaTc: ['Mugnaia', 'Le pale del suo mulino sono ferme.'], bandistaTc: ['Maestro della banda', 'Suonava senza pianoforte. Fino a stamattina.'], novizioTc: ['Novizio', 'Vive dove si fa silenzio, e gli pesa.'],
  },
  centralino: {
    amaliaLz: ['Centralinista', 'Lascia il turno di notte dopo quarant\'anni.', ['orsolaLz', 'Ha insegnato il quadro a Orsola.']], orsolaLz: [0, 0, ['amaliaLz', 'Prende il posto di Amalia.']], palmaLz: ['Ostessa', 'Chiama di notte, di solito per suo marito.', ['vannaLz', 'Crede a tutto quello che dice la dottoressa Vanna.']], vannaLz: ['Dottoressa', 'Risponde anche alle due di notte.'], voceLz: ['Una voce', 'Una bambina, da una linea che dovrebbe essere muta.'],
    ersilioLz: ['Abbonato', 'Chiama ogni notte per sapere l\'ora.'], cosmaLz: ['Pastore', 'Conosce la montagna e i suoi pali.'], rovisLz: ['Padrone della cava', 'Ha fatto staccare una linea che gli costava troppo.', ['amaliaLz', 'Amalia lo conosce da quando la cava era di suo padre.']], brizioLz: [0, 0, ['orsolaLz', 'Aggiusta i fili del centralino di Orsola.']],
  },
  carta: {
    lelioCb: ['Maestro di carte', 'Dirige il lavoro all\'Ufficio delle Carte.', ['marziaCb', 'È il maestro di Marzia.']], falkCb: ['Commodoro', 'Paga una spedizione per riempire una macchia bianca.'], sestiliaCb: ['Cercatrice di tesori', 'Segue le carte degli altri. Fa prima.'], ubaldoCb: ['Vecchio dell\'isola', 'Porta una corona di piume, e di carte se ne intende.'], oriaCb: ['Abitante dell\'isola', 'Non le piace chi arriva tardi a tavola.', ['ubaldoCb', 'Vive con Ubaldo e gli altri.']], nuccioCb: ['Bambino dell\'isola', 'Dà i nomi alle cose. È più difficile che disegnarle.'],
    pilarCb: [0, 0, ['falkCb', 'L\'ha assunta il commodoro.']], gaspareCb: [0, 0, ['falkCb', 'L\'ha assunto il commodoro.']], marziaCb: 0,
  },
  drago: {
    gelsaDr: [0, 0, ['manlioDr', 'È la sorella di Manlio.']], manlioDr: [0, 0, ['gelsaDr', 'È il fratello di Gelsa.']], santeDr: [0, 0, ['gelsaDr', 'È il capo di Gelsa e di chi lavora alla Cambiata.']], cencioDr: ['Ragazzo di stalla', 'Corre, conta i cavalli e dà i nomi.', ['gelsaDr', 'Lavora con Gelsa.']], reaDr: ['Capitana', 'Terzo reggimento di Ostemma. Bada alla forma, anche presto al mattino.'], zaveriaDr: ['Cuoca', 'Comanda la tavola della Cambiata, col mestolo.'],
    braceDr: ['Studioso', 'Ufficio zootecnico di Lunigi. Emozionato, per definizione.'], tancrediDr: ['Conte', 'Compra tutto quello che gli piace.'], sgherroDr: null, soldatoDr: null,
  },
  muro: {
    svevaMu: ['Tamburina', 'La più giovane di Forte Zero. Diciannove anni compiuti, dice.'], bastianoMu: ['Soldato', 'Molto grosso, e molto preoccupato.'], gerdaMu: ['Fabbra', 'Da sinistra non ci sente.'], conteMu: ['Conte e soldato', 'È qui per aver detto a un principe che era un cretino.'], dodiciMu: ['Soldato', 'Il nome è quante persone ha tirato fuori. Da dove, non lo dice.'], norbertoMu: ['Frate', 'Prega per tutti. Al caldo si addormenta.'],
    isoldeMu: ['Una di fuori', 'Viene da oltre il muro.'], ferroMu: ['Comandante', 'Comandava Forte Zero.'], fuoriMu: null, toscaMu: [0, 0, ['svevaMu', 'Comanda Sveva e tutto il picchetto.']],
  },
  latta: { teo: ['Ragazzo della discarica', 'Cerca pezzi, e ci fa cose che funzionano. A volte.', ['genoLt', 'È il vicino di Genoveffa.']], latta: ['Automa', 'Sei tu. I pensieri stanno fra parentesi.', ['teo', 'Teo ti ha trovato fra i rottami.']], genoLt: ['Vicina', 'Quarant\'anni di discarica, e un cane che non c\'è più.'], legaLt: ['Commerciante', 'Compra pietre a peso, senza guardare in faccia a nessuno.'] },
  faro: {
    elviraFa: [0, 0, ['uldFa', 'Ulderico è venuto a chiuderle il faro.']], uldFa: [0, 0, ['elviraFa', 'È venuto a chiudere il faro di Elvira.']], nicoFa: [0, 0, ['uldFa', 'È il nipote di Ulderico, e viaggia con lui.']], signFa: ['Navigante', 'Ha una barca nera, e trasporta discrezione.'], comareFa: ['Donna della Punta', 'Accende fuochi sugli scogli: è una tradizione pure questa.'], elmoFa: ['Vecchio dello scoglio', 'Risponde ai segnali del faro.'],
    primoFa: ['Pescatore', 'Ha parcheggiato sugli scogli.', ['secFa', 'Con Secondo non si parlano da undici anni.']], secFa: ['Pescatore', 'Era sulla stessa barca.', ['primoFa', 'Con Primo non si parlano da undici anni.']], irideFa: ['Postina', 'Consegna via mare. Le lettere le tiene sotto il cappello.'], tullioFa: ['Passeggero', 'Viaggia con una mucca di nome Contessa.'], bettaFa: ['Sposa', 'Si è sposata un\'ora fa.'],
  },
  conti: {
    brandoBu: [0, 0, ['nellaBu', 'Ha preso Nella in prova.']], nellaBu: [0, 0, ['brandoBu', 'Lavora da Brando.']], fulviaBu: ['Compra debiti', 'È un mestiere triste, dice.', ['brandoBu', 'Si è presa anche i debiti di Brando.']], amaliaBu: ['Fornaia', 'Da undici anni aspetta che qualcuno le dica una cosa.', ['brandoBu', 'Suo marito Renzo era un compagno di Brando.']], gervasoBu: ['Padre', 'Riconosce le persone dal passo.', ['brandoBu', 'Suo figlio Milo era un compagno di Brando.']], darioBu: ['Ragazzo', 'Si allena da solo, e ha una borsa pronta accanto alla porta.', ['brandoBu', 'Suo padre era un compagno di Brando.']],
    ba1Bu: ['Bandito', 'Fa brutte visite, di mestiere.', ['fulviaBu', 'Adesso lavora per Donna Fulvia.']], ba2Bu: ['Bandito', 'Fa coppia con l\'altro.', ['fulviaBu', 'Adesso lavora per Donna Fulvia.']],
  },
  guado: {
    ardiMp: ['Capitano di Valmora', 'Per lui la minestra scotta.', ['corvoMp', 'Compra mappe da Corvo.']], krenMp: ['Capitano di Kharsa', 'Per lui la minestra è fredda.', ['corvoMp', 'Compra mappe da Corvo.']], palmiraMp: ['Taverniera', 'Serve tutti e due gli eserciti, con una pentola sola.', ['corvoMp', 'Tiene i segreti di Corvo, e lo ospita.']], fanteVMp: null, fanteKMp: null, zelMp: ['Ispettore di mappe', 'Cerca due persone che disegnano male.', ['corvoMp', 'Una potrebbe essere Corvo.']], wandaMp: [0, 0, ['corvoMp', 'Disegna mappe come Corvo, dall\'altra parte.']],
  },
  bugie: {
    cesiraSl: ['Paesana', 'Qui, dice, non succede mai niente.'], nunzSl: ['Paesana', 'Tiene le galline. Una pare che l\'abbia presa la volpe.'], ginoSl: ['Postino', 'Porta la posta in paese.', ['filoSl', 'Le lettere, di solito, sono per Filomena.']], amilSl: ['Maestro', 'Tutto il paese ha imparato a scrivere da lui.'], filoSl: ['Madre', 'Si fa leggere le lettere di suo figlio, ogni volta da una voce diversa.'], cercaSl: ['Cercatore di taglie', 'Batte le montagne in cerca di disertori.'], nandoSl: ['Al rifugio', 'Ha una gamba che non va.', ['filoSl', 'È il figlio di Filomena.']], orlacSl: ['Cacciatore di taglie', 'Cerca un disertore, e ha fretta.', ['seleneSl', 'Vuole che Selene gli dica chi mente.']],
  },
  orme: {
    runaRn: [0, 'Segue le tracce meglio di chiunque. Il lupo Grigio è suo fratello.'], oddoRn: ['Capo caccia', 'Cerca una bambina scomparsa, e dà la colpa a un lupo.', ['isaRn', 'È lo zio di Isa.']], meoRn: ['Ragazzo', 'Guarda bene le cose, e poi le dice.'], teclaRn: ['Cacciatrice', 'Legge le orme da vent\'anni.', ['oddoRn', 'Ha imparato da Oddo.']], zitaRn: ['Paesana', 'Conta le provviste per l\'inverno.', ['oddoRn', 'Vive con Oddo.']], isaRn: ['Bambina', 'Sei anni. È lei che tutti cercano.', ['oddoRn', 'È la nipote di Oddo.']],
  },
  fabbro: {
    nelaGf: [0, 0, ['goranGf', 'Vuole imparare il mestiere da Goran.']], goranGf: [0, 0, ['nelaGf', 'Nela gli ha chiesto di insegnarle.']], bastGf: ['Capofamiglia', 'Cerca un tetto prima che arrivino i piccoli.', ['ullaGf', 'Ulla è sua suocera.']], ullaGf: ['Suocera', 'Ha un baule comodo, e parole per due.', ['bastGf', 'È la suocera di Bastiano.']], gesuGf: ['Mastra muratrice', 'La manda la Rocca. Vuole tirare su case nuove, tutte uguali.'], bollaGf: ['Esattore', 'Ha una tassa anche per le porte.'],
  },
  zuppa: {
    foscoFs: [0, 0, ['quagliaFs', 'La notaia lo ha chiamato a fare da giudice.']], ubaldoFs: ['Erede', 'Commercia in tappi, e sa la zuppa a memoria. Quasi.', ['cleliaFs', 'Clelia è la vedova di suo fratello.']], cleliaFs: ['Erede', 'È la nuora, vedova dell\'altro figlio.', ['ubaldoFs', 'Ubaldo è suo cognato.']], pioFs: ['Bambino', 'Ha otto anni, e fame.', ['cleliaFs', 'È il figlio di Clelia.']],
  },
  venerdi: { nellaBu: ['Cameriera', 'Conta tutto: i piatti, i soldi, i silenzi.', ['brando', 'Lavora da Brando, e non è più in prova.']], brando: ['Oste', 'Il venerdì cucina per chi viene. Il primo mestolo è il suo.'] },
  esame: {
    malvOt: ['Professore', 'Insegna all\'accademia, e non regala voti.', ['ottaviaOt', 'È stato l\'esaminatore di Ottavia.']], colonOt: ['Colonnello', 'Comanda l\'accademia.', ['prospOt', 'È lo zio di Prospero.']], prospOt: [0, 'Ultimo anno. Sa tutte le regole.', ['colonOt', 'È il nipote del colonnello.']], teaOt: ['Figlia della lavandaia', 'Undici anni. Rimette a posto i pezzi del plastico.'], attendOt: null, trincaOt: ['Capitano di mercenari', 'Da un anno aspetta la paga.', ['colonOt', 'Gliela deve l\'accademia del colonnello.']],
  },
  casa: {
    olmoGAs: ['Cliente', 'Ha chiesto lui di demolire la casa. Non vuole entrare.', ['eddaAs', 'Ha voluto proprio Edda.']], albinaAs: [0, 0, ['olmoAs', 'È la sorella di Olmo.']], olmoAs: [0, 0, ['albinaAs', 'È il fratello di Albina.']], gerlandoAs: [0, 0, ['dirceAs', 'Sposa Dirce.']], dirceAs: [0, 0, ['gerlandoAs', 'Sposa Gerlando.']], leaAs: ['Madre da poco', 'Ride, soprattutto quando ha paura.', ['erminaAs', 'È la figlia di Ermina.']], erminaAs: [0, 0, ['leaAs', 'È la madre di Lea.']],
    requisAs: null, sciacalloAs: null, albinaAsV: '=albinaAs', eddaAsV: '=eddaAs',
  },
  debito: {
    cavallaDb: ['Cavalla', 'Grigia e tonda. Va dove vuole lei.', ['oresteDb', 'Oreste cerca chi l\'ha lasciata lì.']], pastoraDb: ['Pastora', 'Dice subito di non sapere niente.'], ladroDb: null, bereDb: ['Raccoglitore di frecce', 'Un tempo stava dall\'altra parte.'], egidiaDb: ['Signora anziana', 'Dice di non aver visto nessuna cavalla.', ['oresteDb', 'Oreste le ha preso il tè una volta, tanti anni fa.']],
  },
  scuse: {
    sayaSk: [0, 0, ['junSk', 'È l\'allieva di Jun.']], junSk: [0, 0, ['sayaSk', 'È il maestro di Saya.']], kikuSk: ['Bambina', 'Porta le sfide alla scuola, e controlla che si facciano bene.', ['umeSk', 'La chiama nonna Ume.']], tamoSk: ['Sfidante', 'Detto il Terribile. Ha portato un cesto di dolci.', ['kikuSk', 'È d\'accordo con Kiku.']], umeSk: ['Sfidante', 'Ottantun anni, un ombrello e poca pazienza.'],
  },
  fila: {
    folcoFl: [0, 0, ['tulliaFl', 'Ha salvato Tullia da una valanga, quando era piccola.']], tulliaFl: [0, 0, ['folcoFl', 'Si fida di Folco più che di chiunque.']], nevioFl: ['Soldato', 'Grande e grosso. Lavora a maglia.'], guidoFl: ['Soldato', 'Ha una caviglia storta e la battuta pronta.'], cescoFl: ['Soldato', 'Il più giovane di tutti.'], sorenFl: ['Prigioniero', 'Ripete una parola che nessuno capisce.'],
    chiaraFl: null, cacciaFl: null, varnFl: ['Capitano nemico', 'Comanda quelli che inseguono.'], ostessaFl: ['Ostessa', 'Tiene la prima casa in fondo alla discesa.'],
  },
  ese1: {
    arenEs: [0, 0, ['darioEs', 'Gira con Dario.']], ilariaEs: [0, 0, ['arenEs', 'È stata lei a crescere Aren, al forte.']], nivesEs: ['Medica', 'Si è rimessa in viaggio.', ['arenEs', 'È partita senza Aren.']], brandoEs: ['Cuoco', 'Tiene da parte una scodella.', ['arenEs', 'Quella di Aren.']], ioneEs: ['Voce dell\'Eco', 'Questo, nei suoi ricordi, non c\'è mai stato.'], darioEs: [0, 0, ['ilariaEs', 'È un soldato di Ilaria.']], drusiEs: ['Commissario', 'Viene dalla capitale, e fa domande molto educate.'],
    linaEs: ['Bambina di Ponteluce', 'Conta tutto a voce alta.'], holtEs: ['Sergente', 'Serve a Forte Falco.'], bimboEs: ['Bambino', 'È solo, nella neve.'], sciacalloEs: null,
  },
  spai1: { doraX: ['Bambina', 'Sette anni, scarpe grandi. Sostiene che anche le cose giochino a nascondino.'], voceCs: ['Una voce', 'Viene dall\'alto. Dice acqua, e qualche volta fuoco.'] },
  spai2: {
    gemmaDl: ['Impiegata della posta', 'Sta allo sportello, di qua dal muro.'], ginevraDl: ['Signora anziana', 'Parla sempre della sua capra, rimasta di là.'], liviaDl: ['Paesana', 'Viene tutti i giorni a dire che di là non le importa.', ['irmaDl', 'È la figlia di Irma.']], agneseDl: ['Bambina', 'Si alza presto per non perdere tempo.', ['tobiaDl', 'È la figlia di Tobia.']], tobiaDl: [0, 0, ['agneseDl', 'È il padre di Agnese.']], irmaDl: ['Paesana', 'Tiene due calze rosse sulla maniglia.', ['liviaDl', 'È la madre di Livia.']],
    ninoDl: ['Lettore', 'Legge romanzi ad alta voce a una capra.', ['ginevraDl', 'È il nipote di Ginevra.']], otmarDl: ['Impiegato della posta', 'Sta allo sportello, di là dal muro.', ['gemmaDl', 'È il collega di Gemma: di lei conosce la scrittura.']], voceCs: ['Una voce', 'Non si vede mai chi parla.'],
  },
  spai3: {
    zefira: ['Regina del mercato', 'Sa chi è passato, e quando.', ['dragan', 'È una vecchia conoscenza di Dragan.']], carmela: ['Oste, e moglie', 'Aspetta che la nave torni a casa.', ['gegio', 'È la moglie di Gegio.'], ['dragan', 'Conosce Dragan da quando comandava la Malanotte.']], greta: ['Ispettrice', 'Dogana Unificata. Bada ai moduli.', ['sassi', 'Fa coppia con il cavalier Sassi: una nave sola, due firme.']], sassi: ['Doganiere', 'Dogana Unificata.', ['greta', 'Fa coppia con l\'ispettrice Halm.']], marfa: ['Anziana di Treluci', 'Accende i lumi, e offre una panca a chi arriva.'],
    livia: [0, 'Maestra a Treluci. Non sa mentire.', ['dragan', 'Ha viaggiato con Dragan.']], bambinaNs: ['Bambina di Treluci', 'Legge un libro in cui spera che un drago mangi qualcuno.', ['livia', 'È un\'alunna di Livia.']], voceCs: ['Una voce', 'Non si vede mai chi parla.'], bice: [0, 'Tiene i conti, le cime e la disciplina.', ['dragan', 'Era la nostroma di Dragan.']], gegio: ['Timoniere', 'Tiene la rotta a orecchio.', ['carmela', 'È il marito di Carmela.']], tarcisio: ['Cuoco di bordo', 'Si commuove facilmente.'], nanni: ['Fuochista', 'Capisce le macchine dal rumore.'],
  },
  spai4: {
    doraUf: ['Impiegata', 'Sta allo sportello, con i guanti bianchi e molti numeri da chiamare.', ['vera', 'Ha preso Vera per la supplente.']], achilleUf: ['Musicista', 'Regia Banda di Ponteluce. Fa domande strane, per uno in coda.'], livioUf: ['Soldato', 'È di guardia, e non vorrebbe disturbare.'], voceCs: ['Una voce', 'Non si vede mai chi parla.'], vecUf: ['Impiegata', 'Allo sportello ci sta da molto più tempo.', ['doraUf', 'È Dora, fra tanti anni.']], rossoUf: ['Il primo della fila', 'Aveva qualcosa, e non lo trova più.'],
    lattaUf: ['Automa', 'Parla in maiuscolo, ed è molto cortese.'], teoUf: ['Teo, da grande', 'È passato molto tempo anche per lui.'], teo: ['Inventore', 'Dice che non gli importa quando gli importa.'],
  },
  spai5: {
    teoPa: [0, 0, ['latta', 'Sta sempre con Latta.']], teo: '=teoPa', doraX: ['Bambina', 'Vince a nascondino, anche da grande. Gliel\'hanno detto.'], zaira: [0, 0, ['sinPa', 'Quella è l\'altra metà di qualcosa di suo.']], sinPa: ['Chi tiene le chiavi', 'Le porte non la convincono. Teneva aperto alle altre.'], genoLt: ['Vicina', 'Arriva con lo stufato e il vestito buono.', ['teoPa', 'Conosce Teo da quando viveva in discarica.']],
    doraUf: ['Impiegata', 'Di solito sta dietro uno sportello.', ['doraX', 'È Dora, da grande.']], vecUf: ['Impiegata', 'Conta le luci che restano.', ['doraUf', 'È Dora, ancora più avanti.']], lattaUf: ['Automa', 'Lavora allo sportello.', ['latta', 'È Latta, fra molti anni.']], teoUf: ['Teo, da grande', 'È passato molto tempo anche per lui.', ['teoPa', 'È Teo, fra molti anni.']],
  },
  ferro: {
    minaFd: 0, garzoneFd: null, tobiaFd: ['Ottonaio', 'Lavora ad Altariva. L\'ottone lo gira così sottile che suona.', ['minaFd', 'A ottobre lui e Mina dovevano sposarsi.']], nilloFd: ['Il mantice', 'Ha nove anni, e conta ogni soffio.', ['minaFd', 'Lavora per Mina. È pagato in pane e chiodi storti.']],
    gualtieroFd: ['Oste del Ponte Storto', 'Viene per dieci minuti e resta due ore.'], adaFd: ['Mercante', 'Vende tutto. Le castagne le offre.'], ugoFd: ['Contadino', 'Ha rotto una zappa, in dicembre.'], celesteFd: ['Vive oltre il ponte', 'Non vede, e riconosce la gente dal passo.'],
    quinziaFd: ['Ferriere Riunite di Altariva', 'Vende stufe di ghisa. È stata fabbra anche lei.'], goran: null, fabbro: null,
  },
  programma: {
    melaFp: 0, miloFp: ['Gemello di Mela', 'Cammina sulle mani per risparmiare le scarpe.', ['melaFp', 'È il gemello di Mela. Comincia le frasi, e lei le finisce.']], rimborsoFp: null, bambinaFp: null,
    ubaldoFp: ['Direttore del circo', 'Tiene l\'incasso nel cilindro.', ['miloFp', 'È lo zio di Milo e di sua sorella.']], olimpiaFp: ['Donna Cannone', 'Carica, mira, entra e spara. Ha sempre fame.'], timoteoFp: ['Pagliaccio', 'Studia da maestro, per corrispondenza.'], braceFp: ['Mangiafuoco', 'Tre torce, mai due.'],
    pinoFp: ['Gambe davanti', 'Sta dentro l\'elefante.', ['ginoFp', 'Con Gino non si parla da agosto.']], ginoFp: ['Gambe dietro', 'Sta dentro l\'elefante.', ['pinoFp', 'Con Pino non si parla da agosto.']], doreFp: ['Impresario di Altariva', 'Ha un teatro, un ombrello d\'avorio e l\'abitudine di comprare meraviglie.']
  },
  tacca: {
    orsoMt: 0, agneseMt: 0, nerioMt: 0, gualtieraMt: 0, bimbaMt: null, fanteMt: null, lanciereMt: null, ragazzoMt: null, bastianoMt: ['Nonno di Orso', 'Racconta le guerre a chi passa, e se non passa nessuno le racconta lo stesso.', ['orsoMt', 'È il nonno di Orso.']], canutoMt: ['Mugnaio', 'Ha i soldati nel mulino, i soldati nel fienile e una vecchia lite per una capra.'], arrighiMt: ['Tenente di Valmora', 'È al suo primo comando. Stira la voce, prima di parlare.'], gradaMt: ['Sergente di Valmora', 'Fa la guardia al ponte da otto anni.', ['arrighiMt', 'È agli ordini del tenente Arrighi.']], yrsaMt: ['Capitana di Kharsa', 'Intaglia cavalli di legno per i nipoti.'], vidarMt: ['Alfiere di Kharsa', 'Porta il tamburo, e non vede l\'ora.', ['yrsaMt', 'È agli ordini della capitana Yrsa.']]
  },
  polvere: {
    odiliaSg: 0, morenoSg: 0, amnerisSg: 0, vespinaSg: 0, bimboSg: null, guardiaSg: null, bandito71Sg: null, arduinoSg: ['Ruotaio di Borgo Ruota', 'Diciannove corse, diciannove volte penultimo. Non sembra dispiacergli.', ['odiliaSg', 'È il padre di Odilia.']], orsolanSg: ['Fondatore della corsa', 'Conosce il regolamento a memoria, e lo recita anche a chi non vuole.'], renierSg: ['Ispettore della Compagnia dei Grani', 'Segue la corsa col taccuino in mano.'], baioccoSg: ['Creditore', 'Presta soldi a chi ha una bottega, e poi aspetta la bottega.'], zannoneSg: ['Concorrente', 'Il maggiore dei fratelli Zanni. Bara da undici anni.'], zannettoSg: ['Concorrente', 'Il minore dei fratelli Zanni. Porta gli attrezzi.', ['zannoneSg', 'È suo fratello.']]
  },
  correre: {
    ildeNc: 0, carmineNc: 0, delmoNc: 0, aldinaNc: 0, vetturinoNc: null, nascostoNc: null, levaNc: null, osvaldaNc: ['Locandiera di Selvarupe', 'Cucina sempre troppo. Dice che è un difetto di famiglia.'], ginestraNc: ['Bambina di Selvarupe', 'Sa contare fino a trenta.'], rovoNc: ['Ragazzo di Selvarupe', 'Parla poco, e di solito da dietro qualcosa.', ['osvaldaNc', 'È il figlio della locandiera.']], isottaNc: ['Tenente della leva', 'Ha un taccuino, tre soldati e nessuna voglia di essere a Selvarupe.']
  },
  bandiera: {
    eleonoraQr: 0, gusmanoQr: 0, nibbiaQr: 0, zeffirinoQr: 0, ombrettaQr: ['Capitana della Fiduciosa', 'Tre porti le hanno detto di no. Sta male, e sta al timone.'], leopoldaQr: ['Maestra', 'Torna a Calaferma dopo sei anni. Corregge i congiuntivi anche da lontano.', ['breraQr', 'Il comandante è stato suo scolaro.']], eligioQr: ['Fonditore di campane', 'Soffre il mare. Ne porta una da quattro quintali.'], sestilioQr: ['Secondo di bordo', 'Parla per i marinai, anche quando non vorrebbe.'], breraQr: ['Comandante del porto di Calaferma', 'Tiene chiuso il porto, e un fucile in mano.'], morganteQr: ['Pilota del porto', 'Guida le barche di Calaferma. Ha una bambina.'],
  },
  oca: {
    zelindaOc: 0, pancraziaOc: 0, tibaldoOc: 0, conteOc: ['Il padrone della villa', 'Presta soldi a mezza valle. Non ha mai fretta.'], leandraOc: ['Una ragazza alla stazione', 'Aspetta il treno delle sei, col cappello in grembo.'], abelardoOc: ['Oste della casella 19', 'Tiene pronta la stanza di suo fratello.'], ildebrandoOc: ['Fratello di Abelardo', 'Per lui il pavimento è da un\'altra parte.'], settimiaOc: ['Una bambina sotto una sedia', 'Gioca a nascondino. È molto brava.'], ernestaOc: ['La donna della casella 58', 'La domenica cucina per due.'], ernestaVOc: ['Madre di Zelinda', 'Abita in paese. Quattro scalini, il terzo balla.'], leandraVOc: ['Merciaia', 'Ha un negozio in paese.'],
  },
  giganti: {
    egleGg: 0, brigidaGg: 0, corinnaGg: 0, costanteGg: 0, piladeGg: ['Il ragazzo dei manifesti', 'Undici anni e un pennello. Conta tutto.'], olivaGg: ['Pilota della Baronessa', 'Guida un gigante e fa la maglia, nello stesso momento.'], teobaldoGg: ['Ingegnere della Compagnia', 'Gentile, preciso, e poco contento dei numeri che porta.'],
  },
  posa: {
    neddaPs: 0, adalgisaPs: ['Una donna del paese', 'Sta sempre con le maniche rimboccate. Non si siede mai.'], attilioPs: ['Guida di montagna', 'Adesso vende corde, e in montagna ci manda gli altri.'], mafaldaPs: ['Ostessa', 'Dà da mangiare a chiunque faccia domande.'], ildaPs: ['Postina', 'Cammina sempre davanti a tutti.'], palmiraPs: ['Levatrice', 'Ha fatto nascere metà del paese. Parla piano.'],
  },
  maschere: {
    lucillaCn: 0, artemisiaCn: ['Donna Artemisia', 'Una faccia presa in prestito: ricca, annoiata, viene da lontano.'], doraCn: ['Dora', 'Una faccia presa in prestito: vende candele, ed entra da ogni porta di servizio.'], onorinaCn: ['La signorina Onorina', 'Una faccia presa in prestito: restaura soffitti, e non parla.'], eufemiaCn: ['Contessa', 'Riceve il giovedì. Guarda le mani prima della faccia.'], cardoneCn: ['Mercante di metalli', 'Vende catene. Riconosce i clienti dal naso.'], serafinoCn: ['Direttore del teatro', 'Sa chi è entrato in scena dal passo.'], brunettoCn: ['Pittore del teatro', 'Dipinge fondali e nuvole. Parla per due.'], pippoCn: ['Garzone di Cardone', 'Conta le viti, e guarda le candele storte.'], zampaCn: ['Facchino di Cardone', 'Solleva casse, e il resto.'], vieriCn: ['Suggeritore del teatro', 'Vive nella buca. Scrive molto grande, per leggere al buio.'],
  },
  nome: {
    holtPn: 0, lorisPn: ['Sergente', 'Tiene il registro del forte da undici anni. Domani parte, per via del ginocchio.'], cosmoPn: ['Soldato', 'Fischia sulla S, e conta le finestre.'], tesioPn: ['Soldato', 'Grida sempre, anche da vicino.'], ghinoPn: ['Cuoco del forte', 'Parla con la bocca piena. Fa quarantaquattro scodelle tutte le sere.'], mirettaPn: ['Una ragazza', 'Arriva di notte dal bosco, con una giubba verde troppo grande.'], scarsiPn: ['Caporale della Lega', 'Non perde mai niente. Se ne vanta.'],
  },
  tavola: {
    padreVt: ['Generale, padre di Kasimir e Selene', 'Parla pochissimo, e sempre in piedi. Di notte fa il giro delle finestre.'], trudeVt: ['Governante', 'Serve a tavola in una casa dove si sentono i cucchiai. Riempie lei i silenzi, con la minestra.'], hankeVt: ['La madre di un soldato', 'Suo figlio è tornato da Passo Lungo. È venuta a dirlo.'], dornVt: ['Commissario', 'Gentile. Fa una domanda sola, e poi aspetta.'],
  },
  traduttrice: {
    vandaTr: 0, belcastroTr: ['Maresciallo', 'Comanda l\'esercito di qua. Ha le mani curate e tiene la porta a tutti.'], ragnaTr: ['Generale', 'Comanda l\'esercito di là. Mangia le mele col coltello.'], timoTr: ['Scrivano', 'Scrive tutto quello che si dice al tavolo. Dice di sapere dodici parole.'], celsoTr: ['Oste della dogana', 'Cucina per le due parti, e mescola le due lingue.'], ghitaTr: ['Sergente', 'È la scorta di chi traduce.'], ormTr: ['Soldato', 'Fa la guardia dall\'altra parte della riga.'],
  },
  orecchio: {
    celesteAo: 0, adeleAo: ['Sorella maggiore', 'Taglia le carote troppo in fretta. Vive nella casa vicino alla torre.', ['celesteAo', 'È la sorella di Celeste.']], gualtieroAo: ['Bambino', 'Porta il pane. Da grande vuole fare l\'oste.'], nevioAo: ['Guardiano del ponte', 'Ha una gamba di legno e un ponte da sorvegliare.'], anselmoAo: ['Dottore', 'Dorme due ore a notte.'], celeste: ['Veggente', 'Sta seduta al sole, dall\'altra parte del ponte.'],
  },
  scelte: {
    argiaSz: 0, gaudenzioSz: ['Cuoco', 'Ha le spalle del Leone d\'Oro, e molta più fame.'], tolomeoSz: ['Stalliere', 'Sa a memoria tutte le imprese della Compagnia dell\'Alba.'], settimioSz: ['Trombettiere', 'Suona la sveglia, il rancio e il silenzio. Ha due bambine.'], eustachioSz: ['Siniscalco', 'Tiene in ordine la casa della Compagnia dell\'Alba.'], corvaraSz: ['Comandante nemica', 'Guida l\'esercito del Corvo, sotto le mura di Montecalvo.'], brugoSz: ['Maestro di bombarde', 'Ci sente poco. È il mestiere.'], cesarinaSz: ['Fornaia', 'Il suo è il forno più caldo della città.'], menicoSz: ['Bambino', 'Ha le ali di cartone, e ci dorme.'], sabinaSz: ['Signora anziana', 'Sta spesso seduta vicino alla fontana, in piazza.'], fanteSz: null, balestraSz: null,
  },
  cronaca: {
    erminiaVu: [0, 0], oddoneVu: ['Capo archivista', 'Ha messo in ordine l\'Archivio di Montefosco. Quasi tutto.', ['erminiaVu', 'Erminia lavora con lui da undici anni.']], pieroVu: ['Lettore', 'Undici anni. Quest\'anno in piazza legge lui, e fa anche le voci.'], pieroGVu: '=pieroVu', bimbaVu: ['Apprendista', 'È nuova, in Archivio. Legge ogni parola.'],
    iolandaVu: ['Scalpellina', 'Tiene pulita la statua in piazza. La pagano a primavere.'], iolaBVu: '=iolandaVu', ansoVu: ['Generale', 'L\'eroe di Montefosco. Ha ottantadue anni, e gli piace raccontare.'], ansoGVu: ['=ansoVu', 'Generale, da giovane', 'Trent\'anni prima. Firma gli ordini, e li manda da lontano.'],
    armidaVu: ['Ostessa', 'Tiene l\'osteria in piazza.'], armidaGVu: ['=armidaVu', 'Cuoca', 'Cucina per tutto il mulino, con una pentola sola.', ['dalmaVu', 'Fa i conti dei pani con il sergente Corsi.']], bremaVu: ['Ambasciatrice di Orslan', 'Viene ogni anno per la festa, col raffreddore.'], bremaGVu: ['=bremaVu', 'Geometra', 'Ha gli occhiali bagnati e una mappa.'],
    dalmaVu: ['Sergente', 'Conta tutto: i pani, i soldati, le teste.', ['iolandaVu', 'È il padre di Iolanda.']], dalmaOVu: ['=dalmaVu', 'Scalpellino', 'Settantun anni, e una borsa di attrezzi.'], micheVu: ['Alfiere', 'Ha diciassette anni, e scrive tutto su un quaderno.'],
    ansoLVu: ['Eroe del libro', 'Com\'è nella Cronaca. Il sole gli sta sempre alle spalle.'], micheLVu: ['Eroe del libro', 'Com\'è nella Cronaca: biondo e senza paura.'], quaraVu: null, dalmaLVu: ['Traditore del libro', 'Com\'è nella Cronaca. Tradisce, e ride.'], lupoVu: ['Nemico del libro', 'Com\'è nella Cronaca: due metri e mezzo, vestito di pelli.'], ordaVu: null, ululaVu: null, zappaVu: null, lumeVu: null, cacciaVu: null, torciaVu: null,
  },
  cinque: {
    zelmiraKc: 0, bartoloKc: ['Ex minatore', 'Ha lavorato alla Fonda per trent\'anni.'], laviniaKc: ['Avvocata', 'La sua chiave viene da un fascicolo.'], medardoKc: ['Giocatore', 'Dice di aver vinto la sua chiave a carte.'], placidaKc: ['Suora', 'È arrivata con la minestra. A casa ha ventidue bambini.'], sestoKc: ['Uomo dell\'argano', 'Tiene in ordine l\'argano della Fonda. Parla poco.'], ravelliKc: ['Ispettore', 'Ha i guanti chiari, e non ha mai fretta.'], uomoKc: null, scafaKc: null,
  },
  legno: {
    bertaVq: [0, 0, ['pervincaVq', 'È amica di Pervinca.']], tonioVq: ['Tamburino', 'Vorrebbe una spada anche lui.'], evaristoVq: ['Giudice', 'Sa a memoria tutte le regole della Guerra.'], gualdoVq: [0, 0, ['bertaVq', 'Combatte dall\'altra parte, contro la squadra di Berta.']], valdVq: null, fanteVq: null, scudoVq: null, grifaVq: ['Maggiore', 'Vuole il ponte, per conto del Conte.'],
  },
};
