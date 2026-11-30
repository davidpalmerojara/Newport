import { Yt as e, bt as t, c as n, g as r, o as i, t as a, vt as o, xt as s } from "./palette.js";
import { r as c, t as l } from "./GLTFLoader.js";
import { a as u, o as d } from "./materials.js";
//#region .research/plataformgame/src/art/assets.js
var f = [
	"ruin_pillar_a",
	"ruin_pillar_b",
	"ruin_arch",
	"ruin_head",
	"temple_stepped",
	"jungle_tree_giant",
	"palm_tree",
	"fern",
	"monstera",
	"heliconia",
	"bush_jungle",
	"stone_block",
	"relic_block",
	"rock_mossy_a",
	"rock_mossy_b",
	"crate",
	"rope_bridge_segment",
	"vine_hang"
], p = {
	palm_tree: {
		h: 7,
		amp: .22,
		flutter: .035
	},
	fern: {
		h: .7,
		amp: .05,
		flutter: .018
	},
	monstera: {
		h: 1.5,
		amp: .07,
		flutter: .02
	},
	heliconia: {
		h: 1.8,
		amp: .09,
		flutter: .02
	},
	bush_jungle: {
		h: 1.3,
		amp: .045,
		flutter: .018
	},
	vine_hang: {
		h: 3,
		amp: .22,
		flutter: .03,
		dir: -1
	},
	jungle_tree_giant: {
		h: 18,
		amp: .35,
		flutter: .06,
		only: ["Canopy"]
	}
}, m = /* @__PURE__ */ new Set([
	"palm_tree",
	"fern",
	"monstera",
	"heliconia",
	"bush_jungle",
	"vine_hang"
]), h = /* @__PURE__ */ new Map(), g = /* @__PURE__ */ new WeakMap(), _ = /* @__PURE__ */ new Map(), v = null, y = null, b = "\nuniform float uTime; uniform float uSwayAmp; uniform float uSwayH; uniform float uSwayDir; uniform float uFlutter;\nvec3 kitSway(vec3 p) {\n#ifdef USE_INSTANCING\n  vec3 wo = (modelMatrix * instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0)).xyz;   // world map: a phase per instance\n#else\n  vec3 wo = (modelMatrix * vec4(0.0, 0.0, 0.0, 1.0)).xyz;\n#endif\n  float h = clamp(uSwayDir * p.y / uSwayH, 0.0, 1.6);\n  float hh = h * h;\n  float ph = wo.x * 0.37 + wo.z * 0.21;\n  float gust = smoothstep(0.45, 1.0, sin(uTime * 0.55 + ph * 0.5) * 0.5 + 0.5);\n  float s = sin(uTime * 1.5 + ph) * 0.55 + sin(uTime * 2.7 + ph * 1.7 + p.y * 0.35) * 0.22 + gust * 0.7;\n  vec3 o = vec3(s * uSwayAmp * hh, 0.0, cos(uTime * 1.25 + ph * 1.3) * uSwayAmp * 0.35 * hh);\n  float fl = sin(uTime * 5.1 + dot(p, vec3(3.1, 1.7, 2.3))) * uFlutter * min(h * 2.0, 1.0);\n  o += vec3(fl * 0.5, fl, fl * 0.3);\n  return o;\n}";
function x(e, t) {
	e.uniforms.uTime = u.uTime, e.uniforms.uSwayAmp = { value: t.amp }, e.uniforms.uSwayH = { value: t.h }, e.uniforms.uSwayDir = { value: t.dir ?? 1 }, e.uniforms.uFlutter = { value: t.flutter ?? .02 }, e.vertexShader = e.vertexShader.replace("#include <common>", `#include <common>\n${b}`).replace("#include <begin_vertex>", "#include <begin_vertex>\ntransformed += kitSway(position);");
}
function S() {
	return v ||= d({
		vertexColors: !0,
		rim: .5,
		sheen: .16
	}), v;
}
function C() {
	return y || (y = new t({ color: new r(a.glyphGlow).multiplyScalar(1.15) }), y.toneMapped = !1, y.userData.isGlyphGlow = !0), y;
}
function w(t, n) {
	let r = m.has(t) ? 2 : 0, i = d({
		vertexColors: !0,
		rim: .45,
		sheen: .2,
		side: r
	}), a = i.onBeforeCompile;
	i.onBeforeCompile = (e, t) => {
		a(e, t), x(e, n);
	};
	let o = i.customProgramCacheKey;
	i.customProgramCacheKey = () => `${o()}-sway`;
	let c = new s({
		depthPacking: e,
		side: r
	});
	return c.onBeforeCompile = (e) => x(e, n), c.customProgramCacheKey = () => "kitdepth-sway", {
		mat: i,
		depth: c
	};
}
function T(e) {
	let t = e.geometry;
	for (let e of ["position", "normal"]) {
		let r = t.attributes[e];
		if (!r || r.array instanceof Float32Array) continue;
		let i = new Float32Array(r.count * 3);
		for (let e = 0; e < r.count; e++) i[e * 3] = r.getX(e), i[e * 3 + 1] = r.getY(e), i[e * 3 + 2] = r.getZ(e);
		t.setAttribute(e, new n(i, 3));
	}
	e.updateMatrix(), e.matrix.equals(new o()) || (t.applyMatrix4(e.matrix), e.position.set(0, 0, 0), e.quaternion.identity(), e.scale.set(1, 1, 1), e.updateMatrix()), t.computeBoundingBox(), t.computeBoundingSphere();
}
function E(e, t) {
	let n = t.getObjectByName(e) || t;
	n.name = e;
	let r = p[e], i = r ? w(e, r) : null, a = m.has(e) && !r ? d({
		vertexColors: !0,
		rim: .5,
		side: 2
	}) : null;
	return n.traverse((e) => {
		e.isMesh && (T(e), e.geometry.userData.persistent = !0);
	}), n.traverse((t) => {
		if (!t.isMesh) return;
		let o = /_Glow$/.test(t.name) || /_Glow$/.test(t.parent?.name ?? "");
		if (t.geometry.attributes.color === void 0 && !o && console.warn(`[assets] ${e}/${t.name} has no COLOR_0`), o) {
			t.material = C(), t.castShadow = !1, t.receiveShadow = !1, t.userData.glow = !0;
			return;
		}
		let s = !!r;
		if (r?.only) {
			s = !1;
			for (let e = t; e && e !== n.parent; e = e.parent) r.only.includes(e.name) && (s = !0);
		}
		s ? (t.material = i.mat, g.set(i.mat, i.depth), t.customDepthMaterial = i.depth) : t.material = a || S(), t.castShadow = !0, t.receiveShadow = !0;
	}), n.position.set(0, 0, 0), n.updateMatrixWorld(!0), n;
}
var D = new l();
async function O(e = f) {
	await Promise.all(e.map((e) => {
		if (h.has(e)) return null;
		if (_.has(e)) return _.get(e);
		let t = c(D, e).then((t) => {
			h.set(e, E(e, t.scene)), _.delete(e);
		});
		return _.set(e, t), t;
	}));
}
function k(e) {
	return h.has(e);
}
function A(e) {
	let t = h.get(e);
	if (!t) throw Error(`[assets] "${e}" not loaded — call loadAssets() first`);
	let n = t.clone(!0);
	return n.traverse((e) => {
		e.isMesh && g.has(e.material) && (e.customDepthMaterial = g.get(e.material));
	}), n;
}
function j(e) {
	let t = h.get(e);
	return t ? new i().setFromObject(t) : null;
}
//#endregion
export { f as ASSET_NAMES, j as assetBounds, A as cloneAsset, k as hasAsset, O as loadAssets };
