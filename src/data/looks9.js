// Il primo rintocco: aspetto di chi compare in quella storia. Si aggiunge a looks.js. ATTENZIONE: racconta il finale del gioco.
import { LOOKS } from './looks.js';
import './looks5.js';
const { aren, nives, brando, ione, arenP, imperiale, balestriere } = LOOKS;
Object.assign(LOOKS, {
  arenG: { ...aren, coat: '#6a7a58', trim: '#c9a44e', scarf: null, tail: 0, belt: '#8a6a4a', weapon: 'chiave' },
  nivesU: { ...nives, style: 'short', coat: '#7d9a8c', skirt: '#5a4a5a', trim: '#e9e4da', sash: '#c97a3a' },
  nivesP: { ...nives, style: 'bun', coat: '#5a7a72', skirt: '#3f4a5a', trim: '#e9e4da', glasses: 1 },
  brandoU: { ...brando, beard: null, style: 'spiky', coat: '#a8553a', scar: 0, wide: 1.24 },
  brandoP: { ...brando, hair: '#8a8086', beard: '#9a9298', coat: '#6a4a3e', apron: '#c9b88a' },
  ioneT: { ...ione, belt: null, trim: '#e8e2f4', robe: '#e8e4f6', gem: null, wcol: '#ffe9a8' },
  ioneP: { ...ione, style: 'braid', ribbon: '#c8433a', coat: '#c9a8b8', robe: null, skirt: '#7a6a92', apron: '#f4f0e8', trim: '#f4e8d8', gem: null, wcol: '#ffe9a8' },
  ilariaN: { ...LOOKS.ilariaB, style: 'bob', scarf: null, tall: -2 }, // a un anno
  fanteR: { ...imperiale, helm: '#8a5a52', plume: '#d8483a', coat: '#a8323a', pads: '#6a4a48' },
  fanteV: { ...imperiale, helm: '#5a7262', plume: '#8ac06a', coat: '#3a7a4e', pads: '#48584c' },
  tiroR: { ...balestriere, coat: '#a8323a' }, tiroV: { ...balestriere, coat: '#3a7a4e' },
  capR: { ...arenP, skin: '#e2b08a', hair: '#4a2a24', beard: null, style: 'slick', coat: '#b8323a', trim: '#e0b84a', scarf: null, cape: '#7a1f28', pads: '#6a5a5a', weapon: 'spada', scar: 1, blush: 0 },
  capV: { ...arenP, skin: '#caa07e', hair: '#c9a05a', beard: '#c9a05a', style: 'short', coat: '#3a7a4e', trim: '#e0b84a', scarf: null, cape: '#1f4a30', pads: '#5a625a', weapon: 'lancia', blush: 0 },
});
