// Gente di città con un volto suo. Prima usavano la figura e il nome degli abitanti di Ponteluce, che però erano altrove.
// Regola: gli aspetti di chi ha un nome (mercante è Ada, bimbo è Pico, donna è Sara, contadino è Ugo, anziano è Maestro Orso…) valgono solo per quella persona. Prova: test/passanti.cjs
import { LOOKS } from './looks.js';
import { STORY } from './story.js';
Object.assign(LOOKS, {
  orfanoP: { skin: '#f0c6a4', hair: '#b0582c', style: 'short', coat: '#7c7e88', pants: '#5a5048', eye: '#5a3a2a', child: 1 },
  strilloP: { skin: '#f0c6a4', hair: '#b08a4a', style: 'short', hat: 'basco', hatc: '#6a5444', coat: '#c4523e', pants: '#4a4654', eye: '#5a3a2a', child: 1 },
  bottegaiaP: { skin: '#f0c6a4', hair: '#2e2e3a', style: 'bun', coat: '#96803e', apron: '#e6dcc4', skirt: '#5c5230', eye: '#5a7a8a', fem: 1 },
  debitoreC: { skin: '#f0cdb0', hair: '#4e443a', style: 'short', coat: '#70664a', pants: '#4a443a', eye: '#5a4a3a', blush: 0 },
  stampatoreC: { skin: '#dcae8c', hair: '#dedee0', style: 'short', beard: '#e4e4e4', coat: '#6b8fc0', apron: '#a08c72', pants: '#4a4a56', eye: '#5a4030', old: 1 },
  filaK: { skin: '#f0c6a4', hair: '#746a66', style: 'bun', coat: '#8a3842', skirt: '#5a3a42', eye: '#6a7a86', fem: 1 },
  vecchioV: { skin: '#c89a7a', hair: '#e8e6e2', style: 'hood', hood: '#746660', beard: '#ecebe6', coat: '#746660', scarf: '#8a3a36', eye: '#6a86a0', old: 1 },
  pellicciaioK: { skin: '#d8ae90', hair: '#2e2e3a', style: 'slick', beard: '#2e2e3a', coat: '#76583f', cape: '#a2805e', pants: '#3e342e', wide: 1.2, eye: '#6a8aa0', blush: 0 },
  lomK: { skin: '#f4cfb0', hair: '#9a7456', style: 'short', coat: '#485c80', scarf: '#a05034', pants: '#3e3a46', eye: '#5a8aa0' },
  strilloA: { skin: '#f0c8aa', hair: '#30303e', style: 'short', coat: '#5c4a8c', scarf: '#ba923e', pants: '#3a3648', eye: '#5a7a90', child: 1 },
  merciaiaA: { skin: '#f4cdae', hair: '#a87c42', style: 'bun', coat: '#b24260', skirt: '#7a2e48', trim: '#e8c468', gem: '#e8c468', eye: '#4a8a5a', fem: 1 },
  viandanteB: { skin: '#f4cdae', hair: '#a87c42', style: 'ponytail', coat: '#c48e3e', skirt: '#6a5030', eye: '#4a8a5a', fem: 1 },
  carrettiereB: { skin: '#e8b48c', hair: '#c4703a', style: 'bald', beard: '#d07c40', coat: '#a64834', apron: '#d8c8a0', pants: '#4a4038', wide: 1.25, eye: '#5a3a2a' },
});
Object.assign(STORY.names, { orfanoP: 'Orfano', strilloP: 'Strillone', bottegaiaP: 'Bottegaia', debitoreC: 'Debitore', stampatoreC: 'Tipografo', filaK: 'Donna in fila', vecchioV: 'Vecchio di Vostrad', pellicciaioK: 'Pellicciaio', lomK: 'Signor Lom', strilloA: 'Strillone', merciaiaA: 'Merciaia', viandanteB: 'Viandante', carrettiereB: 'Carrettiere' });
