// Introduzione e intermezzi fra i capitoli: testi e quadri. ATTENZIONE: contiene la trama.
// RACCONTI: per ogni racconto, titolo, quando si può rivedere, musica e quadri [scena, riga, riga…].
// SCENE: strati dal più lontano al più vicino, [quanto si sposta con la camera, pittura]; vivo[i] anima sopra lo strato i.
import { noise, rng } from '../util.js';
export const RACCONTI = {
  intro: { t: 'Introduzione', se: '', musica: 'memoria', quadri: [
    ['marca', 'Fra due grandi potenze c\'è una terra di colline, con un fiume e molti ponti. Si chiama Marca.', 'Da una parte l\'Impero di Kharsa, dall\'altra la Lega di Valmora. Di notte, dalla Marca, si vedono le luci di tutti e due.'],
    ['ecoliti', 'Sotto le colline crescono gli ecoliti: pietre che fanno luce e calore. Ci si accendono le stufe, i lampioni e, purtroppo, i cannoni.', 'Una volta usate non pesano più niente. Nessuno si è mai chiesto perché.'],
    ['guerra', 'Per quelle pietre, ogni trent\'anni, qualcuno attraversa la Marca con un esercito. Poi si scusa per il fango.', 'L\'ultima volta è stata trent\'anni fa.'],
    ['forte', 'A Forte Falco ci sono qualche decina di brande, un pozzo e un campo per farsi male in modo ordinato.', 'C\'è anche un ragazzo con la sciarpa rossa. Disegna mappe e dorme poco. Si chiama Aren Solvane.'],
    ['sogno', 'Da quando è nato fa sempre lo stesso sogno: una torre bianca, una corda, una campana.', 'Di solito si sveglia prima che suoni.'],
  ] },
  dopo1: { t: 'Tre settimane', sotto: 'Dal capitolo 1 al 2', se: 'cap2', musica: 'triste', quadri: [
    ['cenere', 'Di Ponteluce restano i muri più bassi e un ponte a metà. Kharsa dà la colpa alla Marca. Valmora dà la colpa a Kharsa.', 'Sono d\'accordo soltanto sul numero dei morti: quarantuno.'],
    ['valichi', 'La Lega è entrata in guerra con due mesi di anticipo. Poi è arrivato il freddo, e i due eserciti si sono fermati ai valichi, a guardarsi i fuochi.'],
    ['cascata', 'Dietro una cascata che non è su nessuna mappa, cinquantatré persone hanno imparato a parlare piano.', 'La mappa l\'ha disegnata Aren. La cascata l\'ha lasciata fuori.'],
  ] },
  dopo2: { t: 'Dieci settimane', sotto: 'Dal capitolo 2 al 3', se: 'cap3', musica: 'varco', quadri: [
    ['muro', 'Al Valico di Brina la strada non c\'è più. C\'è un muro bianco, alto come tre case, e il vento ci passa sopra e basta.', 'I due eserciti sono tornati a casa vivi. Nessuno sa bene come scriverlo nei rapporti.'],
    ['kharsa', 'A Vostrad ci sono cento ciminiere, e ogni settimana ne fuma qualcuna di meno. La gente fa la fila per il calore, con il numero scritto sul polso.'],
    ['valmora', 'Ad Altariva i lampioni restano accesi anche di giorno. Se si spengono, qualcuno potrebbe pensare che anche la Lega ha freddo.'],
    ['porte', 'Alla Rocca, intanto, un fabbro ha montato una porta. Poi un\'altra. Adesso quando fuori tira vento c\'è qualcosa da chiudere.'],
  ] },
  dopo3: { t: 'L\'inverno più corto', sotto: 'Dal capitolo 3 al 4', se: 'cap4', musica: 'legame', quadri: [
    ['lago', 'Nella notte più lunga dell\'anno, gli specchi di un palazzo si sono rotti tutti insieme. Tranne uno.', 'Gli ospiti, tornati a casa, hanno raccontato di aver ballato benissimo.'],
    ['carri', 'La tregua vale fino a primavera. Sulle strade della Marca i carri rossi e i carri verdi si danno la precedenza, e nessuno dei due sa come si fa.'],
    ['gessetto', 'Alla Rocca una bambina ha chiesto a tutti quanto manca alla primavera. Le hanno risposto: ventuno giorni.', 'È andata a cercare un gessetto.'],
  ] },
  dopo4: { t: 'Un rintocco', sotto: 'Dal capitolo 4 al 5', se: 'cap5', musica: 'campanaro', quadri: [
    ['rintocco', 'Quella notte una campana si è sentita nello stesso momento a Vostrad, ad Altariva e in fondo alle miniere. Le madri hanno contato i figli, e i conti tornavano.'],
    ['risale', 'Era il primo giorno di primavera. Poi la neve che si era sciolta è tornata sui rami, una goccia alla volta.'],
    ['manca', 'Alla Rocca si sono guardati tutti, come quando si esce di casa e si ha l\'impressione di aver dimenticato qualcosa.', 'Nessuno riusciva a dire che cosa. O chi.'],
  ] },
  // La Capitana: se 'mai' vuol dire che non compaiono nel Diario di Aren
  cap1: { t: 'La casa vicino al mulino', se: 'mai', musica: 'ninna', quadri: [
    ['focolare', 'C\'era una casa, vicino a un mulino. Il gradino scricchiolava. D\'inverno entrava uno spiffero, e ogni autunno qualcuno prometteva di aggiustarlo.', 'La sera, prima di dormire, si cantava una canzone di sette note. L\'ultima si faceva con gli occhi chiusi.'],
    ['orme', 'Una notte il papà disse che andava ad aggiustare una campana. Mise la sciarpa al collo della sua bambina, così, intanto, la sciarpa si riposava.', 'Poi la campana suonò. E il mondo, che è molto educato, tornò indietro per lasciarla passare.', 'Dimenticò soltanto una cosa.'],
  ] },
  cap2: { t: 'Quarantuno lanterne', se: 'mai', musica: 'memoria', quadri: [
    ['lanterne', 'Quell\'autunno, a Ponteluce, non successe niente. Tommaso Venn non aggiustò lo steccato. Un fornaio bruciò il pane. Un ragazzo e una ragazza comprarono una casa senza quasi un tetto.', 'Nei libri di storia non c\'è scritto. I libri non sanno cosa farsene, di un autunno così.'],
    ['novanta', 'Al forte, sul muro di un ufficio, qualcuno contava.'],
  ] },
  cap3: { t: 'Il centesimo mondo', se: 'mai', musica: 'triste', quadri: [
    ['risale', 'La neve tornò sui rami, una goccia alla volta. Le ferite si chiusero. Le parole rientrarono in bocca a chi le aveva dette.', 'Vent\'anni ripassarono al contrario, in silenzio, come gente che esce da teatro a metà.'],
    ['orme', 'Di quel mondo non restò niente. Né la tazza scheggiata, né lo steccato, né una zuppa di farro il giovedì.', 'Restò lei, in piedi, con le tasche piene di cose che nessuno le aveva mai dato.'],
  ] },
};
const casette = (q, L, o) => { for (const [n, x, y, s, f] of L) q.metti('o:' + n, q.cx + x, q.O + y, { s, f, ...o }); };
const gente = (q, L, o = {}) => { for (const [n, x, y, fr = 'down0', f] of L) q.metti(n + ':' + fr, q.cx + x, q.O + y, { f, ...o }); };
// File di soldati lontani con le insegne, verso +1 o -1
const schiera = (q, x, y, verso, n, look, bandiera, tinta, s = .6, k = .8) => { for (let r = 1; r >= 0; r--) for (let i = 0; i < n; i++) { const X = q.cx + x - verso * (i * 15 + r * 7) * s / .6, Y = q.O + y - r * 5; if (i % 3 === 1 && r) q.metti('o:' + bandiera, X, Y - 2, { s: s * 1.15, t: tinta, k: k * .75 }); q.metti(look + ':side0', X, Y, { s, f: verso < 0, t: tinta, k }); } };
const cristalli = (q, L, tinta, k) => { for (const [x, y, s, f, v] of L) q.metti(v ? 'o:cristalloV' : 'o:cristallo', q.cx + x, q.O + y, { s, f, t: tinta, k }); };
const grotta = (q, col, col2, alto = .3, largo = 92) => { const x = q.x; for (let X = 0; X < q.W; X++) { const d = Math.abs(X - q.cx) / largo, v = noise(X / 9, 3) * 16 + noise(X / 3, 9) * 5, y = q.O * alto * (.35 + d * d * .9) + v; x.fillStyle = col; x.fillRect(X, 0, 1, y); x.fillStyle = col2; x.fillRect(X, y - 2, 1, 2); if (d > 1) { x.fillStyle = col; x.fillRect(X, 0, 1, q.O + 6 - Math.max(0, 40 - (d - 1) * 160)); } } return q; };
export const SCENE = {
  // --- La Capitana ---
  focolare: { strati: [
    [.05, q => q.cielo([0, '#0b1030'], [.55, '#26305f'], [1, '#6a5f8e']).stelle(80).disco(q.cx - 52, q.O * .22, 9, '#f2ecd8')],
    [.3, q => q.monti(4, 26, 30, 40, '#3a4474', '#c8d2ee', 4)],
    [.55, q => { q.colli(9, 8, 18, 34, '#8c9cc8', '#dfe8fa', 3); casette(q, [['pinoN', -92, 4, .7], ['pinoN2', -70, 0, .55], ['pinoN', 96, 4, .75], ['pinoN3', 74, -1, .5]], { t: '#3a4a7c', k: .4 }); }],
    [.9, q => { q.terra('#b9c6e4', '#dbe5f8'); q.alone(q.cx - 6, q.O - 4, 74, '#ffb050', .5); casette(q, [['mulino', 46, 6, 1], ['casa', -10, 12, 1.15]], { t: '#26305c', k: .22 }); q.riq(q.cx - 30, q.O - 6, 6, 7, '#ffd67a').riq(q.cx + 4, q.O - 6, 6, 7, '#ffd67a').alone(q.cx - 27, q.O - 3, 22, '#ffc060', .6).alone(q.cx + 7, q.O - 3, 22, '#ffc060', .6); casette(q, [['staccionata', -58, 18, .9], ['staccionata', -76, 18, .9], ['cumulo', 26, 22, 1], ['pinoN', -100, 26, 1.1]]); }],
  ], vivo: { 3: (v, t) => { v.fumo(v.cx + 6, v.O - 58, t, '#e6e2f0', 58, .8); v.part('neve', 90, t, '#fff'); v.alone(v.cx - 10, v.O, 46 + Math.sin(t * 3) * 3, '#ffb050', .22); } } },
  orme: { strati: [
    [.05, q => q.cielo([0, '#8f9cc0'], [.6, '#bcc7e0'], [1, '#e6ecf8'])],
    [.3, q => q.monti(6, 16, 30, 46, '#a9b6d4', '#eef3fc', 4)],
    [.6, q => { q.colli(3, 6, 14, 40, '#c6d1e8', '#f4f8ff', 3); casette(q, [['seccoN', -84, 4, .7], ['seccoN', 90, 2, .6], ['pinoN', 70, 0, .5]], { t: '#8492b8', k: .5 }); }],
    [.95, q => { q.terra('#dbe4f4', '#eef4fd'); const x = q.x; x.fillStyle = '#7f92bb'; for (let i = 0; i < 26; i++) { const k = i / 26, X = q.cx - 96 + k * 104 + Math.sin(k * 7) * 6, Y = q.H - 8 - k * (q.H - q.O - 26); x.fillRect(X + (i % 2 ? 3 : -3) | 0, Y | 0, 3, 2); } gente(q, [['ilariaB', 14, 20, 'side0']], { s: 1 }); casette(q, [['cumulo', -40, 14, .8], ['cumulo', 66, 26, 1.1], ['seccoN', 104, 30, 1.2]]); }],
  ], vivo: { 1: (v, t) => v.part('neve', 60, t * .7, '#fff', { a: .7 }), 3: (v, t) => v.part('neve', 130, t, '#fff') } },
  lanterne: { strati: [
    [.05, q => q.cielo([0, '#0a0f30'], [.5, '#1e2a5c'], [1, '#4a4a80']).stelle(120).disco(q.cx + 56, q.O * .24, 10, '#f7efd6')],
    [.35, q => q.colli(5, 14, 28, 36, '#16204a', '#2c3c70')],
    [.7, q => { casette(q, [['casa', -84, 4, .8], ['casa2', -52, 2, .7], ['mulino', 60, 4, .8], ['casa3', 92, 4, .8]], { t: '#141c44', k: .55 }); for (const [x, y] of [[-92, -6], [-80, -6], [-52, -6], [58, -8], [90, -6]]) q.riq(q.cx + x, q.O + y, 3, 4, '#ffd67a'); }],
    [1, q => { const x = q.x; for (let y = q.O; y < q.H; y++) for (let X = 0; X < q.W; X++) { x.fillStyle = noise(X / 16, y / 2.4) > .56 ? '#2f4a86' : '#1b2c60'; x.fillRect(X, y, 1, 1); } q.riq(0, q.O - 1, q.W, 5, '#6a4e40').riq(0, q.O - 3, q.W, 2, '#b8906c'); for (let i = 0; i < 16; i++) q.riq(i * 18, q.O - 13, 2, 14, '#5a4236'); q.riq(0, q.O - 14, q.W, 2, '#8a6a52'); gente(q, [['aren', -6, 0, 'down0'], ['ione', 10, 0, 'down0'], ['tommaso', -58, 0, 'down0'], ['agata', -44, 0, 'down0'], ['bimba', 40, 0, 'down0'], ['piero', 66, 0, 'down0']], { t: '#1a2350', k: .3 }); }],
  ], vivo: { 3: (v, t) => { for (let i = 0; i < 18; i++) { const k = ((t * .02 + i / 18) % 1), X = v.cx + ((i * 47) % 200 - 100) * (.4 + k * .7) + Math.sin(t * .6 + i) * 3, Y = v.O + 10 + k * (v.H - v.O), s = 1 + k * 3; v.alone(X, Y, 9 + k * 24, '#ffb050', .5); v.riq(X - s / 2, Y - s / 2, s, s, '#ffe9a0'); } } } },
  novanta: { strati: [
    [.2, q => { q.cielo([0, '#4a3f4c'], [1, '#6a5a60']); const x = q.x; for (let y = 0; y < q.H; y += 14) for (let X = -((y / 14 % 2) * 13); X < q.W; X += 26) { x.fillStyle = noise(X / 9 + 2, y / 9) > .5 ? '#5c4e56' : '#645660'; x.fillRect(X + 1, y + 1, 25, 13); } x.strokeStyle = '#efe9dc'; x.globalAlpha = .85; for (let i = 0; i < 90; i++) { const c = i % 15, r = i / 15 | 0, X = q.cx - 90 + c * 12 + (noise(i, 3) - .5) * 2, Y = q.O * .24 + r * 13 + (noise(i, 7) - .5) * 2; x.strokeRect((X | 0) + .5, (Y | 0) + .5, 8, 8); if (i < 31) { x.beginPath(); x.moveTo(X, Y + 8); x.lineTo(X + 9, Y); x.stroke(); } } x.globalAlpha = 1; q.alone(q.cx + 70, q.O, 110, '#ffb050', .4); }],
    [.9, q => { q.terra('#5a4030', '#6b4d38'); casette(q, [['scrivania', 34, 22, 1.2], ['candelabro', 92, 24, 1.1]]); gente(q, [['ilaria', -26, 26, 'up0']], { s: 1.3 }); }],
  ], vivo: { 1: (v, t) => { v.alone(v.cx + 92, v.O - 8, 40 + Math.sin(t * 9) * 3, '#ffb050', .4); v.part('luce', 16, t, '#ffe9c0'); } } },
  marca: { strati: [
    [.05, q => q.cielo([0, '#0c1236'], [.5, '#27316e'], [.82, '#6a5a94'], [1, '#c98a86']).stelle(110).disco(q.cx + 34, q.O * .24, 13, '#f7efd6').disco(q.cx + 30, q.O * .23, 11, '#e6dcc0')],
    [.2, q => { q.alone(q.cx - 78, q.O - 24, 60, '#ff6a3a', .55).alone(q.cx + 80, q.O - 22, 60, '#ffd98a', .5).monti(3, 22, 34, 46, '#3a3c78', '#5a5a98'); for (let i = 0; i < 9; i++) q.riq(q.cx - 108 + i * 7, q.O - 42 - (i * 5 % 14), 3, 40, '#24244e'); q.luci(q.cx - 108, q.O - 30, 60, 12, 26, '#ff9a5a', 3); for (const [x, r, h] of [[62, 7, 14], [80, 11, 22], [98, 7, 15]]) q.disco(q.cx + x, q.O - 18 - h, r, '#2c2c58').riq(q.cx + x - r, q.O - 18 - h, r * 2, 40, '#2c2c58').riq(q.cx + x, q.O - 26 - h - r, 1, 8, '#2c2c58'); q.luci(q.cx + 50, q.O - 34, 60, 16, 34, '#ffe6a0', 8); }],
    [.45, q => q.colli(8, 6, 26, 40, '#2b3a63', '#47588a')],
    [.8, q => { q.terra('#22304f', '#2a3b5c'); q.colli(5, -4, 10, 30, '#253454', '#4a5f88'); const x = q.x; for (let y = q.O - 2; y < q.H; y++) { const k = (y - q.O + 2) / (q.H - q.O), c = q.cx + Math.sin(k * 5 + .6) * 16, w = 7 + k * 60; x.fillStyle = '#3f5c98'; x.fillRect(c - w / 2 | 0, y, w | 0, 1); if (y % 4 === 0) { x.fillStyle = '#7f9ad0'; x.fillRect(c - w / 4 + (y * 7 % 9) | 0, y, w / 3 | 0, 1); } }
      casette(q, [['casa', -70, 12, .5], ['casa2', -38, 4, .38], ['casa', 74, 10, .46, 1], ['mulino', 44, 6, .46], ['albero', -96, 16, .7], ['albero', 102, 18, .7], ['pino', -52, 20, .55]], { t: '#1c2648', k: .5 }); for (const [x, y] of [[-78, 3], [-66, 3], [-40, -2], [68, 2], [80, 2], [45, -6]]) q.riq(q.cx + x, q.O + y, 3, 3, '#ffd67a'); q.riq(q.cx - 22, q.O + 13, 50, 4, '#8a6a52').riq(q.cx - 22, q.O + 11, 50, 1, '#c09a78'); for (let i = 0; i < 6; i++) q.riq(q.cx - 21 + i * 9.4, q.O + 6, 2, 13, '#6a4e40'); }],
  ], vivo: { 3: (v, t) => { for (const [x, y] of [[-72, 4], [-39, -1], [74, 3], [46, -5]]) v.alone(v.cx + x, v.O + y, 18 + Math.sin(t * 3 + x), '#ffb050', .4); v.part('luce', 22, t, '#ffe9a0', { y0: v.O - 10, y1: v.H }); } } },
  ecoliti: { strati: [
    [.1, q => q.cielo([0, '#070a1c'], [.6, '#101c40'], [1, '#1c3a62']).alone(q.cx, q.O - 40, 110, '#2a8ad0', .5)],
    [.35, q => { q.monti(7, 30, 40, 24, '#14254a', '#23407a'); cristalli(q, [[-60, -18, .7], [-20, -30, .55, 1], [24, -26, .8], [66, -14, .65, 1], [44, -40, .4], [-88, -28, .6]], '#2a6ab0', .35); }],
    [.7, q => { grotta(q, '#0b1228', '#2a4a80', .5, 104); q.terra('#1a2442', '#22305a'); cristalli(q, [[-84, 6, 1.3], [-60, 12, .8, 1], [78, 4, 1.5, 1], [54, 12, .7], [100, 16, 1]], '#3ab0f0', .12); for (let i = -3; i < 14; i++) q.riq(q.cx - 110 + i * 18, q.O + 20, 5, 7, '#4a3528'); q.riq(0, q.O + 19, q.W, 2, '#8a90a8').riq(0, q.O + 25, q.W, 2, '#6a7090'); q.metti('o:carrello', q.cx + 30, q.O + 26); cristalli(q, [[24, 8, .6], [38, 9, .5, 1]]); gente(q, [['minatore', -8, 20, 'side0', 0], ['minatore', -44, 14, 'up0']]); }],
    [1.3, q => { cristalli(q, [[-96, Math.max(58, q.H - q.O - 74), 2.2], [98, Math.max(60, q.H - q.O - 80), 2, 1]], '#050a1c', .72); }],
  ], vivo: { 2: (v, t) => { for (const [x, y, r] of [[-84, -14, 50], [78, -20, 56], [30, -2, 34], [-60, 0, 26]]) v.alone(v.cx + x, v.O + y, r + Math.sin(t * 1.4 + x) * 4, '#4ac0ff', .42); v.part('luce', 46, t, '#a8e8ff'); } } },
  guerra: { strati: [
    [.05, q => q.cielo([0, '#2a1838'], [.4, '#7a2f48'], [.75, '#d8653c'], [1, '#ffc46a']).disco(q.cx, q.O - 26, 24, '#ffe2a0').alone(q.cx, q.O - 26, 90, '#ff9a4a', .5).nubi(4, q.O * .2, q.O * .62, '#b04a4a', .5, .7)],
    [.25, q => q.monti(9, 10, 26, 34, '#8a3c44', '#c0605a')],
    [.6, q => { q.profilo(X => Math.max(-6, (Math.abs(X) - 34) * .72 - 4 + noise(X / 9, 2) * 5) - Math.max(0, Math.abs(X) - 92) * .5, '#4a2038', '#8a3c44'); schiera(q, -56, -8, 1, 3, 'imperiale', 'stendardoK', '#2a0f22'); schiera(q, 56, -8, -1, 3, 'mercenario', 'stendardoV', '#2a0f22'); }],
    [1, q => { q.terra('#2c1428', '#381a30'); q.colli(3, -8, 7, 26, '#2c1428', '#6a2c3c'); casette(q, [['casa2', -24, 14, .6], ['albero', 24, 16, .8], ['staccionata', 0, 20, .8]], { t: '#1c0c1c', k: .82 }); q.riq(q.cx - 30, q.O + 2, 3, 3, '#ffc070').riq(q.cx - 18, q.O + 2, 3, 3, '#ffc070'); schiera(q, -52, 34, 1, 5, 'imperiale', 'stendardoK', '#1a0a18', 1, .84); schiera(q, 52, 34, -1, 5, 'mercenario', 'stendardoV', '#1a0a18', 1, .84); }],
  ], vivo: { 3: (v, t) => { v.part('brace', 40, t, '#ffb060', { a: .8 }); v.alone(v.cx - 24, v.O + 3, 20, '#ffb050', .3); } } },
  forte: { strati: [
    [.05, q => q.cielo([0, '#141c48'], [.55, '#3c4a8a'], [.85, '#a87a98'], [1, '#f0b08a']).stelle(80).nubi(9, q.O * .5, q.O * .8, '#7a6a98', .55, .6)],
    [.2, q => q.monti(12, 12, 30, 40, '#4a4c86', '#6a6aa4').colli(3, 4, 14, 30, '#34406e')],
    [.5, q => { const x = q.x; q.riq(0, q.O - 34, q.W, 50, '#454a6c'); for (let i = 0; i * 12 < q.W; i++) q.riq(i * 12, q.O - 40, 7, 6, '#454a6c'); for (let y = 0; y < 6; y++) for (let i = 0; i * 14 < q.W + 14; i++) { x.fillStyle = (i * 7 + y * 3) % 5 ? '#4e5478' : '#3c4060'; x.fillRect(i * 14 - (y % 2) * 7 + 1, q.O - 33 + y * 8, 12, 6); } q.riq(0, q.O - 35, q.W, 1, '#8a8cb0'); for (const s of [-1, 1]) { q.riq(q.cx + s * 82 - 17, q.O - 78, 34, 90, '#3e4364'); for (let i = 0; i < 3; i++) q.riq(q.cx + s * 82 - 18 + i * 13, q.O - 85, 9, 8, '#3e4364'); q.riq(q.cx + s * 82 - 17, q.O - 78, 34, 1, '#8a8cb0').riq(q.cx + s * 82 - 2, q.O - 62, 4, 8, '#ffcf7a'); q.metti('o:stendardoF', q.cx + s * 52, q.O + 2, { t: '#2c3056', k: .3 }); } }],
    [.9, q => { q.terra('#4a4a5e', '#565068'); casette(q, [['tenda', -78, 14, .9], ['tenda', 82, 18, .9, 1]], { t: '#24284c', k: .42 }); q.metti('o:pozzo', q.cx + 38, q.O + 14, { t: '#24284c', k: .35 }); q.metti('o:falo', q.cx - 26, q.O + 40); gente(q, [['aren', 8, 42, 'sit', 1]]); q.riq(q.cx - 1, q.O + 36, 11, 7, '#f0e0b8').riq(q.cx + 1, q.O + 38, 6, 1, '#9a7a58').riq(q.cx + 3, q.O + 40, 5, 1, '#c0503c'); gente(q, [['soldato', 74, 40, 'side0', 1]], { t: '#24284c', k: .35 }); }],
  ], vivo: { 3: (v, t) => { v.alone(v.cx - 26, v.O + 28, 62 + Math.sin(t * 9) * 3, '#ff9a40', .5 + Math.sin(t * 13) * .04); v.part('brace', 9, t, '#ffc070', { a: .7 }); } } },
  sogno: { corsa: 18, strati: [
    [.03, q => q.cielo([0, '#0d0b2c'], [.5, '#2b2766'], [.85, '#6a5aa8'], [1, '#c8a0d0']).stelle(170, '#fff', .9)],
    [.12, q => { const X = q.cx, b = q.O + 10, h = q.O * .8, x = q.x; q.alone(X, b - h + 12, 90, '#ffe0a0', .5).alone(X, b - h * .5, 120, '#a8a0ff', .3); for (let y = 0; y < h; y++) { const k = y / h, w = 10 + k * 13 + (y % 34 < 3 ? 2 : 0); for (let i = -w; i < w; i++) { const u = i / w; x.fillStyle = u < -.5 ? '#ffffff' : u < .15 ? '#ece8fa' : u < .65 ? '#c4bee0' : '#968ec0'; x.fillRect(X + i | 0, b - h + y | 0, 1, 1); } } q.riq(X - 14, b - h - 2, 28, 4, '#fff6e0'); for (const i of [-10, -4, 3, 9]) q.riq(X + i, b - h - 22, 2, 21, '#efeafc'); q.riq(X - 13, b - h - 25, 26, 4, '#fff6e0'); for (let i = 0; i < 12; i++) q.riq(X - 11 + i, b - h - 26 - i, 22 - i * 2, 1, '#d8d0f0'); q.disco(X, b - h - 13, 4, '#ffcf70').riq(X - 5, b - h - 11, 11, 3, '#ffcf70').riq(X, b - h - 8, 1, 3, '#a87a30'); }],
    [.4, q => q.nubi(2, q.O - 46, q.O + 60, '#b8a8e0', .36, .9)],
    [.8, q => { q.profilo(X => Math.abs(X) < 60 ? -20 - X * X * .012 : -90, '#3a3468', '#8a7cc0'); q.nubi(11, q.O + 20, q.H, '#8a7cc8', .4, .9); gente(q, [['aren', 0, 26, 'up0']]); }],
  ], vivo: { 1: (v, t) => v.alone(v.cx, v.O * .2 - 3, 26 + Math.sin(t * 1.6) * 5, '#ffd880', .6), 3: (v, t) => v.part('luce', 60, t, '#fff4d8') } },
  cenere: { strati: [
    [.05, q => q.cielo([0, '#3c4152'], [.6, '#767a88'], [1, '#c4b8b0']).nubi(6, 0, q.O * .7, '#565c6e', .46, .7)],
    [.25, q => q.monti(4, 10, 24, 38, '#6a6e7e', '#848896')],
    [.6, q => { q.colli(6, 2, 10, 30, '#555866'); casette(q, [['rudere', -70, 6, .7], ['mulino', 20, 4, .55], ['rudere', 78, 8, .75, 1]], { t: '#24242e', k: .78 }); }],
    [1, q => { q.terra('#4a4a52', '#57555c'); const x = q.x; for (let y = q.O + 24; y < q.O + 58; y++) { x.fillStyle = y % 5 ? '#5c6a7c' : '#8492a4'; x.fillRect(0, y, q.W, 1); } for (const [a, b] of [[-140, -26], [44, 140]]) { q.riq(q.cx + a, q.O + 26, b - a, 6, '#3a2e2c').riq(q.cx + a, q.O + 25, b - a, 1, '#6a5650'); for (let i = 0; i < (b - a) / 16; i++) q.riq(q.cx + a + 4 + i * 16, q.O + 16, 3, 34, '#2c2422'); } q.riq(q.cx - 28, q.O + 29, 8, 3, '#2c2422').riq(q.cx + 36, q.O + 31, 9, 3, '#2c2422'); casette(q, [['rudere', -62, 18, .9], ['seccoN', 76, 20, .8]], { t: '#1c1c24', k: .7 }); gente(q, [['imperiale', -88, 24, 'side0'], ['mercenario', 92, 24, 'side0', 1]], { t: '#1c1c24', k: .4 }); q.metti('o:lanterna', q.cx - 40, q.O + 23, { t: '#1c1c24', k: .2 }); }],
  ], vivo: { 2: (v, t) => { v.fumo(v.cx - 66, v.O - 26, t, '#3a3a46', 90); v.fumo(v.cx + 22, v.O - 36, t + 9, '#3a3a46', 100); v.fumo(v.cx + 78, v.O - 24, t + 4, '#3a3a46', 80); }, 3: (v, t) => v.part('neve', 60, t * .5, '#d8d4d0', { a: .7 }) } },
  valichi: { strati: [
    [.05, q => q.cielo([0, '#0c1430'], [.6, '#2c3f6c'], [1, '#6a82aa']).stelle(50)],
    [.2, q => q.monti(15, 60, 74, 44, '#5a6c98', '#dce8f6', 10)],
    [.5, q => { q.profilo(X => Math.max(0, (Math.abs(X) - 16) * .7 + noise(X / 8, 4) * 8), '#8096bc', '#eef6ff', 4); for (const s of [-1, 1]) for (let i = 0; i < 5; i++) q.metti('o:tenda', q.cx + s * (40 + i * 18), q.O - 8 - i * 9, { s: .34, f: s > 0, t: s < 0 ? '#5a2c3c' : '#2c4a5a', k: .55 }); }],
    [1, q => { q.terra('#a8bcd8', '#c8d8ec'); q.colli(4, -4, 5, 20, '#b4c6e0', '#f4faff'); schiera(q, -46, 26, 1, 4, 'imperiale', 'stendardoK', '#1c2848', .9, .5); schiera(q, 46, 26, -1, 4, 'mercenario', 'stendardoV', '#1c2848', .9, .5); q.metti('o:falo', q.cx - 28, q.O + 34, { s: .8 }); q.metti('o:falo', q.cx + 28, q.O + 34, { s: .8 }); }],
  ], vivo: { 2: (v, t) => { for (const s of [-1, 1]) for (let i = 0; i < 5; i++) v.alone(v.cx + s * (34 + i * 18), v.O - 6 - i * 9, 9 + Math.sin(t * 8 + i), '#ffa050', .6); }, 3: (v, t) => { for (const s of [-1, 1]) v.alone(v.cx + s * 28, v.O + 24, 40 + Math.sin(t * 9 + s) * 2, '#ff9a40', .45); v.part('neve', 110, t, '#ffffff'); } } },
  cascata: { strati: [
    [.05, q => q.cielo([0, '#10203c'], [.7, '#2c5470'], [1, '#4c8494']).stelle(40)],
    [.3, q => { q.riq(0, 0, q.W, q.H, '#1c3040'); const x = q.x; for (let y = 0; y < q.O + 20; y++) for (let X = 0; X < q.W; X++) { const v = noise(X / 9, y / 16) * .6 + noise(X / 4, y / 5) * .4; if (v > .5) { x.fillStyle = v > .62 ? '#355468' : '#284454'; x.fillRect(X, y, 1, 1); } } for (let y = 0; y < q.O * .16; y++) { x.fillStyle = '#1a3a54'; x.fillRect(q.cx - 40 + noise(y / 5, 1) * 8, y, 80, 1); } q.alone(q.cx, q.O - 26, 80, '#ffb050', .75); q.disco(q.cx, q.O - 16, 38, '#3a2a28').riq(q.cx - 38, q.O - 16, 76, 40, '#3a2a28'); q.alone(q.cx, q.O - 8, 46, '#ffb860', .8); }],
    [.32, q => { for (const [n, x, y, f] of [['cuoco', -22, 6], ['bimba', -6, 8], ['anziano', 10, 6, 1], ['donna', 25, 8, 1]]) q.metti(n + ':down0', q.cx + x, q.O + y, { s: .75, f, t: '#2a1418', k: .72 }); }],
    [.33, () => {}],
    [.9, q => { q.terra('#1c3a44', '#24485a'); q.colli(6, -14, 8, 22, '#16303a', '#3a6470'); casette(q, [['roccia', -76, 30, 1.2], ['roccia', 80, 34, 1.3, 1], ['pino', -100, 34, 1.2], ['pino', 104, 40, 1.3]], { t: '#0c1c28', k: .72 }); gente(q, [['aren', 0, 46, 'up0']]); }],
  ], vivo: { 3: (v, t) => { const x = v.x; for (let X = -46; X < 46; X++) { const s = noise(X / 3, 7) * 9; for (let i = 0; i < 12; i++) { const L = 14 + noise(X, i) * 26, y = ((noise(X * 1.7, i * 9) * 900 + t * (90 + s * 6)) % (v.O + 60)) - 30; x.globalAlpha = .16 + (Math.abs(X) > 34 ? .4 : 0); x.fillStyle = (X + i) % 3 ? '#9adcf0' : '#ffffff'; if (y < v.O + 22) x.fillRect(v.cx + X | 0, y | 0, 1, Math.min(L, v.O + 22 - y) | 0); } } x.globalAlpha = 1; }, 4: (v, t) => { v.part('luce', 40, t, '#d8f4ff', { y0: v.O - 10, y1: v.O + 40 }); } } },
  muro: { strati: [
    [.05, q => q.cielo([0, '#5a7ab0'], [.6, '#a0bcdc'], [1, '#f0e4dc']).nubi(3, 6, q.O * .5, '#e8f0fa', .52, .8)],
    [.2, q => q.monti(2, 70, 80, 40, '#8ea6cc', '#ffffff', 14)],
    [.5, q => { q.profilo(X => 86 + noise(X / 14, 6) * 14 + Math.abs(X) * .3, '#c4d6ee', '#ffffff', 5); const x = q.x; for (let y = q.O - 84; y < q.O + 4; y++) for (let X = 0; X < q.W; X++) { const v = noise(X / 12, y / 5) * .6 + noise(X / 5, y / 9) * .4; if (v > .56) { x.fillStyle = v > .66 ? '#f6fbff' : '#d8e6f6'; x.fillRect(X, y, 1, 1); } else if (v < .33) { x.fillStyle = '#a4bcdc'; x.fillRect(X, y, 1, 1); } } }],
    [1, q => { q.terra('#d0deee', '#e6f0fa'); casette(q, [['pinoN', -86, 14, .9], ['pinoN', 88, 18, 1]], { t: '#6a86b4', k: .25 }); q.metti('o:cartello', q.cx + 26, q.O + 24); gente(q, [['imperiale', -34, 34, 'side1', 1], ['imperiale', -56, 30, 'side0', 1], ['imperiale', -80, 36, 'side2', 1]]); for (let i = 0; i < 9; i++) q.riq(q.cx - 22 + i * 8, q.O + 34 + (i % 2) * 3, 3, 1, '#9ab0d0'); }],
  ], vivo: { 3: (v, t) => v.part('neve', 90, t * 1.4, '#ffffff') } },
  kharsa: { strati: [
    [.05, q => q.cielo([0, '#1c1a30'], [.6, '#4a3a50'], [1, '#a0685a']).nubi(7, 0, q.O * .6, '#2c2640', .44, .8)],
    [.25, q => { const r = rng(4); for (let i = 0; i < 40; i++) { const X = i * 11 + r() * 6, h = 40 + r() * 62; q.riq(X, q.O - h, 4 + r() * 3, h + 20, '#3a3048').riq(X - 1, q.O - h, 7, 2, '#5a4a60'); } q.colli(2, 12, 14, 12, '#342c44'); q.luci(0, q.O - 16, q.W, 16, 14, '#ff9a5a', 5); }],
    [.6, q => { casette(q, [['ciminiera', -66, 2, .9], ['ciminiera', -46, 0, .75], ['palazzoK', 40, 4, .62], ['ciminiera', 96, 2, .9]], { t: '#241c30', k: .5 }); }],
    [1, q => { q.terra('#8a8ca0', '#a4a8bc'); q.metti('o:bracere', q.cx - 66, q.O + 28); gente(q, [['vedova', -40, 32, 'side0', 1], ['donna', -18, 31, 'side0', 1], ['anziano', 4, 33, 'side0', 1], ['fuochista', 26, 31, 'side0', 1], ['contadino', 48, 33, 'side0', 1], ['bimbo', 66, 32, 'side0', 1], ['soldatessa', 84, 32, 'side0', 1], ['minatore', 106, 32, 'side0', 1]], { t: '#1c1830', k: .28 }); }],
  ], vivo: { 2: (v, t) => { v.fumo(v.cx - 65, v.O - 104, t, '#8a8094', 70); }, 3: (v, t) => { v.alone(v.cx - 66, v.O + 12, 56 + Math.sin(t * 8) * 3, '#ff8a3a', .6); v.part('neve', 80, t, '#e8e4f0', { a: .8 }); } } },
  valmora: { strati: [
    [.05, q => q.cielo([0, '#3a5a98'], [.6, '#8ab0d8'], [1, '#f6dcc0']).nubi(12, 4, q.O * .55, '#dce8f4', .54, .75)],
    [.25, q => { for (const [x, r, h] of [[-90, 12, 46], [-58, 8, 34], [-20, 18, 66], [22, 9, 40], [58, 14, 54], [94, 9, 36]]) q.disco(q.cx + x, q.O - h, r, '#b8a8bc').riq(q.cx + x - r, q.O - h, r * 2, h, '#c8b8c4').riq(q.cx + x, q.O - h - r - 9, 1, 10, '#b8a8bc'); q.luci(0, q.O - 40, q.W, 36, 50, '#fff0b0', 9); }],
    [.6, q => casette(q, [['casaA', -70, 6, .8], ['casaA', 74, 6, .8, 1], ['fontana', 4, 8, .8]], { t: '#b8a0b4', k: .22 })],
    [1, q => { q.terra('#cfc4c8', '#ddd4d4'); const x = q.x; for (let y = q.O + 44; y < q.H; y++) { x.fillStyle = y % 6 ? '#5c8cb4' : '#a0c8e0'; x.fillRect(0, y, q.W, 1); } q.riq(0, q.O + 41, q.W, 3, '#f4ece8'); for (const i of [-84, -28, 28, 84]) q.metti('o:lampioneV', q.cx + i, q.O + 40); gente(q, [['dama', -56, 34, 'side0', 1], ['nobile', -8, 30, 'down0'], ['banchiera', 54, 33, 'side0'], ['bimba', 8, 37, 'down0']]); q.metti('o:barca', q.cx + 50, q.O + 66); }],
  ], vivo: { 3: (v, t) => { for (const i of [-84, -28, 28, 84]) v.alone(v.cx + i, v.O - 4, 22 + Math.sin(t * 2 + i), '#ffe08a', .5); v.part('neve', 34, t * .6, '#ffffff', { a: .7 }); } } },
  porte: { strati: [
    [.1, q => q.cielo([0, '#12101c'], [1, '#33262c']).alone(q.cx, q.O - 30, 130, '#ff9a4a', .4)],
    [.4, q => { const x = q.x; for (let y = 0; y < q.O + 10; y++) for (let X = 0; X < q.W; X++) { const v = noise(X / 11, y / 9) * .6 + noise(X / 4, y / 4) * .4; x.fillStyle = v > .6 ? '#5a4844' : v > .46 ? '#483a3a' : '#3a2e32'; x.globalAlpha = .75; x.fillRect(X, y, 1, 1); } x.globalAlpha = 1; for (const [i, a] of [[-70, 0], [0, 1], [70, 0]]) { const X = q.cx + i; q.riq(X - 21, q.O - 68, 42, 72, '#2a1c18').riq(X - 18, q.O - 65, 36, 69, a ? '#9cc0e0' : '#8a5a36'); if (a) { for (let k = 0; k < 40; k++) q.riq(X - 17 + (k * 13) % 34, q.O - 63 + (k * 29) % 60, 1, 1, '#ffffff'); q.riq(X + 6, q.O - 65, 12, 69, '#6a4228').riq(X + 7, q.O - 63, 9, 65, '#a06c42').riq(X + 8, q.O - 34, 2, 2, '#e8c477'); } else { for (const k of [-9, 0, 9]) q.riq(X + k, q.O - 65, 1, 69, '#5c3820'); q.riq(X - 18, q.O - 50, 36, 3, '#4a4a56').riq(X - 18, q.O - 14, 36, 3, '#4a4a56').riq(X + 11, q.O - 32, 3, 3, '#e8c477'); } } }],
    [1, q => { q.terra('#4c3c3a', '#5a4844'); q.metti('o:fornace', q.cx - 92, q.O + 26, { s: .9 }); q.metti('o:incudine', q.cx - 46, q.O + 34); gente(q, [['goran', -20, 34, 'side0'], ['bimba', 28, 34, 'side0', 1], ['bimbo', 46, 38, 'side0', 1], ['sergente', 76, 34, 'side0', 1]]); }],
  ], vivo: { 1: (v, t) => { v.x.save(); v.x.beginPath(); v.x.rect(v.cx - 18, v.O - 65, 24, 69); v.x.clip(); v.part('neve', 90, t, '#ffffff'); v.x.restore(); }, 2: (v, t) => v.alone(v.cx - 90, v.O + 6, 64 + Math.sin(t * 8) * 4, '#ff8a3a', .55) } },
  lago: { strati: [
    [.05, q => q.cielo([0, '#0a0f2c'], [.6, '#24386c'], [1, '#6a86b8']).stelle(150).disco(q.cx - 40, q.O * .25, 12, '#f4f2e8')],
    [.2, q => q.monti(21, 26, 46, 40, '#34487c', '#c4d6f0', 7)],
    [.4, q => { const x = q.x; for (let y = q.O; y < q.H; y++) { x.fillStyle = y % 5 ? '#1f3566' : '#2f4c84'; x.fillRect(0, y, q.W, 1); } q.disco(q.cx, q.O + 4, 0, '#fff'); q.profilo(X => Math.max(-300, 5 - X * X * .0016 * 1.4 - (Math.abs(X) > 78 ? 300 : 0)), '#b8cae4', '#ffffff'); for (let y = q.O + 10; y < q.H; y++) { x.fillStyle = y % 5 ? '#1f3566' : '#2f4c84'; x.fillRect(0, y, q.W, 1); } const P = '#4a4e82', Q = '#7a80b4'; q.riq(q.cx - 58, q.O - 34, 116, 40, P).riq(q.cx - 58, q.O - 35, 116, 1, Q).riq(q.cx - 18, q.O - 52, 36, 58, P); for (const [i, r] of [[0, 17], [-50, 8], [50, 8]]) q.disco(q.cx + i, q.O - (i ? 36 : 54), r, P).riq(q.cx + i, q.O - (i ? 54 : 82), 1, 12, Q); for (let i = -5; i < 6; i++) for (const y of [-28, -14]) q.riq(q.cx + i * 10 - 1, q.O + y, 3, 7, i % 3 ? '#1c2248' : '#ffe0a0'); for (let i = -5; i < 6; i++) if (!(i % 3)) for (let y = 0; y < 9; y++) q.riq(q.cx + i * 10 - 1 + (y % 2) * 2, q.O + 14 + y * 3, 3, 1, '#ffe0a0', .7 - y * .07); }],
    [1, q => { const r = rng(12), x = q.x; for (let i = 0; i < 20; i++) { const X = q.cx - 100 + i * 10.5 + r() * 5, Y = q.O + 34 + r() * 26, h = 6 + r() * 15, w = 4 + r() * 8, g = r() > .5; x.beginPath(); x.moveTo(X, Y); x.lineTo(X + w * (r() - .2), Y - h); x.lineTo(X + w, Y - r() * 4); x.closePath(); x.fillStyle = g ? '#b4d4f4' : '#7ca4dc'; x.fill(); x.fillStyle = '#ffffff'; x.fillRect(X | 0, Y - 2 | 0, 2, 1); } }],
  ], vivo: { 2: (v, t) => v.alone(v.cx, v.O - 20, 80, '#ffe0a0', .12 + Math.sin(t) * .02), 3: (v, t) => { v.part('luce', 50, t, '#e8f4ff', { y0: v.O + 4, y1: v.O + 60 }); v.part('neve', 40, t * .5, '#ffffff', { a: .7 }); } } },
  carri: { strati: [
    [.05, q => q.cielo([0, '#6a90c0'], [.65, '#b8d0e4'], [1, '#fae8d0']).nubi(5, 4, q.O * .5, '#f4f8fc', .53, .85)],
    [.2, q => q.monti(6, 24, 44, 42, '#9cb0cc', '#ffffff', 9)],
    [.5, q => { q.colli(9, 10, 20, 34, '#c4d2da', '#f6faff', 3); casette(q, [['pinoN', -80, -8, .5], ['pinoN', -66, -10, .4], ['pinoN', 70, -12, .5]], { t: '#8aa0bc', k: .3 }); }],
    [1, q => { q.terra('#d8e0e4', '#e8eef0'); q.riq(0, q.O + 24, q.W, 20, '#a89480').riq(0, q.O + 24, q.W, 1, '#c8b8a4'); for (let i = 0; i < 40; i++) q.riq(i * 9, q.O + 30 + (i * 7 % 12), 5, 1, '#8a7662'); q.metti('o:pero', q.cx, q.O + 20, { s: .9 }); const L = [['#c0402c', -72], ['#3c7a4c', 72]]; for (const [c, x] of L) { q.metti('o:carroP', q.cx + x, q.O + 40, { f: x > 0, t: c, k: .35 }); } gente(q, [['imperiale', -26, 41, 'side0'], ['mercenario', 28, 41, 'side0', 1]]); }],
  ], vivo: { 3: (v, t) => v.part('neve', 26, t * .6, '#ffffff', { a: .8 }) } },
  gessetto: { strati: [
    [.1, q => q.cielo([0, '#1c1624'], [1, '#4a3634'])],
    [.5, q => { const x = q.x; for (let y = 0; y < q.H; y++) for (let X = 0; X < q.W; X++) { const v = noise(X / 14, y / 11) * .6 + noise(X / 5, y / 4) * .4; x.fillStyle = v > .6 ? '#8a7468' : v > .45 ? '#77645c' : '#66554f'; x.fillRect(X, y, 1, 1); } q.alone(q.cx - 10, q.O - 26, 120, '#ffb060', .5); for (let i = 0; i < 21; i++) { const X = q.cx - 62 + (i % 7) * 18 + (i * 5 % 3), Y = q.O - 74 + Math.floor(i / 7) * 18 + (i * 7 % 3), n = i < 8 ? 4 : 0; for (let k = 0; k < n; k++) { const [a, b, w, h] = [[0, 0, 11, 1], [0, 10, 11, 1], [0, 0, 1, 11], [10, 0, 1, 11]][k]; q.riq(X + a, Y + b, w, h, '#fff8ec', .9); } } }],
    [1, q => { q.terra('#4e4040', '#5c4c48'); gente(q, [['bimba', 0, 24, 'up0']]); q.metti('o:lanterna', q.cx - 36, q.O + 26); q.metti('o:cassa', q.cx + 66, q.O + 22); }],
  ], vivo: { 2: (v, t) => { v.alone(v.cx - 36, v.O + 8, 60 + Math.sin(t * 6) * 3, '#ffb050', .5); v.part('luce', 26, t, '#ffe8c0', { y0: v.O - 90, y1: v.O + 30 }); } } },
  rintocco: { corsa: 16, strati: [
    [.05, q => { q.cielo([0, '#0a0820'], [.6, '#2c2058'], [1, '#7a4a88']).stelle(120); }],
    [.15, q => { const X = q.cx, Y = q.O * .46, x = q.x; q.alone(X, Y, 110, '#ffb85a', .5); for (let y = 0; y < 58; y++) { const k = y / 58, w = 9 + 20 * k * k + (y > 50 ? (y - 50) * 1.4 : 0) + Math.sin(Math.min(1, k * 4) * 1.57) * 7; for (let i = -w; i < w; i++) { const u = i / w; x.fillStyle = u < -.55 ? '#f0b858' : u < -.3 ? '#ffe4a0' : u < .3 ? '#d89a40' : u < .7 ? '#a86a2c' : '#74441e'; x.fillRect(X + i | 0, Y - 32 + y | 0, 1, 1); } } q.riq(X - 24, Y + 10, 48, 2, '#8a5424').riq(X - 5, Y - 39, 10, 8, '#8a5424').riq(X - 1, 0, 3, Y - 38, '#c8b088').disco(X, Y + 30, 5, '#74441e'); }],
    [.4, q => { q.monti(5, 10, 26, 34, '#2c2050', '#4c3a78'); }],
    [.9, q => { q.terra('#1c1638', '#241c44'); q.colli(9, -10, 8, 20, '#1a1434'); casette(q, [['casaK', -78, 10, .6], ['casa', -26, 14, .55], ['casa2', 26, 14, .6], ['casaA', 80, 10, .6]], { t: '#161030', k: .74 }); for (const x of [-86, -70, -31, -20, 21, 34, 74, 88]) q.riq(q.cx + x, q.O - 4, 3, 4, '#ffd070'); }],
  ], vivo: { 1: (v, t) => { const x = v.x, X = v.cx, Y = v.O * .46; x.strokeStyle = '#ffd890'; for (let i = 0; i < 4; i++) { const k = (t * .22 + i / 4) % 1; x.globalAlpha = (1 - k) * .5; x.beginPath(); x.ellipse(X, Y, 40 + k * 130, 30 + k * 100, 0, 0, 7); x.stroke(); } x.globalAlpha = 1; } , 3: (v, t) => v.part('luce', 30, t, '#ffe0a0') } },
  risale: { strati: [
    [.05, q => q.cielo([0, '#5a78a8'], [.6, '#b0c0d8'], [1, '#f4d8d4'])],
    [.2, q => q.monti(8, 16, 40, 40, '#98a8c8', '#ffffff', 8)],
    [.5, q => q.colli(4, 6, 16, 30, '#8ab098', '#f0f6fa', 4)],
    [1, q => { q.terra('#7ca080', '#8cb090'); for (let i = 0; i < 60; i++) q.riq((i * 37) % q.W, q.O + 6 + (i * 23) % 70, 8 + i % 7, 2, '#eef4fa', .9); q.metti('o:pinoN', q.cx - 70, q.O + 22, { s: 1.1 }); q.metti('o:rosa', q.cx + 40, q.O + 26, { s: 1.3 }); q.metti('o:pinoN', q.cx + 104, q.O + 18); gente(q, [['pastora', -14, 40, 'up0']]); for (const [x, y] of [[-40, 20], [-24, 50], [10, 56], [66, 46]]) q.riq(q.cx + x, q.O + y, 2, 2, '#f4a0c0'); }],
  ], vivo: { 3: (v, t) => v.part('sale', 130, t, '#ffffff') } },
  manca: { strati: [
    [.1, q => q.cielo([0, '#0c0e1c'], [1, '#2c2c40']).alone(q.cx, q.O - 40, 130, '#5a8ab8', .35)],
    [.4, q => { grotta(q, '#12141f', '#3a4460', .5, 100); q.metti('o:stele', q.cx, q.O + 4, { s: 1.1 }); q.alone(q.cx, q.O - 50, 50, '#8ac8f0', .5); }],
    [1, q => { q.terra('#30303e', '#3a3a4a'); const L = [['fosco', -88, 'side0', 0], ['cuoco', -66, 'side0', 0], ['nives', -44, 'side0', 0], ['brando', -22, 'up0'], ['aren', 0, 'up0'], ['teo', 44, 'up0'], ['bimba', 62, 'side0', 1], ['sergente', 86, 'side0', 1], ['anziano', -110, 'side0', 0], ['donna', 110, 'side0', 1]]; for (const [n, x, fr, f] of L) q.metti(n + ':' + fr, q.cx + x, q.O + 36 + Math.abs(x) * .06, { f, t: '#10121e', k: .3 }); q.riq(q.cx + 14, q.O + 37, 17, 3, '#0c0e18', .6); }],
  ], vivo: { 2: (v, t) => { v.alone(v.cx + 22, v.O + 18, 26 + Math.sin(t * 1.3) * 3, '#bfe4ff', .28 + Math.sin(t * 1.3) * .08); v.part('luce', 24, t, '#c8e8ff', { y0: v.O - 60, y1: v.O + 40 }); } } },
};
