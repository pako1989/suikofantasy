// Un mistero facoltativo: sette lettere senza mittente, sparse per il mondo. ATTENZIONE: contiene la trama.
// Chi le ha scritte si riconosce da un'abitudine, da una parola, da una cosa che si è già sentita. Alla Rocca, al tavolo della posta, si dice di chi è la mano; quando sono tutte a posto, chi le ha portate.
// S.flags.po: { t: trovate, r: riconosciute, a: aiuti chiesti }. Non si può fallire: si può solo riprovare, e gli aiuti crescono (`dove`, dal più vago al più preciso).
import { S } from '../state.js';
import { STORY, D, set } from './story.js';
import { ITEMS, CHARS } from './chars.js';
import { VOCI } from './memorie.js';
import { Audio } from '../audio.js';
import { ui, auto } from '../ui.js';
const F = k => S.flags[k], nome = k => STORY.names[k] || CHARS[k]?.name || k;
export const LETTERE = [
  { id: 'l1', map: 'varco', x: 19.6, y: 20, n: 61, a: 'A un uomo che farà il giro largo', chi: 'brando', no: ['goran', 'oreste', 'fosco'],
    txt: `Lo so che la strada lunga ha un bel panorama. Passa dritto lo stesso. Ti riconosceranno, sì. Non succederà quello che pensi, o non subito.
Porta il sale. Rosa ha di nuovo una crepa: legala con il filo di rame, e non dire a nessuno che le parli.`,
    si: `| Brando la legge muovendo le labbra. Arriva in fondo e torna su, alla riga del filo di rame. Poi va a prendere il mestolo per le salse e lo gira verso la luce.
brando s| Della crepa mi sono accorto stamattina.
aren n| È la sua mano?
brando t| Le «g» sono le mie. Ma io questa non l'ho mai scritta.`, dove: ['Dove qualcuno per undici anni non è voluto passare.', 'A Varco Grigio, poco sotto la piazza.'] },
  { id: 'l2', map: 'brina', x: 24, y: 24.6, n: 88, a: 'A chi ha le tasche piene di viti', chi: 'latta', no: ['goran', 'vera', 'milo'],
    txt: `Non stringere la terza a sinistra mentre lui sta parlando. Gli fa il solletico, e quando ride perde la pressione.
Se nevica, dagli il tuo cappello. Dirà che non ne ha bisogno. Lo dice in maiuscolo, ma non è vero.`,
    si: `teo s| È la mia scrittura. Quella brutta, di quando ho freddo.
latta n| CONFERMO IL SOLLETICO.
teo s| Non me l'avevi mai detto!
latta n| NON ME L'AVEVI CHIESTO. LUI SÌ, SI VEDE. LUI CHI?
| Teo guarda il foglio, poi le proprie dita. Se le conta, per sicurezza.`, dove: ['Dove la neve copre anche i rumori.', 'Nella Selva di Brina, a sud, dove si apre la radura.'] },
  { id: 'l3', map: 'portoventa', x: 31, y: 18.6, n: 47, a: 'A chi sa aspettare che una cosa sia pronta', chi: 'fosco', no: ['brando', 'zaira', 'dragan'],
    txt: `Se il vento gira, la finestra lasciala aperta lo stesso. Qualcuno la troverà.
E se un giorno ti offrono una pesca, a settembre, su un davanzale: accettala. Poi chiedi dove l'hanno comprata. Tutto il resto viene da quella domanda.`,
    si: `| Fosco si asciuga le mani prima di toccarla. La legge una volta sola.
fosco n| Era una pesca meravigliosa. Lo sa una persona. Due, con la signorina Zaira.
aren n| E questa?
fosco t| Questa dice «se un giorno». È stata scritta prima, signore. Da qualcuno che la pesca se la ricordava già.`, dove: ['Dove il pesce arriva prima del sole.', 'A Portoventa, nella piazza vicino all\'acqua.'] },
  { id: 'l4', map: 'vostrad', x: 26.6, y: 16, n: 73, a: 'A chi arriva sempre in anticipo di un istante', chi: 'selene', no: ['kasimir', 'saya', 'ottavia'],
    txt: `Li strappava apposta, i bottoni. Lo sai. Ricuciglieli comunque.
Non chiudere il fascicolo sull'imputato con la sciarpa. Manca una categoria. Quando la troverai, non metterla in ordine alfabetico: mettila per prima.`,
    si: `| L'Inquisitrice Vohl esamina la carta controluce, poi il bordo, poi l'inchiostro.
selene n| Grafia compatibile. Pressione compatibile. Il punto finale è leggermente a destra: difetto mio, dall'età di sei anni.
aren n| Quindi?
selene t| Quindi l'ho scritta io, in una data che non esiste. È la prima prova in vita mia che non so dove archiviare.`, dove: ['Dove si fa la fila per il calore.', 'A Vostrad, nella strada larga, un po\' prima del palazzo.'] },
  { id: 'l5', map: 'altariva', x: 27, y: 14.6, n: 95, a: 'A chi conosce tutte le battute meno la sua', chi: 'amalia', no: ['milo', 'ottavia', 'zaira'],
    txt: `Il ritratto lo appenderanno storto. Lascialo così.
Quando finirà la scena, si volteranno tutti verso di te e nessuno ti suggerirà niente. Non è un buco di memoria. È la tua entrata.`,
    si: `amalia s| Oh. Ma è un monologo bellissimo. Chi l'ha... 
| Riconosce le maiuscole. Ci mette un momento, perché di solito le vede sotto ai decreti.
amalia t| Io non scrivo mai così corto.
aren n| Forse non aveva tempo.
amalia t| Allora era davvero l'ultima scena.`, dove: ['Dove i lampioni restano accesi anche di giorno.', 'Ad Altariva, nella piazza grande.'] },
  { id: 'l6', map: 'lume', x: 21.4, y: 13.4, n: 34, a: 'A chi ha una scarpa sola', chi: 'nives', no: ['vera', 'celeste', 'selene'],
    txt: `Pazienza è nella tasca di sinistra. La cerchi sempre a destra, e intanto qualcuno sanguina.
Non contarli tutte le notti. Uno sì e uno no. E quando lui ti dirà che sta bene, guardagli il braccio, non la faccia.`,
    si: `| Nives infila una mano nella tasca sinistra. Tira fuori un bisturi. Lo guarda come se le avesse risposto.
nives s| Lo stavo cercando da ieri.
aren n| Io sto bene, comunque.
nives n| Fa' vedere.
| Glielo tiene un po' più del necessario. Con l'altra mano piega la lettera in quattro, piccola, e non la rende.`, dove: ['Dove si guarda in alto per mestiere.', 'A Monte Lume, davanti all\'osservatorio.'] },
  { id: 'l7', map: 'rocca', x: 34.6, y: 7, n: 12, a: 'A chi ha sempre ragione e non dorme', chi: 'ottavia', no: ['ilaria', 'vera', 'kasimir'],
    txt: `Il cavallo, non la torre. Con la torre vinci e resti sola al tavolo.
Hai già fatto il conto di quanti ne perdi? Bene. Adesso strappalo, idiota, e siediti a cena. La tua sedia è quella che balla.`,
    si: `ottavia n| «Idiota.» Sì. Sono io.
aren n| Dice di non usare la torre.
ottavia n| L'ho letto. È un consiglio pessimo. Con il cavallo si perde in nove mosse.
| Resta a guardare la scacchiera. Poi prova una sedia, e un'altra. La terza balla.
ottavia t| ...Le prime otto, però, sono bellissime.`, dove: ['Più vicino di quanto pensi.', 'Alla Rocca, in fondo a destra, dove non va mai nessuno.'] },
];
const st = () => S.flags.po ||= { t: [], r: [], a: {} };
export const trovateL = () => (S.flags.po?.t || []), riconosciute = () => (S.flags.po?.r || []);
const carta = l => `| Sulla busta: «${l.a}». Nessun mittente. In un angolo, in piccolo, il numero ${l.n}. È chiusa con un pezzetto di nastro blu.\n${l.txt.split('\n').map(r => '| «' + r + '»').join('\n')}`;
async function prendi(C, l, p) {
  C.scene(); C.sfx('ok'); const s = st(); await D(C, carta(l)); if (!s.t.includes(l.id)) s.t.push(l.id); C.W.stage.props = C.W.stage.props.filter(q => q !== p); C.sfx('chest');
  if (s.t.length === 1) await D(C, `aren n| Il nastro è vecchio. La carta anche. Eppure parla di cose che sono successe adesso.\n| Alla Rocca, vicino alla cesta delle carte, c'è un tavolo dove si tiene la posta. Lì si potrebbe capire di chi è la mano.`);
  ui.toast(`Lettere senza mittente: <b>${s.t.length} di ${LETTERE.length}</b>`); C.save();
}
// Chi non è con il gruppo non può rispondere di persona: si riconosce lo stesso
const c5via = k => !S.roster[k];
async function riconosci(C, l) {
  const s = st(), L = [...l.no]; L.splice(l.n % 4, 0, l.chi); await D(C, carta(l)); const r = auto.on ? L.indexOf(l.chi) : await C.choose('Di chi è questa mano?', [...L.map(nome), 'Ci devo pensare']); if (!L[r]) return;
  if (L[r] !== l.chi) { C.sfx('no'); return D(C, `| Aren rilegge la busta. No: ${nome(L[r])} non ${L[r] === 'milo' ? 'saprebbe stare fermo abbastanza per scriverla' : 'direbbe mai una cosa così'}. C'è un particolare, nel testo, che è di una persona sola.`); }
  s.r.push(l.id); C.sfx('heal'); if (c5via(l.chi)) await D(C, `| Aren ne è sicuro. Mette la lettera da parte, per quando ${nome(l.chi)} tornerà a prenderla.`); else await D(C, l.si); C.save();
}
const PORTA = ['celeste', 'corvo', 'ione', 'sergente'];
async function chiPorta(C) {
  await D(C, `| Le sette lettere, in fila sul tavolo. Sette mani diverse. I numeri negli angoli vanno da 12 a 95. Il nastro invece è sempre lo stesso: blu, sottile, tagliato con i denti.
aren n| Le hanno scritte loro. In altre volte. Sapevano che avrebbero dimenticato, e hanno provato a dirselo.
aren t| Ma una lettera non passa da un mondo all'altro da sola. Qualcuno le ha tenute.`);
  const r = auto.on ? 2 : await C.choose('Chi le ha portate fin qui?', [...PORTA.map(nome), 'Ci devo pensare']); if (!PORTA[r]) return;
  if (r !== 2) { C.sfx('no'); return D(C, [`| No. Celeste ha detto che in novantanove volte non è mai uscita dal paese. Qui ci sono lettere lasciate dall'altra parte delle montagne.`, `| No. Le lettere di Corvo arrivavano sempre alla persona sbagliata, apposta. Queste sono tutte al posto giusto.`, '', `| No. Holt le avrebbe messe nel registro. Con l'ora.`][r]); }
  C.scene(); C.music('legame'); await C.fade(1, 500); C.spawn('ione', C.W.hero.x / 24 + 1.2, C.W.hero.y / 24 - .5, 'left', { id: 'ioneP', solid: 0 }); await C.fade(0, 600);
  await D(C, `aren n| Ione. È tuo, questo nastro?
| Lei guarda il tavolo. Poi si tocca i capelli, dalla parte dove manca qualcosa, come si tocca un dente caduto.
ione s| ...Ne avevo uno lungo. Non sapevo più dove l'avevo messo.
ione t| Alla fine di ogni volta c'era sempre qualcuno che scriveva. Mi dicevano: se ti ricordi, tienila tu. Io dicevo di sì. E poi mi ricordavo le facce, e delle lettere no.
aren n| Le hai portate per novantanove mondi senza saperlo.
ione t| Le lasciavo nei posti dove pensavo che sareste passati. Non ci passavate mai.
@wait 500
| Prende un pezzetto di nastro fra due dita. Sono sette. Li mette in fila, dal numero più basso al più alto.
${F('fine4') || F('ioneVeglia') !== undefined ? 'ione s| Avevo detto che di me non c\'era niente, là sotto. Neanche un nastro.\naren f| Ce n\'erano sette. In giro.' : 'ione n| Allora c\'ero. Se tagliavo un nastro, c\'ero.\naren f| Direi di sì.'}
ione f| Aspetta. Manca la mia.
| Fruga nella tasca del vestito. C'è una busta. Sopra c'è scritto: «A chi arriva in ritardo». Nell'angolo, il numero 99. Dentro il foglio è bianco.
aren s| Non c'è scritto niente.
ione f| No. Perché l'ultima volta mi sono detta: se funziona, la prossima la scriviamo dopo.`);
  set('postina'); C.give('nastroP', 1); C.remove('ioneP'); C.W.tema = null; C.music(null); Audio.music(C.W.d?.music || 'consiglio'); C.save();
}
async function aiuto(C) {
  const s = st(), l = LETTERE.find(q => !s.t.includes(q.id)); if (!l) return D(C, `| Le lettere ci sono tutte. Adesso basta leggerle con attenzione.`);
  const n = s.a[l.id] = Math.min(l.dove.length, (s.a[l.id] || 0) + 1); await D(C, `nives n| Vediamo. Ne mancano ${LETTERE.length - s.t.length}. ${n === 1 ? 'La prossima, secondo me, è in un posto così:' : 'Allora te lo dico chiaro:'}\nnives f| ${l.dove[n - 1]}`); C.save();
}
async function tavolo(C) {
  C.scene(); const s = st(); if (F('postina')) return D(C, `| Sette buste aperte e una ancora bianca. Qualcuno ha appoggiato lì accanto una penna, per quando servirà.`);
  if (!s.t.length) return D(C, `| Un tavolo per la posta. Non arriva mai niente: nessuno sa che questo posto esiste. Però qualcuno ci ha lasciato sopra un pezzetto di nastro blu.\n| Se c'è un nastro, da qualche parte c'era una busta.`);
  for (;;) { const L = LETTERE.filter(l => s.t.includes(l.id) && !s.r.includes(l.id)); if (s.r.length === LETTERE.length) return chiPorta(C); if (auto.on) { if (!L.length) return; await riconosci(C, L[0]); continue; }
    const v = [...L.slice(0, 4).map(l => `«${l.a}»`), ...(s.t.length < LETTERE.length ? ['Chiedi un consiglio a Nives'] : []), 'Lascia stare'], r = await C.choose(`Lettere trovate: ${s.t.length} di ${LETTERE.length}. Riconosciute: ${s.r.length}.`, v); if (r < Math.min(4, L.length)) await riconosci(C, L[r]); else if (v[r].startsWith('Chiedi')) await aiuto(C); else return; ui.endSay(); }
}
ITEMS.nastroP = { name: 'Nastro della Postina', slot: 'acc', mod: { pe: 40, mag: 12, vel: 8 }, price: 0, d: 'PE massimi +40, Magia +12, Velocità +8. Sette pezzetti legati insieme. Tiene benissimo.' };
// Per il Diario
export const lettereD = () => { const s = S.flags.po; return s?.t.length ? LETTERE.filter(l => s.t.includes(l.id)).map(l => ({ a: l.a, n: l.n, txt: l.txt, chi: s.r.includes(l.id) ? nome(l.chi) : null })) : []; };
export const TAVOLO = [15, 12];
const una = STORY.dress;
STORY.dress = (m, W) => { una(m, W); if (S.storia || !F('cap2')) return; for (const l of LETTERE) if (l.map === m && !trovateL().includes(l.id) && (m !== 'rocca' || F('consiglio1'))) { const p = W.stage.addProp('foglio', l.x, l.y, { id: 'po_' + l.id, nofoot: 1 }); p.act = { l: 'Raccogli', run: C => prendi(C, l, p) }; }
  if (m === 'rocca') W.stage.addProp('tavolo', ...TAVOLO, { id: 'tavoloPo' }).act = { l: 'Posta', run: tavolo }; };
// Chi ne ha già trovata una può essere aiutato da chi cammina con lui
const manca = id => () => trovateL().length && !trovateL().includes(id);
VOCI.push({ id: 'vp1', chi: 'brando', map: 'varco', se: manca('l1'), t: 'C\'è una carta per terra, sotto la piazza. Col nastro. Io non l\'ho toccata.' }, { id: 'vp2', chi: 'runa', map: 'brina', se: manca('l2'), t: 'Nella radura a sud c\'è odore di carta. La carta qui non cresce.' }, { id: 'vp3', chi: 'nives', map: 'portoventa', se: manca('l3'), t: 'Hai visto? In piazza, vicino all\'acqua. Un\'altra busta con il nastro blu.' }, { id: 'vp4', chi: 'kasimir', map: 'vostrad', se: manca('l4'), t: 'Nella strada larga c\'è una busta che nessuno raccoglie. Qui la gente ha paura delle buste.' }, { id: 'vp5', chi: 'nives', map: 'altariva', se: manca('l5'), t: 'Una busta in mezzo alla piazza grande. Ci passano tutti intorno con molta educazione.' }, { id: 'vp6', chi: 'latta', map: 'lume', se: manca('l6'), t: 'RILEVATO NASTRO BLU DAVANTI ALL\'OSSERVATORIO. LO DICO SOTTOVOCE.' });

