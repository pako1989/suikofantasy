// Prima mangiano le bestie: chi vive alla Cambiata, e chi ci passa.
import { LOOKS } from './looks.js';
import { S } from '../state.js';
import { figura } from '../governo.js';
// Pastina cresce: 1 d'inverno, 2 a primavera, 3 d'estate (S.flags.stagDr: 0 autunno, 3 estate)
const FORME = ['pastina1Dr', 'pastina1Dr', 'pastina2Dr', 'pastina3Dr'], volti = new Map();
export const forma = () => FORME[S.flags.stagDr || 0];
const volto = () => { const k = forma(); if (!volti.has(k)) volti.set(k, 'data:image/svg+xml,' + encodeURIComponent(figura({ eta: 1, p: 0, v: 1 }).replace('<svg viewBox="0 0 260 200"', '<svg xmlns="http://www.w3.org/2000/svg" width="300" height="350" viewBox="18 34 150 175"').replace('<g transform', '<rect x="0" y="0" width="260" height="260" fill="#2a3566"/><g transform'))); return volti.get(k); };
Object.assign(LOOKS, {
  gelsaDr: { skin: '#e2b088', hair: '#7a3a22', style: 'braid', eye: '#5a7a3a', coat: '#7a8a4a', trim: '#e8d8a8', scarf: '#c8503a', pants: '#6a4a34', boots: '#3a2418', gloves: '#a8784a', fem: 1, weapon: 'lancia' },
  santeDr: { skin: '#b07850', hair: '#d8d4cc', style: 'short', hat: 'paglia', hatc: '#a88a50', eye: '#4a5a6a', beard: '#d8d4cc', coat: '#5a4636', trim: '#c8a868', pants: '#4a4a44', boots: '#241a14', old: 1, wide: 1.1, weapon: 'lancia' },
  manlioDr: { skin: '#e2b088', hair: '#8a4a2a', style: 'spiky', eye: '#5a7a3a', coat: '#3a5a8a', trim: '#d8c078', scarf: '#8a8a94', pants: '#c8c4b8', boots: '#2a2220', tall: 1.04, weapon: 'lancia' },
  reaDr: { skin: '#c89070', hair: '#3a3440', style: 'short', eye: '#3a3a5a', coat: '#28406e', trim: '#d8c078', pants: '#e0dccc', boots: '#1a1820', gloves: '#e8e4d8', fem: 1, tall: 1.08, weapon: 'spada' },
  tancrediDr: { skin: '#f2d4b8', hair: '#c89a4a', style: 'longwild', hat: 'basco', hatc: '#7a2a4a', eye: '#4a8a7a', baffi: '#c89a4a', coat: '#8a2e52', trim: '#f0d890', scarf: '#f8f0e0', pants: '#3a2430', boots: '#2a1820', wide: 1.12 },
  braceDr: { skin: '#e8ccb0', hair: '#4a4a50', style: 'bald', eye: '#8a5a2a', coat: '#3c4a40', trim: '#b87a3a', pants: '#2c302c', boots: '#181a18', gloves: '#5a3420', glasses: 1, tall: 1.12, weapon: 'frusta' },
  zaveriaDr: { skin: '#8a5a3a', hair: '#1e1a1e', style: 'bun', eye: '#3a2418', coat: '#d8803a', trim: '#f4ecd8', skirt: '#5a6a4a', pants: '#5a6a4a', boots: '#3a2a20', fem: 1, wide: 1.2 },
  cencioDr: { skin: '#d8a070', hair: '#2e2620', style: 'spiky', eye: '#3a6a8a', coat: '#b8a878', trim: '#6a4a34', pants: '#5a5a6a', boots: '#4a3424', child: 1 },
  sgherroDr: { skin: '#d0a07a', hair: '#3a2a22', style: 'short', hat: 'fascia', hatc: '#7a2a4a', eye: '#3a3a3a', coat: '#4a3a42', trim: '#8a2e52', pants: '#2e2a30', boots: '#1e1a1e', wide: 1.08, weapon: 'spada' },
  soldatoDr: { skin: '#dcb08c', hair: '#6a4a2a', style: 'short', eye: '#4a4a3a', coat: '#6a6e78', trim: '#c8c4b8', pants: '#4a4c54', boots: '#22222a', weapon: 'lancia' },
  pastinaDr: { skin: '#c8643c', hair: '#8e3f2c', style: 'short', eye: '#ffd25e', coat: '#c8643c', trim: '#f0c58a', pants: '#8e3f2c', boots: '#3a1c1a', cre: forma, ritratto: volto },
});
