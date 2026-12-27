// La regina ha tre battute: la compagnia Bracci e il castello.
import { LOOKS } from './looks.js';
import { REGOLE } from '../abiti.js';
import { S } from '../state.js';
const G = { skin: '#f4ccae', hair: '#9a90bc', style: 'ponytail', eye: '#8a97a4', coat: '#8a4a3a', trim: '#e0c890', apron: '#6a5a4a', pants: '#3e4a5a', boots: '#4a3428', ribbon: '#d8a640', fem: 1 };
const T = { skin: '#e8b894', hair: '#5a3a2a', style: 'bald', eye: '#5a4a3a', beard: '#5a3a2a', coat: '#b8642e', trim: '#f0dca8', pants: '#4a3040', boots: '#33241e', wide: 1.3 };
const O = { skin: '#eac2a2', hair: '#9a9aa8', style: 'slick', eye: '#5a4030', beard: '#9a9aa8', coat: '#2e4a7a', trim: '#e2c060', pads: '#d8b04a', pants: '#2a2c40', boots: '#22202c', tall: 2 };
Object.assign(LOOKS, {
  ginepraSp: G,
  ginepraR: { ...G, coat: '#f0e6d2', trim: '#d8b04a', skirt: '#a83a4a', pants: '#a83a4a', apron: undefined, hat: 'corona', cape: '#7a2a4a' },
  taddeoSp: T,
  taddeoR: { ...T, coat: '#7a2438', trim: '#e2c060', hat: 'corona', cape: '#4a1a34' },
  lapoSp: { skin: '#f4d0b4', hair: '#e8a048', style: 'long', eye: '#4a6ab0', coat: '#4a8a8a', trim: '#f0e6c8', cape: '#6a3a7a', pants: '#2c3048', boots: '#4a3a34', weapon: 'spada' },
  fiammettaSp: { skin: '#eec6a8', hair: '#f0eef0', style: 'bun', eye: '#5a7a4a', coat: '#4a6a8a', trim: '#e8dcc0', apron: '#d8c8b0', skirt: '#3a4a64', pants: '#3a4a64', boots: '#3a2c28', fem: 1, old: 1 },
  celsoSp: { skin: '#f0cdb0', hair: '#c8502c', style: 'short', eye: '#5a6a8a', glasses: 1, coat: '#4a6a4a', trim: '#e8dcc0', pants: '#3a3a34', boots: '#2e2a26' },
  berengariaSp: { skin: '#f0c8ac', hair: '#241c26', style: 'bun', eye: '#7a4a3a', coat: '#1f6a6a', trim: '#d8b04a', cape: '#124a50', skirt: '#1a4a52', pants: '#1a4a52', boots: '#2a2024', fem: 1, tall: 2 },
  ursinoSp: { skin: '#eacab4', hair: '#b8b8c4', style: 'long', eye: '#5a5a6a', coat: '#26402f', trim: '#c8a44e', robe: '#1e3226', pants: '#1c2a22', boots: '#1a1c1a', tall: 3 },
  ducaSp: { ...O, cape: '#1c2c50' },
  ludovicaSp: { skin: '#e8c0a0', hair: '#33283c', style: 'bun', eye: '#4a7a5a', glasses: 1, coat: '#c89a3a', trim: '#3a2c24', skirt: '#5a4028', pants: '#5a4028', boots: '#2e2420', fem: 1 },
  arrigoSp: { skin: '#f4d0b0', hair: '#8a5a34', style: 'short', eye: '#4a6a9a', coat: '#2e4a7a', trim: '#e2c060', pants: '#e8e0d0', boots: '#2a2430', child: 1 },
  guardiaSp: { skin: '#dcae8a', hair: '#4a3a30', style: 'helmet', helm: '#6a7a72', plume: '#c8a44e', eye: '#4a4a3a', coat: '#26402f', pads: '#8a9488', trim: '#c8a44e', pants: '#24302a', boots: '#1e2420', weapon: 'lancia' },
  congiuratoSp: { skin: '#dcae8a', hair: '#2a2430', style: 'hood', hood: '#3a2a4a', coat: '#3a2a4a', trim: '#a88ac0', mask: '#e8d8b0', nohair: 1, pants: '#24203a', boots: '#1c1a28', cape: '#2a1e38', weapon: 'spada' },
  pubSp1: { skin: '#e8b894', hair: '#6a4a34', style: 'short', coat: '#6a4a7a', trim: '#d8c8a8', pants: '#3a3040', boots: '#2a2024', beard: '#6a4a34' },
  pubSp2: { skin: '#f0c8ac', hair: '#d8b05a', style: 'bun', coat: '#a84a5a', trim: '#f0e0c0', skirt: '#6a2a3a', pants: '#6a2a3a', boots: '#2a2024', fem: 1 },
  pubSp3: { skin: '#c8946c', hair: '#e8e8ea', style: 'bald', coat: '#3a5a6a', trim: '#d8c8a8', pants: '#2a3440', boots: '#22242a', old: 1, wide: 1.2 },
  pubSp4: { skin: '#dcae8a', hair: '#3a2a26', style: 'braid', coat: '#5a7a4a', trim: '#e8dcc0', skirt: '#3a4a34', pants: '#3a4a34', boots: '#2a2420', fem: 1 },
});
// In scena Ginepra è la regina e Taddeo il re: stesse persone, altri vestiti
REGOLE.push(k => S.storia !== 'recita' ? null : k === 'ginepraSp' && S.flags.vestitaSp && !S.flags.svestitaSp ? 'ginepraR' : k === 'taddeoSp' && S.flags.inScena ? 'taddeoR' : null);
