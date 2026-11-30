//#region .research/plataformgame/src/game/tilemap.js
var e = {
	EMPTY: 0,
	SOLID: 1,
	ONEWAY: 2,
	BLOCK: 3,
	SPIKE: 4,
	STONE: 5,
	CRUMBLE: 6,
	BOSS: 7
}, t = class {
	constructor(e, t) {
		this.w = e, this.h = t, this.t = new Uint8Array(e * t);
	}
	inBounds(e, t) {
		return e >= 0 && t >= 0 && e < this.w && t < this.h;
	}
	get(t, n) {
		return t < 0 || t >= this.w ? e.SOLID : n < 0 || n >= this.h ? e.EMPTY : this.t[n * this.w + t];
	}
	set(e, t, n) {
		this.inBounds(e, t) && (this.t[t * this.w + e] = n);
	}
	isSolid(t, n) {
		let r = this.get(t, n);
		return r === e.SOLID || r === e.BLOCK || r === e.STONE || r === e.CRUMBLE || r === e.BOSS;
	}
	isCrumble(t, n) {
		return this.get(t, n) === e.CRUMBLE;
	}
	isOneWay(t, n) {
		return this.get(t, n) === e.ONEWAY;
	}
	isHazard(t, n) {
		return this.get(t, n) === e.SPIKE;
	}
};
function n(n) {
	let r = n.map, i = r.length, a = Math.max(...r.map((e) => e.length)), o = new t(a, i), s = [], c = {
		x: 2.5,
		y: 2
	};
	for (let t = 0; t < i; t++) {
		let n = r[t], l = i - 1 - t;
		for (let t = 0; t < a; t++) {
			let r = n[t] ?? ".";
			switch (r) {
				case "#":
					o.set(t, l, e.SOLID);
					break;
				case "%":
					o.set(t, l, e.STONE);
					break;
				case "=":
					o.set(t, l, e.ONEWAY);
					break;
				case "x":
					o.set(t, l, e.SPIKE);
					break;
				case "&":
					o.set(t, l, e.BOSS);
					break;
				case ":":
					o.set(t, l, e.CRUMBLE), s.push({
						ch: r,
						x: t + .5,
						y: l,
						tx: t,
						ty: l
					});
					break;
				case "B":
				case "P":
				case "M":
					o.set(t, l, e.BLOCK), s.push({
						ch: r,
						x: t + .5,
						y: l,
						tx: t,
						ty: l
					});
					break;
				case "S":
					c = {
						x: t + .5,
						y: l
					};
					break;
				case ".":
				case " ": break;
				default: s.push({
					ch: r,
					x: t + .5,
					y: l,
					tx: t,
					ty: l
				});
			}
		}
	}
	let l = [];
	s.forEach((e, t) => {
		e.ch === "J" && l.push(t);
	});
	let u = l.map((e) => s[e]).sort((e, t) => e.tx - t.tx || t.ty - e.ty);
	return l.forEach((e, t) => {
		s[e] = u[t];
	}), {
		map: o,
		spawns: s,
		start: c,
		width: a,
		height: i,
		def: n
	};
}
function r(t, n = e.SOLID) {
	let r = new Uint8Array(t.w * t.h), i = [], a = (e, i) => t.inBounds(e, i) && t.t[i * t.w + e] === n && !r[i * t.w + e];
	for (let e = t.h - 1; e >= 0; e--) for (let n = 0; n < t.w; n++) {
		if (!a(n, e)) continue;
		let o = 1;
		for (; a(n + o, e);) o++;
		let s = 1;
		outer: for (; e - s >= 0;) {
			for (let t = 0; t < o; t++) if (!a(n + t, e - s)) break outer;
			s++;
		}
		for (let i = 0; i < s; i++) for (let a = 0; a < o; a++) r[(e - i) * t.w + n + a] = 1;
		let c = [...Array(o)].some((r, i) => !t.isSolid(n + i, e + 1));
		i.push({
			x0: n,
			x1: n + o,
			yBottom: e - s + 1,
			yTop: e + 1,
			topExposed: c
		});
	}
	return i;
}
//#endregion
export { n, r, e as t };
