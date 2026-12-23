// Crea audio/*.mp3 dagli spartiti di src/data/music.js. Uso, con un server locale sulla porta 8123: node tools/musica.cjs [brano ...]
// Serve ffmpeg. Attorno ai brani che si ripetono restano 0,1 secondi di ripetizione, che src/audio.js usa per il giro.
const { chromium } = require('playwright'), { spawnSync } = require('child_process'), fs = require('fs'), path = require('path');
(async () => {
  const dir = path.join(__dirname, '..', 'audio'), rate = 44100, b = await chromium.launch(), page = async () => { const p = await b.newPage(); await p.goto('http://localhost:8123/tools/icona.html'); return p; }, first = await page();
  const all = await first.evaluate(async () => { const { TRACKS } = await import('/src/data/music.js'); return Object.entries(TRACKS).map(([k, t]) => [k, !!t.once]); }), want = process.argv.slice(2), todo = all.filter(([k]) => !want.length || want.includes(k)); fs.mkdirSync(dir, { recursive: true });
  const work = async p => {
    for (let x; (x = todo.shift());) {
      const [id, once] = x, s = await p.evaluate(async ([id, once, rate]) => {
        const { bake } = await import('/src/synth.js'), { ch } = await bake(id, rate), n = ch[0].length, w = once ? 0 : rate / 10, o = new Int16Array((n + 2 * w) * 2); for (let i = 0; i < n + 2 * w; i++) for (let h = 0; h < 2; h++) o[i * 2 + h] = ch[h][(i - w + n) % n] * 32767;
        const u = new Uint8Array(o.buffer); let r = ''; for (let i = 0; i < u.length; i += 32768) r += String.fromCharCode(...u.subarray(i, i + 32768)); return btoa(r);
      }, [id, once, rate]);
      const r = spawnSync('ffmpeg', ['-y', '-loglevel', 'error', '-f', 's16le', '-ar', rate, '-ac', 2, '-i', '-', '-map_metadata', '-1', '-b:a', '96k', path.join(dir, id + '.mp3')], { input: Buffer.from(s, 'base64') }); if (r.status) throw new Error(String(r.stderr)); console.log(id, (fs.statSync(path.join(dir, id + '.mp3')).size / 1024).toFixed(0) + ' KB');
    }
  };
  await Promise.all([work(first), work(await page()), work(await page())]); await b.close();
})();
