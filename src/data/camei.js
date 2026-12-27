// Rimandi fra le storie a parte: carte e oggetti che parlano di un'altra storia, e ogni tanto una persona di passaggio.
// Non servono a niente per andare avanti e non rivelano né la fine dell'altra storia né la trama principale. Non bloccano il passo. Prova: test/aperture.cjs
import { S } from '../state.js';
import { STORY, D } from './story.js';
// [storia, mappa, x, y, oggetto, testo]
export const RIMANDI = [
  ['recita', 'quinteSp', 3, 12, 'foglio', `| Un biglietto da visita, portato dal vento da chissà dove. «Ditta Requie. Fantasmi, presenze, piccoli traslochi. Castelli: prezzo da concordare.»`],
  ['fantasmi', 'viaR', 38, 8, 'foglio', `| Una locandina scollata a metà. «COMPAGNIA BRACCI. Stasera: la strage dei principi, in tre atti. Si ride.»\n| Sotto, a mano: «si aggiustano anche sedie».`],
  ['torneo', 'piazzaJ', 41, 10, 'foglio', `| «Al ristorante del torneo si cerca una cuoca. L'ultima portava ai clienti quello che volevano, invece di quello che avevano ordinato.»\n| Qualcuno ha aggiunto a matita: «Io lo volevo davvero, il pesce».`],
  ['posta', 'postaPo', 4, 8, 'foglio', `| Una circolare delle Poste. «Sezione supplenti: si elogia il signor Lanza T., che timbra senza guardare. Si prega comunque di guardare.»`],
  ['borgo', 'borgoQ', 44, 8, 'cassa', `| Una cassa arrivata per errore, piena di sabbia gialla. Il cartellino dice: «Ultimacqua. Campione. Qui sopra una volta c'era il mare. Se l'avete visto passare, scrivete».`],
  ['carovana', 'ultimaCv', 34, 13, 'cassa', `| «Sale di Borgo Sale. Conserva tutto.» La cassa è a metà.\n| Chi ha una pozza di mare asciutto davanti a casa, e compra il sale da fuori, di solito non vuole parlarne.`],
  ['ricordi', 'viaW', 36, 13, 'foglio', `| Un volantino. «TACCHI, arrotatura. Coltelli da pane, forbici, lame. Su richiesta si spuntano anche.» Il disegno è un mulo. È fatto bene, il mulo.`],
  ['nord', 'stazioneT', 40, 12, 'foglio', `| Oggetti smarriti. «Un ombrello. Una dentiera. Un'ala di aliante: la proprietaria ha detto che ripassa, e che non si ferma.»`],
  ['giallo', 'atrioGi', 20, 8, 'foglio', `| Una cartolina, usata come segnalibro e poi dimenticata. Una locomotiva nella neve, vista di fronte. Dietro c'è scritto soltanto: «Si scansi».`],
  ['coperto', 'trattCu', 2, 10, 'foglio', `| Una ricevuta molto vecchia. «Due minestre, un letto, avena per una mula di nome Duchessa. La mula ha mandato indietro l'avena.»`],
  ['mostro', 'scuolaY', 5, 10, 'foglio', `| Una pagina strappata da un sussidiario. «Solenza, la città delle tre corone. Domanda: a che cosa serve la terza?»\n| La risposta di un bambino: «A tenere il posto». Il maestro ha dato dieci.`],
  ['zaira', 'altarivaZ', 49, 8, 'foglio', `| «Aeronave Malanotte. Si imbarcano merci e passeggeri. Per le storie, chiedere al capitano. Per i prezzi, alla nostroma.»`],
  ['rotta', 'mercatoD', 6, 14, 'foglio', `| «Carnevale di Altariva: si affittano maschere. Cauzione: il nome vero.» Il venditore giura che non gliene hanno mai restituita una.`],
  ['testimone', 'moloTe', 13, 5, 'foglio', `| Un volantino umido. «Osmano, materassi. Si provano. Lungosonno, via del Cuscino.» Sotto: «Chi dorme male porti pure quello che ha sognato».`],
];
// [storia, mappa, x, y, chi, verso, battute, quando]. Solo in mappe dove si cammina liberi. Chi è di passaggio c'è solo quando per strada ci sono gli altri
export const PASSAGGI = [
  ['recita', 'quinteSp', 4, 8, 'bruna', 'right', `bruna n| Affilatura. Il castello ha mandato giù trentun coltelli, tutti da cucina.\n| Passa il pollice su una lama, di traverso, come si fa con le cose che si conoscono.\nbruna f| Tre giorni fa mi hanno iscritto per sbaglio a una gara di spade. Le verdure sono un'altra vita.`],
  ['torneo', 'piazzaJ', 15, 12, 'ginepraSp', 'down', `| Una ragazza coi capelli raccolti in una matita inchioda la gamba di una panca. Tre colpi, dritti.\nginepraSp n| Vent'anni in mezzo ai teatri, e la cosa che si rompe di più sono sempre le sedie.\nginepraSp f| Se si siede qui, stasera, applauda piano. È colla fresca.`],
  ['testimone', 'rivaTe', 20, 6, 'ragazzaX', 'down', `ragazzaX n| Vinca Lodi, posta aerea. Questo è il lago di Montelungo?\ndaliaTe n| È Calamora.\nragazzaX n| Lago sbagliato. Bello, però.\n| Guarda le nuvole, gira la mappa, la rigira.\nragazzaX n| Non mi fermo. È una regola.`, () => S.flags.oraTe === 4],
];
const dress = STORY.dress, npcs = STORY.npcs;
STORY.dress = (m, W) => { dress(m, W); if (!S.storia) return; for (const [s, k, x, y, o, t] of RIMANDI) if (s === S.storia && k === m) W.stage.addProp(o, x, y, { id: 'rim_' + s, nofoot: 1, solid: 0 }).act = { l: 'Guarda', run: C => { C.scene(); return D(C, t); } }; };
STORY.npcs = m => { const L = npcs(m); if (S.storia && L.length) for (const [s, k, x, y, look, dir, t, se] of PASSAGGI) if (s === S.storia && k === m && (!se || se())) L.push({ look, x, y, dir, talk: C => { C.scene(); return D(C, t); } }); return L; };
