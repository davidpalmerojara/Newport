/**
 * Keyboard ownership. Native scrolling is never touched, except while an owner
 * (the game) has claimed input AND focus is inside its element: then the keys it
 * declares (Space, arrows, WASD) go to it and do not scroll the page, and Esc
 * calls its onEscape (pause). The owner may also accept a first horizontal arrow
 * pressed on the bare page while its stage fills the viewport ("arming").
 *
 * owner = { element, focusTarget, keys: {code: action}, onKey(code, action, down, event),
 *           onEscape(), onBlur(), active?(): boolean, armed?(): boolean }
 */
export function createInput() {
  let owner = null;
  const focused = () => owner && owner.element.contains(document.activeElement);

  addEventListener('keydown', event => {
    if (!owner || event.defaultPrevented || event.altKey || event.ctrlKey || event.metaKey) return;
    const action = owner.keys[event.code];
    if (focused()) {
      // A paused game keeps no keys: Space and arrows scroll the page again.
      if (owner.active && !owner.active()) return;
      if (event.code === 'Escape') {
        event.preventDefault();
        owner.onEscape?.();
        return;
      }
      // Buttons inside the stage keep Space/Enter for themselves.
      if (!action || event.target !== owner.focusTarget) return;
      event.preventDefault();
      if (!event.repeat) owner.onKey(event.code, action, true, event);
      return;
    }
    // On the bare page, only a horizontal arrow can take control, and only when
    // the stage fills the viewport. Space keeps scrolling the page.
    const bare = event.target === document.body || event.target === document.documentElement;
    if (!bare || (action !== 'left' && action !== 'right') || !owner.armed?.()) return;
    event.preventDefault();
    owner.focusTarget.focus({ preventScroll: true });
    owner.onKey(event.code, action, true, event);
  });
  addEventListener('keyup', event => {
    const action = owner?.keys[event.code];
    if (action) owner.onKey(event.code, action, false, event);
  });
  addEventListener('blur', () => owner?.onBlur?.());

  return {
    get owner() { return owner; },
    get focused() { return Boolean(focused()); },
    claim(next) { owner = next; },
    release(previous) { if (!previous || owner === previous) owner = null; },
  };
}
