// L'ultima scena di una storia finita, battuta per battuta, da rileggere quando si vuole (src/epilogo.js). Prova: test/finali.cjs.
// ui.scena raccoglie battute, scelte e cartelli dall'ultimo momento libero; world.js la svuota appena si torna liberi di muoversi.
// Se ne tiene una per finale, compressa, e in tutto non più di SPAZIO caratteri: oltre, se ne va la più vecchia. I salvataggi vengono prima.
import { store } from './state.js';
import { ui } from './ui.js';
const MAX = 30000, SPAZIO = 400000, ELENCO = 'suikofantasy.scene', K = q => 'suikofantasy.scena.' + q;
// Che cosa è finito adesso: { id, n }. id 'gioco' è la storia principale, n il nome del finale; nelle altre il numero
export const fine = { ora: null };
export const finisce = (id, n) => { fine.ora = { id, n }; return fissaScena().catch(() => false); };
// Byte in testo e ritorno: 15 bit per carattere, lontano dai surrogati
const stringi = B => { let s = String.fromCharCode(B.length >> 15 | 256, (B.length & 32767) + 256), a = 0, n = 0; for (const b of B) { a = a << 8 | b; n += 8; if (n >= 15) { n -= 15; s += String.fromCharCode((a >> n & 32767) + 256); a &= (1 << n) - 1; } } return n ? s + String.fromCharCode((a << 15 - n & 32767) + 256) : s; };
const allarga = s => { const B = new Uint8Array((s.charCodeAt(0) & 255) << 15 | s.charCodeAt(1) - 256); let a = 0, n = 0, j = 0; for (let i = 2; i < s.length; i++) { a = a << 15 | s.charCodeAt(i) - 256; n += 15; while (n >= 8 && j < B.length) { n -= 8; B[j++] = a >> n & 255; a &= (1 << n) - 1; } } return B; };
const passa = async (B, F) => new Uint8Array(await new Response(new Blob([B]).stream().pipeThrough(F)).arrayBuffer());
// Troppo lunga: si tiene la fine
const taglia = L => { let n = 0, i = L.length; while (i && (n += L[i - 1].join('').length + 6) < MAX) i--; return L.slice(i); };
const elenco = () => { try { const L = JSON.parse(store.get(ELENCO)); return Array.isArray(L) ? L : []; } catch { return []; } };
export async function fissaScena() {
  if (!fine.ora) return false; const q = fine.ora.id + '.' + fine.ora.n, L = taglia(ui.scena); if (L.filter(r => r.length === 2).length < 2) return false; const t = JSON.stringify(L);
  let d = 'p' + t; if (self.CompressionStream) try { d = 'z' + stringi(await passa(new TextEncoder().encode(t), new CompressionStream('deflate-raw'))); } catch { /* resta com'è */ }
  const E = elenco().filter(r => r[0] !== q); let n = d.length; for (const r of E) n += r[1]; while (n > SPAZIO && E.length) { const [k, l] = E.shift(); store.del(K(k)); n -= l; }
  if (store.set(K(q), d) === false) { store.del(K(q)); return false; } E.push([q, d.length]); store.set(ELENCO, JSON.stringify(E)); return true;
}
export const cScena = (id, n) => !!store.get(K(id + '.' + n));
export async function leggiScena(id, n) { try { const d = store.get(K(id + '.' + n)); return JSON.parse(d[0] === 'z' ? new TextDecoder().decode(await passa(allarga(d.slice(1)), new DecompressionStream('deflate-raw'))) : d.slice(1)); } catch { return null; } }
