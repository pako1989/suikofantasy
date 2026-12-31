// Prova dei temi dei compagni: uno per ognuno, si sente al falò e poi torna la musica di prima, in due si alternano, e si riascolta dalla scheda del Diario.
// Uso: python3 -m http.server 8123 & node test/temi.cjs [cartella per le foto]
const { chromium } = require('playwright'), foto = process.argv[2];
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] }), p = await b.newPage({ viewport: { width: 412, height: 860 } }), err = []; p.on('pageerror', e => err.push(e.message));
  await p.goto('http://localhost:8123/#prova'); await p.waitForFunction('window.ok', null, { timeout: 60000 });
  const r = await p.evaluate(async () => {
    const no = [], { g, S, auto } = window.G, W = g.world, { TEMI, temaDi, scegliTema } = await import('/src/data/temi.js'), { CHATS } = await import('/src/data/chats.js'), { CHARS } = await import('/src/data/chars.js'), { TRACKS } = await import('/src/data/music.js'), { Audio } = await import('/src/audio.js'), { newGame, addMember } = await import('/src/state.js');
    // Chi si siede al falò nella storia principale ha il suo tema; nelle altre l'id diverso deve essere la stessa persona
    for (const c of CHATS) for (const w of c.who) { if (!c.storia && !TEMI[w]) no.push(`${c.id}: ${w} non ha un tema`); const t = temaDi(w); if (t && c.storia && !CHARS[w].full.startsWith(CHARS[t.slice(2)].full)) no.push(`${w} non è ${t}`); }
    const suoni = Object.values(TEMI).map(t => t.mel); if (new Set(suoni).size !== suoni.length) no.push('due temi uguali'); for (const k in TEMI) if (!TRACKS['t_' + k]) no.push('fuori dai brani ' + k);
    const u = scegliTema(['nives', 'brando']), v = scegliTema(['nives', 'brando']); if (u === v) no.push('in due suona sempre lo stesso'); if (scegliTema(['aren'])) no.push('Aren ha un tema');
    // Una conversazione vera
    newGame(); auto.on = true; addMember('nives', 3); Object.assign(S.flags, { partenza: 1 }); W.enter('ponteluce', 20, 20, 'down', true); const prima = Audio.current, sentiti = [], una = Audio.music; Audio.music = function (n, ...a) { sentiti.push(n); return una.call(this, n, ...a); }; let volte = 0; auto.pick = (q, l) => volte++ ? l.length - 1 : 0;
    await W.run(C => W.camp(C)); Audio.music = una; if (sentiti.join() !== `t_nives,${prima}`) no.push(`al falò: ${sentiti} (prima ${prima})`); if (Audio.current !== prima) no.push('dopo resta ' + Audio.current); return no;
  }); err.push(...r);
  // La scheda del Diario
  await p.evaluate(async () => { const { diario } = await import('/src/diario.js'), { ui } = await import('/src/ui.js'); window.G.auto.on = false; const m = document.createElement('div'); m.id = 'menu'; m.innerHTML = '<main></main>'; ui.root.append(m); diario(m.firstChild, window.G.g); window.Suona = (await import('/src/audio.js')).Audio; });
  const prima = await p.evaluate(() => window.Suona.current); await p.click('#menu .schede button:nth-child(2)'); await p.click('#menu .facce button:has-text("Nives")'); const t = p.locator('#menu .tema');
  if (await t.count() !== 1) err.push('nella scheda manca il tema'); else {
    await t.scrollIntoViewIfNeeded(); await t.click(); if (await p.evaluate(() => window.Suona.current) !== 't_nives') err.push('il pulsante non suona'); if (!/Ferma/.test(await t.textContent())) err.push('il pulsante non cambia'); if (foto) await p.screenshot({ path: foto + '/tema.png' });
    await t.click(); if (await p.evaluate(() => window.Suona.current) !== prima) err.push('non si ferma'); await t.click(); await p.click('#menu .naviga .btn'); await p.waitForTimeout(500); if (await p.evaluate(() => window.Suona.current) !== prima) err.push('uscendo dalla scheda continua');
  }
  await p.click('#menu .facce button:has-text("Aren")'); if (await p.locator('#menu .tema').count()) err.push('Aren ha il pulsante');
  console.log(err.length ? 'PROBLEMI\n' + err.join('\n') : 'Tutto a posto'); await b.close(); process.exit(err.length ? 1 : 0);
})();
