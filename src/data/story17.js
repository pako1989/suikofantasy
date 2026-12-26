// La banda dei fantasmi: dialoghi, casi e conti. ATTENZIONE: contiene tutta la trama di questa storia.
// Fatta a casi: per aggiungerne uno basta una voce in CASI, la sua scena qui e i suoi inneschi in scene17.js.
import { S } from '../state.js';
import { D, F, set } from './story.js';
import { ui } from '../ui.js';
import { CHATS } from './chats.js';
import { chiudi } from './storie.js';

export const PALCHI17 = {};
const palco = (C, id) => PALCHI17[id](C);
export const NOMI17 = { ademaro: 'Ademaro', nilde: 'Nilde', pellegrino: 'Il contabile', stralciR: 'Avvocato Stralci', musettaR: 'Signora Musetta', fulvioR: 'Maestro Fulvio', giannettoR: 'Giannetto', bombardaR: 'Colonnello Bombarda', almaR: 'Alma', custodeR: 'Gaspare, custode' };
// I casi, nell'ordine della bacheca. dopo: quali casi devono essere chiusi prima. indizi: che cosa si può trovare sul posto
export const CASI = {
  piano: { t: 'Il pianista del terzo piano', chi: 'Signora Musetta', paga: 60, d: 'Suona ogni notte. Sempre lo stesso pezzo. Si ferma sempre nello stesso punto.', dopo: [], indizi: { locandina: ['Una locandina', '«Prima esecuzione assoluta del Maestro Fulvio. Annullata per neve.» Undici anni fa.'], spartito: ['Lo spartito', 'Consumato, tranne l\'ultima pagina. Quella è nuova come il primo giorno.'] } },
  soffitta: { t: 'Lo spettro della soffitta', chi: 'Colonnello Bombarda', paga: 80, d: 'Passi, sospiri, e sparisce il formaggio.', dopo: [], indizi: { briciole: ['Le briciole', 'Pane, formaggio, una mela a metà. I fantasmi non lasciano il torsolo.'], coperta: ['Una coperta', 'Piegata con cura. Ancora tiepida.'] } },
  nome: { t: 'La signora sbagliata', chi: 'Gaspare, custode del cimitero', paga: 40, d: 'Piange tutte le notti. I fiori, al mattino, li ritroviamo sulla tomba accanto.', dopo: ['piano', 'soffitta'], indizi: { registro: ['Il registro', '«Alma Vitali, ricamatrice.» Scritto bene. Il marmista, invece, aveva fretta.'], fiori: ['I fiori', 'Freschi, tutti i giovedì. Chi li porta cerca una Alma e non la trova.'] } },
};
export const chiuso = k => !!S.flags.casi?.[k], favore = k => S.flags.casi?.[k] === 2, indizio = k => !!S.flags.ind?.[k], aperti = () => Object.keys(CASI).filter(k => !chiuso(k) && CASI[k].dopo.every(chiuso)), favori = () => Object.keys(CASI).filter(favore).length;
const trova = (c, k) => { if (indizio(k)) return; (S.flags.ind ||= {})[k] = 1; ui.toast(`Indizio: <b>${CASI[c].indizi[k][0]}</b>`); };
// Il registro di cassa: [voce, corone]. Lo tiene il contabile
export const cassa = () => S.flags.cassa || [], saldo = () => cassa().reduce((a, [, n]) => a + n, 0);
// La risposta buona compare solo a chi ha trovato tutti gli indizi del caso. Restituisce il posto nell'elenco intero
const scegli = async (C, k, q, L, buona) => { const sa = Object.keys(CASI[k].indizi).every(indizio), I = L.map((_, i) => i).filter(i => sa || i !== buona); return I[await C.choose(q, I.map(i => L[i]))]; };
const segna = (t, n) => (S.flags.cassa ||= []).push([t, n]);
const chiudiCaso = (k, bene, ...voci) => { (S.flags.casi ||= {})[k] = bene ? 2 : 1; segna(CASI[k].t, CASI[k].paga); for (const v of voci) segna(...v); S.flags.caso = null; ui.toast(`Caso chiuso${bene ? '. Qualcuno, dall\'altra parte, ricorderà' : ''}`); };

// ================================================================ 1. L'ufficio
export async function inizio(C) {
  await C.card('La banda dei fantasmi', 'Fumogrigio, città di camini. Un martedì', 3800); await palco(C, 'ufficio'); C.music('teatro'); await C.fade(0, 1200);
  segna('Affitto arretrato', -300); segna('Lanterna nuova (rotta)', -18);
  await D(C, `| «Ditta Requie. Fantasmi, presenze, piccoli traslochi.» La targa è di ottone. La vite che la regge, no.
    | Ademaro ha fatto il becchino per nove anni. È alto, è educato, e ha un problema: i morti lui li vede benissimo. Così bene che non li distingue dagli altri.
    nilde a| Trecento corone d'affitto! Trecento! E noi quante ne abbiamo?
    pellegrino n| Meno diciotto, signorina. L'ho scritto in rosso. È finito anche il rosso.
    nilde a| Nessuno mi risponde mai, in questo ufficio!
    pellegrino t| ...Ho appena risposto.
    | Nilde Requie ha ventiquattro anni e una ditta ereditata. Si volta verso Ademaro. Al contabile non rivolge mai la parola: Ademaro pensa che abbiano litigato, e che non stia bene chiedere.
    ademaro n| Siamo a meno diciotto.
    nilde s| Vedi? Lui sì che tiene i conti!
    pellegrino a| Ma se glieli ho... lasci stare. Prendo il cappello.
    nilde g| Forza. Io li *percepisco*, tu li *accompagni*. Stanotte lavoriamo.
    @emote ademaro …
    | Nilde percepisce i fantasmi. Lo dice lei. Di solito guarda dall'altra parte.`);
  C.obj('Scegli un caso alla bacheca'); set('aperto');
}
export async function bacheca(C, k) {
  S.flags.caso = k; const c = CASI[k];
  await D(C, { piano: `nilde n| Signora Musetta, terzo piano. «Suona ogni notte e nessuno dorme.»
    pellegrino n| Sessanta corone. Meno le scale.
    nilde n| Che cosa aspettiamo?
    ademaro n| Il signore sta cercando gli occhiali.
    nilde s| Quale sign... Ademaro, a volte sei strano.`, soffitta: `nilde n| Il Colonnello Bombarda! Ottanta corone! Quello ha i soldi veri!
    pellegrino n| E una sciabola vera, signorina. Metterei in conto le bende.
    nilde n| Ademaro, prendi delle bende. Non so perché, mi è venuto in mente adesso.`, nome: `nilde n| Il cimitero. Quaranta corone.
    | Lo dice piano. Poi prende dal vaso sulla scrivania tre garofani, li avvolge in un giornale, e non spiega perché.
    pellegrino n| Quaranta. È poco. Ma ci andrei lo stesso. Non so, ho voglia di camminare.` }[k]);
  C.obj(`${c.t}: ${{ piano: 'casa Musetta, il portone a est', soffitta: 'casa Bombarda, il portone a ovest', nome: 'il cimitero, in fondo alla strada a nord' }[k]}`);
}

// ================================================================ 2. Il pianista del terzo piano
export async function musetta(C) {
  await D(C, `musettaR a| Undici anni! Undici anni di «plin plin plin», e poi si ferma! Mai la fine! Io la fine la VOGLIO SAPERE!
    nilde n| Signora, è in buone mani. Io percepisco già qualcosa. Là.
    | Indica un attaccapanni. Il pianoforte è dall'altra parte.
    musettaR n| Voi due siete sicuri di essere del mestiere?
    pellegrino n| Tre, signora. Siamo in tre.
    musettaR n| Mah. In due. Speriamo bene.
    pellegrino t| Il mestiere del contabile. Nessuno ti vede finché non sbagli.`); set('musetta');
}
export const guarda = {
  locandina: async C => { await D(C, `| Una locandina ingiallita. «PRIMA ESECUZIONE ASSOLUTA. Il Maestro Fulvio presenta la sua Sonata.» Di traverso, un timbro: ANNULLATA PER NEVE.\npellegrino n| Mi ricordo quella neve. Non ci passavano nemmeno i conti.\nademaro n| Era qui, undici anni fa?\npellegrino s| ...Dove, qui? No. Non saprei. Che domanda.`); trova('piano', 'locandina'); },
  spartito: async C => { await D(C, `| Quaranta pagine lucide a forza di essere girate. L'ultima è bianchissima, con le note ancora nere.\nademaro n| Questa non l'ha mai suonata.\nnilde n| Chi suona sempre l'inizio e mai la fine?\nademaro n| Uno che non vuole finire da solo.`); trova('piano', 'spartito'); },
  briciole: async C => { await D(C, `| Un piatto, dietro il baule. Briciole, una crosta di formaggio, un torsolo.\nademaro n| I morti non mangiano. Guardano il piatto con molta educazione e basta.\npellegrino n| Che tristezza. Io stamattina il tè non l'ho proprio toccato. Lo stomaco.`); trova('soffitta', 'briciole'); },
  coperta: async C => { await D(C, `| Una coperta da cavallo, piegata in quattro. Ademaro ci mette la mano sopra. È calda.\nnilde s| È CALDA! È una presenza! Una presenza *fortissima*!\nademaro n| In nove anni non ne ho mai trovata una calda.`); trova('soffitta', 'coperta'); },
  registro: async C => { await D(C, `| Il registro del custode, macchiato di caffè. «Vitali, ALMA. Ricamatrice.»\n| Ademaro alza gli occhi verso la lapide. Conta le lettere. Ce n'è una con la gamba in meno.\npellegrino a| Uno sbaglio di trascrizione! La peggiore delle colpe! Dalla «m» alla «b», passano intere vite!`); trova('nome', 'registro'); },
  fiori: async C => { await D(C, `| Un mazzo di lavanda, sulla tomba di un certo Attilio. C'è un cartoncino: «Per la zia Alma. Anche oggi non ti ho trovata. Li lascio al vicino.»\nnilde t| Viene ogni giovedì. E ogni giovedì legge il nome sbagliato, e va via.`); trova('nome', 'fiori'); },
};
export async function pianista(C) {
  await palco(C, 'piano'); C.music('memoria'); await C.fade(0, 700);
  await D(C, `| Mezzanotte. I tasti si abbassano. Seduto allo sgabello c'è un uomo in abito scuro, con la schiena drittissima.
    | Suona benissimo. Poi arriva a una certa nota, e alza le mani. Resta così.
    fulvioR t| No. Non c'è ancora nessuno.
    nilde n| Lo sento! È... è vicino all'attaccapanni!
    ademaro n| È al piano, signorina.
    nilde s| Volevo dire quello.
    fulvioR n| Li ho invitati tutti. Trecento posti. Nevicava. Io ero già seduto. Ho pensato: aspetto un momento. Magari qualcuno è in ritardo.`);
  const r = await scegli(C, 'piano', 'Il Maestro aspetta, con le mani a mezz\'aria.', ['Chiudere piano il coperchio', 'Sedersi. Tutti. E ascoltare', 'Chiamare un accordatore'], 1);
  const bene = r === 1;
  await D(C, bene ? `| Ademaro prende una sedia. La posa davanti al piano. Ne prende un'altra.
    ademaro n| Signorina. Si sieda. È un concerto.
    nilde n| Ma non si sente ni...
    ademaro n| Si sieda lo stesso.
    | Si siede la signora Musetta, in vestaglia. Si siede il contabile. Il Maestro li conta. Quattro. Gli trema il mento.
    fulvioR s| ...È quasi tutto esaurito.` : r ? `| L'accordatore costa quindici corone e scappa dopo quattro minuti.\nfulvioR a| Il pianoforte sta BENISSIMO!` : `| Il coperchio scende. Le mani del Maestro restano sopra, ferme.\nfulvioR a| Anche voi. Anche voi ve ne andate prima della fine.`);
  await D(C, `| Il lume si abbassa. Dagli angoli della stanza esce qualcosa che non è mai stato una persona: è il freddo di undici anni di attese. In ditta li chiamano rancori.
    pellegrino n| Quelli si mettono in conto a parte.`);
  await C.battle('pianoR'); C.music(bene ? 'speranza' : 'memoria');
  await D(C, bene ? `| Il Maestro gira l'ultima pagina. È la prima volta. La carta fa un rumore nuovo.
    | La fine dura quaranta secondi. È semplice. Sembra qualcuno che torna a casa e trova la luce accesa.
    @wait 800
    musettaR t| ...Ah. Finiva *così*.
    | Applaude. Applaudono. Anche Nilde, che non ha sentito niente, e che applaude più forte di tutti guardando l'attaccapanni.
    fulvioR f| Grazie. Se un giorno vi servisse un pianista...
    | Lo sgabello è vuoto. Lo spartito si chiude da solo, come fa chi ha finito.` : `fulvioR t| Mi scusi. Ho perso la calma. Non è da concertista.
    | Suona l'ultima pagina in fretta, senza guardare nessuno. Poi lo sgabello è vuoto. Il caso è chiuso. Non sembra finito.
    musettaR n| E la fine? Com'era? Mi ero distratta!`);
  chiudiCaso('piano', bene, r === 2 ? ['Accordatore', -15] : ['Sedia (rotta)', -8]); C.obj('Torna in ufficio o passa a un altro caso dalla bacheca');
}

// ================================================================ 3. Lo spettro della soffitta
export async function bombarda(C) {
  await D(C, `bombardaR a| Finalmente! Il nemico occupa la soffitta! Sottrae il formaggio! Di notte sospira! Trent'anni di guerra, e nessuno mi aveva mai sospirato addosso!
    nilde n| Lasci fare a noi, colonnello.
    bombardaR n| Il ragazzo alto può passare. La signorina può passare. Chiudete la porta, che entra il freddo.
    | Il contabile resta un attimo sulla soglia, con il cappello in mano. Poi passa anche lui. La porta era già chiusa.
    @emote ademaro …`); set('bombarda');
}
export async function soffitta(C) {
  await palco(C, 'soffitta'); C.music('miniera'); await C.fade(0, 700);
  await D(C, `| Dietro il baule due occhi. Un lenzuolo. Un «uuuh» detto a bassa voce, per non svegliare nessuno.
    @emote nilde !
    nilde s| ADEMARO! LO VEDO! LO VEDO DAVVERO! È lì! È bianco! È... è BASSO!
    pellegrino s| La signorina vede un fantasma?
    ademaro n| ...Sembra di sì.
    nilde t| Lo vedo. Ademaro, io... non ne avevo mai...
    | Si ferma. Ha detto una cosa che non doveva dire.
    @wait 500
    pellegrino n| Curioso. Il ragazzo non mi ha neanche guardato. Di solito i fantasmi mi salutano. Quasi tutti, a pensarci. È gente a modo.
    giannettoR t| Per favore non ditelo al colonnello.
    | Il lenzuolo scivola. Sotto c'è un bambino di otto anni, con il formaggio in tasca.
    nilde s| ...È vivo.
    ademaro n| È vivo.
    nilde t| Ah.`);
  const r = await scegli(C, 'soffitta', 'Il colonnello, giù, sta lucidando la sciabola.', ['«È un fantasma. Vuole pane e formaggio, tutte le sere.»', '«È un bambino, colonnello. Ha freddo.»', '«Non c\'è nessuno.»'], 1), bene = r === 1;
  await D(C, [`ademaro n| È uno spettro antichissimo. Esige formaggio. Preferibilmente stagionato.\nbombardaR n| Lo sapevo! E una coperta?\nademaro n| Due.\nbombardaR d| Sarà fatto! Non si dica che lascio morire di fame un nemico!`, `| Il colonnello sale. Guarda il piatto. Guarda la coperta piegata in quattro, con gli angoli precisi, come in caserma.\nbombardaR n| Chi ti ha insegnato a piegarla così?\ngiannettoR n| Ho guardato lei. Dal buco nel pavimento.\n| Il colonnello posa la sciabola. Non sa più dove tenere le mani.`, `bombardaR a| E il formaggio, chi me lo mangia?!\nademaro n| ...I topi.\nbombardaR n| Con il *coltello*?`][r]);
  await D(C, `| Poi il legno scricchiola. Non è il bambino. È la casa: trent'anni di guerra portati su in un baule, e mai aperti.
    pellegrino n| Rancori. Tre. No, quattro. Militari, direi, dal passo.
    bombardaR s| Che cos'è?
    ademaro d| Roba sua, colonnello. Stia dietro. Tenga il bambino.`);
  await C.battle('soffittaR'); C.music(bene ? 'speranza' : 'memoria');
  await D(C, bene ? `| Il baule è aperto. Dentro ci sono lettere, tutte di ragazzi, tutte cominciano con «Signor colonnello».
    bombardaR t| Non ho mai saputo che cosa rispondere alle madri.
    giannettoR n| Io so scrivere. Se vuole la aiuto. Però ho fame.
    bombardaR d| Soldato! In cucina! ...Per favore.
    | Dietro di loro, sulla scala, per un istante c'è una fila di ragazzi in divisa. Uno porta la mano alla fronte, verso Ademaro. Uno, chissà perché, verso il contabile.
    pellegrino f| Visto? Gente a modo.` : `bombardaR n| Finito? Bene. Ecco le ottanta corone. E questo è per... per la *presenza*.
    | È un cartoccio. Dentro c'è una forma intera di formaggio e un paio di guanti piccoli.
    ademaro n| Colonnello. Lei lo sapeva.
    bombardaR a| Io non so NIENTE! ...I guanti sono di lana. Gliel'ha detto, che sono di lana?`);
  await D(C, `| Fuori, Nilde cammina dieci passi avanti. Poi si ferma sotto un lampione.
    nilde t| Io non li vedo, Ademaro. Non li ho mai visti. Neanche uno.
    ademaro n| Lo so, signorina.
    nilde s| Da quando?!
    ademaro n| Dal primo giorno. Ha stretto la mano a una tenda.
    nilde t| Mio padre li vedeva. Io ho preso solo i debiti.
    | Il contabile si è fermato anche lui. Ha tirato fuori il fazzoletto. Lo guarda, come se non sapesse di chi è.`);
  chiudiCaso('soffitta', bene, ['Bende', -6]); set('confessione'); C.obj('Torna in ufficio o passa a un altro caso dalla bacheca');
}

// ================================================================ 4. La signora sbagliata
export async function custode(C) {
  await D(C, `custodeR n| È là in fondo. Piange dalle undici alle quattro. Puntuale. Io ci regolo l'orologio.
    nilde n| Ademaro, tu vai. Io... ho una commissione. Torno subito.
    | Prende i tre garofani e va dall'altra parte, verso il muro.
    pellegrino n| Dove va, la signorina?
    custodeR n| Buonanotte, giovanotto. Ma con chi parla?
    ademaro n| Col contabile.
    | Il custode guarda Ademaro. Guarda il punto accanto ad Ademaro. Ha lavorato qui quarant'anni. Si toglie il berretto.
    custodeR n| Ah. ...Buonasera anche a lei, allora.`); set('custode');
}
export async function alma(C) {
  await palco(C, 'alma'); C.music('triste'); await C.fade(0, 800);
  await D(C, `almaR t| Mio nipote è passato. Mi è passato davanti! Leggeva ad alta voce. «Alba, Alba, Alba. No, non è lei.»
    almaR t| Ho ricamato il mio nome su quattrocento fazzoletti. Non ho mai sbagliato una lettera. E loro, l'unica volta che contava...`);
  const r = await scegli(C, 'nome', 'Sulla pietra c\'è scritto «ALBA VITALI».', ['Correggere la lettera, adesso, con lo scalpello', 'Comprare una corona di fiori più grande', '«Un nome vale l\'altro, signora.»'], 0), bene = r === 0;
  await D(C, [`| Ademaro si toglie la giacca. Nove anni di mestiere: sa come si tiene uno scalpello davanti a una pietra.\npellegrino d| Un po' più a sinistra. Una emme ha tre gambe. TRE. Io ne ho scritte milioni.\n| Tac. Tac. Tac.\nalmaR s| ...È proprio la mia emme.`, `| La corona è enorme. C'è scritto «Alla cara Alba».\nalmaR a| ALBA!`, `almaR a| Ah sì? E il suo qual è, giovanotto? Adelmo? Adalberto? Aldo?\nademaro t| ...Ha ragione. Mi scusi.`][r]);
  await D(C, `| La nebbia, tra le pietre, si alza in piedi. Nilde è lontana, dall'altra parte. Sono in due.`); const tutti = S.party; S.party = tutti.filter(k => k !== 'nilde'); try { await C.battle('cimiteroR'); } finally { S.party = tutti; } C.music('memoria');
  await D(C, bene ? `| Verso l'alba arriva un uomo con un mazzo di lavanda. Cammina a testa bassa, legge i nomi. Alba... no. Si ferma. Torna indietro.
    | Passa il dito sulla lettera nuova. Poi si siede per terra, e comincia a raccontare. Ha sei anni di cose da dire.
    almaR f| Guarda come si è fatto grande. Ha la giacca scucita. Ademaro, glielo dica, della giacca.` : `| Ademaro corregge la lettera dopo, in silenzio, a lume di lanterna. Alma guarda fino in fondo, con le braccia incrociate.\nalmaR n| Si poteva cominciare da qui.\nademaro t| Sì, signora.`);
  chiudiCaso('nome', bene, r === 1 ? ['Corona (sbagliata)', -25] : ['Scalpello', -4]); await pietra(C);
}
async function pietra(C) {
  await palco(C, 'pietra'); C.music('ninna'); await C.fade(0, 1000);
  await D(C, `| In fondo, contro il muro, Nilde è in ginocchio davanti a una lapide piccola. Tre garofani freschi. Sotto, altri tre, secchi. Sotto, altri ancora.
    nilde t| Non li vedo, papà. Ci ho provato tutto l'anno. Ho comprato una lanterna. Ho comprato gli *occhiali*. Io dico alla gente che percepisco, e guardo gli attaccapanni.
    nilde t| Volevo solo vederne uno.
    @wait 600
    | Ademaro si toglie il cappello. Poi legge la pietra.
    | «ERCOLE REQUIE. Fondatore e contabile. I conti, un'altra volta.»
    @wait 900
    ademaro s| ...Contabile.
    | Si volta. Il contabile è accanto a lui. Sta leggendo anche lui. Muove un po' le labbra, come fa sempre con le cifre.
    pellegrino n| Due anni a novembre. Curioso. È da allora che non mi va il tè.
    @wait 700
    pellegrino n| È per questo che non mi risponde.
    ademaro t| Signor...
    pellegrino t| Pensavo di averla offesa. Ho passato due anni a cercare che cosa avevo detto.
    | Nilde si asciuga la faccia con la manica. Vede Ademaro, in piedi, con il cappello in mano e gli occhi lucidi, che guarda il vuoto.
    nilde s| Da quanto sei lì? Che c'è? Chi c'è?`);
  const r = await C.choose('Il contabile scuote piano la testa: «Non ancora. Prima i conti.»', ['«Nessuno, signorina.»', '«Glielo dico in ufficio.»']); set('sa', r + 1);
  await D(C, r ? `nilde n| Che cosa mi dici, in ufficio?\nademaro n| Una cosa sui conti.\nnilde t| Ah. Quelli.` : `nilde n| Non sai mentire. Ma va bene. Neanch'io.`);
  set('ercole'); C.obj('Torna in ufficio, dalla scrivania');
}

// ================================================================ 5. Il Conto
export async function finale(C) {
  await palco(C, 'sfratto'); C.music('lama'); await C.fade(0, 800);
  await D(C, `| In ufficio c'è la luce accesa. Un uomo magro sta incollando un'etichetta sulla sedia. Un'altra è già sulla lampada. Una è sul gatto di gesso.
    stralciR g| Avvocato Stralci, recupero crediti. Il signor Ercole Requie, buonanima, ha firmato una cambiale. Scade a mezzanotte. Sono... oh. Mancano quattro minuti.
    nilde s| Quale cambiale?
    stralciR n| Quattromila corone. Con gli interessi. Gli interessi sono la parte che preferisco.
    pellegrino a| Io quella cambiale l'ho PAGATA!
    ademaro d| Dice che l'ha pagata.
    stralciR n| *Chi* lo dice?
    | Ademaro guarda Nilde. Nilde guarda Ademaro. È sveglia, Nilde. È solo che nessuno le aveva mai dato l'altra metà del conto.
    @wait 800
    nilde t| ...Chi tiene i conti, Ademaro?
    ademaro n| Non io, signorina. Non li ho mai tenuti io.
    @wait 900
    | Nilde si volta lentamente verso la sedia del contabile. La sedia dove nessuno si siede mai, e su cui, ogni mattina, trova il registro aggiornato.
    nilde t| Papà?
    pellegrino t| Dille che la ricevuta è nel registro grande. In cantina. Dille... no. Prima la ricevuta.
    stralciR s| In cantina non si può! Cioè. È umido.
    | Dal pavimento sale un rumore di carta. Migliaia di fogli che si girano tutti insieme.
    stralciR s| ...Lei non dovrebbe averlo svegliato. Io ci metto dentro tutto, lì. Tutte le cambiali. Da trent'anni. Anche quelle già pagate. Rendono di più.
    @sfx quake ; shake .6
    nilde d| Ademaro. Dov'è?
    ademaro n| Alla sua destra.
    nilde d| Allora stai alla mia sinistra.`);
  await palco(C, 'cantina'); C.music('boss'); await C.fade(0, 700);
  await D(C, `| È fatto di carta. Di firme, di timbri, di «si prega di voler cortesemente». Ha una bocca grande come una porta e dentro, una per una, tutte le notti in cui qualcuno non ha dormito.
    pellegrino s| Trent'anni di mestiere, e non avevo mai visto un Conto dal vivo.
    ${favori() ? `| Poi, dal buio delle scale, arriva ${[favore('piano') && 'un accordo di pianoforte', favore('soffitta') && 'un passo di marcia', favore('nome') && 'un profumo di lavanda'].filter(Boolean).join(', ')}.\n    pellegrino f| Oh. Sono venuti. Gliel'avevo detto, che è gente a modo.` : '| Dalle scale non arriva nessuno. Sono in tre, contando bene.'}
    nilde d| Quanto fa, tutto insieme?
    pellegrino d| Troppo.
    ademaro d| Dice: troppo.
    nilde d| Allora facciamo lo sconto.`);
  if (favori()) for (const k of S.party) S.roster[k].ps = Math.min(100, (S.roster[k].ps || 0) + 25 * favori());
  await C.battle('contoR'); C.music('speranza');
  await D(C, `@sfx smash ; shake .5
    | Il Conto si strappa a metà. E poi in quattro, in otto, in mille. In cantina nevica carta.
    | Ogni foglio, prima di toccare terra, si gira. Sul retro c'è un timbro: PAGATO. PAGATO. PAGATO.
    | Il contabile allunga una mano e ne prende uno al volo, senza guardare. È quello giusto. Trent'anni con lo stesso registro.
    stralciR t| Quelli sono documenti riserv...
    | Fuori, in tutta la città, si accendono le finestre. La gente ha trovato un foglio sul cuscino.
    stralciR s| Io... avrei un treno.
    ademaro n| Mi creda. La troveranno. Sanno essere molto pazienti.`);
  await congedo(C);
}
async function congedo(C) {
  await palco(C, 'congedo'); C.music('legame'); await C.fade(0, 1200);
  await D(C, `| L'ufficio, le quattro del mattino. Una lampada. Tre tazze di tè. Nilde ne ha preparata una anche per la sedia.
    nilde t| È qui?
    ademaro n| Si sta pulendo gli occhiali. Li pulisce sempre, quando non sa come cominciare.
    nilde t| Lo faceva a tavola. Per la pagella.
    pellegrino t| Dille che il registro è in ordine. Che la tredicesima di Ademaro è nel cassetto con il doppio fondo. Dille di cambiare quella vite, sulla targa. Che non deve fare i traslochi da sola. Che la minestra... Dille...
    | Si ferma. Guarda la tazza.
    pellegrino t| È venuta fuori così bene. Io ho avuto paura tutto il tempo.`);
  const b = favori() === 3, r = await C.choose('Nilde aspetta, con le mani intorno alla tazza.', ['Tradurre parola per parola', 'Tradurre quello che voleva dire', ...(b ? ['Prendere per mano tutti e due'] : [])]); S.flags.finaleR = ['parola', 'senso', 'mano'][r];
  await D(C, [`ademaro n| Dice: il registro è in ordine. La mia tredicesima è nel doppio fondo. Dice di cambiare la vite della targa. Che non deve fare i traslochi da sola. Poi dice: la minestra, e non finisce.
    @wait 500
    nilde t| ...La minestra si attacca. Lo diceva ogni sera. «Nilde, la minestra si attacca.»
    ademaro t| Poi dice che lei è venuta fuori così bene. E che ha avuto paura tutto il tempo.
    | Nilde ride e piange insieme, che è una cosa che si può fare, ma fa male alle costole.
    nilde t| Digli che anch'io.
    ademaro n| La sente, signorina. Quello, lo ha sempre fatto.`, `ademaro n| Dice che le vuole bene.
    @wait 600
    pellegrino s| Io ho parlato della targa.
    ademaro n| Appunto.
    | Nilde guarda la sedia. Si vede che non sa dove guardare, di preciso. Sbaglia di una spanna. Il contabile si sposta di una spanna.
    nilde t| Anch'io, papà. Anche quando gridavo che non mi rispondeva nessuno.
    pellegrino f| ...Ho risposto tutte le volte.
    ademaro t| Dice che ha risposto tutte le volte.`, `| Ademaro non traduce. Tende una mano a Nilde. Tende l'altra verso la sedia.
    ademaro n| Io li vedo come vedo lei. Non so come funziona. Ma forse... passa.
    | Per un momento non succede niente. Poi, giù in strada, qualcuno suona un pianoforte che non c'è. C'è odore di lavanda. E Nilde smette di respirare.
    | C'è un uomo, sulla sedia. Con gli occhiali storti.
    nilde t| ...Hai la giacca abbottonata male.
    pellegrino t| Sei tu che me l'abbottonavi.
    | Lei allunga la mano e gli sistema il bottone. Dura quanto un bottone. Poi c'è una sedia, e una lampada, e la mano di Nilde a mezz'aria, che è ancora calda.
    nilde f| L'ho visto. Ademaro. Ne ho visto uno.`][r]);
  await D(C, `@wait 700
    | La mattina dopo la sedia è vuota anche per Ademaro. Il registro è chiuso, con sopra gli occhiali.
    | La terza tazza, però, è stata bevuta.
    nilde n| Quindi se n'è andato.
    ademaro n| Non lo so. Ha portato via il cappello. Di solito, quando porta via il cappello, torna.
    | Bussano. Una volta, due. La terza bussata arriva da *dentro* l'armadio.
    @emote nilde !
    nilde g| Quello lo percepisco.
    ademaro f| Quello lo sentono tutti, signorina.
    nilde f| Prendi la lanterna.`);
  await C.card('La banda dei fantasmi', ['Finale: La minestra si attacca', 'Finale: Tutte le volte', 'Finale: Un bottone'][r], 4600); chiudi('fantasmi'); set('finita'); S.obj = ''; C.save(); await C.fade(1, 900); C.theEnd();
}

// ================================================================ Dialoghi al riposo
CHATS.push(
  { id: 'rBecchino', storia: 'fantasmi', t: 'Nove anni di mestiere', who: ['nilde'], bond: 'dittaR', if: () => F('aperto'), txt: `nilde n| Perché hai smesso di fare il becchino?
ademaro n| Mi ringraziavano.
nilde n| Chi, i parenti?
ademaro n| No.` },
  { id: 'rQuadra', storia: 'fantasmi', t: 'I conti che non tornano', who: ['pellegrino'], bond: 'quadraR', if: () => F('aperto') && !F('ercole'), txt: `ademaro n| Lei dove abita, signor contabile?
pellegrino n| Che domande. Esco dall'ufficio e... poi è mattina, e sono in ufficio.
ademaro n| Capita anche a me.
pellegrino f| È il lavoro.` },
  { id: 'rLitigio', storia: 'fantasmi', t: 'Un parere', who: ['nilde', 'pellegrino'], bond: 'famigliaR', if: () => F('confessione') && !F('ercole'), txt: `pellegrino t| Ademaro. Secondo lei la signorina ce l'ha con me?
ademaro n| No. Perché?
pellegrino t| Le ho fatto gli auguri, a marzo. Ha spento le candeline da sola.
nilde n| Ademaro? Perché mi guardi così?
ademaro n| Quando è il suo compleanno, signorina?
nilde s| A marzo. Perché?` },
);
