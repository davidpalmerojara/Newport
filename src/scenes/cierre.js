/**
 * cierre — #contacto. PLACEHOLDER for phase 2 (Mara closes the laptop and walks
 * to the contact). Today it only releases the stage: contact is plain HTML.
 */
export default {
  id: 'cierre',
  load() {},
  enter(ctx) {
    ctx.director.claimCamera('cierre');
  },
  update() { return false; },
  exit() {},
  dispose() {},
};
