// Terzo incarico del capitolo 3, ad Altariva, per chi viaggia con Zaira: le mezze borse. Le regole comuni sono in incarichi.js, la carta in ../insegui.js. ATTENZIONE: contiene la trama.
// Fermi nella storia: la regola numero uno di Zaira (mai rubare a chi ha meno), la mezza borsa di Aren a Ponteluce, la fuga dalla Scuola di Vetro a undici anni.
// S.flags: i_mezze, mb_dama e mb_nane (gli altri due derubati), mb_ponte (trovata), mb_scelta (1 di nascosto, 2 di persona); mbN è com'è andata la carta.
import { S } from '../state.js';
import { STORY, D, F, set, turns } from './story.js';
import { ITEMS } from './chars.js';
import { LOOKS } from './looks.js';
import { insegui } from '../insegui.js';
import { regia, palco } from './scene3.js';
import { INCARICHI, accetta, chiudi, corso, fatto, stato, VESTI, rifai } from './incarichi.js';

const aperto = () => F('amalia') && !F('fine3') && !F('cap4') && !!S.roster.zaira, due = () => F('mb_dama') && F('mb_nane');
INCARICHI.push({ id: 'mezze', t: 'Mezze borse', cap: 3, dove: 'Altariva', premio: 'mezza moneta', aperto,
  ora: () => S.flags.mb_scelta ? `${S.flags.mb_scelta === 1 ? 'Le monete tornano a posto come sono uscite: senza che nessuno se ne accorga.' : 'Le monete si riportano di persona, una porta alla volta.'} Spicciola aspetta vicino al ponte largo, ad Altariva.` : due() ? 'Il cappellaio, il ponte largo, il lavatoio. Zaira è passata da tutti e tre. Nuccia, al lavatoio di Altariva, aspetta notizie.' : `Ad Altariva qualcuno ruba solo metà delle borse. Nuccia, la lavandaia, non è l'unica. ${F('mb_dama') ? 'Manca il gondoliere.' : F('mb_nane') ? 'Manca la signora col vaso.' : 'In piazza si lamentano anche la signora col vaso e il gondoliere.'}`,
  poi: () => S.flags.mb_scelta === 1 ? 'Le mezze borse sono tornate intere, di notte. Ad Altariva danno la colpa all\'umidità.' : 'Spicciola ha riportato le mezze borse di persona. Adesso ha due mani occupate: piega lenzuola.' });
LOOKS.nucciaMb = { ...LOOKS.donna, skin: '#e2ae88', hair: '#6a4630', style: 'bun', coat: '#7aa0b8', scarf: '#f0e8d8', skirt: '#4a5a78', trim: '#f0e8d8', eye: '#5a4a3a' };
LOOKS.spicciolaMb = { ...LOOKS.bimba, skin: '#e8b890', hair: '#3a2a30', style: 'short', coat: '#a8763c', skirt: '#4a4a5a', ribbon: undefined, hat: 'berretto', hatc: '#5a6a4a', eye: '#4a8a6a' };
Object.assign(STORY.names, { nucciaMb: 'Nuccia', spicciolaMb: 'Spicciola' });
ITEMS.mezzaMb = { name: 'Mezza Moneta', slot: 'acc', mod: { atk: 8, vel: 6 }, price: 0, d: 'Attacco +8, Velocità +6. Tagliata a metà con una lima, da una persona molto precisa.' };

// ---------------------------------------------------------------- La carta: chi segue Zaira arriva sempre dov'era ieri
const P = { t: ['Il Teatro', 50, 14], b: ['L\'Edicola', 22, 24], v: ['Le Bancarelle', 84, 32], f: ['La Fontana', 52, 42], c: ['Il Lavatoio', 17, 52], p: ['Il Ponte Largo', 50, 62], l: ['Il Cappellaio', 82, 75], k: ['Il Vicolo', 20, 84] };
export const CARTA16 = { titolo: 'Sempre un giorno dopo', chi: 'Chi ruba', segno: 'L\'ultima mezza borsa è sparita qui: ', noi: 'f', loro: 'l', max: 8, ronda: { n: 'Guardie', giro: ['b', 'f', 't', 'f'] },
  dice: 'Ogni giorno chi ruba va verso il posto dov\'era Zaira ieri. Bisogna trovarsi nello stesso posto lo stesso giorno, senza farsi vedere dalle guardie.',
  luoghi: Object.fromEntries(Object.entries(P).map(([k, [n, x, y]]) => [k, { n, x, y, ...('tclkbv'.includes(k) ? { aperto: 1 } : {}) }])), strade: 'vl ck lk pk vt tf bf bc pl'.split(' ').map(e => [...e]),
  perso: { ronda: 'Le guardie riconoscono Zaira. Cioè, riconoscono il passo di chi si allontana. Si ricomincia dalla Fontana.', tempo: 'È passata una settimana, e Zaira non ha più niente in tasca. Si ricomincia dalla Fontana.', incrocio: 'Vi siete incrociati nella folla. Zaira si tocca la tasca, troppo tardi.' },
  fatto: 'Zaira si appoggia alla ringhiera e non si muove più. Dopo un po\', accanto a lei, qualcuno di piccolo fa finta di guardare l\'acqua.', aiuto: 'Zaira si siede sul Ponte Largo e si toglie le scarpe. «Basta. Chi mi vuole, sa dove sono.» Funziona.' };

// ---------------------------------------------------------------- Le scene
// Zaira e Nives possono essere già lì, in squadra, o da chiamare
const metti = (C, k, x, y, d) => { if (C.W.get(k)) C.place(k, x, y, d); else C.spawn(k, x, y, d, { compagno: 1, nopet: 1 }); };
// Gli altri della squadra stanno un passo indietro, in fila, e non nell'acqua
const altri = (C, ...L) => S.party.filter(k => !['aren', 'zaira', 'nives'].includes(k)).forEach((k, i) => C.W.get(k) && L[i] && C.place(k, ...L[i]));
const LAVA = { map: 'altariva', x: 25, y: 25.3, dir: 'left', cam: [24.6, 24] }, senza = (C, ...L) => { for (const k of L) if (C.W.get(k)) C.remove(k); };
const lavatoio = palco({ ...LAVA, buio: 1, prima: C => { senza(C, 'spicciolaMb'); metti(C, 'zaira', 26.8, 25.5, 'left'); metti(C, 'nives', 23.9, 26.5, 'up'); altri(C, [28.3, 24.3, 'left'], [27, 23.2, 'left']); if (!C.W.get('nucciaMb')) C.spawn('nucciaMb', 22.7, 25.2, 'right'); C.place('nucciaMb', 22.7, 25.2, 'right'); } });
const ponte = palco({ map: 'altariva', x: 24.9, y: 30, dir: 'up', buio: 1, cam: [26.3, 27.8], prima: C => { senza(C, 'nucciaMb', 'spicciolaMb'); metti(C, 'zaira', 25.6, 27.4, 'down'); metti(C, 'nives', 27.6, 30.2, 'up'); C.spawn('spicciolaMb', 27.4, 27.6, 'down'); altri(C, [25.9, 31.8, 'up'], [24, 32, 'up']); } });
const alba = palco({ ...LAVA, buio: 1, prima: C => { metti(C, 'zaira', 26.8, 25.5, 'left'); metti(C, 'nives', 23.9, 26.5, 'up'); altri(C, [28.3, 24.3, 'left'], [27, 23.2, 'left']); if (!C.W.get('nucciaMb')) C.spawn('nucciaMb', 22.7, 25.2, 'right'); C.place('nucciaMb', 22.7, 25.2, 'down'); if (!C.W.get('spicciolaMb')) C.spawn('spicciolaMb', 24.1, 23.8, 'left'); C.place('spicciolaMb', 24.1, 23.8, 'left'); } });
const SCENE = [
  { id: 'chiede', run: async C => {
    await lavatoio(C); await C.fade(0, 500);
    await D(C, `| Su un lenzuolo piegato ci sono delle monete in fila. Una lavandaia le conta con un dito bagnato.
nucciaMb n| Undici. Dodici. E mezza.
| L'ultima è tagliata in due. Il taglio è dritto, lucido, fatto con una lima.
nucciaMb t| Ne avevo venticinque. Me ne hanno presa metà.
aren s| Metà?
nucciaMb n| Metà giusta. Il resto era ancora in tasca, con il suo nodo. Glielo giuro: il nodo era fatto meglio del mio.
@wait 500
| Aren si volta. Si volta anche Nives.
@face nives right
@emote zaira …
zaira n| Non guardate me.
aren n| È la tua regola.
zaira a| La mia regola è un'altra. E io una moneta non l'ho mai limata. È da maleducati.
nives n| Però di gente che ruba metà borsa ne conosco una.
zaira n| Appunto. Una basta.
@wait 400
zaira n| Venticinque corone. Quanto ci mette, a farle?
nucciaMb n| Una settimana. Se non piove.
| Zaira guarda la mezza moneta più a lungo di quanto serva.
zaira n| Soldatino. Questa la voglio trovare io. Mi tieni la borsa?`);
    if (await C.choose('Accettare l\'incarico?', ['Volentieri', 'Adesso no'])) return D(C, `zaira n| Come vuoi. Tanto lei il conto lo sa già fare.\nnucciaMb n| Io sono sempre qui. Le lenzuola non finiscono mai.`);
    await D(C, `nucciaMb n| Non sono la sola, sa? In piazza si lamentano la signora col vaso e Nane, il gondoliere.
zaira g| Allora andiamo a farci insultare da loro.`); accetta(C, 'mezze');
  } },
  { id: 'conto', run: async C => {
    await lavatoio(C); C.place('zaira', 26.8, 25.5, 'down'); await C.fade(0, 500);
    await D(C, `nives n| Ricapitoliamo. Il cappellaio, stamattina. Il ponte largo, ieri. Il lavatoio, due giorni fa.
zaira n| ...
aren n| E tu ci sei passata sempre il giorno prima.
zaira n| Coincidenze. È una città piccola, con i soffitti alti.
nives n| Al lavatoio che cosa ci facevi?
zaira n| Avevo una camicia.
nives n| Tu non lavi le camicie.
@wait 400
nucciaMb s| Un momento. Il pane accanto al secchio. Quattro pagnotte, tre giorni fa. Era lei?
zaira a| Era una camicia.
@wait 400
nives d| Zaira. Qualcuno ti segue.
zaira g| A me? Tesoro, non mi segue nessuno da quando avevo undici anni. Me ne accorgerei.
| Per abitudine, mette una mano in tasca. Poi mette l'altra mano nell'altra tasca.
@pose zaira sit
| Poi si siede.
zaira s| Undici corone.
aren n| E quante ne avevi?
zaira s| Ventidue.
@wait 600
nives r| Non ci credo.
zaira s| A me. In tasca a me.
| Le conta di nuovo. Sono sempre metà.
zaira f| ...È bravissima.
@pose zaira -
aren n| Basta aspettarla al prossimo posto.
zaira n| No. Lei va dove sono stata ieri. Se le corro dietro arrivo sempre quando è già andata. E le guardie cercano una donna con il mio cappotto.`);
    C.end(); const r = await insegui(CARTA16); S.flags.mbN = r.v; C.scene(); await C.fade(1, 400); await C.card('Il Ponte Largo', `Il giorno ${['', '', '', 'terzo', 'quarto', 'quinto', 'sesto', 'settimo', 'ottavo'][r.giorni] || 'quinto'}`, 1800);
    await ponte(C); C.music('ninna'); await C.fade(0, 600);
    await D(C, `| Una bambina guarda l'acqua. Ha una lima infilata dietro l'orecchio, come i falegnami.
zaira n| L'altra tasca. Quella è vuota.
@emote spicciolaMb !
@face spicciolaMb left
spicciolaMb s| Ma lei qui doveva esserci *ieri*!
zaira n| Lo so. Ho fatto tardi.
| La bambina guarda le due uscite del ponte. In una c'è Aren, nell'altra Nives. Decide di sorridere.
spicciolaMb f| Io sono Spicciola. Le ho copiato tutto! La mano sinistra. Guardare il cappello e non la borsa. E metà, sempre metà.
zaira n| Perché metà?
spicciolaMb n| È la regola! L'ho vista il giorno che è arrivata la nave. Ha preso la borsa a un signore grasso con i bolli, ha contato, e metà gliel'ha rimessa dentro.
@face zaira down
aren n| Avevi detto che qui eri in vacanza.
zaira n| Era un esattore. Non conta come lavoro.
@face zaira right
spicciolaMb d| Chi prende tutto è un ladro. Chi prende metà è una *signora*.
@wait 500
| Zaira apre la bocca. La richiude.`);
    await D(C, `zaira n| E che cosa ci hai comprato?
spicciolaMb n| Niente.
| Tira fuori una calza. Dentro ci sono altre quattro calze più piccole, e in ognuna ci sono delle monete.
spicciolaMb n| Ottanta. Quattro. Dodici e mezza. E undici, che sono le sue. Non so che cosa viene dopo. Quella parte non l'ho vista.
@wait 500
zaira n| La signora col vaso domani ne ha altre centosessanta. Il gondoliere ne aveva otto: erano un remo.
zaira n| La lavandaia ne aveva venticinque. Sai quante gliene servono per arrivare a domenica?
spicciolaMb n| Dodici e mezza?
zaira n| Venticinque.
@wait 700
| Spicciola guarda la calza più piccola. Conta sulle dita, due volte.
spicciolaMb t| Allora la regola non è metà.
zaira n| Metà è *quanto*. La regola è *a chi*. Mai a uno che ha meno di te.
spicciolaMb n| Ma io non ho niente.
spicciolaMb n| Hanno tutti più di me.
@wait 900
| Zaira ha sempre una risposta. Aren la aspetta. Nives la aspetta. L'acqua passa sotto il ponte, e la risposta non arriva.
zaira t| ...L'ho inventata che avevo undici anni. Avevo fame, e mi sembrava giusta.
spicciolaMb n| E adesso?
zaira n| Adesso mi sa che le manca un pezzo.`);
    const r2 = await C.choose('Spicciola tiene la calza con due mani. Zaira guarda Aren.', ['«Rimettiamole a posto di nascosto.»', '«Riportale tu, di persona.»']); S.flags.mb_scelta = r2 + 1;
    await D(C, r2 ? `aren n| Le riporti tu. Bussi, e dici che sei stata tu.
spicciolaMb s| Ma così lo *sanno*!
zaira n| È la cosa più spaventosa che abbia mai sentito.
zaira n| ...Vengo anch'io. Resto un passo indietro.` : `aren n| Tornano dove erano. Senza svegliare nessuno.
spicciolaMb s| Si può fare *al contrario*?
zaira g| Togliere sono buoni tutti, tesoro. Rimettere è un mestiere.
zaira n| Stanotte ti faccio vedere la parte che non avevi visto.`); set('mb_ponte');
  } },
  { id: 'fine', run: async C => {
    const n = S.flags.mb_scelta === 1; await C.fade(1, 500); C.scene(); C.music('notte'); if (n) await C.card('Quella notte', 'Tre finestre, tre tasche', 2000); else await C.card('Il pomeriggio', 'Tre porte', 2000);
    await D(C, n ? `| Alla signora Elvira le ottanta corone tornano nel vaso. Spicciola ci infila il braccio fino alla spalla, e per un minuto sembra un fiore.
| Nane dorme nella gondola, con la borsa sotto la testa. Zaira gli fa il solletico sul naso. Lui si gira. Quattro monete.
zaira n| *Vedi? Chi dorme ti aiuta. Basta chiedere con garbo.*
| La terza finestra è quella di Nuccia. È aperta di due dita.` : `| La signora Elvira conta le ottanta corone due volte. «E perché solo metà?», chiede. «Non le piacevo tutta?»
| Nane prende le quattro monete, le guarda, e dà a Spicciola un remo in mano. «Tienilo un minuto, che penso se arrabbiarmi.» Dopo un minuto ci ha pensato. Il remo lo sa tenere dritto.
| La terza porta è quella del lavatoio. Spicciola ci gira intorno tre volte.`);
    await alba(C); C.music('speranza'); await C.fade(0, 700);
    if (n) await D(C, `| È mattina. Nuccia scioglie il nodo della borsa, e si ferma.
nucciaMb n| Ventidue. Ventitré. Ventiquattro. Venticinque.
| La moneta tagliata c'è tutta, in due pezzi. Accanto ce ne sono altre undici. Zaira si guarda le unghie.
@face nucciaMb right
nucciaMb n| Il nodo è girato a sinistra. Io lo faccio a destra.
@wait 500
| Nessuno parla. Spicciola guarda un lenzuolo come se fosse un quadro.
nucciaMb n| Chi fa dei nodi così ha le mani buone. A me servono due mani che pieghino dall'altra parte. Pago sei corone la settimana, e la minestra.
spicciolaMb s| A me? Perché?
nucciaMb n| Così. Cercavo qualcuno da un po'.`);
    else await D(C, `spicciolaMb t| Sono stata io. Dodici e mezza. L'altra mezza l'ho limata male, mi scusi.
| Nuccia non dice niente. Prende le monete, e prende anche la mano che le porge. La gira. Guarda i polpastrelli.
@wait 500
nucciaMb n| Hai fatto tu il nodo?
spicciolaMb n| ...Sì.
nucciaMb n| È un bel nodo.
@wait 400
| Zaira, un passo indietro, posa undici corone accanto al secchio. Le posa piano, e tutti la guardano lo stesso.
zaira a| Era una *camicia*.
nucciaMb f| Un lenzuolo si piega in due, signorina. Io di mani ne ho un paio solo. Sono sei corone la settimana, e la minestra.
spicciolaMb s| Ma io ho *rubato*.
nucciaMb n| E sei tornata. Di solito succede solo una delle due cose.`);
    await D(C, `| Spicciola prende un angolo del lenzuolo. Nuccia prende l'altro. Si allontanano, si avvicinano, e le mani si toccano in mezzo.
spicciolaMb f| È a metà!
zaira n| Appunto. Questa è la metà giusta.
@wait 500
| La bambina corre da Zaira e le mette qualcosa nel palmo. È mezza moneta.
spicciolaMb n| L'altra la tengo io. Così, se si perde, so quanto manca.
| Zaira la guarda. Poi la mette in mano ad Aren, in fretta, come se scottasse.
zaira n| Tienila tu. Io con la roba degli altri in tasca non so starci.${S.flags.mbN === 2 ? '\nnucciaMb n| E questi sono per voi. È l\'unguento per le mani di chi lava. Va bene anche per chi le mena.' : ''}`);
    C.give('mezzaMb', 1); if (S.flags.mbN === 2) C.give('pozione4', 1); chiudi(C, 'mezze');
  } },
];
const scena = regia(SCENE), QUI = [25, 25.3, 'left'];

// ---------------------------------------------------------------- Gli altri due derubati
const DERUBATI = {
  dama: ['mb_dama', `dama a| Metà borsa! Ottanta corone su centosessanta. Mi sono sentita *valutata*.
aren n| Dove è successo?
dama n| Stamattina, dal cappellaio. Ero davanti allo specchio. Ieri, in quello stesso specchio, c'era la vostra amica. Ha provato un cappello verde per un'ora, e non l'ha comprato.
dama n| Le stava bene. È questo che mi offende.`],
  gondoliere: ['mb_nane', `gondoliere t| Quattro corone su otto, siora. Erano per il remo nuovo. Con quattro corone mi danno la parte che sta sott'acqua.
aren n| Quando è stato?
gondoliere n| Ieri, sotto il ponte largo. Il giorno prima ci avevo portato la signorina Zaira. Ha pagato il doppio e mi ha detto di stare zitto.
gondoliere s| ...Ecco. Adesso non sto zitto.`],
};
const nuccia = C => {
  if (!stato('mezze') && aperto()) return scena('chiede', 'altariva', ...QUI)(C);
  if (corso('mezze') && aperto()) return F('mb_ponte') ? D(C, `nucciaMb n| Il nodo lo rifaccio tutte le mattine. Non mi viene mai come a quella là.`) : due() ? scena('conto', 'altariva', 24.9, 31.6, 'up')(C) : D(C, `nucciaMb n| La signora col vaso è davanti al teatro. Nane sta vicino al ponte. Si sentono da qui, quando si lamentano.`);
  return turns('nucciaMb' + stato('mezze'), ...(fatto('mezze') ? [`nucciaMb f| In due si finisce a mezzogiorno. Non sapevo che dopo mezzogiorno ci fosse ancora tutta quella luce.`, `nucciaMb n| Ieri mi sono trovata una corona in più, in tasca. Gliel'ho rimessa nel berretto. Adesso non so più chi ha cominciato.`] : [`nucciaMb n| Lenzuola del teatro, lenzuola del Banco, lenzuola del circo. Da bagnate sono tutte uguali.`]))(C);
};
const spicciola = C => corso('mezze') ? scena('fine', 'altariva', ...QUI)(C) : turns('spicciolaMb', `spicciolaMb f| Oggi ho piegato quaranta lenzuola! La signora Nuccia dice che ho le mani veloci. È la prima che lo dice *contenta*.`, `spicciolaMb n| La lima la uso ancora. Nuccia ha una porta che gratta.`)(C);

VESTI.push((m, W) => {
  if (m !== 'altariva' || S.storia || !F('amalia') || F('fine3')) return; const st = W.stage, v = st.prop('panniMb') || st.addProp('panniSl', 20.4, 23.2, { id: 'panniMb' });
  v.act = { l: 'Guarda', run: C => D(C, fatto('mezze') ? `| I lenzuoli sono piegati tutti nello stesso modo, tranne uno. In un angolo di quell'uno c'è un nodo, fatto benissimo.` : `| Lenzuola stese fra due pali. Sotto, una cesta. Chi lava ha scritto un cartello: «Asciugano da sole. Non aiutatele.»`) };
});
const una = STORY.npcs;
STORY.npcs = m => {
  const L = una(m); if (m !== 'altariva' || S.storia || !F('amalia') || F('fine3') || F('cap4')) return L; const c = corso('mezze') && aperto();
  L.push({ look: 'nucciaMb', x: 22.7, y: 25.2, dir: 'right', segno: aperto() && !stato('mezze') || c && due() && !F('mb_ponte'), talk: nuccia });
  if (c && F('mb_ponte')) L.push({ look: 'spicciolaMb', x: 24.4, y: 26.5, dir: 'up', segno: 1, talk: spicciola }); else if (fatto('mezze')) L.push({ look: 'spicciolaMb', x: 24.1, y: 24.4, dir: 'left', talk: spicciola });
  if (c) for (const n of L) { const q = DERUBATI[n.look]; if (!q || F(q[0]) || !n.talk) continue; n.segno = 1; n.talk = async C => { C.scene(); await D(C, q[1]); set(q[0]); C.save(); rifai(C); }; }
  return L;
};
