// Cose spaiate, capitolo 5: Teo che guida (stesso aspetto e stesso volto di sempre) e chi arriva dalla finestra. ATTENZIONE: contiene la trama.
import { LOOKS } from './looks.js';
import { REGOLE } from '../abiti.js';
Object.assign(LOOKS, {
  teoPa: { ...LOOKS.teo },
  sinPa: { skin: '#a8714e', hair: '#2a2028', style: 'short', eye: '#c89a3a', hat: 'fascia', hatc: '#6a3a5a', coat: '#4a4a5c', trim: '#a88ac0', scarf: '#6a3a5a', pants: '#2c2a38', boots: '#1e1a26', belt: '#c8a050', glove: '#2c2a38', fem: 1, blush: 0 },
});
REGOLE.push(k => ({ teoPa: 'teo' })[k] || null);
