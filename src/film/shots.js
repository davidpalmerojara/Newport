/**
 * The pre-rendered story shots (docs/DIRECCION.md §3, §6). Each shot is one
 * Blender take published as WebP frame sequences in assets/posters/shotN/:
 * frames-1440 / frames-1280 / frames-720m (portrait camera, every 2nd film
 * frame) and shotN.json, which describes the sets, the plan frame ranges and
 * the scroll length of each plan.
 *
 * The plans below are the defaults the page is laid out with before the JSON
 * arrives (CSS mirrors the totals); `applyManifest` replaces them with the
 * JSON's values, so a re-render with other ranges or lengths needs no code.
 */

/** Scroll length (vh) of each plan when its shotN.json does not say (DIRECCION §3.2). */
export const PLAN_VH = { p01: 75, p02: 70, p03: 70, p04: 75, p05: 90, p06: 95, p07: 85, p09: 80, p10: 100, p11: 80, p12: 60 };

export const SHOTS = {
  shot1: {
    id: 'shot1',
    section: 'inicio',
    base: 'assets/posters/shot1/',
    // A 16:9 set on a portrait screen keeps the island (right) in view.
    focusX: .72,
    // P01 opens with a 2 s rest loop (ping-pong) during its first 10vh.
    restVh: 10,
    plans: [
      { id: 'p01', from: 0, to: 199, vh: 75, loop: 48 },
      { id: 'p02', from: 200, to: 271, vh: 70 },
    ],
    holdVh: 0,
    // Reduced motion / no JS: one composed still per plan (film frame numbers).
    stills: { p01: 0, p02: 216 },
    // HTML over the shot: [plan, from, to] fractions of the plan's action (fade ramps).
    // The hero block leaves between 15 % and 35 % of the P01 action (DIRECCION §3.3).
    // The last `handoffVh` of P02 dissolve the stage onto the level, which is already
    // pinned underneath (cinema.css: --film-handoff, the same value).
    handoffVh: 10,
    copy: [
      { key: 'hero', leave: ['p01', .15, .35] },
      // The dissolve sits on the frames where the leaves cover the frame (no ghost Mara).
      { key: 'stage', fadeOutLastVh: 6, still: true },
    ],
  },
  shot2: {
    id: 'shot2',
    section: 'proyeccion',
    base: 'assets/posters/shot2/',
    focusX: .5,
    restVh: 0,
    plans: [
      { id: 'p05', from: 0, to: 149, vh: 110 },
      { id: 'p06', from: 150, to: 343, vh: 140 },
      { id: 'p07_push', from: 344, to: 379, vh: 32 },
      { id: 'p07_tiles', from: 380, to: 439, vh: 53 },
    ],
    // The flat photo holds before the live comparator takes over (DIRECCION §5.4 «respiración»).
    holdVh: 15,
    stills: { p05: 90, p06: 330, p07: 414 },
    // «Tesela» enters over the push; the illustration note sits beside the tiles.
    copy: [
      { key: 'tesela', enter: ['p07_push', 0, .45] },
      { key: 'note', enter: ['p07_tiles', .05, .3] },
    ],
    // The last frame is assets/tesela-compare/mara-foto at «cover», centred: the photo
    // (3:2) spans the frame's width. The comparator starts from that exact rect.
    handover: { aspect: 3 / 2 },
  },
  shot3: {
    id: 'shot3',
    // The wrapper keeps the legacy #pantalla anchor; #experiencia and #contacto are
    // the paper panels inside its stage.
    section: 'pantalla',
    base: 'assets/posters/shot3/',
    focusX: .5,
    // First pass at 1 in 3 (DIRECCION §6.3 budget: the longest take, 571 frames).
    stride: 3,
    restVh: 0,
    plans: [
      { id: 'p09', from: 0, to: 93, vh: 80 },
      { id: 'p10_loop', from: 94, to: 141, vh: 100, cycle: true },
      { id: 'p11', from: 142, to: 450, vh: 130 },
      { id: 'p12_wave', from: 451, to: 522, vh: 36 },
      { id: 'p12_loop', from: 523, to: 570, vh: 24, cycle: true },
    ],
    // The last frame stays pinned while the footer comes in (the contact stays whole).
    holdVh: 15,
    stills: { p10: 120, p12: 490 },
    // Experience on paper over the workshop loop (P10); contact once the wave ends (P12).
    // Both are reachable by keyboard: focusing them brings the scroll to their rest.
    copy: [
      { key: 'exp', enter: ['p10_loop', 0, .12], leave: ['p11', 0, .12], focusable: true },
      { key: 'contact', enter: ['p12_wave', .7, 1], focusable: true },
    ],
  },
};

const PLAN_KEY = /^p\d\d(?:_[a-z]+)?$/;

/**
 * Read a shotN.json into the shot: frame sets, plan ranges and scroll lengths.
 * Plans are the `pNN` / `pNN_part` keys ([from, to] film frames); a plan split in
 * parts shares its `scroll_vh.pNN` in proportion to the frames of each part.
 */
export function applyManifest(shot, json) {
  shot.sets = json.sets ?? {};
  shot.frames = json.frames ?? shot.frames;
  shot.fps = json.fps ?? 24;
  const keys = Object.keys(json).filter(key => PLAN_KEY.test(key) && Array.isArray(json[key]));
  // A key whose range sits inside another plan's (e.g. p11_plank in p11) marks a moment, not a plan.
  const inside = (a, b) => a !== b && json[a][0] >= json[b][0] && json[a][1] <= json[b][1];
  for (const key of [...keys]) if (keys.some(other => inside(key, other))) keys.splice(keys.indexOf(key), 1);
  shot.marks = Object.fromEntries(Object.entries(json).filter(([key]) => PLAN_KEY.test(key) && !keys.includes(key)));
  const vhOf = id => json.scroll_vh?.[id];
  if (keys.length) {
    const groups = new Map();
    for (const key of keys) {
      const group = key.slice(0, 3);
      if (!groups.has(group)) groups.set(group, []);
      groups.get(group).push(key);
    }
    shot.plans = keys
      .map(key => ({ id: key, from: json[key][0], to: json[key][1] }))
      .sort((a, b) => a.from - b.from)
      .map(plan => {
        const group = plan.id.slice(0, 3);
        const parts = groups.get(group);
        const total = parts.reduce((sum, key) => sum + json[key][1] - json[key][0] + 1, 0);
        const groupVh = vhOf(group) ?? PLAN_VH[group] ?? 80;
        const vh = vhOf(plan.id) ?? (parts.length > 1 ? groupVh * (plan.to - plan.from + 1) / total : groupVh);
        // `pNN_loop`: a cycle played by time while the scroll is inside it (P10, P12).
        return { ...plan, vh, cycle: /_loop$/.test(plan.id) };
      });
  } else if (json.action_end) {
    // shot1.json: a rest loop, then the action up to `action_end`, then the fall.
    const [first, second] = shot.plans;
    first.to = json.action_end - 1;
    if (json.loop) first.loop = json.loop;
    second.from = json.action_end;
    second.to = (json.frames ?? second.to + 1) - 1;
    first.vh = vhOf(first.id) ?? first.vh;
    second.vh = vhOf(second.id) ?? second.vh;
  }
  layoutPlans(shot);
  return shot;
}

/** Cumulative start / end (vh of scroll) of each plan, and the shot's total. */
export function layoutPlans(shot) {
  let at = 0;
  for (const plan of shot.plans) {
    plan.start = at;
    at += plan.vh;
    plan.end = at;
  }
  shot.totalVh = at + (shot.holdVh ?? 0);
  return shot;
}

for (const shot of Object.values(SHOTS)) layoutPlans(shot);

export const planOf = (shotId, planId) => SHOTS[shotId].plans.find(plan => plan.id === planId);
