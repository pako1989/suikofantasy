// Colpi in due dei nemici comuni, nella storia principale e, con `st: 1`, nelle storie a parte: il primo della coppia (`di`) guida, l'altro lo aiuta. Regole in battle-core.js (`coppia()`), prova test/coppie.cjs.
// Una volta per scontro si preparano insieme e segnano a terra dove cadrà il colpo. Si ferma abbattendo uno dei due, spezzandogli la guardia o ritardandolo; oppure ci si sposta.
export const COPPIE = [
  { id: 'cpBanditi', di: ['bandito', 'bandito'], name: 'Uno Davanti, Uno Dietro', pow: 3.4, fx: 'slash' },
  { id: 'cpMiniera', di: ['ragno', 'pipistrello'], name: 'Rete e Picchiata', pow: 1.7, el: 'terra', fx: 'smash' },
  { id: 'cpRovine', di: ['drone', 'sentinella'], name: 'Bersaglio Agganciato', pow: 1.8, el: 'luce', fx: 'bolt' },
  { id: 'cpFuoco', di: ['balestriere', 'imperiale'], name: 'Alzate le Punte', pow: 3.6, fx: 'shot' },
  { id: 'cpLance', di: ['magoimp', 'imperiale'], name: 'Lance Roventi', pow: 1.5, el: 'fuoco', fx: 'fire' },
  { id: 'cpNeve', di: ['lupoB', 'civetta'], name: 'Caccia Bianca', pow: 2.1, el: 'acqua', fx: 'ice' },
  { id: 'cpVarco', di: ['mercenario', 'tiratore'], name: 'Tenaglia', pow: 3.1, fx: 'slash' },
  { id: 'cpValico', di: ['incendiario2', 'lanciere2'], name: 'Bordata', pow: 1.45, el: 'fuoco', fx: 'fire' },
  { id: 'cpVapore', di: ['corazza', 'segugio'], name: 'Valvole Aperte', pow: 2.3, el: 'fuoco', fx: 'fire' },
  { id: 'cpGelo', di: ['gelatore', 'guardiaV'], name: 'Muro di Brina', pow: 1.35, el: 'acqua', fx: 'ice' },
  { id: 'cpFerro', di: ['gelatore', 'corazza'], name: 'Ferro Freddo', pow: 1.35, el: 'acqua', fx: 'ice' },
  { id: 'cpTeatro', di: ['sicario', 'valletto'], name: 'Entrata in Scena', pow: 3, fx: 'shot' },
  { id: 'cpLume', di: ['reclutaV', 'reclutaK'], name: 'Pratica Urgente', pow: 3.2, fx: 'shot' },
  { id: 'cpCervo', di: ['cervoV', 'ecoV'], name: 'Vetro che Canta', pow: 1.9, el: 'tempo', fx: 'time' },
  { id: 'cpQuasi', di: ['ecoV', 'vetroso'], name: 'Quasi un Nome', pow: 1.1, el: 'tempo', fx: 'time' },
  { id: 'cpFilo', di: ['senzafilo', 'spolaN'], name: 'Nodo Stretto', pow: 1.9, el: 'tempo', fx: 'time' },
  { id: 'cpAgo', di: ['agone', 'spolaN'], name: 'Punto Fitto', pow: 1.45, fx: 'slash' },
  { id: 'cpCuci', di: ['agone', 'senzafilo'], name: 'Taglia e Cuci', pow: 1.45, el: 'tempo', fx: 'time' },
  // Nelle storie a parte (`st`)
  { id: 'cpSaccoDr', di: ['sgherroDr', 'sgherroDr'], name: 'Rete e Sacco', pow: 3.6, fx: 'slash', st: 1 },
  { id: 'cpFantiU', di: ['fanteRU', 'fanteVU'], name: 'Per Sbaglio, Insieme', pow: 3.6, fx: 'slash', st: 1 },
  { id: 'cpPersiMp', di: ['persoKMp', 'persoVMp'], name: 'L\'Ultimo Ordine', pow: 2.4, fx: 'shot', st: 1 },
  { id: 'cpRequisAs', di: ['requisAs', 'requisAs'], name: 'Requisito Due Volte', pow: 3.6, fx: 'slash', st: 1 },
  { id: 'cpLupiT', di: ['lupoT', 'lupoT'], name: 'Uno per Rotaia', pow: 3.6, fx: 'slash', st: 1 },
  { id: 'cpVistoNs', di: ['dogKNs', 'dogVNs'], name: 'Visto e Timbrato', pow: 1.6, fx: 'smash', st: 1 },
];
