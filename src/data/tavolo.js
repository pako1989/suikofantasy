// Il tavolo dei rompicapi alla Rocca, dal capitolo 2: trentasei schemi: dodici per i giochi già visti negli incarichi, dodici (tavolo2.js) e dodici (tavolo3.js) per quelli nati nelle altre storie. Facoltativo, si rifanno quanto si vuole.
// Schermo in src/tavolo.js, prova test/tavolo.cjs. S.flags.tavolo[id]: il risultato migliore. `da`: il capitolo da cui c'è; `top`: il meglio che si può fare. Per aggiungerne uno: una voce qui.
import { STORY, D } from './story.js';
import { S, give } from '../state.js';
import { ITEMS } from './chars.js';
import { ui } from '../ui.js';
import { tavolo } from '../tavolo.js';
import { GIOCHI2, SCHEMI2 } from './tavolo2.js';
import { GIOCHI3, SCHEMI3 } from './tavolo3.js';
import { GIOCHI4, SCHEMI4 } from './tavolo4.js';
import { GIOCHI5, SCHEMI5 } from './tavolo5.js';
export const GIOCHI = { barche: ['Le barche', 'mosse'], specchi: ['Gli specchi', 'specchi girati'], stelle: ['Un tratto solo', 'ripartenze'], pesa: ['La bilancia', 'pesate'], ...GIOCHI2, ...GIOCHI3, ...GIOCHI4, ...GIOCHI5 };
const canale = 'La gialla deve uscire a destra. Le barche vanno solo avanti e indietro.';
export const SCHEMI = [
  { id: 'ferma', g: 'barche', cap: 'cap2', top: 9, nota: 'Trovato sotto una sedia. La barca gialla è ancora attaccata con la colla.', q: { titolo: 'Mattina di mercato', righe: ['DD.B..', 'CCFBA.', 'XXF.A.', '..F..E', '.GGG.E', '.....E'], chi: 'X', meta: [4, 2], fuori: 1, dice: canale, fatto: 'Fuori. Il mercato può aprire.' } },
  { id: 'nebbia', g: 'barche', cap: 'cap3', top: 15, nota: '«Chi ci riesce in quindici non lo dica in giro».', q: { titolo: 'Con la nebbia', righe: ['.IH...', '.IHEEC', 'XXHG.C', '.AAG.F', 'DBB..F', 'D.....'], chi: 'X', meta: [4, 2], fuori: 1, dice: canale, fatto: 'Fuori, senza vederci niente.' } },
  { id: 'ormeggi', g: 'barche', cap: 'cap4', top: 19, nota: 'Il foglio è pieno di macchie di tè e di parolacce cancellate.', q: { titolo: 'Troppi ormeggi', righe: ['..HH..', 'I.EE..', 'IXX.CA', '.BBBCA', 'DDG.C.', 'FFG.JJ'], chi: 'X', meta: [4, 2], fuori: 1, dice: canale, fatto: 'Diciannove, se siete stati bravi. Se no, è uscita lo stesso.' } },
  { id: 'soffitta', g: 'specchi', cap: 'cap2', top: 4, nota: 'Quattro specchi da barba e una candela.', q: { titolo: 'La soffitta', righe: ['...../', '....##', '.\\...#', '\\/\\.#\\', '\\/.oo/', '...\\/.'], da: [0, 4, 0], fatto: 'Ci si vede. Ed era meglio prima.' } },
  { id: 'vetro', g: 'specchi', cap: 'cap3', top: 5, nota: '«Il vetro a metà non è rotto. È fatto così».', q: { titolo: 'Un vetro a metà', righe: ['#\\..\\.', './/o#.', './....', '../oYo', '..//\\/', '#.//#.'], da: [0, 2, 0], fatto: 'Tre in una volta.' } },
  { id: 'scale', g: 'specchi', cap: 'cap4', top: 6, nota: 'Lo hanno provato in sei. Uno è andato a dormire arrabbiato.', q: { titolo: 'La luce sulle scale', righe: ['//.#/.', '//...#', '/\\.../', '....\\\\', '/..Y\\#', '#o/o.\\', '...o#.'], da: [0, 2, 0], fatto: 'Arriva fino in fondo.' } },
  { id: 'aquilone', g: 'stelle', cap: 'cap2', top: 0, nota: 'Disegnato da qualcuno che ne ha perso uno vero.', q: { titolo: 'L\'Aquilone', carta: 1, punti: [[150, 24], [92, 92], [208, 92], [150, 160], [150, 92], [122, 194], [176, 222]], linee: [[0, 1], [1, 3], [3, 2], [2, 0], [0, 4], [4, 3], [3, 5], [5, 6]], fatto: 'Vola. Quasi.', aiuto: 'Comincia dalla punta, o dal fondo della coda.' } },
  { id: 'vela', g: 'stelle', cap: 'cap3', top: 0, nota: 'Sul retro: «Chi stacca la mano lava i piatti».', q: { titolo: 'La Vela', carta: 1, punti: [[46, 168], [254, 168], [212, 214], [88, 214], [150, 28], [150, 168], [104, 36], [116, 72]], linee: [[0, 5], [5, 1], [1, 2], [2, 3], [3, 0], [5, 4], [4, 1], [4, 6], [6, 7], [7, 4]], fatto: 'In mare. E niente piatti.', aiuto: 'Si comincia dove la vela tocca lo scafo.' } },
  { id: 'civetta', g: 'stelle', cap: 'cap4', top: 0, nota: 'Un angolo del foglio è mangiucchiato.', q: { titolo: 'La Civetta', punti: [[84, 30], [216, 30], [108, 86], [192, 86], [150, 124], [64, 150], [236, 150], [150, 216]], linee: [[0, 2], [0, 5], [5, 2], [2, 4], [4, 3], [3, 1], [1, 6], [6, 3], [5, 7], [7, 6], [5, 4], [4, 6], [2, 3], [4, 7]], fatto: 'La Civetta. Vi guarda.', aiuto: 'Il becco e la coda: uno per cominciare, l\'altra per finire.' } },
  { id: 'nove', g: 'pesa', cap: 'cap2', top: 2, nota: 'Nove pesi uguali. Otto, a dire il vero.', q: [9, 'Nove pesi, uno no'] },
  { id: 'dodici', g: 'pesa', cap: 'cap3', top: 3, nota: 'Con un biglietto: «In tre pesate, se siete svegli».', q: [12, 'Dodici pesi, uno no'] },
  { id: 'sedici', g: 'pesa', cap: 'cap4', top: 3, nota: 'Una scatola pesantissima. Qualcuno l\'ha portata su per le scale.', q: [16, 'Sedici pesi, uno no'] },
  ...SCHEMI2, ...SCHEMI3, ...SCHEMI4, ...SCHEMI5,
];
const st = () => S.flags.tavolo ||= {};
export const cisono = () => SCHEMI.filter(s => S.flags[s.cap]);
export const migliore = s => S.flags.tavolo?.[s.id];
// Segna un risultato: vero se è il primo o se è migliore di prima
export const segna = (s, n) => { const p = st()[s.id]; if (p !== undefined && p <= n) return false; st()[s.id] = n; return true; };
export const DONO = ['pozione3', 2];
const fatti = L => L.every(s => migliore(s) !== undefined);
export const tuttiFatti = () => fatti(SCHEMI), primiFatti = () => fatti(SCHEMI.filter(s => ![SCHEMI2, SCHEMI3, SCHEMI4, SCHEMI5].some(L => L.includes(s)))), nuoviFatti = () => fatti(SCHEMI2), terziFatti = () => fatti(SCHEMI3), quartiFatti = () => fatti(SCHEMI4), quintiFatti = () => fatti(SCHEMI5);
export const POSTO = [20.6, 12];
const una = STORY.dress;
STORY.dress = (m, W) => {
  una(m, W); if (S.storia || m !== 'rocca' || !S.flags.cap2) return; const p = W.stage.addProp('rompicapoB', ...POSTO, { id: 'rompicapoB' });
  p.act = { l: 'Gioca', run: async C => {
    C.end(); await tavolo(); C.scene();
    for (const [k, fatto, t] of [['tavoloDono', primiFatti, `| Sotto l'ultimo schema c'è una scatolina, con un biglietto: «Bravi. Adesso rimettete tutto a posto».\n| Nessuno alla Rocca riconosce la scrittura. Tutti dicono che è stato un altro.`], ['tavoloDono2', nuoviFatti, `| Un'altra scatolina. La scrittura è la stessa, un po' più di fretta: «Non avete rimesso a posto niente. Però bravi».\n| Qualcuno, in fondo alla sala, ride. Quando ci si volta stanno tutti guardando il soffitto.`], ['tavoloDono3', terziFatti, `| La terza scatolina. «Mi arrendo. Non so più che cosa inventare». Sotto, con un'altra penna: «Non è vero».`], ['tavoloDono4', quartiFatti, `| La quarta scatolina. «Avevo detto che mi arrendevo. Non avevo detto quando».`], ['tavoloDono5', quintiFatti, `| La quinta scatolina è legata con uno spago, e il biglietto dice: «Questa è l'ultima». La parola «ultima» è cancellata, riscritta, e cancellata di nuovo.`]]) if (fatto() && !S.flags[k]) { S.flags[k] = 1; await D(C, t); give(...DONO); ui.toast(`Ottenuto: <b>${ITEMS[DONO[0]].name} ×${DONO[1]}</b>`); }
    C.save();
  } };
};
