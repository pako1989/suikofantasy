// Pareggio: l'accademia e la valle. Ottavia ha l'aspetto della storia principale.
import { LOOKS } from './looks.js';
import { REGOLE } from '../abiti.js';
Object.assign(LOOKS, {
  ottaviaOt: { ...LOOKS.ottavia },
  teaOt: { skin: '#e4b48c', hair: '#6a3f28', style: 'bob', eye: '#5a7a8a', coat: '#7a93a8', trim: '#e8e0d0', apron: '#d8cfbc', skirt: '#5a6a7a', pants: '#4a4a58', boots: '#4a382c', fem: 1, child: 1, blush: 1 },
  prospOt: { skin: '#f2cfb0', hair: '#d8a848', style: 'slick', eye: '#4a6ab0', coat: '#2f4a7a', trim: '#e0c060', scarf: '#f0ece0', pants: '#e4dcc8', boots: '#2a2430', gloves: '#f0ece0', weapon: 'spada', wcol: '#d8dce4', blush: 1 },
  colonOt: { skin: '#d8a888', hair: '#8a8a90', style: 'short', baffi: '#8a8a90', eye: '#4a5a4a', coat: '#26375a', trim: '#c8a24a', sash: '#a83a3a', pants: '#26304a', boots: '#1c1a22', old: 1, wide: 1.1, tall: 1.05, blush: 0 },
  malvOt: { skin: '#ecd0b8', hair: '#f0eee8', style: 'long', beard: '#f0eee8', glasses: 1, eye: '#b8c4cc', coat: '#5a3a4a', trim: '#c8b088', scarf: '#8a6a3a', pants: '#3a2e38', boots: '#2a2028', old: 1, weapon: 'bastone', wcol: '#8a6242', blush: 0 },
  trincaOt: { skin: '#b87850', hair: '#2a2226', style: 'longwild', beard: '#2a2226', hat: 'fascia', hatc: '#8a3a2a', eye: '#c88a3a', coat: '#5a4634', trim: '#a88a5a', scarf: '#8a3a2a', pants: '#3a322c', boots: '#241e1c', gloves: '#3a2a22', wide: 1.18, tall: 1.08, weapon: 'spada', wcol: '#9aa0a8', blush: 0 },
  attendOt: { skin: '#e0b090', hair: '#5a4638', style: 'short', hat: 'ufficiale', hatc: '#2f4a7a', eye: '#5a5a4a', coat: '#3f5a8a', trim: '#d8d0b8', pants: '#e4dcc8', boots: '#2a2430', weapon: 'lancia', blush: 0 },
  mercOt: { skin: '#c89070', hair: '#4a3a30', style: 'hood', eye: '#6a6a4a', coat: '#6a5a44', trim: '#8a7a5a', scarf: '#5a6a4a', pants: '#3a342e', boots: '#2a2420', weapon: 'balestra', blush: 0 },
  elioOt: { skin: '#dca880', hair: '#6a3f28', style: 'bob', eye: '#5a7a8a', coat: '#4a5f86', trim: '#b8b0a0', scarf: '#7a93a8', pants: '#4a4a50', boots: '#3a3028', tall: 1.08, blush: 0 },
  truppaOt: { skin: '#d0a080', hair: '#3a3028', style: 'short', hat: 'basco', hatc: '#3f5a8a', eye: '#4a4a3a', coat: '#4a5f86', trim: '#b8b0a0', pants: '#4a4a50', boots: '#3a3028', blush: 0 },
});
REGOLE.push(k => ({ ottaviaOt: 'ottavia' })[k] || null);
