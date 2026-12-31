// Rotta Malanotte: dialoghi, rotte, storie da raccontare e conseguenze. ATTENZIONE: contiene tutta la trama di questa storia.
// Posizioni, inneschi e abitanti stanno in scene10.js. Formato delle battute: vedi story.js.
// Si gioca anche senza conoscere il gioco: qui non deve comparire niente che ne anticipi la trama, e il segreto del capitano non va mai spiegato.
import { S, addMember, healAll } from '../state.js';
import { D, F, set } from './story.js';
import { ui } from '../ui.js';
import { CHATS } from './chats.js';
import { DUELS } from '../duel.js';
import { chiudi } from './storie.js';
import { rotta as bis } from './bis.js';

export const PALCHI10 = {};
const palco = (C, id) => PALCHI10[id](C);
export const NOMI10 = { tarcisio: 'Tarcisio', nanni: 'Nanni', greta: 'Greta Halm', sassi: 'Cavalier Sassi', dogK: 'Doganiere di Kharsa', dogV: 'Doganiere di Valmora', zefira: 'Donna Zefira', ulisse: 'Ulisse', marfa: 'Marfa', carmela: 'Carmela' };

// ================================================================ La nave: scafo, casse, rotta
export const SCAFO = 6, CASSE = 12;
export const scafo = () => S.flags.scafo ?? SCAFO, casse = () => S.flags.casse ?? CASSE;
export const scafoVa = (C, n) => { S.flags.scafo = Math.max(1, Math.min(SCAFO, scafo() + n)); ui.toast(`Scafo: <b>${scafo()} su ${SCAFO}</b>`); C.sfx(n < 0 ? 'smash' : 'ok'); };
const casseVia = (C, n) => { S.flags.casse = Math.max(0, casse() - n); ui.toast(`Casse di medicine: <b>${casse()} su ${CASSE}</b>`); void C; };
export const SOSTE = {
  mercato: { t: 'Il Mercato delle Nuvole', d: 'Tre palloni, venti banchi, nessuna tassa.' },
  relitto: { t: 'La Santa Pazienza', d: 'Una nave ferma nel cielo da anni. Dentro si vede una luce.' },
  faro: { t: 'Il faro spento', d: 'Uno scoglio che galleggia, un faro in cima. Da stanotte non fa luce.' },
  balena: { t: 'L\'isola che non c\'era', d: 'Verde, tranquilla, segnata su nessuna carta. Ieri non c\'era.' },
};
export const passato = k => (S.flags.rotta || []).includes(k);
export const rotta = (C, k) => { (S.flags.rotta ||= []).push(k); C.sfx('ok'); };

// ================================================================ Le storie del capitano. q: la domanda, vero: com'è andata, v: [scelta, come la racconterà]
export const BALLE = {
  occhio: { t: 'L\'occhio', vero: 'Quando glielo chiedono, prima di rispondere guarda la leva di destra. Un attimo solo.', v: [['Un\'aquila', 'L\'occhio? Un\'aquila. Voleva la fascia, abbiamo trattato.'], ['Un duello', 'L\'occhio? Un duello, all\'alba, per una marchesa. Ho vinto io. Lei no.'], ['Una partita a dadi', 'L\'occhio l\'ho perso ai dadi. L\'altro barava, ma aveva visto tutto.']] },
  leva: { t: 'La leva di destra', vero: 'È inchiodata sotto tre assi. Bice non ha mai chiesto. Lui se n\'è accorto.', v: [['«Fa cadere il pavimento.»', 'A destra c\'è una leva che fa cadere il pavimento. Una volta la tirò mia zia. Una donna curiosa.'], ['«Chiama la pioggia.»', 'A destra c\'è una leva che chiama la pioggia. L\'ho dovuta inchiodare: i contadini facevano la fila.'], ['«È lì per bellezza.»', 'A destra c\'è una leva, ed è lì per bellezza. L\'ho coperta perché ne aveva troppa.']] },
  mercato: { t: 'Il Mercato delle Nuvole', vero: 'Una gara di storie davanti a venti banchi. La giuria era la madre dell\'avversaria.', v: [['«Ho comprato il mercato.»', 'Quel giorno comprai un mercato intero. Lo rivendetti prima di cena, in perdita, per educazione.'], ['«Zefira voleva sposarmi.»', 'La regina delle nuvole voleva sposarmi. Le dissi che ero già impegnato, con una nave.'], ['«Hanno pianto anche i palloni.»', 'Raccontai una storia così triste che si sgonfiarono tre palloni. Atterrarono piangendo.']] },
  relitto: { t: 'La Santa Pazienza', vero: 'Una nave vuota, un diario, un uomo che aveva mandato via i suoi con una scusa.', v: [['«Fantasmi. Quaranta.»', 'E salii su una nave di fantasmi. Quaranta. Cercavano un quarantunesimo per le carte.'], ['«Si pilotava da sola.»', 'E incontrai una nave che si pilotava da sola. Le chiesi la strada. Me la diede sbagliata, apposta.'], ['«Non c\'era nessuno.»', 'E salii su una nave dove non c\'era nessuno. È l\'unica storia che racconto poco.']] },
  faro: { t: 'Il faro', vero: 'Un vecchio aveva finito l\'olio e non lo diceva a nessuno. Ha riacceso la lampada con il rhum.', v: [['«Ho acceso una stella.»', 'Il faro era spento, allora accesi una stella. È ancora lì. Quella un po\' storta.'], ['«Ho bevuto un faro intero.»', 'C\'era un faro che andava a rhum. Fu una notte luminosissima, fino a mezzanotte.'], ['«Il guardiano era più bugiardo di me.»', 'Conobbi un uomo che diceva sempre la verità. Terribile. Non gli credeva nessuno.']] },
  balena: { t: 'L\'isola', vero: 'Era una balena. Le hanno tolto tre arpioni dalla schiena, e lei li ha portati sopra i fulmini.', v: [['«Era una balena.»', 'E atterrammo su una balena. Grande come un paese, con gli alberi. ...No, questa è vera. Perché ridete solo a questa?'], ['«Era un\'isola, e basta.»', 'E atterrammo su un\'isola. Un\'isola normale. Che respirava. Come tutte.'], ['«Ne ho cavalcate tre.»', 'E cavalcai tre balene, una per piede. La terza era per il cappello.']] },
  vedova: { t: 'Il cuore della tempesta', vero: 'Hanno vinto in sei. Tarcisio con un mestolo.', v: [['«L\'ho convinta a parole.»', 'E la tempesta, quella che chiamano la Vedova, la convinsi a parole. Ci mettemmo due giorni. Parlava sempre lei.'], ['«Le ho chiesto di ballare.»', 'E alla Vedova chiesi un ballo. Mi pestò la nave, ma con grazia.'], ['«Ha fatto tutto l\'equipaggio.»', 'E la Vedova la sconfisse il mio equipaggio. Io tenevo il cappello. Lo tenevo benissimo, però.']] },
  gamba: { t: 'La gamba del timone', vero: 'Vinta a carte da un mercante, in un\'osteria del porto. Con due assi dello stesso seme.', v: [['«Me l\'ha regalata un pirata.»', 'Il timone? Ha una gamba. Me la regalò un pirata, disse che a lui bastava l\'altra.'], ['«È cresciuta lì.»', 'Il timone? Ha una gamba. È cresciuta da sola, un aprile. Voleva andare più veloce.'], ['«L\'ho vinta a carte.»', 'Il timone? Ha una gamba. L\'ho vinta a carte. Con il piede.']] },
};
export const detta = k => S.flags.balle?.[k];
async function balla(C, k, chi) {
  const B = BALLE[k], r = await C.choose(chi || 'Un giorno qualcuno lo chiederà. Come la racconterà, il capitano?', B.v.map(q => q[0])); (S.flags.balle ||= {})[k] = r; C.sfx('level'); ui.toast(`Nel registro di bordo: <b>${B.t}</b>`); return r;
}

// ================================================================ Prologo. L'Ancora Asciutta
export async function osteria(C) {
  await C.card('Il porto, terra della Lega', 'Un giovedì. Vento da nord', 3400); await palco(C, 'osteria'); C.music('festa'); await C.fade(0, 1200);
  await D(C, `| All'Ancora Asciutta il vino è cattivo e le storie sono buone. È per le storie che la gente torna.
    dragan r| ...e l'ultimo doganiere mi fa: «Capitano, lei è in arresto!» E io: «Certo. Scendiamo insieme?» Eravamo a duemila metri.
    mercante r| E lui?
    dragan n| Ci sta ancora pensando.
    | Ride tutta la sala. Un ragazzino, seduto per terra, non ride. Guarda la benda.
    bimbo n| E l'occhio come l'ha perso?
    @wait 500 ; face dragan down
    | Il capitano fa girare il bicchiere. È una domanda facile. Ha tante risposte.`);
  const r = await balla(C, 'occhio', 'Il bambino aspetta. Tutta la sala aspetta.');
  await D(C, [`dragan n| Un'aquila. Voleva la fascia. Le ho detto: la fascia no.\nbimbo s| E l'aquila?\ndragan g| Adesso porta la benda anche lei.`, `dragan n| Un duello. All'alba, per una marchesa.\nbimbo n| Era bella?\ndragan n| Non lo so. Avevo il sole contro.`, `dragan n| Ai dadi. Ho puntato l'occhio sul sette.\nbimbo n| E che cosa è uscito?\ndragan g| L'occhio.`][r]);
  await D(C, `@sfx applausi\n| Applausi. Il bambino ci pensa seriamente. A chi ascolta così, il capitano racconterebbe storie fino a Natale.
    bice n| Ieri era un pesce spada.
    | Al tavolo d'angolo una donna con gli occhiali non ha alzato gli occhi dal registro.
    dragan f| Bice, la mia nostroma. Tiene i conti. Io tengo alto il morale.
    bice n| Il morale non si può vendere. Ho provato. Siamo sotto di quattrocento corone, due vele e una stufa.
    @arriva livia 12.4 13 up ; sfx door ; walk livia 12.4 11.4 50
    | La porta sbatte. Entra una ragazza con i capelli pieni di pioggia, un mantello corto e l'aria di chi ha già fatto questa domanda in sei osterie.
    livia n| Chi di voi è il capitano della Malanotte?
    dragan n| Dipende. Lei è una creditrice, una dogana o una zia?
    livia n| Una maestra.
    | Il capitano si toglie i piedi dal tavolo. Non sa bene perché.`);
  await D(C, `livia n| Livia Serrani. Insegno a Treluci.
    dragan n| Mai sentito.
    | L'ha detto subito. Forse un po' troppo subito. Bice alza gli occhi dal registro, poi li riabbassa.
    livia n| Nessuno l'ha mai sentito. È un paese sulla cresta, proprio sul confine. Kharsa dice che siamo di Valmora, Valmora dice che siamo di Kharsa. Così non mandano niente né gli uni né gli altri.
    livia t| C'è la febbre. Undici bambini su undici. Ho comprato dodici casse di medicine con i soldi della scuola, e la strada è sotto tre metri di neve.
    livia d| Da qui a lassù, in volo, è una notte.
    bice n| In volo, in questa stagione, tra qui e lassù c'è la Vedova.
    | La sala smette di fare rumore. Qualcuno tocca il ferro del tavolo.
    livia n| Che cos'è?
    dragan n| Una tempesta. Sempre la stessa. Gira, si riposa, torna. La chiamano così perché...
    bice n| Perché ne lascia.
    livia d| Ho chiesto a sei capitani. Hanno detto no in sei modi. Lei ha un modo nuovo?`);
  const q = await C.choose('Fuori tuona, piano, molto lontano.', ['«Quanto paga?»', '«Undici, ha detto?»', '«Il settimo modo è sì.»']); set('inizioD', q);
  await D(C, [`livia n| Non ho più soldi. Ho quella.`, `livia n| Undici. La più piccola ha quattro anni. Vuole sapere tutto, sempre.\ndragan c| Conosco il tipo.\nlivia n| Non ho di che pagarla. Cioè, sì. Ho quella.`, `bice n| Capitano. Il compenso.\ndragan n| Ah, già. Quanto paga?\nlivia n| Non ho più soldi. Ho quella.`][q]);
  await D(C, `@cam 15.4 7.4 900 fissa
    | Accanto alla stufa c'è una forma di formaggio. È grande come la ruota di un carro. Ha una crosta dorata, con tre stelline incise sopra.
    tarcisio s| MAMMA MIA.
    @arriva tarcisio 7 5.8 right ; walk tarcisio 14 7.4 110
    | Un uomo enorme con il cappello da cuoco attraversa la sala come una palla di cannone, e si ferma a un centimetro dalla crosta.
    tarcisio t| Tre anni di stagionatura. No. Quattro. Sente? Sente che silenzio?
    bice n| Tarcisio. Il cuoco. Anche il cannoniere, ma questa cosa gli dà meno gioia.
    @indietro 700
    livia n| Il paese ne fa una ogni anno e la mette da parte. Mi hanno detto di prenderla, che per una cosa così andava bene.
    dragan n| Da parte per che cosa?
    livia n| Non lo so. Sono lì da due anni. Quando lo chiedo, cambiano discorso.
    @wait 500
    bice n| Capitano. È un formaggio. Contro la Vedova.
    dragan n| È un formaggio ottimo.
    dragan d| Si parte stanotte. Raduna i ragazzi.`);
  C.obj('Raduna l\'equipaggio nell\'osteria: Bice, Gegio, Tarcisio e Nanni'); healAll();
}
export const RADUNO = {
  async bice(C) {
    await D(C, `bice n| Dodici casse, una passeggera, una tempesta. E la stufa di sinistra tossisce.
      dragan n| Tossisce da undici anni.
      bice n| Prima tossiva da asciutta.
      | Chiude il registro, lo lega con uno spago, se lo infila sotto il braccio come un fucile.
      bice n| Lei lo conosceva, quel paese.
      dragan n| Mai sentito, ho detto.
      bice n| Ho sentito che l'ha detto.
      | Non aggiunge altro. È per questo che è la nostroma.`); await C.join('bice', 3);
  },
  async gegio(C) {
    await D(C, `gegio r| Capitano! Le presento Carmela! Domenica ci sposiamo!
      carmela n| Domenica alle dieci. Glielo dica anche lei, capitano. Le dieci.
      gegio n| Le dieci! Che ho detto?
      carmela n| Le undici.
      dragan n| Gegio, stanotte si vola.
      gegio s| Ma domenica...
      dragan n| Oggi è giovedì. Una notte ad andare, una a tornare. Sabato sei qui, con un giorno d'avanzo per avere paura.
      @wait 500
      carmela n| Capitano. Me lo riporta?`);
    const r = await C.choose('Carmela ha le mani sui fianchi, e un mazzo di fiori in ognuna.', ['«Intero.»', '«Puntuale.»', '«Se si perde, fischio tre volte e torna.»']); set('carm', r);
    await D(C, [`carmela n| Anche a pezzi. Ma tutti i pezzi, e per le dieci.`, `carmela r| Questa è la bugia più grossa che ha detto stasera.\n| Però ride. Era quello che serviva.`, `gegio n| Quattro, capitano. Sono quattro i fischi.\ndragan n| Sono tre. Il segnale è tre.\ngegio n| E io che ho detto?`][r]);
    await C.join('gegio', 3);
  },
  async tarcisio(C) {
    await D(C, `| Tarcisio non si è mosso. Ha appoggiato un orecchio al formaggio.
      dragan n| Tarcisio, si parte.
      tarcisio n| Lui viene?
      dragan n| Viene. È il compenso.
      tarcisio n| Allora dorme in cucina con me. In stiva c'è umido. E niente coltelli finché non lo dico io.
      dragan n| Quando lo dirai?
      tarcisio c| Lo saprà lui.`); set('r_tarcisio');
  },
  async nanni(C) {
    C.pose('nanni', 'sit'); await D(C, `| Il fuochista dorme seduto, con la faccia verso la stufa.
      dragan n| Nanni! NANNI!... No, aspetta. Io non grido.
      | Il capitano batte due volte le nocche sulla ghisa. Il vecchio apre gli occhi di colpo.
      nanni n| Questa stufa ha il tiraggio sporco.
      dragan n| Si parte.
      nanni n| Eh?
      | Nanni non sente niente e nessuno, dallo scoppio di una caldaia. Però le stufe le sente. Dice che la gente parla meno chiaro.
      | Il capitano disegna una nave nella cenere. Poi una nuvola. Poi ci ripensa, e fa la nuvola molto più grande.
      nanni n| Ah. La signora.
      @pose nanni -
      | Si alza, si infila i guanti, e dà una pacca alla stufa, come a un cane che resta a casa.`); set('r_nanni');
  },
};
export const pronti = () => S.roster.bice && S.roster.gegio && F('r_tarcisio') && F('r_nanni');
export async function dogane(C) {
  await palco(C, 'dogane'); C.music('teatro'); await C.fade(0, 600);
  await D(C, `livia n| Siete... tutti qui? Io pensavo a un equipaggio.
    dragan n| È questo.
    livia n| Sono quattro persone.
    bice n| Contiamo doppio. Io lo faccio di mestiere.
    @arriva greta 12.6 13 up ; arriva sassi 11.6 13.4 up ; sfx door
    @walk greta 13.4 11.2 60 ; walk sassi 10.4 11.6 60 ; music lama
    greta n| In nome della Dogana Imperiale di Kharsa!
    sassi n| In nome della Regia Dogana di Valmora!
    | Si guardano. Hanno parlato insieme. Non è la prima volta, e a tutti e due dà lo stesso fastidio.
    greta n| Ispettrice Greta Halm. C'ero prima io.
    sassi f| Cavalier Pompilio Sassi. Prego, signorina, dopo di lei. Purché si sappia che è una cortesia.
    dragan f| Le mie due dogane preferite! Bice, un tavolo per due.
    greta n| Dodici casse di medicinali, dirette a Treluci. Treluci non è territorio di Kharsa. Dunque è esportazione clandestina.
    sassi n| Treluci non è territorio di Valmora. Dunque è... la stessa cosa, ma detta con più garbo.
    livia a| Se non è vostro e non è suo, allora di chi è?
    @wait 500
    greta n| Di nessuno.
    livia a| Ci vivono in centosei!
    sassi t| Ecco, signorina, questo complica molto il modulo.
    greta n| Le casse sono sequestrate. Le mie, a sinistra. Le sue, a destra.
    bice n| Sono sul molo, già caricate. Dovreste salire a bordo.
    dragan n| E per salire a bordo bisogna uscire da quella porta.
    tarcisio n| E davanti alla porta ci sono io.
    | Qualcuno rovescia un tavolo. Nessuno saprà mai chi. Bice lo mette in conto alle dogane.`);
  if (!S.roster.livia) await C.join('livia', 3); healAll(); await C.battle('osteD');
  await D(C, `sassi s| Io la multo, capitano! Io la multo in triplice copia!
    greta n| Vi raggiungeremo. Ho una nave.
    sassi n| Anch'io ho una nave! Più bella!
    dragan n| Allora ci vediamo lassù. Portate un ombrello. Uno solo, così vi abituate.`);
  await C.fade(1, 700); await salpa(C);
}
async function salpa(C) {
  await C.card('Rotta Malanotte', 'Tramonto. Due stufe accese, più o meno', 3600); await palco(C, 'salpa'); C.music('malanotte'); await C.fade(0, 1400);
  await D(C, `| La Malanotte non è una bella nave. È rattoppata, storta, e quando sale fa il rumore di un armadio trascinato per le scale. Poi il porto diventa piccolo, il mare diventa una cosa sola con il cielo, e nessuno ci pensa più.
    livia s| Stiamo volando.
    gegio f| Quasi! Tira a sinistra. Ma se uno lo sa, basta voler andare un po' più a destra.
    dragan n| Signorina, le presento la nave. Quella è la stufa di destra. Se si spegne la destra, giriamo a sinistra.
    livia n| E se si spegne la sinistra?
    dragan g| Cantiamo.
    livia n| ...È una procedura?
    bice n| È l'unica che abbiamo scritto.
    @cam 5 11 1100 ; wait 400
    livia n| E quella leva? Quella inchiodata, a destra?
    | Tre assi, sei chiodi. Sotto spunta un pomello rosso. Per un momento si sente solo il vento.`);
  const r = await balla(C, 'leva', 'Bice sta controllando una cima. La sta controllando da un po\'.');
  await D(C, [`livia s| Il pavimento?!\ndragan n| Per questo non si tocca. Ci stiamo sopra.\nbice n| La settimana scorsa era il soffitto.`, `livia n| Allora perché non la tira al contrario, e la fa smettere?\n@wait 400\ndragan n| ...Le sue domande sono molto migliori della media.`, `livia n| Con tre assi sopra?\ndragan n| La bellezza va protetta.`][r]);
  await D(C, `@indietro 800
    | Ha riso prima lui. Livia insegna da due anni, e quando un bambino ride prima degli altri, di solito ha rotto qualcosa. Non dice niente.
    gegio s| Capitano. A prua.
    @cam 29 8 1200 ; sfx wind ; wait 500
    | L'orizzonte, davanti, è finito. Al suo posto c'è un muro nero, alto fino in cima. Dentro, ogni tanto, si accende una luce. Senza rumore.
    livia n| Quella è...
    bice n| Buonasera, signora.
    @sfx wind ; shake .5
    gegio s| E quelle?
    | Dalle nuvole si stacca una manciata di ali. Vengono avanti contro il vento, che per le ali non è normale.
    dragan d| Alaseghe di burrasca. Mangiano le vele. Tarcisio, i coperchi!`);
  await C.battle('voloD1');
  await D(C, `@indietro 500
    tarcisio d| Mi hanno rubato un mestolo.
    bice n| Segnato.
    dragan n| Allora, signorina. La Vedova gira, e per attraversarla bisogna entrare dove respira. Ci si arriva per due strade, tutte e due pessime. Bice?
    bice n| La carta è sul tavolo, accanto al timone. Decide lei, come sempre. E poi dirà che l'ha deciso il vento, come sempre.
    dragan f| Undici anni. Mi conosce come le sue tasche.
    bice n| Le mie tasche sono in ordine.`);
  S.flags.scafo = SCAFO; S.flags.casse = CASSE; S.flags.sosta = 1; set('salpa'); healAll(); C.obj('Parla con l\'equipaggio, poi scegli la rotta sulla carta');
}

// ---------------------------------------------------------------- La carta
export async function carta(C) {
  const n = S.flags.sosta, L = n === 1 ? ['mercato', 'relitto'] : ['faro', 'balena'];
  await D(C, n === 1 ? `| Sulla carta, qualcuno ha disegnato la tempesta come una signora con il cappello. A nord del cappello ci sono due segni a matita.` : `gegio n| Due luci, capitano. Cioè, una luce che non c'è e una terra che non c'era.\n| Due segni nuovi, a matita. Oltre, solo il nero.`);
  const r = await C.choose(n === 1 ? 'Dove si passa? L\'altra strada, stanotte, si chiude.' : 'C\'è vento per una deviazione sola.', [...L.map(k => `${SOSTE[k].t}. ${SOSTE[k].d}`), 'Non ancora']); if (r > 1) return null;
  const k = L[r]; rotta(C, k);
  await D(C, { mercato: `dragan n| Al mercato. Lassù si trova tutto. Anche quello che ti hanno rubato la settimana prima.\nbice n| Specialmente quello.`, relitto: `bice n| La Santa Pazienza. È sparita sette anni fa.\ndragan n| Allora è ora che qualcuno vada a vedere perché è in ritardo.`, faro: `dragan n| Un faro spento. O il guardiano dorme, o ha bisogno.\nbice n| O ha finito l'olio.\ndragan n| Nessuno finisce l'olio in un faro, Bice.\n| Quella sera il capitano sbagliò una cosa sola. Era questa.`, balena: `gegio n| Capitano, ieri lì c'era il cielo.\ndragan n| Allora stanotte ci sarà un po' meno affollato.\nlivia n| Non ha senso.\ndragan f| Stia con noi ancora un paio d'ore.` }[k]); if (n === 1) await bis(C);
  return k;
}
// ---------------------------------------------------------------- A bordo: c'è tempo per una cosa sola
export const LAVORI = {
  async bice(C) { await D(C, `| Assi, chiodi, pece. Il capitano regge, Bice batte. Ogni tanto è il contrario, e allora si sente un'esclamazione.\nbice n| Tiene. Non chieda per quanto.`); scafoVa(C, 2); },
  async nanni(C) { await D(C, `| Il capitano spala, Nanni ascolta. Appoggia una mano alla ghisa, piega la testa, toglie una vite, la guarda male, la rimette.\nnanni n| La sinistra dice che è stanca. Le ho detto: anch'io.\n| La fiamma si raddrizza. Per un po' terrà.`); S.flags.stufa = 1 + (S.flags.stufa || 0); ui.toast('La stufa di sinistra <b>tira meglio</b>'); C.sfx('fire'); },
  async tarcisio(C) { await D(C, `tarcisio d| Oggi è il giorno.\n| Prende il coltello lungo. Fa tre giri attorno alla forma. Chiede permesso. Poi taglia due spicchi così sottili che ci si vede attraverso.\ntarcisio t| Mi perdoni. È per la patria.\nlivia n| Quale patria?\ntarcisio n| Quella dello stomaco.`); C.give('spicchioD', 2); },
};

// ================================================================ Prima sosta: il mercato
export async function mercato(C) {
  await palco(C, 'mercato'); C.music('valzer'); await C.fade(0, 1100);
  await D(C, `| Il Mercato delle Nuvole sta sempre nello stesso posto, cioè in giro. Sono tre piattaforme legate fra loro, appese a tanti palloni, e nessuna dogana ha mai capito dove appoggiare il timbro.
    livia s| Vendono... sono scarpe? Sono solo scarpe sinistre.
    gegio n| Le destre stanno sull'altro ponte. Così la gente gira.
    bice n| Ci serve tela per il fiocco e pece per lo scafo. Abbiamo otto corone.
    dragan n| E il mio fascino.
    bice n| Otto corone.
    | In fondo, su un trono di velluto che ha visto tempi migliori e padroni peggiori, siede una donna. Attorno a lei c'è gente seduta per terra, come a teatro.
    dragan n| Donna Zefira. Il mercato è suo. Tela e pece le ha lei. E racconta storie.
    livia n| Come lei.
    dragan c| No. Bene.`); set('arrivoM'); C.obj('Raggiungi Donna Zefira, in fondo al mercato'); healAll();
}
export async function zefira(C) {
  await palco(C, 'zefira'); C.music('valzer'); await C.fade(0, 600);
  await D(C, `zefira r| Dragan! Vecchio imbroglione! Mi devi ancora un pappagallo.
    dragan f| Te l'ho mandato.
    zefira n| Mi hai mandato un piccione dipinto. Cantava bene, però.
    dragan n| Ho bisogno di tela e di pece, Zefira. E ho otto corone.
    zefira n| Le corone le ho già. Mi mancano le storie. Qui sopra ci conosciamo tutti, e le abbiamo sentite tutte.
    @pose zefira -
    | Si alza. La gente per terra si dà di gomito.
    zefira d| Una gara, come una volta. Chi racconta meglio vince. Se vinci, ti riparo la nave. Se perdi, mi tieni il mercato per un anno.
    bice n| Capitano, no.
    dragan n| Bice, ha mai visto qualcuno raccontarla più grossa di me?
    bice n| No. È questo che mi preoccupa.
    livia n| Chi fa da giuria?
    zefira f| Mia madre. È imparziale: non le piaccio.`);
  const w = await C.duel('storieD'); C.music('valzer'); set('gara', w === 'win' ? 'vinta' : 'persa');
  await D(C, w === 'win' ? `| Silenzio. Poi la madre di Donna Zefira, dal suo banco di cipolle, si soffia il naso.
    zefira s| Mamma?!
    zefira r| E va bene! Tela, pece e due uomini che sappiano usarle!` : `| La madre di Donna Zefira indica la figlia, senza entusiasmo.
    dragan n| Ho perso.
    zefira n| Hai perso. Un anno al mercato.
    livia d| Mi scusi. Io non so raccontare storie. Però ci sono undici bambini con la febbre, e la nave ci serve stanotte.
    @wait 600
    | La madre di Donna Zefira si soffia il naso.
    zefira n| Questa era vera?
    livia n| Io non so dirne altre.
    zefira t| ...Non vale. Vincere così non vale. Tela e pece, sbrigatevi. L'anno me lo deve lui, con gli interessi.`);
  scafoVa(C, SCAFO);
  await D(C, `@arriva dogV 34.4 13.4 up mv ; arriva dogK 36.8 13.6 up mk ; arriva sassi 40.4 13.6 up ; arriva greta 33.4 13.2 up ; sfx door ; music lama
    sassi n| Fermi tutti! In nome di...
    greta n| In nome di...
    sassi n| Prego.
    greta n| No, prego.
    | Il Cavaliere ha un gelato in mano. L'ispettrice ha un cappello nuovo, con il cartellino. Se ne accorgono insieme, e li nascondono insieme.
    zefira n| Signori, qui non c'è dogana. Non c'è nemmeno la terra.
    greta n| Regolamento di Kharsa, comma sei: «ovunque».
    sassi n| Anche il nostro! Che coincidenza. Prendeteli, per cortesia!`);
  await C.battle('mercD'); C.music('valzer');
  await D(C, `zefira r| Era una vita che non mi divertivo così! Dragan, prendi questo. Me l'ha venduto uno che giurava di averlo trovato in volo.
    livia n| È bellissima. Di che uccello è?
    zefira n| Di nessuno. È questo il bello.`); C.give('piumaD');
  await D(C, `bice n| E questa gliela racconterà a tutti.\ndragan n| Naturalmente. Appena decido com'è andata.`); await balla(C, 'mercato');
  await notte(C);
}
// ================================================================ Prima sosta: il relitto
export async function relitto(C) {
  await palco(C, 'relitto'); C.music('cella'); await C.fade(0, 1100);
  await D(C, `| È ferma. È questo che fa impressione: tutto, quassù, si muove, e lei no. Le nuvole la tengono come si tiene un piatto rotto.
    gegio s| Capitano, c'è una luce accesa. Là in fondo, in cabina.
    livia n| Dopo sette anni?
    dragan n| Brava gente. Lasciano la luce per chi arriva tardi.
    bice n| Prendiamo assi e pece, qui non servono più a nessuno. E usciamo prima che le venga voglia di cadere.
    | Si fa il segno che si fa sulle navi degli altri: due dita sul legno, e «permesso».
    dragan n| Permesso.`); set('arrivoR'); C.obj('Raggiungi la cabina illuminata, dall\'altra parte del relitto'); healAll();
}
export async function diarioV(C) {
  await palco(C, 'diarioV'); C.music('triste'); await C.fade(0, 600);
  await D(C, `| La luce era una lampada a olio, con lo stoppino lunghissimo. Qualcuno l'ha caricata perché durasse il più possibile. Accanto c'è un diario di bordo. L'ultima pagina è scritta grande, da uno che aveva tempo.
    livia n| «Giorno quarantuno. Una stufa andata. La nave regge ancora, ma con un uomo solo. In nove, no.»
    livia n| «Ho detto ai ragazzi che la terra era vicina, e che andassero avanti loro con le scialuppe, a cercare il sale. Io li raggiungo.»
    livia t| «Non era vicina. Però ci sono arrivati: ho visto il fuoco sulla spiaggia, con il cannocchiale. Otto ombre. Le ho contate due volte.»
    livia n| «Lascio la lampada accesa, che non si dica che sulla Pazienza si sta al buio.»
    @wait 700
    | Nessuno dice niente. Gegio si è tolto gli occhialoni.
    gegio t| Gli ha mentito.
    bice n| Sì.
    gegio a| Se il capitano mi dicesse una cosa così, io... io mi arrabbierei!
    livia n| Saresti vivo.
    gegio a| Sarei vivo e arrabbiato!`);
  const r = await C.choose('Tutti guardano Dragan. Lui guarda la lampada.', ['«Il sale. Non ci crede nessuno, al sale.»', '«Li ha contati due volte.»', 'Aggiungere olio alla lampada']); set('sale', r);
  await D(C, [`dragan n| Ci vuole una scusa migliore. Una bella grossa, che non lasci il tempo di pensare.\nbice n| Per fare che cosa?\ndragan n| Niente, Bice. Parlo da artigiano.`, `dragan c| Io li avrei contati tre.\n| Poi si schiarisce la voce, e per un po' non racconta niente a nessuno.`, `| C'è un barilotto sotto lo scrittoio. Lui versa piano, senza farne cadere una goccia.\nbice n| Quell'olio ci serviva.\ndragan n| Serve anche qui.`][r]);
  await D(C, `@sfx wind ; shake .7 ; wait 300
    | La lampada trema. Dalle fessure del pavimento sale una luce che non è olio.
    bice d| Anguille. Hanno fatto il nido nella sentina. Fuori!`);
  await C.battle('relD3'); C.music('cella');
  await D(C, `bice n| Assi, pece, dodici chiodi buoni. E uno scrittoio che non prendo.
    gegio n| Perché?
    bice n| È suo.`); scafoVa(C, 2);
  await balla(C, 'relitto', 'Un giorno qualcuno gli chiederà della Santa Pazienza.'); await notte(C);
}

// ================================================================ Il primo muro: la zavorra, la canzone, la gamba
async function notte(C) {
  await C.fade(1, 700); await C.card('Dentro il muro', 'Mezzanotte, forse', 2800); await palco(C, 'notte'); C.music('lama'); await C.fade(0, 800);
  await D(C, `| Non si entra nella Vedova. È lei che chiude la porta.
    @shake .8 ; sfx wind
    gegio a| Non risponde! Il timone non risponde! Capitano, scendiamo!
    bice n| Siamo pesanti. Bisogna buttare qualcosa. Adesso.
    tarcisio s| Il formaggio NO!
    | L'hanno detto in quattro, e nello stesso momento. Il quarto era Nanni, che non sente.`);
  const L = [['I dodici cappelli di scorta del capitano', 'cappelli'], ['Due cannoni su sei', 'cannoni'], ['Tre casse di medicine', 'casse'], ['Le amache e le coperte', 'amache']], r = await C.choose('Il ponte è inclinato come un tetto. Una cosa sola, subito.', L.map(q => q[0])); S.flags.buttato = L[r][1];
  await D(C, [`bice s| Tutti?\ndragan c| Quello da ammiraglio per ultimo.\n| Volano via uno dopo l'altro, come uno stormo di persone importanti. Il capitano li saluta per nome.\nlivia n| Le è costato molto.\ndragan n| Con quello da vescovo ho passato tre frontiere.`, `tarcisio t| Ida e Teresa! No! Avevo appena finito di lucidarle!\n| Scendono senza far rumore. Poi, molto in basso, due tonfi. Da qualche parte un contadino, domattina, avrà parecchie domande.`, `| Livia non dice niente. Le trascina lei fino al parapetto, una per una, e non vuole aiuto.\ndragan n| Ne restano nove.\nlivia n| So fare le sottrazioni.\n@wait 500\nlivia t| Mi scusi. Ha fatto bene. Me lo ripeta fra un'ora.`, `gegio n| E stanotte dove dormiamo?\ndragan n| Perché, avevi in programma di dormire?\n| Le coperte si aprono nel vento come vele piccole. Per un attimo sembrano sapere dove andare.`][r]);
  if (r === 2) casseVia(C, 3);
  await D(C, `| La nave si raddrizza. Un poco. Quanto basta per vedere che cosa la stava tirando giù.
    @sfx slash ; shake .6
    bice d| Sotto la chiglia! Si sono attaccate sotto la chiglia!`);
  await C.battle('notteD'); C.music('lama');
  await D(C, `@sfx smash ; shake 1.1 ; wait 300
    @pose gegio sit
    | Un colpo secco. Gegio finisce seduto per terra, con un pezzo di timone in mano.
    gegio s| Capitano. Si è rotto un raggio.
    @pose gegio -
    bice n| Quello di sinistra. Quello che tiene.
    nanni n| La sinistra si è spenta.
    @wait 400
    | Lo dice come si dice l'ora. Sotto i piedi, la nave comincia piano piano a girare.
    livia s| La stufa di sinistra?! E adesso?
    @wait 500 ; music malanotte
    dragan f| Adesso, signorina, la procedura.
    dragan r| «Vedova bella, non chiudere il conto: chi parte in ritardo arriva al tramonto!»
    bice n| «Vedova bella, tienimi il posto...»
    gegio r| «...arrivo a settembre, magari in agosto!»
    livia s| State cantando davvero.
    bice n| Nanni sente il ritmo dai piedi. Con il ritmo giusto spala alla velocità giusta. Con la velocità giusta la stufa si riaccende.
    livia s| Ma allora ha un senso!
    dragan n| Non lo dica in giro.`);
  const s = await C.choose('Livia ha imparato le parole. Non sa se è una buona notizia.', ['«Più forte, maestra!»', '«Faccia finta che sia la tabellina.»', 'Cantare la parte del pappagallo']); set('canta', s);
  await D(C, [`livia r| «VEDOVA BELLA, NON CHIUDERE IL CONTO!»\n| È stonatissima. È esattamente quello che ci voleva.`, `livia d| «Ve-do-va-bel-la, tie-ni-mi-il-po-sto.» Tutti insieme. Gegio, seduto composto.\n| Per la prima volta in undici anni la cantano a tempo.`, `dragan r| «Cocò! Il posto! Cocò! Agosto!»\nlivia r| C'è anche un pappagallo?\nbice n| C'era un piccione.`][s]);
  await D(C, `@sfx fire ; wait 400
    nanni n| Ecco. S'è svegliata.
    | La nave smette di girare. Resta il raggio rotto.
    bice n| Ci vuole un pezzo di legno robusto, lungo un braccio e mezzo, un po' curvo.
    | Il capitano si illumina. Scende in cabina. Torna su con una gamba di legno.
    livia n| Perché ha una gamba di legno?
    dragan n| Vinta a carte, mercoledì. A un mercante di stracci. Sapevo che mi sarebbe servita.
    bice n| Ha detto: «Bice, abbiamo cenato». E mi ha dato una gamba.
    | Tre giri di corda, un cuneo, una martellata. Al timone della Malanotte adesso c'è un raggio con il tacco.
    gegio f| Risponde! Tira ancora a sinistra, ma... con più eleganza!`);
  set('gambaT'); await balla(C, 'gamba', 'Qualcuno, prima o poi, chiederà di quel timone.');
  scafoVa(C, -1); if (S.flags.stufa !== 1) scafoVa(C, -1); S.flags.stufa = 0; S.flags.sosta = 2; S.flags.lavoro = 0; healAll();
  C.obj('Parla con l\'equipaggio, poi scegli la rotta sulla carta');
}

// ================================================================ Seconda sosta: il faro
export async function faro(C) {
  await palco(C, 'faro'); C.music('memoria'); await C.fade(0, 1100);
  await D(C, `| Uno scoglio, grande come una piazza, galleggia nella pioggia. In cima c'è un faro a righe. È buio.
    livia n| Un faro. In cielo.
    dragan n| Le navi si perdono anche qui. Anzi, qui c'è più posto.
    bice n| Se si accendesse, vedremmo dove finisce il muro. Senza luce entriamo a memoria.
    gegio n| E io ho poca memoria!
    dragan n| Allora andiamo a svegliare il guardiano.`); set('arrivoF'); C.obj('Sali fino al faro, in cima allo scoglio'); healAll();
}
export async function ulisse(C) {
  await palco(C, 'ulisse'); C.music('lume'); await C.fade(0, 700);
  await D(C, `ulisse n| È aperto. È sempre aperto. Non viene mai nessuno.
    dragan f| Capitan Dragan, della Malanotte. Buonasera! La sua luce è spenta.
    ulisse n| Lo so.
    dragan n| ...E?
    ulisse n| E ho finito l'olio. Martedì. Diciannove anni che non salto una notte. Ho scritto per avere altro olio. Il postino passa una volta l'anno. È passato lunedì.
    | È un vecchio con un'incerata gialla. La indossa anche in casa. Sul tavolo c'è un registro spesso come un muro, aperto a oggi. Alla voce «luce» non ha scritto niente. La penna è lì accanto, da quattro giorni.
    livia n| Potevate dirlo a qualcuno.
    ulisse n| A chi?
    @wait 500
    bice n| Olio non ne abbiamo. Quello che c'è serve alle lampade di bordo.
    ulisse n| Qualunque cosa bruci va bene. Purché bruci forte.
    | Lentamente, tutti si voltano verso la fiaschetta del capitano.
    dragan s| No.
    bice n| Quanto ce n'è, a bordo?
    dragan s| È del novantadue!
    bice n| Due barilotti. Sotto la branda. Dietro la tavola che lei crede che io non conosca.`);
  const r = await C.choose('Il vecchio guarda la lampada, non il capitano. Non vuole insistere.', ['«Prendeteli. Ma guardo dall\'altra parte.»', '«Solo se la prima luce la accende lei, Ulisse.»', '«Un bicchiere a testa. Il resto alla lampada.»']); set('rhum', r);
  await D(C, [`| Si gira verso il muro. Si sente il gorgoglio. Lui stringe il cappello.\nlivia n| È stato molto generoso.\ndragan c| Mi dica solo quando è finita.`, `ulisse n| Le mani mi tremano.\ndragan n| Anche a me, guardi. È dal novantadue che gli voglio bene.`, `| Brindano in cinque. Il vecchio tossisce, diventa rosso, poi ride. Dev'essere una cosa che non faceva da un po': si guarda intorno, per capire chi è stato.`][r]);
  await D(C, `@sfx fire ; flash ; wait 300`); C.swap('lampada', 'lampadaD1'); C.env('interno');
  await D(C, `| La lente si accende. La stanza diventa d'oro, e fuori, attraverso la pioggia, parte una strada dritta di luce.
    ulisse f| Eccola. Eccola. Ciao.
    livia n| Ho visto il registro. Avete scritto tutte le navi? In diciannove anni?
    ulisse n| Tutte. Nome, ora, direzione. Io non racconto niente, signorina. Io scrivo quello che passa.
    ulisse n| Per esempio. Dodici anni fa, a febbraio, senza luna. «Due navi, senza lumi, verso la cresta. Un'ora dopo, una torna indietro. Sola. Vola tutta storta, come se le avessero strappato qualcosa.»
    @wait 700
    | La pioggia batte sui vetri. Bice guarda la pagina. Poi guarda il capitano. Poi, con molta attenzione, si pulisce gli occhiali.
    livia n| E l'altra?
    ulisse n| L'altra è tornata dritta.
    dragan n| Ha una bella scrittura, Ulisse.
    ulisse n| Grazie. Lei di che anno è, come capitano?
    dragan n| Io? Io sono recentissimo.
    @sfx quake ; shake .7
    gegio s| Capitano! Fuori! La luce ha svegliato qualcosa!
    ulisse n| Le falene. Succede. Ma queste sono un po' grandi.`);
  await C.battle('faroD3'); C.music('lume'); set('acceso');
  await D(C, `ulisse n| Quando riparte tengo il fascio davanti alla sua prua. Fin dove arrivo.
    dragan n| E poi?
    ulisse n| E poi scrivo che è passato.
    | Prende la penna. Alla voce «luce», finalmente, scrive: «Accesa». Ci pensa, e aggiunge: «Rhum».`); await balla(C, 'faro'); await calma(C);
}
// ================================================================ Seconda sosta: l'isola
export async function balena(C) {
  await palco(C, 'balena'); C.music('bosco'); await C.fade(0, 1100);
  await D(C, `| Un'isola. Erba, alberi, una brezza tiepida. A due miglia da lì c'è la tempesta peggiore del mondo, e qui cantano i grilli.
    gegio f| Capitano, è bellissima! Posso portarci Carmela?
    livia n| Non è sulla carta. Le isole non compaiono.
    dragan n| Le carte le fa gente che sta a casa.
    @wait 400 ; sfx wind
    | Il terreno si alza di mezzo metro. Piano. Poi si abbassa.
    @emote bice !
    bice n| ...Capitano.
    dragan n| L'ho sentito.
    bice n| Sta respirando.
    dragan n| Bice, se lo dice lei che è una persona seria mi preoccupo.
    livia s| Là. Che cosa sono quei pali?
    | Tre aste storte, piantate nell'erba. Attorno a ciascuna, il prato è diventato grigio.`); set('arrivoB'); C.obj('Esamina le tre aste piantate nell\'isola'); healAll();
}
export const arpioni = () => ['arp1', 'arp2', 'arp3'].filter(k => F(k)).length;
export async function arpione(C, k) {
  const n = arpioni(); C.scene();
  await D(C, [`| Non è un palo. È un arpione, più vecchio di Gegio. La punta è sotto l'erba. Molto sotto.
    livia n| Questa non è un'isola.
    gegio n| Che cos'è?
    | Nessuno risponde. Hanno tutti la stessa parola in testa, e nessuno vuole essere il primo a dirla.
    dragan n| Bice, il cavicchio. Gegio, tira quando tiro io. Piano. Come una spina.
    @sfx smash ; shake .5
    | Viene via. Da qualche parte, lontanissimo, sotto, un suono lungo. Non è dolore. È uno che si accorge che non fa più male.`, `| Il secondo ha una targhetta. «Regia Flotta Baleniera». Il Cavaliere ne sarebbe fiero.
    bice n| Tenga ferma la corda. No, ferma vuol dire ferma.
    livia n| Buona. Buona. Ecco, quasi finito. Sei stata bravissima.
    | Lo dice con la voce che usa per le ginocchia sbucciate. Parla al prato. Il prato si calma.
    @sfx smash ; shake .5
    gegio n| Meno due.`, `| L'ultimo è il più grosso. Attorno l'erba è nera, e fredda.
    dragan n| Questo le fa male davvero. Tutti insieme. Uno, due...
    gegio n| Quattro!
    @sfx smash ; shake 1.1 ; wait 300
    | L'arpione esce. E con lui esce anche quello che ci viveva sotto, e che non aveva nessuna voglia di traslocare.
    @music boss`][n]); S.flags[k] = 1; C.W.stage.props = C.W.stage.props.filter(p => p.o?.id !== k); C.sfx('ok');
  if (n < 2) { C.obj(`Togli gli arpioni: ne ${n ? 'manca uno' : 'mancano due'}`); C.save(); return C.end(); }
  await C.battle('balD3'); await C.fade(1, 500); await sguardo(C);
}
async function sguardo(C) {
  await palco(C, 'sguardo'); C.music('speranza'); await C.fade(0, 1000);
  await D(C, `| Il vento cade. I grilli smettono. Dove finiva l'isola, verso est, il muschio si muove.
    @wait 500`); C.swap('occhio', 'occhioD1'); C.sfx('time');
  await D(C, `@wait 900
    | È un occhio. È grande come una porta. Li guarda uno per uno, con calma, come chi ha tempo e non riceve spesso.
    gegio s| È una b...
    bice n| Sì, Gegio.
    gegio s| È una b...
    bice n| Sì.
    | L'occhio si ferma sul capitano. Lui ne ha uno solo, e per una volta gli sembra il numero giusto.`);
  const r = await C.choose('Che cosa si dice a una cosa così?', ['Togliersi il cappello', '«Scusi per i pali. Non erano nostri.»', '«Andiamo dalla stessa parte?»']); set('bal', r);
  await D(C, [`| Se lo toglie. Lei chiude l'occhio e lo riapre. È lo stesso gesto, solo più lento.`, `@wait 700\n| Un soffio caldo passa sull'erba. Sa di mare. Di un mare vero, vecchissimo, che adesso non c'è più.`, `| L'occhio si volta, piano, verso il muro nero. Poi torna su di lui.\ndragan f| Credo di sì.`][r]);
  await D(C, `@sfx wind ; shake .8
    livia s| Ci stiamo muovendo. TUTTO si sta muovendo!
    dragan d| A bordo! Legate la nave! No, slegatela! Bice, che cosa si fa?!
    bice n| Undici anni, e finalmente me lo chiede.
    | L'isola batte la coda. Il cielo si inclina. La Malanotte sale sopra i fulmini, sdraiata su una schiena verde, e per dieci minuti nessuno a bordo dice una parola. Nemmeno lui.
    @wait 900
    livia n| Capitano. Questa non la crederà nessuno.
    dragan t| Lo so.
    livia n| Le dispiace?
    dragan n| È la prima cosa straordinaria che mi succede davvero, e ha il coraggio di essere inverosimile.`); set('salita'); await balla(C, 'balena'); await calma(C);
}

// ================================================================ L'occhio della Vedova
async function calma(C) {
  await C.fade(1, 800); await C.card('L\'occhio', 'Le tre di notte', 3000); set('calma'); await palco(C, 'occhio'); C.music('lume'); await C.fade(0, 1300);
  await D(C, `| ${F('acceso') ? 'Il fascio del faro li ha accompagnati fin qui. Adesso si è spento piano, come chi accompagna fino al cancello.' : 'La schiena verde si è immersa nelle nuvole senza salutare. Quasi. Uno spruzzo, all\'ultimo, ha lavato il ponte e Tarcisio.'}
    | Dentro la Vedova c'è un posto dove non c'è vento. Le nuvole girano tutt'intorno, altissime, e in mezzo si vedono le stelle. Sembra il fondo di un pozzo, visto da chi ci è caduto e non se la prende.
    nanni n| Che silenzio.
    | Tutti si voltano. È strano, detto da lui.
    tarcisio n| Dieci minuti e c'è la zuppa. Chi ha qualcosa da legare, la leghi adesso.`); healAll(); C.obj('Quando sei pronto, vai a mangiare con l\'equipaggio, al calderone');
}
export async function occhio(C) {
  await palco(C, 'occhio'); C.music('lume'); await C.fade(0, 900);
  await D(C, `tarcisio n| Zuppa. Con la crosta dentro. Solo la crosta: lui sta bene.
    livia n| Posso chiederle una cosa, capitano? Da quanto volate insieme?
    bice n| Undici anni. Il capitano aveva una nave e nessuno che ci volesse salire.
    gegio n| Io da tre! Ero salito per rubare il formaggio.
    tarcisio n| E io ero salito per il formaggio.
    livia n| E in undici anni non vi ha mai...
    bice n| Mentito? Tutti i giorni.
    livia n| No. Volevo dire: sgridati. Da stanotte non l'ho mai sentito alzare la voce. Nemmeno prima, con il timone in mano a Gegio.
    @wait 500
    bice n| Mai. In undici anni non l'ha mai fatto.
    gegio n| Una volta gli ho dato fuoco al letto. Ha detto: «Gegio, è caldo».
    livia n| Perché?
    | Il capitano mescola la zuppa. Non c'è niente da mescolare.
    dragan n| Conoscevo uno che gridava benissimo. Lo sentivano tutti, e tutti facevano subito quello che diceva. Anche le cose che non si dovevano fare.
    dragan c| Da allora parlo piano. Così chi mi sente ha il tempo di pensarci.
    @wait 800
    livia n| Questa era vera.
    dragan g| Che brutta parola. Mangi, che si fredda.`);
  const r = await C.choose('Le stelle girano piano, tutte insieme. O forse è la nave.', ['Guardare le stelle con Bice', 'Chiedere a Livia che cosa vede in quel paese', 'Chiedere a Gegio se ha paura di domenica']); set('tregua', r);
  await D(C, [`bice n| Quando compriamo le vele nuove?\ndragan n| Quando abbiamo i soldi.\nbice n| Quando abbiamo i soldi?\ndragan n| Quando abbiamo le vele nuove.\n@wait 500\nbice f| Undici anni fa stavo per scendere al primo porto.\ndragan n| Lo so. Ho cambiato porto.`, `livia n| Il primo giorno ho chiesto chi sapeva leggere. Nessuno. Ho chiesto chi voleva imparare. Undici mani.\nlivia f| E una dodicesima. Era Marfa, la più vecchia del paese. Ha detto: «Io so solo accendere i lumi». Ne accendono tre, ogni notte, in piazza. Dicono che servono a farsi vedere.\n@wait 400\ndragan n| Da chi?\nlivia n| Non me l'hanno mai detto. Lo dicono, e guardano in alto.`, `gegio n| Io? No! ...Sì.\ndragan n| Bene.\ngegio s| Bene?\ndragan n| Chi non ha paura non guarda dove mette i piedi. E Carmela ha dei piedi molto graziosi.\ngegio n| E se dico «quattro» invece di «sì»?\ndragan f| Ti sposa lo stesso. Quattro volte.`][r]);
  await D(C, `@sfx wind ; wait 500
    nanni n| La zuppa trema.
    | È vero. Cerchi piccoli, perfetti, uno dentro l'altro. Poi si spengono le stelle.
    @shake .8 ; music lama ; cam 29 6 1100
    @sfx tuono
    | Dal soffitto dell'occhio scende qualcosa. Prima sembra una nuvola. Poi una gonna. Poi si accende da dentro, e in mezzo c'è un fulmine che non finisce.
    gegio s| La Vedova. La Vedova è... ESISTE?
    dragan n| Dodici anni che le canto le canzoni, e non l'avevo mai vista in faccia.
    livia n| Non ha una faccia!
    dragan n| Allora evitiamo di farglielo notare. Bice?
    bice n| Tutti ai posti.
    @indietro 500`);
  healAll(); await C.battle('vedovaD'); C.music('speranza');
  await D(C, `@sfx vetro\n| La luce si rompe in mille pezzi e ogni pezzo diventa pioggia. Una pioggia normale, che bagna e basta.
    @wait 600
    | Il muro si apre come una tenda. Dall'altra parte c'è una montagna, la neve, la notte pulita. E in cima, piccolissimi, tre lumi in fila.
    livia t| Eccoli. Sono loro. Sono accesi.
    @sfx scricchiolio
    | Il capitano ha tutte e due le mani sul timone. Lo stringe così forte che la gamba di legno scricchiola.
    bice n| Capitano. La rotta è giusta.
    dragan n| Lo so.
    bice n| Allora perché stiamo virando?
    @wait 700
    | Lui guarda le sue mani. È vero. Stava girando. Senza accorgersene, stava tornando indietro.
    dragan c| È il timone. Tira a sinistra.
    | Bice mette una mano sulla ruota, accanto alla sua. Non spinge. La tiene lì finché non si raddrizza.`);
  if (scafo() > 1) scafoVa(C, -1); await balla(C, 'vedova', 'Questa la racconterà di sicuro.'); await C.fade(1, 900); await treluci(C);
}

// ================================================================ Treluci
async function treluci(C) {
  await C.card('Treluci', 'Centosei abitanti. Nessuna bandiera', 3400); await palco(C, 'treluci'); C.music('ninna'); await C.fade(0, 1400);
  await D(C, `| Tutto il paese è in piazza, in ciabatte e cappotto. Nessuno parla. Guardano la nave.
    | Non è lo sguardo di chi vede arrivare un aiuto. È lo sguardo di chi conta le finestre e pensa a dove sono i bambini.
    gegio n| Perché ci guardano così?
    | Il capitano non risponde. È sceso per ultimo. È rimasto con un piede sulla passerella.
    livia f| Sono io! Va tutto bene! Sono io!
    @walk livia 18.6 15.6 70
    marfa s| Livia! Testa dura! Sulla nave sei tornata?!
    @walk marfa 19.8 15 50
    | E allora la piazza respira, tutta insieme.`);
  const n = casse(); await D(C, n === CASSE ? `livia d| Dodici casse! Ci sono tutte! Undici bambini, e una per chi si ammala dopo!\n| Le casse passano di mano in mano, come secchi a un incendio. In un quarto d'ora la scuola odora di menta e di aceto.` : `livia n| Nove casse. Ne abbiamo perse tre.\nmarfa n| E i bambini sono undici.\nlivia n| Ho rifatto i conti in volo, otto volte. Se do le dosi piccole ai più grandi, bastano. Per un pelo. Per un pelo bastano.\ntarcisio n| La zuppa con la crosta, per chi ha la dose piccola. La faccio io. Doppia.`);
  await D(C, `| Verso le cinque, dalla scuola esce una bambina di quattro anni avvolta in una coperta. Punta dritta verso la nave.
    bimba n| Chi l'ha guidata, quella?
    dragan n| Io. Più o meno.
    bimba n| E l'occhio?`);
  const B = BALLE.occhio.v[detta('occhio') ?? 0]; await D(C, `dragan n| ${B[1].replace(/^L'occhio\? /, '')}
    | La bambina ci pensa. Lo guarda. Fa la faccia della sua maestra quando corregge i compiti.
    bimba n| Non è vero.
    dragan s| No?
    bimba f| Però raccontala ancora.`);
  await D(C, `| Poi c'è il vino caldo, e un violino, e Tarcisio che assaggia tutto e piange. E Marfa, che è salita a vedere la nave, e si è fermata davanti al timone.
    marfa n| Capitano.
    dragan f| Signora! Le piace? È legno buono.
    marfa n| Capitano. La gamba era di mio marito.
    @wait 900 ; emote dragan !
    tarcisio s| ...
    gegio s| ...
    bice n| Lo sapevo. Lo sapevo che c'era un padrone.
    dragan s| Signora, io... l'ho vinta... non sapevo che...
    marfa n| L'ho venduta io, in primavera, con la roba vecchia. Vede il tacco? Glielo rifacevo ogni Natale. Ci ha camminato quarant'anni, e non è mai uscito dal paese.
    marfa r| E adesso guida una nave!
    | Ride così tanto che si deve sedere su un barile. Ridono tutti. Per una volta nella vita, il capitano non ha dovuto inventare niente.
    marfa f| La tenga. A lui piacerebbe da morire. Cioè. Ha capito.`);
  set('treluci'); S.flags.stufa = 0; C.obj('Il paese festeggia. Quando vuoi, raggiungi Marfa ai tre lumi'); healAll();
}
export async function lumi(C) {
  await palco(C, 'lumi'); C.music('triste'); await C.fade(0, 900);
  await D(C, `| La festa si sente appena. Marfa versa l'olio nei tre lumi, uno dopo l'altro. Le mani sono vecchie. Il gesto no.
    marfa n| Non balla?
    dragan n| Mi gira a sinistra tutto quanto.
    marfa n| Lo sa perché ne accendiamo tre?
    @wait 500
    dragan n| No.
    marfa n| Dodici anni fa, a febbraio. C'era la guerra, una delle tante. Una notte senza luna sentiamo dei motori. Due navi grosse, senza luci. Avevano degli ordini per noi. Noi non sapevamo nemmeno di essere in guerra.
    marfa n| Gli altri sono scesi in cantina. Io no, perché mio marito era ancora fuori, con la gamba e tutto. E allora ho pensato: almeno ci vedano. Almeno sappiano su chi. E ho acceso i lumi.
    @wait 700
    marfa n| La prima nave ci era proprio sopra. Vedevo un uomo, a destra, alla leva. Un ragazzo. Mi guardava.
    marfa n| Poi si è sentito uno strappo. Di ferro. Si è sentito fin quaggiù, e un grido. E la nave ha girato. Tutta storta. Ed è tornata indietro.
    | L'olio è finito. Lei continua a tenere l'ampolla inclinata.
    dragan n| E la seconda?
    marfa n| La seconda no. Per questo la scuola è nuova.
    @wait 1000
    @sfx wind
    | Il vento passa sulla piazza. Le tre fiamme si piegano, e si rialzano.
    marfa n| Però eravamo in cantina, e siamo centosei. Se la prima non girava, non girava più nessuno.
    marfa n| Da allora, ogni anno facciamo una forma di formaggio e la mettiamo da parte. Per la nave che è tornata indietro. Non è mai venuta a prenderla.
    dragan n| Forse non sa di avere un credito.
    marfa n| Forse sa solo dell'altra. Quella che gli stava dietro.`);
  const r = await C.choose('I tre lumi, da vicino, fanno poca luce. Da lontano dovevano sembrare tantissima.', ['«Conoscevo un ragazzo che ci pensava ogni notte.»', '«Se la incontro, glielo dico.»', 'Tenere fermo il lume, mentre lei lo accende']); set('verita', r);
  await D(C, [`marfa n| E adesso?\ndragan n| Adesso è un vecchio bugiardo. Ma dorme, qualche volta.\nmarfa n| Bene.\n| Non chiede altro. È una donna che sa quando un lume è pieno.`, `marfa n| Glielo dica. Gli dica anche che la crosta non si butta.\ndragan c| Riferirò.`, `| Lui regge il vetro. Lei accosta la fiamma. Per un momento si vedono in faccia, da molto vicino.\n@wait 600\nmarfa n| Ha perso un occhio.\ndragan n| Un'aquila.\nmarfa f| Certo. Un'aquila.`][r]);
  await D(C, `marfa n| Quella di quest'anno l'abbiamo data alla maestra per pagare lei. Mi sembrava uno spreco. Adesso no.
    marfa n| La porti con sé, capitano. E se incontra quella nave, gliela dia.
    @wait 600
    dragan n| Se la incontro.
    | Dietro il pozzo, nell'ombra, c'è una donna con gli occhiali. È venuta a dire che le stufe sono calde. È lì da un po'. Torna indietro piano, attenta a dove mette i piedi, e non lo dirà mai a nessuno.`);
  set('lumiD'); await C.fade(1, 1100); await ritorno(C);
}

// ================================================================ Il ritorno
async function ritorno(C) {
  await C.card('Venerdì', 'Un\'ora prima di sera. La via di casa', 3200); await palco(C, 'ritorno'); C.music('malanotte'); await C.fade(0, 1200);
  await D(C, `gegio r| Domani a casa! Domenica alle undici!
    bice n| Alle dieci.
    livia n| La febbre scende. Marfa sa le dosi meglio di me. Prendo altre medicine giù al porto e risalgo a piedi, quando la strada si apre.
    dragan n| Poteva restare al caldo.
    livia n| E perdermi il matrimonio?
    @sfx smash ; shake .5 ; wait 300
    | Una palla di cannone attraversa la vela maestra, saluta e se ne va dall'altra parte.
    @music lama ; cam 11 5 900
    greta n| MALANOTTE! In nome della Dogana Imperiale!
    @cam 16 15 900
    sassi n| Malanotte, per cortesia! In nome della Regia Dogana!
    @indietro 700
    bice n| Una a sinistra e una a destra.
    dragan n| Hanno passato la Vedova anche loro? Per una multa?
    tarcisio n| Hanno più fegato di quanto pensassi.
    livia a| LE MEDICINE LE ABBIAMO GIÀ CONSEGNATE!
    @wait 400
    greta n| ALLORA È CONTRABBANDO CONSUMATO!
    sassi n| È PEGGIO, SIGNORINA! CI SONO DUE MODULI!`);
  const nv = scafo(), D2 = DUELS.bordateD; D2.pv = [64 + nv * 9, F('buttato') && S.flags.buttato === 'cannoni' ? 135 : 118]; await D(C, nv >= 5 ? `bice n| Lo scafo è buono. Possiamo farli stancare.` : nv >= 3 ? `bice n| Lo scafo tiene. Non chieda miracoli.` : `bice n| Lo scafo è tenuto insieme dalla pece e dalla mia volontà.\ndragan f| Allora siamo in una botte di ferro.`);
  const w = await C.duel('bordateD'); set('bordate', w === 'win' ? 'vinta' : 'persa'); C.music('lama');
  await D(C, w === 'win' ? `| Una virata, una bordata, un'altra virata. Le due navi, per inseguirla, si sono messe una davanti all'altra, e adesso litigano a cannone fermo su chi debba spostarsi.\ndragan r| Così! Restate così! Siete bellissimi!` : `| Le corde tirano da tutte e due le parti. La Malanotte geme, come una coperta troppo corta fra due persone testarde.\nbice n| Lo scafo cede!`);
  if (w !== 'win') scafoVa(C, -2);
  await D(C, `@arriva greta 24 8.4 left ; arriva sassi 24.4 11.6 left ; sfx slash
    @walk greta 19.6 8.8 90 ; walk sassi 20 11.2 90
    greta n| Capitan Dragan. Finalmente.
    sassi n| Finalmente, capitano. Buonasera a tutti.
    dragan f| Vi trovo bene! Il viaggio insieme vi ha fatto...
    greta n| NON abbiamo viaggiato insieme.
    sassi n| Una corda, tutt'al più. Fra le due navi. Per non perdersi. Era una tempesta molto sgarbata.
    greta n| E una coperta.
    sassi n| Una coperta e una corda, sì. Questo non va a verbale.`);
  await C.battle('dogaD'); C.music('lama');
  await D(C, `greta n| Basta. Ritirata. La mia.
    sassi n| Anche la mia. Coincidono.
    @walk greta 24 8.4 80 ; walk sassi 24.4 11.6 80 ; sparisci greta ; sparisci sassi
    gegio r| Se ne vanno! Capitano, se ne vanno!
    @wait 600
    | Se ne vanno davvero. Poi, da lontano, si sentono due voci. Per la prima volta nella storia dei due regni, dicono la stessa cosa.
    greta n| Bordata congiunta. Al mio tre.
    sassi n| Al NOSTRO tre.
    dragan n| ...Si sono messi d'accordo.
    @sfx smash ; flash ; shake 1.6 ; wait 300 ; sfx smash
    @shake 1.6 ; wait 500`); S.flags.scafo = 1;
  await C.fade(1, 400); await conto(C);
}

// ================================================================ Il conto
async function conto(C) {
  await palco(C, 'conto'); C.music('triste'); await C.fade(0, 1000);
  await D(C, `| Dodici buchi. Sei tondi a sinistra, sei quadrati a destra. Il vento ci passa attraverso e fa una nota sola, bassa.
    nanni n| La sinistra è morta.
    gegio n| Si è spenta?
    nanni n| No.
    | Ha i guanti in mano. Nessuno l'aveva mai visto senza.
    dragan f| Allora cantiamo! «Vedova bella...»
    @wait 700
    | Canta da solo per un verso intero. Poi smette.
    bice n| Ho fatto i conti.
    dragan n| Bice, è sera, siamo stanchi...
    bice n| Con una stufa e dodici buchi, la nave regge un'ora con una persona sola. In sei, dieci minuti. E da che parte tira, lo sa.
    @cam 5 9 1000 ; wait 500
    | A sinistra. Giù, nel buio che comincia, tre lumi in fila. Li hanno appena accesi.
    livia s| Cadiamo sul paese.
    bice n| Con le stufe calde e la polvere di quattro cannoni nella stiva.
    @indietro 700
    dragan n| Allora è semplice. Voi prendete le scialuppe. Io resto al timone, la porto un po' più in là, scendo, e vi raggiungo.
    gegio n| No.
    dragan n| ${passato('relitto') ? 'Mi serve anche il sale.\n    bice n| Il sale ce l\'abbiamo.' : 'Gegio, domenica ti sposi.'}
    gegio d| No, capitano. ${passato('relitto') ? 'L\'ho già sentita, questa. L\'ho letta in un diario.' : 'Ci sposiamo domenica prossima. O quella dopo. Siamo in sei e scendiamo in sei.'}
    tarcisio n| Io senza cucina non vado da nessuna parte.
    nanni n| Eh.
    @pose nanni sit
    | Nanni non ha sentito niente. Ha guardato le facce, e si è seduto davanti alla stufa di destra.
    livia d| Ci sarà un altro modo. Ci pensiamo tutti insieme. C'è sempre un altro modo.
    bice n| Undici anni che la seguo, capitano. Se vuole che scenda, me lo deve ordinare. E lei non sa come si fa.
    @wait 800
    | Hanno incrociato le braccia. Tutti. Anche la maestra. Sono le persone più testarde che abbia mai incontrato, e le ha scelte lui, una per una.
    dragan n| ...Va bene. Pensiamoci tutti insieme. Cinque minuti.
    dragan f| Vado a prendere un po' d'aria a prua.`);
  set('contoD'); S.party = ['dragan']; C.W.followers(); C.obj('Dieci minuti. Forse nove'); 
}
export async function lampada(C) {
  const r = await C.choose('Il fiocco è tela vecchia, cerata, asciutta. La lampada di prua è a un palmo.', ['Avvicinare la lampada', 'Non ancora']); if (r) return false;
  C.scene(); C.music(''); await D(C, `@face dragan right
    | La prende per il manico. È calda. La guarda come si guarda una carta, prima di giocarla.
    | Da qualche parte, dietro di lui, Gegio sta spiegando un piano con dentro due barili e un maiale. Nessuno guarda.
    dragan c| Una bella grossa. Che non lasci il tempo di pensare.
    @wait 700 ; sfx fire`); C.swap('fiocco', 'fioccoF'); C.shake(.4); await C.wait(500); await fuoco(C); return true;
}
async function fuoco(C) {
  C.music('fuoco'); await palco(C, 'fuoco'); await C.fade(0, 300);
  await D(C, `gegio s| Il fiocco! IL FIOCCO VA A FUOCO!
    @emote bice ! ; emote livia ! ; emote tarcisio !
    tarcisio s| La polvere! La polvere è sotto!
    dragan a| CALMA!
    @shake .7 ; wait 900
    @sfx tuono
    | Il tuono, al confronto, era timido. La parola rimbalza sulle nuvole e torna indietro.
    | Restano tutti immobili. Hanno sentito cannoni, mostri, tempeste. Questo mai. In undici anni, mai.
    livia s| ...Ha gridato.
    gegio t| Il capitano ha gridato.
    dragan a| ALLE SCIALUPPE! TUTTI! SUBITO!
    | E tutti, subito, fanno quello che dice. Senza pensarci. È proprio così che funziona. Lui lo sapeva.
    @walk gegio 21.6 11.2 110 ; walk tarcisio 23 10.8 110 ; walk nanni 24.4 11 90 ; walk livia 22.4 11.6 110
    @wait 400
    | Una sola non si è mossa. Ha gli occhiali sporchi di fumo. Guarda il fiocco. Poi la lampada, che è ancora in mano al capitano. Senza vetro.
    @wait 1100
    bice n| ...
    dragan n| Bice.
    bice n| Il vento.
    dragan n| Come?
    bice n| È stato il vento. Una scintilla. Lo scrivo così.
    @wait 700
    | Apre il registro. Lo scrive. La penna va dritta. La riga dopo, un po' meno.`);
  const r = await C.choose('Ci sarebbero undici anni di cose da dire, e una scialuppa che dondola.', ['«La mezza paga arriva a fine mese.»', '«Non faccia salire Gegio per primo. Conta male.»', '«Grazie, Beatrice.»']); set('addio', r);
  await D(C, [`bice n| Mezza?\ndragan n| L'altra metà la tengo per il formaggio.\nbice n| Il formaggio lo prendiamo noi.`, `bice n| Lo so. Lo conto io. Lo conto sempre io.\nbice n| E il formaggio lo prendiamo noi.`, `| Nessuno la chiama Beatrice. Lei si toglie gli occhiali, li pulisce, li rimette. Sono più sporchi di prima.\nbice n| Il formaggio lo prendiamo noi.`][r]);
  await D(C, `dragan s| Il mio formaggio?!
    bice d| Tutto. Così dovrà venirselo a prendere.
    @wait 800
    dragan f| ...È un ricatto.
    bice n| È contabilità.
    @walk bice 22.4 10.6 60
    livia n| Capitano! E lei?!
    dragan f| Un capitano non lascia la nave, signorina! E poi ho una zia, da quelle parti! È un secolo che la devo andare a trovare!
    gegio t| Tre fischi, capitano! Se fa tre fischi veniamo!
    dragan r| E tu quanti ne senti, Gegio?!
    gegio t| QUATTRO!
    @sfx wind ; wait 500`); await C.fade(1, 900); await solo(C);
}
async function solo(C) {
  await palco(C, 'solo'); C.music('ninna'); await C.fade(0, 1200);
  await D(C, `| Due scialuppe si allontanano nel tramonto. Una luce su ciascuna. Lui le guarda con il cannocchiale. Conta le teste.
    dragan n| Cinque.
    dragan n| Cinque.
    @wait 500
    dragan n| Cinque.
    | Tre volte. Poi posa il cannocchiale e mette le mani sul timone. Una sulla ruota, l'altra sulla gamba di legno.
    @walk dragan 7.4 9.8 40 ; sfx wind
    | La nave tira a sinistra. Verso i tre lumi. Come dodici anni fa. Come tutte le notti da dodici anni.
    dragan n| Lo so, bella. Lo so. Ma da quella parte siamo già stati.`);
  const r = await C.choose('Il fiocco brucia. Dieci minuti, senza peso. Il timone è durissimo.', ['Girare a destra', 'Girare a destra', 'Girare a destra']); void r;
  await D(C, `@shake .7 ; sfx smash ; wait 400
    @sfx scricchiolio
    | La gamba scricchiola. Tiene. Quarant'anni in salita, è abituata.
    dragan d| Vedova bella, non chiudere il conto...
    @shake .5
    dragan d| ...chi parte in ritardo arriva al tramonto...
    | La cresta passa sotto la chiglia, così vicina che si sentono i pini grattare. A sinistra, i tre lumi scivolano via. Piccoli. Fermi. Accesi.
    @wait 700
    dragan c| ...Vedova bella, tienimi il posto...
    | Dall'altra parte della montagna non c'è nessun paese. Ci sono solo neve, e bosco, e buio, e una stufa che fa un ultimo colpo di tosse.
    @wait 600
    nanni n| Eh.
    | No. Non è Nanni. È solo il vento, che fa la stessa voce.
    dragan f| Arrivo a settembre. Magari in agosto.
    @sfx quake ; shake 1.6 ; flash`); await C.fade(1, 500); C.sfx('smash'); await C.wait(900); await nozze(C);
}
async function nozze(C) {
  await C.card('Domenica', 'Le dieci. Le undici. Le dieci e mezza', 3400); await palco(C, 'nozze'); C.music('festa'); await C.fade(0, 1200);
  await D(C, `| All'Ancora Asciutta si balla. Gegio ha detto di sì quattro volte. Carmela una, ma si è sentita meglio.
    | In fondo alla tavola c'è una sedia vuota. Davanti, un bicchiere pieno. Nessuno ha detto niente: ognuno, passando, l'ha riempito ancora un po', e adesso trabocca.
    tarcisio n| Lo tagliamo?
    | Tutti guardano la forma. Tre stelline sulla crosta.
    bice n| Metà.
    tarcisio n| E l'altra metà?
    bice n| L'altra metà è sua.
    livia n| Bice. Lei lo sa, vero? Com'è andata con il fiocco.
    @wait 600
    bice n| È stato il vento, signorina. È scritto.
    @wait 500
    livia n| Allora scriviamogli. Una lettera. Che il formaggio l'abbiamo preso noi, e perché.
    bice n| Il perché vero?
    livia f| No. Uno bello.
    | È la prima bugia che dice in vita sua. Le viene malissimo. Il capitano ne sarebbe stato fiero.`);
  await C.fade(1, 1200); await pini(C);
}
export function racconto() {
  const k = passato('mercato') ? 'mercato' : 'relitto', q = passato('faro') ? 'faro' : 'balena', b = id => `dragan n| ${BALLE[id].v[detta(id) ?? 0][1]}`;
  return `${b('occhio')}\n${b(k)}\n${b(q)}\n${b('vedova')}\n${b('leva')}\n${b('gamba')}`;
}
async function pini(C) {
  await C.card('Selva di Brina', 'Qualche tempo dopo', 3000); await palco(C, 'pini'); C.music('brina'); await C.fade(0, 1500);
  await D(C, `| Una nave. Con le vele, il timone e dodici buchi. È appesa a testa in giù fra sei pini, a venti metri da terra. Sotto, appeso a una cima, c'è un uomo. Anche lui a testa in giù. È lì da abbastanza tempo da essersi organizzato.
    dragan n| Dunque. Da capo.
    | Non c'è nessuno. Una civetta, forse. Lui si schiarisce la voce lo stesso.`);
  await D(C, racconto());
  await D(C, `@wait 700
    dragan n| E l'equipaggio? L'equipaggio, signori miei, è in licenza. Una meritatissima licenza. Bravi ragazzi.
    @wait 900
    dragan c| Bravissimi ragazzi.
    | Si dondola un po'. Nevica al contrario, da come la vede lui.
    dragan n| No, l'inizio non va. Bisogna cominciare da un'altra parte. Dal paese. Dalla festa. C'era questa vedova, no? Che sale a bordo, guarda il timone, e...
    @wait 800 ; sfx passo ; wait 500 ; sfx passo
    | Neve che scricchiola. Passi. Più di uno. Qualcuno, laggiù, parla sottovoce.
    @wait 500
    | Il capitano si sistema il cappello, che da quella posizione è un'arte. Si schiarisce la voce. E sorride, perché ogni storia, per cominciare, vuole una cosa soltanto.
    | Qualcuno che arrivi a metà.
    dragan r| «...e la vedova disse: capitano, la gamba era di mio marito!»`);
  C.music('titolo'); await C.wait(900); await C.fade(1, 2400); chiudi('rotta', casse() === CASSE); set('finita'); S.obj = ''; C.save();
  await C.card('Rotta Malanotte', casse() === CASSE ? 'Fine. Dodici casse, consegnate tutte' : 'Fine', 4800); C.theEnd();
}

// ================================================================ Conversazioni facoltative ai cristalli
CHATS.push(
  { id: 'dConti', storia: 'rotta', t: 'Dare e avere', who: ['bice'], bond: 'contosalato', if: () => F('salpa'), txt: `bice n| Alla voce «cavallo» ho due entrate e nessuna uscita.
dragan n| Era lo stesso cavallo. L'abbiamo portato due volte.
bice n| E perché due volte?
dragan n| La prima non gli era piaciuto.
bice n| ...Lo segno come «turista».` },
  { id: 'dDestra', storia: 'rotta', t: 'Voler andare a destra', who: ['gegio'], bond: 'virastretta', if: () => F('salpa'), txt: `dragan n| Come fai a tenerla dritta, se tira a sinistra?
gegio n| Non la tengo dritta. Penso a Carmela, che di solito sta a destra.
dragan n| E se Carmela si sposta?
gegio s| ...Sul serio non ci avevo pensato.` },
  { id: 'dVero', storia: 'rotta', t: 'Correzioni in rosso', who: ['livia'], bond: 'ceraunavolta', if: () => F('gambaT'), txt: `livia n| Ho contato. Oggi ha detto quattordici cose false.
dragan n| Solo?
livia n| E una vera. Alle sei di sera ha detto: «Che bel cielo».
dragan n| Mi è scappata.` },
  { id: 'dNodi', storia: 'rotta', t: 'Il nodo della nonna', who: ['bice', 'gegio'], bond: 'nodoscorsoio', if: () => F('gambaT'), txt: `bice n| Questo che nodo è?
gegio n| È un fiocco.
bice n| Sull'ancora.
gegio f| Così quando la buttiamo fa bella figura.
| Bice lo scioglie. Poi, dopo che lui se n'è andato, lo rifà. Era venuto bene.` },
  { id: 'dFette', storia: 'rotta', t: 'Dividere per sei', who: ['bice', 'livia'], bond: 'merenda', if: () => S.flags.sosta === 2, txt: `livia n| Una pagnotta in sei parti uguali non si può fare. È periodico.
bice n| Io la faccio da anni.
livia n| E come?
bice n| La divido in cinque. La mia la mangio domani.
| Livia non dice niente. Da quella sera la pagnotta si divide in sette, e avanza sempre una fetta sul piatto di Bice.` },
  { id: 'dQuattro', storia: 'rotta', t: 'Uno, due, quattro', who: ['gegio', 'livia'], bond: 'tabelline', if: () => S.flags.sosta === 2, txt: `livia n| Uno, due, tre.
gegio n| Uno, due... quattro.
livia n| Che cosa succede al tre?
gegio n| Eravamo tre fratelli. Al tre toccava sempre a me, e mi nascondevo.
@wait 300
livia n| Uno, due, quattro va benissimo.` },
);
