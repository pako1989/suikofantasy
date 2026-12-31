// La bacheca della Rocca: biglietti che i compagni si lasciano fra loro. ATTENZIONE: contiene la trama.
// Ogni filo ha tre passi: `chi` lo scrive (deve essere nel gruppo), `se` quando compare, `txt(r)` i biglietti [firma, testo], dove r è la riga che Aren ha aggiunto al passo prima.
// `scrivi`: le righe fra cui Aren può scegliere. S.flags.bacheca[id] = { p: passi letti, r: [righe scelte], v: visita in cui si è letto }. Il passo dopo compare solo tornando alla Rocca (S.flags.bachecaV conta le visite). Nessun premio, nessuna risposta sbagliata.
import { nuoviG } from './gazzetta.js';
import { nuoviC } from './commissioni.js';
import { S } from '../state.js';
import { STORY } from './story.js';
import { bacheca } from '../bacheca.js';
const F = k => S.flags[k], c = n => () => !!F('cap' + n);
export const FILI = [
  { id: 'mestolo', t: 'Il mestolo', passi: [
    { chi: ['brando', 'fosco'], se: c(2), txt: () => [['brando', 'Chi ha preso il mio mestolo? Quello buono. Non faccio nomi. Fosco.'], ['fosco', 'Il mestolo del signor Brando è appeso al suo posto. Quello che cerca è un cucchiaione. La differenza è importante, in cucina e nella vita.']], scrivi: ['L\'ho visto in mano a Teo.', 'Si può mangiare anche con le mani.'] },
    { chi: ['brando', 'goran'], se: c(3), txt: r => [r ? ['brando', 'Con le mani lo stufato? Aren, da te non me l\'aspettavo. Da te.'] : ['brando', 'Teo lo usava come elmo. Gliel\'ho lasciato. Gli stava bene, purtroppo.'], ['goran', 'Te ne faccio uno io. Ma lo so fare solo con il cardine.']], scrivi: ['Un mestolo che si piega? Lo voglio vedere.', 'Goran, è la prima cosa che offri di fare che non sia una porta.'] },
    { chi: ['brando', 'goran', 'fosco'], se: c(4), txt: r => [['goran', r ? 'Ci ho pensato tre notti, a quello che ha scritto Aren. Poi l\'ho fatto dritto. Non è una porta. Non è nemmeno un\'arma. È un mestolo.' : 'Fatto. Si piega in due e sta in tasca. Non cigola.'], ['brando', 'È il più bel mestolo della mia vita e adesso non posso prestarlo a nessuno.'], ['fosco', 'Mi permetto di segnalare che è un cucchiaione.']] },
  ] },
  { id: 'russa', t: 'Chi russa?', passi: [
    { chi: ['ottavia', 'latta'], se: c(2), txt: () => [['ottavia', 'Qualcuno russa. Terza stanza a sinistra, dalle due alle cinque. Ho fatto uno schema.'], ['latta', 'NON SONO IO. IO DI NOTTE FISCHIO. È DIVERSO.'], ['teo', 'non è latta!!! io la sento sempre e fa FIII']], scrivi: ['Forse è il vento nella cascata.', 'Forse è Brando.'] },
    { chi: ['ottavia', 'runa'], se: c(3), txt: r => [r ? ['brando', 'Io? Io dormo come un sasso.'] : ['ottavia', 'Il vento non si gira sul fianco, Aren.'], ...(r ? [['ottavia', 'I sassi non russano, Brando. Tu sì. Ma sei la seconda stanza. Ne cerco un altro.']] : []), ['runa', 'È il lupo. Dorme davanti alla porta di chi ha paura. Non dico quale porta.']], scrivi: ['Allora lasciamolo russare.', 'Grazie, Runa. Non chiedo altro.'] },
    { chi: ['ottavia'], se: c(4), txt: r => [['ottavia', r ? 'Nessuno chiede altro. Bene. Ritiro lo schema.' : 'Proposta accolta. Ritiro lo schema.'], ['ottavia', 'P.S. La terza stanza a sinistra è la mia. Dormo meglio, da quando c\'è rumore.']] },
  ] },
  { id: 'sorriso', t: 'Esercizi', passi: [
    { chi: ['selene', 'amalia'], se: c(4), txt: () => [['selene', 'Si cerca persona competente per lezioni di sorriso. Durata massima: dieci minuti. Riservatezza assoluta. S. Vohl.'], ['amalia', 'Cara, l\'hai firmato.']], scrivi: ['Milo è bravissimo.', 'Non ne hai bisogno.'] },
    { chi: ['selene', 'milo'], se: c(4), txt: r => [['selene', r ? 'La risposta «non ne hai bisogno» è cortese, ma non è una lezione. Archiviata lo stesso. Sotto la lettera A.' : 'Il signor Milo ha un metodo discutibile. Prevede un naso finto.'], ['milo', 'Prima lezione: pensa a una cosa buffa.'], ['selene', 'Fatto. Un modulo compilato in verde.'], ['milo', '...Seconda lezione.']], scrivi: ['Io a quella del modulo ho riso.', 'Il naso finto le sta bene?'] },
    { chi: ['selene'], se: c(5), txt: r => [['selene', 'Relazione finale. Questa mattina, davanti allo specchio, il labbro sinistro si è sollevato di quattro millimetri senza autorizzazione.'], ['selene', r ? 'Indossavo il naso. Il fatto non costituisce prova del contrario.' : 'Stavo pensando al fatto che qualcuno ha riso del modulo verde. Chiedo che venga messo a verbale.']] },
  ] },
  { id: 'scusa', t: 'Una domanda senza firma', passi: [
    { chi: ['saya', 'dragan'], se: c(4), txt: () => [['', 'Scusate. È possibile sapere se qui si può restare anche quando non c\'è da combattere? Scusate ancora.'], ['dragan', 'Bella calligrafia, Saya.'], ['', 'Non sono Saya. Scusa.']], scrivi: ['Si può. La stanza resta tua.', 'Chiedilo a chi vuoi: ti diranno tutti di sì.'] },
    { chi: ['saya', 'vera'], se: c(4), txt: r => [['vera', 'Per la persona che non è Saya: ho una pietra per te. È piatta, sta in tasca. Non serve a niente, e per questo te la do.'], ['', r ? 'Ho chiesto a quattro persone. Hanno detto sì prima che finissi la domanda. È stato molto faticoso.' : 'Ho spostato il letto più vicino alla finestra. Se dà fastidio lo rimetto com\'era.']], scrivi: ['Non dà fastidio a nessuno.', 'Benvenuta a casa, persona che non è Saya.'] },
    { chi: ['saya'], se: c(5), txt: r => [['saya', r ? 'Sono Saya. Credo che lo aveste capito. Grazie per la casa.' : 'Sono Saya. Il letto è rimasto alla finestra.'], ['saya', 'In questo biglietto non ho chiesto scusa. L\'ho riletto due volte per controllare. Scus']] },
  ] },
  { id: 'notte', t: 'Per chi non dorme', passi: [
    { chi: ['celeste', 'ione'], se: c(2), txt: () => [['celeste', 'Per chi non dorme: c\'è una tisana sulla stufa. Non so più chi sarà. È bellissimo non saperlo.'], ['ione', 'Ero io. Era buona. Ho lavato la tazza.']], scrivi: ['La prossima volta svegliatemi.', 'Lasciate una tazza anche per me.'] },
    { chi: ['celeste', 'ione', 'zaira'], se: c(3), txt: r => [['ione', r ? 'Ho messo tre tazze. Una è la tua, Aren: quella col manico rotto. Dicevi sempre che era la tua. In un\'altra volta, forse.' : 'Ti ho chiamato, Aren. Dormivi con la bocca aperta. Ti abbiamo lasciato stare.'], ['zaira', 'Una tazza l\'ho rubata io. Era vuota. Volevo solo vedere se qualcuno se ne accorgeva.'], ['celeste', 'Ce ne siamo accorte, tesoro. Per questo stasera ce n\'è una in più.']], scrivi: ['Zaira, siediti e basta.', 'Quante tazze abbiamo, in tutto?'] },
    { chi: ['celeste', 'zaira'], se: c(4), txt: r => [['zaira', r ? 'Le ho contate. Più di quanti siamo. Ho pensato: allora ne arriveranno altri. Poi ho pensato che non lo penso mai.' : 'Mi sono seduta. Contenti? La sedia era scomoda. Ci torno stasera.'], ['celeste', 'La teiera grande è nell\'armadio in basso. Io vado a letto presto: per la prima volta dormo tutta la notte. Fate voi.']] },
  ] },
  { id: 'scacchi', t: 'Partita in corso, non toccare', passi: [
    { chi: ['ottavia', 'goran'], se: c(2), txt: () => [['ottavia', 'Partita aperta contro chiunque. Una mossa al giorno, scritta qui. Comincio io: pedone.'], ['goran', 'Torre.'], ['ottavia', 'La torre non può ancora uscire, Goran.'], ['goran', 'Le ho fatto una porta.']], scrivi: ['Mi sembra regolare.', 'Alfiere, da parte mia.'] },
    { chi: ['ottavia', 'oreste'], se: c(4), txt: r => [['ottavia', r ? 'L\'alfiere di Aren ha attraversato un muro. Ormai lo accetto.' : 'La porta della torre è stata dichiarata regolare da un tribunale di una persona sola.'], ['oreste', 'Il mio amico dice: cavallo.'], ['ottavia', 'Il suo amico non esiste.'], ['oreste', 'Dice che lo sa. Dice anche scacco.']], scrivi: ['È davvero scacco?', 'Io starei attento all\'amico.'] },
    { chi: ['ottavia', 'oreste'], se: c(5), txt: () => [['ottavia', 'Ho controllato per due giorni. È scacco.'], ['ottavia', 'Signor Oreste, chieda al suo amico se domani è libero.'], ['oreste', 'Dice che non ha altri impegni.']] },
  ] },
];
const st = () => S.flags.bacheca ||= {};
export const letti = f => S.flags.bacheca?.[f.id]?.p || 0;
const pronto = f => { const p = f.passi[letti(f)]; return !!p && p.se() && (S.flags.bacheca?.[f.id]?.v ?? -1) < (S.flags.bachecaV || 0) && p.chi.every(k => S.roster[k]); };
export const nuoviB = () => S.storia || !F('cap2') ? [] : FILI.filter(pronto), aperti = () => FILI.filter(f => letti(f));
// I biglietti già letti di un filo, con le righe di Aren in mezzo
export function pagina(f, quanti = letti(f)) { const q = S.flags.bacheca?.[f.id] || { r: [] }, L = []; for (let i = 0; i < quanti; i++) { L.push(...f.passi[i].txt(q.r[i - 1] || 0)); if (q.r[i] !== undefined && f.passi[i].scrivi) L.push(['aren', f.passi[i].scrivi[q.r[i]]]); } return L; }
export const leggi = f => { const q = st()[f.id] ||= { p: 0, r: [] }; if (pronto(f)) { q.p++; q.v = S.flags.bachecaV || 0; } return q; };
export const daScrivere = f => { const n = letti(f), p = f.passi[n - 1]; return p?.scrivi && S.flags.bacheca[f.id].r[n - 1] === undefined ? p.scrivi : null; };
export const scrivi = (f, i) => { S.flags.bacheca[f.id].r[letti(f) - 1] = i; };
export const POSTO = [17.6, 12];
const una = STORY.dress;
STORY.dress = (m, W) => {
  una(m, W); if (S.storia || m !== 'rocca' || !F('cap2')) return; S.flags.bachecaV = (S.flags.bachecaV || 0) + 1; const p = W.stage.addProp('sugheroB', ...POSTO, { id: 'sugheroB' }), segna = () => { p.segno = nuoviB().length + nuoviG().length + nuoviC() > 0; }; segna();
  p.act = { l: 'Leggi', run: async C => { await bacheca(); segna(); C.save(); } };
};
