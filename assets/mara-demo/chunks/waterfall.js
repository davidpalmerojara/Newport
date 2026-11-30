import { Hn as e, Ht as t, I as n, J as r, K as i, Lt as a, V as o, W as s, g as c, l, lr as u, t as d, vr as f, vt as p, yr as m, yt as h } from "./palette.js";
import { n as g } from "./three.module.js";
import { a as _ } from "./materials.js";
//#region .research/plataformgame/src/render/waterfall.js
var v = "\nfloat hash12(vec2 p) {\n  vec3 p3 = fract(vec3(p.xyx) * 0.1031);\n  p3 += dot(p3, p3.yzx + 33.33);\n  return fract((p3.x + p3.y) * p3.z);\n}\nfloat vnoise(vec2 p) {\n  vec2 i = floor(p), f = fract(p);\n  vec2 u = f * f * (3.0 - 2.0 * f);\n  return mix(mix(hash12(i), hash12(i + vec2(1, 0)), u.x),\n             mix(hash12(i + vec2(0, 1)), hash12(i + vec2(1, 1)), u.x), u.y);\n}", y = "\nvarying vec2 vUv;\nvarying vec3 vN;\nvarying vec3 vWPos;\n#include <fog_pars_vertex>\nvoid main() {\n  vUv = uv;\n  vec4 world = modelMatrix * vec4(position, 1.0);\n  vWPos = world.xyz;\n  vN = normalize(mat3(modelMatrix) * normal);\n  vec4 mvPosition = viewMatrix * world;\n  gl_Position = projectionMatrix * mvPosition;\n  #include <fog_vertex>\n}", b = `
uniform float uTime;
uniform vec2 uSize;
uniform vec3 uCyan;
uniform vec3 uDeep;
uniform vec3 uWhite;
uniform vec3 uShallow;
varying vec2 vUv;
varying vec3 vN;
varying vec3 vWPos;
#include <fog_pars_fragment>
${v}
void main() {
  float u = vUv.x;
  float v = 1.0 - vUv.y;                  // 0 at the lip -> 1 at the base
  float x = (u - 0.5) * uSize.x;
  float y = v * uSize.y;
  // water accelerates as it falls
  float flow = y + v * v * uSize.y * 0.6 - uTime * 4.2;

  float side = abs(u - 0.5) * 2.0;
  // ragged, flickering side edges (alpha test)
  float en = vnoise(vec2(u * 3.0 + step(0.5, u) * 7.0, flow * 0.45));
  float edgeLimit = 0.80 + 0.2 * en - 0.1 * smoothstep(0.6, 1.0, v) + 0.08 * (1.0 - smoothstep(0.0, 0.15, v));
  if (side > edgeLimit) discard;
  // torn gaps drifting down the sheet (alpha-tested bands)
  float gap = vnoise(vec2(x * 1.1 + 4.0, flow * 0.32));
  float gapMask = smoothstep(0.12, 0.3, v) * (1.0 - smoothstep(0.72, 0.88, v));
  if (gap < 0.2 * gapMask) discard;

  // streaks
  float s1 = vnoise(vec2(x * 3.4, flow * 0.22));
  float s2 = vnoise(vec2(x * 8.0 + 13.0, flow * 0.5));
  float streak = s1 * 0.62 + s2 * 0.38;
  float aa = max(fwidth(streak), 1e-3);
  vec3 col = uCyan;
  col = mix(col, uDeep, (1.0 - smoothstep(0.34 - aa, 0.34 + aa, streak)) * 0.55);
  col = mix(col, uShallow, smoothstep(0.46 - aa, 0.46 + aa, streak) * 0.6);
  col = mix(col, uWhite, smoothstep(0.6 - aa, 0.6 + aa, streak));
  // white rim along the torn edges and around gaps
  col = mix(col, uWhite, smoothstep(edgeLimit - 0.12, edgeLimit - 0.04, side));
  col = mix(col, uWhite, (1.0 - smoothstep(0.2 * gapMask, 0.2 * gapMask + 0.06, gap)) * gapMask);
  // whiter at the lip and churning base
  col = mix(col, uWhite, 1.0 - smoothstep(0.0, 0.12, v));
  col = mix(col, uWhite, smoothstep(0.75, 0.97, v) * smoothstep(0.25, 0.5, streak + 0.1));
  // roundness: darker toward the sides, cool fresnel
  col *= mix(0.84, 1.0, 1.0 - side * side);
  vec3 V = normalize(cameraPosition - vWPos);
  float fres = 1.0 - abs(dot(normalize(vN), V));
  col = mix(col, uShallow, fres * 0.25);

  gl_FragColor = vec4(col, 1.0);
  #include <fog_fragment>
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`, x = "\nattribute vec4 aAnim;   // phase, speed, kind (0 lip, 1 bobbing base puff, 2 rising puff), amplitude\nuniform float uTime;\nvarying vec3 vNView;\nvarying vec3 vViewPos;\n#include <fog_pars_vertex>\nvoid main() {\n  float ph = aAnim.x, sp = aAnim.y, kind = aAnim.z, amp = aAnim.w;\n  vec3 p = position;\n  vec3 off = vec3(0.0);\n  float k = 1.0;\n  if (kind < 0.5) {                    // lip: gentle churn\n    k = 1.0 + 0.1 * sin(uTime * sp + ph);\n    off.y = 0.04 * sin(uTime * sp * 1.3 + ph * 2.0);\n  } else if (kind < 1.5) {             // base: bob + breathe\n    k = 1.0 + 0.16 * sin(uTime * sp + ph);\n    off.y = amp * 0.22 * sin(uTime * sp * 0.8 + ph * 1.7);\n  } else {                             // rising puff: spawn, swell, rise, shrink\n    float life = fract(uTime * sp + ph);\n    k = sin(life * 3.14159) * (0.7 + 0.3 * life);\n    off.y = life * amp;\n    off.x = sin(ph * 12.0) * life * 0.35;\n  }\n  // wobbly silhouette\n  p *= k * (1.0 + 0.06 * sin(position.y * 5.0 + uTime * 3.0 + ph));\n  vec4 inst = instanceMatrix * vec4(p, 1.0);\n  inst.xyz += off;\n  vec4 mvPosition = modelViewMatrix * inst;\n  vViewPos = -mvPosition.xyz;\n  vNView = normalize(normalMatrix * (mat3(instanceMatrix) * normal));\n  gl_Position = projectionMatrix * mvPosition;\n  #include <fog_vertex>\n}", S = "\nuniform vec3 uSunDirView;\nuniform vec3 uLit;\nuniform vec3 uShade;\nuniform vec3 uRimCol;\nvarying vec3 vNView;\nvarying vec3 vViewPos;\n#include <fog_pars_fragment>\nvoid main() {\n  vec3 N = normalize(vNView);\n  vec3 V = normalize(vViewPos);\n  float ndl = dot(N, normalize(uSunDirView));\n  float lit = smoothstep(-0.15, 0.35, ndl);\n  float up = N.y * 0.5 + 0.5;\n  vec3 col = mix(mix(uShade * 0.95, uShade, up), uLit, lit);\n  float fres = 1.0 - clamp(dot(N, V), 0.0, 1.0);\n  col = mix(col, uRimCol, smoothstep(0.55, 0.9, fres) * smoothstep(-0.2, 0.5, ndl) * 0.8);\n  gl_FragColor = vec4(col, 1.0);\n  #include <fog_fragment>\n  #include <tonemapping_fragment>\n  #include <colorspace_fragment>\n}", C = "\nvarying vec2 vUv;\n#include <fog_pars_vertex>\nvoid main() {\n  vUv = uv * 2.0 - 1.0;\n  vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);\n  gl_Position = projectionMatrix * mvPosition;\n  #include <fog_vertex>\n}", w = `
uniform float uTime;
uniform vec3 uFoam;
uniform vec3 uTint;
varying vec2 vUv;
#include <fog_pars_fragment>
${v}
void main() {
  float r = length(vUv);
  float a = atan(vUv.y, vUv.x);
  float ring = 0.0;
  for (int i = 0; i < 2; i++) {
    float life = fract(uTime * 0.42 + float(i) * 0.5);
    float wob = (vnoise(vec2(a * 2.5 + float(i) * 9.0, uTime * 0.8)) - 0.5) * 0.12;
    float rad = mix(0.42, 0.96, life) + wob;
    float hw = mix(0.075, 0.012, life);
    float aa = fwidth(r) * 1.2;
    float band = 1.0 - smoothstep(hw - aa, hw + aa, abs(r - rad));
    // break the ring up as it ages
    band *= step(life * 0.75, vnoise(vec2(a * 3.0 + float(i) * 4.0, float(i))));
    ring = max(ring, band);
  }
  // churn disk under the puffs
  float disk = 1.0 - smoothstep(0.3, 0.34, r + (vnoise(vec2(a * 3.0, uTime)) - 0.5) * 0.08);
  float m = max(ring, disk);
  if (m < 0.5) discard;
  vec3 col = mix(uTint, uFoam, m);
  gl_FragColor = vec4(col, 1.0);
  #include <fog_fragment>
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;
function T(e) {
	return function() {
		e |= 0, e = e + 1831565813 | 0;
		let t = Math.imul(e ^ e >>> 15, 1 | e);
		return t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t, ((t ^ t >>> 14) >>> 0) / 4294967296;
	};
}
function E(e, t, r) {
	let i = [], a = [], o = [];
	for (let n = 0; n <= 48; n++) {
		let o = n / 48, s = o * 1.03;
		for (let n = 0; n <= 12; n++) {
			let c = n / 12, l = 2 * c - 1, u = l * .5 * e * (1 + .14 * s), d = -s * t, f = r * Math.sqrt(s) + .18 * e * .5 * (1 - l * l) * (.4 + .6 * Math.min(1, s * 3));
			i.push(u, d, f), a.push(c, 1 - o);
		}
	}
	for (let e = 0; e < 48; e++) for (let t = 0; t < 12; t++) {
		let n = e * 13 + t, r = n + 1, i = n + 12 + 1, a = i + 1;
		o.push(n, i, r, r, i, a);
	}
	let s = new l();
	return s.setAttribute("position", new n(i, 3)), s.setAttribute("uv", new n(a, 2)), s.setIndex(o), s.computeVertexNormals(), s;
}
function D({ width: n = 2.2, height: l = 8, position: v = new m(), facing: D = new m(0, 0, 1), seed: O = 1, foamDetail: k = 2 } = {}) {
	let A = T(O * 7919 + 3), j = new o();
	j.name = "waterfall", j.position.copy(v);
	let M = D.clone();
	M.y = 0, M.lengthSq() < 1e-6 && M.set(0, 0, 1), M.normalize(), j.quaternion.setFromUnitVectors(new m(0, 0, 1), M);
	let N = Math.min(1.2, .18 * l + .2), P = { value: 0 }, F = () => u.clone(g.fog), I = new e({
		name: "PetalwindWaterfall",
		uniforms: {
			...F(),
			uTime: P,
			uSize: { value: new f(n, l) },
			uCyan: { value: new c(d.waterMid).lerp(new c(d.waterShallow), .35) },
			uDeep: { value: new c(d.waterDeep).lerp(new c(d.waterMid), .35) },
			uShallow: { value: new c(d.waterShallow) },
			uWhite: { value: new c(d.waterFoam) }
		},
		vertexShader: y,
		fragmentShader: b,
		side: 2,
		fog: !0
	}), L = new h(E(n, l, N), I);
	L.name = "waterfallRibbon", j.add(L);
	let R = [], z = Math.max(4, Math.round(n / .38));
	for (let e = 0; e < z; e++) {
		let t = z === 1 ? .5 : e / (z - 1), r = (t - .5) * n * .98, i = .26 + .1 * A() + .08 * (1 - Math.abs(t - .5) * 2);
		R.push({
			p: [
				r,
				.02 + .05 * A(),
				.12 + .08 * A()
			],
			s: [
				i * 1.15,
				i * .8,
				i
			],
			anim: [
				A() * 6.28,
				2 + A() * 1.5,
				0,
				0
			]
		});
	}
	let B = N + .05, V = Math.max(7, Math.round(n * 4.5));
	for (let e = 0; e < V; e++) {
		let t = e / V * Math.PI * 2 + A() * .5, r = (.35 + .35 * A()) * n * .55, i = (.34 + .3 * A()) * Math.min(1.4, .55 + n * .25);
		R.push({
			p: [
				Math.cos(t) * r * 1.2,
				-l + .05 + .1 * A(),
				B + Math.sin(t) * r * .6
			],
			s: [
				i,
				i * .9,
				i
			],
			anim: [
				A() * 6.28,
				1.6 + A() * 1.4,
				1,
				1
			]
		});
	}
	R.push({
		p: [
			0,
			-l + .1,
			B
		],
		s: [
			n * .38,
			n * .3,
			n * .32
		],
		anim: [
			0,
			1.8,
			1,
			.6
		]
	});
	let H = Math.max(5, Math.round(n * 3));
	for (let e = 0; e < H; e++) {
		let t = (.22 + .2 * A()) * Math.min(1.4, .55 + n * .25);
		R.push({
			p: [
				(A() - .5) * n * .9,
				-l + .25,
				B + (A() - .3) * .5
			],
			s: [
				t,
				t,
				t
			],
			anim: [
				e / H + A() * .1,
				.45 + A() * .25,
				2,
				.9 + A() * .8
			]
		});
	}
	let U = new s(1, k), W = new Float32Array(R.length * 4);
	R.forEach((e, t) => W.set(e.anim, t * 4)), U.setAttribute("aAnim", new i(W, 4));
	let G = new e({
		name: "PetalwindFoamPuffs",
		uniforms: {
			...F(),
			uTime: P,
			uSunDirView: _.uSunDirView,
			uLit: { value: new c(d.waterFoam) },
			uShade: { value: new c(d.cloudShade).lerp(new c(d.waterShallow), .35) },
			uRimCol: { value: new c(d.cloudRim) }
		},
		vertexShader: x,
		fragmentShader: S,
		fog: !0
	}), K = new r(U, G, R.length);
	K.name = "waterfallFoam";
	let q = new p(), J = new t();
	R.forEach((e, t) => {
		q.compose(new m(...e.p), J, new m(...e.s)), K.setMatrixAt(t, q);
	}), K.instanceMatrix.needsUpdate = !0, K.computeBoundingSphere(), K.boundingSphere.radius += 2.5, j.add(K);
	let Y = n * 1.25 + .6, X = new a(Y * 2, Y * 2);
	X.rotateX(-Math.PI / 2);
	let Z = new e({
		name: "PetalwindSplash",
		uniforms: {
			...F(),
			uTime: P,
			uFoam: { value: new c(d.waterFoam) },
			uTint: { value: new c(d.caustic) }
		},
		vertexShader: C,
		fragmentShader: w,
		fog: !0,
		polygonOffset: !0,
		polygonOffsetFactor: -2,
		polygonOffsetUnits: -4
	}), Q = new h(X, Z);
	return Q.name = "waterfallSplash", Q.position.set(0, -l + .1, B), j.add(Q), {
		group: j,
		update(e) {
			P.value = e;
		}
	};
}
//#endregion
export { D as createWaterfall };
