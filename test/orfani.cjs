// Prova delle cose rimaste indietro: mappe dove non si arriva mai, nemici fuori dagli scontri, scontri e oggetti mai usati, aspetti e arredi senza nessuno, file mai caricati.
// Se fallisce: usare la cosa segnalata, oppure toglierla. Uso: python3 -m http.server 8123 & node test/orfani.cjs
const { chromium } = require('playwright'), fs = require('fs'), path = require('path');
const giro = d => fs.readdirSync(d, { withFileTypes: true }).flatMap(e => e.name === 'vendor' ? [] : e.isDirectory() ? giro(d + '/' + e.name) : /\.js$/.test(e.name) ? [d + '/' + e.name] : []);
// Disegni pronti ma non ancora messi in nessuna mappa: si possono usare
const SCORTA = ['altana', 'segnaleT0', 'caldaiaT0', 'lumeD0'];
process.chdir(path.join(__dirname, '..'));
(async () => {
  let bad = 0; const ko = t => { bad++; console.log('ERRORE', t); }, leggi = f => fs.readFileSync(f, 'utf8'), file = giro('src'), tutto = file.filter(f => !/ritratti\.js$/.test(f)).map(leggi).join('\n');
  const visti = new Set(), segui = f => { if (visti.has(f)) return; visti.add(f); for (const m of leggi(f).matchAll(/(?:from|import)\s*\(?\s*['"](\.[^'"]+)['"]/g)) { const q = path.join(path.dirname(f), m[1]); if (fs.existsSync(q)) segui(q); else ko(`${f} carica ${m[1]}, che non c'è`); } }; segui('src/main.js');
  for (const f of file) if (!visti.has(f) && !new RegExp(path.basename(f).replace('.', '\\.')).test(tutto)) ko('file mai caricato: ' + f);
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] }), p = await b.newPage(); p.on('pageerror', e => ko(e.stack)); await p.goto('http://localhost:8123/#prova'); await p.waitForFunction('window.ok', null, { timeout: 60000 });
  const K = await p.evaluate(async () => { const { MAPS } = window.G, c = await import('/src/data/chars.js'), l = await import('/src/data/looks.js'), a = await import('/src/art/props.js'); return { mappa: Object.keys(MAPS), nemico: Object.keys(c.ENEMIES), scontro: Object.keys(c.FIGHTS), oggetto: Object.keys(c.ITEMS), abilità: Object.keys(c.SKILLS).filter(k => !c.SKILLS[k].da), aspetto: Object.keys(l.LOOKS), arredo: Object.keys(a.PROPS) }; }); await b.close();
  // Conta un nome fra virgolette, in una battuta («nome umore|»), in un comando «@» o dopo un punto; la riga che lo definisce («nome: …») non conta. I nomi dei suoni sono un'altra cosa
  const righe = tutto.replace(/sfx(\(|: )'\w+'/g, '').split('\n');
  // Due arredi con lo stesso nome si coprono a vicenda, senza errori
  const nomi = {}, ART = require('path').join(__dirname, '../src/art'); for (const f of require('fs').readdirSync(ART).filter(f => /^props/.test(f))) for (const m of require('fs').readFileSync(ART + '/' + f, 'utf8').matchAll(/^ {2}(\w+): (?:\(.*?\) => |mondo\()/gm)) { if (nomi[m[1]]) ko(`arredo due volte: ${m[1]} (${nomi[m[1]]}, ${f})`); nomi[m[1]] = f; }
  for (const k in K) for (const id of K[k]) if (!(k === 'arredo' && SCORTA.includes(id)) && !righe.some(t => t.includes(id) && new RegExp(`['"\`]${id}['"\`]|\\b${id} [nfratsdcg]\\||@\\w+ [^\\n]*\\b${id}\\b|(LOOKS|ITEMS|SKILLS|PROPS|MAPS|ENEMIES|FIGHTS)\\.${id}\\b(?! *= )`).test(t))) ko(`${k} mai usato: ${id}`);
  console.log(Object.entries(K).map(([k, L]) => `${k} ${L.length}`).join(', ') + `, file ${visti.size}`); console.log(bad ? bad + ' errori' : 'Tutto a posto'); process.exit(bad ? 1 : 0);
})().catch(e => { console.log('ERRORE', e); process.exit(1); });
