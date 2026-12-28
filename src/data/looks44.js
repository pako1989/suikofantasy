// Manca qualcosa: gli eredi, la notaia, la concorrenza. Fosco ha l'aspetto della storia principale.
import { LOOKS } from './looks.js';
import { REGOLE } from '../abiti.js';
Object.assign(LOOKS, {
  foscoFs: { ...LOOKS.fosco },
  quagliaFs: { skin: '#e8c0a0', hair: '#4a3040', style: 'bun', glasses: 1, eye: '#5a4a7a', coat: '#3f3a5c', trim: '#c8a050', scarf: '#efe8dc', skirt: '#3f3a5c', pants: '#2e2a40', boots: '#201c2a', fem: 1, wide: 1.06, tall: 1.02, weapon: 'libro', blush: 0 },
  ubaldoFs: { skin: '#f0c4a0', hair: '#8a5a34', style: 'slick', baffi: '#8a5a34', eye: '#6a7a3a', coat: '#b8863a', trim: '#f0e0b0', scarf: '#5a7a4a', pants: '#5a4030', boots: '#3a2a22', wide: 1.24, tall: .98, blush: 1 },
  cleliaFs: { skin: '#d0a07c', hair: '#2e2a34', style: 'long', eye: '#3a5a6a', coat: '#4a5a6a', trim: '#d8d4cc', apron: '#e8e4da', skirt: '#4a4a58', pants: '#3a3640', boots: '#2a2630', fem: 1, tall: 1.05, blush: 0 },
  pioFs: { skin: '#f0c8a4', hair: '#c8803a', style: 'spiky', eye: '#4a7a4a', coat: '#c85a3a', trim: '#f0e0c0', scarf: '#4a6a8a', pants: '#5a5a48', boots: '#4a382c', child: 1, blush: 1 },
  ospiteFs: { skin: '#e0b898', hair: '#5a5048', style: 'long', beard: '#5a5048', eye: '#6a8a8a', coat: '#4a4640', trim: '#7a7468', scarf: '#6a5a4a', pants: '#3a3834', boots: '#2a2624', blush: 0 },
  cuginoFs: { skin: '#d8a888', hair: '#5a4a40', style: 'bald', baffi: '#5a4a40', hat: 'cuoco', hatc: '#e0dcd0', eye: '#5a4a3a', coat: '#d8d0c0', trim: '#8a4a3a', apron: '#b8a890', pants: '#4a4a50', boots: '#2c2a2e', wide: 1.12, weapon: 'bastone', blush: 1 },
  sguatteraFs: { skin: '#c89878', hair: '#7a3a3a', style: 'ponytail', hat: 'fascia', hatc: '#e0dcd0', eye: '#7a6a3a', coat: '#8a9a9a', trim: '#e0dcd0', apron: '#c8bca4', pants: '#4a4a50', boots: '#2c2a2e', fem: 1, weapon: 'pugnali', blush: 0 },
});
REGOLE.push(k => ({ foscoFs: 'fosco' })[k] || null);
