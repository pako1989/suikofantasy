// Terreni e tempo negli scontri (regole in src/battle-core.js, prova test/terreni.cjs). Quali scontri li hanno sta in campi.js: `terra` sono le caselle per tipo, `cielo` è 'pioggia' o 'vento' e vale su tutto il campo.
// erba: ripara dai colpi che arrivano da lontano, ma col fuoco brucia. ghiaccio: chi viene spinto non si ferma finché non ne esce; il fuoco lo scioglie. fuoco: scotta chi ci comincia il turno o ci finisce spinto.
export const TERRE = {
  erba: { nome: 'Erba alta', nota: ['L\'<b>erba alta</b> ripara: chi ci sta dentro subisce meno dai colpi che arrivano <b>da lontano</b>. Il fuoco la brucia.'] },
  ghiaccio: { nome: 'Ghiaccio', nota: ['Le caselle lucide sono <b>ghiaccio</b>. Ci si cammina bene, ma chi viene <b>spinto</b> scivola finché non ne esce. Il fuoco lo scioglie.'] },
  fuoco: { nome: 'Fiamme', nota: ['Attenzione alle <b>fiamme</b>: scottano chi ci comincia il turno e chi ci viene spinto. L\'acqua le spegne. Vale per tutti.'] },
};
export const CIELI = {
  pioggia: { nome: 'Pioggia', nota: ['<b>Piove.</b> Sono tutti bagnati: l\'<b>acqua</b> fa più male, il <b>fuoco</b> meno, e l\'erba non brucia.'] },
  vento: { nome: 'Vento forte', nota: ['Tira un <b>vento forte</b>. Chi viene spinto fa <b>una casella in più</b>, e i colpi da più di due caselle fanno meno male.'] },
};
