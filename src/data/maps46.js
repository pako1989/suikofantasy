// Mappe e campi di battaglia di «Pareggio». Hanno tutte un nome che finisce in Ot.
import { M, MAPS, ARENAS, arena } from './maps.js';
import '../art/props46.js';
const via = { chests: [], exits: [] }, ALB = ['pino', 'quercia', 'pino'];
Object.assign(MAPS, {
  aulaOt: { name: 'L\'aula del plastico', fuori: 'prato', theme: 'interno', env: 'interno', music: 'consiglio', chests: [], exits: [{ x: 10, y: 15, w: 3, h: 1, to: 'corteOt', tx: 13, ty: 14, dir: 'up' }], build: () => new M(23, 16, '#').rect(1, 3, 21, 12, 'w').rect(10, 14, 3, 2, 'w').put(['quadroOt', 5.4, 2.2, { id: 'quadro', nofoot: 1 }], ['finestraOt', 17.4, 2.2, { id: 'finestra', nofoot: 1 }], ['plasticoOt', 11, 8, { id: 'plastico' }], ['registroOt', 3, 6, { id: 'registro' }], ['schedarioOt', 8.4, 4, { id: 'compito' }], ['schedarioOt', 11, 4], ['schedarioOt', 13.4, 4], ['soldatiniOt', 19, 7.4, { id: 'soldatino' }], ['libreria', 20.4, 3.8], ['libreria', 2, 3.8], ['sgabello', 5, 12.4], ['sgabello', 8, 12.4], ['sgabello', 14, 12.4], ['sgabello', 17, 12.4], ['banderuolaOt', 5, 9.4, { id: 'banderuola' }], ['vaso', 1.4, 14], ['vaso', 21, 14]).out() },
  corteOt: { name: 'Il cortile dei piccioni', fuori: 'prato', theme: 'terra', env: 'mattina', music: 'villaggio', chests: [], exits: [{ x: 11, y: 18, w: 4, h: 2, to: 'aulaOt', tx: 11, ty: 13, dir: 'up' }], build: () => { const m = new M(26, 20, 'T'); m.rect(3, 4, 20, 13, '.').rect(11, 16, 4, 4, ',').path([[5, 11], [20, 11]], 2, ',').path([[13, 11], [13, 19]], 2, ',').forest(ALB, 46, .6, '.'); return m.put(['piccionaiaOt', 18, 9, { id: 'piccione' }], ['secchioOt', 9, 9.4, { id: 'secchio' }], ['staccionata', 7, 6], ['orto', 7, 14], ['pozzo', 13, 7.4], ['cassa', 20.6, 9.6], ['barile', 10.4, 9], ['cespuglio', 20, 14.4]).out(); } },
  guadoOt: { name: 'Sasso Alto', theme: 'terra', env: 'alba', music: 'brina', ...via, build: () => { const m = new M(28, 20, 'T'); m.rect(3, 4, 22, 13, '.').path([[4, 12], [24, 12]], 2, ',').rect(0, 8, 28, 2, '~').rect(11, 8, 3, 2, 'b').forest(ALB, 47, .6, '.'); return m.put(['mulinoOt', 17.4, 7], ['canneOt', 8.6, 7], ['canneOt', 6, 7], ['canneOt', 7, 10.4], ['roccia', 22.4, 13.6], ['sasso', 12, 14.8], ['sasso', 6.6, 15]).out(); } },
});
Object.assign(ARENAS, {
  corridoioOt: arena('interno', 'internoN', 'w', m => m.put(['schedarioOt', 4, 3.7], ['schedarioOt', 7, 3.7], ['quadroOt', 11.4, 2.6])),
  guadoOt: arena('terra', 'alba', '.', m => m.put(['canneOt', 3.6, 3.9], ['mulinoOt', 9.4, 3.6], ['canneOt', 13.4, 3.9]), ALB, '.'),
});
