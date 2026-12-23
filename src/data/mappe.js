// Mappe del Diario: dove sta ogni luogo sulla carta della Marca e quali ambienti contiene. ATTENZIONE: contiene nomi di luoghi di tutti i capitoli.
import { S } from '../state.js';
import { MAPS } from './maps.js';
import { MONDO, DOVE, vale } from './diario.js';
export { DOVE };
// La carta misura 1000 x 1240. [id, x, y, disegno, grandezza, lato della scritta]
export const LUOGHI = [
  ['falco', 330, 800, 'stendardoF', 1.2, 'sin'], ['sussurri', 360, 930, 'albero', 1, 'sin'], ['ponteluce', 565, 960, 'casa', .8, 'giu'], ['miniera', 660, 850, 'carrello', 1.3, 'des'], ['rovine', 560, 755, 'pilastro', 1, 'sin'],
  ['rocca', 505, 610, 'stele', .7, 'sin'], ['varco', 640, 680, 'rudere', .8, 'des'], ['portoventa', 860, 720, 'barca', 1.1, 'giu'], ['brina', 470, 490, 'pinoN', .85, 'sin'], ['valico', 510, 385, 'cristalloV', 1, 'sin'],
  ['malanotte', 330, 695, 'scaletta', .8, 'giu'], ['vostrad', 160, 480, 'ciminiera', .75, 'giu'], ['altariva', 850, 440, 'fontana', 1.1, 'giu'], ['specchi', 500, 215, 'specchio', .75, 'giu'],
  ['lume', 270, 260, 'osservatorio', .42, 'giu'], ['bivio', 725, 335, 'cartello', 1.2, 'giu'], ['vetraia', 830, 235, 'alberoV', .9, 'giu'], ['pozzo', 890, 150, 'cristallo', .9, 'sin'], ['torre', 480, 1050, 'torreB', .36, 'des'],
];
export const STRADE = [['falco', 'sussurri'], ['sussurri', 'ponteluce'], ['ponteluce', 'miniera'], ['miniera', 'rovine'], ['ponteluce', 'rocca', 1], ['rocca', 'brina'], ['brina', 'valico'], ['rocca', 'varco'], ['varco', 'portoventa'], ['bivio', 'vetraia'], ['vetraia', 'pozzo'], ['ponteluce', 'torre']];
// Le partite cominciate prima delle mappe non hanno S.mappe: si ricava dai fatti già successi
const PROVA = { ufficio: 'missione', forte: '', bosco: 'boscoVisto', ponteluce: 'villaggioVisto', locanda: 'sera', miniera: 'minieraVista', rovine: 'rovineViste', santuario: 'fine', rocca: 'cap2', brina: 'brinaVista', varco: 'varcoVisto', portoventa: 'portoVisto', cella: 'cellaVista', valico: 'valicoVisto', aeronave: 'volo', vostrad: 'saya', caldaie: 'trono', tronoK: 'trono', casavohl: 'selene', altariva: 'amalia', teatro: 'amalia', circo: 'milo', specchi: 'ballo', lume: 'vera', studio: 'vera', bivio: 'oreste', vetraia: 'voci', pozzo: 'cento', cuore: 'fronte', ponteB: 'bianca', casaP: 'casa5', scala: 'soglia1', porte: 'porte', vetta: 'vetta', telaio: 'fine5pronto' };
export const segnaMappa = m => { if (MAPS[m]?.name && DOVE[m]) (S.mappe ||= {})[m] = 1; };
export const vista = m => !!(S.mappe?.[m] || S.map === m && DOVE[m] || PROVA[m] !== undefined && vale(PROVA[m]) || (MAPS[m].chests || []).some(c => S.chests?.[c[0]]) || Object.keys(S.foes || {}).some(k => k.replace(/\d+$/, '') === m));
export const ambienti = id => Object.keys(DOVE).filter(m => DOVE[m] === id && MAPS[m]?.name && vista(m));
export const nomeLuogo = id => MONDO.find(m => m[0] === id)[2];
