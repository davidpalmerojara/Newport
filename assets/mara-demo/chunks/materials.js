import { Hn as e, T as t, Tt as n, Xt as r, ct as i, g as a, t as o, yr as s, yt as c } from "./palette.js";
//#region .research/plataformgame/src/render/materials.js
var l = null;
function u() {
	if (l) return l;
	let e = /* @__PURE__ */ new Uint8Array(1024);
	for (let t = 0; t < 256; t++) {
		let n = t / 255, r = (e, t, n) => {
			let r = Math.min(1, Math.max(0, (n - e) / (t - e)));
			return r * r * (3 - 2 * r);
		}, i = .52 + .3 * r(.4, .52, n) + .18 * r(.62, .8, n), a = Math.round(i * 255);
		e[t * 4] = a, e[t * 4 + 1] = a, e[t * 4 + 2] = a, e[t * 4 + 3] = 255;
	}
	return l = new t(e, 256, 1, r), l.magFilter = i, l.minFilter = i, l.generateMipmaps = !1, l.needsUpdate = !0, l;
}
var d = { low: !1 };
function f(e) {
	d.low = e === "low";
}
var p = {
	uSunDirView: { value: new s(.5, .6, .4) },
	uTime: { value: 0 },
	uGloss: { value: 1 }
}, m = new s();
function h(e, t, n) {
	m.copy(t).transformDirection(e.matrixWorldInverse), p.uSunDirView.value.copy(m), p.uTime.value = n;
}
function g(e = {}) {
	let t = new n({
		color: e.color ?? 16777215,
		vertexColors: !!e.vertexColors,
		gradientMap: u(),
		map: e.map ?? null,
		emissive: e.emissive ?? 0,
		emissiveIntensity: e.emissiveIntensity ?? 1,
		transparent: !!e.transparent,
		opacity: e.opacity ?? 1,
		side: e.side ?? 0
	}), r = e.rim ?? .55, i = new a(e.rimColor ?? o.rimWarm), c = e.rimPower ?? 3, l = e.sheen ?? .18, f = e.spec ?? 0, [m, h, g] = e.softSpec ? [
		10,
		.25,
		.95
	] : [
		60,
		.5,
		.62
	], _ = () => d.low && r < .8;
	return t.onBeforeCompile = (e) => {
		_() || (e.uniforms.uSunDirView = p.uSunDirView, e.uniforms.uRim = { value: r }, e.uniforms.uRimColor = { value: i }, e.uniforms.uRimPower = { value: c }, e.uniforms.uSheen = { value: l }, e.uniforms.uSheenColor = { value: new a(o.hemiSky) }, e.uniforms.uSpec = { value: f }, e.uniforms.uGloss = p.uGloss, e.uniforms.uSpecShape = { value: new s(m, h, g) }, e.fragmentShader = e.fragmentShader.replace("#include <common>", "#include <common>\nuniform vec3 uSunDirView; uniform float uRim; uniform vec3 uRimColor; uniform float uRimPower;\nuniform float uSheen; uniform vec3 uSheenColor; uniform float uSpec; uniform float uGloss; uniform vec3 uSpecShape;").replace("#include <opaque_fragment>", "\n{\n  vec3 nV = normalize(normal);\n  vec3 vV = normalize(vViewPosition);\n  float fres = 1.0 - clamp(dot(nV, vV), 0.0, 1.0);\n  float sunFacing = clamp(dot(nV, uSunDirView) * 0.5 + 0.5, 0.0, 1.0);\n  float rimMask = smoothstep(0.55, 0.95, pow(fres, uRimPower * 0.5)) ;\n  outgoingLight += uRimColor * rimMask * uRim * uGloss * smoothstep(0.35, 0.9, sunFacing) * diffuseColor.rgb * 1.2;\n  outgoingLight += uSheenColor * pow(fres, 2.5) * uSheen * uGloss * (1.0 - sunFacing);\n  vec3 h = normalize(uSunDirView + vV);\n  float sp = pow(max(dot(nV, h), 0.0), uSpecShape.x);\n  outgoingLight += vec3(1.0, 0.97, 0.9) * smoothstep(uSpecShape.y, uSpecShape.z, sp) * uSpec * uGloss;\n}\n#include <opaque_fragment>"));
	}, t.customProgramCacheKey = () => _() ? "toon-v2-lite" : "toon-v2", t.userData.toonLite = _, t;
}
function _(t = 2758224, n = .03) {
	return new e({
		uniforms: {
			uColor: { value: new a(t) },
			uThickness: { value: n }
		},
		vertexShader: "\n      uniform float uThickness;\n      #include <common>\n      #include <skinning_pars_vertex>\n      void main() {\n        // skinning chunks are no-ops unless the hull is a SkinnedMesh (USE_SKINNING)\n        #include <skinbase_vertex>\n        #include <beginnormal_vertex>\n        #include <skinnormal_vertex>\n        #include <begin_vertex>\n        #include <skinning_vertex>\n        transformed += normalize(objectNormal) * uThickness;\n        vec4 mv = modelViewMatrix * vec4(transformed, 1.0);\n        gl_Position = projectionMatrix * mv;\n      }",
		fragmentShader: "\n      uniform vec3 uColor;\n      void main() { gl_FragColor = vec4(uColor, 1.0);\n        #include <colorspace_fragment>\n      }",
		side: 1,
		polygonOffset: !0,
		polygonOffsetFactor: 2,
		polygonOffsetUnits: 4
	});
}
function v(e, t = 2758224, n = .03) {
	let r = _(t, n), i = [];
	e.traverse((e) => {
		e.isMesh && !e.userData.noOutline && !e.userData.isOutline && i.push(e);
	});
	for (let e of i) {
		let t = new c(e.geometry, r);
		t.userData.isOutline = !0, t.castShadow = !1, t.receiveShadow = !1, e.add(t);
	}
	return r;
}
//#endregion
export { p as a, d as i, u as n, g as o, f as r, h as s, v as t };
