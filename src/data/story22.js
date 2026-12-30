// Il mondo dopo, capitolo 3: dialoghi e conti. ATTENZIONE: è il seguito della storia principale e ne contiene la fine.
// Un'udienza in cui le testimonianze si giocano: si entra nel ricordo di qualcuno, e alla fine si sceglie se farlo vedere com'era. V() è il finale «Venti fili».
import { S } from '../state.js';
import { D, F, set } from './story.js';
import { ui } from '../ui.js';
import { CHATS } from './chats.js';
import { visti, scrivi } from './finali.js';
import { chiudi, storia } from './storie.js';

export const PALCHI22 = {};
const palco = (C, id) => PALCHI22[id](C);
export const NOMI22 = { giudiceX: 'Il giudice', elioUd: 'Elio' };
export const V = () => S.flags.mondo === 'venti';
export const conto = () => visti().seguito?.c1 === 2;

// ================================================================ Le testimonianze: 1 detta com'era, 2 abbellita
export const TESTI = {
  B: { t: 'Brando: una sera di neve', vero: 'C\'era uno sgabello libero. Sopra c\'era la sua giacca, e lui era stanco.', bello: 'Ha aperto la porta. Fuori c\'era un uomo senza faccia, perché Brando la faccia non l\'aveva vista.' },
  N: { t: 'Nives: quattro letti', vero: 'Si è seduta, e ha dormito dieci minuti.', bello: 'Ha detto che gli teneva la mano. La mano, nel ricordo, non pesava niente.' },
  Z: { t: 'Il terzo Aren: la corda', vero: 'Se n\'era accorto dalla prima volta. Contava ad alta voce per non sentire.', bello: 'Ha detto di non essersi accorto di niente, finché non è salito più nessuno.' },
};
export const detta = k => S.flags.testi?.[k], vere = () => Object.keys(TESTI).filter(k => detta(k) === 1).length;
const depone = (k, v) => { (S.flags.testi ||= {})[k] = v; ui.toast(v === 1 ? 'A verbale: <b>com\'è andata</b>' : 'A verbale: <b>com\'era meglio</b>'); };
export const meta = () => detta('Z') ? 'Pensa a che cosa chiedere. Poi parla con il giudice' : !detta('B') && !detta('N') ? 'Chiedi al giudice di chiamare un testimone' : !detta('B') || !detta('N') ? 'Manca un testimone. Parla con il giudice' : 'Tocca a chi ha fatto ricorso. Parla con il giudice';

// ================================================================ 1. Il sesto gradino
export async function inizio(C) {
  await C.card('Il mondo dopo', 'Capitolo tre. Il numero', 4200); await palco(C, 'notte'); C.music('brina'); await C.fade(0, 1500);
  if (!visti().dopo2) await D(C, `| Da qualche settimana il fiume di Ponteluce porta gente di un mondo finito. Prima Dora, che contava fino a cento. Poi l'altro Aren, che l'aveva nascosta. Hanno trovato tutti una sedia.
    | Ma qualcuno ha fatto ricorso. «Per eccesso di persone.» La firma è di Aren Solvane, e non è di nessuno dei due.`);
  await D(C, `| Di sopra, uno stivale. Poi l'altro. Poi dei passi scalzi, sulle scale.
    | Chi scende salta il sesto gradino. Il sesto scricchiola. Lo sa solo chi ci abita.`);
  C.spawn('arenZ', 19, 4.8, 'down', { a: 0, fadeTo: 1 }); await C.wait(600); await C.walk('arenZ', 16.6, 6.2, 44);
  await D(C, `arenZ n| Non volevo svegliare nessuno.
    | È scalzo, con gli stivali in mano. Ha la loro faccia, ma con meno sonno dentro. I capelli sono bianchi per metà, come se qualcuno avesse cominciato e poi si fosse stancato. La sciarpa, una volta, doveva essere rossa.
    registroX n| È lui. È quella, la mano.
    arenX2 n| Quanti siamo, adesso?
    aren n| Tre.
    arenZ n| Tre. Sì. Ho controllato.
    @walk arenZ 17.4 7.6 40
    | Va a un tavolo, uno di quelli da quattro. Si vuota le tasche con ordine. Un mestolo. Un rotolo di benda. Un tovagliolo piegato. Un pezzetto di gesso. Li mette davanti alle quattro sedie, uno per sedia.`); C.swap('vuotoUd', 'postiUd'); await D(C, `arenX2 n| Che cosa sono?
    arenZ n| Tengono il posto.
    aren n| A chi?
    @wait 700
    arenZ n| Sono quattro.
    aren n| Quattro *chi*?
    arenZ c| ...Quattro.
    @sfx door`);
  C.spawn('brando', 6.6, 6.4, 'right'); C.spawn('nives', 5.4, 7, 'right'); await D(C, `brando n| Se è per l'olio, la cucina è... 
    @emote brando !
    brando s| Aren. Hai i capelli bianchi.
    nives d| Quello non è Aren. Cioè. Quello è *un altro* Aren.
    @passo arenZ brando 2
    | Il terzo Aren gli tende la mano, con educazione.
    arenZ n| Buonasera. Lei è l'oste? Le ho lasciato i soldi sul davanzale.
    brando g| Piantala. Sono io.
    arenZ n| Piacere.
    @wait 800
    | Non è uno scherzo. L'ha detto con gentilezza, ed è questa la cosa terribile.
    nives t| Non ci riconosce.
    arenZ s| Dovrei?
    nives t| ...No. No, si figuri.
    aren d| Il ricorso l'ha fatto lei. Vuole che spariscano delle persone.
    arenZ n| Voglio che i conti tornino. Qui siete di più del dovuto. A me ne servono quattro. Se quattro escono, ci sono quattro posti.
    arenX2 a| E per chi, se non sai chi sono?
    arenZ n| Il numero me lo ricordo.
    @wait 500
    arenZ t| Vi chiedo scusa. Prima avevo provato a chiedere. L'inverno scorso ho bussato, giù, una sera di neve. Mi hanno detto che era pieno.
    @sfx smash
    | A Brando è caduto un bicchiere. Non lo raccoglie. Guarda la porta.
    arenZ n| Buonanotte. L'udienza è alle nove. Mettetevi gli stivali, sarà umido.`);
  await mattina(C);
}

// ================================================================ 2. Il fiume si alza in piedi
async function mattina(C) {
  await C.fade(1, 1200); await palco(C, 'aula'); C.music('varco'); await C.fade(0, 1400);
  await D(C, `| Alle nove il fiume si alza in piedi.
    | Lo fa con calma, come chi cede il posto. Metà di qua, metà di là: due muri d'acqua verde, con i pesci dentro che guardano fuori. In mezzo resta il letto. Sabbia, scarpe, quello che il paese ha perso in trecento anni.
    barcaiolaX a| Vent'anni di mestiere! E mi levano il mestiere in una notte!
    contadino n| Quella è la mia dentiera.
    bimba f| LE MIE SCARPE!
    @sfx bell
    soldatoX d| In piedi! Entra la corte!
    barcaiolaX n| Siamo già in piedi, caro. Dove ci sediamo, sui rospi?`);
  C.spawn('giudiceX', 24, 6.2, 'down', { a: 0, fadeTo: 1 }); await C.wait(700); await D(C, `| Dietro il banco c'è un vecchio con un cappello alto e due baffi che arrivano al colletto. Al collo ha una catena d'oro, e alla catena una chiave. Nessuno l'ha visto arrivare. Dà l'idea di essere sempre stato lì, sotto l'acqua, ad aspettare che si facesse silenzio.
    giudiceX n| Si chiede che questo mondo sia riportato al numero. Chi lo chiede?
    arenZ n| Aren Solvane.
    giudiceX n| Chi si oppone?
    aren d| Aren Solvane.
    arenX2 d| Aren Solvane.
    giudiceX n| Il cancelliere mi dica che non succede spesso.
    registroX n| Mi sto abituando, eccellenza.
    giudiceX n| Qual è, il numero?
    | Il Registro apre il libro. Tutti si voltano verso qualcosa che sta dietro il banco, in ombra. È alto come una casa. Fa un rumore di palline.
    registroX n| Il numero lo tiene lui. Da sempre. Io ho solo i nomi.
    @shake .5 ; sfx quake
    giudiceX a| Non ho dato la parola al Numero!
    | Il Numero non parla. Sottrae. Tre cose sottili si staccano dalla sua ombra, e vanno dritte verso l'ultima arrivata.
    doraX n| Perché guardano me?
    registroX s| È in fondo alla colonna! Lui comincia sempre dal fondo!
    arenZ a| No! Avevo detto *dopo*! Dopo l'udienza! È una bambina!
    @emote arenX2 !
    arenX2 d| Dora! Dietro di me!`);
  await C.battle('doraUd'); C.heal(); await palco(C, 'regole'); C.music('varco'); await C.fade(0, 700);
  await D(C, `| Le Cifre tornano nell'ombra, storte. Dora si sistema la sciarpa.
    doraX n| Io non sto in fondo. Sto *dopo*.
    giudiceX a| Il Numero aspetterà, come aspettano tutti. O lo faccio smontare.
    @wait 400
    giudiceX n| Veniamo a noi. Il ricorrente dice che questo posto ha preso gente senza averne il diritto, e che a lui il posto è stato negato. Si sentano i testimoni. L'oste. Il medico. E poi lui.
    brando n| Che cosa devo raccontare?
    giudiceX n| Niente. Qui non si racconta. Si fa vedere.
    | Tocca la sabbia con la punta del martelletto. Dove l'ha toccata, per un momento, nevica.
    giudiceX n| Entrerà nel suo ricordo. È suo, può camminarci. Può anche cambiarlo: lo fanno tutti. La gente viene qui e si vede più alta, più buona, più vicina alla porta.
    nives n| E lei se ne accorge?
    giudiceX n| Un ricordo cambiato scricchiola. Ho un ottimo udito.
    @wait 300
    giudiceX n| Il verbale però lo firmate voi. Io chiedo solo una cosa, da duemila anni: ditemi che cosa volete che resti scritto.`);
  set('aula'); C.obj(meta());
}

// ================================================================ 3. Il ricordo di Brando: un posto per tutti
export const OSPITI = {
  donna: { dove: 'tStufa', x: 9.6, y: 5.4, d: 'right', chi: 'Sara', chiede: `donna t| Ho le mani di ghiaccio. Ho suonato mezzogiorno con i guanti, e si è sentito. Mettimi al caldo. E lontano da Ugo, che fischia.`, si: `donna f| Oh. Ecco. Riecco le dita.`, no: `donna t| Qui c'è lo spiffero, Brando. Ho già dato.` },
  contadino: { dove: 'tPorta', x: 3.4, y: 9.8, d: 'right', chi: 'Ugo', chiede: `contadino n| Voglio vedere la porta. Aspetto uno che mi deve un ombrello. Se entra, lo voglio guardare in faccia.`, si: `contadino g| Perfetto. Da qui non mi scappa.`, no: `contadino a| E da qui come la vedo, la porta? Con la fede?` },
  minatore: { dove: 'tStorto', x: 12.2, y: 9.4, d: 'right', chi: 'Berto', chiede: `minatore n| Siamo in tre. Gli altri due stanno pestando gli stivali. Occupano molto, sia gli altri due che gli stivali.`, si: `minatore f| Ci stiamo tutti. Pende, ma tanto pendiamo anche noi.`, no: `minatore n| In tre? A questo tavolo? Uno ce lo teniamo in braccio?` },
  fabbro: { dove: 'tAngolo', x: 15.6, y: 5.4, d: 'right', chi: 'Mina', chiede: `fabbro n| Un posto dove nessuno mi chieda di aggiustargli niente. In dieci passi, da quella porta, me l'hanno chiesto in quattro.`, si: `fabbro c| Il silenzio. Che bella invenzione.`, no: `fabbro a| Qui la gente passa. E se passa, porta una pentola rotta.` },
};
export const seduti = () => Object.keys(OSPITI).filter(k => S.flags.posti?.[k]), inMano = () => S.flags.inmano;
export async function ricordoB(C) {
  C.music('ninna'); S.flags.posti = {}; delete S.flags.inmano;
  await D(C, `| La sabbia diventa pavimento. Fuori nevica, una neve grossa e lenta. È gennaio. La stufa tira male, la minestra è venuta bene, e Brando è in piedi dalle cinque.
    brando n| È quella sera.
    | La voce del giudice arriva da lontano, come attraverso una parete.
    giudiceX n| Faccia quello che ha fatto.
    brando n| Quello che ho fatto è trovare un posto a tutti.`); C.obj('È una sera di neve. Parla con chi aspetta, poi accompagnalo al tavolo giusto');
}
export const ospite = k => async C => { const o = OSPITI[k]; if (S.flags.posti[k]) return D(C, o.si); S.flags.inmano = k; await D(C, `${o.chiede}\n| ${o.chi} segue Brando, con il cappotto ancora addosso.`); C.obj(`Accompagna ${o.chi} a un tavolo`); };
export const tavolo = (id, sposta) => async C => {
  const k = inMano(), chi = seduti().find(q => OSPITI[q].dove === id); if (chi) return D(C, `| Questo è di ${OSPITI[chi].chi}.`); if (!k) return D(C, `brando n| Libero. Per ora.`);
  if (OSPITI[k].dove !== id) return D(C, OSPITI[k].no);
  S.flags.posti[k] = 1; delete S.flags.inmano; sposta(k); C.sfx('ok'); await D(C, OSPITI[k].si); const n = seduti().length; C.obj(n < 4 ? `Trova un posto a tutti (${n} su 4)` : 'Bussano'); if (n === 4) await bussano(C);
};
export const seggio = C => detta('B') ? D(C, `| Lo sgabello. La giacca di Brando è tornata al suo posto. Però adesso è piegata, e pronta a spostarsi.`) : S.eroe === 'brando' ? D(C, `brando n| La mia giacca. Sta su questo sgabello da ottobre. Quando serve, la tolgo.`) : D(C, `| Uno sgabello con sopra una giacca. A guardarla, è lì da un bel po'. Ha preso la forma.`);
async function bussano(C) {
  await palco(C, 'porta'); C.music(null); await C.fade(0, 500);
  await D(C, `| Quattro tavoli, quattro tavoli pieni. C'è vapore sui vetri. Brando si appoggia al bancone. Gli fanno male i piedi, e non se ne vergogna.
    @sfx knock
    @emote brando !
    | Bussano. Due colpi, piano. Chi bussa così ha già pensato che gli diranno di no.
    @wait 700
    | Nel ricordo si fermano tutti: Ugo col cucchiaio a mezz'aria, Sara con le mani sulla stufa. Aspettano Brando. Lui si volta un attimo, verso lo sgabello.`);
  const r = await C.choose('Fuori nevica, e qualcuno ha bussato. Che cosa fa vedere Brando?', ['«Siamo pieni.»', '«Avanti! Ci si stringe.»']); C.scene();
  if (r === 0) { await D(C, `brando n| Siamo pieni.
    | L'ha gridato dal bancone. Non è andato ad aprire.
    @wait 700
    | Da dietro la porta arriva una voce. È roca, e troppo gentile.
    arenZ n| Anche per uno solo?
    brando n| Mi dispiace. Al mulino fanno posto nel fienile.
    @wait 900
    arenZ n| Capisco. Buona serata.
    | Passi nella neve. Undici. Poi la neve si mangia anche quelli.
    brando t| C'era lo sgabello.
    @wait 500
    brando t| C'era uno sgabello, e sopra c'era la mia giacca. Per far sedere quell'uomo dovevo fare quattro passi e prendere una giacca. Non ero arrabbiato. Non ero cattivo. Ero *stanco*.
    brando c| Non sono neanche andato a vedere che faccia aveva.`); depone('B', 1); }
  else { await D(C, `brando f| Avanti! Entri, entri, ci si stringe!
    @sfx door ; shake .3`); const u = C.spawn('sicario', 9.4, 10.8, 'up', { a: 0, fadeTo: .85 }); void u; await D(C, `| La porta si apre. Sulla soglia c'è un uomo con la neve sulle spalle. Ha un cappuccio, e sotto il cappuccio non c'è niente. Brando la sua faccia non l'ha mai vista, e il ricordo non sa che cosa metterci.
    @sfx quake
    | Le travi scricchiolano. Ugo sorride. Sara sorride. Sorridono tutti, nello stesso modo, con gli stessi denti.
    brando t| Si sieda. Prego. Si... 
    giudiceX n| Basta così.
    @wait 500
    giudiceX n| Questo non è un ricordo. È un rimorso. Gli somiglia molto, ma non ci si può sedere sopra.
    @sparisci sicario
    brando t| ...Ho detto che eravamo pieni. Volevo vedere com'era, dirgli di sì.`); depone('B', 2); }
  await C.fade(1, 700); await dopoB(C);
}
async function dopoB(C) {
  PALCHI22.fuori(C); await palco(C, 'aulaB'); C.music('varco'); await C.fade(0, 800);
  await D(C, detta('B') === 1 ? `| La neve si scioglie nella sabbia. Brando ha in mano la giacca. È venuta via con lui.
    giudiceX n| A verbale. Una giacca.
    @wait 500
    arenZ n| Era lei. La voce dietro la porta.
    brando t| Ero io.
    arenZ n| Undici passi. Li ho contati anch'io. All'undicesimo mi sono detto: se si apre, torno indietro.
    brando t| Non si è aperta.
    arenZ n| No.
    | Non c'è rabbia, in quello che dice. Sta solo rimettendo una cosa in fila con le altre.` : `| La neve si scioglie nella sabbia. Brando ha in mano la giacca. È venuta via con lui.
    giudiceX n| A verbale, una porta aperta. La teniamo per quello che è.
    arenZ n| Era lei. La voce.
    brando t| Quella vera, sì.
    arenZ n| Nel suo ricordo mi ha fatto entrare. È stato gentile. Mi dispiace che non ci fossi.`);
  if (!conto()) await D(C, `contadino s| Un momento. Io, lì dentro, ho detto la *parola*! Il coso! Quello per la pioggia! L'ho detto giusto!
    barcaiolaX n| E com'era?
    @wait 600
    contadino t| ...Era bellissima.`);
  await D(C, `@sfx wind
    @emote brando !
    brando a| EHI!
    | Una Cifra è sgusciata fuori dall'ombra. Ha preso la giacca per una manica e corre verso il muro d'acqua, con i suoi due zeri dietro.
    soldatoX d| Furto di prova! In flagranza!
    nives d| Se sparisce la giacca, sparisce anche il posto!`);
  await C.battle('giaccaUd'); C.heal(); await palco(C, 'aulaB'); C.music('varco'); await C.fade(0, 600);
  await D(C, `| La giacca è bagnata, e le manca un bottone. Brando se la mette sotto il braccio.
    giudiceX n| Il Numero cancella le prove. È la prima volta che lo vedo *preoccupato*.
    arenZ n| Io non gli ho chiesto questo.
    giudiceX n| Lei gli ha chiesto di far tornare un conto, giovanotto. Il resto lo fa da solo.`);
  set('giacca');
}

// ================================================================ 4. Il ricordo di Nives: quattro letti
export const LETTI = [
  { chi: 'La piccola Norina', febbre: 3, dire: [`| Norina ha sei anni e un dente che balla. Scotta. Nives le cambia la pezza sulla fronte.\nnives n| Conta le travi con me. Una. Due.`, `| Norina dorme con la bocca aperta. Il dente balla a ogni respiro.`, `| La pezza è già tiepida. Nives la cambia di nuovo.`] },
  { chi: 'Il mugnaio', febbre: 2, dire: [`| Il mugnaio parla di farina. Ce l'ha con un sacco che non torna.\nnives n| Lo cerchiamo domani, il sacco. Beva.`, `| Il mugnaio beve, sputa, si scusa, e beve ancora.`, `| Il mugnaio ha trovato il sacco. Adesso ce l'ha con i topi.`] },
  { chi: 'Elio', febbre: 4, elio: 1, dire: [`elioUd f| Dottoressa. Ma lei non dorme mai?
nives n| Quando avete finito voi.
elioUd r| Allora mi sbrigo.
| Ha diciannove anni. Sorride con le labbra spaccate.`, `elioUd n| La sciarpa me l'ha fatta mia madre. Punge. Non glielo dica.
nives n| Segreto medico.
| Gli bagna le labbra. La fronte è come una stufa. L'acqua non le fa niente.`, `elioUd c| ...è già mattina?
nives n| Quasi.
| Non è vero. Lo sanno tutti e due.`, `| Elio non risponde. Respira in fretta, come uno che corre in salita.
nives t| Piano. Piano. Non c'è nessuno da raggiungere.`] },
  { chi: 'La maestra', febbre: 3, dire: [`| La maestra corregge compiti che non ci sono. Nives le toglie di mano una matita immaginaria.\nnives n| Tutti promossi. Dorma.`, `| La maestra trema. Un'altra coperta.`, `| Adesso trema meno.`] },
];
const ORE = ['Le dieci', 'Mezzanotte', 'Le due', 'Le tre', 'Le quattro', 'Le cinque'];
const mostra = i => '●'.repeat(Math.min(5, S.flags.febbre[i])) + '○'.repeat(5 - Math.min(5, S.flags.febbre[i]));
const turno = C => C.obj(`${ORE[S.flags.ora]}. Scegli da chi andare.\n${LETTI.map((l, i) => `${mostra(i)} ${l.chi}`).join('\n')}`);
export async function ricordoN(C) {
  C.music('ninna'); S.flags.febbre = LETTI.map(l => l.febbre); S.flags.ora = 0; S.flags.giri = [0, 0, 0, 0];
  await D(C, `| Marzo. Un fienile, quattro letti, una febbre che ha preso mezzo paese. Tre settimane che va avanti. Stanotte è la notte.
    nives n| Lo so, che notte è.
    giudiceX n| Può fermarsi quando vuole.
    nives d| No. Non mi sono fermata neanche allora.
    ${V() ? 'nives n| Le pietre chiudono i tagli. Le febbri no. Per le febbri ci sono l\'acqua e le gambe.' : 'nives t| Con le pietre ci mettevo un minuto. Adesso ho l\'acqua, le pezze e le gambe.'}
    | Quattro letti e due mani. Mentre sta da uno, gli altri tre peggiorano.`); turno(C);
}
export const letto = i => async C => {
  const L = LETTI[i], G = S.flags.giri, f = S.flags.febbre; await D(C, L.dire[Math.min(G[i], L.dire.length - 1)]); G[i]++;
  for (let j = 0; j < 4; j++) f[j] = Math.max(LETTI[j].elio ? 4 : 1, Math.min(5, f[j] + (j === i ? LETTI[j].elio ? 0 : -2 : 1)));
  const s = f.findIndex((v, j) => v >= 5 && j !== i && !LETTI[j].elio); S.flags.ora++; C.sfx('time');
  if (S.flags.ora < ORE.length) { if (s >= 0) await D(C, `| Dall'altra parte del fienile, ${LETTI[s].chi.replace(/^(La|Il) /, q => q.toLowerCase())} chiama. Non grida. È peggio.`); return turno(C); }
  await minuto(C);
};
async function minuto(C) {
  const e = S.flags.giri[2]; await palco(C, 'sedia'); C.music(null); await C.fade(0, 700);
  await D(C, `| Le cinque e mezza. Fuori il buio comincia a essere meno buio. ${e > 3 ? 'Nives è stata da Elio quasi tutta la notte. Non è servito. Gli altri tre hanno chiamato, e lei ha corso.' : e ? 'Nives ha fatto il giro dei letti tutta la notte. Da Elio tornava, e la fronte era sempre uguale.' : 'Nives ha fatto il giro di tre letti. Dal quarto non è mai passata. Lo sa. Lo sapeva anche allora, a ogni giro.'}
    | Norina respira. Il mugnaio respira. La maestra respira.
    nives c| Mi siedo un minuto.
    @pose nives sit
    @wait 900
    | Il ricordo si ferma lì, sulla sedia. Aspetta che lei gli dica come continuare.`);
  const r = await C.choose('Quando è venuta la luce, i respiri erano tre. Che cosa fa vedere Nives?', ['«Dormivo.»', '«Gli tenevo la mano.»']); C.scene();
  if (r === 0) { await D(C, `nives t| Dormivo.
    @wait 700
    | La testa contro il muro. La bocca un po' aperta. Dieci minuti, forse meno. Nel ricordo non succede niente: la luce si sposta di un palmo sulla parete, e basta.
    | Poi Nives si sveglia. Conta i respiri, come faceva ogni volta, prima ancora di aprire gli occhi. Uno. Due. Tre.
    @pose nives -
    nives t| Sua madre mi ha chiesto se aveva detto qualcosa. Le ho risposto che non lo sapevo, perché ero uscita a prendere l'acqua.
    nives c| Non è vero. Stavo dormendo a un metro da lui. È la prima volta che lo dico.`); depone('N', 1); }
  else { await D(C, `nives n| Ero lì. Gli tenevo la mano.
    | Nel ricordo Nives si alza e va al letto di Elio. Gli prende la mano. È una bella scena. C'è anche una luce giusta.
    elioUd f| Grazie, dottoressa.
    @sfx quake
    | Il pavimento scricchiola. La mano non pesa niente. Elio sorride, ma con la bocca di qualcuno che non ha mai avuto le labbra spaccate.
    @emote nives …
    nives t| ...Non parlava così.
    giudiceX n| No.
    nives t| Avrebbe detto una scemenza. Mi avrebbe chiesto se dormivo mai.`); depone('N', 2); }
  C.swap('letto2', 'malatoUd0'); await C.wait(700); await C.fade(1, 800); await dopoN(C);
}
async function dopoN(C) {
  PALCHI22.fuori(C); await palco(C, 'aulaN'); C.music('varco'); await C.fade(0, 800);
  await D(C, `giudiceX n| A verbale. ${detta('N') === 1 ? 'Dieci minuti.' : 'Una mano. La teniamo per quello che è.'}
    | Nives si guarda le mani. Nessuno dice niente. Brando le ha messo sulle spalle ${detta('B') ? 'la giacca, ancora umida' : 'il suo grembiule, che è la cosa più calda che ha'}.
    @passo arenZ nives 2
    arenZ n| Posso farle una domanda?
    giudiceX n| Può.
    arenZ n| Basterebbe una corda. Una sola volta. Tornerebbe a quella sera, e starebbe sveglia. Non vorrebbe?
    nives t| Ogni notte.
    arenZ s| Allora perché non...
    nives n| Norina ha perso il dente, ieri. È venuta a farmelo vedere. Aveva corso, e l'ha tenuto in pugno per tutta la strada, e quando ha aperto la mano c'era il segno.
    @wait 500
    nives d| Se torno a quella notte, quel dente non è mai caduto. E lei quella corsa non l'ha fatta. Elio mi manca. Ma non lo compro con il dente di Norina.
    @wait 700
    arenZ t| Io non ci ho pensato, ai denti.
    | Torna al suo posto. Prima di sedersi conta le quattro cose che ha portato in tasca. Le conta due volte.`);
}

// ================================================================ 5. Il ricordo del ricorrente: come sempre
const SALGONO = ['arenM', 'nives', 'brando', 'latta'], NUM = ['Nessuno', 'Uno', 'Due', 'Tre', 'Quattro'];
export const giro = () => S.flags.giroUd || 0, salgono = () => SALGONO.slice(0, 4 - giro());
export const COSE22 = [['foglio', 9.4, 13.2, `| Un tovagliolo, piegato in quattro. Qualcuno ci teneva moltissimo che fosse piegato bene.`], ['cucchiaiX', 14.4, 14, `| Un mestolo. Ha una tacca sul bordo, come se l'avessero battuto tante volte sulla stessa pentola.`], ['bendaUd', 9.8, 16, `| Una benda. Il nodo è fatto male. Ha tenuto lo stesso.`], ['quadratino', 14.2, 16.6, `| Un pezzetto di gesso, consumato fino a un dito.`]];
export async function ricordoZ(C) {
  S.flags.giroUd = 0; C.music('sogno');
  await D(C, `| È sempre la stessa torre. È sempre la stessa campana.
    giudiceX n| ${V() ? 'Questa torre, nel vostro mondo, nessuno se la ricorda. Nel suo c\'è solo questa.' : 'Alcuni di voi l\'hanno vista. Voi avete tagliato un filo. Lui ha tirato una corda.'}
    arenZ n| Questo lo so fare a memoria.
    | Si mette la maschera. È bianca, leggera, crepata su una guancia. Dietro si sente solo il respiro.`); await sale(C);
}
async function sale(C) {
  const n = 4 - giro(); C.obj(n ? 'Qualcuno è salito fin quassù. Ascoltali, poi tira la corda' : 'Tira la corda');
  await D(C, n ? `| ${['Salgono in quattro. Come sempre.', 'Salgono in tre. Come sempre.', 'Salgono in due. Come sempre.', 'Ne sale uno. Come sempre.'][giro()]}` : `| Non sale nessuno.
    @wait 900
    | Aspetta. Si aggiusta la maschera, nel caso.
    @wait 900
    | Non sale nessuno. Come...`);
}
export const VOCI = {
  arenM: [`arenM n| Ehi. Tu, vicino alla corda. Siamo in quattro, e siamo stanchi. C'è un posto dove sedersi?\ncampanaro c| Fra poco.`, `arenM n| Siamo in tre. Però ho preparato quattro tazze. Ti è mai capitato?\ncampanaro c| Sì.`, `arenM n| Siamo in due. Lei dice che siamo sempre stati in due.\ncampanaro c| E tu?\narenM t| Io ho questo mestolo.`, `arenM n| Sono solo io. È buffo: ho la voce di uno che è abituato a parlare con qualcuno.\n@wait 600\narenM t| Senti. Se ti fermassi, che cosa succede?\ncampanaro c| Li perdo.\narenM s| Chi?`],
  nives: [`nives n| Ha le mani spellate. Si sieda, gliele fascio.\ncampanaro c| Dopo.\nnives a| Dite tutti «dopo».`, `nives n| Quelle mani. Me le dia.\nnives t| ...Volevo chiederle una cosa di qualcuno. Mi è passata di mente. Era uno gentile, con la testa quadrata.`, `nives n| Le mani. Per favore.\ncampanaro c| Dopo.\nnives t| Chi è che cucina, da noi? Qualcuno cucinava. Io brucio l'acqua.`],
  brando: [`brando f| Ho della minestra nella borraccia. È tiepida. Ne vuole?\ncampanaro c| Non ho fame.\nbrando n| Quello non c'entra.`, `brando n| C'era uno che chiedeva sempre se avevamo cenato. Chi era? Ce l'ho sulla punta della lingua.\ncampanaro c| Non lo so.\nbrando t| Peccato. Era una bella domanda.`],
  latta: [`latta n| HAI GIÀ CENATO?\ncampanaro c| ...\nlatta n| RISPOSTA NON PERVENUTA. TI TENGO DA PARTE IL PANE.`],
};
export const voce = k => C => D(C, VOCI[k][Math.min(giro(), VOCI[k].length - 1)]);
export const corda = async C => {
  const g = giro(); if (g < 4) {
    const t = await C.choose(g ? 'La corda è lì. Gli sta perfettamente in mano.' : 'La corda è ruvida, e tiepida.', ['«Ancora una volta.»', 'Aspettare un momento']); if (t) return D(C, `| Aspetta. ${g < 3 ? 'Parlano fra loro, a bassa voce. Uno ride. Lui non riesce a sentire che cosa dicono.' : 'Il ragazzo si siede su un gradino. Si volta due volte, come se dietro di lui dovesse arrivare qualcuno.'}`);
    C.scene(); C.pose(S.eroe, 'cast'); C.sfx('bell'); C.flash(); C.post('wave', 2); C.shake(.8); await C.wait(1000); C.pose(S.eroe, null); C.sfx('bell'); await C.fade(1, 900); C.post('wave', 0); S.flags.giroUd = g + 1; PALCHI22.sali(C); await C.fade(0, 900);
    await D(C, `| Un rintocco. Si ricomincia. Per terra è rimasto ${['un tovagliolo', 'un mestolo', 'un rotolo di benda', 'un pezzetto di gesso'][g]}. Non sa di chi sia.`); return sale(C);
  }
  C.scene(); await D(C, `| Prende la corda. Tira.
    @wait 900
    | La campana non suona.
    | Tira ancora. Si appende con tutto il peso. La campana non è rotta. È solo che non c'è più nessuno per cui ricominciare.
    @wait 700
    | Allora si toglie la maschera. Raccoglie quattro cose da terra. E per la prima volta, dopo non sa quante volte, scende le scale.`); await palco(C, 'scende'); C.music('triste'); await C.fade(0, 800);
  const r = await C.choose('Il giudice chiede una cosa sola: «Quando se n\'è accorto?» Che cosa resta scritto?', ['«Dalla prima volta.»', '«Quando non è salito più nessuno.»']); C.scene();
  if (r === 0) { await D(C, `arenZ c| Dalla prima volta.
    @wait 800
    arenZ t| Mancava quello che chiede se hai cenato. L'ho visto subito. E ho detto «tre, come sempre». Ad alta voce, per non sentire.
    arenZ t| Poi ho tirato di nuovo. Per riprenderlo. E ne ho perso un altro. Allora ho tirato per riprendere tutti e due.
    @wait 500
    arenZ c| Non ho perso il conto. Io il conto l'ho *tenuto*. È l'unica cosa che ho tenuto.`); depone('Z', 1); }
  else { await D(C, `arenZ n| Quando non è salito più nessuno. Prima non... non me n'ero accorto.
    @sfx quake
    | La torre scricchiola. Tutta, dalle fondamenta.
    giudiceX n| Lei contava ad alta voce, giovanotto.
    arenZ t| ...
    giudiceX n| Lo fa chi sa già che il conto è sbagliato. Comunque. La teniamo per quello che è.`); depone('Z', 2); }
  await C.fade(1, 900); await visto(C);
};

// ================================================================ 6. Quattro posti
// Finito l'ultimo ricordo si torna liberi: la richiesta di Aren si fa quando si vuole, parlando con il giudice
async function visto(C) {
  PALCHI22.fuori(C); await palco(C, 'aulaZ'); C.music('memoria'); await C.fade(0, 1000);
  await D(C, `| Il letto del fiume è silenzioso. Anche i pesci, dietro il vetro d'acqua, si sono fermati.
    @wait 600
    | Nives si è alzata in piedi da un pezzo. Brando ha la giacca stretta con tutte e due le mani.
    brando t| Quelli della torre. Eravamo noi.
    nives t| Gli ho chiesto le mani tre volte.
    arenZ s| Lei?
    @passo nives arenZ 3
    nives d| Adesso me le dà.
    | Il terzo Aren guarda le sue mani come se fossero di un altro. Poi gliele porge. Sono spellate. Lei tira fuori una benda dalla tasca. È identica a quella che lui porta in giro da un mondo intero.
    ${V() ? `@emote ione …
    ione t| Io... nella torre c'ero? Mi sembra che ci fosse una voce, sotto la campana.
    arenZ t| È per te che ho tirato la prima volta. Di te mi ricordo. Il destro.
    ione s| ...Il destro, sì. Come fa a saperlo?` : `arenZ t| C'era anche una ragazza, sotto la campana. Di lei mi ricordo. È per lei che ho tirato la prima volta.
    aren t| Io le ho detto «domani».
    arenZ t| E lei?
    aren t| Ha sorriso. Ha detto che andava bene.
    @wait 600
    arenZ t| A me ha detto: «Lo dici sempre così».`}
    @wait 500
    giudiceX n| La corte si ferma un momento. Poi mi serve una richiesta. Pensateci bene, che la scrivo a penna.`);
}
export async function finale(C) {
  await palco(C, 'aulaZ'); C.music('memoria'); await C.fade(0, 900);
  await D(C, `giudiceX n| La corte ha visto. Un posto negato per una giacca. Una notte che non si può rifare. Una corda.
    giudiceX n| Il ricorrente chiede quattro posti. Chi si oppone ha qualcosa da chiedere?`);
  const L = [['«Che resti a cena. Uno alla volta, un posto si trova.»', 0], ['«Il numero è sbagliato. Lo si rifaccia.»', 1]]; if (vere() === 3) L.push(['«Quei quattro posti non sono vuoti. Siamo noi.»', 2]);
  const r = L[await C.choose('Che cosa chiede Aren al giudice?', L.map(q => q[0]))][1]; S.flags.sceltaUd = r; C.scene();
  await D(C, [`aren n| Che resti a cena.
    giudiceX s| Non è una richiesta che si faccia a una corte.
    aren n| Non la faccio alla corte.
    | Si volta verso il terzo Aren.
    aren n| Tu volevi quattro posti, e nel frattempo sei rimasto in piedi. Per un inverno intero. Comincia da uno. Il tuo.
    arenZ t| E gli altri?
    aren n| Domani ne cerchiamo un altro. Poi un altro. Ci si mette di più. Però uno intanto si siede.
    @passo brando arenZ 2
    brando n| Lo sgabello è libero. Ho tolto la giacca. Ci ho messo quasi un anno, a fare quattro passi.
    @wait 700
    arenZ t| ...Ritiro il ricorso.`, `aren d| Il numero è sbagliato.
    registroX s| Il numero non può essere sbagliato. È il *numero*.
    aren n| Chi l'ha contato?
    | Nessuno risponde. Il Registro sfoglia all'indietro. Sfoglia parecchio.
    registroX n| ...Non c'è scritto.
    aren d| Allora lo si rifà. Dora sta dopo il numero, e c'è. L'altro me stesso è doppio, e c'è. Quello lì è il terzo, e ha i piedi gelati. Un numero che non conta chi ha i piedi gelati non mi serve.
    nives n| Io mi fido di una bilancia solo se sale e scende.
    @wait 500
    giudiceX n| In duemila anni nessuno mi aveva mai chiesto un riconteggio.
    giudiceX n| Avrei detto di sì. Aspettavo.
    arenZ t| Se il numero cambia... non c'è più niente da togliere.`, `aren n| Mi dai quelle quattro cose?
    | Il terzo Aren esita. Poi le mette sul banco, in fila.
    @passo brando arenZ 2
    | Brando prende il mestolo. Passa il pollice sulla tacca, senza guardare.
    brando t| È il mio. Lo perdo sempre. Questa l'ho fatta battendolo sul bordo della pentola. Tre colpi. Vuol dire che è buona.
    nives n| La benda è mia. Il nodo no. Quello l'ha fatto un bambino, a qualcuno che gli voleva bene.
    aren n| Il gesso è mio. Ce l'ho in tasca da sempre, e non so mai quando ce l'ho messo.
    ${V() ? `latta n| QUEL TOVAGLIOLO È PIEGATO CORRETTAMENTE.
    @passo latta arenZ 2
    latta n| HAI GIÀ CENATO?` : `| Teo si è fatto avanti. Ha in mano un tovagliolo uguale, e non riesce a parlare.
    teo t| È di Latta. Lo... lo piega lui così. Lo piegava. Adesso è alla finestra. Se vuole gliela faccio conoscere, la sua domanda.`}
    @wait 900
    arenZ t| Brando.
    arenZ t| Nives.
    arenZ t| Latta.
    | Li dice piano, uno alla volta, come si rimettono i piatti in una credenza.
    arenZ c| E io. ...Quattro. Erano *quattro*. Ce l'avevo giusto.
    aren n| Ce l'avevi giusto. Solo che non serviva togliere nessuno.`][r]);
  await D(C, `giudiceX n| La corte prende atto. Il procedimento è sospeso, e il mondo resta com'è.
    @shake .8 ; sfx quake
    | Dietro il banco, le palline cominciano a correre. Tutte insieme.
    registroX s| Eccellenza. *Lui* non sospende.
    giudiceX a| Glielo ordino!
    registroX t| Non sa che cosa vuol dire. Sa solo finire il conto.`);
  C.music(null); C.shake(1.4); C.sfx('smash'); await D(C, `| Il Numero esce dall'ombra. È un abaco grande come una casa, con due occhi in mezzo alle palline. Non è cattivo. Non è niente. Ha un conto aperto, e intende chiuderlo.
    doraX n| Adesso guarda *tutti*.
    @walk arenZ 24.6 11.6 80
    arenZ d| L'ho chiamato io.
    arenX2 n| Allora ci dai una mano.
    arenZ n| Me l'hanno appena fasciata.
    nives d| Tiene.`);
  await C.join('arenZ', 22); PALCHI22.schiera(C); C.heal(); await C.battle('numeroUd'); C.heal(); await riconta(C, r);
}

// ================================================================ 7. Uno in meno
async function riconta(C, r) {
  await palco(C, 'riconto'); C.music('memoria'); await C.fade(0, 1000);
  await D(C, `| Le palline sono sparse nella sabbia. I bambini le raccolgono. Il Numero è seduto, con le aste storte, e per la prima volta nella sua esistenza segna zero.
    giudiceX n| Cancelliere. Rifaccia il conto. A mano.
    registroX n| Tutto?
    giudiceX n| Ha altri impegni?
    @wait 500
    | Il Registro conta. Conta il paese, il porto, la Marca. Conta Dora, che non smette di muoversi. Conta tre Aren, e non gli trema la voce. Ci mette tutto il pomeriggio.
    @env tramonto
    registroX s| ...Non torna.
    nives d| Ce n'è di troppo?
    registroX t| No. Ce n'è uno in *meno*.
    @wait 800
    giudiceX n| Ripeta.
    registroX t| Questo mondo non ha mai avuto gente in più. Ha sempre avuto un posto vuoto. Dall'inizio. È la riga uno. È bianca. Io... credevo che fosse il margine.
    ${V() ? `giudiceX t| Il mio primo verbale. Un inverno, poca gente, un bambino che non si trova. Poi, più niente.
    ` : `aren s| «Avevano perso un bambino, e non volevano che succedesse più.» L'ha detto la torre, alla fine. L'hanno costruita per questo.
    `}arenZ t| Allora non contava per togliere. Contava perché gliene mancava *uno*.
    | Il vecchio, dietro il banco, non dice niente. Si è portato la mano al collo, dove c'è la chiave.`);
  await cena(C, r);
}
async function cena(C, r) {
  await C.fade(1, 1000); await palco(C, 'cena'); C.music('festa'); await C.fade(0, 1100);
  await D(C, `| Il fiume, per quella sera, resta in piedi. «Finché non ho finito il verbale», ha detto il giudice. Brando gli ha portato giù un piatto, e lui l'ha messo a verbale.
    | Di sopra, invece, ci sono tre Aren e uno sgabello.
    brando n| Si accomodi.
    arenZ n| Sicuro?
    brando n| È da ottobre che è occupato da una giacca. È ora che cambi compagnia.
    @wait 600
    | Il terzo Aren si siede. Lo sgabello non fa nessun rumore.
    ${['arenZ n| Sono uno.\n    doraX n| Per stasera va bene uno. Domani si vede.\n    | Sul tavolo ci sono ancora il mestolo, la benda, il tovagliolo e il gesso. Nessuno li sposta. Ogni tanto qualcuno ci guarda, e poi guarda Brando.', 'registroX n| Il nuovo numero l\'ho scritto a matita.\n    arenX2 n| Sbiadisce.\n    registroX n| Appunto. Così ogni tanto si ricontrolla.\n    | Dora ha chiesto di tenere una pallina dell\'abaco. Dice che è l\'uno.', `brando n| Assaggi. Tre colpi, vede? È buona.\n    | Il terzo Aren tiene il mestolo con due mani.\n    arenZ t| Brando.\n    brando n| Che c\'è?\n    arenZ f| Niente. Provavo.\n    arenZ f| Nives.\n    nives n| Mangia.`][r]}
    ${V() ? `latta n| HAI GIÀ CENATO?
    arenZ t| No.
    @wait 500
    arenZ f| Sto cenando adesso.
    latta f| BENE.` : `| A un certo punto il terzo Aren si alza, e porta il tovagliolo alla finestra. Lo appoggia sulle ginocchia di Latta, accanto all'altro. Sono piegati nello stesso modo.
    arenZ t| No. Non avevo ancora cenato. Scusa se ci ho messo tanto a rispondere.`}
    arenX2 n| Dove dormi?
    arenZ n| Di sopra. Quella camera è pagata fino a domani.
    aren n| E dopodomani?
    @wait 500
    arenZ s| ...Non ci avevo mai pensato, a dopodomani.`);
  await porticina(C, r);
}
async function porticina(C, r) {
  await C.fade(1, 1200); await palco(C, 'porticina'); C.music('brina'); await C.fade(0, 1400);
  await D(C, `| Notte. Il letto del fiume è blu. Il giudice è rimasto solo, col piatto vuoto e il verbale chiuso. I tre Aren sono scesi a riprendere il piatto. Dora doveva essere a letto.
    doraX n| Shh.
    aren n| Che c'è?
    doraX n| Bussano.
    @wait 900
    @sfx knock
    | È vero. Tre colpetti. Non vengono da sopra. Vengono dal pilone del ponte, da una porticina di legno che nessuno ha mai saputo che ci fosse. È alta un metro.
    arenZ n| È qualcuno di basso.
    giudiceX t| ...Quella porta è agli atti da duemila anni. «Una porta, chiusa.» Non c'è scritto altro.
    arenX2 n| E la chiave?
    | Il vecchio si sfila la catena dalla testa. Il cappello gli cade. Sotto è spettinato.
    giudiceX t| Me l'hanno data con il cappello. Ho chiesto che cosa aprisse. Mi hanno detto: «Speriamo niente».
    @wait 600
    | Aren prende la chiave. È minuscola, in confronto alla catena. È una chiave da bambini.
    @walk aren 34 9.4 40
    @sfx door`);
  C.shake(.3); await D(C, `| Dietro la porta c'è una scala. Scende sotto il fiume. È buia, e viene su un'aria tiepida, di posto chiuso, di coperte.
    @wait 800
    | In fondo, qualcuno conta.
    @wait 700
    | È una voce piccola, un po' roca, di chi conta da moltissimo e non ha mai barato.
    | «...undicimilanovecentonovantotto. Undicimilanovecentonovantanove. Dodicimila.»
    @wait 900
    @emote doraX !
    doraX s| È bravissimo.
    | La voce si ferma. Ha sentito la porta. Quando riprende è vicina, molto più vicina, appena sotto l'ultimo gradino che si vede.
    @wait 1000
    | «Posso uscire, adesso?»`);
  C.sfx('bell'); C.shake(1); await C.wait(500); await D(C, `@sfx quake
    | E alle loro spalle, piano, il fiume comincia a sedersi.`);
  await C.fade(1, 1000); await C.card('Il mondo dopo', `Fine del capitolo tre: ${storia('dopo3').fini[r]}`, 4800);
  const v = visti(); v.seguito = { ...v.seguito, mondo: S.flags.mondo, c3: r }; scrivi(v); chiudi('dopo3', r); set('finita'); S.obj = ''; C.save(); C.theEnd();
}

// ================================================================ Dialoghi al riposo
CHATS.push(
  { id: 'uSesto', storia: 'dopo3', t: 'Il sesto gradino', who: ['aren', 'brando'], bond: 'maglio', if: () => F('aula') && S.eroe === 'aren' && !detta('B'), txt: `brando t| Ha detto «piacere». Con la tua faccia.
aren n| Non sa chi sei.
brando n| E perché mi fa questo effetto? Neanch'io so chi è lui.
aren n| Ha saltato il sesto gradino, Brando.
brando t| ...L'ho sentito. Che *non* scricchiolava.` },
  { id: 'uDente', storia: 'dopo3', t: 'Tre respiri', who: ['aren', 'nives'], bond: 'rugiada', if: () => detta('N') && S.eroe === 'aren', txt: `aren n| Perché non me l'avevi detto?
nives n| Perché mi avresti detto che non era colpa mia.
aren n| Non è colpa tua.
nives n| Ecco. Vedi?
aren n| ...Però era notte, ed eri sola con quattro letti. La prossima volta vieni a svegliarmi.
nives t| Questa va meglio.` },
  { id: 'uDue', storia: 'dopo3', t: 'Se avessi tirato', who: ['aren', 'arenX2'], bond: 'dueH', if: () => (detta('B') || detta('N')) && S.eroe === 'aren', txt: `arenX2 n| Ci pensi mai, che potevi essere lui?
aren n| Da ieri sera. Non penso ad altro.
arenX2 n| A me la corda non l'hanno nemmeno fatta vedere. Se l'avessi vista, l'avrei tirata. Per Dora l'avrei tirata.
aren n| E poi?
arenX2 t| E poi avrei saltato il sesto gradino.` },
);
