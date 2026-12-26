// Sette giorni a Borgo Sale: aspetto di chi compare solo in quella storia.
import { LOOKS } from './looks.js';
import './looks10.js';
import './looks8.js';
Object.assign(LOOKS, {
  tore: { skin: '#f0c6a4', hair: '#4a3226', style: 'short', eye: '#4a7a5a', glasses: 1, coat: '#33588a', scarf: '#c8483e', trim: '#e0b84a', pants: '#3a3a48', boots: '#4a3328', weapon: 'bastone', tall: 1 },
  marisol: { skin: '#e0aa82', hair: '#2e2630', style: 'braid', hat: 'paglia', eye: '#4a8a6a', coat: '#ece6d8', scarf: '#3aa0a0', skirt: '#4a7a8a', trim: '#3aa0a0', weapon: 'lancia', fem: 1 },
  quirino: { ...LOOKS.ulisse, hood: '#2f6068', coat: '#2f6068', robe: '#264e56', scarf: '#c89a3a', weapon: 'martello' },
  ersiliaQ: { ...LOOKS.donna, hair: '#a8a09a', style: 'bun', glasses: 1, coat: '#c08a3a', skirt: '#6a4a3a', apron: '#f4eee0', old: 1 },
  baldoQ: { ...LOOKS.fuochista, hair: '#5a3a2a', beard: '#5a3a2a', hatc: '#3a6aa8', apron: '#2f6a78' },
  nestoreQ: { ...LOOKS.fuochista, hair: '#c4beb6', beard: '#c4beb6', hatc: '#b8863a', apron: '#a86a38', weapon: undefined },
  olimpiaQ: { ...LOOKS.mercante, hair: '#2c2430', coat: '#7a3458', skirt: '#4a2a42', trim: '#e8c468' },
  pepaQ: { ...LOOKS.bimba, hair: '#2e2630', coat: '#3f6aa8', skirt: '#2f4a7a', scarf: '#e8b83a' },
});
