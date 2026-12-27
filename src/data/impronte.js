// Impronte: solo nella Nuova partita +. In certi posti si rivede quello che si era scelto nella partita precedente, prima di dover scegliere di nuovo. ATTENZIONE: contiene la trama.
// S.prima: le scelte della partita precedente (da finali.js e plus.js). S.flags.impronte: quelle già viste in questa partita.
// Ogni voce: id (il fatto in S.flags), map/x/y, se (condizione come in diario.js), perso: da quel fatto in poi il posto non si raggiunge più, chi: figure [aspetto, dx, dy, verso], txt: un testo per ogni valore.
// Quelle dei posti perduti aspettano tutte insieme sul ponte del capitolo 5.
import { S, give } from '../state.js';
import { ui } from '../ui.js';
import { STORY, D } from './story.js';
import { vale } from './diario.js';
const CONSUMATA = `| La figura si muove, ma è consumata, come un disegno piegato troppe volte. Si capisce solo che qui, la volta prima, qualcuno ha dovuto scegliere.`;
export const IMPRONTE = [
  { id: 'promessa', map: 'forte', se: 'missione', perso: 'fine', x: 14, y: 18, t: 'La promessa', chi: [['aren', 0, 0, 'right'], ['ilaria', 1.5, 0, 'left']], v: [0, 1, 2], txt: [`| La capitana e un ragazzo con la sciarpa rossa. Si sente solo una parola: «Promesso.»
    | Il ragazzo se ne va contento. Lei no. Lei resta a guardare il punto dove stava, e muove appena le labbra.
    ilaria c| Lo dici tutte le volte.`, `| Un ragazzo con la sciarpa rossa dice qualcosa, ride da solo della propria battuta e se ne va.
    | La capitana aspetta che sia lontano. Poi si controlla le mani, una e l'altra, come se dovesse consegnarle a qualcuno.
    ilaria t| Più o meno intero. Me lo farei bastare.`, `| Un ragazzo con la sciarpa rossa le dice di mangiare qualcosa, ogni tanto. Poi se ne va.
    | La capitana tira fuori dalla tasca mezza mela, la guarda a lungo e la mangia tutta, in piedi, con il torsolo.
    ilaria n| Questa non l'avevi mai detta.`] },
  { id: 'borsa', map: 'ponteluce', se: 'villaggioVisto', perso: 'fine', x: 11, y: 24, t: 'Mezza borsa', chi: [['zaira', 0, 0, 'right'], ['bimbo', 1.2, .4, 'left']], v: [0, 1], txt: [`| Una ragazza in ginocchio divide un pane in parti troppo uguali. Alza la testa: qualcuno le ha appena detto di tenersi i soldi.
    zaira s| ...Come, scusa?
    | La sua faccia, quando crede che nessuno la guardi, è quella di chi ha sbagliato porta e l'ha trovata aperta.`, `| Una ragazza si mette fra due bambini e qualcuno che non si vede. Restituisce una borsa. Non scappa: cammina.
    zaira n| Tu hai meno di quello che credevo.
    | Dietro di lei i bambini tengono in mano il pane, e non lo mordono. Forse si può ancora fare in un altro modo.`] },
  { id: 'salvata', map: 'ponteluce', se: 'villaggioVisto', perso: 'fine', x: 30, y: 20, t: 'Da una parte sola', chi: [['aren', 0, 0, 'right']], v: ['celeste', 'minatori'], txt: [`| Un ragazzo corre verso il ponte. Dietro di lui, senza rumore, c'è una luce rossa che adesso non c'è.
    | Corre dritto. Non si volta verso il mulino. Però conta, sottovoce, con le dita: arriva a undici e ricomincia.
    aren t| Undici. Erano in undici.`, `| Un ragazzo corre verso il mulino. A metà strada mette male un piede, il sinistro, e si ferma un istante solo.
    | Guarda oltre il fiume. C'è una casa piccola, con una sedia fuori, al sole. Poi riprende a correre dall'altra parte.
    aren t| Lei mi ha sentito fermarmi.`] },
  { id: 'kasimir', map: 'rovine', se: 'rovineViste', perso: 'fine', x: 18, y: 27, t: 'Il fianco sinistro', chi: [['kasimir', 0, 0, 'right'], ['aren', -1.4, .3, 'right']], v: [true, false], txt: [`| Due schiene, una contro l'altra. Il mantello di uno è strappato, la sciarpa dell'altro anche.
    kasimir f| ...Lo so. È la mia guardia.
    | Poi le figure si girano insieme, come se avessero sentito entrare qualcuno. Il fianco sinistro resta coperto.`, `| Un uomo con il mantello strappato si raddrizza, saluta con due dita e va avanti da solo.
    | Il ragazzo con la sciarpa alza una mano per rispondere. La tiene alzata a lungo, anche quando non c'è più nessuno da salutare.
    aren t| Non ho detto niente. Potevo dire qualcosa.`] },
  { id: 'trappole', map: 'brina', se: 'brinaVista', x: 21, y: 33, t: 'Il ferro che morde', chi: [['runa', 0, 0, 'left']], v: [0, 1], txt: [`| Una ragazza coperta di pelli stacca una trappola da un ramo e la seppellisce nella neve. La saluta, anche.
    runa n| Tu eri ferro. Potevi essere un cucchiaio. Non è colpa tua.`, `| Una ragazza coperta di pelli conta sulle dita: una radice, una trappola. Un fungo, una trappola.
    runa n| Lo scambio era giusto. Però la volpe voleva sapere se lo avresti fatto anche gratis.
    | Aspetta una risposta. È un'impronta, quindi aspetta benissimo.`] },
  { id: 'goranScelta', map: 'varco', se: 'varcoVisto', x: 13, y: 19, t: 'Il ferro caldo', chi: [['goran', 0, 0, 'right'], ['brando', 1.6, 0, 'left']], v: [0, 1], txt: [`| Due uomini grandi battono lo stesso pezzo di ferro, un colpo per uno. Non si parlano.
    | Alla fine uno dei due appoggia il martello e l'altro, senza guardarlo, glielo sposta di un dito. Più comodo da riprendere.`, `| Un vecchio enorme stacca i cardini dalla parete, uno per uno. Per ognuno dice un cognome.
    goran n| Ventisei case. Adesso però hanno le porte di qualcun altro.
    | L'uomo accanto a lui vorrebbe dire una cosa. Prende un sacco e lo tiene aperto.`] },
  { id: 'linea', map: 'rocca', se: 'cap2', x: 25, y: 22, t: 'La luce', chi: [['aren', 0, 0, 'up'], ['bimba', 1, .5, 'left']], v: ['apri', 'chiudi'], txt: [`| Un ragazzo tiene in mano una lanterna accesa davanti a gente che ha paura. Gli trema il braccio, ma la lanterna no.
    | Una bambina gli tira la manica.
    bimba n| Se pesa, la tengo io un pezzo.`, `| Un ragazzo soffia su una lanterna. Rimane il fumo, e l'odore. Nessuno gli dice che ha sbagliato. È quello, il rumore che si sente.
    | Una bambina gli tira la manica.
    bimba n| Quelli là fuori lo sanno, che siamo in tanti? Perché allora si sentirebbero meno soli.`] },
  { id: 'voce', map: 'vostrad', se: '', x: 12, y: 30, t: 'Undici frasi', chi: [['aren', 0, 0, 'right']], v: [true, false], txt: [`| Un ragazzo cammina piano, con qualcosa avvolto nella sciarpa, come si porta un gatto che non vuole farsi portare.
    | Dalla sciarpa esce una voce vecchia. Lui abbassa la testa e le risponde, perché non parli da sola.
    aren n| Siamo quasi arrivati. No, non fa freddo. Dorma.`, `| Un ragazzo esce da una porta che adesso è chiusa. Ha le mani vuote e la sciarpa a posto.
    | Si ferma, torna indietro di un passo, ascolta. Dentro non parla più nessuno. Fa sì con la testa, come quando un bambino finalmente si è addormentato.`] },
  { id: 'melaScelta', map: 'altariva', se: '', x: 18, y: 24, t: 'Al tre', chi: [['milo', 0, 0, 'right'], ['mela', 1.2, 0, 'left']], v: [0, 1, 2], txt: [`| Due ragazzi si tengono per mano, e fra le due mani c'è un dito d'aria. Nessuno dei due lo guarda.
    milo n| È un trucco.
    mela f| È il più bello che abbiamo.`, `| Un ragazzo grida un nome a una piazza vuota. Dalla piazza, un poco alla volta, il nome torna indietro con altre voci.
    mela f| Le noci no, però. Digli che non sono allergica alle noci.`, `| Una ragazza si guarda il palmo della mano. Lo gira. Lo appoggia sulla guancia di suo fratello, per provare.
    milo s| È freddo.
    mela f| È freddo! Hai detto che è freddo!`] },
  { id: 'luci', map: 'lume', se: '', x: 17, y: 30, t: 'Le lanterne', chi: [['bimba', 0, 0, 'right'], ['aren', 1.3, .2, 'left']], v: ['spegni', 'usa'], txt: [`| Una bambina dà la buonanotte a una fila di lanterne. Il ragazzo accanto a lei le spegne una alla volta, dopo il saluto e mai prima.
    bimba n| Questa russa.
    | Lui aspetta un po' di più, con quella.`, `| Un ragazzo scrive dei nomi in un registro grosso. Una bambina avvicina l'orecchio alle lanterne e detta.
    bimba n| Questo dice che va bene. Però vuole sapere quando è primavera.
    | Il ragazzo scrive anche la domanda.`] },
  { id: 'ioneVeglia', map: 'vetraia', se: '', x: 8, y: 21, t: 'La veglia', chi: [['ione', 0, 0, 'right'], ['aren', 1, 0, 'left']], v: [0, 1, 2], txt: [`| Due persone sedute vicino a un fuoco che non c'è. Lei gli fa vedere una scarpa.
    ione n| Qui. Il segno è ancora qui.
    | Quando Ione, quella vera, passa lì accanto, si guarda il piede destro. Non sa perché.`, `| Due persone sedute vicino a un fuoco che non c'è.
    ione n| E se è una cosa brutta?
    | Non si sente la risposta. Si vede solo che lei, dopo, smette di stringersi le ginocchia.`, `| Due persone sedute dentro la stessa sciarpa. Lana rossa, tirata da tutte e due le parti.
    ione n| Ti lascia il segno sul collo.
    | Nessuno dei due la allenta.`] },
];
const viste = () => S.flags.impronte ||= [], quante = () => IMPRONTE.filter(e => viste().includes(e.id)).length, manca = e => !viste().includes(e.id);
export const attive = () => !!(S.prima && S.flags.plus && !S.storia);
// Che cosa si era scelto: la borsa si ricava da due fatti, il resto è scritto così com'è
export const ora = (k, f = S.flags) => k === 'borsa' ? f.zairaFine ? f.zairaPersa ? 1 : 0 : undefined : f[k];
const perdute = () => IMPRONTE.filter(e => e.perso && S.flags[e.perso] && manca(e)), testo = e => e.txt[e.v.indexOf(S.prima[e.id])] || CONSUMATA, diverse = () => IMPRONTE.filter(e => S.prima[e.id] !== undefined && ora(e.id) !== undefined && ora(e.id) !== S.prima[e.id]);
export const conto = () => attive() ? `Impronte della volta prima: ${quante()} di ${IMPRONTE.length}` : '';
async function guarda(C, L, figura) {
  C.scene(); C.sfx('time'); C.post('sepia', .55);
  if (!viste().length) await D(C, `| Nell'aria c'è una figura chiara, come il fiato d'inverno. Non guarda nessuno. Rifà una cosa che ha già fatto.\naren s| ...Sono io.\naren n| No. Ero io. La volta prima.`);
  for (const e of L) { await D(C, testo(e)); viste().push(e.id); }
  C.post('sepia', 0); const F = C.W.ents.filter(q => q.imp === figura); for (const q of F) q.fadeTo = 0; await C.wait(700); C.W.ents = C.W.ents.filter(q => q.imp !== figura); C.sfx('chest'); ui.toast(`Impronte della volta prima: <b>${quante()} di ${IMPRONTE.length}</b>`); C.save();
}
// L'ultima, sulla torre: c'è solo dopo averle viste tutte
const FINI = {
  campana: `aren t| Io ho tirato la corda. Pensavo: li ritrovo tutti.\naren n| E li hai ritrovati?\n| L'altro lo guarda. Poi guarda, uno per uno, quelli che stanno salendo dietro di lui.\naren f| Dimmelo tu.`,
  silenzio: `aren t| Io ho aperto la mano. È andata bene, sai? Il sole tramontava fino in fondo.\naren n| E allora perché sei qui?\naren t| Perché ogni primavera metto avanti un piede, e dall'altra parte non c'è nessuno a cui pestarlo.`,
  maschera: `aren c| Io mi sono messo quella cosa in faccia. Mi andava bene. È questo che mi ha fatto paura.\naren n| Chi avevi perso?\n| L'altro apre la bocca. Ci pensa. La richiude.\naren t| Contali, mentre sali. Ad alta voce. Io a un certo punto avevo smesso.`,
  venti: `aren f| Io li avevo tutti, là sopra. Venti. Ci siamo stati stretti.\naren s| E allora che cosa ti manca?\naren n| Niente. Volevo solo vedere se lo rifacevi.`,
};
async function ultima(C) {
  const d = diverse(), n = d.length; C.scene(); C.music('memoria'); C.post('sepia', .4); await D(C, `| Seduto sul gradino c'è un ragazzo con la sciarpa rossa. Questo non rifà niente. Questo alza la testa.
    aren n| Ce ne hai messo, di tempo.
    aren s| Tu mi vedi?
    aren n| Ti ho lasciato undici impronte, una per ogni volta che non ero sicuro. Le hai guardate tutte. Quindi sì: adesso ti vedo.
    ${FINI[S.prima.fine] || FINI.campana}
    | Restano seduti vicini, sullo stesso gradino. Hanno la stessa «r» sbagliata e lo stesso modo di tenere i gomiti.
    ${n ? `aren n| ${n === 1 ? 'Una cosa l\'hai fatta' : `${['', '', 'Due', 'Tre', 'Quattro', 'Cinque', 'Sei', 'Sette', 'Otto', 'Nove', 'Dieci', 'Undici'][n]} cose le hai fatte`} in un altro modo. ${d.slice(0, 3).map(e => `«${e.t}».`).join(' ')}
    aren n| Era meglio?
    aren f| Era un'altra. Non c'è meglio. C'è solo: c'eri.` : `aren s| Non hai cambiato niente. Undici su undici. Potevi, e non l'hai fatto.
    aren n| No.
    aren f| Allora non era il caso. Eri proprio tu.`}
    | Gli mette in mano qualcosa di piccolo e tiepido. Poi si alza, si tira su la sciarpa e scende le scale invece di salirle. Per la prima volta uno dei due torna a casa.`);
  C.post('sepia', 0); const e = C.W.get('impU'); if (e) { e.fadeTo = 0; await C.wait(700); C.remove('impU'); } S.flags.improntaU = 1; give('perEco'); C.sfx('chest'); ui.toast(`Hai ottenuto: <b>Perla di Due Voci</b>`); C.save();
}
const una = STORY.npcs;
STORY.npcs = m => {
  const L = una(m); if (!attive()) return L; const N = (e, x, y, imp, run) => e.chi.forEach(([look, dx, dy, dir], i) => L.push({ look, x: x + dx, y: y + dy, dir, id: `imp_${imp}${i}`, imp, a: .5, solid: 0, segno: !i, verb: 'Guarda', name: 'La volta prima', talk: run }));
  for (const e of IMPRONTE) if (e.map === m && manca(e) && vale(e.se) && !(e.perso && S.flags[e.perso])) N(e, e.x, e.y, e.id, C => guarda(C, [e], e.id));
  if (m === 'ponteB' && S.flags.bianca && perdute().length) N({ chi: [['aren', 0, 0, 'right']] }, ...PONTE, 'ponte', C => guarda(C, perdute(), 'ponte'));
  if (m === 'scala' && S.flags.vigilia && quante() === IMPRONTE.length && !S.flags.improntaU) L.push({ look: 'aren', x: TORRE[0], y: TORRE[1], dir: 'down', id: 'impU', a: .5, solid: 0, pose: 'sit', verb: 'Siediti', name: 'La volta prima', talk: ultima });
  return L;
};
export const PONTE = [35, 24], TORRE = [13, 58];
