// La Gazzetta di Altariva, appesa alla bacheca della Rocca: arriva avvolta intorno al pesce, quindi tardi. Racconta a modo suo quello che si è fatto e scelto. ATTENZIONE: contiene la trama.
// Un numero per volta: se (quando arriva), pezzi [titolo, testo], dove il testo può essere una funzione (niente testo, niente pezzo), nota (chi l'ha portata). Letti: S.flags.gazzetta. Schermo in ../bacheca.js, prova test/gazzetta.cjs.
import { S } from '../state.js';
const F = k => S.flags[k], c = k => S.roster[k] || S.flags.tenuti?.[k];
export const NUMERI = [
  { id: 'n1', se: () => F('piano'), t: 'Numero 211', nota: 'Avvolgeva due sgombri. Buoni. Fosco', pezzi: [
    ['Nessuna evasione dalla Casa del Debito', () => `La direzione della Casa del Debito di Portoventa smentisce qualsiasi evasione. Mancano solo una stratega, un cuoco${F('kasimirCella') && c('kasimir') ? ', un tenente molto educato' : ''} e una porta. Sono in corso le ricerche della porta.`],
    ['Ponteluce, versioni a confronto', () => `L'Impero smentisce di avere bruciato Ponteluce. La Lega smentisce di averlo saputo. ${F('salvata') === 'celeste' ? 'Una lettera firmata «una vecchia che non ci vede» sostiene di averlo visto benissimo' : 'Una lettera con undici firme, quasi tutte croci, racconta com\'è andata'}. La pubblicheremo appena si trova lo spazio.`],
    ['Fatti curiosi dalla montagna', () => F('aperta') === undefined ? '' : F('aperta') ? 'Alcuni viaggiatori riferiscono di una luce accesa tutta la notte, per chiunque passi. La redazione ha chiesto quanto costa. Nessuno ha saputo rispondere, e il caso è ritenuto sospetto.' : 'Chi passa di notte ha trovato quattro sacchi su un sentiero, pieni e senza mittente. Gli esperti sentiti dalla redazione escludono la gentilezza.'],
    ['Piccoli annunci', 'Cercasi cuoco per la Casa del Debito. Astenersi chi sa aprire le porte.'] ] },
  { id: 'n2', se: () => F('cap3'), t: 'Numero 224', nota: 'Merluzzo. Fosco', pezzi: [
    ['Valico di Brina, hanno vinto tutti', () => `Kharsa annuncia di avere vinto. La Lega annuncia di avere vinto. Sul posto non risulta nemmeno un morto, e i due comandi cercano il responsabile. I testimoni parlano di ${F('aperta') ? 'più di cento persone' : 'una trentina di persone'} rimaste in mezzo, senza una bandiera.`],
    ['Avvistata un\'aeronave che non esiste', () => F('dragan') ? 'Un\'aeronave è stata vista virare a sinistra sopra la Selva. L\'Ufficio Voli conferma che non risulta. Il capitano si è affacciato e ha risposto che a lui non risulta l\'Ufficio Voli.' : ''],
    ['L\'inverno, consigli ai lettori', 'Mettere un secondo paio di calze. Chi non ha il primo cominci da quello.'],
    ['Piccoli annunci', 'Smarrita stratega. Chi la trova non accetti partite a scacchi.'] ] },
  { id: 'n3', se: () => F('cap4'), t: 'Numero 231', nota: 'Acciughe. Manca la terza pagina: ci ho acceso il forno. Fosco', pezzi: [
    ['Cento Specchi, il palazzo cambia nome', 'A mezzanotte in punto gli specchi del Palazzo si sono rotti tutti insieme. La padrona di casa parla di uno spiffero. Il conto del vetraio è stato spedito allo spiffero.'],
    ['Dall\'estero e dal Banco', () => ({ sarn: 'Il tribuno Sarn ha convocato la stampa ed è rimasto zitto per un quarto d\'ora. È la dichiarazione più sincera che riceviamo da Kharsa da anni.', livia: 'Livia Corsaro, del Banco di San Corsaro, ha fatto rifare da capo i conti della guerra. A chi chiedeva il motivo ha risposto: «Mancava una voce.»', nessuno: 'In città si dice che qualcuno sappia chi sussurrava ai due governi. Non l\'ha detto a noi. Non l\'ha detto a nessuno, e questo ci preoccupa di più.' })[F('verita')] || ''],
    ['A Kharsa tutto bene', 'L\'Imperatore non si affaccia da tre mesi. A corte assicurano che sta benissimo, e che non ha cambiato idea su niente.'],
    ['Teatro', () => c('amalia') ? '«La Principessa Inutile» è sospesa. L\'interprete è partita con una compagnia di acrobati, senza chiedere il permesso a nessuno. È la prima scena in cui l\'abbiamo trovata credibile.' : ''],
    ['Piccoli annunci', 'Vendo cornice d\'oro, grande. Lo specchio ce lo mettete voi.'] ] },
  { id: 'n4', se: () => F('cap5'), t: 'Numero', nota: 'Il pesce oggi non c\'era. Il pescivendolo sì, ma non si ricordava del pesce.', pezzi: [
    ['Una torre a Ponteluce', 'Dove ieri c\'era un ponte, oggi c\'è una torre bianca. Il ponte era storto. La torre è dritta, e in redazione nessuno riesce a guardarla a lungo.'],
    ['Dalla montagna', () => F('luci') === 'spegni' ? 'Lassù si vedono undici luci, e non una di più. Chi è passato di notte dice di avere sentito cantare.' : F('luci') === 'usa' ? 'Lassù c\'è luce tutte le notti. Chi è passato dice che qualcuno, prima di dormire, dà la buonanotte alle lampade.' : ''],
    ['Errata corrige', 'Nel numero di ieri la critica teatrale era firmata da               . Ce ne scusiamo con i lettori. Qui non ha mai lavorato nessuno con quel nome.'],
    ['Necrologi', 'Oggi nessuno. La pagina è vuota da una settimana. All\'inizio ci era sembrata una buona notizia.'],
    ['Piccoli annunci', 'Cerco. Non ricordo chi. Se siete voi, scrivete.'] ] },
];
export const pezzi = n => n.pezzi.map(([t, x]) => [t, typeof x === 'function' ? x() : x]).filter(q => q[1]);
export const usciti = () => S.storia ? [] : NUMERI.filter(n => n.se()), letto = n => !!S.flags.gazzetta?.includes(n.id), nuoviG = () => usciti().filter(n => !letto(n));
export const segnaG = n => { if (!letto(n)) (S.flags.gazzetta ||= []).push(n.id); };
