// Dopo una sconfitta: un consiglio ricavato da com'è andata, e la possibilità di cambiare squadra prima di riprovare.
import { S, bloccato } from './state.js';
import { CHARS, SKILLS, ITEMS } from './data/chars.js';
const TEME = { terra: 'la terra', acqua: 'l\'acqua', fuoco: 'il fuoco', vento: 'il vento', tempo: 'le arti del tempo', luce: 'la luce' };
const conosce = (id, el) => (CHARS[id]?.sk || []).some(([k, lv]) => lv <= (S.roster[id]?.lv || 0) && SKILLS[k]?.el === el && SKILLS[k].pow);
const cura = id => (CHARS[id]?.sk || []).some(([k, lv]) => lv <= (S.roster[id]?.lv || 0) && (SKILLS[k]?.heal || SKILLS[k]?.quota));
// La squadra si può cambiare solo nella storia principale, quando la scena non la impone
export const puoCambiare = b => !S.storia && !bloccato() && !b.core.f.tut && Object.keys(S.roster).length > 1;
// Quando la storia divide i compagni non arriva nessun altro: allora si cambia solo l'equipaggiamento
export const conRiserve = () => S.party.length >= 4 && Object.keys(S.roster).length > 4;
export function consiglio(b) {
  const c = b.core, vivi = c.units.filter(u => u.side && u.pv > 0), capo = vivi.find(u => u.boss) || vivi.sort((x, y) => y.maxPv - x.maxPv)[0], fuori = puoCambiare(b) && conRiserve() ? Object.keys(S.roster).filter(k => !S.party.includes(k) && CHARS[k]) : [];
  if (c.squadra().length && c.meta) return ''; if (!capo) return '';
  // La regola di un capo (data/regole.js) e gli altri consigli, una volta per uno
  if (c.reg && (S.flags['perso_' + c.id] = (S.flags['perso_' + c.id] || 0) + 1) % 2) return c.reg.c;
  if (TEME[capo.weak]) { const in_ = S.party.filter(k => conosce(k, capo.weak)), out = fuori.filter(k => conosce(k, capo.weak)), e = TEME[capo.weak]; if (in_.length) return `${capo.name} teme ${e}. ${CHARS[in_[0]].name} può sfruttarlo.`; if (out.length) return `${capo.name} teme ${e}. ${CHARS[out[0]].name} può sfruttarlo, ma era a riposo.`; }
  if (!S.party.some(cura)) { const q = fuori.find(cura); if (q) return `Nessuno in squadra sa curare. ${CHARS[q].name} sì.`; }
  const poz = Object.keys(S.items).find(k => ITEMS[k]?.use === 'heal' && S.items[k] > 0); if (poz) return `Avevi ancora ${ITEMS[poz].name.toLowerCase()} nella borsa: usare un oggetto vale un turno.`;
  if (capo.gdMax) return 'Spezzare la guardia fa aspettare il nemico, e per un po\' subisce più danni.'; return '';
}
