// Avvio, ciclo principale, titolo e passaggio fra esplorazione e combattimento
import { VERSION, DATE } from './version.js';
import { novitaVersioni, daLeggere, tuttoLetto } from './novita.js';
import { avvia, nuova, aggiorna } from './rete.js';
import { Renderer } from './gl.js';
import { buildAtlas, creatura } from './assets.js';
import { charFrame, CHAR_AX, CHAR_AY } from './art/characters.js';
import { Stage } from './scene.js';
import { World } from './world.js';
import { initGuida } from './guida.js';
import { Battle } from './battle.js';
import { Duel } from './duel.js';
import { MAPS } from './data/maps.js';
import './data/maps2.js';
import './data/chars2.js';
import { FIGHTS, ENEMIES } from './data/chars.js';
import { STORY } from './data/story.js';
import './data/story2.js';
import { LOOKS } from './data/looks.js';
import './data/looks3.js';
import './data/passanti.js';
import './data/chars3.js';
import './data/chats3.js';
import './art/props3.js';
import './data/scene3.js';
import './data/chars4.js';
import './data/chats4.js';
import './art/props4.js';
import './data/scene4.js';
import './data/chars5.js';
import './data/chats5.js';
import './data/chats6.js';
import './data/chats7.js';
import './art/props5.js';
import './data/scene5.js';
import './data/oggi.js';
import './art/props6.js';
import './art/props7.js';
import './art/props8.js';
import './data/cartelli.js';
import './data/osserva.js';
import './data/case.js';
import './data/incarichi.js';
import './data/incarichi2.js';
import './data/incarichi3.js';
import './data/incarichi4.js';
import './data/incarichi5.js';
import './data/incarichi6.js';
import './data/incarichi7.js';
import './data/incarichi8.js';
import './data/incarichi9.js';
import './data/incarichi10.js';
import './data/incarichi11.js';
import './data/incarichi12.js';
import './data/incarichi13.js';
import './data/incarichi14.js';
import './data/incarichi15.js';
import './data/incarichi16.js';
import './data/incarichi17.js';
import './data/incarichi18.js';
import './data/incarichi19.js';
import './data/capaci.js';
import './schizzi.js';
import { initFoto } from './foto.js';
import './data/tracce.js';
import './data/obiettivi.js';
import './data/campi.js';
import './data/postina.js';
import { filmato, apertura } from './filmato.js';
import './data/bacheca.js';
import './data/gazzetta2.js';
import './data/cose.js';
import './data/tavolo.js';
import './data/case2.js';
import './data/pesca.js';
import './data/pagine.js';
import './data/impronte.js';
import './data/libri.js';
import './data/scene6.js';
import './data/scene7.js';
import './data/scene8.js';
import './data/scene9.js';
import './data/scene10.js';
import './data/scene13.js';
import './data/scene14.js';
import './data/scene15.js';
import './data/scene16.js';
import './data/scene17.js';
import './data/scene18.js';
import './data/scene20.js';
import './data/scene21.js';
import './data/scene22.js';
import './data/scene23.js';
import './data/scene25.js';
import './data/scene26.js';
import './data/scene28.js';
import './data/scene29.js';
import './data/scene30.js';
import './data/scene31.js';
import './data/scene32.js';
import './data/scene33.js';
import './data/scene34.js';
import './data/scene35.js';
import './data/scene36.js';
import './data/scene37.js';
import './data/scene38.js';
import './data/scene39.js';
import './data/scene40.js';
import './data/scene41.js';
import './data/scene42.js';
import './data/scene43.js';
import './data/scene44.js';
import './data/scene48.js';
import './data/scene45.js';
import './data/scene46.js';
import './data/scene47.js';
import './data/scene49.js';
import './data/scene50.js';
import './data/scene51.js';
import './data/scene52.js';
import './data/scene53.js';
import './data/scene54.js';
import './data/scene55.js';
import './data/scene56.js';
import './data/scene57.js';
import './data/scene61.js';
import './data/scene58.js';
import './data/scene59.js';
import './data/scene60.js';
import './data/scene62.js';
import './data/scene63.js';
import './data/scene64.js';
import './data/scene65.js';
import './data/scene66.js';
import './data/scene67.js';
import './data/scene68.js';
import './data/scene69.js';
import './data/scene70.js';
import './data/scene71.js';
import './data/scene72.js';
import './data/scene73.js';
import './data/scene74.js';
import './data/cantiere.js';
import './data/campi2.js'; // dopo tutte le storie
import './data/varianti.js'; // dopo tutte le mappe e campi.js
import './data/stagioni.js'; // dopo la storia principale: cambia come si vedono i suoi luoghi
import { inRicordo, esci, allaccia } from './occhi.js';
import { inizio } from './data/storie.js';
import './data/camei.js'; // dopo tutte le storie: aggiunge ai loro abitanti
import { lega, inGiro, congeda, passeggia } from './fili.js';
import { nuovaPiu, prologoPiu } from './data/plus.js';
import { S, newGame, addMember, load, peek, save, opts, saveOpts, riprendi, conserva, healAll, DIFF, profiloAttivo } from './state.js';
import { Input, initInput } from './input.js';
import { ui, el, auto } from './ui.js';
import { Audio } from './audio.js';
import { ambiente } from './suoni.js';
import { openMenu, preparati, menuOpen, chiudiMenu, pannello, openShop, opzioni } from './menu.js';
import { riporta } from './ripresa.js';
import { scelta } from './tappe.js';
import { giaVinto } from './vinti.js';
import { ripasso, aggiunte } from './ripasso.js';
import { consiglio, puoCambiare, conRiserve } from './sconfitta.js';
import { mappamondo } from './mappamondo.js';
import { carica, altreStorie, ripartenze, ricomincia, ultimoDiTutti, riassunto, cisono, sceltaProfilo } from './salvataggi.js';
import { racconta, atlante, attivo } from './quadri.js';
import { fine, fissaScena } from './scena.js';
import { schermataFine, paginaFinali, haFinali } from './epilogo.js';
import { preparaTecniche } from './evolvi.js';
import { preparaMaestri } from './maestri.js';
import { preparaDoni } from './data/doni.js';
import { T, wait, clamp } from './util.js';
preparaTecniche(); preparaMaestri(); preparaDoni();
lega(); allaccia();
const $ = s => document.querySelector(s);
const g = { mode: 'title', shakeK: opts.shake, autoK: opts.regola?.[0] === VERSION && Date.now() - opts.regola[2] < 2592e5 ? opts.regola[1] : 3, r: null, atlas: null, world: null, battleV: null, fadeV: 1, icons: {} };
g.quality = () => { const k = Math.min(opts.q, g.autoK); if (g.r.k !== k) { g.r.k = k; g.r.resize(); } };
// Passa tra mondo in 3D e grafica 2D, anche a partita in corso. Se il 3D non parte si resta in 2D.
g.grafica = async () => {
  if (opts.g3 && !g.m3) try { const { Motore3D } = await import('./tre/motore.js'), c = $('#gioco3d'); g.m3 = new Motore3D(c, g.atlas, g.r.post); c.addEventListener('webglcontextlost', e => { e.preventDefault(); ui.toast('Ricarico la grafica…'); setTimeout(() => location.reload(), 800); }); } catch (e) { console.error(e); opts.g3 = 0; ui.toast?.('Questo dispositivo non riesce a usare il 3D: resto in 2D.'); }
  const si = !!opts.g3; $('#gioco3d').style.display = si ? 'block' : 'none'; $('#gioco').style.opacity = si ? 0 : 1; g.r.usa3D(si ? g.m3 : null); g.atlas.svuota(); g.world?.stage && g.world.snap();
};
// Personaggi classici o in stile anime: si disegnano man mano che compaiono
g.figure = async () => {
  const A = g.atlas, H = A.sh, classici = n => { const [k, f] = n.split(':'), L = f && LOOKS[k], p = L && charFrame(L, f); return p ? { p, ax: CHAR_AX, ay: CHAR_AY, k: 1 } : creatura(n); }; if (opts.figure) try { const { animeFrame, ANIME_AX, ANIME_AY, H2 } = await import('./art/anime.js'); A.seconda(n => { const [k, f] = n.split(':'), L = f && LOOKS[k]; return L ? { p: animeFrame(L, f), ax: ANIME_AX, ay: ANIME_AY, k: H2 } : creatura(n); }); } catch (e) { console.error(e); opts.figure = 0; } if (!opts.figure) A.seconda(classici);
  A.sali = (x, y, w, h) => g.r.m3 ? g.m3.parteTrama(x, y, w, h) : g.r.parteTex(A.tex, x, y, w, h, A.s, A.c, A.n); if (A.sh !== H) { g.r.freeTex(A.tex); A.tex = g.r.makeTex(A.s, A.sh, A.c, A.n); g.m3?.rifaiTrame(); }
};
g.fade = (v, ms = 400) => { const f = g.r.post.fade, a = f[3]; if (!ms || auto.on) { f[3] = v; return Promise.resolve(); } return new Promise(res => { g.fd?.res(); g.fd = { a, v, t: 0, d: ms / 1000, res }; }); };
g.flash = (v = .8) => { const t = performance.now(); if (t - (g.lampoT || -1e4) < 350) return; g.lampoT = t; g.r.post.flash = Math.max(g.r.post.flash || 0, v * opts.lampi); }; // mai più di tre lampi al secondo
g.foeSprite = f => { const e = ENEMIES[FIGHTS[f].foes[0][0]]; return e.spr ? { cre: e.spr, fly: e.fly } : { look: e.look }; };
g.creIcon = k => { if (g.icons[k]) return g.icons[k]; const e = g.atlas.vivo(k + ':idle'), c = document.createElement('canvas'), n = Math.max(e.w, e.h); c.width = c.height = n; const x = c.getContext('2d'), im = x.createImageData(e.w, e.h), A = g.atlas; for (let y = 0; y < e.h; y++) im.data.set(A.c.subarray(((e.y + y) * A.s + e.x) * 4, ((e.y + y) * A.s + e.x + e.w) * 4), y * e.w * 4); x.putImageData(im, (n - e.w) >> 1, (n - e.h) >> 1); return g.icons[k] = c.toDataURL(); };
g.keep = () => { const h = g.world.hero; S.x = h.x / T - .5; S.y = h.y / T - .8; S.dir = h.dir === 'side' ? h.flip ? 'left' : 'right' : h.dir; };
// Salvataggio automatico sul posto, quando si è liberi di muoversi: dopo ogni azione, dopo gli scontri e quando l'app passa in secondo piano
g.fissa = () => { if (auto.on || g.mode !== 'world' || !g.world.hero || g.world.lock && !g.inMenu) return; g.keep(); save('auto'); };
document.addEventListener('visibilitychange', () => { if (document.hidden) g.fissa(); }); addEventListener('pagehide', () => g.fissa());
// Un combattimento. Nelle scene di storia la sconfitta permette di riprovare subito.
g.battle = async (id, o = {}) => {
  if (await giaVinto(id, o)) { await g.fade(1, 260); ui.showHud(false); if (!o.story) await g.fade(0, 280); return 'win'; }
  let snap = JSON.stringify([S.roster, S.items, S.gold]);
  for (;;) {
    if (!o.quick) await g.fade(1, 260); const b = g.battleV = new Battle(g, id, o); g.mode = 'battle'; Input.on = false; ui.showHud(false); ui.bars(false); const r = await b.start(); 
    if (r === 'lose' && !o.noretry) {
      await g.fade(1, 500); const aiuto = consiglio(b), L = [['Riprova lo scontro']]; if (puoCambiare(b)) L.push([conRiserve() ? 'Cambia squadra ed equipaggiamento' : 'Cambia equipaggiamento', 'cambia']); if ((S.diff ?? 1) > 0) L.push([`Riprova in modalità ${DIFF[S.diff - 1 || 0].n}`, 'facile']); L.push(['Torna al titolo', 'titolo']); const n = auto.on ? auto.dopo?.(aiuto, L) : L[await ui.choose((b.core.squadra().length && b.core.meta?.perso || 'Il gruppo è caduto.') + (aiuto ? `\n${aiuto}` : ''), L.map(q => q[0]))][1]; if (n === 'facile') S.diff = (S.diff ?? 1) - 1; auto.lose?.(id); if (n === 'titolo') { location.reload(); return new Promise(() => {}); } const [ro, it, go] = JSON.parse(snap); S.roster = ro; S.items = it; S.gold = go; healAll(); if (n === 'cambia') { await g.fade(0, 200); await preparati(g, conRiserve()); await g.fade(1, 200); snap = JSON.stringify([S.roster, S.items, S.gold]); } continue;
    }
    g.mode = 'world'; g.battleV = null; await g.fade(1, 200); if (!o.story) await g.fade(0, 280); return r;
  }
};
g.duel = async (id, o) => { await g.fade(1, 260); const d = g.battleV = new Duel(g, id, o); g.mode = 'battle'; Input.on = false; const r = await d.start(); g.mode = 'world'; g.battleV = null; return r; };
g.shop = (id) => openShop(g, id);
// A storia appena finita il finale resta sullo schermo finché chi gioca non lo chiude. Il blocco tiene fermo il mondo dietro
g.theEnd = async () => { auto.end?.(); if (auto.on) { await fissaScena(); return; } if (fine.ora) { g.world.lock++; ui.salta = 0; ui.showHud(false); ui.endSay(); await fissaScena().catch(() => {}); await schermataFine(); } location.reload(); };
// --- comandi ---
g.okFn = () => { if (g.mode === 'world' && !menuOpen()) g.world.ok(); };
g.menuFn = async () => { if (menuOpen()) { if (!$('#scelte')) chiudiMenu(); return; } if (g.mode !== 'world') return; if (g.world.lock) return; if (inRicordo()) return esci(g.world); if (inGiro()) return congeda(g.world); g.world.lock++; ui.showHud(false); g.inMenu = 1; await openMenu(g); g.inMenu = 0; g.world.segnaDiario(); g.world.lock--; ui.showHud(true); };
// Carica un altro salvataggio della stessa storia senza passare dal titolo. Il menu si è appena chiuso: si aspetta che lasci i comandi
g.riprendi = async k => { const d = peek(k); if (!d) return; g.keep(); save('auto'); await wait(0); g.world.lock++; ui.showHud(false); await g.fade(1, 400); ui.log.length = ui.vicini.length = 0; const p = g.r.post; p.sepia = p.wave = 0; riprendi(k, d, 1); g.world.lock = 0; g.world.lastArea = null; g.world.enter(S.map, S.x, S.y, S.dir); if (!g.world.lock) ui.showHud(true); g.fade(0, 500); };
// Il tasto Indietro del telefono chiude quello che è aperto; per uscire dal gioco va premuto due volte
function indietro() {
  let guardia = !!history.state?.gioco; addEventListener('pointerup', () => { if (!guardia) { guardia = true; history.pushState({ gioco: 1 }, ''); } });
  addEventListener('popstate', () => { guardia = !!history.state?.gioco; if (guardia) return; const r = $('#epilogo:not(.fine) .chiudi') || $('#parola') || $('#ripasso .btn') || $('#rileggi header > .btn'); if (r) r.click(); else if (menuOpen()) { if (!$('#scelte')) chiudiMenu(); } else ui.toast('Premi ancora Indietro per uscire dal gioco.'); });
}
// --- titolo ---
function title() {
  g.mode = 'title'; g.titleS = new Stage(g.r, g.atlas, MAPS.ponteluce); g.titleS.setEnv('tramonto'); Audio.music('titolo'); g.r.post.fade[3] = 1; g.fade(0, 1400);
  const t = el('div', '#titolo', '<div class="logo"><small>Suikofantasy</small>Il Centesimo Rintocco</div>', ui.root), m = el('div', 'm', '', t); el('footer', '', `Tutti e cinque i capitoli · Con le cuffie è meglio<span class="ver">Versione ${VERSION} · ${DATE}</span>`, t);
  const B = (n, f, p = m) => { const b = el('button', 'win', n, p); b.onclick = () => { Audio.sfx('ok'); f(); }; };
  const chi = el('button', 'btn chi', '', t); chi.onclick = () => { Audio.sfx('ok'); apri('Profili', (main, via) => sceltaProfilo(main, via(() => {}))); };
  const go = async f => { chi.style.pointerEvents = m.style.pointerEvents = 'none'; await g.fade(1, 600); t.remove(); g.titleS.free(); g.titleS = null; g.mode = 'world'; f(); };
  const resume = k => go(async () => { const { when, gv } = peek(k) || {}; riprendi(k); await ripasso(when); await aggiunte(gv); g.world.enter(S.map, S.x, S.y, S.dir); if (riporta(g.world) === 'fine') { await ui.card('Questa storia è finita', 'Per rigiocarla, cercala in «Altre storie»', 3600); return g.theEnd(); } if (!g.world.lock) ui.showHud(true); g.fade(0, 500); });
  const apri = (n, f) => { const p = pannello(n, main => f(main, h => (...a) => { p.close(); h(...a); }), tasti); };
  const mostraCarica = id => apri('Carica partita', (main, via) => carica(main, via(resume), id));
  const mostraTappe = id => apri('Riparti da…', (main, via) => ripartenze(main, id, via(resume)));
  // I tasti si rifanno quando si chiude una schermata: nel frattempo un salvataggio può essere nato o sparito
  const tasti = () => {
    chi.textContent = profiloAttivo().n; chi.setAttribute('aria-label', 'Profilo in uso: ' + profiloAttivo().n); m.innerHTML = ''; const u = ultimoDiTutti(); if (!u && !opts.letta) tuttoLetto(); if (u) B(`Continua<small>${riassunto(u)}</small>`, () => resume(u.k));
    B('Nuova partita', async () => { let piu = 0; if (nuovaPiu()) { const n = await ui.choose('Nuova partita + ricomincia dall\'inizio con livelli, armi, corone e oggetti dell\'ultima partita finita. Anche i nemici saranno più forti.', ['Nuova partita', 'Nuova partita +', 'Annulla'], { menu: 1 }); if (n === 2) return; piu = n; } if (await ricomincia()) go(() => begin(piu)); });
    if (cisono()) B('Carica partita', () => mostraCarica(u?.storia));
    const storie = (n, f) => () => apri(n, (main, via) => f(main, { vai: via(resume), comincia: via(id => go(() => inizio(g, id))), passeggia: via(id => go(() => passeggia(g, id))), salvataggi: via(mostraCarica), tappe: via(mostraTappe) })), fini = haFinali(), q = el('div', 'due coppia' + (fini ? ' tre' : ''), '', m); B('Altre storie', storie('Altre storie', altreStorie), q); B('Atlante', storie('Atlante', mappamondo), q); if (fini) B('Finali', storie('Finali', paginaFinali), q);
    const r = el('div', 'due', '', m); B('Introduzione', async () => { await racconta('intro'); Audio.music('titolo'); }, r); B('Filmato', async () => { await filmato(); Audio.music('titolo'); }, r); B(`Novità${daLeggere() ? ' <sup aria-label="da leggere"></sup>' : ''}`, () => apri('Novità', main => novitaVersioni(main)), r); B('Opzioni', () => apri('Opzioni', main => opzioni(g, main)), r);
    if (nuova()) B(`Aggiorna il gioco<small>È pronta la versione ${nuova()}. I salvataggi restano.</small>`, aggiorna);
  };
  setTimeout(() => g.m3?.prepara?.().catch(console.warn), 1200); tasti(); addEventListener('versionenuova', () => { if (t.isConnected && !menuOpen()) tasti(); });
}
async function begin(piu) { g.mode = 'world'; ui.log.length = ui.vicini.length = 0; conserva(); newGame(); if (piu) nuovaPiu(1); await wait(0); S.diff = await ui.choose('Scegli la difficoltà. Potrai cambiarla quando vuoi dal menu, alla voce Opzioni.', DIFF.map(d => `${d.n}. ${d.d}`)); addMember('aren', 1); await racconta('intro'); g.world.enter('torre', 12, 15, 'up', true); return g.world.run(piu ? async C => { await prologoPiu(C); await STORY.intro(C); } : STORY.intro); }
g.begin = begin;
// --- ciclo ---
let last = 0, slow = 0, seen = 0;
function frame(t) {
  requestAnimationFrame(frame); const raw = (t - last) / 1000; last = t; const dt = clamp(raw, 0, .05); g.tick(dt, !attivo);
  if (raw < .2 && !attivo) { seen++; slow = slow * .97 + raw * .03; if (seen > (slow > .045 ? 60 : 150) && slow > .027 && g.autoK > 1 && !auto.on) { g.autoK = Math.min(g.autoK, g.r.k) - 1; g.autoK = Math.max(1, g.autoK); g.quality(); opts.regola = [VERSION, g.autoK, Date.now()]; saveOpts(); /* al prossimo avvio si parte già dalla misura giusta; dopo tre giorni, o con una versione nuova, si riprova dall'alto */ seen = 0; slow = .016; } }
}
g.tick = (dt, draw) => {
  const r = g.r, p = r.post; r.time += dt; if (p.flash > 0) p.flash = Math.max(0, p.flash - dt * 2.6); if (g.fd) { const f = g.fd; f.t += dt; const k = clamp(f.t / f.d); p.fade[3] = f.a + (f.v - f.a) * k; if (k >= 1) { g.fd = null; f.res(); } }
  Input.on = g.mode === 'world' && !!g.world.stage && !g.world.lock && !menuOpen();
  if (g.mode === 'title' && g.titleS) { if (draw) { const s = g.titleS, d3 = !!r.m3, x = (d3 ? 19 + Math.sin(r.time * .06) * 6 : 25 + Math.sin(r.time * .07) * 9) * T, y = (17 + Math.sin(r.time * .05) * (d3 ? 1.5 : 3)) * T; r.begin(x, y, s.env, d3 ? .66 : 1); s.draw([], r.time, null); r.end(); } } else if (g.battleV) { g.battleV.update(dt); if (draw && g.battleV) g.battleV.draw(); } else if (g.world.stage) { g.world.update(dt); if (draw) g.world.draw(); }
  ambiente(g.mode === 'title' ? null : g.world.stage && g.world, g.battleV ? .3 : 1, dt);
};
async function start() {
  const bar = $('#carica .barra i'), msg = $('#carica p'); let r; try { r = g.r = new Renderer($('#gioco')); } catch (e) { console.error(e); msg.textContent = 'Questo browser non supporta WebGL 2, che serve per la grafica del gioco. Prova con una versione recente di Chrome, Firefox o Safari.'; return; }
  r.post = Object.assign({ fade: [0, 0, 0, 1], sepia: 0, wave: 0, flash: 0 }, r.post, { fade: [0, 0, 0, 1] }); g.quality(); g.atlas = await buildAtlas(k => { bar.style.width = k * 100 + '%'; }); g.atlas.tex = r.makeTex(g.atlas.s, g.atlas.sh, g.atlas.c, g.atlas.n);
  atlante(g.atlas); ui.init(); await g.grafica(); await g.figure(); initInput($('#gioco'), ui.pad); g.world = new World(g); ui.scelto = (q, t) => scelta(g.world, q, t); initFoto(g.world); initGuida(g.world); Input.onOk = g.okFn; Input.onMenu = g.menuFn; Input.drag = dx => g.battleV?.trascina(dx); Input.hold = (x, y) => g.battleV?.tieni(x, y); Input.onInfo = () => g.battleV?.guarda(); Input.tap = (x, y) => { if (g.battleV) g.battleV.tap(x, y); else if (g.mode === 'world') g.world.tap(x, y); }; ui.act.onclick = g.okFn; ui.bmenu.onclick = g.menuFn; ui.bcura.onclick = () => g.world.cura();
  const wake = () => Audio.init(); for (const e of ['pointerdown', 'pointerup', 'keydown', 'touchend']) addEventListener(e, wake, { capture: true, passive: true });
  let rt; addEventListener('resize', () => { clearTimeout(rt); rt = setTimeout(() => { r.resize(); g.world.stage && g.world.snap(); }, 120); }); addEventListener('contextmenu', e => e.preventDefault());
  $('#gioco').addEventListener('webglcontextlost', e => { e.preventDefault(); ui.toast('Ricarico la grafica…'); setTimeout(() => location.reload(), 800); });
  if (self === top) indietro();
  avvia();
  $('#carica').style.opacity = 0; setTimeout(() => $('#carica').remove(), 600);
  if (location.hash !== '#prova') await apertura();
  // Le prove che disegnano il mondo cercano la riga qui sotto e la cambiano: deve restare così
  if (location.hash !== '#prova') { title(); requestAnimationFrame(t => { last = t; frame(t); }); } window.ok = 1;
}
if (location.hash === '#prova') window.G = { g, S, auto, ui, MAPS, STORY, Input, T, save, load, Audio, wait };
start();
