// Il conto, per favore: chi apre la porta, e chi vuole le chiavi. Brando e i due banditi hanno l'aspetto della storia principale.
import { LOOKS } from './looks.js';
import { REGOLE } from '../abiti.js';
Object.assign(LOOKS, {
  brandoBu: { ...LOOKS.brando }, ba1Bu: { ...LOOKS.bandito }, ba2Bu: { ...LOOKS.bandito },
  nellaBu: { skin: '#eac0a0', hair: '#c87a3a', style: 'bun', eye: '#6a7a4a', coat: '#e8e0d0', trim: '#5a7a9a', scarf: '#5a7a9a', skirt: '#7a4a5a', pants: '#7a4a5a', boots: '#3a2a24', fem: 1, tall: .94, weapon: 'martello' },
  amaliaBu: { skin: '#a8704a', hair: '#2a2024', style: 'braid', hat: 'fascia', hatc: '#e8e0d0', eye: '#3a2a20', coat: '#b85a4a', trim: '#f0e4d0', skirt: '#4a3a4a', pants: '#4a3a4a', boots: '#2a2024', fem: 1, wide: 1.1, weapon: 'bastone' },
  gervasoBu: { skin: '#e0b494', hair: '#e4e0dc', style: 'bald', eye: '#b8c4cc', beard: '#e4e0dc', coat: '#6a7a5a', trim: '#c8b890', scarf: '#a87a4a', pants: '#5a5048', boots: '#3a3028', old: 1, tall: .94, weapon: 'bastone' },
  darioBu: { skin: '#d8a47c', hair: '#1e2430', style: 'spiky', eye: '#4a7a9a', coat: '#7a4434', trim: '#d8b060', pants: '#3a3a4a', boots: '#22222a', gloves: '#5a4434', tall: 1.04, weapon: 'martello' },
  fulviaBu: { skin: '#f2d8c8', hair: '#5a2a4a', style: 'long', hat: 'paglia', hatc: '#3a2a4a', eye: '#8a5aa0', coat: '#4a3a6a', trim: '#e0c070', scarf: '#c8a0c8', skirt: '#3a2a4a', pants: '#3a2a4a', boots: '#1a1620', gloves: '#e8e0ec', fem: 1, tall: 1.08, weapon: 'libro' },
});
REGOLE.push(k => ({ brandoBu: 'brando', ba1Bu: 'bandito', ba2Bu: 'bandito' })[k] || null);
