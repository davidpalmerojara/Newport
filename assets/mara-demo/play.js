import { $n as e, A as t, Cr as n, Ft as r, Gn as i, H as a, Hn as o, Ht as s, I as c, It as l, J as u, K as d, Lt as f, Mt as p, Nt as m, P as h, Pn as g, Pt as _, Qn as v, R as y, S as b, Tt as x, U as S, Un as C, V as w, Vn as T, W as E, Wn as D, Xn as O, Yn as k, Yt as A, _ as j, ar as M, br as ee, bt as N, c as P, ct as te, d as ne, er as re, f as ie, g as F, gt as I, ir as ae, it as L, j as oe, k as se, kn as ce, l as le, lr as ue, lt as de, m as fe, nr as pe, or as me, p as he, q as ge, rr as _e, s as R, t as z, tt as ve, v as ye, vr as be, vt as xe, xt as Se, yr as B, yt as V, zn as Ce, zt as we } from "./chunks/palette.js";
import { n as Te, r as Ee, t as De } from "./chunks/three.module.js";
import { n as Oe, r as ke, t as H } from "./chunks/tilemap.js";
import { i as Ae, o as je, r as Me, s as Ne, t as Pe } from "./chunks/GLTFLoader.js";
import { a as Fe, i as Ie, n as Le, o as U, r as Re, s as ze, t as Be } from "./chunks/materials.js";
import { a as Ve, l as He, o as Ue, r as We, t as Ge } from "./chunks/fogJungle.js";
import { a as Ke, c as qe, d as Je, i as Ye, l as Xe, n as W, o as Ze, r as Qe, s as $e, t as et, u as tt } from "./chunks/liana.js";
//#region .research/plataformgame/src/game/events.js
var nt = class {
	constructor() {
		this.map = /* @__PURE__ */ new Map();
	}
	on(e, t) {
		return this.map.has(e) || this.map.set(e, /* @__PURE__ */ new Set()), this.map.get(e).add(t), () => this.map.get(e)?.delete(t);
	}
	emit(e, t) {
		let n = this.map.get(e);
		if (n) for (let e of [...n]) e(t);
		let r = this.map.get("*");
		if (r) for (let n of [...r]) n({
			name: e,
			payload: t
		});
	}
	clear() {
		this.map.clear();
	}
}, G = {
	JUMP: "jump",
	LAND: "land",
	SKID: "skid",
	STEP: "step",
	WALL_SLIDE: "wallSlide",
	GROUND_POUND: "groundPound",
	GLIDE: "glide",
	LIANA: "liana",
	SLAB: "slab",
	RAFT: "raft",
	SEAL: "seal",
	BOSS: "boss",
	COIN: "coin",
	GEM: "gem",
	BLOCK_HIT: "blockHit",
	BLOCK_BREAK: "blockBreak",
	STOMP: "stomp",
	ENEMY_DEFEAT: "enemyDefeat",
	POWERUP_SPAWN: "powerupSpawn",
	POWERUP: "powerup",
	HURT: "hurt",
	DIE: "die",
	DOOM: "doom",
	RESPAWN: "respawn",
	CHECKPOINT: "checkpoint",
	ENEMY_ALERT: "enemyAlert",
	RESCUE: "rescue",
	HEARTS: "hearts",
	HELP_OFFER: "helpOffer",
	DIFFICULTY: "difficulty",
	SPRING: "spring",
	GOAL: "goal",
	LEVEL_START: "levelStart",
	LEVEL_CLEAR: "levelClear",
	SCORE: "score",
	LIFE: "life",
	TIME_WARN: "timeWarn",
	PAUSE: "pause",
	UI_MOVE: "uiMove",
	UI_CONFIRM: "uiConfirm",
	UI_BACK: "uiBack",
	SHAKE: "shake",
	HITSTOP: "hitstop"
}, rt = (e) => new F(e);
function it(e, t) {
	let n = Math.sin(e * 127.1 + t * 311.7) * 43758.5453;
	return n - Math.floor(n);
}
function at(e, t) {
	let n = Math.floor(e), r = Math.floor(t), i = e - n, a = t - r, o = i * i * (3 - 2 * i), s = a * a * (3 - 2 * a), c = it(n, r), l = it(n + 1, r), u = it(n, r + 1), d = it(n + 1, r + 1);
	return c + (l - c) * o + (u - c) * s + (c - l - u + d) * o * s;
}
var ot, st, ct = "\nvarying vec3 vWPos; varying vec3 vWNrm; varying float vTopDist; varying float vMossK;", lt = "\nfloat h21(vec2 p){ p = fract(p*vec2(123.34, 456.21)); p += dot(p, p+45.32); return fract(p.x*p.y); }\nfloat vn(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.0-2.0*f);\n  return mix(mix(h21(i),h21(i+vec2(1,0)),f.x), mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x), f.y); }";
function ut(e, t, n, r, i = "") {
	let a = e.onBeforeCompile;
	return e.onBeforeCompile = (t) => {
		a(t), Object.assign(t.uniforms, e.userData.extraUniforms || {}), t.vertexShader = t.vertexShader.replace("#include <common>", "#include <common>" + ct + "\nattribute float topDist;" + (e.userData.mossK ? "\nattribute float mossK;" : "")).replace("#include <begin_vertex>", `#include <begin_vertex>
  vWPos = (modelMatrix * vec4(transformed, 1.0)).xyz; vWNrm = normalize(mat3(modelMatrix) * objectNormal); vTopDist = topDist;
  vMossK = ${e.userData.mossK ? "mossK" : "1.0"};`), t.fragmentShader = t.fragmentShader.replace("#include <common>", "#include <common>" + ct + lt + n).replace("#include <color_fragment>", "#include <color_fragment>\n" + r).replace("#include <normal_fragment_maps>", "#include <normal_fragment_maps>\n" + (Ie.low ? "" : i));
	}, e.customProgramCacheKey = () => Ie.low ? t + "-lite" : t, e;
}
var dt = "\nfloat fretSeg(vec2 p, vec2 a, vec2 b) { vec2 pa = p - a, ba = b - a; float h = clamp(dot(pa, ba) / dot(ba, ba), 0.0, 1.0); return length(pa - ba * h); }\nuniform vec3 uStoneA; uniform vec3 uStoneB; uniform vec3 uStoneC; uniform vec3 uStoneDark;\nuniform vec3 uMoss; uniform vec3 uMossLime; uniform vec3 uGlyph; uniform vec3 uEarth;\n// returns: x = edge distance, y = block hash, z = glyph mask ; out local uv of block\nvec3 masonry(vec3 wp, vec3 wn, out vec2 luv, out vec2 bsize, out vec2 bid) {\n  float useSide = step(0.7, abs(wn.x));\n  float u = mix(wp.x, -wp.z * sign(wn.x), useSide);\n  float rowH = 0.78;\n  float row = floor(wp.y / rowH);\n  float bw = 1.25 + h21(vec2(row, 7.7)) * 0.9;\n  float off = h21(vec2(row, 3.1)) * 2.0;\n  float bx = (u + off) / bw;\n  float col = floor(bx);\n  // occasional tall/split blocks: vary width per block\n  luv = vec2(fract(bx) * bw, fract(wp.y / rowH) * rowH);\n  bsize = vec2(bw, rowH);\n  bid = vec2(col, row);\n  float e = min(min(luv.x, bw - luv.x), min(luv.y, rowH - luv.y));\n  float bh = h21(bid + 0.37);\n  // carved step-fret spiral (xicalcoliuhqui) on ~7% of side-face blocks, randomly mirrored: reads as an ancient\n  // glyph, not a UI reticle (the old ring + cross looked like a crosshair: QA P2-3)\n  vec2 c = (luv - bsize * 0.5) / rowH;\n  c.x *= h21(bid + 2.7) > 0.5 ? 1.0 : -1.0;\n  float d = fretSeg(c, vec2(-0.30, -0.24), vec2(0.30, -0.24));\n  d = min(d, fretSeg(c, vec2(0.30, -0.24), vec2(0.30, 0.24)));\n  d = min(d, fretSeg(c, vec2(0.30, 0.24), vec2(-0.12, 0.24)));\n  d = min(d, fretSeg(c, vec2(-0.12, 0.24), vec2(-0.12, -0.05)));\n  d = min(d, fretSeg(c, vec2(-0.12, -0.05), vec2(0.13, -0.05)));\n  d = min(d, fretSeg(c, vec2(0.13, -0.05), vec2(0.13, 0.08)));\n  d = min(d, fretSeg(c, vec2(-0.30, -0.24), vec2(-0.30, -0.11)));      // stepped tail\n  d = min(d, fretSeg(c, vec2(-0.30, -0.11), vec2(-0.43, -0.11)));\n  d = min(d, fretSeg(c, vec2(-0.43, -0.11), vec2(-0.43, 0.02)));\n  d = min(d, fretSeg(c, vec2(-0.43, 0.02), vec2(-0.56, 0.02)));\n  float glyph = step(0.93, bh) * smoothstep(0.042, 0.022, d) * step(0.7, bsize.x / rowH);\n  return vec3(e, bh, glyph);\n}";
function ft() {
	return ot || (ot = U({
		vertexColors: !0,
		rim: .4,
		sheen: .12
	}), ot.userData.mossK = !0, ot.userData.extraUniforms = {
		uStoneA: { value: rt(z.stoneLight) },
		uStoneB: { value: rt(z.stoneMid) },
		uStoneC: { value: rt(z.stoneTeal) },
		uStoneDark: { value: rt(z.stoneShadow) },
		uMoss: { value: rt(z.mossJade) },
		uMossLime: { value: rt(z.grassMid) },
		uGlyph: { value: rt(z.glyphGlow) },
		uEarth: { value: rt(z.earth) }
	}, ut(ot, "rock-masonry-v3", dt, "\n{\n  vec2 luv, bsize, bid;\n  vec3 m = masonry(vWPos, vWNrm, luv, bsize, bid);\n  float e = m.x, bh = m.y, glyph = m.z;\n  float topFace = step(0.7, vWNrm.y);\n  vec3 stone = mix(uStoneA, uStoneB, smoothstep(0.25, 0.75, bh));\n  stone = mix(stone, uStoneC, step(0.84, h21(bid + 5.1)) * 0.5);   // few, faint teal blocks: the faces stay warm limestone\n  // per-block tonal jitter + weathering speckle\n  stone *= 0.93 + h21(bid + 1.9) * 0.14;\n  stone *= 0.94 + vn(vWPos.xy * 6.0 + vWPos.z) * 0.1;\n  // chipped corners / cracks\n  float crack = smoothstep(0.03, 0.0, abs(vn(vec2(luv.x * 2.3 + bid.x * 5.0, luv.y * 6.0 + bid.y)) - 0.5)) * step(0.55, h21(bid + 9.3));\n  stone *= 1.0 - crack * 0.25;\n  // mortar grooves (dark, slightly green)\n  float mortar = smoothstep(0.075, 0.035, e);\n  stone = mix(stone, uStoneDark * 0.9, mortar * (1.0 - topFace));\n  // edge wear: darker grime toward block borders\n  stone *= 1.0 - smoothstep(0.25, 0.05, e) * 0.18;\n  // carved glyph: dark groove with a faint jade inner light (side faces only)\n  glyph *= 1.0 - topFace;\n  stone = mix(stone, uStoneDark, glyph * 0.6);\n  // moss: drips from the cap over the TOP of each face only (≈ the top 25%: 0.5–1.6 tiles); below it the masonry\n  // stays warm limestone so the gameplay plane separates from the green jungle behind it (QA P1-5)\n  float streak = vn(vec2(vWPos.x * 2.2 + vWPos.z, 0.5)) * 0.9 + vn(vec2(vWPos.x * 7.0, vWPos.y * 0.6)) * 0.35;\n  float reach = (0.5 + streak * 0.9) * vMossK;                                        // mossK: 1 capped ground, <1 carved stone\n  float moss = smoothstep(reach, reach * 0.3, vTopDist);\n  float band = 1.0 - smoothstep(1.1 * vMossK, 1.9 * vMossK, vTopDist);                // lichen/joint moss: top band\n  moss = max(moss, smoothstep(0.64, 0.8, vn(vWPos.xy * 1.1 + 4.0)) * 0.55 * band);   // lichen patches\n  moss = max(moss, mortar * smoothstep(0.45, 0.7, vn(vWPos.xy * 3.0)) * 0.7 * band);   // moss in the joints\n  moss *= (1.0 - mortar * 0.5);\n  vec3 mossC = mix(uMoss, uMossLime, vn(vWPos.xy * 3.0));\n  stone = mix(stone, mossC, clamp(moss, 0.0, 1.0) * 0.9);\n  // contact shadow right under the grass lip: a dark line that makes every platform edge a hard shape\n  stone *= mix(1.0, mix(0.38, 1.0, smoothstep(0.03, 0.42, vTopDist)), 1.0 - topFace);\n  // wet dark band + earth near the water / bottom\n  stone = mix(stone, uEarth, smoothstep(3.0, 6.5, vTopDist) * 0.55);\n  diffuseColor.rgb *= stone;\n  totalEmissiveRadiance += uGlyph * glyph * 0.14 * (1.0 - moss);\n}", "\n{\n  vec2 luv, bsize, bid;\n  vec3 m = masonry(vWPos, vWNrm, luv, bsize, bid);\n  float e = m.x;\n  float bev = smoothstep(0.2, 0.04, e) * (1.0 - step(0.7, vWNrm.y));\n  // direction from block center toward nearest edge in block-plane coords\n  vec2 d = luv - bsize * 0.5;\n  vec2 nd = vec2(0.0);\n  float ex = min(luv.x, bsize.x - luv.x), ey = min(luv.y, bsize.y - luv.y);\n  if (ex < ey) nd.x = sign(d.x); else nd.y = sign(d.y);\n  float useSide = step(0.7, abs(vWNrm.x));\n  vec3 uAxis = mix(vec3(1.0, 0.0, 0.0), vec3(0.0, 0.0, -sign(vWNrm.x)), useSide);\n  vec3 nW = normalize(vWNrm + (uAxis * nd.x + vec3(0.0, 1.0, 0.0) * nd.y) * bev * 0.9 + (h21(bid) - 0.5) * 0.15 * vec3(uAxis.x, 0.3, uAxis.z));\n  normal = normalize((viewMatrix * vec4(nW, 0.0)).xyz);\n}"), st = U({
		vertexColors: !0,
		rim: .6,
		sheen: .1,
		spec: .04
	}), st.userData.extraUniforms = {
		uLime: { value: rt(z.grassTip) },
		uDeep: { value: rt(z.grassDeep) },
		uJade: { value: rt(z.mossJade) }
	}, ut(st, "grass-top-v3", "uniform vec3 uLime; uniform vec3 uDeep; uniform vec3 uJade;", "\n{\n  float up = smoothstep(0.6, 0.95, vWNrm.y);\n  vec2 q = vWPos.xz;\n  float n = vn(q * 0.55) * 0.6 + vn(q * 1.7) * 0.4;\n  float blot = smoothstep(0.55, 0.78, n);\n  float dash = smoothstep(0.74, 0.9, vn(q * vec2(9.0, 5.0)));\n  vec3 g = diffuseColor.rgb;\n  g = mix(g, uLime, blot * 0.28 * up);\n  g = mix(g, uDeep, dash * 0.3 * up);\n  g = mix(g, uJade, smoothstep(0.5, 0.8, vn(q * 0.3 + 7.0)) * 0.3 * up);\n  diffuseColor.rgb = g;\n}")), {
		rock: ot,
		grass: st
	};
}
var pt = 1.72, mt = Math.fround, ht = (e) => mt(e - Math.floor(e));
function gt(e, t) {
	let n = ht(mt(e * mt(.1031))), r = ht(mt(t * mt(.1031))), i = n, a = mt(mt(n * mt(r + mt(33.33))) + mt(r * mt(i + mt(33.33))) + mt(i * mt(n + mt(33.33))));
	return n = mt(n + a), r = mt(r + a), i = mt(i + a), ht(mt(mt(n + r) * i));
}
function _t(e, t) {
	let n = pt, r = 2.05, i = Math.floor(t / n), a = i * n, o = gt(i, 3.7) * 9, s = e + o, c = Math.floor(s / r), l = c * r + (gt(c, i) - .5) * r * .5, u = (c + 1) * r + (gt(c + 1, i) - .5) * r * .5, d = c;
	s < l ? (u = l, d = c - 1, l = d * r + (gt(d, i) - .5) * r * .5) : s > u && (l = u, d = c + 1, u = (d + 1) * r + (gt(d + 1, i) - .5) * r * .5);
	let f = l, p = u, m = a, h = a + n, g = 0, _ = null;
	if (gt(d * 1.7 + .3, i * 2.3 + 5.1) < .16 && p - f < 2.4) g = 1;
	else {
		_ = a + n * (.4 + gt(i, 8.1) * .2) + (gt(d, i + .5) - .5) * .12;
		let e = +(t >= _);
		if (e ? m = _ : h = _, gt(d * 3.1 + e, i * 1.3 + 2) < .38 && p - f > 1.5) {
			let t = f + (p - f) * (.35 + gt(d + e * 7, i + 4) * .3);
			s < t ? p = t : f = t;
		}
	}
	let v = Math.floor((f + p) * 3), y = Math.floor((m + h) * 3);
	return {
		x0: f - o,
		x1: p - o,
		y0: m,
		y1: h,
		kind: g,
		split: _,
		bh: gt(v + .37, y + .37),
		bh2: gt(v + 5.9, y + 5.9)
	};
}
var vt = (e) => e.bh > .57 && e.bh < .85, yt = (e, t, n) => -t * n + e * .37 + 11;
function bt(e, t, n) {
	let r = [], i = [], a = (e, t, n, a) => {
		let o = r.length / 3;
		for (let i = 0; i < t.length; i++) for (let a = 0; a < e.length; a++) r.push(...n(e[a], t[i]));
		let s = e.length;
		for (let e = 0; e + 1 < t.length; e++) for (let t = 0; t + 1 < s; t++) {
			let n = o + e * s + t, r = n + 1, c = n + s, l = c + 1;
			a ? i.push(n, c, r, r, c, l) : i.push(n, r, c, r, l, c);
		}
	}, o = e[0], s = e[e.length - 1], l = t[0], u = t[t.length - 1], d = n[0], f = n[n.length - 1];
	a(e, t, (e, t) => [
		e,
		t,
		f
	], !1), a([o, s], [l, u], (e, t) => [
		e,
		t,
		d
	], !0), a(n, t, (e, t) => [
		s,
		t,
		e
	], !0), a(n, t, (e, t) => [
		o,
		t,
		e
	], !1), a(e, n, (e, t) => [
		e,
		u,
		t
	], !0), a([o, s], [d, f], (e, t) => [
		e,
		l,
		t
	], !1);
	let p = new le();
	return p.setAttribute("position", new c(r, 3)), p.setIndex(i), p;
}
function xt(e, t, n, r) {
	let i = [e], a = e + n, o = t - n;
	if (o - a > .02) {
		i.push(a);
		let e = Math.max(1, Math.round((o - a) / r));
		for (let t = 1; t < e; t++) i.push(a + (o - a) * t / e);
		i.push(o);
	}
	return i.push(t), i;
}
function St(e) {
	let t = e.cap !== !1, n = t ? e.yTop - .12 : e.yTop, r = e.seed ?? 0, i = [e.yBottom], a = t ? .6 : .3, o = e.x1 - e.x0 <= 4.5 && e.yTop - e.yBottom >= 5;
	if (o) {
		let t = [];
		for (let r = Math.ceil(e.yBottom / pt + 1e-6) - 1; r * pt < n; r++) {
			let n = r * pt;
			n > e.yBottom && t.push(n);
			let i = !0, a = 0, o = 0, s = (e) => {
				let t = _t(e, n + .86);
				t.kind ? i = !1 : (a += t.split, o++);
			};
			for (let t = e.x0 + .05; t < e.x1; t += .2) s(t);
			for (let t = e.z0 + .05; t < e.z1; t += .25) s(yt(e.x0, t, -1)), s(yt(e.x1, t, 1));
			if (i && o) {
				let n = a / o;
				n > e.yBottom && t.push(n);
			}
		}
		t.sort((e, t) => e - t);
		let o = e.yBottom, s = 0;
		for (;;) {
			let c = o + (e.yBottom, 1.2), l = t.filter((e) => e >= c && e <= o + 3.5 && n - e >= a), u = l.length ? l[Math.floor(it(r * 1.31 + s++ * .77, e.x0 * .19 + 3.3) * l.length)] : t.find((e) => e >= c && n - e >= a);
			if (u === void 0) break;
			i.push(u), o = u;
		}
	} else for (let t = Math.ceil(e.yBottom / pt + 1e-6); t * pt < n - 1e-6; t++) {
		let e = t * pt;
		e - i[i.length - 1] < (i.length === 1 ? .8 : .3) || n - e < a || i.push(e);
	}
	i.push(n);
	let s = e.x1 - e.x0 < 2.5, c = [];
	for (let n = 0; n + 1 < i.length; n++) {
		let a = i[n], l = i[n + 1], u = n + 2 === i.length, d = Math.round(a / pt * 8), f = it(d * 1.37 + r * .71, e.x0 * .13 + 2.1), p = it(d * 2.11 + r, e.x1 * .17 + 5.3), m = it(d * .73 + r * 1.9, e.x0 * .29 + 8.7), h = it(d * 3.3 + r * .3, 11.1), g = o ? .5 : 1;
		c.push({
			y0: a,
			y1: l,
			top: u,
			dz: u && t ? h * .03 : (h - .5) * .04,
			dxL: (s ? .35 : g) * (f * .13 - .02),
			dxR: (s ? .35 : g) * (p * .13 - .02),
			c: Math.min((.07 + m * .08) * (o ? .6 : 1), (l - a) * .3)
		});
	}
	if (t && c.length > 1) {
		let e = c[c.length - 1], t = c[c.length - 2];
		t.dxL = Math.min(t.dxL, e.dxL), t.dxR = Math.min(t.dxR, e.dxR);
	}
	return {
		yTop: n,
		courses: c,
		capped: t,
		seed: r,
		column: o
	};
}
function Ct(e, t, n) {
	let r = n * (.5 + .8 * at(e * 3.3 + t * 1.9, 2.7)), i = .34, a = Math.floor(e / i);
	if (it(a * 1.93 + t * .37, 5.1) < .34) {
		let n = (e / i - a - .2 - .25 * it(a, t + 2.2)) / (.3 + .3 * it(a + .5, t));
		n > 0 && n < 1 && (r = Math.max(r, (.1 + .14 * it(a + .7, t + 1.1)) * Math.sin(Math.PI * n) ** .35));
	}
	return r;
}
var wt = .12;
function Tt(e, t, n) {
	let r = [];
	for (let i = e, a = 0; i < t && a < 600; a++) {
		let e = _t(i, n), t = Math.max(e.x1, i + .02);
		r.push({
			u0: i,
			u1: t,
			b: e
		}), i = t + 1e-4;
	}
	return r;
}
function Et(e, t, n) {
	let r = 2.9, i = [];
	for (let a = Math.floor((e - 1) / r); a <= Math.floor((t + 1) / r); a++) {
		let e = gt(a, 51.3);
		if (e >= .62) continue;
		let t = 1.2 + 3.4 * gt(a, 2.2);
		if (n > t + .1) continue;
		let o = (a + .3 + .4 * gt(a, 9.9)) * r + .22 * Math.sin(n * 1.4 + e * 20) + .1 * Math.sin(n * 3.3 + e * 7) + (e - .3) * .25 * n;
		i.push(o);
		let s = .4 + t * .3;
		n > s && n < t * .75 + .1 && i.push(o + (gt(a, 6.6) > .5 ? 1 : -1) * (n - s) * .4);
	}
	return i;
}
function Dt(e, t, n) {
	let { courses: r, seed: i } = t, a = [], o = n > .9;
	for (let n = 0; n + 1 < r.length; n++) {
		let s = r[n].y1, c = s - Math.min(wt, (s - r[n].y0) * .5), l = e.yTop - .12 - s, u = o ? Et(e.x0, e.x1, Math.max(0, l)) : [], d = t.column ? .5 : 1, f = (t, r) => {
			let a = 0, o = () => it(i * 3.71 + n * 17.3 + r + a++ * .618, s * 1.37 + e.x0 * .11 + 5.5), c = o() < .5, l = 0, f = 0, p = () => {
				l = 0, f = (o() < .7 ? 1 : -1) * (.035 + .055 * o()) * d;
			};
			p();
			for (let e of t) (l >= 4 || l > 0 && o() < .45) && (c = !c, p()), l++, e.flush = c || r === 0 && u.some((t) => t > e.u0 - .2 && t < e.u1 + .2), e.step = e.flush ? 0 : f, e.r = e.flush ? .1 : .5 + .55 * o();
			if (t.length >= 3 && t.every((e) => e.flush === t[0].flush)) {
				let e = t[Math.floor(t.length / 2)];
				e.flush = !e.flush, e.step = e.flush ? 0 : f || .05 * d, e.r = e.flush ? .1 : .8;
			}
			return t;
		}, p = f(Tt(e.x0 - .4, e.x1 + .4, c), 0), m = (t, n, r) => {
			let i = [], a = null;
			for (let r = e.z0 - .3; r <= e.z1 + .3 + 1e-6; r += .04) {
				let e = _t(yt(t, r, n), c);
				(!a || e.x0 !== a.b.x0) && (a = {
					u0: r,
					u1: r,
					b: e
				}, i.push(a)), a.u1 = r;
			}
			return f(i, r);
		};
		a.push({
			Y: s,
			front: p,
			L: m(e.x0, -1, 17.3),
			R: m(e.x1, 1, 29.1)
		});
	}
	return {
		joints: a,
		at: (e, t) => {
			for (let n of e) if (t <= n.u1 + 5e-5) return n;
			return e[e.length - 1];
		}
	};
}
function Ot(e) {
	let t = e.detail ?? 1, n = St(e), { capped: r, seed: i } = n, a = r ? Nt(e, n) : null, o = a ? a.feats.filter((e) => e.set) : [], s = it(i * 1.7 + e.x0 * .37, 6.1), c = e.x1 - e.x0 >= 1.9 && e.yTop - e.yBottom >= 2.5, l = e.moss ?? (r ? 1 : c && s < .4 ? .92 + s * .2 : .62 + it(i * 2.3 + e.x0, 3.3) * .16), u = null;
	if (n.column && r && e.moss === void 0) {
		let t = e.yTop - e.yBottom, n = e.x1 - e.x0, r = it(i * 2.9 + e.x0 * .61, 12.7), a = I.clamp(t * (.45 + .2 * it(i * 1.3, 4.9)), 2.5, 8), o = Math.min(.42 + .26 * it(i, e.x0 + 1.7), n * .3);
		u = {
			xt: e.x0 + o + .1 + r * (n - 2 * o - .2),
			hw: o,
			K: a / .5,
			Lt: a,
			ph: r * 6.28
		}, u.at = (e, t) => At((e - (u.xt + .16 * Math.sin(t * .9 + u.ph) + .07 * Math.sin(t * 2.3 + u.ph * 2))) / u.hw) ** 1.6;
	}
	let d = [], f = (e, t, n, r) => {
		for (let i of t) i > n && i < r && e.push(i);
		return e.sort((e, t) => e - t), e.filter((t, n) => n === 0 || t - e[n - 1] > .012 || n === e.length - 1);
	}, p = Dt(e, n, l), m = n.courses.length;
	for (let s of n.courses) {
		let { y0: c, y1: h, top: g, dz: _, dxL: v, dxR: y, c: b } = s, x = e.x0 - v, S = e.x1 + y, C = e.z1 + _, w = e.z0, T = xt(x, S, b, 1 / (1.5 * t)), E = xt(c, h, b, 1 / (2.2 * t)), D = [
			w,
			C - b,
			C
		], O = n.courses.indexOf(s), k = O + 1 < m ? p.joints[O] : null, A = O > 0 ? p.joints[O - 1] : null, j = !Ie.low && r && O === m - 2, M = e.yTop - h < 4.6, ee = !!A && A.front.some((e) => e.flush), N = (e, t) => {
			if (!k) return 0;
			let n = _t(e, I.clamp(t, c + .01, h - .01)), r = p.at(k.front, e), i = r.b, a = r.flush ? 0 : r.step;
			return j && (a += (it(i.x0 * 1.37 + .2, i.y0 * 2.11 + 7.7) - .5) * (r.flush ? .02 : .06)), (i.x0 !== n.x0 || i.y0 !== n.y0) && (a *= I.clamp((t - c) / Math.max(.05, i.y0 - c), 0, 1)), A && p.at(A.front, e).flush && (a *= jt(c + .02, c + .34, t)), a;
		};
		if (M && (k || A) && !Ie.low) {
			let e = [], n = (e, t, n) => {
				for (let r = 0; r + 1 < e.length; r++) {
					let i = e[r], a = e[r + 1];
					if (!t && i.flush === a.flush && Math.abs(i.r - a.r) < .06) continue;
					let o = (i.u1 + a.u0) / 2;
					n.push(o - .04, o + .04);
				}
			};
			for (let t of [k, A]) t && n(t.front, !!(j && t === k), e);
			if (k) {
				let e = [];
				for (let t = Math.floor(c / pt); t * pt < h; t++) {
					let n = t * pt + pt * (.4 + gt(t, 8.1) * .2);
					e.push(n - .07, n + .07);
				}
				E = f(E, e, c + b + .03, h - b * .3 - .03);
			}
			ee && k && (E = f(E, [c + .17, c + .34], c + b + .02, h - b - .02)), T = f(xt(x, S, b, 1 / t), e, x + b + .02, S - b - .02);
		}
		let te = g && o.length > 0, ne = o.length > 0 && h > e.yTop - 1.9;
		if (ne) {
			let e = [];
			for (let t of o) for (let n = t.c - t.hw * 2; n <= t.c + t.hw * 2; n += te && Math.abs(n - t.c) < t.hw * 1.05 ? .09 : .2) e.push(n);
			T = f(T, e, x + b + .02, S - b - .02);
		}
		if (te) {
			E = f(E, [
				h - .08,
				h - .2,
				h - .34
			], c + b + .03, h - .02), D = f(D, [
				C - .08,
				C - .2,
				C - .34,
				C - .5,
				C - .7
			], w + .05, C - .02);
			let e = [];
			for (let t of o) for (let n of t.cuts) e.push(n - .05, n - .02, n, n + .02, n + .05);
			T = f(T, e, x + b + .02, S - b - .02);
		}
		let re = g && !r && !e.ends, ie = s === n.courses[0] && r && e.yBottom > -2, F = ie ? Math.min(.34, (h - c) * .4) : 0;
		if (ie && (E = f(E, [
			c + .05,
			c + .12,
			c + .2,
			c + .3,
			c + .4
		].filter((e) => e < c + F + .02), c + .02, h - b - .03), D = f(D, [
			C - .05,
			C - .12,
			C - .2,
			C - .3
		], w + .05, C - .02), T = f(T, [
			x + .06,
			x + .15,
			x + .26,
			S - .06,
			S - .15,
			S - .26
		], x + .02, S - .02)), re) {
			let e = [];
			for (let t = x + .04; t < S - .04; t += .1) e.push(t);
			T = f(T, e, x + .02, S - .02), E = f(E, [
				h - .05,
				h - .12,
				h - .22,
				h - .34
			], c + b + .03, h - .02);
			let t = [];
			for (let e = w + .3; e < C - .4; e += .3) t.push(e);
			D = f(D, [
				...t,
				C - .05,
				C - .12,
				C - .22,
				C - .34,
				w + .12,
				w + .25
			], w + .02, C - .02), T = f(T, [
				x + .05,
				x + .12,
				x + .22,
				S - .05,
				S - .12,
				S - .22
			], x + .02, S - .02);
		}
		if (u && h > e.yTop - u.Lt - 1) {
			let e = [];
			for (let t = u.xt - u.hw - .25; t <= u.xt + u.hw + .25; t += .1) e.push(t);
			T = f(T, e, x + b + .02, S - b - .02);
		}
		if (u && h > e.yTop - u.Lt - 1) {
			let e = [];
			for (let t = c + .2; t < h - .2; t += .45) e.push(t);
			E = f(E, e, c + b + .03, h - b - .03);
		}
		let ae = bt(T, E, D), L = ae.attributes.position, oe = new Float32Array(L.count * 3), se = new Float32Array(L.count), ce = new Float32Array(L.count).fill(l);
		for (let t = 0; t < L.count; t++) {
			let n = L.getX(t), o = L.getY(t), s = L.getZ(t), d = Math.abs(s - C) < 1e-5, f = Math.abs(n - x) < 1e-5, m = Math.abs(n - S) < 1e-5, _ = Math.abs(o - c) < 1e-5, v = Math.abs(o - h) < 1e-5, y = 0, w = n, T = o, E = s, D = (e) => e ? p.at(e.front, w).r : 1, O = (e) => e ? p.at(f ? e.L : e.R, E).r : 1, j = 1;
			if (d && (f || m || _ && !ie || v && !g)) {
				let e = f || m ? 1 : 0;
				_ && !ie && (e = Math.max(e, D(A))), v && !g && (e = Math.max(e, D(k))), s -= b * e, y = 1, !f && !m && (j = Math.min(1, e));
			}
			if ((f || m) && (_ && !ie || v && !g)) {
				let e = Math.max(_ && !ie ? O(A) : 0, v && !g ? O(k) : 0);
				n += (f ? 1 : -1) * b * .8 * e, y = 1, d || (j = Math.min(1, e));
			}
			g && !r && v && (d || f || m) && (y = Math.max(y, .6)), g && r && v && (f || m) && (n += f ? .05 : -.05, o -= .035);
			let M = 0, ee = 0;
			if (te && n > x + b && n < S - b) {
				M = a.setMask(n);
				let e = a.crumble(n);
				ee = e.crack * M;
				let t = M * Math.max(.04, .1 + e.drop + e.side) + ee * .07, r = (t) => M * e.tilt * I.clamp((t - (C - .7)) / .7, 0, 1), c = h - t - r(C);
				v && (o -= t + r(s));
				let l = M * e.r * (.06 + .2 * at(n * 4.1 + i * 1.7, 4.4) + .12 * at(n * 9.3 + i, 7.7) ** 2), u = s - (C - l), d = o - (c - l);
				if (l > .01 && u > 0 && d > 0) {
					let e = l / Math.hypot(u, d);
					s = C - l + u * e, o = c - l + d * e, y = Math.max(y, .5);
				}
			}
			if (ie && o < c + F + 1e-6) {
				let e = F * (.55 + .45 * at(n * 1.9 + i, 3.1)), t = F * (.6 + .4 * at(s * 2.3 + i, 6.2)), r = (e, t, n) => n > .01 && e > 0 && t > 0 ? n / Math.hypot(e, t) : 0, a = r(s - (C - e), c + e - o, e);
				a && (s = C - e + (s - (C - e)) * a, o = c + e - (c + e - o) * a, y = Math.max(y, .7)), a = r(x + t - n, c + t - o, t), a && (n = x + t - (x + t - n) * a, o = c + t - (c + t - o) * a, y = Math.max(y, .7)), a = r(n - (S - t), c + t - o, t), a && (n = S - t + (n - (S - t)) * a, o = c + t - (c + t - o) * a, y = Math.max(y, .7));
			}
			let P = 0;
			if (re && o > h - .4) {
				P = 1, v && !d && !f && !m && (o += (at(n * 3.7 + i, s * 3.7) - .5) * .035);
				let e = Ct(n, i, b), t = Ct(s + 7.3, i + 3, b), r = Ct(s + 13.9, i + 5, b), a = (e, t, n) => n > .01 && e > 0 && t > 0 ? n / Math.hypot(e, t) : 0, c = a(s - (C - e), o - (h - e), e);
				c && (s = C - e + (s - (C - e)) * c, o = h - e + (o - (h - e)) * c, y = Math.max(y, .5)), c = a(x + t - n, o - (h - t), t), c && (n = x + t - (x + t - n) * c, o = h - t + (o - (h - t)) * c, y = Math.max(y, .5)), c = a(n - (S - r), o - (h - r), r), c && (n = S - r + (n - (S - r)) * c, o = h - r + (o - (h - r)) * c, y = Math.max(y, .5));
			}
			let ae = e.yTop - o;
			if (ae > .2) {
				let e = ((at(n * .7 + i * 3, o * .5) - .5) * .1 + Math.min(ae, 4) * .012) * (1 - M);
				s > C - b - 1e-4 && (s += e), n < x + b * .8 + 1e-4 ? n -= e * .6 : n > S - b * .8 - 1e-4 && (n += e * .6);
			}
			if (k) {
				let e = I.clamp((E - (C - .8)) / Math.max(.05, .8 - b), 0, 1);
				e > 0 && (s += N(w, T) * e);
			}
			L.setXYZ(t, n, o, s);
			let le = r ? 1 - Math.exp(-Math.max(0, ae - .1) * 2.4) * .45 * (1 - M) : 1, ue = I.lerp(1, .7, I.clamp(ae / 7, 0, 1)), de = y && y !== .5 ? 1 - (1 - (_ ? .62 : v ? .8 : .78)) * j : 1, fe = le * ue * de * (1 - (v ? .4 : 0) * M) * (1 - .75 * ee);
			if (P && (fe *= v ? .34 : y === .5 ? .62 : 1), e.yBottom > -2 && (fe *= I.lerp(.2, 1, jt(0, .75, o - e.yBottom))), oe[t * 3] = fe, oe[t * 3 + 1] = fe, oe[t * 3 + 2] = fe, se[t] = Math.max(0, ae - .12), u && s > C - b - .02) {
				let e = u.at(n, o) * (.3 + .95 * at(n * 4 + i * 1.3, o * 1.5 + i));
				ce[t] = l * (1 + (u.K - 1) * e), oe[t * 3] *= 1 - .45 * Math.min(1, e * 1.5), oe[t * 3 + 1] = oe[t * 3 + 2] = oe[t * 3];
			}
			ne && (ce[t] = l * (1 - Math.min(1, a.tear(n))), y === .5 && (se[t] = Math.min(se[t], .27)));
			{
				let e = Math.round(T / pt) * pt, n = p.joints.find((t) => Math.abs(t.Y - e) < .02), r = 0;
				if (n) {
					let e = (f || m) && !d ? p.at(f ? n.L : n.R, E) : p.at(n.front, w);
					r = e.flush ? 0 : Math.min(1, e.r);
				}
				oe[t * 3 + 2] = oe[t * 3] * (.9 + .1 * r);
			}
		}
		ae.setAttribute("color", new P(oe, 3)), ae.setAttribute("topDist", new P(se, 1)), ae.setAttribute("mossK", new P(ce, 1)), d.push(ae);
	}
	let h = d.length === 1 ? d[0] : je(d, !1);
	if (d.length > 1) for (let e of d) e.dispose();
	return h.computeVertexNormals(), h;
}
var kt = .14, At = (e) => Math.abs(e) >= 1 ? 0 : .5 + .5 * Math.cos(Math.PI * e), jt = (e, t, n) => {
	let r = I.clamp((n - e) / (t - e), 0, 1);
	return r * r * (3 - 2 * r);
}, Mt = (e, t = .55) => jt(1, t, Math.abs(e));
function Nt(e, t) {
	let n = t.seed, r = t.courses[t.courses.length - 1], i = e.x1 - e.x0, a = Math.min(e.x0 - kt, e.x0 - r.dxL - .12), o = Math.max(e.x1 + kt, e.x1 + r.dxR + .12), s = 0, c = () => it(n * 7.13 + s++ * 1.618 + .5, e.x0 * .31 + e.yTop * .7 + 4.2), l = [], u = t.yTop, d = (t, n) => {
		for (let r = t - n * 1.2; r <= t + n * 1.2 + 1e-6; r += .1) {
			for (let e of [.2, .75]) if (vt(_t(r, u - e))) return !1;
			if (vt(_t(r + (e.z1 - .2) * .21, .86))) return !1;
		}
		return !0;
	};
	for (let e = a + .45 + c() * 1.4; e < o - .5;) {
		let t = c();
		if (i >= 2.2 && t < .62) {
			let t = .25 + c() * .5, n = -(.42 + c() * .26), r = e;
			for (; r + 2 * t < o - .35 && r < e + 4 && !d(r + t, t);) r += .15;
			r + 2 * t < o - .35 && r < e + 4 && (l.push({
				set: !0,
				c: r + t,
				hw: t,
				a: n
			}), e = r + t * 2 + .6);
		} else if (t < .72) {
			let t = .3 + c() * .7;
			l.push({
				c: e + t,
				hw: t,
				a: .035 + c() * .07
			}), e += t * 2;
		}
		e += .6 + c() * 1.8;
	}
	let f = (e) => {
		let t = 0;
		for (let n of l) n.set && (t = Math.max(t, Mt((e - n.c) / n.hw, .5)));
		return t;
	}, p = (e) => {
		let t = 0;
		for (let n of l) n.set && (t = Math.max(t, jt(2, .25, Math.abs(e - n.c) / n.hw)));
		return t * 1.3 * (.7 + .6 * at(e * 5.3 + n * .37, 8.8));
	}, m = 0, h = () => it(n * 4.07 + m++ * 1.37 + .2, e.x0 * .43 + e.yTop * 1.1 + 13.3);
	for (let e of l) {
		if (!e.set) continue;
		let t = e.hw > .45 && h() < .6 ? 3 : 2, n = e.c - e.hw * .75, r = e.c + e.hw * .75;
		e.cuts = [];
		for (let i = 1; i < t; i++) e.cuts.push(n + (r - n) * (i + (h() - .5) * .5) / t);
		e.pieces = [];
		for (let n = 0; n < t; n++) e.pieces.push({
			drop: .02 + h() * .12,
			tilt: h() * .1,
			side: (h() - .5) * .08,
			r: .7 + h() * .8
		});
	}
	return {
		feats: l,
		XL: a,
		XR: o,
		H: c,
		setMask: f,
		tear: p,
		w: i,
		crumble: (e) => {
			for (let t of l) {
				if (!t.set || Math.abs(e - t.c) > t.hw * 1.05) continue;
				let n = 0;
				for (; n < t.cuts.length && e > t.cuts[n];) n++;
				let r = t.pieces[n], i = 0;
				for (let n of t.cuts) i = Math.max(i, 1 - jt(.015, .05, Math.abs(e - n)));
				let a = n ? t.cuts[n - 1] : t.c - t.hw, o = n < t.cuts.length ? t.cuts[n] : t.c + t.hw;
				return {
					drop: r.drop,
					tilt: r.tilt,
					side: r.side * (e - (a + o) / 2),
					r: r.r,
					crack: i
				};
			}
			return {
				drop: 0,
				tilt: 0,
				side: 0,
				r: 1,
				crack: 0
			};
		}
	};
}
function Pt(e, t, n, r = []) {
	let i = t.seed, a = t.courses[t.courses.length - 1], o = Nt(e, t), { feats: s, XL: c, XR: l, H: u, w: d } = o, f = Math.max(e.z1 + kt, e.z1 + a.dz + .11), p = e.z0 - kt, m = () => d >= 1.5 && u() < .6 ? {
		d: .2 + u() * .16,
		e: .32 + u() * Math.min(.45, d * .15)
	} : null, h = r.some((e) => e.kind === "wall" && e.side < 0), g = r.some((e) => e.kind === "wall" && e.side > 0), _ = m(), v = m(), y = h ? null : _, b = g ? null : v, x = (e) => {
		let t = (at(e * 1.7 + i * 3.1, 3.7) - .5) * .05;
		for (let n of s) {
			if (!n.set) {
				t += n.a * At((e - n.c) / n.hw);
				continue;
			}
			let r = Mt((e - n.c) / n.hw);
			t += r * (n.a + (at(e * 6.3 + i * 2.3, 1.9) - .5) * .16);
		}
		return y && (t -= y.d * At((e - c) / y.e)), b && (t -= b.d * At((l - e) / b.e)), Math.max(t, -.8);
	}, S = (e, t, n) => (at(e * 1.9 + i * 1.3, n) - .5) * .04 - (t ? t.d * At((f - e) / t.e) : 0), C = .18, w = [], T = (e, t, n, r, i, a) => w.push({
		bx: e,
		bz: t,
		nx: n,
		nz: r,
		off: i,
		edge: a
	}), E = (e, t, n, r) => {
		let i = Math.max(1, Math.round(Math.abs(t - e) / n));
		for (let n = 0; n < i; n++) r(e + (t - e) * n / i);
	}, D = (e, t, n, r, i, a, o) => {
		for (let s = 0; s < 3; s++) {
			let c = s / 3, l = n + (r - n) * c;
			T(e + Math.cos(l) * C, t + Math.sin(l) * C, Math.cos(l), Math.sin(l), i + (a - i) * c, o);
		}
	}, O = n ? .24 : .16, k = n ? .3 : .2;
	E(p + C, f - C, k, (e) => T(c, e, -1, 0, S(e, y, 5.3), "L")), D(c + C, f - C, Math.PI, Math.PI / 2, S(f - C, y, 5.3), x(c + C), "C");
	{
		let e = (e) => s.some((t) => t.set && Math.abs(e - t.c) < t.hw + .12);
		for (let t = c + C; t < l - C - 1e-4;) T(t, f, 0, 1, x(t), "F"), t += e(t) ? n ? .1 : .06 : O;
	}
	D(l - C, f - C, Math.PI / 2, 0, x(l - C), S(f - C, b, 8.1), "C"), E(f - C, p + C, k, (e) => T(l, e, 1, 0, S(e, b, 8.1), "R")), D(l - C, p + C, 0, -Math.PI / 2, S(p + C, b, 8.1), 0, "B"), E(l - C, c + C, 1, (e) => T(e, p, 0, -1, 0, "B")), D(c + C, p + C, -Math.PI / 2, -Math.PI, 0, S(p + C, y, 5.3), "B");
	let A = 0;
	for (let e = 0; e < w.length; e++) {
		let t = w[e];
		t.x = t.bx + t.nx * t.off, t.z = t.bz + t.nz * t.off;
	}
	for (let e = 0; e < w.length; e++) {
		let t = w[e], n = w[(e + w.length - 1) % w.length], r = w[(e + 1) % w.length], i = r.x - n.x, a = r.z - n.z, o = Math.hypot(i, a) || 1;
		i /= o, a /= o;
		let s = a, c = -i;
		s * t.nx + c * t.nz < 0 && (s = -s, c = -c), t.nx = s, t.nz = c, t.tx = i, t.tz = a, e && (A += Math.hypot(t.x - w[e - 1].x, t.z - w[e - 1].z)), t.S = A;
	}
	let j = [];
	for (let e = u() * .5; e < A; e += .3 + u() * 1.3) u() < .6 && j.push({
		c: e,
		hw: .13 + u() * .3,
		a: .07 + u() ** 1.3 * .26
	});
	for (let e of w) {
		let t = e.edge === "B", n = jt(-.1, -.3, e.off), r = 0;
		if (!t) for (let t of j) r = Math.max(r, t.a * At((e.S - t.c) / t.hw));
		r *= 1 - n, e.t = t ? .22 : .11 + .1 * at(e.S * 1.15 + i * 1.7, 7.7) ** 1.4 + Math.max(0, e.off) * 1.2 + r, (e.edge === "L" || e.edge === "R") && (e.t = Math.max(e.t, .17)), e.t = Math.max(e.t, .13 + .12 * n), e.x += e.nx * r * .18, e.z += e.nz * r * .18, e.roll = Math.min(.4 * e.t, .018 + .075 * at(e.S * 2.7 + i * .9, 9.1)), e.jit = (at(e.S * 5.3 + i, 2.6) - .5) * .035, e.k = t ? 0 : jt(-.13, -.05, e.off);
	}
	return {
		pts: w,
		tc: a,
		XL: c,
		XR: l,
		ZF: f,
		ZB: p,
		cf: o
	};
}
var Ft = (e, t = .055, n = 0) => [
	[-.08, 0],
	[-.03, t * .26],
	[n * .3, t],
	[.006 + n, .45 * e],
	[-.025 + n * .5, .85 * e],
	[-.09, e],
	[-.3, e + .02]
];
function It(e, t = []) {
	let n = Ie.low, r = St(e), { pts: a, tc: o, ZF: s, cf: l } = Pt(e, r, n, t), u = e.yTop, d = [], f = [], p = [], m = (e, t, n, r, i, a) => (d.push(e, t, n), f.push(r, i, a), d.length / 3 - 1), h = [], g = null, _ = a.length;
	{
		let e = a.map((e) => new be(e.x - e.nx * .08, e.z - e.nz * .08)), t = i.triangulateShape(e, []), n = d.length / 3;
		for (let t of e) m(t.x, u, t.y, 0, 1, 0);
		let [r, o, s] = t[0], c = e[o].x - e[r].x, l = e[o].y - e[r].y, f = e[s].x - e[r].x, h = e[s].y - e[r].y, g = l * f - c * h;
		for (let [e, r, i] of t) g > 0 ? p.push(n + e, n + r, n + i) : p.push(n + e, n + i, n + r);
	}
	let v = new le();
	{
		let e = [], t = Ft(.2).length;
		for (let t of a) for (let [n, r] of Ft(t.t, t.roll, t.jit)) e.push(t.x + t.nx * n, u - r, t.z + t.nz * n);
		let n = [];
		for (let e = 0; e < _; e++) {
			let r = (e + 1) % _;
			for (let i = 0; i + 1 < t; i++) {
				let a = e * t + i, o = r * t + i, s = a + 1, c = o + 1;
				n.push(a, o, s, o, c, s);
			}
		}
		v.setAttribute("position", new c(e, 3)), v.setIndex(n), v.computeVertexNormals();
		let i = a.findIndex((e) => e.edge === "F"), o = v.attributes.normal;
		if (o.getX(i * t + 3) * a[i].nx + o.getZ(i * t + 3) * a[i].nz < 0) {
			for (let e = 0; e < n.length; e += 3) {
				let t = n[e + 1];
				n[e + 1] = n[e + 2], n[e + 2] = t;
			}
			v.setIndex(n), v.computeVertexNormals();
		}
		for (let e = 0; e < _; e++) {
			let n = a[e];
			if (n.edge === "B") continue;
			let i = (at(n.S * 3.1 + r.seed * .7, 4.1) - .5) * .9, s = (at(n.S * 4.7 + r.seed * 1.3, 6.3) - .5) * .7;
			for (let r = 1; r < t - 1; r++) {
				let a = e * t + r, c = r === 1 || r === t - 2 ? .5 : 1, l = o.getX(a) + n.tx * s * c, u = o.getY(a) + i * c, d = o.getZ(a) + n.tz * s * c, f = Math.hypot(l, u, d) || 1;
				o.setXYZ(a, l / f, u / f, d / f);
			}
		}
		let s = d.length / 3;
		for (let t = 0; t < e.length / 3; t++) m(e[t * 3], e[t * 3 + 1], e[t * 3 + 2], o.getX(t), o.getY(t), o.getZ(t));
		g = [
			s,
			d.length / 3,
			t
		];
		for (let e of n) p.push(s + e);
		v.dispose();
	}
	let y = r.seed, b = 0, x = () => it(y * 3.77 + b++ * .917 + .3, e.x0 * .23 + e.yTop * 1.3 + 9.1), S = e.x0 - o.dxL - .05, C = e.x1 + o.dxR + .05, w = e.z1 + o.dz + .08, T = (t) => {
		if (t.x > S && t.x < C && t.z < w && t.z > e.z0) {
			let e = w - t.z, n = t.x - S, r = C - t.x;
			e <= n && e <= r ? t.z = w : t.x = n < r ? S : C;
		}
		return t;
	}, E = a.findIndex((e, t) => t > 0 && e.edge === "B"), D = a.slice(0, E), O = (e) => {
		let t = 0;
		for (; t + 2 < D.length && D[t + 1].S < e;) t++;
		let n = D[t], r = D[t + 1], i = I.clamp((e - n.S) / Math.max(1e-4, r.S - n.S), 0, 1), a = (e, t) => e + (t - e) * i, o = a(n.t, r.t), s = a(n.nx, r.nx), c = a(n.nz, r.nz), l = Math.hypot(s, c) || 1, d = .025;
		return {
			x: a(n.x, r.x) + s / l * d,
			z: a(n.z, r.z) + c / l * d,
			y: u - o * .55,
			nx: s / l,
			nz: c / l,
			tx: a(n.tx, r.tx),
			tz: a(n.tz, r.tz),
			k: Math.min(n.k, r.k) * .5 + a(n.k, r.k) * .5,
			edge: n.edge
		};
	}, k = n ? [
		0,
		.5,
		1
	] : [
		0,
		.33,
		.68,
		1
	], A = n ? [
		1,
		.6,
		0
	] : [
		1,
		.8,
		.5,
		0
	], j = (e, t = Infinity) => {
		let n = e.map((t, n) => {
			if (n === e.length - 1 && t.length === 1) {
				let e = m(t[0].p.x, t[0].p.y, t[0].p.z, ...t[0].n);
				return [e, e];
			}
			return t.map((e) => m(e.p.x, e.p.y, e.p.z, ...e.n));
		}), r = [];
		for (let e = 0; e + 1 < n.length; e++) {
			let [t, i] = n[e], [a, o] = n[e + 1];
			r.push([
				t,
				a,
				i
			]), a !== o && r.push([
				i,
				a,
				o
			]);
		}
		let i = e[0][0].p, a = e[1][0].p, o = e[0][1].p, s = [
			a.x - i.x,
			a.y - i.y,
			a.z - i.z
		], c = [
			o.x - i.x,
			o.y - i.y,
			o.z - i.z
		], l = [
			s[1] * c[2] - s[2] * c[1],
			s[2] * c[0] - s[0] * c[2],
			s[0] * c[1] - s[1] * c[0]
		], u = e[0][0].n, d = l[0] * u[0] + l[1] * u[1] + l[2] * u[2] < 0;
		for (let [e, t, n] of r) d ? p.push(e, n, t) : p.push(e, t, n);
		let f = Math.min(r.length, t * 2);
		for (let e = 0; e < f; e++) {
			let [t, n, i] = r[e];
			d ? p.push(t, n, i) : p.push(t, i, n);
		}
	}, M = (e) => {
		let t = Math.hypot(e[0], e[1], e[2]) || 1;
		return [
			e[0] / t,
			e[1] / t,
			e[2] / t
		];
	}, ee = (e, t, n, r, i, a, o = 1) => {
		let s = M([
			e.nx - e.tx * .55,
			-.05,
			e.nz - e.tz * .55
		]), c = M([
			e.nx + e.tx * .55,
			-.05,
			e.nz + e.tz * .55
		]), l = k.map((o, l) => {
			let u = n * .5 * A[l], d = i * Math.sin(Math.PI * o) + a * o * o, f = r * o ** 1.5, p = e.x + e.tx * f + e.nx * d, m = e.y - t * o, h = e.z + e.tz * f + e.nz * d;
			if (l === k.length - 1) {
				let t = Math.min(n * .14, .018);
				return [{
					p: T({
						x: p - e.tx * t,
						y: m + t,
						z: h - e.tz * t
					}),
					n: s
				}, {
					p: T({
						x: p + e.tx * t,
						y: m + t * .4,
						z: h + e.tz * t
					}),
					n: c
				}];
			}
			return [{
				p: T({
					x: p - e.tx * u,
					y: m,
					z: h - e.tz * u
				}),
				n: s
			}, {
				p: T({
					x: p + e.tx * u,
					y: m,
					z: h + e.tz * u
				}),
				n: c
			}];
		});
		j(l, o);
	}, N = D[D.length - 1].S;
	for (let e = D[0].S + x() * .2; e < N;) {
		if (O(e).k < .2) {
			e += .1;
			continue;
		}
		let t = x();
		if (t < .32) {
			e += .2 + x() * .75;
			continue;
		}
		let r = t < .58 ? "stub" : t < .94 ? "tuft" : "string", i = r === "stub" ? .2 + x() * .3 : r === "tuft" ? .25 + x() * .45 : .18 + x() * .22, a = r === "stub" ? .05 + x() * .08 : r === "tuft" ? .12 + x() ** 1.4 * .52 : .5 + x() * .45, o = r === "string" ? 2 + Math.floor(x() * 2) : Math.max(2, Math.round(i / (n ? .16 : .11))), s = .2 + x() * .6;
		for (let t = 0; t < o; t++) {
			let n = (t + .5) / o, c = O(Math.min(N, e + n * i + (x() - .5) * .04));
			if (c.k < .2) continue;
			let l = 1 - .8 * Math.abs(n - s) / Math.max(s, 1 - s), u = a * (r === "string" ? .7 + .3 * x() : l * (.4 + .8 * x())) * c.k;
			u < .03 || ee(c, u, r === "string" ? .035 + x() * .03 : i / o * (1.05 + .6 * x()), ((n - s) * .4 + (x() - .5) * .3) * u, .02 + .04 * x(), (x() - .5) * .05, u < .2 ? 3 : 1);
		}
		e += i * (.85 + .4 * x());
	}
	let te = e.yTop - e.yBottom, ne = e.x1 - e.x0 <= 4.5, re = D.filter((e) => e.edge === "F"), ie = (t, r, i = 1) => {
		let a = O(t);
		if (a.k < .5 && i <= 1 || a.edge !== "F" || e.noVine?.(a.x, a.y - r, a.y)) return;
		let o = Math.max(4, Math.min(n ? 8 : 16, Math.round(r * (n ? 2 : 4)))), s = x() * 6.28, c = (.05 + x() * .1) * (i > 1 ? 1.6 : 1), l = (1.1 + x() * 1.2) / (i > 1 ? 1.4 : 1), u = (x() - .5) * .25, d = (.045 + x() * .02) * i, f = Math.max(a.z, e.z1 + .2), p = [], m = [];
		for (let e = 0; e <= o; e++) {
			let t = e / o, h = r * t, g = a.x + Math.sin(h * l + s) * c * Math.min(1, h * 2) + u * h, _ = a.y + .04 - h, v = I.lerp(a.z, f, jt(0, .35, h)), y = d * (1 - .7 * t) * .5, b = Math.cos(h * l + s) * c * l * Math.min(1, h * 2) + u, S = 1 / Math.hypot(1, b), C = b * S;
			p.push([{
				p: {
					x: g - S * y,
					y: _ - C * y,
					z: v
				},
				n: [
					-.4,
					0,
					.92
				]
			}, {
				p: {
					x: g + S * y,
					y: _ + C * y,
					z: v
				},
				n: [
					.4,
					0,
					.92
				]
			}]), !n && e > 0 && e < o && x() < (i > 1 ? .45 : .28) && m.push({
				x: g,
				y: _,
				z: v,
				side: x() < .5 ? -1 : 1,
				sz: .07 + x() * .06
			});
		}
		p[p.length - 1] = [p[p.length - 1][0]], j(p);
		for (let e of m) {
			let t = e.sz, n = t * .32, r = [
				0,
				0,
				1
			], i = {
				x: e.x + e.side * t * .8,
				y: e.y - t * .55,
				z: e.z + .03
			}, a = {
				x: (e.x + i.x) / 2,
				y: (e.y + i.y) / 2,
				z: e.z + .035
			};
			j([
				[{
					p: {
						x: e.x,
						y: e.y + .004,
						z: e.z + .01
					},
					n: r
				}, {
					p: {
						x: e.x,
						y: e.y - .004,
						z: e.z + .01
					},
					n: r
				}],
				[{
					p: {
						x: a.x,
						y: a.y + n,
						z: a.z
					},
					n: M([
						0,
						.3,
						.95
					])
				}, {
					p: {
						x: a.x,
						y: a.y - n,
						z: a.z
					},
					n: M([
						0,
						-.3,
						.95
					])
				}],
				[{
					p: i,
					n: r
				}]
			]);
		}
	};
	if (re.length > 1) {
		let t = re[0].S, n = re[re.length - 1].S, r = te > 5 && ne ? 1 + +(te > 9 && x() < .5) : 0;
		for (let e = t + .4 + x() * 2; e < n - .3;) {
			if (x() < .6) {
				let t = .5 + x() * 1.4, n = 1;
				r && x() < .6 ? (t = Math.min(8, te * (.45 + x() * .3)), r--, n = 1.7) : x() < .2 && (t = Math.min(3.5, 1.6 + x() * 2.2)), ie(e, t, n);
			}
			e += (ne ? 1.2 : 2.2) + x() * (ne ? 1.5 : 3.4);
		}
		for (; r > 0; r--) ie(t + (n - t) * (.2 + .6 * x()), Math.min(8, te * (.45 + x() * .25)), 1.7);
		if (te <= 1.01 && e.yBottom > 1) for (let e of [.1, .9]) for (let r = 0; r < 3; r++) ie(t + (n - t) * (e + (x() - .5) * .1), .9 + x() * 1.1, r ? 1.2 : 1.8);
	}
	let ae = 0, L = () => it(y * 5.31 + ae++ * .773 + .9, e.x0 * .41 + e.yTop * 2.3 + 17.7), oe = n ? [
		0,
		.5,
		1
	] : [
		0,
		.35,
		.7,
		1
	], se = n ? [
		1,
		.55,
		0
	] : [
		1,
		.75,
		.45,
		0
	], ce = (e, t, n, r, i, a, o, s, c) => {
		let l = M([
			a * .8,
			.78,
			.62
		]);
		j(oe.map((u, d) => {
			let f = i * .5 * se[d], p = e + a * u * u, m = t + r * u, h = n + o * u * u;
			return d === oe.length - 1 ? [{
				p: {
					x: p,
					y: m,
					z: h
				},
				n: l
			}] : [{
				p: {
					x: p - s * f,
					y: m,
					z: h - c * f
				},
				n: l
			}, {
				p: {
					x: p + s * f,
					y: m,
					z: h + c * f
				},
				n: l
			}];
		}), 1);
	}, ue = (e, t, r, i, a, o = 0) => {
		let s = n ? 3 : 3 + Math.floor(L() * 4);
		for (let n = 0; n < s; n++) {
			let n = L() * Math.PI * 2, s = L() * a, c = i * (.35 + .65 * L()), l = (L() - .5) * 1.2;
			ce(e + Math.cos(n) * s, t - .02, r + Math.sin(n) * s * .7, c, .045 + .04 * L(), ((L() - .5) * .6 + o * .3) * c, (L() - .3) * .3 * c, Math.cos(l), Math.sin(l) * .5);
		}
	};
	{
		let t = d.length / 3, r = 0, i = () => it(y * 2.19 + r++ * .611 + .7, e.x0 * .53 + e.yTop * 1.9 + 23.1);
		for (let e = D[0].S + .15 + i() * .9; e < N - .1;) {
			let t = O(e);
			if (t.k > .6 && t.edge !== "B" && i() < .62) {
				let e = n ? 4 : 5 + Math.floor(i() * 5), r = .26 + i() ** 1.2 * .3, a = .1 + i() * .18;
				for (let n = 0; n < e; n++) {
					let e = (i() - .5) * 2 * a, n = .07 + i() * .07, o = t.x + t.tx * e - t.nx * n, s = t.z + t.tz * e - t.nz * n, c = r * (.5 + .5 * i()), l = (.2 + .4 * i()) * c, d = (i() - .5 + e * 1.5) * .6 * c;
					ce(o, u - .015, s, c, .05 + .04 * i(), t.nx * l + t.tx * d, t.nz * l + t.tz * d, t.tx, t.tz);
				}
			}
			e += .5 + i() * 1.5;
		}
		h.push([t, d.length / 3]);
	}
	let de = (e, t, r, i, a) => {
		let o = Math.max(3, Math.round((t - e) / (n ? .1 : .04))), s = [];
		for (let n = e + L() * .15; n < t + .1; n += .14 + L() * .22) s.push({
			c: n,
			w: .14 + L() * .16,
			a: a * (.3 + .7 * L() ** 1.5)
		});
		let c = (n) => {
			let r = .03 + .03 * at(n * 9 + y, 2.2);
			for (let e of s) r = Math.max(r, e.a * At((n - e.c) / e.w));
			let i = Math.min(1, (n - e) / .06, (t - n) / .06);
			return r * Math.max(0, i);
		}, l = [
			[-.14, .035],
			[-.04, .075],
			[0, .06],
			[1, .012]
		], u = d.length / 3, f = l.length;
		for (let n = 0; n <= o; n++) {
			let a = e + (t - e) * n / o, s = c(a);
			for (let [e, t] of l) {
				let n = e === 1 ? r + s : r + e, o = M([
					0,
					e === 1 ? .2 : e < -.1 ? -.3 : .45,
					1
				]);
				m(a, n, i + t, ...o);
			}
		}
		for (let e = 0; e < o; e++) for (let t = 0; t + 1 < f; t++) {
			let n = u + e * f + t, r = n + f, i = n + 1, a = r + 1;
			p.push(n, r, i, r, a, i);
		}
		fe.push([u, d.length / 3]);
	}, fe = [], pe = [];
	{
		let t = 0, i = () => it(y * 6.11 + t++ * .533 + .4, e.x0 * .37 + e.yTop * 2.9 + 31.7), s = e.z1 + o.dz, c = r.yTop, f = a.filter((e) => e.edge === "F"), p = (e) => {
			let t = f[0];
			for (let n of f) Math.abs(n.x - e) < Math.abs(t.x - e) && (t = n);
			return t.z;
		}, m = (e, t) => {
			let n = l.setMask(e), r = l.crumble(e);
			return c - n * Math.max(.04, .1 + r.drop + r.side) - n * r.tilt * I.clamp((t - (s - .7)) / .7, 0, 1);
		}, h = (e, t, r, a) => {
			let o = p(e), c = d.length / 3, l = [], f = e, h = (i() - .5) * .12;
			l.push([
				f,
				u - .05,
				o - .07
			]);
			for (let e of [
				.2,
				.55,
				.85
			]) {
				let t = I.lerp(o + .02, s - .06, e);
				f += h * .4 + (i() - .5) * .03, l.push([
					f,
					m(f, t) + .014,
					t
				]);
			}
			let g = m(f, s);
			l.push([
				f + h * .3,
				g - .03,
				s + .05
			]);
			let _ = n ? 2 : Math.max(2, Math.round(t / .12));
			for (let n = 1; n <= _; n++) {
				let r = n / _;
				l.push([
					f + h * (.3 + r) + Math.sin(r * 5 + e * 7) * .02,
					g - .08 - t * r,
					s + .09 + .02 * r
				]);
			}
			let v = l.map((e, t) => {
				let n = r * .5 * (1 - .75 * (t / (l.length - 1)) ** 1.5), i = t >= 4 ? [
					0,
					.1,
					1
				] : M([
					0,
					.42,
					.9
				]);
				return [{
					p: {
						x: e[0] - n,
						y: e[1],
						z: e[2]
					},
					n: i
				}, {
					p: {
						x: e[0] + n,
						y: e[1],
						z: e[2]
					},
					n: i
				}];
			}), y = l[l.length - 1];
			v[v.length - 1] = [{
				p: {
					x: y[0],
					y: y[1] - .02,
					z: y[2]
				},
				n: [
					0,
					.1,
					1
				]
			}], j(v, 2), (a ? pe : fe).push([c, d.length / 3]);
		};
		for (let e of l.feats) {
			if (!e.set) continue;
			let t = 1 + Math.floor(i() * 2.6);
			for (let n = 0; n < t; n++) h(e.c + (i() - .5) * 1.5 * e.hw, .1 + i() ** 1.5 * (n === 0 ? .6 : .3), .035 + i() * .04, !1);
			i() < .5 && h(e.c + (i() - .5) * e.hw, .3 + i() * .6, .07 + i() * .04, !0);
		}
	}
	for (let n of t) if (n.kind === "wall") {
		let t = n.side, r = n.xw, i = Math.min(.6, .2 + .3 * n.h);
		for (let n = e.z0 + .2 + L() * .2; n < s - .05; n += .2 + L() * .28) {
			let e = jt(-.2, 1.1, n);
			ue(r - t * (.05 + L() * .22), u, n, i * (1 - .6 * e) * (.6 + .5 * L()), .12, t);
		}
		let a = Math.max(s - .08, e.z1 + .16), o = r - t * .1, c = r + t * Math.min(.45, .2 + .12 * n.h);
		de(Math.min(o, c), Math.max(o, c), u, a, Math.min(.26, .1 + .06 * n.h));
	} else if (n.kind === "base") {
		for (let e = n.x0 - .02 + L() * .12; e < n.x1 + .02; e += .16 + L() * .26) L() < .35 || ue(e, u, n.z1 + .1 + L() * .1, .08 + L() * .16, .07);
		for (let [e, t] of [[n.x0, -1], [n.x1, 1]]) for (let r = n.z0 + .05 + L() * .1; r < n.z1 + .12; r += .18 + L() * .22) ue(e + t * (.04 + L() * .12), u, r, (.14 + .28 * L()) * (1 - .5 * jt(-.3, .6, r)), .07, -t);
		for (let e = n.x0 - .04 + L() * .3; e < n.x1 - .1;) {
			let t = .25 + L() * .45, r = Math.min(n.x1 + .04, e + t);
			L() < .7 && de(e, r, u + .1, n.z1 + .17, .12 + L() * .1), e = r + .2 + L() * .5;
		}
	}
	let me = new le();
	me.setAttribute("position", new c(d, 3)), me.setAttribute("normal", new c(f, 3)), me.setIndex(p), Rt(me, u);
	{
		let e = me.attributes.color, t = me.attributes.position, n = new F(), r = rt(z.grassMid), i = rt(z.grassDeep), a = rt(z.grassTip), o = rt(6187572);
		if (g) {
			let [n, r, i] = g;
			for (let a = n; a < r; a++) {
				let r = (a - n) % i;
				if (r < 1 || r > 4) continue;
				let o = .62 + .55 * jt(.3, .75, at(t.getX(a) * 1.9 + t.getZ(a) * 1.3 + y, 5.7));
				e.setXYZ(a, e.getX(a) * o, e.getY(a) * o, e.getZ(a) * o);
			}
		}
		for (let [s, c] of h) for (let l = s; l < c; l++) {
			let s = I.clamp((t.getY(l) - u + .02) / .4, 0, 1), c = at(t.getX(l) * 3.1, t.getZ(l) * 2.3 + 1.7);
			n.copy(i).multiplyScalar(.8).lerp(c > .55 ? o : r, Math.min(1, s * 2.2)).lerp(a, Math.min(1, Math.max(0, s - .3) * 1.6) * .8), e.setXYZ(l, n.r, n.g, n.b);
		}
	}
	if (pe.length) {
		let e = me.attributes.color, t = me.attributes.position;
		for (let [n, r] of pe) for (let i = n; i < r; i++) {
			let n = .1 + .06 * at(t.getX(i) * 6.1, t.getY(i) * 5.3);
			e.setXYZ(i, n * 1.1, n, n * .8);
		}
	}
	if (fe.length) {
		let e = me.attributes.color, t = me.attributes.position, n = rt(z.grassMid), r = rt(z.grassDeep), i = new F();
		for (let [a, o] of fe) for (let s = a; s < o; s++) {
			let a = t.getY(s);
			i.copy(n).lerp(r, I.clamp(.55 + (u - a) * 1.5, .45, .95)), i.multiplyScalar(.55 + .4 * at(t.getX(s) * 2.1 + t.getZ(s), a * 3.1 + 1.3)), e.setXYZ(s, i.r, i.g, i.b);
		}
	}
	return me.setAttribute("topDist", new P(new Float32Array(me.attributes.position.count), 1)), me;
}
function Lt(e) {
	let t = Ie.low, n = e.seed ?? 0, r = St(e), i = r.courses[r.courses.length - 1], a = e.x0 - i.dxL, o = e.x1 + i.dxR, s = e.z0, l = e.z1 + i.dz, u = e.yTop + .03, d = 0, f = () => it(n * 8.31 + d++ * .719 + .6, e.x0 * .29 + e.yTop * 1.7 + 41.3), p = [];
	for (let e = 0, t = 1 + +(f() < .5); e < t; e++) p.push({
		s: f(),
		w: .035 + f() * .05,
		d: .2 + f() * .25
	});
	let m = [];
	for (let e = 0, t = 1 + Math.floor(f() * 2); e < t; e++) m.push({
		x: a + .2 + f() * (o - a - .4),
		w: .12 + f() * .18
	});
	let h = .32, g = [], _ = [], v = [], y = a + h + .08, b = o - h - .08, x = Math.max(0, b - y), S = x * (.45 + f() * .3), C = y + f() * (x - S), w = C + S, T = (e) => x < .3 ? 0 : jt(0, .22, Math.min(e - C, w - e)), E = [], D = (e, n, r, i, a, o, s) => {
		let c = Math.hypot(r - e, i - n), l = Math.max(2, Math.round(c / (t ? .14 : .07)));
		for (let t = 0; t < l; t++) {
			let c = t / l;
			E.push({
				x: e + (r - e) * c,
				z: n + (i - n) * c,
				nx: a,
				nz: o,
				side: s
			});
		}
	};
	D(a + h, l, o - h, l, 0, 1, "F");
	for (let e = 0; e < 5; e++) {
		let t = Math.PI / 2 - Math.PI / 2 * (e / 5);
		E.push({
			x: o - h + Math.cos(t) * h,
			z: l - h + Math.sin(t) * h,
			nx: Math.cos(t),
			nz: Math.sin(t),
			side: "C"
		});
	}
	D(o, l - h, o, s + h, 1, 0, "R");
	for (let e = 0; e < 5; e++) {
		let t = e / 5 * -(Math.PI / 2);
		E.push({
			x: o - h + Math.cos(t) * h,
			z: s + h + Math.sin(t) * h,
			nx: Math.cos(t),
			nz: Math.sin(t),
			side: "C"
		});
	}
	D(o - h, s, a + h, s, 0, -1, "B");
	for (let e = 0; e < 5; e++) {
		let t = -Math.PI / 2 - Math.PI / 2 * (e / 5);
		E.push({
			x: a + h + Math.cos(t) * h,
			z: s + h + Math.sin(t) * h,
			nx: Math.cos(t),
			nz: Math.sin(t),
			side: "C"
		});
	}
	D(a, s + h, a, l - h, -1, 0, "L");
	for (let e = 0; e < 5; e++) {
		let t = Math.PI - Math.PI / 2 * (e / 5);
		E.push({
			x: a + h + Math.cos(t) * h,
			z: l - h + Math.sin(t) * h,
			nx: Math.cos(t),
			nz: Math.sin(t),
			side: "C"
		});
	}
	let O = E.length, k = 2 * (o - a + l - s), A = E.map((e, t) => {
		let r = t / O, i = Math.max(0, e.nz) ** 2, c = Math.max(0, -e.nz) ** 2, u = e.nx * e.nx, d = i + c + u, f = at(r * k * 3.2 + n * 1.7, 1.3), h = ((.07 + .2 * f) * i + (.05 + .1 * f) * c + (.1 + .22 * f) * u) / d;
		h += .05 * (at(r * k * 9 + n, 8.8) - .5);
		for (let e of p) {
			let t = Math.abs((r - e.s + 1.5) % 1 - .5);
			h += e.d * At(t / e.w);
		}
		let g = 0;
		if (e.side === "F") {
			for (let t of m) g = Math.max(g, At((e.x - t.x) / t.w));
			g = Math.max(g, T(e.x));
		}
		return h = Math.min(h, .3 * Math.min(o - a, l - s), .3), h = I.lerp(h, -.015, g), {
			x: e.x - e.nx * h,
			z: e.z - e.nz * h,
			nx: e.nx,
			nz: e.nz,
			ov: g
		};
	}), j = 0, M = 0;
	for (let e of A) j += e.x, M += e.z;
	j /= O, M /= O;
	let ee = t ? [1, .5] : [
		1,
		.68,
		.36
	];
	for (let e of ee) for (let t of A) {
		let r = j + (t.x - j) * e, i = M + (t.z - M) * e;
		g.push(r, u + .03 * (1 - e * e), i);
		let a = (at(r * 5.3 + n, i * 5.3) - .5) * 1.7 + t.nx * e * .6, o = (at(r * 5.3 + 7.7, i * 5.3 + n) - .5) * 1.7 + t.nz * e * .6, s = Math.hypot(a, 1, o);
		_.push(a / s, 1 / s, o / s);
	}
	g.push(j, u + .03, M), _.push(0, 1, 0);
	let N = ee.length * O, te = 0;
	for (let e = 0; e < O; e++) {
		let t = A[e], n = A[(e + 1) % O];
		te += t.x * n.z - n.x * t.z;
	}
	let ne = (e, t, n) => te < 0 ? v.push(e, t, n) : v.push(e, n, t);
	for (let e = 0; e + 1 < ee.length; e++) for (let t = 0; t < O; t++) {
		let n = (t + 1) % O, r = e * O + t, i = e * O + n, a = (e + 1) * O + t, o = (e + 1) * O + n;
		ne(r, i, a), ne(i, o, a);
	}
	for (let e = 0; e < O; e++) ne((ee.length - 1) * O + e, (ee.length - 1) * O + (e + 1) % O, N);
	let re = v.length, ie = g.length / 3;
	for (let e of A) {
		let t = .035 + e.ov * (.06 + .08 * at(e.x * 3.7 + n, 3.3));
		for (let [n, r, i] of [[
			.025,
			.012,
			.75
		], [
			.04 + e.ov * .03,
			t,
			.3
		]]) {
			g.push(e.x + e.nx * n, u - r, e.z + e.nz * n);
			let t = Math.hypot(e.nx, i, e.nz);
			_.push(e.nx / t, i / t, e.nz / t);
		}
	}
	for (let e = 0; e < O; e++) {
		let t = (e + 1) % O, n = e, r = t, i = ie + e * 2, a = ie + t * 2;
		v.push(n, i, r, r, i, a, i, i + 1, a, a, i + 1, a + 1);
	}
	let F = new le();
	F.setAttribute("position", new c(g, 3)), F.setAttribute("normal", new c(_, 3)), F.setIndex(v);
	{
		let e = F.index.array, t = F.attributes.position.array, n = re, r = (n) => new B(t[e[n] * 3], t[e[n] * 3 + 1], t[e[n] * 3 + 2]), i = r(n), a = r(n + 1), o = r(n + 2), s = new B().subVectors(a, i).cross(new B().subVectors(o, i));
		if (s.x * A[0].nx + s.z * A[0].nz < 0) {
			let t = Array.from(e);
			for (let e = re; e < t.length; e += 3) {
				let n = t[e + 1];
				t[e + 1] = t[e + 2], t[e + 2] = n;
			}
			F.setIndex(t);
		}
	}
	Rt(F, u);
	let ae = F.attributes.color;
	for (let e = ie; e < g.length / 3; e++) ae.setXYZ(e, ae.getX(e) * .7, ae.getY(e) * .7, ae.getZ(e) * .7);
	let L = new Float32Array(F.attributes.position.count).fill(-1);
	for (let e = 0; e < ee.length; e++) for (let t = 0; t < O; t++) L[e * O + t] = -(2 - ee[e]);
	return L[N] = -2, F.setAttribute("topDist", new P(L, 1)), F;
}
function Rt(e, t) {
	let n = e.attributes.position, r = new Float32Array(n.count * 3), i = rt(z.grassTop), a = rt(z.grassMid), o = rt(z.grassDeep), s = rt(z.grassTip), c = new F();
	for (let e = 0; e < n.count; e++) {
		let l = n.getY(e), u = n.getX(e), d = n.getZ(e), f = t - l;
		if (f < .06) c.copy(i).lerp(s, I.clamp((at(u * .6, d * .6) - .35) * .9, 0, .45));
		else {
			let e = I.clamp(f / .55, 0, 1);
			c.copy(a).lerp(o, e), c.multiplyScalar(.62 + .55 * at(u * 1.3 + d * .9, l * .8 + 3.3));
		}
		r[e * 3] = c.r, r[e * 3 + 1] = c.g, r[e * 3 + 2] = c.b;
	}
	e.setAttribute("color", new P(r, 3));
}
function zt(e) {
	let t = Ut(Ot(e));
	t.clearGroups();
	let n = {
		o: e,
		grass: null,
		collars: [],
		pads: []
	}, r = Ht(n);
	if (e.cap !== !1) n.grass = It(e, n.collars);
	else if (e.pad !== !1 && !e.ends) {
		let t = Lt(e), i = (e.x0 + e.x1) / 2, a = null;
		for (let e of Bt) e !== n && e.grass && (!a || Math.abs((e.o.x0 + e.o.x1) / 2 - i) < Math.abs((a.o.x0 + a.o.x1) / 2 - i)) && (a = e);
		a ? (a.pads.push(t), r.add(a)) : n.grass = t;
	}
	for (let e of r) {
		let t = It(e.o, e.collars);
		if (e.pads.length) {
			let n = je([t, ...e.pads], !1);
			t.dispose(), t = n;
		}
		e.grass.copy(t), t.dispose();
	}
	return {
		rock: t,
		grass: n.grass
	};
}
var Bt = [], Vt = !1;
function Ht(e) {
	Vt || (Vt = !0, queueMicrotask(() => {
		Bt.length = 0, Vt = !1;
	}));
	let t = /* @__PURE__ */ new Set(), n = (e, t) => {
		let n = e.o, r = t.o;
		if (n.cap === !1 || r.z1 < n.z0 || r.z0 > n.z1) return !1;
		let i = r.yTop > n.yTop + .5 && r.yBottom < n.yTop - .01;
		if (i && Math.abs(n.x1 - r.x0) < .06) e.collars.push({
			kind: "wall",
			side: 1,
			xw: n.x1,
			h: r.yTop - n.yTop
		});
		else if (i && Math.abs(n.x0 - r.x1) < .06) e.collars.push({
			kind: "wall",
			side: -1,
			xw: n.x0,
			h: r.yTop - n.yTop
		});
		else if (Math.abs(r.yBottom - n.yTop) < .06 && r.x0 < n.x1 - .1 && r.x1 > n.x0 + .1) e.collars.push({
			kind: "base",
			x0: Math.max(n.x0, r.x0),
			x1: Math.min(n.x1, r.x1),
			z0: r.z0,
			z1: r.z1
		});
		else return !1;
		return !0;
	};
	for (let r of Bt) r.o.cap !== !1 && n(r, e) && r.grass && t.add(r), e.o.cap !== !1 && n(e, r);
	return Bt.push(e), t;
}
function Ut(e) {
	return e.attributes.uv && e.deleteAttribute("uv"), e;
}
//#endregion
//#region .research/plataformgame/src/render/foliage.js
var Wt = "\nuniform float uTime;\nvec3 windOffset(vec3 wpos, float h, float strength) {\n  float gust = smoothstep(0.55, 1.0, sin(uTime * 0.7 - wpos.x * 0.18 + wpos.z * 0.05) * 0.5 + 0.5);\n  float w = sin(uTime * 1.9 + wpos.x * 0.8 + wpos.z * 0.35) * 0.55 + sin(uTime * 3.7 + wpos.x * 1.9) * 0.2;\n  float amt = (w + gust * 1.3) * strength * h * h;\n  return vec3(amt, -abs(amt) * 0.35, amt * 0.35);\n}";
function Gt({ color: e = 16777215, wind: t = .25, vertexColors: n = !0, rim: r = .5, side: i = 2 } = {}) {
	let a = new x({
		color: e,
		gradientMap: Le(),
		vertexColors: n,
		side: i
	});
	return a.onBeforeCompile = (e) => {
		e.uniforms.uTime = Fe.uTime, e.uniforms.uWind = { value: t }, e.uniforms.uSunDirView = Fe.uSunDirView, e.uniforms.uRim = { value: r }, e.vertexShader = e.vertexShader.replace("#include <common>", `#include <common>\n${Wt}\nuniform float uWind;`).replace("#include <project_vertex>", "\nvec4 mvPosition = vec4( transformed, 1.0 );\n#ifdef USE_INSTANCING\n  mvPosition = instanceMatrix * mvPosition;\n#endif\n{\n  vec3 wp = (modelMatrix * mvPosition).xyz;\n  mvPosition.xyz += windOffset(wp, max(position.y, 0.0), uWind);\n}\nmvPosition = modelViewMatrix * mvPosition;\ngl_Position = projectionMatrix * mvPosition;"), !Ie.low && (e.fragmentShader = e.fragmentShader.replace("#include <common>", "#include <common>\nuniform vec3 uSunDirView; uniform float uRim;").replace("#include <opaque_fragment>", "\n{ vec3 nV = normalize(normal); vec3 vV = normalize(vViewPosition);\n  float fres = 1.0 - clamp(abs(dot(nV, vV)), 0.0, 1.0);\n  outgoingLight += diffuseColor.rgb * pow(fres, 3.0) * uRim * 0.6; }\n#include <opaque_fragment>"));
	}, a.customProgramCacheKey = () => Ie.low ? "windtoon-v2-lite" : "windtoon-v2", a;
}
function Kt(e = .5, t = .09, n = .12) {
	let r = new f(t, e, 1, 3);
	r.translate(0, e / 2, 0);
	let i = r.attributes.position;
	for (let t = 0; t < i.count; t++) {
		let r = i.getY(t) / e;
		i.setX(t, i.getX(t) * (1 - r * .92)), i.setZ(t, i.getZ(t) + r * r * n);
	}
	return r.computeVertexNormals(), r;
}
function qt(e = 0) {
	let t = [];
	for (let n = 0; n < 10; n++) {
		let r = n / 10 * Math.PI * 2 + e, i = Kt(.24 + (n * 37 + Math.round(e * 11)) % 10 / 10 * .26, .15, .12 + n % 3 * .06);
		i.rotateZ(Math.cos(r) * .45), i.rotateX(Math.sin(r) * .35), i.rotateY(r), t.push(i);
	}
	let n = je(t.map((e) => e.toNonIndexed()), !1), r = n.attributes.position, i = new Float32Array(r.count * 3), a = new F(z.grassDeep), o = new F(z.grassMid), s = new F(z.grassTip), c = new F();
	for (let e = 0; e < r.count; e++) {
		let t = I.clamp(r.getY(e) / .55, 0, 1);
		t < .5 ? c.copy(a).lerp(o, t * 2) : c.copy(o).lerp(s, (t - .5) * 2), i[e * 3] = c.r, i[e * 3 + 1] = c.g, i[e * 3 + 2] = c.b;
	}
	n.setAttribute("color", new P(i, 3)), n.deleteAttribute("uv"), n.computeVertexNormals();
	let l = n.attributes.normal;
	for (let e = 0; e < l.count; e++) l.setY(e, l.getY(e) * .3 + .9);
	return l.needsUpdate = !0, n;
}
var Jt = null;
function Yt(e) {
	let t = Jt ??= qt(.3);
	t.userData.persistent = !0;
	let n = Gt({
		wind: .35,
		rim: .4
	}), r = new u(t, n, e.length), i = new xe(), a = new s(), o = new B(), c = new oe();
	return e.forEach((e, t) => {
		c.set(0, t * 2.399 % (Math.PI * 2), 0), a.setFromEuler(c);
		let n = e.s ?? 1;
		o.set(n, n * (.85 + t * 7 % 5 * .08), n), i.compose(new B(e.x, e.y, e.z), a, o), r.setMatrixAt(t, i);
	}), r.instanceMatrix.needsUpdate = !0, r.castShadow = !1, r.receiveShadow = !0, r;
}
function Xt() {
	let e = [];
	for (let t = 0; t < 5; t++) {
		let n = new O(.09, 10, 6);
		n.scale(1, .32, .62), n.translate(.1, 0, 0), n.rotateY(t / 5 * Math.PI * 2), e.push(n);
	}
	let t = new O(.06, 10, 6);
	t.scale(1, .6, 1), t.translate(0, .025, 0);
	let n = new b(.014, .018, .5, 5);
	n.translate(0, -.25, 0);
	let r = new O(.06, 8, 5);
	r.scale(1.6, .25, .7), r.translate(.08, -.32, 0), r.rotateY(.6);
	let i = [
		...e,
		t,
		n,
		r
	].map((e) => {
		let t = e.index ? e.toNonIndexed() : e;
		return t.deleteAttribute("uv"), t;
	}), a = new F(1, 1, 1), o = new F(z.flowerYellow), s = new F(z.grassDeep);
	i.forEach((e, t) => {
		let n = t < 5 ? a : t === 5 ? o : s, r = new Float32Array(e.attributes.position.count * 3);
		for (let e = 0; e < r.length; e += 3) r[e] = n.r, r[e + 1] = n.g, r[e + 2] = n.b;
		e.setAttribute("color", new P(r, 3));
	});
	let c = je(i, !1);
	return c.translate(0, .5, 0), c;
}
var Zt = null;
function Qt(e, t = [
	z.flowerMagenta,
	z.flowerWhite,
	z.flowerYellow,
	z.flowerViolet,
	z.flowerOrange
]) {
	let n = Zt ??= Xt();
	n.userData.persistent = !0;
	let r = Gt({
		wind: .5,
		rim: .6,
		side: 0
	}), i = new u(n, r, e.length), a = new xe(), o = new s(), c = new oe(), l = new B(), d = new F();
	return e.forEach((e, n) => {
		c.set((n * 13 % 7 - 3) * .05, n * 1.7, (n * 5 % 7 - 3) * .06), o.setFromEuler(c);
		let r = (e.s ?? 1) * (.85 + n * 3 % 5 * .08);
		l.set(r, r * (.8 + n * 11 % 7 * .07), r), a.compose(new B(e.x, e.y, e.z), o, l), i.setMatrixAt(n, a), d.setHex(e.color ?? t[n % t.length]), i.setColorAt(n, d);
	}), r.onBeforeCompile = ((e) => (t) => {
		e(t), t.vertexShader = t.vertexShader.replace("#include <color_vertex>", "\nvColor = vec4( 1.0 );\n#ifdef USE_COLOR\n  vColor.rgb *= color;\n#endif\n#ifdef USE_INSTANCING_COLOR\n  float isPetal = step(0.95, min(color.r, min(color.g, color.b)));\n  vColor.rgb = mix(vColor.rgb, vColor.rgb * instanceColor.rgb, isPetal);\n#endif");
	})(r.onBeforeCompile), r.customProgramCacheKey = () => Ie.low ? "flower-v2-lite" : "flower-v2", i.instanceMatrix.needsUpdate = !0, i.instanceColor.needsUpdate = !0, i.castShadow = !0, i.receiveShadow = !0, i;
}
function $t({ count: e = 70, area: t = {
	x0: -16,
	x1: 16,
	y0: 0,
	y1: 8,
	z0: -4,
	z1: 5
} } = {}) {
	let n = new Float32Array(e * 3), r = new Float32Array(e);
	for (let i = 0; i < e; i++) n[i * 3] = t.x0 + Math.random() * (t.x1 - t.x0), n[i * 3 + 1] = t.y0 + Math.random() * (t.y1 - t.y0), n[i * 3 + 2] = t.z0 + Math.random() * (t.z1 - t.z0), r[i] = Math.random() * 100;
	let i = new le();
	i.setAttribute("position", new P(n, 3)), i.setAttribute("seed", new P(r, 1));
	let a = new o({
		uniforms: {
			uTime: Fe.uTime,
			uColor: { value: new F(16774832) },
			uPx: { value: 1 }
		},
		vertexShader: "\n      attribute float seed; uniform float uTime; uniform float uPx; varying float vA;\n      void main(){\n        vec3 p = position;\n        p.x += sin(uTime*0.4 + seed)*0.8 + uTime*0.25; p.x = mod(p.x + 16.0, 32.0) - 16.0;\n        p.y += sin(uTime*0.9 + seed*1.7)*0.4;\n        vec4 mv = modelViewMatrix * vec4(p,1.0);\n        gl_Position = projectionMatrix * mv;\n        vA = 0.55 + 0.45*sin(uTime*3.0 + seed*5.0);\n        gl_PointSize = uPx * (26.0 / -mv.z) * (0.6 + 0.4*vA);\n      }",
		fragmentShader: "\n      uniform vec3 uColor; varying float vA;\n      void main(){ vec2 d = gl_PointCoord - 0.5; float r = length(d);\n        float a = smoothstep(0.5, 0.0, r); a = a*a;\n        float cross = max(0.0, 1.0 - abs(d.x)*14.0) * smoothstep(0.5,0.0,abs(d.y)) + max(0.0, 1.0 - abs(d.y)*14.0) * smoothstep(0.5,0.0,abs(d.x));\n        gl_FragColor = vec4(uColor * (1.2 + cross), (a + cross*0.5) * vA); }",
		transparent: !0,
		depthWrite: !1,
		blending: 2
	}), s = new we(i, a);
	return s.frustumCulled = !1, {
		points: s,
		setPixelRatio: (e) => {
			a.uniforms.uPx.value = e;
		}
	};
}
//#endregion
//#region .research/plataformgame/src/render/jungleFlora.js
var en = "\nuniform float uTime;\nvec3 windOffset(vec3 wpos, float h, float strength) {\n  float gust = smoothstep(0.55, 1.0, sin(uTime * 0.6 - wpos.x * 0.16 + wpos.z * 0.05) * 0.5 + 0.5);\n  float w = sin(uTime * 1.6 + wpos.x * 0.7 + wpos.z * 0.35) * 0.5 + sin(uTime * 3.3 + wpos.x * 1.7 + wpos.y) * 0.2;\n  float amt = (w + gust * 1.1) * strength * h * h;\n  return vec3(amt, -abs(amt) * 0.3, amt * 0.4);\n}";
function tn({ wind: e = .2, rim: t = .5, translucency: n = .35, tint: r = !0, side: i = 2 } = {}) {
	let a = new x({
		color: 16777215,
		gradientMap: Le(),
		vertexColors: !0,
		side: i
	});
	return a.onBeforeCompile = (r) => {
		r.uniforms.uTime = Fe.uTime, r.uniforms.uWind = { value: e }, r.uniforms.uSunDirView = Fe.uSunDirView, r.uniforms.uRim = { value: t }, r.uniforms.uTrans = { value: n }, r.uniforms.uTransCol = { value: new F(z.grassTip) }, r.vertexShader = r.vertexShader.replace("#include <common>", `#include <common>\n${en}\nuniform float uWind;`).replace("#include <project_vertex>", "\nvec4 mvPosition = vec4( transformed, 1.0 );\n#ifdef USE_INSTANCING\n  mvPosition = instanceMatrix * mvPosition;\n#endif\n{\n  vec3 wp = (modelMatrix * mvPosition).xyz;\n  mvPosition.xyz += windOffset(wp, max(position.y, 0.0), uWind);\n}\nmvPosition = modelViewMatrix * mvPosition;\ngl_Position = projectionMatrix * mvPosition;"), !Ie.low && (r.fragmentShader = r.fragmentShader.replace("#include <common>", "#include <common>\nuniform vec3 uSunDirView; uniform float uRim; uniform float uTrans; uniform vec3 uTransCol;").replace("#include <opaque_fragment>", "\n{ vec3 nV = normalize(normal); vec3 vV = normalize(vViewPosition);\n  float fres = 1.0 - clamp(abs(dot(nV, vV)), 0.0, 1.0);\n  outgoingLight += diffuseColor.rgb * pow(fres, 3.0) * uRim * 0.6;\n  // back-lit leaves glow golden-green when the sun is behind them (subsurface fake)\n  float back = clamp(dot(-vV, uSunDirView), 0.0, 1.0);\n  float thru = clamp(-dot(nV, uSunDirView) , 0.0, 1.0);\n  outgoingLight += uTransCol * diffuseColor.rgb * (back * 0.6 + thru * 0.4) * uTrans; }\n#include <opaque_fragment>"));
	}, a.customProgramCacheKey = () => Ie.low ? "foliage-v2-lite" : "foliage-v2", a;
}
function nn(e, t, n) {
	let r = e.attributes.position, i = new Float32Array(r.count * 3), a = t.map((e) => new F(e)), o = new F();
	for (let e = 0; e < r.count; e++) {
		let t = I.clamp(r.getY(e) / n, 0, .999) * (a.length - 1), s = Math.floor(t);
		o.copy(a[s]).lerp(a[s + 1], t - s), i[e * 3] = o.r, i[e * 3 + 1] = o.g, i[e * 3 + 2] = o.b;
	}
	e.setAttribute("color", new P(i, 3));
}
function rn(e) {
	let t = e.index ? e.toNonIndexed() : e;
	for (let e of Object.keys(t.attributes)) e !== "position" && e !== "normal" && t.deleteAttribute(e);
	return t;
}
function an(e = 1, t = 9) {
	let n = [], r = [];
	for (let n = 0; n <= t; n++) {
		let i = n / t;
		r.push(new B(i * e, Math.sin(i * Math.PI * .85) * e * .42 - i * i * e * .12, 0));
	}
	for (let i = 1; i < t; i++) {
		let a = r[i], o = r[i + 1].clone().sub(a).normalize(), s = .2 * (1 - i / t * .75) * e;
		for (let e of [-1, 1]) {
			let t = new le(), r = new B(0, 0, e), i = a.clone().addScaledVector(r, s).addScaledVector(o, s * .45).add(new B(0, -s * .25, 0)), l = a.clone().addScaledVector(o, -s * .18), u = a.clone().addScaledVector(o, s * .3), d = a.clone().addScaledVector(r, s * .5).addScaledVector(o, s * .1).add(new B(0, s * .06, 0)), f = [
				l,
				d,
				i,
				l,
				i,
				u,
				u,
				i,
				d
			];
			t.setAttribute("position", new c(f.flatMap((e) => [
				e.x,
				e.y,
				e.z
			]), 3)), t.computeVertexNormals(), n.push(t);
		}
	}
	let i = new he(r);
	return n.push(rn(new me(i, t, .018 * e, 4, !1))), je(n.map(rn), !1);
}
function on(e = 9, t = .95) {
	let n = [];
	for (let r = 0; r < e; r++) {
		let i = an(t * (.8 + r * 37 % 10 / 45), 9);
		i.rotateZ(.25 + r * 13 % 5 * .06), i.rotateY(r / e * Math.PI * 2 + r % 2 * .2), n.push(i);
	}
	let r = je(n, !1);
	nn(r, [
		z.leafDark,
		z.grassMid,
		z.grassTop,
		z.grassTip
	], .55);
	let i = r.attributes.normal;
	for (let e = 0; e < i.count; e++) i.setY(e, i.getY(e) * .4 + .8);
	return r;
}
function sn(e = 5, t = 1) {
	let n = [];
	for (let r = 0; r < e; r++) {
		let i = t * (.75 + r * 7 % 5 * .08), a = i * .55, o = [], s = [];
		for (let e = 0; e <= 8; e++) {
			let t = e / 8, n = Math.sin(t ** .8 * Math.PI) * a * (t < .15 ? .7 : 1), r = Math.sin(t * Math.PI * .7) * i * .28 - t * t * i * .2, s = t * i;
			for (let e of [
				-1,
				0,
				1
			]) o.push(s, r + (e === 0 ? .03 * i : -.05 * i * Math.abs(e)), e * n * .5);
		}
		for (let e = 0; e < 8; e++) for (let t = 0; t < 2; t++) {
			let n = e * 3 + t, r = n + 1, i = n + 3, a = n + 4;
			s.push(n, i, r, r, i, a);
		}
		let l = new le();
		l.setAttribute("position", new c(o, 3)), l.setIndex(s), l.computeVertexNormals();
		let u = new b(.018 * t, .03 * t, .55 * t, 5);
		u.translate(0, .27 * t, 0), u.rotateZ(-.35), l.translate(0, 0, 0), l.rotateZ(.5 + r * 3 % 4 * .1), l.translate(.16 * t, .5 * t, 0);
		let d = je([rn(l), rn(u)], !1);
		d.rotateY(r / e * Math.PI * 2 + r * .4), n.push(d);
	}
	let r = je(n, !1);
	return nn(r, [
		z.leafDark,
		z.leafTeal,
		z.grassMid,
		z.grassTop
	], 1.2 * t), r;
}
function cn(e, t, { yawJitter: n = !0, tintVar: r = .12 } = {}) {
	let i = new xe(), a = new s(), o = new oe(), c = new B(), l = new F();
	t.forEach((t, s) => {
		o.set((s * 13 % 7 - 3) * .03, n ? s * 2.399 : t.ry || 0, (s * 5 % 7 - 3) * .04), a.setFromEuler(o);
		let u = t.s ?? 1;
		c.set(u, u * (.9 + s * 11 % 5 * .05), u), i.compose(new B(t.x, t.y, t.z), a, c), e.setMatrixAt(s, i);
		let d = 1 - r / 2 + s * 29 % 11 / 10 * r;
		l.setRGB(d, d * (1 + (s % 3 - 1) * .03), d), t.dark && l.multiplyScalar(t.dark), e.setColorAt(s, l);
	}), e.instanceMatrix.needsUpdate = !0, e.instanceColor && (e.instanceColor.needsUpdate = !0);
}
var ln = null, un = null;
function dn(e, t = {}) {
	(ln ??= on()).userData.persistent = !0;
	let n = new u(ln, tn({
		wind: .28,
		translucency: .4
	}), e.length);
	return cn(n, e, t), n.castShadow = !0, n.receiveShadow = !0, n;
}
function fn(e, t = {}) {
	(un ??= sn(5, 1)).userData.persistent = !0;
	let n = new u(un, tn({
		wind: .16,
		translucency: .5,
		rim: .55
	}), e.length);
	return cn(n, e, t), n.castShadow = !0, n.receiveShadow = !0, n;
}
function pn(e) {
	let t = [], n = new O(.07, 6, 4);
	n.scale(1.4, .25, .8), e.forEach((e, r) => {
		let i = e.len ?? 2, a = [];
		for (let t = 0; t <= 8; t++) {
			let n = t / 8;
			a.push(new B(e.x + Math.sin(n * 3 + r) * .12, e.y - n * i, e.z + Math.cos(n * 2 + r) * .06));
		}
		let o = new he(a), s = rn(new me(o, 10, .03, 4, !1));
		t.push(s);
		for (let e = 1; e < 9; e++) {
			let i = e / 9, a = o.getPoint(i), s = n.clone();
			s.rotateZ((e % 2 ? 1 : -1) * .6), s.rotateY(e * 1.3 + r), s.translate(a.x + (e % 2 ? .07 : -.07), a.y, a.z + .03), t.push(rn(s));
		}
	});
	let r = je(t, !1), i = r.attributes.position, a = new Float32Array(i.count * 3), o = new F(z.leafDark), s = new F(z.grassTop), c = new F();
	for (let e = 0; e < i.count; e++) {
		let t = e * 7 % 13 / 13;
		c.copy(o).lerp(s, .35 + t * .5), a[e * 3] = c.r, a[e * 3 + 1] = c.g, a[e * 3 + 2] = c.b;
	}
	r.setAttribute("color", new P(a, 3));
	let l = tn({
		wind: 0,
		translucency: .3
	}), u = l.onBeforeCompile;
	l.onBeforeCompile = (e) => {
		u(e), e.vertexShader = e.vertexShader.replace("mvPosition = modelViewMatrix * mvPosition;", "\n  mvPosition.x += sin(uTime * 1.3 + mvPosition.x * 0.8) * 0.06 * clamp(-mvPosition.y * 0.0 + 1.0, 0.0, 1.0);\n  mvPosition = modelViewMatrix * mvPosition;");
	}, l.customProgramCacheKey = () => Ie.low ? "vines-v2-lite" : "vines-v2";
	let d = new V(r, l);
	return d.castShadow = !0, d;
}
function mn(e, { segment: t = 40 } = {}) {
	let n = new w(), r = new o({
		uniforms: {
			uTime: Fe.uTime,
			uColor: { value: new F(z.godRay) }
		},
		vertexShader: "varying vec2 vUv; varying float vSeed; attribute float seed;\n      void main(){ vUv = uv; vSeed = seed; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",
		fragmentShader: "uniform float uTime; uniform vec3 uColor; varying vec2 vUv; varying float vSeed;\n      void main(){\n        float edge = smoothstep(0.0, 0.35, vUv.x) * smoothstep(1.0, 0.65, vUv.x);\n        float fall = smoothstep(0.0, 0.25, vUv.y) * smoothstep(1.0, 0.55, vUv.y);\n        float streak = 0.75 + 0.25 * sin(vUv.x * 18.0 + vSeed * 7.0 + uTime * 0.25);\n        float flick = 0.8 + 0.2 * sin(uTime * 0.7 + vSeed * 11.0);\n        float a = edge * fall * streak * flick * 0.22;\n        gl_FragColor = vec4(uColor * a, a);\n      }",
		transparent: !0,
		depthWrite: !1,
		blending: 2,
		side: 2,
		fog: !1
	}), i = /* @__PURE__ */ new Map(), a = new xe(), l = new s(), u = new oe(), d = new B(1, 1, 1), p = new B();
	for (let n of e) {
		let e = new f(n.w ?? 3, n.h ?? 20, 1, 1);
		e.translate(0, -(n.h ?? 20) / 2, 0), e.setAttribute("seed", new c([
			,
			,
			,
			,
		].fill(n.seed ?? Math.random()), 1)), e.applyMatrix4(a.compose(p.set(n.x, n.y, n.z), l.setFromEuler(u.set(0, 0, n.tilt ?? .45)), d));
		let r = Math.floor(n.x / t);
		i.has(r) || i.set(r, []), i.get(r).push(e);
	}
	for (let e of i.values()) {
		let t = e.length === 1 ? e[0] : je(e, !1);
		t.computeBoundingSphere();
		let i = new V(t, r);
		i.renderOrder = 5, i.matrixAutoUpdate = !1, n.add(i);
	}
	return n;
}
function hn(e = 6, t = {
	x0: -10,
	x1: 10,
	y0: 1,
	y1: 5,
	z0: -2,
	z1: 3
}) {
	let n = new f(.22, .18);
	n.translate(.11, 0, 0);
	let r = new o({
		uniforms: {
			uA: { value: new F(2078975) },
			uB: { value: new F(666250) }
		},
		vertexShader: "varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",
		fragmentShader: "uniform vec3 uA; uniform vec3 uB; varying vec2 vUv;\n      void main(){ vec2 p = vUv - vec2(0.0, 0.5); float r = length(p * vec2(1.0, 1.3));\n        if (r > 0.62) discard; vec3 c = mix(uA, uB, smoothstep(0.25, 0.6, r)); c = mix(c, vec3(0.05), smoothstep(0.52, 0.6, r));\n        gl_FragColor = vec4(c, 1.0);\n        #include <colorspace_fragment>\n      }",
		side: 2
	}), i = [], a = new w();
	for (let o = 0; o < e; o++) {
		let s = new w(), c = new V(n, r), l = new V(n, r);
		l.scale.x = -1, s.add(c, l), a.add(s), i.push({
			b: s,
			l: c,
			r: l,
			ph: o * 1.7,
			cx: I.lerp(t.x0, t.x1, (o + .5) / e),
			cy: I.lerp(t.y0, t.y1, o * 37 % 10 / 10),
			cz: I.lerp(t.z0, t.z1, o * 53 % 10 / 10)
		});
	}
	function s(e) {
		for (let t of i) {
			let n = e * .5 + t.ph;
			t.b.position.set(t.cx + Math.sin(n) * 1.6, t.cy + Math.sin(n * 2.3) * .5, t.cz + Math.cos(n * .9) * .8), t.b.rotation.y = Math.atan2(Math.cos(n) * 1.6, -Math.sin(n * .9) * .8);
			let r = Math.sin(e * 16 + t.ph * 3) * 1.1;
			t.l.rotation.y = r, t.r.rotation.y = -r, t.b.rotation.x = -.4;
		}
	}
	return {
		group: a,
		update: s
	};
}
//#endregion
//#region .research/plataformgame/src/render/env/envAssets.js
var gn = [
	"env_canopy_wall_a",
	"env_canopy_wall_b",
	"env_canopy_far",
	"env_liana_curtain",
	"env_liana_curtain_b",
	"env_understory_trees",
	"env_fern_cluster_bg",
	"env_palm_cluster",
	"env_fg_leaves",
	"env_fg_leaves_b",
	"env_fg_leaves_c",
	"env_fg_hang",
	"env_shore_plants",
	"env_island_mid",
	"env_giant_trunk",
	"env_strangler_fig",
	"env_snag",
	"env_temple_far",
	"env_ruin_wall_mid",
	"env_rocks_shore",
	"env_cliff_falls",
	"env_cliff_falls_lo",
	"env_temple_ruin",
	"env_ruin_gate",
	"env_ruin_arch"
], _n = /* @__PURE__ */ new Map(), vn = /* @__PURE__ */ new Map(), yn = new Pe();
function bn(e, t) {
	if (!e || e.array instanceof Float32Array) return e;
	let n = new Float32Array(e.count * t);
	for (let r = 0; r < e.count; r++) n[r * t] = e.getX(r), t > 1 && (n[r * t + 1] = e.getY(r)), t > 2 && (n[r * t + 2] = e.getZ(r));
	return new P(n, t);
}
function xn(e, t) {
	let n = [];
	return t.scene.updateMatrixWorld(!0), t.scene.traverse((e) => {
		if (!e.isMesh) return;
		let t = e.geometry.clone();
		if (t.setAttribute("position", bn(t.attributes.position, 3)), t.attributes.normal && t.setAttribute("normal", bn(t.attributes.normal, 3)), t.applyMatrix4(e.matrixWorld), t.attributes.normal) {
			let e = t.attributes.normal, n = new B();
			for (let t = 0; t < e.count; t++) n.fromBufferAttribute(e, t).normalize(), e.setXYZ(t, n.x, n.y, n.z);
		}
		t.computeBoundingBox(), t.computeBoundingSphere(), n.push({
			name: e.name,
			geometry: t,
			leaves: /Leaves$/.test(e.name)
		});
	}), n;
}
async function Sn(e = gn) {
	await Promise.all(e.map((e) => {
		if (_n.has(e)) return null;
		if (vn.has(e)) return vn.get(e);
		let t = Me(yn, e).then((t) => _n.set(e, xn(e, t))).catch((t) => {
			console.warn(`[env] missing ${e}`, t?.message ?? t), _n.set(e, []);
		}).finally(() => vn.delete(e));
		return vn.set(e, t), t;
	}));
	let t = /* @__PURE__ */ new Map();
	for (let n of e) t.set(n, _n.get(n) ?? []);
	return t;
}
function Cn(e) {
	return _n.get(e) ?? [];
}
function wn(e, t) {
	_n.set(e, t);
}
var Tn = /* @__PURE__ */ new Map();
function En(e = "high") {
	let t = e === "low" ? "lo" : "hi";
	if (Tn.has(t)) return Tn.get(t);
	let n = Ae(`textures/${e === "low" ? "env_leaves_lo" : "env_leaves"}.png`, `/assets/mara-demo/assets/textures/${e === "low" ? "env_leaves_lo" : "env_leaves"}.png`).then((e) => new pe().loadAsync(e).finally(() => URL.revokeObjectURL(e))).then((t) => (t.flipY = !1, t.colorSpace = "", t.anisotropy = e === "high" ? 4 : 2, t.generateMipmaps = !0, t.minFilter = de, t.magFilter = te, t.needsUpdate = !0, t)).catch((e) => (console.warn("[env] leaf atlas missing", e?.message ?? e), null));
	return Tn.set(t, n), n;
}
//#endregion
//#region .research/plataformgame/src/render/env/envMaterials.js
var Dn = {
	uBackSunView: { value: new B(-.4, .5, -.75) },
	uWind: { value: 1 }
};
function On(e = {}) {
	let t = e.mul instanceof F ? e.mul : new F().setScalar(e.mul ?? 1);
	return {
		uGradeSat: { value: e.sat ?? 1 },
		uGradeMul: { value: t },
		uGradeLift: { value: new F(e.liftColor ?? z.fog).multiplyScalar(e.lift ?? 0) },
		uMistColor: { value: new F(e.mistColor ?? z.fog) },
		uMist: { value: new B(e.mist ?? 0, e.mistY?.[0] ?? -3, e.mistY?.[1] ?? 4) },
		uKiss: { value: new be(e.kiss ?? .3, e.cool ?? .35) }
	};
}
var kn = "\nuniform float uGradeSat; uniform vec3 uGradeMul; uniform vec3 uGradeLift; uniform vec3 uMistColor; uniform vec3 uMist;\nuniform vec2 uKiss;\nvarying float vEnvY;", An = "\n{\n  float l = dot(gl_FragColor.rgb, vec3(0.2126, 0.7152, 0.0722));\n  gl_FragColor.rgb = mix(vec3(l), gl_FragColor.rgb, uGradeSat) * uGradeMul + uGradeLift;\n  float m = uMist.x * (1.0 - smoothstep(uMist.y, uMist.z, vEnvY));\n  gl_FragColor.rgb = mix(gl_FragColor.rgb, uMistColor, m);\n}", jn = "\nuniform float uTime; uniform float uWind; uniform vec4 uSway; // amp, heightRef, flutter, y0\nvarying float vEnvY;\nvec4 envWorld(vec3 p) {\n#ifdef USE_INSTANCING\n  return modelMatrix * instanceMatrix * vec4(p, 1.0);\n#else\n  return modelMatrix * vec4(p, 1.0);\n#endif\n}";
function Mn(e, t, { sway: n = null } = {}) {
	Object.assign(e.uniforms, t), e.uniforms.uTime = Fe.uTime, e.uniforms.uWind = Dn.uWind, e.uniforms.uBackSunView = Dn.uBackSunView, e.uniforms.uSway = { value: new ee(n?.amp ?? 0, n?.h ?? 10, n?.flutter ?? 0, n?.y0 ?? 0) }, e.vertexShader = e.vertexShader.replace("#include <common>", `#include <common>\n${jn}`).replace("#include <begin_vertex>", "#include <begin_vertex>\n{\n  vec3 wo = envWorld(vec3(0.0)).xyz;\n  float h = clamp((position.y - uSway.w) / uSway.y, 0.0, 1.5);\n  float ph = wo.x * 0.13 + wo.z * 0.07;\n  float gust = smoothstep(0.35, 1.0, sin(uTime * 0.4 + wo.x * 0.02) * 0.5 + 0.5);\n  float s = (sin(uTime * 1.05 + ph + position.x * 0.12) * 0.6 + sin(uTime * 2.1 + ph * 1.7) * 0.25) * (0.6 + gust * 0.8);\n  transformed.x += s * uSway.x * h * h * uWind;\n  transformed.z += cos(uTime * 0.9 + ph) * uSway.x * 0.3 * h * h * uWind;\n  #ifdef ENV_LEAVES\n  float fl = sin(uTime * 4.3 + dot(position, vec3(2.1, 1.3, 1.7)));\n  transformed += normal * fl * uSway.z * uWind;\n  #endif\n}").replace("#include <project_vertex>", "#include <project_vertex>\n  vEnvY = envWorld(transformed).y;"), e.fragmentShader = e.fragmentShader.replace("#include <common>", `#include <common>\n${kn}\nuniform vec3 uBackSunView;`).replace("#include <color_fragment>", "\n#if defined( USE_COLOR_ALPHA )\n  diffuseColor.rgb *= vColor.rgb; float envExpo = vColor.a < 0.03 ? 0.3 : vColor.a;\n#elif defined( USE_COLOR )\n  diffuseColor.rgb *= vColor; float envExpo = 0.5;\n#else\n  float envExpo = 0.5;\n#endif").replace("#include <tonemapping_fragment>", `${An}\n#include <tonemapping_fragment>`);
}
function Nn(e, { rim: t = .45, sheen: n = .12, sway: r = null, key: i = "" } = {}) {
	let a = U({
		vertexColors: !0,
		rim: t,
		sheen: n
	}), o = a.onBeforeCompile;
	a.onBeforeCompile = (t, n) => {
		o(t, n), Mn(t, e, { sway: r });
	};
	let s = a.customProgramCacheKey;
	return a.customProgramCacheKey = () => `${s()}-envsolid`, a.userData.grade = e, a;
}
function Pn(e, t = {}) {
	let n = U({
		vertexColors: !0,
		rim: t.rim ?? .6,
		sheen: .1,
		map: t.map,
		side: 2
	});
	n.alphaTest = t.alphaTest ?? .45, n.alphaToCoverage = !!globalThis.__ENV_A2C, n.defines = { ENV_LEAVES: "" };
	let r = t.trans ?? .35, i = n.onBeforeCompile;
	n.onBeforeCompile = (n, a) => {
		i(n, a), Mn(n, e, { sway: t.sway }), n.uniforms.uTrans = { value: r }, n.uniforms.uTransColor = { value: new F(z.grassTip).lerp(new F(z.sunGlow), .35) }, n.fragmentShader = n.fragmentShader.replace("#include <common>", "#include <common>\nuniform float uTrans; uniform vec3 uTransColor;").replace("#include <map_fragment>", "\nfloat envEdge = 0.0;\nfloat envLod = 0.0;\nfloat envEdgeSun = 0.4;\n#if defined( USE_MAP ) && defined( USE_COLOR_ALPHA )\n{\n  // merged solid parts (trunks, stone) carry vertex alpha 0: opaque, untextured\n  float solidPart = 1.0 - step(0.03, vColor.a);\n  vec4 tx = texture2D(map, vMapUv);\n  vec2 ts = vec2(textureSize(map, 0));\n  vec2 dx = dFdx(vMapUv * ts), dy = dFdy(vMapUv * ts);\n  float lod = max(0.0, 0.5 * log2(max(dot(dx, dx), dot(dy, dy))));\n  envLod = lod;\n  tx.a *= 1.0 + lod * 0.28;   // keep coverage stable down the mip chain (Golus-style)\n  tx = mix(tx, vec4(1.0, 0.0, 1.0, 1.0), solidPart);\n  diffuseColor *= vec4(tx.rrr, tx.a);\n  envEdge = tx.g;\n  // which side of the silhouette is this edge on? the edge band rises toward the cut-out, so its screen gradient\n  // points outward: only edges facing the (upper-left) sun get the golden rim — no omnidirectional halo (critic r4)\n  vec2 eg = vec2(dFdx(tx.g), dFdy(tx.g));\n  float egl = length(eg);\n  vec2 sun2 = normalize(uBackSunView.xy + vec2(1e-4));\n  envEdgeSun = egl > 1e-3 ? smoothstep(-0.05, 0.75, dot(eg / egl, sun2)) : 0.25;\n}\n#endif").replace("#include <normal_fragment_begin>", De.normal_fragment_begin.replace(/normal \*= faceDirection;/, "")).replace("#include <opaque_fragment>", "\n{\n  vec3 vV = normalize(vViewPosition);\n  float toward = clamp(dot(-vV, uBackSunView), 0.0, 1.0);\n  float tr = uTrans * envExpo * (0.3 + 0.7 * pow(toward, 3.0));\n  outgoingLight += uTransColor * diffuseColor.rgb * tr * 2.2;\n  // colour script: cool jade interiors, golden sun-kissed crowns\n  outgoingLight = mix(outgoingLight, outgoingLight * vec3(0.62, 0.86, 0.92), (1.0 - envExpo) * uKiss.y);\n  outgoingLight += vec3(1.0, 0.72, 0.32) * uKiss.x * envExpo * envExpo * (0.35 + diffuseColor.g);\n  // golden rim on sun-side leaf silhouettes\n  // (fades out down the mip chain: distant crowns must not read as outlined cut-outs)\n  outgoingLight += vec3(1.0, 0.8, 0.45) * envEdge * envEdgeSun * smoothstep(0.35, 0.9, envExpo) * uKiss.x * 1.5 * (0.5 + 0.5 * toward)\n    * (1.0 - smoothstep(0.8, 2.2, envLod));\n}\n#include <opaque_fragment>");
	};
	let a = n.customProgramCacheKey;
	return n.customProgramCacheKey = () => `${a()}-envleaf`, n.userData.grade = e, n;
}
//#endregion
//#region .research/plataformgame/src/render/env/layers.js
function Fn(e) {
	let t = e >>> 0 || 1;
	return () => (t = t * 1664525 + 1013904223 >>> 0) / 4294967296;
}
var In = (e, t, n) => e + (t - e) * n, Ln = {
	env_canopy_wall_a: {
		amp: .16,
		h: 22,
		flutter: .03
	},
	env_canopy_wall_b: {
		amp: .16,
		h: 22,
		flutter: .03
	},
	env_canopy_far: {
		amp: .1,
		h: 25,
		flutter: 0
	},
	env_liana_curtain: {
		amp: .35,
		h: -14,
		flutter: .04,
		y0: 0
	},
	env_liana_curtain_b: {
		amp: .35,
		h: -14,
		flutter: .04,
		y0: 0
	},
	env_understory_trees: {
		amp: .1,
		h: 9,
		flutter: .03
	},
	env_fern_cluster_bg: {
		amp: .08,
		h: 2.5,
		flutter: .03
	},
	env_palm_cluster: {
		amp: .25,
		h: 11,
		flutter: .04
	},
	env_fg_leaves: {
		amp: .1,
		h: 4,
		flutter: .02
	},
	env_fg_leaves_b: {
		amp: .1,
		h: 4,
		flutter: .02
	},
	env_fg_leaves_c: {
		amp: .1,
		h: 4,
		flutter: .02
	},
	env_fg_hang: {
		amp: .12,
		h: -5,
		flutter: .02,
		y0: 0
	},
	env_shore_plants: {
		amp: .07,
		h: 2.5,
		flutter: .02
	},
	env_island_mid: {
		amp: .06,
		h: 5,
		flutter: .02
	},
	env_giant_trunk: {
		amp: .05,
		h: 30,
		flutter: .02
	},
	env_strangler_fig: {
		amp: .05,
		h: 30,
		flutter: .02
	},
	env_snag: {
		amp: .03,
		h: 20,
		flutter: .02
	},
	env_ruin_wall_mid: {
		amp: .04,
		h: 8,
		flutter: .02
	},
	env_cliff_falls: {
		amp: .05,
		h: 26,
		flutter: .02
	},
	env_temple_far: {
		amp: 0,
		h: 20,
		flutter: 0
	}
}, Rn = {
	fg: {
		sat: .62,
		mul: .6,
		lift: .012,
		mist: 0,
		kiss: .1,
		cool: .45
	},
	shore: {
		sat: .95,
		mul: .78,
		lift: 0,
		mist: .1,
		mistY: [-3.4, -1.5],
		kiss: .25,
		cool: .4
	},
	near: {
		sat: .72,
		mul: .5,
		lift: 0,
		mist: .12,
		mistY: [-3.4, -.5],
		kiss: .35,
		cool: .4
	},
	mid: {
		sat: .65,
		mul: .52,
		lift: .02,
		mist: .28,
		mistY: [-3.2, 2.5],
		kiss: .35,
		cool: .45
	},
	back: {
		sat: .6,
		mul: .56,
		lift: .03,
		mist: .32,
		mistY: [-3, 5],
		kiss: .4,
		cool: .4
	},
	far: {
		sat: .55,
		mul: .52,
		lift: .04,
		mist: .28,
		mistY: [-3, 7],
		kiss: .35,
		cool: .35
	},
	landmark: {
		sat: .4,
		mul: .3,
		lift: 0,
		mist: .08,
		mistY: [-3, 4],
		kiss: .2,
		cool: .2
	},
	midlow: {
		sat: .9,
		mul: .36,
		lift: 0,
		mist: 0,
		mistY: [-3.2, -1],
		kiss: .4,
		cool: .5
	},
	landmarkMid: {
		sat: .35,
		mul: .4,
		lift: .015,
		mist: .1,
		mistY: [-3, 3],
		kiss: .25,
		cool: .3
	},
	cliff: {
		sat: .62,
		mul: .48,
		lift: 0,
		mist: .18,
		mistY: [-3, 3],
		kiss: .4,
		cool: .45
	},
	palmNear: {
		sat: .5,
		mul: .44,
		lift: 0,
		mist: .12,
		mistY: [-3.4, -.5],
		kiss: .22,
		cool: .45
	},
	palmMidlow: {
		sat: .62,
		mul: .34,
		lift: 0,
		mist: 0,
		mistY: [-3.2, -1],
		kiss: .25,
		cool: .5
	}
}, zn = { "1-1": [{
	asset: "env_strangler_fig",
	x: 97.3,
	z: -22.5,
	s: .62,
	ry: 2.4
}] }, Bn = {
	env_ruin_gate: 1.55,
	env_ruin_arch: 1.6
}, Vn = {
	low: {
		far: .5,
		back: 1,
		mid: .5,
		midlow: 1,
		palmMidlow: .7,
		near: .6,
		palmNear: .6,
		shore: .4,
		fg: 1
	},
	med: {
		far: .85,
		back: 1,
		mid: .95,
		near: 1,
		shore: 1,
		fg: 1
	},
	high: {}
}, Hn = {
	env_canopy_wall_a: {
		to: "env_canopy_far",
		sx: .85,
		sy: .9
	},
	env_canopy_wall_b: {
		to: "env_canopy_far",
		sx: .85,
		sy: .95
	},
	env_cliff_falls: {
		to: "env_cliff_falls_lo",
		sx: 1,
		sy: 1,
		tiers: ["low"]
	}
}, Un = {
	low: /* @__PURE__ */ new Set([
		"back",
		"mid",
		"near",
		"cliff"
	]),
	med: /* @__PURE__ */ new Set(["back"]),
	high: /* @__PURE__ */ new Set()
}, Wn = class {
	constructor(e, { grade: t, chunk: n = 0, atlas: r, tier: i, mat: a = {}, vault: o = null }) {
		this.name = e, this.vault = o, this.tier = i, this.keep = Vn[i]?.[e] ?? 1, this.thin = Fn(e.length * 977 + 31), this.grade = On(t), this.chunk = n, this.atlas = r, this.matOpts = a, this.items = /* @__PURE__ */ new Map(), this.mats = /* @__PURE__ */ new Map();
	}
	place(e, t, n, r, i = {}) {
		if (this.vault?.(t, r)) return !1;
		if (Un[this.tier]?.has(this.name) && Hn[e] && (!Hn[e].tiers || Hn[e].tiers.includes(this.tier)) && Cn(Hn[e].to).length) {
			let t = Hn[e];
			i = {
				...i,
				sx: (i.sx ?? i.s ?? 1) * t.sx,
				sy: (i.sy ?? i.s ?? 1) * t.sy,
				sz: i.sz ?? i.s ?? 1
			}, e = t.to;
		}
		if (!Cn(e).length || this.keep < 1 && !i.landmark && this.thin() > this.keep) return !1;
		let a = i.s ?? 1, o = new xe().compose(new B(t, n, r), new s().setFromEuler(new oe(i.rx ?? 0, i.ry ?? 0, i.rz ?? 0, "ZYX")), new B(i.sx ?? a, i.sy ?? a, i.sz ?? a)), c = new F().setScalar(i.tint ?? 1);
		return i.hue && c.multiply(new F(i.hue)), this.items.has(e) || this.items.set(e, []), this.items.get(e).push({
			m: o,
			c,
			x: t
		}), !0;
	}
	material(e, t) {
		let n = `${e}|${t}`;
		if (!this.mats.has(n)) {
			let r = Ln[e], i = this.matOpts, a = t ? Pn(this.grade, {
				map: this.atlas,
				sway: r,
				trans: i.trans ?? .4,
				rim: i.rim ?? .6
			}) : Nn(this.grade, {
				sway: e === "env_liana_curtain" ? r : null,
				rim: i.solidRim ?? .45
			});
			this.mats.set(n, a);
		}
		return this.mats.get(n);
	}
	build(e, t) {
		for (let [n, r] of this.items) {
			let i = Cn(n), a = /* @__PURE__ */ new Map();
			for (let e of r) {
				let t = this.chunk ? Math.floor((e.x + this.chunk / 2) / this.chunk) : 0;
				a.has(t) || a.set(t, []), a.get(t).push(e);
			}
			for (let r of i) if (!r.leaves || this.atlas) for (let [, i] of a) {
				let a = new u(r.geometry, this.material(n, r.leaves), i.length);
				i.forEach((e, t) => {
					a.setMatrixAt(t, e.m), a.setColorAt(t, e.c);
				}), a.instanceMatrix.needsUpdate = !0, a.instanceColor && (a.instanceColor.needsUpdate = !0), a.computeBoundingBox(), a.computeBoundingSphere(), a.castShadow = !1, a.receiveShadow = !1, a.name = `env:${this.name}:${n}:${r.name}`, e.add(a);
				let o = (r.geometry.index ? r.geometry.index.count : r.geometry.attributes.position.count) / 3 * i.length;
				t.meshes++, t.instances += i.length, t.tris += o, t.perLayer[this.name] = (t.perLayer[this.name] ?? 0) + o;
				let s = `${this.name}:${n.replace("env_", "")}`;
				t.perAsset[s] = (t.perAsset[s] ?? 0) + o;
			}
		}
	}
};
function Gn(e) {
	let t = e.width ?? e.map.w, n = ke(e.map, 1), r = n.filter((e) => e.yBottom === 0).map((e) => ({
		x0: e.x0,
		x1: e.x1,
		top: e.yTop
	})).sort((e, t) => e.x0 - t.x0), i = [], a = -30;
	for (let e of r) e.x0 > a + .5 && i.push({
		x0: a,
		x1: e.x0
	}), a = Math.max(a, e.x1);
	a < t + 30 && i.push({
		x0: a,
		x1: t + 30
	});
	let o = (e) => {
		for (let t of r) if (e >= t.x0 && e <= t.x1) return t.top;
		return null;
	}, s = new Float32Array(t);
	for (let n = 0; n < t; n++) for (let t = e.map.h - 1; t >= 0; t--) if (e.map.get(n, t) !== 0) {
		s[n] = t + 1;
		break;
	}
	let c = [];
	for (let n = 0; n < t; n++) {
		let t = [];
		for (let r = 0; r < e.map.h; r++) e.map.get(n, r) !== 0 && e.map.get(n, r + 1) === 0 && t.push(r + 1);
		c.push(t);
	}
	let l = (e, n) => {
		let r = /* @__PURE__ */ new Set();
		for (let i = Math.max(0, Math.floor(e - n)); i <= Math.min(t - 1, Math.ceil(e + n)); i++) for (let e of c[i]) r.add(e);
		return [...r];
	}, u = (e, n = 9) => {
		let r = 3;
		for (let i = Math.max(0, Math.floor(e - n)); i <= Math.min(t - 1, Math.ceil(e + n)); i++) r = Math.max(r, s[i]);
		return r;
	}, d = [];
	for (let t of [...n, ...ke(e.map, H.STONE)]) {
		let e = Math.min(o(t.x0 - .5) ?? -9, o(t.x1 + .5) ?? -9);
		(t.yTop > e + .5 || t.yBottom > 0) && d.push(t.x0, t.x1);
	}
	return {
		W: t,
		rects: n,
		ground: r,
		pits: i,
		groundTop: o,
		skyline: u,
		floorsNear: l,
		edges: d
	};
}
function Kn(e, t) {
	let n = 16.5 - e, r = Math.max(t?.aspect ?? 1.78, 1.78);
	return Math.tan(I.degToRad((t?.fov ?? 33) / 2)) * n * r;
}
function qn(e, t, n, { step: r = [8, 14], gap: i = .15, gapLen: a = [8, 16], cluster: o = .25, clusterStep: s = [2, 4] } = {}) {
	let c = [], l = t + e() * r[0];
	for (; l < n;) {
		if (e() < i) {
			l += In(a[0], a[1], e());
			continue;
		}
		if (c.push(l), e() < o) {
			l += In(s[0], s[1], e());
			continue;
		}
		l += In(r[0], r[1], e());
	}
	return c;
}
var Jn = (e, t, n) => n + (e - n) * 16.5 / (16.5 - t), Yn = (e, t, n) => n + (e - n) * 16.5 / (16.5 - t), Xn = 5.1;
async function Zn({ scene: e, level: t, camera: n, tier: r = "high", waterY: i = -3.2, vault: a = null }) {
	let o = r === "low", s = t.def?.biome === "canopy", [c] = await Promise.all([En(r), Sn()]), l = new w();
	l.name = "env-layers";
	let u = Gn(t), d = u.W, f = (t.def?.seed ?? 1771) * 7 + 13, p = (e) => Fn(f + e * 1013), m = {}, h = {
		circles: [],
		boxes: []
	}, g = [], _ = (e, t, n = 0, i = {}) => m[e] = new Wn(e, {
		grade: Rn[t ?? e],
		chunk: n,
		atlas: c,
		tier: r,
		mat: i,
		vault: a
	}), v = (e) => {
		let t = Kn(e, n) + 6;
		return [-t, d + t];
	}, y = i, b = [], x = (t.def?.waterfalls ?? []).map((e) => ({
		x: e.x,
		z: e.z ?? -55,
		h: e.h ?? 24,
		w: e.w ?? 4
	})), S = (e, t, n = 6) => x.some((r) => {
		let i = 16.5 - r.z, a = 16.5 - t;
		return Math.abs(e - r.x) / a < (r.h * .45 + n) / i;
	}), C = (t.def?.props ?? []).find((e) => e.name === "temple_stepped"), T = [{
		x: C ? Math.min(C.x - 12, d - 2) : d * .86,
		z: -104,
		s: 1.25,
		ry: -.1,
		sun: !0
	}, {
		x: d * .33,
		z: -100,
		s: 1.35,
		ry: .18,
		sink: -2.2,
		twin: !0,
		asset: "env_temple_ruin"
	}];
	for (let e of T) e.T = 21 * e.s * Math.abs(e.sx ?? 1);
	let E = (e, t, n) => T.some((r) => [
		-8,
		0,
		8
	].some((i) => {
		let a = r.x + i, o = 16.5 - t, s = 16.5 - r.z, c = (e - n / 2 - a) / o, l = (e + n / 2 - a) / o, u = (r.x - r.T - a) / s, d = (r.x + r.T - a) / s;
		return l > u && c < d;
	}));
	for (let e of T) g.push({
		x: e.x + 2,
		z: -26,
		w: 6,
		landmark: !0
	});
	let D = [], O = [], k = (e, t, n = 6) => D.every((r) => {
		let i = (e + r.x) / 2;
		return Math.abs(Jn(e, t, i) - Jn(r.x, r.z, i)) >= n;
	}), A = (e, t, n, r) => {
		let i = u.floorsNear(e, 12), a = null, o = -1;
		for (let s = r; s >= r - 6; s -= .25) {
			let r = Infinity;
			for (let a of [
				-8,
				0,
				8
			]) {
				let o = u.groundTop(e + a) ?? 3, c = Yn(s + n, t, o + 2.9 + 2.2);
				for (let e of i) r = Math.min(r, Math.abs(c - e));
			}
			if (r >= 1.5) return s;
			r > o && (o = r, a = s);
		}
		return o >= .9 ? a : null;
	}, j = (e, t, n) => [
		-4,
		0,
		4
	].some((r) => {
		let i = u.groundTop(e + r);
		if (i === null) return !1;
		let a = Yn(n, t, i + Xn);
		return a > i + .8 && a < i + 4.2;
	}), M = (e, t, n) => {
		for (let r = Math.floor(e - 14); r <= e + 14; r += 1) {
			let i = u.groundTop(r + .5) ?? 3;
			for (let a of u.floorsNear(r + .5, .4)) {
				if (a < i + 2) continue;
				let o = Jn(e, t, r + .5), s = Yn(n, t, a + Xn);
				if (Math.abs(o - r - .5) < 6 && s > i && s < a + 3) return !0;
			}
		}
		return !1;
	};
	{
		let e = p(1), t = _("landmark", "landmark", 0, {
			trans: .1,
			rim: .2,
			solidRim: .15
		});
		for (let e of T) t.place(e.asset ?? "env_temple_far", e.x, y - 3.2 - (e.sink ?? 0), e.z, {
			s: e.s,
			sx: e.s * (e.sx ?? 1),
			sy: e.s * (e.sy ?? 1),
			ry: e.ry,
			landmark: !0
		});
		let n = _("farShore", "back", 120, {
			trans: .3,
			rim: .4,
			solidRim: .3
		}), r = p(8);
		for (let e of T.filter((e) => e.sun)) for (let t = -e.T * 1.1; t <= e.T * 1.1; t += 5 + r() * 5) {
			let i = -78 - r() * 12, a = 1.6 + r() * 1.4;
			n.place("env_fern_cluster_bg", e.x + t, y - .5 - r() * .4, i, {
				s: a,
				sx: a * (1.3 + r() * .8) * (r() < .5 ? -1 : 1),
				sy: a * (.45 + r() * .35),
				ry: (r() - .5) * .6,
				landmark: !0
			}), r() < .45 && n.place("env_rocks_shore", e.x + t + 2 + r() * 2, y - .3, i + 2, {
				s: 1.5 + r() * 1.5,
				sy: 1 + r() * .8,
				ry: r() * 6.28,
				landmark: !0
			});
		}
		let i = _("far", "far", 140, {
			trans: .2,
			rim: .4
		}), [a, o] = v(-112);
		for (let t of qn(e, a, o, {
			step: [30, 44],
			gap: .12,
			gapLen: [10, 18],
			cluster: .2,
			clusterStep: [10, 14]
		})) {
			let n = .95 + e() * .45, r = -110 - e() * 16;
			if (E(t, r, 40 * n * .6)) {
				i.place("env_canopy_far", t, y - 1.5 - 9 * n, -106 + e() * 3, {
					sx: n,
					sy: n * .85,
					sz: n,
					ry: (e() - .5) * .4
				});
				continue;
			}
			i.place("env_canopy_far", t, y - 1.5 - e() * 3, r, {
				sx: n * (.8 + e() * .4),
				sy: n * (.7 + e() * .6),
				sz: n,
				ry: (e() < .35 ? Math.PI : 0) + (e() - .5) * .4,
				tint: .92 + e() * .16
			});
		}
	}
	{
		let e = p(2), t = _("back", "back", 100, {
			trans: .35,
			rim: .55
		}), n = _("cliff", "cliff", 100, {
			trans: .3,
			rim: .5,
			solidRim: .35
		});
		for (let t of x) {
			let r = t.h / 26;
			n.place("env_cliff_falls", t.x, y - .5, t.z, {
				s: r,
				ry: (e() - .5) * .1,
				landmark: !0
			}), b.push({
				x: t.x,
				y: y - .5 + t.h,
				z: t.z + 1.6 * r,
				w: t.w,
				h: t.h - .5
			}), h.boxes.push({
				x0: t.x - 12 * r,
				z0: t.z - 5 * r,
				x1: t.x + 12 * r,
				z1: t.z + 4.5 * r
			});
		}
		let [r, i] = v(-62), a = 0;
		for (let n of qn(e, r, i, {
			step: [16, 26],
			gap: .18,
			gapLen: [8, 16],
			cluster: .15,
			clusterStep: [7, 10]
		})) {
			let r = -58 - e() * 14, i = .66 + e() * .2, o = x.find((e) => Math.abs(n - e.x) < e.h * .6);
			o && (r = Math.min(r, o.z - 6));
			let s = a++ % 2 ? "env_canopy_wall_a" : "env_canopy_wall_b";
			if (E(n, r, 36 * i)) {
				t.place("env_fern_cluster_bg", n, y - .3, r + 6, {
					s: 1.2 + e() * .4,
					sx: (1.2 + e() * .4) * (e() < .5 ? -1 : 1),
					ry: (e() - .5) * .6
				});
				continue;
			}
			let c = e() < .4, l = c ? 1.15 + e() * .35 : .6 + e() * .35;
			t.place(s, n, y - .8 - e() * 1.6 - (c ? 0 : 2.5), r, {
				sx: i * (.8 + e() * .4),
				sy: i * l,
				sz: i,
				ry: (e() < .4 ? Math.PI : 0) + (e() - .5) * .3,
				tint: .94 + e() * .12
			});
		}
	}
	{
		let e = p(3), n = _("mid", "mid", 60, {
			trans: .4,
			rim: .6
		}), [r, i] = v(-30), a = _("midlow", "midlow", 60, {
			trans: .1,
			rim: .55
		}), c = _("islandMidlow", "palmMidlow", 60, {
			trans: .1,
			rim: .45
		}), l = _("palmMidlow", "palmMidlow", 60, {
			trans: .1,
			rim: .45
		}), d = 0;
		for (let t of qn(e, r, i, {
			step: [6, 22],
			gap: .33,
			gapLen: [8, 16],
			cluster: .15,
			clusterStep: [3, 6]
		})) {
			let r = -26 - e() * 12, i = .6 + e() * 1, a = e(), o = d++ % 7 == 3 ? "env_strangler_fig" : a < .14 ? "env_snag" : a < .26 ? "env_palm_cluster" : "env_giant_trunk", s = e() < .4;
			if (E(t, r, {
				env_palm_cluster: 9,
				env_strangler_fig: 7,
				env_snag: 4,
				env_giant_trunk: s ? 7 : 5
			}[o] * i) || S(t, r, 1)) continue;
			let c = e() < .3 ? (e() - .5) * .28 : 0;
			if (o === "env_giant_trunk") {
				let i = s ? .55 + e() * .2 : .38 + e() * .1, a = s ? .8 + e() * .25 : .5 + e() * .25;
				n.place(o, t, y - .4, r, {
					sx: i * a,
					sy: i * (s ? 1 + e() * .3 : 1.3 + e() * .3),
					sz: i * a,
					ry: e() * 6.28,
					rz: s ? c * .4 : c
				}), h.circles.push({
					x: t,
					z: r,
					r: 3 * i * a
				}), D.push({
					x: t + 2 * i,
					z: r
				});
			} else if (o === "env_strangler_fig") {
				let i = (e() < .5 ? .55 : .36) + e() * .12;
				n.place(o, t, y - .4, r, {
					s: i,
					sy: i * (1 + e() * .2),
					ry: (e() - .5) * .8,
					rz: c * .5
				}), h.circles.push({
					x: t,
					z: r,
					r: 3.2 * i
				}), D.push({
					x: t,
					z: r
				});
			} else if (o === "env_snag") {
				let a = .5 * i;
				n.place(o, t, y - .3, r, {
					s: a,
					ry: e() * 6.28,
					rz: c
				}), h.circles.push({
					x: t,
					z: r,
					r: 1.6 * a
				});
			} else {
				let n = .62 * i, r = -16 - e() * 4;
				if (j(t, r, y - .2 + 12.8 * n) && (n = Math.max(n, 1), j(t, r, y - .2 + 12.8 * n))) continue;
				if (M(t, r, y - .2 + 12.8 * n)) {
					e();
					continue;
				}
				l.place(o, t, y - .2, r, {
					s: n,
					ry: (e() - .5) * 1.2
				}), h.circles.push({
					x: t,
					z: r,
					r: 2.2 * n
				});
			}
		}
		{
			let e = p(7);
			for (let t of qn(e, r, i, {
				step: [12, 24],
				gap: .25,
				gapLen: [8, 14],
				cluster: .1,
				clusterStep: [8, 10]
			})) {
				let r = -23 - e() * 7, i = .75 + e() * .5;
				E(t, r, 15 * i) || S(t, r, 2) || (n.place("env_understory_trees", t, y - .2, r, {
					s: i,
					sx: i * (e() < .5 ? -1 : 1),
					sy: i * (.85 + e() * .35),
					ry: (e() - .5) * .5
				}), h.circles.push({
					x: t - 3.8 * i,
					z: r,
					r: 2.4 * i
				}, {
					x: t + 3.6 * i,
					z: r,
					r: 2 * i
				}));
			}
		}
		for (let e of zn[t.def?.id] ?? []) n.place(e.asset, e.x, y - .4, e.z, {
			s: e.s,
			ry: e.ry,
			landmark: !0
		}), h.circles.push({
			x: e.x,
			z: e.z,
			r: 3.4 * e.s
		}), D.push({
			x: e.x,
			z: e.z
		});
		let f = [];
		for (let t of qn(e, r, i, {
			step: [15, 24],
			gap: .3,
			gapLen: [8, 14],
			cluster: .1,
			clusterStep: [5, 7]
		})) {
			let r = .8 + e() * .55, i = -24 - e() * 12;
			if (o || E(t, i, 12 * r)) continue;
			let a = k(t, i) ? "env_liana_curtain" : "env_liana_curtain_b";
			a === "env_liana_curtain" && D.push({
				x: t,
				z: i
			});
			let c = Math.max(14.8, u.skyline(t, 12) + 9) - 1.5 + e() * 5, l = {
				sx: r * (.8 + e() * .5) * (e() < .5 ? -1 : 1),
				sy: r * (.8 + e() * .5),
				sz: r,
				ry: (e() - .5) * .7,
				rz: (e() - .5) * .12
			};
			s || n.place(a, t, c, i, l), f.push([t - 7 * r, t + 7 * r]);
		}
		f.sort((e, t) => e[0] - t[0]);
		for (let e = 0; e + 1 < f.length; e++) {
			let t = f[e][1], n = f[e + 1][0];
			n - t > 2.5 && !g.some((e) => Math.abs(e.x - (t + n) / 2) < 6) && g.push({
				x: (t + n) / 2,
				z: -26,
				w: Math.min(6, 1.5 + (n - t) * .4)
			});
		}
		let m = r + e() * 10;
		for (; m < i;) {
			let t = -15.5 - e() * 4.5;
			if (!S(m, t, -2)) {
				let n = .8 + e() * .5, r = y + .05 + 7.8 * n, i = E(m, t, 4 * n) || j(m + 1.5 * n, t, r);
				i || M(m + 1.5 * n, t, r) || M(m - 1.5 * n, t, r) ? (i || e(), a.place("env_fern_cluster_bg", m, y - .1, t, {
					s: n * 1.15,
					sx: n * 1.5,
					ry: (e() - .5) * .5,
					landmark: !0
				})) : c.place("env_island_mid", m, y + .05, t, {
					s: n,
					sx: n * (e() < .5 ? -1 : 1),
					ry: (e() - .5) * .5,
					landmark: !0
				}), h.circles.push({
					x: m,
					z: t,
					r: 4.5 * n
				});
			}
			e() < .4 && a.place("env_fern_cluster_bg", m + 6 + e() * 5, y - .1, -15 - e() * 4.5, {
				s: .8 + e() * .4,
				ry: (e() - .5) * .8
			}), m += 15 + e() * 10;
		}
		for (let t of qn(e, r + 30, i, {
			step: [70, 110],
			gap: 0,
			cluster: 0
		})) {
			let r = -33 - e() * 4;
			if (o || S(t, r, 0) || E(t, r, 12)) continue;
			let i = .9 + e() * .2, a = A(t, r, 8 * i, y - 2.2);
			a !== null && (n.place("env_ruin_wall_mid", t, a, r, {
				s: i,
				ry: (e() - .5) * .3
			}), O.push(`wall@${t.toFixed(0)},${a.toFixed(1)},${r.toFixed(0)}`), h.boxes.push({
				x0: t - 7 * i,
				z0: r - 1 * i,
				x1: t + 7 * i,
				z1: r + 2 * i
			}));
		}
	}
	{
		let e = p(4), n = _("near", "near", 50, {
			trans: .4,
			rim: .6
		}), r = _("palmNear", "palmNear", 50, {
			trans: .3,
			rim: .45
		}), [i, a] = v(-13), c = [], l = (e, t, n) => {
			let r = Infinity;
			for (let i of [
				-8,
				-4,
				0,
				4,
				8
			]) {
				let a = e + i, o = Jn(e - n, t, a), s = Jn(e + n, t, a);
				for (let e of u.edges) r = Math.min(r, Math.abs(o - e), Math.abs(s - e));
			}
			return r;
		};
		for (let t of qn(e, i + 4, a, {
			step: [28, 44],
			gap: .05,
			cluster: 0
		})) {
			let r = -11.5 - e() * 3;
			if (E(t, r, 5)) continue;
			let i = e() < .3, a = i ? .55 + e() * .1 : .58 + e() * .14, o = t, s = -1;
			for (let e of [
				0,
				1,
				-1,
				2,
				-2,
				3,
				-3,
				4,
				-4,
				5,
				-5,
				6,
				-6,
				7,
				-7
			]) {
				let n = l(t + e, r, 1.8 * a);
				if (n >= .5) {
					o = t + e;
					break;
				}
				n > s && (s = n, o = t + e);
			}
			n.place(i ? "env_strangler_fig" : "env_giant_trunk", o, y - .3, r, {
				s: a,
				ry: e() * 6.28
			}), h.circles.push({
				x: o,
				z: r,
				r: (i ? 3.4 : 3.6) * a
			}), c.push(o), D.push({
				x: o,
				z: r
			});
		}
		E(-4.5, -8, 6) || (n.place("env_giant_trunk", -4.2, y - .3, -7.6, {
			s: .66,
			ry: 2.2,
			landmark: !0
		}), h.circles.push({
			x: -4.2,
			z: -7.6,
			r: 3.6 * .66
		}), D.push({
			x: -4.2,
			z: -7.6
		}));
		for (let e of t.def?.props ?? []) if (e.name?.startsWith("env_") && Cn(e.name).length) {
			if ((e.z > -9 ? m.shore ?? n : e.z > -18 ? n : e.z > -45 ? m.mid : m.back).place(e.name, e.x, e.y, e.z, {
				s: e.s ?? 1,
				ry: e.ry ?? 0,
				landmark: !0,
				tint: Bn[e.name] ?? 1
			}), O.push(`${e.name}@${e.x}`), e.name === "env_ruin_arch") {
				let t = Math.cos(e.ry ?? 0) * 2.8 * (e.s ?? 1), n = Math.sin(e.ry ?? 0) * 2.8 * (e.s ?? 1);
				for (let r of [-1, 1]) h.circles.push({
					x: e.x + r * t,
					z: e.z - r * n,
					r: 1.1 * (e.s ?? 1)
				});
			} else h.circles.push({
				x: e.x,
				z: e.z,
				r: 3.2 * (e.s ?? 1)
			});
		}
		for (let t of qn(e, i, a, {
			step: [22, 36],
			gap: .25,
			gapLen: [10, 20],
			cluster: .2,
			clusterStep: [5, 8]
		})) {
			if (c.some((e) => Math.abs(e - t) < 6)) continue;
			let n = .6 + e() * .25, i = -10 - e() * 4;
			if (!E(t, i, 9 * n) && !(j(t, i, y - .2 + 12.8 * n) && (n = 1.05, j(t, i, y - .2 + 12.8 * n)))) {
				if (M(t, i, y - .2 + 12.8 * n)) {
					e();
					continue;
				}
				r.place("env_palm_cluster", t, y - .2, i, {
					s: n,
					ry: (e() - .5) * .8
				}), h.circles.push({
					x: t,
					z: i,
					r: 2.2 * n
				});
			}
		}
		for (let t of qn(e, i, a, {
			step: o ? [30, 44] : [20, 30],
			gap: .3,
			gapLen: [8, 14],
			cluster: .1,
			clusterStep: [6, 8]
		})) {
			let r = .7 + e() * .35, i = !o && k(t, -13) ? "env_liana_curtain" : "env_liana_curtain_b";
			i === "env_liana_curtain" && D.push({
				x: t,
				z: -13
			});
			let a = Math.max(12.6, u.skyline(t, 10) + 7.2) - .5 + e() * 3, c = -12 - e() * 3, l = {
				sx: r * (.8 + e() * .5) * (e() < .5 ? -1 : 1),
				sy: r * (.8 + e() * .4),
				sz: r,
				ry: (e() - .5) * .6,
				rz: (e() - .5) * .1
			};
			s || n.place(i, t, a, c, l);
		}
	}
	{
		let e = p(5), t = _("shore", "shore", 50, {
			trans: .25,
			rim: .5
		}), [n, r] = v(-6), i = (e) => u.pits.some((t) => e > t.x0 - 4 && e < t.x1 + 4);
		for (let a of qn(e, n, r, {
			step: [7, 13],
			gap: .15,
			cluster: .35,
			clusterStep: [1.5, 3]
		})) {
			if (!i(a)) continue;
			let n = .6 + e() * .6, r = -4.5 - e() * 4;
			t.place("env_rocks_shore", a, y - .2, r, {
				s: n,
				ry: e() * 6.28,
				tint: .85 + e() * .15
			}), h.circles.push({
				x: a,
				z: r,
				r: 1.7 * n
			});
		}
		for (let [n, r, i] of [
			[
				-1.6,
				-4.4,
				1.35
			],
			[
				-6.8,
				-5.2,
				1.2
			],
			[
				-10.5,
				-6.5,
				1.4
			]
		]) t.place("env_shore_plants", n, y + .05, r, {
			s: i,
			sx: i * (n < -5 ? -1 : 1),
			ry: (e() - .5) * .6,
			landmark: !0
		}), h.circles.push({
			x: n,
			z: r,
			r: 2.1 * i
		});
		t.place("env_rocks_shore", -3.4, y - .2, -5, {
			s: 1.1,
			ry: 1.3,
			landmark: !0
		});
		for (let a of qn(e, n, r, {
			step: [5, 10],
			gap: .2,
			cluster: .3,
			clusterStep: [1.5, 3]
		})) {
			if (!i(a)) continue;
			let n = .8 + e() * .5, r = -4.2 - e() * 4.5;
			t.place("env_shore_plants", a, y + .05, r, {
				s: n,
				sx: n * (e() < .5 ? -1 : 1),
				ry: (e() - .5) * 1
			}), h.circles.push({
				x: a,
				z: r,
				r: 2.1 * n
			});
		}
	}
	{
		let e = p(6), n = _("fg", "fg", 24, {
			trans: .32,
			rim: .5,
			solidRim: .15
		}), r = (e, t, n) => {
			let r = 0;
			for (let i of [
				-6,
				0,
				6
			]) {
				let a = e + i, o = Jn(e - 3 * n, t, a), s = Jn(e + 3 * n, t, a), c = 0;
				for (let e of u.pits) c += Math.max(0, Math.min(s, e.x1) - Math.max(o, e.x0));
				r = Math.max(r, c / (s - o));
			}
			return r;
		}, i = -6 + e() * 6, a = 0;
		for (; i < d + 12;) {
			if (i > 1 && i < d - 1 && r(i, 5.8, 1.1) > .25) {
				i += 1.5;
				continue;
			}
			let t = u.groundTop(i), o = t === null ? 1.5 : Math.min(1, t - 2), s = 4.8 + e() * 2, c = .95 + e() * .3, l = [
				"env_fg_leaves",
				"env_fg_leaves_b",
				"env_fg_leaves_c"
			][a++ % 3];
			n.place(l, i, o, s, {
				s: c,
				sx: c * (e() < .5 ? -1 : 1),
				sy: c * (.9 + e() * .25),
				ry: (e() - .5) * .9,
				rz: (e() - .5) * .22
			}), i += e() < .25 ? 4 + e() * 3 : 16 + e() * 10;
		}
		let o = t.def?.lianas || [], s = (e) => o.some((t) => Math.abs(e - (t.x + .5)) < t.len + 10);
		for (let t of qn(e, 8, d - 8, {
			step: [40, 70],
			gap: .1,
			cluster: 0
		})) u.skyline(t, 10) > 8 || s(t) || (O.push(`hang@${t.toFixed(0)}`), n.place("env_fg_hang", t, 11.4, 5.4 + e() * 1.2, {
			s: .62 + e() * .12,
			sx: (.62 + e() * .12) * (e() < .5 ? -1 : 1),
			ry: (e() - .5) * .4
		}));
	}
	let ee = {
		meshes: 0,
		instances: 0,
		tris: 0,
		perLayer: {},
		perAsset: {},
		placed: O,
		pendants: D.length
	};
	for (let e of Object.keys(m)) m[e].build(l, ee);
	e.add(l), ee.tris = Math.round(ee.tris);
	for (let e in ee.perLayer) ee.perLayer[e] = Math.round(ee.perLayer[e] / 100) / 10;
	for (let e in ee.perAsset) ee.perAsset[e] = Math.round(ee.perAsset[e] / 100) / 10;
	return {
		group: l,
		stats: ee,
		layers: m,
		waterfalls: b,
		shore: h,
		gaps: g,
		landmarks: T.map((e) => ({
			x: e.x,
			z: e.z,
			s: e.s
		})),
		dispose() {
			e.remove(l), l.traverse((e) => {
				e.isInstancedMesh && e.dispose();
			});
			for (let e of Object.values(m)) for (let t of e.mats.values()) t.dispose();
		}
	};
}
//#endregion
//#region .research/plataformgame/src/render/env/canopyCrowns.js
var Qn = {
	u0: .255859375,
	u1: .5 - 6 / 1024,
	v0: .6 + 6 / 1280,
	v1: .8 - 6 / 1280
};
function $n(e) {
	let t = e >>> 0 || 1;
	return () => (t = t * 1664525 + 1013904223 >>> 0) / 4294967296;
}
function er(e) {
	let t = $n(e.seed), n = [], r = [], i = [], a = [], o = [], s = new F(10270796), l = new F(5212730), u = new F(2841151), d = new B(0, 1, 0), f = new B(), p = new B(), m = new B(), h = new B(), g = new B(0, .32, .9), _ = new B(), v = new F();
	for (let c of e.masses) {
		let y = Math.round(e.cards * c.r);
		for (let e = 0; e < y; e++) {
			let e = Math.asin(t() ** .7) * .95 - .12, y = t() * Math.PI * 2;
			f.set(Math.cos(e) * Math.cos(y), Math.sin(e), Math.cos(e) * Math.sin(y));
			let b = c.x + f.x * c.r * .5, x = c.y + f.y * c.r * .45, S = f.z * c.r * .4;
			p.copy(f).multiplyScalar(.45).add(g).normalize(), m.crossVectors(d, p), m.lengthSq() < 1e-4 && m.set(1, 0, 0), m.normalize(), h.crossVectors(p, m).normalize();
			let C = (t() - .5) * 1.2, w = Math.cos(C), T = Math.sin(C), E = m.clone().multiplyScalar(w).addScaledVector(h, T), D = h.clone().multiplyScalar(w).addScaledVector(m, -T), O = c.r * (.3 + t() * .14), k = t() < .5, A = I.clamp(.25 + f.y * .6 - f.x * .2 + f.z * .1 + (t() - .5) * .15, .08, 1);
			v.copy(u).lerp(l, I.clamp(f.y * 1.6 + .5, 0, 1)).lerp(s, I.clamp(f.y * 1.2 - .3, 0, 1) * .7), v.multiplyScalar(.85 + t() * .3);
			let j = n.length / 3;
			for (let [e, t] of [
				[-1, -1],
				[1, -1],
				[-1, 1],
				[1, 1]
			]) {
				let o = b + (E.x * e + D.x * t) * O, s = x + (E.y * e + D.y * t) * O, l = S + (E.z * e + D.z * t) * O;
				n.push(o, s, l), _.set(o - c.x, (s - c.y) * 1.3 + .15, l + .1).normalize(), r.push(_.x, _.y, _.z), i.push(e < 0 === k ? Qn.u1 : Qn.u0, t > 0 ? Qn.v0 : Qn.v1), a.push(v.r, v.g, v.b, A);
			}
			o.push(j, j + 1, j + 2, j + 2, j + 1, j + 3);
		}
	}
	let y = new le();
	return y.setAttribute("position", new c(n, 3)), y.setAttribute("normal", new c(r, 3)), y.setAttribute("uv", new c(i, 2)), y.setAttribute("color", new c(a, 4)), y.setIndex(o), y.computeBoundingBox(), y.computeBoundingSphere(), y;
}
function tr(e, t, n) {
	let r = $n(e), i = [{
		x: 0,
		y: .42,
		r: .95
	}];
	for (let e = 0; e < t; e++) {
		let a = (e / (t - 1) - .5) * Math.PI * n + (r() - .5) * .3, o = .36 + r() * .2;
		i.push({
			x: Math.sin(a) * .46,
			y: .42 + Math.cos(a) * .36 + (r() - .5) * .06,
			r: o
		});
	}
	return i;
}
function nr() {
	Cn("env_proc_crown").length || (wn("env_proc_crown", [{
		name: "CrownLeaves",
		leaves: !0,
		geometry: er({
			seed: 11,
			cards: 30,
			masses: tr(3, 6, 1.1)
		})
	}]), wn("env_proc_crown_b", [{
		name: "CrownLeaves",
		leaves: !0,
		geometry: er({
			seed: 29,
			cards: 30,
			masses: tr(8, 5, .9)
		})
	}]));
}
//#endregion
//#region .research/plataformgame/src/render/env/canopyLayers.js
var rr = -3.5, ir = {
	fg: {
		sat: .6,
		mul: .5,
		lift: 0,
		mist: 0,
		kiss: .12,
		cool: .5
	},
	near: {
		sat: .7,
		mul: .5,
		lift: 0,
		mist: .9,
		mistY: [-1.5, 7],
		kiss: .35,
		cool: .4
	},
	mid: {
		sat: .62,
		mul: .56,
		lift: .03,
		mist: .9,
		mistY: [-1, 7.5],
		kiss: .4,
		cool: .4
	},
	crowns: {
		sat: .8,
		mul: .56,
		lift: 0,
		mist: .85,
		mistY: [-.6, 2.4],
		kiss: .42,
		cool: .45
	},
	crownsBack: {
		sat: .6,
		mul: .66,
		lift: .05,
		mist: .88,
		mistY: [-.4, 3.4],
		kiss: .45,
		cool: .35
	},
	back: {
		sat: .55,
		mul: .6,
		lift: .06,
		mist: .9,
		mistY: [-1, 11],
		kiss: .45,
		cool: .35
	},
	far: {
		sat: .45,
		mul: .6,
		lift: .08,
		mist: .85,
		mistY: [-1, 12],
		kiss: .35,
		cool: .3
	},
	landmark: {
		sat: .4,
		mul: .36,
		lift: .02,
		mist: .6,
		mistY: [-1, 8],
		kiss: .25,
		cool: .2
	}
}, ar = (e, t) => e.mistY ? {
	...e,
	mistY: [e.mistY[0] + t, e.mistY[1] + t]
} : e, or = (e, t, n, r = 20) => n + (e - n) * r / (r - t);
async function sr({ scene: e, level: t, camera: n, tier: r = "high", mistY: i = rr }) {
	let [a] = await Promise.all([En(r), Sn()]);
	nr();
	let o = (e, t, n, r, i, a, o = {}) => {
		let s = r * (o.sy ?? .85 + a() * .25);
		return e.place(a() < .6 ? "env_proc_crown" : "env_proc_crown_b", t, m + i - 1.1 * s, n, {
			sx: r * (a() < .5 ? -1 : 1),
			sy: s,
			sz: r * .9,
			ry: (a() - .5) * .7,
			tint: .85 + a() * .25,
			landmark: o.landmark
		});
	}, s = new w();
	s.name = "env-layers";
	let c = t.width ?? t.map.w, l = (t.def?.seed ?? 1771) * 7 + 13, u = (e) => Fn(l + e * 1013), d = {}, f = [], p = [], m = i, h = (e, t, n = 0, i = {}) => d[e] = new Wn(e, {
		grade: ar(ir[t ?? e], m),
		chunk: n,
		atlas: a,
		tier: r,
		mat: i
	}), g = (e) => {
		let t = Kn(e, n) + 8;
		return [-t, c + t];
	}, _ = (t.def?.lianas ?? []).map((e) => ({
		x: e.x + .5,
		len: e.len
	})), v = (e, t, n, r = 1.2) => _.some((i) => [
		-6,
		-3,
		0,
		3,
		6
	].some((a) => {
		let o = i.x + a, s = or(e - n, t, o);
		return or(e + n, t, o) > i.x - r && s < i.x + r;
	})), y = (t.def?.props ?? []).find((e) => e.name === "temple_stepped"), b = {
		x: y ? y.x - 8 : c * .95,
		z: -104,
		s: .95
	}, x = h("landmark", "landmark", 0, {
		trans: .1,
		rim: .25,
		solidRim: .2
	});
	x.place("env_temple_far", b.x, m + 2.2, b.z, {
		s: b.s,
		ry: -.12,
		landmark: !0
	}), f.push({
		x: b.x + 2,
		z: -30,
		w: 6,
		landmark: !0
	});
	let S = {
		x: c * .36,
		z: -118,
		s: .8
	};
	x.place("env_temple_ruin", S.x, m - 1.2, S.z, {
		s: S.s,
		ry: .2,
		landmark: !0
	});
	let C = (e, t, n) => [b, S].some((r) => Math.abs(or(e, t, r.x) - or(r.x, r.z, r.x)) < n);
	{
		let e = u(1), t = h("far", "far", 140, {
			trans: .25,
			rim: .45
		}), [n, r] = g(-112);
		for (let i of qn(e, n, r, {
			step: [24, 36],
			gap: .1,
			gapLen: [8, 14],
			cluster: .25,
			clusterStep: [10, 14]
		})) {
			let n = .9 + e() * .5, r = -108 - e() * 18, a = C(i, r, 22) ? 1.5 + e() * 2 : 3 + e() * 6;
			t.place("env_canopy_far", i, m + a - 26 * n * .8, r, {
				sx: n * (.8 + e() * .4),
				sy: n * .8,
				sz: n,
				ry: (e() < .4 ? Math.PI : 0) + (e() - .5) * .4,
				tint: .92 + e() * .16
			});
		}
		t.place("env_canopy_far", b.x - 4, m - 17, b.z - 6, {
			sx: 1,
			sy: .8,
			sz: 1,
			ry: .3,
			landmark: !0
		});
		for (let i of qn(e, n, r, {
			step: [22, 40],
			gap: .1,
			cluster: .3,
			clusterStep: [8, 12]
		})) C(i, -106, 14) || o(t, i, -96 - e() * 24, 16 + e() * 10, 4 + e() * 6, e, { sy: .7 + e() * .2 });
	}
	{
		let e = u(2), t = h("back", "back", 100, {
			trans: .35,
			rim: .55
		}), [n, r] = g(-60), i = h("crownsBack", "crownsBack", 100, {
			trans: .4,
			rim: .5
		});
		for (let t of qn(e, n, r, {
			step: [7, 12],
			gap: .1,
			gapLen: [6, 12],
			cluster: .35,
			clusterStep: [4, 7]
		})) {
			let n = 10 + e() * 8;
			o(i, t, -46 - e() * 26, n, n * (.22 + e() * .15), e);
		}
		for (let i of qn(e, n, r, {
			step: [38, 60],
			gap: .12,
			cluster: .15,
			clusterStep: [8, 12]
		})) {
			let n = -72 - e() * 18;
			if (C(i, n, 22)) {
				e(), e();
				continue;
			}
			let r = e() < .3, a = .72 + e() * .25;
			v(i, n, 9 * a, 2.5) || t.place(r ? "env_strangler_fig" : "env_giant_trunk", i, m - 12 * a, n, {
				s: a,
				sy: a * (1 + e() * .15),
				ry: e() * 6.28
			});
		}
	}
	{
		let e = u(3), t = h("mid", "mid", 60, {
			trans: .4,
			rim: .6
		}), [n, r] = g(-27), i = h("crowns", "crowns", 60, {
			trans: .45,
			rim: .6
		});
		for (let t of qn(e, n, r, {
			step: [5, 9],
			gap: .12,
			gapLen: [5, 9],
			cluster: .4,
			clusterStep: [3, 5]
		})) {
			let n = e() < .4, r = n ? 7 + e() * 5 : 6 + e() * 5;
			o(i, t, n ? -10 - e() * 6 : -18 - e() * 16, r, r * (.3 + e() * .15), e);
		}
		for (let i of qn(e, n, r, {
			step: [44, 70],
			gap: .1,
			cluster: 0
		})) {
			let n = -30 - e() * 8, r = .62 + e() * .12;
			if (v(i, n, 6 * r, 2.5)) {
				e();
				continue;
			}
			t.place("env_strangler_fig", i, m - 9, n, {
				s: r,
				sy: r * (1.05 + e() * .15),
				ry: e() * 6.28
			});
		}
	}
	{
		let e = u(4), t = h("near", "near", 50, {
			trans: .4,
			rim: .6
		}), [n, r] = g(-13);
		for (let i of qn(e, n + 6, r, {
			step: [30, 46],
			gap: .05,
			cluster: 0
		})) {
			let n = -11.5 - e() * 4, r = e() < .35, a = r ? .62 + e() * .1 : .66 + e() * .12, o = i;
			for (let e of [
				0,
				2,
				-2,
				4,
				-4,
				6,
				-6,
				8,
				-8
			]) if (!v(i + e, n, 1.9 * a)) {
				o = i + e;
				break;
			}
			t.place(r ? "env_strangler_fig" : "env_giant_trunk", o, m - 14, n, {
				s: a,
				sy: a * 1.6,
				ry: e() * 6.28
			}), p.push(`trunk@${o.toFixed(0)}`), f.push({
				x: o + 9,
				z: -30,
				w: 3 + e() * 3
			});
		}
		t.place("env_giant_trunk", -6.5, m - 13, -9.5, {
			s: .72,
			sy: .85,
			ry: 2.2,
			landmark: !0
		});
	}
	{
		let e = u(6), n = h("fg", "fg", 24, {
			trans: .32,
			rim: .5,
			solidRim: .15
		}), r = (e) => {
			let n = 0;
			for (let r = Math.max(0, Math.floor(e - 8)); r <= Math.min(c - 1, Math.ceil(e + 8)); r++) for (let e = t.map.h - 1; e >= 0; e--) if (t.map.get(r, e) !== 0) {
				n = Math.max(n, e + 1);
				break;
			}
			return n;
		}, i = (e) => _.some((t) => Math.abs(e - t.x) < t.len + 4);
		for (let t of qn(e, 4, c - 4, {
			step: [34, 56],
			gap: .1,
			cluster: 0
		})) {
			if (i(t)) {
				e(), e();
				continue;
			}
			let a = .6 + e() * .12;
			n.place("env_fg_hang", t, r(t) + 9.6, 5.4 + e() * 1.1, {
				s: a,
				sx: a * (e() < .5 ? -1 : 1),
				ry: (e() - .5) * .4
			}), p.push(`hang@${t.toFixed(0)}`);
		}
	}
	let T = {
		meshes: 0,
		instances: 0,
		tris: 0,
		perLayer: {},
		perAsset: {},
		placed: p,
		pendants: 0
	};
	for (let e of Object.keys(d)) d[e].build(s, T);
	e.add(s), T.tris = Math.round(T.tris);
	for (let e in T.perLayer) T.perLayer[e] = Math.round(T.perLayer[e] / 100) / 10;
	for (let e in T.perAsset) T.perAsset[e] = Math.round(T.perAsset[e] / 100) / 10;
	return {
		group: s,
		stats: T,
		layers: d,
		mistY: i,
		waterfalls: [],
		shore: {
			circles: [],
			boxes: []
		},
		gaps: f,
		landmarks: [{
			x: b.x,
			z: b.z,
			s: b.s
		}, {
			x: S.x,
			z: S.z,
			s: S.s
		}],
		dispose() {
			e.remove(s), s.traverse((e) => {
				e.isInstancedMesh && e.dispose();
			});
			for (let e of Object.values(d)) for (let t of e.mats.values()) t.dispose();
		}
	};
}
//#endregion
//#region .research/plataformgame/src/render/env/propGrade.js
var cr = "\n{\n  float l = dot(gl_FragColor.rgb, vec3(0.2126, 0.7152, 0.0722));\n  gl_FragColor.rgb = mix(vec3(l), gl_FragColor.rgb, uGradeSat) * uGradeMul + uGradeLift;\n}", lr = /* @__PURE__ */ new Set(["temple_stepped"]), ur = { ruin_pillar_b: 1.5 }, dr = {
	ruin_arch: {
		hideGlow: !0,
		sat: .32,
		mul: new F(.4, .46, .43)
	},
	ruin_head: {
		sat: .42,
		mul: new F(.26, .29, .25),
		damp: {
			y: -3.2,
			h: .9
		}
	}
}, fr = ({ y: e, h: t }) => (n) => {
	n.vertexShader = n.vertexShader.replace("#include <common>", "#include <common>\nvarying float vPGWy;").replace("#include <begin_vertex>", "#include <begin_vertex>\nvPGWy = (modelMatrix * vec4(transformed, 1.0)).y;"), n.fragmentShader = n.fragmentShader.replace("#include <common>", "#include <common>\nvarying float vPGWy;").replace("#include <colorspace_fragment>", `{
  float wet = 1.0 - smoothstep(${e.toFixed(3)} + 0.04, ${(e + t).toFixed(3)}, vPGWy);
  gl_FragColor.rgb *= mix(vec3(1.0), vec3(0.58, 0.7, 0.68), wet);
}
#include <colorspace_fragment>`);
}, pr = 3;
function mr(e, t) {
	if (e >= pr) return {
		...t.fg,
		mul: .42,
		sat: .6,
		lift: .01
	};
	let n = e > -9 ? t.shore : e > -18 ? t.near : e > -45 ? t.mid : t.back, r = e > -9 ? .66 : e > -18 ? .58 : e > -45 ? .55 : .6;
	return {
		...n,
		mul: r,
		sat: Math.min(.8, n.sat ?? 1),
		lift: e > -18 ? 0 : .02
	};
}
function hr(e, t, n = null, r = "kitgrade") {
	let i = e.clone(), a = e.onBeforeCompile, o = On(t);
	i.onBeforeCompile = (t, r) => {
		a?.call(e, t, r), n?.(t), t.uniforms.uGradeSat = o.uGradeSat, t.uniforms.uGradeMul = o.uGradeMul, t.uniforms.uGradeLift = o.uGradeLift, t.fragmentShader = t.fragmentShader.replace("#include <common>", "#include <common>\nuniform float uGradeSat; uniform vec3 uGradeMul; uniform vec3 uGradeLift;").replace("#include <colorspace_fragment>", `${cr}\n#include <colorspace_fragment>`);
	};
	let s = e.customProgramCacheKey?.bind(e);
	return i.customProgramCacheKey = () => `${s ? s() : ""}-${r}`, i.userData = {
		...e.userData,
		envGraded: !0
	}, i;
}
function gr(e, t, n, { zMax: r = -4, owned: i = null } = {}) {
	let a = (t?.def?.props ?? []).filter((e) => (e.z ?? 0) <= r || (e.z ?? 0) >= pr);
	if (!a.length) return 0;
	let o = gr.cache, s = 0;
	for (let t of e.children) {
		if (t.userData?.envPropGraded || i?.has(t)) continue;
		let e = a.find((e) => Math.abs(t.position.x - e.x) < .001 && Math.abs(t.position.y - e.y) < .001 && Math.abs(t.position.z - e.z) < .001);
		if (!e) continue;
		if (lr.has(e.name)) {
			t.visible = !1, t.userData.envPropGraded = !0, t.userData.envSuperseded = !0, s++;
			continue;
		}
		let r = e.z;
		ur[e.name] && e.z > -9 && (t.position.y = e.y - ur[e.name], r = -10);
		let c = dr[e.name], l = c ? {
			...mr(r, n),
			sat: c.sat,
			mul: c.mul
		} : mr(r, n), u = (r >= pr ? "fg" : r > -9 ? "shore" : r > -18 ? "near" : r > -45 ? "mid" : "back") + (c ? `|${e.name}` : "");
		t.traverse((t) => {
			if (!t.isMesh || !t.material || t.material.userData?.envGraded) return;
			if (t.material.isMeshBasicMaterial) {
				c?.hideGlow && (t.visible = !1);
				return;
			}
			let n = `${t.material.uuid}|${u}`;
			o.has(n) || o.set(n, hr(t.material, l, c?.damp ? fr(c.damp) : null, c?.damp ? `kitgrade-${e.name}` : "kitgrade")), t.material = o.get(n);
		}), t.userData.envPropGraded = !0, s++;
	}
	return s;
}
gr.cache = /* @__PURE__ */ new Map();
var _r = [{
	key: "foliage-v2",
	grade: {
		sat: .66,
		mul: .84,
		lift: 0
	},
	rim: .28,
	trans: .2
}, {
	key: "windtoon-v2",
	grade: {
		sat: .66,
		mul: .88,
		lift: 0
	},
	rim: .22
}], vr = "\n#include <normal_fragment_begin>\n#ifdef DOUBLE_SIDED\n  normal *= faceDirection;   // the bent normals are volume normals: the same on both sides of a leaf\n#endif";
function yr(e, t = .6) {
	if (!e || e.userData.envSoftened) return;
	let n = e.attributes.position, r = e.attributes.normal;
	if (!n || !r) return;
	let i = new B(), a = new B();
	for (let e = 0; e < n.count; e++) a.set(n.getX(e), Math.max(n.getY(e), 0) * .6 + .3, n.getZ(e)).normalize(), i.set(r.getX(e), r.getY(e), r.getZ(e)), i.dot(a) < 0 && i.negate(), i.lerp(a, t).normalize(), r.setXYZ(e, i.x, i.y, i.z);
	r.needsUpdate = !0, e.userData.envSoftened = !0;
}
var br = 0;
function xr(e) {
	if (!br) {
		let e = sn(5, 1);
		br = e.attributes.position.count, e.dispose();
	}
	return e?.attributes?.position?.count === br;
}
function Sr(e, { owned: t = null } = {}) {
	let n = Sr.cache, r = 0;
	for (let i of e.children) {
		if (t?.has(i) || i.userData?.envFloraGraded) continue;
		let e = !1;
		i.traverse((t) => {
			if (!t.isInstancedMesh || !t.material?.customProgramCacheKey || t.material.userData?.envGraded) return;
			let r = t.material.customProgramCacheKey(), i = _r.find((e) => r.startsWith(e.key));
			if (!i) return;
			let a = Ie.low, o = xr(t.geometry);
			if (a || yr(t.geometry, o ? .85 : .6), o && (t.receiveShadow = !1), !n.has(t.material)) {
				let e = a ? {
					...i.grade,
					sat: .8,
					mul: .94
				} : i.grade;
				n.set(t.material, hr(t.material, e, a ? null : (e) => {
					e.uniforms.uRim && (e.uniforms.uRim = { value: i.rim }), e.uniforms.uTrans && i.trans != null && (e.uniforms.uTrans = { value: i.trans }), e.fragmentShader = e.fragmentShader.replace("#include <normal_fragment_begin>", vr);
				}, a ? "floragrade-lite" : "floragrade"));
			}
			t.material = n.get(t.material), e = !0;
		}), e && (i.userData.envFloraGraded = !0, r++);
	}
	return r;
}
Sr.cache = /* @__PURE__ */ new Map();
function Cr(e, t = "slab") {
	let n = Cr.cache, r = `${e.uuid}|${t}`;
	if (!n.has(r)) {
		let i = t === "tablet" ? {
			sat: .4,
			mul: new F(.42, .45, .4),
			lift: 0
		} : {
			sat: .42,
			mul: new F(.445, .46, .41),
			lift: 0
		}, a = t === "tablet" ? "1.0" : "0.0";
		n.set(r, hr(e, i, (e) => {
			e.vertexShader = e.vertexShader.replace("#include <common>", "#include <common>\nvarying vec3 vSEPos; varying vec3 vSENrm;").replace("#include <begin_vertex>", "#include <begin_vertex>\nvSEPos = position; vSENrm = objectNormal;"), e.fragmentShader = e.fragmentShader.replace("#include <common>", "#include <common>\nvarying vec3 vSEPos; varying vec3 vSENrm;" + Ve).replace("#include <color_fragment>", `#include <color_fragment>
{
  vec3 q = vSEPos;
  vec2 u = abs(vSENrm.y) > 0.6 ? q.xz : (abs(vSENrm.x) > 0.6 ? q.zy : q.xy);   // face-aligned (no smearing)
  float fineK = max(${a}, step(0.6, abs(vSENrm.y)));                     // 0 on a slab's sides
  float n = evn(u * 2.3 + 3.1) * 0.55 + evn(u * 6.1 + 7.7) * 0.3 + mix(0.5, evn(u * 19.0), fineK) * 0.15;
  diffuseColor.rgb *= 0.66 + 0.6 * n;
  diffuseColor.rgb *= mix(1.0, 0.72, smoothstep(0.55, 0.75, evn(u * 0.9 + 5.0)));   // large damp stains
  float sp = smoothstep(0.8, 0.92, evn(u * 27.0 + 1.3)) * fineK;
  diffuseColor.rgb *= 1.0 - sp * 0.3;                                         // pitting
  float li = smoothstep(0.72, 0.8, evn(u * 3.7 + 11.0)) * step(0.0, vSENrm.y + 0.3);
  diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.62, 0.64, 0.5), li * 0.18); // lichen crusts
  diffuseColor.rgb *= mix(vec3(1.0), vec3(0.8, 0.86, 0.88), smoothstep(0.1, -0.7, vSENrm.y));   // under-sides: cool, dark
}`);
		}, t === "tablet" ? "stonetablet" : "stonegrade"));
	}
	return n.get(r);
}
Cr.cache = /* @__PURE__ */ new Map();
function wr() {
	for (let e of gr.cache.values()) e.dispose();
	gr.cache.clear();
	for (let e of Sr.cache.values()) e.dispose();
	Sr.cache.clear();
	for (let e of Cr.cache.values()) e.dispose();
	Cr.cache.clear();
}
//#endregion
//#region .research/plataformgame/src/engine/perf.js
var Tr = 45, Er = 1.18, Dr = 1.06, Or = 4, kr = .125, Ar = class {
	constructor({ min: e, max: t, apply: n, enabled: r = !0 }) {
		this.min = e, this.max = t, this.apply = n, this.enabled = r, this.ratio = t, this.last = 0, this.n = 0, this.sum = 0, this.best = 1e9, this.goodWindows = 0, this.ceiling = t, this.ceilingUntil = 0, this.cooldown = 4e3, this.changes = 0, this.probeFrom = null;
	}
	tick(e) {
		if (!this.enabled) return;
		let t = this.last ? e - this.last : 0;
		if (this.last = e, t <= 0 || t > 100 || document.hidden || (t < this.best ? this.best = Math.max(t, 4) : this.best += (t - this.best) * 5e-4, this.sum += t, this.n++, this.n < Tr)) return;
		let n = this.sum / this.n;
		this.sum = 0, this.n = 0;
		let r = Math.max(this.best, 1e3 / 144);
		if (e > this.ceilingUntil && (this.ceiling = this.max), n > r * Er && this.ratio > this.min) {
			this.ceiling = this.ratio - kr, this.ceilingUntil = e + this.cooldown, this.cooldown = Math.min(this.cooldown * 2, 12e4);
			let t = this.probeFrom == null ? this.ratio - (n > r * 1.6 ? kr * 2 : kr) : this.probeFrom;
			this.probeFrom = null, this.set(t), this.goodWindows = 0;
		} else if (n < r * Dr) {
			if (++this.goodWindows >= Or && this.ratio < Math.min(this.max, this.ceiling)) {
				this.probeFrom = this.ratio, this.set(this.ratio + kr), this.goodWindows = 0;
				return;
			}
		} else this.goodWindows = 0;
		this.probeFrom = null;
	}
	set(e) {
		let t = Math.min(this.max, Math.max(this.min, Math.round(e * 1e3) / 1e3));
		t !== this.ratio && (this.ratio = t, this.changes++, this.apply(t));
	}
	setLimits(e, t) {
		this.min = e, this.max = t, this.ceiling = Math.min(this.ceiling, t), (this.ratio > t || this.ratio < e) && this.set(this.ratio);
	}
};
function jr() {
	let e = new URLSearchParams(location.search).get("drs");
	return e === "1" || e !== "0" && !navigator.webdriver;
}
function Mr(e) {
	let t = /* @__PURE__ */ new Set(), n = /* @__PURE__ */ new Set();
	e.traverse((e) => {
		e.geometry && !e.geometry.userData?.persistent && t.add(e.geometry);
		let r = Array.isArray(e.material) ? e.material : e.material ? [e.material] : [];
		for (let e of r) {
			for (let t in e) {
				let r = e[t];
				r && r.isTexture && !r.userData?.persistent && n.add(r);
			}
			if (e.uniforms) for (let t in e.uniforms) {
				let r = e.uniforms[t]?.value;
				r && r.isTexture && !r.userData?.persistent && n.add(r);
			}
		}
		e.isInstancedMesh && e.dispose?.(), e.isSkinnedMesh && e.skeleton?.boneTexture && e.skeleton.dispose(), e.isLight && e.shadow?.map && (e.shadow.map.dispose(), e.shadow.map = null);
	});
	for (let e of t) e.dispose();
	for (let e of n) e.dispose();
	return {
		geometries: t.size,
		textures: n.size
	};
}
//#endregion
//#region .research/plataformgame/src/render/env/undercroft.js
function Nr(e) {
	let t = e.map, n = t.h - 1, r = -1, i = -1;
	for (let e = 0; e < t.w; e++) t.isSolid(e, n) && (r < 0 && (r = e), i = e + 1);
	return r < 0 ? null : {
		x0: r,
		x1: i
	};
}
function Pr(e, t = Fr.wallZ, n = .75) {
	return e ? (r, i) => {
		if (i >= t) return r > e.x0 + 1 && r < e.x1 - 1;
		let a = (16.5 - t) / (16.5 - i), o = n * (16.5 - i) * (1 - a);
		return r - o > e.x0 + Fr.wallIn && r + o < e.x1 - Fr.wallIn;
	} : null;
}
var Fr = {
	wallZ: -18,
	wallIn: 3,
	fade: 7,
	hemi: .42,
	sun: .55,
	sunColor: 13622512,
	fog: 924189,
	fogNear: 22,
	fogFar: 72,
	stone: 3096639,
	mortar: 857108,
	algae: 793108,
	salt: 9413530,
	day: 16769712,
	flame: 16757575,
	flameCore: 16773577,
	glow: 16751164,
	shaft: 15330514,
	bay: 13,
	pierX: 1.2,
	pierW: 2.4,
	pierD: 1.2,
	plinthH: 1.5,
	capY: 12.5,
	capH: .6,
	nicheW: 3.4,
	nicheY: 2.8,
	nicheH: 4.6,
	nicheD: 1.3,
	archW: .95,
	archD: .4,
	friezeY: 10.1,
	friezeH: 1.9,
	colZ: -9,
	colW: 1.7,
	colSpring: 17,
	colArch: 1.1,
	colClear: 14,
	thick: 1.6,
	water: {
		uDeep: 329741,
		uMid: 725529,
		uShallow: 1450026,
		uReflCanopy: 659478,
		uReflMist: 1713200,
		uFoam: 725529,
		uSunGlow: 0,
		uSunCore: 0,
		uWarmSky: 1777702,
		uMistCool: 1121058,
		uMistWarm: 1841686
	}
}, Ir = (e, t, n) => {
	let r = Math.min(1, Math.max(0, (n - e) / (t - e)));
	return r * r * (3 - 2 * r);
}, Lr = (e) => {
	let t = Math.sin(e * 127.1 + 311.7) * 43758.5453;
	return t - Math.floor(t);
};
function Rr(e, t, n, r, i, a) {
	let o = [], s = 1.25, c = 2.6, l = 11 + 10 * Lr(a * .7), u = null, d = 0;
	for (let f = n, p = 0; f < r - 1e-6; f += s, p++) {
		let n = f - i, m = Lr(a + p * 1.37), h = Lr(a * 3.1 + p * .71);
		d = Math.min(3.9, Math.max(-1.3, d + (m - .5) * 2.6));
		let g = Math.max(0, n - 7) * (.36 + .26 * Lr(a + Math.floor(p / 5))) + 3.4 * Math.exp(-(((n - l) / 3.5) ** 2)), _ = Math.max(0, g + d - (h > .85 ? 1.3 : 0)), v = (Math.round(f / s) % 2 + 2) % 2 * 1.3, y = Math.round((e + t * _ + v) / c) * c - v, b = Math.min(r, f + s), x = Math.min(.12 + .2 * h, u === null ? 0 : .4 * Math.abs(y - u));
		u === null ? o.push([y, f]) : (y - u) * t > .05 ? (o.pop(), o.push([u, f - x], [u + t * x, f], [y, f])) : (u - y) * t > .05 && o.push([y + t * x, f], [y, f + x]), o.push([y, b]), u = y;
	}
	return o;
}
function zr(e, t, n) {
	let r = Fr, i = r.wallZ, a = e.x0 + r.wallIn, s = e.x1 - r.wallIn, l = Math.floor((t - .5) / 1.25) * 1.25, u = t + 48, d = [], f = [], p = (e, ...t) => {
		for (let n of t) d.push(n[0], n[1], n[2]), f.push(e);
	}, m = (e, t, n, r, i) => p(e, t, n, r, t, r, i), h = (e, t, n, r = 8) => {
		let i = new D(e, r), a = i.index ? i.toNonIndexed() : i, o = a.attributes.position.array;
		for (let e = 0; e < o.length; e += 3) d.push(o[e], o[e + 1], t), f.push(n);
		i.dispose(), a.dispose();
	}, g = (e, t, n, r, a, o, s = i) => {
		m(e, [
			t,
			r,
			o
		], [
			n,
			r,
			o
		], [
			n,
			a,
			o
		], [
			t,
			a,
			o
		]), m(e, [
			t,
			r,
			s
		], [
			t,
			r,
			o
		], [
			t,
			a,
			o
		], [
			t,
			a,
			s
		]), m(e, [
			n,
			r,
			o
		], [
			n,
			r,
			s
		], [
			n,
			a,
			s
		], [
			n,
			a,
			o
		]), m(e, [
			t,
			a,
			o
		], [
			n,
			a,
			o
		], [
			n,
			a,
			s
		], [
			t,
			a,
			s
		]), m(e, [
			t,
			r,
			s
		], [
			n,
			r,
			s
		], [
			n,
			r,
			o
		], [
			t,
			r,
			o
		]);
	}, v = Rr(a, 1, l, u, t, 11.3), y = Rr(s, -1, l, u, t, 47.9), b = new C();
	b.moveTo(v[0][0], l);
	for (let [e, t] of y) b.lineTo(e, t);
	for (let e = v.length - 1; e > 0; e--) b.lineTo(v[e][0], v[e][1]);
	for (let e of [v, y]) for (let t = 0; t + 1 < e.length; t++) {
		let [n, a] = e[t], [o, s] = e[t + 1];
		m(5, [
			n,
			a,
			i
		], [
			o,
			s,
			i
		], [
			o,
			s,
			i - r.thick
		], [
			n,
			a,
			i - r.thick
		]);
	}
	let x = (e, t, n) => v.every(([t, r]) => r > n || e > t + .8) && y.every(([e, r]) => r > n || t < e - .8), S = t, w = r.pierW / 2, T = i + r.pierD, E = S + r.nicheY + r.nicheH, O = r.nicheW / 2, k = S + r.capY + r.capH, A = (r.bay - r.pierW) / 2, j = A + r.archW, M = i + r.archD;
	for (let e = Math.ceil((a - r.pierX) / r.bay) * r.bay + r.pierX; e < s; e += r.bay) {
		if (x(e - w - .4, e + w + .4, k + 2)) {
			let t = k + 2;
			for (; t < u && x(e - w - .4, e + w + .4, t + 1.25);) t += 1.25;
			g(3, e - w - .35, e + w + .35, l, S + r.plinthH, T + .4), m(3, [
				e - w - .35,
				S + r.plinthH,
				T + .4
			], [
				e + w + .35,
				S + r.plinthH,
				T + .4
			], [
				e + w,
				S + r.plinthH + .3,
				T
			], [
				e - w,
				S + r.plinthH + .3,
				T
			]), g(2, e - w, e + w, S + r.plinthH, S + r.capY, T), g(3, e - w - .3, e + w + .3, S + r.capY, k, T + .35), m(3, [
				e - w,
				S + r.capY - .35,
				T
			], [
				e + w,
				S + r.capY - .35,
				T
			], [
				e + w + .3,
				S + r.capY,
				T + .35
			], [
				e - w - .3,
				S + r.capY,
				T + .35
			]), g(2, e - w, e + w, k, t, T);
		}
		let t = e + r.bay / 2;
		if (!x(t - j - .5, t + j + .5, k + j)) continue;
		let n = new _();
		n.moveTo(t - O, S + r.nicheY), n.lineTo(t - O, E), n.absarc(t, E, O, Math.PI, 0, !0), n.lineTo(t + O, S + r.nicheY), n.lineTo(t - O, S + r.nicheY), b.holes.push(n);
		let a = n.getPoints(8);
		for (let e = 0; e + 1 < a.length; e++) {
			let t = a[e], n = a[e + 1];
			m(1, [
				t.x,
				t.y,
				i
			], [
				n.x,
				n.y,
				i
			], [
				n.x,
				n.y,
				i - r.nicheD
			], [
				t.x,
				t.y,
				i - r.nicheD
			]);
		}
		h(new C(a.map((e) => new be(e.x, e.y))), i - r.nicheD, 1), g(3, t - O - .3, t + O + .3, S + r.nicheY - .3, S + r.nicheY, i + .35), g(3, e + w, e + r.bay - w, S + r.friezeY + r.friezeH, S + r.friezeY + r.friezeH + .3, i + .22);
		for (let e = 0; e < 12; e++) {
			let n = Math.PI * (1 - e / 12), r = Math.PI * (1 - (e + 1) / 12), a = (e, n, r) => [
				t + Math.cos(n) * e,
				k + Math.sin(n) * e,
				r
			];
			m(4, a(A, n, M), a(j, n, M), a(j, r, M), a(A, r, M)), m(4, a(A, r, i), a(A, r, M), a(A, n, M), a(A, n, i)), m(4, a(j, n, i), a(j, n, M), a(j, r, M), a(j, r, i));
		}
	}
	h(b, i, 0);
	let N = r.colZ, P = r.colW / 2, te = S + r.colSpring, ne = (r.bay - r.colW) / 2, re = ne + r.colArch, ie = null;
	for (let e = Math.ceil((a - r.pierX - r.bay / 2) / r.bay) * r.bay + r.pierX + r.bay / 2; e < s; e += r.bay) {
		if (e < a + r.colClear || e > s - r.colClear) {
			ie = null;
			continue;
		}
		if (g(6, e - P, e + P, l, u, N + P, N - P), ie !== null) {
			let t = (ie + e) / 2;
			for (let e = 0; e < 10; e++) {
				let n = Math.PI * (1 - e / 10), r = Math.PI * (1 - (e + 1) / 10), i = (e, n, r) => [
					t + Math.cos(n) * e,
					te + Math.sin(n) * e,
					r
				];
				m(7, i(ne, n, N + P), i(re, n, N + P), i(re, r, N + P), i(ne, r, N + P)), m(7, i(ne, r, N - P), i(ne, r, N + P), i(ne, n, N + P), i(ne, n, N - P));
			}
		}
		ie = e;
	}
	let I = new le();
	I.setAttribute("position", new c(d, 3)), I.setAttribute("aKind", new c(f, 1)), I.computeBoundingSphere();
	let ae = new o({
		uniforms: {
			uStone: { value: new F(r.stone) },
			uMortar: { value: new F(r.mortar) },
			uAlgae: { value: new F(r.algae) },
			uSalt: { value: new F(r.salt) },
			uShaft: { value: new F(r.shaft) },
			uDay: { value: new F(r.day) },
			uFog: { value: new F(r.fog) },
			uWaterY: { value: t },
			uX: { value: new be(a, s) },
			uBay: { value: new ee(r.bay, r.pierX, k - t, r.friezeY) },
			uTier: { value: n === "low" ? .66 : 1 }
		},
		vertexShader: "attribute float aKind; varying vec3 vW; varying float vKind;\n      void main(){ vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; vKind = aKind; gl_Position = projectionMatrix * viewMatrix * w; }",
		fragmentShader: `uniform vec3 uStone, uMortar, uAlgae, uSalt, uShaft, uDay, uFog; uniform float uWaterY, uTier; uniform vec2 uX; uniform vec4 uBay;
      varying vec3 vW; varying float vKind;
      float h21(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }
      float vn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
        return mix(mix(h21(i), h21(i + vec2(1.0, 0.0)), f.x), mix(h21(i + vec2(0.0, 1.0)), h21(i + vec2(1.0, 1.0)), f.x), f.y); }
      // a tithe bearer (the frieze): a figure walking right under a slab held overhead; p in tiles, 0 at its feet
      float bearer(vec2 p){
        float legs = max(abs(abs(p.x + 0.02 * (p.y - 0.3)) - 0.075 - 0.22 * (0.34 - p.y)) - 0.045, abs(p.y - 0.17) - 0.17);
        float body = max(abs(p.x - 0.03 * p.y) - 0.15 + 0.05 * (p.y - 0.34), abs(p.y - 0.64) - 0.3);
        float head = length(p - vec2(0.06, 1.06)) - 0.1;
        float arms = max(abs(abs(p.x - 0.02) - 0.15) - 0.035, abs(p.y - 1.1) - 0.2);
        float slab = max(abs(p.x - 0.02) - 0.36, abs(p.y - 1.37) - 0.1);
        return min(min(min(legs, body), min(head, arms)), slab);
      }
      void main(){
        vec3 n = normalize(cross(dFdx(vW), dFdy(vW)));
        float hy = vW.y - uWaterY, k = floor(vKind + 0.5);
        bool side = abs(n.x) > 0.6, horiz = abs(n.y) > 0.6;
        // ---- coursing (world space; a side face runs its course along z)
        float u = side ? vW.z * 1.3 + vW.x : vW.x;
        float row = floor(vW.y / 1.25), bl = 2.6, off = mod(row, 2.0) * 1.3;
        if (k == 2.0 || k == 6.0) { bl = 1.2; off = mod(row, 2.0) * 0.6; }
        vec2 b = vec2((u + off) / bl, vW.y / 1.25);
        float jxs = bl;
        if (k == 4.0) {                                             // voussoirs: radial joints round the bay's arch
          float cx = (floor((vW.x - uBay.y) / uBay.x) + 0.5) * uBay.x + uBay.y;
          vec2 d = vec2(vW.x - cx, hy - uBay.z);
          b = vec2(atan(d.y, d.x) / 0.2618, (length(d) - ${A.toFixed(2)}) / ${r.archW.toFixed(2)});
          jxs = 1.4;
        }
        if (k == 7.0) {                                             // the colonnade's arches: voussoirs round their own centres
          float cx = floor((vW.x - uBay.y) / uBay.x + 0.5) * uBay.x + uBay.y;
          vec2 d = vec2(vW.x - cx, hy - ${r.colSpring.toFixed(1)});
          b = vec2(atan(d.y, d.x) / 0.2618, (length(d) - ${((r.bay - r.colW) / 2).toFixed(2)}) / ${r.colArch.toFixed(2)});
          jxs = 1.4;
        }
        if (k == 3.0) b = vec2(u / 1.7, 0.5);                        // mouldings: long dressed stones
        vec2 cell = floor(b), f = fract(b);
        float jx = min(f.x, 1.0 - f.x) * jxs, jy = (k == 3.0 || horiz) ? 9.0 : min(f.y, 1.0 - f.y) * 1.25;
        float jd = min(jx, jy);
        float bn = h21(cell + k * 17.0);
        vec3 c = uStone * (0.74 + 0.38 * bn * bn);
        c *= 0.82 + 0.36 * vn(vW.xy * vec2(0.23, 0.31));             // patches of darker, wetter stone
        if (k == 3.0 || k == 4.0) c *= 1.12;                          // dressed stone: a touch paler
        // each block's pillowed face: a lit top arris, a shaded foot (light from above), then the dark joint
        float relief = (k == 3.0 || horiz) ? 0.0 : smoothstep(0.8, 0.97, f.y) * 0.14 - smoothstep(0.22, 0.02, f.y) * 0.16;
        c *= 1.0 + relief;
        c = mix(mix(uMortar, c * 0.45, 0.5), c, smoothstep(0.025, 0.075, jd));   // soft joints: a wall, not a grid
        // ---- the frieze of the tithe: bearers walking right under their slabs, a carved band under the cornice
        if (k == 0.0 && hy > uBay.w && hy < uBay.w + 1.9) {
          vec2 fp = vec2(mod(vW.x, 1.3) - 0.65, hy - uBay.w - 0.2);
          float sd = bearer(fp), up = bearer(fp - vec2(0.0, 0.05)), sh = bearer(fp + vec2(0.04, 0.06));
          vec3 fc = uStone * 0.4;                                     // the cut-back ground of the relief
          fc *= 1.0 - 0.4 * step(sh, 0.0) * step(0.0, sd);            // each figure's shadow on the ground
          fc = mix(fc, uStone * (1.0 + 0.35 * step(0.0, up)), step(sd, 0.0));   // the figures stand proud, their tops lit
          c = mix(c, fc, smoothstep(0.02, 0.08, min(hy - uBay.w, uBay.w + 1.9 - hy)));
        }
        // ---- faceted light: the cool crack-light from the upper left; the niches' and pilasters' occlusion
        vec3 Ld = normalize(vec3(-0.45, 0.75, 0.5));
        c *= 0.42 + 0.58 * max(dot(n, Ld), 0.0);
        if (k == 1.0) c *= n.z > 0.6 ? 0.3 : 0.7 - 0.3 * smoothstep(0.0, -1.3, vW.z - (${i.toFixed(1)}));
        float px = mod(vW.x - uBay.y + uBay.x * 0.5, uBay.x) - uBay.x * 0.5;
        if (k == 0.0) c *= 0.62 + 0.38 * smoothstep(1.2, 2.6, abs(px));   // contact shadow beside the pilasters
        if (k >= 6.0) c *= n.x < -0.6 ? 0.42 : 0.24;                  // the colonnade: nearer, darker silhouettes, a cool lit flank
        // ---- water: the algae band, two tide lines, seepage and lime streaks down the joints
        float e = vn(vec2(vW.x * 0.8, 1.0)) * 0.5;
        float wet = 1.0 - smoothstep(1.5 + e, 1.8 + e, hy);
        c = mix(c, uAlgae * (0.8 + 0.5 * bn), wet * 0.85);
        float tide = exp(-pow((hy - 2.3 - e) / 0.09, 2.0)) * 0.5 + exp(-pow((hy - 3.9 - e * 1.6) / 0.07, 2.0)) * 0.25;
        c = mix(c, uSalt * 0.5, tide * (1.0 - wet) * (horiz ? 0.3 : 1.0));
        float sx = vW.x * 1.7 + (side ? vW.z : 0.0);
        float sk = h21(vec2(floor(sx), 5.0)), sTop = 5.0 + 14.0 * h21(vec2(floor(sx), 9.0));
        float seep = step(0.84, sk) * smoothstep(0.5, 0.15, abs(fract(sx) - 0.5)) * smoothstep(sTop, sTop - 1.0, hy) * smoothstep(sTop - 9.0, sTop - 3.0, hy);
        c *= 1.0 - 0.45 * seep;
        float lime = step(0.93, h21(vec2(floor(sx * 0.7), 2.0))) * smoothstep(0.35, 0.1, abs(fract(sx * 0.7) - 0.5)) * smoothstep(sTop + 2.0, sTop, hy) * smoothstep(sTop - 5.0, sTop - 1.0, hy);
        c = mix(c, uSalt * 0.7, lime * 0.5);
        // ---- up into the dark vault; the vault's damp air between the wall and the play strip
        float lean = max(0.0, hy - 7.0) * 0.47;                     // (the broken ends recede with height: raggedEnd)
        float day = max(smoothstep(uX.x + lean + 10.0, uX.x + lean, vW.x), smoothstep(uX.y - lean - 10.0, uX.y - lean, vW.x));   // (no roof there)
        c *= mix(1.0, 0.06, smoothstep(11.0, 26.0, hy) * (1.0 - day));
        c = mix(c, uFog, 0.22 * (1.0 - day));
        // ---- cold light shafts from the vault's cracks sliding down the wall (one in most bays), a pool at the foot
        float bay = floor((vW.x - uBay.y) / uBay.x);
        for (int i = 0; i < 2; i++) {
          float bi = bay - float(i), hs = h21(vec2(bi, 1.7));
          if (hs < 0.4) continue;
          float top = 24.0 + 6.0 * h21(vec2(bi, 4.1));
          float sx0 = (bi + 0.2 + 0.6 * h21(vec2(bi, 8.3))) * uBay.x + uBay.y + (top - hy) * 0.3;
          float wdt = 0.9 + 1.2 * hs;
          float beam = smoothstep(wdt, wdt * 0.3, abs(vW.x - sx0 + (side ? vW.z * 0.2 : 0.0))) * smoothstep(top, top - 6.0, hy) * smoothstep(-0.5, 3.0, hy);
          float pool = exp(-pow((vW.x - sx0) / (wdt * 1.6), 2.0)) * exp(-pow(hy / 2.5, 2.0));
          float face = (n.z > 0.3 || n.y > 0.5 ? 1.0 : 0.35) * (0.6 + 0.4 * hs);
          c = c * (1.0 + beam * 2.4 * uTier * face) + uShaft * (beam * 0.02 + pool * 0.06) * face;
        }
        // ---- the broken ends in daylight (the lagoon gate, the fallen chamber): warm light, moss on the broken ledges
        if (k == 5.0 && n.y > 0.6) c = mix(c, vec3(0.008, 0.022, 0.012) * (0.7 + 0.6 * bn), day * 0.5);
        c = mix(c, c * uDay * 3.2 + (k == 5.0 ? uDay * 0.05 : vec3(0.0)), day * (k == 5.0 ? 1.0 : 0.55));
        gl_FragColor = vec4(c * uTier, 1.0);
        #include <colorspace_fragment>
      }`,
		side: 2,
		fog: !1
	}), L = new V(I, ae);
	return L.name = "env-vault-wall", L.matrixAutoUpdate = !1, L.frustumCulled = !1, L.renderOrder = -1, L;
}
function Br(e, t) {
	let n = new w();
	if (n.name = "env-torches", !e.length) return n;
	let r = new f(1, 1);
	r.translate(0, .5, 0);
	let i = new Float32Array(e.length), a = new o({
		uniforms: {
			uTime: Fe.uTime,
			uFlame: { value: new F(Fr.flame) },
			uCore: { value: new F(Fr.flameCore) }
		},
		vertexShader: "attribute float seed; varying vec2 vUv; varying float vSeed;\n      void main(){ vUv = uv; vSeed = seed; gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position, 1.0); }",
		fragmentShader: "uniform float uTime; uniform vec3 uFlame, uCore; varying vec2 vUv; varying float vSeed;\n      void main(){\n        // card space: x -0.5..0.5 (0.9 tiles), y 0..1 (2.7 tiles): post to 0.6, bowl 0.58-0.66, flame 0.63-1\n        vec2 p = vec2(vUv.x - 0.5, vUv.y);\n        vec3 iron = vec3(0.045, 0.04, 0.038);\n        float post = step(abs(p.x), 0.045) * step(p.y, 0.6) + step(abs(p.x), 0.11) * step(p.y, 0.035);\n        float bowl = step(0.575, p.y) * step(p.y, 0.655) * step(abs(p.x), 0.08 + (p.y - 0.575) * 2.6);\n        float t = uTime * 7.0 + vSeed * 17.0;\n        float fy = (p.y - 0.62) / 0.36;                        // 0 at the bowl, 1 at the flame's tip\n        float sway = sin(t * 0.9 + fy * 3.0) * 0.035 * fy;\n        float w = 0.27 * (1.0 - fy * fy) * (0.8 + 0.2 * sin(t + fy * 6.0));\n        float flame = step(0.0, fy) * step(fy, 1.0) * smoothstep(w, w * 0.4, abs(p.x - sway));\n        float core = flame * smoothstep(0.55, 0.0, fy) * smoothstep(w * 0.55, 0.0, abs(p.x - sway));\n        float solid = clamp(post + bowl, 0.0, 1.0);\n        vec3 c = mix(uFlame * 1.6, uCore * 2.2, core);\n        vec4 o = solid > 0.5 ? vec4(iron, 1.0) : vec4(c, flame);\n        if (o.a < 0.02) discard;\n        gl_FragColor = o;\n        #include <colorspace_fragment>\n      }",
		transparent: !0,
		depthWrite: !1
	}), c = new u(r, a, e.length), l = new xe(), p = new s(), m = new B(), h = new B();
	e.forEach((e, t) => {
		c.setMatrixAt(t, l.compose(h.set(e.x, e.y - 1.7, e.z), p.identity(), m.set(1.1 * e.s, 2.7 * e.s, 1))), i[t] = t * .618 % 1;
	}), r.setAttribute("seed", new d(i, 1)), c.frustumCulled = !1, c.renderOrder = 6, c.name = "env-torch-cards", n.add(c);
	let g = new f(1, 1), _ = new Float32Array(e.length * 2), v = new Float32Array(e.length * 2), y = new o({
		uniforms: {
			uTime: Fe.uTime,
			uGlow: { value: new F(Fr.glow) }
		},
		vertexShader: "attribute float seed; attribute float k; varying vec2 vUv; varying float vSeed, vK;\n      void main(){ vUv = uv; vSeed = seed; vK = k; gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position, 1.0); }",
		fragmentShader: "uniform float uTime; uniform vec3 uGlow; varying vec2 vUv; varying float vSeed, vK;\n      void main(){\n        float r = length(vUv - 0.5) * 2.0;\n        float a = pow(max(0.0, 1.0 - r), 2.2);\n        float flick = 0.86 + 0.08 * sin(uTime * 9.0 + vSeed * 13.0) + 0.06 * sin(uTime * 23.0 + vSeed * 5.0);\n        a *= flick * vK;\n        gl_FragColor = vec4(uGlow * a, a);\n        #include <colorspace_fragment>\n      }",
		transparent: !0,
		depthWrite: !1,
		blending: 2,
		polygonOffset: !0,
		polygonOffsetFactor: -2,
		polygonOffsetUnits: -4
	}), b = new u(g, y, e.length * 2), x = new s().setFromEuler(new oe(-Math.PI / 2, 0, 0)), S = t === "low" ? .8 : .95;
	return e.forEach((e, t) => {
		b.setMatrixAt(2 * t, l.compose(h.set(e.x, e.y + .45, e.z - .12), p.identity(), m.set(5, 5, 1))), b.setMatrixAt(2 * t + 1, l.compose(h.set(e.x, e.y - 1.7 + .03, -.45), x, m.set(6.5, 4.4, 1))), _[2 * t] = _[2 * t + 1] = i[t], v[2 * t] = S, v[2 * t + 1] = .8;
	}), g.setAttribute("seed", new d(_, 1)), g.setAttribute("k", new d(v, 1)), b.frustumCulled = !1, b.renderOrder = 5, b.name = "env-torch-glow", n.add(b), n;
}
function Vr(e, t, n) {
	let r = e.map, i = [], a = (e) => {
		let t = r.h - 1;
		for (; t > 0 && r.isSolid(e, t - 1);) t--;
		return t;
	}, o = -99, s = 0;
	for (let e = t.x0 + 4; e < t.x1 - 4; e++) {
		let t = a(e), r = a(e + 1);
		if (t === r || e - o < 9) continue;
		o = e, s++;
		let c = Math.max(t, r), l = e * .37 % 1;
		i.push({
			x: e + 1,
			y: c + .4,
			z: -3.2 - l * 3.5,
			w: 1.6 + l * 1.4,
			h: (c - n) * 1.08,
			tilt: .22 + l * .1,
			seed: l
		}), s % 2 == 0 && i.push({
			x: e + 2.2,
			y: c + .4,
			z: -5.5 - l * 2,
			w: .9,
			h: (c - n) * 1.05,
			tilt: .26,
			seed: l + .5
		});
	}
	let c = mn(i);
	return c.name = "env-crack-shafts", c.traverse((e) => {
		e.material?.uniforms?.uColor && e.material.uniforms.uColor.value.set(Fr.shaft);
	}), {
		group: c,
		n: i.length
	};
}
function Hr({ scene: e, level: t, camera: n, tier: r = "high", waterY: i = -3.2, hemi: a, sun: o, atmosphere: s, focus: c, vault: l }) {
	let u = l ?? Nr(t), d = [], f = [], p = (t) => (e.add(t), f.push(t), t);
	if (!u) return {
		updaters: d,
		dispose() {},
		vault: null
	};
	p(zr(u, i, r));
	let m = (t.def.props || []).filter((e) => e.name === "torch_sconce").map((e) => ({
		x: e.x,
		y: e.y,
		z: e.z,
		s: e.s ?? 1
	}));
	p(Br(m, r));
	let h = Vr(t, u, i);
	p(h.group), s?.water && s.rays?.pools && s.water.setPools(s.rays.pools.filter((e) => e.x < u.x0 - 6 || e.x > u.x1 + 6));
	let g = {
		hemi: a.intensity,
		sun: o.intensity,
		sunColor: o.color.clone(),
		fog: e.fog?.color?.clone(),
		near: e.fog?.near,
		far: e.fog?.far,
		bg: e.background?.isColor ? e.background.clone() : null
	}, _ = s?.water?.material?.uniforms, v = {}, y = {};
	if (_) for (let e in Fr.water) _[e]?.value?.isColor && (v[e] = _[e].value.clone(), y[e] = new F(Fr.water[e]));
	let b = new F(Fr.sunColor), x = new F(Fr.fog), S = [s?.mist?.group, s?.dressing?.group].filter(Boolean), C = -1;
	return d.push(() => {
		let t = c ? c().x : n.position.x, r = Ir(u.x0 - 2, u.x0 + Fr.fade, t) * (1 - Ir(u.x1 - Fr.fade, u.x1 + 2, t));
		if (!(Math.abs(r - C) < 1e-4)) {
			C = r, a.intensity = g.hemi * (1 + (Fr.hemi - 1) * r), o.intensity = g.sun * (1 + (Fr.sun - 1) * r), o.color.copy(g.sunColor).lerp(b, r), e.fog && g.fog && (e.fog.color.copy(g.fog).lerp(x, r), e.fog.near = g.near + (Fr.fogNear - g.near) * r, e.fog.far = g.far + (Fr.fogFar - g.far) * r), g.bg && e.background?.isColor && e.background.copy(g.bg).lerp(x, r);
			for (let e in v) _[e].value.copy(v[e]).lerp(y[e], r);
			for (let e of S) e.visible = r < .85;
		}
	}), {
		updaters: d,
		vault: u,
		stats: {
			torches: m.length,
			shafts: h.n
		},
		dispose() {
			a.intensity = g.hemi, o.intensity = g.sun, o.color.copy(g.sunColor);
			for (let e in v) _[e].value.copy(v[e]);
			for (let t of f) e.remove(t), t.traverse((e) => {
				e.geometry?.dispose?.(), e.material?.dispose?.();
			});
		}
	};
}
//#endregion
//#region .research/plataformgame/src/game/player.js
var K = {
	width: .62,
	height: 1.62,
	crouchHeight: 1,
	walkMax: 6.2,
	runMax: 10.2,
	crouchMax: 2.4,
	accelGround: 44,
	accelRun: 18,
	decelGround: 38,
	skidDecel: 64,
	skidMin: 3,
	turnBoost: 1.6,
	crouchDecel: 13,
	accelAir: 28,
	accelAirTurn: 40,
	decelAir: 7,
	gravityUp: 36,
	gravityHoldApex: 19,
	gravityCut: 70,
	gravityDown: 80,
	maxFall: 23,
	jumpVel: 17.4,
	runJumpBonus: 1.3,
	apexThreshold: 2.6,
	coyote: .1,
	buffer: .13,
	wallSlideMax: 3.6,
	wallSlideAccel: 22,
	wallGrabVy: -.6,
	wallProbe: .08,
	wallJumpProbe: .22,
	wallJumpVx: 8.6,
	wallJumpVy: 16.4,
	wallJumpMaxRise: 8,
	wallLock: .15,
	wallStick: .1,
	wallReturn: .3,
	wallReturnMul: .3,
	wallCoyote: .12,
	gpHang: .2,
	gpSpeed: 28,
	gpRecover: .14,
	gpRiseMax: 3,
	gpBounce: 17.5,
	stompBounce: 12.5,
	stompBounceHeld: 17,
	stompLateJump: .1,
	cornerNudge: .34,
	blockNudge: .12,
	ledgeAssist: .3,
	hurtInvuln: 1.6,
	hurtKnock: 7,
	hurtLock: .3
}, Ur = Object.freeze({
	vy: 8,
	below: 3,
	cols: 4,
	rope: 2,
	fade: .3
}), Wr = .3, Gr = class {
	constructor(e, t, n) {
		this.game = e, this.x = t, this.y = n, this.px = t, this.py = n, this.vx = 0, this.vy = 0, this.h = K.height, this.facing = 1, this.grounded = !1, this.onOneWay = !1, this.sinceGround = 1, this.sincePress = 1, this.coyoteT = 0, this.bufferT = 0, this.jumping = !1, this.launched = !1, this.jumpHeld = !1, this.wall = 0, this.prevWall = 0, this.wallContact = 0, this.wallStickT = 0, this.wallLockT = 0, this.lastWallJumpDir = 0, this.wallSlideT = 0, this.wallClimbT = 9, this.wallEmitted = !1, this.wallPushSide = 0, this.wallPushT = 9, this.skid = !1, this.skidEmitted = !1, this.crouch = !1, this.gp = 0, this.gpT = 0, this.gpQueued = !1, this.dropT = 0, this.bounceT = 9, this.invulnT = 0, this.hurtT = 9, this.dead = !1, this.power = 0, this.airT = 0, this.lastGroundY = n, this.peakY = n, this.lastImpact = .5, this.stepAcc = 0, this.onSpring = !1, this.liana = null, this.lianaCarry = !1, this.lastLiana = null, this.lastLianaT = 9, this.lastLianaLock = 0, this.lastLianaNeedExit = !1, this.lastLianaExited = !0, this.gpLockT = 0, this.snapState = null, this.snapT = 9, this.visTh = 0, this.pvisTh = 0, this.visW = 0, this.lianaSnapX = 0, this.lianaSnapY = 0, this.lianaCatchT = -9, this.lianaLaunchT = 9, this.lianaLaunchTop = !1, this.lianaDropT = 9, this.doomT = -1, this.raft = null, this.carryVx = 0, this.popT = 9, this._anim = {
			vx: 0,
			vy: 0,
			grounded: !0,
			runSpeed: K.runMax,
			wall: 0,
			skid: !1,
			crouch: !1,
			groundPound: 0,
			glide: !1,
			hurt: !1,
			pose: void 0,
			landImpact: .5,
			swingTh: 0,
			liana: null,
			lianaLaunch: null,
			lianaDrop: -1
		}, this._animLiana = {
			th: 0,
			w: 0,
			vt: 0,
			r: 0,
			amp: 0,
			pump: 0,
			climb: !1,
			slide: !1,
			fray01: 0,
			facing: 1,
			catchT: 0
		}, this._animLaunch = {
			t: 0,
			top: !1
		};
	}
	get aabb() {
		let e = K.width / 2;
		return {
			x0: this.x - e,
			x1: this.x + e,
			y0: this.y,
			y1: this.y + this.h
		};
	}
	get coyote() {
		return K.coyote * (this.game.diff?.coyoteMul ?? 1);
	}
	get buffer() {
		return K.buffer * (this.game.diff?.bufferMul ?? 1);
	}
	get groundPounding() {
		return this.gp !== 0;
	}
	step(e, t) {
		let n = this.game, r = n.map, i = n.events;
		if (this.px = this.x, this.py = this.y, this.pvisTh = this.visTh, this.frame = (this.frame || 0) + 1, this.dead) return;
		this.invulnT > 0 && (this.invulnT -= e), this.hurtT += e, this.bounceT += e, this.wallClimbT += e, this.wallPushT += e, this.dropT > 0 && (this.dropT -= e), this.gpLockT > 0 && (this.gpLockT -= e), this.lastLianaT += e, this.lianaLaunchT += e, this.lianaDropT += e, this.popT += e;
		let a = t.axisX(), o = t.held("run"), s = t.held("down"), c = t.pressed("jump"), l = t.pressed("down");
		if (this.jumpHeld = t.held("jump"), this.liana) {
			this.stepLiana(e, t, a, o, s, c);
			return;
		}
		(this.visTh !== 0 || this.visW !== 0) && this.settleSwingTilt(e), this.snapState && (this.snapT += e, c && this.snapT <= W.snapCoyote * (n.diff?.coyoteMul ?? 1) ? (this.launchFromLiana(this.snapState, a, !0), c = !1) : this.snapT > .5 && (this.snapState = null)), c ? this.sincePress = 0 : this.sincePress += e;
		let u = this.hurtT < K.hurtLock, d = !u && Math.abs(a) > .2 ? Math.sign(a) : 0, f = s && !u && (t.lastDevice !== "touch" || Math.abs(a) < .55);
		this.grounded && f && this.gp === 0 ? this.setCrouch(!0) : this.crouch && (!f || !this.grounded) && this.hasHeadroom(K.height) && this.setCrouch(!1);
		let p = Math.abs(a) > .2 ? Math.min(1, Math.abs(a) * 1.25) : 1, m = (this.crouch && this.grounded ? K.crouchMax : o || this.lianaCarry ? K.runMax : K.walkMax) * p;
		if (this.skid = !1, this.gp !== 0) this.vx = Kr(this.vx, 0, 60 * e);
		else if (this.wallLockT > 0) this.wallLockT -= e, d !== 0 && d !== this.lastWallJumpDir && (this.facing = d);
		else if (this.grounded) {
			if (d !== 0) {
				if (Math.sign(this.vx) === -d && Math.abs(this.vx) > K.skidMin && !this.crouch) this.vx += d * K.skidDecel * e, this.skid = !0, Math.sign(this.vx) !== -d && (this.vx = d * K.turnBoost), this.skidEmitted ||= (i.emit(G.SKID, {
					x: this.x,
					y: this.y,
					dir: d
				}), !0);
				else if (Math.abs(this.vx) > m && Math.sign(this.vx) === d) this.vx = Kr(this.vx, d * m, (this.crouch ? K.crouchDecel : K.decelGround * .5) * e), this.skidEmitted = !1;
				else {
					let t = Math.abs(this.vx) > K.walkMax ? K.accelRun : K.accelGround;
					this.vx = Kr(this.vx, d * m, t * e), this.skidEmitted = !1;
				}
				this.facing = d;
			} else this.vx = Kr(this.vx, 0, (this.crouch ? K.crouchDecel : K.decelGround) * e), this.skidEmitted = !1;
		} else if (d !== 0) {
			let t = Math.sign(this.vx) === -d, n = d === this.lastWallJumpDir && this.wallClimbT < K.wallLock + K.wallReturn ? K.wallReturnMul : 1;
			t ? this.vx += d * K.accelAirTurn * n * e : Math.abs(this.vx) < m && (this.vx = Math.min(Math.abs(this.vx) + K.accelAir * n * e, m) * d), this.facing = d;
		} else this.vx = Kr(this.vx, 0, K.decelAir * e);
		this.vx = qr(this.vx, -K.runMax * 1.15, K.runMax * 1.15);
		let h = !this.grounded;
		this.wallContact = 0, h && this.gp === 0 && (d !== 0 && this.touchingWall(d, K.wallJumpProbe) ? (this.wallContact = d, this.wallPushSide = d, this.wallPushT = 0) : this.prevWall && this.touchingWall(this.prevWall, K.wallJumpProbe) ? this.wallContact = this.prevWall : this.wallPushT < K.wallCoyote && this.touchingWall(this.wallPushSide, K.wallJumpProbe) ? this.wallContact = this.wallPushSide : this.wallClimbT < .8 && this.touchingWall(-this.lastWallJumpDir, K.wallJumpProbe) && (this.wallContact = -this.lastWallJumpDir));
		let g = this.wall;
		this.wall = 0, h && this.gp === 0 && this.vy < .5 && !u && (d !== 0 && this.touchingWall(d, K.wallProbe) ? this.wall = d : this.prevWall && this.wallStickT > 0 && this.touchingWall(this.prevWall, K.wallProbe) && (this.wall = this.prevWall)), this.wall ? (d === this.wall ? this.wallStickT = K.wallStick : (this.wallStickT -= e, d === -this.wall && (this.vx = 0)), this.prevWall = this.wall, this.lianaCarry = !1, this.facing = -this.wall, g || (this.wallSlideT = 0, this.vy < K.wallGrabVy && (this.vy = Math.max(this.vy, -1.2))), this.wallSlideT += e, this.vx * this.wall > 0 && (this.vx = 0), this.moveX(this.wall * (K.wallProbe + .01), n.map)) : (this.wallStickT = 0, this.wallSlideT = 0, this.wallContact || (this.prevWall = 0)), this.wall && f && (this.wall = 0, this.wallStickT = 0), this.wall && this.vy < 0 && !this.wallEmitted ? (i.emit(G.WALL_SLIDE, {
			x: this.x,
			y: this.y,
			dir: this.wall,
			active: !0
		}), this.wallEmitted = !0) : (!this.wall || this.vy >= 0) && this.wallEmitted && (i.emit(G.WALL_SLIDE, {
			x: this.x,
			y: this.y,
			dir: 0,
			active: !1
		}), this.wallEmitted = !1), this.grounded ? (this.sinceGround = 0, this.airT = 0) : (this.sinceGround += e, this.airT += e), (this.grounded || this.wall || this.y > this.peakY) && (this.peakY = this.y), c && (this.gp === 1 || this.gp === 2) ? this.popArm = !0 : this.gp === 0 && (this.popArm = !1);
		let _ = this.popArm && this.gp === 3 && this.raft && this.popT <= q.popWindow * (this.game.diff?.bufferMul ?? 1);
		(this.sincePress <= this.buffer || _) && !u && this.gp !== 2 && this.gp !== 1 && (this.grounded && f && this.onOneWay && this.standingOnlyOnOneWay() ? this.dropThrough() : this.sinceGround <= this.coyote && !this.jumping && this.dropT <= 0 ? this.groundJump() : h && (this.wall || this.wallContact && this.vy < K.wallJumpMaxRise) && this.wallJump(this.wall || this.wallContact)), c && this.bounceT < K.stompLateJump && this.vy > 0 && this.vy < K.stompBounceHeld && (this.vy = K.stompBounceHeld - (K.stompLateJump > 0 ? this.bounceT * K.gravityUp : 0), this.jumping = !0, this.sincePress = 1), h && this.gp === 0 && !u && this.dropT <= 0 && this.gpLockT <= 0 ? (l && !this.wall && (this.gpQueued = !0), this.gpQueued && (!s || this.wall) && (this.gpQueued = !1), this.gpQueued && this.vy <= K.gpRiseMax && this.airT > .05 && this.startGroundPound()) : this.grounded && (this.gpQueued = !1);
		let v = K.maxFall;
		if (this.gp === 1) this.gpT += e, this.vy = 0, this.gpT >= K.gpHang && (this.gp = 2, this.vy = -K.gpSpeed);
		else if (this.gp === 2) this.vy = -K.gpSpeed, v = K.gpSpeed;
		else if (this.gp === 3) this.gpT += e, this.gpT >= K.gpRecover && (this.gp = 0), this.vy -= K.gravityDown * e;
		else {
			let t = this.launched && this.jumpHeld && Math.abs(this.vy) < K.apexThreshold, n;
			n = this.vy > 0 ? this.jumping && !this.jumpHeld ? K.gravityCut : t ? K.gravityHoldApex : K.gravityUp : t ? K.gravityHoldApex : K.gravityDown, this.vy -= n * e, this.wall && this.vy < 0 && (v = K.wallSlideMax, this.vy = this.vy < -v ? Kr(this.vy, -v, 90 * e) : Math.max(this.vy, K.wallGrabVy - K.wallSlideAccel * this.wallSlideT));
		}
		this.vy < -v && (this.vy = Kr(this.vy, -v, 120 * e));
		let y = this.grounded, b = -this.vy, x = this.vx * e, S = this.vy * e, C = Math.max(1, Math.ceil(Math.max(Math.abs(x), Math.abs(S)) / Wr));
		this.grounded = !1, this.onOneWay = !1;
		for (let t = 0; t < C; t++) this.moveX(this.vx * e / C, r), this.moveY(this.vy * e / C, r);
		this.grounded && !y && this.onLand(b), this.grounded && Math.abs(this.vx) > 1 && (this.stepAcc += Math.abs(this.vx) * e, this.stepAcc > 1.35 && (this.stepAcc = 0, i.emit(G.STEP, {
			x: this.x,
			y: this.y,
			speed: Math.abs(this.vx)
		}))), this.carryVx && this.applyCarry(e), !this.grounded && n.lianas?.length && this.tryGrabLiana(), this.resolveEnemies(), this.overlapsHazard(r) && this.hurt(this.x - this.facing, "hazard");
		let w = n.diff;
		if (this.doomT >= 0) {
			this.doomT += e, (this.doomT >= Ur.fade - 1e-9 || this.y < -6) && this.die("pit");
			return;
		}
		if (n.level?.def?.fallDoom && !this.dead && this.fallIsDoomed()) {
			if (w?.pitRescue && n.startRescue?.(this)) return;
			this.doomT = 0, i.emit(G.DOOM, {
				x: this.x,
				y: this.y,
				vx: this.vx,
				vy: this.vy
			});
			return;
		}
		if (!(w?.pitRescue && this.y < w.pitRescueY && !this.dead && n.startRescue?.(this)) && (this.y < -6 && this.die("pit"), n.river && !this.dead && n.state === "play")) {
			let e = Yr(n.river, this);
			e && this.swept(e);
		}
	}
	applyCarry(e) {
		if (this.grounded || this.wall || this.liana) {
			this.carryVx = 0;
			return;
		}
		let t = this.x, n = this.vx, r = this.carryVx * e;
		this.moveX(r, this.game.map), Math.abs(this.x - (t + r)) > 1e-6 && (this.carryVx = 0, this.vx = n);
	}
	swept(e) {
		let t = this.game;
		if (e.ashore && t.startRescue?.(this, {
			to: {
				x: e.ashore[0],
				y: e.ashore[1]
			},
			free: !0
		})) {
			t.events.emit(G.RAFT, {
				x: this.x,
				y: this.y,
				w: 0,
				id: "",
				phase: "ashore",
				toX: e.ashore[0],
				toY: e.ashore[1]
			});
			return;
		}
		t.diff?.pitRescue && t.startRescue?.(this) || this.die("water");
	}
	fallIsDoomed() {
		let e = this.game, t = e.map, n = Ur;
		if (this.grounded || this.liana || this.vy >= -n.vy || this.y > (e.safeGround?.y ?? this.y) - n.below) return !1;
		let r = Math.floor(this.x), i = Math.floor(this.y + 1e-6) - 1;
		for (let e = r - n.cols; e <= r + n.cols; e++) if (!(e < 0 || e >= t.w)) {
			for (let n = Math.min(i, t.h - 1); n >= 0; n--) if ((t.isSolid(e, n) || t.isOneWay(e, n)) && !t.isSolid(e, n + 1)) return !1;
		}
		let a = this.x, o = this.y + W.gripLo, s = this.y + W.gripHi;
		for (let t of e.lianas ?? []) {
			if (t.dead || t.snapped || Math.abs(t.x - a) > t.len + n.rope + 1) continue;
			let e = t.angleNow();
			if (Xe(t.x, t.y, t.x + t.len * Math.sin(e), t.y - t.len * Math.cos(e), a, o, a, s) <= n.rope) return !1;
		}
		return !0;
	}
	onLand(e) {
		let t = this.game.events;
		if (this.jumping = !1, this.launched = !1, this.lianaCarry = !1, this.lastLianaNeedExit = !1, this.lastGroundY = this.y, this.gp === 2) this.gp = 3, this.gpT = 0, t.emit(G.GROUND_POUND, {
			x: this.x,
			y: this.y,
			phase: "land",
			impact: 1
		}), this.lastImpact = 1, t.emit(G.LAND, {
			x: this.x,
			y: this.y,
			impact: 1
		});
		else {
			let n = qr((this.peakY - this.y - 3.5) / 5, 0, 1);
			this.lastImpact = n, t.emit(G.LAND, {
				x: this.x,
				y: this.y,
				impact: n,
				fallSpeed: e
			});
		}
		this.sincePress <= this.buffer && this.gp !== 3 && (this.game.input.held("down") && this.onOneWay && this.standingOnlyOnOneWay() || this.groundJump());
	}
	groundJump() {
		if (this.raft && this.popT <= q.popWindow * (this.game.diff?.bufferMul ?? 1)) {
			this.popT = 9, this.spring(q.popVel, "pop");
			return;
		}
		let e = Math.abs(this.vx), t = K.runJumpBonus * qr((e - 2) / (K.runMax - 2), 0, 1);
		this.crouch && this.hasHeadroom(K.height) && this.setCrouch(!1), this.doJump(K.jumpVel + t, "ground");
	}
	wallJump(e) {
		this.vx = -e * K.wallJumpVx, this.facing = -e, this.lastWallJumpDir = e, this.wallLockT = K.wallLock, this.wallStickT = 0, this.wall = 0, this.prevWall = 0, this.wallClimbT = 0, this.doJump(K.wallJumpVy, "wall"), this.jumping = !1;
	}
	doJump(e, t) {
		this.vy = e, this.jumping = !0, this.launched = !0, this.grounded = !1, this.sinceGround = 9, this.sincePress = 9, this.gp = 0, this.gpQueued = !1, this.game.events.emit(G.JUMP, {
			x: this.x,
			y: this.y,
			kind: t
		});
	}
	dropThrough() {
		this.y -= .02, this.vy = Math.min(this.vy, -1.5), this.grounded = !1, this.onOneWay = !1, this.sinceGround = 9, this.sincePress = 9, this.dropT = .22, this.jumping = !1, this.launched = !1, this.crouch && this.hasHeadroom(K.height) && this.setCrouch(!1);
	}
	startGroundPound() {
		this.gp = 1, this.gpT = 0, this.gpQueued = !1, this.vx = 0, this.vy = 0, this.jumping = !1, this.launched = !1, this.game.events.emit(G.GROUND_POUND, {
			x: this.x,
			y: this.y,
			phase: "start"
		});
	}
	bounce() {
		if (this.gp === 2 || this.gp === 1) this.gp = 0, this.vy = K.gpBounce, this.game.events.emit(G.GROUND_POUND, {
			x: this.x,
			y: this.y,
			phase: "bounce"
		});
		else {
			let e = this.jumpHeld || this.sincePress <= this.buffer;
			this.vy = e ? K.stompBounceHeld : K.stompBounce;
		}
		this.jumping = !0, this.launched = !0, this.grounded = !1, this.sinceGround = 9, this.sincePress = 9, this.bounceT = 0;
	}
	spring(e = 24, t = "spring") {
		this.vy = e, this.jumping = !1, this.launched = !0, this.grounded = !1, this.sinceGround = 9, this.gp = 0, this.gpQueued = !1, t === "pop" && (this.sincePress = 9), this.crouch && this.hasHeadroom(K.height) && this.setCrouch(!1), this.game.events.emit(G.JUMP, {
			x: this.x,
			y: this.y,
			kind: t
		});
	}
	hurt(e = this.x - this.facing, t = "enemy") {
		if (this.invulnT > 0 || this.dead) return;
		let n = this.game, r = n.diff ?? {};
		if (!r.invincible) {
			if (this.power > 0 && !r.oneHit) {
				this.power = 0, this.knockback(e, t);
				return;
			}
			if (this.power = 0, n.stats && n.stats.hearts > 1) {
				n.loseHeart(), this.knockback(e, t);
				return;
			}
			this.die(t);
		}
	}
	knockback(e, t = "enemy") {
		this.liana && this.leaveLiana("hurt"), this.lianaCarry = !1, this.carryVx = 0, this.invulnT = K.hurtInvuln * (this.game.diff?.hurtInvulnMul ?? 1), this.hurtT = 0, this.gp = 0, this.gpQueued = !1, this.wall = 0, this.wallLockT = 0, this.vx = Math.sign(this.x - e || -this.facing) * K.hurtKnock, this.vy = 9, this.jumping = !1, this.launched = !1, this.grounded = !1, this.sinceGround = 9, this.game.events.emit(G.HURT, {
			x: this.x,
			y: this.y,
			cause: t,
			hearts: this.game.stats?.hearts
		});
	}
	die(e) {
		this.dead || (this.liana && this.leaveLiana("death"), this.lianaCarry = !1, this.lastLiana = null, this.snapState = null, this.visTh = this.pvisTh = this.visW = 0, this.carryVx = 0, this.raft = null, this.dead = !0, this.vx = 0, this.vy = 0, this.gp = 0, this.crouch = !1, this.h = K.height, this.game.events.emit(G.DIE, {
			x: this.x,
			y: this.y,
			cause: e
		}));
	}
	resetMotion() {
		this.liana && this.leaveLiana("reset"), this.vx = this.vy = 0, this.gp = 0, this.gpQueued = !1, this.wall = 0, this.prevWall = 0, this.wallLockT = 0, this.wallStickT = 0, this.wallClimbT = 9, this.wallPushT = 9, this.lastWallJumpDir = 0, this.jumping = this.launched = !1, this.sinceGround = 1, this.sincePress = 1, this.dropT = 0, this.hurtT = 9, this.bounceT = 9, this.crouch = !1, this.h = K.height, this.skid = !1, this.peakY = -Infinity, this.lianaCarry = !1, this.lastLiana = null, this.lastLianaNeedExit = !1, this.snapState = null, this.gpLockT = 0, this.visTh = this.pvisTh = this.visW = 0, this.doomT = -1, this.carryVx = 0, this.raft = null, this.popT = 9;
	}
	animState(e = !1, t = void 0) {
		let n = this._anim;
		n.vx = this.vx, n.vy = this.vy, n.grounded = this.grounded, n.runSpeed = K.runMax, n.wall = this.wall && this.vy < .5 ? this.wall : 0, n.skid = this.skid, n.crouch = this.crouch && this.grounded, n.groundPound = this.gp, n.glide = !1, n.hurt = e || this.hurtT < .25, n.pose = t, n.landImpact = this.lastImpact, n.swingTh = this.visTh;
		let r = this.liana;
		if (r) {
			let e = this._animLiana, t = r.e, i = r.r + W.comOff;
			e.th = r.th, e.w = r.w, e.vt = r.w * i, e.r = r.r, e.amp = r.amp, e.pump = r.pump, e.climb = r.climb, e.slide = r.slide, e.fray01 = t.fray ? Math.min(1, t.frayT / (t.fray * (this.game.diff?.frayMul ?? 1))) : 0, e.facing = r.facing, e.catchT = r.t, n.liana = e;
		} else n.liana = null;
		return this.lianaLaunchT < .35 ? (this._animLaunch.t = this.lianaLaunchT, this._animLaunch.top = this.lianaLaunchTop, n.lianaLaunch = this._animLaunch) : n.lianaLaunch = null, n.lianaDrop = this.lianaDropT < .2 ? this.lianaDropT : -1, n;
	}
	tryGrabLiana() {
		let e = this.game;
		if (this.grounded || this.dead || this.gp !== 0 || this.hurtT < K.hurtLock || e.state !== "play" || this.doomT >= 0) return !1;
		if (this.carryVx) {
			let e = this.carryVx;
			this.vx += e, this.carryVx = 0;
			let t = this.tryGrabLiana();
			return t || (this.vx -= e, this.carryVx = e), t;
		}
		let t = W.grabR * (e.diff?.lianaGrabMul ?? 1), n = this.x, r = this.y + W.gripLo, i = this.y + W.gripHi, a = null, o = Infinity;
		for (let s of e.lianas) {
			if (s.dead || Math.abs(s.x - n) > s.len + 2) continue;
			let e = s.angleNow(), c = Xe(s.x, s.y, s.x + s.len * Math.sin(e), s.y - s.len * Math.cos(e), n, r, n, i);
			if (s === this.lastLiana) {
				let e = this.lastLianaT < this.lastLianaLock || this.lastLianaNeedExit && !this.lastLianaExited;
				if (c > t && (this.lastLianaExited = !0), e) continue;
			}
			s.snapped || c > t || c >= o || (a = s, o = c);
		}
		return a ? this.grabLiana(a) : !1;
	}
	grabLiana(e) {
		let t = this.game, n = t.events, r = e.angleNow(), i = Math.sin(r), a = -Math.cos(r), o = qr((this.x - e.x) * i + (this.y + W.handY - e.y) * a, W.rMin, e.len - W.tipGrip);
		if (!this.bodyFreeAt(e, r, o)) return !1;
		let s = o + W.comOff, c = this.vx, l = this.vy, u = e.driven ? e.angVelAt(t.t) : Ke((c * Math.cos(r) + l * Math.sin(r)) / s, r, s, W.thetaEntryMax * et), d = e.driven ? e.A : Qe(r, u, s), f = Math.abs(c) > 1 ? Math.sign(c) : this.facing;
		this.liana = {
			e,
			r: o,
			th: r,
			w: u,
			t: 0,
			amp: d,
			vb: e.driven ? e.A * e.W * s : Je(d, s),
			sinceApex: 9,
			apexDir: 0,
			idleT: 0,
			tipDownT: 0,
			facing: f,
			facingEMA: f,
			catchV: Math.hypot(c, l),
			pump: 0,
			climb: !1,
			slide: !1,
			bumpT: 9
		}, this.grounded = !1, this.onOneWay = !1, this.sinceGround = 9, this.sincePress = 9, this.jumping = !1, this.launched = !1, this.lianaCarry = !1, this.gp = 0, this.gpQueued = !1, this.skid = !1, this.wallEmitted &&= (n.emit(G.WALL_SLIDE, {
			x: this.x,
			y: this.y,
			dir: 0,
			active: !1
		}), !1), this.wall = 0, this.prevWall = 0, this.wallContact = 0, this.wallStickT = 0, this.wallLockT = 0, this.lastWallJumpDir = 0, this.wallClimbT = 9, this.setCrouch(!1), this.snapState = null, this.facing = f;
		let p = this.x, m = this.y;
		this.placeOnLiana(e, this.liana), this.lianaSnapX = p - this.x, this.lianaSnapY = m - this.y, this.lianaCatchT = t.t, this.setSwingVelocity(this.liana), this.visTh = r, this.visW = 0, e.loaded = !0;
		let h = e.x + o * i, g = e.y + o * a;
		return n.emit(G.LIANA, {
			x: this.x,
			y: this.y,
			phase: "grab",
			id: e.id,
			speed01: qr(this.liana.catchV / 14, 0, 1),
			hx: h,
			hy: g
		}), !0;
	}
	stepLiana(e, t, n, r, i, a) {
		let o = this.game, s = o.events, c = this.liana, l = c.e;
		c.t += e, c.sinceApex += e;
		let u = Math.abs(n) < W.vertMaxX;
		if (a && c.t >= W.grabSettle) {
			i && u ? this.dropFromLiana("jump") : this.launchFromLiana(c, n);
			return;
		}
		let d = c.r >= l.len - W.tipGrip - 1e-9;
		if (i && u && d) {
			if (c.tipDownT += e, c.tipDownT >= W.tipDropHold - 1e-9) {
				this.dropFromLiana("tip");
				return;
			}
		} else c.tipDownT = 0;
		let f = t.held("up");
		if (c.climb = !1, c.slide = !1, u && f !== i) {
			let t = qr(c.r + (f ? -W.climbUp * (r ? W.climbRunMul : 1) : W.slideDown) * e, W.rMin, l.len - W.tipGrip);
			t !== c.r && this.bodyFreeAt(l, c.th, t) && (l.driven || (c.w = Math.sign(c.w) * qe(c.th, Qe(c.th, c.w, c.r + W.comOff), t + W.comOff)), c.r = t, c.climb = f, c.slide = !f);
		}
		let p = c.climb || c.slide, m = c.r + W.comOff, h = c.w, g = c.th, _ = Math.abs(n) > W.pumpDeadX && !p ? Math.sign(n) : 0;
		if (c.pump = _, c.idleT = _ || p ? 0 : c.idleT + e, l.driven) c.th = l.angleAt(o.t), c.w = l.angVelAt(o.t), c.amp = l.A, c.vb = l.A * l.W * m;
		else {
			let t = Math.min(1, 1.25 * Math.abs(n)), r = _ ? W.dampPump : W.dampIdle + (W.dampSettle - W.dampIdle) * qr((c.idleT - W.settleAfter) / W.settleRamp, 0, 1), i = -(W.g / m) * Math.sin(c.th) - r * c.w;
			_ && (_ * c.w >= 0 || Math.abs(c.w) < W.pumpStartW) && Qe(c.th, c.w, m) < W.thetaMax * et && (i += W.pumpA * t * _ / m), c.w += i * e, c.th += c.w * e, c.amp = Qe(c.th, c.w, m), c.vb = Je(c.amp, m);
		}
		h && Math.sign(c.w) !== Math.sign(h) && (c.apexDir = Math.sign(h), c.sinceApex = 0);
		let v = Math.abs(n) > W.pumpDeadX ? Math.sign(n) : 0;
		v && (c.facingEMA += (v - c.facingEMA) * (1 - Math.exp(-e / W.facingTau)), c.facingEMA * c.facing < -W.facingFlip && (c.facing = -c.facing)), this.facing = c.facing, c.bumpT += e, this.placeOnLiana(l, c);
		let y = c.w * m;
		if (!this.bodyFree()) {
			let e = this.lianaFloor(0, .6);
			if (e !== null && Math.abs(y) < W.dismountSpeed && this.dismountLiana(e)) return;
			if (c.th = g, this.placeOnLiana(l, c), l.driven) {
				this.setSwingVelocity(c), this.dropFromLiana("bump", !1);
				return;
			}
			c.w = -h * W.bumpRestitution, c.amp = Qe(c.th, c.w, m), c.vb = Je(c.amp, m), c.bumpT >= .25 && (c.bumpT = 0, s.emit(G.LIANA, {
				x: this.x,
				y: this.y,
				phase: "bump",
				id: l.id
			}));
		} else if (i && u && Math.abs(y) < W.dismountSpeed) {
			let e = this.lianaFloor(W.dismountGap, 0);
			if (e !== null && this.dismountLiana(e)) return;
		}
		this.setSwingVelocity(c), this.grounded = !1, this.visTh = c.th, this.visW = 0, this.resolveEnemies(), this.overlapsHazard(o.map) && this.hurt(this.x - this.facing, "hazard");
		let b = o.diff;
		b?.pitRescue && this.y < b.pitRescueY && !this.dead && o.startRescue?.(this) || this.y < -6 && this.die("pit");
	}
	placeOnLiana(e, t) {
		let n = t.r + W.bodyMid;
		this.x = e.x + n * Math.sin(t.th), this.y = e.y - n * Math.cos(t.th) - K.height / 2;
	}
	setSwingVelocity(e) {
		let t = e.w * (e.r + W.bodyMid);
		this.vx = t * Math.cos(e.th), this.vy = t * Math.sin(e.th);
	}
	bodyFreeAt(e, t, n) {
		let r = n + W.bodyMid, i = e.x + r * Math.sin(t), a = e.y - r * Math.cos(t) - K.height / 2, o = this.game.map, s = K.width / 2, c = Math.floor(i - s + .001), l = Math.floor(i + s - .001);
		for (let e = Math.floor(a + .001); e <= Math.floor(a + K.height - .001); e++) for (let t = c; t <= l; t++) if (o.isSolid(t, e)) return !1;
		return !0;
	}
	lianaFloor(e, t) {
		let n = this.game.map, r = K.width / 2, i = Math.floor(this.x - r + .001), a = Math.floor(this.x + r - .001);
		for (let r = Math.floor(this.y + t - .001); r >= Math.floor(this.y - e); r--) for (let o = i; o <= a; o++) {
			if (!n.isSolid(o, r)) continue;
			let i = r + 1;
			return i - this.y <= t + 1e-9 && this.y - i <= e + 1e-9 ? i : null;
		}
		return null;
	}
	leaveLiana(e) {
		let t = this.liana;
		if (!t) return;
		let n = t.e;
		this.liana = null, n.loaded = !1, e !== "snap" && n.onRelease?.(t.th, t.w), this.lastLiana = n, this.lastLianaT = 0, this.lastLianaLock = e === "hurt" ? W.regrabHurt : W.regrabSame, this.lastLianaNeedExit = e === "drop" || e === "dismount", this.lastLianaExited = !1, this.peakY = this.y, this.visW = 0;
	}
	launchFromLiana(e, t, n = !1) {
		let r = this.game, i = r.events, a = e.e, o = Ze(e, t, r.diff?.coyoteMul ?? 1);
		n ? this.snapState = null : this.leaveLiana("launch"), this.vx = qr(o.vx, -K.runMax * 1.15, K.runMax * 1.15), this.vy = o.vy, this.grounded = !1, this.jumping = !1, this.launched = !0, this.lianaCarry = !0, this.sinceGround = 9, this.sincePress = 9, this.peakY = this.y, this.facing = o.d, this.gp = 0, this.gpQueued = !1, this.lianaLaunchT = 0, this.lianaLaunchTop = o.top, i.emit(G.JUMP, {
			x: this.x,
			y: this.y,
			kind: "liana"
		}), i.emit(G.LIANA, {
			x: this.x,
			y: this.y,
			phase: "launch",
			id: a?.id,
			top: o.top,
			perfect: o.perfect,
			speed: Math.hypot(o.vx, o.vy),
			d: o.d
		});
	}
	dropFromLiana(e, t = !0) {
		let n = this.liana, r = n.e, i = n.w * (n.r + W.comOff);
		this.leaveLiana("drop"), t ? (this.vx = i * Math.cos(n.th) * W.dropVxMul, this.vy = Math.min(i * Math.sin(n.th), 0)) : (this.vx *= W.dropVxMul, this.vy = Math.min(this.vy, 0)), this.grounded = !1, this.jumping = !1, this.launched = !1, this.lianaCarry = !1, this.sincePress = 9, this.gpQueued = !1, this.gpLockT = W.gpLockAfterDrop, this.lianaDropT = 0, this.game.events.emit(G.LIANA, {
			x: this.x,
			y: this.y,
			phase: e === "bump" ? "bump" : "drop",
			id: r.id,
			kind: e
		});
	}
	dismountLiana(e) {
		let t = this.liana, n = t.e, r = this.y, i = t.w * (t.r + W.comOff) * Math.cos(t.th);
		return this.y = e, this.bodyFree() ? (this.leaveLiana("dismount"), this.vx = i, this.vy = 0, this.grounded = !0, this.onOneWay = !1, this.jumping = !1, this.launched = !1, this.sincePress = 9, this.visTh = 0, this.visW = 0, this.game.events.emit(G.LIANA, {
			x: this.x,
			y: this.y,
			phase: "dismount",
			id: n.id
		}), this.peakY = this.y, this.onLand(0), !0) : (this.y = r, !1);
	}
	onLianaSnap(e) {
		let t = this.liana;
		if (!t || t.e !== e) return;
		let n = t.w * (t.r + W.comOff);
		this.leaveLiana("snap"), this.snapState = { ...t }, this.snapT = 0, this.vx = qr(n * Math.cos(t.th), -K.runMax * 1.15, K.runMax * 1.15), this.vy = n * Math.sin(t.th), this.grounded = !1, this.jumping = !1, this.launched = !1, this.lianaCarry = !1, this.sinceGround = 9;
	}
	settleSwingTilt(e) {
		this.visW += (-400 * this.visTh - 40 * this.visW) * e, this.visTh += this.visW * e, Math.abs(this.visTh) < 1e-4 && Math.abs(this.visW) < .001 && (this.visTh = this.visW = 0);
	}
	resolveEnemies() {
		let e = this.game.entities;
		for (let t = 0; t < e.length; t++) {
			let n = e[t];
			!n.isEnemy || n.dead || n.deadT >= 0 || this.dead || this.resolveEnemyContact(n);
		}
	}
	resolveEnemyContact(e) {
		if (this.dead || e.dead || e.deadT >= 0 || e._stompF === this.frame) return null;
		let t = K.width / 2, n = e.w / 2, r = e.x - n, i = e.x + n, a = e.y, o = e.y + e.h;
		if (this.x + t + .16 < r || this.x - t - .16 > i || this.y > o + .04 || this.y + this.h < a) return null;
		let s = this.vy <= 0 || this.gp === 2 || this.py > this.y, c = o - Math.max(.3, e.h * .5);
		return !this.liana && e.stompable !== !1 && s && this.py >= c && this.y <= o + .04 ? (this.y = Math.max(this.y, o), e._stompF = this.frame, this.game.stomp(e, this), "stomp") : e.harmless || this.invulnT > 0 ? null : this.x + t - .08 > r + .12 && this.x - t + .08 < i - .12 && this.y < o - .12 && this.y + this.h - .1 > a ? (this.hurt(e.x, "enemy"), this.dead || this.moveX(e.x + Math.sign(this.x - e.x || 1) * (n + t + .02) - this.x, this.game.map), "hurt") : null;
	}
	setCrouch(e) {
		e !== this.crouch && (this.crouch = e, this.h = e ? K.crouchHeight : K.height);
	}
	hasHeadroom(e) {
		let t = this.game.map, n = K.width / 2, r = Math.floor(this.x - n + .001), i = Math.floor(this.x + n - .001), a = Math.floor(this.y + .001), o = Math.floor(this.y + e - .001);
		for (let e = a; e <= o; e++) for (let n = r; n <= i; n++) if (t.isSolid(n, e)) return !1;
		return !0;
	}
	standingOnlyOnOneWay() {
		let e = this.game.map, t = K.width / 2, n = Math.floor(this.y - .01), r = Math.floor(this.x - t + .001), i = Math.floor(this.x + t - .001), a = !1;
		for (let t = r; t <= i; t++) {
			if (e.isSolid(t, n)) return !1;
			e.isOneWay(t, n) && (a = !0);
		}
		return a;
	}
	touchingWall(e, t) {
		if (!e) return !1;
		let n = K.width / 2, r = e > 0 ? this.x + n + t : this.x - n - t, i = Math.floor(r), a = Math.floor(this.y + .2), o = Math.floor(this.y + this.h - .2);
		for (let e = a; e <= o; e++) if (this.game.map.isSolid(i, e)) return !0;
		return !1;
	}
	moveX(e, t) {
		if (e === 0) return;
		let n = K.width / 2;
		this.x += e;
		let r = Math.floor(e > 0 ? this.x + n : this.x - n), i = Math.floor(this.y + .001), a = Math.floor(this.y + this.h - .001), o = -1, s = !0;
		for (let e = i; e <= a; e++) t.isSolid(r, e) && (o < 0 && (o = e), e !== i && (s = !1));
		if (!(o < 0)) {
			if (s && o === i && i + 1 - this.y <= K.ledgeAssist && this.vy <= 1 && !this.grounded) {
				let e = this.y;
				if (this.y = i + 1, this.hasHeadroom(this.h) && this.hasHeadroomAt(r, this.y)) {
					this.vy > 0 && (this.vy = 0);
					return;
				}
				this.y = e;
			}
			this.x = e > 0 ? r - n - 1e-4 : r + 1 + n + 1e-4, this.vx = 0;
		}
	}
	hasHeadroomAt(e, t) {
		let n = this.game.map;
		for (let r = Math.floor(t + .001); r <= Math.floor(t + this.h - .001); r++) if (n.isSolid(e, r)) return !1;
		return !0;
	}
	moveY(e, t) {
		let n = K.width / 2, r = this.y, i = Math.floor(this.x - n + .001), a = Math.floor(this.x + n - .001);
		if (e < 0) {
			this.y += e;
			let n = Math.floor(this.y), o = !1, s = !0;
			for (let e = i; e <= a; e++) t.isSolid(e, n) ? (o = !0, s = !1) : t.isOneWay(e, n) && r >= n + 1 - .001 && this.dropT <= 0 && (o = !0);
			o && (this.y = n + 1, this.vy = 0, this.grounded = !0, this.onOneWay = s);
		} else if (e > 0) {
			this.y += e;
			let r = Math.floor(this.y + this.h), o = t.isSolid(i, r), s = a !== i && t.isSolid(a, r);
			if (!o && !s) return;
			if (i !== a && o !== s) {
				let e = o ? i : a, s = o ? i + 1 - (this.x - n) : this.x + n - a;
				if (s < (t.get(e, r) === H.BLOCK ? K.blockNudge : K.cornerNudge)) {
					let e = this.x;
					if (this.x += o ? s + .001 : -(s + .001), this.bodyFree()) return;
					this.x = e;
				}
			}
			this.y = r - this.h - 1e-4, this.vy = 0;
			let c = Math.floor(this.x), l = c === i && o || c === a && s ? c : o ? i : a;
			this.game.onHeadBump?.(l, r, this);
		} else {
			let e = Math.floor(this.y - .01);
			for (let n = i; n <= a; n++) {
				if (t.isSolid(n, e)) {
					this.grounded = !0, this.onOneWay = !1;
					break;
				}
				t.isOneWay(n, e) && Math.abs(this.y - (e + 1)) < .01 && this.dropT <= 0 && (this.grounded = !0, this.onOneWay = !0);
			}
		}
	}
	bodyFree() {
		let e = this.game.map, t = K.width / 2, n = Math.floor(this.x - t + .001), r = Math.floor(this.x + t - .001), i = Math.floor(this.y + .001), a = Math.floor(this.y + this.h - .001);
		for (let t = i; t <= a; t++) for (let i = n; i <= r; i++) if (e.isSolid(i, t)) return !1;
		return !0;
	}
	overlapsHazard(e) {
		let t = K.width / 2;
		for (let n = Math.floor(this.y + .05); n <= Math.floor(this.y + this.h - .05); n++) for (let r = Math.floor(this.x - t + .1); r <= Math.floor(this.x + t - .1); r++) if (e.isHazard(r, n)) return !0;
		return !1;
	}
};
function Kr(e, t, n) {
	return e < t ? Math.min(e + n, t) : Math.max(e - n, t);
}
function qr(e, t, n) {
	return e < t ? t : e > n ? n : e;
}
//#endregion
//#region .research/plataformgame/src/game/raft.js
var q = Object.freeze({
	fb: .35,
	hull: .7,
	K: 49,
	C: 4.2,
	drag: 3,
	landK: .05,
	landHeavy: 3,
	gpDunk: 9,
	washZ: -.55,
	swept: 1,
	enemySwept: .3,
	tipTime: .5,
	gAir: 80,
	maxFall: 23,
	plungePush: 3,
	Kplunge: 100,
	Cplunge: 2.8,
	surfaceZ: -.4,
	popWindow: .4,
	popVel: 22,
	restockDelay: 1,
	restockDist: 2.5,
	slideIn: .6,
	strandAfter: 2,
	strandClear: 12,
	maxRafts: 10,
	wMin: 3,
	wMax: 6,
	riderIn: .04,
	riderTol: .08,
	enemyUp: .5,
	enemyDown: .05
}), Jr = class {
	constructor(e) {
		this.reaches = (e || []).map((e, t) => ({
			...e,
			i: t
		})).sort((e, t) => e.x0 - t.x0), this.reaches.forEach((e, t) => {
			e.i = t;
		}), this.lips = [];
		for (let e = 0; e + 1 < this.reaches.length; e++) {
			let t = this.reaches[e], n = this.reaches[e + 1];
			if (n.x0 === t.x1 + 1 && n.deck < t.deck) {
				let e = {
					x: t.x1 + 1,
					upper: t,
					lower: n,
					drop: t.deck - n.deck
				};
				t.lip = e, this.lips.push(e);
			}
		}
	}
	reachAt(e) {
		for (let t of this.reaches) if (e >= t.x0 && e < t.x1 + 1) return t;
		return null;
	}
	surfaceAt(e) {
		let t = this.reachAt(e);
		return t ? t.deck - q.fb : null;
	}
	lipAhead(e) {
		return e?.lip ?? null;
	}
};
function Yr(e, t) {
	if (!e || t.liana) return null;
	let n = e.reachAt(t.x);
	return !n || n.kind === "shallow" ? null : t.y < n.deck - q.fb - q.swept ? n : null;
}
function Xr(e, t, n, r) {
	if (!e || e.dead || e.liana) return !1;
	let i = K.width / 2;
	if (!(e.x + i > n + q.riderIn && e.x - i < n + t.w - q.riderIn)) return !1;
	let a = q.riderTol + Math.abs(t.y - r);
	return e.vy <= .01 && e.py >= r - a && e.y <= t.y + a && e.y >= t.y - .7;
}
function Zr(e, t) {
	return q.landK * Math.min(Math.max(0, e), q.maxFall) + q.landHeavy * t;
}
//#endregion
//#region .research/plataformgame/src/render/env/gorge.js
var Qr = {
	x0: 78,
	x1: 296,
	fade: 10,
	farZ: -18,
	nearZ: -7,
	far2Z: -34,
	farRim: 13,
	nearRim: 6,
	moss: 6257972,
	haze: 10467504,
	farHaze: 12899270,
	hemi: .8,
	sun: .85,
	sunColor: 15134696,
	fog: 8823708,
	evening: 16760954,
	spray: 15924216,
	shaft: 16769960,
	shafts: [
		94,
		128,
		162,
		188,
		222,
		252,
		280
	],
	key: 16768162,
	shade: 2242108,
	skyAmb: 6718079,
	wet: 2966077,
	root: 3878690,
	leaf: [
		4155948,
		5603119,
		3103281,
		6983478
	],
	dressed: 13481100,
	niche: 1910052,
	glow: 16763236,
	pour: 9424832,
	bronze: 12620880,
	strata: {
		soft: [1.8, 2.2],
		hard: [.5, .45],
		projSoft: .45,
		projHard: [.8, .9],
		colSoft: [
			13081198,
			12092518,
			11111795,
			12821114
		],
		colHard: [
			14731936,
			14073234,
			13481356
		]
	},
	stairs: [
		89,
		131,
		185,
		227,
		257
	],
	niches: [
		[98, !0],
		[113, !1],
		[147, !0],
		[169, !1],
		[193, !0],
		[214, !1],
		[236, !0],
		[264, !1],
		[279, !0]
	],
	seeps: [
		96,
		163,
		251
	],
	aqueduct: {
		ax0: 104,
		ax1: 150,
		bay: 9.2
	},
	aqueductHaze: .24,
	gate: [[284, -16], [301, -16.5]]
}, $r = (e, t, n) => {
	let r = Math.min(1, Math.max(0, (n - e) / (t - e)));
	return r * r * (3 - 2 * r);
}, ei = (e) => {
	let t = Math.sin(e * 127.1 + 311.7) * 43758.5453;
	return t - Math.floor(t);
};
function ti(e, t, n, r = 8) {
	let i = (e.def.river || []).slice().sort((e, t) => e.x0 - t.x0), a = (e) => {
		let t = null, n = 1e9;
		for (let r of i) {
			let i = e < r.x0 ? r.x0 - e : e > r.x1 ? e - r.x1 : 0;
			i < n && (n = i, t = r);
		}
		return t ? t.deck : 0;
	}, o = [];
	for (let e = t; e <= n; e++) o.push(a(e));
	return o.map((e, t) => {
		let n = -1e9;
		for (let e = Math.max(0, t - r); e <= t; e++) n = Math.max(n, o[e]);
		return n;
	});
}
function ni(e) {
	let t = e >>> 0;
	return () => {
		t = t + 1831565813 >>> 0;
		let e = t;
		return e = Math.imul(e ^ e >>> 15, e | 1), e ^= e + Math.imul(e ^ e >>> 7, e | 61), ((e ^ e >>> 14) >>> 0) / 4294967296;
	};
}
function ri() {
	let e = ni(1774), t = Qr.strata, n = [], r = -8, i = !0;
	for (; r < 56;) {
		let a = !i && e() < .6, o = a ? t.hard[0] + e() * t.hard[1] : t.soft[0] + e() * t.soft[1], s = a ? t.colHard[Math.floor(e() * t.colHard.length)] : t.colSoft[Math.floor(e() * t.colSoft.length)];
		n.push({
			y0: r,
			y1: r + o,
			hard: a,
			proj: a ? t.projHard[0] + e() * t.projHard[1] : e() * t.projSoft,
			col: new F(s)
		}), r += o, i = a;
	}
	return n;
}
var ii = class {
	constructor(e) {
		this.n = 0, this.cap = 0, this.tone = e, this.t = {
			sun: 0,
			haze: 0,
			wet: 0,
			ao: 1
		}, this.grow(65536);
	}
	grow(e) {
		let t = (t, n) => {
			let r = new Float32Array(e * n);
			return t && r.set(t.subarray(0, this.n * n)), r;
		};
		this.P = t(this.P, 3), this.C = t(this.C, 4), this.I = t(this.I, 4), this.D = t(this.D, 2), this.cap = e;
	}
	put(e, t, n, r, i, a, o, s) {
		this.n === this.cap && this.grow(this.cap * 2);
		let c = this.t, l = this.n++;
		this.tone(e, n, c);
		let u = s.dry ? 0 : c.wet, d = s.dry ? 1 : c.ao;
		this.P[l * 3] = e[0], this.P[l * 3 + 1] = e[1], this.P[l * 3 + 2] = e[2], this.C[l * 4] = (t.r + (ai.r - t.r) * u) * d, this.C[l * 4 + 1] = (t.g + (ai.g - t.g) * u) * d, this.C[l * 4 + 2] = (t.b + (ai.b - t.b) * u) * d, this.C[l * 4 + 3] = s.sun ?? c.sun, this.I[l * 4] = n, this.I[l * 4 + 1] = s.haze ?? c.haze, this.I[l * 4 + 2] = r, this.I[l * 4 + 3] = i, this.D[l * 2] = a, this.D[l * 2 + 1] = o;
	}
	poly(e, t, n, r, i = null, a = ci, o = li) {
		let s = e[0], c = e[1], l = e[2], u = e.length, d = (c[1] - s[1]) * (l[2] - s[2]) - (c[2] - s[2]) * (l[1] - s[1]), f = (c[2] - s[2]) * (l[0] - s[0]) - (c[0] - s[0]) * (l[2] - s[2]), p = (c[0] - s[0]) * (l[1] - s[1]) - (c[1] - s[1]) * (l[0] - s[0]), m = d * t[0] + f * t[1] + p * t[2] < 0, h = (t) => {
			let s = m ? u - 1 - t : t;
			i ? this.put(e[s], n, r, i[s][0], i[s][1], a[0], a[1], o) : this.put(e[s], n, r, 0, o.sway ? o.sway[s] : 0, a[0], a[1], o);
		};
		for (let e = 1; e + 1 < u; e++) h(0), h(e), h(e + 1);
	}
	front(e, t, n, r, i, a, o, s = !0, c) {
		let l = t - e, u = r - n;
		this.poly([
			[
				e,
				n,
				i
			],
			[
				t,
				n,
				i
			],
			[
				t,
				r,
				i
			],
			[
				e,
				r,
				i
			]
		], [
			0,
			0,
			1
		], a, o, s ? [
			[0, 0],
			[l, 0],
			[l, u],
			[0, u]
		] : null, s ? [l, u] : [0, 0], c);
	}
	block(e, t, n, r, i, a, o, s, c = {}) {
		let l = r - n, u = Math.min(c.bevel ?? .24, l * .22), d = c.topCol ?? o, f = c.bevelLo ?? !0, p = f ? n + u : n, [m, h] = Array.isArray(i) ? i : [i, i], g = t - e, _ = [
			(m - h) / g,
			0,
			1
		], v = c.haze == null ? li : { haze: c.haze };
		this.poly([
			[
				e,
				p,
				m
			],
			[
				t,
				p,
				h
			],
			[
				t,
				r - u,
				h
			],
			[
				e,
				r - u,
				m
			]
		], _, o, s, [
			[0, 0],
			[g, 0],
			[g, r - u - p],
			[0, r - u - p]
		], [g, r - u - p], v), this.poly([
			[
				e,
				r - u,
				m
			],
			[
				t,
				r - u,
				h
			],
			[
				t,
				r,
				h - u
			],
			[
				e,
				r,
				m - u
			]
		], [
			0,
			.7,
			.7
		], c.lipCol ?? d, s, null, ci, v), f && this.poly([
			[
				e,
				n,
				m - u
			],
			[
				t,
				n,
				h - u
			],
			[
				t,
				n + u,
				h
			],
			[
				e,
				n + u,
				m
			]
		], [
			0,
			-.7,
			.7
		], o, s, null, ci, v), c.top !== !1 && this.poly([
			[
				e,
				r,
				m - u
			],
			[
				t,
				r,
				h - u
			],
			[
				t,
				r,
				a
			],
			[
				e,
				r,
				a
			]
		], [
			0,
			1,
			0
		], d, s, null, ci, v), c.bottom && this.poly([
			[
				e,
				n,
				f ? m - u : m
			],
			[
				e,
				n,
				a
			],
			[
				t,
				n,
				a
			],
			[
				t,
				n,
				f ? h - u : h
			]
		], [
			0,
			-1,
			0
		], o, s, null, ci, v);
		for (let [i, l, d, p] of [[
			"l",
			e,
			-1,
			m
		], [
			"r",
			t,
			1,
			h
		]]) for (let [e, t, m] of c.caps?.[i] ?? [[
			n,
			r,
			a
		]]) {
			if (t - e < .05) continue;
			let i = Math.min(m, p - .01), a = [[
				l,
				e,
				i
			]];
			e <= n + .001 && f ? a.push([
				l,
				n,
				p - u
			], [
				l,
				n + u,
				p
			]) : a.push([
				l,
				e,
				p
			]), t >= r - .001 ? a.push([
				l,
				r - u,
				p
			], [
				l,
				r,
				p - u
			]) : a.push([
				l,
				t,
				p
			]), a.push([
				l,
				t,
				i
			]), this.poly(a, [
				d,
				0,
				0
			], c.capCol ?? o, s, null, ci, v);
		}
	}
	root(e, t, n, r, i, a, o) {
		let s = ni(a), c = Math.max(2, Math.round(r / .45)), l = e, u = t;
		for (let d = 0; d < c; d++) {
			let f = d / c, p = (d + 1) / c, m = e + .16 * Math.sin((d + 1) * 1.3 + a) + (s() - .5) * .08, h = t - r * p, g = i * (1 - .7 * f), _ = i * (1 - .7 * p);
			if (this.poly([
				[
					l - g,
					u,
					n
				],
				[
					l + g,
					u,
					n
				],
				[
					m + _,
					h,
					n
				],
				[
					m - _,
					h,
					n
				]
			], [
				0,
				0,
				1
			], oi, 6, null, [0, 0], {
				sway: [
					r * f,
					r * f,
					r * p,
					r * p
				],
				dry: !0
			}), o && s() < .75) {
				let e = d & 1 ? 1 : -1, t = .22 + s() * .2, i = m + e * (_ + t * .8), a = h + t * .3, o = r * p, c = si[Math.floor(s() * si.length)];
				this.poly([
					[
						m,
						h,
						n + .02
					],
					[
						i,
						a - t * .6,
						n + .02
					],
					[
						i + e * t * .7,
						a,
						n + .02
					],
					[
						i,
						a + t * .5,
						n + .02
					]
				], [
					0,
					0,
					1
				], c, 7, null, [0, 0], {
					sway: [
						o,
						o,
						o,
						o
					],
					dry: !0
				});
			}
			l = m, u = h;
		}
	}
	bush(e, t, n, r, i) {
		let a = ni(i);
		for (let i = 0; i < 2; i++) {
			let o = e + (i - .5) * r * .9 + (a() - .5) * .3, s = r * (.7 + a() * .5), c = t + s * .35, l = si[Math.floor(a() * si.length)], u = [];
			for (let e = 0; e < 7; e++) {
				let t = e / 7 * Math.PI * 2 + a() * .4, r = t > Math.PI ? .35 : .8;
				u.push([
					o + Math.cos(t) * s,
					c + Math.sin(t) * s * r,
					n + i * .05
				]);
			}
			this.poly(u, [
				0,
				0,
				1
			], l, 7, null, [0, 0], {
				dry: !0,
				sway: u.map((e) => Math.max(0, e[1] - t) * .6)
			});
		}
	}
	geometry() {
		let e = new le(), t = this.n;
		return e.setAttribute("position", new P(this.P.slice(0, t * 3), 3)), e.setAttribute("aCol", new P(this.C.slice(0, t * 4), 4)), e.setAttribute("aInfo", new P(this.I.slice(0, t * 4), 4)), e.setAttribute("aDim", new P(this.D.slice(0, t * 2), 2)), e.computeBoundingSphere(), e;
	}
}, ai, oi, si, ci = [0, 0], li = {};
function ui(e, t) {
	let n = Qr, r = n.x0, i = n.x1;
	ai = new F(n.wet), oi = new F(n.root), si = n.leaf.map((e) => new F(e));
	let a = ti(e, r - 12, i + 12), s = ti(e, r - 12, i + 12, 0), c = (e) => s[Math.max(0, Math.min(s.length - 1, Math.round(e - (r - 12))))], l = (e) => a[Math.max(0, Math.min(a.length - 1, Math.round(e - (r - 12))))], u = (e) => Math.min(1, Math.max(0, (e - (r - 2)) / 8), Math.max(0, (i + 2 - e) / 12)), d = (e) => l(e) + n.farRim * (.3 + .7 * u(e)) - 4 * (1 - u(e)) + (ei(Math.floor(e / 3)) - .5) * 2.4, f = new ii((e, t, n) => {
		let r = e[0], i = e[1], a = i - l(r), o = d(r) - i, s = t === 2, c = t === 1, u = s ? .5 : c ? .03 : .05;
		!c && !s && (u += .03 * Math.min(1, Math.max(0, (o - 3) / 12))), n.sun = s ? 1 : c ? .25 + .35 * Math.min(1, Math.max(0, a / 9)) : Math.min(1, Math.max(0, 1 - (o - 1) / 11)), n.haze = Math.min(.85, u), n.wet = .8 * Math.min(1, Math.max(0, 1 - (a + .5) / 6)), n.ao = s ? 1 : .5 + .5 * Math.min(1, Math.max(0, (a + 1) / 7));
	}), p = ri(), m = ni(4417), h = new F(n.moss), g = new F(n.dressed), _ = new F(n.bronze), v = (e) => g.clone().multiplyScalar(.66 + .2 * ei(e * 1.37)), y = new F(), b = [];
	for (let e = r - 14; e < i + 14;) {
		let t = 10 + m() * 16;
		b.push({
			x0: e,
			x1: e + t,
			d: -1.6 + m() * 3
		}), e += t;
	}
	let x = (e) => (b.find((t) => e >= t.x0 && e < t.x1) ?? b[b.length - 1]).d, S = [];
	for (let e = r - 14; e < i + 14;) {
		let t = 2.5 + m() * 5.5;
		S.push({
			x0: e,
			x1: e + t,
			off: x(e + t / 2) + (m() - .5) * 1.4,
			yaw: (m() - .5) * .28
		}), e += t;
	}
	let C = (e) => {
		let t = 0, n = S.length - 1;
		for (; t < n;) {
			let r = t + n + 1 >> 1;
			S[r].x0 <= e ? t = r : n = r - 1;
		}
		return S[t];
	}, w = (e) => {
		let t = C(e);
		return t.off + t.yaw * (e - (t.x0 + t.x1) / 2);
	}, T = (e) => {
		for (let t of p) if (e < t.y1) return t;
		return p[p.length - 1];
	};
	p.forEach((e, t) => {
		e.i = t, e.seed = 17.3 * t + 3.1;
	});
	let E = [];
	for (let e of p) {
		let t = e.y1 - e.y0, n = (t) => Math.max(0, 1.5 * ei(Math.floor((t + e.seed * 7) / 5.5) + e.seed) - .35);
		if (e.hard) E.push({
			y: e.y0 + .03,
			p: (t) => e.proj * n(t) - .3,
			jit: 0
		}), E.push({
			y: e.y0 + Math.min(.22, t * .3),
			p: (t) => e.proj * n(t),
			jit: 0
		}), E.push({
			y: e.y1 - Math.min(.2, t * .3),
			p: (t) => e.proj * n(t) - .08,
			jit: 0
		}), E.push({
			y: e.y1 - .03,
			p: (t) => e.proj * n(t) - .38,
			jit: 0
		});
		else {
			E.push({
				y: e.y0 + .03,
				p: () => e.proj - .25,
				jit: 0
			});
			let n = t > 2.6 ? 3 : 2;
			for (let r = 1; r <= n; r++) {
				let i = r / (n + 1);
				E.push({
					y: e.y0 + t * i,
					p: (t) => e.proj + .35 * Math.sin(Math.PI * i) * (.4 + ei(Math.floor(t / 2.2) + e.seed + r)) - .25,
					jit: .22 * t / (n + 1)
				});
			}
			E.push({
				y: e.y1 - .03,
				p: () => e.proj - .45,
				jit: 0
			});
		}
	}
	let D = (e, t) => .3 * (ei(Math.floor(e * 1.3) * 7.1 + Math.floor(t * 1.7) * 3.3) - .5), O = (e) => .7 * Math.sin(e * .043 + 1.3) + .3 * Math.sin(e * .131), k = (e, t) => {
		let n = t - O(e), r = E.findIndex((e) => e.y > n);
		r < 0 && (r = E.length - 1), r < 1 && (r = 1);
		let i = E[r - 1], a = E[r], o = Math.min(1, Math.max(0, (n - i.y) / (a.y - i.y)));
		return i.p(e) + (a.p(e) - i.p(e)) * o;
	}, A = (e, t) => n.farZ + w(e) + k(e, t);
	function j({ xa: e, xb: t, dx: n, rowsOf: r, zOf: i, topAt: a, botAt: o, kind: s, colOf: c, capDepth: l, rs: u }) {
		let d = [];
		for (let r = e; r < t + n * .5; r += n) d.push(Math.min(r, t));
		let p = r, m = [];
		for (let e = 0; e < p.length; e++) {
			let t = [];
			for (let r = 0; r < d.length; r++) {
				let o = r === 0 || r === d.length - 1 ? d[r] : d[r] + (u() - .5) * n * .55, s = a(o), c = Math.min(p[e].y + (u() - .5) * 2 * p[e].jit + (p[e].y < 900 ? O(o) : 0), s);
				t.push([
					o,
					c,
					i(o, c, p[e]),
					c >= s - 1e-4
				]);
			}
			m.push(t);
		}
		let g = (e) => [
			e[0],
			e[1],
			e[2]
		], _ = [
			null,
			null,
			null
		], v = [
			0,
			0,
			1
		];
		for (let e = 0; e + 1 < p.length; e++) {
			let t = T(Math.min(p[e].y, 900) + .05);
			for (let n = 0; n + 1 < d.length; n++) {
				let r = m[e][n], i = m[e][n + 1], a = m[e + 1][n + 1], l = m[e + 1][n];
				if (r[3] && i[3] || Math.max(a[1], l[1]) < Math.min(o(r[0]), o(i[0]))) continue;
				let d = c(t, r[0]);
				u() < .5 ? (_[0] = r, _[1] = i, _[2] = a, f.poly(_, v, d, s), _[0] = r, _[1] = a, _[2] = l, f.poly(_, v, d, s)) : (_[0] = r, _[1] = i, _[2] = l, f.poly(_, v, d, s), _[0] = i, _[1] = a, _[2] = l, f.poly(_, v, d, s));
			}
		}
		for (let e = 0; e + 1 < d.length; e++) {
			let t = M(m, e), n = M(m, e + 1);
			f.poly([
				g(t),
				g(n),
				[
					n[0],
					n[1] + .02,
					n[2] - l
				],
				[
					t[0],
					t[1] + .02,
					t[2] - l
				]
			], [
				0,
				1,
				.05
			], h, s);
		}
		return m;
	}
	function M(e, t) {
		for (let n = 0; n < e.length; n++) if (e[n][t][3]) return e[n][t];
		return e[e.length - 1][t];
	}
	let ee = /* @__PURE__ */ new Map(), N = (e, t) => {
		let n = e.i * 4096 + Math.floor(t / 3.1), r = ee.get(n);
		if (!r) {
			let i = .86 + .24 * ei(Math.floor(t / 3.1) + e.seed * 1.7);
			r = new F(e.col.r * i, e.col.g * i, e.col.b * i), ee.set(n, r);
		}
		return r;
	}, P = 1e9, te = -1e9;
	for (let e = r - 10; e < i + 10; e++) P = Math.min(P, l(e) - 10), te = Math.max(te, d(e) + 1.5);
	let ne = E.filter((e) => e.y > P && e.y < te);
	ne.push({
		y: 1e3,
		p: () => -.6,
		jit: 0
	}), j({
		xa: r - 4,
		xb: i + 6,
		dx: t === "low" ? 1.3 : 1.05,
		rowsOf: ne,
		zOf: (e, t, r) => n.farZ + w(e) + r.p(e) + D(e, t),
		topAt: d,
		botAt: (e) => l(e) - 10,
		kind: 0,
		colOf: N,
		capDepth: 3,
		rs: ni(99)
	});
	let re = (e, t) => t <= d(e) ? A(e, t) + .15 : null, ie = [...(e.def.waterfalls || []).map((e) => [e.x, e.w * .8 + .6]), ...n.seeps.map((e) => [e, .9])], I = (e, t) => ie.some(([n, r]) => t > n - r && e < n + r);
	for (let e = r - 3; e < i + 3; e += 1.1 + ei(e * 1.7) * 1.3) {
		let t = d(e);
		f.bush(e, t - .1, A(e, t) - .8, .6 + ei(e * 2.3) * .9, Math.floor(e * 13)), ei(e * .71) < .28 && !I(e - .5, e + .5) && f.root(e, t - .05, A(e, t - .3) + .35, 2 + 5 * ei(e * 5.3), .1, 977 + Math.floor(e * 7), !0);
	}
	for (let e of p) if (e.hard) for (let t = r + 1; t < i - 1; t += 1.6) {
		let n = e.y0;
		if (A(t, n + .2) - A(t, n - .3) < .75 || n > d(t) - .8 || n < l(t) + 1 || I(t - 1, t + 1)) continue;
		let r = A(t, n + .15) + .03, i = ei(t * 3.7 + e.seed);
		if (i < .3) for (let i = 0; i < 4; i++) {
			let a = .2 + .7 * ei(t * 5.1 + i + e.seed) * Math.sin(Math.PI * (i + .5) / 4), o = t + i * .36, s = si[i & 1 ? 0 : 2];
			f.poly([
				[
					o,
					n + .12,
					r
				],
				[
					o + .38,
					n + .12,
					r
				],
				[
					o + .2,
					n - a,
					r
				]
			], [
				0,
				0,
				1
			], s, 7, null, [0, 0], {
				dry: !0,
				sway: [
					0,
					0,
					a
				]
			});
		}
		else i > .82 && n - l(t) > 3 && f.root(t, n + .1, r + .03, 1.2 + 2.6 * ei(t + e.seed), .09, Math.floor(t * 31 + e.seed), !0);
	}
	{
		let e = (e) => d(e) + 2.5 + 7 * ei(Math.floor(e / 9)) * u(e - 6), t = E.filter((e, t) => t % 3 == 0 && e.y > P + 8);
		t.push({
			y: 1e3,
			p: () => 0,
			jit: 0
		}), j({
			xa: r + 6,
			xb: i - 12,
			dx: 2.6,
			rowsOf: t,
			zOf: (e, t, r) => n.far2Z + 1.6 * w(e * .6) + r.p(e) * 1.6,
			topAt: e,
			botAt: (e) => d(e) - 3,
			kind: 2,
			colOf: N,
			capDepth: 4,
			rs: ni(123)
		});
	}
	for (let e of n.stairs) {
		let t = l(e) + .5, n = 11 + Math.floor(ei(e) * 6), r = t, i = null, a = e;
		for (let o = 0; o < n; o++) {
			let n = e + o * .62, s = t + o * .5, c = re(n + .3, s + .25);
			if (c == null || s > d(n) - 1.5) break;
			f.block(n, n + .7, s - .5, s, c + .55, c - .6, g, 3, {
				bevel: .08,
				bevelLo: !1
			}), r = s, i = c, a = n;
		}
		if (i != null) {
			let e = re(a + 1.2, r + 1.2) ?? i;
			f.block(a + .6, a + 2.6, r - .35, r, e + .7, e - .6, g, 3, {
				bevel: .1,
				bevelLo: !1
			}), ae(a + 1.05, r, e + .02, 1.1, 1.9, !0);
		}
	}
	function ae(e, t, n, r, i, a) {
		f.front(e, e + r, t, t + i, n, g, 5, !0, { haze: .1 }), f.block(e - .18, e + r + .18, t + i, t + i + .3, n + .2, n - .3, g, 3, { bevel: .06 }), a && f.front(e + r / 2 - .16, e + r / 2 + .16, t + .12, t + .44, n + .08, g, 9, !0, { haze: 0 });
	}
	for (let [e, t] of n.niches) {
		let n = l(e) + 3.5 + 5 * ei(e), r = re(e + .6, n + 1);
		r != null && n + 2.3 < d(e) - .5 && ae(e, n, r + .02, 1.2, 2.1, t);
	}
	let L = /* @__PURE__ */ new Map(), oe = (e, t) => {
		let n = e.i * 4096 + Math.floor(t / 3.1), r = L.get(n);
		return r || L.set(n, r = N(e, t).clone().multiplyScalar(.92)), r;
	};
	{
		let e = r + 3, t = 0;
		for (; e < i - 6;) {
			let r = 5 + Math.floor(ei(t * 7.3) * 8), a = 10 + Math.floor(ei(t * 3.1 + 5) * 14), o = Math.min(e + r, i - 4), s = (e + o) / 2, c = (o - e) / 2, u = Math.max(l(e), l(o)) + n.nearRim + ei(t + .5) * 3.5, d = n.nearZ - ei(t * 1.9) * 1.5, p = (e) => Math.min(1, Math.abs(e - s) / c), m = (e) => u - 1.4 * p(e) ** 2 + .5 * (ei(Math.floor(e * 1.3) + t) - .5), h = Math.min(l(e), l(o)), g = E.filter((e) => e.y > h - 8 && e.y < u + 1);
			g.push({
				y: 1e3,
				p: () => -.4,
				jit: 0
			}), j({
				xa: e,
				xb: o,
				dx: .75,
				rowsOf: g,
				zOf: (e, t, n) => d + n.p(e) * .7 - 2.6 * p(e) ** 3 + D(e, t) * .8,
				topAt: m,
				botAt: (e) => l(e) - 8,
				kind: 1,
				colOf: (e, t) => oe(e, t),
				capDepth: 2.2,
				rs: ni(500 + t)
			});
			for (let t = e + .6; t < o - .4; t += 1 + ei(t) * .8) f.bush(t, m(t) - .1, d - .9, .55 + ei(t * 2.3) * .7, Math.floor(t * 17));
			for (let n = 0; n < 3; n++) {
				let r = e + .8 + (o - e - 1.6) * ei(t * 5 + n), i = m(r);
				f.root(r, i - .1, d + .35 - 2.6 * p(r) ** 3, 2 + 4.5 * ei(t * 9 + n), .1, t * 131 + n, !0);
			}
			e = o + a, t++;
		}
	}
	{
		let { ax0: e, ax1: t, bay: r } = n.aqueduct, i = n.farZ + 3.5, a = i - 2.4, o = n.aqueductHaze, s = d(127) + 1.6, u = s - 1.5, p = u - 3.2, m = [];
		for (let n = e; n <= t + .01; n += r) m.push(n);
		for (let n = e - 1; n < t + 1; n += 1.9) {
			let r = Math.min(n - e + 1, t + 1 - n);
			r < 2.5 && ei(n * 3.3) < .55 || f.block(n, n + 1.9, u, s - (r < 4 ? ei(n) * .9 : 0), i, a, v(n), 3, {
				bottom: !0,
				bevel: .12,
				topCol: h,
				haze: o
			});
		}
		m.forEach((e, t) => {
			let n = t === 0 || t === m.length - 1, r = n ? p - 2.5 - 2 * ei(e) : u, s = 0;
			for (let t = l(e) - 4; t < r - .05; t += 1.5, s++) {
				let n = 1.2 + (s & 1) * .12, c = Math.min(r, t + 1.5);
				f.block(e - n, e + n, t, c, i - .1 + (s & 1) * .12, a, v(e * 3 + s), 3, {
					bevel: .1,
					top: c >= r - .001,
					topCol: h,
					haze: o
				});
			}
			n || (f.block(e - 1.5, e + 1.5, p - .4, p, i + .25, a, v(e), 3, {
				bevel: .08,
				haze: o
			}), f.root(e + (ei(e) - .5) * 2, p - .4, i + .3, 2 + 4 * ei(e * 1.7), .09, 600 + t, !0));
		});
		for (let e = 1; e + 2 < m.length; e++) {
			let t = m[e] + 1.2, n = m[e + 1] - 1.2, r = (n - t) / 2, s = (t + n) / 2;
			for (let t = 0; t < 8; t++) {
				let n = Math.PI * (1 - t / 8), c = Math.PI * (1 - (t + 1) / 8), l = [s + Math.cos(n) * r, p + Math.sin(n) * r], d = [s + Math.cos(c) * r, p + Math.sin(c) * r];
				f.poly([
					[
						l[0],
						l[1],
						i
					],
					[
						d[0],
						d[1],
						i
					],
					[
						d[0],
						u,
						i
					],
					[
						l[0],
						u,
						i
					]
				], [
					0,
					0,
					1
				], v(e * 7), 3, null, ci, { haze: o }), f.poly([
					[
						l[0],
						l[1],
						i
					],
					[
						l[0],
						l[1],
						a
					],
					[
						d[0],
						d[1],
						a
					],
					[
						d[0],
						d[1],
						i
					]
				], [
					-(l[0] + d[0] - 2 * s),
					-(l[1] + d[1] - 2 * p),
					0
				], y.copy(g).multiplyScalar(.55).clone(), 3, null, ci, { haze: o });
			}
			ei(e * 2.7) < .6 && f.root(s + (ei(e) - .5) * r, p + r - .05, i + .05, 1.5 + 3 * ei(e * 1.3), .08, 700 + e, !0);
		}
		se(t + .2, s - 1.3, c(t + .5) - 3.5, .45, i - 1.2, .1);
	}
	n.gate.forEach(([e, t], n) => {
		let r = l(e) - 4, i = r, a = 2.3;
		for (let n = 0; n < 14; n++, i += 1.4, a -= .06) {
			let r = n % 5 == 4;
			f.block(e - a - (r ? .3 : 0), e + a + (r ? .3 : 0), i, i + 1.4, t + (r ? .3 : 0), t - 2 * a, v(e + n * 1.7).multiplyScalar(.85), 3, {
				bevel: r ? .16 : .1,
				topCol: h
			});
		}
		for (let r = 0; r < 3; r++, i += .6) f.block(e - a + .35 * (r + 1), e + a - .35 * (r + 1), i, i + .6, t - .3 * (r + 1), t - 2 * a, v(r + n), 3, {
			bevel: .08,
			topCol: h
		});
		let o = r + 1.4 * 11.5, s = (t, n, r, i) => f.poly(Array.from({ length: 14 }, (r, i) => [
			e + Math.cos(i / 14 * Math.PI * 2) * t,
			o + Math.sin(i / 14 * Math.PI * 2) * t,
			n
		]), [
			0,
			0,
			1
		], i, r, null, [0, 0], { haze: .1 });
		s(1, t + .04, 3, y.copy(g).multiplyScalar(.4).clone()), s(.62, t + .07, 3, _);
		for (let n = 0; n < 8; n++) {
			let r = n / 8 * Math.PI * 2, i = Math.cos(r), a = Math.sin(r), s = Math.cos(r + .2), c = Math.sin(r + .2), l = Math.cos(r - .2), u = Math.sin(r - .2);
			f.poly([
				[
					e + l * .66,
					o + u * .66,
					t + .07
				],
				[
					e + s * .66,
					o + c * .66,
					t + .07
				],
				[
					e + i * .95,
					o + a * .95,
					t + .07
				]
			], [
				0,
				0,
				1
			], _, 3, null, [0, 0], { haze: .1 });
		}
		f.root(e - 1.5, i - 1.8, t + .05, 4 + n, .1, 5151 + n, !0), f.root(e + 1.2, i - 1.8, t + .05, 2.5, .1, 5153 + n, !0);
	});
	function se(e, t, n, r, i, a = 0) {
		let o = i, s = null, c = 0;
		for (let i = t; i > n; i -= .5) {
			let l = Math.max(re(e - r, i - .25) ?? -99, re(e, i - .25) ?? -99, re(e + r, i - .25) ?? -99), u = l > -99 ? l + .4 : o - .12, d = Math.max(u, o - .12), p = +(d > o + .2 || i < n + 1.6), m = r * (1 + .35 * (t - i) / Math.max(1, t - n));
			s && f.poly([
				[
					e - s.w,
					s.y,
					s.z
				],
				[
					e + s.w,
					s.y,
					s.z
				],
				[
					e + m,
					i,
					d
				],
				[
					e - m,
					i,
					d
				]
			], [
				0,
				0,
				1
			], ai, 8, [
				[0, s.d],
				[1, s.d],
				[1, c + .5],
				[0, c + .5]
			], [0, 0], {
				sun: s.foam,
				haze: a,
				dry: !0
			}), s = {
				y: i,
				z: d,
				w: m,
				foam: p,
				d: c
			}, o = d, c += .5;
		}
	}
	let ce = (e.def.waterfalls || []).filter((e) => e.x > r + 4 && e.x < i - 4);
	for (let e of ce) se(e.x, d(e.x) + .2, c(e.x) - 3.5, e.w * .5, n.farZ);
	for (let e of n.seeps) se(e, d(e) + .1, c(e) - 3.5, .35, n.farZ);
	let le = f.geometry(), ue = new o({
		uniforms: {
			uHaze: { value: new F(n.haze) },
			uFarHaze: { value: new F(n.farHaze) },
			uKey: { value: new F(n.key) },
			uShade: { value: new F(n.shade) },
			uSkyAmb: { value: new F(n.skyAmb) },
			uNiche: { value: new F(n.niche) },
			uGlow: { value: new F(n.glow) },
			uMoss: { value: new F(n.moss) },
			uFoam: { value: new F(n.spray) },
			uPour: { value: new F(n.pour) },
			uL: { value: new B(-.5, .85, .42).normalize() },
			uEve: { value: 0 },
			uTimeG: Fe.uTime
		},
		vertexShader: "uniform float uTimeG; attribute vec4 aCol; attribute vec4 aInfo; attribute vec2 aDim;\n      varying vec4 vCol; varying vec4 vInfo; varying vec2 vDim; varying vec3 vW;\n      void main(){\n        vec3 p = position;\n        if (aInfo.x > 5.5 && aInfo.x < 7.5) p.x += sin(uTimeG * 0.9 + position.x * 0.7 + position.y * 0.23) * 0.045 * aInfo.w;   // roots, leaves sway\n        vec4 w = modelMatrix * vec4(p, 1.0); vW = w.xyz; vCol = aCol; vInfo = aInfo; vDim = aDim;\n        gl_Position = projectionMatrix * viewMatrix * w;\n      }",
		fragmentShader: "uniform float uTimeG, uEve; uniform vec3 uHaze, uFarHaze, uKey, uShade, uSkyAmb, uNiche, uGlow, uFoam, uPour, uL, uMoss;\n      varying vec4 vCol; varying vec4 vInfo; varying vec2 vDim; varying vec3 vW;\n      float h21(vec2 p){ p = fract(p * vec2(123.34, 456.21)); p += dot(p, p + 45.32); return fract(p.x * p.y); }\n      float vn(vec2 p){ vec2 i = floor(p), f = fract(p); vec2 u = f * f * (3.0 - 2.0 * f);\n        return mix(mix(h21(i), h21(i + vec2(1, 0)), u.x), mix(h21(i + vec2(0, 1)), h21(i + vec2(1, 1)), u.x), u.y); }\n      void main(){\n        float kind = vInfo.x;\n        vec3 key = mix(uKey, vec3(1.0, 0.72, 0.42), uEve);\n        vec3 c;\n        if (kind > 7.5 && kind < 8.5) {                                          // a cascade: streaks scrolling down\n          float u = vInfo.z, d = vInfo.w;\n          float f1 = vn(vec2(u * 7.0, d * 0.45 - uTimeG * 3.0)), f2 = vn(vec2(u * 19.0 + 3.0, d * 1.1 - uTimeG * 5.2));\n          float edge = min(u, 1.0 - u) * 2.0;\n          if (edge < 0.25 + 0.5 * (1.0 - f1) * (1.0 - edge)) discard;\n          c = mix(uPour, uFoam, clamp(0.12 + 0.85 * f1 * f2 + 0.35 * vCol.a * f1 + 0.3 * (1.0 - edge), 0.0, 1.0));\n          c = mix(c, uHaze, vInfo.y * 0.7);\n        } else if (kind > 8.5) {                                                  // glow: offering lamps, the gilded sun disc\n          c = uGlow * (0.9 + 0.1 * sin(uTimeG * 7.0 + vW.x * 3.0));\n        } else {\n          vec3 n = normalize(cross(dFdx(vW), dFdy(vW)));\n          vec3 base = vCol.rgb;\n          if (kind < 5.5) {\n            float pat = vn(vW.xy * vec2(0.11, 0.2) + 3.1);\n            base *= (0.84 + 0.22 * vn(vW.xy * vec2(0.9, 1.4) + vW.z * 0.7)) * (0.82 + 0.3 * pat);\n            // moss on every facet that faces up (the ledges' tops), patchy\n            if (kind < 2.5) base = mix(base, uMoss * (0.8 + 0.4 * pat), smoothstep(0.42, 0.62, n.y + 0.3 * (pat - 0.5)) * 0.9);\n          }\n          float dl = dot(n, uL);\n          float lit = 0.45 * smoothstep(0.0, 0.12, dl) + 0.55 * smoothstep(0.15, 0.8, dl);   // soft-cel: a shadow step, then graded facets\n          float sunK = mix(0.22, 1.05, vCol.a);\n          vec3 amb = mix(uShade, uSkyAmb, n.y * 0.5 + 0.5);\n          c = base * (amb + key * lit * sunK);\n          // the gorge's shade is cool: down the walls the rock greys toward slate-jade (warm rafts and Mara pop on it)\n          if (kind < 4.5) c = mix(c, vec3(dot(c, vec3(0.3, 0.59, 0.11))) * vec3(0.8, 1.03, 1.02), 0.1 + (1.0 - vCol.a) * 0.4);\n          if (kind > 4.5 && kind < 5.5) {                                         // a niche: an arched recess, lit from below\n            vec2 q = vInfo.zw; float w = vDim.x, h = vDim.y, r = w * 0.5;\n            float inA = step(abs(q.x - r), r) * step(q.y, h - r) + step(length(vec2(q.x - r, q.y - (h - r))), r);\n            if (inA < 0.5) discard;\n            float frame = min(min(q.x, w - q.x), q.y) ;\n            c = mix(uNiche * (0.55 + 0.45 * smoothstep(h, 0.0, q.y)), base * 0.9 * (amb + key * 0.6), step(frame, 0.1));\n            c += uGlow * 0.35 * smoothstep(0.9, 0.0, length(vec2(q.x - r, q.y - 0.3)));\n          } else if (vDim.x > 0.0) {                                              // ink outline on every block's face\n            float e = min(min(vInfo.z, vDim.x - vInfo.z), min(vInfo.w, vDim.y - vInfo.w));\n            float px = max(fwidth(vInfo.z), fwidth(vInfo.w));\n            c *= mix(0.42, 1.0, smoothstep(0.9 * px, 1.9 * px, e));\n          }\n          c = mix(c, kind > 1.5 && kind < 2.5 ? uFarHaze : uHaze, vInfo.y);\n        }\n        if (kind > 8.5) c = mix(c, uHaze, vInfo.y);\n        gl_FragColor = vec4(c, 1.0);\n        #include <colorspace_fragment>\n      }"
	}), de = new V(le, ue);
	return de.name = "env-gorge-walls", de.matrixAutoUpdate = !1, de.renderOrder = -1, de.frustumCulled = !1, de.userData.tris = le.attributes.position.count / 3, de.userData.shafts = n.shafts.map((e) => [
		e,
		d(e) + 1,
		n.farZ + 5.5,
		d(e) - l(e) + 2
	]), de;
}
function di(e, t, n = []) {
	let r = e?.lips ?? [], i = t === "low" ? 7 : 14, a = t === "low" ? n.filter((e, t) => t % 2 == 0) : n, s = r.length * (i + 2) + a.length, c = new f(1, 1), l = new Float32Array(s * 4), u = new Float32Array(s * 4), p = 0;
	for (let e of r) {
		let t = e.upper.deck, n = e.lower.deck - .35;
		for (let t = 0; t < i; t++, p++) {
			let r = ei(e.x * 1.3 + t * 7.1);
			l.set([
				e.x + .6 + r * 2.6,
				n - .2,
				.7 + ei(t + e.x) * .6,
				r
			], p * 4), u.set([
				e.drop + 1.8,
				.9 + r * .9,
				.35 + .3 * ei(t * 3.3 + e.x),
				0
			], p * 4);
		}
		for (let r = 0; r < 2; r++, p++) l.set([
			e.x + .9 + r * 1.1,
			(t + n) / 2,
			-.7 - r * .3,
			ei(e.x + r)
		], p * 4), u.set([
			0,
			e.drop + 2.2,
			.25,
			1
		], p * 4);
	}
	for (let [e, t, n, r] of a) l.set([
		e,
		t,
		n,
		ei(e)
	], p * 4), u.set([
		.42,
		r,
		2.2 + 2.2 * ei(e * 1.7),
		2
	], p * 4), p++;
	let m = new ge();
	m.index = c.index, m.setAttribute("position", c.attributes.position), m.setAttribute("uv", c.attributes.uv), m.setAttribute("a0", new d(l, 4)), m.setAttribute("a1", new d(u, 4)), m.instanceCount = s;
	let h = new o({
		uniforms: ue.merge([Te.fog, {
			uColor: { value: new F(Qr.spray) },
			uShaft: { value: new F(Qr.shaft) }
		}]),
		vertexShader: "uniform float uTimeG; attribute vec4 a0; attribute vec4 a1; varying vec2 vUv; varying float vA; varying float vK;\n      #include <fog_pars_vertex>\n      void main(){\n        vUv = uv; vK = a1.w;\n        vec3 c = a0.xyz; float seed = a0.w, kind = a1.w, size;\n        if (kind > 1.5) {                                          // a shaft: a slanted world-space card hanging from the rim\n          float h = a1.y, down = (0.5 - position.y) * h;\n          vec3 wp = vec3(c.x + position.x * a1.z + down * a1.x, c.y - down, c.z);\n          vA = 0.13 + 0.04 * sin(uTimeG * 0.4 + seed * 6.0);\n          vec4 mvP = viewMatrix * modelMatrix * vec4(wp, 1.0);\n          gl_Position = projectionMatrix * mvP;\n          vec4 mvPosition = mvP;\n          #include <fog_vertex>\n          return;\n        }\n        if (kind < 0.5) {\n          float ph = fract(uTimeG * a1.z + seed * 7.0);\n          c.y += ph * a1.x; c.x += sin(ph * 3.0 + seed * 9.0) * 0.5 + ph * 0.8;\n          size = a1.y * (0.6 + ph * 1.5);\n          vA = sin(ph * 3.14159) * 0.55;\n        } else {\n          size = a1.y; vA = 0.32 + 0.08 * sin(uTimeG * 1.7 + seed * 6.0);\n        }\n        vec4 mvPosition = viewMatrix * modelMatrix * vec4(c, 1.0);\n        mvPosition.xy += position.xy * (kind < 0.5 ? vec2(size) : vec2(size * 0.55, size));\n        gl_Position = projectionMatrix * mvPosition;\n        #include <fog_vertex>\n      }",
		fragmentShader: "uniform vec3 uColor, uShaft; varying vec2 vUv; varying float vA; varying float vK;\n      #include <fog_pars_fragment>\n      void main(){\n        if (vK > 1.5) {                                            // soft edges, faint at the rim, gone before the river\n          float a = pow(1.0 - abs(vUv.x - 0.5) * 2.0, 1.5) * smoothstep(1.0, 0.85, vUv.y) * smoothstep(0.0, 0.45, vUv.y) * vA;\n          gl_FragColor = vec4(uShaft, a);\n          #include <colorspace_fragment>\n          return;\n        }\n        vec2 q = vUv - 0.5; float r = length(q * vec2(1.0, 1.0)) * 2.0;\n        float a = pow(max(0.0, 1.0 - r), 1.6) * vA;\n        if (a < 0.01) discard;\n        gl_FragColor = vec4(uColor, a);\n        #include <colorspace_fragment>\n        #include <fog_fragment>\n      }",
		transparent: !0,
		depthWrite: !1,
		fog: !0
	});
	h.uniforms.uTimeG = Fe.uTime;
	let g = new V(m, h);
	return g.name = "env-gorge-spray", g.frustumCulled = !1, g.renderOrder = 7, {
		mesh: g,
		n: s
	};
}
function fi(e = .75) {
	let t = Qr, n = t.farZ - 2.5;
	return (r, i) => {
		if (i >= n) return !1;
		let a = (16.5 - n) / (16.5 - i), o = e * (16.5 - i) * (1 - a);
		return r - o > t.x0 + 4 && r + o < t.x1 - 6;
	};
}
function pi({ scene: e, level: t, camera: n, tier: r = "high", waterY: i = -3.2, hemi: a, sun: o, focus: s }) {
	let c = new Jr(t.def.river), l = [], u = [], d = (t) => (e.add(t), u.push(t), t), f = performance.now(), p = d(ui(t, r)), m = performance.now() - f, h = di(c, r, p.userData.shafts);
	h.n && d(h.mesh);
	let g = Qr, _ = {
		hemi: a.intensity,
		sun: o.intensity,
		sunColor: o.color.clone(),
		fog: e.fog?.color?.clone(),
		near: e.fog?.near,
		far: e.fog?.far
	}, v = new F(g.sunColor), y = new F(g.fog), b = new F(g.evening), x = -1, S = -1;
	return l.push(() => {
		let t = s ? s().x : n.position.x, r = $r(g.x0 - 4, g.x0 + g.fade, t) * (1 - $r(g.x1 - g.fade, g.x1 + 4, t)), i = $r(g.x1 - 30, g.x1 + 10, t);
		Math.abs(r - x) < 1e-4 && Math.abs(i - S) < 1e-4 || (x = r, S = i, p.material.uniforms.uEve.value = i, a.intensity = _.hemi * (1 + (g.hemi - 1) * r), o.intensity = _.sun * (1 + (g.sun - 1) * r), o.color.copy(_.sunColor).lerp(v, r).lerp(b, i * .7), e.fog && _.fog && e.fog.color.copy(_.fog).lerp(y, r * .6));
	}), {
		updaters: l,
		stats: {
			lips: c?.lips?.length ?? 0,
			spray: h.n,
			wallTris: p.userData.tris,
			buildMs: m
		},
		dispose() {
			a.intensity = _.hemi, o.intensity = _.sun, o.color.copy(_.sunColor), e.fog && _.fog && (e.fog.color.copy(_.fog), e.fog.near = _.near, e.fog.far = _.far);
			for (let t of u) e.remove(t), t.traverse((e) => {
				e.geometry?.dispose?.(), e.material?.dispose?.();
			});
		}
	};
}
//#endregion
//#region .research/plataformgame/src/render/env/causeway.js
var mi = (e) => Object.freeze(e), hi = Object.freeze({
	keys: [
		mi({
			x: 40,
			sunY: .3,
			zenith: 5208744,
			warm: 16757335,
			warmHi: 16767126,
			coolLo: 14198674,
			coolHi: 9348804,
			glow: 16753735,
			core: 16773580,
			cloudLit: 16769720,
			cloudShade: 10783900,
			fog: 14265230,
			hemiSky: 16767412,
			hemiGround: 5983036,
			hemi: 1,
			sun: 16763278,
			sunI: 1,
			mistCool: 13214620,
			mistWarm: 16764822,
			ray: 16763267,
			water: 15255968
		}),
		mi({
			x: 165,
			sunY: .17,
			zenith: 4216207,
			warm: 16747066,
			warmHi: 16757350,
			coolLo: 14191499,
			coolHi: 8157358,
			glow: 16747061,
			core: 16769712,
			cloudLit: 16759692,
			cloudShade: 9202573,
			fog: 13208964,
			hemiSky: 16759706,
			hemiGround: 4930376,
			hemi: .92,
			sun: 16753250,
			sunI: .92,
			mistCool: 12159637,
			mistWarm: 16756858,
			ray: 16754792,
			water: 14723210
		}),
		mi({
			x: 275,
			sunY: .06,
			zenith: 2898544,
			warm: 16738860,
			warmHi: 16750938,
			coolLo: 11824264,
			coolHi: 5921428,
			glow: 16738342,
			core: 16763024,
			cloudLit: 16751728,
			cloudShade: 6967938,
			fog: 11039097,
			hemiSky: 15901330,
			hemiGround: 3878982,
			hemi: .84,
			sun: 16743490,
			sunI: .82,
			mistCool: 10121360,
			mistWarm: 16748640,
			ray: 16747088,
			water: 13666424
		})
	],
	fogWarm: 16752730,
	fogMid: 5916776,
	range: Object.freeze({
		z: -150,
		x0: -140,
		x1: 470,
		foot: -40,
		crest: 22,
		peak: 46,
		peakX: 330
	}),
	rangeFoot: 9073552,
	rangeBody: 4998246,
	rangeLit: 14256734
}), gi = (e) => {
	let t = Math.sin(e * 127.1 + 311.7) * 43758.5453;
	return t - Math.floor(t);
}, _i = (e) => {
	let t = Math.floor(e), n = e - t, r = n * n * (3 - 2 * n);
	return gi(t) * (1 - r) + gi(t + 1) * r;
};
function vi() {
	let e = hi.range, t = [], n = [], r = new F(hi.rangeFoot), i = new F(hi.rangeBody), a = new F(hi.rangeLit), o = new F(), s = (t) => {
		let n = (t - e.peakX) / 90, r = Math.exp(-n * n) * (e.peak - e.crest);
		return e.crest + r + (_i(t * .03) - .5) * 12 + (_i(t * .11 + 7) - .5) * 4.5 + (_i(t * .4 + 3) - .5) * 1.2;
	};
	for (let c = e.x0; c < e.x1; c += 3) {
		let l = s(c), u = s(c + 3), d = (u - l) / 3;
		for (let s = 0; s < 5; s++) {
			let f = s / 5, p = (s + 1) / 5, m = e.foot + (l - e.foot) * f, h = e.foot + (l - e.foot) * p, g = e.foot + (u - e.foot) * f, _ = e.foot + (u - e.foot) * p;
			t.push(c, m, e.z, c + 3, g, e.z, c + 3, _, e.z, c, m, e.z, c + 3, _, e.z, c, h, e.z);
			for (let [e, t] of [
				[f, 0],
				[f, 0],
				[p, 1],
				[f, 0],
				[p, 1],
				[p, 1]
			]) o.copy(r).lerp(i, Math.min(1, e * 1.6)), t && e > .75 && o.lerp(a, Math.max(0, Math.min(1, -d * .9 + .12)) * (e - .75) * 4 * .75), n.push(o.r, o.g, o.b);
		}
	}
	let l = new le();
	l.setAttribute("position", new c(t, 3)), l.setAttribute("color", new c(n, 3)), l.computeBoundingSphere();
	let u = new V(l, new N({
		vertexColors: !0,
		fog: !0
	}));
	return u.name = "env-causeway-range", u.matrixAutoUpdate = !1, u.frustumCulled = !1, u.renderOrder = -2, u;
}
function yi({ scene: e, camera: t, waterY: n = -3.2, hemi: r, sun: i, focus: a, atmosphere: o }) {
	let s = hi, c = [], l = [];
	Ge({
		waterY: n,
		sun: Ue,
		top: .42,
		warmCol: s.fogWarm,
		midCol: s.fogMid
	}), ((t) => (e.add(t), l.push(t), t))(vi());
	let u = o ?? {}, d = u.sky?.uniforms, f = u.rays?.rays?.material?.uniforms, p = u.water?.material?.uniforms, m = (u.mist?.sheets ?? []).map((e) => e.material.uniforms), h = {
		hemi: r.intensity,
		sun: i.intensity,
		sunColor: i.color.clone(),
		hemiSky: r.color.clone(),
		hemiGround: r.groundColor.clone(),
		fog: e.fog?.color?.clone(),
		bg: e.background?.clone?.()
	}, g = s.keys.map((e) => Object.fromEntries(Object.entries(e).map(([e, t]) => [e, typeof t == "number" && e !== "x" && !/sunY|hemi$|sunI/.test(e) ? new F(t) : t]))), _ = {}, v = new B(), y = (e, t, n, r) => e[r].isColor ? (_[r] ??= new F()).copy(e[r]).lerp(t[r], n) : e[r] + (t[r] - e[r]) * n, b = NaN;
	return c.push(() => {
		let n = Math.round((a ? a().x : t.position.x) * 4) / 4;
		if (n === b) return;
		b = n;
		let o = 0;
		for (; o < g.length - 2 && n > g[o + 1].x;) o++;
		let s = g[o], c = g[o + 1], l = Math.min(1, Math.max(0, (n - s.x) / (c.x - s.x))), u = l * l * (3 - 2 * l), _ = (e) => y(s, c, u, e);
		r.intensity = h.hemi * _("hemi"), r.color.copy(_("hemiSky")), r.groundColor.copy(_("hemiGround")), i.intensity = h.sun * _("sunI"), i.color.copy(_("sun")), e.fog && e.fog.color.copy(_("fog")), e.background?.isColor && e.background.copy(_("fog")), v.copy(Ue), v.y = _("sunY"), v.normalize(), d && (d.uZenith.value.copy(_("zenith")), d.uWarm.value.copy(_("warm")), d.uWarmHi.value.copy(_("warmHi")), d.uCoolLo.value.copy(_("coolLo")), d.uCoolHi.value.copy(_("coolHi")), d.uSunGlow.value.copy(_("glow")), d.uSunCore.value.copy(_("core")), d.uCloudLit.value.copy(_("cloudLit")), d.uCloudShade.value.copy(_("cloudShade")), d.uSun.value.copy(v));
		for (let e of m) e.uCool.value.copy(_("mistCool")), e.uWarm.value.copy(_("mistWarm")), e.uSun.value.copy(v);
		f && (f.uColor.value.copy(_("ray")), f.uHot.value.copy(_("glow"))), p && (p.uSunGlow.value.copy(_("glow")), p.uWarmSky.value.copy(_("water")), p.uMistWarm.value.copy(_("mistWarm")), p.uMistCool.value.copy(_("mistCool")), p.uSun.value.copy(v));
	}), {
		updaters: c,
		dispose() {
			r.intensity = h.hemi, i.intensity = h.sun, i.color.copy(h.sunColor), r.color.copy(h.hemiSky), r.groundColor.copy(h.hemiGround), e.fog && h.fog && e.fog.color.copy(h.fog);
			for (let t of l) e.remove(t), t.geometry?.dispose?.(), t.material?.dispose?.();
		}
	};
}
//#endregion
//#region .research/plataformgame/src/render/env/dusk.js
var bi = {
	from: 20,
	to: 230,
	k0: .35,
	zenith: 2568286,
	warm: 16746054,
	warmHi: 16757879,
	coolLo: 12614806,
	coolHi: 6118548,
	sunGlow: 16741432,
	sunCore: 16769720,
	cloudLit: 16756874,
	cloudShade: 6968440,
	fog: 12749962,
	fogMid: 8215676,
	fogWarm: 16752739,
	sea: {
		trough: 6048368,
		body: 12094620,
		lit: 16763296,
		gold: 16750680,
		deep: 3747410
	},
	mist: 11766936,
	hemiSky: 10259648,
	hemiGround: 7228474,
	hemi: .92,
	sunColor: 16751708,
	sun: 2.35,
	sunEl: 2.2,
	sunAz: -24,
	stone: 13024418,
	stoneMid: 11050114,
	stoneDark: 6970958,
	doorway: 1314580,
	gold: 14722626,
	goldDark: 9068066
}, xi = (e, t, n) => {
	let r = Math.min(1, Math.max(0, (n - e) / (t - e)));
	return r * r * (3 - 2 * r);
};
function Si(e, t, n, r = [
	1,
	1,
	1
]) {
	let i = e.index ? e.toNonIndexed() : e;
	i !== e && e.dispose(), i.deleteAttribute("uv"), i.scale(r[0], r[1], r[2]), i.translate(n[0], n[1], n[2]);
	let a = i.attributes.position.count, o = new Float32Array(a * 3), s = new F(t);
	for (let e = 0; e < a; e++) o[e * 3] = s.r, o[e * 3 + 1] = s.g, o[e * 3 + 2] = s.b;
	return i.setAttribute("color", new P(o, 3)), i;
}
var Ci = (e, t, n) => new R(e, t, n);
function wi(e, t, n) {
	let r = bi, i = [], a = (e) => {
		let t = Math.sin(e * 127.1 + 311.7) * 43758.5453;
		return t - Math.floor(t);
	}, o = e - 8, s = e + 8, c = 2.2, l = 5.6;
	for (let u = 0; u < 12; u++) {
		let d = t + u + .5, f = u % 2 ? .9 : 0;
		for (let p = o - f; p < s; p += 1.8) {
			let f = Math.max(o, p), m = Math.min(s, p + 1.8);
			if (m - f < .2) continue;
			if (d < t + l && m > e - c && f < e + c) {
				f < e - c && i.push(Si(Ci(e - c - f - .06, .94, 1.2), u % 2 ? r.stone : r.stoneMid, [
					(f + e - c) / 2,
					d,
					n
				])), m > e + c && i.push(Si(Ci(m - e - c - .06, .94, 1.2), u % 2 ? r.stoneMid : r.stone, [
					(m + e + c) / 2,
					d,
					n
				]));
				continue;
			}
			let h = a(p * 3.1 + u * 7.7);
			i.push(Si(Ci(m - f - .06, .94, 1.2), h < .4 ? r.stoneMid : r.stone, [
				(f + m) / 2,
				d,
				n + (h - .5) * .08
			]));
		}
	}
	i.push(Si(Ci(2 * c, l, .4), r.doorway, [
		e,
		t + l / 2,
		n - .7
	])), i.push(Si(Ci(5.6000000000000005, .8, 1.6), r.stoneDark, [
		e,
		t + l + .4,
		n + .2
	]));
	for (let a of [-1, 1]) i.push(Si(Ci(3, 15, 2.2), r.stoneMid, [
		e + a * 9.5,
		t + 15 / 2,
		n + .4
	])), i.push(Si(Ci(3.6, .7, 2.6), r.stoneDark, [
		e + a * 9.5,
		t + 12 + 3.35,
		n + .4
	])), i.push(Si(Ci(.5, 12, .3), r.goldDark, [
		e + a * 8.2,
		t + 6,
		n + .62
	]));
	for (let a = 0; a < 3; a++) i.push(Si(Ci(17 - a * 3, .7, 1.8 - a * .3), a % 2 ? r.stoneDark : r.stoneMid, [
		e,
		t + 12 + .35 + a * .7,
		n + .2
	]));
	let u = new b(1.5, 1.5, .35, 32);
	u.rotateX(Math.PI / 2), i.push(Si(u, r.gold, [
		e,
		t + l + 3.4,
		n + .75
	]));
	let d = new ae(1.75, .12, 6, 32);
	i.push(Si(d, r.goldDark, [
		e,
		t + l + 3.4,
		n + .8
	]));
	for (let a = 0; a < 12; a++) {
		let o = a / 12 * Math.PI * 2, s = 2.45, c = Ci(.28, .9, .2);
		c.rotateZ(o), i.push(Si(c, r.gold, [
			e + Math.sin(-o) * s,
			t + l + 3.4 + Math.cos(o) * s,
			n + .75
		]));
	}
	for (let a = 0; a < 3; a++) i.push(Si(Ci(7.4 - a * 1.4, .3, 1.4), r.stoneMid, [
		e,
		t + .15 + a * .3,
		n + 1.2 - a * .4
	]));
	let f = je(i, !1);
	for (let e of i) e.dispose();
	f.computeVertexNormals(), f.computeBoundingSphere();
	let p = new V(f, U({
		vertexColors: !0,
		rim: .35,
		spec: .15
	}));
	return p.name = "env-dusk-gate", p.matrixAutoUpdate = !1, p.receiveShadow = !0, p;
}
function Ti(e, t) {
	let n = e.length, r = je([
		Si(new b(.34, .18, .3, 10), 2826780, [
			0,
			.95,
			0
		]),
		Si(new ae(.34, .04, 5, 14).rotateX(Math.PI / 2), 7031338, [
			0,
			1.1,
			0
		]),
		Si(new b(.05, .07, .85, 6), 2826780, [
			0,
			.42,
			0
		]),
		Si(new b(.22, .26, .08, 8), 2826780, [
			0,
			.04,
			0
		]),
		Si(new O(.2, 8, 5), 16756800, [
			0,
			1.12,
			0
		], [
			1,
			.35,
			1
		])
	], !1), i = new u(r, U({
		vertexColors: !0,
		rim: .4
	}), n), a = new o({
		uniforms: { uTimeG: Fe.uTime },
		vertexShader: "uniform float uTimeG; attribute float aSeed; varying vec2 vUv; varying float vS;\n      void main(){ vUv = uv; vS = aSeed;\n        vec4 c = modelViewMatrix * instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0);\n        float fl = 0.85 + 0.15 * sin(uTimeG * 13.0 + aSeed * 40.0) + 0.08 * sin(uTimeG * 29.0 + aSeed * 7.0);\n        c.xy += position.xy * vec2(0.62, 1.05 * fl);\n        gl_Position = projectionMatrix * c; }",
		fragmentShader: "uniform float uTimeG; varying vec2 vUv; varying float vS;\n      void main(){\n        vec2 q = vUv - vec2(0.5, 0.0);\n        float w = 0.34 * (1.0 - vUv.y) + 0.04 * sin(vUv.y * 9.0 - uTimeG * 11.0 + vS * 20.0);\n        float a = smoothstep(w, w * 0.35, abs(q.x + 0.05 * sin(vUv.y * 5.0 + uTimeG * 7.0 + vS * 9.0))) * smoothstep(1.0, 0.55, vUv.y);\n        if (a < 0.02) discard;\n        vec3 c = mix(vec3(1.0, 0.95, 0.7), vec3(1.0, 0.45, 0.1), smoothstep(0.1, 0.8, vUv.y));\n        gl_FragColor = vec4(c * 1.6, a);\n        #include <colorspace_fragment>\n      }",
		transparent: !0,
		depthWrite: !1,
		blending: 2
	}), s = new f(1, 1);
	s.translate(0, .5, 0);
	let c = new Float32Array(n);
	for (let t = 0; t < n; t++) c[t] = Math.sin(e[t].x * 12.9898) * 43758.5453 % 1;
	s.setAttribute("aSeed", new d(c, 1));
	let l = new u(s, a, n), p = new o({
		uniforms: { uTimeG: Fe.uTime },
		vertexShader: "uniform float uTimeG; varying vec2 vUv;\n      void main(){ vUv = uv; vec4 c = modelViewMatrix * instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0);\n        c.xy += position.xy * (3.2 + 0.15 * sin(uTimeG * 9.0 + instanceMatrix[3].x)); gl_Position = projectionMatrix * c; }",
		fragmentShader: "varying vec2 vUv; void main(){ float r = length(vUv - 0.5) * 2.0; float a = pow(max(0.0, 1.0 - r), 2.2) * 0.42;\n      if (a < 0.005) discard; gl_FragColor = vec4(vec3(1.0, 0.55, 0.2) * a, 1.0);\n      #include <colorspace_fragment>\n    }",
		transparent: !0,
		depthWrite: !1,
		blending: 2
	}), m = new u(new f(1, 1), p, n), h = new xe();
	e.forEach((e, t) => {
		h.makeTranslation(e.x, e.y, e.z), i.setMatrixAt(t, h), h.makeTranslation(e.x, e.y + 1.05, e.z + .05), l.setMatrixAt(t, h), h.makeTranslation(e.x, e.y + 1.2, e.z - .2), m.setMatrixAt(t, h);
	});
	for (let e of [
		i,
		l,
		m
	]) e.frustumCulled = !1, e.matrixAutoUpdate = !1, e.castShadow = !1;
	return i.receiveShadow = !0, l.renderOrder = 8, m.renderOrder = 7, t === "low" && (m.visible = !1), i.name = "env-dusk-braziers", l.name = "env-dusk-flames", m.name = "env-dusk-halos", {
		bowls: i,
		flames: l,
		halos: m,
		xs: e.map((e) => e.x)
	};
}
function Ei({ scene: e, level: t, camera: n, tier: r = "high", hemi: i, sun: a, atmosphere: o, layers: s, focus: c }) {
	let l = bi, u = [], d = [], f = (t) => (e.add(t), d.push(t), t), p = (e) => new F(e);
	Ge({
		waterY: rr,
		sun: Ue,
		top: .36,
		falloff: .09,
		midCol: l.fogMid,
		warmCol: l.fogWarm,
		coolRange: [40, 170]
	});
	let m = o?.sky?.uniforms, h = o?.sea?.decks ?? [], g = [], _ = (e, t) => {
		e && g.push([
			e,
			e.clone(),
			p(t)
		]);
	};
	m && (_(m.uZenith.value, l.zenith), _(m.uWarm.value, l.warm), _(m.uWarmHi.value, l.warmHi), _(m.uCoolLo.value, l.coolLo), _(m.uCoolHi.value, l.coolHi), _(m.uSunGlow.value, l.sunGlow), _(m.uSunCore.value, l.sunCore), _(m.uCloudLit.value, l.cloudLit), _(m.uCloudShade.value, l.cloudShade));
	for (let e of h) {
		let t = e.material.uniforms;
		for (let e of [
			"trough",
			"body",
			"lit",
			"gold",
			"deep"
		]) _(t[`u${e[0].toUpperCase()}${e.slice(1)}`]?.value, l.sea[e]);
	}
	if (e.fog?.color && _(e.fog.color, l.fog), e.background?.isColor && _(e.background, l.fog), _(i.color, l.hemiSky), _(i.groundColor, l.hemiGround), _(a.color, l.sunColor), s) {
		let e = /* @__PURE__ */ new Set();
		s.traverse((t) => {
			let n = t.material?.userData?.grade;
			n?.uMistColor && !e.has(n) && (e.add(n), _(n.uMistColor.value, l.mist));
		});
	}
	let v = {
		hemi: i.intensity,
		sun: a.intensity
	}, y = m?.uSun?.value?.clone(), b = new B();
	{
		let e = I.degToRad(l.sunEl), t = I.degToRad(l.sunAz);
		b.set(Math.cos(e) * Math.sin(t), Math.sin(e), -Math.cos(e) * Math.cos(t)).normalize();
	}
	let x = h.map((e) => e.material.uniforms.uSun?.value).filter(Boolean), S = -1, C = (e) => {
		for (let [t, n, r] of g) t.copy(n).lerp(r, e);
		if (i.intensity = v.hemi + (l.hemi - v.hemi) * e, a.intensity = v.sun + (l.sun - v.sun) * e, y) {
			m.uSun.value.copy(y).lerp(b, e).normalize();
			for (let e of x) e.copy(m.uSun.value);
		}
	};
	u.push(() => {
		let e = c ? c().x : n.position.x, t = l.k0 + (1 - l.k0) * xi(l.from, l.to, e);
		Math.abs(t - S) < .002 || (S = t, C(t));
	}), C(l.k0 + (1 - l.k0) * xi(l.from, l.to, c ? c().x : n.position.x));
	let w = t.def?.templeGate;
	w && f(wi(w.x, w.y, w.z ?? -5));
	let T = (t.def?.props ?? []).filter((e) => e.name === "brazier"), E = null;
	if (T.length) {
		E = Ti(T, r), f(E.bowls), f(E.flames), f(E.halos);
		let e = E.halos.visible;
		u.push(() => {
			let t = n.position.x, r = E.xs.some((e) => Math.abs(e - t) < 16);
			E.bowls.visible = E.flames.visible = r, E.halos.visible = r && e;
		});
	}
	return {
		updaters: u,
		stats: {
			braziers: T.length,
			gate: !!w
		},
		dispose() {
			C(0), i.intensity = v.hemi, a.intensity = v.sun;
			for (let t of d) e.remove(t), t.geometry?.dispose?.(), t.material?.dispose?.();
		}
	};
}
//#endregion
//#region .research/plataformgame/src/render/env/masonryJungle.js
var Di = "\nvarying vec3 vMWPos; varying vec3 vMWNrm; varying float vMTop; varying float vMMoss;", Oi = "\nuniform float uWaterY;\nuniform vec3 uMStoneCool, uMStoneWarm, uMStoneDark, uMStoneSlate, uMJoint, uMMossDk, uMMossLit, uMRoot, uMAlgae, uMLichen;\nfloat gMH = 0.0;          // bump height (0 = joint floor, ~1 = block face)\nfloat gMSpec = 0.0;       // wetness (for a faint sheen)\nvec3 gMStone = vec3(0.2); // block albedo before joints / moss (course-groove relight in groundLook.js)\nfloat gMBrk = 0.0;        // 1 where the joint is closed up / worn (the geometric course groove breaks there)\nfloat gMJN = 0.5;         // joint-width noise (0 = widest)\nfloat gMMoss = 0.0;       // moss / root cover (the course-groove relight leaves it alone)\nvec3 gMFacetW = vec3(0.0, 0.0, 1.0);   // flat (facet) world normal of the course faces (p2r4, see MASONRY_NORMAL)\nfloat gMChip = 0.0;       // p2r5: a chipped arris at a geometric course joint (the groove relight deepens there)\nfloat gMTear = 0.0;       // p2r5: 1 where the cap tore back (artist A's set-backs): damp, stained stone\n// p2r5 #1: how torn the cap is here. terrain.js ramps the per-vertex mossK from 1 (capped) toward 0 across a set-back;\n// uncapped stone carries a CONSTANT mossK (0.62-0.78 or 0.92-1.0), so a ramp (non-zero derivative) or a value below\n// 0.6 can only be a tear\nfloat mTearAmt(float mk) {\n  float ramp = step(2e-4, fwidth(mk)) * step(mk, 0.999);\n  return max(1.0 - step(0.6, mk), ramp) * clamp((1.0 - mk) * 1.6, 0.0, 1.0);\n}\nfloat mSeg(vec2 p, vec2 a, vec2 b) { vec2 pa = p - a, ba = b - a; float h = clamp(dot(pa, ba) / dot(ba, ba), 0.0, 1.0); return length(pa - ba * h); }\nfloat mBox(vec2 p, vec2 b, float r) { vec2 q = abs(p) - b + r; return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r; }\n\n// ---- block layout: bands of two courses (1.72 high), per-band column partition with jittered joints ----\n// returns block centre (xy) and half size (zw); id = block hash seed\nvec4 mBlock(vec2 p, out vec2 id, out float kind) {\n  const float BAND = 1.72;\n  float k = floor(p.y / BAND);\n  float by = k * BAND;\n  float off = eh21(vec2(k, 3.7)) * 9.0;\n  const float CW = 2.05;\n  float u = p.x + off;\n  float i0 = floor(u / CW);\n  float bL = i0 * CW + (eh21(vec2(i0, k)) - 0.5) * CW * 0.5;\n  float bR = (i0 + 1.0) * CW + (eh21(vec2(i0 + 1.0, k)) - 0.5) * CW * 0.5;\n  float col = i0;\n  if (u < bL) { bR = bL; col = i0 - 1.0; bL = col * CW + (eh21(vec2(col, k)) - 0.5) * CW * 0.5; }\n  else if (u > bR) { bL = bR; col = i0 + 1.0; bR = (col + 1.0) * CW + (eh21(vec2(col + 1.0, k)) - 0.5) * CW * 0.5; }\n  float hc = eh21(vec2(col * 1.7 + 0.3, k * 2.3 + 5.1));\n  float x0 = bL, x1 = bR, y0 = by, y1 = by + BAND;\n  kind = 0.0;\n  if (hc < 0.16 && x1 - x0 < 2.4) {\n    kind = 1.0;                                                   // tall block spanning the band\n  } else {\n    // course split: shared per band (coursed work) with a small per-column jitter (hand-laid)\n    float s = by + BAND * (0.4 + eh21(vec2(k, 8.1)) * 0.2) + (eh21(vec2(col, k + 0.5)) - 0.5) * 0.12;\n    float upper = step(s, p.y);\n    y0 = mix(y0, s, upper); y1 = mix(s, y1, upper);\n    // some courses split into two shorter blocks\n    float hs = eh21(vec2(col * 3.1 + upper, k * 1.3 + 2.0));\n    if (hs < 0.38 && x1 - x0 > 1.5) {\n      float sx = mix(x0, x1, 0.35 + eh21(vec2(col + upper * 7.0, k + 4.0)) * 0.3);\n      if (u < sx) x1 = sx; else x0 = sx;\n    }\n  }\n  id = vec2(floor((x0 + x1) * 3.0), floor((y0 + y1) * 3.0));\n  return vec4((x0 + x1) * 0.5 - off, (y0 + y1) * 0.5, (x1 - x0) * 0.5, (y1 - y0) * 0.5);\n}\n\n// ---- carved reliefs (distance to the groove centre line, in units of the block half height) ----\nfloat mGlyph(vec2 c, float sel) {\n  float d = 9.0;\n  if (sel < 0.25) {                                             // step-fret (xicalcoliuhqui)\n    d = mSeg(c, vec2(-0.55, -0.45), vec2(0.55, -0.45));\n    d = min(d, mSeg(c, vec2(0.55, -0.45), vec2(0.55, 0.45)));\n    d = min(d, mSeg(c, vec2(0.55, 0.45), vec2(-0.2, 0.45)));\n    d = min(d, mSeg(c, vec2(-0.2, 0.45), vec2(-0.2, -0.08)));\n    d = min(d, mSeg(c, vec2(-0.2, -0.08), vec2(0.25, -0.08)));\n    d = min(d, mSeg(c, vec2(0.25, -0.08), vec2(0.25, 0.16)));\n    d = min(d, mSeg(c, vec2(-0.55, -0.45), vec2(-0.55, -0.2)));\n    d = min(d, mSeg(c, vec2(-0.55, -0.2), vec2(-0.8, -0.2)));\n    d = min(d, mSeg(c, vec2(-0.8, -0.2), vec2(-0.8, 0.05)));\n  } else if (sel < 0.5) {                                        // sun disc: ring + dot + 8 rays\n    float r = length(c);\n    d = min(abs(r - 0.42), max(r - 0.1, 0.0) + 0.0);\n    float a = atan(c.y, c.x);\n    float ray = abs(fract(a / 6.2831853 * 8.0 + 0.5) - 0.5) * 6.2831853 / 8.0 * r;\n    d = min(d, max(ray, max(0.62 - r, r - 0.88)));\n  } else if (sel < 0.75) {                                       // chevron band\n    float x = c.x * 1.1;\n    float z = abs(fract(x * 1.3) - 0.5) * 0.9;\n    d = min(abs(c.y - 0.12 - z), abs(c.y + 0.28 - z));\n    d = max(d, abs(c.x) - 1.05);\n    d = min(d, max(abs(c.y - 0.62), abs(c.x) - 1.05));\n    d = min(d, max(abs(c.y + 0.7), abs(c.x) - 1.05));\n  } else {                                                       // stepped pyramid (outline + stair)\n    // pass2 r2 #1: the old profile was built from floor()ed tiers + max() boxes, so its distance jumped at every\n    // tier (hard pixel stair-steps). Now a continuous polyline (distance to segments), mirrored in x.\n    vec2 q = vec2(abs(c.x), c.y);\n    d = mSeg(q, vec2(0.0, -0.62), vec2(0.95, -0.62));\n    d = min(d, mSeg(q, vec2(0.95, -0.62), vec2(0.95, -0.33)));\n    d = min(d, mSeg(q, vec2(0.95, -0.33), vec2(0.72, -0.33)));\n    d = min(d, mSeg(q, vec2(0.72, -0.33), vec2(0.72, -0.04)));\n    d = min(d, mSeg(q, vec2(0.72, -0.04), vec2(0.5, -0.04)));\n    d = min(d, mSeg(q, vec2(0.5, -0.04), vec2(0.5, 0.25)));\n    d = min(d, mSeg(q, vec2(0.5, 0.25), vec2(0.3, 0.25)));\n    d = min(d, mSeg(q, vec2(0.3, 0.25), vec2(0.3, 0.52)));\n    d = min(d, mSeg(q, vec2(0.3, 0.52), vec2(0.17, 0.52)));\n    d = min(d, mSeg(q, vec2(0.17, 0.52), vec2(0.17, 0.8)));        // shrine on the top platform\n    d = min(d, mSeg(q, vec2(0.17, 0.8), vec2(0.0, 0.8)));\n    d = min(d, mSeg(q, vec2(0.1, -0.62), vec2(0.1, 0.52)));         // central stair\n  }\n  return d;\n}\n", ki = "\n{\n  vec3 wp = vMWPos, wn = vMWNrm;\n  float side = step(0.7, abs(wn.x));\n  float topFace = step(0.7, wn.y);\n  // face coordinates: front faces run along x, the chunk ends along -z (offset so they do not mirror the front)\n  vec2 p = vec2(mix(wp.x, -wp.z * sign(wn.x) + wp.x * 0.37 + 11.0, side), wp.y);\n  // (artist A, p2r3 — critic p2r2 #5: stair-step tops read as trays / drawers: the band joint at z = 0 and the chamfer\n  // ring drew an inset rectangle) a top face is ONE worn slab per block along x: no joints, no arris bands, no relief\n  if (topFace > 0.5) p = vec2(wp.x + wp.z * 0.21, 0.86);\n  vec2 bid; float kind;\n  vec4 blk = mBlock(p, bid, kind);\n  vec2 lp = p - blk.xy, hs = blk.zw;\n  float bh = eh21(bid + 0.37), bh2 = eh21(bid + 5.9), bh3 = eh21(bid + 13.1);\n  // eroded silhouette: rounded arrises, wobbling joint line, chips\n  float rad = 0.04 + bh2 * 0.1;\n  float gap = 0.016 + 0.014 * evn(p * 3.0 + bid);\n  float wob = (evn(p * 4.3 + bid * 1.7) - 0.5) * 0.04 + (evn(p * 13.0) - 0.5) * 0.018;\n  float d = mBox(lp, hs - gap, rad) + wob;\n  // broken corner on ~40% of the blocks\n  if (bh3 > 0.6) {\n    vec2 cs = vec2(bh3 > 0.8 ? 1.0 : -1.0, fract(bh3 * 7.0) > 0.5 ? 1.0 : -1.0);\n    vec2 q = lp * cs;\n    float cut = 0.18 + 0.3 * fract(bh3 * 13.0);\n    d = max(d, (q.x + q.y - (hs.x + hs.y - cut) + (evn(p * 6.0) - 0.5) * 0.08) * 0.7071);\n  }\n  float e = -d;                                                  // depth inside the block\n  e = mix(e, max(e, 0.3), topFace);\n  // joint mask anti-aliased by its screen-space footprint (pass2 r1 #5: stair-stepped joints on the grazing\n  // end faces); the minimum width keeps the soft look where the wall is close\n  float eAA = min(fwidth(e), 0.12);\n  // pass2 r2 #2: joint width varies along its run (wider where the arris has weathered back, closed up by\n  // grime where two blocks still meet tight) — the course groove was one unbroken ruler line\n  float jN = evn(p * vec2(1.3, 2.6) + 31.0);\n  float jBrk = smoothstep(0.68, 0.86, jN);                          // (p2r3: 0.62/0.8 closed too many joints — mushy)\n  float jT = 0.004 + smoothstep(0.34, 0.12, jN) * 0.022 - jBrk * gap * 0.75;\n  float stoneM = smoothstep(jT - 0.008 - eAA * 0.8, jT + 0.008 + eAA * 0.8, e);   // 1 on the stone, 0 in the joint\n  // ---- stone colour per block: 4 weathered families, value + temperature jitter\n  vec3 stone = uMStoneCool;\n  stone = mix(stone, uMStoneWarm, smoothstep(0.6, 0.78, bh));\n  stone = mix(stone, uMStoneDark, smoothstep(0.82, 0.9, bh) * 0.85);\n  stone = mix(stone, uMStoneSlate, step(bh, 0.14) * 0.8);\n  stone *= 0.84 + bh2 * 0.3;\n  // large damp stains (continuous across blocks) + fine grain\n  float stain = efbm3(wp.xy * vec2(0.35, 0.5) + 3.7);\n  stone *= mix(1.08, 0.7, smoothstep(0.35, 0.75, stain));\n  stone = mix(stone, stone * vec3(0.86, 1.0, 0.92), smoothstep(0.5, 0.8, stain) * 0.6);\n  float grain = evn(p * 9.0 + bid * 3.0);\n  stone *= 0.9 + grain * 0.18;\n  // pitting\n  float pit = smoothstep(0.8, 0.93, evn(p * 17.0 + bid) * 0.7 + evn(p * 41.0) * 0.3);\n  stone *= 1.0 - pit * 0.2;\n  // per-block weathering: soft mottling + grime settling on the lower part of each block\n  float blot = efbm3(p * 1.3 + bid * 0.71);\n  stone *= 0.82 + blot * 0.32;\n  // rain streaks: dark runs down from each block's upper arris and out of the joints\n  float tb = clamp((blk.y + hs.y - p.y) / (hs.y * 2.0), 0.0, 1.0);\n  float runs = smoothstep(0.55, 0.85, evn(vec2(p.x * 5.5 + bid.y * 3.1, p.y * 0.35)));\n  stone *= 1.0 - runs * (1.0 - tb * 0.7) * 0.32;\n  stone *= mix(1.0, 0.8, smoothstep(0.55, 1.0, tb));\n  // lichen crusts: pale sage / ochre blotches on the lit upper parts\n  float lich = smoothstep(0.7, 0.76, efbm3(p * 2.6 + bid * 0.3 + 17.0)) * smoothstep(0.35, 0.6, evn(p * 14.0));\n  stone = mix(stone, uMLichen * (0.85 + grain * 0.3), lich * 0.22 * (1.0 - tb * 0.6));\n  // ---- relief carving + cracks\n  float groove = 0.0, relShade = 0.0;\n#ifndef GROUND_LITE\n  if (bh2 > mix(0.9, 0.6, kind) && hs.x > 0.6 && hs.y > 0.42 && side < 0.5 && topFace < 0.5) {\n    // pass2 r2 #1 (\"8-bit\" reliefs): the groove was a 2-3 px hard line whose bump derivative stair-stepped.\n    // Now a broad carved groove with bevelled walls: a floor + two walls, the wall facing the key light (upper\n    // left) catches it and the other falls dark (analytic, from the glyph distance gradient — no dFdx bump), every\n    // edge widened by fwidth, and the whole relief fades out when its groove gets thinner than ~2 px on screen.\n    vec2 c = lp / (hs.y - 0.06);\n    float fl = fract(bh2 * 31.0) > 0.5 ? 1.0 : -1.0;\n    c.x *= fl;\n    float sel = fract(bh2 * 17.0);\n    float gd = mGlyph(c * 1.02, sel);\n    const float GW = 0.15;                                        // groove half width (glyph units)\n    float gfw = max(fwidth(gd), 1e-4);\n    float gFade = smoothstep(0.9, 2.2, GW / gfw);                 // GW / gfw = groove half width in pixels\n    float erode = 0.45 + 0.55 * smoothstep(0.25, 0.6, evn(p * 2.2 + 4.0));\n    float gAA = min(gfw, 0.12);\n    float inG = 1.0 - smoothstep(GW - gAA, GW + gAA, gd);\n    float floorG = 1.0 - smoothstep(GW * 0.35 - gAA, GW * 0.35 + gAA, gd);\n    // wall orientation: its normal leans toward the groove centre line (-grad d)\n    const float GE = 0.03;\n    vec2 gg = vec2(mGlyph((c + vec2(GE, 0.0)) * 1.02, sel) - gd, mGlyph((c + vec2(0.0, GE)) * 1.02, sel) - gd);\n    gg.x *= fl;\n    float keyW = dot(-gg / max(length(gg), 1e-4), vec2(-0.566, 0.824));\n    float amt = erode * smoothstep(0.06, 0.2, e) * gFade;\n    groove = inG * amt;\n    relShade = inG * (1.0 - floorG) * keyW * amt;                  // +: lit wall, -: shaded wall\n  }\n#endif\n  // cracks (pass2 r1 #4): start at one arris, wander across part of the block, taper to nothing and stop well\n  // before the next joint; warm-dark (they no longer darken the AO, which the grade turned into blue ink)\n  float crack = 0.0;\n  if (bh3 * 0.7 + bh * 0.4 > 0.62) {\n    float dir = bh > 0.5 ? 1.0 : -1.0;\n    float len = hs.x * 2.0 * (0.4 + 0.45 * fract(bh * 3.7));\n    float t = clamp((lp.x * dir + hs.x) / len, 0.0, 1.0);          // 0 at the arris it starts from, 1 at its tip\n    float cl = lp.y - (fract(bh * 9.0) - 0.5) * hs.y * 0.9 - lp.x * (fract(bh * 5.0) - 0.5) * 0.7\n             + (evn(p * 4.0 + bid) - 0.5) * 0.2 + (evn(p * 15.0 + bid * 2.0) - 0.5) * 0.045;\n    float wdt = 0.024 * (1.0 - t) * (1.0 - t) + 0.002;\n    float cAA = min(fwidth(cl), 0.08);\n    crack = (1.0 - smoothstep(wdt, wdt + cAA, abs(cl)));\n    crack *= (1.0 - smoothstep(0.55, 1.0, t)) * smoothstep(0.05, 0.14, e) * mix(0.35, 1.0, smoothstep(cAA, cAA * 3.0, wdt));\n  }\n  stone = mix(stone, vec3(0.085, 0.062, 0.045), crack * 0.85);\n  // ---- AO: deep in the joints, soft falloff on the block (baked-AO look), inside the relief grooves\n  float ao = mix(0.42, 1.0, smoothstep(0.0, 0.2, e));\n  ao *= 1.0 - groove * 0.3;\n  // p2r5 #2 (critic p2r4: the joint between the top two courses read as a pipe — a ruler-straight dark band with a\n  // continuous lit strip under it): the geometric course joints of terrain.js sit on multiples of MASONRY_BAND (1.72),\n  // exactly where the per-pixel pattern puts its band tops, so every block's lit upper arris lined up into one strip\n  // right under the groove. Under a real course joint the arris is in the groove's shadow (no lit strip), and the\n  // arrises at the joint are CHIPPED here and there (dark notches that break the line in value and silhouette).\n  float mkJ = vMMoss;\n  float yTopG = wp.y + vMTop + 0.12;\n  float jyG = floor(wp.y / 1.72 + 0.5) * 1.72;\n  float djG = wp.y - jyG;                                            // + above the joint (upper course), - below\n  float jReal = step(mix(0.3, 0.72, step(0.999, mkJ)), yTopG - jyG) * (1.0 - side) * (1.0 - topFace);\n  float chip = 0.0, chipRim = 0.0;\n  {\n    float ux = wp.x + wp.z * 0.7;\n    float ci = floor(ux / 1.15);\n    float ch = eh21(vec2(ci, jyG * 3.7 + 1.3)), ch2 = eh21(vec2(ci + 0.5, jyG * 1.9 + 7.1));\n    float cx = (ci + 0.2 + 0.6 * ch2) * 1.15;\n    float below = step(djG, 0.0);\n    float cw = 0.07 + 0.2 * fract(ch * 7.3), cd = (0.06 + 0.2 * fract(ch * 13.1)) * mix(0.45, 1.0, below);\n    float cdist = length(vec2((ux - cx) / cw, djG / cd)) + (evn(vec2(ux * 9.0, wp.y * 9.0)) - 0.5) * 0.35;\n    float cAAj = min(fwidth(cdist), 0.3);\n    chip = (1.0 - smoothstep(1.0 - cAAj, 1.0 + cAAj, cdist)) * step(ch, mix(0.3, 0.52, below)) * jReal * (1.0 - step(0.35, abs(djG)));\n    // the broken floor of a chip below the joint faces up: a lit rim along its lower edge (reads as a chip, not a hole)\n    chipRim = chip * below * smoothstep(0.62, 0.9, cdist) * smoothstep(0.35, 0.7, -djG / cd);\n  }\n  gMChip = chip;\n  // warm sun on the upper arris of every block, cool shade on the lower one\n  float upper = smoothstep(hs.y - 0.3, hs.y - 0.04, lp.y) * smoothstep(0.0, 0.05, e) * (1.0 - smoothstep(0.1, 0.22, e));\n  upper *= 1.0 - jReal * step(djG, 0.0) * (1.0 - smoothstep(0.12, 0.4, -djG)) * 0.9;\n  float lower = smoothstep(-hs.y + 0.25, -hs.y + 0.03, lp.y) * (1.0 - smoothstep(0.02, 0.2, e));\n  stone *= 1.0 + upper * vec3(0.32, 0.22, 0.06) - lower * vec3(0.2, 0.16, 0.1);\n  // carved relief walls: lit toward the key, dark away from it (floor keeps the AO above)\n  stone *= 1.0 + relShade * 0.5;\n  // joint: warm umber recess (was a green-black the grade turned into navy ink); where the joint closes up it is\n  // grime-filled, a mid-dark tone of the stone instead of a black line\n  vec3 joint = uMJoint * (0.75 + 0.5 * evn(p * 7.0));\n  joint = mix(joint, stone * 0.5, jBrk * 0.5);\n  vec3 col = mix(joint, stone * ao, stoneM);\n  // chipped arris: a broken-off hollow in shadow (warm umber / dark stone)\n  col = mix(col, mix(uMJoint * 1.6, stone * 0.5, 0.6) * (0.8 + 0.4 * grain), chip * 0.72);\n  col = mix(col, stone * vec3(1.08, 1.02, 0.9), chipRim * 0.8);\n  // a darker, broken AO band right under a real course joint (the proud course above shades it), value varying\n  // along the run so the joint never reads as one ruler line\n  float jAO = jReal * step(djG, 0.0) * (1.0 - smoothstep(0.03, 0.22 + 0.2 * evn(vec2(wp.x * 1.7, jyG)), -djG));\n  col *= 1.0 - jAO * (0.12 + 0.3 * smoothstep(0.35, 0.75, evn(vec2(wp.x * 2.3 + jyG * 5.0, 2.0))));\n  gMStone = stone; gMBrk = jBrk; gMJN = jN;\n  float h = stoneM * (0.55 + 0.45 * smoothstep(0.0, 0.16, e)) + (grain - 0.5) * 0.12 * stoneM - groove * 0.22 - crack * 0.4 - pit * 0.1 - chip * 0.45;\n  // ---- whole wall: warm lit crown, cooler and darker toward the water\n  float topD = vMTop;\n  float hw = wp.y - uWaterY;\n  col *= mix(vec3(1.0), vec3(1.1, 1.03, 0.9), (1.0 - smoothstep(0.3, 2.4, topD)) * (1.0 - topFace));\n  // p2r4 #2 (critic p2r3 \"milky lower courses\"): below the crown the wall gets steadily DARKER, keeping the stone's\n  // own hue (the old cool shift + the jade sky fill turned the course under the cap into a pale grey-teal veil;\n  // terrain.js' cap AO also left that course as the brightest stone on screen)\n  col *= mix(1.0, 0.86, smoothstep(0.7, 3.2, topD)) * mix(1.0, 0.84, smoothstep(3.2, 7.5, topD));\n  col *= mix(vec3(1.0), vec3(1.0, 0.97, 0.9), smoothstep(0.7, 2.5, topD) * (1.0 - topFace));\n  // p2r4 #3: blocks standing in the basin (uncapped stairs / pillars; mossK < 0.9) read wetter the lower you look —\n  // darker and tinted by the jade water toward their foot — so they stand IN the water, not as pale plates over it\n  float inBasin = mix(0.4, 1.0, 1.0 - step(0.9, vMMoss));\n  col *= mix(vec3(1.0), vec3(0.76, 0.86, 0.83), smoothstep(1.2, 5.0, topD) * inBasin * (1.0 - topFace));\n  // damp toward the water: darker and faintly jade over the last ~6 units (wet stone, never lighter)\n  float damp = 1.0 - smoothstep(0.0, 6.0, hw);\n  col *= mix(vec3(1.0), vec3(0.66, 0.78, 0.74), damp * damp * (1.0 - topFace));\n  // ---- moss creeping from the cap: clumped (raised) mass with a ragged lower edge, then down the joints\n  float mk = vMMoss;\n  float nA = evn(vec2(wp.x * 0.55 + wp.z * 0.3, 1.3)), nB = evn(vec2(wp.x * 2.1 + wp.z, 7.7)), nC = evn(p * 3.3 + 2.0);\n  float tongue = pow(evn(vec2(wp.x * 2.6 + wp.z * 1.3, 3.3)), 3.0) * 1.7 + pow(evn(vec2(wp.x * 7.0 + wp.z, 5.1)), 4.0) * 0.7;\n  // pass2 r1 #2: a short curtain (not the old 2.2-unit reach) with a crisp, ragged, anti-aliased edge and a thin\n  // contact shadow, joints still readable through it, clean stone below.\n  // pass2 r2 #3: the edge was a regular flat-green scallop. Now: more length variety (a slow swell from a short\n  // fringe to a long drape, plus tongues), irregular CUSHION lobes (random widths / depths, some cells merged flat)\n  // shaded as volumes — dark curled-under underside, a lit crest just above it (brighter on the sun-side flank),\n  // shade right under the cap lip and a lit upper roll below it.\n  float swell = smoothstep(0.2, 0.8, evn(vec2(wp.x * 0.23 + wp.z * 0.2, 8.1)));\n  // pass 3 B#2 (critic p2r5: \"moss curtain = even frosting — the scalloped drip has the same reach and value across\n  // every chunk\"): the reach is set per STRETCH (~1.2-2.4 wide, wobbling borders), 0.3-1.4 deep, and ~1 stretch in 7\n  // is bare (only the cap's own fringe hangs there) — 1-2 bare runs per chunk\n  float rxj = (wp.x + wp.z * 0.3) / 1.75 + (evn(vec2(wp.x * 0.8 + wp.z * 0.3, 4.4)) - 0.5) * 0.6;\n  float rci = floor(rxj), rcf = fract(rxj);\n  float rhA = eh21(vec2(rci, 13.7)), rhB = eh21(vec2(rci + 1.0, 13.7));\n  float rA = rhA < 0.14 ? 0.03 : mix(0.3, 1.4, pow((rhA - 0.14) / 0.86, 1.3));\n  float rB = rhB < 0.14 ? 0.03 : mix(0.3, 1.4, pow((rhB - 0.14) / 0.86, 1.3));\n  float rCell = mix(rA, rB, smoothstep(0.72, 1.0, rcf));\n  float reach = min(rCell * (0.72 + swell * 0.22 + nA * 0.2) + (tongue * 0.12 + nB * 0.04) * step(0.1, rCell), 1.5) * mk;\n  float lx = p.x * 1.45 + (nB - 0.5) * 0.5 + evn(vec2(p.x * 0.5, 2.9)) * 1.4;\n  float li = floor(lx), lt = fract(lx);\n  float lh = eh21(vec2(li, 71.3)), lh2 = eh21(vec2(li, 17.9));\n  float lobeOn = step(0.18, lh2);                                  // ~18 % of the cells merge flat\n  float lobeD = (0.03 + 0.12 * lh) * lobeOn;\n  float lobe = sqrt(max(0.0, 1.0 - (2.0 * lt - 1.0) * (2.0 * lt - 1.0)));\n  float jag = (nC - 0.5) * 0.06 + (evn(p * 11.0 + 3.0) - 0.5) * 0.05;\n  // p2r3 (critic p2r2 A#5 / B: x180 stair moss = sponge block with a ruler edge): small carved blocks (mossK < 0.9)\n  // keep a shorter, much more ragged moss cap, so its lower edge always ends on the stone above the first joint\n  float smallB = 1.0 - step(0.9, mk);\n  reach = mix(reach, min(reach, 0.2 + rCell * 0.4), smallB);         // (pass 3: carved blocks keep a short cap)\n  reach *= 1.0 - smallB * 0.22;\n  // …and never reaches the first geometric course joint (terrain.js courseLayout: cuts at multiples of MASONRY_BAND\n  // 1.72, none within 0.3 of the top; topDist = depth below the top − 0.12)\n  float yTopW = wp.y + topD + 0.12;\n  float firstCut = floor((yTopW - 0.3) / 1.72) * 1.72;\n  reach = mix(reach, min(reach, (yTopW - firstCut - 0.12) * 0.6 - 0.05), smallB);\n  jag *= 1.0 + smallB * 1.8;\n  float mD = topD + jag - reach - lobe * lobeD;                   // < 0 inside the moss\n  // pass 3 B#2: a long curtain frays into hanging strands over its lower half (vertical tongues and gaps with stone\n  // showing between them) instead of one flat green sheet ending in scallops\n  {\n    float fr = clamp(topD / max(reach, 0.05), 0.0, 1.3);\n    // critic p3r1 A#1 (\"pinking-shears comb\": the same narrow spike at the same pitch under every lip): the strand\n    // pitch now wanders ×0.5-2 along the lip (a slow warp whose slope swings the local frequency), ~1/3 of the lip\n    // runs are broad rounded SHEETS with no strands (bigger lobes instead), the rest group their strands into 2-3\n    // tongue CLUMPS with stone gaps between, and ~1/3 of the tips end BLUNT (the strand crest clamped flat)\n    float sx = p.x * 11.0 + evn(vec2(p.x * 0.9 + 1.7, 12.3)) * 9.0 + evn(vec2(p.x * 2.0, topD * 1.5)) * 2.0;\n    float sN = evn(vec2(sx, topD * 0.6)) * 0.62 + evn(vec2(p.x * 23.0, topD * 1.2 + 3.0)) * 0.38;\n    float sheet = 1.0 - smoothstep(0.34, 0.46, evn(vec2(p.x * 0.42 + wp.z * 0.2, 6.3)));   // 1 = broad sheet\n    float clumpE = smoothstep(0.28, 0.58, evn(vec2(p.x * 2.3 + 0.4, 9.7)));                 // clump envelope\n    float blunt = smoothstep(0.55, 0.68, evn(vec2(p.x * 3.4 + 2.2, 4.9)));\n    float bcap = mix(1.0, 0.64, blunt);\n    sN = min(sN, bcap);\n    sN = mix(0.5 - 0.22 * (1.0 - clumpE), sN, clumpE * 0.75 + 0.25);\n    mD += smoothstep(0.55, 1.0, fr) * (0.5 - sN) * min(reach, 1.1) * 1.4 * smoothstep(0.3, 0.55, reach) * (1.0 - sheet);\n    // a sheet ends in a few broad, rounded lobes (one per ~0.9 units) rather than a flat hem\n    float sl = p.x * 1.1 + evn(vec2(p.x * 0.6, 5.5)) * 0.8;\n    float slt = fract(sl) * 2.0 - 1.0;\n    mD -= sheet * smoothstep(0.3, 0.55, reach) * (sqrt(max(0.0, 1.0 - slt * slt)) - 0.55) * min(reach, 1.1) * (0.18 + 0.2 * eh21(vec2(floor(sl), 3.1)));\n  }\n  float mAA = min(fwidth(mD), 0.1) * 0.8 + 0.006;\n  float mossMass = 1.0 - smoothstep(-mAA, mAA, mD);\n  float mossRim = smoothstep(-mAA, mAA, mD) * (1.0 - smoothstep(0.0, 0.07, mD));    // contact shadow under the edge\n  float mossJoint = (1.0 - stoneM) * smoothstep(reach * 1.9 + 0.35, reach, topD) * smoothstep(0.35, 0.6, evn(p * 1.4 + 9.0));\n  float mossTop = upper * smoothstep(reach * 1.7 + 0.3, reach, topD) * smoothstep(0.5, 0.68, nC);   // on block ledges\n  float moss = clamp(max(max(mossMass, mossJoint * 0.85), mossTop * 0.7), 0.0, 1.0) * (1.0 - topFace);\n  float clump = efbm3(p * 5.0 + 3.0);\n  vec3 mossC = mix(uMMossDk, uMMossLit, smoothstep(0.3, 0.85, clump) * 0.45 + (1.0 - smoothstep(0.0, 0.6, topD)) * 0.2);\n  mossC = mix(mossC, mossC * vec3(1.1, 1.04, 0.78), smoothstep(0.5, 0.8, nA) * 0.5);   // olive / golden patches\n  // cushion volume (s = height above the ragged lower edge)\n  float cs = -mD;\n  // pass 3 B#2: the lower edge curls under into shade (a DARK hem, ~0.25 deep) instead of the old lit lime crest that\n  // ran along every scallop; a soft lit roll sits higher up, and each lobe carries its own value (no even frosting)\n  float under = 1.0 - smoothstep(0.0, 0.26, cs);\n  float crest = smoothstep(0.2, 0.34, cs) * (1.0 - smoothstep(0.36, 0.6, cs));\n  float flank = mix(1.0, 1.25 - lt * 0.7, lobeOn);\n  mossC *= mix(1.0, 0.5, under * under * (3.0 - 2.0 * under));\n  mossC *= 0.8 + 0.34 * lh;\n  mossC = mix(mossC, uMMossLit * vec3(1.12, 1.08, 0.86), clamp(crest * 0.22 * flank, 0.0, 0.35));\n  mossC = mix(vec3(dot(mossC, vec3(0.2126, 0.7152, 0.0722))), mossC, 0.8) * 0.93;   // (pass 3: calmer, less paint-green)\n  // (pass 3) the deeper reaches of a long curtain are older, darker, damper moss; carved blocks' caps a step darker\n  mossC *= mix(1.0, 0.78, smoothstep(0.35, 1.2, topD)) * mix(1.0, 0.82, smallB);\n  float capSh = 1.0 - smoothstep(0.03, 0.12, topD);\n  float upRim = smoothstep(0.1, 0.15, topD) * (1.0 - smoothstep(0.17, 0.28, topD)) * smoothstep(0.35, 0.6, nC) * step(0.35, reach);\n  mossC *= 1.0 - capSh * 0.35;\n  mossC = mix(mossC, uMMossLit * vec3(1.2, 1.16, 0.95), upRim * 0.35);\n  // the moss is a thin pelt: the joints (and the block rounding) still show through as darker grooves\n  mossC *= mix(0.6, 1.0, stoneM) * (0.88 + 0.16 * clump);\n  col *= 1.0 - mossRim * 0.35 * (1.0 - topFace);\n  col = mix(col, mossC, moss);\n  float cush = sqrt(smoothstep(0.0, 0.16, cs));\n  h = mix(h, 0.3 + cush * 0.55 + clump * 0.2, moss * 0.85);\n  gMMoss = moss;\n  // ---- strangler roots hanging from the lip (capped ground only)\n#ifndef GROUND_LITE\n  if (mk > 0.9 && topFace < 0.5) {\n    const float RS = 2.9;\n    float u = p.x;\n    float ci = floor(u / RS);\n    float rh = eh21(vec2(ci, 51.3));\n    if (rh < 0.62) {\n      float x0 = (ci + 0.3 + 0.4 * eh21(vec2(ci, 9.9))) * RS;\n      float L = 1.2 + 3.4 * eh21(vec2(ci, 2.2));\n      float t = topD;\n      float rx = x0 + 0.22 * sin(t * 1.4 + rh * 20.0) + 0.1 * sin(t * 3.3 + rh * 7.0) + (rh - 0.3) * 0.25 * t;\n      float w = mix(0.1, 0.02, clamp(t / L, 0.0, 1.0)) * (0.8 + 0.4 * eh21(vec2(ci, 4.4)));\n      float s = (u - rx) / w;\n      float on = (1.0 - smoothstep(0.75, 1.0, abs(s))) * (1.0 - smoothstep(L - 0.15, L, t));\n      // a branch splitting off below the lip\n      float tb0 = 0.4 + L * 0.3;\n      float rx2 = rx + (eh21(vec2(ci, 6.6)) > 0.5 ? 1.0 : -1.0) * max(t - tb0, 0.0) * 0.4;\n      float L2 = L * 0.75;\n      float w2 = w * 0.7;\n      float s2 = (u - rx2) / w2;\n      float on2 = (1.0 - smoothstep(0.75, 1.0, abs(s2))) * step(tb0, t) * (1.0 - smoothstep(L2 - 0.15, L2, t));\n      // contact shadow on the stone (key light from the upper left: shadow falls right/below)\n      float shd = max((1.0 - smoothstep(0.0, 2.5, s - 0.6)) * step(0.6, s), (1.0 - smoothstep(0.0, 2.5, s2 - 0.6)) * step(0.6, s2) * step(tb0, t));\n      shd *= (1.0 - smoothstep(L - 0.2, L + 0.2, t));\n      col *= 1.0 - shd * 0.45 * (1.0 - max(on, on2));\n      float rootM = max(on, on2);\n      float ss = on >= on2 ? s : s2;\n      vec3 rc = uMRoot * (0.7 + 0.3 * evn(vec2(u * 20.0, t * 3.0)));\n      rc *= mix(1.35, 0.55, ss * 0.5 + 0.5);                     // round: lit left flank, dark right flank\n      col = mix(col, rc, rootM);\n      h = mix(h, 1.1 + (1.0 - ss * ss) * 0.5, rootM);\n      moss *= 1.0 - rootM;\n      gMMoss = max(gMMoss, rootM);\n    }\n  }\n#endif\n  // ---- p2r5 #1 (critic p2r4 B#1 / A#1): stone exposed by a set-back / under the torn moss curtain rendered as\n  // clean, sunlit stone — the warmest \"yellow brick\" block in the frame. It has only just lost its moss mat: a\n  // darker, cooler WET GHOST of the curtain (×0.8 and cooler, the warm family pulled to the cool grey-green),\n  // dark moss / algae stains, and vertical wet streaks running down from the tear.\n  float tearA = mTearAmt(vMMoss);\n  gMTear = tearA;\n  if (tearA > 0.001) {\n    float wg = tearA * (1.0 - moss);\n    float lT = dot(col, vec3(0.2126, 0.7152, 0.0722));\n    col = mix(col, vec3(lT) * vec3(0.9, 1.0, 1.0), wg * 0.4);          // warm family → neutral / cool\n    col *= mix(vec3(1.0), vec3(0.74, 0.8, 0.84), wg);                   // damp: ×0.8, cool shift\n    // wet streaks running down from the tear (stretched in y, wobbling), a touch of jade algae in them\n    float sx = p.x * 6.5 + evn(vec2(p.x * 1.3, wp.y * 0.6)) * 1.6;\n    float stk = smoothstep(0.52, 0.78, evn(vec2(sx, wp.y * 0.28 + 2.0))) * (0.6 + 0.4 * evn(vec2(sx * 2.1, wp.y * 1.1)));\n    col = mix(col, col * vec3(0.58, 0.68, 0.64), stk * wg * (1.0 - topFace) * 0.85);\n    // moss / algae stain left by the mat (clumped, densest right under the tear)\n    float stn = smoothstep(0.5, 0.7, efbm3(p * 2.4 + 5.0) + (1.0 - smoothstep(0.0, 1.0, topD)) * 0.18);\n    col = mix(col, uMMossDk * (0.7 + 0.45 * nC), stn * wg * 0.6);\n  }\n  // ---- wet band + algae at the waterline\n  float wetN = evn(vec2(p.x * 1.7, 3.0)) * 0.7 + evn(vec2(p.x * 6.0, p.y * 2.0)) * 0.3;\n  float wet = 1.0 - smoothstep(0.0, 0.9 + wetN * 1.1, hw);\n  col *= mix(vec3(1.0), vec3(0.5, 0.6, 0.6), wet);\n  float algae = (1.0 - smoothstep(0.05, 0.28 + wetN * 0.3, hw)) * step(-0.4, hw);\n  col = mix(col, uMAlgae * (0.8 + 0.4 * nC), algae * 0.8);\n  // p2r4 #3: a BROKEN wet lip where the stone enters the water — lapping sheen / foam flecks on ~35 % of the run,\n  // bobbing with the ripples — and the stone under the surface much darker and jade (never a ruled light line)\n  float lipN = evn(vec2(p.x * 3.1 + uTime * 0.15, 9.0)) * 0.65 + evn(vec2(p.x * 9.0 - uTime * 0.3, 4.0)) * 0.35;\n  float lapY = 0.05 + 0.04 * sin(uTime * 1.3 + p.x * 1.7);\n  float lipAA = min(fwidth(hw), 0.05);\n  float wlip = (1.0 - smoothstep(0.02, 0.05 + lipAA, abs(hw - lapY))) * smoothstep(0.52, 0.64, lipN);\n  col = mix(col, vec3(0.5, 0.58, 0.54), wlip * 0.6 * (1.0 - topFace));\n  col = mix(col, col * vec3(0.34, 0.52, 0.5), 1.0 - smoothstep(-0.03, 0.03, hw));\n  gMSpec = wet;\n  // top faces under the cap / stone tops: keep simple (grass covers most of it). p2r4: under a CAP the stone top is\n  // only seen where the cap tore back (artist A's set-backs): old, dirty, half-mossed stone, not a pale lit tray\n  // (terrain.js ramps mossK toward 0 across a set-back; stairs / carved blocks carry a constant 0.62+)\n  float tornK = max(step(0.999, vMMoss), 1.0 - smoothstep(0.45, 0.6, vMMoss));\n  float capT = topFace * tornK;\n  // …and the chipped, rounded front arris artist A exposes there (it faces up-front, lit by the jade sky it read as a\n  // pale blue-grey strip): warm sun-bleached stone, a little darker, with leaf-mould / moss remnants\n  float arrisT = smoothstep(0.22, 0.45, wn.y) * (1.0 - topFace) * tornK * (1.0 - smoothstep(0.3, 0.5, topD));\n  // (p2r5: the damp tear above already cools it; keep only a faint warm bleach on the arris so the lip stays legible)\n  col = mix(col, col * vec3(1.02, 0.96, 0.86), arrisT);\n  col = mix(col, uMMossDk * (0.75 + 0.5 * nC), arrisT * smoothstep(0.5, 0.72, nA) * 0.55);\n  col = mix(col, col * 1.05, topFace * (1.0 - capT));\n  col = mix(col, mix(col * vec3(0.92, 0.86, 0.74), uMMossDk * (0.9 + 0.4 * nC), smoothstep(0.45, 0.7, nA) * 0.5), capT);\n  gMH = h;\n  // p2r4 #2: crisp to the bottom edge — below the crown, faces lift a touch and arrises / pits / cracks / joint\n  // edges sink (local contrast from the masonry height), so the darker lower courses never read soft\n  float crispK = smoothstep(0.7, 2.5, topD) * (1.0 - topFace) * (1.0 - moss);\n  col *= mix(1.0, 0.84 + 0.24 * smoothstep(0.45, 1.0, h), crispK);\n  // p2r4 #2: terrain.js' vertex colour = cap AO × depth × a per-vertex GROOVE AO on the course rings. That groove term\n  // is interpolated over a 0.45-unit tessellation cell, i.e. a soft dark smudge over the top of every course (half\n  // of the \"soft, milky\" lower-course read); the per-pixel joint AO above already does that job crisply. Rebuild the\n  // cap/depth part per pixel and keep only a third of the smeared groove term.\n  float dT = topD + 0.12;\n  float capd = step(0.999, vMMoss);\n  float kkE = mix(1.0, 1.0 - exp(-max(0.0, dT - 0.1) * 2.4) * 0.45, capd) * mix(1.0, 0.7, clamp(dT / 7.0, 0.0, 1.0));\n  float vGr = clamp(vColor.r / max(kkE, 0.05), 0.0, 1.0);\n  vec3 vcol = vec3(kkE * mix(1.0, vGr, 0.35));\n  diffuseColor.rgb = col * mix(vec3(1.0), vcol, 0.85);\n}", Ai = "\n// p2r4 #2 (critic p2r3 \"milky lower courses: washed out, soft, pale band at the joint\"): terrain.js' courses carry\n// smooth vertex normals, so the front face's top vertex row averages in the up-facing chamfer (n.y ≈ 0.4) and the\n// bottom row the down-facing one: every course face had a 0.45-unit gradient band of up-tilted normals at its top\n// (extra jade sky + sun = a pale, milky band) and a down-tilted one at its bottom (a soft dark smudge). The course\n// faces are flat planes: shade them with the FACET normal; the chamfers keep their smooth normals.\n{\n  vec3 fN = normalize(cross(dFdx(vViewPosition), dFdy(vViewPosition)));\n  if (dot(fN, normal) < 0.0) fN = -fN;\n  gMFacetW = normalize((vec4(fN, 0.0) * viewMatrix).xyz);\n  float fFlat = 1.0 - smoothstep(0.14, 0.3, abs(gMFacetW.y));\n  normal = normalize(mix(normal, fN, fFlat));\n}\n#ifndef GROUND_LITE\n{\n  vec3 sp = -vViewPosition;\n  vec3 dpx = dFdx(sp), dpy = dFdy(sp);\n  float dhx = dFdx(gMH) * 0.09, dhy = dFdy(gMH) * 0.09;\n  vec3 r1 = cross(dpy, normal), r2 = cross(normal, dpx);\n  float det = dot(dpx, r1);\n  vec3 grad = sign(det) * (dhx * r1 + dhy * r2);\n  // critic p3r1 B#2 (1-px cyan hairline on the moss notches, roots and joint undersides): a height STEP inside one\n  // pixel quad tilted the normal ~80° and that pixel caught the jade sky / water fill as a teal outline. Cap the\n  // bump tilt at ~30° — the smooth arrises / cushions (small per-pixel gradients) are untouched.\n  float gl = length(grad), gMax = abs(det) * 0.58;\n  grad *= gMax / max(gl, gMax);\n  normal = normalize(abs(det) * normal - grad);\n}\n#endif", ji = () => ({
	uMStoneCool: { value: new F(7306874) },
	uMStoneWarm: { value: new F(8748910) },
	uMStoneDark: { value: new F(5463639) },
	uMStoneSlate: { value: new F(6714223) },
	uMJoint: { value: new F(2760213) },
	uMMossDk: { value: new F(2771502) },
	uMMossLit: { value: new F(5470778) },
	uMRoot: { value: new F(4143665) },
	uMAlgae: { value: new F(2046502) },
	uMLichen: { value: new F(12171412) }
}), Mi = (e) => new F(e), Ni = "\nvarying vec3 vGWPos; varying vec3 vGWNrm;", Pi = "\n// x = F1, y = F2 - F1, z = cell hash\nvec3 gVoro(vec2 x) {\n  vec2 n = floor(x), f = fract(x);\n  float f1 = 8.0, f2 = 8.0, id = 0.0;\n  for (int j = -1; j <= 1; j++) for (int i = -1; i <= 1; i++) {\n    vec2 g = vec2(float(i), float(j));\n    vec2 o = eh22(n + g);\n    vec2 r = g + o - f;\n    float d = dot(r, r);\n    if (d < f1) { f2 = f1; f1 = d; id = eh21(n + g); } else if (d < f2) { f2 = d; }\n  }\n  return vec3(sqrt(f1), sqrt(f2) - sqrt(f1), id);\n}\n// grass clumps (p2r4 #1): xy = offset from the point to its clump centre, z = F2 - F1 (crevice), w = clump id\nvec4 gClump(vec2 x) {\n  vec2 n = floor(x), f = fract(x);\n  float f1 = 8.0, f2 = 8.0, id = 0.0; vec2 rr = vec2(0.0);\n  for (int j = -1; j <= 1; j++) for (int i = -1; i <= 1; i++) {\n    vec2 g = vec2(float(i), float(j));\n    vec2 r = g + eh22(n + g) * 0.85 + 0.075 - f;\n    float d = dot(r, r);\n    if (d < f1) { f2 = f1; f1 = d; id = eh21(n + g + 3.1); rr = r; } else if (d < f2) { f2 = d; }\n  }\n  return vec4(rr, sqrt(f2) - sqrt(f1), id);\n}";
function Fi(e) {
	e.vertexShader = e.vertexShader.replace("#include <common>", "#include <common>" + Ni).replace("#include <begin_vertex>", "#include <begin_vertex>\n  vGWPos = (modelMatrix * vec4(transformed, 1.0)).xyz; vGWNrm = normalize(mat3(modelMatrix) * objectNormal);"), e.fragmentShader = e.fragmentShader.replace("#include <common>", "#include <common>" + Ni + Ve + Pi);
}
var Ii = "\n{\n  float endF = smoothstep(0.3, 0.7, abs(vGWNrm.x)) * (1.0 - smoothstep(0.45, 0.75, abs(vGWNrm.y)));\n  if (endF > 0.001) {\n    const vec3 LW = vec3(0.2126, 0.7152, 0.0722);\n    vec3 alb = diffuseColor.rgb;\n    float la = max(dot(alb, LW), 1e-4);\n    float lo = dot(outgoingLight, LW);\n    vec3 relit = alb * uEndLight * uEndTint + totalEmissiveRadiance;\n    // keep only faces the key really lights (at grazing angles the cyan sheen alone can exceed the target)\n    float keep = smoothstep(0.8, 1.05, lo / (la * uEndLight)) * smoothstep(0.05, 0.3, dot(vGWNrm, uKeyW));\n    outgoingLight = mix(outgoingLight, mix(relit, outgoingLight, keep), endF);\n  }\n}", Li = "\n{\n  vec3 relitS = gMStone * uEndLight * uEndTint;\n  float lr = dot(relitS, vec3(0.2126, 0.7152, 0.0722));\n  // p2r5 #2 (critic p2r4: \"the joint between the top two courses is one ruler-straight dark band with a continuous\n  // lit strip under it across the whole chunk — reads as a pipe\"). Both chamfer facets of a course joint (the\n  // down-facing one of the course above, the up-facing ledge of the course below) now sit in ONE shadow family,\n  // the ledge no lighter than the groove, and the value of the whole joint is broken ALONG THE RUN: two-scale AO\n  // noise per joint row (0.14–0.42 of the face), a darker core at the V, deeper at chipped arrises (gMChip), and\n  // short worn stretches where the joint has closed up (stone value, never a continuous strip).\n  float jRow = floor(vGWPos.y / 1.72 + 0.5);\n  float ux = vGWPos.x + vGWPos.z * 0.7;\n  float aoR = evn(vec2(ux * 0.6 + jRow * 7.3, jRow * 3.1)) * 0.55 + evn(vec2(ux * 1.8 + jRow * 1.7, 5.0 + jRow)) * 0.3\n            + evn(vec2(ux * 5.2, 9.0 + jRow)) * 0.15;\n  aoR = smoothstep(0.3, 0.7, aoR);\n  float brk = max(smoothstep(0.58, 0.7, evn(vec2(ux * 1.25 + 11.0, jRow * 5.7))), gMBrk * 0.6) * (1.0 - gMChip);\n  float core = 1.0 - smoothstep(0.0, 0.1, abs(vGWPos.y - jRow * 1.72));\n  // (p2r3: 1.42/0.66 read as a rusty pink smear after the grade; a neutral-warm umber)\n  vec3 umb = lr * vec3(1.22, 1.0, 0.8) * mix(0.1, 0.5, aoR) * mix(1.0, 0.65, core) * (1.0 - gMChip * 0.5);\n  float dn = smoothstep(-0.03, -0.3, gMFacetW.y) * (1.0 - gMMoss);   // (p2r4: facet normal — only the chamfer, no smudge)\n  outgoingLight = mix(outgoingLight, mix(umb, relitS * 0.6, brk), dn);\n  // the ledge of a recessed course under a proud one sits in its shadow; keyed on the FACET normal (masonryJungle\n  // MASONRY_NORMAL): exactly the chamfer / ledge facets, no sliver. The walk top (vMTop < 0.3) is left alone.\n  float upF = smoothstep(0.12, 0.3, gMFacetW.y) * step(0.3, vMTop);\n  float upL = upF * (1.0 - gMMoss);\n  // moss / roots on a ledge sit in the overhang's shade too (lit by the sky alone they read as a pale green strip)\n  outgoingLight *= 1.0 - upF * gMMoss * 0.45;\n  // p2r4: real ledges collect grit, leaf mould and moss (umber grit / dark moss, the odd bare chip) — p2r5: in the\n  // same shadow family as the groove above (it was ~0.5–0.6 of the face: the \"lit strip\" under the dark band)\n  float gN = evn(vec2(vGWPos.x * 1.9 + vGWPos.z * 0.7, vGWPos.y * 1.3 + 5.0));\n  float gF = evn(vec2(vGWPos.x * 7.0, vGWPos.y * 3.0 + vGWPos.z * 5.0));\n  vec3 grit = lr * mix(vec3(0.52, 0.41, 0.26), vec3(0.3, 0.42, 0.18), smoothstep(0.5, 0.7, gN)) * (0.75 + 0.5 * gF);\n  grit *= mix(0.14, 0.72, aoR) * mix(1.0, 0.7, core) * (1.0 - gMChip * 0.6);\n  // where the joint has closed up (brk) both facets turn to worn stone together: the dark line is interrupted\n  grit = mix(grit, relitS * 0.46 * (0.85 + 0.3 * gF), brk * 0.75);\n  // moss tufts squatting on the ledge (ragged, dark, with a lit crown) — they cross the ledge, breaking the strip\n  {\n    float ti = floor(ux / 0.75);\n    float th = eh21(vec2(ti, jRow * 2.7 + 4.0));\n    float tc = (ti + 0.25 + 0.5 * eh21(vec2(ti + 3.0, jRow))) * 0.75;\n    float tw = 0.1 + 0.22 * fract(th * 9.1);\n    float td = abs(ux - tc) / tw + (evn(vec2(ux * 13.0, vGWPos.z * 13.0 + vGWPos.y * 9.0)) - 0.5) * 0.7;\n    float tAA = min(fwidth(td), 0.5);\n    float tuft = (1.0 - smoothstep(1.0 - tAA, 1.0 + tAA, td)) * step(th, 0.5);\n    vec3 tcol = lr * vec3(0.22, 0.34, 0.16) * (0.7 + 0.6 * (1.0 - smoothstep(0.0, 1.0, td)));\n    grit = mix(grit, tcol, tuft * 0.9);\n  }\n  outgoingLight = mix(outgoingLight, grit, upL * 0.95);\n}", Ri = "\n{\n  const vec3 LWf = vec3(0.2126, 0.7152, 0.0722);\n  vec3 ind = reflectedLight.indirectDiffuse;\n  vec3 alb = max(diffuseColor.rgb, vec3(1e-4));\n  vec3 indA = alb * (dot(ind, LWf) / max(dot(alb, LWf), 1e-4));\n  float face = 1.0 - smoothstep(0.5, 0.8, vGWNrm.y);\n  float occ = mix(0.5, 1.0, smoothstep(0.15, 0.6, gMH));\n  vec3 ind2 = mix(ind, indA, 0.35) * occ;\n  outgoingLight += (ind2 - ind) * face;\n}", zi = {
	low: 2,
	med: 3,
	high: 4
}, Bi = null;
function Vi(e = {}) {
	let t = JSON.stringify(e);
	if (Bi && Bi.key === t) return Bi.mats;
	let n = e.waterY ?? -3.2, r = e.zBack ?? -2.3, i = e.zFront ?? 1.4, a = U({
		vertexColors: !0,
		rim: .55,
		sheen: .14,
		spec: 0
	}), o = {
		uTime: Fe.uTime,
		uGDeep: { value: Mi(2518832) },
		uGMid: { value: Mi(5021502) },
		uGLit: { value: Mi(10143318) },
		uGMoss: { value: Mi(2787938) },
		uGBack: { value: Mi(1331263) },
		uGSkirt: { value: Mi(2783804) },
		uGFlower: { value: Mi(z.flowerWhite) },
		uGFlower2: { value: Mi(z.flowerYellow) },
		uPMossDk: { value: Mi(2637606) },
		uPMossLit: { value: Mi(5597498) },
		uGOlive: { value: Mi(5003822) },
		uGLitter: { value: Mi(5785136) },
		uGLitter2: { value: Mi(8745032) },
		uGSoil: { value: Mi(4339242) },
		uZBack: { value: r },
		uZFront: { value: i },
		uSparkle: { value: e.sparkle ?? 1 },
		uDapple: { value: e.dapple ?? 1 },
		uGSat: { value: e.grassSat ?? .75 },
		uEndLight: { value: (e.endLight ?? .72) * .9 },
		uEndTint: { value: new B(1.12, .99, .72) },
		uKeyW: { value: (e.sunDir ?? We).clone().normalize() }
	}, s = a.onBeforeCompile;
	a.onBeforeCompile = (t) => {
		s(t), Object.assign(t.uniforms, o), Fi(t), t.vertexShader = t.vertexShader.replace("#include <common>", "#include <common>\nattribute float topDist; varying float vGPad;").replace("#include <begin_vertex>", "#include <begin_vertex>\n  vGPad = topDist;"), t.fragmentShader = t.fragmentShader.replace("#include <common>", "#include <common>\nvarying float vGPad;").replace("#include <normal_fragment_maps>", "#include <normal_fragment_maps>\nif (vGPad < -0.5 && vGWNrm.y > 0.5) normal = normalize(mix(normal, normalize((viewMatrix * vec4(0.0, 1.0, 0.0, 0.0)).xyz), 0.8));"), He(t, zi[e.tier ?? "high"] ?? 4), t.fragmentShader = t.fragmentShader.replace("#include <common>", "#include <common>\nuniform float uTime, uZBack, uZFront, uSparkle, uDapple, uGSat, uEndLight;\nuniform vec3 uEndTint, uKeyW;\nuniform vec3 uGDeep, uGMid, uGLit, uGMoss, uGBack, uGSkirt, uGFlower, uGFlower2, uGOlive, uGLitter, uGLitter2, uGSoil;\nuniform vec3 uPMossDk, uPMossLit;\nfloat lipD0(float z) { return smoothstep(uZFront - 0.5, uZFront + 0.1, z); }").replace("#include <color_fragment>", "#include <color_fragment>\nfloat gUp = smoothstep(0.45, 0.85, vGWNrm.y);\nfloat gSpark = 0.0;\n{\n  vec2 q = vGWPos.xz * vec2(1.0, 0.55);            // stretched in z: survives the grazing view\n  // ---- top: mounded moss/turf height field, bump-lit from the key light (upper-left-front)\n#ifdef GROUND_LITE\n  vec2 w = vec2(evn(q * 0.7 + 5.2), evn(q * 0.7 + 1.7)) - 0.5;\n#else\n  vec2 w = vec2(efbm3(q * 0.7 + 5.2), efbm3(q * 0.7 + 1.7)) - 0.5;\n#endif\n  // p2r4 #1 (critic p2r3: \"felt\" — the fbm height field and every patch noise were ~2-9x longer in x than in z\n  // on screen, because the gameplay camera sees the strip at ~20° (z is foreshortened ≈0.33x): horizontal smears).\n  // Now everything lives in a space that is ~isotropic on screen (z scaled by 0.38): soft turf mounds bump-lit from\n  // the key side, and CELLULAR CLUMPS whose blades each run in the clump's OWN direction (rotated per cell) with a\n  // small tint jitter, so no streak direction dominates. (Lit domes per cell read as reptile scales — rejected.)\n  vec2 iq = vec2(vGWPos.x, vGWPos.z * 0.38);                       // ~isotropic on screen\n  // soft turf mounds (height field in the isotropic space), bump-lit from the key side\n  vec2 hq = iq * 2.3 + w * 1.4;\n  float h0 = efbm3(hq);\n#ifdef GROUND_LITE\n  float bump = 0.5;\n#else\n  vec2 grad = vec2(efbm3(hq + vec2(0.07, 0.0)) - h0, efbm3(hq + vec2(0.0, 0.07)) - h0) / 0.07;\n  float bump = clamp(0.5 + dot(grad, vec2(0.62, -0.5)) * 0.8, 0.0, 1.0);\n#endif\n  float crown = smoothstep(0.4, 0.7, h0);\n  // clumps: each cell has its own blade direction (and a small tint jitter); a dark gap only here and there\n  vec2 cq = iq * 6.2 + w * 2.2;\n  vec4 ck = gClump(cq);\n  float crevice = 1.0 - smoothstep(0.2, 0.42, h0);\n  float ca = ck.w * 6.2832;\n  vec2 bq = mat2(cos(ca), -sin(ca), sin(ca), cos(ca)) * (cq + ck.w * 13.0);\n  vec2 fq = bq * vec2(4.6, 0.6);\n  // blade strokes faded to their mean where they would alias (fwidth also spikes on the cell seams)\n  float fAA = 1.0 - smoothstep(0.35, 0.8, max(fwidth(fq.x), fwidth(fq.y)));\n  float fine = mix(0.5, evn(fq), fAA);\n  float fine2 = evn(iq * 3.4 + 7.0 + ck.w * 5.0);\n  float mottle = efbm3(vec2(vGWPos.x, vGWPos.z * 0.38) * 0.34 + 3.1);\n  vec3 top = mix(uGDeep, uGMid, clamp(crown * 0.4 + bump * 0.55 + fine2 * 0.1 + (ck.w - 0.5) * 0.36 - 0.05, 0.0, 1.0));\n  top = mix(top, uGMoss, smoothstep(0.5, 0.72, mottle) * 0.55);\n  top = mix(top, uGLit, bump * crown * smoothstep(0.3, 0.85, fine) * (0.45 + 0.4 * smoothstep(0.42, 0.25, mottle)));\n  top *= 1.0 - crevice * 0.3;\n  top *= 0.8 + fine * 0.4;\n  top = mix(top, uGLit * 0.9, smoothstep(0.66, 0.84, fine) * smoothstep(0.35, 0.8, ck.w) * (0.3 + 0.5 * bump) * fAA);   // lit blade tips\n  // pass2 r1 #3 — value structure so the cap reads as a surface, not a flat lime sheet:\n  // back edge darker + cooler (volume), broad warm SUNLIT PATCHES (static, large), and a darkening toward the\n  // front lip where the turf rolls over the edge\n  float back = smoothstep(uZBack + 1.9, uZBack - 0.1, vGWPos.z);\n  top = mix(top, uGBack, back * 0.45);\n  float sunP = smoothstep(0.5, 0.7, efbm3(vec2(vGWPos.x * 0.16 + 1.3, vGWPos.z * 0.12 + 7.0)));\n  top *= mix(vec3(0.9, 0.92, 0.95), vec3(1.16, 1.12, 0.92), sunP);\n  // p2r4 #1: darker TRODDEN / SOIL patches (bare umber earth with the clump crowns still poking through) — the plate\n  // gets a second, non-green material; none on the lip (it rolls over the edge as turf)\n#ifdef GROUND_LITE\n  float soilN = evn(vec2(vGWPos.x * 0.37 + 3.3, vGWPos.z * 0.2 + 8.2));\n#else\n  float soilN = efbm3(vec2(vGWPos.x * 0.37 + 3.3, vGWPos.z * 0.2 + 8.2));\n#endif\n  float soil = smoothstep(0.6, 0.74, soilN + (fine2 - 0.5) * 0.14) * (1.0 - lipD0(vGWPos.z)) * (1.0 - crown * 0.55);\n  top = mix(top, uGSoil * (0.78 + fine * 0.3 + bump * 0.2), soil * 0.8);\n  // p2r3 (critic p2r2 B#4: \"flat saturated plate\"): broad olive / dry-moss patches that break the single green,\n  // and sparse fallen-leaf litter (warm ochre-brown flecks, rotated ellipses, AA'd by their screen footprint) — the\n  // jungle floor reads as a surface with stuff lying on it, and the hue range widens without raising the value\n#ifdef GROUND_LITE\n  float oliveP = smoothstep(0.46, 0.7, evn(vec2(vGWPos.x * 0.31 + 9.1, vGWPos.z * 0.14 + 2.4)));\n#else\n  float oliveP = smoothstep(0.46, 0.7, efbm3(vec2(vGWPos.x * 0.31 + 9.1, vGWPos.z * 0.14 + 2.4)));\n#endif\n  top = mix(top, mix(uGOlive, top, 0.25) * (0.84 + fine * 0.24), oliveP * 0.85 * (1.0 - 0.5 * smoothstep(-0.2, 0.5, vGWPos.z)));\n  float drift = smoothstep(0.45, 0.75, evn(vec2(vGWPos.x * 0.45 + 2.2, vGWPos.z * 0.9 + 5.5)));   // litter gathers in drifts\n  {\n    vec2 lc = vec2(vGWPos.x * 2.3, vGWPos.z * 1.4);\n    vec2 lci = floor(lc);\n    float lhs = eh21(lci + 63.0);\n    vec2 lo = fract(lc) - 0.5 - 0.5 * (eh22(lci + 5.0) - 0.5);\n    float la = lhs * 37.0;\n    lo = mat2(cos(la), -sin(la), sin(la), cos(la)) * (lo / vec2(2.3, 1.4));\n    float ld = length(lo * vec2(1.0, 2.1)) - 0.17 * (0.55 + 0.9 * fract(lhs * 13.0));\n    float lAA = max(fwidth(ld), 1e-4);\n    float leafM = (1.0 - smoothstep(-lAA, lAA, ld)) * step(0.9 - drift * 0.32, lhs) * (1.0 - back * 0.8) * (1.0 - lipD0(vGWPos.z));\n    vec3 lcol = mix(uGLitter, uGLitter2, fract(lhs * 7.3)) * (0.8 + 0.35 * smoothstep(-0.1, 0.1, lo.x + lo.y));\n    top = mix(top, lcol, leafM * 0.7);\n  }\n  // p2r4 #1: only the FRONT THIRD (hero lane → lip) is the bright plate; the back two thirds recede cooler, greyer\n  // and a touch darker (aerial perspective across the 3.7-unit strip reads as depth, and the hero's lane pops)\n  float recede = smoothstep(0.1, -1.7, vGWPos.z);\n  float lT = dot(top, vec3(0.2126, 0.7152, 0.0722));\n  top = mix(top, mix(vec3(lT), top, 0.5) * vec3(0.88, 0.97, 1.05) * 0.86, recede * 0.85);\n  float lipD = smoothstep(uZFront - 1.1, uZFront + 0.16, vGWPos.z);\n  top *= 1.0 - lipD * lipD * 0.26;\n  // tiny clover / flower specks\n  vec2 fc = q * vec2(3.0, 1.6);\n  vec2 fi = floor(fc);\n  float fh = eh21(fi + 41.0);\n  float fd = length((fract(fc) - 0.25 - 0.5 * eh22(fi + 9.0)) * vec2(1.0, 1.8));\n  float fl = step(0.93, fh) * (1.0 - smoothstep(0.05, 0.085, fd)) * (1.0 - back);\n  top = mix(top, mix(uGFlower, uGFlower2, step(0.97, fh)), fl * 0.9);\n  // wet-leaf sparkle: sparse twinkling glints\n  vec2 sc = q * vec2(5.0, 2.6);\n  vec2 si = floor(sc);\n  float sh1 = eh21(si + 17.0);\n  float sd = length((fract(sc) - 0.5 - 0.35 * (eh22(si) - 0.5)) * vec2(1.0, 1.9));\n  float tw = pow(max(0.0, sin(uTime * (1.2 + sh1 * 2.3) + sh1 * 50.0)), 16.0);\n  gSpark = step(0.86, sh1) * (1.0 - smoothstep(0.0, 0.08, sd)) * tw * uSparkle * (1.0 - back * 0.7);\n\n  // ---- skirt: hanging moss strands, deepening downward (vertex colour carries the vertical ramp)\n  float u = vGWPos.x + vGWPos.z;\n  // strand noise faded where it would alias (grazing end skirts: pass2 r1 #5)\n  float sAA = 1.0 - smoothstep(0.3, 0.7, fwidth(u * 19.0));\n  float strands = evn(vec2(u * 7.0, vGWPos.y * 0.9)) * 0.6 + mix(0.5, evn(vec2(u * 19.0, vGWPos.y * 2.0)), sAA) * 0.4;\n  float vramp = clamp(dot(diffuseColor.rgb, vec3(0.3, 0.59, 0.11)) * 2.2, 0.0, 1.0);\n  vec3 skirt = mix(uGSkirt * 0.55, uGSkirt * 1.15, vramp);\n  skirt *= 0.62 + strands * 0.7;\n  // sunlit moss lip right under the cap edge, dark gaps between strands lower down\n  float lip = smoothstep(0.5, 0.78, vramp);\n  skirt = mix(skirt, uGMid * 1.1, lip * 0.35 * strands);\n  skirt = mix(skirt, uGMoss, smoothstep(0.6, 0.8, evn(vec2(u * 2.0, vGWPos.y * 1.5 + 4.0))) * 0.35);\n\n  // dark AO line where the cap slab meets the hanging fringe (terrain tops are integer y, so the depth below the\n  // cap is fract(-y)): the slab's underside bevel and the root of the fringe sit in the turf's own shadow\n  float dyC = fract(-vGWPos.y);\n  float aoN = evn(vec2(u * 3.3, 2.0));\n  float capAO = smoothstep(0.15, 0.24, dyC) * (1.0 - smoothstep(0.3 + aoN * 0.08, 0.42 + aoN * 0.12, dyC));\n  capAO = max(capAO, (1.0 - smoothstep(-0.55, -0.1, vGWNrm.y)) * 0.8);               // down-facing bevel\n  capAO *= (1.0 - gUp) * step(vramp, 0.9);\n  skirt *= 1.0 - capAO * 0.55;\n  // the slab's front band (just under the rounded edge): darker turf edge, not a bright stripe\n  float band = smoothstep(0.06, 0.12, dyC) * (1.0 - smoothstep(0.16, 0.22, dyC));\n  skirt = mix(skirt, top * 0.62, band * (1.0 - gUp) * 0.6);\n  vec3 g = mix(skirt, top, gUp);\n  // overall saturation of the cap (neon lime → living moss green)\n  // (p2r4 #1) the front third (hero lane → lip) keeps more colour and a touch more light; the back recedes greyer\n  float frontT = smoothstep(-0.2, 0.5, vGWPos.z) * gUp;\n  g = mix(vec3(dot(g, vec3(0.2126, 0.7152, 0.0722))), g, uGSat * mix(0.9, 1.2, frontT));\n  g *= 1.0 + frontT * 0.16;\n  // dappled canopy light (drifts slowly; only on the top surface)\n  float dap = efbm3(vec2(vGWPos.x * 0.21 + uTime * 0.035, vGWPos.z * 0.09 - uTime * 0.02));   // (p2r4: ~round on screen)\n  float dapK = mix(0.84, 1.12, smoothstep(0.38, 0.62, dap));\n  g *= mix(1.0, dapK, gUp * uDapple);\n  // pass 3 B#1 (critic p2r5: \"capless-top moss pads = lime slime — saturated, glossy lime puddles with a hard drip,\n  // the most saturated green on the stair, fighting the coins\"). terrain.js marks the pad with topDist ≤ -1 (-1 at its\n  // edge / skirt → -2 at the centre). The pad drops the turf look (lit lime blades, sparkle) for the curtains' matte\n  // OLIVE moss ramp, ~0.7 of the cap's value: small cushion clumps (lit crowns, dark crevices), dry olive patches, a\n  // ragged margin of leaf litter and grit where it thins out over the stone, and a dark damp roll-over on its skirt.\n  if (vGPad < -0.5) {\n    float pE = clamp(-vGPad - 1.0, 0.0, 1.0);\n    vec2 pq = vec2(vGWPos.x, vGWPos.z * 0.62);\n    vec3 pv = gVoro(pq * 6.5 + w * 1.2);\n    float pn = evn(pq * 1.9 + 11.0) * 0.65 + evn(pq * 5.3 + 2.0) * 0.35;\n    float crownP = (1.0 - smoothstep(0.08, 0.6, pv.x)) * 0.45 + smoothstep(0.35, 0.8, evn(pq * 9.0 + w * 3.0)) * 0.55;\n    vec3 pm = mix(uPMossDk, uPMossLit, clamp(0.18 + crownP * 0.5 + (pv.z - 0.5) * 0.35, 0.0, 1.0));\n    pm = mix(pm, pm * vec3(1.12, 1.03, 0.66), smoothstep(0.5, 0.72, pn) * 0.7);          // dry olive / golden patches\n    pm *= 1.0 - (1.0 - smoothstep(0.02, 0.12, pv.y)) * 0.16 * (0.5 + evn(pq * 3.0));   // soft crevices between cushions\n    // ragged margin: leaf litter / grit flecks where the pad thins out over the stone (plus a few inside it)\n    float mar = 1.0 - smoothstep(0.08, 0.34, pE + (evn(pq * 8.0 + 4.0) - 0.5) * 0.24);\n    float fleck = smoothstep(0.5, 0.64, evn(pq * 13.0 + 7.0) * 0.7 + evn(pq * 31.0) * 0.3);\n    vec3 lit2 = mix(uGLitter, uGSoil, evn(pq * 4.1 + 1.0)) * (0.72 + 0.4 * evn(pq * 27.0 + 9.0));\n    pm = mix(pm, lit2, fleck * mix(0.22, 0.85, mar));\n    // skirt / roll-over: dark, damp moss\n    float sk = 1.0 - smoothstep(0.45, 0.85, vGWNrm.y);\n    pm = mix(pm, uPMossDk * (0.5 + 0.2 * pn), sk * 0.85);\n    g = pm * mix(1.0, dapK, uDapple * (1.0 - sk));\n    gSpark = 0.0;\n  }\n  diffuseColor.rgb = g;\n}").replace("#include <emissivemap_fragment>", "#include <emissivemap_fragment>\ntotalEmissiveRadiance += vec3(1.0, 0.96, 0.82) * gSpark * 0.9;").replace("#include <opaque_fragment>", Ii + "\n#include <opaque_fragment>");
	}, e.tier === "low" && (a.defines = { GROUND_LITE: 1 }), a.customProgramCacheKey = () => `env-grass-v7-${e.tier ?? "high"}`;
	let c = U({
		vertexColors: !0,
		rim: .28,
		sheen: .1
	}), l = {
		uTime: Fe.uTime,
		uWaterY: { value: n },
		uCaustic: { value: Mi(14221296) },
		uDapple: { value: e.dapple ?? 1 },
		uEndLight: { value: e.endLight ?? .72 },
		uEndTint: { value: new B(1.15, .985, .68) },
		uKeyW: { value: (e.sunDir ?? We).clone().normalize() },
		...ji()
	};
	c.userData.masonryUniforms = l;
	let u = c.onBeforeCompile;
	c.onBeforeCompile = (t) => {
		u(t), Object.assign(t.uniforms, l), Fi(t), He(t, zi[e.tier ?? "high"] ?? 4), t.vertexShader = t.vertexShader.replace("#include <common>", "#include <common>" + Di + "\nattribute float topDist; attribute float mossK;").replace("#include <begin_vertex>", "#include <begin_vertex>\n  vMWPos = (modelMatrix * vec4(transformed, 1.0)).xyz; vMWNrm = normalize(mat3(modelMatrix) * objectNormal);\n  vMTop = topDist; vMMoss = mossK;"), t.fragmentShader = t.fragmentShader.replace("#include <common>", "#include <common>\nuniform float uTime, uDapple, uEndLight; uniform vec3 uCaustic, uEndTint, uKeyW;" + Di).replace("void main() {", Oi + "\nvoid main() {").replace("#include <color_fragment>", "#include <color_fragment>\n" + ki).replace("#include <normal_fragment_maps>", "#include <normal_fragment_maps>\n" + Ai).replace("#include <alphamap_fragment>", "#include <alphamap_fragment>\nfloat rCaus = 0.0;\n{\n  float hw = vGWPos.y - uWaterY;\n  // caustic light bouncing off the water onto the stone\n  vec2 cp = vec2(vGWPos.x + vGWPos.z, hw * 2.2) * 1.6;\n  cp += 0.3 * vec2(sin(cp.y * 1.3 + uTime * 1.1), cos(cp.x * 1.1 - uTime * 0.9));\n  vec3 cv = gVoro(cp + vec2(uTime * 0.25, -uTime * 0.12));\n  float line = 1.0 - smoothstep(0.02, 0.12, cv.y);\n  rCaus = line * (1.0 - smoothstep(0.1, 1.1, hw)) * step(0.0, hw) * (1.0 - smoothstep(0.5, 0.9, vGWNrm.y));\n  float dap = efbm3(vec2(vGWPos.x * 0.21 + uTime * 0.035, vGWPos.y * 0.3 - uTime * 0.02));\n  diffuseColor.rgb *= mix(1.0, mix(0.88, 1.1, smoothstep(0.38, 0.62, dap)), uDapple);\n}").replace("#include <emissivemap_fragment>", "#include <emissivemap_fragment>\ntotalEmissiveRadiance += uCaustic * rCaus * 0.12;").replace("#include <opaque_fragment>", Ri + Ii + Li + "\n#include <opaque_fragment>");
	}, e.tier === "low" && (c.defines = { GROUND_LITE: 1 }), c.customProgramCacheKey = () => `env-rock-v10-${e.tier ?? "high"}`;
	let d = {
		rock: c,
		grass: a
	};
	return Bi = {
		key: t,
		mats: d
	}, d;
}
function Hi(e, t = Vi()) {
	let n = ft();
	return e.traverse((e) => {
		e.isMesh && (e.material === n.grass ? e.material = t.grass : e.material === n.rock && (e.material = t.rock));
	}), t;
}
//#endregion
//#region .research/plataformgame/src/render/env/sanctum.js
var Ui = {
	wallZ: -18,
	hemi: .5,
	sun: .46,
	sunColor: 12905179,
	hemiSky: 5214079,
	hemiGround: 928292,
	fog: 401179,
	fogNear: 22,
	fogFar: 78,
	stone: 2046517,
	mortar: 331019,
	vein: 3080116,
	veinCore: 14286833,
	caustic: 11075554,
	tint: [
		.8,
		.92,
		.88
	],
	mossTint: [
		.52,
		.72,
		.64
	],
	lamp: 5636036,
	lampCore: 15400950,
	glow: 3006624,
	shaft: 13172712,
	water: {
		uDeep: 138519,
		uMid: 408108,
		uShallow: 873792,
		uReflCanopy: 337951,
		uReflMist: 1724225,
		uFoam: 3116143,
		uSunGlow: 0,
		uSunCore: 0,
		uWarmSky: 667173,
		uMistCool: 997937,
		uMistWarm: 798246
	}
}, Wi = {
	uFlare: { value: 0 },
	uFlareX: { value: 0 }
}, Gi = () => () => !0, Ki = "\nvec2 sjH2(vec2 p){ p = vec2(dot(p, vec2(127.1, 311.7)), dot(p, vec2(269.5, 183.3))); return fract(sin(p) * 43758.5453); }\nfloat sjH1(vec2 p){ return fract(sin(dot(p, vec2(41.3, 289.1))) * 17853.3); }\n// x = F2 - F1 (distance to the nearest cell edge), y = edge id hash\nvec2 sjCells(vec2 x){\n  vec2 n = floor(x), f = fract(x);\n  float f1 = 8.0, f2 = 8.0; vec2 i1 = vec2(0.0), i2 = vec2(0.0);\n  for (int j = -1; j <= 1; j++) for (int i = -1; i <= 1; i++) {\n    vec2 g = vec2(float(i), float(j)), o = sjH2(n + g), r = g + o - f;\n    float d = dot(r, r);\n    if (d < f1) { f2 = f1; i2 = i1; f1 = d; i1 = n + g; } else if (d < f2) { f2 = d; i2 = n + g; }\n  }\n  return vec2(sqrt(f2) - sqrt(f1), sjH1(i1 + i2 * 1.37));\n}\n// vein intensity at world p, time t, flare k from x0; rate = the share of edges that glow\nfloat sjVein(vec2 p, float t, float k, float x0, float rate){\n  vec2 q = p * vec2(0.3, 0.38);\n  q += 0.3 * vec2(sin(q.y * 1.9 + 1.3), cos(q.x * 1.4 + 0.4));\n  vec2 c = sjCells(q);\n  float on = step(1.0 - rate, c.y);\n  float w = 0.018 + 0.016 * fract(c.y * 7.0);\n  float aa = max(fwidth(c.x), 1e-4);\n  float line = 1.0 - smoothstep(w - aa, w + aa * 1.5, c.x);\n  float halo = (1.0 - smoothstep(w, w * 3.0 + aa * 2.0, c.x)) * 0.18;\n  // light travelling along the network (slow), and the flare's front running outward from x0\n  float travel = 0.45 + 0.55 * pow(0.5 + 0.5 * sin(p.x * 0.3 + p.y * 0.2 - t * 0.8 + c.y * 6.28), 3.0);\n  float front = k * (0.4 + 1.2 * exp(-abs(abs(p.x - x0) - k * 30.0) * 0.3));\n  return on * (line + halo) * (travel + front);\n}\n// glowing seams: the ashlar's mortar joints lit from inside in slow patches (the jade answering the pool's light)\nfloat sjSeam(float jointD, vec2 p, float t, float k){\n  float pk = smoothstep(0.62, 0.8, sjH1(floor(p / vec2(7.0, 4.0))) * 0.7 + 0.3 * sin(p.x * 0.13 + p.y * 0.17 - t * 0.35));\n  float aa = max(fwidth(jointD), 1e-4);\n  return pk * (1.0 - smoothstep(0.02, 0.05 + aa, jointD)) * (0.7 + 0.8 * k);\n}\n// the pool's caustics: two drifting cellular layers, their bright seams\nfloat sjCaustic(vec2 p, float t){\n  vec2 a = sjCells(p * 0.55 + vec2(t * 0.11, -t * 0.07));\n  vec2 b = sjCells(p * 0.8 + vec2(-t * 0.09, t * 0.05) + 3.1);\n  return pow(1.0 - smoothstep(0.0, 0.16, a.x), 2.0) * 0.6 + pow(1.0 - smoothstep(0.0, 0.14, b.x), 2.0) * 0.4;\n}";
function qi(e, t, n) {
	let r = e.map.w + 12, i = t - .5, a = new f(r - -12, 70 - i, 1, 1);
	a.translate((-12 + r) / 2, (i + 70) / 2, Ui.wallZ);
	let s = new o({
		uniforms: {
			uTime: Fe.uTime,
			uFlare: Wi.uFlare,
			uFlareX: Wi.uFlareX,
			uStone: { value: new F(Ui.stone) },
			uMortar: { value: new F(Ui.mortar) },
			uVein: { value: new F(Ui.vein) },
			uVeinCore: { value: new F(Ui.veinCore) },
			uCaustic: { value: new F(Ui.caustic) },
			uWaterY: { value: t }
		},
		defines: n === "low" ? { SANCT_LITE: 1 } : {},
		vertexShader: "varying vec3 vW;\n      void main(){ vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; gl_Position = projectionMatrix * viewMatrix * w; }",
		fragmentShader: `uniform float uTime, uFlare, uFlareX, uWaterY; uniform vec3 uStone, uMortar, uVein, uVeinCore, uCaustic; varying vec3 vW;
      ${Ki}
      void main(){
        vec2 p = vW.xy;
        float y = p.y - uWaterY;
        // coursed ashlar: courses 1.3 high, blocks 2.8 long, running bond
        float row = floor(p.y / 1.3);
        vec2 b = vec2((p.x + mod(row, 2.0) * 1.4) / 2.8, p.y / 1.3);
        vec2 cell = floor(b), f = fract(b);
        float d = min(min(f.x, 1.0 - f.x) * 2.8, min(f.y, 1.0 - f.y) * 1.3);
        float n = sjH1(cell);
        vec3 c = uStone * (0.5 + 0.5 * n * n);
        c *= 0.8 + 0.3 * sjH1(floor(p / vec2(9.0, 5.0)));      // patches of darker, wetter stone
        c *= 0.9 + 0.12 * smoothstep(0.0, 0.5, f.y);           // each course a little lighter at its top
        c = mix(uMortar, c, smoothstep(0.03, 0.09, d));
        // piers every 14 tiles and a deep arched niche between each pair, a jade glow breathing at its back
        float px = mod(p.x + 3.0, 14.0);
        c *= 1.0 + 0.14 * (1.0 - smoothstep(0.9, 1.3, abs(px - 1.2)));
        vec2 q = vec2(px - 8.0, y - 6.0);
        float niche = step(abs(q.x), 1.8) * step(0.0, q.y) * step(q.y, 5.5) + step(length(vec2(q.x, q.y - 5.5)), 1.8) * step(5.5, q.y);
        niche = clamp(niche, 0.0, 1.0);
        float nGlow = niche * (0.3 + 0.2 * sin(uTime * 0.6 + floor((p.x + 3.0) / 14.0) * 2.1)) * (1.0 - smoothstep(0.0, 5.0, abs(q.y - 1.5)));
        c = mix(c, uMortar * 0.5, niche * 0.85);
        // light falls off down into the abyss; the upper courses catch the pool's light
        float lit = mix(0.12, 0.8, smoothstep(0.0, 16.0, y)) * mix(1.0, 0.55, smoothstep(26.0, 44.0, y));
        c *= lit;
        float t = uTime;
        vec3 e = uVein * nGlow * 0.3;
        e += uVein * sjSeam(d, p, t, uFlare) * 0.38 * mix(0.4, 1.0, lit) * (1.0 - niche);
        float v = sjVein(p, t, uFlare, uFlareX, 0.08);
        e += mix(uVein, uVeinCore, clamp(v - 1.0, 0.0, 1.0)) * v * (0.4 + 0.6 * uFlare) * mix(0.4, 1.0, lit) * (1.0 - niche);
#ifndef SANCT_LITE
        float cs = sjCaustic(p, t) * smoothstep(6.0, 20.0, y) * (0.4 + 0.6 * sjH1(floor(p / 11.0)));
        e += uCaustic * cs * 0.07 * (1.0 - niche);
#endif
        // a jade sheen over the water: the pool's glow reflected at the wall's foot
        e += uVein * 0.06 * (1.0 - smoothstep(0.0, 3.0, y));
        gl_FragColor = vec4(c + e, 1.0);
        #include <colorspace_fragment>
      }`,
		fog: !1
	}), c = new V(a, s);
	return c.name = "env-sanctum-wall", c.matrixAutoUpdate = !1, c.renderOrder = -1, c;
}
function Ji(e, t) {
	let n = {
		uSjTint: { value: new B(...Ui.tint) },
		uSjMoss: { value: new B(...Ui.mossTint) },
		uSjVein: { value: new F(Ui.vein) },
		uSjCore: { value: new F(Ui.veinCore) },
		uSjCaus: { value: new F(Ui.caustic) },
		uFlare: Wi.uFlare,
		uFlareX: Wi.uFlareX
	}, r = (e, t, r) => {
		let i = new x({
			vertexColors: !0,
			gradientMap: e.gradientMap
		});
		return i.userData = { ...e.userData }, e.defines && (i.defines = { ...e.defines }), i.onBeforeCompile = (t) => {
			e.onBeforeCompile(t), Object.assign(t.uniforms, n), t.fragmentShader = t.fragmentShader.replace("#include <common>", `#include <common>
uniform vec3 uSjTint, uSjMoss, uSjVein, uSjCore, uSjCaus; uniform float uFlare, uFlareX;
${Ki}`).replace("#include <emissivemap_fragment>", r + "\n#include <emissivemap_fragment>");
		}, i.customProgramCacheKey = () => `${e.customProgramCacheKey()}-sanctum-${t}`, i;
	};
	return {
		rock: r(e.rock, "rock", "\n{\n  // a cooler stone; a rare jade vein on the faces (never on the tops you stand on) and the pool's light on it\n  diffuseColor.rgb *= uSjTint;\n  vec2 sp = vec2(vGWPos.x + vGWPos.z * 0.37, vGWPos.y);\n  float top = smoothstep(0.7, 0.9, vGWNrm.y);\n  float v = sjVein(sp * 1.4, uTime, uFlare, uFlareX, 0.06) * (1.0 - top);\n  totalEmissiveRadiance += mix(uSjVein, uSjCore, clamp(v - 1.0, 0.0, 1.0)) * v * (0.28 + 0.6 * uFlare);\n#ifndef GROUND_LITE\n  totalEmissiveRadiance += uSjCaus * sjCaustic(vec2(vGWPos.x, vGWPos.y * 1.6 + vGWPos.z), uTime) * 0.035 * (0.4 + 0.6 * top);\n#endif\n}"),
		grass: r(e.grass, "moss", "\n{\n  diffuseColor.rgb *= uSjMoss;\n#ifndef GROUND_LITE\n  totalEmissiveRadiance += uSjCaus * sjCaustic(vGWPos.xz * vec2(1.0, 2.2), uTime) * 0.045;\n#endif\n}")
	};
}
function Yi(e, t) {
	let n = new w();
	if (n.name = "env-jade-lamps", !e.length) return n;
	let r = new f(1, 1);
	r.translate(0, .5, 0);
	let i = new Float32Array(e.length), a = new o({
		uniforms: {
			uTime: Fe.uTime,
			uFlare: Wi.uFlare,
			uLamp: { value: new F(Ui.lamp) },
			uCore: { value: new F(Ui.lampCore) }
		},
		vertexShader: "attribute float seed; varying vec2 vUv; varying float vSeed;\n      void main(){ vUv = uv; vSeed = seed; gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position, 1.0); }",
		fragmentShader: "uniform float uTime, uFlare; uniform vec3 uLamp, uCore; varying vec2 vUv; varying float vSeed;\n      void main(){\n        // card space: x -0.5..0.5 (1 tile), y 0..1 (2.7 tiles): a carved post to 0.56, a bowl 0.54-0.64, the crystal flame above\n        vec2 p = vec2(vUv.x - 0.5, vUv.y);\n        vec3 stone = vec3(0.07, 0.11, 0.1);\n        float post = step(abs(p.x), 0.07 - p.y * 0.03) * step(p.y, 0.56) + step(abs(p.x), 0.14) * step(p.y, 0.04) + step(abs(p.x), 0.1) * step(0.5, p.y) * step(p.y, 0.53);\n        float bowl = step(0.54, p.y) * step(p.y, 0.62) * step(abs(p.x), 0.09 + (p.y - 0.54) * 2.4);\n        float t = uTime * 2.2 + vSeed * 17.0;\n        float fy = (p.y - 0.6) / 0.34;                         // 0 at the bowl, 1 at the crystal's tip\n        // a slow, cold flame: a crystal-shaped core (faceted) inside a soft breathing sheath\n        float sway = sin(t * 0.7 + fy * 2.0) * 0.02 * fy;\n        float wS = 0.24 * (1.0 - fy * fy) * (0.85 + 0.15 * sin(t + fy * 5.0));\n        float sheath = step(0.0, fy) * step(fy, 1.0) * smoothstep(wS, wS * 0.3, abs(p.x - sway));\n        float wC = 0.1 * (1.0 - fy) * step(0.0, fy);\n        float crystal = step(abs(p.x), wC) * step(fy, 0.8);\n        float solid = clamp(post + bowl, 0.0, 1.0);\n        vec3 c = mix(uLamp * (1.4 + uFlare), uCore * (2.0 + uFlare), crystal * 0.85);\n        float a = max(sheath * 0.85, crystal);\n        vec4 o = solid > 0.5 ? vec4(stone * (1.0 + 0.8 * step(0.5, p.y)), 1.0) : vec4(c, a);\n        if (o.a < 0.02) discard;\n        gl_FragColor = o;\n        #include <colorspace_fragment>\n      }",
		transparent: !0,
		depthWrite: !1
	}), c = new u(r, a, e.length), l = new xe(), p = new s(), m = new B(), h = new B();
	e.forEach((e, t) => {
		c.setMatrixAt(t, l.compose(h.set(e.x, e.y - 1.7, e.z), p.identity(), m.set(1 * e.s, 2.7 * e.s, 1))), i[t] = t * .618 % 1;
	}), r.setAttribute("seed", new d(i, 1)), c.frustumCulled = !1, c.renderOrder = 6, c.name = "env-lamp-cards", n.add(c);
	let g = new f(1, 1), _ = new Float32Array(e.length * 2), v = new Float32Array(e.length * 2), y = new o({
		uniforms: {
			uTime: Fe.uTime,
			uFlare: Wi.uFlare,
			uGlow: { value: new F(Ui.glow) }
		},
		vertexShader: "attribute float seed; attribute float k; varying vec2 vUv; varying float vSeed, vK;\n      void main(){ vUv = uv; vSeed = seed; vK = k; gl_Position = projectionMatrix * modelViewMatrix * instanceMatrix * vec4(position, 1.0); }",
		fragmentShader: "uniform float uTime, uFlare; uniform vec3 uGlow; varying vec2 vUv; varying float vSeed, vK;\n      void main(){\n        float r = length(vUv - 0.5) * 2.0;\n        float a = pow(max(0.0, 1.0 - r), 2.2);\n        a *= (0.88 + 0.12 * sin(uTime * 1.3 + vSeed * 13.0)) * vK * (1.0 + 0.8 * uFlare);\n        gl_FragColor = vec4(uGlow * a, a);\n        #include <colorspace_fragment>\n      }",
		transparent: !0,
		depthWrite: !1,
		blending: 2,
		polygonOffset: !0,
		polygonOffsetFactor: -2,
		polygonOffsetUnits: -4
	}), b = new u(g, y, e.length * 2), x = new s().setFromEuler(new oe(-Math.PI / 2, 0, 0)), S = t === "low" ? .75 : .9;
	return e.forEach((e, t) => {
		b.setMatrixAt(2 * t, l.compose(h.set(e.x, e.y + .5, e.z - .12), p.identity(), m.set(4.6, 4.6, 1))), b.setMatrixAt(2 * t + 1, l.compose(h.set(e.x, e.y - 1.7 + .03, -.45), x, m.set(6, 4.2, 1))), _[2 * t] = _[2 * t + 1] = i[t], v[2 * t] = S, v[2 * t + 1] = .7;
	}), g.setAttribute("seed", new d(_, 1)), g.setAttribute("k", new d(v, 1)), b.frustumCulled = !1, b.renderOrder = 5, b.name = "env-lamp-glow", n.add(b), n;
}
function Xi(e, t) {
	let n = e.map, r = [], i = n.w, a = (e) => {
		let t = n.h - 1;
		for (; t > 0 && n.isSolid(e, t - 1);) t--;
		return t;
	}, o = -99, s = 0;
	for (let e = 4; e < i - 4; e++) {
		let n = a(e), i = a(e + 1);
		if (n === i || e - o < 8) continue;
		o = e, s++;
		let c = Math.max(n, i), l = e * .37 % 1;
		r.push({
			x: e + 1,
			y: c + .4,
			z: -3.4 - l * 3.2,
			w: 1.4 + l * 1.4,
			h: (c - t) * 1.06,
			tilt: .16 + l * .08,
			seed: l
		}), s % 2 == 0 && r.push({
			x: e + 2.4,
			y: c + .4,
			z: -5.8 - l * 2,
			w: .8,
			h: (c - t) * 1.04,
			tilt: .2,
			seed: l + .5
		});
	}
	let c = e.spawns.find((e) => e.ch === "*");
	if (c) {
		let e = a(Math.floor(c.x));
		r.push({
			x: c.x + .9,
			y: e + .4,
			z: -1.2,
			w: 3.2,
			h: e - c.y + 1.2,
			tilt: .1,
			seed: .3
		}), r.push({
			x: c.x + .4,
			y: e + .4,
			z: -2.6,
			w: 1.6,
			h: e - c.y + 1,
			tilt: .06,
			seed: .8
		});
	}
	let l = mn(r);
	return l.name = "env-pool-shafts", l.traverse((e) => {
		e.material?.uniforms?.uColor && e.material.uniforms.uColor.value.set(Ui.shaft);
	}), {
		group: l,
		n: r.length
	};
}
function Zi({ scene: e, level: t, tier: n = "high", waterY: r = -3.2, hemi: i, sun: a, atmosphere: o }) {
	let s = [], c = [], l = (t) => (e.add(t), c.push(t), t);
	Wi.uFlare.value = 0, Wi.uFlareX.value = 0, l(qi(t, r, n));
	let u = (t.def.props || []).filter((e) => e.name === "jade_lamp").map((e) => ({
		x: e.x,
		y: e.y,
		z: e.z,
		s: e.s ?? 1
	}));
	l(Yi(u, n));
	let d = Xi(t, r);
	l(d.group), o?.water && o.rays?.pools && o.water.setPools([]), o?.rays?.group && (o.rays.group.visible = !1);
	let f = Vi({
		waterY: r,
		tier: n
	}), p = Ji(f, n);
	e.getObjectByName("terrain")?.traverse((e) => {
		e.isMesh && (e.material === f.rock ? e.material = p.rock : e.material === f.grass && (e.material = p.grass));
	});
	let m = {
		hemi: i.intensity,
		hemiSky: i.color.clone(),
		hemiGround: i.groundColor.clone(),
		sun: a.intensity,
		sunColor: a.color.clone(),
		fog: e.fog?.color?.clone(),
		near: e.fog?.near,
		far: e.fog?.far,
		bg: e.background?.isColor ? e.background.clone() : null
	}, h = o?.water?.material?.uniforms, g = {};
	if (h) for (let e in Ui.water) h[e]?.value?.isColor && (g[e] = h[e].value.clone(), h[e].value.set(Ui.water[e]));
	i.color.set(Ui.hemiSky), i.groundColor.set(Ui.hemiGround), a.color.set(Ui.sunColor), e.fog && (e.fog.color.set(Ui.fog), e.fog.near = Ui.fogNear, e.fog.far = Ui.fogFar), e.background?.isColor && e.background.set(Ui.fog);
	let _ = [o?.mist?.group, o?.dressing?.group].filter(Boolean);
	for (let e of _) e.visible = !1;
	let v = -1;
	return s.push(() => {
		let e = Wi.uFlare.value;
		Math.abs(e - v) < 1e-4 || (v = e, i.intensity = m.hemi * Ui.hemi * (1 + .6 * e), a.intensity = m.sun * Ui.sun * (1 + .4 * e));
	}), {
		updaters: s,
		stats: {
			lamps: u.length,
			shafts: d.n
		},
		dispose() {
			i.intensity = m.hemi, i.color.copy(m.hemiSky), i.groundColor.copy(m.hemiGround), a.intensity = m.sun, a.color.copy(m.sunColor), e.fog && m.fog && (e.fog.color.copy(m.fog), e.fog.near = m.near, e.fog.far = m.far), m.bg && e.background?.isColor && e.background.copy(m.bg);
			for (let e in g) h[e].value.copy(g[e]);
			for (let e of _) e.visible = !0;
			p.rock.dispose(), p.grass.dispose(), Wi.uFlare.value = 0;
			for (let t of c) e.remove(t), t.traverse((e) => {
				e.geometry?.dispose?.(), e.material?.dispose?.();
			});
		}
	};
}
//#endregion
//#region tmp/mara-play-source/node_modules/three/examples/jsm/math/ConvexHull.js
var Qi = 0, $i = 1, ea = new B(), ta = new L(), na = new l(), ra = new B(), ia = new M(), aa = class {
	constructor() {
		this.tolerance = -1, this.faces = [], this.newFaces = [], this.assigned = new la(), this.unassigned = new la(), this.vertices = [];
	}
	setFromPoints(e) {
		if (e.length >= 4) {
			this.makeEmpty();
			for (let t = 0, n = e.length; t < n; t++) this.vertices.push(new ca(e[t]));
			this._compute();
		}
		return this;
	}
	setFromObject(e) {
		let t = [];
		return e.updateMatrixWorld(!0), e.traverse(function(e) {
			let n = e.geometry;
			if (n !== void 0) {
				let r = n.attributes.position;
				if (r !== void 0) for (let n = 0, i = r.count; n < i; n++) {
					let i = new B();
					i.fromBufferAttribute(r, n).applyMatrix4(e.matrixWorld), t.push(i);
				}
			}
		}), this.setFromPoints(t);
	}
	containsPoint(e) {
		let t = this.faces;
		for (let n = 0, r = t.length; n < r; n++) if (t[n].distanceToPoint(e) > this.tolerance) return !1;
		return !0;
	}
	intersectRay(e, t) {
		let n = this.faces, r = -Infinity, i = Infinity;
		for (let t = 0, a = n.length; t < a; t++) {
			let a = n[t], o = a.distanceToPoint(e.origin), s = a.normal.dot(e.direction);
			if (o > 0 && s >= 0) return null;
			let c = s === 0 ? 0 : -o / s;
			if (!(c <= 0) && (s > 0 ? i = Math.min(c, i) : r = Math.max(c, r), r > i)) return null;
		}
		return r === -Infinity ? e.at(i, t) : e.at(r, t), t;
	}
	intersectsRay(e) {
		return this.intersectRay(e, ea) !== null;
	}
	makeEmpty() {
		return this.faces = [], this.vertices = [], this;
	}
	_addVertexToFace(e, t) {
		return e.face = t, t.outside === null ? this.assigned.append(e) : this.assigned.insertBefore(t.outside, e), t.outside = e, this;
	}
	_removeVertexFromFace(e, t) {
		return e === t.outside && (t.outside = e.next !== null && e.next.face === t ? e.next : null), this.assigned.remove(e), this;
	}
	_removeAllVerticesFromFace(e) {
		if (e.outside !== null) {
			let t = e.outside, n = e.outside;
			for (; n.next !== null && n.next.face === e;) n = n.next;
			return this.assigned.removeSubList(t, n), t.prev = n.next = null, e.outside = null, t;
		}
	}
	_deleteFaceVertices(e, t) {
		let n = this._removeAllVerticesFromFace(e);
		if (n !== void 0) {
			if (t === void 0) this.unassigned.appendChain(n);
			else {
				let e = n;
				do {
					let n = e.next;
					t.distanceToPoint(e.point) > this.tolerance ? this._addVertexToFace(e, t) : this.unassigned.append(e), e = n;
				} while (e !== null);
			}
		}
		return this;
	}
	_resolveUnassignedPoints(e) {
		if (this.unassigned.isEmpty() === !1) {
			let t = this.unassigned.first();
			do {
				let n = t.next, r = this.tolerance, i = null;
				for (let n = 0; n < e.length; n++) {
					let a = e[n];
					if (a.mark === Qi) {
						let e = a.distanceToPoint(t.point);
						if (e > r && (r = e, i = a), r > 1e3 * this.tolerance) break;
					}
				}
				i !== null && this._addVertexToFace(t, i), t = n;
			} while (t !== null);
		}
		return this;
	}
	_computeExtremes() {
		let e = new B(), t = new B(), n = [], r = [];
		for (let e = 0; e < 3; e++) n[e] = r[e] = this.vertices[0];
		e.copy(this.vertices[0].point), t.copy(this.vertices[0].point);
		for (let i = 0, a = this.vertices.length; i < a; i++) {
			let a = this.vertices[i], o = a.point;
			for (let t = 0; t < 3; t++) o.getComponent(t) < e.getComponent(t) && (e.setComponent(t, o.getComponent(t)), n[t] = a);
			for (let e = 0; e < 3; e++) o.getComponent(e) > t.getComponent(e) && (t.setComponent(e, o.getComponent(e)), r[e] = a);
		}
		return this.tolerance = 3 * 2 ** -52 * (Math.max(Math.abs(e.x), Math.abs(t.x)) + Math.max(Math.abs(e.y), Math.abs(t.y)) + Math.max(Math.abs(e.z), Math.abs(t.z))), {
			min: n,
			max: r
		};
	}
	_computeInitialHull() {
		let e = this.vertices, t = this._computeExtremes(), n = t.min, r = t.max, i = 0, a = 0;
		for (let e = 0; e < 3; e++) {
			let t = r[e].point.getComponent(e) - n[e].point.getComponent(e);
			t > i && (i = t, a = e);
		}
		let o = n[a], s = r[a], c, l;
		i = 0, ta.set(o.point, s.point);
		for (let t = 0, n = this.vertices.length; t < n; t++) {
			let n = e[t];
			if (n !== o && n !== s) {
				ta.closestPointToPoint(n.point, !0, ra);
				let e = ra.distanceToSquared(n.point);
				e > i && (i = e, c = n);
			}
		}
		i = -1, na.setFromCoplanarPoints(o.point, s.point, c.point);
		for (let t = 0, n = this.vertices.length; t < n; t++) {
			let n = e[t];
			if (n !== o && n !== s && n !== c) {
				let e = Math.abs(na.distanceToPoint(n.point));
				e > i && (i = e, l = n);
			}
		}
		let u = [];
		if (na.distanceToPoint(l.point) < 0) {
			u.push(oa.create(o, s, c), oa.create(l, s, o), oa.create(l, c, s), oa.create(l, o, c));
			for (let e = 0; e < 3; e++) {
				let t = (e + 1) % 3;
				u[e + 1].getEdge(2).setTwin(u[0].getEdge(t)), u[e + 1].getEdge(1).setTwin(u[t + 1].getEdge(0));
			}
		} else {
			u.push(oa.create(o, c, s), oa.create(l, o, s), oa.create(l, s, c), oa.create(l, c, o));
			for (let e = 0; e < 3; e++) {
				let t = (e + 1) % 3;
				u[e + 1].getEdge(2).setTwin(u[0].getEdge((3 - e) % 3)), u[e + 1].getEdge(0).setTwin(u[t + 1].getEdge(1));
			}
		}
		for (let e = 0; e < 4; e++) this.faces.push(u[e]);
		for (let t = 0, n = e.length; t < n; t++) {
			let n = e[t];
			if (n !== o && n !== s && n !== c && n !== l) {
				i = this.tolerance;
				let e = null;
				for (let t = 0; t < 4; t++) {
					let r = this.faces[t].distanceToPoint(n.point);
					r > i && (i = r, e = this.faces[t]);
				}
				e !== null && this._addVertexToFace(n, e);
			}
		}
		return this;
	}
	_reindexFaces() {
		let e = [];
		for (let t = 0; t < this.faces.length; t++) {
			let n = this.faces[t];
			n.mark === Qi && e.push(n);
		}
		return this.faces = e, this;
	}
	_nextVertexToAdd() {
		if (this.assigned.isEmpty() === !1) {
			let e, t = 0, n = this.assigned.first().face, r = n.outside;
			do {
				let i = n.distanceToPoint(r.point);
				i > t && (t = i, e = r), r = r.next;
			} while (r !== null && r.face === n);
			return e;
		}
	}
	_computeHorizon(e, t, n, r) {
		this._deleteFaceVertices(n), n.mark = $i;
		let i;
		i = t === null ? t = n.getEdge(0) : t.next;
		do {
			let t = i.twin, n = t.face;
			n.mark === Qi && (n.distanceToPoint(e) > this.tolerance ? this._computeHorizon(e, t, n, r) : r.push(i)), i = i.next;
		} while (i !== t);
		return this;
	}
	_addAdjoiningFace(e, t) {
		let n = oa.create(e, t.tail(), t.head());
		return this.faces.push(n), n.getEdge(-1).setTwin(t.twin), n.getEdge(0);
	}
	_addNewFaces(e, t) {
		this.newFaces = [];
		let n = null, r = null;
		for (let i = 0; i < t.length; i++) {
			let a = t[i], o = this._addAdjoiningFace(e, a);
			n === null ? n = o : o.next.setTwin(r), this.newFaces.push(o.face), r = o;
		}
		return n.next.setTwin(r), this;
	}
	_addVertexToHull(e) {
		let t = [];
		return this.unassigned.clear(), this._removeVertexFromFace(e, e.face), this._computeHorizon(e.point, null, e.face, t), this._addNewFaces(e, t), this._resolveUnassignedPoints(this.newFaces), this;
	}
	_cleanup() {
		return this.assigned.clear(), this.unassigned.clear(), this.newFaces = [], this;
	}
	_compute() {
		let e;
		for (this._computeInitialHull(); (e = this._nextVertexToAdd()) !== void 0;) this._addVertexToHull(e);
		return this._reindexFaces(), this._cleanup(), this;
	}
}, oa = class e {
	constructor() {
		this.normal = new B(), this.midpoint = new B(), this.area = 0, this.constant = 0, this.outside = null, this.mark = Qi, this.edge = null;
	}
	static create(t, n, r) {
		let i = new e(), a = new sa(t, i), o = new sa(n, i), s = new sa(r, i);
		return a.next = s.prev = o, o.next = a.prev = s, s.next = o.prev = a, i.edge = a, i.compute();
	}
	getEdge(e) {
		let t = this.edge;
		for (; e > 0;) t = t.next, e--;
		for (; e < 0;) t = t.prev, e++;
		return t;
	}
	compute() {
		let e = this.edge.tail(), t = this.edge.head(), n = this.edge.next.head();
		return ia.set(e.point, t.point, n.point), ia.getNormal(this.normal), ia.getMidpoint(this.midpoint), this.area = ia.getArea(), this.constant = this.normal.dot(this.midpoint), this;
	}
	distanceToPoint(e) {
		return this.normal.dot(e) - this.constant;
	}
}, sa = class {
	constructor(e, t) {
		this.vertex = e, this.prev = null, this.next = null, this.twin = null, this.face = t;
	}
	head() {
		return this.vertex;
	}
	tail() {
		return this.prev ? this.prev.vertex : null;
	}
	length() {
		let e = this.head(), t = this.tail();
		return t === null ? -1 : t.point.distanceTo(e.point);
	}
	lengthSquared() {
		let e = this.head(), t = this.tail();
		return t === null ? -1 : t.point.distanceToSquared(e.point);
	}
	setTwin(e) {
		return this.twin = e, e.twin = this, this;
	}
}, ca = class {
	constructor(e) {
		this.point = e, this.prev = null, this.next = null, this.face = null;
	}
}, la = class {
	constructor() {
		this.head = null, this.tail = null;
	}
	first() {
		return this.head;
	}
	last() {
		return this.tail;
	}
	clear() {
		return this.head = this.tail = null, this;
	}
	insertBefore(e, t) {
		return t.prev = e.prev, t.next = e, t.prev === null ? this.head = t : t.prev.next = t, e.prev = t, this;
	}
	insertAfter(e, t) {
		return t.prev = e, t.next = e.next, t.next === null ? this.tail = t : t.next.prev = t, e.next = t, this;
	}
	append(e) {
		return this.head === null ? this.head = e : this.tail.next = e, e.prev = this.tail, e.next = null, this.tail = e, this;
	}
	appendChain(e) {
		for (this.head === null ? this.head = e : this.tail.next = e, e.prev = this.tail; e.next !== null;) e = e.next;
		return this.tail = e, this;
	}
	remove(e) {
		return e.prev === null ? this.head = e.next : e.prev.next = e.next, e.next === null ? this.tail = e.prev : e.next.prev = e.prev, this;
	}
	removeSubList(e, t) {
		return e.prev === null ? this.head = t.next : e.prev.next = t.next, t.next === null ? this.tail = e.prev : t.next.prev = e.prev, this;
	}
	isEmpty() {
		return this.head === null;
	}
}, ua = class extends le {
	constructor(e = []) {
		super();
		let t = [], n = [], r = new aa().setFromPoints(e).faces;
		for (let e = 0; e < r.length; e++) {
			let i = r[e], a = i.edge;
			do {
				let e = a.head().point;
				t.push(e.x, e.y, e.z), n.push(i.normal.x, i.normal.y, i.normal.z), a = a.next;
			} while (a !== i.edge);
		}
		this.setAttribute("position", new c(t, 3)), this.setAttribute("normal", new c(n, 3));
	}
}, da = Object.freeze({
	hp: Object.freeze([
		2,
		2,
		2
	]),
	raise: .6,
	track: Object.freeze([1.4, .9]),
	trackSpeed: Object.freeze([7.5, 9.5]),
	lock: Object.freeze([.6, .6]),
	hover: 9,
	slamT: .15,
	fistW: 3,
	fistH: 2,
	fistX: Object.freeze([78.5, 93.5]),
	headDown: .4,
	plant: 4,
	releaseTell: .5,
	crown1: Object.freeze({
		w: 2.8,
		top: 6,
		h: .7
	}),
	sweepTell: Object.freeze([1, .8]),
	sweepSpeed: Object.freeze([12, 14]),
	palmW: 2,
	palmH: 2.6,
	crash: .3,
	lurch: .5,
	vuln2: 4.5,
	recover2: .6,
	crown2: Object.freeze({
		x0: 84.5,
		x1: 87.5,
		top: 6,
		h: .7
	}),
	gripTell: .8,
	gripLean: .5,
	vuln3: 8,
	ungripTell: .6,
	handHold: 3,
	crown3: Object.freeze({
		top: 11.4,
		h: .7,
		pound: !0
	}),
	sweep3At: Object.freeze([99, 2.5]),
	recoil: 1.4,
	intro: 5.2,
	introShort: 1.6,
	introSkipAfter: .4,
	trans12: 2.4,
	ropesDown: 1.6,
	trans23: Object.freeze({
		gust: .2,
		carry: .8,
		snap: 1,
		slam: 1.3,
		wave: 2.8,
		colGap: .1,
		bridge: 3.9,
		begin: 4.4,
		skipAfter: 1.2
	}),
	defeat: Object.freeze({
		lock: .3,
		airLock: 1.2,
		reform: .5,
		reformGap: .05,
		collapse: 2.5,
		door: 4,
		control: 5,
		skipAfter: 1
	}),
	armorGlyph: Object.freeze({
		shows: 2,
		t: 1.2
	}),
	shake: Object.freeze({
		slam: .5,
		crash: .6,
		lids: .8,
		hit: .35,
		wave: .3,
		seal: .25,
		roar: .3
	})
});
Object.freeze(/* @__PURE__ */ "dormant.intro.raise.track.lock.slam.plant.release.hit1.trans12.stell.sweep.crash.lurch.vuln2.recover2.hit2.trans23.gtell.lean.vuln3.ungrip.hit3.unhit3.defeat.done".split("."));
function fa(e, t) {
	return da.hp[e - 1] + (e === 3 ? t?.enemyHpBonus ?? 0 : 0);
}
function pa(e) {
	return Math.max(da.fistX[0], Math.min(da.fistX[1], e));
}
function ma(e, t) {
	let n = e.floor[0] + da.palmW / 2, r = e.floor[1] + 1 - da.palmW / 2;
	return t < 0 ? {
		from: r,
		to: n
	} : {
		from: n,
		to: r
	};
}
function ha(e, t) {
	let n = da;
	return t > 0 ? {
		from: e.floor[0] + n.palmW / 2,
		to: e.lips[1][0] - n.palmW / 2
	} : {
		from: e.floor[1] + 1 - n.palmW / 2,
		to: e.lips[0][1] + 1 + n.palmW / 2
	};
}
function ga(e, t) {
	if (t === "veteran") return da.sweep3At[1];
	let n = da.sweep3At[Math.min(1, e)];
	return n >= 99 ? Infinity : n;
}
function _a(e, t) {
	return t < 0 ? e.hands[0] : e.hands[1];
}
function va(e, t) {
	return t < e.x ? e.lips[0][0] + .8 : e.lips[1][1] + .2;
}
//#endregion
//#region .research/plataformgame/src/render/warden.js
var ya = Object.freeze({
	lime: 14272934,
	limeMid: 12364425,
	limeDark: 9930091,
	limeDeep: 7233616,
	groove: 4602421,
	teal: 8429459,
	tealMid: 6587002,
	tealDark: 5006943,
	tealDeep: 3426111,
	socket: 1186328,
	court: 15392707,
	courtMid: 14470571,
	courtDark: 13219988,
	moss: 6195777,
	mossLit: 8891733,
	mossDark: 3956787,
	root: 5980977,
	rootDark: 4008994,
	jade: 1923653,
	jadeCore: 1063468,
	jadeGlow: 5439400,
	eyeGlow: 8257460,
	gold: z.gold,
	goldLight: z.goldLight,
	goldDark: z.goldDark,
	goldLeaf: 11043902,
	stain: 1011e4,
	stainDeep: 7088671,
	ink: 2760226
}), J = ya, ba = Object.freeze({
	pivot: Object.freeze([
		0,
		-2.8,
		-7.4
	]),
	collar: 7.4,
	shoulder: Object.freeze([
		6.5,
		6.7,
		.3
	]),
	upper: 4.6,
	fore: 4.6,
	headH: 4,
	headZ: -1.9,
	restHead: Object.freeze([
		0,
		4.6,
		-6.9
	]),
	restHand: Object.freeze([
		7.2,
		-1.9,
		-6.9
	]),
	plunge: Object.freeze([
		5.6,
		-1.8,
		-4.6
	]),
	shift: Object.freeze([
		.32,
		.28,
		2.4,
		1.6
	]),
	hull: .07
}), xa = new xe(), Sa = new s(), Ca = new oe(), wa = new B(), Ta = new B(), Ea = new F(), Da = new F(), Oa = (e, t, n) => {
	let r = Math.sin(e * 127.1 + t * 311.7 + n * 74.7) * 43758.5453;
	return r - Math.floor(r);
}, ka = [
	0,
	0,
	0
], Aa = [
	1,
	1,
	1
], ja = [
	0,
	0,
	0,
	0
];
function Y(e, t, n, r = .1, { top: i = null, chip: a = 0 } = {}) {
	let o = [];
	for (let s of [-1, 1]) for (let c of [-1, 1]) for (let l of [-1, 1]) {
		let u = (c > 0 && i ? e * i[0] : e) / 2, d = (c > 0 && i ? n * i[1] : n) / 2, f = t / 2, p = Math.min(a ? r * (.55 + 1.3 * Oa(s * 3.1 + a, c * 5.7 + a * .3, l * 7.3)) : r, u * .45, f * .45, d * .45);
		o.push(new B(s * u, c * (f - p), l * (d - p)), new B(s * (u - p), c * f, l * (d - p)), new B(s * (u - p), c * (f - p), l * d));
	}
	return new ua(o);
}
function Ma(e = 8, t = 0, n = 1, r = 0, i = .08) {
	let a = [];
	for (let [o, s] of [
		[t, 1 - i * 1.4],
		[t + i, 1],
		[n - i, 1],
		[n, 1 - i * 1.4]
	]) for (let t = 0; t < e; t++) {
		let n = t / e * Math.PI * 2 + Math.PI / e + r, c = s * (.92 + .12 * Oa(t, r * 3.7, 1.3));
		a.push(new B(Math.cos(n) * c, o + (Oa(t, o * 9.1, r) - .5) * i * .6, Math.sin(n) * c));
	}
	return new ua(a);
}
var Na = (e, t, n) => new R(e, t, n);
function Pa(e, t = 10, n = 0) {
	return new ve(e.map(([e, t]) => new be(e, t)), t, n);
}
var Fa = (e = .5, t = 0) => new E(e, t);
function Ia(e) {
	let t = e.attributes.position.array, n = e.attributes.normal.array;
	for (let e = 0; e < t.length; e += 9) for (let r = 0; r < 3; r++) {
		let i = e + 3 + r, a = e + 6 + r, o = t[i];
		t[i] = t[a], t[a] = o, o = n[i], n[i] = n[a], n[a] = o;
	}
	for (let e = 0; e < n.length; e++) n[e] = -n[e];
}
function X(e, t, { p: n = ka, r = ka, s: i = Aa, fx: a = ja, hull: o = 0, tone: s = .09, grime: c = .2, moss: l = 0, flat: u = !0, seed: d = 0 } = {}) {
	let f = e.index ? e.toNonIndexed() : e;
	f !== e && e.dispose(), f.attributes.uv && f.deleteAttribute("uv"), u && f.computeVertexNormals();
	let p = null;
	if (o > 0) {
		p = f.clone(), p.computeBoundingBox();
		let e = p.boundingBox, t = e.getCenter(wa), n = e.getSize(Ta), r = [
			0,
			1,
			2
		].map((e) => 1 + 2 * o / Math.max(.06, n.getComponent(e) * Math.abs(i[e])));
		p.translate(-t.x, -t.y, -t.z), p.scale(r[0], r[1], r[2]), p.translate(t.x, t.y, t.z), Ia(p);
	}
	return xa.compose(wa.set(n[0], n[1], n[2]), Sa.setFromEuler(Ca.set(r[0], r[1], r[2])), Ta.set(i[0], i[1], i[2])), f.applyMatrix4(xa), p && p.applyMatrix4(xa), La(f, t, {
		tone: s,
		grime: c,
		moss: l,
		seed: d
	}), Ra(f, a), p ? (La(p, J.ink, {
		tone: 0,
		grime: 0
	}), Ra(p, [
		0,
		0,
		0,
		1
	]), [f, p]) : [f];
}
function La(e, t, { tone: n = .09, grime: r = .2, moss: i = 0, seed: a = 0 } = {}) {
	let o = e.attributes.position, s = e.attributes.normal, c = o.count, l = new Float32Array(c * 3), u = Infinity, d = -Infinity;
	for (let e = 0; e < c; e++) {
		let t = o.getY(e);
		t < u && (u = t), t > d && (d = t);
	}
	let f = Ea.set(t), p = Da.set(J.moss);
	for (let e = 0; e < c; e++) {
		let t = o.getX(e), c = o.getY(e), m = o.getZ(e), h = s.getY(e), g = d - u > .001 ? (c - u) / (d - u) : 1, _ = 1 + .1 * Math.max(0, h) - .18 * Math.max(0, -h) + (Oa(t * 1.31 + a, c * 1.73, m * 1.13) - .5) * 2 * n;
		_ *= 1 - r * (1 - g) * (1 - g);
		let v = f.r * _, y = f.g * _, b = f.b * _;
		i > 0 && h > .6 && Oa(Math.floor(t * 2.2) + a, Math.floor(m * 2.2), 7.7) < i && (v = p.r, y = p.g, b = p.b), l[e * 3] = v, l[e * 3 + 1] = y, l[e * 3 + 2] = b;
	}
	e.setAttribute("color", new P(l, 3));
}
function Ra(e, t) {
	let n = e.attributes.position.count, r = new Float32Array(n * 4);
	for (let e = 0; e < n; e++) r.set(t, e * 4);
	e.setAttribute("aFx", new P(r, 4));
}
function za(e) {
	let t = e.flat(4), n = je(t, !1);
	for (let e of t) e.dispose();
	return n.computeBoundingSphere(), n;
}
function Ba({ rim: e = .55, spec: t = .1, inlay: n = J.jadeGlow, eye: r = J.eyeGlow, crown: i = J.gold, weather: a = 1 } = {}) {
	let o = U({
		vertexColors: !0,
		rim: e,
		spec: t
	}), s = {
		uFx0: { value: 0 },
		uFxCol0: { value: new F(n) },
		uFx1: { value: 0 },
		uFxCol1: { value: new F(r) },
		uFx2: { value: 0 },
		uFxCol2: { value: new F(i) },
		uInk: { value: new F(J.ink) },
		uWeather: { value: a }
	}, c = o.onBeforeCompile, l = o.customProgramCacheKey;
	return o.onBeforeCompile = (e, t) => {
		c(e, t), Object.assign(e.uniforms, s), e.vertexShader = e.vertexShader.replace("#include <common>", "#include <common>\nattribute vec4 aFx; varying vec4 vFx; varying vec3 vObj;").replace("#include <begin_vertex>", "#include <begin_vertex>\n  vFx = aFx; vObj = position;"), e.fragmentShader = e.fragmentShader.replace("#include <common>", "#include <common>\nvarying vec4 vFx; varying vec3 vObj; uniform float uFx0, uFx1, uFx2, uWeather; uniform vec3 uFxCol0, uFxCol1, uFxCol2, uInk;\nfloat wHash(vec3 p) { p = fract(p * 0.3183099 + 0.1); p *= 17.0; return fract(p.x * p.y * p.z * (p.x + p.y + p.z)); }\nfloat wNoise(vec3 x) {\n  vec3 i = floor(x), f = fract(x); f = f * f * (3.0 - 2.0 * f);\n  return mix(mix(mix(wHash(i), wHash(i + vec3(1, 0, 0)), f.x), mix(wHash(i + vec3(0, 1, 0)), wHash(i + vec3(1, 1, 0)), f.x), f.y),\n             mix(mix(wHash(i + vec3(0, 0, 1)), wHash(i + vec3(1, 0, 1)), f.x), mix(wHash(i + vec3(0, 1, 1)), wHash(i + vec3(1, 1, 1)), f.x), f.y), f.z);\n}").replace("#include <color_fragment>", "#include <color_fragment>\nif (uWeather > 0.0 && vFx.w < 0.5 && vFx.x + vFx.y + vFx.z < 0.01) {\n  float m = wNoise(vObj * 0.85) * 0.62 + wNoise(vObj * 2.6 + 7.1) * 0.38;\n  float streak = wNoise(vec3(vObj.x * 3.1 + vObj.z * 2.3, vObj.y * 0.28, 1.7));\n  diffuseColor.rgb *= 1.0 - uWeather * (0.2 * smoothstep(0.5, 0.78, m) + 0.13 * smoothstep(0.58, 0.9, streak));\n  diffuseColor.rgb = mix(diffuseColor.rgb, diffuseColor.rgb * vec3(0.86, 0.98, 0.84), uWeather * smoothstep(0.62, 0.85, 1.0 - m) * 0.6);   // lichen\n}").replace("#include <opaque_fragment>", "outgoingLight += uFxCol0 * (vFx.x * uFx0) + uFxCol1 * (vFx.y * uFx1) + uFxCol2 * (vFx.z * uFx2);\noutgoingLight = mix(outgoingLight, uInk, step(0.5, vFx.w));\n#include <opaque_fragment>");
	}, o.customProgramCacheKey = () => "glow-" + l(), o.userData.fx = s, o;
}
var Va = ba.hull, Ha = [
	1,
	0,
	0,
	0
], Ua = [
	0,
	1,
	0,
	0
], Wa = [
	0,
	.4,
	0,
	0
], Ga = [
	0,
	0,
	1,
	0
], Ka = [
	0,
	0,
	.55,
	0
], qa = (e, t, n, r, i = .3, a = 0) => X(Y(i, r, .12, .03, { top: [1.6, 1] }), J.mossDark, {
	p: [
		e,
		t - r / 2,
		n
	],
	r: [
		0,
		a,
		0
	],
	tone: .12,
	grime: -.3
}), Ja = (e, t, n, r, i = .35, a = J.moss) => X(Fa(r, 1), a, {
	p: [
		e,
		t,
		n
	],
	s: [
		1,
		i,
		.8
	],
	tone: .14,
	grime: -.3
});
function Ya(e, t = .2, n = .07) {
	let r = [];
	for (let i = 0; i + 1 < e.length; i++) {
		let a = new B().fromArray(e[i]), o = new B().fromArray(e[i + 1]), c = o.clone().sub(a), l = c.length(), u = t + (n - t) * (i / (e.length - 1)), d = new s().setFromUnitVectors(new B(0, 1, 0), c.normalize()), f = new oe().setFromQuaternion(d);
		r.push(X(new b(u * .85, u, l * 1.08, 6), i % 2 ? J.root : J.rootDark, {
			p: a.lerp(o, .5).toArray(),
			r: [
				f.x,
				f.y,
				f.z
			],
			tone: .1,
			grime: 0
		}));
	}
	return r;
}
var Xa = null;
function Za() {
	if (Xa) return Xa;
	let e = {};
	{
		let t = [];
		t.push(X(Ma(12, 0, 1.45, 1, .14), J.limeDeep, {
			s: [
				3.2,
				1,
				3.2
			],
			hull: Va,
			grime: .3
		})), t.push(X(Y(5.4, 3.4, 3.1, .2, {
			top: [1.1, 1.08],
			chip: 2
		}), J.limeDeep, {
			p: [
				0,
				-1.6,
				0
			],
			hull: Va,
			grime: .4
		})), t.push(X(Y(5.2, 1.1, 3.4, .16, {
			top: [1.08, 1.04],
			chip: 3
		}), J.limeDark, {
			p: [
				0,
				1.55,
				0
			],
			hull: Va,
			grime: .3
		})), t.push(X(Y(5.7, 1.1, 3.6, .16, {
			top: [1.07, 1.03],
			chip: 5
		}), J.limeMid, {
			p: [
				0,
				2.6,
				.05
			],
			hull: Va
		})), t.push(X(Y(6.5, .55, 3.9, .1, { chip: 7 }), J.limeDark, {
			p: [
				0,
				3.4,
				.05
			],
			hull: Va
		}));
		for (let e = 0; e < 7; e++) t.push(X(Na(.48, .28, .2), J.groove, {
			p: [
				-2.3 + e * .77,
				3.4,
				1.99
			],
			grime: 0
		}));
		t.push(X(Y(6.6, 1.9, 4.1, .2, {
			top: [1.27, 1.03],
			chip: 11
		}), J.limeMid, {
			p: [
				0,
				4.5,
				0
			],
			hull: Va,
			grime: .35
		})), t.push(X(Y(8.6, 1.9, 4.25, .24, {
			top: [1.16, 1.03],
			chip: 12
		}), J.lime, {
			p: [
				0,
				6.4,
				.02
			],
			hull: Va,
			grime: .2
		})), t.push(X(Ma(12, 0, .3, 4, .08), J.limeDark, {
			p: [
				0,
				5.35,
				2.02
			],
			r: [
				Math.PI / 2,
				0,
				0
			],
			s: [
				1.45,
				1,
				1.45
			],
			hull: Va
		})), t.push(X(Ma(12, 0, .36, 6, .08), J.jade, {
			p: [
				0,
				5.35,
				2.12
			],
			r: [
				Math.PI / 2,
				0,
				0
			],
			s: [
				.62,
				1,
				.62
			],
			fx: Ha,
			grime: 0
		}));
		for (let e = 0; e < 12; e++) {
			let n = e / 12 * Math.PI * 2 + Math.PI / 12, r = e % 2 == 0;
			t.push(X(Na(r ? .2 : .14, r ? 1.1 : .7, .06), J.groove, {
				p: [
					Math.cos(n) * (r ? 2.2 : 1.95),
					5.35 + Math.sin(n) * (r ? 1.95 : 1.75),
					2.08
				],
				r: [
					0,
					0,
					n - Math.PI / 2
				],
				grime: 0
			}));
		}
		for (let e of [-1, 1]) t.push(X(Na(2.2, .12, .1), J.jade, {
			p: [
				e * 2.6,
				3.95,
				2.06
			],
			fx: Ha,
			grime: 0
		}));
		t.push(X(Ma(12, 0, .75, 2, .14), J.limeMid, {
			p: [
				0,
				6.65,
				.15
			],
			s: [
				2.45,
				1,
				2.3
			],
			hull: Va
		}));
		for (let e = 0; e < 7; e++) {
			let n = Math.PI * (.15 + .7 * e / 6);
			t.push(X(Y(.4, .4, .32, .07), J.limeDark, {
				p: [
					Math.cos(n) * 2.4,
					6.75,
					.15 + Math.sin(n) * 2.25
				],
				r: [
					0,
					-n + Math.PI / 2,
					0
				],
				grime: 0
			}));
		}
		for (let e of [-1, 1]) t.push(X(Ma(10, -2.1, 2.1, 17 + e, .34), e < 0 ? J.limeMid : J.lime, {
			p: [
				e * 5.5,
				6.7,
				.1
			],
			r: [
				Math.PI / 2,
				0,
				0
			],
			s: [
				2.05,
				1,
				2.05
			],
			hull: Va,
			grime: 0
		})), t.push(X(Ma(10, 0, .3, 21 + e, .08), J.limeDark, {
			p: [
				e * 5.5,
				6.7,
				2.15
			],
			r: [
				Math.PI / 2,
				0,
				0
			],
			s: [
				1.35,
				1,
				1.35
			],
			hull: Va * .8
		})), t.push(X(Ma(8, 0, .36, 25 + e, .08), J.jade, {
			p: [
				e * 5.5,
				6.7,
				2.22
			],
			r: [
				Math.PI / 2,
				0,
				0
			],
			s: [
				.34,
				1,
				.34
			],
			fx: Ha,
			grime: 0
		})), t.push(Ja(e * 5.1, 8.72, .4, 1, .32, J.moss), Ja(e * 6.3, 8.45, -.7, .75, .3, J.mossLit)), t.push(qa(e * 4, 8.5, 2.3, 1.2, .36), qa(e * 6.6, 8.1, 2.1, .9, .26, .1), qa(e * 5.4, 8.35, 2.4, .5, .22));
		t.push(X(Na(.15, 1.8, .12), J.ink, {
			p: [
				-3,
				5.2,
				2.14
			],
			r: [
				0,
				0,
				.42
			],
			grime: 0
		})), t.push(X(Na(.1, 1.1, .12), J.ink, {
			p: [
				-3.35,
				4.1,
				2.1
			],
			r: [
				0,
				0,
				-.35
			],
			grime: 0
		})), t.push(X(Y(1.5, 1, 1.3, .2, { chip: 23 }), J.limeDeep, {
			p: [
				-7.4,
				8.4,
				1.1
			],
			r: [
				.3,
				.2,
				.5
			],
			hull: Va
		})), t.push(Ya([
			[
				-4.3,
				8.7,
				-1.6
			],
			[
				-4.5,
				8.8,
				.3
			],
			[
				-4.1,
				8.3,
				1.95
			],
			[
				-3.5,
				7,
				2.35
			],
			[
				-3.1,
				5.9,
				2.25
			]
		], .24, .08)), t.push(Ja(-3.2, 4, 2.04, .55, .5), Ja(2.9, 3.55, 2.02, .5, .35, J.mossLit), Ja(-1.6, 7.45, 1.6, .6, .3)), e.torso = za(t);
	}
	{
		let t = [];
		t.push(X(Ma(10, 0, .45, 5, .1), J.tealDeep, {
			p: [
				0,
				-.05,
				-.15
			],
			s: [
				1.15,
				1,
				1.15
			]
		})), t.push(X(Y(3, 2.5, 2.2, .22, {
			top: [1.04, 1],
			chip: 29
		}), J.teal, {
			p: [
				0,
				1.52,
				0
			],
			hull: Va,
			grime: .32
		})), t.push(X(Y(2.3, .6, 2, .16, { chip: 31 }), J.tealMid, {
			p: [
				0,
				.32,
				.1
			],
			hull: Va
		})), t.push(X(Y(3.6, .72, 2.45, .18, {
			top: [.96, .94],
			chip: 37
		}), J.limeMid, {
			p: [
				0,
				2.58,
				.05
			],
			r: [
				.07,
				0,
				0
			],
			hull: Va,
			moss: .3,
			seed: 3
		}));
		for (let e = 0; e < 4; e++) t.push(X(Na(.3, .18, .1), e % 3 ? J.groove : J.jade, {
			p: [
				-1.05 + e * .7,
				2.66,
				1.27
			],
			fx: e % 3 ? ja : Ha,
			grime: 0
		}));
		for (let e of [-1, 1]) t.push(X(Y(.95, .52, .24, .06), J.socket, {
			p: [
				e * .78,
				1.9,
				1
			],
			r: [
				0,
				0,
				e * .16
			],
			grime: 0
		})), t.push(X(Na(.66, .13, .1), J.jadeCore, {
			p: [
				e * .8,
				1.86,
				1.12
			],
			r: [
				0,
				0,
				e * .16
			],
			fx: Ua,
			grime: 0
		})), t.push(X(Y(.55, 1.7, 1.9, .14), J.tealDark, {
			p: [
				e * 1.68,
				1.4,
				-.05
			],
			hull: Va
		})), t.push(X(Na(.1, .5, .36), J.groove, {
			p: [
				e * 1.97,
				1.3,
				.4
			],
			grime: 0
		})), t.push(X(Pa([
			[0, 0],
			[.55, 0],
			[.6, .15],
			[.45, .32],
			[0, .32]
		], 10), J.limeMid, {
			p: [
				e * 1.93,
				1.62,
				-.1
			],
			r: [
				0,
				0,
				-e * Math.PI / 2
			],
			hull: Va
		})), t.push(X(Pa([
			[0, 0],
			[.2, 0],
			[.2, .1],
			[0, .1]
		], 8), J.jade, {
			p: [
				e * 2.26,
				1.62,
				-.1
			],
			r: [
				0,
				0,
				-e * Math.PI / 2
			],
			fx: Ha,
			grime: 0
		})), t.push(X(new ye(.16, .42, 4), J.lime, {
			p: [
				e * .62,
				.62,
				1.14
			],
			r: [
				Math.PI,
				Math.PI / 4,
				0
			],
			grime: 0
		}));
		t.push(X(Y(.56, 1.05, .46, .1, { top: [.66, .7] }), J.tealMid, {
			p: [
				0,
				1.38,
				1
			],
			hull: Va * .7
		})), t.push(X(Na(1.75, .3, .2), J.socket, {
			p: [
				0,
				.74,
				1.02
			],
			grime: 0
		})), t.push(X(Y(2.05, .2, .28, .06), J.tealMid, {
			p: [
				0,
				.96,
				1.05
			],
			hull: Va * .7
		})), t.push(X(Y(3.3, .55, 2.5, .1, { chip: 41 }), J.limeDark, {
			p: [
				0,
				3.02,
				-.05
			],
			hull: Va
		}));
		for (let e = 0; e < 6; e++) t.push(X(Na(.3, .26, .12), e % 2 ? J.groove : J.jade, {
			p: [
				-1.25 + e * .5,
				3.02,
				1.22
			],
			fx: e % 2 ? ja : Ha,
			grime: 0
		}));
		t.push(X(Na(.95, .09, .08), J.ink, {
			p: [
				.95,
				1.1,
				1.1
			],
			r: [
				0,
				0,
				.5
			],
			grime: 0
		})), t.push(X(Na(.45, .08, .08), J.ink, {
			p: [
				1.25,
				.82,
				1.1
			],
			r: [
				0,
				0,
				-.5
			],
			grime: 0
		})), t.push(Ja(-1.25, 2.92, .9, .42, .35), qa(-1.45, 2.3, 1.2, .55, .22), Ja(1.5, .15, .6, .35, .4, J.mossDark)), e.head = za(t);
	}
	{
		let t = [];
		t.push(X(Y(2.8, .7, 1.7, .14), J.gold, {
			p: [
				0,
				-.35,
				0
			],
			fx: Ga,
			hull: Va,
			grime: .15
		})), t.push(X(Na(2.95, .13, 1.82), J.goldLight, {
			p: [
				0,
				-.05,
				0
			],
			fx: Ga,
			grime: 0
		}));
		for (let e = 0; e < 6; e++) t.push(X(new ye(.2, .42, 3), J.goldDark, {
			p: [
				-1.1 + e * .44,
				-.42,
				.84
			],
			r: [
				0,
				0,
				Math.PI
			],
			s: [
				1,
				1,
				.3
			],
			fx: Ka,
			grime: 0
		}));
		t.push(X(Y(1.3, .5, .6, .1), J.limeMid, { p: [
			0,
			.1,
			-.72
		] })), t.push(X(Pa([
			[0, -.16],
			[1.3, -.16],
			[1.42, 0],
			[1.3, .16],
			[0, .16]
		], 18), J.gold, {
			p: [
				0,
				.95,
				-.72
			],
			r: [
				Math.PI / 2,
				0,
				0
			],
			fx: Ga,
			hull: Va
		})), t.push(X(Pa([
			[0, -.2],
			[.86, -.2],
			[.95, 0],
			[.86, .2],
			[0, .2]
		], 16), J.goldLight, {
			p: [
				0,
				.95,
				-.66
			],
			r: [
				Math.PI / 2,
				0,
				0
			],
			fx: Ga
		})), t.push(X(Pa([
			[0, -.24],
			[.34, -.24],
			[.38, 0],
			[.3, .24],
			[0, .24]
		], 10), J.gold, {
			p: [
				0,
				.95,
				-.6
			],
			r: [
				Math.PI / 2,
				0,
				0
			],
			fx: Ga
		}));
		for (let e = 0; e < 12; e++) {
			let n = e / 12 * Math.PI * 2 + Math.PI / 12;
			if (Math.sin(n) < -.55) continue;
			let r = e % 2 == 0;
			t.push(X(new ye(r ? .34 : .26, r ? 1.05 : .7, 4), r ? J.gold : J.goldDark, {
				p: [
					Math.cos(n) * (r ? 1.92 : 1.72),
					.95 + Math.sin(n) * (r ? 1.92 : 1.72),
					-.78
				],
				r: [
					0,
					0,
					n - Math.PI / 2
				],
				s: [
					1,
					1,
					.45
				],
				fx: r ? Ga : Ka,
				hull: Va * .8
			}));
		}
		e.crown = za(t);
	}
	{
		let t = [];
		t.push(X(Ma(8, .02, .5, .2), 16777215, {
			hull: .075,
			tone: .08,
			grime: .12
		})), t.push(X(Ma(8, .5, .98, .6), 16052198, {
			hull: .075,
			tone: .08,
			grime: .12
		}));
		for (let e of [.26, .74]) t.push(X(Na(.2, .16, .2), J.jade, {
			p: [
				0,
				e,
				.93 + (e > .5 ? 0 : -.02)
			],
			fx: Ha,
			grime: 0,
			tone: 0
		}));
		t.push(X(new b(.34, .34, 2.4, 6), J.jadeCore, {
			p: [
				0,
				.5,
				0
			],
			fx: Wa,
			grime: 0,
			tone: 0
		})), e.stone = za(t);
	}
	let t = (e, t) => X(Ma(10, 0, .8, 7, .1), J.limeDark, {
		p: [
			0,
			e,
			t
		],
		r: [
			-Math.PI / 2,
			0,
			0
		],
		s: [
			1,
			1,
			1
		],
		hull: Va
	});
	{
		let n = [];
		n.push(X(Y(3, 1.35, 2.4, .18, { chip: 43 }), J.lime, {
			p: [
				0,
				1.3,
				-.35
			],
			hull: Va
		}));
		for (let e = 0; e < 3; e++) {
			let t = -.97 + e * .97;
			n.push(X(Y(.9, 1.05, 1.05, .16, { chip: 47 + e }), e === 1 ? J.limeMid : J.lime, {
				p: [
					t,
					.66,
					.72
				],
				hull: Va
			})), n.push(X(Y(.86, .5, .6, .14), J.limeMid, {
				p: [
					t,
					1.42,
					.98
				],
				hull: Va
			})), n.push(X(Y(.8, .26, .9, .06), J.stain, {
				p: [
					t,
					.13,
					.75
				],
				grime: 0
			})), n.push(X(Na(.8, .14, .12), J.stainDeep, {
				p: [
					t,
					.3,
					1.26
				],
				grime: 0
			}));
		}
		n.push(X(Y(.95, 1.1, 1.5, .18, { chip: 53 }), J.limeMid, {
			p: [
				-1.6,
				.95,
				.25
			],
			r: [
				0,
				.25,
				0
			],
			hull: Va
		})), n.push(X(Y(3, .3, 2.3, .08), J.stain, {
			p: [
				0,
				.15,
				-.35
			],
			grime: 0
		})), n.push(X(Na(2.3, .12, .1), J.jade, {
			p: [
				0,
				1.72,
				.87
			],
			fx: Ha,
			grime: 0
		})), n.push(X(Na(2.75, .14, 2.05), J.moss, {
			p: [
				0,
				1.98,
				-.35
			],
			tone: .12,
			grime: 0
		})), n.push(Ja(-1.1, 1.98, .55, .45, .3, J.mossLit), Ja(.9, 1.98, -1.3, .5, .3)), n.push(t(1.2, -1.45)), e.fist = za(n);
	}
	{
		let t = [];
		t.push(X(Y(2, 1.5, 1.15, .18, { chip: 59 }), J.lime, {
			p: [
				0,
				.85,
				0
			],
			hull: Va
		}));
		for (let e = 0; e < 3; e++) {
			let n = -.64 + e * .64;
			t.push(X(Y(.56, .72, .8, .12), J.limeMid, {
				p: [
					n,
					1.92,
					.03
				],
				r: [
					0,
					0,
					.04 * (e - 1)
				],
				hull: Va
			})), t.push(X(Y(.52, .5, .74, .12), J.lime, {
				p: [
					n,
					2.34,
					.02
				],
				r: [
					.1,
					0,
					.05 * (e - 1)
				],
				hull: Va
			})), t.push(X(Na(.5, .14, .76), J.stain, {
				p: [
					n,
					2.54,
					.03
				],
				r: [
					.1,
					0,
					.05 * (e - 1)
				],
				grime: 0
			}));
		}
		t.push(X(Y(.55, 1, .72, .14), J.limeMid, {
			p: [
				1.22,
				1.15,
				.12
			],
			r: [
				0,
				0,
				-.5
			],
			hull: Va
		})), t.push(X(Na(1.6, .12, .1), J.jade, {
			p: [
				0,
				1.25,
				.6
			],
			fx: Ha,
			grime: 0
		})), t.push(X(Y(2.05, .3, 1.2, .08), J.stain, {
			p: [
				0,
				.15,
				0
			],
			grime: 0
		})), t.push(X(Ma(8, -2.6, .2, 9, .12), J.limeMid, {
			p: [
				0,
				0,
				-.05
			],
			s: [
				.85,
				1,
				.62
			],
			hull: Va
		})), e.palm = za(t);
	}
	{
		let n = [];
		n.push(X(Y(3, 1.45, 2.4, .18, { chip: 61 }), J.lime, {
			p: [
				0,
				1.27,
				-.35
			],
			hull: Va
		}));
		for (let e = 0; e < 3; e++) {
			let t = -.97 + e * .97;
			n.push(X(Y(.86, .55, .62, .14), J.limeMid, {
				p: [
					t,
					1.66,
					.98
				],
				hull: Va
			})), n.push(X(Y(.8, 1.35, .55, .14), J.lime, {
				p: [
					t,
					.8,
					1.05
				],
				r: [
					.12,
					0,
					0
				],
				hull: Va
			})), n.push(X(Na(.76, .16, .56), J.stain, {
				p: [
					t,
					.12,
					1.02
				],
				grime: 0
			}));
		}
		n.push(X(Y(.95, 1, 1.4, .18), J.limeMid, {
			p: [
				-1.6,
				1.2,
				.1
			],
			r: [
				0,
				.25,
				0
			],
			hull: Va
		})), n.push(X(Na(2.3, .12, .1), J.jade, {
			p: [
				0,
				1.47,
				1.3
			],
			fx: Ha,
			grime: 0
		})), n.push(X(Na(2.75, .14, 2.05), J.moss, {
			p: [
				0,
				1.98,
				-.35
			],
			tone: .12,
			grime: 0
		})), n.push(Ja(1, 1.98, .45, .45, .3, J.mossLit)), n.push(t(1.2, -1.45)), e.grip = za(n);
	}
	{
		let t = [];
		t.push(X(Ma(24, -.35, .35, 67, .12), J.limeDark, {
			r: [
				Math.PI / 2,
				0,
				0
			],
			s: [
				5.2,
				1,
				5.2
			],
			hull: .055,
			grime: 0,
			tone: .06
		})), t.push(X(Ma(24, 0, .14, 68, .05), J.limeMid, {
			p: [
				0,
				0,
				.3
			],
			r: [
				Math.PI / 2,
				0,
				0
			],
			s: [
				4.6,
				1,
				4.6
			],
			grime: 0,
			tone: .06
		})), t.push(X(Pa([[3.15, .46], [3.6, .46]], 32), J.goldLeaf, {
			r: [
				Math.PI / 2,
				0,
				0
			],
			fx: Ga,
			grime: 0
		})), t.push(X(Ma(20, 0, .18, 69, .05), J.lime, {
			p: [
				0,
				0,
				.42
			],
			r: [
				Math.PI / 2,
				0,
				0
			],
			s: [
				2.5,
				1,
				2.5
			],
			hull: .04,
			grime: 0
		})), t.push(X(Pa([[1.6, .62], [1.78, .62]], 24), J.jade, {
			r: [
				Math.PI / 2,
				0,
				0
			],
			fx: Ha,
			grime: 0
		})), t.push(X(Ma(12, 0, .2, 70, .06), J.limeMid, {
			p: [
				0,
				0,
				.58
			],
			r: [
				Math.PI / 2,
				0,
				0
			],
			s: [
				1.1,
				1,
				1.1
			],
			grime: 0
		}));
		for (let e = 0; e < 16; e++) {
			let n = e / 16 * Math.PI * 2 + Math.PI / 16, r = e % 2 == 0;
			t.push(X(Y(r ? .55 : .36, r ? 1.25 : .8, .06, .03, { top: [.3, 1] }), r ? J.limeDeep : J.groove, {
				p: [
					Math.cos(n) * (r ? 3.95 : 3.85),
					Math.sin(n) * (r ? 3.95 : 3.85),
					.47
				],
				r: [
					0,
					0,
					n - Math.PI / 2
				],
				grime: 0
			})), t.push(X(Na(.1, .6, .06), J.goldLeaf, {
				p: [
					Math.cos(n) * 2.95,
					Math.sin(n) * 2.95,
					.47
				],
				r: [
					0,
					0,
					n - Math.PI / 2
				],
				fx: Ka,
				grime: 0
			}));
		}
		t.push(Ja(-3.3, 3.3, .4, .8, .3), Ja(3.8, -2.4, .45, .6, .35, J.mossLit), qa(-3.9, 2.8, .45, 1.5, .35), qa(4.3, 1.6, .4, .9, .28)), e.seal = za(t);
	}
	e.block = za([X(Y(1, 1, 7, .06), 16777215, {
		tone: .05,
		grime: .1
	})]);
	{
		let t = new C();
		t.moveTo(-.22, .5), t.lineTo(.22, .5), t.lineTo(.22, 0), t.lineTo(.5, 0), t.lineTo(0, -.55), t.lineTo(-.5, 0), t.lineTo(-.22, 0), t.closePath(), e.arrow = new D(t);
	}
	return Xa = e, e;
}
function Qa(e, t) {
	let n = U({
		vertexColors: !0,
		rim: .3,
		sheen: .12
	}), r = {
		uSunC: { value: new be(e, .9) },
		uTop: { value: t },
		uGroove: { value: new F(J.groove) },
		uLeaf: { value: new F(J.goldLeaf) }
	}, i = n.onBeforeCompile, a = n.customProgramCacheKey;
	return n.onBeforeCompile = (e, t) => {
		i(e, t), Object.assign(e.uniforms, r), e.vertexShader = e.vertexShader.replace("#include <common>", "#include <common>\nattribute vec3 aCell; varying vec3 vCell; varying vec3 vLoc; varying vec3 vLocN;").replace("#include <begin_vertex>", "#include <begin_vertex>\n  vCell = aCell; vLoc = position; vLocN = normal;"), e.fragmentShader = e.fragmentShader.replace("#include <common>", "#include <common>\nvarying vec3 vCell; varying vec3 vLoc; varying vec3 vLocN; uniform vec2 uSunC; uniform float uTop; uniform vec3 uGroove, uLeaf;\nfloat cLine(float d, float w) { float a = fwidth(d) + 1e-4; return 1.0 - smoothstep(w - a, w + a, abs(d)); }\nfloat cHash(vec2 p) { return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }").replace("#include <color_fragment>", "#include <color_fragment>\n{\n  vec2 P = vCell.xy + vLoc.xy + 0.5;                                   // this texel's place on the intact court\n  float front = step(0.6, vLocN.z), top = step(0.6, vLocN.y);\n  float edge = min(0.5 - abs(vLoc.x), front > 0.5 ? 0.5 - abs(vLoc.y) : 3.5 - abs(vLoc.z));\n  float g = 0.0, leaf = 0.0;\n  if (vCell.z < 0.5) {\n    vec2 d = P - uSunC; float r = length(d), a = atan(d.y, d.x);\n    float rays = cLine((fract(a / 6.2831853 * 14.0 + 0.5) - 0.5) * r * 0.45, 0.04) * step(2.55, r) * step(r, 5.6);\n    float rings = cLine(r - 1.55, 0.05) + cLine(r - 2.45, 0.07) + cLine(r - 5.75, 0.06);\n    float disc = step(r, 1.4) * cLine(fract(a / 6.2831853 * 8.0) - 0.5, 0.18) * step(0.5, r);\n    g = front * clamp(rays + rings + disc, 0.0, 1.0) * step(P.y, uTop - 1.0);\n    float fy = P.y - (uTop - 1.0);\n    float fret = step(0.0, fy) * (cLine(fy - 0.58, 0.035) + step(fy, 0.58) * step(0.22, fy) * cLine(fract(P.x) - 0.5, 0.05));\n    leaf = front * cLine(fy - 0.12, 0.045);\n    g = max(g, front * fret);\n  } else if (vCell.z < 1.5) {\n    g = front * (cLine(vLoc.y, 0.04) + cLine(fract(P.x * 2.0) - 0.5, 0.06) * step(vLoc.y, 0.0) * step(-0.3, vLoc.y));\n  } else {\n    vec2 d = vLoc.xy; float r = length(d * vec2(1.0, 0.7));\n    g = front * (cLine(r - 0.32, 0.03) + cLine((fract(atan(d.y, d.x) / 6.2831853 * 8.0) - 0.5) * r, 0.02) * step(0.36, r) * step(r, 0.46));\n  }\n  // weathering: a darker stain creeping up from the joints, a few pits\n  float stain = (1.0 - smoothstep(0.0, 0.18, edge)) * 0.18 + step(0.93, cHash(floor(P * 7.0))) * 0.12;\n  float joint = 1.0 - smoothstep(0.0, 0.045, edge);\n  diffuseColor.rgb = mix(diffuseColor.rgb, uGroove, clamp(g, 0.0, 1.0) * 0.6);\n  diffuseColor.rgb = mix(diffuseColor.rgb, uLeaf, leaf * 0.8);\n  diffuseColor.rgb *= 1.0 - joint * (top > 0.5 ? 0.22 : 0.4) - stain * (1.0 - top * 0.5);\n}");
	}, n.customProgramCacheKey = () => "court-" + a(), n;
}
var $a = (e) => (e = Math.max(0, Math.min(1, e)), e * e * (3 - 2 * e)), eo = (e, t, n) => Math.max(t, Math.min(n, e)), to = new B(0, 1, 0), Z = (e, t, n, r, i, a = "fist", o = null) => (e.x = t, e.y = n, e.z = r, e.k = i, e.pose = a, e.arm = o, e), no = (e, t, n, r) => Z(e, t, n - ba.headH, ba.headZ, r), ro = [
	.98,
	.92,
	.86
], io = [
	.8,
	.76,
	.72
], ao = [
	1,
	.94,
	.88,
	.82,
	.78
], oo = 2 * (ro.length + 1 + io.length) + ao.length, so = class {
	constructor(e) {
		this.e = e;
		let t = Za(), n = e.F, r = e.cfg;
		this.mx = (r.floor[0] + r.floor[1] + 1) / 2;
		let i = this.mx;
		this.obj = new w(), this.obj.name = "warden", this.mat = Ba({
			rim: .6,
			spec: .08
		}), this.fx = this.mat.userData.fx;
		let a = (e, t = !0, n = this.obj) => {
			let r = new V(e, this.mat);
			return r.castShadow = t, n.add(r), r;
		};
		this.pivot = new B(i + ba.pivot[0], n + ba.pivot[1], ba.pivot[2]), this.torso = a(t.torso, !1), this.torso.rotation.order = "YXZ", this.neck = new w(), this.obj.add(this.neck), this.head = a(t.head), this.crown = a(t.crown, !0, this.head), this.crown.position.y = ba.headH, this.drums = new u(t.stone, this.mat, oo), this.drums.frustumCulled = !1, this.drums.castShadow = !0, this.obj.add(this.drums);
		for (let e = 0; e < oo; e++) this.drums.setColorAt(e, Ea.setHex(e >= oo - ao.length ? J.tealMid : [
			J.lime,
			J.limeMid,
			J.lime,
			J.limeDark,
			J.limeMid,
			J.lime,
			J.limeMid
		][e % 7]).multiplyScalar(.94 + .12 * Oa(e, 1, 2)));
		this.roll = Array.from({ length: oo }, (e, t) => Oa(t, 5, 9) * Math.PI * 2), this.arms = [this.drums], this.hands = [0, 1].map(() => {
			let e = new w(), n = {
				fist: new V(t.fist, this.mat),
				palm: new V(t.palm, this.mat),
				grip: new V(t.grip, this.mat)
			};
			for (let t in n) n[t].castShadow = !0, n[t].visible = !1, e.add(n[t]);
			return this.obj.add(e), {
				g: e,
				m: n,
				pos: new B(),
				pose: "fist",
				wrist: new B()
			};
		}), this.sealMat = Ba({
			rim: .2,
			spec: 0,
			crown: 16763256
		}), this.seal = new V(t.seal, this.sealMat), this.seal.position.set(i, n + 7.4, -10.75), this.obj.add(this.seal), this.headPos = new B(i + ba.restHead[0], n + ba.restHead[1], ba.restHead[2]);
		for (let [e, t] of this.hands.entries()) t.pos.set(i + (e ? 1 : -1) * ba.restHand[0], n + ba.restHand[1], ba.restHand[2]);
		this.lean = new B(), this.lift = 0, this.shiftX = 0, this.shiftZ = 0, this.crumble = 0, this.lastT = -1, this.glow = 0, this.kindle = 0, this._ht = {
			x: 0,
			y: 0,
			z: 0,
			k: 4,
			pose: "fist",
			arm: null
		}, this._hd = {
			x: 0,
			y: 0,
			z: 0,
			k: 4,
			pose: "fist",
			arm: null
		}, this._a = new B(), this._b = new B(), this._c = new B(), this._d = new B(), this._e = new B(), this._f = new B(), this._s = new B(), this._m = new xe(), this._qq = new s(), this._qr = new s(), this.cols = [];
		for (let e = r.collapse[0]; e <= r.collapse[1]; e++) this.cols.push(e);
		this.lidCells = [];
		for (let [e, t] of r.lids) for (let n = e; n <= t; n++) this.lidCells.push(n);
		let o = this.cols.length * n + this.lidCells.length + 1, c = t.block.clone(), l = new Float32Array(o * 3);
		this.blocks = new u(c, Qa(i, n), o), this.blocks.receiveShadow = !0, this.blocks.frustumCulled = !1, this.obj.add(this.blocks);
		let f = 0;
		for (let e of this.cols) for (let t = 0; t < n; t++) {
			let r = Oa(e, t, 3.3);
			Ea.setHex(t === n - 1 ? J.court : (e * 3 + t) % 4 ? J.courtMid : J.courtDark).multiplyScalar(.93 + r * .1), this.blocks.setColorAt(f, Ea), l.set([
				e,
				t,
				0
			], f * 3), f++;
		}
		for (let e = 0; e < this.lidCells.length; e++) this.blocks.setColorAt(f, Ea.setHex(e % 2 ? J.courtMid : J.courtDark)), l.set([
			this.lidCells[e],
			n + 3,
			1
		], f * 3), f++;
		this.blocks.setColorAt(f, Ea.setHex(J.limeMid)), l.set([
			r.door[0],
			n,
			2
		], f * 3), c.setAttribute("aCell", new d(l, 3)), this.ringMat = new N({
			color: J.goldLight,
			transparent: !0,
			opacity: 0,
			depthWrite: !1,
			blending: 2
		}), this.ring = new V(new g(1.05, 1.6, 32), this.ringMat), this.ring.rotation.x = -Math.PI / 2, this.ring.visible = !1, this.obj.add(this.ring), this.arrowMat = new N({
			color: z.glyphGlow,
			transparent: !0,
			opacity: 0,
			depthWrite: !1
		}), this.arrow = new V(t.arrow, this.arrowMat), this.arrow.visible = !1, this.arrow.scale.setScalar(1.3), this.obj.add(this.arrow);
	}
	headTarget(e) {
		let t = this.e, n = da, r = t.F, i = this.mx, a = t.state, o = t.st, s = this._ht, c = r + ba.restHead[1], l = ba.restHead[2], u = (n.crown2.x0 + n.crown2.x1) / 2;
		switch (a) {
			case "dormant": return Z(s, i, r + 3.4, -7.3, 3);
			case "intro": return o < (t.introLen < 5 ? .5 : 2.6) ? Z(s, i, r + 3.4, -7.3, 2) : Z(s, i, c, l, 2);
			case "raise":
			case "track":
			case "lock": return Z(s, i - eo((t.fx - i) * .35 + (t.fx >= i ? 1.1 : -1.1), -2.6, 2.6), c, l, 3);
			case "slam": return Z(s, i + (t.fx - i) * .2, c, l, 6);
			case "plant": return no(s, t.fx, r + n.crown1.top, 9);
			case "release": return no(s, t.fx, r + n.crown1.top + Math.min(1.2, o * 3), 6);
			case "hit1": return o < .5 ? no(s, t.fx, r + n.crown1.top + .6, 14) : Z(s, i, c, l, 4);
			case "stell": return Z(s, i + (t.sx - i) * .1, c, l, 3);
			case "lurch":
			case "vuln2": return no(s, u, r + n.crown2.top, 7);
			case "hit2": return o < .5 ? no(s, u, r + n.crown2.top + .6, 14) : Z(s, i, c, l, 4);
			case "lean":
			case "vuln3":
			case "ungrip":
			case "hit3": {
				let e = t.gside < 0 ? t.cfg.crown3[0] : t.cfg.crown3[1], i = a === "hit3" ? o < .6 ? .7 : .2 : a === "ungrip" ? Math.min(1.5, o * 3) : 0;
				return no(s, (e[0] + e[1]) / 2, r + n.crown3.top + i, a === "lean" ? 8 : 6);
			}
			case "gtell": return Z(s, i + t.gside * 1.2, c, l, 4);
			case "trans12": return Z(s, i, c + 1.1 + Math.sin(e * 20) * .08 * (o > .3 && o < 1.2), l - .3, 5);
			case "trans23": return Z(s, i, c + .5 + (o > 1.2 && o < 1.6 ? -1.2 : 0), l + .4, 5);
			case "defeat": {
				let e = $a((o - 1.2) / 2.5);
				return Z(s, i, c - e * 16, l - e * 2, 3);
			}
			case "done": return Z(s, i, r - 12, -9, 3);
			default: return Z(s, i, c, l, 4);
		}
	}
	handTarget(e, t) {
		let n = this.e, r = da, i = n.F, a = this.mx, o = n.state, s = n.st, c = e ? 1 : -1, l = this._hd, u = a + c * ba.restHand[0], d = i + ba.restHand[1], f = ba.restHand[2];
		if (o === "dormant" || o === "intro" && s < (n.introLen < 5 ? .3 : 2.6)) return Z(l, a + c * 7.9, i + 5.4, -9.75, 3, "palm");
		if (o === "intro") return Z(l, u, d, f, 3);
		if (o === "trans12") return Z(l, a + c * 3, i + 3.4 + (s > .4 && s < 1.4 ? Math.abs(Math.sin(s * 9)) * .8 : 0), -4.6, 8);
		if (n.phase === 1 || o === "hit1") {
			if (c !== (n.fx >= a ? 1 : -1)) return Z(l, u, d, f, 4);
			let e = i + 5.6;
			switch (o) {
				case "raise": return Z(l, n.fx, i - 2 + (e - i + 2) * $a(s / r.raise), -2 + 2 * $a(s / r.raise), 10);
				case "track": return Z(l, n.fx, e, 0, 12);
				case "lock": return Z(l, n.fx + Math.sin(t * 188) * .06, e, 0, 40);
				case "slam": return Z(l, n.fx, i + (e - i) * Math.max(0, (n.fist.y - i) / r.hover), 0, 1e3);
				case "plant": return Z(l, n.fx, i, 0, 1e3);
				case "release": return Z(l, n.fx + Math.sin(t * 150) * .05, i, 0, 1e3);
				case "hit1": return s < .6 ? Z(l, n.fx, i, 0, 1e3) : Z(l, u, d, f, 5);
				default: return Z(l, u, d, f, 4);
			}
		}
		if (n.phase === 2) {
			if (c !== (n.sdir < 0 ? 1 : -1)) return Z(l, u, d, f, 4);
			switch (o) {
				case "stell": return Z(l, n.sx, i - r.palmH + r.palmH * $a(s / Math.min(.5, r.sweepTell[Math.min(1, n.cycle)] * n.tele)) + Math.sin(t * 90) * .03, 0, 1e3, "palm", "plunge");
				case "sweep":
				case "crash":
				case "lurch":
				case "vuln2": return Z(l, n.sx, i, 0, 1e3, "palm", "plunge");
				case "recover2": return Z(l, n.sx, i - r.palmH * $a(s / .3), 0, 1e3, "palm", s < .3 ? "plunge" : null);
				default: return Z(l, u, d, f, 4);
			}
		}
		if (n.phase === 3) {
			if (c === n.gside) {
				let e = n.gside < 0 ? n.cfg.hands[0] : n.cfg.hands[1], a = (e[0] + e[1] + 1) / 2;
				if (o === "gtell") {
					let e = 1 - $a(s / (r.gripTell * n.tele));
					return Z(l, a, i + 6 + 3 * e, -3 * e, 14, "grip");
				}
				return n.isStamped("hand") ? Z(l, a + (o === "ungrip" || o === "unhit3" ? Math.sin(t * 60) * .04 : 0), i + 6, 0, 1e3, "grip") : Z(l, a, i + 8, -3, 6, "grip");
			}
			let e = n.sweep3;
			return e && e.state === "tell" ? Z(l, e.x, i - r.palmH + r.palmH * $a(e.t / Math.min(.5, r.sweepTell[1] * n.tele)), 0, 1e3, "palm") : e ? Z(l, e.x, i, 0, 1e3, "palm") : Z(l, a + c * 4.4, i - 2.9, -7.3, 4);
		}
		if (o === "trans23") return s > 1 && s < 1.7 ? Z(l, c < 0 ? 77.5 : 94.5, i + .2 + Math.max(0, 1.3 - s) * 20, -1.6, 20) : Z(l, a + c * 5.2, i + 4.6, -4.8, 6);
		if (o === "defeat" || o === "done") {
			let e = $a((s - 1.2) / 2.5);
			return Z(l, a + c * 6, i + 1 - e * 16, -5, 3);
		}
		return Z(l, u, d, f, 4);
	}
	sync(e, t) {
		let n = this.e, r = n.F, i = this.mx, a = n.state, o = n.st, s = this.lastT < 0 ? 1e9 : t - this.lastT, c = Math.min(.1, Math.max(0, s));
		this.lastT = t;
		let l = s > .25 || s < 0, u = (e) => e >= 1e3 || l ? 1 : 1 - Math.exp(-c * e), d = a === "done", f = this.headTarget(t), p = u(f.k);
		this.headPos.x += (f.x - this.headPos.x) * p, this.headPos.y += (f.y - this.headPos.y) * p, this.headPos.z += (f.z - this.headPos.z) * p;
		let m = n.game.t - n.lastHitT, h = m < .15 ? m / .15 * -.44 : m < 1.4 ? -.44 * (1 - $a((m - .15) / 1.25)) + Math.sin(t * 17) * .04 * (1 - m / 1.4) : 0, g = a === "dormant" || a === "intro" && o < (n.introLen < 5 ? .5 : 1.6) ? .3 : 0;
		this.head.position.copy(this.headPos), this.head.rotation.set(h + g, a === "gtell" ? -n.gside * .3 * $a(o / .3) : 0, a === "gtell" ? -n.gside * .2 * $a(o / .3) : 0);
		let _ = null;
		for (let e = 0; e < 2; e++) {
			let n = this.hands[e], r = this.handTarget(e, t), i = u(r.k);
			n.pos.x += (r.x - n.pos.x) * i, n.pos.y += (r.y - n.pos.y) * i, n.pos.z += (r.z - n.pos.z) * i, n.pose !== r.pose && (n.m[n.pose].visible = !1, n.pose = r.pose), n.plunge = r.arm === "plunge", n.plunge && (_ = n.pos.x);
		}
		let v = this.headPos.x - i, y = this.headPos.z - ba.restHead[2], b = this.headPos.y - r - ba.restHead[1], x = n.phase === 3 ? .44 : .3, S = eo(y * .06 - b * .025, -.15, .36), C = eo(-v * .05, -x, x), w = eo(v * .022, -.2, .2), T = 0;
		if (_ !== null && (C += eo(-(_ - i) * .012, -.12, .12), S += .1), a === "dormant" || a === "intro") {
			let e = a === "dormant" ? 0 : n.introLen < 5 ? $a(o / 1.2) : $a((o - 2.6) / 1.1);
			T = -1.1 * (1 - e), S += .2 * (1 - e);
		} else if (a === "trans12") {
			let e = Math.min(1, o * 2) * (1 - $a((o - 1.8) / .6));
			T = .9 * e, S -= .14 * e;
		} else if (a === "defeat" || d) {
			let e = d ? 1 : $a((o - 1.2) / 2.5);
			T = 2.8 * (1 - e) - 16 * e, S += .35 * e, C += .12 * e;
		} else n.phase === 3 && (T = 2.8);
		m < 1.4 && a !== "defeat" && (S -= .12 * (1 - $a(m / 1.4)) + Math.sin(t * 23) * .015 * (1 - m / 1.4));
		let E = a === "dormant" || a === "defeat" || d ? 0 : Math.sin(t * 1.25) * .07, D = n.phase <= 2 && a !== "trans23", O = n.phase === 3, k = D ? eo(v * ba.shift[0], -ba.shift[2], ba.shift[2]) : O ? eo(v * .4, -2.4, 2.4) : 0, A = D ? eo(y * ba.shift[1], 0, ba.shift[3]) : 0, j = u(5);
		this.lean.x += (S - this.lean.x) * j, this.lean.y += (w - this.lean.y) * j, this.lean.z += (C - this.lean.z) * j, this.shiftX += (k - this.shiftX) * j, this.shiftZ += (A - this.shiftZ) * j, this.lift += (T - this.lift) * (a === "defeat" || d ? 1 : u(4)), this.torso.position.set(this.pivot.x + this.shiftX, this.pivot.y + this.lift + E, this.pivot.z + this.shiftZ), this.torso.rotation.set(this.lean.x, this.lean.y, this.lean.z), this.torso.updateMatrix();
		let M = this.torso.matrix;
		this.crumble = a === "defeat" ? $a((o - .9) / 2.4) : +!!d;
		let ee = this._a.set(0, ba.collar - .35, .15).applyMatrix4(M), N = this._b.copy(this.headPos).setY(this.headPos.y + .25);
		this.chain(ee, N, ao, .62, oo - ao.length);
		let P = 0;
		for (let e = 0; e < 2; e++) {
			let t = this.hands[e], i = e ? 1 : -1, a = this._c.set(i * ba.shoulder[0], ba.shoulder[1], ba.shoulder[2]).applyMatrix4(M), o = t.pose === "palm" ? (n.phase === 3 ? n.sweep3?.dir ?? 1 : n.sdir) < 0 ? -1 : 1 : i;
			t.plunge ? t.wrist.set(this.torso.position.x + i * ba.plunge[0], r + ba.plunge[1], ba.plunge[2]) : t.wrist.set(t.pos.x, t.pos.y + (t.pose === "palm" ? .95 : 1.2), t.pos.z - (t.pose === "palm" ? 1 : 1.75)), P = this.arm(a, t.wrist, i, P), t.g.position.copy(t.pos), t.g.scale.x = o, t.m[t.pose].visible = !d;
		}
		this.drums.instanceMatrix.needsUpdate = !0, this.drums.visible = this.torso.visible = this.head.visible = !d;
		let te = a === "dormant" ? 0 : a === "intro" ? $a((o - (n.introLen < 5 ? .5 : 1.6)) / .6) : a === "defeat" ? Math.max(0, 1 - o / 1.2) : +!d;
		m < 1.4 && a !== "defeat" && (te = m < .2 ? 2 : Math.sin(t * 24) > 0 ? .35 : .9);
		let ne = Math.max(0, te - 1);
		this.fx.uFx1.value = Math.min(1, te) * 1.1 + ne * 1.6, this.fx.uFxCol1.value.setHex(J.eyeGlow).lerp(Ea.setRGB(1, 1, 1), ne);
		let re = n.crown.isEnemy;
		this.glow += ((re ? .55 + .35 * Math.sin(t * Math.PI * 8) : .08) - this.glow) * u(18);
		let ie = m < .25 ? 1 - m / .25 : 0;
		this.fx.uFx0.value = re ? .3 + this.glow * 1.4 : .05 + (a === "intro" ? this.kindle * .35 : 0), this.fx.uFx2.value = this.glow * .9 + ie * 1.6, this.fx.uFxCol2.value.setHex(J.gold).lerp(Ea.setRGB(1, 1, 1), ie), this.crown.visible = !(a === "defeat" && o > .9) && !d;
		let F = a === "dormant" ? 0 : a === "intro" ? o < .8 ? 0 : o < 2.2 ? $a((o - .8) / .5) * 2.6 : 2.6 - $a((o - 2.2) / 2.4) * 2.45 : a === "defeat" || d ? .5 : .15;
		this.kindle += (F - this.kindle) * u(6), this.sealMat.userData.fx.uFx2.value = this.kindle, this.sealMat.userData.fx.uFx0.value = this.fx.uFx0.value * .7, this.syncMasonry(t);
		let I = a === "lock", ae = a === "track" || a === "raise";
		this.ring.visible = I || ae, this.ring.visible && (this.ring.position.set(n.fx, r + .04, .2), this.ringMat.opacity = I ? .55 + .45 * (Math.sin(t * Math.PI * 8) > 0 ? 1 : .2) : .18, this.ringMat.color.setHex(I ? J.goldLight : 3811872), this.ringMat.blending = I ? 2 : 1);
		let L = n.game.t - (n.armorT ?? -99);
		if (this.arrow.visible = n.phase === 3 && L < da.armorGlyph.t && n.armoredShows <= da.armorGlyph.shows, this.arrow.visible) {
			let [e, i] = n.gside < 0 ? n.cfg.crown3[0] : n.cfg.crown3[1];
			this.arrow.position.set((e + i) / 2, r + da.crown3.top + 2.2 + Math.sin(t * 8) * .12, .4), this.arrowMat.opacity = Math.min(1, (da.armorGlyph.t - L) * 4);
		}
	}
	drum(e, t, n, r, i) {
		if (this._qq.setFromUnitVectors(to, n).multiply(this._qr.setFromAxisAngle(to, this.roll[e])), this.crumble > 0) {
			let n = this.crumble, r = Oa(e, 2.7, 4.1);
			t.x += (r - .5) * 5 * n, t.y -= n * n * (5 + 12 * r), t.z -= n * 2 * r, this._qq.multiply(this._qr.setFromAxisAngle(Ta.set(1, 0, r - .5).normalize(), n * (2 + 4 * r)));
		}
		this._m.compose(t, this._qq, this._s.set(i, r, i)), this.drums.setMatrixAt(e, this._m);
	}
	chain(e, t, n, r, i) {
		let a = this._d.subVectors(t, e), o = a.length(), s = n.length;
		o < 1e-4 ? a.set(0, 1, 0) : a.multiplyScalar(1 / o);
		let c = Math.min(r, o / s), l = o / s;
		for (let t = 0; t < s; t++) this.drum(i + t, this._e.copy(e).addScaledVector(a, t * l + (l - c) / 2), a, Math.max(.02, c), n[t]);
		return i + s;
	}
	arm(e, t, n, r) {
		let i = ba.upper, a = ba.fore, o = this._b.copy(e), s = this._a.copy(t), c = this._f, l = this._d.subVectors(s, o), u = Math.max(.5, l.length());
		if (l.multiplyScalar(1 / u), u >= i + a) c.copy(o).addScaledVector(l, i * u / (i + a));
		else {
			let e = Math.max(u, Math.abs(i - a) + .1), t = eo((i * i + e * e - a * a) / (2 * i * e), -1, 1), r = Math.sqrt(1 - t * t), s = this._e.set(n, -.45, -.7);
			s.addScaledVector(l, -s.dot(l)).normalize(), c.copy(o).addScaledVector(l, i * t).addScaledVector(s, i * r);
		}
		let d = this.chain(o, c, ro, i / ro.length, r), f = this._c.subVectors(c, o).normalize(), p = this._e.subVectors(s, c).normalize(), m = f.add(p);
		return m.lengthSq() < 1e-6 && m.copy(p), m.normalize(), this.drum(d++, this._d.copy(c).addScaledVector(m, -.55), m, 1.1, 1.08), this.chain(c, s, io, a / io.length, d);
	}
	syncMasonry(e) {
		let t = this.e, n = t.F, r = t.game.map, i = t.cfg, a = t.game.t, o = 0;
		for (let e of this.cols) {
			let i = 0, s = !0, c = 0;
			if (r.get(e, n - 2) !== H.BOSS) {
				let n = t.fallen?.[e], r = n === void 0 ? 9 : a - n;
				i = -22.5 * r * r, c = r * 1.3 * (e % 2 ? 1 : -1), s = i > -40;
			} else t.reformed?.[e] !== void 0 && (i = -(1 - $a((a - t.reformed[e]) / .45)) * 18);
			for (let t = 0; t < n; t++) Sa.setFromEuler(Ca.set(c * .08 * (t - 3), 0, c * (.3 + t * .1))), xa.compose(wa.set(e + .5 + (c ? Math.sin(t * 2.1 + e) * -i * .02 : 0), t + .5 + i * (1 + (n - t) * .04), -2.1), Sa, s ? Ta.set(1, 1, 1) : Ta.set(0, 0, 0)), this.blocks.setMatrixAt(o++, xa);
		}
		Sa.identity();
		for (let e of this.lidCells) {
			let t = r.get(e, n + 3) === H.BOSS;
			xa.compose(wa.set(e + .5, n + 3.5, -2.1), Sa, t ? Ta.set(1, 1, 1) : Ta.set(0, 0, 0)), this.blocks.setMatrixAt(o++, xa);
		}
		let s = r.get(i.door[0], n) === H.BOSS;
		this.doorK = s ? Math.min(1, (this.doorK ?? 0) + .12) : 0;
		let c = (1 - $a(this.doorK)) * 3;
		xa.compose(wa.set((i.door[0] + i.door[1] + 1) / 2, n + 1.5 + c, -.45), Sa, s ? Ta.set(i.door[1] - i.door[0] + 1, 3, 3.7 / 7) : Ta.set(0, 0, 0)), this.blocks.setMatrixAt(o++, xa), this.blocks.instanceMatrix.needsUpdate = !0;
	}
}, co = (e) => Object.freeze(e), lo = co({
	sky: co({
		zenith: 3029624,
		mid: 7170726,
		horizon: 15246734,
		warm: 16751698,
		warmHi: 16762247,
		coolLo: 14193294,
		coolHi: 9405629,
		glow: 16752970,
		core: 16773320,
		cloudLit: 16764836,
		cloudShade: 9271204
	}),
	fog: 12753568,
	fogMid: 5984124,
	fogWarm: 16756842,
	hemiSky: 11775712,
	hemiGround: 6968390,
	hemi: 1.1,
	sun: 16766632,
	sunI: 2.6,
	sea: co({
		trough: 8220312,
		body: 13216184,
		lit: 16768180,
		gold: 16756322,
		deep: 5064562
	}),
	masonry: co({
		uMStoneCool: 11906457,
		uMStoneWarm: 13679510,
		uMStoneDark: 10128503,
		uMStoneSlate: 11182477,
		uMJoint: 4140580,
		uMMossDk: 5071161,
		uMMossLit: 8229712,
		uMLichen: 14735028
	}),
	grass: co({
		uGDeep: 4020780,
		uGMid: 7244350,
		uGLit: 12632684,
		uGMoss: 5797962,
		uGBack: 3164463,
		uGSkirt: 5204790,
		uGOlive: 7105082
	}),
	wall: co({
		lit: 9931902,
		mid: 8616558,
		dark: 7103579,
		deep: 5524808,
		trim: 10918534
	}),
	backZ: -11,
	wallTop: 8.2,
	sideDepth: -2.3,
	floorZ: -2.3,
	plinthTop: -2.9,
	clear: 22
}), uo = (e) => {
	let t = Math.sin(e * 127.1 + 311.7) * 43758.5453;
	return t - Math.floor(t);
}, fo = ya, po = lo.wall;
function mo(e, t, n, r, i) {
	let a = (i, a, o, s) => e.push(X(Na(i, a, .08), po.deep, {
		p: [
			t + o,
			n + s,
			r
		],
		grime: 0,
		tone: .04
	}));
	if (i === 0) a(.9, .12, -.2, -.3), a(.12, .5, .2, -.1), a(.6, .12, .44, .1), a(.12, .34, -.6, -.18), a(.4, .12, -.4, .3);
	else if (i === 1) {
		e.push(X(Pa([
			[.2, 0],
			[.3, 0],
			[.3, .06],
			[.2, .06]
		], 10), po.deep, {
			p: [
				t,
				n,
				r
			],
			r: [
				Math.PI / 2,
				0,
				0
			],
			grime: 0
		}));
		for (let e = 0; e < 8; e++) {
			let t = e / 8 * Math.PI * 2;
			a(.07, .2, Math.cos(t) * .45, Math.sin(t) * .45);
		}
	} else for (let e = 0; e < 3; e++) a(.34, .08, -.5 + e * .5, .18), a(.34, .08, -.5 + e * .5, -.18), a(.08, .36, -.67 + e * .5, 0), a(.08, .36, -.33 + e * .5, 0);
}
function ho(e, { x0: t, x1: n, y0: r, y1: i, z: a, d: o = 1.2, seed: s = 1, holes: c = [], shade: l = () => 1, cols: u = [
	po.mid,
	po.lit,
	po.dark
] }) {
	let d = r, f = 0;
	for (; d < i - .001;) {
		let r = Math.min(i - d, f % 2 ? 1.05 : 1.3), p = t + (f % 2 ? -.9 : 0), m = 0;
		for (; p < n - .001;) {
			let i = uo(s * 31 + f * 7.13 + m * 1.71), h = 1.7 + i * 1.5, g = Math.max(t, p), _ = Math.min(n, p + h);
			if (p += h, m++, _ - g < .05) continue;
			let v = (g + _) / 2, y = d + r / 2;
			if (c.some(([e, t, n, r]) => v > e && v < t && y > n && y < r)) continue;
			let b = new F(u[Math.floor(i * 7.7) % u.length]).multiplyScalar(l(v, y) * (.93 + .1 * uo(i * 91 + 3)));
			e.push(X(Y(_ - g, r, o, .09, { chip: s * 13 + f * 3 + m }), b.getHex(), {
				p: [
					v,
					y,
					a - o / 2 + (uo(i * 17) - .5) * .08
				],
				tone: .07,
				grime: .12,
				moss: .1,
				seed: f + m
			})), _ - g > 2.1 && r > 1.2 && uo(i * 53 + 1) < .2 && mo(e, v, y, a + .02, Math.floor(uo(i * 7 + 2) * 3));
		}
		d += r, f++;
	}
}
function go(e) {
	let t = e.y, n = (e.floor[0] + e.floor[1] + 1) / 2, r = e.door[1] + 1, i = e.floor[1] + 1, a = lo, o = a.backZ, s = t + a.wallTop, c = [], l = (e, r) => (.8 + .2 * Math.min(1, Math.max(0, (r - t + 2) / 10))) * (1 - .14 * Math.max(0, 1 - Math.abs(e - n) / 7.5)), u = [[
		r + .8,
		r + 4.9,
		t + 1.2,
		t + 6
	], [
		i - 4.9,
		i - .8,
		t + 1.2,
		t + 6
	]];
	ho(c, {
		x0: r - 2,
		x1: i + 2,
		y0: t - 3.2,
		y1: s,
		z: o,
		d: 1.4,
		seed: 3,
		holes: u,
		shade: l
	});
	for (let [e, t, n, r] of u) {
		let i = t - e;
		c.push(X(Y(i + 1.2, .8, 1.7, .1, { chip: e }), po.trim, {
			p: [
				(e + t) / 2,
				r + .4,
				o - .6
			],
			hull: .05
		})), c.push(X(Y(i * .62, .55, 1.5, .08), po.dark, { p: [
			(e + t) / 2,
			r - .27,
			o - .7
		] })), c.push(X(Y(i + .6, .35, 1.9, .08), po.dark, {
			p: [
				(e + t) / 2,
				n - .17,
				o - .55
			],
			hull: .05
		}));
		for (let i of [e, t]) c.push(X(Y(.5, r - n, 1.6, .08, { chip: i }), po.lit, {
			p: [
				i + (i === e ? -.25 : .25),
				(n + r) / 2,
				o - .62
			],
			hull: .05
		}));
		c.push(X(Fa(.5, 1), fo.moss, {
			p: [
				e + .6,
				n + .05,
				o - .2
			],
			s: [
				1.3,
				.35,
				.9
			],
			grime: -.3
		}));
	}
	c.push(X(Y(i - r + 4.4, .62, 2.1, .12), po.trim, {
		p: [
			n,
			s + .31,
			o - .35
		],
		hull: .05,
		moss: .25
	})), c.push(X(Y(i - r + 4, .3, 1.7, .06), po.deep, { p: [
		n,
		s - .12,
		o + .05
	] }));
	for (let e = r - 1.2, t = 0; e < i + 1.5; e += 2.4, t++) {
		if (Math.abs(e - n) < 6.2) continue;
		let r = 1 + .25 * uo(t + 4);
		c.push(X(Y(1.2, r, 1.4, .12, { chip: t + 50 }), po.mid, {
			p: [
				e,
				s + .62 + r / 2,
				o - .5
			],
			hull: .045,
			moss: .3,
			seed: t
		}));
	}
	for (let e of [-1, 1]) {
		let r = n + e * 7.9;
		for (let n = 0; n < 5; n++) {
			let i = t - 8 + n * 3.6;
			c.push(X(Y(2.2, 3.6, 1, .14, { chip: 70 + n + e }), n % 2 ? po.mid : po.lit, {
				p: [
					r,
					i + 1.8,
					o + .5
				],
				hull: .05,
				tone: .08,
				grime: .18
			})), c.push(X(Na(1.2, .18, .1), fo.groove, { p: [
				r,
				i + 2.8,
				o + 1.02
			] }));
		}
		c.push(X(Y(2.8, .7, 1.5, .12), po.trim, {
			p: [
				r,
				t + 10.25,
				o + .55
			],
			hull: .05
		})), c.push(X(Y(2.2, .9, 1.2, .12), po.mid, {
			p: [
				r,
				t + 11.05,
				o + .5
			],
			hull: .05,
			moss: .4
		})), c.push(X(Pa([
			[0, 0],
			[.62, 0],
			[.7, .12],
			[.62, .26],
			[0, .3]
		], 12), po.trim, {
			p: [
				r,
				t + 11.05,
				o + 1.1
			],
			r: [
				Math.PI / 2,
				0,
				0
			],
			hull: .04
		})), c.push(X(Fa(.6, 1), fo.mossLit, {
			p: [
				r - e * .4,
				t + 11.55,
				o + .6
			],
			s: [
				1.2,
				.4,
				.9
			],
			grime: -.3
		}));
	}
	for (let e of [-1, 1]) {
		let n = e < 0 ? r : i, l = t - 3.2, u = 0;
		for (; l < s - .001;) {
			let r = Math.min(s - l, u % 2 ? 1.05 : 1.3), i = a.sideDepth + (u % 2 ? .8 : 0), d = 0;
			for (; i > o - 1.4 + .001;) {
				let a = uo(u * 5.3 + d * 2.9 + e * 11), s = Math.min(i - (o - 1.4), 1.8 + a * 1.3), f = new F([
					po.mid,
					po.lit,
					po.dark
				][Math.floor(a * 5.3) % 3]).multiplyScalar((e < 0 ? 1.45 : 1.15) * (.84 + .14 * Math.min(1, (l - t + 4) / 10)));
				c.push(X(Y(2.2, r, s, .09, { chip: u * 7 + d + e * 3 }), f.getHex(), {
					p: [
						n - e * 1.1,
						l + r / 2,
						i - s / 2
					],
					tone: .07,
					grime: .1,
					moss: .1
				})), i -= s, d++;
			}
			l += r, u++;
		}
		c.push(X(Y(2.8, .6, -o + a.sideDepth + 1.6, .1), po.trim, {
			p: [
				n - e * 1,
				s + .3,
				(a.sideDepth + o - 1.4) / 2
			],
			hull: .05,
			moss: .3
		}));
	}
	for (let [n, s] of [[r, e.collapse[0] + 1], [e.collapse[1], i]]) for (let e = a.floorZ, r = 0; e > o - .5; r++) {
		let i = Math.min(e - (o - .5), 2 + .6 * uo(r + n));
		for (let a = n, o = 0; a < s - .001; o++) {
			let l = Math.min(s - a, 2.2 + .8 * uo(o * 3.1 + r + n));
			c.push(X(Y(l, 3, i, .08, { chip: o * 5 + r + n }), [fo.courtDark, fo.limeMid][(o + r) % 2], {
				p: [
					a + l / 2,
					t - 1.5,
					e - i / 2
				],
				tone: .06,
				grime: .35,
				moss: .06
			})), a += l;
		}
		e -= i;
	}
	for (let [n, r] of [[e.hands[0][0] - 2, e.hands[0][0]], [e.hands[1][1] + 1, e.hands[1][1] + 3]]) c.push(X(Y(r - n, 5, 3.3, .1, { chip: n }), po.lit, {
		p: [
			(n + r) / 2,
			t + 5.5,
			-2.3 - 1.65
		],
		tone: .07,
		grime: .15,
		moss: .2
	}));
	{
		let e = n - 5.6, r = n + 5.6, i = -5.9, s = o, l = t + a.plinthTop;
		c.push(X(Y(r - e + .6, .8, i - s + .4, .14), po.trim, {
			p: [
				n,
				l - .4,
				(i + s) / 2
			],
			hull: .06,
			moss: .3
		}));
		for (let t = 0; t < 9; t++) {
			let a = 2.2, o = l - .8 - (t + 1) * a, u = Math.min(1.4, t * .12);
			c.push(X(Y(r - e - .6 - u, a, i - s - .3, .14, { chip: 90 + t }), t % 2 ? po.dark : po.mid, {
				p: [
					n,
					o + a / 2,
					(i + s) / 2 - .1
				],
				tone: .08,
				grime: .2
			}));
		}
		for (let e = 0; e < 5; e++) c.push(X(Na(.2, 3.2, .12), fo.groove, {
			p: [
				n - 3.2 + e * 1.6,
				l - 3.4,
				-5.83
			],
			r: [
				0,
				0,
				(e - 2) * .22
			]
		}));
		for (let e of [
			n - 4.1,
			n + 3.3,
			n - .6
		]) c.push(X(Y(.3, 1.2 + uo(e) * 1.2, .12, .03, { top: [1.5, 1] }), fo.mossDark, {
			p: [
				e,
				l - 1.2,
				-5.7
			],
			grime: -.2
		}));
	}
	return za(c);
}
function _o(e, t, n) {
	let r = new xe(), i = new B(), a = new s(), o = new B(), c = new xe().makeScale(0, 0, 0), l = 0;
	return e?.group?.traverse((e) => {
		if (!e.isInstancedMesh || !/^env:(near|mid|back):.*(trunk|fig)/.test(e.name)) return;
		let s = 0;
		for (let l = 0; l < e.count; l++) e.getMatrixAt(l, r), r.decompose(i, a, o), Math.abs(i.x - t) < n * (24.8 - i.z) / 24.8 && (e.setMatrixAt(l, c), s++);
		s && (e.instanceMatrix.needsUpdate = !0, e.computeBoundingSphere(), l += s);
	}), l;
}
function vo({ scene: e, level: t, hemi: n, sun: r, atmosphere: i, layers: a, renderer: o }) {
	let s = lo, c = [], l = [], u = [], d = (t) => (e.add(t), c.push(t), t), f = (e, t) => {
		e?.value?.isColor && (l.push([e, e.value.clone()]), e.value.set(t));
	};
	Ge({
		waterY: a?.mistY ?? -3.5,
		sun: Ue,
		top: .36,
		falloff: .09,
		midCol: s.fogMid,
		warmCol: s.fogWarm,
		coolRange: [40, 170]
	});
	let p = e.fog?.color?.clone(), m = e.background?.isColor ? e.background.clone() : null;
	e.fog?.color?.set(s.fog), e.background?.isColor && e.background.set(s.fog);
	let h = {
		hemi: n.intensity,
		sun: r.intensity,
		sunColor: r.color.clone(),
		hemiSky: n.color.clone(),
		hemiGround: n.groundColor.clone()
	};
	n.color.set(s.hemiSky), n.groundColor.set(s.hemiGround), n.intensity = s.hemi, r.color.set(s.sun), r.intensity = s.sunI;
	let g = i?.sky?.uniforms;
	if (g) for (let [e, t] of Object.entries({
		uZenith: "zenith",
		uMid: "mid",
		uHorizon: "horizon",
		uWarm: "warm",
		uWarmHi: "warmHi",
		uCoolLo: "coolLo",
		uCoolHi: "coolHi",
		uSunGlow: "glow",
		uSunCore: "core",
		uCloudLit: "cloudLit",
		uCloudShade: "cloudShade"
	})) f(g[e], s.sky[t]);
	for (let e of i?.sea?.decks ?? []) {
		let t = e.material.uniforms;
		f(t.uTrough, s.sea.trough), f(t.uBody, s.sea.body), f(t.uLit, s.sea.lit), f(t.uGold, s.sea.gold), f(t.uDeep, s.sea.deep);
	}
	let _ = /* @__PURE__ */ new Set();
	e.getObjectByName("terrain")?.traverse((e) => {
		let t = e.material?.userData?.masonryUniforms;
		if (t && !_.has(t)) {
			_.add(t);
			for (let [e, n] of Object.entries(s.masonry)) f(t[e], n);
		}
	});
	let v = /* @__PURE__ */ new Set();
	e.getObjectByName("terrain")?.traverse((e) => {
		let t = e.material?.customProgramCacheKey?.();
		typeof t == "string" && t.startsWith("env-grass") && v.add(e.material);
	});
	let y = 0;
	u.push(() => {
		if (!(!v.size || y++ > 300)) for (let e of v) {
			let t = o?.properties?.get(e)?.uniforms;
			if (t?.uGMid) {
				for (let [e, n] of Object.entries(s.grass)) f(t[e], n);
				v.delete(e);
			}
		}
	});
	let b = t.def?.boss, x = {
		sanctumTris: 0,
		cleared: 0
	};
	if (b) {
		let e = (b.floor[0] + b.floor[1] + 1) / 2, t = Ba({
			rim: .3,
			spec: 0
		}), n = d(new V(go(b), t));
		n.name = "env-summit-sanctum", n.receiveShadow = !1, n.castShadow = !1, n.matrixAutoUpdate = !1, x.sanctumTris = n.geometry.attributes.position.count / 3, x.cleared = _o(a, e, s.clear);
	}
	return {
		updaters: u,
		stats: x,
		dispose() {
			for (let [e, t] of l) e.value.copy(t);
			n.intensity = h.hemi, r.intensity = h.sun, r.color.copy(h.sunColor), n.color.copy(h.hemiSky), n.groundColor.copy(h.hemiGround), p && e.fog && e.fog.color.copy(p), m && e.background?.isColor && e.background.copy(m);
			for (let t of c) e.remove(t), t.geometry?.dispose?.(), t.material?.dispose?.();
		}
	};
}
//#endregion
//#region .research/plataformgame/src/render/env/jungleEnvironment.js
function yo(e, t) {
	return t.set(e.position.x, e.position.y - 2.2, 0);
}
async function bo({ scene: e, level: t, camera: n, tier: r = "high", waterY: i = -3.2, renderer: a, focus: o } = {}) {
	let s = [], c = [], l = [], u = (t) => (e.add(t), l.push(t), t), d = new B(-.5, .75, .45).normalize(), f = new B(-.55, .42, -.72).normalize(), p = u(new S(z.hemiSky, z.hemiGround, 1.1)), m = new se(z.sunLight, 2.6);
	m.name = "env-sun", m.castShadow = !0;
	let h = r === "high" ? 2048 : r === "med" ? 1536 : 1024;
	m.shadow.mapSize.set(h, h), Object.assign(m.shadow.camera, {
		left: -16,
		right: 16,
		top: 12,
		bottom: -10,
		near: 1,
		far: 70
	}), m.shadow.bias = -6e-4, m.shadow.normalBias = .03, u(m), u(m.target);
	let g = new B();
	s.push(() => {
		let e = o ? o() : yo(n, g), t = 32 / h, r = Math.round(e.x / t) * t, i = Math.round(e.y / t) * t;
		m.target.position.set(r, i, 0), m.position.set(r + d.x * 30, i + d.y * 30, d.z * 30);
	}), s.push(() => {
		n.updateMatrixWorld(), Dn.uBackSunView.value.copy(f).transformDirection(n.matrixWorldInverse);
	});
	let _ = t?.def?.biome === "canopy" || t?.def?.biome === "summit", v = t.def?.biome === "undercroft" ? Nr(t) : null, b = t.def?.biome === "gorge", x = t.def?.biome === "sanctum", C = _ ? await sr({
		scene: e,
		level: t,
		camera: n,
		tier: r
	}) : await Zn({
		scene: e,
		level: t,
		camera: n,
		tier: r,
		waterY: i,
		vault: b ? fi() : x ? Gi(t) : Pr(v)
	});
	c.push(() => C.dispose());
	let w = await import("./chunks/waterfall.js").catch(() => null);
	w && C.waterfalls.forEach((e, t) => {
		if (b && e.x > Qr.x0 && e.x < Qr.x1) return;
		let n = w.createWaterfall({
			width: e.w,
			height: e.h,
			position: new B(e.x, e.y, e.z),
			seed: t + 1
		});
		u(n.group), s.push((e) => n.update(e));
	});
	let T = {
		scene: e,
		camera: n,
		tier: r,
		waterY: i,
		renderer: a,
		level: t,
		sunDir: d,
		visualSunDir: f,
		sun: m,
		hemi: p,
		layers: C.group,
		waterfalls: C.waterfalls.map((e) => ({
			x: e.x,
			z: e.z,
			w: e.w
		})),
		gaps: C.gaps,
		landmarks: C.landmarks,
		shadowFocus: o,
		mistY: C.mistY
	}, E = _ ? await import("./chunks/atmosphereCanopy.js").catch(() => null) : await import("./chunks/atmosphere.js").catch(() => null), D = _ ? E?.createCanopyAtmosphere : E?.createAtmosphere, O = D ? await D(T) : null;
	if (O) {
		s.push(...O.updaters ?? []), O.dispose && c.push(O.dispose);
		for (let e of C.shore.circles) O.addShoreCircle?.(e.x, e.z, e.r, 0);
		for (let e of C.shore.boxes) O.addShoreBox?.(e.x0, e.z0, e.x1, e.z1);
	}
	let k = new Set(O ? O.provides ?? [
		"sky",
		"water",
		"fog"
	] : []);
	if (k.has("fog") || (e.fog = new y(new F(z.fog).lerp(new F(z.skyHorizon), .3), 40, 230), e.background = new F(z.skyHorizon)), !k.has("sky")) {
		let e = await import("./chunks/sky.js").catch(() => null);
		if (e) {
			let t = e.createSky({ sunDir: f });
			u(t.mesh), s.push((e) => {
				t.mesh.position.x = n.position.x, t.mesh.updateMatrix(), t.update(e);
			});
		}
	}
	if (!k.has("water")) {
		let e = await import("./chunks/water.js").catch(() => null);
		if (e) {
			let n = t.width ?? t.map.w, r = e.createWater({
				width: n + 320,
				depth: 260,
				center: [n / 2, -90],
				y: i,
				shores: [],
				sunDir: f
			});
			u(r.mesh), s.push((e) => r.update(e));
		}
	}
	if (v) {
		let a = Hr({
			scene: e,
			level: t,
			camera: n,
			tier: r,
			waterY: i,
			hemi: p,
			sun: m,
			atmosphere: O,
			focus: o,
			vault: v
		});
		s.push(...a.updaters), c.push(() => a.dispose());
	}
	if (b) {
		let a = pi({
			scene: e,
			level: t,
			camera: n,
			tier: r,
			waterY: i,
			hemi: p,
			sun: m,
			focus: o
		});
		s.push(...a.updaters), c.push(() => a.dispose());
	}
	if (t.def?.biome === "causeway") {
		let a = yi({
			scene: e,
			level: t,
			camera: n,
			tier: r,
			waterY: i,
			hemi: p,
			sun: m,
			focus: o,
			atmosphere: O
		});
		s.push(...a.updaters), c.push(() => a.dispose());
	}
	if (t.def?.variant === "dusk") {
		let i = Ei({
			scene: e,
			level: t,
			camera: n,
			tier: r,
			hemi: p,
			sun: m,
			atmosphere: O,
			layers: C.group,
			focus: o
		});
		s.push(...i.updaters), c.push(() => i.dispose());
	}
	if (x) {
		let a = Zi({
			scene: e,
			level: t,
			camera: n,
			tier: r,
			waterY: i,
			hemi: p,
			sun: m,
			focus: o,
			atmosphere: O
		});
		s.push(...a.updaters), c.push(() => a.dispose());
	}
	if (t.def?.biome === "summit" && t.def?.variant !== "dusk") {
		let l = vo({
			scene: e,
			level: t,
			camera: n,
			tier: r,
			waterY: i,
			hemi: p,
			sun: m,
			focus: o,
			atmosphere: O,
			layers: C,
			renderer: a
		});
		s.push(...l.updaters), c.push(() => l.dispose());
	}
	let A = new Set(l);
	A.add(C.group);
	let j = gr(e, t, Rn, { owned: A });
	j && console.info(`[env] graded ${j} background kit props`), Sr(e, { owned: A });
	let M = 0;
	return s.push(() => {
		M > 150 || M++ % 30 == 0 && (gr(e, t, Rn, { owned: A }), Sr(e, { owned: A }));
	}), c.push(wr), {
		updaters: s,
		sunDir: d,
		visualSunDir: f,
		sun: m,
		hemi: p,
		stats: C.stats,
		layers: C,
		atmosphere: O,
		dispose() {
			for (let e of c) try {
				e();
			} catch (e) {
				console.warn("[env] dispose", e);
			}
			for (let t of l) Mr(t), e.remove(t);
		}
	};
}
//#endregion
//#region .research/plataformgame/src/render/env/bough.js
var xo = { "1-2": [
	[
		120,
		124,
		20,
		22
	],
	[
		216,
		225,
		7,
		9
	],
	[
		225,
		240,
		1,
		9
	]
] };
function So(e, t) {
	return !!xo[e]?.some(([e, n, r, i]) => t.x0 >= e && t.x1 <= n && t.yBottom >= r && t.yTop <= i);
}
function Co(e) {
	let t = e >>> 0 || 1;
	return () => (t = t * 1664525 + 1013904223 >>> 0) / 4294967296;
}
function wo(e, t) {
	let n = Math.floor(e), r = e - n, i = r * r * (3 - 2 * r), a = (e) => {
		let n = Math.sin((e + t * 17.13) * 127.1) * 43758.5453;
		return n - Math.floor(n);
	};
	return a(n) * (1 - i) + a(n + 1) * i;
}
function To(e, t, n) {
	let r = Math.cos(e), i = Math.sin(e), a = i > 0 ? 3.2 : 2.2, o = (e) => Math.sign(e) * Math.abs(e) ** (2 / a);
	return [o(r) * n, o(i) * t];
}
function Eo(e) {
	let t = [], n = [], r = [], i = Co(e.seed * 7919 + 17), a = (e.z0 + e.z1) / 2, o = (e.z1 - e.z0) / 2;
	if (e.column) {
		let i = (e.x0 + e.x1) / 2, s = (e.x1 - e.x0) / 2 + .08, c = e.freeB ? e.yBottom : e.deep ?? e.yBottom - .3, l = e.yTop - .06 - c, u = Math.max(2, Math.ceil(l / .5)), d = Math.min(1, s * 1.2, l * .3);
		for (let r = 0; r <= u; r++) {
			let f = c + l * r / u, p = e.freeB ? Math.min(1, (f - c) / d) : 1, m = p >= 1 ? 1 : .3 + .7 * Math.sqrt(Math.max(0, 1 - (1 - p) * (1 - p))), h = e.deep == null ? 1 : 1 + Math.max(0, e.yBottom + 1 - f) * .03, g = (1 + (wo(f * .4, e.seed) - .5) * .08) * h;
			for (let r = 0; r <= 22; r++) {
				let c = r / 22 * Math.PI * 2 - Math.PI / 2 - Math.PI, l = Math.cos(c), u = Math.sin(c), d = (e) => Math.sign(e) * Math.abs(e) ** (2 / 2.4), p = 1 + (wo(f * .8 + r * 1.9, e.seed + 5) - .5) * .06;
				t.push(i + d(u) * s * g * p * m, f, a + d(l) * o * g * p * m), n.push(1, 0);
			}
		}
		for (let e = 0; e < u; e++) for (let t = 0; t < 22; t++) {
			let n = e * 23 + t, i = n + 23;
			r.push(n, n + 1, i, n + 1, i + 1, i);
		}
		if (e.freeB) {
			let e = t.length / 3;
			t.push(i, c - .05, a), n.push(1, 0);
			for (let t = 0; t < 22; t++) r.push(e, t + 1, t);
		}
	} else {
		let s = (e.yTop + e.yBottom) / 2, c = (e.yTop - e.yBottom) / 2 + .05, l = .3, u = e.x0 - (e.freeL ? .04 : l), d = e.x1 + (e.freeR ? .04 : l), f = d - u, p = Math.max(2, Math.ceil(f / .45)), m = Math.min(1.3, c * .95, f * .3);
		for (let r = 0; r <= p; r++) {
			let i = u + f * r / p, l = e.freeL ? (i - u) / m : 9, h = e.freeR ? (d - i) / m : 9, g = Math.min(l, h, 1), _ = g >= 1 ? 1 : .28 + .72 * Math.sqrt(Math.max(0, 1 - (1 - g) * (1 - g))), v = 1 + (wo(i * .35, e.seed) - .5) * .1 + (wo(i * 1.3, e.seed + 3) - .5) * .04;
			for (let r = 0; r <= 22; r++) {
				let [l, u] = To(-Math.PI / 2 + r / 22 * Math.PI * 2 - Math.PI, c, o), d = 1 + (wo(i * .9 + r * 1.7, e.seed + 7) - .5) * .05;
				l *= v * d, u *= u < 0 ? v * d : 1;
				let f = e.yTop - .06, p = s + u, m = a + l;
				_ < 1 && (p = f + (p - f) * _, m = a + (m - a) * (.55 + .45 * _)), t.push(i, Math.min(p, f), m), n.push(0, 0);
			}
		}
		for (let e = 0; e < p; e++) for (let t = 0; t < 22; t++) {
			let n = e * 23 + t, i = n + 23;
			r.push(n, i, n + 1, n + 1, i, i + 1);
		}
		let h = (e, i) => {
			let a = t.length / 3, o = 0, s = 0, c = 0;
			for (let n = 0; n < 22; n++) o += t[(e * 23 + n) * 3], s += t[(e * 23 + n) * 3 + 1], c += t[(e * 23 + n) * 3 + 2];
			t.push(o / 22 + (i ? .06 : -.06), s / 22, c / 22), n.push(0, 0);
			for (let t = 0; t < 22; t++) i ? r.push(a, e * 23 + t + 1, e * 23 + t) : r.push(a, e * 23 + t, e * 23 + t + 1);
		};
		if (h(0, !1), h(p, !0), e.beards !== !1) for (let l = e.x0 + .4 + i() * .6; l < e.x1 - .4; l += .55 + i() * 1.1) {
			if (i() < .42) continue;
			let u = (e.beardMax ?? 1.1) * (.35 + i() * .65), d = a + o * (.25 + i() * .55), f = s - c * .72 + (d - a) / o * c * .2;
			if (e.noBeard?.(l, f - u, f)) continue;
			let p = .1 + i() * .12, m = (i() - .5) * .25;
			for (let [e, i] of [[1, 0], [.5, .86]]) {
				let a = t.length / 3;
				for (let r = 0; r <= 4; r++) {
					let a = r / 4, o = p * (1 - a * .75), s = r % 2 ? .04 : -.04, c = l + m * a * a, h = f - u * a;
					t.push(c - e * o, h, d - i * o + s), n.push(2, a), t.push(c + e * o, h, d + i * o + s), n.push(2, a);
				}
				for (let e = 0; e < 4; e++) {
					let t = a + e * 2;
					r.push(t, t + 2, t + 1, t + 1, t + 2, t + 3);
				}
			}
		}
	}
	let s = new le();
	return s.setAttribute("position", new c(t, 3)), s.setAttribute("aBark", new c(n, 2)), s.setIndex(r), s.computeVertexNormals(), s;
}
function Do(e = {}) {
	let t = U({
		rim: .4,
		sheen: .04
	}), n = {
		uTime: Fe.uTime,
		uBarkLit: { value: new F(9206372) },
		uBarkMid: { value: new F(6048573) },
		uBarkDark: { value: new F(2234901) },
		uLichen: { value: new F(11121556) },
		uMoss: { value: new F(5210928) },
		uMossDk: { value: new F(2905124) },
		uMistY: { value: e.mistY ?? -1.5 },
		uMistCol: { value: new F(e.mistColor ?? 9420984) }
	}, r = t.onBeforeCompile;
	t.onBeforeCompile = (t, i) => {
		r(t, i), Object.assign(t.uniforms, n), He(t, e.tier === "low" ? 2 : 3), t.vertexShader = t.vertexShader.replace("#include <common>", "#include <common>\nattribute vec2 aBark; varying vec2 vBark; varying vec3 vBWPos; varying vec3 vBWNrm;").replace("#include <begin_vertex>", "#include <begin_vertex>\n  vBark = aBark; vBWPos = (modelMatrix * vec4(transformed, 1.0)).xyz; vBWNrm = normalize(mat3(modelMatrix) * objectNormal);"), t.fragmentShader = t.fragmentShader.replace("#include <common>", `#include <common>
uniform vec3 uBarkLit, uBarkMid, uBarkDark, uLichen, uMoss, uMossDk, uMistCol; uniform float uMistY;
varying vec2 vBark; varying vec3 vBWPos; varying vec3 vBWNrm;
${Ve}
vec3 bBump(vec3 p, vec3 n, float h, float k) {
  vec3 sx = dFdx(p), sy = dFdy(p);
  vec3 r1 = cross(sy, n), r2 = cross(n, sx);
  float det = dot(sx, r1);
  vec3 grad = sign(det) * (dFdx(h) * r1 + dFdy(h) * r2) * k;
  return normalize(abs(det) * n - grad);
}`).replace("#include <color_fragment>", "#include <color_fragment>\nfloat bH = 0.0;\n{\n  vec3 n = normalize(vBWNrm);\n  float kind = vBark.x;\n  if (kind > 1.5) {\n    // moss beard: lit green at the root, dark olive at the tip\n    diffuseColor.rgb = mix(uMoss * 0.95, uMossDk * 0.7, vBark.y);\n  } else {\n    // (along, around): bark runs along the branch (x) on a log, upward on a trunk\n    vec2 q = kind < 0.5 ? vec2(vBWPos.x, atan(n.y, n.z) * 1.6) : vec2(vBWPos.y, atan(n.x, n.z) * 1.6);\n    // long, slightly wavy fissures ~3.2 per unit of girth; they end and restart along the run (plates)\n    float warp = (evn(vec2(q.x * 0.16, q.y * 0.7)) - 0.5) * 0.9 + (evn(vec2(q.x * 0.7, q.y * 1.3)) - 0.5) * 0.18;\n    float fy = q.y * 3.2 + warp;\n    float fr = abs(fract(fy) - 0.5) * 2.0;                                   // 0 at a fissure\n    float plateId = floor(fy);\n    float brk = smoothstep(0.18, 0.42, evn(vec2(q.x * 0.42 + plateId * 3.7, plateId * 1.3)));\n    float fis = (1.0 - smoothstep(0.05, 0.16 + 0.1 * evn(q * vec2(0.9, 3.0)), fr)) * brk;\n    float plate = smoothstep(0.1, 0.75, fr);\n    float big = evn(q * vec2(0.1, 0.35) + 3.0);\n    float pv = eh21(vec2(plateId, floor(q.x * 0.6 + plateId * 0.37)));          // per-plate value\n    vec3 b = mix(uBarkMid, uBarkLit, clamp(plate * 0.5 + big * 0.18 + pv * 0.12 - 0.05, 0.0, 1.0));\n    b = mix(b, uBarkDark, fis * 0.9);\n    // cross cracks between plates\n    float cc = 1.0 - smoothstep(0.0, 0.05, abs(fract(q.x * 0.6 + plateId * 0.37) - 0.5) - 0.45);\n    b = mix(b, uBarkDark * 1.3, cc * plate * 0.5 * brk);\n    // lichen: small pale sage flecks on the plates\n    float li = smoothstep(0.8, 0.88, evn(vBWPos.xy * vec2(4.6, 6.2) + vBWPos.z * 3.0 + 11.0)) * plate * (1.0 - fis);\n    b = mix(b, uLichen, li * 0.35);\n    // moss: clumps on the upper shoulder of a log (under the cap) / on the damp side of a trunk; darker in the fissures\n    float mN = evn(vBWPos.xz * vec2(1.3, 2.2) + vBWPos.y * 0.6) * 0.7 + evn(vBWPos.xy * 4.0) * 0.3;\n    float up = kind < 0.5 ? n.y : 0.1 - n.x * 0.15;\n    float moss = smoothstep(0.28, 0.5, up + (mN - 0.5) * 0.5);\n    moss = max(moss, smoothstep(0.74, 0.84, evn(vBWPos.xy * vec2(0.7, 1.6) + 4.0)) * fis * 0.8);   // moss in the fissures\n    b = mix(b, mix(uMoss, uMossDk, fis * 0.5 + (1.0 - mN) * 0.5), clamp(moss, 0.0, 1.0) * 0.9);\n    // the belly of a branch sits in its own shade (reads round), the base of a trunk too\n    float ao = kind < 0.5 ? mix(0.5, 1.0, smoothstep(-0.85, 0.25, n.y)) : 1.0;\n    diffuseColor.rgb = b * ao;\n    bH = plate * 0.35 - fis * 0.9;\n  }\n}").replace("#include <normal_fragment_maps>", "#include <normal_fragment_maps>\n#ifndef BARK_LITE\n  if (vBark.x < 1.5) normal = bBump(-vViewPosition, normal, bH, 0.5);\n#endif").replace("#include <opaque_fragment>", "\n{\n  // trunks going down into the sea dissolve into its colour (no hard line where they enter the mist)\n  float mk = 1.0 - smoothstep(uMistY - 0.5, uMistY + 4.5, vBWPos.y);\n  outgoingLight = mix(outgoingLight, uMistCol, mk);\n}\n#include <opaque_fragment>");
	}, e.tier === "low" && (t.defines = { BARK_LITE: 1 });
	let i = t.customProgramCacheKey;
	return t.customProgramCacheKey = () => `${i()}-env-bark-v1-${e.tier ?? "high"}`, t;
}
//#endregion
//#region .research/plataformgame/src/render/thorns.js
var Oo = 2035468, ko = 3808276, Ao = 13177898, jo = 15217210, Mo = 16729654, No = 1313288;
function Po(e, t) {
	let n = e.index ? e.toNonIndexed() : e;
	for (let e of Object.keys(n.attributes)) e !== "position" && e !== "normal" && n.deleteAttribute(e);
	let r = new F(t), i = new Float32Array(n.attributes.position.count * 3);
	for (let e = 0; e < i.length; e += 3) i[e] = r.r, i[e + 1] = r.g, i[e + 2] = r.b;
	return n.setAttribute("color", new P(i, 3)), n;
}
var Fo = (e) => {
	let t = Math.sin(e * 91.7 + 13.1) * 43758.5453;
	return t - Math.floor(t);
}, Io = null;
function Lo() {
	if (Io) return Io;
	let e = [], t = new O(.4, 9, 6, 0, Math.PI * 2, 0, Math.PI / 2);
	t.scale(1.18, .62, .9), t.translate(0, -.06, 0), e.push(Po(t, No));
	for (let t = 0; t < 7; t++) {
		let n = t / 6 - .5, r = .78 + Fo(t) * .3 + (1 - Math.abs(n) * 2) * .12, i = n * .95 + (Fo(t + 7) - .5) * .2, a = n * .62, o = (Fo(t + 3) - .5) * .5, s = (Fo(t + 11) - .5) * 1.2, c = (e) => (e.rotateZ(-i), e.rotateY(s), e.translate(a, .04, o), e), l = new b(.018, .062, r, 6, 3);
		l.translate(0, r / 2, 0), e.push(Po(c(l), t % 2 ? Oo : ko));
		for (let n = 0; n < 4; n++) {
			let i = .2 + n / 4 * .7, a = (n + t) % 2 ? 1 : -1, o = .26 - n * .035, s = new ye(.052 - n * .006, o, 5);
			s.translate(0, o / 2, 0), s.rotateZ(a * (1.05 - n * .08)), s.rotateY((n * 1.9 + t) % 6.28), s.translate(0, r * i, 0), e.push(Po(c(s), n % 2 ? jo : Ao));
		}
		let u = new ye(.05, .3, 5);
		u.translate(0, r + .13, 0), e.push(Po(c(u), Mo));
	}
	for (let t = 0; t < 4; t++) {
		let n = new ye(.05, .34, 5);
		n.translate(0, .17, 0), n.rotateX(.95), n.rotateY((t - 1.5) * .55), n.translate((t - 1.5) * .2, .16, .12), e.push(Po(n, t % 2 ? Ao : Mo));
	}
	return Io = je(e, !1), Io.computeVertexNormals(), Io.computeBoundingSphere(), Io.userData.persistent = !0, Io;
}
function Ro() {
	let e = U({
		vertexColors: !0,
		rim: .9,
		rimColor: 16747120,
		spec: .6,
		sheen: .05
	}), t = e.onBeforeCompile;
	return e.onBeforeCompile = (e) => {
		t(e), e.uniforms.uTime = Fe.uTime, e.vertexShader = e.vertexShader.replace("#include <common>", "#include <common>\nuniform float uTime;").replace("#include <begin_vertex>", "#include <begin_vertex>\n#ifdef USE_INSTANCING\n  { // stiff sway: bends with height, phase per instance (no two clumps in sync)\n    vec3 ip = instanceMatrix[3].xyz;\n    float k = max(transformed.y, 0.0);\n    float w = sin(uTime * 1.9 + ip.x * 1.7 + ip.z * 2.3) * 0.045 + sin(uTime * 4.3 + ip.x * 3.1) * 0.012;\n    transformed.x += w * k * k;\n    transformed.z += w * 0.4 * k * k;\n  }\n#endif");
	}, e.customProgramCacheKey = () => Ie.low ? "thorn-v2-lite" : "thorn-v2", e;
}
function zo(e, { z0: t = -2, z1: n = 1.25 } = {}) {
	let r = Lo(), i = [
		{
			z: n - .5,
			s: 1.12
		},
		{
			z: -.35,
			s: 1
		},
		{
			z: t + .6,
			s: .88
		}
	], a = new u(r, Ro(), e.length * i.length), o = new xe(), c = new s(), l = new oe(), d = new B(), f = new B(), p = 0;
	return e.forEach((e, t) => {
		i.forEach((n, r) => {
			let i = t * 3 + r;
			l.set(0, (Fo(i) - .5) * .9 + (r === 0 ? 0 : Fo(i + 5) * 3.1), 0), c.setFromEuler(l);
			let s = n.s * (.94 + Fo(i + 9) * .12);
			d.set(s, s * (.95 + Fo(i + 2) * .15), s), f.set(e.x + (Fo(i + 4) - .5) * .12, e.y, n.z + (Fo(i + 6) - .5) * .2), a.setMatrixAt(p++, o.compose(f, c, d));
		});
	}), a.instanceMatrix.needsUpdate = !0, a.castShadow = !0, a.receiveShadow = !1, a.name = "thorns", a.computeBoundingSphere(), a.boundingSphere.radius += .3, a;
}
//#endregion
//#region .research/plataformgame/src/game/levelBuilder.js
var Bo = 1.4, Vo = -2.3, Ho = -3.2;
function Uo(e) {
	let t = e >>> 0 || 1;
	return () => (t = t * 1664525 + 1013904223 >>> 0) / 4294967296;
}
var Wo = 24, Go = 24;
function Ko(e, t, n = Wo, r = .6) {
	let i = /* @__PURE__ */ new Map();
	for (let t of e) {
		let e = Math.floor(t.x / n), r = i.get(e);
		r || i.set(e, r = []), r.push(t);
	}
	let a = new w(), o = null;
	for (let e of i.values()) {
		let n = t(e);
		o ? n.material = o : o = n.material, n.isInstancedMesh && (n.computeBoundingSphere(), n.boundingSphere.radius += r), n.matrixAutoUpdate = !1, a.add(n);
	}
	return a;
}
function qo(e, t, n, r, { zNear: i = -6.5, zFar: a = 3.8, margin: o = .9 } = {}) {
	let s = t.clone().normalize(), c = new B(0, 1, 0).cross(s).normalize(), l = s.clone().cross(c), u = e.shadow.camera, d = new B(), f = new B(), p = new B(), m = "", h = 0, g = 0, _ = .02, v = .02;
	function y() {
		let e = n.camera.cam, t = n.camera.focus;
		e.updateMatrixWorld();
		let s = 1e9, p = -1e9, m = 1e9, y = -1e9;
		for (let n = 0; n < 4; n++) {
			f.set(n & 1 ? 1 : -1, n & 2 ? 1 : -1, .5).unproject(e).sub(e.position).normalize();
			for (let n of [i, a]) {
				let r = (n - e.position.z) / f.z;
				d.copy(e.position).addScaledVector(f, r).sub(t);
				let i = d.dot(c), a = d.dot(l);
				s = Math.min(s, i), p = Math.max(p, i), m = Math.min(m, a), y = Math.max(y, a);
			}
		}
		let b = (p - s) / 2 + o, x = (y - m) / 2 + o;
		h = (s + p) / 2, g = (m + y) / 2, Object.assign(u, {
			left: -b,
			right: b,
			top: x,
			bottom: -x,
			near: 1,
			far: 75
		}), u.updateProjectionMatrix(), _ = 2 * b / r, v = 2 * x / r;
	}
	return () => {
		let t = n.camera, r = t.focus, i = `${t.dist.toFixed(2)}|${t.cam.aspect.toFixed(3)}`;
		i !== m && (m = i, y());
		let a = Math.round((r.dot(c) + h) / _) * _, o = Math.round((r.dot(l) + g) / v) * v;
		p.copy(c).multiplyScalar(a).addScaledVector(l, o).addScaledVector(s, r.dot(s)), e.target.position.copy(p), e.position.copy(p).addScaledVector(s, 32), e.target.updateMatrixWorld();
	};
}
var Jo = /* @__PURE__ */ new Set([
	"rock_mossy_a",
	"rock_mossy_b",
	"ruin_pillar_a",
	"ruin_pillar_b",
	"ruin_arch",
	"jungle_tree_giant",
	"ruin_head"
]);
function Yo(e, t, n) {
	let r = [];
	for (let i of e.props || []) {
		if (!Jo.has(i.name) || i.y > -3 || i.z < -24) continue;
		let e = i.s ?? 1, a = t?.has(i.name) ? n?.assetBounds?.(i.name) : null, o = a ? a.max.x - a.min.x : 1.4, s = a ? a.max.z - a.min.z : 1.4;
		if (i.name === "ruin_arch") {
			let t = o / 2, n = s / 2, a = Math.cos(i.ry ?? 0);
			for (let o of [-1, 1]) r.push({
				x: i.x + o * (t - n) * e * a,
				z: i.z,
				rx: n * e * 1.1,
				rz: n * e * 1.1
			});
			continue;
		}
		let c = i.name === "jungle_tree_giant" ? 1.1 * e : Math.min(o, s) * .4 * e;
		r.push({
			x: i.x,
			z: i.z,
			rx: c,
			rz: c
		});
	}
	return r;
}
async function Xo(e, t, { tier: n }) {
	let r = e.scene, i = t.map, a = Uo(t.def.seed ?? 1234), o = [], s = n === "low", c = (t.def.lianas || []).map((e) => ({
		x: e.x + .5,
		y0: e.y - e.len - .5,
		y1: e.y + 1
	})), l = c.length ? (e, t, n) => c.some((r) => Math.abs(e - r.x) < 1.5 && t < r.y1 && n > r.y0) : void 0, d = ke(i, H.SOLID), f = new w();
	f.name = "terrain";
	let p = /* @__PURE__ */ new Map(), m = (e, t) => {
		let n = Math.floor((e + t) / 2 / Go), r = p.get(n);
		return r || p.set(n, r = {
			rock: [],
			grass: [],
			bark: []
		}), r;
	}, h = t.def.biome === "canopy", g = (e, t) => {
		let n = e.x1 - e.x0, r = e.yTop - e.yBottom, a = (t) => {
			for (let n = e.yBottom; n < e.yTop; n++) if (i.isSolid(t, n)) return !1;
			return !0;
		}, o = !1;
		for (let t = e.x0; t < e.x1 && !o; t++) for (let n = e.yBottom - 4; n < e.yBottom; n++) if (n >= 0 && i.isSolid(t, n)) {
			o = !0;
			break;
		}
		let s = e.yBottom > 0;
		for (let t = e.x0; t < e.x1 && s; t++) i.isSolid(t, e.yBottom - 1) && (s = !1);
		return {
			x0: e.x0,
			x1: e.x1,
			yTop: e.yTop,
			yBottom: e.yBottom,
			z0: Vo,
			z1: Bo,
			seed: t * 3 + 1,
			column: e.yBottom === 0 || n <= 2 && r >= 2 * n,
			freeL: a(e.x0 - 1),
			freeR: a(e.x1),
			freeB: s,
			deep: e.yBottom === 0 ? rr - 11 : void 0,
			beardMax: o ? .6 : 1.2,
			noBeard: l
		};
	};
	d.forEach((e, n) => {
		let r = e.yBottom === 0 ? -4.7 : e.yBottom, i = zt({
			x0: e.x0,
			x1: e.x1,
			yTop: e.yTop,
			yBottom: r,
			z0: Vo,
			z1: Bo,
			seed: n * 3 + 1,
			ends: !0,
			cap: e.topExposed,
			noVine: l
		}), a = m(e.x0, e.x1);
		h && !So(t.def.id, e) ? (i.rock.dispose(), a.bark.push(Eo(g(e, n)))) : a.rock.push(i.rock), i.grass && a.grass.push(i.grass);
	}), ke(i, H.STONE).forEach((e, t) => {
		let n = zt({
			x0: e.x0 + .02,
			x1: e.x1 - .02,
			yTop: e.yTop,
			yBottom: e.yBottom,
			z0: -.55,
			z1: .55,
			seed: 90 + t,
			cap: !1
		});
		m(e.x0, e.x1).rock.push(n.rock);
	});
	let _ = ft(), v = h ? Do({
		tier: n,
		mistY: rr
	}) : null;
	for (let e of p.values()) for (let [t, n] of [
		[e.rock, _.rock],
		[e.grass, _.grass],
		[e.bark, v]
	]) {
		if (!t.length) continue;
		let e = t.length === 1 ? t[0] : je(t, !1);
		if (t.length > 1) for (let e of t) e.dispose();
		e.computeBoundingSphere();
		let r = new V(e, n);
		r.castShadow = !0, r.receiveShadow = !0, r.matrixAutoUpdate = !1, f.add(r);
	}
	r.add(f), Hi(f, Vi({
		waterY: Ho,
		tier: n
	}));
	let y = [];
	for (let e = 0; e < i.w; e++) for (let t = 0; t < i.h; t++) i.get(e, t) === H.SPIKE && y.push({
		x: e + .5,
		y: t
	});
	y.length && r.add(zo(y));
	let b = [], x = [], S = [], C = [], T = [], E = [];
	for (let e = 0; e < i.w; e++) for (let t = 0; t < i.h; t++) i.get(e, t) === H.SOLID && !i.isSolid(e, t + 1) && i.get(e, t + 1) !== H.ONEWAY && E.push({
		tx: e,
		ty: t + 1
	});
	let D = { push() {} };
	for (let e of E) {
		let t = e.tx + .5, n = e.ty, r = i.get(e.tx, e.ty) === H.SPIKE, o = r || i.get(e.tx - 1, e.ty) === H.SPIKE || i.get(e.tx + 1, e.ty) === H.SPIKE, s = r ? D : b, c = r ? D : T, u = o ? D : x, d = o ? D : S, f = o ? D : C;
		if (a() < .9 && s.push({
			x: t + (a() - .5) * .8,
			y: n,
			z: 1.25 - a() * .3,
			s: .8 + a() * .6
		}), a() < .5 && s.push({
			x: t + (a() - .5) * .8,
			y: n,
			z: -1.9 + a() * 1.2,
			s: .9 + a() * .6
		}), a() < .22 && u.push({
			x: t + (a() - .5) * .8,
			y: n,
			z: -1.9 + a() * 1.4,
			s: .9 + a() * .5
		}), a() < .35 && d.push({
			x: t + (a() - .5) * .6,
			y: n,
			z: -1.9499999999999997 + a() * .5,
			s: 1 + a() * .8
		}), a() < .12 && f.push({
			x: t + (a() - .5) * .6,
			y: n,
			z: -2.05 + a() * .3,
			s: 1.1 + a() * .9
		}), a() < .14 && !i.isSolid(e.tx, e.ty - 2)) {
			let n = {
				x: t + (a() - .5) * .5,
				y: e.ty - .15,
				z: 1.52,
				len: 1.2 + a() * 2.2
			};
			(l?.(n.x, n.y - n.len, n.y) ? D : c).push(n);
		}
	}
	let O = (e) => (s && e.traverse((e) => {
		e.castShadow = !1;
	}), e), k = [
		z.flowerMagenta,
		z.flowerRed,
		z.flowerOrange,
		z.flowerWhite,
		z.flowerViolet
	];
	b.length && r.add(Ko(b, Yt)), x.length && r.add(O(Ko(x, (e) => Qt(e, k)))), S.length && r.add(O(Ko(S, dn))), C.length && r.add(O(Ko(C, fn))), T.length && r.add(O(Ko(T, pn, Wo, .2)));
	let A = i.w, j = await bo({
		scene: r,
		level: t,
		camera: e.camera.cam,
		tier: n,
		waterY: Ho,
		renderer: e.renderer,
		focus: () => e.camera.focus
	});
	o.push(...j.updaters), e.sunDir = j.sunDir, e.env = j;
	let M = j.sun, ee = M.shadow.mapSize.x, N = qo(M, j.sunDir, e, ee);
	if (N(), o.push(N), !s) {
		let t = $t({
			count: 70,
			area: {
				x0: -16,
				x1: 16,
				y0: 0,
				y1: 10,
				z0: -4,
				z1: 4
			}
		});
		t.setPixelRatio(e.renderer.getPixelRatio()), o.push(() => {
			t.points.position.x = e.camera.focus.x, t.points.position.y = e.camera.focus.y - 4;
		}), r.add(t.points);
		let n = hn(4, {
			x0: 4,
			x1: A - 4,
			y0: 2,
			y1: 7,
			z0: -1.5,
			z1: 1.5
		});
		r.add(n.group), o.push((e) => n.update(e));
	}
	let P = j.atmosphere;
	if (P) {
		for (let e of d) e.yBottom === 0 && P.addShoreBox?.(e.x0 - .3, -2.5999999999999996, e.x1 + .3, 1.7);
		let n = e.assets ? await import("./chunks/assets.js").catch(() => null) : null;
		for (let r of Yo(t.def, e.assets, n)) P.addShoreCircle?.(r.x, r.z, Math.max(r.rx, r.rz), 0);
	}
	function te(e, t) {
		let n = e.clone(), r = n.attributes.position, i = t.clone().invert(), a = new B();
		n.userData = {};
		for (let e = 0; e < r.count; e++) a.fromBufferAttribute(r, e).applyMatrix4(t), a.z > .25 && a.y > .12 && (a.y = .12 + (a.y - .12) * .42, a.applyMatrix4(i), r.setXYZ(e, a.x, a.y, a.z));
		return r.needsUpdate = !0, n.computeBoundingSphere(), n;
	}
	if (e.assets?.has("rope_bridge_segment")) {
		let t = [];
		for (let e = 0; e < i.h; e++) for (let n = 0; n < i.w; n++) i.get(n, e) === H.ONEWAY && t.push(n, e);
		let n = e.assets.clone("rope_bridge_segment");
		n.updateMatrixWorld(!0);
		let a = new xe(), o = /* @__PURE__ */ new Map();
		for (let e = 0; e < t.length; e += 2) {
			let n = Math.floor(t[e] / Wo), r = o.get(n);
			r || o.set(n, r = []), r.push(t[e], t[e + 1]);
		}
		n.traverse((e) => {
			if (!e.isMesh || !t.length) return;
			let n = te(e.geometry, e.matrixWorld);
			for (let t of o.values()) {
				let i = new u(n, e.material, t.length / 2);
				for (let n = 0; n < t.length; n += 2) i.setMatrixAt(n / 2, a.makeTranslation(t[n] + .5, t[n + 1] + .93, 0).multiply(e.matrixWorld));
				e.customDepthMaterial && (i.customDepthMaterial = e.customDepthMaterial), i.castShadow = !0, i.receiveShadow = !0, i.computeBoundingSphere(), i.matrixAutoUpdate = !1, r.add(i);
			}
		});
	}
	if (e.assets && t.def.props) for (let n of t.def.props) {
		if (!e.assets.has(n.name) || s && n.hi) continue;
		let t = e.assets.clone(n.name);
		t.position.set(n.x, n.y, n.z), t.scale.setScalar(n.s ?? 1), t.rotation.y = n.ry ?? 0, n.z <= (s ? -3.3 : -8) && t.traverse((e) => {
			e.isMesh && (e.castShadow = !1);
		}), r.add(t);
	}
	return {
		updaters: o,
		sun: M
	};
}
//#endregion
//#region .research/plataformgame/src/game/camera.js
var Zo = 33, Qo = Math.tan(I.degToRad(Zo / 2)), $o = I.degToRad(Zo / 2), es = W.releaseVyMin * W.releaseVyMin / (2 * K.gravityUp) + .4, ts = 10, ns = 11.5, rs = 38, is = .28, as = 6.3, os = new B(), ss = 10, cs = 1.35, ls = 4.2 + K.height + .5;
function us(e, t, n, r, i, a, o) {
	if (o <= 0) return e;
	let s = 2 / i, c = s * o, l = 1 / (1 + c + .48 * c * c + .235 * c * c * c), u = e - t, d = a * i;
	u = Math.max(-d, Math.min(d, u));
	let f = e - u, p = (n[r] + s * u) * o;
	n[r] = (n[r] - s * p) * l;
	let m = f + (u + p) * l;
	return t - e > 0 == m > t && (m = t, n[r] = (m - t) / o), m;
}
var ds = class {
	constructor(e) {
		this.cam = new r(Zo, e, 1, 700), this.focus = new B(), this.look = 0, this.lookDir = 1, this.dirHold = 0, this.vel = {
			look: 0,
			y: 0,
			zoom: 0
		}, this.zoom = 1, this.zoomT = 1, this.revealY = Infinity, this.lip = null, this.baseY = 0, this.trauma = 0, this.dist = 16.5, this.halfH = 5, this.halfW = 8, this.t = 0, this.bands = {
			top: 0,
			bottom: 0
		}, this.feetF = is, this.pose0 = {
			p: new B(),
			l: new B(),
			r: 0
		}, this.pose1 = {
			p: new B(),
			l: new B(),
			r: 0
		}, this.manual = !1, this.setAspect(e);
	}
	setBands({ top: e = 0, bottom: t = 0 } = {}) {
		return e = Math.max(0, Math.min(.3, +e || 0)), t = Math.max(0, Math.min(.4, +t || 0)), Math.abs(e - this.bands.top) < .001 && Math.abs(t - this.bands.bottom) < .001 ? !1 : (this.bands = {
			top: e,
			bottom: t
		}, this.setAspect(this.cam.aspect), !0);
	}
	setAspect(e) {
		this.cam.aspect = e;
		let { top: t, bottom: n } = this.bands;
		this.feetF = n > 0 ? Math.max(is, n + .08) : is;
		let r = (n > 0 ? Math.max(ts, as / Math.max(.4, 1 - t - this.feetF)) : ts) / (2 * Qo), i = ns / (2 * Qo * e);
		this.dist0 = Math.min(rs, Math.max(r, i)), this.applyZoom(), this.cam.updateProjectionMatrix();
	}
	applyZoom() {
		this.dist = this.zoom === 1 ? this.dist0 : this.dist0 * this.zoom, this.halfH = Qo * this.dist, this.halfW = this.halfH * this.cam.aspect;
	}
	shake(e) {
		this.trauma = Math.min(1, this.trauma + e);
	}
	snap(e, t) {
		this.revealY = Infinity, this.lip = null, (this.zoom !== 1 || this.zoomT !== 1) && (this.zoom = this.zoomT = 1, this.vel.zoom = 0, this.applyZoom()), this.lookDir = e.facing || 1, this.dirHold = 0, this.look = this.targetLook(e), this.vel.look = 0, this.vel.y = 0, this.baseY = e.y, this.focus.set(e.x + this.look, e.y + this.frameOffset(), 0), this.update(0, e, t);
	}
	frameOffset() {
		return this.bands.bottom > 0 ? this.halfH * (1 - 2 * this.feetF) - .6 : this.halfH * .44;
	}
	feetFirstBase(e, t) {
		let n = e.y - t - W.handY, r = this.bands.bottom > 0 ? this.feetF : .23, i = Math.max(.05, this.bands.top), a = e.y + 1 - 2 * Qo * this.dist0 * (1 - i - r);
		return n + Math.min(Math.max(a - n, 0), W.camAnchorLift);
	}
	frameOffsetAt(e) {
		let t = Qo * this.dist0 * e;
		return this.bands.bottom > 0 ? t * (1 - 2 * this.feetF) - .6 : t * .44;
	}
	edgeY(e, t, n) {
		let r = this.dist0 * t, i = Math.atan2(1.6, r);
		return e + 2.2 + n * r * Math.tan($o - n * i);
	}
	revealFor(e, t, n, r, i, a) {
		let o = i?.map;
		if (!o) return null;
		r ||= 1;
		for (let t of a ?? []) if (t !== e && !t.snapped && (t.x - e.x) * r >= 3 && (t.x - e.x) * r <= 10.5) return null;
		let s = e.y - t - W.handY, c = null;
		for (let t = 5; t <= 10; t++) {
			let n = Math.floor(e.x + r * t);
			for (let e = Math.min(o.h - 1, Math.floor(s + 2)); e >= 0; e--) if ((o.isSolid(n, e) || o.isOneWay(n, e)) && !o.isSolid(n, e + 1)) {
				(c === null || e + 1 > c) && (c = e + 1);
				break;
			}
		}
		if (c === null) return null;
		let l = e.y - (t + W.bodyMid) * Math.cos(Math.max(n, 30 * Math.PI / 180)) + K.height / 2;
		return {
			land: c,
			top: c >= s - 6 ? l + es + .8 : l + .3
		};
	}
	applyReveal(e, t) {
		if (!e || e.land >= this.edgeY(t + this.frameOffsetAt(1), 1, -1)) return;
		let n = e.land - .3, r = (e) => this.edgeY(0, e, 1) - this.edgeY(0, e, -1), i = 1;
		for (; i < W.camRevealZoom && r(i) < e.top - n;) i = Math.min(W.camRevealZoom, i + .01);
		this.zoomT = i, this.revealY = r(i) >= e.top - n ? n - this.edgeY(0, i, -1) : e.top - this.edgeY(0, i, 1);
	}
	lipFor(e) {
		let t = e.game?.river;
		if (!t?.lips.length) return null;
		let n = e.raft;
		if (n) {
			let r = n.reach;
			if (n.state === "fall" || n.state === "plunge") return t.lips.find((e) => e.lower === r) ?? this.lip;
			let i = r?.lip;
			return i && (n.state === "tip" || i.x - e.x <= ss && i.x - e.x >= -1) ? i : n.state === "float" && this.lip && this.lip.lower === r && n.z < 0 ? this.lip : null;
		}
		return !e.grounded && (e.carryVx || this.lip) && !e.liana ? this.lip : null;
	}
	applyLip(e) {
		let t = {
			land: e.lower.deck - .7,
			top: e.upper.deck + ls
		}, n = t.land - .3, r = (e) => this.edgeY(0, e, 1) - this.edgeY(0, e, -1), i = 1;
		for (; i < cs && r(i) < t.top - n;) i = Math.min(cs, i + .01);
		this.zoomT = i, this.revealY = r(i) >= t.top - n ? n - this.edgeY(0, i, -1) : t.top - this.edgeY(0, i, 1);
	}
	arenaFrame(e, t) {
		let n = e.cfg, r = n.door[0], i = n.floor[1] + 3, a = e.F, o = (r + i) / 2, s = this.bands.bottom > 0 ? 1.35 : 1.9, c = (i - r) / 2 / (Qo * this.dist0 * this.cam.aspect), l = Math.min(s, Math.max(1, c));
		e.state === "trans23" && (l = Math.min(s * 1.1, l * 1.1));
		let u = Qo * this.dist0 * l * this.cam.aspect, d = u >= (i - r) / 2 - .01, f = d || e.state === "trans23" ? o : Math.max(r + u - .5, Math.min(i - u + .5, t.x)), p = a;
		return e.state === "intro" ? p = a + 2 : e.state === "trans23" ? p = a - 1 : e.phase === 2 ? p = a + .5 : e.phase === 3 && (p = t.y < a + 7.5 ? a + 1 : t.grounded ? t.y : Math.max(a + 1, this.baseY, t.wall || t.wallClimbT < .5 ? t.y + .9 : t.y - 3.4)), {
			x: f,
			baseY: p,
			zoom: l,
			fit: d
		};
	}
	targetLook(e) {
		let t = Math.min(1, Math.abs(e.vx) / 10.2), n = Math.min(this.halfW * .16, 2.2), r = Math.min(this.halfW * .14, 2);
		return this.lookDir * (n + r * t);
	}
	update(e, t, n) {
		if (this.t += e, !t.dead && !(t.doomT >= 0)) {
			let r, i, a = t.game?.boss?.arena ? t.game.boss : null;
			if (a) {
				let n = this.arenaFrame(a, t);
				this.revealY = Infinity, this.zoomT = n.zoom, this.look = us(this.look, 0, this.vel, "look", .55, 4.5, e), this.focus.x += (n.x - this.focus.x) * (1 - Math.exp(-(n.fit ? 3 : 8) * e)), this.baseY = n.baseY, r = .3, i = 18;
			} else if (t.liana) {
				let a = t.liana, o = a.e;
				this.lookDir = a.facing, this.dirHold = 0;
				let s = Math.min(this.halfW * .16, 2.2), c = Math.min(this.halfW * .14, 2);
				this.look = us(this.look, this.lookDir * (s + c * .6), this.vel, "look", .55, 4.5, e);
				let l = o.x + .35 * (t.x - o.x) + this.look;
				this.focus.x += (l - this.focus.x) * (1 - Math.exp(-4 * e)), this.baseY = this.feetFirstBase(o, a.r), this.revealY = Infinity, this.zoomT = 1, this.applyReveal(this.revealFor(o, a.r, a.amp, a.facing, n, t.game?.lianas), this.baseY), r = .35, i = 18;
			} else {
				let a = Math.abs(t.vx) > 1.2 ? Math.sign(t.vx) : 0;
				a && a !== this.lookDir ? (this.dirHold += e * (Math.abs(t.vx) > 7 ? 2 : 1), this.dirHold > .28 && (this.lookDir = a, this.dirHold = 0)) : this.dirHold = Math.max(0, this.dirHold - e * 2), this.lip = this.lipFor(t);
				let o = t.game?.frameHook?.(this, t) ?? null, s = this.lip ? 0 : o?.look ? Math.max(o.look[0], Math.min(o.look[1], this.targetLook(t))) : this.targetLook(t);
				this.look = us(this.look, s, this.vel, "look", this.lip ? .4 : .55, 4.5, e);
				let c = o?.x ?? t.x + this.look;
				this.focus.x += (c - this.focus.x) * (1 - Math.exp(-10 * e));
				let l = t.wall || t.wallClimbT < .5;
				t.grounded ? this.baseY = t.y : l ? this.baseY = Math.max(this.baseY, t.y + .9) : t.y > this.baseY + 3.4 ? this.baseY = t.y - 3.4 : t.y < this.baseY - .8 && (this.baseY = t.y + .8), o?.baseY != null && (this.baseY = o.baseY);
				let u = !t.grounded && t.vy < -10;
				if (r = u ? .12 : l ? .16 : t.grounded ? .28 : .4, i = u || l ? 40 : 18, this.lip) this.revealY = Infinity, this.applyLip(this.lip);
				else if (t.grounded || t.wall || o?.zoom) this.zoomT = o?.zoom ?? 1, this.revealY = Infinity;
				else if (t.lianaCarry && this.revealY === Infinity) {
					let e = null;
					for (let n of t.game?.lianas ?? []) !n.snapped && n !== t.lastLiana && (n.x - t.x) * this.lookDir > .5 && (n.x - t.x) * this.lookDir <= 10.5 && (!e || (n.x - t.x) * this.lookDir < (e.x - t.x) * this.lookDir) && (e = n);
					if (e) {
						let r = this.revealFor(e, W.rMin, W.thetaEntryMax * Math.PI / 180, this.lookDir, n, t.game.lianas);
						r && (r.top = Math.max(r.top, t.y + (t.vy > 0 ? t.vy * t.vy / (2 * K.gravityUp) + .3 : 0) + K.height + .3)), this.applyReveal(r, this.feetFirstBase(e, W.rMin));
					}
				}
			}
			this.revealY < Infinity && (r = Math.min(r, .22)), this.zoom !== this.zoomT && (this.zoom = us(this.zoom, this.zoomT, this.vel, "zoom", .2, 3, e), Math.abs(this.zoom - this.zoomT) < 1e-4 && (this.zoom = this.zoomT, this.vel.zoom = 0), this.applyZoom());
			let o = t.liana && this.revealY < Infinity ? this.revealY : Math.min(this.baseY + this.frameOffset(), this.revealY);
			this.focus.y = us(this.focus.y, o, this.vel, "y", r, i, e);
			let s = this.revealY < Infinity ? .02 : Math.max(.05, this.bands.top), c = Math.max(.1, this.bands.bottom + .02), l = this.bands.bottom > 0 ? .6 : 0, u = t.y + 1.4 - this.halfH * (1 - 2 * s), d = t.y + this.halfH * (1 - 2 * c) - l;
			this.focus.y < u && (this.focus.y = u, this.vel.y = Math.max(0, this.vel.y)), this.focus.y > d && (this.focus.y = d, this.vel.y = Math.min(0, this.vel.y));
		}
		if (n) {
			let e = n.width ?? 0, t = this.halfW - .5, r = Math.max(t, e - this.halfW + .5);
			this.focus.x = I.clamp(this.focus.x, t, r);
			let i = this.halfH - .6 - 1.2, a = Math.max(i, (n.height ?? 18) + 3 - this.halfH);
			this.focus.y = I.clamp(this.focus.y, i, a);
		}
		this.trauma = Math.max(0, this.trauma - e * 1.6);
		let r = this.trauma * this.trauma, i = this.t, a = r * .45 * (Math.sin(i * 47.3) * .7 + Math.sin(i * 83.1 + .7) * .3), o = r * .35 * (Math.sin(i * 41.7 + 1.3) * .7 + Math.sin(i * 71.9) * .3), s = this.pose0, c = this.pose1;
		s.p.copy(c.p), s.l.copy(c.l), s.r = c.r, c.p.set(this.focus.x + a, this.focus.y + 2.2 + o, this.dist), c.l.set(this.focus.x + a * .5, this.focus.y + .6 + o * .5, 0), c.r = r * .012 * Math.sin(i * 37), e <= 0 && (s.p.copy(c.p), s.l.copy(c.l), s.r = c.r), this.interpolate(1);
	}
	interpolate(e) {
		if (this.manual) return;
		let t = this.pose0, n = this.pose1;
		this.cam.position.lerpVectors(t.p, n.p, e), os.lerpVectors(t.l, n.l, e), this.cam.lookAt(os), this.cam.rotation.z += t.r + (n.r - t.r) * e;
	}
}, fs = Object.freeze({
	bark: 9067060,
	barkDark: 6175266,
	grain: 13671006,
	grainDark: 10119740,
	hemp: 14467980,
	disc: 15777888,
	ink: 1970698
}), ps = .34, ms = 2.3, hs = .7, gs = 4, _s = Math.PI / 180, vs = (e) => {
	let t = Math.sin(e * 127.1 + 311.7) * 43758.5453;
	return t - Math.floor(t);
}, ys = null, bs = null, xs = null, Ss = null, Cs = (e, t) => {
	let n = e.attributes.position.count, r = new Float32Array(n * 3), i = new F(t);
	for (let e = 0; e < n; e++) r[e * 3] = i.r, r[e * 3 + 1] = i.g, r[e * 3 + 2] = i.b;
	return e.setAttribute("color", new P(r, 3)), e;
};
function ws() {
	if (ys) return ys;
	let e = new b(ps, ps * .96, ms, 9, 1, !0).toNonIndexed(), t = new fe(ps * .99, 9).toNonIndexed(), n = new fe(ps * .93, 9).toNonIndexed(), r = new g(ps * .35, ps * .45, 9).toNonIndexed();
	e.rotateX(Math.PI / 2), t.translate(0, 0, 1.1509999999999998), r.translate(0, 0, 1.154), n.rotateY(Math.PI), n.translate(0, 0, -2.3 / 2 - .001);
	for (let i of [
		e,
		t,
		n,
		r
	]) i.deleteAttribute("uv");
	Cs(e, fs.bark), Cs(t, fs.grain), Cs(n, fs.grainDark), Cs(r, fs.grainDark);
	let i = je([
		e,
		t,
		n,
		r
	], !1);
	i.computeBoundingSphere(), i.userData.persistent = !0;
	let a = new b(ps, ps, ms, 9, 1, !1);
	return a.rotateX(Math.PI / 2), a.deleteAttribute("uv"), a.userData.persistent = !0, bs = a, ys = i;
}
function Ts() {
	if (xs) return xs;
	let e = [];
	for (let t of [-.72, .72]) {
		let n = new R(1, .07, .11).toNonIndexed();
		n.translate(0, -.015, t), e.push(n);
	}
	for (let t of e) t.deleteAttribute("uv");
	let t = je(e, !1);
	return t.computeBoundingSphere(), t.userData.persistent = !0, xs = t;
}
function Es() {
	if (Ss) return Ss;
	let e = new C();
	for (let t = 0; t < 16; t++) {
		let n = t / 16 * Math.PI * 2, r = t % 2 ? .13 : .2;
		t === 0 ? e.moveTo(Math.cos(n) * r, Math.sin(n) * r) : e.lineTo(Math.cos(n) * r, Math.sin(n) * r);
	}
	let t = new D(e, 1);
	return t.deleteAttribute("uv"), t.userData.persistent = !0, Ss = t;
}
function Ds(e, t) {
	return new o({
		uniforms: {
			uColor: { value: new F(e) },
			uThickness: { value: t }
		},
		vertexShader: "\n      uniform float uThickness;\n      #include <common>\n      void main() {\n        #include <beginnormal_vertex>\n        #include <begin_vertex>\n        transformed += normalize(objectNormal) * uThickness;\n        #include <project_vertex>\n      }",
		fragmentShader: "\n      uniform vec3 uColor;\n      void main() { gl_FragColor = vec4(uColor, 1.0);\n        #include <colorspace_fragment>\n      }",
		side: 1,
		polygonOffset: !0,
		polygonOffsetFactor: 2,
		polygonOffsetUnits: 4
	});
}
var Os = new xe(), ks = new xe(), As = new xe(), js = new s(), Ms = new B(), Ns = new B(), Ps = new B(0, 0, 1), Fs = new F(), Is = new F(16777215), Ls = new F(13220004), Rs = class {
	constructor(e, { capacity: n = 12, shadows: r = !0, low: i = !1 } = {}) {
		this.game = e, this.docks = [], this.low = i, this.alpha = 1, this.t = 0, this.dirty = !0, this.cap = n, this.logCap = n * 9, this.logs = new u(ws(), U({
			vertexColors: !0,
			rim: .5,
			spec: .15
		}), this.logCap), this.ink = new u(bs, Ds(fs.ink, .022), this.logCap), this.ink.instanceMatrix = this.logs.instanceMatrix, this.ink.userData.isOutline = !0, this.lash = new u(Ts(), U({
			color: fs.hemp,
			rim: .4
		}), n), this.disc = new u(Es(), new N({ color: fs.disc }), n), this.disc.userData.noOutline = !0, this.lash.userData.noOutline = !0;
		for (let e of [
			this.logs,
			this.ink,
			this.lash,
			this.disc
		]) e.count = 0, e.frustumCulled = !1, e.matrixAutoUpdate = !1, e.instanceMatrix.setUsage(t);
		this.logs.setColorAt(0, Is), this.logs.instanceColor.setUsage(t), this.logs.castShadow = r, this.logs.receiveShadow = !0, this.ink.castShadow = this.lash.castShadow = this.disc.castShadow = !1, this.logs.name = "rafts", this.ink.name = "rafts-outline", this.lash.name = "rafts-lashings", this.disc.name = "rafts-disc", this.group = new w(), this.group.name = "raftBatch", this.group.add(this.logs, this.ink, this.lash, this.disc);
	}
	addDock(e) {
		this.docks.push(e);
	}
	update(e, t) {
		let n = this.game.rafts ?? [], r = 0, i = 0;
		for (let a of n) a.dead || a.x + a.w < e - gs || a.x > t + gs || i >= this.cap || (r = this.pose(a, i, r), i++);
		this.logs.count = this.ink.count = r, this.lash.count = this.disc.count = i, this.logs.instanceMatrix.needsUpdate = !0, this.logs.instanceColor.needsUpdate = !0, this.lash.instanceMatrix.needsUpdate = !0, this.disc.instanceMatrix.needsUpdate = !0;
	}
	raftMatrix(e) {
		let t = this.alpha, n = this.t, r = vs(e.dock.cfg.x * .37 + e.dock.cfg.deck), i = e.px + (e.x - e.px) * t + e.w / 2, a = e.py + (e.y - e.py) * t, o = -e.load * 5 * _s, s = 1, c = i, l = e.reach, u = l?.u ?? 1;
		if ((e.state === "moored" || e.state === "float") && (a += Math.sin(n * 2.1 + r * 6.3) * (l?.kind === "shallow" ? .02 : .035), o += Math.sin(n * 1.3 + r * 4.1) * 1.2 * _s), e.state === "moored" && e.slideT < q.slideIn) {
			let t = e.slideT / q.slideIn, n = 1 - (1 - t) * (1 - t);
			i -= Math.sign(u || 1) * 2.2 * (1 - n), a -= .55 * (1 - n), c = i;
		}
		if (e.state === "tip") {
			let t = l?.lip, n = Math.min(1, e.tipT / q.tipTime);
			o = -18 * _s * n * n, c = t ? t.x : i;
		} else e.state === "fall" ? o = -30 * _s : e.state === "plunge" ? o = -30 * _s * Math.min(1, Math.max(0, -e.z / 1.4)) - 6 * _s * Math.min(1, Math.max(0, -e.zv / 20)) : e.surfT < .6 && (o += 6 * _s * Math.sin(e.surfT / .6 * Math.PI) * Math.exp(-e.surfT * 3));
		e.dunkT < .5 ? s = 1 - .14 * Math.exp(-e.dunkT * 9) : e.dipT < .25 && (s = 1 - .05 * Math.exp(-e.dipT * 14));
		let d = Math.cos(o), f = Math.sin(o), p = i - c;
		return js.setFromAxisAngle(Ps, o), ks.compose(Ms.set(c + d * p, a + f * p, 0), js, Ns.set(1, 1, 1)), s;
	}
	pose(e, t, n) {
		let r = this.raftMatrix(e), i = Math.max(3, Math.round(e.w / hs)), a = e.w / i, o = e.w <= 4, s = a / (2 * ps);
		for (let t = 0; t < i && n < this.logCap; t++, n++) {
			let i = vs(e.dock.cfg.x * 3.1 + t * 7.7 + e.dock.cfg.deck), c = -e.w / 2 + a * (t + .5), l = s * (.94 + .08 * i), u = (i - .5) * .16;
			As.compose(Ms.set(c, -.34 * s * r + .02, u), js.identity(), Ns.set(l, l * r, 1 + (i - .5) * .1)), Os.multiplyMatrices(ks, As), this.logs.setMatrixAt(n, Os), Fs.copy(Is).lerp(Ls, i * .8), o && Fs.multiplyScalar(.78), this.logs.setColorAt(n, Fs);
		}
		As.compose(Ms.set(0, 0, 0), js.identity(), Ns.set(e.w - .1, 1, 1)), Os.multiplyMatrices(ks, As), this.lash.setMatrixAt(t, Os);
		let c = Math.sign(e.reach?.u || 1);
		return As.compose(Ms.set(c * (e.w / 2 - a / 2), -.34 * s * r + .02, 1.162), js.identity(), Ns.set(s, s * r, 1)), Os.multiplyMatrices(ks, As), this.disc.setMatrixAt(t, Os), n;
	}
};
function zs(e) {
	if (e.raftBatch) return e.raftBatch;
	let t = e.R?.tierName === "low", n = new Rs(e, {
		capacity: q.maxRafts + 2,
		shadows: !t,
		low: t
	});
	return e.raftBatch = n, e.scene?.add(n.group), e.updaters && e.updaters.push((t) => {
		let r = e.camera, i = r?.cam?.position?.x ?? 0, a = (r?.halfW || 9) + 3;
		n.t = t, n.update(i - a, i + a);
	}), n;
}
//#endregion
//#region .research/plataformgame/src/game/entities/raft.js
var Bs = 1e-9;
function Vs(e) {
	return e.dead ? !1 : e.state === "moored" ? e.slideT >= q.slideIn - Bs : e.state === "float" || e.state === "tip" || e.state === "plunge";
}
function Hs(e, t, n, r = q.enemyUp, i = q.enemyDown, a = 0) {
	for (let o of e.rafts ?? []) if (!(!Vs(o) || t < o.x - a || t > o.x + o.w + a) && n >= o.y - r && n <= o.y + i) return o;
	return null;
}
var Us = class {
	constructor(e, t, { slide: n = !1 } = {}) {
		this.game = e, this.dock = t, this.isRaft = !0, this.dead = !1, this.id = `${t.cfg.x},${t.cfg.deck}#${t.n}`;
		let r = e.river?.reaches.find((e) => t.cfg.x >= e.x0 && t.cfg.x <= e.x1) ?? null;
		this.ri = r ? r.i : -1, this.w = t.cfg.w, this.x = this.px = t.cfg.x, this.rest = t.cfg.deck, this.y = this.py = this.rest, this.z = 0, this.zv = 0, this.vx = 0, this.vy = 0, this.state = "moored", this.slideT = n ? 0 : q.slideIn, this.tipT = 0, this.stillT = 0, this.aground = !1, this.bumpT = 9, this.load = 0, this.dipT = 9, this.dunkT = 9, this.popT = 9, this.surfT = 9, this.ox = this.x, this.oy = this.y, this.age = 0, this.crew = 0;
	}
	get reach() {
		return this.game.river?.reaches[this.ri] ?? null;
	}
	get cx() {
		return this.x + this.w / 2;
	}
	ev(e, t) {
		this.game.events.emit(G.RAFT, {
			x: this.cx,
			y: this.y,
			w: this.w,
			id: this.id,
			phase: e,
			...t
		});
	}
	castOff(e, t = 0) {
		this.state === "moored" && (this.state = "float", this.vx = t, this.slideT = q.slideIn, this.ev("castoff", { by: e }));
	}
	move(e) {
		let t = this.game;
		switch (this.px = this.x, this.py = this.y, this.ox = this.x, this.oy = this.y, this.age += e, this.dipT += e, this.dunkT += e, this.popT += e, this.surfT += e, this.bumpT += e, this.aground = !1, this.state) {
			case "moored":
				this.slideT < q.slideIn && (this.slideT += e), this.vx = 0, this.spring(e, q.K, q.C);
				break;
			case "float":
			case "tip": {
				let n = this.reach, r = n ? n.u : 0;
				if (this.vx += (r - this.vx) * (1 - Math.exp(-q.drag * e)), this.slideX(this.vx * e, !0), this.spring(e, q.K, q.C), this.state === "float") {
					let e = n?.lip;
					if (e && this.cx >= e.x) this.state = "tip", this.tipT = 0, this.ev("tip", { drop: e.drop });
					else if (n && !(this.cx >= n.x0 && this.cx < n.x1 + 1)) {
						let e = t.river.reachAt(this.cx);
						e && e.deck === n.deck && (this.ri = e.i);
					}
				} else if (this.tipT += e, this.tipT >= q.tipTime - Bs) {
					let e = n.lip;
					this.state = "fall", this.vy = 0, this.ri = e.lower.i, this.ev("fall", { drop: e.drop });
				}
				break;
			}
			case "fall": {
				this.vy = Math.max(-q.maxFall, this.vy - q.gAir * e), this.x += this.vx * e, this.y += this.vy * e;
				let t = this.reach;
				t && this.y - q.hull <= t.deck - q.fb && (this.state = "plunge", this.rest = t.deck, this.z = this.y - t.deck, this.zv = this.vy - q.plungePush, this.vy = 0, this.ev("plunge"));
				break;
			}
			case "plunge": {
				let t = this.reach, n = t ? t.u : 0;
				this.vx += (n - this.vx) * (1 - Math.exp(-q.drag * e)), this.x += this.vx * e, this.spring(e, q.Kplunge, q.C + q.Cplunge), this.zv > 0 && this.z >= q.surfaceZ && (this.state = "float", this.surfT = 0, this.ev("surface"));
				break;
			}
		}
		(this.x > t.map.w + 2 || this.x + this.w < -2 || this.y < -8) && this.gone("off");
	}
	spring(e, t, n) {
		this.zv += (-t * this.z - n * this.zv) * e, this.z += this.zv * e;
		let r = this.bedTop();
		r !== null && this.rest + this.z - q.hull < r && (this.z = r + q.hull - this.rest, this.zv < 0 && (this.zv = 0)), this.y = this.rest + this.z;
	}
	bedTop() {
		let e = this.game.map, t = Math.floor(this.rest - q.hull - .001), n = this.reach, r = null, i = Math.max(Math.floor(this.x + .001), n ? n.x0 : -1e9), a = Math.min(Math.floor(this.x + this.w - .001), n ? n.x1 : 1e9);
		for (let n = i; n <= a; n++) for (let i = t; i >= t - 1; i--) if (e.isSolid(n, i)) {
			(r === null || i + 1 > r) && (r = i + 1);
			break;
		}
		return r;
	}
	slideX(e, t) {
		if (e === 0) return;
		let n = this.game.map, r = Math.sign(e), i = Math.floor(this.y - .68), a = Math.floor(this.y - .06), o = this.x + e, s = r > 0 ? o + this.w : o, c = Math.floor(r > 0 ? s - 1e-6 : s), l = !1;
		for (let e = i; e <= a; e++) if (n.isSolid(c, e)) {
			l = !0;
			break;
		}
		l && (o = r > 0 ? c - this.w : c + 1, this.aground = !0);
		for (let e of this.game.rafts) e === this || e.dead || e.state === "fall" || e.state === "gone" || Math.abs(e.y - this.y) > .7 || e.state === "moored" && e.slideT < q.slideIn - Bs || (r > 0 && e.x >= this.x + this.w - .01 && o + this.w > e.x ? (o = e.x - this.w, this.hitRaft(e, t)) : r < 0 && e.x + e.w <= this.x + .01 && o < e.x + e.w && (o = e.x + e.w, this.hitRaft(e, t)));
		o !== this.x + e && Math.abs(this.vx) > .5 && this.bumpT > .3 && (this.bumpT = 0, this.ev("bump", { other: l ? "rock" : "raft" })), this.x = r > 0 ? Math.max(this.x, Math.min(o, this.x + e)) : Math.min(this.x, Math.max(o, this.x + e)), this.aground && l && (this.vx = 0);
	}
	hitRaft(e, t) {
		e.state === "moored" ? t && e.castOff("bump", this.vx) : this.vx = e.vx, this.aground = this.aground || e.aground;
	}
	gone(e) {
		if (this.dead) return;
		this.dead = !0, this.state = "gone";
		let t = this.game.player;
		t && t.raft === this && (t.raft = null, t.grounded || (t.carryVx = this.vx));
		for (let e of this.game.entities) e.carrier === this && (e.carrier = null);
		this.ev(e === "strand" ? "strand" : "gone");
	}
};
function Ws(e, t, n) {
	let r = t.raft, i = -t.vy;
	if (r === n) {
		let r = n.x - n.ox, i = t.x >= n.x && t.x <= n.x + n.w;
		r !== 0 && (i || !t.grounded) && t.moveX(r, e.map);
	}
	if (t.grounded && n.y < t.y - 1e-6) return !1;
	let a = t.y;
	if (t.y = n.y, !t.bodyFree()) return t.y = a, !1;
	if (t.vy = 0, t.grounded = !0, t.raft = n, t.carryVx = 0, r) n.state === "moored" && t.x >= n.x && t.x <= n.x + n.w && n.castOff("mara");
	else {
		let e = t.gp === 2;
		t.onLand(i), e ? (n.zv -= q.gpDunk, n.dunkT = 0, t.popT = 0, n.ev("dunk")) : (n.zv -= Zr(i, t.lastImpact), n.dipT = 0, n.ev("board", { impact: t.lastImpact })), n.state === "moored" && n.castOff("mara");
	}
	return !0;
}
function Gs(e, t) {
	let n = e.rafts;
	n.length > 1 && n.sort((e, t) => t.x - e.x);
	for (let e of n) e.dead || e.move(t);
	let r = e.player, i = null;
	if (r && !r.dead && !r.liana && e.state === "play") for (let e of n) Vs(e) && Xr(r, e, e.ox, e.oy) && (!i || r.x >= e.x && r.x <= e.x + e.w && !(r.x >= i.x && r.x <= i.x + i.w) || e === r.raft) && (i = e);
	if (!(i && Ws(e, r, i)) && r?.raft) {
		let e = r.raft;
		r.raft = null, r.grounded || (r.carryVx = e.vx);
	}
	for (let e of n) e.dead || (e.load += ((r?.raft === e ? Math.max(-1, Math.min(1, (r.x - e.cx) / (e.w / 2))) : 0) - e.load) * Math.min(1, t * 6));
	let a = null;
	for (let e of n) e.crew = 0;
	for (let t of e.entities) {
		let e = t.carrier;
		if (e) {
			if (e.dead || t.dead || t.deadT >= 0 || !Vs(e)) {
				t.carrier = null;
				continue;
			}
			t.x += e.x - e.ox, t.y += e.y - e.oy, e.crew++, e.z < q.washZ && (a ??= []).push(t);
		}
	}
	if (a) for (let t of a) Ks(e, t, t.carrier);
	for (let e of n) {
		if (e.dead) continue;
		let n = r?.raft !== e && !e.crew;
		e.state === "float" && e.aground && n && !e.dock.cfg.keep && Math.abs((r?.x ?? 1e9) - e.cx) >= q.strandClear ? (e.stillT += t, e.stillT >= q.strandAfter - Bs && e.gone("strand")) : e.stillT = 0;
	}
	n.some((e) => e.dead) && (e.rafts = n.filter((e) => !e.dead));
}
function Ks(e, t, n = null) {
	t.dead || t.deadT >= 0 || (t.carrier = null, t.defeat("wash"), e.addScore?.(100, t.x, t.y + t.h + .3), e.events.emit(G.RAFT, {
		x: t.x,
		y: t.y,
		w: n?.w ?? 0,
		id: n?.id ?? "",
		phase: "wash",
		enemy: t.kind
	}));
}
var qs = class {
	constructor(e, t) {
		this.game = e, this.cfg = t, this.isDock = !0, this.dead = !1, this.x = this.px = t.x + t.w / 2, this.y = this.py = t.deck, this.w = t.w, this.h = .3, this.raft = null, this.leftT = -1, this.n = 0, this.obj = new w(), this.batch = zs(e), this.batch.addDock(this), e.rafts ??= [], this.spawnRaft(!1);
	}
	get aabb() {
		return {
			x0: this.cfg.x,
			x1: this.cfg.x + this.w,
			y0: this.y - .3,
			y1: this.y
		};
	}
	spawnRaft(e) {
		this.n++;
		let t = new Us(this.game, this, { slide: e });
		return this.raft = t, this.leftT = -1, this.game.rafts.push(t), e && t.ev("restock"), t;
	}
	left() {
		let e = this.raft;
		return !e || e.dead ? !0 : Math.abs(e.x - this.cfg.x) >= q.restockDist - Bs || e.state === "tip" || e.state === "fall" || e.state === "plunge";
	}
	step(e) {
		let t = this.game;
		if (this.leftT < 0) {
			this.left() && (this.leftT = 0);
			return;
		}
		if (this.leftT += e, this.leftT < q.restockDelay - Bs || t.rafts.filter((e) => !e.dead).length >= q.maxRafts) return;
		let n = this.cfg.x, r = n + this.w;
		t.rafts.some((e) => !e.dead && e.dock !== this && e.state !== "fall" && e.x < r && e.x + e.w > n && Math.abs(e.y - this.cfg.deck) < 1.2) || this.spawnRaft(!0);
	}
	reset() {
		let e = this.game;
		for (let t of e.rafts) if (t.dock === this && !t.dead) {
			t.dead = !0, e.player?.raft === t && (e.player.raft = null);
			for (let n of e.entities) n.carrier === t && (n.carrier = null);
		}
		e.rafts = e.rafts.filter((e) => !e.dead), this.spawnRaft(!1);
	}
	sync(e, t) {
		this.batch.alpha = e, this.batch.t = t;
	}
	remove() {
		this.dead = !0, this.batch.dirty = !0, this.obj.parent?.remove(this.obj);
	}
}, Js = Object.freeze({
	shallow: 7327668,
	bed: 10467476,
	deep: 1531996,
	abyss: 666670,
	eddy: 1198668,
	streak: 12579552,
	foam: 16056315,
	post: 5913380,
	rope: 14204808
}), Ys = Bo + .06, Xs = Vo - .4, Zs = "\nattribute vec4 aInfo;\nattribute vec2 aSurf;\nvarying vec4 vInfo;\nvarying vec3 vW;\nvarying vec2 vSurf;\n#include <fog_pars_vertex>\nvoid main() {\n  vInfo = aInfo; vSurf = aSurf;\n  vec4 world = modelMatrix * vec4(position, 1.0);\n  if (aInfo.x < 0.5) world.y += 0.025 * sin(world.x * 1.7 - uTime * 2.0 * aInfo.y + world.z * 2.3);   // surface swell\n  vW = world.xyz;\n  vec4 mvPosition = viewMatrix * world;\n  gl_Position = projectionMatrix * mvPosition;\n  #include <fog_vertex>\n}", Qs = `
uniform vec3 uShallow; uniform vec3 uBed; uniform vec3 uDeep; uniform vec3 uAbyss; uniform vec3 uEddy;
uniform vec3 uStreak; uniform vec3 uFoam; uniform float uLow;
varying vec4 vInfo;
varying vec2 vSurf;
varying vec3 vW;
#include <fog_pars_fragment>
float h12(vec2 p) { vec3 p3 = fract(vec3(p.xyx) * 0.1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
float vn(vec2 p) { vec2 i = floor(p), f = fract(p); vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(h12(i), h12(i + vec2(1, 0)), u.x), mix(h12(i + vec2(0, 1)), h12(i + vec2(1, 1)), u.x), u.y); }
void main() {
  float kind = vInfo.x, u = vInfo.y, lipD = vInfo.z, depth = vInfo.w;
  vec3 col; float alpha = 0.92, foam = 0.0;
  float t = uTime;
  if (kind > 1.5) {
    // ---- falls: vertical streaks accelerating down, ragged sides (x across the pour: fract of the strip coordinate)
    float v = lipD;                       // 0 at the lip → 1 at the pool (packed in z for this kind)
    float flow = vW.y * 0.9 - t * 5.5;
    float s = vn(vec2(vW.x * 5.0, flow)) * 0.6 + vn(vec2(vW.x * 11.0 + 3.0, flow * 1.7)) * 0.4;
    col = mix(uDeep, uStreak, smoothstep(0.3, 0.6, s));
    col = mix(col, uFoam, smoothstep(0.55, 0.72, s) + smoothstep(0.75, 1.0, v));
    col = mix(col, uFoam, 1.0 - smoothstep(0.0, 0.15, v));
  } else {
    float flowX = vW.x - t * u;
    float deep = step(0.5, depth), eddy = step(1.5, depth);
    if (kind < 0.5) {
      // ---- surface: streaks along the current, foam flecks, the white water before a lip
      float s = vn(vec2(flowX * 1.2, vW.z * 3.5)) * 0.65 + vn(vec2(flowX * 3.1, vW.z * 7.0 + 5.0)) * 0.35;
      vec3 base = mix(mix(uShallow, uBed, 0.35 * vn(vec2(vW.x * 1.7, vW.z * 1.7))), uDeep, deep);
      base = mix(base, uEddy, eddy);
      col = mix(base, uStreak, smoothstep(0.62, 0.8, s) * (0.55 - 0.2 * deep));
      if (eddy > 0.5) {
        vec2 q = vec2(vW.x - (floor(vW.x / 6.0) * 6.0 + 3.0), vW.z);
        float a = atan(q.y, q.x) + t * 0.6, r = length(q);
        col = mix(col, uFoam, smoothstep(0.7, 0.9, vn(vec2(a * 2.0, r * 2.5 - t * 0.3))) * 0.55);
      }
      float ww = 1.0 - smoothstep(0.0, 2.0, lipD);
      float wn = vn(vec2(flowX * 2.5, vW.z * 4.0 - t));
      col = mix(col, uFoam, ww * smoothstep(0.35 - 0.3 * ww, 0.6, wn));
      float pw = 1.0 - smoothstep(0.0, 2.6, vSurf.y);                                   // the plunge pool's churn
      float pn = vn(vec2(vW.x * 3.0 - t * 1.5, vW.z * 3.0 + t * 2.3)) * 0.6 + vn(vec2(vW.x * 7.0 + t, vW.z * 6.0 - t * 3.0)) * 0.4;
      col = mix(col, uFoam, pw * smoothstep(0.3 - 0.25 * pw, 0.55, pn));
      foam = max(ww, pw) * 0.6;
      col = mix(col, uFoam, smoothstep(${Ys.toFixed(3)} - 0.12, ${Ys.toFixed(3)}, vW.z) * 0.75);     // the waterline rim
      alpha = mix(deep > 0.5 ? 0.86 : 0.66, 1.0, foam);
    } else {
      // ---- front face: the water body, darker toward the bed; the shallows show the bed's stones
      float dy = max(0.0, vSurf.x - vW.y);
      col = deep > 0.5 ? mix(uDeep * 0.9, uAbyss, smoothstep(0.2, 3.2, dy)) : mix(uShallow * 0.92, uBed * 0.8, smoothstep(0.0, 0.6, dy));
      col = mix(col, uEddy * 0.9, eddy * (1.0 - smoothstep(0.5, 3.0, dy)));
      float s = vn(vec2(flowX * 1.1, vW.y * 3.0));
      col = mix(col, uStreak, smoothstep(0.68, 0.85, s) * 0.3 * (1.0 - smoothstep(0.0, 1.4, dy)));
      float ww = 1.0 - smoothstep(0.0, 2.0, lipD);
      col = mix(col, uFoam, ww * smoothstep(0.5, 0.8, vn(vec2(flowX * 2.0, vW.y * 5.0 - t * 2.0))) * (1.0 - smoothstep(0.0, 0.9, dy)));
      float pw = (1.0 - smoothstep(0.0, 2.6, vSurf.y)) * (1.0 - smoothstep(0.0, 1.2, dy));
      col = mix(col, uFoam, pw * smoothstep(0.4, 0.7, vn(vec2(vW.x * 3.0 - t * 1.5, vW.y * 4.0 + t * 3.0))));
      col = mix(col, uFoam, (1.0 - smoothstep(0.02, 0.09, dy)) * 0.85);      // the waterline
      // see-through near the surface (a dunked raft, a wading Mara, the shallows' bed), opaque toward the bed
      alpha = deep > 0.5 ? mix(0.62, 0.97, smoothstep(0.1, 1.8, dy)) : mix(0.5, 0.8, smoothstep(0.0, 0.6, dy));
      alpha = max(alpha, (1.0 - smoothstep(0.02, 0.09, dy)) * 0.95);
    }
  }
  gl_FragColor = vec4(col, alpha);
  #include <fog_fragment>
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;
function $s(e) {
	return new ec(e);
}
var ec = class {
	constructor(e) {
		this.game = e;
		let t = e.river, n = e.map, r = [];
		for (let e of t.reaches) {
			let i = e.deck - q.fb, a = e.x0, o = e.x1 + 1, s = e.kind === "shallow" ? 0 : e.ashore ? 2 : 1, c = e.lip ? e.lip.x : 1e4, l = i;
			for (let t = e.x0; t <= e.x1; t++) {
				let r = -2;
				for (let i = e.deck - 2; i >= 0; i--) if (n.isSolid(t, i)) {
					r = i + 1;
					break;
				}
				l = Math.min(l, r);
			}
			let u = t.lips.find((t) => t.lower === e)?.x ?? -1e4;
			r.push(tc(a, o, (e) => [
				e,
				i,
				Xs
			], (e) => [
				e,
				i,
				Ys
			], 0, e.u, c, s, i, u)), r.push(tc(a, o, (e) => [
				e,
				i,
				Ys
			], (e) => [
				e,
				l - .02,
				Ys
			], 1, e.u, c, s, i, u));
		}
		for (let e of t.lips) {
			let t = e.upper.deck - q.fb, n = t - (e.lower.deck - q.fb - .1), i = [], a = [], o = [], s = [];
			for (let r = 0; r <= 10; r++) {
				let c = r / 10, l = t - n * c, u = e.x + .55 * Math.sqrt(c) * Math.min(1, n / 3);
				if (i.push(u - .15, l + .02, Ys + .04, u + 1, l + .02 - .15 * (1 - c), Ys + .04), a.push(2, e.upper.u, c, 1, 2, e.upper.u, c, 1), s.push(t, 1e4, t, 1e4), r < 10) {
					let e = r * 2;
					o.push(e, e + 2, e + 1, e + 1, e + 2, e + 3);
				}
			}
			let l = new le();
			l.setAttribute("position", new c(i, 3)), l.setAttribute("aInfo", new c(a, 4)), l.setAttribute("aSurf", new c(s, 2)), l.setIndex(o), r.push(l.toNonIndexed());
		}
		let i = je(r, !1);
		for (let e of r) e.dispose();
		i.computeBoundingSphere();
		let a = e.R?.tierName === "low";
		this.mat = new o({
			uniforms: ue.merge([Te.fog, {
				uShallow: { value: new F(Js.shallow) },
				uBed: { value: new F(Js.bed) },
				uDeep: { value: new F(Js.deep) },
				uAbyss: { value: new F(Js.abyss) },
				uEddy: { value: new F(Js.eddy) },
				uStreak: { value: new F(Js.streak) },
				uFoam: { value: new F(Js.foam) },
				uLow: { value: +!!a }
			}]),
			vertexShader: "uniform float uTime;\n" + Zs,
			fragmentShader: "uniform float uTime;\n" + Qs,
			fog: !0,
			transparent: !0,
			depthWrite: !1
		}), this.mat.uniforms.uTime = Fe.uTime, this.mesh = new V(i, this.mat), this.mesh.name = "river", this.mesh.frustumCulled = !1, this.mesh.userData.noOutline = !0, this.mesh.matrixAutoUpdate = !1, this.group = new w(), this.group.name = "riverBatch", this.group.add(this.mesh), this.addPosts(e);
	}
	addPosts(e) {
		let t = e.level?.def?.docks ?? [];
		if (!t.length) return;
		let n = je([new b(.13, .16, 1.9, 7).translate(0, .35, 0).toNonIndexed(), new b(.19, .19, .12, 7).translate(0, 1.25, 0).toNonIndexed()].map((e) => (e.deleteAttribute("uv"), e)), !1), r = new u(n, U({
			color: Js.post,
			rim: .4
		}), t.length), i = new xe();
		t.forEach((t, n) => {
			let a = (e.river.reaches.find((e) => t.x >= e.x0 && t.x <= e.x1)?.u ?? 1) >= 0 ? t.x - .25 : t.x + t.w + .25;
			r.setMatrixAt(n, i.makeTranslation(a, t.deck - 1, .95));
		}), r.castShadow = !0, r.receiveShadow = !0, r.name = "river-posts", r.computeBoundingSphere(), this.group.add(r);
	}
};
function tc(e, t, n, r, i, a, o, s, l = 0, u = -1e4) {
	let d = [], f = [], p = [], m = [], h = Math.max(1, Math.ceil(t - e));
	for (let c = 0; c <= h; c++) {
		let g = e + (t - e) * (c / h);
		d.push(...n(g), ...r(g));
		let _ = Math.max(0, o - g);
		f.push(i, a, _, s, i, a, _, s);
		let v = Math.max(0, g - u);
		if (m.push(l, v, l, v), c < h) {
			let e = c * 2;
			p.push(e, e + 1, e + 2, e + 1, e + 3, e + 2);
		}
	}
	let g = new le();
	g.setAttribute("position", new c(d, 3)), g.setAttribute("aInfo", new c(f, 4)), g.setAttribute("aSurf", new c(m, 2)), g.setIndex(p);
	let _ = g.toNonIndexed();
	return g.dispose(), _;
}
//#endregion
//#region .research/plataformgame/src/actors/props.js
var nc = null, rc = null;
function ic() {
	if (nc) return {
		geo: nc,
		mats: rc
	};
	let e = [], t = .36, n = .09, r = [
		[0, n * .55],
		[.12, n * .55],
		[.15, n * .35],
		[.24, n * .32],
		[.27, n * .5],
		[.31, n * .62],
		[t, n * .45],
		[.38, 0],
		[t, -.0405],
		[.31, -.09 * .62],
		[.27, -.045],
		[.24, -.0288],
		[.15, -.0315],
		[.12, -.0495],
		[0, -.0495]
	];
	for (let [t, n] of r.slice().reverse()) e.push(new be(t, n));
	let i = new ve(e, 28);
	i.rotateX(Math.PI / 2);
	let a = new C();
	for (let e = 0; e <= 10; e++) {
		let t = e / 10 * Math.PI * 2 + Math.PI / 2, n = e % 2 == 0 ? .13 : .065, r = Math.cos(t) * n, i = Math.sin(t) * n;
		e === 0 ? a.moveTo(r, i) : a.lineTo(r, i);
	}
	let o = new h(a, {
		depth: .012,
		bevelEnabled: !0,
		bevelThickness: .012,
		bevelSize: .012,
		bevelSegments: 2
	});
	o.translate(0, 0, n * .52);
	let s = o.clone();
	return s.rotateY(Math.PI), nc = {
		body: i,
		emblem: o,
		emblem2: s
	}, rc = {
		gold: U({
			color: z.gold,
			rim: 1.1,
			rimColor: 16775104,
			spec: .7,
			softSpec: !0,
			emissive: 7027200,
			emissiveIntensity: .25
		}),
		emblem: U({
			color: z.goldLight,
			rim: 1,
			spec: .75,
			softSpec: !0,
			emissive: 8015872,
			emissiveIntensity: .3
		})
	}, {
		geo: nc,
		mats: rc
	};
}
var ac = null;
function oc() {
	if (ac) return ac;
	let { geo: e } = ic(), t = new F(z.gold), n = new F(z.goldLight), r = (e, t) => {
		let n = e.index ? e.toNonIndexed() : e.clone();
		for (let e of Object.keys(n.attributes)) e !== "position" && e !== "normal" && n.deleteAttribute(e);
		let r = new Float32Array(n.attributes.position.count * 3);
		for (let e = 0; e < r.length; e += 3) r[e] = t.r, r[e + 1] = t.g, r[e + 2] = t.b;
		return n.setAttribute("color", new P(r, 3)), n;
	};
	return ac = je([
		r(e.body, t),
		r(e.emblem, n),
		r(e.emblem2, n)
	], !1), ac.userData.persistent = !0, ac;
}
function sc(e, t) {
	return new o({
		uniforms: {
			uColor: { value: new F(e) },
			uThickness: { value: t }
		},
		vertexShader: "\n      uniform float uThickness;\n      #include <common>\n      void main() {\n        #include <beginnormal_vertex>\n        #include <begin_vertex>\n        transformed += normalize(objectNormal) * uThickness;\n        #include <project_vertex>\n      }",
		fragmentShader: "\n      uniform vec3 uColor;\n      void main() { gl_FragColor = vec4(uColor, 1.0);\n        #include <colorspace_fragment>\n      }",
		side: 1,
		polygonOffset: !0,
		polygonOffsetFactor: 2,
		polygonOffsetUnits: 4
	});
}
var cc = new xe(), lc = new s(), uc = new B(), dc = new B(), fc = new B(0, 1, 0), pc = class e {
	constructor({ shadows: e = !0, capacity: n = 256 } = {}) {
		this.coins = [], this.capacity = n;
		let r = oc(), i = U({
			vertexColors: !0,
			rim: 1.1,
			rimColor: 16775104,
			spec: .7,
			softSpec: !0,
			emissive: 7027200,
			emissiveIntensity: .28
		});
		this.mesh = new u(r, i, n), this.hull = new u(r, sc(8010240, .012), n), this.hull.instanceMatrix = this.mesh.instanceMatrix, this.hull.userData.isOutline = !0;
		for (let e of [this.mesh, this.hull]) e.count = 0, e.frustumCulled = !1, e.matrixAutoUpdate = !1, e.instanceMatrix.setUsage(t);
		this.mesh.castShadow = e, this.mesh.receiveShadow = !1, this.hull.castShadow = !1, this.mesh.name = "coins", this.hull.name = "coins-outline", this.group = new w(), this.group.name = "coinBatch", this.group.add(this.mesh, this.hull);
	}
	add(e) {
		this.coins.length < this.capacity && this.coins.push(e);
	}
	update(t = -Infinity, n = Infinity) {
		let r = this.mesh.instanceMatrix.array, i = e._pose, a = 0, o = 0;
		for (let e = 0; e < this.coins.length; e++) {
			let s = this.coins[e];
			if (s.dead) {
				if (s.transient) continue;
				this.coins[o++] = s;
				continue;
			}
			this.coins[o++] = s, s.pose(i), !(i.x < t || i.x > n) && (lc.setFromAxisAngle(fc, i.rot), cc.compose(uc.set(i.x, i.y, i.z), lc, dc.setScalar(i.s)), cc.toArray(r, a * 16), a++);
		}
		return this.coins.length = o, this.mesh.count = this.hull.count = a, this.mesh.instanceMatrix.needsUpdate = !0, a;
	}
};
pc._pose = {
	x: 0,
	y: 0,
	z: 0,
	rot: 0,
	s: 1
};
var mc = null;
function hc() {
	if (mc) return mc;
	let e = document.createElement("canvas");
	e.width = e.height = 128;
	let t = e.getContext("2d"), n = t.createRadialGradient(64, 64, 4, 64, 64, 62);
	return n.addColorStop(0, "rgba(40,20,70,0.55)"), n.addColorStop(.6, "rgba(40,20,70,0.35)"), n.addColorStop(1, "rgba(40,20,70,0)"), t.fillStyle = n, t.fillRect(0, 0, 128, 128), mc = new ne(e), mc.colorSpace = Ce, mc;
}
function gc(e = .9) {
	let t = new V(new f(e, e), new N({
		map: hc(),
		transparent: !0,
		depthWrite: !1,
		polygonOffset: !0,
		polygonOffsetFactor: -2
	}));
	return t.rotation.x = -Math.PI / 2, t.renderOrder = 2, t;
}
//#endregion
//#region tmp/mara-play-source/node_modules/three/examples/jsm/geometries/RoundedBoxGeometry.js
var _c = new B();
function vc(e, t, n, r, i, a) {
	let o = 2 * Math.PI * i / 4, s = Math.max(a - 2 * i, 0), c = Math.PI / 4;
	_c.copy(t), _c[r] = 0, _c.normalize();
	let l = .5 * o / (o + s), u = 1 - _c.angleTo(e) / c;
	return Math.sign(_c[n]) === 1 ? u * l : s / (o + s) + l + l * (1 - u);
}
var yc = class e extends R {
	constructor(e = 1, t = 1, n = 1, r = 2, i = .1) {
		let a = r * 2 + 1;
		if (i = Math.min(e / 2, t / 2, n / 2, i), super(1, 1, 1, a, a, a), this.type = "RoundedBoxGeometry", this.parameters = {
			width: e,
			height: t,
			depth: n,
			segments: r,
			radius: i
		}, a === 1) return;
		let o = this.toNonIndexed();
		this.index = null, this.attributes.position = o.attributes.position, this.attributes.normal = o.attributes.normal, this.attributes.uv = o.attributes.uv;
		let s = new B(), c = new B(), l = new B(e, t, n).divideScalar(2).subScalar(i), u = this.attributes.position.array, d = this.attributes.normal.array, f = this.attributes.uv.array, p = u.length / 6, m = new B(), h = .5 / a;
		for (let r = 0, a = 0; r < u.length; r += 3, a += 2) switch (s.fromArray(u, r), c.copy(s), c.x -= Math.sign(c.x) * h, c.y -= Math.sign(c.y) * h, c.z -= Math.sign(c.z) * h, c.normalize(), u[r + 0] = l.x * Math.sign(s.x) + c.x * i, u[r + 1] = l.y * Math.sign(s.y) + c.y * i, u[r + 2] = l.z * Math.sign(s.z) + c.z * i, d[r + 0] = c.x, d[r + 1] = c.y, d[r + 2] = c.z, Math.floor(r / p)) {
			case 0:
				m.set(1, 0, 0), f[a + 0] = vc(m, c, "z", "y", i, n), f[a + 1] = 1 - vc(m, c, "y", "z", i, t);
				break;
			case 1:
				m.set(-1, 0, 0), f[a + 0] = 1 - vc(m, c, "z", "y", i, n), f[a + 1] = 1 - vc(m, c, "y", "z", i, t);
				break;
			case 2:
				m.set(0, 1, 0), f[a + 0] = 1 - vc(m, c, "x", "z", i, e), f[a + 1] = vc(m, c, "z", "x", i, n);
				break;
			case 3:
				m.set(0, -1, 0), f[a + 0] = 1 - vc(m, c, "x", "z", i, e), f[a + 1] = 1 - vc(m, c, "z", "x", i, n);
				break;
			case 4:
				m.set(0, 0, 1), f[a + 0] = 1 - vc(m, c, "x", "y", i, e), f[a + 1] = 1 - vc(m, c, "y", "x", i, t);
				break;
			case 5: m.set(0, 0, -1), f[a + 0] = vc(m, c, "x", "y", i, e), f[a + 1] = 1 - vc(m, c, "y", "x", i, t);
		}
	}
	static fromJSON(t) {
		return new e(t.width, t.height, t.depth, t.segments, t.radius);
	}
}, bc = new xe(), xc = new s(), Sc = new oe(), Cc = new B(), wc = new B(), Tc = new F();
function Ec(e, t, { p: n = [
	0,
	0,
	0
], r = [
	0,
	0,
	0
], s: i = [
	1,
	1,
	1
] } = {}) {
	let a = e.index ? e.toNonIndexed() : e;
	for (let e of Object.keys(a.attributes)) e !== "position" && e !== "normal" && a.deleteAttribute(e);
	a.applyMatrix4(bc.compose(Cc.set(...n), xc.setFromEuler(Sc.set(...r)), wc.set(...i)));
	let o = a.attributes.position.count, s = new Float32Array(o * 3);
	Tc.set(t);
	for (let e = 0; e < o; e++) s[e * 3] = Tc.r, s[e * 3 + 1] = Tc.g, s[e * 3 + 2] = Tc.b;
	return a.setAttribute("color", new P(s, 3)), a;
}
function Dc(e) {
	let t = je(e, !1);
	return t.computeBoundingSphere(), t.userData.persistent = !0, t;
}
var Oc = null, kc = () => Oc ??= U({
	vertexColors: !0,
	rim: .6,
	spec: .2
}), Ac = /* @__PURE__ */ new Map();
function jc(e) {
	if (Ac.has(e)) return Ac.get(e);
	let t = e === "fly", n = t ? 256 : 160, r = t ? 160 : 224, i = document.createElement("canvas");
	i.width = n, i.height = r;
	let a = i.getContext("2d");
	a.beginPath(), t ? (a.moveTo(0, 0), a.lineTo(n, 0), a.lineTo(n * .8, r / 2), a.lineTo(n, r), a.lineTo(0, r)) : (a.moveTo(0, 0), a.lineTo(n, 0), a.lineTo(n, r), a.lineTo(n / 2, r * .8), a.lineTo(0, r)), a.closePath(), a.save(), a.clip();
	let o = t ? r * .5 : r * .46, s = a.createLinearGradient(0, 0, 0, o);
	s.addColorStop(0, "#2fc596"), s.addColorStop(1, "#148a64"), a.fillStyle = s, a.fillRect(0, 0, n, o), s = a.createLinearGradient(0, o, 0, r), s.addColorStop(0, "#e82a36"), s.addColorStop(1, "#9e1220"), a.fillStyle = s, a.fillRect(0, o, n, r - o), a.fillStyle = "#ffc21a", a.fillRect(0, o - 5, n, 10), a.strokeStyle = "#ffd35a", a.lineWidth = 5, a.setLineDash([10, 7]), a.strokeRect(9, 9, n - 18, r - 18), a.setLineDash([]);
	let c = t ? n * .4 : n / 2, l = o, u = Math.min(n, r) * .2;
	a.fillStyle = "#6a3a00", a.beginPath();
	for (let e = 0; e < 24; e++) {
		let t = e / 24 * Math.PI * 2, n = e % 2 ? u * 1.28 : u * 1.62;
		a.lineTo(c + Math.cos(t) * n, l + Math.sin(t) * n);
	}
	a.closePath(), a.fill(), a.fillStyle = "#ffc21a", a.beginPath();
	for (let e = 0; e < 24; e++) {
		let t = e / 24 * Math.PI * 2, n = e % 2 ? u * 1.18 : u * 1.5;
		a.lineTo(c + Math.cos(t) * n, l + Math.sin(t) * n);
	}
	a.closePath(), a.fill(), a.fillStyle = "#6a3a00", a.beginPath(), a.arc(c, l, u * 1.02, 0, Math.PI * 2), a.fill(), a.fillStyle = "#fff07a", a.beginPath(), a.arc(c, l, u * .9, 0, Math.PI * 2), a.fill(), a.fillStyle = "#ffc21a", a.beginPath(), a.arc(c, l, u * .55, 0, Math.PI * 2), a.fill(), a.restore();
	let d = new ne(i);
	return d.colorSpace = Ce, d.anisotropy = 4, d.userData.persistent = !0, Ac.set(e, d), d;
}
function Mc({ mode: e = "fly", w: t = 1.1, h: n = .72, active: r = 1, amp: i = .11, speed: a = 4.2 } = {}) {
	let o = e === "fly", s = new f(t, n, o ? 10 : 5, o ? 4 : 8);
	s.translate(o ? t / 2 : 0, o ? 0 : -n / 2, 0);
	let c = { value: r }, l = U({
		map: jc(e),
		rim: .8,
		spec: .05,
		side: 2
	});
	l.alphaTest = .5;
	let u = l.onBeforeCompile;
	l.onBeforeCompile = (e) => {
		u(e), Object.assign(e.uniforms, {
			uTime: Fe.uTime,
			uAct: c,
			uLen: { value: o ? t : n },
			uAmp: { value: i },
			uSpd: { value: a }
		}), e.vertexShader = e.vertexShader.replace("#include <common>", "#include <common>\nuniform float uTime; uniform float uLen; uniform float uAmp; uniform float uSpd;").replace("#include <begin_vertex>", `#include <begin_vertex>
  {
    float along = ${o ? "transformed.x" : "-transformed.y"};   // 0 at the attached edge
    float across = ${o ? "transformed.y" : "transformed.x"};
    float k = clamp(along / uLen, 0.0, 1.0);
    float wv = sin(uTime * uSpd - along * 5.2 + across * 1.6) + 0.35 * sin(uTime * uSpd * 1.9 - along * 9.0);
    transformed.z += wv * uAmp * k;
    ${o ? "transformed.y -= k * k * 0.06 + wv * 0.018 * k;" : "transformed.x += wv * 0.03 * k;"}
  }`), e.fragmentShader = e.fragmentShader.replace("#include <common>", "#include <common>\nuniform float uAct;").replace("#include <map_fragment>", "#include <map_fragment>\n  {\n    vec3 col = diffuseColor.rgb;\n    float l = dot(col, vec3(0.299, 0.587, 0.114));\n    vec3 dull = mix(vec3(l), col, 0.15) * vec3(0.72, 0.76, 0.72);\n    float gold = smoothstep(0.62, 0.8, col.g) * smoothstep(0.55, 0.2, col.b);   // gold emblem / band / stitches\n    diffuseColor.rgb = mix(dull, col, uAct);\n    totalEmissiveRadiance += col * gold * uAct * 0.45;\n  }");
	}, l.customProgramCacheKey = () => `banner-${e}-v1${Ie.low ? "-lite" : ""}`;
	let d = new V(s, l);
	return d.userData.noOutline = !0, d.userData.act = c, d.castShadow = !0, d.customDepthMaterial = new Se({
		depthPacking: A,
		map: l.map,
		alphaTest: .5
	}), d;
}
var Nc = {
	a: 8095615,
	b: 7042150,
	c: 8551532,
	base: 5397075,
	moss: 3888432,
	mossLit: 5663288,
	groove: 2760213
};
function Pc(e, t) {
	return e.setAttribute("stoneK", new P(new Float32Array(e.attributes.position.count).fill(t), 1)), e;
}
var Fc = null;
function Ic() {
	if (Fc) return Fc;
	let e = U({
		vertexColors: !0,
		rim: .35,
		spec: 0,
		sheen: .1
	}), t = e.onBeforeCompile;
	return e.onBeforeCompile = (e, n) => {
		t(e, n), e.vertexShader = e.vertexShader.replace("#include <common>", "#include <common>\nattribute float stoneK; varying float vStK; varying vec3 vStP; varying vec3 vStN;").replace("#include <begin_vertex>", "#include <begin_vertex>\nvStK = stoneK; vStP = position; vStN = objectNormal;"), e.fragmentShader = e.fragmentShader.replace("#include <common>", "#include <common>\nvarying float vStK; varying vec3 vStP; varying vec3 vStN;" + Ve).replace("#include <color_fragment>", "#include <color_fragment>\nif (vStK > 0.5) {\n  vec3 q = vStP;\n  vec2 u = abs(vStN.y) > 0.6 ? q.xz : (abs(vStN.x) > 0.6 ? q.zy : q.xy);      // face-aligned (no smearing)\n  float n = evn(u * 4.3 + 3.1) * 0.55 + evn(u * 11.0 + 7.7) * 0.3 + evn(u * 29.0) * 0.15;\n  vec3 c = diffuseColor.rgb * (0.72 + 0.5 * n);\n  c *= mix(1.0, 0.84, smoothstep(0.5, 0.85, evn(u * 1.3 + vec2(5.0, q.y * 0.6))));   // large damp stains\n  c *= 1.0 - smoothstep(0.8, 0.92, evn(u * 41.0 + 1.3)) * 0.3;                        // pitting\n  float li = smoothstep(0.72, 0.8, evn(u * 6.5 + 11.0)) * step(-0.3, vStN.y);\n  c = mix(c, vec3(0.6, 0.62, 0.5), li * 0.2);                                          // lichen crusts\n  c = mix(c, c * vec3(0.8, 0.86, 0.7), smoothstep(0.5, 0.75, evn(vec2(u.x * 9.0, q.y * 1.3))) * 0.4);   // rain runs\n  c *= mix(0.7, 1.0, smoothstep(0.1, 1.2, q.y));                                       // grime / damp toward the foot\n  c *= mix(vec3(1.0), vec3(0.78, 0.84, 0.86), smoothstep(0.1, -0.7, vStN.y));         // under-sides: cool, dark\n  diffuseColor.rgb = c;\n}");
	}, e.customProgramCacheKey = () => `totem-stone-v1${Ie.low ? "-lite" : ""}`, Fc = e;
}
var Lc = (e, t) => {
	let n = Math.sin(e * 127.1 + t * 311.7) * 43758.5453;
	return n - Math.floor(n);
};
function Rc(e, t, n, r, i) {
	let a = new yc(e, t, n, 2, r), o = a.attributes.position, s = new B(), c = [];
	for (let r = 0; r < 3 && !(r === 2 && Lc(i, 9) < .5); r++) {
		let a = new B((Lc(i, r) < .5 ? -1 : 1) * e / 2, (Lc(i + 1, r) < .65 ? 1 : -1) * t / 2, (Lc(i + 2, r) < .7 ? 1 : -1) * n / 2);
		c.push({
			c: a,
			r: .07 + .07 * Lc(i + 3, r)
		});
	}
	for (let e = 0; e < o.count; e++) {
		s.fromBufferAttribute(o, e);
		for (let e of c) {
			let t = s.distanceTo(e.c);
			t < e.r && s.multiplyScalar(1 - (e.r - t) * .6 / Math.max(.2, s.length()));
		}
		s.x += (Lc(s.y * 7 + i, s.z * 5) - .5) * .014, s.z += (Lc(s.y * 5 + i, s.x * 7) - .5) * .014, o.setXYZ(e, s.x, s.y, s.z);
	}
	return a.computeVertexNormals(), a;
}
var zc = null;
function Bc() {
	if (zc) return zc;
	let e = Nc, t = (e) => Pc(e, 1), n = (e) => Pc(e, 0), r = [
		t(Ec(Rc(1, .24, .97, .05, 1), e.base, {
			p: [
				.02,
				.12,
				0
			],
			r: [
				0,
				.05,
				0
			]
		})),
		t(Ec(Rc(.6, .64, .57, .06, 2), e.a, {
			p: [
				.01,
				.56,
				0
			],
			r: [
				0,
				.08,
				.014
			]
		})),
		t(Ec(Rc(.5, .58, .5, .05, 3), e.b, {
			p: [
				-.02,
				1.17,
				.01
			],
			r: [
				0,
				-.07,
				.02
			]
		})),
		t(Ec(Rc(.57, .6, .55, .06, 4), e.c, {
			p: [
				.01,
				1.76,
				-.01
			],
			r: [
				0,
				.05,
				-.016
			]
		})),
		t(Ec(Rc(.74, .14, .71, .04, 5), e.base, {
			p: [
				0,
				2.13,
				0
			],
			r: [
				0,
				-.03,
				.01
			]
		})),
		n(Ec(new b(.36, .22, .28, 10), 3813418, { p: [
			0,
			2.33,
			0
		] })),
		n(Ec(new ae(.34, .035, 5, 14), 3023902, {
			p: [
				0,
				2.46,
				0
			],
			r: [
				Math.PI / 2,
				0,
				0
			]
		})),
		n(Ec(new O(.17, 7, 5), e.mossLit, {
			p: [
				-.32,
				.27,
				.3
			],
			s: [
				1.5,
				.42,
				1
			]
		})),
		n(Ec(new O(.13, 7, 5), e.moss, {
			p: [
				-.02,
				.26,
				.4
			],
			s: [
				1.7,
				.38,
				.75
			]
		})),
		n(Ec(new O(.13, 7, 5), e.moss, {
			p: [
				.36,
				.26,
				-.22
			],
			s: [
				1.3,
				.42,
				1.4
			]
		})),
		n(Ec(new O(.1, 6, 4), e.moss, {
			p: [
				-.38,
				.26,
				-.3
			],
			s: [
				1.2,
				.4,
				1.2
			]
		})),
		n(Ec(new O(.1, 6, 5), e.moss, {
			p: [
				-.15,
				.6,
				.285
			],
			s: [
				.75,
				2,
				.25
			]
		})),
		n(Ec(new O(.1, 6, 4), e.mossLit, {
			p: [
				.22,
				.9,
				.22
			],
			s: [
				1.4,
				.42,
				1
			]
		})),
		n(Ec(new O(.09, 6, 4), e.moss, {
			p: [
				.21,
				1.47,
				.22
			],
			s: [
				1.4,
				.4,
				1
			]
		})),
		n(Ec(new O(.09, 6, 4), e.moss, {
			p: [
				-.26,
				2.2,
				.26
			],
			s: [
				1.3,
				.35,
				.9
			]
		})),
		n(Ec(new b(.05, .065, 3.75, 6), z.woodDark, { p: [
			0,
			1.875,
			-.36
		] })),
		n(Ec(new O(.1, 8, 6), z.gold, { p: [
			0,
			3.8,
			-.36
		] }))
	];
	for (let t = 0; t < 8; t++) {
		let i = t / 8 * Math.PI * 2;
		r.push(n(Ec(new R(.035, .1, .02), e.groove, {
			p: [
				Math.cos(i) * .15,
				1.15 + Math.sin(i) * .15,
				.26
			],
			r: [
				0,
				0,
				i + Math.PI / 2
			]
		})));
	}
	r.push(n(Ec(new ae(.09, .022, 4, 12), e.groove, { p: [
		0,
		1.15,
		.255
	] })));
	let i = [Ec(new b(.27, .27, .03, 12), 16777215, { p: [
		0,
		2.4,
		0
	] })];
	return zc = {
		body: Dc(r),
		embers: Dc(i)
	}, zc;
}
function Vc() {
	let e = Bc(), t = new w(), n = new V(e.body, Ic());
	n.castShadow = !0, n.receiveShadow = !0, Be(n, 1707528, .015);
	let r = new N({ color: 2757128 }), i = new V(e.embers, r);
	i.userData.noOutline = !0;
	let a = Mc({
		mode: "fly",
		w: 1.45,
		h: .92,
		active: 0
	});
	a.position.set(.05, 3.22, -.36), t.add(n, i, a);
	let o = new F(2757128), s = new F(16751146);
	return {
		group: t,
		setActive(e) {
			a.userData.act.value = e, r.color.copy(o).lerp(s, e);
		},
		update(e, t) {
			t > .99 && r.color.copy(s).multiplyScalar(.85 + .15 * Math.sin(e * 9) * Math.sin(e * 5.3));
		}
	};
}
var Hc = {
	grab: 6,
	sunY: 6.15,
	bannerY: 5.05
}, Uc = null;
function Wc() {
	if (Uc) return Uc;
	let e = z.stoneLight, t = z.stoneMid, n = z.stoneCream, r = z.gold, i = z.goldLight, a = z.mossJade, o = Hc.sunY - .62, s = [
		Ec(new R(1.9, .5, 1.6), t, { p: [
			0,
			.25,
			0
		] }),
		Ec(new R(1.5, .5, 1.3), e, {
			p: [
				0,
				.72,
				0
			],
			r: [
				0,
				.05,
				0
			]
		}),
		Ec(new R(1.56, .1, 1.36), a, {
			p: [
				0,
				1,
				0
			],
			r: [
				0,
				.05,
				0
			]
		}),
		Ec(new R(1.62, .08, 1.42), r, { p: [
			0,
			.5,
			0
		] }),
		Ec(new b(.15, .2, o - 1, 12), n, { p: [
			0,
			1 + (o - 1) / 2,
			0
		] }),
		Ec(new b(.34, .24, .3, 12), r, { p: [
			0,
			o + .1,
			0
		] }),
		Ec(new b(.24, .32, .14, 12), i, { p: [
			0,
			o - .12,
			0
		] }),
		Ec(new R(1.45, .09, .09), r, { p: [
			-.62,
			Hc.bannerY + .02,
			0
		] })
	];
	for (let e = 0; e < 5; e++) {
		let t = 1.35 + e * (o - 1.6) / 4;
		s.push(Ec(new b(.21, .21, .11, 12), r, { p: [
			0,
			t,
			0
		] })), e < 4 && s.push(Ec(new R(.08, .3, .04), 1276508, { p: [
			0,
			t + .5,
			.18
		] }));
	}
	let c = [Ec(new b(.62, .62, .16, 24), r, { r: [
		Math.PI / 2,
		0,
		0
	] }), Ec(new b(.4, .4, .2, 20), i, { r: [
		Math.PI / 2,
		0,
		0
	] })];
	for (let e = 0; e < 12; e++) {
		let t = e / 12 * Math.PI * 2, n = e % 2 ? .34 : .5;
		c.push(Ec(new ye(.12, n, 4), r, {
			p: [
				Math.cos(t) * (.72 + n / 2),
				Math.sin(t) * (.72 + n / 2),
				0
			],
			r: [
				0,
				0,
				t - Math.PI / 2
			]
		}));
	}
	return Uc = {
		body: Dc(s),
		sun: Dc(c)
	}, Uc;
}
var Gc = null, Kc = null, qc = null;
function Jc(e, t, n) {
	let r = document.createElement("canvas");
	r.width = e, r.height = t, n(r.getContext("2d"), e, t);
	let i = new ne(r);
	return i.colorSpace = Ce, i.userData.persistent = !0, i;
}
function Yc() {
	return Gc ??= Jc(64, 256, (e, t, n) => {
		let r = e.createImageData(t, n);
		for (let e = 0; e < n; e++) for (let i = 0; i < t; i++) {
			let a = i / (t - 1) - .5, o = e / (n - 1), s = Math.max(0, 1 - Math.abs(a) * 2) ** 1.4 * o ** .75, c = (e * t + i) * 4;
			r.data[c] = 255, r.data[c + 1] = 222, r.data[c + 2] = 140, r.data[c + 3] = s * 255;
		}
		e.putImageData(r, 0, 0);
	});
}
function Xc() {
	return Kc ??= Jc(128, 128, (e) => {
		let t = e.createRadialGradient(64, 64, 4, 64, 64, 63);
		t.addColorStop(0, "rgba(255,236,160,1)"), t.addColorStop(.35, "rgba(255,200,80,0.55)"), t.addColorStop(1, "rgba(255,180,60,0)"), e.fillStyle = t, e.fillRect(0, 0, 128, 128);
	});
}
function Zc() {
	return qc ??= Jc(256, 256, (e) => {
		e.translate(128, 128), e.strokeStyle = "rgba(120,255,210,0.95)", e.lineWidth = 7, e.beginPath(), e.arc(0, 0, 112, 0, Math.PI * 2), e.stroke(), e.lineWidth = 3, e.beginPath(), e.arc(0, 0, 92, 0, Math.PI * 2), e.stroke(), e.fillStyle = "rgba(120,255,210,0.95)";
		for (let t = 0; t < 12; t++) e.save(), e.rotate(t / 12 * Math.PI * 2), e.fillRect(-10, -106, 20, 5), e.fillRect(-10, -106, 5, 12), e.fillRect(5, -99, 5, 7), e.restore();
	});
}
function Qc() {
	let e = Wc(), t = new w(), n = new V(e.body, kc());
	n.castShadow = !0, n.receiveShadow = !0;
	let r = U({
		vertexColors: !0,
		rim: 1,
		rimColor: 16773808,
		spec: .7,
		emissive: 13134336,
		emissiveIntensity: .4
	}), i = new V(e.sun, r);
	i.position.y = Hc.sunY, i.scale.setScalar(.8), i.castShadow = !0;
	let a = Mc({
		mode: "hang",
		w: 1.05,
		h: 1,
		active: 1,
		amp: .08,
		speed: 3.2
	});
	a.position.set(-.78, Hc.bannerY, 0), t.add(n, i, a), Be(t, 2757632, .02);
	let o = (e, t) => new N({
		map: e,
		transparent: !0,
		opacity: t,
		depthWrite: !1,
		blending: 2,
		fog: !1
	}), s = new V(new f(3.6, 3.6), o(Xc(), .4));
	s.position.set(0, Hc.sunY, -.45), s.renderOrder = 3;
	let c = new V(new f(3, 22), o(Yc(), .6));
	c.position.set(0, 10.8, -.9), c.renderOrder = 3;
	let l = new V(new f(3.2, 3.2), o(Zc(), .7));
	l.rotation.x = -Math.PI / 2, l.position.y = .04, l.renderOrder = 3;
	for (let e of [
		s,
		c,
		l
	]) e.userData.noOutline = !0, e.castShadow = !1;
	return t.add(s, c, l), {
		group: t,
		banner: a,
		sun: i,
		update(e, t = !1) {
			let n = .5 + .5 * Math.sin(e * 2.6);
			r.emissiveIntensity = .3 + n * .3 + (t ? .3 : 0), i.rotation.z = e * .6, s.material.opacity = .28 + n * .2, s.scale.setScalar(.95 + n * .1), c.material.opacity = (t ? .9 : .55) + n * .2, l.rotation.z = e * .35, l.material.opacity = .45 + n * .35;
		}
	};
}
//#endregion
//#region .research/plataformgame/src/render/liana.js
var $c = Math.PI * 2, el = .09, tl = .022, nl = .13, rl = -.28, il = .5, al = .04, ol = .96, sl = .15, cl = .12, ll = 1.2, ul = {
	period: 2.4,
	width: .7,
	speed: 12,
	pause: 4,
	after: .25
}, dl = {
	living: [
		8015404,
		12618322,
		4861466
	],
	hemp: [
		13480570,
		15259302,
		10255950
	],
	knot: z.woodDark,
	fibre: 15786168,
	fibreDim: 14205068,
	iron: 5985616,
	rust: 9062954,
	deadWood: 9209724,
	deadDark: 6709850,
	cut: 11040842
}, fl = (e) => e ? {
	N: 10,
	sides: 5,
	step: .25,
	glint: !1,
	flutter: !1,
	branch: !1
} : {
	N: 14,
	sides: 6,
	step: .16,
	glint: !0,
	flutter: !0,
	branch: !0
}, pl = {
	uGlint: { value: 1 },
	uGlintT: { value: 0 },
	uGlintCol: { value: new F(z.glyphGlow) },
	uRopeCol: { value: [
		...dl.living,
		...dl.hemp,
		dl.knot
	].map((e) => new F(e)) }
}, ml = null;
function hl() {
	if (ml) return ml;
	let e = U({
		rim: .8,
		spec: .15
	}), t = e.onBeforeCompile;
	e.onBeforeCompile = (e, n) => {
		t(e, n), Object.assign(e.uniforms, pl);
		let r = !Ie.low;
		e.vertexShader = e.vertexShader.replace("#include <common>", "#include <common>\nattribute vec4 aRope; varying vec4 vRope;").replace("#include <begin_vertex>", "#include <begin_vertex>\nvRope = aRope;"), e.fragmentShader = e.fragmentShader.replace("#include <common>", "#include <common>\nvarying vec4 vRope; uniform vec3 uRopeCol[7]; uniform float uGlint; uniform float uGlintT; uniform vec3 uGlintCol;").replace("#include <color_fragment>", "#include <color_fragment>\n{\n  float hemp = step(1.5, vRope.z);\n  vec3 cb = mix(uRopeCol[0], uRopeCol[3], hemp), ch = mix(uRopeCol[1], uRopeCol[4], hemp), cg = mix(uRopeCol[2], uRopeCol[5], hemp);\n  float h = sin(2.0 * vRope.y + vRope.x * 2.2 * 6.2831853);          // two strands, 2.2 turns per tile\n  vec3 c = h > 0.0 ? mix(cb, ch, smoothstep(0.15, 0.85, h)) : mix(cb, cg, smoothstep(-0.1, -0.8, h));\n  diffuseColor.rgb = mix(c, uRopeCol[6], clamp(vRope.w, 0.0, 1.0));\n}").replace("#include <opaque_fragment>", r ? `{
  float cyc = mod(uGlintT + fract(vRope.z) * 0.7, ${ul.period.toFixed(2)});
  float d = (vRope.x - (cyc - 0.1) * ${ul.speed.toFixed(1)}) / ${ul.width.toFixed(2)};
  outgoingLight += uGlintCol * exp(-d * d) * uGlint * 0.3 * (1.0 - clamp(vRope.w, 0.0, 1.0));
}
#include <opaque_fragment>` : "#include <opaque_fragment>");
	}, e.customProgramCacheKey = () => Ie.low ? "liana-rope-v1-lite" : "liana-rope-v1";
	let n = U({
		vertexColors: !0,
		rim: .55,
		spec: .1
	}), r = n.onBeforeCompile;
	return n.onBeforeCompile = (e, t) => {
		r(e, t), e.vertexShader = e.vertexShader.replace("#include <common>", "#include <common>\nattribute float aGlow; varying float vGlow;").replace("#include <begin_vertex>", "#include <begin_vertex>\nvGlow = aGlow;"), e.fragmentShader = e.fragmentShader.replace("#include <common>", "#include <common>\nvarying float vGlow;").replace("#include <emissivemap_fragment>", "#include <emissivemap_fragment>\ntotalEmissiveRadiance += diffuseColor.rgb * vGlow * 0.4;");
	}, n.customProgramCacheKey = () => Ie.low ? "liana-anchor-v1-lite" : "liana-anchor-v1", ml = {
		rope: e,
		anchor: n,
		leaf: U({
			vertexColors: !0,
			side: 2,
			rim: .35
		})
	}, ml;
}
function gl(e) {
	if (e._lianaGlint) return e._lianaGlint;
	let t = {
		offUntil: -1,
		level: 1
	};
	return e.events?.on?.(G.LIANA, (n) => {
		n.phase === "launch" && t.level === 1 && (t.offUntil = e.t + ul.pause, t.level = ul.after);
	}), e._lianaGlint = t, t;
}
function _l(e, t) {
	let n = e.liana;
	if (!n) return 0;
	let r = t - e.lianaCatchT, i = 0;
	r >= 0 && r < .45 && (i += .12 * (.4 + .6 * Ye(n.catchV / 14, 0, 1)) * Math.exp(-12.5 * r) * Math.sin(21.1 * r) / .468);
	let a = n.e;
	if (a.fray) {
		let t = a.fray * (e.game.diff?.frayMul ?? 1);
		i += .1 * tt(t - .5, t, a.frayT);
	}
	return i;
}
var vl = new xe(), yl = new s(), bl = new B(), xl = new B(1, 1, 1), Sl = (e, t = 0) => {
	let n = Math.sin(e * 127.1 + t * 311.7) * 43758.5453;
	return n - Math.floor(n);
};
function Cl(e, t, { pos: n = [
	0,
	0,
	0
], dir: r = null, scale: i = null, glow: a = 0, moss: o = 0, mossCol: s = z.mossJade, jitter: c = .1, seed: l = 1, capCol: u = null } = {}) {
	let d = e.index ? e.toNonIndexed() : e;
	d !== e && e.dispose(), d.deleteAttribute("uv"), r ? yl.setFromUnitVectors(new B(0, 1, 0), bl.set(...r).normalize()) : yl.identity(), vl.compose(new B(...n), yl, i ? new B(...i) : xl);
	let f = d.attributes.normal.clone();
	d.applyMatrix4(vl);
	let p = d.attributes.position.count, m = new Float32Array(p * 3), h = new Float32Array(p), g = new F(t), _ = new F(s), v = u == null ? null : new F(u), y = new F();
	for (let e = 0; e < p; e++) {
		let t = d.attributes.normal.getY(e), n = 1 + (Sl(e, l) - .5) * 2 * c;
		y.copy(g).multiplyScalar(n), v && Math.abs(f.getY(e)) > .9 && y.copy(v).multiplyScalar(n), o && t > .3 && y.lerp(_, Math.min(1, (t - .3) * 2.2) * o), m[e * 3] = y.r, m[e * 3 + 1] = y.g, m[e * 3 + 2] = y.b, h[e] = a;
	}
	return d.setAttribute("color", new P(m, 3)), d.setAttribute("aGlow", new P(h, 1)), d;
}
function wl(e, t, n, r, i, a = {}) {
	let o = [
		t[0] - e[0],
		t[1] - e[1],
		t[2] - e[2]
	], s = Math.hypot(...o);
	return Cl(new b(r, n, s, a.seg ?? 7, 2), i, {
		...a,
		pos: [
			(e[0] + t[0]) / 2,
			(e[1] + t[1]) / 2,
			(e[2] + t[2]) / 2
		],
		dir: o
	});
}
function Tl(e) {
	let t = je(e, !1);
	for (let t of e) t.dispose();
	return t.computeBoundingSphere(), t;
}
function El(e, t) {
	let n = e.game, r = n.map, i = Math.floor(e.x), a = e.y, o = !!r?.isSolid?.(i, a + 1), s = Sl(e.x, e.y) < .5 ? -1 : 1, c = e.x * .37 + e.y, l = [], u = .12, d, f = (e, t, n) => l.push(Cl(new O(.085, 8, 6), z.glyphGlow, {
		pos: [
			e,
			t,
			n
		],
		glow: 1,
		jitter: 0
	}));
	function p(e, t, n, r) {
		let i = new ae(n, .045, 5, 12);
		return i.deleteAttribute("uv"), yl.setFromUnitVectors(new B(0, 0, 1), bl.set(...t).normalize()), i.applyMatrix4(vl.compose(new B(...e), yl, xl)), Cl(i, r, { seed: c });
	}
	let m = !o && n.assets?.has?.(e.fray ? "dead_stub" : "canopy_limb") ? n.assets.clone(e.fray ? "dead_stub" : "canopy_limb") : null;
	if (e.fray && o) {
		d = "ring-stone", l.push(wl([
			0,
			1.05,
			0
		], [
			0,
			.52,
			.02
		], .05, .045, dl.iron, {
			seed: c,
			jitter: .15
		})), l.push(Cl(new b(.14, .14, .05, 8), dl.iron, {
			pos: [
				0,
				.99,
				.02
			],
			seed: c,
			jitter: .2
		}));
		let e = Cl(new ae(.17, .042, 6, 14), dl.iron, {
			pos: [
				0,
				.36,
				.03
			],
			seed: c,
			jitter: .05
		});
		Dl(e, c), l.push(e), l.push(Cl(new O(.095, 7, 5), dl.hemp[2], {
			pos: [
				0,
				.19,
				.03
			],
			scale: [
				1,
				1.2,
				1
			],
			seed: c
		})), u = .2;
	} else if (e.fray) {
		d = "ring-stub";
		let e = [
			.16 * s,
			Math.sin(.2),
			-Math.cos(.2)
		], n = [
			0,
			.26,
			.12
		], r = [
			n[0] + e[0] * 1.3,
			n[1] + e[1] * 1.3,
			n[2] + e[2] * 1.3
		];
		m || (l.push(wl(n, r, .2, .24, dl.deadWood, {
			seed: c,
			jitter: .12,
			capCol: dl.deadDark
		})), l.push(Cl(new ye(.13, .3, 6), dl.deadDark, {
			pos: [
				n[0] - .05 * s,
				n[1] + .05,
				n[2] + .1
			],
			dir: [
				.3 * s,
				.4,
				1
			],
			seed: c
		})), t || l.push(wl(r, [
			r[0] + .6 * s,
			r[1] + 2.6,
			r[2] - .6
		], .16, .06, dl.deadWood, {
			seed: c + 1,
			jitter: .12
		})));
		let i = p([
			n[0] + e[0] * .18,
			n[1] + e[1] * .18,
			n[2] + e[2] * .18
		], e, .24, dl.iron);
		Dl(i, c), l.push(i), l.push(Cl(new O(.09, 7, 5), dl.hemp[2], {
			pos: [
				0,
				.05,
				.1
			],
			scale: [
				1,
				1.2,
				1
			],
			seed: c
		})), u = .08;
	} else if (o) {
		d = "knot";
		let e = new O(.33, 9, 7), t = e.attributes.position;
		for (let e = 0; e < t.count; e++) {
			let n = t.getX(e), r = t.getY(e), i = t.getZ(e), a = 1 + (Sl(Math.round(n * 50) + Math.round(i * 50) * .37, Math.round(r * 50) + c) - .5) * .3;
			t.setXYZ(e, n * a, r * a, i * a);
		}
		e.computeVertexNormals(), l.push(Cl(e, z.rootBrown, {
			pos: [
				0,
				.68,
				.02
			],
			scale: [
				1,
				.85,
				.8
			],
			moss: .5,
			seed: c,
			jitter: .18
		}));
		for (let e = 0; e < 3; e++) {
			let t = (e - 1) * .9 + s * .25;
			l.push(wl([
				.12 * Math.sin(t),
				.78,
				0
			], [
				Math.sin(t) * .55,
				1.12,
				-.15 - .15 * e
			], .07, .035, z.woodDark, { seed: c + e }));
		}
		for (let e = 0; e < 3; e++) l.push(p([
			0,
			.14 + e * .1,
			0
		], [
			0,
			1,
			.15 * (e - 1)
		], .1, dl.living[2]));
		f(.09 * s, .26, .1), u = .42;
	} else {
		d = e.driven ? "rocking" : "bough";
		let n = [
			.18 * s,
			Math.sin(.21),
			-Math.cos(.21)
		], r = [
			0,
			.25,
			.16
		], i = 1.7, a = [
			r[0] + n[0] * i,
			r[1] + n[1] * i,
			r[2] + n[2] * i
		];
		if (!m) {
			l.push(wl(r, a, .25, .3, z.woodDark, {
				moss: .85,
				seed: c,
				jitter: .14,
				capCol: dl.cut,
				seg: 8
			}));
			for (let e = 0; e < 2; e++) l.push(Cl(new O(.16, 7, 5), z.mossJade, {
				pos: [
					r[0] + n[0] * (.5 + e * .6),
					r[1] + n[1] * (.5 + e * .6) + .24,
					r[2] + n[2] * (.5 + e * .6)
				],
				scale: [
					1.3,
					.55,
					1
				],
				seed: c + e,
				jitter: .2
			}));
			if (!t) {
				let e = [
					a[0] + .45 * s,
					a[1] + 2.1,
					a[2] - .5
				], t = [
					e[0] + .7 * s,
					e[1] + 3.2,
					e[2] - .5
				];
				l.push(wl(a, e, .26, .17, z.woodDark, {
					moss: .5,
					seed: c + 2,
					jitter: .14
				})), l.push(Cl(new O(.18, 7, 5), z.woodDark, {
					pos: e,
					seed: c
				})), l.push(wl(e, t, .17, .07, z.woodDark, {
					moss: .4,
					seed: c + 3,
					jitter: .14
				})), l.push(wl(e, [
					e[0] - .9 * s,
					e[1] + 1.1,
					e[2] - .3
				], .09, .04, z.woodDark, { seed: c + 4 }));
			}
		}
		l.push(p([
			r[0] + n[0] * .14,
			r[1] + n[1] * .14,
			r[2] + n[2] * .14
		], n, .29, dl.living[2])), l.push(p([
			r[0] + n[0] * .3,
			r[1] + n[1] * .3,
			r[2] + n[2] * .3
		], n, .3, dl.living[0])), f(.13 * s, .02, .24), u = .14;
	}
	let h = new V(Tl(l), hl().anchor);
	h.frustumCulled = !1, h.castShadow = !1, Be(h, z.uiInk, .02);
	let g = new w();
	if (d === "rocking") {
		let e = [
			.18 * s * 1.7,
			.25 + Math.sin(.21) * 1.7,
			.16 - Math.cos(.21) * 1.7
		];
		g.position.set(...e), h.position.set(-e[0], -e[1], -e[2]);
	}
	return g.add(h), m && (m.position.set(0, .2, -.3), m.traverse((e) => {
		e.isMesh && (e.castShadow = !1);
	}), g.add(m)), {
		obj: g,
		kind: d,
		top: u,
		rocking: d === "rocking"
	};
}
function Dl(e, t) {
	let n = e.attributes.color, r = new F(dl.rust), i = new F();
	for (let e = 0; e < n.count; e++) {
		let a = Sl(e * .31, t);
		a < .45 && (i.setRGB(n.getX(e), n.getY(e), n.getZ(e)).lerp(r, .4 + a), n.setXYZ(e, i.r, i.g, i.b));
	}
}
function Ol(e) {
	let t = [Cl(new b(el * .9, el * .6, il, 6, 1), dl.hemp[0], {
		pos: [
			0,
			-.5 / 2,
			0
		],
		seed: e,
		jitter: .12
	})];
	for (let n = 0; n < 5; n++) {
		let r = n / 5 * $c;
		t.push(Cl(new ye(.022, .2, 3), dl.fibre, {
			pos: [
				Math.cos(r) * .04,
				-.56,
				Math.sin(r) * .04
			],
			dir: [
				Math.cos(r) * .8,
				-1,
				Math.sin(r) * .5
			],
			seed: e + n
		}));
	}
	let n = new V(Tl(t), hl().anchor);
	n.frustumCulled = !1, Be(n, z.uiInk, .018);
	let r = new w();
	return r.add(n), r.visible = !1, r;
}
var kl = class {
	constructor(e) {
		this.e = e;
		let n = e.game;
		this.low = n.R?.tierName === "low";
		let r = this.Q = fl(this.low);
		this.len = e.len, this.hemp = e.fray > 0, this.seed = Sl(e.x, e.y), this.obj = new w(), this.obj.position.set(e.x, e.y, 0);
		let i = El(e, this.low);
		this.anchor = i, this.obj.add(i.obj);
		let a = this.len, o = /* @__PURE__ */ new Set();
		for (let e = -i.top; e < a - .18; e += r.step) o.add(+e.toFixed(4));
		if (this.hemp) {
			for (let e of [
				-.14,
				-.07,
				-.03,
				0,
				.03,
				.07,
				.14
			]) o.add(il + e);
			this.knots = [
				.38,
				.62,
				.84
			].map((e) => +(e * a).toFixed(3));
			for (let e of this.knots) for (let t of [
				-.07,
				-.03,
				0,
				.03,
				.07
			]) o.add(+(e + t).toFixed(4));
		} else this.knots = [];
		for (let e of [
			-.18,
			-.13,
			-.09,
			-.05,
			0,
			.05,
			.09,
			.115,
			.13
		]) o.add(+(a + e).toFixed(4));
		this.rs = Float32Array.from([...o].sort((e, t) => e - t));
		let s = this.rs.length, c = r.sides + 1;
		this.nR = s, this.nS = c;
		let l = new le();
		this.pos = new Float32Array(s * c * 3), this.nrm = new Float32Array(s * c * 3);
		let u = new Float32Array(s * c * 4), d = [];
		for (let e = 0; e < s; e++) {
			let t = this.rs[e], n = t > a - .07 ? Ye((t - a + .07) / .06, 0, 1) : 0;
			for (let i = 0; i < c; i++) {
				let a = (e * c + i) * 4;
				if (u[a] = t, u[a + 1] = i / r.sides * $c, u[a + 2] = (this.hemp ? 2 : 0) + this.seed, u[a + 3] = n, e < s - 1 && i < r.sides) {
					let t = e * c + i, n = t + c;
					d.push(t, n, t + 1, t + 1, n, n + 1);
				}
			}
		}
		l.setAttribute("position", new P(this.pos, 3).setUsage(t)), l.setAttribute("normal", new P(this.nrm, 3).setUsage(t)), l.setAttribute("aRope", new P(u, 4)), l.setIndex(d), l.boundingSphere = new k(new B(0, -a / 2, 0), a + 2), this.geo = l, this.rope = new V(l, hl().rope), this.rope.frustumCulled = !1, Be(this.rope, z.uiInk, tl), this.rope.children[0].frustumCulled = !1, this.obj.add(this.rope), this.nLeaf = this.hemp ? 11 : (a <= 4 ? 4 : a <= 6 ? 5 : 6) + 3;
		let f = new le();
		this.lpos = new Float32Array(this.nLeaf * 4 * 3), this.lnrm = new Float32Array(this.nLeaf * 4 * 3);
		let p = new Float32Array(this.nLeaf * 4 * 3), m = [], h = new F();
		this.leaves = [];
		for (let e = 0; e < this.nLeaf; e++) {
			let t;
			if (this.hemp) t = e < 6 ? {
				neck: !0,
				s: il,
				a: e / 6 * $c + this.seed * 3,
				len: .2 + Sl(e, 3) * .1,
				w: .04,
				down: .35 + Sl(e, 4) * .4,
				col: e % 2 ? dl.fibre : dl.fibreDim
			} : {
				tip: !0,
				s: a + .08,
				a: (e - 6) / 5 * $c,
				len: .13 + Sl(e, 5) * .06,
				w: .035,
				down: .8,
				col: dl.fibre
			};
			else if (e < this.nLeaf - 3) {
				let n = this.nLeaf - 3;
				t = {
					s: a * (.36 + .52 * (n > 1 ? e / (n - 1) : 0)) + (Sl(e, 7) - .5) * .2,
					side: e % 2 ? 1 : -1,
					len: .24,
					w: .13,
					down: .55,
					col: e % 3 == 1 ? z.grassTop : z.mossLime,
					ph: Sl(e, 9) * $c
				};
			} else {
				let n = e - (this.nLeaf - 3);
				t = {
					tuft: !0,
					s: a + .06,
					fan: (n - 1) * .72,
					len: n === 1 ? .34 : .28,
					w: .17,
					col: n === 1 ? z.grassTop : z.mossLime,
					ph: Sl(n, 11) * $c
				};
			}
			this.leaves.push(t), h.set(t.col);
			let n = h.clone().multiplyScalar(.62);
			for (let t = 0; t < 4; t++) {
				let r = t === 0 ? n : h;
				p.set([
					r.r,
					r.g,
					r.b
				], (e * 4 + t) * 3);
			}
			let r = e * 4;
			m.push(r, r + 1, r + 2, r, r + 2, r + 3);
		}
		f.setAttribute("position", new P(this.lpos, 3).setUsage(t)), f.setAttribute("normal", new P(this.lnrm, 3).setUsage(t)), f.setAttribute("color", new P(p, 3)), f.setIndex(m), f.boundingSphere = new k(new B(0, -a / 2, 0), a + 2), this.leafMesh = new V(f, hl().leaf), this.leafMesh.frustumCulled = !1, this.obj.add(this.leafMesh), this.hemp && (this.stub = Ol(this.seed), this.obj.add(this.stub), this.stubA = 0, this.stubW = 0);
		let g = r.N;
		this.N = g, this.K = 4;
		let _ = () => new Float32Array(g + 1);
		this.px = _(), this.py = _(), this.pz = _(), this.qx = _(), this.qy = _(), this.qz = _(), this.ns = _(), this.tx = _(), this.ty = _(), this.tz = _(), this.ts = _(), this.mode = "free", this.lastT = null, this.snapSeen = !1, this.fallT = 0, this.goneK = 1, this.restPose(), this.build(0, 0);
	}
	restPose() {
		let e = this.e.th, t = this.N;
		this.mode = "free";
		for (let n = 0; n <= t; n++) {
			let r = n / t * this.len;
			this.ns[n] = r, this.px[n] = this.qx[n] = r * Math.sin(e), this.py[n] = this.qy[n] = -r * Math.cos(e), this.pz[n] = this.qz[n] = 0;
		}
		this.stubA = 0, this.stubW = 0, this.snapSeen = !1, this.fallT = 0, this.coil = 0, this.stub && (this.stub.visible = !1), this.rope.visible = !0, this.leafMesh.visible = !0, this.goneK = 1;
	}
	resample(e) {
		let t = this.N, n = this.ns, r = [
			this.tx,
			this.ty,
			this.tz
		];
		for (let i of [[
			this.px,
			this.py,
			this.pz
		], [
			this.qx,
			this.qy,
			this.qz
		]]) {
			for (let a = 0; a <= t; a++) {
				let o = e[a], s = 0;
				for (; s < t - 1 && n[s + 1] < o;) s++;
				let c = Ye((o - n[s]) / Math.max(1e-6, n[s + 1] - n[s]), 0, 1);
				for (let e = 0; e < 3; e++) r[e][a] = i[e][s] + (i[e][s + 1] - i[e][s]) * c;
			}
			for (let e = 0; e < 3; e++) i[e].set(r[e]);
		}
		this.ns.set(e);
	}
	sync(e, t) {
		let n = this.e;
		if (this.obj.visible = !n.dormant, n.dormant) {
			this.lastT = null;
			return;
		}
		let r = this.lastT == null ? 0 : Ye(t - this.lastT, 0, 1 / 20);
		this.lastT ?? (this.restPose(), n.snapped && n.uncoilT < 0 && (this.snapSeen = !0, this.mode = "fall", this.fallT = 99, this.goneK = 0, this.stub && (this.stub.visible = !0, this.stubA = n.th))), this.lastT = t;
		let i = gl(n.game);
		pl.uGlintT.value = t, pl.uGlint.value = this.Q.glint ? n.game.t < i.offUntil ? 0 : i.level : 0, this.anchor.rocking && (this.anchor.obj.rotation.z = .3 * (n.pth + (n.th - n.pth) * e)), this.simulate(r, e), this.build(r, t);
	}
	simulate(e, t) {
		let n = this.e, r = n.game, i = r.player, a = this.N, o = this.len, s = n.pth + (n.th - n.pth) * t, c = n.loaded && i?.liana?.e === n;
		if (n.snapped && n.uncoilT < 0) {
			if (!this.snapSeen) {
				this.snapSeen = !0, this.fallT = 0, this.goneK = 1;
				let e = this.ts;
				for (let t = 0; t <= a; t++) e[t] = il + (o - il) * t / a;
				this.resample(e), this.mode = "fall", this.stub && (this.stub.visible = !0, this.stubA = s, this.stubW = 16 * (Math.sign(n.om || s) || 1));
			}
		} else n.snapped ? (this.mode = "uncoil", this.stub && (this.stub.visible = !1)) : (this.snapSeen || this.mode === "uncoil") && (this.snapSeen = !1, this.restPose());
		if (this.mode !== "fall" && this.mode !== "uncoil") {
			let e = c ? "held" : "free";
			if (e !== this.mode) {
				let t = this.ts;
				if (e === "held") {
					let e = i.liana.r;
					for (let n = 0; n <= a; n++) t[n] = n <= this.K ? e * n / this.K : e + (o - e) * (n - this.K) / (a - this.K);
				} else for (let e = 0; e <= a; e++) t[e] = o * e / a;
				this.resample(t), this.mode = e;
			}
		}
		this.stub?.visible && (this.stubW += (-260 * (this.stubA - n.th) - 11 * this.stubW) * e, this.stubA += this.stubW * e, this.stub.rotation.z = this.stubA);
		let l = this.px, u = this.py, d = this.pz;
		if (this.mode === "uncoil") {
			let e = tt(0, 1, Ye(n.uncoilT / W.restoreUncoil, 0, 1));
			this.coil = 1 - e, this.uncoilL = Math.max(.15, e * o), this.uncoilTh = s;
			for (let e = 0; e <= a; e++) {
				let t = o * e / a;
				this.ns[e] = t, l[e] = this.qx[e] = t * Math.sin(s), u[e] = this.qy[e] = -t * Math.cos(s), d[e] = this.qz[e] = 0;
			}
			return;
		}
		if (this.coil = 0, e <= 0) return;
		let f = ol ** (e * 60), p = -30 * e * e, m = 1;
		if (this.hemp && c) {
			let e = n.fray * (r.diff?.frayMul ?? 1);
			m += .15 / o * tt(e - .5, e, n.frayT);
		}
		if (this.mode === "held") {
			let e = i.liana.r, t = this.K, c = r.hero?.root?.position, h = c ? c.x - n.x : e * Math.sin(s), g = c ? c.y + W.handY - n.y : -e * Math.cos(s), _ = Math.hypot(h, g);
			for (let n = 0; n <= t; n++) {
				let r = n / t;
				this.ns[n] = e * r, l[n] = this.qx[n] = h * r, u[n] = this.qy[n] = g * r - al * Math.sin(Math.PI * r) * Math.min(1, _ / 2), d[n] = this.qz[n] = 0;
			}
			let v = a - t, y = (o - e) * m / v;
			for (let n = t + 1; n <= a; n++) {
				this.ns[n] = e + (o - e) * (n - t) / v;
				let r = (l[n] - this.qx[n]) * f, i = (u[n] - this.qy[n]) * f;
				this.qx[n] = l[n], this.qy[n] = u[n], this.qz[n] = d[n], l[n] += r, u[n] += i + p;
			}
			let b = h / (_ || 1), x = g / (_ || 1);
			for (let n = 0; n < 3; n++) {
				for (let n = t + 1; n <= a; n++) {
					let t = (this.ns[n] - e) * m;
					l[n] += (h + b * t - l[n]) * cl, u[n] += (g + x * t - u[n]) * cl;
				}
				for (let e = t + 1; e <= a; e++) this.constrain(e - 1, e, y, 0);
				for (let n = t + 1; n <= a; n++) d[n] = rl * tt(0, .2, this.ns[n] - e);
			}
			return;
		}
		if (this.mode === "free") {
			let e = o / a;
			for (let e = 1; e <= a; e++) {
				let t = (l[e] - this.qx[e]) * f, n = (u[e] - this.qy[e]) * f, r = (d[e] - this.qz[e]) * f;
				this.qx[e] = l[e], this.qy[e] = u[e], this.qz[e] = d[e], l[e] += t, u[e] += n + p, d[e] += r;
			}
			l[0] = u[0] = d[0] = 0;
			let t = Math.sin(s), n = Math.cos(s);
			for (let r = 0; r < 3; r++) {
				for (let e = 1; e <= a; e++) {
					let r = this.ns[e];
					l[e] += (r * t - l[e]) * sl, u[e] += (-r * n - u[e]) * sl, d[e] += (0 - d[e]) * sl;
				}
				for (let t = 1; t <= a; t++) this.constrain(t - 1, t, e, 0);
			}
			return;
		}
		this.fallT += e;
		let h = (o - il) / a;
		for (let e = 0; e <= a; e++) {
			let t = (l[e] - this.qx[e]) * f, n = (u[e] - this.qy[e]) * f;
			this.qx[e] = l[e], this.qy[e] = u[e], this.qz[e] = d[e], l[e] += t, u[e] += n + p * 1.3, d[e] += (-.2 - d[e]) * .1;
		}
		for (let e = 0; e < 3; e++) for (let e = 1; e <= a; e++) this.constrain(e - 1, e, h, .5);
		this.goneK = 1 - tt(ll, 1.45, this.fallT);
	}
	constrain(e, t, n, r) {
		let i = this.px, a = this.py, o = this.pz, s = i[t] - i[e], c = a[t] - a[e], l = o[t] - o[e], u = Math.hypot(s, c, l) || 1e-6, d = (u - n) / u;
		i[e] += s * d * r, a[e] += c * d * r, o[e] += l * d * r, i[t] -= s * d * (1 - r), a[t] -= c * d * (1 - r), o[t] -= l * d * (1 - r);
	}
	radius(e, t, n) {
		let r = this.len, i = el + -.015 * Ye(e / r, 0, 1);
		if (this.hemp) {
			let n = (e - il) / .06;
			i *= 1 - (1 - t) * Math.exp(-n * n);
			for (let t of this.knots) {
				let n = (e - t) / .035;
				i *= 1 + .55 * Math.exp(-n * n);
			}
		}
		let a = e - r;
		if (a > -.13) {
			let e = (1 + 1.6 * n) * Math.sqrt(Math.max(0, nl * nl - a * a));
			i = a > 0 ? e : Math.max(i, e);
		}
		return i;
	}
	evalSpine(e, t) {
		let n = this.N, r = this.ns, i = this.px, a = this.py, o = this.pz, s = 0;
		if (e <= r[0]) s = 0;
		else if (e >= r[n]) s = n - 1;
		else for (; s < n - 1 && r[s + 1] < e;) s++;
		let c = r[s], l = r[s + 1], u = Math.max(1e-6, l - c), d = (e - c) / u, f = Math.max(0, s - 1), p = Math.min(n, s + 2), m = Math.max(1e-6, r[s + 1] - r[f]), h = Math.max(1e-6, r[p] - r[s]), g = t;
		for (let e = 0; e < 3; e++) {
			let t = e === 0 ? i : e === 1 ? a : o, n = t[s], r = t[s + 1], c = (t[s + 1] - t[f]) / m * u, l = (t[p] - t[s]) / h * u;
			if (d < 0 || d > 1) {
				let t = d < 0 ? c : l, i = d < 0 ? n : r, a = d < 0 ? d : d - 1;
				g[e] = i + t * a, g[e + 3] = t;
			} else {
				let t = d * d, i = t * d;
				g[e] = (2 * i - 3 * t + 1) * n + (i - 2 * t + d) * c + (-2 * i + 3 * t) * r + (i - t) * l, g[e + 3] = (6 * t - 6 * d) * n + (3 * t - 4 * d + 1) * c + (-6 * t + 6 * d) * r + (3 * t - 2 * d) * l;
			}
		}
		let _ = Math.hypot(g[3], g[4], g[5]) || 1;
		return g[3] /= _, g[4] /= _, g[5] /= _, g;
	}
	build(e, t) {
		let n = this.e, r = n.game, i = this.Q, a = this.nR, o = this.nS, s = this.pos, c = this.nrm, l = this.len, u = this.mode === "fall", d = this.coil ?? 0, f = this.hemp ? n.fray * (r.diff?.frayMul ?? 1) : 1, p = this.hemp ? Ye(n.frayT / f, 0, 1) : 0, m = .55 - .3 * p, h = u ? this.goneK : 1;
		this.rope.visible = h > .001;
		let g = Al;
		for (let e = 0; e < a; e++) {
			let t = this.rs[e];
			if (u && t < il && (t = il), this.mode === "uncoil") {
				let e = Math.sin(this.uncoilTh), n = -Math.cos(this.uncoilTh), r = t - l, i = 1 + 1.6 * d, a = r >= -.13 ? this.uncoilL + r * i : Math.min(t, this.uncoilL - nl * i);
				g[0] = a * e, g[1] = a * n, g[2] = 0, g[3] = e, g[4] = n, g[5] = 0;
			} else this.evalSpine(t, g);
			let n = g[3], r = g[4], a = g[5], f = -a * n, p = -a * r, _ = 1 - a * a, v = Math.hypot(f, p, _) || 1;
			f /= v, p /= v, _ /= v;
			let y = r * _ - a * p, b = a * f - n * _, x = n * p - r * f, S = this.radius(this.rs[e], m, d) * h, C = this.rs[e] - l, w = nl, T = C > -.02 && C < .1301, E = T ? Ye(C / w, -1, 1) : 0, D = Math.sqrt(1 - E * E);
			for (let t = 0; t < o; t++) {
				let l = t / i.sides * $c, u = Math.cos(l), d = Math.sin(l), m = -u * f + d * y, h = -u * p + d * b, v = -u * _ + d * x, C = (e * o + t) * 3;
				s[C] = g[0] + m * S, s[C + 1] = g[1] + h * S, s[C + 2] = g[2] + v * S, T && (m = m * D + n * E, h = h * D + r * E, v = v * D + a * E), c[C] = m, c[C + 1] = h, c[C + 2] = v;
			}
		}
		this.geo.attributes.position.needsUpdate = !0, this.geo.attributes.normal.needsUpdate = !0, this.buildLeaves(e, t, p, u, h);
	}
	buildLeaves(e, t, n, r, i) {
		let a = this.e, o = this.lpos, s = this.lnrm, c = Al, l = this.len, u = Math.min(1.5, Math.abs(a.om) * l * .12);
		this.leafMesh.visible = i > .001 && this.mode !== "uncoil";
		for (let e = 0; e < this.nLeaf; e++) {
			let a = this.leaves[e], d = e * 12, f = a.s;
			r && a.neck && (f = il), this.evalSpine(Math.min(f, l + .12), c);
			let p = c[3], m = c[4], h = c[5], g = -h * p, _ = -h * m, v = 1 - h * h, y = Math.hypot(g, _, v) || 1;
			g /= y, _ /= y, v /= y;
			let b = m * v - h * _, x = h * g - p * v, S = p * _ - m * g, C, w, T, E, D, O, k = a.len * i, A = a.w * i, j = .03, M = !1;
			if (this.hemp) {
				if (a.neck) {
					M = !r && n > (1 + e % 6) / 7.5;
					let t = Math.cos(a.a), i = Math.sin(a.a), o = r ? -1 : 1;
					C = t * b + i * g * .6 + p * a.down * o, w = t * x + i * _ * .6 + m * a.down * o, T = t * S + i * v * .6 + h * a.down * o;
				} else {
					let e = Math.cos(a.a), t = Math.sin(a.a);
					C = p * a.down + e * b * .6 + t * g * .4, w = m * a.down + e * x * .6 + t * _ * .4, T = h * a.down + e * S * .6 + t * v * .4;
				}
			} else if (a.tuft) {
				let e = a.fan + (this.Q.flutter ? Math.sin(t * 7 + a.ph) * .08 * (.3 + u) : 0);
				C = p * Math.cos(e) + b * Math.sin(e) + g * .15, w = m * Math.cos(e) + x * Math.sin(e) + _ * .15, T = h * Math.cos(e) + S * Math.sin(e) + v * .15;
			} else {
				let e = this.Q.flutter ? Math.sin(t * (6 + 5 * u) + a.ph) * (.15 + .45 * u) : 0, n = Math.cos(e), r = Math.sin(e), i = b * n + g * r, o = x * n + _ * r, s = S * n + v * r;
				C = i * a.side * .8 + p * a.down + g * .25, w = o * a.side * .8 + m * a.down + _ * .25, T = s * a.side * .8 + h * a.down + v * .25;
			}
			let ee = Math.hypot(C, w, T) || 1;
			C /= ee, w /= ee, T /= ee, E = w * v - T * _, D = T * g - C * v, O = C * _ - w * g;
			let N = Math.hypot(E, D, O) || 1;
			E /= N, D /= N, O /= N;
			let P = this.hemp && !a.neck ? .02 : .06, te = this.mode === "held" && f > this.ns[this.K] - .05 ? -.14 : 0, ne = c[0] + C * P, re = c[1] + w * P, ie = c[2] + T * P + (a.tuft ? .03 : .02) + te;
			if (M || k < .001) {
				for (let e = 0; e < 4; e++) o[d + e * 3] = ne, o[d + e * 3 + 1] = re, o[d + e * 3 + 2] = ie;
				continue;
			}
			let F = ne + C * k * .42, I = re + w * k * .42, ae = ie + T * k * .42;
			o[d] = ne, o[d + 1] = re, o[d + 2] = ie, o[d + 3] = F - E * A * .5, o[d + 4] = I - D * A * .5, o[d + 5] = ae - O * A * .5 + j, o[d + 6] = ne + C * k, o[d + 7] = re + w * k, o[d + 8] = ie + T * k, o[d + 9] = F + E * A * .5, o[d + 10] = I + D * A * .5, o[d + 11] = ae + O * A * .5 + j;
			for (let e = 0; e < 4; e++) s[d + e * 3] = g, s[d + e * 3 + 1] = _, s[d + e * 3 + 2] = v;
		}
		let d = this.leafMesh.geometry.attributes;
		d.position.needsUpdate = !0, d.normal.needsUpdate = !0;
	}
	dispose() {
		this.geo.dispose(), this.leafMesh.geometry.dispose(), this.anchor.obj.traverse((e) => {
			e.isMesh && !e.userData.isOutline && e.geometry.dispose();
		}), this.stub?.traverse((e) => {
			e.isMesh && !e.userData.isOutline && e.geometry.dispose();
		});
	}
}, Al = /* @__PURE__ */ new Float64Array(6), jl = Math.PI * 2, Ml = 1e-9, Nl = class {
	constructor(e, t) {
		this.game = e, this.cfg = t, this.isLiana = !0, this.dead = !1, this.id = `${t.x},${t.y}`, this.len = t.len, this.x = this.px = t.x + .5, this.y = this.py = t.y, this.sway = (t.sway ?? W.swayDefault) * et, this.driven = (t.swing ?? 0) > 0, this.A = Math.min(t.swing ?? 0, W.swingMax) * et, this.period = Ye(t.period || Math.round($e(t.len) / .05) * .05, W.periodMin, W.periodMax), this.W = jl / this.period, this.phase = t.phase ?? 0, this.fray = (t.fray ?? 0) > 0 ? Math.max(W.frayMin, t.fray) : 0, this.seed = (t.x * .37 + t.y * .11) % 1 * jl, this.thf = 0, this.wf = 0, this.loaded = !1, this.frayT = 0, this.frayAcc = 0, this.snapped = !1, this.sinceSnap = 0, this.uncoilT = -1, this.held = !1, this.lastW = 0, this.th = this.angleAt(e.t), this.pth = this.th, this.om = this.angVelAt(e.t), this.dormant = !1, this.buildVisual();
	}
	get rider() {
		return this.loaded ? this.game.player : null;
	}
	angleAt(e) {
		return this.driven ? this.A * Math.sin(jl * (e / this.period + this.phase)) : this.sway * Math.sin(jl * e / W.swayPeriod + this.seed);
	}
	angVelAt(e) {
		return this.driven ? this.A * this.W * Math.cos(jl * (e / this.period + this.phase)) : this.sway * (jl / W.swayPeriod) * Math.cos(jl * e / W.swayPeriod + this.seed);
	}
	angleNow() {
		return this.th;
	}
	get aabb() {
		let e = Math.sin(this.th) * this.len;
		return {
			x0: Math.min(this.x, this.x + e) - .1,
			x1: Math.max(this.x, this.x + e) + .1,
			y0: this.y - this.len,
			y1: this.y
		};
	}
	step(e) {
		let t = this.game, n = t.player, r = t.t;
		this.pth = this.th;
		let i = t.camera;
		if (this.dormant = !!i && Math.abs(this.x - i.focus.x) > i.halfW + this.len + 3, this.loaded) {
			let t = n?.liana;
			if (t && t.e === this) {
				this.th = t.th, this.om = t.w, this.creak(t.w, t.amp), this.fray && this.tear(e, n);
				return;
			}
			this.loaded = !1;
		}
		if (this.snapped && (this.sinceSnap += e, this.uncoilT >= 0 ? (this.uncoilT += e, this.uncoilT >= W.restoreUncoil - Ml && (this.snapped = !1, this.uncoilT = -1)) : !this.held && this.sinceSnap >= W.restoreAfter - Ml && n && n.grounded && !n.dead && (this.uncoilT = 0, this.frayT = 0, this.frayAcc = 0, this.thf = this.wf = 0, t.events.emit(G.LIANA, {
			x: this.x,
			y: this.y,
			phase: "restore",
			id: this.id
		}))), !this.driven && (this.thf !== 0 || this.wf !== 0)) {
			let t = W.freeLenK * this.len;
			this.wf += (-(W.g / t) * Math.sin(this.thf) - W.freeDamp * this.wf) * e, this.thf += this.wf * e, Math.abs(this.thf) < 1e-4 && Math.abs(this.wf) < .001 && (this.thf = this.wf = 0);
		}
		this.th = this.thf + this.angleAt(r), this.om = this.wf + this.angVelAt(r), this.driven && !this.dormant && this.creak(this.om, this.A);
	}
	tear(e, t) {
		let n = this.fray * (this.game.diff?.frayMul ?? 1);
		this.frayT += e;
		let r = Math.min(1, this.frayT / n);
		if (this.frayAcc += (r < .6 ? 3 : 3 + 9 * (r - .6) / .4) * e, this.frayAcc >= 1) {
			--this.frayAcc;
			let e = this.x + .5 * Math.sin(this.th), t = this.y - .5 * Math.cos(this.th);
			this.game.events.emit(G.LIANA, {
				x: e,
				y: t,
				phase: "fray",
				id: this.id,
				fray01: r,
				nx: e,
				ny: t
			});
		}
		this.frayT >= n - Ml && this.snap(t);
	}
	snap(e) {
		this.snapped = !0, this.sinceSnap = 0, this.uncoilT = -1, this.loaded = !1, this.thf = this.wf = 0, this.game.events.emit(G.LIANA, {
			x: this.x,
			y: this.y - .5,
			phase: "snap",
			id: this.id,
			ax: this.x,
			ay: this.y
		}), e?.onLianaSnap?.(this);
	}
	setMode(e) {
		e === "coiled" ? (this.loaded && this.game.player?.onLianaSnap?.(this), this.snapped = !0, this.held = !0, this.sinceSnap = 0, this.uncoilT = -1, this.loaded = !1, this.thf = this.wf = 0) : e === "snapped" ? (this.snapped || this.snap(this.loaded ? this.game.player : null), this.held = !0) : (this.held = !1, this.snapped && this.uncoilT < 0 && (this.uncoilT = 0, this.frayT = 0, this.frayAcc = 0, this.thf = this.wf = 0, this.game.events.emit(G.LIANA, {
			x: this.x,
			y: this.y,
			phase: "restore",
			id: this.id
		})));
	}
	creak(e, t) {
		this.lastW && e && Math.sign(e) !== Math.sign(this.lastW) && t > 20 * et && !this.dormant && this.game.events.emit(G.LIANA, {
			x: this.x,
			y: this.y,
			phase: "creak",
			id: this.id,
			amp: t / et
		}), this.lastW = e;
	}
	onRelease(e, t) {
		this.loaded = !1, !(this.driven || this.snapped) && (this.thf = e - this.angleAt(this.game.t), this.wf = .6 * t);
	}
	reset() {
		this.loaded = !1, this.snapped = !1, this.sinceSnap = 0, this.uncoilT = -1, this.frayT = 0, this.frayAcc = 0, this.thf = this.wf = 0, this.lastW = 0, this.th = this.pth = this.angleAt(this.game.t), this.om = this.angVelAt(this.game.t);
	}
	buildVisual() {
		this.vis = new kl(this), this.obj = this.vis.obj;
	}
	sync(e, t) {
		this.vis.sync(e, t ?? this.game.t);
	}
	remove() {
		this.dead = !0, this.obj.parent?.remove(this.obj);
	}
}, Pl = Object.freeze({
	delay: .6,
	shatter: .08,
	reset: 2.5,
	reform: .4,
	gravity: 90,
	maxFallT: 1.6,
	sinkY: -8,
	linkGap: .2,
	groanLead: .2,
	wMin: 1,
	wMax: 4,
	minDelay: .4,
	minReset: 1,
	footTol: .02,
	enemyTol: .05
});
Object.freeze({
	IDLE: "idle",
	CRACK: "crack",
	FALL: "fall",
	GONE: "gone",
	REFORM: "reform"
});
function Fl(e, t) {
	if (!e || e.dead || e.liana || !e.grounded || Math.abs(e.y - (t.y + 1)) > Pl.footTol) return !1;
	let n = K.width / 2, r = Math.floor(e.x - n + .001);
	return Math.floor(e.x + n - .001) < t.x || r > t.x + t.w - 1 ? !1 : e.gp === 3 ? "pound" : "mara";
}
function Il(e, t) {
	if (!e || !e.isEnemy || e.dead || e.deadT >= 0 || !e.grounded || Math.abs(e.y - (t.y + 1)) > Pl.enemyTol) return !1;
	let n = Math.floor(e.x);
	return n >= t.x && n <= t.x + t.w - 1;
}
function Ll(e, t, n, r) {
	let i = (e.slabs || []).map((e) => ({ ...e })), a = /* @__PURE__ */ new Set();
	for (let e of i) for (let t = 0; t < e.w; t++) a.add(`${e.x + t},${e.y}`);
	for (let e = 0; e < r; e++) for (let r = 0; r < n; r++) {
		if (!t(r, e) || a.has(`${r},${e}`)) continue;
		let o = 0;
		for (; r + o < n && t(r + o, e) && !a.has(`${r + o},${e}`);) o++;
		i.push({
			x: r,
			y: e,
			w: o
		}), r += o - 1;
	}
	return i;
}
//#endregion
//#region .research/plataformgame/src/render/slab.js
var Rl = Object.freeze({
	stone: 14468256,
	crack: 3022098,
	glyph: 9398842,
	ink: 2759184,
	chip: 14268810,
	grit: 12559230,
	dust: 13482138
}), zl = 1.3, Bl = .04, Vl = .045, Hl = 6, Ul = 6 * Math.PI / 180, Wl = {
	crack: .05,
	fall: .3,
	fallDrop: 4,
	reform: .4
}, Gl = .3, Kl = (e) => {
	let t = Math.sin(e * 127.1 + 311.7) * 43758.5453;
	return t - Math.floor(t);
}, ql = (e, t) => Kl(e * .37 + t * 1.91);
function Jl(e) {
	let t = e >>> 0;
	return () => {
		t = t + 1831565813 >>> 0;
		let e = t;
		return e = Math.imul(e ^ e >>> 15, e | 1), e ^= e + Math.imul(e ^ e >>> 7, e | 61), ((e ^ e >>> 14) >>> 0) / 4294967296;
	};
}
var Yl = [
	null,
	[.27],
	[-.5, .46],
	[
		-.82,
		.36,
		.96
	],
	[
		-1.3,
		-.4,
		.42,
		1.24
	]
];
function Xl(e, t) {
	let n = Jl(20907 + e * 977 + t * 131), r = -e / 2 + .012, i = e / 2 - .012, a = [];
	for (let e = r; e < i - .2; e += .3 + .25 * n()) a.push([e, .03 + .09 * n()]);
	a.push([i, .03 + .09 * n()]);
	let o = (e) => {
		for (let t = 1; t < a.length; t++) if (e <= a[t][0]) {
			let [n, r] = a[t - 1], [i, o] = a[t];
			return r + (o - r) * (e - n) / (i - n);
		}
		return a[a.length - 1][1];
	}, s = (t ? Yl[e].map((e) => -e).reverse() : Yl[e]).map((e) => {
		let t = (n() - .5) * .26, r = e - t, i = .36 + .28 * n();
		return [
			[r, o(r)],
			[e + (n() - .5) * .14, i],
			[e + t, 1]
		];
	}), c = [.05 + .06 * n(), .08 + .09 * n()], l = [.05 + .06 * n(), .08 + .09 * n()], u = [];
	for (let e = 0; e <= s.length; e++) {
		let t = e > 0 ? s[e - 1] : null, n = e < s.length ? s[e] : null, d = [], f = t ? t[0][0] : r + c[1], p = n ? n[0][0] : i - l[1];
		d.push([f, o(f)]);
		for (let e of a) e[0] > f + .06 && e[0] < p - .06 && d.push(e);
		d.push([p, o(p)]), n ? d.push(n[1], n[2]) : d.push([i, o(i) + l[1]], [i, 1 - l[0]], [i - l[0], 1]), t ? d.push(t[2], t[1]) : d.push([r + c[0], 1], [r, 1 - c[0]], [r, o(r) + c[1]]);
		let m = 0, h = 0;
		for (let e of d) m += e[0], h += e[1];
		let g = t ? t[1][0] : r, _ = n ? n[1][0] : i;
		u.push({
			pts: d,
			c: [m / d.length, h / d.length],
			core: g < 0 && _ > 0
		});
	}
	return u;
}
var Zl = null, Ql = null;
function $l() {
	if (Zl) return Zl;
	let e = [];
	for (let t = 1; t <= 4; t++) for (let n = 0; n < 2; n++) {
		let r = Jl(49374 + t * 31 + n * 7);
		for (let i of Xl(t, n)) {
			let a = new C(i.pts.map(([e, t]) => new be(e, t))), o = new h(a, {
				depth: zl - 2 * Vl,
				steps: 1,
				bevelEnabled: !0,
				bevelThickness: Vl,
				bevelSize: Bl,
				bevelOffset: -.04,
				bevelSegments: 1,
				curveSegments: 1
			});
			o.translate(0, 0, -1.21 / 2), o.deleteAttribute("uv"), o.deleteAttribute("normal");
			let s = Ne(o, 1e-4);
			o.dispose(), s.computeVertexNormals();
			let c = [
				t * 2 + n,
				i.c[0],
				i.c[1],
				.02 + .96 * r() + (i.core ? 2 : 0)
			], l = new Float32Array(s.attributes.position.count * 4);
			for (let e = 0; e < l.length; e += 4) l.set(c, e);
			s.setAttribute("aPart", new P(l, 4)), e.push(s);
		}
	}
	Zl = je(e);
	for (let t of e) t.dispose();
	return Zl.boundingSphere = new k(new B(0, .5, 0), 2.3), Zl.userData.persistent = !0, Zl;
}
function eu() {
	if (Ql) return Ql;
	let e = [], t = (e, t, n) => {
		let r = n ? new _() : new C();
		for (let n = 0; n <= t; n++) {
			let i = n / t * Math.PI * 2;
			(n ? r.lineTo : r.moveTo).call(r, Math.cos(i) * e, Math.sin(i) * e);
		}
		return r;
	};
	e.push(t(.062, 14));
	let n = t(.128, 20);
	n.holes.push(t(.098, 20, !0)), e.push(n);
	for (let t = 0; t < 8; t++) {
		let n = t / 8 * Math.PI * 2 + Math.PI / 2, r = Math.cos(n), i = Math.sin(n), a = .034, o = new C();
		o.moveTo(r * .148 - i * a, i * .148 + r * a), o.lineTo(r * .215, i * .215), o.lineTo(r * .148 + i * a, i * .148 - r * a), o.closePath(), e.push(o);
	}
	let r = (t, n, r) => {
		let i = new D(e, 1);
		i.deleteAttribute("uv"), i.deleteAttribute("normal"), i.translate(0, t, n);
		let a = i.index ? i.toNonIndexed() : i, o = new Float32Array(a.attributes.position.count * 3).fill(r);
		return a.setAttribute("color", new P(o, 3)), a;
	};
	return Ql = je([r(-.014, 0, 1.4), r(0, .002, .6)]), Ql.userData.persistent = !0, Ql;
}
var tu = `
attribute vec4 aSlab;
attribute vec4 aPart;
float slabOn(vec4 part, vec4 sl) { return step(abs(part.x - floor(sl.z + 0.5) * 2.0 - step(0.5, sl.y)), 0.25); }
float slabRot(vec4 part, float s) { return part.w >= 2.0 ? 0.0 : (fract(part.w * 13.7) - 0.5) * 2.6 * s; }
vec3 slabTurn(vec3 n, vec4 part, vec4 sl) { float a = slabRot(part, sl.w), c = cos(a), s = sin(a); return vec3(c * n.x - s * n.y, s * n.x + c * n.y, n.z); }
vec3 slabMove(vec3 p, vec4 part, vec4 sl) {
  float s = sl.w, h = fract(part.w), core = step(2.0, part.w);
  vec2 c = part.yz, d = p.xy - c;
  float a = slabRot(part, s), cs = cos(a), sn = sin(a);
  d = vec2(cs * d.x - sn * d.y, sn * d.x + cs * d.y);
  // parts: outward (the outer chunks further), each its own sag; the glyph's chunk only sags (${Gl})
  vec2 off = vec2((1.0 - core) * sign(c.x) * (0.55 + 0.45 * abs(c.x) / (0.5 * floor(part.x * 0.5))), -mix(0.3 + 0.7 * h, ${Gl.toFixed(2)}, core)) * s;
  return vec3(c + d + off, p.z + (1.0 - core) * (h - 0.5) * s * 0.6);
}`;
function nu() {
	let e = U({
		color: Rl.stone,
		rim: .5,
		spec: .12,
		sheen: .12
	});
	e.flatShading = !0;
	let t = e.onBeforeCompile, n = e.customProgramCacheKey, r = e.userData.toonLite;
	return e.onBeforeCompile = (e, n) => {
		t(e, n), e.uniforms.uCrackColor = { value: new F(Rl.crack) }, e.uniforms.uGlowColor = { value: new F(z.gold) }, e.vertexShader = e.vertexShader.replace("#include <common>", `#include <common>
${tu}
varying vec3 vSlabP; varying vec4 vSlab; varying float vSlabPart;`).replace("#include <beginnormal_vertex>", "#include <beginnormal_vertex>\n  objectNormal = slabTurn(objectNormal, aPart, aSlab);").replace("#include <begin_vertex>", "#include <begin_vertex>\n  vSlabP = vec3(transformed.x + floor(aSlab.z + 0.5) * 0.5, transformed.y, transformed.z);\n  vSlab = aSlab; vSlabPart = aPart.w;\n  transformed = slabMove(transformed, aPart, aSlab) * slabOn(aPart, aSlab);"), e.fragmentShader = e.fragmentShader.replace("#include <common>", "#include <common>\nuniform vec3 uCrackColor, uGlowColor;\nvarying vec3 vSlabP; varying vec4 vSlab; varying float vSlabPart;\nfloat slabH(float n) { return fract(sin(n * 127.1 + 311.7) * 43758.5453); }\nfloat slabNoise(vec2 p) {\n  vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);\n  float n = i.x + i.y * 57.0;\n  return mix(mix(slabH(n), slabH(n + 1.0), f.x), mix(slabH(n + 57.0), slabH(n + 58.0), f.x), f.y);\n}\n// a groove of half-width w at distance d: 1 in its dark core\nfloat slabLine(float d, float w, float px) { return 1.0 - smoothstep(w, w + 1.5 * px, d); }").replace("#include <color_fragment>", `#include <color_fragment>
{
  // slab-local: x 0..w tiles, y 0..1 (top = 1), z across the strip (front +0.65). The carving is on the front face.
  // (the per-instance seed / width arrive through a varying: snap them, the hashes below amplify interpolation noise)
  vec3 q = vSlabP; float W = floor(vSlab.z + 0.5), seed = floor(vSlab.y * 256.0 + 0.5) / 256.0;
  float ck = max(vSlab.x, 0.0), glow = max(-vSlab.x, 0.0);
  vec3 fn = normalize(cross(dFdx(vSlabP), dFdy(vSlabP)));      // the face's slab-local normal (the chunk's own frame)
  float front = smoothstep(0.5, 0.8, fn.z), top = smoothstep(0.5, 0.8, fn.y), under = smoothstep(0.4, 0.8, -fn.y);
  float px = max(fwidth(q.x), 1e-4);
  float chunk = fract(vSlabPart * 7.31);
  vec3 col = diffuseColor.rgb * vec3(1.05, 0.99, 0.89);        // warmed: it holds its ochre under the vault's cool light
  // mottled sandstone (two octaves of value noise), each old chunk its own tone
  vec2 mp = front > 0.5 ? q.xy : q.xz;
  float mot = ${r() ? "0.5" : "0.6 * slabNoise(mp * vec2(3.1, 3.7) + seed * 13.0) + 0.4 * slabNoise(mp * 9.3 + seed * 7.0)"};   // (low tier: flat)
  col *= (0.9 + 0.16 * mot) * (0.94 + 0.12 * chunk);
  // weathering: drip stains down the face, a damp foot (the black water's breath: darker, cooler), a darker underside
  float drip = smoothstep(0.62, 0.92, slabNoise(vec2(q.x * 7.0 + seed * 31.0, q.y * 0.7))) * smoothstep(1.0, 0.45, q.y);
  col *= 1.0 - 0.12 * drip * front;
  // sandstone bedding: faint wavering strata across the face
  col *= 1.0 - ${r() ? "0.0" : "0.06"} * front * smoothstep(0.72, 0.96, 0.5 + 0.5 * sin((q.y * 5.5 + 0.25 * slabNoise(q.xy * vec2(1.3, 0.6) + seed * 3.0)) * 6.2832));
  float foot = 1.0 - smoothstep(0.03, 0.4, q.y);
  col *= mix(vec3(1.0), vec3(0.72, 0.66, 0.58), foot * (1.0 - top));
  col *= 1.0 - 0.35 * under;
  // lichen: a few sage-grey specks low on the face and in the corners (never a cap: moss means stable)
  float lich = smoothstep(0.7, 0.86, slabNoise(q.xy * 14.0 + seed * 5.0)) * smoothstep(0.5, 0.1, q.y) * front;
  col = mix(col, vec3(0.56, 0.6, 0.47) * dot(col, vec3(0.333)), 0.55 * lich);
  // the carved face: a frame groove 0.1 in from the front's edges and a sun roundel around the glyph; each groove a dark
  // cut with a paler lower lip (lit from above)
  float gw = 0.011;
  float fr = min(min(q.x - 0.1, W - 0.1 - q.x), min(q.y - 0.18, 0.88 - q.y));
  vec2 gc = q.xy - vec2(W * 0.5, 0.53);
  float rr = length(gc);
  float cut = max(slabLine(abs(fr), gw, px), slabLine(abs(rr - 0.25), gw, px)) * front;
  float lip = max(slabLine(abs(fr + 0.022), 0.006, px) * step(q.y, 0.5), slabLine(abs(rr - 0.25 - 0.021), 0.006, px) * step(gc.y, 0.0)) * front;
  col *= 1.0 - 0.5 * cut;
  col = mix(col, col * 1.22 + 0.04, lip * (1.0 - cut) * 0.9);
  // the crack network: per tile column a crack running down from the top edge (it grows down the face as the slab
  // cracks), a second one up from the foot once it is under load, a diagonal branch late; all widen with the load
  float colx = floor(clamp(q.x, 0.0, W - 0.001)), fx = q.x - colx, h = slabH(colx * 3.1 + seed * 17.0), h2 = slabH(colx * 5.3 + seed);
  float zz = abs(fract(q.y * 1.7 + h * 3.0) - 0.5) * 2.0;
  float cx = 0.2 + 0.2 * h + 0.16 * (zz - 0.5) + 0.012 * sin(q.y * 37.0 + h * 11.0);
  float len1 = mix(0.3 + 0.25 * h2, 1.05, ck);
  float wd = mix(0.006, 0.03, ck);
  float taper1 = smoothstep(1.0 - len1, 1.0 - len1 + 0.25, q.y);
  float c1 = slabLine(abs(fx - cx), wd * taper1, px) * step(1.0 - len1, q.y);
  float cx2 = 0.62 + 0.2 * h2 + 0.14 * (abs(fract(q.y * 1.3 + h2 * 5.0) - 0.5) * 2.0 - 0.5);
  float len2 = 0.85 * smoothstep(0.2, 0.9, ck);
  float c2 = slabLine(abs(fx - cx2), wd * 0.8 * (1.0 - smoothstep(len2 - 0.25, len2, q.y)), px) * step(q.y, len2);
  float by = 0.45 + 0.25 * h2, sl = 0.5 + 0.8 * h;
  vec2 bp = vec2(fx - cx, q.y - by);
  float blen = 0.32 * smoothstep(0.35, 1.0, ck);
  float c3 = slabLine(abs(bp.y - bp.x * sl) / sqrt(1.0 + sl * sl), wd * 0.7, px) * step(0.0, bp.x) * step(bp.x, blen);
  float crack = max(c1, max(c2, c3)) * front;
  // on the top face the cracks run back from the front arris as the load grows (the thin strip the camera sees)
  crack = max(crack, slabLine(abs(fx - (0.2 + 0.2 * h)), wd, px) * step(0.65 - 1.3 * ck, q.z) * step(0.05, ck) * top);
  // a fresh break is paler stone: a halo along the cracks under load
  float halo = max(slabLine(abs(fx - cx), wd * taper1 + 0.03, px) * step(1.0 - len1, q.y), slabLine(abs(fx - cx2), wd + 0.025, px) * step(q.y, len2)) * front * ck;
  col = mix(col, col * 1.2 + 0.04, 0.5 * halo * (1.0 - crack));
  vec3 cc = mix(uCrackColor, uGlowColor * (1.2 + 0.8 * glow), glow);
  col = mix(col, cc, clamp(crack * (0.75 + 0.25 * ck), 0.0, 1.0));
  // the reform: the chamfers of the knitting seams and the grooves glow gold, fading after the stone is back
  float seam = (1.0 - front) * (1.0 - top) * (1.0 - under) * step(0.15, fn.z);
  col = mix(col, uGlowColor * 1.3, glow * clamp(seam + cut * 0.8, 0.0, 1.0) * 0.8);
  diffuseColor.rgb = col;
}`);
	}, e.customProgramCacheKey = () => n() + "-slab2", e;
}
function ru() {
	let e = new Se({ depthPacking: A });
	return e.onBeforeCompile = (e) => {
		e.vertexShader = e.vertexShader.replace("#include <common>", `#include <common>
${tu}`).replace("#include <begin_vertex>", "#include <begin_vertex>\n  transformed = slabMove(transformed, aPart, aSlab) * slabOn(aPart, aSlab);");
	}, e.customProgramCacheKey = () => "slab2-depth", e;
}
function iu(e, t) {
	return new o({
		uniforms: {
			uColor: { value: new F(e) },
			uThickness: { value: t }
		},
		vertexShader: `
      uniform float uThickness;
      #include <common>
      ${tu}
      void main() {
        #include <beginnormal_vertex>
        #include <begin_vertex>
        objectNormal = slabTurn(objectNormal, aPart, aSlab);
        transformed = (slabMove(transformed, aPart, aSlab) + normalize(objectNormal) * uThickness) * slabOn(aPart, aSlab);
        #include <project_vertex>
      }`,
		fragmentShader: "\n      uniform vec3 uColor;\n      void main() { gl_FragColor = vec4(uColor, 1.0);\n        #include <colorspace_fragment>\n      }",
		side: 1,
		polygonOffset: !0,
		polygonOffsetFactor: 2,
		polygonOffsetUnits: 4
	});
}
var au = new xe(), ou = new s(), su = new B(), cu = new B(), lu = new B(0, 0, 1), uu = new F(), du = new F(Rl.glyph), fu = new F(z.gold), pu = new xe().makeScale(0, 0, 0), mu = class {
	constructor({ capacity: e = 64, shadows: n = !0, low: r = !1 } = {}) {
		this.slabs = [], this.rec = [], this.vis = [], this.capacity = e, this.low = r, this.k0 = NaN, this.k1 = NaN, this.dirty = !0, this.alpha = 1, this.t = 0, $l();
		let i = (e) => {
			let t = new le();
			for (let n in e.attributes) t.setAttribute(n, e.attributes[n]);
			return e.index && t.setIndex(e.index), t.setAttribute("aSlab", this.aSlab), t.boundingSphere = e.boundingSphere, t;
		};
		this.aSlab = new d(new Float32Array(e * 4), 4), this.aSlab.setUsage(t), this.mesh = new u(i(Zl), nu(), e), this.mesh.customDepthMaterial = ru(), this.hull = new u(i(Zl), iu(Rl.ink, .02), e), this.hull.instanceMatrix = this.mesh.instanceMatrix, this.hull.userData.isOutline = !0, this.glyph = new u(eu(), new N({
			color: 16777215,
			vertexColors: !0
		}), e), this.glyph.setColorAt(0, du), this.glyph.userData.noOutline = !0;
		for (let e of [
			this.mesh,
			this.hull,
			this.glyph
		]) e.count = 0, e.frustumCulled = !1, e.matrixAutoUpdate = !1, e.instanceMatrix.setUsage(t);
		this.glyph.instanceColor.setUsage(t), this.mesh.castShadow = n, this.mesh.receiveShadow = !0, this.hull.castShadow = !1, this.glyph.castShadow = !1, this.mesh.name = "slabs", this.hull.name = "slabs-outline", this.glyph.name = "slabs-glyph", this.group = new w(), this.group.name = "slabBatch", this.group.add(this.mesh, this.hull, this.glyph);
	}
	add(e) {
		this.slabs.push(e), this.rec.push({
			vi: -1,
			anim: !0,
			seed: ql(e.x, e.y)
		}), this.dirty = !0;
	}
	update(e, t) {
		let n = Math.floor(e / Hl), r = Math.ceil(t / Hl);
		(this.dirty || n !== this.k0 || r !== this.k1) && this.rebuild(n * Hl, r * Hl, n, r);
		let i = !1;
		for (let e = 0; e < this.vis.length; e++) {
			let t = this.vis[e], n = this.slabs[t], r = this.rec[t], a = n.state === "idle" && !(n.backAt >= 0 && this.t - n.backAt < .8);
			(!a || r.anim) && (this.pose(n, r), r.anim = !a, i = !0);
		}
		i && this.flag();
	}
	rebuild(e, t, n, r) {
		this.k0 = n, this.k1 = r, this.dirty = !1;
		let i = 0;
		for (let e = 0; e < this.slabs.length; e++) this.slabs[e].dead || (this.slabs[i] = this.slabs[e], this.rec[i] = this.rec[e], i++);
		this.slabs.length = this.rec.length = i, this.vis.length = 0;
		for (let n = 0; n < this.slabs.length; n++) {
			let r = this.slabs[n], i = this.rec[n];
			i.vi = -1, !(r.x + r.w < e || r.x > t || this.vis.length >= this.capacity) && (i.vi = this.vis.length, this.vis.push(n), this.pose(r, i), i.anim = !0);
		}
		this.mesh.count = this.hull.count = this.glyph.count = this.vis.length, this.flag();
	}
	flag() {
		this.mesh.instanceMatrix.needsUpdate = !0, this.glyph.instanceMatrix.needsUpdate = !0, this.aSlab.needsUpdate = !0, this.glyph.instanceColor.needsUpdate = !0;
	}
	pose(e, t) {
		let n = this.t, r = this.alpha, i = t.seed, a = t.vi, o = e.x + e.w / 2, s = e.y, c = 0, l = 1, u = 0, d = 0, f = 0, p = !1;
		switch (e.state) {
			case "crack": {
				let t = e.crackK;
				if (u = t, f = Wl.crack * t * Math.sqrt(t), s -= .08 * t * t, !this.low) {
					let e = .02 + .04 * t, r = Math.floor(n * 30);
					o += (Kl(r + i * 91) - .5) * 2 * e, s += (Kl(r * 1.7 + i * 53) - .5) * e;
				}
				break;
			}
			case "fall": {
				let t = e.pyv + (e.yv - e.pyv) * r, n = e.y - t;
				s = t, u = 1, f = Wl.crack + Wl.fall * Math.min(1, n / Wl.fallDrop), c = (i < .5 ? -1 : 1) * Ul * (.5 + i) * Math.min(1, n / 1.5) / 1.5;
				break;
			}
			case "gone":
				p = !0;
				break;
			case "reform": {
				let t = e.reformK, n = 1 - (1 - t) * (1 - t);
				s -= 1.5 * (1 - n) + (t >= 1 ? .06 : 0), l = .6 + .4 * n, d = t < .5 ? t * 2 : 1, f = Wl.reform * (1 - n) * (1 - n);
				break;
			}
			default: e.backAt >= 0 && (d = Math.max(0, 1 - (n - e.backAt) / .8));
		}
		let m = a * 4, h = this.aSlab.array;
		if (h[m] = d > 0 ? -Math.min(1, d) : u, h[m + 1] = i, h[m + 2] = e.w, h[m + 3] = f, p) {
			this.mesh.setMatrixAt(a, pu), this.glyph.setMatrixAt(a, pu);
			return;
		}
		ou.setFromAxisAngle(lu, c), au.compose(su.set(o, s, 0), ou, cu.set(1, l, 1)), this.mesh.setMatrixAt(a, au);
		let g = (.53 - Gl * f) * l;
		au.compose(su.set(o - Math.sin(c) * g, s + Math.cos(c) * g, .656), ou, cu.set(1, l, 1)), this.glyph.setMatrixAt(a, au), uu.copy(du).multiplyScalar(1 - .3 * u).lerp(fu, Math.min(1, d)), d > 0 && uu.multiplyScalar(1 + .6 * d), this.glyph.setColorAt(a, uu);
	}
};
function hu(e) {
	if (e.slabBatch) return e.slabBatch;
	let t = e.level?.spawns?.filter((e) => e.ch === ":").length ?? 0, n = e.R?.tierName === "low", r = new mu({
		capacity: Math.max(64, t),
		shadows: !n,
		low: n
	});
	return e.slabBatch = r, e.scene?.add(r.group), e.updaters && e.updaters.push((t) => {
		let n = e.camera, i = n?.cam?.position?.x ?? 0, a = (n?.halfW || 9) + 3;
		r.t = t, r.update(i - a, i + a);
	}), r;
}
//#endregion
//#region .research/plataformgame/src/game/entities/slab.js
var gu = 1e-9;
function _u(e) {
	let t = e._slabEnemies;
	if (t && t.t === e.t && t.n === e.entities.length) return t.list;
	let n = e.entities.filter((e) => e.isEnemy && !e.dead && e.deadT < 0 && !e.isBossPart);
	return e._slabEnemies = {
		t: e.t,
		n: e.entities.length,
		list: n
	}, n;
}
var vu = class {
	constructor(e, t) {
		this.game = e, this.cfg = t, this.isSlab = !0, this.dead = !1, this.id = `${t.x},${t.y}`, this.x = this.px = t.x, this.y = this.py = t.y, this.w = t.w, this.delay = t.delay || Pl.delay, this.resetT = t.reset || Pl.reset, this.link = t.link || 0, this.state = "idle", this.t = 0, this.crackAt = -1, this.groaned = !1, this.by = "", this.yv = this.pyv = t.y, this.vy = 0, this.sinceFall = 0, this.backAt = -1, this.absent = !!t.absent, this.cued = !this.absent, this.absent && (this.state = "gone"), this.obj = new w(), this.batch = hu(e), this.batch.add(this);
	}
	get delayNow() {
		return this.delay * (this.game.diff?.crumbleMul ?? 1);
	}
	get crackK() {
		return this.state === "crack" ? Math.min(1, this.t / this.delayNow) : this.state === "idle" ? 0 : 1;
	}
	get reformK() {
		return this.state === "reform" ? Math.min(1, this.t / Pl.reform) : 1;
	}
	get intact() {
		return this.state === "idle" || this.state === "crack";
	}
	ev(e, t) {
		this.game.events.emit(G.SLAB, {
			x: this.x + this.w / 2,
			y: this.y + 1,
			w: this.w,
			id: this.id,
			phase: e,
			...t
		});
	}
	tiles(e) {
		for (let t = 0; t < this.w; t++) this.game.map.set(this.x + t, this.y, e);
	}
	crack(e, t = 0) {
		this.state === "idle" && (this.state = "crack", this.t = t, this.crackAt = this.game.t, this.by = e, this.groaned = t >= this.delayNow - Pl.groanLead - gu, this.ev("crack", {
			by: e,
			t0: t
		}));
	}
	step(e) {
		let t = this.game;
		switch (this.pyv = this.yv, this.state) {
			case "idle": {
				let e = Fl(t.player, this);
				if (e) {
					this.crack(e, e === "pound" ? this.delayNow - Pl.shatter : 0);
					break;
				}
				for (let e of _u(t)) if (Il(e, this)) {
					this.crack(e.kind, 0);
					break;
				}
				break;
			}
			case "crack": {
				if (this.crackAt === t.t) break;
				this.t += e;
				let n = this.delayNow;
				!this.groaned && this.t >= n - Pl.groanLead - gu && (this.groaned = !0, this.ev("groan")), this.t >= n - gu && this.fall();
				break;
			}
			case "fall":
				this.stepFall(e);
				break;
			case "gone":
				if (!this.cued) break;
				this.sinceFall += e, this.sinceFall >= this.resetT - gu && (this.state = "reform", this.t = 0, this.ev("reform"));
				break;
			case "reform": this.sinceFall += e, this.t += e, this.t >= Pl.reform - gu && this.clear() && (this.tiles(H.CRUMBLE), this.state = "idle", this.t = 0, this.by = "", this.backAt = t.t, this.yv = this.pyv = this.y, this.vy = 0, this.ev("back"));
		}
	}
	fall() {
		let e = this.game, t = !!Fl(e.player, this);
		if (this.state = "fall", this.tiles(H.EMPTY), this.yv = this.pyv = this.y, this.vy = 0, this.sinceFall = 0, this.t = 0, this.ev("fall", {
			rider: t,
			wave: !!this.link || this.by === "link"
		}), this.link) {
			let t = this.link > 0 ? this.x + this.w : this.x - 1, n = (e.slabs ?? e.entities).find((e) => e.isSlab && !e.dead && e.y === this.y && t >= e.x && t < e.x + e.w);
			n && n.crack("link", n.delayNow - Pl.linkGap);
		}
	}
	stepFall(e) {
		let t = this.game, n = t.map;
		this.sinceFall += e, this.vy -= Pl.gravity * e, this.yv += this.vy * e;
		for (let e of _u(t)) {
			if (e.deadT >= 0 || e.dead) continue;
			let t = e.w / 2;
			e.x + t > this.x && e.x - t < this.x + this.w && e.y + e.h > this.yv && e.y < this.yv + 1 && this.crush(e);
		}
		let r = Math.floor(this.yv), i = !1;
		for (let e = 0; e < this.w; e++) if (n.isSolid(this.x + e, r)) {
			i = !0;
			break;
		}
		if (i) {
			for (let e of t.slabs ?? t.entities) e !== this && e.isSlab && !e.dead && e.state === "idle" && e.y === r && e.x <= this.x + this.w - 1 && e.x + e.w - 1 >= this.x && e.crack("impact", 0);
			this.state = "gone", this.ev("shatter", {
				y: r + 1,
				drop: this.y - (r + 1),
				wave: !!this.link || this.by === "link",
				last: !this.nextLinked()
			});
		} else (this.sinceFall >= Pl.maxFallT - gu || this.yv < Pl.sinkY) && (this.state = "gone", this.ev("splash", { y: this.yv + 1 }));
	}
	nextLinked() {
		if (!this.link) return !1;
		let e = this.link > 0 ? this.x + this.w : this.x - 1;
		return (this.game.slabs ?? []).some((t) => t.y === this.y && e >= t.x && e < t.x + t.w && t.intact);
	}
	crush(e) {
		let t = this.game;
		e.defeat("crush"), t.addScore?.(100, e.x, e.y + e.h + .3), this.ev("crush", {
			x: e.x,
			y: e.y + e.h * .5,
			enemy: e.kind,
			ex: e.x
		});
	}
	clear() {
		let e = this.game, t = e.player, n = this.x, r = this.x + this.w, i = this.y, a = this.y + 1;
		if (t && !t.dead) {
			let e = t.aabb;
			if (e.x1 > n && e.x0 < r && e.y1 > i && e.y0 < a) return !1;
		}
		for (let t of _u(e)) {
			let e = t.w / 2;
			if (t.deadT < 0 && !t.dead && t.x + e > n && t.x - e < r && t.y + t.h > i && t.y < a) return !1;
		}
		return !0;
	}
	cueReform(e = !1) {
		if (this.cued = !0, this.state = "reform", this.t = 0, this.sinceFall = 0, this.crackAt = -1, this.groaned = !1, this.by = "", this.yv = this.pyv = this.y, this.vy = 0, e) {
			this.tiles(H.CRUMBLE), this.state = "idle", this.backAt = this.game.t;
			return;
		}
		this.ev("reform");
	}
	setAbsent() {
		this.cued = !1, this.state = "gone", this.t = 0, this.crackAt = -1, this.groaned = !1, this.by = "", this.yv = this.pyv = this.y, this.vy = 0, this.sinceFall = 0, this.backAt = -1;
	}
	reset() {
		if (this.absent) {
			this.setAbsent();
			return;
		}
		this.state = "idle", this.t = 0, this.crackAt = -1, this.groaned = !1, this.by = "", this.yv = this.pyv = this.y, this.vy = 0, this.sinceFall = 0, this.backAt = -1, this.tiles(H.CRUMBLE);
	}
	sync(e, t) {
		this.batch.alpha = e, this.batch.t = t;
	}
	remove() {
		this.dead = !0, this.batch.dirty = !0, this.obj.parent?.remove(this.obj);
	}
}, Q = 1e-9, yu = class {
	constructor(e, t, n, { harmless: r = !1, stompable: i = !1 } = {}) {
		this.game = e, this.boss = t, this.kind = n, this.harmless = r, this.stompable = i, this.isEnemy = !1, this.isBossPart = !0, this.dead = !1, this.deadT = -1, this.x = 0, this.y = -99, this.w = 1, this.h = 1, this.px = 0, this.py = -99, this.obj = new w();
	}
	get aabb() {
		return {
			x0: this.x - this.w / 2,
			x1: this.x + this.w / 2,
			y0: this.y,
			y1: this.y + this.h
		};
	}
	set(e, t, n, r) {
		this.x = e, this.y = t, this.w = n, this.h = r;
	}
	stomped(e, t) {
		return this.boss.onCrownStomp(this, e, t);
	}
	defeat() {}
	step() {}
	sync() {}
	remove() {
		this.dead = !0;
	}
}, bu = class {
	constructor(e, t) {
		this.game = e, this.cfg = t, this.isBoss = !0, this.dead = !1, this.F = t.y, this.cx = t.x, this.x = t.x + .5, this.y = t.y, this.fist = new yu(e, this, "wardenFist"), this.palm = new yu(e, this, "wardenPalm"), this.crown = new yu(e, this, "wardenCrown", {
			harmless: !0,
			stompable: !0
		});
		for (let t of [
			this.fist,
			this.palm,
			this.crown
		]) e.addEntity(t);
		this.bridge = [];
		for (let n = t.bridge[0]; n <= t.bridge[1]; n++) {
			let t = new vu(e, {
				x: n,
				y: this.F - 1,
				w: 1,
				absent: !0
			});
			this.bridge.push(t), e.addEntity(t);
		}
		this.stamped = [], this.log = [], this.hits = [], this.introSeen = !1, this.armoredShows = 0, this.phase = 0, this.state = "dormant", this.st = 0, this.cycle = 0, this.hp = 0, this.fx = t.x + .5, this.sx = 0, this.sdir = 1, this.gside = -1, this.sweep3 = null, this.clampT = 0, this.lastHitT = -99, this.defeatT = -1, this.buildVisual();
	}
	get D() {
		return this.game.diff;
	}
	get tele() {
		return this.D.enemyTelegraphMul;
	}
	get spd() {
		return this.D.enemySpeedMul;
	}
	get arena() {
		return this.state !== "dormant" && this.state !== "done";
	}
	get hpMax() {
		return this.phase >= 1 && this.phase <= 3 ? fa(this.phase, this.D) : 0;
	}
	get energy() {
		return this.state === "dormant" || this.state === "done" ? null : this.state === "defeat" ? 0 : this.state === "intro" ? this.st < this.introLen - .8 ? .1 : .5 : this.state === "trans12" ? .1 : this.phase === 1 ? .5 : this.phase === 2 ? .66 : 1;
	}
	get vulnerable() {
		return this.state === "plant" && this.st >= da.headDown - Q || this.state === "vuln2" || this.state === "vuln3";
	}
	set(e) {
		this.state = e, this.st = 0, this.log.push([
			+this.game.t.toFixed(3),
			this.phase,
			e
		]);
	}
	ev(e, t = {}) {
		this.game.events.emit(G.BOSS, {
			x: this.cx + .5,
			y: this.F + 6,
			phase: e,
			fight: this.phase,
			hp: this.hp,
			hpMax: this.hpMax,
			...t
		});
	}
	shake(e) {
		this.game.events.emit(G.SHAKE, { amount: da.shake[e] });
	}
	reset({ phase: e = 0 } = {}) {
		let t = this.game, n = this.cfg, r = t.map;
		this.unstampAll();
		for (let e = n.collapse[0]; e <= n.collapse[1]; e++) for (let t = 0; t < this.F; t++) r.set(e, t, H.BOSS);
		for (let [e, t] of n.lids) for (let n = e; n <= t; n++) r.set(n, this.F + 3, H.BOSS);
		this.openDoor();
		for (let e of this.bridge) e.setAbsent();
		for (let e of [
			this.fist,
			this.palm,
			this.crown
		]) e.isEnemy = !1, e.y = -99;
		if (this.ropes(e >= 3 ? "snapped" : e === 2 ? "down" : "coiled"), this.phase = e, this.cycle = 0, this.hp = e ? fa(e, this.D) : 0, this.defeated = !1, this.hits = [], this.sweep3 = null, this.carry = null, this.fallen = null, this.reformed = null, this.fistTiles = !1, this.doorShut = !1, this.ropesAreDown = !1, this.ropesSnapped = !1, this.lidsGone = !1, this.bridgeUp = !1, this.ropesFree = !1, this.doorOpen = !1, this.showered = !1, this.defeatT = -1, this.lastHitT = -99, this.armorT = -99, t.cutscene = !1, e === 0) {
			this.set("dormant");
			return;
		}
		if (this.closeDoor(), this.doorShut = !0, e === 2 && (this.ropesAreDown = !0, this.set("stell")), e === 3) {
			this.collapseNow(), this.ropesSnapped = this.lidsGone = this.bridgeUp = !0;
			for (let e of this.bridge) e.cueReform(!0);
			this.set("gtell");
		}
		this.ev("phase", {
			n: e,
			restart: !0
		});
	}
	ropes(e) {
		for (let t of this.game.lianas ?? []) this.cfg.ropes.includes(t.id) && t.setMode(e);
	}
	closeDoor() {
		let e = this.cfg;
		for (let t = e.door[0]; t <= e.door[1]; t++) for (let e = this.F; e <= this.F + 2; e++) this.game.map.set(t, e, H.BOSS);
	}
	openDoor() {
		let e = this.cfg;
		for (let t = e.door[0]; t <= e.door[1]; t++) for (let e = this.F; e <= this.F + 2; e++) this.game.map.set(t, e, H.EMPTY);
	}
	bodyOverlaps(e, t, n, r) {
		let i = this.game.player;
		if (!i || i.dead) return !1;
		let a = K.width / 2;
		return i.x + a > e && i.x - a < t && i.y + i.h > n && i.y < r;
	}
	stamp(e, t, n, r, i) {
		if (this.bodyOverlaps(t, n + 1, r, i + 1)) return !1;
		for (let e = t; e <= n; e++) for (let t = r; t <= i; t++) this.game.map.set(e, t, H.BOSS);
		return this.stamped.push({
			key: e,
			x0: t,
			x1: n,
			y0: r,
			y1: i
		}), !0;
	}
	unstamp(e) {
		for (let t of this.stamped) if (t.key === e) for (let e = t.x0; e <= t.x1; e++) for (let n = t.y0; n <= t.y1; n++) this.game.map.set(e, n, H.EMPTY);
		this.stamped = this.stamped.filter((t) => t.key !== e);
	}
	unstampAll() {
		for (let e of new Set(this.stamped.map((e) => e.key))) this.unstamp(e);
	}
	isStamped(e) {
		return this.stamped.some((t) => t.key === e);
	}
	standsOn(e, t, n) {
		let r = this.game.player;
		if (!r || r.dead || !r.grounded || Math.abs(r.y - n) > .02) return !1;
		let i = K.width / 2;
		return r.x + i > e && r.x - i < t + 1;
	}
	crownOn(e, t, n, r) {
		let i = this.crown;
		i.set((e + t) / 2, n - r, t - e, r), i.isEnemy = !0;
	}
	crownOff() {
		this.crown.isEnemy = !1;
	}
	onCrownStomp(e, t, n = {}) {
		if (!this.vulnerable) return this.ev("armored"), "armored";
		if (this.phase === 3 && !n.pound) return this.armorT = this.game.t, this.armoredShows++, this.ev("armored", {
			needPound: !0,
			glyph: this.armoredShows <= da.armorGlyph.shows
		}), "armored";
		this.hp--, this.hits.push({
			t: +this.game.t.toFixed(3),
			phase: this.phase,
			pound: !!n.pound,
			x: +t.x.toFixed(2)
		}), this.crownOff(), this.lastHitT = this.game.t;
		let r = this.hp <= 0 && this.phase === 3;
		return this.ev("hit", {
			final: r,
			x: e.x,
			y: e.y + e.h
		}), r ? (this.defeat(), "defeat") : (this.set(this.phase === 1 ? "hit1" : this.phase === 2 ? "hit2" : "hit3"), "hit");
	}
	startPhase(e) {
		this.phase = e, this.hp = fa(e, this.D), this.cycle = 0, this.ev("phase", { n: e });
	}
	step(e) {
		let t = this.game, n = t.player, r = da, i = this.cfg;
		switch (this.st += e, this.state) {
			case "dormant":
				n && !n.dead && n.grounded && n.x >= i.trigger && (this.introLen = this.introSeen ? r.introShort : r.intro, this.introSeen = !0, t.cutscene = !0, this.set("intro"), this.ev("intro", { short: this.introLen < r.intro }));
				break;
			case "intro":
				this.st >= .199999999 && !this.doorShut && (this.closeDoor(), this.doorShut = !0, this.shake("seal"), this.ev("seal")), t.skipPressed && this.st >= r.introSkipAfter && (this.st = this.introLen), this.st >= this.introLen - Q && (t.cutscene = !1, this.startPhase(1), this.set("raise"));
				break;
			case "raise":
				Math.abs(this.st - e) < Q && (this.fx = pa(n.x)), this.st >= r.raise - Q && this.set("track");
				break;
			case "track": {
				let t = pa(n.x), i = r.trackSpeed[Math.min(1, this.cycle)] * this.spd;
				this.fx += Math.max(-i * e, Math.min(i * e, t - this.fx)), this.st >= r.track[Math.min(1, this.cycle)] - Q && (this.set("lock"), this.ev("lock", { x: this.fx }));
				break;
			}
			case "lock":
				this.st >= r.lock[Math.min(1, this.cycle)] * this.tele - Q && (this.set("slam"), this.fx = Math.round(this.fx - .5) + .5);
				break;
			case "slam": {
				let e = r.slamT / this.spd, t = Math.min(1, this.st / e), i = this.F + r.hover * (1 - t);
				this.fist.set(this.fx, i, r.fistW, r.fistH), this.fist.isEnemy = !0, n?.resolveEnemyContact?.(this.fist), t >= 1 && (this.fist.isEnemy = !1, this.set("plant"), this.fistTiles = !1, this.shake("slam"), this.ev("slam", {
					x: this.fx,
					y: this.F
				}));
				break;
			}
			case "plant": {
				let e = Math.round(this.fx - 1.5);
				this.fistTiles ||= this.stamp("fist", e, e + 2, this.F, this.F + r.fistH - 1), this.st >= r.headDown - Q && !this.crown.isEnemy && (this.crownOn(this.fx - r.crown1.w / 2, this.fx + r.crown1.w / 2, this.F + r.crown1.top, r.crown1.h), this.ev("vulnerable")), this.st >= r.plant * this.tele - Q && (this.crownOff(), this.set("release"));
				break;
			}
			case "release":
				this.st >= r.releaseTell * this.tele - Q && (this.unstamp("fist"), this.set("raise"));
				break;
			case "hit1":
				this.st >= .599999999 && this.unstamp("fist"), this.st >= r.recoil - Q && (this.unstamp("fist"), this.hp <= 0 ? (this.set("trans12"), this.ev("roar"), this.shake("roar")) : (this.cycle++, this.set("raise")));
				break;
			case "trans12":
				this.st >= r.ropesDown - Q && !this.ropesAreDown && (this.ropes("down"), this.ropesAreDown = !0, this.ev("ropes", { mode: "down" })), this.st >= r.trans12 - Q && (this.startPhase(2), this.set("stell"));
				break;
			case "stell":
				Math.abs(this.st - e) < Q && (this.sdir = n.x < this.cx ? -1 : 1, this.sx = ma(i, this.sdir).from, this.ev("stell", {
					x: this.sx,
					dir: this.sdir
				})), this.st >= r.sweepTell[Math.min(1, this.cycle)] * this.tele - Q && this.set("sweep");
				break;
			case "sweep": {
				let t = r.sweepSpeed[Math.min(1, this.cycle)] * this.spd, a = ma(i, this.sdir).to;
				this.sx += this.sdir * t * e;
				let o = (a - this.sx) * this.sdir <= 0;
				o && (this.sx = a), this.palm.set(this.sx, this.F, r.palmW, r.palmH), this.palm.isEnemy = !0, n?.resolveEnemyContact?.(this.palm), o && (this.palm.isEnemy = !1, this.set("crash"), this.shake("crash"), this.ev("crash", { x: this.sx }));
				break;
			}
			case "crash":
				this.st >= r.crash - Q && this.set("lurch");
				break;
			case "lurch":
				this.st >= r.lurch - Q && (this.crownOn(r.crown2.x0, r.crown2.x1, this.F + r.crown2.top, r.crown2.h), this.set("vuln2"), this.ev("vulnerable"));
				break;
			case "vuln2":
				this.st >= r.vuln2 * this.tele - Q && (this.crownOff(), this.set("recover2"));
				break;
			case "recover2":
				this.st >= r.recover2 - Q && this.set("stell");
				break;
			case "hit2":
				this.st >= r.recoil - Q && (this.hp <= 0 ? this.set("trans23") : (this.cycle++, this.set("stell")));
				break;
			case "trans23":
				this.stepTrans23(e);
				break;
			case "gtell":
				if (Math.abs(this.st - e) < Q && (this.gside = n.x < this.cx ? 1 : -1, this.ev("gtell", { side: this.gside })), this.st >= r.gripTell * this.tele - Q) {
					let [e, n] = _a(i, this.gside), r = this.F + 8;
					this.stamp("hand", e, n, r - 2, r - 1) && (this.set("lean"), this.sweep3 = null, this.clampT = t.t, this.ev("grip", { side: this.gside }));
				}
				break;
			case "lean":
				if (this.stepSweep3(e), this.st >= r.gripLean - Q) {
					let [e, t] = this.gside < 0 ? i.crown3[0] : i.crown3[1];
					this.crownOn(e, t, this.F + r.crown3.top, r.crown3.h), this.set("vuln3"), this.ev("vulnerable");
				}
				break;
			case "vuln3":
				this.stepSweep3(e), t.t - this.clampT >= r.vuln3 * this.tele - Q && (this.crownOff(), this.set("ungrip"), this.ev("ungrip"));
				break;
			case "ungrip":
				this.stepSweep3(e), this.st >= r.ungripTell * this.tele - Q && (this.unstamp("hand"), this.set("gtell"));
				break;
			case "hit3": {
				this.stepSweep3(e);
				let [t, n] = _a(i, this.gside), a = this.standsOn(t, n, this.F + 8);
				this.st >= r.recoil - Q && (!a || this.st >= r.handHold - Q) && (this.set("unhit3"), this.ev("ungrip"));
				break;
			}
			case "unhit3":
				this.st >= r.ungripTell * this.tele - Q && (this.unstamp("hand"), this.cycle++, this.set("gtell"));
				break;
			case "defeat": this.stepDefeat(e);
		}
	}
	stepSweep3(e) {
		let t = da, n = this.cfg, r = ga(this.cycle, this.D.preset), i = this.game.t - this.clampT;
		!this.sweep3 && i >= r - Q && i < t.vuln3 * this.tele && (this.sweep3 = {
			t: 0,
			dir: this.gside,
			x: ha(n, this.gside).from,
			state: "tell"
		}, this.ev("stell", {
			x: this.sweep3.x,
			dir: this.gside,
			p3: !0
		}));
		let a = this.sweep3;
		if (!a || a.state === "done") return;
		if (a.t += e, a.state === "tell") {
			a.t >= t.sweepTell[1] * this.tele - Q && (a.state = "sweep", a.t = 0);
			return;
		}
		let o = ha(n, a.dir).to;
		a.x += a.dir * t.sweepSpeed[1] * this.spd * e;
		let s = (o - a.x) * a.dir <= 0;
		s && (a.x = o), this.palm.set(a.x, this.F, t.palmW, t.palmH), this.palm.isEnemy = !0, this.game.player?.resolveEnemyContact?.(this.palm), s && (this.palm.isEnemy = !1, a.state = "done", this.ev("crash", {
			x: a.x,
			p3: !0
		}));
	}
	stepTrans23(e) {
		let t = this.game, n = t.player, r = this.cfg, i = da.trans23;
		if (Math.abs(this.st - e) < Q && (t.cutscene = !0, this.carry = null, this.ev("scream")), t.skipPressed && this.st >= i.skipAfter && this.st < i.begin && this.skipTo(i.begin), this.st >= i.gust - Q && !this.carry && (n.liana && n.leaveLiana("reset"), this.carry = {
			t: 0,
			x0: n.x,
			y0: n.y,
			x1: va(r, n.x),
			y1: this.F
		}, this.ev("gust")), this.carry && this.carry.t < i.carry) {
			let t = this.carry;
			t.t = Math.min(i.carry, t.t + e);
			let r = t.t / i.carry, a = r * r * (3 - 2 * r);
			n.resetMotion(), n.x = t.x0 + (t.x1 - t.x0) * a, n.y = t.y0 + (t.y1 - t.y0) * a + Math.sin(a * Math.PI) * 2, n.facing = t.x1 < this.cx ? 1 : -1, t.t >= i.carry && (n.grounded = !0);
		}
		if (this.st >= i.snap - Q && !this.ropesSnapped && (this.ropes("snapped"), this.ropesSnapped = !0), this.st >= i.slam - Q && !this.lidsGone) {
			for (let [e, n] of r.lids) for (let r = e; r <= n; r++) t.map.set(r, this.F + 3, H.EMPTY);
			this.lidsGone = !0, this.shake("lids"), this.ev("quake");
		}
		if (this.st >= i.wave - Q && this.collapseStep(), this.st >= i.bridge - Q && !this.bridgeUp) {
			for (let e of this.bridge) e.cueReform();
			this.bridgeUp = !0, this.ev("bridge");
		}
		this.st >= i.begin - Q && this.collapseDone() && (t.cutscene = !1, this.startPhase(3), this.set("gtell"));
	}
	collapseNow() {
		let e = this.cfg, t = this.game.map;
		for (let n = e.collapse[0]; n <= e.collapse[1]; n++) for (let e = 0; e < this.F; e++) t.set(n, e, H.EMPTY);
		for (let [n, r] of e.lids) for (let e = n; e <= r; e++) t.set(e, this.F + 3, H.EMPTY);
		this.fallen = {};
		for (let t = e.collapse[0]; t <= e.collapse[1]; t++) this.fallen[t] = this.game.t - 9;
	}
	collapseStep() {
		let e = this.cfg, t = da.trans23, n = this.st - t.wave, r = (e.collapse[0] + e.collapse[1] + 1) / 2;
		this.fallen ??= {};
		for (let i = e.collapse[0]; i <= e.collapse[1]; i++) if (this.fallen[i] === void 0 && !(n < Math.floor(Math.abs(i + .5 - r)) * t.colGap - Q)) {
			for (let e = 0; e < this.F; e++) this.game.map.set(i, e, H.EMPTY);
			this.fallen[i] = this.game.t, i < r && this.shake("wave");
		}
	}
	collapseDone() {
		let e = this.cfg;
		for (let t = e.collapse[0]; t <= e.collapse[1]; t++) if (this.fallen?.[t] === void 0) return !1;
		return !0;
	}
	skipTo(e) {
		let t = this.game.player, n = this.cfg;
		if (!this.carry || this.carry.t < da.trans23.carry) {
			let e = va(n, t.x);
			t.liana && t.leaveLiana("reset"), t.resetMotion(), t.x = t.px = e, t.y = t.py = this.F, t.grounded = !0, this.carry = {
				t: da.trans23.carry,
				x0: e,
				y0: this.F,
				x1: e,
				y1: this.F
			};
		}
		if (this.st = e, this.stepTrans23(0), this.collapseDone() || (this.st = da.trans23.wave + 2, this.collapseStep(), this.st = e), !this.bridgeUp) {
			for (let e of this.bridge) e.cueReform();
			this.bridgeUp = !0;
		}
	}
	defeat() {
		this.defeated = !0, this.phase = 4, this.defeatT = this.game.t;
		for (let e of [
			this.fist,
			this.palm,
			this.crown
		]) e.isEnemy = !1;
		this.sweep3 = null, this.set("defeat"), this.ev("defeat");
	}
	stepDefeat() {
		let e = this.game, t = e.player, n = da.defeat;
		e.skipPressed && this.st >= n.skipAfter && (this.st = Math.max(this.st, n.control)), this.st >= n.lock - Q && (t?.grounded || this.st >= n.airLock - Q) && (e.cutscene = !0), this.st >= n.reform - Q && this.reformStep(), t && t.y < this.F - 2 && (t.resetMotion(), t.x = t.px = this.cx + .5, t.y = t.py = this.F, t.doomT = -1), this.st >= n.collapse - Q && !this.ropesFree && (this.ropes("free"), this.ropesFree = !0), this.st >= n.door - Q && !this.doorOpen && (this.openDoor(), this.doorOpen = !0, this.coinShower()), this.st >= n.control - Q && t.grounded && (this.ropesFree ||= (this.ropes("free"), !0), this.doorOpen || (this.openDoor(), this.doorOpen = !0, this.coinShower()), e.cutscene = !1, this.unstamp("hand"), this.set("done"), this.spawnGoal(), this.ev("clearReady"));
	}
	reformStep() {
		let e = this.cfg, t = da.defeat, n = this.st - t.reform, r = e.collapse[1] - e.collapse[0] + 1;
		if (!this.reformed) {
			this.reformed = {};
			for (let e of this.bridge) e.setAbsent();
		}
		for (let i = 0; i < r; i++) {
			let r = i % 2 ? e.collapse[1] - (i >> 1) : e.collapse[0] + (i >> 1);
			if (!(this.reformed[r] !== void 0 || n < (i >> 1) * t.reformGap - Q) && !this.bodyOverlaps(r, r + 1, 0, this.F)) {
				for (let e = 0; e < this.F; e++) this.game.map.set(r, e, H.BOSS);
				this.reformed[r] = this.game.t;
			}
		}
	}
	coinShower() {
		if (!this.showered) {
			this.showered = !0;
			for (let e = 0; e < 3; e++) for (let t = 0; t < 10; t++) {
				let n = t / 9, r = this.cx - 6.5 + e * 4.5 + n * 4, i = this.F + 2.2 + e * .9 + Math.sin(n * Math.PI) * 2.2;
				this.game.addEntity(new ef(this.game, {
					x: Math.round(r * 2) / 2,
					y: Math.round(i * 2) / 2,
					transient: !0
				}));
			}
		}
	}
	spawnGoal() {
		this.goalSpawned || (this.goalSpawned = !0, this.game.addEntity(new lf(this.game, {
			x: this.cfg.goal + .5,
			y: this.F
		})));
	}
	buildVisual() {
		this.vis = new so(this), this.obj = this.vis.obj;
	}
	sync(e, t) {
		this.vis.sync(e, t ?? this.game.t);
	}
	remove() {
		this.dead = !0, this.obj.parent?.remove(this.obj);
	}
}, xu = Object.freeze({
	r: 2.4,
	smashPad: .05,
	killInset: .2,
	backK: .35,
	capK: .55,
	capW: 1.15,
	riderTol: .08,
	accel: 9,
	wake: 1,
	quickWake: .35,
	bandLead: 14,
	bandV: 9.6,
	lead: .1,
	frameLead: 16,
	frameAhead: 6.5,
	frameBack: 2.4,
	frameBackWake: 3.8,
	frameZoom: 1.3,
	framePre: 6,
	bumpY: .35
}), Su = Object.freeze({
	explorer: Object.freeze({
		speed: .8,
		wake: 1.5
	}),
	adventurer: Object.freeze({
		speed: 1,
		wake: 1
	}),
	veteran: Object.freeze({
		speed: 1.1,
		wake: .8
	})
}), Cu = (e) => Su[e?.preset] ?? Su.adventurer, wu = "disc";
function Tu(e, t, n = 0) {
	let r = e.length;
	if (t <= e[0][0]) return e[0][1];
	if (t >= e[r - 1][0]) return e[r - 1][1];
	let i = Math.max(0, Math.min(r - 2, n));
	for (; i > 0 && e[i][0] > t;) i--;
	for (; i < r - 2 && e[i + 1][0] < t;) i++;
	let [a, o] = e[i], [s, c] = e[i + 1];
	return o + (c - o) * ((t - a) / (s - a));
}
function Eu(e, t, n = 0) {
	let r = Math.max(0, Math.min(e.length - 2, n));
	for (; r > 0 && e[r][0] > t;) r--;
	for (; r < e.length - 2 && e[r + 1][0] <= t;) r++;
	return r;
}
function Du(e, t) {
	let n = e[0];
	for (let r of e) if (r[0] <= t + 1e-9) n = r;
	else break;
	return n;
}
function Ou(e) {
	let t = xu.r;
	return Math.abs(e) < t ? Math.sqrt(t * t - e * e) : -Infinity;
}
function ku(e, t, n, r, i, a) {
	let o = e < n ? n : e > r ? r : e, s = t < i ? i : t > a ? a : t;
	return Math.hypot(e - o, t - s);
}
function Au(e) {
	let t = new Uint8Array(e.w * e.h), n = [];
	for (let r = 0; r < e.w; r++) for (let i = 0; i < e.h; i++) {
		if (t[i * e.w + r] || e.get(r, i) !== H.BOSS) continue;
		let a = {
			tiles: [],
			x0: r,
			x1: r,
			y0: i,
			y1: i
		}, o = [[r, i]];
		for (t[i * e.w + r] = 1; o.length;) {
			let [n, r] = o.pop();
			a.tiles.push([n, r]), a.x0 = Math.min(a.x0, n), a.x1 = Math.max(a.x1, n), a.y0 = Math.min(a.y0, r), a.y1 = Math.max(a.y1, r);
			for (let [i, a] of [
				[1, 0],
				[-1, 0],
				[0, 1],
				[0, -1]
			]) {
				let s = n + i, c = r + a;
				e.inBounds(s, c) && !t[c * e.w + s] && e.get(s, c) === H.BOSS && (t[c * e.w + s] = 1, o.push([s, c]));
			}
		}
		a.tiles.sort((e, t) => e[0] - t[0] || e[1] - t[1]), n.push(a);
	}
	return n.sort((e, t) => e.x0 - t.x0 || e.y0 - t.y0), n.forEach((e, t) => {
		e.i = t;
	}), n;
}
function ju(e, t) {
	let n = 0;
	return e.stops.forEach((e, r) => {
		e.x + xu.r + 1.5 <= t && (n = r);
	}), n;
}
var Mu = K.width / 2, Nu = {
	PUFF: 0,
	STAR: 1,
	LEAF: 2,
	RING: 3,
	STREAK: 4,
	FLAME: 5,
	CONFETTI: 6,
	DROP: 7,
	FLASH: 8
};
new F();
//#endregion
//#region .research/plataformgame/src/render/sunDisc.js
var Pu = Object.freeze({
	stone: 13612684,
	stoneDark: 10125920,
	groove: 5127467,
	relief: 12098674,
	gold: 14920506,
	goldDark: 10251036,
	moss: 7244346,
	lichen: 11121514,
	dust: 14205850,
	chip: 11770484,
	grit: 9073752,
	block: 13219735,
	blockDark: 9402972,
	crack: 3352091,
	vein: 16762455
}), Fu = new xe(), Iu = new s(), Lu = new oe(), Ru = new B(), zu = new B(), Bu = new F();
function Vu(e, t, { p: n = [
	0,
	0,
	0
], r = [
	0,
	0,
	0
], s: i = [
	1,
	1,
	1
] } = {}) {
	let a = e.index ? e.toNonIndexed() : e;
	a !== e && e.dispose(), a.deleteAttribute("uv"), Fu.compose(Ru.set(n[0], n[1], n[2]), Iu.setFromEuler(Lu.set(r[0], r[1], r[2])), zu.set(i[0], i[1], i[2])), a.applyMatrix4(Fu);
	let o = a.attributes.position.count, s = new Float32Array(o * 3);
	Bu.set(t);
	for (let e = 0; e < o; e++) s[e * 3] = Bu.r, s[e * 3 + 1] = Bu.g, s[e * 3 + 2] = Bu.b;
	return a.setAttribute("color", new P(s, 3)), a;
}
function Hu(e) {
	let t = je(e, !1);
	for (let t of e) t.dispose();
	return t.computeBoundingSphere(), t;
}
var Uu = (e) => {
	let t = Math.sin(e * 127.1 + 311.7) * 43758.5453;
	return t - Math.floor(t);
}, Wu = -3.2, Gu = null;
function Ku() {
	if (Gu) return Gu;
	let e = xu.r, t = Pu, n = [], r = [
		Math.PI / 2,
		0,
		0
	];
	n.push(Vu(new b(e, e, 1.3, 56, 1), t.stone, { r }));
	for (let r of [.65, -.65]) n.push(Vu(new ae(e - .06, .1, 5, 56), t.stoneDark, { p: [
		0,
		0,
		r
	] }));
	for (let r = 0; r < 16; r++) {
		let i = r / 16 * Math.PI * 2;
		n.push(Vu(new R(.2, .3, 1.32), t.groove, {
			p: [
				Math.cos(i) * (e - .1),
				Math.sin(i) * (e - .1),
				0
			],
			r: [
				0,
				0,
				i
			]
		}));
	}
	let i = .665;
	n.push(Vu(new ae(2.02, .07, 4, 56), t.groove, { p: [
		0,
		0,
		i
	] })), n.push(Vu(new ae(1.34, .06, 4, 48), t.groove, { p: [
		0,
		0,
		i
	] }));
	for (let e = 0; e < 20; e++) {
		let r = e / 20 * Math.PI * 2 + .08, i = e % 5 == 0;
		n.push(Vu(new R(i ? .34 : .22, i ? .46 : .32, .1), i ? t.goldDark : t.relief, {
			p: [
				Math.cos(r) * 1.68,
				Math.sin(r) * 1.68,
				.685
			],
			r: [
				0,
				0,
				r + Math.PI / 2
			]
		})), i || n.push(Vu(new R(.06, .2, .11), t.groove, {
			p: [
				Math.cos(r) * 1.68,
				Math.sin(r) * 1.68,
				.6950000000000001
			],
			r: [
				0,
				0,
				r
			]
		}));
	}
	let a = new C();
	a.moveTo(-.13, 0), a.lineTo(0, .5), a.lineTo(.13, 0), a.closePath();
	for (let e = 0; e < 12; e++) {
		let r = e / 12 * Math.PI * 2, o = new h(a, {
			depth: .08,
			bevelEnabled: !1
		});
		n.push(Vu(o, e % 2 ? t.gold : t.goldDark, {
			p: [
				Math.cos(r) * .78,
				Math.sin(r) * .78,
				i
			],
			r: [
				0,
				0,
				r - Math.PI / 2
			]
		}));
	}
	n.push(Vu(new b(.62, .72, .2, 28), t.gold, {
		p: [
			0,
			0,
			.7250000000000001
		],
		r
	})), n.push(Vu(new ae(.5, .05, 4, 28), t.goldDark, { p: [
		0,
		0,
		.8350000000000001
	] })), n.push(Vu(new b(.2, .24, .12, 16), t.goldDark, {
		p: [
			0,
			0,
			.865
		],
		r
	}));
	for (let [e, r] of [
		[.6, .9],
		[2.4, .7],
		[4.1, 1]
	]) n.push(Vu(new R(r, .045, .05), t.groove, {
		p: [
			Math.cos(e) * 1.75,
			Math.sin(e) * 1.75,
			.7050000000000001
		],
		r: [
			0,
			0,
			e + .9
		]
	}));
	for (let r = 0; r < 7; r++) {
		let i = .4 + r * .93, a = (Uu(r) - .5) * .9;
		n.push(Vu(new O(.26, 7, 5), r % 3 ? t.moss : t.lichen, {
			p: [
				Math.cos(i) * (e - .02),
				Math.sin(i) * (e - .02),
				a
			],
			s: [
				1.2,
				.5,
				1.1
			],
			r: [
				0,
				0,
				i
			]
		}));
	}
	return n.push(Vu(new ae(1.7, .06, 4, 40), t.groove, { p: [
		0,
		0,
		-.665
	] })), n.push(Vu(new b(.6, .6, .12, 20), t.stoneDark, {
		p: [
			0,
			0,
			-.665 - .04
		],
		r
	})), Gu = Hu(n);
}
var qu = null;
function Ju() {
	if (qu) return qu;
	let e = Pu, t = 3.5, n = [], r = new R(.95, .95, t, 4, 4, 1), i = r.attributes.position;
	for (let e = 0; e < i.count; e++) {
		let t = i.getX(e), n = i.getY(e), r = i.getZ(e);
		if (r > 0) {
			let a = Math.max(Math.abs(t), Math.abs(n)) / .475;
			i.setZ(e, r + .07 * (1 - a * a));
		}
	}
	r.computeVertexNormals(), n.push(Vu(r, e.block, { p: [
		0,
		0,
		-.45000000000000007
	] }));
	let a = [
		[-.47, .3],
		[-.2, .12],
		[-.08, .2],
		[.12, -.06],
		[.3, -.02],
		[.47, -.3]
	];
	for (let t = 0; t + 1 < a.length; t++) {
		let [r, i] = a[t], [o, s] = a[t + 1], c = Math.hypot(o - r, s - i), l = Math.atan2(s - i, o - r);
		n.push(Vu(new R(c + .03, .085, .04), e.crack, {
			p: [
				(r + o) / 2,
				(i + s) / 2,
				1.375
			],
			r: [
				0,
				0,
				l
			]
		})), n.push(Vu(new R(c, .028, .05), e.vein, {
			p: [
				(r + o) / 2,
				(i + s) / 2,
				1.385
			],
			r: [
				0,
				0,
				l
			]
		}));
	}
	for (let [t, r, i, a] of [[
		.12,
		-.06,
		.05,
		-.47
	], [
		-.2,
		.12,
		-.3,
		.47
	]]) {
		let o = Math.hypot(i - t, a - r), s = Math.atan2(a - r, i - t);
		n.push(Vu(new R(o, .05, .04), e.crack, {
			p: [
				(t + i) / 2,
				(r + a) / 2,
				1.37
			],
			r: [
				0,
				0,
				s
			]
		}));
	}
	return n.push(Vu(new R(.05, .05, t * .7), e.crack, {
		p: [
			.1,
			.475,
			-.15000000000000008
		],
		r: [
			0,
			.1,
			0
		]
	})), n.push(Vu(new re(.16), e.blockDark, {
		p: [
			.42,
			.42,
			1.32
		],
		r: [
			.6,
			.4,
			.7
		]
	})), qu = Hu(n);
}
var Yu = null;
function Xu() {
	if (Yu) return Yu;
	let e = Pu, t = [Vu(new b(.2, .22, .06, 18), e.gold, { r: [
		Math.PI / 2,
		0,
		0
	] })];
	for (let n = 0; n < 8; n++) {
		let r = n / 8 * Math.PI * 2;
		t.push(Vu(new R(.07, .16, .05), e.gold, {
			p: [
				Math.cos(r) * .3,
				Math.sin(r) * .3,
				0
			],
			r: [
				0,
				0,
				r - Math.PI / 2
			]
		}));
	}
	return Yu = Hu(t);
}
function Zu(e, t) {
	let n = e.scene, r = e.R?.tierName === "low", i = t.S, a = e.map, o = new V(Ku(), U({
		vertexColors: !0,
		rim: .55,
		spec: .18
	}));
	o.castShadow = !r, o.receiveShadow = !0, Be(o, 1971212, .04);
	let c = new w();
	c.add(o), t.obj.add(c);
	let l = [];
	for (let e of i.groups) for (let [t, n] of e.tiles) l.push([
		t,
		n,
		e.i
	]);
	let d = null;
	if (l.length) {
		d = new u(Ju(), U({
			vertexColors: !0,
			rim: .4,
			spec: .1
		}), l.length), d.castShadow = !r, d.receiveShadow = !0, d.name = "disc-cracked-masonry";
		let e = new F();
		l.forEach(([t, n], r) => {
			let i = .86 + .18 * Uu(t * 7.1 + n * 3.3);
			d.setColorAt(r, e.setRGB(i, i * .99, i * .97));
		}), n.add(d);
	}
	let f = [];
	i.stops.forEach((e, t) => {
		if (t === 0) return;
		let n = i.groups.find((t) => t.x0 >= e.x + xu.r - .2 && t.x0 <= e.x + xu.r + .6);
		n && f.push({
			g: n.i,
			x: n.x0 + (n.x1 - n.x0 + 1) / 2,
			y: n.y1 + .5,
			s: 1
		});
	});
	for (let e of i.groups) e.y1 - e.y0 >= 5 && f.push({
		g: e.i,
		x: e.x0 + (e.x1 - e.x0 + 1) / 2,
		y: (e.y0 + e.y1 + 1) / 2 + .6,
		s: 2.4
	});
	let p = null;
	f.length && (p = new u(Xu(), U({
		color: 16777215,
		vertexColors: !0,
		rim: .9,
		spec: .5,
		emissive: 5910528,
		emissiveIntensity: .5
	}), f.length), p.name = "disc-station-signs", n.add(p));
	let m = new xe(), h = new s(), g = new oe(), _ = new B(), v = new B(), y = new B(0, 0, 0), b = -1;
	function x() {
		b = t.rev, d && (l.forEach(([e, t], n) => {
			let r = a.get(e, t) === H.BOSS, i = Uu(e * 13.7 + t * 5.9);
			g.set((i - .5) * .03, (Uu(i * 9) - .5) * .04, Math.floor(i * 4) * (Math.PI / 2) + (Uu(i * 3) - .5) * .05), m.compose(_.set(e + .5, t + .5, 0), h.setFromEuler(g), r ? v.set(1, 1, 1) : y), d.setMatrixAt(n, m);
		}), d.instanceMatrix.needsUpdate = !0, d.computeBoundingSphere()), p && (f.forEach((e, t) => {
			let n = i.groups[e.g].tiles.every(([e, t]) => a.get(e, t) === H.BOSS);
			m.compose(_.set(e.x, e.y, 1.42), h.identity(), n ? v.set(e.s, e.s, 1) : y), p.setMatrixAt(t, m);
		}), p.instanceMatrix.needsUpdate = !0, p.computeBoundingSphere());
	}
	return x(), Qu(e, t), {
		sync(e, n) {
			t.rev !== b && x();
			let r = t.px + (t.x - t.px) * e, i = t.py + (t.y - t.py) * e;
			t.obj.visible = t.mode !== "gone", t.obj.position.set(r, i + xu.r, 0), o.rotation.z = t.rot + (t.px - t.x) * (1 - e) / xu.r;
			let a = 0, s = 0;
			if (t.mode === "wake") {
				let e = Math.min(1, t.wakeT / Math.max(.01, t.wakeDur));
				a = Math.sin(n * (14 + 10 * e)) * .035 * (.4 + e);
			}
			let l = Math.min(n - t.stopT, n - t.landT);
			l >= 0 && l < .35 && (s = Math.sin(l / .35 * Math.PI) * .05 * (1 - l / .35)), c.rotation.z = a, c.position.x = a * 1.2, c.scale.set(1 + s, 1 - s, 1), c.position.y = -s * xu.r;
		},
		dispose() {
			d && (n.remove(d), d.dispose()), p && (n.remove(p), p.dispose());
		}
	};
}
function Qu(e, t) {
	let n = e.events, r = e.fx, i = e.audio, a = e.camera, o = Pu, s = (e) => a.shake(e), c = (t) => e.loop?.hitstop?.(t), l = (t, n, r) => {
		try {
			e.input?.rumble?.(t, n, r);
		} catch {}
	}, u = (t, n = 14) => !!e.player && Math.abs(t - e.player.x) < n, d = () => e.R?.tierName === "low", f = xu.r, p = (e, t, n, i, a, s = o.dust, c = .5) => {
		let l = r?.emit?.(Nu.PUFF, e, t, .95 + Math.random() * .4, n, i, c, a, a * .3, s);
		l >= 0 && (r.drag[l] = 3.5, r.grav[l] = -1, r.rot[l] = Math.random() * 6.28);
	};
	n.on(wu, (e) => {
		let t = e.y - f;
		switch (e.phase) {
			case "wake":
				i?.play("slabGroan", {
					x: e.x,
					pitch: .55,
					gain: 1.3
				}), i?.play("slabRumble", {
					x: e.x,
					pitch: .7,
					gain: .8
				}), r?.chips(e.x, e.y + f, d() ? 3 : 6, o.grit, 1);
				for (let n = 0; n < (d() ? 3 : 6); n++) p(e.x + (n - 2.5) * .7, t + .1, (n - 2.5) * .8, .8, .5);
				u(e.x) && (s(.12), l(.3, .3, 200));
				break;
			case "roll":
				i?.play("slabShatter", {
					x: e.x,
					pitch: .55,
					gain: .8
				});
				break;
			case "stop":
				i?.play("crash", {
					x: e.x,
					pitch: .75
				}), i?.play("slabShatter", {
					x: e.x + f,
					pitch: .6
				}), r?.chips(e.x + f, e.y, d() ? 5 : 10, o.chip, 4), r?.dust(e.x + f, t, d() ? 4 : 8, o.dust, 1.2), r?.ground(e.x, t + .05, .6, 4.2, 16773328, .4, .3), u(e.x, 16) && (s(.3), l(.6, .5, 180), c(.04));
				break;
			case "land": {
				let n = Math.min(1, (e.drop ?? 1) / 4);
				i?.play("crash", {
					x: e.x,
					pitch: .95 - .2 * n,
					gain: .6 + .4 * n
				}), r?.ground(e.x, t + .05, .6, 3 + 2.5 * n, 16773328, .45, .35);
				for (let r = 0; r < (d() ? 4 : 10); r++) {
					let i = r % 2 ? 1 : -1;
					p(e.x + i * (.4 + Math.random()), t + .1, i * (2 + 5 * n) * (.5 + Math.random()), .6 + Math.random() * 2, .45 + .4 * n);
				}
				u(e.x, 16) && (s(.1 + .25 * n), l(.4 + .4 * n, .4, 120));
				break;
			}
			case "smash": {
				let t = e.x1 - e.x0, n = e.y1 - e.y0, a = Math.min(d() ? 10 : 22, 4 + e.n);
				i?.play("slabShatter", {
					x: e.x,
					gain: 1.2
				}), i?.play("crash", {
					x: e.x,
					pitch: 1.1,
					gain: .8
				});
				for (let i = 0; i < a; i++) r?.chips(e.x0 + Math.random() * t, e.y0 + Math.random() * n, 1, i % 3 ? o.block : o.blockDark, 5);
				for (let r = 0; r < Math.min(d() ? 4 : 9, 2 + e.n); r++) p(e.x0 + Math.random() * t, e.y0 + Math.random() * n, 2 + Math.random() * 4, (Math.random() - .3) * 3, .7, o.dust, .7);
				u(e.x, 16) && (s(.2 + Math.min(.2, e.n * .01)), l(.5, .4, 120), c(.03));
				break;
			}
			case "crush":
				i?.play("slabCrush", { x: e.ex }), r?.chips(e.ex, e.ey, 6, o.chip, 4), r?.ring(e.ex, e.ey, .4, 2.2, 16773296, .25, .6), s(.2), c(.05), l(.4, .2, 80);
				break;
			case "board":
				i?.play("slabBack", {
					x: e.x,
					pitch: .8
				});
				break;
			case "plunge":
				i?.play("crash", {
					x: e.x,
					pitch: .6,
					gain: 1.3
				}), i?.play("slabRumble", {
					x: e.x,
					pitch: .5,
					gain: 1.2
				});
				for (let n = 0; n < (d() ? 6 : 14); n++) p(e.x + (Math.random() - .5) * 3, t + Math.random() * 2, (Math.random() - .5) * 4, 2 + Math.random() * 4, .9, o.dust, 1.1);
				r?.chips(e.x, t + 1, d() ? 8 : 16, o.chip, 6), s(.45), l(.8, .7, 300);
		}
	});
	let m = 0, h = 0, g = !1;
	r?.onStep?.push((n) => {
		if (!t.plunged) g = !1;
		else if (!g && t.y + f < Wu) {
			g = !0, r.splash(t.x, Wu, 2.4, d() ? 1 : 2.2), r.ground(t.x, -3.1500000000000004, 1, 6.5, 16777215, .6, .5);
			for (let e = 0, n = d() ? 7 : 14; e < n; e++) {
				let r = e / n;
				p(t.x + (Math.random() - .5) * 2.4 * (.5 + r), Wu + r * 8, (Math.random() - .5) * 2, 3 + Math.random() * 5, 1.1 + r * 1.2, 15661302, 1.1 + Math.random() * .6);
			}
			i?.play("slabSplash", {
				x: t.x,
				pitch: .55,
				gain: 1.5
			}), i?.play("crash", {
				x: t.x,
				pitch: .5,
				gain: .7
			}), u(t.x, 20) && (s(.2), l(.5, .5, 200));
		}
		if (t.dead || t.mode !== "roll" || e.state !== "play" && e.state !== "clear") {
			m = 0;
			return;
		}
		let a = t.v, c = t.y, _ = t.hi >= 0 && Math.abs(t.y - t.py) < .02 * Math.max(1, a);
		m += n * Math.min(1, a / 6);
		let v = d() ? .09 : .05;
		for (; m > v;) m -= v, _ && p(t.x - .6 - Math.random() * 1.2, c + .05, -(1 + Math.random() * 2) - a * .2, .4 + Math.random() * 1.2, .35 + .25 * Math.min(1, a / 8)), Math.random() < .35 && r.chips(t.x + (Math.random() - .5) * f, t.y + 2 * f - .2, 1, o.grit, 1.5);
		h += n, h > .12 && (h = 0, u(t.x, 12) && s(.05 * Math.min(1, a / 7) * (1 - Math.abs(t.x - e.player.x) / 12)));
	});
	let _ = {
		gain: 0,
		freq: 0,
		x: 0
	};
	r?.onFrame?.push(() => {
		let n = !t.dead && t.mode === "roll", r = i;
		if (!r?.ready || !r.enabled) return;
		let a = r.loops.sunDisc;
		if (n && !a && !r.paused ? r.loops.sunDisc = $u(r, t.x) : !n && a && r.loop("sunDisc", !1), n && r.loops.sunDisc) {
			let n = e.player ? Math.abs(t.x - e.player.x) : 20;
			_.gain = .34 * Math.min(1, t.v / 6) * Math.max(.15, 1 - n / 28), _.freq = 90 + 12 * t.v, _.x = t.x, r.loopSet("sunDisc", _);
		}
	});
}
function $u(e, t) {
	try {
		let n = e.ctx, r = e.now(), i = n.createBufferSource(), a = n.createBiquadFilter(), o = n.createGain();
		i.buffer = e.noiseBuf, i.loop = !0, a.type = "lowpass", a.frequency.value = 120, a.Q.value = .9, o.gain.value = 0, i.connect(a), a.connect(o);
		let s = n.createStereoPanner ? n.createStereoPanner() : null;
		return s ? (s.pan.value = e.panX(t), o.connect(s), s.connect(e.sfxBus)) : o.connect(e.sfxBus), i.start(r, Math.random() * .8), {
			s: i,
			g: o,
			f: a,
			p: s
		};
	} catch {
		return null;
	}
}
//#endregion
//#region .research/plataformgame/src/game/entities/sunDisc.js
var ed = 1e-9, td = { baseY: 0 }, nd = {
	look: [0, 0],
	x: 0,
	zoom: 1
}, rd = (e, t, n) => e < t ? Math.min(e + n, t) : Math.max(e - n, t), id = class {
	constructor(e, t) {
		this.path = t.path, this.legs = t.legs, this.stops = t.stops, this.lands = t.lands ?? [], this.end = t.end ?? t.path.at(-1)[0], this.plunge = t.plunge ?? null, this.groups = Au(e.map), this.groupAt = new Int16Array(e.map.w * e.map.h).fill(-1);
		for (let t of this.groups) for (let [n, r] of t.tiles) this.groupAt[r * e.map.w + n] = t.i;
	}
}, ad = class {
	constructor(e, t) {
		this.game = e, this.isDisc = !0, this.dead = !1, this.S = new id(e, t), this.w = this.h = 2 * xu.r, this.mode = "stop", this.at = 0, this.next = 1, this.x = this.px = t.stops[0].x, this.hi = 0, this.y = this.py = Tu(this.S.path, this.x), this.v = 0, this.wakeT = 0, this.wakeDur = 0, this.rot = 0, this.li = 0, this.byBoard = !1, this.plunged = !1, this.hop = !1, this.riding = !1, this.rev = 0, this.t = 0, this.stopT = -9, this.landT = -9, this.smashT = -9, this.obj = new w(), this.view = Zu(e, this), e.events.on(G.RESPAWN, () => this.reset()), this.hook = (e, t) => this.frame(e, t), e.frameHook = this.hook, this.reset(!0);
	}
	get cx() {
		return this.x;
	}
	get cy() {
		return this.y + xu.r;
	}
	get aabb() {
		let e = xu.r;
		return {
			x0: this.x - e,
			x1: this.x + e,
			y0: this.y,
			y1: this.y + 2 * e
		};
	}
	ev(e, t) {
		this.game.events.emit(wu, {
			x: this.x,
			y: this.y + xu.r,
			phase: e,
			...t
		});
	}
	reset(e = !1) {
		let t = this.game, n = this.S, r = t.player, i = e ? 0 : ju(n, r ? r.x : n.stops[0].x);
		for (this.mode = "stop", this.at = i, this.next = i + 1, this.x = this.px = n.stops[i].x, this.hi = Eu(n.path, this.x), this.y = this.py = Tu(n.path, this.x, this.hi), this.v = 0, this.wakeT = 0, this.wakeDur = 0, this.riding = !1, this.byBoard = !1, this.plunged = !1, this.hop = !1, this.li = 0; this.li < n.lands.length && n.lands[this.li][0] <= this.x + ed;) this.li++;
		let a = this.x - xu.r - .5;
		for (let e of n.groups) if (!(e.x1 + 1 < a)) for (let [n, r] of e.tiles) t.map.set(n, r, H.BOSS);
		this.rev++, e || this.ev("reset", { i });
	}
	step(e) {
		let t = this.game, n = this.S, r = t.player, i = this.x, a = this.y;
		switch (this.t += e, this.mode) {
			case "stop": {
				let e = n.stops[this.at];
				(e.until === "board" ? this.riding || this.passed(e.or) : this.passed(e.until)) && this.wake(e.until === "board" && this.riding);
				break;
			}
			case "wake":
				if (this.byBoard && !this.riding) {
					this.mode = "stop", this.wakeT = 0, this.ev("settle", { i: this.at });
					break;
				}
				this.wakeT += e, this.wakeT >= this.wakeDur - ed && (this.mode = "roll", this.ev("roll", { i: this.at }), this.at = -1);
				break;
			case "roll":
				this.roll(e);
				break;
			default: return;
		}
		this.ride(r, i, a, e), this.hopCarry(r), (this.mode === "roll" || this.mode === "gone") && (this.smash(), this.crush()), this.touch(r);
	}
	stepClear(e) {
		this.mode === "wake" ? (this.wakeT += e, this.wakeT >= this.wakeDur - ed && (this.mode = "roll", this.ev("roll", { i: this.at }), this.at = -1)) : this.mode === "roll" && (this.roll(e), this.smash());
		for (let t of this.game.slabs ?? []) (t.state === "crack" || t.state === "fall") && t.step(e);
	}
	passed(e) {
		let t = this.game.player;
		return e != null && !!t && !t.dead && t.x >= e;
	}
	wake(e = !1, t = !1) {
		let n = this.S.stops[this.at];
		this.mode = "wake", this.wakeT = 0, this.byBoard = e, this.wakeDur = (t ? xu.quickWake : xu.wake * (n.wake ?? 1)) * Cu(this.game.diff).wake, this.ev("wake", {
			i: this.at,
			dur: this.wakeDur,
			board: n.until === "board"
		});
	}
	roll(e) {
		let t = this.S, n = Cu(this.game.diff), r = this.game.player, i = Du(t.legs, this.x), a = i[1] * n.speed;
		r && !r.dead && !this.riding && r.x - Mu - (this.x + xu.r) > xu.bandLead && (a = Math.max(a, Math.min(xu.bandV * n.speed, 10))), this.v = rd(this.v, a, (i[2] ?? xu.accel) * e);
		let o = this.x + this.v * e, s = !1, c = t.stops[this.next];
		c && o >= c.x - ed && (o = c.x, s = !0);
		let l = this.x;
		for (this.x = o, this.hi = Eu(t.path, o, this.hi), this.y = Tu(t.path, o, this.hi), this.rot -= (o - l) / xu.r; this.li < t.lands.length && t.lands[this.li][0] <= o + ed;) this.landT = this.game.t, this.ev("land", { drop: t.lands[this.li][1] }), this.li++;
		if (s) {
			let e = this.v, n = t.stops[this.next];
			this.v = 0, this.mode = "stop", this.at = this.next, this.next++, this.stopT = this.game.t, this.ev("stop", {
				i: this.at,
				v: e
			}), (n.until === "board" ? this.passed(n.or) : this.passed(n.until)) && this.wake(!1, !0);
		} else o >= t.end - ed && (this.mode = "gone", this.ev("end"));
		t.plunge != null && !this.plunged && o >= t.plunge - ed && (this.plunged = !0, this.ev("plunge"));
	}
	ride(e, t, n, r) {
		let i = this.game, a = xu.r;
		if (!e || e.dead || e.liana || i.state !== "play" || this.mode === "gone") {
			this.riding && this.unride(e);
			return;
		}
		let o = t, s = n + a, c = this.x, l = this.y + a;
		if (this.riding) {
			if (e.vy > .01) {
				this.unride(e, !0);
				return;
			}
			c !== o && e.moveX(c - o, i.map);
			let t = e.x - c;
			if (Math.abs(t) > xu.capW) {
				this.unride(e);
				return;
			}
			let n = e.y;
			if (e.y = l + Ou(t), !e.bodyFree()) {
				e.y = n, this.unride(e);
				return;
			}
			e.vy = 0, e.grounded = !0, e.carryVx = 0;
			return;
		}
		if (e.vy > .01) return;
		let u = e.x - c, d = e.px - o;
		if (Math.abs(u) > xu.capW) return;
		let f = l + Ou(u), p = s + Ou(Math.abs(d) < a ? d : u), m = xu.riderTol + Math.max(0, p - f);
		if (e.py < p - m || e.y > f + m || e.y < f - .7) return;
		let h = e.y;
		if (e.y = f, !e.bodyFree()) {
			e.y = h;
			return;
		}
		let g = -e.vy;
		e.vy = 0, e.carryVx = 0, this.riding = !0, this.hop = !1, e.grounded || (e.grounded = !0, e.onLand(g)), this.ev("board", { mode: this.mode });
	}
	unride(e, t = !1) {
		this.riding = !1, e && !e.dead && this.mode === "roll" && (e.carryVx = this.v), this.hop = t, this.ev("unboard");
	}
	hopCarry(e) {
		if (!this.hop) return;
		let t = xu.r;
		if (!e || e.dead || e.grounded || e.liana || this.riding || this.mode === "gone" || Math.abs(e.x - this.x) > xu.capW + .8 || e.y < this.y + t) {
			this.hop = !1;
			return;
		}
		e.carryVx = this.mode === "roll" ? this.v : 0;
	}
	smash() {
		let e = this.game, t = this.S, n = e.map, r = xu.r + xu.smashPad, i = this.x, a = this.y + xu.r;
		for (let o = Math.floor(i - r); o <= Math.floor(i + r); o++) for (let s = Math.floor(a - r); s <= Math.floor(a + r); s++) {
			if (!n.inBounds(o, s)) continue;
			let c = n.get(o, s);
			if ((c === H.BOSS || c === H.CRUMBLE) && !(ku(i, a, o, o + 1, s, s + 1) >= r)) {
				if (c === H.BOSS) this.shatter(t.groups[t.groupAt[s * n.w + o]]);
				else for (let t of e.slabs ?? []) t.state === "idle" && t.y === s && o >= t.x && o < t.x + t.w && t.crack("disc", t.delayNow - Pl.shatter);
			}
		}
	}
	shatter(e) {
		if (!e) return;
		let t = this.game.map;
		for (let [n, r] of e.tiles) t.set(n, r, H.EMPTY);
		this.rev++, this.smashT = this.game.t, this.ev("smash", {
			x0: e.x0,
			x1: e.x1 + 1,
			y0: e.y0,
			y1: e.y1 + 1,
			n: e.tiles.length,
			i: e.i
		});
	}
	crush() {
		let e = this.game, t = xu.r, n = this.x, r = this.y + t;
		for (let i of e.entities) {
			if (!i.isEnemy || i.dead || i.deadT >= 0 || i.isBossPart) continue;
			let a = i.w / 2;
			ku(n, r, i.x - a, i.x + a, i.y, i.y + i.h) >= t - .05 || (i.defeat("crush"), e.addScore?.(100, i.x, i.y + i.h + .3), this.ev("crush", {
				ex: i.x,
				ey: i.y + i.h * .5,
				enemy: i.kind
			}));
		}
	}
	touch(e) {
		let t = this.game;
		if (!e || e.dead || this.riding || t.state !== "play" || this.mode === "gone") return;
		let n = xu.r, r = this.x, i = this.y + n, a = n - xu.killInset, o = e.y, s = e.y + e.h;
		if (ku(r, i, e.x - Mu, e.x + Mu, o, s) >= a) return;
		let c = this.mode === "roll" && this.v > .3, l = e.x < r - xu.backK * n, u = e.y >= i + xu.capK * n;
		if (c && !l && !u) {
			if (e.hurt(r, "disc"), e.dead) {
				this.ev("hit", { dead: !0 });
				return;
			}
			e.hurtT === 0 && this.ev("hit", { dead: !1 });
		}
		let d = i < o ? o - i : i > s ? i - s : 0, f = Math.sqrt(Math.max(0, a * a - d * d)), p = e.x >= r ? 1 : -1, m = r + p * (f + Mu + .01);
		(m - e.x) * p > 0 && e.moveX(m - e.x, t.map);
	}
	frame(e, t) {
		if (this.mode === "gone" || !t || t.dead) return null;
		if (this.riding) return td.baseY = this.y, td;
		let n = this.mode === "stop" ? this.S.stops[this.at] : null, r = n && typeof n.until == "number" && n.until - t.x <= xu.framePre;
		if (this.mode !== "roll" && this.mode !== "wake" && !r || t.x < this.x) return null;
		let i = this.x + xu.r;
		if (t.x - Mu - i > xu.frameLead) return null;
		let a = i - (this.mode === "roll" ? xu.frameBack : xu.frameBackWake), o = t.x + xu.frameAhead, s = e.halfW / e.zoom, c = (o - a) / 2, l = Math.min(xu.frameZoom, Math.max(1, c / s)), u = s * l, d = o - u, f = a + u;
		d > f && (d = f = (d + f) / 2);
		let p = Math.max(d, Math.min(f, t.x + e.targetLook(t)));
		return nd.look[0] = d - t.x, nd.look[1] = f - t.x, nd.x = p, nd.zoom = l, nd;
	}
	sync(e, t) {
		this.view.sync(e, t);
	}
	remove() {
		this.dead = !0, this.view.dispose?.(), this.obj.parent?.remove(this.obj), this.game.frameHook === this.hook && (this.game.frameHook = null);
	}
}, od = Object.freeze({
	time: 6,
	warn: 1.2,
	move: .3,
	waitK: .15,
	w: 2,
	footTol: .02,
	minTime: 3,
	maxTime: 14,
	maxDelay: 2,
	view: 12
});
function sd(e, t) {
	if (!e || e.dead || e.liana || !e.grounded || e.gp !== 3 || e.gpT > 1e-9 || Math.abs(e.y - t.y) > od.footTol) return !1;
	let n = K.width / 2, r = Math.floor(e.x - n + .001);
	return Math.floor(e.x + n - .001) >= t.x && r <= t.x + od.w - 1;
}
function cd(e, t) {
	if (!e || e.phase !== "shatter" || Math.abs(e.y - t.y) > 1e-6) return !1;
	let n = Math.round(e.x - e.w / 2);
	return n + e.w - 1 >= t.x && n <= t.x + od.w - 1;
}
function ld(e) {
	let t = [];
	for (let n = e.y0; n <= e.y1; n++) for (let r = e.x0; r <= e.x1; r++) t.push([r, n]);
	return t;
}
//#endregion
//#region .research/plataformgame/src/render/seal.js
var ud = Object.freeze({
	stone: 13223352,
	inlay: 12092974,
	glyph: 9071156,
	lit: 16765786,
	ink: 2759184,
	bronze: 10122294,
	bronzeDark: 4863520,
	rayDim: 9071156
}), dd = 1.3, fd = .05, pd = 6, md = new xe().makeScale(0, 0, 0), hd = {
	down: [0, -1],
	up: [0, 1],
	left: [-1, 0],
	right: [1, 0]
}, gd = null, _d = null, vd = null, yd = null;
function bd() {
	if (gd) return gd;
	let e = new C(), t = -.44, n = .44;
	e.moveTo(t, t), e.lineTo(n, t), e.lineTo(n, n), e.lineTo(t, n), e.closePath();
	let r = new h(e, {
		depth: dd - 2 * fd,
		bevelEnabled: !0,
		bevelThickness: fd,
		bevelSize: fd,
		bevelSegments: 1,
		curveSegments: 1
	});
	r.translate(0, 0, -1.2 / 2), r.deleteAttribute("uv");
	let i = r.index ? r.toNonIndexed() : r;
	i.computeVertexNormals(), i.computeBoundingSphere(), i.userData.persistent = !0;
	let a = i.clone();
	return a.deleteAttribute("normal"), _d = Ne(a, 1e-4), _d.computeVertexNormals(), _d.userData.persistent = !0, gd = i;
}
function xd(e, t, { p: n = [
	0,
	0,
	0
], r = [
	0,
	0,
	0
], s: i = [
	1,
	1,
	1
] } = {}) {
	let a = e.index ? e.toNonIndexed() : e;
	a !== e && e.dispose(), a.deleteAttribute("uv"), a.applyMatrix4(new xe().compose(new B(...n), new s().setFromEuler(new oe(...r)), new B(...i)));
	let o = a.attributes.position.count, c = new Float32Array(o * 3), l = new F(t);
	for (let e = 0; e < o; e++) c[e * 3] = l.r, c[e * 3 + 1] = l.g, c[e * 3 + 2] = l.b;
	return a.setAttribute("color", new P(c, 3)), a;
}
function Sd() {
	if (vd) return vd;
	let e = ud, t = [
		xd(new R(2, .1, .5), e.inlay, { p: [
			1,
			-.03,
			1.2
		] }),
		xd(new R(1.92, .86, .06), e.bronzeDark, { p: [
			1,
			-.5,
			1.41
		] }),
		xd(new b(.36, .36, .08, 24), e.bronze, {
			p: [
				1,
				-.5,
				1.46
			],
			r: [
				Math.PI / 2,
				0,
				0
			]
		}),
		xd(new ae(.47, .035, 5, 32), e.inlay, { p: [
			1,
			-.5,
			1.47
		] }),
		xd(new R(.46, .05, .06), e.inlay, { p: [
			.26,
			-.5,
			1.45
		] }),
		xd(new R(.46, .05, .06), e.inlay, { p: [
			1.74,
			-.5,
			1.45
		] })
	], n = je(t, !1);
	for (let e of t) e.dispose();
	return n.computeBoundingSphere(), n.userData.persistent = !0, vd = n;
}
function Cd() {
	if (yd) return yd;
	let e = new C();
	e.moveTo(-.06, .31), e.lineTo(0, .45), e.lineTo(.06, .31), e.closePath();
	let t = new D(e, 1);
	return t.deleteAttribute("uv"), t.userData.persistent = !0, yd = t;
}
var wd = null;
function Td() {
	return wd || (wd = new fe(.29, 24), wd.deleteAttribute("uv"), wd.userData.persistent = !0, wd);
}
function Ed() {
	let e = U({
		color: ud.stone,
		rim: .45,
		spec: .14,
		sheen: .12
	}), t = e.onBeforeCompile, n = e.customProgramCacheKey;
	return e.onBeforeCompile = (e, n) => {
		t(e, n), e.uniforms.uInlay = { value: new F(ud.inlay) }, e.uniforms.uGlyph = { value: new F(ud.glyph) }, e.uniforms.uLit = { value: new F(ud.lit) }, e.vertexShader = e.vertexShader.replace("#include <common>", "#include <common>\nattribute vec4 aBlk;\nvarying vec3 vBlkP; varying vec4 vBlk; varying vec3 vBlkN;").replace("#include <begin_vertex>", "#include <begin_vertex>\n  vBlkP = position; vBlk = aBlk; vBlkN = normal;"), e.fragmentShader = e.fragmentShader.replace("#include <common>", "#include <common>\nuniform vec3 uInlay, uGlyph, uLit;\nvarying vec3 vBlkP; varying vec4 vBlk; varying vec3 vBlkN;\nfloat blkH(float n) { return fract(sin(n * 127.1 + 311.7) * 43758.5453); }").replace("#include <color_fragment>", "#include <color_fragment>\n{\n  vec2 q = vBlkP.xy; float front = smoothstep(0.5, 0.8, vBlkN.z), glow = vBlk.x, seed = vBlk.y;\n  float px = max(fwidth(q.x), 1e-4);\n  diffuseColor.rgb *= (0.95 + 0.05 * blkH(floor(q.x * 14.0 + seed * 31.0) + floor(q.y * 11.0) * 17.0)) * (0.9 + 0.16 * smoothstep(-0.5, 0.5, q.y));   // chisel stipple, sun on the upper face\n  diffuseColor.rgb *= mix(0.62, 1.0, exp(-vBlk.w * 0.28)) * (0.94 + 0.12 * seed);   // a column darkens down its courses\n  float edge = max(abs(q.x), abs(q.y));\n  float rim = (1.0 - smoothstep(0.025, 0.025 + 1.5 * px, abs(edge - 0.39))) * front;   // the gold inlay rim (a thin line)\n  float r = length(q), a = atan(q.y, q.x);\n  float ray = step(0.13, r) * (1.0 - smoothstep(0.2, 0.2 + px, r)) * step(0.5, fract(a * 8.0 / 6.2832 + 0.25));\n  float sun = (1.0 - smoothstep(0.09, 0.09 + 1.5 * px, r) + ray) * front * vBlk.z;\n  diffuseColor.rgb = mix(diffuseColor.rgb, uInlay * (1.0 + 0.8 * glow), rim * 0.85);\n  diffuseColor.rgb = mix(diffuseColor.rgb, mix(uGlyph, uLit * 1.6, glow), clamp(sun, 0.0, 1.0));\n}");
	}, e.customProgramCacheKey = () => n() + "-sealblock", e;
}
function Dd(e, t) {
	return new o({
		uniforms: {
			uColor: { value: new F(e) },
			uThickness: { value: t }
		},
		vertexShader: "\n      uniform float uThickness;\n      #include <common>\n      void main() {\n        #include <beginnormal_vertex>\n        #include <begin_vertex>\n        transformed += normalize(objectNormal) * uThickness;\n        #include <project_vertex>\n      }",
		fragmentShader: "uniform vec3 uColor; void main() { gl_FragColor = vec4(uColor, 1.0);\n      #include <colorspace_fragment>\n    }",
		side: 1,
		polygonOffset: !0,
		polygonOffsetFactor: 2,
		polygonOffsetUnits: 4
	});
}
var Od = new xe(), kd = new s(), Ad = new B(), jd = new B(1, 1, 1), Md = new B(0, 0, 1), Nd = new F(), Pd = new F(ud.rayDim), Fd = new F(ud.lit), Id = new F(ud.bronze), Ld = class {
	constructor({ capacity: e = 128, seals: n = 16, shadows: r = !0 } = {}) {
		this.seals = [], this.tiles = [], this.vis = [], this.svis = [], this.capacity = e, this.sealCap = n, this.k0 = NaN, this.k1 = NaN, this.dirty = !0, this.alpha = 1, this.t = 0, bd();
		let i = (e, t) => {
			let n = new le();
			for (let t in e.attributes) n.setAttribute(t, e.attributes[t]);
			return e.index && n.setIndex(e.index), t && n.setAttribute("aBlk", t), n.boundingSphere = e.boundingSphere, n;
		};
		this.aBlk = new d(new Float32Array(e * 4), 4), this.aBlk.setUsage(t), this.mesh = new u(i(gd, this.aBlk), Ed(), e), this.hull = new u(i(_d), Dd(ud.ink, .018), e), this.hull.instanceMatrix = this.mesh.instanceMatrix, this.hull.userData.isOutline = !0, this.medal = new u(Sd(), U({
			vertexColors: !0,
			rim: .6,
			spec: .5,
			sheen: .2
		}), n), this.rays = new u(Cd(), new N({ color: 16777215 }), n * 8), this.discs = new u(Td(), new N({ color: 16777215 }), n), this.rays.setColorAt(0, Pd), this.discs.setColorAt(0, Id), this.rays.userData.noOutline = !0, this.discs.userData.noOutline = !0, this.medal.userData.noOutline = !0;
		for (let e of [
			this.mesh,
			this.hull,
			this.medal,
			this.rays,
			this.discs
		]) e.count = 0, e.frustumCulled = !1, e.matrixAutoUpdate = !1, e.instanceMatrix.setUsage(t);
		this.rays.instanceColor.setUsage(t), this.discs.instanceColor.setUsage(t), this.mesh.castShadow = r, this.mesh.receiveShadow = !0, this.hull.castShadow = !1, this.medal.receiveShadow = !0, this.medal.castShadow = !1, this.rays.castShadow = !1, this.discs.castShadow = !1, this.mesh.name = "sealBlocks", this.hull.name = "sealBlocks-outline", this.medal.name = "seals", this.rays.name = "sealRays", this.discs.name = "sealDiscs", this.group = new w(), this.group.name = "sealBatch", this.group.add(this.mesh, this.hull, this.medal, this.discs, this.rays);
	}
	add(e) {
		this.seals.push({
			s: e,
			glow: -1,
			rays: -1,
			flash: -1
		}), e.blocks.forEach((t, n) => {
			for (let r = t.y0; r <= t.y1; r++) for (let i = t.x0; i <= t.x1; i++) {
				let a = Math.sin(i * 12.9898 + r * 78.233) * 43758.5453;
				this.tiles.push({
					s: e,
					bi: n,
					tx: i,
					ty: r,
					seed: a - Math.floor(a),
					vi: -1,
					k: -1,
					g: -1,
					glyph: +(!t.lit || r === t.y1),
					depth: t.lit ? t.y1 - r : 0
				});
			}
		}), this.dirty = !0;
	}
	update(e, t) {
		let n = Math.floor(e / pd), r = Math.ceil(t / pd);
		(this.dirty || n !== this.k0 || r !== this.k1) && this.rebuild(n * pd, r * pd, n, r);
		let i = !1, a = !1;
		for (let e of this.vis) {
			let t = this.tiles[e], n = t.s.blocks[t.bi], r = this.glowOf(t.s);
			Math.abs(n.k - t.k) < 1e-4 && Math.abs(r - t.g) < .02 && !n.wait || (this.poseTile(t, n, r), i = !0);
		}
		for (let e of this.svis) this.poseSeal(e) && (a = !0);
		i && (this.mesh.instanceMatrix.needsUpdate = !0, this.aBlk.needsUpdate = !0), a && (this.rays.instanceColor.needsUpdate = !0, this.discs.instanceColor.needsUpdate = !0, this.discs.instanceMatrix.needsUpdate = !0);
	}
	glowOf(e) {
		return e.lit ? e.warning && Math.floor(this.t * 8) % 2 ? .35 : 1 : 0;
	}
	rebuild(e, t, n, r) {
		this.k0 = n, this.k1 = r, this.dirty = !1, this.seals = this.seals.filter((e) => !e.s.dead), this.tiles = this.tiles.filter((e) => !e.s.dead), this.vis.length = 0, this.svis.length = 0;
		for (let n = 0; n < this.tiles.length; n++) {
			let r = this.tiles[n];
			r.vi = -1, !(r.tx + 1 < e - 2 || r.tx > t + 2 || this.vis.length >= this.capacity) && (r.vi = this.vis.length, this.vis.push(n), this.poseTile(r, r.s.blocks[r.bi], this.glowOf(r.s)));
		}
		for (let n = 0; n < this.seals.length; n++) {
			let r = this.seals[n], i = r.s;
			if (i.x + od.w < e || i.x > t || this.svis.length >= this.sealCap) continue;
			let a = this.svis.length;
			this.svis.push(n), r.si = a, r.glow = r.rays = r.flash = -1, Od.makeTranslation(i.x, i.y, 0), this.medal.setMatrixAt(a, Od), Od.makeTranslation(i.x + 1, i.y - .5, 1.51), this.discs.setMatrixAt(a, Od);
			for (let e = 0; e < 8; e++) kd.setFromAxisAngle(Md, -e * Math.PI / 4), Od.compose(Ad.set(i.x + 1, i.y - .5, 1.5), kd, jd), this.rays.setMatrixAt(a * 8 + e, Od);
			this.poseSeal(n);
		}
		this.mesh.count = this.hull.count = this.vis.length, this.medal.count = this.discs.count = this.svis.length, this.rays.count = this.svis.length * 8;
		for (let e of [
			this.mesh,
			this.medal,
			this.rays,
			this.discs
		]) e.instanceMatrix.needsUpdate = !0;
		this.aBlk.needsUpdate = !0, this.rays.instanceColor.needsUpdate = !0, this.discs.instanceColor.needsUpdate = !0;
	}
	poseTile(e, t, n) {
		e.k = t.k, e.g = n;
		let r = e.vi;
		if (t.k <= 1e-4) {
			this.mesh.setMatrixAt(r, md);
			return;
		}
		let [i, a] = hd[t.from] ?? hd.down, o = i ? t.x1 - t.x0 + 1 : t.y1 - t.y0 + 1, s = (1 - t.k) * o, c = e.tx + .5 + i * s, l = e.ty + .5 + a * s;
		if (e.s.warning && t.lit || t.wait) {
			let t = Math.floor(this.t * 30);
			c += Math.sin(t * 12.9 + e.seed * 70) * .5 * .07, l += Math.sin(t * 7.3 + e.seed * 40) * .5 * .04, e.k = -1;
		}
		Od.makeTranslation(c, l, 0), this.mesh.setMatrixAt(r, Od);
		let u = this.aBlk.array, d = r * 4;
		u[d] = n, u[d + 1] = e.seed, u[d + 2] = e.glyph, u[d + 3] = e.depth;
	}
	poseSeal(e) {
		let t = this.seals[e], n = t.s, r = t.si, i = n.lit ? Math.ceil(n.left01 * 8 - 1e-6) : 0, a = !n.warning || Math.floor(this.t * 8) % 2 == 0, o = n.lit ? Math.max(0, 1 - n.since / .35) : 0, s = i * 4 + (a ? 2 : 0) + +!!n.lit;
		if (s === t.rays && Math.abs(o - t.flash) < .02 && !(n.lit && o > 0)) return !1;
		t.rays = s, t.flash = o;
		for (let e = 0; e < 8; e++) this.rays.setColorAt(r * 8 + e, e < i && a ? Nd.copy(Fd).multiplyScalar(1.3) : Pd);
		Nd.copy(Id).lerp(Fd, n.lit ? .75 : 0).multiplyScalar(1 + (n.lit ? .3 : 0) + o * 1.2), this.discs.setColorAt(r, Nd);
		let c = 1 + o * .25;
		return Od.compose(Ad.set(n.x + 1, n.y - .5, 1.51), kd.identity(), jd.set(c, c, 1)), this.discs.setMatrixAt(r, Od), jd.set(1, 1, 1), !0;
	}
};
function Rd(e) {
	if (e.sealBatch) return e.sealBatch;
	let t = e.level?.def?.seals ?? [], n = 0;
	for (let e of t) for (let t of e.blocks) n += (Math.abs(t.x1 - t.x0) + 1) * (Math.abs(t.y1 - t.y0) + 1);
	let r = e.R?.tierName === "low", i = new Ld({
		capacity: Math.max(64, n),
		seals: Math.max(8, t.length),
		shadows: !r
	});
	return e.sealBatch = i, e.scene?.add(i.group), e.updaters && e.updaters.push((t) => {
		let n = e.camera, r = n?.cam?.position?.x ?? 0, a = (n?.halfW || 9) + 3;
		i.t = t, i.update(r - a, r + a);
	}), i;
}
//#endregion
//#region .research/plataformgame/src/game/entities/seal.js
var zd = 1e-9, Bd = G.SEAL ?? "seal";
function Vd(e) {
	return e.entities.filter((e) => e.isEnemy && !e.dead && e.deadT < 0 && !e.isBossPart);
}
var Hd = class {
	constructor(e, t) {
		this.game = e, this.cfg = t, this.isSeal = !0, this.dead = !1, this.id = `${t.x},${t.y}`, this.x = this.px = t.x, this.y = this.py = t.y, this.w = od.w, this.time = t.time || od.time, this.lit = !1, this.left = 0, this.since = 9, this.pending = "", this.strikes = 0, this.warned = !1, this.blocks = t.blocks.map((e) => ({
			x0: Math.min(e.x0, e.x1),
			x1: Math.max(e.x0, e.x1),
			y0: Math.min(e.y0, e.y1),
			y1: Math.max(e.y0, e.y1),
			lit: !!e.lit,
			from: e.from || "down",
			delay: e.delay || 0,
			on: !e.lit,
			want: !e.lit,
			at: 0,
			k: +!e.lit,
			wait: !1
		}));
		for (let e of this.blocks) e.on && this.write(e, H.STONE);
		this.obj = new w(), this.batch = Rd(e), this.batch.add(this), e.events.on(G.SLAB, (e) => {
			!this.dead && cd(e, this) && (this.pending = "slab");
		}), e.events.on(G.RESPAWN, () => {
			this.dead || this.reset();
		});
	}
	get timeNow() {
		return this.time * (this.game.diff?.crumbleMul ?? 1);
	}
	get left01() {
		return this.lit ? Math.max(0, Math.min(1, this.left / this.timeNow)) : 0;
	}
	get warning() {
		return this.lit && this.left <= od.warn + zd;
	}
	write(e, t) {
		let n = this.game.map;
		for (let [r, i] of ld(e)) n.set(r, i, t);
	}
	ev(e, t) {
		this.game.events.emit(Bd, {
			x: this.x + od.w / 2,
			y: this.y,
			id: this.id,
			phase: e,
			...t
		});
	}
	strike(e) {
		let t = this.lit;
		if (this.lit = !0, this.left = this.timeNow, this.since = 0, this.warned = !1, this.strikes++, !t) for (let e of this.blocks) this.order(e, e.lit);
		this.ev("strike", {
			by: e,
			again: t,
			time: this.left
		});
	}
	order(e, t) {
		e.want = t, e.at = e.delay, e.at > zd || (e.at = 0, this.startMove(e));
	}
	startMove(e) {
		let t = this.blocks.indexOf(e);
		e.want ? !e.on && e.k < .999999999 && this.ev("move", {
			block: t,
			stone: !0,
			lit: e.lit
		}) : e.on && (e.on = !1, e.wait = !1, this.write(e, H.EMPTY), this.ev("move", {
			block: t,
			stone: !1,
			lit: e.lit
		}));
	}
	step(e) {
		let t = this.game;
		if (this.since += e, sd(t.player, this) && this.strike("pound"), this.pending) {
			let e = this.pending;
			this.pending = "", this.strike(e);
		}
		if (this.lit && (this.left -= e, !this.warned && this.left <= od.warn + zd && (this.warned = !0, this.ev("warn")), this.left <= zd)) {
			this.lit = !1, this.left = 0, this.since = 0, this.ev("end");
			for (let e of this.blocks) this.order(e, !e.lit);
		}
		for (let t of this.blocks) this.stepBlock(t, e);
	}
	stepBlock(e, t) {
		if (e.at > zd) {
			if (e.at -= t, e.at > zd) {
				this.slide(e, t);
				return;
			}
			e.at = 0, this.startMove(e);
		}
		e.want && !e.on && (this.clear(e) ? (e.wait = !1, e.k >= .999999999 && (e.on = !0, this.write(e, H.STONE), this.ev("close", {
			block: this.blocks.indexOf(e),
			lit: e.lit
		}))) : e.wait || (e.wait = !0, this.ev("wait", { block: this.blocks.indexOf(e) }))), this.slide(e, t);
	}
	slide(e, t) {
		let n = e.on ? 1 : e.want && e.at <= zd ? e.wait ? od.waitK : 1 : 0, r = t / od.move;
		e.k = n > e.k ? Math.min(n, e.k + r) : Math.max(n, e.k - r);
	}
	clear(e) {
		let t = this.game, n = t.player, r = e.x0, i = e.x1 + 1, a = e.y0, o = e.y1 + 1;
		if (n && !n.dead) {
			let e = n.aabb;
			if (e.x1 > r && e.x0 < i && e.y1 > a && e.y0 < o) return !1;
		}
		for (let e of Vd(t)) {
			let t = e.w / 2;
			if (e.x + t > r && e.x - t < i && e.y + e.h > a && e.y < o) return !1;
		}
		return !0;
	}
	reset() {
		this.lit = !1, this.left = 0, this.since = 9, this.pending = "", this.warned = !1;
		for (let e of this.blocks) e.want = e.on = !e.lit, e.at = 0, e.k = +!e.lit, e.wait = !1, this.write(e, e.on ? H.STONE : H.EMPTY);
	}
	sync(e, t) {
		this.batch.alpha = e, this.batch.t = t;
	}
	remove() {
		this.dead = !0, this.batch.dirty = !0, this.obj.parent?.remove(this.obj);
	}
};
function Ud(e) {
	if (e._sealJuice) return;
	e._sealJuice = !0;
	let t = e.events, n = () => e.fx, r = () => e.R?.tierName === "low", i = 16765802, a = 14271642, o = () => {
		let t = e.audio;
		return t?.ready && t.enabled && t.ctx ? t : null;
	}, s = (t) => {
		let n = e.player;
		return !!n && Math.abs(t - n.x) < 12;
	};
	t.on(Bd, (t) => {
		let c = o(), l = n();
		switch (t.phase) {
			case "strike":
				if (l?.ring?.(t.x, t.y + .05, .4, t.again ? 2.2 : 3.4, i, .5, .8), l?.sparkle?.(t.x, t.y + .3, r() ? 5 : 10, i, 1.2), l?.dust?.(t.x, t.y, 6, a, 1), !t.again && s(t.x) && e.events.emit(G.SHAKE, { amount: .12 }), c && c.gate("sealStrike", .08)) {
					let e = c.now() + .005, n = c.panX(t.x);
					c.bell(98, e, 2.4, .22, {
						partials: [
							[1, 1],
							[2.76, .45],
							[5.4, .25],
							[8.9, .12]
						],
						pan: n,
						verb: .55
					}), c.tone(49, e, .8, {
						gain: .3,
						slide: .8,
						verb: .2,
						pan: n
					}), c.noise(e, .25, {
						gain: .18,
						freq: 500,
						q: .8,
						type: "lowpass",
						pan: n
					}), t.again || [
						0,
						4,
						7,
						12
					].forEach((t, r) => c.bell(392 * 2 ** (t / 12), e + .12 + r * .07, .9, .035, {
						pan: n,
						verb: .5
					}));
				}
				break;
			case "move":
			case "close": {
				let n = e.entities.find((e) => e.isSeal && e.id === t.id)?.blocks?.[t.block];
				if (!n) break;
				let i = (n.x0 + n.x1 + 1) / 2;
				t.phase === "move" ? (l?.dust?.(i, n.y0, r() ? 3 : 6, a, 1.1), c && c.gate("sealGrind", .05) && c.noise(c.now() + .005, od.move + .15, {
					gain: .2,
					freq: 240,
					q: 1.6,
					slide: t.stone ? 1.6 : .6,
					pan: c.panX(i),
					attack: .03
				})) : (l?.chips?.(i, n.y1 + 1, 3, a, 1.5), c && c.gate("sealThud", .05) && c.tone(80, c.now() + .005, .25, {
					gain: .24,
					slide: .6,
					verb: .1,
					pan: c.panX(i)
				}));
				break;
			}
			case "warn":
				if (c && c.gate("sealWarn", .2)) {
					let e = c.now() + .005, n = c.panX(t.x);
					c.bell(784, e, .5, .05, { pan: n }), c.bell(784, e + .3, .5, .05, { pan: n });
				}
				break;
			case "end": if (l?.dust?.(t.x, t.y, 4, a, .8), c && c.gate("sealEnd", .1)) {
				let e = c.now() + .005, n = c.panX(t.x);
				[
					12,
					7,
					4,
					0
				].forEach((t, r) => c.bell(262 * 2 ** (t / 12), e + r * .08, .7, .035, {
					pan: n,
					verb: .45
				}));
			}
		}
	});
}
//#endregion
//#region .research/plataformgame/src/game/entities/jadeRelic.js
var Wd = "relic", Gd = Object.freeze({
	cut: 3,
	skipAfter: .8,
	rise: 1,
	flareHold: .3
}), Kd = (e, t) => e.x0 < t.x1 && e.x1 > t.x0 && e.y0 < t.y1 && e.y1 > t.y0, qd = (e) => {
	let t = Math.min(1, Math.max(0, e));
	return t * t * (3 - 2 * t);
};
function Jd(e) {
	let t = 1024, n = typeof document < "u" ? document.createElement("canvas") : null;
	if (!n) return null;
	n.width = t, n.height = 320;
	let r = new ne(n);
	r.colorSpace = Ce, r.anisotropy = 4;
	let i = () => {
		let i = n.getContext("2d");
		i.clearRect(0, 0, t, 320);
		let a = (e) => {
			i.shadowColor = "rgba(0, 12, 9, 0.95)", i.shadowBlur = 18, e(), i.shadowBlur = 6, e(), i.shadowBlur = 0;
		};
		i.textAlign = "center", i.textBaseline = "middle";
		let o = (e, t, n, r = 952) => {
			let a = n;
			for (i.font = `${t} ${a}px Cinzel, "Times New Roman", serif`; a > 18 && i.measureText(e).width > r;) --a, i.font = `${t} ${a}px Cinzel, "Times New Roman", serif`;
		}, s = (e.title || "").split("").join(" ");
		o(s, 900, 40), i.fillStyle = "#b9ffe0", a(() => i.fillText(s, t / 2, 44)), i.fillStyle = "rgba(160, 255, 214, 0.55)", i.fillRect(t / 2 - 150, 78, 300, 3), i.fillStyle = "#f4f0dc";
		let c = e.lines || [], l = 44;
		for (let e of c) o(e, 700, 44), l = Math.min(l, +i.font.match(/(\d+)px/)[1]);
		i.font = `700 ${l}px Cinzel, "Times New Roman", serif`, c.forEach((e, n) => a(() => i.fillText(e, t / 2, 136 + n * 60))), o(e.sign || "", 700, 28), i.fillStyle = "#8fe8c4", e.sign && a(() => i.fillText(e.sign, t / 2, 280)), r.needsUpdate = !0;
	};
	i();
	try {
		document.fonts?.load("700 46px Cinzel").then(i, () => {}), document.fonts?.load("900 40px Cinzel").then(i, () => {});
	} catch {}
	return r;
}
var Yd = class {
	constructor(e, t, n = {}) {
		this.game = e, this.words = n, this.isRelic = !0, this.dead = !1, this.x = this.px = t.x, this.y = this.py = t.y, this.w = 1.2, this.h = 2.2, this.state = "rest", this.t = 0, this.cut = !1, this.readSent = !1, this.obj = new w(), this.buildVisual();
	}
	get aabb() {
		return {
			x0: this.x - this.w / 2,
			x1: this.x + this.w / 2,
			y0: this.y,
			y1: this.y + this.h
		};
	}
	buildVisual() {
		let e = this.obj, t = U({
			color: 2837059,
			rim: .3
		}), n = new w(), r = new V(new R(2.2, .35, 1.3), t);
		r.position.y = .175;
		let i = new V(new R(1.5, .9, .95), t);
		i.position.y = .8;
		let a = new V(new R(1.9, .22, 1.15), t);
		a.position.y = 1.36, n.add(r, i, a), Be(n, 266766, .02);
		let o = new V(new R(1.52, .12, .97), new N({
			color: 4063168,
			toneMapped: !1
		}));
		o.position.y = 1.1, n.add(o), n.position.set(0, 0, -.95), n.traverse((e) => {
			e.isMesh && (e.castShadow = !0, e.receiveShadow = !0);
		}), e.add(n), this.band = o;
		let s = new w(), c = U({
			color: z.jade,
			rim: 1.2,
			spec: .8,
			softSpec: !0,
			emissive: 813642,
			emissiveIntensity: .9
		}), l = new V(new R(.86, 1.14, .08), c), u = new V(new R(.96, 1.24, .05), U({
			color: z.gold,
			rim: 1,
			spec: .7,
			softSpec: !0
		}));
		u.position.z = -.02;
		let d = new N({
			color: 14221296,
			toneMapped: !1
		});
		for (let e = 0; e < 5; e++) {
			let t = new V(new R(.56 - e % 2 * .16, .035, .02), d);
			t.position.set(0, .36 - e * .18, .045), s.add(t);
		}
		let p = new V(new g(.1, .16, 16), d);
		p.position.set(0, .5, .046), s.add(l, u, p), Be(s, 733990, .02), s.position.y = 1.62, this.page = s, e.add(s);
		let m = new V(new g(.72, .86, 40), new N({
			color: z.glyphGlow,
			transparent: !0,
			opacity: .55,
			blending: 2,
			depthWrite: !1
		}));
		m.position.set(0, 1.62, -.15), this.halo = m, e.add(m);
		let h = Jd(this.words);
		if (h) {
			this.cardMat = new N({
				map: h,
				transparent: !0,
				opacity: 0,
				depthWrite: !1,
				toneMapped: !1,
				fog: !1
			});
			let t = new V(new f(8.64, 2.7), this.cardMat);
			t.position.set(1.4, 5.25, .6), t.renderOrder = 8, t.visible = !1, this.card = t, e.add(t);
		}
	}
	step(e) {
		let t = this.game, n = t.player;
		if (this.state === "rest") {
			if (!n || n.dead || t.state !== "play" || !Kd(this.aabb, n.aabb)) return;
			this.take();
			return;
		}
		this.t += e, this.cut && (this.t >= Gd.cut || this.t >= Gd.skipAfter && t.skipPressed) && (this.cut = !1, t.cutscene = !1), !this.readSent && this.t >= .6 && (this.readSent = !0, t.audio?.play?.("checkpoint", { x: this.x }), t.events.emit(Wd, {
			x: this.x,
			y: this.y + 1.6,
			phase: "read",
			words: this.words
		})), Wi.uFlare.value = this.flareAt(this.t), Wi.uFlareX.value = this.x;
	}
	flareAt(e) {
		return e < .15 ? e / .15 : Gd.flareHold + (1 - Gd.flareHold) * Math.exp(-(e - .15) / .9);
	}
	take() {
		let e = this.game, t = e.player, n = e.fx;
		this.state = "taken", this.t = 0, this.cut = !0, e.cutscene = !0, t.vx = 0, t.x < this.x && (t.facing = 1), e.events.emit(Wd, {
			x: this.x,
			y: this.y + 1.6,
			phase: "take",
			words: this.words
		}), e.audio?.play?.("idol", { x: this.x }), n?.flash?.(this.x, this.y + 1.6, 4.2, 12582888, .3), n?.ring?.(this.x, this.y + 1.6, .5, 7.5, z.glyphGlow, .7, .9), n?.ring?.(this.x, this.y + 1.6, .3, 4.2, 16777215, .5, .9), n?.sparkle?.(this.x, this.y + 1.6, 34, z.glyphGlow, 1.4), n?.streaks?.(this.x, this.y + 1.6, 18, 14221296, 0, 1, 12), e.camera?.shake?.(.4), e.loop?.hitstop?.(.1);
	}
	sync(e, t) {
		this.obj.position.set(this.x, this.y, 0);
		let n = this.state === "taken" ? qd(this.t / 1.2) : 0, r = this.page;
		if (r.position.y = 1.62 + Math.sin(t * 2) * .07 * (1 - n) + n * Gd.rise, r.rotation.y = (1 - n) * Math.sin(t * 1.2) * .7 + n * Math.sin(t * .8) * .12, r.scale.setScalar(1 + n * .4), this.halo.position.y = r.position.y, this.halo.scale.setScalar((1 + Math.sin(t * 3) * .08) * (1 + n * .35)), this.halo.rotation.z = t, this.halo.material.opacity = .55 + .35 * n, this.band.material.color.setScalar(1).setRGB(.24 + .6 * n, 1, .75 + .2 * n), this.card) {
			let e = this.state === "taken" ? qd((this.t - .6) / .8) : 0;
			this.card.visible = e > .001, this.cardMat.opacity = e, this.card.position.y = 5.25 + (1 - e) * .3;
		}
	}
	remove() {
		this.dead = !0, this.obj.parent?.remove(this.obj);
	}
}, Xd = (e, t) => e.x0 < t.x1 && e.x1 > t.x0 && e.y0 < t.y1 && e.y1 > t.y0;
function Zd(e, t) {
	return e.assets?.has?.(t) ? e.assets.clone(t) : null;
}
var Qd = class {
	constructor(e, t, n) {
		this.game = e, this.x = t, this.y = n, this.px = t, this.py = n, this.dead = !1, this.obj = new w(), this.w = .8, this.h = .8;
	}
	get aabb() {
		return {
			x0: this.x - this.w / 2,
			x1: this.x + this.w / 2,
			y0: this.y,
			y1: this.y + this.h
		};
	}
	step() {}
	sync(e) {
		this.obj.position.set(I.lerp(this.px, this.x, e), I.lerp(this.py, this.y, e), 0);
	}
	remove() {
		this.dead = !0, this.obj.parent?.remove(this.obj);
	}
};
function $d(e) {
	if (e.coinBatch) return e.coinBatch;
	let t = new pc({ shadows: e.R?.tierName !== "low" });
	return e.coinBatch = t, e.scene.add(t.group), e.updaters ? e.updaters.push(() => {
		let n = e.camera, r = n.cam.position.x, i = (n.halfW || 9) + 2;
		t.update(r - i, r + i);
	}) : t.update(), t;
}
var ef = class extends Qd {
	constructor(e, t) {
		super(e, t.x, t.y + .2), this.w = .6, this.h = .7, this.popT = -1, this.t = 0, this.phase = (t.x * .37 + t.y * .61) % 6.283, this.transient = !!t.transient, $d(e).add(this);
	}
	pose(e) {
		let t = this.t, n = this.obj.position;
		return e.x = n.x, e.z = 0, e.s = .9, e.y = n.y + .35 + Math.sin(t * 2.5 + this.phase) * .054, e.rot = this.popT >= 0 ? t * 25 : t * 3.2 + this.phase, e;
	}
	step(e) {
		if (this.popT >= 0) {
			this.popT += e, this.y += e * 9 * (1 - this.popT * 2.5), this.popT > .38 && this.remove();
			return;
		}
		Xd(this.aabb, this.game.player.aabb) && this.collect();
	}
	collect() {
		this.game.collectCoin(this.x, this.y + .35), this.remove();
	}
	pop() {
		this.popT = 0;
	}
	sync(e, t) {
		super.sync(e), this.t = t;
	}
}, tf = class extends Qd {
	constructor(e, t, n) {
		super(e, t.x, t.y), this.w = 1, this.h = 1.3, this.index = n;
		let r = U({
			color: z.jade,
			rim: 1.2,
			spec: .8,
			softSpec: !0,
			emissive: 678464,
			emissiveIntensity: .6
		}), i = U({
			color: z.gold,
			rim: 1,
			spec: .7,
			softSpec: !0
		}), a = new w(), o = new V(new E(.34, 1), r);
		o.scale.set(1, 1.15, .8), o.position.y = .72;
		let s = new V(new b(.22, .3, .25, 8), i);
		s.position.y = .3;
		let c = new V(new ye(.2, .3, 5), i);
		c.position.y = 1.18, a.add(o, s, c), Be(a, 733990, .02), this.mesh = a, this.obj.add(a);
		let l = new V(new g(.5, .62, 32), new N({
			color: z.glyphGlow,
			transparent: !0,
			opacity: .55,
			blending: 2,
			depthWrite: !1
		}));
		l.position.set(0, .7, -.1), this.halo = l, this.obj.add(l);
	}
	step() {
		Xd(this.aabb, this.game.player.aabb) && (this.game.collectIdol(this), this.remove());
	}
	sync(e, t) {
		super.sync(e), this.mesh.rotation.y = Math.sin(t * 1.5) * .6, this.mesh.position.y = Math.sin(t * 2.2) * .08, this.halo.scale.setScalar(1 + Math.sin(t * 3) * .08), this.halo.rotation.z = t;
	}
}, nf = class extends Qd {
	constructor(e, t) {
		super(e, t.x, t.y), this.tx = t.tx, this.ty = t.ty, this.w = 1, this.h = 1, this.content = t.ch === "P" ? "powerup" : t.ch === "M" ? "multi" : "coin", this.coinsLeft = this.content === "multi" ? 8 : 1, this.used = !1, this.bumpT = 0;
		let n = Zd(e, "relic_block");
		n ? this.mesh = n : (this.mesh = new V(new R(.96, .96, .96), U({
			color: z.gold,
			rim: .8,
			spec: .5
		})), this.mesh.position.y = .5), this.mesh.traverse((e) => {
			e.isMesh && (e.castShadow = !0, e.receiveShadow = !0);
		}), this.obj.add(this.mesh), this.usedMat = U({
			color: z.stoneMid,
			rim: .3
		});
	}
	bump(e) {
		if (this.used) return;
		this.bumpT = .001;
		let t = this.game;
		for (let e of t.entities) e.isEnemy && !e.dead && Math.abs(e.x - this.x) < .9 && Math.abs(e.y - (this.y + 1)) < .3 && e.defeat("bump");
		if (this.content === "powerup") t.spawnPowerup(this.x, this.y + 1), this.coinsLeft = 0, t.events.emit(G.BLOCK_HIT, {
			x: this.x,
			y: this.y,
			content: "powerup"
		});
		else {
			let e = new ef(t, {
				x: this.x,
				y: this.y + 1,
				transient: !0
			});
			t.addEntity(e), e.pop(), t.collectCoin(this.x, this.y + 1.3, !0), this.coinsLeft--, t.events.emit(G.BLOCK_HIT, {
				x: this.x,
				y: this.y,
				content: "coin"
			});
		}
		this.coinsLeft <= 0 && (this.used = !0, this.mesh.traverse((e) => {
			e.isMesh && !e.userData.isOutline && (e.material = this.usedMat);
		}));
	}
	step(e) {
		this.bumpT > 0 && (this.bumpT += e, this.bumpT > .22 && (this.bumpT = 0));
	}
	sync(e) {
		super.sync(e);
		let t = this.bumpT > 0 ? Math.sin(this.bumpT / .22 * Math.PI) : 0;
		this.obj.position.y += t * .32, this.obj.scale.set(1 + t * .08, 1 - t * .05, 1 + t * .08);
	}
}, rf = class extends Qd {
	constructor(e, t, n) {
		super(e, t, n), this.w = .8, this.h = .8, this.vx = 2.6, this.vy = 0, this.emergeT = 0;
		let r = new w(), i = new V(new p(.3, 0), U({
			color: z.flowerOrange,
			rim: 1.2,
			spec: .8,
			softSpec: !0,
			emissive: 8006144,
			emissiveIntensity: .5
		}));
		i.scale.y = 1.3;
		let a = new V(new ae(.34, .06, 8, 24), U({
			color: z.gold,
			rim: 1,
			spec: .9
		}));
		r.add(i, a), r.position.y = .4, Be(r, 5906432, .015), this.mesh = r, this.obj.add(r);
	}
	step(e) {
		let t = this.game.map;
		if (this.emergeT < .5) {
			this.emergeT += e, this.y += e * 2;
			return;
		}
		this.vy -= 40 * e, this.vy < -14 && (this.vy = -14), this.x += this.vx * e, t.isSolid(Math.floor(this.x + Math.sign(this.vx) * .4), Math.floor(this.y + .3)) && (this.vx = -this.vx, this.x += this.vx * e * 2), this.y += this.vy * e, this.vy < 0 && (t.isSolid(Math.floor(this.x), Math.floor(this.y)) || t.isOneWay(Math.floor(this.x), Math.floor(this.y))) && (this.y = Math.floor(this.y) + 1, this.vy = 0), this.y < -8 && this.remove(), Xd(this.aabb, this.game.player.aabb) && (this.game.collectPowerup(this), this.remove());
	}
	sync(e, t) {
		super.sync(e), this.mesh.rotation.y = t * 3;
	}
}, af = null;
function of() {
	if (af) return af;
	let e = new C();
	return e.moveTo(0, .36), e.lineTo(.3, .02), e.lineTo(.11, .02), e.lineTo(.11, -.34), e.lineTo(-.11, -.34), e.lineTo(-.11, .02), e.lineTo(-.3, .02), e.closePath(), af = new D(e);
}
var sf = class extends Qd {
	constructor(e, t) {
		super(e, t.x, t.y), this.w = .9, this.h = .45, this.t = 0;
		let n = new w(), r = new V(new b(.45, .5, .12, 12), U({
			color: z.stoneMid,
			rim: .4
		}));
		r.position.y = .06, this.coils = new w(), this.coils.position.y = .12;
		let i = U({
			color: z.stoneDark,
			rim: .5,
			spec: .4
		});
		for (let e = 0; e < 2; e++) {
			let t = new V(new ae(.36, .042, 6, 16), i);
			t.rotation.x = Math.PI / 2, t.position.y = .03 + e * .075, this.coils.add(t);
		}
		this.padY0 = .255, this.pad = new V(new O(.44, 16, 8, 0, Math.PI * 2, 0, Math.PI / 2), U({
			color: z.gold,
			rim: .9,
			spec: .45
		})), this.pad.scale.y = .48, this.pad.position.y = this.padY0, n.add(r, this.coils, this.pad), Be(n, 1971212, .02), this.arrowMat = new N({ color: z.glyphGlow }), this.arrow = new V(of(), this.arrowMat), this.arrow.userData.noOutline = !0, this.arrowHolder = new w(), this.arrowHolder.position.set(0, this.padY0 + .14, .37), this.arrowHolder.rotation.x = -.55, this.arrowHolder.add(this.arrow), this.arrow.scale.setScalar(.56), n.add(this.arrowHolder), this.obj.add(n);
	}
	step(e) {
		let t = this.game.player;
		this.t > 0 && (this.t = Math.max(0, this.t - e)), !t.liana && t.vy <= 0 && Xd(this.aabb, t.aabb) && t.y >= this.y - .01 && Math.abs(t.x - this.x) < this.w / 2 + .12 && (t.spring(t.jumpHeld ? 26.5 : 22.5), this.t = .3, this.game.events.emit(G.SPRING, {
			x: this.x,
			y: this.y
		}));
	}
	sync(e, t = 0) {
		super.sync(e);
		let n = this.t > 0 ? Math.sin((1 - this.t / .3) * Math.PI * 3) * (this.t / .3) : 0;
		this.pad.scale.set(1 - n * .2, .48 + n * .44, 1 - n * .2);
		let r = Math.max(.35, 1 + n * 1.6);
		this.coils.scale.y = r;
		let i = .12 + .135 * r;
		this.pad.position.y = i, this.arrowHolder.position.y = i + .14 + n * .12;
		let a = .5 + .5 * Math.sin(t * 4);
		this.arrow.scale.setScalar(.56 * (.92 + a * .14)), this.arrowMat.color.setHex(z.glyphGlow).multiplyScalar(.75 + a * .5);
	}
}, cf = class extends Qd {
	constructor(e, t) {
		super(e, t.x, t.y), this.w = 1, this.h = 2.4, this.active = !1, this.actK = 0, this.actT = 0, this.totem = Vc(), this.totem.group.position.z = -.75, this.obj.add(this.totem.group);
	}
	step() {
		let e = this.game.player;
		!this.active && !e.dead && e.x >= this.x - .3 && e.y < this.y + 12 && (this.active = !0, this.actT = this.game.t, this.game.setCheckpoint(this.x, this.y));
	}
	sync(e, t) {
		super.sync(e);
		let n = this.active ? Math.min(1, Math.max(0, (t - this.actT) / .7)) : 0;
		n !== this.actK && (this.actK = n, this.totem.setActive(n * n * (3 - 2 * n))), this.totem.update(t, n);
	}
}, lf = class extends Qd {
	constructor(e, t) {
		super(e, t.x, t.y), this.w = .8, this.h = Hc.sunY + .9, this.taken = !1, this.totem = Qc(), this.banner = this.totem.banner, this.obj.add(this.totem.group);
	}
	step(e) {
		if (this.taken) {
			this.banner.position.y = Math.max(1.9, this.banner.position.y - e * 5);
			return;
		}
		let t = this.game.player;
		if (t.x + K.width / 2 > this.x - .2 && t.y > this.y - 1) {
			this.taken = !0;
			let e = I.clamp((t.y - this.y) / Hc.grab, 0, 1);
			this.game.reachGoal(this, e);
		}
	}
	sync(e, t) {
		super.sync(e), this.totem.update(t, this.taken), this.banner.rotation.y = Math.sin(t * 1.3) * .12;
	}
}, uf = null;
function df() {
	if (uf) return uf;
	let e = z.stoneLight, t = z.stoneDark, n = z.mossJade, r = z.mossLime, i = [];
	for (let a = 0; a < 4; a++) {
		let o = a + .5;
		i.push($(new R(.97, .52, 1.25), a % 2 ? e : z.stoneCream, {
			p: [
				o,
				-.3,
				0
			],
			r: [
				0,
				0,
				(a % 2 ? 1 : -1) * .012
			]
		})), i.push($(new R(.99, .1, 1.3), n, { p: [
			o,
			-.03,
			.01
		] })), i.push($(new O(.16, 6, 4), r, {
			p: [
				o - .25,
				-.02,
				.55
			],
			s: [
				1.4,
				.45,
				1
			]
		})), i.push($(new R(.62, .07, .05), t, { p: [
			o,
			-.33,
			.64
		] })), i.push($(new O(.2, 8, 5, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), n, {
			p: [
				o + (a % 2 ? .12 : -.1),
				-.55,
				.05
			],
			s: [
				1.5,
				.75,
				1.9
			]
		})), i.push($(new O(.1, 6, 4), a % 2 ? r : n, {
			p: [
				o + (a % 2 ? -.22 : .26),
				-.63,
				.42
			],
			s: [
				1,
				1.5,
				1
			]
		})), i.push($(new b(.014, .03, a % 2 ? .34 : .22, 5), 8016436, {
			p: [
				o + (a % 2 ? .3 : -.28),
				a % 2 ? -.7 : -.64,
				.3
			],
			r: [
				0,
				0,
				a % 2 ? .2 : -.16
			]
		})), i.push($(new O(.12, 7, 4, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), n, {
			p: [
				o + (a % 2 ? -.3 : .1),
				-.56,
				-.35
			],
			s: [
				1.6,
				.9,
				1.3
			]
		}));
	}
	return uf = i, i;
}
var ff = /* @__PURE__ */ new Map();
function pf(e) {
	if (!ff.has(e)) {
		let t = df().length / 4, n = [];
		for (let r = 0; r < e; r++) for (let e = 0; e < t; e++) n.push(df()[r % 4 * t + e].clone().translate(Math.floor(r / 4) * 4, 0, 0));
		ff.set(e, Gf(n));
	}
	return ff.get(e);
}
var mf = class extends Qd {
	constructor(e, t) {
		super(e, t.x + t.w / 2, t.y), this.cfg = t, this.w = t.w, this.h = .6, this.isPlatform = !0, this.x0 = this.x, this.y0 = this.y, this.riding = !1, this.period = t.period ?? 4, this.phase = t.phase ?? 0;
		let n = new V(pf(t.w), Jf());
		n.material = Cr(n.material), n.position.x = -t.w / 2, n.castShadow = !0, n.receiveShadow = !0, Be(n, 1971212, .018);
		let r = new V(gf(t.w), Yf());
		r.position.x = -t.w / 2, r.userData.noOutline = !0, this.obj.add(n, r), this.place(e.t), this.px = this.x, this.py = this.y;
	}
	place(e) {
		let t = .5 - .5 * Math.cos((e / this.period + this.phase) * Math.PI * 2);
		this.x = this.x0 + (this.cfg.dx ?? 0) * t, this.y = this.y0 + (this.cfg.dy ?? 0) * t;
	}
	get aabb() {
		return {
			x0: this.x - this.w / 2,
			x1: this.x + this.w / 2,
			y0: this.y - this.h,
			y1: this.y
		};
	}
	step() {
		let e = this.game, t = e.player, n = this.x, r = this.y;
		this.px = n, this.py = r, this.place(e.t);
		let i = this.x, a = this.y;
		if (!t || t.dead || t.liana) {
			this.riding = !1;
			return;
		}
		let o = K.width / 2, s = this.w / 2, c = t.x + o > n - s + .04 && t.x - o < n + s - .04, l = .08 + Math.abs(a - r);
		if (!(c && t.vy <= .01 && t.py >= r - l && t.y <= a + l && t.y >= a - .7)) {
			this.riding = !1;
			return;
		}
		let u = -t.vy, d = this.riding;
		d && i !== n && t.moveX(i - n, e.map);
		let f = t.y;
		if (t.y = a, !t.bodyFree()) {
			t.y = f, this.riding = !1;
			return;
		}
		t.vy = 0, this.riding = !0, t.grounded || (t.grounded = !0, d || t.onLand(u));
	}
	sync(e) {
		super.sync(e);
	}
}, hf = /* @__PURE__ */ new Map();
function gf(e) {
	if (hf.has(e)) return hf.get(e);
	let t = [];
	for (let n = 0; n < e; n++) {
		let e = n + .5;
		t.push($(new R(.34, .06, .02), 16777215, { p: [
			e,
			-.24,
			.64
		] })), t.push($(new R(.06, .22, .02), 16777215, { p: [
			e,
			-.3,
			.64
		] })), t.push($(new fe(.05, 8), 16777215, { p: [
			e + .2,
			-.38,
			.655
		] })), t.push($(new fe(.05, 8), 16777215, { p: [
			e - .2,
			-.38,
			.655
		] }));
	}
	let n = Gf(t);
	return hf.set(e, n), n;
}
var _f = class extends Qd {
	constructor(e, t, n = "up") {
		super(e, t.x, t.y);
		let r = new w(), i = new V(Gf([
			$(new R(1.05, 1.3, .28), z.stoneLight, {
				p: [
					0,
					.8,
					0
				],
				r: [
					0,
					0,
					.03
				]
			}),
			$(new R(1.2, .18, .4), z.stoneDark, { p: [
				0,
				.09,
				0
			] }),
			$(new R(1.12, .12, .34), z.mossJade, {
				p: [
					.02,
					1.49,
					0
				],
				r: [
					0,
					0,
					.03
				]
			}),
			$(new O(.2, 6, 4), z.mossLime, {
				p: [
					-.35,
					1.5,
					.08
				],
				s: [
					1.3,
					.5,
					1
				]
			})
		]), Jf());
		i.material = Cr(i.material, "tablet"), i.castShadow = !0, i.receiveShadow = !0, Be(i, 1971212, .018);
		let a = new C();
		a.moveTo(0, .36), a.lineTo(.3, .02), a.lineTo(.11, .02), a.lineTo(.11, -.34), a.lineTo(-.11, -.34), a.lineTo(-.11, .02), a.lineTo(-.3, .02), a.closePath(), this.arrowMat = new N({ color: z.glyphGlow });
		let o = new V(new D(a), this.arrowMat);
		o.position.set(0, .8, .15), n === "right" ? o.rotation.z = -Math.PI / 2 : n === "down" && (o.rotation.z = Math.PI), o.userData.noOutline = !0, this.arrow = o, r.add(i, o), r.position.z = -1, r.rotation.y = .12, this.obj.add(r);
	}
	sync(e, t) {
		super.sync(e);
		let n = .5 + .5 * Math.sin(t * 4);
		this.arrow.scale.setScalar(.92 + n * .14), this.arrowMat.color.setHex(z.glyphGlow).multiplyScalar(.75 + n * .5);
	}
}, vf = G.ENEMY_ALERT ?? "enemyAlert", yf = {
	enemySpeedMul: 1,
	enemySightMul: 1,
	enemyTelegraphMul: 1,
	enemyHpBonus: 0
}, bf = (e) => e.diff ?? yf, xf = null;
function Sf() {
	if (!xf) {
		let t = document.createElement("canvas");
		t.width = t.height = 64;
		let n = t.getContext("2d");
		n.fillStyle = "#1a0c06", n.beginPath(), n.arc(32, 32, 30, 0, Math.PI * 2), n.fill(), n.fillStyle = "#ff5a2a", n.beginPath(), n.arc(32, 32, 25, 0, Math.PI * 2), n.fill(), n.fillStyle = "#fff4dc", n.fillRect(27, 11, 10, 27), n.beginPath(), n.arc(32, 48, 5.5, 0, Math.PI * 2), n.fill();
		let r = new ne(t);
		r.colorSpace = Ce, xf = new e({
			map: r,
			depthTest: !1,
			transparent: !0
		});
	}
	let t = new v(xf);
	return t.renderOrder = 10, t.visible = !1, t.scale.setScalar(.7), t;
}
function Cf(e) {
	if (e._enemyReg) return e._enemyReg;
	let t = { list: [] };
	return e._enemyReg = t, e.events.on(G.RESPAWN, () => {
		for (let n of t.list) {
			n.inst && !n.inst.dead && n.inst.remove();
			let t = new n.Cls(e, n.spawn);
			e.addEntity(t);
		}
	}), t;
}
var wf = class extends Qd {
	constructor(e, t) {
		super(e, t.x, t.y), this.spawn = t, this.isEnemy = !0, this.vx = 0, this.vy = 0, this.dir = -1, this.deadT = -1, this.stompable = !0, this.mode = "idle", this.mt = 0, this.cool = 0, this.grounded = !1, this.yaw = -1.1, this.lastT = 0, this.shadow = gc(1), this.shadow.position.z = .1, e.scene.add(this.shadow), this.alert = Sf(), this.obj.add(this.alert), this.alertT = -1;
		let n = Cf(e), r = `${t.tx},${t.ty}`, i = n.list.find((e) => e.key === r);
		i || (i = {
			key: r,
			spawn: t,
			Cls: this.constructor
		}, n.list.push(i)), i.inst = this;
	}
	groundAhead(e) {
		let t = this.game.map, n = Math.floor(this.x + e * (this.w / 2 + .05)), r = Math.floor(this.y - .1);
		return this.kind === "thornback" && (this._springs ??= this.game.entities.filter((e) => e instanceof sf)).some((e) => !e.dead && Math.floor(e.x) === n && Math.floor(e.y) === r + 1) || this.kind === "thornback" && t.isCrumble(n, r) ? !1 : t.isSolid(n, r) || t.isOneWay(n, r) ? !0 : !!(this.game.rafts?.length && Hs(this.game, this.x + e * (this.w / 2 + .05), this.y, .2, .2, .04));
	}
	wallAhead(e) {
		let t = this.game.map, n = Math.floor(this.x + e * (this.w / 2 + .05));
		return t.isSolid(n, Math.floor(this.y + .3)) || t.isSolid(n, Math.floor(this.y + this.h - .2));
	}
	physics(e, t = !0) {
		let n = this.game.map;
		t && (this.vy -= 50 * e, this.vy < -20 && (this.vy = -20)), this.x += this.vx * bf(this.game).enemySpeedMul * e;
		let r = Math.sign(this.vx);
		r && this.wallAhead(r) && (this.x = r > 0 ? Math.floor(this.x + this.w / 2 + .05) - this.w / 2 - .06 : Math.floor(this.x - this.w / 2 - .05) + 1 + this.w / 2 + .06, this.onWall(r)), this.carryVx && (this.x += this.carryVx * e), this.y += this.vy * e;
		let i = Math.floor(this.y), a = n.isSolid(Math.floor(this.x), i) || n.isOneWay(Math.floor(this.x), i) && this.vy <= 0 && this.y > i + .6;
		this.vy <= 0 && a ? (this.y = i + 1, this.vy = 0, this.grounded = !0) : this.grounded = !1, this.game.rafts?.length && this.raftPhysics(), this.y < -8 && this.remove();
	}
	raftPhysics() {
		let e = this.game;
		if (this.grounded) this.carrier = null, this.carryVx = 0;
		else {
			let t = this.vy <= 0 ? Hs(e, this.x, this.y) : null;
			t ? (this.y = t.y, this.vy = 0, this.grounded = !0, this.carrier = t, this.carryVx = 0) : this.carrier &&= (this.carryVx = this.carrier.vx, null);
		}
		let t = e.river?.surfaceAt(this.x);
		t != null && !this.grounded && this.y < t - q.enemySwept && Ks(e, this);
	}
	onWall() {
		this.turn();
	}
	turn() {
		this.dir = -this.dir, this.vx = -this.vx;
	}
	setMode(e) {
		this.mode = e, this.mt = 0;
	}
	sees(e, { front: t = !1, dy: n = 1.3 } = {}) {
		let r = this.game.player;
		if (!r || r.dead || this.game.state !== "play") return !1;
		let i = r.x - this.x;
		if (Math.abs(i) > e || Math.abs(r.y - this.y) > n || t && i * this.dir < 0) return !1;
		let a = this.game.map, o = Math.floor(this.y + .5), s = Math.sign(i);
		for (let e = this.x; (r.x - e) * s > 0; e += s) if (a.isSolid(Math.floor(e), o)) return !1;
		return !0;
	}
	showAlert(e) {
		this.alertT = 0, this.game.events.emit(vf, {
			x: this.x,
			y: this.y + this.h + .6,
			enemy: this.kind,
			phase: e
		});
	}
	defeat(e = "stomp") {
		this.deadT >= 0 || (this.deadT = 0, this.alert.visible = !1, this.game.events.emit(G.ENEMY_DEFEAT, {
			x: this.x,
			y: this.y + this.h / 2,
			enemy: this.kind,
			by: e
		}), e !== "stomp" && e !== "crush" && (this.vy = 10, this.vx = 3 * Math.sign(this.x - this.game.player.x || 1)), this.by = e);
	}
	get flattened() {
		return this.by === "stomp" || this.by === "crush";
	}
	remove() {
		super.remove(), this.shadow.parent?.remove(this.shadow);
	}
	step(e) {
		if (this.alertT >= 0 && (this.alertT += e, this.alertT > .7 && (this.alertT = -1)), this.deadT >= 0) {
			this.deadT += e, this.flattened || (this.vy -= 40 * e, this.x += this.vx * e, this.y += this.vy * e), this.deadT > (this.flattened ? .45 : 1.4) && this.remove();
			return;
		}
		let t = this.game.camera;
		Math.abs(this.x - t.focus.x) > (t.halfW || 9) + 3 || (this.mt += e, this.cool > 0 && (this.cool -= e), this.think(e), this.game.state === "play" && this.deadT < 0 && !this.dead && this.checkPlayer());
	}
	checkPlayer() {
		return this.game.player?.resolveEnemyContact?.(this) ?? null;
	}
	sync(e, t) {
		super.sync(e);
		let n = Math.min(.1, Math.max(0, t - this.lastT));
		this.lastT = t, this.shadow.position.x = this.obj.position.x;
		let r = this.game.map, i = Math.floor(this.y + .01);
		for (; i > -2 && !r.isSolid(Math.floor(this.x), i - 1) && !r.isOneWay(Math.floor(this.x), i - 1);) i--;
		this.shadow.position.y = i + .03, this.shadow.visible = this.deadT < 0 && i > -2;
		let a = Math.max(0, this.y - i);
		this.shadow.material.opacity = Math.max(.2, 1 - a * .12);
		let o = this.dir > 0 ? 1.1 : -1.1;
		if (this.yaw += (o - this.yaw) * Math.min(1, n * 14), this.body.rotation.y = this.yaw, this.alertT >= 0) {
			let e = this.alertT;
			this.alert.visible = !0;
			let t = e < .1 ? e / .1 * .95 : e < .18 ? .95 - (e - .1) / .08 * .2 : .75;
			this.alert.scale.setScalar(t), this.alert.position.set(0, this.h + .55 + Math.min(e, .12) * 1.5, .4);
		} else this.alert.visible = !1;
		if (this.deadT >= 0 && this.flattened) {
			let e = Math.min(1, this.deadT / (this.by === "crush" ? .05 : .08)), t = this.bodyScale || 1, n = this.by === "crush" ? .85 : .75;
			this.body.scale.set(t * (1 + .5 * e), t * (1 - n * e), t * (1 + .5 * e));
		} else this.deadT >= 0 ? this.body.rotation.z += .3 : this.anim(t, n);
	}
}, Tf = null;
function Ef() {
	if (Tf) return Tf;
	let e = 4860958, t = 3021586, n = 15392708, r = z.flowerRed, i = [
		$(new O(.5, 14, 10), e, {
			p: [
				0,
				.56,
				-.12
			],
			s: [
				.86,
				.78,
				1.2
			]
		}),
		$(new O(.44, 14, 10), t, {
			p: [
				0,
				.66,
				.2
			],
			s: [
				.96,
				.95,
				.9
			]
		}),
		$(new O(.3, 12, 10), e, {
			p: [
				0,
				.5,
				.58
			],
			s: [
				.92,
				.86,
				1.15
			]
		}),
		$(new b(.13, .17, .26, 10), 9066054, {
			p: [
				0,
				.42,
				.86
			],
			r: [
				Math.PI / 2 + .2,
				0,
				0
			]
		}),
		$(new b(.125, .125, .03, 10), 2757648, {
			p: [
				0,
				.4,
				.99
			],
			r: [
				Math.PI / 2 + .2,
				0,
				0
			]
		}),
		$(new R(.5, .09, .2), t, {
			p: [
				0,
				.66,
				.74
			],
			r: [
				.35,
				0,
				0
			]
		}),
		$(new ye(.075, .2, 5), t, {
			p: [
				-.18,
				.76,
				.5
			],
			r: [
				-.3,
				0,
				.55
			]
		}),
		$(new ye(.075, .2, 5), t, {
			p: [
				.18,
				.76,
				.5
			],
			r: [
				-.3,
				0,
				-.55
			]
		}),
		$(new ye(.045, .28, 6), n, {
			p: [
				-.13,
				.44,
				.94
			],
			r: [
				-.5,
				0,
				.45
			]
		}),
		$(new ye(.045, .28, 6), n, {
			p: [
				.13,
				.44,
				.94
			],
			r: [
				-.5,
				0,
				-.45
			]
		}),
		$(new ye(.06, .26, 5), t, {
			p: [
				0,
				.6,
				-.72
			],
			r: [
				-2.2,
				0,
				0
			]
		})
	];
	for (let e = 0; e < 8; e++) {
		let t = -.95 + e * .27, n = .3 + Math.sin(e / 7 * Math.PI) * .18;
		i.push($(new ye(.075, n, 5), e % 2 ? 9314838 : r, {
			p: [
				Math.sin(e * 2.1) * .08,
				.6 + Math.cos(t) * .44,
				.08 + Math.sin(t) * .55 - .1
			],
			r: [
				t,
				0,
				Math.sin(e * 1.7) * .25
			]
		}));
	}
	let a = (e, n) => [$(new b(.085, .07, .3, 6), t, { p: [
		e,
		-.15,
		n
	] }), $(new b(.075, .085, .07, 6), 1708042, { p: [
		e,
		-.31,
		n + .02
	] })];
	return Tf = {
		body: Gf(i),
		legsA: Gf([...a(-.24, .32), ...a(.24, -.4)]),
		legsB: Gf([...a(.24, .32), ...a(-.24, -.4)]),
		eyes: Gf([$(new O(.042, 8, 6), 16777215, { p: [
			-.15,
			.585,
			.8
		] }), $(new O(.042, 8, 6), 16777215, { p: [
			.15,
			.585,
			.8
		] })])
	}, Tf;
}
var Df = class extends wf {
	constructor(e, t) {
		super(e, t), this.kind = "thornback", this.w = 1, this.h = .95, this.dir = -1, this.mode = "patrol";
		let n = Ef(), r = Jf(), i = new w();
		this.torso = new V(n.body, r), this.legA = new V(n.legsA, r), this.legA.position.y = .32, this.legB = new V(n.legsB, r), this.legB.position.y = .32, this.eyeMat = new N({ color: 16754240 });
		let a = new V(n.eyes, this.eyeMat);
		a.userData.noOutline = !0, this.torso.add(a), i.add(this.torso, this.legA, this.legB), Be(i, 1312772, .02), i.traverse((e) => {
			e.isMesh && !e.userData.isOutline && (e.castShadow = !0);
		}), this.body = i, this.obj.add(i), this.shadow.scale.setScalar(1.15);
	}
	onWall() {
		this.mode === "charge" ? (this.vx = 0, this.setMode("recover")) : this.turn();
	}
	think(e) {
		switch (this.mode) {
			case "patrol":
				this.vx = this.dir * 1.8, this.physics(e), this.grounded && !this.groundAhead(this.dir) && this.turn(), this.cool <= 0 && this.grounded && this.sees(6.5 * bf(this.game).enemySightMul, { front: !0 }) && (this.setMode("notice"), this.vx = 0, this.vy = 4.2, this.showAlert("notice"));
				break;
			case "notice": {
				this.vx = 0;
				let t = this.game.player;
				t && (this.dir = Math.sign(t.x - this.x) || this.dir), this.physics(e), this.mt > .5 * bf(this.game).enemyTelegraphMul && (this.setMode("charge"), this.game.events.emit(G.SHAKE, { amount: .05 }));
				break;
			}
			case "charge":
				if (this.vx = this.dir * Math.min(6.4, 2 + this.mt * 30), this.grounded && !this.groundAhead(this.dir)) {
					this.vx = 0, this.setMode("recover");
					break;
				}
				this.physics(e), this.mt > 1.15 && this.setMode("recover");
				break;
			case "recover":
				this.vx *= Math.max(0, 1 - e * 10), this.physics(e), this.mt > .75 * bf(this.game).enemyTelegraphMul && (this.setMode("patrol"), this.cool = 1.4);
				break;
			default: this.setMode("patrol");
		}
	}
	anim(e, t) {
		let n = this.mode, r = n === "charge" ? 26 : n === "patrol" ? 12 : n === "recover" ? 6 : 0;
		this.gait = (this.gait || 0) + t * r;
		let i = Math.sin(this.gait) * (n === "charge" ? .9 : .55);
		this.legA.rotation.x = i, this.legB.rotation.x = -i;
		let a = 0, o = Math.abs(Math.sin(this.gait)) * (n === "charge" ? .08 : .04);
		n === "notice" && (a = -.25 * Math.sin(Math.min(1, this.mt / .5) * Math.PI), o = 0), n === "charge" && (a = .18), n === "recover" && (a = -.08 + Math.sin(e * 18) * .03), this.torso.rotation.x += (a - this.torso.rotation.x) * Math.min(1, t * 16), this.torso.position.y = o, this.eyeMat.color.setHex(n === "notice" || n === "charge" ? 16769136 : 16751162);
	}
}, Of = null;
function kf() {
	if (Of) return Of;
	let e = 1839628, t = 7214096, n = [
		$(new O(.2, 12, 10), e, {
			p: [
				0,
				.5,
				.04
			],
			s: [
				1,
				.95,
				1.1
			]
		}),
		$(new O(.17, 12, 10), 11035150, {
			p: [
				0,
				.52,
				.3
			],
			s: [
				1.1,
				1,
				.9
			]
		}),
		$(new O(.095, 10, 8), t, {
			p: [
				-.1,
				.56,
				.36
			],
			s: [
				.8,
				1.2,
				.8
			]
		}),
		$(new O(.095, 10, 8), t, {
			p: [
				.1,
				.56,
				.36
			],
			s: [
				.8,
				1.2,
				.8
			]
		}),
		$(new ye(.03, .14, 5), e, {
			p: [
				-.05,
				.41,
				.43
			],
			r: [
				2.3,
				0,
				.4
			]
		}),
		$(new ye(.03, .14, 5), e, {
			p: [
				.05,
				.41,
				.43
			],
			r: [
				2.3,
				0,
				-.4
			]
		}),
		$(new b(.012, .012, .3, 4), e, {
			p: [
				-.07,
				.72,
				.42
			],
			r: [
				.7,
				0,
				.3
			]
		}),
		$(new b(.012, .012, .3, 4), e, {
			p: [
				.07,
				.72,
				.42
			],
			r: [
				.7,
				0,
				-.3
			]
		})
	], r = [
		$(new O(.27, 14, 10), 14916124, {
			p: [
				0,
				-.02,
				-.3
			],
			s: [
				.9,
				.88,
				1.45
			]
		}),
		$(new ae(.235, .045, 6, 16), e, { p: [
			0,
			-.02,
			-.26
		] }),
		$(new ae(.2, .045, 6, 16), e, { p: [
			0,
			-.02,
			-.44
		] }),
		$(new ae(.13, .04, 6, 14), e, { p: [
			0,
			-.02,
			-.6
		] }),
		$(new ye(.05, .3, 6), e, {
			p: [
				0,
				-.04,
				-.82
			],
			r: [
				-Math.PI / 2,
				0,
				0
			]
		})
	];
	for (let [t, r] of [
		[.12, 1],
		[0, 1],
		[-.1, 1]
	]) for (let i of [-1, 1]) n.push($(new b(.016, .012, .34, 4), e, {
		p: [
			i * .12,
			.3,
			t
		],
		r: [
			.25 * r,
			0,
			i * .35
		]
	}));
	let i = (e) => Gf([$(new f(.62, .22).translate(.31, 0, 0), 16777215, {
		r: [
			0,
			0,
			.08
		],
		s: [
			e,
			1,
			1
		]
	}), $(new f(.44, .16).translate(.22, 0, 0), 16777215, {
		p: [
			0,
			-.02,
			-.12
		],
		r: [
			0,
			0,
			-.1
		],
		s: [
			e,
			1,
			1
		]
	})]);
	return Of = {
		body: Gf(n),
		abd: Gf(r),
		wingL: i(-1),
		wingR: i(1)
	}, Of;
}
var Af = .35, jf = .72, Mf = class extends wf {
	constructor(e, t) {
		super(e, t), this.kind = "stingwing", this.w = .9, this.h = .8, this.ox = t.x, this.oy = t.y + .5, this.t = t.tx * .37 % (Math.PI * 2), this.mode = "patrol";
		let n = e.level?.def?.enemyParams?.[`${t.tx},${t.ty}`] || {};
		this.ax = n.ax ?? 2.2, this.ay = n.ay ?? .4, this.fx = n.fx ?? .9, this.fy = n.fy ?? 2.1, this.canDive = n.dive ?? !0, this.tx = 0, this.ty = 0, this.dvx = 0, this.dvy = 0;
		let r = kf();
		this.mat = Jf(!0);
		let i = new w();
		this.torso = new V(r.body, this.mat), this.abd = new V(r.abd, this.mat), this.abd.position.set(0, .46, -.05), this.torso.add(this.abd);
		let a = new N({
			color: 15400950,
			transparent: !0,
			opacity: .5,
			side: 2,
			depthWrite: !1
		});
		this.wings = [new V(r.wingL, a), new V(r.wingR, a)];
		for (let e of this.wings) e.position.set(0, .64, .06), e.userData.noOutline = !0, this.torso.add(e);
		this.wings[0].position.x = -.08, this.wings[1].position.x = .08, i.add(this.torso), Be(i, 1182212, .016), i.traverse((e) => {
			e.isMesh && !e.userData.isOutline && !e.userData.noOutline && (e.castShadow = !0);
		}), this.body = i, this.obj.add(i), this.shadow.scale.setScalar(.75), this.pose();
	}
	pose() {
		this.x = this.ox + Math.sin(this.t * this.fx) * this.ax, this.y = this.oy + Math.sin(this.t * this.fy) * this.ay;
	}
	think(e) {
		let t = this.game.player, n = bf(this.game), r = n.enemySpeedMul, i = n.enemySightMul, a = n.enemyTelegraphMul;
		switch (this.mode) {
			case "patrol":
				if (this.t += e * r, this.pose(), this.ax > .5 ? this.dir = Math.cos(this.t * this.fx) >= 0 ? 1 : -1 : t && (this.dir = Math.sign(t.x - this.x) || this.dir), this.canDive && this.cool <= 0 && t && !t.dead && t.grounded && this.game.state === "play") {
					let e = t.x - this.x, n = this.y - (t.y + .8);
					Math.abs(e) < 5 * i && n > .3 && n < 5 * i && (this.setMode("lockon"), this.showAlert("lockon"), this.lx = this.x, this.ly = this.y);
				}
				break;
			case "lockon":
				if (this.mt < Af * a && t && (this.tx = t.x, this.ty = t.y + .6), this.dir = Math.sign(this.tx - this.x) || this.dir, this.x = this.lx + Math.sin(this.mt * 90) * .04, this.y = this.ly + Math.min(this.mt, .4) * 1.1, this.mt > jf * a) {
					let e = this.tx - this.x, t = this.ty - this.y, n = Math.hypot(e, t) || 1;
					this.dvx = e / n * 10.5 * r, this.dvy = t / n * 10.5 * r, this.dlen = n + .8, this.setMode("dive");
				}
				break;
			case "dive": {
				this.x += this.dvx * e, this.y += this.dvy * e;
				let t = this.game.map;
				(this.mt * 10.5 * r > this.dlen || this.mt > 1.1 || t.isSolid(Math.floor(this.x), Math.floor(this.y)) || t.isOneWay(Math.floor(this.x), Math.floor(this.y))) && this.setMode("return");
				break;
			}
			case "return": {
				let t = this.ox + Math.sin(this.t * this.fx) * this.ax, n = this.oy + Math.sin(this.t * this.fy) * this.ay, i = t - this.x, a = n - this.y, o = Math.hypot(i, a), s = Math.min(4.2, 1 + this.mt * 6) * r;
				o < s * e + .02 ? (this.x = t, this.y = n, this.setMode("patrol"), this.cool = 1.3) : (this.x += i / o * s * e, this.y += a / o * s * e, this.dir = Math.sign(i) || this.dir);
				break;
			}
			default: this.setMode("patrol");
		}
	}
	anim(e, t) {
		let n = this.mode, r = n === "lockon" ? 110 : 60;
		this.wings[0].rotation.z = Math.sin(e * r) * .7, this.wings[1].rotation.z = -Math.sin(e * r) * .7;
		let i = n === "lockon" ? Math.min(1, this.mt / .3) * 1.1 : n === "dive" ? 1.1 : 0;
		this.abd.rotation.x += (i - this.abd.rotation.x) * Math.min(1, t * 14);
		let a = n === "dive" ? .5 : n === "lockon" ? -.25 : Math.sin(e * 3) * .08;
		this.torso.rotation.x += (a - this.torso.rotation.x) * Math.min(1, t * 10), this.torso.position.y = n === "patrol" ? Math.sin(e * 7) * .03 : 0;
		let o = n === "lockon" ? this.mt < Af * bf(this.game).enemyTelegraphMul ? .12 : Math.sin(this.mt * 44) > 0 ? .95 : .3 : n === "dive" ? .35 : 0;
		this.mat.emissive.setRGB(o, o * .25, 0);
	}
}, Nf = null;
function Pf() {
	if (Nf) return Nf;
	let e = z.stoneTeal, t = z.stoneLight, n = z.stoneDark, r = z.mossJade, i = z.mossLime, a = [
		$(new R(1.1, .72, .86), e, {
			p: [
				0,
				.6,
				-.02
			],
			r: [
				0,
				0,
				.02
			]
		}),
		$(new R(.98, .56, .84), t, {
			p: [
				0,
				1.12,
				.06
			],
			r: [
				0,
				0,
				-.03
			]
		}),
		$(new R(1.12, .17, .34), n, {
			p: [
				0,
				1.3,
				.36
			],
			r: [
				.12,
				0,
				0
			]
		}),
		$(new R(.82, .2, .36), n, { p: [
			0,
			.84,
			.36
		] }),
		$(new R(.1, .22, .1), 14734516, { p: [
			-.3,
			.98,
			.5
		] }),
		$(new R(.1, .22, .1), 14734516, { p: [
			.3,
			.98,
			.5
		] }),
		$(new R(1.02, .1, .86), r, {
			p: [
				0,
				1.44,
				.04
			],
			r: [
				0,
				0,
				-.03
			]
		}),
		$(new O(.2, 7, 5), i, {
			p: [
				-.3,
				1.47,
				.2
			],
			s: [
				1.4,
				.5,
				1.2
			]
		}),
		$(new O(.16, 7, 5), r, {
			p: [
				.34,
				1.46,
				-.15
			],
			s: [
				1.5,
				.55,
				1.3
			]
		}),
		$(new R(.3, .46, .4), n, {
			p: [
				-.62,
				.62,
				.05
			],
			r: [
				0,
				0,
				.12
			]
		}),
		$(new R(.3, .46, .4), n, {
			p: [
				.62,
				.62,
				.05
			],
			r: [
				0,
				0,
				-.12
			]
		}),
		$(new R(.06, .4, .05), n, { p: [
			.12,
			.6,
			.42
		] }),
		$(new R(.06, .4, .05), n, { p: [
			-.12,
			.6,
			.42
		] })
	], o = [
		$(new R(.24, .07, .04), 16777215, {
			p: [
				-.24,
				1.14,
				.49
			],
			r: [
				0,
				0,
				-.18
			]
		}),
		$(new R(.24, .07, .04), 16777215, {
			p: [
				.24,
				1.14,
				.49
			],
			r: [
				0,
				0,
				.18
			]
		}),
		$(new R(.1, .28, .03), 16777215, { p: [
			0,
			.62,
			.435
		] }),
		$(new R(.22, .05, .03), 16777215, { p: [
			0,
			.74,
			.435
		] })
	], s = [
		$(new R(.04, .34, .02), 1314314, {
			p: [
				.18,
				1.12,
				.49
			],
			r: [
				0,
				0,
				.5
			]
		}),
		$(new R(.03, .22, .02), 1314314, {
			p: [
				.3,
				1,
				.49
			],
			r: [
				0,
				0,
				-.4
			]
		}),
		$(new R(.04, .3, .02), 1314314, {
			p: [
				-.32,
				.55,
				.44
			],
			r: [
				0,
				0,
				-.6
			]
		})
	], c = (e) => $(new R(.36, .26, .62), n, { p: [
		e,
		.13,
		.04
	] }), l = [];
	for (let e = 0; e < 3; e++) {
		let t = e / 3 * Math.PI * 2;
		l.push($(new p(.09), 16777215, { p: [
			Math.cos(t) * .5,
			0,
			Math.sin(t) * .5
		] }));
	}
	return Nf = {
		body: Gf(a),
		glow: Gf(o),
		cracks: Gf(s),
		footL: Gf([c(-.32)]),
		footR: Gf([c(.32)]),
		stars: Gf(l)
	}, Nf;
}
var Ff = class extends wf {
	constructor(e, t) {
		super(e, t), this.kind = "guardian", this.w = 1.4, this.h = 1.75, this.hp = 2 + bf(e).enemyHpBonus, this.mode = "dormant", this.dir = -1;
		let n = Pf(), r = Jf(), i = new w();
		this.torso = new V(n.body, r), this.glowMat = new N({ color: 2243123 });
		let a = new V(n.glow, this.glowMat);
		a.userData.noOutline = !0, this.cracks = new V(n.cracks, new N({ color: 1314314 })), this.cracks.visible = !1, this.cracks.userData.noOutline = !0, this.torso.add(a, this.cracks), this.feet = [new V(n.footL, r), new V(n.footR, r)], this.stars = new V(n.stars, new N({ color: z.goldLight ?? 16769658 })), this.stars.visible = !1, this.stars.userData.noOutline = !0, this.stars.position.y = 1.85, i.add(this.torso, ...this.feet, this.stars), Be(i, 791568, .02), i.traverse((e) => {
			e.isMesh && !e.userData.isOutline && !e.userData.noOutline && (e.castShadow = !0);
		}), this.bodyScale = 1.22, i.scale.setScalar(1.22), this.body = i, this.obj.add(i), this.shadow.scale.setScalar(1.7), this.glow = 0;
	}
	get vulnerable() {
		return this.mode === "stun";
	}
	onWall(e) {
		this.mode === "charge" ? (this.vx = 0, this.setMode("stun"), this.game.events.emit(G.SHAKE, { amount: .4 }), this.game.events.emit(G.LAND, {
			x: this.x + e * this.w / 2,
			y: this.y + .6,
			impact: .9
		})) : this.vx = 0;
	}
	inRange(e) {
		return this.sees(e, { dy: 3.2 });
	}
	think(e) {
		let t = this.game.player, n = bf(this.game), r = n.enemySightMul, i = n.enemyTelegraphMul;
		switch (this.mode) {
			case "dormant":
				this.vx = 0, this.inRange(10.5 * r) && (this.setMode("wake"), this.showAlert("wake"), this.game.events.emit(G.SHAKE, { amount: .12 }));
				break;
			case "wake":
				t && (this.dir = Math.sign(t.x - this.x) || this.dir), this.mt > .7 * i && this.setMode("rear");
				break;
			case "alert":
				t && (this.dir = Math.sign(t.x - this.x) || this.dir), this.mt > .45 * i && this.inRange(12 * r) ? this.setMode("rear") : this.mt > 2.5 && !this.inRange(16 * r) && this.setMode("dormant");
				break;
			case "rear":
				this.mt === e && t && (this.dir = Math.sign(t.x - this.x) || this.dir), this.mt > .5 * i && (this.setMode("charge"), this.game.events.emit(G.SHAKE, { amount: .15 }));
				break;
			case "charge":
				if (this.vx = this.dir * Math.min(8.8, 2 + this.mt * 40), this.grounded && !this.groundAhead(this.dir)) {
					this.vx = 0, this.setMode("recover");
					break;
				}
				this.mt > 2.6 && this.setMode("recover");
				break;
			case "recover":
				this.vx *= Math.max(0, 1 - e * 8), this.mt > .9 * i && this.setMode("alert");
				break;
			case "stun":
				this.vx = 0, this.mt > 3 * i && this.setMode("alert");
				break;
			default: this.setMode("dormant");
		}
		this.physics(e);
	}
	turn() {
		this.vx = 0;
	}
	stomped() {
		return this.vulnerable ? (this.hp--, this.cracks.visible = !0, this.hp <= 0 ? (this.defeat("stomp"), "defeat") : (this.mt = Math.min(this.mt, 1.4 * bf(this.game).enemyTelegraphMul), "hit")) : (this.mode === "dormant" && (this.setMode("wake"), this.showAlert("wake")), "armored");
	}
	anim(e, t) {
		let n = this.mode, r = n === "charge", i = 0, a = 0;
		n === "wake" ? a = Math.min(1, this.mt / .5) * .12 + Math.sin(e * 60) * .015 : n === "rear" ? (i = -.32 * Math.min(1, this.mt / .2), a = .1) : r ? (i = .2, a = Math.abs(Math.sin(e * 22)) * .06) : n === "recover" ? i = -.1 * (1 - this.mt / .9) : n === "stun" ? (i = .12, this.body.rotation.z = Math.sin(e * 9) * .06) : (n === "alert" || n === "dormant") && (a = 0), n !== "stun" && (this.body.rotation.z *= .8), this.torso.rotation.x += (i - this.torso.rotation.x) * Math.min(1, t * 18), this.torso.position.y += (a - this.torso.position.y) * Math.min(1, t * 18), this.feet.forEach((t, n) => {
			t.position.z = r ? Math.sin(e * 22 + n * Math.PI) * .22 : 0;
		});
		let o = this.game.level?.def?.biome === "undercroft" ? .15 : 0, s = n === "dormant" ? o : n === "stun" ? Math.sin(e * 24) > 0 ? .35 : .05 : 1;
		this.glow += (s - this.glow) * Math.min(1, t * (n === "wake" ? 5 : 12)), this.glowMat.color.setRGB(.13 + this.glow * .25, .23 + this.glow * .77, .2 + this.glow * .52), this.stars.visible = n === "stun", this.stars.visible && (this.stars.rotation.y = e * 5);
	}
}, If = /* @__PURE__ */ new WeakMap();
function Lf(e) {
	let t = e.map, n = If.get(t);
	return n || (n = Ll(e.level?.def ?? {}, (e, n) => t.isCrumble(e, n), t.w, t.h), If.set(t, n)), n;
}
function Rf(e, t) {
	switch (t.ch) {
		case "A": return new _f(e, t, "up");
		case ">": return new _f(e, t, "right");
		case "V": return new _f(e, t, "down");
		case "D": {
			let n = e.level?.def?.docks?.find((e) => e.x === t.tx && e.deck === t.ty + 1);
			return n ? new qs(e, n) : null;
		}
		case "H": {
			let n = (e.level?.def?.movers || []).find((e) => e.x === t.tx && e.y === t.ty + 1);
			return n ? new mf(e, n) : null;
		}
		case "L": {
			let n = e.level?.def?.lianas?.find((e) => e.x === t.tx && e.y === t.ty);
			return n ? new Nl(e, n) : null;
		}
		case "W": return e.level?.def?.boss ? new bu(e, e.level.def.boss) : null;
		case "Q": return e.level?.def?.chase ? new ad(e, e.level.def.chase) : null;
		case "@": {
			let n = e.level?.def?.seals?.find((e) => e.x === t.tx && e.y === t.ty);
			return n && Ud(e), n ? new Hd(e, n) : null;
		}
		case "*": return new Yd(e, t, e.level?.def?.relic);
		case ":": {
			let n = Lf(e).find((e) => e.x === t.tx && e.y === t.ty);
			return n ? new vu(e, n) : null;
		}
		default: return null;
	}
}
var zf = new xe(), Bf = new s(), Vf = new oe(), Hf = new B(), Uf = new B(), Wf = new F();
function $(e, t, { p: n = [
	0,
	0,
	0
], r = [
	0,
	0,
	0
], s: i = [
	1,
	1,
	1
] } = {}) {
	let a = e.index ? e.toNonIndexed() : e;
	if (a !== e && e.dispose(), a.deleteAttribute("uv"), zf.compose(Hf.set(n[0], n[1], n[2]), Bf.setFromEuler(Vf.set(r[0], r[1], r[2])), Uf.set(i[0], i[1], i[2])), a.applyMatrix4(zf), i[0] * i[1] * i[2] < 0) {
		let e = a.attributes.position, t = a.attributes.normal;
		for (let n = 0; n < e.count; n += 3) for (let r of [e, t]) for (let e = 0; e < 3; e++) {
			let t = r.getComponent(n + 1, e);
			r.setComponent(n + 1, e, r.getComponent(n + 2, e)), r.setComponent(n + 2, e, t);
		}
	}
	let o = a.attributes.position.count, s = new Float32Array(o * 3);
	Wf.set(t);
	for (let e = 0; e < o; e++) s[e * 3] = Wf.r, s[e * 3 + 1] = Wf.g, s[e * 3 + 2] = Wf.b;
	return a.setAttribute("color", new P(s, 3)), a;
}
function Gf(e) {
	let t = je(e, !1);
	for (let t of e) t.dispose();
	return t.computeBoundingSphere(), t;
}
var Kf = null, qf = null;
function Jf(e = !1) {
	return e ? U({
		vertexColors: !0,
		rim: .7,
		spec: .25
	}) : Kf ??= U({
		vertexColors: !0,
		rim: .6,
		spec: .2
	});
}
function Yf() {
	return qf ??= new N({ color: z.glyphGlow });
}
//#endregion
//#region .research/plataformgame/src/fx/juice.js
var Xf = -3.2, Zf = [
	0,
	2,
	4,
	5,
	7,
	9,
	11,
	12
], Qf = [
	z.heroScarf,
	z.gold,
	z.jade,
	z.flowerOrange,
	z.flowerMagenta,
	16774360
], $f = {
	thornback: [
		z.grassTip,
		z.leafTeal,
		z.flowerRed
	],
	stingwing: [
		z.flowerYellow,
		z.goldDark,
		z.uiInk
	],
	guardian: [
		z.stoneLight,
		z.stoneMid,
		z.mossJade
	]
};
function ep(e) {
	let t = e.events, n = e.fx, r = e.audio, i = e.camera, a = e.input, o = () => e.hero, s = () => !!o()?.autoSquash, c = (e) => o()?.kick?.(e), l = (e) => i.shake(e), u = (t) => e.loop?.hitstop?.(t), d = (e, t, n) => {
		try {
			a?.rumble?.(e, t, n);
		} catch {}
	}, f = {
		slowT: 0,
		slowDur: 0,
		fires: [],
		goalT: -1,
		goalX: 0,
		goalTop: 0,
		acc: {
			run: 0,
			skid: 0,
			wall: 0,
			aura: 0,
			fire: 0,
			conf: 0,
			slide: 0,
			climb: 0,
			shed: 0
		},
		prevY: 0,
		prevVy: 0,
		splashCd: 0,
		energy: 0,
		dirT: 0,
		lastPaused: !1,
		lastR: -1,
		perfectT: 0
	}, p = (t) => e.lianas?.find((e) => e.id === t) ?? null;
	function m(t, n) {
		f.slowT = f.slowDur = n, f.slowScale = t, e.loop && (e.loop.timeScale = t);
	}
	t.on(G.JUMP, (t) => {
		let i = e.player;
		if (t.kind !== "liana") {
			if (t.kind === "spring") {
				c(s() ? 2.5 : 5), r?.play("spring", { x: t.x }), n?.jumpDust(t.x, t.y, "spring");
				return;
			}
			if (t.kind === "pop") {
				c(s() ? 2.5 : 5), r?.play("raftPop", { x: t.x }), n?.splash(t.x, t.y - q.fb, .8, .5), n?.ring(t.x, t.y + .05, .4, 2.4, 15400955, .3, .6), l(.06), d(.3, .2, 60);
				return;
			}
			(!s() || t.kind === "wall") && c(3.2), t.kind === "wall" ? (r?.play("wallJump", { x: t.x }), r?.loop("wallSlide", !1), n?.wallKick(t.x, t.y, -(i?.facing || 1)), d(.2, .2, 50)) : (r?.play("jump", {
				x: t.x,
				run: i && Math.abs(i.vx) > K.walkMax + 1
			}), n?.jumpDust(t.x, t.y, t.kind));
		}
	}), t.on(G.LAND, (e) => {
		let t = e.impact || 0;
		s() || c(-2.5 - t * 5), t > .08 ? (n?.landDust(e.x, e.y, t), r?.play("land", {
			x: e.x,
			impact: t,
			gain: .55 + t * .45
		})) : (n?.runPuff(e.x, e.y, 1, .4), n?.runPuff(e.x, e.y, -1, .4), r?.play("step", {
			x: e.x,
			gain: .8
		})), t > .5 && l(.1 + t * .25), t > .8 && d(.5, .3, 90);
	}), t.on(G.SKID, (e) => {
		r?.play("skid", { x: e.x });
		for (let t = 0; t < 3; t++) n?.skidSmoke(e.x, e.y, -e.dir);
	}), t.on(G.STEP, (t) => {
		let i = t.speed ?? K.walkMax, a = i > K.walkMax + .5;
		r?.play("step", {
			x: t.x,
			gain: .45 + Math.min(1, i / K.runMax) * .5
		}), !a && Math.random() < .5 && n?.runPuff(t.x, t.y, Math.sign(e.player?.vx || 1), .35);
	}), t.on(G.WALL_SLIDE, (t) => {
		if (r?.loop("wallSlide", !!t.active, { x: t.x }), t.active) for (let r = 0; r < 3; r++) n?.wallSlide(t.x, t.y + .3 + r * .35, t.dir, e.t);
	}), t.on(G.GROUND_POUND, (e) => {
		if (e.phase === "start") r?.play("gpSpin", { x: e.x }), n?.ring(e.x, e.y + .8, .3, 1.6, 16773584, .22, .45), n?.streaks(e.x, e.y + .8, 6, 16774364, 0, .45, 6), d(.15, .1, 40);
		else if (e.phase === "land") {
			r?.play("gpSlam", { x: e.x }), n?.landDust(e.x, e.y, 1), n?.ground(e.x, e.y + .06, .5, 3.6, 16773584, .4, .35), n?.chips(e.x, e.y + .1, 7, z.stoneLight, 6);
			for (let t = 0; t < 6; t++) n?.skidSmoke(e.x + (t - 2.5) * .25, e.y, t < 3 ? -1 : 1);
			l(.42), u(.06), d(.7, .5, 140);
		} else e.phase === "bounce" && (n?.ring(e.x, e.y + .2, .4, 2.6, z.goldLight, .3, .8), l(.2));
	}), t.on(G.LIANA, (e) => {
		let t = p(e.id), i = !!t?.fray;
		switch (e.phase) {
			case "grab": {
				let t = e.speed01 ?? .5;
				r?.play("lianaGrab", {
					x: e.x,
					speed: t,
					hemp: i
				}), i ? n?.chips(e.hx, e.hy + .2, 2 + Math.round(2 * t), 15786168, 1.2) : n?.leaves(e.hx, e.hy + .3, 2 + Math.round(3 * t), .5), n?.chips(e.hx, e.hy, 3, 10119740, 1.5), c(f.prevVy < 0 ? 2.2 : -1.6), t > .5 && d(.15, .1, 40);
				break;
			}
			case "launch": {
				let a = e.y + 1;
				if (r?.play("lianaLaunch", {
					x: e.x,
					top: e.top,
					speed: e.speed,
					perfect: e.perfect
				}), n?.streaks(e.x, a, 4, 16774364, -(e.d || 1), .5, 8), t && !i) {
					let e = t.len - .8;
					n?.leaves(t.x + Math.sin(t.th) * e, t.y - Math.cos(t.th) * e, 2, .4);
				}
				e.perfect && (n?.ring(e.x, a, .3, 1.8, z.goldLight, .3, .6), n?.sparkle(e.x, a, 6, z.goldLight, .9), f.perfectT = .3), c(2.4), d(.22, .18, 60);
				break;
			}
			case "drop":
				r?.play("lianaDrop", { x: e.x }), i || n?.leaves(e.x, e.y + 1.8, 1, .3);
				break;
			case "fray":
				r?.play("lianaFrayTick", {
					x: e.nx,
					k: e.fray01
				}), n?.chips(e.nx, e.ny, 1, 15786168, 1.2);
				break;
			case "snap":
				r?.play("lianaSnap", { x: e.ax }), n?.chips(e.ax, e.ay - .5, 8, 15259302, 3), n?.streaks(e.ax, e.ay - .5, 5, 15786168, 0, .4, 7), l(.12), u(.04), d(.45, .3, 90);
				break;
			case "bump":
				r?.play("lianaBump", { x: e.x }), n?.chips(e.x, e.y + .8, 2, z.stoneMid, 2);
				break;
			case "creak":
				r?.play("lianaCreak", {
					x: e.x,
					pitch: 1.3 - .08 * (t?.len ?? 4)
				});
				break;
			case "restore": r?.play("lianaRestore", { x: e.x }), n?.chips(e.x, e.y - .3, 3, 15259302, 1.2);
		}
	}), t.on(G.BOSS, (t) => {
		let i = e.boss, a = i?.F ?? t.y, o = z.gold, s = z.stoneLight;
		switch (t.phase) {
			case "seal":
				r?.play("slabShatter", {
					x: t.x,
					pitch: .6
				}), n?.dust(i.cfg.door[0] + 1, a, 8, s, 1.2), d(.3, .3, 120);
				break;
			case "intro":
				r?.play("slabRumble", {
					x: t.x,
					pitch: .7
				});
				break;
			case "lock":
				r?.play("slabGroan", {
					x: t.x,
					pitch: .8
				}), n?.chips(t.x, a + 9, 4, s, .6);
				break;
			case "slam":
				r?.play("crash", {
					x: t.x,
					pitch: .7
				}), r?.play("slabShatter", {
					x: t.x,
					pitch: .75,
					gain: .7
				}), n?.landDust(t.x, a, 1), n?.ring(t.x, a + .05, .6, 3.2, 16773312, .35, .5), n?.chips(t.x, a + .3, 8, s, 3), u(.04), d(.6, .5, 160);
				break;
			case "stell":
				r?.play("slabRumble", { x: t.x }), n?.dust(t.x, a, 6, s, 1.2);
				break;
			case "crash":
				r?.play("crash", {
					x: t.x,
					pitch: .8
				}), n?.chips(t.x, a + 1.2, 8, s, 3), d(.5, .4, 140);
				break;
			case "gtell":
				r?.play("charge", {
					x: t.x,
					pitch: .6
				});
				break;
			case "grip":
				r?.play("slabBack", {
					x: t.x,
					pitch: .7
				});
				break;
			case "ungrip":
				r?.play("slabGroan", { x: t.x });
				break;
			case "vulnerable":
				r?.play("powerupAppear", {
					x: t.x,
					pitch: .8,
					gain: .6
				});
				break;
			case "hit":
				r?.play("stomp", {
					x: t.x,
					pitch: .7
				}), r?.play("idol", {
					x: t.x,
					pitch: .6,
					gain: .8
				}), n?.chips(t.x, t.y, e.R?.tierName === "low" ? 6 : 12, o, 4), n?.ring(t.x, t.y, .4, 2.6, 16774336, .45, .4), l(t.final ? .6 : .35), u(t.final ? .2 : .1), d(.7, .6, 180);
				break;
			case "roar":
			case "scream":
				r?.play("slabRumble", {
					x: t.x,
					pitch: .55
				}), d(.4, .4, 300);
				break;
			case "gust":
				r?.play("rescue", {
					x: t.x,
					pitch: .8
				});
				break;
			case "quake":
				r?.play("slabShatter", {
					x: t.x,
					pitch: .6
				});
				for (let [e, t] of i.cfg.lids) n?.chips((e + t + 1) / 2, a + 3.5, 10, s, 4);
				break;
			case "phase":
				t.n === 3 && r?.setHurry?.(!0);
				break;
			case "defeat":
				r?.music?.(null), n?.chips(t.x, t.y, e.R?.tierName === "low" ? 20 : 40, o, 6), n?.ring(t.x, t.y, .5, 5, 16777215, .6, .7);
				break;
			case "clearReady": r?.setHurry?.(!1), r?.play("blessing", { x: t.x });
		}
	}), t.on(G.SLAB, (t) => {
		let i = e.player, a = e.R?.tierName === "low", o = !!i && Math.abs(t.x - i.x) < 10, s = t.x - t.w / 2, c = ql(Math.round(s), Math.round(t.y - 1));
		switch (t.phase) {
			case "crack": {
				let e = (t.by === "mara" || t.by === "pound") && i ? i.x : t.x;
				r?.play("slabCrack", {
					x: t.x,
					gain: t.by === "link" ? .5 : 1
				}), t.by !== "link" && (n?.dust(e, t.y, 4, Rl.dust, .6), n?.chips(e, t.y - .1, 2, Rl.chip, 1.2)), (t.by === "mara" || t.by === "pound") && d(.1, .08, 40);
				break;
			}
			case "groan":
				r?.play("slabGroan", { x: t.x }), n?.chips(t.x, t.y - 1.05, 3, Rl.grit, .4);
				break;
			case "fall":
				t.wave ? (r?.play("slabRumble", { x: t.x }), r?.play("slabFall", {
					x: t.x,
					gain: .6,
					pitch: .95 + .1 * c
				})) : r?.play("slabFall", { x: t.x });
				for (let e = 0; e < t.w; e++) n?.dust(s + e + .5, t.y - 1, 2, Rl.dust, .8);
				t.rider && d(.2, .15, 60);
				break;
			case "shatter":
				r?.play("slabShatter", {
					x: t.x,
					gain: t.wave && !t.last ? .6 : 1
				}), n?.chips(t.x, t.y, a ? 6 : 6 + 2 * t.w, Rl.chip, 3), n?.ground(t.x, t.y + .05, .4, 1.4 + .4 * t.w, Rl.dust, .4, .2), o && t.drop >= 3 && (!t.wave || t.last) && l(.06);
				break;
			case "splash":
				r?.play("slabSplash", { x: t.x }), n?.splash(t.x, Xf, .6);
				break;
			case "crush":
				r?.play("slabCrush", { x: t.x }), n?.chips(t.x, t.y, 6, Rl.chip, 4), n?.chips(t.x, t.y, 5, ($f[t.enemy] ?? [z.stoneMid])[0], 4), n?.ring(t.x, t.y, .4, 2.2, 16773296, .25, .6), l(.2), u(.05), d(.4, .2, 80);
				break;
			case "reform":
				r?.play("slabReform", { x: t.x }), n?.implode(t.x, t.y - .5, 6, Rl.dust, .6 + .3 * t.w);
				break;
			case "back": r?.play("slabBack", { x: t.x }), n?.sparkle(t.x, t.y - .45, 4, z.goldLight, .4);
		}
	}), t.on(G.RAFT, (t) => {
		let i = e.player, a = !!i && Math.abs(t.x - i.x) < 8, o = t.y - q.fb, s = t.x - t.w / 2, c = t.x + t.w / 2, f = e.R?.tierName === "low";
		switch (t.phase) {
			case "castoff":
				r?.play("raftCastoff", {
					x: t.x,
					gain: t.by === "bump" ? .7 : 1
				}), n?.ring(c, o + .03, .3, 1.6, 14680056, .45, .35), n?.chips(s - .2, t.y + .2, 2, fs.hemp, 1.2);
				break;
			case "board": {
				let e = t.impact || 0;
				r?.play("raftBoard", {
					x: t.x,
					gain: .7 + .6 * e
				}), n?.ground(s, o + .03, .3, 1.2 + 1.2 * e, 14680056, .4, .35), n?.ground(c, o + .03, .3, 1.2 + 1.2 * e, 14680056, .4, .35), e > .3 && n?.splash(t.x, o, .35 + .4 * e);
				break;
			}
			case "dunk":
				r?.play("raftDunk", { x: t.x });
				for (let e = s + .5; e < c; e += 1) n?.splash(e, o, .55, 0);
				l(.1), d(.18, .12, 60);
				break;
			case "bump":
				r?.play("raftBump", { x: t.x }), n?.chips(t.other === "rock" ? c : s, t.y - .2, 2, fs.bark, 1.5);
				break;
			case "tip":
				r?.play("raftTip", { x: t.x });
				for (let e = 0; e < (f ? 3 : 6); e++) n?.streaks(c - .3, o + .2, 1, 15400955, 0, .4, 3 + e);
				break;
			case "fall":
				n?.dust(s, t.y, 3, 15400955, .6);
				break;
			case "plunge":
				r?.play("raftPlunge", {
					x: t.x,
					gain: a ? 1 : .6
				}), n?.splash(t.x, o, 1.6, f ? .6 : 1.5), f || (n?.splash(s + .5, o, .9, .4), n?.splash(c - .5, o, .9, .4)), n?.ring(t.x, o + .05, .6, 4.2, 16777215, .55, .55), n?.dust(t.x, o + .3, f ? 4 : 10, 15400955, 1.6), a && (l(.1), d(.3, .2, 90));
				break;
			case "surface":
				r?.play("raftSurface", { x: t.x }), n?.splash(t.x, o, .7, .3);
				break;
			case "wash":
				r?.play("wash", { x: t.x }), n?.splash(t.x, e.river?.surfaceAt(t.x) ?? t.y, .8, .3), n?.chips(t.x, t.y + .5, 4, ($f[t.enemy] ?? [z.stoneMid])[0], 3), u(.04);
				break;
			case "ashore":
				r?.play("raftSurface", {
					x: t.x,
					gain: .8
				}), n?.splash(t.x, e.river?.surfaceAt(t.x) ?? t.y, 1, .6), n?.ring(t.x, t.y + .3, .4, 2.8, 15400955, .6, .5);
				break;
			case "strand":
				r?.play("raftBump", {
					x: t.x,
					gain: .6
				}), n?.chips(t.x, t.y - .2, f ? 4 : 8, fs.bark, 2), n?.splash(t.x, o, .5);
				break;
			case "restock": n?.ring(t.x, o + .03, .4, 2, 14680056, .5, .3);
		}
	}), t.on(G.ENEMY_ALERT, (e) => {
		r?.play("alert", {
			x: e.x,
			phase: e.phase
		});
		let t = e.phase === "lockon" ? 16738858 : e.phase === "wake" ? z.glyphGlow : 16760896;
		n?.ring(e.x, e.y, .2, 1.3, t, .22, .8), n?.streaks(e.x, e.y, 5, t, 0, .3, 6);
	}), t.on(G.COIN, (e) => {
		r?.play("coin", { x: e.x }), n?.sparkle(e.x, e.y, 6, z.goldLight, .8), n?.flash(e.x, e.y, .9, 16771488, .12), e.fromBlock || n?.coinFly(e.x, e.y);
	}), t.on(G.LIFE, (t) => {
		if (!(t.delta > 0)) return;
		r?.play("oneUp");
		let i = e.player;
		i && (n?.popup(i.x, i.y + 2.2, "1UP", "power"), n?.sparkle(i.x, i.y + 1, 12, z.jade));
	}), t.on(G.GEM, (e) => {
		r?.play("idol", { x: e.x }), n?.flash(e.x, e.y, 3.2, 12582888, .25), n?.ring(e.x, e.y, .5, 5.5, z.glyphGlow, .55, .9), n?.ring(e.x, e.y, .3, 3.2, 16777215, .4, .9), n?.sparkle(e.x, e.y, 24, z.glyphGlow, 1.2), n?.streaks(e.x, e.y, 14, 14221296, 0, .8, 12), n?.leaves(e.x, e.y + 1.5, 6, 2), l(.38), u(.07), m(.3, .6), d(.6, .6, 180);
	}), t.on(G.POWERUP_SPAWN, (e) => {
		r?.play("powerupAppear", { x: e.x }), n?.sparkle(e.x, e.y + .4, 8, z.flowerOrange, .6), n?.ring(e.x, e.y + .4, .3, 1.8, z.goldLight, .3, .8);
	}), t.on(G.POWERUP, (e) => {
		if (e.mercy) {
			r?.play("blessing", { x: e.x }), n?.ring(e.x, e.y + 1, 3.2, .6, z.gold, .6, .9), n?.ring(e.x, e.y + 1, .4, 2.4, z.goldLight, .5, .8), n?.sparkle(e.x, e.y + 1, 18, z.goldLight, .8), n?.popup(e.x, e.y + 2.3, "Sunstone Blessing", "power");
			return;
		}
		r?.play("powerup", { x: e.x }), c(4);
		let t = e.y + .8;
		n?.flash(e.x, t, 3, 16767120, .22), n?.ring(e.x, t, .4, 4.2, z.gold, .45, .9), n?.ring(e.x, t, .2, 2.4, z.flowerOrange, .35, .9), n?.sparkle(e.x, t, 20, z.flowerOrange, 1.1), n?.streaks(e.x, t, 10, 16770720, 0, .7, 11), l(.3), u(.05), d(.5, .5, 140);
	}), t.on(G.BLOCK_HIT, (e) => {
		let t = e.content === "solid" || e.content === "empty";
		r?.play(t ? "bump" : "blockHit", { x: e.x }), n?.chips(e.x, e.y - .05, t ? 3 : 2, z.stoneLight, 1), n?.dust(e.x, e.y - .2, 2), t || (n?.leaves(e.x, e.y + 1.1, 5, 1), n?.ring(e.x, e.y + .5, .4, 1.8, 16773576, .22, .5), u(.03)), l(t ? .16 : .2);
	}), t.on(G.STOMP, (e) => {
		let t = Math.max(1, e.combo || 1);
		r?.play("stomp", {
			x: e.x,
			pitch: 2 ** (Zf[Math.min(7, t - 1)] / 12)
		}), n?.stompBurst(e.x, e.y, t, $f[e.enemy]), e.enemy === "guardian" && n?.chips(e.x, e.y, 6, z.stoneMid, 5), c(2), l(.26 + Math.min(4, t) * .03), u(.05 + Math.min(4, t) * .01), d(.4, .2, 80);
	}), t.on(G.ENEMY_DEFEAT, (e) => {
		e.by !== "stomp" && e.by !== "crush" && (r?.play("kick", { x: e.x }), n?.burst(e.x, e.y, 10, $f[e.enemy]), n?.streaks(e.x, e.y, 6, 16777215, 0, .5, 9), l(.18));
	}), t.on(G.HURT, (e) => {
		r?.play("hurt", { x: e.x }), n?.flash(e.x, e.y + .9, 2.2, 16734778, .18), n?.streaks(e.x, e.y + .9, 10, 16760992, 0, .6, 10), n?.sparkle(e.x, e.y + .9, 8, z.flowerOrange, .8), l(.4), u(.12), d(.8, .5, 200);
	}), t.on(G.DIE, (t) => {
		if (r?.stopLoops?.(), r?.play("die", { x: t.x }), r?.music?.("die"), r?.setEnergy?.(0), t.cause === "water") {
			let i = e.river?.surfaceAt(t.x) ?? t.y;
			n?.splash(t.x, i, 1.3, 1), r?.play("splash", { x: t.x }), l(.3);
		} else t.cause === "pit" ? l(.3) : (n?.flash(t.x, t.y + .9, 2.6, 16736320, .2), n?.streaks(t.x, t.y + .9, 12, 16765104, 0, .7, 11), l(.5), u(.1));
		d(.9, .6, 260);
	}), t.on(G.DOOM, (e) => {
		n?.mistSwallow(e.x, e.y, e.vx, e.vy), d(.3, .2, 120);
	}), t.on(G.RESPAWN, (e) => {
		r?.play("respawn", { x: e.x }), r?.setHurry?.(!1), n?.ring(e.x, e.y + .9, 2.6, .3, z.glyphGlow, .4, .9), n?.sparkle(e.x, e.y + .9, 10, z.glyphGlow, .7), f.prevY = e.y;
	}), t.on(G.SHAKE, (e) => {
		let t = e.amount ?? .2;
		t >= .3 ? (r?.play("crash", { x: e.x }), d(.6, .3, 120)) : t >= .12 && r?.play("charge", { x: e.x });
	}), t.on(G.CHECKPOINT, (e) => {
		if (e.silent) {
			r?.play("waystone", { x: e.x }), n?.ring(e.x, e.y + .1, .3, 2.2, z.glyphGlow, .5, .7), n?.sparkle(e.x, e.y + .6, 8, z.glyphGlow, .5);
			return;
		}
		r?.play("checkpoint", { x: e.x });
		let t = e.y + 2.45;
		for (let r = 0; r < 10; r++) n?.flame(e.x, t, .7);
		n?.ring(e.x, t, .3, 3, z.flowerOrange, .4, .9), n?.sparkle(e.x, t, 14, z.glyphGlow, .9), n?.flash(e.x, t, 2.2, 16760944, .2), f.fires.push({
			x: e.x,
			y: t,
			acc: 0
		});
	}), t.on(G.SPRING, (e) => {
		n?.ground(e.x, e.y + .3, .4, 2.2, 16773328, .3, .3);
	}), t.on(G.GOAL, (e) => {
		r?.stopLoops?.(), r?.play("goalGrab", {
			x: e.x,
			height: e.height01
		}), r?.music?.("clear"), r?.setEnergy?.(0);
		let t = (e.goalY ?? e.y) + 9.1;
		n?.flash(e.x, t, 4, 16773296, .3), n?.ring(e.x, t, .6, 6, z.gold, .6, .9), n?.sparkle(e.x, t, 30, z.gold, 1.3);
		let i = e.y + 1.2;
		n?.flash(e.x, i, 2.6, 16773296, .2), n?.ring(e.x, i, .4, 4.5, z.gold, .5, .9), n?.confetti(e.x, i, 44, 1.3), n?.leaves(e.x, i + 1, 12, 3), n?.sparkle(e.x, i, 14, z.goldLight, 1), f.goalT = 0, f.goalX = e.x, f.goalTop = t, l(.45), u(.06), d(.6, .6, 220);
	}), t.on(G.TIME_WARN, () => {
		r?.play("timeWarn"), r?.setHurry?.(!0);
	}), t.on(G.RESCUE, (e) => {
		e.phase === "start" ? (r?.play("rescue", { x: e.fromX }), n?.leaves(e.fromX, Math.max(e.fromY, Xf) + .5, 10, 1.5), n?.ring(e.fromX, Math.max(e.fromY, Xf) + .8, .4, 2.6, z.glyphGlow, .4, .7), f.rescueAcc = 0) : (r?.play("rescueLand", { x: e.x }), n?.landDust(e.x, e.y, .35), n?.ring(e.x, e.y + .9, 1.4, .2, z.glyphGlow, .35, .8), n?.sparkle(e.x, e.y + .9, 10, z.glyphGlow, .6));
	}), t.on(G.HEARTS, (t) => {
		if (!(t.delta > 0)) return;
		r?.play("heart");
		let i = e.player;
		i && (n?.sparkle(i.x, i.y + 1.2, 10, z.flowerRed, .7), n?.popup(i.x, i.y + 2.2, "+♥", "power"));
	}), t.on(G.LEVEL_START, () => {
		r?.stopLoops?.(), r?.setHurry?.(!1), r?.setEnergy?.(0);
		let t = e.level?.def?.waterfalls;
		r?.ambience?.({ waterfalls: t ? t.map((e) => e.x) : [] }), f.fires.length = 0, f.goalT = -1, f.prevY = e.player?.y ?? 0, f.energy = 0;
	});
	let h = f.acc;
	n?.onStep?.push((t) => {
		let a = e.player;
		if (!a) return;
		let o = e.state === "play";
		if (o && !a.dead) {
			let r = Math.abs(a.vx), i = Math.sign(a.vx) || a.facing || 1;
			if (a.grounded && r > K.walkMax + .5) {
				h.run += t;
				let e = Math.min(1, (r - K.walkMax) / (K.runMax - K.walkMax));
				for (; h.run > .075;) h.run -= .075, n.runPuff(a.x, a.y, i, .5 + e * .6);
			} else h.run = 0;
			if (a.skid && a.grounded) for (h.skid += t; h.skid > .028;) h.skid -= .028, n.skidSmoke(a.x, a.y, i);
			else h.skid = 0;
			if (a.wall && a.vy < 0 && !a.grounded) for (h.wall += t; h.wall > .035;) h.wall -= .035, n.wallSlide(a.x, a.y, a.wall, e.t);
			else h.wall = 0;
			if (a.power > 0) for (h.aura += t; h.aura > .07;) h.aura -= .07, n.ember(a.x + (Math.random() - .5) * .8, a.y + .2 + Math.random() * 1.4, Math.random() < .3 ? z.flowerOrange : z.goldLight);
			f.perfectT > 0 && (f.perfectT -= t, Math.random() < .5 && n.streaks(a.x, a.y + 1.35, 1, 16773320, -(Math.sign(a.vx) || 1), .45, 3));
		}
		let s = o && !a.dead ? a.liana : null;
		if (r?.loop("lianaSwing", !!s, { x: a.x }), r?.loop("lianaSlide", !!s?.slide, { x: a.x }), s) {
			let e = s.e, i = e.x + s.r * Math.sin(s.th), a = e.y - s.r * Math.cos(s.th), o = Math.abs(s.w * (s.r + W.comOff));
			if (s.slide) for (h.slide += t; h.slide > .06;) h.slide -= .06, n.chips(i, a, 1, e.fray ? 15786168 : 10119740, .8);
			else h.slide = 0;
			if ((s.climb || s.slide) && f.lastR >= 0) for (h.climb += Math.abs(s.r - f.lastR); h.climb >= .5;) h.climb -= .5, r?.play("lianaClimb", { x: i });
			if (o > 11 && !e.fray) for (h.shed += t; h.shed > .3;) h.shed -= .3, n.leaves(i, a + .4, 1, .3);
			else h.shed = 0;
			f.lastR = s.r;
		} else f.lastR = -1, h.climb = 0;
		if (f.prevVy = a.vy, a.doomT >= 0 && e.state === "play") for (f.doomAcc = (f.doomAcc || 0) + t; f.doomAcc > .02;) f.doomAcc -= .02, n.mistPuff(a.x, a.y, a.vx, a.vy, Math.min(1, a.doomT / Ur.fade));
		else f.doomAcc = 0;
		if (e.state === "rescue") for (f.rescueAcc = (f.rescueAcc || 0) + t; f.rescueAcc > .05;) f.rescueAcc -= .05, n.ring(a.x, a.y + .9, 1.5, 1.7, z.glyphGlow, .12, .35), Math.random() < .5 && n.leaves(a.x + (Math.random() - .5) * 1.6, a.y + .4 + Math.random() * 1.2, 1, .4), n.ember(a.x + (Math.random() - .5) * 1.4, a.y + Math.random() * 1.8, z.glyphGlow);
		f.splashCd -= t, f.prevY >= Xf && a.y < Xf && f.splashCd <= 0 && (o || e.state === "dead") && (f.splashCd = .6, n.splash(a.x, Xf, 1.2, 1), r?.play("splash", { x: a.x }), l(.25)), f.prevY = a.y;
		let c = i.focus.x;
		for (let e = 0; e < f.fires.length; e++) {
			let r = f.fires[e];
			if (!(Math.abs(r.x - c) > 22)) for (r.acc += t; r.acc > .05;) r.acc -= .05, n.flame(r.x, r.y, .62), Math.random() < .25 && n.ember(r.x, r.y + .3, z.flowerOrange);
		}
		if (f.goalT >= 0 && (f.goalT += t, f.goalT < 2.6)) for (h.conf += t; h.conf > .04;) {
			h.conf -= .04;
			let e = n.emit(6, i.focus.x + (Math.random() - .5) * 20, i.focus.y + 6.5, .3 + Math.random(), (Math.random() - .5) * 2, -1 - Math.random() * 2, 2.6, .22, .18, Qf[Math.random() * Qf.length | 0]);
			e >= 0 && (n.grav[e] = 2.5, n.drag[e] = 1.2, n.flut[e] = 1.5 + Math.random(), n.vr[e] = (Math.random() - .5) * 12, n.aspect[e] = .6), Math.random() < .3 && n.leaves(i.focus.x + (Math.random() - .5) * 20, i.focus.y + 6, 1, .5);
		}
	}), n?.onFrame?.push((t) => {
		if (r?.setListener?.(i.focus.x), f.slowT > 0 && e.loop) {
			f.slowT -= t;
			let n = Math.max(0, f.slowT / f.slowDur);
			e.loop.timeScale = f.slowT > 0 ? 1 - (1 - f.slowScale) * Math.min(1, n * 1.6) : 1;
		}
		let n = e.player?.liana;
		if (n && e.state === "play") {
			let t = Math.min(1, Math.abs(n.w * (n.r + W.comOff)) / 14);
			r?.loopSet?.("lianaSwing", {
				gain: .11 * t * t,
				freq: 380 + 1400 * t,
				x: e.player.x
			});
		}
		let a = !!e.loop?.paused;
		if (a !== f.lastPaused && (f.lastPaused = a, r?.setPaused?.(a)), f.dirT += t, f.dirT > .2 && e.state === "play" && e.loop) {
			let t = e.player;
			if (f.dirT = 0, !t) return;
			let n = Math.min(1, Math.abs(t.vx) / K.runMax), i = 0;
			for (let n of e.entities) {
				if (!n.isEnemy || n.dead || n.deadT >= 0) continue;
				let e = Math.abs(n.x - t.x), r = Math.abs(n.y - t.y);
				e < 10 && r < 7 && (i = Math.max(i, 1 - e / 10));
			}
			let a = Math.min(1, .12 + Math.min(1, n * 1.8) * .3 + (n > .75 ? .3 : 0) + (t.grounded ? 0 : .05) + i * .55), o = e.boss;
			o && (a = o.energy ?? .1), f.energy += (a - f.energy) * (a > f.energy ? .5 : .06), r?.setEnergy?.(f.energy);
		}
	});
}
//#endregion
//#region .research/plataformgame/src/game/difficulty.js
var tp = Object.freeze([
	1,
	.9,
	.8,
	.7,
	.6
]), np = Object.freeze({
	explorer: Object.freeze({
		id: "explorer",
		label: "Explorer",
		tagline: "Wander the ruins at your own pace.",
		blurb: "Three hearts, a helping breeze when you fall, no timer and endless tries.",
		maxHearts: 3,
		heartRegenDelay: 10,
		oneHit: !1,
		hurtInvulnMul: 1.25,
		pitRescue: !0,
		pitRescueHeartCost: 0,
		rescueDuration: 1,
		rescueInvuln: 1.5,
		lives: 5,
		infiniteLives: !0,
		timer: !1,
		timeLimitMul: 1,
		enemySpeedMul: .8,
		enemySightMul: .8,
		enemyTelegraphMul: 1.35,
		enemyHpBonus: 0,
		coyoteMul: 1.5,
		bufferMul: 1.4,
		lianaGrabMul: 1.25,
		frayMul: 1.35,
		crumbleMul: 1.35,
		checkpoints: "extra",
		extraHazards: !1,
		scoreMul: 1,
		helpOffers: !0,
		helpOfferAfterDeaths: 3,
		helpOfferRepeatAfter: 4,
		helpOfferMaxPerSection: 2,
		skipSectionAfterDeaths: 6,
		mercyPowerAfterDeaths: 2,
		guideTrail: !1,
		gameSpeed: 1,
		invincible: !1
	}),
	adventurer: Object.freeze({
		id: "adventurer",
		label: "Adventurer",
		tagline: "The ruins as they were meant to be crossed.",
		blurb: "Classic rules: the Sunstone protects you once, the sun sets on a timer, checkpoints hold your place.",
		maxHearts: 1,
		heartRegenDelay: null,
		oneHit: !1,
		hurtInvulnMul: 1,
		pitRescue: !1,
		pitRescueHeartCost: 0,
		rescueDuration: 1,
		rescueInvuln: 1.5,
		lives: 5,
		infiniteLives: !1,
		timer: !0,
		timeLimitMul: 1,
		enemySpeedMul: 1,
		enemySightMul: 1,
		enemyTelegraphMul: 1,
		enemyHpBonus: 0,
		coyoteMul: 1,
		bufferMul: 1,
		lianaGrabMul: 1,
		frayMul: 1,
		crumbleMul: 1,
		checkpoints: "all",
		extraHazards: !1,
		scoreMul: 1,
		helpOffers: !0,
		helpOfferAfterDeaths: 5,
		helpOfferRepeatAfter: 5,
		helpOfferMaxPerSection: 2,
		skipSectionAfterDeaths: 10,
		mercyPowerAfterDeaths: 4,
		guideTrail: !1,
		gameSpeed: 1,
		invincible: !1
	}),
	veteran: Object.freeze({
		id: "veteran",
		label: "Veteran",
		tagline: "For hands that already know the canopy.",
		blurb: "One touch ends the run, the beasts are quicker, the sun sets sooner and no totem saves you. Scores ×1.5.",
		maxHearts: 1,
		heartRegenDelay: null,
		oneHit: !0,
		hurtInvulnMul: 1,
		pitRescue: !1,
		pitRescueHeartCost: 0,
		rescueDuration: 1,
		rescueInvuln: 1.5,
		lives: 2,
		infiniteLives: !1,
		timer: !0,
		timeLimitMul: .5,
		enemySpeedMul: 1.2,
		enemySightMul: 1.25,
		enemyTelegraphMul: .8,
		enemyHpBonus: 1,
		coyoteMul: 1,
		bufferMul: 1,
		lianaGrabMul: 1,
		frayMul: 1,
		crumbleMul: 1,
		checkpoints: "none",
		extraHazards: !0,
		scoreMul: 1.5,
		helpOffers: !1,
		helpOfferAfterDeaths: null,
		helpOfferRepeatAfter: null,
		helpOfferMaxPerSection: 0,
		skipSectionAfterDeaths: null,
		mercyPowerAfterDeaths: null,
		guideTrail: !1,
		gameSpeed: 1,
		invincible: !1
	})
});
Object.freeze(Object.keys(np));
var rp = Object.freeze({
	gameSpeed: null,
	extraHearts: 0,
	pitRescue: null,
	invincible: !1,
	infiniteTime: !1,
	infiniteLives: null,
	guideTrail: null,
	skipSectionAfterDeaths: null,
	helpOffers: null
});
Object.freeze([
	{
		key: "gameSpeed",
		label: "Game Speed",
		values: tp,
		format: (e) => `${Math.round(e * 100)}%`,
		desc: "Slows everything down, including you. The timer runs in game time."
	},
	{
		key: "extraHearts",
		label: "Extra Hearts",
		values: [
			0,
			1,
			2,
			3
		],
		format: (e) => e ? `+${e}` : "Off",
		desc: "Take more hits before losing a life."
	},
	{
		key: "pitRescue",
		label: "Helping Breeze",
		values: [!1, !0],
		format: ip,
		desc: "Falling into a pit carries you back to solid ground."
	},
	{
		key: "invincible",
		label: "Invincibility",
		values: [!1, !0],
		format: ip,
		desc: "Nothing can hurt you. Pits carry you back."
	},
	{
		key: "infiniteTime",
		label: "No Timer",
		values: [!1, !0],
		format: ip,
		desc: "The sun never sets."
	},
	{
		key: "infiniteLives",
		label: "Endless Tries",
		values: [!1, !0],
		format: ip,
		desc: "No Game Over."
	},
	{
		key: "guideTrail",
		label: "Firefly Guide",
		values: [!1, !0],
		format: ip,
		desc: "Fireflies drift along the way forward."
	},
	{
		key: "skipSectionAfterDeaths",
		label: "Skip Ahead",
		values: [
			0,
			3,
			6,
			10
		],
		format: (e) => e ? `after ${e} tries` : "Off",
		desc: "Offer to move on after several tries in the same part of a ruin."
	},
	{
		key: "helpOffers",
		label: "Offer Help",
		values: [!1, !0],
		format: ip,
		desc: "Ask if you would like help after several tries."
	}
]);
function ip(e) {
	return e ? "On" : "Off";
}
var ap = (e, t, n) => Math.max(t, Math.min(n, Math.round(e)));
function op(e) {
	let t = Number(e);
	if (!Number.isFinite(t)) return 1;
	let n = tp[0];
	for (let e of tp) Math.abs(e - t) < Math.abs(n - t) && (n = e);
	return n;
}
function sp(e) {
	let t = { ...rp };
	if (!e || typeof e != "object") return Object.freeze(t);
	let n = (e) => typeof e == "boolean" ? e : null;
	e.gameSpeed != null && (t.gameSpeed = op(e.gameSpeed)), Number.isFinite(e.extraHearts) && (t.extraHearts = ap(e.extraHearts, 0, 3));
	for (let r of [
		"pitRescue",
		"infiniteLives",
		"guideTrail",
		"helpOffers"
	]) n(e[r]) !== null && (t[r] = e[r]);
	for (let n of ["invincible", "infiniteTime"]) typeof e[n] == "boolean" && (t[n] = e[n]);
	return e.skipSectionAfterDeaths === 0 ? t.skipSectionAfterDeaths = 0 : Number.isFinite(e.skipSectionAfterDeaths) && (t.skipSectionAfterDeaths = ap(e.skipSectionAfterDeaths, 1, 99)), Object.freeze(t);
}
function cp(e, t = {}, n = {}) {
	let r = np[e] || np.adventurer, i = sp(t), a = Number.isFinite(n.levelTime) ? n.levelTime : 300, o = !!i.invincible, s = ap(r.maxHearts + i.extraHearts, 1, 6), c = r.timer && !i.infiniteTime, l = o || (i.pitRescue ?? r.pitRescue), u = i.helpOffers ?? r.helpOffers, d = np.adventurer, f = i.skipSectionAfterDeaths === null ? r.skipSectionAfterDeaths : i.skipSectionAfterDeaths || null, p = {
		preset: r.id,
		label: r.label,
		gameSpeed: i.gameSpeed ?? r.gameSpeed,
		timer: c,
		timeLimit: c ? Math.round(a * r.timeLimitMul) : null,
		maxHearts: s,
		heartsMode: s > 1,
		heartRegenDelay: s > 1 ? r.heartRegenDelay ?? null : null,
		oneHit: r.oneHit && s === 1,
		invincible: o,
		hurtInvulnMul: r.hurtInvulnMul,
		pitRescue: l,
		pitRescueY: -2,
		pitRescueHeartCost: o ? 0 : r.pitRescueHeartCost,
		rescueDuration: r.rescueDuration,
		rescueInvuln: r.rescueInvuln,
		lives: r.lives,
		infiniteLives: i.infiniteLives ?? r.infiniteLives,
		enemySpeedMul: r.enemySpeedMul,
		enemySightMul: r.enemySightMul,
		enemyTelegraphMul: r.enemyTelegraphMul,
		enemyHpBonus: r.enemyHpBonus,
		coyoteMul: Math.max(1, r.coyoteMul),
		bufferMul: Math.max(1, r.bufferMul),
		lianaGrabMul: Math.max(1, r.lianaGrabMul),
		frayMul: Math.max(1, r.frayMul),
		crumbleMul: Math.max(1, r.crumbleMul),
		checkpoints: r.checkpoints,
		extraHazards: r.extraHazards,
		scoreMul: r.scoreMul,
		helpOffers: u,
		helpOfferAfterDeaths: u ? r.helpOfferAfterDeaths ?? d.helpOfferAfterDeaths : null,
		helpOfferRepeatAfter: u ? r.helpOfferRepeatAfter ?? d.helpOfferRepeatAfter : null,
		helpOfferMaxPerSection: u ? r.helpOfferMaxPerSection || d.helpOfferMaxPerSection : 0,
		skipSectionAfterDeaths: f,
		mercyPowerAfterDeaths: r.mercyPowerAfterDeaths,
		guideTrail: i.guideTrail ?? r.guideTrail,
		assistsChanged: Object.keys(rp).some((e) => i[e] !== rp[e])
	};
	return Object.freeze(p);
}
var lp = Object.freeze([
	Object.freeze({
		id: "ki",
		label: "KI",
		x0: 0,
		x1: 50,
		respawn: Object.freeze({
			x: 3.5,
			y: 3
		})
	}),
	Object.freeze({
		id: "sho",
		label: "SHŌ",
		x0: 50,
		x1: 104,
		respawn: Object.freeze({
			x: 47.5,
			y: 3
		})
	}),
	Object.freeze({
		id: "ten",
		label: "TEN",
		x0: 104,
		x1: 152,
		respawn: Object.freeze({
			x: 105.5,
			y: 3
		})
	}),
	Object.freeze({
		id: "ketsu",
		label: "KETSU",
		x0: 152,
		x1: 198,
		respawn: Object.freeze({
			x: 150.5,
			y: 3
		})
	})
]);
function up(e, t = lp) {
	for (let n = 0; n < t.length; n++) if (e < t[n].x1) return n;
	return t.length - 1;
}
function dp(e, t) {
	if (!e.helpOffers || t.declinedForever || t.offersMade >= e.helpOfferMaxPerSection) return null;
	let n = e.helpOfferAfterDeaths;
	if (!n || !(t.offersMade === 0 ? t.deaths >= n : t.deaths - t.lastOfferDeaths >= e.helpOfferRepeatAfter)) return null;
	let r = ["keep"];
	return !e.guideTrail && t.hasGuide && r.push("guide"), !e.heartsMode && !e.invincible && r.push("hearts"), e.gameSpeed > .8 && r.push("slow"), e.skipSectionAfterDeaths && t.deaths >= e.skipSectionAfterDeaths && !t.isLastSection && r.push("skip"), r.length === 1 ? null : {
		options: r,
		defaultOption: "keep"
	};
}
Object.freeze({
	title: "The ruins are testing you.",
	body: "Every explorer needs a hand sometimes. Want some help with this part? You can change this any time in Pause → Assist.",
	keep: "Keep exploring",
	guide: "Show me the way (fireflies)",
	hearts: "Give me a few more hearts",
	slow: "Slow things down a little (80%)",
	skip: "Carry me to the next part",
	never: "Don't ask again"
});
function fp(e, t, n, r = .31) {
	let i = Math.floor(n - .01), a = Math.floor(n + .01), o = (t) => e.isSolid(t, i) && !e.isCrumble?.(t, i) || e.isOneWay(t, i);
	if (!o(Math.floor(t - r)) || !o(Math.floor(t + r))) return !1;
	let s = Math.floor(t);
	for (let t = 0; t < 2; t++) {
		if (e.isSolid(s, a + t)) return !1;
		for (let n = -1; n <= 1; n++) if (e.isHazard(s + n, a + t) || e.isHazard(s + n, i)) return !1;
	}
	return !0;
}
function pp(e, t = []) {
	let n = e.length, r = e.map((e) => e.split(""));
	for (let [e, i, a] of t) {
		let t = n - 1 - i;
		t < 0 || t >= n || e < 0 || e >= r[t].length || (r[t][e] === "." || r[t][e] === " ") && (r[t][e] = a);
	}
	return r.map((e) => e.join(""));
}
var mp = Object.freeze([
	[
		30,
		4,
		"w"
	],
	[
		84,
		3,
		"x"
	],
	[
		112,
		3,
		"x"
	],
	[
		129,
		3,
		"x"
	]
]);
function hp(e, t) {
	let n = e.mercyPowerAfterDeaths;
	return !!n && t >= n;
}
function gp(e, t) {
	return Math.round(t * e.scoreMul / 10) * 10;
}
Object.freeze({
	novice: Object.freeze({
		reactionMs: 320,
		jitterMs: 90,
		jumpHoldErr: .25,
		lookaheadTiles: 3,
		runShare: .2,
		wallKickSuccess: .6,
		lateEdgeJumpProb: .12,
		seeksIdols: "none"
	}),
	average: Object.freeze({
		reactionMs: 220,
		jitterMs: 45,
		jumpHoldErr: .12,
		lookaheadTiles: 5,
		runShare: .6,
		wallKickSuccess: .85,
		lateEdgeJumpProb: .05,
		seeksIdols: "visible"
	}),
	expert: Object.freeze({
		reactionMs: 150,
		jitterMs: 15,
		jumpHoldErr: .04,
		lookaheadTiles: 8,
		runShare: .95,
		wallKickSuccess: .98,
		lateEdgeJumpProb: .01,
		seeksIdols: "all"
	})
}), Object.freeze({
	runs: 50,
	simCapSec: 600,
	matrix: Object.freeze({
		"novice/explorer": {
			completion: [.95, null],
			deathsMedian: [null, 3],
			rescuesMedian: [null, 6],
			clearTimeMedianSec: [null, 300],
			idolsMedian: [1, null]
		},
		"novice/adventurer": {
			completion: [.6, null],
			deathsMedian: [null, 4]
		},
		"average/explorer": {
			completion: [.99, null],
			deathsMedian: [null, 1]
		},
		"average/adventurer": {
			completion: [.9, null],
			deathsMedian: [0, 2],
			deathsP90: [null, 4],
			hurtsMedian: [1, null],
			clearTimeMedianSec: [null, 200],
			idolsMedian: [1, 2]
		},
		"average/veteran": { completion: [.3, .7] },
		"expert/adventurer": {
			completion: [.99, null],
			deathsMedian: [0, 0],
			idolsAllShare: [.8, null],
			clearTimeMedianSec: [null, 120]
		},
		"expert/veteran": {
			completion: [.7, null],
			deathsMedian: [null, 1],
			idolsAllShare: [.5, null],
			idolsReachable: 3,
			timeMarginSec: [45, null]
		}
	}),
	sections: Object.freeze({
		ki: {
			firstPass: [.97, null],
			diShare: [null, .1]
		},
		sho: {
			firstPass: [.85, .97],
			diShare: [.15, .35]
		},
		ten: {
			firstPass: [.65, .88],
			diShare: [.4, .65]
		},
		ketsu: {
			firstPass: [.92, null],
			diShare: [null, .15]
		}
	}),
	curveRules: Object.freeze([
		"DI.ki < DI.sho",
		"DI.sho < DI.ten",
		"DI.ketsu <= DI.sho"
	])
}), Object.freeze({
	runs: 50,
	simCapSec: 600,
	matrix: Object.freeze({
		"novice/explorer": {
			completion: [.95, null],
			deathsMedian: [null, 3],
			rescuesMedian: [null, 8]
		},
		"average/adventurer": {
			completion: [.85, null],
			deathsMedian: [1, 2],
			deathsP90: [null, 5],
			clearTimeMedianSec: [null, 200],
			idolsMedian: [1, null]
		},
		"average/veteran": { completion: [.3, .7] },
		"expert/adventurer": {
			completion: [.99, null],
			deathsMedian: [0, 0],
			idolsAllShare: [.7, null]
		},
		"expert/veteran": {
			completion: [.7, null],
			idolsReachable: 3,
			timeMarginSec: [45, null]
		}
	}),
	sections: Object.freeze({
		ki: {
			firstPass: [.98, null],
			diShare: [null, .08]
		},
		sho: {
			firstPass: [.85, .95],
			diShare: [.2, .35]
		},
		ten: {
			firstPass: [.6, .85],
			diShare: [.45, .65]
		},
		ketsu: {
			firstPass: [.92, null],
			diShare: [null, .12]
		}
	}),
	curveRules: Object.freeze([
		"DI.ki < DI.sho",
		"DI.sho < DI.ten",
		"DI.ketsu <= DI.sho"
	])
});
//#endregion
//#region .research/plataformgame/src/game/game.js
var _p = 1 / 120, vp = Object.freeze({
	axisX: () => 0,
	held: () => !1,
	pressed: () => !1
}), yp = Object.freeze({
	preset: "adventurer",
	assists: Object.freeze({})
}), bp = /* #__PURE__ */ Object.assign({
	"../actors/heroRig.js": () => import("./chunks/heroRig.js"),
	"../art/assets.js": () => import("./chunks/assets.js")
});
async function xp(e) {
	let t = bp[e];
	return t ? t() : null;
}
var Sp = class {
	constructor() {
		this.root = new w(), this.swingG = new w(), this.swingOff = new w(), this.swingG.position.y = W.handY, this.swingOff.position.y = -W.handY, this.root.add(this.swingG), this.swingG.add(this.swingOff), this.squash = new w(), this.swingOff.add(this.squash);
		let e = new V(new ie(.3, .8, 6, 12), U({
			color: z.heroJacket,
			rim: .8
		}));
		e.position.y = .75;
		let t = new V(new ie(.26, .4, 4, 10), U({ color: z.heroPants }));
		t.position.y = .35;
		let n = new V(new O(.25, 16, 12), U({ color: z.heroSkin }));
		n.position.y = 1.42;
		let r = new V(new ae(.22, .07, 8, 20), U({ color: z.heroScarf }));
		r.rotation.x = Math.PI / 2, r.position.y = 1.2, this.squash.add(e, t, n, r), Be(this.root, z.uiInk, .02), this.sq = 1, this.sqv = 0, this.facing = 1, this.yaw = 1;
	}
	setFacing(e) {
		this.facing = e;
	}
	kick(e) {
		this.sqv += e;
	}
	update(e, t) {
		this.sqv += ((1 - this.sq) * 380 - this.sqv * 18) * e, this.sq += this.sqv * e;
		let n = I.clamp(this.sq, .6, 1.4);
		this.squash.scale.set(1 / Math.sqrt(n), n, 1 / Math.sqrt(n)), this.yaw += (this.facing * 1.1 - this.yaw) * Math.min(1, e * 14), this.swingOff.rotation.y = this.yaw, this.swingG.rotation.z = t.swingTh ?? 0;
	}
}, Cp = class {
	constructor({ renderer: e, R: t, input: n, audio: r, fx: i, hud: a, assets: o, difficulty: s }) {
		this.renderer = e, this.R = t, this.input = n, this.audio = r, this.fx = i, this.hud = a, this.assetsMod = o, this.diffCfg = s ?? yp, this.diff = cp(this.diffCfg.preset, this.diffCfg.assists), this.events = new nt(), this.scene = new T(), this.camera = new ds(innerWidth / innerHeight), this.entities = [], this.t = 0, this.state = "play", this.cutscene = !1, this.skipPressed = !1, this.stats = {
			coins: 0,
			idols: 0,
			score: 0,
			lives: 5,
			time: 300,
			hearts: 1,
			maxHearts: 1,
			rescues: 0,
			elapsed: 0
		};
	}
	async load(e, t) {
		this.diff = cp(this.diffCfg.preset, this.diffCfg.assists, { levelTime: e.time });
		let n = this.diff.extraHazards ? e.veteran ?? (e.id === "1-1" ? mp : null) : null;
		n?.length && (e = {
			...e,
			map: pp(e.map, n)
		}), t ? Object.assign(this.stats, {
			lives: t.lives,
			score: t.score,
			coins: t.coins
		}) : this.stats.lives = this.diff.lives, this.level = Oe(e), this.map = this.level.map, this.stats.time = this.diff.timeLimit ?? 0, this.stats.hearts = this.stats.maxHearts = this.diff.maxHearts, this.stats.rescues = 0, this.stats.elapsed = 0, this.stats.idols = 0, this.idolsGot = [
			!1,
			!1,
			!1
		];
		let r = await xp("../art/assets.js");
		if (r) try {
			await r.loadAssets(), this.assets = {
				has: (e) => r.ASSET_NAMES.includes(e),
				clone: (e) => r.cloneAsset(e)
			};
		} catch (e) {
			console.warn(e);
		}
		let i = await Xo(this, this.level, { tier: this.R.tierName });
		if (this.updaters = i.updaters, this.river = e.river?.length ? new Jr(e.river) : null, this.rafts = [], this.river) {
			try {
				this.scene.add($s(this).group);
			} catch (e) {
				console.warn("[river]", e);
			}
			try {
				this.audio?.ambience?.({ waterfalls: this.river.lips.map((e) => e.x) });
			} catch {}
		}
		let a = this.level.start;
		this.checkpoint = {
			x: a.x,
			y: a.y
		}, this.sections = e.sections ?? (e.id === "1-1" ? lp : [{
			id: "all",
			label: "",
			x0: 0,
			x1: 1e9,
			respawn: {
				x: a.x,
				y: a.y
			}
		}]), this.secStats = this.sections.map(() => ({
			deaths: 0,
			offersMade: 0,
			lastOfferDeaths: 0
		})), this.consecDeaths = 0, this.maxSection = 0, this.noHitT = 0, this.safeGround = {
			x: a.x,
			y: a.y
		}, this.safeT = 0, this.lastDeathSection = 0, this.pendingHelp = null, this.helpDeclinedForever = !1, this.player = new Gr(this, a.x, a.y);
		let o = await xp("../actors/heroRig.js");
		if (this.hero = null, o) try {
			this.hero = await o.loadHero();
		} catch (e) {
			console.warn("hero", e);
		}
		this.hero ||= new Sp(), this.scene.add(this.hero.root), this.heroShadow = gc(1), this.scene.add(this.heroShadow);
		let s = 0;
		for (let e of this.level.spawns) {
			let t = null;
			switch (e.ch) {
				case "o":
					t = new ef(this, e);
					break;
				case "J":
					t = new tf(this, e, s++);
					break;
				case "B":
				case "P":
				case "M":
					t = new nf(this, e);
					break;
				case "^":
					t = new sf(this, e);
					break;
				case "K":
					this.diff.checkpoints !== "none" && (t = new cf(this, e));
					break;
				case "G":
					t = new lf(this, e);
					break;
				case "w":
					t = new Df(this, e);
					break;
				case "f":
					t = new Mf(this, e);
					break;
				case "c":
					t = new Ff(this, e);
					break;
				default: t = Rf(this, e);
			}
			t && this.addEntity(t);
		}
		this.blocks = /* @__PURE__ */ new Map();
		for (let e of this.entities) e instanceof nf && this.blocks.set(`${e.tx},${e.ty}`, e);
		this.lianas = this.entities.filter((e) => e.isLiana), this.slabs = this.entities.filter((e) => e.isSlab), this.docks = this.entities.filter((e) => e.isDock), this.boss = this.entities.find((e) => e.isBoss) ?? null, this.bossPhase = 0, this.boss?.reset({ phase: 0 }), this.camera.setAspect(innerWidth / innerHeight), this.camera.snap(this.player, this.level), this.wireEvents(), this.fx?.attach?.(this), this.R.setupPost?.(this.scene, this.camera.cam), await this.R.prewarm?.(this.scene, this.camera.cam), this.events.emit(G.LEVEL_START, {
			id: e.id,
			name: e.name
		}), this.hud?.bind?.(this);
	}
	addEntity(e) {
		this.entities.push(e), this.scene.add(e.obj);
	}
	wireEvents() {
		let e = this.events;
		e.on(G.DIE, (e) => this.onDeath(e)), e.on(G.SHAKE, (e) => this.camera.shake(e.amount ?? .2)), e.on(G.RESPAWN, () => {
			for (let e of this.lianas ?? []) e.reset();
			for (let e of this.slabs ?? []) e.reset();
			for (let e of this.docks ?? []) e.reset();
			this.boss?.reset({ phase: this.bossPhase });
		}), e.on(G.BOSS, (e) => {
			e.phase === "phase" && this.onBossPhase(e.n);
		}), ep(this);
	}
	collectCoin(e, t, n = !1) {
		this.stats.coins++, this.addScore(100, e, t, !n), this.stats.coins >= 100 && (this.stats.coins -= 100, this.stats.lives++, this.events.emit(G.LIFE, {
			lives: this.stats.lives,
			delta: 1
		})), this.events.emit(G.COIN, {
			x: e,
			y: t,
			total: this.stats.coins,
			fromBlock: n
		});
	}
	collectIdol(e) {
		this.idolsGot[e.index] = !0, this.stats.idols++, this.addScore(5e3, e.x, e.y + 1), this.events.emit(G.GEM, {
			x: e.x,
			y: e.y + .7,
			index: e.index,
			total: this.stats.idols
		});
	}
	collectPowerup(e) {
		this.player.power = 1, this.diff.heartsMode && this.healHeart(1), this.addScore(1e3, e.x, e.y + 1), this.events.emit(G.POWERUP, {
			x: e.x,
			y: e.y,
			kind: "sunstone"
		});
	}
	loseHeart() {
		this.stats.hearts--, this.noHitT = 0, this.events.emit(G.HEARTS, {
			hearts: this.stats.hearts,
			max: this.stats.maxHearts,
			delta: -1
		});
	}
	healHeart(e) {
		let t = Math.min(this.stats.maxHearts, this.stats.hearts + e);
		if (t === this.stats.hearts) return;
		let n = t - this.stats.hearts;
		this.stats.hearts = t, this.events.emit(G.HEARTS, {
			hearts: t,
			max: this.stats.maxHearts,
			delta: n
		});
	}
	spawnPowerup(e, t) {
		this.addEntity(new rf(this, e, t - .5)), this.events.emit(G.POWERUP_SPAWN, {
			x: e,
			y: t,
			kind: "sunstone"
		});
	}
	addScore(e, t, n, r = !0) {
		e = gp(this.diff, e), this.stats.score += e, this.events.emit(G.SCORE, {
			x: t,
			y: n,
			amount: e,
			total: this.stats.score,
			popup: r
		});
	}
	stomp(e, t) {
		let n = (t.grounded ? 0 : this.combo || 0) + 1, r = t.gp === 1 || t.gp === 2;
		if (t.bounce(), (e.stomped ? e.stomped(t, { pound: r }) : e.defeat("stomp")) === "armored") {
			this.events.emit(G.STOMP, {
				x: e.x,
				y: e.y + e.h,
				enemy: e.kind,
				combo: 1,
				armored: !0
			});
			return;
		}
		this.combo = n;
		let i = [
			100,
			200,
			400,
			800,
			1e3,
			2e3,
			4e3,
			8e3
		][Math.min(7, this.combo - 1)];
		this.addScore(i, e.x, e.y + e.h + .3), this.events.emit(G.STOMP, {
			x: e.x,
			y: e.y + e.h,
			enemy: e.kind,
			combo: this.combo
		});
	}
	onHeadBump(e, t) {
		let n = this.blocks.get(`${e},${t}`);
		n && !n.used ? n.bump(this.player) : this.events.emit(G.BLOCK_HIT, {
			x: e + .5,
			y: t,
			content: n ? "empty" : "solid"
		});
	}
	setCheckpoint(e, t) {
		this.checkpoint = {
			x: e,
			y: t
		}, this.consecDeaths = 0, this.safeGround = {
			x: e,
			y: t
		}, this.bossPhase = 0, this.events.emit(G.CHECKPOINT, {
			x: e,
			y: t
		});
	}
	reachGoal(e, t) {
		this.player.liana && this.player.leaveLiana("goal"), this.state = "clear";
		let n = Math.round((100 + t * 4900) / 100) * 100, r = this.player;
		this.addScore(n, e.x + 1.1, Math.min(r.y, e.y + Hc.grab) + 1.2), this.events.emit(G.GOAL, {
			x: e.x,
			y: r.y,
			height01: t,
			goalY: e.y
		}), this.clearT = 0, this.goal = e, this.slideV = Math.min(0, r.vy);
	}
	onDeath(e) {
		this.state = "dead", this.deadT = 0, this.player.vy = 14, this.deathCause = e?.cause, this.respawnDelay = this.deathCause === "pit" || this.deathCause === "water" ? 1.25 : 2;
		let t = up(e?.x ?? this.player.x, this.sections);
		this.lastDeathSection = t, this.secStats[t].deaths++, this.consecDeaths++;
	}
	respawn() {
		if (!this.diff.infiniteLives && (this.stats.lives--, this.events.emit(G.LIFE, { lives: this.stats.lives }), this.stats.lives <= 0)) {
			this.onGameOver?.();
			return;
		}
		let e = this.player;
		e.resetMotion?.(), e.x = e.px = this.checkpoint.x, e.y = e.py = this.checkpoint.y + .01, e.vx = e.vy = 0, e.dead = !1, e.power = 0, e.invulnT = 1, this.stats.hearts = this.diff.maxHearts, this.noHitT = 0, this.safeGround = { ...this.checkpoint }, this.stats.time = this.diff.timeLimit ?? 0, this.timeWarned = !1, this.camera.snap(e, this.level);
		let t = hp(this.diff, this.consecDeaths);
		t && (e.power = 1), this.state = "play", this.events.emit(G.RESPAWN, {
			x: e.x,
			y: e.y
		}), t && this.events.emit(G.POWERUP, {
			x: e.x,
			y: e.y,
			kind: "sunstone",
			mercy: !0
		}), this.audio?.music?.(this.level.def.music ?? "jungle");
		let n = this.lastDeathSection ?? 0, r = this.secStats[n], i = dp(this.diff, {
			...r,
			declinedForever: this.helpDeclinedForever,
			isLastSection: n === this.sections.length - 1,
			hasGuide: !!this.level.def.guide
		});
		i && (r.offersMade++, r.lastOfferDeaths = r.deaths, this.pendingHelp = {
			section: this.sections[n].id,
			sectionIndex: n,
			deaths: r.deaths,
			...i
		}, this.events.emit(G.HELP_OFFER, this.pendingHelp));
	}
	onBossPhase(e) {
		let t = this.level.def.boss?.checkpoints?.[e];
		t && this.diff.checkpoints === "extra" && (this.checkpoint = {
			x: t[0],
			y: t[1]
		}, this.consecDeaths = 0, this.bossPhase = e, this.events.emit(G.CHECKPOINT, {
			x: t[0],
			y: t[1],
			silent: !0
		}));
	}
	applyDifficulty(e) {
		let t = this.diff;
		this.diffCfg = e, this.diff = cp(e.preset, e.assists, { levelTime: this.level?.def?.time });
		let n = this.diff, r = this.stats;
		return n.maxHearts > t.maxHearts && (r.hearts += n.maxHearts - t.maxHearts), r.hearts = Math.max(1, Math.min(r.hearts, n.maxHearts)), r.maxHearts = n.maxHearts, n.timer && !t.timer ? r.time = Math.max(60, n.timeLimit - r.elapsed) : n.timer && (r.time = Math.min(r.time, n.timeLimit)), this.loop && (this.loop.speed = n.gameSpeed), this.events.emit(G.DIFFICULTY, { params: n }), n;
	}
	skipToSection(e) {
		e = Math.min(e, this.sections.length - 1);
		let t = this.sections[e].respawn, n = this.player;
		this.checkpoint = {
			x: t.x,
			y: t.y
		}, this.safeGround = {
			x: t.x,
			y: t.y
		}, this.consecDeaths = 0, n.resetMotion?.(), n.x = n.px = t.x, n.y = n.py = t.y + .01, n.vx = n.vy = 0, n.dead = !1, n.invulnT = this.diff.rescueInvuln, this.maxSection = Math.max(this.maxSection, e), this.state = "play", this.camera.snap(n, this.level), this.events.emit(G.RESPAWN, {
			x: n.x,
			y: n.y,
			skip: !0
		});
	}
	trackSafeGround(e) {
		let t = this.player;
		if (this.safeT = t.grounded && !t.raft ? this.safeT + e : 0, !(this.safeT < .15 || !fp(this.map, t.x, t.y))) {
			for (let e of this.entities) if (!e.dead && (e.isEnemy && e.deadT < 0 && Math.abs(e.x - t.x) < 2.5 && Math.abs(e.y - t.y) < 2 || e instanceof sf && Math.abs(e.x - t.x) < 1.2)) return;
			this.safeGround.x = t.x, this.safeGround.y = t.y;
		}
	}
	startRescue(e, t = null) {
		if (!this.diff.pitRescue && !t?.to || this.state !== "play") return !1;
		this.state = "rescue", this.rescueT = 0, this.rescueFrom = {
			x: e.x,
			y: e.y
		}, t?.to && (this.rescueTo = t.to), e.resetMotion?.(), e.dead = !1;
		let n = this.rescueTo ?? this.safeGround;
		return this.events.emit(G.RESCUE, {
			phase: "start",
			x: n.x,
			y: n.y,
			fromX: e.x,
			fromY: e.y,
			...t?.to ? { free: !0 } : null
		}), !0;
	}
	stepRescue(e) {
		let t = this.player, n = this.diff, r = this.rescueFrom, i = this.rescueTo ?? this.safeGround, a = !!this.rescueTo;
		this.rescueT += e;
		let o = Math.min(1, this.rescueT / (a ? 1 : n.rescueDuration)), s = o * o * (3 - 2 * o);
		if (t.px = t.x, t.py = t.y, t.x = r.x + (i.x - r.x) * s, t.y = r.y + (i.y + .4 - r.y) * s + Math.sin(s * Math.PI) * 2.5, t.vx = (t.x - t.px) / e, t.vy = (t.y - t.py) / e, Math.abs(i.x - r.x) > .05 && (t.facing = Math.sign(i.x - r.x)), t.grounded = !1, !(o < 1)) {
			if (t.x = t.px = i.x, t.y = t.py = i.y, t.vx = t.vy = 0, t.grounded = !0, t.invulnT = n.rescueInvuln, a) this.rescueTo = null;
			else {
				let e = Math.min(n.pitRescueHeartCost, this.stats.hearts - 1);
				for (let t = 0; t < e; t++) this.loseHeart();
				this.stats.rescues++;
			}
			this.state = "play", this.events.emit(G.RESCUE, {
				phase: "end",
				x: i.x,
				y: i.y
			});
		}
	}
	step(e) {
		for (let e of this.entities) e.px = e.x, e.py = e.y;
		if (this.t += e, this.state === "play") {
			let t = this.diff;
			if (this.skipPressed = this.cutscene && !!this.input?.pressed("jump"), this.player.step(e, this.cutscene ? vp : this.input), this.rafts.length && Gs(this, e), this.state === "rescue") {
				this.camera.update(e, this.player, this.level), this.fx?.step?.(e);
				return;
			}
			for (let t of this.entities) t.dead || t.step(e);
			this.entities.some((e) => e.dead) && (this.entities = this.entities.filter((e) => !e.dead)), t.timer && !this.cutscene && (this.stats.time -= e, this.stats.time <= 0 && (this.stats.time = 0, this.player.die("time")), this.stats.time < 100 && !this.timeWarned && (this.timeWarned = !0, this.events.emit(G.TIME_WARN, { time: this.stats.time }))), this.stats.elapsed += e, (t.pitRescue || this.level.def.fallDoom) && this.trackSafeGround(e), this.noHitT += e, t.heartRegenDelay && this.noHitT >= t.heartRegenDelay && this.stats.hearts < this.stats.maxHearts && this.state === "play" && (this.healHeart(1), this.noHitT = 0);
			let n = this.player;
			if (n.grounded && this.state === "play" && n.x >= this.sections[this.maxSection].x1) {
				let e = up(n.x, this.sections);
				if (e > this.maxSection) {
					this.maxSection = e;
					let n = this.sections[e].respawn;
					t.checkpoints === "extra" && n.x > this.checkpoint.x + 2 && (this.checkpoint = {
						x: n.x,
						y: n.y
					}, this.consecDeaths = 0, this.events.emit(G.CHECKPOINT, {
						x: n.x,
						y: n.y,
						silent: !0
					}));
				}
			}
		} else if (this.state === "rescue") this.stepRescue(e);
		else if (this.state === "dead") {
			this.deadT += e;
			let t = this.player;
			this.deadT > .35 && (t.vy -= 40 * e, t.y += t.vy * e), this.deadT > (this.respawnDelay ?? 2) && this.respawn();
		} else if (this.state === "clear") {
			this.clearT += e;
			let t = this.player, n = this.goal;
			if (t.px = t.x, t.py = t.y, this.clearT < 1.2) {
				let r = n.x - .45 - t.x;
				t.x += Math.abs(r) < .005 ? r : r * (1 - Math.exp(-e / .04));
				let i = n.y + Hc.grab + .3, a = t.y > i ? 16 : 7;
				this.slideV = Math.max(-a, (this.slideV ?? 0) - e * (t.y > i ? 60 : 40)), t.y = Math.max(n.y, t.y + this.slideV * e), t.vx = 0, t.vy = 0, t.grounded = t.y <= n.y + .01;
			} else t.vx = 5, t.x += t.vx * e, t.y = Math.max(n.y, t.y - e * 9), t.grounded = t.y <= n.y + .01, t.facing = 1;
			for (let t of this.entities) !t.dead && t instanceof lf && t.step(e);
			for (let t of this.entities) !t.dead && t.stepClear && t.stepClear(e);
			if (this.clearT > 3.2 && !this.clearedEmitted) {
				this.clearedEmitted = !0;
				let e = this.diff.timer, t = e ? gp(this.diff, Math.ceil(this.stats.time) * 50) : 0;
				this.stats.score += t, this.events.emit(G.LEVEL_CLEAR, {
					id: this.level.def.id,
					coins: this.stats.coins,
					gems: this.stats.idols,
					idols: this.idolsGot,
					idolsTotal: this.idolsGot.length,
					time: e ? Math.ceil(this.stats.time) : 0,
					timeBonus: t,
					timer: e,
					elapsed: +this.stats.elapsed.toFixed(2),
					preset: this.diff.preset,
					score: this.stats.score
				});
			}
		}
		this.camera.update(e, this.player, this.level), this.fx?.step?.(e);
	}
	render(e, t) {
		let n = this.player, r = this.t - (1 - e) * _p;
		this.camera.interpolate(e);
		let i = I.lerp(n.px, n.x, e), a = I.lerp(n.py, n.y, e), o = n.pvisTh + (n.visTh - n.pvisTh) * e;
		if (o !== 0) {
			let e = a + K.height / 2, t = i - W.bodyMid * Math.sin(o), s = e + W.bodyMid * Math.cos(o) - W.handY, c = this.t - n.lianaCatchT;
			if (c < .4) {
				let e = Math.exp(-c / .06);
				t += n.lianaSnapX * e, s += n.lianaSnapY * e;
			}
			let l = _l(n, r);
			l && (t += l * Math.sin(o), s -= l * Math.cos(o)), this.hero.root.position.set(t, s, 0);
		} else this.hero.root.position.set(i, a, 0);
		let s = n.doomT >= 0 ? this.state === "dead" ? 1 : Math.min(1, (n.doomT + e * _p) / Ur.fade) : 0;
		s > 0 ? (this.hero.root.position.y -= .8 * s, this.hero.root.scale.setScalar(1 - .7 * s * s)) : this.hero.root.scale.x !== 1 && this.hero.root.scale.setScalar(1), this.hero.setFacing(n.facing);
		let c = n.invulnT > 0 && Math.sin(r * 40) > 0;
		this.hero.root.visible = !c && s < 1;
		let l = n.animState(this.state === "dead", this.state === "clear" && this.clearT > 3.2 ? "victory" : void 0);
		l.swingTh = o, this.hero.update(t, l);
		let u = Math.floor(n.y + .01);
		for (; u > -3 && !this.map.isSolid(Math.floor(n.x), u - 1) && !this.map.isOneWay(Math.floor(n.x), u - 1);) u--;
		this.heroShadow.visible = u > -3 && this.state !== "dead" && !(n.doomT >= 0), this.heroShadow.position.set(i, u + .03, .1);
		let d = Math.max(0, n.y - u);
		this.heroShadow.scale.setScalar(Math.max(.35, 1 - d * .08)), this.heroShadow.material.opacity = Math.max(.25, 1 - d * .1);
		for (let t of this.entities) t.sync(e, r);
		for (let e of this.updaters) e(r, t);
		ze(this.camera.cam, this.sunDir, r), this.fx?.render?.(e, t, this.camera.cam), this.R.render(this.scene, this.camera.cam), this.hud?.update?.(this.stats, t);
	}
	resize(e, t) {
		this.camera.setAspect(e / t);
	}
	dispose() {
		try {
			this.env?.dispose?.();
		} catch (e) {
			console.warn("[env] dispose", e);
		}
		if (this.river) try {
			this.audio?.ambience?.(null);
		} catch {}
		this.events.clear(), this.fx?.clear?.(), this.R?.disposeScene?.(this.scene), this.scene.clear();
	}
}, wp = {
	name: "CopyShader",
	uniforms: {
		tDiffuse: { value: null },
		opacity: { value: 1 }
	},
	vertexShader: "\n\n		varying vec2 vUv;\n\n		void main() {\n\n			vUv = uv;\n			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );\n\n		}",
	fragmentShader: "\n\n		uniform float opacity;\n\n		uniform sampler2D tDiffuse;\n\n		varying vec2 vUv;\n\n		void main() {\n\n			vec4 texel = texture2D( tDiffuse, vUv );\n			gl_FragColor = opacity * texel;\n\n\n		}"
}, Tp = class {
	constructor() {
		this.isPass = !0, this.enabled = !0, this.needsSwap = !0, this.clear = !1, this.renderToScreen = !1;
	}
	setSize() {}
	render() {
		console.error("THREE.Pass: .render() must be implemented in derived pass.");
	}
	dispose() {}
}, Ep = new m(-1, 1, 1, -1, 0, 1), Dp = new class extends le {
	constructor() {
		super(), this.setAttribute("position", new c([
			-1,
			3,
			0,
			-1,
			-1,
			0,
			3,
			-1,
			0
		], 3)), this.setAttribute("uv", new c([
			0,
			2,
			0,
			0,
			2,
			0
		], 2));
	}
}(), Op = class {
	constructor(e) {
		this._mesh = new V(Dp, e);
	}
	dispose() {
		this._mesh.geometry.dispose();
	}
	render(e) {
		e.render(this._mesh, Ep);
	}
	get material() {
		return this._mesh.material;
	}
	set material(e) {
		this._mesh.material = e;
	}
}, kp = class extends Tp {
	constructor(e, t = "tDiffuse") {
		super(), this.textureID = t, this.uniforms = null, this.material = null, e instanceof o ? (this.uniforms = e.uniforms, this.material = e) : e && (this.uniforms = ue.clone(e.uniforms), this.material = new o({
			name: e.name === void 0 ? "unspecified" : e.name,
			defines: Object.assign({}, e.defines),
			uniforms: this.uniforms,
			vertexShader: e.vertexShader,
			fragmentShader: e.fragmentShader
		})), this._fsQuad = new Op(this.material);
	}
	render(e, t, n) {
		this.uniforms[this.textureID] && (this.uniforms[this.textureID].value = n.texture), this._fsQuad.material = this.material, this.renderToScreen ? (e.setRenderTarget(null), this._fsQuad.render(e)) : (e.setRenderTarget(t), this.clear && e.clear(e.autoClearColor, e.autoClearDepth, e.autoClearStencil), this._fsQuad.render(e));
	}
	dispose() {
		this.material.dispose(), this._fsQuad.dispose();
	}
}, Ap = class extends Tp {
	constructor(e, t) {
		super(), this.scene = e, this.camera = t, this.clear = !0, this.needsSwap = !1, this.inverse = !1;
	}
	render(e, t, n) {
		let r = e.getContext(), i = e.state;
		i.buffers.color.setMask(!1), i.buffers.depth.setMask(!1), i.buffers.color.setLocked(!0), i.buffers.depth.setLocked(!0);
		let a, o;
		this.inverse ? (a = 0, o = 1) : (a = 1, o = 0), i.buffers.stencil.setTest(!0), i.buffers.stencil.setOp(r.REPLACE, r.REPLACE, r.REPLACE), i.buffers.stencil.setFunc(r.ALWAYS, a, 4294967295), i.buffers.stencil.setClear(o), i.buffers.stencil.setLocked(!0), e.setRenderTarget(n), this.clear && e.clear(), e.render(this.scene, this.camera), e.setRenderTarget(t), this.clear && e.clear(), e.render(this.scene, this.camera), i.buffers.color.setLocked(!1), i.buffers.depth.setLocked(!1), i.buffers.color.setMask(!0), i.buffers.depth.setMask(!0), i.buffers.stencil.setLocked(!1), i.buffers.stencil.setFunc(r.EQUAL, 1, 4294967295), i.buffers.stencil.setOp(r.KEEP, r.KEEP, r.KEEP), i.buffers.stencil.setLocked(!0);
	}
}, jp = class extends Tp {
	constructor() {
		super(), this.needsSwap = !1;
	}
	render(e) {
		e.state.buffers.stencil.setLocked(!1), e.state.buffers.stencil.setTest(!1);
	}
}, Mp = class {
	constructor(e, t) {
		if (this.renderer = e, this._pixelRatio = e.getPixelRatio(), t === void 0) {
			let r = e.getSize(new be());
			this._width = r.width, this._height = r.height, t = new n(this._width * this._pixelRatio, this._height * this._pixelRatio, { type: a }), t.texture.name = "EffectComposer.rt1";
		} else this._width = t.width, this._height = t.height;
		this.renderTarget1 = t, this.renderTarget2 = t.clone(), this.renderTarget2.texture.name = "EffectComposer.rt2", this.writeBuffer = this.renderTarget1, this.readBuffer = this.renderTarget2, this.renderToScreen = !0, this.passes = [], this.copyPass = new kp(wp), this.copyPass.material.blending = 0, this.timer = new _e();
	}
	swapBuffers() {
		let e = this.readBuffer;
		this.readBuffer = this.writeBuffer, this.writeBuffer = e;
	}
	addPass(e) {
		this.passes.push(e), e.setSize(this._width * this._pixelRatio, this._height * this._pixelRatio);
	}
	insertPass(e, t) {
		this.passes.splice(t, 0, e), e.setSize(this._width * this._pixelRatio, this._height * this._pixelRatio);
	}
	removePass(e) {
		let t = this.passes.indexOf(e);
		t !== -1 && this.passes.splice(t, 1);
	}
	isLastEnabledPass(e) {
		for (let t = e + 1; t < this.passes.length; t++) if (this.passes[t].enabled) return !1;
		return !0;
	}
	render(e) {
		this.timer.update(), e === void 0 && (e = this.timer.getDelta());
		let t = this.renderer.getRenderTarget(), n = !1;
		for (let t = 0, r = this.passes.length; t < r; t++) {
			let r = this.passes[t];
			if (r.enabled !== !1) {
				if (r.renderToScreen = this.renderToScreen && this.isLastEnabledPass(t), r.render(this.renderer, this.writeBuffer, this.readBuffer, e, n), r.needsSwap) {
					if (n) {
						let t = this.renderer.getContext(), n = this.renderer.state.buffers.stencil;
						n.setFunc(t.NOTEQUAL, 1, 4294967295), this.copyPass.render(this.renderer, this.writeBuffer, this.readBuffer, e), n.setFunc(t.EQUAL, 1, 4294967295);
					}
					this.swapBuffers();
				}
				Ap !== void 0 && (r instanceof Ap ? n = !0 : r instanceof jp && (n = !1));
			}
		}
		this.renderer.setRenderTarget(t);
	}
	reset(e) {
		if (e === void 0) {
			let t = this.renderer.getSize(new be());
			this._pixelRatio = this.renderer.getPixelRatio(), this._width = t.width, this._height = t.height, e = this.renderTarget1.clone(), e.setSize(this._width * this._pixelRatio, this._height * this._pixelRatio);
		}
		this.renderTarget1.dispose(), this.renderTarget2.dispose(), this.renderTarget1 = e, this.renderTarget2 = e.clone(), this.writeBuffer = this.renderTarget1, this.readBuffer = this.renderTarget2;
	}
	setSize(e, t) {
		this._width = e, this._height = t;
		let n = this._width * this._pixelRatio, r = this._height * this._pixelRatio;
		this.renderTarget1.setSize(n, r), this.renderTarget2.setSize(n, r);
		for (let e = 0; e < this.passes.length; e++) this.passes[e].setSize(n, r);
	}
	setPixelRatio(e) {
		this._pixelRatio = e, this.setSize(this._width, this._height);
	}
	dispose() {
		this.renderTarget1.dispose(), this.renderTarget2.dispose(), this.copyPass.dispose();
	}
}, Np = class extends Tp {
	constructor(e, t, n = null, r = null, i = null) {
		super(), this.scene = e, this.camera = t, this.overrideMaterial = n, this.clearColor = r, this.clearAlpha = i, this.clear = !0, this.clearDepth = !1, this.needsSwap = !1, this.isRenderPass = !0, this._oldClearColor = new F();
	}
	render(e, t, n) {
		let r = e.autoClear;
		e.autoClear = !1;
		let i, a;
		this.overrideMaterial !== null && (a = this.scene.overrideMaterial, this.scene.overrideMaterial = this.overrideMaterial), this.clearColor !== null && (e.getClearColor(this._oldClearColor), e.setClearColor(this.clearColor, e.getClearAlpha())), this.clearAlpha !== null && (i = e.getClearAlpha(), e.setClearAlpha(this.clearAlpha)), this.clearDepth == 1 && e.clearDepth(), e.setRenderTarget(this.renderToScreen ? null : n), this.clear === !0 && e.clear(e.autoClearColor, e.autoClearDepth, e.autoClearStencil), e.render(this.scene, this.camera), this.clearColor !== null && e.setClearColor(this._oldClearColor), this.clearAlpha !== null && e.setClearAlpha(i), this.overrideMaterial !== null && (this.scene.overrideMaterial = a), e.autoClear = r;
	}
}, Pp = {
	name: "LuminosityHighPassShader",
	uniforms: {
		tDiffuse: { value: null },
		luminosityThreshold: { value: 1 },
		smoothWidth: { value: 1 },
		defaultColor: { value: new F(0) },
		defaultOpacity: { value: 0 }
	},
	vertexShader: "\n\n		varying vec2 vUv;\n\n		void main() {\n\n			vUv = uv;\n\n			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );\n\n		}",
	fragmentShader: "\n\n		uniform sampler2D tDiffuse;\n		uniform vec3 defaultColor;\n		uniform float defaultOpacity;\n		uniform float luminosityThreshold;\n		uniform float smoothWidth;\n\n		varying vec2 vUv;\n\n		void main() {\n\n			vec4 texel = texture2D( tDiffuse, vUv );\n\n			float v = luminance( texel.xyz );\n\n			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );\n\n			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );\n\n			gl_FragColor = mix( outputColor, texel, alpha );\n\n		}"
}, Fp = class e extends Tp {
	constructor(e, t = 1, r, i) {
		super(), this.strength = t, this.radius = r, this.threshold = i, this.resolution = e === void 0 ? new be(256, 256) : new be(e.x, e.y), this.clearColor = new F(0, 0, 0), this.needsSwap = !1, this.renderTargetsHorizontal = [], this.renderTargetsVertical = [], this.nMips = 5;
		let s = Math.round(this.resolution.x / 2), c = Math.round(this.resolution.y / 2);
		this.renderTargetBright = new n(s, c, {
			type: a,
			depthBuffer: !1
		}), this.renderTargetBright.texture.name = "UnrealBloomPass.bright", this.renderTargetBright.texture.generateMipmaps = !1;
		for (let e = 0; e < this.nMips; e++) {
			let t = new n(s, c, {
				type: a,
				depthBuffer: !1
			});
			t.texture.name = "UnrealBloomPass.h" + e, t.texture.generateMipmaps = !1, this.renderTargetsHorizontal.push(t);
			let r = new n(s, c, {
				type: a,
				depthBuffer: !1
			});
			r.texture.name = "UnrealBloomPass.v" + e, r.texture.generateMipmaps = !1, this.renderTargetsVertical.push(r), s = Math.round(s / 2), c = Math.round(c / 2);
		}
		let l = Pp;
		this.highPassUniforms = ue.clone(l.uniforms), this.highPassUniforms.luminosityThreshold.value = i, this.highPassUniforms.smoothWidth.value = .01, this.materialHighPassFilter = new o({
			uniforms: this.highPassUniforms,
			vertexShader: l.vertexShader,
			fragmentShader: l.fragmentShader
		}), this.separableBlurMaterials = [];
		let u = [
			6,
			10,
			14,
			18,
			22
		];
		s = Math.round(this.resolution.x / 2), c = Math.round(this.resolution.y / 2);
		for (let e = 0; e < this.nMips; e++) this.separableBlurMaterials.push(this._getSeparableBlurMaterial(u[e])), this.separableBlurMaterials[e].uniforms.invSize.value = new be(1 / s, 1 / c), s = Math.round(s / 2), c = Math.round(c / 2);
		this.compositeMaterial = this._getCompositeMaterial(this.nMips), this.compositeMaterial.uniforms.blurTexture1.value = this.renderTargetsVertical[0].texture, this.compositeMaterial.uniforms.blurTexture2.value = this.renderTargetsVertical[1].texture, this.compositeMaterial.uniforms.blurTexture3.value = this.renderTargetsVertical[2].texture, this.compositeMaterial.uniforms.blurTexture4.value = this.renderTargetsVertical[3].texture, this.compositeMaterial.uniforms.blurTexture5.value = this.renderTargetsVertical[4].texture, this.compositeMaterial.uniforms.bloomStrength.value = t, this.compositeMaterial.uniforms.bloomRadius.value = .1;
		let d = [
			1,
			.8,
			.6,
			.4,
			.2
		];
		this.compositeMaterial.uniforms.bloomFactors.value = d, this.bloomTintColors = [
			new B(1, 1, 1),
			new B(1, 1, 1),
			new B(1, 1, 1),
			new B(1, 1, 1),
			new B(1, 1, 1)
		], this.compositeMaterial.uniforms.bloomTintColors.value = this.bloomTintColors, this.copyUniforms = ue.clone(wp.uniforms), this.blendMaterial = new o({
			uniforms: this.copyUniforms,
			vertexShader: wp.vertexShader,
			fragmentShader: wp.fragmentShader,
			premultipliedAlpha: !0,
			blending: 2,
			depthTest: !1,
			depthWrite: !1,
			transparent: !0
		}), this._oldClearColor = new F(), this._oldClearAlpha = 1, this._basic = new N(), this._fsQuad = new Op(null);
	}
	dispose() {
		for (let e = 0; e < this.renderTargetsHorizontal.length; e++) this.renderTargetsHorizontal[e].dispose();
		for (let e = 0; e < this.renderTargetsVertical.length; e++) this.renderTargetsVertical[e].dispose();
		this.renderTargetBright.dispose();
		for (let e = 0; e < this.separableBlurMaterials.length; e++) this.separableBlurMaterials[e].dispose();
		this.compositeMaterial.dispose(), this.blendMaterial.dispose(), this._basic.dispose(), this._fsQuad.dispose();
	}
	setSize(e, t) {
		let n = Math.round(e / 2), r = Math.round(t / 2);
		this.renderTargetBright.setSize(n, r);
		for (let e = 0; e < this.nMips; e++) this.renderTargetsHorizontal[e].setSize(n, r), this.renderTargetsVertical[e].setSize(n, r), this.separableBlurMaterials[e].uniforms.invSize.value = new be(1 / n, 1 / r), n = Math.round(n / 2), r = Math.round(r / 2);
	}
	render(t, n, r, i, a) {
		t.getClearColor(this._oldClearColor), this._oldClearAlpha = t.getClearAlpha();
		let o = t.autoClear;
		t.autoClear = !1, t.setClearColor(this.clearColor, 0), a && t.state.buffers.stencil.setTest(!1), this.renderToScreen && (this._fsQuad.material = this._basic, this._basic.map = r.texture, t.setRenderTarget(null), t.clear(), this._fsQuad.render(t)), this.highPassUniforms.tDiffuse.value = r.texture, this.highPassUniforms.luminosityThreshold.value = this.threshold, this._fsQuad.material = this.materialHighPassFilter, t.setRenderTarget(this.renderTargetBright), t.clear(), this._fsQuad.render(t);
		let s = this.renderTargetBright;
		for (let n = 0; n < this.nMips; n++) this._fsQuad.material = this.separableBlurMaterials[n], this.separableBlurMaterials[n].uniforms.colorTexture.value = s.texture, this.separableBlurMaterials[n].uniforms.direction.value = e.BlurDirectionX, t.setRenderTarget(this.renderTargetsHorizontal[n]), t.clear(), this._fsQuad.render(t), this.separableBlurMaterials[n].uniforms.colorTexture.value = this.renderTargetsHorizontal[n].texture, this.separableBlurMaterials[n].uniforms.direction.value = e.BlurDirectionY, t.setRenderTarget(this.renderTargetsVertical[n]), t.clear(), this._fsQuad.render(t), s = this.renderTargetsVertical[n];
		this._fsQuad.material = this.compositeMaterial, this.compositeMaterial.uniforms.bloomStrength.value = this.strength, this.compositeMaterial.uniforms.bloomRadius.value = this.radius, this.compositeMaterial.uniforms.bloomTintColors.value = this.bloomTintColors, t.setRenderTarget(this.renderTargetsHorizontal[0]), t.clear(), this._fsQuad.render(t), this._fsQuad.material = this.blendMaterial, this.copyUniforms.tDiffuse.value = this.renderTargetsHorizontal[0].texture, a && t.state.buffers.stencil.setTest(!0), this.renderToScreen ? (t.setRenderTarget(null), this._fsQuad.render(t)) : (t.setRenderTarget(r), this._fsQuad.render(t)), t.setClearColor(this._oldClearColor, this._oldClearAlpha), t.autoClear = o;
	}
	_getSeparableBlurMaterial(e) {
		let t = [], n = e / 3;
		for (let r = 0; r < e; r++) t.push(.39894 * Math.exp(-.5 * r * r / (n * n)) / n);
		let r = [], i = [];
		for (let n = 1; n < e; n += 2) {
			let a = t[n], o = n + 1 < e ? t[n + 1] : 0, s = a + o;
			r.push((n * a + (n + 1) * o) / s), i.push(s);
		}
		return new o({
			defines: { KERNEL_PAIRS: r.length },
			uniforms: {
				colorTexture: { value: null },
				invSize: { value: new be(.5, .5) },
				direction: { value: new be(.5, .5) },
				centerWeight: { value: t[0] },
				gaussianOffsets: { value: r },
				gaussianWeights: { value: i }
			},
			vertexShader: "\n\n				varying vec2 vUv;\n\n				void main() {\n\n					vUv = uv;\n					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );\n\n				}",
			fragmentShader: "\n\n				#include <common>\n\n				varying vec2 vUv;\n\n				uniform sampler2D colorTexture;\n				uniform vec2 invSize;\n				uniform vec2 direction;\n				uniform float centerWeight;\n				uniform float gaussianOffsets[KERNEL_PAIRS];\n				uniform float gaussianWeights[KERNEL_PAIRS];\n\n				void main() {\n\n					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;\n\n					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {\n\n						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];\n						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;\n						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;\n						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];\n\n					}\n\n					gl_FragColor = vec4( diffuseSum, 1.0 );\n\n				}"
		});
	}
	_getCompositeMaterial(e) {
		return new o({
			defines: { NUM_MIPS: e },
			uniforms: {
				blurTexture1: { value: null },
				blurTexture2: { value: null },
				blurTexture3: { value: null },
				blurTexture4: { value: null },
				blurTexture5: { value: null },
				bloomStrength: { value: 1 },
				bloomFactors: { value: null },
				bloomTintColors: { value: null },
				bloomRadius: { value: 0 }
			},
			vertexShader: "\n\n				varying vec2 vUv;\n\n				void main() {\n\n					vUv = uv;\n					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );\n\n				}",
			fragmentShader: "\n\n				varying vec2 vUv;\n\n				uniform sampler2D blurTexture1;\n				uniform sampler2D blurTexture2;\n				uniform sampler2D blurTexture3;\n				uniform sampler2D blurTexture4;\n				uniform sampler2D blurTexture5;\n				uniform float bloomStrength;\n				uniform float bloomRadius;\n				uniform float bloomFactors[NUM_MIPS];\n				uniform vec3 bloomTintColors[NUM_MIPS];\n\n				float lerpBloomFactor( const in float factor ) {\n\n					float mirrorFactor = 1.2 - factor;\n					return mix( factor, mirrorFactor, bloomRadius );\n\n				}\n\n				void main() {\n\n					// 3.0 for backwards compatibility with previous alpha-based intensity\n					vec3 bloom = 3.0 * bloomStrength * (\n						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +\n						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +\n						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +\n						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +\n						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb\n					);\n\n					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );\n					gl_FragColor = vec4( bloom, bloomAlpha );\n\n				}"
		});
	}
};
Fp.BlurDirectionX = new be(1, 0), Fp.BlurDirectionY = new be(0, 1);
//#endregion
//#region tmp/mara-play-source/node_modules/three/examples/jsm/shaders/OutputShader.js
var Ip = {
	name: "OutputShader",
	uniforms: {
		tDiffuse: { value: null },
		toneMappingExposure: { value: 1 }
	},
	vertexShader: "\n		precision highp float;\n\n		uniform mat4 modelViewMatrix;\n		uniform mat4 projectionMatrix;\n\n		attribute vec3 position;\n		attribute vec2 uv;\n\n		varying vec2 vUv;\n\n		void main() {\n\n			vUv = uv;\n			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );\n\n		}",
	fragmentShader: "\n\n		precision highp float;\n\n		uniform sampler2D tDiffuse;\n\n		#include <tonemapping_pars_fragment>\n		#include <colorspace_pars_fragment>\n\n		varying vec2 vUv;\n\n		void main() {\n\n			gl_FragColor = texture2D( tDiffuse, vUv );\n\n			// tone mapping\n\n			#ifdef LINEAR_TONE_MAPPING\n\n				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );\n\n			#elif defined( REINHARD_TONE_MAPPING )\n\n				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );\n\n			#elif defined( CINEON_TONE_MAPPING )\n\n				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );\n\n			#elif defined( ACES_FILMIC_TONE_MAPPING )\n\n				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );\n\n			#elif defined( AGX_TONE_MAPPING )\n\n				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );\n\n			#elif defined( NEUTRAL_TONE_MAPPING )\n\n				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );\n\n			#elif defined( CUSTOM_TONE_MAPPING )\n\n				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );\n\n			#endif\n\n			// color space\n\n			#ifdef SRGB_TRANSFER\n\n				gl_FragColor = sRGBTransferOETF( gl_FragColor );\n\n			#endif\n\n		}"
}, Lp = class extends Tp {
	constructor() {
		super(), this.isOutputPass = !0, this.uniforms = ue.clone(Ip.uniforms), this.material = new ce({
			name: Ip.name,
			uniforms: this.uniforms,
			vertexShader: Ip.vertexShader,
			fragmentShader: Ip.fragmentShader
		}), this._fsQuad = new Op(this.material), this._outputColorSpace = null, this._toneMapping = null;
	}
	render(e, t, n) {
		this.uniforms.tDiffuse.value = n.texture, this.uniforms.toneMappingExposure.value = e.toneMappingExposure, (this._outputColorSpace !== e.outputColorSpace || this._toneMapping !== e.toneMapping) && (this._outputColorSpace = e.outputColorSpace, this._toneMapping = e.toneMapping, this.material.defines = {}, j.getTransfer(this._outputColorSpace) === "srgb" && (this.material.defines.SRGB_TRANSFER = ""), this._toneMapping === 1 ? this.material.defines.LINEAR_TONE_MAPPING = "" : this._toneMapping === 2 ? this.material.defines.REINHARD_TONE_MAPPING = "" : this._toneMapping === 3 ? this.material.defines.CINEON_TONE_MAPPING = "" : this._toneMapping === 4 ? this.material.defines.ACES_FILMIC_TONE_MAPPING = "" : this._toneMapping === 6 ? this.material.defines.AGX_TONE_MAPPING = "" : this._toneMapping === 7 ? this.material.defines.NEUTRAL_TONE_MAPPING = "" : this._toneMapping === 5 && (this.material.defines.CUSTOM_TONE_MAPPING = ""), this.material.needsUpdate = !0), this.renderToScreen === !0 ? (e.setRenderTarget(null), this._fsQuad.render(e)) : (e.setRenderTarget(t), this.clear && e.clear(e.autoClearColor, e.autoClearDepth, e.autoClearStencil), this._fsQuad.render(e));
	}
	dispose() {
		this.material.dispose(), this._fsQuad.dispose();
	}
}, Rp = {
	name: "JungleGrade",
	uniforms: {
		tDiffuse: { value: null },
		uShadowTint: { value: new B(.82, .98, 1.1) },
		uHighTint: { value: new B(1.05, 1, .92) },
		uContrast: { value: .12 },
		uSat: { value: 1.08 },
		uVignette: { value: .32 },
		uSunUV: { value: new be(.18, .88) },
		uSunVis: { value: 1 },
		uAspect: { value: 16 / 9 },
		uVeil: { value: .16 }
	},
	vertexShader: "varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",
	fragmentShader: "\nuniform sampler2D tDiffuse;\nuniform vec3 uShadowTint, uHighTint;\nuniform float uContrast, uSat, uVignette, uSunVis, uAspect, uVeil;\nuniform vec2 uSunUV;\nvarying vec2 vUv;\nvoid main() {\n  vec4 c = texture2D(tDiffuse, vUv);\n  // (a NaN / Inf from any scene shader must not survive the grade: on AMD / Direct3D it blacked the whole map)\n  if (any(isnan(c)) || any(isinf(c))) c = vec4(0.0, 0.0, 0.0, 1.0);\n  vec3 col = c.rgb;\n  float l = dot(col, vec3(0.2126, 0.7152, 0.0722));\n  // split tone\n  float sh = 1.0 - smoothstep(0.05, 0.5, l);\n  float hi = smoothstep(0.45, 0.95, l);\n  col *= mix(vec3(1.0), uShadowTint, sh);\n  col *= mix(vec3(1.0), uHighTint, hi);\n  // S-curve around mid grey\n  col = mix(col, col * col * (3.0 - 2.0 * col), uContrast);\n  // mid-tone saturation (protect near-black and near-white)\n  float l2 = dot(col, vec3(0.2126, 0.7152, 0.0722));\n  float midW = smoothstep(0.02, 0.25, l2) * (1.0 - smoothstep(0.75, 1.0, l2));\n  col = mix(vec3(l2), col, mix(1.0, uSat, midW));\n  // anti-sepia: olive / khaki mid-tones away from the sun drift toward jade-teal (keeps the warm/cool script\n  // readable instead of one mixed khaki band behind the gameplay plane — critic r3 #5)\n  {\n    vec2 ds = (vUv - uSunUV) * vec2(uAspect, 1.0);\n    float away = smoothstep(0.35, 0.9, length(ds));\n    float mx = max(col.r, max(col.g, col.b)), mn = min(col.r, min(col.g, col.b));\n    float sat = mx > 1e-4 ? (mx - mn) / mx : 0.0;\n    // only the low-saturation haze (sat < ~0.22): the tan gameplay bricks / hero skin are more saturated\n    float olive = smoothstep(0.0, 0.06, col.r - col.b) * (1.0 - smoothstep(0.12, 0.22, sat)) * midW;\n    float rb = (col.r - col.b) * olive * away;\n    col.b += rb * 0.3;\n    col.r -= rb * 0.1;\n  }\n  // sun veil: broad warm glare from the sun position + a faint diagonal fan\n  vec2 d = (vUv - uSunUV) * vec2(uAspect, 1.0);\n  float r = length(d);\n  float veil = exp(-r * 3.6) * 0.7 + exp(-r * 9.0) * 0.55;   // gold only in a cone around the sun (critic r3 #5)\n  vec2 dir = normalize(vec2(1.0, -1.2));\n  float fan = r < 1.4 ? exp(-abs(dot(d, vec2(-dir.y, dir.x))) * 3.0) * smoothstep(1.4, 0.0, r) * step(0.0, dot(d, dir)) : 0.0;\n  vec3 warm = vec3(1.0, 0.8, 0.5);\n  col = 1.0 - (1.0 - col) * (1.0 - warm * (veil + fan * 0.25) * uVeil * uSunVis);\n  // vignette (cool-dark, framing)\n  vec2 v = vUv - 0.5;\n  float vig = smoothstep(0.25, 0.95, length(v * vec2(1.0, 1.15)) * 1.2);\n  col *= mix(vec3(1.0), vec3(0.72, 0.8, 0.82), vig * uVignette * 2.0);\n  if (any(isnan(col)) || any(isinf(col))) col = vec3(0.0);\n  gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);   // (opaque: a stray alpha must never show the page behind the canvas)\n}"
};
//#endregion
//#region .research/plataformgame/src/render/renderer.js
function zp() {
	let e = navigator.userAgent || "";
	return /Android|iPhone|iPad|iPod|Mobile/i.test(e) || navigator.maxTouchPoints > 1 && /Mac/.test(e);
}
function Bp() {
	let e = zp(), t = navigator.hardwareConcurrency || 4, n = new URLSearchParams(location.search).get("q");
	return n === "low" || n === "med" || n === "high" ? n : e ? t >= 8 ? "med" : "low" : "high";
}
var Vp = {
	low: {
		maxDpr: 1.25,
		minDpr: .7,
		shadows: !0,
		shadowMap: 1024,
		post: !1,
		bloom: !1,
		msaa: !0
	},
	med: {
		maxDpr: 1.6,
		minDpr: .8,
		shadows: !0,
		shadowMap: 1536,
		post: !0,
		bloom: !1,
		msaa: !0
	},
	high: {
		maxDpr: 2,
		minDpr: .85,
		shadows: !0,
		shadowMap: 2048,
		post: !0,
		bloom: !0,
		msaa: !0
	}
}, Hp = 1.5, Up = {
	uniforms: {
		tDiffuse: { value: null },
		uVignette: { value: .28 },
		uSat: { value: 1.08 },
		uWarm: { value: new B(1.02, 1, .97) }
	},
	vertexShader: "varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",
	fragmentShader: "\n    uniform sampler2D tDiffuse; uniform float uVignette; uniform float uSat; uniform vec3 uWarm; varying vec2 vUv;\n    void main(){\n      vec4 c = texture2D(tDiffuse, vUv);\n      float l = dot(c.rgb, vec3(0.299,0.587,0.114));\n      c.rgb = mix(vec3(l), c.rgb, uSat) * uWarm;\n      vec2 d = vUv - 0.5; float v = 1.0 - dot(d,d) * uVignette * 2.2;\n      c.rgb *= mix(vec3(0.82,0.78,0.95), vec3(1.0), clamp(v,0.0,1.0));\n      gl_FragColor = c;\n    }"
};
function Wp(e = {}) {
	let t = e.tier || Bp(), r = Vp[t];
	Re(t);
	let i = new Ee({
		canvas: e.canvas,
		antialias: r.msaa,
		powerPreference: "high-performance",
		preserveDrawingBuffer: !!e.preserveDrawingBuffer
	}), o = Math.min(window.devicePixelRatio || 1, r.maxDpr, zp() ? Hp : Infinity);
	i.setPixelRatio(o), i.outputColorSpace = Ce, i.toneMapping = 7, i.toneMappingExposure = 1, i.shadowMap.enabled = r.shadows, i.shadowMap.type = 1;
	let s = {
		renderer: i,
		tier: r,
		tierName: t,
		composer: null,
		bloom: null,
		grade: null,
		dprScale: 1,
		w: 0,
		h: 0
	};
	s.drs = new Ar({
		min: Math.min(o, r.minDpr),
		max: o,
		apply: (e) => {
			i.setPixelRatio(e), s.w && i.setSize(s.w, s.h, !1), s.composer && (s.composer.setPixelRatio(e), s.composer.setSize(s.w, s.h)), s.dprScale = e / o;
		},
		enabled: jr()
	}), s.setupPost = (e, t) => {
		if (s.composer && (Gp(s.composer), s.composer = null, s.bloom = null, s.grade = null), !r.post) return;
		let o = i.getSize(new be()), c = new n(o.x, o.y, {
			type: a,
			samples: 4
		}), l = new Mp(i, c);
		if (l.addPass(new Np(e, t)), r.bloom) {
			s.bloom = new Fp(new be(o.x, o.y), .28, .55, .88);
			let e = s.bloom.materialHighPassFilter;
			e.fragmentShader = e.fragmentShader.replace("vec4 texel = texture2D( tDiffuse, vUv );", "vec4 texel = texture2D( tDiffuse, vUv ); if (any(isnan(texel)) || any(isinf(texel))) texel = vec4(0.0);"), e.needsUpdate = !0, l.addPass(s.bloom);
		}
		l.addPass(new Lp());
		let u = typeof location < "u" && new URLSearchParams(location.search).get("grade") === "old";
		s.grade = new kp(u ? Up : Rp), l.addPass(s.grade), s.composer = l;
	}, s.resize = (e, t) => {
		s.w = e, s.h = t, i.setSize(e, t, !1), s.composer && (s.composer.setPixelRatio(i.getPixelRatio()), s.composer.setSize(e, t));
	};
	let c = new B();
	return s.render = (e, t) => {
		s.drs.tick(performance.now());
		let n = s.grade?.uniforms;
		if (n?.uSunUV) {
			let r = e.userData.visualSun;
			c.copy(t.position).addScaledVector(r || Ue, r ? t.far * .5 : 1e3).project(t);
			let i = Number.isFinite(c.x) && Number.isFinite(c.y) && Math.abs(c.x) < 8 && Math.abs(c.y) < 8;
			n.uSunUV.value.set(i ? c.x * .5 + .5 : -4, i ? c.y * .5 + .5 : -4), n.uSunVis.value = i && c.z < 1 ? 1 : 0, n.uAspect.value = t.aspect ?? 1.78;
		}
		s.composer && !window.__noPost ? s.composer.render() : i.render(e, t);
	}, s.prewarm = async (e, t) => {
		let n = performance.now(), r = i.getRenderTarget();
		i.setRenderTarget(s.composer ? s.composer.renderTarget1 : null);
		try {
			i.extensions.has("KHR_parallel_shader_compile") ? await i.compileAsync(e, t) : i.compile(e, t);
		} catch (e) {
			console.warn("[render] compile", e);
		} finally {
			i.setRenderTarget(r);
		}
		let a = [], o = [], c = /* @__PURE__ */ new Set();
		e.traverse((e) => {
			e.visible || (e.visible = !0, o.push(e)), e.frustumCulled && (e.isMesh || e.isPoints || e.isLine || e.isSprite) && (e.frustumCulled = !1, a.push(e));
			let t = Array.isArray(e.material) ? e.material : e.material ? [e.material] : [];
			for (let e of t) for (let t in e) e[t]?.isTexture && c.add(e[t]);
		});
		try {
			for (let e of c) i.initTexture(e);
			s.render(e, t);
		} finally {
			for (let e of a) e.frustumCulled = !0;
			for (let e of o) e.visible = !1;
		}
		s.drs.last = 0, s.prewarmMs = Math.round(performance.now() - n);
	}, s.disposeScene = (e) => {
		let t = Mr(e);
		return i.info.render.frame++, t;
	}, s;
}
function Gp(e) {
	try {
		e.renderTarget1?.dispose(), e.renderTarget2?.dispose();
		for (let t of e.passes) t.dispose?.();
	} catch (e) {
		console.warn("[render] composer dispose", e);
	}
}
//#endregion
//#region .research/plataformgame/src/engine/loop.js
function Kp({ step: e, render: t, fixedDt: n = 1 / 120, maxFrame: r = .1 }) {
	let i = 0, a = -1, o = 0, s = !0, c = {
		paused: !1,
		speed: 1,
		timeScale: 1,
		hitstopT: 0,
		capHz: 0,
		noInterp: !1,
		frameMs: 16.7,
		fps: 60,
		hitstop(e) {
			c.hitstopT = Math.max(c.hitstopT, e);
		},
		stop() {
			s = !1, cancelAnimationFrame(o);
		}
	}, l = 0, u = 0;
	function d(f) {
		if (!s) return;
		o = requestAnimationFrame(d);
		let p = (typeof f == "number" ? f : performance.now()) / 1e3;
		if ((a < 0 || p < a) && (a = p), c.capHz && p - a < 1 / c.capHz - .002) return;
		let m = Math.max(0, Math.min(r, p - a));
		if (a = p, c.frameMs = m * 1e3, l += m, u++, l > .5 && (c.fps = u / l, l = 0, u = 0), !c.paused) {
			c.hitstopT > 0 && (c.hitstopT -= m, m = 0), i += m * c.timeScale * c.speed;
			let t = 0;
			for (; i >= n && t < 12;) if (e(n), i -= n, t++, c.paused) {
				i = 0;
				break;
			}
			t >= 12 && (i = 0);
		}
		t(c.paused || c.noInterp ? 1 : i / n, m);
	}
	return o = requestAnimationFrame(d), c;
}
//#endregion
//#region production/mara-demo-level.js
var qp = new class {
	constructor(e, t) {
		this.w = e, this.h = t, this.g = Array.from({ length: t }, () => Array(e).fill(".")), this.movers = [], this.props = [], this.lianas = [], this.slabs = [], this.reaches = [], this.moorings = [], this.boss = null, this.seals = [];
	}
	put(e, t, n) {
		return e >= 0 && e < this.w && t >= 0 && t < this.h && (this.g[this.h - 1 - t][e] = n), this;
	}
	get(e, t) {
		return this.g[this.h - 1 - t]?.[e];
	}
	ground(e, t, n, r = "#") {
		for (let i = e; i <= t; i++) for (let e = 0; e < n; e++) this.put(i, e, r);
		return this;
	}
	rect(e, t, n, r, i = "#") {
		for (let a = e; a <= n; a++) for (let e = t; e <= r; e++) this.put(a, e, i);
		return this;
	}
	clear(e, t, n, r) {
		return this.rect(e, t, n, r, ".");
	}
	plank(e, t, n) {
		for (let r = e; r <= t; r++) this.put(r, n, "=");
		return this;
	}
	coins(e, t, n) {
		for (let r = e; r <= t; r++) this.put(r, n, "o");
		return this;
	}
	column(e, t, n, r = 1) {
		for (let i = t; i <= n; i += r) this.put(e, i, "o");
		return this;
	}
	arc(e, t, n, r) {
		let i = t - e;
		for (let t = 0; t <= i; t++) {
			let a = t / i;
			this.put(e + t, Math.round(n + Math.sin(a * Math.PI) * r), "o");
		}
		return this;
	}
	stairs(e, t, n, r = 1, i = "%") {
		for (let a = 0; a < n; a++) for (let n = 0; n <= a; n++) this.put(e + a * r, t + n, i);
		return this;
	}
	mover(e, t, n, { dx: r = 0, dy: i = 0, period: a = 4, phase: o = 0 } = {}) {
		return this.put(e, t - 1, "H"), this.movers.push({
			x: e,
			y: t,
			w: n,
			dx: r,
			dy: i,
			period: a,
			phase: o
		}), this;
	}
	liana(e, t, n, { sway: r = 3, swing: i = 0, period: a = 0, phase: o = 0, fray: s = 0 } = {}) {
		return this.put(e, t, "L"), this.lianas.push({
			x: e,
			y: t,
			len: n,
			sway: r,
			swing: i,
			period: a,
			phase: o,
			fray: s
		}), this;
	}
	slab(e, t, n = 2, { delay: r = 0, reset: i = 0, link: a = 0 } = {}) {
		for (let r = 0; r < n; r++) this.put(e + r, t, ":");
		let o = {
			x: e,
			y: t,
			w: n
		};
		return r && (o.delay = r), i && (o.reset = i), a && (o.link = a), this.slabs.push(o), this;
	}
	slabRun(e, t, n, r = {}) {
		for (let i = e; i <= t; i++) this.slab(i, n, 1, r);
		return this;
	}
	river(e, t, n, { u: r = 2.5, kind: i = "deep", bed: a = !0, ashore: o = null } = {}) {
		let s = {
			x0: e,
			x1: t,
			deck: n,
			u: r,
			kind: i
		};
		return o && (s.ashore = o), this.reaches.push(s), a && this.rect(e, 0, t, i === "shallow" ? n - 2 : n - 5), this;
	}
	dock(e, t, n = 4, { keep: r = !1 } = {}) {
		this.put(e, t - 1, "D");
		let i = {
			x: e,
			deck: t,
			w: n
		};
		return r && (i.keep = !0), this.moorings.push(i), this;
	}
	bossRect(e, t, n, r) {
		return this.rect(e, t, n, r, "&");
	}
	warden(e, t, n) {
		return this.put(e, t, "W"), this.boss = {
			x: e,
			y: t,
			...n
		}, this;
	}
	seal(e, t, { time: n = 0, blocks: r = [] } = {}) {
		this.put(e, t, "@");
		let i = {
			x: e,
			y: t,
			blocks: r.map((e) => ({ ...e }))
		};
		n && (i.time = n);
		for (let e of i.blocks) for (let t = Math.min(e.x0, e.x1); t <= Math.max(e.x0, e.x1); t++) for (let n = Math.min(e.y0, e.y1); n <= Math.max(e.y0, e.y1); n++) this.put(t, n, e.lit ? "." : "+");
		return this.seals.push(i), this;
	}
	prop(e, t, n, r, i = 1, a = 0, o = {}) {
		return this.props.push({
			name: e,
			x: t,
			y: n,
			z: r,
			s: i,
			ry: a,
			...o
		}), this;
	}
	toRows() {
		return this.g.map((e) => e.join(""));
	}
}(45, 16);
qp.ground(0, 10, 3), qp.put(4, 3, "S").put(8, 3, ">"), qp.coins(6, 7, 3), qp.ground(11, 13, 2), qp.ground(14, 24, 4), qp.arc(10, 15, 4, 2), qp.put(18, 4, "K"), qp.coins(20, 22, 4), qp.ground(25, 27, 5), qp.ground(28, 44, 6), qp.coins(27, 27, 7).coins(29, 32, 7), qp.put(35, 6, "G"), qp.prop("ruin_arch", 4.5, 3, -3.1, 1.08, .12), qp.prop("temple_stepped", .6, 0, -11, .4, -.22), qp.prop("ruin_pillar_a", 17.5, 2.2, -4, .64, .2), qp.prop("ruin_arch", 36.5, 5.8, -4, .84, -.12), qp.prop("ruin_pillar_b", 39, 4.6, -3.1, .6, .4);
var Jp = {
	id: "portfolio-threshold",
	name: "El umbral de la selva",
	seed: 8429,
	time: 90,
	map: qp.toRows(),
	props: qp.props
};
//#endregion
//#region production/mara-demo-engine.js
async function Yp(e, t) {
	let n = e.parentElement, r = Wp({
		canvas: e,
		tier: "low",
		preserveDrawingBuffer: !0
	}), i = /* @__PURE__ */ new Map(), a = /* @__PURE__ */ new Set(), o = (e) => [...i.values()].includes(e), s = {
		held: o,
		pressed: (e) => a.delete(e),
		axisX: () => Number(o("right")) - Number(o("left")),
		lastDevice: "keyboard"
	}, c = new Cp({
		renderer: r.renderer,
		R: r,
		input: s,
		difficulty: {
			preset: "explorer",
			assists: {
				guideTrail: !1,
				pitRescue: !1,
				helpOffers: !1
			}
		}
	}), l, u = !1, d = 1, f = !1, p = !1, m = !1, h = r.render;
	r.render = (e, t) => {
		f && c.hero && (c.hero.root.visible = !1, c.heroShadow.visible = !1), h(e, t);
	};
	function g() {
		n.clientWidth && n.clientHeight && (r.resize(n.clientWidth, n.clientHeight), c.resize(n.clientWidth, n.clientHeight), c.camera.setBands({ bottom: matchMedia("(pointer: coarse)").matches ? .2 : 0 }), c.camera.snap(c.player, c.level));
	}
	try {
		await c.load(Jp), g();
	} catch (e) {
		throw c.scene && c.dispose(), r.renderer.dispose(), r.renderer.forceContextLoss(), e;
	}
	let _ = c.level.start, v = c.player, y = {
		...v,
		facing: 1
	};
	function b(e, { redraw: t = !1, hidden: n = !1 } = {}) {
		if (m || !t && d === e && n === f) return;
		d = e, f = n;
		let r = e * e;
		v.x = v.px = _.x - .35 * (1 - e), v.y = v.py = _.y + 5.25 * (1 - r), v.vy = e === 1 ? 0 : -5 - 11 * e, v.grounded = e === 1, v.facing = 1, y.y = _.y + 1.65 * (1 - r), c.camera.snap(y, c.level);
		let i = Math.min(6.5, c.camera.halfW * .67) * (1 - I.smoothstep(e, .24, 1));
		for (let e of [c.camera.pose0, c.camera.pose1]) e.p.x -= i, e.l.x -= i;
		c.render(1, 1 / 60);
	}
	function x(e) {
		let t = c.camera.cam;
		t.updateMatrixWorld();
		let n = e.clone().project(t), r = (n.x + 1) / 2, i = (1 - n.y) / 2;
		return n.copy(e).add(new B(0, 1.72, 0)).project(t), {
			x: r,
			y: i,
			height: i - (1 - n.y) / 2
		};
	}
	function S() {
		return y.y = _.y, c.camera.snap(y, c.level), x(new B(_.x, _.y, 0));
	}
	function C() {
		u = !1, i.clear(), a.clear(), l?.stop(), l = void 0;
	}
	return new ResizeObserver(() => {
		g(), m ? u || c.render(1, 0) : b(d, {
			redraw: !0,
			hidden: f
		});
	}).observe(n), b(1, { redraw: !0 }), {
		drop: b,
		landingFrame: S,
		departureFrame() {
			return {
				...x(c.hero.root.position),
				facing: v.facing
			};
		},
		showActor(e) {
			f = !e, c.render(1, 0);
		},
		start() {
			u || p || (m || b(1, { redraw: !0 }), m = u = !0, l = Kp({
				step: (e) => c.step(e),
				render(e, n) {
					c.render(e, n), c.state === "clear" && c.clearT >= 1.18 && (p = !0, C(), t());
				}
			}), c.loop = l);
		},
		stop: C,
		control(e, t, n) {
			u && (n ? (o(t) || a.add(t), i.set(e, t)) : i.delete(e));
		}
	};
}
//#endregion
export { Yp as openLevel };
