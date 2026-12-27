// Il filo sentimentale nel seguito. ATTENZIONE: contiene la fine del gioco.
// `S.flags.amoreM` si decide all'avvio di un capitolo: vale 1 se la partita chiusa con quel finale aveva fatto sbocciare il sentimento (cuore.js). Senza, i capitoli restano com'erano.
import { S } from '../state.js';
import { CHATS } from './chats.js';
import { visti } from './finali.js';
const F = k => S.flags[k];
export const ricordaAmore = mondo => { if (visti().amori?.[mondo]) S.flags.amoreM = 1; };
export const ama = () => !!F('amoreM');
const V = () => F('mondo') === 'venti';
// Battute in più per chi parla ancora con Ione: si aggiungono in coda a quelle che già dice
const DICE = {
  dopo1: [`ione n| Aren. Quando cammini vicino a me, tieni la mano un po' aperta. Lo sa?
    aren s| No.
    ione n| Come se ci dovesse stare qualcosa.
    | Lui la guarda, la mano. Lei anche. Ci mette dentro il righello, per provare.
    ione n| No. Non è questo.`],
  dopo2: [`ione n| Quell'altro Aren mi guarda come se mi dovesse dei soldi.
    aren n| E io come ti guardo?
    | Lei ci pensa. Ci pensa così a lungo che passa una barca.
    ione f| Come uno che li ha già pagati, e non sa che cosa ha comprato.`],
  dopo3: [`ione n| Stanotte ho provato a contare da quanto ci conosciamo. Viene fuori un numero troppo piccolo.
    aren n| Da primavera.
    ione t| Ecco. E io mi sono già preoccupata per te più di così.
    | Gli prende la mano. Stavolta il righello non c'entra. Ci sta giusta.
    ione s| Ah. *Era questo.*`],
  dopo5: [`ione n| Le cose che ho perso non mi mancano. Come fanno a mancarmi? Non so quali sono.
    aren n| Però?
    ione t| Però ce n'è una che ho sulla punta della lingua da un anno. Ogni volta che ti vedo. E non è il tuo nome, perché quello lo so.
    aren t| Anch'io.
    ione s| Anche tu hai una parola sulla lingua?
    aren n| Credo che sia la stessa.`],
};
export const inPiu = () => ama() && V() ? DICE[S.storia] || [] : [];
// L'ultima sera del seguito: la promessa del ponte, mantenuta senza saperlo
export const ultima = () => !ama() ? '' : V() ? `
    | La musica finisce. Loro due no: vanno avanti per altri tre passi, prima di accorgersene.
    ione s| Aren. L'ho trovata. La parola.
    aren n| Quale?
    ione t| Aspetta, che la voglio dire io per prima. Non so perché, ma ci tengo.
    | Prende fiato. Le serve davvero, questa volta.
    ione d| Ti amo.
    @wait 900
    | Da qualche parte sotto di loro, l'acqua fa un rumore solo.
    aren t| ...Me l'hai già detto.
    ione s| Quando?
    aren f| Non lo so. Ma sono sicuro che ti ho risposto.
    ione f| E allora rispondimi di nuovo.
    aren f| Ti amo, Ione.
    @passo ione aren .8
    | È un bacio piccolo, un po' storto. Nessuno dei due sa dove ha imparato. Dodicimila persone guardano le lanterne, con grande impegno.` : `
    aren t| Ce n'è una che devo dirti solo a te.
    | La dice piano, alla lanterna più lontana. Sono due parole. Le aveva già dette, ma erano per trattenerla. Queste no.
    aren f| E l'hai detto prima tu. Me lo ricordo per tutti e due.
    | Si avvolge la sciarpa. Due giri. Poi torna dagli altri, perché qualcuno lo sta chiamando a tavola.`;

const N = (id, storia, t, who, se, txt, bond) => CHATS.push({ id, storia, t, who, bond, if: () => ama() && se(), txt });
N('xRighello', 'dopo1', 'Chi tiene il righello', ['brando'], () => V() && F('giro'), `brando n| Quella ragazza ti tiene il righello storto.
aren n| Lo so.
brando n| Tutte le mappe di quest'anno pendono a sinistra.
aren n| Lo so, Brando.
brando n| Ne esiste uno che sta dritto da solo. Costa due corone.
| Aren arrotola una mappa che pende a sinistra. Ci mette molta cura.
aren n| L'ho comprato in primavera.
brando n| E dov'è?
aren f| In un cassetto. Molto in fondo.
brando r| Ah. Allora la storia è seria.`, 'maglio');
N('xSciarpa', 'dopo1', 'Due giri', ['brando'], () => !V() && F('giro'), `brando n| Fa caldo, per la sciarpa.
aren n| Un po'.
| Brando sfrega un bicchiere che è già pulito. Ne ha puliti molti così, quest'anno.
brando t| Mia nonna metteva a tavola il piatto di mio nonno. Undici anni. Io da piccolo pensavo che fosse matta.
aren t| E poi?
brando n| Poi una sera ci ha servito le patate a me. «È un piatto», ha detto. «Ci si mangia.» E ha continuato a volergli bene lo stesso.
| Aren si toglie la sciarpa. La piega, in due e poi in quattro. La mette nella tasca della giacca, quella interna.
brando n| Bravo. Ci si suda.`, 'maglio');
N('uBattitoV', 'dopo3', 'Una misura che non torna', ['aren', 'nives'], () => V() && F('aula') && S.eroe === 'aren', `nives n| Dammi il polso.
aren n| Sto bene.
nives n| Lo so che stai bene. È passata Ione, un minuto fa. Volevo vedere una cosa.
| Conta. Guarda la porta da cui Ione è uscita. Riconta.
nives s| Io questa misura l'ho già presa. Non so quando. C'è il numero, scritto da me, su un quaderno che non ricordo di avere comprato.
aren n| E accanto che cosa c'è scritto?
nives f| «Non c'è niente da fare. Mangi.»`, 'rugiada');
N('uBattitoS', 'dopo3', 'Una misura che non torna', ['aren', 'nives'], () => !V() && F('aula') && S.eroe === 'aren', `nives n| Hai smesso di dormire sul lato sinistro.
aren s| Come lo sai?
nives n| Hai il segno del cuscino dall'altra parte. È un anno che è a destra. Stamattina no.
| Aren si tocca la guancia. Non dice niente per un po'.
aren t| Vuol dire che la sto dimenticando?
nives n| Vuol dire che hai dormito. Le due cose stanno in stanze diverse, Aren. Te lo dico da medico.
aren n| E da amica?
nives t| Da amica, manca anche a me.`, 'rugiada');
N('tDettoV', 'dopo4', 'Glielo hai detto?', ['aren', 'arenZ'], () => V() && F('sannoTn'), `arenZ n| La ragazza della torre. Quella di qua. Glielo hai detto?
aren n| Che cosa?
arenZ n| Lo chiedi a me? Ho la tua faccia. So che cosa fa quando lei entra in una stanza.
aren t| Non mi viene la parola. Mi sembra di averla già usata.
| L'altro guarda le proprie mani, che per molto tempo hanno tenuto soltanto una corda.
arenZ t| Io avevo tutto il tempo del mondo, per dirgliela. Davvero tutto. E dicevo: domani.
@wait 500
arenZ d| Non fare come me. Pestale un piede, se serve. Ma diglielo.`, 'treUd');
N('tDettoS', 'dopo4', 'Glielo hai detto?', ['aren', 'arenZ'], () => !V() && F('sannoTn'), `arenZ n| Tu gliel'hai detto. Prima che andasse.
aren n| Sì.
arenZ t| Io no. Ho tirato la corda per non doverla perdere, e intanto non le ho mai detto perché.
| Restano seduti. Hanno lo stesso modo di stare seduti: è imbarazzante per tutti e due.
arenZ n| È meglio? Averglielo detto?
aren t| Fa male uguale. Però è un male che so dove mettere.`, 'treUd');
