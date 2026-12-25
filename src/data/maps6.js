// Mappe e campi di battaglia della storia «La Capitana». Quasi tutte sono luoghi del gioco in un'altra stagione.
import { M, MAPS, ARENAS, arena } from './maps.js';
import './maps2.js';
const NEVE = ['pinoN', 'pinoN2', 'pinoN3', 'pinoN', 'seccoN'], VERDE = ['albero', 'albero2', 'albero3', 'pino', 'pino2'];
// Mette la neve su una mappa già pronta: terreno, alberi e cespugli
const GELO = { '.': 'n', g: 'n', s: 'n' }, SPOGLIO = { albero: 'pinoN', albero2: 'pinoN2', albero3: 'seccoN', autunno: 'seccoN', rosa: 'cumulo', pino: 'pinoN', pino2: 'pinoN3', cespuglio: 'cumulo', roccia: 'rocciaN' };
export const innevata = b => ({ ...b, rows: b.rows.map(r => r.replace(/[.gs~]/g, c => GELO[c] || 'i')), props: b.props.map(([k, ...r]) => [SPOGLIO[k] || k, ...r]) });
const MAI = 'mai'; // un'uscita che in questa storia non si prende: resta il motivo per non farlo
const chiusa = (e, no) => ({ ...e, need: MAI, no });
// La strada verso il forte: la stessa d'inverno e in primavera
const strada = inverno => {
  const t = inverno ? 'n' : '.', m = new M(30, 58, 'T'), via = [[15, 57], [15, 49], [9, 43], [10, 35], [19, 30], [20, 22], [14, 16], [15, 0]]; m.path(via, 6, t).blob(9, 41, 6, 4.4, t).blob(20, 27, 6.4, 5, t).blob(15, 7, 8, 5, t).blob(8, 41, 2.8, 1.7, inverno ? 'i' : '~').path(via, 2, ',').rect(5, 0, 8, 3, '#').rect(18, 0, 8, 3, '#').rect(13, 0, 5, 3, ',');
  m.forest(inverno ? NEVE : VERDE, 23, .62, t); m.put(['carroP', 18.6, 50.6, { id: 'carro' }], ['casa2', 23, 24.4, { id: 'fienile' }], ['fieno', 20.4, 24.8], ['staccionata', 25.4, 27.6], ['staccionata', 24.3, 27.6], ['pozzo', 17.6, 29.4], ['torcia', 12.4, 3.4], ['torcia', 17.6, 3.4], ['stendardoB', 11, 3.6], ['stendardoB', 19, 3.6], ['falo', 18.4, 6.4], ['cassa', 20, 5.6], [inverno ? 'cumulo' : 'rosa', 11.4, 8.4], [inverno ? 'rocciaN' : 'roccia', 12, 37], ['sasso', 13, 33]); return m.out();
};
const cerca = (m, to) => (MAPS[m].exits || []).find(e => e.to === to);
Object.assign(MAPS, {
  neveI: { name: '', theme: 'neve', env: 'grigio', music: 'brina', build: () => strada(1), exits: [] },
  primaI: { name: 'La strada del forte', theme: 'terra', env: 'mattina', music: 'speranza', build: () => strada(0), exits: [] },
  boscoI: { name: 'Bosco dei Sussurri', theme: 'terra', env: 'notte', music: 'bosco', build: () => { const b = MAPS.bosco.build(); return { ...b, props: b.props.filter(p => p[0] !== 'bacche') }; }, chests: [['ib1', 24, 6.5, 'pozione4', 3], ['ib2', 5, 24, 'tisana3', 2], ['ib3', 41.5, 12, 'grappa', 2]], foes: [['boscoI1', 15, 16], ['boscoI2', 24, 9], ['boscoI3', 30, 19.6], ['boscoI2', 7, 24], ['boscoI1', 39, 12]], save: [31.5, 21.6],
    exits: [chiusa(cerca('bosco', 'forte'), 'Il forte può aspettare. Ponteluce no.'), { ...cerca('bosco', 'ponteluce'), to: 'ponteI', need: undefined, no: undefined }] },
  ponteI: { name: 'Ponteluce', theme: 'terra', env: 'festa', music: 'festa', build: () => MAPS.ponteluce.build(), chests: [['ip1', 45.4, 28.8, 'pozione4', 2]], save: [18.4, 11.4], exits: [chiusa(cerca('ponteluce', 'bosco'), 'Holt e i ragazzi tengono il bosco. Io ho detto dieci minuti. Ne restano nove.'), chiusa(cerca('ponteluce', 'miniera'), 'Là sotto ormai non c\'è più nessuno da svegliare. È già qui, e balla.')] },
  ponteN: { name: 'Ponteluce, d\'inverno', theme: 'neve', env: 'neve', music: 'brina', build: () => innevata(MAPS.ponteluce.build()), chests: [['iq1', 45.4, 28.8, 'pozione5', 3], ['iq2', 23, 5, 'tisana4', 3]], save: [18.4, 11.4], exits: [chiusa(cerca('ponteluce', 'bosco'), 'Di là arrivano gli stendardi rossi. Il nostro posto è il ponte.'), chiusa(cerca('ponteluce', 'miniera'), 'Le famiglie sono già nella miniera. Se ci vado io, ci portano dietro la guerra.')] },
  forteI: { name: 'Forte Falco, d\'inverno', theme: 'forte', env: 'neve', music: 'forte', build: () => innevata(MAPS.forte.build()), chests: [['if1', 33, 21, 'pozione5', 2], ['if2', 2.4, 5, 'mantelloC', 1]], save: [12, 17], exits: [chiusa(MAPS.forte.exits[0], 'Prima il calendario, poi il cancello. L\'ho insegnato io, questo.')], doors: [{ x: 17.5, y: 8, to: 'ufficioI', tx: 6.5, ty: 9, dir: 'up' }] },
  ufficioI: { name: 'Comando di Forte Falco', fuori: 'neve', theme: 'interno', env: 'internoN', music: 'forte', build: () => MAPS.ufficio.build(), exits: [{ ...MAPS.ufficio.exits[0], to: 'forteI' }] },
  cellaI: { name: 'La Casa del Debito', theme: 'cella', env: 'cella', music: 'cella', build: () => MAPS.cella.build(), exits: [chiusa(MAPS.cella.exits[0], 'Senza di lei non esco.')], chests: [['ic1', 34, 9.4, 'camice', 1], ['ic2', 4, 9.6, 'pozione5', 2], ['ic3', 10, 18.6, 'grappa', 2]], foes: [['cellaI1', 25, 22], ['cellaI2', 9, 22], ['cellaI1', 28, 9]], save: [13.4, 21.6] },
  valicoI: { name: 'Valico di Brina', theme: 'neve', env: 'valico', music: 'varco', build: () => { const b = MAPS.valico.build(); return { ...b, props: b.props.filter(p => !/trivella|stendardoV/.test(p[0])) }; }, exits: [chiusa(MAPS.valico.exits[0], 'Se torno giù adesso, loro arrivano con me.')], chests: [['iv1', 35.4, 20.6, 'pozione5', 3], ['iv2', 11, 20.6, 'armatura4', 1]], foes: [['valicoI1', 17, 22], ['valicoI2', 32, 18], ['valicoI1', 24, 16]], save: [22, 30] },
});
Object.assign(ARENAS, {
  boscoN: { ...ARENAS.bosco, env: 'notte' }, forteP: { ...ARENAS.forte, env: 'mattina' },
  festaI: { ...ARENAS.villaggio, env: 'festa', build: () => { const b = ARENAS.villaggio.build(); b.props.push(['corda', 5.4, 3.6], ['corda', 10.6, 3.6], ['lanterna', 7.6, 11]); return b; } },
  ponteN: arena('neve', 'neve', 'n', m => m.blob(8, 7, 6, 3, '^').put(['casa', 4.4, 3], ['mulino', 11.4, 3], ['lampione', 7.8, 3.4], ['barricata', 2.4, 11], ['cumulo', 13, 10.8]), NEVE, 'n'),
});
