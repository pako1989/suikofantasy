// Che cosa sa fare per i suoi un nemico comune, solo nella storia principale: cura, copre un compagno ferito, incita, oppure arretra quando è messo male.
// Regole in battle-core.js (`ruolo()`, `copre()`, `spot()`), prova test/ruoli.cjs. L'intenzione si vede sempre prima, e una cura si interrompe come ogni arte.
import { SKILLS } from './chars.js';
Object.assign(SKILLS, {
  chiudiR: { name: 'Brucia e Chiudi', kind: 'arte', pe: 0, quota: .3, range: 6, target: 'ally', cast: 7, fx: 'heal' }, feritaR: { name: 'Ghiaccio sulla Ferita', kind: 'arte', pe: 0, quota: .3, range: 6, target: 'ally', cast: 7, fx: 'heal' }, prorogaR: { name: 'Proroga', kind: 'arte', pe: 0, quota: .3, range: 6, target: 'ally', cast: 7, fx: 'heal' }, puntoR: { name: 'Punto Svelto', kind: 'arte', pe: 0, quota: .3, range: 6, target: 'ally', cast: 7, fx: 'heal' },
  bendeR: { name: 'Bende d\'Ordinanza', kind: 'arte', pe: 0, quota: .3, range: 6, target: 'ally', cast: 7, fx: 'heal' },
  copreR: { name: 'Davanti a Te', kind: 'tec', ps: 0, copre: 1, range: 4, target: 'ally', dash: 1, svelta: 45, fx: 'guard' },
  addossoR: { name: 'Addosso!', kind: 'tec', ps: 0, buff: 'furia', range: 6, target: 'ally', svelta: 40, fx: 'guard' }, ululatoR: { name: 'Ululato', kind: 'tec', ps: 0, buff: 'furia', range: 6, target: 'ally', svelta: 40, fx: 'guard' }, pagaR: { name: 'Paga Doppia', kind: 'tec', ps: 0, buff: 'furia', range: 6, target: 'ally', svelta: 40, fx: 'guard' }, inchinoR: { name: 'Dopo di Lei', kind: 'tec', ps: 0, buff: 'furia', range: 6, target: 'ally', svelta: 40, fx: 'guard' },
});
// k: che cosa fa; id: la tecnica che usa. Chi arretra non ne ha: tiene la distanza quando ha pochi PV
export const RUOLI = {
  magoimp: { k: 'cura', id: 'chiudiR' }, gelatore: { k: 'cura', id: 'feritaR' }, commissario: { k: 'cura', id: 'prorogaR' }, spolaN: { k: 'cura', id: 'puntoR' },
  sentinella: { k: 'copre', id: 'copreR' }, imperiale: { k: 'copre', id: 'copreR' }, cervo: { k: 'copre', id: 'copreR' }, lanciere2: { k: 'copre', id: 'copreR' }, reclutaK: { k: 'copre', id: 'copreR' }, vetroso: { k: 'copre', id: 'copreR' },
  bandito: { k: 'incita', id: 'addossoR' }, lupoB: { k: 'incita', id: 'ululatoR' }, mercenario: { k: 'incita', id: 'pagaR' }, valletto: { k: 'incita', id: 'inchinoR' },
  drone: { k: 'arretra' }, balestriere: { k: 'arretra' }, civetta: { k: 'arretra' }, tiratore: { k: 'arretra' }, incendiario2: { k: 'arretra' }, sicario: { k: 'arretra' }, reclutaV: { k: 'cura', id: 'bendeR' },
};
export const DETTO = { cura: ['Cura', 'Rimette in piedi i compagni feriti. La cura si prepara: si interrompe spezzandogli la guardia o ritardandolo.'], copre: ['Protegge', 'Si mette davanti a un compagno ferito e prende il colpo al posto suo. I colpi ad area lo scavalcano.'], incita: ['Incita', 'Rende più forte l\'attacco di un compagno.'], arretra: ['Arretra', 'Con pochi PV si tiene lontano: conviene raggiungerlo o colpirlo da distante.'] };
