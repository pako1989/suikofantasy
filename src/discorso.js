// Il discorso davanti a una porta: pochi foglietti da mettere in fila prima di bussare. Lo usano «Il conto, per favore» (story39.js) e «Venerdì da Brando» (story45.js).
// q: { titolo, dice, max, tasto, visto: [frasi su quello che si è notato], voci: { id: { t } } } → gli id scelti, nell'ordine in cui si diranno. Chi ascolta che cosa ne pensa lo decide la storia.
// Nelle prove decide auto.discorso(tutti, max).
import { ui, el, auto } from './ui.js';
import { Input } from './input.js';
import { Audio } from './audio.js';
export function discorso({ titolo, dice, max = 3, visto = [], voci, tasto = 'Bussa' }) {
  const tutti = Object.keys(voci);
  if (auto.on) { auto.log?.('', [titolo, dice, ...visto, ...tutti.map(k => voci[k].t)].join('\n')); return Promise.resolve((auto.discorso ? auto.discorso(tutti, max) : tutti.slice(0, max)).filter(k => voci[k]).slice(0, max)); }
  return new Promise(res => {
    let fila = [], fine = false; const okP = Input.onOk, menuP = Input.onMenu;
    const d = el('div', '#discorso win', `<b>${titolo}</b><p>${dice}</p>${visto.length ? `<ul class="indizi">${visto.map(v => `<li>${v}</li>`).join('')}</ul>` : ''}<ol class="fila" aria-live="polite"></ol><div class="pezzi"></div><button class="btn k giu">${tasto}</button>`, ui.root), $ = s => d.querySelector(s);
    const B = tutti.map(k => { const b = el('button', 'pezzo', voci[k].t, $('.pezzi')); b.dataset.id = k; b.onclick = () => { if (fine) return; const a = fila.includes(k); if (!a && fila.length >= max) return Audio.sfx('no'); fila = a ? fila.filter(j => j !== k) : [...fila, k]; Audio.sfx(a ? 'passo' : 'ok'); disegna(); }; return b; });
    const disegna = () => {
      $('.fila').innerHTML = Array.from({ length: max }, (_, i) => `<li class="${fila[i] ? 'si' : ''}">${fila[i] ? voci[fila[i]].t : '...'}</li>`).join('');
      B.forEach(b => { const i = fila.indexOf(b.dataset.id); b.classList.toggle('su', i >= 0); b.classList.toggle('no', i < 0 && fila.length >= max); b.setAttribute('aria-pressed', i >= 0); }); $('.giu').disabled = fila.length < max;
    };
    $('.giu').onclick = () => { if (fine || fila.length < max) return; fine = true; Audio.sfx('hit'); d.classList.add('fatto'); setTimeout(() => { Input.onOk = okP; Input.onMenu = menuP; d.remove(); res(fila); }, 450); };
    Input.onOk = () => $('.giu').click(); Input.onMenu = () => {}; disegna();
  });
}
