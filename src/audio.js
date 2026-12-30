// Musica registrata, effetti e "voci" dei dialoghi. I brani sono file pronti (audio/*.mp3, creati da tools/musica.cjs):
// il telefono li riproduce soltanto, quindi il suono non si spezza quando il gioco lavora.
import { TRACKS, CAMBI } from './data/music.js';
import { S, opts } from './state.js';
// Il brano che si sente davvero nella storia in corso (CAMBI in data/music.js)
export const suo = id => CAMBI[S.storia]?.[id] || id;
import { RACCONTO, nodo } from './suoni.js';
import { ac, enter, reverb, speaker, osc, pluck, hiss, kick, snare, tom, I } from './synth.js';
const bus = {}, LEAD = .1, KEEP = 5; let cur = null, wanted = null, src = null, ask = 0; const ready = new Map(), jobs = new Map();
const length = id => { const t = TRACKS[id]; return t.ch.split(' ').length * (t.m || 16) * 15 / t.bpm; };
async function bytes(id) { const m = globalThis.BRANI?.[id]; if (m) return Uint8Array.from(atob(m), x => x.charCodeAt(0)).buffer; const r = await fetch(`audio/${id}.mp3`); if (!r.ok) throw new Error(r.status); return r.arrayBuffer(); }
function load(id) {
  if (ready.has(id)) { const v = ready.get(id); ready.delete(id); ready.set(id, v); return Promise.resolve(v); } if (jobs.has(id)) return jobs.get(id);
  const j = bytes(id).then(b => new Promise((ok, no) => ac.decodeAudioData(b, ok, no))).then(b => { ready.set(id, b); for (const k of [...ready.keys()]) { if (ready.size <= KEEP) break; if (![cur, id, suo('battaglia'), 'vittoria'].includes(k)) ready.delete(k); } return b; }, e => { console.warn('musica', id, e); }).finally(() => jobs.delete(id)); jobs.set(id, j); return j;
}
export const Audio = {
  get ctx() { return ac; },
  init() {
    if (ac) { if (ac.state === 'suspended' && !document.hidden) ac.resume(); return; } const AC = globalThis.AudioContext || globalThis.webkitAudioContext; if (!AC) return; const c = new AC({ latencyHint: 'balanced' }); if (c.state === 'suspended') c.resume(); const k = enter(c);
    const lim = c.createDynamicsCompressor(); lim.threshold.value = -5; lim.knee.value = 4; lim.ratio.value = 14; lim.attack.value = .004; lim.release.value = .22; lim.connect(c.destination); bus.mus = c.createGain(); bus.mus.connect(lim); const sp = speaker(c), rv = reverb(c, k, .35); bus.sfx = c.createGain(); bus.sfx.connect(sp.in); nodo(bus.sfx); sp.out.connect(lim); sp.out.connect(rv.in); rv.out.connect(lim); this.vol();
    document.addEventListener('visibilitychange', () => { document.hidden ? c.suspend() : c.resume(); }); if (wanted) { const w = wanted; wanted = null; this.music(w); }
  },
  vol() { if (!bus.mus) return; bus.mus.gain.value = opts.mus ** 2 * 1.25; bus.sfx.gain.value = opts.sfx ** 2 * .9; },
  piano(k) { if (bus.mus) bus.mus.gain.setTargetAtTime(opts.mus ** 2 * 1.25 * (k ? .22 : 1), ac.currentTime, .15); }, // abbassa la musica quando c'è da ascoltare altro
  async music(id, fade = .7) { id = suo(id);
    if (!ac) { wanted = id; return; } if (!TRACKS[id]) id = null; if (cur === id) return; const me = ++ask; cur = id; if (src) { const { n, g } = src, t = ac.currentTime; src = null; g.gain.cancelScheduledValues(t); g.gain.setTargetAtTime(0, t, fade / 3); n.stop(t + fade * 2); }
    if (!id) return; const b = await load(id); if (me !== ask) return; if (!b) { cur = null; return; } const n = ac.createBufferSource(), g = ac.createGain(), t = ac.currentTime + .01, once = TRACKS[id].once; n.buffer = b; g.gain.setValueAtTime(0, t); g.gain.linearRampToValueAtTime(1, t + .02); n.connect(g).connect(bus.mus);
    if (!once) { n.loop = true; n.loopStart = LEAD; n.loopEnd = LEAD + length(id); } n.start(t, once ? 0 : LEAD); src = { n, g }; if (id !== 'titolo') { load(suo('battaglia')); load('vittoria'); }
  },
  get current() { return cur || wanted; },
  get sveglia() { return ac?.state === 'running'; }, prepara(id) { return ac ? load(suo(id)) : Promise.resolve(); },
  voice(who) { if (!ac || opts.sfx < .02) return; let h = 0; for (const c of who || '') h = (h * 31 + c.charCodeAt(0)) % 97; const t = ac.currentTime, g = ac.createGain(); pluck(g, t, .05, .02, .006); g.connect(bus.sfx); osc(h % 2 ? 'triangle' : 'sine', 210 + h * 3.4 + Math.random() * 50, t, .12, g); },
  // Una nota fischiata: onda liscia, un filo di fiato e un leggero tremolio
  nota(f) { if (!ac) return; const t = ac.currentTime + .005, g = ac.createGain(); g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(.3, t + .04); g.gain.setTargetAtTime(.0001, t + .3, .07); g.connect(bus.sfx); const o = osc('sine', f, t, .7, g), v = ac.createOscillator(), q = ac.createGain(); o.frequency.setValueAtTime(f * .94, t); o.frequency.exponentialRampToValueAtTime(f, t + .06); v.frequency.value = 5.5; q.gain.value = f * .008; v.connect(q).connect(o.frequency); v.start(t); v.stop(t + .75); hiss(t, .1, .03, f * 2, bus.sfx, 'bandpass', 3); },
  sfx(n) {
    if (!ac) return; const t = ac.currentTime + .005, B = bus.sfx, r = .94 + Math.random() * .12; const no = (f, dt, d, v = .2, ty = 'triangle') => { const g = ac.createGain(); pluck(g, t + dt, v, d); g.connect(B); return osc(ty, f, t + dt, d * 6, g); }; const sw = (a, b, d, v, ty = 'sawtooth') => { const o = no(a, 0, d * .6, v, ty); o.frequency.exponentialRampToValueAtTime(b, t + d); };
    const F = { knock: () => { for (const q of [0, .2, .4]) { tom(t + q, .7, B, 150); hiss(t + q, .04, .2, 900, B, 'lowpass'); } }, ok: () => { no(880, 0, .04, .1); no(1320, .04, .06, .1); }, no: () => { no(200, 0, .07, .16, 'square'); no(160, .08, .1, .14, 'square'); }, passo: () => hiss(t, .05, .025, 700 * r, B), slash: () => { const l = hiss(t, .2, .5, 2600 * r, B, 'bandpass', 1.4); l.frequency.exponentialRampToValueAtTime(700, t + .18); hiss(t + .07, .1, .3, 5200, B, 'highpass'); }, hit: () => { kick(t, .8, B); hiss(t, .1, .3, 1300 * r, B); }, smash: () => { tom(t, 1.5, B, 60); hiss(t, .45, .55, 460, B, 'lowpass'); snare(t, .7, B); }, crit: () => { kick(t, 1, B); hiss(t, .22, .5, 3200, B, 'highpass'); no(1760, .02, .1, .14); }, shot: () => { sw(900, 180, .14, .16); hiss(t, .1, .22, 3000, B); }, heal: () => [523, 659, 784, 1047].forEach((f, i) => no(f, i * .07, .22, .12)), buff: () => [392, 523, 784].forEach((f, i) => no(f, i * .06, .16, .13, 'pulse')), wind: () => { const l = hiss(t, .7, .45, 500, B, 'bandpass', 2.5); l.frequency.linearRampToValueAtTime(2600, t + .3); l.frequency.linearRampToValueAtTime(700, t + .7); }, fire: () => { hiss(t, .75, .6, 700, B, 'lowpass'); sw(160, 50, .5, .22); }, ice: () => [2093, 1568, 2637, 3136].forEach((f, i) => no(f * r, i * .045, .13, .09)), bolt: () => { sw(1800, 90, .22, .17, 'square'); hiss(t, .3, .5, 3800, B, 'highpass'); }, time: () => { I.campana(330, t, 0, .8, B); I.campana(494, t + .12, 0, .5, B); }, poison: () => { sw(300, 700, .3, .12, 'triangle'); hiss(t, .4, .2, 900, B); }, cast: () => { sw(330, 880, .5, .08, 'triangle'); no(660, .1, .3, .06); }, ko: () => sw(420, 60, .5, .2), chest: () => [523, 659, 784, 1047, 1319].forEach((f, i) => no(f, i * .08, .2, .14, 'pulse')), join: () => [392, 523, 659, 784, 659, 1047].forEach((f, i) => { no(f, i * .13, .3, .15, 'pulse'); no(f / 2, i * .13, .3, .12); }), save: () => [1047, 1319, 1568].forEach((f, i) => I.campana(f, t + i * .11, 0, .35, B)), door: () => { hiss(t, .18, .35, 400, B); tom(t + .08, .4, B, 110); }, bell: () => { I.campana(196, t, 0, 1.8, B); I.campana(98, t, 0, 1.4, B); }, quake: () => { hiss(t, 1.5, .8, 160, B, 'lowpass'); tom(t, 1, B, 42); }, incontro: () => { sw(220, 1400, .26, .16); hiss(t, .32, .4, 2400, B); }, level: () => [523, 659, 784, 1047].forEach((f, i) => no(f, i * .09, .25, .15, 'pulse')), riso: () => { sw(110, 1760, .55, .15); I.campana(880, t + .4, 0, .7, B); hiss(t, .6, .3, 3000, B); } }; F[n] ? F[n]() : RACCONTO[n]?.(t, B);
  },
};
