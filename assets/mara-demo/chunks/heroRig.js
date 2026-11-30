import { Hn as e, Ht as t, Jn as n, V as r, c as i, g as a, j as o, t as s, vr as c, vt as l, yr as u } from "./palette.js";
import { a as d, n as f, r as p, t as m } from "./GLTFLoader.js";
import { o as h } from "./materials.js";
import { d as g, n as _ } from "./liana.js";
//#region .research/plataformgame/src/actors/heroRig.js
d("hero");
var v = [
	"Shoulder",
	"UpperArm",
	"LowerArm",
	"Hand",
	"UpperLeg",
	"LowerLeg",
	"Foot",
	"Toe"
], y = [
	"Hips",
	"Spine",
	"Chest",
	"Neck",
	"Head"
];
for (let e of ["L", "R"]) for (let t of v) y.push(`${t}.${e}`);
var b = Object.fromEntries(y.map((e, t) => [e, t])), x = y.length, S = /* @__PURE__ */ new Set(["LowerArm", "Hand"]), C = Math.PI * 2, w = _.handY, T = (e, t, n) => Math.min(n, Math.max(t, e)), E = (e, t, n) => e + (t - e) * n, D = (e, t, n) => {
	let r = T((n - e) / (t - e), 0, 1);
	return r * r * (3 - 2 * r);
}, O = (e, t, n, r) => E(e, t, 1 - Math.exp(-n * r)), k = x * 3 + 3, A = class {
	constructor() {
		this.d = new Float32Array(x * 3 + 3 + 14);
	}
	ik(e, t, n, r, i, a, o, s) {
		let c = k + (e === "L" ? 0 : 7), l = this.d;
		return l[c] += t, l[c + 1] += n * t, l[c + 2] += r * t, l[c + 3] += i * t, l[c + 4] += a * t, l[c + 5] += o * t, l[c + 6] += s * t, this;
	}
	zero() {
		return this.d.fill(0), this;
	}
	s(e, t = 0, n = 0, r = 0) {
		let i = b[e] * 3;
		return this.d[i] = t, this.d[i + 1] = n, this.d[i + 2] = r, this;
	}
	a(e, t = 0, n = 0, r = 0) {
		let i = b[e] * 3;
		return this.d[i] += t, this.d[i + 1] += n, this.d[i + 2] += r, this;
	}
	both(e, t = 0, n = 0, r = 0) {
		return this.s(`${e}.L`, t, n, r), this.s(`${e}.R`, t, n, r), this;
	}
	hips(e, t, n) {
		let r = x * 3;
		return this.d[r] = e, this.d[r + 1] = t, this.d[r + 2] = n, this;
	}
	addScaled(e, t) {
		if (t === 0) return this;
		let n = this.d, r = e.d;
		for (let e = 0; e < n.length; e++) n[e] += r[e] * t;
		return this;
	}
	mul(e) {
		let t = this.d;
		for (let n = 0; n < t.length; n++) t[n] *= e;
		return this;
	}
	get(e, t) {
		return this.d[b[e] * 3 + t];
	}
};
function j(t = s.uiInk, n = .012) {
	return new e({
		uniforms: {
			uColor: { value: new a(t) },
			uThickness: { value: n },
			uRefDist: { value: 7 }
		},
		vertexShader: "\n      uniform float uThickness; uniform float uRefDist;\n      attribute float outlineW;\n      #include <common>\n      #include <skinning_pars_vertex>\n      void main() {\n        #include <skinbase_vertex>\n        #include <beginnormal_vertex>\n        #include <skinnormal_vertex>\n        #include <begin_vertex>\n        #include <skinning_vertex>\n        vec4 mv = modelViewMatrix * vec4(transformed, 1.0);\n        vec3 nV = normalize(normalMatrix * objectNormal);\n        float t = uThickness * outlineW * clamp(-mv.z / uRefDist, 0.28, 1.0);\n        mv.xyz += nV * t;\n        mv.z -= t * 0.5;\n        gl_Position = projectionMatrix * mv;\n      }",
		fragmentShader: "\n      uniform vec3 uColor;\n      void main() { gl_FragColor = vec4(uColor, 1.0);\n        #include <colorspace_fragment>\n      }",
		side: 1,
		polygonOffset: !0,
		polygonOffsetFactor: 2,
		polygonOffsetUnits: 4
	});
}
var M = null, N = null;
function P() {
	if (N) return N;
	let e = h({
		vertexColors: !0,
		rim: .8,
		rimPower: 3,
		sheen: .22,
		spec: 0
	}), t = h({
		vertexColors: !0,
		rim: 0,
		sheen: 0
	});
	return t.polygonOffset = !0, t.polygonOffsetFactor = -2, t.polygonOffsetUnits = -2, N = {
		body: e,
		face: t,
		outline: j(s.uiInk, .012)
	}, N;
}
function F(e) {
	if (e.userData.heroSplit) return;
	let t = e.getAttribute("color");
	if (!t) return;
	let n = t.count, r = new Float32Array(n * 3), a = new Float32Array(n);
	for (let e = 0; e < n; e++) r[e * 3] = t.getX(e), r[e * 3 + 1] = t.getY(e), r[e * 3 + 2] = t.getZ(e), a[e] = t.itemSize > 3 ? t.getW(e) : 1;
	e.setAttribute("color", new i(r, 3)), e.setAttribute("outlineW", new i(a, 1)), e.userData.heroSplit = !0;
}
async function I(e = {}) {
	M ??= p(new m(), "hero");
	let t = await M;
	return new K(f(t.scene), e);
}
var L = new t(), R = new t(), z = new t(), B = new o(), V = new u(), H = new u(), U = new u(), W = new l(), G = class {
	constructor(e, n) {
		this.bones = e, this.p = n, this.n = e.length, this.rest = e.map((e) => e.quaternion.clone()), this.axis = [], this.len = [];
		for (let t = 0; t < this.n; t++) {
			let n = e[t + 1];
			n ? (this.axis.push(n.position.clone().normalize()), this.len.push(n.position.length())) : (this.axis.push(this.axis[t - 1].clone()), this.len.push(this.len[t - 1]));
		}
		this.nrm = e.map((e) => new u(0, 0, 1).applyQuaternion(e.getWorldQuaternion(new t()).invert())), this.P = Array.from({ length: this.n + 1 }, () => new u()), this.Pp = Array.from({ length: this.n + 1 }, () => new u()), this.T = Array.from({ length: this.n + 1 }, () => new u()), this.init = !1;
	}
	_targets() {
		let e = this.bones[0], t = e.parent;
		t.updateWorldMatrix(!0, !1);
		let n = t.getWorldQuaternion(z);
		e.getWorldPosition(this.T[0]);
		let r = R.copy(n);
		for (let e = 0; e < this.n; e++) r.multiply(this.rest[e]), V.copy(this.axis[e]).applyQuaternion(r).multiplyScalar(this.len[e] * this._scale), this.T[e + 1].copy(this.T[e]).add(V);
	}
	reset(e) {
		this._scale = this._worldScale(), this._targets();
		for (let t = 0; t <= this.n; t++) this.P[t].copy(this.T[t]).sub(e), this.Pp[t].copy(this.P[t]);
		this.init = !0;
	}
	_worldScale() {
		return this.bones[0].getWorldScale(U), (U.x + U.y + U.z) / 3;
	}
	step(e, t, n, r) {
		this.init || this.reset(t), this._scale = this._worldScale(), this._targets();
		let i = this.p, a = this.P, o = this.Pp, s = this.T, c = this.n;
		a[0].copy(s[0]).sub(t), o[0].copy(a[0]);
		let l = e * e, u = Math.exp(-i.damp * e);
		for (let e = 1; e <= c; e++) {
			let d = e / c, f = a[e];
			V.copy(f).sub(o[e]).multiplyScalar(u), o[e].copy(f);
			let p = s[e].x - t.x, m = s[e].y - t.y, h = s[e].z - t.z, g = i.stiff * E(1, i.stiffTip ?? .4, d), _ = (p - f.x) * g, v = (m - f.y) * g - i.grav, y = (h - f.z) * g;
			if (_ += -n.dvx * i.drag - n.ax * i.inertia, v += -n.dvy * i.drag - n.ay * i.inertia, i.flutter) {
				let t = Math.min(1.5, Math.hypot(n.vx, n.vy) / 9), a = Math.sin(r * i.flutterFreq - e * 1.35 + i.phase) * i.flutter * t * d;
				v += a;
			}
			f.x += V.x + _ * l, f.y += V.y + v * l, f.z += V.z + y * l, i.planar && (f.z += (a[0].z - f.z) * i.planar * n.planarK * d);
		}
		for (let e = 0; e < 2; e++) for (let e = 1; e <= c; e++) {
			let t = this.len[e - 1] * this._scale;
			V.copy(a[e]).sub(a[e - 1]);
			let r = V.length() || 1e-6;
			a[e].copy(a[e - 1]).addScaledVector(V, t / r), n.wallX !== null && Math.sign(n.wallX) * (a[e].x - n.wallX) > 0 && (a[e].x = n.wallX);
			for (let t of n.colliders) {
				if (t.skip && t.skip(e)) continue;
				H.subVectors(t.b, t.a);
				let n = T(U.subVectors(a[e], t.a).dot(H) / Math.max(1e-6, H.lengthSq()), 0, 1);
				H.multiplyScalar(n).add(t.a), U.subVectors(a[e], H);
				let r = U.length();
				r < t.r && (r < 1e-5 ? U.set(0, 0, -1) : U.multiplyScalar(1 / r), a[e].copy(H).addScaledVector(U, t.r));
			}
		}
		for (let e = 0; e < c; e++) {
			let t = this.bones[e];
			t.quaternion.copy(this.rest[e]), t.updateWorldMatrix(!0, !1);
			let n = t.getWorldQuaternion(L);
			V.copy(this.axis[e]).applyQuaternion(n), H.copy(a[e + 1]).sub(a[e]).normalize(), R.setFromUnitVectors(V, H);
			let r = t.parent.getWorldQuaternion(z);
			if (L.copy(r).invert().multiply(R).multiply(r), t.quaternion.premultiply(L), t.updateWorldMatrix(!1, !1), i.faceZ) {
				let n = t.getWorldQuaternion(L), r = V.copy(this.axis[e]).applyQuaternion(n).normalize(), a = H.copy(this.nrm[e]).applyQuaternion(n);
				if (a.addScaledVector(r, -a.dot(r)), U.set(0, 0, 1).addScaledVector(r, -r.z), a.lengthSq() > 1e-6 && U.lengthSq() > 1e-4) {
					a.normalize(), U.normalize(), a.dot(U) < 0 && U.negate();
					let e = Math.atan2(H.crossVectors(a, U).dot(r), a.dot(U)) * i.faceZ;
					R.setFromAxisAngle(r, e), t.parent.getWorldQuaternion(z), L.copy(z).invert().multiply(R).multiply(z), t.quaternion.premultiply(L), t.updateWorldMatrix(!1, !1);
				}
			}
		}
	}
}, K = class {
	constructor(e, i = {}) {
		this.root = new r(), this.root.name = "HeroRoot", this.yawGroup = new r(), this.squash = new r(), this.swingG = new r(), this.swingOff = new r(), this.swingG.position.y = w, this.swingOff.position.y = -w, this.root.add(this.swingG), this.swingG.add(this.swingOff), this.swingOff.add(this.yawGroup), this.yawGroup.add(this.squash), this.squash.add(e), this.model = e;
		let a = P();
		if (this.meshes = [], this.outline = a.outline, e.traverse((e) => {
			if (!e.isMesh) return;
			let t = /eye/i.test(e.name) || /eye/i.test(e.material?.name ?? "");
			F(e.geometry), e.material = t ? a.face : a.body, e.castShadow = !t, e.receiveShadow = !!i.receiveShadow, e.frustumCulled = !1, e.userData.noOutline = t, this.meshes.push(e);
		}), i.outline !== !1) for (let e of this.meshes) {
			if (e.userData.noOutline || !e.isSkinnedMesh) continue;
			let t = new n(e.geometry, a.outline);
			t.bind(e.skeleton, e.bindMatrix), t.userData.isOutline = !0, t.castShadow = !1, t.frustumCulled = !1, e.parent.add(t), t.position.copy(e.position), t.quaternion.copy(e.quaternion), t.scale.copy(e.scale);
		}
		let o = {};
		e.traverse((e) => {
			e.isBone && (o[e.name] = e);
		});
		let s = (e) => o[e] ?? o[e.replace(/\./g, "")] ?? null;
		this.bones = {};
		for (let e of [
			...y,
			"Pony.1",
			"Pony.2",
			"Pony.3",
			"Pony.4",
			"ScarfA.1",
			"ScarfA.2",
			"ScarfA.3",
			"ScarfA.4",
			"ScarfA.5",
			"ScarfB.1",
			"ScarfB.2",
			"ScarfB.3",
			"ScarfB.4"
		]) {
			let t = s(e);
			t || console.warn("[heroRig] missing bone", e), this.bones[e] = t;
		}
		e.updateMatrixWorld(!0), this.rest = {};
		let d = (e) => this.bones[e].getWorldPosition(new u()), f = d("Hand.L").sub(d("LowerArm.L")).normalize(), p = new u().crossVectors(f, new u(0, 0, 1)).normalize(), m = new u().crossVectors(p, f).normalize();
		this._F = new t().setFromRotationMatrix(new l().makeBasis(p, f, m)), this._Fi = this._F.clone().invert(), this._armD0 = d("LowerArm.L").sub(d("UpperArm.L")).normalize();
		for (let e of y) {
			let n = this.bones[e], r = n.getWorldQuaternion(new t()), i = e.split(".")[0];
			this.rest[e] = {
				q: n.quaternion.clone(),
				p: n.position.clone(),
				B: r,
				Bi: r.clone().invert(),
				mirror: e.endsWith(".R"),
				mode: i === "UpperArm" ? "arm" : S.has(i) ? "hinge" : "euler"
			};
		}
		this.legLen = {
			thigh: this.bones["UpperLeg.L"].getWorldPosition(new u()).distanceTo(this.bones["LowerLeg.L"].getWorldPosition(new u())),
			shin: this.bones["LowerLeg.L"].getWorldPosition(new u()).distanceTo(this.bones["Foot.L"].getWorldPosition(new u()))
		};
		let h = (e) => e.map((e) => this.bones[e]).filter(Boolean);
		this.chains = [
			new G(h([
				"Pony.1",
				"Pony.2",
				"Pony.3",
				"Pony.4"
			]), {
				stiff: 90,
				stiffTip: .35,
				damp: 4,
				grav: 6,
				drag: 1.2,
				inertia: .45,
				flutter: 1.2,
				flutterFreq: 9,
				phase: 0,
				kind: "pony"
			}),
			new G(h([
				"ScarfA.1",
				"ScarfA.2",
				"ScarfA.3",
				"ScarfA.4",
				"ScarfA.5"
			]), {
				stiff: 9,
				stiffTip: .25,
				damp: 3,
				grav: 7,
				drag: 3.4,
				inertia: .6,
				flutter: 12,
				flutterFreq: 11,
				phase: 0,
				planar: .12,
				faceZ: .6,
				kind: "scarf"
			}),
			new G(h([
				"ScarfB.1",
				"ScarfB.2",
				"ScarfB.3",
				"ScarfB.4"
			]), {
				stiff: 10,
				stiffTip: .25,
				damp: 3.2,
				grav: 7,
				drag: 3.2,
				inertia: .6,
				flutter: 10,
				flutterFreq: 12.5,
				phase: 1.9,
				planar: .12,
				faceZ: .6,
				kind: "scarf"
			})
		], this._colliders = [
			{
				a: new u(),
				b: new u(),
				r: .13
			},
			{
				a: new u(),
				b: new u(),
				r: .125
			},
			{
				a: new u(),
				b: new u(),
				r: .15
			}
		], this.t = 0, this.facing = 1, this.yaw = 1.1, this.yawVel = 0, this.phase = 0, this.w = {
			idle: 1,
			move: 0,
			skid: 0,
			air: 0,
			wall: 0,
			glide: 0,
			crouch: 0,
			victory: 0,
			liana: 0,
			look: 0,
			hurt: 0,
			land: 0
		}, this.lia = {
			L: null,
			wC: 0,
			ph: 0,
			lastR: 0,
			mode: "climb"
		}, this.gp = {
			tuck: 0,
			slam: 0,
			impact: 0,
			spin: 0,
			spinT: 0,
			prev: 0,
			impactT: 10
		}, this.sq = {
			x: 0,
			v: 0
		}, this.landT = 10, this.landAmt = 0, this.wasGrounded = !0, this.lastVy = 0, this.prevV = new c(), this.acc = new c(), this.lookT = 0, this.lookYaw = 0, this.lookTarget = 0, this.nextLook = 3.5, this.airT = 0, this.hurtT = 10, this.wallSide = 1, this.moveSpeed = 0, this.wallDist = i.wallDist ?? .32, this.autoSquash = i.autoSquash !== !1, this._pose = new A(), this._tmp = new A(), this._origin = new u(), this.setFacing(1, !0);
	}
	setFacing(e, t = !1) {
		this.facing = e < 0 ? -1 : 1, t && (this.yaw = this.facing * 1.1, this.yawVel = 0, this.yawGroup.rotation.y = this.yaw);
	}
	kick(e) {
		this.sq.v += e;
	}
	_legIK(e, t, n, r, i = 0, a = 0) {
		let o = this.legLen.thigh, s = this.legLen.shin, c = (o + s) * .995 - n, l = T(Math.hypot(c, r), .05, (o + s) * .999), u = Math.PI - Math.acos(T((o * o + s * s - l * l) / (2 * o * s), -1, 1)), d = Math.atan2(r, c) + Math.acos(T((o * o + l * l - s * s) / (2 * o * l), -1, 1));
		e.s(`UpperLeg.${t}`, -d - a, 0, e.get(`UpperLeg.${t}`, 2)), e.s(`LowerLeg.${t}`, u, 0, 0), e.s(`Foot.${t}`, d - u + a + i, 0, 0);
	}
	_idle(e, t) {
		e.zero();
		let n = Math.sin(t * C / 3.4), r = Math.sin(t * C / 7);
		e.hips(.012 * r, -.006 + .003 * n, 0), e.s("Hips", 0, .05, -.035 * r - .02), e.s("Spine", .02, -.03, .02 * r + .015), e.s("Chest", -.03 - .012 * n, -.04, .012 * r), e.s("Neck", .02, 0, -.01), e.s("Head", .03 + .01 * n, 0, .035 - .015 * r), e.s("UpperLeg.L", 0, 0, .06), e.s("UpperLeg.R", 0, 0, .05), this._legIK(e, "L", .022 + .01 * r, .02, 0), this._legIK(e, "R", .006 - .004 * r, -.01, 0), e.s("UpperLeg.L", e.get("UpperLeg.L", 0), .12, .08), e.s("UpperLeg.R", e.get("UpperLeg.R", 0), -.06, .05), e.s("Shoulder.L", 0, 0, -.02 + .01 * n), e.s("Shoulder.R", 0, 0, -.03 + .01 * n), e.s("UpperArm.R", .06, .1, -.58 + .015 * n), e.s("LowerArm.R", .32, .25, 0), e.s("Hand.R", .15, 0, .1), e.s("UpperArm.L", .35, -.9, -.1), e.s("LowerArm.L", 1.5, 0, 0), e.s("Hand.L", .35, 0, -.55);
		let i = .012 * r;
		e.ik("L", 1, .205 + i, 1.045, .035, .52, 1.18, -.2);
	}
	_run(e, t, n) {
		e.zero();
		let r = t * C, i = Math.sin(r), a = Math.cos(r), o = E(.42, .78, n), s = (e) => (.5 + .5 * Math.cos(e)) ** 3;
		for (let [t, i] of [["L", 0], ["R", Math.PI]]) {
			let a = r + i, c = Math.sin(a), l = -o * c - E(.05, .22, n), u = E(.1, .32, n) + E(.95, 1.75, n) * s(a - .25) + .25 * Math.max(0, Math.sin(a - .5)) * (1 - n), d = E(-.05, .25, n) + .45 * Math.sin(a - 1.9) * E(.6, 1, n);
			e.s(`UpperLeg.${t}`, l, 0, .04), e.s(`LowerLeg.${t}`, u, 0, 0), e.s(`Foot.${t}`, d - .1, 0, 0), e.s(`Toe.${t}`, -.25 * Math.max(0, Math.sin(a + 2.2)), 0, 0);
			let f = E(.45, 1, n);
			e.s(`UpperArm.${t}`, f * c + .05, .15, E(-.58, -.44, n)), e.s(`LowerArm.${t}`, E(.35, 1.45, n) - E(.15, .35, n) * c, .25, 0), e.s(`Hand.${t}`, .2, 0, .15);
		}
		let c = Math.cos(2 * r);
		e.hips(0, E(-.01, -.05, n) - E(.012, .03, n) * c, 0), e.s("Hips", E(.03, .1, n), -E(.12, .2, n) * i, .04 * a), e.s("Spine", E(.03, .12, n), E(.1, .16, n) * i, 0), e.s("Chest", E(.02, .1, n) - .03 * c * n, E(.08, .16, n) * i, -.02 * a), e.s("Neck", -E(.02, .1, n), -E(.05, .12, n) * i, 0), e.s("Head", -E(.03, .14, n) + .03 * c * n, -.08 * i, 0);
	}
	_skid(e, t) {
		e.zero(), e.hips(0, -.1, 0), e.s("Hips", -.12, .25, 0), e.s("Spine", -.18, .15, -.05), e.s("Chest", -.12, .1, -.05), e.s("Head", .1, -.2, .05), e.s("UpperLeg.L", -.9, 0, .1), e.s("LowerLeg.L", .25, 0, 0), e.s("Foot.L", -.35, 0, 0), e.s("UpperLeg.R", .15, 0, .12), e.s("LowerLeg.R", 1.25, 0, 0), e.s("Foot.R", .1, 0, 0), e.s("UpperArm.L", -.55, .2, .95), e.s("LowerArm.L", .35, 0, 0), e.s("Hand.L", -.3, 0, 0), e.s("UpperArm.R", .5, .1, -.1), e.s("LowerArm.R", .9, .2, 0), e.s("Shoulder.L", 0, 0, .12);
		let n = Math.sin(t * 60) * .015;
		e.a("Chest", n, 0, 0);
	}
	_air(e, t, n) {
		e.zero();
		let r = D(.5, 5, t), i = D(-.5, -6, t), a = Math.max(0, 1 - r - i), o = this._tmp;
		if (r > 0 && (o.zero(), o.s("Hips", -.05, .1, 0), o.s("Spine", -.08, .08, 0), o.s("Chest", -.08, .08, 0), o.s("Neck", -.08), o.s("Head", -.12), o.s("UpperLeg.L", -1.35, 0, .08), o.s("LowerLeg.L", 1.9, 0, 0), o.s("Foot.L", .35, 0, 0), o.s("UpperLeg.R", .28, 0, .04), o.s("LowerLeg.R", .55, 0, 0), o.s("Foot.R", .7, 0, 0), o.s("Toe.R", .2), o.s("UpperArm.R", -.45, .2, 2), o.s("LowerArm.R", .35, 0, 0), o.s("Hand.R", -.1, 0, 0), o.s("Shoulder.R", 0, 0, .18), o.s("UpperArm.L", .55, .2, -.15), o.s("LowerArm.L", .75, .2, 0), o.s("Hand.L", .2), e.addScaled(o, r)), a > 0 && (o.zero(), o.s("Spine", .05), o.s("Chest", .02), o.s("Head", -.02), o.s("UpperLeg.L", -.85, 0, .1), o.s("LowerLeg.L", 1.3, 0, 0), o.s("Foot.L", .3), o.s("UpperLeg.R", -.25, 0, .1), o.s("LowerLeg.R", 1, 0, 0), o.s("Foot.R", .4), o.s("UpperArm.L", -.4, .1, .35), o.s("LowerArm.L", 1, .2), o.s("Hand.L", .1), o.s("UpperArm.R", -.25, .2, 1.35), o.s("LowerArm.R", .75, .2), o.s("Hand.R", -.1), o.s("Shoulder.R", 0, 0, .12), e.addScaled(o, a)), i > 0) {
			o.zero();
			let t = Math.sin(n * 7) * .05;
			o.s("Hips", 0, -.05, 0), o.s("Spine", -.04), o.s("Chest", -.06), o.s("Neck", .08), o.s("Head", .1), o.s("UpperLeg.L", -.25, 0, .14), o.s("LowerLeg.L", .35, 0, 0), o.s("Foot.L", .1), o.s("UpperLeg.R", .1, 0, .1), o.s("LowerLeg.R", .45, 0, 0), o.s("Foot.R", .35), o.s("UpperArm.L", -.25 + t, .1, 1.85 + t), o.s("LowerArm.L", .5), o.s("Hand.L", -.35, 0, .1), o.s("UpperArm.R", -.05 - t, .1, 1.95 - t), o.s("LowerArm.R", .45), o.s("Hand.R", -.35, 0, .1), o.s("Shoulder.L", 0, 0, .12), o.s("Shoulder.R", 0, 0, .12), e.addScaled(o, i);
		}
	}
	_wall(e, t) {
		e.zero();
		let n = this.wallSide > 0 ? "L" : "R", r = n === "L" ? "R" : "L", i = n === "L" ? 1 : -1, a = Math.sin(t * 38) * .012;
		e.hips(0, -.04, -.05), e.s("Hips", .06, .12 * i, .03 * i), e.s("Spine", .1 + a, .1 * i, .04 * i), e.s("Chest", .04, .14 * i, .02 * i), e.s("Neck", -.05, .22 * i, 0), e.s("Head", .12, .3 * i, -.04 * i), e.s(`Shoulder.${n}`, 0, .04, .1), e.s(`UpperArm.${n}`, .6, 0, -.1), e.s(`LowerArm.${n}`, .4, 0, 0), e.s(`Hand.${n}`, -1.1, 0, .25);
		let o = this._w2m(this.wallSide * (this.wallDist - .035), 1.02, .1, U), s = this._w2m(this.wallSide * .05, .8, .45, H);
		e.ik(n, 1, o.x, o.y, o.z, s.x, s.y, s.z), e.s(`UpperArm.${r}`, -.45, .1, -.15), e.s(`LowerArm.${r}`, .85, .2, 0), e.s(`Hand.${r}`, .1, 0, .1), e.s(`UpperLeg.${r}`, .05, 0, .1), e.s(`LowerLeg.${r}`, 1.45, 0, 0), e.s(`Foot.${r}`, -.35), e.s(`UpperLeg.${n}`, -.55, 0, .08), e.s(`LowerLeg.${n}`, .75, 0, 0), e.s(`Foot.${n}`, .35);
	}
	_w2m(e, t, n, r) {
		return this.root.getWorldPosition(r), r.x += e, r.y += t, r.z += n, W.copy(this.model.matrixWorld).invert(), r.applyMatrix4(W);
	}
	_glide(e, t) {
		e.zero();
		let n = Math.sin(t * 3.2), r = Math.sin(t * 6.4 + 1);
		e.hips(0, .02, 0), e.s("Hips", .32 + .02 * n, 0, 0), e.s("Spine", .06), e.s("Chest", -.14 + .02 * n), e.s("Neck", -.22), e.s("Head", -.22, 0, 0), e.s("Shoulder.L", 0, -.06, .1), e.s("Shoulder.R", 0, -.06, .1), e.s("UpperArm.L", .3, .6, 1.3 + .07 * n), e.s("LowerArm.L", .18 + .05 * r), e.s("Hand.L", -.35, .3, .15), e.s("UpperArm.R", .3, .6, 1.3 - .07 * n), e.s("LowerArm.R", .18 - .05 * r), e.s("Hand.R", -.35, .3, .15), e.s("UpperLeg.L", .08, 0, .12), e.s("LowerLeg.L", .4 + .06 * n), e.s("Foot.L", .65), e.s("UpperLeg.R", .24, 0, .1), e.s("LowerLeg.R", .85 - .06 * n), e.s("Foot.R", .65);
	}
	_crouch(e, t) {
		e.zero();
		let n = Math.sin(t * C / 2.6), r = .36;
		e.hips(0, -.36, -.04), e.s("Hips", .25, .05, 0), e.s("Spine", .25 + .01 * n), e.s("Chest", .12), e.s("Neck", -.2), e.s("Head", -.3), this._legIK(e, "L", r, .07, 0, .25), this._legIK(e, "R", r, .02, 0, .25), e.s("UpperLeg.L", e.get("UpperLeg.L", 0), .12, .18), e.s("UpperLeg.R", e.get("UpperLeg.R", 0), -.05, .14), e.s("UpperArm.L", -.7, .2, -.22), e.s("LowerArm.L", .9, .3), e.s("Hand.L", .2), e.s("UpperArm.R", -.5, .2, -.3), e.s("LowerArm.R", 1.1, .3), e.s("Hand.R", .2);
	}
	_gpTuck(e) {
		e.zero(), e.hips(0, .12, 0), e.s("Hips", .35), e.s("Spine", .45), e.s("Chest", .3), e.s("Neck", .2), e.s("Head", .25), e.both("UpperLeg", -1.9, 0, .12), e.both("LowerLeg", 2.3, 0, 0), e.both("Foot", .5, 0, 0), e.both("UpperArm", -.9, .2, -.2), e.both("LowerArm", 1.9, .2, 0), e.both("Hand", .3, 0, 0);
	}
	_gpSlam(e, t) {
		e.zero();
		let n = Math.sin(t * 70) * .03;
		e.hips(0, .1, 0), e.s("Hips", .15), e.s("Spine", .12 + n), e.s("Chest", .05), e.s("Neck", .25), e.s("Head", .35), e.s("UpperLeg.L", -1.25, 0, .16), e.s("LowerLeg.L", 1.95, 0, 0), e.s("Foot.L", .45), e.s("UpperLeg.R", -1.1, 0, .12), e.s("LowerLeg.R", 1.85, 0, 0), e.s("Foot.R", .45), e.s("Shoulder.L", 0, 0, .3), e.s("Shoulder.R", 0, 0, .3), e.both("UpperArm", -.35, .3, 2.45), e.both("LowerArm", .55, .3, 0), e.both("Hand", -.2, 0, .2);
	}
	_gpImpact(e, t) {
		e.zero();
		let n = .46 * t;
		e.hips(0, -n, .02), e.s("Hips", .35 * t, .1, 0), e.s("Spine", .4 * t), e.s("Chest", .15 * t), e.s("Neck", -.25 * t), e.s("Head", -.35 * t), this._legIK(e, "L", n, .16, 0, .35 * t), this._legIK(e, "R", n * 1.1, -.12, 0, .35 * t), e.s("UpperLeg.L", e.get("UpperLeg.L", 0), .1, .22), e.s("UpperLeg.R", e.get("UpperLeg.R", 0), -.05, .18), e.s("UpperArm.L", -1.15 * t, .2, .25), e.s("LowerArm.L", .35 * t, .2), e.s("Hand.L", .6 * t), e.s("UpperArm.R", .45 * t, .2, .9 * t), e.s("LowerArm.R", .5 * t, .2), e.s("Hand.R", -.2);
	}
	_land(e, t) {
		e.zero();
		let n = .22 * t;
		e.hips(0, -n, 0), e.s("Spine", .3 * t), e.s("Chest", .1 * t), e.s("Head", -.25 * t), this._legIK(e, "L", n, .05), this._legIK(e, "R", n, -.02), e.s("UpperArm.L", -.3 * t, .1, .35 * t), e.s("LowerArm.L", .6 * t), e.s("UpperArm.R", -.2 * t, .1, .45 * t), e.s("LowerArm.R", .5 * t);
	}
	_victory(e, t) {
		e.zero();
		let n = Math.max(0, Math.sin(t * 5)) ** 2, r = Math.sin(t * C / 2.4);
		e.hips(0, -.015 - .02 * n, 0), e.s("Hips", 0, .12, .03), e.s("Spine", -.04, -.06, 0), e.s("Chest", -.12 - .02 * r, -.1, -.05), e.s("Neck", -.05, -.05, .02), e.s("Head", -.12 - .04 * n, .05, .1), this._legIK(e, "L", .02 + .02 * n, .03), this._legIK(e, "R", .02 + .02 * n, -.03), e.s("UpperLeg.L", e.get("UpperLeg.L", 0), .15, .16), e.s("UpperLeg.R", e.get("UpperLeg.R", 0), -.1, .14), e.s("Shoulder.R", 0, 0, .25 + .05 * n), e.s("UpperArm.R", -.35, .2, 2.35 + .12 * n), e.s("LowerArm.R", 1.25 - .35 * n, .4), e.s("Hand.R", .1, 0, .2), e.s("UpperArm.L", .35, -.9, -.1), e.s("LowerArm.L", 1.5, 0, 0), e.s("Hand.L", .35, 0, -.55), e.ik("L", 1, .205, 1.04, .035, .52, 1.18, -.2), e.ik("R", 1, -.21, 1.76 + .07 * n, .12, -.75, 1.4, -.15), e.s("Hand.R", 0, .3, 0);
	}
	_hurt(e, t) {
		e.zero();
		let n = Math.sin(t * 55) * .04;
		e.s("Spine", -.3 + n), e.s("Chest", -.2), e.s("Neck", -.1), e.s("Head", -.25, n * 3, .1), e.s("UpperArm.L", -.9, .2, .35), e.s("LowerArm.L", 1.7, .3), e.s("Hand.L", .3), e.s("UpperArm.R", -.7, .2, .2), e.s("LowerArm.R", 1.5, .3), e.s("Hand.R", .3), e.s("UpperLeg.L", -.3), e.s("LowerLeg.L", .5), e.hips(0, -.03, -.03);
	}
	_lianaHang(e, t, n) {
		e.zero();
		let r = n, i = r === "L" ? "R" : "L", a = Math.sin(t * C / 2.2);
		e.s("Shoulder.L", 0, 0, .3), e.s("Shoulder.R", 0, 0, .3), e.s(`UpperArm.${r}`, -.2, .15, 2.6), e.s(`LowerArm.${r}`, .18), e.s(`Hand.${r}`, -.25), e.s(`UpperArm.${i}`, -.1, .15, 2.45), e.s(`LowerArm.${i}`, .35), e.s(`Hand.${i}`, -.25), e.ik(r, 1, 0, w + .1, .05, r === "L" ? .35 : -.35, w - .2, -.25), e.ik(i, 1, 0, w - .08, .05, i === "L" ? .35 : -.35, w - .4, -.25), e.s("Spine", -.05 + .01 * a), e.s("Chest", -.12), e.s("Neck", .02), e.s("Head", .08), e.s("UpperLeg.L", -.22, 0, -.05), e.s("LowerLeg.L", .5), e.s("Foot.L", .35), e.s("UpperLeg.R", -.12, 0, -.1), e.s("LowerLeg.R", .75), e.s("Foot.R", .45);
	}
	_lianaPump(e, t) {
		e.zero();
		let n = Math.max(0, t), r = Math.max(0, -t);
		e.s("UpperLeg.L", -1.05 * n + .3 * r), e.s("UpperLeg.R", -.95 * n + .4 * r), e.s("LowerLeg.L", .1 * n + 1.35 * r), e.s("LowerLeg.R", .2 * n + 1.5 * r), e.s("Foot.L", .45 * n + .2 * r), e.s("Foot.R", .5 * n + .25 * r), e.s("Spine", -.18 * n + .2 * r), e.s("Chest", -.1 * n + .14 * r), e.s("Head", -.12 * n + .1 * r);
	}
	_lianaClimb(e, t) {
		e.zero();
		let n = .5 + .5 * Math.sin(t * C), r = (t, n) => e.ik(t, 1, 0, w - .1 + .42 * n, .05 + .12 * Math.sin(n * Math.PI), t === "L" ? .35 : -.35, w - .4, -.2);
		r("L", n), r("R", 1 - n), e.s("Shoulder.L", 0, 0, .2), e.s("Shoulder.R", 0, 0, .2), e.s("UpperArm.L", -.2, .15, 2.3 + .3 * n), e.s("UpperArm.R", -.2, .15, 2.6 - .3 * n), e.s("UpperLeg.L", -.2 - .9 * (1 - n), 0, .12), e.s("LowerLeg.L", .3 + 1.4 * (1 - n)), e.s("UpperLeg.R", -.2 - .9 * n, 0, .12), e.s("LowerLeg.R", .3 + 1.4 * n), e.s("Spine", .08), e.s("Head", -.15);
	}
	_lianaSlide(e, t) {
		e.zero(), e.ik("L", 1, 0, w + .02, .06, .4, w - .35, -.2), e.ik("R", 1, 0, w - .1, .06, -.4, w - .45, -.2), e.s("Shoulder.L", 0, 0, .2), e.s("Shoulder.R", 0, 0, .2), e.s("UpperArm.L", .1, .1, 2.2), e.s("LowerArm.L", .6), e.s("UpperArm.R", .1, .1, 2.1), e.s("LowerArm.R", .7), e.s("UpperLeg.L", -.35, 0, -.2), e.s("LowerLeg.L", .6), e.s("Foot.L", -.25), e.s("UpperLeg.R", -.25, 0, -.28), e.s("LowerLeg.R", .5), e.s("Foot.R", -.2), e.s("Spine", .12), e.s("Head", .35 + Math.sin(t * 40) * .01);
	}
	_lianaLaunch(e, t) {
		e.zero();
		let n = 1 - t;
		e.s("Shoulder.L", 0, 0, .18), e.s("Shoulder.R", 0, 0, .18), e.s("UpperArm.L", -1 * n - .2 * t, .2, 1.55 * n + 2.55 * t), e.s("LowerArm.L", .35 * n + .1 * t), e.s("UpperArm.R", -.8 * n - .2 * t, .2, 1.85 * n + 2.45 * t), e.s("LowerArm.R", .3 * n + .1 * t), e.s("Hand.L", -.2), e.s("Hand.R", -.2), e.s("Spine", -.18), e.s("Chest", -.22), e.s("Neck", -.1), e.s("Head", -.18 * n + .05 * t), e.s("UpperLeg.L", -1.25 * n - .1 * t, 0, .06), e.s("LowerLeg.L", 1.5 * n + .25 * t), e.s("Foot.L", .3 + .35 * t), e.s("UpperLeg.R", .4 * n - .05 * t, 0, .06), e.s("LowerLeg.R", .35 * n + .25 * t), e.s("Foot.R", .65);
	}
	_lianaBody(e, t, n) {
		let r = this.lia, i = this._tmp;
		this._lianaHang(e, t, n.facing > 0 ? "R" : "L"), r.wC > .001 && (e.mul(1 - r.wC), r.mode === "climb" ? this._lianaClimb(i, r.ph) : this._lianaSlide(i, t), e.addScaled(i, r.wC));
		let a = n.r + _.comOff, o = g(n.amp, a), s = o > .5 ? T(n.vt * n.facing / (.6 * o), -1, 1) : 0, c = (.35 + .65 * T(n.amp / .698, 0, 1)) * (n.pump ? 1 : .6) * (1 - r.wC);
		if (c > .001 && s !== 0 && (this._lianaPump(i, s), e.addScaled(i, c)), n.catchT < .18) {
			let t = .5 * (1 - n.catchT / .18) * r.catchDir;
			e.a("UpperLeg.L", -t), e.a("UpperLeg.R", -t);
		}
		let l = D(.35, 1, n.fray01);
		if (l > 0) {
			e.a("Head", -.45 * l), e.a("Neck", -.15 * l), e.a("Shoulder.L", 0, 0, .08 * l), e.a("Shoulder.R", 0, 0, .08 * l);
			let r = .025 * l * Math.sin(t * 43);
			if (e.a("LowerArm.L", r), e.a("LowerArm.R", -r), n.fray01 > .7) {
				let n = .18 * Math.sin(t * 11);
				e.a("UpperLeg.L", n), e.a("UpperLeg.R", -n);
			}
		}
	}
	update(e, t) {
		e = Math.min(Math.max(e, 0), 1 / 20), this.t += e;
		let n = this.t, r = t.vx || 0, i = t.vy || 0, a = !!t.grounded, o = t.runSpeed ?? 9, s = !a && t.wall ? Math.sign(t.wall) : 0, c = !a && !s && !!t.glide, l = a && !!t.crouch, u = a ? t.pose ?? "idle" : "idle", d = Math.abs(r);
		e > 0 && (this.acc.set((r - this.prevV.x) / e, (i - this.prevV.y) / e), this.acc.clampLength(0, 60)), this.prevV.set(r, i), a && !this.wasGrounded ? (this.landT = 0, this.landAmt = t.landImpact == null ? T(-this.lastVy / 16, .25, 1) : .25 + .75 * T(t.landImpact, 0, 1), this.autoSquash && this.kick(-2.5 - 3.5 * this.landAmt)) : !a && this.wasGrounded && i > 2 && this.autoSquash && this.kick(3.2), a ? this.airT = 0 : (this.lastVy = i, this.airT += e), this.wasGrounded = a, this.landT += e, t.hurt ? this.hurtT = 0 : this.hurtT += e, this.moveSpeed = O(this.moveSpeed, d, 10, e);
		let f = {
			idle: 0,
			move: 0,
			skid: 0,
			air: 0,
			wall: 0,
			glide: 0,
			crouch: 0,
			victory: 0,
			liana: 0
		}, p = t.liana || null;
		if (p) f.liana = 1;
		else if (s) f.wall = 1;
		else if (c) f.glide = 1;
		else if (!a) f.air = 1;
		else if (l) f.crouch = 1;
		else if (t.skid) f.skid = 1;
		else if (u === "victory") f.victory = 1;
		else {
			let e = D(.15, 1.1, this.moveSpeed);
			f.move = e, f.idle = 1 - e;
		}
		let m = p || this.w.liana > .01 || a && this.w.air > .5 ? 30 : 14, h = 0;
		for (let t in f) this.w[t] = O(this.w[t], f[t], m, e), h += this.w[t];
		for (let e in f) this.w[e] /= h || 1;
		this.w.look = O(this.w.look, u === "look" && a ? 1 : 0, 6, e), this.w.hurt = O(this.w.hurt, +(this.hurtT < .35), this.hurtT < .35 ? 25 : 6, e);
		let g = this.gp, _ = t.groundPound || 0;
		_ === 1 && g.prev !== 1 && (g.spinT = 0), _ === 3 && g.prev !== 3 && (g.impactT = 0), _ === 1 && (g.spinT += e), g.impactT += e, g.prev = _, g.tuck = O(g.tuck, +(_ === 1), 45, e), g.slam = O(g.slam, +(_ === 2), _ === 2 ? 40 : 14, e), g.impact = g.impactT < .34 ? Math.sin(Math.PI * T(g.impactT / .34, 0, 1)) ** .5 : 0;
		let v = this.landT < .32 ? Math.sin(Math.PI * T(this.landT / .32, 0, 1)) ** .7 * !!a : 0, y = D(2.5, o * .85, this.moveSpeed), b = E(1.35, 2.75, y) * (.6 + .4 * T(this.moveSpeed / Math.max(1, E(2.2, o, y)), 0, 1.3));
		this.phase = (this.phase + e * b * +(this.w.move > .01)) % 1, this.lookT += e, this.lookT > this.nextLook && (this.lookT = 0, this.nextLook = 3 + Math.random() * 4, this.lookTarget = this.lookTarget === 0 ? (Math.random() < .5 ? -1 : 1) * (.35 + Math.random() * .35) : 0), this.lookYaw = O(this.lookYaw, this.lookTarget * this.w.idle, 3.5, e);
		let x = this.lia;
		p ? ((!x.L || p.catchT < x.L.catchT) && (x.lastR = p.r, x.catchDir = Math.sign(p.vt * p.facing) || 1, x.wC = 0), x.ph += Math.abs(p.r - x.lastR), x.lastR = p.r, p.climb ? x.mode = "climb" : p.slide && (x.mode = "slide"), x.wC = O(x.wC, p.climb || p.slide ? 1 : 0, 18, e), x.L = Object.assign(x.Lc ??= {}, p)) : this.w.liana < .01 && (x.L = null);
		let S = this._pose.zero(), w = this._tmp2 ??= new A(), k = (e, t) => {
			t > .001 && (e(w), S.addScaled(w, t));
		};
		k((e) => this._idle(e, n), this.w.idle), k((e) => this._run(e, this.phase, y), this.w.move), k((e) => this._skid(e, n), this.w.skid), k((e) => this._air(e, i, n), this.w.air), k((e) => this._wall(e, n), this.w.wall), k((e) => this._glide(e, n), this.w.glide), k((e) => this._crouch(e, n), this.w.crouch), k((e) => this._victory(e, n), this.w.victory), x.L && k((e) => this._lianaBody(e, n, x.L), this.w.liana);
		let j = t.lianaLaunch;
		if (j && j.t < .35) {
			let e = (1 - j.t / .35) ** 1.5;
			S.mul(1 - e), this._lianaLaunch(w, +!!j.top), S.addScaled(w, e);
		}
		if (t.lianaDrop >= 0 && t.lianaDrop < .2) {
			let e = 1 - t.lianaDrop / .2;
			for (let t of ["L", "R"]) S.s(`UpperArm.${t}`, S.get(`UpperArm.${t}`, 0), S.get(`UpperArm.${t}`, 1), E(S.get(`UpperArm.${t}`, 2), 2.4, e));
		}
		let M = T(g.tuck + g.slam, 0, 1);
		if (M > .001 && (S.mul(1 - M), g.tuck > .001 && (this._gpTuck(w), S.addScaled(w, g.tuck)), g.slam > .001 && (this._gpSlam(w, n), S.addScaled(w, g.slam))), g.impact > .001 ? (S.mul(1 - g.impact), this._gpImpact(w, 1), S.addScaled(w, g.impact)) : v > .001 && (this._land(w, this.landAmt), S.addScaled(w, v)), this.w.hurt > .001 && (this._hurt(w, n), S.addScaled(w, this.w.hurt)), S.a("Head", -.05 * Math.abs(this.lookYaw), this.lookYaw * .8, 0), S.a("Neck", 0, this.lookYaw * .35, 0), this.w.look > .001) {
			let e = this.w.look;
			S.a("Chest", -.03 * e, -.25 * this.facing * e * 0), S.a("Neck", -.04 * e, -.3 * this.facing * e, 0), S.a("Head", -.1 * e, -.5 * this.facing * e, .06 * e);
		}
		let N = T(this.acc.x * this.facing * .004, -.12, .12) * this.w.move;
		S.a("Spine", N), this._applyPose(S);
		let P = E(.62, 1.12, T(this.w.move + this.w.air + this.w.skid + this.w.crouch * .6, 0, 1));
		P = E(P, .72, this.w.glide), P = E(P, .38, this.w.victory), P = E(P, .25, this.w.look), P = E(P, 1.2, this.w.liana);
		let F = this.facing * P;
		s && (this.wallSide = s), F = E(F, -this.wallSide * 1.3, this.w.wall), t.yaw != null && (F = t.yaw + Math.round((this.yaw - t.yaw) / C) * C);
		let I = 2 * Math.sqrt(320) * .95;
		this.yawVel += (-(this.yaw - F) * 320 - this.yawVel * I) * e, this.yaw += this.yawVel * e, this.yawGroup.rotation.y = this.yaw, this.swingG.rotation.z = t.swingTh ?? 0;
		let L = !a && !c && !s && !t.liana ? T(Math.abs(i) * .006, 0, .06) : 0;
		this.sq.v += (-(this.sq.x - L) * 380 - this.sq.v * 16) * e, this.sq.x = T(this.sq.x + this.sq.v * e, -.35, .35);
		let R = 1 + this.sq.x, z = 1 / Math.sqrt(Math.max(.3, R));
		if (this.squash.scale.set(z, R, z), _ === 1) g.spin = C * (1 - (1 - T(g.spinT / .2, 0, 1)) ** 2.2);
		else if (g.spin !== 0) {
			let t = Math.round(g.spin / C) * C;
			g.spin = O(g.spin, t, 30, e), Math.abs(g.spin - t) < .001 && (g.spin = 0);
		}
		let B = Math.sin(g.spin), V = Math.cos(g.spin);
		this.squash.rotation.x = g.spin, this.squash.position.set(0, .8 * R * (1 - V), -.8 * R * B), _ === 2 && (this.sq.v += 30 * e), this.root.updateMatrixWorld(!0), this._simulateChains(e, r, i);
	}
	_delta(e, t, n, r, i) {
		return e === "arm" ? (B.set(t, 0, r, "XYZ"), V.copy(this._armD0).applyEuler(B), i.setFromUnitVectors(this._armD0, V), z.setFromAxisAngle(V, n), i.premultiply(z)) : (B.set(t, n, r, "XYZ"), i.setFromEuler(B), e === "hinge" && i.premultiply(this._F).multiply(this._Fi), i);
	}
	_applyPose(e) {
		let t = e.d;
		for (let e = 0; e < x; e++) {
			let n = y[e], r = this.bones[n], i = this.rest[n];
			this._delta(i.mode, t[e * 3], t[e * 3 + 1], t[e * 3 + 2], L), i.mirror && (L.y = -L.y, L.z = -L.z), R.copy(i.Bi).multiply(L).multiply(i.B), r.quaternion.copy(i.q).multiply(R);
		}
		let n = this.bones.Hips, r = this.rest.Hips, i = x * 3;
		n.position.set(r.p.x + t[i], r.p.y + t[i + 1], r.p.z + t[i + 2]);
		let a = !1;
		for (let e of ["L", "R"]) t[k + (e === "L" ? 0 : 7)] > .01 && (a = !0);
		if (a) {
			this.model.updateMatrixWorld(!0);
			for (let e of ["L", "R"]) {
				let n = k + (e === "L" ? 0 : 7), r = t[n];
				r <= .01 || (V.set(t[n + 1] / r, t[n + 2] / r, t[n + 3] / r), H.set(t[n + 4] / r, t[n + 5] / r, t[n + 6] / r), this._solveArm(e, V, H, Math.min(1, r)));
			}
		}
	}
	_solveArm(e, n, r, i) {
		let a = this.bones[`UpperArm.${e}`], o = this.bones[`LowerArm.${e}`], s = this.bones[`Hand.${e}`], c = this.model.matrixWorld, l = this._ikT ??= new u(), d = this._ikP ??= new u();
		l.copy(n).applyMatrix4(c), d.copy(r).applyMatrix4(c);
		let f = a.getWorldPosition(this._ikS ??= new u()), p = o.getWorldPosition(this._ikE ??= new u()), m = s.getWorldPosition(this._ikW ??= new u()), h = f.distanceTo(p), g = p.distanceTo(m), _ = this._ikD ??= new u();
		_.subVectors(l, f);
		let v = T(_.length(), Math.abs(h - g) + .001, (h + g) * .999);
		_.normalize();
		let y = (h * h - g * g + v * v) / (2 * v), b = Math.sqrt(Math.max(0, h * h - y * y)), x = this._ikPV ??= new u();
		x.subVectors(d, f), x.addScaledVector(_, -x.dot(_)), x.lengthSq() < 1e-8 && x.set(0, -1, 0), x.normalize();
		let S = this._ikE2 ??= new u();
		S.copy(f).addScaledVector(_, y).addScaledVector(x, b);
		let C = this._ikT2 ??= new u();
		C.copy(f).addScaledVector(_, v);
		let w = (this._ikQ0u ??= new t()).copy(a.quaternion), E = (this._ikQ0l ??= new t()).copy(o.quaternion), D = this._ikTo ??= new u(), O = (e, t, n, r) => {
			U.subVectors(r, t).normalize(), D.subVectors(n, t).normalize(), R.setFromUnitVectors(U, D);
			let i = e.parent.getWorldQuaternion(z);
			L.copy(i).invert().multiply(R).multiply(i), e.quaternion.premultiply(L), e.updateWorldMatrix(!1, !0);
		};
		O(a, f, S, p), o.getWorldPosition(p), s.getWorldPosition(m), O(o, p, C, m), i < .999 && (a.quaternion.copy(w.slerp(a.quaternion, i)), o.quaternion.copy(E.slerp(o.quaternion, i)));
	}
	_simulateChains(e, t, n) {
		let r = this.root.getWorldPosition(this._origin), i = this.bones, a = this._colliders, o = (e, t) => e.getWorldPosition(t).sub(r);
		o(i.Spine, a[0].a), o(i.Chest, a[0].b);
		let s = V.set(0, 0, -.012).applyQuaternion(this.yawGroup.quaternion);
		a[0].a.add(s), a[0].b.add(s), a[0].b.y += .03, o(i.Head, a[1].a), a[1].a.y += .075, a[1].b.copy(a[1].a), o(i.Hips, a[2].a), a[2].b.copy(a[2].a), a[2].a.y -= .08;
		let c = this._env ??= {
			colliders: null,
			pony: [a[1], a[0]],
			scarf: [a[0], a[2]]
		};
		c.vx = t, c.vy = n, c.ax = this.acc.x, c.ay = this.acc.y;
		let l = Math.min(12, Math.hypot(t, n));
		c.dvx = t * l / 9, c.dvy = n * l / 9, c.planarK = Math.min(1, l / 6), c.wallX = this.w.wall > .3 ? this.wallSide * (this.wallDist - .03) : null;
		let u = Math.max(1, Math.ceil(e / (1 / 90))), d = e / u;
		for (let e = 0; e < u; e++) for (let t of this.chains) t.n !== 0 && (c.colliders = t.p.kind === "pony" ? c.pony : c.scarf, t.step(d, r, c, this.t + e * d));
	}
	resetSecondary() {
		this.root.updateMatrixWorld(!0);
		let e = this.root.getWorldPosition(this._origin);
		for (let t of this.chains) t.reset(e);
	}
};
//#endregion
export { K as HeroRig, j as heroOutlineMaterial, I as loadHero };
