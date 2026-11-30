/**
 * Scroll timeline. The page scrolls natively; this module only maps a scroll
 * position (document px) to a beat ("track") and a progress 0..1 inside it.
 *
 * A track is { id, scene, section, start(L), end(L), progress?(y, L), rest?(L),
 * state?(progress), hold? }. `L` is the layout measured by `measure()` (section
 * positions, header and viewport height). Tracks are contiguous and ordered; a
 * track with `scene: null` is a pure HTML beat (no rendering).
 */
import { clamp } from './util.js';

export function createTimeline(tracks, measureLayout) {
  let layout = null;
  const ranges = new Map();

  const timeline = {
    tracks,
    get layout() { return layout; },
    measure() {
      layout = measureLayout();
      // Contiguous by construction: each beat starts where the previous one
      // ends (a declared later start only stretches the previous beat).
      let previous = 0;
      tracks.forEach((track, i) => {
        const start = i === 0 ? Math.min(0, track.start(layout)) : previous;
        const next = tracks[i + 1];
        const declaredEnd = Math.max(track.end(layout), next ? next.start(layout) : -Infinity);
        const end = Math.max(start, declaredEnd);
        ranges.set(track, [start, end]);
        previous = end;
      });
      return layout;
    },
    range(track) { return ranges.get(track); },
    /** The beat containing document position y. */
    locate(y) {
      // The last beat that has started (never falls back to the first one).
      let found = tracks[0];
      for (const track of tracks) {
        if (ranges.get(track)[0] <= y) found = track;
        else break;
      }
      return found;
    },
    progress(track, y) {
      if (track.progress) return clamp(track.progress(y, layout));
      const [start, end] = ranges.get(track);
      return end > start ? clamp((y - start) / (end - start)) : 1;
    },
    /** Scroll position of the beat's resting state (deep links, menu). */
    rest(track) {
      const y = track.rest ? track.rest(layout) : ranges.get(track)[0];
      return clamp(Math.round(y), 0, layout.maxScroll);
    },
    /** The first beat whose `section` is the given id. */
    forSection(id) { return tracks.find(track => track.section === id) ?? null; },
    byId(id) { return tracks.find(track => track.id === id) ?? null; },
  };
  return timeline;
}
