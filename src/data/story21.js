// Consegnare a mezzanotte: dialoghi, prove e conti. ATTENZIONE: contiene la trama di questa storia, soluzione compresa.
// Un'indagine in una casa chiusa. Chi depone dice quattro frasi: bisogna scegliere quella che non torna E la prova che la smonta.
import { S } from '../state.js';
import { D, F, set } from './story.js';
import { ui } from '../ui.js';
import { chiudi } from './storie.js';

export const PALCHI21 = {};
const palco = (C, id) => PALCHI21[id](C);
export const NOMI21 = { ragazzaX: 'Vinca', cuocoX: 'Samuele', attriceX: 'Leonora', orologiaiaX: 'Zenobia', maestroGi: 'Il Maestro' };

// ================================================================ Le prove
export const PROVE = {
  pacco: ['Un pacchetto non consegnato', 'Piccolo, pesante, chiuso con lo spago. «Per Domani. Consegnare a mezzanotte in punto.» La scrittura, a lume di candela, sembra nera. In tutta la villa non c\'è nessuna Domani.'],
  ricevuta: ['La ricevuta', 'L\'ha firmata il Maestro, sulla porta, con la sua penna. Inchiostro viola. Il timbro dice: ore nove e venticinque.'],
  polso: ['La mano del Maestro', 'Fredda come un cucchiaio. E si era fermato da meno di dieci minuti.'],
  lancette: ['Le lancette della pendola', 'Segnano le nove e dieci. Sulla lancetta grande c\'è un\'impronta, fresca, di olio da orologiaio.'],
  ficus: ['Il ficus della sala', 'Ha le foglie gialle e la terra che sa di zuppa di zucca. Più di una zuppa. Più di un mese.'],
  ciuffo: ['Un ciuffo di pelliccia', 'Color prugna. Era sul tappeto dello studio, sotto la poltrona.'],
  funivia: ['Il quadro della funivia', 'Il fulmine non c\'entra. Qualcuno l\'ha bloccata da qui, con un orologio a tempo, prima di cena. Si sblocca a mezzanotte.'],
  registro: ['Il registro di carica', 'Era dentro la pendola. Una riga ogni sera, alle dieci: «dodici giri». Accanto, sempre le stesse iniziali: Z. P.'],
  pietra: ['La pietra sotto il limone', '«E. Q. Aveva ancora fame.» La data è di un anno fa, d\'inverno.'],
  inchiostro: ['Il calamaio viola', 'Lo fa il Maestro, con le more della serra. Ce n\'è una bottiglia sola al mondo, ed è sulla sua scrivania.'],
};
export const prova = k => !!S.flags.prove?.[k], prove = () => Object.keys(PROVE).filter(prova);
export const trova = k => { if (prova(k)) return; (S.flags.prove ||= {})[k] = 1; ui.toast(`Prova: <b>${PROVE[k][0]}</b>`); };
export const errori = () => S.flags.errori || 0;
const sbaglia = C => { S.flags.errori = errori() + 1; C.sfx('no'); };

// ================================================================ La serata, minuto per minuto (nel Quaderno). [ora, detto, vero, quando si sa la verità]
export const SERATA = [
  ['Prima di cena', 'Un temporale. La funivia va e viene.', 'Qualcuno blocca la funivia, con un orologio a tempo.', 'p:funivia'],
  ['Otto e mezza', 'Cena. Il Maestro prende due piatti di zuppa.', 'Cena. Il Maestro non mangia niente. La zuppa la prende il ficus.', 'samuele'],
  ['Nove e dieci', 'La pendola si ferma, e il Maestro con lei. Erano tutti a tavola.', 'Non succede niente. Le lancette le ha spostate Zenobia, dopo.', 'zenobia'],
  ['Nove e venti', 'Leonora prende aria in terrazza.', 'Leonora è nello studio, e chiede al Maestro di fischiarle una canzone.', 'leonora'],
  ['Nove e venticinque', 'Arriva Vinca. Il Maestro firma la ricevuta.'],
  ['Dieci meno venti', 'Il ticchettio della casa smette. Il Maestro è nella poltrona, fermo.'],
  ['Le dieci', 'Niente.', 'L\'ora in cui, ogni sera, Zenobia lo caricava. Stasera la chiave non c\'era.', 'zenobia2'],
];
export const detto = k => k.startsWith('p:') ? prova(k.slice(2)) : !!S.flags.confessa?.[k];
export const confessati = () => ['samuele', 'leonora', 'zenobia'].filter(detto).length;

// ================================================================ 1. Ore nove e venticinque
export async function inizio(C) {
  await C.card('Consegnare a mezzanotte', 'Villa Quarzi. Ore nove e venticinque', 4200); await palco(C, 'arrivo'); C.music('ninna'); await C.fade(0, 1400);
  await D(C, `| Villa Quarzi sta in cima a uno scoglio, sopra le nuvole. Ci si arriva in funivia, oppure male.
    ragazzaX n| Atterraggio perfetto.
    | Dietro di lei, un'ala si stacca e cade con calma nel vaso delle ortensie.
    ragazzaX n| Quasi perfetto.
    @sfx door
    | La porta si apre prima che lei bussi. Sulla soglia c'è un vecchio signore elegantissimo, con i baffi bianchi e una cravatta viola.
    maestroGi f| Lei è in orario.
    ragazzaX s| Non avevo un orario.
    maestroGi n| Lo so. È questo che la rende così puntuale.
    ragazzaX n| Vinca Lodi, posta aerea. Due consegne per Villa Quarzi. Una lettera per il Maestro Evaristo Quarzi. Firmi qui.
    | Lui tira fuori la sua penna e firma. L'inchiostro è viola. Il timbro della ricevuta scatta: nove e venticinque.
    maestroGi n| E la seconda?
    ragazzaX n| «Per Domani. Consegnare a mezzanotte in punto.» Chi è Domani?
    maestroGi f| Ah. Quella arriva sempre un po' più tardi. Entri, c'è della zuppa.
    ragazzaX n| Grazie, non mi fermo.
    maestroGi n| Mai?
    ragazzaX n| È una regola. Se ti fermi, raffreddi le mani. Con le mani fredde non si vola.
    @wait 500
    maestroGi n| Che peccato. Ne conosco altri tre, con delle regole.
    @sfx quake ; shake .5
    | Un fulmine. La luce della funivia si spegne. In alto, nel buio, il cavo smette di ronzare.
    maestroGi n| Ecco. Adesso siamo in cinque.`);
  C.sfx('door'); await palco(C, 'zuppa'); C.music('memoria'); await C.fade(0, 900);
  await D(C, `| In sala la tavola è apparecchiata per quattro. La cena è finita da poco. Ci sono tre persone, e ognuna guarda una parete diversa.
    cuocoX n| Zuppa.
    ragazzaX n| No, io non...
    | La scodella è già lì. Il cuoco è largo come una credenza e ha le treccine nella barba.
    cuocoX n| Samuele. Di zucca.
    attriceX f| Leonora Falier. Mi avrà vista a teatro. No? Allora mi avrà sentita. Tesoro, lei ha delle foglie nei capelli.
    ragazzaX n| Sono i capelli.
    orologiaiaX n| Zenobia Perno. Orologi. Lei è caduta alle nove e ventitré.
    ragazzaX n| Atterrata.
    orologiaiaX n| Alle nove e ventitré e dieci secondi, allora. Prima era ancora caduta.
    maestroGi f| Vedete? È già una conversazione.
    @wait 500
    | Nessuno risponde. Il Maestro guarda i suoi tre ospiti, uno per uno, come si guarda un orologio che dovrebbe andare e non va.
    maestroGi n| Vado un momento nello studio. Voi, intanto... chiedetevi qualcosa. Una cosa qualsiasi.
    @walk maestroGi 20 7.6 70
    @sparisci maestroGi
    @wait 700
    attriceX n| ...Fresco, stasera.
    orologiaiaX n| Undici gradi.
    cuocoX n| Mh.
    | È tutto quello che si dicono. La villa ticchetta. Tutta: i muri, le scale, il pavimento. Dopo un po' non ci si fa più caso.
    @wait 800
    | E poi smette.`);
  C.music(null); C.sfx('no'); await C.wait(700); await D(C, `@emote orologiaiaX !
    orologiaiaX s| No.
    | È la prima ad alzarsi. Rovescia la sedia, e non la raccoglie.`);
  await palco(C, 'scoperta'); C.music('telaio'); await C.fade(0, 900);
  await D(C, `| Lo studio ha duecento orologi, e sono fermi tutti e duecento. Anche la grande pendola, in fondo.
    | Il Maestro è nella poltrona, davanti alla pendola. Ha gli occhi aperti. Ha una mano sollevata, come chi sta per dire «prego».
    @wait 700
    orologiaiaX t| Si è fermato.
    attriceX t| No. No, no. Evaristo.
    cuocoX t| ...Mh.
    | Vinca gli tocca il polso. Lo lascia subito. È freddo come un cucchiaio.
    ragazzaX t| Mi dispiace. È morto.
    @wait 500
    | Si voltano a guardarla tutti e tre, insieme. C'è qualcosa di strano in quelle tre facce. Non è sorpresa. È che ognuno guarda gli altri due.
    ragazzaX n| ...Che c'è?
    attriceX n| Niente.
    cuocoX n| Niente.
    orologiaiaX n| Niente.`);
  trova('polso'); trova('ricevuta'); trova('pacco');
  await D(C, `@sfx smash ; shake .3
    | Nell'atrio va in frantumi qualcosa. Molte cose. Una dopo l'altra, con regolarità.
    orologiaiaX a| I valletti. Prendono l'ora dalla pendola. Se la pendola è ferma, nessuno gli dice quando smettere.
    ragazzaX n| Smettere di fare che cosa?
    cuocoX a| Di servire.`);
  await palco(C, 'atrio'); C.music('battaglia'); await C.fade(0, 600);
  await D(C, `| Tre valletti d'ottone attraversano l'atrio a passo di marcia. Servono piatti al muro. Quando finiscono i piatti, servono i vasi.
    ragazzaX d| Si possono spegnere?
    orologiaiaX n| Hanno un pulsante. È dietro. Non amano che glielo si tocchi.
    cuocoX n| Io li prendo davanti.
    attriceX g| E io in generale.`);
  await C.battle('vallettiGi'); C.music('memoria'); C.heal();
  await D(C, `| I valletti si siedono in fila contro il muro, con i vassoi sulle ginocchia.
    attriceX n| E adesso si chiama qualcuno.
    orologiaiaX n| Con che cosa? La funivia è ferma. L'aliante ha un'ala nelle ortensie.
    ragazzaX n| Quindi siamo chiusi qui dentro. Noi quattro, e lui.
    @wait 600
    ragazzaX n| Io ho un pacco da consegnare a mezzanotte, e il solo che sapeva a chi è seduto di là e non risponde. Mi servono due cose: un indirizzo, e sapere che cosa è successo.
    attriceX a| E lei chi sarebbe, la polizia?
    ragazzaX d| La posta. È peggio. Noi il destinatario lo troviamo sempre.`);
  set('indagine'); C.obj(meta());
}

// ================================================================ 2. Guardarsi intorno
const vista = (k, t) => async C => { await D(C, prova(k) ? `| ${PROVE[k][1]}` : t); trova(k); };
export const guarda = {
  pendola: C => F('petto') ? vista('registro', `| Dietro il vetro, fra i pesi, c'è un quaderno appeso a un chiodo. È un registro. Una riga per sera, sempre alle dieci. «Dodici giri. Z. P.» «Dodici giri. Z. P.»
      ragazzaX n| Trecentosessantotto sere. Non ne ha saltata nemmeno una.
      | L'ultima riga è di stasera. C'è solo l'ora, scritta in anticipo. Il resto è bianco.`)(C) : vista('lancette', `| La grande pendola è ferma sulle nove e dieci. I pesi sono carichi, il pendolo è dritto. Non si è rotta: si è fermata e basta.
      | Sulla lancetta grande c'è un'impronta di olio. Fresca. È un olio chiaro, sottile, da orologiaio.`)(C),
  scrivania: vista('inchiostro', `| Sulla scrivania c'è un calamaio di vetro. L'inchiostro è viola, e profuma di more. Accanto c'è una bottiglia con l'etichetta: «Mio. More della serra. Unica.»
    | C'è anche un foglio di carta da pacchi, ritagliato con le forbici. E un pezzo di spago.
    ragazzaX n| Carta da pacchi. Ne vedo cento al giorno. Non la noto più.`),
  ciuffo: vista('ciuffo', `| Sul tappeto, sotto la poltrona, c'è un ciuffo di pelliccia color prugna. Vinca lo solleva controluce. Sa di cipria e di un profumo che costa più dell'aliante.`),
  ficus: vista('ficus', `| Un ficus grande, in un vaso azzurro. Le foglie sono gialle. La terra è arancione.
    | Vinca la tocca con un dito. Poi, dopo averci pensato, assaggia il dito.
    ragazzaX s| ...Zucca. E sotto c'è del pesto. E sotto, credo, un risotto.`),
  cabina: vista('funivia', `| La cabina della funivia è ferma alla banchina. Sul fianco c'è un quadro con dentro un orologio piccolo, che cammina benissimo.
    ragazzaX n| Un fulmine brucia. Qui non è bruciato niente.
    | È un orologio a tempo. Qualcuno l'ha girato prima di cena: «chiusa fino a mezzanotte». La manopola si gira solo da questa parte.
    ragazzaX n| Qualcuno, qui, voleva che nessuno se ne andasse.`),
  aliante: C => D(C, `| L'aliante postale. Vinca lo chiama «Quasi». L'ala è ancora nelle ortensie. Ci vuole una notte, e della colla, e qualcuno che tenga ferma l'altra metà.
    ragazzaX n| Di solito faccio da sola. Tengo coi denti.`),
  ritratto: C => D(C, `| Il ritratto del Maestro Evaristo Quarzi, costruttore di cose che si muovono. Sotto, una targa: «Non sopporto le stanze silenziose».
    ${F('petto') ? '| Vinca lo guarda meglio. Nel quadro il Maestro ha una macchia di sugo sul polsino. L\'altro, quello di stasera, era pulitissimo.' : 'ragazzaX n| Somigliante.'}`),
  poltrona: C => D(C, F('petto') ? `| Il Maestro. Il panciotto è chiuso di nuovo: Samuele gli ha riabbottonato tutto, un bottone alla volta. La serratura è lì sotto, e la chiave non c'è.` : `| Il Maestro ha gli occhi aperti e la mano sollevata. Sembra che aspetti una risposta.
    ragazzaX t| Ci sto lavorando.`),
  ricette: C => D(C, `| Il quaderno di Samuele. Ogni sera è segnato il menu, e sotto «Lui:» con un voto. Zuppa, dieci. Arrosto, dieci. Cavolo, dieci.
    ragazzaX n| Dieci anche al cavolo. Ecco una cosa che non torna.`),
  dispensa: C => D(C, `| La dispensa. Farina, sale, olio. È tutto contato per quattro persone, e da un anno la quarta porzione avanza.`),
};

// ================================================================ 3. Le deposizioni: quale frase non torna, e che cosa la smonta
export const DEP = {
  samuele: { chi: 'cuocoX', inizio: `cuocoX n| La serata. Va bene.`, frasi: ['Ho servito la zuppa alle otto e mezza.', 'Il Maestro ne ha presi due piatti. Come sempre.', 'Alle nove ho sparecchiato, e sono andato di là a lavare.', 'Dalla cucina non ho sentito niente.'], falsa: 1, serve: 'ficus',
    altre: [`cuocoX n| Puntuale. Zenobia mi controlla.`, `cuocoX n| Due piatti. Gli piace la zucca.
      | Lo dice al mestolo, non a Vinca.`, `cuocoX n| Quattro piatti fondi. Quattro cucchiai.
      ragazzaX n| Tutti sporchi?
      cuocoX n| ...Quattro piatti.`, `cuocoX n| Quando lavo, canto. Dentro. Non si sente da fuori.`],
    crolla: `ragazzaX n| Due piatti. Gli saranno piaciuti molto.
      cuocoX n| Molto.
      ragazzaX n| Al ficus?
      @wait 800
      | Samuele posa il mestolo. Lo posa piano, con tutte e due le mani, come se dormisse.
      cuocoX t| Da un anno. Tutte le sere. Gli metto il piatto davanti, lui dice «che profumo». Poi mi giro, lui aspetta che mi giri, e il ficus mangia.
      ragazzaX s| E lei non gli ha chiesto niente?
      cuocoX t| Uno che non mangia ha un motivo. Se lo sai già non glielo chiedi, e se non lo sai ti spaventi. Io ho cucinato. È quello che so fare.
      ragazzaX n| Perché non l'ha detto subito?
      cuocoX n| Per le altre due. A Leonora si spezza il cuore. A Zenobia si spezza e non lo dice. Loro non devono saperlo.` },
  leonora: { chi: 'attriceX', inizio: `attriceX f| La mia deposizione! Dove mi metto? Qui? La luce viene da lì.`, frasi: ['Dopo cena sono uscita in terrazza, a prendere aria.', 'Nello studio di Evaristo non metto piede da trent\'anni.', 'Quando la casa ha smesso di ticchettare ero a tavola con voi.', 'Io ed Evaristo eravamo vecchi amici. Niente di più.'], falsa: 1, serve: 'ciuffo', anche: { 0: 'ciuffo' },
    altre: [`attriceX n| Un'aria tremenda. La consiglio a chi vuole invecchiare.
      ragazzaX n| Io sono atterrata in terrazza, alle nove e venticinque. Non c'era nessuno.
      attriceX n| ...Ero di profilo.`, `attriceX a| Trent'anni! Lui là dentro ha gli orologi, e io ho un'età.
      | Si stringe il collo di pelliccia. Da una parte è un po' spelacchiato.`, `attriceX n| Chieda alla signorina dei secondi. Le dirà anche quante volte ho sbattuto le ciglia.`, `attriceX n| ...Va bene, mi chiese di sposarlo. Una volta. Quattro. Ma questo non è un indizio, è una biografia.`],
    crolla: `ragazzaX n| Questo è suo. Era sotto la poltrona del Maestro.
      | Leonora guarda il ciuffo color prugna. Si tocca il collo. Per la prima volta in tutta la sera non cerca la luce.
      attriceX n| Trent'anni e mezz'ora, allora.
      @wait 600
      attriceX t| C'era una canzone. Sciocca. La fischiava stonata, apposta, per farmi arrabbiare. Stasera sono andata a chiedergli di fischiarmela.
      ragazzaX n| E lui?
      attriceX t| L'ha fischiata benissimo.
      @wait 700
      attriceX t| Non era lui, capisce? Io recito da quarant'anni, e un altro attore lo riconosco. Ha la sua voce, i suoi baffi, le sue pause. Ma quell'uomo, chiunque sia, non è Evaristo. Me ne sono accorta mesi fa.
      ragazzaX s| E ha continuato a venire a cena?
      attriceX n| Era così gentile. E gli altri due ci tenevano tanto. Se lo dicevo, calava il sipario. Non lo racconti a loro, la prego. Loro non lo sanno.` },
  zenobia: { chi: 'orologiaiaX', inizio: `orologiaiaX n| Le darò gli orari. Sono la parte affidabile delle persone.`, frasi: ['La pendola si è fermata alle nove e dieci, insieme a lui.', 'Alle nove e dieci eravamo tutti e tre a tavola. Nessuno può essere stato.', 'La funivia si è spenta alle nove e ventisei.', 'Il Maestro era in piedi da stamattina alle sei.'], falsa: 0, serve: 'ricevuta', anche: { 1: 'ricevuta' },
    altre: [`orologiaiaX n| Ha visto anche lei le lancette. Nove e dieci. Le lancette non hanno motivi per mentire.
      | Quando dice «motivi» si pulisce le dita nel gilet. Sono unte di olio.`, `orologiaiaX n| Tutti e tre. Samuele serviva, Leonora raccontava, io contavo.`, `orologiaiaX n| Nove, ventisei, quattro secondi. Il tuono era in ritardo di due.`, `orologiaiaX n| Alle sei in punto. Non sbadiglia mai. ...È molto disciplinato.`],
    crolla: `ragazzaX n| Alle nove e dieci era già fermo.
      orologiaiaX n| Esatto.
      ragazzaX n| E alle nove e venticinque mi ha firmato la ricevuta. Con una bella calligrafia, per uno fermo da un quarto d'ora.
      @wait 800
      | Zenobia guarda il timbro. Si vede che cerca un errore nel timbro. È un buon timbro.
      orologiaiaX t| ...Le ho spostate io. Le lancette. Quando siamo entrati e voi guardavate lui.
      ragazzaX s| Perché?
      orologiaiaX t| Perché alle nove e dieci eravamo tutti insieme. Dopo, no. Leonora è uscita. Samuele era solo, di là. Chiunque fosse arrivato con delle domande, avrebbe cominciato da loro due.
      ragazzaX n| Ha inventato un alibi. Per loro.
      orologiaiaX n| Mezz'ora di alibi. È il primo orario falso della mia vita. Mi ha fatto venire la nausea.` },
  zenobia2: { chi: 'orologiaiaX', inizio: `orologiaiaX t| Che cosa vuole sapere, ancora?`, frasi: ['Che fosse un automa l\'ho scoperto stasera. Come voi.', 'Il Maestro mi ha insegnato il mestiere.', 'Un automa così si carica una volta al giorno.', 'Senza la sua chiave non riparte. E la chiave è sparita.'], falsa: 0, serve: 'registro',
    altre: [`orologiaiaX n| Come voi. Sono sorpresa. Questa è la mia faccia sorpresa.`, `orologiaiaX t| Avevo nove anni. Mi disse: «Un orologio non serve a sapere l'ora. Serve a non essere soli in una stanza».`, `orologiaiaX n| ...Immagino. A occhio. In teoria. Dodici giri.`, `orologiaiaX n| Stava nel cassetto. Alle sei di stasera c'era. Dopo, no.`],
    crolla: `ragazzaX n| Z. P. Dodici giri. Trecentosessantotto volte.
      @wait 900
      | Zenobia si toglie la lente dalla fronte. Senza sembra molto più giovane, e molto più stanca.
      orologiaiaX t| Lo ha costruito il Maestro. Quello vero. Quando ha saputo di essere malato, mi ha chiamata e mi ha detto: «Quei due non ce la faranno. Aiutami a non mancare».
      orologiaiaX t| È morto d'inverno. L'ho sepolto io, sotto il limone, con l'altro che reggeva la lanterna. La sera stessa l'altro si è seduto a tavola. E nessuno si è accorto di niente.
      ragazzaX n| E ogni sera, alle dieci...
      orologiaiaX t| Ogni sera. Un anno e tre giorni. Pensavo: finché lo carico, loro due sono contenti. Non glielo dica. Non sa che cosa vorrebbe dire per loro, saperlo.
      @wait 600
      | È la terza persona, stasera, che le chiede di non dirlo agli altri due.
      ragazzaX n| Chi ha preso la chiave, Zenobia?
      orologiaiaX t| Non lo so. Per questo ho paura. Vuol dire che uno di loro lo sapeva.` },
};
export const deponi = k => async C => {
  const d = DEP[k]; C.scene(); await D(C, d.inizio + '\n' + d.frasi.map(f => `${d.chi} n| ${f}`).join('\n'));
  for (;;) {
    const r = await C.choose('Quale frase non torna?', [...d.frasi, 'Basta così, per ora']); if (r >= d.frasi.length) { await D(C, `ragazzaX n| Per ora basta così.`); return false; }
    await D(C, d.altre[r]); const L = prove(), p = L[await C.choose('Che cosa la smonta?', [...L.map(q => PROVE[q][0]), 'Niente, era solo una domanda'])]; if (!p) continue;
    if (r === d.falsa && p === d.serve || d.anche?.[r] === p) break;
    sbaglia(C); await D(C, r === d.falsa ? [`| Vinca tira fuori la prova. Segue un silenzio educato.\n${d.chi} n| E quindi?\nragazzaX n| ...E quindi ci penso ancora.`, `${d.chi} n| Non vedo che cosa c'entri.\n| Però ha smesso di guardarla negli occhi. La frase, forse, è quella giusta. La prova no.`][errori() % 2] : [`${d.chi} n| Questa è la verità.\n| E lo è. Si sente dal rumore: la verità non fa eco.`, `| La frase regge. Vinca rimette la prova in borsa, con dignità.`][errori() % 2]);
  }
  C.sfx('smash'); C.music('triste'); await D(C, d.crolla); (S.flags.confessa ||= {})[k] = 1; return true;
};
export const dopoDeposto = {
  samuele: `cuocoX n| Ce n'è ancora, di zuppa. Se vuole.\nragazzaX n| Non mi fermo.\ncuocoX n| Lo so. Glielo chiedo lo stesso.`,
  leonora: `attriceX n| Se fischiava stonato, stasera, gli dicevo di sì. Dopo trent'anni. Che tempismo.`,
  zenobia: `orologiaiaX n| Le lancette le rimetterei a posto. Ma non so più qual è il posto.`,
  zenobia2: `orologiaiaX t| Alle dieci ho aperto il cassetto, per abitudine. Era vuoto. Sono rimasta lì con la mano in aria. Come lui.`,
};

// ================================================================ 4. Il panciotto
export async function petto(C) {
  await C.fade(1, 500); await palco(C, 'petto'); C.music('telaio'); await C.fade(0, 800);
  await D(C, `| Dallo studio arriva un rumore di ramazza. Quando entrano, tre spazzini d'ottone sono intorno alla poltrona. Hanno già svuotato il cestino e portato via i vasi rotti. Adesso stanno misurando il Maestro.
    orologiaiaX a| Fermi! No! Cioè, NON fermi! È quello il problema, loro buttano le cose ferme!
    attriceX a| Giù le scope da quell'uomo!
    cuocoX d| Davanti a me. Tutti e tre.`);
  await C.battle('spazziniGi'); C.heal(); for (const i of [0, 1, 2]) C.remove('spazzino' + i); C.music('telaio');
  await D(C, `| L'ultimo spazzino esce dalla porta spazzando l'aria. Nella confusione, al Maestro è saltato un bottone del panciotto.
    @wait 600
    | Vinca si china per rimetterlo a posto. E si ferma.
    ragazzaX s| Signori.
    @wait 900
    | Sotto il panciotto non c'è una camicia. C'è uno sportello d'ottone, con una serratura a forma di stella. Dietro il vetro, centinaia di ruote. Bellissime. Immobili.
    ragazzaX s| Questo... non è mai stato vivo.
    @wait 1000
    | Vinca aspetta le urla. Non arrivano. Samuele guarda il pavimento. Leonora guarda il soffitto. Zenobia guarda gli altri due.
    attriceX s| Oh. Cielo. Un automa. Chi l'avrebbe mai detto.
    cuocoX s| Mh! Un... mh!
    orologiaiaX s| Sono molto sorpresa.
    | È la peggiore recitazione che Vinca abbia mai visto. E una dei tre è una professionista.
    ragazzaX n| Se lui è una macchina, il Maestro Quarzi dov'è?
    @wait 500
    cuocoX t| ...La serra è sempre chiusa. Da un anno. La chiave me l'ha data lui. Ha detto: «Se un giorno serve un limone».
    | Mette la chiave della serra in mano a Vinca. Non chiede perché.`);
  set('petto'); C.obj(meta());
}
export const limone = async C => {
  await D(C, `| La serra è tiepida e in ordine. Qualcuno annaffia. In fondo c'è un limone in un vaso di coccio, carico di frutti che nessuno raccoglie.
    ragazzaX n| Accanto c'è una pietra.
    @sfx smash
    | Dietro il vaso si accende un occhio giallo. Poi altri due.
    ragazzaX a| Ancora voi? Samuele! Zenobia! Leonora!
    attriceX d| Ero già dietro la porta. ...Passavo.`);
  await C.battle('serraGi'); C.heal(); await C.fade(1, 400); await palco(C, 'pietra'); C.music('memoria'); await C.fade(0, 600);
  await D(C, `| I giardinieri si siedono fra i vasi. Leonora si inginocchia davanti alla pietra e la pulisce con la manica di velluto.
    attriceX t| «E. Q. Aveva ancora fame.»
    @wait 800
    cuocoX t| Gennaio. Era gennaio. Mi aveva chiesto le lenticchie. Le ho fatte il giorno dopo, e lui ha detto «che profumo», e io ho pensato: è guarito.
    attriceX t| E invece era il primo giorno dell'altro.
    @wait 600
    | Stanno in piedi, tutti e tre, molto vicini. Nessuno guarda nessuno.
    ragazzaX n| ...Vi lascio un momento.`); trova('pietra'); C.obj(meta());
};
export const pronto = () => detto('zenobia2') && prova('pietra');
export const meta = () => pronto() ? 'Riunisci tutti intorno alla tavola, in sala, e di\' che cosa è successo' : F('petto') ? 'Cerca nella serra, e guarda che cosa c\'è dentro la grande pendola. Poi riparla con Zenobia' : 'Guarda in giro, poi fatti raccontare la serata da Samuele, Leonora e Zenobia';

// ================================================================ 5. Tutti a tavola
const TRE = ['cuocoX', 'attriceX', 'orologiaiaX'];
export async function accusa(C) {
  await C.fade(1, 700); C.heal(); await palco(C, 'tavola'); C.music('consiglio'); await C.fade(0, 900);
  await D(C, `| Mezzanotte meno dieci. Vinca li ha fatti sedere tutti. Per abitudine, Samuele ha apparecchiato per quattro. Il posto del Maestro è vuoto.
    ragazzaX n| Un anno fa Evaristo Quarzi è morto, nel suo letto. Al suo posto si è seduto un automa. Zenobia lo caricava ogni sera.
    | Zenobia chiude gli occhi. Aspetta il rumore di due cuori che si spezzano.
    ragazzaX n| Samuele lo sapeva. Leonora lo sapeva.
    @wait 1000
    orologiaiaX s| ...Che cosa?
    attriceX s| Tu lo sapevi?!
    cuocoX s| Tu lo sapevi?
    orologiaiaX a| Io lo caricavo! Per VOI!
    cuocoX a| Io cucinavo per quattro! Per VOI!
    attriceX a| E io gli ho raccontato la mia vita per un anno, tre volte, sempre uguale! Per voi! Credete che mi diverta, sempre lo stesso finale?!
    @wait 700
    | Si guardano. È la prima volta, stasera. Forse la prima volta quest'anno.
    ragazzaX n| Ne restano due, di domande. Chi ha preso la chiave. E perché proprio stasera.`);
  for (;;) {
    const r = await C.choose('Chi ha fermato il Maestro?', [...TRE.map(k => NOMI21[k]), 'Nessuno dei tre']);
    if (r < 3) {
      const k = TRE[r]; await C.choose(`Che cosa accusa ${NOMI21[k]}?`, prove().map(q => PROVE[q][0]));
      await D(C, { cuocoX: `ragazzaX n| Samuele. Lei era solo in cucina. Era stanco di riempire un piatto che andava al ficus.`, attriceX: `ragazzaX n| Leonora. Lei è stata nello studio alle nove e venti. È l'ultima che gli ha parlato da sola.`, orologiaiaX: `ragazzaX n| Zenobia. Lei sapeva dov'era la chiave. Lei ha spostato le lancette. Un anno e tre giorni sono tanti.` }[k]);
      if (await C.choose('È un\'accusa. Dopo non si torna indietro.', ['Lo confermo', 'No, aspetta'])) { await D(C, `ragazzaX n| ...No. C'è qualcosa che non torna. Ricomincio.`); continue; }
      return falso(C, k);
    }
    await D(C, `ragazzaX n| Nessuno di voi tre.
      orologiaiaX s| La chiave non cammina da sola.`);
    const c = await C.choose('Allora chi l\'ha presa?', ['Qualcuno arrivato da fuori', 'Il temporale', 'Il Maestro stesso']);
    if (c < 2) { sbaglia(C); await D(C, c ? `attriceX n| Il temporale. Che entra, apre il cassetto, e ruba una chiave.\nragazzaX n| ...Detto così.` : `cuocoX n| Da fuori è arrivata solo lei.\n| Tre paia di occhi. Vinca ci ripensa in fretta.`); continue; }
    const p = prove()[await C.choose('Che cosa lo dimostra?', prove().map(q => PROVE[q][0]))];
    if (p !== 'pacco') { sbaglia(C); await D(C, p === 'funivia' || p === 'inchiostro' ? `| Un mormorio. È un pezzo di verità, si sente. Ma non è il pezzo che apre.\norologiaiaX n| Va bene, ha chiuso la funivia, ha scritto qualcosa. Ma la CHIAVE. Dov'è, la chiave?` : `orologiaiaX n| E questo che cosa dimostra?\nragazzaX n| ...Che ho sbagliato tasca.`); continue; }
    return vero(C);
  }
}

// ================================================================ 6a. Il nome sbagliato
async function falso(C, k) {
  C.music('triste'); S.flags.colpevole = k;
  await D(C, `@wait 900
    ${{ cuocoX: `cuocoX n| Sì.
    attriceX s| Samuele!
    cuocoX n| Sono stato io. La chiave l'ho buttata di sotto. Ero stanco.
    | Lo dice guardando Leonora, e poi Zenobia. Molto in fretta. Come chi si mette davanti a qualcuno.`, attriceX: `attriceX n| Sì. Che cosa volete, un'attrice. Volevo l'ultima scena.
    cuocoX s| Leonora...
    attriceX a| Zitto! È il mio monologo. L'ho fermato io, e ho gettato la chiave nelle nuvole.
    | È una bella interpretazione. Alza un po' la voce, come sempre quando mente.`, orologiaiaX: `orologiaiaX n| Sì.
    attriceX s| Tesoro, no.
    orologiaiaX n| Alle nove e quaranta. Ho fermato il meccanismo e distrutto la chiave. È corretto.
    | «Corretto». Non dice «vero». Vinca lo nota, e non sa che cosa farsene.` }[k]}
    @wait 700
    | Gli altri due non protestano. Abbassano la testa. Hanno l'aria di chi pensa: lo ha fatto per proteggere me.`);
  await mezzanotte(C, 0);
  await C.fade(1, 1100); await palco(C, 'partenza'); C.music('ninna'); await C.fade(0, 1300);
  await D(C, `| L'alba. La funivia si è sbloccata da sola, a mezzanotte in punto. Dalla valle sono salite due guardie, con il fiatone e un modulo. Aspettano in cabina.
    ${k} n| ${{ cuocoX: 'La zuppa va tolta dal fuoco fra dieci minuti. Ditelo a qualcuno.', attriceX: 'Niente applausi, grazie. Non stasera.', orologiaiaX: 'Sono le sei e quattro. Da qui in poi contate voi.' }[k]}
    @sparisci ${k}
    | La cabina scende nelle nuvole. Gli altri due restano sulla terrazza, a un metro l'uno dall'altro. Un metro è tanto.
    @wait 600
    | Vinca ha riparato l'ala. Da sola, tenendo coi denti. In borsa c'è ancora il pacchetto. «Per Domani. Consegnare a mezzanotte in punto.»
    ragazzaX n| È la prima volta che non trovo qualcuno.`);
  await C.fade(1, 900); await palco(C, 'volo'); C.music('triste'); await C.fade(0, 1000);
  await D(C, `| Non si apre mai la posta degli altri. È una regola. Ma un pacco senza destinatario, dopo sei ore, resta a chi lo porta.
    | Lo spago viene via. Dentro c'è una chiave d'ottone, con la punta a forma di stella.
    @wait 1100
    | E un biglietto, in inchiostro viola. «Cara Domani, chiunque tu sia. Me la sono tolta io. Loro tre lo sanno, ognuno per conto suo, e ognuno proteggerà gli altri fino a fare una sciocchezza. Ti prego: arriva prima della sciocchezza.»
    @wait 1200
    ragazzaX t| ...L'ho portata in borsa per tutta la notte.
    | L'aliante è pronto. Il vento è buono. Alle sue spalle una finestra è ancora accesa: la cucina.
    | Vinca Lodi, che non si ferma mai, resta ferma sulla terrazza con una chiave in mano. Poi comincia a correre verso la funivia, gridando.`);
  await fine(C, 0, 'Una consegna in ritardo');
}

// ================================================================ 6b. Il destinatario
async function vero(C) {
  C.music('memoria'); await D(C, `| Vinca apre la borsa. Mette il pacchetto in mezzo alla tavola, fra le candele.
    ragazzaX n| ${prova('inchiostro') ? 'L\'inchiostro è viola. Di more. Ce n\'è una bottiglia sola al mondo, ed è di là, sulla sua scrivania.' : 'L\'indirizzo è scritto in viola. Come la firma sulla mia ricevuta.'}
    @wait 500
    ragazzaX n| L'ha spedito lui, tre giorni fa. È piccolo, pesa come una chiave, e io l'ho portato in giro per tutta la casa mentre cercavo una chiave.
    orologiaiaX s| Tre giorni fa la chiave ce l'avevo io...
    ragazzaX n| Quella nel cassetto. Quante ne aveva fatte, il Maestro?
    @wait 600
    orologiaiaX t| ...Due. Diceva sempre: due.
    ragazzaX n| Una l'ha affidata alla posta. L'altra l'ha buttata lui, stasera. ${prova('funivia') ? 'E ha chiuso la funivia, con un orologio a tempo.' : ''} Ha invitato una che non si ferma mai, a fermarsi. Ha detto «chiedetevi qualcosa». Poi si è seduto, e si è lasciato scaricare.
    attriceX t| Ma perché?
    @sfx bell
    | Primo colpo. La grande pendola, che era ferma, batte la mezzanotte.
    ragazzaX n| Glielo chieda. È domani.`);
  C.sfx('door'); await D(C, `| Lo spago viene via. Dentro ci sono una chiave d'ottone con la punta a stella, e una lettera.
    | «Cari Samuele, Leonora e Zenobia. Il Maestro mi ha chiesto di tenervi compagnia finché non vi foste abituati a stare senza di lui. È passato un anno. Vi siete abituati a me.»
    | «Samuele mi parla delle cipolle, ma vorrebbe chiedere a Zenobia se dorme. Zenobia mi conta le ore, ma vorrebbe sapere da Leonora com'era lui da giovane. Leonora mi racconta la sua vita, e guarda Samuele per vedere se ride. Lo dite tutti a me. Io sono una credenza con i baffi.»
    @wait 700
    | «Così stasera mi fermo. In una casa dove qualcuno si è fermato, la gente comincia a farsi domande. Spero che ve ne facciate molte. La chiave ve la porta Domani. Decidete voi. Insieme, però.»
    @wait 1000
    cuocoX t| ...Dormi?
    orologiaiaX t| Poco. ...Com'era, lui, da giovane?
    attriceX t| Stonato. Dio, com'era stonato.
    | Samuele ride. È una risata grossa, arrugginita, che fa tremare i bicchieri. Leonora la guarda arrivare. La aspettava da un anno.`);
  await mezzanotte(C, 1);
  await C.fade(1, 900); await palco(C, 'chiave'); C.music('memoria'); await C.fade(0, 1100);
  await D(C, `| Lo studio è pieno di vetri e di silenzio. Il Maestro è ancora nella poltrona, con la mano sollevata.
    orologiaiaX n| Dodici giri, e riparte. Non si ricorderà delle ultime ore. O forse sì. Non gliel'ho mai chiesto.
    cuocoX n| Se riparte, torna tutto come prima.
    attriceX n| Solo se torniamo come prima noi.
    @wait 500
    | Guardano Vinca. Lei scuote la testa: la posta consegna, non decide. Poi si accorge che stanno aspettando lo stesso.`);
  const r = await C.choose('Quattro persone intorno a una chiave.', ['«Caricatelo. Ma stavolta ditegli che lo sapete.»', '«Lasciatelo riposare. Ha finito la consegna.»']); S.flags.sceltaGi = r + 1;
  await (r ? riposo(C) : carica(C));
}

// ================================================================ La Mezzanotte
async function mezzanotte(C, ok) {
  await C.fade(1, 500); await palco(C, 'pendola'); C.music('boss'); await C.fade(0, 500);
  await D(C, `@sfx quake ; shake .7
    | Il pavimento trema. Nello studio, la grande pendola si stacca dal muro. Ha le gambe. Forse le ha sempre avute.
    orologiaiaX s| A mezzanotte lui le dava la buonanotte. Ogni sera. Stasera non gliel'ha data nessuno.
    ${ok ? `attriceX n| E adesso è offesa.
    cuocoX n| Come tutti. Bastava dirlo.` : `attriceX n| E adesso fa pulizia da sola.
    | Per un momento, davanti a quella cosa, non ci sono colpevoli. Si mettono spalla a spalla, tutti e quattro. Viene naturale.`}`);
  await C.battle('mezzanotteGi'); C.heal(); C.music(null); C.swap('pendolaGi', 'pendolaGi1');
  await D(C, `| La pendola fa un ultimo passo, si inchina, e torna contro il muro. Il vetro è rotto. Batte un colpo, piano.
    ${ok ? `orologiaiaX n| Buonanotte.
    | Tic. Tac. Tutti gli altri orologi della casa, uno alla volta, le vanno dietro.` : `| Nessuno le dà la buonanotte.`}`);
}

// ================================================================ 7. Domani
const bilancio = () => errori() < 3 ? `orologiaiaX n| Prima che vada. Questo è suo.
    | È un orologio da polso. Il cinturino è fatto con la cinghia di un valletto.
    orologiaiaX n| Non va mai avanti e non va mai indietro. Come le sue domande.` : `orologiaiaX n| Lei stasera ha sbagliato ${errori()} volte.
    ragazzaX n| Le ha contate?
    orologiaiaX f| Tutte. Mi è piaciuto che ricominciasse.`;
async function carica(C) {
  C.sfx('ok'); await D(C, `| Tre mani su una chiave sola. Dodici giri. Li contano ad alta voce, e al settimo Leonora perde il conto e bisogna ricominciare.
    @wait 800
    | Tic.
    @pose maestroGi -
    maestroGi n| ...prego, si accomodi. Oh. Siete tutti qui.
    @wait 400
    maestroGi n| Avete l'aria di chi ha parlato.
    cuocoX n| Non ti piace la zuppa.
    maestroGi s| Non ho lo stomaco. L'ho sempre trovata molto profumata.
    attriceX t| Fischiami quella canzone. Stonata.
    maestroGi n| Non ne sono capace. Lui sì. Era un talento.
    attriceX f| Allora te la insegno. Ci vorranno anni.`);
  await C.fade(1, 900); await palco(C, 'giovedi'); C.music('festa'); await C.fade(0, 1000);
  await D(C, `| Da quella notte la chiave sta in cucina, appesa fra i mestoli, dove la vedono tutti. Il Maestro si carica il giovedì. Gli altri giorni se la cavano da soli, e il giovedì hanno molte cose da raccontargli.
    maestroGi f| E la signorina della posta? Non si ferma mai, mi pare.
    @wait 500
    | Vinca è in piedi vicino alla porta, con la borsa a tracolla e le mani già nei guanti. Sulla tavola c'è una scodella. Fuma. È la quinta.
    ragazzaX n| Un minuto. Non di più.
    | Si siede.
    ${bilancio()}
    cuocoX n| È buona?
    ragazzaX t| ...Ce n'è ancora?`);
  await fine(C, 1, 'Il giovedì');
}
async function riposo(C) {
  await D(C, `| Zenobia prende la chiave. La tiene un poco. Poi non la mette nella serratura: la mette nella mano sollevata del Maestro, e gli chiude le dita, una a una.
    orologiaiaX t| Trecentosessantotto sere. Buonanotte, Maestro. Anche a te.
    cuocoX t| Non ha mai lasciato niente nel piatto. Mi correggo. Ha sempre lasciato tutto.
    attriceX t| Era un grande attore. Non lo ha saputo nessuno, ed è la cosa più difficile.
    | La mano, sotto il peso della chiave, scende. Adesso è appoggiata sul bracciolo. Non aspetta più niente.`);
  await C.fade(1, 900); await palco(C, 'limoni'); C.music('speranza'); await C.fade(0, 1200);
  await D(C, `| All'alba, accanto al limone, le pietre sono due. Sulla seconda Zenobia ha inciso: «E. Q., l'altro. Non aveva fame, ma restava a tavola».
    cuocoX n| Stasera faccio le lenticchie. Per tre.
    attriceX n| E chi lo ascolta, il mio debutto?
    orologiaiaX n| Noi. Io non l'ho mai sentito. Quando lo raccontavi, uscivo a contare.
    attriceX s| Mai?! Siediti. Sedetevi tutti. Era un martedì.
    @wait 600
    | Vinca si è già infilata i guanti. L'ala è a posto: Samuele ha tenuto ferma l'altra metà. È venuta dritta, per la prima volta.
    ${bilancio()}
    ragazzaX n| Era un martedì... e poi?
    | Si toglie un guanto. Solo uno.
    ragazzaX n| Un minuto. Non di più.`);
  await fine(C, 2, 'Lenticchie per quattro');
}
async function fine(C, n, titolo) {
  if (n) await D(C, `| Sul registro della posta aerea, alla voce «Domani», quella notte c'è scritto: consegnato. Le firme sono tre.`);
  S.flags.fineGi = n + 1; C.sfx('bell'); await C.fade(1, 1200); await C.card('Consegnare a mezzanotte', `Fine: ${titolo}`, 4600); chiudi('giallo'); set('finita'); S.obj = ''; C.save(); C.theEnd();
}
