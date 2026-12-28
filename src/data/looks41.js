// Mentono tutti: un paese che scrive, chi riceve le lettere, chi non è mai partito e chi lo cerca. Selene ha l'aspetto della storia principale.
import { LOOKS } from './looks.js';
import { REGOLE } from '../abiti.js';
Object.assign(LOOKS, {
  seleneSl: { ...LOOKS.selene },
  filoSl: { skin: '#e6bc9c', hair: '#d8d4d8', style: 'bun', eye: '#7a8a72', coat: '#6a5a78', trim: '#e8dcc4', scarf: '#c89a4a', skirt: '#4a4056', pants: '#4a4056', boots: '#2c2632', fem: 1, old: 1, tall: .92 },
  nandoSl: { skin: '#dba884', hair: '#6a4a34', style: 'spiky', beard: '#6a4a34', eye: '#5a7a5a', coat: '#6c6a54', trim: '#a8823a', shirt: '#d8ccb0', pants: '#4c4438', boots: '#2e2620', blush: 0, weapon: 'bastone' },
  ginoSl: { skin: '#e2b08a', hair: '#b8b0a4', style: 'short', hat: 'basco', hatc: '#3a5a7a', baffi: '#b8b0a4', eye: '#4a5a6a', coat: '#3f6286', trim: '#e0b85a', pants: '#3a3c48', boots: '#5a4030', old: 1, wide: 1.08, blush: 1 },
  cesiraSl: { skin: '#eebfa0', hair: '#b8583a', style: 'bob', eye: '#4a7a6a', coat: '#c8705a', trim: '#f4ead4', scarf: '#f4ead4', skirt: '#7a4438', pants: '#7a4438', boots: '#33241f', fem: 1, wide: 1.18, blush: 1 },
  amilSl: { skin: '#dcb497', hair: '#e0dcd4', style: 'bald', beard: '#e0dcd4', glasses: 1, eye: '#5a5a7a', coat: '#4a5a4c', trim: '#c8b48a', shirt: '#ece4d2', cravatta: '#8a3a3a', pants: '#3a3a38', boots: '#2a2622', old: 1, tall: 1.06 },
  nunzSl: { skin: '#b87c58', hair: '#2e2428', style: 'braid', hat: 'fascia', hatc: '#f0e6d0', eye: '#4a3428', coat: '#d8b06a', trim: '#f4ecdc', skirt: '#8a6a3e', pants: '#8a6a3e', boots: '#3a2c24', fem: 1, wide: 1.1 },
  orlacSl: { skin: '#d6c2b2', hair: '#1e1c24', style: 'slick', baffi: '#1e1c24', eye: '#c8a03a', coat: '#3a2c40', trim: '#c8a24a', cape: '#5a2438', shirt: '#eae4da', cravatta: '#5a2438', pants: '#2a2632', boots: '#141218', gloves: '#201c26', tall: 1.12, blush: 0, weapon: 'frusta' },
  cercaSl: { skin: '#cfa284', hair: '#4a3c34', style: 'short', hat: 'paglia', hatc: '#5a4a3c', eye: '#5a5048', coat: '#5c5044', trim: '#c8a24a', scarf: '#3a2c40', pants: '#3e3830', boots: '#241f1b', wide: 1.08, blush: 0, weapon: 'balestra' },
});
REGOLE.push(k => ({ seleneSl: 'selene' })[k] || null);
