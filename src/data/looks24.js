// Il mondo dopo, capitolo 5: persone nuove. Chi viene da un altro mondo somiglia a qualcuno, ma non del tutto.
import { LOOKS } from './looks.js';
import './looks22.js';
Object.assign(LOOKS, {
  brandoAp: { ...LOOKS.brando, hair: '#a8a8ac', beard: '#a8a8ac', coat: '#4a5a6e', apron: '#cfc4a8', belt: '#8a8f98', scar: undefined },
  nivesAp: { ...LOOKS.nives, hair: '#f2d995', coat: '#6a5a7a', collo: '#6a5a7a', skirt: '#3a3450', trim: '#c8b8d8', sash: '#d8c080' },
  lattaAp: { ...LOOKS.latta, coat: '#5a7a94', pads: '#8aa8c0', hair: '#8fa0b0' },
  fornaioAp: { skin: '#e8b48c', hair: '#d8d0c4', style: 'short', eye: '#6a4a2a', beard: '#d8d0c4', coat: '#8a4a36', apron: '#e8e0d0', pants: '#6a5a4c', boots: '#4a3a30', wide: 1.2, old: 1 },
  pescaAp: { skin: '#b87a54', hair: '#2a2e38', style: 'bun', eye: '#3a6a6a', coat: '#3f8a8a', trim: '#e8d8a8', skirt: '#2f5a62', pants: '#2f4a52', boots: '#3a2e28', fem: 1 },
  montAp: { skin: '#d8a078', hair: '#c86a34', style: 'short', eye: '#4a7a5a', beard: '#c86a34', coat: '#5a6a44', trim: '#e8dcc0', pants: '#5a4a3a', boots: '#3a2a22', wide: 1.2, tall: 3 },
  vegliaAp: { skin: '#eccab0', hair: '#7a7068', style: 'short', eye: '#6a7a8a', coat: '#7a7c5a', trim: '#a8a47a', pants: '#54563f', boots: '#33302a' },
  maestraAp: { skin: '#f0cdb4', hair: '#5a342a', style: 'bun', eye: '#4a3424', glasses: 1, coat: '#c8a03c', trim: '#7a3a4a', skirt: '#7a3a4a', pants: '#54303c', boots: '#3a2428', fem: 1 },
  gomitoloAp: { skin: '#f0d4bc', hair: '#e8e4ea', style: 'bun', eye: '#6a6a8a', coat: '#8a3448', trim: '#f0d8d8', skirt: '#6a3a4a', scarf: '#e8a8b0', pants: '#4a3038', boots: '#3a2a2c', fem: 1, old: 1 },
});
