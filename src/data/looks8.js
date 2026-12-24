// L'ultimo treno per il Nord: aspetto di chi compare solo in quella storia. Si aggiunge a looks.js.
import { LOOKS } from './looks.js';
Object.assign(LOOKS, {
  emma: { skin: '#f4cbaa', hair: '#b5602f', style: 'bob', hat: 'ufficiale', hatc: '#2f4a6a', eye: '#4f8a5a', coat: '#2f4a6a', trim: '#e0b84a', shirt: '#f4eee0', cravatta: '#b8323e', pants: '#2b2c3e', boots: '#4a3328', glove: '#efe8dc', weapon: 'chiave', wcol: '#e0b84a', fem: 1 },
  berta: { skin: '#d9a07a', hair: '#8a8a92', style: 'bun', ribbon: '#c8433a', eye: '#5a4a3a', goggles: 1, coat: '#6a4a3e', apron: '#3a3640', shirt: '#b8a07a', pads: '#5a5a68', pants: '#3a3440', boots: '#2a2228', glove: '#5a3a2a', wide: 1.3, tall: 3, weapon: 'martello', fem: 1, blush: 0 },
  corradi: { skin: '#f0cdb0', hair: '#4a3428', style: 'slick', baffi: '#4a3428', eye: '#5a7a9a', coat: '#c9b48c', tail: 1, trim: '#8a5a3a', shirt: '#ffffff', cravatta: '#3f6f5a', glasses: 1, pants: '#4a4038', boots: '#3a2a22', weapon: 'bastone', wcol: '#8fd8c8' },
  duilio: { skin: '#e8b890', hair: '#c9a05a', style: 'short', eye: '#4a7ab8', coat: '#5a6a4a', trim: '#c9b88a', scarf: '#c9b88a', belt: '#6b4a32', pants: '#4a4a3a', boots: '#3a2a22', weapon: 'balestra' },
  isabo: { skin: '#f6d8c0', hair: '#2c2436', style: 'long', ribbon: '#8df0ff', eye: '#7a5ac8', coat: '#5a3a7a', robe: '#4a2f68', cape: '#e8e2ee', trim: '#d8c070', gem: '#8df0ff', weapon: 'bastone', wcol: '#8df0ff', fem: 1 },
  agataT: { skin: '#f2c8a6', hair: '#e0c078', style: 'bob', eye: '#4d8a9a', coat: '#3a3a4a', apron: '#f4f0e8', skirt: '#2f2f3e', collo: '#f4f0e8', fem: 1 },
  tino: { skin: '#dca882', hair: '#3a2a26', style: 'spiky', eye: '#5a8a4a', coat: '#7a6a4a', scarf: '#c8433a', pants: '#4a4a5a', boots: '#4a3328', child: 1 },
  zoppi: { skin: '#e6c8b0', hair: '#3a3a42', style: 'slick', eye: '#5a5a6a', coat: '#2a2a36', tail: 1, trim: '#8a94a8', shirt: '#f4f4f4', cravatta: '#4a4a5a', glasses: 1, pants: '#23232e', boots: '#1c1a22', weapon: 'libro', wcol: '#4a4a5a', blush: 0 },
  aurelio: { skin: '#e0b090', hair: '#ececf0', style: 'bald', hat: 'ufficiale', hatc: '#2f4a6a', beard: '#ececf0', eye: '#4a6a8a', coat: '#2f4a6a', tail: 1, trim: '#e0b84a', shirt: '#f4eee0', pants: '#2b2c3e', boots: '#2a2430', old: 1, wide: 1.12 },
  aurelioB: { skin: '#e0b090', hair: '#ececf0', style: 'bald', nohair: 1, beard: '#ececf0', eye: '#4a6a8a', coat: '#2f4a6a', tail: 1, trim: '#e0b84a', shirt: '#f4eee0', scarf: '#c8433a', pants: '#2b2c3e', boots: '#2a2430', old: 1, wide: 1.12 },
  pace: { ...LOOKS.donna, hair: '#c8c4cc', style: 'bun', coat: '#7a5a3a', scarf: '#c97a3a', skirt: '#5a4a5a', eye: '#5a7a4a', old: 1 },
  operaioT: { ...LOOKS.latta, skin: '#7a828e', hair: '#5a6068', coat: '#5a5e6a', pads: '#8a5a3a', belt: '#c9a44e', eye: '#ffb03a', wide: 1.3 },
  vallettoT: { ...LOOKS.latta, skin: '#c0b8a8', hair: '#c9a44e', coat: '#6a2a38', pads: '#c9a44e', pants: '#2c2836', belt: '#f4f0e4', eye: '#8df0ff', wide: 1.1 },
});
