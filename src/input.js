// Tastiera e comandi touch (levetta che compare dove appoggi il dito)
export const Input = { x: 0, y: 0, keys: new Set(), on: false, onOk: null, onMenu: null, tap: null, down: null };
const K = { ArrowUp: 'u', KeyW: 'u', ArrowDown: 'd', KeyS: 'd', ArrowLeft: 'l', KeyA: 'l', ArrowRight: 'r', KeyD: 'r' };
export function initInput(cv, pad) {
  addEventListener('keydown', e => { if (e.target.tagName === 'INPUT') return; if (K[e.code]) { Input.keys.add(K[e.code]); e.preventDefault(); } if (['Enter', 'Space', 'KeyZ'].includes(e.code) && !e.repeat) { if (document.activeElement?.tagName === 'BUTTON' && document.activeElement.offsetParent) return; e.preventDefault(); Input.onOk?.(); } if (['Escape', 'KeyX', 'KeyM'].includes(e.code) && !e.repeat) Input.onMenu?.(); });
  addEventListener('keyup', e => K[e.code] && Input.keys.delete(K[e.code])); addEventListener('blur', () => { Input.keys.clear(); end(); });
  let id = null, ox = 0, oy = 0, moved = 0, t0 = 0; const knob = pad.firstElementChild;
  const home = () => { pad.style.left = '84px'; pad.style.top = (innerHeight - 100) + 'px'; pad.classList.add('idle'); knob.style.transform = ''; }; home(); addEventListener('resize', home);
  const end = () => { id = null; Input.x = Input.y = 0; home(); };
  cv.addEventListener('pointerdown', e => { if (id !== null) return; id = e.pointerId; ox = e.clientX; oy = e.clientY; moved = 0; t0 = performance.now(); try { cv.setPointerCapture(id); } catch { /* puntatore già rilasciato */ } if (Input.on) { pad.style.left = ox + 'px'; pad.style.top = oy + 'px'; pad.classList.remove('idle'); } });
  cv.addEventListener('pointermove', e => { if (e.pointerId !== id) return; let dx = e.clientX - ox, dy = e.clientY - oy; const l = Math.hypot(dx, dy); moved = Math.max(moved, l); if (!Input.on) return; if (l > 46) { ox += dx * (1 - 46 / l); oy += dy * (1 - 46 / l); dx *= 46 / l; dy *= 46 / l; pad.style.left = ox + 'px'; pad.style.top = oy + 'px'; } knob.style.transform = `translate(${dx}px,${dy}px)`; const d = Math.hypot(dx, dy); if (d < 9) { Input.x = Input.y = 0; } else { Input.x = dx / Math.max(d, 30); Input.y = dy / Math.max(d, 30); } });
  const up = e => { if (e.pointerId !== id) return; const quick = moved < 12 && performance.now() - t0 < 450; const x = e.clientX, y = e.clientY; end(); if (quick) Input.tap?.(x, y); }; cv.addEventListener('pointerup', up); cv.addEventListener('pointercancel', e => { if (e.pointerId === id) end(); });
}
export function axis() { if (!Input.on) return [0, 0]; let x = Input.x + (Input.keys.has('r') ? 1 : 0) - (Input.keys.has('l') ? 1 : 0), y = Input.y + (Input.keys.has('d') ? 1 : 0) - (Input.keys.has('u') ? 1 : 0); const l = Math.hypot(x, y); return l > 1 ? [x / l, y / l] : [x, y]; }
