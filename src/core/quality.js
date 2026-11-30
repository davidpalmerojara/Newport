/**
 * Quality tiers. Chosen once from a quick probe (GPU string, memory, cores,
 * Save-Data, coarse pointer) and lowered at runtime if frames are slow.
 * `?quality=high|medium|low|off` forces a tier (QA and screenshots).
 */
const TIERS = {
  high: { name: 'high', density: [1.35, 1.6], maxWidth: [1152, 560], shadows: true, shadowMapSize: 1024, paintInterval: [15, 30] },
  medium: { name: 'medium', density: [1.2, 1.35], maxWidth: [960, 480], shadows: true, shadowMapSize: 1024, paintInterval: [24, 33] },
  low: { name: 'low', density: [1, 1], maxWidth: [760, 400], shadows: true, shadowMapSize: 512, paintInterval: [33, 40] },
  off: { name: 'off' },
};
const ORDER = ['high', 'medium', 'low'];

function gpuName(gl) {
  if (!gl) return '';
  const info = gl.getExtension('WEBGL_debug_renderer_info');
  return String(info ? gl.getParameter(info.UNMASKED_RENDERER_WEBGL) : gl.getParameter(gl.RENDERER));
}

export function createQuality() {
  const forced = new URLSearchParams(location.search).get('quality');
  let tier = TIERS[forced] ? forced : null;
  let gpu = '';
  const listeners = new Set();
  const samples = [];

  const quality = {
    get tier() { return tier ?? 'high'; },
    get settings() { return TIERS[quality.tier]; },
    get gpu() { return gpu; },
    get forced() { return Boolean(TIERS[forced]); },
    /** Decide the starting tier from the WebGL context the renderer created. */
    probe(gl) {
      gpu = gpuName(gl);
      if (tier) return tier;
      if (!gl) return (tier = 'off');
      const software = /swiftshader|llvmpipe|softpipe|software|basic render/i.test(gpu);
      const memory = navigator.deviceMemory ?? 8;
      const cores = navigator.hardwareConcurrency ?? 8;
      const coarse = matchMedia('(pointer: coarse)').matches;
      if (software || memory <= 2 || cores <= 2 || navigator.connection?.saveData) tier = 'low';
      else if (coarse || memory <= 4) tier = 'medium';
      else tier = 'high';
      return tier;
    },
    /** Pixel density cap and width cap for a surface of the given CSS width. */
    surface(cssWidth, mobile) {
      const s = quality.settings;
      const density = s.density ?? [1, 1];
      const cap = cssWidth > 850 ? density[0] : density[1];
      return { density: Math.min(devicePixelRatio || 1, cap), maxWidth: (s.maxWidth ?? [760, 400])[mobile ? 1 : 0] };
    },
    paintInterval(mobile) { return quality.settings.paintInterval?.[mobile ? 1 : 0] ?? 33; },
    /** Feed real frame intervals (ms) while a scene renders continuously. */
    sample(ms) {
      if (quality.forced || tier === 'low' || tier === 'off') return;
      samples.push(ms);
      if (samples.length < 90) return;
      const sorted = samples.splice(0).sort((a, b) => a - b);
      const median = sorted[sorted.length >> 1];
      if (median > 45) quality.lower(`median frame ${median.toFixed(0)} ms`);
    },
    lower(reason) {
      const next = ORDER[ORDER.indexOf(quality.tier) + 1];
      if (!next) return;
      tier = next;
      for (const fn of listeners) fn(tier, reason);
    },
    onChange(fn) { listeners.add(fn); return () => listeners.delete(fn); },
  };
  return quality;
}
