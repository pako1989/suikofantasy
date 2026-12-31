// Buonasera a tutti e tre: gli aspetti. Tutti hanno un nome che finisce in Cn. Le tre facce sono la stessa persona: stessi occhi, tutto il resto no.
import { LOOKS } from './looks.js';
const G = '#6a8a6a';
Object.assign(LOOKS, {
  lucillaCn: { skin: '#e4b898', hair: '#8a4a30', style: 'bob', eye: G, coat: '#5a4a6a', trim: '#e6bc58', apron: '#e6dcc4', scarf: '#c8803a', pants: '#3a3444', boots: '#2a2422', fem: 1 },
  artemisiaCn: { skin: '#f0d0b8', hair: '#2a2430', style: 'bun', eye: G, coat: '#6a2a5a', trim: '#e6c878', pads: '#e6c878', scarf: '#f0e6ec', tail: 1, pants: '#3a1c34', boots: '#1c161c', glove: '#f0e6ec', fem: 1 },
  doraCn: { skin: '#dcac88', hair: '#c88a48', style: 'ponytail', hat: 'fascia', hatc: '#c84a34', eye: G, coat: '#4a7a6a', apron: '#efe0c0', trim: '#efe0c0', pants: '#5a4a3a', boots: '#3a2e28', fem: 1, wide: 1.06 },
  onorinaCn: { skin: '#e8c8b0', hair: '#c8c4cc', style: 'short', glasses: 1, eye: G, coat: '#5a6478', trim: '#d8a83a', scarf: '#d8a83a', pants: '#3a404c', boots: '#2a2a30', fem: 1 },
  eufemiaCn: { skin: '#ecd0bc', hair: '#e4e0e4', style: 'bun', eye: '#5a6a8a', coat: '#8a94a8', trim: '#e8ecf4', pads: '#c8ccd8', scarf: '#f4f4f8', tail: 1, pants: '#5a6274', boots: '#3a3a44', glove: '#f4f4f8', fem: 1, old: 1 },
  cardoneCn: { skin: '#d49c78', hair: '#3a302c', style: 'bald', beard: '#4a3c34', eye: '#4a3a2a', coat: '#7a4a2a', apron: '#4a3a30', trim: '#b8bcc4', pants: '#3a322c', boots: '#241e1a', wide: 1.24 },
  serafinoCn: { skin: '#e4bc9c', hair: '#6a5a54', style: 'slick', baffi: '#6a5a54', eye: '#6a5a3a', coat: '#a83a44', trim: '#f0d890', scarf: '#f0e6d0', tail: 1, pants: '#2a2430', boots: '#1a161c' },
  vieriCn: { skin: '#dcb89c', hair: '#d8d4d0', style: 'short', beard: '#d8d4d0', glasses: 1, eye: '#4a6a7a', coat: '#4a4a58', trim: '#8a8a98', scarf: '#6a7a6a', pants: '#34343e', old: 1, tall: .94 },
  brunettoCn: { skin: '#c89470', hair: '#4a3024', style: 'spiky', beard: '#4a3024', eye: '#4a6a9a', coat: '#e0dcd0', apron: '#6a8ab8', trim: '#6a8ab8', pants: '#5a5248', boots: '#3a3028' },
  pippoCn: { skin: '#e8b894', hair: '#6a4a30', style: 'spiky', hat: 'fascia', hatc: '#5a6a4a', eye: '#5a7a9a', coat: '#8a6a44', trim: '#c8b890', pants: '#4a443c', child: 1 },
  zampaCn: { skin: '#c48c6c', hair: '#241e1c', style: 'short', beard: '#241e1c', eye: '#8a3a2a', coat: '#3a3a40', pads: '#6a6a74', trim: '#8a3a34', pants: '#26262c', boots: '#18181c', wide: 1.24, tall: 1.1, weapon: 'martello' },
  sgherroCn: { skin: '#cc9c7c', hair: '#4a3a30', style: 'short', hat: 'fascia', hatc: '#3a3a40', eye: '#4a3a2a', coat: '#5a5048', trim: '#8a3a34', pants: '#34302c', boots: '#201c1a', weapon: 'spada' },
});
