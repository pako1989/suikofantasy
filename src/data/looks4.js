// Capitolo 4: aspetto dei nuovi personaggi. Si aggiunge a looks.js.
import { LOOKS } from './looks.js';
const corvo = { skin: '#dcb394', coat: '#2b2a3a', cape: '#1e1d2b', trim: '#5a5f7a', shirt: '#c8c4d0', pants: '#24232f', boots: '#1c1b26', belt: '#8a7a5a', glove: '#3a3848', weapon: 'pugnali', wcol: '#b8c4e0', blush: 0 };
Object.assign(LOOKS, {
  vera: { skin: '#f2cdb0', hair: '#7fa08a', style: 'bun', eye: '#4a7f9a', coat: '#f0efe8', tail: 1, robe: '#dcdcd8', shirt: '#8a4f6a', trim: '#6fb8c8', belt: '#8a6a4a', glasses: 1, gem: '#8df0ff', weapon: 'bastone', wcol: '#a6f0ff', fem: 1 },
  oreste: { skin: '#dcae8c', hair: '#e6e2dc', style: 'slick', baffi: '#e6e2dc', beard: '#e6e2dc', eye: '#5a8ab0', coat: '#7d8aa2', pads: '#b4bccb', cape: '#2f5a4a', trim: '#d8b45a', pants: '#4a5064', boots: '#5a6070', glove: '#b4bccb', wide: 1.18, tall: 3, weapon: 'spada', wcol: '#eef2ff', old: 1, blush: 0 },
  corvo: { ...corvo, hair: '#2b2a3a', style: 'hood', hood: '#23222f', mask: '#d8d2c4', becco: '#b8a47c', nohair: 1 },
  corvoS: { ...corvo, hair: '#7a6654', style: 'short', eye: '#7a7a6a' }, // Corvo senza maschera
  commissario: { skin: '#edc6a8', hair: '#5a4a44', style: 'slick', baffi: '#5a4a44', hat: 'ufficiale', hatc: '#6a5a78', eye: '#5a5a4a', coat: '#6a5a78', trim: '#e6d08a', glasses: 1, pants: '#3a3448', wide: 1.15, blush: 0 },
  recluta: { skin: '#e2b08a', hair: '#5a4030', style: 'helmet', helm: '#8a909e', plume: '#c8485a', coat: '#7d2b34', pads: '#7a7684', pants: '#2c2836', weapon: 'lancia', eye: '#3a3a4a' },
  recluta2: { skin: '#cf9870', hair: '#4a3428', style: 'helmet', helm: '#b8a05a', plume: '#2f8a5a', coat: '#2f6a4a', pads: '#b8a05a', pants: '#3a3a34', weapon: 'balestra', eye: '#3a3a4a' },
  assistente: { skin: '#e8bd98', hair: '#c98a4a', style: 'short', eye: '#5a7a5a', coat: '#d8dcdc', trim: '#8ab0b8', pants: '#4a5064', glasses: 1, scarf: '#6fb8c8' },
  pastora: { skin: '#cf9a74', hair: '#8a4a34', style: 'braid', hat: 'paglia', eye: '#4a7a4a', coat: '#8a9a5a', skirt: '#6a5244', scarf: '#d8b45a', fem: 1, weapon: 'lancia' },
  vetroso: { skin: '#bfeaf4', hair: '#8fd4ea', style: 'longwild', mask: '#e8fbff', coat: '#74b8d8', robe: '#5a9cc4', trim: '#e8fbff', cape: '#4a84b0', weapon: 'spada', wcol: '#d8f8ff' },
});
