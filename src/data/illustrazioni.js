// Illustrazioni anime dei racconti (quadri/<scena>.webp, 768 x 1152). Chi non è in elenco usa il quadro dipinto a pixel.
// da, a: punto dell'immagine su cui parte e finisce la carrellata, 0-1 in orizzontale e in verticale, più l'ingrandimento.
// aria: cosa si muove davanti [tipo, quanti, colore, velocità]. luci: bagliori che respirano [x, y, raggio, colore, forza, velocità], in frazioni dell'immagine.
export const ILLUSTRAZIONI = {
  marca: { da: [.24, .2, 1.05], a: [.78, .24, 1.12], luci: [[.19, .16, .24, '#ff4a2a', .5, 1.1], [.83, .16, .24, '#5aff70', .34, .9], [.5, .17, .2, '#ffd090', .4, .7], [.28, .71, .1, '#ffb050', .5, 2], [.7, .67, .1, '#ffb050', .5, 1.7], [.3, .92, .1, '#ffb050', .5, 1.9]], aria: [['luce', 26, '#ffd890']] },
  ecoliti: { da: [.3, .4, 1.03], a: [.7, .5, 1.03], luci: [[.11, .6, .26, '#3af0e8', .5, 1], [.91, .6, .26, '#3af0e8', .5, 1.2], [.31, .65, .14, '#ffa830', .55, 1.5], [.68, .63, .16, '#ffa830', .55, 1.3], [.52, .72, .07, '#ffe0a0', .8, 6]], aria: [['luce', 24, '#8af4f0'], ['luce', 18, '#ffc870', .8]] },
  guerra: { da: [.2, .6, 1.1], a: [.8, .55, 1.1], luci: [[.5, .59, .4, '#ff9a40', .4, .6]], aria: [['cenere', 40, '#4a3a34'], ['brace', 26, '#ffb060']] },
  forte: { da: [.42, .22, 1.04], a: [.62, .5, 1.2], luci: [[.43, .185, .34, '#ffe0a0', .45, .6]], aria: [['luce', 20, '#ffeec0', .7], ['foglie', 5, '#8aa84a', .8]] },
  sogno: { da: [.5, .7, 1.16], a: [.5, .3, 1.05], luci: [[.5, .25, .4, '#fff0c8', .3, .8]], aria: [['luce', 44, '#fff4d8', .8]] },
};
