// Gli incarichi che lasciano traccia: chi è stato aiutato ricompare più avanti, con qualcosa da dire e qualcosa da dare. ATTENZIONE: contiene la trama.
// Ogni voce: inc (l'incarico concluso), id, look, map, x, y, dir, se (quando c'è), txt (la prima volta), poi (dopo), dono (una volta sola: { oggetto: quanti }), n (cose che servono a mostrarlo).
// Nel capitolo 5 arrivano alla Rocca da soli (`arrivo`): quanti sono lo nota il sergente.
// Va caricato dopo tutti gli incarichi.
import { S } from '../state.js';
import { STORY, D, F, set } from './story.js';
import { ITEMS } from './chars.js';
import { ui } from '../ui.js';
import { INCARICHI, corso, fatto } from './incarichi.js';
import { SOSPESI } from './sospesi.js';
import { INCROCI, visto } from './incroci.js';
const cap = n => F('cap' + n), c5 = () => cap(5);
export const TRACCE = [
  // Nonna Zita e il gatto arrivano alla Rocca con gli altri
  { inc: 'gatto', id: 'prioreT', look: 'gatto', n: { cre: 'gatto' }, map: 'rocca', x: 13, y: 21, dir: 'left', se: () => F('consiglio1') && !cap(4), dono: { tisana: 1 },
    txt: `| Un gatto arancione, su una cassa al sole. Ha attraversato mezza Marca in fondo a un carro, e la cassa è già sua.
nives s| Priore?
| Il gatto vi guarda, si alza, scende e torna con un involto fra i denti. Lo posa davanti ad Aren. È una delle tisane di Nonna Zita. È un po' masticata.
aren f| È un regalo?
nives g| È un pagamento. Ti ha riconosciuto.`, poi: `| Priore dorme. Ha una zampa sopra gli occhi e l'altra sulla sua cassa.` },
  { inc: 'gatto', id: 'prioreT', look: 'gatto', n: { cre: 'gatto' }, map: 'rocca', x: 15, y: 23, dir: 'left', se: () => cap(4), dono: { tisana: 1 },
    txt: `| Priore gira intorno alla gente seduta per terra, a uno a uno, e si struscia contro ogni gamba. Quando ha finito ricomincia.
aren n| Che cosa fa?
| Una ragazza alza le spalle. «Conta. Ieri sera ne mancava uno, e si è messo a gridare finché non l'abbiamo trovato. Era nel fienile, che dormiva.»
nives f| E io che ero convinta che fosse un egoista.
| Priore si struscia contro Nives. Poi contro Aren. Due. Ci siete.`, poi: `| Priore vi passa accanto e si struscia. È già la terza volta. Si vede che il conto non gli torna.` },
  // Il cavallo del dottore conosce il giro
  { inc: 'visite', id: 'cavalloV', prop: 'cavalloEs', l: 'Guarda', seg: 1, map: 'rocca', x: 30.5, y: 22, se: () => F('consiglio1') && !cap(4), dono: { pozione2: 2 },
    txt: `| Un cavallo marrone, fermo davanti a chi tossisce. Ha una borsa di cuoio legata alla sella, e l'aria di uno in orario.
nives s| Aren. È il cavallo del dottore.
aren s| Dietro una cascata?
| Il cavallo fa due passi e si ferma davanti a una donna con uno scialle. Aspetta. Altri due passi, e si ferma davanti a un vecchio.
nives n| Sta facendo il giro.
| Nella borsa ci sono due boccette e un biglietto. «Io sono a letto con un ginocchio rotto. Lui le visite le conosce. Date retta a dove si ferma. Dott. Ansaldo.»
nives f| Un collega.
| Il cavallo riparte. Arriva davanti a Nives, e si ferma.
aren f| Nives.
nives n| Io sto bene.
@wait 400
| Il cavallo non si muove.`, poi: `| Il cavallo ha finito il giro e ricomincia. Davanti a Nives si ferma sempre un po' di più.` },
  // Otto pesi, uno no
  // Ferrando ha trovato chi conta come lui
  { inc: 'farina', id: 'ferrFa', look: 'cuoco', map: 'rocca', x: 28.4, y: 19.6, dir: 'down', se: () => cap(3) && !cap(4), dono: { pozione3: 2 },
    txt: `| Ferrando pela rape accanto alla dispensa. Ha un quaderno nuovo, e in fondo a ogni pagina c'è una riga in più.
cuoco n| Adesso in cucina comanda Fosco. Lui cuoce, io conto. Ognuno il suo mestiere.
aren n| E il giorno in più?
cuoco n| La prima sera è venuto da me con una padella in mano. «Manca una tazza», mi fa. Ho pensato: ecco, adesso lo dice.
@wait 500
cuoco f| Ne ha messa via un'altra lui. Adesso i giorni sono due.`, poi: `cuoco f| Rape anche domani. E, se proprio volete saperlo, anche dopodomani.` },
  { inc: 'pesi', id: 'egistoT', look: 'egisto', map: 'rocca', x: 17, y: 18.4, dir: 'left', se: () => cap(3) && !cap(4), dono: { pozione3: 2 },
    txt: () => `egisto n| Signori. Ufficio Pesi e Misure. Passavo.
nives s| Dietro una cascata?
egisto n| È una zona poco verificata.
| Ha la giacca bagnata e la bilancia asciutta. Guarda la bancarella di Ada, guarda il mare di gente, e si toglie gli occhiali.
egisto n| ${F('e_detto') ? 'Quel peso con il bollo nuovo ha viaggiato in tasca alla signora Ada. È l\'unico che ha salvato dal fuoco. Mi ha chiesto se vale ancora.' : 'La signora Ada ha salvato dal fuoco otto pesi. Mi ha chiesto se sono ancora tutti giusti. Ho scritto di sì. Non li ho nemmeno guardati.'}
aren n| E lei che cosa ha risposto?
egisto f| Che da oggi il campione ufficiale è quello. Sono gli altri che dovranno adeguarsi.
| Lascia ad Ada un pacchetto, «per la verifica». Dentro c'è dell'unguento, pesato con una certa larghezza.`, poi: `egisto n| Cinquantatré razioni da dividere. Qui la bilancia non serve. Mettono da parte tutti la fetta più grande per un altro.` },
  // Un giro in più: Norma cerca il suo nome
  { inc: 'lana', id: 'normaT', look: 'norma', n: { name: 'Norma' }, map: 'rocca', x: 25, y: 21.2, dir: 'left', se: () => cap(3) && !cap(4) && F('norma'), dono: { pozione3: 2 },
    txt: `norma n| È qui la coperta?
aren s| Lei è quella della lana. Quella della capra di mare.
norma n| Sono venuta a controllare l'angolo.
| La coperta copre metà della sala. La donna si inginocchia, solleva un lembo, poi un altro. All'ultimo si ferma.
norma s| ...Con due enne.
nives f| L'aveva detto lei.
norma n| Lo dico sempre. Non l'aveva mai fatto nessuno.
| Resta lì in ginocchio ancora un po'. Poi apre la sporta: ha portato altra lana, «che tanto era in più».`, poi: `norma n| Riparto domani. L'ho detto anche ieri. Zita mi sta insegnando il punto storto.` },
  { inc: 'lana', id: 'zitaT', look: 'zita', n: { name: 'Nonna Zita' }, map: 'rocca', x: 26, y: 22, dir: 'left', se: () => cap(4), dono: { tisana: 2 },
    txt: `zita n| Venite, venite. Sentite questa.
| La coperta è arrivata alla parete, ha girato l'angolo ed è tornata indietro. Dentro ci sono lana di soldati, di capra e di gente che non c'è più.
aren n| Quanti ne copre, adesso?
zita n| Ho smesso di contare quelli sotto. Conto i colori. Quando uno arriva gli chiedo un filo di quello che ha addosso, e lo metto dentro.
zita f| Così, se anche mi scordo la faccia, il filo c'è.
| Tira un capo rosso che spunta dal bordo. È della sciarpa di Aren. Lui non si è accorto di niente.
aren s| Quando l'ha preso?
zita g| Voi pensate che il gatto abbia imparato da solo?`, poi: `zita n| Un giro ogni sera. Se dovesse finire il mondo, io sono a metà di un giro. Che aspetti.` },
  // Fiori senza biglietto
  { inc: 'fiori', id: 'tildeT', look: 'tilde', map: 'rocca', x: 18, y: 28, dir: 'up', arrivo: 1, dono: { pozione5: 2 },
    txt: () => `tilde n| Permesso? Porto fiori.
| Ne ha un carretto. A ogni mazzo è legato un biglietto, e su ogni biglietto c'è scritto un nome solo.
aren n| Per chi sono?
tilde n| Per loro. In città la gente ha cominciato a dimenticarsi le cose. Prima dove ha messo le chiavi, poi di chi è la casa. ${F('f_detto') ? 'Il soldato, quello che scrive «Anemone», mi ha detto: scriviamoglielo noi, il nome.' : 'La suggeritrice, quella del nastro giallo, mi ha detto: io suggerisco per mestiere. Diamo la battuta a tutti.'}
| Ne porge uno a una donna seduta contro il muro. La donna legge il biglietto. Muove le labbra. Poi se lo appunta al petto con molta cura.
tilde f| Vedete? Fiori con il biglietto. Ho cambiato mestiere.`, poi: `tilde n| Ne ho uno anche per voi. C'è scritto «Aren». Tenetelo in tasca. Non si sa mai.` },
  // Un pacco senza bolli: la chiave e il carillon
  { inc: 'pacco', id: 'ottokarT', look: 'ottokar', map: 'rocca', x: 13.4, y: 22, dir: 'right', arrivo: 1, dono: { pozione5: 1 },
    txt: `| Un vecchio giocattolaio di Kharsa e una bambina della Lega, seduti uno di fronte all'altra. In mezzo c'è un carillon.
ottokar n| La posta non passa il confine. Allora siamo passati noi.
mirta n| Lui da una parte e io dall'altra. Ci siamo incontrati qui perché è in mezzo!
| Il vecchio tira fuori una chiave da un taschino. Gli tremano le dita. Mirta gli tiene ferma la mano, e girano insieme.
@wait 500
| È una canzone piccola, di quattordici note. Una manca. Intorno, uno dopo l'altro, smettono di parlare.
ottokar t| Me l'ero scordata. Stamattina mi ero scordato anche per chi era.
mirta n| Per me, nonno.
ottokar f| Per te. Rifacciamola da capo.`, poi: `ottokar f| Ogni volta che non mi viene un nome, la carica lei. Alla decima nota mi torna sempre.` },
  { inc: 'pacco', id: 'mirtaT', look: 'mirta', map: 'rocca', x: 14.8, y: 22, dir: 'left', arrivo: 1, muto: 1, txt: `mirta n| La nota che manca non è rotta. Lì il nonno mi faceva il solletico.`, poi: `mirta f| Quattordici note. Anzi, tredici e un solletico.` },
  // Le tre assenti
  { inc: 'gregge', id: 'pastoraT', look: 'pastora', map: 'rocca', x: 18, y: 21, dir: 'right', arrivo: 1, dono: { pozione5: 2 },
    txt: `pastora n| Quarantuno. Le ho portate tutte dentro. Non si offenda nessuno.
aren n| Le pecore? Qui?
pastora n| Dal Bivio la gente se ne andava per i campi senza sapere dove. Camminavano. E basta. La Badessa si è messa davanti a loro e ha suonato la campanella.
| La Badessa mastica, seduta, con intorno undici persone che un'ora fa non sapevano di essere insieme.
pastora f| Le sono andati dietro. Lei non si è mai voltata a guardare se c'erano. Sapeva che c'erano.`, poi: `pastora n| Manca nessuno. Lo dico ogni ora. Non perché serva. Perché è bello dirlo.` },
  { inc: 'gregge', id: 'badessaT', look: 'gatto', n: { cre: 'pecoraB', name: 'La Badessa' }, map: 'rocca', x: 16.6, y: 21, dir: 'right', arrivo: 1, muto: 1, txt: `| La Badessa vi guarda. Siete in ritardo, ma ci siete. Passi per questa volta.`, poi: `| La campanella fa un rumore solo. Undici persone alzano la testa.` },
  // Una pratica in sospeso
  { inc: 'atto', id: 'remigioT', look: 'remigioB', map: 'rocca', x: 28, y: 15.4, dir: 'right', arrivo: 1, dono: { pozione5: 1 },
    txt: () => `remigioB n| Ho la ricevuta.
carrettiereB n| Ce l'ha.
| Uno ha portato l'acqua del pozzo, dodici secchi. L'altro ha portato il carro. Discutono da un'ora su chi dei due ha portato di più.
remigioB n| Al Bivio la gente non si ricordava più di chi fosse che cosa. Case, campi, asini. Noi invece avevamo un atto firmato. In tondo.
carrettiereB f| Allora ne abbiamo fatti altri. Per tutti. Lui scrive, io gli dico che ha sbagliato.
| ${F('a_resta') ? 'Da una lanterna, accanto a Pico, una voce molto soddisfatta fa notare che manca una virgola.' : 'Remigio tiene pulito un angolo del tavolo. Dice che lì ci sta il notaio, se mai volesse dare un\'occhiata.'}`, poi: `remigioB n| Dodici secchi. Ho il conto.\ncarrettiereB n| Undici e mezzo. Uno l'hai versato guardando me.` },
  { inc: 'atto', id: 'carrettiereT', look: 'carrettiereB', map: 'rocca', x: 29.4, y: 15.4, dir: 'left', arrivo: 1, muto: 1, txt: `carrettiereB n| Se dovesse sparire tutto, il pozzo resta metà mio. Lo dice la pietra. L'altra metà è sua, purtroppo.`, poi: `carrettiereB f| È un brav'uomo. Non glielo dite: me lo metterebbe per iscritto.` },
  // Il fischio di Momolo
  { inc: 'fischio', id: 'bettinaT', look: 'bettina', map: 'rocca', x: 23, y: 27.6, dir: 'down', arrivo: 1, dono: { pozione5: 1 },
    txt: () => `| Una donna è seduta dove il rumore della cascata è più forte. Fischia verso l'acqua: tre frasi, sempre le stesse. Poi aspetta.
bettina n| Lo faccio ogni ora. Là fuori è tutto bianco e non si vede la strada. Il fischio invece si sente.
@wait 400
| Dalla nebbia, piano, qualcuno risponde. Stona parecchio.
bettina f| Ecco. ${F('b_tutti') ? 'Questo è uno dei miei. In piazza lo sanno tutti, per via della pasta.' : 'Non so chi sia. Quel fischio era solo mio. Lo sta imparando adesso, camminando.'}
bettina n| Momolo diceva: non serve cantare bene. Serve che dall'altra parte capiscano che la porta è aperta.`, poi: `bettina f| Da stamattina ne sono arrivati nove. Uno fischia meglio di me. Che nervi.` },
  // Il rio dei pegni
  { inc: 'pegni', id: 'luciettaT', look: 'luciettaP', map: 'rocca', x: 22.6, y: 30, dir: 'up', arrivo: 1, dono: { pozione5: 1 },
    txt: () => F('r_fuori') ? `luciettaP r| Capitani! Dove le attacco?
aren s| Che cosa?
| Fuori dalla cascata ci sono sette barche. Sono piene di gente, di coperte e di un armadio.
luciettaP n| Quelle evaporate. Si sono messe in fila da sole, dietro alla Pazienza. Nel rio non le cercava nessuno: sul registro non esistono più.
luciettaP f| Bepo ha portato le chiavi. Non servono a niente. Dice che si sente nudo senza.` : `luciettaP n| Siamo in due. La Pazienza e io. Più quattordici che ho raccolto per strada.
aren n| E le altre barche?
luciettaP n| Sono ancora nel rio, annodate. Bepo ci dorme sopra. Dice che finché c'è un nodo da sciogliere si ricorda chi è.
luciettaP f| Gli ho lasciato l'inventario. È alla terza barca.`, poi: `luciettaP n| Se il mondo finisce, finisce in acqua. E io in acqua sono a casa mia.` },
  // Il cielo sopra il fumo: Vesna sale all'osservatorio
  { inc: 'stelle', id: 'vesnaT', look: 'vesna', map: 'studio', x: 13, y: 12, dir: 'up', se: () => cap(4) && F('vera') && !cap(5), dono: { pozione5: 1 },
    txt: () => `vesna s| Voi! Che ci fate qui?
aren s| Che ci fai tu?
vesna n| C'era un avviso all'Accademia: «Osservatorio di Monte Lume cerca chi sa guardare. Astenersi chi sa già tutto.» Ho portato la carta. ${F('v_finestre') ? 'Quella con i numeri civici.' : 'Quella che non sta su nessun libro.'}
| Il telescopio, invece che al cielo, è puntato verso il basso, a oriente. C'è una luce minuscola.
vesna f| Da qui la soglia di casa mia si vede. L'ho cercata per prima. Papà lascia la candela a destra.
vesna n| La dottoressa Lumen ha guardato i miei disegni e ha scritto: «Sbagliati. Tenere.» Che cosa vuol dire?
nives f| Che sei assunta.`, poi: `vesna n| Ho trovato una stella nuova. L'assistente dice che è una mosca sulla lente. L'ho disegnata lo stesso.` },
  { inc: 'stelle', id: 'vesnaT', look: 'vesna', map: 'rocca', x: 32, y: 13, dir: 'left', arrivo: 1, dono: { pozione5: 1 },
    txt: `vesna n| Là fuori il bianco ha coperto le strade. Le finestre no.
| Ha steso per terra la sua carta. Su ogni punto c'è un sassolino.
vesna n| Ogni volta che arriva qualcuno gli chiedo: che luce lasciavi accesa? Tutti se la ricordano. Anche quelli che non si ricordano il nome.
| Un uomo si china, mette un sasso accanto agli altri e resta a guardarlo.
vesna f| Quando torniamo, basta seguire quelle.`, poi: `vesna n| Trentanove finestre. Manca poco a una costellazione che si veda da tutte e due le parti del confine.` },
  // Chi trattiene il fiato
  { inc: 'conta', id: 'assistenteT', look: 'assistente', map: 'rocca', x: 33, y: 17, dir: 'left', arrivo: 1, dono: { pozione5: 1 },
    txt: () => `assistente n| La dottoressa mi ha detto di mettere in salvo i dati importanti. Ho portato un cassetto.
aren n| Uno solo? Ne avete quattromila.
| Dentro, sopra una coperta piegata, ci sono due pietre vicine. Una luce piccola e una un po' meno piccola.
bimboC f| ...novantotto, novantanove, cento! Arrivo!
nonnaC r| Non guardare! Hai guardato!
| ${F('s_giro') ? 'Intorno al cassetto sono seduti sei bambini. Sanno già tutte le regole e ne hanno aggiunte tre.' : 'Intorno al cassetto si sono seduti dei bambini. Uno, piano, chiede se può giocare anche lui.'}
assistente f| Qui la gente dimentica i numeri. Loro due no. Allora contiamo tutti insieme.`, poi: `assistente n| Siamo arrivati a mille. Nessuno si è perso. Come dato è notevole.` },
  // La ruota si ferma: Amedeo ha trovato un'altra acqua
  { inc: 'ruota', id: 'amedeoT', look: 'amedeoP', map: 'rocca', x: 9.4, y: 21.6, dir: 'left', se: () => F('consiglio1') && !cap(4), dono: { pozione2: 2 },
    txt: () => `| Un uomo è inginocchiato dove passa l'acqua della cascata. Sta incastrando fra due sassi una ruota grande come un piatto.
amedeoP n| Il mulino è andato. Questa l'ho fatta con un coperchio e sei cucchiai.
brando n| Che cosa macina?
amedeoP n| Niente. Come l'altra.
| La ruota gira. Tac, tac, tac. Intorno, chi dormiva per terra si volta dall'altra parte e dorme meglio.
amedeoP ${F('o_detto') ? 'f| Di notte la fermo un\'ora. Mi siedo e ascolto. Qui si sente gente che respira. Tantissima. A lei sarebbe piaciuto: diceva che eravamo in pochi.' : 'n| Di notte qualcuno la ferma. Un\'ora, poi riparte. E le ciabatte, la mattina, sono bagnate.\n@wait 300\namedeoP f| Ha fatto tutta quella strada anche lui. Che testardo.'}`, poi: `amedeoP n| Ogni sei giri salta un colpo. Ho dovuto limarla apposta.` },
  // Chiavi senza porte: una porta nel bianco
  { inc: 'chiavi', id: 'portaT', prop: 'portaCh', l: 'Apri', map: 'ponteB', x: 31, y: 21.4, se: () => c5() && !F('soglia1'), dono: { pozione6: 2 },
    txt: () => `| Una porta, in piedi da sola in mezzo al bianco. Intorno non c'è nessuna casa. È blu, scrostata in basso, dove uno la spinge col piede.
nives s| Era chiusa anche prima?
| Aren prova la sua chiave. Entra, e non gira.
aren n| Non ancora.${F('k_muro') ? '' : `
| Prova l'altra, quella corta. Il dente di mezzo scende. Fa un rumore piccolo, di casa.
@wait 500
| Dietro la porta c'è lo stesso bianco di prima. Però sulla soglia ci sono due zoccoli da lavoro, uno accanto all'altro.
nives t| Qualcuno c'era.`}
| Per terra, contro lo stipite, c'è un involto lasciato da chi usciva di fretta.`, poi: () => `| La porta è chiusa. È bello che ce ne sia una.` },
  // I fogli di Lina e un piatto di troppo: due cose lasciate nel posto che è diventato bianco
  { inc: 'fogli', id: 'foglioT', prop: 'foglio', l: 'Guarda', map: 'ponteB', x: 36, y: 18.6, se: () => c5() && !F('soglia1'),
    txt: () => `| Un foglio, fermato con un sasso. È un disegno a pastello: una bambina${F('l_tutti') ? ' con sei mani' : ' che somiglia a una rapa'}.
aren n| È quello di Lina. L'aveva messo in tasca a qualcuno.
| Intorno è tutto bianco, le case, l'erba, l'ombra delle persone. Il foglio no. I colori sono ancora tutti lì, fino ai bordi.
nives s| Perché non si cancella?
aren n| ${F('l_tutti') ? 'Perché l\'hanno fatto in tanti. Per toglierlo bisognerebbe che se lo dimenticassero tutti insieme.' : 'Non lo so. Forse perché lo stiamo guardando.'}`, poi: `| Il pastello rosso è un po' uscito dal bordo. È la cosa più viva di tutta la piazza.` },
  // Nessuna parte piccola: una locandina, e un posto tenuto da parte
  { inc: 'otto', id: 'bustaT', prop: 'foglio', l: 'Leggi', map: 'rocca', x: 27.4, y: 17.6, se: () => c5() && !F('soglia1'), dono: { pozione6: 2 },
    txt: () => `| La borsa di Kasimir, appesa a un chiodo. Di solito è piena di lettere che non partono. Oggi fuori ce n'è una sola, già chiusa.
aren n| «Alla signora madre di Tilo. Strada del Maglio, seconda porta.»
@wait 400
nives s| C'è il francobollo.
| È la prima volta che ne attacca uno. È dritto come un soldato.
aren n| Non c'è posta, adesso. Non c'è nemmeno domani.
nives n| Lo sa.
@wait 500
| Sul retro, dove va il mittente, c'è scritto: «Kasimir. Tornerà a mangiare. Abbia pazienza.»
nives f| ${S.flags.ot_scelta === 2 ? 'Una parola a lui, e tre righe a sua madre. Sta prendendo la mano.' : 'A lui un ordine, e a sua madre una promessa. Sta prendendo la mano.'}`, poi: `| La busta è al suo posto, pronta. Qualcuno ci ha appoggiato sopra un sasso, perché non prenda freddo.` },
  { inc: 'teatro', id: 'locandinaT', prop: 'foglio', l: 'Leggi', map: 'ponteB', x: 16.4, y: 19.4, se: () => c5() && !F('soglia1'), dono: { pozione6: 2 },
    txt: () => `| Una locandina scritta a mano, con le lettere d'oro. L'oro è tuorlo d'uovo. «Compagnia della Rocca. Prossima replica: Ponteluce, in piazza. Quando ci sarà di nuovo la piazza.»
aren n| È la calligrafia di Amalia.
| Sotto c'è l'elenco degli attori. Cinquantadue nomi, e uno spazio vuoto lasciato apposta, della misura giusta.
nives s| E questo in fondo?
| In fondo, piccola e diritta, c'è un'altra mano. «Prima fila: riservata alla signora col ventaglio. Arriverà in ritardo. Tenerle il posto.»
@wait 500
nives t| Ci sperano davvero.
aren d| ${S.flags.np_corvo === 1 ? 'Uno che esce davanti a tutti può sperare quello che vuole.' : 'Uno che sa le battute di tutti, di solito sa anche come va a finire.'}
| Dietro la locandina, legato con lo spago, c'è un involto. «Per gli attori», dice il biglietto.`, poi: `| La locandina tiene, anche qui. Qualcuno ha messo quattro sassi sugli angoli.` },
  { inc: 'piatto', id: 'piattoT', prop: 'tavolo', l: 'Siediti', map: 'ponteB', x: 34, y: 21.4, se: () => c5() && !F('soglia1'), dono: { pozione6: 2 },
    txt: () => `| Un tavolo in mezzo alla piazza. Sopra c'è un piatto, coperto con un altro piatto. È caldo.
nives s| Chi può averlo messo qui?
| Sotto c'è un biglietto, scritto con la calligrafia di Sara: «Per chi arriva. Il sale è a parte.»
@wait 400
aren n| È lo stesso di casa sua. Quello in più.
| Ne mangiate un po' per uno. ${F('t_riga') ? 'Qualcuno, senza dirlo, ne lascia una parte sul bordo. Anche nel registro di Holt c\'era una riga così.' : 'Ne resta. Lo coprite di nuovo, perché non si raffreddi.'}`, poi: `| Il piatto è coperto. Se si avvicina la mano, è ancora caldo.` },
  // Senza rete
  { inc: 'numero', id: 'cassaMT', prop: 'cassa', l: 'Guarda', seg: 1, map: 'rocca', x: 11.6, y: 19.6, se: () => F('lumi') && !cap(5), dono: { pozione5: 1 },
    txt: () => `| Per terra, accanto alla cassa, i due quadrati di gesso sono diventati undici. Ognuno ha un nome, scritto da qualcuno che le lettere le sta imparando adesso.
aren n| Sono i segni di dove si cade.
| Due bambini saltano insieme, uno verso destra e uno verso sinistra. Si scontrano. Si guardano. Ridono insieme, e poi si accorgono di averlo fatto insieme.
@wait 400
| Sull'ultimo quadrato c'è scritto «Mela». Dentro ci sono due impronte di scarpe, piccole. ${S.flags.nu_chi === 2 ? 'Qualcuno ci ha disegnato intorno una cornice.' : 'Lina ci ha messo accanto una sedia, per chi tiene le cose delicate.'}
aren f| Quelle sono vere.`, poi: `| Undici quadrati di gesso. Nessuno ci passa sopra. Fanno tutti il giro, anche chi va di fretta.` },
  // Nessuno ha chiesto dove
  { inc: 'dove', id: 'lanternaVeT', prop: 'lanternaVe', l: 'Ascolta', seg: 1, map: 'rocca', x: 32.6, y: 7.4, se: c5, dono: { pozione5: 1 },
    txt: () => `| In cima alla scala la lanterna del minatore è più accesa del solito. Aren non ha l'orecchio di Vera. Eppure, se trattiene il fiato, qualcosa si sente.
voce n| ...trentotto. Trentanove. Quaranta.
| Una donna sale di corsa, con un secchio. La luce si alza.
voce n| ...quarantuno. E poi uno che non mi viene il nome. Non importa. L'ho visto uscire, quindi c'è.
@wait 500
aren t| La gente si scorda i nomi. Lui no. Lui non li ha mai saputi.
| Ci pensa, e gli sembra la cosa più sicura che abbia sentito da giorni.
voce n| ...quarantadue. Tutti fuori.${S.flags.ve_scelta === 2 ? '\n| Sotto la lanterna c\'è uno sgabello. È di chi fa il turno.' : '\n| Sotto la lanterna qualcuno ha scritto col gesso: «Dove: qui».'}`, poi: `| La luce si alza di un dito, e poi torna giù. Ha contato anche Aren.` },
  // Uno che non bussa
  { inc: 'tazza', id: 'sgabelliClT', prop: 'sgabello', l: 'Guarda', seg: 1, map: 'rocca', x: 19.6, y: 15.6, se: () => cap(4) && !cap(5), dono: { pozione5: 1 },
    txt: () => `| Gli sgabelli adesso sono due. Su uno c'è il bastone di Celeste. Sull'altro uno scialle, piegato in quattro.
nives n| C'è ancora la fila, la mattina. Solo che non chiedono più che cosa succede domani.
aren n| E che cosa chiedono?
nives n| Dei passi. Chi ha lasciato qualcuno indietro viene qui, e gli racconta come camminava. Celeste lo rifà col bastone. Sara tiene il conto.
@wait 500
| Per terra, fra i due sgabelli, la pietra è segnata da tanti piccoli colpi. In mezzo c'è una tazza vuota, girata all'insù.
aren t| ${S.flags.cl_scelta === 2 ? 'Io non le ho detto niente, quella sera.' : 'Le avevo detto che mi dispiaceva. Non sapeva dove metterlo.'}
nives n| ${S.flags.cl_scelta === 2 ? 'Lo so. Me l\'ha raccontato lei. Ha detto che si sentiva benissimo.' : 'Guarda sotto la tazza.'}${S.flags.cl_scelta === 2 ? '' : '\n| Sotto c\'è un foglietto, con la calligrafia di Sara. «Qui.»'}`, poi: `| Due sgabelli e una tazza. Non è vuota: qualcuno ci ha appena versato dell'acqua calda.` },
  // Mezze borse
  { inc: 'mezze', id: 'spicciolaT', look: 'spicciolaMb', map: 'rocca', x: 17.6, y: 16.8, dir: 'down', se: () => cap(4) && !cap(5), dono: { pozione5: 1 },
    txt: () => `spicciolaMb f| Aren! Siamo venute con il carro delle lenzuola! Nuccia dice che qui dormono in tanti, e che nessuno sa piegare.
aren n| E Altariva?
spicciolaMb n| Là la gente si scorda di venire a riprendersi la roba. ${S.flags.mb_scelta === 1 ? 'Io gliela riporto di notte, e la metto nei cassetti. Al mattino sono contenti, e non sanno perché.' : 'Io busso, e dico: questa è sua. Certe volte non ci credono. Allora gli faccio vedere il nome sull\'orlo.'}
@wait 400
spicciolaMb n| Ho pensato a quella regola, quella a cui mancava un pezzo. Secondo me il pezzo è questo: se uno ha meno di te, gli dai metà.
aren s| ...
spicciolaMb n| È giusto?
aren f| Diglielo. Diglielo come l'hai detto a me.
spicciolaMb n| Gliel'ho già detto. Ha risposto che le era entrato del sapone in un occhio.`, poi: `spicciolaMb n| Il conto adesso lo teniamo in due. Lei segna quello che prende. Io segno quello che resta.` },
  // Pronto per domani
  { inc: 'domani', id: 'bancoTT', prop: 'bancoTq', l: 'Guarda', seg: 1, map: 'rocca', x: 12.6, y: 10.6, se: () => cap(4) && !cap(5), dono: { pozione5: 1 },
    txt: `| Il banco di Teo è chiuso. Davanti c'è un cartello di lamiera: «PRONTO QUANDO È PRONTO. IL TITOLARE DORME.»
| Sotto, in piccolo, con un'altra calligrafia: «Non dormo. Ricarico le idee. T.»
| E sotto ancora: «DORME. L.»
@wait 400
| Il quaderno è aperto sull'asse. L'elenco delle cose da aggiustare è tutto spuntato. Resta l'ultima riga: «Latta».
| È stata cancellata. Accanto c'è scritto: «Basta chiederglielo.»`, poi: `| Da sotto il banco arriva un piccolo fischio, regolare. Il titolare dorme.` },
  // Una porta che canta
  { inc: 'porta', id: 'scarpeJT', prop: 'scarpeJ', l: 'Guarda', seg: 1, map: 'rocca', x: 31.8, y: 11.6, se: () => F('lumi') && !cap(5), dono: { pozione5: 1 },
    txt: () => `| Davanti alla porta del maestro ci sono ${S.flags.via?.saya ? 'otto' : 'nove'} paia di scarpe. Sei sono da bambino. Hanno tutte la punta verso fuori.
nives s| Dormono qui?
aren n| È l'unica porta della Rocca che canta. Non si esce di nascosto, e non si resta fuori.
| Sul legno, in basso, qualcuno ha scritto dei numeri col gesso. Uno, due, tre. Accanto a ogni numero c'è un nome, e ogni nome ha una calligrafia diversa.
@wait 400
${S.flags.via?.saya ? `| Accanto al nove il nome non c'è. C'è una riga sola, scritta benissimo: «Torna sempre.»
nives t| Non sa nemmeno chi è.
aren n| No. Però le tiene il posto.` : `| L'ultimo è scritto più piccolo degli altri: «Nove. Saya. Scusate il ritardo.»
nives f| Adesso il conto gli torna.`}`, poi: `| Le scarpe sono in fila, dritte. Una mano le raddrizza tutte le sere, anche quelle che erano già dritte.` },
];
// Un incarico concluso ha la sua traccia; uno accettato e lasciato indietro ha il suo seguito (sospesi.js)
const voce = id => INCARICHI.find(q => q.id === id), indietro = id => corso(id) && !voce(id).aperto(), TUTTE = [...TRACCE, ...SOSPESI];
for (const t of SOSPESI) if (t.dia) voce(t.inc).rimasto = () => (S.flags.tracce || []).includes(chiave(t)) && t.dia;
const vale = t => (SOSPESI.includes(t) ? indietro(t.inc) : fatto(t.inc)) && (t.arrivo ? c5() && !F('soglia1') : t.se());
function chiave(t) { return t.id + (t.arrivo ? 5 : TRACCE.filter(q => q.id === t.id).indexOf(t)); }
// Quando due favori si incrociano (incroci.js): prima si ascoltano i due ritorni, poi chi fa partire la scena ha di nuovo qualcosa da dire
const TR = id => TRACCE.find(t => t.id === id && vale(t)), udito = t => (S.flags.tracce || []).includes(chiave(t));
const incrocio = t => { const q = INCROCI.find(q => q.chi === t.id && q.inc.every(fatto) && TRACCE.includes(t)); return q && q.con.every(TR) && [t, ...q.con.map(TR)].every(z => z.muto || udito(z)) ? q : null; };
const incontra = async (C, q) => {
  const W = C.W, T = v => typeof v === 'function' ? v() : v, ora = W.hero && [(W.hero.x / 24 - .5), (W.hero.y - 20) / 24, W.hero.dir], via = Object.keys(q.posti).map(k => { const e = W.get(k); return [k, e.x, e.y, e.dir]; }); C.scene();
  const metti = async () => { await C.fade(1, 260); C.group(...q.noi); for (const k in q.posti) C.place(k, ...q.posti[k]); C.cam(...q.cam, 0);
    for (const c of q.cose || []) cose.push(W.stage.addProp(...c, {})); for (const [look, ...a] of q.gente || []) nuovi.push(C.spawn(look, ...a));
    // Chi passava di lì si fa da parte finché dura
    const scena = W.ents.filter(e => e.hero || e.fol || nuovi.includes(e) || e.id in q.posti); for (const e of W.ents) if (!scena.includes(e) && !e.hidden && scena.some(z => Math.hypot(z.x - e.x, z.y - e.y) < 30)) { e.hidden = true; tolti.push(e); }
  }, cose = [], nuovi = [], tolti = []; await metti(); await C.fade(0, 320);
  const P = T(q.txt).split(/^§$/m); await D(C, P[0]); if (P[1]) { await C.fade(1, 600); q.tra?.(C); await C.wait(600); await C.fade(0, 600); await D(C, P[1]); }
  await C.fade(1, 400); for (const [k, x, y, d] of via) { const e = W.get(k); C.pose(k, null); Object.assign(e, { x, y, dir: d }); } for (const id of S.party) C.pose(id, null); for (const z of cose) W.stage.foot(z, 0); for (const e of tolti) e.hidden = false; W.ents = W.ents.filter(e => !nuovi.includes(e)); W.stage.props = W.stage.props.filter(z => !cose.includes(z)); if (ora) C.group(...ora); (S.flags.incroci ||= []).push(q.id); const e = W.get(q.chi) || W.stage.prop(q.chi); if (e) e.segno = 0; C.save(); C.camBack(0); await C.fade(0, 400);
  ui.toast('Nel Diario: due favori si sono incontrati');
};
for (const q of INCROCI) for (const id of q.inc) { const v = voce(id), prima = v.poi; v.poi = () => (typeof prima === 'function' ? prima() : prima) + (visto(q) ? ' ' + q.dia : ''); }
const parla = t => async C => {
  { const q = incrocio(t); if (q) return visto(q) ? (C.scene(), D(C, q.poi)) : incontra(C, q); }
  const k = chiave(t), L = S.flags.tracce ||= [], T = v => typeof v === 'function' ? v() : v; C.scene(); if (L.includes(k)) return D(C, T(t.poi));
  await D(C, T(t.txt)); L.push(k); for (const o in t.dono || {}) C.give(o, t.dono[o]); C.save(); const e = C.W.get(t.id) || t.prop && C.W.stage.prop(t.id); if (e) e.segno = 0;
  for (const z of TRACCE) if (z.map === t.map && vale(z) && daVedere(z)) { const e = C.W.get(z.id) || z.prop && C.W.stage.prop(z.id); if (e) e.segno = 1; }
};
const daVedere = t => { const q = incrocio(t); return !!q && !visto(q); };
// Chi ha qualcosa di nuovo da dire, e dove (per src/daffare.js)
export const ritorni = () => S.storia ? [] : TUTTE.filter(t => vale(t) && (!t.muto && !udito(t) || daVedere(t))).map(t => ({ map: t.map, id: t.id }));
// Quante persone aiutate sono arrivate da sole, nel capitolo 5
export const arrivati = () => new Set(TRACCE.filter(t => t.arrivo && vale(t)).map(t => t.inc)).size;
ITEMS.registroH = { name: 'Pagina di Holt', slot: 'acc', mod: { pv: 180, atk: 10, mag: 10, vel: 4 }, price: 0, d: 'PV massimi +180, Attacco +10, Magia +10, Velocità +4. Un elenco di nomi. In fondo c\'è scritto: «Venuti da soli».' };
const NOMI = { fiori: 'una fioraia', pacco: 'un giocattolaio con la nipote', gregge: 'quarantuno pecore', atto: 'due che litigano', fischio: 'una che fischia', pegni: 'una con la barca', stelle: 'una che disegna finestre', conta: 'un cassetto' };
const registro = dopo => async C => {
  if (F('registroOk') || arrivati() < 3) return dopo(C); const n = arrivati(), L = [...new Set(TRACCE.filter(t => t.arrivo && vale(t)).map(t => t.inc))].map(k => NOMI[k]); C.scene();
  await D(C, `sergente n| Esploratore. Una cosa di servizio.
| Holt gira il registro perché si possa leggere. La colonna degli arrivi è piena. Quella dei motivi è quasi vuota.
sergente n| Oggi sono entrate parecchie persone che io non conosco. Per esempio: ${L.join(', ').replace(/, ([^,]+)$/, ' e $1')}. A ognuna ho chiesto: chi vi manda?
aren n| E che cosa hanno risposto?
sergente n| Tutte la stessa cosa. «Quello con la sciarpa.» Il nome, qualcuno, non se lo ricordava. La sciarpa sì.
@wait 400
aren t| Erano solo dei favori.
sergente f| Già. Nella colonna ho scritto: «venuti da soli». ${n >= 6 ? 'Ho dovuto aggiungere un foglio. Tenga, è la copia. Pesa, per essere carta.' : 'Mi sembrava importante che restasse da qualche parte.'}`);
  set('registroOk'); if (n >= 6) C.give('registroH', 1); else C.give('pozione5', 2); C.save();
};
const una = { npcs: STORY.npcs, dress: STORY.dress };
STORY.npcs = m => {
  let L = una.npcs(m); if (S.storia || !L.length) return L;
  if (m === 'vostrad' && fatto('stelle') && cap(4)) L = L.filter(n => n.look !== 'vesna');
  if (m === 'rocca' && c5()) { const h = L.find(n => n.look === 'sergente'); if (h && !F('soglia1')) { h.segno ||= !F('registroOk') && arrivati() >= 3; h.talk = registro(h.talk); } }
  for (const t of TUTTE) if (!t.prop && t.map === m && vale(t)) L.push({ look: t.look, id: t.id, x: t.x, y: t.y, dir: t.dir, talk: parla(t), segno: !t.muto && !udito(t) || daVedere(t), ...t.n });
  return L;
};
STORY.dress = (m, W) => { una.dress(m, W); if (S.storia) return; for (const t of TUTTE) if (t.prop && t.map === m && vale(t)) { const p = W.stage.addProp(t.prop, t.x, t.y, { id: t.id }); p.act = { l: t.l, run: parla(t) }; if (t.seg) p.segno = !udito(t) || daVedere(t); } };

