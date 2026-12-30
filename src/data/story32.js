// Traslochi celesti: dialoghi, scelte e finali. ATTENZIONE: contiene tutta la trama di questa storia.
// Una casa intera appesa a un pallone. Tre volte bisogna buttare qualcosa: quello che cade atterra da qualche parte, e ci si ritorna sopra. Quello che resta serve a bordo.
// Non deve anticipare nulla della storia principale. Posizioni e inneschi stanno in scene32.js.
import { S } from '../state.js';
import { D, F, set } from './story.js';
import { CHATS } from './chats.js';
import { chiudi, storia } from './storie.js';
import { zavorra } from '../zavorra.js';

export const PALCHI32 = {};
const palco = (C, id) => PALCHI32[id](C);
export const NOMI32 = { nillaTc: 'Nilla', zanobiTc: 'Zanobi', isauraTc: 'Isaura', lambertoTc: 'Lamberto', bolliTc: 'Clorinda Bolli', praticanteTc: 'Il praticante', mugnaiaTc: 'Gelsomina', bandistaTc: 'Il maestro Pif', zittoTc: 'Il priore', novizioTc: 'Il novizio' };

// ---------------------------------------------------------------- Le dieci cose
// p: peso. a: sul conto della ditta. r: che cosa racconta Isaura. b: a che cosa serve se resta a bordo. giu: che cosa diventa dove cade (Mulinello, Monte Zitto, il Prato)
export const COSE = {
  piano: { p: 3, n: 'Il pianoforte', a: 'Un pianoforte a coda. Manca il la.', r: `isauraTc n| La signora lo suonava la domenica. Malissimo. Una volta le ho nascosto il la, sperando che smettesse.\nnillaTc s| È stata lei?\nisauraTc f| Ce l'ho ancora nel grembiule. Senza il la, suonava meglio.`, giu: ['È finito nella piazza, in piedi. Adesso il paese ha una banda.', 'È entrato dal tetto della cappella. I monaci ci fanno asciugare i cavoli.', 'È sul prato, a gambe all\'aria. Dentro ci abita già una lepre.'] },
  nonno: { p: 3, n: 'La statua del nonno', a: 'Un antenato di marmo. Indica qualcosa, ma non si sa che cosa.', r: `isauraTc n| Il nonno del conte. Il dito indica la cantina. Da vivo faceva uguale.\nzanobiTc f| Un uomo coerente.`, giu: ['È caduto dritto nel campo, e indica il paese. I viandanti non si perdono più.', 'È piantato nell\'orto. I monaci lo salutano, perché tace meglio di loro.', 'Ha centrato la carrozza degli ufficiali giudiziari. Indica la ruota rotta.'] },
  armadio: { p: 3, n: 'L\'armadio', a: 'Un armadio grande come una stanza. Chiuso a chiave.', r: `isauraTc n| Lì dentro la signora ci si nascondeva quando venivano i parenti.\nnillaTc n| E lei?\nisauraTc f| Io le passavo i biscotti dalla serratura.`, giu: ['Si è aperto cadendo. Mezzo paese è vestito da ballo, e nessuno vuole cambiarsi.', 'Al monastero lo usano da confessionale. C\'è la fila: è l\'unico posto dove si può parlare.', 'È in mezzo al prato, in piedi, con le ante aperte. Sembra una porta per qualche posto.'] },
  cassaforte: { p: 3, n: 'La cassaforte', a: 'Una cassaforte. La combinazione è andata persa trent\'anni fa.', r: `isauraTc n| Dentro c'è la cosa più preziosa di tutta la villa.\nnillaTc s| Oro?\nisauraTc n| La ricetta del timballo. La cuoca non si fidava di nessuno.`, giu: ['Ha fatto un buco, e dal buco è uscita acqua. Mulinello ha un pozzo nuovo.', 'È rotolata per centodue gradini. Il novizio li ha contati tutti, con la testa sotto il cuscino.', 'Si è aperta, finalmente. Un cuoco, da qualche parte, sta piangendo di gioia.'] },
  vasca: { p: 2, n: 'La vasca da bagno', a: 'Una vasca con i piedi di leone. Uno è di un altro leone.', r: `isauraTc n| L'oca è nata lì dentro.\nzanobiTc s| Nella vasca?\nisauraTc n| Era marzo, faceva freddo. La signora per due mesi si è lavata in cucina.`, giu: ['I bambini la usano per scendere dalla collina. Ha già vinto due gare.', 'È sotto la grondaia. Il priore ci fa il bagno il giovedì, e canta sottovoce.', 'È piena d\'acqua piovana. Sette rane la considerano casa loro.'] },
  divano: { p: 2, n: 'Il divano', a: 'Un divano di velluto. Manca un cuscino, ma non lo si dice.', r: `isauraTc n| In sessant'anni non mi ci sono mai seduta.\nnillaTc n| Non glielo permettevano?\nisauraTc t| Me lo chiedeva tutte le sere. Ero io che dicevo: poi, signora. Poi.`, giu: ['È nella sala d\'attesa del mulino. Prima non c\'era una sala d\'attesa. Prima non aspettava nessuno.', 'I monaci ci dormono a turno. Hanno messo un regolamento, ed è già lungo tre pagine.', 'È sul prato, rivolto verso la valle. Ci sono già due pecore.'] },
  pendola: { p: 2, n: 'La pendola', a: 'Una pendola che batte tredici colpi. Il tredicesimo è gratis.', r: `isauraTc n| Batte un colpo in più. La signora diceva: è l'ora per le cose che non si fanno mai.\nnillaTc n| E le facevate?\nisauraTc t| Dicevamo che le avremmo fatte.`, giu: ['È incastrata sul campanile. Il paese adesso è in anticipo su tutti, e se ne vanta.', 'Batte nel chiostro. In un posto dove non parla nessuno, si nota.', 'È nell\'erba, e continua. A mezzogiorno le pecore si spaventano. Al tredicesimo, ridono.'] },
  lampadario: { p: 1, n: 'Il lampadario', a: 'Un lampadario di cristallo. Ottanta gocce, contate.', r: `isauraTc n| Ottanta gocce. Le lavavo una alla volta, il primo del mese. Fanno cinquantasettemila gocce, in una vita.\nzanobiTc s| Le ha contate?\nisauraTc n| Che cosa vuole fare, mentre lava un lampadario?`, giu: ['È appeso alla pala più alta del mulino. Di notte il paese gira tutto, a puntini.', 'È nel refettorio. I monaci mangiano la minestra con gli occhiali da sole.', 'È appeso all\'unico albero del prato. I corvi hanno chiesto rinforzi.'] },
  ritratto: { p: 1, n: 'Il ritratto', a: 'Un ritratto di donna. Dietro c\'è scritto: «Non le somiglia».', r: `isauraTc t| La signora a vent'anni. Il pittore le ha fatto il naso piccolo per cortesia. Lei gli ha tolto dieci monete, per cortesia.\n| Isaura raddrizza la cornice, che è già dritta.`, giu: ['È appeso all\'osteria. Tutti giurano di averla conosciuta. Uno dice di averle prestato un ombrello.', 'È nella cappella, e i monaci hanno già tre versioni diverse della sua santità.', 'È appoggiato a un sasso, rivolto verso la casetta. Come se controllasse.'] },
  servizio: { p: 1, n: 'Il servizio da quarantotto', a: 'Piatti per quarantotto persone. Ne sono stati usati due.', r: `isauraTc n| Quarantotto coperti. In quella casa, dopo la guerra, eravamo in due. A turno, per non far torto ai piatti.\nnillaTc n| Quindi ci mettevate...\nisauraTc f| Ventiquattro giorni. Poi si lavava.`, giu: ['Si è rotto in modo meraviglioso. La strada del mulino adesso è un mosaico.', 'È atterrato intero, sul fieno. I monaci sono undici. Hanno invitato trentasette pellegrini, per educazione.', 'È sparso nell\'erba, a cerchi. Sembra apparecchiato.'] },
};
export const K = Object.keys(COSE), via = () => S.flags.viaTc || {}, aBordo = k => via()[k] === undefined, caduto = n => K.filter(k => via()[k] === n), peso = () => K.filter(aBordo).reduce((a, k) => a + COSE[k].p, 0), tappa = () => S.flags.capTc || 1;
const GETTI = [[3, 'Il pallone non sale', 'La valle di Mulinello è proprio lì sotto.'], [4, 'La tempesta ci tira giù', 'Sotto le nuvole c\'è Monte Zitto. Si sente una campana.'], [4, 'Il passo è troppo alto', 'Di là c\'è il Prato. Si vede già.']];
// Il getto: si sceglie che cosa cade. Non si torna indietro, ma ci si passa sopra
export async function getto(C, n) {
  const [serve, titolo, dove] = GETTI[n], r = await zavorra({ titolo, dove, serve, voci: K.filter(aBordo).map(k => ({ id: k, n: COSE[k].n, d: COSE[k].a, p: COSE[k].p })) });
  S.flags.viaTc = { ...via(), ...Object.fromEntries(r.map(k => [k, n])) }; C.save();
  for (const k of r) { C.sfx('wind'); await D(C, `| ${CADE[k]}`); } C.sfx('crollo'); await C.shake?.(.3);
}
const CADE = {
  piano: 'Il pianoforte va giù di coda. Per un attimo, in aria, è perfettamente intonato.', nonno: 'Il nonno esce di testa, indicando il basso. Ha sempre avuto ragione lui.', armadio: 'L\'armadio fa due giri su sé stesso, con eleganza. Una manica saluta.', cassaforte: 'La cassaforte non cade: se ne va. C\'è una bella differenza di velocità.', vasca: 'La vasca scende dondolando. L\'oca la guarda partire, e soffia al mondo intero.', divano: 'Il divano plana. Nessuno lo avrebbe detto, di un divano.',
  pendola: 'La pendola batte l\'ora mentre cade. Tredici colpi. Il tredicesimo si sente dopo il botto.', lampadario: 'Il lampadario apre le braccia, prende il sole, e per due secondi la valle ha ottanta arcobaleni.', ritratto: 'La signora scende a pancia in su. Ha l\'espressione di chi se lo aspettava.', servizio: 'Quarantotto piatti si mettono in fila, da soli, uno dietro l\'altro. Sembrano oche.',
};

// ---------------------------------------------------------------- 0. La villa
export async function prologo(C) {
  await palco(C, 'villa'); C.music('festa'); await C.fade(0, 1200);
  await D(C, `| Traslochi Celesti. Ditta fondata tre anni fa, fallita due volte. Una mongolfiera, un fuochista, e un motto dipinto sul fianco: «Consegniamo tutto». Sotto, più piccolo: «Quasi».
    nillaTc n| Una villa intera. Centodue stanze. E lei quante cose si porta via?
    isauraTc n| Dieci.
    nillaTc f| Dieci si fanno.
    @wait 400
    zanobiTc s| Nilla. Una è un *pianoforte*.
    isauraTc n| E l'oca. L'oca non si conta, perché decide lei.
    | L'oca si chiama Generale. È già salita a bordo. Ha scelto il posto migliore, che era quello di Zanobi.
    zanobiTc a| Io con quella bestia non volo. Le oche portano male. È risaputo.
    nillaTc n| L'hai detto anche dei gatti, delle suore e del mercoledì.
    zanobiTc n| E quando siamo caduti, che giorno era?
    @wait 500
    nillaTc n| ...Signora contessa, dove si va?
    isauraTc n| Al Prato. Di là dal passo. C'è una casetta con una porta sola.
    nillaTc n| E ci entra un pianoforte?
    isauraTc f| Io ho detto dove. Non ho detto che ho pensato a tutto.
    @sfx knock ; shake .3
    bolliTc a| *In nome della Legge, del Catasto e del Regolamento Aereo!* Fermi con quel divano!`);
  await palco(C, 'ufficiali'); await C.fade(0, 500); await D(C, `| Il cancello si apre da solo, per paura. Entrano in quattro, con i timbri alla cintura. Davanti c'è una donna alta, con un cappello pieno di marche da bollo.
    bolliTc d| Clorinda Bolli, Ufficiale Giudiziario Superiore. Tutto quello che esce da questa villa appartiene all'erede. Ho qui l'elenco.
    lambertoTc f| Sarei io! Buongiorno. Lamberto. Nipote. Unico. Dispiaciutissimo per la zia.
    isauraTc c| Non sei mai venuto a trovarla. Nemmeno per sbaglio.
    lambertoTc n| C'era sempre brutto tempo.
    nillaTc n| Signora contessa, chi sono questi?
    @emote isauraTc …
    bolliTc s| *Contessa?*
    isauraTc d| Si parte, ragazza. Adesso. Le spiego in aria.
    zanobiTc a| Ecco! L'oca! L'avevo *detto!*`);
  await C.battle('ufficialiTc'); await C.fade(1, 700); await palco(C, 'bordo'); C.music('festa'); await C.fade(0, 900);
  await D(C, `| Il pallone si alza di un metro. Poi ci ripensa.
    zanobiTc a| Pesa troppo! O scende la roba, o scendiamo noi!
    nillaTc s| Non posso *buttare* la roba di una cliente! È sul motto!
    zanobiTc n| C'è scritto «quasi».
    isauraTc n| Butti, butti. Sotto c'è Mulinello. È gente che ha sempre bisogno di qualcosa.`);
  await getto(C, 0); set('partiti'); await D(C, `| Il pallone fa un salto, come uno che si è tolto uno zaino.
    bolliTc a| *Questo è abbandono di beni in quota! Articolo novantuno!*
    nillaTc f| Ci scriva! L'indirizzo è «in alto»!`);
  await C.fade(1, 900); await C.card('Traslochi celesti', 'Consegniamo tutto. Quasi.', 3200); C.obj(BRUCIA);
}
const BRUCIA = 'Guarda che cosa è rimasto a bordo, poi accendi il bruciatore';

// ---------------------------------------------------------------- 1. Mulinello
export async function mulinello(C) {
  S.flags.capTc = 1; set('giuTc'); await C.fade(1, 700); await C.card('Prima fermata: Mulinello', 'Un mulino, una piazza, e molto vento', 2800); await palco(C, 'mulinello'); C.music('villaggio'); await C.fade(0, 1000); const [k] = caduto(0).sort((a, b) => COSE[b].p - COSE[a].p);
  await D(C, `nillaTc n| Ci serve olio per il bruciatore. Atterriamo, compriamo, ripartiamo. E ci scusiamo per... per quello.
    zanobiTc n| Per quello *cosa?*
    | ${COSE[k].giu[0]}
    mugnaiaTc f| Siete voi, quelli lassù? *Benedetti!* Ne avete ancora?
    nillaTc s| Come, *ancora?*
    mugnaiaTc n| Qui non cade mai niente di buono. Grandine, e una volta un cugino. Gelsomina, piacere. Il mulino è mio. L'olio ve lo do, ma le pale sono ferme da stamattina.
    zanobiTc n| Il vento c'è.
    mugnaiaTc n| Il vento sì. È che sulle pale ci si sono seduti i Nuboli. Quando ridono loro, noi non maciniamo.`);
  C.obj('Guarda che cosa è caduto a Mulinello, poi sali al mulino');
}
export const VOCI32 = {
  mugnaia: () => F('nuboliTc') ? `mugnaiaTc f| Olio per tre giorni! E se vi avanza qualcosa da buttare, noi siamo qui. Basta un fischio. Poi ci spostiamo.` : `mugnaiaTc n| I Nuboli? Sono nuvole piccole, maleducate. Vivono di starnuti. Se salite sul mulino, tenetevi il cappello.`,
  bandista: () => caduto(0).includes('piano') ? `bandistaTc f| Suoniamo da vent'anni senza pianoforte. Adesso suoniamo da stamattina *con* il pianoforte.\nnillaTc n| Manca il la.\nbandistaTc f| Ah, ma allora non siamo noi!` : `bandistaTc n| La banda siamo io, un tamburo e una speranza. Se vi avanza uno strumento, mirate alla piazza.`,
  isaura1: () => `nillaTc n| Signora. L'ufficiale ha detto «contessa» con una faccia strana.
    isauraTc n| È fatta così. Avrà una faccia sola.
    nillaTc n| Lei *è* la contessa?
    isauraTc n| Io sono quella che sa dove va messo ogni piatto di quella casa. Se c'è un titolo più alto, me lo dica.`,
  zanobi1: () => `zanobiTc n| Mi ha rubato la sciarpa.\nnillaTc n| Chi?\nzanobiTc n| *Lui.* Il Generale. Ci si è fatto il nido. Se depone un uovo nella mia sciarpa, mi dimetto.\nnillaTc n| Si chiama Generale. È un maschio.\nzanobiTc n| Con i generali non si sa mai.`,
  novizio: () => `novizioTc n| ...\nnillaTc n| Scusi, dove si trova l'erba da pallone?\nnovizioTc n| ...\n| Il novizio indica la bocca. Poi il cielo. Poi fa segno di no. Poi, siccome ha sedici anni, scoppia.\nnovizioTc f| *Nell'orto dietro il pozzo!* Oh, che bello! Sono undici mesi! Come state? Che tempo fa? Di che colore è la vostra oca?`,
  priore: () => `| Il priore alza una lavagnetta. C'è scritto: «Pace». La gira. Dietro: «Chi ripara il tetto?»${caduto(1).length ? `\nnillaTc t| Ci dispiace moltissimo.\n| Il priore cancella, e scrive: «${{ piano: 'I cavoli ringraziano', nonno: 'Gran conversatore', armadio: 'Finalmente', cassaforte: '102 gradini', vasca: 'Giovedì', divano: 'Comodo', pendola: 'Fate smettere la pendola', lampadario: 'Ci vediamo', ritratto: 'Santa subito', servizio: 'Siete in 37 anche voi?' }[caduto(1)[0]]}».` : ''}`,
  isaura2: () => `isauraTc n| La signora voleva venirci, in un posto così. Io le dicevo: signora, lei non sta zitta un minuto.\nnillaTc n| E lei?\nisauraTc f| Mi rispondeva: appunto. Vediamo chi vince.`,
};
export const guarda = k => async C => { await D(C, `| ${COSE[k].giu[via()[k]]}`); if (!F('dono_' + k)) { set('dono_' + k); const g = DONI[via()[k]]?.[k]; if (g) { await D(C, g[0]); C.give(g[1], g[2]); } } };
const DONI = [
  { piano: [`bandistaTc f| Offre la banda! Cioè: offre lei, ma con la nostra gratitudine.`, 'tisana', 2], cassaforte: [`mugnaiaTc f| È l'acqua più buona della valle. Ne prenda. Sa un po' di ferro, e di segreto.`, 'tisana', 2], servizio: [`| Un piatto è rimasto intero. Nilla lo mette da parte. Non si sa mai.`, 'pozione', 2], vasca: [`| Un bambino le consegna un premio. È una mela. È il secondo premio: il primo l'ha vinto la vasca.`, 'pozione', 2] },
  { armadio: [`| Dalla serratura del confessionale esce una mano, con dentro dei biscotti.\nisauraTc t| ...Così. Facevamo proprio così.`, 'pozione', 3], divano: [`| Fra i cuscini, dove finisce sempre tutto, ci sono tre monete e una boccetta.`, 'tisana', 2], servizio: [`| Uno dei trentasette pellegrini era un erborista. Ha lasciato la mancia.`, 'pozione2', 1] },
  {},
];

export async function nuboli(C) {
  await C.fade(1, 600); await palco(C, 'nuboli'); await C.fade(0, 700); await D(C, `| In cima al mulino ci sono tre nuvole grandi come vitelli. Sono sedute sulle pale, e ridono. Quando ridono, piove.
    zanobiTc n| Buongiorno. Sareste cortesemente...
    | Uno dei Nuboli gli starnutisce in faccia. È uno starnuto da mezzo secchio.
    zanobiTc a| *È personale.*`); await C.battle('nuboliTc'); set('nuboliTc');
  await D(C, `| Le pale si rimettono a girare. Un Nubolo, piccolo, resta indietro, e segue il pallone con l'aria di chi non ha niente da fare.
    nillaTc f| Olio, grazie, si riparte.
    @> emote isauraTc !
    isauraTc n| Ragazza. Laggiù, sulla strada. Quella è una carrozza con un timbro sopra.
    zanobiTc s| *Vola*. Quella carrozza sta *volando*. Hanno comprato un pallone!
    nillaTc a| Con i soldi *nostri!* È il nostro pallone di riserva! Quello del *secondo* fallimento!`);
  set('notteTc'); await C.fade(1, 900); C.obj(BRUCIA);
}

// ---------------------------------------------------------------- 2. La tempesta e Monte Zitto
export async function tempesta(C) {
  S.flags.capTc = 2; await C.fade(1, 700); await palco(C, 'tempesta'); C.music('varco'); await C.fade(0, 900);
  await D(C, `| A duemila metri il cielo cambia idea.
    zanobiTc a| Entra acqua nel bruciatore! Ci tira giù!
    ${aBordo('lampadario') ? `| Un fulmine sceglie il lampadario. Ottanta gocce si accendono tutte insieme, e l'oca fa una cosa che non aveva mai fatto: sta zitta.
    zanobiTc s| Il lampadario fa da parafulmine! *Chi* ha detto che era roba inutile?
    nillaTc n| Tu. Tre volte.` : `| Un fulmine cerca qualcosa di metallico a cui affezionarsi. Trova Zanobi, che ha le chiavi inglesi in tasca. Gli rizza i baffi. Non aveva i baffi così lunghi, prima.`}
    isauraTc n| Buttate. Sotto c'è Monte Zitto. I monaci non si lamentano.
    nillaTc n| Perché sono buoni?
    isauraTc n| Perché hanno fatto voto.`); await getto(C, 1);
  await C.fade(1, 700); await C.card('Seconda fermata: Monte Zitto', 'Si prega di sussurrare', 2800); await palco(C, 'monte'); C.music('memoria'); await C.fade(0, 1000); const [k] = caduto(1);
  await D(C, `| Il monastero di Monte Zitto ha undici monaci, un voto di silenzio e, da qualche minuto, un buco nel tetto.
    | ${COSE[k].giu[1]}
    zanobiTc n| (Sottovoce.) Ci serve la toppa per il pallone. E l'erba da pallone.
    nillaTc s| (Sottovoce.) Che cos'è l'erba da pallone?
    zanobiTc n| (Sottovoce.) Quella che si mette sulla toppa. Tu fai i traslochi, io faccio il resto.
    | L'oca, che non ha fatto nessun voto, dice la sua. Undici cappucci si girano.`);
  C.obj('Trova l\'erba da pallone nell\'orto di Monte Zitto');
}
export async function erba(C) {
  await C.fade(1, 600); await palco(C, 'erba'); await C.fade(0, 700);
  await D(C, `| Fra i cavoli ci sono già dei clienti. Hanno il becco, e hanno trovato l'erba per primi.
    zanobiTc a| (Sottovoce.) Corvi. *Tre.* A sinistra!
    nillaTc n| (Sottovoce.) Sono a destra.
    zanobiTc n| (Sottovoce.) Dalla *loro* parte, è sinistra.`); await C.battle('corviTc');
  await D(C, `| È stato lo scontro più silenzioso della storia della ditta. Undici monaci applaudono, senza far toccare le mani.
    | L'erba da pallone cresce lì sotto. È blu, ed è leggera: se non la si tiene, se ne va.
    nillaTc n| Signora Isaura. Adesso siamo in un posto dove nessuno può ripetere niente. *Lei chi è?*
    @wait 500
    isauraTc n| La governante.
    nillaTc n| ...
    isauraTc n| Sessant'anni. Sono entrata che ne avevo ventuno. La signora ne aveva ventuno anche lei. Mi ha detto: tu sai fare i letti? Ho detto no. Ha detto: bene, neanch'io.
    zanobiTc t| E la contessa?
    isauraTc t| A marzo. Nel sonno. Io ero lì. Avevo in mano la tazza del tè, e gliel'ho lasciata raffreddare fino a sera, perché mi sembrava maleducato portarla via.
    @wait 700
    isauraTc n| Queste non sono le cose di valore. Quelle le ho lasciate a Lamberto: i quadri buoni, l'argento. Queste sono le dieci cose che lei toccava tutti i giorni.
    nillaTc t| E la casetta?
    isauraTc t| L'abbiamo comprata in due, trent'anni fa. Con i miei risparmi e i suoi orecchini. Dovevamo andarci *poi*.
    | Il priore è dietro di loro. Ha sentito tutto. Cancella la lavagna. Ci pensa molto. Scrive una parola sola: «Andate».
    @sfx knock ; shake .4
    bolliTc a| (Gridando.) *TROVATI!*
    | Undici monaci si voltano. Il novizio si porta un dito alle labbra, scandalizzato.
    bolliTc n| (Sottovoce.) Trovati.`);
  await C.fade(1, 700); await abbordaggio(C);
}

// ---------------------------------------------------------------- 3. L'abbordaggio
async function abbordaggio(C) {
  S.flags.capTc = 3; await palco(C, 'abbordaggio'); C.music('malanotte'); await C.fade(0, 900);
  await D(C, `| Due palloni, uno accanto all'altro, sopra le nuvole. Su uno c'è scritto «Consegniamo tutto». Anche sull'altro.
    bolliTc d| Signora Isaura Tondi! Lei è accusata di sottrazione di pianoforte, occupazione abusiva di titolo nobiliare e *rapimento di oca!*
    nillaTc s| Di *oca?*
    isauraTc n| Glielo volevo dire.
    bolliTc n| Ho qui il testamento. «Lascio la villa, il parco, i mulini e tutto quanto a chi mi ha fatto compagnia a tavola ogni sera, e non mi ha mai interrotta.» Firmato e timbrato.
    zanobiTc s| La governante!
    bolliTc a| *«Cioè al Generale.»*
    @wait 900
    | Tutti guardano l'oca. L'oca guarda un punto lontano, con l'aria di chi queste cose le delega.
    lambertoTc f| È un animale, capite? Non può ereditare. Se però *sparisse*, l'erede successivo sarei io. Non dico niente. Dico solo: è un'oca, siamo in alto, e fra poco è festa.
    zanobiTc a| ...
    nillaTc s| Zanobi?
    zanobiTc a| Quella bestia mi ha rubato la sciarpa, il posto e la merenda. *È la MIA oca!* Chi la tocca, vola!`);
  if (aBordo('nonno')) await D(C, `| Nilla molla la corda della statua. Il nonno del conte scivola lungo il ponte, col dito in avanti, e porta con sé due praticanti fino alla rete.\nnillaTc f| Grazie, nonno!`);
  if (aBordo('vasca')) await D(C, `| Isaura si siede nella vasca da bagno, e si tira sopra il coperchio dei panni.\nisauraTc n| Fate pure. Io qui ho già resistito a due guerre.`);
  await C.battle(aBordo('nonno') ? 'bolliDueTc' : 'bolliTc'); await palco(C, 'dopoAbbordaggio'); await C.fade(0, 700); await D(C, `bolliTc t| Ho finito l'inchiostro. Non mi era mai successo.
    nillaTc n| Ufficiale. Lei vuole l'oca, o vuole la Legge?
    bolliTc s| ...Nessuno me l'aveva mai chiesto separato.
    lambertoTc a| Che cosa state *facendo?* Timbratela!
    bolliTc n| Il signore è pregato di non toccare il mio timbro.
    @sfx crollo ; shake .5
    zanobiTc a| Il passo! *Il passo è troppo alto!* Non ci passiamo!`);
  await getto(C, 2); await D(C, `| Il pallone gratta la neve della cima, perde un po' di vernice, e passa. Sul fianco adesso c'è scritto solo: «Consegniamo».`);
  await C.fade(1, 1000); await prato(C);
}

// ---------------------------------------------------------------- 4. Il Prato
async function prato(C) {
  S.flags.capTc = 4; await C.card('Ultima fermata: il Prato', 'Una casetta con una porta sola', 3000); await palco(C, 'prato'); C.music('speranza'); await C.fade(0, 1300); const L = K.filter(aBordo), n = L.length;
  await D(C, `| La casetta è lì. Ha una porta, una finestra, e un camino con un nido dentro. A occhio, ci stanno un letto, un tavolo e due persone che si vogliono bene.
    nillaTc n| Signora Isaura. Il pallone è a terra. A bordo ci sono ancora ${['zero', 'una cosa', 'due cose', 'tre cose', 'quattro cose', 'cinque cose', 'sei cose', 'sette cose'][n]}. Lì dentro ce ne sta una. *Una.* Forse.
    isauraTc t| Lo so. Andiamo a bussare.
    zanobiTc n| Ma è casa *sua*.
    isauraTc n| Si bussa lo stesso.`); C.obj('Bussa alla porta della casetta');
}
export async function bussa(C) {
  await C.fade(1, 500); await palco(C, 'porta'); C.music('memoria'); await C.fade(0, 700);
  await D(C, `| Isaura bussa. Aspetta il tempo giusto. Non risponde nessuno, e lei annuisce, come se fosse la risposta.
    zanobiTc n| Che ci stava una cosa sola, l'ha sempre saputo?
    isauraTc t| Trent'anni fa, quando l'abbiamo comprata, lei disse: Isaura, qui il piano non ci entra. E io: allora compriamone una più grande. Poi, signora. Con calma.
    @wait 700
    isauraTc c| Non era il piano, che non ci entrava. Ero io che avevo paura che fosse troppo bello.
    @sfx crollo ; shake .7
    | Il cielo si oscura. È una cosa grande, piena di ingranaggi e di cassetti, che scende dal passo stampando ricevute.
    lambertoTc a| *La Catastatrice!* L'ho affittata! Misura, timbra e confisca! Un'oca non può ereditare se il terreno risulta *PARCHEGGIO!*
    bolliTc a| Signor Lamberto! Quella macchina non è omologata!
    lambertoTc a| Allora *omologhi questa!*`);
  if (aBordo('pendola')) await D(C, `| A bordo la pendola batte tredici colpi. La Catastatrice si ferma a cercare la tredicesima ora sul modulo. Non c'è.`);
  if (aBordo('cassaforte')) await D(C, `| Zanobi molla la cassaforte sul piede sinistro della macchina. La macchina non sapeva di avere un piede sinistro.\nzanobiTc f| Adesso lo sa.`);
  if (aBordo('divano')) await D(C, `isauraTc d| Un minuto. Prima ci si siede.\n| Si siedono tutti e tre sul divano, davanti a una macchina alta come un campanile. Un minuto. Poi si alzano, riposati.`);
  await C.battle('catastoTc'); await finali(C);
}
export async function finali(C) {
  const L = K.filter(aBordo); await palco(C, 'casetta'); C.music('memoria'); await C.fade(0, 1000);
  await D(C, `| Della Catastatrice resta un cassetto. Dentro c'è un modulo, già compilato, in cui Lamberto rinuncia a tutto. L'ha stampato da sola, cadendo.
    bolliTc n| È valido. Purtroppo.
    lambertoTc t| E io adesso che cosa faccio?
    isauraTc n| Sai fare i letti?
    lambertoTc t| ...No.
    isauraTc f| Bene. Neanche lei sapeva.
    @wait 500
    bolliTc n| Resta da mettere a verbale chi si prende la roba. Signora Isaura: dica lei, e io scrivo.`);
  const r = await C.choose('Che cosa consiglia Nilla a Isaura?', ['Torni alla villa. È grande, e adesso c\'è posto per tutti', 'Resti qui, con una cosa sola', 'Non resti da nessuna parte. A bordo c\'è una sedia libera']);
  S.flags.fineTc = r; if (r === 1) S.flags.sceltaTc = L[await C.choose('Una cosa sola. Quale?', L.map(k => COSE[k].n))]; await [villa, casetta, cielo][r](C); await chiude(C, r);
}
async function villa(C) {
  await D(C, `isauraTc n| Centodue stanze.\nnillaTc n| E un'oca che ne è proprietaria. Qualcuno dovrà pur dirle dove va messo ogni piatto.`); await C.fade(1, 1200); await palco(C, 'finVilla'); C.music('festa'); await C.fade(0, 1400);
  await D(C, `| La villa del Generale è aperta tutti i giorni, tranne il mercoledì, per rispetto verso Zanobi.
    | Ci dorme chi passa. Si paga quello che si può, e si mangia nei piatti buoni. ${aBordo('servizio') ? 'I piatti sono quarantotto. Certe sere non bastano.' : 'I piatti buoni sono andati persi in volo. Si mangia in quelli brutti, e sono diventati buoni.'}
    lambertoTc d| Camera sette, pronta! Ho fatto *gli angoli!*
    isauraTc n| Fammi vedere.
    @wait 500
    isauraTc f| Uno è venuto.
    bolliTc n| Io sono qui solo per un'ispezione.
    zanobiTc n| È la quarta volta, questa settimana.
    bolliTc n| È una villa *molto* irregolare.
    | Tutte le sere, a capotavola, qualcuno ascolta senza interrompere. Ha una sciarpa al collo. Zanobi dice che gliel'ha prestata.
    | Isaura, la prima sera, ha guardato a lungo il divano del salone. Poi, davanti a tutti, ci si è seduta.${aBordo('divano') ? '' : ' Era un divano nuovo. Il vecchio, ha detto, stava benissimo dov\'era caduto.'}`);
}
const UNA = {
  piano: 'Il pianoforte occupa tutta la casa. Per andare a letto ci si passa sotto. Isaura ha rimesso il la al suo posto. La domenica suona, malissimo, e lascia la porta aperta.', nonno: 'Il nonno è rimasto fuori, davanti alla porta. Indica l\'orizzonte. Isaura gli ha appeso al dito un cestino per le uova.', armadio: 'L\'armadio è più grande della stanza, così hanno tolto il fondo e l\'hanno messo sull\'ingresso. Adesso in casa di Isaura si entra dall\'armadio. Lei dice che i parenti non la trovano.', cassaforte: 'La cassaforte fa da comodino. Isaura ha indovinato la combinazione al primo colpo: era il giorno in cui è entrata in servizio. Dentro c\'era il timballo, e sotto un biglietto: «Te l\'avevo detto che era importante».',
  vasca: 'La vasca sta sotto la finestra. Il Generale ci abita da maggio a ottobre. Isaura si lava in cucina, e dice che è una tradizione di famiglia.', divano: 'C\'è solo un divano, girato verso la finestra. Isaura ci si siede tutte le sere, dalla sua parte. L\'altra metà la tiene spolverata.', pendola: 'La pendola batte tredici colpi. A mezzanotte e un colpo, Isaura fa una cosa che non ha mai fatto. Ieri ha imparato a fischiare. Domani, forse, la capriola.', lampadario: 'Il lampadario è più alto della casetta, quindi hanno alzato il tetto. Il primo del mese Isaura lava ottanta gocce. Ne lava settantanove, in realtà. L\'ultima la lascia a chi viene a trovarla.',
  ritratto: 'Il ritratto è di fronte al tavolo. Isaura gli ha ridisegnato il naso, grande com\'era. Poi ha cancellato la scritta sul retro, e ne ha fatta un\'altra: «Adesso sì».', servizio: 'Quarantotto piatti, una donna sola. Li usa a turno. Al ventiquattresimo giorno, però, viene sempre qualcuno ad aiutarla a lavare, e così i conti non tornano più.',
};
async function casetta(C) {
  const k = S.flags.sceltaTc; await D(C, `isauraTc t| Una.\n| Ci gira intorno. Le tocca tutte, una alla volta, come si toccano i cavalli prima di venderli. Poi torna indietro.\nisauraTc d| Questa.\nnillaTc f| La consegno io. È il mio lavoro. *Tutto.*\nzanobiTc n| Quasi.`);
  await C.fade(1, 1200); await palco(C, 'finCasetta'); C.music('ninna'); await C.fade(0, 1500); await D(C, `| ${UNA[k]}
    | Il resto è sparso fra tre valli. Isaura dice che non l'ha perso: l'ha arredato.
    | Ogni tanto un pallone storto si ferma sul Prato. Scende un uomo che non sopporta le oche, con una torta per un'oca.
    zanobiTc n| È solo di passaggio.
    isauraTc n| Certo.
    nillaTc n| Siamo venuti apposta. Tre ore controvento.
    @wait 500
    isauraTc f| Il tè è pronto. No, anzi. *È già pronto.* Non lo lascio raffreddare più, a nessuno.`);
}
async function cielo(C) {
  await D(C, `isauraTc s| A bordo? Io ho ottantun anni!\nnillaTc n| E io una ditta fallita due volte. Mi serve qualcuno che sappia dove va messa la roba.\nzanobiTc n| E chi sappia *trattare con lui*.\n| L'oca è già salita. Ha lasciato libero il posto di Zanobi. È la prima volta.`);
  await C.fade(1, 1200); await palco(C, 'finCielo'); C.music('festa'); await C.fade(0, 1400);
  await D(C, `| La casetta è rimasta al Prato, con la porta aperta. Chi passa ci trova un letto rifatto e un biglietto: «Fermatevi. Non dite *poi*».
    | La ditta ha cambiato motto. Sul fianco del pallone, adesso, c'è scritto: «Traslochi Celesti. Consegniamo tutto. Il resto lo buttiamo bene».
    nillaTc n| Prossima cliente. Una soprano. Vuole traslocare un'eco.
    isauraTc n| Quanto pesa?
    nillaTc n| Non lo so. Quando gliel'ho chiesto, mi ha risposto «quanto pesa».
    zanobiTc a| È mercoledì! Io di mercoledì non parto!
    isauraTc f| Zanobi. La pendola di casa batteva tredici colpi. Sa che ora è, quella?
    zanobiTc n| No.
    isauraTc d| È adesso. *Molli la corda.*
    @wait 700
    | Molto più in basso, un Nubolo piccolo alza la testa, starnutisce, e gli corre dietro.`);
}
async function chiude(C, r) { await C.fade(1, 2000); await C.card('Traslochi celesti', storia('trasloco').fini[r], 4600); chiudi('trasloco', r); set('finita'); S.obj = ''; C.save(); C.theEnd(); }

// ---------------------------------------------------------------- A riposo
CHATS.push(
  { id: 'tcMotto', storia: 'trasloco', t: 'Il secondo fallimento', who: ['nillaTc', 'zanobiTc'], bond: 'cordaTc', if: () => true, txt: `zanobiTc n| Il primo fallimento è stato il vento.
nillaTc n| Il primo è stato il maiale.
zanobiTc n| Il maiale è *caduto* per il vento.
nillaTc n| E il secondo?
zanobiTc c| Il secondo sono stato io. Ho visto un corvo a sinistra, e ho spento il bruciatore.
nillaTc n| Lo sapevo.
zanobiTc s| Lo sapevi? E mi hai tenuto?
nillaTc f| Sul motto c'è scritto «quasi». L'ho aggiunto quel giorno. Era per te.` },
  { id: 'tcSciarpa', storia: 'trasloco', t: 'Trattative con il Generale', who: ['zanobiTc', 'isauraTc'], bond: 'ocaTc', if: () => tappa() >= 2, txt: `zanobiTc n| Gli ho offerto un biscotto in cambio della sciarpa.
isauraTc n| E lui?
zanobiTc a| Si è tenuto la sciarpa, e *anche* il biscotto.
isauraTc f| È cresciuto a corte.
zanobiTc n| Però stanotte faceva freddo, e a un certo punto mi sono svegliato con qualcosa sui piedi. Era la sciarpa. Con sopra lui.
@wait 400
zanobiTc n| Non lo dica a Nilla.` },
  { id: 'tcPoi', storia: 'trasloco', t: 'La parola «poi»', who: ['nillaTc', 'isauraTc'], bond: 'piattoTc', if: () => tappa() >= 2 && F('nuboliTc'), txt: `isauraTc n| Lei ha una casa, ragazza?
nillaTc n| Ho un pallone. Poi, quando la ditta va bene, prendo una stanza. Con una finestra.
isauraTc n| Poi.
nillaTc n| Sì, poi. Quando si sistemano le cose.
| Isaura prende un piatto, lo guarda contro il cielo, e ci alita sopra.
isauraTc t| Guardi che le cose sono sistemate da un pezzo. Siamo noi che continuiamo a spolverarle.` });
