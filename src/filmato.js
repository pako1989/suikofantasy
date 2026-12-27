// Il filmato d'apertura, prima del titolo: immagini a strati che si muovono sulle battute della sigla (`sigla` in data/music.js).
// Parte da solo la prima volta (opts.visto), poi dal pulsante nel titolo; opts.filmato: 0 una volta, 1 a ogni avvio, 2 mai. Nei browser guidati da un programma non parte, salvo con #filmato.
import { ui, el, esc, auto } from './ui.js';
import { Audio } from './audio.js';
import { TRACKS } from './data/music.js';
import { opts, saveOpts } from './state.js';
export const BATTUTA = 240 / TRACKS.sigla.bpm * 1000, FINE = 25.4;
// Chi compare, due battute a testa: nome, immagine, colori dello sfondo, da che parte entra, punto alto del volto
const CHI = [['Aren', 'aren', '#1c3f78', '#e0563a', 1], ['Nives', 'nives', '#2e7f92', '#f2ead8', -1], ['Brando', 'brando', '#4a2a1c', '#e09a48', 1], ['Teo e Latta', 'teo', '#8a5a14', '#ffd25a', -1], ['Ione', 'ione', '#3a2f7e', '#9ae4ff', 1], ['Zaira', 'zaira', '#3c1c4e', '#f0a83a', -1]];
const url = n => `quadri/f_${n}.webp`; export const IMMAGINI = ['alba', 'campana', 'mondo', 'gruppo', ...CHI.map(c => c[1])].map(url);
const attesa = ms => new Promise(r => setTimeout(r, ms));
let caricate; const carica = () => caricate ||= Promise.all(IMMAGINI.map(u => { const i = new Image(); i.src = u; return i.decode().then(() => i); })).catch(e => { caricate = null; throw e; });
export async function apertura() {
  if (auto.on || opts.filmato === 2 || !opts.filmato && opts.visto || navigator.webdriver && location.hash !== '#filmato') return;
  try { await Promise.race([carica(), attesa(9000).then(() => { throw Error('lento'); })]); } catch { return; } // senza immagini si va al titolo, e ci si riprova la volta dopo
  opts.visto = 1; saveOpts(); await filmato(1);
}
export async function filmato(primo) {
  try { await carica(); } catch { ui.toast('Il filmato non è ancora sul telefono: serve la rete.'); return; }
  const d = el('div', '#filmato', '', ui.root); d.setAttribute('role', 'dialog'); d.setAttribute('aria-label', 'Filmato d\'apertura');
  // Il telefono dà la musica solo dopo un tocco
  if (primo && !Audio.sveglia) { const p = el('button', 'via', '<span class="logo"><small>Suikofantasy</small>Il Centesimo Rintocco</span><i>Tocca per cominciare</i>', d); await new Promise(r => { p.onclick = r; }); Audio.init(); p.remove(); }
  Audio.music(null); await Promise.race([Audio.prepara('sigla'), attesa(4000)]);
  return new Promise(fine => {
    const A = [], T = b => b * BATTUTA, forte = opts.lampi ?? 1, m = (e, k, da, a, o = {}) => { const x = e.animate(k, { delay: T(da), duration: T(a - da), fill: 'both', easing: 'linear', ...o }); A.push(x); return x; };
    // Una scena si vede solo fra due battute
    const scena = (c, da, a, h = '') => { const s = el('div', 'sc ' + c, h, d); s.style.visibility = 'hidden'; m(s, [{ visibility: 'visible' }, { visibility: 'visible' }], da, a, { fill: 'none' }); return s; };
    const sfondo = (s, n, k, da, a, o) => { const i = el('div', 'bg', '', s); i.style.backgroundImage = `url(${url(n)})`; m(i, k, da, a, o); return i; };
    const lampo = (b, f = .8, c = '#fff') => { const l = el('i', 'lampo', '', d); l.style.background = c; m(l, [{ opacity: f * forte }, { opacity: 0 }], b, b + .8, { easing: 'ease-out', fill: 'none' }); };
    const pulviscolo = (s, n, col, da, a) => { for (let i = 0; i < n; i++) { const g = el('i', 'gr', '', s), z = 2 + Math.random() * 5; g.style.cssText = `left:${Math.random() * 100}%;top:${20 + Math.random() * 90}%;width:${z}px;height:${z}px;background:${col}`; m(g, [{ transform: 'none', opacity: 0 }, { opacity: .9, offset: .3 }, { transform: `translate(${Math.random() * 60 - 30}px,${-80 - Math.random() * 160}px)`, opacity: 0 }], da, a); } };
    // 1. L'alba: dal cielo giù fino alla torre
    let s = scena('', 0, 4); sfondo(s, 'alba', [{ transform: 'scale(1.5) translateY(14%)' }, { transform: 'scale(1.18) translateY(-3%)' }], 0, 4.2, { easing: 'cubic-bezier(.3,0,.3,1)' }); pulviscolo(s, 14, '#fff2c8', 0, 4); { const n = el('i', 'buio', '', s); m(n, [{ opacity: 1 }, { opacity: 0 }], 0, 1.3); }
    // 2. La campana: oscilla e a ogni rintocco parte un'onda
    s = scena('', 4, 6); sfondo(s, 'campana', [{ transform: 'scale(1.3) rotate(-2.4deg)' }, { transform: 'scale(1.24) rotate(2.4deg)', offset: .5 }, { transform: 'scale(1.18) rotate(-2deg)' }], 4, 6, { easing: 'ease-in-out' }).style.transformOrigin = '50% 18%'; pulviscolo(s, 18, '#ffe0a0', 4, 6);
    for (const b of [4, 5]) { lampo(b, .55, '#ffe9b8'); for (const q of [0, .22]) { const o = el('i', 'onda', '', s); m(o, [{ transform: 'translate(-50%,-50%) scale(.2)', opacity: .9 }, { transform: 'translate(-50%,-50%) scale(3)', opacity: 0 }], b + q, b + q + 1, { easing: 'ease-out' }); } }
    // 3. Il mondo
    s = scena('', 6, 8); sfondo(s, 'mondo', [{ transform: 'scale(1.12) translateY(3%)' }, { transform: 'scale(1.55) translateY(8%)' }], 6, 8, { easing: 'cubic-bezier(.5,0,.8,.5)' }); lampo(6, .5);
    // 4. I sei protagonisti
    CHI.forEach(([nome, n, c1, c2, v], i) => {
      const b = 8 + i * 2, s = scena('chi' + (v < 0 ? ' sx' : ''), b, b + 2); s.style.setProperty('--a', c1); s.style.setProperty('--b', c2); lampo(b, .7);
      const r = el('i', 'righe', '', s); m(r, [{ transform: `translateX(0)` }, { transform: `translateX(${-v * 160}px)` }], b, b + 2); const o = el('img', 'ombra', '', s); o.alt = ''; o.src = url(n); m(o, [{ transform: `translateX(${-v * 34}%) scale(1.5)` }, { transform: `translateX(${-v * 20}%) scale(1.58)` }], b, b + 2);
      const p = el('img', 'fig', '', s); p.alt = ''; p.src = url(n); m(p, [{ transform: `translateX(${v * 110}%) scale(1.2)`, easing: 'cubic-bezier(.1,.9,.2,1)' }, { transform: `translateX(${v * 2}%) scale(1.04)`, offset: .2 }, { transform: `translateX(${-v * 2}%) scale(1.1)`, offset: .9, easing: 'ease-in' }, { transform: `translateX(${-v * 30}%) scale(1.3)` }], b, b + 2);
      const t = el('div', 'nome', `<b>${esc(nome)}</b>`, s); m(t, [{ transform: `translateX(${-v * 120}%)`, easing: 'cubic-bezier(.1,.9,.2,1)' }, { transform: 'none', offset: .24 }, { transform: `translateX(${v * 3}%)` }], b + .1, b + 2);
    });
    // 5. Tutti insieme, poi il titolo
    s = scena('ultima', 20, FINE); lampo(20, 1); sfondo(s, 'gruppo', [{ transform: 'scale(1.75) translateY(-19%)' }, { transform: 'scale(1.04) translateY(0)', offset: .5 }, { transform: 'none' }], 20, FINE, { easing: 'cubic-bezier(.2,.4,.2,1)' }); pulviscolo(s, 22, '#fff0c0', 20, FINE);
    m(el('i', 'velo', '', s), [{ opacity: 0 }, { opacity: 1 }], 21.6, 22.6);
    const l = el('div', 'logo', '<small>Suikofantasy</small>Il Centesimo Rintocco', s); lampo(22, .5, '#ffe9b8'); m(l, [{ opacity: 0, transform: 'scale(1.35)' }, { opacity: 1, transform: 'none' }], 22, 22.8, { easing: 'cubic-bezier(.1,.8,.2,1)' }); { const n = el('i', 'buio', '', d); m(n, [{ opacity: 0 }, { opacity: 1 }], FINE - .7, FINE); }
    el('i', 'bande', '', d); const salta = el('button', 'btn win salta', 'Salta', d); let finito = 0;
    const vista = () => { for (const a of A) document.hidden ? a.pause() : a.play(); clearTimeout(tm); if (!document.hidden) tm = setTimeout(chiudi, T(FINE) - (A[0].currentTime || 0)); }, tasto = e => { if (['Escape', 'Enter', ' '].includes(e.key)) { e.stopPropagation(); e.preventDefault(); chiudi(); } };
    const chiudi = () => { if (finito) return; finito = 1; clearTimeout(tm); document.removeEventListener('visibilitychange', vista); removeEventListener('keydown', tasto, true); for (const a of A) a.pause(); d.style.pointerEvents = 'none'; const f = d.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 450, fill: 'forwards' }); setTimeout(() => { for (const a of A) a.cancel(); f.cancel(); d.remove(); }, 440); fine(); };
    let tm = setTimeout(chiudi, T(FINE)); document.addEventListener('visibilitychange', vista); addEventListener('keydown', tasto, true); salta.onclick = e => { e.stopPropagation(); chiudi(); }; Audio.music('sigla'); d.vai = t => { clearTimeout(tm); for (const a of A) { a.pause(); a.currentTime = t; } }; // vai: per le prove e le schermate
  });
}
