// Il colpo di Zaira: aspetto di chi compare solo in quella storia. Si aggiunge a looks.js.
import { LOOKS } from './looks.js';
import './looks3.js';
import './looks4.js';
Object.assign(LOOKS, {
  // la banda
  ortensia: { skin: '#edc8ac', hair: '#cfc6d6', style: 'bun', ribbon: '#b8324a', eye: '#5a6a9a', coat: '#6a2f52', robe: '#54264a', cape: '#8c2f48', trim: '#e6c46a', glasses: 1, old: 1, fem: 1, weapon: 'bastone', wcol: '#e8c050', gem: '#e85a6a' },
  nino: { skin: '#c98f66', hair: '#2c2422', style: 'short', hat: 'paglia', eye: '#4a3a2a', coat: '#f0eade', shirt: '#b8485a', sash: '#b8485a', scarf: '#c2485a', pants: '#2f3b58', boots: '#3a2a22', wide: 1.3, tall: 3, weapon: 'lancia', wcol: '#c98f45' },
  pia: { skin: '#f0c49c', hair: '#e06a3a', style: 'bob', eye: '#3f8f9a', coat: '#4a4f6a', apron: '#7a4a34', trim: '#ffb03a', goggles: 1, pants: '#3a3448', boots: '#4a3328', glove: '#6b4a32', weapon: 'bastone', wcol: '#ff8a3a', fem: 1 },
  anselmo: { skin: '#f0cfb2', hair: '#5a4a3a', style: 'slick', eye: '#5a7a5a', coat: '#5a6a5e', shirt: '#f4f0e4', collo: '#f4f0e4', trim: '#c9b88a', pants: '#3c4038', boots: '#3a2e26', glasses: 1, weapon: 'libro', wcol: '#7a3a34' },
  // la Gilda e il Monte
  fermo: { skin: '#cdbcb0', hair: '#1f1c26', style: 'slick', eye: '#8a94a8', coat: '#23222e', tail: 1, trim: '#8a94a8', shirt: '#dcdce4', scarf: '#1a1922', pants: '#1f1e28', boots: '#17161e', glove: '#dcdce4', tall: 4, weapon: 'pugnali', blush: 0 },
  clelia: { skin: '#f0d0b4', hair: '#ece6de', style: 'bun', ribbon: '#3f6f5a', eye: '#4a7a5a', coat: '#3f6f5a', robe: '#325a4a', cape: '#e6dcc4', trim: '#e8c050', gem: '#7affb0', glasses: 1, old: 1, fem: 1, weapon: 'libro', wcol: '#3f6f5a' },
  gildano: { ...LOOKS.bandito, hatc: '#3f6f5a', coat: '#3f4a48', pants: '#2e302e', beard: undefined, baffi: '#2c2422' },
  gildana: { ...LOOKS.bandito, hair: '#6a3a2a', style: 'ponytail', hat: undefined, coat: '#3f5a50', pants: '#2e302e', beard: undefined, fem: 1, eye: '#5a7a4a' },
  guardiaZ: { ...LOOKS.mercenario, helm: '#8a94a8', plume: '#c9a44e', coat: '#5a3a52', pads: '#8a94a8' },
  contabile: { ...LOOKS.assistente, coat: '#4a3a4a', trim: '#c9a44e', hair: '#2f2a30', scarf: undefined, collo: '#f4f0e4', weapon: 'libro', wcol: '#4a3a4a' },
  esattoreL: { ...LOOKS.gabelliere }, maggiordomo: { ...LOOKS.valletto, hair: '#c8c4cc', coat: '#2f2f42', weapon: undefined, old: 1 },
  // gente di Altariva
  conteZ: { ...LOOKS.anziano, beard: '#dcd8d0', coat: '#5a4a6a', robe: '#4a3c58', trim: '#b8a878', scarf: '#9a8a6a' },
  geremia: { ...LOOKS.oste, hair: '#e6e0d4', beard: '#ece8de', coat: '#e8dcc0', apron: '#fbf6ea', old: 1, wide: 1.2 },
  vanni: { ...LOOKS.nobile, mask: undefined, hair: '#c98a3a', style: 'longwild', eye: '#4a7ab8', coat: '#2f4f8a', trim: '#f0dca0', shirt: '#ffffff', cape: '#a83a4a' },
  nonna: { ...LOOKS.donna, hair: '#d8d4d0', style: 'bun', coat: '#7a6a8a', skirt: '#4a4458', old: 1 },
});
