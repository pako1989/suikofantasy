// Il primo rintocco: mappe e arene. Ponteluce com'era la prima volta, con la torre bianca accanto al ponte.
import { S } from '../state.js';
import { M, MAPS, ARENAS, arena, largo, muro } from './maps.js';
import { innevata } from './maps6.js';
import './maps5.js';
const MAI = 'mai', chiusa = (e, no) => ({ ...e, need: MAI, no });
const sala = (m, cx, cy, rx, ry, c = 'r') => { for (let y = 0; y < m.h; y++) for (let x = 0; x < m.w; x++) if (((x - cx) / rx) ** 2 + ((y - cy) / ry) ** 2 <= 1) m.set(x, y, c); return m; };
// La torre al posto del mulino, il mulino in fondo al paese, e nessuna lapide: ancora non servono
const paese = () => { const o = MAPS.ponteluce.build(); o.props = o.props.filter(p => p[0] !== 'lapide').map(p => p[0] === 'mulino' ? ['torreB', 32.5, 12, { id: 'torre' }] : p[0] === 'casa2' && p[1] > 40 ? ['mulino', p[1], p[2]] : p); return S.flags.verde ? o : innevata(o); };
Object.assign(MAPS, {
  ponteU: { name: 'Ponteluce', get theme() { return S.flags.verde ? 'terra' : 'neve'; }, env: 'neve', music: 'villaggio', build: paese,
    exits: [chiusa(MAPS.ponteluce.exits[0], 'Il bosco finisce in altri paesi. Il mio è questo.'), chiusa(MAPS.ponteluce.exits[1], 'La miniera è dei minatori. E del buio.')],
    doors: [{ x: 14, y: 7, act: 'locandaU' }, { x: 32.5, y: 12, act: 'torreU' }, { x: 37.6, y: 8, act: 'casaU' }], chests: [['u1', 45.4, 28.8, 'pozione', 3], ['u2', 23, 5, 'guantiU', 1]], foes: [['lupiU1', 34.6, 18.4], ['lupiU2', 38.6, 18.6]], save: [18.4, 11.4] },
  locandaU: { name: 'Locanda del Ponte Storto', fuori: 'prato', theme: 'interno', env: 'interno', music: 'villaggio', build: () => MAPS.locanda.build(), exits: [{ ...MAPS.locanda.exits[0], to: 'ponteU' }] },
  casaU: { name: 'La casa vicino al mulino', fuori: 'prato', theme: 'interno', env: 'casaM', music: 'ninna', build: () => MAPS.casaP.build(), exits: [{ ...MAPS.casaP.exits[0], to: 'ponteU' }], chests: [['u3', 15, 7.4, 'grembiuleU', 1]], save: [13, 9.6] },
  torreU: { name: 'La torre bianca', fuori: 'vuoto', theme: 'avorio', env: 'scala', music: 'scala', build: () => {
    const m = new M(28, 62, ' '), T = 'S'; sala(m, 14, 55, 8.6, 5).rect(13, 59, 3, 3, T).rect(13, 44, 3, 7, T); sala(m, 14, 40, 9, 5); m.rect(4, 39, 4, 2, T); sala(m, 3, 39.5, 3, 2.8).rect(13, 30, 3, 6, T); sala(m, 14, 24, 11.6, 7); sala(m, 14, 8, 8, 4.6).rect(13, 12, 3, 6, T).rect(13, 0, 3, 5, T);
    m.put(['fuso', 8, 54], ['fuso', 20.6, 54], ['rocchetto', 9, 58], ['agoP', 7, 38], ['agoP', 21, 38], ['rocchetto', 20, 43], ['pilastro', 9, 22.4], ['pilastro', 19.4, 22.4], ['pilastroR', 9, 27], ['pilastro', 19.4, 27], ['pilastro', 14, 24.8], ['fuso', 7.4, 8], ['fuso', 20.8, 8]);
    for (const [k, x, y] of [['filoO', 5, 48], ['filoR', 22, 48], ['filoO', 21, 33], ['filoO', 7, 32], ['filoR', 3, 35], ['filoO', 24, 14], ['filoR', 4, 13], ['filoO', 7, 3], ['filoO', 21, 3]]) m.put([k, x, y, { nofoot: 1 }]); if (S.flags.m_scala) m.rect(14, 46, 2, 2, ' '); return m.out(); },
    exits: [{ x: 13, y: 61, w: 3, h: 1, to: 'ponteU', tx: 32.5, ty: 13.8, dir: 'down' }], chests: [['ut1', 2.4, 39.6, 'ditaleU', 1], ['ut2', 20, 57, 'pozione', 2], ['ut3', 24, 24, 'tisana', 2]], save: [9.6, 51.6] },
  telaioU: { name: 'Il cuore della torre', fuori: 'fili', theme: 'avorio', env: 'telaio', music: 'sogno', build: () => MAPS.telaio.build(), exits: [] },
  vettaU: { name: 'La cima', fuori: 'vuoto', theme: 'avorio', env: 'vetta', music: 'sogno', build: () => MAPS.vetta.build(), exits: [] },
});
const NEVE = ['pinoN', 'pinoN2', 'pinoN3', 'pinoN', 'seccoN'];
Object.assign(ARENAS, {
  torreU: { ...ARENAS.scala }, telaioU: { ...ARENAS.telaio }, vettaU: { ...ARENAS.vetta },
  mulinoU: arena('neve', 'neve', 'n', m => m.blob(8, 7, 6, 3, '^').put(['mulino', 4, 3], ['staccionata', 9, 3.4], ['staccionata', 10.1, 3.4], ['staccionata', 11.2, 3.4], ['fieno', 13, 4], ['cumulo', 2.4, 10.8]), NEVE, 'n'),
  stradaU: largo(13, 'neve', 'grigio', 'n', m => m.blob(10, 7, 8, 3, '^').put(['casa', 4.4, 3, { burn: 1 }], ['torreB', 14, 3], ['macerie', 9.8, 3.6], ...muro('cassa', [[5, 1], [5, 4], [8, 0], [8, 5]])), NEVE, 'n'),
  guerraU: arena('neve', 'grigio', 'n', m => m.blob(8, 7, 6, 3, '^').put(['casa', 4.4, 3, { burn: 1 }], ['torreB', 11, 3], ['barricata', 2.4, 11], ['barricata', 13, 11], ['macerie', 7.8, 3.6]), NEVE, 'n'),
});
