// Un Vohl a tavola: il duello all'alba, in giardino. Il resto della storia non ha scontri.
import { DUELS } from '../duel.js';
Object.assign(DUELS, {
  padreVt: { kind: 'duello', dolce: 1, arena: 'giardinoVt', music: 'duello', tip: 'Il generale non parla. Ma sta zitto in tre modi diversi: guardalo bene.', me: ['kasimir', 'Kasimir'], foe: ['padreVt', 'Il generale'], pv: [105, 105], moves: [['Affondo', 'precede la Finta'], ['Finta', 'inganna la Guardia'], ['Guardia', 'ferma l\'Affondo']], order: [0, 1, 2],
    say: [['Il piede destro scava un solco nella neve. Mezzo palmo.', 'Smette di guardarti le mani. Ti guarda il petto.', 'Trattiene il fiato. Il vapore davanti alla bocca sparisce.'], ['Guarda la siepe. Il generale non guarda mai la siepe durante un duello.', 'La punta della lancia scende di un dito, come per distrazione. Lui non si distrae.', 'Sposta il peso a sinistra. Troppo piano perché sia vero.'], ['Pianta i talloni. La neve sotto scricchiola una volta sola.', 'Le spalle si chiudono. È la posa del ritratto.', 'Respira lento, dal naso. Potrebbe restare così fino a primavera.']] },
});
