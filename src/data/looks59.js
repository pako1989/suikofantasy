// Le seconde scelte: ognuno ha due aspetti, i vestiti di tutti i giorni e il costume da eroe (il nome finisce in ESz).
import { LOOKS } from './looks.js';
const P = {
  argiaSz: { skin: '#d8a482', hair: '#7a4a34', style: 'bun', eye: '#4a8a5a', fem: 1, wide: 1.06, tall: 1.05 },
  gaudenzioSz: { skin: '#e0ac88', hair: '#8a5a30', style: 'short', beard: '#8a5a30', eye: '#6a5a3a', wide: 1.3, tall: 1.06 },
  tolomeoSz: { skin: '#dcae88', hair: '#c89a4a', style: 'spiky', eye: '#5a7a9a', wide: .94, tall: 1.04 },
  settimioSz: { skin: '#e4c0a4', hair: '#4a4650', style: 'slick', baffi: '#4a4650', eye: '#6a5a6a', wide: .88 },
  eustachioSz: { skin: '#e2c2a8', hair: '#d8d4d0', style: 'slick', eye: '#7a8a9a', old: 1, wide: .92, tall: 1.04 },
};
const V = (k, o) => ({ ...P[k], ...o });
Object.assign(LOOKS, {
  argiaSz: V('argiaSz', { hat: 'fascia', hatc: '#e8e0d0', coat: '#5a86a8', trim: '#f0ece2', scarf: '#f0ece2', pants: '#4a5a6a', boots: '#4a3a30', weapon: 'bastone' }),
  argiaESz: V('argiaSz', { hat: 'ali', hatc: '#f4f6fa', coat: '#eef2f8', trim: '#8ab0d8', scarf: '#8ab0d8', pants: '#c8d2e0', boots: '#e8ecf2', gloves: '#f4f6fa', weapon: 'lancia' }),
  gaudenzioSz: V('gaudenzioSz', { hat: 'cuoco', hatc: '#f4f0e8', coat: '#f0ece0', trim: '#c8503a', scarf: '#c8503a', pants: '#5a5048', boots: '#33261e', weapon: 'martello' }),
  gaudenzioESz: V('gaudenzioSz', { hair: '#d8902a', beard: '#d8902a', style: 'longwild', coat: '#e0b040', trim: '#8a2a2a', scarf: '#8a2a2a', pants: '#6a4a2a', boots: '#4a3018', gloves: '#e8c860', weapon: 'spada' }),
  tolomeoSz: V('tolomeoSz', { coat: '#7a6a44', trim: '#c8b080', scarf: '#a04a34', pants: '#4a4234', boots: '#3a2a1e', weapon: 'lancia' }),
  tolomeoESz: V('tolomeoSz', { style: 'helmet', helm: '#b8c0cc', plume: '#d8483a', coat: '#4a6aa0', trim: '#d8dce4', scarf: '#d8483a', pants: '#3a4258', boots: '#8a92a0', gloves: '#b8c0cc', weapon: 'lancia' }),
  tolomeoVSz: V('tolomeoSz', { coat: '#4a6aa0', trim: '#d8dce4', scarf: '#d8483a', pants: '#3a4258', boots: '#8a92a0', gloves: '#b8c0cc', weapon: 'lancia' }),
  settimioSz: V('settimioSz', { hat: 'kepi', hatc: '#6a3a44', coat: '#6a3a44', trim: '#d8b45c', scarf: '#f0ece2', pants: '#3a3440', boots: '#1e1a20', weapon: 'bastone' }),
  settimioESz: V('settimioSz', { style: 'hood', hood: '#6a4a9a', coat: '#6a4a9a', trim: '#e0c060', scarf: '#e0c060', pants: '#4a3470', boots: '#2a2040', weapon: 'bastone' }),
  eustachioSz: V('eustachioSz', { coat: '#2e3a4a', trim: '#c8b070', scarf: '#f0ece2', pants: '#262e3a', boots: '#16181e', gloves: '#f0ece2', weapon: 'libro' }),
  eustachioESz: V('eustachioSz', { style: 'hood', hood: '#6a4a9a', beard: '#d8d4d0', coat: '#6a4a9a', trim: '#e0c060', scarf: '#e0c060', pants: '#4a3470', boots: '#2a2040', weapon: 'bastone' }),
  corvaraSz: { skin: '#e8c6ac', hair: '#2a2630', style: 'ponytail', eye: '#8aa4c4', coat: '#26262e', trim: '#8a92a4', scarf: '#8a92a4', pants: '#1e1e26', boots: '#121218', gloves: '#3a3a46', fem: 1, tall: 1.1, weapon: 'spada' },
  brugoSz: { skin: '#cc9272', hair: '#3a3230', style: 'bald', baffi: '#3a3230', eye: '#5a4a3a', coat: '#4a4438', trim: '#c86a2a', scarf: '#c86a2a', pants: '#3a342c', boots: '#1e1a16', gloves: '#5a4632', wide: 1.3, weapon: 'martello' },
  cesarinaSz: { skin: '#e0ae8c', hair: '#5a3424', style: 'braid', hat: 'fascia', hatc: '#e8d8b0', eye: '#6a4a2a', coat: '#c89a5a', trim: '#f4ecd8', scarf: '#f4ecd8', pants: '#6a5240', boots: '#3a2a20', fem: 1, wide: 1.12 },
  menicoSz: { skin: '#dca480', hair: '#4a3020', style: 'spiky', eye: '#4a6a8a', coat: '#c8cede', trim: '#8ab0d8', scarf: '#8ab0d8', pants: '#5a5a6a', boots: '#3a2e28', hat: 'ali', hatc: '#e8dcc0', child: 1, weapon: 'spada' },
  sabinaSz: { skin: '#dcb498', hair: '#e8e4de', style: 'bun', eye: '#6a7a8a', coat: '#4a4452', trim: '#a89ab0', scarf: '#a89ab0', pants: '#3a3642', boots: '#26222a', fem: 1, old: 1, wide: .94 },
  fanteSz: { skin: '#d8a684', hair: '#6a4a30', style: 'short', hat: 'kepi', hatc: '#34343e', eye: '#5a6a4a', coat: '#3c3c48', trim: '#8a92a4', pants: '#2c2c36', boots: '#1a1a20', weapon: 'lancia' },
  balestraSz: { skin: '#c88e6c', hair: '#2a2226', style: 'bob', hat: 'kepi', hatc: '#34343e', eye: '#7a5a3a', coat: '#44404c', trim: '#8a92a4', scarf: '#6a2a34', pants: '#2c2c36', boots: '#1a1a20', fem: 1, weapon: 'balestra' },
});
