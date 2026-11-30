import { Hn as e, I as t, K as n, Lt as r, R as i, V as a, br as o, g as s, gt as c, l, lr as u, q as d, yr as f, yt as p } from "./palette.js";
import { n as m } from "./three.module.js";
import { a as h } from "./materials.js";
import { a as g, i as _, n as v, o as y, r as b, t as x } from "./fogJungle.js";
import { n as S, r as C, t as w } from "./rays.js";
var T = {
	trough: 5935502,
	body: 9749434,
	lit: 15722184,
	gold: 16765066,
	deep: 3500906
}, E = "\nvarying vec3 vWPos;\n#include <fog_pars_vertex>\nvoid main() {\n  vec4 w = modelMatrix * vec4(position, 1.0);\n  vWPos = w.xyz;\n  vec4 mvPosition = viewMatrix * w;\n  gl_Position = projectionMatrix * mvPosition;\n  #include <fog_vertex>\n}", D = `
#define MAX_POOLS 6
uniform float uTime, uVeil, uAlpha, uDrift, uSeed;
uniform vec3 uTrough, uBody, uLit, uGold, uDeep, uSun;
uniform vec4 uPools[MAX_POOLS];
uniform int uNPools;
varying vec3 vWPos;
#include <fog_pars_fragment>
${g}
float billow(vec2 p) {
  // rounded cloud cells: abs-folded noise (puffy tops, soft creases) over a broad fBm swell
  float b = 1.0 - abs(evn(p * 1.9 + 3.1) * 2.0 - 1.0);
  return efbm3(p) * 0.62 + b * 0.38;
}
void main() {
  vec2 wind = vec2(uTime * uDrift, uTime * uDrift * 0.35);
  // world-space; z is stretched (the sea is seen at a grazing angle, so cells must be deeper than wide)
  vec2 p = vec2(vWPos.x * 0.07, vWPos.z * 0.045) + wind + uSeed;
  float h = billow(p);
  // fake lighting: the sun is upper-left behind the scene; the slope toward it is lit
  vec2 e = vec2(0.09, 0.0);
  float hx = billow(p + e.xy) - h, hz = billow(p + e.yx) - h;
  vec2 sunXZ = normalize(uSun.xz + vec2(1e-4));
  float slope = clamp(0.5 + (hx * sunXZ.x * 0.07 / 0.09 + hz * sunXZ.y * 0.045 / 0.09) * 9.0, 0.0, 1.0);
  float crest = smoothstep(0.35, 0.8, h);
  vec3 col = mix(uTrough, uBody, smoothstep(0.2, 0.62, h));
  col = mix(col, uLit, crest * mix(0.25, 0.9, slope));
  // toward the sun the whole sea glows gold (backlit cloud tops)
  vec3 v = normalize(vWPos - cameraPosition);
  float s = max(dot(v, uSun), 0.0);
  float glow = pow(s, 6.0) * 0.55 + pow(s, 24.0) * 0.45;
  col = mix(col, uGold, clamp(glow * (0.55 + crest * 0.5), 0.0, 0.85));
  // looking down into the sea (the bottom of the frame) it deepens and cools; toward the horizon it glows
  float down = smoothstep(-0.14, -0.5, v.y);
  col = mix(col, uDeep * (0.85 + h * 0.4), down * 0.6);
  // god-ray landings: warm, softly lit patches of cloud top
  float lit = 0.0;
  for (int i = 0; i < MAX_POOLS; i++) {
    if (i >= uNPools) break;
    vec4 q = uPools[i];
    vec2 d = vec2((vWPos.x - q.x) / (q.z * 1.6 + 1.2), (vWPos.z - q.y) / 9.0);
    lit = max(lit, exp(-dot(d, d) * 1.8) * q.w);
  }
  col = mix(col, uGold * 1.08, lit * (0.25 + crest * 0.35));
  float a = 1.0;
  if (uVeil > 0.5) {
    // drifting wisps: broken, soft, never a sheet with an edge
    float w1 = efbm3(vec2(vWPos.x * 0.05 - uTime * uDrift * 1.7, vWPos.z * 0.06) + uSeed * 1.7);
    float w2 = evn(vec2(vWPos.x * 0.17 + uTime * uDrift * 2.3, vWPos.z * 0.11) + uSeed);
    a = smoothstep(0.38, 0.78, w1 * 0.8 + w2 * 0.3) * uAlpha;
    col = mix(col, uLit, 0.25);
  }
  gl_FragColor = vec4(col, a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  #include <fog_fragment>
}`;
function O(t = {}) {
	let n = t.mistY ?? -1.5, i = t.tier ?? "high", c = new a();
	c.name = "env-mist-sea";
	let l = [];
	for (let e = 0; e < 6; e++) l.push(new o(1e5, 0, 1, 0));
	let d = { value: 0 }, f = (e) => new s(e), g = [], _ = (t, n, i, a, o, s) => {
		let _ = new r(1100, 474, 24, 40);
		_.rotateX(-Math.PI / 2), _.translate(0, 0, -223);
		let v = u.merge([m.fog, {
			uVeil: { value: +!!n },
			uAlpha: { value: i },
			uDrift: { value: a },
			uSeed: { value: o },
			uTrough: { value: f(T.trough) },
			uBody: { value: f(T.body) },
			uLit: { value: f(T.lit) },
			uGold: { value: f(T.gold) },
			uDeep: { value: f(T.deep) },
			uSun: { value: y.clone() },
			uNPools: { value: 0 }
		}]);
		v.uTime = h.uTime, v.uPools = { value: l }, v.uNPools = d;
		let b = new e({
			name: n ? "MistSeaVeil" : "MistSea",
			uniforms: v,
			vertexShader: E,
			fragmentShader: D,
			fog: !0,
			transparent: n,
			depthWrite: !n
		}), x = new p(_, b);
		return x.position.y = t, x.frustumCulled = !1, x.renderOrder = n ? 3 : 0, x.name = n ? "env-mist-veil" : "env-mist-deck", c.add(x), g.push(x), x;
	};
	return _(n - .7, !1, 1, .006, 0, 0), _(n + .45, !0, .8, .009, 7.3, 3), i !== "low" && _(n + 1.9, !0, .45, .012, 19.1, 3), {
		group: c,
		decks: g,
		setPools(e) {
			let t = Math.min(6, e.length);
			for (let n = 0; n < 6; n++) n < t ? l[n].set(e[n].x, e[n].z, e[n].w, e[n].i) : l[n].set(1e5, 0, 1, 0);
			d.value = t;
		},
		update(e) {
			for (let t of g) t.position.x = e;
		},
		dispose() {
			for (let e of g) e.geometry.dispose(), e.material.dispose();
		}
	};
}
//#endregion
//#region .research/plataformgame/src/render/env/canopyLeaves.js
var k = "\nattribute vec4 aLeaf;     // seed, size, hue, phase\nuniform float uTime;\nuniform vec3 uBox;        // half width, height, depth span\nvarying vec3 vN; varying float vHue; varying vec3 vWPos;\nmat3 rotAxis(vec3 a, float t) {\n  float c = cos(t), s = sin(t), k = 1.0 - c;\n  return mat3(c + a.x * a.x * k, a.y * a.x * k + a.z * s, a.z * a.x * k - a.y * s,\n              a.x * a.y * k - a.z * s, c + a.y * a.y * k, a.z * a.y * k + a.x * s,\n              a.x * a.z * k + a.y * s, a.y * a.z * k - a.x * s, c + a.z * a.z * k);\n}\nvoid main() {\n  float sd = aLeaf.x, ph = aLeaf.w;\n  vec3 axis = normalize(vec3(sin(sd * 12.9), cos(sd * 7.3), sin(sd * 3.1) + 0.3));\n  mat3 R = rotAxis(axis, uTime * (0.9 + fract(sd * 5.7) * 1.4) + ph);\n  vec3 p = R * (position * aLeaf.y);\n  vN = R * normal;\n  // drift: the wind carries them left → right while they fall, with a lazy side-to-side flutter\n  float fx = fract(fract(sd * 3.77) + uTime * (0.018 + fract(sd * 9.1) * 0.012));\n  float fy = fract(fract(sd * 6.13) + uTime * (0.022 + fract(sd * 4.3) * 0.016));\n  vec3 c = vec3(cameraPosition.x + (fx * 2.0 - 1.0) * uBox.x + sin(uTime * 0.9 + ph) * 0.7,\n                cameraPosition.y + 3.5 - fy * uBox.y + sin(uTime * 1.7 + ph * 2.0) * 0.25,\n                -uBox.z + fract(sd * 2.31) * (uBox.z + 1.5));\n  vec3 w = c + p;\n  vWPos = w;\n  vHue = aLeaf.z;\n  gl_Position = projectionMatrix * viewMatrix * vec4(w, 1.0);\n}", A = "\nuniform vec3 uKey, uBack, uGreen, uGold, uRust;\nvarying vec3 vN; varying float vHue; varying vec3 vWPos;\nvoid main() {\n  vec3 n = normalize(vN);\n  vec3 base = vHue < 0.55 ? mix(uGreen, uGold, vHue / 0.55) : mix(uGold, uRust, (vHue - 0.55) / 0.45);\n  float key = abs(dot(n, uKey));\n  vec3 v = normalize(vWPos - cameraPosition);\n  float back = pow(max(dot(v, uBack), 0.0), 3.0);\n  vec3 col = base * (0.5 + 0.55 * smoothstep(0.1, 0.8, key)) + base * vec3(1.0, 0.85, 0.5) * back * 0.8;\n  gl_FragColor = vec4(col, 1.0);\n  #include <tonemapping_fragment>\n  #include <colorspace_fragment>\n}";
function j(r = {}) {
	let i = r.count ?? (r.tier === "high" ? 22 : 14), o = new l();
	o.setAttribute("position", new t([
		0,
		.5,
		0,
		-.2,
		.05,
		.05,
		0,
		-.5,
		0,
		.2,
		.05,
		.05,
		0,
		.05,
		-.04
	], 3)), o.setIndex([
		0,
		1,
		4,
		1,
		2,
		4,
		2,
		3,
		4,
		3,
		0,
		4
	]), o.computeVertexNormals();
	let c = new d().copy(o);
	c.instanceCount = i;
	let u = new Float32Array(i * 4), m = 91, g = () => (m = m * 1664525 + 1013904223 >>> 0) / 4294967296;
	for (let e = 0; e < i; e++) u[e * 4] = g() * 100, u[e * 4 + 1] = .22 + g() * .16, u[e * 4 + 2] = g() < .7 ? g() * .5 : .5 + g() * .5, u[e * 4 + 3] = g() * 6.28;
	c.setAttribute("aLeaf", new n(u, 4));
	let _ = new e({
		name: "CanopyLeaves",
		vertexShader: k,
		fragmentShader: A,
		side: 2,
		uniforms: {
			uTime: h.uTime,
			uBox: { value: new f(15, 17, 7) },
			uKey: { value: b.clone() },
			uBack: { value: y.clone() },
			uGreen: { value: new s(5209388) },
			uGold: { value: new s(11901498) },
			uRust: { value: new s(10770982) }
		}
	}), v = new p(c, _);
	v.name = "env-canopy-leaves", v.frustumCulled = !1, v.renderOrder = 4;
	let x = new a();
	return x.add(v), {
		group: x,
		count: i,
		dispose() {
			o.dispose(), c.dispose(), _.dispose();
		}
	};
}
//#endregion
//#region .research/plataformgame/src/render/env/atmosphereCanopy.js
var M = {
	fog: 10472130,
	fogMid: 7317154,
	fogWarm: 16177568,
	mistNear: 8368298,
	mistMid: 9683385,
	mistFar: 11063237,
	hemiSky: 11854548,
	hemiGround: 6257994
};
function N(e) {
	let { scene: t, camera: n } = e, r = e.tier ?? "high", a = e.mistY ?? -1.5, o = e.level, l = o?.map?.w ?? 240, u = [], d = [], p = [], m = (e) => (t.add(e), p.push(e), e);
	x({
		waterY: a,
		sun: y,
		top: .36,
		falloff: .09,
		midCol: M.fogMid,
		warmCol: M.fogWarm,
		coolRange: [40, 170]
	}), d.push(v);
	let h = t.fog, g = t.background;
	t.fog = new i(M.fog, 24, 300), t.background = new s(M.fog);
	let b = e.hemi, T = e.sun;
	if (b.color.set(M.hemiSky), b.groundColor.set(M.hemiGround), b.intensity = 1.08, T.color.set(_.sunLight), T.intensity = 2.8, T.shadow.radius = 2, e.visualSunDir?.isVector3 && e.visualSunDir.copy(y), e.layers) {
		let t = /* @__PURE__ */ new Set(), n = new s(M.mistNear), r = new s(M.mistMid), i = new s(M.mistFar), a = new f();
		e.layers.traverse((e) => {
			let o = e.material?.userData?.grade;
			if (!o?.uMistColor || t.has(o)) return;
			t.add(o), e.getWorldPosition(a), e.isInstancedMesh && !e.boundingSphere && e.computeBoundingSphere();
			let s = e.boundingSphere ? a.z + e.boundingSphere.center.z : a.z, l = c.smoothstep(-s, 12, 40), u = c.smoothstep(-s, 45, 110);
			o.uMistColor.value.copy(n).lerp(r, l).lerp(i, u);
		});
	}
	let E = C({
		sun: y,
		clouds: r === "low" ? 0 : 1,
		ridge: 0
	});
	m(E.mesh), d.push(E.dispose);
	let D = O({
		mistY: a,
		tier: r
	});
	m(D.group), d.push(D.dispose);
	let k = S({
		waterY: a - 2.5,
		tier: r,
		camZ: n.position.z,
		aspect: n.aspect,
		density: 1.35
	});
	m(k.group), d.push(k.dispose);
	let A = (o?.map?.h ?? 26) + 12, N = w({
		xMin: -20,
		xMax: l + 20,
		waterY: a,
		topY: A,
		tier: r,
		gaps: e.gaps,
		landmarks: (e.landmarks ?? []).map((e) => ({
			x: e.x,
			z: e.z,
			w: 12,
			y: a + 14
		})),
		heroZ: -34,
		pixelRatio: e.renderer?.getPixelRatio?.() ?? 1
	});
	m(N.group), d.push(N.dispose);
	let P = r === "low" ? null : j({
		tier: r,
		pixelRatio: e.renderer?.getPixelRatio?.() ?? 1
	});
	P && (m(P.group), d.push(P.dispose));
	let F = 1e9, I = () => {
		let e = n.position.x;
		if (D.update(e), k.update(e), Math.abs(e - F) > 4) {
			F = e;
			let t = N.pools.slice().sort((t, n) => Math.abs(t.x - e) - Math.abs(n.x - e));
			D.setPools(t), k.setPools(t);
		}
	};
	return u.push(I), I(), {
		updaters: u,
		sun: T,
		hemi: b,
		sunDir: e.sunDir,
		visualSunDir: y.clone(),
		sea: D,
		rays: N,
		sky: E,
		leaves: P,
		addShoreBox() {},
		addShoreCircle() {},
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
			seaDecks: D.decks.length,
			shafts: N.shafts.length,
			heroShafts: N.shafts.filter((e) => e.hero).length,
			pools: N.pools.length,
			leaves: P?.count ?? 0
		}),
		dispose() {
			for (let e of p) t.remove(e);
			for (let e of d) e();
			t.fog = h, t.background = g;
		}
	};
}
//#endregion
export { M as CANOPY_ENV, N as createCanopyAtmosphere };
