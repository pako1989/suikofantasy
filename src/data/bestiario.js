// Il bestiario del Diario: chi ci ha sbarrato la strada, con le note di Aren. ATTENZIONE: contiene la trama.
// Ogni voce: id del nemico (come in ENEMIES), capitolo, note. La prima nota si legge dopo averne battuto uno, la seconda insieme ad abitudini e bottino dopo averne battuti abbastanza.
// S.bestie tiene il conto: { id: quanti battuti }. Le storie a parte non contano.
import { S } from '../state.js';
import { ENEMIES } from './chars.js';
export const BESTIE = [
  ['lupo', 1, `Non ringhiano. È quello che dà fastidio. Un lupo che non ringhia ha già deciso.`, `Si guardano fra loro prima di muoversi, come noi quando Holt dà un ordine strano. Separarli funziona. Funziona anche con noi.`],
  ['pipistrello', 1, `Fa un rumore come di unghie sul vetro, e lo fa sempre vicino all'orecchio. Mai lontano. Lo fa apposta.`, `Dorme a testa in giù, con le ali chiuse a metà. Nives ne ha disegnata una. Poi si è lavata le mani tre volte.`],
  ['fungo', 1, `Sembra un cappello dimenticato. Non raccoglierlo. Non annusarlo. Soprattutto, non dirgli «che carino», come ha fatto Nives.`, `Ho chiesto a Ferrando se si può mangiare. Mi ha risposto: «Una volta.»`],
  ['bandito', 1, `Cercavano Brando per dei soldi. Poi hanno cercato noi per lo stesso motivo, che è conoscere Brando.`, `Da soli chiedono, in due pretendono. Uno di loro, mentre scappava, si è scusato.`],
  ['ragno', 1, `Tesse fili che tagliano la luce. Le zampe sono di quarzo vero: Teo ne voleva una. Gli abbiamo detto di no in quattro.`, `Mangia ecoliti, non minatori. I minatori lo sapevano. Lasciavano qualche scheggia vicino alla tana, e nessuno litigava.`],
  ['eco', 1, `Una luce azzurra che piange piano. Quando le passi vicino ti viene in mente una canzone, e non è tua.`, `Le parole del lamento sono sempre le stesse. Le ho scritte. Le ho rilette. Poi ho strappato il foglio.`],
  ['drone', 1, `Un occhio che vola e che ti misura. Sceglie il più stanco. Ha ragione quasi sempre, e questo lo rende antipatico.`, `Quando nessuno lo guarda, spolvera. L'ho visto. Ecco perché là sotto non c'è una ragnatela.`],
  ['sentinella', 1, `Si mette davanti agli altri senza che nessuno glielo dica. Ho conosciuto soldati peggiori.`, `Ha i piedi consumati da una parte sola. Cammina avanti e indietro lungo lo stesso muro. Non ho voluto contare da quanto.`],
  ['guardiano', 1, `Alto come una casa, con un cuore viola al posto della faccia. Non era arrabbiato. Faceva il suo lavoro. Quando è caduto, mi è sembrato sollevato.`],
  ['imperiale', 1, `Lancia lunga e stivali buoni. Se gli lasci spazio per correre, sei tu che hai sbagliato.`, `Una di quelle lance aveva il manico fasciato con un nastro da bambina. Non l'ho detto a nessuno. Lo scrivo qui.`],
  ['balestriere', 1, `Sta lontano, e mira a chi zoppica. Brando dice che è tattica. Lo dice come si dice una parolaccia.`, `Fra un tiro e l'altro soffiano sulle dita. Fa freddo anche a loro.`],
  ['magoimp', 1, `Lancia fuoco, e il fuoco non torna indietro quando lo chiami. Ha smesso di guardare quello che colpisce.`, `Tiene in tasca una boccetta d'acqua. Tutti gli incendiari ce l'hanno. Dicono che porta fortuna.`],
  ['falco', 1, `Portano la nostra stessa spilla. Non c'è altro da scrivere.`, `Uno di loro parava i colpi dal lato sinistro, come insegna Holt. Come insegna a tutti noi.`],
  ['ilaria', 1, `Mi ha insegnato lei a tenere la spada. Ogni volta che paravo sapevo già dove mi avrebbe corretto. Avrei preferito non saperlo.`],
  ['lupoB', 2, `Come quelli del bosco, però ci si vede attraverso. Dentro non c'è un lupo. C'è della neve che si ricorda di essere stata un lupo.`, `Runa li conosce per nome. Dice che non sono cattivi, sono insonni.`],
  ['civetta', 2, `Lancia penne di ghiaccio con una precisione da ragioniere. Non sbaglia, corregge.`, `Gira la testa del tutto. Latta ha provato a farlo anche lui. Ci abbiamo messo un'ora a girarlo indietro.`],
  ['cervo', 2, `Il cristallo gli è cresciuto addosso come il muschio su un tronco. Prende la rincorsa da molto lontano, e tu hai tutto il tempo di pentirti.`, `Quando si ferma, le corna suonano. Una nota sola, bassa. Runa si toglie il cappello, anche se il cappello non ce l'ha.`],
  ['corazza', 2, `Una stufa con dentro un uomo. Fa scudo agli altri, e intanto cuoce.`, `Teo dice che la valvola è montata al contrario. Se la giri nel verso giusto, chi c'è dentro può uscire. Adesso lo facciamo sempre.`],
  ['segugio', 2, `Un cane fatto da qualcuno che i cani li aveva solo sentiti descrivere.`, `Uno, alla fine, si è messo a cuccia. Latta gli ha dato due colpetti sulla testa e ha detto: «BRAVO.» Poi non ha parlato per un'ora.`],
  ['mercenario', 2, `Costa quattro corone al giorno, più il vitto. Me l'ha detto lui, mentre cercava di infilzarmi. Voleva solo che capissi che non era niente di personale.`, `Brando li chiama tutti «ragazzo». Quasi tutti, a sentirlo, abbassano la lama di un dito.`],
  ['tiratore', 2, `Se lo vedi, ti ha visto prima lui. Se non lo vedi, controlla chi del gruppo sta peggio: guarda da quella parte.`, `Nives dice che si riconoscono dalla spalla destra, più bassa. Poi ha guardato la mia. Ha detto che la mia è storta e basta.`],
  ['carceriere', 2, `Ha un mazzo di chiavi più grande della sua testa, e le conosce tutte. Le conosce meglio dei prigionieri.`, `Anche lui ha un debito. Glielo trattengono dalla paga. Finirà di pagarlo a settantadue anni.`],
  ['esattore', 2, `Ti colpisce, e poi ti mette in conto il colpo. Ottavia ha controllato la ricevuta: c'era un errore. A suo favore, naturalmente.`],
  ['lanciere2', 2, `Gli stessi di Ponteluce, con le pellicce sopra. Corrono peggio, nella neve. Anche noi.`, `Avevano fatto un pupazzo di neve, dietro alla barricata. Gli avevano messo un elmo verde. Dall'altra parte ce n'era uno con l'elmo rosso.`],
  ['incendiario2', 2, `Porta il fuoco in mezzo alla neve, e la neve non dice niente. Si toglie soltanto.`, `Si scaldava le mani sul cannone prima di usarlo. Dopo no. Dopo non ci si avvicinava più.`],
  ['mietitore', 2, `Alto come la montagna che mangiava. Prende luce e ne fa calore, e fra le due cose ci rimette sempre qualcuno.`],
  ['ecoG', 3, `Come quelle della miniera, ma hanno fame. Non di noi. Di qualcosa che avevamo addosso e che non sappiamo più dire.`, `Dopo averla incontrata non ricordavo il colore della tenda di Forte Falco. Nives me l'ha detto. Adesso lo scrivo: blu.`],
  ['guardiaV', 3, `Armatura lucidissima, e sotto due maglioni. Si sente dal rumore: non fa clang, fa puf.`, `Hanno il numero della fila sul polso, come tutti gli altri. Uno era il centododici.`],
  ['gelatore', 3, `A Vostrad manca tutto tranne il freddo, e loro hanno imparato a usare quello.`, `Ione dice che il gelo va chiesto con gentilezza. Loro lo ordinano. Si sente la differenza, soprattutto sulle orecchie.`],
  ['inquisitrice', 3, `Capisce quando uno mente. Ha capito anche quando mentiva lei, e credo che le abbia fatto più male di tutti i nostri colpi.`],
  ['valletto', 3, `Si inchina prima di colpire. Se ricambi l'inchino, aspetta. Dev'essere una cosa del contratto.`, `Fosco li ha guardati servire il vino e ha detto: «Versano dal lato sbagliato.» È la cosa più cattiva che gli abbia mai sentito dire.`],
  ['sicario', 3, `Non dice una parola. Nemmeno se gli pesti un piede. Ho provato.`, `Sotto la maschera ce n'è un'altra. Brando sostiene che si va avanti così per un pezzo.`],
  ['riflesso', 3, `Fa quello che fai tu, un attimo dopo. A meno che tu non ti fermi. Lì si confonde.`, `Il mio, prima di rompersi, ha sorriso. Io no.`],
  ['cerimoniera', 3, `Conta i passi ad alta voce, e chi perde il tempo perde tutto il resto. Io ho pestato tre piedi. Uno era il suo.`],
  ['commissario', 4, `Combatte leggendo un foglio. Il foglio è in tre copie, e la terza è per noi.`, `Uno mi ha chiesto di firmare per ricevuta. Ho firmato. Mi sembrava maleducato di no.`],
  ['reclutaK', 4, `È in rosso, e chiede scusa a quello in verde ogni volta che gli pesta il mantello.`, `Lancia nuova, stivali vecchi. Li ha avuti da suo padre, che li aveva avuti dal suo. Le guerre passano, gli stivali restano.`],
  ['reclutaV', 4, `Tira molto alto. All'inizio pensavo che sbagliasse.`, `Ha una lista di cose da comprare infilata nel guanto. Sale, spago, un regalo per la bambina di Beppe. Sotto «regalo» c'è un punto di domanda.`],
  ['cervoV', 4, `Vetro dalla punta delle corna agli zoccoli. Quando carica suona tutta la foresta.`, `Da fermo bruca foglie di vetro. Non gli servono a niente. Credo che gli manchi il gesto.`],
  ['ecoV', 4, `Chiama dei nomi. Se per caso dice il tuo, non girarti. Se dice quello di un altro, diglielo.`, `Non attacca per fare male. Abbraccia. È che non sa più quanto stringere.`],
  ['vetroso', 4, `Ha quasi una faccia. È il «quasi» che non fa dormire.`, `Uno aveva le mani in tasca. Mi sono chiesto che cosa ci cercasse, dopo tutto questo tempo.`],
  ['ilaria4', 4, `Stessa guardia, stesso passo. Però questa volta, fra un colpo e l'altro, aspettava che mi rimettessi in piedi.`],
  ['coro', 4, `Tante voci e un respiro solo. Non voleva fermarci. Voleva che restassimo a sentire.`],
  ['senzafilo', 5, `Non so com'era fatto. L'ho avuto davanti, l'ho disegnato, e il foglio è bianco.`, `Nives ha cominciato a chiamarli. Nomi qualsiasi: Piero, Anna, Gino. Uno si è fermato. Non era il suo, ma era un nome.`],
  ['spolaN', 5, `Va avanti e indietro, avanti e indietro, e non ha più niente da tessere. Teo l'ha guardata a lungo e poi ha detto: «Poverina.»`, `Se le lasci un filo, uno qualunque, si calma. La mia sciarpa adesso è più corta di quattro dita.`],
  ['agone', 5, `Un ago grande come un albero. Fa quello che fa Nives, però senza chiedere dove fa male.`, `Fra un punto e l'altro si ferma. Fosco dice che un buon cuoco assaggia. Forse è la stessa cosa.`],
  ['arenK', 5, `Io, se quel giorno mi avesse trovato qualcun altro. Tiene la spada meglio di me. Non so se glielo invidio.`],
  ['arenM', 5, `Io, se non fossi mai partito. Ha le mani di uno che ha piantato qualcosa e l'ha visto crescere.`],
  ['arenV', 5, `Io, con una giacca più bella. Parlava molto bene. Ho capito solo alla fine che aveva paura.`],
  ['campanaro5', 5, `La stessa «r» sbagliata, la stessa «e» che pende. Colpiva un attimo prima che io sapessi di volermi spostare.`],
  ['telaio5', 5, `Non è un nemico. È uno sbaglio fatto con molta cura.`],
];
const VOCI = Object.fromEntries(BESTIE.map(b => [b[0], b]));
// Quanti batterne per la seconda nota: due per chi si incontra una volta sola, altrimenti tre
const RARI = { fungo: 2, cervoV: 2, lanciere2: 2, incendiario2: 1, falco: 2, commissario: 2 };
export const soglia = id => VOCI[id][3] ? RARI[id] || 3 : 1;
// Le partite cominciate prima del bestiario ritrovano le voci dei capitoli già passati e dei capi già battuti
const CAPI = { guardiano: 'custode', ilaria: 'fine', esattore: 'evasione', mietitore: 'fine2', cerimoniera: 'fine3' };
export function conta() {
  if (S.bestie) return S.bestie; S.bestie = {}; const c = [5, 4, 3, 2].find(n => S.flags['cap' + n]) || 1; for (const [id, k] of BESTIE) if (k < c || CAPI[id] && S.flags[CAPI[id]]) S.bestie[id] = soglia(id); return S.bestie;
}
export const quanti = id => S.storia ? 0 : conta()[id] || 0;
// Dopo una vittoria: segna chi è stato battuto e dice le voci appena aperte o completate
export function battuti(specie) {
  if (S.storia) return []; const c = conta(), nuove = new Set(); for (const id of specie) if (VOCI[id]) { c[id] = (c[id] || 0) + 1; if (c[id] === 1 || c[id] === soglia(id)) nuove.add(id); } return [...nuove];
}
// Le voci di un capitolo, comprese quelle ancora da trovare; i capitoli non raggiunti restano fuori
export const capitoli = () => { const c = [5, 4, 3, 2].find(n => S.flags['cap' + n]) || 1; return [1, 2, 3, 4, 5].filter(n => n <= c || BESTIE.some(b => b[1] === n && quanti(b[0]))).map(n => ({ n, voci: BESTIE.filter(b => b[1] === n).map(voce) })); };
export function voce([id, cap, a, b]) { const e = ENEMIES[id], q = quanti(id); return { id, k: 'b.' + id, cap, e, q, manca: Math.max(0, soglia(id) - q), righe: q ? [a, ...(b && q >= soglia(id) ? [b] : [])] : [] }; }
export const bestie = () => BESTIE.map(voce).filter(v => v.q);
