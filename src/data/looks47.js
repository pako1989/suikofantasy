// Sotto la terza asse: chi ha abitato la casa, un tempo alla volta.
import { LOOKS } from './looks.js';
const svg = t => 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="300" height="350" viewBox="0 0 120 140">' + t + '</svg>');
// Il volto dell'oca, per i turni e le schede
const becco = svg('<path d="M30 140Q28 110 42 92L44 60Q42 26 70 24T96 56Q96 70 84 76L82 98Q98 114 96 140Z" fill="#f4f2ea"/><path d="M42 92Q58 104 82 98L96 140H60Q46 116 42 92Z" fill="#dcdcd8"/><path d="M88 48 116 56 Q112 66 88 66Z" fill="#f0932a"/><path d="M88 57 114 58" stroke="#b8641a" stroke-width="2"/><circle cx="76" cy="46" r="6" fill="#22242e"/><circle cx="78" cy="44" r="2" fill="#fff"/><path d="M66 36 84 41" stroke="#8a8a90" stroke-width="3.4" stroke-linecap="round"/>');
const olmo = { skin: '#e8bc98', hair: '#a8502c', eye: '#4a7a5a' }, edda = { skin: '#d8a078', eye: '#5a7a9a', blush: 1, fem: 1 }, albina = { skin: '#f0cba8', eye: '#4a7a5a', fem: 1, blush: 1 };
Object.assign(LOOKS, {
  eddaAs: { ...edda, hair: '#5a3a2c', style: 'bun', coat: '#c87a3a', trim: '#f0d8a8', scarf: '#5a7a9a', pants: '#5a4a40', boots: '#3a2a22', gloves: '#e8dcc0', wide: 1.1, tall: 1.04, weapon: 'martello', wcol: '#8a929c' },
  eddaAsV: { ...edda, hair: '#c8c4bc', style: 'bun', coat: '#5a7a9a', trim: '#f0e8d8', apron: '#f0e8d8', pants: '#4a4a58', skirt: '#4a5a78', boots: '#3a2a22', old: 1, wide: 1.1 },
  olmoAs: { ...olmo, style: 'spiky', coat: '#7a8a4a', trim: '#d8c898', scarf: '#c8a04a', pants: '#6a5038', boots: '#4a3828', child: 1, blush: 1, weapon: 'frusta', wcol: '#8a6242' },
  olmoGAs: { ...olmo, style: 'short', coat: '#3a4048', trim: '#8a8a8a', scarf: '#7a8a4a', pants: '#2e3038', boots: '#1e1c22', gloves: '#5a4a3a', tall: 1.06, blush: 0 },
  albinaAs: { ...albina, hair: '#a8502c', style: 'braid', coat: '#6a7a9a', trim: '#e8dcc0', apron: '#e0d4b8', skirt: '#4a5674', pants: '#3a3a48', boots: '#4a3428', weapon: 'bastone', wcol: '#5a5a62' },
  albinaAsV: { ...albina, hair: '#eeeae0', style: 'braid', coat: '#8a4a5a', trim: '#f0e0c8', scarf: '#6a7a9a', skirt: '#4a3a4a', pants: '#3a3038', boots: '#3a2a28', old: 1 },
  generaleAs: { skin: '#f4f2ea', hair: '#f4f2ea', style: 'short', eye: '#2a2a2a', coat: '#f4f2ea', pants: '#e8923a', boots: '#e8923a', cre: () => 'ocaTe', ritratto: () => becco },
  erminaAs: { skin: '#e0b08c', hair: '#9a948c', style: 'bun', glasses: 1, eye: '#5a7a9a', coat: '#7a5a8a', trim: '#e0c8a0', scarf: '#4a7a6a', apron: '#d8ccb0', skirt: '#4a3a5a', pants: '#3a3040', boots: '#3a2c28', fem: 1, old: 1, weapon: 'bastone', wcol: '#a8a8b0', blush: 1 },
  leaAs: { ...edda, skin: '#e0ac84', hair: '#5a3a2c', style: 'longwild', coat: '#4a8a8a', trim: '#f0e8c8', sash: '#d88a5a', skirt: '#3a6a70', pants: '#3a4a50', boots: '#4a3428' },
  gerlandoAs: { skin: '#c88a60', hair: '#2a2220', style: 'slick', baffi: '#2a2220', eye: '#6a4a2a', coat: '#2e2c38', trim: '#f0ece0', scarf: '#f0ece0', pants: '#2e2c38', boots: '#1e1a20', wide: 1.08, weapon: 'martello', wcol: '#a8a8b0', blush: 1 },
  dirceAs: { skin: '#e8b890', hair: '#d8983a', style: 'long', flower: '#f0f0e8', eye: '#7a5a2a', coat: '#f4eee0', trim: '#d8b878', skirt: '#f4eee0', pants: '#d8d0c0', boots: '#6a4a38', fem: 1, blush: 1, weapon: 'pugnali', wcol: '#b85a3a' },
  requisAs: { skin: '#d8a888', hair: '#4a3a30', style: 'short', hat: 'ufficiale', hatc: '#5a6048', eye: '#4a4a3a', coat: '#6a7054', trim: '#a8a07a', pants: '#54583f', boots: '#2a2620', weapon: 'lancia', blush: 0 },
  ladroAs: { skin: '#c89070', hair: '#3a2e28', style: 'hood', eye: '#6a5a3a', coat: '#7a5a48', trim: '#a88a6a', scarf: '#5a5a6a', pants: '#4a4038', boots: '#2e2620', weapon: 'chiave', wcol: '#8a8a92', blush: 0 },
  sciacalloAs: { skin: '#b88a6a', hair: '#2e2a30', style: 'longwild', hat: 'fascia', hatc: '#4a6a7a', eye: '#8a8a4a', coat: '#3e4a54', trim: '#7a8a8a', pants: '#2e343c', boots: '#1e2026', weapon: 'lancia', blush: 0 },
});
