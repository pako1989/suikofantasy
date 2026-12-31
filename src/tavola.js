// A tavola: qualcuno ha detto una cosa, e si può rispondere oppure tacere. tavola({ chi, dice, risp: [testi], passo, passi }) restituisce il numero della risposta, o -1 se si tace.
// Si richiama dopo ogni silenzio, con `passo` che cresce: la candela si accorcia, e intanto parla qualcun altro (lo decide la scena: turno() in story63.js). Non c'è tempo che corre.
// Nelle prove decide auto.tavola. Lo usa «Un Vohl a tavola».
import { ui, el, auto } from './ui.js';
import { portraitURL } from './art/portraits.js';
import { Audio } from './audio.js';
import { Input } from './input.js';
const SIL = ['Taci', 'Taci ancora', 'Taci fino in fondo'];
export function tavola(q) {
  if (auto.on) { auto.log?.('', [q.dice, ...q.risp].join('\n')); return Promise.resolve(auto.tavola ? auto.tavola(q) : -1); }
  return new Promise(res => {
    const okP = Input.onOk, menuP = Input.onMenu, resto = 1 - q.passo / q.passi;
    const d = el('div', '#tavola win', `<div class="sente"><img src="${portraitURL(q.chi)}" alt=""><p>${q.dice}</p><svg viewBox="0 0 24 64" width="24" height="64" role="img" aria-label="Silenzi rimasti: ${q.passi - q.passo}"><rect x="7" y="${56 - 34 * resto}" width="10" height="${34 * resto + 2}" rx="2" fill="#efe6d0"/><rect x="3" y="57" width="18" height="4" rx="2" fill="#b8934a"/><path d="M12 ${38 - 34 * resto} q6 9 0 15 q-6 -6 0 -15Z" fill="#ffc860"/></svg></div><div class="dico">${q.risp.map((r, i) => `<button class="btn" data-i="${i}">${r}</button>`).join('')}</div><button class="btn taci" data-i="-1">${SIL[Math.min(q.passo, 2)]}</button>`, ui.root);
    d.querySelectorAll('button').forEach(b => { b.onclick = () => { Audio.sfx(+b.dataset.i < 0 ? 'time' : 'ok'); Input.onOk = okP; Input.onMenu = menuP; d.remove(); res(+b.dataset.i); }; });
    Input.onOk = () => { const b = document.activeElement; if (d.contains(b)) b.click(); }; Input.onMenu = () => {};
  });
}
