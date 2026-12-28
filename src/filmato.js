// Il filmato d'apertura, prima del titolo: immagini a strati che si muovono sulle battute della sigla (`sigla` in data/music.js).
// Parte da solo la prima volta (opts.visto), poi dal pulsante nel titolo; opts.filmato: 0 una volta, 1 a ogni avvio, 2 mai. Nei browser guidati da un programma non parte, salvo con #filmato.
import { ui, el, esc, auto } from './ui.js';
import { Audio } from './audio.js';
import { TRACKS } from './data/music.js';
import { S, opts, saveOpts } from './state.js';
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
  await proietta('sigla', FINE, 'Filmato d\'apertura', sigla, primo);
}
// Il proiettore: `monta` riceve gli attrezzi e mette le scene al loro posto; i tempi sono in battute del brano. Finisce da solo o con «Salta»
export async function proietta(brano, FINE, nome, monta, primo) {
  const d = el('div', '#filmato', '', ui.root), MS = (TRACKS[brano].m || 16) * 15 / TRACKS[brano].bpm * 1000; d.setAttribute('role', 'dialog'); d.setAttribute('aria-label', nome);
  // Il telefono dà la musica solo dopo un tocco
  if (primo && !Audio.sveglia) { const p = el('button', 'via', '<span class="logo"><small>Suikofantasy</small>Il Centesimo Rintocco</span><i>Tocca per cominciare</i>', d); await new Promise(r => { p.onclick = r; }); Audio.init(); p.remove(); }
  Audio.music(null); await Promise.race([Audio.prepara(brano), attesa(4000)]);
  return new Promise(fine => {
    const A = [], gira = [], T = b => b * MS, forte = opts.lampi ?? 1, m = (e, k, da, a, o = {}) => { const x = e.animate(k, { delay: T(da), duration: T(a - da), fill: 'both', easing: 'linear', ...o }); A.push(x); return x; };
    // Una scena si vede solo fra due battute
    const scena = (c, da, a, h = '') => { const s = el('div', 'sc ' + c, h, d); s.style.visibility = 'hidden'; m(s, [{ visibility: 'visible' }, { visibility: 'visible' }], da, a, { fill: 'none' }); return s; };
    const sfondo = (s, n, k, da, a, o) => { const i = el('div', 'bg', '', s); i.style.backgroundImage = `url(${url(n)})`; m(i, k, da, a, o); return i; };
    // Un quadro quadrato su cui si muove la camera: ogni punto è [x, y, ingrandimento, quando da 0 a 1]. Vale in verticale e in orizzontale, anche se si gira il telefono a metà
    const camera = (s, n, P, da, a, o) => {
      const i = el('div', 'quadro', '', s); i.style.backgroundImage = `url(${url(n)})`;
      const K = () => { const w = innerWidth, h = innerHeight, M = Math.max(w, h); return P.map(([x, y, z, q], j) => ({ offset: q ?? j / (P.length - 1), transform: `translate(${Math.min(0, Math.max(w - M * z, w / 2 - x * M * z))}px,${Math.min(0, Math.max(h - M * z, h / 2 - y * M * z))}px) scale(${z})` })); };
      const x = m(i, K(), da, a, o); gira.push(() => x.effect.setKeyframes(K())); return i;
    };
    // Una luce che trema sopra un quadro: posizione e raggio in frazioni dell'immagine
    const luce = (i, x, y, r, col, f, da, a, v = 5) => { const l = el('i', 'luce', '', i); l.style.cssText = `left:${(x - r) * 100}%;top:${(y - r) * 100}%;width:${r * 200}%;height:${r * 200}%;background:radial-gradient(circle,${col},transparent 68%)`; const n = Math.max(2, Math.round((a - da) * v)); m(l, Array.from({ length: n + 1 }, () => ({ opacity: f * (.6 + Math.random() * .4) })), da, a); };
    const lampo = (b, f = .8, c = '#fff') => { const l = el('i', 'lampo', '', d); l.style.background = c; m(l, [{ opacity: f * forte }, { opacity: 0 }], b, b + .8, { easing: 'ease-out', fill: 'none' }); };
    const pulviscolo = (s, n, col, da, a, su = 1) => { for (let i = 0; i < n; i++) { const g = el('i', 'gr', '', s), z = 2 + Math.random() * 5; g.style.cssText = `left:${Math.random() * 100}%;top:${20 + Math.random() * 90}%;width:${z}px;height:${z}px;background:${col}`; m(g, [{ transform: 'none', opacity: 0 }, { opacity: .9, offset: .3 }, { transform: `translate(${Math.random() * 60 * su - 30 * su}px,${(-80 - Math.random() * 160) * su}px)`, opacity: 0 }], da, a); } };
    const neve = (s, n, da, a) => { for (let i = 0; i < n; i++) { const g = el('i', 'gr', '', s), z = 2 + Math.random() * 4; g.style.cssText = `left:${Math.random() * 115 - 5}%;top:${Math.random() * 90 - 25}%;width:${z}px;height:${z}px;background:#fff`; m(g, [{ transform: 'none', opacity: 0 }, { opacity: .85, offset: .15 }, { opacity: .85, offset: .8 }, { transform: `translate(${-20 - Math.random() * 60}px,${120 + Math.random() * 260}px)`, opacity: 0 }], da, a); } };
    const buio = (s, da, a, f = [1, 0]) => m(el('i', 'buio', '', s), f.map(opacity => ({ opacity })), da, a), frase = (s, t, da, a) => m(el('p', 'frase', esc(typeof t === 'function' ? t() : t), s), [{ opacity: 0 }, { opacity: 1, offset: .25 }, { opacity: 1, offset: .8 }, { opacity: 0 }], da, a);
    monta({ d, m, scena, sfondo, camera, luce, lampo, pulviscolo, neve, buio, frase });
    el('i', 'bande', '', d); const salta = el('button', 'btn win salta', 'Salta', d); let finito = 0; const volta = () => gira.forEach(f => f());
    const vista = () => { for (const a of A) document.hidden ? a.pause() : a.play(); clearTimeout(tm); if (!document.hidden) tm = setTimeout(chiudi, T(FINE) - (A[0].currentTime || 0)); }, tasto = e => { if (['Escape', 'Enter', ' '].includes(e.key)) { e.stopPropagation(); e.preventDefault(); chiudi(); } };
    const chiudi = () => { if (finito) return; finito = 1; clearTimeout(tm); document.removeEventListener('visibilitychange', vista); removeEventListener('keydown', tasto, true); removeEventListener('resize', volta); for (const a of A) a.pause(); d.style.pointerEvents = 'none'; const f = d.animate([{ opacity: 1 }, { opacity: 0 }], { duration: 450, fill: 'forwards' }); setTimeout(() => { for (const a of A) a.cancel(); f.cancel(); d.remove(); }, 440); fine(); };
    let tm = setTimeout(chiudi, T(FINE)); document.addEventListener('visibilitychange', vista); addEventListener('keydown', tasto, true); addEventListener('resize', volta); salta.onclick = e => { e.stopPropagation(); chiudi(); }; Audio.music(brano); d.vai = t => { clearTimeout(tm); for (const a of A) { a.pause(); a.currentTime = t; } }; // vai: per le prove e le schermate
  });
}
// La sigla d'apertura, sulle battute di `sigla`
function sigla({ d, m, scena, sfondo, lampo, pulviscolo }) {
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
}

// ---------------------------------------------------------------- I filmati dentro la storia: `C.filmato(id)` da una scena, e poi dal Diario. ATTENZIONE: contengono la trama.
// se: condizione per rivederlo dal Diario (come in diario.js). Immagini quadrate quadri/f_<nome>.webp, 1280 x 1280. Il brano è uno spartito di music.js che dura quanto il filmato.
export const FILMATI = {
  fuoco: { t: 'La notte delle lanterne', sotto: 'Capitolo 1', se: 'fuocoVisto', brano: 'filmFuoco', fine: 9.6, img: ['c1_lanterne', 'c1_paese', 'c1_soldati', 'c1_torcia', 'c1_fuoco'], monta({ scena, camera, luce, lampo, pulviscolo, buio, frase }) {
    // Le lanterne se ne vanno verso il ponte
    let s = scena('', 0, 2.5), q = camera(s, 'c1_lanterne', [[.42, .8, 1.35], [.52, .5, 1.12]], 0, 2.6, { easing: 'cubic-bezier(.4,0,.4,1)' }); for (const [x, y, r] of [[.155, .87, .13], [.435, .87, .13], [.845, .8, .11], [.35, .72, .09], [.54, .665, .08]]) luce(q, x, y, r, 'rgba(255,170,70,.55)', .8, 0, 2.5, 2); pulviscolo(s, 10, '#ffd890', 0, 2.5); buio(s, 0, .7); buio(s, 2.15, 2.5, [0, 1]);
    // Il paese dorme
    s = scena('', 2.5, 4.5); camera(s, 'c1_paese', [[.3, .3, 1.3], [.6, .5, 1.12]], 2.5, 4.6, { easing: 'cubic-bezier(.3,0,.5,1)' }); buio(s, 2.5, 2.9); frase(s, 'Dormivano tutti.', 2.8, 4.4);
    // Quasi tutti: a ogni passo la terra trema un poco
    s = scena('', 4.5, 6.5); q = camera(s, 'c1_soldati', Array.from({ length: 17 }, (_, i) => [.3 + i * .025, .52 + (i % 2 ? .008 : 0), 1.22]), 4.5, 6.5); luce(q, .5, .45, .5, 'rgba(255,120,40,.35)', .8, 4.5, 6.5, 6); pulviscolo(s, 14, '#ffb060', 4.5, 6.5, 1.5); buio(s, 4.5, 4.7); frase(s, 'Quasi tutti.', 4.9, 6.4);
    // La torcia
    s = scena('', 6.5, 7.5); q = camera(s, 'c1_torcia', [[.5, .55, 1.1], [.38, .34, 1.5]], 6.5, 7.5, { easing: 'cubic-bezier(.6,0,.9,.6)' }); luce(q, .36, .24, .34, 'rgba(255,150,40,.7)', .9, 6.5, 7.5, 9); pulviscolo(s, 24, '#ffb050', 6.5, 7.5, 2);
    // Il fuoco
    lampo(7.5, .75, '#ff9a40'); s = scena('', 7.5, 9.6); q = camera(s, 'c1_fuoco', [[.5, .42, 1.6], [.5, .5, 1.04, .6], [.5, .52, 1.02]], 7.5, 9.6, { easing: 'cubic-bezier(.1,.7,.3,1)' }); luce(q, .5, .45, .5, 'rgba(255,110,30,.5)', .9, 7.5, 9.6, 8); pulviscolo(s, 46, '#ffa040', 7.5, 9.6, 2.4); buio(s, 9, 9.6, [0, 1]);
  } },
  // Prima del valico: due eserciti, una macchina, e quelli in mezzo
  valico: { t: 'Due braccia di larghezza', sotto: 'Capitolo 2', se: 'battaglia', brano: 'filmValico', fine: 9.6, img: ['c2_passo', 'c2_eserciti', 'c2_macchina', 'c2_crinale'], monta({ scena, camera, luce, pulviscolo, neve, buio, frase, lampo }) {
    let s = scena('', 0, 1.8), q = camera(s, 'c2_passo', [[.5, .35, 1.08], [.5, .55, 1.3]], 0, 1.8, { easing: 'cubic-bezier(.4,0,.7,1)' }); neve(s, 14, 0, 1.8); buio(s, 0, .7);
    s = scena('', 1.8, 3.5); q = camera(s, 'c2_eserciti', [[.3, .6, 1.35], [.6, .5, 1.12]], 1.8, 3.5); neve(s, 20, 1.8, 3.5); buio(s, 1.8, 2.1); frase(s, 'Quattromila uomini, un passo solo.', 1.9, 3.45);
    s = scena('', 3.5, 6); q = camera(s, 'c2_macchina', [[.5, .8, 1.35], [.5, .38, 1.2]], 3.5, 6, { easing: 'cubic-bezier(.4,0,.5,1)' }); luce(q, .5, .45, .3, 'rgba(90,240,255,.55)', .9, 3.5, 6, 2); pulviscolo(s, 20, '#8af4ff', 3.5, 6, 1.6); buio(s, 3.5, 3.8); lampo(3.5, .3, '#8af4ff');
    s = scena('', 6, 9.6); camera(s, 'c2_crinale', [[.5, .6, 1.5], [.5, .5, 1.06]], 6, 9.6, { easing: 'cubic-bezier(.2,.5,.3,1)' }); neve(s, 30, 6, 9.6); buio(s, 6, 6.4); frase(s, () => S.flags.aperta ? 'In mezzo, in centodieci.' : 'In mezzo, in trenta.', 6.5, 8.8); buio(s, 9, 9.6, [0, 1]);
  } },
  // La sera del ballo
  ballo: { t: 'Fino a mezzanotte', sotto: 'Capitolo 3', se: 'ballo', brano: 'filmBallo', fine: 16.8, img: ['c3_palazzo', 'c3_specchi', 'c3_maschere', 'c3_cornice'], monta({ scena, camera, luce, pulviscolo, neve, buio, frase }) {
    let s = scena('', 0, 5), q = camera(s, 'c3_palazzo', [[.7, .7, 1.4], [.5, .48, 1.08]], 0, 5, { easing: 'cubic-bezier(.3,0,.4,1)' }); neve(s, 34, 0, 5); buio(s, 0, 1); frase(s, 'Per una notte sola, nessuna guerra.', 1.2, 4.6);
    s = scena('', 5, 9); q = camera(s, 'c3_specchi', [[.3, .4, 1.25], [.7, .45, 1.25]], 5, 9); luce(q, .5, .4, .5, 'rgba(255,200,110,.4)', .8, 5, 9, 2); pulviscolo(s, 16, '#ffe0a0', 5, 9); buio(s, 5, 5.6);
    s = scena('', 9, 13); camera(s, 'c3_maschere', [[.4, .4, 1.5], [.5, .5, 1.1]], 9, 13, { easing: 'cubic-bezier(.2,0,.4,1)' }); pulviscolo(s, 20, '#fff0c8', 9, 13); buio(s, 9, 9.4); frase(s, 'Fino a mezzanotte.', 9.8, 12.6);
    s = scena('', 13, 16.8); q = camera(s, 'c3_cornice', [[.5, .5, 1.05], [.5, .42, 1.7]], 13, 16.8, { easing: 'cubic-bezier(.5,0,.8,.8)' }); buio(s, 13, 13.8); buio(s, 16, 16.8, [0, 1]);
  } },
  // Dopo il Coro: i nomi
  nomi: { t: 'Fino al mattino', sotto: 'Capitolo 4', se: 'fine4', brano: 'filmNomi', fine: 9.6, img: ['c4_vetro', 'c4_salgono', 'c4_elmi', 'c4_alba'], monta({ scena, camera, luce, pulviscolo, buio, frase }) {
    let s = scena('', 0, 2.5), q = camera(s, 'c4_vetro', [[.5, .7, 1.3], [.5, .45, 1.12]], 0, 2.5, { easing: 'cubic-bezier(.3,0,.5,1)' }); luce(q, .5, .45, .4, 'rgba(120,200,255,.45)', .8, 0, 2.5, 1.5); pulviscolo(s, 16, '#bfe8ff', 0, 2.5); buio(s, 0, .7); frase(s, 'Ognuno disse un nome.', .7, 2.4);
    s = scena('', 2.5, 5); camera(s, 'c4_salgono', [[.5, .75, 1.3], [.5, .3, 1.15]], 2.5, 5, { easing: 'cubic-bezier(.4,0,.5,1)' }); pulviscolo(s, 44, '#ffe9b0', 2.5, 5, 2); buio(s, 2.5, 2.9);
    s = scena('', 5, 7.5); camera(s, 'c4_elmi', [[.3, .7, 1.3], [.6, .45, 1.15]], 5, 7.5); pulviscolo(s, 30, '#ffe9b0', 5, 7.5, 1.6); buio(s, 5, 5.4); frase(s, 'Da una parte e dall\'altra.', 5.4, 7.3);
    s = scena('', 7.5, 9.6); camera(s, 'c4_alba', [[.5, .4, 1.3], [.5, .55, 1.08]], 7.5, 9.6, { easing: 'cubic-bezier(.2,.4,.3,1)' }); pulviscolo(s, 12, '#fff4c8', 7.5, 9.6); buio(s, 7.5, 8); buio(s, 9.1, 9.6, [0, 1]);
  } },
  // In cima alla scala
  torre: { t: 'La stessa torre', sotto: 'Capitolo 5', se: 'vetta', brano: 'filmTorre', fine: 9.6, img: ['c5_torre', 'c5_porte', 'c5_campana', 'c5_fili'], monta({ scena, camera, luce, pulviscolo, buio, frase, lampo }) {
    let s = scena('', 0, 3), q = camera(s, 'c5_torre', [[.5, .9, 1.5], [.5, .3, 1.2]], 0, 3, { easing: 'cubic-bezier(.4,0,.5,1)' }); buio(s, 0, .7); frase(s, 'Novantanove volte la stessa torre.', .7, 2.8);
    s = scena('', 3, 5); camera(s, 'c5_porte', [[.25, .5, 1.25], [.75, .5, 1.25]], 3, 5); pulviscolo(s, 16, '#fff0c8', 3, 5); buio(s, 3, 3.4);
    s = scena('', 5, 7); q = camera(s, 'c5_campana', [[.5, .75, 1.4], [.5, .4, 1.1]], 5, 7, { easing: 'cubic-bezier(.3,0,.4,1)' }); pulviscolo(s, 18, '#dfe8ff', 5, 7); buio(s, 5, 5.4); frase(s, 'Stessa campana.', 5.3, 6.9);
    lampo(7, .6, '#fff4dc'); s = scena('', 7, 9.6); q = camera(s, 'c5_fili', [[.5, .5, 1.7], [.5, .5, 1.05]], 7, 9.6, { easing: 'cubic-bezier(.1,.6,.3,1)' }); luce(q, .5, .5, .3, 'rgba(255,240,210,.5)', .9, 7, 9.6, 1.5); pulviscolo(s, 20, '#ffe9b0', 7, 9.6); buio(s, 9, 9.6, [0, 1]);
  } },
};
export const filmatiImg = () => Object.values(FILMATI).flatMap(f => f.img.map(url));
const pronti = {}; const prepara = id => pronti[id] ||= Promise.all(FILMATI[id].img.map(n => { const i = new Image(); i.src = url(n); return i.decode().then(() => i); })).catch(e => { delete pronti[id]; throw e; });
// Si scaricano prima, mentre si gioca la scena che precede: se non arrivano, la storia va avanti senza
export const inArrivo = id => { if (!auto.on && opts.film !== 0) prepara(id).catch(() => {}); };
export async function filmatoStoria(id, rivisto) {
  const f = FILMATI[id]; if (auto.on) { auto.log?.('FILMATO', id); return; } if (!rivisto && (opts.film === 0 || navigator.webdriver && !globalThis.filmatiProva)) return;
  try { await Promise.race([prepara(id), attesa(rivisto ? 15000 : 5000).then(() => { throw Error('lento'); })]); } catch { if (rivisto) ui.toast('Il filmato non è ancora sul telefono: serve la rete.'); return; }
  await proietta(f.brano, f.fine, f.t, f.monta);
}
