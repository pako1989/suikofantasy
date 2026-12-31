// Mappe di «Il primo nome». Hanno tutte un nome che finisce in Pn. Il cortile è quello di Forte Falco, qualche anno prima.
import { M, MAPS, ARENAS } from './maps.js';
import './maps6.js';
import '../art/props64.js';
const via = { chests: [], exits: [], doors: [] };
const forte = (env, music, metti) => ({ ...MAPS.forte, ...via, env, music, build: () => { const q = MAPS.forte.build(); return { ...q, props: [...q.props.filter(p => !['falo', 'cassa'].includes(p[3]?.id) && p[0] !== 'cartello' && p[0] !== 'statua'), ['statua', 17.5, 15.4, { id: 'statua' }], ...metti] }; } });
Object.assign(MAPS, {
  fortePn: forte('tramonto', 'forte', [['falo', 7, 22], ['registroPn', 13, 13, { id: 'registro' }], ['pagaPn', 11, 17.6, { id: 'paga' }], ['campanaPn', 22.4, 17.4, { id: 'campana' }]]),
  forteAPn: forte('alba', 'triste', [['falo', 7, 22], ['campanaPn', 22.4, 17.4], ['carroPn', 22.6, 20]]),
  casermaPn: { name: 'La caserma', fuori: 'prato', theme: 'interno', env: 'internoN', music: 'ninna', ...via, build: () => new M(22, 15, '#').rect(1, 3, 20, 11, 'w').put(['stufa', 10.6, 4], ['brandaPn', 7, 5.6, { id: 'branda' }], ['stivaliPn', 7, 7.8, { id: 'stivali' }], ['brandaMu', 3, 5.6], ['brandaMu', 3, 9], ['brandaMu', 3, 12], ['brandaMu', 15, 5.6], ['brandaMu', 18.6, 5.6], ['brandaMu', 18.6, 9], ['tavolaPn', 12, 10.6, { id: 'piatto' }], ['campanaPn', 18.4, 12.4, { id: 'campana' }], ['cassa', 6.6, 12.6]).out() },
  guardiaPn: { name: 'Il corpo di guardia', fuori: 'prato', theme: 'interno', env: 'internoN', music: 'memoria', ...via, build: () => new M(18, 14, '#').rect(1, 3, 16, 10, 'w').rect(8, 13, 2, 1, 'w').rect(6, 6, 6, 4, 'R').put(['stufa', 13.6, 4], ['scaffaPn', 4, 4], ['scaffaPn', 7.4, 4], ['vecchioPn', 2.8, 6.8, { id: 'vecchio1' }], ['vecchioPn', 2.8, 9, { id: 'vecchio2' }], ['vecchioPn', 2.8, 11.2, { id: 'vecchio3' }], ['barile', 15.6, 11.6], ['lanterna', 11.6, 12, { id: 'cancello' }]).out() },
  boscoPn: { name: 'Il bosco, sotto il forte', theme: 'terra', env: 'notte', music: 'triste', ...via, build: () => { const m = new M(28, 20, 'T'); m.blob(14, 10, 9, 5.6, '.').blob(14, 10, 4, 2, ',').forest(['pino', 'albero', 'albero2'], 64, .55, '.'); return m.put(['cespuglio', 7.6, 7.4], ['sasso', 20.4, 7.2], ['lanterna', 13.8, 12]).out(); } },
});
Object.assign(ARENAS, { boscoPn: { ...ARENAS.bosco, env: 'notte' } });
