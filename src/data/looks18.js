// Ladri di ricordi: aspetto di chi compare solo in quella storia.
import { LOOKS } from './looks.js';
Object.assign(LOOKS, {
  tilla: { skin: '#f2ccac', hair: '#3a2430', style: 'bob', eye: '#d0903a', coat: '#2f5a5e', trim: '#e0b860', scarf: '#c8543e', pants: '#3a3440', boots: '#2a2228', weapon: 'pugnali', fem: 1 },
  osmano: { skin: '#c89068', hair: '#3a2c28', style: 'bald', beard: '#3a2c28', eye: '#5a4030', coat: '#8a9ad0', trim: '#f0ead8', apron: '#f0ead8', pants: '#4a5274', boots: '#5a4438', weapon: 'bastone', wcol: '#f0ead8', wide: 1.3, tall: 5 },
  quinto: { skin: '#f8dcc4', hair: '#e8c05a', style: 'spiky', eye: '#4a7ad0', coat: '#b8483e', trim: '#f4e4b0', scarf: '#d86a4a', pants: '#5a7aa8', boots: '#8a5a3a', weapon: 'spada', wcol: '#c89a5e', hat: 'corona' },
  alviseW: { ...LOOKS.oste, hair: '#a8845c', beard: null, baffi: '#a8845c', coat: '#f0e8dc', apron: '#e0cfae', hat: 'cuoco' },
  severaW: { ...LOOKS.donna, hair: '#5c6070', style: 'bun', eye: '#5a6a7a', glasses: 1, coat: '#24222e', trim: '#f4f0e8', skirt: '#24222e', scarf: '#f4f0e8', old: 1 },
  bereniceW: { ...LOOKS.donna, hair: '#e4dce4', style: 'longwild', eye: '#6a8ac0', coat: '#5a5a70', skirt: '#4a4a60', scarf: '#d83a48', trim: '#a8a8bc', old: 1 },
  ninoW: { ...LOOKS.bimbo, hair: '#7a3a24', coat: '#4f8a6a' },
  leteW: { skin: '#f4e4dc', hair: '#f4f4fa', style: 'long', eye: '#a8c4d8', coat: '#f4f6fc', trim: '#b8c8dc', skirt: '#e4eaf4', belt: '#b8c8dc', pants: '#dce4f0', boots: '#c8d0de', fem: 1 },
  mammaW: { ...LOOKS.donna, hair: '#3a2430', style: 'long', coat: '#e8dcc8', skirt: '#e8dcc8', scarf: null },
  tillaW: { ...LOOKS.bimba, hair: '#3a2430', coat: '#e0b860' },
  lampW: { ...LOOKS.contadino, hair: '#8a8a94', coat: '#3a4a6a', hat: 'basco', hatc: '#2c3448' },
});
