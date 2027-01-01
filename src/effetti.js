// Che cosa fa davvero una mossa, in poche parole uguali per tutte: «a 5 caselle · area · rallenta». La descrizione racconta, questa riga dice.
// Si legge dai dati della mossa, quindi non può sbagliarsi: un effetto nuovo vuole qui la sua parola, altrimenti test/effetti.cjs fallisce.
// Si vede negli elenchi degli scontri e nella scheda Tecniche del menu.
const DIFESA = { scudo: 'più difesa', furia: 'più attacco' };
// Quello che non si dice qui: lo dicono già la scheda (nome, elemento, costo) o il gioco in un altro posto
export const TACE = ['name', 'd', 'fx', 'el', 'id', 'kind', 'ps', 'pe', 'pow', 'cast', 'svelta', 'mag', 'nota', 'da', 'maestro', 'vap', 'target', 'pair', 'tre', 'tranne', 'solo', 'k', 'scatto', 'warn'];
export function effetti(s, caselle = 1) {
  const o = [], t = s.target, combo = s.pair || s.tre, n = s.area || 0;
  if (t === 'self') o.push(n >= 4 ? 'tutti i compagni' : n ? 'chi sta intorno' : 'su di sé');
  else if (t === 'allies' || combo && !s.pow && !s.healPair && !s.healTre) o.push('tutto il gruppo');
  else if (t === 'foes' || s.all && s.pow) o.push('tutti i nemici');
  else { if (!combo && caselle && s.range) o.push(s.range > 1 ? `a ${s.range} caselle` : 'da vicino'); if (t === 'ally' && !n) o.push('un compagno'); if (n) o.push(n > 1 ? 'area larga' : 'area'); else if (combo && s.pow) o.push('un nemico'); }
  if (s.hits > 1) o.push(s.hits + ' colpi'); if (s.dash) o.push('ti porta accanto');
  if (s.delay) o.push('fa perdere tempo'); if (s.slow) o.push('rallenta'); if (s.dot) o.push(s.el === 'fuoco' ? 'scotta' : 'avvelena');
  if (s.spinge) o.push(s.spinge > 0 ? `spinge di ${s.spinge}` : `avvicina di ${-s.spinge}`); if (s.steal) o.push('può rubare'); if (s.ruba) o.push('fa dimenticare una mossa');
  if (s.heal || s.healPct || s.quota) o.push(combo && s.pow ? 'cura il gruppo' : 'cura'); if (s.healPair) o.push('cura voi due'); if (s.healTre) o.push('cura voi tre'); if (s.revive) o.push('rialza');
  for (const b of new Set([s.buff, s.buff2])) if (b) o.push(DIFESA[b] || b); if (s.haste) o.push('turno prima'); if (s.taunt) o.push('attira i colpi');
  if (s.ridai) o.push('rende le mosse'); if (s.chiama) o.push('chiama la creatura'); if (s.soffia) o.push(s.soffia > 0 ? 'dà vapore' : 'toglie vapore');
  return o;
}
// La riga per gli elenchi; vuota se non c'è niente da dire
export const riga = s => { const L = effetti(s); return L.length ? `<em class="fa">${L.join(' · ')}</em>` : ''; };
