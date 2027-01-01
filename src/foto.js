// Fotografia: il gioco si ferma, l'inquadratura si sposta con un dito e si allarga con due, il gruppo si mette in posa, e l'immagine si salva o si condivide. Niente resta nella partita.
// foto(W): si apre da Opzioni o col tasto F, solo dove si cammina liberi; restituisce quando si chiude. sviluppa(cv, tinta, nome): dal quadro del gioco alla foto finita. Prova test/foto.cjs.
import { T, clamp } from './util.js';
import { S } from './state.js';
import { ui, el, esc } from './ui.js';
import { Input } from './input.js';
import { Audio } from './audio.js';
export const CHI = ['Tutti', 'Chi guida', 'Nessuno'], TINTE = ['Com\'è', 'Seppia', 'Grigia', 'A matita'];
export const POSE = [['In fila', () => 'down0'], ['Seduti', () => 'sit'], ['Pronti', () => 'idle'], ['In azione', i => ['hit', 'cast', 'wind'][i % 3]], ['Di spalle', () => 'up0'], ['Occhi chiusi', () => 'down3']];
const CSS = ['', 'grayscale(1) sepia(.55)', 'grayscale(1) contrast(1.1)', 'grayscale(1) contrast(.5) brightness(1.75) sepia(.25)'], POSTI = [[-1.25, .25], [1.25, .25], [-2.45, .05], [2.45, .05], [0, -1.1], [-1.2, 1.3], [1.2, 1.3]], RAGGIO = 7;
// In «A orecchio» no: la foto mostrerebbe quello che la storia chiede di ascoltare
export const puoiFoto = W => !!W.stage && !W.lock && W.g.mode === 'world' && S.storia !== 'orecchio';
// Le tinte si fanno con le sole fusioni del foglio da disegno, così valgono su ogni telefono
export function sviluppa(cv, tinta = 0, nome = '') {
  const w = cv.width, h = cv.height, m = nome ? Math.round(Math.min(w, h) * .035) : 0, sotto = nome ? Math.round(Math.min(w, h) * .13) : 0, nuovo = (w, h) => { const c = document.createElement('canvas'); c.width = w; c.height = h; return [c, c.getContext('2d')]; }, [f, x] = nuovo(w, h);
  const vela = (x, op, c) => { x.globalCompositeOperation = op; x.fillStyle = c; x.fillRect(0, 0, w, h); x.globalCompositeOperation = 'source-over'; }; x.drawImage(cv, 0, 0, w, h);
  if (tinta) vela(x, 'saturation', '#808080');
  if (tinta === 1) { vela(x, 'screen', '#1e130a'); vela(x, 'multiply', '#ffe4bc'); }
  if (tinta === 3) { const k = Math.max(6, Math.round(w / 70)), [p, y] = nuovo(Math.ceil(w / k), Math.ceil(h / k)), [q, z] = nuovo(w, h); y.imageSmoothingQuality = 'high'; y.drawImage(f, 0, 0, p.width, p.height); z.imageSmoothingEnabled = true; z.drawImage(p, 0, 0, w, h); z.globalCompositeOperation = 'difference'; z.fillStyle = '#fff'; z.fillRect(0, 0, w, h); const [o, v] = nuovo(w, h); v.drawImage(f, 0, 0); v.globalCompositeOperation = 'color-dodge'; v.drawImage(q, 0, 0); x.globalAlpha = .74; x.drawImage(o, 0, 0); x.globalAlpha = 1; vela(x, 'screen', '#2c2420'); vela(x, 'multiply', '#f3e7c8'); }
  if (!nome) return f; const [c, y] = nuovo(w + m * 2, h + m + sotto); y.fillStyle = '#f4ecd8'; y.fillRect(0, 0, c.width, c.height); y.drawImage(f, m, m); y.fillStyle = '#4a3a2c'; y.textAlign = 'center'; y.textBaseline = 'middle'; let t = Math.round(sotto * .42); do y.font = `italic ${t}px Georgia, 'Times New Roman', serif`; while (y.measureText(nome).width > w && --t > 8); y.fillText(nome, c.width / 2, h + m + sotto / 2); return c;
}
export function foto(W) {
  if (!puoiFoto(W)) return Promise.resolve(false); const { g } = W, r = g.r, h = W.hero, st = W.stage;
  return new Promise(res => {
    const prima = { x: h.x, y: h.y, dir: h.dir, flip: h.flip, pose: h.pose, hidden: h.hidden }, okP = Input.onOk, menuP = Input.onMenu, gente = W.ents.filter(e => e.fol), era = gente.map(e => e.hidden), F = [W.cam.x, W.cam.y]; W.lock++; ui.showHud(false); document.getElementById('zona')?.remove(); W.stage.vicina = null; W.zoom = 1;
    let chi = 0, posa = 0, tinta = 0, nome = 0, aperta = null; const c = [...F], tele = [document.getElementById('gioco3d'), document.getElementById('gioco')];
    // Ognuno al suo posto accanto a chi guida, dove c'è spazio; chi non ci sta resta fuori dalla foto
    const presi = []; for (const [i, e] of gente.entries()) { const p = e.hidden ? null : POSTI.find(p => !presi.includes(p) && W.free(h.x + p[0] * T, h.y + p[1] * T, e) && !st.blocked(h.x + p[0] * T / 2, h.y + p[1] * T / 2)); if (p) { presi.push(p); e.x = h.x + p[0] * T; e.y = h.y + p[1] * T; e.a = 1; e.dop = false; } e.posto = p ? i + 1 : 0; }
    const metti = () => { h.hidden = chi === 2 || prima.hidden; h.mv = false; h.setDir('down'); h.pose = POSE[posa][1](0); gente.forEach((e, i) => { e.hidden = chi > 0 || !e.posto || era[i]; e.mv = false; e.setDir('down'); e.pose = POSE[posa][1](e.posto); }); };
    const mira = () => { c[0] = clamp(c[0], Math.max(0, F[0] - RAGGIO * T), Math.min(st.w * T, F[0] + RAGGIO * T)); c[1] = clamp(c[1], Math.max(0, F[1] - RAGGIO * T), Math.min(st.h * T, F[1] + RAGGIO * T)); W.cam.t = [...c]; W.cam.pan = null; W.cam.x = c[0]; W.cam.y = c[1]; }, largo = k => { W.zoom = clamp(W.zoom * k, .72, 2.2); };
    const d = el('div', '#foto', '<div class="lente" aria-hidden="true"></div>', ui.root), lente = d.firstElementChild, su = el('p', 'come', 'Un dito sposta, due ingrandiscono', d), riga = el('div', 'scelte', '', d), B = (t, v, fn) => { const b = el('button', 'btn', '', riga), s = () => { b.innerHTML = `<small>${t}</small>${esc(v())}`; }; b.onclick = () => { fn(); s(); Audio.sfx('ok'); metti(); }; s(); };
    B('Chi', () => CHI[chi], () => { chi = (chi + 1) % CHI.length; }); B('Posa', () => POSE[posa][0], () => { posa = (posa + 1) % POSE.length; }); B('Colore', () => TINTE[tinta], () => { tinta = (tinta + 1) % TINTE.length; for (const t of tele) t.style.filter = CSS[tinta]; }); B('Cornice', () => nome ? 'Sì' : 'No', () => { nome ^= 1; });
    const giu = el('div', 'scatto', '', d), via = el('button', 'btn', 'Chiudi', giu), tasto = el('button', 'tondo', '<i></i>', giu), resto = el('button', 'btn', 'Al centro', giu); tasto.setAttribute('aria-label', 'Scatta');
    const dita = new Map(); let dist = 0; const due = () => { const [a, b] = [...dita.values()]; return Math.hypot(a[0] - b[0], a[1] - b[1]); };
    lente.onpointerdown = e => { lente.setPointerCapture?.(e.pointerId); dita.set(e.pointerId, [e.clientX, e.clientY]); if (dita.size === 2) dist = due(); su.remove(); };
    lente.onpointermove = e => { const p = dita.get(e.pointerId); if (!p) return; if (dita.size === 1) { const k = r.vw / innerWidth / W.zoom; c[0] -= (e.clientX - p[0]) * k; c[1] -= (e.clientY - p[1]) * k * 1.25; mira(); } p[0] = e.clientX; p[1] = e.clientY; if (dita.size === 2) { const n = due(); if (dist) largo(n / dist); dist = n; } };
    lente.onpointerup = lente.onpointercancel = e => { dita.delete(e.pointerId); dist = 0; }; lente.onwheel = e => largo(e.deltaY < 0 ? 1.08 : .926);
    const tasti = e => { if (aperta) return; const q = { ArrowLeft: [-1, 0], ArrowRight: [1, 0], ArrowUp: [0, -1], ArrowDown: [0, 1] }[e.key]; if (q) { c[0] += q[0] * 9; c[1] += q[1] * 9; mira(); } else if (e.key === '+') largo(1.08); else if (e.key === '-') largo(.926); }; addEventListener('keydown', tasti);
    const mostra = cv => cv.toBlob(b => {
      if (!b) { ui.toast('Questo browser non riesce a salvare l\'immagine.'); return; } const url = URL.createObjectURL(b), file = new File([b], `suikofantasy-${Date.now()}.png`, { type: 'image/png' }), a = aperta = el('div', 'fatta', `<img alt="La foto" src="${url}"><div class="scelte"></div>`, d), q = a.lastChild, chiudi = () => { a.remove(); aperta = null; URL.revokeObjectURL(url); };
      el('button', 'btn', 'Un\'altra', q).onclick = chiudi; if (navigator.canShare?.({ files: [file] })) el('button', 'btn', 'Condividi', q).onclick = () => navigator.share({ files: [file] }).catch(() => {}); el('button', 'btn k', 'Salva', q).onclick = () => { const l = document.createElement('a'); l.href = url; l.download = file.name; l.click(); ui.toast('Foto salvata fra i file scaricati.'); };
    }, 'image/png');
    const scatta = () => { if (aperta) return; Audio.sfx('ok'); g.tick(0, true); const q = r.m3 ? tele[0] : tele[1]; mostra(sviluppa(q, tinta, nome ? st.def.name || 'Suikofantasy' : '')); lente.classList.remove('lampo'); void lente.offsetWidth; lente.classList.add('lampo'); };
    const chiudi = () => { if (aperta) return aperta.querySelector('button').click(); removeEventListener('keydown', tasti); Input.onOk = okP; Input.onMenu = menuP; for (const t of tele) t.style.filter = ''; d.remove(); Object.assign(h, prima); gente.forEach((e, i) => { e.pose = null; e.hidden = era[i]; }); W.zoom = 1; W.cam.t = null; W.trail = []; W.followers(); W.snap(); W.lock--; ui.showHud(true); res(true); };
    tasto.onclick = scatta; via.onclick = chiudi; resto.onclick = () => { c[0] = F[0]; c[1] = F[1]; W.zoom = 1; mira(); }; Input.onOk = scatta; Input.onMenu = chiudi; metti(); mira();
  });
}
export const initFoto = W => addEventListener('keydown', e => { if (e.code === 'KeyF' && !e.repeat && e.target.tagName !== 'INPUT' && puoiFoto(W) && !document.getElementById('menu')) foto(W); });
