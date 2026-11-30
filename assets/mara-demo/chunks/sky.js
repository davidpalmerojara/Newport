import { Hn as e, Xn as t, g as n, t as r, yr as i, yt as a } from "./palette.js";
//#region .research/plataformgame/src/render/sky.js
var o = "\nvarying vec3 vDir;\nvoid main() {\n  // world-space view direction (the mesh's rotation is honoured, its translation is not)\n  vDir = mat3(modelMatrix) * position;\n  vec4 wp = vec4(cameraPosition + vDir, 1.0);\n  gl_Position = projectionMatrix * viewMatrix * wp;\n  gl_Position.z = gl_Position.w * 0.99999; // glue to the far plane\n}", s = "\nuniform vec3 uZenith;\nuniform vec3 uMid;\nuniform vec3 uHorizon;\nuniform vec3 uBelow;\nuniform vec3 uSunCore;\nuniform vec3 uSunGlow;\nuniform vec3 uSunDir;\nuniform float uTime;\nuniform float uSunSize;   // angular radius (radians)\nuniform float uCirrus;    // 0..1\nvarying vec3 vDir;\n\nfloat hash12(vec2 p) {\n  vec3 p3 = fract(vec3(p.xyx) * 0.1031);\n  p3 += dot(p3, p3.yzx + 33.33);\n  return fract((p3.x + p3.y) * p3.z);\n}\nfloat vnoise(vec2 p) {\n  vec2 i = floor(p), f = fract(p);\n  vec2 u = f * f * (3.0 - 2.0 * f);\n  return mix(mix(hash12(i), hash12(i + vec2(1, 0)), u.x),\n             mix(hash12(i + vec2(0, 1)), hash12(i + vec2(1, 1)), u.x), u.y);\n}\n\nvoid main() {\n  vec3 d = normalize(vDir);\n  vec3 L = normalize(uSunDir);\n  float h = d.y;\n  float hp = max(h, 0.0);\n\n  // --- vertical gradient: thin luminous horizon band -> cerulean -> deep zenith\n  float tMid = 1.0 - exp(-hp * 16.0);\n  float tZen = pow(smoothstep(0.02, 0.55, hp), 0.75);\n  vec3 col = mix(uHorizon, uMid, tMid);\n  col = mix(col, uZenith, tZen);\n\n  // --- warm sun-side tint hugging the horizon (very large scale, subtle)\n  vec2 dxz = d.xz / max(length(d.xz), 1e-4);\n  vec2 lxz = L.xz / max(length(L.xz), 1e-4);\n  float az = dot(dxz, lxz) * 0.5 + 0.5;\n  float horizonBand = 1.0 - smoothstep(0.0, 0.28, hp);\n  // screen blend keeps it luminous (a plain mix of blue + orange goes grey)\n  col = 1.0 - (1.0 - col) * (1.0 - uSunGlow * pow(az, 4.0) * horizonBand * horizonBand * 0.35);\n\n  // --- faint high cirrus streaks, drifting slowly (plane projection)\n  if (uCirrus > 0.0) {\n    vec2 uv = d.xz / (hp + 0.16);\n    uv = mat2(0.94, -0.34, 0.34, 0.94) * uv;\n    uv.x += uTime * 0.012;\n    vec2 q = uv * vec2(0.55, 2.6);\n    float n = vnoise(q) * 0.55 + vnoise(q * 2.03 + 7.1) * 0.3 + vnoise(q * 4.1 + 3.3) * 0.15;\n    float streak = smoothstep(0.52, 0.8, n);\n    streak *= smoothstep(0.05, 0.22, h) * (1.0 - smoothstep(0.55, 0.95, h));\n    col = mix(col, mix(uHorizon, vec3(1.0), 0.6), streak * 0.32 * uCirrus);\n  }\n\n  // --- below the horizon: settle into the sea-horizon haze\n  col = mix(col, uBelow, smoothstep(0.0, -0.035, h));\n\n  // --- sun: warm bloom halo + crisp soft-edged disk\n  float cosA = clamp(dot(d, L), -1.0, 1.0);\n  float ang = acos(cosA);\n  float above = smoothstep(-0.02, 0.01, h);\n  float halo = exp(-ang / 0.045) * 0.9 + exp(-ang / 0.16) * 0.42 + exp(-ang / 0.55) * 0.16;\n  vec3 glow = uSunGlow * clamp(halo * above, 0.0, 1.0);\n  col = 1.0 - (1.0 - col) * (1.0 - glow);                     // screen: warm & luminous\n  float aa = max(fwidth(ang) * 1.5, 0.0012);\n  float disk = 1.0 - smoothstep(uSunSize - aa, uSunSize + aa, ang);\n  float corona = 1.0 - smoothstep(uSunSize, uSunSize * 1.6, ang);\n  col = mix(col, mix(uSunGlow, uSunCore, 0.6) * 1.1, corona * corona * 0.7 * above);\n  col = mix(col, uSunCore * 1.5, disk * above);\n\n  // --- tiny ordered dither against gradient banding\n  col += (hash12(gl_FragCoord.xy) - 0.5) / 255.0;\n\n  gl_FragColor = vec4(col, 1.0);\n  #include <tonemapping_fragment>\n  #include <colorspace_fragment>\n}";
function c({ sunDir: c = new i(.4, .5, -.7).normalize(), sunSize: u = .05, cirrus: d = 1 } = {}) {
	let f = new n(r.skyHorizon), p = {
		uZenith: { value: new n(r.skyZenith) },
		uMid: { value: new n(r.skyMid) },
		uHorizon: { value: f },
		uBelow: { value: l() },
		uSunCore: { value: new n(r.sunCore) },
		uSunGlow: { value: new n(r.sunGlow) },
		uSunDir: { value: c },
		uTime: { value: 0 },
		uSunSize: { value: u },
		uCirrus: { value: d }
	}, m = new e({
		name: "PetalwindSky",
		uniforms: p,
		vertexShader: o,
		fragmentShader: s,
		side: 1,
		depthWrite: !1,
		fog: !1
	}), h = new a(new t(450, 48, 24), m);
	return h.name = "sky", h.renderOrder = -10, h.frustumCulled = !1, h.castShadow = !1, h.receiveShadow = !1, h.matrixAutoUpdate = !1, {
		mesh: h,
		uniforms: p,
		update(e) {
			p.uTime.value = e;
		}
	};
}
function l() {
	return new n(r.skyHorizon).lerp(new n(r.waterMid), .22);
}
//#endregion
export { c as createSky, l as seaHorizonColor };
