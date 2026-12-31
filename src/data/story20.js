// Il mondo dopo, capitolo 2: dialoghi e conti. ATTENZIONE: è il seguito della storia principale e ne contiene la fine.
// Si gioca su due sponde, con due gruppi: qui() è 'A' (Ponteluce) o 'B' (quel che resta dell'altra). V() è il finale «Venti fili».
import { S } from '../state.js';
import { D, F, set } from './story.js';
import { ui } from '../ui.js';
import { CHATS } from './chats.js';
import { visti, scrivi } from './finali.js';
import { chiudi, storia } from './storie.js';

export const PALCHI20 = {};
const palco = (C, id) => PALCHI20[id](C);
export const NOMI20 = { gemelloX: 'Tito', vecchiaX: 'Nonna Tina', soldatoX: 'Ennio', registroX: 'Il Registro' };
export const V = () => S.flags.mondo === 'venti', sponda = () => S.flags.sponda || 'A', altra = () => sponda() === 'A' ? 'B' : 'A';

// ================================================================ La corda: quello che si manda di là, di qua manca
export const COSE = {
  olio: { n: 'L\'orcio dell\'olio', da: 'A', d: 'Il meglio della cantina di Brando.', manda: `brando t| Undici litri. Spremitura di novembre.
    nives n| Brando. È olio.
    brando a| È *quell'* olio.
    | L'orcio parte, dondolando. Stasera, a Ponteluce, non si frigge.`, arriva: `| Nella cesta c'è un orcio, tappato con cura. Sul tappo, un biglietto: «NON PER LE CATENE». Sotto, in un'altra scrittura: «Per le catene».` },
  guantoD: { n: 'Il guanto destro', da: 'A', d: 'Lana blu, misura da bambino. È nuovo. È stato fatto quaranta volte.', manda: `| Il guanto parte da solo, nella cesta grande. Nonna Tina non lo guarda andare. Lavora a maglia, sul niente, ancora per un po'.`, arriva: `| In fondo alla cesta c'è un guanto blu, piccolo. Il destro.` },
  chiaveB: { n: 'Una chiave d\'ottone', da: 'A', d: 'Nonna Tina la usava come peso per il gomitolo.', manda: `| La chiave tintinna sul fondo della cesta. Di qua il gomitolo di Nonna Tina, senza il suo peso, rotola via. Tre bambini lo rincorrono fino al pozzo.`, arriva: `| Nella cesta c'è una chiave d'ottone. Ha ancora un filo di lana blu nell'anello.` },
  guantoS: { n: 'Il guanto sinistro', da: 'B', d: 'Lana blu, misura da bambino. Tito l\'ha tenuto in tasca.', manda: `| Tito guarda la cesta finché la nebbia non se la prende. Poi si mette la mano in tasca. Senza il guanto dentro, la tasca è enorme.`, arriva: `| Nella cesta c'è un guanto blu, da bambino. Uno solo. È ancora tiepido.` },
  ordine: { n: 'Il cambio della guardia', da: 'B', d: 'Un modulo in regola. La firma è di Aren Solvane. Di uno dei due.', manda: `| Il foglio parte, piegato in quattro. Di qua, la garitta scricchiola e si inclina un po'. Forse stava in piedi solo per quello.`, arriva: `| Nella cesta c'è un foglio con un timbro. In fondo c'è una firma con le *t* che sembrano spade.
    aren s| È la mia firma.
    nives n| Ti ci abituerai.` },
  chiaveA: { n: 'Una chiave di ferro', da: 'B', d: 'Tito l\'ha trovata nella tasca di una giacca non sua.', manda: `| La chiave di ferro se ne va dondolando. Loredana conta gli strattoni. «Arrivata», dice. Non sbaglia mai.`, arriva: `| Nella cesta c'è una chiave di ferro, pesante. Qualcuno l'ha lucidata con la manica.` },
};
export const dove = k => S.flags.cose?.[k], mano = k => dove(k) === sponda(), tasca = () => Object.keys(COSE).filter(k => mano(k) && COSE[k].da === sponda());
export const prendi = k => { (S.flags.cose ||= {})[k] = COSE[k].da; ui.toast(`Hai: <b>${COSE[k].n}</b>`); };
export const scambi = () => S.flags.scambi || 0;
export async function manda(C, k) { C.sfx('ok'); S.flags.cose[k] = altra(); S.flags.scambi = scambi() + 1; await D(C, COSE[k].manda); C.obj('Passa all\'altra sponda, con la corda, e guarda nella cesta'); }
export async function arrivi(C) { for (const k of Object.keys(COSE)) if (mano(k) && COSE[k].da !== sponda() && !F('vista_' + k)) { set('vista_' + k); await D(C, COSE[k].arriva); } }
export const meta = () => S.flags.parteH === 1 ? 'Entra nell\'Anagrafe, in mezzo al ponte' : S.flags.parteH === 2 ? 'Esci dall\'Anagrafe: sta facendo giorno' : F('apA') && F('apB') ? 'Le catene sono giù. Attraversa il ponte, fino all\'Anagrafe' : sponda() === 'A' ? F('apA') ? 'Di qua la catena è giù. Aiuta l\'altra sponda, con la corda' : 'Apri la catena sul secondo ponte. Se serve qualcosa, forse è sull\'altra sponda' : F('apB') ? 'Di qua la catena è giù. Aiuta l\'altra sponda, con la corda' : 'Apri la catena, da questa parte. Se serve qualcosa, forse è sull\'altra sponda';

// ================================================================ I nomi: chi li sa tutti, alla fine, può dirli a voce
export const NOMI = {
  tina: ['Tina Morosi', 'Lavora a maglia da settant\'anni. Sempre lo stesso guanto.'], tito: ['Tito Morosi', 'Ha dodici anni e una bussola che non indica il nord.'], ennio: ['Ennio Belluzzi', 'Fa la guardia a un ponte e aspetta che qualcuno gli dia il cambio.'],
  loredana: ['Loredana Sartor', 'Traghetta gente da vent\'anni. Le manca un dente e nessun passeggero.'], sara: ['Sara Vendramin', 'Suona mezzogiorno. Prima si sputa sulle mani.'], dora: ['Dora e basta', 'Conta benissimo, a occhi chiusi.'],
};
export const saputo = k => !!S.flags.nomi?.[k], saputi = () => Object.keys(NOMI).filter(saputo).length;
export const impara = k => { if (saputo(k)) return; (S.flags.nomi ||= {})[k] = 1; ui.toast(`Un nome: <b>${NOMI[k][0]}</b>`); };

// ================================================================ 1. Presente due volte
export async function inizio(C) {
  await C.card('Il mondo dopo', 'Capitolo due. Le due sponde', 4200); await palco(C, 'nebbia'); C.music('sogno'); await C.fade(0, 1500);
  if (!visti().dopo1) await D(C, `| Un anno dopo la fine della storia, il fiume di Ponteluce ha cominciato a portare cose di nessuno. Una scarpa. Un cestino. Una bambina, Dora, che viene da un mondo finito.
    | Qualcuno l'aveva affidata all'acqua, con una lettera in tasca. Stamattina, accanto al ponte storto, ne è comparso un altro. E sopra c'era lui.`);
  await D(C, `| Nebbia. Due ponti. Su quello dritto c'è un uomo con i capelli troppo lunghi, che aspetta una risposta.
    arenX2 t| È arrivata a cento?
    @wait 500
    aren n| È arrivata a quarantatré. Poi ha trovato noi.
    | L'uomo si copre la faccia con le mani. Le spalle gli vanno su e giù. Ci vuole un po' per capire che sta ridendo.
    arenX2 f| Quarantatré va bene. Quarantatré va benissimo.
    brando s| Aren. Quello sei tu.
    aren n| Lo so.
    nives n| Quello sei tu che non dorme da un anno.
    aren n| Anche questo lo so.
    @sfx bell`);
  C.music('varco'); C.spawn('registroX', 25.2, 21.6, 'down'); await D(C, `registroX n| Aren Solvane.
    aren n| Presente.
    arenX2 n| Presente.
    @wait 700
    | L'hanno detto insieme. Sotto il ponte, un'anatra si volta a guardare.
    registroX n| Ecco. Il problema è esattamente questo.
    | È un uomo alto, abbottonato fino al mento. Porta un libro sotto il braccio e una penna dietro l'orecchio. Ha le dita nere fino alla seconda nocca.
    nives d| Se è qui per la bambina, può tornare indietro.
    registroX n| La bambina ha già una riga. Piccola, in fondo, a matita. No. Io tengo il registro, e nel registro ogni nome ha un posto. Da ieri, alla lettera S, ho un posto e due persone.
    | Guarda un Aren. Guarda l'altro. Come si guardano due calzini uguali quando ne serve uno.
    registroX n| Al tramonto faccio l'appello. Se risponde uno, resta. Se rispondono tutti e due, tiro una riga, ed è finita per entrambi. Vi consiglio di parlarne.
    brando a| Parlarne?!
    registroX n| All'Anagrafe, se volete reclamare. In mezzo al fiume. È chiusa.
    @sfx door ; shake .4
    | Dall'acqua salgono due catene. Una sbarra il ponte da questa parte, una dall'altra. Due lucchetti si chiudono nello stesso momento.
    registroX n| Le chiavi sono in perfetta regola. Ognuna è sulla sponda sbagliata.
    @sparisci registroX`);
  await D(C, `brando n| Ma che regola è?
    arenX2 n| La sua. Da me è già passato. Ha letto tutti i nomi del paese, uno per uno. Con calma. Poi ha chiuso il libro.
    aren n| E tu?
    arenX2 n| Io non ho risposto.
    | La nebbia si stringe. Il ponte dritto, adesso, si interrompe a metà. In fondo si vede appena una riva che somiglia a questa. Ce n'è di meno.
    barcaiolaX a| EHI! VOI DUE UGUALI! La volete, la corda, o devo cantare?
    | Dalla nebbia arriva una corda, con una cesta. Dietro la corda c'è una voce che ha discusso di prezzi per tutta la vita.
    barcaiolaX n| Traghetto persone da vent'anni. Oggi il fiume le persone non le tiene. Le cose sì. Cesta, strattone, e tiro. Una alla volta.
    nives n| E se mandiamo una cosa, arriva?
    barcaiolaX f| Di là arriva. Di qua manca. È una corda, tesoro, mica un miracolo.
    @wait 400
    arenX2 n| Aren.
    aren n| Che c'è?
    arenX2 t| Lei com'è? Dorme?
    aren f| Russa.
    | Dall'altra parte non risponde nessuno. Poi la corda dà uno strattone, piccolissimo.
    arenX2 f| ...Russava anche qui.`);
  set('corda'); C.obj('Apri la catena sul secondo ponte. Se serve qualcosa, forse è sull\'altra sponda');
}
export const primaVolta = C => D(C, `| L'altra sponda. È Ponteluce, ma ne manca. Il paese comincia in piazza e finisce poco dopo. Dove finisce non c'è un muro, né un fosso. C'è il cielo, anche in basso.
    arenX2 n| Attenta a dove metti i piedi.
    barcaiolaX n| Lavoro su una barca da vent'anni. Lo dici tu a me?
    @wait 300
    | L'insegna della locanda dondola nel vuoto. La locanda non c'è più da sette mesi. L'insegna non lo sa.
    arenX2 n| Quando è finita, il fiume ha tenuto insieme questo pezzo. Non so perché. Ci sto io, e ci sta chi è rimasto a metà di qualcosa.
    barcaiolaX n| Io ero a metà di una fune. Tu?
    arenX2 t| Di un nascondino.`);

// ================================================================ 2. Questa sponda
export const olio = async C => {
  if (dove('olio')) return D(C, `| Dove c'era l'orcio è rimasto un cerchio sul pavimento. Brando ci gira intorno.`);
  if (!F('ruggine')) return D(C, `| L'orcio dell'olio buono. Brando lo guarda come altri guardano i tramonti.
    brando n| Quello non si tocca.`);
  await D(C, `aren n| Brando. Di là hanno un lucchetto tutto ruggine. Serve olio.
    brando n| Ce n'è, di olio. Quello per le lampade.
    nives n| Quello per le lampade è finito in marzo.
    @wait 400
    brando t| No.
    aren n| È per me.
    brando n| *Per te* te lo davo. È per *lui*.
    aren n| Eh.
    | Brando guarda l'orcio. Guarda Aren. Poi lo prende in braccio, come un figlio che parte soldato.
    brando t| Ha la tua faccia, quel disgraziato. Non è leale.`); prendi('olio'); C.obj('Manda l\'olio sull\'altra sponda, con la corda');
};
export const tina = async C => {
  if (F('tina')) return D(C, F('apB') ? `vecchiaX n| Di là si è aperto, l'ho sentito. Vai, vai. Io ho aspettato settant'anni, mezz'ora la reggo.` : S.flags.dire ? `vecchiaX t| L'ha letto? Che faccia ha fatto? ...No. Non me lo dire. Me la immagino. Sono brava.` : `vecchiaX n| Il latte. Gli ho mandato a dire il latte. Settant'anni per pensarci, e mi è venuto in mente il latte.`);
  if (!mano('guantoS')) {
    if (!S.met.hTina) { S.met.hTina = 1; return D(C, `| Sulla riva c'è una vecchietta minuscola, con due ferri da maglia nei capelli e due in mano. Lavora la lana blu. È velocissima.
      vecchiaX f| Siediti, caro, che mi fai ombra. Che bel fiume, oggi. Ce ne sono due.
      aren n| Signora, lei abita qui?
      vecchiaX n| Da settant'anni. Cioè, da martedì. Però qui, su questa riva, da settant'anni. È complicato. Ti piacciono i guanti?`); }
    impara('tina'); return D(C, `vecchiaX n| Tina. Tina Morosi. Per tutti nonna, anche se non ho nipoti. Con questa faccia non mi hanno mai chiesto niente.
      | Ha finito il guanto. È un destro, piccolo, da bambino. Lo guarda controluce, scuote la testa, tira un filo. Il guanto torna gomitolo.
      vecchiaX n| Non è mai la misura giusta. Mi servirebbe l'altro.`);
  }
  C.scene(); await palco(C, 'tina'); C.music('memoria'); await C.fade(0, 700);
  await D(C, `aren n| Nonna Tina. È arrivato questo.
    | Le mette in mano il guanto sinistro. I ferri si fermano. È la prima volta, da martedì.
    @wait 900
    vecchiaX t| Chi te l'ha dato?
    aren n| Un ragazzino. Sull'altra sponda. Ha una bussola al collo.
    vecchiaX n| Punta sempre dalla parte sbagliata.
    aren s| Come fa a...
    vecchiaX n| Verso il fiume. Sempre verso il fiume. Papà diceva che era rotta.
    | Si toglie gli occhiali rosa e li pulisce. Li pulisce a lungo. Erano già puliti.
    vecchiaX n| Avevamo dodici anni. Giocavamo sulla riva, e il mondo è finito nel mezzo. Proprio nel mezzo: io di qua, lui di là. Gli avevo appena fatto un guanto. Stavo facendo l'altro.
    nives t| ...Siete gemelli.
    vecchiaX f| Lui è più grande di sei minuti. Non ha mai smesso di dirlo.
    @wait 600
    vecchiaX t| Dalla mia parte il tempo è andato avanti. L'ho visto andare, sai. Un anno, poi un altro. Dalla sua è rimasto tutto lì. Lui mi sta ancora aspettando con la merenda.
    | Prende il gomitolo. Non misura niente. Le mani vanno da sole, e dopo un minuto c'è un guanto destro, uguale all'altro.
    vecchiaX n| Dodici anni. Ecco che misura era. Me l'ero dimenticata.`);
  await D(C, `vecchiaX n| Portaglielo. E questa è la chiave che cercate, ci tenevo fermo il gomitolo. Però gli dovete dire qualcosa, insieme al guanto. Lui chiede. Chiede sempre.
    aren n| Che cosa gli diciamo?
    vecchiaX t| Digli che sono uscita a prendere il latte. Che torno. Se sa che per me sono passati settant'anni, li conta. E poi gli sembra di avermi lasciata sola.
    nives n| Non è stato lui.
    vecchiaX n| Lo so io e lo sai tu. Lui ha dodici anni.`);
  const r = await C.choose('Che cosa scrive Aren, sul biglietto dentro il guanto?', ['«È uscita a prendere il latte. Torna.»', '«È qui. È diventata grande.»']); S.flags.dire = r;
  await D(C, r ? `| Aren scrive poche parole. Nonna Tina le legge al contrario, da sopra gli occhiali.
    vecchiaX a| Ti avevo detto il latte!
    aren n| A me, una volta, hanno raccontato una bugia così. Era gentile. Ci ho messo sei anni a perdonarla.
    @wait 500
    vecchiaX t| ...«Grande», hai scritto. Non «vecchia».
    aren n| Le sembra vecchia, a lei?
    vecchiaX f| Ho quaranta guanti di troppo e gli occhiali rosa. No.` : `| Aren scrive. Nonna Tina controlla l'ortografia del latte.
    vecchiaX n| Bravo. Hai una bella mano. Bugiarda, ma bella.
    nives t| E quando aprirà gli occhi?
    vecchiaX n| Allora saprò che cosa dire. Ho ancora mezz'ora. Per le cose importanti me la sono sempre cavata nell'ultima mezz'ora.`);
  set('tina'); impara('tina'); prendi('guantoD'); prendi('chiaveB'); C.obj('Manda il guanto e la chiave sull\'altra sponda, con la corda'); return 1;
};
export const ennio = async C => {
  if (F('ennio')) return D(C, `soldatoX n| Il terzo giorno senza turno. Ho guardato un'anatra per un'ora. Nessuno mi ha chiesto rapporto.`);
  if (mano('ordine')) {
    C.scene(); await D(C, `aren n| Soldato. È arrivato il cambio.
      | Ennio prende il foglio. Lo legge in piedi, sull'attenti. Poi lo rilegge meno sull'attenti.
      soldatoX n| «Il soldato Belluzzi Ennio è sollevato dal servizio al ponte.» È firmato. È datato. È...
      @wait 700
      soldatoX t| È datato il giorno che dovevano venire.
      brando n| Da quanto aspetti, ragazzo?
      soldatoX n| Non lo so, signore. La guardia si conta a turni. Ne ho fatto uno.
      | Si slaccia l'elmetto che non ha. È un gesto che gli è rimasto nelle mani. Poi fa un passo di lato, e il ponte è libero.
      soldatoX n| Ho lasciato mia madre che scolava la pasta. Le ho detto: due ore. ...Secondo voi è scotta?
      nives t| Vieni a mangiare da noi, stasera. Brando la scola in ritardo sempre.`); set('ennio'); S.flags.cose.ordine = 'usato'; impara('ennio'); C.save(); return 1;
  }
  if (!S.met.hEnnio) { S.met.hEnnio = 1; return D(C, `| Davanti alla catena c'è un soldato giovane, in una divisa che non è di nessun esercito. Ha una sciarpa di lana e gli occhi di uno che ha finito il sonno.
    soldatoX n| Alt. Di qui non si passa.
    brando n| C'è già una catena, ragazzo.
    soldatoX n| La catena è arrivata stamattina, signore. Io c'ero da prima.
    nives n| Da prima di che cosa?
    soldatoX t| ...Non me lo ricordo. Ma ho l'ordine di non muovermi finché non arriva il cambio.
    aren n| E il cambio?
    soldatoX n| Arriva.`); }
  impara('ennio'); return D(C, `soldatoX n| Belluzzi Ennio, guardia al ponte. Senza foglio di cambio non mi muovo. La garitta è dall'altra parte del fiume. Il modulo sarà lì, nel cassetto.
    brando n| E se ti spostiamo noi?
    soldatoX n| Potete provarci, signore. Ma poi mi rimetto qui.`);
};
export async function catenaA(C) {
  if (F('apA')) return F('apB') ? parti(C) : D(C, `| Di qua la catena è a terra. In mezzo al fiume si vede una luce. Dall'altra parte, l'altra catena è ancora su.`);
  if (!F('ennio')) return D(C, `soldatoX n| Alt. Senza offesa.`);
  if (!mano('chiaveA')) return D(C, `| Un lucchetto grande come un pugno. Sul fondo c'è scritto, piccolo e ordinato: «Chiave: sull'altra sponda».
    brando a| Lo fa apposta.`);
  C.scene(); await D(C, `| La chiave di ferro gira. Il lucchetto diventa rosso, poi bianco, e comincia a fischiare come un bollitore.
    aren s| È normale?
    brando n| No.
    @sfx quake ; shake .4
    | Sul ponte, dove l'inchiostro del registro è gocciolato, le gocce si alzano in piedi.
    soldatoX d| Signore! So che non sono di turno!
    brando g| E allora?
    soldatoX d| E allora vengo lo stesso.`);
  await C.battle('catenaAH');
  C.sfx('smash'); set('apA'); C.swap('catenaH', 'catenaH1'); S.flags.cose.chiaveA = 'usato'; await D(C, `| Il lucchetto si spegne e cade nel fiume. La catena lo segue, un anello alla volta.
    ${F('apB') ? `aren n| Tutte e due.
    | Dall'altra parte della nebbia una corda dà due strattoni. Vuol dire: visto.` : `aren n| Una. Manca la sua.`}`); C.heal(); C.obj(meta()); C.save();
}

// ================================================================ 3. L'altra sponda
export const tito = async C => {
  if (F('tito')) return D(C, S.flags.dire ? `gemelloX n| Grande quanto? Più di me?
    arenX2 n| Un po' di più.
    gemelloX a| Io sono nato sei minuti prima.` : `gemelloX n| Il latte lo vendono lontano, in effetti. Bisogna passare il ponte, e il ponte è rotto. Ci starà mettendo per quello.
    | Gira la bussola fra le dita. L'ago non si muove. Lui la guarda un po' troppo a lungo.`);
  if (!dove('guantoS')) { C.scene(); await D(C, `| Un ragazzino sta seduto sulla riva con i piedi sul bordo del mondo. Ha un occhio verde e uno d'ambra. Al collo porta una bussola.
      gemelloX n| È rotta. Dice sempre di là.
      | «Di là» è il fiume. L'ago ci sta puntato sopra, dritto, senza tremare.
      arenX2 n| E che cosa c'è, di là?
      gemelloX n| Mia sorella. Mi stava facendo i guanti. Uno me l'ha dato. Per l'altro ha detto: un minuto.
      @wait 500
      barcaiolaX n| Da quanto è, quel minuto?
      gemelloX n| È questo.
      | Loredana apre la bocca e la richiude. Si gira a controllare una fune che stava benissimo.
      gemelloX n| Voi mandate le cose di là, no? Mandatele questo. Così si ricorda la misura.`); prendi('guantoS'); C.obj('Manda il guanto sull\'altra sponda, con la corda'); C.save(); return; }
  if (!mano('guantoD')) { impara('tito'); return D(C, `gemelloX n| Tito Morosi. Lei è Tina. Mamma aveva poca fantasia e poco tempo: siamo arrivati insieme.
      gemelloX n| L'hai vista? È facile. È uguale a me, coi capelli più lunghi. Se non lavora a maglia sta per ricominciare.`); }
  C.scene(); await palco(C, 'tito'); C.music('memoria'); await C.fade(0, 700);
  await D(C, `arenX2 n| Tito. C'è posta.
    | Lui il guanto lo infila subito, senza guardarlo. Apre e chiude la mano. Va bene. Va bene perfettamente. Dentro c'è qualcosa che scricchiola.
    gemelloX n| «${S.flags.dire ? 'È qui. È diventata grande' : 'È uscita a prendere il latte. Torna'}.»
    @wait 900`);
  await D(C, S.flags.dire ? `gemelloX n| ...Grande quanto?
    | Arrivano tutti a quella domanda, prima o poi. Aren si siede accanto a lui, con i piedi sul bordo.
    arenX2 n| Tanto.
    gemelloX n| Tanto come te?
    arenX2 n| Più di me.
    | Tito guarda l'acqua. Fa un conto con le dita del guanto nuovo. Le finisce, ricomincia, le finisce.
    gemelloX t| Allora ci ha messo tantissimo, a fare l'altro.
    arenX2 t| L'ha rifatto finché non veniva bene.
    @wait 600
    gemelloX n| Le piacciono ancora gli occhiali rosa? Li voleva sempre. Mamma diceva: da grande.
    arenX2 f| Non lo so. Glielo chiedi tu.` : `gemelloX n| Il latte.
    arenX2 n| Il latte.
    gemelloX n| A mia sorella il latte fa schifo.
    @wait 800
    | Nessuno dice niente. Loredana, dietro, ha smesso perfino di masticare.
    gemelloX n| Quando era triste diceva che andava a prendere qualcosa. Poi si sedeva dietro la porta. Io andavo lì e mi sedevo dall'altra parte. Non le dicevo che lo sapevo.
    arenX2 t| ...E funzionava?
    gemelloX n| Sì. Dopo un po' usciva, e aveva sempre preso qualcosa. Una volta un sasso.
    | Si mette seduto meglio, con la schiena dritta, dalla parte del fiume. Come dietro una porta.`);
  await D(C, `gemelloX n| Tieni. Era nella giacca, ma la giacca non è mia. Me l'ha messa addosso un signore con le dita nere. Faceva freddo.
    arenX2 s| Il Registro ti ha dato la giacca?
    gemelloX n| Ha detto che le righe corte prendono freddo. Io non ho capito. Però era gentile.
    | È una chiave di ferro. Loredana e Aren si guardano. È la prima volta, da quando si conoscono, che nessuno dei due ha una battuta pronta.`); set('tito'); impara('tito'); prendi('chiaveA'); S.flags.cose.guantoD = 'usato'; C.obj('Manda la chiave sull\'altra sponda, con la corda'); return 1;
};
export const garitta = async C => {
  if (dove('ordine')) return D(C, `| La garitta è vuota. Pende un po' a sinistra. Nel cassetto è rimasto un panino. È del giorno della fine del mondo, e ha un ottimo aspetto.`);
  if (!S.met.hEnnio) return D(C, `| Una garitta a strisce, con lo sportello aperto. Dentro c'è uno sgabello, un panino, un cassetto pieno di moduli in bianco.
    barcaiolaX n| Ci stava un ragazzo. Educato. Mi diceva «alt» tutte le volte, poi mi chiedeva della schiena.
    arenX2 n| Dov'è finito?
    barcaiolaX n| Il fiume se l'è preso mentre faceva la guardia al fiume. Una cosa da ridere, se fai un mestiere come il mio.`);
  C.scene(); await D(C, `| Nel cassetto c'è un modulo. «Cambio della guardia». È già compilato: Belluzzi Ennio, ponte. Manca solo la firma di un ufficiale.
    barcaiolaX n| Di ufficiali, qui, non se ne vedono.
    arenX2 n| Io una volta sono stato esploratore di prima classe.
    barcaiolaX n| Vale?
    arenX2 n| Per tre settimane.
    | Firma. «Aren Solvane.» Nel nome di *t* non ce ne sono, ma lui le mette nel grado: sottotenente, esploratore, tutto quello che gli viene in mente.
    arenX2 n| Quel ragazzo ha aspettato un cambio che non veniva. Lo so com'è. Io ero il cambio di qualcuno, e non sono arrivato.
    @wait 500
    barcaiolaX n| E adesso sì. In ritardo. Ma guarda che la gente, i ritardi, li perdona. È quando non vieni che si offende.`); prendi('ordine'); C.obj('Manda il cambio della guardia sull\'altra sponda, con la corda'); C.save();
};
export const albo = async C => {
  const n = scambi(); impara('loredana');
  await D(C, `| «GRAN FESTA DEL PONTE DRITTO. Elenco dei presenti.» Una lista di nomi, a inchiostro. ${n < 2 ? 'I primi sono neri. Quelli in fondo sono grigi, come se li avesse scritti il vapore.' : n < 5 ? 'Quelli che ieri erano grigi, oggi sono neri. L\'inchiostro è fresco: Aren ci passa un dito, e il dito resta macchiato.' : 'Tutti i nomi sono neri. Tutti. In basso, sul legno, c\'è l\'impronta di una mano, dove qualcuno si è appoggiato per la stanchezza.'}
    ${n < 2 ? `barcaiolaX n| Sartor Loredana. Presente. Ero venuta per le frittelle.` : n < 5 ? `arenX2 s| Qualcuno li ripassa.
    barcaiolaX n| E chi? Qui la notte non c'è un'anima.` : `barcaiolaX n| Mi piacerebbe conoscerlo, questo qui. Ha una bella calligrafia. E un pessimo orario.`}`);
};
export async function catenaB(C) {
  if (F('apB')) return F('apA') ? parti(C) : D(C, `| Di qua la catena è a terra. Il ponte va dritto, dritto, e poi si ferma a pensare. Dall'altra parte l'altra catena è ancora su.`);
  if (!F('ruggine')) { set('ruggine'); await D(C, `| Il lucchetto è un blocco di ruggine. Sul fondo, piccolo e ordinato: «Chiave: sull'altra sponda».
    barcaiolaX n| Con la chiave non ci fai niente. Questo ha preso umido per un secolo. Ci vuole olio. Buono. Di quello che a buttarlo piange il cuore.
    arenX2 n| So chi ce l'ha.
    @wait 300
    arenX2 f| So anche che faccia farà.`); C.obj('Serve olio buono: chiedilo sull\'altra sponda'); return; }
  const o = mano('olio'), k = mano('chiaveB'); if (!o || !k) return D(C, `| ${o ? 'L\'olio c\'è. Manca la chiave.' : k ? 'La chiave c\'è. Ma non entra: è tutto ruggine. Serve olio, di quello buono.' : 'Ruggine e niente chiave. Servono tutte e due le cose: l\'olio e la chiave.'}`);
  C.scene(); await D(C, `| L'olio scende nel lucchetto. Per tutta la riva si spande un profumo di pane, di aglio e di domenica.
    barcaiolaX t| È un peccato mortale.
    arenX2 n| Lui da noi ci condiva le papere.
    barcaiolaX s| Le papere?
    arenX2 n| I biscotti. È una storia lunga.
    @sfx door
    | La chiave entra. Gira a metà. Poi dalla serratura esce una mano nera, piccola, e se la porta via.
    barcaiolaX a| EHI!`);
  await C.battle('catenaBH');
  C.sfx('smash'); set('apB'); C.swap('catenaH', 'catenaH1'); S.flags.cose.olio = S.flags.cose.chiaveB = 'usato'; await D(C, `| La catena cade. Il fiume se la beve, e si lecca i baffi: è condita benissimo.
    ${F('apA') ? `arenX2 n| Tutte e due.
    | La corda dà due strattoni, dall'altra parte. Vuol dire: visto.` : `arenX2 n| Una. Manca la sua.`}`); C.heal(); C.obj(meta()); C.save();
}

// ================================================================ 4. In mezzo al fiume
let unione; export const quandoParti = f => { unione = f; };
async function parti(C) {
  const r = await C.choose('Il ponte porta all\'Anagrafe. Di là non si torna indietro finché non è finita.', ['Andiamo', 'Non ancora']); if (r) return;
  C.scene(); await C.fade(1, 900); unione(); await mezzo(C);
}
async function mezzo(C) {
  await palco(C, 'mezzo'); C.music('varco'); await C.fade(0, 1300);
  await D(C, `| L'Anagrafe sta in mezzo al fiume e non tocca nessuna delle due rive. Ha le colonne, l'orologio e una porta con scritto SPINGERE.
    | Da una parte arrivano in tre. Dall'altra in due. Al centro del ponte, due uomini con la stessa faccia si fermano nello stesso momento, con lo stesso piede avanti.
    @wait 600
    aren n| Ciao.
    arenX2 n| Ciao.
    aren n| Il braccio?
    arenX2 n| Quando piove. A te?
    aren n| Quando piove.
    barcaiolaX n| Sono una gioia, tutti e due.
    nives n| Non ne hai idea.
    | L'altro Aren vede Nives. Vede Brando. Fa un passo, si ferma, si mette le mani in tasca. Le toglie. Le rimette.
    brando n| Senti, tu.
    arenX2 t| Sì?
    brando n| L'olio.
    arenX2 t| Mi dispiace.
    brando n| Dimagrito sei dimagrito. Quando è finita, vieni a cena.
    @wait 500
    arenX2 t| Dicevi così anche di là.
    brando n| E tu venivi?
    arenX2 f| Sempre.`);
  S.flags.parteH = 1; C.obj(meta());
}
// Sul ponte, prima di entrare: si parla con chi si è appena incontrato, poi si apre la porta
export async function dentro(C) {
  C.scene(); await C.fade(1, 700);
  await palco(C, 'ufficio'); C.music('scala'); await C.fade(0, 900);
  await D(C, `| Dentro ci sono libri. Fino al soffitto, e poi ancora. In fondo, su un leggio, ce n'è uno aperto. Il Registro scrive. Non alza la testa.
    registroX n| Siete in anticipo. Mancano undici minuti al tramonto. Accomodatevi. Non c'è dove.
    aren d| Siamo qui per reclamare.
    registroX n| Lettera S. Sì. Due persone, un nome. Vi siete messi d'accordo?
    arenX2 n| Sì.
    aren s| No. Quando?
    arenX2 n| Resto fuori io. È giusto. Lui ha la locanda, le mappe, loro. Io volevo solo sapere se era arrivata.
    @wait 400
    nives a| *Seduto.*
    arenX2 s| Non c'è dove...
    nives a| Ho già visto un Aren fare questa faccia. Quella da «è giusto». Non è giusto. È che sei stanco.
    registroX n| È quasi l'ora. Aren Solvane?
    @wait 1000
    | Non risponde nessuno. Si sente l'orologio. Si sente la penna, sospesa. Una goccia si stacca e cade sulla pagina.
    registroX n| Aren Solvane.
    aren d| Se vogliamo reclamare a che sportello si va?
    registroX n| ...Non c'è uno sportello.
    brando g| Ah. Allora si fa come in osteria.`);
  S.party = [...S.party, 'arenX2']; await C.battle('registroX'); S.party = S.party.filter(k => k !== 'arenX2'); await svanire(C);
}
async function svanire(C) {
  C.heal(); await palco(C, 'penna'); C.music(null); await C.fade(0, 900);
  await D(C, `| La penna è per terra, spezzata in due. Il Registro la guarda. Non sembra arrabbiato. Sembra uno che ha sentito chiudersi una porta con le chiavi dentro.
    registroX s| Che ore sono?
    barcaiolaX n| Ora di cena.
    registroX s| È sera. È *sera*. Non li ho ripassati.
    aren n| Ripassati?
    @sfx wind
    | Sul leggio, la pagina aperta diventa grigia. Comincia dall'alto. Un nome, poi un altro. Come orme quando sale l'acqua.`);
  C.music('triste'); await D(C, `barcaiolaX n| Che schifezza è, questa? Ehi. Ehi, tu, coso. Diglielo anche tu a...
    | Si ferma. Aggrotta la fronte. Si tocca la spalla, dove di solito c'è la corda.
    @wait 700
    barcaiolaX s| Com'è che mi chiamo?
    @wait 900
    registroX t| Sartor Loredana. Sartor, Loredana. La riga trentuno. La ripasso per prima, perché sbiadisce in fretta. Quelle allegre sbiadiscono in fretta.
    arenX2 s| Eri tu. All'albo. L'inchiostro fresco.
    registroX t| Quando un mondo finisce, i nomi non finiscono subito. Restano una notte. Se qualcuno li riscrive, ne restano due. Io li riscrivo. Sono dodicimila. Comincio al tramonto. Finisco all'alba, quando finisco.
    | Alza le mani. Non sono sporche. Sono nere dentro, come il legno dei calamai.
    nives t| Lei non li cancella.
    registroX n| Per cancellare non serve nessuno. Basta smettere di scrivere.`);
  await D(C, `aren n| E allora perché uno di noi due...
    registroX t| Perché siete uguali. Due righe uguali, una sotto l'altra: l'occhio salta. Tutte le notti ne perdevo una, e non sapevo quale. Una volta ho saltato una famiglia intera. Ho pensato: meglio una riga che tolgo io, piuttosto che cinque che perdo per stanchezza.
    @wait 600
    brando n| Da quanto non dormi?
    registroX n| Non è previsto.
    | Sul leggio il grigio è arrivato a metà pagina. Dalla finestra si vede l'altra sponda. È più corta di prima.
    arenX2 d| Tito è sulla riva.`);
  await scelta(C);
}

// ================================================================ 5. Chi scrive
export const DOMANDE = [['tito', 'ennio', 'dora'], ['tina', 'sara', 'loredana'], ['ennio', 'tito', 'tina'], ['sara', 'dora', 'loredana'], ['tina', 'tito', 'ennio'], ['loredana', 'sara', 'dora']], GIUSTE = ['dora', 'tina', 'ennio', 'sara', 'tito', 'loredana'];
async function scelta(C) {
  const L = [['«Scrivo io», dice l\'altro Aren.', 0], ['«Si fa a turno», dice Brando.', 1]]; if (saputi() === Object.keys(NOMI).length) L.push(['«Li sappiamo a memoria», dice Aren.', 2]);
  const r = L[await C.choose('La pagina si sta spegnendo. Che cosa si fa?', L.map(q => q[0]))][1]; S.flags.sceltaH = r; C.music('memoria');
  if (r === 0) await D(C, `| L'altro Aren raccoglie il pezzo di penna con la punta. Si siede per terra, si mette il libro sulle ginocchia e comincia.
    arenX2 n| Sartor, Loredana. Come si scrive, con una *t* o due?
    registroX s| Una. Lei... lei ha una scrittura orribile.
    arenX2 n| Me lo dicono in due.
    | Scrive storto, veloce, con la riga che sale. I nomi tornano neri uno dopo l'altro. Loredana si dà una pacca sulla fronte e dice il suo tre volte, a voce alta, per sicurezza.
    arenX2 n| Io non dormo comunque. Tanto vale che serva a qualcosa. Lei si sdrai, là in fondo. Quando arrivo alla Z la sveglio.
    registroX t| ...Non so come si fa.
    nives n| Ci si sdraia e si chiudono gli occhi. Al resto pensa il corpo. È l'unica cosa che sa fare senza di noi.`);
  else if (r === 1) await D(C, `brando n| Dodicimila, ha detto. Quanti siamo a Ponteluce?
    aren n| Quarantasei. Con chi è arrivato, cinquantadue.
    brando n| E allora fanno duecentotrenta a testa. Un piatto di fagioli e si comincia.
    registroX s| Non si può. Ci vuole una bella mano. Ci vuole il corso. Ci vuole il *grembiule*.
    brando g| Quello ce l'ho.
    | Loredana tira la corda, tre strattoni. Di là tirano su la cesta. Dentro c'è un foglio strappato dal libro, e una matita. La cesta torna indietro. Va, viene, va. Qualcuno, a Ponteluce, ha acceso tutte le finestre.
    registroX a| Qui hanno scritto «Brndo».
    brando n| È Pico. Le vocali non gli piacciono.
    registroX n| ...Tiene lo stesso.
    | Lo dice a bassa voce, come si dice una cosa che cambia tutto il resto.`);
  else {
    await D(C, `aren n| Chiuda il libro.
      registroX s| Prego?
      aren d| Lo chiuda. Un nome non sta lì perché è scritto. Sta lì perché qualcuno lo chiama. Provi. Ci dica una riga, e noi le diciamo chi è.
      | Il Registro stringe il libro. Poi, piano, lo chiude. Si vede che è la prima volta.`);
    for (let i = 0; i < GIUSTE.length; i++) { const g = GIUSTE[i], O = DOMANDE[i]; for (;;) { const s = O[await C.choose(`«${NOMI[g][1]}»`, O.map(k => NOMI[k][0]))]; if (s === g) break; C.sfx('no'); await D(C, `registroX t| No. No, non è lui... Sta sbiadendo. Provi ancora, la prego.`); } C.sfx('ok'); await D(C, { dora: `aren n| Dora e basta.
      registroX n| Non ha un cognome. L'ho cercato ovunque.
      arenX2 f| Non gliene serve uno. Se dici «Dora», si gira.`, tina: `aren n| Tina Morosi.
      registroX n| Quaranta volte lo stesso guanto. Credevo di aver copiato male.`, ennio: `brando n| Belluzzi Ennio. Riposo, ragazzo.`, sara: `aren n| Sara Vendramin.
      registroX s| Si sputa *sulle mani*?
      aren n| Tutti i giorni. A mezzogiorno meno uno.`, tito: `arenX2 n| Tito Morosi. Nato sei minuti prima. Lo scriva, ci tiene.`, loredana: `barcaiolaX d| Questa la so io! Loredana! Loredana Sartor! Ventun anni di... no. Venti! E un dente in meno, e me ne vanto!` }[g]); }
    await D(C, `@wait 500
      | Il libro è chiuso. Dalla finestra l'altra sponda è ancora lì, tutta. Il Registro aspetta. Aspetta che spariscano. Non sparisce nessuno.
      registroX t| E gli altri undicimilanovecentonovantaquattro?
      aren n| Ce li presenta. Uno alla volta. Abbiamo tempo.
      nives n| E parecchie sedie.`);
  }
  await D(C, `| Dalla finestra comincia a entrare un po' di luce. È passata una notte intera.`); S.flags.fattoH = 1; S.flags.parteH = 2; C.obj(meta());
}
// Uscendo si trova il mattino
export const esci = C => alba(C, S.flags.sceltaH);

// ================================================================ 6. Cento
async function alba(C, r) {
  await C.fade(1, 1100); await palco(C, 'cento'); C.music('ninna'); await C.fade(0, 1400);
  await D(C, `| È l'alba. Il ponte dritto, adesso, arriva fino in fondo. In fondo c'è una bambina con una sciarpa troppo lunga. È venuta a vedere chi faceva tutto quel rumore.
    | L'altro Aren si ferma. Ha attraversato la fine di un mondo senza abbassare la testa. Adesso non riesce ad attraversare un ponte.
    @wait 700
    | Allora Dora si mette le mani sugli occhi.
    @pose doraX cast
    doraX c| Novantotto.
    @wait 600
    doraX c| Novantanove.
    @wait 900
    doraX c| Cento.
    @pose doraX - ; emote doraX !
    doraX f| TROVATO!
    @passo doraX arenX2 3 120
    | Gli arriva addosso a tutta velocità, con il braccio steccato e tutto. Lui cade seduto. Non si rialza. Non ne ha nessuna intenzione.
    arenX2 t| Ci hai messo un po'.
    doraX n| Ti eri nascosto benissimo.
    arenX2 t| Troppo. La prossima volta mi nascondo peggio.
    doraX n| Hai freddo. Tieni, un pezzo.
    | La sciarpa è troppo lunga per una persona. Per due è giusta.`);
  await palco(C, 'gemelli'); C.music('memoria'); await C.fade(0, 900);
  await D(C, S.flags.dire ? `| Poco più in là un ragazzino con due guanti blu attraversa il ponte da solo. Guarda la bussola. L'ago gira, gira, e si ferma su una vecchietta minuscola.
    @wait 800
    gemelloX n| Hai gli occhiali rosa.
    vecchiaX t| Me li sono presi da grande.
    gemelloX n| Ti stanno bene.
    @wait 500
    vecchiaX t| Tito. Ci ho messo...
    gemelloX n| Lo so. C'era scritto. ...Io comunque sono sempre più grande di sei minuti.
    vecchiaX r| *Sempre*, eh?
    gemelloX f| È la regola.` : `| Poco più in là un ragazzino con due guanti blu attraversa il ponte da solo. Guarda la bussola. L'ago gira, gira, e si ferma su una vecchietta minuscola. Lei si alza. I ferri le cadono.
    @wait 800
    vecchiaX t| Tito. Io... il latte era finito, e allora...
    gemelloX n| A te il latte fa schifo.
    @wait 700
    | Si siede per terra, con la schiena contro la sedia di lei. Non la guarda. Aspetta, come si aspetta dietro una porta.
    vecchiaX t| Ho fatto tardi.
    gemelloX n| Che cosa hai preso?
    | Nonna Tina si fruga nelle tasche. Trova un gomitolo, una caramella, un sasso. Gli mette in mano il sasso.
    gemelloX f| È bello, questo.`);
  await C.fade(1, 900); await palco(C, 'tavola'); C.music('festa'); await C.fade(0, 1000);
  await D(C, `| Quella sera, da Brando, il tavolo storto non basta. Ne hanno messo un altro accanto. Pende dalla parte opposta, e fra tutti e due fanno quasi un tavolo dritto.
    brando n| Due Aren. Uno apparecchia, uno sparecchia. Mi conviene.
    soldatoX s| Signora, la pasta è scotta.
    nives n| Benvenuto a casa.
    soldatoX t| ...È identica.
    ${V() ? `ione n| Scusi. Lei balla?
    arenX2 t| Pesto i piedi.
    ione f| Anche lui. Dev'essere un difetto del nome.` : `teo n| Latta, ce ne sono due. Due Aren. Tu li sapresti distinguere?
    | Latta sta alla finestra, col suo tovagliolo. L'altro Aren gli si ferma davanti. Gli raddrizza la testa, appena, come si fa con un quadro.
    arenX2 t| Ha già cenato?
    teo t| ...È la battuta giusta.`}
    ${['| Il libro sta accanto al pane. L\'altro Aren ha già riempito quattro pagine, tutte in salita. In un angolo, sulla panca, un uomo alto dorme con la bocca aperta. Dorme malissimo. È un principiante.', '| Fra i piatti ci sono fogli, matite, macchie. Lina scrive i nomi con la lingua di fuori. Il Registro passa fra i tavoli, corregge, sospira, e a un certo punto smette di correggere.', '| Il libro è chiuso, sopra la credenza, con sopra il sale. Il Registro racconta di una donna della riga quattromila che allevava api. La ascoltano tutti. Domani toccherà alla riga dopo.'][r]}
    @wait 500
    registroX n| Resta la lettera S.
    aren n| Ancora?
    registroX n| Due righe. Ho pensato di scrivere «Aren Solvane». E sotto: «Aren Solvane, l'altro». Così l'occhio non salta.
    arenX2 n| E chi dei due è l'altro?
    aren n| Tu.
    arenX2 n| Per te.
    registroX n| ...Lo lascio in bianco.`);
  await ultima(C, r);
}
async function ultima(C, r) {
  await C.fade(1, 1200); await palco(C, 'ultima'); C.music('brina'); await C.fade(0, 1400);
  await D(C, `| Tardi. I tavoli sono vuoti. Restano in tre, con una candela.
    registroX n| C'è una cosa che devo mostrarvi. Non l'ho detta prima, per la bambina.
    | Apre il libro in fondo. L'ultima pagina. È fitta di righe, con una scrittura che non è la sua.
    registroX n| Io copio. Non decido. Ogni tanto l'ultima pagina la trovo già scritta. Vuol dire che qualcuno ha fatto ricorso.
    aren n| Ricorso contro chi?
    registroX n| Contro questo posto. «Per eccesso di persone. Si chiede che il mondo sia riportato al numero.»
    @wait 500
    registroX n| C'è un'udienza. Un giudice, dei testimoni. Mi avevano detto che non li usavano più.
    arenX2 d| Chi l'ha firmato?
    | Il Registro gira il libro verso di loro, e sposta la candela.
    @wait 900
    | La scrittura è storta, veloce. La riga sale verso destra. Le *t* sembrano spade.
    aren s| Io non ho scritto niente.
    arenX2 s| Nemmeno io.
    @wait 800
    registroX n| Lo so. Ho confrontato. Non è la mano di nessuno dei due.
    @sfx door
    | Al piano di sopra, nella camera che non ha affittato nessuno, qualcuno si toglie gli stivali. Prima uno. Poi l'altro.`);
  C.sfx('bell'); await C.fade(1, 1200); await C.card('Il mondo dopo', `Fine del capitolo due: ${storia('dopo2').fini[r]}`, 4800);
  const v = visti(); v.seguito = { ...v.seguito, mondo: S.flags.mondo, c2: r, dire: S.flags.dire }; scrivi(v); chiudi('dopo2', r); set('finita'); S.obj = ''; C.save(); C.theEnd();
}

// ================================================================ Dialoghi al riposo
const A = () => sponda() === 'A', B = () => sponda() === 'B';
CHATS.push(
  { id: 'hCalzini', storia: 'dopo2', t: 'Due calzini', who: ['aren', 'nives'], bond: 'rugiada', if: () => A() && F('corda') && !F('apA'), txt: `nives n| Ti fa impressione?
aren n| Vedere me? Un po'. Ha le mie spalle. Non sapevo di tenerle così.
nives n| Così come?
aren n| Come se dovesse arrivare qualcosa da dietro.
nives t| Le tieni così anche tu. Da sempre. Io cammino a sinistra per quello.` },
  { id: 'hOlio', storia: 'dopo2', t: 'Undici litri', who: ['aren', 'brando'], bond: 'maglio', if: () => A() && dove('olio') && dove('olio') !== 'A', txt: `brando n| Undici litri.
aren n| Te lo ricompro.
brando n| Non è quello. È che mi ha guardato con la tua faccia, e io gli ho dato l'olio. E se arrivano in dieci, con la tua faccia?
aren n| Fallisci.
brando n| Fallisco.` },
  { id: 'hDente', storia: 'dopo2', t: 'Una discussione sul prezzo', who: ['arenX2', 'barcaiolaX'], bond: 'cordaH', if: () => B() && F('primaB'), txt: `arenX2 n| Quel dente. Com'è andata?
barcaiolaX n| Uno voleva passare gratis. Diceva che era il re.
arenX2 n| Ed era il re?
barcaiolaX f| Era il re. Due monete, come tutti.` },
  { id: 'hMeta', storia: 'dopo2', t: 'A metà', who: ['arenX2', 'barcaiolaX'], bond: 'cordaH', if: () => B() && F('tito'), txt: `barcaiolaX n| Quando si apre, tu vai da lei. E poi?
arenX2 t| Non ci ho pensato. Pensavo solo fin lì.
barcaiolaX n| Si vede. Sei uno che costruisce mezzo ponte.
arenX2 n| E l'altra metà?
barcaiolaX n| Di solito, dall'altra parte, c'è qualcuno che costruisce la sua.` },
);
