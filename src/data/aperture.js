// Le aperture illustrate delle altre storie: un quadro e poche righe, prima del titolo. Si aggiungono a RACCONTI e SCENE; il nome è 'a_' più quello della storia.
// Non anticipano la storia che aprono, né quella principale. Stesse regole di racconti.js: strati dal più lontano, `vivo` li anima.
import { noise, rng } from '../util.js';
import { RACCONTI, SCENE } from './racconti.js';
const cose = (q, L, o) => { for (const [n, x, y, s, f] of L) q.metti('o:' + n, q.cx + x, q.O + y, { s, f, ...o }); };
const chi = (q, L, o = {}) => { for (const [n, x, y, fr = 'down0', f] of L) q.metti(n + ':' + fr, q.cx + x, q.O + y, { f, ...o }); };
const acqua = (q, y0, a, b, k = .56) => { const x = q.x; for (let y = Math.round(q.O + y0); y < q.H; y++) for (let X = 0; X < q.W; X++) { x.fillStyle = noise(X / 16, y / 2.4) > k ? b : a; x.fillRect(X, y, 1, 1); } };
const parete = (q, a, b, c) => { const x = q.x; q.riq(0, 0, q.W, q.O, a); for (let X = 0; X < q.W; X += 22) { x.fillStyle = b; x.fillRect(X, 0, 11, q.O); } q.riq(0, q.O - 26, q.W, 26, c).riq(0, q.O - 27, q.W, 1, b); };
const tetti = (q, seme, base, alto, col, luce, n = 30) => { const r = rng(seme); for (let X = -6; X < q.W + 10;) { const w = 14 + r() * 16, h = base + r() * alto; q.riq(X, q.O - h, w, h + 30, col); for (let i = 0; i < w / 2; i++) q.riq(X + i - 1, q.O - h - i * .7, w - i * 2 + 2, 1, col); if (r() > .5) q.riq(X + w * .7, q.O - h - 11, 3, 12, col); X += w - 1; } q.luci(0, q.O - base, q.W, base, n, luce, seme); };
const A = (id, t, musica, scena, ...righe) => { RACCONTI['a_' + id] = { t, se: 'mai', musica, quadri: [['a_' + id, ...righe]] }; SCENE['a_' + id] = scena; };

A('fratelli', 'Due fratelli, due bandiere', 'triste', { strati: [
  [.05, q => q.cielo([0, '#26344c'], [.55, '#5a6c84'], [.85, '#b89a90'], [1, '#e0b898']).nubi(5, q.O * .2, q.O * .7, '#3a4660', .5, .8)],
  [.25, q => { q.monti(9, 40, 54, 44, '#44546c', '#7c8a9c', 3); cose(q, [['digaFb', 0, -4, .62]], { t: '#4c5c74', k: .4 }); }],
  [.55, q => { acqua(q, -6, '#4c6c84', '#8aa4b0'); cose(q, [['bandieraAFb', -74, 8, 1], ['bandieraVFb', 74, 8, 1], ['tendaFb', -98, 6, .7], ['tendaVFb', 98, 6, .7]], { t: '#2c3a50', k: .25 }); }],
  [.95, q => { acqua(q, 20, '#33566c', '#6a94a8'); q.riq(q.cx - 34, q.O + 42, 68, 7, '#6a4a34').riq(q.cx - 34, q.O + 41, 68, 2, '#a07850'); cose(q, [['paloFb', 0, 42, .8]]); chi(q, [['martinGFb', -22, 44, 'side1'], ['nellinoFb', 20, 44, 'side1']], { s: 1 }); }],
], vivo: { 2: (v, t) => { for (let i = 0; i < 26; i++) v.riq((i * 37 + t * (9 + i % 4 * 3)) % v.W, v.O + 4 + (i * 13) % 40, 7, 1, '#c8dce4', .4); }, 3: (v, t) => { for (let i = 0; i < 60; i++) v.riq((i * 23 - t * 30 + v.W * 9) % v.W, (i * 41 + t * 190) % v.H, 1, 5, '#c8d8e4', .4); } } },
'Il fiume Velo ha due sponde. Su una i nomi si scrivono. Sull\'altra si cantano.', 'In mezzo, per molti anni, c\'è stato un traghetto. Chi lo guidava diceva che le sponde le avevano inventate quelli che non sapevano remare.');

A('zaira', 'Il colpo di Zaira', 'lama', { strati: [
  [.05, q => q.cielo([0, '#120a2e'], [.6, '#3a1f5e'], [1, '#a8527a']).stelle(90).disco(q.cx + 44, q.O * .26, 15, '#fbeac0')],
  [.3, q => tetti(q, 7, 40, 34, '#2a1a4c', '#ffcf70', 40)],
  [.6, q => tetti(q, 12, 16, 26, '#1c1238', '#ffb85a', 26)],
  [.95, q => { q.riq(0, q.O + 6, q.W, q.H, '#140c28').riq(0, q.O + 5, q.W, 2, '#5a3c7a'); for (let i = 0; i * 12 < q.W; i++) q.riq(i * 12, q.O + 10 + (i % 2) * 5, 10, 4, '#221540'); chi(q, [['zaira', -18, 8, 'side1']], { s: 1.15 }); cose(q, [['lampioneV', 78, 40, 1.1]], { t: '#140c28', k: .4 }); }],
], vivo: { 1: (v, t) => { for (let i = 0; i < 7; i++) { const k = (t * .09 + i / 7) % 1, a = i * 2.4; v.riq(v.cx - 70 + i * 22 + Math.cos(a) * k * 16, v.O - 92 - k * 22 + k * k * 30, 2, 2, ['#ffd070', '#ff7aa0', '#8ad0ff'][i % 3], 1 - k); } }, 3: (v, t) => v.part('luce', 18, t, '#ffd890', { y0: v.O - 60, y1: v.O }) } },
'Ad Altariva, per Carnevale, si balla sei notti di fila. I tetti restano vuoti.', 'È una città molto educata. Le porte si chiudono piano, i debiti si chiamano ospiti, e i ladri entrano dalla finestra per non disturbare.');

A('nord', 'L\'ultimo treno per il Nord', 'brina', { strati: [
  [.05, q => q.cielo([0, '#0a1230'], [.6, '#24386a'], [1, '#6a86b0']).stelle(70)],
  [.25, q => q.monti(5, 40, 60, 42, '#3a5080', '#dfeafa', 9)],
  [.55, q => { q.colli(9, 6, 14, 30, '#8ea6cc', '#eaf2fc', 3); cose(q, [['pinoN', -92, 4, .6], ['pinoN2', -70, 2, .5], ['pinoN', 88, 4, .65], ['pinoN3', 66, 0, .45]], { t: '#32487a', k: .45 }); }],
  [.9, q => { q.terra('#b4c6e2', '#dce8f7'); q.riq(0, q.O + 24, q.W, 3, '#4a4658').riq(0, q.O + 23, q.W, 1, '#c8d0e0'); for (let i = 0; i * 9 < q.W; i++) q.riq(i * 9, q.O + 26, 5, 3, '#5a4a4a'); cose(q, [['locoT', 52, 26, .62], ['vagoneT', -26, 26, .62]]); chi(q, [['emma', -4, 58, 'up0']], { s: 1.1 }); }],
], vivo: { 3: (v, t) => { v.fumo(v.cx + 66, v.O - 18, t, '#d8dcea', 80, 1.1); v.alone(v.cx - 26, v.O + 8, 40, '#ffc060', .35); v.part('neve', 150, t, '#ffffff'); } } },
'La linea del Nord ha molti chilometri di binari e un solo treno. D\'inverno è l\'unica cosa scura in tutto quel bianco.', 'Chi lo prende l\'ultima notte dell\'anno ha sempre un motivo. Di solito non è quello che dice.');

A('rotta', 'Rotta Malanotte', 'malanotte', { strati: [
  [.05, q => q.cielo([0, '#1a1440'], [.5, '#5a3a78'], [.85, '#d87a70'], [1, '#ffc890']).stelle(50, '#fff', .4).disco(q.cx - 46, q.O - 34, 16, '#ffe6b0').alone(q.cx - 46, q.O - 34, 80, '#ffb070', .45)],
  [.3, q => q.nubi(4, q.O * .55, q.O, '#c8788a', .42, .8)],
  [.6, q => { cose(q, [q.W > q.H ? ['naveM', 18, -10, .55] : ['naveM', 18, -22, .8]]); q.nubi(9, q.O - 26, q.O + 50, '#7a5a92', .4, .95); }],
  [1, q => q.nubi(15, q.O + 24, q.H, '#3a2c5e', .3, 1)],
], vivo: { 2: (v, t) => v.part('luce', 26, t, '#ffe0a8', { y0: v.O - 90, y1: v.O }) } },
'Sopra le nuvole il tempo è sempre bello. Il problema è arrivarci. E poi scendere.', 'Di quelle rotte non esistono carte sicure. Esistono i racconti dei capitani, che è peggio, ma almeno si beve qualcosa.');

A('corone', 'Il Crepuscolo delle Corone', 'triste', { strati: [
  [.05, q => q.cielo([0, '#26122c'], [.45, '#6e2a3c'], [.8, '#c85a3c'], [1, '#f0a860']).nubi(5, 4, q.O * .55, '#8a3a48', .5, .7)],
  [.25, q => { q.colli(6, 18, 10, 40, '#5a2438'); for (const [x, h, w] of [[-34, 74, 9], [0, 98, 12], [34, 70, 9]]) { q.riq(q.cx + x - w / 2, q.O - h, w, h, '#4a1c34'); for (let i = 0; i < w; i++) q.riq(q.cx + x - w / 2 + i / 2, q.O - h - i, w - i, 1, '#4a1c34'); q.riq(q.cx + x - 1, q.O - h + 12, 2, 4, '#ffd080'); } tetti(q, 21, 12, 24, '#4a1c34', '#ffc070', 16); }],
  [.6, q => { q.colli(2, 2, 8, 30, '#381428', '#8a3a3c'); for (let i = 0; i < 9; i++) q.metti('o:carrello', q.cx - 104 + i * 25, q.O + 4 + (i % 2) * 2, { s: .5, f: 1, t: '#2a0e20', k: .75 }); }],
  [1, q => { q.terra('#33182a', '#42203a'); cose(q, [['stendardoB', -80, 34, 1], ['macerie', 84, 40, 1]], { t: '#2a0e20', k: .5 }); chi(q, [['aethel', 2, 48, 'up0']], { s: 1.15 }); }],
], vivo: { 1: (v, t) => { v.fumo(v.cx - 60, v.O - 34, t, '#3a1c30', 80, 1.2); v.fumo(v.cx + 62, v.O - 30, t + 7, '#3a1c30', 90); }, 3: (v, t) => v.part('brace', 34, t, '#ffb070', { a: .7 }) } },
'Solenza ha avuto nove imperatori con lo stesso nome, e tre corone. Una per le feste, una per i lutti, e una che nessuno ha mai visto portare.', 'Un impero non finisce con una battaglia. Finisce quando la gente, uscendo, si porta via anche le maniglie.');

A('borgo', 'Sette giorni a Borgo Sale', 'porto', { strati: [
  [.05, q => q.cielo([0, '#6aa8cc'], [.6, '#a8d4e0'], [1, '#f6ecd4']).nubi(8, 8, q.O * .5, '#ffffff', .54, .8)],
  [.3, q => { acqua(q, -10, '#5a9ab8', '#8cc4d4'); q.riq(0, q.O - 11, q.W, 1, '#d8f0f0'); }],
  [.55, q => { q.colli(4, -8, 9, 40, '#c8b890', '#e8dcb8', 2); cose(q, [['casa', -86, 2, .5], ['casa2', -58, 0, .42], ['casa3', 88, 2, .5], ['casa', 62, -1, .4]]); }],
  [.9, q => { for (let y = 8; y < q.H - q.O; y += 13) for (let X = -((y * 7) % 34); X < q.W; X += 36) q.riq(X, q.O + y, 33, 11, (X + y) % 3 ? '#cfe4e6' : '#f2ece0').riq(X, q.O + y, 33, 1, '#ffffff', .7); q.riq(0, q.O + 4, q.W, 4, '#b09a70'); chi(q, [['tore', -8, 44, 'side1']], { s: 1.1 }); for (const [x, y] of [[-62, 40], [50, 34], [76, 62]]) for (let i = 0; i < 12; i++) q.riq(q.cx + x - i, q.O + y - 12 + i, i * 2, 1, '#ffffff'); }],
], vivo: { 1: (v, t) => { for (let i = 0; i < 4; i++) { const X = v.cx - 90 + ((t * 9 + i * 57) % 190), Y = v.O - 78 + Math.sin(t + i * 2) * 7 + i * 6, a = Math.sin(t * 6 + i) > 0 ? 1 : 0; v.riq(X - 3, Y - a, 3, 1, '#ffffff'); v.riq(X, Y, 1, 1, '#ffffff'); v.riq(X + 1, Y - a, 3, 1, '#ffffff'); } } } },
'A Borgo Sale vivono sessanta persone. Fanno il sale, che serve a conservare le cose. Le conservano tutte, specialmente i torti.', 'Per andare d\'accordo hanno trovato un sistema: non parlarsi. Funziona da anni. Lo dice il silenzio.');

A('torneo', 'Il torneo delle lame spuntate', 'festa', { strati: [
  [.05, q => q.cielo([0, '#3f8ac8'], [.7, '#a4d2ec'], [1, '#fdf0cc']).nubi(3, 6, q.O * .45, '#ffffff', .55, .8)],
  [.25, q => q.monti(8, 24, 32, 40, '#7aa08a', '#a8c8a0', 3)],
  [.5, q => { const x = q.x; for (let X = 0; X < q.W; X++) { const d = (X - q.cx) / 92, h = Math.sqrt(Math.max(0, 1 - d * d)) * 20 + 32; if (Math.abs(d) < 1) { x.fillStyle = '#c8a878'; x.fillRect(X, q.O - h, 1, h + 8); x.fillStyle = '#e8cc9c'; x.fillRect(X, q.O - h, 1, 3); if (X % 11 < 5) { x.fillStyle = '#6a4a3c'; x.fillRect(X, q.O - h * .55, 1, 12); } } } for (let i = -3; i <= 3; i++) { const X = q.cx + i * 26, h = Math.sqrt(1 - (i * 26 / 92) ** 2) * 20 + 32; q.riq(X, q.O - h - 18, 1, 18, '#5a4038').riq(X + 1, q.O - h - 18, 9, 6, ['#d8483c', '#f0c040', '#3c70c0'][(i + 3) % 3]); } }],
  [.9, q => { q.terra('#7aa050', '#94b862'); cose(q, [['tendaR', -78, 16, .9], ['tenda', 80, 18, .9, 1], ['bancarella', -40, 26, .8]]); chi(q, [['dodo', 40, 42, 'side0', 1], ['osvaldo', 22, 36, 'down0'], ['bruna', -2, 46, 'up0']]); }],
], vivo: { 3: (v, t) => { for (let i = 0; i < 22; i++) v.riq((i * 37 + t * 9 + Math.sin(t + i) * 8) % v.W, (i * 53 + t * 16) % v.H, 2, 2, ['#e85a4a', '#ffd04a', '#5a9ae0', '#ffffff'][i % 4], .85); } } },
'Una volta, a Montelama, il torneo si faceva con le lame affilate. Vinceva sempre il becchino.', 'Poi qualcuno propose di spuntarle. Fu l\'idea migliore del secolo. Non si sa di chi: non ha mai vinto.');

A('mostro', 'Il mostro di Nives', 'villaggio', { strati: [
  [.05, q => q.cielo([0, '#1c2a44'], [.6, '#3c5a6c'], [1, '#8aa494']).stelle(30)],
  [.25, q => q.monti(11, 56, 66, 38, '#2c4454', '#5a7a80', 3)],
  [.55, q => { q.colli(5, 10, 30, 26, '#1e3438', '#34524c'); const r = rng(8); for (let i = 0; i < 26; i++) q.metti('o:pino', r() * q.W, q.O - 4 + r() * 10, { s: .4 + r() * .3, t: '#142628', k: .7 }); }],
  [.9, q => { q.terra('#2c4030', '#3a5240'); cose(q, [['casa', -66, 18, .95], ['casa2', 68, 16, .9], ['staccionata', 24, 34, .9], ['pozzo', -22, 26, .8]], { t: '#1c2c34', k: .38 }); q.riq(q.cx - 74, q.O + 2, 4, 5, '#ffd080'); chi(q, [['nivesG', 6, 56, 'up0']], { s: 1.15 }); }],
], vivo: { 2: (v, t) => { const a = (t * .35) % 1 > .12 ? .9 : 0; v.riq(v.cx + 18, v.O - 26, 2, 2, '#ffd860', a); v.riq(v.cx + 27, v.O - 26, 2, 2, '#ffd860', a); }, 3: (v, t) => { v.alone(v.cx - 72, v.O + 4, 24, '#ffb050', .35); v.part('neve', 34, t * .35, '#b8ccc8', { a: .4 }); } } },
'In montagna, quando succede una cosa brutta, si cerca un mostro. È più comodo che cercare una causa: il mostro, almeno, ha una tana.', 'Per le cause ci vuole un medico. Il più vicino, a Valcupa, sta a due giorni di mulo. E il mulo non ha fretta.');

A('fantasmi', 'La banda dei fantasmi', 'teatro', { strati: [
  [.05, q => q.cielo([0, '#1a1c30'], [.6, '#3c3a54'], [1, '#7a6a78']).disco(q.cx - 40, q.O * .24, 12, '#e8e4cc').nubi(7, 4, q.O * .7, '#2c2c44', .48, .8)],
  [.3, q => tetti(q, 31, 44, 40, '#2c2a42', '#ffc060', 22)],
  [.6, q => tetti(q, 17, 14, 30, '#201e34', '#ffd080', 20)],
  [.95, q => { q.riq(0, q.O + 4, q.W, q.H, '#2a2838'); for (let y = 0; y < 14; y++) for (let i = 0; i * 14 < q.W + 14; i++) q.riq(i * 14 - (y % 2) * 7, q.O + 6 + y * 9, 12, 7, (i * 5 + y * 3) % 4 ? '#34324a' : '#3c3a54'); cose(q, [['lampione', 58, 30, 1.1], ['bachecaR', -74, 26, .9]]); chi(q, [['nilde', -6, 40, 'side1'], ['ademaro', -30, 42, 'side0']], { s: 1.05 }); }],
], vivo: { 1: (v, t) => { v.fumo(v.cx + 40, v.O - 82, t, '#6a6680', 60); v.fumo(v.cx - 56, v.O - 78, t + 5, '#6a6680', 60); }, 2: (v, t) => { for (const [x, y, s] of [[-58, -30, 0], [18, -46, 2], [82, -26, 4]]) { const Y = v.O + y + Math.sin(t * .8 + s) * 5, a = .3 + Math.sin(t * .6 + s) * .18; v.alone(v.cx + x, Y, 16, '#a8e0ff', a); v.riq(v.cx + x - 3, Y - 6, 7, 11, '#d8f4ff', a); v.riq(v.cx + x - 2, Y - 3, 1, 2, '#203040', a * 2); v.riq(v.cx + x + 2, Y - 3, 1, 2, '#203040', a * 2); } }, 3: (v, t) => v.alone(v.cx + 58, v.O - 16, 36 + Math.sin(t * 8), '#ffc060', .45) } },
'A Fumogrigio ci sono più camini che persone. E, a sentire le portinaie, più inquilini che contratti.', 'Quelli in più non pagano l\'affitto, non sporcano e non fanno rumore prima di mezzanotte. In molti palazzi sono i preferiti.');

A('ricordi', 'Ladri di ricordi', 'ninna', { corsa: 20, strati: [
  [.04, q => q.cielo([0, '#141238'], [.55, '#3c3478'], [1, '#c090b8']).stelle(150, '#fff', .9)],
  [.2, q => { q.disco(q.cx + 30, q.O * .34, 24, '#fff0c8').disco(q.cx + 40, q.O * .3, 21, '#2c2866'); }],
  [.55, q => { q.nubi(4, q.O - 40, q.O + 40, '#a890d0', .4, .9); cose(q, [['cuscinoW', -66, -46, .9], ['tazzaW', 74, -30, .9], ['portaW', -14, -8, 1], ['svegliaW', 50, -66, .8]]); }],
  [.9, q => { q.nubi(12, q.O + 6, q.H, '#7a68b4', .3, .95); cose(q, [['lettoW', 24, 40, 1.1]]); chi(q, [['tilla', -28, 44, 'up0']], { s: 1.1 }); }],
], vivo: { 1: (v, t) => v.alone(v.cx + 24, v.O * .36, 44 + Math.sin(t) * 3, '#ffe8b0', .4), 3: (v, t) => v.part('luce', 50, t, '#fff0d0') } },
'A Lungosonno si va a letto presto. Alle nove le finestre sono buie, e per strada si sente russare tutta la via, a tempo.', 'I sogni, quando uno dorme bene, hanno la porta accostata. Per educazione nessuno ci entra. Quasi nessuno.');

A('giallo', 'Consegnare a mezzanotte', 'memoria', { strati: [
  [.05, q => q.cielo([0, '#0c1030'], [.6, '#28285c'], [1, '#5a4a7a']).stelle(120).disco(q.cx - 50, q.O * .22, 11, '#f4ecd0')],
  [.3, q => q.nubi(6, q.O - 34, q.O + 30, '#4a4478', .42, .9)],
  [.6, q => { q.profilo(X => Math.max(-40, 34 - Math.abs(X - 14) * .55 - noise(X / 6, 3) * 8), '#1c1a38', '#3c3a68'); const X = q.cx + 14, Y = q.O - 32; q.riq(X - 30, Y - 30, 60, 32, '#2c2850').riq(X - 33, Y - 33, 66, 4, '#4a4478').riq(X - 8, Y - 50, 16, 22, '#2c2850'); for (let i = 0; i < 10; i++) q.riq(X - 10 + i, Y - 51 - i, 20 - i * 2, 1, '#4a4478'); for (let i = 0; i < 6; i++) q.riq(X - 25 + i * 9, Y - 20, 4, 8, i === 2 ? '#141230' : '#ffd070'); q.disco(X, Y - 40, 5, '#fff0c0').riq(X, Y - 44, 1, 4, '#402c50').riq(X, Y - 41, 3, 1, '#402c50'); }],
  [1, q => { q.nubi(15, q.O + 16, q.H, '#2c2a54', .28, 1); cose(q, [['alianteGi', -52, -28, .75]]); }],
], vivo: { 2: (v, t) => { v.alone(v.cx + 14, v.O - 52, 60, '#ffc870', .3); if ((t % 9) < .16) v.riq(0, 0, v.W, v.H, '#c8d0ff', .3); }, 3: (v, t) => v.part('luce', 14, t, '#ffe8b0', { y0: v.O - 60, y1: v.O }) } },
'La posta aerea ha tre regole. Non si legge. Non si perde. Non ci si ferma a cena.', 'Le prime due le rispettano tutti.');

A('posta', 'Posta d\'inverno', 'brina', { strati: [
  [.05, q => q.cielo([0, '#8a9cc4'], [.6, '#c4cee4'], [1, '#f6e4d8'])],
  [.2, q => q.monti(9, 70, 84, 46, '#8fa4cc', '#ffffff', 14)],
  [.5, q => { q.colli(3, 22, 36, 34, '#b4c4e2', '#f6faff', 5); const x = q.x; for (let i = 0; i < 60; i++) { const k = i / 60; x.fillStyle = '#8898bc'; x.fillRect(q.cx + Math.sin(k * 11) * (42 - k * 34), q.O + 10 - k * 62, 3 - k * 2, 1); } cose(q, [['capanna', 52, -8, .4], ['pinoN', -78, 4, .55], ['pinoN2', -58, 0, .45]]); }],
  [.95, q => { q.terra('#ccd8ec', '#e8f0fa'); cose(q, [['cartello', -46, 26, 1], ['pinoN', 96, 24, 1.1], ['ometto', 54, 40, .9]]); chi(q, [['lidiaPo', -6, 52, 'up0'], ['ferminoPo', 16, 50, 'up0']], { s: 1.1 }); }],
], vivo: { 3: (v, t) => v.part('neve', 80, t * .7, '#ffffff') } },
'Una lettera, da Fondovalle al passo, ci mette due giorni. Se nevica, quattro. Se si perde, non si sa: nessuno è mai tornato a dirlo.', 'Per questo le lettere perse non sono in ritardo. Sono ancora in viaggio.');

A('recita', 'La regina ha tre battute', 'teatro', { corsa: 22, strati: [
  [.1, q => { q.cielo([0, '#1a1030'], [1, '#5a3060']).stelle(40); q.riq(0, q.O - 8, q.W, 40, '#2a1838'); }],
  [.4, q => cose(q, [['torreSp', -40, 4, 1], ['lunaSp', 40, -52, 1], ['abetoSp', 62, 4, 1], ['abetoSp', 84, 6, .9]])],
  [.7, q => { q.riq(0, q.O + 2, q.W, q.H, '#6a4430'); for (let i = 0; i * 11 < q.W; i++) q.riq(i * 11, q.O + 2, 1, q.H, '#4e3022'); q.alone(q.cx, q.O + 14, 70, '#ffe0a0', .55); cose(q, [['tronoSp', 6, 12, 1]]); chi(q, [['ginepraR', -20, 30, 'down0']], { s: 1.15 }); }],
  [1.2, q => { const x = q.x; for (let X = 0; X < q.W; X++) { const d = Math.abs(X - q.cx) - 62, p = Math.sin(X * .55) * .5 + .5, h = d > 0 ? q.O + 34 : 20 + Math.cos((X - q.cx) / 9) * 5; x.fillStyle = p > .66 ? '#b03048' : p > .33 ? '#8a2038' : '#641428'; x.fillRect(X, 0, 1, h); x.fillStyle = '#e0b050'; x.fillRect(X, h, 1, 3); } q.riq(0, q.H - 30, q.W, 30, '#140a18'); for (let i = 0; i * 19 < q.W; i++) q.disco(6 + i * 19, q.H - 32 + (i % 3) * 2, 7, '#140a18'); }],
], vivo: { 2: (v, t) => { v.alone(v.cx - 14, v.O + 16, 60 + Math.sin(t * 7) * 2, '#ffe0a0', .3); v.part('luce', 22, t, '#fff0c8', { y0: 20, y1: v.O }); } } },
'La Compagnia Bracci ha recitato in ogni piazza del regno. In molte è stata pregata di farlo in un\'altra.', 'Dietro ogni regina c\'è qualcuno che tiene su la torre con la spalla. Di solito non fa l\'inchino, perché la torre cadrebbe.');

A('coperto', 'Un coperto in più', 'ninna', { strati: [
  [.05, q => q.cielo([0, '#101834'], [.6, '#2c3a58'], [1, '#7a6a6a']).stelle(90).disco(q.cx + 50, q.O * .2, 9, '#f6e8c4')],
  [.25, q => q.monti(6, 44, 50, 34, '#24304c', '#3c4a68', 2)],
  [.55, q => { q.colli(8, 12, 20, 30, '#1c2636', '#2c3a48'); const r = rng(14); for (let i = 0; i < 18; i++) q.metti('o:albero', r() * q.W, q.O + r() * 8, { s: .5 + r() * .3, t: '#3a2420', k: .6 }); }],
  [.95, q => { q.terra('#2c2a2c', '#3c342e'); q.alone(q.cx, q.O + 6, 84, '#ffb050', .5); cose(q, [['casa', 0, 14, 1.5]], { t: '#2a2030', k: .15 }); q.riq(q.cx - 22, q.O - 10, 8, 8, '#ffd880').riq(q.cx + 14, q.O - 10, 8, 8, '#ffd880'); cose(q, [['lumeCu', -44, 26, 1], ['cartello', 50, 28, 1]]); chi(q, [['tessaCu', 6, 56, 'up0']], { s: 1.1 }); }],
], vivo: { 3: (v, t) => { v.fumo(v.cx + 16, v.O - 66, t, '#c8c0c8', 70); v.alone(v.cx, v.O, 60 + Math.sin(t * 6) * 2, '#ffb050', .25); for (let i = 0; i < 14; i++) v.riq((i * 41 + t * 7 + Math.sin(t + i) * 9) % v.W, (i * 67 + t * 12) % v.H, 2, 1, ['#d8803c', '#b8502c', '#e0b050'][i % 3], .8); } } },
'Passo Tardivo si chiama così perché ci si arriva sempre quando è già buio. Anche partendo la mattina.', 'C\'è una sola finestra accesa. Chi l\'ha vista di notte racconta che si mangiava benissimo. Poi si gratta un orecchio, e cambia discorso.');

A('testimone', 'La testimone non ricorda niente', 'festa', { strati: [
  [.05, q => q.cielo([0, '#2c2a5c'], [.5, '#8a5a8c'], [.85, '#f0a088'], [1, '#ffdca8']).stelle(26, '#fff', .3)],
  [.25, q => q.monti(13, 34, 44, 44, '#6a5488', '#b88aa0', 2)],
  [.5, q => { acqua(q, -8, '#7a6a98', '#d89c98'); q.riq(0, q.O - 9, q.W, 1, '#ffe4c0'); cose(q, [['barcaTe', 66, 4, .6]]); }],
  [.9, q => { q.terra('#9a8a7c', '#b0a08c'); cose(q, [['campanileTe', -56, 16, q.W > q.H ? .7 : .9], ['arcoTe', 34, 22, .95], ['tavolataTe', 58, 46, .8], ['capraFTe', -20, 44, 1]]); for (let i = 0; i < 16; i++) { const X = q.cx - 50 + i * 9, Y = q.O - 40 + Math.sin(i / 15 * Math.PI) * 12; q.riq(X, Y, 9, 1, '#6a4a5a').riq(X + 3, Y + 1, 3, 4, ['#f06a6a', '#ffe080', '#ffffff', '#80b0e0'][i % 4]); } }],
], vivo: { 3: (v, t) => { for (let i = 0; i < 20; i++) v.riq((i * 31 + Math.sin(t * .8 + i) * 12 + v.W) % v.W, (((i * 47 - t * 13) % v.H) + v.H) % v.H, 2, 2, i % 2 ? '#ffd8e0' : '#ffffff', .85); } } },
'A Calamora i matrimoni durano due giorni. Il primo si festeggia. Il secondo si ricostruisce che cosa è successo il primo.', 'Di solito basta chiedere a Dalia.');

A('carovana', 'La carovana', 'mietitore', { strati: [
  [.05, q => q.cielo([0, '#3c7cb0'], [.5, '#a8c8c4'], [.85, '#fbdc9c'], [1, '#ffb870']).disco(q.cx + 36, q.O * .5, 17, '#fff4d0').alone(q.cx + 36, q.O * .5, 80, '#ffe0a0', .4)],
  [.25, q => { q.colli(7, 14, 22, 60, '#d89a5c', '#f4c482', 2); cose(q, [['relittoCv', -58, -6, .55]], { t: '#a86a48', k: .5 }); }],
  [.55, q => { q.colli(2, 0, 16, 46, '#c88448', '#f0b870', 2); cose(q, [['ancoraCv', 74, 2, .8], ['boaCv', -84, 6, .7]], { t: '#7a4a38', k: .35 }); }],
  [.95, q => { q.terra('#d09050', '#e4ac68'); q.colli(9, -14, 8, 40, '#d89a58', '#f8cc8c', 2); cose(q, [['tendaCv', 14, 30, 1.1], ['otriCv', 46, 38, .9], ['conchigliaCv', -62, 50, 1]]); chi(q, [['ambraCv', -20, 48, 'side1']], { s: 1.1 }); }],
], vivo: { 3: (v, t) => { for (let i = 0; i < 40; i++) v.riq((i * 29 + t * (22 + i % 7 * 5)) % v.W, v.O - 6 + (i * 17) % (v.H - v.O), 3, 1, '#ffe4b4', .5); } } },
'Quando il mare se n\'è andato, a Ultimacqua hanno lasciato il molo dov\'era. Non si sa mai.', 'Ogni tanto qualcuno ci va, la sera, e si siede sul bordo con i piedi nel vuoto. Dice che si sente ancora l\'odore.');

A('smemora', 'Il paese che dimentica', 'brina', { strati: [
  [.05, q => q.cielo([0, '#1c2440'], [.5, '#4a5878'], [.85, '#8c96b0'], [1, '#c8c4d0']).nubi(7, q.O * .2, q.O * .6, '#38446a', .5, .8)],
  [.25, q => { q.monti(12, 44, 60, 40, '#4c5a7c', '#c8d4e8', 3); }],
  [.5, q => { q.riq(0, q.O - 4, q.W, q.H, '#c4d0e4'); cose(q, [['casaOb', -84, 6, .8], ['fornoOb', 72, 8, .8], ['scuolaOb', -2, 0, .8]], { t: '#3a4668', k: .3 }); }],
  [.95, q => { q.riq(0, q.O + 26, q.W, q.H, '#e4ecf6'); cose(q, [['sediaOb', -46, 44, 1], ['sediaOb', -30, 47, 1], ['sediaOb', -14, 44, 1], ['paroleOb', 36, 34, 1]]); chi(q, [['odillaOb', 16, 52, 'up0']], { s: 1 }); }],
], vivo: [] }, 'Sul lago c\'è un paese dove, ogni notte, qualcuno perde cinque parole.', 'La mattina non lo sa. Dice solo: avevo una cosa, qui, che mi faceva compagnia.', 'Odilla Serra raccoglie parole per mestiere. Ha un vocabolario di quattro chili e inchiostro per tre.');

A('carta', 'Carta bianca', 'porto', { strati: [
  [.05, q => q.cielo([0, '#6a9ab8'], [.6, '#c8d8d8'], [1, '#f0e6cc']).nubi(5, q.O * .3, q.O * .7, '#ffffff', .4, .8)],
  [.95, q => { q.riq(0, q.O + 10, q.W, q.H, '#d8c48c'); cose(q, [['barcaCb', -50, 34, 1], ['tavoloCb', 22, 36, 1.1]]); chi(q, [['marziaCb', -10, 52, 'up0']], { s: 1 }); }],
], vivo: [] }, 'Su tutte le carte, in mezzo al mare, c\'è una macchia bianca.', 'Marzia l\'ha ricopiata milleduecentosei volte. A quattordici anni aveva chiesto che cos\'era. «Una macchia», le avevano risposto.', 'Oggi qualcuno le ha dato una barca, tre giorni e un foglio vuoto.');
A('muro', 'Non aprite a nessuno', 'brina', { strati: [
  [.05, q => q.cielo([0, '#1c2848'], [.6, '#4a6488'], [1, '#a8bccc']).nubi(5, q.O * .3, q.O * .7, '#6a7c98', .4, .8)],
  [.95, q => { q.riq(0, q.O + 10, q.W, q.H, '#c8dcea'); cose(q, [['portoneMu', 0, 14, 1]]); chi(q, [['toscaMu', -8, 52, 'up0']], { s: 1 }); }],
], vivo: [] }, 'Forte Zero è alla fine della strada. Ci mandano trenta soldati per volta. Non i migliori.', 'Il comandante è uscito quattro notti fa. Ha lasciato un foglio: «Quando fa buio, non aprite a nessuno. Nemmeno a me.»', 'Tosca Fermo è qui per aver aperto una porta.');
A('faro', 'L\'ultimo giro di luce', 'lume', { strati: [
  [.05, q => q.cielo([0, '#14203c'], [.6, '#5a5a86'], [1, '#d89a78']).nubi(5, q.O * .3, q.O * .7, '#8a7a94', .4, .8)],
  [.95, q => { q.riq(0, q.O + 10, q.W, q.H, '#4a6a4a'); cose(q, [['faroD1', 10, 14, 1]]); chi(q, [['elviraFa', -20, 52, 'up0']], { s: 1 }); }],
], vivo: [] }, 'A Capo Tacito il faro si accende da quarant\'anni alla stessa ora, e lo accende la stessa persona.', 'Al porto nuovo hanno messo quattordici boe. È arrivato un foglio: domani, al sorgere del sole, si spegne.', 'Prima di domani, però, c\'è una notte intera.');
A('debito', 'A primavera', 'speranza', { strati: [
  [.05, q => q.cielo([0, '#a8c8e8'], [.6, '#e8d8c8'], [1, '#f4e8c8']).nubi(4, q.O * .3, q.O * .7, '#ffffff', .4, .8)],
  [.95, q => { q.riq(0, q.O + 10, q.W, q.H, '#7aa85a'); cose(q, [['peroDb', 14, 30, 1]]); chi(q, [['oreste', -28, 54, 'down0']], { s: 1 }); }],
], vivo: [] }, 'Sotto un pero, a un incrocio, un vecchio cavaliere ha tenuto il posto a un amico per quarant\'anni.', 'L\'amico gli doveva undici monete e un cavallo.', 'Stamattina, legata al pero, c\'è una cavalla.');
A('spai1', 'Cose spaiate', 'ninna', { strati: [
  [.05, q => q.cielo([0, '#141c3c'], [.6, '#34487a'], [1, '#8a94b8']).stelle(36)],
  [.95, q => { q.riq(0, q.O + 10, q.W, q.H, '#3a4a3a'); cose(q, [['saccoCs', 16, 50, 1]]); chi(q, [['zaira', -20, 54, 'up0']], { s: 1 }); }],
], vivo: [] }, 'A Ponteluce, una domenica mattina, a tutti manca la metà di qualcosa. Un orecchino, uno stivale, un guanto.', 'In paese c\'è una persona sola che apre i lucchetti senza chiave. Ha smesso.', 'Si è appena svegliata accanto a un sacco che non ha mai visto.');
A('spai2', 'Cose spaiate', 'triste', { strati: [
  [.05, q => q.cielo([0, '#8ab4dc'], [.7, '#d8dcd8'], [1, '#f0e4c8']).nubi(5, q.O * .3, q.O * .7, '#ffffff', .4, .8)],
  [.95, q => { q.riq(0, q.O + 10, q.W, q.H, '#8a9a5a'); cose(q, [['grataDl', 14, 40, 1]]); chi(q, [['brando', -18, 54, 'up0']], { s: 1 }); }],
], vivo: [] }, 'Dirimpetto era un paese solo. Poi la guerra ci ha tirato una riga in mezzo, e sulla riga un muro.', 'Per dodici anni si sono parlati da una grata. Di qua qualcuno chiedeva, di là qualcuno rispondeva.', 'Da tre notti le risposte non ci sono più.');
A('spai3', 'Cose spaiate', 'malanotte', { strati: [
  [.05, q => q.cielo([0, '#5a7ab8'], [.6, '#e0b090'], [1, '#f4dcb8']).nubi(8, q.O * .4, q.O * 1.1, '#fff4e4', .5, 1)],
  [.95, q => { q.riq(0, q.O + 10, q.W, q.H, '#7a5238'); chi(q, [['dragan', -18, 54, 'up0'], ['vera', 14, 56, 'up0']], { s: 1 }); }],
], vivo: [] }, 'Selene ha trovato una bussola, dietro un muro. Il cartellino dice: «Dragan. Manca il nord».', 'L\'ago non segna il nord. Segna qualcosa che si sposta, e di notte si ferma a dormire.', 'Il capitano ha detto: si va. È quello che dice sempre.');
A('spai4', 'Cose spaiate', 'memoria', { strati: [
  [.05, q => q.cielo([0, '#1c1a34'], [.6, '#3a3458'], [1, '#6a5a78'])],
  [.95, q => { q.riq(0, q.O + 10, q.W, q.H, '#4a3228'); for (let i = 0; i < 9; i++) for (let j = 0; j < 9; j++) q.riq(3 + i * q.W / 9, j * (q.O / 9) + 2, q.W / 9 - 5, q.O / 9 - 4, (i + j) % 3 ? '#6a4632' : '#7a5238'); chi(q, [['vera', 0, 54, 'up0']], { s: 1 }); }],
], vivo: [] }, 'Dietro la porta azzurra c\'è un ufficio. Cassetti fino al soffitto, sedie spaiate, una grata.', 'Chi arriva allo sportello ha perso metà di qualcosa. Che cosa, non lo sa mai dire.', 'Cercavano una supplente. È arrivata Vera, con il tè in una scarpa.');
A('spai5', 'Cose spaiate', 'ninna', { strati: [
  [.05, q => q.cielo([0, '#2a2038'], [.6, '#5a3a48'], [1, '#a8683e'])],
  [.95, q => { q.riq(0, q.O + 10, q.W, q.H, '#6a4632'); chi(q, [['vera', -18, 54, 'down0'], ['teo', 14, 56, 'down0']], { s: 1 }); }],
], vivo: [] }, 'Vera è tornata con una busta azzurra. Il fiocco ha un\'orecchia sola: l\'altra è di chi lo apre.', 'È per Teo. Dentro c\'è la risposta a una cosa che lui, tanto tempo fa, aveva detto per finta.', 'Va aperta stasera, alle otto, a tavola. Prima bisogna che ci siano tutti.');
A('ese1', 'E se fossi rimasto?', 'triste', { strati: [
  [.05, q => q.cielo([0, '#1c1a30'], [.5, '#4a2c3c'], [.85, '#a8543c'], [1, '#e89a58']).nubi(9, q.O * .2, q.O * .7, '#2c2438', .5, .8)],
  [.3, q => { tetti(q, 14, 20, 26, '#2a2030', '#ffb060', 26); }],
  [1, q => { acqua(q, 14, '#2c3450', '#8a5a50'); q.riq(0, q.O + 2, q.W, 8, '#5a3f32').riq(0, q.O - 10, q.W, 2, '#6a4a38'); }],
], vivo: [] }, 'La notte in cui bruciò Ponteluce, sul ponte c\'erano un ragazzo e la sua capitana. Lui alzò la spada. È andata così.', 'Ma prima di questo mondo ce ne sono stati altri. E in uno, uno solo, la spada lui la posò per terra.', 'Questo «E se...» non cambia la tua storia. È successo, e poi la campana ha suonato.');
A('cronaca', 'La versione ufficiale', 'villaggio', { strati: [
  [.05, q => q.cielo([0, '#5a88b8'], [.6, '#c8d8d8'], [1, '#f4e4b8']).alone(q.cx + 46, q.O * .5, 90, '#ffe8a0', .7).disco(q.cx + 46, q.O * .5, 13, '#fff4d0').nubi(7, q.O * .1, q.O * .45, '#7a90ac', .5, .75)],
  [.2, q => q.colli(3, 26, 34, 50, '#6f8a7c', '#8aa48c', 2)],
  [.4, q => { q.colli(9, 12, 18, 38, '#54705c'); cose(q, [['casaA', -66, 6, 1], ['casaK', 74, 8, 1]]); }],
  [.95, q => { q.terra('#8f8a74', '#77735f', 4); cose(q, [['statuaVu', 14, 44, 1.25]]); chi(q, [['erminiaVu', -44, 70, 'down0']], { s: 1.35 }); }],
], vivo: [] }, 'La battaglia di Montefosco la sanno tutti: il sole in faccia al nemico, quaranta contro seicento, il Generale sul cavallo bianco.', 'Fra tre giorni sono trent\'anni, e in piazza si legge la Cronaca. Ne serve una copia nuova.', 'La copia la fa Erminia, che lavora in Archivio. Legge ogni parola come se le dovesse dei soldi.');
A('legno', 'Spade di legno', 'villaggio', { strati: [
  [.05, q => q.cielo([0, '#7ab0d0'], [.6, '#bcdce0'], [1, '#f0e8c0'])],
  [.95, q => { q.riq(0, q.O + 10, q.W, q.H, '#7a9a50'); cose(q, [['flagVq', -40, 30, 1], ['flagLVq', 44, 30, 1]]); chi(q, [['bertaVq', 0, 54, 'down0']], { s: 1 }); }],
], vivo: [] }, 'Ogni sette anni Valdiqua e Valdilà si fanno la guerra. Tre bandiere, tre giorni, spade di legno.', 'Alle sei si smette, anche se si sta vincendo. Chi vince tiene la chiave del ponte.', 'Le spade le fa Berta, per tutti e due. E chi fa le spade, dice la regola, non gioca.');
A('ferro', 'Ferro dolce', 'villaggio', { strati: [
  [.05, q => q.cielo([0, '#2a2438'], [.6, '#4a3448'], [1, '#8a4a3a'])],
  [.95, q => { q.riq(0, q.O + 10, q.W, q.H, '#5a4a48'); cose(q, [['fornace', 24, 6, 1]]); chi(q, [['minaFd', -8, 40, 'side0']], { s: 1 }); }],
], vivo: [] }, 'A Ponteluce il fuoco della fucina è acceso da tre generazioni.', 'Quest\'inverno, per la prima volta, è solo di Mina.', 'Fuori nevica. E ogni mattina qualcuno bussa con una cosa rotta.');
A('programma', 'Fuori programma', 'circo', { strati: [
  [.05, q => q.cielo([0, '#e8a860'], [.6, '#f0c890'], [1, '#f8e8c8'])],
  [.95, q => { q.riq(0, q.O + 10, q.W, q.H, '#a88a58'); cose(q, [['tendone', 20, 6, .7]]); chi(q, [['miloFp', -20, 40, 'side0'], ['melaFp', 10, 40, 'side0']], { s: 1 }); }],
], vivo: [] }, 'Il Circo Serafini ha sette artisti, un elefante di cartapesta e un tendone con undici buchi.', 'Quest\'anno, a ogni tappa, qualcuno trova un posto dove fermarsi.', 'Mela è la gemella che sta sempre un passo più in là. Da lì si vede tutto.');
A('tacca', 'Mezza tacca', 'neve', { strati: [
  [.05, q => q.cielo([0, '#8aa0b8'], [.6, '#c8d4e0'], [1, '#e8ecf0'])],
  [.95, q => { q.riq(0, q.O + 10, q.W, q.H, '#e8eef4'); cose(q, [['pareteMt', 30, 14, 1], ['tagliaMt', 74, 14, 1]]); chi(q, [['orsoMt', -4, 40, 'side0']], { s: 1 }); }],
], vivo: [] }, 'A Ponteluce, sulla parete di una casa vicino al ponte, c\'è una tacca per ogni guerra.', 'Una mattina d\'inverno ce n\'è una in più. E non c\'è nessuna guerra.', 'Se ne accorge il più piccolo di casa. Si chiama Orso, e conta tutto.');
A('polvere', 'Sette giorni di polvere', 'mattina', { strati: [
  [.05, q => q.cielo([0, '#7ab0d8'], [.6, '#e8d8a8'], [1, '#f0c888'])],
  [.95, q => { q.riq(0, q.O + 10, q.W, q.H, '#c8a068'); cose(q, [['carroGSg', 46, 34, 1], ['carroRSg', -58, 14, 1]]); chi(q, [['odiliaSg', -6, 44, 'side0']], { s: 1 }); }],
], vivo: [] }, 'La Corsa della Polvere si corre da quarant\'anni. Otto carri, sette giorni, tutta la Marca.', 'Arduino Bellandi ne ha corse diciannove, ed è arrivato diciannove volte penultimo. Stavolta ha una gamba rotta.', 'Guida sua figlia. Le ruote, almeno, le ha fatte lei.');
A('correre', 'Non correre', 'gelo', { strati: [
  [.05, q => q.cielo([0, '#1c2440'], [.6, '#3a4666'], [1, '#6a7690'])],
  [.95, q => { q.riq(0, q.O + 10, q.W, q.H, '#c8d4e4'); cose(q, [['casaK2', -46, 12, 1], ['carroNc', 50, 34, 1]]); chi(q, [['ildeNc', -6, 44, 'side0']], { s: 1 }); }],
], vivo: [] }, 'Selvarupe sta in fondo al bosco. Sul foglio ci sono ventitré abitanti, e ogni anno una riga in rosso: non pernottare.', 'Ilde Marani è venuta a contarli. Fa sempre così: conta tutto due volte, e riparte.', 'Il vetturino le ha dato un consiglio solo. Qualunque cosa veda, non corra.');
A('bandiera', 'Bandiera gialla', 'triste', { strati: [
  [.05, q => q.cielo([0, '#5a6274'], [.6, '#98a0ac'], [1, '#c8c8c4'])],
  [.95, q => { q.riq(0, q.O + 10, q.W, q.H, '#6a4a34'); cose(q, [['bandieraQr', 20, 14, 1.1], ['cassettaQr', -44, 30, 1], ['lanciaQr', 54, 40, 1]]); chi(q, [['eleonoraQr', -14, 44, 'side0']], { s: 1 }); }],
], vivo: [] }, 'La Fiduciosa porta farina a una città che ha fame. A bordo ci sono cinque malati, e in cima al pennone una bandiera gialla.', 'Vuol dire: state lontani. Tre porti l\'hanno presa in parola.', 'Eleonora Soldani, medico di bordo, ha sei fiale e tre notti.');
A('oca', 'Il Gioco dell\'Oca del Conte', 'mattina', { strati: [
  [.05, q => q.cielo([0, '#5a4a7a'], [.6, '#c890a8'], [1, '#f0d0b8'])],
  [.95, q => { q.riq(0, q.O + 10, q.W, q.H, '#7a6a84'); cose(q, [['registroOc', -26, 10, 1], ['casella1Oc', 16, 20, 1], ['casella6Oc', 40, 12, 1], ['casella19Oc', 62, 4, 1]]); chi(q, [['zelindaOc', 0, 32, 'side0'], ['conteOc', -46, 26, 'side0']], { s: 1 }); }],
], vivo: [] }, 'Zelinda Arpa dà un prezzo alle cose. A Villa Quondam ne ha trovata una sola: un gioco dell\'oca, dipinto sul pavimento, grande come una piazza.', 'Il Conte vuole sapere quanto vale. Per stimarlo, dice, bisogna entrarci.', 'I dadi li ha già tirati lui, tanti anni fa.');
A('giganti', 'Braccia in alto', 'mattina', { strati: [
  [.05, q => q.cielo([0, '#6a7a94'], [.6, '#d8a888'], [1, '#f0d0a8'])],
  [.95, q => { q.riq(0, q.O + 10, q.W, q.H, '#8a8690'); cose(q, [['fonderiaGg', -10, 4, 1], ['costanteFerGg', 40, 24, 1]]); chi(q, [['egleGg', 8, 32, 'side0'], ['brigidaGg', -14, 32, 'side0']], { s: 1 }); }],
], vivo: [] }, 'Ferralba è una città con una fonderia, quattro strade e un gigante. La fonderia ha troppi debiti, e la Compagnia vuole farci una stazione.', 'Resta il Palio dei Giganti. Chi vince fa le rotaie della ferrovia nuova.', 'Costante non ha mai combattuto. Però sta in piedi benissimo.');
A('posa', 'Fermi così', 'soffitta', { strati: [
  [.05, q => q.cielo([0, '#8a94a8'], [.6, '#c8c4c0'], [1, '#e8e0d0'])],
  [.95, q => { q.riq(0, q.O + 10, q.W, q.H, '#e4e8f0'); cose(q, [['rifugioPs', 0, 4, 1], ['macchinaPs', 0, 40, 1]]); chi(q, [['normaPs', -40, 22, 'down0'], ['attilioGPs', -20, 22, 'down0'], ['ildaGPs', 20, 22, 'down0'], ['amosPs', 40, 22, 'down0']], { s: 1 }); }],
], vivo: [] }, 'Sassalbo, ultimo paese prima del passo. Una fotografa è morta, e ha lasciato tutto alla sua aiutante: una macchina a soffietto e tremila lastre.', 'In una scatola di latta c\'è una stampa. Nove persone nella neve, e un viso graffiato via.', 'Dietro c\'è scritto, a matita: «Nove in posa. Quaranta secondi».');
A('maschere', 'Buonasera a tutti e tre', 'finestra', { strati: [
  [.05, q => q.cielo([0, '#1c1a34'], [.6, '#5a3a5a'], [1, '#c87a4a'])],
  [.95, q => { q.riq(0, q.O + 10, q.W, q.H, '#4a4450'); cose(q, [['teatroCn', 0, 6, 1]]); chi(q, [['lucillaCn', 0, 40, 'down0']], { s: 1 }); }],
], vivo: [] }, 'Candelora, una città di scale. In cima c\'è un teatro, chiuso da quindici anni.', 'La sera in cui cadde il lampadario, tre persone firmarono che era stata Lucilla. Lei scappò, e in città il suo nome è diventato un modo di dire.', 'Adesso è tornata. Con una valigia, dentro cui ce ne sono altre due.');
A('nome', 'Il primo nome', 'lettera', { strati: [
  [.05, q => q.cielo([0, '#2a2c4a'], [.6, '#7a4a4a'], [1, '#c8804a'])],
  [.95, q => { q.riq(0, q.O + 10, q.W, q.H, '#5a4a3a'); cose(q, [['campanaPn', 40, 10, 1], ['registroPn', 0, 40, 1]]); chi(q, [['holtPn', -30, 30, 'down0'], ['lorisPn', 30, 34, 'side0', 1]], { s: 1 }); }],
], vivo: [] }, 'Forte Falco, molti anni prima della capitana. Qualche decina di brande, un pozzo, un cancello.', 'La sergente parte domani. Il registro lo lascia a Holt, che perde gli stivali e in aritmetica prendeva quattro.', 'Quarantaquattro nomi. Basta chiamarli, e ascoltare chi risponde.');
A('tavola', 'Un Vohl a tavola', 'finestra', { strati: [
  [.05, q => q.cielo([0, '#161a2c'], [.7, '#252a42'], [1, '#3a3a50'])],
  [.95, q => { q.riq(0, q.O + 10, q.W, q.H, '#4a3630'); cose(q, [['tavolaVt', 0, 24, 1]]); chi(q, [['padreVt', -48, 30, 'side0'], ['selene', 0, 12, 'down0'], ['kasimir', 48, 30, 'side0', 1]], { s: 1 }); }],
], vivo: [] }, 'Vostrad, due anni prima. Il capitano Kasimir Vohl torna a casa in licenza.', 'Casa Vohl ha ventidue finestre e una luce sola. Il padre è generale, la sorella è appena diventata Inquisitrice.', 'Tutti e tre sanno che c\'è una cosa di cui parlare. Nessuno comincia.');
A('traduttrice', 'La traduttrice', 'cella', { strati: [
  [.05, q => q.cielo([0, '#1a1c28'], [.7, '#2a2a38'], [1, '#3a3640'])],
  [.95, q => { q.riq(0, q.O + 10, q.W, q.H, '#4a3a30'); cose(q, [['tavoloTr', 0, 22, 1]]); chi(q, [['belcastroTr', -46, 40, 'side0'], ['vandaTr', 0, 14, 'down0'], ['ragnaTr', 46, 40, 'side0', 1]], { s: 1 }); }],
], vivo: [] }, 'Il quarto inverno di guerra. Due eserciti hanno finito il pane, la legna e le ragioni.', 'Trattano in una dogana, perché il confine ci passa in mezzo. Passa anche in mezzo al tavolo.', 'Non parlano la stessa lingua. C\'è una persona sola che le parla tutte e due, ed è seduta sulla riga.');
A('orecchio', 'A orecchio', 'memoria', { strati: [
  [.05, q => q.cielo([0, '#05060f'], [.7, '#0c1024'], [1, '#141830'])],
  [.95, q => { q.riq(0, q.O + 10, q.W, q.H, '#0a0c1a'); cose(q, [['uscioAo', 0, 18, 1]]); chi(q, [['celesteAo', -30, 44, 'side0']], { s: 1 }); }],
], vivo: [] }, 'Ponteluce, tanto tempo fa. Una febbre è passata per il paese, e se n\'è andata portandosi via qualcosa da ogni casa.', 'A Celeste ha portato via gli occhi.', 'Adesso, per lei, esiste quello che fa rumore. Il resto bisogna andarlo a cercare.');
A('scelte', 'Le seconde scelte', 'mattina', { strati: [
  [.05, q => q.cielo([0, '#5a7ab0'], [.6, '#e8b088'], [1, '#f4d8a8'])],
  [.95, q => { q.riq(0, q.O + 10, q.W, q.H, '#8a7a6a'); cose(q, [['maniSz', -48, 24, 1], ['maniASz', 48, 24, 1]]); chi(q, [['argiaSz', 0, 54, 'down0']], { s: 1 }); }],
], vivo: [] }, 'Montecalvo è assediata da ventisei giorni. La difendono quattro eroi, che nessuno ha mai visto perdere.', 'Stamattina i quattro letti sono vuoti.', 'Argia lava i loro costumi da ventitré anni. Conosce le misure di tutti, in quella casa. Anche le sue.');
A('cinque', 'Cinque chiavi', 'lama', { strati: [
  [.05, q => q.cielo([0, '#131a30'], [.6, '#243a5c'], [1, '#31557a'])],
  [.95, q => { q.riq(0, q.O + 10, q.W, q.H, '#2a2622'); cose(q, [['arganoKc', -44, 30, 1], ['gabbiaKc', 44, 30, 1]]); chi(q, [['zelmiraKc', 0, 54, 'down0']], { s: 1 }); }],
], vivo: [] }, 'Sotto Lago Fermo c\'è una miniera d\'argento. Da vent\'anni è piena d\'acqua.', 'Cinque persone che non si conoscono hanno ricevuto la stessa lettera: «Le pompe reggono fino all\'alba. Portate la vostra chiave».', 'Zelmira è una di loro. Di mestiere va a prendere le cose che la gente lascia cadere in acqua.');
A('fila', 'Contatevi', 'brina', { strati: [
  [.05, q => q.cielo([0, '#0e1630'], [.6, '#26365c'], [1, '#6a80a0']).stelle(40)],
  [.95, q => { q.riq(0, q.O + 10, q.W, q.H, '#c8d4e4'); cose(q, [['sassiFl', 30, 24, 1]]); chi(q, [['tulliaFl', -20, 50, 'up0']], { s: 1 }); }],
], vivo: [] }, 'Passo Croce, quarto inverno di guerra. Sette soldati, un prigioniero e una stufa.', 'Ogni ora Tullia li fa contare. Chi risponde, c\'è.', 'Stasera è arrivato un ordine: si scende. C\'è una corda sola, e bisogna decidere in che fila.');
A('scuse', 'Scusi il ritardo', 'brina', { strati: [
  [.05, q => q.cielo([0, '#d88a5a'], [.6, '#ecb888'], [1, '#f6dcb0'])],
  [.95, q => { q.riq(0, q.O + 10, q.W, q.H, '#8a7a4a'); cose(q, [['scuolaSk', 6, 14, .8], ['scopaSk', 36, 46, 1]]); chi(q, [['saya', -20, 54, 'up0']], { s: 1 }); }],
], vivo: [] }, 'In cima a duecentododici gradini c\'è una scuola di spada. È chiusa da tre autunni.', 'Saya ci riporta il suo maestro, che non ricorda più di averla fondata.', 'Accende il fuoco per il riso. Giù in paese, qualcuno vede il fumo.');
A('zuppa', 'Manca qualcosa', 'ninna', { strati: [
  [.05, q => q.cielo([0, '#c88a5a'], [.6, '#e8c088'], [1, '#f0dcb0'])],
  [.95, q => { q.riq(0, q.O + 10, q.W, q.H, '#8a5a3a'); cose(q, [['teresaFs', 6, 40, 1]]); chi(q, [['fosco', -28, 54, 'down0']], { s: 1 }); }],
], vivo: [] }, 'Una nonna ha lasciato la casa, la vigna e la pentola grande a chi rifà la sua zuppa.', 'Gli eredi se la ricordano in tre modi diversi. A giudicare ha chiamato un cuoco, Fosco.', 'Lui non l\'ha mai incontrata. Nel testamento c\'è scritto: «Ma quasi».');
A('venerdi', 'Venerdì da Brando', 'ninna', { strati: [
  [.05, q => q.cielo([0, '#1c2440'], [.6, '#34405e'], [1, '#6a5a5a'])],
  [.95, q => { q.riq(0, q.O + 10, q.W, q.H, '#6a4630'); cose(q, [['tavoloBu', -18, 40, 1], ['stortoBu', 30, 40, 1]]); chi(q, [['brando', 0, 62, 'down0']], { s: 1 }); }],
], vivo: [] }, 'Dopo il viaggio ognuno ha avuto la sua strada. Alcune le hai già percorse.', 'Da Brando e basta, il venerdì, si apparecchia per sei.', 'Le sedie che restano vuote, lui non le toglie.');
A('casa', 'Sotto la terza asse', 'memoria', { strati: [
  [.05, q => q.cielo([0, '#1c2440'], [.6, '#5a4a6a'], [1, '#c88a6a'])],
  [.95, q => { q.riq(0, q.O + 10, q.W, q.H, '#4a5a3a'); cose(q, [['casaVecchiaAs', 10, 30, .8]]); chi(q, [['eddaAs', -34, 56, 'up0']], { s: 1 }); }],
], vivo: [] }, 'Edda mette a dormire le case vecchie. Trecentododici, finora, e nessun ferito.', 'La prossima è al bivio di Tre Carpini. Vuota da anni. Domattina, alle sei.', 'Prima di cominciare, come sempre, cammina avanti e indietro per sentire dove suona vuoto.');
A('esame', 'Pareggio', 'consiglio', { strati: [
  [.05, q => q.cielo([0, '#5a6a8a'], [.6, '#a8a890'], [1, '#d8c8a0'])],
  [.95, q => { q.riq(0, q.O + 10, q.W, q.H, '#7a5a40'); cose(q, [['plasticoOt', 6, 44, 1]]); chi(q, [['ottavia', -30, 58, 'down0']], { s: 1 }); }],
], vivo: [] }, 'Ottavia Rell ha ragione quasi sempre. L\'accademia di Collalto le ha dato insufficiente.', 'Dodici anni dopo la richiamano, dall\'altra parte della cattedra.', 'In mezzo all\'aula c\'è una valle lunga quattro metri. E tre soldatini di piombo.');
A('fabbro', 'Una parola l\'una', 'varco', { strati: [
  [.05, q => q.cielo([0, '#5a6a88'], [.6, '#a8b0c4'], [1, '#e0d8d0'])],
  [.95, q => { q.riq(0, q.O + 10, q.W, q.H, '#dfe4ee'); cose(q, [['stipiteGf', 14, 40, 1]]); chi(q, [['goran', -16, 52, 'down0']], { s: 1 }); }],
], vivo: [] }, 'Goran Ferro parla poco. Una parola, una volta detta, resta lì, e lui poi ci sbatte contro.', 'La guerra è finita. Lui torna a Varco Grigio con un martello, un carro e centoquattro porte.', 'Le case mancano quasi tutte. Ma da qualche parte bisogna cominciare.');
A('orme', 'Dove finiscono i passi', 'sogno', { strati: [
  [.05, q => q.cielo([0, '#141c38'], [.6, '#3a4a70'], [1, '#a8b8d0']).stelle(60)],
  [.95, q => { q.riq(0, q.O + 10, q.W, q.H, '#dfe8f4'); cose(q, [['giaciglioRn', 14, 44, 1]]); chi(q, [['runa', -16, 52, 'down0']], { s: 1 }); }],
], vivo: [] }, 'Runa e Grigio vivono nella Selva. Lui è un lupo, ed è il fratello maggiore.', 'Da sedici inverni, quando nevica, dormono schiena contro schiena.', 'Stanotte lei si è svegliata con freddo da una parte sola.');
A('bugie', 'Mentono tutti', 'villaggio', { strati: [
  [.05, q => q.cielo([0, '#5a7aa4'], [.6, '#c8a88a'], [1, '#f0d0a0'])],
  [.95, q => { q.riq(0, q.O + 10, q.W, q.H, '#6a8a4e'); cose(q, [['campanaSl', 14, 14, 1]]); chi(q, [['selene', -16, 52, 'down0']], { s: 1 }); }],
], vivo: [] }, 'Selene Vohl riconosce una bugia a dodici passi. È in licenza, per la prima volta in nove anni.', 'Le hanno consigliato un paese tranquillo: undici case, una campana, un forno. Qui non succede mai niente.', 'Glielo hanno già detto in quattro. Tutti nello stesso modo.');
A('guado', 'Guado Secco', 'sogno', { strati: [
  [.05, q => q.cielo([0, '#141c38'], [.6, '#34456a'], [1, '#8a9ab4']).stelle(50)],
  [.95, q => { q.riq(0, q.O + 10, q.W, q.H, '#c8d4e0'); cose(q, [['bivioMp0', 8, 22, 1]]); chi(q, [['corvo', -18, 52, 'up0']], { s: 1 }); }],
], vivo: [] }, 'C\'è una taverna in mezzo a due eserciti. Ci cenano tutti e due, e si lamentano della stessa zuppa.', 'Sulla trave sopra il camino vive un uomo col becco. Vende mappe a chi le paga.', 'Da ieri le disegna sbagliate.');
A('conti', 'Il conto, per favore', 'villaggio', { strati: [
  [.05, q => q.cielo([0, '#1c1c40'], [.6, '#6a4a6a'], [1, '#e8a868']).stelle(40)],
  [.95, q => { q.riq(0, q.O + 10, q.W, q.H, '#4a5a3a'); cose(q, [['locanda', 6, 12, 1], ['lampione', -58, 24, 1]]); chi(q, [['brando', -20, 50, 'up0']], { s: 1 }); }],
], vivo: [] }, 'Brando ha una locanda. Dodici tavoli, uno storto.', 'Ha anche nove famiglie a cui deve dei soldi. Le paga da undici anni, senza firmare.', 'Venerdì si apre. Gli inviti sono pronti, e sono nella farina.');
A('latta', 'Trenta sere', 'ninna', { strati: [
  [.05, q => q.cielo([0, '#10142c'], [.6, '#2c3a62'], [1, '#6a7898']).nubi(4, q.O * .3, q.O * .6, '#4a5880', .35, .8)],
  [.95, q => { q.riq(0, q.O + 10, q.W, q.H, '#3a3228'); cose(q, [['rottamiLt', -40, 10, 1], ['rottamiLt', 42, 8, 1]]); chi(q, [['latta', -14, 50, 'down0'], ['teo', 26, 52, 'side0']], { s: 1 }); }],
], vivo: [] }, 'In fondo alla discarica c\'è un automa fatto di pezzi di altre cose. Non si accende. Non parla.', 'Da qualche sera un ragazzo viene a trovarlo. Dice che gli serve il rame.', 'L\'automa lo sente. Da subito. Solo che nessuno lo sa.');
A('drago', 'Prima mangiano le bestie', 'memoria', { strati: [
  [.05, q => q.cielo([0, '#4a3a5a'], [.6, '#c87a52'], [1, '#f0c078']).nubi(5, q.O * .3, q.O * .7, '#e8a878', .4, .8)],
  [.95, q => { q.riq(0, q.O + 10, q.W, q.H, '#6a4a30'); cose(q, [['stallaDr', 0, 14, 1], ['greppiaDr', 34, 44, 1]]); chi(q, [['gelsaDr', -14, 52, 'down0']], { s: 1 }); }],
], vivo: [] }, 'Alla Cambiata si incontrano tre strade. Ognuna porta in un regno diverso, e i tre regni sono in guerra.', 'Alla Cambiata no. Alla Cambiata si cambiano i cavalli di tutti.', 'Gelsa Strame ha diciannove anni e una regola sola: prima mangiano le bestie.');
A('centralino', 'Pronto, chi parla?', 'memoria', { strati: [
  [.05, q => q.cielo([0, '#0e1430'], [.6, '#2a3458'], [1, '#5a5a78']).nubi(5, q.O * .3, q.O * .7, '#1c2444', .4, .8)],
  [.25, q => { q.monti(14, 60, 70, 40, '#26304e', '#8a9ac0', 3); }],
  [.95, q => { q.riq(0, q.O + 10, q.W, q.H, '#2c3440'); cose(q, [['paloLz', -60, 30, 1], ['paloVLz', 26, 34, 1.2]]); chi(q, [['orsolaLz', -14, 52, 'up0']], { s: 1 }); }],
], vivo: [] }, 'Passo Cornice ha trentasette telefoni. Il trentottesimo serve a far parlare gli altri.', 'La centralinista nuova fa il turno di notte. In città l\'hanno licenziata perché ascoltava.', 'Alle due e venti si accende una luce. È la linea 27. È staccata da undici anni.');

A('trasloco', 'Traslochi celesti', 'festa', { strati: [
  [.05, q => q.cielo([0, '#5a9ad0'], [.5, '#9acbe8'], [.8, '#f4e4c0'], [1, '#f8d8a8']).nubi(9, q.O * .1, q.O * .7, '#ffffff', .8, 1.1)],
  [.2, q => { q.monti(10, 50, 70, 40, '#7a9ab8', '#eef6fc', 3); }],
  [.45, q => { q.riq(0, q.O + 4, q.W, q.H, '#9ac07a'); cose(q, [['mulino', -78, 22, .7], ['casa3', 74, 26, .6]], { t: '#8ab0c8', k: .25 }); }],
  [.95, q => { q.nubi(6, q.O + 34, q.H, '#ffffff', .9, 1.2); cose(q, [['palloneTc', 0, 26, 1], ['pianoTc', -58, 6, .8], ['pendolaTc', 58, -14, .8], ['divanoTc', 54, 34, .7]]); }],
], vivo: [] }, 'Traslochi Celesti. Una mongolfiera, un fuochista, due fallimenti.', 'La cliente ha ottantun anni e dieci cose da portare di là dal passo. E un\'oca, che però decide lei.', 'Sul fianco del pallone c\'è il motto: «Consegniamo tutto». Sotto, più piccolo: «Quasi».');
