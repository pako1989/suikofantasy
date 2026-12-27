// Il centralino: chi si collega con chi. Lo usa «Pronto, chi parla?».
// centralino({ titolo, dice, posti: [{ id, n, s }], chiama: [{ da, vuole, dice }], cavi }) → [[da, a], ...]
//   chiama: chi ha la luce accesa e chi ha chiesto; si può collegare anche con qualcun altro, o lasciar suonare. Senza `chiama` si collega chi si vuole.
//   cavi: quanti fili ci sono. Si toccano due prese per collegarle, una presa occupata per staccarla. Nelle prove decide auto.centralino.
import { ui, el, auto } from './ui.js';
import { Input } from './input.js';
import { Audio } from './audio.js';
const TINTE = ['#e8a24a', '#6cc5a4', '#dc7a92'];
export function centralino({ titolo, dice, posti, chiama = [], cavi = 3 }) {
  const nome = id => posti.find(p => p.id === id).n;
  if (auto.on) { auto.log?.('', [titolo, dice, ...posti.map(p => `${p.n}. ${p.s || ''}`), ...chiama.map(c => c.dice)].join('\n')); return Promise.resolve(auto.centralino ? auto.centralino(chiama, posti.map(p => p.id), cavi) : chiama.slice(0, cavi).map(c => [c.da, c.vuole])); }
  return new Promise(res => {
    const F = Array(cavi).fill(null); let su = null, fine = false; const okP = Input.onOk, menuP = Input.onMenu;
    const d = el('div', '#centralino win', `<b>${titolo}</b><p>${dice}</p><ul>${chiama.map(c => `<li><b>${nome(c.da)}</b> ${c.dice}</li>`).join('')}</ul><div class="quadro"><svg aria-hidden="true"></svg><div class="prese"></div></div><div class="stato" aria-live="polite"></div><button class="btn k via">Passa la linea</button>`, ui.root), $ = s => d.querySelector(s);
    const chi = id => F.findIndex(f => f && f.includes(id)), vivo = id => chiama.some(c => c.da === id);
    const B = posti.map(p => { const b = el('button', 'presa', `<i></i><b>${p.n}</b>${p.s ? `<span>${p.s}</span>` : ''}`, $('.prese')); b.dataset.id = p.id; b.onclick = () => tocca(p.id); return b; });
    const tocca = id => {
      if (fine) return; const k = chi(id); if (k >= 0) { F[k] = null; su = null; Audio.sfx('passo'); return disegna(); }
      if (su === id) su = null; else if (!su) { if (!F.includes(null) || chiama.length && !vivo(id)) return Audio.sfx('no'); su = id; } else { F[F.indexOf(null)] = [su, id]; su = null; }
      Audio.sfx('ok'); disegna();
    };
    const disegna = () => {
      B.forEach(b => { const id = b.dataset.id, k = chi(id); b.classList.toggle('luce', vivo(id) && k < 0); b.classList.toggle('su', su === id); b.style.setProperty('--filo', k < 0 ? '' : TINTE[k]); b.classList.toggle('presa-su', k >= 0); b.setAttribute('aria-pressed', k >= 0 || su === id); });
      const q = $('.quadro').getBoundingClientRect(), c = id => { const r = B.find(b => b.dataset.id === id).querySelector('i').getBoundingClientRect(); return [r.x + r.width / 2 - q.x, r.y + r.height / 2 - q.y]; }, v = $('svg'); v.setAttribute('viewBox', `0 0 ${q.width} ${q.height}`);
      v.innerHTML = F.map((f, k) => { if (!f) return ''; const [x, y] = c(f[0]), [X, Y] = c(f[1]), g = Math.max(y, Y) + 26 + k * 6; return `<path d="M${x} ${y}C${x} ${g} ${X} ${g} ${X} ${Y}" stroke="${TINTE[k]}"/>`; }).join('');
      const n = F.filter(Boolean).length, mute = chiama.filter(c => chi(c.da) < 0).length;
      $('.stato').textContent = su ? `${nome(su)}: con chi?` : `Fili usati: ${n} su ${cavi}${mute ? mute > 1 ? `. Suonano ancora in ${mute}` : '. Una linea suona ancora' : ''}`; $('.via').disabled = !n || !!su;
    };
    const esci = () => { if (fine || $('.via').disabled) return; fine = true; removeEventListener('resize', disegna); Audio.sfx('knock'); d.classList.add('fatto'); setTimeout(() => { Input.onOk = okP; Input.onMenu = menuP; d.remove(); res(F.filter(Boolean)); }, 500); };
    $('.via').onclick = esci; Input.onOk = esci; Input.onMenu = () => {}; addEventListener('resize', disegna); disegna();
  });
}
