// Mappe e campi di battaglia de «La regina ha tre battute»: il palco, le quinte, il corridoio e il sotto. Hanno tutte un nome che finisce in Sp.
import { M, MAPS, ARENAS, arena } from './maps.js';
import '../art/props3.js';
import '../art/props26.js';
// Il palco visto dalla sala. Scena: che cosa c'è sopra, atto per atto
const sala = (name, scena) => ({ name, fuori: 'lastrico', theme: 'interno', env: 'teatro', music: 'teatro', build: () => {
  const m = new M(27, 20, '#'); m.rect(1, 3, 25, 16, 'w').rect(4, 4, 17, 7, 'R'); m.put(['fondaleSp', 12.4, 4.2, { nofoot: 1 }], ['quintaSp', 3, 7.4], ['quintaSp', 21, 7.4], ['ribaltaSp', 7, 11.2], ['ribaltaSp', 12.4, 11.2], ['ribaltaSp', 17.8, 11.2], ['bucaSp', 12.4, 12.2], ['palchettoSp', 24, 10.6], ...scena);
  for (const y of [14.4, 16.6, 18.4]) m.put(['poltrone', 5.4, y], ['poltrone', 9, y], ['poltrone', 15.8, y], ['poltrone', 19.4, y]); return m.out(); }, exits: [] });
Object.assign(MAPS, {
  corteSp: { name: 'Castel Montairone', theme: 'marmo', env: 'tramonto', music: 'sogno', build: () => { const m = new M(27, 20, 'm'); m.rect(0, 0, 27, 5, '#').rect(0, 0, 2, 20, '#').rect(25, 0, 2, 20, '#'); return m.put(['portoneSp', 13, 5], ['carroSp', 6, 11], ['abetoSp', 10, 9], ['torreSp', 4, 15], ['lampione', 18, 8], ['lampione', 8, 7], ['cassa', 11.4, 14], ['panca', 21, 11], ['vasoV', 17, 5.8], ['vasoV', 9, 5.8]).out(); }, exits: [] },
  attoUnoSp: sala('Atto primo', [['torreSp', 17.4, 6], ['abetoSp', 6, 6], ['abetoSp', 8, 5.4]]),
  attoDueSp: sala('Atto secondo', [['lettoSp', 9, 6.6], ['torreSp', 18.6, 6]]),
  attoTreSp: sala('Atto terzo', [['tronoSp', 12.4, 6]]),
  quinteSp: { name: 'Dietro le quinte', fuori: 'lastrico', theme: 'interno', env: 'internoN', music: 'villaggio', save: [22, 13.6], build: () => { const m = new M(27, 18, '#'); m.rect(1, 3, 25, 14, 'w').rect(0, 9, 1, 3, 'w').rect(26, 9, 1, 3, 'w'); return m.put(['tuonoSp', 4, 4.4, { id: 'tuonoSp' }], ['manticeSp', 7, 4.6, { id: 'fumoSp' }], ['locandineSp', 10.4, 3.2, { id: 'locandinaSp' }], ['trucco', 14, 4.2, { id: 'truccoSp' }], ['arganoSp', 18, 4.6, { id: 'lunaSp' }], ['spadeSp', 21.4, 4.4, { id: 'spadeSp' }], ['cavalloSp', 5, 13.6, { id: 'cavalloSp' }], ['bauleSp', 9.6, 14, { id: 'bauleSp' }], ['abetoSp', 2.4, 15.4, { id: 'abetiSp' }], ['abetoSp', 24.6, 6], ['leggioSp', 17.4, 13.4, { id: 'copioneSp' }], ['cassa', 13.4, 15.6], ['lanterna', 12, 4.2], ['lanterna', 24, 15.4]).out(); },
    exits: [{ x: 0, y: 9, w: 1, h: 3, to: 'corridoioSp', tx: 21, ty: 6, dir: 'left' }, { x: 26, y: 9, w: 1, h: 3, to: 'sottoSp', tx: 3, ty: 8, dir: 'right' }], chests: [['sp1', 24, 11.6, 'pozione', 2]] },
  corridoioSp: { name: 'Il corridoio dei ritratti', fuori: 'lastrico', theme: 'interno', env: 'internoN', music: 'memoria', build: () => { const m = new M(24, 11, '#'); m.rect(1, 3, 22, 7, 'w').rect(3, 5, 18, 3, 'R').rect(23, 5, 1, 3, 'w'); return m.put(['ritrattoSp', 12, 3.2, { id: 'ritrattoSp' }], ['candelabro', 9, 4.2], ['candelabro', 15, 4.2], ['vasoV', 4, 4.2], ['vasoV', 20, 4.2], ['finestraT', 6.4, 2.6, { nofoot: 1 }], ['finestraT', 17.6, 2.6, { nofoot: 1 }]).out(); }, exits: [{ x: 23, y: 5, w: 1, h: 3, to: 'quinteSp', tx: 2, ty: 10, dir: 'right' }], chests: [['sp2', 2, 8.4, 'guantoSp', 1]] },
  sottoSp: { name: 'Sotto il palco', fuori: 'grotta', theme: 'roccia', env: 'miniera', music: 'miniera', build: () => { const m = new M(27, 15, '#'); m.rect(1, 3, 25, 11, 'f').rect(0, 7, 1, 3, 'f'); return m.put(['trave', 6, 5], ['trave', 6, 11.4], ['trave', 13, 5], ['trave', 13, 11.4], ['scalaSp', 9.6, 4.6, { id: 'botolaSp' }], ['legnoSp', 17.6, 5.4, { id: 'legnoSp' }], ['gabbiaSp', 23, 6, { id: 'gabbiaSp' }], ['lanterna', 20.6, 9], ['cassa', 3, 12.6], ['cassa', 23.4, 12.4], ['sgabello', 11.2, 5.4]).out(); }, exits: [{ x: 0, y: 7, w: 1, h: 3, to: 'quinteSp', tx: 24, ty: 10, dir: 'left' }], chests: [['sp3', 24.4, 10, 'tisana', 2]] },
});
const quadro = (metti, env = 'teatro') => arena('interno', env, 'w', m => m.rect(2, 3, 12, 9, 'R').put(['fondaleSp', 8, 3.6, { nofoot: 1 }], ['ribaltaSp', 4.4, 12.2], ['ribaltaSp', 11, 12.2], ...metti));
Object.assign(ARENAS, {
  palcoSp: quadro([['torreSp', 13.4, 4.4], ['abetoSp', 2, 4.4]]), palco2Sp: quadro([['lunaSp', 12, 3.4], ['lettoSp', 3, 4.4]], 'internoN'), tronoSp: quadro([['tronoSp', 3, 4], ['abetoSp', 13.6, 4.4]]),
  sottoSp: arena('roccia', 'miniera', 'f', m => m.put(['trave', 3, 3.4], ['trave', 9, 3.4], ['gabbiaSp', 13, 3.8], ['lanterna', 6, 3.6])),
});
for (const k of ['palcoSp', 'palco2Sp', 'tronoSp']) ARENAS[k].fuori = 'grotta'; // dentro un teatro non si vede la città
