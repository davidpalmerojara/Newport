//#region .research/plataformgame/src/game/liana.js
var e = Math.PI / 180, t = Object.freeze({
	handY: 1.95,
	comOff: 1,
	bodyMid: 1.14,
	rMin: 1.1,
	tipGrip: .1,
	grabR: .5,
	gripLo: 1,
	gripHi: 2.05,
	grabSettle: .1,
	regrabSame: .3,
	regrabHurt: .6,
	g: 40,
	thetaMax: 60,
	thetaEntryMax: 75,
	pumpA: 13,
	pumpStartW: .5,
	pumpDeadX: .2,
	dampPump: .1,
	dampIdle: .45,
	dampSettle: 1.6,
	settleAfter: 1.2,
	settleRamp: .6,
	climbUp: 3.2,
	slideDown: 5.5,
	climbRunMul: 1.5,
	vertMaxX: .55,
	tipDropHold: .18,
	boostVx: 1.2,
	boostVy: 5.5,
	releaseVyMin: 10.5,
	floorK: .55,
	floorFrom: .2,
	floorTo: .5,
	stickPick: .35,
	releaseGrace: .1,
	graceMinAmp: 15,
	snapCoyote: .12,
	dropVxMul: .5,
	gpLockAfterDrop: .15,
	bumpRestitution: .35,
	dismountSpeed: 3,
	dismountGap: .5,
	freeLenK: .6,
	freeDamp: 2.2,
	swayDefault: 3,
	swayPeriod: 3.2,
	frayMin: .9,
	restoreAfter: 1,
	restoreUncoil: .35,
	camAnchorLift: 1,
	camRevealZoom: 1.65,
	facingTau: 1.5,
	facingFlip: .5,
	swingMax: 60,
	periodMin: 1.4,
	periodMax: 3.2
}), n = (e, t, n) => e < t ? t : e > n ? n : e, r = (e, t, r) => {
	let i = n((r - e) / (t - e), 0, 1);
	return i * i * (3 - 2 * i);
};
function i(e, r, i) {
	let a = 1 - (.5 * (r * i) ** 2 + t.g * i * (1 - Math.cos(e))) / (t.g * i);
	return a <= -1 ? Math.PI : Math.acos(n(a, -1, 1));
}
function a(e, n) {
	return Math.sqrt(2 * t.g * n * (1 - Math.cos(e)));
}
function o(e, n, r) {
	return Math.sqrt(Math.max(0, 2 * t.g * (Math.cos(e) - Math.cos(n)) / r));
}
function s(e, t, n, r) {
	return i(t, e, n) > r ? Math.sign(e) * o(t, r, n) : e;
}
function c(e) {
	return 2 * Math.PI * Math.sqrt((e - t.tipGrip + t.comOff) / t.g);
}
function l(n, i, a = 1) {
	let o = n.r + t.comOff, s = n.w * o, c = n.amp, l = n.vb, u = Math.abs(i) > t.pumpDeadX ? Math.sign(i) : 0, d = u || n.facing, f, p = !1;
	n.sinceApex <= t.releaseGrace * a && c >= t.graceMinAmp * e && n.apexDir === d ? (f = n.apexDir, p = !0) : f = u && Math.abs(s) < t.stickPick * l ? u : Math.abs(s) > .6 ? Math.sign(s) : d;
	let m = !p && Math.sign(s) === f ? Math.abs(s) : 0, h = n.th * f / Math.max(c, .001);
	h > 0 && (m = Math.max(m, t.floorK * l * r(t.floorFrom, t.floorTo, h)));
	let g = m * f * Math.cos(n.th) + t.boostVx * f, _ = Math.max(m * f * Math.sin(n.th) + t.boostVy, t.releaseVyMin), v = p || h > .75;
	return {
		vx: g,
		vy: _,
		d: f,
		top: v,
		perfect: v && c >= .9 * t.thetaMax * e
	};
}
function u(e, t, n, r, i, a, o, s) {
	let c = (e, t, n, r, i, a) => (n - e) * (a - t) - (r - t) * (i - e), l = c(e, t, n, r, i, a), u = c(e, t, n, r, o, s), f = c(i, a, o, s, e, t), p = c(i, a, o, s, n, r);
	return (l > 0 && u < 0 || l < 0 && u > 0) && (f > 0 && p < 0 || f < 0 && p > 0) ? 0 : Math.min(d(e, t, i, a, o, s), d(n, r, i, a, o, s), d(i, a, e, t, n, r), d(o, s, e, t, n, r));
}
function d(e, t, r, i, a, o) {
	let s = a - r, c = o - i, l = s * s + c * c || 1e-12, u = n(((e - r) * s + (t - i) * c) / l, 0, 1);
	return Math.hypot(e - r - u * s, t - i - u * c);
}
//#endregion
export { s as a, o as c, a as d, n as i, u as l, t as n, l as o, i as r, c as s, e as t, r as u };
