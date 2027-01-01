// Sesto incarico del capitolo 3, alla Rocca, solo per chi ha Celeste con sé: una fila davanti a uno sgabello, e una persona che non si mette in fila. Le regole comuni sono in incarichi.js, i passi da riconoscere in ../andatura.js. ATTENZIONE: contiene la trama.
// Fermi nella storia: se Celeste è viva, Berto è rimasto nel mulino (story.js, story2.js); contava i suoi prima di uscire; che cosa siano le altre volte si spiega nel capitolo 4, e qui non si dice.
// S.flags: i_tazza, cl_notte (si sa chi è), cl_scelta (1 lo dice, 2 tace); clN è com'è andata con i passi.
import { S } from '../state.js';
import { STORY, D, F, set } from './story.js';
import { ITEMS } from './chars.js';
import { CHATS } from './chats.js';
import { andatura } from '../andatura.js';
import { regia, palco } from './scene3.js';
import { INCARICHI, accetta, chiudi, corso, fatto, stato, VESTI } from './incarichi.js';

const aperto = () => F('cap3') && S.flags.salvata === 'celeste' && !!S.roster.celeste && !F('fine3') && !F('cap4');
INCARICHI.push({ id: 'tazza', t: 'Uno che non bussa', cap: 3, dove: 'Rocca Sommersa', premio: 'una tazza', aperto,
  ora: () => F('cl_notte') ? 'Adesso si sa chi si ferma ogni notte davanti a Celeste. Tocca a noi andare da lei: Sara sta nella parte bassa della Rocca, a sud.' : 'Di notte qualcuno si ferma davanti allo sgabello di Celeste, e poi va via senza chiedere. Bisogna aspettarlo lì, alla Rocca, e ascoltare i passi.',
  poi: () => S.flags.cl_scelta === 2 ? 'Sara ha avuto la sua risposta. Aren non ha detto niente, e lei ha capito lo stesso. L\'acqua per uno in più non si butta.' : 'Sara ha avuto la sua risposta. Aren le ha detto da che parte era andato, quella notte. L\'acqua per uno in più non si butta.' });
ITEMS.tazzaCl = { name: 'Tazza in Più', slot: 'acc', mod: { res: 8, pv: 25 }, price: 0, d: 'Resistenza +8, PV massimi +25. Non è di nessuno. Serve quando arriva qualcuno.' };

// I passi di notte. Quattro persone che Celeste conosce, e una sola che si ferma
export const PASSI18 = { titolo: 'Chi si è fermato?', dice: 'Passi sulla pietra, nel buio. Arrivano, si fermano, tornano indietro.', chi: 'donna', p: 'l..l..l..l........l..l..l..l....', gente: {
  sergente: { n: 'Holt', look: 'sergente', p: 'P..P..P..P..P..P..P..P..', d: 'Pesante e pari. Anche quando va a dormire, marcia.' },
  cuoco: { n: 'Ferrando', look: 'cuoco', p: 'P.k..P.k..P.k..P.k..', d: 'Ha sempre un mestolo in tasca. Dice di no.' },
  oste: { n: 'Gualtiero', look: 'oste', p: 'l..l..P....l..l..P....', d: 'Due passi da signore e uno da oste. È il ginocchio.' },
  donna: { n: 'Sara', look: 'donna', p: 'l..l..l..l..l..l..l..l..', d: 'Leggeri e tutti uguali. Cammina come chi ha paura di svegliare qualcuno.' } },
  no: { sergente: 'Holt non sa camminare piano. Questi non svegliano nessuno.', cuoco: 'Nessun mestolo. Ferrando si sente arrivare come una credenza.', oste: 'Il terzo passo di Gualtiero pesa il doppio. Qui pesano tutti uguale.' } };

// Celeste può essere in squadra, a spasso per la Rocca, o da chiamare
const metti = (C, k, x, y, d) => { if (C.W.get(k)) C.place(k, x, y, d); else C.spawn(k, x, y, d, { compagno: 1, nopet: 1 }); C.W.get(k).hidden = false; };
const solo = (C, x, y, d) => { const h = C.W.hero; h.hidden = false; C.place('aren', x, y, d); }; // di notte ci vanno in due: gli altri dormono
const SG = [22.6, 15.2], sgabello = C => { const st = C.W.stage; st.props = st.props.filter(p => !/^(bancoTq|lettoTq|sgabelloCl)$/.test(p.o.id)); st.addProp('sgabello', ...SG, { id: 'sgabelloCl' }); };
const PALCO = {
  fila: palco({ map: 'rocca', x: 20.8, y: 16.2, dir: 'right', buio: 1, cam: [22.2, 16], cast: [['oste', 24.4, 16.8, 'left'], ['cuoco', 25.6, 17.2, 'left'], ['bimbo', 23.2, 18.2, 'up']], prima: C => { sgabello(C); metti(C, 'celeste', SG[0], SG[1] + .1, 'down'); C.pose('celeste', 'sit'); } }),
  notte: palco({ map: 'rocca', x: 20.8, y: 16.2, dir: 'right', buio: 1, soli: 1, env: 'roccaN', cam: [22.2, 16], prima: C => { sgabello(C); solo(C, 20.8, 16.2, 'right'); metti(C, 'celeste', SG[0], SG[1] + .1, 'down'); C.pose('celeste', 'sit'); } }),
  fuoco: palco({ map: 'rocca', x: 18.8, y: 23.2, dir: 'right', buio: 1, soli: 1, env: 'roccaN', cam: [21, 21.6], cast: [['donna', 23, 21.4, 'left', { pose: 'sit' }]], prima: C => { solo(C, 18.8, 23.2, 'right'); metti(C, 'celeste', 18, 21.2, 'right'); } }),
};

const SCENE = [
  { id: 'fila', run: async C => {
    await PALCO.fila(C); C.music('rocca'); await C.fade(0, 500);
    await D(C, `| Uno sgabello, e sopra Celeste. Davanti c'è la fila.
oste n| Nonna Celeste. Una cosa sola. Quanti siamo stasera a cena?
celeste n| Non lo so.
oste n| Ma così, a spanne.
celeste f| Non lo so, caro! Nemmeno a spanne!
oste n| È contenta lei. Io devo pelare le patate.`);
    await C.walk('oste', 26.8, 15.4, 70); await C.walk('cuoco', 24.2, 16.6, 60); C.face('cuoco', 'left'); await D(C, `cuoco n| Le rape. Attaccano o non attaccano?
celeste r| Non ne ho la minima idea!
cuoco t| Dicevano che lei sapeva tutto.
celeste n| Sapevo tutto fino a una certa sera. È passata.`);
    await D(C, `bimbo n| Io da grande divento capitano?
celeste n| Non lo so, Pico.
bimbo s| Allora può essere di sì!
@wait 500
celeste f| ...Sai che nessuno me l'aveva mai detta così bene?`);
    await C.fade(1, 400); for (const k of ['oste', 'cuoco', 'bimbo']) C.remove(k); await C.fade(0, 400);
    await D(C, `| Finita la fila, Celeste tiene la mano ferma nell'aria. Aspetta che Aren smetta di muoversi.
celeste n| Ce n'è uno che la fila non la fa.
celeste n| Viene di notte. Arriva fin qui, si ferma, e non dice niente. Poi torna indietro.
aren n| Ogni notte?
celeste n| Da nove. Lo sento respirare. Ha una domanda grossa, di quelle che non passano dalla porta.
aren n| Gliela chieda lei.
celeste t| A uno che non bussa non si apre, ragazzo. Scappa. Però mi servirebbero altre due orecchie.`);
    if (await C.choose('Accettare l\'incarico?', ['Volentieri', 'Adesso no'])) { await D(C, `celeste n| Va bene. Tanto torna. Questa, per una volta, la so.`); return; }
    await D(C, `celeste f| Allora stanotte. Porta una coperta. E non le scarpe buone, che cigolano.`); accetta(C, 'tazza');
  } },
  { id: 'notte', run: async C => {
    await PALCO.notte(C); C.music(null); await C.fade(0, 700);
    await D(C, `| Di notte la Rocca è quasi tutta respiro. Il fuoco è basso. Aren non vede a due passi.
celeste n| *Chiudi gli occhi. Tanto non ti servono.*
aren n| *Che cosa devo ascoltare?*
celeste n| *I piedi. La faccia uno se la mette. I piedi no.*
@wait 700
@sfx passo
@wait 350
@sfx passo
@wait 350
@sfx passo
@wait 350
@sfx passo
| Poi più niente. Qualcuno è fermo, a pochi metri, e trattiene il fiato.`);
    const r = await andatura(PASSI18); S.flags.clN = r.v; C.music('triste');
    await D(C, `| I passi si allontanano. Uguali, leggeri. Alla fine si sente una coperta che si chiude.
aren t| Sara.
celeste n| ${r.v === 2 ? 'Al primo colpo.' : 'Sì. Sara.'}
| Non sembra sorpresa. Aren riapre gli occhi.
aren s| Lei lo sapeva già.
celeste t| Dalla prima notte.
aren n| E allora perché ha chiesto a me?
@wait 600
celeste t| Perché anch'io non ho bussato. Sono nove notti che la sento arrivare, e faccio finta di dormire.
celeste n| A tutti dico «non lo so», e mi viene da ridere. A lei dovrei dire la stessa cosa. E non mi viene.
@wait 400
| La moglie di Berto. Il mulino, e la casa piccola dall'altra parte. Aren non ha bisogno che glielo spieghino.
celeste n| Domani mi dai il braccio. Andiamo noi da lei.`);
    set('cl_notte');
  } },
  { id: 'fuoco', run: async C => {
    await PALCO.fuoco(C); C.music('triste'); await C.fade(0, 600);
    await D(C, `| Sara ha messo l'acqua sul fuoco. Accanto a lei ci sono due tazze. La gente della Rocca dorme, ed è tutta contata.
celeste n| È permesso?
@emote donna !
donna s| Nonna Celeste.
celeste n| Ho sentito bollire. Ne metti sempre troppa.
donna t| Uno in più. È la mano. Io le dico di no, e lei ne mette uno in più.`);
    await C.walk('celeste', 19.3, 21.3, 45); C.face('celeste', 'right'); C.pose('celeste', 'sit'); await D(C, `| Celeste si siede. Aren resta in piedi, dove la luce arriva poco.
celeste n| Nove notti, cara. Oggi sono venuta io.
@wait 700
donna n| Dicono che lei le cose le sapeva prima.
celeste n| Sì.
donna t| Il mulino. Lo sapeva?
@wait 800
| L'acqua bolle. Nessuna delle due la toglie.
celeste n| Quella notte la conoscevo a memoria. Il fumo, le campane, chi gridava. E Berto usciva.
celeste n| Ogni volta. Per ultimo, con la faccia nera. Si girava e contava i suoi ad alta voce. Undici.
donna s| ...Undici.
celeste t| Per questo non ti ho detto niente. Non c'era niente da dire. Andava sempre bene.
donna n| E che cos'è cambiato?
celeste t| Io. Ogni volta quella che restava sotto ero io.
@wait 900
| Sara guarda Celeste. Poi guarda oltre, verso l'ombra, dove c'è qualcuno fermo in piedi.`);
    const r = await C.choose('Sara non chiede niente. Aspetta.', ['«Sono andato dall\'altra parte.»', 'Restare in silenzio, ma venire alla luce.']); S.flags.cl_scelta = r + 1; await C.walk('aren', 20.8, 23.2, 45); C.face('aren', 'up');
    await D(C, r ? `| Aren fa tre passi. Adesso la luce gli prende la faccia. Non abbassa gli occhi, e non dice niente.
@wait 700
donna t| Lo so. Ti ho visto, dal ponte. La portavi sulla schiena.` : `aren t| Le case erano due. Io ero uno. Sono andato dall'altra parte.
donna t| Lo so. Ti ho visto, dal ponte. La portavi sulla schiena.`);
    await D(C, `donna a| Ti ho odiato per due giorni. Tutti e due i giorni di cammino.
donna t| Poi siamo arrivati qui, e lei si è scottata con la minestra. E rideva. E io non ci sono più riuscita.
@wait 500
aren t| Mi dispiace.
donna n| Lascialo lì, quel «mi dispiace». Non lo butto. È che non so ancora dove metterlo.
@wait 700
celeste n| Era questa, la domanda?
| Sara scuote la testa. Poi si ricorda che Celeste non la vede.
donna t| No.
donna t| La domanda è un'altra. È stupida.
donna t| Non mi ricordo più che rumore faceva. Quando tornava. La voce sì. Ma i passi, sulla soglia... li ho sentiti ogni sera, e non li ho mai ascoltati.
@wait 900
@face celeste right
celeste n| Io sì.`);
    C.music(null); await D(C, `| Celeste prende il bastone. Cerca con la punta una pietra che suoni come un gradino.
@sfx passoP
@wait 480
@sfx passoP
@wait 480
@sfx passoP
@wait 700
@sfx borsa
@wait 900
| Tre passi pesanti. E una lampada che si posa, piano, da uno convinto di non fare rumore.
@wait 500
@emote donna !
donna s| ...Manca un pezzo.
celeste n| No, cara. Questo è tutto quello che si sentiva dalla strada.
donna t| Poi si fermava. Dentro. Prima di togliersi le scarpe.
@wait 600
donna c| Contava. Uno, io. Due, lui.
@wait 1100
@music speranza
donna t| «Ci siamo tutti», diceva. Eravamo in due.
| Ride. Le esce male, e poi le esce bene.`);
    await D(C, `celeste f| Ecco, questo non lo sapevo. Novantanove volte, e questo non lo sapevo.
donna n| Me lo rifà?
celeste n| Tutte le sere che vuoi.
@wait 500
| Sara toglie l'acqua dal fuoco. È quasi finita. Ne basta per tre, se nessuno fa il difficile.
donna n| Le tazze però sono due.
aren n| Io non...
donna n| Siediti. Una la dividiamo.
@pose aren sit
@wait 600
| Più tardi Sara lava una tazza, la asciuga, e la dà ad Aren. Non è quella di Berto: lo dice subito. È solo una in più.
donna n| Portatela dietro. Prima o poi arriva qualcuno, e nessuno ci ha pensato.`);
    C.give('tazzaCl', 1); C.give('tisana2', S.flags.clN === 2 ? 3 : 1); chiudi(C, 'tazza');
  } },
];
const scena = regia(SCENE), DOVE = { fila: ['rocca', 21.6, 17, 'up'], notte: ['rocca', 21.6, 17, 'up'], fuoco: ['rocca', 19.4, 23.4, 'up'] };
const prossima = () => !stato('tazza') ? 'fila' : F('cl_notte') ? 'fuoco' : 'notte', via = C => scena(prossima(), ...DOVE[prossima()])(C);

const una = { npcs: STORY.npcs };
STORY.npcs = m => {
  const L = una.npcs(m); if (S.storia || m !== 'rocca' || !aperto()) return L; const s = L.find(q => (q.id || q.look) === 'donna'); if (!s) return L;
  if (corso('tazza') && F('cl_notte')) { s.segno = 1; s.talk = via; }
  else if (fatto('tazza') && !F('cl_dopo')) s.talk = async C => { C.scene(); await D(C, `donna n| Ieri sera Celeste l'ha rifatto. Ferrando si è svegliato e ha detto: «È entrato qualcuno?»
donna f| Gli ho detto di sì. Gli ho detto di dormire.`); set('cl_dopo'); C.save(); };
  return L;
};
VESTI.push((m, W) => {
  if (m !== 'rocca') return; const st = W.stage, q = aperto() && !fatto('tazza') ? prossima() : '';
  if (q === 'fila' || q === 'notte') { const p = st.prop('sgabelloCl') || st.addProp('sgabello', 19.6, 15.6, { id: 'sgabelloCl' }); p.act = { l: q === 'fila' ? 'Mettiti in fila' : 'Aspetta la notte', run: via }; p.segno = 1; } else st.props = st.props.filter(p => p.o.id !== 'sgabelloCl');
  if (stato('tazza') && F('cap4') && !F('cap5') && !st.prop('sgabelloCl2')) st.addProp('sgabello', 18.6, 15.8, { id: 'sgabelloCl2' });
});

// Più avanti, al falò: la donna che riconosce i passi e un soldato che ha disertato
CHATS.push({ id: 'dTazza', t: 'Passo da caserma', who: ['celeste', 'kasimir'], if: () => fatto('tazza') && F('cap4') && !F('cap5'), con: { i_tazza: 2, cap4: true, cap5: false }, txt: `celeste n| Tenente, lei cammina ancora in fila.
kasimir s| Sono solo, signora.
celeste n| Appunto. Lascia il posto a quello davanti.
@wait 500
kasimir n| Diciotto pollici. Ce li misuravano con la stecca. Dopo un anno la stecca non serve più.
celeste n| E chi c'era, davanti?
kasimir t| Uno di campagna. Zoppicava un po', a sinistra. Io rallentavo di mezzo passo, così non lo sgridavano.
@wait 400
celeste n| Rallenta ancora.
@wait 700
kasimir t| ...Non me n'ero accorto.
celeste f| Lo lasci stare così. È il pezzo più suo che ha.
| Kasimir si alza per prendere la legna. Fa quattro passi. Al quinto si ferma, ci pensa, e aspetta che passi qualcuno.` });
