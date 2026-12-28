// E se fossi rimasto?: chi si conosce già ha l'aspetto della storia principale. Di nuovo ci sono il commissario, le sue guardie e gli sciacalli.
import { LOOKS } from './looks.js';
import './looks6.js';
import { REGOLE } from '../abiti.js';
Object.assign(LOOKS, {
  arenEs: { ...LOOKS.aren }, ilariaEs: { ...LOOKS.ilaria }, darioEs: { ...LOOKS.soldato }, nivesEs: { ...LOOKS.nives }, brandoEs: { ...LOOKS.brando }, ioneEs: { ...LOOKS.ione }, linaEs: { ...LOOKS.bimba }, holtEs: { ...LOOKS.sergente }, bimboEs: { ...LOOKS.arenB },
  drusiEs: { skin: '#f0d2ba', hair: '#c8c2b8', style: 'slick', eye: '#5a7a6a', coat: '#3a5648', tail: 1, trim: '#d8c890', shirt: '#f4efe2', cravatta: '#1f2a26', glove: '#f2ecdf', pants: '#2a332e', boots: '#1c1f1e', glasses: 1, weapon: 'spada', tall: 2, blush: 0 },
  guardiaEs: { skin: '#d8a484', hair: '#4a3428', style: 'helmet', helm: '#8c9a84', plume: '#3f7a54', coat: '#466a54', pads: '#a8b09a', belt: '#d8c890', pants: '#2f3a34', boots: '#231f1e', weapon: 'lancia', eye: '#3a3a34', blush: 0 },
  sciacalloEs: { skin: '#c89878', hair: '#6a4a34', style: 'spiky', hat: 'fascia', hatc: '#8a7a4a', eye: '#7a6a3a', beard: '#5a3e2c', coat: '#6a5a44', trim: '#b8a070', scarf: '#5a6a5a', pants: '#3c342c', boots: '#2a221e', weapon: 'bastone', blush: 0 },
});
REGOLE.push(k => ({ arenEs: 'aren', ilariaEs: 'ilaria', darioEs: 'soldato', nivesEs: 'nives', brandoEs: 'brando', ioneEs: 'ione', linaEs: 'bimba', holtEs: 'sergente', bimboEs: 'arenB' })[k] || null);
