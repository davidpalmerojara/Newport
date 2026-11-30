/** A scene that uses `primary` and falls back to `secondary` if its assets fail to load. */
export function withFallback(primary, secondary) {
  let scene = primary;
  return {
    id: primary.id,
    get usesMara() { return scene.usesMara; },
    async load(ctx) {
      try {
        await primary.load(ctx);
      } catch (error) {
        console.warn(`[${primary.id}] art assets unavailable, using the previous scene`, error);
        scene = secondary;
        await secondary.load(ctx);
      }
    },
    enter: (ctx, info) => scene.enter?.(ctx, info),
    update: (ctx, dt, progress) => scene.update?.(ctx, dt, progress),
    exit: (ctx, info) => scene.exit?.(ctx, info),
    dispose: ctx => scene.dispose?.(ctx),
  };
}
