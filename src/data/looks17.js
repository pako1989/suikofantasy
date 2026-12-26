// La banda dei fantasmi: aspetto di chi compare solo in quella storia.
import { LOOKS } from './looks.js';
Object.assign(LOOKS, {
  ademaro: { skin: '#f0d4bc', hair: '#c8b088', style: 'short', eye: '#7a8aa0', coat: '#2c2a34', tail: 1, trim: '#a8a8b4', scarf: '#2c2a34', pants: '#24222c', boots: '#1c1a20', weapon: 'bastone', wcol: '#ffe08a', tall: 4 },
  nilde: { skin: '#f4d0b0', hair: '#2c3a5a', style: 'ponytail', eye: '#4aa06a', coat: '#d09a34', trim: '#f4ecd4', skirt: '#5a3a4a', belt: '#7a4a2a', pants: '#4a3a44', boots: '#3a2a24', weapon: 'balestra', fem: 1 },
  pellegrino: { skin: '#e6c4a4', hair: '#7a6a5c', style: 'slick', baffi: '#7a6a5c', glasses: 1, eye: '#6a7a8a', coat: '#6a4c38', tail: 1, cravatta: '#3f7a5a', trim: '#c9a44e', shirt: '#f0e8d4', pants: '#4a3c34', boots: '#2c2220', weapon: 'libro', old: 1 },
  stralciR: { skin: '#ecd0b4', hair: '#a8402c', style: 'slick', glasses: 1, eye: '#5a5a6a', coat: '#4a3a6a', trim: '#d8b04a', pants: '#2c2638', boots: '#1c1820' },
  musettaR: { ...LOOKS.donna, hair: '#d8d4d0', style: 'bun', glasses: 1, coat: '#3f8a7a', scarf: '#f0e0b8', skirt: '#2f6a5e', wide: 1.15, old: 1 },
  fulvioR: { skin: '#e8ccb0', hair: '#34406a', style: 'ponytail', beard: '#34406a', eye: '#7a8ab0', coat: '#24222c', tail: 1, shirt: '#ffffff', cravatta: '#ffffff', trim: '#d8d8e4', pants: '#24222c', boots: '#141218' },
  giannettoR: { ...LOOKS.bimbo, hair: '#2c2628', coat: '#6a7ab0' },
  bombardaR: { skin: '#e0b08c', hair: '#d8d8dc', style: 'spiky', beard: '#d8d8dc', eye: '#6a4a34', coat: '#2f4a8a', pads: '#e0b84a', trim: '#e0b84a', pants: '#e8e0d0', boots: '#2a2226', wide: 1.15, old: 1 },
  almaR: { ...LOOKS.vedova, hair: '#8a4a34', coat: '#7a9ac0', scarf: '#a8c0dc', skirt: '#5a7aa0' },
  custodeR: { ...LOOKS.oste, hair: '#8a8a8a', beard: '#8a8a8a', coat: '#5a6a4a', apron: '#4a3a2c' },
});
