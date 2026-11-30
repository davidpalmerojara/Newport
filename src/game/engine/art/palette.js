// Vendored from plataformgame (github.com/davidpalmerojara/plataformgame) src/art/palette.js
// revision b48bd46 (branch w1/playtest, 2026-10-05). Trimmed copy for davidpalmero.dev: do not edit the game repo.
// VERDANT — "Ruins of the Sunken Canopy" master palette.
// Golden-hour sun knifing through a wild jungle canopy onto moss-eaten temple ruins.
// Saturated, high-contrast, humid jade atmosphere. Every color in the game comes from here.

export const PALETTE = {
  // Sky (seen through canopy gaps and in the far distance)
  skyZenith: 0x2a86e8,
  skyMid: 0x5fb4ee,
  skyHorizon: 0xd6f2d2, // humid jade-gold haze near the horizon
  sunCore: 0xfff3cf,
  sunGlow: 0xffc45e,

  // Clouds
  cloudLit: 0xfffaf0,
  cloudShade: 0xa9bcd9,
  cloudRim: 0xffe0a0,

  // Lighting
  sunLight: 0xffe0a8,   // golden key
  hemiSky: 0x9fdccb,    // jade sky fill
  hemiGround: 0x6f8f3a, // green bounce from foliage
  rimWarm: 0xffcf86,
  fog: 0x7fc6a6,        // humid jade haze (aerial perspective)
  godRay: 0xfff0b8,

  // Jungle greens
  grassTop: 0x4fbe36,
  grassMid: 0x279a48,
  grassDeep: 0x0f6e3e,
  grassTip: 0xa8e23e,
  leafDark: 0x0b5234,
  leafTeal: 0x14927e,
  mossJade: 0x3fbf7f,
  mossLime: 0x9ad63a,

  // Ancient stone (legacy strata keys remapped onto temple limestone)
  stoneLight: 0xe0cfa6,
  stoneMid: 0xb89f79,
  stoneDark: 0x75614c,
  stoneTeal: 0x86ab9c,   // weathered, lichen-tinted blocks
  stoneShadow: 0x3b3140,
  stoneCream: 0xe0cfa6,
  stonePeach: 0xc9ab80,
  stoneCoral: 0xa88b68,
  stoneTerracotta: 0x8a7258,
  glyphGlow: 0x3dffc8,   // jade light in carved glyphs
  earth: 0x5a3a26,
  rootBrown: 0x6b4228,

  // Water (jungle pools / rivers)
  waterShallow: 0x40e6c4,
  waterMid: 0x12b3ac,
  waterDeep: 0x0a6680,
  waterFoam: 0xffffff,
  caustic: 0xe2fff0,

  // Wood / rope / explorer gear
  woodLight: 0xb87a45,
  woodDark: 0x5e3a22,
  rope: 0xd9b27a,

  // Flora accents
  flowerMagenta: 0xff2f8f, // orchids
  flowerRed: 0xff3a2a,     // heliconia
  flowerOrange: 0xff8a1a,
  flowerYellow: 0xffd23f,
  flowerWhite: 0xfff4e6,
  flowerViolet: 0x8a5bff,

  // Collectibles
  gold: 0xffc21a,
  goldLight: 0xfff07a,
  goldDark: 0xb86a00,
  jade: 0x2fe0a0,
  gem: 0x35e3ff,

  // Hero — Mara Vey, jungle cartographer & ruin runner
  heroSkin: 0xd49468,
  heroHair: 0x4f1f16,
  heroJacket: 0xe6c68a,
  heroShirt: 0x2f6f66,
  heroPants: 0x26325e,
  heroScarf: 0xe41f2e,
  heroScarfDark: 0xa3121f,
  heroLeather: 0x7a4524,
  heroBoots: 0x472a1b,
  heroAccent: 0xff9a2a,
  heroLens: 0x7fe0ff,

  // UI
  uiInk: 0x13241c,
  uiCream: 0xfff4dc,
  uiGold: 0xffc21a,
  uiRed: 0xe41f2e,
  uiJade: 0x2fd6a0,
};

export const css = (hex) => '#' + hex.toString(16).padStart(6, '0');
