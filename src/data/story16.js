// Il mostro di Nives: dialoghi, appunti e conseguenze. ATTENZIONE: contiene tutta la trama di questa storia.
// Nives ha sedici anni. Non deve anticipare nulla della storia principale. Posizioni e inneschi stanno in scene16.js.
import { S } from '../state.js';
import { D, F, set } from './story.js';
import { ui } from '../ui.js';
import { CHATS } from './chats.js';
import { chiudi, storia } from './storie.js';
import { mostro as bis } from './bis.js';

export const PALCHI16 = {};
const palco = (C, id) => PALCHI16[id](C);
export const NOMI16 = { nivesG: 'Nives', ivo: 'Ivo', cencia: 'Cencia', bettaY: 'Nonna Betta', ottoneY: 'Ottone, il podestà', nunzioY: 'Nunzio, il mugnaio', sildaY: 'Silda', zenoY: 'Zeno', roccoY: 'Rocco Tagliamacchie', lupaioY: 'Lupaio', meoY: 'Meo' };
// Gli appunti: quello che Nives ha visto con i suoi occhi. Ne servono tre per provare una diagnosi
export const APPUNTI = { gengive: ['Una riga scura', 'Betta, Nunzio, Silda: crampi, mani che tremano, brutti sogni. E tutti hanno una riga blu lungo le gengive.'], vino: ['Il più sano del paese', 'Zeno beve solo vino. Zeno sta benissimo. È un\'ingiustizia, ma è anche un fatto.'], capre: ['Le capre', 'Cencia e le sue capre bevono al ruscello di sotto. Nessun crampo. Le capre sono solo antipatiche, ma lo erano già.'], meo: ['Uno che migliora', 'Meo, il figlio del podestà, era il più grave. Da due settimane migliora. Lui solo.'], corno: ['Il mostro ha rotto la fontana', 'Poteva travolgere chiunque. È andato dritto alla fontana, e ha colpito quella.'], erba: ['Erba grigia', 'Lungo il tubo nuovo l\'erba è morta. Il tubo esce dalla vecchia miniera.'] };
export const nota = k => !!S.flags.app?.[k], note = () => Object.keys(S.flags.app || {}).length, SERVONO = 3, BASTANO = 6;
export const annota = k => { if (nota(k)) return; (S.flags.app ||= {})[k] = 1; ui.toast(`Appunto: <b>${APPUNTI[k][0]}</b>`); };

// ================================================================ 1. Consegnare e tornare
export async function arrivo(C) {
  await C.card('Il mostro di Nives', 'Valcupa, in montagna. Alcuni anni prima del resto', 3800); await palco(C, 'arrivo'); C.music('villaggio'); await C.fade(0, 1200);
  await D(C, `| Il biglietto del medico del forte dice: «Consegnare la cassa di bende. Farsi firmare la ricevuta. Tornare.»
    | È scritto storto. Il medico del forte scrive storto dalle dieci del mattino in poi.
    | Nives Kosel ha sedici anni, un grembiule troppo lungo, e lavora in infermeria da diciannove giorni.
    nivesG n| Buongiorno. Ho delle bende. Dove...
    | Le imposte sono chiuse. Tutte. Da una si sente tossire, da un'altra piangere piano, come fa chi non vuole disturbare.
    ottoneY s| Il medico! Grazie al cielo! È arrivato il medico!
    nivesG s| No, io sono solo...
    ottoneY t| Sono in undici. Undici, signorina. Crampi. Le mani che ballano. Di notte vedono cose. Abbiamo scritto al forte quattro volte.
    @wait 400
    | Quattro lettere. Nives le ha viste. Le usava il medico, sotto la bottiglia, per non rovinare il tavolo.
    ottoneY n| Lei *è* il medico. Vero?`);
  const r = await C.choose('Undici persone. Una cassa di bende.', ['«Sì.»', '«...Sì.»', '«Mi faccia vedere i malati.»']);
  await D(C, `nivesG ${['d', 't', 'd'][r]}| ${['Sì.', '...Sì.', 'Mi faccia vedere i malati.'][r]}
    | ${r === 2 ? 'Non è una bugia. È una bugia con il cappotto.' : 'È la prima bugia grossa della sua vita. Le esce benissimo. La cosa la preoccupa.'}
    ottoneY f| Sono alla scuola. Le nostre case erano troppo fredde.
    ivo g| Tranquilli tutti! I malati a lei, il mostro a me!
    nivesG n| Quale mostro?
    | Su un muretto c'è un ragazzo con un mantello rosso, una lancia lucidissima e una posa che deve avere provato allo specchio.
    ivo r| Ivo Brandelli, cacciatore di mostri! Ventisei abbattuti! Quello di Valcupa sarà il ventisettesimo!
    ottoneY t| Scende di notte, dalla primavera. È grande come un carro. Urla. E dopo che urla, la gente si ammala. È una maledizione, signorina. Lei le cura, le maledizioni?
    nivesG n| Dipende. Danno la febbre?`);
  C.obj('Visita i malati nella scuola e fai domande in paese. Servono tre appunti'); set('arrivata');
}

// ================================================================ I malati e le domande: ognuno può dare un appunto
export async function betta(C) {
  await D(C, `bettaY n| Tu non sei un medico.
    nivesG s| ...Come fa a...
    bettaY n| Mi stai prendendo il polso col pollice. Col pollice senti il tuo. Io ho fatto nascere tutto questo paese, bambina. Indice e medio.
    | Nives cambia dita. Il cuore di Betta va lento, con un piccolo inciampo ogni tanto, come chi scende le scale al buio.
    nivesG t| Lo dirà agli altri?
    bettaY n| Che cosa, che l'unica persona venuta ad aiutarci ha sedici anni? Lo vedono. Sono malati, non ciechi. Fammi le domande.`);
  const r = await C.choose('Che cosa le chiedi?', ['«Mi faccia vedere la bocca.»', '«Che cosa ha sognato?»', '«Ha paura del mostro?»']);
  if (r) await D(C, r === 1 ? `bettaY n| Sogno che le mani se ne vanno da sole. Poi mi sveglio e tremano ancora. Tu però stai girando intorno. Un malato si guarda, prima di ascoltarlo.\nnivesG n| Apra la bocca.` : `bettaY n| A settantanove anni? Ho paura delle scale. Tu però stai chiedendo del mostro perché hai paura di chiedere di me.\nnivesG n| ...Apra la bocca.`);
  await D(C, `| Nives porta vicino la candela. Lungo le gengive, proprio dove cominciano i denti, c'è una riga sottile. Blu scura. Come tirata con un pennino.
    nivesG s| Questa non è una maledizione. Le maledizioni non sono così ordinate.
    | Guarda Nunzio. Guarda Silda. Stessa riga.
    bettaY f| Ecco. Adesso mi piaci.`); annota('gengive'); set('bettaVista');
}
export async function meo(C) {
  await D(C, `meoY n| Io ero quello messo peggio! Vomitavo anche l'acqua!
    nivesG n| E adesso?
    meoY f| Adesso ho fame. Papà dice che è perché sono forte.
    | Le mani del bambino sono ferme. La riga blu c'è, ma sbiadita, come una macchia lavata tante volte.
    nivesG n| Da quanto stai meglio?
    meoY n| Due settimane. Da quando papà mi porta da bere lui. Va a prenderla lontano, di notte. Dice che è un segreto. Ops.
    @emote nivesG …`); annota('meo');
}
export async function zeno(C) {
  await D(C, `zenoY r| Alla salute! La mia, che ce l'ho!
    nivesG n| Lei non è malato?
    zenoY n| Mai! Quarant'anni che non tocco una goccia d'acqua. L'acqua arrugginisce. Quest'anno il podestà ha fatto la fontana nuova, con le tubature, con la banda, con il discorso. Tutti a bere. Io no. Per principio.
    nivesG n| Quando, di preciso?
    zenoY n| A marzo. Mi ricordo perché sono caduto dentro.
    nivesG t| Il più sano del paese è l'ubriacone. Se lo scrivo sul rapporto, il mio superiore lo incornicia.`); annota('vino');
}
export async function capre(C) {
  await D(C, `cencia n| Non toccare la bianca. Morde.
    nivesG n| E le altre?
    cencia n| Anche. Però la bianca ci pensa prima.
    nivesG n| Come stai? Crampi? Tremori?
    cencia n| Io sto bene. Le capre stanno bene. Noi beviamo giù al ruscello, la fontana le capre non la vogliono. Neanche a spingerle. Ci ho provato. Mi ha morso la bianca.
    @wait 300
    cencia n| Dottoressa. Se uno conoscesse il mostro. Per dire. E il mostro fosse buono. Uno lo dovrebbe dire?
    nivesG n| Tu conosci il mostro?
    cencia s| No! Chi? Ciao!`); annota('capre');
}

// ================================================================ 2. La notte
export async function notte(C) {
  await palco(C, 'notte'); C.music('miniera'); await C.fade(0, 900);
  await D(C, `| Nives si è addormentata sugli appunti. La sveglia un suono che non ha mai sentito: basso, lunghissimo, rotto alla fine. I vetri della scuola tremano nei telai.
    @shake .5 ; sfx quake
    | Nella piazza c'è un cervo. È alto quanto la porta della chiesa. Ha il muschio sul dorso e le corna di una pianta che non è mai stata potata.
    ivo s| Eccolo! Il ventisettesimo! ...È grande.
    nivesG n| Lancia, Brandelli.
    ivo s| Mi trema un po'. È il freddo.
    @wait 500
    | Il cervo passa a due passi da Silda, caduta sulla soglia. Non la guarda. Abbassa la testa. Carica.
    @sfx smash ; shake .7
    | Contro la fontana.
    nivesG s| ...La fontana?
    | Colpisce ancora. Una terza volta. Poi le zampe gli cedono, e Nives vede la spalla: c'è un pezzo di ferro conficcato, e intorno la carne è nera.
    nivesG t| È ferito. Da settimane.
    cencia a| LASCIATELO STARE! BARTOLOMEO, SCAPPA!
    | Dal buio, in fondo alla strada, si accendono degli occhi. I lupi seguono sempre chi perde sangue.`);
  annota('corno'); await C.join('ivo', S.roster.nivesG.lv); await C.join('cencia', S.roster.nivesG.lv); await C.battle('lupiY'); C.remove('bartolomeo'); C.music('memoria');
  await D(C, `| I lupi se ne vanno. Il cervo è già sparito, su, verso il bosco. Sul selciato della piazza c'è una fila di gocce.
    nivesG n| Bartolomeo.
    cencia t| Quando ero piccola mi sono persa e mi ha scaldata lui. Una notte intera. Non fa ammalare nessuno! È lui che sta male!
    nivesG n| Brandelli. Quanti mostri hai ucciso?
    ivo g| Ventisei!
    nivesG n| Ti sei messo davanti a Silda. Chi ha paura e si mette davanti lo stesso di solito non racconta balle sul numero. A meno che non sia zero.
    @wait 500
    ivo t| ...Una volta ho investito un tasso. Con un carretto. L'ho curato io. Zoppica, si chiama Gino.
    nivesG t| *Zoppica.*
    | Nives si tocca la tasca del grembiule. C'è una lettera, ancora chiusa. Se la porta dietro da sei giorni.`);
  await palco(C, 'lupai'); C.music('lama'); await C.fade(0, 700);
  await D(C, `| All'alba arrivano dei cavalli. Uomini con le pellicce addosso e altre pellicce sulle selle.
    ottoneY n| Li ho fatti chiamare io. I Lupai. Loro non recitano.
    ivo t| Ahi.
    roccoY g| Un cervo di quella taglia? Le corna valgono quanto il paese. Stasera saliamo, domattina è un tappeto.
    nivesG a| Quel cervo non c'entra con la malattia!
    ottoneY a| Lei curi, signorina! Al resto pensiamo noi!
    | Ha gridato troppo. Se ne accorge anche lui. Si guarda le mani, e se le mette in tasca.
    nivesG d| Bene. Abbiamo fino a stasera.
    cencia n| Per fare che cosa?
    nivesG d| Una visita a domicilio.`); await bis(C);
  set('giornoY'); C.obj('Sali nel bosco con Cencia e Ivo e trova la tana del cervo');
}

// ================================================================ 3. Il bosco, la tana
export async function presa(C) {
  await D(C, `| Il tubo nuovo sbuca dalla bocca di una vecchia miniera. È grigio, morbido: l'unghia ci lascia il segno.
    nivesG n| Guarda per terra.
    ivo n| Non c'è niente.
    nivesG n| Appunto.
    | Per due passi, da una parte e dall'altra, l'erba è morta. Il tubo ha tre ammaccature. A misura di corna.
    cencia s| Bartolomeo beveva qui. Prima che facessero il tubo.
    nivesG t| E ha smesso. E ha provato a dirlo a tutti, nell'unico modo che ha.`); annota('erba');
}
export async function tana(C) {
  await palco(C, 'tana'); C.music('boss'); await C.fade(0, 800);
  await D(C, `| La tana è tiepida, e ha un odore dolce, sbagliato. Nives lo conosce da diciannove giorni e lo odia già: è una ferita che marcisce.
    | Il cervo alza la testa. Le corna toccano il soffitto.
    cencia n| Bartolomeo, sono io. Lei è una dottoressa. Quasi.
    nivesG s| *Quasi?*
    cencia n| Me l'ha detto Betta.
    | Nives fa un passo. Il ferro nella spalla si muove. Il cervo grida, e il dolore non riconosce più nessuno.
    nivesG d| Non dobbiamo batterlo! Dobbiamo stancarlo! Brandelli, davanti!
    ivo d| Zero mostri uccisi! Teniamo la media!`);
  await C.battle('cervoY'); C.music('memoria'); await palco(C, 'cura'); await C.fade(0, 600);
  await D(C, `| Il cervo è steso sul fianco. Respira forte. Cencia gli tiene la testa, che è più grande di lei.
    | Nives apre la borsa. Dentro c'è un astuccio che ieri non c'era, e un biglietto con la scrittura tremante di Betta.
    | «Ci ho lavorato quarant'anni. Adesso le mie mani ballano e le tue no. Non è lui che cura, è quella cosa che si perde sempre per prima. Così l'ho chiamato, per non dimenticarmela.»
    | È un bisturi. Sul manico c'è inciso un nome.
    nivesG n| «Pazienza.»
    @wait 700
    | Le mani le tremano. L'ultima volta che ha visto una ferita così da vicino, la ferita l'aveva fatta lei.`);
  let e = 0; const passo = async (q, L, giusta, bene, male) => { const r = await C.choose(q, L); if (r === giusta) await D(C, bene); else { e++; await D(C, male); } };
  await passo('Il ferro è entrato in profondità. Da dove cominci?', ['Tirarlo fuori subito', 'Lavarsi le mani e pulire intorno', 'Fasciare stretto'], 1, `| Acqua del ruscello, sapone, ancora acqua. Ci mette un tempo che a tutti sembra lunghissimo. Il cervo, sentendo le mani ferme, smette di scalciare.\nnivesG n| La fretta fa rumore. Lui la sente.`, `cencia s| Così gli fa male!\nnivesG t| ...Hai ragione. Prima si pulisce. Lo so. Lo SO. Ricomincio.\n| Si lava le mani. Due volte.`);
  await passo('Il ferro ha gli uncini, come un amo.', ['Tirare forte', 'Allargare il taglio, poco, con Pazienza', 'Lasciarlo dentro'], 1, `| Un taglio piccolo. Un altro. La lama va dove deve, come se la strada la sapesse già. Il ferro scivola fuori e cade sulla pietra.\n@sfx ok\nivo c| Io sto benissimo. Sto guardando la parete. È una bella parete.`, `| Il cervo sobbalza. Nives si ferma, chiude gli occhi, conta fino a dieci.\nivo n| Dottoressa. Piano. Non ci corre dietro nessuno.\n| Un taglio piccolo. Un altro. Questa volta il ferro viene via da solo.`);
  await passo('La ferita è aperta, pulita, rossa.', ['Cucirla tutta, bella stretta', 'Lasciare un punto aperto, che respiri', 'Coprirla di unguento e via'], 1, `| Punti larghi, e in basso uno spiraglio. Betta gliel'aveva detto ieri, tra un crampo e l'altro: «Una ferita chiusa in fretta si offende.»`, `| Si ferma a metà. Sente la voce di Betta: «Una ferita chiusa in fretta si offende.» Taglia l'ultimo punto e lascia uno spiraglio, in basso.\nnivesG t| Scusa, Bartolomeo. È la mia prima volta anche per me.`);
  S.flags.erroriY = e;
  await D(C, `| Resta seduta con la mano sul collo del cervo. Sotto le dita, indice e medio, il cuore rallenta. Rallenta. Trova il passo.
    nivesG t| È vivo.
    ivo t| Certo che è vivo. Perché piangi?
    nivesG t| Non piango. Questo è sudore da medico.
    | Guarda il ferro. È un gancio da tubature: di quelli che tengono fermo un tubo contro la roccia. Sul gambo c'è una lettera stampata, una «O» con la corona.
    cencia n| È il timbro del podestà. È sulla porta del Comune, sui sacchi, sulla fontana...
    nivesG d| Sulla fontana.`);
  set('curato'); C.obj('Torna alla scuola e scrivi la diagnosi sulla lavagna');
}

// ================================================================ 4. La diagnosi
export async function diagnosi(C) {
  await D(C, `| La lavagna della scuola. In un angolo c'è ancora scritto «sette per otto». Nives prende il gesso e ricopia i suoi appunti, uno sotto l'altro.
    bettaY n| Una cosa sola, bambina. Se ne scrivi due, vuol dire che non lo sai.`);
  const r = await C.choose('Che cosa sta avvelenando Valcupa?', ['La maledizione del mostro', 'Il pane di Nunzio', 'L\'acqua della fontana', 'L\'aria della miniera']);
  if (r !== 2) {
    S.flags.sbagliate = (S.flags.sbagliate || 0) + 1;
    return D(C, [`bettaY n| E allora perché il mostro è malato anche lui?\nnivesG t| ...Cancello.`, `nunzioY a| Il MIO pane?!\n| Buttano via tre infornate. Zeno, che il pane lo mangia da sempre, si offende e sta benissimo.\nnivesG t| Cancello. Scusi, Nunzio.\nnunzioY t| Era anche buono.`, '', `cencia n| Io in miniera ci porto le capre quando piove.\nnivesG n| E stai bene.\ncencia n| Io sì. La bianca no, ma è il carattere.\nnivesG t| Cancello.`][r] + `\n| Fuori, il sole scende di un altro dito.`);
  }
  await D(C, `| Il gesso stride. «ACQUA.»
    nivesG d| Chi beve alla fontana sta male. Chi beve vino, o al ruscello, no. È cominciato a marzo, con la fontana. Il tubo passa nella vecchia miniera ed è di piombo. Il piombo nell'acqua non si vede e non si sente. Però scrive il suo nome sulle gengive.
    @wait 400
    bettaY n| E come si cura?
    nivesG n| Si smette di berla. Latte, uova, acqua del ruscello. E tempo.
    bettaY f| Niente formule? Niente pozioni?
    nivesG n| Mi dispiace. È una cura noiosa.
    bettaY f| Quelle buone lo sono quasi tutte.
    ivo s| Dottoressa! Nella piazza ci sono i Lupai! E ci sono le torce!`);
  set('diagnosi'); await piazza(C);
}

// ================================================================ 5. Il bicchiere
async function piazza(C) {
  await palco(C, 'piazza'); C.music('miniera'); await C.fade(0, 800);
  await D(C, `roccoY g| Avanti, signori! Una torcia a testa! Stanotte si va a caccia!
    nivesG d| Nessuno va da nessuna parte. Non è il cervo. È la fontana.
    | Mormorii. Qualcuno ride. Il podestà no.
    ottoneY a| La fontana l'ho fatta io! Con i soldi di tutti! Vengono dalle altre valli, a vederla! E lei chi è per dire... lei che cosa ne sa?
    ottoneY a| Ho scritto al forte. Mi hanno risposto. Il medico è un uomo, e ha cinquant'anni.
    @wait 700
    | Tutte le torce si girano.`);
  const r = await C.choose('Tutta la piazza ti guarda.', ['«È vero. Non sono un medico.»', '«Sono quella che è venuta.»']);
  await D(C, `${r ? 'nivesG d| Sono quella che è venuta. Non sono un medico. Lavoro in infermeria da venti giorni. Dovevo consegnare delle bende.' : 'nivesG t| È vero. Non sono un medico. Lavoro in infermeria da venti giorni. Dovevo consegnare delle bende e farmi firmare una ricevuta.'}
    | Silenzio. È quel silenzio che viene prima delle pietre.
    nivesG t| Ho mentito, e ho sbagliato. Non credete a me, allora. Non dovete. Credete a lui.
    | Va alla fontana. Riempie un bicchiere. Attraversa la piazza, e le mani, stavolta, non le tremano per niente.
    nivesG n| Podestà. Beva.
    @wait 900
    ottoneY s| ...Non ho sete.
    nivesG n| È la sua fontana. Un sorso.
    @wait 700
    | Ottone guarda il bicchiere. Poi guarda suo figlio, sulla porta della scuola. L'unico che sta guarendo.
    meoY n| Papà? Perché non bevi?
    @pose ottoneY kneel
    ottoneY t| ...Perché lo so. Da due settimane.
    ottoneY t| L'ho capito quando Meo non teneva giù più niente. Ho provato con l'acqua del ruscello. Il giorno dopo ha mangiato. Il piombo costava la metà. Non sapevo. Giuro che non sapevo. E poi, quando l'ho saputo... c'era stata la banda. C'era il mio nome, sulla pietra. E un mostro c'era già.
    sildaY a| Mia madre è in quel letto da DUE SETTIMANE!
    roccoY n| Tutto molto commovente. A me però avete promesso le corne.
    ivo n| Le corna.
    roccoY a| Quelle. Ragazzi! Si sale lo stesso!
    nivesG d| No.
    roccoY g| E chi ci ferma? L'infermiera?
    cencia d| E le capre.
    ivo d| E uno che non ha mai ucciso nessun mostro. E non vuole cominciare stasera.`);
  await C.battle('roccoY'); C.music('speranza');
  await D(C, `| Rocco è per terra e si tiene la gamba. Gli altri Lupai guardano la strada, poi i cavalli, poi la strada.
    @wait 500
    | Nives è già in ginocchio accanto a lui. Non si ricorda di aver corso.
    roccoY s| Che fai?
    nivesG n| Ti fascio. Sta' fermo. È solo una botta. Sei un idiota, ma è solo una botta.
    ivo n| Ma ci ha appena...
    nivesG n| Lo so. Passami le bende. A quanto pare ne ho una cassa intera.
    @shake .6 ; sfx quake`); C.spawn('cervoYb', 22.6, 15.4, 'left', { cre: 'cervoYb', id: 'bartolomeo', solid: 0 });
  await D(C, `| Un passo, poi un altro. La piazza si apre in due. Il cervo cammina piano, con una fasciatura bianca sulla spalla. Si ferma davanti alla fontana. Guarda Nives.
    nivesG f| Prego.
    @sfx smash ; shake .8`); C.swap('fontanaY', 'fontanaR'); C.flash();
  await D(C, `| Una volta sola. La pietra con il nome si spacca a metà. L'acqua grigia corre via, giù per la strada, e poi smette.
    | Non applaude nessuno. Poi Zeno alza il bicchiere.
    zenoY r| Quarant'anni che lo dico!`);
  await C.fade(1, 900); await C.card('Undici giorni dopo', 'Latte, uova, acqua del ruscello. E tempo.', 2600);
  set('guariti'); C.obj('Saluta il paese. Poi vai incontro al carro del forte, in fondo alla strada');
}

// ================================================================ 6. La ricevuta
export async function fine(C) {
  await palco(C, 'fine'); C.music('legame'); await C.fade(0, 1200);
  await D(C, `| A cassetta c'è un uomo con una benda sull'occhio e la faccia di chi ha letto un rapporto.
    sergente n| Kosel. Dovevi consegnare una cassa. Quattordici giorni fa.
    nivesG n| L'ho consegnata, sergente. Ho la ricevuta.
    sergente n| Ho anche quattro lettere. Le ho trovate sotto una bottiglia. La bottiglia non c'è più. Nemmeno chi la beveva.
    @wait 400
    sergente n| Qui devono sapere che cosa è successo, giù al forte. Scrivi tu.`);
  const b = note() >= BASTANO && !S.flags.sbagliate, r = await C.choose('Il rapporto. Una pagina sola.', ['Scrivere tutto, con il nome di Ottone', 'Scrivere la malattia e la cura, senza il nome', ...(b ? ['Dare la penna a Ottone'] : [])]); S.flags.finaleY = ['nome', 'cura', 'penna'][r];
  await D(C, [`| Scrive tutto. Anche la propria bugia, alla terza riga, senza aggettivi.
    nivesG n| Se lo tolgo, il prossimo podestà penserà che si può fare.
    | Ottone lo legge prima di firmarlo. Gli ci vuole un po'. Poi va a prendere un piccone, e comincia dal tubo.
    sildaY n| Io non lo perdono.
    nivesG n| Non è una medicina, signora. Non gliela prescrivo.
    | Silda lo guarda scavare fino a sera. Poi gli porta dell'acqua. Del ruscello.`,
  `| «Tubi di piombo. Riga blu sulle gengive. Togliere l'acqua, dare latte, aspettare.» Tre copie, per le tre valli vicine, che la fontana la stavano per fare anche loro.
    sergente n| Manca un nome.
    nivesG n| Il nome lo sanno tutti, qui. Alle altre valli serve sapere del tubo.
    | Ottone ha smesso di fare il podestà quella mattina. Porta i secchi. Undici case, due volte al giorno, su per la salita. Nessuno gliel'ha chiesto.`,
  `| Nives gli mette la penna in mano. Ottone la guarda come se scottasse.
    ottoneY t| Io?
    nivesG n| Una ferita bisogna aprirla da dove è entrato il ferro.
    | Ci mette tutta la mattina. Lo legge lui, in piazza, ad alta voce, con Meo che gli tiene il foglio perché le mani gli ballano. Ma non è il piombo.
    | Alla fine nessuno dice niente. Poi Betta, dalla finestra della scuola.
    bettaY n| C'è un tubo da togliere. Chi ha un piccone?
    | Li hanno quasi tutti.`][r]);
  await D(C, `@wait 500
    ivo f| Allora vado. Ho cambiato le carte da visita. «Ivo Brandelli. Mostri: consulenze.»
    cencia n| Bartolomeo ha mangiato la tua sciarpa.
    ivo t| ...L'ho notato.
    cencia n| Dottoressa. La bianca ti ha leccato la mano, prima. Non lo fa mai. Forse sa di sale. Però non lo fa mai.
    bettaY n| Il bisturi tienilo. E tienilo per nome.
    nivesG t| E se lo perdo?
    bettaY f| Lo perderai ogni giorno. Poi lo ritrovi.
    @wait 600
    | Il carro scende. Nives tira fuori la lettera dalla tasca del grembiule. È tutta stropicciata. La apre in fretta, come si toglie una benda.
    | «Gentile signorina. Il medico dice che zoppicherò. Dice anche che, senza chi mi ha tenuto chiusa la gamba, non sarei qui a lamentarmene. So che era la stessa persona. Ci ho pensato molto. Preferisco ringraziarla che no. Adesso, quando sta per piovere, lo so prima degli altri. È abbastanza utile.»
    @wait 900
    sergente n| Cattive notizie?
    nivesG t| No. È... polvere. C'è polvere, su questa strada.
    sergente n| Ha piovuto tutta la notte, Kosel.
    nivesG f| Lo so. Qualcuno lo sapeva già da ieri.
    @wait 500
    sergente n| Il nuovo medico del forte arriva tra un mese. Dice che gli serve qualcuno che sappia già dove sono le bende. Ci vorranno anni di studio.
    nivesG n| Quanti?
    sergente n| Hai fretta?
    | Nives si tocca la tasca, dove adesso c'è un astuccio.
    nivesG f| No. Ho Pazienza.`);
  await C.card('Il mostro di Nives', `Finale: ${storia('mostro').fini[r]}`, 4600); chiudi('mostro', r); set('finita'); S.obj = ''; C.save(); await C.fade(1, 900); C.theEnd();
}

// ================================================================ Dialoghi al riposo
CHATS.push(
  { id: 'yGino', storia: 'mostro', t: 'Il tasso Gino', who: ['ivo'], bond: 'lanciaY', if: () => F('giornoY'), txt: `nivesG n| Perché dire ventisei?
ivo n| Uno non ci crede nessuno. Cento non ci crede nessuno. Ventisei sembra che uno li abbia contati.
nivesG n| E se arriva un mostro vero?
ivo t| È sempre arrivato qualcuno più bravo di me. Fino a ieri.
nivesG n| Ieri sei arrivato tu.` },
  { id: 'yBianca', storia: 'mostro', t: 'La bianca', who: ['cencia'], bond: 'capreY', if: () => F('giornoY'), txt: `nivesG n| Come si chiama, la capra bianca?
cencia n| La bianca.
nivesG n| Hai dato un nome a un cervo di mille chili e non alla capra?
cencia n| Bartolomeo non può sentirmi se sbaglio. Lei sì. E se lo ricorda.` },
  { id: 'yDavanti', storia: 'mostro', t: 'Quasi', who: ['ivo', 'cencia'], bond: 'branY', if: () => F('curato'), txt: `cencia n| Lei è quasi una dottoressa. Tu sei quasi un cacciatore. Io sono quasi alta.
ivo n| E Bartolomeo?
cencia n| Lui è tutto intero. Adesso.
ivo f| Quasi.
cencia f| Quasi.` },
);
