// Quarto incarico del capitolo 4, alla Rocca, dopo la notte delle lanterne: le pietre accese hanno detto di sì, ma nessuno ha chiesto dove. Le regole comuni sono in incarichi.js, lo sportello in ../sportello.js. ATTENZIONE: contiene la trama.
// Fermi nella storia: Vera con la tromba sente una parola su dieci, non sa dire le bugie, tiene il tè in una scarpa; «chi non risponde non ha detto di sì» (occhi.js). Vale per tutte e due le risposte sulle lanterne (S.flags.luci).
// S.flags: i_dove, ve_cucina e ve_buio (le due lanterne spostate), ve_scelta (1 la cassa viene con lei, 2 il primo turno lo fa Aren); veN è com'è andata allo sportello.
import { S } from '../state.js';
import { D, F, set } from './story.js';
import { ITEMS } from './chars.js';
import { CHATS } from './chats.js';
import { sportello } from '../sportello.js';
import { regia, palco } from './scene3.js';
import { INCARICHI, accetta, chiudi, corso, fatto, stato, VESTI } from './incarichi.js';

const aperto = () => F('lumi') && F('vera') && !F('vertice') && !F('fronte');
const LANTERNE = { ve_cucina: 'quella accanto al calderone, a est', ve_buio: 'quella nell\'angolo buio, a sud-ovest' }, mancano = () => Object.keys(LANTERNE).filter(k => !F(k));
INCARICHI.push({ id: 'dove', t: 'Nessuno ha chiesto dove', cap: 4, dove: 'Rocca Sommersa', premio: 'una calza', aperto,
  ora: () => mancano().length ? `Due lanterne della Rocca non stanno bene dove le hanno messe. Vera ascolta, Aren ragiona. ${mancano().length > 1 ? 'Sono' : 'Manca'} ${mancano().map(k => LANTERNE[k]).join(' e ')}.` : 'Le due lanterne hanno trovato il loro posto. Tornare alla cassa di Vera, in mezzo alla Rocca: di notte è ancora lì.',
  poi: () => S.flags.ve_scelta === 2 ? 'Vera dorme sul tappeto dei bambini. Le pietre spente non restano sole: si fa a turno.' : 'Vera dorme sul tappeto dei bambini, con la cassa delle pietre accanto. Nel registro c\'è una colonna in più.' });
ITEMS.calzaVe = { name: 'Calza Spaiata', slot: 'acc', mod: { res: 14, pe: 24 }, price: 0, d: 'Resistenza +14, PE massimi +24. È di lana, molto lunga. Dell\'altra non si hanno dati.' };

// Gli stessi otto posti per tutti e tre: cambia chi risponde
export const POSTI17 = {
  cucina: { n: 'La cucina', t: ['sotto la roccia', 'si grida', 'ci passano tutti'] }, malati: { n: 'La tenda dei malati', t: ['sotto la roccia', 'si tossisce', 'c\'è chi veglia'] }, scala: { n: 'La cima della scala', t: ['si vede il cielo', 'non si sente niente', 'passa chi torna'] }, guardia: { n: 'Il posto di guardia', t: ['si vede il cielo', 'si grida', 'passa chi torna'] },
  cascata: { n: 'Dietro la cascata', t: ['si vede il cielo', 'scroscia l\'acqua', 'non passa nessuno'] }, tappeto: { n: 'Il tappeto dei bambini', t: ['sotto la roccia', 'si respira piano', 'ci si dorme in tanti'] }, dispensa: { n: 'La dispensa', t: ['sotto la roccia', 'non si sente niente', 'non passa nessuno'] }, fucina: { n: 'La fucina', t: ['sotto la roccia', 'si batte il ferro', 'passa chi lavora'] },
};
export const DOVE17 = {
  cucina: { titolo: 'La lanterna del calderone', chi: 'vera', dice: '«Io appoggio la tromba. Lei faccia le domande. Mi arriva una parola su dieci: ce la faremo bastare.»', giusta: 'malati', par: 2, schede: POSTI17, fatto: '«\'...ecco. Una sedia qui, e l\'acqua sul fuoco...\' Era una levatrice. Lo scrivo in grande.»',
    domande: [
      { t: 'Che cosa le dà fastidio, qui?', r: '«Sento: \'...gridano tutti, e non nasce nessuno...\' Il resto è minestra.»', si: ['malati', 'scala', 'cascata', 'tappeto', 'dispensa'], no: 'Anche lì c\'è troppo chiasso, per lei.' },
      { t: 'Che cosa vuole sentire?', r: '«\'...se respirano. Basta che respirano...\'»', si: ['malati', 'tappeto'], no: 'Lì non c\'è nessun respiro da ascoltare.' },
      { t: 'Chi dovrebbe passare?', r: '«\'...bussano di notte. Di corsa. Sempre di corsa...\'»', si: ['malati', 'scala', 'guardia'], no: 'Lì, di notte, non bussa nessuno.' },
      { t: 'Che cosa le serve vicino?', r: '«\'...acqua calda. Lenzuola. E qualcuno che non sviene...\'»', si: ['malati', 'cucina'], no: 'Lì l\'acqua calda non c\'è.' }] },
  buio: { titolo: 'La lanterna dell\'angolo', chi: 'vera', dice: '«Questa trema. Parli piano: penso che si vergogni.»', giusta: 'scala', par: 2, schede: POSTI17, fatto: '«\'...trentotto, trentanove, quaranta. Tutti fuori...\' Ha smesso di tremare. Ora della misurazione: adesso.»',
    domande: [
      { t: 'Che cosa non le piace, qui?', r: '«\'...non passa nessuno. Non passa mai nessuno...\'»', si: ['cucina', 'malati', 'scala', 'guardia', 'tappeto', 'fucina'], no: 'Anche lì non passa nessuno.' },
      { t: 'Che cosa guardava, di solito?', r: '«\'...il buco in alto. Tondo. Certi giorni azzurro...\'»', si: ['scala', 'guardia', 'cascata'], no: 'Da lì si vede solo altra roccia.' },
      { t: 'Chi vorrebbe veder passare?', r: '«\'...quelli che tornano su. Uno per uno...\'»', si: ['scala', 'guardia'], no: 'Di lì non si torna da nessuna parte.' },
      { t: 'Il rumore le dà fastidio?', r: '«\'...zitti, che perdo il conto...\' Ha detto \'zitti\'. A me.»', si: ['scala', 'dispensa'], no: 'Lì qualcosa si sente sempre. Perderebbe il conto.' }] },
  vera: { titolo: 'Numero quattromilauno', chi: 'vera', dice: '«È una procedura irregolare. Io non sono una lanterna. ...Proceda.»', giusta: 'tappeto', par: 2, schede: POSTI17, fatto: '«...Non lo sapevo. È un dato, e non lo sapevo. Era mio.»',
    domande: [
      { t: 'Perché di notte non dorme?', r: '«Freddo, no. Fame, no. Rumore... no. Ecco. È quello. Non si sente niente.»', si: ['cucina', 'malati', 'guardia', 'cascata', 'tappeto', 'fucina'], no: 'Lì non si sente niente. Come qui.' },
      { t: 'Le va bene se gridano?', r: '«Se gridano, rispondo. Se rispondo, spiego. Se spiego, si fa mattina.»', si: ['malati', 'scala', 'cascata', 'tappeto', 'dispensa'], no: 'Lì c\'è chiasso. Spiegherebbe tutto a tutti, fino all\'alba.' },
      { t: 'E se per una notte non servisse a nessuno?', r: '«Allora potrei... Che domanda strana. Allora potrei dormire.»', si: ['cascata', 'tappeto', 'dispensa'], no: 'Lì qualcuno avrebbe bisogno di lei, a ogni ora.' },
      { t: 'Che cosa le manca, dell\'osservatorio?', r: '«Il tetto. No. Quattromila respiri piccoli. Per trentun anni ho scritto che era il vento.»', si: ['malati', 'tappeto'], no: 'Lì non respira piano nessuno.' }] },
};
const chiede = async k => { const r = await sportello(DOVE17[k]); S.flags.veN = (S.flags.veN || 0) + r.v; return r.v; };

const metti = (C, k, x, y, d, o) => { if (C.W.get(k)) C.place(k, x, y, d); else C.spawn(k, x, y, d, { compagno: 1, nopet: 1, ...o }); C.W.get(k).hidden = false; };
// `soli` nasconde anche Aren: qui gli altri dormono, lui no
const solo = (C, x, y, d) => { C.W.hero.hidden = false; C.place('aren', x, y, d); };
const arreda = (C, k, x, y) => C.W.stage.prop(k) || C.W.stage.addProp(k.replace(/\d$/, ''), x, y, { id: k });
const CASSA = ['cassaVe', 22.4, 15], L1 = ['lanternaVe1', 28.2, 14.2], L2 = ['lanternaVe2', 10.7, 20.9], SU = ['lanternaVe2', 32.6, 7.4];
const PALCO = {
  cassa: palco({ map: 'rocca', x: 20.6, y: 15.8, dir: 'right', buio: 1, cam: [22.2, 15.4], cast: [['oste', 21.2, 17.6, 'up'], ['sergente', 24.2, 17, 'left']], prima: C => { arreda(C, ...CASSA); metti(C, 'vera', 24.2, 14.8, 'left'); } }),
  calderone: palco({ map: 'rocca', x: 28.2, y: 15.8, dir: 'up', buio: 1, cam: [28.4, 14.6], cast: [['oste', 29.7, 15, 'left']], prima: C => { arreda(C, ...L1); metti(C, 'vera', 26.6, 14.6, 'right'); } }),
  angolo: palco({ map: 'rocca', x: 10.7, y: 22.3, dir: 'up', buio: 1, cam: [11.2, 21], cast: [['sergente', 9.2, 20.9, 'right']], prima: C => { arreda(C, ...L2); metti(C, 'vera', 12.2, 20.9, 'left'); } }),
  notte: palco({ map: 'rocca', x: 20.6, y: 15.8, dir: 'right', soli: 1, buio: 1, env: 'roccaN', cam: [22.4, 15.6], prima: C => { arreda(C, ...CASSA); arreda(C, 'cassa2Ve', 24, 16.9); metti(C, 'vera', 24.2, 15, 'left'); C.pose('vera', 'sit'); solo(C, 20.6, 15.8, 'right'); } }),
  tappeto: palco({ map: 'rocca', x: 18.8, y: 18.4, dir: 'right', soli: 1, buio: 1, env: 'roccaN', cam: [21, 17], cast: [['bimba', 20.2, 17, 'down', { pose: 'sitc' }], ['bimbo', 23, 16.9, 'down', { pose: 'sitc' }]], prima: C => { metti(C, 'vera', 24.6, 18, 'left'); solo(C, 18.8, 18.4, 'right'); } }),
};

const SCENE = [
  { id: 'cassa', run: async C => {
    await PALCO.cassa(C); C.music('rocca'); await C.fade(0, 500);
    await D(C, `| In mezzo alla Rocca c'è una cassa rovesciata. Sopra ci sono un registro, una tromba d'ottone e una scarpa. Nella scarpa c'è il tè.
| Davanti alla cassa c'è la fila.
oste n| È la terza sera, dottoressa. Bolle la minestra, e lei si spegne. Porto una candela, e lei si riaccende.
vera n| Solo quando bolle?
oste n| Solo quando bolle. Pensavo che fosse la ricetta.
sergente n| La mia trema. Tutta la notte. Eppure le ho dato il posto migliore: un angolo buio, dove non passa nessuno.
vera n| Le avevate chiesto se voleva restare accesa?
oste n| Certo. Col cappello in mano.
sergente n| Ha detto sì. È a verbale.
vera n| E dove?
oste n| Dove che cosa?
@emote vera !
@wait 500
vera s| Dove. Voleva. Stare.`);
    await D(C, `| Apre il registro. Scorre la riga con il dito, e il dito arriva in fondo alla pagina.
vera t| Numero. Peso. Nome. Risposta. Manca una colonna.
vera c| Le colonne le ho fatte io.
@wait 600
| Poi si accorge di Aren, e lo guarda come si guarda uno strumento che si sperava di avere.
vera n| Con la tromba sento una parola su dieci. Per trovare un posto bastano due domande buone, ma serve qualcuno che ragioni mentre io ascolto. Lei è libero? Intendo la testa.
aren n| Credo di sì.`);
    if (await C.choose('Accettare l\'incarico?', ['Volentieri', 'Adesso no'])) { await D(C, `vera n| Ha detto no. Bene. Cioè, male. Ma bene che si possa dire.\n| Lo scrive.`); return; }
    await D(C, `vera f| Ottimo. Assunto. Il compenso è una calza.
aren s| Una?
vera n| Sull'altra non ho dati.
| Prende la tromba sotto il braccio. Poi torna indietro a prendere la scarpa.
vera n| Una è accanto al calderone. L'altra è nell'angolo del sergente. Vada avanti lei. Io saluto quelle che incontro, e ci metto un po'.`); accetta(C, 'dove');
  } },
  { id: 'calderone', run: async C => {
    await PALCO.calderone(C); C.music('rocca'); await C.fade(0, 500);
    await D(C, `| La lanterna pende accanto al calderone. È spenta per metà, come uno che finge di dormire.
oste n| Ecco. Adesso bolle. Guardate.
| La minestra si alza. La luce si abbassa. Qualcuno, in fondo alla fila, grida che ha fame.
vera n| Buonasera. Non si disturbi. Le facciamo due domande, e poi la lasciamo in pace.`);
    const v = await chiede('cucina');
    await D(C, `oste s| Una levatrice! E io l'ho appesa sopra le cipolle.
vera n| Nella tenda di Nives si bussa di notte, e sempre di corsa. Di lenzuola ce ne sono tre.
| Gualtiero stacca la lanterna dal gancio. La porta con tutte e due le mani, piano, come una cosa piena fino all'orlo.
@wait 400
oste n| Signora, mi scusi per il chiasso. E se passa di là, quando ha un momento... la minestra com'era?
| Vera appoggia la tromba. Ascolta. Guarda Gualtiero, poi Aren, poi il soffitto.
vera c| ...Preferirei che non me l'avesse chiesto.
oste t| Salata.
vera n| Ha detto «coraggiosa».${v === 2 ? '\nvera f| Due domande, zero errori. Lei ha la stoffa dell\'assistente. È una brutta stoffa, ma tiene caldo.' : ''}`); set('ve_cucina');
  } },
  { id: 'angolo', run: async C => {
    await PALCO.angolo(C); C.music('rocca'); await C.fade(0, 500);
    await D(C, `| L'angolo è pulito, asciutto e buio. In mezzo c'è una lanterna sola. La luce trema, e trema anche l'ombra del sergente.
sergente n| È il posto che avrei scelto per me. Buio. Muro alle spalle. Nessuno che chiede niente.
vera n| E lei ci dorme, in un posto così?
sergente n| Nossignora. Non dormo.
@wait 400
| Vera lo scrive. Poi si inginocchia accanto alla lanterna.
vera n| Buonasera. Siamo in tre, ma uno non parla volentieri.`);
    const v = await chiede('buio');
    await D(C, `@wait 400
vera n| Un minatore. Stava in cima al pozzo, a fine turno, e li contava mentre uscivano.
| Holt si toglie l'elmo. Lo guarda dentro, come se ci fosse scritto qualcosa.
sergente t| E io l'ho messo in fondo. Al buio.
aren n| Non lo sapeva, sergente.
sergente n| Non l'ho chiesto. È diverso.
@wait 600
| Prende la lanterna e la solleva fino all'altezza degli occhi.
sergente n| In cima alla scala passano tutti, la mattina e la sera. Uno per uno. Li conto anch'io.
sergente n| Collega. Se le tornano meno dei miei, mi chiami.
| La luce smette di tremare.
sergente n| Non una parola, Solvane.
vera n| Ne ha dette trenta lui.${v === 2 ? '\nvera f| E a lei ne sono bastate due. Di domande. Ottimo lavoro.' : ''}`); set('ve_buio');
  } },
  { id: 'notte', run: async C => {
    await PALCO.notte(C); C.music('memoria'); await C.fade(0, 700);
    await D(C, `| È notte fonda. ${F('luci') === 'spegni' ? 'Dormono tutti dall\'altra parte della Rocca, ammucchiati come i lupi.' : 'Le lanterne fanno una luce bassa, e dormono tutti.'} Alla cassa c'è ancora qualcuno, con il cappotto addosso.
| Vera ha rifatto le righe a tutto il registro. In ogni pagina c'è una colonna in più. In cima c'è scritto «Dove».
vera n| ${F('luci') === 'spegni' ? 'Undici hanno risposto.' : 'Centonove hanno risposto.'} Una vuole stare fra i cavoli. Ho chiesto due volte. Fra i cavoli.
aren n| Dottoressa. Da quanto non dorme?
vera n| Definisca «dorme».
@wait 500
| Accanto a lei c'è una seconda cassa, coperta con uno scialle. Sotto lo scialle non c'è nessuna luce.
aren n| E quelle?
vera t| Quelle che hanno detto di no. ${F('luci') === 'spegni' ? 'Le abbiamo spente, e va bene. Era la risposta.' : 'Non si accendono, e va bene. Era la risposta.'} Però qualcuno deve restare. Se una cambia idea, e non c'è nessuno?
aren n| Resta lei.
vera n| Sì.
aren n| Tutte le notti.
vera n| È il posto dove sto. Accanto alla cassa.`);
    await D(C, `@wait 600
| Aren prende la penna. Cerca in fondo all'ultima pagina la prima riga vuota.
aren n| Numero quattromilauno. Peso?
vera s| ...Che cosa sta facendo?
aren n| Nome: Vera Lumen. Risposta: sì, resta accesa. Manca una colonna.
@emote vera !
vera s| Io non sono... Non è il campione giusto.
aren n| Le faccio due domande, e poi la lascio in pace.
| Vera guarda la tromba. Poi, molto seria, la gira dalla parte sbagliata e gliela porge.
vera n| Non so dire le bugie. Lo tenga presente. È un vantaggio sleale.`);
    const v = await chiede('vera');
    await D(C, `@wait 600
vera t| Per trentun anni ho dormito in mezzo a quattromila persone. Non lo sapevo. Scrivevo: «Notte tranquilla. Vento leggero.»
vera t| Poi l'ho saputo. Adesso la notte tacciono, per educazione, e io resto sveglia ad ascoltare se respirano.
aren n| Non respirano, dottoressa. I bambini, sì.${v === 2 ? '\nvera n| Due domande. Io, per chiedermelo, ci ho messo trentun anni.' : ''}
@wait 500
| Vera fa per alzarsi. Poi si risiede, con una mano sullo scialle.
vera c| Però qualcuno deve restare con loro. Non è negoziabile.`);
    const r = await C.choose('Sotto lo scialle non si muove niente.', ['«Le portiamo con noi.»', '«Il primo turno lo faccio io.»']); S.flags.ve_scelta = r + 1;
    await D(C, r ? `aren n| Mi siedo qui. Se una cambia idea, la chiamo.
vera n| Lei non sente niente. Non ha l'orecchio.
aren n| Allora le tengo la mano sopra. Se si scalda, la chiamo.
| Vera apre la bocca per correggerlo. Poi guarda la mano, guarda lo scialle, e non trova l'errore.
vera f| ...È un metodo. Grezzo. Lo annoto.
aren n| E domani tocca a Holt. Tanto non dorme.` : `aren n| In due la cassa la portiamo. Se qualcuna cambia idea, è nel posto dove si sente meglio.
vera n| Bisognerebbe chiederlo anche a loro.
| Ci pensa. Poi si china, alza un angolo dello scialle e lo chiede. Aspetta il tempo giusto, che è lungo.
vera n| Nessuna ha detto di no.
aren n| Chi non risponde non ha detto di sì.
vera f| ...È una mia frase. Gliel'ho insegnata io. Va bene: le portiamo solo fino al bordo.`);
    await C.fade(1, 700); await PALCO.tappeto(C); if (r) { C.W.get('aren').hidden = true; } else arreda(C, 'cassa2Ve', 23.4, 18.7); C.music('ninna'); await C.fade(0, 800);
    await C.walk('vera', 21.6, 17.9, 40); C.face('vera', 'down'); await D(C, `| Sul tappeto dei bambini dormono in undici. Vera cerca un posto senza svegliare nessuno. Sveglia Lina.
@pose bimba sit
bimba n| *Dormi qui?*
vera n| *È in corso una verifica.*
@pose vera sit
bimba n| *Con le scarpe?*
vera n| *Con una. Nell'altra c'è il tè.*
| Lina controlla. Guarda dentro. È vero.
@wait 600
vera n| *Undici respiri. Il quarto fischia un po'. Il settimo parla. Dice...*
@wait 900
| Lina aspetta di sapere che cosa dice il settimo.
@pose vera sitc
@wait 900
bimba s| *Si è addormentata nel mezzo di un numero!*
@pose bimbo sit
bimbo n| *Le mettiamo la coperta?*
bimba n| *Prima si chiede.* Signora, la vuoi la coperta?
| Niente.
bimbo n| *Non ha detto sì.*
bimba c| *Allora gliela metto vicino.*
| Appoggia la coperta per terra, a un dito dalla mano di Vera.
@wait 1300
| La mano si muove. Trova il bordo. Lo tira su, fino alla spalla.
bimba f| *Ha detto sì.*`);
    await C.fade(1, 800); await C.narr(r ? 'Aren resta seduto accanto alla cassa fino all\'alba, con la mano sullo scialle. Non si scalda niente. Ma verso le quattro, per un momento, gli sembra che qualcuno gli dica di andare a dormire.' : 'La mattina lo scialle era spostato di un palmo. Sotto, una pietra faceva una luce piccola come un\'unghia. Vera ha scritto: «Ha cambiato idea. Dove: qui.»');
    await PALCO.cassa(C); for (const k of ['oste', 'sergente']) C.remove(k); C.music('rocca'); await C.fade(0, 500);
    await D(C, `vera n| Quattro ore e dieci. Consecutive. Nessun rumore di vento.
| Ha un segno di cuscino su una guancia. Non c'era nessun cuscino. Era Pico.
vera f| Ecco il compenso. È un esperimento concluso con successo: tiene caldo anche da sola.`);
    C.give('calzaVe', 1); C.give('tisana2', S.flags.veN >= 5 ? 3 : 1); chiudi(C, 'dove');
  } },
];
const scena = regia(SCENE), QUI = ['rocca', 20.6, 16, 'right'], POSTO = { cassa: QUI, notte: QUI, calderone: ['rocca', 28.2, 15.9, 'up'], angolo: ['rocca', 10.7, 22.3, 'up'] };

const vai = id => async C => scena(id, ...POSTO[id])(C), guarda = t => async C => { C.scene(); await D(C, t); };
VESTI.push((m, W) => {
  if (m !== 'rocca') return; const st = W.stage, via = id => { st.props = st.props.filter(p => p.o.id !== id); };
  const usa = ([id, x, y], l, run, segno) => { via(id); const p = st.addProp(id.replace(/\d$/, ''), x, y, { id }); p.act = { l, run }; if (segno) p.segno = 1; };
  for (const [id] of [CASSA, L1, L2]) via(id); if (S.storia || !F('lumi') || F('cap5')) return; const q = aperto();
  if (fatto('dove')) {
    usa([CASSA[0], CASSA[1], CASSA[2]], 'Leggi', guarda(`| Il registro delle pietre. L'ultima riga dice: «N. 4001. Peso: non pertinente. Nome: V. Lumen. Risposta: sì. Dove: con gli altri.»`));
    usa(SU, 'Guarda', guarda(`| La luce è ferma. Quando qualcuno passa si alza di un dito, e poi torna giù. Ne ha contato un altro.`)); return;
  }
  if (!q) return; if (!stato('dove')) return usa(CASSA, 'Mettiti in fila', vai('cassa'), 1); const fine = !mancano().length;
  usa(CASSA, fine ? 'Parla con Vera' : 'Guarda', fine ? vai('notte') : guarda(`| Il registro è aperto. Accanto a ogni nome Vera ha lasciato uno spazio vuoto, tutti della stessa misura.`), fine);
  if (!F('ve_cucina')) usa(L1, 'Ascolta', vai('calderone'), 1); if (!F('ve_buio')) usa(L2, 'Ascolta', vai('angolo'), 1); else usa(SU, 'Guarda', guarda(`| La luce è ferma. Quando qualcuno passa si alza di un dito, e poi torna giù. Ne ha contato un altro.`));
});

// Più avanti, al falò: due che non dormono, e una che ha imparato
CHATS.push({ id: 'dDove', t: 'Undici respiri', who: ['vera', 'nives'], if: () => fatto('dove') && F('fine4') && !F('cap5'), con: { i_dove: 2, lumi: true, fine4: true, cap5: false }, txt: `nives n| Nella mia tenda c'è una lanterna che si accende da sola, di notte. Un minuto prima che bussino.
vera n| È una levatrice. Ha un anticipo medio di cinquantadue secondi. Ho preso i tempi.
nives s| Da dove?
vera n| Dal tappeto dei bambini. Ho un buon angolo.
@wait 400
nives f| Io di notte sto sveglia per abitudine. Ascolto se qualcuno tossisce.
vera n| Anch'io facevo così. Poi mi hanno fatto due domande.
nives n| Quali?
| Vera ci pensa. Poi si gira verso di lei, con la tromba in mano.
vera n| Che cosa le dà fastidio, e dove vorrebbe stare.
@wait 700
nives c| ...Me lo chieda domani.
vera n| Ho scritto «domani». Ho lasciato lo spazio.` });
