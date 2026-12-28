// Mappe e campi di battaglia di «Dove finiscono i passi». Hanno tutte un nome che finisce in Rn.
import { M, MAPS, ARENAS, arena } from './maps.js';
import '../art/props42.js';
const N = ['pinoN', 'pinoN2'], bosco = (nome, env, semi, f) => ({ name: nome, fuori: 'neve', theme: 'neve', env, music: 'sogno', chests: [], exits: [], build: () => { const m = new M(28, 20, 'T'); m.rect(3, 4, 22, 13, 'n'); f(m); m.forest(N, semi, .6, 'n'); return m; } });
const fatta = (o, props) => ({ ...o, build: () => o.build().put(...props).out() });
Object.assign(MAPS, {
  selvaRn: fatta(bosco('Selva di Brina', 'brinaS', 42, () => {}), [['falo0', 12, 10], ['giaciglioRn', 9, 9, { id: 'giaciglioRn' }], ['ossoRn', 8, 11.6, { id: 'ossoRn' }], ['ceppoRn', 17, 12.6, { id: 'ceppoRn' }], ['piste0Rn', 21, 8, { id: 'pistaRn' }], ['rocciaN', 6, 6.4], ['cumulo', 20, 15], ['cumulo', 14, 5.6]]),
  raduraRn: fatta(bosco('La radura', 'neve', 43, () => {}), [['cumulo', 7, 7], ['rocciaN', 21, 7], ['cumulo', 19, 14.6], ['piste0Rn', 10, 13.6]]),
  sottoRn: { name: 'Sottobrina', fuori: 'neve', theme: 'neve', env: 'neve', music: 'villaggio', chests: [], exits: [], build: () => { const m = new M(34, 26, 'T'); m.rect(3, 4, 28, 18, 'n').path([[4, 14], [29, 14]], 2, '^').path([[17, 7], [17, 20]], 2, '^').forest(N, 44, .6, 'n');
    return m.put(['casa', 9, 8.4], ['casa2', 24, 8.4], ['casa3', 8, 20.4], ['casa2', 25, 20.4], ['pozzo', 17, 14.8], ['ramoRn', 12.6, 9.6, { id: 'ramoRn' }], ['stivaliRn', 24, 10.4, { id: 'stivaliRn', nofoot: 1 }], ['slittaRn', 11.6, 19.6, { id: 'slittaRn' }], ['piste0Rn', 28, 12, { id: 'pistaRn' }], ['lampioneV', 14, 12.4], ['lampioneV', 20.4, 17.4], ['cassa', 21, 8.6], ['cumulo', 5.4, 12], ['cumulo', 28, 17]).out(); } },
  casaRn: { name: 'Casa di Oddo', fuori: 'neve', theme: 'interno', env: 'internoN', music: 'ninna', chests: [], exits: [], build: () => new M(18, 14, '#').rect(1, 3, 16, 10, 'w').rect(7, 13, 3, 1, 'w').rect(5, 7, 7, 4, 'R').put(['stufaRn', 14, 4], ['madiaRn', 10.4, 4, { id: 'madia' }], ['tavolo40Mp', 7.4, 9], ['sgabello', 5, 8.6], ['sgabello', 5, 10], ['sgabello', 9.6, 10], ['scalaMp', 2.4, 4.6], ['cassa', 15.6, 11]).out() },
  notteRn: fatta(bosco('Il bosco, di notte', 'neveT', 45, () => {}), [['luceRn', 9, 6.4, { id: 'luceRn' }], ['calzaRn', 7.4, 11.6, { id: 'calzaRn' }], ['ventoRn', 18, 13, { id: 'ventoRn' }], ['piste0Rn', 21, 9, { id: 'pistaRn' }], ['rocciaN', 14, 6], ['cumulo', 12, 15.4]]),
  tanaRn: fatta(bosco('La roccia', 'neveT', 46, () => {}), [['rocciaTRn', 14, 8, { id: 'tana' }], ['cumulo', 6.4, 8], ['rocciaN', 21.6, 9], ['cumulo', 20, 15]]),
  dentroRn: { name: 'La tana', theme: 'roccia', env: 'cella', music: 'ninna', chests: [], exits: [], build: () => { const m = new M(16, 13, '#'); return m.blob(8, 7.4, 5.4, 3.6, 'f').put(['foglieRn', 8, 7.6], ['sasso', 4.4, 6], ['sasso', 11.8, 8.6]).out(); } },
  portaRn: { name: 'La Rocca, sulla porta', fuori: 'neve', theme: 'neve', env: 'neve', music: 'speranza', chests: [], exits: [], build: () => { const m = new M(24, 18, 'T'); m.rect(3, 4, 18, 11, 'n').path([[12, 7], [12, 15]], 2, '^').forest(N, 47, .6, 'n'); return m.put(['rocciaTRn', 12, 7, { id: 'porta' }], ['lampioneV', 8.6, 8], ['lampioneV', 15.4, 8], ['cumulo', 5.6, 12], ['cumulo', 18.4, 12.6]).out(); } },
});
Object.assign(ARENAS, {
  raduraRn: arena('neve', 'neve', 'n', m => m.put(['rocciaN', 3, 3.8], ['cumulo', 8, 3.8], ['cumulo', 12.8, 3.8]), N, 'n'),
  tanaRn: arena('neve', 'neveT', 'n', m => m.put(['rocciaTRn', 8, 3.8], ['cumulo', 2.6, 3.8], ['rocciaN', 13.4, 3.8]), N, 'n'),
});
