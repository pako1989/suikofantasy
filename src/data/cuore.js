// Il filo sentimentale. ATTENZIONE: contiene la trama.
// Niente punti: `vicini()` guarda tre scelte già fatte con Ione. Con una nasce una conversazione, con due può sbocciare (`dichiara`, l'ultima sera; `S.flags.amore`: 1 sì, 0 no). Senza, la storia resta com'era.
// Fra Nives e Kasimir la stessa cosa nasce dagli scontri affrontati insieme (src/legami.js).
import { S } from '../state.js';
import { D, set } from './story.js';
import { CHATS } from './chats.js';
import { insieme } from './legami.js';
const F = k => S.flags[k];
export const vicini = () => (F('ioneScelta') === 0) + (F('ioneInverno') === 0) + (F('ioneVeglia') === 0 || F('ioneVeglia') === 2);
const N = (id, t, who, se, txt) => CHATS.push({ id, t, who, if: () => !!F('cap2') && se(), txt, cuore: 1 });

N('cPolso', 'Una visita di controllo per Ione', ['ione'], () => F('fine3') && vicini() >= 1, `ione n| Nives mi misura il polso ogni sera. Dice che è lento come una goccia da un tetto.
aren n| È grave?
ione n| No. Però ieri ha smesso di contare a metà. Ha guardato me, poi ha guardato chi stava arrivando, e ha scritto una cosa sul quaderno.
aren s| Chi stava arrivando?
ione n| Tu.
| Il fuoco trova una pigna e la fa scoppiare. Sobbalzano tutti e due.
ione t| Ho chiesto se era una malattia. Ha detto: «Sì. Non c'è niente da fare. Mangi.»
| Aren si guarda le mani. Poi, senza dire niente, si mette due dita sul polso, come ha visto fare a Nives, e conta.
ione s| E il tuo?
aren s| ...Mi sa che me l'hai attaccata.`);
N('cScegliere', 'Prima di tutto il resto', ['ione'], () => F('fine4') && vicini() >= 2, `ione n| Se una figlia l'abbiamo già avuta, allora è già deciso?
aren n| Che cosa?
ione n| Noi.
| Lo dice come direbbe «la porta». Poi si accorge di averlo detto, e diventa rossa fino alle orecchie. Non le era mai capitato. Se le tocca.
aren n| Quello era un altro mondo. C'erano altri due, che si chiamavano come noi.
ione t| E ti dispiace?
aren n| No. Però non voglio volerti bene perché l'ha già fatto un altro. Voglio farlo da capo. Male, magari. Pestandoti i piedi.
| Ione guarda il fuoco per un pezzo. Le loro mani sono sull'erba, a un palmo una dall'altra. Poi a mezzo palmo. Nessuno dei due ha visto chi si è mosso.
ione f| Da capo mi piace. Da capo non ce l'ho.`);
N('cTe', 'Una tazza accanto alla valigetta', ['nives', 'kasimir'], () => insieme('nives', 'kasimir') >= 5, `nives n| Da due settimane qualcuno mi lascia una tazza di tè vicino alla valigetta. Nero. Senza zucchero.
kasimir n| Davvero.
nives n| Bollente. Troppo.
kasimir n| Lei se lo dimentica per undici minuti. Se è bollente, quando se ne ricorda è giusto.
| Nives posa le bende.
nives s| Undici?
kasimir n| In media. Una volta ventisei, ma c'era Brando con la febbre.
| Si rende conto di quello che ha appena detto. Si raddrizza, come se passasse un generale.
kasimir n| È una pura questione logistica.
nives f| Domani ne porti due.
kasimir s| Ne beve due?
nives n| No, capitano. Si siede.`);
N('cLettera', 'La lettera che non spedisce', ['nives', 'kasimir'], () => F('fine3') && insieme('nives', 'kasimir') >= 12 && !!S.chat?.cTe, `kasimir n| Ho una lettera che non spedisco. Ne ho parecchie, ma questa è per lei.
nives n| Sono qui. Il francobollo è sprecato.
| Lui gliela dà. È lunga quattro pagine. Nives la legge in piedi, poi seduta. Alla terza pagina smette di fare finta di avere fretta.
nives n| Sono solo date. «Valico: era scoperta a sinistra.» «Lago: è tornata indietro a prendere le forbici.» «Oggi: non è successo niente, e me ne sono accorto.»
kasimir t| Non trovavo la parola per l'intestazione.
nives n| E quale sarebbe, di che cosa?
kasimir n| Di tutte le volte che ho avuto paura.
| Nives piega la lettera e la mette nella valigetta, nello scomparto delle cose sterili, dove non entra mai niente. Poi gli prende la mano. Quella della spada.
kasimir s| ...Non sta contando i battiti.
nives n| No.
| Resta lì ancora un po', per essere sicura che lui abbia capito la diagnosi.
nives f| Anch'io, Kasimir. E dammi del tu, che ho freddo.`);

// L'ultima sera, sul ponte: solo se le scelte l'hanno preparata
export async function dichiara(C) {
  if (vicini() < 2) return; C.pose('ione', null); await C.wait(500);
  const cose = [F('ioneScelta') === 0 && 'mi hai preso la mano su una ringhiera e non hai chiesto niente', F('ioneInverno') === 0 && 'hai imparato a ballare per un piede solo', F('ioneVeglia') === 0 && 'ti sei ricordato quale piede era', F('ioneVeglia') === 2 && 'mi hai dato mezza sciarpa e sei rimasto al freddo tu'].filter(Boolean);
  await D(C, `| Dovrebbero andare a dormire. Nessuno dei due lo dice.
    ione n| C'è una cosa che nei ricordi non c'è. Li ho guardati tutti, per esserne sicura.
    aren n| Quale?
    ione t| Che la dica io per prima.
    | Prende fiato. Non ne avrebbe bisogno, ma ha visto che si fa così.
    ione d| Ti amo.
    | L'acqua ferma, sotto il ponte, fa un rumore solo.
    ione t| Non perché è già successo. Perché ${cose.join(', e ')}. E perché quando dici «domani» ci credi. Ecco. L'ho detta. Era più pesante della torre.`);
  const r = await C.choose('Ione aspetta. Questa volta le tremano le mani, e non le nasconde.', ['«Ti amo anch\'io.»', 'Baciarla', '«Resta qui con me ancora un po\'.»']); set('amore', r < 2 ? 1 : 0);
  await D(C, [`aren s| Ti amo anch'io.
    | L'ha detto così in fretta che non si è capito niente. Ci riprova.
    aren t| Ti amo, Ione. Da... non lo so. Da quando hai riso così forte che si è voltata una duchessa.
    ione s| Da allora?
    aren f| Da prima. Lì me ne sono accorto.
    @passo ione aren .8
    | È lei che si avvicina. È un bacio piccolo, un po' storto, con il naso freddo in mezzo. Dura quanto mezzo giro di lanterna.
    ione s| ...È così?
    aren f| Credo di sì.
    ione f| Allora ancora uno. Per essere sicura.`, `| Aren cerca una frase. Ne ha disegnate, di strade, ma questa sulla carta non c'è. Allora fa un passo.
    @passo aren ione .8
    | Le mette una mano sulla guancia. È fredda, poi non più. La bacia piano, come si apre una porta in una casa dove qualcuno dorme.
    | La lanterna fa un giro intero. Forse due. Per una volta, qui dentro, è passato del tempo.
    ione s| ...
    ione f| Non dirmi che è lana.
    aren r| No.
    aren t| Ti amo. Dovevo dirlo prima, ma ero occupato.
    ione r| Sei in ritardo.`, `| Non è la risposta che lei aspettava. La guarda bene, come guarda le cose nuove, da tutte le parti.
    aren t| Non so ancora che nome dargli. Non voglio darti una parola sbagliata, stasera.
    ione n| È una parola onesta anche questa.
    ione f| Resto.
    | Si siedono spalla contro spalla, con la schiena alla lanterna. Non parlano più. Non è un silenzio triste.`][r]);
}
