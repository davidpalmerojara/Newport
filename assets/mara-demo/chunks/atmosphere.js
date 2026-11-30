import { Hn as e, Ht as t, I as n, J as r, Lt as i, R as a, U as o, Un as s, V as c, Wn as l, Xn as u, Yn as d, br as f, c as p, g as m, gt as h, j as g, k as _, l as v, lr as y, t as b, vr as x, vt as S, yr as C, yt as w } from "./palette.js";
import { n as T } from "./three.module.js";
import { r as E, t as D } from "./tilemap.js";
import { o as O } from "./GLTFLoader.js";
import { a as k, o as A } from "./materials.js";
import { a as j, c as M, i as N, n as ee, o as P, r as te, s as ne, t as re } from "./fogJungle.js";
import { assetBounds as F, hasAsset as I } from "./assets.js";
import { n as ie, r as L, t as R } from "./rays.js";
//#region .research/plataformgame/src/render/env/waterJungle.js
var z = 20, B = 20, V = 8, H = "\nvarying vec3 vWPos;\n#include <fog_pars_vertex>\nvoid main() {\n  vec4 world = modelMatrix * vec4(position, 1.0);\n  vWPos = world.xyz;\n  vec4 mvPosition = viewMatrix * world;\n  gl_Position = projectionMatrix * mvPosition;\n  #include <fog_vertex>\n}", U = `
#define MAX_BOX ${z}
#define MAX_CIRC ${B}
#define MAX_POOLS ${V}
uniform vec4 uPools[MAX_POOLS];  // god-ray landings: x, z, half width, intensity
uniform int uNPools;
uniform float uTime;
uniform vec4 uBoxes[MAX_BOX];   // x0, z0, x1, z1
uniform float uBoxR[MAX_BOX];   // corner radius
uniform vec4 uCircs[MAX_CIRC];  // x, z, r, kind
uniform int uNBox, uNCirc;
uniform vec3 uDeep, uMid, uShallow, uReflCanopy, uReflMist, uFoam, uSunGlow, uSunCore, uWarmSky;
uniform vec3 uSun;
uniform float uDetail, uLowMist;
uniform vec3 uMistCool, uMistWarm;
varying vec3 vWPos;
#include <fog_pars_fragment>
${j}
float sminw(float a, float b, float k) { float h = clamp(0.5 + 0.5 * (b - a) / k, 0.0, 1.0); return mix(b, a, h) - k * h * (1.0 - h); }
float boxDist(vec2 p, vec4 b, float r) {
  vec2 c = (b.xy + b.zw) * 0.5, e = (b.zw - b.xy) * 0.5;
  r = min(r, min(e.x, e.y));
  vec2 q = abs(p - c) - (e - r);
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
}
// returns x = distance to any shore, y = churn weight (waterfall bases)
vec2 shore(vec2 p) {
  float d = 1e4, churn = 0.0;
  for (int i = 0; i < MAX_BOX; i++) { if (i >= uNBox) break; d = sminw(d, boxDist(p, uBoxes[i], uBoxR[i]), 0.35); }
  for (int i = 0; i < MAX_CIRC; i++) {
    if (i >= uNCirc) break;
    vec4 c = uCircs[i];
    float dc = length((p - c.xy) * vec2(1.0, 1.25)) - c.z;
    if (c.w > 0.5) { churn = max(churn, 1.0 - smoothstep(0.0, c.z * 2.2 + 2.0, dc)); d = sminw(d, dc, 0.35); }
    else d = sminw(d, dc + (evn(p * 0.55 + c.xy * 0.37) - 0.5) * min(c.z, 3.0) * 0.45, 0.35);   // never a perfect ellipse
  }
  return vec2(d, churn);
}
vec2 rippleGrad(vec2 p, float t) {
  vec2 g = vec2(0.0), k;
  k = vec2(0.9, 0.35);  g += 0.09 * k * cos(dot(k, p) + t * 1.3);
  k = vec2(-0.45, 1.3); g += 0.07 * k * cos(dot(k, p) + t * 1.7);
  k = vec2(1.9, -0.8);  g += 0.05 * k * cos(dot(k, p) - t * 2.3);
  k = vec2(0.6, 2.6);   g += 0.04 * k * cos(dot(k, p) + t * 2.9);
  k = vec2(-2.7, 1.2);  g += 0.03 * k * cos(dot(k, p) - t * 3.4);
  vec2 q = p * vec2(0.9, 1.6) + vec2(t * 0.15, -t * 0.05);
  g += (vec2(evn(q), evn(q + 17.3)) - 0.5) * 0.12;
  return g;
}
// expanding drip/insect rings on a sparse cell grid
float drips(vec2 p, float t) {
  vec2 cp = p / 3.2;
  vec2 ci = floor(cp);
  vec2 cf = fract(cp);
  float h = eh21(ci + 3.7);
  float period = 3.0 + h * 4.0;
  float ph = fract(t / period + h * 9.1);
  vec2 c0 = 0.25 + 0.5 * eh22(ci + floor(t / period + h * 9.1));
  float r = length((cf - c0) * vec2(1.0, 1.6)) * 3.2;
  float rad = ph * 1.4;
  float ring = smoothstep(0.08, 0.0, abs(r - rad)) * (1.0 - ph) * step(0.45, h);
  return ring;
}
void main() {
  vec2 p = vWPos.xz;
  float t = uTime;
  vec3 toCam = cameraPosition - vWPos;
  float dist = length(toCam);
  vec3 V = toCam / dist;
  float detail = (1.0 - smoothstep(35.0, 110.0, dist)) * uDetail;

  vec2 sh = shore(p);
  float d = sh.x, churn = sh.y;
  float wob = evn(p * 0.6 + vec2(t * 0.2, -t * 0.15)) * 2.0 - 1.0;
  float dw = d + wob * 0.25 + (evn(p * 0.23 + 4.1) - 0.5) * 0.5;   // low-frequency wander: no ruled edges

  // ripples bend the surface; fade with distance (and flatten near foam)
  vec2 g = rippleGrad(p, t) * mix(0.12, 0.32, detail);
  g += (vec2(evn(p * 2.3 + t * 0.6), evn(p * 2.3 - t * 0.5 + 9.0)) - 0.5) * churn * 0.9;
  vec3 N = normalize(vec3(-g.x, 1.0, -g.y));

  // --- body colour: dark jade, shallow teal only in a thin band at the shores
  vec3 col = mix(uShallow, uMid, smoothstep(0.05, 1.6, dw));
  col = mix(col, uDeep, smoothstep(1.2, 7.0, dw));
  col *= 0.9 + 0.2 * evn(p * 0.05 + 3.0);

  // --- planar reflection approximation (no extra pass)
  // near water mirrors the DARK canopy silhouettes standing over it (trunks = vertical streaks, crowns = blobs);
  // only far, grazing water may pick up the pale mist; sky gaps are rare, narrow and warm only near the sun column.
  vec3 R = reflect(-V, N);
  float re = R.y;
#ifdef WATER_LITE
  float trunk = evn(vec2(p.x * 0.35 + R.x * 4.0, p.y * 0.02 + re * 3.0));
#else
  float trunk = efbm3(vec2(p.x * 0.35 + R.x * 4.0, p.y * 0.02 + re * 3.0));
#endif
  vec3 canopy = uReflCanopy * (0.45 + 0.75 * smoothstep(0.35, 0.75, trunk));
  float farW = smoothstep(45.0, 120.0, dist);
  float gaps = smoothstep(0.7, 0.85, evn(vec2(p.x * 0.12 + R.x * 2.0, re * 5.0 + 1.3))) * (0.35 + 0.65 * farW);
  vec2 rxz = normalize(R.xz + 1e-5), sxz = normalize(uSun.xz);
  float sunAz = pow(max(dot(rxz, sxz), 0.0), 120.0);
  canopy = mix(canopy, mix(uReflMist * 0.8, uWarmSky, sunAz), gaps * 0.4);
  vec3 mistR = mix(uReflMist, uWarmSky, sunAz * 0.5);
  vec3 refl = mix(canopy, mistR, (1.0 - smoothstep(0.0, 0.06, re)) * farW);
  float ndv = clamp(dot(N, V), 0.0, 1.0);
  float fres = 0.2 + 0.7 * pow(1.0 - ndv, 4.0);
  col = mix(col, refl, fres);

  // --- dappled canopy light (scrolling leaf-shadow cookie) — only a gentle warm lift on the near water
  float dap = smoothstep(0.55, 0.75, evn(p * vec2(0.42, 0.7) + vec2(t * 0.03, -t * 0.02)) * 0.7 + evn(p * 1.3 - t * 0.05) * 0.3);
  col += uSunGlow * dap * 0.035 * detail;

  // never lighter than ~0.55 display value outside the glint band / light pools (linear ≈ 0.26)
  {
    float mx = max(col.r, max(col.g, col.b));
    col *= min(1.0, 0.26 / max(mx, 1e-4));
  }

  // --- god-ray light pools (critic r3 #4): NOT a fill — additive warm light that only rides the ripple crests
  // (so the existing water detail shows through), with a soft, noise-broken edge; the glitter below does the rest
  float pool = 0.0;
  for (int i = 0; i < MAX_POOLS; i++) {
    if (i >= uNPools) break;
    vec4 q = uPools[i];
    vec2 dq = (p - q.xy) / vec2(q.z * 1.25 + 0.4, q.z * 0.7 + 0.8);
    float e = dot(dq, dq) + (efbm3(p * 0.9 + vec2(t * 0.08, 0.0)) - 0.5) * 0.9;
    pool = max(pool, (1.0 - smoothstep(0.2, 1.0, e)) * q.w);
  }
  {
    float crest = smoothstep(0.08, 0.22, dot(g, normalize(vec2(-0.6, 0.8))) + (evn(p * 3.1 - t * 0.4) - 0.5) * 0.18);
    col += uSunCore * pool * (0.008 + 0.06 * crest);   // pale gold on the crests only (tan fill read as sand)
  }

  // --- sun column + glints: narrow and bright under the sun, sparkling inside the light pools
  // (the column is mostly glitter: a continuous band read as a beige plank floor at x6 — critic r2 #6)
  float column = pow(max(dot(rxz, sxz), 0.0), 900.0) * smoothstep(0.5, 0.05, re);
  float lobe = pow(max(dot(R, uSun), 0.0), 600.0);
  col += uSunGlow * (column * 0.07 + lobe * 0.35);
  {
    vec2 sp = p / vec2(0.55, 0.3);
    vec2 ci = floor(sp), cf = fract(sp) - 0.5;
    float hr = eh21(ci);
    vec2 dd = cf - (eh22(ci + 7.7) - 0.5) * 0.5;
    float tw = pow(max(0.0, sin(t * (1.5 + 2.5 * hr) + hr * 60.0)), 12.0);
    float star = max(0.0, 1.0 - length(dd * vec2(1.0, 2.2)) * 5.0);
    float resolve = smoothstep(2.0, 6.0, 1.0 / max(fwidth(sp.y), 1e-4));
    col += uSunCore * star * tw * resolve * (column * 5.0 + lobe * 3.0 + pool * 1.6 + 0.03 * detail);
  }

  // --- drip rings (near-mid only)
#ifndef WATER_LITE
  float dr = drips(p, t) * detail * smoothstep(0.8, 2.0, dw);
  col = mix(col, uReflMist, dr * 0.35);
#endif

  // --- foam: contact line + broken offshore line + churn at waterfall bases
  float aa = max(fwidth(dw), 1e-3);
  float lap = 0.18 + 0.1 * sin(t * 1.4 + wob * 2.0);
  // contact line: a broken band hugging the (wobbled) footprint, fading under the waterfall churn
  float foamA = (1.0 - smoothstep(lap - aa * 1.5, lap + aa * 1.5 + 0.06, dw)) * smoothstep(-0.45, -0.1, dw);   // a band, never a filled disc
  foamA *= smoothstep(0.34, 0.54, evn(p * 1.6 + vec2(t * 0.12, -t * 0.05)) * 0.75 + evn(p * 4.3 - t * 0.2) * 0.25);
  foamA *= 1.0 - smoothstep(0.12, 0.5, churn);
  foamA *= mix(0.45, 0.7, detail);   // r5: softer (the low-tier ring around islets read as a white outline)
  // offshore ring: faint, only 30-40 % of it survives, dim (never a drawn target outline); none on low
  float foamB = 0.0;
#ifndef WATER_LITE
  float rB = 0.75 + 0.15 * sin(t * 0.9 + p.x * 0.3) + 0.12 * wob;
  foamB = (1.0 - smoothstep(0.05, 0.1 + aa, abs(dw - rB))) * smoothstep(0.6, 0.7, evn(p * 0.8 + vec2(t * 0.1, 0.0)) * 0.7 + evn(p * 2.6 - t * 0.15) * 0.3);
  foamB *= 1.0 - smoothstep(0.1, 0.4, churn);
#endif
  float glow = (1.0 - smoothstep(0.0, 0.9, dw)) * smoothstep(-0.6, 0.0, dw) * 0.22;
  vec2 cp = p * 1.4 + vec2(0.0, t * 0.9);
  float churnN = churn > 0.001 ? efbm3(cp) : 0.0;
  float foamC = smoothstep(0.62 - churn * 0.35, 0.7 - churn * 0.35, churnN) * churn;
  float rings = churn * smoothstep(0.1, 0.0, abs(fract(d * 0.35 - t * 0.35) - 0.5) - 0.38) * 0.7;
  col = mix(col, mix(uShallow, uFoam, 0.4), glow * detail);
  col = mix(col, uFoam * 0.45, foamB * 0.35 * detail);        // ≤ 0.7 display value, 0.35 opacity
  col = mix(col, uFoam * 0.72, foamA);                         // contact line: soft off-white, never a UI stroke
  float foam = clamp(max(foamC, rings), 0.0, 1.0);
  col = mix(col, uFoam, foam * mix(0.55, 0.92, detail));

  // --- mist lying on the water: a continuous view-depth term (replaces the vertical bands: no seams)
  {
    float md = smoothstep(16.0, 85.0, dist);
    float patchy = efbm3(p * vec2(0.045, 0.09) + vec2(t * 0.012, -t * 0.004));
    float m = md * mix(0.35, 1.0, smoothstep(0.3, 0.75, patchy)) * uLowMist;
    vec3 v = -V;
    float s = max(dot(v, uSun), 0.0);
    // gold only right under the sun, and a pale luminous gold-jade, never a tan fill (critic r4: sand reflections)
    float warm = clamp(pow(s, 60.0) * 0.5 + pool * 0.35, 0.0, 1.0);
    col = mix(col, mix(uMistCool, uMistWarm, warm), m);
  }

  gl_FragColor = vec4(col, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
#ifdef USE_FOG
  // aerial perspective on the water with a COOLER haze than the air (the warm in-scatter is kept for the air)
  {
    // r3: the cool (distance-graded teal) half of the in-scatter, only a quarter of the warm cone (khaki)
    vec3 coolF = mix(linearToOutputTexel(vec4(JF_MID_COL, 1.0)).rgb, fogColor, smoothstep(45.0, 150.0, vFogDepth));
    // pass2 r2: the near water read as saturated cyan (hue ≈180°, sat 0.7) — pull the water's haze toward jade
    coolF *= vec3(0.92, 1.0, 0.82);
    vec3 fc = mix(coolF, jfColor(vFogWorld), 0.12);
    gl_FragColor.rgb = mix(gl_FragColor.rgb, fc, jfAmount(vFogWorld, vFogDepth) * 0.9);
  }
#endif
}`;
function ae(t = {}) {
	let n = t.waterY ?? -3.2, r = t.zNear ?? 6, a = t.zFar ?? -560, o = t.width ?? 1200, s = new i(o, r - a, 4, 8);
	s.rotateX(-Math.PI / 2), s.translate(0, 0, (r + a) / 2);
	let c = (e) => new m(e), l = [], u = [];
	for (let e = 0; e < z; e++) l.push(new f(1e5, 1e5, 1e5, 1e5));
	for (let e = 0; e < B; e++) u.push(new f(1e5, 1e5, .1, 0));
	let d = y.merge([T.fog, {
		uBoxes: { value: [] },
		uCircs: { value: [] },
		uNBox: { value: 0 },
		uNCirc: { value: 0 },
		uPools: { value: [] },
		uNPools: { value: 0 },
		uDeep: { value: c(N.waterDeep) },
		uMid: { value: c(N.waterMid) },
		uShallow: { value: c(N.waterShallow) },
		uReflCanopy: { value: c(N.waterReflCanopy) },
		uReflMist: { value: c(N.waterReflMist) },
		uFoam: { value: c(N.foam) },
		uSunGlow: { value: c(N.sunGlow) },
		uSunCore: { value: c(N.sunCore) },
		uWarmSky: { value: c(14673586) },
		uSun: { value: P.clone() },
		uDetail: { value: t.tier === "low" ? .6 : 1 },
		uLowMist: { value: t.lowMist ?? .3 },
		uMistCool: { value: c(N.waterMist ?? N.mistCool) },
		uMistWarm: { value: c(14281924) },
		uBoxR: { value: [] }
	}]);
	d.uTime = k.uTime, d.uBoxes.value = l;
	let p = Array(z).fill(.3);
	d.uBoxR.value = p, d.uCircs.value = u;
	let h = [];
	for (let e = 0; e < V; e++) h.push(new f(1e5, 1e5, 1, 0));
	d.uPools.value = h;
	let g = [], _ = new e({
		name: "JungleWater",
		uniforms: d,
		vertexShader: H,
		fragmentShader: U,
		fog: !0,
		defines: t.tier === "low" ? { WATER_LITE: 1 } : {}
	}), v = new w(s, _);
	v.name = "env-water", v.position.y = n, v.frustumCulled = !1;
	let b = [], x = [], S = t.tier === "low" ? 10 : z, C = t.tier === "low" ? 10 : B, E = NaN, D = {
		mesh: v,
		material: _,
		addShoreBox(e, t, n, r, i = .3) {
			b.push({
				x0: e,
				z0: t,
				x1: n,
				z1: r,
				r: i,
				cx: (e + n) / 2
			}), E = NaN;
		},
		addShoreCircle(e, t, n, r = 0) {
			x.push({
				x: e,
				z: t,
				r: n,
				kind: r,
				cx: e
			}), E = NaN;
		},
		setPools(e) {
			g = e.slice(), E = NaN;
		},
		visiblePools: [],
		update(e) {
			if (v.position.x = Math.round(e / 4) * 4, Math.abs(e - E) < 1) return;
			E = e;
			let t = g.filter((t) => Math.abs(t.x - e) < 40 + Math.max(0, -t.z) * .75).sort((t, n) => Math.abs(t.x - e) - Math.abs(n.x - e)).slice(0, V);
			for (let e = 0; e < V; e++) {
				let n = t[e];
				n ? h[e].set(n.x, n.z, n.w, n.i) : h[e].set(1e5, 1e5, 1, 0);
			}
			d.uNPools.value = t.length, D.visiblePools = t;
			let n = (t, n, r) => n > e - 26 - Math.max(0, -r) * .75 && t < e + 26 + Math.max(0, -r) * .75, r = (t, n) => Math.abs(t.cx - e) - Math.abs(n.cx - e), i = b.filter((e) => n(e.x0, e.x1, e.z1)).sort(r).slice(0, S);
			i.forEach((e, t) => {
				l[t].set(e.x0, e.z0, e.x1, e.z1), p[t] = e.r;
			}), d.uNBox.value = i.length;
			let a = x.filter((e) => n(e.x - e.r, e.x + e.r, e.z)).sort(r).slice(0, C);
			a.forEach((e, t) => u[t].set(e.x, e.z, e.r, e.kind)), d.uNCirc.value = a.length;
		},
		dispose() {
			s.dispose(), _.dispose();
		}
	};
	return D;
}
//#endregion
//#region .research/plataformgame/src/render/env/waterDressing.js
var W = (e) => new m(e);
function G(e, t) {
	let n = e.attributes.position, r = new Float32Array(n.count * 3), i = new m();
	for (let e = 0; e < n.count; e++) t(n.getX(e), n.getY(e), n.getZ(e), i), r[e * 3] = i.r, r[e * 3 + 1] = i.g, r[e * 3 + 2] = i.b;
	return e.setAttribute("color", new p(r, 3)), e;
}
function K() {
	let e = .45, t = [
		0,
		.02,
		0
	], r = [], i = [], a = [];
	for (let t = 0; t <= 18; t++) {
		let n = e / 2 + t / 18 * (Math.PI * 2 - e);
		i.push([
			Math.cos(n) * .62,
			.015,
			Math.sin(n) * .62
		]), a.push([
			Math.cos(n),
			.05 + .02 * Math.sin(n * 5),
			Math.sin(n)
		]);
	}
	for (let e of i) t.push(...e);
	for (let e of a) t.push(...e);
	for (let e = 0; e < 18; e++) {
		r.push(0, 1 + e + 1, 1 + e);
		let t = 1 + e, n = 1 + e + 1, i = 20 + e, a = 20 + e + 1;
		r.push(t, n, i, n, a, i);
	}
	let o = new v();
	o.setAttribute("position", new n(t, 3)), o.setIndex(r), o.computeVertexNormals();
	let s = W(1325602), c = W(2841134), l = W(5603124);
	return G(o.toNonIndexed(), (e, t, n, r) => {
		let i = Math.hypot(e, n), a = Math.abs(Math.cos(Math.atan2(n, e) * 4.5)) ** 12;
		r.copy(c).lerp(l, Math.min(1, i * .8)).lerp(s, a * .35 + (i < .1 ? .5 : 0));
	});
}
function q() {
	let e = [], t = new u(.2, 6, 4, 0, Math.PI * 2, 0, Math.PI / 2);
	t.scale(.55, 1.5, 1), t.translate(0, 0, .12);
	for (let n = 0; n < 2; n++) {
		let r = n ? 6 : 8;
		for (let i = 0; i < r; i++) {
			let a = t.clone();
			a.rotateX(n ? -.35 : -.9), a.rotateY(i / r * Math.PI * 2 + n * .3), n && a.scale(.8, .9, .8), e.push(a.toNonIndexed());
		}
	}
	let n = new u(.07, 6, 4);
	n.translate(0, .08, 0), e.push(n.toNonIndexed());
	for (let t of e) for (let e of Object.keys(t.attributes)) e !== "position" && e !== "normal" && t.deleteAttribute(e);
	let r = O(e, !1), i = W(b.flowerMagenta), a = W(b.flowerWhite), o = W(b.flowerYellow);
	return G(r, (e, t, n, r) => {
		Math.hypot(e, n) < .075 && t > .04 ? r.copy(o) : r.copy(a).lerp(i, h.clamp(t / .3, 0, 1) * .85);
	});
}
function oe() {
	let e = new s();
	e.moveTo(0, 0), e.bezierCurveTo(.25, .22, .7, .2, 1, 0), e.bezierCurveTo(.7, -.2, .25, -.22, 0, 0);
	let t = new l(e, 5);
	return t.rotateX(-Math.PI / 2), t.translate(-.5, .01, 0), t.computeVertexNormals(), G(t.toNonIndexed(), (e, t, n, r) => r.setRGB(1, 1, 1).multiplyScalar(.85 + .15 * (e + .5)));
}
function se() {
	let e = [], t = M(5);
	for (let n = 0; n < 9; n++) {
		let n = 1.1 + t() * 1.3, r = .07 + t() * .04, a = new i(r, n, 1, 4);
		a.translate(0, n / 2, 0);
		let o = a.attributes.position, s = (t() - .3) * .5;
		for (let e = 0; e < o.count; e++) {
			let t = o.getY(e) / n;
			o.setX(e, o.getX(e) * (1 - t * .9) + s * t * t * n * .5);
		}
		a.rotateY(t() * Math.PI), a.translate((t() - .5) * .5, 0, (t() - .5) * .4), a.computeVertexNormals(), e.push(a.toNonIndexed());
	}
	for (let t of e) for (let e of Object.keys(t.attributes)) e !== "position" && e !== "normal" && t.deleteAttribute(e);
	let n = O(e, !1), r = W(1853994), a = W(5016116), o = W(13157482);
	return G(n, (e, t, n, i) => {
		let s = Math.min(1, t / 2.2);
		i.copy(r).lerp(a, Math.min(1, s * 2)).lerp(o, Math.max(0, s - .55) * 1.6);
	});
}
function J(e, { amp: t = .05, drift: n = 0 } = {}) {
	let r = A(e), i = r.onBeforeCompile;
	r.onBeforeCompile = (e) => {
		i(e), e.uniforms.uTime = k.uTime, e.vertexShader = e.vertexShader.replace("#include <common>", "#include <common>\nuniform float uTime;").replace("#include <project_vertex>", `
vec4 mvPosition = vec4(transformed, 1.0);
#ifdef USE_INSTANCING
  mvPosition = instanceMatrix * mvPosition;
  vec3 ip = instanceMatrix[3].xyz;
  float ph = ip.x * 0.37 + ip.z * 0.61;
  mvPosition.x += sin(uTime * 0.5 + ph) * ${n.toFixed(3)} + sin(uTime * 1.7 + ph * 3.0) * ${t.toFixed(3)} * max(position.y, 0.0);
  mvPosition.z += cos(uTime * 0.4 + ph) * ${(n * .6).toFixed(3)};
  mvPosition.y += sin(uTime * 1.1 + ph * 2.0) * 0.015;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`);
	};
	let a = r.customProgramCacheKey();
	return r.customProgramCacheKey = () => `${a}-sway-${t}-${n}`, r;
}
function ce(e) {
	let n = e.waterY ?? -3.2, i = e.tier ?? "high", a = M(e.seed ?? 11), o = new c();
	o.name = "env-water-dressing";
	let s = i === "low" ? .45 : i === "med" ? .75 : 1, l = new S(), u = new t(), d = new g(), f = new C(), p = new C(), m = (t, n, r = .4) => e.boxes.some((e) => t > e.x0 - r && t < e.x1 + r && n > e.z0 - r && n < e.z1 + r) || e.circles.some((e) => Math.hypot(t - e.x, n - e.z) < e.r + r + (e.kind ? 2.5 : 0)), h = [], _ = [], v = Math.round((e.xMax - e.xMin) / 9 * s), y = [...e.boxes.map((e) => ({
		x: e.x0 + a() * (e.x1 - e.x0),
		z: e.z0 - 1.2 - a() * 1.5
	})), ...e.circles.filter((e) => !e.kind).map((e) => ({
		x: e.x + (a() - .5) * e.r * 2,
		z: e.z + e.r + .8
	}))];
	for (let t = 0; t < v; t++) {
		let t = y.length && a() < .7 ? y[Math.floor(a() * y.length)] : null, n = t ? t.x : e.xMin + a() * (e.xMax - e.xMin), r = t ? t.z : -4 - a() ** 1.4 * 26, i = 3 + Math.floor(a() * 9);
		for (let e = 0; e < i; e++) {
			let e = n + (a() - .5) * 3.2, t = r + (a() - .5) * 2.2;
			if (m(e, t)) continue;
			let i = .28 + a() ** 2 * .55;
			h.push({
				x: e,
				z: t,
				s: i,
				ry: a() * Math.PI * 2
			}), a() < .12 && _.push({
				x: e + .05,
				z: t,
				s: .8 + a() * .5
			});
		}
	}
	let b = new r(K(), J({
		vertexColors: !0,
		rim: .12,
		sheen: .18,
		spec: .1
	}, {
		amp: 0,
		drift: .02
	}), h.length), x = [
		16777215,
		14213320,
		12108968,
		13215114,
		10464908
	].map(W);
	if (h.forEach((e, t) => {
		d.set((a() - .5) * .06, e.ry, (a() - .5) * .06), u.setFromEuler(d), l.compose(p.set(e.x, n + .01 + t * 4e-4, e.z), u, f.set(e.s, e.s, e.s)), b.setMatrixAt(t, l), b.setColorAt(t, x[a() < .5 ? 0 : 1 + Math.floor(a() * 4)]);
	}), b.receiveShadow = !0, o.add(b), _.length) {
		let e = new r(q(), J({
			vertexColors: !0,
			rim: .7,
			sheen: .1,
			emissive: 3803680,
			emissiveIntensity: .25
		}, {
			amp: 0,
			drift: .02
		}), _.length);
		_.forEach((t, r) => {
			d.set(0, a() * 6.28, 0), u.setFromEuler(d), l.compose(p.set(t.x, n + .03, t.z), u, f.setScalar(t.s)), e.setMatrixAt(r, l);
		}), o.add(e);
	}
	let w = Math.round((e.xMax - e.xMin) * 1.4 * s), T = [
		14263361,
		12083502,
		10274122,
		7313978,
		14729312
	].map(W), E = new r(oe(), J({
		vertexColors: !0,
		rim: .3,
		sheen: .2
	}, {
		amp: 0,
		drift: .35
	}), w), D = 0;
	for (let t = 0; t < w; t++) {
		let t = e.xMin + a() * (e.xMax - e.xMin), r = -3.2 - a() ** 1.2 * 30;
		if (m(t, r, .2)) continue;
		d.set(0, a() * Math.PI * 2, 0), u.setFromEuler(d);
		let i = .18 + a() * .22;
		l.compose(p.set(t, n + .012, r), u, f.set(i, i, i)), E.setMatrixAt(D, l), E.setColorAt(D, T[Math.floor(a() * T.length)]), D++;
	}
	E.count = D, o.add(E);
	let O = [];
	for (let t of e.boxes) {
		let e = Math.max(1, Math.round((t.x1 - t.x0) * .5 * s));
		for (let n = 0; n < e; n++) a() < .8 && O.push({
			x: t.x0 + a() * (t.x1 - t.x0),
			z: t.z0 - .35 - a() * .7,
			s: .6 + a() * .6
		});
	}
	for (let t of e.circles) {
		if (t.kind) continue;
		let e = Math.round(2 * s + a() * 2);
		for (let n = 0; n < e; n++) {
			let e = a() * Math.PI * 2;
			O.push({
				x: t.x + Math.cos(e) * (t.r + .3),
				z: t.z + Math.sin(e) * (t.r + .3),
				s: .7 + a() * .7
			});
		}
	}
	if (O.length && e.reeds !== !1) {
		let e = new r(se(), J({
			vertexColors: !0,
			rim: .6,
			sheen: .15,
			side: 2
		}, {
			amp: .04,
			drift: 0
		}), O.length);
		O.forEach((t, r) => {
			d.set(0, a() * 6.28, 0), u.setFromEuler(d), l.compose(p.set(t.x, n - .1, t.z), u, f.set(t.s, t.s * (.8 + a() * .5), t.s)), e.setMatrixAt(r, l);
		}), e.castShadow = !1, o.add(e);
	}
	return {
		group: o,
		counts: {
			pads: h.length,
			lotus: _.length,
			leaves: D,
			reeds: O.length
		},
		dispose() {
			o.traverse((e) => {
				e.isMesh && (e.geometry.dispose(), e.material.dispose());
			});
		}
	};
}
//#endregion
//#region .research/plataformgame/src/render/env/waterfallJungle.js
var Y = "\nvec3 wfCap(vec3 c, vec2 cap) {\n  float mx = max(c.r, max(c.g, c.b)), mn = min(c.r, min(c.g, c.b));\n  float s = mx > 1e-4 ? (mx - mn) / mx : 0.0;\n  if (s > cap.y) c = mix(vec3(mx), c, cap.y / s);\n  if (mx > cap.x) c *= cap.x / mx;\n  return c;\n}", le = "\nvarying vec2 vUv;\nvarying vec3 vWPos;\n#include <fog_pars_vertex>\nvoid main() {\n  vUv = uv;\n  vec4 world = modelMatrix * vec4(position, 1.0);\n  vWPos = world.xyz;\n  vec4 mvPosition = viewMatrix * world;\n  gl_Position = projectionMatrix * mvPosition;\n  #include <fog_vertex>\n}", ue = `
uniform float uTime, uSeed;
uniform vec2 uSize, uCap;
uniform vec3 uCore, uStreak, uFoam, uWarm;
varying vec2 vUv;
varying vec3 vWPos;
#include <fog_pars_fragment>
${j}
${Y}
void main() {
  float u = vUv.x;
  float v = 1.0 - vUv.y;                     // 0 at the lip -> 1 at the impact
  float x = (u - 0.5) * uSize.x;
  float y = v * uSize.y;
  float flow = y * 0.5 + v * v * uSize.y * 0.35 - uTime * 2.6;   // accelerating fall
  float side = abs(u - 0.5) * 2.0;

  // soft feathered sides (wobbling, a little narrower at the lip, spreading at the base)
  float en = evn(vec2(u * 4.0 + step(0.5, u) * 9.0 + uSeed, flow * 0.35));
  float edge = 0.78 + 0.16 * en + 0.06 * smoothstep(0.5, 1.0, v);
  float aa = max(fwidth(side), 1e-3) * 1.5;
  float feather = 1.0 - smoothstep(edge - 0.16 - aa, edge + aa, side);

  // strands: shorter than before (critic r3 #6: the ribbon read as a motion-blurred smear)
  float s1 = evn(vec2(x * 2.2 + uSeed, flow * 0.32));
  float s2 = evn(vec2(x * 6.5 + 13.0 + uSeed, flow * 0.7));
  float streak = s1 * 0.6 + s2 * 0.4;
  float st = smoothstep(0.42, 0.72, streak);

  // STEP BANDS: horizontal break-up fronts scrolling down with the water — a bright leading edge, then the sheet
  // thins a little behind it. Each front is broken into segments (steps) and only gently bowed, so they read as
  // water tumbling down ledges, never as ladder rungs or diagonal waves.
  float bph = flow * 0.3 + (evn(vec2(x * 0.7 + uSeed, 3.0)) - 0.5) * 0.35;
  float bid = floor(bph);
  float b = fract(bph);
  float seg = smoothstep(0.32, 0.5, evn(vec2(x * 1.6 + bid * 3.7 + uSeed, bid * 1.3)));
  float front = smoothstep(0.0, 0.035, b) * (1.0 - smoothstep(0.035, 0.28, b)) * seg;
  float thin = smoothstep(0.45, 0.95, b) * seg;
  float bandsOn = smoothstep(0.06, 0.16, v) * (1.0 - smoothstep(0.82, 0.95, v));

  // LIP: the water rolls over the rock edge (bright rounded crest), then a darker under-curl just below it
  float lipN = (s2 - 0.5) * 0.02;
  float lip = 1.0 - smoothstep(0.012, 0.05, v + lipN);
  float lipHi = exp(-pow((v + lipN - 0.018) / 0.012, 2.0));
  float underCurl = smoothstep(0.035, 0.06, v + lipN) * (1.0 - smoothstep(0.07, 0.14, v + lipN));

  // colour: dark translucent jade core, pale strands and step fronts; white only at the lip and the impact
  vec3 col = mix(uCore, uStreak, st * 0.75);
  col = mix(col, uStreak * 1.15, front * bandsOn * 0.7);
  col *= 1.0 - thin * bandsOn * 0.12;
  float mid = smoothstep(0.1, 0.3, v) * (1.0 - smoothstep(0.72, 0.9, v));
  col *= mix(1.0, 0.78, mid);                                     // the mid-section is the dimmest part
  col *= 1.0 - underCurl * 0.35;
  float impact = smoothstep(0.8, 0.97, v + (streak - 0.5) * 0.12);
  col = mix(col, uFoam, max(lip * 0.75 + lipHi * 0.25, impact * 0.9));
  // roundness + sun from the upper-left: the left flank catches warm light, the right one falls into shade
  col *= mix(0.74, 1.0, 1.0 - side * side);
  float sunSide = smoothstep(0.1, -0.9, (u - 0.5) * 2.0);
  col = mix(col, col * uWarm * 1.15, sunSide * 0.3);

  // alpha: a darker, more translucent core lets the cliff show through slightly; strands / fronts / lip / impact
  // are denser. Continuous (no holes).
  float a = mix(0.7, 0.92, st);
  a = max(a, front * bandsOn * 0.95);
  a *= 1.0 - thin * bandsOn * 0.12;
  a = max(a, max(lip, impact) * 0.95);
  a *= feather * smoothstep(0.0, 0.012, v) * (1.0 - smoothstep(0.93, 1.0, v) * 0.6);

  gl_FragColor = vec4(col, a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  #include <fog_fragment>
  // cap: the ribbon body stays dim, only the lip and the impact approach the plume's brightness
  gl_FragColor.rgb = wfCap(gl_FragColor.rgb, vec2(mix(uCap.x * 0.84, uCap.x, max(lip, impact)), uCap.y));
}`, de = "\nattribute vec4 aCard;    // corner x (-1..1), corner y (0..1), seed, size scale\nattribute vec2 aSize;    // half width, height\nvarying vec2 vUv;\nvarying vec2 vCard;\nvarying vec3 vWPos;\n#include <fog_pars_vertex>\nvoid main() {\n  vUv = vec2(aCard.x, aCard.y);\n  vCard = aCard.zw;\n  vec4 w = modelMatrix * vec4(position, 1.0);\n  vec4 mvPosition = viewMatrix * w;\n  mvPosition.xy += vec2(aCard.x * aSize.x, aCard.y * aSize.y);\n  vWPos = (inverse(viewMatrix) * mvPosition).xyz;\n  gl_Position = projectionMatrix * mvPosition;\n  #include <fog_vertex>\n}", fe = `
uniform float uTime;
uniform vec2 uCap;
uniform vec3 uCool, uWarm, uSpray;
varying vec2 vUv;
varying vec2 vCard;
varying vec3 vWPos;
#include <fog_pars_fragment>
${j}
${Y}
void main() {
  float seed = vCard.x;
  vec2 p = vUv;                                     // x -1..1, y 0..1 (bottom = water)
  float n = efbm3(vec2(p.x * 1.6 + seed * 7.0, p.y * 1.4 - uTime * 0.22 + seed));
  float n2 = evn(vec2(p.x * 4.0 - uTime * 0.1 + seed * 3.0, p.y * 3.5 - uTime * 0.5));
  // soft dome: wide at the water, billowing, fading upward
  float r = length(vec2(p.x * (1.0 + p.y * 0.2), (p.y - 0.12) * 1.25));
  float body = 1.0 - smoothstep(0.35, 1.0, r + (n - 0.5) * 0.55);
  float a = body * (0.55 + 0.45 * n2) * smoothstep(0.0, 0.08, p.y);
  // spray specks: tiny bright droplets flung up and out, strongest low on the sun side
  vec2 sp = vec2(p.x * 18.0, p.y * 12.0 - uTime * 2.4 - seed * 5.0);
  vec2 ci = floor(sp);
  float h = eh21(ci + seed * 31.0);
  vec2 f = fract(sp) - 0.5 - (eh22(ci) - 0.5) * 0.6;
  float speck = step(0.8, h) * (1.0 - smoothstep(0.05, 0.16, length(f))) * (1.0 - smoothstep(0.1, 0.7, p.y)) * body;
  // colour: cool mist, warm on the sun (left) side and where it is thin, bright spray
  float warm = smoothstep(0.6, -1.0, p.x) * 0.7 + (1.0 - body) * 0.3;
  vec3 col = mix(uCool, uWarm, clamp(warm, 0.0, 1.0));
  col = mix(col, uSpray, body * body * 0.55);        // dense, sunlit core of the plume: whitest part of the fall
  col = mix(col, uSpray, speck);
  a = clamp(a * vCard.y + speck * 0.5, 0.0, 1.0);
  gl_FragColor = vec4(col, a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  #include <fog_fragment>
  gl_FragColor.rgb = wfCap(gl_FragColor.rgb, uCap);
}`;
function pe(e, t, r) {
	let i = [], a = [], o = [];
	for (let n = 0; n <= 36; n++) {
		let o = n / 36, s = o * 1.02;
		for (let n = 0; n <= 8; n++) {
			let c = n / 8, l = 2 * c - 1;
			i.push(l * .5 * e * (1 + .22 * s), -s * t, r * Math.sqrt(s) + .16 * e * .5 * (1 - l * l)), a.push(c, 1 - o);
		}
	}
	for (let e = 0; e < 36; e++) for (let t = 0; t < 8; t++) {
		let n = e * 9 + t, r = n + 1, i = n + 8 + 1, a = i + 1;
		o.push(n, i, r, r, i, a);
	}
	let s = new v();
	return s.setAttribute("position", new n(i, 3)), s.setAttribute("uv", new n(a, 2)), s.setIndex(o), s.computeBoundingSphere(), s;
}
function me(e) {
	let t = [], r = [], i = [], a = [];
	e.forEach((e, n) => {
		for (let [n, a] of [
			[-1, 0],
			[1, 0],
			[-1, 1],
			[1, 1]
		]) t.push(e.x, e.y, e.z), r.push(n, a, e.seed, e.a), i.push(e.hw, e.h);
		let o = n * 4;
		a.push(o, o + 1, o + 2, o + 1, o + 3, o + 2);
	});
	let o = new v();
	o.setAttribute("position", new n(t, 3)), o.setAttribute("aCard", new n(r, 4)), o.setAttribute("aSize", new n(i, 2)), o.setIndex(a);
	let s = Math.max(...e.map((e) => Math.hypot(e.hw, e.h))) + 1;
	return o.boundingSphere = new d(new C(0, e[0].y + s * .4, e[0].z), s * 1.2), o;
}
function X(t = {}) {
	let n = t.width ?? 4, r = t.height ?? 24, i = t.seed ?? 1, a = new c();
	a.name = "env-waterfall", a.position.copy(t.position ?? new C());
	let o = Math.min(1.4, .05 * r + .3), s = (e) => new m(e), l = new x(...t.cap ?? [.85, .5]), u = () => y.clone(T.fog), d = new e({
		name: "JungleWaterfall",
		uniforms: {
			...u(),
			uTime: k.uTime,
			uSeed: { value: i * 17.1 },
			uSize: { value: new x(n, r) },
			uCap: { value: l },
			uCore: { value: s(3039064) },
			uStreak: { value: s(10273460) },
			uFoam: { value: s(15002850) },
			uWarm: { value: s(16767392) }
		},
		vertexShader: le,
		fragmentShader: ue,
		transparent: !0,
		depthWrite: !1,
		side: 2,
		fog: !0
	}), f = new w(pe(n, r, o), d);
	f.name = "env-waterfall-ribbon", f.renderOrder = 2, a.add(f);
	let p = -r, h = o + .6, g = [
		{
			x: 0,
			y: p - .3,
			z: h + .4,
			hw: n * 1.35,
			h: n * 1.25,
			seed: i * 1.3,
			a: .75
		},
		{
			x: -n * .35,
			y: p - .2,
			z: h + .9,
			hw: n * .8,
			h: n * 1.6,
			seed: i * 2.7 + 5,
			a: .6
		},
		{
			x: n * .4,
			y: p - .2,
			z: h + 1.2,
			hw: n * .65,
			h: n * 1.05,
			seed: i * 3.9 + 11,
			a: .5
		}
	];
	t.tier === "low" && (g.length = 1);
	let _ = new e({
		name: "JungleWaterfallPlume",
		uniforms: {
			...u(),
			uTime: k.uTime,
			uCap: { value: new x(.92, .3) },
			uCool: { value: s(N.mistCool) },
			uWarm: { value: s(N.mistWarm) },
			uSpray: { value: s(16774364) }
		},
		vertexShader: de,
		fragmentShader: fe,
		transparent: !0,
		depthWrite: !1,
		fog: !0
	}), v = new w(me(g), _);
	return v.name = "env-waterfall-plume", v.renderOrder = 2, a.add(v), {
		group: a,
		ribbon: f,
		plume: v,
		base: new C(a.position.x, a.position.y - r, a.position.z + o),
		update() {},
		dispose() {
			f.geometry.dispose(), d.dispose(), v.geometry.dispose(), _.dispose();
		}
	};
}
//#endregion
//#region .research/plataformgame/src/render/env/atmosphere.js
var Z = {
	rock_mossy_a: .7,
	rock_mossy_b: .6,
	ruin_pillar_a: .45,
	ruin_pillar_b: .6,
	jungle_tree_giant: 1.4,
	ruin_head: 1.1,
	palm_tree: .2,
	temple_stepped: 4
};
function Q(e) {
	let t = e.s ?? 1, n = I(e.name) ? F(e.name) : null;
	if (e.name === "ruin_arch") {
		let r = n ? (n.max.x - n.min.x) / 2 : 2.2, i = n ? (n.max.z - n.min.z) / 2 : .6, a = Math.cos(e.ry ?? 0);
		return [{
			x: e.x - (r - i) * t * a,
			z: e.z,
			r: i * t * 1.05
		}, {
			x: e.x + (r - i) * t * a,
			z: e.z,
			r: i * t * 1.05
		}];
	}
	if (e.name === "palm_tree") return [];
	let r = n ? Math.min(Math.min(n.max.x - n.min.x, n.max.z - n.min.z) * .3, (Z[e.name] ?? 1) * 1.3) : Z[e.name];
	return r == null ? [] : [{
		x: e.x,
		z: e.z,
		r: r * t
	}];
}
function he(e, t) {
	for (let n of e.children) if (n.name === t.name && n.visible && Math.abs(n.position.x - t.x) < .05 && Math.abs(n.position.z - t.z) < .05) return !0;
	return !1;
}
function $(e, t, n, r, i = 1) {
	let a = M(i * 7919 + 13), o = (n - e) / 2, s = (r - t) / 2, c = (e + n) / 2, l = (t + r) / 2, u = o >= s, d = u ? o : s, f = Math.max(.4, u ? s : o), p = Math.max(1, Math.min(5, Math.round(d / f) + 1));
	if (p === 1) return [{
		x: c,
		z: l,
		r: Math.max(o, s) * .95
	}];
	let m = [];
	for (let e = 0; e < p; e++) {
		let t = p === 1 ? 0 : e / (p - 1) * 2 - 1, n = t * (d - f * .75) + (a() - .5) * f * .35, r = (a() - .5) * f * .35, i = f * (.85 + a() * .3) * (1 - Math.abs(t) * .18);
		m.push(u ? {
			x: c + n,
			z: l + r,
			r: i
		} : {
			x: c + r,
			z: l + n,
			r: i
		});
	}
	return m;
}
var ge = 0;
function _e(e) {
	let { scene: t, camera: n } = e, r = e.tier ?? "high", i = e.waterY ?? -3.2, s = e.level, c = s?.map, l = c?.w ?? 200, u = (e.sunDir ?? te).clone().normalize(), d = [], f = [], p = [], g = (e) => (t.add(e), p.push(e), e);
	re({
		waterY: i,
		sun: P,
		top: .42
	}), f.push(ee);
	let v = t.fog, y = t.background;
	t.fog = new a(N.fogCool, 24, 290), t.background = new m(N.fogCool);
	let b = e.hemi, x = e.sun, S = !x;
	b || (b = g(new o(N.hemiSky, N.hemiGround, 1.05)), b.name = "env-hemi"), b.color.set(N.hemiSky), b.groundColor.set(N.hemiGround), b.intensity = 1.05;
	let w = r === "high" ? 2048 : r === "med" ? 1536 : 1024;
	if (S) {
		x = new _(N.sunLight, 2.75), x.name = "env-sun", x.castShadow = !0, x.shadow.mapSize.set(w, w), Object.assign(x.shadow.camera, {
			left: -16,
			right: 16,
			top: 12,
			bottom: -10,
			near: 1,
			far: 70
		}), x.shadow.bias = -6e-4, x.shadow.normalBias = .03, g(x), g(x.target);
		let t = new C(), r = () => {
			e.shadowFocus ? t.copy(e.shadowFocus()) : ne(n, t);
			let r = 32 / w, i = Math.round(t.x / r) * r, a = Math.round(t.y / r) * r;
			x.target.position.set(i, a, 0), x.position.set(i + u.x * 30, a + u.y * 30, u.z * 30);
		};
		r(), d.push(r);
	}
	if (x.color.set(N.sunLight), x.intensity = 2.75, x.shadow.radius = 2, e.visualSunDir?.isVector3 && e.visualSunDir.copy(P), e.layers && e.gradeLayerMist !== !1) {
		let t = /* @__PURE__ */ new Set(), n = new m(N.mistNear), r = new m(N.mistMid), i = new m(N.mistFar), a = new C();
		e.layers.traverse((e) => {
			let o = e.material?.userData?.grade;
			if (!o?.uMistColor || t.has(o)) return;
			t.add(o), e.getWorldPosition(a);
			let s = null;
			e.isInstancedMesh ? (e.boundingSphere || e.computeBoundingSphere(), s = e.boundingSphere) : (e.geometry && !e.geometry.boundingSphere && e.geometry.computeBoundingSphere(), s = e.geometry?.boundingSphere);
			let c = s ? a.z + s.center.z : a.z, l = h.smoothstep(-c, 14, 40), u = h.smoothstep(-c, 45, 110);
			o.uMistColor.value.copy(n).lerp(r, l).lerp(i, u);
		});
	}
	let T = L({
		sun: P,
		clouds: r === "low" ? 0 : 1
	});
	g(T.mesh), f.push(T.dispose);
	let O = ae({
		waterY: i,
		tier: r
	});
	g(O.mesh), f.push(O.dispose);
	let k = [], A = [];
	if (c) {
		for (let e of E(c, D.SOLID)) e.yBottom === 0 && k.push({
			x0: e.x0 - .12,
			z0: -2.42,
			x1: e.x1 + .12,
			z1: 1.52
		});
		for (let e of E(c, D.STONE)) e.yBottom === 0 && k.push({
			x0: e.x0,
			z0: -.55,
			x1: e.x1,
			z1: .55
		});
	}
	for (let t of e.waterfalls ?? s?.def?.waterfalls ?? []) {
		let n = t.w ?? 3, r = t.z ?? -30;
		A.push({
			x: t.x,
			z: r + (e.layers ? 1.8 : .9),
			r: n * .55,
			kind: 1
		}), !e.waterfalls && !e.layers && A.push(...$(t.x - n / 2 - 5, r - 7, t.x + n / 2 + 5, r - .15, 99 + A.length));
	}
	let j = (s?.def?.props ?? []).filter((e) => e.y <= i + 1.05), M = () => {
		for (let e = j.length - 1; e >= 0; e--) {
			let n = j[e];
			if (he(t, n)) {
				j.splice(e, 1);
				for (let e of Q(n)) A.push(e), O.addShoreCircle(e.x, e.z, e.r, 0);
			}
		}
	};
	for (let e of k) O.addShoreBox(e.x0, e.z0, e.x1, e.z1, .35);
	for (let e of A) O.addShoreCircle(e.x, e.z, e.r, e.kind ?? 0);
	M();
	let F = 0;
	d.push(() => {
		j.length && F++ < 600 && F % 20 == 1 && M();
	});
	let I = ce({
		boxes: k,
		circles: A,
		xMin: -30,
		xMax: l + 30,
		waterY: i,
		tier: r,
		reeds: e.waterDressing?.reeds ?? !e.layers
	});
	g(I.group), f.push(I.dispose);
	let z = ie({
		waterY: i,
		tier: r,
		camZ: n.position.z,
		aspect: n.aspect
	});
	g(z.group), f.push(z.dispose);
	let B = e.landmarks ?? [{
		x: l * .88,
		z: -126,
		w: 12,
		y: i + 16
	}, {
		x: l * .34,
		z: -126,
		w: 9,
		y: i + 12
	}], V = R({
		xMin: -20,
		xMax: l + 20,
		waterY: i,
		topY: e.rayTopY ?? (c ? c.h + 6 : 24),
		tier: r,
		gaps: e.gaps,
		landmarks: B,
		avoid: (e.waterfalls ?? s?.def?.waterfalls ?? []).map((e) => ({
			x0: e.x - 15,
			x1: e.x + 15
		})),
		pixelRatio: e.renderer?.getPixelRatio?.() ?? 1
	});
	g(V.group), f.push(V.dispose), O.setPools(r === "low" ? [] : V.pools);
	let H = [], U = [];
	if (t.children.filter((e) => e.name === "waterfall" && e.visible).forEach((e, t) => {
		let n = e.getObjectByName("waterfallRibbon")?.material?.uniforms?.uSize?.value;
		if (!n) return;
		e.visible = !1, U.push(e);
		let i = X({
			width: n.x,
			height: n.y,
			position: e.position,
			seed: t + 1,
			tier: r
		});
		g(i.group), H.push(i);
	}), !H.length && e.buildWaterfalls) for (let [t, n] of (e.waterfalls ?? []).entries()) {
		if (n.h == null || n.y == null) continue;
		let e = X({
			width: n.w,
			height: n.h,
			position: new C(n.x, n.y, n.z),
			seed: t + 1,
			tier: r
		});
		g(e.group), H.push(e);
	}
	f.push(() => {
		for (let e of H) e.dispose();
		for (let e of U) e.visible = !0;
	});
	let W = null, G = () => {
		let e = n.position.x;
		O.update(e), z.update(e), O.visiblePools !== W && (W = O.visiblePools, z.setPools(W));
	};
	return d.push(G), G(), {
		updaters: d,
		sun: x,
		hemi: b,
		sunDir: u,
		visualSunDir: P.clone(),
		water: O,
		mist: z,
		rays: V,
		sky: T,
		dressing: I,
		waterfalls: H,
		addShoreBox: (e, t, n, r) => {
			for (let i of $(e, t, n, r, ++ge)) O.addShoreCircle(i.x, i.z, i.r * .85, 0);
		},
		addShoreCircle: (e, t, n) => O.addShoreCircle(e, t, n * .8, 0),
		provides: [
			"sky",
			"water",
			"fog",
			"mist",
			"rays",
			"motes",
			"light-grade",
			"waterfalls"
		],
		stats: () => ({
			mistSheets: z.sheets.length,
			shafts: V.shafts.length,
			heroShafts: V.shafts.filter((e) => e.hero).length,
			pools: V.pools.length,
			waterfalls: H.length,
			motes: V.motes ? V.motes.geometry.attributes.position.count : 0,
			...I.counts,
			shoreBoxes: k.length,
			shoreCircles: A.length
		}),
		dispose() {
			for (let e of p) t.remove(e);
			for (let e of f) e();
			S && x.shadow.map?.dispose(), t.fog = v, t.background = y;
		}
	};
}
//#endregion
export { $ as boxToCircles, _e as createAtmosphere };
