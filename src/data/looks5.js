// Capitolo 5: aspetto di chi compare solo qui. Si aggiunge a looks.js.
import { LOOKS } from './looks.js';
const A = LOOKS.aren;
Object.assign(LOOKS, {
  arenU: { ...A, hair: '#e4e2e6', style: 'longwild', beard: '#d8d6dc', eye: '#3f9c8c', coat: '#2a2638', trim: '#b8a878', scarf: undefined, pants: '#2c2836', boots: '#231f2a', old: 1, tall: 2, blush: 0 },
  arenP: { ...A, style: 'short', beard: '#6b4a2c', coat: '#6a7a58', trim: '#c9a44e', scarf: '#c8433a', tall: 2, belt: '#8a6a4a', weapon: 'chiave' }, // il primo mondo
  arenK: { ...A, coat: '#8f2f3a', trim: '#e6c46a', pads: '#c9a44e', pants: '#2c2836' }, arenV: { ...A, style: 'slick', coat: '#2f6a4a', trim: '#e8d8a0', hat: 'fascia', hatc: '#2f8a5a' }, arenM: { ...A, coat: '#a08a5a', trim: '#6b4a32', hat: 'paglia', pants: '#5a4a3a' },
  ilariaB: { skin: '#ecc2a0', hair: '#7f93b8', style: 'braid', eye: '#a05ad8', coat: '#d8a0b0', skirt: '#8a6a9a', scarf: '#c8433a', trim: '#f4e8d8', ribbon: '#c8433a', child: 1, fem: 1 },
  vuoto: { skin: '#e8e4dc', hair: '#d8d4cc', style: 'hood', hood: '#ded8cc', mask: '#f8f5ee', nohair: 1, coat: '#e2dccf', robe: '#d0c8b8', trim: '#d8b45a', weapon: 'lancia', wcol: '#ffe9a8', blush: 0 },
  gualtiero: { ...(LOOKS.oste || A) },
});
