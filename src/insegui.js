// Farsi trovare: su una carta di luoghi e strade due gruppi si cercano, e ognuno sa solo dov'era l'altro ieri. Chi corre dietro a un ago così arriva sempre un giorno dopo. Lo usa «Cose spaiate», capitolo 3.
// q: { titolo, dice, luoghi: { id: { n: nome, x, y (da 0 a 100), aperto: 1 se non ci si può fermare } }, strade: [[a, b]], noi, loro, ronda: { giro: [id], n: chi sono }, max: giorni, chi: come si chiamano loro,
//   perso: { ronda, tempo, incrocio } } (frasi). Ogni giorno: noi ci spostiamo in un luogo vicino o restiamo; loro fanno un passo verso dove eravamo ieri; la ronda fa un passo del suo giro.
//   Ci si trova quando a fine giornata si è nello stesso luogo. Se ci si scambia di posto non ci si vede: si passa a quote diverse. Dove arriva la ronda si viene visti, e si ricomincia.
// → { v: 0-2, errori, giorni }: 2 senza errori, 1 con uno, 0 con due o più. Dopo il terzo errore vengono loro. Nelle prove decide auto.insegui(q), che restituisce quanti errori.
import { ui, el, auto, smetti } from './ui.js';
import { Input } from './input.js';
import { Audio } from './audio.js';
export const vicini = (q, a) => q.strade.flatMap(([x, y]) => x === a ? [y] : y === a ? [x] : []);
// Il prossimo passo sulla via più corta; a parità, la prima strada nell'elenco
export const passo = (q, da, a) => { if (da === a) return da; const via = { [a]: null }, L = [a]; for (const k of L) for (const v of vicini(q, k)) if (!(v in via)) { via[v] = k; L.push(v); } const d = k => { let n = 0; for (; via[k]; k = via[k]) n++; return n; }; return vicini(q, da).filter(v => v in via).reduce((m, v) => d(v) < d(m) ? v : m); };
const dogana = (q, g) => q.ronda && q.ronda.giro[g % q.ronda.giro.length];
export const inizio = q => ({ g: 0, noi: q.noi, loro: q.loro, ieri: q.loro, ronda: dogana(q, 0), esito: '' });
export const puo = (q, m, k) => k === m.noi ? !q.luoghi[k].aperto : vicini(q, m.noi).includes(k);
export function giorno(q, m, k) {
  const n = { g: m.g + 1, noi: k, loro: passo(q, m.loro, m.noi), ieri: m.loro, ronda: dogana(q, m.g + 1), esito: '', incrocio: k !== m.noi && k === m.loro && passo(q, m.loro, m.noi) === m.noi };
  n.esito = n.ronda === k ? 'ronda' : n.loro === k ? 'trovati' : n.g >= q.max ? 'tempo' : ''; return n;
}
// La via più corta per farsi trovare: la fila dei luoghi, giorno per giorno
export function soluzione(q) {
  const m0 = inizio(q), viste = new Set(), L = [[m0, []]];
  for (const [m, via] of L) for (const k of [m.noi, ...vicini(q, m.noi)]) { if (!puo(q, m, k)) continue; const n = giorno(q, m, k), f = [...via, k]; if (n.esito === 'trovati') return f; if (n.esito) continue; const s = [n.noi, n.loro, n.g % (q.ronda?.giro.length || 1)].join(); if (!viste.has(s)) { viste.add(s); L.push([n, f]); } }
  return null;
}
// «al Mercato», «alla Gola», «all'Ancora»
const AL = [[/^Il /, 'al '], [/^La /, 'alla '], [/^L'/, 'all\''], [/^I /, 'ai '], [/^Le /, 'alle '], [/^Lo /, 'allo '], [/^Gli /, 'agli ']]; export const al = n => { const z = AL.find(([r]) => r.test(n)); return z ? n.replace(...z) : 'a ' + n; };
export const voto = errori => Math.max(0, 2 - errori);
export function insegui(q) {
  if (auto.on) { auto.log?.('', [q.titolo, q.dice, ...Object.values(q.luoghi).map(l => l.n), ...Object.values(q.perso)].join('\n')); const n = auto.insegui ? auto.insegui(q) : 0; return Promise.resolve({ v: voto(n), errori: n, giorni: soluzione(q).length }); }
  return new Promise(res => {
    let m = inizio(q), errori = 0, dice = q.dice; const okP = Input.onOk, menuP = Input.onMenu, l = k => q.luoghi[k];
    const d = el('div', '#insegui win', `<b class="tit">${q.titolo}</b><div class="mappa"><svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"></svg></div><div class="lato"><p class="dice" aria-live="polite"></p><p class="conta"></p><p class="legenda"><i class="noi"></i>Voi <i class="ieri"></i>${q.chi}, <b>ieri</b> <i class="ronda"></i>${q.ronda?.n || ''}, oggi</p><p class="legenda">Cerchio tratteggiato: ${q.segno ? '' : 'vento, '}ci si passa e basta</p><div class="tasti"><button class="btn k resta"></button></div></div>`, ui.root), $ = s => d.querySelector(s);
    const esci = r => { Input.onOk = okP; Input.onMenu = menuP; d.remove(); res(r); };
    const disegna = () => {
      const V = vicini(q, m.noi), fine = m.esito === 'trovati' || errori > 2, giro = q.ronda?.giro || [];
      $('svg').innerHTML = q.strade.map(([a, b]) => { const G = giro.some((k, i) => { const z = giro[(i + 1) % giro.length]; return k === a && z === b || k === b && z === a; }); return `<path class="${G ? 'g' : ''}${[a, b].includes(m.noi) && !fine ? ' v' : ''}" d="M${l(a).x} ${l(a).y}L${l(b).x} ${l(b).y}"/>`; }).join('');
      d.querySelectorAll('.luogo').forEach(e => e.remove());
      for (const k in q.luoghi) { const b = el('button', 'luogo' + (k === m.noi ? ' noi' : '') + (k === (fine ? m.loro : m.ieri) ? ' ieri' : '') + (k === m.ronda ? ' ronda' : '') + (l(k).aperto ? ' aperto' : '') + (V.includes(k) && !fine ? ' vai' : ''), `<i></i><span>${l(k).n}</span>`, $('.mappa')); b.dataset.k = k; b.style.left = l(k).x + '%'; b.style.top = l(k).y + '%'; b.disabled = fine || !V.includes(k); b.onclick = () => muovi(k); }
      $('.dice').textContent = dice; $('.conta').textContent = fine ? '' : `Giorno ${m.g + 1} di ${q.max}`; const r = $('.resta'); r.textContent = fine ? 'Continua' : l(m.noi).aperto ? 'Qui non ci si può fermare' : 'Resta qui'; r.disabled = !fine && !!l(m.noi).aperto; r.onclick = () => fine ? esci({ v: voto(errori), errori, giorni: m.g }) : muovi(m.noi);
    };
    const muovi = k => {
      m = giorno(q, m, k); if (m.esito === 'trovati') { dice = q.fatto; Audio.sfx('bell'); d.classList.add('fatto'); return disegna(); }
      if (m.esito) { errori++; Audio.sfx('no'); dice = q.perso[m.esito]; if (errori > 2) { dice = q.aiuto; return disegna(); } m = inizio(q); return disegna(); }
      dice = m.incrocio ? q.perso.incrocio : m.ieri === k ? `Siete ${al(l(k).n)}. ${q.segno ? 'Ieri era qui.' : 'Ieri erano qui.'} Oggi no.` : `${k === q.noi && !m.g ? '' : `Siete ${al(l(k).n)}. `}${q.segno || 'L\'ago segna: '}${l(m.ieri).n}. Ma ${q.segno ? 'era ieri' : 'è dove erano ieri'}.`; Audio.sfx('passo'); disegna();
    };
    smetti($('.tasti'), q, () => esci(null)); Input.onOk = () => { const b = document.activeElement; if (d.contains(b)) b.click(); }; Input.onMenu = () => {}; disegna();
  });
}
