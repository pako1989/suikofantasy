// La Capitana: aspetto di chi compare solo in quella storia. Si aggiunge a looks.js.
import { LOOKS } from './looks.js';
import './looks3.js';
Object.assign(LOOKS, {
  holt: { ...LOOKS.sergente },
  holtG: { ...LOOKS.sergente, hair: '#4a3a30', beard: undefined, patch: undefined, wide: 1.08 }, // da giovane
  arenB: { ...LOOKS.aren, scarf: undefined, tail: undefined, coat: '#8a9a6a', trim: '#6b4a32', glove: undefined, weapon: undefined, child: 1 }, // a quattro anni
  arenS: { ...LOOKS.aren, tail: undefined, coat: '#5f7fa6', trim: '#6b4a32', glove: undefined, child: 1 }, // con la sciarpa
  dravec: { ...LOOKS.dragoK, hair: '#2a2430', plume: '#e8dcc0' },
  tommaso: { ...LOOKS.contadino, hair: '#8a5a34', coat: '#a4623a', hat: undefined }, agata: { ...LOOKS.donna, hair: '#5a3428', coat: '#5a7a9a', skirt: '#8a4a5a' }, piero: { ...LOOKS.anziano, coat: '#6a7a5a', trim: '#c9a44e' },
});
