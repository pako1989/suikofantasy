// Nelle storie a parte palco() lascia lo schermo nero: prima che qualcuno parli serve C.fade(0, ...).
// Si legge il testo delle storie, senza server. Per una storia giocata davvero: tools/occhio.cjs, voce BUIO.
const fs = require('fs'), path = require('path'), D = path.join(__dirname, '../src/data'), err = [];
let palchi = 0;
for (const f of fs.readdirSync(D).filter(f => /^story([6-9]|\d\d)\.js$/.test(f))) {
  const t = fs.readFileSync(path.join(D, f), 'utf8'), sc = fs.readFileSync(path.join(D, f.replace('story', 'scene')), 'utf8');
  if (!/buio: 1/.test(sc)) { console.log(f + ': palco() si schiarisce da solo'); continue; }
  if (/const palco = [^\n]*C\.fade\(0/.test(t)) { console.log(f + ': il suo palco() schiarisce sempre'); continue; }
  for (const m of t.matchAll(/await palco\(C, ([^)]*)\)/g)) {
    palchi++; const dopo = t.slice(m.index + m[0].length, m.index + 4000), luce = dopo.search(/fade\(0/), voce = dopo.search(/\b(D|G)\(C, |C\.(say|narr|choose|battle|duel)\(|\n}/);
    if (voce >= 0 && (luce < 0 || luce > voce) && !/^\n}/.test(dopo.slice(voce))) err.push(`${f}:${t.slice(0, m.index).split('\n').length} ${m[1]}: si parla a schermo nero`);
  }
}
if (palchi < 100) err.push('palchi trovati: solo ' + palchi);
console.log('Palchi controllati: ' + palchi); console.log(err.length ? err.join('\n') : 'Nessun problema'); process.exit(err.length ? 1 : 0);
