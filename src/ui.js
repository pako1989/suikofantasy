// Interfaccia in HTML: dialoghi, scelte, avvisi. Testi nitidi e adatti a ogni schermo.
import { portraitURL, miniatura, ciglia } from './art/portraits.js';
import { LOOKS } from './data/looks.js';
import { S, opts, eroe, saveOpts } from './state.js';
import { adesso, leggi } from './data/diario.js';
import { parole, voceDi } from './data/parole.js';
import { wait } from './util.js';
import { letta, segnaLetta } from './letto.js';
import { Audio } from './audio.js';
import { conChi, incontrati, schede } from './chi.js';
export const auto = { on: false, pick: () => 0 }; // usato dalle prove automatiche
const root = document.getElementById('ui');
export const el = (tag, cls = '', html = '', parent) => { const e = document.createElement(tag); if (cls) { if (cls[0] === '#') { const [i, ...c] = cls.slice(1).split(' '); e.id = i; if (c.length) e.className = c.join(' '); } else e.className = cls; } if (html) e.innerHTML = html; parent?.append(e); return e; };
// *parola* nei testi è corsivo: qui si separano le lettere dai segni
const corsivo = t => { const em = []; let s = '', i = 0; for (const m of String(t).matchAll(/\*([^*\n]+)\*/g)) { s += t.slice(i, m.index); em.push([s.length, s.length + m[1].length]); s += m[1]; i = m.index + m[0].length; } return [s + String(t).slice(i), em]; };
const scrivi = (n, s, em, a, b) => { if (!em.length) { n.textContent = s.slice(a, b); return; } n.textContent = ''; let i = a; for (const [x, y, k] of [...em, [b, b]]) { if (x > i) n.append(s.slice(i, Math.min(x, b))); const p = Math.max(x, a), q = Math.min(y, b); if (q > p) { const e = document.createElement(k ? 'span' : 'em'); if (k) { e.className = 'par'; e.dataset.k = k; } e.textContent = s.slice(p, q); n.append(e); } i = Math.max(i, Math.min(y, b)); if (x >= b) break; } };
export const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
// Lo stesso testo in HTML, con tutte le parole che hanno una voce nel Diario
const segna = t => { let s = '', i = 0; for (const [a, b, k] of opts.parole === 0 ? [] : parole(t)) { s += esc(t.slice(i, a)) + `<span class="par" data-k="${k}">${esc(t.slice(a, b))}</span>`; i = b; } return s + esc(t.slice(i)); };
// Il ritratto di chi parla respira e batte le ciglia (opts.vivi). Il respiro è uno solo per tutti: una battuta nuova lo riprende dov'era. `batte`: quando tocca al prossimo battito
let batte = 0;
function ritratto(pic) {
  if (!opts.vivi) return `<div class="rit"><img alt="" src="${pic}"></div>`; const ora = performance.now(), c = ciglia(pic); let pal = '';
  if (c) { const giro = 2600 + Math.random() * 2600; if (batte < ora + 250) batte = ora + 500 + Math.random() * 2200; pal = `<img class="pal" alt="" src="${c.src}" style="${c.stile};animation-duration:${giro | 0}ms;animation-delay:${batte - ora | 0}ms">`; }
  return `<div class="rit vivo" style="animation-delay:0s,-${ora % 4200 | 0}ms"><img alt="" src="${pic}">${pal}</div>`;
}
export const ui = {
  root, hud: null, adv: null, busy: false, log: [], scena: [], vicini: [],
  init() {
    for (const k of ['pointerup', 'pointercancel', 'blur']) addEventListener(k, () => { this.giu = 0; });
    const h = this.hud = el('div', '#hud', '', root); this.pad = el('div', '#pad', '<i></i>', h); this.ob = el('div', '#ob win', '', h); this.bmenu = el('button', '#bmenu win', '<svg viewBox="0 0 24 24" fill="none" stroke="#e8c477" stroke-width="2.4" stroke-linecap="round"><path d="M4 6h16M4 12h16M4 18h16"/></svg>', h); this.bmenu.setAttribute('aria-label', 'Menu'); this.bcura = el('button', '#bcura win hide', '<svg viewBox="0 0 24 24" fill="#ff8f8a" stroke="#ffd9c4" stroke-width="1.4"><path d="M12 20.5S3.5 15.4 3.5 9.3A4.6 4.6 0 0 1 12 6.8a4.6 4.6 0 0 1 8.5 2.5c0 6.1-8.5 11.2-8.5 11.2z"/></svg><span>Cura</span>', h); this.act = el('button', '#act win', 'Azione', h); this.hint = el('div', '#hint win hide', '', h); this.toasts = el('div', '#toasts', '', root); h.classList.add('hide');
  },
  showHud(v) { this.hud.classList.toggle('hide', !v); }, bars(v) { root.classList.toggle('bars', v); },
  objective(t) { const via = !!t && !!this.haVia?.(t); this.ob.innerHTML = t ? `<b>Obiettivo${via ? '<i aria-hidden="true"></i>' : ''}</b>${esc(t)}${this.favori?.(t) || ''}` : ''; this.ob.classList.toggle('hide', !t); this.ob.classList.toggle('tocca', via); via ? this.ob.setAttribute('role', 'button') : this.ob.removeAttribute('role'); },
  toast(t) { if (this.toasts.children.length > 3) this.toasts.firstChild.remove(); const e = el('div', 'toast win', t, this.toasts); setTimeout(() => e.remove(), 2800); },
  area(name, sub) { document.getElementById('zona')?.remove(); if (!name) return; const e = el('div', '#zona', (sub ? `<small>${esc(sub)}</small>` : '') + esc(name) + '<i></i>', root); setTimeout(() => e.remove(), 3400); },
  async say(who, name, ex, text, right) {
    let em; [text, em] = corsivo(text); const pp = auto.on || opts.parole === 0 ? [] : parole(text, 1).filter(q => !em.some(e => q[0] < e[1] && e[0] < q[1])); if (pp.length) { em = [...em, ...pp].sort((a, b) => a[0] - b[0]); if (!opts.toccate) { opts.toccate = 1; saveOpts(); this.toast('Le parole sottolineate si possono toccare: sono nel Diario.'); } }
    if (who && who !== eroe()) this.vicini = [who, ...this.vicini.filter(k => k !== who)].slice(0, 8);
    this.log.push([name, text]); if (this.log.length > 80) this.log.shift(); this.ricorda(name || '', text);
    if (auto.on) { auto.log?.(name, text); return; } const gia = this.sonda(text); if (this.salta) { this.endSay(); this.velo(); return wait(14); }
    let d = document.getElementById('dia'); if (!d) d = el('div', '#dia', '', root); d.className = (who || name ? '' : 'narr') + (right ? ' dx' : '') + (this.giu && performance.now() - this.giu > 650 ? ' corre' : '');
    const pic = who && LOOKS[who] ? portraitURL(who, ex) : null; d.innerHTML = `<div class="box win">${pic ? ritratto(pic) : ''}${name ? `<div class="nome win">${esc(name)}</div>` : ''}<span class="tx"></span><span class="av hide">▼</span></div>`; this.tastoRileggi(d); const nato = performance.now(); this.tastoAvanti(d, () => { if (done) conta(); }); if (gia) this.tastoSalta(d);
    const tx = d.querySelector('.tx'), av = d.querySelector('.av'); let done = false, i = 0, last = 0; const speed = [26, 50, 110, 1e6][opts.txt];
    const all = el('span'); all.style.visibility = 'hidden'; scrivi(all, text, em, 0, text.length); const shown = el('span'); tx.append(shown, all);
    let conta = () => {}, timer = 0; await new Promise(res => {
      // «Auto»: la battuta dopo arriva da sola, col tempo di leggere. Si ferma se si rilegge, se si apre una parola o se il gioco è nascosto
      conta = () => { clearInterval(timer); if (!opts.avanti) return; let ms = 1000 + text.length * 48, t0 = performance.now(); timer = setInterval(() => { const t = performance.now(); if (!d.isConnected) return clearInterval(timer); if (!this.rilegge && !document.hidden) ms -= t - t0; t0 = t; if (ms <= 0) { clearInterval(timer); this.adv?.(); } }, 120); };
      let raf; const fin = () => { i = text.length; scrivi(shown, text, em, 0, i); all.textContent = ''; done = true; av.classList.remove('hide'); conta(); };
      const step = t => { if (done) return; if (!last) last = t; const n = Math.floor((t - last) * speed / 1000); if (n > 0) { last = t; const o = i; i = Math.min(text.length, i + n); scrivi(shown, text, em, 0, i); scrivi(all, text, em, i, text.length); if (Math.floor(o / 3) !== Math.floor(i / 3)) Audio.voice(who || name); } if (i >= text.length) fin(); else raf = requestAnimationFrame(step); };
      raf = requestAnimationFrame(step); this.adv = () => { if (this.rilegge) return; if (!done) { cancelAnimationFrame(raf); fin(); } else { clearInterval(timer); this.adv = null; segnaLetta(text); res(); } }; this.corri(d); d.onpointerdown = e => { e.preventDefault(); const p = e.target.closest?.('.par'); if (p && performance.now() - nato > 450) { this.parola(p.dataset.k); d.querySelectorAll('.par').forEach(q => { if (q.dataset.k === p.dataset.k) q.className = ''; }); return; } this.giu = performance.now(); this.adv?.(); }; if (this.giu && performance.now() - this.giu > 650) this.adv();
    });
  },
  // Tenendo premuto sul riquadro le battute scorrono in fretta, finché si lascia o arriva una scelta
  corri(d) { clearInterval(this.corsa); this.corsa = setInterval(() => { if (!d.isConnected) { this.giu = 0; return clearInterval(this.corsa); } const v = !!this.giu && !this.rilegge && performance.now() - this.giu > 650; d.classList.toggle('corre', v); if (v) this.adv?.(); }, 90); },
  // Le battute già passate, da rileggere senza uscire dal dialogo
  tastoRileggi(p) { const b = el('button', 'rl win', 'Rileggi', p); b.onpointerdown = e => e.stopPropagation(); b.onclick = e => { e.stopPropagation(); Audio.sfx('ok'); this.rileggi(); }; return b; },
  tastoAvanti(p, poi) { const b = el('button', 'rl va win' + (opts.avanti ? ' on' : ''), 'Auto', p); b.setAttribute('aria-label', 'Avanzamento automatico dei dialoghi'); b.setAttribute('aria-pressed', !!opts.avanti); b.onpointerdown = e => e.stopPropagation(); b.onclick = e => { e.stopPropagation(); opts.avanti = opts.avanti ? 0 : 1; saveOpts(); b.classList.toggle('on', !!opts.avanti); b.setAttribute('aria-pressed', !!opts.avanti); Audio.sfx('ok'); poi(); }; return b; },
  // «Salta»: le battute già lette passano senza mostrarle, coperte da un velo; ci si ferma alla prima mai letta e a ogni scelta. Compare solo su una battuta già letta. Finché è acceso il mondo va di fretta (fast in world.js)
  salta: 0,
  tastoSalta(p) { const b = el('button', 'rl sa win', 'Salta', p); b.setAttribute('aria-label', 'Salta le battute già lette'); b.onpointerdown = e => e.stopPropagation(); b.onclick = e => { e.stopPropagation(); Audio.sfx('ok'); this.salta = 1; this.velo(); this.adv?.(); this.adv?.(); }; return b; },
  // Va chiesto prima di muovere chi parla: vero se la battuta era già letta, altrimenti da qui si torna al passo di sempre
  sonda(t) { const g = letta(corsivo(t)[0]); if (!g) this.salta = 0; return g; },
  velo() { let v = document.getElementById('velo'); if (!v) { v = el('div', '#velo', '<p>Salto quello che hai già letto</p><button class="btn">Ferma</button>', root); v.querySelector('.btn').onclick = () => { this.salta = 0; v.remove(); }; } clearTimeout(this.tVelo); this.tVelo = setTimeout(() => v.remove(), 260); },
  scopri() { clearTimeout(this.tVelo); document.getElementById('velo')?.remove(); },
  // La scheda di una parola toccata: le righe del Diario, senza uscire dal dialogo
  parola(k) {
    const v = voceDi(k); if (!v) return; const prima = this.rilegge, o = this.rilegge = el('div', '#parola', `<div class="win" role="dialog">${v.look && v.look !== 'vuoto' ? `<img alt="" src="${miniatura(v.look)}">` : ''}<div><small>${esc(v.ruolo || v.gruppo)}</small><h3>${esc(v.nome)}</h3>${v.righe.map(t => `<p>${esc(t)}</p>`).join('')}</div></div>`, root); leggi(v); Audio.sfx('ok'); const t0 = performance.now();
    const via = () => { removeEventListener('keydown', g, true); o.remove(); this.rilegge = prima; Audio.sfx('no'); }, g = e => { if (['Escape', 'Enter', 'Space', 'KeyZ', 'KeyX', 'KeyR'].includes(e.code)) { if (!e.repeat) via(); e.preventDefault(); e.stopPropagation(); } }; addEventListener('keydown', g, true); o.onclick = () => { if (performance.now() - t0 > 250) via(); };
  },
  rileggi() {
    if (this.rilegge) return; const L = this.log.slice(-60), o = this.rilegge = el('div', '#rileggi', `<div class="win"><header><div class="schede"><button class="on">Battute</button><button>${conChi() ? 'Chi è chi' : 'Chi e dove'}</button></div><button class="btn">Chiudi</button></header><main>${L.map(([n, t]) => n === '»' ? `<p class="sc">Hai scelto: ${esc(t)}</p>` : `<p${n ? '' : ' class="nr"'}>${n ? `<b>${esc(n)}</b>` : ''}${segna(t)}</p>`).join('')}</main></div>`, root), m = o.querySelector('main'), [A, B] = o.querySelectorAll('.schede button'), battute = m.innerHTML; m.scrollTop = m.scrollHeight;
    A.onclick = () => { m.innerHTML = battute; m.scrollTop = m.scrollHeight; A.className = 'on'; B.className = ''; }; B.onclick = () => { m.innerHTML = conChi() ? schede(incontrati(this.vicini), k => `src="${miniatura(k)}"`) : (S.storia ? [] : adesso(S.map, this.vicini)).map(v => `<div class="chi">${v.look ? `<img alt="" src="${miniatura(v.look)}">` : ''}<div><h3>${esc(v.nome)}</h3>${v.righe.map(t => `<p>${esc(t)}</p>`).join('')}</div></div>`).join('') || '<p class="nr">Nel Diario non c\'è ancora niente su chi sta parlando.</p>'; m.scrollTop = 0; A.className = ''; B.className = 'on'; };
    const via = () => { removeEventListener('keydown', k, true); o.remove(); this.rilegge = null; Audio.sfx('no'); }, k = e => { if (this.rilegge !== o) return; if (/^Arrow(Up|Down)$/.test(e.code)) m.scrollTop += e.code === 'ArrowUp' ? -60 : 60; else if (!['Escape', 'Enter', 'Space', 'KeyZ', 'KeyX', 'KeyR'].includes(e.code)) return; else if (!e.repeat) via(); e.preventDefault(); e.stopPropagation(); };
    addEventListener('keydown', k, true); o.querySelector('header > .btn').onclick = via; o.onclick = e => { const p = e.target.closest('.par'); if (p) return this.parola(p.dataset.k); if (e.target === o) via(); };
  },
  // L'ultima scena da rileggere a storia finita (src/scena.js): battute, scelte e, con tre voci, i cartelli
  ricorda(...r) { this.scena.push(r); if (this.scena.length > 1500) this.scena.shift(); },
  endSay() { document.getElementById('dia')?.remove(); this.adv = null; },
  // o.menu: domanda dei menu, che non fa parte del racconto e non finisce in Rileggi
  // Chi scorre in fretta i dialoghi non deve rispondere per sbaglio: le risposte si attivano dopo un attimo senza tocchi né tasti
  calma(s) {
    const B = [...s.querySelectorAll('button')], ms = 450; let t; s.classList.add('attesa'); for (const b of B) b.disabled = true;
    const via = () => { removeEventListener('keydown', di, true); s.removeEventListener('pointerdown', di); s.classList.remove('attesa'); for (const b of B) b.disabled = false; if (matchMedia('(hover:hover)').matches) B[0]?.focus(); }, di = e => { if (!s.isConnected) { clearTimeout(t); removeEventListener('keydown', di, true); return; } if (e.type === 'keydown' && ['Enter', 'Space'].includes(e.code)) e.preventDefault(); clearTimeout(t); t = setTimeout(via, ms); };
    addEventListener('keydown', di, true); s.addEventListener('pointerdown', di); t = setTimeout(via, ms);
  },
  choose(q, list, o = {}) {
    if (auto.on) { const i = auto.pick(q, list); auto.log?.('SCELTA', list[i]); if (!o.menu) { this.ricorda('»', list[i]); this.scelto?.(q, list[i]); } return Promise.resolve(i); } this.scopri();
    return new Promise(res => { const s = el('div', '#scelte', q ? `<p>${esc(q)}</p>` : '', root); list.forEach((t, i) => { const b = el('button', 'win', esc(t), s); b.onclick = () => { Audio.sfx('ok'); s.remove(); if (list.length > 1 && !o.menu) this.log.push(['»', t]); if (!o.menu) { if (list.length > 1) this.ricorda('»', t); this.scelto?.(q, t); } res(i); }; if (!i && matchMedia('(hover:hover)').matches) b.focus(); }); if (!o.menu || o.calma) this.calma(s); if (q && this.log.length && !o.menu) this.tastoRileggi(s); });
  },
  // Il voto: le pietre si girano una alla volta. list: [{ look, name, v: 'apri' | 'chiudi' }]
  async vote(list) {
    if (auto.on) { auto.log?.('VOTO', list.map(q => q.name + ' ' + q.v).join(', ')); return; } this.endSay();
    const d = el('div', '#voto', `<div class="conta"><b class="a">0</b><span>accesa · spenta</span><b class="c">0</b></div><div class="giro">${list.map(q => `<figure class="win"><img alt="" src="${portraitURL(q.look, 'n')}"><figcaption>${esc(q.name)}</figcaption><i></i></figure>`).join('')}</div>`, root), F = [...d.querySelectorAll('figure')], n = { apri: 0, chiudi: 0 }; let fast = 0; d.onclick = () => { fast = 1; };
    await wait(900); for (const [i, q] of list.entries()) { await wait(fast ? 90 : 520); F[i].classList.add(q.v); n[q.v]++; d.querySelector('.a').textContent = n.apri; d.querySelector('.c').textContent = n.chiudi; Audio.sfx(q.v === 'apri' ? 'ok' : 'passo'); }
    await wait(500); const b = el('button', 'btn win', 'Continua', d); await new Promise(r => { b.onclick = r; }); Audio.sfx('ok'); d.remove();
  },
  async card(title, text, ms = 3200) { this.ricorda('#', title, text || ''); if (auto.on) return; this.scopri(); if (this.salta) ms = Math.min(ms, 1100); const c = el('div', '#cap', `<p>${esc(text || '')}</p><h1>${esc(title)}</h1>`, root); await Promise.race([wait(ms), new Promise(r => { setTimeout(() => c.onclick = r, 500); })]); c.style.transition = 'opacity .6s'; c.style.opacity = 0; await wait(600); c.remove(); },
};
// Il pulsante per smettere un rompicapo, solo dove si gioca per gioco (il tavolo della Rocca): chi lo usa risponde null
export const smetti = (d, q, f) => { if (q.smetti) el('button', 'btn smetti', 'Smetti', d).onclick = f; };
