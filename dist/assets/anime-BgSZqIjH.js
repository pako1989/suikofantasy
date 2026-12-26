import { a as siedi, i as coperta, o as weapon, p as ramp, s as Pix } from "./index-sfb80yEY.js";
// src/art/anime.js
var W = 144, H = 128, CX = 72, FY = 118;
var H2 = 2, ANIME_AX = CX, ANIME_AY = FY;
var arma = (p, k, x, y, ang, col, z) => {
	const X = (v) => x + (v - x) * z, Y = (v) => y + (v - y) * z, o2 = (o) => o && o.r2 ? {
		...o,
		r2: o.r2 * z
	} : o;
	weapon({
		cap: (a, b, c, d, r, h, o) => p.cap(X(a), Y(b), X(c), Y(d), r * z * .8, h, o2(o)),
		ell: (a, b, r, q, h, o) => p.ell(X(a), Y(b), r * z * .85, q * z * .85, h, o),
		poly: (l, h, o) => p.poly(l.map(([a, b]) => [X(a), Y(b)]), h, o),
		dot: (a, b, h, e) => p.dot(X(a), Y(b), h, e)
	}, k, x, y, ang, col);
};
var T = (c, i) => ramp(c)[i];
var pieghe = (cx, w, k = .3, m = 0) => (x, y) => {
	const u = ((x - cx + m * y * .03) / w % 1 + 1) % 1;
	return u < .18 ? -k : u > .55 && u < .8 ? k * .4 : 0;
};
function ciocca(p, x0, y0, x1, y1, x2, y2, w, col, o = {}) {
	const P = [];
	for (let i = 0; i <= 8; i++) {
		const t = i / 8, u = 1 - t;
		P.push([
			u * u * x0 + 2 * u * t * x1 + t * t * x2,
			u * u * y0 + 2 * u * t * y1 + t * t * y2,
			w * (o.tonda ? Math.sqrt(1 - t * t * .96) : (1 - t) ** .75) + .3
		]);
	}
	const X = P.map((q) => q[0]), Y = P.map((q) => q[1]);
	let bordo = 0;
	const k0 = o.k;
	p.shape(Math.min(...X) - w, Math.min(...Y) - w, Math.max(...X) + w, Math.max(...Y) + w, col, (x, y) => {
		let m = 1, nx = 0, ny = 0;
		for (let i = 0; i < 8; i++) {
			const [ax, ay, ar] = P[i], dx = P[i + 1][0] - ax, dy = P[i + 1][1] - ay, t = Math.max(0, Math.min(1, ((x - ax) * dx + (y - ay) * dy) / (dx * dx + dy * dy || 1))), ex = x - ax - dx * t, ey = y - ay - dy * t, r = ar + (P[i + 1][2] - ar) * t, d = Math.hypot(ex, ey) / r;
			if (d < m) {
				m = d;
				nx = ex / r;
				ny = ey / r;
			}
		}
		if (m >= 1) return null;
		bordo = w > 2 && nx * .7 + ny * .5 > .52 ? -.34 : 0;
		return [nx * .5, ny * .4];
	}, {
		...o,
		k: (x, y) => bordo + (k0 ? k0(x, y) : 0)
	});
	if (o.capelli) p.liscio.add(p.part);
	return p;
}
var linea = (p, x0, y0, x1, y1, c, em) => {
	const n = Math.max(1, Math.round(Math.max(Math.abs(x1 - x0), Math.abs(y1 - y0))));
	for (let i = 0; i <= n; i++) p.dot(x0 + (x1 - x0) * i / n, y0 + (y1 - y0) * i / n, c, em);
};
function disegnaAnime(L, dir, pose = {}) {
	const p = new Pix(W, H);
	p.liscio = /* @__PURE__ */ new Set();
	const side = dir === "side", up = dir === "up", giu = !side && !up, { l = 0, act } = pose, lean = (pose.lean || 0) * 1.6, m = Math.abs(l);
	const fem = L.fem && !L.old, bimbo = L.child ? 1 : 0, wide = L.wide || 1, k = bimbo ? .78 : 1, alto = (L.tall || 0) * 1.4 - (fem ? 2 : 0);
	const giuY = pose.siede ? (45 + alto * .6) * k - (pose.panca ? 18 : 11) : (pose.dy || 0) * 2 - (pose.b || 0) * 1.5, terra = 117, anca = FY - (45 + alto * .6) * k + giuY, spalla = anca - (23 + alto * .3) * k, tx = CX + lean, hx = tx + lean * .7 + (side ? 1.5 : 0), hy = spalla - (bimbo ? 15 : 17);
	const { skin, coat, hair } = L, pants = L.pants || "#3b3f55", boots = L.boots || "#4a3328", orlo = L.trim, bw = (side ? 7.6 : fem ? 8.6 : 10.4) * wide * (bimbo ? .84 : 1), vita = bw * (fem ? .7 : wide > 1.1 ? .96 : .8), armR = (fem ? 2.5 : 3) * (.5 + wide * .5) * (bimbo ? .9 : 1), gr = (fem ? 3.3 : 3.7) * (.4 + wide * .6);
	const sh = spalla + 4, cint = anca - 5 * k, ginocchio = (anca + terra) / 2;
	const manto = () => {
		const f = 108, v = m * 5 + Math.max(0, -lean * -.6), kk = pieghe(tx, 7, .32, l * 3), q = up ? [
			[tx - bw - 1, spalla + 2],
			[tx - 5, spalla - 2],
			[tx + 5, spalla - 2],
			[tx + bw + 1, spalla + 2],
			[tx + bw + 7 - l * 2, f],
			[tx + 4 - l * 2, 110],
			[tx - 5 - l * 2, f],
			[tx - bw - 7 - l * 2, 109]
		] : side ? [
			[tx - 7, spalla],
			[tx + 3, spalla],
			[tx - 1, 104],
			[tx - 9 - v, 109],
			[tx - 17 - v * 1.6, f - m * 4],
			[tx - 11 - v * .6, cint]
		] : [
			[tx - bw - 3, spalla + 2],
			[tx + bw + 3, spalla + 2],
			[tx + bw + 7 - l * 2, f],
			[tx + 3 - l * 2, 107],
			[tx - bw - 7 - l * 2, f]
		];
		p.poly(q, L.cape, {
			bulge: .5,
			k: kk,
			b: giu ? -.12 : 0
		});
		if (orlo) {
			if (up) for (let i = -bw - 6; i < bw + 6; i++) p.dots([[tx + i - l * 2, 107], [tx + i - l * 2, f]], T(orlo, i > 4 ? 1 : 2));
			else if (side) {
				linea(p, tx - 17 - v * 1.6, f - m * 4 - 1, tx - 9 - v, f, T(orlo, 2));
				linea(p, tx - 9 - v, f, tx - 1, 103, T(orlo, 1));
			}
		}
	};
	if (L.cape && !up) manto();
	if (!up && !L.robot) dietro(p, hx, hy, side, L, l);
	if (act === "back") arma(p, L.weapon, tx - 9, sh + 4, pose.w ?? -2.2, L.wcol, 1.9);
	const gamba = (x, kx, fx, su, b) => {
		const fy = 114 - su, ky = ginocchio + (side ? 0 : -su * .4) - su * .3;
		p.cap(x, anca - 2, kx, ky, gr + .5, pants, {
			b,
			r2: gr
		});
		p.cap(kx, ky, fx, fy - 5, gr, pants, {
			b,
			r2: gr * .72
		});
		p.dots([[kx - 1, ky - 1], [kx, ky - 2]], T(pants, b < -.2 ? 1 : 3));
		const tx2 = fx + (kx - fx) * .5, ty2 = (ky + fy) / 2 + 1;
		p.cap(tx2, ty2, fx, fy, gr * .95 + .4, boots, {
			b,
			r2: gr * .8
		});
		p.cap(fx, fy + .6, fx + (side ? 4.4 : 0), fy + 1 + (su && side ? 1.4 : 0), gr * .72, boots, {
			b,
			r2: gr * .55
		});
		if (!side) p.rect(fx - gr * .8, fy, gr * 1.6, 3.4, boots, {
			bulge: .6,
			b
		});
		for (let i = -gr * .8; i < gr * .8; i++) p.dot(tx2 + i, ty2 - 2 + (Math.abs(i) < 1.4 ? 1 : 0), T(boots, b < -.2 ? 2 : 4));
		if (side) linea(p, fx - 2, fy + 3.2, fx + 5, fy + 3.2 + (su ? 1 : 0), T(boots, 0));
		else linea(p, fx - gr * .7, fy + 3.2, fx + gr * .7, fy + 3.2, T(boots, 0));
	};
	const passo = 9 * k;
	if (!L.robe) {
		if (side) {
			const av = [
				tx + 1.5,
				tx + 1.5 + 5.5 * m,
				tx + 1.5 + passo * m,
				0
			], di = [
				tx - 1,
				tx - 1 + 2 * m,
				tx - 1 - passo * m,
				4 * m
			];
			const [lontana, vicina] = l < 0 ? [av, di] : [di, av];
			gamba(...lontana, -.34);
			gamba(...vicina, 0);
		} else for (const s of [-1, 1]) {
			const su = l * s > 0 ? 4.5 : 0, x = tx + s * (gr + .8);
			gamba(x, x + s * .3, x + s * (m ? -.4 : .5), su, s > 0 ? -.12 : 0);
		}
	} else for (const s of [-1, 1]) p.cap(tx + s * 4 + (side ? l * s * 6 : 0), 114, tx + s * 4 + (side ? 4 + l * s * 6 : 0), 115.6 - (l * s > 0 ? 1.5 : 0), 2.4, boots);
	const sl = L.sleeve || coat, polso = L.glove || (orlo && !L.apron ? orlo : null), AP = pose.arms;
	const braccio = (x, fx, fy, b, s) => {
		const X = x + fx, Y = sh + fy, dx = X - x, dy = Y - sh, n = Math.hypot(dx, dy) || 1, g = side ? -1 : s, pi = Math.min(3.4, Math.sqrt(Math.max(0, 225 - n * n)) * .35) * g, ex = x + dx * .5 + dy / n * pi, ey = sh + dy * .5 - dx / n * pi, ux = X - ex, uy = Y - ey, u = Math.hypot(ux, uy) || 1;
		p.cap(x, sh, ex, ey, armR + .6, sl, {
			b,
			r2: armR
		});
		p.cap(ex, ey, X, Y, armR, sl, {
			b,
			r2: armR * .85
		});
		p.dots([[ex, ey], [ex + 1, ey + 1]], T(sl, 1));
		if (polso) p.cap(X - ux / u * 1.6, Y - uy / u * 1.6, X, Y, armR, polso, { b });
		const mx = X + ux / u * 2.6, my = Y + uy / u * 2.6;
		p.ell(mx, my, 2.1, 2.3, L.glove || skin, { b });
		p.dot(mx + (side ? 1 : -s), my + 1, T(L.glove || skin, 1));
	};
	const A2 = (f) => [f[0] * 1.9, f[1] * 2];
	const lung = 17 * k;
	if (side) {
		const f = AP ? A2(AP[1]) : m ? [-l * 8, lung - 2.4] : [2, lung - .4];
		braccio(tx + 2.6, f[0], f[1], -.3, 1);
	}
	p.poly([
		[tx - bw, spalla + 3],
		[tx - bw + 3, spalla],
		[tx + bw - 3, spalla],
		[tx + bw, spalla + 3],
		[tx + bw - .8, spalla + 9],
		[tx + vita, cint],
		[tx + bw * .86, anca + 1],
		[tx - bw * .86, anca + 1],
		[tx - vita, cint],
		[tx - bw + .8, spalla + 9]
	], coat, { bulge: .7 });
	if (fem && giu && !L.apron) p.dots([
		[tx - 5, spalla + 9],
		[tx - 4, spalla + 10],
		[tx - 3, spalla + 10],
		[tx + 3, spalla + 10],
		[tx + 4, spalla + 10],
		[tx + 5, spalla + 9]
	], T(coat, 1));
	if (!L.sash && !L.apron) p.dots([
		[tx - vita, cint - 3],
		[tx - vita + 1, cint - 4],
		[tx - vita + 2, cint - 4],
		[tx + vita - 2, cint - 5],
		[tx + vita - 3, cint - 5]
	], T(coat, 1));
	const o2 = side ? l * 3 : 0, kk = pieghe(tx, 6.4, .3, l * 3);
	if (L.robe) {
		p.poly([
			[tx - vita, cint],
			[tx + vita, cint],
			[tx + bw + 1, anca + 12],
			[tx + bw + 5 + o2, 113],
			[tx + 2 + o2, 114.6],
			[tx - bw - 5 + o2 - (side ? 2 : 0), 113],
			[tx - bw - 1, anca + 12]
		], L.robe, {
			bulge: .65,
			k: kk
		});
		if (orlo) {
			for (let i = -bw - 4; i <= bw + 4; i++) p.dots([[tx + i + o2, 111 + (Math.abs(i) < bw ? 1 : 0)], [tx + i + o2, 112 + (Math.abs(i) < bw ? 1 : 0)]], T(orlo, i > 5 ? 1 : 2));
			if (giu) p.poly([
				[tx - 1.4, cint + 2],
				[tx + 1.4, cint + 2],
				[tx + 2.4, 112],
				[tx - 2.4, 112]
			], orlo, {
				bulge: .3,
				b: -.05
			});
		}
	} else if (L.skirt) {
		const f = anca + 15 * k;
		p.poly([
			[tx - vita, cint + 1],
			[tx + vita, cint + 1],
			[tx + bw + 4 + o2, f],
			[tx + bw * .4 + o2, f + 1.6],
			[tx - bw * .4 + o2, f + .4],
			[tx - bw - 4 + o2, f + 1]
		], L.skirt, {
			bulge: .65,
			k: pieghe(tx, 5, .34, l * 3)
		});
		for (let i = -bw - 3; i <= bw + 3; i++) p.dot(tx + i + o2, f - 1.6, T(L.skirt, 4));
	} else if (L.tail) {
		const f = anca + 19 * k;
		if (side) p.poly([
			[tx - vita, cint + 1],
			[tx + vita, cint + 1],
			[tx + vita + 2.4 + m * 2, anca + 11],
			[tx + 1, anca + 10],
			[tx - 4, f + 1],
			[tx - bw - 3 - m * 5, f - m * 2],
			[tx - bw - 1, anca + 4]
		], coat, {
			bulge: .6,
			k: kk
		});
		else p.poly(up ? [
			[tx - vita, cint + 1],
			[tx + vita, cint + 1],
			[tx + bw + 3, f],
			[tx + 1.4, f + 1.4],
			[tx, anca + 6],
			[tx - 1.4, f + 1.4],
			[tx - bw - 3, f]
		] : [
			[tx - vita, cint + 1],
			[tx + vita, cint + 1],
			[tx + bw + 3.4, f],
			[tx + 5, f + 1],
			[tx + .6, cint + 4],
			[tx - .6, cint + 4],
			[tx - 5, f + 1],
			[tx - bw - 3.4, f]
		], coat, {
			bulge: .7,
			k: kk
		});
		if (orlo) {
			if (giu) for (const s of [-1, 1]) {
				linea(p, tx + s * 1, cint + 5, tx + s * 5, f, T(orlo, s < 0 ? 3 : 2));
				linea(p, tx + s * 5, f, tx + s * (bw + 2.4), f - 1, T(orlo, s < 0 ? 2 : 1));
			}
			else if (side) {
				linea(p, tx + vita - .6, cint + 4, tx + vita + 1.6 + m * 2, anca + 10, T(orlo, 2));
				linea(p, tx - 4, f, tx - bw - 2 - m * 5, f - 1 - m * 2, T(orlo, 2));
			}
		}
	} else p.poly([
		[tx - vita, cint + 1],
		[tx + vita, cint + 1],
		[tx + bw * .95, anca + 5],
		[tx + 1, anca + 6.4],
		[tx - bw * .95, anca + 5]
	], coat, {
		bulge: .7,
		b: -.06,
		k: pieghe(tx, 7, .2)
	});
	const cx = tx + (side ? 3.4 : 0);
	if (!up) {
		if (L.shirt || L.collo) p.poly([
			[cx - 4.6, spalla - 1],
			[cx + 4.4, spalla - 1],
			[cx + .6, spalla + 13],
			[cx - .6, spalla + 13]
		], L.shirt || L.collo, { bulge: .3 });
		if (L.cravatta) p.poly([
			[cx - 1.4, spalla + 1],
			[cx + 1.4, spalla + 1],
			[cx + 1, spalla + 4],
			[cx + 2, spalla + 10],
			[cx, spalla + 12],
			[cx - 2, spalla + 10],
			[cx - 1, spalla + 4]
		], L.cravatta, { bulge: .5 });
		if (L.shirt || L.tail) for (const s of [-1, 1]) {
			if (side && s > 0) continue;
			p.poly([
				[cx + s * 4.6, spalla - 1.5],
				[cx + s * 7.6, spalla + 2],
				[cx + s * 6.4, spalla + 5],
				[cx + s * 7, spalla + 7],
				[cx + s * .8, spalla + 14]
			], coat, {
				bulge: .3,
				b: .1
			});
			if (orlo) {
				linea(p, cx + s * 7, spalla + 2, cx + s * 6, spalla + 5, T(orlo, 2));
				linea(p, cx + s * 7, spalla + 7, cx + s * 1.4, spalla + 14, T(orlo, s < 0 ? 3 : 2));
				linea(p, cx + s * 4, spalla, cx + s * .8, spalla + 13, T(orlo, 2));
			}
		}
		else if (orlo && !L.apron) p.rect(cx - 1.2, spalla, 2.4, cint - spalla, orlo, {
			b: .05,
			bulge: .4
		});
		else linea(p, cx, spalla + 2, cx, cint - 1, T(coat, 1));
		if (!L.apron && !L.sash) {
			for (const s of side ? [-1] : [-1, 1]) for (const y of [15, 19]) if (spalla + y * k < cint - 1) p.dot(cx + s * 3, spalla + y * k, "#f0c860");
		}
	} else linea(p, tx, spalla + 3, tx, cint - 2, T(coat, 1));
	if (L.apron) {
		if (!up) {
			const X = side ? tx + 2.4 : tx, w = side ? 5.2 : 6;
			p.poly([
				[X - w, spalla + 6],
				[X + w, spalla + 6],
				[X + w + .6, cint],
				[X + w + 2.4 + o2, anca + 17],
				[X + o2, anca + 18],
				[X - w - 2.4 + o2, anca + 17]
			], L.apron, {
				bulge: .45,
				k: pieghe(X, 7, .16)
			});
			for (const s of [-1, 1]) linea(p, X + s * (w - 1), spalla + 5, X + s * (w - 2), spalla - 1, T(L.apron, 1));
			p.rect(X - 3.4, cint + 6, 6.8, 4, L.apron, { b: -.2 });
		} else {
			linea(p, tx - 6, spalla, tx + 3, cint - 2, T(L.apron, 2));
			linea(p, tx + 6, spalla, tx - 3, cint - 2, T(L.apron, 2));
			p.poly([
				[tx - 3, cint + 1],
				[tx, cint + 3],
				[tx + 3, cint + 1],
				[tx + 2, cint + 10],
				[tx - 2, cint + 9]
			], L.apron, { bulge: .3 });
		}
	}
	p.rect(tx - vita - .3, cint - .8, vita * 2 + .6, 3, L.belt || "#4a2f22", { bulge: .6 });
	if (!up) {
		p.rect(cx - 1.6, cint - 1.2, 3.4, 3.8, "#e0b040", { b: .1 });
		p.dot(cx, cint + .6, "#7a5320");
		if (!L.robe && !L.apron) {
			p.rect(tx - vita - (side ? -2 : 1), cint + 2, 4.6, 5, "#6a4630", { bulge: .4 });
			p.dot(tx - vita + (side ? 4 : 1), cint + 4, "#e0b040");
		}
	}
	if (L.sash) {
		p.poly(up ? [
			[tx + bw, spalla + 3],
			[tx + bw - 4, spalla],
			[tx - vita, cint - 4],
			[tx - vita, cint + 1]
		] : [
			[tx - bw, spalla + 3],
			[tx - bw + 4, spalla],
			[tx + vita, cint - 4],
			[tx + vita, cint + 1]
		], L.sash, { bulge: .35 });
		if (!up) ciocca(p, tx + vita - 1, cint, tx + vita + 2 - o2 * .4, cint + 6, tx + vita - 1 - o2, cint + 13, 2.4, L.sash, { b: -.05 });
	}
	if (L.cape && up) manto();
	if (pose.siede) siedi(p, L, tx, anca, FY, 2, gr, pose.panca);
	const pads = (x, s) => {
		if (!L.pads) return;
		p.ell(x, sh - .6, 5 * (.4 + wide * .6), 4.2, L.pads);
		p.poly([
			[x - 5 * wide, sh],
			[x + 5 * wide, sh],
			[x + 4.4 * wide, sh + 4],
			[x - 4.4 * wide, sh + 4]
		], L.pads, {
			bulge: .7,
			b: -.12
		});
		linea(p, x - 2, sh - 3.4, x + 1, sh - 3.8, T(L.pads, 4));
		p.dot(x + s, sh + 2, "#f0d890");
	};
	if (side) {
		const f = AP ? A2(AP[0]) : m ? [l * 8, lung - 2.4] : [-1, lung], ax = tx - 2.4;
		if (act === "front") arma(p, L.weapon, ax + f[0] + 2, sh + f[1] + 1.4, pose.w, L.wcol, 1.9);
		braccio(ax, f[0], f[1], .04, -1);
		pads(ax, 1);
	} else for (const s of [-1, 1]) {
		const f = AP ? A2(AP[s < 0 ? 0 : 1]) : [m ? l * s > 0 ? -.6 : 2 : 2.2, lung - (l * s > 0 ? 3.4 : 0)], x = tx + s * (bw + .3);
		braccio(x, f[0] * s, f[1], s > 0 ? -.12 : 0, s);
		pads(x, s);
	}
	if (pose.spento) coperta(p, tx, spalla - 1, 114, 2);
	if (L.robot) {
		robot(p, hx + (pose.spento ? 2 : 0), hy + (pose.spento ? 8 : 2), dir, L, pose.spento);
		p.outline(.3, .8);
		return p;
	}
	p.cap(hx - (side ? 1.6 : 0), hy + 10, tx + (side ? .6 : 0), spalla + 1, fem ? 2.5 : 3.1, skin, { b: -.32 });
	if (L.cape) {
		p.poly([
			[tx - bw + 1, spalla + 3],
			[tx - 5, spalla - 3.6],
			[tx + 5, spalla - 3.6],
			[tx + bw - 1, spalla + 3],
			[tx + 4, spalla + 3],
			[cx, spalla + (up ? 4 : -1)],
			[tx - 4, spalla + 3]
		], L.cape, {
			bulge: .5,
			b: .05
		});
		if (!up && !L.mask) p.ell(cx - (side ? 0 : 4), spalla + 1.6, 1.3, 1.3, "#f0c860");
	} else if (!L.scarf) {
		const c = L.collo || (L.shirt && !up ? L.shirt : coat);
		for (const s of up ? [0] : [-1, 1]) p.poly(up ? [
			[tx - 5, spalla + 1],
			[tx - 4.4, spalla - 3],
			[tx + 4.4, spalla - 3],
			[tx + 5, spalla + 1]
		] : [
			[cx + s * .8, spalla + (L.collo ? 1 : 3)],
			[cx + s * 5.4, spalla + 1.4],
			[cx + s * 4.6, spalla - 3.4],
			[cx + s * (L.collo ? 0 : 2.4), spalla - (L.collo ? 3 : 2)]
		], c, {
			bulge: .5,
			b: .06
		});
	}
	if (L.scarf) {
		const sc = L.scarf, oo = { k: (x, y) => Math.floor(y - x * .3) % 4 === 0 ? -.3 : 0 };
		if (!giu) ciocca(p, tx - 4, spalla - 1, tx - 13 - m * 3, spalla - 4 + l * 2, tx - 20 - m * 5, spalla + 9 - m * 5 - l * 3, 3.8, sc, {
			tonda: 1,
			...oo
		});
		else ciocca(p, tx + 4, spalla + 1, tx + 7 + l, spalla + 9, tx + 5 + l * 2, spalla + 19, 3.4, sc, {
			tonda: 1,
			...oo
		});
		p.ell(tx + (side ? .6 : 0), spalla - 1.4, 8, 4, sc, oo);
		p.ell(tx + (side ? 2 : 0), spalla - 3.2, 6, 2.4, sc, { b: .12 });
	}
	const R = bimbo ? 10.4 : 10;
	p.shape(hx - 13, hy - 13, hx + 14, hy + 14, skin, (x, y) => {
		const d = y - hy, a = x - hx;
		if (d < -12 || d > 12.8) return null;
		let sx, dx;
		const cranio = Math.sqrt(Math.max(0, 1 - Math.abs((d - 1) / 13) ** 2.4)) * R, mas = d < 3 ? 0 : ((d - 3) / 9.8) ** (L.beard || wide > 1.15 ? 2.6 : 1.9) * (L.beard || wide > 1.15 ? 4.6 : fem || bimbo ? 7.6 : 6.6);
		if (side) {
			sx = cranio - mas * 1.35 - (d > 5 ? 1.4 : 0);
			dx = cranio - (d > 3 ? mas * .34 : 0) - (d > 0 && d < 4 ? .9 : 0) + (d > 5 && d < 8 ? .3 : 0);
		} else sx = dx = cranio - mas;
		return a >= -sx && a <= dx ? [a / 26 - (side ? .16 : .05), d / 24 - .05] : null;
	}, { b: .2 });
	if (!up) {
		volto(p, hx + (side ? 3 : 0), hy, side, L, pose.eyes);
		if (L.beard) barba(p, hx, hy, side, L);
	}
	if (giu) {
		for (const s of [-1, 1]) if (s < 0 || L.style !== "braid") p.ell(hx + s * 10.2, hy + 4, 1.5, 2.4, skin, { b: -.15 });
	}
	chioma(p, hx, hy, dir, L, l);
	ornamenti(p, hx, hy, dir, L);
	if (act === "over") arma(p, L.weapon, tx + 12, spalla - 6, pose.w, L.wcol, 1.9);
	p.outline(.3, .7);
	return p;
}
function volto(p, x, y, side, L, occhi) {
	const ir = ramp(L.eye || "#3b5a8a"), dk = "#241822", bi = "#ffffff", om = T(L.skin, 1), cig = T(L.style === "bald" || L.old ? "#7a6a68" : L.hair, 0), fem = L.fem, chiusi = occhi === "closed", duro = L.blush === 0 && !fem;
	const E = (cx, s, w) => {
		const X = (i) => cx + s * i;
		if (chiusi) {
			for (let i = 0; i <= w; i++) p.dot(X(i), y + 5 + (i > 0 && i < w ? 1 : 0), dk);
			if (fem) p.dot(X(w + 1), y + 4, dk);
			return;
		}
		for (let i = 0; i <= w; i++) p.dot(X(i), y + 2, dk);
		p.dot(X(w + 1), y + 3, dk);
		if (fem || L.child) p.dot(X(w + 1), y + 2, dk);
		const alt = duro ? 3 : fem || L.child ? 5 : 4;
		for (let j = 0; j < alt; j++) for (let i = 0; i <= w; i++) {
			const Y = y + 3 + j, bordo = i === 0 ? w > 2 : false;
			p.dot(X(i), Y, bordo || i === w && w > 2 && j ? j ? bi : "#d8d4e4" : j === 0 ? ir[0] : j === 1 ? w > 2 && i === 2 || w < 3 && i === 1 ? "#1a1220" : ir[1] : j === alt - 1 ? ir[3] : ir[2]);
		}
		p.dot(cx + (s > 0 ? 1 : w - 1 > 1 ? -2 : -1), y + 3, bi);
		for (let i = 1; i < w; i++) p.dot(X(i), y + 3 + alt, om);
		for (let i = 0; i <= w; i++) p.dot(X(i), y - 1 + (duro ? i < 2 ? 1 : 0 : i > 0 && i < w ? -1 : 0), cig);
	};
	if (side) {
		E(x - 1, -1, 3);
		E(x + 3, 1, 2);
		p.dots([[x + 3, y + 7]], om);
		p.dots([[x + 1, y + 9], [x + 2, y + 9]], fem ? "#c0585c" : "#96524e");
	} else {
		E(x - 3, -1, 3);
		E(x + 2, 1, 3);
		p.dot(x, y + 7, om);
		p.dots([
			[x - 1, y + 9.5],
			[x, y + 9.5],
			...fem ? [] : [[x + 1, y + 9.5]]
		], fem ? "#c0585c" : "#96524e");
	}
	if (L.blush !== 0) {
		const c = ramp(L.skin)[2].map((v, i) => v * .68 + [
			240,
			138,
			128
		][i] * .32);
		p.dots(side ? [
			[x - 5, y + 8],
			[x - 4, y + 8],
			[x - 3, y + 8]
		] : [
			[x - 8, y + 8],
			[x - 7, y + 8],
			[x - 6, y + 8],
			[x + 5, y + 8],
			[x + 6, y + 8],
			[x + 7, y + 8]
		], c);
	}
	const c0 = x + (side ? 2 : 0);
	if (L.baffi) for (const s of [-1, 1]) ciocca(p, c0, y + 8, c0 + s * 3, y + 8, c0 + s * 5.4, y + 10, 1.5, L.baffi);
	if (L.paint) for (const s of side ? [-1] : [-1, 1]) for (const j of [8, 10]) linea(p, x + s * 7, y + j, x + s * 4, y + j, L.paint);
	if (L.scar) linea(p, x + (side ? -4 : 4), y - 1, x + (side ? -6 : 6), y + 9, "#b0524a");
	if (L.blind) p.rect(x - (side ? 13 : 10), y + 1.4, side ? 20 : 20, 5, "#e9e2d2", {
		bulge: .5,
		k: (X, Y) => Math.floor(Y) % 3 ? 0 : -.2
	});
	if (L.patch) {
		const X = x + (side ? 3 : 1.5);
		p.poly([
			[X, y + 1.4],
			[X + 5, y + 1.4],
			[X + 4.6, y + 6],
			[X + 2.5, y + 7.6],
			[X + .4, y + 6]
		], "#2a2430", { bulge: .5 });
		linea(p, X, y + 1, x - 9, y - 5, "#2a2430");
	}
}
function barba(p, x, y, side, L) {
	const c = L.beard, f = side ? 4 : 0, k = (X, Y) => Math.floor(X + Y * .3) % 3 ? 0 : -.24;
	p.shape(x - 12, y + 2, x + 12, y + 18, c, (X, Y) => {
		const a = X - x - (side ? 1.4 : 0), d = Y - y, w = (side ? 8.6 : 9.6) - Math.max(0, d - 7) ** 1.35 * .62;
		if (d > 16.4 || Math.abs(a) > w) return null;
		return d > (side && a > 0 ? 9 - a * .1 : side ? a < -5 ? 99 : a < -3.4 ? 4 : 7 : Math.abs(a) > 7.4 ? 2.5 : Math.abs(a) > 5.6 ? 6.4 : 7.6) ? [a / 12, (d - 8) / 16] : null;
	}, { k });
	linea(p, x + f - 2, y + 10, x + f + 2, y + 10, T(L.skin, 0));
	for (const s of [-1, 1]) ciocca(p, x + f, y + 8.4, x + f + s * 3, y + 8, x + f + s * 5, y + 11, 1.5, c, { b: .12 });
}
var lustro = (x, y) => (X, Y) => {
	const d = Y - y + Math.abs(X - x) * .22, z = Math.abs(X * .7 % 3 - 1.5) * .9;
	return d > -7.6 + z && d < -5 + z && Math.abs(X - x) < 8 ? .42 : 0;
};
function dietro(p, x, y, side, L, l) {
	const h = L.hair, st = L.style, m = Math.abs(l), S = (x1, y1, x2, y2, x3, y3, w, b = -.12) => ciocca(p, x + x1, y + y1, x + x2, y + y2, x + x3, y + y3, w, h, {
		b,
		capelli: 1
	});
	if (L.hat === "x") return;
	if (st === "ponytail") {
		if (side) {
			S(-7, -8, -20 - m * 2, -9, -17 - m * 5, 20, 5);
			S(-8, -7, -24 - m * 2, -2, -20 - m * 5, 14, 3.4, 0);
		} else {
			S(7, -8, 18, -8, 13 + l * 2, 18, 4.4);
			S(8, -8, 21, -2, 17 + l * 2, 12, 2.6, 0);
		}
	}
	if (st === "long" || st === "longwild") {
		const n = side ? [
			[
				-9,
				-14,
				27
			],
			[
				-5,
				-10,
				32
			],
			[
				-1,
				-5,
				30
			],
			[
				2,
				0,
				25
			]
		] : [
			[
				-8,
				-13,
				26
			],
			[
				-5,
				-8,
				31
			],
			[
				0,
				0,
				28
			],
			[
				5,
				8,
				31
			],
			[
				8,
				13,
				26
			]
		];
		for (const [a, b, c] of n) S(a, -2, a * 1.25 - (side ? 2 : 0), 14, b - (side ? m * 4 : l * 2), c, 5.4);
	}
	if (st === "bob" && !side) for (const s of [-1, 1]) S(s * 6, 0, s * 12, 6, s * 7.6, 14, 4);
}
function chioma(p, x, y, dir, L, l) {
	const h = L.hair, st = L.style, side = dir === "side", up = dir === "up", m = Math.abs(l), k = lustro(x + (side ? -1 : 0), y), n = side ? 1 : 0;
	const S = (x1, y1, x2, y2, x3, y3, w, o = {}) => ciocca(p, x + x1, y + y1, x + x2, y + y2, x + x3, y + y3, w, h, {
		k,
		capelli: 1,
		...o
	});
	if (st === "bald") {
		if (!giuFronte(dir)) {
			if (up) for (let i = 0; i < 4; i++) S(-9 + i * 6, 3, -9 + i * 6, 7, -8 + i * 5.4, 10, 3, { tonda: 1 });
			else {
				S(-8, 2, -11, 6, -7, 11, 2.8);
				S(-6, 3, -8, 7, -4, 11, 2.2);
			}
		}
		return;
	}
	if (st === "hood") return cappuccio(p, x, y, dir, L, S);
	if (st === "helmet") return elmo(p, x, y, dir, L);
	const corto = [
		"short",
		"slick",
		"bun",
		"ponytail"
	].includes(st), nuca = up ? corto ? 8 : st === "spiky" ? 9 : 12 : 0;
	const calotta = () => p.shape(x - 13, y - 15, x + 13, y + 14, h, (X, Y) => {
		const a = X - x + n * .8, d = Y - y, w = 11.6 * Math.max(0, 1 - Math.abs((d + .6) / (d < 0 ? 13.4 : 18)) ** 2.5) ** .45;
		if (Math.abs(a) > w) return null;
		if (up) {
			if (d > nuca - Math.abs(a) * .14 + Math.floor(X * .5) % 2) return null;
		} else if (side ? a > -2.5 ? d > -6 + Math.max(0, a - 6) * .5 : d > (corto ? 6 + a * .2 : 9) : d > -6.4 + Math.max(0, Math.abs(a) - 7.4) * 5) return null;
		return [a / 19, d < 0 ? d / 17 : d / 40];
	}, { k: (X, Y) => k(X, Y) + (Math.floor(Math.atan2(X - x - 1, Y - y + 17) * 9 + 40) % 2 && Math.hypot(X - x, Y - y + 17) > 9 ? -.13 : 0) });
	const testa = () => {
		calotta();
		p.liscio.add(p.part);
	};
	const nucaL = () => {
		if (up) for (let i = -2; i <= 2; i++) S(i * 4, nuca - 6, i * 4.2, nuca, i * 3.8 + i % 2, nuca + 4.6, 2.9);
	};
	if (st === "spiky" || st === "longwild") {
		const P = side ? [
			[
				-7,
				2,
				-13,
				4,
				-17,
				9,
				3.6
			],
			[
				-8,
				-2,
				-15,
				-3,
				-20,
				1,
				4
			],
			[
				-7,
				-6,
				-14,
				-10,
				-19,
				-8,
				4
			],
			[
				-3,
				-9,
				-9,
				-16,
				-14,
				-16,
				4
			],
			[
				1,
				-10,
				0,
				-18,
				-5,
				-20,
				3.8
			],
			[
				5,
				-9,
				8,
				-16,
				5,
				-19,
				3.2
			],
			[
				8,
				-7,
				13,
				-11,
				15,
				-9,
				2.6
			]
		] : [
			[
				-8,
				1,
				-13,
				3,
				-15,
				8,
				3.2
			],
			[
				-8,
				-4,
				-15,
				-6,
				-18,
				-1,
				3.8
			],
			[
				-6,
				-8,
				-13,
				-14,
				-17,
				-11,
				3.8
			],
			[
				-2,
				-10,
				-5,
				-18,
				-10,
				-19,
				3.8
			],
			[
				3,
				-10,
				5,
				-18,
				1,
				-21,
				3.6
			],
			[
				6,
				-8,
				13,
				-14,
				12,
				-18,
				3.4
			],
			[
				8,
				-5,
				16,
				-8,
				17,
				-3,
				3.6
			],
			[
				8,
				1,
				13,
				3,
				14,
				8,
				3
			]
		];
		for (const q of P) S(...q);
		testa();
		if (up) {
			nucaL();
			for (const [a, b] of [
				[-6, -3],
				[0, -5],
				[6, -3]
			]) S(a, b, a * 1.3, b + 6, a * 1.1 + 1, b + 12, 3.6);
		}
	} else {
		if (st === "bun") {
			const a = side ? -10 : 0, b = side ? -8 : up ? -9 : -14;
			p.ell(x + a, y + b, 5.4, 5, h, { k: (X, Y) => {
				const r = Math.hypot(X - x - a, Y - y - b);
				return r > 2.6 && r < 3.5 ? -.3 : 0;
			} });
			p.rect(x + a - 3 + n * 2, y + b + (up ? -5 : 3.6), 6, 1.6, L.ribbon || orloDi(L), { bulge: .6 });
		}
		if (st === "short") {
			S(side ? 2 : 1, -10, side ? 7 : 6, -17, side ? 10 : 9, -13, 3);
			S(-3, -10, -2, -17, -8, -15, 3);
			if (side) {
				S(-7, -4, -13, -4, -14, 0, 3);
				S(-7, 1, -12, 4, -11, 8, 2.8);
			}
		}
		testa();
		nucaL();
	}
	if (up) {
		if (st === "long" || st === "longwild") for (const a of [
			-9,
			-5.4,
			-1.8,
			1.8,
			5.4,
			9
		]) S(a, 2, a * 1.35, 18, a * 1.3 - l * 2 + (a > 0 ? 1 : -1), 31 - Math.abs(a) * .5, 3.8, { k: (X, Y) => ((X - x + 40) % 4 < 1 ? -.2 : 0) + k(X, Y) });
		if (st === "ponytail") {
			S(0, -6, -4 + l * 2, 8, 1 + l * 4, 27, 5.4);
			S(1, -6, 6 + l * 2, 8, 4 + l * 4, 20, 3);
			p.ell(x, y - 6, 3.4, 2.4, L.ribbon || "#d8a640");
		}
		if (st === "bob") for (let i = -2; i <= 2; i++) S(i * 4, 4, i * 4.6, 11, i * 4, 16, 3.6, { tonda: 1 });
		if (st === "slick") for (let i = -1; i <= 1; i++) S(i * 5, 2, i * 5, 9, i * 4, 14, 3.4);
		if (st === "braid") treccia(p, x + l, y + 8, L);
		return;
	}
	const G = {
		spiky: [[
			[
				-3,
				-9,
				-9,
				-5,
				-9,
				5,
				3.4
			],
			[
				-1,
				-10,
				-6,
				-4,
				-5,
				1.6,
				3
			],
			[
				2,
				-10,
				-1,
				-5,
				-.4,
				2.4,
				2.8
			],
			[
				3,
				-10,
				4,
				-4,
				5,
				1.4,
				3
			],
			[
				5,
				-9,
				10,
				-4,
				9.4,
				5,
				3.2
			]
		], [
			[
				-3,
				-8,
				-7,
				0,
				-4.6,
				8,
				3.6
			],
			[
				0,
				-10,
				-3,
				-3,
				-1,
				3,
				3.2
			],
			[
				4,
				-10,
				3,
				-4,
				5,
				2.6,
				3
			],
			[
				6,
				-9,
				9,
				-5,
				9,
				2,
				2.8
			],
			[
				7,
				-8,
				12,
				-5,
				12,
				0,
				2
			]
		]],
		short: [[
			[
				-4,
				-9,
				-9.4,
				-6,
				-9.4,
				1.6,
				2.8
			],
			[
				2,
				-10,
				-5,
				-8,
				-6.4,
				-1,
				3
			],
			[
				3,
				-10,
				0,
				-6,
				1,
				-1.6,
				2.8
			],
			[
				4,
				-10,
				8,
				-7,
				6.4,
				-1,
				2.8
			],
			[
				6,
				-8,
				10,
				-5,
				9.6,
				1.6,
				2.4
			]
		], [
			[
				-3,
				-7,
				-6,
				0,
				-4.4,
				5,
				2.8
			],
			[
				2,
				-10,
				-1,
				-5,
				1,
				-1,
				3
			],
			[
				4,
				-10,
				5,
				-6,
				7,
				-.6,
				3
			],
			[
				6,
				-9,
				10,
				-7,
				10.4,
				-1,
				2.4
			]
		]],
		slick: [[
			[
				-3,
				-10,
				-10,
				-9,
				-9.8,
				1,
				2.6
			],
			[
				4,
				-10,
				10,
				-9,
				9.8,
				1,
				2.6
			],
			[
				2,
				-11,
				-3,
				-10,
				-8,
				-5.4,
				2.4
			],
			[
				2,
				-11,
				6,
				-10,
				9,
				-5.4,
				2.2
			]
		], [
			[
				6,
				-9,
				0,
				-10,
				-7,
				-2,
				3.2
			],
			[
				7,
				-8,
				2,
				-7,
				-6,
				3,
				2.8
			],
			[
				-3,
				-3,
				-9,
				2,
				-12,
				8,
				3.2
			],
			[
				-5,
				1,
				-9,
				6,
				-10,
				12,
				2.8
			]
		]],
		bob: [[
			[
				-5,
				-8,
				-12.6,
				0,
				-8.8,
				12,
				3.4
			],
			[
				5,
				-8,
				12.6,
				0,
				8.8,
				12,
				3.4
			],
			[
				-1,
				-10,
				-7,
				-6,
				-6.4,
				.6,
				3.2
			],
			[
				1,
				-10,
				-2,
				-5,
				-2,
				0,
				2.8
			],
			[
				2,
				-10,
				3,
				-5,
				2.4,
				.4,
				2.6
			],
			[
				3,
				-10,
				8,
				-6,
				6.6,
				.8,
				3
			]
		], [
			[
				-8,
				-5,
				-14,
				4,
				-9,
				13,
				4
			],
			[
				-5,
				-4,
				-9,
				5,
				-4.4,
				13,
				3.8
			],
			[
				-3,
				-6,
				-5,
				3,
				-2,
				11,
				3
			],
			[
				0,
				-10,
				-1,
				-5,
				0,
				0,
				3
			],
			[
				3,
				-10,
				4,
				-5,
				5,
				.4,
				3
			],
			[
				5,
				-10,
				9,
				-6,
				9.4,
				.6,
				2.8
			]
		]],
		long: [[
			[
				-3,
				-10,
				-12,
				-4,
				-9.6,
				16,
				3
			],
			[
				3,
				-10,
				12,
				-4,
				9.6,
				16,
				3
			],
			[
				0,
				-11,
				-5,
				-8,
				-7.4,
				.6,
				2.8
			],
			[
				0,
				-11,
				5,
				-8,
				7.4,
				.6,
				2.8
			]
		], [
			[
				-6,
				-7,
				-11,
				6,
				-7,
				20,
				4
			],
			[
				-3,
				-7,
				-6,
				5,
				-3,
				18,
				3
			],
			[
				2,
				-11,
				-2,
				-6,
				-2,
				2,
				2.8
			],
			[
				4,
				-11,
				8,
				-7,
				10.4,
				1.4,
				2.8
			]
		]],
		ponytail: [[
			[
				-3,
				-10,
				-11,
				-4,
				-9.4,
				9,
				2.4
			],
			[
				2,
				-11,
				-5,
				-8,
				-6.4,
				.6,
				3
			],
			[
				3,
				-11,
				-1,
				-6,
				-1,
				.4,
				2.6
			],
			[
				3,
				-11,
				8,
				-7,
				7,
				.8,
				2.8
			],
			[
				5,
				-9,
				11,
				-4,
				9.6,
				6,
				2.2
			]
		], [
			[
				-2,
				-7,
				-5,
				2,
				-3,
				10,
				2
			],
			[
				2,
				-11,
				-1,
				-5,
				1,
				.4,
				3
			],
			[
				4,
				-11,
				5,
				-5,
				6,
				.8,
				2.8
			],
			[
				6,
				-10,
				10,
				-6,
				10.4,
				3,
				2.4
			]
		]],
		bun: [[
			[
				-3,
				-10,
				-11,
				-6,
				-9.4,
				7,
				2.2
			],
			[
				3,
				-10,
				11,
				-6,
				9.4,
				7,
				2.2
			],
			[
				1,
				-11,
				-4,
				-8,
				-7,
				-1,
				3
			],
			[
				1,
				-11,
				5,
				-9,
				7,
				-1,
				2.8
			]
		], [
			[
				-2,
				-7,
				-5,
				2,
				-3,
				9,
				1.8
			],
			[
				3,
				-11,
				-2,
				-7,
				-3,
				-1,
				3
			],
			[
				4,
				-11,
				8,
				-8,
				9.4,
				1,
				2.8
			]
		]],
		braid: [[
			[
				-3,
				-10,
				-11.6,
				-4,
				-9.4,
				9,
				2.8
			],
			[
				4,
				-10,
				11.6,
				-4,
				9.6,
				7,
				2.6
			],
			[
				0,
				-11,
				-6,
				-7,
				-6,
				.6,
				3
			],
			[
				2,
				-11,
				-1,
				-6,
				-1.4,
				0,
				2.6
			],
			[
				3,
				-11,
				7,
				-7,
				6.4,
				.6,
				2.8
			]
		], [
			[
				-6,
				-6,
				-10,
				2,
				-6,
				9,
				3.4
			],
			[
				-2,
				-7,
				-5,
				1,
				-3,
				9,
				2.6
			],
			[
				2,
				-11,
				-1,
				-5,
				0,
				.6,
				3
			],
			[
				4,
				-11,
				5,
				-5,
				6,
				.8,
				2.8
			],
			[
				6,
				-10,
				10,
				-6,
				10,
				2,
				2.4
			]
		]]
	};
	G.longwild = [[...G.long[0].slice(0, 2), ...G.spiky[0]], [...G.long[1].slice(0, 2), ...G.spiky[1]]];
	if (side && [
		"short",
		"slick",
		"bun",
		"ponytail"
	].includes(st)) {
		p.ell(x - 3.4, y + 4, 1.9, 2.8, L.skin, { b: -.05 });
		p.dots([[x - 4, y + 4], [x - 3, y + 5]], T(L.skin, 1));
	}
	for (const q of (G[st] || G.short)[n]) S(...q);
	if (st === "ponytail") p.ell(x + (side ? -9 : 9), y - 9, 2.4, 2.8, L.ribbon || "#d8a640");
	if (st === "braid") treccia(p, x + (side ? -7 - m : 9.6 + l * .6), y + 9, L);
}
var giuFronte = (d) => d === "down", orloDi = (L) => L.trim || "#d8a640";
function treccia(p, x, y, L) {
	const h = L.hair;
	for (let i = 0; i < 6; i++) {
		const s = i % 2 ? 1 : -1, Y = y + i * 3.7, r = 3.1 - i * .2;
		p.ell(x + s * .9, Y, r, 2.6, h);
		p.dot(x + s * .9 - 1, Y - 1, T(h, 4));
	}
	p.ell(x, y + 22, 2, 1.4, L.ribbon || "#c23b4a");
	ciocca(p, x, y + 22.6, x + 1, y + 25, x, y + 28, 2, h);
}
function cappuccio(p, x, y, dir, L, S) {
	const c = L.hood || L.hair, side = dir === "side", up = dir === "up";
	p.shape(x - 16, y - 18, x + 15, y + 17, c, (X, Y) => {
		const d = Y - y, a = X - x + (side && d < -4 ? 1 + (-4 - d) * .3 : 0), w = 13 * Math.max(0, 1 - Math.abs((d + 1) / (d < 0 ? 15 : 17)) ** 2.3) ** .5;
		if (Math.abs(a) > w) return null;
		if (!up) {
			const q = (X - x - (side ? 3.6 : 0)) / (side ? 8.6 : 9), v = (d - 2) / 10.4;
			if (q * q + v * v < 1) return null;
		}
		return [a / 14, d / 19];
	}, { k: (X, Y) => up && Math.abs(X - x) < .8 ? -.3 : Math.floor(Math.hypot(X - x, (Y - y) * .9)) % 6 === 0 ? -.16 : 0 });
	if (!up) {
		if (!L.nohair) {
			S(-3 + (side ? 3 : 0), -8, -8 + (side ? 4 : 0), -4, -6 + (side ? 4 : 0), 2, 2.6);
			S(1 + (side ? 3 : 0), -8, side ? 3 : 0, -4, 1 + (side ? 3 : 0), .6, 2.4);
			S(4 + (side ? 2 : 0), -8, 9 + (side ? 1 : 0), -4, 7 + (side ? 2 : 0), 2, 2.4);
		}
		if (orloDi(L) && L.trim && !L.mask) for (let i = -8; i <= 8; i++) p.dot(x + i + (side ? 3.6 : 0), y + 2 - Math.sqrt(1 - (i / 9.4) ** 2) * 11.4, T(L.trim, 2));
	}
}
function elmo(p, x, y, dir, L) {
	const c = L.helm || "#8a94a8", r = ramp(c), side = dir === "side", up = dir === "up", pl = L.plume || "#b8323e";
	if (side) for (const [a, b, d, e, f, g, w] of [
		[
			4,
			-14,
			-4,
			-22,
			-14,
			-16,
			3.4
		],
		[
			0,
			-14,
			-10,
			-20,
			-19,
			-9,
			3.6
		],
		[
			-6,
			-13,
			-15,
			-14,
			-20,
			-1,
			3.2
		]
	]) ciocca(p, x + a, y + b, x + d, y + e, x + f, y + g, w, pl);
	else if (!up) for (const s of [
		-1,
		0,
		1
	]) ciocca(p, x, y - 12, x + s * 3, y - 20, x + s * 5, y - 21 + Math.abs(s) * 4, 2.6, pl);
	p.shape(x - 13, y - 15, x + 13, y + 13, c, (X, Y) => {
		const a = X - x + (side ? .6 : 0), d = Y - y, w = 12 * Math.max(0, 1 - Math.abs((d + .4) / (d < 0 ? 14 : 19)) ** 2.4) ** .46;
		if (Math.abs(a) > w || d > (up ? 9 : 11)) return null;
		if (!up) {
			if (side ? a > 1.4 && d > -2 : Math.abs(a) < 7.6 && d > -2) return null;
		}
		return [a / 13.4, d / 16];
	});
	if (!up) {
		const i0 = side ? 1 : -8, i1 = side ? 12 : 8;
		for (let i = i0; i <= i1; i++) {
			p.dot(x + i, y - 4, r[4]);
			p.dot(x + i, y - 3, r[2]);
			p.dot(x + i, y - 2, r[0]);
		}
		if (!side) for (let j = -2; j < 5; j++) p.dots([[x - 1, y + j], [x, y + j]], r[j < 0 ? 4 : 3]);
		else {
			p.ell(x - 2, y + 3, 2, 2, c, { b: .15 });
			linea(p, x - 3, y + 11, x + 3, y + 7, r[1]);
		}
		linea(p, x - (side ? 8 : 0), y - (side ? 11 : 13), x + (side ? 6 : 0), y - (side ? 11.6 : 5), r[4]);
	} else {
		for (let i = -11; i <= 11; i++) p.dot(x + i, y + 6, r[1]);
		ciocca(p, x, y - 14, x + 1, y - 2, x, y + 8, 3.4, pl);
	}
}
function ornamenti(p, x, y, dir, L) {
	const side = dir === "side", up = dir === "up", f = side ? 3 : 0;
	if (L.goggles) {
		p.rect(x - 11.6, y - 7, 23, 3, "#4a3328", { bulge: .7 });
		if (!up) for (const [X, w] of side ? [[x + 3, 4.4], [x + 10, 3]] : [[x - 5.4, 4.6], [x + 5.4, 4.6]]) {
			p.ell(X, y - 6.6, w, 4, "#c08a3a");
			p.ell(X, y - 6.6, w - 1.4, 2.7, "#7fe6d8", { em: .3 });
			p.dots([[X - 1, y - 8], [X, y - 8]], "#ffffff");
		}
	}
	if (L.glasses && !up) {
		const g = "#d8a640";
		for (const [X, w] of side ? [[x + .6, 3.4], [x + 8.4, 2.6]] : [[x - 5, 3.6], [x + 5, 3.6]]) for (let i = 0; i < 26; i++) {
			const a = i / 26 * 6.283;
			p.dot(X + Math.cos(a) * w, y + 5 + Math.sin(a) * 3.8, g);
		}
		if (side) linea(p, x - 3, y + 4, x - 7, y + 3, g);
		else p.dots([[x - 1, y + 4], [x, y + 4]], g);
	}
	if (L.gem && !up) {
		linea(p, x - (side ? 7 : 9), y - 4, x + (side ? 10 : 9), y - 4, "#d8a640");
		p.ell(x + f + (side ? 2 : 0), y - 3, 1.7, 2.2, L.gem, { em: 1 });
	}
	if (L.hat === "paglia") {
		p.ell(x, y - 7, 20, 5, "#d9b765", { k: (X, Y) => Math.floor(Math.hypot((X - x) * .28, Y - y + 7) * 2.4) % 2 ? -.12 : 0 });
		p.shape(x - 11, y - 19, x + 11, y - 6, "#e2c274", (X, Y) => {
			const a = (X - x) / 10.4, b = (Y - y + 7) / 11;
			return b < 0 && a * a + Math.abs(b) ** 2.6 < 1 ? [a * .8, b * .7] : null;
		}, { k: (X, Y) => Math.floor(Y) % 2 ? -.08 : 0 });
		p.rect(x - 10, y - 11, 20, 3, L.hatc || "#a8443a", { bulge: .7 });
	}
	if (L.hat === "cuoco") {
		p.rect(x - 9.6, y - 16, 19, 9, "#eee8dc", {
			bulge: .7,
			k: pieghe(x, 4, .16)
		});
		for (const [a, b, r] of [
			[
				-6,
				-20,
				6
			],
			[
				6,
				-20,
				6
			],
			[
				0,
				-22,
				7
			]
		]) p.ell(x + a, y + b, r, 5, "#f7f2e8");
	}
	if (L.hat === "basco") {
		p.shape(x - 19, y - 20, x + 17, y - 3, L.hatc, (X, Y) => {
			const a = (X - x + 2.4) / 15, b = (Y - y + 10.4 - (X - x) * .14) / 6.6;
			return a * a + b * b <= 1 ? [a * .8, b * .8] : null;
		});
		p.cap(x - 3, y - 16.4, x - 4, y - 19, 1, L.hatc);
		if (!up) p.ell(x + 8, y - 7.6, 1.9, 1.9, "#f0c860");
	}
	if (L.hat === "ufficiale") {
		const c = L.hatc || "#2c3350";
		p.poly([
			[x - 14, y - 15],
			[x - 4, y - 20],
			[x + 9, y - 19],
			[x + 15, y - 13],
			[x + 11, y - 9],
			[x - 11, y - 9]
		], c, {
			bulge: .6,
			ny: -.2
		});
		p.rect(x - 11.4, y - 10, 22.8, 4, "#1c2036", { bulge: .7 });
		if (!up) {
			p.poly(side ? [
				[x + 2, y - 6.4],
				[x + 11, y - 6.4],
				[x + 17, y - 3],
				[x + 8, y - 4]
			] : [
				[x - 9, y - 6.4],
				[x + 9, y - 6.4],
				[x + 6, y - 3],
				[x - 6, y - 3]
			], "#14182a", {
				bulge: .5,
				b: .1
			});
			p.ell(x + (side ? 7 : 0), y - 12.6, 2.4, 2.6, "#f0c860");
		}
		linea(p, x - 11, y - 10, x + 11, y - 10, "#d8a640");
	}
	if (L.hat === "fascia") {
		const c = L.hatc || "#c23b4a";
		p.rect(x - 11.6, y - 7, 23, 3.6, c, { bulge: .7 });
		{
			const s = side ? -10 : up ? -3 : 0;
			if (side || up) {
				ciocca(p, x + s, y - 5, x + s - 6, y - 4, x + s - 9, y + 4, 2, c);
				ciocca(p, x + s, y - 5, x + s - 4, y, x + s - 4, y + 8, 1.8, c);
			}
		}
	}
	if (L.mask && !up) {
		p.shape(x - 11, y - 9, x + 13, y + 14, L.mask, (X, Y) => {
			const a = X - x - (side ? 2.4 : 0), d = Y - y - 2, w = d < 0 ? 9 * Math.sqrt(Math.max(0, 1 - (d / 10) ** 2)) : 9 - (d / 10.6) ** 2 * 6;
			return Math.abs(a) < w && d < 10.6 ? [a / 14, d / 16] : null;
		});
		for (const [X, w] of side ? [[x - 1, 3], [x + 6, 2]] : [[x - 6, 3], [x + 3, 3]]) {
			linea(p, X, y + 4, X + w, y + 4, "#1a1420");
			linea(p, X, y + 5, X + w - 1, y + 5, "#1a1420");
		}
		linea(p, x + f - 1, y + 10, x + f + 2, y + 10, T(L.mask, 0));
		if (L.becco) side ? ciocca(p, x + 9, y + 5, x + 20, y + 5, x + 21, y + 14, 4, L.becco) : ciocca(p, x, y + 5, x, y + 12, x, y + 17, 3.4, L.becco);
	}
}
function robot(p, x, y, dir, L, spento) {
	const c = L.hair, side = dir === "side", up = dir === "up";
	p.rect(x - 4, y + 6, 8, 8, "#4a4a58", {
		bulge: .8,
		k: (X, Y) => Math.floor(Y) % 3 ? 0 : -.3
	});
	p.shape(x - 15, y - 13, x + 15, y + 9, c, (X, Y) => {
		const a = Math.abs(X - x) / 14, b = Math.abs(Y - y + 2) / 10.4;
		return a ** 4 + b ** 4 <= 1 ? [(X - x) / 17, (Y - y + 2) / 14] : null;
	});
	p.ell(x - (side ? 5 : 14), y - 1, side ? 3.6 : 2, 4, "#8a6440");
	if (!side) p.ell(x + 14, y - 1, 2, 4, "#8a6440");
	p.cap(x, y - 12, x, y - 18, 1.1, "#7a7f90");
	p.ell(x, y - 20, 2.8, 2.8, spento ? "#6a5a4a" : "#ffb347", { em: spento ? 0 : 1 });
	if (!up) {
		const X = side ? x + 1 : x - 10;
		p.rect(X, y - 6, side ? 13 : 20, 9, "#23232f", { bulge: .4 });
		const e = "#7df5e6";
		for (const q of spento ? [] : side ? [2, 8] : [3, 13]) {
			p.rect(X + q, y - 4, 4, 5, e, { em: 1 });
			p.dot(X + q, y - 4, "#ffffff", 1);
		}
		linea(p, x + (side ? 4 : -2), y + 5.6, x + (side ? 8 : 2), y + 5.6, T(c, 0));
	}
	p.dots([
		[x - 11, y - 9],
		[x + 10, y - 9],
		[x - 11, y + 5],
		[x + 10, y + 5]
	], "#f0d8a0");
	linea(p, x - 8, y - 11, x + 3, y - 11, T(c, 4));
}
var PASSI = [
	{},
	{
		l: 1,
		b: 1
	},
	{
		l: -1,
		b: 1
	}
];
var POSE = {
	idle: {
		act: "front",
		w: -.9,
		arms: [[4, 5], [6, 4]],
		lean: .5,
		l: .5
	},
	idle2: {
		act: "front",
		w: -.8,
		arms: [[4, 6], [6, 5]],
		lean: .5,
		l: .5,
		b: -.6
	},
	wind: {
		act: "back",
		w: -2.4,
		arms: [[-6, -4], [3, 5]],
		lean: -2,
		l: .7
	},
	hit: {
		act: "front",
		w: .35,
		arms: [[8, 3], [-3, 6]],
		lean: 3,
		l: 1
	},
	cast: {
		arms: [[8, -3], [8, -.5]],
		eyes: "closed",
		b: 1
	},
	hurt: {
		arms: [[-3, 5], [-1, 7]],
		lean: -3,
		l: .5,
		eyes: "closed"
	}
};
function animeFrame(L, n) {
	if (n === "spento") return disegnaAnime(L, "down", {
		siede: 1,
		spento: 1
	});
	if (n === "panca" || n === "pancac") return disegnaAnime(L, "down", {
		siede: 1,
		panca: 1,
		eyes: n === "pancac" ? "closed" : void 0
	});
	if (n === "sit" || n === "sitc") return disegnaAnime(L, "down", {
		siede: 1,
		eyes: n === "sitc" ? "closed" : void 0
	});
	if (POSE[n]) return disegnaAnime(L, "side", POSE[n]);
	const d = n.slice(0, -1), i = +n.slice(-1);
	return disegnaAnime(L, d, i === 3 ? { eyes: "closed" } : PASSI[i]);
}
export { ANIME_AX, ANIME_AY, H2, animeFrame };
