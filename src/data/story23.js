// Il mondo dopo, capitolo 4: dialoghi e indizi. ATTENZIONE: è il seguito della storia principale e ne contiene la fine.
// Sotto il fiume lo stesso posto si guarda in due modi: in piedi, da grandi, o in ginocchio, da bambini. V() è il finale «Venti fili».
import { S } from '../state.js';
import { D, F, set } from './story.js';
import { ui } from '../ui.js';
import { CHATS } from './chats.js';
import { visti, scrivi } from './finali.js';
import { chiudi } from './storie.js';

export const PALCHI23 = {};
const palco = (C, id) => PALCHI23[id](C);
export const NOMI23 = { secondoTn: 'Chi conta' };
export const V = () => S.flags.mondo === 'venti';
export const giu = () => !!S.flags.giuTn;

// ================================================================ Gli indizi: ognuno ha due metà, una da grandi (g) e una da bambini (b)
export const INDIZI = {
  stipite: { t: 'Lo stipite', g: 'Due file di tacche nel legno. Una sale fino alla spalla di un uomo. L\'altra si ferma a un metro da terra.', b: 'Vicino a terra, sotto le due file, ci sono dei segni fatti con un chiodo. Sotto quella che si ferma: I. Sotto l\'altra: II.' },
  cucchiai: { t: 'I due cucchiai', g: 'Due cucchiai di legno, legati con uno spago. Uno è consumato fino al manico. L\'altro è come nuovo.', b: 'Sotto il manico c\'è una lettera, scavata col coltello. Quello consumato ha una S. Quello nuovo ha una P.' },
  conta: { t: 'La conta sul muro', g: 'Una filastrocca a carbone, di mano adulta: «Chi arriva dopo conta, chi arriva prima si nasconde».', b: 'Più in basso, storto: «primo a nascere, primo a mangiare, primo a nascondermi». Primo è scritto grande, come si scrive un nome.' },
  coperta: { t: 'La coperta ricamata', g: 'C\'è un nome cucito nell\'angolo. Le tarme se ne sono mangiate due lettere su cinque: P R . . O.', b: 'Dal rovescio si vedono i buchi dell\'ago. Le lettere mancanti ci sono ancora, fatte di niente: una I, e una M.' },
};
export const meta1 = (k, v) => !!S.flags.metaTn?.[k + v], intero = k => meta1(k, 'g') && meta1(k, 'b'), interi = () => Object.keys(INDIZI).filter(intero).length;
const NOTA = {
  stipite: { g: `barcaiolaX n| Ce l'abbiamo tutti, uno stipite così. Mia madre ha smesso quando ho superato lei.
    giudiceX n| Quella corta ha smesso prima.`, b: `doraX n| Uno e due.
    aren n| Sono numeri?
    doraX n| Mah. Se fossero numeri, li metteva in cima.` },
  cucchiai: { g: `arenZ n| Uno dei due non l'ha mai usato nessuno.
    giudiceX t| Lo hanno tenuto lo stesso.`, b: `aren n| S e P. Sale e pepe?
    barcaiolaX n| Sei proprio il figlioccio di un oste.` },
  conta: { g: `giudiceX n| «Chi arriva dopo conta.» È una regola di famiglia. Il più piccolo sta sempre sotto.
    aren n| Lei come lo sa?
    giudiceX n| ...Giurisprudenza.`, b: `doraX n| Lui dice sempre «primo».
    arenZ n| I bambini vogliono sempre essere i primi.
    doraX n| Io no. Io sto *dopo*. Si vede meglio.` },
  coperta: { g: `barcaiolaX n| P, R, qualcosa, qualcosa, O. Pietro no. Prato?
    aren n| Chi chiama un figlio Prato?`, b: `| Aren ci passa sopra il dito, al buio. Certi nomi si leggono meglio così.` },
};
export const indizio = k => async C => {
  const v = giu() ? 'b' : 'g', nuovo = !meta1(k, v); await D(C, `| ${INDIZI[k][v]}`); if (!nuovo) return; const era = intero(k); (S.flags.metaTn ||= {})[k + v] = 1; await D(C, NOTA[k][v]);
  if (intero(k) && !era) { C.sfx('ok'); ui.toast(`Indizio completo: <b>${INDIZI[k].t}</b>`); } else await D(C, giu() ? `aren n| Magari da in piedi si legge altro.` : `doraX n| Da qui sotto si vede un'altra cosa. Vieni giù.`);
};
export const meta = () => F('sannoTn') ? 'Vai alla tenda, in fondo alla sala' : S.map === 'dormitorioTn' || S.map === 'castelloTn' ? 'Abbassati, e guarda chi c\'è' : S.map === 'ripostiglioTn' || S.map === 'boscoTn' ? F('tesoroTn') ? 'La voce viene dalla stanza accanto. Raggiungi l\'uscita in basso' : 'Trova la strada fra i cappotti. Se non passi in piedi, abbassati' : F('mareVisto') ? 'Attraversa la cantina. In piedi e in ginocchio le strade sono diverse' : 'Tocca «Giù» per guardare come guarda Dora';

// ================================================================ 1. La porta alta un metro
export async function inizio(C) {
  await C.card('Il mondo dopo', 'Capitolo quattro. Tana', 4200); await palco(C, 'porta'); C.music('brina'); await C.fade(0, 1500);
  if (!visti().dopo3) await D(C, `| Il fiume di Ponteluce si è alzato in piedi, per lasciar posto a un'udienza. Un terzo Aren, coi capelli mezzi bianchi, voleva togliere quattro persone dal mondo. Alla fine è rimasto a cena.
    | Ma il conto, rifatto a mano, dice che nel mondo non c'è nessuno di troppo. Ne manca uno. Il primo.`);
  await D(C, `| Il fiume ha cominciato a sedersi.
    | Lo fa come i vecchi: piano, reggendosi da qualche parte. Un palmo d'acqua è già tornato al suo posto.
    | Nel pilone del ponte c'è una porticina aperta. È alta un metro. Dentro, una scala. In fondo alla scala, una voce.
    voce n| Posso uscire, adesso?
    doraX f| SÌ!
    @wait 700
    voce n| Tu non conti. Cioè. Conti benissimo, ti ho sentita. Ma non sei tu quella che *conta*.
    @emote doraX ?
    doraX n| E chi è?
    voce n| Non me lo ricordo. È passato un po'.
    arenZ n| Quanto, un po'?
    voce n| Ho finito i numeri che sapevo. Allora ne ho fatti degli altri.
    @shake .5 ; sfx quake`);
  C.spawn('barcaiolaX', 30, 12.6, 'right'); await D(C, `@walk barcaiolaX 32.4 11.8 90
    barcaiolaX a| Tutti fuori! Il fiume si siede, e quando si siede non guarda chi c'è sotto!
    arenX2 d| C'è un bambino, là dentro.
    barcaiolaX n| ...E allora che ci fate ancora qui sopra?
    | Dora è già entrata. È l'unica che non ha dovuto chinare la testa.
    aren s| Dora!
    @sparisci doraX
    arenX2 d| Vai. La porta la tengo io.
    aren n| Se ti arriva l'acqua addosso...
    arenX2 g| Ho tenuto chiuso un mondo intero per farle finire di contare. Una porta la so tenere aperta.
    @wait 400
    arenX2 n| E poi, se scendono tutti gli Aren, qui sopra non ne resta neanche uno. Il Registro ci rimane male.
    | Il giudice guarda la scala. Non si è mosso, da quando la porta si è aperta. Ha il cappello in mano e i capelli per aria.
    aren n| Eccellenza. Lei può restare.
    @wait 800
    giudiceX n| No. Credo proprio di no.`);
  await C.fade(1, 900); C.sfx('door'); await palco(C, 'scala'); C.music('miniera'); await C.fade(0, 1200);
  await D(C, `| Gli scalini sono bassi. Li hanno fatti per gambe corte. Il giudice li conta sottovoce, uno per uno, con la mano sul muro.
    giudiceX n| ...Tredici. Quattordici. Quindici. Diciassette.
    doraX n| Ne hai saltato uno.
    giudiceX n| La corte conta come le pare.
    @wait 500
    | In fondo c'è una cantina. Sedie rotte, armadi senza porte, secchi, coperte. Tutto ammucchiato contro il muro di là, fino al soffitto. C'è odore di chiuso e, non si capisce perché, di pane.
    barcaiolaX n| Qui sopra ci passo da vent'anni. Vent'anni, e avevo una casa sotto la barca.
    aren d| C'è qualcuno?
    @wait 700
    voce n| No.
    @emote doraX !
    doraX r| Ha detto no!
    aren n| Dove sei?
    voce n| Non te lo dico. Se te lo dico non vale.
    arenZ n| Vale per che cosa?
    voce n| Sono *nascosto*. Mi trova chi contava, e poi esco. Sono le regole. Però se volete potete venire più vicino. Non viene mai nessuno più vicino.
    | Aren cerca un passaggio. Il mucchio di mobili chiude la stanza da una parete all'altra.
    aren n| Di qui non si passa.
    doraX n| Ma sì che si passa! C'è il mare.
    barcaiolaX n| Il mare.
    doraX n| Coi cuscini. Tu guardi da troppo alto.
    @wait 400
    | Dora si mette in ginocchio, e guarda la stanza con la testa di lato. Poi batte con la mano sul pavimento, accanto a sé.
    doraX n| Giù.`);
  set('saTn'); C.obj(meta());
}

// ================================================================ 2. La prima volta in ginocchio
export async function primaVolta(C) {
  C.music('sogno'); set('mareVisto'); await D(C, `| Aren si inginocchia. Gli scrocchia un ginocchio. Poi guarda.
    @wait 700
    | Il pavimento è acqua. Non *sembra* acqua: è acqua, larga e blu, con le onde. Le vecchie coperte sono isole. I cuscini, in fila, sono una strada. Il soffitto è talmente alto che ci passano le nuvole.
    aren s| ...Ma è enorme.
    barcaiolaX s| C'è la *marea*.
    arenZ n| Me n'ero dimenticato. Che da qui sotto le cose fossero così.
    | Il giudice si è inginocchiato per ultimo, tenendosi la schiena. Non dice niente. Sta guardando una cassetta di legno rovesciata, in mezzo alle onde.
    giudiceX t| Quella è una nave.
    doraX n| Certo che è una nave.
    voce s| Vedete anche voi? Gli altri grandi non vedono mai!
    voce n| Attenti al gatto, però.
    aren n| Che gatto?
    @sfx quake
    | Da sotto un'isola esce una cosa grigia, soffice, grossa come un vitello. È fatta di polvere. In bocca ha la sciarpa rossa di Dora.
    doraX a| EHI!
    voce n| Quello. Ruba. Poi nasconde tutto sotto il letto e non se lo ricorda più.`);
  await C.battle('gattoTn'); C.heal(); await D(C, `doraX n| È tutta pelosa.
    barcaiolaX n| Si lava. Tutto si lava. Meno il fiume.
    voce f| Siete bravi! Io ci ho messo cento anni a imparare a sgridarlo.
    @wait 500
    aren n| Come, *cento* anni?
    voce n| Più o meno. Quando si alza la testa, le cose tornano piccole. Se vi serve una sedia, alzatevi. Se vi serve un'isola, venite giù.`);
  C.obj(meta());
}
export const grata = async C => { const n = S.met.grataTn || 0; S.met.grataTn = n + 1; await D(C, [`| Nel muro c'è una grata. Dall'altra parte, qualcuno respira col naso tappato.
    aren n| Come ti chiami?
    voce n| Boh.
    aren n| Non lo sai?
    voce n| Se nessuno ti chiama, il nome a che serve? Prima lo tenevo sulla lingua. Poi un giorno ho starnutito.
    voce n| Mi pare che c'entrasse con la minestra. Lo gridavano quando era pronta.`, `voce n| È ancora inverno, su?
    aren n| È ottobre.
    voce n| Ah. Allora non se n'è accorto nessuno. Se era ancora inverno, voleva dire che mi stavano cercando.`, `voce n| Non spiate. Le grate non valgono.`][Math.min(n, 2)]); };

// ================================================================ 3. Il ripostiglio, che è un bosco
export async function cappotti(C) {
  set('cappottiVisti'); C.music('ninna'); await D(C, `| La stanza accanto è un ripostiglio. Una fila di cappotti appesi, poi un'altra, poi un'altra. Cappotti di ogni taglia e di ogni secolo, stretti stretti, che non lasciano passare neanche un braccio.
    barcaiolaX n| Chi si tiene tutti questi cappotti?
    voce n| Li lasciano quelli che dormono.
    @emote aren ?
    aren n| Quelli che... Chi è che dorme?
    voce n| Shh. Appunto.
    @wait 500
    arenZ n| Chi contava, quando ti sei nascosto? Prova a pensarci. Era grande?
    voce n| Piccolo. Più piccolo di me. Per questo contava lui: chi arriva dopo conta.
    voce f| Contava *malissimo*. Partiva bene, poi si agitava, e saltava sempre il sedici. Io glielo dicevo. E lui: «Fa lo stesso!»
    | Aren ride. Dora ride. Il giudice si è voltato verso il muro, e si sta rimettendo il cappello. Ci mette parecchio.
    doraX n| Era tuo amico?
    voce n| Era mio fratello. È la stessa cosa, però ti tocca anche a cena.`);
  C.obj(meta());
}
export async function bosco(C) {
  set('boscoVisto'); C.music('bosco'); await D(C, `| In ginocchio, i cappotti sono alberi. Le maniche sono rami. In alto, fra i colletti, si vede un pezzetto di cielo.
    voce n| Qui facciamo piano. Di notte gli alberi si abbottonano.
    aren n| Adesso è notte?
    voce n| Qui è sempre un po' notte. Io ho una candela. Finché sta accesa non vengono.
    @wait 600
    | Su un ceppo c'è una candela. È alta un'unghia. Ha l'aria di essere accesa da milleduecento anni, e di averne abbastanza.
    @sfx wind
    arenZ d| Si sta spegnendo.
    voce t| No no no. Quella no. *Per favore.*
    | Fra gli alberi qualcosa si raddrizza. Ha il bavero alzato, un cappello, le spalle larghe. Dentro, non c'è nessuno.
    barcaiolaX d| Dora, la candela! Mettile le mani intorno!
    doraX d| Ce le ho piccole!
    giudiceX d| E noi, signorina, guadagniamo tempo. È il mio mestiere.`);
  await C.battle('candelaTn'); C.heal(); await D(C, `| La fiamma trema, si piega, ci pensa. Poi torna su, dritta.
    doraX n| Ce l'ho fatta. Mi sono scottata solo un po'.
    voce n| ...È rimasta accesa.
    voce t| Di solito, quando si spegne, conto finché non fa giorno. Una volta ci sono voluti ottomila.
    | Nessuno sa che cosa dire. Loredana si toglie lo scialle e lo mette sulle spalle di Dora, così, senza motivo.`);
  C.obj(meta());
}
export async function tesoro(C) {
  if (F('tesoroTn')) return D(C, giu() ? `| Il tesoro di un re. Quarantuno scarpe sinistre, un sacco di neve che non si scioglie, e in cima un minuto, che luccica.` : `| Quarantuno scarpe sinistre, un sacchetto di sale, un orologio fermo, un barattolo con dentro una parola. Tutto in ordine, e spolverato.`);
  set('tesoroTn'); C.music('memoria'); await D(C, `| In fondo al ripostiglio c'è un mucchio di cose, ordinate per grandezza. Aren ci mette un po' a capire che cosa sta guardando.
    aren n| Scarpe.
    barcaiolaX n| Tutte sinistre. Quarantuno. Su, Lina ne ha quarantuno *destre*.
    arenZ n| Un sacchetto di sale. E questo? È un orologio. Segna le undici e cinquantanove.
    aren s| Il minuto prima di mezzogiorno. Quello che mancava. ${visti().dopo1 ? 'Sara l\'ha cercato per un mese.' : 'A Ponteluce, un mese intero, dalle undici e cinquantotto si passava a mezzogiorno.'}
    @wait 600
    voce t| Sono arrabbiati?
    aren n| Sei stato *tu*?
    voce n| Se mando su una cosa, qui sotto resta il buco. E il buco fa freddo. Allora prendevo una cosa di sopra, e ce la mettevo. Una sola. Piccola. Una che ne avevate due.
    arenZ d| Aspetta. Se *mandi su* una cosa?
    voce n| I cucchiai. L'ombrello. La lettera. Le mando a galla dal fiume. Così magari qualcuno dice: «E questo di chi è?» E viene a vedere.
    @wait 800
    | Dora ha smesso di giocare con le scarpe.
    doraX n| Anche me.
    voce n| Tu eri nascosta benissimo. Avevi gli occhi chiusi e contavi. Era tutto spento, da te, e nessuno veniva a prenderti. Ti ho detto: di là c'è una scala.
    doraX t| Mi ricordo una mano.
    voce n| Era la mia. Era un po' sporca.
    @wait 700
    doraX n| Perché non sei salito anche tu?
    voce s| Io? Io sto *giocando*.`);
  C.obj(meta());
}

// ================================================================ 4. Quelli che dormono
export async function sala(C) {
  set('salaVista'); C.music('miniera'); await D(C, `| È la stanza più grande. Il soffitto si perde nel buio. Per terra ci sono coperte, a mucchi. File e file di mucchi, fin dove arriva la luce, e anche dopo.
    barcaiolaX n| Coperte. E basta?
    aren n| Sono... tante.
    | Il giudice ne sfiora una con la punta della scarpa. Il mucchio sospira.
    giudiceX s| Si è *mosso*.
    doraX n| Shh.
    @wait 400
    doraX n| Giù. Piano.`);
  C.obj(meta());
}
export async function dodicimila(C) {
  C.music('memoria'); await D(C, `| In ginocchio la stanza è un castello. Ha le finestre altissime, e dietro le finestre c'è il cielo di prima dell'alba.
    | E sotto ogni coperta c'è qualcuno.
    @wait 900
    | Una donna con le mani sotto la guancia. Un ragazzo con gli stivali. Due vecchi, schiena contro schiena. Un fornaio, ancora bianco di farina: ecco l'odore di pane. Dormono come si dorme da nascosti, rannicchiati e zitti.
    aren s| Chi sono?
    voce n| Ogni tanto, di sopra, si spegneva tutto. Una campana, e poi più niente. E poi ricominciava, ma con altra luce. E quelli di prima restavano lì, al buio, che non sapevano dove andare.
    voce n| Allora io aprivo la porticina. Dicevo: «Vieni, qui c'è posto. Basta non fare rumore».
    @wait 800
    arenZ t| I mondi finiti.
    voce n| Li ho contati tutti, man mano. Per non perderne. Sono undicimilanovecentonovantanove. E io.
    aren s| *Dodicimila.* Non contavi il tempo.
    voce n| Che gusto c'è, a contare il tempo? Quello non si nasconde.
    ${V() ? `aren n| E la ragazza della campana? Una coi capelli chiari, che cantava.
    voce n| Lei veniva a vedere se gli altri erano entrati tutti. Poi restava fuori. Diceva che qualcuno doveva tenere la luce.` : `aren t| C'è... c'è una ragazza coi capelli chiari? Una che cantava.
    @wait 600
    voce t| No. Lei accompagnava gli altri fino alla porta. Poi diceva: «Io no, grazie. Io ho freddo solo se smetto».
    | Aren annuisce. Lo sapeva già. Ha voluto chiederlo lo stesso.`}
    @wait 700
    | Il terzo Aren si è fermato davanti a un mucchio in fondo alla fila. Da sotto la coperta esce un piede, enorme, con un calzino rammendato male. Qualcuno, là sotto, russa.
    @emote arenZ !
    arenZ t| Questo russare...
    aren n| Aren?
    arenZ c| Niente. No. Niente. Lasciamolo dormire.
    | Ma si toglie la sciarpa, e la mette sul piede.`);
  set('sannoTn'); C.obj(meta());
}
const DORME = [`| Sotto questa coperta dormono in tre, incastrati come cucchiai. Uno parla nel sonno. Dice: «Ancora cinque minuti».`, `| Una vecchia con un gomitolo in mano. Il filo esce dalla coperta e va a quella accanto. E poi a quella dopo.`, `| Un soldato. Si è tolto l'elmo e ci ha messo dentro un gattino. Dormono tutti e due.`, `| Una bambina con le trecce. Ha scritto sulla mano, a penna: «svegliatemi se succede qualcosa».`];
export const dorme = i => async C => D(C, giu() ? DORME[i % 4] : `| Un mucchio di coperte. Se ci si china bene, si sente respirare.`);

// ================================================================ 5. La tenda, e chi contava
export async function tenda(C) {
  if (!F('sannoTn')) return D(C, `| Una tenda, in fondo alla sala. Spuntano due piedi scalzi.
    voce n| Non ci sono.`);
  await palco(C, 'tenda'); C.music('ninna'); await C.fade(0, 700); await D(C, `| In fondo alla sala c'è una tenda. Sotto la tenda, due piedi scalzi.
    | È il peggior nascondiglio del mondo.
    doraX n| Io ti vedo i piedi.
    voce n| Non vale. Non contavi tu.
    aren n| Sei stanco?
    @wait 700
    voce t| Un po'.
    aren n| Puoi uscire. Te lo dico io che puoi.
    voce n| E poi lui arriva, e non mi trova. E ci rimane male. No. Io aspetto. Ha detto «arrivo». Me l'ha *gridato*. L'ho sentito.
    @wait 900
    | Nessuno si muove. Poi, in fondo al gruppo, qualcosa cade per terra. È un cappello alto, nero.
    giudiceX c| Era una giornata di neve.
    @emote aren ?
    aren n| Eccellenza?
    giudiceX t| Non è agli atti. Non l'ho mai messo agli atti. In milleduecento anni ho scritto solo: «un bambino che non si trova». Ho scritto *che non si trova*. Come se lo avessimo cercato bene.
    giudiceX t| Voi mi avete fatto vedere le vostre notti. L'oste, il medico, lui. Io stavo seduto lassù, e scrivevo.
    @wait 600
    giudiceX d| Venga, signor Solvane. Tocca al giudice.`);
  await C.fade(1, 900); return 'neve';
}
// Il ricordo del giudice: si gioca chi conta
export const CERCA = { legnaia: `| Dietro la legnaia non c'è nessuno. C'è la neve, liscia, senza un'orma.
    secondoTn n| Qui no.`, barile: `| Il barile è vuoto. Dentro c'è un po' di ghiaccio, con la forma del fondo.
    secondoTn n| Neanche qui. È troppo bravo.` };
export async function neve(C) {
  S.flags.cercaTn = {}; C.music('brina'); await C.fade(0, 1200); await D(C, `| Il primo inverno. Otto case, un ponte non ancora finito. Nevica da quattro giorni.
    | Un bambino di cinque anni sta con la faccia contro un palo. Ha i geloni alle mani e un cappello troppo grande. Sta contando.
    secondoTn d| Dodici! Tredici! Quattordici! Quindici!`);
  const r = await C.choose('Dopo quindici che cosa viene?', ['«Diciassette!»', '«Ehm...»']); C.scene();
  await D(C, `${r ? `secondoTn n| Ehm.
    | Ci pensa. Fa freddo per pensare.
    ` : ''}secondoTn f| Diciassette! Diciotto! Diciannove! Venti! ARRIVO!
    | Lo grida forte. Dal ponte, sotto la neve, si sente una risatina. Poi più niente.`); C.obj('Cerca chi si è nascosto');
}
export const cerca = k => async C => { (S.flags.cercaTn ||= {})[k] = 1; await D(C, CERCA[k]); if (S.flags.cercaTn.legnaia && S.flags.cercaTn.barile && !S.flags.freddoTn) { S.flags.freddoTn = 1; await D(C, `| Le mani non le sente più. Dalla finestra di casa viene una luce gialla, e un odore di minestra.
    secondoTn t| ...Ho freddo.`); C.obj('Il ponte. O la casa'); } };
export const pilone = async C => {
  await D(C, `| Le orme vanno al ponte. Sono piccole, e sono fresche. Si fermano davanti a un buco nel pilone, dove i muratori tengono le coperte.
    secondoTn n| ...
    | È buio, là dentro. Lui ha cinque anni, e del buio ha paura. Non l'ha mai detto a nessuno. Suo fratello lo sa. Forse si è nascosto lì per quello: per vincere.
    secondoTn t| Non vale. Lì non vale.`);
};
export async function casa(C) {
  if (!S.flags.freddoTn) return D(C, `| La porta di casa. Dentro c'è la stufa accesa.
    secondoTn d| No! Prima lo trovo.`);
  await D(C, `| La porta di casa. È calda anche da fuori.
    secondoTn n| Un momento solo.
    | Si volta verso il ponte, e fa una promessa al buio, con le mani a imbuto.
    secondoTn d| TORNO SUBITO!
    @sfx door`); await C.fade(1, 1000); C.music(null); await C.wait(500); await D(C, `| La minestra era buona. La stufa era calda. Lui aveva cinque anni.
    @wait 700
    | Si è addormentato con il cucchiaio in mano.
    @wait 900
    @sfx quake
    | E quella notte il fiume è salito.`);
  return 'dopo';
}
export async function confessa(C) {
  PALCHI23.fuori(C); await palco(C, 'tenda'); C.music('triste'); await C.fade(0, 1000); await D(C, `giudiceX t| L'ho detto dopo tre giorni. Che eravamo due, a giocare. Che lui era ancora là.
    giudiceX t| Hanno cercato per tutto l'inverno. Poi mio padre ha detto: non deve succedere mai più. E hanno costruito una torre. Per contare tutti, ogni sera. Perché non si perdesse più nessuno.
    @wait 700
    aren s| ...Il Telaio. La campana. Tutto quanto.
    giudiceX c| Per una minestra.
    barcaiolaX t| Avevi cinque anni.
    giudiceX n| Sì. E poi ne ho avuti sei. E poi trenta. E ogni anno avrei potuto scriverlo, e ogni anno ho scritto «una porta, chiusa». Mi hanno dato la chiave perché ero l'ultimo che l'aveva visto. Ho detto a tutti che non sapevo che cosa aprisse.
    giudiceX t| Il suo nome non me lo ricordo nemmeno più. Il mio sì. Il mio è rimasto. Mi chiamo Secondo.
    @wait 1000
    | Dietro la tenda non si sente respirare.
    arenZ n| Eccellenza. Dovrebbe finire di contare.
    giudiceX s| Come?
    arenZ n| Lo so com'è, lasciare un conto a metà. Non se ne va da solo.
    | Il vecchio guarda la tenda. Poi, con fatica, appoggia la fronte al muro, e si copre gli occhi con le mani.
    giudiceX t| ...Tredici. Quattordici. Quindici.`);
  let n = 0; while (await C.choose('Dopo quindici che cosa viene?', ['«Diciassette.»', '«Sedici.»']) === 0) { C.scene(); await D(C, n++ ? `giudiceX t| Diciassette...
    voce g| È *fissato*.` : `giudiceX t| Diciassette.
    voce a| E il SEDICI?
    @wait 600
    voce s| ...Oh.`); }
  C.scene(); await D(C, `@wait 500
    giudiceX c| Sedici.
    @wait 1200
    | La tenda si muove.
    voce s| L'hai detto.
    giudiceX t| Diciassette. Diciotto. Diciannove. Venti.
    @wait 600
    giudiceX c| Arrivo.`);
  C.music(null); C.shake(1.2); C.sfx('quake'); await C.wait(400); await D(C, `| E allora la stanza si spegne.
    | Non le candele. La stanza. Il buio scende dal soffitto come una coperta, e si mette fra il vecchio e la tenda. È grande. Ha occhi dappertutto, rotondi, spaventati.
    arenZ d| Che cos'è?
    voce s| È il Buio! È... è mio amico. Mi ha tenuto compagnia. Gli ho insegnato i numeri.
    @wait 400
    voce t| Non vuole che esco. Se esco, resta da solo.
    giudiceX d| Ho avuto paura di lui a cinque anni. Mi è costato un fratello.
    | Raccoglie il cappello. Se lo calca in testa, storto.
    giudiceX a| La corte *respinge*.`);
  C.heal(); await C.battle('buioTn'); C.heal(); await trovato(C);
}

// ================================================================ 6. Trovato
async function trovato(C) {
  await palco(C, 'tendaDopo'); C.music('memoria'); await C.fade(0, 1000);
  await D(C, `| Il Buio è diventato piccolo. Sta in un angolo, grande come un cane, e trema.
    @walk doraX 13.4 9.4 40
    doraX n| Non ce l'abbiamo con te.
    | Il Buio la guarda con undici occhi.
    doraX n| Di sopra c'è un letto. Di Brando. Sotto ci sta un sacco di buio, e non lo usa nessuno.
    @wait 500
    | Il Buio ci pensa. Poi striscia fino a lei, e le si mette dietro, dove di solito sta l'ombra.
    barcaiolaX n| Io non ho visto niente.
    @wait 700
    | Resta la tenda. Restano i due piedi.
    | Il giudice è lì davanti, con la mano tesa. Non riesce ad aprirla. Si volta verso Aren.`);
  const L = [['Lasciar fare a lui. È lui che contava.', 0], ['«Esci quando vuoi. Noi restiamo qui.»', 1]]; if (interi() === 4) L.push(['«Primo. È pronto in tavola.»', 2]);
  const r = L[await C.choose('Che cosa fa Aren?', L.map(q => q[0]))][1]; S.flags.sceltaTn = r; C.scene();
  await D(C, [`| Aren fa un passo indietro. Annuisce.
    @wait 600
    | Il vecchio prende l'orlo della tenda fra due dita. La sposta piano, come si scopre un piatto caldo.
    giudiceX t| ...Trovato.`, `aren n| Esci quando vuoi. Noi restiamo qui.
    | E si siede per terra. Dopo un po' si siede anche il terzo Aren. Poi Loredana, che dice una parola sulle sue ginocchia. Poi il vecchio, per ultimo.
    @wait 1200
    | Nessuno conta. Passa un po' di tempo, e basta.
    voce n| ...Non mi cercate?
    giudiceX t| Ti ho già trovato. Ti aspetto.
    @wait 800
    | La tenda si apre da dentro.`, `aren n| Primo.
    @wait 900
    | Il vecchio alza la testa come se l'avessero colpito.
    giudiceX s| Che cosa ha detto?
    aren n| Era scritto dappertutto. Uno sullo stipite. La P sul cucchiaio. Primo a nascere, primo a mangiare. E la coperta. Lei è Secondo. Lui era il *primo*.
    aren f| Primo! È pronto in tavola!
    @wait 1000
    | Da dietro la tenda viene un rumore piccolissimo, come quando uno trova una cosa che teneva in tasca.
    voce s| ...Sono io.
    voce f| Ero io! Era *quello*, il nome! Ce l'avevo sulla lingua!`][r]);
  C.remove('tendaP'); C.swap('tendaTn', 'tendaTn1'); C.spawn('primoTn', 15, 6.6, 'down', { a: 0, fadeTo: 1 }); S.flags.primoVisto = 1; await C.wait(700); await D(C, `| È un bambino di sette anni. Ha i capelli color cenere, tutti storti, e una tunica di lana troppo grande. Una guancia è sporca. Si stropiccia gli occhi, e guarda il vecchio dal basso in alto.
    primoTn s| Sei diventato *vecchissimo*.
    giudiceX t| Ho fatto tardi.
    @wait 700
    primoTn n| Hai pianto?
    giudiceX t| No.
    primoTn n| Hai il moccio nei baffi.
    @passo primoTn giudiceX 2
    @wait 500
    primoTn n| Era buona, la minestra?
    @wait 900
    giudiceX c| ...Sì.
    primoTn f| Lo sapevo. Quella del giovedì è sempre buona.
    | E gli prende la mano. È la stessa mano di allora, solo che adesso ci stanno dentro tutte e due le sue.
    ${r === 2 ? '' : `doraX n| Scusa. Se tu sei Secondo... lui come si chiama?
    @wait 700
    | Il vecchio apre la bocca. La richiude. In milleduecento anni non ci aveva mai pensato da quella parte.
    giudiceX s| ...Primo.
    primoTn f| Presente!
    `}primoTn n| Allora ho vinto io.
    giudiceX n| A verbale.
    @shake .8 ; sfx quake
    barcaiolaX d| Bello, bellissimo, piangiamo dopo. Il fiume si è seduto. Se non usciamo adesso, usciamo a nuoto.`);
  set('nomeTn'); await sopra(C, r);
}

// ================================================================ 7. Tana libera tutti
async function sopra(C, r) {
  await C.fade(1, 1000); await palco(C, 'sopra'); C.music('speranza'); await C.fade(0, 1300);
  await D(C, `| L'acqua arriva alle ginocchia. La porticina è ancora aperta. L'altro Aren la tiene con la schiena, i denti stretti, e una corda di Loredana intorno alla vita.
    arenX2 a| Con *calma*, mi raccomando!
    aren n| C'è stata una cosa.
    arenX2 s| Quel bambino è...
    primoTn n| Io sono la riga uno.
    registroX s| La riga *uno*?
    | Il Registro è arrivato di corsa, col libro sopra la testa. Lo apre lì, in piedi nel fiume. La prima riga è bianca. Gli trema la penna.
    registroX t| Come si scrive?
    primoTn n| Con la P. Grande.
    @wait 800
    | Lo scrive. L'inchiostro resta.
    registroX c| Il conto torna. Per la prima volta, da sempre, il conto torna.
    @env alba
    | Il sole viene su da dietro il ponte. Primo si ferma sulla soglia. Mette fuori un piede, poi lo tira indietro. Poi lo rimette fuori.
    primoTn s| È tutto *di fuori*.
    ${V() ? `ione f| Ti piace?
    primoTn n| C'è un sacco di posto.` : `teo n| Ti abitui. Io per un po' tenevo una mano sul muro.
    primoTn n| C'è un sacco di posto.`}
    giudiceX n| Andiamo. L'oste ha rimesso su la minestra.
    primoTn n| Aspetta. Prima devo finire.
    aren n| Finire che cosa?
    primoTn n| Il *gioco*. Quando trovano l'ultimo, l'ultimo deve arrivare alla tana, e dirlo. Se no gli altri non lo sanno, che è finita. E restano nascosti.
    @wait 900
    @emote arenZ !
    arenZ s| Gli altri.
    | Primo ha già attraversato l'acqua. Mette la mano aperta sul pilone del ponte. Prende fiato. È un fiato da milleduecento anni.
    primoTn r| TANA! LIBERA! TUTTI!`);
  C.flash(); C.sfx('bell'); C.shake(1); await C.wait(900); await D(C, `| Il grido va giù per la scala. Lo si sente rimbalzare: la cantina, il ripostiglio, la sala grande.
    @wait 1100
    | Silenzio.
    @wait 900
    | Poi, da sotto, uno sbadiglio.
    @wait 600
    | Poi un altro. Poi il rumore di una coperta che cade. Poi di mille coperte che cadono.`);
  C.spawn('brando', 27, 12.6, 'right'); await D(C, `@walk brando 29.6 12 50
    brando n| Ho sentito gridare. La minestra è pronta. Quanti siete?
    | Nessuno gli risponde. Guardano tutti la porticina. Dalla scala viene su una luce, e un rumore di passi. Tanti. In ordine, come chi ha imparato a non spingere.
    primoTn f| Dodicimila!
    @wait 1000
    brando n| Ah.
    @wait 800
    | Brando guarda il mestolo che ha in mano. Guarda la porta. Si rimbocca una manica.
    brando n| Metto su l'acqua.
    @wait 700
    | E dal buio della scala, davanti a tutti, arriva una voce grossa, impastata di sonno, che il terzo Aren conosce meglio della sua.
    @wait 500
    voce a| Chi è che ha preso il *mio* mestolo?`);
  C.music(null); C.emote('arenZ', '!'); C.emote('brando', '!'); await C.wait(1400);
  await C.fade(1, 1000); await C.card('Il mondo dopo', `Fine del capitolo quattro: ${['Trovato', 'Senza contare', 'È pronto in tavola'][r]}`, 4800);
  const v = visti(); v.seguito = { ...v.seguito, mondo: S.flags.mondo, c4: r }; scrivi(v); chiudi('dopo4'); set('finita'); S.obj = ''; C.save(); C.theEnd();
}

// ================================================================ Dialoghi al riposo
CHATS.push(
  { id: 'tGinocchia', storia: 'dopo4', t: 'Le ginocchia', who: ['barcaiolaX', 'giudiceX'], bond: 'nauticoTn', if: () => F('mareVisto'), txt: `barcaiolaX n| Ogni volta che mi abbasso fanno crac. Tutte e due.
giudiceX n| Le mie hanno smesso nel terzo secolo.
barcaiolaX n| Di far male?
giudiceX n| Di avvertire.
barcaiolaX n| Però da giù è bello.
giudiceX n| È bellissimo. Credo sia per questo che gli adulti stanno in piedi. Altrimenti non lavorerebbe più nessuno.` },
  { id: 'tDue', storia: 'dopo4', t: 'Chi conta e chi si nasconde', who: ['arenZ', 'giudiceX'], bond: 'contoTn', if: () => F('cappottiVisti') && !F('sannoTn'), txt: `arenZ n| Lei conta spesso?
giudiceX n| Tutto. Gli scalini, i testimoni, i giorni.
arenZ n| Anch'io. Se conto, non penso.
giudiceX n| E funziona?
arenZ t| No. Ma tiene il tempo.
giudiceX n| ...Vuole un biscotto? Li tengo nella toga. Sono sei. Erano sei.` },
  { id: 'tCalzino', storia: 'dopo4', t: 'Il calzino', who: ['aren', 'arenZ'], bond: 'treUd', if: () => F('sannoTn'), txt: `aren n| Non lo svegli?
arenZ n| E se non mi riconosce?
aren n| Ti riconosce.
arenZ t| Io non ho riconosciuto il tuo.
aren n| Però gli hai messo la sciarpa sul piede.
arenZ n| Aveva freddo. L'ha sempre avuto, a quel piede. Non so come faccio a saperlo.
aren f| Io sì.` },
);
