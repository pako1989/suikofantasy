// Dove finiscono i passi: chi cerca, chi porta, chi grida. Runa e Grigio hanno l'aspetto della storia principale.
import { LOOKS } from './looks.js';
import { REGOLE } from '../abiti.js';
// Il volto di Grigio, per i turni e le schede
const muso = 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="300" height="350" viewBox="0 0 120 140"><path d="M14 140Q12 96 30 78L90 78Q108 96 106 140Z" fill="#dfe4ee"/><path d="M26 58 22 12 48 36Z" fill="#7c8292"/><path d="M31 48 28 23 43 38Z" fill="#c8a8a4"/><path d="M94 58 101 18 72 36Z" fill="#7c8292"/><path d="M89 48 94 27 78 38Z" fill="#c8a8a4"/><path d="M22 60Q24 32 60 30T98 60Q104 78 88 92L74 112Q60 122 46 112L32 92Q16 78 22 60Z" fill="#9aa0ae"/><path d="M22 66Q34 70 46 84L46 112Q36 100 30 90 18 80 22 66ZM98 66Q86 70 74 84L74 112Q84 100 90 90 102 80 98 66Z" fill="#eef1f7"/><path d="M48 82Q60 74 72 82L74 108Q60 120 46 108Z" fill="#f4f6fa"/><path d="M52 98Q60 93 68 98 67 107 60 108 53 107 52 98Z" fill="#2a2a34"/><path d="M60 108V114M50 113Q56 119 60 114 64 119 70 113" stroke="#3a3a46" stroke-width="1.8" fill="none" stroke-linecap="round"/><path d="M34 66Q42 58 51 68 42 73 34 66ZM86 66Q78 58 69 68 78 73 86 66Z" fill="#f0c040"/><circle cx="43.5" cy="66.6" r="3" fill="#22202a"/><circle cx="76.5" cy="66.6" r="3" fill="#22202a"/><path d="M32 59Q42 52 53 62M88 59Q78 52 67 62" stroke="#5f6474" stroke-width="3" fill="none" stroke-linecap="round"/><path d="M60 34 55 52 60 62 65 52Z" fill="#7c8292"/></svg>');
const { pet, ...runa } = LOOKS.runa; void pet;
Object.assign(LOOKS, {
  runaRn: { ...runa },
  grigioRn: { skin: '#9aa0ae', hair: '#dfe4ee', style: 'short', eye: '#f0c040', coat: '#9aa0ae', pants: '#9aa0ae', boots: '#5a5f6c', cre: () => 'grigio', ritratto: () => muso },
  briciolaRn: { skin: '#a8683c', hair: '#f0e0c8', style: 'short', eye: '#3a2a20', coat: '#a8683c', pants: '#a8683c', boots: '#5a3a28', cre: () => 'briciolaRn' }, // il segugio di Meo
  isaRn: { skin: '#f0c4a4', hair: '#7a4a2a', style: 'braid', eye: '#4a6a8a', coat: '#b83a34', trim: '#f4ead6', scarf: '#e0b85a', skirt: '#6a3a34', pants: '#4a3a3a', boots: '#5a4030', gloves: '#6a4a30', fem: 1, child: 1, blush: 1 },
  oddoRn: { skin: '#cf9c7c', hair: '#5a4236', style: 'short', beard: '#5a4236', hat: 'fascia', hatc: '#3a4a3a', eye: '#5a6a5a', coat: '#4a5a44', trim: '#a88a5a', scarf: '#7a3a34', pants: '#3e3830', boots: '#5a4232', wide: 1.12, tall: 1.06, blush: 0, weapon: 'balestra' },
  teclaRn: { skin: '#b87f5e', hair: '#2a2230', style: 'braid', eye: '#6a8a5a', coat: '#6a5240', trim: '#e0d0b0', cape: '#3f5a52', pants: '#3a3630', boots: '#2e2620', gloves: '#3a2e28', fem: 1, tall: 1.05, blush: 0, weapon: 'balestra' },
  zitaRn: { skin: '#e4bca0', hair: '#e8e4e0', style: 'bun', hat: 'fascia', hatc: '#7a4a5a', eye: '#6a6a7a', coat: '#5a4a5a', trim: '#e8dcc4', scarf: '#8a9a7a', skirt: '#3e3644', pants: '#3e3644', boots: '#2c2632', fem: 1, old: 1, tall: .92 },
  meoRn: { skin: '#e6b48e', hair: '#c88a3a', style: 'spiky', eye: '#4a7a8a', coat: '#3f6a7a', trim: '#e8d8b0', scarf: '#d8a040', pants: '#4a4440', boots: '#4a3a30', blush: 1 },
});
REGOLE.push(k => ({ runaRn: 'runa' })[k] || null);
