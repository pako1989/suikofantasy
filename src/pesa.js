// La bilancia a due piatti: fra tanti pesi uguali uno non lo è. Si mettono sui piatti, si pesa, si indica quello falso.
// Non si perde: contano solo le pesate, e indicare un peso buono vale una pesata. Restituisce quante, oppure null se si smette.
import { ui, el, auto } from './ui.js';
import { Input } from './input.js';
import { Audio } from './audio.js';
export function pesa(quanti, titolo, { falso = Math.floor(Math.random() * quanti), buone = 3 } = {}) {
  if (auto.on) return Promise.resolve(auto.pesa ? auto.pesa(quanti) : buone);
  return new Promise(res => {
    const N = [...Array(quanti).keys()], posto = N.map(() => 0), storia = []; let pesate = 0, fase = 'metti', t, fine = false;
    const d = el('div', '#pesa win', `<b>${titolo}</b><div class="bil" aria-hidden="true"><div class="asta"><span class="piatto sx"></span><span class="piatto dx"></span></div><i class="palo"></i></div><p aria-live="polite"></p><div class="pesi">${N.map(i => `<button>${i + 1}<small></small></button>`).join('')}</div><div class="row"><button class="btn vai">Pesa</button><button class="btn dico">Il falso è…</button></div><div class="row"><button class="btn togli">Svuota</button><button class="btn via">Smetti</button></div><div class="fatte"></div>`, ui.root);
    const q = s => d.querySelector(s), B = [...d.querySelectorAll('.pesi button')], p = q('p'), kg = i => i === falso ? 11 : 10, su = l => N.filter(i => posto[i] === l), nomi = L => L.map(i => i + 1).join(' ');
    const disegna = () => {
      d.dataset.fase = fase; for (const [c, l] of [['.sx', 1], ['.dx', 2]]) q(c).innerHTML = su(l).map(i => `<em>${i + 1}</em>`).join('');
      B.forEach((b, i) => { b.className = ['', 'a', 'b'][posto[i]]; b.lastChild.textContent = ['fuori', 'sinistra', 'destra'][posto[i]]; b.setAttribute('aria-label', `Peso ${i + 1}, ${b.lastChild.textContent}`); });
      q('.vai').disabled = fase !== 'metti' || !su(1).length || !su(2).length; q('.togli').disabled = fase !== 'metti'; q('.dico').textContent = fase === 'indica' ? 'Ci ripenso' : 'Il falso è…';
      q('.fatte').innerHTML = storia.map((s, i) => `<div>${i + 1}. ${s}</div>`).join('');
    };
    const inclina = g => q('.bil').style.setProperty('--g', g + 'deg'), dico = s => { p.textContent = s; };
    const chiudi = r => { if (fine) return; fine = true; clearTimeout(t); Input.onOk = okPrima; Input.onMenu = menuPrima; d.remove(); res(r); }, okPrima = Input.onOk, menuPrima = Input.onMenu;
    const scrivi = s => { pesate++; storia.push(s); disegna(); const f = q('.fatte'); f.scrollTop = f.scrollHeight; };
    B.forEach((b, i) => { b.onclick = () => {
      if (fine || fase === 'si') return;
      if (fase === 'indica') { if (i === falso) { fase = 'si'; Audio.sfx('chest'); disegna(); b.classList.add('si'); dico(`Il ${i + 1}. Era lui.`); t = setTimeout(() => chiudi(Math.max(1, pesate)), 1100); return; } fase = 'metti'; Audio.sfx('no'); dico(`No: il ${i + 1} è giusto. Vale una pesata.`); return scrivi(`il ${i + 1} è giusto`); }
      posto[i] = (posto[i] + 1) % 3; Audio.sfx('ok'); inclina(0); dico(''); disegna(); }; });
    q('.vai').onclick = () => { if (fase !== 'metti' || !su(1).length || !su(2).length) return; const a = su(1), b = su(2), s = a.reduce((n, i) => n + kg(i), 0) - b.reduce((n, i) => n + kg(i), 0); Audio.sfx('knock'); inclina(s ? s > 0 ? -9 : 9 : 0); dico(s ? `Scende il piatto di ${s > 0 ? 'sinistra' : 'destra'}.` : 'In pari.'); scrivi(`${nomi(a)} <b>${s ? s > 0 ? 'più di' : 'meno di' : 'come'}</b> ${nomi(b)}`); };
    q('.dico').onclick = () => { if (fase === 'si') return; fase = fase === 'indica' ? 'metti' : 'indica'; dico(fase === 'indica' ? 'Tocca il peso falso.' : ''); disegna(); };
    q('.togli').onclick = () => { if (fase !== 'metti') return; posto.fill(0); inclina(0); dico(''); disegna(); }; q('.via').onclick = () => { if (fase !== 'si') chiudi(null); };
    Input.onOk = () => {}; Input.onMenu = () => { if (fase !== 'si') chiudi(null); };
    dico('Tocca un peso: sinistra, destra, fuori.'); disegna();
  });
}
