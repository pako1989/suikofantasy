// Il mondo dopo, capitolo 3: persone nuove. Il ritratto del giudice è dell'autore.
import { LOOKS } from './looks.js';
import './looks20.js';
Object.assign(LOOKS, {
  arenZ: { ...LOOKS.aren, hair: '#c4c2c8', coat: '#3a3350', trim: '#e6e0c4', scarf: '#8c8684', tail: undefined, glove: undefined, sash: '#5a5450', pants: '#2c2836', boots: '#231f2a' },
  giudiceX: { skin: '#e0a878', hair: '#e6e6ea', style: 'short', eye: '#5a5450', beard: undefined, coat: '#34333a', robe: '#34333a', cape: '#5c5a62', trim: '#c9a44e', belt: '#c9a44e', pants: '#26252c', boots: '#1c1b20', hat: 'tocco', hatc: '#2a2a30', old: 1, tall: 4, blush: 0 },
  elioUd: { ...LOOKS.recluta, skin: '#f0d0b8', hair: '#7a4e34', style: 'short', eye: '#5f93a8', coat: '#8c4a40', trim: '#6f9ad0', scarf: '#6f9ad0', hat: undefined, helm: undefined, pants: '#4a4450', boots: '#3a2e28', weapon: undefined },
});
