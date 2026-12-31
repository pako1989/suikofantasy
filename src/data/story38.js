// L'ultimo giro di luce: dialoghi, indizi e finali. ATTENZIONE: contiene tutta la trama di questa storia.
// Una notte sola, dal tramonto all'alba, con due soste in cucina. Le navi si guidano con lanterna.js: chi si incaglia si salva, e sale in cucina bagnato.
// S.flags.naviFa: chi è passato ('salve') e chi no ('arenate'). S.flags.indFa: gli indizi letti. S.flags.saFa: Elvira ha capito chi risponde.
import { S } from '../state.js';
import { D } from './story.js';
import { chiudi, storia } from './storie.js';
import { lanterna } from '../lanterna.js';

export const PALCHI38 = {};
const palco = (C, id) => PALCHI38[id](C);
export const NOMI38 = { elviraFa: 'Elvira', nicoFa: 'Nico', uldFa: 'Ulderico', primoFa: 'Primo', secFa: 'Secondo', irideFa: 'Iride', bettaFa: 'Betta', signFa: 'Il signor R.', tullioFa: 'Tullio', comareFa: 'La Comare', elmoFa: 'Elmo' };
const N = () => S.flags.naviFa ||= { salve: [], arenate: [] };
export const salva = k => N().salve.includes(k), arenata = k => N().arenate.includes(k);
export const INDIZI38 = {
  registro: ['Il registro', 'Tre lampi, ogni notte, da quarant\'anni. Con la nebbia mai.'],
  carta: ['La carta vecchia', 'A ponente c\'è uno scoglio col nome raschiato via.'],
  finestra: ['La tacca sul davanzale', 'Quarant\'anni di gomiti, sempre nello stesso posto. Sempre rivolti a ponente.'],
  latta: ['La latta portata dalla corrente', 'Olio da lampada, la stessa marca del faro. Elvira non ne ha mai perse.'],
};
export const indizio = k => !!S.flags.indFa?.[k], quanti = () => Object.keys(INDIZI38).filter(indizio).length;
const trova = k => { (S.flags.indFa ||= {})[k] = 1; };
export const OBIETTIVI = { sera: 'Prepara la lampada prima che faccia buio', lampada: 'Sali alla lampada e accendi', notte: 'Torna alla lampada quando sei pronta' };

// ---------------------------------------------------------------- Le tre ore della lampada
export const MARI = [
  { titolo: 'La prima ora', dice: 'Punta la luce, un giro alla volta. Chi la vede accosta verso il faro. Chi è al buio va dritto.', righe: ['.......', '..x.x..', '.......', '.......', 'xx.....', '...x.x.', '.......'], navi: [{ id: 'fratelli', n: 'La Due Fratelli', x: 0, dopo: 0 }, { id: 'posta', n: 'Il postale', x: 5, dopo: 0 }], olio: 5 },
  { titolo: 'La nebbia', dice: 'La nebbia mangia la luce: il fascio arriva solo alle ultime cinque righe.', righe: ['.......', 'xx.....', '......x', 'x......', '.......', '.......', '.....x.', '..x.x.x'], navi: [{ id: 'sposa', n: 'La barca coi fiori', x: 3, dopo: 0 }, { id: 'zattera', n: 'La zattera', x: 2, dopo: 2 }, { id: 'nera', n: 'La barca nera', x: 5, dopo: 0 }], olio: 5, vede: 5 },
  { titolo: 'Il falso fuoco', dice: 'Qualcuno ha acceso un fuoco sulla Punta. Al buio, le navi vanno verso quello.', righe: ['.......', '.....x.', 'x.....x', '.......', 'x.x..x.', 'xx.x..x', '....x..', '....x..'], navi: [{ id: 'grano', n: 'Il barcone del grano', x: 3, dopo: 0 }, { id: 'medico', n: 'La lancia del medico', x: 0, dopo: 2 }, { id: 'giostra', n: 'La nave della giostra', x: 5, dopo: 2 }], olio: 4, fuoco: 1 },
];
export async function accende(C, i) { const r = await lanterna(MARI[i]); N().salve.push(...r.salve); N().arenate.push(...r.arenate); return r; }

// ---------------------------------------------------------------- Tramonto
export async function tramonto(C) {
  await palco(C, 'cucina'); C.music('porto'); await C.fade(0, 1200);
  await D(C, `| Capo Tacito, un'ora prima del buio. La cucina del faro.
    uldFa n| Ulderico Pesi, Compagnia dei Porti. Ho qui un foglio.
    elviraFa n| Si asciughi i piedi.
    uldFa n| Sono asciutti. Sono venuto col carro.
    elviraFa n| Allora se li bagni e poi se li asciughi. Qui si entra così.
    @wait 500
    uldFa d| *Considerato* che il porto nuovo dispone di quattordici boe luminose. *Considerato* il prezzo dell'olio. Il faro di Capo Tacito cessa il servizio domani, al sorgere del sole.
    elviraFa n| Lo so. L'hanno scritto anche sul giornale. Mi ci hanno incartato le alici.
    nicoFa n| Un tavolo. Due sedie. Una guardiana.
    uldFa n| Nico, le persone non si contano.
    nicoFa n| Lei ha detto *tutto quello che c'è*.
    uldFa n| Il ragazzo tiene l'inventario. È il figlio di mia sorella. Conta le cose da quando sta in piedi, tanto valeva dargli un quaderno.
    nicoFa n| Una pentola. C'è qualcosa dentro la pentola.
    elviraFa n| Zuppa. Contala dopo, che adesso è una e fra poco sono tre.
    uldFa n| Noi veramente dovremmo... la procedura prevede che io assista allo spegnimento.
    elviraFa n| E prima dello spegnimento c'è una notte intera. Lei quante ne ha fatte?
    uldFa n| Di notti?
    elviraFa n| Io quattordicimilaseicento. Questa è l'ultima, e la faccio come le altre. Si sieda.`);
  const i = await C.choose('Ulderico guarda la sedia. Ha paura del mare, e la sedia dà sul mare.', ['«Quella dà sulla stufa. È più calda.»', '«Il mare di sera non morde.»']);
  await D(C, i ? `uldFa n| Io non ho paura del mare. Sono io che non piaccio a lui.
    elviraFa n| È lo stesso con tutti. Non si offenda.` : `uldFa n| ...Grazie.
    | Sposta la sedia di un palmo. Poi di un altro palmo.
    nicoFa n| Lo zio soffre l'acqua. Anche nei bicchieri.`);
  await D(C, `elviraFa n| Allora. Serve lo stoppino, e lo stoppino l'hanno preso i gabbiani per farci il nido. Lo prendono ogni anno. Ogni anno me lo riprendo.
    elviraFa n| Venite anche voi. Chi mangia la zuppa porta il mezzomarinaio.`);
}
// ---------------------------------------------------------------- Le cose del faro
export const COSE38 = {
  registro: async C => { trova('registro'); await D(C, `| Il registro delle notti. Quaranta volumi, tutti con la stessa calligrafia.
    elviraFa n| Prendi una notte. Una qualunque.
    nicoFa n| «Vento da terra. Passano in nove. Ore zero e trenta: tre lampi da ponente. *La Rondine, passa*.»
    nicoFa n| E questa: «Pioggia. Passano in due. Ore zero e trenta: tre lampi da ponente. *La Rondine, passa*.» E questa. E questa.
    uldFa n| Una linea regolare. Che cosa trasporta?
    elviraFa t| Non è mai arrivata.
    @wait 700
    elviraFa n| Era la mia prima notte. Mi sono addormentata, e lo stoppino è annegato nell'olio. Undici minuti. La Rondine doveva passare in quegli undici minuti, con dodici persone. Non l'ha più vista nessuno.
    elviraFa n| La notte dopo, a mezzanotte e mezza, tre lampi. È il saluto delle navi. Le ho risposto. Che cosa dovevo fare?
    | Nico sfoglia. Conta le righe, come conta tutto.
    nicoFa n| Qui i lampi non ci sono. «Nebbia.» Neanche qui. «Nebbia.» Con la nebbia non passa mai.
    elviraFa n| Con la nebbia non passa nessuno.
    nicoFa n| Qui, con la nebbia, ne sono passate sei.`); },
  carta: async C => { trova('carta'); await D(C, `| Una carta del golfo, appesa storta. Il sale l'ha resa trasparente.
    uldFa n| È del secolo scorso. Quella nuova è molto più pulita. Hanno tolto le cose inutili.
    nicoFa n| Qui a ponente c'è uno scoglio, e il nome l'hanno raschiato via.
    uldFa n| Appunto. Non ci passa nessuno. Una cosa dove non passa nessuno è una macchia.
    nicoFa n| Però prima ce l'aveva, un nome. Finiva in «-lmo».`); },
  finestra: async C => { trova('finestra'); await D(C, `| La finestra di ponente. Sul davanzale di pietra ci sono due conche lisce, a distanza di spalle.
    nicoFa n| Due buchi.
    elviraFa n| Due gomiti. I miei. Mi metto lì e guardo i tre lampi.
    nicoFa n| Tutte le notti nello stesso punto?
    elviraFa n| Si vedono da lì. Se mi sposto, il pilastro me li copre.
    | Nico appoggia i gomiti nelle conche. Gli stanno larghe. Chiude un occhio, come con la fionda.`); },
  latta: async C => { trova('latta'); await D(C, `| Fra gli scogli c'è una latta portata dalla corrente. Vuota, col tappo chiuso bene.
    uldFa n| Olio da lampada, prima scelta. È la marca della Compagnia, la mandiamo solo ai fari. Signora, questa è vostra. Andrebbe restituita.
    elviraFa n| Non è mia. Le mie le restituisco. Me le contate voi.
    nicoFa n| Ventidue. Le ho contate, ci sono tutte.
    uldFa n| Allora sarà di un altro faro.
    elviraFa n| Non ce ne sono, altri fari. Da qui a tre giorni di mare.`); },
  stivali: C => D(C, `| Un paio di stivali da uomo, ingrassati di fresco.
    nicoFa n| Di chi sono?
    elviraFa n| Del guardiano di prima. Mio padre. Aspettano.
    uldFa n| Che cosa?
    elviraFa n| Gli stivali? Niente. È che a buttarli mi sembrava di dargli ragione.`),
  orologio: C => D(C, `| L'orologio della cucina. È avanti di undici minuti.
    uldFa n| È avanti di undici minuti.
    elviraFa n| Sì.
    | Ulderico aspetta il seguito. Il seguito non arriva. Lui, che di mestiere regola gli orologi degli altri, questa volta non tocca niente.`),
  pentola: C => D(C, `| Zuppa di pesce. Ce n'è per sei, e in casa siete in tre.
    elviraFa n| Ne faccio sempre di più. Le notti brutte arriva gente.
    nicoFa n| E quelle belle?
    elviraFa n| Mangio zuppa per una settimana.`),
  stufa: C => D(C, `| La stufa. Sopra, dodici ganci per i panni bagnati.
    nicoFa n| Perché dodici?
    elviraFa n| Conta le cose che ci sono, Nico. Non quelle che non sono arrivate.`),
  muretto: C => D(C, `| Il muretto sul mare. Qualcuno ci ha inciso una tacca per ogni nave aiutata, e poi ha finito il muretto.
    uldFa n| Danneggiamento di proprietà della Compagnia.
    elviraFa n| Quella tacca lì è un nipote del presidente della Compagnia.
    uldFa n| ...È un bel muretto.`),
};
export async function nido(C) {
  await D(C, `| Il nido è fatto di alghe, spago, un guanto, e un ottimo stoppino da faro. I proprietari sono in casa.
    uldFa s| Sono molto grossi.
    elviraFa n| Sono la terza generazione. La nonna era peggio.`);
  await C.battle('gabbFa'); S.flags.stopFa = 1;
  await D(C, `elviraFa n| Lo stoppino. In cambio vi lascio il guanto dell'altro anno, così avete il paio.
    nicoFa n| Un gabbiano, due gabbiani, tre gabbiani. Uno mi ha guardato male.
    uldFa n| Mi hanno firmato il cappello.
    elviraFa n| Adesso si accende.`); S.obj = OBIETTIVI.lampada; C.save();
}
// ---------------------------------------------------------------- La prima ora
const ARRIVI = {
  fratelli: [`primoFa n| Buonasera. Abbiamo parcheggiato sugli scogli.
    secFa n| Io avevo detto a destra.
    primoFa a| Lui *non* ha detto a destra. Signora, gli dica che non ha detto a destra.
    elviraFa n| Diteglielo voi, è seduto accanto.
    secFa n| Non ci parliamo. Dal funerale di papà. Undici anni.
    nicoFa n| E state sulla stessa barca?
    primoFa n| La barca è una.`, `| La Due Fratelli passa sotto il faro. Tre colpi di corno. Poi altri tre, più arrabbiati: uno per fratello.
    elviraFa n| Primo e Secondo. Non si parlano da undici anni, e ognuno vuole salutare per conto suo.`],
  posta: [`irideFa f| Posta! È un po' bagnata. Anch'io.
    uldFa n| Signorina, lei è naufragata.
    irideFa f| Solo la barca. Le lettere le avevo sotto il cappello. C'è anche una cosa per il faro, sono quarant'anni che non ci arriva niente e proprio stasera.
    elviraFa n| È la bolletta.
    irideFa n| ...È la bolletta.`, `| Il postale passa e saluta col corno. Dal ponte qualcuno lancia un pacchetto, e lo lancia bene.
    nicoFa n| È la bolletta dell'olio.
    elviraFa n| Iride non ha mai sbagliato una mira.`],
  sposa: [`bettaFa a| Non mi guardate. Il vestito era bianco.
    elviraFa n| Si metta lì, il gancio grande è per lei. A che ora si sposa?
    bettaFa t| Ieri.
    @wait 500
    bettaFa n| Lui aspetta. È uno che aspetta. È per questo che ci vado con qualunque mare.`, `| La barca coi fiori passa così vicino che si sente cantare. Male, ma in tanti.
    elviraFa n| Una sposa. In ritardo di un giorno, a giudicare dai fiori.`],
  zattera: [`tullioFa n| Permesso. Io sarei Tullio. Lei è Contessa. È una mucca.
    uldFa s| La mucca è in *cucina*.
    tullioFa n| Fuori fa freddo.
    nicoFa f| Una mucca!
    elviraFa n| Contessa può restare. Lei si asciughi i piedi.`, `| Passa una zattera. Sopra c'è un uomo in piedi. Accanto all'uomo c'è una mucca, seduta.
    uldFa n| L'avete vista tutti?
    nicoFa n| Una mucca. L'ho scritta.`],
};
const arrivo = (k, ok) => ARRIVI[k][ok ? 1 : 0];
export async function primaOra(C) {
  await palco(C, 'lampada'); C.music('lume'); await C.fade(0, 900);
  await D(C, `| La stanza della lampada. Vetri su tutti i lati, e in mezzo la lente: è alta come Ulderico, e molto più trasparente.
    elviraFa n| Si accende da sotto, si gira da qui. La luce non *spinge* le navi, lo dicono tutti ed è sbagliato. La luce dice soltanto: *io sono qui*. Il resto lo fanno loro.
    uldFa n| E se non la vedono?
    elviraFa n| Vanno dritte. Le persone al buio vanno sempre dritte.
    @sfx bolt ; flash .5
    nicoFa s| Oh.
    | Il fascio parte dalla lente ed esce sul mare, lungo, bianco, senza fare rumore.`);
  await accende(C, 0); await palco(C, 'cucina2'); await C.fade(0, 700);
  for (const k of ['fratelli', 'posta']) await D(C, arrivo(k, salva(k)));
  await D(C, N().arenate.length ? `elviraFa n| Gli scogli si tengono le barche fino all'alta marea, poi le ridanno. Intanto c'è la zuppa.
    uldFa n| Ma non dovremmo compilare... c'è un modulo, per i naufragi.
    elviraFa n| Li chiami ospiti. Per gli ospiti non c'è il modulo.` : `uldFa n| Tutto qui? Due navi?
    elviraFa n| Due navi, nove persone, una bolletta. Non è poco. È che quando va bene non si vede.
    | Ulderico scrive qualcosa sul foglio. Poi lo cancella.`);
}
// Chi è in cucina fra una salita alla lampada e l'altra
export const PARLA38 = {
  primoFa: C => D(C, `primoFa n| Dica a mio fratello che la zuppa scotta.
    secFa n| Dica a mio fratello che lo so.
    nicoFa n| Dice che lo sa.
    primoFa n| Grazie.`),
  secFa: C => D(C, `secFa n| Lo sa perché non ci parliamo? Papà ha detto: la barca va a chi la merita. Poi è morto, senza dire chi.
    nicoFa n| E chi la merita?
    secFa n| Nessuno dei due. È l'unica cosa su cui siamo d'accordo.`),
  irideFa: C => D(C, `irideFa n| La posta di ponente non esiste più. Mia nonna la faceva: una volta l'anno, uno scoglio con una casetta. Poi hanno tolto lo scoglio dalla carta, e le lettere sono tornate indietro.
    nicoFa n| Ma lo scoglio c'era ancora.
    irideFa n| Sì, ma senza carta non c'è l'indirizzo.`),
  uldFa: C => D(C, `uldFa n| Io porto fogli. Nella vita ho chiuso due mulini, un ponte e una scuola di flauto. La gente mi guarda e aspetta che me ne vada.
    elviraFa n| E lei?
    uldFa t| Me ne vado. È compreso nella procedura.`),
  bettaFa: C => D(C, `bettaFa n| Quanto manca all'alba?
    elviraFa n| Meno di quanto sembra. Lui dove aspetta?
    bettaFa f| Sul molo dell'altra riva. Con le scarpe strette.`),
  tullioFa: C => D(C, `nicoFa n| Perché si chiama Contessa?
    tullioFa n| L'ho vinta a carte a una contessa. Mi sembrava giusto che le restasse qualcosa.`),
  signFa: C => D(C, `signFa n| Una candela non ce l'avete, vero? Per il compleanno.
    elviraFa n| Al piano di sopra c'è la più grande della costa.
    signFa f| L'ho vista. È per questo che sono venuto.`),
};
// ---------------------------------------------------------------- La nebbia e i tre lampi
export async function nebbia(C) {
  await palco(C, 'lampadaN'); C.music('memoria'); await C.fade(0, 900);
  await D(C, `| Le undici e mezza. Il mare non c'è più: al suo posto c'è un bianco che respira.
    uldFa n| Le boe del porto nuovo si vedrebbero, con questa?
    elviraFa n| No.
    uldFa n| E voi?
    elviraFa n| Un poco. Abbastanza da vicino. Bisogna aspettare che arrivino, e farlo all'ultimo.
    nicoFa n| Qualcuno canta. Qualcuno... *muggisce*?`);
  await accende(C, 1); await palco(C, 'cucina3'); C.music('porto'); await C.fade(0, 700);
  for (const k of ['sposa', 'zattera']) await D(C, arrivo(k, salva(k)));
  await D(C, salva('nera') ? `@sfx passo ; wait 500
    | Bussano. È un signore vestito di nero, asciutto, col cappello in mano.
    signFa n| Buonasera. Sono quello della barca nera. Mi avete fatto passare, e a me di solito fanno il contrario. Volevo pagare il disturbo.
    uldFa n| Che cosa trasporta, la sua barca?
    signFa n| Discrezione.` : `@sfx passo ; wait 500
    | Bussano. È un signore vestito di nero, fradicio, col cappello in mano.
    signFa n| Buonasera. Ho lasciato una barca sui vostri scogli. È nera, non si vede, ed era questa l'idea.
    uldFa n| Che cosa trasporta, la sua barca?
    signFa n| Al momento, acqua.`);
  await D(C, `elviraFa n| Si sieda. Come si chiama?
    signFa n| Signor R. Mi scusi, è un'abitudine. Stasera compio quarant'anni, e avevo voglia di farlo dove c'è una luce accesa.
    nicoFa f| Buon compleanno!
    signFa n| Grazie. È il primo che non passo in mare. Ci sono nato.
    @wait 500 ; sfx wind
    | L'orologio della cucina batte la mezza. È avanti di undici minuti. Elvira è già in piedi.`);
  await palco(C, 'lampada'); C.music('lume'); await C.fade(0, 700);
  await D(C, `| La nebbia si strappa, piano, come carta bagnata. Sotto c'è il mare, nero e fermo.
    elviraFa n| Adesso.
    @wait 1200 ; flash .3 ; sfx ok ; wait 500 ; flash .3 ; sfx ok ; wait 500 ; flash .3 ; sfx ok ; wait 700
    nicoFa s| Tre!
    elviraFa f| *La Rondine, passa.* Buonanotte, Rondine.
    | Copre la lampada tre volte. Lo fa come si rimbocca una coperta.
    uldFa t| E domani, a chi...
    @wait 600
    | Non finisce la frase. Per un uomo che legge fogli, è un inizio.`);
  await capisce(C);
}
// Che cosa non torna? Chi ha letto gli indizi può arrivarci da solo
export const quasi = () => quanti() >= 3;
async function capisce(C) {
  if (!quasi()) return D(C, `nicoFa n| Signora Elvira. C'è una cosa che non torna, ma non so quale.
    elviraFa n| Capita anche a me. Da quarant'anni.`);
  await D(C, `nicoFa n| Signora Elvira. Ho messo i gomiti nei suoi buchi. C'è una cosa che non torna.`);
  const i = await C.choose('Nico ha il quaderno aperto. Che cosa non torna?', ['Una nave si muove. Quei lampi no.', 'La Rondine aveva dodici persone, non tredici.', 'Mezzanotte e mezza è tardi per una nave.']);
  if (i) return D(C, i === 1 ? `nicoFa n| No, sono dodici, ho contato. Allora non lo so.
    elviraFa n| Lascia stare. Certe cose si salutano e basta.` : `elviraFa n| Per una nave non è mai tardi.
    nicoFa n| Allora non lo so.`);
  S.flags.saFa = 1;
  await D(C, `nicoFa n| Una nave si *muove*. Se ogni notte la vede dallo stesso buco, allora è ferma. E se è ferma non è una nave.
    @wait 800
    uldFa s| La latta. Olio da faro.
    nicoFa n| Lo scoglio senza nome. E con la nebbia non si vede, perché è *lontano*, non perché non passa.
    @wait 900
    | Elvira non dice niente. Mette i gomiti nelle conche, e per la prima volta in quarant'anni guarda i tre lampi senza salutarli.
    elviraFa n| C'è qualcuno, là.
    elviraFa t| C'è qualcuno che da quarant'anni mi risponde. E io lo chiamo col nome di una barca.`);
}
// ---------------------------------------------------------------- Il falso fuoco
export async function fuoco(C) {
  await palco(C, 'lampada'); C.music('malanotte'); await C.fade(0, 700);
  await D(C, `@wait 500 ; sfx fire
    nicoFa n| Un'altra luce. Ma questa è rossa.
    elviraFa d| È sulla Punta Storta. Dove non c'è niente, tranne gli scogli.
    uldFa n| Forse qualcuno che si scalda?
    elviraFa d| È qualcuno che *pesca*. Accende un fuoco sugli scogli, le navi lo prendono per me, e al mattino lui raccoglie quello che galleggia. Si chiamano Raccattari. Non se ne vedevano da...
    | Si ferma. Guarda l'orologio che non c'è.
    elviraFa n| Dopo. Adesso arrivano in tre.`);
  const r = await accende(C, 2);
  await D(C, r.arenate.length > 1 ? `nicoFa t| Il fuoco le ha tirate a sé.
    elviraFa d| Stanno a galla. Le persone stanno sempre a galla, se qualcuno va a prenderle. *Andiamo.*` : `nicoFa f| Sono passate quasi tutte!
    elviraFa d| E la prossima? Io da qui posso solo fare luce. Quella roba va *spenta*. Andiamo.`);
  await D(C, `uldFa s| Andiamo... in barca?
    elviraFa n| A piedi, c'è la bassa marea. Però bagna fino alle ginocchia.
    | Ulderico guarda l'acqua. L'acqua guarda Ulderico. Lui si toglie le scarpe, le mette in fila, e apre l'ombrello.`);
  await palco(C, 'punta'); C.music('battaglia'); await C.fade(0, 800);
  await D(C, `comareFa f| Buonasera, Elvira. Non è domani che chiudi? Ho solo cominciato un po' prima.
    elviraFa d| Spegni.
    comareFa n| Mia madre accendeva qui, e la madre di mia madre. Voi avete il faro, noi abbiamo la Punta. È una tradizione pure questa.
    elviraFa n| Tua madre. Accendeva anche quarant'anni fa?
    comareFa n| La notte che ti sei addormentata? Eccome. Un fuoco bellissimo. Non è venuto *nessuno*. Ce lo siamo guardato noi, coi piedi al freddo.
    @wait 700
    elviraFa s| Nessuno?
    comareFa a| Neanche una cassetta. E stanotte non ho voglia di tornare a casa a mani vuote. *Ragazzi!*`);
  await C.battle('comareFa');
  await D(C, `@sfx wind
    | Ulderico chiude l'ombrello. Sotto l'ombrello c'era il fuoco, e adesso c'è solo del fumo.
    uldFa s| L'ho spento. L'ho spento *io*.
    nicoFa f| Un falso fuoco. Spento. Lo scrivo a nome tuo, zio.
    comareFa n| E adesso che faccio, il mestiere onesto?
    elviraFa n| C'è un posto alle boe. Ne hanno quattordici, e non hanno pensato a chi le pulisce.
    comareFa n| ...Pagano?
    uldFa n| C'è un modulo.
    @wait 600
    | Sulla strada del ritorno Elvira cammina davanti, e non dice una parola. Conta anche lei, adesso. Una barca, dodici persone, undici minuti di buio. E sugli scogli, la mattina dopo, niente.`);
}
// ---------------------------------------------------------------- La falena
export async function falena(C) {
  await palco(C, 'lampada'); C.music('triste'); await C.fade(0, 900);
  await D(C, `| Le cinque. Resta poco olio, e poca notte.
    uldFa n| Fra un'ora sorge il sole. Devo... c'è una firma.
    elviraFa n| Alle sei. Prima manca ancora qualcuno.
    nicoFa n| Un'altra nave?
    elviraFa n| No. Lei viene per la lampada.
    @sfx wind ; shake .4 ; wait 700
    | Qualcosa si posa sul tetto, e il tetto si lamenta. Poi una zampa di velluto, lunga come un remo, tocca il vetro. Piano, come si bussa.
    uldFa s| È una falena.
    elviraFa n| È *la* falena. Viene ogni autunno, l'ultima notte senza luna. Vuole la luce, tutta, e quando la vuole si dimentica del vetro. Le altre volte la tenevo fuori fino a mattina.
    nicoFa n| E poi?
    elviraFa n| Poi il sole è più grande di me, e lei va da lui.
    @sfx smash ; shake .7`);
  await C.battle('falenaFa');
  await D(C, `| La falena si ferma. Ha le ali piene di sale, e una polvere d'argento che cade sui vetri e fa luce per conto suo.
    elviraFa n| Basta, su. Lo so. Lo so che domani non la trovi.
    | Le appoggia una mano sul muso, dove ci sarebbe la fronte. Restano così.
    nicoFa n| Che cosa farà, l'anno prossimo?
    elviraFa t| Quello che fanno tutti. Va dritta.`);
}
// ---------------------------------------------------------------- Alba
export const conOlio = () => N().salve.length;
export async function alba(C) {
  await palco(C, 'alba'); C.music('ninna'); await C.fade(0, 1400);
  await D(C, `| Il cielo si fa grigio, poi rosa, poi non sa più che cosa fare. Sul prato del faro c'è gente.
    signFa n| Signora. Prima di andare, volevo dirle il mio nome. Di solito non lo dico, ma lei è una che scrive le cose.
    signFa n| Mi chiamo Rondino.
    @wait 900
    elviraFa s| Come?
    signFa n| Come la barca dove sono nato. Quarant'anni fa, stanotte. Il capitano doveva entrare a Capo Tacito, ma ha visto tutto buio, e un fuoco rosso dove non doveva esserci. Mia madre gridava. Lui ha detto: *lì non mi fido*, e ha tirato dritto fino all'altra costa.
    signFa n| Siamo sbarcati in tredici. Lei ne aspettava dodici, vero? Io non ero sulla lista.
    @wait 1200
    nicoFa s| Tredici.
    | Elvira si siede sul muretto, su quarant'anni di tacche.
    elviraFa t| Undici minuti.
    signFa n| Se il faro era acceso, la Rondine entrava. Passando accanto a quel fuoco. Mia madre diceva sempre: ci ha salvati una che dormiva.
    @wait 900
    elviraFa r| ...Che stupidaggine. Che *enorme* stupidaggine.
    | Ride, e si asciuga la faccia con la manica della cerata, che è bagnata, e peggiora le cose.`);
  await D(C, S.flags.saFa ? `nicoFa n| Allora chi è che fa i tre lampi, lo sappiamo. La Rondine, lo sappiamo. Manca solo il perché.
    elviraFa n| Quello si va a chiedere.` : `nicoFa n| Ma allora... se la Rondine è arrivata, chi è che ogni notte risponde?
    | Nessuno dice niente. Dalla parte di ponente c'è solo mare.`);
  await D(C, `uldFa n| Sono le sei. Io ho qui... c'è un foglio.
    | Lo tiene come se scottasse.
    uldFa t| Decida lei. Io scrivo quello che decide. È la prima volta che lo dico, e mi gira un po' la testa.`);
  const L = S.flags.saFa ? ['Spegnere, e andare a ponente', 'Tenerlo acceso'] : ['Spegnere', 'Tenerlo acceso'], i = await C.choose('L\'ultimo giro di luce.', L);
  return finale(C, i ? 1 : S.flags.saFa ? 0 : 2);
}
const GENTE = () => [salva('fratelli') || arenata('fratelli') ? `primoFa n| Noi portiamo una latta al mese. *Io* porto una latta al mese.
    secFa n| Io due.
    primoFa a| Tre!
    @wait 500
    secFa s| ...Mi hai parlato.
    primoFa s| ...Hai cominciato tu.` : '', `irideFa f| Io la posta la porto lo stesso. Se c'è un indirizzo.`, salva('sposa') ? 'bettaFa f| Noi ci siamo sposati un\'ora fa! Aspettava ancora! Mettete anche il nostro!' : 'bettaFa n| Io devo andare a sposarmi. Però una latta la lascio. Le bomboniere erano brutte comunque.', `tullioFa n| Contessa non ha olio. Ha del latte.
    nicoFa n| Una mucca, generosa.`].filter(Boolean).join('\n');
export async function finale(C, n) {
  if (n === 1) {
    await D(C, `elviraFa d| Resta acceso.
      uldFa n| Con quale olio?
      @wait 500
      ${GENTE()}
      signFa n| E io conosco un fornitore. Non faccia domande.
      uldFa n| Non ne faccio. Le scrivo soltanto.
      | Ulderico gira il foglio. Dietro è bianco. Scrive: *Considerato che c'è gente.* Poi prende il timbro, ci respira sopra, e lo fa cadere forte.`);
    await C.fade(1, 900); await palco(C, 'dopo'); C.music('lume'); await C.fade(0, 1200);
    await D(C, `| Un mese dopo, mezzanotte e mezza.
      nicoFa n| Ho inventato un alfabeto. Un lampo corto, un lampo lungo. Ho messo la tabella in una latta vuota, e la latta nella corrente giusta. Vediamo.
      @wait 900 ; flash .3 ; sfx ok ; wait 400 ; flash .3 ; sfx ok ; wait 700 ; flash .3 ; sfx ok ; wait 900
      nicoFa n| C, H, I. *Chi*. Poi S, E, I.
      ${S.flags.saFa ? 'elviraFa f| Digli: Elvira. Digli che sono una persona. Che non sono mai stata una nave.' : `elviraFa s| È una persona.
      nicoFa n| È uno scoglio. Quello senza nome. C'è sempre stato qualcuno.
      elviraFa f| Digli: Elvira.`}
      | Ci vuole quasi tutta la notte. Un faro parla piano. Quando la risposta è finita, Nico la legge due volte, perché la prima gli trema la voce.
      nicoFa n| «Mi chiamo Elmo. Quella notte mi si è spenta la lampada. Undici minuti. Credevo che la Rondine foste voi.»`);
  } else if (n === 0) {
    await D(C, `elviraFa n| Spegnete voi. Io ho le mani occupate.
      | Ha già un remo.
      @sfx wind ; wait 700
      | La lampada si spegne. Non fa rumore. Fa solo giorno.
      uldFa d| Vengo anch'io.
      nicoFa s| Zio. È in *barca*.
      uldFa d| Lo vedo. È tutto quell'azzurro. Andiamo prima che ci ripensi.`);
    await C.fade(1, 900); await palco(C, 'scoglio'); C.music('memoria'); await C.fade(0, 1200);
    await D(C, `| Tre ore a remi. Lo scoglio senza nome ha una casetta, un orto grande come un tavolo, e un faro. Piccolo. Una lampada su un palo, sotto un tetto fatto con una barca.
      | Sulla porta c'è un vecchio con un registro in mano.
      elmoFa n| ...
      elviraFa n| ...
      @wait 900
      elmoFa n| Stanotte avete risposto in ritardo.
      elviraFa n| C'era nebbia.
      elmoFa n| Lo so. Ho scritto: *nebbia*.
      | Le porge il registro. Quaranta volumi, tutti con la stessa calligrafia, che non è la sua. Elvira legge una riga. Poi un'altra.
      elviraFa n| «Ore zero e trenta. Tre lampi da levante. La Rondine, passa.»
      @wait 900
      elmoFa t| Quella notte mi si è spenta la lampada. Undici minuti. Era una nave con dodici persone, e io...
      elviraFa f| Tredici.
      elmoFa s| Come?
      elviraFa f| Erano tredici, e stanno tutti bene. Uno compie gli anni. Mi faccia sedere, che è lunga.`);
  } else {
    await D(C, `elviraFa n| Spenga.
      | Ulderico sale. Ci mette molto. Quando la lampada si spegne non fa rumore. Fa solo giorno.
      @sfx wind ; wait 900
      elviraFa n| Ecco. Adesso sono una signora con una zuppa.
      nicoFa n| Un faro. Spento.
      | Lo scrive, e poi resta con la matita sul foglio, perché in fondo alla pagina avanza una riga.`);
    await C.fade(1, 900); await palco(C, 'riva'); C.music('memoria'); await C.fade(0, 1400);
    await D(C, `| La notte dopo Elvira va alla finestra lo stesso. Mezzanotte e mezza. Tre lampi, da ponente.
      elviraFa t| Non posso, Rondine. Mi hanno...
      @wait 900 ; flash .3 ; sfx ok ; wait 400 ; flash .3 ; sfx ok ; wait 400 ; flash .3 ; sfx ok ; wait 900
      | Altri tre. Più veloci. Altri tre. Poi niente.
      @wait 900
      | All'alba, dalla parte dove non c'è niente, arriva una barca a remi. Ci sono sopra un vecchio, una lampada accesa in pieno giorno, e quaranta registri.
      elmoFa s| Il vostro faro. Ho visto *buio*. Ho pensato... undici minuti va bene, lo so com'è, ma tutta la notte...
      elviraFa s| Voi siete la Rondine?
      elmoFa n| Io? No, signora. La Rondine siete *voi*.
      @wait 1200
      | Si guardano. In mezzo ci sono quarant'anni di buonanotte.
      elviraFa f| Si asciughi i piedi. C'è la zuppa.`);
  }
  await C.fade(1, 900); await palco(C, 'fine'); await C.fade(0, 1200);
  await D(C, `| ${['A Capo Tacito il faro è spento. La Compagnia ha ricevuto un foglio che dice: *la guardiana è uscita*. Alla voce «motivo», qualcuno ha scritto: *era ora*.', 'Sulla carta nuova del golfo ci sono due fari, e uno scoglio che si chiama di nuovo Sant\'Elmo. L\'ha voluto un ispettore. C\'era un modulo.', 'Il faro di Capo Tacito non si è più riacceso. Ma in cucina, a mezzanotte e mezza, l\'orologio batte l\'ora giusta. L\'hanno regolato in due.'][n]}
    nicoFa n| Navi passate: ${N().salve.length}. Navi parcheggiate: ${N().arenate.length}. Mucche: una. Guardiani: *due*.
    nicoFa f| Inventario finito.`);
  chiudi('faro', n); S.obj = ''; S.flags.finita = 1; await C.fade(1, 1200); await C.narr(`«${storia('faro').fini[n]}»`); C.save(); C.theEnd();
}
