// Il mondo dopo: aspetto di chi compare solo nel seguito.
import { LOOKS } from './looks.js';
Object.assign(LOOKS, {
  // Un anno dopo: abiti da lavoro, e a ognuno la sua cosa addosso
  arenA1: { ...LOOKS.aren, coat: '#3f6b4e', tail: undefined, sash: '#8a5c3c', glove: undefined },
  nivesA1: { ...LOOKS.nives, coat: '#7ba6bc', collo: '#7ba6bc', skirt: '#3f5a70', sash: '#a8713f', trim: '#e8eef0', ribbon: '#ce3e3e' },
  brandoA1: { ...LOOKS.brando, hair: '#5a4034', beard: '#5a4034', coat: '#96434f', apron: '#e6dab4' },
  ioneA1: { ...LOOKS.ione, hair: '#8fd0ee', style: 'braid', coat: '#e8bc6a', robe: undefined, skirt: '#d8a850', apron: '#f4f2fa', trim: '#f4f2fa', gem: null, belt: '#c98a4a', weapon: undefined, ribbon: '#b83a44' },
  doraX: { ...LOOKS.bimba, hair: '#c98aa0', eye: '#6a8a4a', coat: '#3f7f86', skirt: '#2f5f68', scarf: '#c8433a', ribbon: '#f0d070' },
  arenX: { ...LOOKS.aren, hair: '#6a4a38', style: 'longwild', coat: '#a8763a', trim: '#5a3a24', tail: undefined, glove: undefined, weapon: undefined },
  arenX2: { ...LOOKS.aren, hair: '#6a4a38', style: 'longwild', coat: '#a8763a', trim: '#5a3a24', tail: undefined, glove: undefined, weapon: undefined, scarf: null },
  pesatriceX: { skin: '#efe2d6', hair: '#c79a4a', style: 'bun', eye: '#8a909a', glasses: 1, coat: '#6c7078', trim: '#d8b45a', skirt: '#54585f', scarf: '#eceef2', belt: '#d8b45a', pants: '#44474e', boots: '#2c2e34', weapon: 'bastone', wcol: '#d8b45a', fem: 1, tall: 3 },
});
