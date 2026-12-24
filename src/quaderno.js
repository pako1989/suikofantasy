// Il Quaderno della Capitana: al posto del Diario di Aren, nella storia che si apre dopo il primo finale.
import { S } from './state.js';
import { ui, el, esc } from './ui.js';
import { RICORDI, ric, quanti } from './data/story6.js';
import { tappa } from './data/scene6.js';
export function quaderno(main) {
  const carta = (t, h) => el('div', 'card win full', `<div class="sp"><h3>${t}</h3>${h}</div>`, main);
  carta('Obiettivo', `<p>${esc(S.obj || 'Nessuno')}</p>`);
  if (S.flags.calendario && !S.flags.cento) { const g = tappa()?.[0] ?? 0; carta('Il calendario', `<p>${g === 1 ? 'Manca un giorno.' : g ? `Mancano ${g} giorni.` : 'Non ci sono più quadratini.'}</p><div class="gessi" aria-hidden="true">${Array.from({ length: 90 }, (_, i) => `<i class="${i < 90 - g ? 'fatto' : ''}"></i>`).join('')}</div>`); }
  if (quanti() || S.flags.calendario) carta('Ricordi', (Object.keys(RICORDI).filter(ric).map(k => `<p><b>${esc(RICORDI[k][0])}</b><br>${esc(RICORDI[k][1])}</p>`).join('') || '<p>Ancora nessuno. Si raccolgono nelle sere libere.</p>') + '<p style="opacity:.7">Ogni ricordo può aprire una risposta in più, quando conta. Le sere non bastano per tutti.</p>');
  carta('Ultime battute', ui.log.slice(-40).map(([n, t]) => n === '»' ? `<p><i>Hai scelto: ${esc(t)}</i></p>` : `<p>${n ? `<b style="color:var(--oro)">${esc(n)}</b> ${esc(t)}` : `<i>${esc(t)}</i>`}</p>`).join('') || '<p>Ancora niente.</p>');
}
