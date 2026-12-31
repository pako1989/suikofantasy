// I quattro finali e quello che viene dopo. ATTENZIONE: contiene la fine del gioco.
import { S, store } from '../state.js';
import { finisce } from '../scena.js';
import { ITEMS } from './chars.js';
import { D, set, dentro } from './story.js';
import { ricordo } from './ricordo.js';
import { palco, G, VENTI, accesi, caduti, torna, nome } from './story5.js';

// Finali già visti: restano sul dispositivo anche quando si ricomincia
export const FINALI = { campana: 'La centesima campana', silenzio: 'Silenzio', maschera: 'Il nuovo Campanaro', venti: 'Venti fili' };
const CHIAVE = 'suikofantasy.finali';
export const visti = () => { try { return JSON.parse(store.get(CHIAVE) || '{}'); } catch { return {}; } };
export const scrivi = v => store.set(CHIAVE, JSON.stringify(v));
// Quello che passa alla Nuova partita +: livelli, armi, corone, oggetti ed equipaggiamento
const eredita = () => { const o = { lv: {}, wl: {}, arte: {}, gold: S.gold, items: {}, pagine: S.pagine || [], bestie: S.bestie, mosse: S.mosse, pesci: S.pesci, libri: S.libri }, dai = (k, n = 1) => { if (ITEMS[k] && !ITEMS[k].key) o.items[k] = (o.items[k] || 0) + n; }; for (const k in S.items) dai(k, S.items[k]); for (const [k, m] of Object.entries({ ...S.flags.tenuti, ...S.roster })) { o.lv[k] = m.lv; o.wl[k] = m.wl; if (m.usi || m.evo) o.arte[k] = [m.usi || {}, m.evo || {}]; for (const s of ['arm', 'acc']) if (m[s]) dai(m[s]); for (const p of m.perle || []) dai(p); } return o; };
// Le scelte che la partita dopo ritrova come impronte (impronte.js)
const RICORDA = ['promessa', 'zairaFine', 'zairaPersa', 'salvata', 'kasimir', 'trappole', 'goranScelta', 'linea', 'voce', 'melaScelta', 'luci', 'ioneVeglia'];
const segna = id => { const v = visti(); v.f = { ...v.f, [id]: 1 }; v.amori = { ...v.amori, [id]: S.flags.amore ? 1 : 0 }; v.eredita = eredita(); v.eredita.scelte = { fine: id }; for (const k of RICORDA) if (S.flags[k] !== undefined) v.eredita.scelte[k] = S.flags[k]; v.viaggi = { ...v.viaggi, [id]: ricordo(id) }; scrivi(v); finisce('gioco', id); };
const puoVenti = () => accesi() >= 20 && !caduti() && dentro('ilaria');

// Il ricordo che ognuno cede. Sono quelli della notte della lanterna.
const FILI = {
  nives: `nives t| Due cucchiai e un braccio storto. Il giorno che ho capito cosa volevo fare.`, brando: `brando t| Tre colpi sul bordo della pentola. Vuol dire che è buona.`, latta: `latta t| «HAI GIÀ CENATO?» COPIA UNO DI QUATTRO. ...PRENDILE TUTTE.\nteo t| Latta...\nlatta t| NE FAREMO UN'ALTRA.`, zaira: `zaira t| Due pani su un davanzale. Uno era per me. È l'unica cosa che ho mai avuto senza prenderla.`, kasimir: `kasimir t| Un mantello che non ricordavo di averle messo.`, celeste: `celeste t| «Buongiorno, nonna.» Una volta su novantanove. Trattalo bene.`,
  ottavia: `ottavia t| Una domanda. «Come si vince senza perdere nessuno?» Avevo undici anni. Oggi ho la risposta, quindi puoi tenerla.`, goran: `goran t| «Dopo.»\n| Una parola sola. Il fabbro si passa una mano sugli occhi, come se fosse fuliggine.`, fosco: `fosco t| Un piatto in più a tavola. Contato giusto.`, runa: `runa t| Una bambina che dorme nella neve per farmi compagnia. Grigio ti dà quello di quando eravamo piccoli.`, dragan: `dragan t| Una porta che si chiude da sola, la prima notte in cielo. È vera. Giuro. Per una volta.`, amalia: `amalia t| Un signore che russa in terza fila.`, milo: `milo t| L'inchino.\nmela f| Tutti e due. Al tre.`,
  saya: `saya t| Una mattina. Un uomo che mi dice: che bel nome. Scusi se è poco.`, selene: `selene t| Una lettera di una parola. «Copriti.»`, vera: `vera t| Un cuscino per una pietra. Avevo quattro anni. Non è un dato. È un regalo.`, oreste: `oreste t| «Bel cappello.» E pioveva. E non avevo un cappello.`, corvo: `corvo t| Una barca spostata di due dita, ogni notte.`,
};
export async function scelta(C) {
  const c = caduti(), L = [['«Ancora una volta.» Tirare la corda', c >= 3 ? maschera : campana], ['«Domani.» Tagliare il filo', silenzio]]; if (puoVenti()) L.push(['«Hai contato bene. Ma hai contato da sola.»', venti]);
  if (c >= 3) await D(C, `| Aren guarda dietro di sé. Ci sono meno persone di quante ne aspettasse. Prova a contarle. Prova a ricordare chi manca. Gli viene in mente solo il rumore di una porta.`);
  else if (puoVenti()) await D(C, `| Aren guarda dietro di sé. Ci sono tutti. Non ne manca uno.\nvera s| Aren. L'ipotesi. Una pietra che vuole, non si brucia. Nessuno le ha mai DATO niente!`);
  set('fine5pronto'); C.save();
  const i = await C.choose('La corda oscilla. Il filo d\'oro trema. Il mondo aspetta.', L.map(q => q[0])); S.flags.finaleScelto = i; await L[i][1](C);
}
// Chi cede un ricordo alza le mani, e il suo filo sale fino al Telaio. Chi manca lo manda dall'alto
const TINTE = [[1, .82, .45], [.95, .58, .38], [1, .93, .8], [.72, .82, 1], [.95, .62, .7], [.66, .95, .78]];
const dono = (C, k) => { const i = VENTI.indexOf(k), x = (16.5 + (i - 9.5) * .34 + .5) * 24, e = C.W.visto(C.W.get(k)); if (e) C.pose(k, 'cast'); C.filo(e ? k : [x + (i % 2 ? 60 : -60), 300, 190], [x, 202, 58], TINTE[i % TINTE.length]); };
// Arrivano in piazza dalla strada del ponte, uno dopo l'altro, e si siedono dove capita
const arrivi = C => [['dragan', 15.75, 14], ['vera', 17.4, 13.6, 'up'], ['oreste', 8.95, 11.8], ['miloS', 15.55, 11.8], ['mela', 19.05, 11.8], ['saya', 12.25, 14], ['kasimir', 10.6, 13.6, 'up'], ['selene', 9.4, 14, 'up'], ['runa', 18.8, 13.8, 'left']].forEach(async ([look, x, y, d], i) => {
  const id = look === 'miloS' ? 'milo' : look; await C.wait(i * 420); C.spawn(look, 14 + (x - 14) * .5, 19.6, 'up', { id, a: 0, fadeTo: 1, solid: 0 }); await C.walk(id, x, y, 62); d ? C.face(id, d) : C.pose(id, 'sit');
});
const chiudi = async (C, id, sotto) => {
  const avanti = q => q === 'venti' || q === 'silenzio', seguito = avanti(id) && !Object.keys(visti().f || {}).some(avanti), { STORIE } = await import('./storie.js'), prima = STORIE.filter(s => !s.aperta()); segna(id); const nuove = prima.filter(s => s.aperta()).length; await C.fade(1, 1600); C.post('wave', 0); C.post('sepia', 0); await C.card(FINALI[id], sotto, 4600);
  await titoli(C); const n = Object.keys(visti().f).length; await C.card('Suikofantasy: Il Centesimo Rintocco', `Finali visti: ${n} di 4`, 4200);
  if (nuove) await C.card('Altre storie', nuove === 1 ? 'Se n\'è aperta una, nella schermata del titolo' : `Se ne sono aperte ${nuove}, nella schermata del titolo`, 4600);
  if (seguito) await C.card('Il mondo dopo', 'È il seguito di questa storia. Lo trovi fra le altre, e dopo viene «Cose spaiate»', 5200);
  // Il salvataggio resta davanti alla scelta: chi vuole può tornare indietro e provarne un'altra
  set('fine5'); C.theEnd();
};
const titoli = async C => { const L = VENTI.map(nome); for (let i = 0; i < 4; i++) await C.card(i ? '' : 'Con, in ordine di stele', L.slice(i * 5, i * 5 + 5).join(' · '), 3200); await C.card('Grazie', 'per aver suonato fino in fondo', 3400); };

// ---------------------------------------------------------------- La centesima campana
async function campana(C) {
  C.music('sogno'); await D(C, `aren t| Ancora una volta. Solo una.
    ione t| Lo so. Lo dici sempre così.
    nives d| Aren! No!
    @walk aren 17.6 11.4 40
    aren c| Vi ritrovo. Vi ritrovo tutti. So dove abitate.
    | Prende la corda. È ruvida, e tiepida, e gli sta perfettamente in mano.`);
  C.sfx('bell'); C.flash(); C.post('wave', 2.4); C.shake(1); await C.wait(1300); C.sfx('bell'); await C.fade(1, 1400); C.post('wave', 0); await palco(C, 'inizio'); C.music('forte'); await C.fade(0, 1400);
  await C.walk('nives', 7.6, 23.2, 60); await D(C, `nives d| Aren. Aren! Sei di guardia, non in villeggiatura.
    @pose arenS - ; emote arenS !
    @face arenS right
    aren s| Sono sveglio. Ero sveglio. Stavo sorvegliando il fuoco.
    nives n| Il fuoco è spento da un'ora.
    @> cam 11 21 1400
    | Forte Falco, mattina presto. Un gallo, un secchio, qualcuno che bestemmia piano contro uno stivale. Sul bordo della piazza la Capitana Ilaria li guarda da lontano.
    ilaria n| Solvane. La sciarpa.
    aren n| Sì, Capitana.
    @ cam 7 21.4 900
    | Lui se la stringe. Poi si ferma. In tasca ha qualcosa di piccolo, duro, un po' tiepido. È un pezzo di gesso. Non ha idea di come ci sia finito.
    nives n| Che c'è?
    aren n| Niente. Ho sognato una torre.
    aren t| Nives... tu conosci una che si chiama Ione?
    @ cam 11 21 900
    @emote ilaria !
    | Sul bordo della piazza la donna in blu lascia cadere i guanti.
    @ cam 7 21.4 700
    nives n| No. Chi è?
    aren n| Non lo so. Ma siamo in ritardo.`);
  C.sfx('bell'); await chiudi(C, 'campana', 'Centouno.');
}
// ---------------------------------------------------------------- Silenzio
async function silenzio(C) {
  const v = S.flags.vigiliaIone; C.music('triste'); await D(C, `aren t| Domani.
    ione f| Domani.
    @filo ione aren
    | Il filo d'oro scende fino a lui. È sottile. Potrebbe tagliarlo un bambino con le forbici.
    telaio t| E SE POI NE PERDO UNO?
    nives t| Ne perderai. Li perdiamo tutti, prima o poi. Però prima li abbiamo.
    telaio t| È COSÌ CHE SI FA?
    nives t| È così che si fa.`);
  await D(C, `| ${v === 1 ? 'Ione apre gli occhi. Gli tende le mani, dal vetro, come sul ponte.' : 'Ione apre gli occhi. Scende un gradino che non c\'è, e gli tende le mani.'}
    @arco ione 16.5 10.6 4 900 0 ; walk aren 16.5 11.9 40
    ione n| Uno, due, tre. Non guardare i piedi.
    aren t| Se non li guardo te li pesto.
    ione f| Appunto.
    @valzer aren ione 16.5 10.8
    | Ballano. Poco. Il tempo che serve a una lanterna per passare sotto un ponte.
    @wait 1600
    @fermi aren ione
    ione t| Era il destro.
    aren t| Era il destro.
    ione f| Me lo tengo.${S.flags.amore ? '\n    ione t| E anche quell\'altra cosa, quella del ponte. Quella la tengo più stretta.\n    aren t| Ti amo.\n    ione f| L\'ho detto prima io.' : ''}
    @pose aren cast
    | Aren chiude gli occhi. Poi chiude la mano. Il filo fa un suono piccolo, come una corda di violino a casa di qualcun altro.`);
  C.filo(); C.flash(); C.sfx('smash'); C.music(null); C.vanish('ione'); await C.wait(1200); C.pose('aren', null); await D(C, `| E poi, per la prima volta da duemila anni, silenzio.`); await C.fade(1, 1600); torna(C); C.heal(); await palco(C, 'dopoSilenzio'); C.music('triste'); await C.fade(0, 1600);
  await D(C, `| Il sole tramonta. Lo fa davvero, fino in fondo. Sul ponte una freccia finisce in un ventaglio, e un tribuno e una banchiera si trovano seduti nel fango, uno accanto all'altra, senza sapere che cosa stavano gridando.
    tribuno t| ...Fermi. Ho detto fermi. Avevo detto fermi?
    banchiera t| L'avevamo detto tutti e due, caro.
    @> cam 28 15 2600
    | Poi, in tutta la Marca, si spengono le luci. I lampioni di Altariva. I forni di Vostrad. Le navi, i cannoni, le lance. Una per una, senza rumore. Non si riaccenderanno.`);
  await C.fade(1, 700); await palco(C, 'lattaS'); C.music('triste'); await C.fade(0, 900); await D(C, `latta n| TEO.
    @passo teo latta 1
    teo t| No. No, no, aspetta, ho il cacciavite, ho...
    latta t| HO GUARDATO IN TUTTI I CASSETTI. QUELLO CHE CERCAVO ERI TU.
    latta f| HAI GIÀ CENATO?
    teo t| ...Sì. Ho cenato.
    latta f| BENE.
    @pose latta sit ; wait 700
    @pose latta spento
    | La luce azzurra, dietro il vetro, si abbassa come si abbassa una lampada in una stanza dove qualcuno dorme.`);
  await C.fade(1, 700); await palco(C, 'funeS'); C.music('triste'); await C.fade(0, 900); await D(C, `    | Milo sta in piedi su un filo. Accanto a lui c'è una ragazza con le scarpe in mano, sempre più chiara.
    mela f| Al tre. Uno.
    milo t| Due.
    @pose milo hurt ; pose mela hurt
    @wait 700
    @sparisci mela ; pose milo cast
    | Fanno un inchino perfetto. Quando lui si rialza, continua a tenere il braccio alzato, a lungo, per tutti e due.`);
  // Un anno dopo: ognuno si vede dove sta. Chi non è nel gruppo si salta
  const quadro = async (id, txt, chi) => { if (chi && !dentro(chi)) return; await C.fade(1, 700); await palco(C, id); await C.fade(0, 900); await D(C, txt); };
  await C.fade(1, 1200); C.W.tema = 'ninna'; await quadro('ponteS', `@env giorno
    | Un anno dopo. Ponteluce ha un ponte nuovo. È storto. Hanno insistito.`);
  await quadro('locandaS', `brando n| Dodici tavoli. La minestra si fa col fuoco di legna, e ci mette il doppio. È venuta meglio.`, 'brando');
  await quadro('veraS', `vera n| Ho censito le pietre rimaste. Non parlano più. Le spolvero lo stesso.`, 'vera');
  await quadro('ottaviaS', `ottavia n| Le due capitali hanno freddo uguale. È sorprendente quanto aiuti a trattare.`, 'ottavia');
  await quadro('ilariaS', `ilaria n| Ho una casa. C'è uno spiffero. Lo aggiusto ogni autunno.`, 'ilaria');
  await quadro('teoS', `| Teo ha messo Latta seduto vicino alla finestra della locanda, dove batte il sole. Ogni sera gli racconta cosa ha mangiato.`, 'latta');
  await quadro('ponteS', `nives n| Il braccio fa male?
    aren n| Piove.
    nives n| È storto da una vita. Potrei romperlo e rifarlo dritto.
    aren f| No. Lascialo.`, 'nives');
  await C.fade(1, 900); await palco(C, 'epilogoS'); C.lanterne(26.4, 16.4, .8, 9, 3); await C.fade(0, 1600); await D(C, `| Aren va sul ponte ogni primavera, la sera delle lanterne. Ne fa partire una.
    @valzer arenS nessuno 27 18.4
    | Poi mette avanti un piede, uno, due, tre, le braccia intorno a nessuno. Il piede destro, un po' di lato. Per non pestare.
    @fermi arenS nessuno
    | Il mattino dopo è un altro giorno. Uno che nessuno ha mai visto.`); C.W.tema = null; await chiudi(C, 'silenzio', 'Il tempo va avanti.');
}
// ---------------------------------------------------------------- Il nuovo Campanaro
async function maschera(C) {
  C.music('sogno'); await D(C, `aren c| Ancora una volta. Questa volta li riporto tutti.
    @walk aren 17.6 11.4 40
    ione t| Tutti chi, Aren?
    | Lui apre la bocca. Dovrebbero essere tre nomi. Li aveva sulla punta della lingua.
    aren c| ...Tutti. Quelli delle porte. C'era uno che rideva forte. Credo. Aveva le mani grandi.
    @passo nives aren 2
    nives t| Aren. Guardami. Metti giù quella corda.
    aren c| Non capisci. Se mi fermo adesso, li ho lasciati lì per niente.
    | L'ha detto con una voce che conoscono. Se ne accorgono tutti. Lui no.`);
  C.spawn('arenU', 14.2, 10.6, 'right', { z: 150 }); await D(C, `@arco arenU 14.2 10.6 0 1700 0
    @pose arenU sit
    | Dall'alto scende un uomo con i capelli bianchi. Vede la corda. Vede chi la tiene. Si siede su un gradino, come se qualcuno gli avesse tagliato i fili.
    arenU t| No, ragazzo. No. Io ci ho messo novantanove mondi. Tu ci hai messo una scala.
    @passo aren arenU 3
    aren c| Dammi la maschera.
    arenU t| Ti prego.
    aren c| Se mi vedono così, si spaventano.
    @flash ; sfx time
    | È bianca, leggera, crepata su una guancia. Dentro è ancora tiepida. Gli va bene. Era la sua misura.`);
  C.sfx('bell'); C.flash(); C.post('wave', 2.4); await C.wait(1400); C.sfx('bell'); await C.fade(1, 1600); C.post('wave', 0); await palco(C, 'cordaM'); C.post('wave', .6); await C.fade(0, 1600);
  await D(C, `| È sempre la stessa torre. È sempre la stessa campana.
    | Un ragazzo con una sciarpa rossa sale gli ultimi gradini. Si guarda intorno. Non ha paura. Non ancora.
    @walk arenM 12 11.6 46
    arenM n| Ehi. Tu, vicino alla corda.
    | L'uomo con la maschera ci mette un po' a voltarsi. Quando parla, ha la voce di chi non parla da molto.
    @wait 900
    @face campanaro down
    campanaro c| Sei cresciuto poco, questa volta.
    arenM s| Ci conosciamo?
    campanaro c| Ancora no.`); await chiudi(C, 'maschera', '«Non fidarti di me.»');
}
// ---------------------------------------------------------------- Venti fili
async function venti(C) {
  C.music('memoria'); await D(C, `aren n| Hai contato bene. Ma hai contato da sola.
    telaio n| NON CAPISCO.
    aren n| Ti hanno chiesto di non perdere nessuno. Ma nessuno ti ha dato una mano. Tu prendevi. Prendevi e basta. E chi viene preso si consuma.
    aren n| Quanto pesa un ricordo, se te lo regalano?
    | Il ticchettio si ferma. È la prima volta.
    telaio t| ...NON LO SO. NON È MAI SUCCESSO.
    @> filo telaio ione
    aren d| Lei ti serve per portare il filo avanti e indietro. Una persona sola, per sempre. E se fossimo in venti? Un pezzetto per uno. Uno solo. Dato.
    ione s| Aren, no. Se lo date via non lo riavete. Vi dimenticherete di tutto questo. Di come ci siete arrivati. Di chi c'era.
    nives n| Quanto, «tutto questo»?
    ione t| Tutto. La Rocca. La torre. Me.
    @face nives left ; face brando right
    | Nives guarda Brando. Brando guarda la sua mano grande. Poi alza le spalle.
    brando f| Tanto poi ci si ripresenta.`);
  await D(C, `| Il primo passo avanti lo fa lei, come sempre.`); const L = VENTI.filter(k => k !== 'ione' && k !== 'ilaria'); for (const k of L) { C.sfx('time'); dono(C, k); if (!dentro(k)) await D(C, `| Una luce, in alto, si accende da sola. ${nome(k)} non è qui. In un'altra volta, sì. E a quanto pare basta.`); await D(C, FILI[k]); C.pose(k, null); }
  await D(C, `| Diciotto fili. D'oro, di rame, di lana, di fumo. Salgono e si intrecciano da soli, senza che nessuno li tiri. Ne manca uno per il bordo. Poi un altro.
    @walk ilaria 15 10.6 60
    ilaria t| Ho una sciarpa. Due giri, e poi una mano sulla testa. È l'unica cosa che ho mai avuto.
    aren t| Ilaria. Se la dai...
    ilaria t| Non mi ricorderò più che sei mio padre. Lo so.
    ilaria f| Va bene. L'ho saputo per novantanove mondi, e in tutti ero sola. Preferisco non saperlo e averti in giro.
    @arco ione 16.6 10 0 900 0
    @walk ilaria 16 10.05 40
    @face ilaria right ; face ione left
    | Si volta verso Ione. Raddrizza le spalle, come davanti a un superiore. Poi ci rinuncia, e la abbraccia.
    ione t| Ti si scioglierà la treccia.
    ilaria t| La rifai tu. Sembra che ti venga da sola.
    @pose ilaria cast`); dono(C, 'ilaria'); C.sfx('heal'); C.flash(); await C.wait(900); C.pose('ilaria', null); C.walk('ilaria', 14.6, 11, 50); await C.arco('ione', 16.5, 8.8, 0, 1100, 30); C.spawn('arenU', 19, 10, 'left', { z: 150 });
  await D(C, `@arco arenU 19 10 0 2200 0
    | Il ventesimo filo scende dall'alto. Lungo la corda si cala un uomo con i capelli bianchi. Ha le mani spellate. Non l'ha lasciata andare un momento.
    arenU f| Me ne serve uno buono, giusto? Io ne ho novantanove cattivi. Ma sotto ce n'è ancora uno.
    aren t| Quale?
    arenU t| Una sera. La campana suona storta, e lei mi dice: smetti, vieni a cena.
    arenU f| Questa volta ci vado.
    @pose arenU cast
    @filo arenU telaio
    | Il filo che gli esce dalle dita è bianco, dritto, senza un nodo. L'uomo lo guarda salire. Poi si pulisce le mani sulla giacca, come chi ha finito un lavoro.
    @pose arenU -
    arenU f| Attento al piede sinistro, ragazzo.
    aren t| Lo so dove metto il piede.
    @cosa cappotto 19 10 ; sparisci arenU
    | Dove c'era lui, resta un cappotto. È ancora tiepido.`); C.sfx('heal'); C.shake(.6); await D(C, `telaio t| OH.
    telaio t| È LEGGERO.
    telaio f| NON SI CONSUMA. LI STO TENENDO E NON SI CONSUMANO. ERA QUESTO. ERA SOLO QUESTO.
    telaio f| VENTI. LI HO CONTATI. NON NE MANCA NESSUNO.
    | Il telaio comincia a girare. Piano, da solo, in avanti. E dal mezzo di tutti quei fili una ragazza con i capelli blu cade.
    @sfx wind ; walk aren 16.1 11.2 90 ; arco ione 16.9 11 8 520 0
    @shake .3 ; pose ione sit
    | Aren la prende. Non è leggera. È pesante, scomoda, tutta gomiti.
    ione s| Ahi.
    aren s| Ti sei fatta male?
    @pose ione - ; emote ione !
    ione r| Sì! Sì! Aren, mi sono fatta MALE!`); C.filo();
  for (const k of ['nives', 'brando', 'ottavia', 'dragan']) { C.emote(k, '?'); await C.wait(220); }
  await D(C, `| Le luci, una alla volta, si abbassano. Qualcuno si guarda intorno, con la faccia di chi è entrato in una stanza e non si ricorda perché.
    ione c| Sta cominciando. Aren. Come ti chiami?
    aren n| Aren. E tu sei Ione.
    ione t| Quando ci incontriamo... io come faccio a sapere che sei tu?
    aren f| Ti pesto un piede.
    ione f| Il destro.
    aren f| Il destro.${S.flags.amore ? '\n    ione t| E se mi scordo anche che ti amo?\n    aren f| Allora me lo ridici. Di nuovo per prima.' : ''}
    @passo ione aren 1
    | Lei gli stringe la sciarpa. Due giri. Poi nessuno dei due si ricorda più perché sta piangendo.`); C.post('wave', .8); await C.fade(1, 2200); C.post('wave', 0); C.heal();
  await palco(C, 'epilogoV'); C.music('villaggio'); await C.fade(0, 1600); await D(C, `| Primavera. Ponteluce ha un ponte nuovo. È storto. Nessuno si ricorda chi ha insistito, ma erano in molti.
    | La guerra è finita in un modo buffo. Due eserciti si sono svegliati sullo stesso ponte, a un passo l'uno dall'altro, senza ricordare che cosa volessero. Faceva freddo. Qualcuno ha acceso un fuoco.
    | Sotto una cascata, in una grotta che non è su nessuna mappa, hanno trovato una casa pronta per cinquanta persone. Sul muro c'è un quadratino di gesso, colorato di giallo.`);
  await D(C, `| C'è una locanda. L'insegna dice: «Da Brando e basta».
    brando n| Dodici tavoli. Quello storto non so perché l'ho fatto. Ma guai a chi lo tocca.
    fosco n| Ho apparecchiato per ventuno, signore. Non saprei dirle il motivo.
    brando s| ...Anch'io ho fatto la minestra per ventuno.
    latta n| IO E TEO ABBIAMO GIÀ CENATO. PERÒ VOLENTIERI.`); arrivi(C); await D(C, `| Vengono, infatti. Uno alla volta. Un pirata che racconta di un pesce. Una dottoressa con una scarpa sola. Un vecchio cavaliere che tiene il posto a qualcuno e non sa a chi. Due gemelli.
    | Si siedono allo stesso tavolo, che è storto, e si scusano, e si passano il pane.
    saya s| Scusi. Noi due ci conosciamo?
    dragan f| Signorina, me ne ricorderei. ...Mi passa il sale? Lei lo mette sempre lontano.
    | Si guardano, tutti e due, stupiti.`);
  await C.fade(1, 900); C.W.tema = 'legame'; await palco(C, 'ponteV'); C.W.tema = null; await C.fade(0, 1400); C.walk('arenS', 26.3, 18.4, 34); C.walk('ione', 27.6, 18.4, 30);
  await D(C, `| Sul ponte c'è un ragazzo con una mappa. La mappa è sbagliata. Lui la corregge camminando, senza guardare dove va.
    @sfx organetto
    | In senso contrario arriva una ragazza con i capelli blu. Guarda in aria. Sta ascoltando qualcosa che suona, lontano, forse un organetto.
    @walk arenS 26.4 18.4 60 ; walk ione 27.5 18.4 60
    @> shake .15 ; walk contadino 23.4 19 40
    @emote ione !
    ione s| Ahi!
    aren s| Scusa! Scusami. Ti ho pestato...
    ione n| Il destro.
    aren n| ...il piede. Sì. Il destro.
    | Nessuno dei due si sposta. Dietro, un carro aspetta. Il carrettiere, chissà perché, non dice niente.
    ione n| Ci conosciamo?
    aren n| Ancora no.
    ione f| È strano. Mi sembra che tu sia in ritardo.${S.flags.amore ? '\n    | Lui si accorge che le sta ancora tenendo la mano. Lei se n\'era accorta prima. Non la toglie nessuno dei due.' : ''}`);
  await D(C, `@> walk ilaria 23.8 17.3 66
    | Una donna in divisa blu attraversa il ponte con il passo di chi ha un posto dove andare. Ha la treccia storta. Passa accanto ai due ragazzi. Fa altri tre passi. Si ferma.
    @walk ilaria 23.8 17.3 66
    | Non sa perché si è fermata. Torna indietro.
    @walk ilaria 25.2 17.8 44
    ilaria n| Tu. Ragazzo.
    aren s| Io?
    ilaria n| Quella sciarpa. Stringila. Fa freddo.
    | È primavera. Ci sono i ciliegi in fiore. Lui se la stringe lo stesso. Due giri.
    aren n| ...Così?
    ilaria f| Così.
    ione n| Signora, ha saltato un passaggio. Nella treccia. Se vuole gliela rifaccio.
    @walk ilaria 29 17.3 40
    @pose ilaria sit ; face ione right
    | La donna apre la bocca per dire di no. Ha un sacco di cose da fare. Si siede sul parapetto.
    ilaria t| ...Un minuto ce l'ho.`);
  await C.fade(1, 1200); await palco(C, 'steleV'); C.music('ninna'); await C.fade(0, 1400); await D(C, `| E in fondo a una grotta, dove il muschio è più spesso, c'è una pietra con venti nomi. Sono tutti accesi.
    | Sotto ci sono delle altre parole, incise in fretta, con la punta di una lama. Storte. Qualcuno, un giorno, ne ha cancellata una con un pezzetto di gesso, e ne ha corretta un'altra.`); await C.wait(700); await C.card('«Fidati di me.»', 'Firmato: tutti', 5200); C.sfx('bell'); await D(C, `| A Ponteluce suona una campana. La gente alza la testa.
    | È mezzogiorno. Solo mezzogiorno.`); set('fineVera'); await chiudi(C, 'venti', 'Si incontrarono per la prima volta. Di nuovo.');
}
