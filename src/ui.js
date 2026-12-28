// Interfaccia in HTML: dialoghi, scelte, avvisi. Testi nitidi e adatti a ogni schermo.
import { portraitURL, miniatura } from './art/portraits.js';
import { LOOKS } from './data/looks.js';
import { S, opts, eroe } from './state.js';
import { adesso } from './data/diario.js';
import { wait } from './util.js';
import { Audio } from './audio.js';
export const auto = { on: false, pick: () => 0 }; // usato dalle prove automatiche
const root = document.getElementById('ui');
export const el = (tag, cls = '', html = '', parent) => { const e = document.createElement(tag); if (cls) { if (cls[0] === '#') { const [i, ...c] = cls.slice(1).split(' '); e.id = i; if (c.length) e.className = c.join(' '); } else e.className = cls; } if (html) e.innerHTML = html; parent?.append(e); return e; };
// *parola* nei testi è corsivo: qui si separano le lettere dai segni
const corsivo = t => { const em = []; let s = '', i = 0; for (const m of String(t).matchAll(/\*([^*\n]+)\*/g)) { s += t.slice(i, m.index); em.push([s.length, s.length + m[1].length]); s += m[1]; i = m.index + m[0].length; } return [s + String(t).slice(i), em]; };
const scrivi = (n, s, em, a, b) => { if (!em.length) { n.textContent = s.slice(a, b); return; } n.textContent = ''; let i = a; for (const [x, y] of [...em, [b, b]]) { if (x > i) n.append(s.slice(i, Math.min(x, b))); const p = Math.max(x, a), q = Math.min(y, b); if (q > p) { const e = document.createElement('em'); e.textContent = s.slice(p, q); n.append(e); } i = Math.max(i, Math.min(y, b)); if (x >= b) break; } };
export const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
export const ui = {
  root, hud: null, adv: null, busy: false, log: [], vicini: [],
  init() {
    const h = this.hud = el('div', '#hud', '', root); this.pad = el('div', '#pad', '<i></i>', h); this.ob = el('div', '#ob win', '', h); this.bmenu = el('button', '#bmenu win', '<svg viewBox="0 0 24 24" fill="none" stroke="#e8c477" stroke-width="2.4" stroke-linecap="round"><path d="M4 6h16M4 12h16M4 18h16"/></svg>', h); this.bmenu.setAttribute('aria-label', 'Menu'); this.bcura = el('button', '#bcura win hide', '<svg viewBox="0 0 24 24" fill="#ff8f8a" stroke="#ffd9c4" stroke-width="1.4"><path d="M12 20.5S3.5 15.4 3.5 9.3A4.6 4.6 0 0 1 12 6.8a4.6 4.6 0 0 1 8.5 2.5c0 6.1-8.5 11.2-8.5 11.2z"/></svg><span>Cura</span>', h); this.act = el('button', '#act win', 'Azione', h); this.hint = el('div', '#hint win hide', '', h); this.toasts = el('div', '#toasts', '', root); h.classList.add('hide');
  },
  showHud(v) { this.hud.classList.toggle('hide', !v); }, bars(v) { root.classList.toggle('bars', v); },
  objective(t) { const via = !!t && !!this.haVia?.(t); this.ob.innerHTML = t ? `<b>Obiettivo${via ? '<i aria-hidden="true"></i>' : ''}</b>${esc(t)}` : ''; this.ob.classList.toggle('hide', !t); this.ob.classList.toggle('tocca', via); via ? this.ob.setAttribute('role', 'button') : this.ob.removeAttribute('role'); },
  toast(t) { if (this.toasts.children.length > 3) this.toasts.firstChild.remove(); const e = el('div', 'toast win', t, this.toasts); setTimeout(() => e.remove(), 2800); },
  area(name, sub) { document.getElementById('zona')?.remove(); if (!name) return; const e = el('div', '#zona', (sub ? `<small>${esc(sub)}</small>` : '') + esc(name) + '<i></i>', root); setTimeout(() => e.remove(), 3400); },
  async say(who, name, ex, text, right) {
    let em; [text, em] = corsivo(text);
    if (who && who !== eroe()) this.vicini = [who, ...this.vicini.filter(k => k !== who)].slice(0, 8);
    this.log.push([name, text]); if (this.log.length > 80) this.log.shift();
    if (auto.on) { auto.log?.(name, text); return; }
    let d = document.getElementById('dia'); if (!d) d = el('div', '#dia', '', root); d.className = (who || name ? '' : 'narr') + (right ? ' dx' : '');
    const pic = who && LOOKS[who] ? portraitURL(who, ex) : null; d.innerHTML = `<div class="box win">${pic ? `<img class="rit" alt="" src="${pic}">` : ''}${name ? `<div class="nome win">${esc(name)}</div>` : ''}<span class="tx"></span><span class="av hide">▼</span></div>`; this.tastoRileggi(d.firstChild);
    const tx = d.querySelector('.tx'), av = d.querySelector('.av'); let done = false, i = 0, last = 0; const speed = [26, 50, 110, 1e6][opts.txt];
    const all = el('span'); all.style.visibility = 'hidden'; scrivi(all, text, em, 0, text.length); const shown = el('span'); tx.append(shown, all);
    await new Promise(res => {
      let raf; const fin = () => { i = text.length; scrivi(shown, text, em, 0, i); all.textContent = ''; done = true; av.classList.remove('hide'); };
      const step = t => { if (done) return; if (!last) last = t; const n = Math.floor((t - last) * speed / 1000); if (n > 0) { last = t; const o = i; i = Math.min(text.length, i + n); scrivi(shown, text, em, 0, i); scrivi(all, text, em, i, text.length); if (Math.floor(o / 3) !== Math.floor(i / 3)) Audio.voice(who || name); } if (i >= text.length) fin(); else raf = requestAnimationFrame(step); };
      raf = requestAnimationFrame(step); this.adv = () => { if (this.rilegge) return; if (!done) { cancelAnimationFrame(raf); fin(); } else { this.adv = null; res(); } }; d.onpointerdown = e => { e.preventDefault(); this.adv?.(); };
    });
  },
  // Le battute già passate, da rileggere senza uscire dal dialogo
  tastoRileggi(p) { const b = el('button', 'rl win', 'Rileggi', p); b.onpointerdown = e => e.stopPropagation(); b.onclick = e => { e.stopPropagation(); Audio.sfx('ok'); this.rileggi(); }; return b; },
  rileggi() {
    if (this.rilegge) return; const L = this.log.slice(-60), o = this.rilegge = el('div', '#rileggi', `<div class="win"><header><div class="schede"><button class="on">Battute</button><button>Chi e dove</button></div><button class="btn">Chiudi</button></header><main>${L.map(([n, t]) => n === '»' ? `<p class="sc">Hai scelto: ${esc(t)}</p>` : `<p${n ? '' : ' class="nr"'}>${n ? `<b>${esc(n)}</b>` : ''}${esc(t)}</p>`).join('')}</main></div>`, root), m = o.querySelector('main'), [A, B] = o.querySelectorAll('.schede button'), battute = m.innerHTML; m.scrollTop = m.scrollHeight;
    A.onclick = () => { m.innerHTML = battute; m.scrollTop = m.scrollHeight; A.className = 'on'; B.className = ''; }; B.onclick = () => { m.innerHTML = (S.storia ? [] : adesso(S.map, this.vicini)).map(v => `<div class="chi">${v.look ? `<img alt="" src="${miniatura(v.look)}">` : ''}<div><h3>${esc(v.nome)}</h3>${v.righe.map(t => `<p>${esc(t)}</p>`).join('')}</div></div>`).join('') || '<p class="nr">Nel Diario non c\'è ancora niente su chi sta parlando.</p>'; m.scrollTop = 0; A.className = ''; B.className = 'on'; };
    const via = () => { removeEventListener('keydown', k, true); o.remove(); this.rilegge = null; Audio.sfx('no'); }, k = e => { if (/^Arrow(Up|Down)$/.test(e.code)) m.scrollTop += e.code === 'ArrowUp' ? -60 : 60; else if (!['Escape', 'Enter', 'Space', 'KeyZ', 'KeyX', 'KeyR'].includes(e.code)) return; else if (!e.repeat) via(); e.preventDefault(); e.stopPropagation(); };
    addEventListener('keydown', k, true); o.querySelector('header > .btn').onclick = via; o.onclick = e => { if (e.target === o) via(); };
  },
  endSay() { document.getElementById('dia')?.remove(); this.adv = null; },
  // o.menu: domanda dei menu, che non fa parte del racconto e non finisce in Rileggi
  // Chi scorre in fretta i dialoghi non deve rispondere per sbaglio: le risposte si attivano dopo un attimo senza tocchi né tasti
  calma(s) {
    const B = [...s.querySelectorAll('button')], ms = 450; let t; s.classList.add('attesa'); for (const b of B) b.disabled = true;
    const via = () => { removeEventListener('keydown', di, true); s.removeEventListener('pointerdown', di); s.classList.remove('attesa'); for (const b of B) b.disabled = false; if (matchMedia('(hover:hover)').matches) B[0]?.focus(); }, di = e => { if (!s.isConnected) { clearTimeout(t); removeEventListener('keydown', di, true); return; } if (e.type === 'keydown' && ['Enter', 'Space'].includes(e.code)) e.preventDefault(); clearTimeout(t); t = setTimeout(via, ms); };
    addEventListener('keydown', di, true); s.addEventListener('pointerdown', di); t = setTimeout(via, ms);
  },
  choose(q, list, o = {}) {
    if (auto.on) { const i = auto.pick(q, list); auto.log?.('SCELTA', list[i]); return Promise.resolve(i); }
    return new Promise(res => { const s = el('div', '#scelte', q ? `<p>${esc(q)}</p>` : '', root); list.forEach((t, i) => { const b = el('button', 'win', esc(t), s); b.onclick = () => { Audio.sfx('ok'); s.remove(); if (list.length > 1 && !o.menu) this.log.push(['»', t]); res(i); }; if (!i && matchMedia('(hover:hover)').matches) b.focus(); }); if (!o.menu) this.calma(s); if (q && this.log.length && !o.menu) this.tastoRileggi(s); });
  },
  // Il voto: le pietre si girano una alla volta. list: [{ look, name, v: 'apri' | 'chiudi' }]
  async vote(list) {
    if (auto.on) { auto.log?.('VOTO', list.map(q => q.name + ' ' + q.v).join(', ')); return; } this.endSay();
    const d = el('div', '#voto', `<div class="conta"><b class="a">0</b><span>accesa · spenta</span><b class="c">0</b></div><div class="giro">${list.map(q => `<figure class="win"><img alt="" src="${portraitURL(q.look, 'n')}"><figcaption>${esc(q.name)}</figcaption><i></i></figure>`).join('')}</div>`, root), F = [...d.querySelectorAll('figure')], n = { apri: 0, chiudi: 0 }; let fast = 0; d.onclick = () => { fast = 1; };
    await wait(900); for (const [i, q] of list.entries()) { await wait(fast ? 90 : 520); F[i].classList.add(q.v); n[q.v]++; d.querySelector('.a').textContent = n.apri; d.querySelector('.c').textContent = n.chiudi; Audio.sfx(q.v === 'apri' ? 'ok' : 'passo'); }
    await wait(500); const b = el('button', 'btn win', 'Continua', d); await new Promise(r => { b.onclick = r; }); Audio.sfx('ok'); d.remove();
  },
  async card(title, text, ms = 3200) { if (auto.on) return; const c = el('div', '#cap', `<p>${esc(text || '')}</p><h1>${esc(title)}</h1>`, root); await Promise.race([wait(ms), new Promise(r => { setTimeout(() => c.onclick = r, 500); })]); c.style.transition = 'opacity .6s'; c.style.opacity = 0; await wait(600); c.remove(); },
};
// Il pulsante per smettere un rompicapo, solo dove si gioca per gioco (il tavolo della Rocca): chi lo usa risponde null
export const smetti = (d, q, f) => { if (q.smetti) el('button', 'btn smetti', 'Smetti', d).onclick = f; };
