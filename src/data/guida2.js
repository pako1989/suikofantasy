// Dove portano gli obiettivi delle storie a parte: li legge src/guida.js. ATTENZIONE: contiene accenni alla trama delle storie.
// Voce: [inizio dell'obiettivo (oppure un'espressione regolare), meta]. La meta è come in guida.js; può essere una funzione, che riceve la mappa in cui si è.
// Chi non ha una voce resta senza guida: indagini, cose da cercare, giri liberi. Lì trovare è il gioco. Prova: test/guida2.cjs.
import { F } from './story.js';
import { S } from '../state.js';
const primo = (L, mappa) => { const q = L.find(([libero]) => libero()); return q ? [mappa, ...q.slice(1)] : null; };
const tavolo = ['covoZ', 'piano'], scrivania = ['ufficioI', 6.5, 5], letto = ['bottegaW', 'lettoW'], tenda = ['piazzaJ', 'tendaL'], arena = ['piazzaJ', 22.5, 6], bacheca = ['ufficioR', 'bachecaR'], lavagna = ['scuolaY', 'lavagnaY'], corda = m => m === 'dirittaH' ? ['dirittaH', 'funeH'] : ['spondaH', 'funeH'];
export const GUIDE = {
  capitana: [
    ['Attraversa il bosco', ['ponteI']], ['Attraversa la festa', ['ponteI', 22, 18.4]], ['Raggiungi Holt', ['ponteI', 6.4, 25]], [/calendario/, scrivania],
    ['Trova la chiave nelle celle', () => ['cellaI', F('chiave') ? 'grata' : 'gancio']], ['Apri la grata', ['cellaI', 'grata']], ['Raggiungi Ottavia', ['cellaI', 18.8, 7]],
    ['Sali in cima al valico', ['valicoI', 24, 9.4]], ['Cammina verso il forte', ['primaI', 20, 27]], ['Accompagna Aren', ['primaI', 15, 6]],
  ],
  zaira: [
    ['Raggiungi lo studio', ['palazzoZ', 'scrigno']], [/^Trova (i quattro nomi|chi manca)/, () => primo([[() => !S.roster.ortensia, 26.5, 10], [() => !S.roster.nino, 'nino'], [() => !S.roster.pia, 'pia'], [() => !S.roster.anselmo, 'anselmo']], 'altarivaZ')],
    ['La banda è al completo', ['altarivaZ', 6, 25]], [/tavolo del piano/, tavolo], ['Raggiungi il caveau', () => ['monteZ', F('porta1') ? F('porta2') ? 'porta3' : 'porta2' : 'porta1']],
    ['Il caveau è vuoto', ['cavoZ', 'cassaG']], ['Taglia le corde', () => primo([0, 1, 2].map(n => [() => !S.flags.corde?.[n], 'carro' + (n + 1)]), 'moloZ')],
    ['Lascia gli ultimi pacchi', () => primo([['conte', 6, 10], ['nonna', 49, 17], ['vanni', 8, 37]].map(([k, x, y]) => [() => !S.flags.pacchi?.[k], x, y]), 'altarivaZ')], ['Resta un pacco solo', ['altarivaZ', 44, 23]],
  ],
  nord: [
    ['Sali sul treno', m => m === 'stazioneT' ? ['stazioneT', 26, 10] : null], ['Tutti i biglietti sono forati', ['trenoT', 'aurelio']], ['C\'è qualcuno, nel baule', ['trenoT', 'bauleN']],
    ['Segui i binari', ['neveT', 51, 6]], ['Sono tutti in terza', ['trenoT', 'aurelio']], ['Raggiungi il bagagliaio', ['trenoT', 'coda']], ['Qui ci si divide', ['ponteT2', 'zoppi']],
  ],
  primo: [
    ['Vai alla locanda', ['ponteU', 14, 8]], ['Raggiungi la torre bianca', ['ponteU', 32.5, 13]], [/^Sali la torre\.? ?/, () => !F('trappola') ? ['torreU', 14, 48.6] : F('corde1') ? ['torreU', 'grande'] : null], ['Sali', ['torreU', 'grande']],
    ['Raggiungi le pecore', ['ponteU', 43, 17.4]], ['Corri a chiamare Nives', ['ponteU', 14, 8]], ['Riporta Nives a casa', ['ponteU', 37.6, 9]], ['È una sera d\'estate', ['ponteU', 32.5, 13]], ['La battaglia è finita', ['ponteU', 37.6, 9]],
  ],
  rotta: [
    ['L\'equipaggio è pronto', ['osteriaD', 'livia']], ['Parla con l\'equipaggio, poi scegli la rotta', ['naveD', 'carta']], ['Raggiungi Donna Zefira', ['mercatoD', 'zefira']], ['Raggiungi la cabina', ['relittoD', 'diarioV']], ['Sali fino al faro', ['faroD', 20, 8]], ['Quando sei pronto, vai a mangiare', ['naveD', 'cucina']],
    [/^(Esamina le tre aste|Togli gli arpioni)/, () => primo(['arp1', 'arp2', 'arp3'].map(k => [() => !F(k), k]), 'balenaD')], ['Il paese festeggia', ['treluciD', 'marfa']], ['Dieci minuti', ['naveD', 'fiocco']],
  ],
  corone: [['Entra nell\'Archivio', ['archivioE']], ['Scendi nella botola', ['archivioE', 'botolaE']], ['Sali la scala', ['cisternaE', 'scalaE']], ['Guarda dietro il trono', ['tronoE', 'tronoP']], ['Resta un\'ora', ['tronoE', 'cancE']], ['Parla con il Cancelliere', m => m === 'cicognaE' ? null : ['tronoE', 'cancE']]],
  torneo: [
    ['Trova due compagni', () => ['piazzaJ', S.roster.osvaldo ? 'dodo' : 'osvaldo']], ['Entrate nell\'arena', arena], [/tenda/, tenda], ['Una lama che canta', ['armeriaJ']], ['Scendete sotto l\'arena', ['sottoJ', 'molaJ']],
  ],
  mostro: [['Hai abbastanza appunti', lavagna], ['Torna alla scuola', lavagna], ['Sali nel bosco', ['tanaY']], ['Saluta il paese', ['valleY', 'sergente']]],
  fantasmi: [['Scegli un caso', bacheca], ['Torna in ufficio o', bacheca], ['Torna in ufficio, dalla scrivania', ['ufficioR', 'scrivaniaR']], [/casa Musetta/, ['casaR']], [/casa Bombarda/, ['soffittaR']], [/il cimitero, in fondo/, ['cimiteroR']]],
  ricordi: [[/letto di prova/, letto], [/^(In bottega|Riposati, poi torna in bottega)/, ['bottegaW']], ['Vai alla Casa Lete', ['viaW', 37, 12]]],
  dopo1: [
    ['C\'è qualcosa nella rete', ['ponteX', 'reteX']], [/^(Porta Dora|Attraversa la passerella)/, m => m === 'ansaX' && !F('chiusa') ? ['ansaX', 'bilanciaX'] : ['moloX']], [/^(Bussa alla barca|Porta i cucchiai)/, ['barcaX']], ['Fuori suona una campanella', ['moloX']],
  ],
  dopo2: [['Manda il cambio della guardia', m => S.flags.cose?.ordine === 'B' ? corda(m) : m === 'spondaH' ? [m, 'catenaH'] : corda(m)], [/con la corda/, corda], ['Le catene sono giù', m => [m === 'dirittaH' ? m : 'spondaH', 'catenaH']], ['Entra nell\'Anagrafe', ['mezzoH', 'anagrafeH']], ['Esci dall\'Anagrafe', ['mezzoH']]],
  dopo4: [['Vai alla tenda', ['castelloTn', 'tendaTn']]],
  dopo5: [['Tutti hanno un posto', () => ['pianaAp', S.party.includes('brando') ? 'pentolaAp' : 'brando']], ['Il freddo sale', () => primo(['ponte', 'bosco', 'campo'].map(k => [() => !F('fr_' + k), 'crepa_' + k]), 'pianaAp')]],
  giallo: [['Riunisci tutti', ['salaGi', 'tavolataGi']]],
  recita: [[/non c'è più tempo/, m => m === 'corteSp' ? null : ['quinteSp', 'celsoSp']]],
  coperto: [['Segui le orme', () => F('ormeCu') ? null : ['boscoCu', 'ormeCu']], ['Finisci il registro', () => ['trattCu', Object.keys(S.flags.regCu || {}).length < 4 ? 'bancoRCu' : 'lumeCu']], ['Manca poco', ['trattCu', 'lumeCu']]],
  carovana: [[/poi vai da Zia/, m => [m, 'zia']], ['Riprendi fiato', ['lampadaCv', 'lampadaCv']]],
  smemora: [['Raggiungi Uma sulla riva', ['lagoOb', 'umaOb']], ['Entra nella casa grande', ['sottovoceOb', 'scuolaS']]],
  trasloco: [['Guarda che cosa è rimasto a bordo', ['bordoTc', 'bruciatore']], ['Guarda che cosa è caduto a Mulinello', ['mulinelloTc', 'mulinoS']], ['Trova l\'erba da pallone', ['monteTc', 'erba']], ['Bussa alla porta della casetta', ['pratoTc', 'casetta']]],
  debito: [['Guarda la cavalla', ['bivioDb', 'pastoraDb']], ['Guarda la capanna', ['capannaDb', 'bereDb']], ['Guarda la cucina', ['casaDb', 'egidiaDb']]],
  spai1: [['Rimetti a posto la refurtiva', () => primo([['ada', 6, 13], ['ugo', 44, 15], ['mina', 6.4, 27]].map(([k, x, y]) => [() => !S.flags.fatteCs?.[k], x, y]), 'ponteCs')], ['Torna da Brando', ['ponteCs', 'brando']], ['È quasi l\'alba', ['ponteCs', 32.5, 13]], ['Si fa sera', ['ponteCs', 14, 8]]],
  spai2: [['Porta le strisce a Gemma', ['postaQuaDl', 'gemmaDl']], ['Ne resta una', ['postaQuaDl', 'gemmaDl']], ['La grata è una porta', ['postaQuaDl', 'grataDl']], ['Porta il pane', () => !S.flags.panDl?.irmaDl ? ['daDl', 'irmaDl'] : !S.flags.panDl?.ninoDl ? ['daDl', 'ninoDl'] : ['postaDaDl', 'otmarDl']], ['Torna allo sportello', ['postaDaDl', 'grataDl']]],
  ferro: [['Mettiti al banco', ['fucina74Fd', 'banco']], ['Vai alla stufa in piazza', ['piazza74Fd', 'stufa74']], ['Siediti vicino a Tobia', ['sera74Fd', 'sedia']], ['Torna alla forgia', ['buio74Fd', 'incudine74']]],
  programma: [['Vai al gong, quando è ora di cominciare lo spettacolo', ['montepicchioFp', 'gong']], ['Vai al gong, quando è ora di cominciare sotto', ['treFontaneFp', 'gong']], ['Vai al gong, quando è ora di cominciare in cima', ['salitaFp', 'gong']], ['Siediti sulla panca della pista', ['altariva73Fp', 'panche']]],
  tacca: [['Torna alla parete', ['paese72Mt', 'panca']], ['Consegna la cesta al tenente', ['fienileMt', 'cesta']], ['Consegna la cesta alla capitana', ['mulinoKMt', 'cesta']], ['Siediti sul ponte', ['notte72Mt', 'panca']]],
  polvere: [['Vai al tuo carro, quando sei pronta per la partenza', ['borgo71Sg', 'carro']], ['Vai al tuo carro, quando sei pronta per la tappa', ['acquatortaSg', 'carro']], ['Vai al tuo carro, quando sei pronta per la salita', ['piediSg', 'carro']], ['Vai al fuoco', ['fontaseccaSg', 'fuoco']]],
  correre: [['Sali in camera', ['locandaNc', 'scala']], ['Arriva al fienile', ['borgoNNc', 'fienile']], ['Scendi al ponticello', ['borgoNc', 'ponticello']], ['Segui il sentiero', ['selvaNNc', 'carbonaia']], ['Esci dal cancello', ['borgoANc', 'cancello']], ['Attraversa il bosco', ['lagoNNc', 'lago']]],
  bandiera: [['Scendi dalla botola', ['ponteQr', 'botola']], ['Accendi la lampada', ['sottoQr', 'lume']], ['Guarda il sacco aperto', ['stivaQr', 'sacco']], ['Vai alla scaletta di corda', ['ponteNQr', 'corda']]],
  oca: [['Mettiti sulla casella uno', ['villaOc', 'uno']], ['Prendi il treno', ['stazioneOc', 'treno']], ['Siediti a tavola', ['cucinaOc', 'piatti']]],
  giganti: [['Accendi il forno', ['officinaGg', 'forno']], ['Prendi Costante', ['piazzaGg', 'fonderia']], ['Vai alla fonderia', ['piazzaSGg', 'fonderia']]],
  posa: [['Ascolta chi sta partendo', ['partenzaLPs', 'macchina']], ['Ascolta chi è nel rifugio', ['rifugioLPs', 'macchina']], ['Ascolta chi è in posa', ['posaLPs', 'macchina']]],
  nome: [['Gira per il forte', ['fortePn', 'campana']], ['Scopri chi è Isacco', ['casermaPn', 'campana']], ['Leggi i vecchi registri', ['guardiaPn', 'cancello']]],
  tavola: [['Rivedi la casa', ['salaVt', 'tavola']], ['Gira per casa', ['salaBVt', 'tavola']], ['Parla con tutti, poi siediti a tavola', ['salaCVt', 'tavola']]],
  traduttrice: [['Guarda la dogana, poi', ['doganaTr', 'tavolo']], ['Ascolta come è andata', ['doganaSTr', 'camera']], ['Parla con tutti, poi siediti', ['doganaBTr', 'tavolo']], ['C\'è qualcuno sveglio', ['cortileNTr', 'stalla']], ['Prepara il testo', ['doganaCTr', 'tavolo']]],
  orecchio: [['Ascolta la casa, poi torna', ['casaAo', 'letto60']], ['Qualcuno ha bussato', ['casaNAo', 'porta60']], ['Ascolta la corte', ['corteAo', 'casa60']], ['Hanno bussato al cancello', ['corteNAo', 'cancello60']], ['Ascolta la piazza', ['piazzaAo', 'cancello60']], ['Hanno bussato alla fontana', ['piazzaNAo', 'fontana']], ['Hanno bussato sul ponte', ['ponteAo', 'chiodo60']], ['Ascolta la casa, poi siediti', ['casaFAo', 'porta60']]],
  scelte: [['Guarda il guardaroba', ['guardSz', 'balcone59']], ['Ascolta la piazza', ['piazzaSz', 'gora59']], ['Guarda il campo', ['campoSz', 'bomba59']], ['Guarda la cripta', ['criptaSz', 'scala59']], ['Parla con tutti, poi apri', ['portaGSz', 'sportello59']]],
  cronaca: [['Cerca le carte', ['archivioVu', 'scrivania61']], ['Chiedi in giro', ['piazzaVu', 'osteria61']], ['Guarda bene', ['collinaVu', 'tomba']], ['Leggi le carte', ['collinaTVu', 'oddoneVu']], ['Decidi che cosa mettere', ['archivioNVu', 'leggio']]],
  cinque: [['Parla con tutti, poi sali', ['fondaKc', 'giu0']], ['Guarda il cavo', ['lampadeKc', 'giu1']], ['Parla con Sesto', ['dentroKc', 'cassa58']]],
  legno: [['Parla con tutti, poi esci', ['bottegaVq', 'esce57']], ['Guarda in giro, poi scegli', ['campoVq', 'fuoco57']], ['Parla con gli altri, poi prendi', ['campoMVq', 'sentiero57']], ['Decidi che cosa fare delle spade', ['campoNVq', 'ferro']]],
  spai5: [['Quando vuoi, di\' a Zaira', ['locPa', 'zaira']], ['Quando vuoi, parla con il capitano', ['locPa', 'dragan']], ['Genoveffa è arrivata', ['locPa', 'genoLt']], ['Sono quasi le otto', ['locPa', 'porta']], ['La cena è pronta', ['locPa', 'tavolo']]],
  spai4: [['Quando vuoi, di\' all\'impiegata', ['salaUf', 'doraUf']], ['Le sette e mezza', ['salaUf', 'doraUf']], ['Bussa alla grata', ['salaUf', 'grata']]],
  spai3: [['Quando sei pronto, torna da Marfa', ['treNs', 'marfa']], ['Riaccendi i tre lumi', () => ['treNs', ['lume1', 'lume2', 'lume3'].find(k => !S.flags.lumiNs?.[k]) || 'lume1']]],
  ese1: [['Guardati intorno a Ponteluce', ['cenereEs', 'rientro51']], ['Segui la pista nel bosco', ['boscoEs', 'rientro51']], ['È notte: cerca il sale', ['ufficioEs', 'cassettoEs']], ['Guarda la cascata prima', ['cascataEs', 'rientro51']]],
  scuse: [['Guarda che cosa fa il maestro in cortile', ['cortileSk', 'forma49']], ['Guarda che cosa fa il maestro in cucina', ['cucinaSk', 'forma49']], ['Guarda la sala grande', ['salaSk', 'forma49']]],
  zuppa: [['Guarda la cucina', ['cucinaFs', 'teresa']], ['Guarda il cortile', ['cortileFs', 'casaF44']], ['Guarda la cantina', ['cantinaFs', 'scala44']]],
  venerdi: [['La minestra è pronta', ['locVn', 'stufa']]],
  fila: [['Parla con tutti, poi mettili', ['casermaFl', 'fila50']], ['Parla con chi è rimasto', ['grottaFl', 'fila50']]],
  casa: [['Guarda la casa da fuori', ['casa0As', 'nicchia']], ['Guarda dove sono i soldati', ['casa60As', 'nicchia']], ['Dai un\'occhiata al cantiere', ['casa90As', 'nicchia']], ['Guarda dove arriva l', ['casa30As', 'nicchia']], ['Parla col signor Olmo', ['casa0As', 'olmoGAs']], ['Guarda che cosa succede alla casa', ['casa29As', 'asse']]],
  esame: [['Guardati intorno nell', ['aulaOt', 'plastico']], ['Guarda che cosa è cambiato', ['aulaOt', 'plastico']], ['Fruga nell', ['aulaOt', 'plastico']]],
  fabbro: [['Monta la prima porta', ['varco3Gf', 'diciannove']]],
  orme: [['Guardati intorno', ['selvaRn', 'pistaRn']], ['Gira per il paese', ['sottoRn', 'pistaRn']], ['Leggi la neve', ['notteRn', 'pistaRn']]],
  bugie: [['Guardati intorno', ['pietraSl', 'filomena']], ['Trova che cosa', ['pietraSl', 'orlacSl']]],
  guado: [['Aspetta la notte', ['tavMp', 'esci']], ['Guarda la tenda', () => ['tendaMp', ['lente', 'tazza', 'paesi'].find(q => !S.flags.vistiMp?.[q]) || 'mappa']]],
  conti: [['Porta l\'invito', ['locBu', 'esci']], ['È venerdì', ['locBu', 'esci']], ['Guardati intorno, poi bussa', () => { const m = ['casaABu', 'casaGBu', 'casaDBu'][S.flags.giornoBu || 0], k = [['medaglia', 'vaso', 'scarpina'], ['sedia', 'lettera', 'vicina'], ['giacca', 'borsa', 'palo']][S.flags.giornoBu || 0].find(q => !S.flags.vistiBu?.[q]); return [m, k || 'uscio']; }]],
  faro: [['Prepara la lampada', ['capoFa', 'nido']], ['Sali alla lampada e accendi', ['cucinaFa', 'scala']], ['Torna alla lampada quando', ['cucinaFa', 'scala']]],
  muro: [['Fai un lavoro e parla con la gente, poi chiudi il cancello', ['cortileMu', 'cancello']], ['Parla con Mosè nello stanzone, poi chiudi il cancello', ['stanzoneMu', 'moseMu']], ['Prepara il forte, poi vai al cancello', ['cortileMu', 'cancello']]],
  drago: [['Fai il giro, poi il fieno nella mangiatoia vecchia', ['stallaDr', 'mangiatoia']], ['Pastina è salito sulla trave: fallo scendere', ['stallaNDr', 'trave']], ['Porta Pastina a camminare sulla collina', ['collinaDr', 'perla']], ['Scendi in cortile e senti', ['cambiataDr', 'braceDr']], ['Ascolta chi è arrivato, poi sali da Pastina', ['collinaDr', 'secchio']]],
  carta: [['Guardati intorno, poi disegna', ['spiaggiaCb', 'tavolo']], ['Controlla la carta', ['sorgenteCb', 'tavolo']], ['Disegna la strada per la valle', ['sorgenteCb', 'tavolo']], ['Parla con chi vive nella valle', ['costanzaCb', 'ottavio']], ['È mattina. Disegna con Nuccio', ['costanzaCb', 'tavolo']], ['La nebbia si è abbassata', ['vettaCb', 'tavolo']]],
  centralino: [['Chiedi in paese della linea 27', ['altaLz', 'palo27']], ['Torna alla centrale quando', ['paeseLz', 'centraleS']], ['Sali alla casa in alto', ['altaLz', 'portaR']], ['Torna alla centrale per', ['paeseLz', 'centraleS']]],
  fratelli: [['Raggiungi Guado', ['guadoFb', 5, 18]], ['Entra a Guado', ['guadoFb', 'campanaFb']], [/^Parla con Zelinda: il passo/, ['macinaFb', 'zelindaFb']], ['Raggiungi la zattera', ['guadoFb', 'campanaFb']], [/^Leggi l'indice/, () => ['notteFb', S.eroe === 'martinoFb' ? 'astaS' : 'astaD']], ['Gira la ruota', () => ['notteFb', S.eroe === 'martinoFb' ? 'ruotaS' : 'ruotaD']], ['Tieni la corda', ['cordaFb', 'paloFb']]],
  testimone: [[/^(Vai all'orologio|Ogni cosa è al suo posto|È tutto pronto)/, ['rivaTe', 'orologioTe']], ['Sveglia la sposa', ['rivaTe', 'torreTe']]],
};

// Passaggi delle storie che non sono uscite, né porte col nome della mappa: [da, a, x e y (o id della cosa da toccare), da quale fatto]
export const PASSI2 = [['altarivaZ', 'covoZ', [6, 25], 'covo'], ['stivaD', 'naveD', 'su'], ['naveD', 'stivaD', 'botola'], ['armeriaJ', 'sottoJ', 'botolaJ'], ['sottoJ', 'armeriaJ', 'suJ']];
