// Prova degli spartiti e di CAMBI: battute della lunghezza giusta, melodia d'accordo con l'accordo, file presenti e lunghi quanto lo spartito; nessun brano torna troppo nelle storie a parte.
// Uso: python3 -m http.server 8123 & node test/musica.cjs
const { chromium } = require('playwright');
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] }), p = await b.newPage({ viewport: { width: 300, height: 480 } }), err = []; p.on('pageerror', e => err.push(e.message));
  await p.goto('http://localhost:8123/#prova'); await p.waitForFunction('window.ok', null, { timeout: 60000 });
  const r = await p.evaluate(async () => {
    const { TRACKS, CAMBI, CAPITOLI } = await import('/src/data/music.js'), { STORIE } = await import('/src/data/storie.js'), { compile } = await import('/src/synth.js'), { suo } = await import('/src/audio.js'), { S } = window.G, no = [], nuovi = new Set([...Object.values(CAMBI).flatMap(Object.values), ...Object.values(CAPITOLI).flatMap(Object.values)]);
    const c = new OfflineAudioContext(1, 1, 44100); await Promise.all(Object.keys(TRACKS).map(async k => {
      const t = TRACKS[k], m = t.m || 16, B = t.mel.split('|'), n = t.ch.split(' ').length; if (B.length > n) no.push(`${k}: ${B.length} battute e ${n} accordi`);
      for (const [i, q] of B.entries()) { const s = q.trim().split(/\s+/).reduce((a, x) => a + +x.split(':')[1], 0); if (s !== m / 2) no.push(`${k}: la battuta ${i + 1} dura ${s}`); }
      if (nuovi.has(k)) { const z = compile(k); for (const [t0, nota] of z.mel.ev) if (t0 % (m / 2) === 0 && !z.ch[t0 / (m / 2)].some(x => (x - nota) % 12 === 0)) no.push(`${k}: battuta ${t0 / (m / 2) + 1} comincia fuori dall'accordo`); }
      const f = await fetch(`/audio/${k}.mp3`); if (!f.ok) return no.push('manca il file ' + k); const d = (await c.decodeAudioData(await f.arrayBuffer())).duration, v = n * m * 15 / t.bpm; if (d < v + (t.once ? 0 : .1) || d > v + 2.3) no.push(`${k}: dura ${d.toFixed(2)} invece di ${v.toFixed(2)}`);
    }));
    for (const [s, q] of Object.entries(CAMBI)) { if (!STORIE.some(x => x.id === s)) no.push('storia ' + s); for (const [a, z] of Object.entries(q)) { if (!TRACKS[a] || !TRACKS[z]) no.push(`${s}: ${a} ${z}`); if (Object.values(q).filter(x => x === z).length > 1) no.push(`${s}: ${z} vale per due momenti diversi`); if (Object.values(CAMBI).some(w => w[z])) no.push(`${s}: ${z} cambia ancora`); } }
    const prima = S.storia; S.storia = 'borgo'; if (suo('ninna') !== CAMBI.borgo.ninna || suo('villaggio') !== 'villaggio') no.push('il cambio non vale nella storia'); delete S.storia; if (suo('ninna') !== 'ninna' || suo('boss') !== 'boss') no.push('la storia principale cambia'); const fl = S.flags; for (const [f, v] of [[{}, 'battaglia'], [{ cap2: 1 }, 'scontro2'], [{ cap2: 1, cap3: 1 }, 'scontro3'], [{ cap2: 1, cap3: 1, cap4: 1 }, 'scontro4'], [{ cap2: 1, cap3: 1, cap4: 1, cap5: 1 }, 'scontro5']]) { S.flags = f; if (suo('rocca') !== (f.cap5 ? 'rocca' : f.cap4 ? 'rocca4' : f.cap3 ? 'rocca3' : 'rocca')) no.push('la Rocca suona ' + suo('rocca')); if (suo('battaglia') !== v) no.push(`scontri: ${suo('battaglia')} invece di ${v}`); } S.storia = 'rotta'; if (suo('battaglia') !== 'battaglia') no.push('i brani dei capitoli entrano nelle altre storie'); delete S.storia; S.flags = fl; if (prima) S.storia = prima;
    const conta = {}; for (const s of STORIE) for (const k of ['ninna', 'memoria', 'triste', 'speranza', 'boss', 'battaglia']) { const z = CAMBI[s.id]?.[k] || k; conta[z] = (conta[z] || 0) + 1; } return { no, conta, n: Object.keys(TRACKS).length };
  });
  err.push(...r.no); console.log(r.n, 'brani;', JSON.stringify(r.conta)); console.log(err.length ? 'PROBLEMI\n' + err.join('\n') : 'Tutto a posto'); await b.close(); process.exit(err.length ? 1 : 0);
})();
