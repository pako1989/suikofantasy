// L'appello: si chiama un nome alla volta e si ascolta chi risponde. Una voce ha risposto per un altro: chi è che manca davvero? Lo usa «Il primo nome» (story64.js).
// q: { titolo, dice, nomi: [{ id, n, nota: com'è, come sta scritto sul registro, suo: la sua voce, sente: la voce che si è sentita, r: che cosa si è sentito }], fatto }
//   manca chi ha suo diverso da sente; quella voce è sempre di un altro della fila, che così ha risposto due volte (lo controlla la prova)
// → { v: 2 al primo colpo, 1 dopo, 0 se in tre volte non torna, chi }. Non c'è sconfitta. Nelle prove decide auto.appello(q), con quanti errori.
import { ui, el, auto } from './ui.js';
import { Input } from './input.js';
import { Audio } from './audio.js';
const VOLTE = 3;
export const mancano = q => q.nomi.filter(x => x.suo !== x.sente).map(x => x.id);
export const doppio = q => q.nomi.find(x => x.suo === q.nomi.find(y => y.suo !== y.sente)?.sente);
export function appello(q) {
  const chi = mancano(q)[0];
  if (auto.on) { auto.log?.('', [q.titolo, q.dice, ...q.nomi.flatMap(x => [x.n, x.nota, x.r]), q.fatto].join('\n')); const e = auto.appello?.(q) || 0; return Promise.resolve({ v: Math.max(0, 2 - e), chi }); }
  return new Promise(res => {
    const uditi = new Set(); let segno = null, err = 0, fine = false, dice = 'Tocca un nome per chiamarlo.'; const okP = Input.onOk, menuP = Input.onMenu;
    const d = el('div', '#appello win', `<b>${q.titolo}</b><p>${q.dice}</p><div class="fila"></div><div class="esito" aria-live="polite"></div><button class="btn k giu">Manca questo</button>`, ui.root), $ = s => d.querySelector(s);
    const disegna = () => {
      $('.fila').innerHTML = q.nomi.map(x => `<button class="voce ${segno === x.id ? 'su' : ''}" data-id="${x.id}" aria-pressed="${segno === x.id}"><b>${x.n}</b><i>${x.nota}</i>${uditi.has(x.id) ? `<span>${x.r}</span>` : '<span class="muta">Non ancora chiamato</span>'}</button>`).join('');
      d.querySelectorAll('.voce').forEach(b => { b.onclick = () => tocca(b.dataset.id); }); $('.esito').textContent = dice; $('.giu').disabled = fine || uditi.size < q.nomi.length || !segno;
    };
    const tocca = k => { if (fine) return; if (!uditi.has(k)) { uditi.add(k); Audio.sfx('passo'); dice = uditi.size < q.nomi.length ? `Chiamati: ${uditi.size} su ${q.nomi.length}.` : 'Qualcuno ha risposto due volte. Tocca il nome di chi manca.'; } else if (uditi.size === q.nomi.length) { segno = k; Audio.sfx('passo'); } disegna(); d.querySelector(`[data-id=${k}]`)?.focus({ preventScroll: true }); };
    const chiude = v => { fine = true; disegna(); setTimeout(() => { Input.onOk = okP; Input.onMenu = menuP; d.remove(); res({ v, chi }); }, v ? 1100 : 1900); };
    $('.giu').onclick = () => {
      if (fine || $('.giu').disabled) return; if (segno === chi) { dice = q.fatto; Audio.sfx('ok'); return chiude(err ? 1 : 2); }
      err++; Audio.sfx('no'); const x = q.nomi.find(y => y.id === segno); dice = err < VOLTE ? `${x.n} ha risposto con la sua voce. (${err} su ${VOLTE})` : `Manca ${q.nomi.find(y => y.id === chi).n}: per lui ha risposto un altro.`; if (err < VOLTE) disegna(); else chiude(0);
    };
    Input.onOk = () => { const b = document.activeElement; if (d.contains(b)) b.click(); }; Input.onMenu = () => {}; disegna();
  });
}
