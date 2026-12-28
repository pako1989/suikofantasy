// Le parole che si possono toccare in un dialogo della storia principale: luoghi, popoli, usanze e persone che hanno una voce nel Diario.
// Compaiono solo se la voce è già visibile, quindi non anticipano niente. ['voce', espressione]
import { S } from '../state.js';
import { persone, mondo, nuova } from './diario.js';
const P = [
  ['m.falco', 'Forte Falco'], ['m.sussurri', 'Bosco dei Sussurri'], ['m.ponteluce', 'Ponteluce'], ['m.rocca', 'Rocca'], ['m.brina', 'Selva di Brina'], ['m.valico', 'Valico di Brina'], ['m.varco', 'Varco Grigio'], ['m.portoventa', 'Portoventa'], ['m.malanotte', 'Malanotte'], ['m.vostrad', 'Vostrad'], ['m.altariva', 'Altariva'], ['m.specchi', 'Palazzo dei Cento Specchi'], ['m.lume', 'Monte Lume'], ['m.bivio', 'Sant\'Orso'], ['m.vetraia', 'Vetraia'], ['m.torre', 'torre bianca'], ['m.marca', 'Marca'],
  ['m.compagnia', 'Compagnia del Falco'], ['m.martello', 'Compagnia del Martello'], ['m.lancia', 'Terza Lancia'], ['m.gilda', 'Gilda'], ['m.vetroS', 'Scuola di Vetro'], ['m.banco', 'San Corsaro'], ['m.inquisizione', 'Inquisizione'], ['m.kharsa', 'Kharsa|Impero'], ['m.valmora', 'Valmora|Lega'],
  ['m.lanterne', 'Festa delle Lanterne'], ['m.tregua', 'Tregua d\'Inverno'], ['m.colleferro', 'Colle Ferro'], ['m.ecoliti', 'ecolit[ie]|Ecolit[ie]'], ['m.sonnolina', 'sonnolina'], ['m.mietitore', 'Mietitore'], ['m.telaioP', 'Telaio'],
  ['p.ilaria', 'Ilaria'], ['p.holt', 'Holt'], ['p.celeste', 'Celeste'], ['p.berto', 'Berto'], ['p.orso', 'Maestro Orso'], ['p.lina', 'Lina'], ['p.gualtiero', 'Gualtiero'], ['p.kasimir', 'Kasimir'], ['p.selene', 'Selene'], ['p.zaira', 'Zaira'], ['p.runa', 'Runa'], ['p.goran', 'Goran'], ['p.ottavia', 'Ottavia'], ['p.fosco', 'Fosco'], ['p.dragan', 'Dragan'], ['p.saya', 'Saya'], ['p.amalia', 'Amalia'], ['p.jun', 'Jun'], ['p.oreste', 'Oreste'], ['p.ruben', 'Ruben'], ['p.sarn', 'Sarn'], ['p.livia', 'Livia'], ['p.cardo', 'Cardo'], ['p.imperatore', 'Imperatore'], ['p.bastiano', 'Bastiano'],
].map(([k, r]) => [k, new RegExp(`(?<![\\p{L}\\p{N}])(?:${r})(?![\\p{L}\\p{N}])`, 'u')]);
export const VOCI_PAROLE = P.map(q => q[0]);
export const voceDi = k => [...persone(), ...mondo()].find(v => v.k === k);
// Dove sono le parole in un testo: [inizio, fine, voce]. Con `solo` restano quelle con qualcosa di nuovo da leggere, tre volte al massimo; chi viaggia con noi non serve segnarlo
export function parole(t, solo) {
  if (S.storia || !S.flags) return []; let V; const L = [];
  for (const [k, r] of P) { const m = r.exec(t); if (!m) continue; V ||= new Map([...persone(), ...mondo()].map(v => [v.k, v])); const v = V.get(k); if (!v || !v.righe.length || solo && (k[0] === 'p' && S.roster?.[k.slice(2)] || !nuova(v) || (S.segnate?.[k + v.righe.length] || 0) >= 3)) continue; L.push([m.index, m.index + m[0].length, k, v.righe.length]); }
  L.sort((a, b) => a[0] - b[0] || b[1] - a[1]); const R = []; for (const q of L) if (!R.length || q[0] >= R[R.length - 1][1]) R.push(q);
  if (solo) for (const q of R) (S.segnate ||= {})[q[2] + q[3]] = (S.segnate[q[2] + q[3]] || 0) + 1; return R;
}
