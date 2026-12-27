// La gente per strada, nella storia principale: passanti che camminano e scenette che si sentono passando (motore in src/folla.js). Non hanno un nome e non fermano mai il gioco.
// PIAZZE: gente (figure), quanti camminano, giri (posti da raggiungere a piedi, in ordine sparso), dice (frasi di chi passa accanto), scene.
// Una scena: id, se (quando), chi (due figure), dove (dove si fermano: x, y, direzione), da (da dove arrivano), t (battute: 0 o 1 per chi parla). Si vede una volta sola (S.strada).
// Niente trama: chi passa non sa quello che sa il gruppo. Dal capitolo 5 le strade sono vuote.
import { S } from '../state.js';
import { LOOKS } from './looks.js';
Object.assign(LOOKS, {
  facchinoF: { skin: '#d8a888', hair: '#3e3028', style: 'short', coat: '#a89468', scarf: '#7a3a34', pants: '#4e443c', wide: 1.15, eye: '#5a4030' },
  pescivendolaF: { skin: '#c98e6a', hair: '#2a2426', style: 'bun', coat: '#4a7f8e', apron: '#e2dccb', skirt: '#33525e', eye: '#5a4030', fem: 1 },
  scrivanoF: { skin: '#f0cdb0', hair: '#8a7a6a', style: 'slick', coat: '#3c4456', cravatta: '#a8443c', pants: '#2e323e', eye: '#5a6a7a' },
  nonnaF: { skin: '#e8c0a0', hair: '#e4e2e0', style: 'bun', coat: '#6a5078', scarf: '#c8a45c', skirt: '#4a3a56', eye: '#5a6a7a', fem: 1, old: 1 },
  monelloF: { skin: '#c98e6a', hair: '#2a2426', style: 'spiky', coat: '#c89a3e', pants: '#4a5a4a', eye: '#5a4030', child: 1 },
  operaioF: { skin: '#e0b494', hair: '#6a4a34', style: 'short', hat: 'basco', hatc: '#4a4a52', coat: '#6a6260', scarf: '#a86a3a', pants: '#3a3840', eye: '#5a6a7a' },
  operaiaF: { skin: '#f0d0b8', hair: '#c07a48', style: 'braid', coat: '#7a4a42', apron: '#8a8078', pants: '#3e3a40', eye: '#4a7a6a', fem: 1 },
  signoraF: { skin: '#f4d6c0', hair: '#5a3a48', style: 'bun', coat: '#3e7a6e', trim: '#e8d08a', skirt: '#2c5a52', gem: '#e8d08a', eye: '#5a4a7a', fem: 1 },
  attoreF: { skin: '#dcae8c', hair: '#e0c070', style: 'slick', coat: '#7a3a6a', trim: '#f0e0b0', scarf: '#f0e0b0', pants: '#3a2e44', eye: '#4a7a9a' },
  pastoreF: { skin: '#d0a080', hair: '#a89a88', style: 'short', beard: '#b8aa98', coat: '#7e7458', scarf: '#5a7a5a', pants: '#4a4034', eye: '#5a5a3a', old: 1 },
});
const F = k => !!S.flags[k], dopo = (a, b) => () => F(a) && !(b && F(b)), sempre = () => true;
export const PIAZZE = {
  portoventa: { quanti: 4, gente: ['facchinoF', 'pescivendolaF', 'scrivanoF', 'nonnaF', 'monelloF'], giri: [[5, 20], [22, 19.4], [30, 21], [43.6, 18.6], [41, 21.6], [24.4, 13], [8, 22.4], [46, 23.6], [19.4, 17], [10.4, 26]],
    dice: ['Permesso, permesso!', 'Attenti al bordo.', 'Che umido, oggi.', 'Scusi, vado di fretta.', 'Non compro niente.'],
    scene: [
      { id: 'po1', se: sempre, chi: ['facchinoF', 'scrivanoF'], dove: [[28.4, 20.2, 'left'], [26.8, 20.2, 'right']], da: [[41, 21], [20.4, 19]], t: [[1, 'Questa cassa va al civico undici.'], [0, 'Il civico undici è un canale.'], [1, 'Era una casa, ieri.'], [0, 'Ha saltato una rata.']] },
      { id: 'po2', se: sempre, chi: ['pescivendolaF', 'nonnaF'], dove: [[8.4, 19.6, 'right'], [10, 19.6, 'left']], da: [[5, 22], [21, 20]], t: [[1, 'È fresco, il branzino?'], [0, 'Signora, mi ha appena salutata.'], [1, 'Allora non lo voglio. Mi affeziono.']] },
      { id: 'po3', se: dopo('evasione'), chi: ['monelloF', 'facchinoF'], dove: [[43.4, 19.8, 'left'], [41.8, 19.8, 'right']], da: [[46, 23.6], [30, 20.4]], t: [[0, 'Dicono che sono scappati dal portone!'], [1, 'Impossibile. Il portone è chiuso da vent\'anni.'], [0, 'E da che parte, allora?'], [1, 'Di lì passa solo la zuppa.']] },
      { id: 'po4', se: dopo('fine2'), chi: ['scrivanoF', 'nonnaF'], dove: [[24.4, 14.4, 'right'], [26, 14.4, 'left']], da: [[21.6, 21], [30.6, 14]], t: [[1, 'Lei è quello che scrive le cartelle dei debiti.'], [0, 'Scrivevo. Adesso le cancello.'], [1, 'E si guadagna?'], [0, 'No. Ma la gente mi saluta.']] },
    ] },
  vostrad: { quanti: 4, gente: ['operaioF', 'operaiaF', 'nonnaF', 'pastoreF', 'facchinoF'], giri: [[24, 24], [14, 22], [33, 21], [28, 17.6], [12.4, 27], [35, 12.4], [24, 31], [37, 28], [18.6, 13.4], [8, 23.4]],
    dice: ['Cammini, che si gela.', 'Turno di notte.', 'Il fumo oggi va a est.', 'Coda? Anche qui?', 'Brr.'],
    scene: [
      { id: 'vo1', se: sempre, chi: ['operaioF', 'operaiaF'], dove: [[27.4, 23, 'left'], [25.8, 23, 'right']], da: [[34, 21], [15, 23]], t: [[0, 'Che cosa si aspetta, in questa fila?'], [1, 'Non lo so. Ma è corta.'], [0, 'Allora mi metto.'], [1, 'Dopo di me.']] },
      { id: 'vo2', se: sempre, chi: ['nonnaF', 'pastoreF'], dove: [[13.6, 26.4, 'right'], [15.2, 26.4, 'left']], da: [[8, 23.4], [24, 27.6]], t: [[0, 'Tre calze per piede. E tu?'], [1, 'Quattro.'], [0, 'Quattro! E le scarpe?'], [1, 'Quali scarpe?']] },
      { id: 'vo3', se: dopo('trono'), chi: ['operaiaF', 'facchinoF'], dove: [[30.6, 15.8, 'left'], [29, 15.8, 'right']], da: [[35, 12.4], [20, 14]], t: [[0, 'Hanno abbassato il turno di un\'ora.'], [1, 'E che ci fai, con un\'ora?'], [0, 'Ieri ho guardato la neve.'], [1, '...Com\'era?'], [0, 'Bianca. Non ci avevo mai fatto caso.']] },
      { id: 'vo4', se: dopo('cap4'), chi: ['operaioF', 'nonnaF'], dove: [[21.4, 22.6, 'right'], [23, 22.6, 'left']], da: [[14, 22], [30, 23]], t: [[1, 'La stufa, stanotte, canticchiava.'], [0, 'È il tiraggio.'], [1, 'Mio marito cantava uguale.'], [0, 'Allora non chiuda la valvola.']] },
    ] },
  altariva: { quanti: 4, se: () => F('trono'), gente: ['signoraF', 'attoreF', 'scrivanoF', 'monelloF', 'nonnaF'], giri: [[20, 17], [33, 20], [26.6, 22], [9.6, 21], [40, 21.6], [26.4, 33], [36.6, 15.4], [18, 24], [45.6, 19], [12, 33.4]],
    dice: ['Divino. Divino!', 'Mi scusi, provo la parte.', 'La maschera mi stringe.', 'Ci siamo già visti a teatro?', 'Che cappello audace.'],
    scene: [
      { id: 'al1', se: sempre, chi: ['attoreF', 'signoraF'], dove: [[24, 21, 'right'], [25.6, 21, 'left']], da: [[18, 24], [34, 20]], t: [[0, 'Stasera muoio nel secondo atto.'], [1, 'Così presto?'], [0, 'L\'impresario risparmia sulle candele.']] },
      { id: 'al2', se: sempre, chi: ['monelloF', 'nonnaF'], dove: [[38.4, 22, 'left'], [36.8, 22, 'right']], da: [[45.6, 19], [30, 21.4]], t: [[0, 'Nonna, perché hanno tutti la maschera?'], [1, 'Per non farsi riconoscere.'], [0, 'Ma quello è lo zio.'], [1, 'Lo sappiamo tutti. Fa\' finta di niente.']] },
      { id: 'al3', se: dopo('milo'), chi: ['monelloF', 'attoreF'], dove: [[33, 32.6, 'right'], [34.6, 32.6, 'left']], da: [[26.4, 33.6], [40, 33.4]], t: [[0, 'Il trapezista cade sempre, ma lo fa benissimo!'], [1, 'Cadere bene è metà del mestiere.'], [0, 'E l\'altra metà?'], [1, 'Il conto dell\'ospedale.']] },
      { id: 'al4', se: dopo('fine3'), chi: ['signoraF', 'scrivanoF'], dove: [[21, 18.6, 'right'], [22.6, 18.6, 'left']], da: [[9.6, 21], [27, 22]], t: [[0, 'Al ballo c\'ero anch\'io.'], [1, 'E che cosa ha visto?'], [0, 'Dipende. Lei per chi lavora?'], [1, 'Per me stesso.'], [0, 'Allora niente. Ballavo.']] },
    ] },
  bivio: { quanti: 2, gente: ['pastoreF', 'facchinoF', 'nonnaF'], giri: [[4, 17], [43.6, 17], [24, 8], [31, 17], [17, 17.4]], dice: ['Buona strada.', 'Lungo, oggi.', 'Occhio al fango.'],
    scene: [
      { id: 'bi1', se: sempre, chi: ['pastoreF', 'facchinoF'], dove: [[23.4, 18.4, 'right'], [25, 18.4, 'left']], da: [[17, 17.4], [31, 17]], t: [[1, 'Per il valico, a destra o a sinistra?'], [0, 'Ai miei tempi, dritto.'], [1, 'Ma dritto c\'è un muro.'], [0, 'Ai miei tempi no.']] },
    ] },
};
