// Gli schizzi a schermo (testi in data/schizzi.js): il foglio da guardare e da girare, i fogli a terra, i tre sassi e la scatola. Nelle prove non si apre lo schermo.
import { S } from './state.js';
import { ui, el, auto, esc } from './ui.js';
import { Input } from './input.js';
import { Audio } from './audio.js';
import { D } from './data/story.js';
import { VESTI } from './data/incarichi.js';
import { SCHIZZI, ROCCA, perse, ne, quante, dico } from './data/schizzi.js';
import './art/propsS.js';
export function guardaS(q, primo) {
  if (auto.on) { auto.log?.('', q.retro); return Promise.resolve(); }
  return new Promise(res => {
    ui.endSay(); const okP = Input.onOk, menuP = Input.onMenu, d = el('div', '#schizzo', `<div class="fg"><img src="quadri/z_${q.id}.webp" alt="Uno schizzo a matita: un posto, con una croce in mezzo"><div class="re">${q.retro.split('\n').map(r => `<p>${esc(r)}</p>`).join('')}</div></div>`, ui.root), f = d.firstElementChild, r = el('div', 'riga', '', d);
    const via = () => { Input.onOk = okP; Input.onMenu = menuP; ui.adv = null; d.remove(); res(); }, gira = () => { Audio.sfx('passo'); f.classList.toggle('giro'); g.textContent = f.classList.contains('giro') ? 'Guarda il disegno' : 'Gira il foglio'; }, g = el('button', 'btn', 'Gira il foglio', r), c = el('button', 'btn k', primo ? 'Metti nel Diario' : 'Chiudi', r); g.onclick = f.onclick = gira; c.onclick = via; Input.onOk = gira; Input.onMenu = via;
  });
}
const segna = (q, n) => { (S.flags.schizzi ||= {})[q.id] = n; };
async function prendi(C, q) {
  C.sfx('ok'); if (!S.flags.schizzoVisto) { S.flags.schizzoVisto = 1; await D(C, `| Un foglio, fermato con un sasso. Da una parte c'è un posto disegnato a matita, con una croce in mezzo. Dall'altra c'è scritto qualcosa.`); }
  await guardaS(q, 1); segna(q, 1); C.W.stage.props = C.W.stage.props.filter(p => p.o?.id !== 'sz_' + q.id && p.id !== 'sz_' + q.id); if (!auto.on) ui.toast('Nel Diario, fra le lettere: <b>uno schizzo</b>'); C.save();
}
async function scava(C, q) {
  C.scene(); await D(C, `| Tre sassi in fila, troppo ordinati per essere caduti lì da soli. Sotto, la terra è morbida.`); await C.fade(1, 260); C.swap('sz_' + q.id, 'scatolaS'); C.sfx('chest'); await C.fade(0, 300); await D(C, q.scatola); const t = dico(q); if (t) await D(C, t);
  segna(q, 2); for (const k in q.premio) C.give(k, q.premio[k]); const p = C.W.stage.prop('sz_' + q.id); if (p) p.act = { l: 'Guarda', run: C => poi(C, q) }; if (!auto.on) ui.toast(`Scatole trovate: <b>${quante()} di ${SCHIZZI.length}</b>`); C.save();
}
async function porta(C, q) {
  C.scene(); await D(C, `| Una scatola di biscotti, di latta, appoggiata sulla strada. Sul coperchio c'è un biglietto, con una scrittura piccola.\n| «Questa è rimasta indietro. Ve l'ho portata io. O.»`); C.sfx('chest'); await D(C, q.scatola); segna(q, 2); for (const k in q.premio) C.give(k, q.premio[k]); const p = C.W.stage.prop('sz_rocca'); C.W.stage.props = C.W.stage.props.filter(z => z !== p); if (!auto.on) ui.toast(`Scatole trovate: <b>${quante()} di ${SCHIZZI.length}</b>`); C.save();
}
const poi = (C, q) => D(C, q.id === 's8' ? `| Tre sassi in fila. Sotto c'è una scatola, chiusa bene. Sta bene dove sta.` : `| La scatola, di nuovo chiusa. Quello che era suo l'avete lasciato dentro.`);
VESTI.push((m, W) => {
  if (S.storia) return; const st = W.stage;
  const P = perse(); if (m === ROCCA[0] && P.length && S.flags.cap2 && !st.prop('sz_rocca')) st.addProp('scatolaS', ROCCA[1], ROCCA[2], { id: 'sz_rocca', nofoot: 1 }).act = { l: 'Guarda', run: C => porta(C, P[0]) };
  for (const q of SCHIZZI) { const id = 'sz_' + q.id, n = ne(q.id); if (st.prop(id)) continue;
    if (!n && q.da[0] === m && quante() >= (q.dopo || 0)) st.addProp('foglio', q.da[1], q.da[2], { id, nofoot: 1 }).act = { l: 'Raccogli', run: C => prendi(C, q) };
    else if (n && q.qui[0] === m) st.addProp(n > 1 && q.id !== 's8' ? 'scatolaS' : 'sassiS', q.qui[1], q.qui[2], { id, nofoot: 1 }).act = n > 1 ? { l: 'Guarda', run: C => poi(C, q) } : { l: 'Scava', run: C => scava(C, q) }; }
});
