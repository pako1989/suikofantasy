// Il gioco senza rete: accende sw.js, che salva da solo il codice; avvisa quando una versione nuova è pronta e, se si vuole, scarica ritratti, quadri e musiche.
import { SCHIZZI } from './data/schizzi.js';
import { VERSION } from './version.js';
import { ANIME } from './data/ritratti.js';
import { TRACKS } from './data/music.js';
import { ILLUSTRAZIONI } from './data/illustrazioni.js';
import { IMMAGINI, filmatiImg } from './filmato.js';
const MEDIA = 'suikofantasy-media';
export const sipuo = () => 'serviceWorker' in navigator && 'caches' in self && (location.protocol === 'https:' || location.hash === '#rete');
// Salva quello che manca. Restituisce quanti file non sono arrivati
async function metti(L, passo) {
  const m = await caches.open(MEDIA), Q = [...new Set(L)]; let i = 0, fatti = 0, persi = 0;
  await Promise.all(Array.from({ length: 5 }, async () => { while (i < Q.length) { const u = Q[i++]; try { if (!await m.match(u)) await m.add(u); } catch { persi++; } passo?.(++fatti / Q.length); } }));
  return persi;
}
export const tutto = () => [...Object.entries(ANIME).flatMap(([n, L]) => ['', ...L].map(u => `ritratti/${n}${u ? '_' + u : ''}.webp`)), ...Object.keys(TRACKS).map(n => `audio/${n}.mp3`), ...Object.keys(ILLUSTRAZIONI).map(n => `quadri/${n}.webp`), ...Object.keys(ILLUSTRAZIONI).filter(n => n.startsWith('a_')).map(n => `quadri/c_${n.slice(2)}.webp`), 'quadri/mondo.webp', ...SCHIZZI.map(q => `quadri/z_${q.id}.webp`), ...IMMAGINI, ...filmatiImg()];
export const mancano = async () => { const m = await caches.open(MEDIA), ho = new Set((await m.keys()).map(q => new URL(q.url).pathname)); return tutto().filter(u => !ho.has(new URL(u, location.href).pathname)).length; };
// Una versione nuova già scaricata, che aspetta. Se la pagina è già quella nuova subentra in silenzio, altrimenti si propone nel titolo.
// Se era già pronta all'apertura ci pensa index.html, prima di caricare il resto
let attesa = null; export const nuova = () => attesa?.v;
const chiede = w => new Promise(si => { const c = new MessageChannel(); c.port1.onmessage = e => si(e.data); w.postMessage('versione', [c.port2]); setTimeout(si, 3000); });
async function pronta(w) { const v = await chiede(w); if (v === VERSION) w.postMessage('passa'); else if (v) { attesa = { v, w }; dispatchEvent(new Event('versionenuova')); } }
export function aggiorna() { if (!attesa) return; navigator.serviceWorker.addEventListener('controllerchange', () => location.reload(), { once: true }); attesa.w.postMessage('passa'); }
export async function avvia() {
  if (!sipuo()) return; try {
    const sw = navigator.serviceWorker, r = await sw.register('sw.js'), segui = w => w?.addEventListener('statechange', () => { if (w.state === 'installed' && sw.controller) pronta(w); });
    if (r.waiting && sw.controller) pronta(r.waiting); segui(r.installing); r.addEventListener('updatefound', () => segui(r.installing));
    let ieri = Date.now(); document.addEventListener('visibilitychange', () => { if (!document.hidden && Date.now() - ieri > 36e5) { ieri = Date.now(); r.update().catch(() => {}); } }); // l'app resta aperta in sottofondo per giorni
    await sw.ready; self.retePronta = 1; if (!r.installing && !r.waiting) r.update().catch(() => {}); // dopo uno scaricamento fallito il browser, da solo, non riprova subito
  } catch { /* senza rete o senza spazio: si gioca lo stesso */ }
}
export async function scarica(passo) { navigator.storage?.persist?.().catch(() => {}); return metti(tutto(), passo); }
