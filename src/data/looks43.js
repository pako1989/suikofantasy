// Una parola l'una: chi torna, chi arriva, chi presenta il conto. Goran ha l'aspetto della storia principale.
import { LOOKS } from './looks.js';
import { REGOLE } from '../abiti.js';
Object.assign(LOOKS, {
  goranGf: { ...LOOKS.goran },
  nelaGf: { skin: '#e8b890', hair: '#8a3f2a', style: 'braid', eye: '#4a8a6a', coat: '#7a6a4a', trim: '#e8d8b0', apron: '#5a4438', scarf: '#4a7a8a', skirt: '#4a4a5a', pants: '#3a3438', boots: '#4a3a30', glove: '#6a4a30', fem: 1, tall: .93, blush: 1, weapon: 'martello' },
  bastGf: { skin: '#c8906a', hair: '#3a2e2a', style: 'short', baffi: '#3a2e2a', hat: 'paglia', hatc: '#c8a860', eye: '#5a4a3a', coat: '#5a6a4a', trim: '#d8c8a0', scarf: '#a85a3a', pants: '#4a4038', boots: '#3a2c26', tall: 1.04 },
  gesuGf: { skin: '#a86c4a', hair: '#d8a040', style: 'bun', hat: 'fascia', hatc: '#b8503a', eye: '#3a6a8a', coat: '#c89a5a', trim: '#5a3a2a', apron: '#6a7a8a', pants: '#4a4a58', boots: '#3a2c26', fem: 1, wide: 1.16, tall: 1.04, blush: 0 },
  ullaGf: { skin: '#dcae90', hair: '#c8c4cc', style: 'bob', hat: 'fascia', hatc: '#3f5a7a', eye: '#4a5a4a', coat: '#6a3a4a', trim: '#e8dcc4', scarf: '#c8a040', skirt: '#4a3a4a', pants: '#3a2e3a', boots: '#2c2632', fem: 1, old: 1, tall: .86, wide: 1.08 },
  bollaGf: { skin: '#f0cdb0', hair: '#5a4a4a', style: 'slick', baffi: '#5a4a4a', glasses: 1, hat: 'tocco', hatc: '#3a2a4a', eye: '#6a5a7a', coat: '#4a3a5a', trim: '#d8b050', scarf: '#e8e0d0', pants: '#2e2a38', boots: '#1e1a24', tall: .86, wide: 1.1, blush: 1 },
  ferroGf: { skin: '#c89470', hair: '#4a3a30', style: 'spiky', beard: '#4a3a30', eye: '#7a5a3a', coat: '#6a6258', trim: '#8a8478', scarf: '#8a4a3a', pants: '#3e3a38', boots: '#2c2624', weapon: 'bastone', blush: 0 },
  ferroaGf: { skin: '#e0b08a', hair: '#a85a2a', style: 'bob', hat: 'basco', hatc: '#4a5a4a', eye: '#5a7a4a', coat: '#5a5a48', trim: '#a8a088', pants: '#3a3a34', boots: '#2c2624', fem: 1, weapon: 'pugnali', blush: 0 },
});
REGOLE.push(k => ({ goranGf: 'goran' })[k] || null);
