// Esplorazione: movimento, compagni al seguito, incontri visibili, dialoghi e scene.
import { T, clamp, lerp, wait } from './util.js';
import { Stage } from './scene.js';
import { MAPS } from './data/maps.js';
import './data/maps2.js';
import './data/chars2.js';
import { S, save, healAll, give, addMember, stats, eroe, opts } from './state.js';
import { ITEMS, CHARS, COMBOS } from './data/chars.js';
import { LOOKS } from './data/looks.js';
import { Input, axis } from './input.js';
import { ui, auto, el } from './ui.js';
import { Audio } from './audio.js';
import { passo } from './suoni.js';
import { STORY, D } from './data/story.js';
import { alFalo, chatsNow } from './data/chats.js';
import { scegliTema } from './data/temi.js';
import { aperti, nuovi, rivivi, titolo, daSentire, racconti, fatta } from './occhi.js';
import { voci } from './voci.js';
import { racconta } from './quadri.js';
import { filmatoStoria, inArrivo } from './filmato.js';
import { segnaMappa } from './data/mappe.js';
import { ronda, lanterna } from './ronda.js';
import { pianoCura, curaGruppo } from './cura.js';
import { segui, consiglia } from './guida.js';
import { primiPassi, spiega } from './passi.js';
import { folla } from './folla.js';
import { intanto } from './intanto.js';
import { respira } from './tappe.js';
import { fissa } from './letto.js';
import { incontra } from './chi.js';
import { preparaDiario, novita, tutte, mondo } from './data/diario.js';
export const LOOK_OF = { latta: 'latta' };
const px = v => v * T + T / 2, py = v => v * T + 20;
class Ent {
  constructor(o) { Object.assign(this, { dir: 'down', spd: 46, a: 1, an: Math.random() * 9, solid: 1 }, o); this.x = px(o.x); this.y = py(o.y); this.hx = this.x; this.hy = this.y; this.fr = 'down0'; this.t = Math.random() * 3; this.mv = false; this.cre ||= LOOKS[o.look]?.cre?.(); }
  face(dx, dy) { if (Math.abs(dx) > Math.abs(dy) * .9) { this.dir = 'side'; this.flip = dx < 0; } else if (dy) { this.dir = dy < 0 ? 'up' : 'down'; this.flip = false; } }
  setDir(d) { this.dir = d === 'left' || d === 'right' ? 'side' : d; this.flip = d === 'left'; }
  anim(dt) { if (this.pose) { this.fr = this.pose; if (this.pose === 'sit') { this.ciglia = (this.ciglia ?? Math.random() * 4) + dt; if (this.ciglia > 4.2) this.ciglia = Math.random() * 1.6; if (this.ciglia > 4.08) this.fr = 'sitc'; } return; } if (this.cre) { this.an += dt * 3; this.sp = this.cre + ':' + (Math.floor(this.an) % 2 ? 'idle2' : 'idle'); if (this.fly) this.z = 8 + Math.sin(this.an * 1.4) * 4; return; } if (this.mv) { this.an += dt * (this.spd > 80 ? 9 : 7); this.fr = this.dir + [0, 1, 0, 2][Math.floor(this.an) % 4]; } else { this.ciglia = (this.ciglia ?? Math.random() * 4) + dt; if (this.ciglia > 4.2) this.ciglia = Math.random() * 1.6; this.fr = this.dir + (this.ciglia > 4.06 && this.dir !== 'up' ? '3' : '0'); } }
}
export class World {
  constructor(g) { this.g = g; this.ents = []; this.lock = 0; this.cam = { x: 0, y: 0, t: null }; this.trail = []; this.t = 0; this.emos = []; this.shakeV = 0; this.C = this.api(); }
  enter(map, x, y, dir = 'down', quiet) {
    this.stage?.free(); this.luci = this.fl = null; const d = MAPS[map]; this.map = map; S.map = map; const st = this.stage = new Stage(this.g.r, this.g.atlas, d); const envO = STORY.env?.(map); if (envO) st.setEnv(envO);
    this.ents = []; this.hero = new Ent({ look: S.flags.sembra || eroe(), x, y, spd: 104, hero: 1 }); this.hero.setDir(dir); this.ents.push(this.hero); this.followers(); this.trail = []; this.arm = false; this.grace = this.t + 1.5;
    (d.chests || []).forEach(([id, cx, cy, it, n]) => { const p = st.addProp(S.chests[id] ? 'forziere1' : 'forziere0', cx, cy, { id: 'ch' + id }); p.act = S.chests[id] ? null : { l: 'Apri', run: () => this.openChest(p, id, it, n) }; });
    if (d.save) { const p = st.addProp('salvataggio', d.save[0], d.save[1]); p.act = { get l() { return chatsNow().length || nuovi().length ? 'Riposa e parla' : 'Riposa'; }, run: C => this.camp(C) }; }
    S.foes ||= {}; (d.foes || []).forEach(([f, fx, fy], i) => { const k = map + i; if (S.foes[k] || STORY.noFoes?.(map)) return; const sp = this.g.foeSprite(f); this.ents.push(new Ent({ ...sp, x: fx, y: fy, foe: f, key: k, spd: 40, solid: 0, blob: 30 })); });
    for (const n of STORY.npcs(map)) this.add(n); STORY.dress?.(map, this); this.cam.t = null; this.snap(); Audio.music(this.tema || STORY.music?.(map) || d.music); if (!quiet && d.name && this.lastArea !== d.name) ui.area(d.name); this.lastArea = d.name; this.unstick(); S.x = x; S.y = y; S.dir = dir; this.wild = !!d.foes; if (!quiet) { if (!S.storia) segnaMappa(map); save('auto'); respira(this); } ui.objective(S.obj); if (!S.storia) preparaDiario(); this.segnaDiario();
    const en = STORY.enter[map]?.(); if (en && !quiet) this.run(en);
  }
  // Un punto sul tasto del menu avvisa quando nel Diario c'è qualcosa di nuovo
  segnaDiario() {
    ui.bmenu.classList.toggle('novo', !S.storia && novita(tutte()) > 0); if (S.storia) return;
    // Le voci nuove sul mondo si annunciano per nome, una volta sola; quelle che c'erano già caricando la partita no
    const m = mondo(), pr = this.annunciate && this.annunciate.di === S.partita ? this.annunciate.voci : null, n = pr ? m.filter(v => !pr.has(v.k)) : []; this.annunciate = { di: S.partita, voci: new Set(m.map(v => v.k)) };
    if (n.length && !auto.on) ui.toast(`Nel Diario: <b>${n.slice(0, 2).map(v => v.nome).join('</b> e <b>')}</b>${n.length > 2 ? ` e altre ${n.length - 2}` : ''}`);
  }
  add(n) { const L = LOOKS[n.look]; const e = new Ent({ ...n, look: n.look, id: n.id || n.look }); e.setDir(n.dir || 'down'); e.eco = n.a > 0 && n.a < 1; if (n.cre) { e.cre = n.cre; } void L; this.ents.push(e); return e; }
  sync() { for (const n of STORY.npcs(this.map)) if (!this.ents.some(e => !e.fol && e.id === (n.id || n.look))) this.add(n); }
  followers() { const prima = this.ents; this.ents = this.ents.filter(e => !e.fol); S.party.slice(1).forEach((id, i) => { const e = new Ent({ look: id, id, x: 0, y: 0, spd: 104, solid: 0, fol: i + 1 }); e.x = this.hero.x; e.y = this.hero.y; e.dir = this.hero.dir; e.a = 0; const v = prima.find(q => q.fol && q.id === id && q.a > .5); if (v) Object.assign(e, { x: v.x, y: v.y, dir: v.dir, flip: v.flip, a: 1 }); this.ents.push(e); });
    if (S.party.includes('latta')) { const h = this.hero, v = prima.find(q => q.fol && q.id === 'teo' && q.a > .5), e = new Ent({ look: 'teo', id: 'teo', x: 0, y: 0, spd: 104, solid: 0, fol: S.party.length, ospite: 1 }); Object.assign(e, v ? { x: v.x, y: v.y, dir: v.dir, flip: v.flip } : { x: h.x, y: h.y, dir: h.dir, a: 0 }); this.ents.push(e); } }
  // Un compagno non sta mai in due posti: se in scena ce ne sono due uguali resta quello mosso per ultimo dalla regia, poi quello del luogo, poi quello del gruppo. Gli echi (trasparenti) non contano
  doppioni() {
    const per = new Map(); for (const e of this.ents) { if (!this.lock) e.mossa = 0; e.dop = 0; if (e.hero || e.hidden || e.eco || e.ospite || !CHARS[e.look]) continue; const l = per.get(e.look); if (l) l.push(e); else per.set(e.look, [e]); }
    for (const l of per.values()) if (l.length > 1) { const v = e => (e.mossa || 0) * 2 + (e.fol ? 0 : 1), m = l.reduce((a, b) => v(b) > v(a) ? b : a); for (const e of l) e.dop = e !== m; }
  }
  muovi(e) { if (e && this.lock) e.mossa = this.nMossa = (this.nMossa || 0) + 1; return e; }
  // chi parla o reagisce è quello che si vede
  visto(e) { return e?.dop || e?.hidden ? this.ents.find(q => q.look === e.look && !q.dop && !q.hidden && !q.eco) || e : e; }
  // Teo viaggia sempre con Latta: cammina col gruppo, nelle scene le resta vicino, e sparisce se in scena c'è già un altro Teo
  segueLatta() {
    const e = this.ents.find(q => q.ospite); if (!e) return; const l = this.ents.find(q => q.fol && q.id === 'latta'); if (!this.lock) e.mano = 0; e.hidden = !l || !!l.hidden || !!l.dop || this.ents.some(q => q.id === 'teo' && !q.fol);
    if (this.lock && !e.hidden && !e.mano && !e.path && l.a > .5 && !l.path && Math.hypot(e.x - l.x, e.y - l.y) > T * 1.7) { const p = [[-.9, .5], [.9, .5], [0, 1], [-.9, -.6], [.9, -.6]].map(([a, b]) => [l.x + a * T, l.y + b * T]).find(([x, y]) => this.free(x, y, e) && this.ents.every(q => q === e || q.hidden || Math.hypot(q.x - x, q.y - y) > T * .7)) || [l.x - T * .8, l.y + 6]; [e.x, e.y] = p; e.dir = l.dir; e.flip = l.flip; e.a = 1; }
  }
  get(id) { return id === eroe() || id === this.hero.look ? this.hero : this.ents.find(e => e.id === id && !e.fol) || this.ents.find(e => e.id === id); }
  free(x, y, me) { const st = this.stage; for (const [a, b] of [[-6, -4], [6, -4], [-6, 2], [6, 2]]) if (st.blocked(x + a, y + b)) return false; for (const e of this.ents) if (e !== me && e.solid && !e.hero && !e.hidden && !e.dop && Math.abs(e.x - x) < 14 && Math.abs(e.y - y) < 10) return Math.hypot(e.x - me.x, e.y - me.y) < Math.hypot(e.x - x, e.y - y); return true; }
  move(e, dx, dy) { let ok = false; if (dx && this.free(e.x + dx, e.y, e)) { e.x += dx; ok = true; } if (dy && this.free(e.x, e.y + dy, e)) { e.y += dy; ok = true; } if (!ok && e.hero) { const s = Math.abs(dx) + Math.abs(dy); if (Math.abs(dx) > Math.abs(dy)) for (const k of [-1, 1]) { if (this.free(e.x + dx, e.y + k * 9, e) && this.free(e.x, e.y + k * s * .7, e)) { e.y += k * s * .7; return true; } } else for (const k of [-1, 1]) if (this.free(e.x + k * 9, e.y + dy, e) && this.free(e.x + k * s * .7, e.y, e)) { e.x += k * s * .7; return true; } } return ok; }
  update(dt) {
    this.t += dt; const h = this.hero; S.time += dt; voci(this, dt); folla(this, dt); intanto(this, dt);
    if (!this.lock) {
      if ((this.tCura = (this.tCura || 0) - dt) <= 0) { this.tCura = .4; this.serveCura(); this.scoperta(); }
      const [ax, ay] = axis(), m = Math.hypot(ax, ay); h.mv = m > .1; if (h.mv) { h.face(ax, ay); const v = h.spd * (opts.passo || 1) * (this.andatura || 1) * dt; const ox = h.x, oy = h.y; this.move(h, ax * v, ay * v); if (ay < -.4 && h.y === oy) this.accosta(v); if (Math.hypot(h.x - ox, h.y - oy) > .2) this.trail.unshift([h.x, h.y, h.dir, h.flip]); if (this.trail.length > 90) this.trail.pop(); this.dist = (this.dist || 0) + Math.hypot(h.x - ox, h.y - oy); if (this.dist > 26) { this.dist = 0; passo(this.stage, h.x, h.y); } this.checkSpots(ay); }
      for (const e of this.ents) if (e.fol) { const k = this.trail[Math.min(this.trail.length - 1, Math.round(e.fol * .19 / Math.max(dt, .008)))]; if (k && this.trail.length > 6) { let lx = k[2] === 'side' ? 0 : e.fol % 2 ? -15 : 15; if (lx && !this.free(k[0] + lx, k[1], e)) lx = 0; const dx = k[0] + lx - e.x, dy = k[1] - e.y, d = Math.hypot(dx, dy); e.mv = d > 1.2 && h.mv; if (d > .4) { const q = Math.min(1, dt * 11); e.x += dx * q; e.y += dy * q; if (e.mv) { e.dir = k[2]; e.flip = k[3]; } } } const dd = Math.hypot(e.x - h.x, e.y - h.y); e.a = lerp(e.a, dd < 9 ? 0 : 1, .2); }
      for (const e of [...this.ents]) { if (e.foe) this.foeAI(e, dt); else if (e.ronda) { if (!this.lock) ronda(this, e, dt); } else if (e.wander) { e.t -= dt; if (e.t < 0) { e.t = 1 + Math.random() * 3; const a = Math.random() * 6.28; e.w = Math.random() < .5 ? null : [Math.cos(a), Math.sin(a)]; } e.mv = !!e.w; if (e.w) { if (Math.hypot(e.x + e.w[0] * 9 - e.hx, e.y + e.w[1] * 9 - e.hy) > e.wander * T || Math.hypot(h.x - e.x, h.y - e.y) < 26 && Math.hypot(h.x - e.x - e.w[0], h.y - e.y - e.w[1]) < Math.hypot(h.x - e.x, h.y - e.y)) { e.w = null; } else { e.face(...e.w); if (!this.move(e, e.w[0] * 26 * dt, e.w[1] * 26 * dt)) e.w = null; } } } }
      this.findTarget(); this.ogni?.(dt); // un momento della storia che va avanti mentre si cammina (sonno.js)
    }
    this.segueLatta(); this.doppioni();
    for (const e of this.ents) { if (e.arco) this.arcoStep(e, dt); else if (e.path) this.walkStep(e, dt); e.anim(dt); if (e.pose === 'sit' && this.seduta(e)) e.fr = e.fr === 'sitc' ? 'pancac' : 'panca'; if (e.fadeTo !== undefined) { e.a = lerp(e.a, e.fadeTo, Math.min(1, dt * 4)); } }
    const c = this.cam, tgt = this.inquadra(c.t || this.focus(), dt); if (c.pan) { c.pan.k += dt / c.pan.d; const k = clamp(c.pan.k), s = k * k * (3 - 2 * k); c.x = lerp(c.pan.x0, tgt[0], s); c.y = lerp(c.pan.y0, tgt[1], s); if (k >= 1) { const r = c.pan.r; c.pan = null; r?.(); } } else { const q = Math.min(1, dt * 7); c.x += (tgt[0] - c.x) * q; c.y += (tgt[1] - c.y) * q; }
    this.shakeV = Math.max(0, this.shakeV - dt * 1.4); const o = this.emos; for (const e of o) { const s = this.g.r.toScreen(e.e.x, e.e.y, 46 + (e.e.tall || 0)); e.d.style.left = s[0] + 'px'; e.d.style.top = s[1] + 'px'; }
    this.segni(); segui(dt); primiPassi(this, dt); if (!spiega()) consiglia(this, dt);
    if (this.tg && !this.lock) { const s = this.g.r.toScreen(this.tg.x, this.tg.y, this.tg.k ? 34 : 48); ui.hint.style.left = s[0] + 'px'; ui.hint.style.top = s[1] + 'px'; }
  }
  // Un punto esclamativo sopra chi ha a che fare con un incarico; sta nell'interfaccia di gioco, quindi sparisce nelle scene
  segni() {
    const P = this.pSegni ||= [], L = this.lock ? [] : [...this.ents.filter(e => e.segno && !e.hidden && !e.dop), ...this.stage.props.filter(p => p.segno)];
    while (P.length < L.length) P.push(el('div', 'richiamo', '!', ui.hud));
    P.forEach((d, i) => { const e = L[i]; d.classList.toggle('hide', !e || e === this.tg); if (!e) return; const s = this.g.r.toScreen(e.x, e.y, e.cre ? 26 : e.k ? 34 : 50); d.style.left = s[0] + 'px'; d.style.top = s[1] + 'px'; });
  }
  focus() { const r = this.g.r, W = this.stage.w * T, H = this.stage.h * T; const f = (v, s, m) => m <= s ? m / 2 : clamp(v, s / 2, m - s / 2); return [f(this.hero.x, r.vw, W), f(this.hero.y - 16, r.vh, H)]; }
  // Se qualcuno è messo male e ci sono rimedi, sotto al menu compare il pulsante per curare il gruppo
  serveCura() { const giu = S.party.some(k => S.roster[k] && S.roster[k].pv < stats(k).pv * .4); this.piano = giu ? pianoCura() : null; ui.bcura.classList.toggle('hide', !this.piano); }
  cura() { const p = pianoCura(); if (!p || this.lock || this.g.mode !== 'world') return; curaGruppo(p); Audio.sfx('heal'); for (const e of this.ents) if ((e.hero || e.fol) && e.a > .5) this.emote(e, '♥'); ui.toast('Usati: ' + Object.entries(p.usati).map(([k, n]) => `<b>${ITEMS[k].name}</b> ×${n}`).join(', ')); this.serveCura(); this.g.fissa?.(); }
  // Chi è seduto davanti a una panca o a uno sgabello ci sta sopra, gli altri per terra
  seduta(e) { const k = e.x + ',' + e.y; if (e.posto !== k) { e.posto = k; e.panca = this.stage.props.some(p => { const w = { panchineT: 34, divanoT: 34, panca: 26, sgabello: 10, poltrona: 14, poltrone: 34, letto: 20, sediaVt: 12, sediaMVt: 12 }[p.k]; return w && Math.abs(p.x - e.x) < w && e.y - p.y > -4 && e.y - p.y < 26; }); } return e.panca; }
  // Se un compagno parla mentre è ancora nascosto dietro al protagonista, tutto il gruppo gli si mette accanto
  // Un compagno che prende la parola senza essere in scena arriva da dietro il gruppo. Alla fine della scena se ne va da solo
  chiama(who) {
    if (S.storia || !this.lock || this.hero.hidden || this.g.mode !== 'world') return null; const id = who === 'mela' ? 'milo' : who, h = this.hero; if (id === eroe() || !(S.roster[id] || id === 'teo' && S.roster.latta) || this.get(id)) return this.get(id);
    const fermi = this.ents.filter(e => !e.hidden && !e.dop && e.a > .5).map(e => e.path ? e.path[e.path.length - 1] : [e.x, e.y]), posti = Array.from({ length: 36 }, (_, i) => { const r = 1.5 + (i / 12 | 0) * .8, a = (i % 12) / 12 * 6.283 + .35; return [h.x + Math.cos(a) * r * T, h.y + Math.sin(a) * r * T, r + (Math.abs(Math.cos(a)) < .6 ? 1.1 : 0)]; }).sort((a, b) => a[2] - b[2]);
    const va = ([x, y]) => [.34, .67, 1].every(k => !this.stage.blocked(lerp(h.x, x, k), lerp(h.y, y, k))) && this.free(x, y, h) && fermi.every(([a, b]) => Math.hypot(a - x, b - y) > T * .95 && !(Math.abs(a - x) < 14 && Math.abs(b - y) < 28)), p = posti.find(va); if (!p) return null;
    const e = this.muovi(this.add({ look: id, x: 0, y: 0, dir: 'down', id, solid: 0, compagno: 1, giunto: 1 })); e.x = lerp(h.x, p[0], .3); e.y = lerp(h.y, p[1], .3); if (auto.on) { [e.x, e.y] = p; return e; }
    e.a = 0; e.fadeTo = 1; e.wspd = 58; e.path = [p]; e.done = () => { e.done = null; e.face(h.x - e.x, h.y - e.y); }; return e;
  }
  affianca(chi) {
    const h = this.hero; if (chi.hidden || chi.a > .5 && Math.hypot(chi.x - h.x, chi.y - h.y) > 12) return; const presi = this.ents.filter(e => !e.fol && !e.hidden && e !== h).map(e => [e.x, e.y]), posti = [[-1.25, .2], [1.25, .2], [-1.2, 1.15], [1.2, 1.15], [0, 1.4], [-1.2, -.9], [1.2, -.9]];
    for (const e of [chi, ...this.ents.filter(e => e.fol && e !== chi)]) {
      if (e.hidden || e.path || Math.hypot(e.x - h.x, e.y - h.y) > 12) continue; const p = posti.map(([a, b]) => [h.x + a * T, h.y + b * T]).find(([x, y]) => [.35, .7, 1].every(k => this.free(lerp(h.x, x, k), lerp(h.y, y, k), e)) && presi.every(q => Math.hypot(q[0] - x, q[1] - y) > 20)); if (!p) continue;
      presi.push(p); e.a = 1; e.wspd = 70; e.path = [p]; e.done = () => { e.done = null; e.setDir(h.dir); e.flip = h.flip; };
    }
  }
  // Chi sta proprio davanti a chi parla e lo copre fa un passo di lato
  scopri(e) {
    if (!e || e.hidden || e.a < .5) return; for (const q of this.ents) {
      const dy = q.y - e.y, dx = q.x - e.x; if (q === e || q.hidden || q.dop || q.a < .5 || q.path || q.pose || q.big || q.cre || dy < 1 || dy > 27 || Math.abs(dx) > 13) continue;
      const v = dx < 0 ? -1 : 1, p = [[v, 0], [-v, 0], [v, 6], [-v, 6], [v * 1.4, 2], [-v * 1.4, 2], [v, 14], [-v, 14]].map(([a, b]) => [e.x + a * 25, q.y + b]).find(([x, y]) => [.5, 1].every(k => this.free(lerp(q.x, x, k), lerp(q.y, y, k), q)) && this.ents.every(o => o === q || o.hidden || o.dop || o.a < .5 || Math.hypot(o.x - x, o.y - y) > 19)); if (!p) continue;
      const { dir, flip } = q; q.wspd = 64; q.path = [p]; q.done = () => { q.done = null; q.dir = dir; q.flip = flip; };
    }
  }
  // Nelle scene chi parla resta sempre visibile: se è fuori dall'inquadratura la camera si sposta quanto basta, e poi torna. Oltre una certa distanza è una voce da fuori. Con «fissa» si continua a guardare la cosa indicata (`@cam x y ms fissa`)
  inquadra([x, y], dt) {
    const c = this.cam, e = this.stage.voce, r = this.g.r, k = Math.min(1, dt * 3.2); let ox = 0, oy = 0;
    if (e && !e.hidden && e.a !== 0 && this.ents.includes(e)) { const dx = e.x - x, dy = e.y - y, mx = Math.max(T, r.vw / 2 - T * .6), su = r.vh * .42, giu = r.vh * .11; if (Math.abs(dx) < T * (c.t && c.fissa ? 5 : 13) && Math.abs(dy) < T * 9.5) { ox = dx - clamp(dx, -mx, mx); oy = dy - clamp(dy, -su, giu); } }
    c.ox = (c.ox || 0) + (ox - (c.ox || 0)) * k; c.oy = (c.oy || 0) + (oy - (c.oy || 0)) * k; return [x + c.ox, y + c.oy];
  }
  snap() { this.cam.ox = this.cam.oy = 0; const f = this.focus(); this.cam.x = f[0]; this.cam.y = f[1]; }
  // I nemici vedono solo davanti e di lato: chi arriva alle spalle senza farsi notare li coglie di sorpresa
  foeAI(e, dt) { const h = this.hero, dx = h.x - e.x, dy = h.y - e.y, d = Math.hypot(dx, dy); if ((this.grace || 0) > this.t) { e.a = .5; e.mv = false; return; } e.a = 1; const fx = e.cre || e.dir === 'side' ? (e.flip ? -1 : 1) : 0, fy = fx ? 0 : e.dir === 'up' ? -1 : 1, see = d < 92 && (!!e.saw || dx * fx + dy * fy > -d * .2); if (see && !e.saw) { e.saw = 1; this.emote(e, '!', 600); } if (!see && d > 140) e.saw = 0; let vx = 0, vy = 0; if (e.saw && Math.hypot(e.x - e.hx, e.y - e.hy) < 150) { vx = dx / d * 72; vy = dy / d * 72; } else { e.t -= dt; if (e.t < 0) { e.t = 1 + Math.random() * 2; const a = Math.random() * 6.28; e.w = Math.random() < .4 ? null : Math.hypot(e.x - e.hx, e.y - e.hy) > 50 ? Math.atan2(e.hy - e.y, e.hx - e.x) : a; } if (e.w != null) { vx = Math.cos(e.w) * 28; vy = Math.sin(e.w) * 28; } } e.mv = !!(vx || vy); if (e.mv) { if (Math.abs(vx) > 6) e.flip = vx < 0; if (!e.cre) e.face(vx, vy); this.move(e, vx * dt, vy * dt); } if (d < 20) this.meet(e); }
  async meet(e) { if (this.lock) return; this.lock++; ui.showHud(false); const back = !e.saw; Audio.sfx('incontro'); const r = await this.g.battle(e.foe, { back }); if (r === 'win') { S.foes[e.key] = 1; this.ents = this.ents.filter(x => x !== e); } this.grace = this.t + 2.5; this.lock--; if (r !== 'lose') { ui.showHud(true); Audio.music(STORY.music?.(this.map) || MAPS[this.map].music); this.g.fissa?.(); } }
  checkSpots(ay) {
    const h = this.hero, tx = h.x / T, ty = h.y / T, d = MAPS[this.map];
    const inR = r => tx >= r.x && tx < r.x + r.w && ty >= r.y && ty < r.y + r.h; const hit = (d.exits || []).find(inR);
    if (!hit) this.arm = true; else if (this.arm) { this.arm = false; const ok = !hit.need || (hit.need[0] === '!' ? !S.flags[hit.need.slice(1)] : S.flags[hit.need]); const alt = STORY.exit?.(this.map, hit.to); if (alt) { this.run(alt); return; } if (!ok) { this.run(async C => { if (hit.no[0] === '|') await C.narr(hit.no.slice(1).trim()); else await C.say(eroe(), hit.no); const [vx, vy] = { up: [0, 1.4], down: [0, -1.4], left: [1.4, 0], right: [-1.4, 0] }[hit.dir]; await C.walk(eroe(), tx - .5 + vx, ty - .8 + vy); }); return; } this.go(hit); return; }
    if (ay < -.4) for (const o of d.doors || []) if (Math.abs(h.x - px(o.x)) < 13 && Math.floor(ty) === o.y + 1 && ty % 1 < .42) { this.entra(o); return; }
    for (const z of STORY.zones[this.map] || []) if (inR(z) && (!z.if || z.if())) { this.run(z.run); return; }
  }
  entra(o) { if (S.storia === 'giro') this.run(STORY.exit(this.map, o.to)); else if (o.to && STORY.closed?.(this.map)) this.doorAct({ y: o.y, act: 'chiuso' }); else if (o.to) this.go(o); else this.doorAct(o); }
  // Chi spinge contro lo stipite scivola verso la porta
  accosta(v) { const h = this.hero; for (const o of MAPS[this.map].doors || []) { const d = px(o.x) - h.x; if (Math.floor(h.y / T) === o.y + 1 && Math.abs(d) < 34) { const s = Math.sign(d) * Math.min(Math.abs(d), v * .8); if (this.free(h.x + s, h.y, h)) h.x += s; return; } } }
  doorAct(o) { this.hero.y += 5; this.run(async C => { await STORY.shop(o.act, C); }); }
  async go(o) { this.lock++; Audio.sfx(o.to && MAPS[o.to].theme === 'interno' ? 'door' : 'passo'); await this.g.fade(1, 260); this.enter(o.to, o.tx, o.ty, o.dir); this.lock--; await this.g.fade(0, 300); }
  // Le cose solo da guardare (act.piano) cedono il posto a persone, forzieri e passaggi vicini. Chi hai proprio di fronte vince sempre su di loro, anche dietro un banco
  // La cosa o la persona più vicina rimasta dietro a un albero, a una casa o a un altro ingombro: chi la disegna le apre un varco (Stage.vicina)
  scoperta() {
    const st = this.stage, h = this.hero, F = T * 3.4, copre = o => st.props.some(p => { if (p === o || p.y <= o.y + 2 || Math.abs(p.x - o.x) > 90 || p.y - o.y > 170) return false; const e = st.A.get('o:' + p.k); return e && e.h > 50 && Math.abs(o.x - p.x) < e.w * .46 && o.y > p.y - e.h + 12; });
    const piccola = p => { const e = st.A.get('o:' + p.k); return e && e.h <= 50 && e.w <= 60; }; let best = null, bd = F;
    for (const o of [...this.ents.filter(e => e.talk && !e.hidden && !e.dop && !e.fol), ...st.props.filter(p => p.act && !p.act.piano && piccola(p))]) { const d = Math.hypot(o.x - h.x, o.y - h.y) - (o === st.vicina ? 8 : 0); if (d < bd && copre(o)) { bd = d; best = o; } }
    st.vicina = best;
  }
  findTarget() { const h = this.hero; let best = null, bd = 99; const fx = h.dir === 'side' ? (h.flip ? -1 : 1) : 0, fy = h.dir === 'up' ? -1 : h.dir === 'down' ? 1 : 0; const test = (o, x, y, l, piano) => { const dx = x - h.x, dy = y - h.y, d = Math.hypot(dx, dy) - (dx * fx + dy * fy) * .3; if (d < 34 && d + (piano ? 14 : 0) < bd) { bd = d + (piano ? 14 : 0); best = o; best.label = l; } }; for (const e of this.ents) if (e.talk && !e.hidden && !e.dop && (!e.quando || e.quando(this, e))) test(e, e.x, e.y, e.verb || 'Parla'); const faccia = best && (best.x - h.x) * fx + (best.y - h.y) * fy > Math.hypot(best.x - h.x, best.y - h.y) * .9; for (const p of this.stage.props) if (p.act && !(faccia && p.act.piano)) test(p, p.x, p.y - 4, p.act.l, p.act.piano); if (h.dir === 'up') for (const o of MAPS[this.map].doors || []) test({ porta: o, x: px(o.x), y: (o.y + 1) * T, k: 'porta' }, px(o.x), (o.y + 1) * T, o.l || 'Entra'); this.tg = best; ui.hint.classList.toggle('hide', !best); if (best) ui.hint.textContent = best.label; ui.act.classList.toggle('off', !best); ui.act.textContent = best ? best.label : 'Azione'; }
  ok() { if (this.lock) { ui.adv?.(); return; } const t = this.tg; if (!t) return; if (t.porta) { this.entra(t.porta); return; } if (t.k) { if (t.act) this.run(async C => t.act.run(C)); return; } this.run(async C => { const od = [t.dir, t.flip]; if (!t.still) t.face(this.hero.x - t.x, this.hero.y - t.y); this.hero.face(t.x - this.hero.x, t.y - this.hero.y); await t.talk(C, t); if (!t.still && this.ents.includes(t)) [t.dir, t.flip] = od; }); }
  tap(x, y) { if (this.lock) { ui.adv?.(); return; } if (this.tg) this.ok(); }
  async openChest(p, id, it, n) { S.chests[id] = 1; p.k = 'forziere1'; p.act = null; Audio.sfx('chest'); give(it, n); ui.toast(`Hai trovato: <b>${ITEMS[it].name}</b>${n > 1 ? ' ×' + n : ''}`); await wait(auto.on ? 0 : 350); }
  savePoint() { healAll(); S.x = this.hero.x / T - .5; S.y = this.hero.y / T - .8; S.dir = 'down'; Audio.sfx('save'); const ok = save('1', 'auto'); ui.toast(ok ? 'Gruppo ristorato. Partita salvata.' : 'Gruppo ristorato. Questo browser non permette di salvare: usa Menu, Salva, Esporta.'); }
  // Toglie gli alberi che starebbero davanti a una scena raccolta attorno a (x, y), in caselle. Restituisce la funzione che li rimette
  sgombra(x, y, w = 4.6, h = 5.5) { const st = this.stage, via = st.props.filter(p => /^(albero|pino|secco|autunno|rosa)/.test(p.k) && p.o.nofoot && !p.act && Math.abs(p.x / T - .5 - x) < w && p.y / T - y > .4 && p.y / T - y < h); if (!via.length) return () => {}; st.props = st.props.filter(p => !via.includes(p)); return () => { st.props.push(...via); st.props.sort((a, b) => a.y - b.y); }; }
  // Le conversazioni del riposo: il protagonista e chi parla si siedono attorno al cristallo. Restituisce la funzione che rimette tutti dov'erano
  siediti(chi) {
    const h = this.hero, q = this.stage.props.find(p => p.k === 'salvataggio' && Math.hypot(p.x - h.x, p.y - h.y) < T * 4), X = q ? q.x : h.x, Y = q ? q.y : h.y, prima = new Map(), nuovi = [], presi = [];
    const posti = [[-1.35, .35], [1.35, .35], [-2.5, .8], [2.5, .8], [0, 1.7], [-2.4, -.6], [2.4, -.6], [-1.3, -1.3], [1.3, -1.3], ...Array.from({ length: 48 }, (_, i) => [Math.cos(i * .785 + .4) * (1.2 + (i >> 3) * .5), Math.sin(i * .785 + .4) * (1.2 + (i >> 3) * .5)])].filter(([a]) => Math.abs(a) < 3).map(([a, b]) => [X + a * T, Y + b * T]);
    // Un posto va bene se chi ci siede si vede: niente case o tendoni davanti, nessuno in piedi o seduto subito davanti o dietro
    // Con tre o più persone in piedi attorno al cristallo non resta posto: per la durata della conversazione si fanno da parte
    const folla = this.ents.filter(e => !e.fol && e !== h && !e.hidden && !chi.includes(e.id) && !(chi.includes('latta') && e.id === 'teo') && Math.hypot(e.x - X, e.y - Y) < T * 3.2); if (folla.length > 2) for (const e of folla) { prima.set(e, { hidden: e.hidden }); e.hidden = true; }
    const case_ = this.stage.props.filter(p => p.f?.[0] >= 3), altri = this.ents.filter(e => !e.fol && e !== h && !e.hidden && !chi.includes(e.id)).map(e => [e.x, e.y]);
    const casse = this.stage.props.filter(p => p.f && p.f[0] < 3 && p.k !== 'salvataggio' && !p.o.nofoot), basso = ([x, y]) => !casse.some(p => p.y > y && p.y - y < T * 1.9 && Math.abs(p.x - x) < p.f[0] * T / 2 + 7), chiaro = q => basso(q) && libero(q), libero = ([x, y]) => !case_.some(p => p.y > y && p.y - p.f[1] * T - 34 < y && Math.abs(p.x - x) < p.f[0] * T / 2 + 8), stacca = (x, y, n) => [...presi, ...altri].every(q => Math.abs(q[0] - x) > T * .85 || Math.abs(q[1] - y) > T * n);
    // Chi ha qualcuno sempre accanto (la gemella, il lupo) occupa due posti: chi sta a sinistra è disegnato 21 punti più in là
    const siede = e => { if (!prima.has(e) && !nuovi.includes(e)) prima.set(e, { x: e.x, y: e.y, dir: e.dir, flip: e.flip, a: e.a, pose: e.pose, hidden: e.hidden, path: e.path }); const pet = LOOKS[e.look]?.pet, p = [1.5, 1.1].map(n => posti.find(p => stacca(...p, n) && (!pet || stacca(p[0] - 21, p[1] + 3, n)) && chiaro(p) && this.free(p[0], p[1], e))).find(Boolean) || posti.find(p => presi.every(q => Math.hypot(q[0] - p[0], q[1] - p[1]) > T * .9) && this.free(p[0], p[1], e)) || [h.x, h.y + 2]; presi.push(p); if (pet) presi.push([p[0] - 21, p[1] + 3]); Object.assign(e, { x: p[0], y: p[1], dir: 'down', flip: false, a: 1, hidden: false, pose: 'sit', path: null, mv: false, mano: 1 }); this.muovi(e); /* chi è seduto qui vale più della sua copia al posto di lavoro */ };
    const gente = (chi.includes('latta') && !chi.includes('teo') ? [...chi, 'teo'] : chi).filter(id => id !== eroe()).map(id => { let e = this.get(id); if (!e) { e = this.C.spawn(id, 0, 0, 'down', { id }); nuovi.push(e); } return e; });
    for (const e of this.ents) if (e.fol && !gente.includes(e)) { prima.set(e, { hidden: e.hidden }); e.hidden = true; } const ho = [h.x, h.y]; siede(h); for (const e of gente) siede(e); const rimetti = this.sgombra(X / T - .5, Y / T); this.cam.t = [X, Y + T * .4]; this.cam.pan = null; this.cam.x = X; this.cam.y = Y + T * .4;
    return () => { rimetti(); for (const [e, v] of prima) Object.assign(e, v); for (const e of nuovi) this.C.remove(e.id); h.pose = null; [h.x, h.y] = ho; this.trail = []; this.cam.t = null; this.stage.voce = null; this.snap(); };
  }
  // Riposo al cristallo: cura, salva e, se ci sono, propone le conversazioni facoltative
  async camp(C) {
    this.savePoint(); for (;;) { const L = alFalo(), R = auto.on ? [] : aperti(), nu = nuovi().length, Q = auto.on ? [] : daSentire(), nq = racconti().length; if (!L.length && !R.length && !Q.length) return; ui.endSay(); const n = await ui.choose('Il gruppo riprende fiato. Con chi ti siedi?', [...L.map(c => c.t), ...(R.length ? [`Rivivi un momento con altri occhi${nu ? ` (${nu} ${nu > 1 ? 'nuovi' : 'nuovo'})` : ''}`] : []), ...(Q.length ? [`Ascolta un racconto${nq ? ` (${nq} ${nq > 1 ? 'nuovi' : 'nuovo'})` : ''}`] : []), 'Ripartiamo']);
      if (R.length && n === L.length) { const i = await ui.choose('Un momento che conosci, visto da chi era lì accanto.', [...R.map(o => titolo(o) + ((S.occhi || []).includes(o.id) ? ' ✓' : '')), 'Indietro']); if (R[i]) return rivivi(C, R[i].id); continue; }
      if (Q.length && n === L.length + (R.length ? 1 : 0)) { const i = await ui.choose('Qualcuno ha una storia. Non è detto che sia vera.', [...Q.map(o => titolo(o) + (fatta(o) ? ' ✓' : '')), 'Indietro']); if (Q[i]) return rivivi(C, Q[i].id); continue; }
      const c = L[n]; if (!c) return;
      const prima = Audio.current, tema = scegliTema(c.who); C.scene(); await C.fade(1, 300); if (tema) Audio.music(tema); const alzati = this.siediti(c.who); await C.fade(0, 450); await D(C, c.txt); await C.fade(1, 260); if (tema) Audio.music(prima); alzati(); await C.fade(0, 300); S.chat[c.id] = 1; ui.endSay(); ui.bars(false); const k = COMBOS.find(q => q.id === c.bond); if (k) { const b = S.bond ||= {}; b[k.id] = Math.min(3, (b[k.id] || 0) + 1); Audio.sfx('join'); ui.toast(`Legame più forte: <b>${k.name}</b> ora colpisce di più`); } save('auto'); }
  }
  emote(e, s, ms = 1100) { const d = el('div', 'emo win', s, ui.root), o = { e, d }; this.emos.push(o); setTimeout(() => { d.remove(); this.emos.splice(this.emos.indexOf(o), 1); }, ms); }
  // Scatti e salti: si va dritti al punto in un tempo dato, con un'altezza a parabola e, volendo, una quota di partenza e una di arrivo
  arcoStep(e, dt) { const a = e.arco, k = a.t = Math.min(1, a.t + dt / a.d); e.x = lerp(a.x0, a.x1, k); e.y = lerp(a.y0, a.y1, k); e.z = lerp(a.z0, a.z1, k) + a.h * 4 * k * (1 - k); if (k >= 1) { e.arco = null; a.r(); } }
  walkStep(e, dt) { const p = e.path[0]; const dx = p[0] - e.x, dy = p[1] - e.y, d = Math.hypot(dx, dy), v = (e.wspd || 74) * dt; if (d <= v) { e.x = p[0]; e.y = p[1]; e.path.shift(); if (!e.path.length) { e.path = null; e.mv = false; e.done?.(); } } else { e.mv = true; e.face(dx, dy); if ((e.pd = (e.pd || 0) + v) > 27) { e.pd = 0; if (!e.z && e.a > .5 && Math.hypot(e.x - this.cam.x, e.y - this.cam.y) < T * 9) passo(this.stage, e.x, e.y, .6); } e.x += dx / d * v; e.y += dy / d * v; } }
  // Esegue una scena: blocca i comandi e mostra le bande nere
  // Dopo una scena il protagonista può trovarsi su un ostacolo: lo sposta nel punto libero più vicino
  unstick() { const h = this.hero; if (this.free(h.x, h.y, h)) return; for (let r = 4; r < 120; r += 4) for (let a = 0; a < 16; a++) { const x = h.x + Math.cos(a * .3927) * r, y = h.y + Math.sin(a * .3927) * r; if (this.free(x, y, h)) { if (r > 12 && auto.on) auto.log?.('SPOSTATO', `${this.map} ${h.x / T | 0},${h.y / T | 0} di ${r}`); h.x = x; h.y = y; return; } } }
  async run(fn) { this.lock++; ui.showHud(false); this.hero.mv = false; for (const e of this.ents) e.mv = !!e.path; try { await fn(this.C); } catch (err) { console.error(err); auto.err?.(err); } ui.endSay(); ui.bars(false); this.cam.t = null; this.stage.voce = null; this.lock--; if (!this.lock) { if (!S.storia) ui.objective(S.obj); ui.salta = 0; ui.scena.length = 0; fissa(); } if (!this.lock) for (const e of this.ents) if (e.giunto) { if (auto.on) this.C.remove(e.id); else this.C.vanish(e.id); } if (!this.lock && this.g.mode === 'world') { this.unstick(); respira(this); if (!S.storia) segnaMappa(this.map); ui.showHud(true); ui.objective(S.obj); this.segnaDiario(); this.arm = false; this.g.fissa?.(); } }
  api() {
    const W = this, E = id => W.get(id); const nm = w => STORY.names[w] || CHARS[w]?.name || w; const fast = () => auto.on || !!ui.salta;
    const C = {
      W, S, fast, scene() { ui.bars(true); }, say: (who, text, ex = 'n', o = {}) => { if (!auto.on) ui.sonda(text); W.doppioni(); const e = W.visto(E(who) || W.chiama(who)); if (e && !e.pose && !fast()) e.talkT = 1; if (e) W.stage.voce = e; if (e?.fol && !e.dop && !fast()) W.affianca(e); if (!fast()) W.scopri(e); const n = o.name || nm(who); incontra(who, n); return ui.say(o.look || (LOOKS[who] ? who : null), n, ex, text, o.right ?? ![eroe(), W.hero?.look].includes(who)); }, narr: t => ui.say(null, null, 'n', t), choose: (q, l) => { ui.endSay(); return ui.choose(q, l); }, end: () => ui.endSay(),
      wait: ms => fast() ? null : wait(ms), walk: (id, x, y, spd) => { const e = W.muovi(E(id)); if (!e) return; if (auto.on) { e.x = px(x); e.y = py(y); return; } if (e.fol) { e.a = 1; e.mano = 1; } if (fast()) { e.path = null; e.x = px(x); e.y = py(y); return; } e.wspd = spd; e.path = [[px(x), py(y)]]; return new Promise(r => { e.done = r; setTimeout(r, 6000); }); }, face: (id, d) => W.visto(E(id))?.setDir(d), pose: (id, p) => { const e = W.visto(E(id)); if (e) { e.pose = p; if (!p) e.anim(0); } }, flip: (id, v) => { const e = E(id); if (e) e.flip = v; }, emote: async (id, s) => { const e = W.visto(E(id)); if (!e || fast()) return; Audio.sfx('ok'); W.emote(e, s); await wait(650); },
      arco: (id, x, y, h = 0, ms = 300, z = 0) => { const e = W.muovi(W.visto(E(id))); if (!e) return; if (fast()) { e.x = px(x); e.y = py(y); e.z = z; return; } e.path = null; e.mano = 1; return new Promise(r => { e.arco = { x0: e.x, y0: e.y, z0: e.z || 0, x1: px(x), y1: py(y), z1: z, h, t: 0, d: ms / 1000, r }; }); },
      // Due persone ballano il valzer attorno a un punto mentre il dialogo va avanti; C.fermi le lascia dove sono, una di fronte all'altra
      valzer: (a, b, x, y) => { if (fast()) return; for (const [j, id] of [a, b].entries()) { const e = W.muovi(W.visto(E(id))); if (!e) continue; e.mano = 1; e.pose = null; e.wspd = 44; e.done = null; e.path = Array.from({ length: 1400 }, (_, k) => [px(x) + Math.cos(k * .09) * T * 1.1 + Math.cos(k * .42 + j * 3.1416) * 10, py(y) + Math.sin(k * .09) * T * .4 + Math.sin(k * .42 + j * 3.1416) * 5]); [e.x, e.y] = e.path[0]; } },
      fermi: (a, b) => { const p = W.visto(E(a)), q = W.visto(E(b)); if (!p || !q) return; for (const e of [p, q]) { e.path = null; e.mv = false; } if (fast()) return; const m = (p.x + q.x) / 2, y = (p.y + q.y) / 2; p.x = m - 13; q.x = m + 13; p.y = q.y = y; p.face(1, 0); q.face(-1, 0); },
      spawn: (look, x, y, dir = 'down', o = {}) => W.muovi(W.add({ look, x, y, dir, ...o })), remove: id => { const e = E(id); if (e) W.ents = W.ents.filter(q => q !== e); }, vanish: async id => { const e = E(id); if (!e) return; e.fadeTo = 0; await C.wait(700); C.remove(id); }, place: (id, x, y, d) => { const e = W.muovi(E(id)); if (e) { e.path = null; e.mano = 1; e.x = px(x); e.y = py(y); if (d) e.setDir(d); e.a = 1; } },
      // dispone il gruppo in formazione visibile
      group: (x, y, d = 'up', gap = 1.3) => { const n = S.party.length, te = W.ents.find(q => q.ospite); W.trail = []; if (te) te.mano = 0; const pet = id => LOOKS[id]?.pet, P = [...S.party], k = P.findIndex(id => pet(id) && id !== eroe()); /* chi ha qualcuno accanto sta a sinistra: è da quella parte che lo si disegna */ if (k > 0 && k % 2 && P[2] && P[2] !== eroe() && !pet(P[2])) [P[k], P[2]] = [P[2], P[k]]; P.forEach((id, i) => { const e = id === eroe() ? W.hero : W.ents.find(q => q.fol && q.id === id); if (!e) return; W.muovi(e); const o = i === 0 ? 0 : (i % 2 ? 1 : -1) * Math.ceil(i / 2); const v = d === 'up' || d === 'down'; e.path = null; e.x = px(x + (v ? o * gap : d === 'right' ? (i ? -1.1 : 0) : (i ? 1.1 : 0))); e.y = py(y + (v ? (i ? (d === 'up' ? .7 : -.7) : 0) : o * .9)); e.setDir(d); e.a = 1; }); void n; },
      cam: (x, y, ms = 900, fissa) => { if (auto.on) return; if (fast()) { ms = 0; const r = W.cam.pan?.r; W.cam.pan = null; r?.(); } const c = W.cam; W.stage.voce = null; c.fissa = !!fissa; c.t = [px(x), py(y)]; if (!ms) { c.x = c.t[0]; c.y = c.t[1]; return; } return new Promise(r => { c.pan = { x0: c.x, y0: c.y, k: 0, d: ms / 1000, r }; }); }, camBack: ms => { W.cam.t = W.stage.voce = null; if (fast()) return; return new Promise(r => { W.cam.pan = { x0: W.cam.x, y0: W.cam.y, k: 0, d: (ms || 700) / 1000, r }; }); },
      fade: (v, ms = 500) => { ui.endSay(); return W.g.fade(v, fast() ? 0 : ms); }, flash: () => ui.salta ? null : W.g.flash(), shake: v => { if (ui.salta) return; W.shakeV = Math.max(W.shakeV, v); Audio.sfx('quake'); }, sfx: n => ui.salta ? null : Audio.sfx(n), music: n => Audio.music(n), env: n => W.stage.setEnv(n), post: (k, v) => { W.g.r.post[k] = v; }, swap: (id, k) => W.stage.swap(id, k), prop: (...a) => W.stage.addProp(...a), fire: (x, y, s = 1.4) => W.stage.fires.push([px(x), py(y), s]),
      filo: (da, a, c = [1, .82, .45]) => { if (!da) { for (const f of W.fl || []) f.fine ||= W.g.r.time; return; } (W.fl ||= []).push({ da, a, c, t0: W.g.r.time, ph: W.fl.length * .37 }); },
      goto: (m, x, y, d) => { ui.endSay(); W.enter(m, x, y, d, true); }, area: (a, b) => ui.area(a, b), lanterne: (x, y, w, h, n) => { W.luci = n ? { x, y, w, h, n, t0: W.g.r.time } : null; }, racconto: id => { ui.endSay(); return racconta(id); }, filmato: id => { ui.endSay(); return filmatoStoria(id); }, inArrivo, card: (a, b, c) => { ui.endSay(); return ui.card(a, b, c); }, obj: t => { S.obj = t; ui.objective(t); if (!fast() && t) ui.toast('Nuovo obiettivo'); }, flag: (k, v = true) => { S.flags[k] = v; }, has: k => S.flags[k], give: (id, n = 1) => { give(id, n); Audio.sfx('chest'); ui.toast(`Ottenuto: <b>${ITEMS[id].name}</b>${n > 1 ? ' ×' + n : ''}`); }, take: (id, n = 1) => give(id, -n), gold: n => { S.gold = Math.max(0, S.gold + n); ui.toast(`${n > 0 ? '+' : ''}${n} corone`); }, heal: healAll, party: () => S.party, save: () => { S.x = W.hero.x / T - .5; S.y = W.hero.y / T - .8; save('auto'); },
      join: async (id, lv) => { addMember(id, lv); W.followers(); ui.endSay(); Audio.sfx('join'); if (!fast()) { await ui.card(`${CHARS[id].full} si unisce a te`, CHARS[id].bio, 3600); } }, leave: id => { S.party = S.party.filter(p => p !== id); W.followers(); },
      battle: async (id, o) => { ui.endSay(); const r = await W.g.battle(id, { story: 1, ...o }); ui.showHud(false); return r; }, duel: (id, o) => { ui.endSay(); return W.g.duel(id, o); }, shop: (id, o) => { ui.endSay(); return W.g.shop(id, o); }, stats, menuJoin: null, theEnd: () => W.g.theEnd(),
    }; return C;
  }
  draw() { const r = this.g.r, sh = this.shakeV * this.shakeV * 7 * this.g.shakeK, t = r.time; r.begin(this.cam.x + Math.sin(t * 41) * sh, this.cam.y + Math.sin(t * 53) * sh, this.stage.env, this.zoom || 1); const dark = this.stage.env.amb[0] < .34; if (dark) r.light(this.hero.x, this.hero.y - 22, 120, [1, .82, .58], .75, 34); const G = this.ents.filter(e => e.ronda); for (const e of G) lanterna(r, e, 0); if (this.luci) this.lanterne(r, t, 0); this.stage.draw(this.ents.filter(e => !e.dop), t, this.hero); for (const e of G) lanterna(r, e, 1); if (this.luci) this.lanterne(r, t, 1); if (this.fl) this.fili(r, t); r.end(); }
  // Fili di luce tesi da una persona al Telaio o a un'altra: crescono piano, ondeggiano, e quando si tagliano si spengono
  fili(r, t) {
    const m = r.m3, capo = c => { const e = typeof c === 'string' ? this.visto(this.get(c)) : null; return e ? [e.x, e.y, 25 + (e.z || 0)] : typeof c === 'string' ? null : c; }; this.fl = this.fl.filter(f => !f.fine || t - f.fine < .7);
    for (const f of this.fl) {
      const p = capo(f.da), q = capo(f.a); if (!p || !q) continue; const g = Math.min(1, (t - f.t0) / 1.4), via = f.fine ? 1 - (t - f.fine) / .7 : 1, n = Math.max(12, Math.min(40, Math.hypot(q[0] - p[0], q[1] - p[1], q[2] - p[2]) / 4 | 0));
      const punto = (k, s, a, c = f.c) => { const o = Math.sin(k * 3.1416), x = lerp(p[0], q[0], k) + Math.sin(k * 7 + t * 1.3 + f.ph) * 3 * o, y = lerp(p[1], q[1], k), h = lerp(p[2], q[2], k) + o * 14; if (m) m.lift = h; r.fx(x, y - h, s, c, a * via); };
      for (let i = 0; i <= n && i / n <= g; i++) punto(i / n, 1.9, .8); punto(g, g < 1 ? 7 : 3, .8); if (g === 1) punto((t * .35 + f.ph) % 1, 3.4, .9, [1, .97, .85]);
    }
    if (m) m.lift = 0;
  }
  // Lanterne affidate al fiume: partono una alla volta e la corrente le porta via
  lanterne(r, t, sopra) { const L = this.luci; for (let i = 0; i < L.n; i++) { const e = t - L.t0 - i * 1.1; if (e < 0) continue; const k = (e / 26) % 1, x = px(L.x + ((i * 5) % 7) * L.w / 6) + Math.sin(e * .7 + i) * 5, y = px(L.y - k * L.h) + Math.sin(e * 1.3 + i * 2) * 2, a = Math.min(1, e * 1.5, (1 - k) * 5) * (.85 + Math.sin(t * 7 + i * 3) * .15); if (sopra) { r.fx(x, y, 3.6, [1, .86, .5], a); r.fx(x, y - 1, 9, [1, .55, .2], a * .5); r.fx(x, y + 9, 5, [1, .5, .2], a * .22); } else if (i < 7) r.light(x, y, 46, [1, .62, .3], a * .8, 6); } }
}
