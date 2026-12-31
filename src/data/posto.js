// Le cose del posto negli scontri: `cose: [[tipo, x, y]]` in FIGHTS. Occupano una casella; chi ci arriva può usarle, una volta sola, e colpiscono tutti quelli che ci stanno accanto (anche i compagni), tranne chi le usa.
// Regole in battle-core.js (`usa()`, `colti()`), disegni in art/propsT.js, prova test/posto.cjs. n: nome, v: che cosa si fa (il pulsante), d: che cosa succede, sk: l'effetto, spr: il disegno.
// I nemici non le usano. Solo dove il luogo le giustifica; mai accanto a chi comincia.
export const COSE = {
  puntello: { n: 'Puntello marcio', v: 'Butta giù il puntello', d: 'Il soffitto cede: chi c\'è sotto si fa male.', sk: { pow: 1.7, fx: 'smash' }, spr: 'puntelloT' },
  tronchi: { n: 'Catasta di tronchi', v: 'Sciogli la catasta', d: 'I tronchi rotolano: fanno male e spingono via di due caselle.', sk: { pow: 1.1, spinge: 2, fx: 'smash' }, spr: 'tronchiT' },
  pece: { n: 'Barile di pece', v: 'Rovescia il barile', d: 'La pece prende fuoco: scotta subito, e le fiamme restano per un po\'.', sk: { pow: .9, el: 'fuoco', dot: 1, fx: 'fire' }, fiamme: 1, spr: 'peceT' },
  valvola: { n: 'Valvola del vapore', v: 'Apri la valvola', d: 'Il getto scotta e fa perdere tempo.', sk: { pow: 1.2, delay: 18, fx: 'wind' }, spr: 'valvolaT' },
  riflettore: { n: 'Corda del riflettore', v: 'Taglia la corda', d: 'Il riflettore viene giù: fa male e fa perdere tempo.', sk: { pow: 1.5, delay: 10, fx: 'smash' }, spr: 'cordaT' },
  rete: { n: 'Rete degli acrobati', v: 'Sgancia la rete', d: 'La rete cade: fa poco male, ma rallenta e fa perdere molto tempo.', sk: { pow: .4, slow: 1, delay: 26, fx: 'hit' }, spr: 'reteT' },
  specchio: { n: 'Specchio crepato', v: 'Manda in pezzi lo specchio', d: 'Le schegge fanno male e tolgono due tacche di guardia.', sk: { pow: 1.3, tacca: 1, fx: 'ice' }, spr: 'specchioT' },
  vetro: { n: 'Vetro che canta', v: 'Fai cantare il vetro', d: 'Il suono fa male e rallenta.', sk: { pow: 1.4, el: 'tempo', slow: 1, fx: 'time' }, spr: 'vetroT' },
  nodo: { n: 'Nodo di fili', v: 'Taglia il nodo', d: 'I fili scattano: fanno male e spingono via di una casella.', sk: { pow: 1.4, spinge: 1, fx: 'slash' }, spr: 'nodoT' },
};
