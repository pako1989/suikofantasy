// Il gioco senza rete: accende sw.js, mette da parte i file già caricati da questa pagina e, se si vuole, scarica tutto il resto.
import { VERSION } from './version.js';
import { ANIME } from './data/ritratti.js';
import { TRACKS } from './data/music.js';
import { ILLUSTRAZIONI } from './data/illustrazioni.js';
const CODICE = 'suikofantasy-' + VERSION, MEDIA = 'suikofantasy-media', grande = u => /\/(ritratti|quadri|audio)\//.test(new URL(u, location.href).pathname);
export const sipuo = () => 'serviceWorker' in navigator && 'caches' in self && (location.protocol === 'https:' || location.hash === '#rete');
// Salva quello che manca. Restituisce quanti file non sono arrivati
async function metti(L, passo) {
  const c = await caches.open(CODICE), m = await caches.open(MEDIA), Q = [...new Set(L)]; let i = 0, fatti = 0, persi = 0;
  await Promise.all(Array.from({ length: 5 }, async () => { while (i < Q.length) { const u = Q[i++], k = grande(u) ? m : c; try { if (!await k.match(u)) await k.add(u); } catch { persi++; } passo?.(++fatti / Q.length); } }));
  return persi;
}
// La prima volta sw.js si accende a pagina già caricata: questi file li ha persi, quindi si salvano da qui
const pagina = () => ['./', 'index.html', 'manifest.webmanifest', 'icona-192.png', 'icona-512.png', 'src/duel.js', 'src/art/anime.js', ...performance.getEntriesByType('resource').map(e => e.name).filter(u => u.startsWith(location.origin) && !/\/sw\.js|\/api\//.test(u) && !grande(u))];
export const tutto = () => [...Object.entries(ANIME).flatMap(([n, L]) => ['', ...L].map(u => `ritratti/${n}${u ? '_' + u : ''}.webp`)), ...Object.keys(TRACKS).map(n => `audio/${n}.mp3`), ...Object.keys(ILLUSTRAZIONI).map(n => `quadri/${n}.webp`)];
export const mancano = async () => { const m = await caches.open(MEDIA), ho = new Set((await m.keys()).map(q => new URL(q.url).pathname)); return tutto().filter(u => !ho.has(new URL(u, location.href).pathname)).length; };
export async function avvia() { if (!sipuo()) return; try { await navigator.serviceWorker.register('sw.js'); await navigator.serviceWorker.ready; if (!await metti(pagina())) for (const n of await caches.keys()) if (n.startsWith('suikofantasy-') && n !== CODICE && n !== MEDIA) await caches.delete(n); self.retePronta = 1; } catch { /* senza rete o senza spazio: si gioca lo stesso */ } }
export async function scarica(passo) { navigator.storage?.persist?.().catch(() => {}); return metti([...pagina(), ...tutto()], passo); }
