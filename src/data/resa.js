// Chi si arrende: quando resta solo ed è messo male, un nemico in carne e ossa posa l'arma e se ne va. Solo negli scontri comuni della storia principale. Regola in battle-core.js (`cede()`), prova test/resa.cjs.
// Per ognuno, che cosa dice. Chi non è qui combatte fino in fondo: animali, macchine e chi non parla.
export const ARRESI = {
  bandito: ['Ho una bancarella a cui tornare. Quasi.', 'Va bene! Va bene. La borsa era vuota comunque.'],
  imperiale: ['Basta. Mia madre mi aspetta per la semina.', 'Mi hanno dato la lancia ieri. Tenetela voi.'],
  balestriere: ['Ho finito i dardi. E la voglia.', 'Non vi ho visti. Dirò così.'],
  magoimp: ['Il fuoco spegnetelo voi. Io non ci riesco più.'],
  falco: ['Comandava Ilaria, qui. Non sparo a chi l\'ha conosciuta.', 'Dite alla capitana che ho tenuto la posizione. Più o meno.'],
  mercenario: ['Il contratto finiva a sera. È sera.', 'Non mi pagano abbastanza. Non mi pagano, a dire il vero.'],
  tiratore: ['Scendo. Non tirate. Scendo.'],
  carceriere: ['Le chiavi sono lì. Io ero in pausa.'],
  incendiario2: ['Senza gli altri quel cannone non lo sposto. Ciao.'],
  guardiaV: ['Kharsa è grande. Una guardia in meno non si nota.', 'Finisco il turno da un\'altra parte.'],
  gelatore: ['Ho freddo. Non lo dite a nessuno, ma ho freddo.'],
  valletto: ['I signori mi scusino. Do le dimissioni.'],
  commissario: ['Metterò a verbale che eravate in cento.'],
  reclutaK: ['Volevo fare il fornaio.', 'Mi chiamo Ennio. Così, se me lo chiedono, sapete chi ero.'],
  reclutaV: ['Posso andare? Sul serio, posso?'],
};
export const RESA = .5, TANTI = 2; // sotto quanti PV si arrende chi resta solo; quanti ne servono perché alla Rocca arrivi qualcuno
