import { Hn as e, I as t, Lt as n, V as r, Xn as i, br as a, g as o, l as s, lr as c, yt as l, zt as u } from "./palette.js";
import { n as d } from "./three.module.js";
import { a as f } from "./materials.js";
import { a as p, c as m, i as h, o as g } from "./fogJungle.js";
//#region .research/plataformgame/src/render/env/sky.js
var _ = "\nvarying vec3 vDir;\n#include <fog_pars_vertex>\nvoid main() {\n  vDir = position;\n  vec4 wp = vec4(cameraPosition + position, 1.0);\n  vec4 mvPosition = viewMatrix * wp;\n  gl_Position = projectionMatrix * mvPosition;\n  gl_Position.z = gl_Position.w * 0.99999;\n#ifdef USE_FOG\n  vFogDepth = 1000.0; vFogWorld = wp.xyz;\n#endif\n}", v = `
uniform vec3 uZenith, uMid, uHorizon, uWarm, uWarmHi, uCoolLo, uCoolHi, uSunCore, uSunGlow, uCloudLit, uCloudShade;
uniform vec3 uSun;
uniform float uTime, uClouds, uRidge;
varying vec3 vDir;
#include <fog_pars_fragment>
${p}
vec3 screen(vec3 a, vec3 b) { return 1.0 - (1.0 - a) * (1.0 - b); }
void main() {
  vec3 d = normalize(vDir);
  float h = d.y, hp = max(h, 0.0);
  float s = dot(d, uSun);
  // --- base gradient: hot gold on the sun side (upper-left) → cool jade-grey on the right (critic r2 #7)
  // (critic r3 #5: the gold used to reach past the middle of the frame -> sepia; now it lives in the left third)
  float side = smoothstep(0.08, -0.38, d.x);                      // 1 = left (sun side), 0 = right
  vec3 warmG = mix(uWarm, uWarmHi, smoothstep(0.0, 0.3, hp));
  vec3 coolG = mix(uCoolLo, uCoolHi, smoothstep(0.0, 0.3, hp));
  vec3 col = mix(coolG, warmG, side * side * (3.0 - 2.0 * side));
  col = mix(col, uZenith, smoothstep(0.25, 0.8, hp) * 0.7);
  // hot band just above the horizon under the sun
  float az = dot(normalize(d.xz + 1e-5), normalize(uSun.xz)) * 0.5 + 0.5;
  col = mix(col, screen(col, uSunGlow * 0.55), pow(az, 10.0) * (1.0 - smoothstep(0.0, 0.25, hp)));
  // --- clouds: soft painterly bands, lit from the sun side
  if (uClouds > 0.0 && h > 0.0) {
    // critic r4: the old uv (d.xz / (h + 0.12), y × 2.4) smeared the noise into horizontal scanlines near the
    // horizon; now a flatter projection (less stretch), a domain warp and billowy (abs-folded) puffs
    vec2 uv = d.xz / (hp + 0.28);
    uv = vec2(uv.x * 0.8 + uTime * 0.004, uv.y * 1.25);
    uv += (vec2(evn(uv * 1.3 + 3.1), evn(uv * 1.3 + 7.7)) - 0.5) * 0.55;
    float n = efbm(uv * 1.1) * 0.75 + (1.0 - abs(evn(uv * 2.6 + 5.0) * 2.0 - 1.0)) * 0.25;
    vec2 toSun = normalize(uSun.xz / (uSun.y + 0.28) - uv) * 0.09;
    float nl = efbm(uv * 1.1 + toSun) * 0.75 + (1.0 - abs(evn(uv * 2.6 + 5.0 + toSun) * 2.0 - 1.0)) * 0.25;
    float band = smoothstep(0.05, 0.13, hp) * (1.0 - smoothstep(0.22, 0.42, hp));
    float body = smoothstep(0.50, 0.58, n);           // soft painted edge
    float core = smoothstep(0.62, 0.66, n);           // second value step (posterised)
    float lit = clamp((n - nl) * 7.0 + 0.45, 0.0, 1.0);
    vec3 cc = mix(uCloudShade, uCloudLit, lit);
    cc = mix(cc, uCloudLit * 1.03, core * 0.45);
    // clouds share the colour script: cream-gold on the sun side, cool jade-grey away from it
    cc = mix(cc * vec3(0.84, 0.95, 0.97), cc, side);
    float lining = pow(max(s, 0.0), 10.0) * (1.0 - core);
    cc += uSunGlow * lining * 0.9;
    col = mix(col, cc, body * band * mix(0.55, 0.85, side) * uClouds);
  }
  // --- sun: hot core, corona, broad golden glow (screen-blended so it stays luminous)
  float a = acos(clamp(s, -1.0, 1.0));
  float glow = exp(-a / 0.04) * 1.2 + exp(-a / 0.13) * 0.7 + exp(-a / 0.4) * 0.45 + exp(-a / 1.1) * 0.08;
  col = screen(col, uSunGlow * clamp(glow, 0.0, 1.0));
  col = mix(col, uSunGlow * 1.25, clamp(exp(-a / 0.035), 0.0, 1.0) * 0.6);
  float aa = max(fwidth(a), 0.001);
  float disk = 1.0 - smoothstep(0.022 - aa, 0.022 + aa, a);
  col = mix(col, uSunCore * 2.2, disk);
  col = mix(col, uSunCore * 1.5, (1.0 - smoothstep(0.022, 0.05, a)) * 0.7);
  col += (eh21(gl_FragCoord.xy) - 0.5) / 255.0;
  gl_FragColor = vec4(col, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
#ifdef USE_FOG
  // melt the horizon into the height-fog colour so the far layers and the sky share one air
  // (only the last few degrees: the visible sky band is ~0–10° high, it must keep its own warm→cool gradient)
  float hz = 1.0 - smoothstep(-0.02, 0.05, h);
  vec3 jf = jfColor(cameraPosition + d * 1000.0);
  gl_FragColor.rgb = mix(gl_FragColor.rgb, jf, hz * 0.6 * (1.0 - disk));
  // distant far-shore forest line in the haze (critic r4: open water ran to a ruler-straight horizon): a ragged
  // silhouette of canopy + emergent crowns from below the horizon to ~1.5° above it — where the layer artist's
  // far canopy leaves the lake open, the water now ends against a hazy shore instead of a straight line
  {
    float azA = atan(d.x, -d.z);
    float ridge = -0.004 + 0.009 * efbm(vec2(azA * 7.0, 1.7));
    float lumps = sqrt(evn(vec2(azA * 110.0, 3.0))) * 0.0025 + evn(vec2(azA * 45.0, 5.0)) * 0.003;   // rounded crowns
    float crowns = pow(evn(vec2(azA * 30.0, 8.0)), 5.0) * 0.009;   // a few emergent crowns
    ridge += lumps;
    float top = ridge + crowns;
    float aaT = max(fwidth(h), 0.0006);
    float tree = 1.0 - smoothstep(top - aaT, top + aaT, h);
    float away = 1.0 - pow(max(s, 0.0), 30.0) * 0.6;                      // the sun glare eats it right under the sun
    vec3 treeC = jf * mix(vec3(0.74, 0.85, 0.86), vec3(0.9, 0.93, 0.92), smoothstep(0.0, 0.02, top - h));
    gl_FragColor.rgb = mix(gl_FragColor.rgb, treeC, tree * away * uRidge);
  }
#endif
}`;
function y(t = {}) {
	let n = (e) => new o(e), r = c.merge([d.fog, {
		uZenith: { value: n(h.skyZenith) },
		uMid: { value: n(h.skyMid) },
		uHorizon: { value: n(h.skyHorizon) },
		uWarm: { value: n(h.skyWarm) },
		uWarmHi: { value: n(h.skyWarmHi) },
		uCoolLo: { value: n(h.skyCoolLo) },
		uCoolHi: { value: n(h.skyCoolHi) },
		uSunCore: { value: n(h.sunCore) },
		uSunGlow: { value: n(h.sunGlow) },
		uCloudLit: { value: n(h.cloudLit) },
		uCloudShade: { value: n(h.cloudShade) },
		uSun: { value: (t.sun ?? g).clone() },
		uClouds: { value: t.clouds ?? 1 },
		uRidge: { value: t.ridge ?? 1 }
	}]);
	r.uTime = f.uTime;
	let a = new e({
		name: "JungleSky",
		uniforms: r,
		vertexShader: _,
		fragmentShader: v,
		side: 1,
		depthWrite: !1,
		fog: !0
	}), s = new l(new i(500, 40, 20), a);
	return s.name = "env-sky", s.renderOrder = 1e3, s.frustumCulled = !1, s.matrixAutoUpdate = !1, {
		mesh: s,
		uniforms: r,
		dispose() {
			s.geometry.dispose(), a.dispose();
		}
	};
}
var b = "\nvarying vec3 vWPos;\nvoid main() {\n  vec4 w = modelMatrix * vec4(position, 1.0);\n  vWPos = w.xyz;\n  gl_Position = projectionMatrix * viewMatrix * w;\n}", x = `
#define MAX_POOLS 8
uniform float uTime, uDensity, uBaseY, uTopY, uSeed, uDrift, uScale, uWater, uBand;
uniform vec3 uCool, uWarm, uSun;
uniform vec4 uPools[MAX_POOLS];   // x, z, half width, intensity (god-ray landings)
uniform int uNPools;
varying vec3 vWPos;
${p}
void main() {
  float y01 = clamp((vWPos.y - uBaseY) / (uTopY - uBaseY), 0.0, 1.0);
  vec2 q = vec2(vWPos.x * 0.03 * uScale + uTime * uDrift + uSeed, vWPos.y * 0.05 * uScale);
  float n = efbm(q);
  float n2 = evn(vec2(vWPos.x * 0.11 * uScale - uTime * uDrift * 2.3 + uSeed * 3.0, vWPos.y * 0.22 * uScale + uTime * 0.02));
  // billowing top edge: the fade height itself is displaced by noise
  float top = 1.0 - smoothstep(mix(0.15, 0.05, uBand), 0.95, y01 + (n - 0.5) * mix(0.75, 0.9, uBand) + (n2 - 0.5) * 0.18);
  float wisps = mix(0.5, 1.0, smoothstep(0.3, 0.75, n * 0.75 + n2 * 0.4));
  float a = clamp(top * wisps * mix(0.45 + 0.55 * smoothstep(0.0, 0.3, y01), 1.0, uBand), 0.0, 1.0) * uDensity;
  // soft contact with the water: no straight seam where the sheet plane dips under the surface. The fade
  // height is noise-broken so even the (very soft) transition never reads as a ruled line.
  float hw = vWPos.y - uWater;
  a *= smoothstep(0.0, 3.2 + (n - 0.5) * 2.0, hw + (n2 - 0.5) * 0.8);
  // colour: warm toward the sun side of the frame, cool elsewhere
  vec3 v = normalize(vWPos - cameraPosition);
  float s = max(dot(v, uSun), 0.0);
  // gold only in a cone around the sun (critic r3 #5), cool teal-jade everywhere else
  float warm = clamp(pow(s, 24.0) * 0.85 + pow(s, 10.0) * 0.12 + wisps * 0.03 - 0.03, 0.0, 1.0);
  // mist seen against the water stays cool (warm haze over the water read as a beige floor) — the god-ray
  // landings below still warm it locally
  warm *= mix(0.3, 1.0, smoothstep(-0.14, 0.0, v.y));
  // god-ray landings light the mist they fall through (x distance, rays are slanted slabs)
  float lit = 0.0;
  for (int i = 0; i < MAX_POOLS; i++) {
    if (i >= uNPools) break;
    vec4 p = uPools[i];
    // follow the slanted shaft (tan ≈ 0.45) instead of lighting a round blob around its foot (critic r3 #4)
    float dx = (vWPos.x + (vWPos.y - uWater) * 0.45 - p.x) / (p.z * 1.1 + 0.8);
    lit = max(lit, exp(-dx * dx * 2.5) * p.w * (1.0 - smoothstep(10.0, 24.0, abs(vWPos.z - p.y))));
  }
  // critic r4 (god-ray foot fog): the lit mist only warms, it no longer thickens under the shaft
  warm = clamp(warm + lit * 0.35, 0.0, 1.0);
  vec3 col = mix(uCool, uWarm, warm) * (1.0 + lit * 0.05);
  col *= mix(1.04, 0.92, y01);
  gl_FragColor = vec4(col, a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`, S = [
	{
		z: -34,
		h: 8,
		d: .12,
		sc: 1.1,
		dr: .006,
		tiers: ["high"]
	},
	{
		z: -48,
		h: 13,
		d: .18,
		sc: .9,
		dr: -.005,
		tiers: [
			"low",
			"med",
			"high"
		]
	},
	{
		z: -76,
		h: 20,
		d: .27,
		sc: .7,
		dr: .004,
		tiers: ["med", "high"]
	},
	{
		z: -112,
		h: 30,
		d: .38,
		sc: .5,
		dr: -.003,
		tiers: [
			"low",
			"med",
			"high"
		]
	}
], C = [];
function w(t = {}) {
	let i = t.waterY ?? -3.2, s = t.tier ?? "high", c = t.camZ ?? 17, u = Math.max(1.6, t.aspect ?? 1.78), d = new r();
	d.name = "env-mist";
	let p = [], m = (e) => new o(e), _ = [];
	for (let e = 0; e < 8; e++) _.push(new a(1e5, 0, 1, 0));
	let v = { value: 0 }, y = (r, a, o) => {
		if (!r.tiers.includes(s)) return;
		let y = (c - r.z) * .3 * u * 2.4 + 40, S = i - (o ? .15 : .6), C = i + r.h, w = new n(y, C - S, 1, 1);
		w.translate(0, (C + S) / 2, 0);
		let T = {
			uTime: f.uTime,
			uDensity: { value: r.d * (t.density ?? 1) },
			uBaseY: { value: S },
			uTopY: { value: C },
			uWater: { value: i },
			uSeed: { value: a * 17.3 + (o ? 5.1 : 0) },
			uDrift: { value: r.dr },
			uScale: { value: r.sc },
			uBand: { value: +!!o },
			uCool: { value: m(h.mistCool) },
			uWarm: { value: m(h.mistWarm) },
			uSun: { value: g.clone() },
			uPools: { value: _ },
			uNPools: v
		}, E = new e({
			name: o ? "JungleMistBand" : "JungleMist",
			uniforms: T,
			vertexShader: b,
			fragmentShader: x,
			transparent: !0,
			depthWrite: !1,
			fog: !1
		}), D = new l(w, E);
		D.position.z = r.z, D.frustumCulled = !1, D.renderOrder = 2, D.userData.z = r.z, D.name = o ? "env-mist-band" : "env-mist-sheet", d.add(D), p.push(D);
	};
	return S.forEach((e, t) => y(e, t, !1)), C.forEach((e, t) => y(e, t, !0)), {
		group: d,
		sheets: p,
		setPools(e) {
			let t = Math.min(8, e.length);
			for (let n = 0; n < 8; n++) n < t ? _[n].set(e[n].x, e[n].z, e[n].w, e[n].i) : _[n].set(1e5, 0, 1, 0);
			v.value = t;
		},
		update(e) {
			for (let t of p) t.position.x = e;
		},
		dispose() {
			for (let e of p) e.geometry.dispose(), e.material.dispose();
		}
	};
}
//#endregion
//#region .research/plataformgame/src/render/env/rays.js
var T = "\nattribute vec3 aRay;   // seed, intensity, kind (1 = hero)\nvarying vec2 vUv; varying vec3 vRay; varying vec3 vWPos;\nvoid main() {\n  vUv = uv; vRay = aRay;\n  vec4 w = modelMatrix * vec4(position, 1.0);\n  vWPos = w.xyz;\n  gl_Position = projectionMatrix * viewMatrix * w;\n}", E = `
uniform float uTime, uWaterY, uGain;
uniform vec3 uColor, uHot;
varying vec2 vUv; varying vec3 vRay; varying vec3 vWPos;
${p}
void main() {
  float seed = vRay.x, hero = step(0.5, vRay.z), farL = step(1.5, vRay.z);   // kind: 0 ambient, 1 hero, 2 landmark
  float x = vUv.x, along = 1.0 - vUv.y;           // along: 0 at the canopy gap, 1 at the landing
  // soft falloff on BOTH edges (critic r3 #7): the centre line wanders a little so no edge is ruled
  float cx = 0.5 + (evn(vec2(along * 2.2 + seed, seed * 1.7)) - 0.5) * 0.14;
  float core = 1.0 - clamp(abs(x - cx) / 0.5, 0.0, 1.0);
  float edge = smoothstep(0.0, 0.85, core);
  edge = edge * edge * (3.0 - 2.0 * edge);
  edge *= edge;
  // the top fades in where the shaft emerges from the canopy (ragged, leaf-broken), never at the frame edge
  float emerge = smoothstep(0.02, 0.38, along + (evn(vec2(x * 5.0 + seed * 9.0, seed)) - 0.5) * 0.22);
  // hero shafts thin out toward their foot too (critic r4: a milky fog veil pooled at the landing)
  float fall = emerge * mix(1.0 - smoothstep(0.55, 1.0, along), 1.0 - smoothstep(0.6, 1.0, along) * 0.6, hero);
  // landmark shafts end in mid-air on the temple: dissolve fully (no glowing blunt end — critic r3 #7)
  fall *= 1.0 - farL * smoothstep(0.55, 0.98, along + (evn(vec2(x * 4.0 + seed, 7.0)) - 0.5) * 0.25);
  float streak = 0.55 + 0.45 * evn(vec2(x * 6.0 + seed * 13.0, along * 1.2 - uTime * 0.04));
  // dappled: a scrolling leaf-occlusion mask breaks the shaft into beams (lower frequency across, stretched
  // along the light direction), strongest just under the canopy
  float lm = efbm3(vec2(x * 3.2 - uTime * 0.05 + seed * 7.0, along * 1.1 + seed * 3.1 + uTime * 0.02));
  float leaves = mix(1.0, smoothstep(0.28, 0.62, lm), mix(0.75, 0.45, along)) * (0.8 + 0.2 * evn(vec2(x * 2.5 - uTime * 0.18 + seed * 7.0, seed * 3.1 + uTime * 0.05)));
  float flick = 0.82 + 0.18 * sin(uTime * 0.45 + seed * 21.0) * sin(uTime * 0.23 + seed * 5.0);
  float d = distance(cameraPosition, vWPos);
  float distFade = smoothstep(18.0, 27.0, d) * mix(1.0, 0.5, smoothstep(50.0, 150.0, d));
  // foot: the slab plane meets the water in a straight line, so the shaft dissolves over the last ~3 units
  // (noise-broken) instead of brightening there; the landing is drawn by the water's light pool (critic r3 #4)
  float h = vWPos.y - uWaterY;
  float waterFade = smoothstep(0.0, 3.0, h + (evn(vec2(vWPos.x * 0.6 + seed, uTime * 0.05)) - 0.5) * 1.2);
  float spread = mix(1.0, 0.7, along);                // the same light spread over a wider foot is dimmer
  float a = edge * fall * streak * leaves * flick * distFade * waterFade * spread * vRay.y * uGain;
  vec3 col = mix(uColor, uHot, core * core * hero * 0.6);
  gl_FragColor = vec4(col * a, 1.0);
}`, D = "\nattribute vec4 aMote;     // seed, light, size, phase\nattribute vec3 aShaft;    // shaft x at y = uWaterY, tan(tilt), half width at that height\nuniform float uTime, uPx, uWaterY;\nvarying float vA;\nvoid main() {\n  vec3 p = position;\n  float s = aMote.x;\n  p.x += sin(uTime * 0.21 + s * 6.0) * 0.45 + sin(uTime * 0.53 + s * 11.0) * 0.12;\n  p.y += sin(uTime * 0.17 + s * 3.0) * 0.55 + fract(uTime * 0.012 + s) * 0.6;\n  p.z += cos(uTime * 0.19 + s * 5.0) * 0.3;\n  // light only while the mote is inside its shaft (it drifts in and out of the light)\n  float cx = aShaft.x - (p.y - uWaterY) * aShaft.y;\n  float inside = 1.0 - smoothstep(0.55, 1.0, abs(p.x - cx) / max(aShaft.z, 0.2));\n  vec4 mv = modelViewMatrix * vec4(p, 1.0);\n  gl_Position = projectionMatrix * mv;\n  float tw = 0.55 + 0.45 * sin(uTime * (1.3 + fract(s * 7.0) * 2.0) + aMote.w);\n  float d = -mv.z;\n  vA = aMote.y * tw * inside * smoothstep(18.0, 24.0, d) * (1.0 - smoothstep(60.0, 90.0, d));\n  gl_PointSize = uPx * aMote.z * 90.0 / d;\n}", O = "\nuniform vec3 uColor;\nvarying float vA;\nvoid main() {\n  if (vA < 0.01) discard;\n  vec2 c = gl_PointCoord - 0.5;\n  float r = length(c);\n  float a = smoothstep(0.5, 0.0, r);\n  a = a * a * vA;\n  gl_FragColor = vec4(uColor * a * 1.5, 1.0);\n}";
function k(n) {
	let i = n.tier ?? "high", a = n.waterY ?? -3.2, c = n.topY ?? 24, d = m(n.seed ?? 7), p = [], g = () => .33 + d() * .2, _ = n.heroZ ?? -37, v = (n.gaps ?? []).slice().sort((e, t) => e.x - t.x), y = [];
	for (let e = n.xMin; e < n.xMax; e += 30) {
		let t = v.filter((t) => t.x >= e && t.x < e + 30).sort((e, t) => (t.w ?? 3) - (e.w ?? 3));
		if (t.length) {
			let e = t[0];
			p.push({
				x: e.x,
				z: _ - d() * 4,
				w: Math.min(3.6, Math.max(2.2, (e.w ?? 3) * .7)),
				tilt: g(),
				inten: e.i ?? 1,
				seed: d(),
				hero: !0
			}), y.push(e.x);
			let n = t.find((t) => Math.abs(t.x - e.x) > 13.5);
			n && d() < .35 && (p.push({
				x: n.x,
				z: _ - 2 - d() * 4,
				w: Math.min(2.8, Math.max(1.8, (n.w ?? 3) * .5)),
				tilt: g(),
				inten: .6,
				seed: d(),
				hero: !0
			}), y.push(n.x));
		} else {
			let t = e + 30 * (.3 + d() * .4);
			p.push({
				x: t,
				z: _ - d() * 4,
				w: 2.4 + d() * 1.2,
				tilt: g(),
				inten: .8,
				seed: d(),
				hero: !0
			}), y.push(t);
		}
	}
	for (let e = n.xMin - 10; e < n.xMax + 10; e += 14 + d() * 10) y.some((t) => Math.abs(t - e) < 9) || p.push({
		x: e,
		z: -33 - d() * 10,
		w: .8 + d() * 1.4,
		tilt: g(),
		inten: .12 + d() * .14,
		seed: d(),
		hero: !1
	});
	let b = n.avoid ?? [];
	if (i !== "low") for (let e = n.xMin - 20; e < n.xMax + 20; e += 40 + d() * 24) {
		let t = 3 + d() * 3, n = g(), r = -46 - d() * 20, i = .16 + d() * .12, o = d(), s = e + (c - a) * Math.tan(n) + t * 1.5;
		b.some((n) => s > n.x0 && e - t < n.x1) || p.push({
			x: e,
			z: r,
			w: t,
			tilt: n,
			inten: i,
			seed: o,
			hero: !1
		});
	}
	for (let e of n.landmarks ?? []) {
		let t = g(), n = c + 14, r = e.y ?? a + 12;
		p.push({
			x: e.x - (n - r) * Math.tan(t),
			z: e.z + 4,
			w: e.w ?? 12,
			tilt: t,
			inten: .9,
			seed: d(),
			hero: !0,
			far: !0,
			top: n,
			bottom: r - 6
		});
	}
	let x = [], S = [], C = [], w = [], k = (e, t, n) => [e * Math.cos(n) - t * Math.sin(n), e * Math.sin(n) + t * Math.cos(n)], A = [];
	for (let e of p) {
		let t = e.top ?? c + (d() - .5) * 4, n = e.bottom ?? a - .2, r = (t - n) / Math.cos(e.tilt), i = e.w * .45, o = e.w * (e.far ? 1.5 : 2.1), s = x.length / 3, l = [
			[
				-i / 2,
				0,
				0,
				1
			],
			[
				i / 2,
				0,
				1,
				1
			],
			[
				-o / 2,
				-r,
				0,
				0
			],
			[
				o / 2,
				-r,
				1,
				0
			]
		];
		for (let [n, r, i, a] of l) {
			let [o, s] = k(n, r, e.tilt);
			x.push(e.x + o, t + s, e.z), S.push(i, a), C.push(e.seed * 10, e.inten, e.far ? 2 : +!!e.hero);
		}
		w.push(s, s + 2, s + 1, s + 1, s + 2, s + 3), e.top = t, e.L = r, e.landX = e.x + (t - a) * Math.tan(e.tilt), e.wAt = (e) => (i + (o - i) * ((t - e) / (t - n))) / 2, e.hero && !e.far && A.push({
			x: e.landX,
			z: e.z,
			w: e.wAt(a),
			i: e.inten
		});
	}
	let j = new s();
	j.setAttribute("position", new t(x, 3)), j.setAttribute("uv", new t(S, 2)), j.setAttribute("aRay", new t(C, 3)), j.setIndex(w);
	let M = new e({
		name: "JungleRays",
		vertexShader: T,
		fragmentShader: E,
		uniforms: {
			uTime: f.uTime,
			uWaterY: { value: a },
			uGain: { value: i === "low" ? .36 : .42 },
			uColor: { value: new o(h.ray) },
			uHot: { value: new o(16765562) }
		},
		transparent: !0,
		depthWrite: !1,
		blending: 2,
		side: 2,
		fog: !1
	}), N = new l(j, M);
	N.name = "env-rays", N.renderOrder = 6, N.frustumCulled = !1;
	let P = new r();
	P.add(N);
	let F = null, I = i === "high" ? 110 : i === "med" ? 60 : 0;
	if (I) {
		let r = [], i = [], c = [];
		for (let e of p) if (e.hero && !e.far) for (let t = 0; t < I * e.inten; t++) {
			let t = .2 + d() ** .7 * .78, n = (d() - .5) * 2 * d() ** .5, [o, s] = k(0, -t * e.L, e.tilt), l = e.top + s;
			l < a + .3 || (r.push(e.x + o + n * e.wAt(l) * .8, l, e.z + (d() - .5) * 2), i.push(d() * 100, (1 - Math.abs(n) * .6) * e.inten, .5 + d() * .9, d() * 6.28), c.push(e.landX, Math.tan(e.tilt), e.wAt(l)));
		}
		let l = new s();
		l.setAttribute("position", new t(r, 3)), l.setAttribute("aMote", new t(i, 4)), l.setAttribute("aShaft", new t(c, 3));
		let m = new e({
			name: "JungleMotes",
			vertexShader: D,
			fragmentShader: O,
			uniforms: {
				uTime: f.uTime,
				uPx: { value: n.pixelRatio ?? 1 },
				uWaterY: { value: a },
				uColor: { value: new o(h.mote) }
			},
			transparent: !0,
			depthWrite: !1,
			blending: 2,
			fog: !1
		});
		F = new u(l, m), F.name = "env-motes", F.frustumCulled = !1, F.renderOrder = 7, P.add(F);
	}
	return {
		group: P,
		shafts: p,
		rays: N,
		motes: F,
		pools: A,
		setPixelRatio(e) {
			F && (F.material.uniforms.uPx.value = e);
		},
		dispose() {
			j.dispose(), M.dispose(), F && (F.geometry.dispose(), F.material.dispose());
		}
	};
}
//#endregion
export { w as n, y as r, k as t };
