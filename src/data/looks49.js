// Scusi il ritardo: la gente del paese sotto la scuola. Saya e il maestro hanno l'aspetto della storia principale.
import { LOOKS } from './looks.js';
import { REGOLE } from '../abiti.js';
Object.assign(LOOKS, {
  sayaSk: { ...LOOKS.saya }, junSk: { ...LOOKS.jun },
  tamoSk: { skin: '#e0b088', hair: '#2e2830', style: 'bun', baffi: '#2e2830', eye: '#5a4030', coat: '#b85a3a', trim: '#f0e0c0', apron: '#f0e8dc', sash: '#3a4a6a', pants: '#4a4450', boots: '#5a4434', wide: 1.3, tall: 1.08, weapon: 'bastone', blush: 1 },
  umeSk: { skin: '#e4bc98', hair: '#d4d0d8', style: 'bun', eye: '#4a4a5a', coat: '#6a5a8a', trim: '#e8d8b8', sash: '#c8904a', scarf: '#e8e0e8', skirt: '#544870', pants: '#4a4060', boots: '#3a3038', fem: 1, old: 1, tall: .86, weapon: 'bastone', blush: 0 },
  kikuSk: { skin: '#f0c8a0', hair: '#3a2a28', style: 'bun', eye: '#8a5a2a', coat: '#e0a83a', trim: '#fff0d0', sash: '#a03a4a', skirt: '#c88a2a', pants: '#5a4a4a', boots: '#6a4a34', fem: 1, child: 1, ribbon: '#a03a4a', blush: 1 },
  nipoteSk: { skin: '#dcac84', hair: '#2e2830', style: 'spiky', hat: 'fascia', hatc: '#f0e8dc', eye: '#5a4030', coat: '#d08a5a', trim: '#f0e0c0', apron: '#f0e8dc', sash: '#3a4a6a', pants: '#4a4450', boots: '#5a4434', weapon: 'bastone', blush: 1 },
});
REGOLE.push(k => ({ sayaSk: 'saya', junSk: 'jun' })[k] || null);
