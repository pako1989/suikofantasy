// Prova di «che cosa ne è venuto» nella mappa delle scelte: ogni strada che cambia il seguito ha la sua riga, e la riga compare solo quando il seguito è già successo.
// Uso: python3 -m http.server 8123 & node test/esiti.cjs [cartella per le foto]
const { chromium } = require('playwright'), foto = process.argv[2];
(async () => {
  const b = await chromium.launch({ args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'] }), err = [];
  for (const [n, width, height] of [['verticale', 412, 860], ['orizzontale', 860, 390]]) {
    const p = await b.newPage({ viewport: { width, height } }); p.on('pageerror', e => err.push(e.stack)); await p.goto('http://localhost:8123/#prova'); await p.waitForFunction('window.ok', null, { timeout: 60000 });
    const r = await p.evaluate(async () => {
      const { S, g } = window.G, st = await import('/src/state.js'), { SCELTE, ESITI, mappaScelte } = await import('/src/data/scelte.js'), { esc } = await import('/src/ui.js'), menu = await import('/src/menu.js'), L = [], no = (c, t) => { if (!c) L.push(t); }, conta = () => mappaScelte(esc).split('class="esito"').length - 1;
      const nomi = SCELTE.map(q => q[1]); for (const k in ESITI) no(nomi.includes(k), `«${k}» non è un bivio`); for (const [, t, , , c] of SCELTE) if (c && !['La voce sul trono', 'Le tre porte'].includes(t)) no(ESITI[t], `«${t}» cambia il seguito e non ha il suo esito`);
      const scelte = i => ({ sogno: i, zairaPersa: i ? true : undefined, zairaFine: 1, salvata: ['celeste', 'minatori'][i], kasimir: !i, detto: !i, linea: ['apri', 'chiudi'][i], verita: ['sarn', 'livia'][i], luci: ['spegni', 'usa'][i], vigilia: 1, ilariaNo: !!i, ilaria5: !i, casaScelta: i }), dopo = i => ({ fine: 1, fine2: 1, aperta: !i, kasimirCella: 1, fronte: 1, fine4: 1, vettaScelta: 0, vetta: 1 });
      for (const i of [0, 1]) { st.newGame(); for (const k of ['aren', 'zaira', 'kasimir']) st.addMember(k, 20); Object.assign(S.flags, scelte(i)); no(!conta(), `strada ${i}: ${conta()} esiti prima del tempo`); Object.assign(S.flags, dopo(i)); if (i) S.flags.zairaPersa = false; no(conta() === Object.keys(ESITI).length, `strada ${i}: ${conta()} esiti su ${Object.keys(ESITI).length}`); no(!/undefined|NaN|\[object|—/.test(mappaScelte(esc)), 'testo rotto'); }
      for (const [k, t] of [['A chi dire la verità', 2], ['La casa vicino al mulino', 2]]) no(ESITI[k](t), `«${k}»: manca la terza strada`);
      g.mode = 'world'; menu.openMenu(g); [...document.querySelectorAll('#menu nav button')].find(q => /Diario/.test(q.textContent)).click(); const e = document.querySelector('#menu .esito'); no(e, 'non si vede nel Diario'); e?.scrollIntoView({ block: 'center' }); const q = e?.getBoundingClientRect(); no(q && q.width > 100 && q.right <= innerWidth, 'riga fuori dallo schermo'); return L;
    }); err.push(...r.map(t => n + ': ' + t)); if (foto) { await p.waitForTimeout(300); await p.screenshot({ path: `${foto}/esiti-${n}.png` }); } await p.close();
  }
  console.log(err.length ? 'PROBLEMI\n' + [...new Set(err)].join('\n') : 'Nessun problema'); await b.close(); process.exit(err.length ? 1 : 0);
})();
