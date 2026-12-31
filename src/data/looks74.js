// Ferro dolce: gli aspetti. Tutti hanno un nome che finisce in Fd. Mina, Gualtiero, Ada e Ugo sono quelli di Ponteluce, diciotto anni prima.
import { LOOKS } from './looks.js';
import { REGOLE } from '../abiti.js';
Object.assign(LOOKS, {
  minaFd: { skin: '#b57d56', hair: '#2a2226', style: 'ponytail', hat: 'fascia', hatc: '#c8553a', eye: '#5a3a2a', coat: '#7a6a5a', apron: '#6a4630', trim: '#d8b080', scarf: '#c8553a', pants: '#3a3430', boots: '#2a2220', gloves: '#4a3328', fem: 1, wide: 1.06, weapon: 'martello' },
  tobiaFd: { skin: '#e0b08c', hair: '#a8743a', style: 'spiky', eye: '#5a7a6a', coat: '#3f5f6a', trim: '#e0b850', scarf: '#e0b850', pants: '#5a4a3e', boots: '#3a2c24', gloves: '#6a4a34', tall: 1.06, wide: .94, weapon: 'bastone' },
  nilloFd: { skin: '#dca67e', hair: '#3e2c26', style: 'spiky', eye: '#4a3a2a', coat: '#8a7a4a', trim: '#d8c8a0', scarf: '#5a7a9a', apron: '#6a4630', pants: '#4a4238', boots: '#2e2620', child: 1, weapon: 'bastone' },
  gualtieroFd: { skin: '#e6b48e', hair: '#8a5a34', style: 'short', beard: '#8a5a34', coat: '#a85a3a', apron: '#efe6d2', trim: '#e8c890', wide: 1.22, eye: '#4a3a2a', pants: '#4a4038', boots: '#2e2420' },
  adaFd: { skin: '#e8bd98', hair: '#4a3040', style: 'braid', coat: '#4f7a52', skirt: '#6a4a72', trim: '#e8c468', scarf: '#c86a5a', eye: '#5a7a3a', fem: 1, glasses: 1, boots: '#3a2a28' },
  ugoFd: { skin: '#d9a070', hair: '#9a7a4a', style: 'short', hat: 'paglia', hatc: '#d0b070', coat: '#7d9a5a', scarf: '#a8485a', trim: '#e0d4b0', pants: '#6a5a44', eye: '#4a5a3a', boots: '#4a3828', wide: .94 },
  celesteFd: { ...LOOKS.celeste },
  quinziaFd: { skin: '#e4bca0', hair: '#8a8690', style: 'bob', hat: 'tocco', hatc: '#3a3444', eye: '#6a6a7a', coat: '#54506a', trim: '#c8c0d0', scarf: '#8a3a4a', skirt: '#3a3648', boots: '#1e1a20', gloves: '#8a3a4a', fem: 1, wide: 1.12, tall: 1.06 },
  garzoneFd: { skin: '#e6b898', hair: '#d8a050', style: 'short', eye: '#5a7a9a', coat: '#54506a', trim: '#c8c0d0', scarf: '#e8e0d0', pants: '#3a3648', boots: '#1e1a20', tall: .94, wide: .9 },
});
// Celeste è quella di sempre: stessa figura e stesso volto
REGOLE.push(k => k === 'celesteFd' ? 'celeste' : null);
