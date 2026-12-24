// La Capitana: la storia che si apre dopo il primo finale. Qui stanno solo lo sblocco e l'avvio; la trama è in story6.js e scene6.js.
import { S, newGame, DIFF } from '../state.js';
import { ui } from '../ui.js';
import { visti, scrivi } from './finali.js';
import { wait } from '../util.js';
import { STORY } from './story.js';
export const capitana = {
  aperta: () => Object.keys(visti().f || {}).length > 0, finita: () => !!visti().capitana,
  chiudi: () => { const v = visti(); v.capitana = 1; scrivi(v); },
};
export async function inizioCapitana(g) {
  g.mode = 'world'; ui.log.length = ui.vicini.length = 0; newGame(); S.storia = 'capitana'; S.eroe = 'ilaria'; S.items = {}; S.gold = 0; await wait(0);
  S.diff = await ui.choose('Scegli la difficoltà. Potrai cambiarla quando vuoi dal menu, alla voce Opzioni.', DIFF.map(d => `${d.n}. ${d.d}`));
  return STORY.capitana(g.world);
}
