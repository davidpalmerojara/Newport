import { g as e, gt as t, t as n, yr as r } from "./palette.js";
import { t as i } from "./three.module.js";
//#region .research/plataformgame/src/render/env/envCommon.js
var a = {
	skyZenith: 3114672,
	skyMid: 8176828,
	skyHorizon: 13625024,
	skyWarm: 16762478,
	skyWarmHi: 16769960,
	skyCoolLo: 10273986,
	skyCoolHi: 8434367,
	sunCore: n.sunCore,
	sunGlow: 16760666,
	cloudLit: 16773586,
	cloudShade: 9681328,
	fogCool: 8172208,
	fogMid: 3108724,
	fogWarm: 16045466,
	mistCool: 9224898,
	mistWarm: 16769704,
	mistNear: 2908255,
	mistMid: 4885130,
	mistFar: 8238256,
	sunLight: 16768170,
	hemiSky: 10935499,
	hemiGround: 5337135,
	ray: 16770982,
	mote: 16773824,
	waterDeep: 865065,
	waterMid: 1792330,
	waterShallow: 3639920,
	waterReflCanopy: 1989180,
	waterReflMist: 10473392,
	foam: 15398888,
	waterMist: 8370360
}, o = (() => {
	let e = t.degToRad(7.5), n = t.degToRad(-19);
	return new r(Math.cos(e) * Math.sin(n), Math.sin(e), -Math.cos(e) * Math.cos(n)).normalize();
})(), s = new r(-.5, .75, .45).normalize(), c = (t) => new e(t), l = (e) => `vec3(${e.r.toFixed(5)}, ${e.g.toFixed(5)}, ${e.b.toFixed(5)})`, u = "\nfloat eh21(vec2 p) { vec3 p3 = fract(vec3(p.xyx) * 0.1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }\nvec2 eh22(vec2 p) { vec3 p3 = fract(vec3(p.xyx) * vec3(0.1031, 0.1030, 0.0973)); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.xx + p3.yz) * p3.zy); }\nfloat evn(vec2 p) { vec2 i = floor(p), f = fract(p); vec2 u = f * f * (3.0 - 2.0 * f);\n  return mix(mix(eh21(i), eh21(i + vec2(1, 0)), u.x), mix(eh21(i + vec2(0, 1)), eh21(i + vec2(1, 1)), u.x), u.y); }\nfloat efbm(vec2 p) { float a = 0.5, s = 0.0; mat2 r = mat2(0.8, -0.6, 0.6, 0.8);\n  for (int i = 0; i < 4; i++) { s += a * evn(p); p = r * p * 2.03 + 11.7; a *= 0.5; } return s / 0.9375; }\nfloat efbm3(vec2 p) { float a = 0.5, s = 0.0; mat2 r = mat2(0.8, -0.6, 0.6, 0.8);\n  for (int i = 0; i < 3; i++) { s += a * evn(p); p = r * p * 2.03 + 11.7; a *= 0.5; } return s / 0.875; }\n";
function d(e) {
	let t = e >>> 0 || 1;
	return () => (t = t * 1664525 + 1013904223 >>> 0) / 4294967296;
}
function f(e, t = new r()) {
	let n = new r();
	e.getWorldDirection(n);
	let i = Math.abs(n.z) > 1e-4 ? -e.position.z / n.z : 16;
	return t.copy(e.position).addScaledVector(n, i);
}
function p(e, t = 4) {
	let n = i.shadowmap_pars_fragment, r = /float phi = interleavedGradientNoise\( gl_FragCoord\.xy \) \* PI2;\s*shadow = \([\s\S]*?\) \* 0\.2;/;
	if (!r.test(n) || !e.fragmentShader.includes("#include <shadowmap_pars_fragment>")) return !1;
	let a = Math.max(2, Math.min(5, t | 0)), o = `
				float sAcc = 0.0;
				for (int j = 0; j < ${a}; j++) for (int i = 0; i < ${a}; i++) {
					vec2 o = (vec2(float(i), float(j)) - ${((a - 1) / 2).toFixed(1)}) * texelSize * max(shadowRadius, 1.0);
					sAcc += texture( shadowMap, vec3( shadowCoord.xy + o, shadowCoord.z ) );
				}
				shadow = sAcc * ${(1 / (a * a)).toFixed(6)};`;
	return e.fragmentShader = e.fragmentShader.replace("#include <shadowmap_pars_fragment>", n.replace(r, o)), !0;
}
//#endregion
//#region .research/plataformgame/src/render/env/fogJungle.js
var m = [
	"fog_pars_vertex",
	"fog_vertex",
	"fog_pars_fragment",
	"fog_fragment"
], h = null;
function g(e = {}) {
	let t = e.waterY ?? -3.2, n = (e.sun ?? o).clone().normalize();
	if (!h) {
		h = {};
		for (let e of m) h[e] = i[e];
	}
	let r = `
#define JF_BASE_Y ${t.toFixed(3)}
#define JF_FALL ${(e.falloff ?? .075).toFixed(4)}
#define JF_TOP ${(e.top ?? .5).toFixed(3)}
#define JF_MAX ${(e.max ?? .93).toFixed(3)}
#define JF_WARM ${(e.warm ?? .85).toFixed(3)}
#define JF_SUN vec3(${n.x.toFixed(4)}, ${n.y.toFixed(4)}, ${n.z.toFixed(4)})
#define JF_WARM_COL ${l(c(e.warmCol ?? a.fogWarm))}
#define JF_MID_COL ${l(c(e.midCol ?? a.fogMid))}
#define JF_COOL_NEAR ${(e.coolRange?.[0] ?? 45).toFixed(1)}
#define JF_COOL_FAR ${(e.coolRange?.[1] ?? 150).toFixed(1)}
`;
	return i.fog_pars_vertex = "\n#ifdef USE_FOG\n  varying float vFogDepth;\n  varying vec3 vFogWorld;\n#endif", i.fog_vertex = "\n#ifdef USE_FOG\n  vFogDepth = - mvPosition.z;\n  vFogWorld = transpose(mat3(viewMatrix)) * (mvPosition.xyz - viewMatrix[3].xyz);\n#endif", i.fog_pars_fragment = `
#ifdef USE_FOG
  uniform vec3 fogColor;
  varying float vFogDepth;
  varying vec3 vFogWorld;
  #ifdef FOG_EXP2
    uniform float fogDensity;
  #else
    uniform float fogNear;
    uniform float fogFar;
  #endif
${r}
  // fog amount + colour for a world point seen from the camera (also used by env shaders directly)
  float jfAmount(vec3 wp, float depth) {
  #ifdef FOG_EXP2
    float d = 1.0 - exp(-fogDensity * fogDensity * depth * depth);
  #else
    float x = max(depth - fogNear, 0.0) * 2.2 / max(fogFar - fogNear, 1.0);
    float d = 1.0 - exp(-x * sqrt(x));   // slow start (midground stays saturated), strong far haze
  #endif
    float h = exp(-max(wp.y - JF_BASE_Y, 0.0) * JF_FALL);
    return min(d * mix(JF_TOP, 1.0, h), JF_MAX);
  }
  vec3 jfColor(vec3 wp) {
    vec3 dv = wp - cameraPosition;
    float dist = length(dv);
    vec3 v = dv / max(dist, 1e-4);
    float s = max(dot(v, JF_SUN), 0.0);
    // gold ONLY in a cone around the visual sun (critic r3 #5: the whole basin had turned sepia)
    float w = (pow(s, 14.0) * 0.4 + pow(s, 48.0) * 0.6) * JF_WARM;
    // cool colour script: deep teal in-scatter at mid distance -> pale jade haze far away
    vec3 mid = linearToOutputTexel(vec4(JF_MID_COL, 1.0)).rgb;
    vec3 cool = mix(mid, fogColor, smoothstep(JF_COOL_NEAR, JF_COOL_FAR, dist));
    vec3 warm = linearToOutputTexel(vec4(JF_WARM_COL, 1.0)).rgb;
    return mix(cool, warm, clamp(w, 0.0, 1.0));
  }
#endif`, i.fog_fragment = "\n#ifdef USE_FOG\n  gl_FragColor.rgb = mix(gl_FragColor.rgb, jfColor(vFogWorld), jfAmount(vFogWorld, vFogDepth));\n#endif", { uninstall: _ };
}
function _() {
	if (h) {
		for (let e of m) i[e] = h[e];
		h = null;
	}
}
//#endregion
export { u as a, d as c, a as i, p as l, _ as n, o, s as r, f as s, g as t };
