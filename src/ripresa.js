// Riaprire una partita salvata dentro una scena: certi luoghi si vedono solo lì e non hanno uscite. Se non c'è niente da fare e nessun modo di andarsene,
// si torna dove la scena avrebbe riportato il gruppo; se la storia era già finita, lo si dice. Prova: tools/riapri.cjs, test/riaperta.cjs.
import { MAPS } from './data/maps.js';
import { STORY } from './data/story.js';
import { S } from './state.js';
// Dove riporta ogni luogo: la mappa e il punto che la scena usa quando finisce. «princ» è la storia principale
export const RITORNO = {
  princ: { casavohl: ['vostrad', 34, 24.6, 'up'], tronoK: ['aeronave', 8, 10.4, 'right'], teatro: ['altariva', 26.5, 13, 'down'], circo: ['altariva', 43, 38.4, 'down'], torre: ['rocca', 21, 19, 'down'] },
  smemora: { stanzaOb: ['sottovoceOb', 20, 18.8, 'down'] },
};
export const chiuso = W => {
  const d = MAPS[W.map]; if (W.lock || d.exits?.length || d.doors?.length || (STORY.zones[W.map] || []).some(z => !z.if || z.if())) return false;
  return !W.ents.some(e => e.foe || e.talk && !e.hidden && !e.dop && (!e.quando || e.quando(W, e))) && !W.stage.props.some(p => p.act && !/^ch/.test(p.o?.id || '') && p.k !== 'salvataggio');
};
// 'torna': spostato; 'fine': la storia era finita; niente: si gioca da dove si era
export function riporta(W) {
  if (S.storia && S.flags.finita) return 'fine'; if (!chiuso(W)) return ''; const q = RITORNO[S.storia || 'princ']?.[W.map]; if (!q) return 'fine'; W.enter(...q); return 'torna';
}
