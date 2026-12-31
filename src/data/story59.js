// Le seconde scelte: dialoghi, cose da guardare, scelte e finali. ATTENZIONE: contiene tutta la trama di questa storia.
// Una città assediata, quattro eroi spariti nella notte, e quattro persone a cui i loro costumi vanno a pennello. Gli eroi sono sempre stati sostituti: quelli veri sono morti sessant'anni prima.
// A che punto si è in S.flags.attoSz (0-4), cose viste in visSz, fama fra uno scontro e l'altro in famaSz, il discorso dal balcone in balcSz (0-2).
// Le tre scelte: vaSz (1: il trombettiere se ne va, e la tunica viola la rimette il siniscalco), veroSz (1: la città sa), fusoSz (1: le armature diventano la catena del portone).
import { S, healAll } from '../state.js';
import { D } from './story.js';
import { chiudi, storia } from './storie.js';
import { discorso } from '../discorso.js';
import { ui } from '../ui.js';

export const PALCHI59 = {};
const palco = async (C, id, ms = 500) => { await PALCHI59[id](C); await C.fade(0, ms); };
const gioca = f => { ui.endSay(); return f; };
export const NOMI59 = { argiaSz: 'Argia', gaudenzioSz: 'Gaudenzio', tolomeoSz: 'Tolomeo', settimioSz: 'Settimio', eustachioSz: 'Eustachio', corvaraSz: 'La Marescialla', brugoSz: 'Mastro Brugo', cesarinaSz: 'Cesarina', menicoSz: 'Menico', sabinaSz: 'Sabina', fanteSz: 'Soldato', balestraSz: 'Balestriera' };
export const attoSz = () => S.flags?.attoSz || 0, vistoSz = k => !!S.flags?.visSz?.[k];
export const versoSz = () => !S.flags?.veroSz ? 2 : S.flags.fusoSz ? 3 : 1;
export const quartoSz = () => S.flags?.vaSz ? 'eustachioSz' : 'settimioSz';
const va = () => !!S.flags.vaSz;

export const OBIETTIVI59 = ['Guarda il guardaroba, poi esci sul balcone', 'Ascolta la piazza, poi scendi alla gora', 'Guarda il campo, poi vai alla bombarda', 'Guarda la cripta, poi sali in piazza', 'Parla con tutti, poi apri lo sportello'];
export const CHIEDE59 = ['La piazza aspetta. Uscite sul balcone?', 'Dalla gora si esce dalla città. Scendete?', 'La bombarda è laggiù. Andate?', 'Manca poco a mezzogiorno. Salite?', 'La Marescialla è davanti al portone. Le rispondete?'];

// ---------------------------------------------------------------- Il bucato
export async function apertura(C) {
  await palco(C, 'lavatoio', 1200);
  await D(C, `| Montecalvo è assediata da ventisei giorni. La farina basta per dieci. Il sapone, per fortuna, per molti di più.
    | Argia lava la roba della Compagnia dell'Alba da ventitré anni. Quattro eroi, quattro costumi. Sangue, fango, cenere di drago, e una volta una torta intera.
    @walk eustachioSz 13.2 9 70
    eustachioSz n| Argia. Mi serve il bucato della Compagnia.
    argiaSz n| È bagnato.
    eustachioSz n| Fa lo stesso. Una domanda. Tu conosci le misure di tutti, in questa casa.
    argiaSz g| Di tutti. È il lato triste del mestiere.
    eustachioSz n| Chi ha le spalle di Astorre, il Leone d'Oro?
    argiaSz n| Gaudenzio, il cuoco. E anche il resto.
    eustachioSz n| Le gambe di Belforte?
    argiaSz n| Tolomeo, della stalla. Perché?
    eustachioSz n| Le maniche di Zoroastro.
    argiaSz n| Settimio, il trombettiere. Si perde un po' in vita, ma quella tunica è fatta per nascondere.
    @wait 600
    eustachioSz n| E la Dama Bianca?
    argiaSz n| Elettra è difficile. Alta, braccia forti, e la spalla sinistra da allargare di due dita. Una così qui non c'è. Dovrebbe essere una che per vent'anni ha strizzato...
    @wait 900
    | Argia si guarda la spalla sinistra.
    argiaSz s| No.
    eustachioSz n| Stanotte la Compagnia dell'Alba se n'è andata. Fra un'ora la città si raduna in piazza, e vuole vedere quattro persone al balcone.
    eustachioSz c| Le persone cambiano. Le misure, grazie al cielo, no.`);
}

// ---------------------------------------------------------------- Le cose da guardare: nota nel Quaderno e testo
export const COSE59 = [
  { fodera: ['Nella fodera dell\'armatura bianca sono cuciti cinque nomi, ognuno con un punto diverso.', `| L'imbottitura dell'armatura bianca. Argia l'ha rammendata tante volte che la saprebbe disegnare. In fondo, dove non guarda nessuno, ci sono cinque nomi cuciti.
      | *Oriana. Delfina. Bruna. Noemi. Ada.* Ognuno con un punto diverso.
      argiaSz n| Le sarte. Una firma, come sui quadri. Noemi era bravissima: punto croce, e nemmeno un nodo.`],
    ritratti: ['Sul ritratto di Astorre c\'è una data. A conti fatti, il Leone d\'Oro ha ottantasei anni.', `| I quattro ritratti ufficiali. Il Leone d'Oro, il Cavaliere Piumato, la Dama Bianca, il Mago Viola. Sotto c'è una targhetta, e sulla targhetta una data.
      tolomeoSz s| Sessant'anni fa! E Astorre nel quadro ne avrà venticinque.
      gaudenzioSz n| Quindi adesso ne ha ottantacinque.
      argiaSz n| Ottantasei. È di marzo.
      gaudenzioSz g| Li porta da dio.`],
    camino: ['Nel camino c\'è mezza lettera bruciata: qualcuno sa chi sono davvero gli eroi.', `| Nel camino c'è una lettera bruciata a metà. Il sigillo è un corvo: viene dal campo nemico.
      | «...e so anche chi siete *davvero*. Avete tempo fino all'alba. Poi lo dirò a tutta la città.»
      argiaSz n| Chi siete davvero. E chi dovrebbero essere?
      settimioSz t| Io so solo che l'hanno letta, e che un'ora dopo mancavano quattro cavalli.`] },
  { razioni: ['La farina non basta per dieci giorni. Basta per quattro.', `| Il forno. Sulla lavagna c'è scritto «PANE: MEZZA PAGNOTTA A TESTA». Sotto, cancellato male, «una pagnotta». Sotto ancora, «quanto ne volete».
      | Argia guarda i sacchi in fondo. Sa quanto pesa un sacco pieno e come sta in piedi uno riempito di stracci.
      argiaSz n| Dieci giorni, ci hanno detto. Quella è farina per quattro.`],
    statua: ['Ai piedi della statua di Elettra qualcuno lascia sempre un ditale.', `| La statua della Compagnia dell'Alba. Davanti al Leone lasciano monete, davanti al Mago candele, davanti al Cavaliere carote, per via del cavallo.
      | Davanti alla Dama Bianca c'è un ditale. Ce n'è uno nuovo ogni anno, e nessuno ha mai saputo chi lo porti.`],
    mura: ['Dalle mura si vede una bombarda grande come una casa. Arriva domani a mezzogiorno.', `| Dalla feritoia si vede la strada. Venti buoi tirano una cosa lunga e nera, coperta da un telo.
      settimioSz n| L'hanno chiamata «la Buonanotte». Spara una volta sola, perché di solito basta. Sarà a tiro domani a mezzogiorno.
      argiaSz n| E queste mura quanto reggono?
      settimioSz t| Il siniscalco dice che sono molto belle.`] },
  { zuppa: ['Nella pentola dei soldati c\'è acqua con una rapa. Hanno fame anche loro.', `| Una pentola sul fuoco, senza nessuno vicino. Gaudenzio non resiste e assaggia.
      gaudenzioSz s| È acqua. C'è passata vicino una rapa.
      gaudenzioSz a| Ventisei giorni con questa roba. E io che li chiamavo nemici.`],
    paghe: ['I soldati vengono da paesi dove la Compagnia dell\'Alba non è mai arrivata.', `| Il registro delle paghe, aperto su una cassa. Sono due mesi che nessuno firma. Accanto a ogni nome c'è il paese.
      | Fossa Lunga. Ponte Bruciato. Le Case di Sotto. In fondo alla pagina una mano ha scritto: «Tutti posti che hanno chiamato la Compagnia dell'Alba. Tutti posti dove non è venuto nessuno».
      tolomeoSz t| Ma la Compagnia va *sempre*. C'è la canzone.`],
    spallina: ['Nella tenda della Marescialla c\'è una spallina bianca. Dentro, a punto croce, il nome Noemi.', `| La tenda grande. Dentro c'è un lettino, un tavolo e, su un chiodo, una spallina. È bianca, con un'ala di metallo. Argia si tocca la sua.
      | È uguale. È la sinistra. È stata allargata di due dita. Dentro c'è un nome solo, a punto croce, senza nemmeno un nodo.
      argiaSz s| ...Questa non è una sarta.`] },
  { tombe: ['I quattro eroi veri sono morti insieme, sessant\'anni fa, il secondo giorno di guerra.', `| Quattro lapidi semplici, senza statue. Astorre. Belforte. Elettra. Zoroastro. La data è la stessa per tutti e quattro: sessant'anni fa.
      tolomeoSz s| È la battaglia del Guado. Quella che hanno *vinto*.
      eustachioSz n| L'hanno vinta gli altri, il quarto giorno. Loro erano morti il secondo. Ma l'esercito stava scappando, e i costumi erano ancora buoni.`],
    registro: ['Il registro del siniscalco: trentuno nomi, trentuno misure. Tutti sostituti.', `| Un registro lungo e stretto, come quello di un sarto. Trentuno nomi, e accanto a ognuno le misure e una parola sola.
      | «Ritirato.» «Caduta.» «Ritirato.» «Fuggito.» «Caduto.» La calligrafia cambia tre volte: tre siniscalchi. L'ultima è quella di Eustachio.
      | Le prime quattro righe della pagina nuova sono già scritte, a matita. Argia, un metro e settantotto. Alla voce «parola» non c'è ancora niente.`],
    noemi: ['Noemi, quarta Dama Bianca. Accanto al nome c\'è scritto «Caduta». Ma non era vero.', `| «Noemi, sarta. Spalla sinistra: due dita in più. *Caduta*, strada di Fossa Lunga.» Diciannove anni fa.
      | Il giorno dopo c'è già un altro nome: «Ada. Stesse misure».
      argiaSz t| Io c'ero. Ho lavato l'armatura quel giorno. Era tutta fango, a sinistra. Mi hanno detto che Elettra era caduta da cavallo.
      eustachioSz c| Era vero anche quello.`] },
  { catena: ['La catena del portone è consumata: regge un colpo, forse due.', () => S.flags.fusoSz ? `| La catena nuova. Fra gli anelli scuri ce ne sono undici chiari. Uno è bianco, uno d'oro, uno ha ancora un pezzetto di piuma che non è voluto bruciare.
      gaudenzioSz n| Dieci minuti fa ero io, quello lì.` : `| La catena del portone. Ha sessant'anni come tutto il resto, e gli anelli in mezzo sono sottili come un dito.
      gaudenzioSz n| Regge un colpo. Forse due, se chiedono permesso.`],
    ditali: ['I ditali davanti alla statua li porta Sabina. Sua figlia si chiamava Bruna.', () => `| Sul gradino c'è una fila di ditali. Una vecchia li sta lucidando uno per uno con il grembiule.
      sabinaSz n| Quarantadue anni che ne porto uno. Bruna faceva la sarta. Mi dissero che era partita per la capitale.
      sabinaSz t| Una madre le conosce, le spalle di sua figlia. Anche dal balcone. Anche con le ali.
      ${S.flags.veroSz ? 'sabinaSz f| Stamattina l\'hai detto forte, il suo nome. Era un pezzo che non lo sentivo dire da un\'altra.' : 'argiaSz t| ...Perché non l\'ha mai detto a nessuno?\n      sabinaSz n| Perché lei salutava così bene.'}`] },
];

// ---------------------------------------------------------------- Le persone: a la prima volta, b dalla seconda. Una funzione se dipende dalle scelte
export const GENTE59 = [
  { gaudenzioSz: { a: `gaudenzioSz n| Sono il Leone d'Oro. Ho il ruggito, la criniera e un buco sul sedere.
      argiaSz n| È uno sfiato. Astorre sudava.
      gaudenzioSz g| Un eroe con lo sfiato. Mi piace già di più.
      gaudenzioSz n| La spada pesa come un maiale. Quello lo so usare. Il maiale, dico.`, b: `gaudenzioSz n| Se ruggisco mi viene fame. Non so come facesse lui.` },
    tolomeoSz: { a: `tolomeoSz f| ARGIA! SEI TU?
      argiaSz n| Sono qui davanti.
      tolomeoSz n| Con l'elmo si vede solo dritto. E poco. Ma Belforte ha ucciso il drago di Roccabruna così! So tutto di lui. Tutte e quattordici le imprese.
      tolomeoSz t| La numero nove non ha tanto senso, in effetti. Era in due posti lo stesso giorno.`, b: `tolomeoSz n| Se ti saluto e non rispondi, vuol dire che ho salutato un armadio.` },
    settimioSz: { a: `settimioSz t| Io suono la sveglia, il rancio e il silenzio. Non lancio fulmini.
      argiaSz n| Nella manica destra c'è una tasca con la polvere. La butti sul fuoco, e fa viola.
      settimioSz s| E basta?
      argiaSz n| E poi una lavandaia passa due giorni a lavare la manica.
      settimioSz t| Non è paura. È che ho due bambine, e quando ho paura le vedo.`, b: `settimioSz n| Se mi tremano le mani, di' che è magia.` },
    eustachioSz: { a: `eustachioSz n| Non dovete combattere. Dovete farvi vedere. È quasi tutto il lavoro.
      argiaSz n| E l'altro pezzo?
      eustachioSz n| Quando dite una cosa, ditela come se fosse già successa. Se poi succede davvero, la volta dopo vi credono di più. Se non succede, ditene una più grossa.
      argiaSz g| Lei è un siniscalco o un bugiardo?
      eustachioSz n| È la stessa divisa.`, b: `eustachioSz n| Schiena dritta. L'ala destra è più bassa. No, l'altra destra.` } },
  { brando: { a: `| Davanti alla locanda c'è un uomo grosso, con una spada grossa e una ciotola piccola. Guarda Argia, poi l'armatura, poi le mani di Argia.
      brando n| Bella corazza. Le mani sono da bucato.
      @wait 700
      argiaSz d| Sono Elettra, l'Ala Bianca.
      brando g| E io sono di passaggio. Ho fatto la guerra per vent'anni, signora: gente con l'armatura giusta ne ho vista scappare parecchia.
      brando n| Lei è uscita sul balcone. A me basta. Un consiglio gratis: chi minaccia guarda negli occhi. E *mai* due volte la stessa persona.`, b: `brando n| Io non ho visto niente. Ho visto una ciotola vuota, e quella la denuncio volentieri.` },
    menicoSz: { a: `menicoSz s| Sei Elettra! Quella vera!
      @wait 500
      argiaSz n| Sono qui, no?
      menicoSz n| Io ho il mantello, la spada e le ali. Le ali sono di cartone, ma sono il mio punto forte. Se vengono i cattivi dormo vestito.
      argiaSz t| Dormi e basta. A quelli ci penso io.
      | L'ha detto senza pensarci. Adesso, però, l'ha detto.`, b: `menicoSz f| L'ho raccontato a tutti! Hanno detto che hai le mani come la mia mamma.` },
    sabinaSz: { a: `| Una donna molto vecchia, seduta sul bordo della fontana. Guarda Argia arrivare e si alza in piedi di scatto. Poi si risiede, piano.
      sabinaSz t| No. Scusi. Di spalle, per un momento, mi era sembrata un'altra.
      argiaSz n| Chi?
      sabinaSz n| Stringe a sinistra, vero? Stringe sempre, a sinistra.`, b: `sabinaSz n| Vada, vada. Lei ha da salvare la città. Io ho da stare seduta.` },
    settimioSz: { a: `settimioSz t| Una signora mi ha chiesto di far piovere. Le ho detto domani.
      argiaSz n| E se domani non piove?
      settimioSz t| Domani, con quella cosa sulla strada, è l'ultimo dei miei problemi.`, b: `settimioSz n| Un vecchio mi ha baciato la manica. Adesso ha i baffi viola.` } },
  { fanteSz: { a: `| Un soldato giovanissimo, di guardia a un mucchio di pale. Vede un leone d'oro, un cavaliere con le piume e una donna con le ali. Gli cade la lancia.
      fanteSz s| Siete... Siete quelli della canzone.
      gaudenzioSz d| RUGGITO.
      argiaSz n| Il Leone vuole dire: se resti zitto, resti intero.
      fanteSz t| Al mio paese vi abbiamo aspettati undici giorni. Avevamo messo i fiori sul ponte.
      @wait 800
      fanteSz n| ...Non grido. Però ditemi perché.
      | Nessuno dei quattro sa che cosa rispondere. Nella canzone questa strofa non c'è.`, b: `fanteSz t| Io sto di guardia alle pale. Le pale stanno benissimo.` },
    gaudenzioSz: { a: `gaudenzioSz n| Ho un'idea per la bombarda. Quattro chili di pasta di pane, ben lievitata, giù per il focone.
      argiaSz s| Hai portato la *pasta di pane*?
      gaudenzioSz n| Un cuoco non esce mai a mani vuote. Con il caldo cresce, e in un'ora fa un tappo che non lo smuovi nemmeno con i buoi.`, b: `gaudenzioSz n| Lievita. Io la sento.` },
    tolomeoSz: { a: `tolomeoSz n| Argia. L'impresa numero nove. Belforte era a Roccabruna e a Solenza lo stesso giorno.
      argiaSz n| Magari aveva un cavallo veloce.
      tolomeoSz t| Io faccio lo stalliere. Quel cavallo non esiste.`, b: `tolomeoSz n| Ho ammanettato la guardia. No, aspetta. È un palo.` },
    settimioSz: { a: `settimioSz n| Se suono la ritirata del loro esercito, metà campo si sveglia e comincia a fare i bagagli. L'altra metà ci spara.
      argiaSz g| Tienila per dopo.`, b: `settimioSz t| Le vedo. Tutte e due. Con le trecce.` } },
  { gaudenzioSz: { a: `gaudenzioSz n| Trentuno. Un attore, due fornai, un ladro di cavalli. C'era pure un vescovo.
      gaudenzioSz t| Ho cucinato per quattro di loro per sei anni. Il Leone voleva le uova sode, e si scusava sempre per il disturbo. Gli eroi non si scusano. Avrei dovuto capirlo.`, b: `gaudenzioSz n| Si chiamava Piero, il mio Leone. C'è scritto lì. Piero, bottaio.` },
    tolomeoSz: { a: `| Tolomeo è seduto per terra, con l'elmo in grembo. È la prima volta, da ieri, che gli si vede la faccia.
      tolomeoSz t| Quattordici imprese. Le sapevo tutte. Le ha fatte un sacco di gente diversa.
      argiaSz n| Però le hanno fatte.
      @wait 700
      tolomeoSz s| ...Tutte tranne la nove.`, b: `tolomeoSz n| Il mio si chiamava Ercole. Puliva i camini. Il drago l'ha preso *lui*, da dentro.` },
    settimioSz: { a: `| Settimio ha piegato la tunica viola e se la tiene sulle ginocchia. Le maniche sono di nuovo da lavare.
      settimioSz t| C'è la gora. Da lì si esce, l'abbiamo fatto stanotte. Dall'altra parte c'è un paese, e nel paese ci sono le mie bambine.
      settimioSz c| Non ho ancora chiesto niente. Lo sto dicendo piano per vedere che effetto fa.`, b: `settimioSz t| Fa un brutto effetto.` },
    eustachioSz: { a: `argiaSz a| Lei lo sapeva. Le misure, i nomi, le lapidi.
      eustachioSz n| Da trent'anni. Una città che crede di avere quattro eroi dorme la notte. E fuori, chi vuole attaccarla ci pensa due volte. Sa quante guerre non ci sono state?
      argiaSz a| E Noemi?
      @wait 900
      eustachioSz t| Mi dissero che era morta. Avevo una piazza piena e un'armatura vuota. Non sono andato a controllare.
      eustachioSz c| Quello è il mio lavoro. L'altro pezzo.`, b: `eustachioSz n| Prima di fare il siniscalco portavo la tunica viola. Due anni. «Ritirato.» È la riga ventisei.` } },
  { gaudenzioSz: { a: () => S.flags.fusoSz ? `gaudenzioSz n| Grembiule, padella e coltello grande. Finalmente vestito per il mio mestiere.
      gaudenzioSz g| Sai che senza sfiato si combatte benissimo?` : `gaudenzioSz n| Ho dato la colazione alle mura. Mezza pagnotta e un ruggito a testa.
      gaudenzioSz n| ${S.flags.veroSz ? 'Me lo chiedono ancora, il ruggito. Adesso dicono: «Gaudenzio, fai il Leone». È diverso. È meglio.' : 'Un bambino mi ha chiesto se ho paura. Il Leone ha detto di no. Io sono andato un attimo dietro il forno.'}`, b: `gaudenzioSz n| Se finisce bene, stasera si cucina per tutti. Anche per quelli là fuori. Ho visto quella pentola.` },
    tolomeoSz: { a: () => S.flags.veroSz ? `tolomeoSz n| ${S.flags.fusoSz ? 'Senza elmo ci vedo! Argia, ma tu hai gli occhi verdi!' : 'Ho tolto la visiera. Tanto lo sanno. Argia, ma tu hai gli occhi verdi!'}
      argiaSz g| Da quarantaquattro anni.
      tolomeoSz n| Mi hanno chiesto come mi chiamo. Era mezza giornata che nessuno mi chiedeva niente.` : `tolomeoSz n| Ho firmato undici autografi. «Belforte.» Con la B grande.
      tolomeoSz t| All'ultimo stavo per sbagliare e scrivere il mio. Mi è dispiaciuto accorgermene in tempo.`, b: `tolomeoSz d| Quindici. Questa è l'impresa numero quindici.` },
    quarto: { a: () => va() ? `| Eustachio ha la tunica viola addosso. Gli va ancora perfetta. Fa un po' paura.
      eustachioSz n| Polvere nella manica destra. Trent'anni, e la mano se lo ricorda da sola.
      argiaSz n| Lei non deve combattere. Deve farsi vedere.
      eustachioSz g| Chi le ha insegnato a parlare così?` : `| Settimio ha la tromba al collo, sopra ${S.flags.fusoSz ? 'la giacca da trombettiere' : 'la tunica viola'}.
      settimioSz t| Ho scritto alle bambine. Due righe. Non sapevo se firmare papà o Zoroastro.
      settimioSz n| Ho firmato papà.`, b: () => va() ? `eustachioSz n| Settimio a quest'ora è al paese. Ho cancellato «Fuggito». Ho scritto «A casa».` : `settimioSz n| Se mi vedi indietreggiare, non sto scappando. Prendo la rincorsa.` },
    menicoSz: { a: () => S.flags.veroSz ? `menicoSz a| Mi hai detto una bugia.
      argiaSz t| Sì.
      menicoSz n| Hai detto che ai cattivi ci pensavi tu.
      argiaSz n| Quella non era la bugia.
      @wait 700
      | Menico ci pensa. Poi si toglie le ali di cartone e gliele attacca alla schiena con uno spago.
      menicoSz n| Così sei a posto.` : `menicoSz f| Elettra! Quella là fuori dice che non sei tu! Le abbiamo tirato una rapa!
      | Ride. Ridono tutti, lungo le mura.
      argiaSz t| ...Non tirate le rape. Servono.`, b: () => S.flags.veroSz ? `menicoSz n| Quando torni me le ridai.` : `menicoSz n| Fai volare via anche lei, come nella canzone?` } },
];

// ---------------------------------------------------------------- Il balcone
export const VOCI59 = {
  noi: { t: '«Siamo qui.»', v: 2, r: `| Due parole. In piazza qualcuno comincia a piangere, ma di quelli buoni.` },
  mura: { t: '«Queste mura hanno retto a peggio.»', v: 1, r: `| Mezza piazza guarda le mura. L'altra metà guarda gli altri che le guardano. Annuiscono.` },
  vittoria: { t: '«Domani a quest\'ora avremo già vinto.»', v: -1, r: `| Un applauso forte, e corto. Domani è molto vicino.` },
  bucato: { t: '«Ho visto macchie peggiori. Vengono via tutte.»', v: 2, r: `| Silenzio. Poi una risata, in fondo, una di quelle che ne accendono altre. Nessuna Elettra aveva mai parlato di macchie.` },
  drago: { t: '«Ho ucciso draghi più grossi di quell\'esercito.»', v: 0, r: `menicoSz f| QUATTRO! NE HA UCCISI QUATTRO!\n| Un drago solo, dice la canzone. Ma nessuno ha voglia di correggerlo.` },
  casa: { t: '«Tornate a casa, non c\'è niente da vedere.»', v: -2, r: `| In piazza si guardano. Erano venuti apposta.` },
};
const guadagna = n => { S.flags.famaSz = Math.max(20, Math.min(100, (S.flags.famaSz ?? 40) + n)); };
async function balcone(C) {
  await palco(C, 'balcone', 900); C.music('varco');
  await D(C, `| Il balcone. Sotto c'è tutta Montecalvo, con la testa all'insù. Quando escono, nessuno grida. È peggio: smettono di respirare.
    eustachioSz n| Piano, senza muovere le labbra. Tocca a lei. Astorre non parla mai per primo, dice che rovina il ruggito.
    argiaSz s| E che cosa dico?
    eustachioSz n| Tre frasi. Loro ne ricorderanno una.`);
  const L = await gioca(discorso)({ titolo: 'Dal balcone', dice: 'Tre frasi, nell\'ordine in cui le dirai. La città ascolta, e i nemici sotto le mura anche.', max: 3, tasto: 'Parla', voci: VOCI59 });
  for (const k of L) await D(C, `argiaSz d| ${VOCI59[k].t.replace(/[«»]/g, '')}\n${VOCI59[k].r}`);
  const n = L.reduce((a, k) => a + VOCI59[k].v, 0); S.flags.balcSz = n >= 4 ? 2 : n >= 1 ? 1 : 0; guadagna([0, 8, 16][S.flags.balcSz]);
  await D(C, `| ${['L\'applauso arriva, un po\' in ritardo. Basta appena.', 'L\'applauso arriva subito. Regge.', 'L\'applauso fa alzare i piccioni da tutti i tetti di Montecalvo.'][S.flags.balcSz]}
    @sfx quake
    @wait 500
    | Dalla Porta Bassa arriva un colpo. Poi un altro.
    tolomeoSz s| Stanno provando lo sportello!
    eustachioSz t| Vogliono vedere se è vero che siete rimasti.
    argiaSz n| E noi facciamoci vedere. È quasi tutto il lavoro, no?`);
  await palco(C, 'porta1');
  await D(C, `| Dallo sportello rotto sono entrati in quattro. Vedono il Leone, il Cavaliere, il Mago e la Dama Bianca, e si fermano tutti insieme.
    fanteSz s| Ma non erano scappati?
    argiaSz n| Sai che cosa succede a chi entra in casa mia con gli stivali sporchi?
    @wait 700
    | Il soldato si guarda gli stivali.
    settimioSz s| ...Funziona.`);
  C.music('battaglia'); await C.battle('portaSz'); await palco(C, 'porta2', 400);
  await D(C, `gaudenzioSz s| Li abbiamo *vinti*.
    tolomeoSz f| UNO È ANDATO VIA PRIMA CHE LO TOCCASSI!
    | Lungo le mura gridano quattro nomi. Nessuno dei quattro è il loro. Fa un effetto strano, bello e strano, come trovare dei soldi in una tasca da lavare.
    eustachioSz n| Bene. Adesso in piazza. Sorridete, non toccate niente e non mangiate davanti a loro.
    gaudenzioSz a| Non ho mai mangiato un personaggio così antipatico.`);
}

// ---------------------------------------------------------------- La gora
async function gora(C) {
  await palco(C, 'consiglio'); C.music('varco');
  await D(C, `eustachioSz n| Domani a mezzogiorno «la Buonanotte» è a tiro. Alle dodici e un quarto non abbiamo più un portone.
    tolomeoSz d| Allora usciamo e la distruggiamo!
    eustachioSz n| Usciamo da dove? Hanno chiuso tutto.
    argiaSz n| Il lavatoio.
    @wait 500
    argiaSz n| Da ventitré anni butto l'acqua sporca nella gora. Passa sotto le mura ed esce al mulino vecchio. Ci passa una persona. Ci è passato anche un lenzuolo matrimoniale.
    settimioSz t| Al buio, nell'acqua sporca, verso l'esercito nemico.
    argiaSz n| È sapone. Ne uscirai più pulito.
    gaudenzioSz n| Mi serve un momento. Devo prendere una cosa in cucina.`);
  await palco(C, 'mulino', 900);
  await D(C, `| La gora esce in mezzo alle canne. È notte. Un cavaliere, un mago, un leone e una donna con le ali strizzano i mantelli in fila, come panni.
    @sfx passo
    balestraSz a| Chi va là!
    settimioSz s| Ci hanno visti.
    argiaSz d| Meglio. Devono vederci. Se scappano, corrono a raccontarlo.
    | Si rimette l'elmo. Sgocciola ancora.
    argiaSz d| CHI VA LÀ LO CHIEDO IO!`);
  C.music('battaglia'); await C.battle('rondaSz'); await palco(C, 'mulino2', 400);
  await D(C, `| La ronda è finita nelle canne. Dal fondo del campo arriva una voce, poi un'altra: «Li ho visti! Sono in quattro! Il Leone è alto *tre metri*!»
    gaudenzioSz f| Tre metri.
    argiaSz n| Muoviti, prima che ti misurino.`);
}

// ---------------------------------------------------------------- La Buonanotte
async function bombarda(C) {
  await palco(C, 'bomba1'); C.music('varco');
  await D(C, `| «La Buonanotte» è lunga come tre carri. Qualcuno ci ha dipinto sopra un cuscino. Gaudenzio ci sale a cavalcioni e tira fuori dalla corazza un fagotto bianco, tiepido, grande come un neonato.
    gaudenzioSz n| Buona. Così. Giù giù giù.
    @wait 700
    brugoSz a| CHE COSA STATE METTENDO NELLA MIA SIGNORA?
    | Un uomo largo, con le sopracciglia bruciate e una miccia accesa in mano. Intorno c'è erba secca e una quantità preoccupante di polvere da sparo.
    argiaSz n| Sai chi siamo?
    brugoSz n| No. E ci sento poco. Trent'anni di bombarde. Dite pure, tanto vi do ragione.`);
  C.music('boss'); await C.battle('bombardaSz'); await palco(C, 'bomba2', 400);
  await D(C, `@sfx smash
    | Mastro Brugo, per puro orgoglio, dà fuoco alla miccia. «La Buonanotte» fa un colpo di tosse. Poi, dalla bocca, esce lentamente una pagnotta di quattro chili.
    gaudenzioSz c| Cotta fuori e cruda dentro. Me ne vergogno.
    @wait 800
    | Nessuno ride. Intorno a loro si sono accese le torce. Saranno sessanta. E fra le torce cammina una donna in nero, senza spada, senza fretta.`);
  C.music('memoria'); await palco(C, 'corvara', 700);
  await D(C, `corvaraSz n| Fermi. Abbassate le balestre.
    | Le abbassano. Si ferma davanti ad Argia e la guarda come si guarda uno specchio in una casa dove non si abita più.
    corvaraSz n| La spallina sinistra stringe.
    @wait 1100
    argiaSz s| ...Un po'.
    corvaraSz n| A me stringeva di più. L'ho allargata io, di due dita. Punto croce.
    argiaSz s| Senza nemmeno un nodo. *Noemi.*
    @wait 1000
    | Da qualche parte, nel campo, una torcia scoppietta.
    corvaraSz n| Sono diciannove anni che nessuno mi chiama così. Che cosa fai, tu, nella vita?
    argiaSz n| Il bucato.
    corvaraSz g| Certo. Io ero sarta. Ci prendono sempre fra quelli che sanno le misure.
    corvaraSz n| Sono caduta sulla strada di Fossa Lunga, con il cavallo sopra. Ho chiamato fino a sera. Poi sono tornata a piedi. Nove giorni.
    corvaraSz c| Quando sono arrivata alle porte era festa. Sul balcone c'era Elettra, che salutava. Stava bene. Le donava, il bianco.
    @wait 1200
    tolomeoSz t| Non capisco. Chi è Elettra?
    corvaraSz n| Chiedetelo al vostro siniscalco. Fatevi portare in cantina.
    corvaraSz n| Avevo scritto agli altri quattro. Loro sono scappati, voi siete venuti. È già qualcosa. Perciò vi lascio andare, e vi dico che cosa succede.
    corvaraSz d| Domani a mezzogiorno vengo sotto le mura, e racconto a tutti chi siete. Voglio che lo sentano da me. Poi voglio il portone aperto.
    argiaSz n| E se non si apre?
    corvaraSz n| La gente apre, quando scopre che dietro non c'è nessuno.`);
}

// ---------------------------------------------------------------- La cripta, le scelte
async function scelte(C) {
  await palco(C, 'cripta1'); C.music('memoria');
  await D(C, `| Le undici del mattino. In cantina si sente la piazza che si riempie, sopra le teste.
    settimioSz t| Io devo dirlo adesso, o non lo dico più.
    | Appoggia la tunica viola sulla lapide di Zoroastro. La liscia con la mano.
    settimioSz t| Ieri notte sono stato bravo. Me l'avete detto tutti. E per tutto il tempo pensavo: se muoio, alle bambine racconteranno che è morto il Mago Viola. E loro aspetteranno il papà alla finestra, perché il papà suona solo la tromba.
    settimioSz c| La gora è aperta. Ditemi che posso.
    @wait 600
    gaudenzioSz n| In tre siamo pochi.
    tolomeoSz t| In quattro eravamo pochi.
    | Guardano tutti Argia. Non ha mai deciso niente di più grosso di un ammollo.`);
  S.flags.vaSz = await C.choose('Settimio aspetta una risposta', ['«Vai a casa.»', '«Ho bisogno di te qui.»']) === 0 ? 1 : 0;
  await D(C, va() ? `argiaSz n| Vai. La manica destra la lavo io.
    @wait 700
    settimioSz t| E voi?
    argiaSz n| Noi siamo quelli di ieri, meno uno. Lascia la tunica.
    | Settimio lascia la tunica e porta via la tromba. Sulla scala si volta, come per suonare qualcosa. Poi pensa che di sotto dormono in quattro, e non suona.
    @walk settimioSz 19 9.6 60
    @wait 500
    eustachioSz n| La prendo io.
    argiaSz s| Che cosa?
    eustachioSz n| La tunica. Riga ventisei. Dovrebbe andarmi ancora.` : `argiaSz t| No. Non ti dico che puoi. Senza di te non reggiamo, e se non reggiamo quella strada non serve più a nessuno.
    @wait 900
    settimioSz c| ...Va bene.
    argiaSz t| Mi dispiace.
    settimioSz t| Lo so. È quello che mi fa restare. Se non ti dispiaceva, andavo.
    | Si rimette la tunica. Nella fretta la infila al contrario, e nessuno ha il coraggio di dirglielo.`);
  await D(C, `@wait 500
    | Resta l'altra cosa.
    ${va() ? 'gaudenzioSz' : 'settimioSz'} n| Fra un'ora quella lo dice a tutti. Che cosa facciamo?
    eustachioSz n| Si nega. È la parola di una nemica contro sessant'anni di statue. Le rideranno in faccia.
    argiaSz n| E avrà ragione lei.
    eustachioSz n| Sì. Capita.
    tolomeoSz t| Oppure lo diciamo prima noi.
    eustachioSz t| E domani, quando qualcun altro attaccherà, sul balcone non ci sarà nessuno. Pensateci bene. Non si può più cucire, una cosa così.`);
  S.flags.veroSz = await C.choose('Fra un\'ora la Marescialla parlerà alla città', ['Salire in piazza e dirlo per primi', 'Tenere il segreto, come gli altri trentuno']) === 0 ? 1 : 0;
  if (!S.flags.veroSz) { guadagna(20); await D(C, `argiaSz c| Lassù c'è un bambino che dorme vestito. Non glielo dico io, un'ora prima.
    eustachioSz n| ...Capisco.
    argiaSz a| No. Lei è *abituato*. È diverso.
    | Si allaccia la spallina sinistra. Stringe.`); return; }
  await palco(C, 'piazzaV', 900); C.music('triste');
  await D(C, `| Nessuno sale sul balcone. Escono dalla porta di servizio, in mezzo alla gente, e Argia si toglie l'elmo.
    argiaSz n| Mi chiamo Argia. Lavo i panni in fondo a questa strada. Alcuni di voi mi devono dei soldi.
    @wait 900
    | Nessuno ride. Allora racconta tutto. I ritratti, le lapidi, il registro. Legge i trentuno nomi, con il mestiere accanto. Ci mette meno di quanto pensava.
    cesarinaSz s| Piero? Piero il *bottaio*? Era mio zio!
    menicoSz t| Quindi non esiste nessuno?
    argiaSz n| Quattro sono esistiti, tanto tempo fa. Poi sono esistiti tutti gli altri.
    @wait 800
    | Dal fondo qualcuno grida «Imbroglioni!». Qualcuno grida «E adesso?». Per un po' è un brutto rumore.
    sabinaSz n| Oriana, Delfina, *Bruna*.
    | L'ha detto piano, ma è vecchia, e quando parlano i vecchi la gente per abitudine si zittisce.
    sabinaSz t| Mia figlia era la terza. Grazie.
    @wait 1000
    cesarinaSz n| Va bene. Siete una lavandaia, un cuoco e uno stalliere. Ma ieri alla Porta Bassa chi c'era?
    argiaSz n| ...Noi.
    cesarinaSz n| Allora piangiamo dopo. La catena del portone è marcia, e ferro in città non ce n'è più.
    | Lo sguardo della fornaia si ferma sull'armatura. Poi lo sguardo di tutti.`);
  S.flags.fusoSz = await C.choose('Il ferro delle quattro armature basterebbe per la catena', ['Fonderle', 'Tenerle addosso ancora un giorno']) === 0 ? 1 : 0;
  if (S.flags.fusoSz) await D(C, `argiaSz n| Dov'è il forno più caldo?
    cesarinaSz f| Il mio.
    | Il Leone d'Oro fa una fiamma verde. L'elmo di Belforte ci mette tanto, per via delle piume. L'armatura bianca Argia la spoglia da sola, e scuce la fodera prima di buttarla dentro. La fodera se la mette in tasca.
    eustachioSz c| Sessant'anni.
    argiaSz n| Undici anelli. Contiamo quelli.`);
  else { guadagna(8); await D(C, `argiaSz n| Ancora un giorno. Là fuori non sono spaventati da noi: sono spaventati dalle ali. E noi adesso dobbiamo spaventarli parecchio.
    cesarinaSz n| E la catena?
    argiaSz n| Se arrivano alla catena, vuol dire che ho sbagliato tutto il resto.
    | Una ragazza le porge l'elmo. Poi ci ripensa, e prima di darglielo ci sputa sopra e lo lucida con la manica.`); }
}

// ---------------------------------------------------------------- Mezzogiorno
async function mezzogiorno(C) {
  const f = versoSz(), q = quartoSz();
  await palco(C, 'sotto', 900); C.music('varco');
  await D(C, `| Mezzogiorno. La Marescialla è sola davanti al portone, a cavallo. Dietro di lei l'esercito aspetta. Non ha bisogno di gridare: c'è un silenzio che porta la voce.
    corvaraSz d| Montecalvo! I vostri eroi sono morti da sessant'anni. Quelli sul balcone sono maschere. Io lo so, perché una ero io.`);
  await palco(C, 'mura1', 500);
  await D(C, f === 2 ? `| Un momento di vuoto. Poi una risata, sul bastione. Poi due.
    menicoSz f| Bugiarda! Elettra è *qui*!
    | Ride tutta la cinta delle mura. Ridono di gusto, per la prima volta in ventisette giorni. Qualcuno tira una rapa.
    @wait 900
    | Argia è in piedi in mezzo a loro, con le ali. Le basterebbe una parola.
    argiaSz c| ...
    corvaraSz n| Com'è, da lassù?
    | L'ha chiesto a lei. Solo a lei.
    argiaSz d| ...Aprite lo sportello. Scendo io.` : `| Silenzio. Sulle mura c'è tutta la città.
    cesarinaSz n| Lo sappiamo.
    @wait 900
    | La Marescialla tira le redini. È la prima volta che la si vede perdere un tempo.
    corvaraSz s| ...Lo sapete.
    cesarinaSz n| Ce l'hanno detto loro. Stamattina. Con i nomi e i mestieri.
    argiaSz n| C'era anche il tuo. Noemi, sarta. L'abbiamo letto in piazza.
    @wait 1000
    corvaraSz a| Diciannove anni, e lo leggete *stamattina*?
    argiaSz t| Sì. È tardi. Lo so.
    corvaraSz d| Allora aprite.
    argiaSz n| No. Vengo fuori io.`);
  await palco(C, 'fuori1', 500);
  await D(C, `| ${f === 3 ? 'Lo sportello si chiude alle loro spalle, e la catena nuova si tende. Là dentro, adesso, possono anche spingere in cento.' : 'Lo sportello si chiude alle loro spalle. Quella catena, da vicino, fa ancora più impressione.'}
    ${f === 3 ? 'corvaraSz s| Dove sono le armature?\n    gaudenzioSz n| Le hai davanti. Hanno cambiato mestiere.' : f === 2 ? 'corvaraSz n| Potevi dirlo tu. Una parola, e mi credevano.\n    argiaSz t| Lo so.\n    corvaraSz g| Benvenuta nella Compagnia dell\'Alba.' : 'corvaraSz n| Vi hanno perdonati, e siete ancora vestiti così.\n    argiaSz n| I tuoi soldati non lo sanno ancora, quanto sono comode queste ali.'}
    ${va() ? 'corvaraSz n| E tu, vecchio. La tunica viola. Eri tu a scrivere «Caduta».\n    eustachioSz c| Ero io.' : 'settimioSz t| Io suono la carica. È l\'unica che non ho mai provato.'}
    @wait 700
    corvaraSz d| Ho sessanta uomini che vi hanno aspettati per anni su un ponte con i fiori. Fatemi vedere almeno che sapete fare la guerra.`);
  C.music('boss'); await C.battle(f === 3 ? 'finaleFSz' : f === 2 ? 'finaleSSz' : 'finaleNSz'); await palco(C, 'fuori2', 500); C.music('memoria');
  await D(C, `| La Marescialla è in ginocchio nella polvere. La spada è lontana. Dietro, l'esercito non si muove: nessuno ha più voglia di essere il primo.
    ${va() ? '' : `| Settimio si siede per terra. Un dardo gli ha preso la bocca di striscio. Non è grave, per uno qualunque.
    settimioSz t| Il labbro. Con questo non si suona più.
    argiaSz t| Settimio...
    settimioSz n| Alle bambine piaceva di più quando cantavo. Dicevano così. Forse era una bugia gentile.
    @wait 700`}
    gaudenzioSz n| Ehi, voi! Là dietro! Quando avete mangiato l'ultima volta?
    @wait 800
    fanteSz t| ...Mangiato che cosa?
    gaudenzioSz d| Ecco. Io con questa gente ho chiuso. Aprite le cucine.`);
  if (f === 1) await nomi(C); else if (f === 2) await prossimi(C); else await ferro(C);
  healAll(); S.obj = ''; S.flags.finita = 1; chiudi('scelte', f - 1); C.save(); await C.theEnd();
}
const titolo = async (C, f) => { await C.fade(1, 900); S.flags.finSz = 1; C.music('speranza'); await C.card('Le seconde scelte', storia('scelte').fini[f - 1]); };

async function nomi(C) {
  await D(C, `argiaSz n| Quando sei caduta. Tu che cosa hai gridato?
    corvaraSz t| ...Il mio nome. Quello vero. Ho pensato: per l'altro non viene nessuno.
    | Argia tira fuori il registro. Va alla riga di Noemi, bagna la matita con la lingua e cancella «Caduta».
    argiaSz n| Che cosa ci scrivo?
    @wait 1400
    corvaraSz c| «Tornata.»
    | Se ne va a piedi, com'era venuta. Non si volta. Però per un tratto cammina come se la spalla sinistra le stringesse di meno.`);
  await titolo(C, 1); await palco(C, 'fineN', 1100);
  await D(C, `| Un mese dopo. Le armature stanno nella sala del municipio, voltate al contrario. Chi viene a vederle vede la fodera.
    | Trentacinque nomi. Gli ultimi quattro sono cuciti male, perché ognuno ha voluto fare il suo.
    tolomeoSz f| Io ho fatto anche un cavallino.
    argiaSz g| Credevo fosse una macchia.
    | Fuori c'è gente. Vengono da Fossa Lunga, e chiedono aiuto per un ponte. Non chiedono del Leone d'Oro.
    cesarinaSz n| Argia! Ti cercano! Hanno detto proprio «Argia»!
    @wait 800`);
  await palco(C, 'fineN2', 700);
  await D(C, `| Sul balcone è rimasto un filo da stendere. C'è un grembiule, un paio di calzoni da stalla, ${va() ? 'una tunica viola che ormai è uno strofinaccio' : 'una fascia da trombettiere'} e una tovaglia. Vista da sotto, con il sole, sembra una bandiera.
    argiaSz n| Arrivo. Finisco di stendere.`);
}
async function prossimi(C) {
  await D(C, `| Dalle mura gridano un nome. Lo gridano in mille. *Elettra, Elettra.*
    | Lo sentono tutte e due.
    corvaraSz n| Ci si abitua?
    argiaSz t| Non lo so. È il secondo giorno.
    @wait 900
    corvaraSz c| Io al secondo giorno ero felice.
    | Due guardie la portano via. Passando sotto il balcone alza la testa, per un attimo solo, come fa chi ha sentito una canzone che conosceva.`);
  await titolo(C, 2); await palco(C, 'fineS', 1100);
  await D(C, `| Un mese dopo. Guardaroba. L'armatura bianca è sul manichino. Argia ha in mano un ago.
    | Nella fodera c'è un nome nuovo, il sesto. Punto semplice. È quello che tiene di più.
    eustachioSz n| ${va() ? 'Io sono troppo vecchio per la tunica viola. Ho già provato un ragazzo della fureria.' : 'Settimio vuole smettere. Con quel labbro gli trema anche la magia.'} E Gaudenzio ha chiesto se il Leone può avere il lunedì libero.
    argiaSz n| Il Leone lavora il lunedì. Ha sempre lavorato il lunedì.
    @wait 600
    eustachioSz n| E lei? Quanto pensa di restare?
    | Dalla finestra si vede il lavatoio. C'è una ragazza nuova. È alta, ha le braccia forti, e strizza un lenzuolo da sola.
    @wait 1100
    | Argia la guarda un po' troppo a lungo. Poi, senza volerlo, comincia a contare.
    argiaSz c| Un metro e settantasei. Spalla sinistra, due dita.`);
}
async function ferro(C) {
  await D(C, `| La Marescialla si alza e va fino al portone. Attraverso lo sportello si vede la catena. Undici anelli chiari. Uno è bianco.
    | Lo tocca con due dita.
    corvaraSz n| Questa ero io.
    argiaSz n| Anch'io. Per due giorni.
    @wait 1100
    corvaraSz n| È più pesante, così. Meglio.
    | Si slaccia dalla cintura la spallina bianca, l'unica rimasta al mondo. La guarda, e la lascia cadere ai piedi di Argia.
    corvaraSz c| Fateci un chiodo.
    | Poi raccoglie il cavallo, e quelli dei suoi che vogliono andare. Gli altri si sono già messi in fila per la minestra.`);
  await titolo(C, 3); await palco(C, 'fineF', 1100);
  await D(C, `| Un mese dopo. La Compagnia dell'Alba non esiste più. Al posto della statua hanno messo una lavagna, e sulla lavagna ci sono i turni.
    cesarinaSz n| Lunedì: porta, io e il bottaio. Martedì: Tolomeo, le gemelle, il prete.
    tolomeoSz f| Il prete picchia fortissimo.
    menicoSz n| Io quando?
    argiaSz n| Quando arrivi alla catena senza saltare.
    @wait 700
    | Menico salta lo stesso. Gli mancano tre dita. Se le è fatte segnare sul muro.
    | Da Fossa Lunga arriva un messaggio: «C'è bisogno di aiuto. Mandate la Compagnia dell'Alba».
    | Argia prende il gesso e scrive la risposta sotto i turni, perché la leggano tutti.
    argiaSz n| «Non c'è più. Partiamo in undici. Portiamo noi la minestra.»`);
}
export const passi = [balcone, gora, bombarda, scelte, mezzogiorno];
