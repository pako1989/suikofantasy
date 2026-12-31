// La regola di ogni capo della storia principale: una sola, sempre in vista in alto durante lo scontro, che si può capire e sfruttare. Mai nelle storie a parte. Prova test/regole.cjs.
// Chiave: lo scontro in FIGHTS. k: che cosa fa (metodi `r...` in battle-core.js); t: titolo; d: spiegazione, letta all'inizio e nella scheda del capo; n, su, giu: i suoi numeri.
export const REGOLE = {
  custode: { k: 'fissa', t: 'Guarda chi lo colpisce', d: 'Il Custode si volta verso <b>l\'ultimo che gli ha fatto male</b>, e se può arrivarci colpisce lui. Scegliete voi chi deve essere.' },
  ilaria: { k: 'ripete', n: 1, giu: .7, t: 'Conosce i vostri colpi', d: 'Ilaria vi ha addestrati: <b>la stessa mossa due volte di fila</b> le fa meno male, anche se la fanno due persone diverse. Cambiate a ogni colpo.' },
  esattore: { k: 'riscuote', n: 15, t: 'Riscuote', d: 'A ogni suo turno l\'Esattore porta via <b>15 PS a chi ne ha di più</b>. Meglio spenderli che metterli da parte.' },
  mietitore: { k: 'vicini', su: 1.12, giu: .84, t: 'Miete chi sta vicino', d: 'I suoi colpi fanno più male a <b>chi ha un compagno accanto</b> e meno a chi sta da solo. State larghi.' },
  inquisitrice: { k: 'arti', t: 'Non tollera le arti', d: 'L\'Inquisitrice va da <b>chi sta preparando un\'arte</b>, e se lo colpisce l\'arte si ferma. Guardate l\'ordine dei turni prima di cominciarne una.' },
  cerimoniera: { k: 'balla', su: 1.18, giu: .9, t: 'Qui si balla', d: 'Fa più male a <b>chi non si è mosso nel suo ultimo turno</b> e meno a chi ha cambiato posto. Basta un passo.' },
  ilaria4: { k: 'ripete', n: 2, giu: .7, t: 'Conosce i vostri colpi', d: 'Ilaria ricorda <b>le ultime due mosse</b> che l\'hanno colpita, di chiunque siano: se tornano, le fanno meno male.' },
  coro: { k: 'voci', giu: .85, n: 3, t: 'Tante voci', d: 'Finché canta <b>almeno un\'eco</b>, il Coro subisce meno danni. Ogni eco che tace gli toglie tre tacche di guardia.' },
  campanaro5: { k: 'rintocco', n: 7, su: .3, t: 'Rintocco', d: 'Ogni sette azioni suona la campana, e il Campanaro riprende <b>una parte dei PV persi dall\'ultimo rintocco</b>. Se nel frattempo gli spezzate la guardia, la campana tace.' },
  telaio5: { k: 'filo', n: 2, su: .22, t: 'Il filo', d: 'A ogni suo turno lega <b>due compagni vicini</b>: quando uno dei due è colpito, soffre anche l\'altro. Il filo si spezza quando sono a tre caselle di distanza.' },
};
