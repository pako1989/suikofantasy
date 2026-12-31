// Mappe di «Fermi così». Hanno tutte un nome che finisce in Ps; quelle con la L sono dentro le lastre.
import { M, MAPS } from './maps.js';
import { ENVS } from './envs.js';
import '../art/props66.js';
import '../art/props48.js';
const N = ['pinoN', 'pinoN2'], via = { chests: [], exits: [] };
// Dentro una lastra tutto è color seppia, e non si muove neanche la neve
ENVS.lastraPs = { amb: [.5, .48, .46], sun: [.6, .54, .42], shadow: .34, fog: [.78, .72, .6, .16], parts: 'polvere', grade: [1.05, 1, .9], sepia: .8, bloom: .6, vig: 1.1 };
ENVS.lastraNPs = { amb: [.34, .31, .29], sun: [.16, .13, .1], fog: [.4, .34, .26, .12], parts: 'polvere', grade: [1.05, 1, .9], sepia: .72, bloom: .9, vig: 1.15 };
const paese = (name, env, music) => ({ name, fuori: 'neve', theme: 'neve', env, music, ...via, build: () => { const m = new M(34, 26, 'T'); m.rect(3, 4, 28, 18, 'n').path([[17, 7], [17, 21]], 3, 's').path([[5, 15], [28, 15]], 2, 's').forest(N, 66, .55, 'n'); return m.put(['studioFPs', 17, 8.4, { id: 'studio' }], ['vetrinaPs', 21, 9.4, { id: 'vetrina' }], ['casaK2', 26, 11.4], ['finestraCPs', 24.4, 13, { id: 'cappello' }], ['scalinoPs', 27.6, 13, { id: 'scalino' }], ['casaK', 7.4, 11.4], ['lapidePs', 11.4, 11.6, { id: 'lapide' }], ['pancaPs', 12, 18.4, { id: 'panca' }], ['legnaMu', 29.4, 16.4], ['lampione', 14.6, 13], ['barile', 4.6, 13], ['cumulo', 23, 19], ['cumulo', 6, 18]).out(); } });
const studio = env => ({ name: 'Lo studio di Cosima', fuori: 'neve', theme: 'interno', env, music: 'memoria', ...via, build: () => new M(18, 14, '#').rect(1, 3, 16, 10, 'w').rect(6, 7, 6, 4, 'R').put(['scatolePs', 3, 4.6], ['scatolePs', 5.2, 4.6], ['stampePs', 9.4, 2.6, { nofoot: 1 }], ['lampadaPs', 13.6, 5.4, { id: 'lampada' }], ['macchinaPs', 15.8, 7, { id: 'macchina' }], ['stufaDb', 2.8, 10], ['cassa', 15.6, 11.4]).out() });
const vetta = (metti, seed) => () => { const m = new M(26, 24, 'T'); m.rect(3, 4, 20, 15, 'n').forest(N, seed, .55, 'n'); return m.put(...metti).out(); };
const rifugio = { name: 'Il rifugio, il sesto giorno', fuori: 'neve', theme: 'interno', env: 'lastraNPs', music: 'triste', ...via, build: () => new M(20, 15, '#').rect(1, 3, 18, 11, 'w').put(['brandaPs', 5, 7, { id: 'branda' }], ['brandaPs', 9, 5.4], ['fagioliPs', 13.6, 8.4], ['stufaDb', 11.6, 4.4], ['brandaPs', 16.8, 5.4], ['cassa', 17.6, 12.4], ['macchinaPs', 10, 12.4, { id: 'macchina' }]).out() };
Object.assign(MAPS, {
  paesePs: paese('Sassalbo', 'neve', 'villaggio'), paese2Ps: paese('Sassalbo', 'grigio', 'villaggio'),
  studioPs: studio('interno'), studioNPs: studio('internoN'),
  partenzaLPs: { name: 'La partenza', fuori: 'neve', theme: 'neve', env: 'lastraPs', music: 'memoria', ...via, build: vetta([['casaK', 6.6, 7.4], ['slittaPs', 14.4, 10.4], ['lampione', 19.6, 8], ['macchinaPs', 12, 14.6, { id: 'macchina' }]], 67) },
  rifugioLPs: rifugio, rifugioNPs: { ...rifugio, name: 'Il rifugio, la decima notte' },
  posaLPs: { name: 'In posa', fuori: 'neve', theme: 'neve', env: 'lastraPs', music: 'triste', ...via, build: vetta([['rifugioPs', 12.4, 7.4], ['cumulo', 5, 9], ['cumulo', 20, 9], ['macchinaPs', 12.4, 14.6, { id: 'macchina' }]], 68) },
  cortilePs: { name: 'Davanti alla casa di Adalgisa', fuori: 'neve', theme: 'neve', env: 'mattina', music: 'speranza', ...via, build: vetta([['casaK2', 12.4, 7], ['scalinoPs', 14.4, 8.4, { id: 'scalino' }], ['legnaMu', 17.4, 8], ['tavolaPs', 7.6, 13.6], ['cumulo', 20, 12]], 69) },
});
