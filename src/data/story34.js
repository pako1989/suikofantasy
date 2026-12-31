// Carta bianca: dialoghi, scelte e finali. ATTENZIONE: contiene tutta la trama di questa storia.
// Tre giorni su un'isola che non è su nessuna carta: la carta la disegna chi gioca, e dove passa la strada si passa davvero.
// Non deve anticipare nulla della storia principale. Posizioni e inneschi stanno in scene34.js.
import { S } from '../state.js';
import { D, F, set } from './story.js';
import { CHATS } from './chats.js';
import { chiudi, storia } from './storie.js';
import { carta } from '../carta.js';

export const PALCHI34 = {};
const palco = (C, id) => PALCHI34[id](C);
export const NOMI34 = { marziaCb: 'Marzia', gaspareCb: 'Gaspare', pilarCb: 'Pilar', falkCb: 'Il commodoro Falk', sestiliaCb: 'Sestilia', ubaldoCb: 'Ubaldo', oriaCb: 'Oria', nuccioCb: 'Nuccio', lelioCb: 'Maestro Lelio', portaCb: 'Il portatore' };

// ---------------------------------------------------------------- Le tre carte
// posti: i luoghi da toccare. muri: dove non si passa. fisse: pezzi già a inchiostro
export const CARTE = {
  1: { titolo: 'Dalla spiaggia alla sorgente', dice: 'I pezzi di sentiero sono contati. Dove passa la strada, si passa davvero.', w: 5, h: 6, da: 1, a: 3, tessere: { dritto: 5, curva: 6, trivio: 1 },
    posti: [{ id: 'relitto', x: 0, y: 3, n: 'Relitto', d: 'Un albero di nave, in mezzo agli alberi veri.' }, { id: 'grotta', x: 4, y: 3, n: 'Grotta', d: 'Ne esce aria calda, come da una bocca.' }, { id: 'ponte', x: 2, y: 1, n: 'Ponte', d: 'Di corda. Su un\'isola dove non c\'è nessuno.' }], muri: [[2, 3, 'monte'], [1, 1, 'bosco'], [4, 1, 'acqua']] },
  2: { titolo: 'Dalla sorgente alla valle', dice: 'La valle c\'è: si vede il fumo. Il resto è bianco.', w: 5, h: 6, da: 3, a: 1, tessere: { dritto: 5, curva: 6, trivio: 1 },
    posti: [{ id: 'palude', x: 4, y: 2, n: 'Palude', d: 'Bolle. Ogni tanto una bolla dice qualcosa.' }, { id: 'campana', x: 0, y: 3, n: 'Campana', d: 'Una campana di bronzo appesa a un ramo.' }, { id: 'pietre', x: 2, y: 1, n: 'Pietre', d: 'Sassi in fila. Troppo in fila.' }], muri: [[2, 3, 'acqua'], [3, 1, 'bosco'], [0, 1, 'monte']] },
  3: { titolo: 'Dalla valle alla cima', dice: 'I nomi li ha messi Nuccio. Marzia per una volta non ha corretto niente.', w: 5, h: 6, da: 2, a: 2, tessere: { dritto: 4, curva: 7, trivio: 1 },
    posti: [{ id: 'zia', x: 0, y: 2, n: 'Zia Pietra', d: 'Un masso che sembra una zia. Nuccio la saluta.' }, { id: 'zitti', x: 4, y: 2, n: 'Zitti Tutti', d: 'Qui non si grida. Il posto risponde.' }, { id: 'coperta', x: 2, y: 4, n: 'La Coperta', d: 'Un prato dove si dorme bene. Provato.' }], muri: [[2, 2, 'monte'], [1, 4, 'bosco'], [3, 0, 'monte']] },
};
export const giorno = () => S.flags.giornoCb || 1, strada = n => (S.flags.stradaCb || {})[n] || [], passati = k => [1, 2, 3].some(n => strada(n).includes(k));
export async function disegna(C, n) {
  const r = await carta(CARTE[n]); S.flags.stradaCb = { ...S.flags.stradaCb, [n]: r.strada }; for (const k of r.strada) await LUOGHI[k](C);
}
const mandata = () => S.flags.mandataCb; // la seconda sera: 0 la carta vera, 1 una carta falsa, 2 niente

// ---------------------------------------------------------------- 0. L'ufficio
export async function prologo(C) {
  await palco(C, 'ufficio'); C.music('memoria'); await C.fade(0, 1200);
  await D(C, `| Regio Ufficio delle Carte, terzo piano. Qui si ricopia il mondo, a mano, da centododici anni.
    | Marzia Quadri ha ventisette anni, due matite nei capelli, e non è mai stata in nessuno dei posti che disegna.
    marziaCb n| Carta milleduecentosei. Costa, porti, fari. E la macchia.
    | In mezzo al mare c'è una macchia bianca. C'è su tutte le carte, sempre nello stesso punto. Marzia l'ha ricopiata milleduecentosei volte.
    marziaCb n| Maestro. Che cos'è, qui?
    lelioCb n| Una macchia.
    marziaCb n| Me l'ha detto anche quando avevo quattordici anni.
    lelioCb n| E lei ha ancora la risposta giusta. Si congratuli.
    @wait 500
    marziaCb d| Le macchie vengono tutte diverse. Questa viene sempre *uguale*.
    | Maestro Lelio sistema il calamaio. Non era storto.
    lelioCb n| Ripassi il bordo, Quadri. Con attenzione. È la parte più importante.
    @sfx knock ; wait 300
    falkCb n| È permesso? Cerco qualcuno che sappia disegnare quello che vede.
    lelioCb s| Commodoro. Noi disegniamo quello che si *sa*.
    falkCb n| Appunto. Per quello non ho bisogno di nessuno.
    | Il commodoro Falk mette un dito sulla macchia. Ha l'aria di uno che quel dito, lì, lo ha già messo molte volte.
    falkCb n| Ho una barca, due persone e un gabbiano. Tre giorni. Voglio questa macchia piena.
    marziaCb s| C'è *qualcosa*, lì sotto?
    falkCb n| Me lo dirà lei. Un approdo, l'acqua, i sentieri. Se ci sono orme, disegni anche le orme.
    lelioCb a| La signorina Quadri soffre il mare.
    marziaCb n| Non lo so. Non l'ho mai visto.
    @wait 600
    lelioCb t| ...Appunto.
    falkCb n| Ogni sera mi manderà una copia con il gabbiano. Si parte domani. È il nove di ottobre: mi sembra un buon giorno.
    | Marzia infila la terza matita nei capelli. Non ce n'era più bisogno, ma le mani volevano fare qualcosa.`);
  await C.fade(1, 900); await C.card('Carta bianca', 'Tre giorni in una macchia', 3600);
  await palco(C, 'spiaggia'); C.music('porto'); await C.fade(0, 1200);
  await D(C, `pilarCb r| Terra! Terra! Duecentodue passi di spiaggia, li ho già contati, venite, è *bellissima*, c'è un granchio che mi odia!
    gaspareCb n| Io sto un momento seduto.
    marziaCb n| Soffre il mare?
    gaspareCb n| No. Soffro la terra. Ventidue anni da palombaro. Sott'acqua almeno sai sempre dov'è il su.
    | Gaspare guarda il bosco. Il bosco, che è fatto di alberi, non fa niente. A Gaspare non basta.
    marziaCb n| Un momento. Il promontorio è a nord-ovest. Io lo avevo immaginato a nord.
    pilarCb n| E che differenza fa?
    marziaCb d| Quarantacinque *gradi* di differenza.
    @sfx passo ; wait 300
    | Apre il foglio sulle ginocchia. È bianco. È il primo foglio della sua vita che non ha niente sotto da ricopiare.
    marziaCb t| Non so da dove si comincia.
    gaspareCb n| Dai piedi, direi. Dove sono i piedi?
    marziaCb s| ...Qui.
    gaspareCb f| E allora fai un puntino.
    | Fa un puntino. Il vento, che stava per portarsi via il foglio, ci ripensa.`);
  S.obj = 'Guardati intorno, poi disegna la strada al tavolino da campo'; S.flags.giornoCb = 1;
}

// ---------------------------------------------------------------- 1. Dalla spiaggia alla sorgente
export async function primoGiorno(C) {
  await disegna(C, 1); await palco(C, 'bosco'); C.music('bosco'); await C.fade(0, 900);
  await D(C, `pilarCb n| Quattromila e undici, quattromila e dodici... Avete visto? Quell'albero ci segue.
    gaspareCb s| Gli alberi non seguono.
    pilarCb n| Ecco, bravo, diglielo.
    | Non è l'albero. È un pezzo di nebbia, basso, della misura di un cane. Ha annusato la carta. Poi ne ha chiamati altri.
    marziaCb a| Giù! È carta da *duecento grammi!*`);
  await C.battle('nebbieCb'); await D(C, `gaspareCb n| Mordono, ma non fanno male. È come litigare con un cuscino.
    marziaCb s| Dove hanno leccato, il disegno è sparito.
    | Il sentiero, sulla carta, adesso ha un buco bianco. Marzia lo ridisegna. Il pezzo di bosco lì davanti, che un momento fa era sfocato, torna nitido.
    @wait 500
    marziaCb s| ...L'avete visto anche voi?
    pilarCb n| Io ho visto un'isola che ti dà ragione. Non ti ci abituare.`);
  await C.fade(1, 900); await seraUno(C);
}
const LUOGHI = {
  async relitto(C) {
    await palco(C, 'relitto'); C.music('memoria'); await C.fade(0, 900);
    await D(C, `| Un albero maestro, dritto in mezzo ai pini. Intorno, il bosco gli è cresciuto addosso, per educazione.
      gaspareCb n| Questa nave non è affondata. L'hanno *smontata*. Guardate i chiodi.
      pilarCb n| Quali chiodi?
      gaspareCb n| Ecco. Non ce n'è uno. Li hanno tolti tutti e messi via. Il mare non mette via niente.
      | Su un'asse resta mezzo nome: STANZA.
      marziaCb n| Un nome che finisce in «stanza». Lontananza. Speranza no... Abbondanza.
      gaspareCb c| *Costanza*. Persa con tutti a bordo, trent'anni fa. L'ho cercata sul fondo per due inverni. Ecco perché non la trovavo.`); set('relittoCb'); await C.fade(1, 700);
  },
  async grotta(C) {
    await palco(C, 'grotta'); C.music('memoria'); await C.fade(0, 900);
    await D(C, `| La grotta respira. Dentro ci sono file di barattoli, e nei barattoli qualcosa di bianco.
      pilarCb n| Latte?
      | Pilar ci mette un dito. Il dito non c'è più.
      pilarCb s| *Il mio dito!*
      gaspareCb n| C'è ancora. Lo sento, mi stai stringendo la manica.
      marziaCb s| È inchiostro bianco. In ufficio ne arriva una cassa all'anno. Io credevo che servisse per gli errori.
      | Marzia lava il dito di Pilar con l'acqua della borraccia. Torna, un po' alla volta, cominciando dall'unghia.
      marziaCb n| Maestro Lelio non fa mai errori. E lo finisce sempre.`); set('grottaCb'); await C.fade(1, 700);
  },
  async ponte(C) {
    await palco(C, 'ponte'); C.music('bosco'); await C.fade(0, 900);
    await D(C, `| Un ponte di corda, sopra un torrente che ha fretta.
      gaspareCb n| Nodo da marinaio. Fatto bene. E la corda è di quest'anno.
      marziaCb n| Il commodoro ha detto che l'isola è disabitata.
      pilarCb n| Ha detto «se ci sono orme, disegni le orme». Chi lo dice, di un posto disabitato?
      @wait 400
      | Al terzo palo, all'altezza di un bambino, qualcuno ha inciso una parola: PONTONE. Sotto, più in piccolo: «lo o chiamato io».
      marziaCb a| Con l'acca. Ci va l'*acca*.
      | Prende il temperino. Poi lo rimette in tasca.`); set('ponteCb'); await C.fade(1, 700);
  },
  async palude(C) {
    await palco(C, 'palude'); C.music('varco'); await C.fade(0, 900);
    await D(C, `| La palude fa le bolle. Una bolla, scoppiando, dice: «permesso».
      gaspareCb s| Ha detto permesso.
      pilarCb n| È gas. È gas educato.
      ${F('correttaCb') ? `| Sul fango non c'è nessuna impronta. Chi veniva dietro ha trovato la strada giusta, disegnata bene.` : `sestiliaCb a| Avete intenzione di guardarmi *ancora per molto?*
      | In mezzo alla palude, fino alla vita, c'è una donna elegantissima. Il cappello è asciutto. È chiaro che ci tiene.
      marziaCb s| Lei ha seguito la mia carta.
      sestiliaCb n| La tua carta dice «sentiero». Questo, cara, è un *brodo*.
      marziaCb n| Io lì avevo disegnato una curva a destra. Qualcuno l'ha girata.
      | Gaspare la tira fuori con due dita. Lei ringrazia il cappello.`}
      | Fra le canne si alza la nebbia, bassa, con troppe zampe.`);
    await C.battle('paludeCb'); if (!F('correttaCb')) await D(C, `sestiliaCb n| Non siamo amici. Sia chiaro. Vi do un'ora di vantaggio, per il fango.\npilarCb f| È quasi simpatica.\nsestiliaCb n| *Quaranta minuti.*`); set('paludeVistaCb'); await C.fade(1, 700);
  },
  async campana(C) {
    await palco(C, 'campana'); C.music('memoria'); await C.fade(0, 900);
    await D(C, `| Appesa a un ramo c'è una campana di nave. Qualcuno la tiene lucida.
      marziaCb n| Ci sono dei segni, dentro. Tacche. A gruppi di sette.
      pilarCb n| Sessantatré. Contate. No, aspetta: sessantatré grandi e undici piccole.
      gaspareCb n| Sulla Costanza erano sessantatré.
      marziaCb s| E le undici piccole?
      | Nessuno lo dice. Però Gaspare, che ha le mani grandi, tocca la tacca più bassa come si tocca la testa di un bambino.
      gaspareCb f| Io li ho pianti per due inverni. Tutti e sessantatré. *Che figura.*`); set('campanaCb'); await C.fade(1, 700);
  },
  async pietre(C) {
    await palco(C, 'pietre'); C.music('memoria'); await C.fade(0, 900);
    await D(C, `| Una fila di pietre bianche attraversa il prato. Marzia si mette in fondo, chiude un occhio, e resta ferma.
      marziaCb s| Questo è un *meridiano*.
      pilarCb n| Un merichi?
      marziaCb d| Una linea per misurare. Precisissima. L'ha fatta uno del mestiere, e a occhio saranno trent'anni.
      | Sull'ultima pietra c'è una sigla: U.B. Marzia la conosce. È in fondo a tutte le carte più belle dell'ufficio.
      marziaCb s| Ubaldo Berri. Il più grande di tutti. È morto in mare quando io non ero ancora nata.
      gaspareCb n| Anche lui?
      pilarCb n| In questo mare la gente muore *benissimo*.`); set('pietreCb'); await C.fade(1, 700);
  },
  async zia(C) {
    await palco(C, 'zia'); C.music('villaggio'); await C.fade(0, 900);
    await D(C, `nuccioCb n| Questa è Zia Pietra. Bisogna salutarla, se no si offende.
      gaspareCb n| Buongiorno, signora.
      | Il masso tace. Nuccio annuisce, soddisfatto.
      nuccioCb f| Le piaci. A mamma non piace nessuno, da qui in su. Dice che dalla cima si vede troppo mare.
      marziaCb n| E che cosa c'è di male, nel mare?
      nuccioCb n| Dice che quando era piccola ci guardava tutti i giorni. Aspettava una barca. Poi un giorno ha smesso, e ha piantato le cipolle.`); set('ziaCb'); await C.fade(1, 700);
  },
  async zitti(C) {
    await palco(C, 'zitti'); C.music('varco'); await C.fade(0, 900);
    await D(C, `nuccioCb n| Qui si parla piano. La Bianca ha l'orecchio fino.
      marziaCb n| Chi è la Bianca?
      nuccioCb n| La nebbia grande. Quella dei cani è la nebbia piccola. Sono i suoi pezzi, quando si annoia.
      ubaldoCb t| È colpa mia. Ho cancellato un'isola con l'inchiostro di qui, e la cancellatura ha imparato a camminare.
      marziaCb s| E ogni volta che in ufficio qualcuno rifà la macchia...
      ubaldoCb n| Lei mangia. Una copia, un boccone.
      @wait 500
      marziaCb t| Milleduecentosei.
      | Lo dice piano. Il posto lo ripete lo stesso, undici volte.`); set('zittiCb'); await C.fade(1, 700);
  },
  async coperta(C) {
    await palco(C, 'coperta'); C.music('ninna'); await C.fade(0, 900);
    await D(C, `| Il prato si chiama La Coperta. Si sdraiano tutti, un momento solo. L'erba tiene la forma.
      pilarCb c| Sapete che non sto contando? È la prima volta. Non so quanti passi siamo da casa.
      gaspareCb n| Ti spaventa?
      pilarCb n| Un po'. Io conto per poter tornare indietro. Da piccola mi hanno lasciata a una fiera, ed erano novecentododici passi. Li ho fatti tutti.
      | Gaspare non dice niente. Si toglie il maglione, e glielo mette sotto la testa.
      nuccioCb f| Vedi? Lo dicevo, che si dorme bene.`); set('copertaCb'); await C.fade(1, 700);
  },
};
async function seraUno(C) {
  await palco(C, 'sorgenteSera'); C.music('fuoco'); await C.fade(0, 1000);
  await D(C, `| La sorgente è calda, e il fuoco è acceso. Il gabbiano del commodoro si chiama Ottavio. Ha mangiato la cena di tutti e tre.
    marziaCb n| Prima copia. Spiaggia, bosco, sorgente. Scala uno a diecimila.
    | Arrotola il foglio e lo lega alla zampa. Sull'anello d'ottone c'è incisa una lettera: una O.
    pilarCb n| O come Ottavio.
    marziaCb n| L'anello è più vecchio di lui. Guarda com'è consumato.
    @sfx wind ; wait 500
    | Ottavio parte. Per un attimo, controluce, sembra che la strada la sappia da sempre.
    gaspareCb n| Posso dire una cosa? Un uomo che paga tre persone per un'isola di solito chiede: c'è oro? C'è carbone? Lui ha chiesto le orme.
    pilarCb n| Forse è un romantico.
    gaspareCb n| Ha gli occhi di uno che dorme poco. Li conosco. Li avevo io, quando cercavo la Costanza.
    @wait 500
    | Si addormentano uno alla volta. L'ultima è Marzia, con la carta sotto la guancia.`);
  await C.fade(1, 900); await C.wait(500); C.sfx('passo'); await C.wait(700); C.env('mattina'); C.music('speranza'); await C.fade(0, 900);
  await D(C, `| Al mattino la carta è piegata in quattro, con cura, accanto alla sua mano. Lei le carte le arrotola.`);
  S.flags.giornoCb = 2; S.obj = 'Controlla la carta al tavolino della sorgente';
}
// La mattina del secondo giorno: qualcuno ha girato un pezzo di strada. Correggerlo o no cambia chi si incontra, e come
export async function controlla(C) {
  await D(C, `| Marzia la guarda come si guarda una stanza in cui è entrato qualcuno.
    marziaCb d| Questa curva andava a destra. Adesso va a sinistra.
    pilarCb n| Sicura? Magari ieri sera, con il sonno...
    marziaCb a| Io ho sonno da *tredici anni* e non ho mai girato una curva.
    gaspareCb s| Allora stanotte qualcuno si è seduto qui, ha disegnato, e ha riavvolto pure la tua coperta.
    marziaCb n| E disegna bene. Guarda il tratto. Meglio di me.
    @wait 400
    pilarCb n| C'è un'altra cosa. Laggiù, sulla spiaggia. Fumo. Qualcuno ci viene dietro, con una copia della tua carta.`);
  const r = await C.choose('La curva girata', ['Correggerla: una carta sbagliata fa male a qualcuno', 'Lasciarla così, e vedere che cosa succede']);
  if (r === 0) { set('correttaCb'); await D(C, `marziaCb d| La correggo. Una carta non deve scegliere chi si perde.\ngaspareCb n| Anche se chi segue non ci vuole bene?\nmarziaCb n| Soprattutto.`); }
  else await D(C, `marziaCb n| Chi l'ha girata voleva fermare qualcuno. Vorrei sapere chi, prima di dargli torto.\npilarCb f| La signorina Quadri lascia un *errore*. Segnatevi la data.`);
  S.flags.curvaCb = 1; S.obj = 'Disegna la strada per la valle, al tavolino della sorgente';
}

// ---------------------------------------------------------------- 2. Dalla sorgente alla valle
export async function secondoGiorno(C) {
  await disegna(C, 2); await palco(C, 'gola'); C.music('guerra'); await C.fade(0, 900); const a = F('correttaCb'), b = F('paludeVistaCb');
  await D(C, `${a ? `sestiliaCb f| Ah, eccovi! Una carta *deliziosa*, cara. Ho fatto in due ore quello che voi avete fatto in due giorni.
      marziaCb s| L'ha avuta dal commodoro?
      sestiliaCb n| L'ho avuta da un gabbiano. Si ferma volentieri, per un'acciuga.` : b ? `sestiliaCb n| Quaranta minuti. Sono stata di parola.
      pilarCb n| Ha ancora un'alga sul bavero.
      sestiliaCb n| È una *spilla*.` : `sestiliaCb a| Voi! Chi ha disegnato quella curva? Ho perso in un pantano due portatori, una tenda e il servizio da tè!
      gaspareCb s| Persi *persi?*
      sestiliaCb n| Sono usciti. Il tè no.`}
    sestiliaCb d| Sestilia Vane, tesori e affini. Una nave persa con tutti a bordo, un'isola che nessuno segna, un commodoro che paga in anticipo. Io so fare le somme.
    marziaCb n| Qui non c'è nessun tesoro.
    sestiliaCb n| C'è sempre un tesoro. Si tratta di capire chi lo sta *nascondendo*. La carta, prego.
    | Marzia se la stringe al petto. È la prima cosa che abbia mai fatto che non sia la copia di un'altra.
    marziaCb a| Questa no.`);
  await C.battle(a ? 'sestiliaCb' : 'sestiliaFangoCb');
  await palco(C, 'gola2'); await C.fade(0, 700); await D(C, `sestiliaCb n| Un momento. Il cappello.
    | Si rimette il cappello. Poi, dietro di loro, vede qualcosa, e il monocolo le cade.
    @sfx bell ; wait 500
    ubaldoCb n| Avete finito? Perché di sotto si mangia, e a Oria non piace chi arriva tardi.
    | Un vecchio con una corona di piume, un pennellino dietro l'orecchio, e le dita bianche. Così bianche che la punta di un indice non si vede.
    marziaCb s| Lei ha girato la mia curva.
    ubaldoCb f| E tu te ne sei accorta. Trent'anni che la gente si perde in quella palude, e mai nessuno che dicesse: *la curva*.
    ${passati('pietre') ? `marziaCb s| U.B. Le pietre. Lei è... lei è *morto*.` : `marziaCb s| Quel tratto. Io lo ricopio da tredici anni. Lei è Ubaldo Berri. Lei è *morto*.`}
    ubaldoCb n| Sì, me l'hanno detto. Venite, che si fredda.`);
  await C.fade(1, 1000); await villaggio(C);
}
async function villaggio(C) {
  await palco(C, 'villaggio'); C.music('villaggio'); await C.fade(0, 1200);
  await D(C, `| Nella valle c'è un paese fatto di nave. Il timone è la porta di una casa. Le vele sono tende. La polena, una donna di legno senza naso, fa la guardia al pollaio.
    ${passati('campana') ? `gaspareCb t| Sessantatré. E undici piccoli.` : `gaspareCb t| La Costanza. Sono... sono *tutti qui?*`}
    oriaCb a| Ubaldo. Ne avevi detto uno. Questi sono quattro, e una ha le piume in testa.
    sestiliaCb n| *Fagiano*, prego.
    ubaldoCb n| La ragazza ha riempito la macchia, Oria. In due giorni. Prima o poi doveva nascere, una che chiedeva che cos'era.
    @wait 400
    oriaCb n| Allora ascolti, signorina. La Costanza portava sessantatré persone a una miniera. Non ci andavano: ce le *portavano*. Comprate, con la ricevuta. Io avevo quattordici anni, e viaggiavo con il vestito buono, perché la nave era di mio padre.
    marziaCb s| Suo padre.
    oriaCb n| Sono scesa nella stiva a cercare il gatto. Ho trovato loro. Quella notte ho rubato una chiave.
    | Lo dice pulendo una cipolla. La pulisce molto bene.
    oriaCb n| La nave si è fermata qui. L'abbiamo smontata, per non avere la tentazione. E poi è arrivato lui, a cercarci.
    ubaldoCb n| Mi avevano mandato a fare la carta. Ho visto i bambini che imparavano a nuotare. Allora ho preso l'inchiostro bianco, e l'isola non c'era più.
    marziaCb s| E la macchia? La macchia è su *tutte* le carte. Chi la...
    @wait 600
    ubaldoCb t| Ho scritto a un amico. Il mio allievo più bravo. Gli ho chiesto di rifarla, a mano, a ogni copia, per sempre. Un tipo severo. Porta la visiera verde?
    marziaCb c| «Ripassi il bordo, Quadri. È la parte più importante.»
    | Trent'anni di macchie sempre uguali. Marzia pensava che fosse l'unica cosa che Maestro Lelio facesse senza cura.
    gaspareCb n| Signora Oria. Suo padre come si chiama?
    oriaCb n| Si chiamava Falk. Ha firmato la perdita dopo quaranta giorni. Quaranta. Li ho contati dalla cima.`);
  S.obj = 'Parla con chi vive nella valle, poi raggiungi Ottavio sul tetto della cambusa'; S.flags.giornoCb = 3;
}
// La seconda sera: che cosa si manda al commodoro
export async function gabbiano(C) {
  await palco(C, 'tetto'); C.music('fuoco'); await C.fade(0, 900);
  await D(C, `| Ottavio aspetta sul tetto, con la zampa già alzata. Qualcuno gli ha dato un'acciuga. Lui non dice chi.
    marziaCb t| Sull'anello c'è una O. O come *Oria*.
    pilarCb n| Quindi il gabbiano era suo.
    gaspareCb n| E lui l'ha tenuto. Cioè, avrà tenuto suo nonno. I gabbiani non durano così tanto.
    marziaCb n| Ha chiesto le orme. Non cercava un'isola.
    @wait 500
    gaspareCb n| Cercava la figlia. Però la nave era la sua, e i sessantatré pure. Le due cose sono vere tutte e due. È questo il brutto.
    pilarCb n| E se gli mandiamo la carta, viene. E dietro di lui vengono le ricevute.
    | Marzia ha due fogli sulle ginocchia. Uno è finito. L'altro è ancora bianco.`);
  const r = await C.choose('Che cosa si lega alla zampa di Ottavio?', ['La carta vera', 'Una carta bellissima, e tutta falsa', 'Niente. Solo un\'acciuga']);
  S.flags.mandataCb = r; await D(C, [`marziaCb d| La carta vera. Ma ci scrivo sopra una cosa.\n| Scrive: «Venga da solo». Poi rilegge, e aggiunge: «Per favore».`, `| Marzia Quadri, che corregge i bambini sui ponti, disegna tre scogli che non esistono, una baia inventata e un vulcano.\npilarCb r| Un *vulcano?*\nmarziaCb g| Piccolo.`, `marziaCb n| Niente. Se uno aspetta trent'anni, un'altra sera la sa aspettare.\n| Ottavio guarda la zampa vuota. Poi mangia l'acciuga, e parte lo stesso.`][r]);
  await D(C, `@sfx wind ; wait 500
    oriaCb n| Avete mandato qualcosa.
    | È salita dalla scala senza far rumore. Ha in braccio Nuccio, che dorme con un carboncino in mano.
    oriaCb n| Non mi dica che cosa. Se me lo dice, poi devo decidere io se arrabbiarmi.
    marziaCb n| Lei che cosa vorrebbe?
    @wait 500
    oriaCb t| Che mi avesse cercata un giorno in più. Quarantuno. Mi bastava quarantuno.
    | Ubaldo, giù nel cortile, sta spegnendo le lanterne. All'ultima si ferma, con la mano a mezz'aria. Poi la lascia accesa.`);
  await C.fade(1, 1000); S.flags.notteCb = 1; S.obj = 'È mattina. Disegna con Nuccio la strada per la cima';
}

// ---------------------------------------------------------------- 3. Dalla valle alla cima
export async function terzoGiorno(C) {
  await palco(C, 'nomi'); C.music('speranza'); await C.fade(0, 900); const r = mandata();
  await D(C, `nuccioCb n| Tu fai le strade. I nomi li ho già fatti io.
    | Tira fuori un foglio unto. È la carta più sbagliata che Marzia abbia mai visto. Il nord è dove abita la nonna di un altro.
    marziaCb n| Perché questo si chiama «Zitti Tutti»?
    nuccioCb n| Perché lì si sta zitti tutti.
    marziaCb s| ...È il nome più preciso che abbia mai *letto*.
    @sfx quake ; shake .4
    ubaldoCb s| La nebbia grande. Si è svegliata. C'è una barca.
    ${['oriaCb n| Una sola?\npilarCb n| Una sola. Una persona sola. Rema malissimo.', 'pilarCb n| È finita sugli scogli. Quelli veri, stavolta. Tre lance, dodici uomini, e lui in piedi davanti a tutti.\nmarziaCb t| Ho disegnato una baia dove non c\'era. Volevo che si perdessero. *Non così.*', 'pilarCb n| Una lancia. Segue Ottavio. Ha seguito il gabbiano, senza carta, tutta la notte.'][r]}
    ubaldoCb a| La Bianca non sa chi è buono e chi no! Sa solo che qualcuno viene. Dalla cima la si può fermare, ma ci vuole una strada!
    marziaCb d| Allora la faccio.`);
  await disegna(C, 3); await vetta(C);
}
async function vetta(C) {
  await palco(C, 'vetta'); C.music('guerra'); await C.fade(0, 900); const r = mandata();
  await D(C, `| In cima non c'è più il cielo. C'è una cosa bianca, grande come una cattedrale, fatta di tutto quello che non si è voluto disegnare.
    falkCb n| È qui che finisce il sentiero?
    | Il commodoro è salito dall'altra parte. ${['Solo. In tasca ha un foglio che dice «per favore».', 'Zoppica. Ha dietro due marinai, e li sta tenendo in piedi lui.', 'Fradicio. Ha una piuma di gabbiano sulla spalla.'][r]}
    oriaCb a| *Quaranta giorni!*
    | Lo grida a un vecchio che non vede da trent'anni. È la prima cosa che le è venuta.
    falkCb t| Quaranta giorni con le navi. Poi mi hanno tolto le navi. Allora ho mandato l'uomo migliore che avevo, da solo. È tornata una lettera. Diceva: *non c'è niente*.
    | Oria si gira, piano. Ubaldo ha smesso di avere un'aria simpatica.
    oriaCb s| Ubaldo.
    ubaldoCb t| Avevi quattordici anni, e piangevi tutte le sere. Io ho pensato: se le dico che lui la cerca, scende alla spiaggia e gli fa un segnale. E con lui arrivano le ricevute.
    oriaCb s| Tu mi hai lasciato credere che...
    ubaldoCb c| Trent'anni. Ogni sera ho pensato: domani.
    falkCb t| La nave era mia. La stiva era mia. Ho firmato senza leggere, perché leggere era scomodo. Quando ho letto, tu eri già partita. Non sono venuto a riprendermi nessuno. Sono venuto a vedere se c'erano le orme.
    @sfx quake ; shake .8 ; flash
    pilarCb s| Scusate! Bellissimo! Ma la nebbia *ci mangia!*
    marziaCb d| Non ci mangia. Ha fame di bianco. E io ho ancora mezza boccetta di *nero*.`);
  if (passati('zitti')) { set('pianoCb'); await D(C, `nuccioCb n| Parlate piano! Ha l'orecchio fino!\n| Abbassano la voce tutti insieme. La Bianca si sporge per sentire, e scopre il fianco.`); }
  if (passati('zia')) await D(C, `| Nuccio saluta Zia Pietra da lontano. La nebbia, che non saluta mai nessuno, ci va a sbattere contro.`);
  if (passati('coperta')) await D(C, `gaspareCb f| Io ho dormito mezz'ora in un prato. Mi sento un leone.`);
  await C.battle(passati('zitti') ? 'biancaPianoCb' : 'biancaCb');
  C.music('memoria'); await D(C, `| La Bianca si abbassa. Quello che resta è nebbia vera, di quella che bagna le scarpe.
    | Da quassù si vede tutta l'isola.`);
  set('cimaCb'); S.obj = 'La nebbia si è abbassata. Quando vuoi, finisci la carta sulla pietra in mezzo';
}
export async function finali(C) {
  await palco(C, 'dopo'); C.music('memoria'); await C.fade(0, 1200);
  await D(C, `| Marzia finisce l'ultima linea della costa, e il cerchio si chiude.
    marziaCb s| È finita. È... ha una forma di *pera*.
    nuccioCb f| Io l'ho sempre chiamata Pera.
    @wait 500
    falkCb n| Signorina, il lavoro è suo. Io ho chiesto una carta e non ho più il diritto di averla.
    oriaCb n| Se esce di qui, arrivano le navi. Quelle buone e quelle altre.
    sestiliaCb n| Per la cronaca: il mio tesoro sarebbero sessantatré persone vive e una cipolla. Non so nemmeno a chi *venderlo*. Ho perso la giornata.
    | Però non se ne va. Si è seduta su un sasso, e aspetta di sapere come finisce.
    ubaldoCb t| Io ho deciso per tutti, una volta. Non voglio più nemmeno un voto.`);
  const r = await C.choose('Che cosa ne fa Marzia della carta?', ['La pubblica, con sotto tutti i nomi e tutte le ricevute', 'La nasconde, e la macchia la rifà lei', 'La lascia a chi ci abita, insieme al calamaio']);
  S.flags.fineCb = r; await [pubblica, nasconde, lascia][r](C); await chiude(C, r);
}
async function pubblica(C) {
  await D(C, `marziaCb d| Una macchia protegge finché nessuno chiede. Io ho chiesto. Dopo di me chiederà un altro, e magari non dirà «per favore».
    oriaCb n| E le ricevute?
    falkCb d| Le ho io. Tutte. Le ho tenute per averne vergogna. Adesso serviranno a qualcosa.`);
  await C.fade(1, 1200); await palco(C, 'finUfficio'); C.music('speranza'); await C.fade(0, 1400);
  await D(C, `| La carta milleduecentosette è appesa all'ingresso del Regio Ufficio. Sotto ci sono settantaquattro nomi, e quattro pagine firmate da un commodoro.
    | Al processo Falk ha risposto a tutto. Alla fine gli hanno chiesto se aveva qualcosa da aggiungere. Ha detto: «Quarantuno».
    lelioCb n| Quadri. Trent'anni di lavoro. Li ha buttati in una settimana.
    marziaCb n| Mi dispiace, Maestro.
    lelioCb n| Il bordo della costa, a est.
    marziaCb s| È sbagliato?
    @wait 600
    lelioCb c| È *bellissimo*.
    | Si toglie la visiera. Sotto ha la fronte più chiara, come i muri dove c'era un quadro.
    | A Pera adesso arriva una nave al mese. Porta sapone, posta, qualche parente. Una volta al mese, al molo, c'è una donna che dice di essere lì per il sapone.
    oriaCb n| È in ritardo.
    falkCb n| C'era vento.
    oriaCb n| ...Tenga. Sono cipolle. *Non* è un regalo.`);
}
async function nasconde(C) {
  await D(C, `marziaCb n| Maestro Lelio la fa da trent'anni. Gli tremano le mani. Tra poco verrà storta, e qualcuno se ne accorgerà.
    ubaldoCb s| È un lavoro per tutta la vita, ragazza.
    marziaCb f| Lo faccio già da tredici anni. Solo che non lo *sapevo*.`);
  await C.fade(1, 1200); await palco(C, 'finMacchia'); C.music('ninna'); await C.fade(0, 1400);
  await D(C, `| Regio Ufficio delle Carte, terzo piano. Carta milleduecentosette. Costa, porti, fari.
    | Marzia prende il pennellino. Maestro Lelio, dall'altro banco, fa finta di niente così forte che si sente.
    lelioCb n| Com'era, il mare?
    marziaCb n| Quale mare? Io soffro il mare.
    @wait 600
    lelioCb f| Ripassi il bordo, Quadri.
    marziaCb f| È la parte più importante.
    | La macchia viene uguale. Quasi. Chi la guardasse con la lente troverebbe, nell'angolo a sud, una cosa piccolissima, a forma di pera.
    | Una mattina è arrivata una ragazzina, a imparare il mestiere. Ha dodici anni e due matite nei capelli.
    marziaCb n| Domande?
    | La ragazzina mette un dito in mezzo al mare. Dice: che cos'è, qui?
    @wait 700
    marziaCb c| Una macchia.
    | Poi le prende la mano, e glielo fa toccare di nuovo, più piano.`);
}
async function lascia(C) {
  await D(C, `| Marzia posa la carta davanti a Oria. Poi ci mette accanto il calamaio nero e quello bianco. Tutti e due.
    marziaCb d| Trent'anni fa ha deciso Ubaldo. Oggi non decido io. È casa vostra: *disegnatela voi*.
    oriaCb s| E se la bruciamo?
    marziaCb t| ...È carta da duecento grammi. Ci mette un po'. Però brucia.`);
  await C.fade(1, 1200); await palco(C, 'finPera'); C.music('festa'); await C.fade(0, 1400);
  await D(C, `| Hanno discusso per undici giorni. Ha votato anche Zia Pietra, per mezzo di Nuccio.
    | Alla fine la carta l'hanno fatta. A mano, tutti, un pezzo per uno. Il nord è dove abita la nonna di un altro. C'è una strada per arrivare, e una riga sotto: «Bussare».
    oriaCb n| Gli ho detto che può venire la domenica. In fondo alla tavola. A sbucciare.
    falkCb n| Le cipolle fanno piangere.
    oriaCb n| *Lo so.* È per quello che gliele do.
    ubaldoCb n| Io posso sedermi?
    | Oria ci pensa. Ci pensa da undici giorni. Poi sposta una sedia, con il piede, senza guardarlo.
    marziaCb s| Avete scritto PONTONE. Senza... «Lo ho chiamato io». Con l'*acca!*
    nuccioCb f| L'ho corretto. Me l'ha detto Pilar che ci tenevi.
    pilarCb n| Novecentododici passi dal molo a qui. Li ho contati. Così so dove tornare.
    | Marzia toglie le matite dai capelli, tutte e tre, e le lascia sul tavolo. Il vento se ne accorge subito.`);
}
async function chiude(C, r) { await C.fade(1, 2000); await C.card('Carta bianca', storia('carta').fini[r], 4600); chiudi('carta', r); set('finita'); S.obj = ''; C.save(); C.theEnd(); }

// ---------------------------------------------------------------- Chi si incontra, quando si cammina
export const VOCI34 = {
  gaspare: () => giorno() === 1 ? `gaspareCb n| Quel cespuglio si è mosso.\nmarziaCb n| È il vento.\ngaspareCb n| Sott'acqua il vento non c'è. Un problema in meno.` : giorno() === 2 ? `gaspareCb n| Ho dormito con una mano sull'albero. Così, se si spostava, me ne accorgevo.` : `gaspareCb t| Quel signore laggiù, con il cappello di paglia. Il suo nome ce l'ho scritto su un quaderno, fra i morti. L'ho cancellato stamattina. Mi tremava la mano.`,
  pilar: () => giorno() === 1 ? `pilarCb n| Dal tavolino alla barca, quaranta passi. Dalla barca al granchio, sei. *Cinque.* Si avvicina!` : giorno() === 2 ? `pilarCb n| Ho mandato su l'aquilone, stamattina. Il filo diceva sud, la tua carta diceva sud. Vuol dire che uno dei due sta imparando.` : `pilarCb f| Qui mi hanno chiesto come mi chiamo, e poi se ho fame. In quest'ordine. Di solito è: che cosa vendi.`,
  falk: () => `falkCb n| Quarantuno.\nmarziaCb n| Come?\nfalkCb t| Me l'ha detto adesso. Le bastava un giorno in più. L'ho sempre saputo contare, io, il carico.`,
  ubaldo: () => F('cimaCb') ? `ubaldoCb t| Non mi ha ancora gridato. È peggio. A lui ha gridato subito.` : F('ubaldoVistoCb') ? `ubaldoCb n| La tua costa a est. La linea trema.\nmarziaCb n| Ero in piedi su un *granchio*.\nubaldoCb f| Lasciala. È l'unica costa che ho visto in vita mia che si capisce chi la guardava.` : (set('ubaldoVistoCb'), `ubaldoCb n| Lelio mette ancora la virgola dopo «scala»?\nmarziaCb n| Sempre.\nubaldoCb f| Gliel'ho insegnato io. È sbagliato. Non ho mai avuto il coraggio di dirglielo.\n@wait 400\nubaldoCb t| Sono bravo a non dire le cose. È un talento che ti rovina piano.`),
  oria: () => F('cimaCb') ? `oriaCb n| È invecchiato. Io me lo ricordavo alto.\n@wait 400\noriaCb t| Non lo guardo. Dico solo che da qui si vede.` : `oriaCb n| Se ha intenzione di stare lì in piedi, tenga questo.\n| È un coltello. L'altro oggetto è una cipolla.\noriaCb n| Mio padre non ha mai sbucciato niente in vita sua. Non so perché ci penso adesso.`,
  nuccio: () => F('cimaCb') ? `nuccioCb n| La nebbia adesso ha un nome. Si chiama Bianca Piccola.\nmarziaCb n| Come si scrive?\nnuccioCb n| Piano.` : `nuccioCb n| Tu sei quella che fa le carte? Io faccio i *nomi*. È più difficile.\nmarziaCb n| Perché?\nnuccioCb n| Perché poi uno ci deve andare d'accordo.`,
  sestilia: () => `sestiliaCb n| Mi hanno dato una scodella di zuppa. Senza chiedermi niente in cambio.\nmarziaCb n| E lei?\nsestiliaCb s| Sto cercando di capire dov'è la *trappola*. Sono alla terza scodella.`,
};

// ---------------------------------------------------------------- A riposo
CHATS.push(
  { id: 'cbPalombaro', storia: 'carta', t: 'Dov\'è il su', who: ['marziaCb', 'gaspareCb'], bond: 'scandaglioCb', if: () => true, txt: `marziaCb n| Perché hai smesso, con il mare?
gaspareCb n| Cercavo gente. Le famiglie pagavano, io scendevo. Ho trovato molte cose. Gente viva, mai.
marziaCb t| Mi dispiace.
gaspareCb n| Una signora, ogni volta, mi dava una sciarpa per suo figlio. «Se lo trovi, avrà freddo.» Ho a casa undici sciarpe.
| Marzia non sa che cosa si dice. Disegna un angolo di costa. Poi, accanto, una sciarpa. Non è in scala.` },
  { id: 'cbPassi', storia: 'carta', t: 'Contare', who: ['marziaCb', 'pilarCb'], bond: 'aquiloneCb', if: () => giorno() >= 2, txt: `pilarCb n| Tu correggi e io conto. È la stessa malattia.
marziaCb a| Non è una malattia. È *precisione*.
pilarCb n| Se smetto di contare mi sembra che il posto sparisca. A te?
@wait 500
marziaCb n| Se non correggo, mi sembra che sia colpa mia.
pilarCb s| Che cosa?
marziaCb t| Tutto. Le coste. Le virgole. Tutto.
pilarCb f| Facciamo così. Per un'ora io non conto e tu non correggi.
marziaCb n| Un'ora sono sessanta minuti.
pilarCb r| *Hai già perso!*` },
  { id: 'cbSciarpe', storia: 'carta', t: 'Undici sciarpe', who: ['gaspareCb', 'pilarCb'], bond: 'cordataCb', if: () => giorno() >= 3, txt: `gaspareCb n| Quella signora anziana, vicino al pozzo. Suo fratello mi pagava per cercarla.
pilarCb n| Gliel'hai detto?
gaspareCb n| Le ho detto che ha una sciarpa, a casa mia. Si è messa a ridere. Poi no.
| Pilar si slega il nastro dal collo, quello lungo, di tutti i colori. Glielo mette al polso, con due giri.
pilarCb n| Questo non è per nessuno che si è perso. Questo è *tuo*.` });
