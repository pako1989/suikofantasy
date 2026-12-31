// Il Gioco dell'Oca del Conte: gli aspetti. Tutti hanno un nome che finisce in Oc. Pancrazia è un'oca: combatte e sta in scena come una persona.
import { LOOKS } from './looks.js';
const muso = 'data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="300" height="350" viewBox="0 0 120 140"><rect width="120" height="140" fill="#34405e"/><path d="M26 140Q24 112 40 92L42 58Q40 24 68 22T94 54Q94 68 82 74L80 96Q98 112 98 140Z" fill="#f7f5ee"/><path d="M40 92Q58 106 80 96L98 140H62Q46 118 40 92Z" fill="#dcdce4"/><path d="M39 84Q60 98 82 86L83 95Q60 108 38 93Z" fill="#3a68b0"/><path d="M62 98 52 118 62 113 68 122 70 100Z" fill="#2c528e"/><circle cx="66" cy="99" r="5" fill="#e0b458" stroke="#9a7430"/><path d="M86 46 114 54Q110 65 86 65Z" fill="#f0932a"/><path d="M86 56 112 56" stroke="#b8641a" stroke-width="2"/><circle cx="74" cy="44" r="6.5" fill="#22242e"/><circle cx="76" cy="42" r="2.2" fill="#fff"/><path d="M64 33 84 36" stroke="#8a8a90" stroke-width="3" stroke-linecap="round"/></svg>');
Object.assign(LOOKS, {
  zelindaOc: { skin: '#e4b896', hair: '#6a3e34', style: 'bob', glasses: 1, eye: '#5a7a5a', coat: '#6a4a72', trim: '#e0c080', scarf: '#d8a040', pants: '#3a3444', boots: '#2a2028', gloves: '#3a2a3a', fem: 1, weapon: 'libro' },
  conteOc: { skin: '#ecd0b8', hair: '#e8e4e0', style: 'slick', baffi: '#e8e4e0', eye: '#5a6a8a', coat: '#2e3a5a', trim: '#d8b060', scarf: '#efe8d8', pants: '#2a2c3a', boots: '#1c1a22', old: 1, tall: 1.06 },
  leandraOc: { skin: '#f0cdb0', hair: '#c88a4a', style: 'long', hat: 'paglia', eye: '#4a7a9a', coat: '#7aa0b8', trim: '#f0e8dc', scarf: '#f0e8dc', pants: '#5a7a90', boots: '#4a3a34', fem: 1 },
  leandraVOc: { skin: '#ecc6a8', hair: '#b88a5a', style: 'bun', eye: '#4a7a9a', coat: '#7a5a6a', trim: '#e8dcc8', apron: '#d8d0c0', pants: '#4a4450', boots: '#3a2e2a', fem: 1 },
  abelardoOc: { skin: '#d8a27c', hair: '#4a3a34', style: 'short', beard: '#4a3a34', eye: '#6a5a2a', coat: '#a85a3a', apron: '#e8dcc4', trim: '#e0c080', pants: '#4a3a34', boots: '#2a201c', wide: 1.16 },
  ildebrandoOc: { skin: '#d8a27c', hair: '#4a3a34', style: 'short', baffi: '#4a3a34', eye: '#6a5a2a', coat: '#3a6a7a', trim: '#e0c080', pants: '#3a3a44', boots: '#2a201c', wide: 1.16 },
  tibaldoOc: { skin: '#e8bc98', hair: '#8a5a34', style: 'spiky', eye: '#5a6a4a', coat: '#3a5a9a', trim: '#e0b850', scarf: '#c84a44', pants: '#2e3a5a', boots: '#3a2a22', weapon: 'bastone', tall: 1.04 },
  settimiaOc: { skin: '#f0c8a8', hair: '#3a2a2e', style: 'twin', eye: '#7a4a2a', coat: '#d8705a', trim: '#f4ead8', pants: '#5a6a4a', boots: '#4a3428', fem: 1, child: 1 },
  ernestaOc: { skin: '#e4b896', hair: '#5a4a4a', style: 'bun', eye: '#5a7a5a', coat: '#8a5a5a', apron: '#d8a0a0', trim: '#f0e8dc', pants: '#4a4048', boots: '#3a2e2e', fem: 1, wide: 1.08 },
  ernestaVOc: { skin: '#e0b494', hair: '#b8b0ac', style: 'bun', eye: '#5a7a5a', coat: '#5a6a72', apron: '#b8c0b0', trim: '#e8e0d4', pants: '#44444c', boots: '#3a2e2e', fem: 1, old: 1, wide: 1.08 },
  pancraziaOc: { skin: '#f4f2ea', hair: '#f4f2ea', style: 'short', eye: '#2a2a2a', coat: '#f4f2ea', pants: '#e8923a', boots: '#e8923a', cre: () => 'ocaNOc', ritratto: () => muso },
});
