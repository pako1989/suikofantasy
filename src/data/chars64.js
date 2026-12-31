// Il primo nome: Holt da giovane, la sergente Loris, i lupi e il solo scontro della storia.
import { CHARS, COMBOS, SKILLS, ENEMIES, FIGHTS } from './chars.js';
import './chars6.js';
import '../coreo64.js';
Object.assign(CHARS, {
  holtPn: { ...CHARS.holt, full: 'Holt', role: 'Guardia di Forte Falco', ris: 'ultimaguardiaPn', bio: 'Ventisette anni, due occhi, uno stivale sbagliato. Da stasera tiene il registro.' },
  lorisPn: { name: 'Loris', full: 'Sergente Loris', role: 'Sergente di Forte Falco', st: { pv: [168, 19], pe: [44, 3.6], atk: [24, 3.2], dif: [18, 2.5], mag: [16, 2], res: [15, 2.1], vel: [12, .7] }, mov: 3, rng: 1, sk: [['stampellaPn', 1], ['zuppaPn', 1]], ris: 'congedoPn', bio: 'Tiene il registro da undici anni. Il ginocchio parte domani, e lei con lui.' },
});
COMBOS.push({ id: 'duelanternePn', pair: ['holtPn', 'lorisPn'], name: 'Due Lanterne', pow: 2.8, area: 1, delay: 20, el: 'fuoco', d: 'Lei fa luce da una parte. Lui è già dall\'altra.' });
Object.assign(SKILLS, {
  stampellaPn: { name: 'Stampella', kind: 'tec', ps: 22, pow: 1.8, range: 1, area: 0, delay: 14, fx: 'smash', d: 'Il ginocchio non regge. Il bastone sì.' },
  zuppaPn: { name: 'Prima Si Mangia', kind: 'arte', pe: 12, target: 'ally', heal: 1.6, range: 4, area: 1, cast: 4, fx: 'heal', d: 'Cura i compagni vicini. Il resto si vede dopo.' },
  congedoPn: { name: 'Ultima Notte in Servizio', kind: 'ris', pow: 4.3, range: 2, area: 1, el: 'terra', delay: 30, fx: 'smash', d: 'Domani parte. Stanotte no.' },
  ultimaguardiaPn: { ...SKILLS.ultimaguardia, name: 'Prima Guardia' },
  morsoPn: { name: 'Morso', kind: 'tec', ps: 0, pow: 1.35, range: 1, area: 0, fx: 'smash' },
});
const E = o => ({ mov: 4, rng: 1, ...o });
Object.assign(ENEMIES, {
  lupoPn: E({ name: 'Lupo del Confine', spr: 'lupo', lv: 5, pv: 104, atk: 27, dif: 11, mag: 8, res: 9, vel: 14, mov: 5, xp: 40, gold: 0, sk: [['morsoPn', .3]], weak: 'fuoco', branco: 'lupi' }),
  capoPn: E({ name: 'Il Capobranco', spr: 'lupoB', boss: 1, lv: 7, pv: 520, atk: 34, dif: 14, mag: 8, res: 12, vel: 13, mov: 5, xp: 120, gold: 0, sk: [['morsoPn', .4]], weak: 'fuoco', nota: 'Ha fame anche lui.' }),
});
Object.assign(FIGHTS, { lupiPn: { arena: 'boscoPn', clemente: 1.1, foes: [['capoPn', 6, 3], ['lupoPn', 7, 1], ['lupoPn', 7, 5]], music: 'battaglia', noflee: 1, fasi: [{ at: .5, sfx: 'smash', dice: [['lorisPn', 'Holt! Contali!'], ['holtPn', 'Ne manca uno!']] }] } });
