// Guado Secco: due capitani, una copista, una taverna e uno che corregge. Corvo ha l'aspetto della storia principale.
import { LOOKS } from './looks.js';
import { REGOLE } from '../abiti.js';
Object.assign(LOOKS, {
  corvoMp: { ...LOOKS.corvo },
  wandaMp: { skin: '#e8c0a4', hair: '#b8b4c4', style: 'bun', eye: '#6a7a9a', glasses: 1, coat: '#5a6a5a', trim: '#e0d4b8', scarf: '#c86a4a', skirt: '#4a3e48', pants: '#4a3e48', boots: '#2c2428', fem: 1, old: 1, tall: .94, weapon: 'bastone' },
  palmiraMp: { skin: '#c88c68', hair: '#6a2e24', style: 'braid', hat: 'fascia', hatc: '#d8c49a', eye: '#4a5a3a', coat: '#7a4a34', trim: '#e8dcc0', skirt: '#5a3a3a', pants: '#5a3a3a', boots: '#2e2220', fem: 1, wide: 1.14, weapon: 'martello' },
  ardiMp: { skin: '#e4b48e', hair: '#c8883a', style: 'slick', baffi: '#c8883a', eye: '#4a7a5a', coat: '#7a6248', trim: '#3a7a4e', scarf: '#3a7a4e', pants: '#4a4438', boots: '#2a2420', wide: 1.16, blush: 1, weapon: 'spada' },
  krenMp: { skin: '#ecd0bc', hair: '#2e3038', style: 'short', hat: 'ufficiale', hatc: '#6a5444', eye: '#7a8aa0', coat: '#6e5a46', trim: '#a8323a', scarf: '#a8323a', pants: '#3a3640', boots: '#1e1c22', tall: 1.1, blush: 0, weapon: 'spada' },
  zelMp: { skin: '#d8c4b4', hair: '#8a8c94', style: 'slick', eye: '#a83a3a', coat: '#7c7f88', trim: '#b83434', shirt: '#eceae4', cravatta: '#b83434', pants: '#4c4e58', boots: '#26262c', gloves: '#eceae4', tall: 1.1, blush: 0, weapon: 'lancia', wcol: '#e04a3a' },
  fanteVMp: { ...LOOKS.recluta2 }, fanteKMp: { ...LOOKS.recluta },
});
REGOLE.push(k => ({ corvoMp: 'corvo', fanteVMp: 'recluta2', fanteKMp: 'recluta' })[k] || null);
