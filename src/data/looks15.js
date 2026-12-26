// Il torneo delle lame spuntate: aspetto di chi compare solo in quella storia.
import { LOOKS } from './looks.js';
import './looks13.js';
import './looks10.js';
Object.assign(LOOKS, {
  bruna: { skin: '#c98f6a', hair: '#b0522c', style: 'bun', eye: '#7a4a2a', coat: '#4a7a52', apron: '#8a5a38', trim: '#e0b84a', pants: '#4a3a34', boots: '#3a2a22', weapon: 'spada', fem: 1 },
  osvaldo: { skin: '#e0b08c', hair: '#a8a4a4', style: 'slick', baffi: '#a8a4a4', eye: '#5a6a7a', coat: '#7a3a3c', trim: '#c9a44e', pads: '#c9a44e', pants: '#3a3440', boots: '#3a2a22', weapon: 'lancia', old: 1, tall: 2 },
  dodo: { skin: '#d8a078', hair: '#2e2624', style: 'short', eye: '#5a4a3a', coat: '#e6dcc4', scarf: '#c8883a', pants: '#5a4a3a', boots: '#4a3a2a', weapon: 'martello', wide: 1.3, tall: 4 },
  alaricoJ: { skin: '#f4d2b8', hair: '#c8d0dc', style: 'long', eye: '#4a6ab8', coat: '#f0ece4', cape: '#2f5a9a', pads: '#d8dce4', trim: '#e0c060', pants: '#3a4460', boots: '#5a4a3a', weapon: 'spada', tall: 1 },
  galeazzoJ: { ...LOOKS.nobile, mask: undefined, hair: '#2c2428', style: 'bald', baffi: '#2c2428', skin: '#e8bc98', coat: '#3a6a4a', trim: '#e8c050', cape: '#5a2a5a', wide: 1.15 },
  nardoJ: { ...LOOKS.oste, hair: '#9a9088', beard: '#9a9088', style: 'short', coat: '#6a6058', apron: '#7a4a2c', wide: 1, old: 1 },
  ippolitaJ: { skin: '#e8b894', hair: '#3a2a3a', style: 'bun', eye: '#3a8a8a', coat: '#2f7a80', robe: '#286068', trim: '#e8c868', gem: '#e8c868', fem: 1, tall: 1 },
  banditoreJ: { skin: '#f0c6a4', hair: '#b8602c', style: 'slick', baffi: '#b8602c', glasses: 1, coat: '#d8a83a', trim: '#b8384a', cravatta: '#b8384a', shirt: '#f4eee0', pants: '#5a3a4a', boots: '#3a2a22' },
  mutaJ: { ...LOOKS.maschera, hood: '#9a2f38', hair: '#9a2f38', coat: '#9a2f38', robe: '#7a2430', cape: '#7a2430' },
  gesuaJ: { ...LOOKS.nonna, hair: '#d8d4cc', style: 'bun', coat: '#9a2f38', cape: '#9a2f38', robe: '#7a2430', skirt: '#7a2430', old: 1, fem: 1 },
  tagliolaJ: { ...LOOKS.bandito, hair: '#c8a050', beard: undefined, coat: '#c86a2c', hatc: '#4a6a3a' },
  guardiaJ: { ...LOOKS.imperiale, plume: '#5a2a5a', coat: '#3a6a4a' },
  corteJ: { ...LOOKS.imperiale, plume: '#e8c050', coat: '#5a2a5a' },
  neroJ: { ...LOOKS.dragoK, plume: '#b8303a', coat: '#26242c', cape: '#5a1a24', tall: 4, wide: 1.2, weapon: 'spada' },
});
