// Fuori programma: gli aspetti. Tutti hanno un nome che finisce in Fp. I gemelli sono quelli di sempre: qui Mela sta per conto suo, e Milo si vede senza di lei.
import { LOOKS } from './looks.js';
import { REGOLE } from '../abiti.js';
import './looks3.js';
Object.assign(LOOKS, {
  melaFp: { ...LOOKS.mela }, miloFp: { ...LOOKS.miloS }, gemelliFp: { ...LOOKS.milo },
  ubaldoFp: { skin: '#dca684', hair: '#d8d4cc', style: 'slick', baffi: '#d8d4cc', eye: '#4a5a7a', coat: '#b8323a', tail: 1, trim: '#f0c860', shirt: '#fff6e6', scarf: '#f0c860', pants: '#f0e8d8', boots: '#1e1a1e', gloves: '#ffffff', old: 1, wide: 1.1, tall: 1.02, weapon: 'frusta' },
  olimpiaFp: { skin: '#e8b898', hair: '#b8543a', style: 'bun', gem: '#f0c860', eye: '#4a7a5a', coat: '#8a2436', trim: '#f0c860', cape: '#8a2436', skirt: '#f0e2c8', belt: '#f0c860', boots: '#3a2428', fem: 1, wide: 1.36, tall: 1.12, weapon: 'martello' },
  timoteoFp: { skin: '#f4e8e0', hair: '#5a8a4a', style: 'bald', hat: 'tocco', hatc: '#4a7a5a', eye: '#5a4a6a', coat: '#f0e2b8', trim: '#4a7a5a', scarf: '#d84a3a', apron: '#4a7a5a', pants: '#8a6aa0', boots: '#d84a3a', gloves: '#ffffff', tall: 1.1, wide: .92, weapon: 'libro' },
  braceFp: { skin: '#b87a54', hair: '#1e1a22', style: 'longwild', hat: 'fascia', hatc: '#e8782e', eye: '#e8a03a', coat: '#3a2630', trim: '#e8782e', scarf: '#e8782e', sash: '#f0c040', pants: '#5a2a2e', boots: '#241a1e', gloves: '#6a3a2a', fem: 1, tall: 1.04, weapon: 'bastone' },
  pinoFp: { skin: '#dcae8a', hair: '#6a4a34', style: 'short', baffi: '#6a4a34', eye: '#5a5a4a', coat: '#8d8a92', trim: '#c8483f', scarf: '#c8483f', pants: '#6d6a74', boots: '#6d6a74', wide: 1.06, tall: .96 },
  ginoFp: { skin: '#dcae8a', hair: '#6a4a34', style: 'bald', baffi: '#6a4a34', eye: '#5a5a4a', coat: '#8d8a92', trim: '#3f7ac0', scarf: '#3f7ac0', pants: '#6d6a74', boots: '#6d6a74', wide: 1.06, tall: .96 },
  doreFp: { skin: '#ecc8ac', hair: '#2a2028', style: 'slick', baffi: '#2a2028', eye: '#8a6a2a', coat: '#6a4a7a', tail: 1, trim: '#e8c060', shirt: '#f8f0e0', scarf: '#e8c060', pants: '#2c2836', boots: '#1a161c', gloves: '#f8f0e0', tall: 1.08, wide: .92, weapon: 'bastone' },
  rimborsoFp: { skin: '#d8a080', hair: '#4a3a30', style: 'short', hat: 'paglia', hatc: '#d8b060', beard: '#4a3a30', eye: '#5a4a3a', coat: '#7a8a4a', trim: '#e8dcc0', pants: '#5a4a3a', boots: '#3a2c24', wide: 1.16, weapon: 'bastone' },
  bambinaFp: { skin: '#e4b896', hair: '#3a2c2a', style: 'braid', eye: '#4a6a8a', coat: '#e0b050', trim: '#f4e8d8', scarf: '#3f7ac0', skirt: '#6a4a7a', boots: '#4a3428', fem: 1, child: 1 },
  signoraFp: { skin: '#e2b898', hair: '#c8c0b8', style: 'bun', eye: '#6a6a7a', coat: '#5a6a8a', trim: '#d8d0c0', scarf: '#a8485a', skirt: '#4a4a5a', boots: '#2e2620', fem: 1, old: 1, wide: 1.06 },
});
REGOLE.push(k => ({ melaFp: 'mela', miloFp: 'miloS', gemelliFp: 'milo' })[k] || null);
