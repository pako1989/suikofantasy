// Cose spaiate, capitolo 3: chi non c'era in «Rotta Malanotte» o ha qualcosa di diverso addosso.
import { LOOKS } from './looks.js';
Object.assign(LOOKS, {
  bambinaNs: { skin: '#eec09c', hair: '#4a3024', style: 'bob', glasses: 1, eye: '#5a7a4a', coat: '#4a7a9a', trim: '#f0e0b8', scarf: '#d8683a', skirt: '#345a74', pants: '#3a3a4a', boots: '#4a3026', child: 1, fem: 1, tall: .78, blush: 1 },
  scapNs: { ...LOOKS.dragan, hat: undefined },
});
