// La regina ha tre battute: dialoghi, atti e intervalli. ATTENZIONE: contiene la trama di questa storia.
// La novità è la recita: battute da improvvisare davanti a tre pubblici diversi, e tre minuti a intervallo da dividere fra macchine e domande.
import { S, addMember, healAll } from '../state.js';
import { D, F, set, turns } from './story.js';
import { CHATS } from './chats.js';
import { chiudi, storia } from './storie.js';
import { recita as bis } from './bis.js';
import { GUSTI, mostra, nascondi, reagisce } from '../platea.js';

export const PALCHI26 = {};
const palco = (C, id) => PALCHI26[id](C);
export const NOMI26 = { ginepraSp: 'Ginepra', taddeoSp: 'Taddeo', lapoSp: 'Lapo', fiammettaSp: 'Fiammetta', celsoSp: 'Celso', berengariaSp: 'Berengaria', ursinoSp: 'Il ciambellano Ursino', ducaSp: 'Il duca Ruggero', ludovicaSp: 'Ludovica Sferza', arrigoSp: 'Arrigo', guardiaSp: 'Guardia' };
export const MINUTI = 3;
// Le macchine: si preparano dietro le quinte e danno una battuta in più nell'atto giusto
export const MACCHINE = {
  tuono: { n: 'La lamiera del tuono', atto: 1, d: 'Una lastra di latta appesa. Oliata e tesa, fa un tuono vero.' },
  fumo: { n: 'Il mantice del fumo', atto: 1, d: 'Pece, polvere e un mantice. Con il drago è mezza vittoria.' },
  luna: { n: 'La luna di cartone', atto: 2, d: 'Sale con una fune e un argano. Se la fune non è marcia.' },
  cavallo: { n: 'Il cavallo', atto: 2, d: 'Due gambe davanti, due dietro. Vanno messe d\'accordo.' },
  botola: { n: 'La botola', atto: 3, d: 'I cardini sono di prima della guerra. Quale, non si sa.' },
};
export const INDIZI = {
  locandina: { n: 'La locandina', d: 'Vent\'anni fa la compagnia ha già recitato in questo castello. Il nome del primo attore è stato grattato via.' },
  copione: { n: 'L\'ultima pagina', d: 'Il copione finisce prima della fine. La mano che lo ha scritto è la stessa dei cartoncini d\'invito del Duca.' },
  baule: { n: 'La coperta nel baule', d: 'Ginepra è stata trovata in un baule di costumi, dentro una coperta. Sulla coperta c\'è un airone ricamato: lo stemma dei Montairone.' },
  ritratto: { n: 'Il ritratto', d: 'Nel quadro il duca Ruggero ha gli occhi grigi. L\'uomo nel palco li ha scuri.' },
  paggio: { n: 'Lo specchio del Duca', d: 'Arrigo dice che ogni mattina il Duca prova la faccia da Duca allo specchio. E che non volta mai le spalle a nessuno.' },
};
export const indizi = () => Object.keys(INDIZI).filter(k => F('in_' + k)), pronte = () => Object.keys(MACCHINE).filter(k => F('pr_' + k));
export const pub = () => S.flags.pub ||= { l: 3, p: 3, d: 3 };
export const atto = () => S.flags.atto || 0, minuti = () => S.flags.minSp ?? MINUTI;
const SOTTO = ['Il sipario si apre fra poco', 'Primo intervallo', 'Secondo intervallo'];
export const metaSp = () => `${SOTTO[atto()]}: ${minuti() === 1 ? 'resta 1 minuto' : minuti() ? `restano ${minuti()} minuti` : 'non c\'è più tempo'}\n${minuti() ? 'Prepara le macchine o cerca risposte. Quando sei pronta, parla con Celso' : 'Parla con Celso per andare in scena'}`;

// ---------------------------------------------------------------- Le battute
// L: [battuta, quanto cambia ogni gusto, che cosa succede, macchina che serve]
export async function improvvisa(C, q, L) {
  mostra(pub()); const V = L.filter(l => !l[3] || F('pr_' + l[3])), i = await C.choose(q, V.map(l => (l[3] ? `[${MACCHINE[l[3]].n}] ` : '') + l[0])), l = V[i];
  if (!/^\(/.test(l[0])) await D(C, `ginepraSp d| ${l[0]}`); if (l[3]) { C.sfx({ tuono: 'quake', fumo: 'wind', luna: 'chest', cavallo: 'passo', botola: 'door' }[l[3]]); S.flags.usate = (S.flags.usate || 0) + 1; }
  reagisce(pub(), l[1]); await D(C, l[2]); return L.indexOf(l);
}
// Uno scontro sul palco: quanto è piaciuto passa alla sala
async function lotta(C, id) { S.flags.plausi = 0; nascondi(); await C.battle(id); const n = S.flags.plausi || 0, v = n >= 100 ? 2 : n >= 60 ? 1 : 0; mostra(pub()); reagisce(pub(), { l: v || -1, p: v }); await D(C, n >= 100 ? `| La sala è in piedi. Nel loggione qualcuno ha perso una scarpa, e la reclama.` : n >= 60 ? `| Un applauso lungo, con qualche fischio buono in mezzo.` : `| Un applauso educato. In fondo, uno chiede l'ora.`); }

// A fine atto passa il cappello: chi si è divertito paga
async function cappello(C) { const q = pub(), n = 6 + 3 * q.l + 2 * q.p; nascondi(); await D(C, `| Arrigo passa con il cappello. ${n >= 60 ? 'Torna con tutt\'e due le mani sotto.' : n >= 35 ? 'Tintinna.' : 'Il cappello pesa più di quello che c\'è dentro.'}`); C.gold(n); }

// ================================================================ L'arrivo
export async function inizio(C) {
  C.music('sogno'); await C.card('La regina ha tre battute', 'Compagnia Bracci. Tragedie, farse e riparazioni.', 3600); await palco(C, 'cortile'); await C.fade(0, 900); C.area('Castel Montairone', 'Due ore prima del sipario');
  await D(C, `| Un carro con quattro ruote, tre buone. Sulla fiancata c'è scritto COMPAGNIA BRACCI. Sotto, più piccolo: «si aggiustano anche sedie».
    taddeoSp f| Signori, un castello! Con il tetto!
    lapoSp n| Padre, è un pubblico di nobili. I nobili non ridono.
    taddeoSp n| Ridono dentro. È più elegante, e ti rovina la serata.
    ginepraSp n| Dove scarico la foresta?
    taddeoSp n| Con garbo. L'ultima volta un abete ha steso il sindaco.
    @wait 400
    | Ginepra scarica la foresta, una torre, il mare, metà di un cavallo. Ha vent'anni e li ha passati tutti sopra, sotto o dietro un palco. Davanti, mai.`);
  C.spawn('ursinoSp', 14, 7, 'down'); await D(C, `@walk ursinoSp 14 10 50
    ursinoSp n| Siete in ritardo di nove minuti. Sono Ursino, ciambellano di Sua Grazia.
    taddeoSp f| Taddeo Bracci! Capocomico, tragico, padre. In quest'ordine.
    ursinoSp n| Sua Grazia non esce da questo castello da vent'anni. Da vent'anni non vuole teatranti. Tre settimane fa ha cambiato idea. Ha chiesto voi, e questo testo. Pagato in anticipo.
    lapoSp s| *In anticipo?*
    taddeoSp n| Non dirlo forte. Si spaventa e torna indietro.
    ursinoSp n| «Il re che non dormiva.» Tre atti. Si recita tutto, come è scritto. E alla fine ve ne andate.`);
  C.spawn('berengariaSp', 7.6, 13.6, 'up'); await D(C, `@walk berengariaSp 9.6 11.6 45
    | Dal carro scende Berengaria, la prima attrice. Guarda le torri. Guarda la finestra illuminata in alto. Le cade un guanto, e non lo raccoglie.
    berengariaSp s| Taddeo. Che posto è questo?
    taddeoSp n| Montairone. Te l'ho detto a pranzo.
    berengariaSp a| A pranzo hai detto «una cosetta in collina».
    ginepraSp n| Ci avete già recitato?
    taddeoSp n| Mai.
    berengariaSp n| Mai.
    @wait 600
    | Lo hanno detto insieme. Ginepra lavora in teatro da abbastanza tempo per riconoscere una battuta provata.`);
  await C.fade(1, 700); C.music('teatro'); await palco(C, 'quinte'); await C.fade(0, 700);
  await D(C, `| Un'ora dopo, dietro le quinte. Manca poco al sipario.
    fiammettaSp a| Non c'è! Ho guardato nel camerino, nel carro, dentro il cavallo. Tutt'e due le metà!
    lapoSp s| Una prima attrice non sparisce. Fa sparire gli altri.
    fiammettaSp t| Il vestito è lì. Le scarpe sono lì. Lei no.
    taddeoSp t| È finita. Ho già speso l'anticipo.
    lapoSp a| In *che cosa*?
    taddeoSp n| Nell'anticipo di prima.
    @wait 500
    celsoSp n| S-s-si può t-tagliare la r-regina?
    taddeoSp n| È la moglie del re, Celso. È nel titolo.
    celsoSp n| N-no, n-nel titolo c'è s-solo il re.
    | Celso è il suggeritore. Balbetta sempre, tranne quando suggerisce.
    @wait 400
    fiammettaSp n| Una c'è, che sa la parte.
    @tutti up
    | Si girano tutti verso Ginepra. Ginepra si gira a guardare chi ha dietro. Dietro c'è un abete.
    ginepraSp s| Io sto *sotto*. Io tiro le corde!
    taddeoSp n| Quante battute ha la regina?
    celsoSp n| T-tre.
    ginepraSp n| ...Tre?
    | Celso apre il copione. La parte della regina sono tre righe, e dicono tutte la stessa cosa: «(La regina risponde.)»
    ginepraSp s| E che cosa risponde?
    celsoSp n| N-non c'è s-scritto. Da n-nessuna parte. È il t-testo più strano che ho s-suggerito.
    taddeoSp d| Quindi non puoi sbagliare! Figlia mia, è la parte che ho sognato tutta la vita.
    fiammettaSp f| Vieni qui, che ti stringo il vestito. Berengaria ha le spalle. Tu hai i gomiti.`);
  addMember('taddeoSp', 8); addMember('lapoSp', 8); healAll(); set('vestitaSp'); C.sfx('join');
  await D(C, `fiammettaSp n| Ascoltami bene. Là fuori ci sono tre pubblici, non uno.
    | Il loggione è in alto e ha pagato con le mele: vuole ridere e vedere volare le cose. La platea è seduta davanti e vuole belle frasi. E poi c'è il palco del Duca, che non applaude da vent'anni.
    ginepraSp n| E a lui che cosa piace?
    fiammettaSp n| Chi lo sa. Di solito, a chi non applaude, piace la verità.
    taddeoSp n| Hai qualche minuto. Le macchine le conosci solo tu: prepara quello che puoi. Non farai in tempo a fare tutto. A teatro non si fa mai in tempo.`);
  S.flags.atto = 0; S.flags.minSp = MINUTI; pub(); set('recitaSp');
}

// ================================================================ Dietro le quinte
const tempo = async (C, n) => { S.flags.minSp = Math.max(0, minuti() - n); C.sfx('bell'); C.obj(metaSp()); };
const PRONTA = {
  tuono: `| Ginepra stringe due bulloni e dà un colpo di prova. In sala, qualcuno chiude l'ombrello che non aveva aperto.
    taddeoSp s| Piove?
    ginepraSp f| Quando dico io.`,
  fumo: `| Pece nella padella, un pizzico di polvere, il mantice. Ginepra tossisce, starnutisce, è soddisfatta.
    lapoSp n| È velenoso?
    ginepraSp n| Solo per chi respira.`,
  luna: `| La fune era marcia per metà. Ginepra taglia, annoda, prova. La luna sale, dondola, resta su.
    fiammettaSp f| L'ho dipinta io, quella luna. Il viso è di uno che conoscevo.
    ginepraSp n| Ha gli occhi storti.
    fiammettaSp n| Anche lui.`,
  cavallo: `| Le due metà del cavallo non si parlano da Pasqua. Ginepra le fa sedere, versa da bere, e conta: «Destro, sinistro».
    | Dopo un minuto il cavallo cammina. Dopo due, è commosso.`,
  botola: `| Grasso di candela sui cardini, due colpi di martello. La botola si apre senza un sospiro.
    | Ginepra ci passa la mano. Sul bordo il legno è consumato: qualcuno la usa. Spesso. Dall'interno.`,
};
export const prepara = k => async C => {
  const m = MACCHINE[k]; if (F('pr_' + k)) return D(C, `| ${m.n}: tutto pronto. ${atto() >= m.atto ? 'Ha già fatto la sua parte.' : `Servirà nell'atto ${['', 'primo', 'secondo', 'terzo'][m.atto]}.`}`);
  if (atto() >= m.atto) return D(C, `| ${m.n}. ${m.d} Ormai è tardi: il suo atto è passato.`); if (!minuti()) return D(C, `| Non c'è più tempo. Celso sta già facendo segno.`);
  if (await C.choose(`${m.n}. ${m.d} Serve nell'atto ${['', 'primo', 'secondo', 'terzo'][m.atto]}. Vuoi prepararla? (1 minuto)`, ['Prepararla', 'Lasciar stare'])) return; set('pr_' + k); await D(C, PRONTA[k]); await tempo(C, 1);
};
const SCOPRE = {
  locandina: `| Sotto cinque strati di manifesti ce n'è uno vecchio. «COMPAGNIA BRACCI a Castel Montairone. Una sera sola.» La data è di vent'anni fa.
    ginepraSp s| «Mai», eh?
    | «Taddeo Bracci. Berengaria Lodi. Fiammetta Corsi, costumi. E il primo attore...» Il nome è stato grattato via con un'unghia. Resta una O.`,
  copione: `| Il copione, sul leggio di Celso. Ginepra va all'ultima pagina. «Atto terzo, scena ultima. Il re si toglie la corona e dice alla regina:» Poi niente. Il foglio finisce lì.
    celsoSp n| È s-sempre stato c-così. Ho s-scritto per chiedere la f-fine. M-mi hanno risposto: «La regina sa che cosa dire».
    | Accanto al leggio c'è il cartoncino d'invito, firmato dal Duca. La stessa mano. La stessa erre che inciampa.
    ginepraSp s| Celso. Questa commedia l'ha scritta *lui*.`,
  baule: `| Il baule dei costumi numero sette. Fiammetta ci tiene una coperta che non presta a nessuno.
    fiammettaSp n| È tua. Eri lì dentro. Una sera apro per prendere un mantello, e il mantello piange.
    ginepraSp n| Lo so. Lo racconti a ogni Natale.
    fiammettaSp t| Non racconto mai dove.
    @wait 600
    | È di lana buona. In un angolo c'è un uccello ricamato, con una zampa sola. Un airone. Ce n'è uno anche sopra il portone del castello.`,
  ritratto: `| «Ruggero, settimo duca di Montairone, il giorno delle nozze.» Un uomo alto, con gli occhi grigi come l'acqua fredda. Accanto, una donna molto giovane.
    | In basso il pittore ha aggiunto una data. E poco sotto, in piccolo: «Ella morì l'anno seguente, nel dare alla luce».
    ginepraSp n| Nel dare alla luce *chi*?
    | Ginepra guarda ancora gli occhi. Poi si sporge verso la sala, dal corridoio. Il Duca è nel suo palco, sotto una candela. Li ha scuri.`,
  paggio: `arrigoSp n| Io lo so, un segreto del Duca. Però me lo hanno detto solo con gli occhi, quindi non è una promessa.
    ginepraSp f| No, non vale.
    arrigoSp n| La mattina, quando gli porto l'acqua, è davanti allo specchio e fa la faccia. Prima quella arrabbiata. Poi quella triste. Poi quella da Duca, che è le altre due insieme.
    ginepraSp s| La *prova*?
    arrigoSp n| Finché non viene. E non ti volta mai le spalle. Mai mai. Se deve uscire, esce all'indietro.
    | Ginepra conosce un solo mestiere in cui si esce così.`,
};
export const cerca = k => async C => {
  if (F('in_' + k)) return D(C, `| ${INDIZI[k].d}`); if (!minuti()) return D(C, `| Non c'è più tempo. Celso sta già facendo segno.`);
  if (await C.choose({ locandina: 'Un muro di vecchi manifesti, uno sopra l\'altro. Vuoi vedere che cosa c\'è sotto? (1 minuto)', copione: 'Il copione è sul leggio. Vuoi leggere come finisce? (1 minuto)', baule: 'Il baule numero sette, quello di Fiammetta. Vuoi aprirlo? (1 minuto)', ritratto: 'Un grande ritratto, coperto a metà da una tenda. Vuoi guardarlo bene? (1 minuto)', paggio: 'Il paggio ti fissa. Ha tutta l\'aria di sapere qualcosa. Vuoi ascoltarlo? (1 minuto)' }[k], ['Sì', 'Non adesso'])) return;
  set('in_' + k); await D(C, SCOPRE[k]); C.sfx('chest'); await tempo(C, 1);
};
const senza = (a, b, c) => C => D(C, [a, b, c][atto()]);
export const PARLA = {
  fiammettaSp: senza(`fiammettaSp n| Se ti dimentichi tutto, guarda in alto e respira. La gente crede che sia arte.`, `fiammettaSp f| Una macchia di fumo, due bottoni persi. Per un primo atto è un trionfo.`, `fiammettaSp t| Vent'anni che ti cucio addosso le cose, e quella più importante non ho mai saputo dove attaccarla.`),
  lapoSp: senza(`lapoSp n| Io prima di entrare vomito. Lo dico perché tu non ti preoccupi: è tecnica.`, `lapoSp f| Hai sentito il loggione? Hanno gridato il mio nome. Quasi. Hanno gridato «Lupo».`, `lapoSp n| Se svengo, continuate. Farò finta che fosse previsto.`),
  taddeoSp: senza(`taddeoSp n| Mio padre diceva: il pubblico è un orso. Se hai paura ti mangia, se balli ti paga. Lui l'ha mangiato un orso, ma non c'entra.`, `taddeoSp f| Il Duca ha mosso le labbra! Lo hai visto? Diceva le battute con me! Dev'essere un vero appassionato.`, `taddeoSp t| Gli avevo detto: «Ci vediamo al carro, alle sei». L'ho aspettato fino a mezzogiorno.`),
  berengariaSp: turns('spBer', `berengariaSp n| La schiena dritta. Il mento giù. E non guardare i piedi: ci sono, te lo garantisco io.`, `berengariaSp n| Quel vestito mi stava meglio. ...A te sta *giusto*. È diverso.`),
  arrigoSp: turns('spArr', `arrigoSp f| Io applaudo sempre, così sono sicuro.`, `arrigoSp n| Il drago è vero? Non me lo dire. Dimmelo dopo.`),
  ludovicaSp: turns('spLud', `ludovicaSp n| Scrivo per la «Gazzetta». Otto righe a spettacolo. Tre bastano a chiudere un teatro.`, `ludovicaSp n| Lei è quella nuova? Ha detto una battuta guardando in faccia la gente. Non lo fa più nessuno. È molto maleducato. Continui.`),
};
export const COSE26 = {
  truccoSp: `| Lo specchio di Berengaria. Il trucco è aperto, il piumino è caduto. Chi è uscito di qui non ha chiuso niente.`,
  abetiSp: `| La foresta. Sono quattro abeti, ma Ginepra sa metterli in modo che sembrino undici.`,
  gabbiaSp: () => F('liberaSp') ? `| La cella dei costumi vecchi. La porta è ancora per terra.` : `| Una porta di sbarre.`,
  legnoSp: `| Una gigantesca figura di legno, coperta di polvere: un re seduto, con le braccia a pulegge. È una macchina di scena di altri tempi. Le corde sono nuove.`,
  spadeSp: () => atto() < 2 ? `| Le spade di scena. Latta, legno, una vera forchetta. Il manico di una è più freddo delle altre.` : `| Le spade di scena. Adesso Ginepra le ha piegate tutte sul ginocchio, una per una. Per sicurezza.`,
};

// ================================================================ Atto primo
export async function primo(C) {
  C.music('teatro'); await palco(C, 'atto1'); C.sfx('bell'); await C.card('Atto primo', 'Il re sente dei passi.', 2600); await C.fade(0, 900);
  await D(C, `| Il sipario si apre. La luce delle candele sale dal basso, e dietro la luce non si vede niente. Poi il niente tossisce.
    ginepraSp s| (Sono tantissimi.)
    | Nella buca, Celso alza un dito. Quando legge, la voce gli esce liscia come l'olio.
    celsoSp n| «Entra il re. È notte, ma lui no.»
    taddeoSp d| Tre notti! Tre notti che non dormo! Il cuscino sa il mio nome, e me lo dice all'orecchio!
    lapoSp n| Sire, forse è il gatto.
    taddeoSp a| Io *non ho* un gatto!
    lapoSp n| Allora, sire, il problema è più grave.
    | Una risata, in alto. Una sola, ma buona.
    taddeoSp n| Zitti! Dei passi, sopra la mia testa. Regina! Tu che mi dormi accanto. Chi cammina, di notte, nella mia casa?
    celsoSp n| «(La regina risponde.)»`);
  await improvvisa(C, 'Chi cammina, di notte, nella mia casa?', [
    ['Siete voi, sire. Vi alzate e vi cercate.', { p: 1, d: 2, l: -1 }, `| La platea fa «ah». Nel palco del Duca, una mano si ferma a metà del bracciolo.`],
    ['È il fornaio, sire. L\'unico, in questo castello, che lavora.', { l: 2, p: -1 }, `| Il loggione esplode. In platea un conte guarda il suo fornaio, e il fornaio guarda in alto.`],
    ['Sono i giorni, sire. Passano anche se nessuno li guarda.', { p: 2, l: -1 }, `| Un fazzoletto, in terza fila. Poi due.`],
    ['Il cielo, sire! E ha perso la pazienza!', { l: 2, p: 1, d: 1 }, `| Ginepra allunga un piede dietro la quinta e tira la corda. Il tuono fa tremare i lampadari. Una signora abbraccia uno sconosciuto. Lo sconosciuto non si oppone.`, 'tuono'],
  ]);
  await D(C, `taddeoSp d| Bella risposta! E terribile! Guardie! Chi osa...
    @shake 2
    celsoSp n| «Entra il drago. Il drago è un dubbio del re.»
    lapoSp n| (Ma chi le scrive, queste didascalie?)`);
  C.spawn('dragoSp', 6.4, 7.4, 'right', { cre: 'dragoSp', id: 'dragoS', solid: 0 }); await D(C, F('pr_fumo') ? `| Il mantice soffia. Dal fumo escono due occhi, una lingua rossa e otto stivali. Il loggione urla di gioia.` : `| Dalla quinta esce un drago di cartapesta. Ha otto stivali, di quattro misure diverse.`);
  if (F('pr_fumo')) { S.flags.usate = (S.flags.usate || 0) + 1; reagisce(pub(), { l: 2, d: 1 }); }
  await D(C, `ginepraSp n| (Piano, là dentro. Fate finta.)
    | (Dal drago, sottovoce: «Quanto finta?»)
    ginepraSp n| (Abbastanza da essere pagati.)`);
  await lotta(C, F('pr_fumo') ? 'dragoFumoSp' : 'dragoSp'); C.remove('dragoS');
  await D(C, `| Il drago muore a lungo, una metà per volta.
    taddeoSp n| Il dubbio è morto. E io sono ancora sveglio. Regina... da quanto tempo non dormo?
    | Taddeo prende fiato per la battuta dopo. E Ginepra, che guarda dritto davanti a sé per non guardare i piedi, vede il palco del Duca.
    @wait 500
    | Il Duca muove le labbra. Sta dicendo la battuta del re. La sta dicendo *prima* di Taddeo.
    celsoSp n| «(La regina risponde.)»`);
  await improvvisa(C, 'Da quanto tempo non dormo?', [
    ['Da quando vi hanno messo la corona.', { p: 1, d: 2, l: -1 }, `| Un silenzio diverso dagli altri. Nel palco, il ciambellano si china a dire qualcosa. Il Duca non lo ascolta.`],
    ['Da martedì. Si sente anche da qui.', { l: 2, p: -1 }, `| Risata piena. Qualcuno nel loggione si annusa, per solidarietà.`],
    ['Da tanto che il sonno ha smesso di aspettarvi, e si è sposato.', { l: 1, p: 1 }, `| La platea sorride. In galleria una donna dà una gomitata al marito che dorme.`],
  ]);
  await D(C, `taddeoSp d| Allora veglierò! E chi veglia, prima o poi, *vede*!
    @sfx bell
    | Sipario. Un applauso vero. Ginepra resta ferma con le braccia aperte finché Lapo la trascina via.`);
  await cappello(C); S.flags.atto = 1; S.flags.minSp = MINUTI; healAll(); await palco(C, 'intervallo1'); C.music('villaggio'); await C.fade(0, 500);
  await D(C, `taddeoSp r| Li hai sentiti? Li hai *sentiti*? Una battuta sul fornaio e mi compro un cappello!
    ginepraSp n| Taddeo. Il Duca sa il testo a memoria.
    taddeoSp n| Un ammiratore!
    ginepraSp n| Lo sa meglio di te.
    taddeoSp n| ...Quello non è difficile.`);
  C.spawn('ludovicaSp', 13, 13.4, 'up'); await D(C, `@walk ludovicaSp 13 10.4 55
    ludovicaSp n| Permesso. Ludovica Sferza, «Gazzetta dei due colli». Cerco la signora Lodi.
    lapoSp s| (La Sferza! Quella che ha chiuso il teatro di Pratolungo con un aggettivo!)
    ludovicaSp n| Vent'anni fa ero in questa sala. Avevo diciott'anni e il primo taccuino. Recitavate qui, voi quattro e un giovanotto con la voce di velluto. Il giorno dopo, il Duca ha chiuso le porte. Non ho mai saputo perché.
    fiammettaSp n| Si sbaglia, signora.
    ludovicaSp n| Mi sbaglio solo sui tenori.
    @wait 500
    | Lo sguardo passa su Taddeo, su Fiammetta, su Ginepra. Poi scrive una parola, una sola, e se ne va a comprare le mandorle.
    ginepraSp n| Chi era il giovanotto?
    taddeoSp n| Nessuno. Mancano pochi minuti. Il cavallo zoppica.`);
}

// ================================================================ Atto secondo
export async function secondo(C) {
  C.music('teatro'); await palco(C, 'atto2'); C.sfx('bell'); await C.card('Atto secondo', 'Di notte il re si toglie la faccia.', 2600); await C.fade(0, 900); mostra(pub());
  if (F('pr_luna')) { S.flags.usate = (S.flags.usate || 0) + 1; C.prop('lunaSp', 17, 5.2); reagisce(pub(), { p: 2, l: 1 }); await D(C, `| La luna sale, piano, dondolando. Ha gli occhi storti. Tutta la sala trattiene il fiato per lei.`); }
  else await D(C, `| Nel copione c'è scritto «sorge la luna». Lapo attraversa il palco con una candela, dicendo «luna». Il pubblico lo accetta.`);
  nascondi(); await bis(C); mostra(pub());
  await D(C, `celsoSp n| «La camera del re. Il re crede di essere solo.»
    taddeoSp n| Tutti mi guardano, di giorno. Guardano la corona, il mantello, il naso. Nessuno ha mai chiesto: «Lì dentro, chi c'è?»
    | Si passa una mano sul viso, come per sfilarselo.
    taddeoSp n| Regina. Se una notte mi togliessi la faccia, e sotto ce ne fosse un'altra... tu, mi riconosceresti?
    @wait 400
    | Nel palco, il ciambellano Ursino si è alzato in piedi.
    celsoSp n| «(La regina risponde.)»`);
  await improvvisa(C, 'Se mi togliessi la faccia, mi riconosceresti?', [
    ['Dalla voce. La faccia si presta, la voce no.', { p: 1, d: 3, l: -1 }, `| Nel palco del Duca cade un bicchiere. Nessuno lo raccoglie.`],
    ['Dai piedi, sire. Sono vent\'anni che me li mettete addosso, gelati.', { l: 2, p: 1, d: -1 }, `| Il loggione batte i piedi, appunto. Una coppia di anziani si guarda e non dice niente.`],
    ['Non subito. Ma mi siederei accanto a voi finché non torna.', { p: 2, d: 1, l: -1 }, `| Terza fila: fazzoletti finiti. Passano alle maniche.`],
    ['Chiediamolo a lui, sire. Lui non mente mai.', { l: 3, p: 1, d: -1 }, `| Entra il cavallo. Si ferma. Guarda il re. La metà davanti fa sì con la testa. La metà di dietro, no. Il teatro viene giù.`, 'cavallo'],
  ]);
  await D(C, `taddeoSp d| E allora che vengano! Vengano pure, i congiurati!
    celsoSp n| «Entrano due congiurati, mascherati. Fingono male.»`);
  C.spawn('congiuratoSp', 5.4, 7, 'right', { id: 'cg1' }); C.spawn('congiuratoSp', 5.4, 9, 'right', { id: 'cg2' }); await D(C, `lapoSp n| (Ma i congiurati non li fanno Gino e Pino?)
    ginepraSp n| (Gino e Pino sono nel cavallo.)
    lapoSp s| (E allora questi chi...)
    @sfx slash
    @shake 2
    | Un colpo. Lapo para, come alle prove. La sua spada di latta cade in due pezzi. Dalla manica gli scende un filo rosso.
    lapoSp s| (Ginepra. È *vera*. La sua è vera!)
    | Mille occhi. Nessuno ha capito. Se si fermano adesso, quei due sono in mezzo alla gente, con una lama in mano.
    ginepraSp d| (Allora non ci fermiamo.)`);
  C.music('lama'); await lotta(C, 'congiuraSp'); C.remove('cg1'); C.remove('cg2'); C.music('ninna');
  await D(C, `| Le due maschere scappano fra le quinte. La sala applaude in piedi la scena di spada più bella che abbia mai visto.
    lapoSp t| Muoio.
    taddeoSp n| (Non è nel copione!)
    lapoSp t| (Non sto recitando!)
    | Lapo si siede per terra, bianco come il fondale. La gente aspetta. La regina non ha battute, qui.`);
  await improvvisa(C, 'Lapo è ferito, e tutti stanno guardando. Che cosa fa la regina?', [
    ['Alzati, cavaliere. Hai ancora metà della paga da prendere.', { l: 2, p: -1 }, `| Risata, applauso. Lapo si alza davvero. Per la paga, si alza sempre.
      lapoSp n| (Quale metà?)`],
    ['(Strappare l\'orlo del vestito e fasciargli il braccio, in silenzio)', { p: 3, d: 1 }, `| La stoffa si strappa. È l'unico rumore in tutta la sala. Ginepra fascia come fascia le corde: stretto, due giri, un nodo.
      | Dietro la quinta Fiammetta piange per il braccio. Un po' anche per il vestito.`],
    ['Basta. Chi ha armato queste mani? Lo chiedo a voi, lassù.', { p: -1, d: 4 }, `| Guarda dritto nel palco. Non è una battuta, e lo capisce solo chi deve.`],
  ]);
  await D(C, `@wait 600
    ducaSp a| Basta così.
    | La voce arriva dal palco. Bassa, tonda, senza sforzo. Arriva fino all'ultima fila. È in piedi, di tre quarti, con la luce sul viso.
    ducaSp n| Il re... congeda la corte. E chiede perdono al cavaliere.
    @wait 500
    | La sala crede che faccia parte dello spettacolo. Applaude il suo Duca. E lui, per un attimo, un attimo solo, piega la testa. Come chi ringrazia.
    @sfx bell`);
  await cappello(C); S.flags.atto = 2; S.flags.minSp = MINUTI; healAll(); await sotto(C);
}

// ================================================================ Il secondo intervallo: sotto il palco
async function sotto(C) {
  C.music('memoria'); await palco(C, 'intervallo2'); await C.fade(0, 500);
  await D(C, `fiammettaSp n| È un graffio.
    lapoSp t| È un graffio *profondo*.
    fiammettaSp n| È un graffio con molta immaginazione.
    | Ginepra raccoglie la spada persa dal congiurato. Sull'elsa c'è un airone.
    ginepraSp a| Viene dall'armeria del castello. Qualcuno, qui, voleva fermare lo spettacolo.
    taddeoSp n| Critici?
    @sfx knock
    @wait 500
    @sfx knock
    @wait 500
    @sfx knock
    | Tre colpi, da sotto le assi. A teatro, tre colpi vogliono dire: si comincia.
    ginepraSp s| È il segnale di Berengaria. Batte così quando il camerino è freddo.`);
  await C.fade(1, 500); C.music('miniera'); await palco(C, 'sotto'); await C.fade(0, 500);
  await D(C, `| Sotto il palco c'è un altro mondo: pali, corde, polvere, e in fondo una luce. Due guardie. Dietro di loro, una porta di sbarre.
    berengariaSp a| ...e la *zuppa* era fredda! In trent'anni di carriera non sono mai stata rapita così male!
    guardiaSp n| Signora, per favore. Di sopra recitano.
    ginepraSp d| Anche di sotto.`);
  await C.battle('sottoSp'); C.sfx('smash'); set('liberaSp'); await palco(C, 'liberata'); C.music('memoria'); await C.fade(0, 400);
  await D(C, `| La porta cade. Berengaria esce come da un camerino.
    berengariaSp n| Chi ha il mio vestito?
    ginepraSp n| Io.
    berengariaSp n| ...Ti tira sulle spalle.
    @wait 500
    taddeoSp n| Chi ti ha chiusa qui?
    berengariaSp n| Il ciambellano. Appena sono scesa dal carro ha capito che potevo riconoscerlo.
    lapoSp n| Riconoscere chi?
    @wait 800
    berengariaSp t| Taddeo. Hai visto come ha ringraziato?
    taddeoSp c| ...La testa un po' a sinistra. La mano sul cuore, ma bassa.
    berengariaSp t| Gliel'ho insegnato io.
    @music triste
    | Vent'anni fa la compagnia Bracci aveva un primo attore. Si chiamava Orlando Fedi. Recitò qui, una sera sola. All'alba non venne al carro. Lasciò un biglietto: «Resto. Non cercatemi».
    berengariaSp a| Mio marito. Ho pensato a un'altra donna, a un debito, a una cantina. Non ho pensato a un *ducato*.
    ginepraSp s| Quell'uomo, lassù... è un attore.
    taddeoSp n| È il migliore che io abbia mai visto. Sono vent'anni che è in scena.
    @wait 700
    ginepraSp n| E il Duca vero?
    | Non risponde nessuno.`);
  await D(C, `fiammettaSp t| C'è un'altra cosa. Quella mattina, sul carro, il baule numero sette piangeva.
    berengariaSp n| Fiammetta.
    fiammettaSp t| Glielo devi dire.
    berengariaSp c| ...Credevo che fossi sua. Di Orlando e di chissà chi. Che ti avesse messa nel *mio* baule, il giorno in cui mi lasciava. Per questo ti ho sempre...
    ginepraSp n| Corretto la schiena.
    berengariaSp t| Trattata come un conto da pagare.
    @wait 800
    ginepraSp n| E invece?
    berengariaSp n| E invece non lo so. Lo sa lui.`);
  await C.fade(1, 500); await palco(C, 'ultimo'); C.music('teatro'); await C.fade(0, 500);
  await D(C, `berengariaSp d| Ridammi il vestito. Vado su io.
    @wait 400
    | Allunga la mano verso i lacci. Poi vede il nodo sull'orlo strappato, le mani nere di grasso, il mento alto. Li stringe, invece di scioglierli.
    berengariaSp n| Ha scritto quel testo perché qualcuno gli rispondesse. A me saprebbe mentire. Mi ha sposata.
    berengariaSp n| Vai tu. Schiena dritta. Gli occhi in faccia.
    taddeoSp n| E il finale? Il copione non ce l'ha, il finale!
    ginepraSp d| Lo so. Ho l'ultima battuta.
    lapoSp n| E qual è?
    ginepraSp n| Appena la sento ve lo dico.`);
}

// ================================================================ Atto terzo
const sa = () => indizi().length >= 3 && F('in_baule');
export async function terzo(C) {
  C.music('teatro'); await palco(C, 'atto3'); C.sfx('bell'); await C.card('Atto terzo', 'La regina sa che cosa dire.', 2600); await C.fade(0, 900); mostra(pub());
  await D(C, `| La sala del trono. Il trono è una sedia da cucina con le ali. Ginepra è sola in mezzo al palco. Celso alza il dito.
    celsoSp n| «Entra il re.»
    | Taddeo sta per entrare. Una mano gli si posa sulla spalla.
    @wait 700`);
  C.spawn('ducaSp', 20.4, 8, 'left'); C.remove('ducaPalco'); await D(C, `ducaSp n| (Le dispiace, collega? Il re lo faccio io.)
    @walk ducaSp 14.6 8 34
    | Il Duca di Montairone attraversa la scena. In sala si alzano tutti, poi si siedono, poi non sanno. Nel palco, Ursino è rimasto solo.
    @music memoria
    ducaSp n| Regina. Stanotte vi racconto perché non dormo.
    ducaSp n| Una sera, in questa casa, venne una compagnia di comici. Dopo lo spettacolo il re volle congratularsi con il primo attore. Aveva bevuto. Aveva una scala da scendere. Ne fece metà.
    @wait 700
    | Nessuno respira.
    ducaSp t| Il ciambellano guardò il re per terra. Guardò il comico: stessa statura, stesso naso. Disse: «Domani i cugini del re saranno qui con gli eserciti. Avete mai fatto la parte di un duca?»
    ducaSp n| «Per una settimana», disse. Poi il pubblico... non se n'è mai andato.
    ginepraSp n| E i comici?
    ducaSp n| Partirono all'alba, salvi. Era il patto. Io guardai il carro da quella finestra finché diventò piccolo. Avevo una battuta, per mia moglie. Non l'ho detta.
    @wait 500
    | Dietro la quinta, Berengaria si è messa una mano sulla bocca. Mille persone piangono per un re di fantasia.
    ducaSp n| Ora ditemi, regina. Io che cosa sono? Un ladro o una guardia?`);
  const r = await improvvisa(C, 'Un ladro o una guardia?', [
    ['Un uomo che ha tenuto su il tetto. Con la faccia di un altro.', { p: 2, d: 2 }, `ducaSp t| ...Pesa, sapete.
      ginepraSp n| Lo so. Io le scene le porto a mano.`],
    ['Un attore, sire. E avete saltato tutti gli intervalli.', { l: 2, d: 1 }, `| Una risata bagnata di lacrime. Il Duca ride. Ha una risata giovane, e non la usava da un pezzo.`],
    ['Tutti e due. Chiedete a chi vi ha aspettato al carro.', { p: 1, d: 3 }, `| Il Duca si volta verso la quinta. Vede chi c'è. E per la prima volta in vent'anni dà le spalle al pubblico.`],
    ['Io dico che c\'è un\'altra porta, sire. E che qualcuno la usa da vent\'anni.', { l: 2, p: 1, d: 2 }, `| La botola si apre senza un sospiro. Una scala, una candela, una sedia. Un copione aperto, consumato a forza di leggerlo.
      ducaSp s| Come sapevate...
      ginepraSp n| Il legno. Era liscio. Venivate a stare sotto un palco.
      ducaSp t| ...Era l'unico posto dove non ero nessuno.`, 'botola'],
  ]);
  if (r === 3) set('botolaSpiega'); await D(C, `ursinoSp a| *Basta!*
    | Ursino è in piedi nel palco. La sala si gira. Lui apre la bocca. Se dice «è tutto falso», è commedia. Se dice «è tutto vero», è finita.
    ducaSp n| Prego, ciambellano. È la vostra battuta.
    @wait 900
    ursinoSp n| ...Il testo prevede una macchina, mi pare.
    @sfx door
    @wait 500
    @shake 5
    | Sotto le assi qualcosa si mette in moto. Pulegge. Corde nuove. Il fondale si gonfia, si strappa. Dietro c'è un re di legno, alto come una casa.`);
  C.music('boss'); await C.fade(1, 300); nascondi(); await C.battle(F('pr_botola') ? 'reBotolaSp' : 'reSp'); await palco(C, 'fineTerzo'); C.music('memoria'); await C.fade(0, 700); mostra(pub()); reagisce(pub(), { l: 3, p: 1 });
  await D(C, `| Il re di legno si siede, scricchiola, e non si alza più. Silenzio. Poi un boato. È il finale più costoso che si sia mai visto in collina.
    | Solo in sei sanno che non era un finale. Celso sfoglia l'ultima pagina. È bianca.
    @wait 700
    celsoSp n| Io... non ho più niente da suggerire.
    | Lo ha detto senza inciampare.
    ducaSp n| Il re si toglie la corona, e dice alla regina: «Sono stanco. Che cosa devo fare?»
    | Gliela porge. È di latta. Lui, invece, è serio.${sa() ? `
    @wait 600
    | Ginepra pensa a una coperta con un airone. A un quadro: «nel dare alla luce». Al baule numero sette, partito all'alba dalla stessa porta. C'è una terza risposta, e nessuno in quella sala la conosce. Nemmeno lui.` : ''}`);
  const L = ['Toglietevi anche la faccia. Avete recitato abbastanza.', 'Dormite. Adesso veglio io.', ...(sa() ? ['Fatemi posto, sire. Credo di essere in ritardo di vent\'anni.'] : [])]; const i = await C.choose('L\'ultima battuta della regina', L);
  await D(C, `ginepraSp d| ${L[i]}`); reagisce(pub(), [{ d: 4, p: 1 }, { p: 3, d: 2 }, { l: 2, p: 1, d: 3 }][i]); await C.wait(500); await finale(C, i);
}

// ================================================================ I finali
const media = () => { const q = pub(); return q.l + q.p + q.d; };
const RECENSIONE = i => {
  const q = pub(), k = Object.keys(GUSTI).sort((a, b) => q[b] - q[a])[0], n = media();
  return `«${[`Il re che non dormiva», a Castel Montairone. Il Duca si è rivelato un attore. Gli attori si sono rivelati testimoni. Io mi sono rivelata una che piange.`, `Il re che non dormiva», a Castel Montairone. Un re si addormenta, e sembra poco. Chi scrive ha pensato a suo padre per tutta la strada di casa.`, `Il re che non dormiva», a Castel Montairone. La regina entra in scena con tre battute ed esce con un ducato. È un finale inverosimile. L'ho visto.`][i]} ${{ l: 'Il loggione ha riso tanto che bisognerà rifare il parapetto.', p: 'La platea ha finito i fazzoletti al secondo atto.', d: 'Chi non applaudiva da vent\'anni si è spellato le mani.' }[k]} ${n >= 34 ? 'La protagonista è al debutto. Non chiedetele come ha fatto: non lo sa, ed è il motivo per cui ci è riuscita.' : n >= 22 ? 'La protagonista è al debutto. Si vede. È un complimento.' : 'La protagonista è al debutto, e ogni tanto si guarda i piedi. Tornerò a vedere se smette.'} L. S.»`;
};
export async function finale(C, i) {
  S.flags.finaleSp = i; nascondi(); C.music('ilaria'); await C.fade(1, 1100);
  if (i === 0) { await palco(C, 'saluti'); await C.fade(0, 800); await D(C, `| L'uomo sul palco si porta le mani alle tempie. Si sfila la parrucca grigia. Si strofina via vent'anni di cipria. Sotto ce n'è un altro, più stanco e più giovane.
    ducaSp n| Orlando Fedi. Primo attore. Chiedo scusa per il ritardo.
    @wait 900
    | Nessuno applaude. È la cosa più rispettosa che un pubblico possa fare. Poi, dal loggione, una voce: «Il ponte nuovo, l'hai fatto tu?»
    ducaSp n| ...Sì.
    | «E la legge sul pane?» «Anche.» La voce ci pensa. «Allora, bravo.» E allora sì, viene giù il soffitto.
    ursinoSp n| Un ducato senza duca se lo mangiano i vicini. Ho dato a questa gente vent'anni di pace, con un comico e un timbro. Mi si dica quale duca vero ha fatto di meglio.
    @wait 500
    | Nessuno glielo dice. Il giorno dopo il consiglio della città si riunisce per la prima volta. Litiga fino a notte. È bellissimo.`); await mattino(C, 0); }
  if (i === 1) { await palco(C, 'saluti'); await C.fade(0, 800); await D(C, `| Il re si siede sul trono di cucina. Ginepra gli toglie la corona e gli mette addosso il mantello, come una coperta. Lui chiude gli occhi.
    ducaSp c| ...Finalmente.
    @wait 900
    | Sipario. Mille persone escono in punta di piedi, per non svegliare un re finto.
    ursinoSp n| Nessuno ha capito.
    ginepraSp n| Hanno capito tutti. Solo che non lo sanno.
    ursinoSp n| E adesso?
    ginepraSp d| Adesso il Duca è morto nel sonno. Stanotte. Sereno. Voi convocate un consiglio, uno vero, e gli date le chiavi. Noi abbiamo un baule in più da caricare.
    | Ursino la guarda a lungo. Poi guarda gli occhi. Sono grigi. Li aveva già visti, quegli occhi. Fa un inchino profondo, e non spiega perché.`); await mattino(C, 1); }
  if (i === 2) { await palco(C, 'saluti'); await C.fade(0, 800); await D(C, `| Fiammetta le ha portato la coperta. Ginepra la apre davanti a tutti. L'airone, con una zampa sola.
    ginepraSp n| C'era un re che cadde da una scala. E una regina morta da un mese, nel dare alla luce. Nella commedia non si dice *chi*. È un buco nel testo. Io aggiusto le cose, i buchi li vedo.
    ducaSp s| Cercai la bambina per tutto il castello. Mi dissero che era morta di febbre. Ho recitato anche quel funerale.
    ginepraSp n| Era nel baule numero sette.
    @wait 900
    | Dal palco, una voce bassa.
    ursinoSp n| Era il più foderato.
    @wait 700
    ursinoSp n| I cugini l'avrebbero uccisa prima di sera. Non avevo una balia, né un esercito. Avevo un carro che partiva. ...Sono vent'anni che chiedo ai mercanti notizie di una compagnia che aggiusta le sedie.
    ginepraSp s| E stasera volevate fermarci.
    ursinoSp t| Non avevo capito che la regina eravate *voi*.
    | In sala c'è chi piange e chi chiede al vicino se è compreso nel biglietto.`); await mattino(C, 2); }
  await C.fade(1, 900); C.music('titolo'); await D(C, `| La «Gazzetta dei due colli», in terza pagina. Otto righe.
    | ${RECENSIONE(i)}`); chiudi('recita', i); S.obj = ''; S.flags.finita = 1; C.save(); nascondi(); await C.card(storia('recita').fini[i], 'La regina ha tre battute', 4200); C.theEnd();
}
async function mattino(C, i) {
  await C.fade(1, 900); set('svestitaSp'); await palco(C, 'mattino'); C.music('villaggio'); await C.fade(0, 900); C.area('Castel Montairone', 'La mattina dopo');
  if (i === 0) await D(C, `| Il carro è pronto. Ha quattro ruote buone: la quarta l'ha pagata il loggione.
    taddeoSp n| Ti posso offrire il secondo albero, nella foresta. Il primo sono io.
    ducaSp f| Ha battute?
    taddeoSp n| Fruscia.
    ducaSp n| Accetto.
    @wait 600
    | Berengaria aspetta accanto al carro. Non lo ha ancora guardato.
    berengariaSp n| Alle sei. Avevi detto alle sei.
    ducaSp t| Ho avuto un contrattempo.
    @wait 800
    berengariaSp a| Sei in ritardo di vent'anni, e hai *messo su pancia*.
    | Poi gli sistema il colletto. Lentamente. Come si fa prima di mandare in scena qualcuno.
    @wait 500
    | Ursino arriva fra due guardie. Si ferma davanti a Ginepra e le dà una cosa piegata: una fascia da neonato, con un airone.
    ursinoSp n| Fa coppia con una coperta, credo. Il baule l'ho scelto io. Era il più foderato.
    ginepraSp s| ...Che cosa vuol dire?
    ursinoSp n| Che avete una casa, se piove. Ha una sala con un palco. Nessuno sa farla funzionare.
    @wait 700
    ginepraSp n| (Una casa.)
    | Guarda le torri. Guarda il carro. Poi va a controllare l'argano, perché nessuno lo avrà legato bene.
    ginepraSp f| Si torna in autunno. Quella botola va rifatta.`);
  if (i === 1) await D(C, `| Le campane suonano a lutto per il duca Ruggero. Un signore con il cappello calato piange più forte di tutti.
    ducaSp t| È un funerale bellissimo. C'è anche il fornaio.
    berengariaSp n| Smettila. Ti riconoscono.
    ducaSp n| Ha detto che ero un brav'uomo!
    berengariaSp n| Non ti ha mai avuto in casa.
    @wait 500
    | Gli tiene il braccio, però. Lo tiene come si tiene il cappello quando tira vento.
    taddeoSp f| Orlando! Sai fare un cavallo?
    ducaSp n| Davanti o dietro?
    taddeoSp n| Si comincia da dietro.
    @wait 600
    | Quando il carro sta per muoversi arriva Arrigo, di corsa, con un pacco.
    arrigoSp n| Lo manda il ciambellano. Ha detto: «Per il freddo». Ha detto anche di non dire che stava piangendo.
    | È una fascia di lana da neonato. Con un airone. Fiammetta guarda la fascia, guarda Ginepra, e apre la bocca.
    ginepraSp n| Che cosa c'è?
    fiammettaSp n| ...Niente. Al prossimo paese ti racconto una storia. È un po' lunga.
    | Ginepra sale a cassetta. Sul portone l'airone di pietra sta su una zampa sola. Sembra uno che aspetta. O uno che saluta.`);
  if (i === 2) await D(C, `| Il carro è pronto. Accanto al portone c'è una ragazza con una chiave enorme e le mani sporche di grasso.
    taddeoSp t| Una duchessa. E io le ho fatto dormire vent'anni con gli abeti.
    ginepraSp f| Si dormiva bene, con gli abeti.
    lapoSp n| Ma adesso chi tira le corde?
    ginepraSp n| Che cosa credi che faccia una duchessa?
    @wait 500
    ursinoSp n| Vostra Grazia, ci sono le lettere dei cugini. E sette leggi da firmare.
    ginepraSp d| Le lettere le fa Celso. Le leggi le leggiamo ad alta voce, in teatro, e se il loggione ride si riscrivono.
    ursinoSp s| ...Non è mai stato fatto.
    ginepraSp n| Neanche il cavallo camminava.
    @wait 600
    | Orlando sale sul carro. Berengaria gli ha tenuto il posto: ha spostato una valigia, che per lei è una dichiarazione.
    ducaSp n| Voi non venite a salutarmi all'indietro?
    ginepraSp n| Quello lo fanno gli attori. Io sto dietro le quinte.
    berengariaSp n| Ginepra.
    @wait 500
    berengariaSp f| La schiena.
    | Ginepra raddrizza la schiena. Il carro parte. Sulla fiancata, sotto «si aggiustano anche sedie», qualcuno ha aggiunto a pennello: «e ducati».`);
}

// ================================================================ Conversazioni
CHATS.push(
  { id: 'spOrso', storia: 'recita', t: 'La paura', who: ['ginepraSp', 'taddeoSp'], bond: 'cambioSp', if: () => F('recitaSp') && atto() < 2, txt: `ginepraSp n| Tu hai mai paura, prima di entrare?
taddeoSp n| Mai. Terrore.
ginepraSp n| E come fai?
taddeoSp n| Entro dal lato sbagliato. Così sono troppo impegnato a vergognarmi.
ginepraSp f| Pensavo che fosse un errore.
taddeoSp f| Lo pensano tutti. Da trentotto anni.` },
  { id: 'spMorte', storia: 'recita', t: 'Come si muore', who: ['ginepraSp', 'lapoSp'], bond: 'presaSp', if: () => atto() >= 1, txt: `lapoSp n| La mia morte dura cinque minuti. Berengaria dice che sono quattro di troppo.
ginepraSp n| Io, da sotto, la aspetto sempre. È quando mangio il panino.
lapoSp t| ...Mangi il panino mentre *muoio*?
ginepraSp n| Il pezzo in cui dici «madre, sei tu?» coincide con il formaggio.
lapoSp f| Allora lo allungo.` },
  { id: 'spPadre', storia: 'recita', t: 'Padre e figlio', who: ['taddeoSp', 'lapoSp'], bond: 'famigliaSp', if: () => atto() >= 1, txt: `lapoSp n| Padre. Sono bravo?
taddeoSp n| Sei bello.
lapoSp n| Non ho chiesto quello.
taddeoSp n| Sei... puntuale.
lapoSp t| Padre.
taddeoSp c| Sei più bravo di me alla tua età. Non te l'ho detto prima perché poi chiedevi l'aumento.
lapoSp n| Chiedo l'aumento.
taddeoSp n| Ecco.` },
);
