// Il mostro di Nives: aspetto di chi compare solo in quella storia.
import { LOOKS } from './looks.js';
Object.assign(LOOKS, {
  nivesG: { ...LOOKS.nives, coat: '#7fae9c', trim: '#f4efe4', skirt: '#4a5a6c', sash: '#f4efe4', apron: '#f4efe4' },
  ivo: { skin: '#f0c8a4', hair: '#3a2c30', style: 'short', eye: '#6a8a4a', coat: '#8c2f38', scarf: '#e0d4b8', cape: '#a83a40', trim: '#c9a44e', pants: '#4a4038', boots: '#3a2a22', weapon: 'lancia', tall: 1 },
  cencia: { ...LOOKS.bimba, hair: '#a8482c', eye: '#5a7a4a', coat: '#5a6f9a', skirt: '#4a4a5a', scarf: undefined, weapon: 'bastone', wcol: '#c9a878' },
  bettaY: { ...LOOKS.nonna, hair: '#e4e0da', coat: '#4a6a9a', skirt: '#3a4a6a', old: 1 },
  ottoneY: { ...LOOKS.nobile, mask: undefined, hair: '#5a4a40', style: 'slick', baffi: '#5a4a40', beard: undefined, coat: '#3f5a4a', cape: undefined, trim: '#d8b04a', wide: 1.1 },
  nunzioY: { ...LOOKS.oste, hair: '#e8e0d0', coat: '#c8bca8', apron: '#f4eee0' },
  sildaY: { ...LOOKS.donna, hair: '#6a4a38', coat: '#8a5a7a', skirt: '#5a4460' },
  zenoY: { ...LOOKS.contadino, hat: undefined, hair: '#8a8078', beard: '#8a8078', coat: '#7a4a52', old: 1 },
  meoY: { ...LOOKS.bimbo, hair: '#7a5a44', coat: '#c98a3a' },
  roccoY: { ...LOOKS.bandito, hair: '#2a2428', beard: '#2a2428', coat: '#5a4636', cape: '#8a7a68', pads: '#8a7a68', wide: 1.25, tall: 2 },
  lupaioY: { ...LOOKS.bandito, coat: '#6a6058', pads: '#8a7a68', hatc: '#4a4a52' },
});
