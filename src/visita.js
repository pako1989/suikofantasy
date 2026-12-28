// Una visita: che cosa dice chi sta male, che cosa fa vedere, e che cos'ha davvero. La usa l'incarico «Si riceve» (data/incarichi10.js).
// q: { titolo, chi: 'look di chi si fa visitare', dice, guarda: quante cose si possono guardare, v: { id: { n: 'che cosa si guarda', t: 'che cosa si vede' } }, cause: [{ t, si }, { t, k: 'la cosa che la smentisce', no: 'perché no' }] }
//   La prima causa è quella giusta. Chi sbaglia non perde: sa perché non torna, e può guardare una cosa in più.
// → { v: 0-2, visti: [id] }: 2 al primo colpo, 1 al secondo, 0 dopo. Nelle prove decide auto.visita(q), che restituisce la fila delle cause provate.
import { ui, el, auto } from './ui.js';
import { Input } from './input.js';
import { Audio } from './audio.js';
import { portraitURL as ritratto } from './art/portraits.js';
export const voto = errori => Math.max(0, 2 - errori);
export function visita(q) {
  if (auto.on) { auto.log?.('', [q.titolo, q.dice, ...Object.values(q.v).flatMap(v => [v.n, v.t]), ...q.cause.flatMap(c => [c.t, c.no || c.si])].join('\n')); const L = auto.visita ? auto.visita(q) : [0]; return Promise.resolve({ v: voto(L.indexOf(0)), visti: Object.keys(q.v).slice(0, q.guarda) }); }
  return new Promise(res => {
    const visti = [], provate = [], ordine = q.cause.map((_, i) => i).sort((a, b) => q.cause[a].t.localeCompare(q.cause[b].t)); let resta = q.guarda, fase = 'guarda', su = '', dice = q.dice, fine = 0; const okP = Input.onOk, menuP = Input.onMenu;
    const d = el('div', '#visita win', `<div class="sin"><b>${q.titolo}</b><div class="chi"><img alt="" src="${ritratto(q.chi, 'n')}"><div class="bocca" aria-live="polite"></div></div><div class="paz"></div></div><div class="des"><div class="temi"></div><details class="sa" hidden><summary>Che cosa hai visto</summary><ul></ul></details><div class="fondo"><button class="btn passa"></button><button class="btn k ok" hidden>Continua</button></div></div>`, ui.root), $ = s => d.querySelector(s);
    const chiudi = () => { Input.onOk = okP; Input.onMenu = menuP; d.remove(); res({ v: voto(provate.length), visti }); };
    const disegna = () => {
      $('.bocca').innerHTML = (su ? `<small>${su}</small>` : '') + dice; $('.paz').innerHTML = fase === 'guarda' ? `<span>Puoi guardare ancora</span>${Array.from({ length: q.guarda }, (_, i) => `<i class="${i < resta ? 'si' : ''}"></i>`).join('')}` : `<span>${fine ? 'Capito.' : 'Che cos\'ha davvero?'}</span>`;
      const tasto = (cl, t, k, f, no) => { const b = el('button', cl, t); b.dataset.k = k; b.disabled = no; b.onclick = f; return b; };
      $('.temi').replaceChildren(...(fase === 'guarda' ? Object.keys(q.v).map(id => tasto('tema' + (visti.includes(id) ? ' usato' : ''), q.v[id].n, id, () => guarda(id), !visti.includes(id) && !resta)) : ordine.map(i => tasto('tema causa' + (provate.includes(i) ? ' usato' : ''), q.cause[i].t, i, () => prova(i), !!fine || provate.includes(i)))));
      $('.sa').hidden = !visti.length; $('.sa ul').innerHTML = visti.map(id => `<li><b>${q.v[id].n}.</b> ${q.v[id].t}</li>`).join(''); $('.ok').hidden = !fine; $('.passa').hidden = !!fine; $('.passa').textContent = fase === 'guarda' ? 'So che cos\'ha' : resta ? 'Guardo ancora' : 'Rivedo che cosa ho visto'; $('.passa').disabled = !visti.length;
    };
    const guarda = id => { if (fine) return; if (!visti.includes(id)) { if (!resta) return; visti.push(id); resta--; Audio.sfx('ok'); } su = q.v[id].n; dice = q.v[id].t; disegna(); };
    const prova = i => { if (fine) return; su = q.cause[i].t; if (i) { provate.push(i); resta = Math.min(q.guarda, resta + 1); dice = q.cause[i].no; Audio.sfx('no'); } else { fine = 1; dice = q.cause[0].si; Audio.sfx('bell'); d.classList.add('fatto'); } disegna(); };
    $('.passa').onclick = () => { if (fase === 'guarda') { fase = 'causa'; su = ''; dice = q.dice; } else if (resta) { fase = 'guarda'; su = ''; dice = q.dice; } else $('.sa').open = true; disegna(); }; $('.ok').onclick = chiudi;
    Input.onOk = () => { const b = document.activeElement; if (d.contains(b)) b.click(); }; Input.onMenu = () => {}; disegna();
  });
}
