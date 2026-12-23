// Capitolo 3: aspetto dei nuovi personaggi. Si aggiunge a looks.js.
import { LOOKS } from './looks.js';
const gemelli = { skin: '#efc29c', hair: '#c8553a', eye: '#4a9ad0', pants: '#3a3454', boots: '#7a3a4a', trim: '#f0d070', sash: '#f0d070' };
Object.assign(LOOKS, {
  dragan: { skin: '#c08058', hair: '#3a2c34', style: 'longwild', hat: 'fascia', hatc: '#b8303e', beard: '#3a2c34', eye: '#d89a3a', patch: 1, coat: '#1f5a66', tail: 1, trim: '#e0b050', shirt: '#efe2c8', sash: '#b8303e', pants: '#3a3040', boots: '#2c2228', belt: '#c39a4a', wide: 1.18, tall: 3, weapon: 'balestra', wcol: '#d8a640', blush: 0 },
  saya: { skin: '#f0cfb0', hair: '#23202e', style: 'ponytail', eye: '#7a4a5a', coat: '#3c3f6e', skirt: '#2c2d4e', trim: '#e8e0ee', sash: '#c8485a', pants: '#2a2a44', boots: '#3a3038', ribbon: '#c8485a', weapon: 'spada', wcol: '#e6f0ff', fem: 1 },
  selene: { skin: '#f5dcc8', hair: '#e2cd8c', style: 'braid', hat: 'ufficiale', hatc: '#e8e6ee', eye: '#6fa6d8', coat: '#eceaf2', tail: 1, trim: '#9c2f3e', pads: '#c9a44e', cape: '#7a2432', pants: '#2c2836', boots: '#231f2a', ribbon: '#9c2f3e', tall: 2, weapon: 'lancia', wcol: '#dff0ff', glove: '#ffffff', fem: 1, blush: 0 },
  amalia: { skin: '#e2ac86', hair: '#5a2c3c', style: 'bun', gem: '#ff9ab8', eye: '#4a9a6a', coat: '#d86a8a', robe: '#a83e66', trim: '#f6dca0', shirt: '#fff2e2', belt: '#e0b050', weapon: 'bastone', wcol: '#ff9ab8', fem: 1 },
  milo: { ...gemelli, style: 'spiky', coat: '#3f7ac0', weapon: 'pugnali', pet: 'mela', petS: .97 },
  miloS: { ...gemelli, style: 'spiky', coat: '#3f7ac0', weapon: 'pugnali' }, // Milo da solo, quando Mela è in scena accanto a lui
  mela: { ...gemelli, style: 'bob', coat: '#d8584e', skirt: '#f0e2c0', ribbon: '#f0d070', fem: 1 },
  jun: { skin: '#dcb090', hair: '#e8e6ea', style: 'ponytail', beard: '#e8e6ea', eye: '#8a8a94', coat: '#6a6e78', robe: '#565a66', trim: '#d8d4cc', belt: '#3a3a44', ribbon: '#3a3a44', weapon: 'spada', wcol: '#e6f0ff', old: 1, blush: 0 },
  maschera: { skin: '#ecc2a0', hair: '#4c5c86', style: 'long', mask: '#e8ecf6', coat: '#22305c', robe: '#1a2548', trim: '#c8d4f0', cape: '#16203e', tall: 2, fem: 1 },
  nobile: { skin: '#e6bd9c', hair: '#5a4030', style: 'slick', mask: '#e8c86a', coat: '#5a2f4e', tail: 1, trim: '#e8c86a', pants: '#2c2836' },
  ciambellano: { skin: '#f0cdb4', hair: '#e4e2e8', style: 'slick', baffi: '#d4d2d8', eye: '#5a6a7a', coat: '#6a4a8a', trim: '#e8d4a0', pants: '#2c2836', old: 1 },
  valletto: { skin: '#e6bd9c', hair: '#3a2f3a', style: 'slick', eye: '#3a5a4a', coat: '#2f6a5a', tail: 1, trim: '#f0dca0', shirt: '#ffffff', pants: '#f0e8dc', boots: '#2a2228', weapon: 'spada', glove: '#ffffff', blush: 0 },
  sicario: { skin: '#cbb7a8', hair: '#2a2433', style: 'hood', hood: '#3a2a44', mask: '#d8c8e8', nohair: 1, coat: '#3a2a44', pants: '#241d2e', weapon: 'balestra' },
  dragoK: { skin: '#e2b08a', hair: '#5a4030', style: 'helmet', helm: '#8a909e', plume: '#e8ecf4', coat: '#5a2630', pads: '#9aa0ae', cape: '#3a2f3e', pants: '#2c2836', weapon: 'lancia', eye: '#3a3a4a', blush: 0 },
  gelatore: { skin: '#e8d2c4', hair: '#c8d4e4', style: 'hood', hood: '#4a6484', coat: '#4a6484', robe: '#3a5070', trim: '#d8ecfa', weapon: 'bastone', wcol: '#9ae4ff', eye: '#5ab0e0', blush: 0 },
  riflesso: { skin: '#c4dcf0', hair: '#a8c4e4', style: 'long', mask: '#f0f8ff', coat: '#9ab8dc', robe: '#86a6d0', trim: '#f4fbff', cape: '#7a98c4', weapon: 'spada', wcol: '#d8f4ff', fem: 1 },
  impresario: { skin: '#e6b48e', hair: '#4a3040', style: 'bald', baffi: '#4a3040', coat: '#a83a4a', trim: '#f0d070', wide: 1.3, eye: '#4a3a2a', pants: '#3a3034' },
  fuochista: { skin: '#a87a5c', hair: '#4a4448', style: 'short', hat: 'fascia', hatc: '#6a6470', beard: '#6a6468', coat: '#4e4a54', apron: '#5a4438', pants: '#3a3640', wide: 1.12, eye: '#5a4a3a', blush: 0 },
  vedova: { skin: '#ecc8ac', hair: '#6a6474', style: 'bun', coat: '#4a4656', skirt: '#3a3646', scarf: '#7a6a84', eye: '#5a6a7a', fem: 1, blush: 0 },
});
