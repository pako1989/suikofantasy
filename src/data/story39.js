// Il conto, per favore: dialoghi, porte e finali. ATTENZIONE: contiene tutta la trama di questa storia, e viene dopo la storia principale.
// Brando apre la locanda e invita i suoi creditori. Fermi nella storia principale: i debiti sono delle famiglie dei compagni del Martello, che all'ordine hanno obbedito (story.js); lui se n'è andato senza gridare.
// Le buste di Varco Grigio sono un'altra cosa, e lì è già tutto detto con Goran (story2.js): qui non se ne parla.
// Prima di ogni porta si guarda la casa, poi si mette in fila il discorso (discorso.js). Come è andata sta in S.flags.porteBu: 0 chiusa, 1 socchiusa, 2 aperta.
import { S } from '../state.js';
import { D } from './story.js';
import { chiudi, storia } from './storie.js';
import { conti as bis } from './bis.js';
import { discorso } from '../discorso.js';

export const PALCHI39 = {};
const palco = (C, id) => PALCHI39[id](C);
export const NOMI39 = { brandoBu: 'Brando', nellaBu: 'Nella', amaliaBu: 'Amalia Bossi', gervasoBu: 'Gervaso', darioBu: 'Dario', fulviaBu: 'Donna Fulvia', ba1Bu: 'Primo bandito', ba2Bu: 'Secondo bandito' };
export const portaBu = k => S.flags.porteBu?.[k], giornoBu = () => S.flags.giornoBu || 0, vistoBu = k => !!S.flags.vistiBu?.[k];
export const CASE = ['amalia', 'gervaso', 'dario'];
export const aperte = () => CASE.filter(k => portaBu(k) === 2).length;

// ---------------------------------------------------------------- Le porte. Ogni pezzo ha il suo peso per chi ascolta (v) e la sua risposta (r)
export const PORTE = {
  amalia: {
    titolo: 'La porta del forno', dice: 'Amalia, la vedova di Renzo. Tre frasi, poi si bussa.',
    cose: { medaglia: ['Sotto la pentola c\'è una medaglia. A faccia in giù.', `| Sul davanzale c'è una pentola a raffreddare. Sotto, per non segnare il legno, una medaglia della Compagnia. A faccia in giù.\nbrandoBu t| Quella di Renzo. Ci teneva più che ai denti.`],
      vaso: ['Un vaso con scritto SCUOLA, e dentro le mie buste.', `| Dalla finestra si vede uno scaffale. Farina, sale, e un vaso con scritto SCUOLA. Dentro ci sono delle buste, legate per anno.\nbrandoBu s| Le ha contate.\nbrandoBu n| Certo che le ha contate. Io so solo che ci ho messo dentro. Lei sa quanto.`],
      scarpina: ['Una scarpina da bambino, appesa. Non è di casa.', `| Accanto alla porta, appesa a un chiodo, c'è una scarpina. È troppo piccola per i figli di Amalia, che ormai la guardano dall'alto. È bruciata sulla punta.\nbrandoBu c| ...\nbrandoBu t| Quella non viene da questa casa.`] },
    voci: {
      eroe: { t: '«Renzo è morto da eroe.»', v: -2, r: `amaliaBu a| La medaglia la uso sotto la pentola. Mi faccia capire se devo cambiare pentola o cambiare discorso.` },
      ordine: { t: '«L\'ordine era un villaggio che dormiva. Renzo l\'ha eseguito.»', v: 2, r: `amaliaBu t| Me l'hanno rimandato con una scarpina in tasca.\namaliaBu n| Undici anni che aspetto che qualcuno mi dica una cosa che so già.` },
      via: { t: '«Io me ne sono andato la sera prima, e non l\'ho detto a nessuno.»', v: 1, r: `amaliaBu n| E Renzo se n'è accorto?\nbrandoBu t| Dormiva.\namaliaBu n| Dormiva sempre. È l'unica cosa che ho rimproverato a quell'uomo per dodici anni. Poi ho dovuto trovarne un'altra.` },
      soldi: { t: '«Se servono altri soldi, basta dirlo.»', v: -1, r: `amaliaBu a| Il forno rende. I ragazzi leggono e scrivono. Lei che cosa sta cercando di comprare?` },
      cena: { t: '«Venerdì apro una locanda. C\'è un posto per lei.»', v: 1, r: `amaliaBu s| Mi sta invitando a *cena*?\nbrandoBu n| Minestra. Il pane, a questo punto, non oso.` },
      tempo: { t: '«È passato tanto tempo.»', v: -1, r: `amaliaBu n| Per lei sì. Io lo misuro in buste. Sono poche, sa? Undici.` } },
    fine: [`| La porta si chiude. Non sbatte: è peggio.\nbrandoBu t| Ha tolto anche la pentola dal davanzale.`,
      `amaliaBu n| Non so. Il venerdì impasto per il sabato.\n| La porta resta aperta di un dito. Ne esce odore di pane.\nbrandoBu n| Un dito. Ho avuto paghe peggiori.`,
      `amaliaBu n| Aspetti lì.\n| Torna con un sacco. Pesa quanto un bambino, ed è caldo.\namaliaBu n| Venerdì il pane lo porto io. La sua minestra non la conosco, il mio pane sì.\namaliaBu t| E la scarpina la stacco. Non la butto. La stacco.`] },
  gervaso: {
    titolo: 'La sedia sulla strada', dice: 'Gervaso, il padre di Milo. Non vede più da sei anni. Tre frasi.',
    cose: { sedia: ['Una sedia sulla porta, girata verso la strada.', `| Una sedia di paglia sta sulla soglia, girata verso la strada. Il legno dei braccioli è liscio come un sasso di fiume.\nbrandoBu n| Chi non ci vede si siede verso il fuoco. Questo si siede verso chi arriva.`],
      lettera: ['L\'ultima lettera di Milo, piegata in quattro mille volte.', `| Sul tavolino, sotto un sasso, una lettera. Lungo le pieghe si vede il tavolo.\n| «Babbo, sto bene, qui si mangia. Tarsk cucina come la mamma, cioè male. Milo.»\nbrandoBu t| Cucinavo benissimo.\nbrandoBu t| ...Cucinavo malissimo. Avevo ventisette anni e un mestolo solo.`],
      vicina: ['La vicina gli legge le buste: «Da parte dell\'esercito».', `| Una vicina stende i panni.\n| «Se è per Gervaso, parli forte e dica cose allegre. Io gli leggo che i soldi li manda l'esercito, con molta stima. Lui dice di sì con la testa. Non ci crede, ma è educato.»\nbrandoBu n| Con molta stima.\n| «L'ho aggiunto io.»`] },
    voci: {
      stima: { t: '«I soldi li manda l\'esercito. Con molta stima.»', v: -2, r: `gervasoBu n| Ah, la stima. La vicina la mette tutti gli anni. Le viene bene. A lei un po' meno.` },
      paura: { t: '«Milo aveva paura. Ne avevamo tutti.»', v: 2, r: `gervasoBu t| Grazie.\ngervasoBu t| Il prete mi ha detto di no. Io ho pensato: allora non era il mio.` },
      cucina: { t: '«Sono Tarsk. Quello che cucinava male.»', v: 2, r: `gervasoBu s| ...Come la mamma.\ngervasoBu r| COME LA MAMMA! Lo sa che la mamma una volta ha bruciato l'*insalata*?` },
      male: { t: '«Milo ha fatto del male, quella notte.»', v: 1, r: `| Il vecchio sta zitto. Le mani vanno avanti e indietro sui braccioli.\ngervasoBu c| L'avevo sentito dalle parole che nessuno mi leggeva.\ngervasoBu t| Meglio saperlo. Uno che non si può sgridare non torna mai a casa.` },
      presto: { t: '«Se torna qualcuno, glielo farò sapere.»', v: -2, r: `gervasoBu n| Non faccia così. Io mi siedo qui perché c'è il sole.\n| Non c'è mai stato sole, da quel lato.` },
      cena: { t: '«Venerdì venga a cena. La vengo a prendere io.»', v: 1, r: `gervasoBu n| Cucina ancora lei?\nbrandoBu n| Ho tre mestoli, adesso.\ngervasoBu f| Ah. Un professionista.` } },
    fine: [`gervasoBu n| Buona strada, allora. Il cancello lo lasci aperto.\n| Gira un po' la sedia. Non verso Brando.`,
      `gervasoBu n| Venerdì. Vediamo se piove.\nbrandoBu n| E se piove?\ngervasoBu n| Allora vediamo se spiove.`,
      `gervasoBu n| Mi aiuti ad alzarmi.\n| Prende la sedia per lo schienale. Ci pensa. Poi la gira verso il fuoco.\ngervasoBu f| Venerdì. E l'insalata la porto cruda.`] },
  dario: {
    titolo: 'La giacca del padre', dice: 'Dario, il figlio di Sandro. Diciannove anni, e una borsa già pronta. Tre frasi.',
    cose: { giacca: ['La giacca della Compagnia, stretta alla sua misura.', `| Su una corda è stesa una giacca della Compagnia del Martello. Le spalle sono state strette da poco, con punti grossi, da ragazzo.\nbrandoBu s| Quella non è da ricordo. Quella è da mettere.`],
      borsa: ['Una borsa pronta, e un foglio: «Si cercano lame».', `| Una borsa chiusa accanto alla porta. Dalla tasca spunta un foglio piegato. «SI CERCANO LAME. Paga onesta. Portare la propria. Non si fanno domande.»\nbrandoBu a| Non si fanno domande. L'avevano scritto anche a noi. Mi era sembrato *gentile*.`],
      palo: ['Un palo mangiato dai colpi. Tutti alla stessa altezza.', `| In mezzo al cortile c'è un palo. È mangiato dai colpi di martello, tutti alla stessa altezza.\nbrandoBu n| Pulito. Costante. Suo padre tirava uguale.\n| Brando misura con la mano. Il segno gli arriva allo stomaco.\nbrandoBu t| ...A uno alto come me. A uno più basso arriva alla testa.`] },
    voci: {
      orgoglio: { t: '«Tuo padre sarebbe fiero di quella giacca.»', v: -2, r: `darioBu f| Vero? Parto domenica.\n| Brando chiude la bocca. Troppo tardi.` },
      vecchi: { t: '«Era un ordine. Alla prima casa ci siamo svegliati dei vecchi.»', v: 2, r: `darioBu a| Non è vero.\nbrandoBu t| Io non c'ero. Me l'ha detto uno che c'era. Piangeva così forte che ho dovuto chiederglielo due volte.\ndarioBu t| ...A me hanno detto un *ponte*. Che difendevano un ponte.` },
      domande: { t: '«Se uno ti paga per non fare domande, falla.»', v: 2, r: `darioBu n| Quale?\nbrandoBu n| «Chi c'è dentro?» Va bene sempre. Vale anche per le salsicce.` },
      proibisco: { t: '«Non ci vai. Te lo proibisco.»', v: -2, r: `darioBu a| E lei chi è? Mio padre?\n| È una domanda onesta. Brando non ha la risposta.` },
      cena: { t: '«Venerdì apro. Mi serve uno che regga i vassoi.»', v: 1, r: `darioBu s| I *vassoi*?\nbrandoBu n| Pesano più di un martello. E se cadono, almeno, il rumore lo fanno subito.` },
      scappo: { t: '«Io quella sera me ne sono andato. Si può fare.»', v: 1, r: `darioBu n| È scappato.\nbrandoBu t| Sì.\ndarioBu n| E poi?\nbrandoBu t| E poi avrei dovuto gridare. Andarsene è metà. Io ti sto dando l'altra metà.` } },
    fine: [`darioBu a| Buona fortuna con la minestra.\n| Dentro si sente un martello. Sempre alla stessa altezza.`,
      `darioBu n| Ci penso. Ma la borsa è pronta.\nbrandoBu n| Le borse si disfano. Io ne ho disfatte per undici anni.`,
      `| Dario prende il foglio. Lo gira. Dietro è bianco.\ndarioBu n| Chi c'è dentro.\ndarioBu n| ...Non c'è scritto.\nbrandoBu n| No. Non c'è mai.\ndarioBu d| Venerdì a che ora?`] },
};
// La quarta porta non ha indizi da guardare: quelli erano le sere prima
const NELLA = { titolo: 'La porta della cucina', dice: 'Dall\'altra parte c\'è Nella, la figlia di Ottone. Tre frasi. Non c\'è altro da portare.', voci: {
  sapevo: { t: '«L\'avevo capito.»', v: -2, r: `nellaBu a| Non è vero! Ieri mi ha chiesto se avevo parenti e ha annuito per dieci minuti!` },
  svegliato: { t: '«Tuo padre era sveglio. Mi ha visto uscire.»', v: 2, r: `| Dall'altra parte, più niente.\nbrandoBu t| Stavo sulla porta con le scarpe in mano. Lui era seduto sul letto. Ci siamo guardati. Io ho fatto così col dito.\n| Brando si mette un dito davanti alla bocca. Nessuno lo vede.\nbrandoBu t| Gli ho detto di stare zitto, Nella. E lui è stato zitto.` },
  nome: { t: '«Ottone. Si chiamava Ottone. Non lo dico da undici anni.»', v: 2, r: `nellaBu t| ...A casa la mamma dice «lui».\nnellaBu t| Lo ridica.\nbrandoBu t| Ottone.` },
  paga: { t: '«Ti ho sempre mandato la parte più grossa.»', v: -2, r: `nellaBu a| Lo so! Tutti gli anni! Mia madre diceva «questo ha qualcosa da farsi perdonare», e io volevo sapere COSA!` },
  resta: { t: '«Il posto è tuo comunque. Anche se mi odi.»', v: 1, r: `nellaBu n| Anche se le rompo i piatti?\nbrandoBu n| Li rompi già.\nnellaBu n| Quello non era odio. Quello era il sapone.` },
  colpa: { t: '«Non è stata colpa mia.»', v: -1, r: `nellaBu n| Non gliel'ho chiesto.` } },
  fine: [`nellaBu t| Finisco il servizio. Poi me ne vado.\n| La porta non si apre. Da sotto esce solo la luce.`, `| La maniglia si abbassa. Nella ha gli occhi rossi e il grembiule al contrario.\nnellaBu n| Cipolla.\nbrandoBu n| Cipolla.`, `| La porta si apre così in fretta che Brando ci sbatte il naso.\nnellaBu t| Ottone.\nbrandoBu t| Ottone.\n| Lo dicono ancora un paio di volte. A furia di dirlo, smette di pesare e comincia a essere uno.`] };
const voto = (q, L) => { const n = L.reduce((a, k) => a + q.voci[k].v, 0); return n >= 4 ? 2 : n >= 1 ? 1 : 0; };
export const migliore = k => { const q = k === 'nella' ? NELLA : PORTE[k]; return Object.keys(q.voci).sort((a, b) => q.voci[b].v - q.voci[a].v).slice(0, 3); }; // per la prova
async function bussa(C, k, q) {
  const visto = Object.entries(q.cose || {}).filter(([c]) => vistoBu(c)).map(([, v]) => v[0]);
  const L = await discorso({ titolo: q.titolo, dice: q.dice, max: 3, visto, voci: q.voci }); (S.flags.porteBu ||= {})[k] = voto(q, L); (S.flags.dettoBu ||= {})[k] = L;
  for (const p of L) await D(C, `brandoBu n| ${q.voci[p].t.replace(/[«»]/g, '')}\n${q.voci[p].r}`);
  C.music(portaBu(k) ? 'memoria' : 'triste'); await D(C, q.fine[portaBu(k)]);
}
export async function porta(C, k) { await palco(C, k); C.music('triste'); await C.fade(0, 700); await D(C, { amalia: `@sfx hit ; wait 500 ; sfx door\namaliaBu n| Il forno è chiuso.\nbrandoBu n| Non compro. Sono Tarsk.\n| Lei lo guarda come si guarda una busta.`, gervaso: `gervasoBu n| Passo pesante, stivale buono. Lei non è il postino.\nbrandoBu n| No.\ngervasoBu n| Peccato. Il postino non si ferma mai così tanto.`, dario: `darioBu n| Se è per il palo, lo rimetto a posto.\nbrandoBu n| Sono Tarsk. Conoscevo tuo padre.\ndarioBu s| Tarsk? *Quello* Tarsk?\n| Brando non chiede quale.` }[k]); return bussa(C, k, PORTE[k]); }

// ---------------------------------------------------------------- Prima: la locanda vuota
export async function apertura(C) {
  await palco(C, 'vuota'); C.music('villaggio'); await C.fade(0, 1400);
  await D(C, `| Dodici tavoli. Undici stanno dritti.
    brandoBu f| Quello storto l'ho fatto io.
    nellaBu n| Anche gli altri.
    brandoBu n| Gli altri li ho fatti *prima* di imparare.
    | Nella ha sedici anni e fa la cameriera da quattro giorni. È in prova. Ha rotto nove piatti e tiene il conto sul muro, col gesso, perché a lei i conti piacciono precisi.
    nellaBu n| Venerdì si apre. Chi viene?
    brandoBu n| La gente.
    nellaBu n| Quale gente?
    | Brando gira il mestolo. Si chiama Agnese, ed è il più paziente dei tre.
    nellaBu n| Nel barattolo della farina ci sono nove inviti. Sono scritti bene, col ricciolo. Non li ha spediti.
    brandoBu s| Che ci facevi nella farina?
    nellaBu n| Il pane. Il pane si fa con la farina.
    brandoBu t| ...Sono nove famiglie. Gli devo dei soldi.
    nellaBu n| E li invita a cena?
    brandoBu n| Per questo stavano nella farina.`);
  await D(C, `@sfx door ; wait 400
    fulviaBu f| È permesso? È aperto, vedo. Che imprudenza deliziosa.
    | Una signora col cappello grande e un registro piccolo. Conta i tavoli senza muovere le labbra.
    fulviaBu n| Donna Fulvia. Compro debiti. È un mestiere triste: nessuno mi fa mai gli auguri.
    fulviaBu n| Ho comprato i suoi. Nove famiglie, undici anni. Tremilanovecentosessanta corone.
    brandoBu a| Io pago. Pago *tutti gli anni*.
    fulviaBu n| Certo. In buste senza nome. Mi mostra una ricevuta?
    | Si sente solo la pentola.
    fulviaBu f| Vede? Lei non ha pagato. Lei ha fatto dei *regali*. Il debito è ancora tutto intero, bello come il primo giorno.
    fulviaBu n| Venerdì sera, all'apertura. O le corone, o le chiavi. Dodici tavoli, uno da buttare.
    brandoBu a| Quello non si butta!
    fulviaBu g| A venerdì.
    @sfx door`);
  await D(C, `nellaBu n| E adesso?
    brandoBu t| Tremilanovecentosessanta. Potrei vendere il martello, i mestoli e un rene. Mi manca il prezzo di un rene.
    nellaBu n| Basterebbe che lo dicessero loro. Le famiglie. «Ha pagato.» Due parole e quella se ne va.
    brandoBu n| Per dirlo devono sapere chi sono.
    nellaBu n| Non lo sanno?
    brandoBu t| Non ho mai firmato.
    | Nella prende il barattolo. Soffia via la farina da tre inviti.
    nellaBu n| Questi tre abitano a un giorno di strada. Glieli porta lei. A mano. Con la faccia attaccata.
    brandoBu n| E che cosa gli dico?
    nellaBu n| Che ne so? Tre frasi. Alla quarta la gente chiude.`);
}
// ---------------------------------------------------------------- Le sere: Nella fa domande, e sa sempre una cosa di troppo
const voltaP = k => ['È andata male', 'È rimasta socchiusa', 'Ha aperto'][portaBu(k) || 0];
export const sere = [async C => {
  await palco(C, 'cucina'); C.music('lume'); await C.fade(0, 900);
  await D(C, `nellaBu n| Allora? La vedova.
    brandoBu n| ${voltaP('amalia')}.
    nellaBu n| Quanto le mandava?
    brandoBu n| Trecentosessanta l'anno. Quaranta a famiglia.
    nellaBu n| Nove per quaranta fa trecentosessanta, sì. Ma Amalia ne ha avute trentacinque.
    brandoBu s| E tu che ne sai?
    | Un piatto cade. È il decimo.
    nellaBu n| ...L'ha detto lei. Donna Fulvia. Aveva il registro aperto.
    brandoBu n| Una famiglia ne prendeva ottanta. Le altre trentacinque. Fa trecentosessanta lo stesso.
    nellaBu n| E perché una di più?
    | Brando lava Agnese, che era già pulita.
    brandoBu n| Domani ho il vecchio. Vai a dormire.`);
  const r = await C.choose('Nella è ancora lì, con lo strofinaccio in mano.', ['«Hai parenti, tu?»', '«Buonanotte, Nella.»']); await D(C, r === 0 ? `nellaBu n| Mia madre. Fa la sarta.\nbrandoBu n| E tuo padre?\nnellaBu n| Faceva il *silenzioso*.\n| Brando annuisce. Continua ad annuire per un pezzo, senza capire a che cosa.` : `nellaBu n| Buonanotte.\n| Sulla porta si gira, come per dire una cosa. Poi conta i piatti rotti, e va.`);
}, async C => {
  await palco(C, 'strada'); C.music('villaggio'); await C.fade(0, 800);
  await D(C, `ba1Bu a| Quattrocento corone, Tarsk! Più gli interessi!
    brandoBu s| Ancora voi?!
    ba2Bu n| Adesso siamo assunti. Donna Fulvia ci dà la divisa.
    ba1Bu n| La divisa è una spilla.
    ba2Bu n| Dovremmo convincerla a non girare per case. Ci scusi. Ha niente sul fuoco?
    brandoBu n| Sono in mezzo a una strada.
    ba1Bu t| La volta scorsa c'era il soffritto.
    @emote brandoBu !
    nellaBu d| Signor Tarsk! Si abbassi!
    | Una padella arriva da dietro. Non era diretta a Brando, o non del tutto.`);
  await C.battle('banditiBu');
  await D(C, `ba2Bu t| Io lo dicevo che il venerdì era meglio.
    brandoBu n| Quanto vi dà?
    ba1Bu n| Niente. Ci ha comprato il debito.
    nellaBu s| Anche a *voi*?
    ba2Bu n| Le dovevamo una spilla.
    | Brando ci pensa. Poi tira fuori dalla giacca un invito che non aveva previsto di scrivere.
    brandoBu n| Venerdì. Minestra. Lasciate fuori i coltelli e portate le sedie, che me ne mancano due.`);
  await palco(C, 'cucina'); C.music('lume'); await C.fade(0, 700);
  await D(C, `brandoBu n| Che ci facevi sulla strada?
    nellaBu n| Le compere.
    brandoBu n| Con la padella.
    nellaBu n| Era in saldo.
    | Annoda il grembiule. Lo fa passare due volte e lo chiude di lato, con un colpo secco. Brando guarda quel nodo un momento di troppo.
    brandoBu n| Chi te l'ha insegnato?
    nellaBu n| Mia madre. Diceva che lui li faceva tutti così. Anche quello dei sacchi. Anche quello delle scarpe.
    | Era il nodo della Compagnia. Si faceva così perché tenesse anche con le mani che tremano.
    brandoBu n| ...È un buon nodo.
    nellaBu n| Il vecchio, com'è andata?
    brandoBu n| ${voltaP('gervaso')}.`);
}, async C => {
  await palco(C, 'cucina'); C.music('ninna'); await C.fade(0, 900); await bis(C);
  await D(C, `| Giovedì notte. La minestra di prova bolle. Dario: ${['«Buona fortuna con la minestra.»', '«Ci penso.»', '«A che ora?»'][portaBu('dario') || 0]}
    | Nella assaggia. Poi, sul bordo della pentola, batte col cucchiaio. Tre colpi.
    @sfx hit ; wait 260 ; sfx hit ; wait 260 ; sfx hit ; wait 700
    brandoBu s| ...
    brandoBu t| Chi ti ha detto di fare così?
    nellaBu n| Vuol dire che è buona.
    brandoBu t| Lo so che cosa vuol dire. Lo faceva *uno solo*.
    @music triste
    | Il cucchiaio resta a mezz'aria.
    nellaBu t| Nove famiglie. Nove inviti. Il nono non aveva l'indirizzo. C'era solo il ricciolo.
    nellaBu t| Quella da ottanta eravamo noi.
    nellaBu a| Quattro giorni! Quattro giorni che aspetto che mi dica un nome! Li ha detti *tutti*! Renzo! Milo! Sandro! E il suo no!
    @sfx door ; shake .3
    | La porta della cucina si chiude. Da dentro si sente un chiavistello che Brando ha montato ieri, ed è venuto benissimo.`);
  await bussa(C, 'nella', NELLA);
}];
// ---------------------------------------------------------------- Venerdì
export async function venerdi(C) {
  await palco(C, 'sera'); C.music('festa'); await C.fade(0, 1200); const n = aperte(), v = k => portaBu(k) === 2;
  await D(C, `| Venerdì. ${n === 3 ? 'Alle sette i tavoli sono pieni. Qualcuno ha dovuto litigare per quello storto.' : n ? 'Alle sette c\'è gente. Non tutta quella che Brando aveva contato, e più di quanta sperava.' : 'Alle sette ci sono due banditi con due sedie, e un gatto.'}
    ${v('amalia') ? 'amaliaBu n| Il pane è mio. Se la minestra non regge, mangiate quello.' : '| Sul davanzale di fuori qualcuno ha lasciato una pagnotta. Senza biglietto.'}
    ${v('gervaso') ? 'gervasoBu f| Sento dodici tavoli. Uno balla.\nbrandoBu f| Quello è suo.' : '| Vicino al fuoco c\'è una sedia vuota, girata dalla parte giusta.'}
    ${v('dario') ? 'darioBu n| Dove li metto, i vassoi?\nnellaBu n| Dovunque, tranne che per terra. Quello è il mio reparto.' : '| Il gancio dei grembiuli ne ha uno di troppo, da uomo, mai messo.'}
    ba1Bu f| Noi le sedie le abbiamo portate.
    ba2Bu n| Le abbiamo *pagate*. Quasi.`);
  await D(C, `@sfx door ; wait 500 ; music duello
    fulviaBu f| Ma che meraviglia. E io che temevo di mangiare da sola.
    fulviaBu n| Tremilanovecentosessanta, signor Tarsk.
    brandoBu n| Ne ho duecentododici. E una minestra.
    fulviaBu n| Allora le chiavi.
    ${n ? `${v('amalia') ? 'amaliaBu d| Ha pagato.\n' : ''}${v('gervaso') ? 'gervasoBu d| Ha pagato. Con molta stima.\n' : ''}${v('dario') ? 'darioBu d| Ha pagato.\n' : ''}` : '| Nessuno dice niente. Il gatto si lava una zampa.\n'}${portaBu('nella') ? 'nellaBu d| Undici anni. Ottanta corone. Le ho contate io. *Ha pagato.*' : 'nellaBu n| ...Ha pagato. Questo è vero. Il resto no.'}
    | Donna Fulvia chiude il registro. Con garbo, come si chiude una bara piccola.
    fulviaBu n| Commovente. ${n > 1 ? 'Ma io quei crediti li ho comprati, e adesso valgono zero.' : 'Ma non basta per nove firme.'} Sa che cosa fa una che ha comprato zero?
    fulviaBu a| Si prende il *tavolo*.`);
  await C.battle(v('dario') ? 'fulvia3Bu' : 'fulvia2Bu');
  await D(C, `| Il cappello di Donna Fulvia è finito nella minestra. Galleggia. È un buon cappello.
    fulviaBu t| Nessuno mi ha mai buttata fuori da un posto dove si mangiava.
    brandoBu n| E chi la butta fuori?
    fulviaBu s| ...Prego?
    brandoBu n| Si sieda. Quanto ha speso, per i miei debiti?
    fulviaBu t| Novanta corone.
    nellaBu s| Per *tremilanovecentosessanta*?
    fulviaBu t| Nessuno credeva che li avrebbe pagati.
    | Brando conta novanta corone sul bancone. Poi prende una penna, scrive qualcosa in fondo al registro e lo gira.
    brandoBu n| Ricevuta. Firmi, che stavolta la voglio.`);
  return finale(C);
}
// ---------------------------------------------------------------- I finali
export const versoBu = () => !portaBu('nella') ? 3 : aperte() >= 2 ? 1 : 2;
const FINI = {
  1: `@music memoria
    | Più tardi. I piatti rotti sono ventuno, e Nella ha smesso di segnarli.
    | Amalia, Gervaso e un ragazzo coi vassoi parlano di gente che non c'è. Ne parlano male, poi bene, poi male di nuovo. Come si fa coi parenti.
    brandoBu t| Dodici tavoli. Non ne avanza uno.
    nellaBu n| Ne ha invitati nove e sono venuti in quaranta.
    brandoBu n| La gente porta gente.
    nellaBu n| Mia madre ha scritto. Chiede se cucina ancora male.
    brandoBu s| Quando ha scritto?
    nellaBu f| Quando le ho detto dove lavoro. Lunedì.
    | Brando apre la bocca. Poi fa il conto dei giorni. Poi la chiude.
    nellaBu n| È già in viaggio. Le ho detto venerdì. Arriva sempre tardi.
    @sfx hit ; wait 500 ; sfx hit ; wait 500 ; sfx hit ; wait 700
    | Tre colpi. Questa volta sono alla porta.`,
  2: `@music memoria
    | A mezzanotte se ne sono andati quasi tutti. Undici tavoli sono puliti.
    | Al dodicesimo, quello storto, è seduta Nella. Ha davanti due piatti.
    nellaBu n| Uno è suo.
    brandoBu n| Io mangio in piedi.
    nellaBu n| Stasera no.
    | Il tavolo balla. Brando ci mette sotto un invito piegato in quattro, uno di quelli che non hanno aperto.
    nellaBu n| Quelli li spediamo di nuovo.
    brandoBu n| E se non vengono?
    nellaBu n| Li spediamo di nuovo.
    | La minestra è senza sale. Se ne accorgono tutti e due. Nessuno dei due si alza.
    brandoBu t| Tuo padre russava.
    nellaBu s| Davvero?
    brandoBu f| Come una segheria in salita. Mangia, che te lo racconto.`,
  3: `@music triste
    | A mezzanotte Nella appende il grembiule. Il nodo lo lascia fatto.
    nellaBu n| Il servizio è finito.
    brandoBu t| Nella.
    nellaBu n| Mi ha detto delle cose vere. Non quella.
    @sfx door ; wait 900
    | Brando resta con dodici tavoli, uno storto. Sparecchia. Sotto l'ultimo piatto trova un gessetto.
    | Va al muro dei piatti rotti. Sotto le tacche scrive un nome. Ci mette parecchio: era undici anni che non lo scriveva.
    | OTTONE.
    @wait 900
    | La mattina dopo, sulla porta, c'è un cartello. «Chiuso per un giorno. Si riapre domani. Chi sa dove abita una sarta, bussi forte.»
    @wait 700 ; sfx hit ; wait 500 ; sfx hit ; wait 500 ; sfx hit
    nellaBu n| Il gessetto è mio.`,
};
async function finale(C) {
  const f = versoBu(); await palco(C, f === 3 ? 'vuota' : 'notte'); await C.fade(0, 900); await D(C, FINI[f]); await C.fade(1, 1200);
  chiudi('conti', f - 1); S.obj = ''; S.flags.finita = 1; await C.narr(`«${storia('conti').fini[f - 1]}»`); C.save(); C.theEnd();
}
// ---------------------------------------------------------------- Di giorno, nella locanda
export const OBIETTIVI39 = { sala: 'Porta l\'invito: esci dalla locanda', casa: 'Guardati intorno, poi bussa', venerdi: 'È venerdì. Quando è tutto a posto, apri la locanda' };
const POI = f => C => D(C, f());
const T3 = (...L) => C => D(C, L[Math.min(giornoBu(), L.length - 1)]);
export const nella = T3(`nellaBu n| Nove piatti in quattro giorni. Sto migliorando: il primo giorno erano quattro.\nbrandoBu n| E se la vedova non apre?\nnellaBu n| Prima guardi la casa. La gente mette fuori quello che non riesce a dire.`, `nellaBu n| Oggi c'è il vecchio. Alla gente che non vede non si può fare la faccia dispiaciuta.\nbrandoBu n| E che cosa si fa?\nnellaBu n| Si dice.`, `nellaBu n| Il ragazzo ha diciannove anni. A quell'età, se uno dice «non farlo», uno lo fa due volte.\nbrandoBu n| Tu ne hai sedici.\nnellaBu n| Appunto. Io lo faccio tre.`);
export const nellaVen = POI(() => portaBu('nella') ? `nellaBu n| I grembiuli sono stirati. Ne ho appeso uno in più.\nbrandoBu n| Per chi?\nnellaBu n| Lo sappiamo alle sette.` : `| Nella lucida un piatto che è già lucido.\nnellaBu n| Il servizio lo faccio. Avevo detto che lo facevo.`);
export const COSE39 = {
  muro: T3(`| Nove tacche, col gesso. Le prime quattro sono storte. Le altre cinque sono fatte meglio: ha preso la mano, coi piatti e col gesso.`, `| Dieci tacche. Accanto alla decima c'è scritto «colpa del registro».`, `| Dodici tacche. Sotto, piccolo: «uno per bandito».`, `| Quattordici tacche. Le ultime due sono di stanotte, e sono dritte.`),
  barattolo: C => giornoBu() > 2 ? D(C, portaBu('nella') ? `| Nel barattolo della farina è rimasto un foglio solo, quello con la O. Adesso dopo la O c'è il resto.\nbrandoBu t| Non è la mia scrittura.` : `| Nel barattolo della farina è rimasto un foglio solo. C'è una O, e poi niente.`) : D(C, `| Il barattolo della farina. Dentro ci sono cinque inviti e un foglio a parte. Sul foglio c'è solo il ricciolo dell'iniziale: una O, lasciata aperta.\nbrandoBu t| Quella la finisco dopo.`),
  storto: C => D(C, `| Il tavolo storto. Una biglia ci metterebbe quattro secondi a cadere.\nbrandoBu n| Tre e mezzo. L'ho misurato.`),
  stufa: C => D(C, giornoBu() > 2 ? `| La minestra di stasera. Brando la assaggia. Tre colpi sul bordo della pentola, piano, perché non si senta.` : `| La minestra di prova. È senza sale. Ogni volta Brando dice che ce l'ha messo.`),
  banco: C => D(C, `| Agnese, Rosa e Tommaso, in fila sul bancone. Agnese è umida: Brando l'ha lavata di nuovo.`),
};
