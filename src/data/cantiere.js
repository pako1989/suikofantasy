// Le opere della Rocca: con le mani di chi è venuto a vivere lì si costruisce qualcosa, dal capitolo 2 in poi. Prova: test/cantiere.cjs.
// Le mani arrivano da sole a ogni capitolo, e una per ogni incarico concluso. Ogni opera costa mani (`m`), prende il posto di un arredo che c'è già (`al`) e dà un aiuto piccolo (`d`).
// Fatte: S.flags.opere, nell'ordine. Che cosa cambia nel gioco lo chiede opera(id) di state.js: battle.js (infermeria), battle-core.js (locanda), menu.js (bottega, mantice), state.js (mola, scuola), story2.js (forno), qui (serra).
// Va caricato dopo gli incarichi. ATTENZIONE: contiene la trama.
import { S, opera, PASTI } from '../state.js';
import { T } from '../util.js';
import { STORY, D, F } from './story.js';
import { ITEMS } from './chars.js';
import { INCARICHI, fatto } from './incarichi.js';
import { TANTI } from './resa.js';
import { Audio } from '../audio.js';
import { ui, auto } from '../ui.js';
import '../art/propsR.js';
// id, t nome, m mani, d che cosa dà, al [arredo che c'era, x], k arredo nuovo, se (quando si può), cam, noi, chi (chi parla, e dove), txt
export const OPERE = [
  { id: 'infermeria', t: 'Infermeria', m: 2, d: 'Chi cade in uno scontro vinto si rialza con metà dei PV, invece di un quarto.', al: ['tenda', 13.4], k: 'infermeriaRc', cam: [15, 24], noi: [17.4, 25, 'left'], chi: { donna: [15.6, 25, 'left'], sergente: [11.2, 25, 'right'] }, txt: `donna n| Quattro muri. Il quarto non è dritto, ma i malati non se ne accorgono: stanno sdraiati.
sergente n| Letti: sei. Coperte: undici. Bende: quelle che erano le mie lenzuola.
donna n| Gliel'avevo detto, che erano per una cosa importante.
sergente n| Credevo parlasse di me.
| Sara appende fuori dalla porta un mazzetto di erbe. Poi lo raddrizza, e lo raddrizza ancora.
donna n| Ci serviva una porta. Con la porta si può bussare, e chiedere come stai.` },
  { id: 'bottega', t: 'Bottega con lo sconto', m: 2, d: 'Alla Rocca e in ogni bottega, tutto quello che compri costa un decimo in meno.', al: ['bancarella', 15.4], k: 'bottegaRc', cam: [16.4, 15.6], noi: [18.6, 16.6, 'left'], chi: { mercante: [16, 16, 'down'], bimba: [14, 16.4, 'right'] }, txt: `mercante f| Scaffali veri. Con una riga per ogni cosa. Mi sento ricca, e non ho ancora venduto niente.
bimba n| Perché il cartello dice «sconto»?
mercante n| Perché queste assi le ha portate chi compra qui. Se uno ti costruisce il negozio, non gli fai il prezzo di prima.
bimba n| E a me?
mercante n| Tu hai portato i chiodi. Uno alla volta. Ne mancavano sei.
| Lina guarda in alto, molto interessata al soffitto. Una tasca le tintinna.
mercante g| La voce gira. Anche gli altri mercanti dovranno fare un prezzo onesto, se vogliono vedervi ancora.` },
  { id: 'mantice', t: 'Mantice nuovo', m: 2, d: 'Forgiare le armi costa un decimo in meno.', al: ['fornace', 9.6], k: 'manticeRc', cam: [11, 16.6], noi: [13.4, 18.4, 'left'], chi: { fabbro: [9.8, 17.6, 'right'], bimbo: [8, 17.8, 'right'] }, txt: `fabbro f| Soffia! Piano. Più piano. Ecco, così. Senti come respira?
bimbo n| Sembra la nonna di Ugo quando dorme.
fabbro n| Con questo ci vuole metà del carbone. E chi risparmia sul carbone non può farvelo pagare lo stesso.
| Goran passa una mano sul cuoio, cerca una cucitura storta e non la trova.
fabbro s| Ha detto «bene»! L'avete sentito tutti? Ha detto «bene»!
bimbo n| Ha detto «be'».
fabbro f| Vale lo stesso.` },
  { id: 'serra', t: 'Orto coperto', m: 2, d: 'Ogni otto scontri vinti c\'è qualcosa da raccogliere.', al: ['orto', 31], k: 'serraRc', cam: [31, 21.4], noi: [27.4, 22, 'right'], chi: { bimba: [29.4, 22.6, 'up'], oste: [33.6, 22.4, 'left'] }, txt: `oste n| Vetri della vecchia chiusa, telai della segheria. Se fuori nevica, qui dentro è marzo.
bimba f| Quello è il mio! Si chiama Ernesto.
oste n| È un cavolo.
bimba n| Sì. Ernesto è un cavolo.
| Tra le foglie ci sono anche le erbe per gli unguenti, piantate in fila, con un'etichetta ciascuna. Le etichette le ha scritte Lina. Due sono disegni.
oste n| Passate ogni tanto. Quello che cresce è di chi passa. Ernesto no.` },
  { id: 'forno', t: 'Forno in pietra', m: 3, d: 'In cucina c\'è un piatto in più: Velocità +10%.', se: () => F('evasione'), al: ['calderone', 30.6], k: 'fornoRc', cam: [29.8, 16.6], noi: [27.4, 17.2, 'right'], chi: { bimbo: [29, 16.8, 'right'], oste: [32.4, 16.8, 'left'] }, via: ['foscoF'], txt: `oste n| La prima infornata è venuta nera. La seconda, nera da una parte sola. Questa è la terza.
| È pane. Pane vero, con la crosta che canta quando la spezzi. Per un momento nessuno dice niente.
bimbo c| Sa di casa mia.
oste n| La casa tua non aveva il forno, Pico. Il pane veniva dal mulino.
bimbo n| Sa di quando arrivava.
| Fosco ne prende un pezzo, lo guarda controluce e se lo mette in tasca. Più tardi ne chiede un altro.
oste f| La ricetta entra nel menù. Mangiare questo e restare seduti non si può: viene voglia di partire.` },
  { id: 'scuola', t: 'Scuola', m: 3, d: 'Chi non è in squadra guadagna la stessa esperienza di chi combatte.', al: ['panca', 23.4], k: 'scuolaRc', cam: [23.4, 21.8], noi: [20.6, 24, 'right'], chi: { sergente: [25.6, 21.4, 'left'], bimba: [22, 23.3, 'up'], bimbo: [23.4, 23.5, 'up'] }, txt: `sergente n| Prima lezione. Come si legge una mappa.
bimba n| E la seconda?
sergente n| Come si piega. È più difficile.
| Dietro ai bambini, un po' in disparte, si sono seduti anche tre soldati, un minatore e chi stasera non è di turno. Hanno tutti qualcosa per scrivere.
bimbo n| Sergente, lei dove ha imparato?
sergente n| Sbagliando. Qui cerchiamo di fare prima.
| Alla lavagna, sotto la mappa, qualcuno ha già scritto: «Domani: come si cade». È la grafia di Holt.` },
  { id: 'mola', t: 'Mola ad acqua', m: 4, d: 'Le armi reggono due perle dal livello 2 e tre dal livello 4.', al: null, k: 'molaRc', x: 35.6, y: 20.4, cam: [33.6, 19.6], noi: [31.6, 18.4, 'right'], chi: { bimbo: [33, 20, 'right'], fabbro: [33.4, 18.4, 'right'] }, via: ['zaira', 'ilaria'], txt: `bimbo n| Il disegno è di Teo. Io ho tenuto fermo il foglio. Tutto il tempo.
fabbro n| Apri l'acqua, Pico.
| La ruota fa mezzo giro, si ferma, ci pensa. Poi parte, e non smette più.
bimbo r| Gira! Gira! Gira da sola!
fabbro n| La pietra gira sempre alla stessa velocità. Vuol dire che nelle lame posso fare un buco piccolo e pulito, e metterci una perla prima che siano pronte del tutto.
| Dalla ruota parte anche una cinghia, e in fondo alla cinghia una lampada. È la prima luce della Rocca che non ha bisogno di olio né di cristallo.
bimbo c| Stasera dormo qui. Così se si ferma lo so.` },
  { id: 'locanda', t: 'Locanda vera', m: 2, d: 'Il gruppo comincia ogni scontro con 15 PS in più.', al: ['tenda', 28.6], k: 'locandaRc', cam: [28.4, 24.6], noi: [25.6, 26, 'right'], chi: { oste: [28, 25.6, 'left'], mercante: [31, 25.4, 'left'] }, txt: `oste n| Prima era un telo, due casse e una promessa. Il telo adesso è quattro lenzuola.
mercante n| E le casse?
oste n| Sono il bancone.
| Dentro ci sono otto letti, tutti diversi. Uno è una barca. Dalla finestra si vede il fuoco, e chi ci sta intorno.
oste f| Il nome resta: «Il Ponte Che Non C'è Più». Però sotto ho aggiunto una riga.
| La riga dice: «Si dorme bene lo stesso».
mercante n| Chi dorme in un letto si batte meglio, il giorno dopo. Non l'ho letto, l'ho visto.` },
];
// Che cosa dicono dopo, una volta sola, prima delle parole di sempre
const DOPO = { donna: ['infermeria', 'donna f| Oggi hanno bussato in nove. Sette stavano benissimo. Volevano provare la porta.'], mercante: ['bottega', 'mercante n| Con lo sconto vendo di più. Mia madre lo diceva. Io le rispondevo che non sapeva fare i conti.'], fabbro: ['mantice', 'fabbro f| Il mantice l\'ho chiamato Ferrando. Sbuffa, si lamenta, e non si ferma mai.'], oste: ['locanda', 'oste n| Il letto a forma di barca lo vogliono tutti. Ho dovuto fare una lista.'], bimba: ['serra', 'bimba n| Ho detto a Ernesto che siete tornati. Era contento. Era verde.'], bimbo: ['mola', 'bimbo f| Non si è mai fermata. L\'ho controllata settantuno volte.'], sergente: ['scuola', 'sergente n| Ieri Pico mi ha corretto una data. Aveva ragione lui. Non ditelo in giro.'] };
export const RACCOLTO = 8;
// I capitoli da cui si può costruire, e quante mani ci sono in tutto
const CAP = ['ritorno', 'cap3', 'cap4', 'cap5'];
export const fatte = () => S.flags.opere || [], opereDi = id => OPERE.find(o => o.id === id);
export const mani = () => CAP.filter(F).length * 2 + INCARICHI.filter(q => fatto(q.id)).length + (S.met.arresi ? 1 : 0) - fatte().reduce((a, id) => a + (opereDi(id)?.m || 0), 0);
export const aperto = () => !S.storia && F('ritorno') && !(F('serata') && !F('piano')) && !F('soglia1');
export const possibili = () => OPERE.filter(o => !fatte().includes(o.id) && (!o.se || o.se()));
export const pronta = () => aperto() && possibili().some(o => o.m <= mani());
PASTI.pane = { n: 'Pane della Rocca', d: 'Velocità +10%', mod: { vel: 1.1 }, opera: 'forno', dice: 'fosco n| La crosta è opera loro. La mollica è opera mia. Il resto lo fa la fame.' };
// Al posto dell'arredo di prima. Le caselle occupate restano quelle: le scene della Rocca non se ne accorgono
function posa(W, o) {
  const st = W.stage; if (st.props.some(p => p.k === o.k)) return; if (!o.al) { st.addProp(o.k, o.x, o.y, { id: 'op_' + o.id }); return; }
  const p = st.props.find(q => q.k === o.al[0] && Math.abs((q.x - T / 2) / T - o.al[1]) < .2); if (!p) return; st.foot(p, 0); st.props = st.props.filter(q => q !== p); const n = st.addProp(o.k, (p.x - T / 2) / T, (p.y - T) / T, { ...p.o, id: 'op_' + o.id }); n.act = p.act;
}
async function costruisci(C, o) {
  const W = C.W; C.scene(); await C.fade(1, 500); (S.flags.opere ||= []).push(o.id); posa(W, o); const cast = new Set(Object.keys(o.chi)); for (const id of o.via || []) if (W.get(id) && !W.get(id).fol) W.get(id).hidden = true;
  C.group(...o.noi); for (const id in o.chi) C.place(id, ...o.chi[id]); const L = W.ents.filter(e => e.hero || e.fol || cast.has(e.id)); for (const e of W.ents) if (!L.includes(e) && L.some(z => Math.hypot(z.x - e.x, z.y - e.y) < 30)) e.hidden = true;
  if (!auto.on) for (let i = 0; i < 4; i++) { C.sfx(i % 2 ? 'hit' : 'door'); await C.wait(260); } C.cam(...o.cam, 0); await C.fade(0, 700); await D(C, typeof o.txt === 'function' ? o.txt() : o.txt); await C.fade(1, 400);
  C.goto('rocca', 13.6, 14.7, 'up'); await C.camBack(0); await C.fade(0, 400); Audio.sfx('join'); ui.toast(`La Rocca cresce: <b>${o.t}</b>`); C.save();
}
export const cantiere = async C => {
  C.scene(); if (!S.met.cantiere) { S.met.cantiere = 1; await D(C, `| Un tavolo pieno di disegni. Alcuni sono progetti. Uno è un cavallo.\n| Sopra c'è un biglietto di Mina: «Chi arriva alla Rocca vuole dare una mano. Le mani ci sono. Dite voi da dove si comincia.»\n| Le mani arrivano con la gente: qualcuna a ogni capitolo, una in più per ogni favore concluso.`); }
  // Chi si è arreso negli scontri ha raccontato in giro com'è andata
  if (aperto() && !S.met.arresi && S.flags.arresi >= TANTI) { S.met.arresi = 1; await D(C, `| Davanti al tavolo c'è un uomo con le mani bene in vista. Porta una giacca da soldato con le mostrine scucite.\n| «Mi sono arreso a voi, tempo fa. Mi avete lasciato andare.»\n| Guarda i progetti. Ne raddrizza uno.\n| «Sono un carpentiere. Lo ero prima. Se posso.»\naren f| Il cavallo no. Tutto il resto sì.\n| C'è un paio di mani in più.`); C.save(); }
  const P = possibili(), n = mani(); if (!P.length) return D(C, fatte().length === OPERE.length ? '| Tutti i progetti hanno una riga sopra: fatto. È rimasto solo il cavallo.' : '| Per adesso non c\'è altro da costruire.');
  if (!aperto()) return D(C, '| Stasera non lavora nessuno.');
  const r = await C.choose(`Mani libere: ${n}. Che cosa si costruisce?`, [...P.map(o => `${o.t} (${o.m} mani)${o.m > n ? ' · non bastano' : ''}`), 'Niente, per ora']), o = P[r]; if (!o) return; await D(C, `| ${o.t}. ${o.d}`); if (o.m > n) return D(C, '| Le mani non bastano ancora. Chi aiuta qualcuno, di solito, ne trova una in più.');
  if (await C.choose(`Costruire: ${o.t}? Servono ${o.m} mani su ${n}.`, ['Cominciamo', 'Aspettiamo'])) return; await costruisci(C, o);
};
// L'orto coperto: matura con gli scontri vinti (li conta battle.js)
const FRUTTI = () => F('cap5') ? { pozione5: 1, tisana3: 1 } : F('cap4') ? { pozione3: 2, tisana2: 1 } : F('cap3') ? { pozione3: 1, tisana2: 1 } : { pozione2: 2, tisana: 1 };
export const maturo = () => (S.flags.ortoRc || 0) >= RACCOLTO;
const raccogli = async C => { C.scene(); if (!maturo()) return D(C, '| È tutto ancora piccolo. Ernesto è in gran forma.'); S.flags.ortoRc = 0; const L = Object.entries(FRUTTI()).filter(([k]) => ITEMS[k]); await D(C, '| Le erbe sono pronte. Accanto c\'è già un vasetto pulito, con il nome di chi passa.'); for (const [k, n] of L) C.give(k, n); segna(C.W); C.save(); };
const segna = W => { const st = W.stage, p = st.prop('op_serra'), t = st.props.find(q => q.k === 'progettiRc'); if (p) { p.act = { l: 'Raccogli', run: raccogli }; p.segno = maturo(); } if (t) { t.act = { l: 'Progetti', run: cantiere }; t.segno = pronta(); } };
const una = { dress: STORY.dress, npcs: STORY.npcs };
STORY.dress = (m, W) => {
  una.dress(m, W); if (m !== 'rocca' || S.storia || !F('ritorno')) return; const st = W.stage; for (const id of fatte()) if (opereDi(id)) posa(W, opereDi(id));
  const c = st.props.find(p => p.k === 'cassa' && Math.abs(p.x / T - 13.1) < .3); if (c) { st.foot(c, 0); c.k = 'progettiRc'; st.foot(c, 1); } segna(W);
};
STORY.npcs = m => {
  const L = una.npcs(m); if (m !== 'rocca' || S.storia || !fatte().length) return L;
  for (const n of L) { const id = n.id || n.look, d = DOPO[id], v = n.talk; if (!d || !v || !opera(d[0]) || S.met['rc_' + id] || F('serata') && !F('piano')) continue; n.talk = async C => { if (S.met['rc_' + id]) return v(C); S.met['rc_' + id] = 1; await D(C, d[1]); }; }
  return L;
};
