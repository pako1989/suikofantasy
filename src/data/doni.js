// Che cosa fa ogni accessorio della storia principale, oltre ai numeri (prova test/doni.cjs). DONI: accessorio → [effetto, frase]; la frase si aggiunge alla descrizione.
// Gli effetti: `EFF` qui sotto, letti come `u.do` in battle-core.js. I sigilli e la scheggia insegnano già un'arte. Un accessorio nuovo della storia principale vuole il suo, altrimenti la prova fallisce.
// arti: 1 in EFF se serve solo a chi lancia arti: il consiglio su che cosa indossare ne tiene conto.
import { ITEMS } from './chars.js';
export const EFF = {
  presto: {}, passi: {}, spalle: {}, occhi: {}, saldo: {}, asciutto: {}, pulito: {}, riparo: {}, avvio: {}, furia: {}, scudo: {}, tacca: {}, scatto: {}, coro: {}, ultimo: {}, spina: {}, guida: {}, cura: {}, fortuna: {}, oro: {},
  rapide: { arti: 1 }, risparmio: { arti: 1 }, incrina: { arti: 1 },
};
export const DONI = {
  anello: ['presto', 'Il primo turno arriva prima.'],
  ciondolo: ['riparo', 'La prima volta che si scende sotto metà PV, la difesa aumenta.'],
  piuma: ['spalle', 'Alle spalle si colpisce più forte.'],
  spilloro: ['oro', 'A fine scontro, un po\' di corone in più.'],
  stivali: ['asciutto', 'Chi li porta non rallenta mai.'],
  cardine: ['saldo', 'Nessuno sposta chi lo porta.'],
  mascheraA: ['spalle', 'Alle spalle si colpisce più forte.'],
  scarpette: ['passi', 'Una casella in più a ogni turno.'],
  voceK: ['avvio', 'Si comincia lo scontro con 25 PS in più.'],
  ricamo: ['pulito', 'Veleno e scottature non attaccano.'],
  occhialiV: ['incrina', 'Le arti tolgono una tacca di guardia in più.'],
  guantoL: ['tacca', 'Anche l\'attacco semplice toglie una tacca di guardia.'],
  piumaN: ['scatto', 'Dopo aver messo a terra qualcuno, il turno torna prima.'],
  piccoloCoro: ['coro', 'A ogni turno, chi è accanto recupera un po\' di PV.'],
  foglia4: ['occhi', 'Avvisa: nessuno prende chi la porta alle spalle.'],
  ditale: ['risparmio', 'Le arti costano un quinto in meno.'],
  spillaF: ['furia', 'Si comincia lo scontro con l\'attacco aumentato.'],
  scarpetta: ['ultimo', 'Una volta per scontro, un colpo che metterebbe a terra lascia 1 PV.'],
  volpeL: ['passi', 'Una casella in più a ogni turno.'],
  sciarpaZ: ['scudo', 'Si comincia lo scontro con la difesa aumentata.'],
  spillaT: ['spina', 'Chi colpisce da vicino si fa male.'],
  campanaB: ['guida', 'I nemici si voltano più spesso verso chi la porta.'],
  pennaN: ['rapide', 'Le arti arrivano molto prima.'],
  cucchiaioD: ['cura', 'Le cure rendono un terzo in più.'],
  amoF: ['fortuna', 'Più colpi critici.'],
  taccuinoN: ['cura', 'Le cure rendono un terzo in più.'],
  contrappesoE: ['tacca', 'Anche l\'attacco semplice toglie una tacca di guardia.'],
  ciabatteE: ['spalle', 'Alle spalle si colpisce più forte.'],
  sacchettoF: ['riparo', 'La prima volta che si scende sotto metà PV, la difesa aumenta.'],
  nodoB: ['saldo', 'Nessuno sposta chi lo porta.'],
  fischiettoM: ['guida', 'I nemici si voltano più spesso verso chi la porta.'],
  segnalibro: ['risparmio', 'Le arti costano un quinto in meno.'],
  carboncinoV: ['rapide', 'Le arti arrivano molto prima.'],
  ombrelloL: ['scudo', 'Si comincia lo scontro con la difesa aumentata.'],
  specchioC: ['occhi', 'Avvisa: nessuno prende chi la porta alle spalle.'],
  gessoMe: ['passi', 'Una casella in più a ogni turno.'],
  disegnoL: ['riparo', 'La prima volta che si scende sotto metà PV, la difesa aumenta.'],
  chiaveM: ['scudo', 'Si comincia lo scontro con la difesa aumentata.'],
  nastroP: ['coro', 'A ogni turno, chi è accanto recupera un po\' di PV.'],
  librettoC: ['occhi', 'Avvisa: nessuno prende chi la porta alle spalle.'],
  serraG: ['spina', 'Chi colpisce da vicino si fa male.'],
  registroH: ['avvio', 'Si comincia lo scontro con 25 PS in più.'],
};
// La frase va nella descrizione una volta sola; `dono` è quello che legge il resto del gioco
export function preparaDoni() { for (const k in DONI) { const it = ITEMS[k]; if (!it || it.dono) continue; it.dono = DONI[k][0]; it.d = (/[.!?]»?$/.test(it.d) ? it.d : it.d + '.') + ' ' + DONI[k][1]; } }
