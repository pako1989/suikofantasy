// Gli scontri che si incontrano girando per i luoghi della storia principale: dove una mappa aveva due o più volte lo stesso identico scontro, gli altri hanno avversari diversi.
// Una voce: mappa, quale (posto nell'elenco `foes` della mappa), id nuovo, scontro di partenza (campo, terreno, cose del posto), avversari. Il primo è quello che si vede camminando. In fondo, se serve, quanto pesa a Difficile (`clemente`).
// Devono valere quanto lo scontro di partenza (misurati con le stesse squadre). Prova: test/varianti.cjs. Va caricato dopo campi.js.
import { FIGHTS } from './chars.js';
import { MAPS } from './maps.js';
import './campi.js';
export const VARIANTI = [
  ['bosco', 3, 'bosco2b', 'bosco2', [['pipistrello', 7, 1], ['lupo', 6, 3], ['fungo', 7, 5]]],
  ['bosco', 4, 'bosco3b', 'bosco3', [['fungo', 7, 1], ['lupo', 6, 3], ['fungo', 7, 5]]],
  ['miniera', 3, 'mina1b', 'mina1', [['eco', 7, 4], ['ragno', 6, 2], ['pipistrello', 7, 1]]],
  ['rovine', 3, 'rov1b', 'rov1', [['sentinella', 6, 2], ['eco', 7, 0], ['eco', 7, 4]]],
  ['brina', 3, 'brina2b', 'brina2', [['civetta', 7, 1], ['civetta', 6, 3], ['civetta', 7, 5]]],
  ['brina', 4, 'brina1b', 'brina1', [['cervo', 6, 1], ['lupoB', 6, 4]]],
  ['varco', 2, 'varco1b', 'varco1', [['tiratore', 7, 1], ['mercenario', 5, 3], ['tiratore', 7, 5]], .9],
  ['cella', 1, 'cella1b', 'cella1', [['mercenario', 6, 4], ['carceriere', 6, 1]]],
  ['valico', 2, 'valico1b', 'valico2', [['segugio', 6, 1], ['lanciere2', 6, 3], ['segugio', 6, 5]]],
  ['caldaie', 1, 'vostrad2b', 'vostrad2', [['guardiaV', 5, 1], ['guardiaV', 5, 4], ['gelatore', 7, 2]], 1.25],
  ['caldaie', 2, 'vostrad2c', 'vostrad2', [['segugio', 6, 0], ['corazza', 6, 2], ['gelatore', 7, 5]], 1.2],
  ['caldaie', 3, 'vostrad2d', 'vostrad2', [['ecoG', 7, 0], ['corazza', 6, 2], ['ecoG', 7, 5]], 1.07],
  ['altariva', 1, 'altariva1b', 'altariva1', [['sicario', 7, 1], ['sicario', 7, 4]]],
  ['galleria', 1, 'specchi1b', 'specchi1', [['sicario', 7, 2], ['riflesso', 6, 1], ['riflesso', 6, 4]]],
  ['galleria', 2, 'specchi1c', 'specchi1', [['valletto', 6, 1], ['riflesso', 6, 4], ['riflesso', 7, 2]]],
  ['lume', 1, 'lume2b', 'lume2', [['reclutaV', 7, 2], ['reclutaK', 5, 1], ['reclutaK', 5, 4]]],
  ['bivio', 1, 'bivio1b', 'bivio1', [['commissario', 7, 3], ['reclutaV', 6, 0], ['reclutaV', 6, 5]]],
  ['vetraia', 2, 'vetraia1b', 'vetraia1', [['vetroso', 6, 4], ['cervoV', 6, 1]]],
  ['vetraia', 3, 'vetraia2b', 'vetraia2', [['ecoV', 7, 0], ['cervoV', 6, 2], ['ecoV', 7, 5]], 1.08],
  ['pozzo', 1, 'pozzo2b', 'pozzo2', [['cervoV', 6, 1], ['vetroso', 6, 4], ['ecoV', 7, 2]]],
  ['ponteB', 2, 'bianca1b', 'bianca1', [['spolaN', 6, 0], ['spolaN', 7, 2], ['spolaN', 6, 5]]],
  ['scala', 2, 'scala1b', 'scala1', [['agone', 7, 2], ['spolaN', 6, 0, { pv: 300 }], ['spolaN', 6, 3, { pv: 300 }], ['spolaN', 6, 5, { pv: 300 }]]],
  // Storie a parte
  ['boscoI', 3, 'boscoI2b', 'boscoI2', [['bengalaN', 7, 1], ['tiroN', 7, 4]]],
  ['boscoI', 4, 'boscoI1b', 'boscoI1', [['tiroN', 7, 4], ['esploraN', 6, 1]]],
  ['cellaI', 2, 'cellaI1b', 'cellaI1', [['tiroM', 7, 4], ['guardiaN', 5, 2]]],
  ['valicoI', 2, 'valicoI1b', 'valicoI1', [['segugioN', 6, 1], ['tiroN', 7, 3], ['esploraN', 5, 4]]],
  ['sottoJ', 2, 'sotJ1b', 'sotJ1', [['ratJ', 7, 1], ['ratJ', 7, 4]]],
  ['boscoY', 2, 'bosY1b', 'bosY1', [['lupoY', 6, 1], ['lupoY', 6, 4]]],
  ['salinaQ', 2, 'salQ1b', 'salQ1', [['medQ', 7, 1], ['angQ', 6, 4]]],
  ['ansaX', 2, 'ansa1Xb', 'ansa1X', [['pesoX', 6, 1], ['pesoX', 7, 4]]],
  ['dirittaH', 1, 'macchieHb', 'macchieH', [['timbroH', 6, 3], ['macchiaH', 7, 1]]],
  ['lettoUd', 1, 'cifreUdb', 'cifreUd', [['zeroUd', 6, 3], ['cifraUd', 7, 1]]],
  ['mareTn', 1, 'polvereTnb', 'polvereTn', [['gattinoTn', 7, 1, { pv: 340 }], ['gattinoTn', 6, 3, { pv: 340 }], ['gattinoTn', 7, 5, { pv: 340 }]]],
  ['boscoTn', 1, 'appesiTnb', 'appesiTn', [['cappottoneTn', 6, 1], ['cappottoneTn', 7, 4]]],
];
for (const [m, i, id, da, foes, c] of VARIANTI) { FIGHTS[id] = { ...FIGHTS[da], foes }; if (c) FIGHTS[id].clemente = (FIGHTS[da].clemente || 1) * c; MAPS[m].foes = MAPS[m].foes.map((f, j) => j === i ? [id, ...f.slice(1)] : f); }
