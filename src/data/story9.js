// Il primo rintocco: dialoghi, scelte e conseguenze. ATTENZIONE: racconta il finale del gioco. Si apre solo dopo averne visto uno.
// Posizioni, inneschi e abitanti stanno in scene9.js. Formato delle battute: vedi story.js.
// Le battute della casa e della torre nell'ultima sera, e quelle della nascita, sono le stesse che si sentono nei capitoli 4 e 5: non vanno cambiate.
import { S, healAll } from '../state.js';
import { STORY, D, F, set } from './story.js';
import { ui } from '../ui.js';
import { CHATS } from './chats.js';
import { ADULTI } from './chars9.js';
import { chiudi } from './storie.js';
import { primo as bis } from './bis.js';

export const PALCHI9 = {};
const palco = (C, id) => { nomi(); return PALCHI9[id](C); };
export const NOMI9 = { capR: 'Il capitano rosso', capV: 'Il capitano verde', fanteR: 'Fante rosso', fanteV: 'Fante verde' };
// Prima di avere un nome, e prima di sapere chi parla nella torre
export const nomi = () => { STORY.names.ioneT = F('nomeIone') ? 'Ione' : 'Ragazza'; STORY.names.vuoto = 'La torre'; STORY.names.arenG = F('torreSola') ? 'Aren, diciotto anni' : 'Aren'; };

// ================================================================ La campanella piccola
export const MOMENTI = {
  scala: ['La scala della torre', 'Brando è caduto. Un minuto dopo non era ancora caduto.'],
  pane: ['Il primo pane', 'Una risata di troppo, ripresa in tempo.', 'Una risata di troppo. Poi le scuse.'],
  passi: ['I primi passi', 'Tre passi, dalla sedia alla porta. Visti.', 'Tre passi, dalla sedia alla porta. Raccontati.'],
  ghiaccio: ['Il ghiaccio', 'Lei non è mai arrivata in mezzo al fiume.', 'Acqua fino al petto, e lei in braccio.'],
  barricata: ['La barricata', 'Il ragazzo verde si è spostato in tempo.', 'Il ragazzo verde zoppica. Dice che gli va bene così.'],
};
export const minuti = () => S.flags.minuti || 0;
export async function suona(C) {
  ui.endSay(); C.sfx('bell'); C.flash(); C.post('wave', 1.7); C.post('sepia', .5); await C.wait(900); await C.fade(1, 260); S.flags.minuti = minuti() + 1; C.sfx('time'); C.post('wave', 0); C.post('sepia', 0); ui.toast(minuti() === 1 ? 'Un minuto indietro' : `Minuti ripresi: <b>${minuti()}</b>`);
}
// Un momento andato male. o: q la domanda, no il rifiuto (se manca, non c'è scelta), dopo e resta i due seguiti, scena il palco da rimettere
async function minuto(C, id, o) {
  const r = await C.choose(o.q, o.no ? ['Ancora un minuto', o.no] : ['Ancora un minuto']);
  if (r) { S.flags['m_' + id] = 2; await D(C, o.resta); return false; }
  S.flags['m_' + id] = 1; await suona(C); if (o.scena) await palco(C, o.scena); await C.fade(0, 500); await D(C, o.dopo); return true;
}
// Nella torre, quando si sbaglia: si torna indietro e basta
export async function sbagliato(C, testo) { await D(C, testo); await C.choose('La campanella è già in mano.', ['Ancora un minuto']); await suona(C); set('sbagli', (S.flags.sbagli || 0) + 1); }
export const legame = k => { const b = S.bond ||= {}; b[k] = Math.min(3, (b[k] || 0) + 1); };

// ================================================================ Prima parte. La torre
export async function arrivo(C) {
  await C.card('Il primo mondo', 'Non ha ancora un numero. Non ne ha bisogno', 4200); await palco(C, 'arrivo'); C.music('brina'); await C.fade(0, 1600);
  await D(C, `| Nevica piano. Un ragazzo di diciotto anni si ferma all'ingresso di un paese, appoggia una borsa di attrezzi e ascolta.
    @cam 30 12 1800 ; wait 600
    | In fondo, oltre il ponte, c'è una torre bianca. Non suona. Però, quando passa il vento, mormora.
    arenG n| Un po' sotto il la.
    @indietro
    arenG n| ...No. Un po' sotto il la, e storta.
    | Da quattro anni gira di paese in paese a sistemare campane. Non ha una casa. Ha una chiave da quattro chili, e la gente che la vede di solito lo fa entrare.
    @arriva nivesU 9.4 18.4 left ; wait 200 ; walk nivesU 6.4 18.4 60
    nivesU n| Se vendi qualcosa, no. Se sei malato, dimmi dove.
    arenG n| Aggiusto campane.
    nivesU n| Ne abbiamo una sola e non funziona. Sei arrivato nel posto giusto o in quello sbagliato, dipende da come sei fatto.
    | Ha la sua età, una borsa da medico troppo grande e i capelli tagliati a gradini.
    arenG n| I capelli te li sei tagliati da sola?
    nivesU a| Si vede?
    arenG g| Solo da davanti.
    nivesU d| La locanda è quella con l'insegna. Vacci prima che ti trovi qualcosa da curare.`); C.obj('Vai alla locanda, a nord della piazza');
}
export async function ingaggio(C) {
  await palco(C, 'ingaggio'); C.music('villaggio'); await C.fade(0, 700); await D(C, `oste f| Un campanaro! Un campanaro vero! Celeste, ha sentito?
    celeste n| Sono cieca, Gualtiero, non sorda. Ha posato quattro chili di ferro sul mio piede.
    arenG s| Mi scusi!
    oste n| La torre c'era prima del paese. La campana, nessuno l'ha mai sentita. E noi vorremmo sapere che ore sono, ogni tanto.
    celeste t| Mia nonna diceva: se sta zitta, un motivo ce l'avrà.
    oste n| Sua nonna diceva anche che le patate portano sfortuna.
    nivesU n| Chi prova a salire torna giù dopo un'ora con il mal di testa, e non si ricorda perché era salito. Poi il mal di testa lo curo io. Gratis.
    brandoU n| Io costo due corone all'ora e il mal di testa ce l'ho già.
    | L'ha detto un armadio, in un angolo. L'armadio ha un martello.
    oste n| Quello è Brando. Mi deve undici cene. Può scontarle facendole da guardia.`);
  const r = await C.choose('L\'oste si asciuga le mani. «Quanto ci vuole, a sistemarla?»', ['«Un minuto, se è la vite. Un giorno, se è il battaglio.»', '«Non lo so. Le campane sono come le persone.»', '«Dipende dalla minestra.»']); set('prezzo', r);
  await D(C, [`oste f| Facciamo un giorno, allora. Le preparo la stanza per una notte.`, `celeste f| Ecco uno che ne ha conosciute almeno due.\noste n| Di campane?\nceleste n| Di persone.`, `oste s| È di rape.\narenG n| Allora un giorno intero.`][r]);
  await D(C, `| Sarebbero stati dodici anni. Ma questo, sul momento, non lo sapeva nessuno.
    nivesU n| Vengo anch'io. Per una volta voglio vedere il mal di testa quando comincia.`); set('ingaggio'); await C.join('nivesU', 2); await C.join('brandoU', 2); C.obj('Raggiungi la torre bianca, oltre il ponte');
}
export async function soglia(C) {
  await palco(C, 'soglia'); C.music('scala'); await C.fade(0, 1000); await D(C, `| La porta non è chiusa. Si apre prima che la tocchino, come fanno le porte di chi aspetta da tanto.
    brandoU n| Pavimento bianco. Non mi piace. Sul bianco si vede tutto.
    nivesU n| Fili. Dappertutto. Tesi come corde di violino.
    | Al centro c'è un pilastrino. Sopra, coperta di polvere, una campanella non più grande di una noce.
    arenG n| E tu che ci fai qui?
    | Sul bordo c'è un'incisione. Le lettere sono piccole e pazienti.
    arenG n| «La piccola, un minuto. La grande, un giro.»
    nivesU n| Un minuto di che cosa?
    arenG n| Il tempo di sistemarla, forse. Il battaglio è incastrato.
    | Se la mette in tasca. È una cosa che fa con tutte le campane sotto il chilo.`); set('campanella'); C.obj('Sali la torre');
}
export async function trappola(C) {
  await palco(C, 'trappola'); await C.fade(0, 400); await D(C, `brandoU n| Passo prima io. Se il pavimento tiene me, tiene tutti.
    @walk brandoU 14 46.6 50
    | Il pavimento non lo tiene.
    @shake 1 ; sfx smash ; via brandoU
    nivesU s| BRANDO!
    | È un pozzo dritto, e non si vede la fine. Il martello tocca il fondo molto dopo. Brando tocca il fondo insieme al martello.
    nivesU c| ...Non risponde. Aren. Non risponde.
    | Aren si accorge di avere la campanella in mano. Il battaglio si è sbloccato.`);
  await minuto(C, 'scala', { q: 'È una cosa stupida da fare, con un uomo morto in fondo a un pozzo. La fa lo stesso.', scena: 'trappola', dopo: `| ...
    brandoU n| Passo prima io. Se il pavimento tiene me, tiene tutti.
    arenG d| FERMO!
    | Lo afferra per la cintura con tutte e due le mani. Il pavimento, davanti ai suoi stivali, si apre come una bocca.
    @shake .7 ; sfx smash
    brandoU s| ...Come facevi a saperlo?
    arenG c| Sei caduto.
    brandoU n| Non sono caduto.
    arenG n| Sei caduto. Un minuto fa. Poi ho suonato questa.
    | Nives guarda la campanella. Poi Brando. Poi gli misura il polso, a buon conto.` });
  await D(C, `nivesU n| «La piccola, un minuto.» Non era il tempo per sistemarla.
    brandoU n| Quindi ti devo un minuto. Me lo segno. Io i debiti li pago, prima o poi.
    arenG n| Il passaggio, adesso, è a sinistra del buco.`); set('trappola'); healAll(); C.obj('Sali la torre. Se qualcosa va storto, hai ancora un minuto');
}
// ---- Le tre corde
export const CORDE = [['corda1', 'corta', 'Una corda corta. Trilla come un campanello da bicicletta, se esistessero le biciclette.'], ['corda2', 'media', 'Una corda né lunga né corta. Ha una voce qualunque, e se ne vergogna.'], ['corda3', 'lunga', 'Una corda lunga fino al soffitto. Più che sentirla, la si avverte nello stomaco.']];
export const LAPIDE_CORDE = `| Parole incise nella pietra: «Chi è più piccola comincia. Chi è più grande non finisce.»
    brandoU n| È un indovinello o una famiglia?`;
export async function corda(C, i) {
  const ok = [0, 2, 1], L = S.flags.corde ||= []; if (await C.choose(CORDE[i][2], ['Pizzicarla', 'Lasciarla stare'])) return; C.sfx(['ok', 'time', 'bell'][i]); L.push(i);
  if (L.some((v, k) => v !== ok[k])) { S.flags.corde = []; await sbagliato(C, `| La nota non è quella giusta. Il soffitto si apre, e scende un ago lungo come un uomo. Poi altri dieci.\nnivesU d| Aren! ADESSO!`); await C.fade(0, 400); return D(C, `| Le corde sono ferme, e nessuno le ha ancora toccate.\narenG n| Non in quell'ordine.\nbrandoU n| Quale ordine? Non hai ancora fatto niente.`); }
  if (L.length < 3) return D(C, `| La nota resta sospesa. Le altre due corde tremano appena, come se aspettassero il loro turno.`);
  set('corde1'); C.sfx('level'); await D(C, `| Tre note, una dentro l'altra. In cima alla scala, una porta di luce si spegne.\narenG n| È una ninna nanna. L'inizio di una ninna nanna.\nnivesU n| Chi mette una ninna nanna a guardia di una torre?`);
}
// ---- I custodi di ronda
export const VISTO = `vuoto n| FUORI POSTO. RIPORTARE AL POSTO.`;
// ---- La porta che conta
export const LAPIDE_PORTA = `| Un'iscrizione mezza cancellata: «La porta non conta chi entra. Conta chi esce.»
    nivesU n| Siamo entrati in tre.
    brandoU n| E io vorrei uscire in tre. Che sia messo a verbale.`;
export async function porta(C) {
  C.scene(); await D(C, F('portaVista') ? `vuoto n| QUANTI SIETE.` : `| Una porta d'oro, senza maniglia. Una voce arriva da tutte le pareti insieme.
    vuoto n| QUANTI SIETE.
    brandoU n| Ha parlato il muro. Io con i muri non parlo. È una regola.
    vuoto n| QUANTI SIETE.`); set('portaVista');
  const r = await C.choose('La porta aspetta. Ha tutta l\'aria di saperlo fare molto bene.', ['«Tre.»', '«Quattro.»', '«Uno solo. Gli altri sono con me.»']);
  if (r !== 1) { await sbagliato(C, `vuoto n| ${r ? 'SOLO' : 'TRE'}. ALLORA NESSUNO MANCA. ALLORA NESSUNO PASSA.\n| La luce si spegne. Si spegne anche l'aria.`); await C.fade(0, 400); await D(C, `| Respirano di nuovo. Nives si tiene una mano sul petto e non sa perché.\narenG n| Chiede quanti siamo. Ma non quanti siamo adesso.`); return false; }
  await D(C, `nivesU n| Siamo in tre, genio.
    arenG n| Noi sì. Ma io li sento, i passi. C'è qualcuno, là dietro. Avanti e indietro.
    | Un silenzio lungo. Poi un rumore di fili che si allentano.
    vuoto n| ...QUATTRO.
    | La porta si apre. Sembra che ci abbia pensato lei per prima.`); set('porta1'); return true;
}
export async function incontro(C) {
  await palco(C, 'incontro'); C.music('sogno'); await C.fade(0, 1400);
  await D(C, `| Una stanza più grande della torre che la contiene. In fondo c'è una macchina, e la macchina tesse.
    | Fra un capo e l'altro del telaio va una ragazza con i capelli blu. Porta un filo. Arriva. Torna. Arriva.
    @walk ioneT 21 11.4 60
    ioneT n| Quattrocentomila e nove.
    @walk ioneT 12 11.4 70
    ioneT n| Quattrocentomila e dieci.
    arenG n| ...Scusa.
    @emote ioneT !
    ioneT s| Tu non sei nel disegno.
    arenG n| No, io sono delle campane. Che cosa fai?
    ioneT n| Vado.
    arenG n| E poi?
    ioneT n| Torno.
    arenG n| E poi?
    | Lei apre la bocca. La richiude. Si vede che è la prima volta che la domanda ha un secondo giro.
    ioneT n| ...Vado.
    nivesU t| Da quanto tempo sei qui?
    ioneT n| Quattrocentomila e dieci.
    @cam 16.5 8 900 ; wait 400
    vuoto n| LA SPOLA PORTA IL FILO. IL FILO TIENE IL MONDO. CHI È NEL DISEGNO NON SI PERDE.
    vuoto n| NON PERDERE NESSUNO.
    @indietro
    brandoU n| Detto così sembra anche gentile.
    | È gentile, infatti. È questa la cosa che fa paura.
    @walk arenG 14.6 13 40
    | Aren sistema campane perché le campane stanno sempre in alto, da sole, e nessuno va a chiedere come stanno. Così chiede.
    arenG n| Vuoi uscire?`);
  await C.wait(700); const r = await C.choose('La ragazza lo guarda. Il filo, nella sua mano, si è fermato. «Che cosa c\'è, fuori?»', ['«La neve. E una minestra di rape.»', '«Non lo so. Tutto il resto.»', '«Niente che vada avanti e indietro.»']); set('fuori', r);
  await D(C, [`ioneT n| La minestra è un filo?\narenG n| No. Si mangia.\nioneT n| E dopo non c'è più?\narenG n| Dopo se ne fa un'altra.\n| Per qualche motivo è questo che la convince.`, `ioneT n| Quanto è grande, il resto?\narenG n| Non l'ho finito.\n| Lei guarda la porta aperta come si guarda un dolce in vetrina.`, `ioneT n| E come si fa a sapere dove si è?\narenG n| Ci si perde, ogni tanto. Poi qualcuno ti dice buongiorno.\n| Lei ci pensa. Ripete «buongiorno», piano, per vedere com'è fatto.`][r]);
  await D(C, `ioneT n| Sì.
    | Posa il filo per terra. È un gesto piccolissimo. Tutta la stanza lo sente.
    @shake .8 ; music lama
    vuoto n| LA SPOLA NON ESCE. LA SPOLA TORNA.
    brandoU n| Ecco. Adesso ragioniamo.`);
  // Chi ha evitato gli scontri della torre arriva comunque pronto
  for (const k of S.party) S.roster[k].lv = Math.max(5, S.roster[k].lv);
  healAll(); await C.battle('custodeU'); await palco(C, 'uscita'); C.music('memoria'); await C.fade(0, 900);
  await D(C, `| Il custode si siede, come fanno i vecchi, e diventa pietra. La macchina fa ancora un giro. Mezzo giro. Poi più niente.
    ioneT s| Che cos'è questo?
    arenG n| Che cosa?
    ioneT n| Questo che non c'è.
    nivesU n| È il silenzio.
    ioneT c| ...È altissimo.
    | Sopra di loro, molto in alto, la campana grande mormora. Un po' sotto il la. Nessuno ci fa caso.
    @walk ioneT 15.6 13.4 40
    brandoU n| È scalza.
    arenG n| È scalza! Fuori nevica! Tieni. Prendi il cappotto. Prendi... qualcuno ha delle scarpe?
    brandoU n| Il quarantasei.
    | Così la prima volta che uscì nel mondo aveva un cappotto da uomo e due stivali del quarantasei, e camminava contando i fiocchi.`); set('uscita');
}
export async function nome(C) {
  await palco(C, 'nome'); C.music('villaggio'); await C.fade(0, 1000);
  await D(C, `| Il mattino dopo. Ha dormito due ore, su una sedia, perché il letto le sembrava troppo.
    ioneT n| Undicimila settecento quattro. Undicimila settecento... ne è caduto uno nel mio occhio. Lo conto?
    arenG n| Quello è omaggio. Senti... come ti chiami?
    ioneT n| Quando?
    arenG n| Quando qualcuno ti deve chiamare.
    ioneT n| Nessuno mi ha mai chiamata. Mi hanno sempre mandata.
    | Lui non sa che cosa rispondere. Allora lei si guarda intorno, seria, come se i nomi fossero appesi da qualche parte.
    | E uno, in effetti, c'è. È dipinto sul muro della locanda, e la neve ne ha coperto metà.
    ioneT n| Quello che cosa dice?
    arenG n| Quello? Dice «...IONE».
    ioneT n| Ione.
    nivesU n| Dice «COLAZIONE», Aren. C'è la neve sopra.
    ioneT f| Ione.
    | Lo dice come si prova un cappello. Poi non se lo toglie più.
    arenG f| Ciao, Ione.
    brandoU n| Le è andata bene. Dall'altro lato c'è scritto «STALLE».`); set('nomeIone'); nomi();
  const r = await C.choose('La campana, sulla torre, mormora sempre storta. Il lavoro non è finito. La strada, dall\'altra parte, è libera dalla neve.', ['«Mi fermo ancora un giorno. Per la campana.»', '«Mi fermo finché ha finito di contare.»']);
  await D(C, [`nivesU g| Per la campana.\narenG n| È storta!\nnivesU g| Certo. È stortissima.`, `ioneT n| Sono arrivata a undicimila settecento nove.\narenG n| E quanti ce ne sono?\nioneT f| Non lo so. Tutto il resto.`][r]);
  await D(C, `oste n| Allora, giovanotto? Quanto ci vuole ancora?
    arenG n| Ancora un minuto.`); await C.fade(1, 1400); healAll();
}

// ================================================================ Seconda parte. Dodici anni
const anno = (C, n, sotto, verde, luce = null) => { S.flags.anno = n; S.flags.verde = verde; S.flags.luce = luce; set('annoC' + n); return C.card(['', 'Primo anno', 'Secondo anno', 'Terzo anno', '', '', 'Sesto anno', 'Settimo anno', '', '', 'Decimo anno', '', 'Dodicesimo anno'][n], sotto, 3600); };
export async function anno1(C) {
  await anno(C, 1, 'Primavera', true); await palco(C, 'anno1'); C.music('villaggio'); await C.fade(0, 1000);
  await D(C, `ioneT n| Aren. Dov'è andata?
    arenG n| Che cosa?
    ioneT s| La neve! Ne avevo contata tantissima!
    arenG n| È primavera. Si scioglie.
    ioneT n| E chi lo ha deciso?
    arenG n| Nessuno. Succede.
    | Ione guarda il prato come si guarda qualcuno che ha cambiato pettinatura senza avvisare.
    ioneT n| Voglio chiedere a tutti come funziona.
    arenG n| Come funziona che cosa?
    ioneT f| A tutti. Tutto.`); await C.join('ioneT', S.roster.arenG.lv); C.obj('Accompagna Ione a fare domande: parla con tre persone in paese');
}
export const DOMANDE = {
  mercante: `mercante n| Buongiorno, cara. Che cosa ti do?
    ioneT n| Perché dà via le cose?
    mercante n| Non le do via. Le vendo.
    ioneT n| E dopo le mancano?
    mercante s| ...Le teiere no. Un cavallo a dondolo, una volta. Sì. Quello mi manca ancora.
    | Ione le stringe la mano. Ada, che stringe solo contratti, non si ricorda come si fa a lasciarla.`,
  fabbro: `ioneT n| Perché lo picchia?
    fabbro n| Il ferro? Perché da caldo ti ascolta.
    ioneT n| E da freddo?
    fabbro n| Da freddo si ricorda che cosa gli hai detto.
    ioneT f| È bravo, il ferro.`,
  contadino: `ioneT n| Che cosa aspetta?
    contadino n| La pioggia.
    ioneT n| E quando arriva?
    contadino n| Mi lamento, perché è arrivata.
    ioneT n| E quando smette?
    contadino r| Uguale! Signorina, lei ha già capito tutto della campagna.`,
  donna: `ioneT n| Che cos'ha in quella coperta?
    donna f| Mio figlio. Ha undici giorni.
    ioneT s| Lo ha fatto lei?
    donna r| Con un certo aiuto.
    @pose ioneT sit
    | Ione si china. Il bambino le afferra un dito e non lo molla. Lei resta piegata così per un quarto d'ora, per educazione.
    ioneT c| Aren. Mi tiene.
    @wait 500 ; pose ioneT -`,
  minatore: `ioneT n| Che cosa cerca, sotto?
    minatore n| Ferro. Rame. Ogni tanto il pranzo, se mi cade.
    ioneT n| E sopra che cosa cerca?
    minatore n| Sopra... Casa, direi. Verso sera.`,
};
export async function pane(C) {
  await palco(C, 'pane'); C.music('festa'); await C.fade(0, 800);
  await D(C, `| Da tre giorni la cucina della locanda è chiusa. Ogni tanto, da sotto la porta, esce della farina.
    ioneT f| Ho fatto il pane!
    @sfx smash
    | Lo posa sul tavolo. Il tavolo se ne accorge.
    brandoU n| ...È un pane?
    ioneT n| Ho seguito tutto. Acqua, farina, sale. C'era scritto «lasciare riposare». Gli ho anche cantato.
    | Aren prova a tagliarlo. Il coltello si piega. E lui ride. Ride forte, con le lacrime, e gli altri dietro a lui.
    | Ione guarda il pane. Poi loro. Poi si toglie il grembiule, lo piega in quattro, e va fuori.
    @sfx door ; via ioneT
    nivesU t| Aren. Quella non sa ancora che si può ridere di una cosa volendole bene.`);
  await minuto(C, 'pane', { q: 'La risata è ancora nella stanza. La campanella è in tasca.', no: 'Andare a chiederle scusa', scena: 'pane', dopo: `ioneT f| Ho fatto il pane!
    @sfx smash
    | Aren si morde la lingua. Forte. Prende il coltello, poi ci ripensa e prende la sega da campanaro.
    arenG n| È... molto stabile.
    ioneT f| Davvero?
    brandoU n| Io una casa ce la farei.
    ioneT r| Anche due!
    | Ride per prima lei. Aren pensa che è stato facile. Solo un minuto, e nessuno si è fatto male.
    | Ione si tira giù le maniche. Si soffia sulle dita.
    nivesU n| Hai freddo? È maggio.
    ioneT n| Un pochino. Passa.`, resta: `@walk arenG 8 9.6 70 ; sfx door
    @pose ioneT sit
    | La trova seduta sul terzo gradino della locanda. Non piange. Sta provando a capire che cosa le fa male.
    arenG t| Scusa. Ridevo del pane.
    ioneT n| Il pane l'ho fatto io.
    arenG n| Lo so. Domani te lo insegno. Cioè, no. Non lo so fare nemmeno io.
    ioneT n| E allora?
    arenG n| Allora domani lo sbagliamo in due.
    | Lo sbagliarono in due per anni. Lei disse, molto più tardi, che era quello il pane più buono.` });
  legame('accordoU'); await D(C, `| Il pane servì a tenere aperta la porta della locanda fino a ottobre.`); await C.fade(1, 900);
}
export async function anno2(C) {
  await anno(C, 2, 'Inverno', false); await palco(C, 'anno2'); C.music('brina'); await C.fade(0, 1000);
  await D(C, `ioneT n| Nives mi ha insegnato la lana. Si va avanti e indietro. Quello lo so fare.
    arenG n| E che cosa fai?
    ioneT f| Una cosa per il tuo collo. È sempre fuori. Perché lasci fuori il collo?
    contadino s| Aren! Brando! Le pecore! Sono scappate verso il mulino, e i lupi le hanno viste prima di me!
    ioneT s| La mia lana è ancora attaccata a quelle pecore!
    brandoU n| Straordinario notturno.
    contadino n| Sono le dieci del mattino.
    brandoU n| È nuvoloso.`); C.obj('Raggiungi le pecore al mulino, oltre il ponte, a est');
}
export async function mulino(C) {
  await palco(C, 'mulino'); await C.fade(0, 500); await D(C, `| Undici pecore schiacciate contro il muro del mulino. Davanti, qualche lupo. E dietro ai lupi una cosa più grande, con due rami secchi in testa.
    nivesU n| Un cervo? Con i lupi?
    ioneT t| È vecchio. Ha fame anche lui. Lo seguono perché sa dove si mangia.
    brandoU n| Come me con Gualtiero.`); await C.battle('cervoU'); await palco(C, 'mulino2'); await C.fade(0, 500);
  await D(C, `| Il cervo si ferma. È pieno di neve e di anni. Ione gli si avvicina con una manciata di fieno.
    ioneT n| Ecco. Adesso però vai.
    | Il cervo mangia. Poi va. I lupi si guardano, un po' confusi, e gli vanno dietro.
    contadino s| Come ha fatto?
    ioneT n| Gli ho detto «vai». È una parola che conosco bene.`);
  await C.fade(1, 700); await palco(C, 'sciarpa'); C.music('ninna'); await C.fade(0, 900);
  await D(C, `| Febbraio. La sciarpa è finita. O meglio: è finita la lana.
    arenG s| È... rossa.
    ioneT f| Così ti trovo.
    | La sciarpa comincia intorno al suo collo, fa il giro del tavolo, passa sotto la sedia di Brando e arriva alla porta.
    nivesU n| Ione. Quanto è lunga?
    ioneT n| Nessuno mi ha detto quando fermarmi.
    | Lo dice ridendo. Aren smette di ridere un attimo dopo gli altri. Sta pensando a una macchina, e a quattrocentomila.
    arenG n| È perfetta.
    nivesU n| Strascica.
    arenG f| Devo crescere.`);
  const r = await C.choose('Nives tira fuori le forbici. «Ne taglio un paio di metri. Resta comunque la sciarpa più lunga della Marca.»', ['Farla accorciare. Un po\'', 'Tenerla com\'è', 'Darne un capo a Ione']); set('sciarpa', r);
  await D(C, [`| Ne tagliano due metri. Con i due metri Brando si fa un paio di calzini. Li porterà per dieci anni, senza mai lavarli abbastanza.`, `brandoU n| Qualcuno ci inciamperà.\n| Ci inciampò Aren, tutti i giorni, per dieci anni. Alla fine la accorciò la porta del forno.`, `| Se la avvolgono in due, e ne avanza. Restano così a guardare il fuoco, legati come un pacco.\nioneT f| Adesso se vai, vengo.\narenG n| E se torni?\nioneT f| Torno con te.\n| Brando si alza e va a controllare una cosa in cucina. Non c'è niente da controllare, in cucina.`][r]);
  legame('accordoU'); await C.fade(1, 900); healAll();
}
export async function anno3(C) {
  await anno(C, 3, 'Estate', true, 'tramonto'); await palco(C, 'anno3'); C.music('speranza'); await C.fade(0, 1000);
  await D(C, `celeste n| La casa vicino alla torre? È mia. Era di mia sorella. Ha uno spiffero, un gradino che scricchiola e un camino che fuma dalla parte sbagliata.
    ioneT n| Quante finestre?
    celeste n| Tre.
    ioneT f| Anche il cielo, da qui, ne ha tre. Le ho contate. No, aspetti. Quelle sono stelle.
    arenG n| Quanto chiede?
    celeste n| Trecento corone.
    arenG c| Ne ho dodici.
    celeste n| Da quanto lavori a quella campana?
    arenG n| Tre anni.
    celeste f| E a tre anni di distanza dici ancora che ti fermi un giorno. Una casa ti serve, figliolo. Se non altro per avere un posto da cui dire che te ne vai.
    brandoU n| Metto io gli undici mesi di stipendio che Gualtiero mi deve.
    nivesU n| È lui che ti deve? Da quando?
    brandoU n| Dal pane. Gli ho aggiustato la porta.
    | Fra debiti, crediti, una teiera e la parola di quattro persone, a sera la casa è loro.`);
  await C.fade(1, 700); await palco(C, 'casa'); C.music('ninna'); await C.fade(0, 900);
  await D(C, `@walk ioneT 8 6.8 45
    @sfx scricchiolio
    | Il terzo gradino scricchiola. Lei torna indietro e ci risale. Scricchiola ancora.
    ioneT f| Parla!
    arenG n| Si può sistemare. Due chiodi.
    ioneT d| No! Così so quando torni.
    | Si gira piano, in mezzo alla stanza vuota. Una stanza ferma, con un dentro e un fuori.
    ioneT n| Aren. Dove vado, qui?
    arenG n| Da nessuna parte. È casa.
    @pose ioneT sit
    | Ci mette un po', a capirlo. Poi si siede per terra, al centro del pavimento, e ci resta fino a che fa buio.`);
  await C.fade(1, 700); S.flags.luce = 'festa'; await palco(C, 'ballo'); C.music('valzer'); await C.fade(0, 1000);
  await D(C, `| Quella notte in paese si balla. Lanterne sul ponte, un violino, metà delle note giuste.
    ioneT n| Che cosa fanno?
    arenG n| Ballano.
    ioneT n| Vanno avanti e indietro.
    arenG n| Sì, ma... in due. E senza portare niente.
    | Ione li guarda a lungo. Poi tende una mano, come ha visto fare.
    ioneT f| Balliamo?`);
  const r = await C.choose('Aren ha la chiave in mano. In cima alla torre, con quel vento, la campana si sente fino al ponte. È storta. La sentono tutti.', ['«Un\'altra volta.»', '«Appena ho sistemato la campana.»', '«Non sono capace.»']); set('ballo', r);
  await D(C, [`ioneT n| Quale altra volta?\narenG n| Una qualunque. Ne abbiamo tantissime.`, `ioneT n| Quanto ci vuole?\narenG n| Ancora un minuto.`, `ioneT n| Neanch'io. Si può sbagliare in due, no? Come il pane.\narenG n| La prossima. Prometto.`][r]);
  await D(C, `ioneT f| Va bene. La conto fra le cose da fare.
    | E la contò. Restò lì, in fondo all'elenco, sotto «vedere il mare» e «capire i gatti». Non la cancellò mai.
    @wait 700
    | Per un momento sembra che la campanella, in tasca, pesi. Ma non c'è niente da riparare. È stata una bella serata.`); await C.fade(1, 1400); healAll();
}
// Da qui in poi sono adulti: stesse persone, stesse capacità, facce nuove
export function cresci() {
  if (F('adulti')) return; for (const [a, b] of Object.entries(ADULTI)) if (S.roster[a]) { S.roster[b] = S.roster[a]; delete S.roster[a]; } S.party = S.party.map(k => ADULTI[k] || k); S.eroe = 'arenP'; for (const k of Object.keys(S.bond || {})) if (k.endsWith('U')) S.bond[k + 'P'] = S.bond[k]; set('adulti'); nomi();
}
export async function anno6(C) {
  cresci(); await anno(C, 6, 'La notte più fredda dell\'inverno', false, 'notte'); S.party = ['arenP']; await palco(C, 'anno6'); C.music('brina'); await C.fade(0, 900);
  await D(C, `ioneP c| Aren. Credo che sia adesso.
    arenP s| Adesso adesso?
    ioneP n| Ho contato. Fra uno e l'altro sono centoventi. Prima erano trecento.
    arenP s| Vado a prendere Nives! Tu non... tu resta... non andare da nessuna parte!
    ioneP g| E dove vado?
    | Da qualche parte fra il terzo gradino e la porta, Aren si accorge di avere in mano un cucchiaio.`); C.give('cucchiaioU', 1); C.obj('Corri a chiamare Nives: abita accanto alla locanda, oltre il ponte');
}
export async function nivesNotte(C) {
  await palco(C, 'nivesNotte'); await C.fade(0, 300);
  await D(C, `nivesP n| Sono già vestita. Sono vestita da tre giorni. Quello che cos'è?
    arenP n| Un cucchiaio.
    nivesP n| Bene. Portalo. Così hai qualcosa da stringere.
    brandoP n| Io ho fatto il brodo.
    nivesP n| Nessuno ha chiesto il brodo.
    brandoP c| Lo so. Non sapevo che altro fare.`); set('chiamata');
}
export async function nascita(C) {
  await palco(C, 'nascita'); C.music('ninna'); await C.fade(0, 1400); await C.wait(500);
  await D(C, `| L'alba. Nives si lava le mani. Brando ha bevuto tutto il brodo da solo, in piedi, fuori dalla porta.
    nivesP f| È una bambina. Sta bene. Stanno bene tutte e due. Siediti prima di cadere.
    @pose arenP sit
    | Aren si siede. Gliela mettono in braccio, e lui la prende come si prende una campana di vetro.
    ioneP f| ...no, tienila così, con la testa sul braccio.
    arenP f| ...no, tienila così, con la testa sul braccio. Così. Guarda che non si rompe...
    | Lo ripete da solo, per impararlo. Poi la guarda.
    arenP r| ...ha il tuo naso. Poverina. No, ahi! È un bel naso! Ho detto che è un bel naso!
    ioneP g| Mia nonna aveva un bel nome. Si chiamava Macchina.
    arenP n| ...e il nome? Quello di tua nonna no, ti prego...
    ioneP r| E allora come? Io il mio l'ho trovato su un muro.
    | Fuori nevica. Ione dice una parola piano, all'orecchio della bambina. L'ha sentita il primo inverno, da una donna che rideva. Le avevano detto che vuol dire «contenta».
    arenP f| ...Ilaria. Sì. Ilaria. Mi piace. Ciao, Ilaria.
    @wait 900
    | La bambina apre un occhio solo. Sono viola, come quelli di sua madre. Sembra già che stia facendo dei conti.
    arenP n| ...fa freddo, fuori. Aspetta. Prendi la mia. Ecco. Due giri. Stringi la sciarpa, Ilaria...
    | Due giri, e ne avanza abbastanza da farle anche da coperta. Ecco a che cosa serviva, tutta quella lunghezza.
    | Ione canta. È una cosa che le è rimasta addosso dalla torre. Tre note che salgono, due che scendono. L'ultima, scende.
    arenP n| Ne manca una. Anzi due. Io le campane le sento. Non finisce così.
    ioneP c| Finisce con altre due. Però quelle si cantano con gli occhi chiusi. Un'altra volta.`); await bis(C);
  legame('accordoUP'); await C.fade(1, 1600); healAll();
}
export async function anno7(C) {
  S.party = ['arenP']; await anno(C, 7, 'Primavera', true); await palco(C, 'anno7'); C.music('sogno'); await C.fade(0, 1000);
  await D(C, `| La cima della torre. La campana grande sta lì, enorme, zitta, storta. Ogni mattina lui sale, gira una vite, scende. Ogni sera mormora come prima.
    arenP n| Il problema non è la vite.
    | Lo sa da almeno due anni. Però da lassù si vede la casa, e lui ci sta bene.
    ioneP n| Aren! Vieni giù! Corri!
    | La voce arriva dalla finestra della cucina.
    arenP f| Ancora un minuto!`);
  await C.fade(1, 700); await palco(C, 'passi'); C.music('ninna'); await C.fade(0, 700);
  await D(C, `@sfx scricchiolio\n| Quando arriva, il terzo gradino scricchiola in una stanza dove tutti si girano verso di lui, felici.
    nivesP r| Ha camminato! Tre passi! Dalla sedia alla porta!
    brandoP n| Tre e mezzo. L'ultimo l'ha fatto con la faccia.
    ioneP f| Ti cercava. Per questo andava alla porta.
    | Ilaria è seduta per terra e si guarda i piedi, soddisfatta. Per oggi ha finito.
    arenP t| ...Tre passi.`);
  const s = await minuto(C, 'passi', { q: 'È una cosa piccola. Non è morto nessuno. È solo un minuto.', no: '«Me li racconti?»', scena: 'passi0', dopo: `ioneP n| Aren! Vieni giù! Cor...
    @sfx door ; walk arenP 8 9.6 95
    | È già sulla porta, senza fiato. Ione resta con la bocca aperta.
    | Ilaria molla la sedia. Guarda suo padre. Alza un piede, quello sinistro, e lo mette giù un po' storto.
    | Uno. Due. Tre. Poi il pavimento. E poi il collo di suo padre, che è arrivato prima del pavimento.
    arenP r| L'HO VISTA! Avete visto? L'HO VISTA!
    ioneP f| L'hai vista.
    | Lo abbraccia da dietro. Attraverso la camicia, lui sente che ha le mani gelate.
    arenP n| Sei di ghiaccio.
    ioneP n| È lo spiffero.
    arenP n| Lo sistemo in autunno.`, resta: `ioneP f| Allora. Ha mollato la sedia. Poi ha guardato la sedia, per vedere se ci restava male.
    nivesP f| Il primo passo con il sinistro. Storto.
    brandoP n| Il secondo per rimediare al primo.
    ioneP f| Il terzo per te.
    | Glielo raccontarono tutti e tre, insieme, interrompendosi. Lui se li ricordò sempre come se li avesse visti. Anzi, da tre parti diverse.` });
  void s; await D(C, `| Il giorno dopo ne fece undici. Ione li contò tutti, e li scrisse sul muro dietro la porta.`); await C.fade(1, 1200);
}
export async function anno10(C) {
  S.party = ['arenP']; await anno(C, 10, 'Inverno', false); await palco(C, 'anno10'); C.music('villaggio'); await C.fade(0, 900);
  await D(C, `ilariaB n| Papà. Adesso conti fino a cento e poi mi cerchi.
    arenP n| Fino a cento? Devo salire alla torre.
    ilariaB n| Fino a quaranta. So contare fino a quaranta e uno.
    arenP f| Ancora un min...
    ilariaB d| Papà.
    arenP f| Uno. Due. Tre.
    @walk ilariaB 30 18.4 110 ; via ilariaB
    | Quattro anni, una treccia, una sciarpa rossa rubata dall'attaccapanni. Si nasconde sempre in uno di tre posti. Fa finta di no.`); C.obj('Nascondino: cerca Ilaria in paese. Guarda dietro al pozzo, al fieno, alle casse');
}
export const NASCOSTA = {
  pozzo: `| Dietro il pozzo non c'è nessuno. C'è un pupazzo di neve con una treccia. La treccia è fatta con una scopa.
    arenP n| Fuochino?
    | Il pupazzo non risponde. È molto professionale.`,
  fieno: `| Dietro il fieno ci sono un guanto rosso, due molliche e una pecora che mastica il terzo indizio.
    arenP n| Dov'è andata?
    | La pecora guarda verso il fiume. Magari è un caso.`,
  cassa: `| Dietro la cassa della bottega c'è Brando, accovacciato, con le mani sugli occhi.
    brandoP n| Non sono qui. Mi paga in biscotti.
    arenP n| E lei dov'è?
    brandoP n| Ha detto: in un posto dove il papà mi trova subito. Un posto tutto bianco, senza niente davanti.
    | Si guardano. Poi guardano, tutti e due, il fiume.`,
};
export async function ghiaccio(C) {
  await palco(C, 'ghiaccio'); C.music('lama'); await C.fade(0, 400); await D(C, `ilariaB r| Papà! Sono qui! Mi hai trovata!
    | È in mezzo al fiume. Saluta con tutte e due le braccia. Il ghiaccio, sotto, ha il colore sbagliato.
    arenP d| ILARIA! FERMA! Non muovere i piedi!
    ilariaB n| Nemmeno il sinistro?
    @sfx ice ; shake .5
    | Una riga. Sottile. Parte da lei e arriva a lui.
    @sfx smash ; shake .9 ; via ilariaB
    | Poi non c'è più nessuno, in mezzo al fiume.`);
  const s = await minuto(C, 'ghiaccio', { q: 'La mano è già in tasca. L\'acqua è nera.', no: 'Buttarsi', scena: 'ghiaccio', dopo: `| ...
    ilariaB r| Papà! Sono...
    arenP d| TORNA INDIETRO! ADESSO!
    | Non l'ha mai sentito gridare. Fa tre passi indietro per la sorpresa. Bastano.
    @sfx ice ; shake .5 ; walk ilariaB 23 22.6 100
    | Il ghiaccio si apre dove stava lei. Dentro ci cade solo un po' di neve.
    ilariaB t| Hai barato. Non avevi finito di contare.
    | Lui la tiene così forte che lei protesta. Non dice niente. Non le dirà mai niente.`, resta: `| Non ci pensa. Se ci avesse pensato avrebbe avuto freddo.
    @sfx smash ; walk arenP 25.4 22.6 120
    | L'acqua arriva al petto. Poi alla gola. Una sciarpa rossa galleggia, lunga lunga, e lui la tira. All'altro capo c'è sua figlia, che tossisce.
    @arriva ilariaB 24.6 22.8 up
    ilariaB c| ...È fredda.
    arenP c| È fredda. Sì. È fredda. Respira.
    | Restò a letto due settimane, lui. Lei due giorni. Il segno sul braccio, dove il ghiaccio l'aveva tagliato, lo chiamavano «Ilaria».` });
  await C.fade(1, 700); await palco(C, 'ghiaccio2'); C.music('ninna'); await C.fade(0, 900);
  await D(C, `| Sera. La bambina dorme davanti al camino, dentro la sciarpa e due coperte.
    ioneP t| Come hai fatto ad arrivare in tempo?
    ${s ? `arenP c| ...Ho corso.
    | Ione gli prende la mano. Guarda la tasca dove tiene la campanella. Non dice niente. Ha un maglione, uno scialle e un altro maglione.
    ioneP n| Grazie di aver corso.` : `arenP c| Non sono arrivato in tempo. Sono arrivato e basta.
    | Lei gli fascia il braccio. È più attenta del necessario, e ci mette più del necessario.
    ioneP t| Non hai suonato.
    arenP n| Non ci ho pensato.
    ioneP f| Lo so.`}
    | Fuori, il vento cambia. La campana mormora. Aren alza la testa, per abitudine.
    ioneP n| Resta qui.
    arenP n| Resto qui.
    | E quella sera restò.`); await C.fade(1, 1200); healAll();
}
export async function estate12(C) {
  S.party = ['arenP']; await anno(C, 12, 'L\'ultima estate', true, 'tramonto'); await palco(C, 'estate12'); C.music('ninna'); await C.fade(0, 1000);
  await D(C, `ilariaB n| Papà, la treccia pende.
    arenP n| Non pende. Guarda. Destra, sinistra, in mezzo, destra...
    ilariaB n| Hai saltato un passaggio.
    arenP n| Quale?
    ilariaB n| Quello che salti sempre.
    ioneP r| Gliel'ho insegnata io, e la sbagliava già allora. Ormai è un modello.
    @walk ilariaB 10.6 8.4 50
    | Ilaria va da sola allo stipite. Tre tacche, e il posto per la quarta. Si mette dritta, con i talloni uniti.
    ilariaB n| Sei. Sono sei. Scrivi sei.
    | Aren incide la tacca. Tre, quattro, cinque, sei. Sotto il sei il legno è pieno. Sopra ce n'è ancora tantissimo.
    ilariaB n| Quando arrivo lì in cima quanti anni ho?
    ioneP f| Lì in cima ci devi salire con una sedia.
    ilariaB n| Papà, perché quando scendo le scale mi dici sempre il piede?
    arenP n| Perché quello sinistro lo metti storto. Come me. Tu guarda il sinistro, il destro si arrangia.
    ilariaB n| E a te chi lo dice?
    arenP f| A me? Nessuno. Infatti cado sempre.`);
  const r = await C.choose('Tre persone in una stanza, un camino, uno spiffero. Domani è un giorno qualunque.', ['«Domani niente torre. Andiamo al fiume.»', '«Domani finisco la campana. Poi andiamo al mare.»', 'Non dire niente. Guardarle']); set('estate', r);
  await D(C, [`ilariaB r| Con i panini?\nioneP f| Con i panini.\n| Ci andarono davvero. Aren alzò la testa verso la torre solo quattro volte. Ione le contò, e gli disse «bravo».`, `ioneP f| Il mare. È in elenco dal terzo anno.\nilariaB n| Com'è, il mare?\narenP n| Come il fiume, ma non finisce.\nioneP n| ...Allora è come la torre.\n| L'ha detto piano. Nessuno le chiese che cosa voleva dire.`, `| Ione se ne accorge.\nioneP f| Che c'è?\narenP n| Niente. Vi conto.\nioneP n| E quante siamo?\narenP f| Tre. Siamo tre.`][r]); await C.fade(1, 1200);
  C.obj('È una sera d\'estate, l\'ultima. Fai due passi in paese, poi vai alla torre a controllare la campana');
}
// Vista da lei: Aren non c'è
export async function segreto(C) {
  S.flags.luce = 'notte'; await palco(C, 'segreto'); C.music('memoria'); await C.fade(0, 1400);
  await D(C, `| Autunno. Questa scena Aren non l'ha mai vista. Era sulla torre.
    | Due persone sedute sul gradino di casa. Una ha uno scialle, un maglione e le mani in tasca. L'altra ha sei anni e un quarto.
    ilariaB n| Mamma. Perché quando papà suona la campanella tu diventi fredda?
    @wait 600
    ioneP s| ...Quale campanella?
    ilariaB n| Quella piccola. Lui crede che nessuno se la ricorda, la volta di prima. Io un pochino me la ricordo. È come quando ti svegli e il sogno è ancora lì.
    ioneP c| ...
    ilariaB n| E dopo tu hai le mani come la neve. Tutte le volte.
    | Ione toglie una mano dalla tasca. La alza contro la luce della finestra. In punta alle dita, la luce passa.
    ioneP n| Sai come si fa una sciarpa? Con un filo. Il filo viene da una parte, e va da un'altra. Se tiri un filo di qui, si accorcia di là.
    ilariaB n| E tu sei di là.
    ioneP f| Sei brava. Io sono di là.
    ilariaB d| Allora glielo dico! Così smette!
    ioneP n| Ilaria. Guardami. Io mi accorcio lo stesso.
    | Lo dice come si dice che domani piove.
    ioneP n| Mi accorcio da quando sono uscita. Un pochino ogni giorno. La campanella è un pochino in più, e basta. Se non la suonava mai, forse c'era un inverno in più. Forse.
    ilariaB t| E perché non glielo dici?
    ioneP t| ${S.flags.m_passi === 1 ? 'Perché smetterebbe. E non avrebbe visto i tuoi primi passi.' : S.flags.m_ghiaccio === 1 ? 'Perché smetterebbe. E un giorno, sul ghiaccio, gli è servita.' : 'Perché smetterebbe. E passerebbe ogni minuto a guardarmi le mani, invece che la faccia.'}
    ioneP n| Lui aggiusta le cose. Se gli dici che una cosa non si aggiusta, non dorme più. Io voglio che dorma.
    | Ilaria ci pensa. È una bambina che pensa con tutta la fronte.
    ilariaB c| È un segreto brutto.
    ioneP t| Sì. Mi aiuti a portarlo? Solo un pezzetto. Solo per un po'.
    ilariaB n| Fino a quando?
    ioneP f| Fino a quando è pronto.
    | La bambina allunga il mignolo. La madre ci mette intorno il suo, freddo come un ago.
    ilariaB n| Promesso.
    @wait 800
    | Ha mantenuto molte promesse, nella vita che venne dopo. Questa più a lungo di tutte.`); await C.fade(1, 1600);
}

// ================================================================ Terza parte. Il Rosso e il Verde
export async function guerra(C) {
  S.flags.guerra = 1; S.flags.verde = false; S.flags.luce = 'grigio'; S.party = ['arenP', 'nivesP', 'brandoP', 'ioneP']; healAll(); await C.card('Dodicesimo inverno', 'Il Rosso e il Verde', 3800); await palco(C, 'guerra'); C.music('consiglio'); await C.fade(0, 1000);
  await D(C, `| Arrivano lo stesso giorno, da due parti opposte. Una bandiera rossa a ovest. Una bandiera verde a est. In mezzo, un paese con un ponte.
    capR n| Questo ponte appartiene al Rosso.
    capV n| Questo ponte appartiene al Verde.
    brandoP n| Questo ponte appartiene a Ugo, che ci passa con le pecore.
    capR n| All'alba lo prendiamo.
    capV n| All'alba lo difendiamo.
    nivesP a| Difendete chi? Da chi? Qui ci abitiamo NOI!
    | I due capitani la guardano con sincera sorpresa. Sulle loro mappe, Ponteluce è un trattino.
    @walk capR 16 18.4 60 ; walk capV 38 18.4 60 ; via capR ; via capV
    ioneP n| Perché due colori? Il fiume è uno solo.
    arenP n| Non lo so. Credo che non lo sappiano nemmeno loro.
    ioneP t| Allora andranno avanti e indietro. Conosco il genere.`);
  const r = await C.choose('Il paese guarda Aren. È quello che sta sulla torre, dunque vede lontano: ragionano così.', ['«Nessuno se ne va. Barricate sul ponte.»', '«Bambini e vecchi in miniera. Gli altri con me.»', '«Il ponte se lo prendano. Noi teniamo le case.»']); set('piano', r);
  await D(C, [`fabbro n| Barricate? Io ho tre porte e un'incudine.\nbrandoP n| E un pane del primo anno.`, `minatore n| La miniera è asciutta. E nel buio si sta zitti volentieri.`, `contadino n| E le pecore?\narenP n| Le pecore sono case.\ncontadino f| Bravo.`][r]); set('ordini'); C.give('paneU', 2); C.obj('Prima dell\'alba, parla con tre persone in paese');
}
export const PRIMA_ALBA = {
  oste: `oste n| Ho nascosto il vino. Poi l'ho tirato fuori. Se viene qualcuno infreddolito, che colore ha non glielo chiedo.
    arenP n| E se le portano via tutto?
    oste n| Mi resta l'insegna. Quella che ha dato il nome a tua moglie.`,
  celeste: `celeste n| Senti la torre, figliolo?
    arenP n| È storta. Come sempre.
    celeste t| No. Stanotte è quasi dritta. È questo che non mi piace.`,
  fabbro: `fabbro n| Ho messo i ferri nuovi a tutte le porte. Non fermano un esercito. Però lo fanno arrabbiare.
    fabbro n| Tieni. Era un aratro. Domani lo rifaccio.`,
  contadino: `contadino n| Tutte le pecore in casa. Sono undici. Mia moglie dice: o loro, o io. Le ho detto di stringersi.`,
  minatore: `minatore n| Se va male, in miniera c'è posto per tutti. Tua figlia ha chiesto se c'è posto anche per la torre.`,
};
export async function alba(C) {
  await palco(C, 'alba'); C.music('triste'); await C.fade(0, 800); await D(C, `| L'alba. Il Rosso da una parte, il Verde dall'altra. Nessuno guarda le case.
    ioneP n| Ilaria è con Celeste, in cantina. Le ha detto di contare i passi sopra la testa.
    nivesP n| E tu dovresti essere con lei. Hai le labbra blu.
    ioneP f| Le ho sempre avute. Si intonano.
    @sfx quake ; shake .6
    brandoP n| Cominciano.`);
  const r = await C.duel('ponteU'); set('ponte12', r); await palco(C, 'ponte1'); await C.fade(0, 500);
  await D(C, r === 'win' ? `| Il paese regge. Reggono le porte di Mina, i secchi, undici pecore in salotto. Nessuno dei due colori riesce a mettere piede sul ponte.` : `| Il fienile di Ugo brucia. Brucia anche la bottega. Ma dietro le porte di Mina ci sono ancora tutti.`);
  await D(C, `fanteV s| Ci stanno bloccando! I rossi!
    fanteR s| Ci stanno bloccando! I verdi!
    brandoP a| VI STIAMO BLOCCANDO NOI!`); await C.battle('guerraU1'); healAll();
  await palco(C, 'ponte2'); C.music('guerra'); await C.fade(0, 400);
  await D(C, `| Un ragazzo verde scavalca la barricata. Avrà sedici anni. Dall'altra parte qualcuno grida di mirare alto.
    @sfx shot
    | Non hanno mirato alto.
    @pose recluta hurt
    nivesP d| È un BAMBINO! Copritemi!`);
  await minuto(C, 'barricata', { q: 'Non è di Ponteluce. Non sai nemmeno come si chiama.', no: 'Portarlo dentro. Nives sa quello che fa', scena: 'ponte2', dopo: `| Un ragazzo verde scavalca la barricata. Aren lo sta già aspettando. Lo tira giù per il bavero, faccia nella neve.
    @sfx shot
    | Il dardo passa dove c'era la sua testa, e si pianta in un sacco di farina.
    fanteV s| ...Grazie?
    arenP n| Come ti chiami?
    fanteV n| Non mi ricordo.
    ioneP c| ...
    | Ione si è appoggiata al muro. Nessuno l'ha colpita. Si guarda le mani, poi le nasconde.`, resta: `| Lo trascinano dietro le case, sotto i dardi di due eserciti.
    @passo nivesP recluta 9 90
    @pose nivesP sit
    | Nives lavora in ginocchio, con le forbici fra i denti.
    nivesP n| La gamba la tiene. Come ti chiami?
    fanteV c| Non... non mi ricordo.
    nivesP n| Te lo ricorderai. Stringi questa. È la mano di un cuoco, puoi stringere forte.` });
  await C.battle('guerraU2'); healAll(); await palco(C, 'capitani'); C.music('lama'); await C.fade(0, 400);
  await D(C, `capR a| Chi comanda, qui?
    capV a| Con chi state?
    ioneP n| Con Ponteluce.
    capR n| Non è un colore.
    ioneP n| No. È un posto. Ci si torna.
    | I due capitani sguainano le armi insieme. È la prima cosa che fanno d'accordo in undici anni.`); await C.battle('capitaniU');
  await palco(C, 'capitani2'); C.music('triste'); await C.fade(0, 700); await D(C, `| Si siedono nella neve, uno accanto all'altro, senza accorgersene. Le bandiere sono cadute. Bagnate, hanno lo stesso colore.
    capV c| Mio nonno diceva che l'ha costruito lui.
    capR c| Anche il mio.
    brandoP n| Magari erano amici.
    | Nessuno ci aveva mai pensato. Fa più male del martello.
    nivesP n| Ho quaranta feriti e due mani. Voi due, in piedi. L'acqua calda è laggiù. ROSSO, VERDE, NON MI INTERESSA. MUOVERSI.
    | A mezzogiorno non spara più nessuno. Mezzo paese brucia, l'altra metà porta i secchi.
    | Ponteluce è salva. Ricordatevelo. Quello che succede dopo non è colpa della guerra.
    ioneP n| Aren. Andiamo a casa?
    arenP f| Andiamo a casa.`); await C.fade(1, 1600); healAll();
  set('salvaU'); S.party = ['arenP', 'ioneP']; C.obj('La battaglia è finita. Torna a casa con Ione');
}

// ================================================================ Quarta parte. L'ultima sera
export async function sera(C) {
  S.flags.guerra = 2; S.flags.luce = 'primo'; S.party = ['arenP']; await C.card('Quella sera', '', 2600); await palco(C, 'sera'); C.music('ninna'); await C.fade(0, 1600);
  await D(C, `| Nevica. La tavola è apparecchiata per tre. La minestra fuma.
    ilariaB n| Ho freddo al collo.
    arenP n| La tua dov'è?
    ilariaB n| Mi piace la tua.
    arenP f| Prendi la mia. Ecco. Due giri.
    | Tocca terra lo stesso. Lei è contentissima.
    @walk arenP 13 8.4 60
    | Dalla finestra, con il vento giusto, si sente la torre.
    ilariaB f| Papà! Papà, la campana suona storta!
    arenP r| Lo so! Sono dodici anni che la aggiusto! Non si aggiusta!
    ioneP f| Allora smetti. Vieni a cena.
    arenP f| Ancora un minuto.
    | Lo dice da dietro una spalla, senza voltarsi. Una cosa che si dice cento volte.
    @music memoria
    | Ione appoggia una mano allo stipite. Si guarda le dita. Attraverso, si vede la neve.
    ioneP s| ...Oh.
    @wait 900
    | Aren sente cadere un cucchiaio. Si volta.`);
  await C.fade(1, 500); await palco(C, 'gradino'); C.music('triste'); await C.fade(0, 900);
  await D(C, `| Hanno fatto solo tre gradini. Al terzo, quello che scricchiola, lei si è seduta.
    ioneP t| Non è colpa di nessuno. Sono uscita, tanto tempo fa, e là dentro si è fermato tutto. Non sono fatta per durare, fuori. Però è durata dodici anni.
    arenP s| Di che parli? Che cosa vuol dire? Nives! Qualcuno chiami Nives!
    ioneP c| Aren.
    | Il vestito, sul gradino, si affloscia. Non c'è più nessuno, dentro.
    @wait 900
    | Ha la campanella in mano prima ancora di sapere che cosa ha visto.`);
  // Tre volte, sempre lo stesso minuto. La campanella non arriva alla quarta
  const VOLTE = [`ioneP t| Non è colpa di nessuno. Sono uscita, tanto... Aren? Perché mi guardi così?
    arenP c| Resta. Dimmi che cosa devo fare. In fretta.
    ioneP t| ...Ah. L'hai suonata.
    | Non è arrabbiata. Gli sistema il colletto, come se dovesse uscire.
    ioneP n| Quante volte?
    arenP c| Una.
    ioneP f| Allora stavolta ti dico una cosa diversa. Il pane. Il segreto era aspettare. C'era scritto, sul libro. «Lasciare riposare.»
    | Il vestito si affloscia.`, `| Questa volta non la lascia parlare. La prende in braccio e corre. Arriva fino al cancello. È leggera come un cappotto vuoto.
    ioneP n| Dove andiamo?
    arenP c| Da Nives. Alla torre. Non lo so.
    ioneP n| Aren. Lo sapevo, sai. Della campanella. Dal primo inverno.
    arenP s| ...Che cosa sapevi?
    ioneP f| Che ogni minuto era mio. Te li ho dati volentieri. ${S.flags.m_passi === 1 ? 'Quello dei passi, soprattutto.' : S.flags.m_ghiaccio === 1 ? 'Quello del ghiaccio, soprattutto.' : 'E sono stati pochi. Sei stato bravo.'}
    | Arriva al cancello con in braccio un vestito.`, `@pose arenP sit
    | Questa volta si siede. Sul terzo gradino, vicino a lei. Non la tocca, per paura di consumarla.
    ioneP f| Oh. Bravo. Ti sei seduto.
    | Nevica. Dalla porta arriva odore di minestra.
    ioneP n| C'è ancora quel ballo, in elenco.
    arenP c| Adesso. Balliamo adesso.
    ioneP t| Non ho più i piedi, Aren.
    | Lo dice ridendo. Ride davvero. È la cosa peggiore di tutte.
    ioneP f| Un'altra volta.
    | Le note della ninna nanna. Tre su, due giù. Poi le ultime due, quelle con gli occhi chiusi. Lui le sente per la prima volta. Il vestito si affloscia.`];
  let n = 0; for (; n < 3; n++) { const r = await C.choose(['Un minuto fa era qui.', 'Un minuto fa era qui. La campanella scotta.', 'Un minuto fa era qui. Sul bordo della campanella c\'è una crepa.'][n], n ? ['Ancora un minuto', 'Rimetterla in tasca'] : ['Ancora un minuto']); if (r) break; await suona(C); await palco(C, 'gradino'); C.music('triste'); await C.fade(0, 600); await D(C, VOLTE[n]); }
  set('ultimi', n); await D(C, n === 3 ? `| La alza per la quarta volta.\n@sfx smash\n| La campanella si spacca in due. Una metà cade nella neve e fa un buchino rotondo.` : `| La mano si ferma. Nella tasca, la campanella si spacca da sola, con un rumore piccolissimo. Era l'ultimo minuto. Non l'avrebbe saputo.`);
  await D(C, `| E allora il tempo fa quello che ha sempre fatto. Va avanti. Ma prima, per una volta, aspetta un momento.
    ioneP f| Aren. Dodici anni. Ho imparato a fare il pane.
    arenP c| No. No, no. La aggiusto. Aggiusto la campana, tu torni dentro solo un momento, e poi...
    ioneP t| Bada a lei. Fa freddo.
    @wait 500 ; sparisci ioneP
    | Si spegne come si spegne una candela quando qualcuno passa. Senza rumore. Sul gradino resta un vestito, e un nastro rosso.
    @wait 1200
    | «La piccola, un minuto.»
    | Aren alza gli occhi. La torre bianca è lì. È sempre stata lì.
    arenP c| «La grande, un giro.»
    @arriva nivesP 34 14 right ; arriva brandoP 34.6 15.2 right ; walk nivesP 36.2 13.4 90 ; walk brandoP 34.8 13.8 90
    nivesP d| Aren! Aren, che cosa fai con quella chiave? Aren, guardami! C'è la bambina!
    brandoP d| Fermati! Mi devi... ti devo un minuto! Te lo devo da dodici anni! PRENDILO!
    | È uno che ascolta le campane da lontano. Non li sente.`); await C.fade(1, 900);
}
export async function chiusa(C) {
  set('torreSola'); set('scalata'); await palco(C, 'chiusa'); C.music('memoria'); await C.fade(0, 900); await D(C, `| La porta si chiude alle sue spalle. Si chiude piano, come se le dispiacesse.
    @sfx smash
    nivesP d| Apri! APRI! Aren, non da SOLO!
    @sfx smash
    brandoP a| Spostati, la butto giù!
    | Dodici anni fa, per salire, erano in tre. Ed erano usciti in quattro.
    arenP c| Uno. Siamo uno.
    | Nessuna porta glielo ha chiesto.`); C.obj('Sali');
}
// Le voci sulla scala: ognuna ricorda una scelta
export const ECHI9 = [
  () => `| Al primo pianerottolo la torre ha tenuto una voce.\nioneT n| ${['La minestra è un filo?', 'Quanto è grande, il resto?', 'E come si fa a sapere dove si è?'][S.flags.fuori || 0]}\n| Aren non si ferma.`,
  () => `| Qui c'era un buco nel pavimento. Qualcuno, una volta, era caduto. Poi non più.\nbrandoU n| Quindi ti devo un minuto.\narenP c| Vedi che si può. Vedi che si può?`,
  () => `| Odore di pane bruciato, a metà di una torre.\nioneT ${S.flags.m_pane === 1 ? 'f| Davvero? È molto stabile?' : 'n| E allora?'}\narenP c| ${S.flags.m_pane === 1 ? 'Era un minuto solo. Un minuto per una risata.' : 'Allora domani lo sbagliamo in due.'}`,
  () => `| Un violino, metà delle note giuste.\nioneT f| Balliamo?\n| ${['Un\'altra volta. Ne abbiamo tantissime.', 'Ancora un minuto.', 'La prossima. Prometto.'][S.flags.ballo || 0]} La voce è la sua. Aveva ventun anni, e la sicurezza di un cretino.`,
  () => `| Quasi in cima. Tre passi piccoli, sul marmo. Uno, due, tre.\narenP c| Guarda il sinistro.\n| L'ha detto lui. Poi il piede sinistro, il suo, manca il gradino, e cade in ginocchio. Lassù non c'è nessuno a dirglielo.`,
];
export async function vetta(C) {
  await palco(C, 'vetta'); C.music('sogno'); await C.fade(0, 1200); await D(C, `| La cima. La campana grande. La corda, consumata all'altezza di una mano.
    | Davanti alla corda c'è un ragazzo con una borsa di attrezzi e il collo scoperto.
    arenP s| ...
    arenG n| Ti ho sentito salire. Il sinistro lo metti sempre male.
    arenP c| Sei la torre.
    arenG n| Sono quello che la torre si ricorda. Chi le ha chiesto se voleva uscire. Gliel'ho chiesto io, no? Con quella faccia da furbo.
    arenP c| Spostati.
    arenG n| Se la suoni, torna tutto indietro. Lei torna là dentro. Avanti e indietro. Quattrocentomila e undici.
    arenP a| E poi salgo e la tiro fuori di nuovo!
    arenG t| E poi?
    @wait 600
    | È la stessa domanda. Con lo stesso secondo giro.
    arenP c| ...
    arenG n| Lei è uscita. L'ha scelto lei. Dodici anni li ha contati uno per uno. Se suoni, glieli togli.
    arenP d| SPOSTATI!`); healAll();
  const r = await C.duel('primoU'); set('contro', r); await palco(C, 'vetta2'); C.music('triste'); await C.fade(0, 700);
  await D(C, r === 'win' ? `| Il ragazzo cade seduto. Non è ferito. Si guarda le mani, e attraverso si vede la corda.
    arenG t| Io ho diciotto anni. Aggiusto campane perché nessuno va a chiedere come stanno.
    arenG t| Tu come stai?
    | Poi non c'è più. Aren resta con la domanda.` : `| Aren è a terra. Il ragazzo gli tende una mano. È calda. È l'unica cosa calda che ha toccato da ore.
    arenG t| Scendi con me. Ci sono tre gradini, una porta e una bambina.
    arenP c| ...Lo so.
    arenG c| Lo sai. Ma vai avanti lo stesso.
    | Non è una domanda. Si fa da parte da solo. A diciotto anni non si è ancora capaci di fermare qualcuno.`);
  await D(C, `| La corda. La conosce da dodici anni. Sa benissimo che cosa fa.`);
  let sceso = 0; for (;;) { const q = await C.choose(sceso ? 'La corda è ancora lì.' : 'Fuori nevica. Sotto, qualcuno sta ancora battendo a una porta.', sceso ? ['Una volta sola'] : ['Una volta sola', 'Scendere']); if (!q) break; sceso = 1; set('sceso');
    await D(C, `@walk arenP 12 17 40
      | Scende. Uno, due, tre gradini. Da una feritoia si vede la casa.
      | Le finestre sono buie. Tutte e tre. Non sono mai state buie tutte e tre.
      | Resta lì a lungo. Pensa: scendo. Pensa: la bambina ha freddo. Pensa: preparo la cena, e domani, e dopodomani.
      | Pensa: per tutta la vita. E a questo pensiero le gambe si girano da sole.
      @walk arenP 12 9.4 40
      arenP c| Li riporto indietro. Tutti. Anche lei. Rinasce. È ovvio che rinasce.
      | Non è ovvio per niente. Una parte di lui lo sa. Non lo scriverà mai da nessuna parte.`); }
  await D(C, `arenP c| Una volta. Una volta sola.
    @arriva ilariaB 12 18 up
    ilariaB s| Papà?
    | È in fondo alla scala. Ha una sciarpa troppo lunga.
    @wait 900
    | ${S.flags.m_ghiaccio === 1 ? 'Una volta aveva gridato «torna indietro», e lei era tornata.' : S.flags.m_ghiaccio === 2 ? 'Una volta, per lei, si era buttato senza pensare. Oggi ha pensato troppo.' : 'Basterebbe voltarsi.'}
    ilariaB n| Papà, viene freddo. Vieni a cena?
    | Lui non si volta.
    arenP c| Ancora un minuto.`);
  C.music('sogno'); await C.wait(600); C.sfx('bell'); C.flash(); C.shake(1); C.post('wave', 2); C.post('sepia', .5); await C.wait(1500); C.sfx('bell'); await C.wait(1300); await C.fade(1, 1500); C.post('wave', 0); C.post('sepia', 0); set('suonata');
}
export async function epilogo(C) {
  S.flags.sembra = 'ilariaB'; S.flags.luce = null; await palco(C, 'epilogo'); C.music('brina'); await C.fade(0, 2200);
  await D(C, `| Il rumore più grande del mondo. Poi il silenzio. Altissimo.
    | La torre non c'è. Il papà non c'è. Non c'è la casa, e il terzo gradino non scricchiola più, perché non c'è un gradino.
    | Aspetta fino a sera. Hanno detto che tornavano.
    ilariaB n| ...Trentanove. Quaranta. Quaranta e uno.
    | Quaranta e uno. Quaranta e uno. Quaranta e uno.
    | Si guarda i piedi. Quello sinistro è un po' storto. Lo raddrizza.`); C.obj('Cammina');
}
export const PASSI9 = [`ilariaB n| Mamma. Il segreto non l'ho detto a nessuno.
    | Nessuno le risponde che può smettere.`, `| Nella mano ha metà di una campanella. Prova a scuoterla. Non fa niente. Un minuto non torna.
    | Scava un buco con il guanto, la mette dentro, e lo copre bene. Così nessuno la suona più.`];
export async function fine(C) {
  await D(C, `| La strada va in su. In fondo c'è una luce piccola, bassa, un po' storta.
    ilariaB n| Tre su. Due giù.
    | Le altre due non se le ricorda. Se le canta la mamma, quando torna. Quando la campana è aggiustata.
    ilariaB f| Un'altra volta.`); C.music('titolo'); await C.wait(900); await C.fade(1, 2600);
  await C.card('Uno.', '', 3800); await C.card('Il primo rintocco', minuti() > 8 ? `Fine. ${minuti()} minuti ripresi. Lei te li ha dati volentieri` : 'Fine', 4600);
  chiudi('primo', minuti() > 8); set('finita'); S.obj = ''; C.save(); C.theEnd();
}

// ================================================================ Conversazioni facoltative ai cristalli
CHATS.push(
  { id: 'pCapelli', storia: 'primo', t: 'Le forbici', who: ['nivesU'], bond: 'consultoU', if: () => F('campanella'), txt: `arenG n| Perché non te li fai tagliare da qualcuno?
nivesU n| L'unico che sapeva farlo era il medico. È partito.
arenG n| Tagliava i capelli?
nivesU n| Gambe, denti, capelli. Era un uomo pratico.
arenG n| Se vuoi provo io.
nivesU d| Tu usi una chiave da quattro chili.` },
  { id: 'pMinuto', storia: 'primo', t: 'Un minuto di debito', who: ['brandoU'], bond: 'incudineU', if: () => F('trappola'), txt: `brandoU n| Com'era?
arenG n| Che cosa?
brandoU n| Quando sono caduto.
arenG c| ...Breve.
brandoU n| Hm. Un minuto te lo devo. Ma non so come si restituisce.
arenG n| Tienilo da parte.` },
  { id: 'pContare', storia: 'primo', t: 'I cucchiai', who: ['ioneT'], bond: 'accordoU', if: () => S.flags.anno === 1, txt: `ioneT n| In locanda ci sono undici cucchiai.
arenG n| Dovrebbero essere dodici.
ioneT n| Uno lo tiene Brando nello stivale. Dice che è per le emergenze.
arenG n| Che emergenza si risolve con un cucchiaio?
ioneT f| La minestra.` },
  { id: 'pNodi', storia: 'primo', t: 'Punto croce', who: ['nivesU', 'ioneT'], bond: 'cucitoU', if: () => S.flags.anno === 2, txt: `nivesU n| La lana e le ferite si cuciono uguale. Solo che la lana non bestemmia.
ioneT n| E come si finisce?
nivesU n| Si fa un nodo e si taglia.
ioneT s| Si taglia? E il filo non resta male?
nivesU t| ...No. Resta lì. È proprio così che tiene.` },
  { id: 'pStipendio', storia: 'primo', t: 'Busta paga', who: ['nivesU', 'brandoU'], bond: 'pagaU', if: () => S.flags.anno === 2, txt: `nivesU n| Perché sei ancora qui? Dovevi fermarti una settimana.
brandoU n| C'è lo stufato sul fuoco.
nivesU n| Da un anno?
brandoU n| È uno stufato serio.` },
  { id: 'pAltalena', storia: 'primo', t: 'L\'altalena', who: ['brandoP', 'ioneP'], bond: 'dondoloUP', if: () => S.flags.guerra === 1, txt: `brandoP n| La bambina vuole un'altalena sotto la torre.
ioneP n| E tu?
brandoP n| Io reggo il ramo.
ioneP n| Brando, quella è una torre. Non ha rami.
brandoP f| Infatti reggo io.` },
  { id: 'pGrazie', storia: 'primo', t: 'Quello che manca', who: ['nivesP', 'ioneP'], bond: 'cucitoUP', if: () => S.flags.guerra === 1, txt: `nivesP n| Fammi sentire il polso.
ioneP n| Non c'è bisogno.
nivesP t| Ione. Non lo trovo.
ioneP f| È timido. Nives... i capelli, la prossima volta, tagliali un dito più lunghi dietro.
nivesP c| Perché mi dici una cosa così adesso?
ioneP n| Perché adesso mi è venuta in mente.` },
);
