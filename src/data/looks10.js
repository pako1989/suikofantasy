// Rotta Malanotte: aspetto di chi compare solo in quella storia. Si aggiunge a looks.js.
import { LOOKS } from './looks.js';
Object.assign(LOOKS, {
  bice: { skin: '#d8a27c', hair: '#8a5a4a', style: 'bun', ribbon: '#e0b04a', eye: '#5a6a4a', glasses: 1, coat: '#6a3a40', trim: '#e0b04a', shirt: '#efe2c8', scarf: '#d8c49a', belt: '#5a3a2a', pants: '#3a3440', boots: '#2c2228', glove: '#5a3a2a', wide: 1.14, tall: 1, weapon: 'lancia', wcol: '#b8c0cc', fem: 1, blush: 0 },
  gegio: { skin: '#e8b48c', hair: '#d09a4a', style: 'spiky', eye: '#4a8ab0', goggles: 1, coat: '#c87a3a', trim: '#f0dca8', shirt: '#f0e6d0', scarf: '#4a8ab0', belt: '#5a3a2a', pants: '#4a4a5a', boots: '#4a3328', weapon: 'spada' },
  livia: { skin: '#f4d0b2', hair: '#3a2c48', style: 'braid', ribbon: '#e8c468', eye: '#3f9a86', coat: '#3f7a62', skirt: '#355a5a', shirt: '#f4eee0', cape: '#e6dcc6', trim: '#e8c468', collo: '#f4eee0', boots: '#5a3a2a', weapon: 'libro', wcol: '#3f7a8a', fem: 1 },
  tarcisio: { skin: '#e6b08c', hair: '#4a3028', style: 'short', hat: 'cuoco', baffi: '#4a3028', eye: '#5a4a3a', coat: '#8a4a3a', apron: '#efe6d4', scarf: '#c8433a', pants: '#4a4048', boots: '#3a2a22', wide: 1.38 },
  nanni: { skin: '#b88a6a', hair: '#8a8078', style: 'bald', beard: '#8a8078', eye: '#4a5a6a', coat: '#4a4650', apron: '#5a3a2a', scarf: '#8a5a3a', glove: '#5a3a2a', pants: '#3a3440', boots: '#2a2228', old: 1, wide: 1.2, tall: 2 },
  greta: { skin: '#f6dcc8', hair: '#e8d8b0', style: 'bun', ribbon: '#8a2434', hat: 'ufficiale', hatc: '#8a2434', eye: '#5a8ac0', coat: '#8a2434', tail: 1, trim: '#d8a640', shirt: '#f4f4f4', belt: '#2c2430', pants: '#2c2836', boots: '#1c1a22', glove: '#f4f4f4', weapon: 'spada', fem: 1 },
  sassi: { skin: '#eebe9c', hair: '#6a3a28', style: 'slick', baffi: '#6a3a28', eye: '#6a5a3a', coat: '#2f5f9a', tail: 1, trim: '#e8c468', shirt: '#ffffff', cravatta: '#f0dca8', pads: '#e8c468', sash: '#e8c468', pants: '#e8e0d0', boots: '#3a2a22', glove: '#ffffff', wide: 1.22, weapon: 'balestra', wcol: '#e8c468' },
  dogK: { ...LOOKS.imperiale, helm: '#4a4450', plume: '#8a2434', coat: '#8a2434', sash: '#f4f4f4', weapon: 'lancia' },
  dogV: { ...LOOKS.soldato, plume: '#e8c468', coat: '#2f5f9a', sash: '#e8c468', weapon: 'spada' },
  zefira: { skin: '#9a6248', hair: '#2c2030', style: 'longwild', hat: 'fascia', hatc: '#e0a83a', eye: '#d8a03a', coat: '#7a3a7a', robe: '#5a2c62', sash: '#e0a83a', trim: '#f0c860', cape: '#d86a4a', gem: '#5ae0d0', weapon: 'bastone', wcol: '#f0c860', fem: 1 },
  ulisse: { skin: '#d09a78', hair: '#e8e4dc', style: 'hood', hood: '#d8a83a', beard: '#e8e4dc', eye: '#5a8aa8', coat: '#d8a83a', robe: '#b8882a', scarf: '#4a5a7a', belt: '#5a3a2a', boots: '#3a3440', old: 1 },
  marfa: { skin: '#e2b698', hair: '#dcd6d0', style: 'bun', ribbon: '#b8433a', eye: '#4a6a8a', coat: '#5a4a6a', skirt: '#4a3a4a', scarf: '#c86a4a', apron: '#d8ccb8', old: 1, fem: 1 },
  carmela: { ...LOOKS.donna, skin: '#f0c4a0', hair: '#7a3a2a', style: 'bob', ribbon: '#f0a0a8', coat: '#c85a6a', apron: '#f4eee0', skirt: '#6a4a5a', eye: '#6a9a4a', fem: 1 },
});
