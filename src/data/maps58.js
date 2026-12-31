// Mappe e campi di battaglia di «Cinque chiavi». Hanno tutte un nome che finisce in Kc.
import { M, MAPS, ARENAS, arena } from './maps.js';
import '../art/props58.js';
const via = { chests: [], exits: [] };
const casa = (env, music, ...P) => ({ name: 'La casa dell\'argano', fuori: 'prato', theme: 'interno', env, music, ...via, build: () => new M(21, 15, '#').rect(1, 3, 19, 11, 'w').put(...P).out() });
const sala = (name, env, music, w, ...P) => ({ name, fuori: 'grotta', theme: 'roccia', env, music, ...via, build: () => new M(w, 15, '#').rect(1, 3, w - 2, 11, 'f').put(...P).out() });
const LUCI = [['torcia', 1.8, 4], ['torcia', 18.4, 4], ['lanterna', 6.6, 3.8], ['lanterna', 14.2, 3.8]], pompe = ['La sala delle pompe', 'miniera', 'varco', 25];
Object.assign(MAPS, {
  fondaKc: casa('internoN', 'lama', ['fotoKc', 6, 2.4, { id: 'foto', nofoot: 1 }], ['finestraKc', 10.4, 2.4, { id: 'lago', nofoot: 1 }], ['attaccapanniKc', 15.4, 2.6, { nofoot: 1 }], ['lettereKc', 6, 7.6, { id: 'lettera' }], ['stufa', 2.6, 4.6], ['arganoKc', 17, 11.6], ['gabbiaKc', 10.4, 13.2, { id: 'giu0' }]),
  ganciMKc: casa('mattina', 'memoria', ['ganciKc', 10.4, 2.6, { nofoot: 1 }], ['finestraKc', 5, 2.4, { nofoot: 1 }], ['stufa', 2.6, 4.6], ['tavolo', 16, 8], ['arganoKc', 17, 11.6]),
  lampadeKc: sala('Primo livello', 'miniera', 'miniera', 23, ['trave', 4, 3.6], ['trave', 18, 3.6], ['ganciKc', 10.4, 2.6, { id: 'medaglie', nofoot: 1 }], ['avvisoKc', 15, 2.5, { id: 'avviso', nofoot: 1 }], ['pulegKc', 4.4, 8, { id: 'cavo' }], ['carrello', 18.4, 7.4], ['macerie', 8, 12.6], ['lanterna', 13, 3.8], ['lanterna', 7, 3.8], ['scaletta', 20, 11.4, { id: 'giu1' }]),
  dormeKc: sala('Il dormitorio', 'cella', 'soffitta', 27, ['torcia', 1.8, 4], ['torcia', 25, 4], ['pozzettoKc', 13.4, 4, { id: 'lume' }], ['stufa', 3.6, 5, { id: 'pbartoloKc' }], ['scrittoKc', 8.6, 5, { id: 'plaviniaKc' }], ['solitarioKc', 18.4, 5.4, { id: 'pmedardoKc' }], ['altarinoKc', 23, 5, { id: 'pplacidaKc' }], ['brandaMu', 5, 9, { id: 'branda' }], ['brandaMu', 5, 11.6], ['brandaMu', 9, 11.6], ['brandaMu', 18, 11.6], ['brandaMu', 22, 11.6], ['lanterna', 10.8, 3.8], ['lanterna', 16, 3.8], ['scaletta', 24.6, 8.4, { id: 'giu2' }]),
  pompeKc: sala(...pompe, ['pompaKc', 5, 5], ['pompaKc', 11, 5], ['pompaKc', 17, 5], ['valvolaKc', 21.4, 8, { id: 'fango' }], ['quadernoKc', 8, 8.4, { id: 'registroP' }], ['tuboKc', 2.6, 10, { id: 'tubo' }], ['lettereKc', 12.4, 12, { id: 'tavolo58' }], ['lanterna', 14, 3.8], ['lanterna', 8, 3.8]),
  quintaKc: sala('La quinta porta', 'cella', 'memoria', 21, ...LUCI, ['portaKc', 10.4, 4.6, { id: 'porta' }], ['tuboKc', 4, 4.6]),
  quintaAKc: sala('La quinta porta', 'cella', 'memoria', 21, ...LUCI, ['portaAKc', 10.4, 4.6, { id: 'porta' }], ['tuboKc', 4, 4.6]),
  dentroKc: sala('Dietro la porta', 'miniera', 'speranza', 21, ['nomiKc', 10.4, 2.7, { id: 'nomi', nofoot: 1 }], ['lanterna', 5.6, 3.8], ['lanterna', 15.4, 3.8], ['pulpitoKc', 13.6, 7, { id: 'cassa58' }], ['macerie', 18, 4.8, { id: 'camino' }], ['barile', 2.4, 5]),
  caminoKc: { name: 'Il camino vecchio', fuori: 'grotta', theme: 'roccia', env: 'pozzo', music: 'speranza', ...via, build: () => new M(26, 15, '#').rect(2, 7, 22, 4, 'f').rect(18, 5, 5, 2, 'f').put(['lanterna', 5, 6.8], ['lanterna', 13, 6.8], ['sasso', 16, 10.6]).out() },
  piazzaKc: { name: 'Lago Fermo', theme: 'terra', env: 'mattina', music: 'speranza', ...via, build: () => { const m = new M(28, 20, 'T'); m.rect(3, 4, 22, 13, ':'); return m.forest(['albero', 'albero2', 'albero3'], 58, .55).put(['comando', 14, 6], ['casa', 6.6, 7], ['casa2', 22, 7], ['fontana', 14, 11], ['panca', 8, 14]).out(); } },
  rivaKc: { name: 'La riva del lago', theme: 'terra', env: 'notte', music: 'triste', ...via, build: () => { const m = new M(28, 20, 'T'); m.rect(3, 4, 22, 13, '.').rect(15, 4, 13, 13, '~'); return m.forest(['pinoN', 'albero', 'albero2'], 59, .55).put(['casa2', 7, 8], ['barca', 16.6, 13], ['lanterna', 11, 9.4]).out(); } },
});
Object.assign(ARENAS, {
  lampadeKc: arena('roccia', 'miniera', 'f', m => m.put(['trave', 3, 3.4], ['trave', 11, 3.4], ['pulegKc', 13.6, 3.8], ['lanterna', 5, 3.6], ['lanterna', 9, 3.6])),
  dormeKc: arena('roccia', 'cella', 'f', m => m.put(['torcia', 2, 3.6], ['pozzettoKc', 7.6, 3.8], ['torcia', 13, 3.6], ['brandaMu', 4.4, 3.8], ['brandaMu', 11, 3.8])),
  pompeKc: arena('roccia', 'miniera', 'f', m => m.put(['pompaKc', 4, 3.8], ['pompaKc', 9, 3.8], ['valvolaKc', 13, 3.8])),
  dentroKc: arena('roccia', 'cella', 'f', m => m.put(['nomiKc', 7.6, 2.8], ['torcia', 2.6, 3.6], ['torcia', 12.6, 3.6])),
});
