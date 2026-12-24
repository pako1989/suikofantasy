// Motore grafico WebGL2: disegno a sprite con mappa delle normali, luci dinamiche,
// nebbia, raggi, bagliori, sfocatura di profondità e correzione colore.
import { clamp } from './util.js';

const VS = `#version 300 es
layout(location=0) in vec2 p; layout(location=1) in vec2 uv; layout(location=2) in vec4 tint; layout(location=3) in vec4 q;
uniform vec2 view; out vec2 vuv; out vec4 vt; out vec4 vq; out vec2 vp;
void main(){ vuv=uv; vt=tint; vq=q; vp=p; gl_Position=vec4(p/view*2.-1.,0,1); gl_Position.y*=-1.; }`;
const NOISE = `
float h(vec2 p){ p=fract(p*vec2(.1031,.1130)); p+=dot(p,p.yx+33.33); return fract((p.x+p.y)*p.x*7.13+p.y*3.1); }
float n2(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y); }
float fb(vec2 p){ return n2(p)*.6+n2(p*2.1+7.)*.27+n2(p*4.3+3.)*.13; }`;
// q = (emissivo, specchiato, lampo bianco, tipo)
const FS_G = `#version 300 es
precision highp float; in vec2 vuv; in vec4 vt; in vec4 vq; in vec2 vp; uniform sampler2D A,N; uniform float time; uniform vec2 cam;
layout(location=0) out vec4 o0; layout(location=1) out vec4 o1; ${NOISE}
void main(){ int k=int(vq.w+.5);
 if(k==2){ vec2 w=floor(vuv)/24.; float t=time;
  float a=fb(w*vec2(1.3,2.4)+vec2(t*.22,t*.1)), b=fb(w*vec2(1.7,3.1)-vec2(t*.17,-t*.13)+5.);
  float r=abs(a-b); float line=smoothstep(.05,.0,r); float sp=step(.985,h(floor(vuv/2.)+floor(t*3.)))*step(.56,a);
  vec3 c=mix(vt.rgb*.62,vt.rgb*1.2,a); c+=line*.13+sp*.5;
  o0=vec4(c,1); o1=vec4(.5+(a-.5)*.9,.5+(b-.5)*.9,line*.12+sp*.8+vq.x,1); return; }
 if(k==3){ o0=vec4(vt.rgb*vt.a,vt.a); o1=vec4(.5*vt.a,.5*vt.a,vq.x*vt.a,vt.a); return; }
 vec4 c=texture(A,vuv); if(c.a<.02) discard;
 if(k==1){ o0=vec4(0,0,0,c.a*vt.a); o1=vec4(0); return; }
 vec4 n=texture(N,vuv); if(vq.y<0.) n.x=1.-n.x;
 float a=c.a*vt.a; vec3 rgb=mix(c.rgb*vt.rgb,vec3(1),vq.z);
 o0=vec4(rgb*a,a); o1=vec4(n.xy*a,max(max(n.z,vq.x),vq.z)*a,a); }`;
const FS_BASE = `#version 300 es
precision highp float; in vec2 vuv; uniform sampler2D N; uniform vec3 amb,sun,sdir; uniform float clouds,time; uniform vec2 cam,view; out vec4 o; ${NOISE}
void main(){ vec3 g=texture(N,vuv).xyz; vec2 xy=g.xy*2.-1.; vec3 n=normalize(vec3(xy.x,xy.y,sqrt(max(.05,1.-dot(xy,xy)))));
 vec2 w=(cam+vec2(vuv.x,1.-vuv.y)*view)/170.; float c=clouds>0.?mix(1.,smoothstep(.36,.62,fb(w+time*vec2(.05,.02))),clouds):1.;
 o=vec4((amb+sun*c*max(0.,dot(n,sdir))*1.25)*.5,1); }`;
const VS_L = `#version 300 es
layout(location=0) in vec2 p; layout(location=1) in vec4 l; layout(location=2) in vec4 c; uniform vec2 view; out vec2 d; out vec2 suv; out vec4 vc; out float r;
void main(){ vec2 w=l.xy+p*l.z*vec2(1.,.82); d=p; vc=c; r=l.z; vec2 g=w/view*2.-1.; g.y*=-1.; suv=g*.5+.5; gl_Position=vec4(g,0,1); }`;
const FS_L = `#version 300 es
precision highp float; in vec2 d; in vec2 suv; in vec4 vc; in float r; uniform sampler2D N; out vec4 o;
void main(){ float L=length(d); if(L>1.) discard; vec2 xy=texture(N,suv).xy*2.-1.; vec3 n=normalize(vec3(xy,sqrt(max(.05,1.-dot(xy,xy)))));
 vec3 ld=normalize(vec3(-d*r,vc.a)); float a=1.-L; a=a*a*(1.+L*.6); o=vec4(vc.rgb*a*(.3+.9*max(0.,dot(n,ld)))*.5,1); }`;
const VS_Q = `#version 300 es
layout(location=0) in vec2 p; out vec2 vuv; void main(){ vuv=p*.5+.5; gl_Position=vec4(p,0,1); }`;
const FS_COMP = `#version 300 es
precision highp float; in vec2 vuv; uniform sampler2D A,N,L; uniform vec4 fog; uniform vec4 rays; uniform float time; uniform vec2 cam,view; out vec4 o; ${NOISE}
void main(){ vec3 a=texture(A,vuv).rgb; float e=texture(N,vuv).z; vec3 l=texture(L,vuv).rgb*2.;
 vec3 c=a*l+a*e*1.55; vec2 s=vec2(vuv.x,1.-vuv.y)*view; vec2 w=(cam+s)/90.;
 if(fog.a>0.){ float f=fb(w*vec2(.7,1.2)+vec2(time*.06,time*.015)); c=mix(c,fog.rgb,fog.a*smoothstep(.25,.85,f)); }
 if(rays.a>0.){ float u=(s.x+cam.x*.8)+s.y*.55; float b=n2(vec2(u*.022,time*.09))*n2(vec2(u*.061+9.,time*.13)); c+=rays.rgb*rays.a*smoothstep(.22,.6,b)*(1.-s.y/view.y*.75); }
 o=vec4(c,1); }`;
const FS_FX = `#version 300 es
precision mediump float; in vec2 d; in vec4 vc; out vec4 o; void main(){ float L=length(d); float a=max(0.,1.-L); a=a*a*.6+smoothstep(.35,.0,L); o=vec4(vc.rgb*vc.a*a,0); }`;
const VS_FX = `#version 300 es
layout(location=0) in vec2 p; layout(location=1) in vec4 l; layout(location=2) in vec4 c; uniform vec2 view; out vec2 d; out vec4 vc;
void main(){ float s=sin(l.w),k=cos(l.w); float st=l.w==0.?1.:.28; vec2 q=vec2(p.x,p.y*st); q=vec2(q.x*k-q.y*s,q.x*s+q.y*k); vec2 w=l.xy+q*l.z; d=p; vc=c; vec2 g=w/view*2.-1.; g.y*=-1.; gl_Position=vec4(g,0,1); }`;
const FS_BLUR = `#version 300 es
precision mediump float; in vec2 vuv; uniform sampler2D A; uniform vec2 dir; uniform float th; out vec4 o;
vec3 s(vec2 u){ vec3 c=texture(A,u).rgb; if(th>0.){ float m=max(c.r,max(c.g,c.b)); c*=smoothstep(th,th+.45,m); } return c; }
void main(){ vec3 c=s(vuv)*.227; c+=(s(vuv+dir*1.385)+s(vuv-dir*1.385))*.316; c+=(s(vuv+dir*3.231)+s(vuv-dir*3.231))*.0703; o=vec4(c,1); }`;
const FS_FIN = `#version 300 es
precision highp float; in vec2 vuv; uniform sampler2D A,B,D; uniform vec4 fade; uniform vec3 grade; uniform float time,dof,sepia,wave,bloom,vig,flash; uniform vec2 px; out vec4 o; ${NOISE}
void main(){ vec2 u=vuv; if(wave>0.){ u+=vec2(sin(u.y*38.+time*3.),cos(u.x*26.+time*2.3))*.0035*wave; }
 vec3 c=texture(A,u).rgb; vec3 b=texture(D,u).rgb; float y=abs(vuv.y-.5)*2.; float k=dof*smoothstep(.55,1.,y); c=mix(c,b,k);
 vec3 g=texture(B,u).rgb; c+=g*bloom; if(wave>0.) c+=(texture(B,(u-.5)*.96+.5).rgb)*.3*wave;
 c=c/(1.+max(vec3(0),c-.75)*.55); c*=grade; float l=dot(c,vec3(.3,.59,.11)); c=mix(vec3(l),c,1.1); c=mix(c,vec3(l)*vec3(1.08,.96,.82),sepia);
 vec2 q=(vuv-.5); c*=1.-vig*smoothstep(.18,.62,dot(q,q)*1.35); c+=(h(gl_FragCoord.xy+fract(time)*61.)-.5)*.022; c=mix(c,vec3(1),flash);
 o=vec4(mix(c,fade.rgb,fade.a),1); }`;

const FL = 12, MAXQ = 6000;
export class Renderer {
  constructor(canvas) {
    this.cv = canvas;
    const gl = this.gl = canvas.getContext('webgl2', { antialias: false, alpha: false, powerPreference: 'high-performance' });
    if (!gl) throw new Error('WebGL2 non disponibile');
    this.half = !!gl.getExtension('EXT_color_buffer_float') || !!gl.getExtension('EXT_color_buffer_half_float');
    gl.getExtension('OES_texture_float_linear');
    this.pG = this.prog(VS, FS_G); this.pB = this.prog(VS_Q, FS_BASE); this.pL = this.prog(VS_L, FS_L); this.pC = this.prog(VS_Q, FS_COMP);
    this.pF = this.prog(VS_FX, FS_FX); this.pU = this.prog(VS_Q, FS_BLUR); this.pZ = this.prog(VS_Q, FS_FIN);
    this.data = new Float32Array(MAXQ * 4 * FL); this.nq = 0;
    this.vao = gl.createVertexArray(); gl.bindVertexArray(this.vao);
    this.vb = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, this.vb); gl.bufferData(gl.ARRAY_BUFFER, this.data.byteLength, gl.DYNAMIC_DRAW);
    [[0, 2, 0], [1, 2, 2], [2, 4, 4], [3, 4, 8]].forEach(([i, n, o]) => { gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, n, gl.FLOAT, false, FL * 4, o * 4); });
    const ix = new Uint16Array(MAXQ * 6); for (let i = 0; i < MAXQ; i++) ix.set([0, 1, 2, 0, 2, 3].map(k => k + i * 4), i * 6);
    gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, ix, gl.STATIC_DRAW);
    const quad = gl.createBuffer();
    this.vaoQ = gl.createVertexArray(); gl.bindVertexArray(this.vaoQ); gl.bindBuffer(gl.ARRAY_BUFFER, quad);
    gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 1, -1, -1, 1, 1, 1]), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    this.idata = new Float32Array(2048 * 8); this.vaoI = gl.createVertexArray(); gl.bindVertexArray(this.vaoI);
    gl.bindBuffer(gl.ARRAY_BUFFER, quad); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
    this.ib = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, this.ib); gl.bufferData(gl.ARRAY_BUFFER, this.idata.byteLength, gl.DYNAMIC_DRAW);
    [[1, 0], [2, 16]].forEach(([i, o]) => { gl.enableVertexAttribArray(i); gl.vertexAttribPointer(i, 4, gl.FLOAT, false, 32, o); gl.vertexAttribDivisor(i, 1); });
    gl.bindVertexArray(null);
    this.lights = []; this.parts = []; this.time = 0; this.k = 3; this.fbo = {};
    this.post = { fade: [0, 0, 0, 0], sepia: 0, wave: 0, flash: 0 };
    this.white = this.makeTex(1, 1, new Uint8Array([255, 255, 255, 255]), new Uint8Array([128, 128, 0, 255]));
    this.resize();
  }
  prog(v, f) {
    const gl = this.gl, p = gl.createProgram();
    for (const [t, s] of [[gl.VERTEX_SHADER, v], [gl.FRAGMENT_SHADER, f]]) { const h = gl.createShader(t); gl.shaderSource(h, s); gl.compileShader(h); if (!gl.getShaderParameter(h, gl.COMPILE_STATUS)) throw new Error(gl.getShaderInfoLog(h)); gl.attachShader(p, h); }
    gl.linkProgram(p); if (!gl.getProgramParameter(p, gl.LINK_STATUS)) throw new Error(gl.getProgramInfoLog(p));
    const u = {}; const n = gl.getProgramParameter(p, gl.ACTIVE_UNIFORMS);
    for (let i = 0; i < n; i++) { const a = gl.getActiveUniform(p, i); u[a.name] = gl.getUniformLocation(p, a.name); }
    return { p, u };
  }
  tex(w, h, data, filter, half) {
    const gl = this.gl, t = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, t);
    if (half) gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA16F, w, h, 0, gl.RGBA, gl.HALF_FLOAT, null);
    else gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA8, w, h, 0, gl.RGBA, gl.UNSIGNED_BYTE, data);
    for (const p of [gl.TEXTURE_MIN_FILTER, gl.TEXTURE_MAG_FILTER]) gl.texParameteri(gl.TEXTURE_2D, p, filter);
    for (const p of [gl.TEXTURE_WRAP_S, gl.TEXTURE_WRAP_T]) gl.texParameteri(gl.TEXTURE_2D, p, gl.CLAMP_TO_EDGE);
    return t;
  }
  makeTex(w, h, col, nor) { const N = this.gl.NEAREST; const c = col instanceof Uint8Array ? col : new Uint8Array(col.buffer); const n = nor instanceof Uint8Array ? nor : new Uint8Array(nor.buffer); return { w, h, a: this.tex(w, h, c, N), n: this.tex(w, h, n, N) }; }
  // Aggiorna un rettangolo della texture prendendolo dalla copia in memoria, larga s
  parteTex(t, x, y, w, h, s, col, nor) {
    const gl = this.gl; gl.activeTexture(gl.TEXTURE0); gl.pixelStorei(gl.UNPACK_ROW_LENGTH, s); gl.pixelStorei(gl.UNPACK_SKIP_PIXELS, x); gl.pixelStorei(gl.UNPACK_SKIP_ROWS, y);
    for (const [q, d] of [[t.a, col], [t.n, nor]]) { gl.bindTexture(gl.TEXTURE_2D, q); gl.texSubImage2D(gl.TEXTURE_2D, 0, x, y, w, h, gl.RGBA, gl.UNSIGNED_BYTE, d); } for (const k of [gl.UNPACK_ROW_LENGTH, gl.UNPACK_SKIP_PIXELS, gl.UNPACK_SKIP_ROWS]) gl.pixelStorei(k, 0);
  }
  freeTex(t) { if (t) { this.gl.deleteTexture(t.a); this.gl.deleteTexture(t.n); } }
  target(name, w, h, n = 1, half = false) {
    const gl = this.gl, o = this.fbo[name]; if (o) { o.t.forEach(t => gl.deleteTexture(t)); gl.deleteFramebuffer(o.f); }
    const f = gl.createFramebuffer(), t = []; for (let i = 0; i < n; i++) t.push(this.tex(w, h, null, gl.LINEAR, half));
    gl.bindFramebuffer(gl.FRAMEBUFFER, f); t.forEach((x, i) => gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0 + i, gl.TEXTURE_2D, x, 0));
    gl.drawBuffers(t.map((_, i) => gl.COLOR_ATTACHMENT0 + i)); this.fbo[name] = { f, t, w, h };
  }
  // Accende o spegne la grafica 3D. Con il 3D acceso i comandi di disegno passano a lei.
  usa3D(m) { this.m3 = m || null; this.resize(); }
  resize() {
    if (this.m3) { const m = this.m3; m.k = this.k; m.resize(this.cv.clientWidth || innerWidth, this.cv.clientHeight || innerHeight); this.copia(); return; }
    const cw = this.cv.clientWidth || innerWidth, ch = this.cv.clientHeight || innerHeight, dpr = Math.min(devicePixelRatio || 1, 3);
    this.cssW = cw; this.cssH = ch; const W = Math.round(cw * dpr), H = Math.round(ch * dpr);
    this.cv.width = W; this.cv.height = H;
    // Il lato corto mostra circa 10 caselle, così i personaggi restano leggibili sul telefono.
    const z = Math.min(cw, ch) / (cw > ch ? 246 : 236); this.zoom = this.zoom0 = z; this.vw = this.vw0 = cw / z; this.vh = this.vh0 = ch / z;
    const k = Math.min(this.k, Math.max(1, Math.ceil(z * dpr))); this.rk = k;
    const w = Math.ceil(this.vw * k), h = Math.ceil(this.vh * k); const c = (a, b) => Math.max(1, Math.round(a / b));
    this.target('g', w, h, 2); this.target('l', c(w, 2), c(h, 2), 1, this.half); this.target('c', w, h, 1, this.half);
    this.target('d1', c(w, 3), c(h, 3)); this.target('d2', c(w, 3), c(h, 3)); this.target('b1', c(w, 6), c(h, 6)); this.target('b2', c(w, 6), c(h, 6));
  }
  copia() { const m = this.m3; this.vw = m.vw; this.vh = m.vh; this.zoom = m.zoom; this.cx = m.cx; this.cy = m.cy; }
  begin(cx, cy, env, mag = 1, campo = false) {
    if (this.m3) { this.m3.time = this.time; this.m3.begin(cx, cy, env, mag, campo); this.copia(); return; }
    this.zoom = this.zoom0 * mag; this.vw = this.vw0 / mag; this.vh = this.vh0 / mag;
    this.env = env; const k = this.rk; this.cx = Math.round((cx - this.vw / 2) * k) / k; this.cy = Math.round((cy - this.vh / 2) * k) / k;
    this.lights.length = 0; this.parts.length = 0; this.nq = 0; this.cur = null;
    const gl = this.gl, f = this.fbo.g; gl.bindFramebuffer(gl.FRAMEBUFFER, f.f); gl.viewport(0, 0, f.w, f.h);
    gl.clearBufferfv(gl.COLOR, 0, env.back || [.02, .02, .04, 1]); gl.clearBufferfv(gl.COLOR, 1, [.5, .5, 0, 1]);
    gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE_MINUS_SRC_ALPHA);
  }
  // Quadrilatero generico: quattro angoli in coordinate mondo
  quad(t, sx, sy, sw, sh, x, y, w, h, o = {}) {
    x -= this.cx; y -= this.cy; const skew = o.skew || 0;
    if (x > this.vw + 60 || y > this.vh + 60 || x + w < -60 || y + h < -60) return;
    if (this.cur !== t || this.nq >= MAXQ - 1) { this.flush(); this.cur = t; }
    let u0 = sx / t.w, u1 = (sx + sw) / t.w; const v0 = sy / t.h, v1 = (sy + sh) / t.h; if (o.flip) [u0, u1] = [u1, u0];
    const c = o.tint || W4, a = o.a ?? 1, q0 = o.em || 0, q1 = o.flip ? -1 : 1, q2 = o.fl || 0, q3 = o.kind || 0, D = this.data; let i = this.nq * 4 * FL;
    const V = (px, py, u, v) => { D[i++] = px; D[i++] = py; D[i++] = u; D[i++] = v; D[i++] = c[0]; D[i++] = c[1]; D[i++] = c[2]; D[i++] = a; D[i++] = q0; D[i++] = q1; D[i++] = q2; D[i++] = q3; };
    if (o.rot) { const s = Math.sin(o.rot), k = Math.cos(o.rot), mx = x + w / 2, my = y + h * (o.py ?? .5); const P = (X, Y, u, v) => { const dx = X - mx, dy = Y - my; V(mx + dx * k - dy * s, my + dx * s + dy * k, u, v); }; P(x, y, u0, v0); P(x + w, y, u1, v0); P(x + w, y + h, u1, v1); P(x, y + h, u0, v1); }
    else { V(x + skew, y, u0, v0); V(x + w + skew, y, u1, v0); V(x + w, y + h, u1, v1); V(x, y + h, u0, v1); }
    this.nq++;
  }
  rect(x, y, w, h, tint, a, em = 0) { if (this.m3) return this.m3.rect(x, y, w, h, tint, a, em); this.quad(this.white, 0, 0, 1, 1, x, y, w, h, { tint, a, em, kind: 3 }); }
  water(x, y, w, h, tint, em = 0) { const t = this.white; this.quad(t, x, y, w, h, x, y, w, h, { tint, kind: 2, em }); }
  light(x, y, r, c, i = 1, z = 30) { if (this.m3) return this.m3.light(x, y, r, c, i); x -= this.cx; y -= this.cy; if (x + r < 0 || y + r < 0 || x - r > this.vw || y - r > this.vh) return; this.lights.push(x, y, r, 0, c[0] * i, c[1] * i, c[2] * i, z); }
  fx(x, y, s, c, a = 1, rot = 0) { if (this.m3) return this.m3.fx(x, y, s, c, a, rot); x -= this.cx; y -= this.cy; if (x < -s || y < -s || x > this.vw + s || y > this.vh + s) return; this.parts.push(x, y, s, rot, c[0], c[1], c[2], a); }
  flush() {
    if (!this.nq) return; const gl = this.gl, { p, u } = this.pG; gl.useProgram(p); gl.uniform2f(u.view, this.vw, this.vh); gl.uniform1f(u.time, this.time);
    gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, this.cur.a); gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, this.cur.n);
    gl.uniform1i(u.A, 0); gl.uniform1i(u.N, 1);
    gl.bindVertexArray(this.vao); gl.bindBuffer(gl.ARRAY_BUFFER, this.vb); gl.bufferSubData(gl.ARRAY_BUFFER, 0, this.data.subarray(0, this.nq * 4 * FL));
    gl.drawElements(gl.TRIANGLES, this.nq * 6, gl.UNSIGNED_SHORT, 0); this.nq = 0;
  }
  bind(name) { const gl = this.gl, f = name ? this.fbo[name] : null; gl.bindFramebuffer(gl.FRAMEBUFFER, f ? f.f : null); gl.viewport(0, 0, f ? f.w : this.cv.width, f ? f.h : this.cv.height); }
  use(P, texs, un) {
    const gl = this.gl; gl.useProgram(P.p); let i = 0;
    for (const k in texs) { gl.activeTexture(gl.TEXTURE0 + i); gl.bindTexture(gl.TEXTURE_2D, texs[k]); if (P.u[k]) gl.uniform1i(P.u[k], i); i++; }
    for (const k in un) { const l = P.u[k]; if (!l) continue; const v = un[k]; if (typeof v === 'number') gl.uniform1f(l, v); else gl['uniform' + v.length + 'fv'](l, v); }
  }
  full() { this.gl.bindVertexArray(this.vaoQ); this.gl.drawArrays(this.gl.TRIANGLE_STRIP, 0, 4); }
  inst(arr) { const gl = this.gl; gl.bindVertexArray(this.vaoI); gl.bindBuffer(gl.ARRAY_BUFFER, this.ib); for (let o = 0; o < arr.length; o += this.idata.length) { const n = Math.min(this.idata.length, arr.length - o); for (let i = 0; i < n; i++) this.idata[i] = arr[o + i]; gl.bufferSubData(gl.ARRAY_BUFFER, 0, this.idata.subarray(0, n)); gl.drawArraysInstanced(gl.TRIANGLE_STRIP, 0, 4, n / 8); } }
  end() {
    if (this.m3) return this.m3.end();
    this.flush(); const gl = this.gl, e = this.env, F = this.fbo, view = [this.vw, this.vh], cam = [this.cx, this.cy], time = this.time, P = this.post;
    gl.disable(gl.BLEND); this.bind('l');
    const sd = e.sdir || [-.45, -.55, .7]; this.use(this.pB, { N: F.g.t[1] }, { amb: e.amb, sun: e.sun || [0, 0, 0], sdir: sd, clouds: e.clouds || 0, time, cam, view }); this.full();
    gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE); this.use(this.pL, { N: F.g.t[1] }, { view }); if (this.lights.length) this.inst(this.lights);
    gl.disable(gl.BLEND); this.bind('c'); this.use(this.pC, { A: F.g.t[0], N: F.g.t[1], L: F.l.t[0] }, { fog: e.fog || [0, 0, 0, 0], rays: e.rays || [0, 0, 0, 0], time, cam, view }); this.full();
    if (this.parts.length) { gl.enable(gl.BLEND); gl.blendFunc(gl.ONE, gl.ONE); this.use(this.pF, {}, { view }); this.inst(this.parts); gl.disable(gl.BLEND); }
    const bl = (src, dst, dx, dy, th) => { this.bind(dst); const f = F[dst]; this.use(this.pU, { A: F[src].t[0] }, { dir: [dx / f.w, dy / f.h], th }); this.full(); };
    bl('c', 'd1', 1, 0, 0); bl('d1', 'd2', 0, 1, 0); bl('c', 'b1', 1, 0, .62); bl('b1', 'b2', 0, 1, 0); bl('b2', 'b1', 2.2, 0, 0); bl('b1', 'b2', 0, 2.2, 0);
    this.bind(null); this.use(this.pZ, { A: F.c.t[0], B: F.b2.t[0], D: F.d2.t[0] }, { fade: P.fade, grade: e.grade || [1, 1, 1], time, dof: e.dof ?? .8, sepia: clamp(P.sepia + (e.sepia || 0)), wave: P.wave, bloom: e.bloom ?? .9, vig: e.vig ?? .85, flash: P.flash }); this.full();
  }
  // Dove poggia, nel 3D, ciò che si disegna: base = y dei piedi, lift = altezza fissa in pixel. Nel 2D non cambia nulla.
  base(y) { if (this.m3) this.m3.base = y ?? null; }
  lift(h) { if (this.m3) this.m3.lift = h || 0; }
  // da coordinate mondo a pixel CSS e viceversa; h = altezza dal suolo
  toScreen(x, y, h = 0) { if (this.m3) return this.m3.toScreen(x, y, h); return [(x - this.cx) * this.zoom, (y - h - this.cy) * this.zoom]; }
  toWorld(x, y) { if (this.m3) return this.m3.toWorld(x, y); return [x / this.zoom + this.cx, y / this.zoom + this.cy]; }
}
const W4 = [1, 1, 1];
