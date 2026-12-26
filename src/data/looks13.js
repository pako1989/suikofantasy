// Il Crepuscolo delle Corone: aspetto di chi compare solo in quella storia.
import { LOOKS } from './looks.js';
import './looks7.js';
Object.assign(LOOKS, {
  aethel: { skin: '#f0c09a', hair: '#7b4a2c', style: 'spiky', eye: '#3f9c8c', coat: '#2c4668', pads: '#a8aab8', trim: '#8a8c9c', pants: '#2a3040', boots: '#3a2a22', weapon: 'spada', tall: 2 },
  vespera: { skin: '#f8d6ba', hair: '#8fb8e8', style: 'long', eye: '#a05ad8', coat: '#4a2a4c', robe: '#34344e', cape: '#5c2e58', trim: '#d8ae4c', weapon: 'libro', wcol: '#5c2e58', fem: 1 },
  caspian: { skin: '#c98d62', hair: '#3a2a26', style: 'slick', baffi: '#2c2220', eye: '#6a4a2a', coat: '#8a4b2e', trim: '#c4b292', pants: '#4a3a30', boots: '#3a2a22', weapon: 'martello', wide: 1.2, tall: 2 },
  cancE: { ...LOOKS.maggiordomo, hair: '#d8d4d0', coat: '#3a3a42', trim: '#a89868', glasses: 1, old: 1, weapon: 'libro', wcol: '#3a3a42' },
  marE: { ...LOOKS.dragoK, helm: undefined, plume: undefined, hair: '#8a5030', style: 'spiky', beard: '#8a5030', coat: '#3a383e', pads: '#c9a44e', trim: '#e8c050', cape: '#1e4034', weapon: 'spada' },
  leoneE: { ...LOOKS.bimbo, hair: '#e8c878', eye: '#5a7ab8', coat: '#7a3040', trim: '#e8c050' },
  nellaE: { ...LOOKS.donna, hair: '#a66e46', style: 'bun', coat: '#5a7a8a', skirt: '#4a5a68', apron: '#eee8dc' },
  tobiaE: { ...LOOKS.nanni, coat: '#5a5a48', hair: '#c8c4bc', beard: '#c8c4bc', weapon: undefined, old: 1 },
  teclaE: { ...LOOKS.bimba, hair: '#4a3028', coat: '#c89a3a' },
  guardiaE: { ...LOOKS.imperiale, plume: '#7a7c88', coat: '#4a4a58' },
  predoneE: { ...LOOKS.bandito, coat: '#5a4a3a', hatc: '#7a5a3a' },
});
