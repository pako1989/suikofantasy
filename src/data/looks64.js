// Il primo nome: gli aspetti. Holt è quello di «La Capitana», da giovane.
import { LOOKS } from './looks.js';
import './looks6.js';
Object.assign(LOOKS, {
  holtPn: { ...LOOKS.holtG, wide: 1.02 },
  lorisPn: { skin: '#b98460', hair: '#a8a4a0', style: 'bun', eye: '#4a5a4a', coat: '#2f4f74', pads: '#8a97b0', trim: '#c8cdd8', scarf: '#8a3a34', pants: '#3a3a4a', boots: '#2a2422', fem: 1, old: 1, weapon: 'spada' },
  cosmoPn: { skin: '#8a5a3e', hair: '#231c1a', style: 'short', eye: '#3a2a20', coat: '#2f4f74', pads: '#8a97b0', trim: '#c8cdd8', pants: '#3a3a4a', tall: .92, weapon: 'lancia' },
  tesioPn: { skin: '#f0cdb0', hair: '#c8703a', style: 'spiky', eye: '#4a7a5a', coat: '#2f4f74', pads: '#8a97b0', trim: '#c8cdd8', pants: '#3a3a4a', tall: 1.5, weapon: 'spada' },
  ghinoPn: { skin: '#e0b08c', hair: '#5a4434', style: 'short', beard: '#5a4434', hat: 'fascia', hatc: '#efe8dc', eye: '#5a4a3a', coat: '#2f4f74', apron: '#e6dcc4', trim: '#e6dcc4', pants: '#3a3a4a', wide: 1.18 },
  mirettaPn: { skin: '#eec4a4', hair: '#6a3f34', style: 'bob', eye: '#5a7a8a', coat: '#3f7a58', trim: '#d8c890', scarf: '#c8b89a', pants: '#4a4a44', boots: '#3a2e28', fem: 1, tall: .9 },
  scarsiPn: { skin: '#dcb496', hair: '#3a332e', style: 'helmet', helm: '#8a948c', plume: '#3f7a58', baffi: '#3a332e', eye: '#5a5a4a', coat: '#3f7a58', pads: '#8a948c', trim: '#d8c890', pants: '#34403a', weapon: 'spada' },
  verdePn: { skin: '#d8b092', hair: '#4a3a30', style: 'helmet', helm: '#8a948c', plume: '#d8c890', eye: '#4a4a3a', coat: '#3f7a58', pads: '#8a948c', trim: '#d8c890', pants: '#34403a', weapon: 'lancia' },
});
