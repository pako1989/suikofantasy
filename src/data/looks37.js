// Trenta sere: la discarica della signora Genoveffa. Teo e Latta hanno l'aspetto della storia principale.
import { LOOKS } from './looks.js';
import { REGOLE } from '../abiti.js';
Object.assign(LOOKS, {
  lattaLt: { ...LOOKS.latta },
  genoLt: { skin: '#d8a488', hair: '#d8d4dc', style: 'bun', eye: '#5a7a5a', coat: '#7a8a4a', trim: '#e8d8b0', scarf: '#c8543a', pants: '#5a4a5a', boots: '#3a5a4a', gloves: '#d8a83a', fem: 1, old: 1, wide: 1.14, tall: .94, weapon: 'bastone' },
  legaLt: { skin: '#ecd0b8', hair: '#2a2630', style: 'slick', hat: 'basco', hatc: '#3a3444', eye: '#8a9aa0', baffi: '#2a2630', coat: '#d8d0c0', trim: '#8a6ab0', scarf: '#5a3a70', pants: '#3a3444', boots: '#1a1820', gloves: '#f0ece4', tall: 1.12, weapon: 'bastone' },
});
// In squadra è un personaggio a parte, ma la figura e il volto sono quelli di Latta
REGOLE.push(k => k === 'lattaLt' ? 'latta' : null);
