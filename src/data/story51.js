// E se fossi rimasto?: dialoghi, rapporti e finali. ATTENZIONE: contiene la trama di questa storia e quella principale fino al capitolo 4, e viene dopo la fine.
// Il primo degli «E se...»: non sono storie inventate a parte, sono i mondi di prima, quelli che si ricorda solo Ilaria (story4.js, `figlia`). Questo è il sessantuno.
// Fermi: al ponte lei chiede Ione (story.js, `ilariaScena`); la sciarpa è una sola e la porta lei da un mondo all'altro; Aren arriva al forte a quattro anni; quarantuno nomi; nel mondo cento dirà «Allora non serve cercare a nord» (story2.js), e qui si vede da dove viene.
// Tre giorni (S.flags.giornoEs), quattro cose da guardare al giorno (COSE51), Dario che racconta che cosa ha visto lui, e un rapporto da scrivere (rapporto.js). Com'è andato sta in S.flags.rapEs (0-2).
import { S } from '../state.js';
import { D } from './story.js';
import { chiudi, storia } from './storie.js';
import { rapporto } from '../rapporto.js';

export const PALCHI51 = {};
const palco = (C, id) => PALCHI51[id](C);
export const NOMI51 = { arenEs: 'Aren', ilariaEs: 'Capitana Ilaria', darioEs: 'Dario', nivesEs: 'Nives', brandoEs: 'Brando', ioneEs: 'Ione', linaEs: 'Lina', holtEs: 'Holt', drusiEs: 'Commissario Drusi', guardiaEs: 'Guardia', sciacalloEs: 'Sciacallo', bimboEs: 'Bambino' };
export const giornoEs = () => S.flags?.giornoEs || 0, vistoEs = k => !!S.flags?.vistiEs?.[k], saEs = n => S.flags?.saEs?.[n] || 0, contoEs = () => (S.flags?.rapEs || []).reduce((a, b) => a + b, 0);

// ---------------------------------------------------------------- Che cosa si vede. n: come si chiama nel rapporto; t: quello che succede guardando
export const COSE51 = [
  { ruote: { n: 'Solchi di carro verso nord', visto: 1, porta: 1, vero: 'Solchi di carro, freschi. Vanno a nord.', bugie: [['Solchi di carro. Vanno a est, al guado.', 'Dario al guado c\'è stato: è sott\'acqua, non passa nessuno.'], ['Solchi di carro. Vanno a sud, sulla strada grande.']], t: `| Solchi di carro, profondi. Non è un carico di roba: accanto alle ruote ci sono le impronte di chi è sceso a spingere, e la roba non scende. Vanno a nord.
      darioEs n| Li ho visti anch'io, esploratore. Cioè, ci sono caduto dentro.
      arenEs c| Cinquantatré persone. Ce l'hanno fatta.
      darioEs n| Come?
      arenEs n| Dicevo: bei solchi.` },
    tumuli: { n: 'Quarantuno tumuli', visto: 1, vero: 'Quarantuno tumuli, già scavati. Un nome su ognuno.', bugie: [['Nessun tumulo. Dei morti non si è occupato nessuno.', 'x'], ['Una ventina di tumuli, senza nomi.', 'x']], t: `| Quarantuno tumuli, in quattro file dritte. Su ognuno c'è una tavoletta con il nome. La terra è smossa da poco, e la calligrafia la conosce: è quella della capitana.
      | L'ultimo rapporto diceva che stanotte era rimasta in ufficio. A giocare a scacchi.
      darioEs t| Io ho portato la lanterna. Lei scavava. Mi ha detto: «Dario, tu non eri qui». Però c'ero.` },
    gancio: { n: 'Il gancio vuoto', porta: 1, vero: 'Alla locanda manca la pentola grande. Se la sono portata dietro.', bugie: [['Alla locanda manca la pentola grande. Rubata dagli sciacalli.']], t: `| Della locanda è rimasto un muro, e sul muro un gancio. La pentola grande non c'è. Sotto non ci sono pezzi, non c'è cenere: l'hanno staccata con calma, mentre bruciava tutto.
      arenEs f| Brando. Il tetto in fiamme, e tu a scegliere la pentola.
      | Chi si porta via la pentola grande pensa di cucinare per molti. Dario sta guardando da un'altra parte.` },
    gesso: { n: 'Un quadratino giallo', porta: 1, vero: 'Un quadratino di gesso giallo sull\'ultimo muro prima del bosco, a nord.', bugie: [['Un segno di gesso. Roba dei minatori.']], t: `| Sull'ultimo muro prima del bosco, all'altezza di una bambina, c'è un quadratino colorato di giallo. Il gesso è ancora attaccato alle dita, se lo si tocca.
      | Lina ne fa uno al giorno, per contare. Anche ieri, quindi. Anche scappando.
      | Aren si pulisce le dita sui calzoni.` } },
  { fumo: { n: 'Fumo sopra gli alberi', visto: 1, porta: 1, vero: 'Un filo di fumo a nord, sopra gli alberi.', bugie: [['Fumo a nord. Sono carbonai: ce n\'è uno per valle.'], ['Non era fumo. Era nebbia che saliva dal torrente.', 'Dario ha sentito l\'odore. La nebbia non sa di cipolla.']], t: `| Sopra gli alberi, a nord, c'è un filo di fumo. È sottile, dritto, educato. Il fumo di uno che sa accendere un fuoco e si vergogna un po' di farlo vedere.
      darioEs n| Fumo! Lo vedo, eh. Lo scriviamo?
      arenEs n| Lo scrivo io, Dario.` },
    benda: { n: 'Una benda su un ramo', porta: 1, vero: 'Una benda pulita su un ramo, annodata tre volte. La mano è della dottoressa Kosel.', bugie: [['Uno straccio su un ramo. Di qualche cacciatore.']], t: `| Una benda, annodata a un ramo basso. Tre giri e un fiocco. Nives fa il fiocco solo a chi si è lamentato molto: dice che così ha qualcosa da guardare.
      arenEs c| Il mio era sempre enorme.
      | Segna la strada a chi è rimasto indietro. Se ne accorge solo chi si è fatto fasciare da lei almeno venti volte.` },
    orme: { n: 'Orme d\'orso sulla pista', visto: 1, vero: 'Orme d\'orso sulla pista. Le pattuglie girino in tre.', bugie: [['Nessuna orma. La pista è sicura.', 'x'], ['Orme di cane. Niente di che.', 'x']], t: `| Orme d'orso, larghe come un piatto da portata. Attraversano la pista, ci ripensano, tornano indietro.
      darioEs s| Quello è un orso, vero? Lo dica. Se lo dice lei ho meno paura.
      arenEs n| È un orso.
      darioEs t| No. Uguale a prima.` },
    ramo: { n: 'I rami tagliati', visto: 1, porta: 1, vero: 'Rami tagliati di fresco, con un\'accetta. Due fasci portati via.', bugie: [['Rami spezzati dal vento dell\'altra notte.', 'Il taglio è liscio: Dario ci ha passato il dito.'], ['Rami tagliati. Legna per il forte: li ho fatti prendere io.']], t: `| Rami tagliati, puliti, tutti alla stessa altezza. Qualcuno è venuto a fare legna, e ha scelto solo quelli già secchi.
      darioEs n| Che taglio liscio. Mio zio li fa così. Mio zio è falegname.` } },
  { vapore: { n: 'Il vapore dietro la cascata', visto: 1, porta: 1, vero: 'Dietro la cascata esce del vapore. Là dentro è caldo.', bugie: [['L\'acqua di sorgente fuma sempre, quando fuori gela.'], ['È nebbia che sale dal lago.', 'Il lago è gelato da quattro giorni: non fa più nebbia.']], t: `| Dietro la cascata sale un po' di vapore. Quasi niente. Il vapore di una cucina che sta attenta.
      darioEs n| Quell'acqua fuma.
      arenEs n| Eh.
      darioEs n| È normale?
      arenEs n| Dario, è una cascata. Non la conosco così bene.` },
    impronte: { n: 'Impronte piccole nella neve', visto: 1, porta: 1, vero: 'Impronte di una bambina. Arrivano fino all\'acqua, e non tornano.', bugie: [['Impronte mie e di Dario, di stamattina.', 'Le orme di Dario sono lunghe il doppio.'], ['Impronte di volpe. Il sole le ha allargate.']], t: `| Impronte piccole. Arrivano saltellando fino all'acqua, e lì finiscono.
      darioEs s| Una bambina è caduta dentro?
      arenEs n| Nessuna bambina è caduta dentro.
      | L'ha detto troppo in fretta. Dario guarda le impronte, poi guarda lui. Poi guarda gli alberi, con molto interesse.` },
    disegno: { n: 'Il disegno sul sasso', porta: 1, vero: 'Un disegno col gesso, su un sasso: una casa con cinquantatré finestre.', bugie: [['Un disegno sul sasso. Molto vecchio.']], t: `| Su un sasso, dalla parte che non si vede dal sentiero, c'è un disegno col gesso. Una casa con tantissime finestre. In ogni finestra una faccia.
      | Aren le conta. Cinquantatré.
      | Fuori dalla casa, da solo, ce n'è uno con la sciarpa rossa. Non ha una finestra. Ha un punto interrogativo.
      | Aren gira il sasso.` },
    ghiaccio: { n: 'Il ghiaccio del lago', visto: 1, vero: 'Il ghiaccio regge una persona sola. In due si va a fondo.', bugie: [['Il ghiaccio regge anche i cavalli.', 'x'], ['Non ho provato il ghiaccio.', 'x']], t: `| Il ghiaccio del lago è nuovo. Aren ci posa il piede destro, poi il sinistro. Uno scricchiolio, lungo, come una porta che non vuole svegliare nessuno.
      darioEs n| In due non ci tiene.
      arenEs n| Bravo. Fermo lì.` } },
];
export const TITOLI51 = ['Ponteluce, tre giorni dopo', 'Il bosco a nord', 'La cascata'];
// Quello che racconta Dario, due cose al giorno: serve per scegliere la bugia giusta
export const DARIO51 = [
  [['Il guado a est è sott\'acqua da tre giorni.', `darioEs n| Io ieri ho fatto la ronda a est, fino al guado. È sott'acqua da tre giorni. Ci ho lasciato uno stivale.
      arenEs n| Ne hai due.
      darioEs n| Questo è di Petra.`], ['Dario ha visto i solchi e i tumuli. Della locanda e del muro non ha detto niente.', `darioEs n| Io a rapporto dico quello che vedo, esploratore. Non sono bravo a fare altro. I solchi, i tumuli. Il resto non l'ho guardato.
      | Ci pensa.
      darioEs n| C'era altro?
      arenEs n| No.`]],
  [['Il fumo sapeva di cipolla.', `darioEs n| Quel fumo sa di cipolla. Io ho fame da stamattina, quindi me ne intendo.`], ['Dario ha visto il fumo, l\'orso e i rami. Il taglio dei rami è liscio, d\'accetta.', `darioEs n| Allora: il fumo, l'orso, i rami tagliati. Ho passato il dito sul taglio, è liscio come un cucchiaio. Dimentico qualcosa?
      arenEs n| No, è tutto.
      darioEs f| Allora sono migliorato.`]],
  [['Il lago è gelato da quattro giorni: niente più nebbia.', `darioEs n| Prima, la mattina, qui c'era la nebbia. Poi il lago è gelato, e da quattro giorni niente. Peccato. Era bella.`], ['Dario ha visto il vapore, le impronte e il ghiaccio. E porta degli stivali enormi.', `darioEs t| Il commissario mi chiederà che cosa ho visto. Il vapore, le impronte, il ghiaccio. Io non so mentire, esploratore. Divento rosso.
      arenEs n| Allora di' la verità. E lascia parlare me.
      | Dario guarda i propri stivali. Sono enormi. Glieli hanno dati così.`]],
];
const RAPP = [['Rapporto, prima sera', 'Che cosa scrivi alla capitana? Quello che ha visto anche Dario non si può tacere. Quello che porta da loro non si può scrivere com\'è.'], ['Rapporto, seconda sera', 'La capitana legge anche quello che manca. Una bugia su una cosa che nessuno ha visto fa solo venire voglia di andare a vedere.'], ['A voce, davanti al commissario', 'Lui ha già sentito Dario. Adesso guarda te.']];
export const schema51 = n => ({ titolo: RAPP[n][0], dice: RAPP[n][1], sa: DARIO51[n].slice(0, saEs(n)).map(d => d[0]), voci: COSE51[n] });
const scrive = async n => { const r = await rapporto(schema51(n)); (S.flags.rapEs ||= [])[n] = r.v; (S.flags.dettiEs ||= [])[n] = r.detti; return r; };
const male = r => r.errori[0]?.[0];

// ---------------------------------------------------------------- Il ponte
export async function apertura(C) {
  await C.narr('Questa storia non è successa.'); await C.narr('Cioè, è successa una volta sola, tanto tempo fa. Se la ricorda una persona.');
  await palco(C, 'ponte'); C.music('triste'); await C.fade(0, 1400);
  await D(C, `| Il ponte di Ponteluce, l'ultima ora della notte. Di qua il fuoco. Di là il bosco, e cinquantatré persone che aspettano di sapere se possono correre.
    | In mezzo, una donna con il mantello rosso.
    ilariaEs d| Consegnami Ione. Finché lei cammina, lui può trovarla.
    arenEs d| No.
    ilariaEs n| Allora vieni, Aren. Come ti ho insegnato.
    | È qui che lui alza la spada. L'ha sempre alzata.
    @wait 900
    | Questa volta la posa per terra.
    @emote ilariaEs !
    arenEs n| Facciamo uno scambio. Loro attraversano, e il ponte cade. Io resto da questa parte. Vengo dove vai tu. Faccio le mappe, lavo i piatti. In cambio mi dai cinque minuti.
    nivesEs a| Aren. Non ci provare nemmeno.
    ilariaEs s| ...Perché?
    | Nella voce della capitana c'è una cosa strana. Sembra una che ha letto un libro sessanta volte, e stanotte ha trovato una pagina nuova.`);
  const r = await C.choose('Perché resti?', ['«Perché qualcuno deve starti vicino. Per fermarti.»', '«Perché sei l\'unica famiglia che ho.»', '«Non lo so. Ma se salto quel ponte, non lo saprò mai.»']); S.flags.percheEs = r;
  await D(C, [`ilariaEs n| E tu pensi di riuscirci.\narenEs g| No. Però sono fastidioso.`, `| La spada della capitana è la più ferma di tutta la Marca. Adesso trema. Una volta sola, in punta.\nilariaEs t| Non dirlo. Non adesso.\narenEs n| È vero lo stesso.`, `ilariaEs t| Non è una buona ragione.\narenEs f| Ne ho avute di peggiori. Una volta ho mangiato una candela.`][r]);
  await D(C, `ioneEs t| Questo non c'era. Nei pezzi che ho, questo... non c'è mai stato.
    ilariaEs t| No. Mai.
    @wait 500
    ilariaEs d| Cinque minuti.
    arenEs n| Ricevuto.
    @passo nivesEs arenEs 1.2
    | Nives gli toglie una scheggia dalla spalla, gliela fascia, stringe più del necessario. Tre giri. Un fiocco enorme.
    nivesEs t| Il piede sinistro. Stacci attento da solo, adesso.
    @passo brandoEs arenEs 1.6
    brandoEs n| Ti tengo da parte una scodella. Non è un modo di dire, ragazzo. Occupa posto. Quindi vieni a riprendertela.
    @> walk nivesEs 40 18.4 90 ; walk brandoEs 40 19 80 ; walk ioneEs 40 17.8 80
    @wait 1400
    | Corrono. Ione si volta tre volte. Alla quarta c'è solo il fumo.
    @via nivesEs ; via brandoEs ; via ioneEs ; cam 29.6 17.8 900
    @sfx crollo ; shake 1.2
    | Poi il ponte cade nel fiume, tutto insieme, come se fosse stanco anche lui.
    ilariaEs n| Hai freddo?
    arenEs n| No.
    ilariaEs n| Stringi la sciarpa.`);
  await C.fade(1, 1000); await C.card('Forte Falco', 'Tre giorni dopo', 3000); await palco(C, 'ordini'); C.music('forte'); await C.fade(0, 1000);
  await D(C, `| Le brande vuote sono trentanove. Una l'ha ripresa lui.
    | Sulla sedia, piegata, c'è una divisa nera della sua misura. Aren si è messo il suo cappotto di sempre. Nessuno dei due ne parla.
    ilariaEs n| A Valmora vogliono sapere dove sono andati. Fra tre giorni arriva un commissario. Tu cerchi, tu scrivi, io leggo.
    arenEs n| E se non trovo niente?
    ilariaEs n| Allora scrivi che non hai trovato niente. Ma scrivilo bene. Io leggo anche quello che non c'è.
    | Muove un pezzo sulla scacchiera, gira la scacchiera, ci pensa.
    arenEs n| Me li fai cercare a me. Che li conosco. Che li ho fatti scappare.
    ilariaEs n| Sei il migliore che ho.
    @wait 500
    ilariaEs n| Viene con te Dario. Guarda le stesse cose che guardi tu.
    @passo darioEs arenEs 1.6
    darioEs f| Esploratore in seconda Dario, a rapporto! Cioè. Siamo in due. Però in seconda.`);
}

// ---------------------------------------------------------------- Le sere
const cena = async (C, id) => { await C.fade(1, 700); await palco(C, id); C.music('ninna'); await C.fade(0, 1000); };
async function primaSera(C) {
  await C.fade(1, 500); await palco(C, 'sciacalli'); C.music('triste'); await C.fade(0, 700); await D(C, `@sfx crollo ; emote darioEs !
    | Dalle macerie della bottega esce un uomo con tre orologi al polso e un sacco. Poi ne esce un altro, con le tende.
    sciacalloEs g| Calma, soldatini. Qui non è più di nessuno.
    arenEs n| Quelle tende sono di Celeste.
    sciacalloEs n| E dov'è, questa Celeste?
    | Aren non risponde. È la seconda volta oggi che non sa se è una fortuna.
    darioEs a| Metta giù le tende! ...Va bene il tono, esploratore?
    arenEs d| Il tono va benissimo.`);
  await C.battle('sciacalliEs'); await palco(C, 'dopo1'); await C.fade(0, 700);
  await D(C, `| Scappano senza sacco. Dario ripiega le tende, angolo con angolo, e non sa dove metterle.
    darioEs t| Esploratore. Noi, l'altra notte... quelle divise rosse. Io ero di guardia al forte. Però se mi avessero detto di venire, sarei venuto.
    arenEs n| Lo so.
    darioEs t| Come faccio a sapere se un ordine puzza?
    arenEs n| Holt dice che si sente. Ma lui ha il naso.
    | Dario posa le tende davanti ai tumuli, come una tovaglia.`);
  await cena(C, 'cena1'); await D(C, `| Al forte la tavola è apparecchiata per due. Uno dei piatti è pulito da anni, si vede: non ha un graffio.
    ilariaEs n| Mangia. Poi scrivi.
    arenEs n| Di solito sono io che lo dico a te.
    ilariaEs n| Mangiamo tutti e due, allora.`);
  const r = await scrive(0), k = male(r);
  await D(C, `| La capitana legge. Ci mette molto, per quattro righe.`);
  await D(C, r.v === 2 ? `ilariaEs n| Verso sud.
    arenEs n| Verso sud.
    ilariaEs n| Allora domani mando due pattuglie a sud. Fanno una bella passeggiata.
    | Piega il foglio e lo mette in un cassetto. Prima di chiuderlo ci tiene la mano sopra, un momento, come si tiene la mano su un cane che dorme.` : r.v === 1 ? `ilariaEs n| Qui c'è una cosa che non torna. ${{ ruote: 'Il carro.', tumuli: 'I tumuli.', gancio: 'La pentola.', gesso: 'Il gesso.' }[k]}
    arenEs n| Ho scritto quello che ho visto.
    ilariaEs n| Hai scritto in fretta. Quando hai fretta la «r» ti viene storta.
    | Prende la penna. Aggiunge una parola, ne toglie un'altra. Adesso torna. Non spiega perché l'ha fatto, e lui non osa chiederlo.` : `| Alla fine posa il foglio sulla candela. Brucia bene.
    arenEs s| Che fai?
    ilariaEs n| Era pieno di errori d'ortografia.
    | Non ce n'era neanche uno. Aren lo sa, perché a scrivere gliel'ha insegnato lei.`);
  await D(C, `@wait 500
    arenEs n| Giochi sempre da sola?
    ilariaEs n| Non da sola. Gioco contro quella che ero la volta prima.
    arenEs n| E chi vince?
    | La capitana prende l'alfiere nero. È consumato da una parte sola, dove si tiene con il pollice.
    ilariaEs n| Finora nessuna delle due.`);
}
async function secondaSera(C) {
  await C.fade(1, 500); await palco(C, 'incontro'); C.music('bosco'); await C.fade(0, 700); await D(C, `| Aren manda Dario a contare gli orsi. Dario conta fino a uno, e decide che basta.
    | Fra gli alberi, qualcuno fischietta. Tre colpi di accetta, una pausa, tre colpi. Come sul bordo di una pentola.
    @sfx passo`); C.spawn('brandoEs', 21, 11, 'left'); await C.walk('brandoEs', 18, 11, 60);
  await D(C, `@emote brandoEs !
    brandoEs s| ...Ragazzo.
    arenEs f| Brando.
    | Nessuno dei due si muove. Poi il martello si alza, piano, come una cosa che pesa il doppio del solito.
    brandoEs a| Sei con lei. Hai il suo soldato, laggiù. Se ti lascio andare, stasera sa dove siamo.
    arenEs n| Non glielo dico.
    brandoEs t| Lo so che non vuoi dirglielo. Ma là dietro ci sono undici bambini. Non posso andare a lume di naso, con undici bambini.
    arenEs n| Hai ragione.
    brandoEs a| Non darmi ragione! Difenditi, per la miseria!`);
  await C.battle('brandoEs'); await palco(C, 'dopo2'); C.music('triste'); await C.fade(0, 800);
  await D(C, `| Il martello è per terra. Brando ci si è seduto sopra. Aren si tiene la spalla.
    brandoEs t| Potevi scappare quattro volte.
    arenEs n| Anche tu.
    @wait 500
    brandoEs n| La spalla ti diventa viola. Lei lo vedrà.
    arenEs n| Dirò che sono caduto.
    brandoEs n| Con quel piede, ci credono tutti.
    | Ridono. Non dura molto.
    brandoEs n| Stanno bene. Non ti dico dove.
    arenEs n| Non me lo dire.
    brandoEs n| La bambina ogni sera chiede se torni. Nives non dice niente e pulisce i ferri. Ione canta una canzone, e si ferma sempre una nota prima.
    arenEs n| E la mia scodella?
    brandoEs f| Lì. Occupa posto. ...Ci manca il sale, ragazzo. Cinquantatré persone e una minestra che sa di acqua tiepida. Io a questa cosa non mi abituo.
    @pose brandoEs - ; walk brandoEs 23 11 60 ; via brandoEs
    | Se ne va senza voltarsi. Dopo un po' ricomincia l'accetta. Più lontano, però, e senza fischiettare.`);
  await cena(C, 'cena2'); await D(C, `| Due piatti. Questa volta c'è lo stufato. Nessuno dei due dice di chi è la ricetta.
    ilariaEs n| La spalla.
    arenEs n| Sono caduto.
    ilariaEs n| Tre giri e un fiocco.
    | È la fasciatura di Nives, quella del ponte. Lui non l'ha più tolta. Lei gliela sistema senza disfarla.`);
  const r = await scrive(1), k = male(r);
  await D(C, r.v === 2 ? `ilariaEs n| Carbonai. E legna per noi.
    arenEs n| E un orso.
    ilariaEs n| Quello è vero.
    @emote arenEs !
    | L'ha detto senza alzare gli occhi. *Quello* è vero.` : r.v === 1 ? `ilariaEs n| ${{ fumo: 'Il fumo', benda: 'La benda', orme: 'L\'orso', ramo: 'I rami' }[k]}. ${k === 'benda' ? 'Dario non ne sa niente.' : 'Su questo Dario ha detto un\'altra cosa.'}
    arenEs n| Dario si confonde.
    ilariaEs n| Dario non si è mai confuso in vita sua. È per questo che te l'ho dato.
    | Ci pensa. Poi copia il rapporto da capo, di suo pugno, e quella riga la salta.` : `| Questa volta non lo brucia. Lo piega, lo mette in tasca, e per un po' guarda fuori, verso nord, dove il filo di fumo c'è ancora.
    ilariaEs n| Se il commissario leggesse questo, ci arriverebbe in due ore.
    arenEs t| Lo so.
    ilariaEs n| Per fortuna ha una brutta vista. O ce l'avrà.`);
  S.flags.notteEs = 1;
}
// Nel mezzo, chi gioca cerca il sale da solo, al buio
export const NOTTE51 = {
  credenza: `| Farina, candele, un barattolo di miele con scritto «*Dario no*». Il sale non c'è.`,
  cassaEs: `| Coperte piegate in quattro, tutte uguali. Il sale non c'è.`,
};
export async function cassetto(C) {
  await palco(C, 'notte'); C.music('memoria'); await C.fade(0, 800);
  await D(C, `| Resta il cassetto della capitana, quello dei rapporti. Non è chiuso a chiave.`);
  const a = await C.choose('Il cassetto della capitana.', ['Aprirlo', 'Lasciarlo chiuso']); S.flags.quadEs = +(a === 0);
  if (a === 0) await D(C, `@sfx door
    | Dentro c'è un quadernetto con la costa rotta. Non sono rapporti. Sono righe numerate.
    | «*Quattro. Mi odia. Ventidue anni. È un anno in più.*»
    | «*Diciannove. Salvata la casa vicino al mulino. Tre mesi.*»
    | «*Trentasei. Non l'ho trovato in tempo. Faceva freddo.*»
    | «*Quarantotto. Quarantuno. Ho imparato i nomi.*»
    | «*Sessanta. Mi odia. È arrivato quasi a primavera.*»
    @wait 600
    arenEs n| Sono partite. Sessanta partite a scacchi. E le ha perse tutte.
    | In fondo c'è un numero senza niente accanto. «*Sessantuno.*» Poi, a matita, come una cosa scritta di nascosto da sé stessi: «*È rimasto a cena.*»
    | Dal quadernetto scivola un foglio piegato. È una mappa. Una grotta grande come una piazza, dietro un velo d'acqua. Tre uscite. Una crocetta: «*qui la cucina, non si discute*».
    | La «r» è storta. La «e» pende. È la sua calligrafia, e lui quella mappa non l'ha mai disegnata.
    arenEs s| ...Lo sa. L'ha sempre saputo.`);
  else await D(C, `| Lo guarda. Ci mette la mano sopra. Dentro ci sono due rapporti pieni di bugie, e forse qualcos'altro.
    | Se lei ha lasciato il cassetto aperto, vuol dire che si fida. O che vuole che lui guardi. Tutte e due le cose gli fanno male nello stesso punto.
    arenEs n| No. Se vuoi dirmelo, me lo dici tu.`);
  C.spawn('ilariaEs', 6.5, 8.8, 'up'); await D(C, `@emote arenEs !
    ilariaEs n| Il sale è nella dispensa. In basso, a destra.
    arenEs s| Io... per domani. Per le uova.
    ilariaEs n| Ce ne sono due sacchi. Uno è di troppo, qui dentro.
    | È in piedi sulla porta, in calze, con il mantello sopra la camicia. Sembra più giovane. Sembra una che si è alzata per un brutto sogno e cerca qualcuno a cui dirlo.
    arenEs n| Ilaria. ${a === 0 ? 'Quelle partite. Contro chi le hai giocate?' : 'Che cosa c\'è in quel cassetto?'}
    ilariaEs t| ${a === 0 ? 'Contro una campana.' : 'Sessanta volte in cui ho sbagliato.'}
    arenEs n| E se smettessi?
    | È una domanda da ragazzo. La capitana ci pensa davvero, e questo lo spaventa più di tutto.
    ilariaEs t| Allora chi si ricorderebbe di voi?`);
}
async function terzo(C) {
  await D(C, `| Il sacco di sale, sulla spalla sana, pesa come un bambino addormentato. Aren lo posa dietro un sasso, e proprio allora sente i cavalli.`);
  await C.fade(1, 700); await palco(C, 'commissario'); C.music('cella'); await C.fade(0, 1000);
  await D(C, `drusiEs n| Commissario Drusi, dalla capitale. Mi scuso per i cavalli, sono rumorosi. Ne avevo chiesti di più discreti.
    | È un uomo pulito, in un posto dove non è pulito nessuno. Ha un taccuino con l'elastico. Dietro di lui, la capitana guarda l'acqua.
    drusiEs n| Lei è il ragazzo che è rimasto. Interessante. Le persone di solito vanno via.
    arenEs g| Avevo lasciato giù una maglia.
    drusiEs n| Ho già parlato con il suo compagno. Un giovane sinceramente incapace di mentire: è diventato rosso su «buongiorno». Ora sentiamo lei.`);
  const r = await scrive(2), n = contoEs(); S.flags.drusiEs = n >= 4 ? 0 : n >= 2 ? 1 : 2;
  await D(C, r.v === 2 ? `| Il commissario scrive tutto. Non alza mai la penna.
    drusiEs n| Lineare. Quasi noioso. La ringrazio.
    | Chiude il taccuino, tira l'elastico. Fa tre passi verso i cavalli. Al terzo si ferma.` : r.v === 1 ? `| La penna si ferma a metà di una riga.
    drusiEs n| ${{ vapore: 'Quel vapore', impronte: 'Quelle impronte', disegno: 'Quel sasso', ghiaccio: 'Quel ghiaccio' }[male(r)]}. Con il racconto del suo compagno non combacia.
    arenEs n| Lui è alto. Da lassù si vede peggio.
    | Il commissario sorride. È un sorriso con l'elastico, anche quello.` : `| Il commissario posa la penna. Non ne ha più bisogno.
    drusiEs n| Lei è molto coraggioso, e mente molto male. Di solito le due cose vanno insieme.`);
  await D(C, `drusiEs n| Un ultimo scrupolo. Ho portato un sacchetto di polvere nera. Se dietro quell'acqua non c'è niente, non farà male a niente.
    | Aren ha già la mano sulla spada. Sono in quattro, con le armature buone. Pensa: il piede sinistro. Pensa: undici bambini.
    | Una spada esce dal fodero. Non è la sua.
    @passo ilariaEs arenEs 1.4
    @face ilariaEs right
    ilariaEs n| A nord c'è solo una cascata, commissario.
    drusiEs s| Prego?
    ilariaEs n| L'ho detto con calma. Lo ripeto una volta sola. A nord c'è solo una cascata. Non serve cercare a nord.
    drusiEs a| Capitana Vesk, si rende conto di che cosa...
    ilariaEs d| Aren. Il fianco destro è tuo.
    @wait 400
    arenEs s| ...Ricevuto!`);
  await C.battle(['commEs', 'commDueEs', 'commTreEs'][S.flags.drusiEs]); await palco(C, 'dopo3'); C.music('triste'); await C.fade(0, 900);
  await D(C, `| Il commissario torna verso sud, a piedi, senza taccuino e senza elastico. I cavalli sono rimasti. In effetti sono rumorosi.
    arenEs n| Tu lo sapevi. Dal primo giorno.
    ilariaEs n| ${S.flags.quadEs ? 'La mappa l\'hai disegnata tu. Quarantadue volte fa. L\'ho tenuta perché ti era venuta bene.' : 'Da prima. La prima volta che sono venuta qui, avevi disegnato tu la strada. Tu non te lo ricordi.'}
    arenEs s| Io non...
    ilariaEs n| No. Non tu.
    | Lui aspetta il resto. Il resto non arriva. Però è lì, si vede, appena dietro la faccia di lei, come qualcuno che respira dietro un velo d'acqua.
    arenEs n| E allora perché farmi cercare? Se sapevi già tutto?
    ilariaEs t| Perché ogni sera tornavi a scrivermi una bugia.
    @wait 500
    ilariaEs t| Erano belle bugie. Volevano bene a tutti. Non avevo mai cenato con te per tre sere di fila.`);
  await D(C, `| Dietro la cascata qualcuno batte tre colpi sul bordo di una pentola. Vuol dire che è pronto.
    | Il commissario arriverà a Valmora fra otto giorni. Poi manderanno qualcun altro.
    ilariaEs n| Scegli tu. Io ho scelto troppe volte.`);
  const L = [['Tornare al forte con lei', 1], [contoEs() >= 3 ? 'Restare di guardia davanti all\'acqua' : 'Restare di guardia davanti all\'acqua (ormai la strada la conoscono: non basterebbe)', 2], ['Attraversare l\'acqua', 3]].filter(l => l[1] !== 2 || contoEs() >= 3);
  const s = L[await C.choose('Il sacco di sale è ancora dietro il sasso.', L.map(l => l[0]))][1]; S.flags.fineEs = s; await finale(C, s);
}
export const versoEs = () => S.flags?.fineEs || 0;

// ---------------------------------------------------------------- I finali
const PERCHE = ['Per fermarti, avevi detto. Mi hai fermata. Per tre sere non ho fatto male a nessuno.', 'L\'unica famiglia che hai, avevi detto. Non sapevi quanto.', 'Non lo sapevi, perché restavi. Adesso lo sai?'];
const FINI = () => ({
  1: [['sale', `| Il sacco di sale lo lascia davanti all'acqua, in piedi, dove non si bagna. Sopra ci mette il fiocco della benda.
    | La mattina dopo il sacco non c'è più. Al suo posto c'è una scodella, coperta con un piatto. È ancora calda. È salata giusta.`], ['cenaU', `| Al forte cade la prima neve vera. La tavola è apparecchiata per due. Il secondo piatto ha già due graffi.
    ilariaEs t| ${PERCHE[S.flags.percheEs || 0]}
    arenEs n| Ilaria. Chi sono io, per te?
    | Questa volta lei non guarda la scacchiera. Glielo dice. Ci mette poco: sono tre parole, le ha provate per anni davanti a un muro.
    @wait 1100
    | Lui non chiede prove. Si alza, gira intorno al tavolo, e le tira su il mantello che le è scivolato da una spalla. Come se l'avesse sempre fatto.
    arenEs t| Che cosa mangiavi, da piccola?
    ilariaEs s| ...La pappa bruciata. La facevi tu. La mamma apriva le finestre.
    arenEs f| Allora stasera brucio qualcosa.
    | Brucia qualcosa. È terribile. La finiscono tutta.`], ['cenaU', `| La campana suona di notte, a piatti ancora in tavola. Lei la conosce. Di solito la sente in piedi, in mezzo a un campo, con una spada in mano.
    ilariaEs t| Adesso finisce. Mi dispiace. Finisce sempre.
    arenEs n| Quanto tempo abbiamo?
    ilariaEs t| Un minuto. Un po' meno.
    arenEs f| Allora siediti. Non hai finito.
    | E lei si siede.`]],
  2: [['guardia', `| Costruisce una capanna a trenta passi dall'acqua. Da lì si vede tutta la valle. A chi passa dice che fa il pescatore. Nessuno gli chiede perché non abbia la canna.
    arenEs n| Se entro, so quante uscite ci sono. E se so, me lo possono far dire. Fuori non so niente. Sono bravissimo, a non sapere niente.
    | La mattina posa sul sasso il sale, il filo, le notizie. La sera, sul sasso, trova una scodella.
    | Non vede mai chi la porta. Una volta sola, dietro il velo, una mano piccola appoggiata contro l'acqua. Lui ci ha appoggiato la sua, da questa parte.`], ['guardia', `| Una volta alla settimana arriva la capitana, a piedi. Porta il pane. Si siede vicino al fuoco.
    ilariaEs n| Le pattuglie vanno a sud. È una bella passeggiata.
    arenEs n| E il cassetto?
    ilariaEs n| Pieno di carbonai.
    @wait 500
    ilariaEs t| ${PERCHE[S.flags.percheEs || 0]}
    | Dietro l'acqua qualcuno canta. Tre note che salgono, due che scendono. Poi quella dopo. Questa volta la canzone non si ferma prima.
    | La capitana posa il pane. Resta con la mano a mezz'aria finché non è finita. Aren non le chiede perché piange. Le tiene il posto vicino al fuoco.`], ['guardia', `| Quando suona la campana sono tutti e tre lì: lui, lei, e la voce dietro l'acqua.
    arenEs n| È lontana.
    ilariaEs t| No.
    | Lui si alza e si mette davanti alla cascata. Con la spada, con il piede sinistro al posto giusto. Come se si potesse fermare anche quello.
    ilariaEs t| Non serve, Aren.
    arenEs n| Lo so. Ma sono di guardia.`]],
  3: [['dentro', `| L'acqua è gelata per un passo solo. Poi c'è una luce gialla, e cinquantatré persone che smettono di parlare tutte insieme.
    nivesEs a| Sei in ritardo di sei giorni.
    arenEs n| Ho portato il sale.
    | Nives guarda il fiocco. È ancora suo. Dà un pugno alla spalla sana, e poi non toglie più la mano.
    @passo brandoEs arenEs 2.5
    brandoEs n| Occupava posto.
    | È una scodella di legno, vuota, pulita ogni sera. Sul bordo qualcuno ha inciso un piede sinistro.
    linaEs f| Cinquantaquattro!`], ['fuoriEs', `| La capitana è rimasta fuori, di spalle all'acqua, con la spada sulle ginocchia. Dentro ridono. Lei non si volta: se si voltasse, dovrebbe ricordarselo.
    @wait 500
    | Poi l'acqua si apre, e lui esce con una scodella tenuta stretta, bagnato fino alle ossa.
    arenEs n| Brando dice che non ti perdona. Dice anche che non si lascia nessuno fuori senza cena. Le due cose le ha dette insieme.
    ilariaEs t| Non posso entrare.
    arenEs n| Lo so. Fatti in là.
    | Si siede vicino a lei, sul sasso. Mangiano nella stessa scodella, un cucchiaio per uno.
    ilariaEs t| ${PERCHE[S.flags.percheEs || 0]}`], ['fuoriEs', `| Sono undici sere così. Cinquantaquattro dentro, una fuori, e uno che fa avanti e indietro con la scodella e si bagna ogni volta.
    | La dodicesima, la campana.
    | Dentro smettono di ridere. Lui è a metà strada: un piede sulla neve e uno nell'acqua. Il sinistro.
    arenEs s| Da che parte vado?
    ilariaEs t| Da loro. Corri. ...Aren!
    @emote arenEs !
    ilariaEs t| Era salata giusta.`]],
});
const RIGA = ['', 'È rimasto. Ha bruciato la cena. Gliel\'ho detto, e mi ha creduto.', 'È rimasto. Ha fatto la guardia a un\'acqua. L\'ho sentita cantare.', 'È rimasto. Poi è entrato. Mi ha portato da mangiare undici volte.'];
async function finale(C, s) {
  C.music('ninna'); for (const [q, t] of FINI()[s]) { await C.fade(1, 700); await palco(C, q); await C.fade(0, 1000); await D(C, t); }
  C.music(null); C.sfx('bell'); C.post('wave', 1.6); await C.wait(1300); C.sfx('bell'); await C.fade(1, 1500); C.post('wave', 0);
  await palco(C, 'sessantadue'); C.music('brina'); await C.fade(0, 1600);
  await D(C, `| Neve. Un forte. Un sergente con i capelli ancora scuri, che non la conosce.
    | La donna con il mantello rosso tira fuori un quadernetto. Le dita sono fredde, ma la mano è ferma. Scrive.
    | «*Sessantuno. ${RIGA[s]}*»
    @wait 700
    | Sotto, dopo un po': «*Ci ha trovati lo stesso.*»
    | E ancora sotto, calcando: «*La prossima volta non deve restare. Deve passare quel ponte, con loro. E odiarmi quanto basta per non voltarsi. Quando saranno dietro l'acqua, non cercare a nord.*»
    holtEs n| Capitana? Hanno trovato un bambino, giù alla strada. È solo. Avrà quattro anni.
    ilariaEs n| Lo so. ...Volevo dire: fatelo entrare.`); C.spawn('bimboEs', 14, 20.6, 'right'); await D(C, `@walk bimboEs 16.8 18.6 34
    bimboEs n| Buonasera.
    | Lei si inginocchia nella neve. Dalla borsa prende una sciarpa rossa, rammendata tante volte. Gliela mette al collo. Tocca terra.
    bimboEs s| È troppo lunga.
    ilariaEs n| Devi crescere.
    @wait 700
    bimboEs n| Noi ci conosciamo?
    @wait 900
    ilariaEs t| No. Ancora no.
    ilariaEs f| Stringila. Fa freddo.
    | Ci vorranno ancora trentotto mondi.`); await C.fade(1, 1500);
  chiudi('ese1', s - 1); S.obj = ''; S.flags.finita = 1; await C.narr(`«${storia('ese1').fini[s - 1]}»`); C.save(); C.theEnd();
}
export const sere = [primaSera, secondaSera, terzo];
export const OBIETTIVI51 = ['Guardati intorno a Ponteluce, senti Dario, poi torna al forte', 'Segui la pista nel bosco, senti Dario, poi torna al forte', 'Guarda la cascata prima che arrivi il commissario'];
export const SALE51 = 'È notte: cerca il sale nel comando';
export const CHIEDE51 = ['Tornare al forte?', 'Tornare al forte?', 'Posare il sacco di sale e aspettare?'];
