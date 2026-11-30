import{b as on,h as Ts,o as sn}from"./chunk-M665Y3RN.js";import{a as an}from"./chunk-6I6YQMCX.js";import{a as Pe,c as Ms}from"./chunk-WIXXVZQO.js";import{$ as Ha,$b as Wa,$d as mt,$e as $a,Ad as I,B as Ca,Cd as gs,Ce as Ie,Dd as Ua,F as Aa,Fd as Va,Fe as Oe,Gc as Bt,Ge as Uo,Ha as Yt,Hd as Me,Ne as bo,Pa as Ba,Qd as Ae,Rd as No,Re as ja,Sd as je,Wb as ms,Xe as Wt,Xf as Xa,Ye as Ya,Ze as ys,Zf as bs,_e as Ka,aa as za,ac as to,ae as Te,ag as Ja,ba as La,bf as Ze,ca as Pa,da as Da,dc as Na,dd as Ee,de as Ia,df as $t,dg as Za,ea as Ga,ed as De,ef as ke,eg as Es,eh as _t,fa as ds,fd as st,fe as vs,fh as qt,gd as Y,ge as at,gf as Ht,i as Sa,id as Oa,if as Vo,kh as tn,l as yo,lf as gt,lg as Qa,m as wo,mf as He,n as tt,nd as Rt,nf as qa,o as ka,pd as Kt,pe as xs,q as bt,rf as Eo,t as Ra,ud as qe,uf as ws,ug as en,v as _a,va as Wo,vd as dt,xe as Oo,ya as Fa,yd as We}from"./chunk-SFDVSQPB.js";import{a as y0}from"./chunk-VC46IEJQ.js";var Ss=class{constructor(){this.map=new Map}on(e,t){return this.map.has(e)||this.map.set(e,new Set),this.map.get(e).add(t),()=>this.map.get(e)?.delete(t)}emit(e,t){let o=this.map.get(e);if(o)for(let i of[...o])i(t);let a=this.map.get("*");if(a)for(let i of[...a])i({name:e,payload:t})}clear(){this.map.clear()}},ge={JUMP:"jump",LAND:"land",SKID:"skid",STEP:"step",WALL_SLIDE:"wallSlide",GROUND_POUND:"groundPound",GLIDE:"glide",LIANA:"liana",SLAB:"slab",RAFT:"raft",SEAL:"seal",BOSS:"boss",COIN:"coin",GEM:"gem",BLOCK_HIT:"blockHit",BLOCK_BREAK:"blockBreak",STOMP:"stomp",ENEMY_DEFEAT:"enemyDefeat",POWERUP_SPAWN:"powerupSpawn",POWERUP:"powerup",HURT:"hurt",DIE:"die",DOOM:"doom",RESPAWN:"respawn",CHECKPOINT:"checkpoint",ENEMY_ALERT:"enemyAlert",ENEMY_ACT:"enemyAct",RESCUE:"rescue",HEARTS:"hearts",HELP_OFFER:"helpOffer",DIFFICULTY:"difficulty",SPRING:"spring",GOAL:"goal",LEVEL_START:"levelStart",LEVEL_CLEAR:"levelClear",SCORE:"score",LIFE:"life",TIME_WARN:"timeWarn",PAUSE:"pause",UI_MOVE:"uiMove",UI_CONFIRM:"uiConfirm",UI_BACK:"uiBack",SHAKE:"shake",HITSTOP:"hitstop",SOUND_CUE:"soundCue"};var Ge={EMPTY:0,SOLID:1,ONEWAY:2,BLOCK:3,SPIKE:4,STONE:5,CRUMBLE:6,BOSS:7};var bi=class{constructor(e,t){this.w=e,this.h=t,this.t=new Uint8Array(e*t)}inBounds(e,t){return e>=0&&t>=0&&e<this.w&&t<this.h}get(e,t){return e<0||e>=this.w?Ge.SOLID:t<0||t>=this.h?Ge.EMPTY:this.t[t*this.w+e]}set(e,t,o){if(this.inBounds(e,t)){let a=t*this.w+e;this.t[a]!==o&&(this.t[a]=o,this.rev=(this.rev||0)+1)}}isSolid(e,t){let o=this.get(e,t);return o===Ge.SOLID||o===Ge.BLOCK||o===Ge.STONE||o===Ge.CRUMBLE||o===Ge.BOSS}isCrumble(e,t){return this.get(e,t)===Ge.CRUMBLE}isOneWay(e,t){return this.get(e,t)===Ge.ONEWAY}isHazard(e,t){return this.get(e,t)===Ge.SPIKE}};function nn(s){let e=s.map,t=e.length,o=Math.max(...e.map(h=>h.length)),a=new bi(o,t),i=[],n={x:2.5,y:2};for(let h=0;h<t;h++){let c=e[h],f=t-1-h;for(let u=0;u<o;u++){let p=c[u]??".";switch(p){case"#":a.set(u,f,Ge.SOLID);break;case"%":a.set(u,f,Ge.STONE);break;case"=":a.set(u,f,Ge.ONEWAY);break;case"x":a.set(u,f,Ge.SPIKE);break;case"&":a.set(u,f,Ge.BOSS);break;case":":a.set(u,f,Ge.CRUMBLE),i.push({ch:p,x:u+.5,y:f,tx:u,ty:f});break;case"B":case"P":case"M":a.set(u,f,Ge.BLOCK),i.push({ch:p,x:u+.5,y:f,tx:u,ty:f});break;case"S":n={x:u+.5,y:f};break;case".":case" ":break;default:i.push({ch:p,x:u+.5,y:f,tx:u,ty:f})}}}let r=[];i.forEach((h,c)=>{h.ch==="J"&&r.push(c)});let l=r.map(h=>i[h]).sort((h,c)=>h.tx-c.tx||c.ty-h.ty);return r.forEach((h,c)=>{i[h]=l[c]}),{map:a,spawns:i,start:n,width:o,height:t,def:s}}function Nt(s,e=Ge.SOLID){let t=new Uint8Array(s.w*s.h),o=[],a=(i,n)=>s.inBounds(i,n)&&s.t[n*s.w+i]===e&&!t[n*s.w+i];for(let i=s.h-1;i>=0;i--)for(let n=0;n<s.w;n++){if(!a(n,i))continue;let r=1;for(;a(n+r,i);)r++;let l=1;e:for(;i-l>=0;){for(let c=0;c<r;c++)if(!a(n+c,i-l))break e;l++}for(let c=0;c<l;c++)for(let f=0;f<r;f++)t[(i-c)*s.w+n+f]=1;let h=[...Array(r)].some((c,f)=>!s.isSolid(n+f,i+1));o.push({x0:n,x1:n+r,yBottom:i-l+1,yTop:i+1,topExposed:h})}return o}var G={skyZenith:2787048,skyMid:6272238,skyHorizon:14086866,sunCore:16774095,sunGlow:16761950,cloudLit:16775920,cloudShade:11123929,cloudRim:16769184,sunLight:16769192,hemiSky:10476747,hemiGround:7311162,rimWarm:16764806,fog:8373926,godRay:16773304,grassTop:5226038,grassMid:2595400,grassDeep:1011262,grassTip:11067966,leafDark:741940,leafTeal:1348222,mossJade:4177791,mossLime:10147386,stoneLight:14733222,stoneMid:12099449,stoneDark:7692620,stoneTeal:8825756,stoneShadow:3879232,stoneCream:14733222,stonePeach:13216640,stoneCoral:11045736,stoneTerracotta:9073240,glyphGlow:4063176,earth:5913126,rootBrown:7029288,waterShallow:4253380,waterMid:1225644,waterDeep:681600,waterFoam:16777215,caustic:14876656,woodLight:12089925,woodDark:6175266,rope:14267002,flowerMagenta:16723855,flowerRed:16726570,flowerOrange:16747034,flowerYellow:16765503,flowerWhite:16774374,flowerViolet:9067519,gold:16761370,goldLight:16773242,goldDark:12085760,jade:3137696,gem:3531775,heroSkin:13931624,heroHair:5185302,heroJacket:15124106,heroShirt:3108710,heroPants:2503262,heroScarf:14950190,heroScarfDark:10687007,heroLeather:8013092,heroBoots:4663835,heroAccent:16751146,heroLens:8380671,uiInk:1254428,uiCream:16774364,uiGold:16761370,uiRed:14950190,uiJade:3135136};var Xt=null;function Io(){if(Xt)return Xt;let s=256,e=new Uint8Array(s*4);for(let t=0;t<s;t++){let o=t/(s-1),a=(r,l,h)=>{let c=Math.min(1,Math.max(0,(h-r)/(l-r)));return c*c*(3-2*c)},i=.52+.3*a(.4,.52,o)+.18*a(.62,.8,o),n=Math.round(i*255);e[t*4]=n,e[t*4+1]=n,e[t*4+2]=n,e[t*4+3]=255}return Xt=new Ia(e,s,1,Ba),Xt.magFilter=Wo,Xt.minFilter=Wo,Xt.generateMipmaps=!1,Xt.needsUpdate=!0,Xt}var Ke={low:!1};function ln(s){Ke.low=s==="low"}var ze={uSunDirView:{value:new Y(.5,.6,.4)},uTime:{value:0},uGloss:{value:1}},rn=new Y;function cn(s,e,t){rn.copy(e).transformDirection(s.matrixWorldInverse),ze.uSunDirView.value.copy(rn),ze.uTime.value=t}function Ne(s={}){let e=new Eo({color:s.color??16777215,vertexColors:!!s.vertexColors,gradientMap:Io(),map:s.map??null,emissive:s.emissive??0,emissiveIntensity:s.emissiveIntensity??1,transparent:!!s.transparent,opacity:s.opacity??1,side:s.side??yo}),t=s.rim??.55,o=new I(s.rimColor??G.rimWarm),a=s.rimPower??3,i=s.sheen??.18,n=s.spec??0,[r,l,h]=s.softSpec?[10,.25,.95]:[60,.5,.62],c=()=>Ke.low&&t<.8,f={uRim:{value:t},uRimColor:{value:o},uRimPower:{value:a},uSheen:{value:i},uSheenColor:{value:new I(G.hemiSky)},uSpec:{value:n},uSpecShape:{value:new Y(r,l,h)}};return e.onBeforeCompile=u=>{c()||(u.uniforms.uSunDirView=ze.uSunDirView,Object.assign(u.uniforms,f),u.uniforms.uGloss=ze.uGloss,u.fragmentShader=u.fragmentShader.replace("#include <common>",`#include <common>
uniform vec3 uSunDirView; uniform float uRim; uniform vec3 uRimColor; uniform float uRimPower;
uniform float uSheen; uniform vec3 uSheenColor; uniform float uSpec; uniform float uGloss; uniform vec3 uSpecShape;`).replace("#include <opaque_fragment>",`
{
  vec3 nV = normalize(normal);
  vec3 vV = normalize(vViewPosition);
  float fres = 1.0 - clamp(dot(nV, vV), 0.0, 1.0);
  float sunFacing = clamp(dot(nV, uSunDirView) * 0.5 + 0.5, 0.0, 1.0);
  float rimMask = smoothstep(0.55, 0.95, pow(fres, uRimPower * 0.5)) ;
  outgoingLight += uRimColor * rimMask * uRim * uGloss * smoothstep(0.35, 0.9, sunFacing) * diffuseColor.rgb * 1.2;
  outgoingLight += uSheenColor * pow(fres, 2.5) * uSheen * uGloss * (1.0 - sunFacing);
  vec3 h = normalize(uSunDirView + vV);
  float sp = pow(max(dot(nV, h), 0.0), uSpecShape.x);
  outgoingLight += vec3(1.0, 0.97, 0.9) * smoothstep(uSpecShape.y, uSpecShape.z, sp) * uSpec * uGloss;
}
#include <opaque_fragment>`))},e.customProgramCacheKey=()=>c()?"toon-v2-lite":"toon-v2",e.userData.toonLite=c,e.userData.toonU=f,e}function w0(s=2758224,e=.03){return new He({uniforms:{uColor:{value:new I(s)},uThickness:{value:e}},vertexShader:`
      uniform float uThickness;
      #include <common>
      #include <skinning_pars_vertex>
      void main() {
        // skinning chunks are no-ops unless the hull is a SkinnedMesh (USE_SKINNING)
        #include <skinbase_vertex>
        #include <beginnormal_vertex>
        #include <skinnormal_vertex>
        #include <begin_vertex>
        #include <skinning_vertex>
        transformed += normalize(objectNormal) * uThickness;
        vec4 mv = modelViewMatrix * vec4(transformed, 1.0);
        gl_Position = projectionMatrix * mv;
      }`,fragmentShader:`
      uniform vec3 uColor;
      void main() { gl_FragColor = vec4(uColor, 1.0);
        #include <colorspace_fragment>
      }`,side:wo,polygonOffset:!0,polygonOffsetFactor:2,polygonOffsetUnits:4})}function zt(s,e=2758224,t=.03){let o=w0(e,t),a=[];s.traverse(i=>{i.isMesh&&!i.userData.noOutline&&!i.userData.isOutline&&a.push(i)});for(let i of a){let n=new Te(i.geometry,o);n.userData.isOutline=!0,n.castShadow=!1,n.receiveShadow=!1,i.add(n)}return o}var it=s=>new I(s);function $e(s,e){let t=Math.sin(s*127.1+e*311.7)*43758.5453;return t-Math.floor(t)}function Ye(s,e){let t=Math.floor(s),o=Math.floor(e),a=s-t,i=e-o,n=a*a*(3-2*a),r=i*i*(3-2*i),l=$e(t,o),h=$e(t+1,o),c=$e(t,o+1),f=$e(t+1,o+1);return l+(h-l)*n+(c-l)*r+(l-h-c+f)*n*r}var Mo,ks,hn=`
varying vec3 vWPos; varying vec3 vWNrm; varying float vTopDist; varying float vMossK;`,b0=`
float h21(vec2 p){ p = fract(p*vec2(123.34, 456.21)); p += dot(p, p+45.32); return fract(p.x*p.y); }
float vn(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.0-2.0*f);
  return mix(mix(h21(i),h21(i+vec2(1,0)),f.x), mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x), f.y); }`;function un(s,e,t,o,a=""){let i=s.onBeforeCompile;return s.onBeforeCompile=n=>{i(n),Object.assign(n.uniforms,s.userData.extraUniforms||{}),n.vertexShader=n.vertexShader.replace("#include <common>","#include <common>"+hn+`
attribute float topDist;`+(s.userData.mossK?`
attribute float mossK;`:"")).replace("#include <begin_vertex>",`#include <begin_vertex>
  vWPos = (modelMatrix * vec4(transformed, 1.0)).xyz; vWNrm = normalize(mat3(modelMatrix) * objectNormal); vTopDist = topDist;
  vMossK = ${s.userData.mossK?"mossK":"1.0"};`),n.fragmentShader=n.fragmentShader.replace("#include <common>","#include <common>"+hn+b0+t).replace("#include <color_fragment>",`#include <color_fragment>
`+o).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
`+(Ke.low?"":a))},s.customProgramCacheKey=()=>Ke.low?e+"-lite":e,s}var E0=`
float fretSeg(vec2 p, vec2 a, vec2 b) { vec2 pa = p - a, ba = b - a; float h = clamp(dot(pa, ba) / dot(ba, ba), 0.0, 1.0); return length(pa - ba * h); }
uniform vec3 uStoneA; uniform vec3 uStoneB; uniform vec3 uStoneC; uniform vec3 uStoneDark;
uniform vec3 uMoss; uniform vec3 uMossLime; uniform vec3 uGlyph; uniform vec3 uEarth;
// returns: x = edge distance, y = block hash, z = glyph mask ; out local uv of block
vec3 masonry(vec3 wp, vec3 wn, out vec2 luv, out vec2 bsize, out vec2 bid) {
  float useSide = step(0.7, abs(wn.x));
  float u = mix(wp.x, -wp.z * sign(wn.x), useSide);
  float rowH = 0.78;
  float row = floor(wp.y / rowH);
  float bw = 1.25 + h21(vec2(row, 7.7)) * 0.9;
  float off = h21(vec2(row, 3.1)) * 2.0;
  float bx = (u + off) / bw;
  float col = floor(bx);
  // occasional tall/split blocks: vary width per block
  luv = vec2(fract(bx) * bw, fract(wp.y / rowH) * rowH);
  bsize = vec2(bw, rowH);
  bid = vec2(col, row);
  float e = min(min(luv.x, bw - luv.x), min(luv.y, rowH - luv.y));
  float bh = h21(bid + 0.37);
  // carved step-fret spiral (xicalcoliuhqui) on ~7% of side-face blocks, randomly mirrored: reads as an ancient
  // glyph, not a UI reticle (the old ring + cross looked like a crosshair: QA P2-3)
  vec2 c = (luv - bsize * 0.5) / rowH;
  c.x *= h21(bid + 2.7) > 0.5 ? 1.0 : -1.0;
  float d = fretSeg(c, vec2(-0.30, -0.24), vec2(0.30, -0.24));
  d = min(d, fretSeg(c, vec2(0.30, -0.24), vec2(0.30, 0.24)));
  d = min(d, fretSeg(c, vec2(0.30, 0.24), vec2(-0.12, 0.24)));
  d = min(d, fretSeg(c, vec2(-0.12, 0.24), vec2(-0.12, -0.05)));
  d = min(d, fretSeg(c, vec2(-0.12, -0.05), vec2(0.13, -0.05)));
  d = min(d, fretSeg(c, vec2(0.13, -0.05), vec2(0.13, 0.08)));
  d = min(d, fretSeg(c, vec2(-0.30, -0.24), vec2(-0.30, -0.11)));      // stepped tail
  d = min(d, fretSeg(c, vec2(-0.30, -0.11), vec2(-0.43, -0.11)));
  d = min(d, fretSeg(c, vec2(-0.43, -0.11), vec2(-0.43, 0.02)));
  d = min(d, fretSeg(c, vec2(-0.43, 0.02), vec2(-0.56, 0.02)));
  float glyph = step(0.93, bh) * smoothstep(0.042, 0.022, d) * step(0.7, bsize.x / rowH);
  return vec3(e, bh, glyph);
}`;function Cs(){return Mo||(Mo=Ne({vertexColors:!0,rim:.4,sheen:.12}),Mo.userData.mossK=!0,Mo.userData.extraUniforms={uStoneA:{value:it(G.stoneLight)},uStoneB:{value:it(G.stoneMid)},uStoneC:{value:it(G.stoneTeal)},uStoneDark:{value:it(G.stoneShadow)},uMoss:{value:it(G.mossJade)},uMossLime:{value:it(G.grassMid)},uGlyph:{value:it(G.glyphGlow)},uEarth:{value:it(G.earth)}},un(Mo,"rock-masonry-v3",E0,`
{
  vec2 luv, bsize, bid;
  vec3 m = masonry(vWPos, vWNrm, luv, bsize, bid);
  float e = m.x, bh = m.y, glyph = m.z;
  float topFace = step(0.7, vWNrm.y);
  vec3 stone = mix(uStoneA, uStoneB, smoothstep(0.25, 0.75, bh));
  stone = mix(stone, uStoneC, step(0.84, h21(bid + 5.1)) * 0.5);   // few, faint teal blocks: the faces stay warm limestone
  // per-block tonal jitter + weathering speckle
  stone *= 0.93 + h21(bid + 1.9) * 0.14;
  stone *= 0.94 + vn(vWPos.xy * 6.0 + vWPos.z) * 0.1;
  // chipped corners / cracks
  float crack = smoothstep(0.03, 0.0, abs(vn(vec2(luv.x * 2.3 + bid.x * 5.0, luv.y * 6.0 + bid.y)) - 0.5)) * step(0.55, h21(bid + 9.3));
  stone *= 1.0 - crack * 0.25;
  // mortar grooves (dark, slightly green)
  float mortar = smoothstep(0.075, 0.035, e);
  stone = mix(stone, uStoneDark * 0.9, mortar * (1.0 - topFace));
  // edge wear: darker grime toward block borders
  stone *= 1.0 - smoothstep(0.25, 0.05, e) * 0.18;
  // carved glyph: dark groove with a faint jade inner light (side faces only)
  glyph *= 1.0 - topFace;
  stone = mix(stone, uStoneDark, glyph * 0.6);
  // moss: drips from the cap over the TOP of each face only (\u2248 the top 25%: 0.5\u20131.6 tiles); below it the masonry
  // stays warm limestone so the gameplay plane separates from the green jungle behind it (QA P1-5)
  float streak = vn(vec2(vWPos.x * 2.2 + vWPos.z, 0.5)) * 0.9 + vn(vec2(vWPos.x * 7.0, vWPos.y * 0.6)) * 0.35;
  float reach = (0.5 + streak * 0.9) * vMossK;                                        // mossK: 1 capped ground, <1 carved stone
  float moss = smoothstep(reach, reach * 0.3, vTopDist);
  float band = 1.0 - smoothstep(1.1 * vMossK, 1.9 * vMossK, vTopDist);                // lichen/joint moss: top band
  moss = max(moss, smoothstep(0.64, 0.8, vn(vWPos.xy * 1.1 + 4.0)) * 0.55 * band);   // lichen patches
  moss = max(moss, mortar * smoothstep(0.45, 0.7, vn(vWPos.xy * 3.0)) * 0.7 * band);   // moss in the joints
  moss *= (1.0 - mortar * 0.5);
  vec3 mossC = mix(uMoss, uMossLime, vn(vWPos.xy * 3.0));
  stone = mix(stone, mossC, clamp(moss, 0.0, 1.0) * 0.9);
  // contact shadow right under the grass lip: a dark line that makes every platform edge a hard shape
  stone *= mix(1.0, mix(0.38, 1.0, smoothstep(0.03, 0.42, vTopDist)), 1.0 - topFace);
  // wet dark band + earth near the water / bottom
  stone = mix(stone, uEarth, smoothstep(3.0, 6.5, vTopDist) * 0.55);
  diffuseColor.rgb *= stone;
  totalEmissiveRadiance += uGlyph * glyph * 0.14 * (1.0 - moss);
}`,`
{
  vec2 luv, bsize, bid;
  vec3 m = masonry(vWPos, vWNrm, luv, bsize, bid);
  float e = m.x;
  float bev = smoothstep(0.2, 0.04, e) * (1.0 - step(0.7, vWNrm.y));
  // direction from block center toward nearest edge in block-plane coords
  vec2 d = luv - bsize * 0.5;
  vec2 nd = vec2(0.0);
  float ex = min(luv.x, bsize.x - luv.x), ey = min(luv.y, bsize.y - luv.y);
  if (ex < ey) nd.x = sign(d.x); else nd.y = sign(d.y);
  float useSide = step(0.7, abs(vWNrm.x));
  vec3 uAxis = mix(vec3(1.0, 0.0, 0.0), vec3(0.0, 0.0, -sign(vWNrm.x)), useSide);
  vec3 nW = normalize(vWNrm + (uAxis * nd.x + vec3(0.0, 1.0, 0.0) * nd.y) * bev * 0.9 + (h21(bid) - 0.5) * 0.15 * vec3(uAxis.x, 0.3, uAxis.z));
  normal = normalize((viewMatrix * vec4(nW, 0.0)).xyz);
}`),ks=Ne({vertexColors:!0,rim:.6,sheen:.1,spec:.04}),ks.userData.extraUniforms={uLime:{value:it(G.grassTip)},uDeep:{value:it(G.grassDeep)},uJade:{value:it(G.mossJade)}},un(ks,"grass-top-v3","uniform vec3 uLime; uniform vec3 uDeep; uniform vec3 uJade;",`
{
  float up = smoothstep(0.6, 0.95, vWNrm.y);
  vec2 q = vWPos.xz;
  float n = vn(q * 0.55) * 0.6 + vn(q * 1.7) * 0.4;
  float blot = smoothstep(0.55, 0.78, n);
  float dash = smoothstep(0.74, 0.9, vn(q * vec2(9.0, 5.0)));
  vec3 g = diffuseColor.rgb;
  g = mix(g, uLime, blot * 0.28 * up);
  g = mix(g, uDeep, dash * 0.3 * up);
  g = mix(g, uJade, smoothstep(0.5, 0.8, vn(q * 0.3 + 7.0)) * 0.3 * up);
  diffuseColor.rgb = g;
}`)),{rock:Mo,grass:ks}}var yt=1.72,nt=Math.fround,Ei=s=>nt(s-Math.floor(s));function ht(s,e){let t=Ei(nt(s*nt(.1031))),o=Ei(nt(e*nt(.1031))),a=t,i=nt(nt(t*nt(o+nt(33.33)))+nt(o*nt(a+nt(33.33)))+nt(a*nt(t+nt(33.33))));return t=nt(t+i),o=nt(o+i),a=nt(a+i),Ei(nt(nt(t+o)*a))}function To(s,e){let t=yt,o=2.05,a=Math.floor(e/t),i=a*t,n=ht(a,3.7)*9,r=s+n,l=Math.floor(r/o),h=l*o+(ht(l,a)-.5)*o*.5,c=(l+1)*o+(ht(l+1,a)-.5)*o*.5,f=l;r<h?(c=h,f=l-1,h=f*o+(ht(f,a)-.5)*o*.5):r>c&&(h=c,f=l+1,c=(f+1)*o+(ht(f+1,a)-.5)*o*.5);let u=h,p=c,d=i,x=i+t,M=0,m=null;if(ht(f*1.7+.3,a*2.3+5.1)<.16&&p-u<2.4)M=1;else{m=i+t*(.4+ht(a,8.1)*.2)+(ht(f,a+.5)-.5)*.12;let b=e>=m?1:0;if(b?d=m:x=m,ht(f*3.1+b,a*1.3+2)<.38&&p-u>1.5){let y=u+(p-u)*(.35+ht(f+b*7,a+4)*.3);r<y?p=y:u=y}}let v=Math.floor((u+p)*3),g=Math.floor((d+x)*3);return{x0:u-n,x1:p-n,y0:d,y1:x,kind:M,split:m,bh:ht(v+.37,g+.37),bh2:ht(v+5.9,g+5.9)}}var fn=s=>s.bh>.57&&s.bh<.85,ki=(s,e,t)=>-e*t+s*.37+11;function M0(s,e,t){let o=[],a=[],i=(p,d,x,M)=>{let m=o.length/3;for(let g=0;g<d.length;g++)for(let b=0;b<p.length;b++)o.push(...x(p[b],d[g]));let v=p.length;for(let g=0;g+1<d.length;g++)for(let b=0;b+1<v;b++){let y=m+g*v+b,z=y+1,E=y+v,H=E+1;M?a.push(y,E,z,z,E,H):a.push(y,z,E,z,H,E)}},n=s[0],r=s[s.length-1],l=e[0],h=e[e.length-1],c=t[0],f=t[t.length-1];i(s,e,(p,d)=>[p,d,f],!1),i([n,r],[l,h],(p,d)=>[p,d,c],!0),i(t,e,(p,d)=>[r,d,p],!0),i(t,e,(p,d)=>[n,d,p],!1),i(s,t,(p,d)=>[p,h,d],!0),i([n,r],[c,f],(p,d)=>[p,l,d],!1);let u=new je;return u.setAttribute("position",new Ae(o,3)),u.setIndex(a),u}function Mi(s,e,t,o){let a=[s],i=s+t,n=e-t;if(n-i>.02){a.push(i);let r=Math.max(1,Math.round((n-i)/o));for(let l=1;l<r;l++)a.push(i+(n-i)*l/r);a.push(n)}return a.push(e),a}function Ri(s){let e=s.cap!==!1,t=e?s.yTop-.12:s.yTop,o=s.seed??0,a=[s.yBottom],i=e?.6:.3,n=.8,r=s.x1-s.x0<=4.5&&s.yTop-s.yBottom>=5;if(r){let c=[];for(let p=Math.ceil(s.yBottom/yt+1e-6)-1;p*yt<t;p++){let d=p*yt;d>s.yBottom&&c.push(d);let x=!0,M=0,m=0,v=g=>{let b=To(g,d+.86);b.kind?x=!1:(M+=b.split,m++)};for(let g=s.x0+.05;g<s.x1;g+=.2)v(g);for(let g=s.z0+.05;g<s.z1;g+=.25)v(ki(s.x0,g,-1)),v(ki(s.x1,g,1));if(x&&m){let g=M/m;g>s.yBottom&&c.push(g)}}c.sort((p,d)=>p-d);let f=s.yBottom,u=0;for(;;){let p=f+(f===s.yBottom?Math.max(n,1.2):1.2),d=c.filter(M=>M>=p&&M<=f+3.5&&t-M>=i),x=d.length?d[Math.floor($e(o*1.31+u++*.77,s.x0*.19+3.3)*d.length)]:c.find(M=>M>=p&&t-M>=i);if(x===void 0)break;a.push(x),f=x}}else for(let c=Math.ceil(s.yBottom/yt+1e-6);c*yt<t-1e-6;c++){let f=c*yt;f-a[a.length-1]<(a.length===1?n:.3)||t-f<i||a.push(f)}a.push(t);let l=s.x1-s.x0<2.5,h=[];for(let c=0;c+1<a.length;c++){let f=a[c],u=a[c+1],p=c+2===a.length,d=Math.round(f/yt*8),x=$e(d*1.37+o*.71,s.x0*.13+2.1),M=$e(d*2.11+o,s.x1*.17+5.3),m=$e(d*.73+o*1.9,s.x0*.29+8.7),v=$e(d*3.3+o*.3,11.1),g=r?.5:1;h.push({y0:f,y1:u,top:p,dz:p&&e?v*.03:(v-.5)*.04,dxL:(l?.35:g)*(x*.13-.02),dxR:(l?.35:g)*(M*.13-.02),c:Math.min((.07+m*.08)*(r?.6:1),(u-f)*.3)})}if(e&&h.length>1){let c=h[h.length-1],f=h[h.length-2];f.dxL=Math.min(f.dxL,c.dxL),f.dxR=Math.min(f.dxR,c.dxR)}return{yTop:t,courses:h,capped:e,seed:o,column:r}}function Ti(s,e,t){let o=t*(.5+.8*Ye(s*3.3+e*1.9,2.7)),a=.34,i=Math.floor(s/a);if($e(i*1.93+e*.37,5.1)<.34){let r=(s/a-i-.2-.25*$e(i,e+2.2))/(.3+.3*$e(i+.5,e));r>0&&r<1&&(o=Math.max(o,(.1+.14*$e(i+.7,e+1.1))*Math.pow(Math.sin(Math.PI*r),.35)))}return o}var T0=.12;function S0(s,e,t){let o=[];for(let a=s,i=0;a<e&&i<600;i++){let n=To(a,t),r=Math.max(n.x1,a+.02);o.push({u0:a,u1:r,b:n}),a=r+1e-4}return o}function k0(s,e,t){let a=[];for(let i=Math.floor((s-1)/2.9);i<=Math.floor((e+1)/2.9);i++){let n=ht(i,51.3);if(n>=.62)continue;let r=1.2+3.4*ht(i,2.2);if(t>r+.1)continue;let h=(i+.3+.4*ht(i,9.9))*2.9+.22*Math.sin(t*1.4+n*20)+.1*Math.sin(t*3.3+n*7)+(n-.3)*.25*t;a.push(h);let c=.4+r*.3;t>c&&t<r*.75+.1&&a.push(h+(ht(i,6.6)>.5?1:-1)*(t-c)*.4)}return a}function R0(s,e,t){let{courses:o,seed:a}=e,i=[],n=t>.9;for(let l=0;l+1<o.length;l++){let h=o[l].y1,c=h-Math.min(T0,(h-o[l].y0)*.5),f=s.yTop-.12-h,u=n?k0(s.x0,s.x1,Math.max(0,f)):[],p=e.column?.5:1,d=f<4&&t>.9||s.ends&&s.cap===!1&&f<2.2,x=(v,g)=>{let b=0,y=()=>$e(a*3.71+l*17.3+g+b++*.618,h*1.37+s.x0*.11+5.5),z=y()<.5,E=0,H=0,D=()=>{E=0,H=(y()<.7?1:-1)*(.035+.055*y())*p};D();for(let L of v)(E>=4||E>0&&y()<.45)&&(z=!z,D()),E++,L.flush=z||g===0&&u.some(_=>_>L.u0-.2&&_<L.u1+.2),L.step=L.flush?0:H,L.r=L.flush?.1:.5+.55*y(),d&&(L.flush=!0,L.step=0,L.r=.1);if(!d&&v.length>=3&&v.every(L=>L.flush===v[0].flush)){let L=v[Math.floor(v.length/2)];L.flush=!L.flush,L.step=L.flush?0:H||.05*p,L.r=L.flush?.1:.8}return v},M=x(S0(s.x0-.4,s.x1+.4,c),0),m=(v,g,b)=>{let y=[],z=null;for(let E=s.z0-.3;E<=s.z1+.3+1e-6;E+=.04){let H=To(ki(v,E,g),c);(!z||H.x0!==z.b.x0)&&(z={u0:E,u1:E,b:H},y.push(z)),z.u1=E}return x(y,b)};i.push({Y:h,front:M,L:m(s.x0,-1,17.3),R:m(s.x1,1,29.1)})}return{joints:i,at:(l,h)=>{for(let c of l)if(h<=c.u1+5e-5)return c;return l[l.length-1]}}}function _0(s){let e=s.detail??1,t=Ri(s),{capped:o,seed:a}=t,i=o?gn(s,t):null,n=i?i.feats.filter(M=>M.set):[],r=$e(a*1.7+s.x0*.37,6.1),l=s.x1-s.x0>=1.9&&s.yTop-s.yBottom>=2.5,h=s.moss??(o?1:l&&r<.4?.92+r*.2:.62+$e(a*2.3+s.x0,3.3)*.16),c=null;if(t.column&&o&&s.moss===void 0){let M=s.yTop-s.yBottom,m=s.x1-s.x0,v=$e(a*2.9+s.x0*.61,12.7),g=Ee.clamp(M*(.45+.2*$e(a*1.3,4.9)),2.5,8),b=Math.min(.42+.26*$e(a,s.x0+1.7),m*.3);c={xt:s.x0+b+.1+v*(m-2*b-.2),hw:b,K:g/.5,Lt:g,ph:v*6.28},c.at=(y,z)=>{let E=c.xt+.16*Math.sin(z*.9+c.ph)+.07*Math.sin(z*2.3+c.ph*2);return Math.pow(Ot((y-E)/c.hw),1.6)}}let f=[],u=(M,m,v,g)=>{for(let b of m)b>v&&b<g&&M.push(b);return M.sort((b,y)=>b-y),M.filter((b,y)=>y===0||b-M[y-1]>.012||y===M.length-1)},p=R0(s,t,h),d=t.courses.length;for(let M of t.courses){let{y0:m,y1:v,top:g,dz:b,dxL:y,dxR:z,c:E}=M,H=s.x0-y,D=s.x1+z,L=s.z1+b,_=s.z0,W=Mi(H,D,E,1/(1.5*e)),U=Mi(m,v,E,1/(2.2*e)),ae=[_,L-E,L],ie=t.courses.indexOf(M),C=ie+1<d?p.joints[ie]:null,O=ie>0?p.joints[ie-1]:null,F=!Ke.low&&o&&ie===d-2,J=s.yTop-v<4.6,Q=!!O&&O.front.some(w=>w.flush),fe=(w,T)=>{if(!C)return 0;let A=Ee.clamp(T,m+.01,v-.01),k=To(w,A),B=p.at(C.front,w),N=B.b,$=B.flush?0:B.step;return F&&($+=($e(N.x0*1.37+.2,N.y0*2.11+7.7)-.5)*(B.flush?.02:.06)),(N.x0!==k.x0||N.y0!==k.y0)&&($*=Ee.clamp((T-m)/Math.max(.05,N.y0-m),0,1)),O&&p.at(O.front,w).flush&&($*=Tt(m+.02,m+.34,T)),$};if(J&&(C||O)&&!Ke.low){let w=[],T=(A,k,B)=>{for(let N=0;N+1<A.length;N++){let $=A[N],ee=A[N+1];if(!k&&$.flush===ee.flush&&Math.abs($.r-ee.r)<.06)continue;let se=($.u1+ee.u0)/2;B.push(se-.04,se+.04)}};for(let A of[C,O])A&&T(A.front,!!(F&&A===C),w);if(C){let A=[];for(let k=Math.floor(m/yt);k*yt<v;k++){let B=k*yt+yt*(.4+ht(k,8.1)*.2);A.push(B-.07,B+.07)}U=u(U,A,m+E+.03,v-E*.3-.03)}Q&&C&&(U=u(U,[m+.17,m+.34],m+E+.02,v-E-.02)),W=u(Mi(H,D,E,1/e),w,H+E+.02,D-E-.02)}let ne=g&&n.length>0,de=n.length>0&&v>s.yTop-1.9;if(de){let w=[];for(let T of n)for(let A=T.c-T.hw*2;A<=T.c+T.hw*2;A+=ne&&Math.abs(A-T.c)<T.hw*1.05?.09:.2)w.push(A);W=u(W,w,H+E+.02,D-E-.02)}if(ne){U=u(U,[v-.08,v-.2,v-.34],m+E+.03,v-.02),ae=u(ae,[L-.08,L-.2,L-.34,L-.5,L-.7],_+.05,L-.02);let w=[];for(let T of n)for(let A of T.cuts)w.push(A-.05,A-.02,A,A+.02,A+.05);W=u(W,w,H+E+.02,D-E-.02)}let xe=g&&!o&&!s.ends,R=M===t.courses[0]&&o&&s.yBottom>-2,P=R?Math.min(.34,(v-m)*.4):0;if(R&&(U=u(U,[m+.05,m+.12,m+.2,m+.3,m+.4].filter(w=>w<m+P+.02),m+.02,v-E-.03),ae=u(ae,[L-.05,L-.12,L-.2,L-.3],_+.05,L-.02),W=u(W,[H+.06,H+.15,H+.26,D-.06,D-.15,D-.26],H+.02,D-.02)),xe){let w=[];for(let A=H+.04;A<D-.04;A+=.1)w.push(A);W=u(W,w,H+.02,D-.02),U=u(U,[v-.05,v-.12,v-.22,v-.34],m+E+.03,v-.02);let T=[];for(let A=_+.3;A<L-.4;A+=.3)T.push(A);ae=u(ae,[...T,L-.05,L-.12,L-.22,L-.34,_+.12,_+.25],_+.02,L-.02),W=u(W,[H+.05,H+.12,H+.22,D-.05,D-.12,D-.22],H+.02,D-.02)}if(c&&v>s.yTop-c.Lt-1){let w=[];for(let T=c.xt-c.hw-.25;T<=c.xt+c.hw+.25;T+=.1)w.push(T);W=u(W,w,H+E+.02,D-E-.02)}if(c&&v>s.yTop-c.Lt-1){let w=[];for(let T=m+.2;T<v-.2;T+=.45)w.push(T);U=u(U,w,m+E+.03,v-E-.03)}let j=M0(W,U,ae),q=j.attributes.position,ue=new Float32Array(q.count*3),oe=new Float32Array(q.count),S=new Float32Array(q.count).fill(h);for(let w=0;w<q.count;w++){let T=q.getX(w),A=q.getY(w),k=q.getZ(w),B=Math.abs(k-L)<1e-5,N=Math.abs(T-H)<1e-5,$=Math.abs(T-D)<1e-5,ee=Math.abs(A-m)<1e-5,se=Math.abs(A-v)<1e-5,te=0,le=T,he=A,re=k,ve=ce=>ce?p.at(ce.front,le).r:1,me=ce=>ce?p.at(N?ce.L:ce.R,re).r:1,_e=1;if(B&&(N||$||ee&&!R||se&&!g)){let ce=N||$?1:0;ee&&!R&&(ce=Math.max(ce,ve(O))),se&&!g&&(ce=Math.max(ce,ve(C))),k-=E*ce,te=1,!N&&!$&&(_e=Math.min(1,ce))}if((N||$)&&(ee&&!R||se&&!g)){let ce=Math.max(ee&&!R?me(O):0,se&&!g?me(C):0);T+=(N?1:-1)*E*.8*ce,te=1,B||(_e=Math.min(1,ce))}g&&!o&&se&&(B||N||$)&&(te=Math.max(te,.6)),g&&o&&se&&(N||$)&&(T+=N?.05:-.05,A-=.035);let Fe=0,Be=0;if(ne&&T>H+E&&T<D-E){Fe=i.setMask(T);let ce=i.crumble(T);Be=ce.crack*Fe;let be=Fe*Math.max(.04,.1+ce.drop+ce.side)+Be*.07,et=xo=>Fe*ce.tilt*Ee.clamp((xo-(L-.7))/.7,0,1),Je=v-be-et(L);se&&(A-=be+et(k));let ot=Fe*ce.r*(.06+.2*Ye(T*4.1+a*1.7,4.4)+.12*Math.pow(Ye(T*9.3+a,7.7),2)),Gt=k-(L-ot),Ft=A-(Je-ot);if(ot>.01&&Gt>0&&Ft>0){let xo=Math.hypot(Gt,Ft),Ta=ot/xo;k=L-ot+Gt*Ta,A=Je-ot+Ft*Ta,te=Math.max(te,.5)}}if(R&&A<m+P+1e-6){let ce=P*(.55+.45*Ye(T*1.9+a,3.1)),be=P*(.6+.4*Ye(k*2.3+a,6.2)),et=(ot,Gt,Ft)=>Ft>.01&&ot>0&&Gt>0?Ft/Math.hypot(ot,Gt):0,Je=et(k-(L-ce),m+ce-A,ce);Je&&(k=L-ce+(k-(L-ce))*Je,A=m+ce-(m+ce-A)*Je,te=Math.max(te,.7)),Je=et(H+be-T,m+be-A,be),Je&&(T=H+be-(H+be-T)*Je,A=m+be-(m+be-A)*Je,te=Math.max(te,.7)),Je=et(T-(D-be),m+be-A,be),Je&&(T=D-be+(T-(D-be))*Je,A=m+be-(m+be-A)*Je,te=Math.max(te,.7))}let xt=0;if(xe&&A>v-.4){xt=1,se&&!B&&!N&&!$&&(A+=(Ye(T*3.7+a,k*3.7)-.5)*.035);let ce=Ti(T,a,E),be=Ti(k+7.3,a+3,E),et=Ti(k+13.9,a+5,E),Je=(Gt,Ft,xo)=>xo>.01&&Gt>0&&Ft>0?xo/Math.hypot(Gt,Ft):0,ot=Je(k-(L-ce),A-(v-ce),ce);ot&&(k=L-ce+(k-(L-ce))*ot,A=v-ce+(A-(v-ce))*ot,te=Math.max(te,.5)),ot=Je(H+be-T,A-(v-be),be),ot&&(T=H+be-(H+be-T)*ot,A=v-be+(A-(v-be))*ot,te=Math.max(te,.5)),ot=Je(T-(D-et),A-(v-et),et),ot&&(T=D-et+(T-(D-et))*ot,A=v-et+(A-(v-et))*ot,te=Math.max(te,.5))}let ft=s.yTop-A;if(ft>.2){let ce=((Ye(T*.7+a*3,A*.5)-.5)*.1+Math.min(ft,4)*.012)*(1-Fe);k>L-E-1e-4&&(k+=ce),T<H+E*.8+1e-4?T-=ce*.6:T>D-E*.8-1e-4&&(T+=ce*.6)}if(C){let ce=Ee.clamp((re-(L-.8))/Math.max(.05,.8-E),0,1);ce>0&&(k+=fe(le,he)*ce)}q.setXYZ(w,T,A,k);let Le=o?1-Math.exp(-Math.max(0,ft-.1)*2.4)*.45*(1-Fe):1,K=Ee.lerp(1,.7,Ee.clamp(ft/7,0,1)),pe=te&&te!==.5?1-(1-(ee?.62:se?.8:.78))*_e:1,ye=Le*K*pe*(1-(se?.4:0)*Fe)*(1-.75*Be);if(xt&&(ye*=se?.34:te===.5?.62:1),s.yBottom>-2&&(ye*=Ee.lerp(.2,1,Tt(0,.75,A-s.yBottom))),ue[w*3]=ye,ue[w*3+1]=ye,ue[w*3+2]=ye,oe[w]=Math.max(0,ft-.12),c&&k>L-E-.02){let ce=c.at(T,A)*(.3+.95*Ye(T*4+a*1.3,A*1.5+a));S[w]=h*(1+(c.K-1)*ce),ue[w*3]*=1-.45*Math.min(1,ce*1.5),ue[w*3+1]=ue[w*3+2]=ue[w*3]}de&&(S[w]=h*(1-Math.min(1,i.tear(T))),te===.5&&(oe[w]=Math.min(oe[w],.27)));{let ce=Math.round(he/yt)*yt,be=p.joints.find(Je=>Math.abs(Je.Y-ce)<.02),et=0;if(be){let Je=(N||$)&&!B?p.at(N?be.L:be.R,re):p.at(be.front,le);et=Je.flush?0:Math.min(1,Je.r)}ue[w*3+2]=ue[w*3]*(.9+.1*et)}}j.setAttribute("color",new Me(ue,3)),j.setAttribute("topDist",new Me(oe,1)),j.setAttribute("mossK",new Me(S,1)),f.push(j)}let x=f.length===1?f[0]:Pe(f,!1);if(f.length>1)for(let M of f)M.dispose();return x.computeVertexNormals(),x}var _s=.14,Ot=s=>Math.abs(s)>=1?0:.5+.5*Math.cos(Math.PI*s),Tt=(s,e,t)=>{let o=Ee.clamp((t-s)/(e-s),0,1);return o*o*(3-2*o)},mn=(s,e=.55)=>Tt(1,e,Math.abs(s));function gn(s,e){let t=e.seed,o=e.courses[e.courses.length-1],a=s.x1-s.x0,i=Math.min(s.x0-_s,s.x0-o.dxL-.12),n=Math.max(s.x1+_s,s.x1+o.dxR+.12),r=0,l=()=>$e(t*7.13+r++*1.618+.5,s.x0*.31+s.yTop*.7+4.2),h=[],c=e.yTop,f=(m,v)=>{for(let g=m-v*1.2;g<=m+v*1.2+1e-6;g+=.1){for(let b of[.2,.75])if(fn(To(g,c-b)))return!1;if(fn(To(g+(s.z1-.2)*.21,.86)))return!1}return!0};for(let m=i+.45+l()*1.4;m<n-.5;){let v=l();if(a>=2.2&&v<.62){let g=.25+l()*.5,b=-(.42+l()*.26),y=m;for(;y+2*g<n-.35&&y<m+4&&!f(y+g,g);)y+=.15;y+2*g<n-.35&&y<m+4&&(h.push({set:!0,c:y+g,hw:g,a:b}),m=y+g*2+.6)}else if(v<.72){let g=.3+l()*.7;h.push({c:m+g,hw:g,a:.035+l()*.07}),m+=g*2}m+=.6+l()*1.8}let u=m=>{let v=0;for(let g of h)g.set&&(v=Math.max(v,mn((m-g.c)/g.hw,.5)));return v},p=m=>{let v=0;for(let g of h)g.set&&(v=Math.max(v,Tt(2,.25,Math.abs(m-g.c)/g.hw)));return v*1.3*(.7+.6*Ye(m*5.3+t*.37,8.8))},d=0,x=()=>$e(t*4.07+d++*1.37+.2,s.x0*.43+s.yTop*1.1+13.3);for(let m of h){if(!m.set)continue;let v=m.hw>.45&&x()<.6?3:2,g=m.c-m.hw*.75,b=m.c+m.hw*.75;m.cuts=[];for(let y=1;y<v;y++)m.cuts.push(g+(b-g)*(y+(x()-.5)*.5)/v);m.pieces=[];for(let y=0;y<v;y++)m.pieces.push({drop:.02+x()*.12,tilt:x()*.1,side:(x()-.5)*.08,r:.7+x()*.8})}return{feats:h,XL:i,XR:n,H:l,setMask:u,tear:p,w:a,crumble:m=>{for(let v of h){if(!v.set||Math.abs(m-v.c)>v.hw*1.05)continue;let g=0;for(;g<v.cuts.length&&m>v.cuts[g];)g++;let b=v.pieces[g],y=0;for(let H of v.cuts)y=Math.max(y,1-Tt(.015,.05,Math.abs(m-H)));let z=g?v.cuts[g-1]:v.c-v.hw,E=g<v.cuts.length?v.cuts[g]:v.c+v.hw;return{drop:b.drop,tilt:b.tilt,side:b.side*(m-(z+E)/2),r:b.r,crack:y}}return{drop:0,tilt:0,side:0,r:1,crack:0}}}}function C0(s,e,t,o=[]){let a=e.seed,i=e.courses[e.courses.length-1],n=gn(s,e),{feats:r,XL:l,XR:h,H:c,w:f}=n,u=Math.max(s.z1+_s,s.z1+i.dz+.11),p=s.z0-_s,d=()=>f>=1.5&&c()<.6?{d:.2+c()*.16,e:.32+c()*Math.min(.45,f*.15)}:null,x=o.some(C=>C.kind==="wall"&&C.side<0),M=o.some(C=>C.kind==="wall"&&C.side>0),m=d(),v=d(),g=x?null:m,b=M?null:v,y=C=>{let O=(Ye(C*1.7+a*3.1,3.7)-.5)*.05;for(let F of r){if(!F.set){O+=F.a*Ot((C-F.c)/F.hw);continue}let J=mn((C-F.c)/F.hw);O+=J*(F.a+(Ye(C*6.3+a*2.3,1.9)-.5)*.16)}return g&&(O-=g.d*Ot((C-l)/g.e)),b&&(O-=b.d*Ot((h-C)/b.e)),Math.max(O,-.8)},z=(C,O,F)=>(Ye(C*1.9+a*1.3,F)-.5)*.04-(O?O.d*Ot((u-C)/O.e):0),E=.18,H=[],D=(C,O,F,J,Q,fe)=>H.push({bx:C,bz:O,nx:F,nz:J,off:Q,edge:fe}),L=(C,O,F,J)=>{let Q=Math.max(1,Math.round(Math.abs(O-C)/F));for(let fe=0;fe<Q;fe++)J(C+(O-C)*fe/Q)},_=(C,O,F,J,Q,fe,ne)=>{for(let xe=0;xe<3;xe++){let R=xe/3,P=F+(J-F)*R;D(C+Math.cos(P)*E,O+Math.sin(P)*E,Math.cos(P),Math.sin(P),Q+(fe-Q)*R,ne)}},W=t?.24:.16,U=t?.3:.2;L(p+E,u-E,U,C=>D(l,C,-1,0,z(C,g,5.3),"L")),_(l+E,u-E,Math.PI,Math.PI/2,z(u-E,g,5.3),y(l+E),"C");{let C=O=>r.some(F=>F.set&&Math.abs(O-F.c)<F.hw+.12);for(let O=l+E;O<h-E-1e-4;)D(O,u,0,1,y(O),"F"),O+=C(O)?t?.1:.06:W}_(h-E,u-E,Math.PI/2,0,y(h-E),z(u-E,b,8.1),"C"),L(u-E,p+E,U,C=>D(h,C,1,0,z(C,b,8.1),"R")),_(h-E,p+E,0,-Math.PI/2,z(p+E,b,8.1),0,"B"),L(h-E,l+E,1,C=>D(C,p,0,-1,0,"B")),_(l+E,p+E,-Math.PI/2,-Math.PI,0,z(p+E,g,5.3),"B");let ae=0;for(let C=0;C<H.length;C++){let O=H[C];O.x=O.bx+O.nx*O.off,O.z=O.bz+O.nz*O.off}for(let C=0;C<H.length;C++){let O=H[C],F=H[(C+H.length-1)%H.length],J=H[(C+1)%H.length],Q=J.x-F.x,fe=J.z-F.z,ne=Math.hypot(Q,fe)||1;Q/=ne,fe/=ne;let de=fe,xe=-Q;de*O.nx+xe*O.nz<0&&(de=-de,xe=-xe),O.nx=de,O.nz=xe,O.tx=Q,O.tz=fe,C&&(ae+=Math.hypot(O.x-H[C-1].x,O.z-H[C-1].z)),O.S=ae}let ie=[];for(let C=c()*.5;C<ae;C+=.3+c()*1.3)c()<.6&&ie.push({c:C,hw:.13+c()*.3,a:.07+Math.pow(c(),1.3)*.26});for(let C of H){let O=C.edge==="B",F=Tt(-.1,-.3,C.off),J=0;if(!O)for(let Q of ie)J=Math.max(J,Q.a*Ot((C.S-Q.c)/Q.hw));J*=1-F,C.t=O?.22:.11+.1*Math.pow(Ye(C.S*1.15+a*1.7,7.7),1.4)+Math.max(0,C.off)*1.2+J,(C.edge==="L"||C.edge==="R")&&(C.t=Math.max(C.t,.17)),C.t=Math.max(C.t,.13+.12*F),C.x+=C.nx*J*.18,C.z+=C.nz*J*.18,C.roll=Math.min(.4*C.t,.018+.075*Ye(C.S*2.7+a*.9,9.1)),C.jit=(Ye(C.S*5.3+a,2.6)-.5)*.035,C.k=O?0:Tt(-.13,-.05,C.off)}return{pts:H,tc:i,XL:l,XR:h,ZF:u,ZB:p,cf:n}}var pn=(s,e=.055,t=0)=>[[-.08,0],[-.03,e*.26],[t*.3,e],[.006+t,.45*s],[-.025+t*.5,.85*s],[-.09,s],[-.3,s+.02]];function dn(s,e=[]){let t=Ke.low,o=Ri(s),{pts:a,tc:i,ZF:n,cf:r}=C0(s,o,t,e),l=s.yTop,h=[],c=[],f=[],u=(S,w,T,A,k,B)=>(h.push(S,w,T),c.push(A,k,B),h.length/3-1),p=[],d=null,x=a.length;{let S=a.map(le=>new De(le.x-le.nx*.08,le.z-le.nz*.08)),w=Ya.triangulateShape(S,[]),T=h.length/3;for(let le of S)u(le.x,l,le.y,0,1,0);let[A,k,B]=w[0],N=S[k].x-S[A].x,$=S[k].y-S[A].y,ee=S[B].x-S[A].x,se=S[B].y-S[A].y,te=$*ee-N*se;for(let[le,he,re]of w)te>0?f.push(T+le,T+he,T+re):f.push(T+le,T+re,T+he)}let M=new je;{let S=[],w=pn(.2).length;for(let N of a)for(let[$,ee]of pn(N.t,N.roll,N.jit))S.push(N.x+N.nx*$,l-ee,N.z+N.nz*$);let T=[];for(let N=0;N<x;N++){let $=(N+1)%x;for(let ee=0;ee+1<w;ee++){let se=N*w+ee,te=$*w+ee,le=se+1,he=te+1;T.push(se,te,le,te,he,le)}}M.setAttribute("position",new Ae(S,3)),M.setIndex(T),M.computeVertexNormals();let A=a.findIndex(N=>N.edge==="F"),k=M.attributes.normal;if(k.getX(A*w+3)*a[A].nx+k.getZ(A*w+3)*a[A].nz<0){for(let N=0;N<T.length;N+=3){let $=T[N+1];T[N+1]=T[N+2],T[N+2]=$}M.setIndex(T),M.computeVertexNormals()}for(let N=0;N<x;N++){let $=a[N];if($.edge==="B")continue;let ee=(Ye($.S*3.1+o.seed*.7,4.1)-.5)*.9,se=(Ye($.S*4.7+o.seed*1.3,6.3)-.5)*.7;for(let te=1;te<w-1;te++){let le=N*w+te,he=te===1||te===w-2?.5:1,re=k.getX(le)+$.tx*se*he,ve=k.getY(le)+ee*he,me=k.getZ(le)+$.tz*se*he,_e=Math.hypot(re,ve,me)||1;k.setXYZ(le,re/_e,ve/_e,me/_e)}}let B=h.length/3;for(let N=0;N<S.length/3;N++)u(S[N*3],S[N*3+1],S[N*3+2],k.getX(N),k.getY(N),k.getZ(N));d=[B,h.length/3,w];for(let N of T)f.push(B+N);M.dispose()}let m=o.seed,v=0,g=()=>$e(m*3.77+v++*.917+.3,s.x0*.23+s.yTop*1.3+9.1),b=s.x0-i.dxL-.05,y=s.x1+i.dxR+.05,z=s.z1+i.dz+.08,E=S=>{if(S.x>b&&S.x<y&&S.z<z&&S.z>s.z0){let w=z-S.z,T=S.x-b,A=y-S.x;w<=T&&w<=A?S.z=z:T<A?S.x=b:S.x=y}return S},H=a.findIndex((S,w)=>w>0&&S.edge==="B"),D=a.slice(0,H),L=S=>{let w=0;for(;w+2<D.length&&D[w+1].S<S;)w++;let T=D[w],A=D[w+1],k=Ee.clamp((S-T.S)/Math.max(1e-4,A.S-T.S),0,1),B=(le,he)=>le+(he-le)*k,N=B(T.t,A.t),$=B(T.nx,A.nx),ee=B(T.nz,A.nz),se=Math.hypot($,ee)||1,te=.025;return{x:B(T.x,A.x)+$/se*te,z:B(T.z,A.z)+ee/se*te,y:l-N*.55,nx:$/se,nz:ee/se,tx:B(T.tx,A.tx),tz:B(T.tz,A.tz),k:Math.min(T.k,A.k)*.5+B(T.k,A.k)*.5,edge:T.edge}},_=t?[0,.5,1]:[0,.33,.68,1],W=t?[1,.6,0]:[1,.8,.5,0],U=(S,w=1/0)=>{let T=S.map((re,ve)=>{if(ve===S.length-1&&re.length===1){let me=u(re[0].p.x,re[0].p.y,re[0].p.z,...re[0].n);return[me,me]}return re.map(me=>u(me.p.x,me.p.y,me.p.z,...me.n))}),A=[];for(let re=0;re+1<T.length;re++){let[ve,me]=T[re],[_e,Fe]=T[re+1];A.push([ve,_e,me]),_e!==Fe&&A.push([me,_e,Fe])}let k=S[0][0].p,B=S[1][0].p,N=S[0][1].p,$=[B.x-k.x,B.y-k.y,B.z-k.z],ee=[N.x-k.x,N.y-k.y,N.z-k.z],se=[$[1]*ee[2]-$[2]*ee[1],$[2]*ee[0]-$[0]*ee[2],$[0]*ee[1]-$[1]*ee[0]],te=S[0][0].n,le=se[0]*te[0]+se[1]*te[1]+se[2]*te[2]<0;for(let[re,ve,me]of A)le?f.push(re,me,ve):f.push(re,ve,me);let he=Math.min(A.length,w*2);for(let re=0;re<he;re++){let[ve,me,_e]=A[re];le?f.push(ve,me,_e):f.push(ve,_e,me)}},ae=S=>{let w=Math.hypot(S[0],S[1],S[2])||1;return[S[0]/w,S[1]/w,S[2]/w]},ie=(S,w,T,A,k,B,N=1)=>{let $=ae([S.nx-S.tx*.55,-.05,S.nz-S.tz*.55]),ee=ae([S.nx+S.tx*.55,-.05,S.nz+S.tz*.55]),se=_.map((te,le)=>{let he=T*.5*W[le],re=k*Math.sin(Math.PI*te)+B*te*te,ve=A*Math.pow(te,1.5),me=S.x+S.tx*ve+S.nx*re,_e=S.y-w*te,Fe=S.z+S.tz*ve+S.nz*re;if(le===_.length-1){let Be=Math.min(T*.14,.018);return[{p:E({x:me-S.tx*Be,y:_e+Be,z:Fe-S.tz*Be}),n:$},{p:E({x:me+S.tx*Be,y:_e+Be*.4,z:Fe+S.tz*Be}),n:ee}]}return[{p:E({x:me-S.tx*he,y:_e,z:Fe-S.tz*he}),n:$},{p:E({x:me+S.tx*he,y:_e,z:Fe+S.tz*he}),n:ee}]});U(se,N)},C=D[D.length-1].S;for(let S=D[0].S+g()*.2;S<C;){if(L(S).k<.2){S+=.1;continue}let T=g();if(T<.32){S+=.2+g()*.75;continue}let A=T<.58?"stub":T<.94?"tuft":"string",k=A==="stub"?.2+g()*.3:A==="tuft"?.25+g()*.45:.18+g()*.22,B=A==="stub"?.05+g()*.08:A==="tuft"?.12+Math.pow(g(),1.4)*.52:.5+g()*.45,N=A==="string"?2+Math.floor(g()*2):Math.max(2,Math.round(k/(t?.16:.11))),$=.2+g()*.6;for(let ee=0;ee<N;ee++){let se=(ee+.5)/N,te=L(Math.min(C,S+se*k+(g()-.5)*.04));if(te.k<.2)continue;let le=1-.8*Math.abs(se-$)/Math.max($,1-$),he=B*(A==="string"?.7+.3*g():le*(.4+.8*g()))*te.k;if(he<.03)continue;let re=A==="string"?.035+g()*.03:k/N*(1.05+.6*g()),ve=((se-$)*.4+(g()-.5)*.3)*he;ie(te,he,re,ve,.02+.04*g(),(g()-.5)*.05,he<.2?3:1)}S+=k*(.85+.4*g())}let O=s.yTop-s.yBottom,F=s.x1-s.x0<=4.5,J=D.filter(S=>S.edge==="F"),Q=(S,w,T=1)=>{let A=L(S);if(A.k<.5&&T<=1||A.edge!=="F"||s.noVine?.(A.x,A.y-w,A.y))return;let k=Math.max(4,Math.min(t?8:16,Math.round(w*(t?2:4)))),B=g()*6.28,N=(.05+g()*.1)*(T>1?1.6:1),$=(1.1+g()*1.2)/(T>1?1.4:1),ee=(g()-.5)*.25,se=(.045+g()*.02)*T,te=Math.max(A.z,s.z1+.2),le=[],he=[];for(let re=0;re<=k;re++){let ve=re/k,me=w*ve,_e=A.x+Math.sin(me*$+B)*N*Math.min(1,me*2)+ee*me,Fe=A.y+.04-me,Be=Ee.lerp(A.z,te,Tt(0,.35,me)),xt=se*(1-.7*ve)*.5,ft=Math.cos(me*$+B)*N*$*Math.min(1,me*2)+ee,Le=1/Math.hypot(1,ft),K=ft*Le;le.push([{p:{x:_e-Le*xt,y:Fe-K*xt,z:Be},n:[-.4,0,.92]},{p:{x:_e+Le*xt,y:Fe+K*xt,z:Be},n:[.4,0,.92]}]),!t&&re>0&&re<k&&g()<(T>1?.45:.28)&&he.push({x:_e,y:Fe,z:Be,side:g()<.5?-1:1,sz:.07+g()*.06})}le[le.length-1]=[le[le.length-1][0]],U(le);for(let re of he){let ve=re.sz,me=ve*.32,_e=[0,0,1],Fe={x:re.x+re.side*ve*.8,y:re.y-ve*.55,z:re.z+.03},Be={x:(re.x+Fe.x)/2,y:(re.y+Fe.y)/2,z:re.z+.035};U([[{p:{x:re.x,y:re.y+.004,z:re.z+.01},n:_e},{p:{x:re.x,y:re.y-.004,z:re.z+.01},n:_e}],[{p:{x:Be.x,y:Be.y+me,z:Be.z},n:ae([0,.3,.95])},{p:{x:Be.x,y:Be.y-me,z:Be.z},n:ae([0,-.3,.95])}],[{p:Fe,n:_e}]])}};if(J.length>1){let S=J[0].S,w=J[J.length-1].S,T=O>5&&F?1+(O>9&&g()<.5?1:0):0;for(let A=S+.4+g()*2;A<w-.3;){if(g()<.6){let k=.5+g()*1.4,B=1;T&&g()<.6?(k=Math.min(8,O*(.45+g()*.3)),T--,B=1.7):g()<.2&&(k=Math.min(3.5,1.6+g()*2.2)),Q(A,k,B)}A+=(F?1.2:2.2)+g()*(F?1.5:3.4)}for(;T>0;T--)Q(S+(w-S)*(.2+.6*g()),Math.min(8,O*(.45+g()*.25)),1.7);if(O<=1.01&&s.yBottom>1)for(let A of[.1,.9])for(let k=0;k<3;k++)Q(S+(w-S)*(A+(g()-.5)*.1),.9+g()*1.1,k?1.2:1.8)}let fe=0,ne=()=>$e(m*5.31+fe++*.773+.9,s.x0*.41+s.yTop*2.3+17.7),de=t?[0,.5,1]:[0,.35,.7,1],xe=t?[1,.55,0]:[1,.75,.45,0],R=(S,w,T,A,k,B,N,$,ee)=>{let se=ae([B*.8,.78,.62]);U(de.map((te,le)=>{let he=k*.5*xe[le],re=S+B*te*te,ve=w+A*te,me=T+N*te*te;return le===de.length-1?[{p:{x:re,y:ve,z:me},n:se}]:[{p:{x:re-$*he,y:ve,z:me-ee*he},n:se},{p:{x:re+$*he,y:ve,z:me+ee*he},n:se}]}),1)},P=(S,w,T,A,k,B=0)=>{let N=t?3:3+Math.floor(ne()*4);for(let $=0;$<N;$++){let ee=ne()*Math.PI*2,se=ne()*k,te=A*(.35+.65*ne()),le=(ne()-.5)*1.2;R(S+Math.cos(ee)*se,w-.02,T+Math.sin(ee)*se*.7,te,.045+.04*ne(),((ne()-.5)*.6+B*.3)*te,(ne()-.3)*.3*te,Math.cos(le),Math.sin(le)*.5)}};{let S=h.length/3,w=0,T=()=>$e(m*2.19+w++*.611+.7,s.x0*.53+s.yTop*1.9+23.1);for(let A=D[0].S+.15+T()*.9;A<C-.1;){let k=L(A);if(k.k>.6&&k.edge!=="B"&&T()<.62){let B=t?4:5+Math.floor(T()*5),N=.26+Math.pow(T(),1.2)*.3,$=.1+T()*.18;for(let ee=0;ee<B;ee++){let se=(T()-.5)*2*$,te=.07+T()*.07,le=k.x+k.tx*se-k.nx*te,he=k.z+k.tz*se-k.nz*te,re=N*(.5+.5*T()),ve=(.2+.4*T())*re,me=(T()-.5+se*1.5)*.6*re;R(le,l-.015,he,re,.05+.04*T(),k.nx*ve+k.tx*me,k.nz*ve+k.tz*me,k.tx,k.tz)}}A+=.5+T()*1.5}p.push([S,h.length/3])}let j=(S,w,T,A,k)=>{let B=Math.max(3,Math.round((w-S)/(t?.1:.04))),N=[];for(let le=S+ne()*.15;le<w+.1;le+=.14+ne()*.22)N.push({c:le,w:.14+ne()*.16,a:k*(.3+.7*Math.pow(ne(),1.5))});let $=le=>{let he=.03+.03*Ye(le*9+m,2.2);for(let ve of N)he=Math.max(he,ve.a*Ot((le-ve.c)/ve.w));let re=Math.min(1,(le-S)/.06,(w-le)/.06);return he*Math.max(0,re)},ee=[[-.14,.035],[-.04,.075],[0,.06],[1,.012]],se=h.length/3,te=ee.length;for(let le=0;le<=B;le++){let he=S+(w-S)*le/B,re=$(he);for(let[ve,me]of ee){let _e=ve===1?T+re:T+ve,Fe=ve===1?.2:ve<-.1?-.3:.45,Be=ae([0,Fe,1]);u(he,_e,A+me,...Be)}}for(let le=0;le<B;le++)for(let he=0;he+1<te;he++){let re=se+le*te+he,ve=re+te,me=re+1,_e=ve+1;f.push(re,ve,me,ve,_e,me)}q.push([se,h.length/3])},q=[],ue=[];{let S=0,w=()=>$e(m*6.11+S++*.533+.4,s.x0*.37+s.yTop*2.9+31.7),T=s.z1+i.dz,A=o.yTop,k=a.filter(ee=>ee.edge==="F"),B=ee=>{let se=k[0];for(let te of k)Math.abs(te.x-ee)<Math.abs(se.x-ee)&&(se=te);return se.z},N=(ee,se)=>{let te=r.setMask(ee),le=r.crumble(ee);return A-te*Math.max(.04,.1+le.drop+le.side)-te*le.tilt*Ee.clamp((se-(T-.7))/.7,0,1)},$=(ee,se,te,le)=>{let he=B(ee),re=h.length/3,ve=[],me=ee,_e=(w()-.5)*.12;ve.push([me,l-.05,he-.07]);for(let Le of[.2,.55,.85]){let K=Ee.lerp(he+.02,T-.06,Le);me+=_e*.4+(w()-.5)*.03,ve.push([me,N(me,K)+.014,K])}let Fe=N(me,T);ve.push([me+_e*.3,Fe-.03,T+.05]);let Be=t?2:Math.max(2,Math.round(se/.12));for(let Le=1;Le<=Be;Le++){let K=Le/Be;ve.push([me+_e*(.3+K)+Math.sin(K*5+ee*7)*.02,Fe-.08-se*K,T+.09+.02*K])}let xt=ve.map((Le,K)=>{let pe=te*.5*(1-.75*Math.pow(K/(ve.length-1),1.5)),ce=K>=4?[0,.1,1]:ae([0,.42,.9]);return[{p:{x:Le[0]-pe,y:Le[1],z:Le[2]},n:ce},{p:{x:Le[0]+pe,y:Le[1],z:Le[2]},n:ce}]}),ft=ve[ve.length-1];xt[xt.length-1]=[{p:{x:ft[0],y:ft[1]-.02,z:ft[2]},n:[0,.1,1]}],U(xt,2),(le?ue:q).push([re,h.length/3])};for(let ee of r.feats){if(!ee.set)continue;let se=1+Math.floor(w()*2.6);for(let te=0;te<se;te++){let le=ee.c+(w()-.5)*1.5*ee.hw;$(le,.1+Math.pow(w(),1.5)*(te===0?.6:.3),.035+w()*.04,!1)}w()<.5&&$(ee.c+(w()-.5)*ee.hw,.3+w()*.6,.07+w()*.04,!0)}}for(let S of e)if(S.kind==="wall"){let w=S.side,T=S.xw,A=Math.min(.6,.2+.3*S.h);for(let $=s.z0+.2+ne()*.2;$<n-.05;$+=.2+ne()*.28){let ee=Tt(-.2,1.1,$);P(T-w*(.05+ne()*.22),l,$,A*(1-.6*ee)*(.6+.5*ne()),.12,w)}let k=Math.max(n-.08,s.z1+.16),B=T-w*.1,N=T+w*Math.min(.45,.2+.12*S.h);j(Math.min(B,N),Math.max(B,N),l,k,Math.min(.26,.1+.06*S.h))}else if(S.kind==="base"){for(let w=S.x0-.02+ne()*.12;w<S.x1+.02;w+=.16+ne()*.26)ne()<.35||P(w,l,S.z1+.1+ne()*.1,.08+ne()*.16,.07);for(let[w,T]of[[S.x0,-1],[S.x1,1]])for(let A=S.z0+.05+ne()*.1;A<S.z1+.12;A+=.18+ne()*.22)P(w+T*(.04+ne()*.12),l,A,(.14+.28*ne())*(1-.5*Tt(-.3,.6,A)),.07,-T);for(let w=S.x0-.04+ne()*.3;w<S.x1-.1;){let T=.25+ne()*.45,A=Math.min(S.x1+.04,w+T);ne()<.7&&j(w,A,l+.1,S.z1+.17,.12+ne()*.1),w=A+.2+ne()*.5}}let oe=new je;oe.setAttribute("position",new Ae(h,3)),oe.setAttribute("normal",new Ae(c,3)),oe.setIndex(f),vn(oe,l);{let S=oe.attributes.color,w=oe.attributes.position,T=new I,A=it(G.grassMid),k=it(G.grassDeep),B=it(G.grassTip),N=it(6187572);if(d){let[$,ee,se]=d;for(let te=$;te<ee;te++){let le=(te-$)%se;if(le<1||le>4)continue;let he=.62+.55*Tt(.3,.75,Ye(w.getX(te)*1.9+w.getZ(te)*1.3+m,5.7));S.setXYZ(te,S.getX(te)*he,S.getY(te)*he,S.getZ(te)*he)}}for(let[$,ee]of p)for(let se=$;se<ee;se++){let te=Ee.clamp((w.getY(se)-l+.02)/.4,0,1),le=Ye(w.getX(se)*3.1,w.getZ(se)*2.3+1.7);T.copy(k).multiplyScalar(.8).lerp(le>.55?N:A,Math.min(1,te*2.2)).lerp(B,Math.min(1,Math.max(0,te-.3)*1.6)*.8),S.setXYZ(se,T.r,T.g,T.b)}}if(ue.length){let S=oe.attributes.color,w=oe.attributes.position;for(let[T,A]of ue)for(let k=T;k<A;k++){let B=.1+.06*Ye(w.getX(k)*6.1,w.getY(k)*5.3);S.setXYZ(k,B*1.1,B,B*.8)}}if(q.length){let S=oe.attributes.color,w=oe.attributes.position,T=it(G.grassMid),A=it(G.grassDeep),k=new I;for(let[B,N]of q)for(let $=B;$<N;$++){let ee=w.getY($);k.copy(T).lerp(A,Ee.clamp(.55+(l-ee)*1.5,.45,.95)),k.multiplyScalar(.55+.4*Ye(w.getX($)*2.1+w.getZ($),ee*3.1+1.3)),S.setXYZ($,k.r,k.g,k.b)}}return oe.setAttribute("topDist",new Me(new Float32Array(oe.attributes.position.count),1)),oe}function A0(s){let e=Ke.low,t=s.seed??0,o=Ri(s),a=o.courses[o.courses.length-1],i=s.x0-a.dxL,n=s.x1+a.dxR,r=s.z0,l=s.z1+a.dz,h=s.yTop+.03,c=0,f=()=>$e(t*8.31+c++*.719+.6,s.x0*.29+s.yTop*1.7+41.3),u=[];for(let P=0,j=1+(f()<.5?1:0);P<j;P++)u.push({s:f(),w:.035+f()*.05,d:.2+f()*.25});let p=[];for(let P=0,j=1+Math.floor(f()*2);P<j;P++)p.push({x:i+.2+f()*(n-i-.4),w:.12+f()*.18});let d=.32,x=[],M=[],m=[],v=i+d+.08,g=n-d-.08,b=Math.max(0,g-v),y=b*(.45+f()*.3),z=v+f()*(b-y),E=z+y,H=P=>b<.3?0:Tt(0,.22,Math.min(P-z,E-P)),D=[],L=(P,j,q,ue,oe,S,w)=>{let T=Math.hypot(q-P,ue-j),A=Math.max(2,Math.round(T/(e?.14:.07)));for(let k=0;k<A;k++){let B=k/A;D.push({x:P+(q-P)*B,z:j+(ue-j)*B,nx:oe,nz:S,side:w})}};L(i+d,l,n-d,l,0,1,"F");for(let P=0;P<5;P++){let j=Math.PI/2-Math.PI/2*(P/5);D.push({x:n-d+Math.cos(j)*d,z:l-d+Math.sin(j)*d,nx:Math.cos(j),nz:Math.sin(j),side:"C"})}L(n,l-d,n,r+d,1,0,"R");for(let P=0;P<5;P++){let j=-(Math.PI/2)*(P/5);D.push({x:n-d+Math.cos(j)*d,z:r+d+Math.sin(j)*d,nx:Math.cos(j),nz:Math.sin(j),side:"C"})}L(n-d,r,i+d,r,0,-1,"B");for(let P=0;P<5;P++){let j=-Math.PI/2-Math.PI/2*(P/5);D.push({x:i+d+Math.cos(j)*d,z:r+d+Math.sin(j)*d,nx:Math.cos(j),nz:Math.sin(j),side:"C"})}L(i,r+d,i,l-d,-1,0,"L");for(let P=0;P<5;P++){let j=Math.PI-Math.PI/2*(P/5);D.push({x:i+d+Math.cos(j)*d,z:l-d+Math.sin(j)*d,nx:Math.cos(j),nz:Math.sin(j),side:"C"})}let _=D.length,W=2*(n-i+l-r),U=D.map((P,j)=>{let q=j/_,ue=Math.max(0,P.nz)**2,oe=Math.max(0,-P.nz)**2,S=P.nx*P.nx,w=ue+oe+S,T=Ye(q*W*3.2+t*1.7,1.3),A=((.07+.2*T)*ue+(.05+.1*T)*oe+(.1+.22*T)*S)/w;A+=.05*(Ye(q*W*9+t,8.8)-.5);for(let B of u){let N=Math.abs((q-B.s+1.5)%1-.5);A+=B.d*Ot(N/B.w)}let k=0;if(P.side==="F"){for(let B of p)k=Math.max(k,Ot((P.x-B.x)/B.w));k=Math.max(k,H(P.x))}return A=Math.min(A,.3*Math.min(n-i,l-r),d-.02),A=Ee.lerp(A,-.015,k),{x:P.x-P.nx*A,z:P.z-P.nz*A,nx:P.nx,nz:P.nz,ov:k}}),ae=0,ie=0;for(let P of U)ae+=P.x,ie+=P.z;ae/=_,ie/=_;let C=e?[1,.5]:[1,.68,.36];for(let P of C)for(let j of U){let q=ae+(j.x-ae)*P,ue=ie+(j.z-ie)*P;x.push(q,h+.03*(1-P*P),ue);let oe=(Ye(q*5.3+t,ue*5.3)-.5)*1.7+j.nx*P*.6,S=(Ye(q*5.3+7.7,ue*5.3+t)-.5)*1.7+j.nz*P*.6,w=Math.hypot(oe,1,S);M.push(oe/w,1/w,S/w)}x.push(ae,h+.03,ie),M.push(0,1,0);let O=C.length*_,F=0;for(let P=0;P<_;P++){let j=U[P],q=U[(P+1)%_];F+=j.x*q.z-q.x*j.z}let J=(P,j,q)=>F<0?m.push(P,j,q):m.push(P,q,j);for(let P=0;P+1<C.length;P++)for(let j=0;j<_;j++){let q=(j+1)%_,ue=P*_+j,oe=P*_+q,S=(P+1)*_+j,w=(P+1)*_+q;J(ue,oe,S),J(oe,w,S)}for(let P=0;P<_;P++)J((C.length-1)*_+P,(C.length-1)*_+(P+1)%_,O);let Q=m.length,fe=x.length/3;for(let P of U){let j=.035+P.ov*(.06+.08*Ye(P.x*3.7+t,3.3));for(let[q,ue,oe]of[[.025,.012,.75],[.04+P.ov*.03,j,.3]]){x.push(P.x+P.nx*q,h-ue,P.z+P.nz*q);let S=Math.hypot(P.nx,oe,P.nz);M.push(P.nx/S,oe/S,P.nz/S)}}let ne=2;for(let P=0;P<_;P++){let j=(P+1)%_,q=P,ue=j,oe=fe+P*ne,S=fe+j*ne;m.push(q,oe,ue,ue,oe,S,oe,oe+1,S,S,oe+1,S+1)}let de=new je;de.setAttribute("position",new Ae(x,3)),de.setAttribute("normal",new Ae(M,3)),de.setIndex(m);{let P=de.index.array,j=de.attributes.position.array,q=Q,ue=A=>new Y(j[P[A]*3],j[P[A]*3+1],j[P[A]*3+2]),oe=ue(q),S=ue(q+1),w=ue(q+2),T=new Y().subVectors(S,oe).cross(new Y().subVectors(w,oe));if(T.x*U[0].nx+T.z*U[0].nz<0){let A=Array.from(P);for(let k=Q;k<A.length;k+=3){let B=A[k+1];A[k+1]=A[k+2],A[k+2]=B}de.setIndex(A)}}vn(de,h);let xe=de.attributes.color;for(let P=fe;P<x.length/3;P++)xe.setXYZ(P,xe.getX(P)*.7,xe.getY(P)*.7,xe.getZ(P)*.7);let R=new Float32Array(de.attributes.position.count).fill(-1);for(let P=0;P<C.length;P++)for(let j=0;j<_;j++)R[P*_+j]=-(2-C[P]);return R[O]=-2,de.setAttribute("topDist",new Me(R,1)),de}function vn(s,e){let t=s.attributes.position,o=new Float32Array(t.count*3),a=it(G.grassTop),i=it(G.grassMid),n=it(G.grassDeep),r=it(G.grassTip),l=new I;for(let h=0;h<t.count;h++){let c=t.getY(h),f=t.getX(h),u=t.getZ(h),p=e-c;if(p<.06)l.copy(a).lerp(r,Ee.clamp((Ye(f*.6,u*.6)-.35)*.9,0,.45));else{let d=Ee.clamp(p/.55,0,1);l.copy(i).lerp(n,d),l.multiplyScalar(.62+.55*Ye(f*1.3+u*.9,c*.8+3.3))}o[h*3]=l.r,o[h*3+1]=l.g,o[h*3+2]=l.b}s.setAttribute("color",new Me(o,3))}function _i(s){let e=z0(_0(s.ends&&s.cap===!1?{...s,yTop:s.yTop+.1}:s));e.clearGroups();let t={o:s,grass:null,collars:[],pads:[]},o=H0(t);if(s.cap!==!1)t.grass=dn(s,t.collars);else if(s.pad!==!1&&!s.ends){let a=A0(s),i=(s.x0+s.x1)/2,n=null;for(let r of Rs)r!==t&&r.grass&&(!n||Math.abs((r.o.x0+r.o.x1)/2-i)<Math.abs((n.o.x0+n.o.x1)/2-i))&&(n=r);n?(n.pads.push(a),o.add(n)):t.grass=a}for(let a of o){let i=dn(a.o,a.collars);if(a.pads.length){let n=Pe([i,...a.pads],!1);i.dispose(),i=n}a.grass.copy(i),i.dispose()}return{rock:e,grass:t.grass}}var Rs=[],Si=!1;function H0(s){Si||(Si=!0,queueMicrotask(()=>{Rs.length=0,Si=!1}));let e=new Set,t=(o,a)=>{let i=o.o,n=a.o;if(i.cap===!1||n.z1<i.z0||n.z0>i.z1)return!1;let r=n.yTop>i.yTop+.5&&n.yBottom<i.yTop-.01;if(r&&Math.abs(i.x1-n.x0)<.06)o.collars.push({kind:"wall",side:1,xw:i.x1,h:n.yTop-i.yTop});else if(r&&Math.abs(i.x0-n.x1)<.06)o.collars.push({kind:"wall",side:-1,xw:i.x0,h:n.yTop-i.yTop});else if(Math.abs(n.yBottom-i.yTop)<.06&&n.x0<i.x1-.1&&n.x1>i.x0+.1)o.collars.push({kind:"base",x0:Math.max(i.x0,n.x0),x1:Math.min(i.x1,n.x1),z0:n.z0,z1:n.z1});else return!1;return!0};for(let o of Rs)o.o.cap!==!1&&t(o,s)&&o.grass&&e.add(o),s.o.cap!==!1&&t(s,o);return Rs.push(s),e}function z0(s){return s.attributes.uv&&s.deleteAttribute("uv"),s}var L0=`
uniform float uTime;
vec3 windOffset(vec3 wpos, float h, float strength) {
  float gust = smoothstep(0.55, 1.0, sin(uTime * 0.7 - wpos.x * 0.18 + wpos.z * 0.05) * 0.5 + 0.5);
  float w = sin(uTime * 1.9 + wpos.x * 0.8 + wpos.z * 0.35) * 0.55 + sin(uTime * 3.7 + wpos.x * 1.9) * 0.2;
  float amt = (w + gust * 1.3) * strength * h * h;
  return vec3(amt, -abs(amt) * 0.35, amt * 0.35);
}`;function xn({color:s=16777215,wind:e=.25,vertexColors:t=!0,rim:o=.5,side:a=tt}={}){let i=new Eo({color:s,gradientMap:Io(),vertexColors:t,side:a});return i.onBeforeCompile=n=>{n.uniforms.uTime=ze.uTime,n.uniforms.uWind={value:e},n.uniforms.uSunDirView=ze.uSunDirView,n.uniforms.uRim={value:o},n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
${L0}
uniform float uWind;`).replace("#include <project_vertex>",`
vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_INSTANCING
  mvPosition = instanceMatrix * mvPosition;
#endif
{
  vec3 wp = (modelMatrix * mvPosition).xyz;
  mvPosition.xyz += windOffset(wp, max(position.y, 0.0), uWind);
}
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`),!Ke.low&&(n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
uniform vec3 uSunDirView; uniform float uRim;`).replace("#include <opaque_fragment>",`
{ vec3 nV = normalize(normal); vec3 vV = normalize(vViewPosition);
  float fres = 1.0 - clamp(abs(dot(nV, vV)), 0.0, 1.0);
  outgoingLight += diffuseColor.rgb * pow(fres, 3.0) * uRim * 0.6; }
#include <opaque_fragment>`))},i.customProgramCacheKey=()=>Ke.low?"windtoon-v2-lite":"windtoon-v2",i}function P0(s=.5,e=.09,t=.12){let o=new Ze(e,s,1,3);o.translate(0,s/2,0);let a=o.attributes.position;for(let i=0;i<a.count;i++){let r=a.getY(i)/s;a.setX(i,a.getX(i)*(1-r*.92)),a.setZ(i,a.getZ(i)+r*r*t)}return o.computeVertexNormals(),o}function D0(s=0){let e=[];for(let f=0;f<10;f++){let u=f/10*Math.PI*2+s,p=.24+(f*37+Math.round(s*11))%10/10*.26,d=P0(p,.15,.12+f%3*.06);d.rotateZ(Math.cos(u)*.45),d.rotateX(Math.sin(u)*.35),d.rotateY(u),e.push(d)}let o=Pe(e.map(f=>f.toNonIndexed()),!1),a=o.attributes.position,i=new Float32Array(a.count*3),n=new I(G.grassDeep),r=new I(G.grassMid),l=new I(G.grassTip),h=new I;for(let f=0;f<a.count;f++){let u=Ee.clamp(a.getY(f)/.55,0,1);u<.5?h.copy(n).lerp(r,u*2):h.copy(r).lerp(l,(u-.5)*2),i[f*3]=h.r,i[f*3+1]=h.g,i[f*3+2]=h.b}o.setAttribute("color",new Me(i,3)),o.deleteAttribute("uv"),o.computeVertexNormals();let c=o.attributes.normal;for(let f=0;f<c.count;f++)c.setY(f,c.getY(f)*.3+.9);return c.needsUpdate=!0,o}var G0=null;function yn(s){let e=G0??=D0(.3);e.userData.persistent=!0;let t=xn({wind:.35,rim:.4}),o=new at(e,t,s.length),a=new qe,i=new st,n=new Y,r=new dt;return s.forEach((l,h)=>{r.set(0,h*2.399%(Math.PI*2),0),i.setFromEuler(r);let c=l.s??1;n.set(c,c*(.85+h*7%5*.08),c),a.compose(new Y(l.x,l.y,l.z),i,n),o.setMatrixAt(h,a)}),o.instanceMatrix.needsUpdate=!0,o.castShadow=!1,o.receiveShadow=!0,o}function F0(){let s=[];for(let c=0;c<5;c++){let f=new ke(.09,10,6);f.scale(1,.32,.62),f.translate(.1,0,0),f.rotateY(c/5*Math.PI*2),s.push(f)}let e=new ke(.06,10,6);e.scale(1,.6,1),e.translate(0,.025,0);let t=new Oe(.014,.018,.5,5);t.translate(0,-.25,0);let o=new ke(.06,8,5);o.scale(1.6,.25,.7),o.translate(.08,-.32,0),o.rotateY(.6);let a=[...s,e,t,o].map(c=>{let f=c.index?c.toNonIndexed():c;return f.deleteAttribute("uv"),f}),i=[],n=new I(1,1,1),r=new I(G.flowerYellow),l=new I(G.grassDeep);a.forEach((c,f)=>{let u=f<5?n:f===5?r:l,p=new Float32Array(c.attributes.position.count*3);for(let d=0;d<p.length;d+=3)p[d]=u.r,p[d+1]=u.g,p[d+2]=u.b;c.setAttribute("color",new Me(p,3))});let h=Pe(a,!1);return h.translate(0,.5,0),h}var B0=null;function wn(s,e=[G.flowerMagenta,G.flowerWhite,G.flowerYellow,G.flowerViolet,G.flowerOrange]){let t=B0??=F0();t.userData.persistent=!0;let o=xn({wind:.5,rim:.6,side:yo}),a=new at(t,o,s.length),i=new qe,n=new st,r=new dt,l=new Y,h=new I;return s.forEach((c,f)=>{r.set((f*13%7-3)*.05,f*1.7,(f*5%7-3)*.06),n.setFromEuler(r);let u=(c.s??1)*(.85+f*3%5*.08);l.set(u,u*(.8+f*11%7*.07),u),i.compose(new Y(c.x,c.y,c.z),n,l),a.setMatrixAt(f,i),h.setHex(c.color??e[f%e.length]),a.setColorAt(f,h)}),o.onBeforeCompile=(c=>f=>{c(f),f.vertexShader=f.vertexShader.replace("#include <color_vertex>",`
vColor = vec4( 1.0 );
#ifdef USE_COLOR
  vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
  float isPetal = step(0.95, min(color.r, min(color.g, color.b)));
  vColor.rgb = mix(vColor.rgb, vColor.rgb * instanceColor.rgb, isPetal);
#endif`)})(o.onBeforeCompile),o.customProgramCacheKey=()=>Ke.low?"flower-v2-lite":"flower-v2",a.instanceMatrix.needsUpdate=!0,a.instanceColor.needsUpdate=!0,a.castShadow=!0,a.receiveShadow=!0,a}function bn({count:s=70,area:e={x0:-16,x1:16,y0:0,y1:8,z0:-4,z1:5}}={}){let t=new Float32Array(s*3),o=new Float32Array(s);for(let r=0;r<s;r++)t[r*3]=e.x0+Math.random()*(e.x1-e.x0),t[r*3+1]=e.y0+Math.random()*(e.y1-e.y0),t[r*3+2]=e.z0+Math.random()*(e.z1-e.z0),o[r]=Math.random()*100;let a=new je;a.setAttribute("position",new Me(t,3)),a.setAttribute("seed",new Me(o,1));let i=new He({uniforms:{uTime:ze.uTime,uColor:{value:new I(16774832)},uPx:{value:1}},vertexShader:`
      attribute float seed; uniform float uTime; uniform float uPx; varying float vA;
      void main(){
        vec3 p = position;
        p.x += sin(uTime*0.4 + seed)*0.8 + uTime*0.25; p.x = mod(p.x + 16.0, 32.0) - 16.0;
        p.y += sin(uTime*0.9 + seed*1.7)*0.4;
        vec4 mv = modelViewMatrix * vec4(p,1.0);
        gl_Position = projectionMatrix * mv;
        vA = 0.55 + 0.45*sin(uTime*3.0 + seed*5.0);
        gl_PointSize = uPx * (26.0 / -mv.z) * (0.6 + 0.4*vA);
      }`,fragmentShader:`
      uniform vec3 uColor; varying float vA;
      void main(){ vec2 d = gl_PointCoord - 0.5; float r = length(d);
        float a = smoothstep(0.5, 0.0, r); a = a*a;
        float cross = max(0.0, 1.0 - abs(d.x)*14.0) * smoothstep(0.5,0.0,abs(d.y)) + max(0.0, 1.0 - abs(d.y)*14.0) * smoothstep(0.5,0.0,abs(d.x));
        gl_FragColor = vec4(uColor * (1.2 + cross), (a + cross*0.5) * vA); }`,transparent:!0,depthWrite:!1,blending:bt}),n=new xs(a,i);return n.frustumCulled=!1,{points:n,setPixelRatio:r=>{i.uniforms.uPx.value=r}}}var W0=`
uniform float uTime;
vec3 windOffset(vec3 wpos, float h, float strength) {
  float gust = smoothstep(0.55, 1.0, sin(uTime * 0.6 - wpos.x * 0.16 + wpos.z * 0.05) * 0.5 + 0.5);
  float w = sin(uTime * 1.6 + wpos.x * 0.7 + wpos.z * 0.35) * 0.5 + sin(uTime * 3.3 + wpos.x * 1.7 + wpos.y) * 0.2;
  float amt = (w + gust * 1.1) * strength * h * h;
  return vec3(amt, -abs(amt) * 0.3, amt * 0.4);
}`;function Ci({wind:s=.2,rim:e=.5,translucency:t=.35,tint:o=!0,side:a=tt}={}){let i=new Eo({color:16777215,gradientMap:Io(),vertexColors:!0,side:a});return i.onBeforeCompile=n=>{n.uniforms.uTime=ze.uTime,n.uniforms.uWind={value:s},n.uniforms.uSunDirView=ze.uSunDirView,n.uniforms.uRim={value:e},n.uniforms.uTrans={value:t},n.uniforms.uTransCol={value:new I(G.grassTip)},n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
${W0}
uniform float uWind;`).replace("#include <project_vertex>",`
vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_INSTANCING
  mvPosition = instanceMatrix * mvPosition;
#endif
{
  vec3 wp = (modelMatrix * mvPosition).xyz;
  mvPosition.xyz += windOffset(wp, max(position.y, 0.0), uWind);
}
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`),!Ke.low&&(n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
uniform vec3 uSunDirView; uniform float uRim; uniform float uTrans; uniform vec3 uTransCol;`).replace("#include <opaque_fragment>",`
{ vec3 nV = normalize(normal); vec3 vV = normalize(vViewPosition);
  float fres = 1.0 - clamp(abs(dot(nV, vV)), 0.0, 1.0);
  outgoingLight += diffuseColor.rgb * pow(fres, 3.0) * uRim * 0.6;
  // back-lit leaves glow golden-green when the sun is behind them (subsurface fake)
  float back = clamp(dot(-vV, uSunDirView), 0.0, 1.0);
  float thru = clamp(-dot(nV, uSunDirView) , 0.0, 1.0);
  outgoingLight += uTransCol * diffuseColor.rgb * (back * 0.6 + thru * 0.4) * uTrans; }
#include <opaque_fragment>`))},i.customProgramCacheKey=()=>Ke.low?"foliage-v2-lite":"foliage-v2",i}function Tn(s,e,t){let o=s.attributes.position,a=new Float32Array(o.count*3),i=e.map(r=>new I(r)),n=new I;for(let r=0;r<o.count;r++){let l=Ee.clamp(o.getY(r)/t,0,.999)*(i.length-1),h=Math.floor(l);n.copy(i[h]).lerp(i[h+1],l-h),a[r*3]=n.r,a[r*3+1]=n.g,a[r*3+2]=n.b}s.setAttribute("color",new Me(a,3))}function So(s){let e=s.index?s.toNonIndexed():s;for(let t of Object.keys(e.attributes))t!=="position"&&t!=="normal"&&e.deleteAttribute(t);return e}function N0(s=1,e=9){let t=[],o=[];for(let i=0;i<=e;i++){let n=i/e;o.push(new Y(n*s,Math.sin(n*Math.PI*.85)*s*.42-n*n*s*.12,0))}for(let i=1;i<e;i++){let n=o[i],l=o[i+1].clone().sub(n).normalize(),c=.2*(1-i/e*.75)*s;for(let f of[-1,1]){let u=new je,p=new Y(0,0,f),d=n.clone().addScaledVector(p,c).addScaledVector(l,c*.45).add(new Y(0,-c*.25,0)),x=n.clone().addScaledVector(l,-c*.18),M=n.clone().addScaledVector(l,c*.3),m=n.clone().addScaledVector(p,c*.5).addScaledVector(l,c*.1).add(new Y(0,c*.06,0)),v=[x,m,d,x,d,M,M,d,m];u.setAttribute("position",new Ae(v.flatMap(g=>[g.x,g.y,g.z]),3)),u.computeVertexNormals(),t.push(u)}}let a=new bo(o);return t.push(So(new Vo(a,e,.018*s,4,!1))),Pe(t.map(So),!1)}function O0(s=9,e=.95){let t=[];for(let i=0;i<s;i++){let n=N0(e*(.8+i*37%10/45),9);n.rotateZ(.25+i*13%5*.06),n.rotateY(i/s*Math.PI*2+i%2*.2),t.push(n)}let o=Pe(t,!1);Tn(o,[G.leafDark,G.grassMid,G.grassTop,G.grassTip],.55);let a=o.attributes.normal;for(let i=0;i<a.count;i++)a.setY(i,a.getY(i)*.4+.8);return o}function Ai(s=5,e=1){let t=[];for(let a=0;a<s;a++){let i=e*(.75+a*7%5*.08),n=i*.55,r=8,l=[],h=[];for(let p=0;p<=r;p++){let d=p/r,x=Math.sin(Math.pow(d,.8)*Math.PI)*n*(d<.15?.7:1),M=Math.sin(d*Math.PI*.7)*i*.28-d*d*i*.2,m=d*i;for(let v of[-1,0,1])l.push(m,M+(v===0?.03*i:-.05*i*Math.abs(v)),v*x*.5)}for(let p=0;p<r;p++)for(let d=0;d<2;d++){let x=p*3+d,M=x+1,m=x+3,v=x+4;h.push(x,m,M,M,m,v)}let c=new je;c.setAttribute("position",new Ae(l,3)),c.setIndex(h),c.computeVertexNormals();let f=new Oe(.018*e,.03*e,.55*e,5);f.translate(0,.27*e,0),f.rotateZ(-.35),c.translate(0,0,0),c.rotateZ(.5+a*3%4*.1),c.translate(.16*e,.5*e,0);let u=Pe([So(c),So(f)],!1);u.rotateY(a/s*Math.PI*2+a*.4),t.push(u)}let o=Pe(t,!1);return Tn(o,[G.leafDark,G.leafTeal,G.grassMid,G.grassTop],1.2*e),o}function Sn(s,e,{yawJitter:t=!0,tintVar:o=.12}={}){let a=new qe,i=new st,n=new dt,r=new Y,l=new I;e.forEach((h,c)=>{n.set((c*13%7-3)*.03,t?c*2.399:h.ry||0,(c*5%7-3)*.04),i.setFromEuler(n);let f=h.s??1;r.set(f,f*(.9+c*11%5*.05),f),a.compose(new Y(h.x,h.y,h.z),i,r),s.setMatrixAt(c,a);let u=1-o/2+c*29%11/10*o;l.setRGB(u,u*(1+(c%3-1)*.03),u),h.dark&&l.multiplyScalar(h.dark),s.setColorAt(c,l)}),s.instanceMatrix.needsUpdate=!0,s.instanceColor&&(s.instanceColor.needsUpdate=!0)}var En=null,Mn=null;function kn(s,e={}){(En??=O0()).userData.persistent=!0;let t=new at(En,Ci({wind:.28,translucency:.4}),s.length);return Sn(t,s,e),t.castShadow=!0,t.receiveShadow=!0,t}function Rn(s,e={}){(Mn??=Ai(5,1)).userData.persistent=!0;let t=new at(Mn,Ci({wind:.16,translucency:.5,rim:.55}),s.length);return Sn(t,s,e),t.castShadow=!0,t.receiveShadow=!0,t}function _n(s){let e=[],t=new ke(.07,6,4);t.scale(1.4,.25,.8),s.forEach((u,p)=>{let d=u.len??2,x=[],M=8;for(let g=0;g<=M;g++){let b=g/M;x.push(new Y(u.x+Math.sin(b*3+p)*.12,u.y-b*d,u.z+Math.cos(b*2+p)*.06))}let m=new bo(x),v=So(new Vo(m,10,.03,4,!1));e.push(v);for(let g=1;g<9;g++){let b=g/9,y=m.getPoint(b),z=t.clone();z.rotateZ((g%2?1:-1)*.6),z.rotateY(g*1.3+p),z.translate(y.x+(g%2?.07:-.07),y.y,y.z+.03),e.push(So(z))}});let o=Pe(e,!1),a=o.attributes.position,i=new Float32Array(a.count*3),n=new I(G.leafDark),r=new I(G.grassTop),l=new I;for(let u=0;u<a.count;u++){let p=u*7%13/13;l.copy(n).lerp(r,.35+p*.5),i[u*3]=l.r,i[u*3+1]=l.g,i[u*3+2]=l.b}o.setAttribute("color",new Me(i,3));let h=Ci({wind:0,translucency:.3}),c=h.onBeforeCompile;h.onBeforeCompile=u=>{c(u),u.vertexShader=u.vertexShader.replace("mvPosition = modelViewMatrix * mvPosition;",`
  mvPosition.x += sin(uTime * 1.3 + mvPosition.x * 0.8) * 0.06 * clamp(-mvPosition.y * 0.0 + 1.0, 0.0, 1.0);
  mvPosition = modelViewMatrix * mvPosition;`)},h.customProgramCacheKey=()=>Ke.low?"vines-v2-lite":"vines-v2";let f=new Te(o,h);return f.castShadow=!0,f}function Cn(s=6,e={x0:-10,x1:10,y0:1,y1:5,z0:-2,z1:3}){let t=new Ze(.22,.18);t.translate(.11,0,0);let o=new He({uniforms:{uA:{value:new I(2078975)},uB:{value:new I(666250)}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`uniform vec3 uA; uniform vec3 uB; varying vec2 vUv;
      void main(){ vec2 p = vUv - vec2(0.0, 0.5); float r = length(p * vec2(1.0, 1.3));
        if (r > 0.62) discard; vec3 c = mix(uA, uB, smoothstep(0.25, 0.6, r)); c = mix(c, vec3(0.05), smoothstep(0.52, 0.6, r));
        gl_FragColor = vec4(c, 1.0);
        #include <colorspace_fragment>
      }`,side:tt}),a=[],i=new We;for(let r=0;r<s;r++){let l=new We,h=new Te(t,o),c=new Te(t,o);c.scale.x=-1,l.add(h,c),i.add(l),a.push({b:l,l:h,r:c,ph:r*1.7,cx:Ee.lerp(e.x0,e.x1,(r+.5)/s),cy:Ee.lerp(e.y0,e.y1,r*37%10/10),cz:Ee.lerp(e.z0,e.z1,r*53%10/10)})}function n(r){for(let l of a){let h=r*.5+l.ph;l.b.position.set(l.cx+Math.sin(h)*1.6,l.cy+Math.sin(h*2.3)*.5,l.cz+Math.cos(h*.9)*.8),l.b.rotation.y=Math.atan2(Math.cos(h)*1.6,-Math.sin(h*.9)*.8);let c=Math.sin(r*16+l.ph*3)*1.1;l.l.rotation.y=c,l.r.rotation.y=-c,l.b.rotation.x=-.4}}return{group:i,update:n}}var Hi="/assets/game/";function An(s){Hi=s.endsWith("/")?s:`${s}/`}function zi(){return Hi}function Hn(s){return`${Hi}models/${s}.glb`}function As(s,e){return s.setMeshoptDecoder&&!s.meshoptDecoder&&s.setMeshoptDecoder(an),s.loadAsync(Hn(e))}async function zn(s,e){let t=await fetch(e);if(!t.ok)throw new Error(`${t.status} ${e}`);return URL.createObjectURL(await t.blob())}var Pi=["env_canopy_wall_a","env_canopy_wall_b","env_canopy_far","env_liana_curtain","env_liana_curtain_b","env_understory_trees","env_fern_cluster_bg","env_palm_cluster","env_fg_leaves","env_fg_leaves_b","env_fg_leaves_c","env_fg_hang","env_shore_plants","env_island_mid","env_giant_trunk","env_strangler_fig","env_snag","env_temple_far","env_ruin_wall_mid","env_rocks_shore","env_cliff_falls","env_cliff_falls_lo","env_temple_ruin","env_ruin_gate","env_ruin_arch"],jo=new Map,Hs=new Map,U0=new Ms;function Ln(s,e){if(!s||s.array instanceof Float32Array)return s;let t=new Float32Array(s.count*e);for(let o=0;o<s.count;o++)t[o*e]=s.getX(o),e>1&&(t[o*e+1]=s.getY(o)),e>2&&(t[o*e+2]=s.getZ(o));return new Me(t,e)}function V0(s,e){let t=[];return e.scene.updateMatrixWorld(!0),e.scene.traverse(o=>{if(!o.isMesh)return;let a=o.geometry.clone();if(a.setAttribute("position",Ln(a.attributes.position,3)),a.attributes.normal&&a.setAttribute("normal",Ln(a.attributes.normal,3)),a.applyMatrix4(o.matrixWorld),a.attributes.normal){let i=a.attributes.normal,n=new Y;for(let r=0;r<i.count;r++)n.fromBufferAttribute(i,r).normalize(),i.setXYZ(r,n.x,n.y,n.z)}a.computeBoundingBox(),a.computeBoundingSphere(),t.push({name:o.name,geometry:a,leaves:/Leaves$/.test(o.name)})}),t}async function Pn(s=Pi){await Promise.all(s.map(t=>{if(jo.has(t))return null;if(Hs.has(t))return Hs.get(t);let o=As(U0,t).then(a=>jo.set(t,V0(t,a))).catch(a=>{console.warn(`[env] missing ${t}`,a?.message??a),jo.set(t,[])}).finally(()=>Hs.delete(t));return Hs.set(t,o),o}));let e=new Map;for(let t of s)e.set(t,jo.get(t)??[]);return e}function Yo(s){return jo.get(s)??[]}var Li=new Map;function Dn(s="high"){let e=s==="low"?"lo":"hi";if(Li.has(e))return Li.get(e);let t=`${zi()}textures/${s==="low"?"env_leaves_lo":"env_leaves"}.webp`,a=zn(`textures/${s==="low"?"env_leaves_lo":"env_leaves"}.webp`,t).then(i=>new Xa().loadAsync(i).finally(()=>URL.revokeObjectURL(i))).then(i=>(i.flipY=!1,i.colorSpace=Wa,i.anisotropy=s==="high"?4:2,i.generateMipmaps=!0,i.minFilter=Fa,i.magFilter=Wo,i.needsUpdate=!0,i)).catch(i=>(console.warn("[env] leaf atlas missing",i?.message??i),null));return Li.set(e,a),a}var zs={uBackSunView:{value:new Y(-.4,.5,-.75)},uWind:{value:1}};function Ls(s={}){let e=s.mul instanceof I?s.mul:new I().setScalar(s.mul??1);return{uGradeSat:{value:s.sat??1},uGradeMul:{value:e},uGradeLift:{value:new I(s.liftColor??G.fog).multiplyScalar(s.lift??0)},uMistColor:{value:new I(s.mistColor??G.fog)},uMist:{value:new Y(s.mist??0,s.mistY?.[0]??-3,s.mistY?.[1]??4)},uKiss:{value:new De(s.kiss??.3,s.cool??.35)},uKissCol:{value:new Y(1,.72,.32)},uCoolTint:{value:new Y(.62,.86,.92)}}}var I0={uKissCol:{value:new Y(1,.72,.32)},uCoolTint:{value:new Y(.62,.86,.92)}},j0=`
uniform float uGradeSat; uniform vec3 uGradeMul; uniform vec3 uGradeLift; uniform vec3 uMistColor; uniform vec3 uMist;
uniform vec2 uKiss; uniform vec3 uKissCol; uniform vec3 uCoolTint;
varying float vEnvY;`,Y0=`
{
  float l = dot(gl_FragColor.rgb, vec3(0.2126, 0.7152, 0.0722));
  gl_FragColor.rgb = mix(vec3(l), gl_FragColor.rgb, uGradeSat) * uGradeMul + uGradeLift;
  float m = uMist.x * (1.0 - smoothstep(uMist.y, uMist.z, vEnvY));
  gl_FragColor.rgb = mix(gl_FragColor.rgb, uMistColor, m);
}`,K0=`
uniform float uTime; uniform float uWind; uniform vec4 uSway; // amp, heightRef, flutter, y0
varying float vEnvY;
vec4 envWorld(vec3 p) {
#ifdef USE_INSTANCING
  return modelMatrix * instanceMatrix * vec4(p, 1.0);
#else
  return modelMatrix * vec4(p, 1.0);
#endif
}`;function Gn(s,e,{sway:t=null}={}){Object.assign(s.uniforms,I0,e),s.uniforms.uTime=ze.uTime,s.uniforms.uWind=zs.uWind,s.uniforms.uBackSunView=zs.uBackSunView,s.uniforms.uSway={value:new Rt(t?.amp??0,t?.h??10,t?.flutter??0,t?.y0??0)},s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
${K0}`).replace("#include <begin_vertex>",`#include <begin_vertex>
{
  vec3 wo = envWorld(vec3(0.0)).xyz;
  float h = clamp((position.y - uSway.w) / uSway.y, 0.0, 1.5);
  float ph = wo.x * 0.13 + wo.z * 0.07;
  float gust = smoothstep(0.35, 1.0, sin(uTime * 0.4 + wo.x * 0.02) * 0.5 + 0.5);
  float s = (sin(uTime * 1.05 + ph + position.x * 0.12) * 0.6 + sin(uTime * 2.1 + ph * 1.7) * 0.25) * (0.6 + gust * 0.8);
  transformed.x += s * uSway.x * h * h * uWind;
  transformed.z += cos(uTime * 0.9 + ph) * uSway.x * 0.3 * h * h * uWind;
  #ifdef ENV_LEAVES
  float fl = sin(uTime * 4.3 + dot(position, vec3(2.1, 1.3, 1.7)));
  transformed += normal * fl * uSway.z * uWind;
  #endif
}`).replace("#include <project_vertex>",`#include <project_vertex>
  vEnvY = envWorld(transformed).y;`),s.fragmentShader=s.fragmentShader.replace("#include <common>",`#include <common>
${j0}
uniform vec3 uBackSunView;`).replace("#include <color_fragment>",`
#if defined( USE_COLOR_ALPHA )
  diffuseColor.rgb *= vColor.rgb; float envExpo = vColor.a < 0.03 ? 0.3 : vColor.a;
#elif defined( USE_COLOR )
  diffuseColor.rgb *= vColor; float envExpo = 0.5;
#else
  float envExpo = 0.5;
#endif`).replace("#include <tonemapping_fragment>",`${Y0}
#include <tonemapping_fragment>`)}function Fn(s,{rim:e=.45,sheen:t=.12,sway:o=null,key:a=""}={}){let i=Ne({vertexColors:!0,rim:e,sheen:t}),n=i.onBeforeCompile;i.onBeforeCompile=(l,h)=>{n(l,h),Gn(l,s,{sway:o})};let r=i.customProgramCacheKey;return i.customProgramCacheKey=()=>`${r()}-envsolid`,i.userData.grade=s,i}function Bn(s,e={}){let t=Ne({vertexColors:!0,rim:e.rim??.6,sheen:.1,map:e.map,side:tt});t.alphaTest=e.alphaTest??.45,t.alphaToCoverage=!!globalThis.__ENV_A2C,t.defines={ENV_LEAVES:""};let o=e.trans??.35,a=t.onBeforeCompile;t.onBeforeCompile=(n,r)=>{a(n,r),Gn(n,s,{sway:e.sway}),n.uniforms.uTrans={value:o},n.uniforms.uTransColor={value:new I(G.grassTip).lerp(new I(G.sunGlow),.35)},n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
uniform float uTrans; uniform vec3 uTransColor;`).replace("#include <map_fragment>",`
float envEdge = 0.0;
float envLod = 0.0;
float envEdgeSun = 0.4;
#if defined( USE_MAP ) && defined( USE_COLOR_ALPHA )
{
  // merged solid parts (trunks, stone) carry vertex alpha 0: opaque, untextured
  float solidPart = 1.0 - step(0.03, vColor.a);
  vec4 tx = texture2D(map, vMapUv);
  vec2 ts = vec2(textureSize(map, 0));
  vec2 dx = dFdx(vMapUv * ts), dy = dFdy(vMapUv * ts);
  float lod = max(0.0, 0.5 * log2(max(dot(dx, dx), dot(dy, dy))));
  envLod = lod;
  tx.a *= 1.0 + lod * 0.28;   // keep coverage stable down the mip chain (Golus-style)
  tx = mix(tx, vec4(1.0, 0.0, 1.0, 1.0), solidPart);
  diffuseColor *= vec4(tx.rrr, tx.a);
  envEdge = tx.g;
  // which side of the silhouette is this edge on? the edge band rises toward the cut-out, so its screen gradient
  // points outward: only edges facing the (upper-left) sun get the golden rim \u2014 no omnidirectional halo (critic r4)
  vec2 eg = vec2(dFdx(tx.g), dFdy(tx.g));
  float egl = length(eg);
  vec2 sun2 = normalize(uBackSunView.xy + vec2(1e-4));
  envEdgeSun = egl > 1e-3 ? smoothstep(-0.05, 0.75, dot(eg / egl, sun2)) : 0.25;
}
#endif`).replace("#include <normal_fragment_begin>",_t.normal_fragment_begin.replace(/normal \*= faceDirection;/,"")).replace("#include <opaque_fragment>",`
{
  vec3 vV = normalize(vViewPosition);
  float toward = clamp(dot(-vV, uBackSunView), 0.0, 1.0);
  float tr = uTrans * envExpo * (0.3 + 0.7 * pow(toward, 3.0));
  outgoingLight += uTransColor * diffuseColor.rgb * tr * 2.2;
  // colour script: cool jade interiors, golden sun-kissed crowns
  outgoingLight = mix(outgoingLight, outgoingLight * uCoolTint, (1.0 - envExpo) * uKiss.y);
  outgoingLight += uKissCol * uKiss.x * envExpo * envExpo * (0.35 + diffuseColor.g);
  // golden rim on sun-side leaf silhouettes
  // (fades out down the mip chain: distant crowns must not read as outlined cut-outs)
  outgoingLight += vec3(1.0, 0.8, 0.45) * envEdge * envEdgeSun * smoothstep(0.35, 0.9, envExpo) * uKiss.x * 1.5 * (0.5 + 0.5 * toward)
    * (1.0 - smoothstep(0.8, 2.2, envLod));
}
#include <opaque_fragment>`)};let i=t.customProgramCacheKey;return t.customProgramCacheKey=()=>`${i()}-envleaf`,t.userData.grade=s,t}function On(s){let e=s>>>0||1;return()=>(e=e*1664525+1013904223>>>0)/4294967296}var Di=(s,e,t)=>s+(e-s)*t,$0={env_canopy_wall_a:{amp:.16,h:22,flutter:.03},env_canopy_wall_b:{amp:.16,h:22,flutter:.03},env_canopy_far:{amp:.1,h:25,flutter:0},env_liana_curtain:{amp:.35,h:-14,flutter:.04,y0:0},env_liana_curtain_b:{amp:.35,h:-14,flutter:.04,y0:0},env_understory_trees:{amp:.1,h:9,flutter:.03},env_fern_cluster_bg:{amp:.08,h:2.5,flutter:.03},env_palm_cluster:{amp:.25,h:11,flutter:.04},env_fg_leaves:{amp:.1,h:4,flutter:.02},env_fg_leaves_b:{amp:.1,h:4,flutter:.02},env_fg_leaves_c:{amp:.1,h:4,flutter:.02},env_fg_hang:{amp:.12,h:-5,flutter:.02,y0:0},env_shore_plants:{amp:.07,h:2.5,flutter:.02},env_island_mid:{amp:.06,h:5,flutter:.02},env_giant_trunk:{amp:.05,h:30,flutter:.02},env_strangler_fig:{amp:.05,h:30,flutter:.02},env_snag:{amp:.03,h:20,flutter:.02},env_ruin_wall_mid:{amp:.04,h:8,flutter:.02},env_cliff_falls:{amp:.05,h:26,flutter:.02},env_temple_far:{amp:0,h:20,flutter:0}},Ps={fg:{sat:.62,mul:.6,lift:.012,mist:0,kiss:.1,cool:.45},shore:{sat:.95,mul:.78,lift:0,mist:.1,mistY:[-3.4,-1.5],kiss:.25,cool:.4},near:{sat:.72,mul:.5,lift:0,mist:.12,mistY:[-3.4,-.5],kiss:.35,cool:.4},mid:{sat:.65,mul:.52,lift:.02,mist:.28,mistY:[-3.2,2.5],kiss:.35,cool:.45},back:{sat:.6,mul:.56,lift:.03,mist:.32,mistY:[-3,5],kiss:.4,cool:.4},far:{sat:.55,mul:.52,lift:.04,mist:.28,mistY:[-3,7],kiss:.35,cool:.35},landmark:{sat:.4,mul:.3,lift:0,mist:.08,mistY:[-3,4],kiss:.2,cool:.2},midlow:{sat:.9,mul:.36,lift:0,mist:0,mistY:[-3.2,-1],kiss:.4,cool:.5},landmarkMid:{sat:.35,mul:.4,lift:.015,mist:.1,mistY:[-3,3],kiss:.25,cool:.3},cliff:{sat:.62,mul:.48,lift:0,mist:.18,mistY:[-3,3],kiss:.4,cool:.45},palmNear:{sat:.5,mul:.44,lift:0,mist:.12,mistY:[-3.4,-.5],kiss:.22,cool:.45},palmMidlow:{sat:.62,mul:.34,lift:0,mist:0,mistY:[-3.2,-1],kiss:.25,cool:.5}},q0={"1-1":[{asset:"env_strangler_fig",x:97.3,z:-22.5,s:.62,ry:2.4}]},X0={env_ruin_gate:1.55,env_ruin_arch:1.6},J0={low:{far:.5,back:1,mid:.5,midlow:1,palmMidlow:.7,near:.6,palmNear:.6,shore:.4,fg:1},med:{far:.85,back:1,mid:.95,near:1,shore:1,fg:1},high:{}},Ko={env_canopy_wall_a:{to:"env_canopy_far",sx:.85,sy:.9},env_canopy_wall_b:{to:"env_canopy_far",sx:.85,sy:.95},env_cliff_falls:{to:"env_cliff_falls_lo",sx:1,sy:1,tiers:["low"]}},Z0={low:new Set(["back","mid","near","cliff"]),med:new Set(["back"]),high:new Set},Fi=class{constructor(e,{grade:t,chunk:o=0,atlas:a,tier:i,mat:n={},vault:r=null}){this.name=e,this.vault=r,this.tier=i,this.keep=J0[i]?.[e]??1,this.thin=On(e.length*977+31),this.grade=Ls(t),this.chunk=o,this.atlas=a,this.matOpts=n,this.items=new Map,this.mats=new Map}place(e,t,o,a,i={}){if(this.vault?.(t,a))return!1;if(Z0[this.tier]?.has(this.name)&&Ko[e]&&(!Ko[e].tiers||Ko[e].tiers.includes(this.tier))&&Yo(Ko[e].to).length){let h=Ko[e];i={...i,sx:(i.sx??i.s??1)*h.sx,sy:(i.sy??i.s??1)*h.sy,sz:i.sz??i.s??1},e=h.to}if(!Yo(e).length||this.keep<1&&!i.landmark&&this.thin()>this.keep)return!1;let n=i.s??1,r=new qe().compose(new Y(t,o,a),new st().setFromEuler(new dt(i.rx??0,i.ry??0,i.rz??0,"ZYX")),new Y(i.sx??n,i.sy??n,i.sz??n)),l=new I().setScalar(i.tint??1);return i.hue&&l.multiply(new I(i.hue)),this.items.has(e)||this.items.set(e,[]),this.items.get(e).push({m:r,c:l,x:t}),!0}material(e,t){let o=`${e}|${t}`;if(!this.mats.has(o)){let a=$0[e],i=this.matOpts,n=t?Bn(this.grade,{map:this.atlas,sway:a,trans:i.trans??.4,rim:i.rim??.6}):Fn(this.grade,{sway:e==="env_liana_curtain"?a:null,rim:i.solidRim??.45});this.mats.set(o,n)}return this.mats.get(o)}build(e,t){for(let[o,a]of this.items){let i=Yo(o),n=new Map;for(let r of a){let l=this.chunk?Math.floor((r.x+this.chunk/2)/this.chunk):0;n.has(l)||n.set(l,[]),n.get(l).push(r)}for(let r of i)if(!(r.leaves&&!this.atlas))for(let[,l]of n){let h=new at(r.geometry,this.material(o,r.leaves),l.length);l.forEach((u,p)=>{h.setMatrixAt(p,u.m),h.setColorAt(p,u.c)}),h.instanceMatrix.needsUpdate=!0,h.instanceColor&&(h.instanceColor.needsUpdate=!0),h.computeBoundingBox(),h.computeBoundingSphere(),h.castShadow=!1,h.receiveShadow=!1,h.name=`env:${this.name}:${o}:${r.name}`,e.add(h);let c=(r.geometry.index?r.geometry.index.count:r.geometry.attributes.position.count)/3*l.length;t.meshes++,t.instances+=l.length,t.tris+=c,t.perLayer[this.name]=(t.perLayer[this.name]??0)+c;let f=`${this.name}:${o.replace("env_","")}`;t.perAsset[f]=(t.perAsset[f]??0)+c}}}};function Q0(s){let e=s.width??s.map.w,t=Nt(s.map,1),o=t.filter(u=>u.yBottom===0).map(u=>({x0:u.x0,x1:u.x1,top:u.yTop})).sort((u,p)=>u.x0-p.x0),a=[],i=-30;for(let u of o)u.x0>i+.5&&a.push({x0:i,x1:u.x0}),i=Math.max(i,u.x1);i<e+30&&a.push({x0:i,x1:e+30});let n=u=>{for(let p of o)if(u>=p.x0&&u<=p.x1)return p.top;return null},r=new Float32Array(e);for(let u=0;u<e;u++)for(let p=s.map.h-1;p>=0;p--)if(s.map.get(u,p)!==0){r[u]=p+1;break}let l=[];for(let u=0;u<e;u++){let p=[];for(let d=0;d<s.map.h;d++)s.map.get(u,d)!==0&&s.map.get(u,d+1)===0&&p.push(d+1);l.push(p)}let h=(u,p)=>{let d=new Set;for(let x=Math.max(0,Math.floor(u-p));x<=Math.min(e-1,Math.ceil(u+p));x++)for(let M of l[x])d.add(M);return[...d]},c=(u,p=9)=>{let d=3;for(let x=Math.max(0,Math.floor(u-p));x<=Math.min(e-1,Math.ceil(u+p));x++)d=Math.max(d,r[x]);return d},f=[];for(let u of[...t,...Nt(s.map,Ge.STONE)]){let p=Math.min(n(u.x0-.5)??-9,n(u.x1+.5)??-9);(u.yTop>p+.5||u.yBottom>0)&&f.push(u.x0,u.x1)}return{W:e,rects:t,ground:o,pits:a,groundTop:n,skyline:c,floorsNear:h,edges:f}}function el(s,e){let t=16.5-s,o=Math.max(e?.aspect??1.78,1.78);return Math.tan(Ee.degToRad((e?.fov??33)/2))*t*o}function St(s,e,t,{step:o=[8,14],gap:a=.15,gapLen:i=[8,16],cluster:n=.25,clusterStep:r=[2,4]}={}){let l=[],h=e+s()*o[0];for(;h<t;){if(s()<a){h+=Di(i[0],i[1],s());continue}if(l.push(h),s()<n){h+=Di(r[0],r[1],s());continue}h+=Di(o[0],o[1],s())}return l}function Wn(s,{bw:e=1.15,bh:t=.62,wob:o=0,tag:a="ruincourse"}={}){if(s.userData.coursed)return;s.userData.coursed=!0;let i=l=>l.toFixed(3),n=s.onBeforeCompile;s.onBeforeCompile=(l,h)=>{n(l,h),l.vertexShader=l.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vRuinW;`).replace("vEnvY = envWorld(transformed).y;","vEnvY = envWorld(transformed).y; vRuinW = envWorld(transformed).xyz;"),l.fragmentShader=l.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vRuinW;`).replace("tx = mix(tx, vec4(1.0, 0.0, 1.0, 1.0), solidPart);",`tx = mix(tx, vec4(1.0, 0.0, 1.0, 1.0), solidPart);
  if (solidPart > 0.5) {
    vec3 fn = normalize(cross(dFdx(vRuinW), dFdy(vRuinW)));
    vec2 q = abs(fn.x) > 0.6 ? vRuinW.zy : (abs(fn.y) > 0.6 ? vRuinW.xz : vRuinW.xy);
    q.y += ${i(o)} * (sin(q.x * 0.31) + 0.5 * sin(q.x * 0.87 + 1.3));   // (strata: the beds undulate)
    float row = floor(q.y / ${i(t)});
    float u = q.x / (${i(e)} * (0.75 + 0.5 * fract(sin(row * 3.17) * 917.3))) + fract(sin(row * 12.9898) * 43758.5453) * 3.0;
    vec2 f = vec2(fract(u), fract(q.y / ${i(t)}));
    float bn = fract(sin((floor(u) + row * 17.0) * 78.233) * 43758.5453);
    float jd = min(min(f.x, 1.0 - f.x) * ${i(e)}, min(f.y, 1.0 - f.y) * ${i(t)});
    float jAA = fwidth(jd) + 0.01;
    float joint = 1.0 - smoothstep(0.015, 0.03 + jAA, jd);
    tx.r = (0.8 + 0.34 * bn) * (1.0 - 0.5 * joint) * (1.0 - 0.18 * smoothstep(0.5, 0.0, f.y));
  }`)};let r=s.customProgramCacheKey;s.customProgramCacheKey=()=>`${r()}-${a}`}var oo=(s,e,t)=>t+(s-t)*16.5/(16.5-e),Gi=(s,e,t)=>t+(s-t)*16.5/(16.5-e),Nn=2.9+2.2;async function Un({scene:s,level:e,camera:t,tier:o="high",waterY:a=-3.2,vault:i=null}){let n=o==="low",r=e.def?.biome==="canopy",l=new Set((e.def?.props??[]).map(R=>R.name)),h=Pi.filter(R=>(R==="env_cliff_falls"?!n:R==="env_cliff_falls_lo"?n:R==="env_ruin_gate"||R==="env_ruin_arch"?l.has(R):!0)&&(R.includes("cliff_falls")?e.def?.waterfalls?.length:!0)),[c]=await Promise.all([Dn(o),Pn(h)]),f=new We;f.name="env-layers";let u=Q0(e),p=u.W,d=(e.def?.seed??1771)*7+13,x=R=>On(d+R*1013),M={},m={circles:[],boxes:[]},v=[],g=(R,P,j=0,q={})=>M[R]=new Fi(R,{grade:Ps[P??R],chunk:j,atlas:c,tier:o,mat:q,vault:i}),b=R=>{let P=el(R,t)+6;return[-P,p+P]},y=a,z=[],E=(e.def?.waterfalls??[]).map(R=>({x:R.x,z:R.z??-55,h:R.h??24,w:R.w??4})),H=(R,P,j=6)=>E.some(q=>{let ue=16.5-q.z,oe=16.5-P;return Math.abs(R-q.x)/oe<(q.h*.45+j)/ue}),D=(e.def?.props??[]).find(R=>R.name==="temple_stepped"),_=[{x:D?Math.min(D.x-12,p-2):p*.86,z:-104,s:1.25,ry:-.1,sun:!0},{x:p*.33,z:-100,s:1.35,ry:.18,sink:-2.2,twin:!0,asset:"env_temple_ruin"}],W=e.def?.id;W==="camp"&&_.splice(1,1);let U=_.map(R=>({...R})),ae=0,ie=R=>W==="camp"&&R>8&&R<44,C=R=>ie(R)&&ae++%3!==2;W==="1-3"&&(_[0].gx=_[0].x,_[0].s*=.7,_[0].x-=50,_[0].ry=.2);for(let R of[..._,...U])R.T=21*R.s*Math.abs(R.sx??1);let O=(R,P,j)=>U.some(q=>[-8,0,8].some(ue=>{let oe=q.x+ue,S=16.5-P,w=16.5-q.z,T=(R-j/2-oe)/S,A=(R+j/2-oe)/S,k=(q.x-q.T-oe)/w,B=(q.x+q.T-oe)/w;return A>k&&T<B}));for(let R of _)v.push({x:(R.gx??R.x)+2,z:-26,w:6,landmark:!0});let F=[],J=[],Q=(R,P,j=6)=>F.every(q=>{let ue=(R+q.x)/2;return Math.abs(oo(R,P,ue)-oo(q.x,q.z,ue))>=j}),fe=(R,P,j,q)=>{let ue=u.floorsNear(R,12),oe=null,S=-1;for(let w=q;w>=q-6;w-=.25){let T=1/0;for(let A of[-8,0,8]){let k=u.groundTop(R+A)??3,B=Gi(w+j,P,k+2.9+2.2);for(let N of ue)T=Math.min(T,Math.abs(B-N))}if(T>=1.5)return w;T>S&&(S=T,oe=w)}return S>=.9?oe:null},ne=(R,P,j)=>[-4,0,4].some(q=>{let ue=u.groundTop(R+q);if(ue===null)return!1;let oe=Gi(j,P,ue+Nn);return oe>ue+.8&&oe<ue+4.2}),de=(R,P,j)=>{for(let q=Math.floor(R-14);q<=R+14;q+=1){let ue=u.groundTop(q+.5)??3;for(let oe of u.floorsNear(q+.5,.4)){if(oe<ue+2)continue;let S=oo(R,P,q+.5),w=Gi(j,P,oe+Nn);if(Math.abs(S-q-.5)<6&&w>ue&&w<oe+3)return!0}}return!1};{let R=x(1),P=g("landmark","landmark",0,{trans:.1,rim:.2,solidRim:.15});for(let w of _)P.place(w.asset??"env_temple_far",w.x,y-3.2-(w.sink??0),w.z,{s:w.s,sx:w.s*(w.sx??1),sy:w.s*(w.sy??1),ry:w.ry,landmark:!0});let j=g("farShore","back",120,{trans:.3,rim:.4,solidRim:.3}),q=x(8);for(let w of U.filter(T=>T.sun))for(let T=-w.T*1.1;T<=w.T*1.1;T+=5+q()*5){let A=-78-q()*12,k=1.6+q()*1.4;j.place("env_fern_cluster_bg",w.x+T,y-.5-q()*.4,A,{s:k,sx:k*(1.3+q()*.8)*(q()<.5?-1:1),sy:k*(.45+q()*.35),ry:(q()-.5)*.6,landmark:!0}),q()<.45&&j.place("env_rocks_shore",w.x+T+2+q()*2,y-.3,A+2,{s:1.5+q()*1.5,sy:1+q()*.8,ry:q()*6.28,landmark:!0})}let ue=g("far","far",140,{trans:.2,rim:.4}),[oe,S]=b(-112);for(let w of St(R,oe,S,{step:[30,44],gap:.12,gapLen:[10,18],cluster:.2,clusterStep:[10,14]})){let T=.95+R()*.45,A=-110-R()*16;if(O(w,A,40*T*.6)){ue.place("env_canopy_far",w,y-1.5-9*T,-106+R()*3,{sx:T,sy:T*.85,sz:T,ry:(R()-.5)*.4});continue}ue.place("env_canopy_far",w,y-1.5-R()*3,A,{sx:T*(.8+R()*.4),sy:T*(.7+R()*.6),sz:T,ry:(R()<.35?Math.PI:0)+(R()-.5)*.4,tint:.92+R()*.16})}}{let R=x(2),P=g("back","back",100,{trans:.35,rim:.55}),j=g("cliff","cliff",100,{trans:.3,rim:.5,solidRim:.35});for(let S of E){let w=S.h/26;j.place("env_cliff_falls",S.x,y-.5,S.z,{s:w,ry:(R()-.5)*.1,landmark:!0}),z.push({x:S.x,y:y-.5+S.h,z:S.z+1.6*w,w:S.w,h:S.h-.5}),m.boxes.push({x0:S.x-12*w,z0:S.z-5*w,x1:S.x+12*w,z1:S.z+4.5*w})}let[q,ue]=b(-62),oe=0;for(let S of St(R,q,ue,{step:[16,26],gap:.18,gapLen:[8,16],cluster:.15,clusterStep:[7,10]})){let w=-58-R()*14,T=.66+R()*.2,A=E.find($=>Math.abs(S-$.x)<$.h*.6);A&&(w=Math.min(w,A.z-6));let k=oe++%2?"env_canopy_wall_a":"env_canopy_wall_b";if(O(S,w,36*T)){P.place("env_fern_cluster_bg",S,y-.3,w+6,{s:1.2+R()*.4,sx:(1.2+R()*.4)*(R()<.5?-1:1),ry:(R()-.5)*.6});continue}let B=R()<.4,N=B?1.15+R()*.35:.6+R()*.35;P.place(k,S,y-.8-R()*1.6-(B?0:2.5),w,{sx:T*(.8+R()*.4),sy:T*N,sz:T,ry:(R()<.4?Math.PI:0)+(R()-.5)*.3,tint:.94+R()*.12})}}{let R=x(3),P=g("mid","mid",60,{trans:.4,rim:.6}),[j,q]=b(-30),ue=g("midlow","midlow",60,{trans:.1,rim:.55}),oe=g("islandMidlow","palmMidlow",60,{trans:.1,rim:.45}),S=g("palmMidlow","palmMidlow",60,{trans:.1,rim:.45}),w=0;for(let k of St(R,j,q,{step:[6,22],gap:.33,gapLen:[8,16],cluster:.15,clusterStep:[3,6]})){let B=-26-R()*12,N=.6+R()*1,$=R(),ee=w++%7===3?"env_strangler_fig":$<.14?"env_snag":$<.26?"env_palm_cluster":"env_giant_trunk",se=R()<.4,te={env_palm_cluster:9,env_strangler_fig:7,env_snag:4,env_giant_trunk:se?7:5}[ee]*N;if(O(k,B,te)||H(k,B,1))continue;let le=R()<.3?(R()-.5)*.28:0;if(ee==="env_giant_trunk"){let he=se?.55+R()*.2:.38+R()*.1,re=se?.8+R()*.25:.5+R()*.25;P.place(ee,k,y-.4,B,{sx:he*re,sy:he*(se?1+R()*.3:1.3+R()*.3),sz:he*re,ry:R()*6.28,rz:se?le*.4:le}),m.circles.push({x:k,z:B,r:3*he*re}),F.push({x:k+2*he,z:B})}else if(ee==="env_strangler_fig"){let he=(R()<.5?.55:.36)+R()*.12;P.place(ee,k,y-.4,B,{s:he,sy:he*(1+R()*.2),ry:(R()-.5)*.8,rz:le*.5}),m.circles.push({x:k,z:B,r:3.2*he}),F.push({x:k,z:B})}else if(ee==="env_snag"){let he=.5*N;P.place(ee,k,y-.3,B,{s:he,ry:R()*6.28,rz:le}),m.circles.push({x:k,z:B,r:1.6*he})}else{let he=.62*N,re=-16-R()*4;if(ne(k,re,y-.2+12.8*he)&&(he=Math.max(he,1),ne(k,re,y-.2+12.8*he)))continue;if(de(k,re,y-.2+12.8*he)){R();continue}let ve=(R()-.5)*1.2;if(C(k))continue;S.place(ee,k,y-.2,ie(k)?re*1.2:re,{s:he,ry:ve}),m.circles.push({x:k,z:ie(k)?re*1.2:re,r:2.2*he})}}{let k=x(7);for(let B of St(k,j,q,{step:[12,24],gap:.25,gapLen:[8,14],cluster:.1,clusterStep:[8,10]})){let N=-23-k()*7,$=.75+k()*.5;if(O(B,N,15*$)||H(B,N,2))continue;let ee={s:$,sx:$*(k()<.5?-1:1),sy:$*(.85+k()*.35),ry:(k()-.5)*.5};if(C(B))continue;P.place("env_understory_trees",B,y-.2,ie(B)?N*1.2:N,ee);let se=ie(B)?N*1.2:N;m.circles.push({x:B-3.8*$,z:se,r:2.4*$},{x:B+3.6*$,z:se,r:2*$})}}for(let k of q0[e.def?.id]??[])P.place(k.asset,k.x,y-.4,k.z,{s:k.s,ry:k.ry,landmark:!0}),m.circles.push({x:k.x,z:k.z,r:3.4*k.s}),F.push({x:k.x,z:k.z});let T=[];for(let k of St(R,j,q,{step:[15,24],gap:.3,gapLen:[8,14],cluster:.1,clusterStep:[5,7]})){let B=.8+R()*.55,N=-24-R()*12;if(n||O(k,N,12*B))continue;let $=Q(k,N)?"env_liana_curtain":"env_liana_curtain_b";$==="env_liana_curtain"&&F.push({x:k,z:N});let ee=Math.max(14.8,u.skyline(k,12)+9)-1.5+R()*5,se={sx:B*(.8+R()*.5)*(R()<.5?-1:1),sy:B*(.8+R()*.5),sz:B,ry:(R()-.5)*.7,rz:(R()-.5)*.12};r||P.place($,k,ee,N,se),T.push([k-7*B,k+7*B])}T.sort((k,B)=>k[0]-B[0]);for(let k=0;k+1<T.length;k++){let B=T[k][1],N=T[k+1][0];N-B>2.5&&!v.some($=>Math.abs($.x-(B+N)/2)<6)&&v.push({x:(B+N)/2,z:-26,w:Math.min(6,1.5+(N-B)*.4)})}let A=j+R()*10;for(;A<q;){let k=-15.5-R()*4.5;if(!H(A,k,-2)){let B=.8+R()*.5,N=y+.05+7.8*B,$=O(A,k,4*B)||ne(A+1.5*B,k,N);$||de(A+1.5*B,k,N)||de(A-1.5*B,k,N)?($||R(),ue.place("env_fern_cluster_bg",A,y-.1,k,{s:B*1.15,sx:B*1.5,ry:(R()-.5)*.5,landmark:!0})):oe.place("env_island_mid",A,y+.05,k,{s:B,sx:B*(R()<.5?-1:1),ry:(R()-.5)*.5,landmark:!0}),m.circles.push({x:A,z:k,r:4.5*B})}R()<.4&&ue.place("env_fern_cluster_bg",A+6+R()*5,y-.1,-15-R()*4.5,{s:.8+R()*.4,ry:(R()-.5)*.8}),A+=15+R()*10}for(let k of St(R,j+30,q,{step:[70,110],gap:0,cluster:0})){let B=-33-R()*4;if(n||H(k,B,0)||O(k,B,12))continue;let N=.9+R()*.2,$=fe(k,B,8*N,y-2.2);$!==null&&(P.place("env_ruin_wall_mid",k,$,B,{s:N,ry:(R()-.5)*.3}),J.push(`wall@${k.toFixed(0)},${$.toFixed(1)},${B.toFixed(0)}`),m.boxes.push({x0:k-7*N,z0:B-1*N,x1:k+7*N,z1:B+2*N}))}}{let R=x(4),P=g("near","near",50,{trans:.4,rim:.6}),j=g("palmNear","palmNear",50,{trans:.3,rim:.45}),[q,ue]=b(-13),oe=[],S=(w,T,A)=>{let k=1/0;for(let B of[-8,-4,0,4,8]){let N=w+B,$=oo(w-A,T,N),ee=oo(w+A,T,N);for(let se of u.edges)k=Math.min(k,Math.abs($-se),Math.abs(ee-se))}return k};for(let w of St(R,q+4,ue,{step:[28,44],gap:.05,cluster:0})){let T=-11.5-R()*3;if(O(w,T,5))continue;let A=R()<.3,k=A?.55+R()*.1:.58+R()*.14,B=w,N=-1;for(let ee of[0,1,-1,2,-2,3,-3,4,-4,5,-5,6,-6,7,-7]){let se=S(w+ee,T,1.8*k);if(se>=.5){B=w+ee;break}se>N&&(N=se,B=w+ee)}let $=R()*6.28;e.def?.biome!=="gorge"&&(P.place(A?"env_strangler_fig":"env_giant_trunk",B,y-.3,T,{s:k,ry:$}),m.circles.push({x:B,z:T,r:(A?3.4:3.6)*k}),oe.push(B),F.push({x:B,z:T}))}!O(-4.5,-8,6)&&e.def?.biome!=="gorge"&&(P.place("env_giant_trunk",-4.2,y-.3,-7.6,{s:.66,ry:2.2,landmark:!0}),m.circles.push({x:-4.2,z:-7.6,r:3.6*.66}),F.push({x:-4.2,z:-7.6}));for(let w of e.def?.props??[]){if(!w.name?.startsWith("env_")||!Yo(w.name).length)continue;if((w.z>-9?M.shore??P:w.z>-18?P:w.z>-45?M.mid:M.back).place(w.name,w.x,w.y,w.z,{s:w.s??1,ry:w.ry??0,landmark:!0,tint:X0[w.name]??1}),J.push(`${w.name}@${w.x}`),w.name==="env_ruin_arch"){let A=Math.cos(w.ry??0)*2.8*(w.s??1),k=Math.sin(w.ry??0)*2.8*(w.s??1);for(let B of[-1,1])m.circles.push({x:w.x+B*A,z:w.z-B*k,r:1.1*(w.s??1)})}else m.circles.push({x:w.x,z:w.z,r:3.2*(w.s??1)})}for(let w of St(R,q,ue,{step:[22,36],gap:.25,gapLen:[10,20],cluster:.2,clusterStep:[5,8]})){if(oe.some(B=>Math.abs(B-w)<6))continue;let T=.6+R()*.25,A=-10-R()*4;if(O(w,A,9*T)||ne(w,A,y-.2+12.8*T)&&(T=1.05,ne(w,A,y-.2+12.8*T)))continue;if(de(w,A,y-.2+12.8*T)){R();continue}let k=(R()-.5)*.8;C(w)||(j.place("env_palm_cluster",w,y-.2,ie(w)?A*1.2:A,{s:T,ry:k}),m.circles.push({x:w,z:ie(w)?A*1.2:A,r:2.2*T}))}for(let w of St(R,q,ue,{step:n?[30,44]:[20,30],gap:.3,gapLen:[8,14],cluster:.1,clusterStep:[6,8]})){let T=.7+R()*.35,A=!n&&Q(w,-13)?"env_liana_curtain":"env_liana_curtain_b";A==="env_liana_curtain"&&F.push({x:w,z:-13});let k=Math.max(12.6,u.skyline(w,10)+7.2)-.5+R()*3,B=-12-R()*3,N={sx:T*(.8+R()*.5)*(R()<.5?-1:1),sy:T*(.8+R()*.4),sz:T,ry:(R()-.5)*.6,rz:(R()-.5)*.1};r||P.place(A,w,k,B,N)}}{let R=x(5),P=g("shore","shore",50,{trans:.25,rim:.5}),[j,q]=b(-6),ue=oe=>u.pits.some(S=>oe>S.x0-4&&oe<S.x1+4);for(let oe of St(R,j,q,{step:[7,13],gap:.15,cluster:.35,clusterStep:[1.5,3]})){if(!ue(oe))continue;let S=.6+R()*.6,w=-4.5-R()*4;P.place("env_rocks_shore",oe,y-.2,w,{s:S,ry:R()*6.28,tint:.85+R()*.15}),m.circles.push({x:oe,z:w,r:1.7*S})}for(let[oe,S,w]of[[-1.6,-4.4,1.35],[-6.8,-5.2,1.2],[-10.5,-6.5,1.4]])P.place("env_shore_plants",oe,y+.05,S,{s:w,sx:w*(oe<-5?-1:1),ry:(R()-.5)*.6,landmark:!0}),m.circles.push({x:oe,z:S,r:2.1*w});P.place("env_rocks_shore",-3.4,y-.2,-5,{s:1.1,ry:1.3,landmark:!0});for(let oe of St(R,j,q,{step:[5,10],gap:.2,cluster:.3,clusterStep:[1.5,3]})){if(!ue(oe))continue;let S=.8+R()*.5,w=-4.2-R()*4.5;P.place("env_shore_plants",oe,y+.05,w,{s:S,sx:S*(R()<.5?-1:1),ry:(R()-.5)*1}),m.circles.push({x:oe,z:w,r:2.1*S})}}{let R=x(6),P=g("fg","fg",24,{trans:.32,rim:.5,solidRim:.15}),j=(w,T,A)=>{let k=0;for(let B of[-6,0,6]){let N=w+B,$=oo(w-3*A,T,N),ee=oo(w+3*A,T,N),se=0;for(let te of u.pits)se+=Math.max(0,Math.min(ee,te.x1)-Math.max($,te.x0));k=Math.max(k,se/(ee-$))}return k},q=-6+R()*6,ue=0;for(;q<p+12;){if(q>1&&q<p-1&&j(q,5.8,1.1)>.25){q+=1.5;continue}let w=u.groundTop(q),T=w===null?1.5:Math.min(1,w-2),A=4.8+R()*2,k=.95+R()*.3,B=["env_fg_leaves","env_fg_leaves_b","env_fg_leaves_c"][ue++%3];P.place(B,q,T,A,{s:k,sx:k*(R()<.5?-1:1),sy:k*(.9+R()*.25),ry:(R()-.5)*.9,rz:(R()-.5)*.22}),q+=R()<.25?4+R()*3:16+R()*10}let oe=e.def?.lianas||[],S=w=>oe.some(T=>Math.abs(w-(T.x+.5))<T.len+10);for(let w of St(R,8,p-8,{step:[40,70],gap:.1,cluster:0}))u.skyline(w,10)>8||S(w)||(J.push(`hang@${w.toFixed(0)}`),P.place("env_fg_hang",w,11.4,5.4+R()*1.2,{s:.62+R()*.12,sx:(.62+R()*.12)*(R()<.5?-1:1),ry:(R()-.5)*.4}))}let xe={meshes:0,instances:0,tris:0,perLayer:{},perAsset:{},placed:J,pendants:F.length};for(let R of Object.keys(M))M[R].build(f,xe);for(let R of Object.values(M))for(let[P,j]of R.mats)P.startsWith("env_ruin_wall_mid|")?Wn(j):P.startsWith("env_cliff_falls")&&Wn(j,{bw:3.4,bh:1.35,wob:.35,tag:"cliffcourse"});s.add(f),xe.tris=Math.round(xe.tris);for(let R in xe.perLayer)xe.perLayer[R]=Math.round(xe.perLayer[R]/100)/10;for(let R in xe.perAsset)xe.perAsset[R]=Math.round(xe.perAsset[R]/100)/10;return{group:f,stats:xe,layers:M,waterfalls:z,shore:m,gaps:v,landmarks:_.map(R=>({x:R.x,z:R.z,s:R.s})),dispose(){s.remove(f),f.traverse(R=>{R.isInstancedMesh&&R.dispose()});for(let R of Object.values(M))for(let P of R.mats.values())P.dispose()}}}var Re={skyZenith:3114672,skyMid:8176828,skyHorizon:13625024,skyWarm:16762478,skyWarmHi:16769960,skyCoolLo:10273986,skyCoolHi:8434367,sunCore:G.sunCore,sunGlow:16760666,cloudLit:16773586,cloudShade:9681328,fogCool:8172208,fogMid:3108724,fogWarm:16045466,mistCool:9224898,mistWarm:16769704,mistNear:2908255,mistMid:4885130,mistFar:8238256,sunLight:16768170,hemiSky:10935499,hemiGround:5337135,ray:16770982,mote:16773824,waterDeep:865065,waterMid:1792330,waterShallow:3639920,waterReflCanopy:1989180,waterReflMist:10473392,foam:15398888,waterMist:8370360},vt=(()=>{let s=Ee.degToRad(7.5),e=Ee.degToRad(-19);return new Y(Math.cos(s)*Math.sin(e),Math.sin(s),-Math.cos(s)*Math.cos(e)).normalize()})(),$o=new Y(-.5,.75,.45).normalize(),Bi=s=>new I(s),Wi=s=>`vec3(${s.r.toFixed(5)}, ${s.g.toFixed(5)}, ${s.b.toFixed(5)})`,rt=`
float eh21(vec2 p) { vec3 p3 = fract(vec3(p.xyx) * 0.1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
vec2 eh22(vec2 p) { vec3 p3 = fract(vec3(p.xyx) * vec3(0.1031, 0.1030, 0.0973)); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.xx + p3.yz) * p3.zy); }
float evn(vec2 p) { vec2 i = floor(p), f = fract(p); vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(eh21(i), eh21(i + vec2(1, 0)), u.x), mix(eh21(i + vec2(0, 1)), eh21(i + vec2(1, 1)), u.x), u.y); }
float efbm(vec2 p) { float a = 0.5, s = 0.0; mat2 r = mat2(0.8, -0.6, 0.6, 0.8);
  for (int i = 0; i < 4; i++) { s += a * evn(p); p = r * p * 2.03 + 11.7; a *= 0.5; } return s / 0.9375; }
float efbm3(vec2 p) { float a = 0.5, s = 0.0; mat2 r = mat2(0.8, -0.6, 0.6, 0.8);
  for (int i = 0; i < 3; i++) { s += a * evn(p); p = r * p * 2.03 + 11.7; a *= 0.5; } return s / 0.875; }
`;function so(s){let e=s>>>0||1;return()=>(e=e*1664525+1013904223>>>0)/4294967296}function Vn(s,e=new Y){let t=new Y;s.getWorldDirection(t);let o=Math.abs(t.z)>1e-4?-s.position.z/t.z:16;return e.copy(s.position).addScaledVector(t,o)}function Ni(s,e=4){let t=_t.shadowmap_pars_fragment,o=/float phi = interleavedGradientNoise\( gl_FragCoord\.xy \) \* PI2;\s*shadow = \([\s\S]*?\) \* 0\.2;/;if(!o.test(t)||!s.fragmentShader.includes("#include <shadowmap_pars_fragment>"))return!1;let a=Math.max(2,Math.min(5,e|0)),i=`
				float sAcc = 0.0;
				for (int j = 0; j < ${a}; j++) for (int i = 0; i < ${a}; i++) {
					vec2 o = (vec2(float(i), float(j)) - ${((a-1)/2).toFixed(1)}) * texelSize * max(shadowRadius, 1.0);
					sAcc += texture( shadowMap, vec3( shadowCoord.xy + o, shadowCoord.z ) );
				}
				shadow = sAcc * ${(1/(a*a)).toFixed(6)};`;return s.fragmentShader=s.fragmentShader.replace("#include <shadowmap_pars_fragment>",t.replace(o,i)),!0}var tl=`
{
  float l = dot(gl_FragColor.rgb, vec3(0.2126, 0.7152, 0.0722));
  gl_FragColor.rgb = mix(vec3(l), gl_FragColor.rgb, uGradeSat) * uGradeMul + uGradeLift;
}`,ol=new Set(["temple_stepped"]),In={ruin_pillar_b:1.5},sl={ruin_arch:{hideGlow:!0,sat:.32,mul:new I(.4,.46,.43)},ruin_head:{sat:.42,mul:new I(.26,.29,.25),damp:{y:-3.2,h:.9}}},il=({y:s,h:e})=>t=>{t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
varying float vPGWy;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vPGWy = (modelMatrix * vec4(transformed, 1.0)).y;`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
varying float vPGWy;`).replace("#include <colorspace_fragment>",`{
  float wet = 1.0 - smoothstep(${s.toFixed(3)} + 0.04, ${(s+e).toFixed(3)}, vPGWy);
  gl_FragColor.rgb *= mix(vec3(1.0), vec3(0.58, 0.7, 0.68), wet);
}
#include <colorspace_fragment>`)},qo=3,al=new Set(["1-4"]);function jn(s,e){if(s>=qo)return{...e.fg,mul:.42,sat:.6,lift:.01};let t=s>-9?e.shore:s>-18?e.near:s>-45?e.mid:e.back,o=s>-9?.66:s>-18?.58:s>-45?.55:.6;return{...t,mul:o,sat:Math.min(.8,t.sat??1),lift:s>-18?0:.02}}function Ui(s,e,t=null,o="kitgrade"){let a=s.clone(),i=s.onBeforeCompile,n=Ls(e);a.onBeforeCompile=(l,h)=>{i?.call(s,l,h),t?.(l),l.uniforms.uGradeSat=n.uGradeSat,l.uniforms.uGradeMul=n.uGradeMul,l.uniforms.uGradeLift=n.uGradeLift,l.fragmentShader=l.fragmentShader.replace("#include <common>",`#include <common>
uniform float uGradeSat; uniform vec3 uGradeMul; uniform vec3 uGradeLift;`).replace("#include <colorspace_fragment>",`${tl}
#include <colorspace_fragment>`)};let r=s.customProgramCacheKey?.bind(s);return a.customProgramCacheKey=()=>`${r?r():""}-${o}`,a.userData={...s.userData,envGraded:!0},a}function io(s,e,t,{zMax:o=-4,owned:a=null}={}){let i=(e?.def?.props??[]).filter(l=>(l.z??0)<=o||(l.z??0)>=qo);if(!i.length)return 0;let n=io.cache,r=0;for(let l of s.children){if(l.userData?.envPropGraded||a?.has(l))continue;let h=i.find(d=>Math.abs(l.position.x-d.x)<.001&&Math.abs(l.position.y-d.y)<.001&&Math.abs(l.position.z-d.z)<.001);if(!h)continue;if(ol.has(h.name)){l.visible=!1,l.userData.envPropGraded=!0,l.userData.envSuperseded=!0,r++;continue}let c=h.z;h.z>=qo&&al.has(e.def?.id)&&(e.spawns??[]).find(x=>x.ch==="K"&&Math.abs(x.x-h.x)<4.5&&Math.abs(x.y-h.y)<3)&&(l.position.y=h.y-1.5,l.scale.multiplyScalar(.9)),In[h.name]&&h.z>-9&&(l.position.y=h.y-In[h.name],c=-10);let f=sl[h.name],u=f?{...jn(c,t),sat:f.sat,mul:f.mul}:jn(c,t),p=(c>=qo?"fg":c>-9?"shore":c>-18?"near":c>-45?"mid":"back")+(f?`|${h.name}`:"");l.traverse(d=>{if(d.isMesh&&c<=-4.5&&c<qo&&(d.castShadow=!1),!d.isMesh||!d.material||d.material.userData?.envGraded)return;if(d.material.isMeshBasicMaterial){f?.hideGlow&&(d.visible=!1);return}let x=`${d.material.uuid}|${p}`;n.has(x)||n.set(x,Ui(d.material,u,f?.damp?il(f.damp):null,f?.damp?`kitgrade-${h.name}`:"kitgrade")),d.material=n.get(x)}),l.userData.envPropGraded=!0,r++}return r}io.cache=new Map;var nl=[{key:"foliage-v2",grade:{sat:.66,mul:.84,lift:0},rim:.28,trans:.2},{key:"windtoon-v2",grade:{sat:.66,mul:.88,lift:0},rim:.22}],rl=`
#include <normal_fragment_begin>
#ifdef DOUBLE_SIDED
  normal *= faceDirection;   // the bent normals are volume normals: the same on both sides of a leaf
#endif`;function ll(s,e=.6){if(!s||s.userData.envSoftened)return;let t=s.attributes.position,o=s.attributes.normal;if(!t||!o)return;let a=new Y,i=new Y;for(let n=0;n<t.count;n++)i.set(t.getX(n),Math.max(t.getY(n),0)*.6+.3,t.getZ(n)).normalize(),a.set(o.getX(n),o.getY(n),o.getZ(n)),a.dot(i)<0&&a.negate(),a.lerp(i,e).normalize(),o.setXYZ(n,a.x,a.y,a.z);o.needsUpdate=!0,s.userData.envSoftened=!0}var Oi=0;function cl(s){if(!Oi){let e=Ai(5,1);Oi=e.attributes.position.count,e.dispose()}return s?.attributes?.position?.count===Oi}function ao(s,{owned:e=null}={}){let t=ao.cache,o=0;for(let a of s.children){if(e?.has(a)||a.userData?.envFloraGraded)continue;let i=!1;a.traverse(n=>{if(!n.isInstancedMesh||!n.material?.customProgramCacheKey||n.material.userData?.envGraded)return;let r=n.material.customProgramCacheKey(),l=nl.find(f=>r.startsWith(f.key));if(!l)return;let h=Ke.low,c=cl(n.geometry);if(h||ll(n.geometry,c?.85:.6),c&&(n.receiveShadow=!1),!t.has(n.material)){let f=h?{...l.grade,sat:.8,mul:.94}:l.grade;t.set(n.material,Ui(n.material,f,h?null:u=>{u.uniforms.uRim&&(u.uniforms.uRim={value:l.rim}),u.uniforms.uTrans&&l.trans!=null&&(u.uniforms.uTrans={value:l.trans}),u.fragmentShader=u.fragmentShader.replace("#include <normal_fragment_begin>",rl)},h?"floragrade-lite":"floragrade"))}n.material=t.get(n.material),i=!0}),i&&(a.userData.envFloraGraded=!0,o++)}return o}ao.cache=new Map;function ko(s,e="slab"){let t=ko.cache,o=`${s.uuid}|${e}`;if(!t.has(o)){let a=e==="tablet"?{sat:.4,mul:new I(.4,.425,.38),lift:0}:{sat:.42,mul:new I(.445,.46,.41),lift:0},i=e==="tablet"?"1.0":"0.0";t.set(o,Ui(s,a,n=>{n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vSEPos; varying vec3 vSENrm;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vSEPos = position; vSENrm = objectNormal;`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vSEPos; varying vec3 vSENrm;`+rt).replace("#include <color_fragment>",`#include <color_fragment>
{
  vec3 q = vSEPos;
  vec2 u = abs(vSENrm.y) > 0.6 ? q.xz : (abs(vSENrm.x) > 0.6 ? q.zy : q.xy);   // face-aligned (no smearing)
  float fineK = max(${i}, step(0.6, abs(vSENrm.y)));                     // 0 on a slab's sides
  float n = evn(u * 2.3 + 3.1) * 0.55 + evn(u * 6.1 + 7.7) * 0.3 + mix(0.5, evn(u * 19.0), fineK) * 0.15;
  diffuseColor.rgb *= 0.66 + 0.6 * n;
  diffuseColor.rgb *= mix(1.0, 0.72, smoothstep(0.55, 0.75, evn(u * 0.9 + 5.0)));   // large damp stains
  float sp = smoothstep(0.8, 0.92, evn(u * 27.0 + 1.3)) * fineK;
  diffuseColor.rgb *= 1.0 - sp * 0.3;                                         // pitting
  float li = smoothstep(0.72, 0.8, evn(u * 3.7 + 11.0)) * step(0.0, vSENrm.y + 0.3);
  diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.62, 0.64, 0.5), li * 0.18); // lichen crusts
  diffuseColor.rgb *= mix(vec3(1.0), vec3(0.8, 0.86, 0.88), smoothstep(0.1, -0.7, vSENrm.y));   // under-sides: cool, dark
}`)},e==="tablet"?"stonetablet":"stonegrade")),t.get(o).userData.stoneVariant=e}return t.get(o)}ko.cache=new Map;function Yn(){for(let s of io.cache.values())s.dispose();io.cache.clear();for(let s of ao.cache.values())s.dispose();ao.cache.clear();for(let s of ko.cache.values())s.dispose();ko.cache.clear()}function Ds(s){let e=new Set,t=new Set;s.traverse(o=>{o.geometry&&!o.geometry.userData?.persistent&&e.add(o.geometry);let a=Array.isArray(o.material)?o.material:o.material?[o.material]:[];for(let i of a){for(let n in i){let r=i[n];r&&r.isTexture&&!r.userData?.persistent&&t.add(r)}if(i.uniforms)for(let n in i.uniforms){let r=i.uniforms[n]?.value;r&&r.isTexture&&!r.userData?.persistent&&t.add(r)}}o.isInstancedMesh&&o.dispose?.(),o.isSkinnedMesh&&o.skeleton?.boneTexture&&o.skeleton.dispose(),o.isLight&&o.shadow?.map&&(o.shadow.map.dispose(),o.shadow.map=null)});for(let o of e)o.dispose();for(let o of t)o.dispose();return{geometries:e.size,textures:t.size}}var Bs={};y0(Bs,{ASSET_NAMES:()=>Fs,assetBounds:()=>Yi,cloneAsset:()=>Zo,hasAsset:()=>no,loadAssets:()=>ji});var Fs=["ruin_pillar_a","ruin_pillar_b","ruin_arch","ruin_head","temple_stepped","jungle_tree_giant","palm_tree","fern","monstera","heliconia","bush_jungle","stone_block","relic_block","rock_mossy_a","rock_mossy_b","crate","rope_bridge_segment","vine_hang"],hl={palm_tree:{h:7,amp:.22,flutter:.035},fern:{h:.7,amp:.05,flutter:.018},monstera:{h:1.5,amp:.07,flutter:.02},heliconia:{h:1.8,amp:.09,flutter:.02},bush_jungle:{h:1.3,amp:.045,flutter:.018},vine_hang:{h:3,amp:.22,flutter:.03,dir:-1},jungle_tree_giant:{h:18,amp:.35,flutter:.06,only:["Canopy"]}},$n=new Set(["palm_tree","fern","monstera","heliconia","bush_jungle","vine_hang"]),Jo=new Map,Ii=new WeakMap,Gs=new Map,Vi=null,Xo=null,ul=`
uniform float uTime; uniform float uSwayAmp; uniform float uSwayH; uniform float uSwayDir; uniform float uFlutter;
vec3 kitSway(vec3 p) {
#ifdef USE_INSTANCING
  vec3 wo = (modelMatrix * instanceMatrix * vec4(0.0, 0.0, 0.0, 1.0)).xyz;   // world map: a phase per instance
#else
  vec3 wo = (modelMatrix * vec4(0.0, 0.0, 0.0, 1.0)).xyz;
#endif
  float h = clamp(uSwayDir * p.y / uSwayH, 0.0, 1.6);
  float hh = h * h;
  float ph = wo.x * 0.37 + wo.z * 0.21;
  float gust = smoothstep(0.45, 1.0, sin(uTime * 0.55 + ph * 0.5) * 0.5 + 0.5);
  float s = sin(uTime * 1.5 + ph) * 0.55 + sin(uTime * 2.7 + ph * 1.7 + p.y * 0.35) * 0.22 + gust * 0.7;
  vec3 o = vec3(s * uSwayAmp * hh, 0.0, cos(uTime * 1.25 + ph * 1.3) * uSwayAmp * 0.35 * hh);
  float fl = sin(uTime * 5.1 + dot(p, vec3(3.1, 1.7, 2.3))) * uFlutter * min(h * 2.0, 1.0);
  o += vec3(fl * 0.5, fl, fl * 0.3);
  return o;
}`;function Kn(s,e){s.uniforms.uTime=ze.uTime,s.uniforms.uSwayAmp={value:e.amp},s.uniforms.uSwayH={value:e.h},s.uniforms.uSwayDir={value:e.dir??1},s.uniforms.uFlutter={value:e.flutter??.02},s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
${ul}`).replace("#include <begin_vertex>",`#include <begin_vertex>
transformed += kitSway(position);`)}function fl(){return Vi||(Vi=Ne({vertexColors:!0,rim:.5,sheen:.16})),Vi}function pl(){return Xo||(Xo=new mt({color:new I(G.glyphGlow).multiplyScalar(1.15)}),Xo.toneMapped=!1,Xo.userData.isGlyphGlow=!0),Xo}function dl(s,e){let t=$n.has(s)?tt:yo,o=Ne({vertexColors:!0,rim:.45,sheen:.2,side:t}),a=o.onBeforeCompile;o.onBeforeCompile=(r,l)=>{a(r,l),Kn(r,e)};let i=o.customProgramCacheKey;o.customProgramCacheKey=()=>`${i()}-sway`;let n=new ws({depthPacking:ms,side:t});return n.onBeforeCompile=r=>Kn(r,e),n.customProgramCacheKey=()=>"kitdepth-sway",{mat:o,depth:n}}function ml(s){let e=s.geometry;for(let t of["position","normal"]){let o=e.attributes[t];if(!o||o.array instanceof Float32Array)continue;let a=new Float32Array(o.count*3);for(let i=0;i<o.count;i++)a[i*3]=o.getX(i),a[i*3+1]=o.getY(i),a[i*3+2]=o.getZ(i);e.setAttribute(t,new Me(a,3))}s.updateMatrix(),s.matrix.equals(new qe)||(e.applyMatrix4(s.matrix),s.position.set(0,0,0),s.quaternion.identity(),s.scale.set(1,1,1),s.updateMatrix()),e.computeBoundingBox(),e.computeBoundingSphere()}function gl(s,e){let t=e.getObjectByName(s)||e;t.name=s;let o=hl[s],a=o?dl(s,o):null,i=$n.has(s)&&!o?Ne({vertexColors:!0,rim:.5,side:tt}):null;return t.traverse(n=>{n.isMesh&&(ml(n),n.geometry.userData.persistent=!0)}),t.traverse(n=>{if(!n.isMesh)return;let r=/_Glow$/.test(n.name)||/_Glow$/.test(n.parent?.name??"");if(n.geometry.attributes.color===void 0&&!r&&console.warn(`[assets] ${s}/${n.name} has no COLOR_0`),r){n.material=pl(),n.castShadow=!1,n.receiveShadow=!1,n.userData.glow=!0;return}let l=!!o;if(o?.only){l=!1;for(let h=n;h&&h!==t.parent;h=h.parent)o.only.includes(h.name)&&(l=!0)}l?(n.material=a.mat,Ii.set(a.mat,a.depth),n.customDepthMaterial=a.depth):n.material=i||fl(),n.castShadow=!0,n.receiveShadow=!0}),t.position.set(0,0,0),t.updateMatrixWorld(!0),t}var vl=new Ms;async function ji(s=Fs){await Promise.all(s.map(e=>{if(Jo.has(e))return null;if(Gs.has(e))return Gs.get(e);let t=As(vl,e).then(o=>{Jo.set(e,gl(e,o.scene)),Gs.delete(e)});return Gs.set(e,t),t}))}function no(s){return Jo.has(s)}function Zo(s){let e=Jo.get(s);if(!e)throw new Error(`[assets] "${s}" not loaded \u2014 call loadAssets() first`);let t=e.clone(!0);return t.traverse(o=>{o.isMesh&&Ii.has(o.material)&&(o.customDepthMaterial=Ii.get(o.material))}),t}function Yi(s){let e=Jo.get(s);return e?new Va().setFromObject(e):null}var xl=new qe,yl=new st,wl=new dt,bl=new Y,El=new Y,Lt=new I,Xe=(s,e)=>{let t=Math.sin(s*127.1+e*311.7)*43758.5453;return t-Math.floor(t)};function we(s,e,{p:t=[0,0,0],r:o=[0,0,0],s:a=[1,1,1],k:i=1,stone:n=0}={}){let r=s.index?s.toNonIndexed():s;r!==s&&s.dispose();for(let f of Object.keys(r.attributes))f!=="position"&&f!=="normal"&&r.deleteAttribute(f);r.applyMatrix4(xl.compose(bl.set(...t),yl.setFromEuler(wl.set(...o)),El.set(...a))),r.attributes.normal||r.computeVertexNormals();let l=r.attributes.position.count,h=new Float32Array(l*3),c=new Float32Array(l);Lt.set(e).multiplyScalar(i);for(let f=0;f<l;f++)h[f*3]=Lt.r,h[f*3+1]=Lt.g,h[f*3+2]=Lt.b,c[f]=n;return r.setAttribute("color",new Me(h,3)),r.setAttribute("aStone",new Me(c,1)),r}function er(s,e=.016,t=1971212){let o=s.attributes.position,a=s.attributes.normal,i=o.count,n=d=>`${Math.round(o.getX(d)*500)},${Math.round(o.getY(d)*500)},${Math.round(o.getZ(d)*500)}`,r=new Map;for(let d=0;d<i;d++){let x=n(d),M=r.get(x);M||r.set(x,M=new Y),M.x+=a.getX(d),M.y+=a.getY(d),M.z+=a.getZ(d)}for(let d of r.values())d.normalize();let l=new Float32Array(i*3),h=new Float32Array(i*3),c=new Float32Array(i*3),f=new Float32Array(i).fill(-1);Lt.set(t);for(let d=0;d<i;d+=3)for(let x=0;x<3;x++){let M=d+x,m=d+(x===0?0:3-x),v=r.get(n(M));l[m*3]=o.getX(M)+v.x*e,l[m*3+1]=o.getY(M)+v.y*e,l[m*3+2]=o.getZ(M)+v.z*e,h[m*3]=-v.x,h[m*3+1]=-v.y,h[m*3+2]=-v.z,c[m*3]=Lt.r,c[m*3+1]=Lt.g,c[m*3+2]=Lt.b}let u=new je;u.setAttribute("position",new Me(l,3)),u.setAttribute("normal",new Me(h,3)),u.setAttribute("color",new Me(c,3)),u.setAttribute("aStone",new Me(f,1));let p=Pe([s,u],!1);return u.dispose(),s.dispose(),p}var Ki=null;function _o(){if(Ki)return Ki;let s=Ne({vertexColors:!0,rim:.35,spec:.35,softSpec:!0,sheen:.1}),e=s.onBeforeCompile;return s.onBeforeCompile=(t,o)=>{e(t,o),t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
attribute float aStone; varying float vKSt; varying vec3 vKP; varying vec3 vKN;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vKSt = aStone; vKP = position; vKN = objectNormal;`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
varying float vKSt; varying vec3 vKP; varying vec3 vKN;`+rt).replace("#include <color_fragment>",`#include <color_fragment>
if (vKSt > 0.5 && vKSt < 1.5) {
  vec3 q = vKP;
  vec2 u = abs(vKN.y) > 0.6 ? q.xz : (abs(vKN.x) > 0.6 ? q.zy : q.xy);
  float n = evn(u * 4.3 + 3.1) * 0.55 + evn(u * 11.0 + 7.7) * 0.3 + evn(u * 29.0) * 0.15;
  vec3 c = diffuseColor.rgb * (0.72 + 0.5 * n);
  c *= mix(1.0, 0.82, smoothstep(0.5, 0.85, evn(u * 1.3 + vec2(5.0, q.y * 0.6))));
  c *= 1.0 - smoothstep(0.8, 0.92, evn(u * 41.0 + 1.3)) * 0.3;
  float li = smoothstep(0.72, 0.8, evn(u * 6.5 + 11.0)) * step(-0.3, vKN.y);
  c = mix(c, vec3(0.6, 0.62, 0.5), li * 0.18);
  c = mix(c, c * vec3(0.8, 0.86, 0.7), smoothstep(0.5, 0.75, evn(vec2(u.x * 9.0, q.y * 1.3))) * 0.4);
  c *= mix(0.72, 1.0, smoothstep(0.1, 1.2, q.y));
  c *= mix(vec3(1.0), vec3(0.78, 0.84, 0.86), smoothstep(0.1, -0.7, vKN.y));
  diffuseColor.rgb = c;
}
if (vKSt < -0.5) diffuseColor.rgb = vec3(0.012, 0.008, 0.005);`),t.fragmentShader.includes("uSpec * uGloss")&&(t.fragmentShader=t.fragmentShader.replace("* uSpec * uGloss;","* uSpec * uGloss * step(1.5, vKSt);").replace("outgoingLight += uRimColor","if (vKSt > -0.5) outgoingLight += uRimColor").replace("outgoingLight += uSheenColor","if (vKSt > -0.5) outgoingLight += uSheenColor")),t.fragmentShader=t.fragmentShader.replace("#include <opaque_fragment>",`if (vKSt < -0.5) outgoingLight = vec3(0.012, 0.008, 0.005);
#include <opaque_fragment>`)},s.customProgramCacheKey=()=>`kitlook-v1${Ke.low?"-lite":""}`,Ki=s}var Ut={plank:5913378,plank2:5124637,stringer:3811094,post:4861984,rope:8016432,ropeDk:6044964},qn=24;function ta(s,e,t){let o=new bo(s);return we(new Vo(o,Math.max(2,s.length*2),e,5,!1),t)}function Ml(s,e,t){let o=new bo(s),a=Math.max(2,s.length*2),i=5,n=o.computeFrenetFrames(a,!1),r=new Y,l=[],h=[];for(let f=0;f<=a;f++){let u=f/a,p=e(u);o.getPointAt(u,r);let d=[];for(let x=0;x<i;x++){let M=x/i*Math.PI*2,m=Math.cos(M),v=Math.sin(M),g=n.normals[f],b=n.binormals[f];d.push([r.x+p*(m*g.x+v*b.x),r.y+p*(m*g.y+v*b.y),r.z+p*(m*g.z+v*b.z)])}h.push(d)}for(let f=0;f<a;f++)for(let u=0;u<i;u++){let p=h[f][u],d=h[f][(u+1)%i],x=h[f+1][(u+1)%i],M=h[f+1][u];l.push(...p,...x,...M,...p,...d,...x)}let c=new je;return c.setAttribute("position",new Ae(l,3)),c.computeVertexNormals(),we(c,t)}function Tl(s,e,t,o,a,i=1){let n=[],l=Math.cos(o),h=Math.sin(o),c=(f,u,p)=>[t[0]+l*f-h*u,t[1]+h*f+l*u,t[2]+p];for(let f of[1,-1]){let u=[];for(let x=0;x<6;x++){let M=x/6,m=(x+1)/6,v=E=>e*.5*Math.sin(Math.PI*Math.min(1,E*1.08)**.85)*(1-.25*E),g=c(s*M,0,.025),b=c(s*m,0,.025),y=c(s*M,f*v(M),0),z=c(s*m,f*v(m),0);f>0?u.push(...g,...b,...z,...g,...z,...y):u.push(...g,...z,...b,...g,...y,...z)}let p=new je;p.setAttribute("position",new Ae(u,3)),p.computeVertexNormals();let d=f*(a>0?1:-1)>0;n.push(we(p,d?5213998:3104546,{k:i}))}return n}function Sl(s,e,t,o){let a=[],i=s,n=e+1,r=t+1,l=n-i;for(let p of[-.42,.42]){let d=[];for(let x=0;x<=Math.max(2,l);x++){let M=x/Math.max(2,l);d.push(new Y(i+M*l,r-.12-.05*Math.sin(Math.PI*M)*Math.min(1,l/4),p))}a.push(ta(d,.055,Ut.stringer))}for(let p=0;p<l*3;p++){let d=Xe(o+p,3.1),x=Xe(o+p,7.7),M=Xe(o+p,1.3),m=i+(p+.5)/3,v=.05*Math.sin(Math.PI*(m-i)/l)*Math.min(1,l/4),g=1.12+M*.14;a.push(we(new Ie(.28,.07,g),x<.3?Ut.plank2:Ut.plank,{p:[m+(d-.5)*.03,r-.04-v-x*.015,(M-.5)*.08],r:[(d-.5)*.03,(x-.5)*.1,(M-.5)*.04],k:.85+d*.3}))}let h=[i+.12];for(let p=i+3;p<n-1.5;p+=3)h.push(p);h.push(n-.12);let c=r+.92,f=r+.42;for(let p of h)a.push(we(new Oe(.055,.07,c-r+.35,7),Ut.post,{p:[p,(c+r-.35)/2,-.56],r:[0,0,(Xe(p,2)-.5)*.06]})),a.push(we(new Oe(.05,.065,f-r+.3,7),Ut.post,{p:[p,(f+r-.3)/2,.56],r:[0,0,(Xe(p,5)-.5)*.06]})),a.push(we(new Ht(.075,.026,4,8),Ut.ropeDk,{p:[p,c-.08,-.56],r:[Math.PI/2,0,0]})),a.push(we(new Ht(.07,.024,4,8),Ut.ropeDk,{p:[p,f-.06,.56],r:[Math.PI/2,0,0]}));let u=(p,d,x,M)=>{for(let m=0;m+1<h.length;m++){let v=h[m],g=h[m+1],b=g-v,y=x*Math.min(1.4,b/3),z=[];for(let E=0;E<=6;E++){let H=E/6;z.push(new Y(v+H*b,d-.1-y*4*H*(1-H),p))}a.push(ta(z,M,Ut.rope));for(let E=Math.ceil(v+.6);E<g-.4;E+=1){let H=(E-v)/b,D=d-.1-y*4*H*(1-H);a.push(we(new Oe(.014,.014,D-r+.02,3),Ut.ropeDk,{p:[E,(D+r-.02)/2,p]}))}}};return u(-.56,c,.2,.034),u(.56,f,.1,.03),a}function kl(){if(!no("rope_bridge_segment"))return;Zo("rope_bridge_segment").traverse(e=>{e.isMesh&&!e.geometry.attributes.aKitBridge&&e.geometry.setAttribute("aKitBridge",new Me(new Float32Array(e.geometry.attributes.position.count),1))})}var Rl={"1-1":[[77,80,9,11,3.7]]};function _l(s){let e=s.map,t=[];for(let i=0;i<e.h;i++){let n=0;for(;n<e.w;){if(!e.isOneWay(n,i)){n++;continue}let r=n;for(;n<e.w&&e.isOneWay(n,i);)n++;t.push({x0:r,x1:n-1,ty:i})}}let o=new Map;for(let i of t){let n=Math.floor((i.x0+i.x1+1)/2/qn),r=o.get(n);r||o.set(n,r=[]),r.push(...Sl(i.x0,i.x1,i.ty,i.x0*7.3+i.ty))}for(let[i,n,r,l,h]of Rl[s.def?.id]??[]){let c=Math.floor((i+n)/2/qn),f=o.get(c);if(!f)continue;[[i-.2,r-1.6,.6,1.56],[i+.35,r-.8,.33,1.62]].forEach(([p,d,x,M],m)=>{let v=l+7,g=x*Math.acosh(1+(v-d)/x),b=[],y=40;for(let z=0;z<=y;z++){let E=z/y,H=E<.5?-1:1,D=Math.abs(2*E-1)**1.6,L=H*g*D,_=d+x*(Math.cosh(L/x)-1),W=Math.max(0,_-l+1);b.push(new Y(p+L+.18*Math.sin(_*.9+m*2)*Math.min(1,W/3),_,M+.1*(1-D)-Math.min(1.2,W*.15)))}f.push(Ml(b,z=>.035+.015*Math.abs(2*z-1),m?4866344:4143652));for(let z=3;z<y-2;z++){let E=b[z];if(E.y>l-.2||Xe(h+z,m)<.3)continue;let H=z%2?1:-1,D=.36*(.7+.5*Xe(z,h+m)),L=(Xe(z*1.7,m+3)-.5)*1.22,_=H>0?-.55+L:Math.PI+.55+L,W=Xe(z*3,m)<.35?.82:1;f.push(...Tl(D,D*.34,[E.x+H*.03,E.y-.02,E.z+.04],_,H,W))}});{let p=[],d=i+2.1;for(let x=0;x<=14;x++){let M=x/14,m=r+.1-1.1*Math.min(1,M*1.3),v=Math.max(0,M-.7)/.3;p.push(new Y(d+.05*Math.sin(M*5)+.16*Math.sin(v*5.5),m+.16*(1-Math.cos(v*5.5)),1.5))}f.push(ta(p,.035,3813408))}}let a=new We;a.name="env-rope-bridges";for(let i of o.values()){let n=er(Pe(i,!1),.014);for(let l of i)l.dispose();n.computeBoundingSphere();let r=new Te(n,_o());r.castShadow=!0,r.receiveShadow=!0,r.matrixAutoUpdate=!1,r.name="env-rope-bridge",a.add(r)}return{group:a,spans:t.length}}var Ws=null;function Cl(){if(Ws)return Ws;let s=a=>{let i=new Wt;return[[0,.36],[.3,.02],[.11,.02],[.11,-.34],[-.11,-.34],[-.11,.02],[-.3,.02]].forEach(([r,l],h)=>{let c=r*a,f=(l-.01)*a+.01;h?i.lineTo(c,f):i.moveTo(c,f)}),i.closePath(),i},e=we(new $t(s(1.2)),65280,{p:[.01,-.035,-.008]}),t=we(new $t(s(1.16)),0,{p:[0,0,-.004]}),o=we(new ys(s(.92),{depth:.02,bevelEnabled:!0,bevelThickness:.012,bevelSize:.012,bevelSegments:1}),16777215,{p:[0,0,-.02]});return Ws=Pe([e,t,o],!1),e.dispose(),t.dispose(),o.dispose(),Ws}function Al(s){let e=new mt({vertexColors:!0});return e.color=s,e.onBeforeCompile=t=>{t.fragmentShader=t.fragmentShader.replace("#include <color_fragment>",`
  // jade inlay at 0.35-0.6 of the old neon (emissive pulse only), set in a dark carved groove
  // (early-b3) a deep jade inlay (#2d6b5e) with its pulse capped at 0.25 of the entity's glow; a pale chisel lip
  diffuseColor.rgb = vColor.r > 0.5 ? vec3(0.026, 0.147, 0.11) + diffuse * 0.1
    : vColor.g > 0.5 ? vec3(0.34, 0.33, 0.28) : vec3(0.02, 0.018, 0.014);`)},e.customProgramCacheKey=()=>"kit-inlay-v3",e}var $i=new Map;function Hl(s){if($i.has(s.uuid))return $i.get(s.uuid);let e=s.index?s.toNonIndexed():s.clone();e.attributes.normal||e.computeVertexNormals(),e.computeBoundingBox();let t=e.boundingBox,o=(t.min.x+t.max.x)/2,a=(t.min.y+t.max.y)/2,i=(t.min.z+t.max.z)/2,n=(t.max.x-t.min.x)/2,r=(t.max.y-t.min.y)/2,l=(t.max.z-t.min.z)/2,h=e.attributes.position,c=e.attributes.color,f=h.count,u=new Float32Array(f*3),p=new Float32Array(f),d=new I(6964518),x=new I(4861722),M=new I(11836016),m=new I(9205078),v=new I(14065980);for(let g=0;g<f;g++){let b=(h.getX(g)-o)/n,y=(h.getY(g)-a)/r,z=(h.getZ(g)-i)/l,E=c?c.getX(g):.5,H=c?c.getY(g):.5,D=[Math.abs(b)>.82,Math.abs(y)>.82,Math.abs(z)>.82].filter(Boolean).length,L,_=1;D>=3?(L=v,_=2):E>.2&&E>H*1.6?L=Xe(b*3+z,y*3)<.5?d:x:L=Lt.copy(M).lerp(m,Xe(Math.round(b*4)+Math.round(z*4)*7,Math.round(y*4))).clone(),u[g*3]=L.r,u[g*3+1]=L.g,u[g*3+2]=L.b,p[g]=_}for(let g of Object.keys(e.attributes))g!=="position"&&g!=="normal"&&e.deleteAttribute(g);return e.setAttribute("color",new Me(u,3)),e.setAttribute("aStone",new Me(p,1)),e.computeBoundingSphere(),e.userData.persistent=!0,$i.set(s.uuid,e),e}var zl=6.15,Xn=5.05;function pt(s,e,t,o,a,i=2){let n=new Ts(s,e,t,i,o),r=n.attributes.position,l=new Y,h=[];for(let c=0;c<3;c++)h.push({c:new Y((Xe(a,c)<.5?-1:1)*s/2,(Xe(a+1,c)<.65?1:-1)*e/2,(Xe(a+2,c)<.7?1:-1)*t/2),r:.08+.09*Xe(a+3,c)});for(let c=0;c<r.count;c++){l.fromBufferAttribute(r,c);for(let f of h){let u=l.distanceTo(f.c);u<f.r&&l.multiplyScalar(1-(f.r-u)*.6/Math.max(.2,l.length()))}l.x+=(Xe(l.y*7+a,l.z*5)-.5)*.016,l.z+=(Xe(l.y*5+a,l.x*7)-.5)*.016,r.setXYZ(c,l.x,l.y,l.z)}return n.computeVertexNormals(),n}function Jn(s,e,t,o){let a=new Oe(s,e,t,10,1),i=a.attributes.position;for(let n=0;n<i.count;n++){let r=i.getX(n),l=i.getZ(n),h=i.getY(n),c=Math.atan2(l,r),f=1+(Xe(Math.round(c*10)+o,h>0?1:2)-.5)*.08;i.setXYZ(n,r*f,h+(Xe(Math.round(c*10),o)-.5)*.02,l*f)}return a.computeVertexNormals(),a}var Ll={base:{stone:[10196096,9407096,10788231],plinth:[7172198,8092784,8750198],moss:3888432,mossLit:5663288,groove:2760213,gold:13935166,band:1,wood:4863011},wet:{stone:[8288362,7630690,8748912],plinth:[5592138,6249810,6775898],moss:2374956,mossLit:3428922,groove:1316114,gold:12095807,band:1,wood:3352348},gilded:{stone:[11573876,10784620,12100218],plinth:[8747620,9405548,9931634],moss:4872750,mossLit:6976568,groove:3810322,gold:15250506,band:2,wood:5913890}},qi=new Map;function Pl(s){if(qi.has(s))return qi.get(s);let e=Ll[s],t=(c,f,u={})=>we(c,f,{...u,stone:1}),o=[t(pt(1.95,.42,1.55,.06,11),e.plinth[0],{p:[.02,.21,0],r:[0,.04,0]}),t(pt(1.46,.42,1.22,.06,12),e.plinth[1],{p:[-.01,.62,.01],r:[0,-.05,.01]}),t(pt(1.02,.3,.9,.05,13),e.plinth[2],{p:[.01,.97,0],r:[0,.07,-.01]}),we(new ke(.2,7,5),e.mossLit,{p:[-.62,.44,.5],s:[1.6,.4,1]}),we(new ke(.15,7,5),e.moss,{p:[.55,.43,.56],s:[1.8,.36,.8]}),we(new ke(.14,7,5),e.moss,{p:[.7,.44,-.4],s:[1.3,.4,1.4]}),we(new ke(.12,6,5),e.mossLit,{p:[-.42,.85,.4],s:[1.5,.4,1]}),we(new ke(.1,6,4),e.moss,{p:[.35,1.13,.3],s:[1.4,.38,1]}),we(new ke(.1,6,5),e.moss,{p:[-.72,.3,.62],s:[.7,1.8,.25]})],a=zl-.62,i=1.12,n=a-i,r=6,l=n/r;for(let c=0;c<r;c++){let f=.31+(Xe(c,4)-.5)*.03;if(o.push(t(Jn(f,f+.012,l-.05,20+c),e.stone[c%3],{p:[0,i+l/2,0],r:[0,Xe(c,9)*3,0],k:.94+Xe(c,6)*.12})),o.push(we(new Oe(f-.035,f-.035,.07,10),e.groove,{p:[0,i+l-.01,0]})),c===1||c===3||c===5){let u=i+l*.5;o.push(we(new Oe(f+.006,f+.006,.05,10),e.groove,{p:[0,u+.13,0]})),o.push(we(new Oe(f+.006,f+.006,.05,10),e.groove,{p:[0,u-.13,0]}));for(let p=0;p<7;p++){let d=-Math.PI/2+(p-3)*.42;o.push(we(new Ie(.05,.13,.03),e.groove,{p:[Math.sin(d)*(f+.004),u,Math.cos(d)*(f+.004)],r:[0,d,p%2?.5:-.5]}))}}e.band===2&&c%2===0&&o.push(we(new Oe(f+.012,f+.012,.045,12),e.gold,{p:[0,i+l-.04,0],stone:2})),i+=l}o.push(we(new Oe(.328,.328,.06,14),e.gold,{p:[0,a-.42,0],stone:2})),o.push(t(Jn(.42,.32,.26,40),e.stone[0],{p:[0,a+.08,0]})),o.push(we(new Oe(.4,.39,.06,14),e.gold,{p:[0,a+.23,0],stone:2})),o.push(we(new Oe(.045,.045,1.45,6),e.wood,{p:[-.62,Xn+.02,0],r:[0,0,Math.PI/2]})),o.push(we(new Oe(.335,.335,.07,10),2893346,{p:[0,Xn+.02,0]}));let h=er(Pe(o,!1),.018,2757632);for(let c of o)c.dispose();return h.computeBoundingSphere(),h.userData.persistent=!0,qi.set(s,h),h}var Zn={base:{face:10196096,cap:9407096,foot:7172198,moss:6257210,mossDk:4479020},wet:{face:8288874,cap:7630946,foot:5592138,moss:4086326,mossDk:2900520},gilded:{face:11048826,cap:10259310,foot:8024158,moss:6257210,mossDk:4479020}},Xi=new Map;function Dl(s){if(Xi.has(s))return Xi.get(s);let e=Zn[s]??Zn.base,t=(i,n,r={})=>we(i,n,{...r,stone:1}),o=[t(pt(1.05,1.3,.28,.06,31,1),e.face,{p:[0,.8,0],r:[0,0,.03]}),t(pt(1.22,.2,.42,.05,32,1),e.foot,{p:[0,.1,0],r:[0,.02,0]}),t(pt(1.2,.15,.4,.04,33,1),e.cap,{p:[.03,1.52,.01],r:[0,-.03,.035]}),we(new ke(.2,7,5),e.moss,{p:[-.33,1.6,.06],s:[1.5,.42,1.05]}),we(new ke(.14,7,5),e.mossDk,{p:[.3,1.6,-.06],s:[1.4,.38,1.2]}),we(new ke(.09,6,4),e.moss,{p:[-.52,1.42,.16],s:[.6,1.6,.3]}),we(new ke(.12,6,4),e.mossDk,{p:[.48,.24,.18],s:[1.4,.5,.8]})],a=Pe(o,!1);for(let i of o)i.dispose();return a.computeBoundingSphere(),a.userData.persistent=!0,Xi.set(s,a),a}var Ji=new Map,Zi=new Map;function Gl(s){if(Zi.has(s))return Zi.get(s);let e=(a,i,n={})=>we(a,i,{...n,stone:1}),t=[];for(let a=0;a<s;a++){let i=a+.5,n=Xe(a,s*3.1);t.push(e(pt(.97,.47,1.25,.07,60+a*3+s,1),n<.5?11836020:10849900,{p:[i,-.31,0],r:[0,0,(n-.5)*.03]})),t.push(we(pt(.99,.13,1.29,.05,90+a,1),5665327,{p:[i,-.07,.01]})),t.push(we(new ke(.15,7,5),4876844,{p:[i-.25+n*.4,-.12,.6],s:[1.5,.55,.5]})),t.push(we(new ke(.19,8,5,0,Math.PI*2,Math.PI/2,Math.PI/2),4151850,{p:[i+(a%2?.12:-.1),-.54,.05],s:[1.5,.7,1.8]})),t.push(we(new Oe(.014,.03,a%2?.34:.22,5),6178352,{p:[i+(a%2?.3:-.28),a%2?-.7:-.64,.3],r:[0,0,a%2?.2:-.16]}))}let o=Pe(t,!1);for(let a of t)a.dispose();return o.computeBoundingSphere(),o.userData.persistent=!0,Zi.set(s,o),o}function Fl(s){if(Ji.has(s))return Ji.get(s);let e=[],t=(n,r,l,h,c,f,u)=>{let p=Math.hypot(l-n,h-r)+c;e.push(we(new Ze(p,c),u,{p:[(n+l)/2,(r+h)/2,f],r:[0,0,Math.atan2(h-r,l-n)]}))},o=[[-.2,-.08],[.2,-.08],[.2,.08],[-.05,.08],[-.05,-.01],[.08,-.01]],a=[[-.18,.09],[.18,.09],[.18,-.09],[-.1,-.09],[-.1,.03],[.09,.03],[.09,-.03]];for(let n=0;n<s;n++){let r=n+.5,l=-.3,h=n%2?a:o,c=Xe(n,s)<.5?1:-1;for(let f=0;f+1<h.length;f++){let[u,p]=h[f],[d,x]=h[f+1];t(r+u*c,l+p,r+d*c,l+x,.075,.641,0),t(r+u*c,l+p,r+d*c,l+x,.022,.646,16711680)}}let i=Pe(e,!1);for(let n of e)n.dispose();return i.userData.persistent=!0,Ji.set(s,i),i}var Qi=null;function Bl(){if(Qi)return Qi;let s=new mt({vertexColors:!0});return s.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace("#include <color_fragment>",`
  diffuseColor.rgb = vColor.r > 0.5 ? vec3(0.176, 0.42, 0.37) * 0.55 + vec3(0.08, 0.3, 0.22) * 0.25 : vec3(0.075, 0.13, 0.12) * 0.55;`)},s.customProgramCacheKey=()=>"kit-rune-v1",Qi=s}var Qn={base:{a:9407096,b:10196096,c:8354668,dk:6118224},wet:{a:7762018,b:8551532,c:6972760,dk:4867903},gilded:{a:10784620,b:11573876,c:9403486,dk:6969924}},ea=new Map;function Wl(s){if(ea.has(s))return ea.get(s);let e=Qn[s]??Qn.base,t=6257210,o=4544812,a=1709586,i=723978,n=(h,c,f={})=>we(h,c,{...f,stone:1}),r=[n(pt(1.14,.78,.86,.06,51,1),e.a,{p:[0,.62,-.02],r:[0,0,.02]}),n(pt(.96,.5,.8,.06,52,1),e.b,{p:[0,1.1,.04],r:[0,0,-.03]}),n(pt(1.18,.2,.46,.05,53,1),e.c,{p:[0,1.33,.26],r:[.14,0,.02]}),n(pt(.84,.2,.38,.04,54,1),e.dk,{p:[0,.85,.32]}),n(pt(.34,.52,.44,.05,55,1),e.c,{p:[-.68,.64,.04],r:[0,0,.1]}),n(pt(.34,.52,.44,.05,56,1),e.c,{p:[.68,.64,.04],r:[0,0,-.1]}),n(pt(.4,.34,.46,.05,57,1),e.dk,{p:[-.72,.17,.2],r:[0,.1,0]}),n(pt(.4,.34,.46,.05,58,1),e.dk,{p:[.72,.17,.2],r:[0,-.1,0]}),we(new Ie(.3,.19,.08),i,{p:[-.24,1.13,.43],r:[0,0,-.12]}),we(new Ie(.3,.19,.08),i,{p:[.24,1.13,.43],r:[0,0,.12]}),we(new Ie(.09,.2,.08),13221276,{p:[-.28,.98,.47]}),we(new Ie(.09,.2,.08),13221276,{p:[.28,.98,.47]}),we(new Ie(1,.035,.03),a,{p:[0,.76,.415]}),we(new Ie(1,.035,.03),a,{p:[0,.46,.415]}),we(new ke(.22,6,4),t,{p:[-.26,1.36,.02],s:[1.5,.45,1.2]}),we(new ke(.17,6,4),o,{p:[.3,1.36,-.16],s:[1.5,.5,1.3]}),we(new ke(.13,6,4),t,{p:[-.7,.92,0],s:[1.3,.45,1.3]}),we(new ke(.1,6,4),o,{p:[.52,1.02,.3],s:[.7,1.5,.3]})];for(let h=0;h<6;h++){let c=-.4+h*.16;r.push(we(new Ie(.035,.18,.03),a,{p:[c,.61,.415],r:[0,0,h%2?.45:-.45]}))}let l=Pe(r,!1);for(let h of r)h.dispose();return l.computeVertexNormals(),l.computeBoundingSphere(),l.userData.persistent=!0,ea.set(s,l),l}var Ro=null;function Nl(){if(Ro)return Ro;let s=[],e=(t,o,a,i)=>{let n=we(t,16777215,i),r=n.attributes.position.count,l=new Float32Array(r*2),h=t.attributes?.uv;for(let c=0;c<r;c++)l[c*2]=o,l[c*2+1]=a;if(n.setAttribute("aCard",new Me(l,2)),o){let c=new Float32Array(r*2),f=n.attributes.position;for(let u=0;u<r;u++)c[u*2]=(f.getX(u)-i.p[0])/i.s[0]+.5,c[u*2+1]=(f.getY(u)-i.p[1])/i.s[1]+.5;n.setAttribute("uv",new Me(c,2))}else n.setAttribute("uv",new Me(new Float32Array(r*2),2));s.push(n)};e(new Ie(.17,.08,.04),0,1,{p:[-.24,1.13,.465],r:[0,0,-.12]}),e(new Ie(.17,.08,.04),0,1,{p:[.24,1.13,.465],r:[0,0,.12]}),e(new Ie(.06,.14,.02),0,.45,{p:[0,.61,.425]}),e(new Ze(1,1),1,1,{p:[-.24,1.13,.5],s:[.62,.42,1]}),e(new Ze(1,1),1,1,{p:[.24,1.13,.5],s:[.62,.42,1]}),Ro=Pe(s,!1);for(let t of s)t.dispose();return Ro.computeBoundingSphere(),Ro.userData.persistent=!0,Ro}function Ol(s){return new He({uniforms:{uCol:{value:s}},vertexShader:`attribute vec2 aCard; varying vec2 vC; varying vec2 vUv2;
      void main(){ vC = aCard; vUv2 = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }`,fragmentShader:`uniform vec3 uCol; varying vec2 vC; varying vec2 vUv2;
      void main(){
        float awake = smoothstep(0.3, 0.9, uCol.g);
        vec3 core = uCol * mix(1.8, 1.2, awake);
        if (vC.x > 0.5) {
          vec2 q = (vUv2 - 0.5) * 2.0; float r = length(q);
          float a = pow(max(0.0, 1.0 - r), 2.0) * mix(0.35, 0.9, awake);
          if (a < 0.004) discard;
          gl_FragColor = vec4(uCol * a, 1.0);
        } else gl_FragColor = vec4(core * vC.y, 1.0);
        #include <colorspace_fragment>
      }`,transparent:!0,depthWrite:!1,blending:bt})}function tr({scene:s,level:e}){kl();let t=_l(e);t.spans&&s.add(t.group);let o=e.def?.id==="1-3"?"wet":e.def?.id==="1-4"?"gilded":"base",a=new WeakSet,i=()=>{let n=0;return s.traverse(r=>{if(!r.isMesh||a.has(r))return;if(r.geometry?.attributes?.aKitBridge){r.visible=!1,a.add(r),n++;return}let l=r.material?.userData?.stoneVariant;if(l==="tablet"){a.add(r),r.geometry=Dl(o),r.material=_o();for(let u of r.children)u.userData.isOutline&&(u.geometry=r.geometry);let c=r.parent,f=c?.children.find(u=>u.isMesh&&u!==r&&u.material?.isMeshBasicMaterial);if(f&&!f.userData.kitCarved){let u=new Te(Cl(),Al(f.material.color));u.position.copy(f.position),u.position.z=.156,u.rotation.copy(f.rotation),u.userData.noOutline=!0,u.name="kit-carved-arrow",c.add(u),f.visible=!1,f.userData.kitCarved=!0,n++}return}if(l==="slab"){a.add(r);for(let c of r.parent?.children??[])if(c.isMesh&&c.material?.isMeshBasicMaterial&&!c.userData.kitRune){c.geometry.computeBoundingBox();let f=c.geometry.boundingBox,u=Math.round(f.max.x-f.min.x+.5);if(u>0&&(c.geometry=Fl(u),c.material=Bl()),u>0&&!r.userData.kitPlat){r.userData.kitPlat=!0,r.geometry=Gl(u),r.material=_o();for(let p of r.children)p.userData.isOutline&&(p.geometry=r.geometry)}else c.material.color.set(G.glyphGlow).multiplyScalar(.36).add(Lt.set(725519));c.userData.kitRune=!0}return}if(!r.userData.kitGuard&&r.children.length>=2){let c=r.children.filter(p=>p.isMesh&&p.material?.isMeshBasicMaterial),f=c.find(p=>p.material.color.getHex()===1314314&&p.visible===!1),u=c.find(p=>p!==f);if(f&&u){a.add(r),r.userData.kitGuard=!0,r.geometry=Wl(o),r.material=_o();for(let p of r.children)p.userData.isOutline&&(p.geometry=r.geometry);u.geometry=Nl(),u.material=Ol(u.material.color),u.renderOrder=3,n++;return}}if((r.material?.customProgramCacheKey?.()??"").startsWith("liana-rope")&&!r.material.userData.kitHemp){let c=r.material,f=c.onBeforeCompile,u=c.customProgramCacheKey;c.onBeforeCompile=(p,d)=>{f.call(c,p,d);let x=p.uniforms.uRopeCol?.value;x&&(x[0].set(8019258),x[1].set(9071170),x[2].set(7032367))},c.customProgramCacheKey=()=>u.call(c)+"-hemp",c.userData.kitHemp=!0,c.needsUpdate=!0,a.add(r),n++;return}if(r.name==="Relic"&&r.parent?.name==="relic_block"&&!r.userData.kitRelic){r.geometry=Hl(r.geometry),r.material=_o(),r.userData.kitRelic=!0,a.add(r),n++;return}if(r.geometry?.parameters?.width===3&&r.geometry.parameters.height===22&&r.material?.blending===bt){a.add(r);let c=r.parent?.children.find(f=>f.isMesh&&f.material?.vertexColors&&f.geometry?.userData?.persistent&&!f.userData.kitTotem);if(c){let f=Pl(o);c.geometry=f,c.material=_o();for(let u of c.children)u.userData.isOutline&&(u.visible=!1);c.userData.kitTotem=!0,n++}}}),n};return{group:t.spans?t.group:null,pass:i,dispose(){t.spans&&(s.remove(t.group),t.group.traverse(n=>n.geometry?.dispose()))}}}var oa=`
varying vec3 vMWPos; varying vec3 vMWNrm; varying float vMTop; varying float vMMoss;`,or=`
uniform float uWaterY;
uniform vec3 uMStoneCool, uMStoneWarm, uMStoneDark, uMStoneSlate, uMJoint, uMMossDk, uMMossLit, uMRoot, uMAlgae, uMLichen;
uniform float uMSeed;     // per-level offset of the reliefs / value jitter / stains (MASONRY_LEVEL; 1-1 = 0)
float gMH = 0.0;          // bump height (0 = joint floor, ~1 = block face)
float gMSpec = 0.0;       // wetness (for a faint sheen)
vec3 gMStone = vec3(0.2); // block albedo before joints / moss (course-groove relight in groundLook.js)
float gMBrk = 0.0;        // 1 where the joint is closed up / worn (the geometric course groove breaks there)
float gMJN = 0.5;         // joint-width noise (0 = widest)
float gMMoss = 0.0;       // moss / root cover (the course-groove relight leaves it alone)
vec3 gMFacetW = vec3(0.0, 0.0, 1.0);   // flat (facet) world normal of the course faces (p2r4, see MASONRY_NORMAL)
float gMChip = 0.0;       // p2r5: a chipped arris at a geometric course joint (the groove relight deepens there)
float gMTear = 0.0;       // p2r5: 1 where the cap tore back (artist A's set-backs): damp, stained stone
// p2r5 #1: how torn the cap is here. terrain.js ramps the per-vertex mossK from 1 (capped) toward 0 across a set-back;
// uncapped stone carries a CONSTANT mossK (0.62-0.78 or 0.92-1.0), so a ramp (non-zero derivative) or a value below
// 0.6 can only be a tear
float mTearAmt(float mk) {
  float ramp = step(2e-4, fwidth(mk)) * step(mk, 0.999);
  return max(1.0 - step(0.6, mk), ramp) * clamp((1.0 - mk) * 1.6, 0.0, 1.0);
}
float mSeg(vec2 p, vec2 a, vec2 b) { vec2 pa = p - a, ba = b - a; float h = clamp(dot(pa, ba) / dot(ba, ba), 0.0, 1.0); return length(pa - ba * h); }
float mBox(vec2 p, vec2 b, float r) { vec2 q = abs(p) - b + r; return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r; }

// ---- block layout: bands of two courses (1.72 high), per-band column partition with jittered joints ----
// returns block centre (xy) and half size (zw); id = block hash seed
vec4 mBlock(vec2 p, out vec2 id, out float kind) {
  const float BAND = 1.72;
  float k = floor(p.y / BAND);
  float by = k * BAND;
  float off = eh21(vec2(k, 3.7)) * 9.0;
  const float CW = 2.05;
  float u = p.x + off;
  float i0 = floor(u / CW);
  float bL = i0 * CW + (eh21(vec2(i0, k)) - 0.5) * CW * 0.5;
  float bR = (i0 + 1.0) * CW + (eh21(vec2(i0 + 1.0, k)) - 0.5) * CW * 0.5;
  float col = i0;
  if (u < bL) { bR = bL; col = i0 - 1.0; bL = col * CW + (eh21(vec2(col, k)) - 0.5) * CW * 0.5; }
  else if (u > bR) { bL = bR; col = i0 + 1.0; bR = (col + 1.0) * CW + (eh21(vec2(col + 1.0, k)) - 0.5) * CW * 0.5; }
  float hc = eh21(vec2(col * 1.7 + 0.3, k * 2.3 + 5.1));
  float x0 = bL, x1 = bR, y0 = by, y1 = by + BAND;
  kind = 0.0;
  if (hc < 0.16 && x1 - x0 < 2.4) {
    kind = 1.0;                                                   // tall block spanning the band
  } else {
    // course split: shared per band (coursed work) with a small per-column jitter (hand-laid)
    float s = by + BAND * (0.4 + eh21(vec2(k, 8.1)) * 0.2) + (eh21(vec2(col, k + 0.5)) - 0.5) * 0.12;
    float upper = step(s, p.y);
    y0 = mix(y0, s, upper); y1 = mix(s, y1, upper);
    // some courses split into two shorter blocks
    float hs = eh21(vec2(col * 3.1 + upper, k * 1.3 + 2.0));
    if (hs < 0.38 && x1 - x0 > 1.5) {
      float sx = mix(x0, x1, 0.35 + eh21(vec2(col + upper * 7.0, k + 4.0)) * 0.3);
      if (u < sx) x1 = sx; else x0 = sx;
    }
  }
  id = vec2(floor((x0 + x1) * 3.0), floor((y0 + y1) * 3.0));
  return vec4((x0 + x1) * 0.5 - off, (y0 + y1) * 0.5, (x1 - x0) * 0.5, (y1 - y0) * 0.5);
}

// ---- carved reliefs (distance to the groove centre line, in units of the block half height) ----
float mGlyph(vec2 c, float sel) {
  float d = 9.0;
  if (sel < 0.25) {                                             // step-fret (xicalcoliuhqui)
    d = mSeg(c, vec2(-0.55, -0.45), vec2(0.55, -0.45));
    d = min(d, mSeg(c, vec2(0.55, -0.45), vec2(0.55, 0.45)));
    d = min(d, mSeg(c, vec2(0.55, 0.45), vec2(-0.2, 0.45)));
    d = min(d, mSeg(c, vec2(-0.2, 0.45), vec2(-0.2, -0.08)));
    d = min(d, mSeg(c, vec2(-0.2, -0.08), vec2(0.25, -0.08)));
    d = min(d, mSeg(c, vec2(0.25, -0.08), vec2(0.25, 0.16)));
    d = min(d, mSeg(c, vec2(-0.55, -0.45), vec2(-0.55, -0.2)));
    d = min(d, mSeg(c, vec2(-0.55, -0.2), vec2(-0.8, -0.2)));
    d = min(d, mSeg(c, vec2(-0.8, -0.2), vec2(-0.8, 0.05)));
  } else if (sel < 0.5) {                                        // sun disc: ring + dot + 8 rays
    float r = length(c);
    d = min(abs(r - 0.42), max(r - 0.1, 0.0) + 0.0);
    float a = atan(c.y, c.x);
    float ray = abs(fract(a / 6.2831853 * 8.0 + 0.5) - 0.5) * 6.2831853 / 8.0 * r;
    d = min(d, max(ray, max(0.62 - r, r - 0.88)));
  } else if (sel < 0.75) {                                       // chevron band
    float x = c.x * 1.1;
    float z = abs(fract(x * 1.3) - 0.5) * 0.9;
    d = min(abs(c.y - 0.12 - z), abs(c.y + 0.28 - z));
    d = max(d, abs(c.x) - 1.05);
    d = min(d, max(abs(c.y - 0.62), abs(c.x) - 1.05));
    d = min(d, max(abs(c.y + 0.7), abs(c.x) - 1.05));
  } else {                                                       // stepped pyramid (outline + stair)
    // pass2 r2 #1: the old profile was built from floor()ed tiers + max() boxes, so its distance jumped at every
    // tier (hard pixel stair-steps). Now a continuous polyline (distance to segments), mirrored in x.
    vec2 q = vec2(abs(c.x), c.y);
    d = mSeg(q, vec2(0.0, -0.62), vec2(0.95, -0.62));
    d = min(d, mSeg(q, vec2(0.95, -0.62), vec2(0.95, -0.33)));
    d = min(d, mSeg(q, vec2(0.95, -0.33), vec2(0.72, -0.33)));
    d = min(d, mSeg(q, vec2(0.72, -0.33), vec2(0.72, -0.04)));
    d = min(d, mSeg(q, vec2(0.72, -0.04), vec2(0.5, -0.04)));
    d = min(d, mSeg(q, vec2(0.5, -0.04), vec2(0.5, 0.25)));
    d = min(d, mSeg(q, vec2(0.5, 0.25), vec2(0.3, 0.25)));
    d = min(d, mSeg(q, vec2(0.3, 0.25), vec2(0.3, 0.52)));
    d = min(d, mSeg(q, vec2(0.3, 0.52), vec2(0.17, 0.52)));
    d = min(d, mSeg(q, vec2(0.17, 0.52), vec2(0.17, 0.8)));        // shrine on the top platform
    d = min(d, mSeg(q, vec2(0.17, 0.8), vec2(0.0, 0.8)));
    d = min(d, mSeg(q, vec2(0.1, -0.62), vec2(0.1, 0.52)));         // central stair
  }
  return d;
}
`,sr=`
{
  vec3 wp = vMWPos, wn = vMWNrm;
  float side = step(0.7, abs(wn.x));
  float topFace = step(0.7, wn.y);
  // face coordinates: front faces run along x, the chunk ends along -z (offset so they do not mirror the front)
  vec2 p = vec2(mix(wp.x, -wp.z * sign(wn.x) + wp.x * 0.37 + 11.0, side), wp.y);
  // (artist A, p2r3 \u2014 critic p2r2 #5: stair-step tops read as trays / drawers: the band joint at z = 0 and the chamfer
  // ring drew an inset rectangle) a top face is ONE worn slab per block along x: no joints, no arris bands, no relief
  if (topFace > 0.5) p = vec2(wp.x + wp.z * 0.21, 0.86);
  // (early-b1, critic: the ceiling masses' undersides showed the course pattern smeared across z \u2014 a stretched warm
  // plank in the dark) a down-facing soffit is coursed in world XZ like a ceiling of slabs
  float soffit = step(0.7, -wn.y);
  if (soffit > 0.5) p = vec2(wp.x, wp.z * 1.3 + 40.0);
  vec2 bid; float kind;
  vec4 blk = mBlock(p, bid, kind);
  vec2 lp = p - blk.xy, hs = blk.zw;
  // (early-b1, critic #14: the camp repeated 1-1's block and relief pattern at the same x) the reliefs, the per-block
  // value jitter, the broken corners and the stains are seeded per level; the block families (bh) stay, terrain.js'
  // CPU mirror of the layout reads them
  float bh = eh21(bid + 0.37), bh2 = eh21(bid + 5.9 + uMSeed), bh3 = eh21(bid + 13.1 + uMSeed * 1.7);
  // eroded silhouette: rounded arrises, wobbling joint line, chips
  float rad = 0.04 + bh2 * 0.1;
  float gap = 0.016 + 0.014 * evn(p * 3.0 + bid);
  float wob = (evn(p * 4.3 + bid * 1.7) - 0.5) * 0.04 + (evn(p * 13.0) - 0.5) * 0.018;
  float d = mBox(lp, hs - gap, rad) + wob;
  // broken corner on ~40% of the blocks
  if (bh3 > 0.6) {
    vec2 cs = vec2(bh3 > 0.8 ? 1.0 : -1.0, fract(bh3 * 7.0) > 0.5 ? 1.0 : -1.0);
    vec2 q = lp * cs;
    float cut = 0.18 + 0.3 * fract(bh3 * 13.0);
    d = max(d, (q.x + q.y - (hs.x + hs.y - cut) + (evn(p * 6.0) - 0.5) * 0.08) * 0.7071);
  }
  float e = -d;                                                  // depth inside the block
  e = mix(e, max(e, 0.3), topFace);
  // joint mask anti-aliased by its screen-space footprint (pass2 r1 #5: stair-stepped joints on the grazing
  // end faces); the minimum width keeps the soft look where the wall is close
  float eAA = min(fwidth(e), 0.12);
  // pass2 r2 #2: joint width varies along its run (wider where the arris has weathered back, closed up by
  // grime where two blocks still meet tight) \u2014 the course groove was one unbroken ruler line
  float jN = evn(p * vec2(1.3, 2.6) + 31.0);
  float jBrk = smoothstep(0.68, 0.86, jN);                          // (p2r3: 0.62/0.8 closed too many joints \u2014 mushy)
  float jT = 0.004 + smoothstep(0.34, 0.12, jN) * 0.022 - jBrk * gap * 0.75;
  float stoneM = smoothstep(jT - 0.008 - eAA * 0.8, jT + 0.008 + eAA * 0.8, e);   // 1 on the stone, 0 in the joint
  // ---- stone colour per block: 4 weathered families, value + temperature jitter
  vec3 stone = uMStoneCool;
  stone = mix(stone, uMStoneWarm, smoothstep(0.6, 0.78, bh));
  stone = mix(stone, uMStoneDark, smoothstep(0.82, 0.9, bh) * 0.85);
  stone = mix(stone, uMStoneSlate, step(bh, 0.14) * 0.8);
  stone *= 0.84 + bh2 * 0.3;
  // large damp stains (continuous across blocks) + fine grain
  float stain = efbm3(wp.xy * vec2(0.35, 0.5) + 3.7 + uMSeed * 0.61);
  stone *= mix(1.08, 0.7, smoothstep(0.35, 0.75, stain));
  stone = mix(stone, stone * vec3(0.86, 1.0, 0.92), smoothstep(0.5, 0.8, stain) * 0.6);
  float grain = evn(p * 9.0 + bid * 3.0);
  stone *= 0.9 + grain * 0.18;
  // pitting
  float pit = smoothstep(0.8, 0.93, evn(p * 17.0 + bid) * 0.7 + evn(p * 41.0) * 0.3);
  stone *= 1.0 - pit * 0.2;
  // per-block weathering: soft mottling + grime settling on the lower part of each block
  float blot = efbm3(p * 1.3 + bid * 0.71);
  stone *= 0.82 + blot * 0.32;
  // rain streaks: dark runs down from each block's upper arris and out of the joints
  float tb = clamp((blk.y + hs.y - p.y) / (hs.y * 2.0), 0.0, 1.0);
  float runs = smoothstep(0.55, 0.85, evn(vec2(p.x * 5.5 + bid.y * 3.1, p.y * 0.35)));
  stone *= 1.0 - runs * (1.0 - tb * 0.7) * 0.32;
  stone *= mix(1.0, 0.8, smoothstep(0.55, 1.0, tb));
  // lichen crusts: pale sage / ochre blotches on the lit upper parts
  float lich = smoothstep(0.7, 0.76, efbm3(p * 2.6 + bid * 0.3 + 17.0)) * smoothstep(0.35, 0.6, evn(p * 14.0));
  stone = mix(stone, uMLichen * (0.85 + grain * 0.3), lich * 0.22 * (1.0 - tb * 0.6));
  // ---- relief carving + cracks
  float groove = 0.0, relShade = 0.0;
#ifndef GROUND_LITE
  if (bh2 > mix(0.9, 0.6, kind) && hs.x > 0.6 && hs.y > 0.42 && side < 0.5 && topFace < 0.5) {
    // pass2 r2 #1 ("8-bit" reliefs): the groove was a 2-3 px hard line whose bump derivative stair-stepped.
    // Now a broad carved groove with bevelled walls: a floor + two walls, the wall facing the key light (upper
    // left) catches it and the other falls dark (analytic, from the glyph distance gradient \u2014 no dFdx bump), every
    // edge widened by fwidth, and the whole relief fades out when its groove gets thinner than ~2 px on screen.
    vec2 c = lp / (hs.y - 0.06);
    float fl = fract(bh2 * 31.0) > 0.5 ? 1.0 : -1.0;
    c.x *= fl;
    float sel = fract(bh2 * 17.0);
    float gd = mGlyph(c * 1.02, sel);
    const float GW = 0.15;                                        // groove half width (glyph units)
    float gfw = max(fwidth(gd), 1e-4);
    float gFade = smoothstep(0.9, 2.2, GW / gfw);                 // GW / gfw = groove half width in pixels
    float erode = 0.45 + 0.55 * smoothstep(0.25, 0.6, evn(p * 2.2 + 4.0));
    float gAA = min(gfw, 0.12);
    float inG = 1.0 - smoothstep(GW - gAA, GW + gAA, gd);
    float floorG = 1.0 - smoothstep(GW * 0.35 - gAA, GW * 0.35 + gAA, gd);
    // wall orientation: its normal leans toward the groove centre line (-grad d)
    const float GE = 0.03;
    vec2 gg = vec2(mGlyph((c + vec2(GE, 0.0)) * 1.02, sel) - gd, mGlyph((c + vec2(0.0, GE)) * 1.02, sel) - gd);
    gg.x *= fl;
    float keyW = dot(-gg / max(length(gg), 1e-4), vec2(-0.566, 0.824));
    float amt = erode * smoothstep(0.06, 0.2, e) * gFade;
    groove = inG * amt;
    relShade = inG * (1.0 - floorG) * keyW * amt;                  // +: lit wall, -: shaded wall
  }
#endif
  // cracks (pass2 r1 #4): start at one arris, wander across part of the block, taper to nothing and stop well
  // before the next joint; warm-dark (they no longer darken the AO, which the grade turned into blue ink)
  float crack = 0.0;
  if (bh3 * 0.7 + bh * 0.4 > 0.62) {
    float dir = bh > 0.5 ? 1.0 : -1.0;
    float len = hs.x * 2.0 * (0.4 + 0.45 * fract(bh * 3.7));
    float t = clamp((lp.x * dir + hs.x) / len, 0.0, 1.0);          // 0 at the arris it starts from, 1 at its tip
    float cl = lp.y - (fract(bh * 9.0) - 0.5) * hs.y * 0.9 - lp.x * (fract(bh * 5.0) - 0.5) * 0.7
             + (evn(p * 4.0 + bid) - 0.5) * 0.2 + (evn(p * 15.0 + bid * 2.0) - 0.5) * 0.045;
    float wdt = 0.024 * (1.0 - t) * (1.0 - t) + 0.002;
    float cAA = min(fwidth(cl), 0.08);
    crack = (1.0 - smoothstep(wdt, wdt + cAA, abs(cl)));
    crack *= (1.0 - smoothstep(0.55, 1.0, t)) * smoothstep(0.05, 0.14, e) * mix(0.35, 1.0, smoothstep(cAA, cAA * 3.0, wdt));
  }
  stone = mix(stone, vec3(0.085, 0.062, 0.045), crack * 0.85);
  // ---- AO: deep in the joints, soft falloff on the block (baked-AO look), inside the relief grooves
  float ao = mix(0.42, 1.0, smoothstep(0.0, 0.2, e));
  ao *= 1.0 - groove * 0.3;
  // p2r5 #2 (critic p2r4: the joint between the top two courses read as a pipe \u2014 a ruler-straight dark band with a
  // continuous lit strip under it): the geometric course joints of terrain.js sit on multiples of MASONRY_BAND (1.72),
  // exactly where the per-pixel pattern puts its band tops, so every block's lit upper arris lined up into one strip
  // right under the groove. Under a real course joint the arris is in the groove's shadow (no lit strip), and the
  // arrises at the joint are CHIPPED here and there (dark notches that break the line in value and silhouette).
  float mkJ = vMMoss;
  float yTopG = wp.y + vMTop + 0.12;
  float jyG = floor(wp.y / 1.72 + 0.5) * 1.72;
  float djG = wp.y - jyG;                                            // + above the joint (upper course), - below
  float jReal = step(mix(0.3, 0.72, step(0.999, mkJ)), yTopG - jyG) * (1.0 - side) * (1.0 - topFace);
  float chip = 0.0, chipRim = 0.0;
  {
    float ux = wp.x + wp.z * 0.7;
    float ci = floor(ux / 1.15);
    float ch = eh21(vec2(ci, jyG * 3.7 + 1.3)), ch2 = eh21(vec2(ci + 0.5, jyG * 1.9 + 7.1));
    float cx = (ci + 0.2 + 0.6 * ch2) * 1.15;
    float below = step(djG, 0.0);
    float cw = 0.07 + 0.2 * fract(ch * 7.3), cd = (0.06 + 0.2 * fract(ch * 13.1)) * mix(0.45, 1.0, below);
    float cdist = length(vec2((ux - cx) / cw, djG / cd)) + (evn(vec2(ux * 9.0, wp.y * 9.0)) - 0.5) * 0.35;
    float cAAj = min(fwidth(cdist), 0.3);
    chip = (1.0 - smoothstep(1.0 - cAAj, 1.0 + cAAj, cdist)) * step(ch, mix(0.3, 0.52, below)) * jReal * (1.0 - step(0.35, abs(djG)));
    // the broken floor of a chip below the joint faces up: a lit rim along its lower edge (reads as a chip, not a hole)
    chipRim = chip * below * smoothstep(0.62, 0.9, cdist) * smoothstep(0.35, 0.7, -djG / cd);
  }
  gMChip = chip;
  // warm sun on the upper arris of every block, cool shade on the lower one
  float upper = smoothstep(hs.y - 0.3, hs.y - 0.04, lp.y) * smoothstep(0.0, 0.05, e) * (1.0 - smoothstep(0.1, 0.22, e));
  upper *= 1.0 - jReal * step(djG, 0.0) * (1.0 - smoothstep(0.12, 0.4, -djG)) * 0.9;
  float lower = smoothstep(-hs.y + 0.25, -hs.y + 0.03, lp.y) * (1.0 - smoothstep(0.02, 0.2, e));
  stone *= 1.0 + upper * vec3(0.32, 0.22, 0.06) - lower * vec3(0.2, 0.16, 0.1);
  // carved relief walls: lit toward the key, dark away from it (floor keeps the AO above)
  stone *= 1.0 + relShade * 0.5;
  // joint: warm umber recess (was a green-black the grade turned into navy ink); where the joint closes up it is
  // grime-filled, a mid-dark tone of the stone instead of a black line
  vec3 joint = uMJoint * (0.75 + 0.5 * evn(p * 7.0));
  joint = mix(joint, stone * 0.5, jBrk * 0.5);
  vec3 col = mix(joint, stone * ao, stoneM);
  // chipped arris: a broken-off hollow in shadow (warm umber / dark stone)
  col = mix(col, mix(uMJoint * 1.6, stone * 0.5, 0.6) * (0.8 + 0.4 * grain), chip * 0.72);
  col = mix(col, stone * vec3(1.08, 1.02, 0.9), chipRim * 0.8);
  // a darker, broken AO band right under a real course joint (the proud course above shades it), value varying
  // along the run so the joint never reads as one ruler line
  float jAO = jReal * step(djG, 0.0) * (1.0 - smoothstep(0.03, 0.22 + 0.2 * evn(vec2(wp.x * 1.7, jyG)), -djG));
  // (early-b4, critic early-c3: "the dark seam \u2248 1.3 under the lip") the first band joint under a capped lip (a flush joint
  // since early-b4) keeps only a trace of this AO band
  jAO *= mix(0.25, 1.0, smoothstep(3.6, 4.3, vMTop + djG));
  col *= 1.0 - jAO * (0.12 + 0.3 * smoothstep(0.35, 0.75, evn(vec2(wp.x * 2.3 + jyG * 5.0, 2.0))));
  gMStone = stone; gMBrk = jBrk; gMJN = jN;
  float h = stoneM * (0.55 + 0.45 * smoothstep(0.0, 0.16, e)) + (grain - 0.5) * 0.12 * stoneM - groove * 0.22 - crack * 0.4 - pit * 0.1 - chip * 0.45;
  // ---- whole wall: warm lit crown, cooler and darker toward the water
  float topD = vMTop;
  float hw = wp.y - uWaterY;
  col *= mix(vec3(1.0), vec3(1.1, 1.03, 0.9), (1.0 - smoothstep(0.3, 2.4, topD)) * (1.0 - topFace));
  // p2r4 #2 (critic p2r3 "milky lower courses"): below the crown the wall gets steadily DARKER, keeping the stone's
  // own hue (the old cool shift + the jade sky fill turned the course under the cap into a pale grey-teal veil;
  // terrain.js' cap AO also left that course as the brightest stone on screen)
  col *= mix(1.0, 0.86, smoothstep(0.7, 3.2, topD)) * mix(1.0, 0.84, smoothstep(3.2, 7.5, topD));
  col *= mix(vec3(1.0), vec3(1.0, 0.97, 0.9), smoothstep(0.7, 2.5, topD) * (1.0 - topFace));
  // p2r4 #3: blocks standing in the basin (uncapped stairs / pillars; mossK < 0.9) read wetter the lower you look \u2014
  // darker and tinted by the jade water toward their foot \u2014 so they stand IN the water, not as pale plates over it
  float inBasin = mix(0.4, 1.0, 1.0 - step(0.9, vMMoss));
  // (early-b3r3, critic early-c2: "1-4's lane blocks look like 1-3 blocks moved into daylight") the jade tint is the
  // water's: it fades out over walls standing high above the basin (1-1's and the camp's ground, hw \u2264 6.5, unchanged)
  col *= mix(vec3(1.0), vec3(0.76, 0.86, 0.83), smoothstep(1.2, 5.0, topD) * inBasin * (1.0 - topFace) * (1.0 - smoothstep(6.5, 10.0, hw)));
  // damp toward the water: darker and faintly jade over the last ~6 units (wet stone, never lighter)
  float damp = 1.0 - smoothstep(0.0, 6.0, hw);
  col *= mix(vec3(1.0), vec3(0.66, 0.78, 0.74), damp * damp * (1.0 - topFace));
  // ---- moss creeping from the cap: clumped (raised) mass with a ragged lower edge, then down the joints
  float mk = vMMoss;
  float vaultM = gVaultK(wp);                                        // (biome 'undercroft': see groundLook VAULT_GLSL)
  float nA = evn(vec2(wp.x * 0.55 + wp.z * 0.3, 1.3)), nB = evn(vec2(wp.x * 2.1 + wp.z, 7.7)), nC = evn(p * 3.3 + 2.0);
  float tongue = pow(evn(vec2(wp.x * 2.6 + wp.z * 1.3, 3.3)), 3.0) * 1.7 + pow(evn(vec2(wp.x * 7.0 + wp.z, 5.1)), 4.0) * 0.7;
  // pass2 r1 #2: a short curtain (not the old 2.2-unit reach) with a crisp, ragged, anti-aliased edge and a thin
  // contact shadow, joints still readable through it, clean stone below.
  // pass2 r2 #3: the edge was a regular flat-green scallop. Now: more length variety (a slow swell from a short
  // fringe to a long drape, plus tongues), irregular CUSHION lobes (random widths / depths, some cells merged flat)
  // shaded as volumes \u2014 dark curled-under underside, a lit crest just above it (brighter on the sun-side flank),
  // shade right under the cap lip and a lit upper roll below it.
  float swell = smoothstep(0.2, 0.8, evn(vec2(wp.x * 0.23 + wp.z * 0.2, 8.1)));
  // pass 3 B#2 (critic p2r5: "moss curtain = even frosting \u2014 the scalloped drip has the same reach and value across
  // every chunk"): the reach is set per STRETCH (~1.2-2.4 wide, wobbling borders), 0.3-1.4 deep, and ~1 stretch in 7
  // is bare (only the cap's own fringe hangs there) \u2014 1-2 bare runs per chunk
  float rxj = (wp.x + wp.z * 0.3) / 1.75 + (evn(vec2(wp.x * 0.8 + wp.z * 0.3, 4.4)) - 0.5) * 0.6;
  float rci = floor(rxj), rcf = fract(rxj);
  float rhA = eh21(vec2(rci, 13.7)), rhB = eh21(vec2(rci + 1.0, 13.7));
  float rA = rhA < 0.14 ? 0.03 : mix(0.3, 1.4, pow((rhA - 0.14) / 0.86, 1.3));
  float rB = rhB < 0.14 ? 0.03 : mix(0.3, 1.4, pow((rhB - 0.14) / 0.86, 1.3));
  float rCell = mix(rA, rB, smoothstep(0.72, 1.0, rcf));
  float reach = min(rCell * (0.72 + swell * 0.22 + nA * 0.2) + (tongue * 0.12 + nB * 0.04) * step(0.1, rCell), 1.5) * mk;
  reach *= 1.0 - 0.72 * vaultM;                                      // (the vault: a thin algae fringe, \u2264 30 % reach)
  float lx = p.x * 1.45 + (nB - 0.5) * 0.5 + evn(vec2(p.x * 0.5, 2.9)) * 1.4;
  float li = floor(lx), lt = fract(lx);
  float lh = eh21(vec2(li, 71.3)), lh2 = eh21(vec2(li, 17.9));
  float lobeOn = step(0.18, lh2);                                  // ~18 % of the cells merge flat
  float lobeD = (0.03 + 0.12 * lh) * lobeOn;
  float lobe = sqrt(max(0.0, 1.0 - (2.0 * lt - 1.0) * (2.0 * lt - 1.0)));
  float jag = (nC - 0.5) * 0.06 + (evn(p * 11.0 + 3.0) - 0.5) * 0.05;
  // p2r3 (critic p2r2 A#5 / B: x180 stair moss = sponge block with a ruler edge): small carved blocks (mossK < 0.9)
  // keep a shorter, much more ragged moss cap, so its lower edge always ends on the stone above the first joint
  float smallB = 1.0 - step(0.9, mk);
  reach = mix(reach, min(reach, 0.2 + rCell * 0.4), smallB);         // (pass 3: carved blocks keep a short cap)
  reach *= 1.0 - smallB * 0.22;
  // \u2026and never reaches the first geometric course joint (terrain.js courseLayout: cuts at multiples of MASONRY_BAND
  // 1.72, none within 0.3 of the top; topDist = depth below the top \u2212 0.12)
  float yTopW = wp.y + topD + 0.12;
  float firstCut = floor((yTopW - 0.3) / 1.72) * 1.72;
  reach = mix(reach, min(reach, (yTopW - firstCut - 0.12) * 0.6 - 0.05), smallB);
  jag *= 1.0 + smallB * 1.8;
  float mD = topD + jag - reach - lobe * lobeD;                   // < 0 inside the moss
  // pass 3 B#2: a long curtain frays into hanging strands over its lower half (vertical tongues and gaps with stone
  // showing between them) instead of one flat green sheet ending in scallops
  {
    float fr = clamp(topD / max(reach, 0.05), 0.0, 1.3);
    // critic p3r1 A#1 ("pinking-shears comb": the same narrow spike at the same pitch under every lip): the strand
    // pitch now wanders \xD70.5-2 along the lip (a slow warp whose slope swings the local frequency), ~1/3 of the lip
    // runs are broad rounded SHEETS with no strands (bigger lobes instead), the rest group their strands into 2-3
    // tongue CLUMPS with stone gaps between, and ~1/3 of the tips end BLUNT (the strand crest clamped flat)
    float sx = p.x * 11.0 + evn(vec2(p.x * 0.9 + 1.7, 12.3)) * 9.0 + evn(vec2(p.x * 2.0, topD * 1.5)) * 2.0;
    float sN = evn(vec2(sx, topD * 0.6)) * 0.62 + evn(vec2(p.x * 23.0, topD * 1.2 + 3.0)) * 0.38;
    float sheet = 1.0 - smoothstep(0.34, 0.46, evn(vec2(p.x * 0.42 + wp.z * 0.2, 6.3)));   // 1 = broad sheet
    float clumpE = smoothstep(0.28, 0.58, evn(vec2(p.x * 2.3 + 0.4, 9.7)));                 // clump envelope
    float blunt = smoothstep(0.55, 0.68, evn(vec2(p.x * 3.4 + 2.2, 4.9)));
    float bcap = mix(1.0, 0.64, blunt);
    sN = min(sN, bcap);
    sN = mix(0.5 - 0.22 * (1.0 - clumpE), sN, clumpE * 0.75 + 0.25);
    mD += smoothstep(0.55, 1.0, fr) * (0.5 - sN) * min(reach, 1.1) * 1.4 * smoothstep(0.3, 0.55, reach) * (1.0 - sheet);
    // a sheet ends in a few broad, rounded lobes (one per ~0.9 units) rather than a flat hem
    float sl = p.x * 1.1 + evn(vec2(p.x * 0.6, 5.5)) * 0.8;
    float slt = fract(sl) * 2.0 - 1.0;
    mD -= sheet * smoothstep(0.3, 0.55, reach) * (sqrt(max(0.0, 1.0 - slt * slt)) - 0.55) * min(reach, 1.1) * (0.18 + 0.2 * eh21(vec2(floor(sl), 3.1)));
  }
  float mAA = min(fwidth(mD), 0.1) * 0.8 + 0.006;
  float mossMass = 1.0 - smoothstep(-mAA, mAA, mD);
  float mossRim = smoothstep(-mAA, mAA, mD) * (1.0 - smoothstep(0.0, 0.07, mD));    // contact shadow under the edge
  float mossJoint = (1.0 - stoneM) * smoothstep(reach * 1.9 + 0.35, reach, topD) * smoothstep(0.35, 0.6, evn(p * 1.4 + 9.0));
  float mossTop = upper * smoothstep(reach * 1.7 + 0.3, reach, topD) * smoothstep(0.5, 0.68, nC);   // on block ledges
  float moss = clamp(max(max(mossMass, mossJoint * 0.85), mossTop * 0.7), 0.0, 1.0) * (1.0 - topFace);
  float clump = efbm3(p * 5.0 + 3.0);
  vec3 mossC = mix(uMMossDk, uMMossLit, smoothstep(0.3, 0.85, clump) * 0.45 + (1.0 - smoothstep(0.0, 0.6, topD)) * 0.2);
  mossC = mix(mossC, mossC * vec3(1.1, 1.04, 0.78), smoothstep(0.5, 0.8, nA) * 0.5);   // olive / golden patches
  // cushion volume (s = height above the ragged lower edge)
  float cs = -mD;
  // pass 3 B#2: the lower edge curls under into shade (a DARK hem, ~0.25 deep) instead of the old lit lime crest that
  // ran along every scallop; a soft lit roll sits higher up, and each lobe carries its own value (no even frosting)
  float under = 1.0 - smoothstep(0.0, 0.26, cs);
  float crest = smoothstep(0.2, 0.34, cs) * (1.0 - smoothstep(0.36, 0.6, cs));
  float flank = mix(1.0, 1.25 - lt * 0.7, lobeOn);
  mossC *= mix(1.0, 0.5, under * under * (3.0 - 2.0 * under));
  mossC *= 0.8 + 0.34 * lh;
  mossC = mix(mossC, uMMossLit * vec3(1.12, 1.08, 0.86), clamp(crest * 0.22 * flank, 0.0, 0.35));
  mossC = mix(vec3(dot(mossC, vec3(0.2126, 0.7152, 0.0722))), mossC, 0.8) * 0.93;   // (pass 3: calmer, less paint-green)
  // (pass 3) the deeper reaches of a long curtain are older, darker, damper moss; carved blocks' caps a step darker
  mossC *= mix(1.0, 0.78, smoothstep(0.35, 1.2, topD)) * mix(1.0, 0.82, smallB);
  float capSh = 1.0 - smoothstep(0.03, 0.12, topD);
  float upRim = smoothstep(0.1, 0.15, topD) * (1.0 - smoothstep(0.17, 0.28, topD)) * smoothstep(0.35, 0.6, nC) * step(0.35, reach);
  mossC *= 1.0 - capSh * 0.35;
  mossC = mix(mossC, uMMossLit * vec3(1.2, 1.16, 0.95), upRim * 0.35);
  // the moss is a thin pelt: the joints (and the block rounding) still show through as darker grooves
  mossC *= mix(0.6, 1.0, stoneM) * (0.88 + 0.16 * clump);
  mossC = mix(mossC, uMAlgae * (0.9 + 0.35 * clump), vaultM * 0.8);  // (the vault: dark olive algae, not lit moss)
  col *= 1.0 - mossRim * 0.35 * (1.0 - topFace);
  col = mix(col, mossC, moss);
  float cush = sqrt(smoothstep(0.0, 0.16, cs));
  h = mix(h, 0.3 + cush * 0.55 + clump * 0.2, moss * 0.85);
  gMMoss = moss;
  // ---- strangler roots hanging from the lip (capped ground only)
#ifndef GROUND_LITE
  if (mk > 0.9 && topFace < 0.5 && vaultM < 0.5) {
    const float RS = 2.9;
    float u = p.x;
    float ci = floor(u / RS);
    float rh = eh21(vec2(ci, 51.3));
    if (rh < 0.62) {
      float x0 = (ci + 0.3 + 0.4 * eh21(vec2(ci, 9.9))) * RS;
      float L = 1.2 + 3.4 * eh21(vec2(ci, 2.2));
      float t = topD;
      float rx = x0 + 0.22 * sin(t * 1.4 + rh * 20.0) + 0.1 * sin(t * 3.3 + rh * 7.0) + (rh - 0.3) * 0.25 * t;
      float w = mix(0.1, 0.02, clamp(t / L, 0.0, 1.0)) * (0.8 + 0.4 * eh21(vec2(ci, 4.4)));
      float s = (u - rx) / w;
      float on = (1.0 - smoothstep(0.75, 1.0, abs(s))) * (1.0 - smoothstep(L - 0.15, L, t));
      // a branch splitting off below the lip
      float tb0 = 0.4 + L * 0.3;
      float rx2 = rx + (eh21(vec2(ci, 6.6)) > 0.5 ? 1.0 : -1.0) * max(t - tb0, 0.0) * 0.4;
      float L2 = L * 0.75;
      float w2 = w * 0.7;
      float s2 = (u - rx2) / w2;
      float on2 = (1.0 - smoothstep(0.75, 1.0, abs(s2))) * step(tb0, t) * (1.0 - smoothstep(L2 - 0.15, L2, t));
      // contact shadow on the stone (key light from the upper left: shadow falls right/below)
      float shd = max((1.0 - smoothstep(0.0, 2.5, s - 0.6)) * step(0.6, s), (1.0 - smoothstep(0.0, 2.5, s2 - 0.6)) * step(0.6, s2) * step(tb0, t));
      shd *= (1.0 - smoothstep(L - 0.2, L + 0.2, t));
      col *= 1.0 - shd * 0.45 * (1.0 - max(on, on2));
      float rootM = max(on, on2);
      float ss = on >= on2 ? s : s2;
      vec3 rc = uMRoot * (0.7 + 0.3 * evn(vec2(u * 20.0, t * 3.0)));
      rc *= mix(1.35, 0.55, ss * 0.5 + 0.5);                     // round: lit left flank, dark right flank
      col = mix(col, rc, rootM);
      h = mix(h, 1.1 + (1.0 - ss * ss) * 0.5, rootM);
      moss *= 1.0 - rootM;
      gMMoss = max(gMMoss, rootM);
    }
  }
#endif
  // ---- p2r5 #1 (critic p2r4 B#1 / A#1): stone exposed by a set-back / under the torn moss curtain rendered as
  // clean, sunlit stone \u2014 the warmest "yellow brick" block in the frame. It has only just lost its moss mat: a
  // darker, cooler WET GHOST of the curtain (\xD70.8 and cooler, the warm family pulled to the cool grey-green),
  // dark moss / algae stains, and vertical wet streaks running down from the tear.
  float tearA = mTearAmt(vMMoss);
  gMTear = tearA;
  if (tearA > 0.001) {
    float wg = tearA * (1.0 - moss);
    float lT = dot(col, vec3(0.2126, 0.7152, 0.0722));
    col = mix(col, vec3(lT) * vec3(0.9, 1.0, 1.0), wg * 0.4);          // warm family \u2192 neutral / cool
    col *= mix(vec3(1.0), vec3(0.74, 0.8, 0.84), wg);                   // damp: \xD70.8, cool shift
    // wet streaks running down from the tear (stretched in y, wobbling), a touch of jade algae in them
    float sx = p.x * 6.5 + evn(vec2(p.x * 1.3, wp.y * 0.6)) * 1.6;
    float stk = smoothstep(0.52, 0.78, evn(vec2(sx, wp.y * 0.28 + 2.0))) * (0.6 + 0.4 * evn(vec2(sx * 2.1, wp.y * 1.1)));
    col = mix(col, col * vec3(0.58, 0.68, 0.64), stk * wg * (1.0 - topFace) * 0.85);
    // moss / algae stain left by the mat (clumped, densest right under the tear)
    float stn = smoothstep(0.5, 0.7, efbm3(p * 2.4 + 5.0) + (1.0 - smoothstep(0.0, 1.0, topD)) * 0.18);
    col = mix(col, uMMossDk * (0.7 + 0.45 * nC), stn * wg * 0.6);
  }
  // ---- wet band + algae at the waterline
  float wetN = evn(vec2(p.x * 1.7, 3.0)) * 0.7 + evn(vec2(p.x * 6.0, p.y * 2.0)) * 0.3;
  float wet = 1.0 - smoothstep(0.0, 0.9 + wetN * 1.1, hw);
  col *= mix(vec3(1.0), vec3(0.5, 0.6, 0.6), wet);
  float algae = (1.0 - smoothstep(0.05, 0.28 + wetN * 0.3, hw)) * step(-0.4, hw);
  col = mix(col, uMAlgae * (0.8 + 0.4 * nC), algae * 0.8);
  // p2r4 #3: a BROKEN wet lip where the stone enters the water \u2014 lapping sheen / foam flecks on ~35 % of the run,
  // bobbing with the ripples \u2014 and the stone under the surface much darker and jade (never a ruled light line)
  float lipN = evn(vec2(p.x * 3.1 + uTime * 0.15, 9.0)) * 0.65 + evn(vec2(p.x * 9.0 - uTime * 0.3, 4.0)) * 0.35;
  float lapY = 0.05 + 0.04 * sin(uTime * 1.3 + p.x * 1.7);
  float lipAA = min(fwidth(hw), 0.05);
  float wlip = (1.0 - smoothstep(0.02, 0.05 + lipAA, abs(hw - lapY))) * smoothstep(0.52, 0.64, lipN);
  col = mix(col, vec3(0.5, 0.58, 0.54), wlip * 0.6 * (1.0 - topFace));
  col = mix(col, col * vec3(0.34, 0.52, 0.5), 1.0 - smoothstep(-0.03, 0.03, hw));
  gMSpec = wet;
  // top faces under the cap / stone tops: keep simple (grass covers most of it). p2r4: under a CAP the stone top is
  // only seen where the cap tore back (artist A's set-backs): old, dirty, half-mossed stone, not a pale lit tray
  // (terrain.js ramps mossK toward 0 across a set-back; stairs / carved blocks carry a constant 0.62+)
  float tornK = max(step(0.999, vMMoss), 1.0 - smoothstep(0.45, 0.6, vMMoss));
  float capT = topFace * tornK;
  // \u2026and the chipped, rounded front arris artist A exposes there (it faces up-front, lit by the jade sky it read as a
  // pale blue-grey strip): warm sun-bleached stone, a little darker, with leaf-mould / moss remnants
  float arrisT = smoothstep(0.22, 0.45, wn.y) * (1.0 - topFace) * tornK * (1.0 - smoothstep(0.3, 0.5, topD));
  // (p2r5: the damp tear above already cools it; keep only a faint warm bleach on the arris so the lip stays legible)
  col = mix(col, col * vec3(1.02, 0.96, 0.86), arrisT);
  col = mix(col, uMMossDk * (0.75 + 0.5 * nC), arrisT * smoothstep(0.5, 0.72, nA) * 0.55);
  col = mix(col, col * 1.05, topFace * (1.0 - capT));
  col = mix(col, mix(col * vec3(0.92, 0.86, 0.74), uMMossDk * (0.9 + 0.4 * nC), smoothstep(0.45, 0.7, nA) * 0.5), capT);
  gMH = h;
  // p2r4 #2: crisp to the bottom edge \u2014 below the crown, faces lift a touch and arrises / pits / cracks / joint
  // edges sink (local contrast from the masonry height), so the darker lower courses never read soft
  float crispK = smoothstep(0.7, 2.5, topD) * (1.0 - topFace) * (1.0 - moss);
  col *= mix(1.0, 0.84 + 0.24 * smoothstep(0.45, 1.0, h), crispK);
  // p2r4 #2: terrain.js' vertex colour = cap AO \xD7 depth \xD7 a per-vertex GROOVE AO on the course rings. That groove term
  // is interpolated over a 0.45-unit tessellation cell, i.e. a soft dark smudge over the top of every course (half
  // of the "soft, milky" lower-course read); the per-pixel joint AO above already does that job crisply. Rebuild the
  // cap/depth part per pixel and keep only a third of the smeared groove term.
  float dT = topD + 0.12;
  float capd = step(0.999, vMMoss);
  float kkE = mix(1.0, 1.0 - exp(-max(0.0, dT - 0.1) * 2.4) * 0.45, capd) * mix(1.0, 0.7, clamp(dT / 7.0, 0.0, 1.0));
  float vGr = clamp(vColor.r / max(kkE, 0.05), 0.0, 1.0);
  vec3 vcol = vec3(kkE * mix(1.0, vGr, 0.35));
  diffuseColor.rgb = col * mix(vec3(1.0), vcol, 0.85);
}`,ir=`
// p2r4 #2 (critic p2r3 "milky lower courses: washed out, soft, pale band at the joint"): terrain.js' courses carry
// smooth vertex normals, so the front face's top vertex row averages in the up-facing chamfer (n.y \u2248 0.4) and the
// bottom row the down-facing one: every course face had a 0.45-unit gradient band of up-tilted normals at its top
// (extra jade sky + sun = a pale, milky band) and a down-tilted one at its bottom (a soft dark smudge). The course
// faces are flat planes: shade them with the FACET normal; the chamfers keep their smooth normals.
{
  vec3 fN = normalize(cross(dFdx(vViewPosition), dFdy(vViewPosition)));
  if (dot(fN, normal) < 0.0) fN = -fN;
  gMFacetW = normalize((vec4(fN, 0.0) * viewMatrix).xyz);
  float fFlat = 1.0 - smoothstep(0.14, 0.3, abs(gMFacetW.y));
  normal = normalize(mix(normal, fN, fFlat));
}
#ifndef GROUND_LITE
{
  vec3 sp = -vViewPosition;
  vec3 dpx = dFdx(sp), dpy = dFdy(sp);
  float dhx = dFdx(gMH) * 0.09, dhy = dFdy(gMH) * 0.09;
  vec3 r1 = cross(dpy, normal), r2 = cross(normal, dpx);
  float det = dot(dpx, r1);
  vec3 grad = sign(det) * (dhx * r1 + dhy * r2);
  // critic p3r1 B#2 (1-px cyan hairline on the moss notches, roots and joint undersides): a height STEP inside one
  // pixel quad tilted the normal ~80\xB0 and that pixel caught the jade sky / water fill as a teal outline. Cap the
  // bump tilt at ~30\xB0 \u2014 the smooth arrises / cushions (small per-pixel gradients) are untouched.
  float gl = length(grad), gMax = abs(det) * 0.58;
  grad *= gMax / max(gl, gMax);
  normal = normalize(abs(det) * normal - grad);
}
#endif`,ar={uMSeed:{value:0}},Ul={camp:17.3,"1-2":29.1,"1-3":41.7,"1-4":53.9};function nr(s){ar.uMSeed.value=Ul[s]??0}var rr=()=>({uMSeed:ar.uMSeed,uMStoneCool:{value:new I(7306874)},uMStoneWarm:{value:new I(8748910)},uMStoneDark:{value:new I(5463639)},uMStoneSlate:{value:new I(6714223)},uMJoint:{value:new I(2760213)},uMMossDk:{value:new I(2771502)},uMMossLit:{value:new I(5470778)},uMRoot:{value:new I(4143665)},uMAlgae:{value:new I(2046502)},uMLichen:{value:new I(12171412)}});var lr=`
float hash12(vec2 p) {
  vec3 p3 = fract(vec3(p.xyx) * 0.1031);
  p3 += dot(p3, p3.yzx + 33.33);
  return fract((p3.x + p3.y) * p3.z);
}
float vnoise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash12(i), hash12(i + vec2(1, 0)), u.x),
             mix(hash12(i + vec2(0, 1)), hash12(i + vec2(1, 1)), u.x), u.y);
}`,Vl=`
varying vec2 vUv;
varying vec3 vN;
varying vec3 vWPos;
#include <fog_pars_vertex>
void main() {
  vUv = uv;
  vec4 world = modelMatrix * vec4(position, 1.0);
  vWPos = world.xyz;
  vN = normalize(mat3(modelMatrix) * normal);
  vec4 mvPosition = viewMatrix * world;
  gl_Position = projectionMatrix * mvPosition;
  #include <fog_vertex>
}`,Il=`
uniform float uTime;
uniform vec2 uSize;
uniform vec3 uCyan;
uniform vec3 uDeep;
uniform vec3 uWhite;
uniform vec3 uShallow;
varying vec2 vUv;
varying vec3 vN;
varying vec3 vWPos;
#include <fog_pars_fragment>
${lr}
void main() {
  float u = vUv.x;
  float v = 1.0 - vUv.y;                  // 0 at the lip -> 1 at the base
  float x = (u - 0.5) * uSize.x;
  float y = v * uSize.y;
  // water accelerates as it falls
  float flow = y + v * v * uSize.y * 0.6 - uTime * 4.2;

  float side = abs(u - 0.5) * 2.0;
  // ragged, flickering side edges (alpha test)
  float en = vnoise(vec2(u * 3.0 + step(0.5, u) * 7.0, flow * 0.45));
  float edgeLimit = 0.80 + 0.2 * en - 0.1 * smoothstep(0.6, 1.0, v) + 0.08 * (1.0 - smoothstep(0.0, 0.15, v));
  if (side > edgeLimit) discard;
  // torn gaps drifting down the sheet (alpha-tested bands)
  float gap = vnoise(vec2(x * 1.1 + 4.0, flow * 0.32));
  float gapMask = smoothstep(0.12, 0.3, v) * (1.0 - smoothstep(0.72, 0.88, v));
  if (gap < 0.2 * gapMask) discard;

  // streaks
  float s1 = vnoise(vec2(x * 3.4, flow * 0.22));
  float s2 = vnoise(vec2(x * 8.0 + 13.0, flow * 0.5));
  float streak = s1 * 0.62 + s2 * 0.38;
  float aa = max(fwidth(streak), 1e-3);
  vec3 col = uCyan;
  col = mix(col, uDeep, (1.0 - smoothstep(0.34 - aa, 0.34 + aa, streak)) * 0.55);
  col = mix(col, uShallow, smoothstep(0.46 - aa, 0.46 + aa, streak) * 0.6);
  col = mix(col, uWhite, smoothstep(0.6 - aa, 0.6 + aa, streak));
  // white rim along the torn edges and around gaps
  col = mix(col, uWhite, smoothstep(edgeLimit - 0.12, edgeLimit - 0.04, side));
  col = mix(col, uWhite, (1.0 - smoothstep(0.2 * gapMask, 0.2 * gapMask + 0.06, gap)) * gapMask);
  // whiter at the lip and churning base
  col = mix(col, uWhite, 1.0 - smoothstep(0.0, 0.12, v));
  col = mix(col, uWhite, smoothstep(0.75, 0.97, v) * smoothstep(0.25, 0.5, streak + 0.1));
  // roundness: darker toward the sides, cool fresnel
  col *= mix(0.84, 1.0, 1.0 - side * side);
  vec3 V = normalize(cameraPosition - vWPos);
  float fres = 1.0 - abs(dot(normalize(vN), V));
  col = mix(col, uShallow, fres * 0.25);

  gl_FragColor = vec4(col, 1.0);
  #include <fog_fragment>
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,jl=`
attribute vec4 aAnim;   // phase, speed, kind (0 lip, 1 bobbing base puff, 2 rising puff), amplitude
uniform float uTime;
varying vec3 vNView;
varying vec3 vViewPos;
#include <fog_pars_vertex>
void main() {
  float ph = aAnim.x, sp = aAnim.y, kind = aAnim.z, amp = aAnim.w;
  vec3 p = position;
  vec3 off = vec3(0.0);
  float k = 1.0;
  if (kind < 0.5) {                    // lip: gentle churn
    k = 1.0 + 0.1 * sin(uTime * sp + ph);
    off.y = 0.04 * sin(uTime * sp * 1.3 + ph * 2.0);
  } else if (kind < 1.5) {             // base: bob + breathe
    k = 1.0 + 0.16 * sin(uTime * sp + ph);
    off.y = amp * 0.22 * sin(uTime * sp * 0.8 + ph * 1.7);
  } else {                             // rising puff: spawn, swell, rise, shrink
    float life = fract(uTime * sp + ph);
    k = sin(life * 3.14159) * (0.7 + 0.3 * life);
    off.y = life * amp;
    off.x = sin(ph * 12.0) * life * 0.35;
  }
  // wobbly silhouette
  p *= k * (1.0 + 0.06 * sin(position.y * 5.0 + uTime * 3.0 + ph));
  vec4 inst = instanceMatrix * vec4(p, 1.0);
  inst.xyz += off;
  vec4 mvPosition = modelViewMatrix * inst;
  vViewPos = -mvPosition.xyz;
  vNView = normalize(normalMatrix * (mat3(instanceMatrix) * normal));
  gl_Position = projectionMatrix * mvPosition;
  #include <fog_vertex>
}`,Yl=`
uniform vec3 uSunDirView;
uniform vec3 uLit;
uniform vec3 uShade;
uniform vec3 uRimCol;
varying vec3 vNView;
varying vec3 vViewPos;
#include <fog_pars_fragment>
void main() {
  vec3 N = normalize(vNView);
  vec3 V = normalize(vViewPos);
  float ndl = dot(N, normalize(uSunDirView));
  float lit = smoothstep(-0.15, 0.35, ndl);
  float up = N.y * 0.5 + 0.5;
  vec3 col = mix(mix(uShade * 0.95, uShade, up), uLit, lit);
  float fres = 1.0 - clamp(dot(N, V), 0.0, 1.0);
  col = mix(col, uRimCol, smoothstep(0.55, 0.9, fres) * smoothstep(-0.2, 0.5, ndl) * 0.8);
  gl_FragColor = vec4(col, 1.0);
  #include <fog_fragment>
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,Kl=`
varying vec2 vUv;
#include <fog_pars_vertex>
void main() {
  vUv = uv * 2.0 - 1.0;
  vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
  gl_Position = projectionMatrix * mvPosition;
  #include <fog_vertex>
}`,$l=`
uniform float uTime;
uniform vec3 uFoam;
uniform vec3 uTint;
varying vec2 vUv;
#include <fog_pars_fragment>
${lr}
void main() {
  float r = length(vUv);
  float a = atan(vUv.y, vUv.x);
  float ring = 0.0;
  for (int i = 0; i < 2; i++) {
    float life = fract(uTime * 0.42 + float(i) * 0.5);
    float wob = (vnoise(vec2(a * 2.5 + float(i) * 9.0, uTime * 0.8)) - 0.5) * 0.12;
    float rad = mix(0.42, 0.96, life) + wob;
    float hw = mix(0.075, 0.012, life);
    float aa = fwidth(r) * 1.2;
    float band = 1.0 - smoothstep(hw - aa, hw + aa, abs(r - rad));
    // break the ring up as it ages
    band *= step(life * 0.75, vnoise(vec2(a * 3.0 + float(i) * 4.0, float(i))));
    ring = max(ring, band);
  }
  // churn disk under the puffs
  float disk = 1.0 - smoothstep(0.3, 0.34, r + (vnoise(vec2(a * 3.0, uTime)) - 0.5) * 0.08);
  float m = max(ring, disk);
  if (m < 0.5) discard;
  vec3 col = mix(uTint, uFoam, m);
  gl_FragColor = vec4(col, 1.0);
  #include <fog_fragment>
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;function ql(s){return function(){s|=0,s=s+1831565813|0;let e=Math.imul(s^s>>>15,1|s);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function Xl(s,e,t){let i=[],n=[],r=[];for(let h=0;h<=48;h++){let c=h/48,f=c*1.03;for(let u=0;u<=12;u++){let p=u/12,d=2*p-1,x=d*.5*s*(1+.14*f),M=-f*e,m=t*Math.sqrt(f)+.18*s*.5*(1-d*d)*(.4+.6*Math.min(1,f*3));i.push(x,M,m),n.push(p,1-c)}}for(let h=0;h<48;h++)for(let c=0;c<12;c++){let f=h*13+c,u=f+1,p=f+12+1,d=p+1;r.push(f,p,u,u,p,d)}let l=new je;return l.setAttribute("position",new Ae(i,3)),l.setAttribute("uv",new Ae(n,2)),l.setIndex(r),l.computeVertexNormals(),l}function cr({width:s=2.2,height:e=8,position:t=new Y,facing:o=new Y(0,0,1),seed:a=1,foamDetail:i=2}={}){let n=ql(a*7919+3),r=new We;r.name="waterfall",r.position.copy(t);let l=o.clone();l.y=0,l.lengthSq()<1e-6&&l.set(0,0,1),l.normalize(),r.quaternion.setFromUnitVectors(new Y(0,0,1),l);let h=Math.min(1.2,.18*e+.2),c={value:0},f=()=>gt.clone(qt.fog),u=new He({name:"PetalwindWaterfall",uniforms:{...f(),uTime:c,uSize:{value:new De(s,e)},uCyan:{value:new I(G.waterMid).lerp(new I(G.waterShallow),.35)},uDeep:{value:new I(G.waterDeep).lerp(new I(G.waterMid),.35)},uShallow:{value:new I(G.waterShallow)},uWhite:{value:new I(G.waterFoam)}},vertexShader:Vl,fragmentShader:Il,side:tt,fog:!0}),p=new Te(Xl(s,e,h),u);p.name="waterfallRibbon",r.add(p);let d=[],x=Math.max(4,Math.round(s/.38));for(let U=0;U<x;U++){let ae=x===1?.5:U/(x-1),ie=(ae-.5)*s*.98,C=.26+.1*n()+.08*(1-Math.abs(ae-.5)*2);d.push({p:[ie,.02+.05*n(),.12+.08*n()],s:[C*1.15,C*.8,C],anim:[n()*6.28,2+n()*1.5,0,0]})}let M=h+.05,m=Math.max(7,Math.round(s*4.5));for(let U=0;U<m;U++){let ae=U/m*Math.PI*2+n()*.5,ie=(.35+.35*n())*s*.55,C=(.34+.3*n())*Math.min(1.4,.55+s*.25);d.push({p:[Math.cos(ae)*ie*1.2,-e+.05+.1*n(),M+Math.sin(ae)*ie*.6],s:[C,C*.9,C],anim:[n()*6.28,1.6+n()*1.4,1,1]})}d.push({p:[0,-e+.1,M],s:[s*.38,s*.3,s*.32],anim:[0,1.8,1,.6]});let v=Math.max(5,Math.round(s*3));for(let U=0;U<v;U++){let ae=(.22+.2*n())*Math.min(1.4,.55+s*.25);d.push({p:[(n()-.5)*s*.9,-e+.25,M+(n()-.3)*.5],s:[ae,ae,ae],anim:[U/v+n()*.1,.45+n()*.25,2,.9+n()*.8]})}let g=new Ka(1,i),b=new Float32Array(d.length*4);d.forEach((U,ae)=>b.set(U.anim,ae*4)),g.setAttribute("aAnim",new vs(b,4));let y=new He({name:"PetalwindFoamPuffs",uniforms:{...f(),uTime:c,uSunDirView:ze.uSunDirView,uLit:{value:new I(G.waterFoam)},uShade:{value:new I(G.cloudShade).lerp(new I(G.waterShallow),.35)},uRimCol:{value:new I(G.cloudRim)}},vertexShader:jl,fragmentShader:Yl,fog:!0}),z=new at(g,y,d.length);z.name="waterfallFoam";let E=new qe,H=new st;d.forEach((U,ae)=>{E.compose(new Y(...U.p),H,new Y(...U.s)),z.setMatrixAt(ae,E)}),z.instanceMatrix.needsUpdate=!0,z.computeBoundingSphere(),z.boundingSphere.radius+=2.5,r.add(z);let D=s*1.25+.6,L=new Ze(D*2,D*2);L.rotateX(-Math.PI/2);let _=new He({name:"PetalwindSplash",uniforms:{...f(),uTime:c,uFoam:{value:new I(G.waterFoam)},uTint:{value:new I(G.caustic)}},vertexShader:Kl,fragmentShader:$l,fog:!0,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4}),W=new Te(L,_);return W.name="waterfallSplash",W.position.set(0,-e+.1,M),r.add(W),{group:r,update(U){c.value=U}}}var hr=["fog_pars_vertex","fog_vertex","fog_pars_fragment","fog_fragment"],Co=null;function ur(s={}){let e=s.waterY??-3.2,t=(s.sun??vt).clone().normalize();if(!Co){Co={};for(let a of hr)Co[a]=_t[a]}let o=`
#define JF_BASE_Y ${e.toFixed(3)}
#define JF_FALL ${(s.falloff??.075).toFixed(4)}
#define JF_TOP ${(s.top??.5).toFixed(3)}
#define JF_MAX ${(s.max??.93).toFixed(3)}
#define JF_WARM ${(s.warm??.85).toFixed(3)}
#define JF_SUN vec3(${t.x.toFixed(4)}, ${t.y.toFixed(4)}, ${t.z.toFixed(4)})
#define JF_WARM_COL ${Wi(Bi(s.warmCol??Re.fogWarm))}
#define JF_MID_COL ${Wi(Bi(s.midCol??Re.fogMid))}
#define JF_COOL_NEAR ${(s.coolRange?.[0]??45).toFixed(1)}
#define JF_COOL_FAR ${(s.coolRange?.[1]??150).toFixed(1)}
`;return _t.fog_pars_vertex=`
#ifdef USE_FOG
  varying float vFogDepth;
  varying vec3 vFogWorld;
#endif`,_t.fog_vertex=`
#ifdef USE_FOG
  vFogDepth = - mvPosition.z;
  vFogWorld = transpose(mat3(viewMatrix)) * (mvPosition.xyz - viewMatrix[3].xyz);
#endif`,_t.fog_pars_fragment=`
#ifdef USE_FOG
  uniform vec3 fogColor;
  varying float vFogDepth;
  varying vec3 vFogWorld;
  #ifdef FOG_EXP2
    uniform float fogDensity;
  #else
    uniform float fogNear;
    uniform float fogFar;
  #endif
${o}
  // fog amount + colour for a world point seen from the camera (also used by env shaders directly)
  float jfAmount(vec3 wp, float depth) {
  #ifdef FOG_EXP2
    float d = 1.0 - exp(-fogDensity * fogDensity * depth * depth);
  #else
    float x = max(depth - fogNear, 0.0) * 2.2 / max(fogFar - fogNear, 1.0);
    float d = 1.0 - exp(-x * sqrt(x));   // slow start (midground stays saturated), strong far haze
  #endif
    float h = exp(-max(wp.y - JF_BASE_Y, 0.0) * JF_FALL);
    return min(d * mix(JF_TOP, 1.0, h), JF_MAX);
  }
  vec3 jfColor(vec3 wp) {
    vec3 dv = wp - cameraPosition;
    float dist = length(dv);
    vec3 v = dv / max(dist, 1e-4);
    float s = max(dot(v, JF_SUN), 0.0);
    // gold ONLY in a cone around the visual sun (critic r3 #5: the whole basin had turned sepia)
    float w = (pow(s, 14.0) * 0.4 + pow(s, 48.0) * 0.6) * JF_WARM;
    // cool colour script: deep teal in-scatter at mid distance -> pale jade haze far away
    vec3 mid = linearToOutputTexel(vec4(JF_MID_COL, 1.0)).rgb;
    vec3 cool = mix(mid, fogColor, smoothstep(JF_COOL_NEAR, JF_COOL_FAR, dist));
    vec3 warm = linearToOutputTexel(vec4(JF_WARM_COL, 1.0)).rgb;
    return mix(cool, warm, clamp(w, 0.0, 1.0));
  }
#endif`,_t.fog_fragment=`
#ifdef USE_FOG
  gl_FragColor.rgb = mix(gl_FragColor.rgb, jfColor(vFogWorld), jfAmount(vFogWorld, vFogDepth));
#endif`,{uninstall:sa}}function sa(){if(Co){for(let s of hr)_t[s]=Co[s];Co=null}}var Jl=`
varying vec3 vDir;
#include <fog_pars_vertex>
void main() {
  vDir = position;
  vec4 wp = vec4(cameraPosition + position, 1.0);
  vec4 mvPosition = viewMatrix * wp;
  gl_Position = projectionMatrix * mvPosition;
  gl_Position.z = gl_Position.w * 0.99999;
#ifdef USE_FOG
  vFogDepth = 1000.0; vFogWorld = wp.xyz;
#endif
}`,Zl=`
uniform vec3 uZenith, uMid, uHorizon, uWarm, uWarmHi, uCoolLo, uCoolHi, uSunCore, uSunGlow, uCloudLit, uCloudShade;
uniform vec3 uSun;
uniform float uTime, uClouds, uRidge, uSunCone;
varying vec3 vDir;
#include <fog_pars_fragment>
${rt}
vec3 screen(vec3 a, vec3 b) { return 1.0 - (1.0 - a) * (1.0 - b); }
void main() {
  vec3 d = normalize(vDir);
  float h = d.y, hp = max(h, 0.0);
  float s = dot(d, uSun);
  // --- base gradient: hot gold on the sun side (upper-left) \u2192 cool jade-grey on the right (critic r2 #7)
  // (critic r3 #5: the gold used to reach past the middle of the frame -> sepia; now it lives in the left third)
  float side = smoothstep(0.08, -0.38, d.x);                      // 1 = left (sun side), 0 = right
  // (early-b6) uSunCone (0 everywhere but 1-4's gorge) keeps the sky's warmth \u2014 the sun side, the hot horizon band, the
  // glow's wide terms \u2014 within \u2248 25\xB0 of the sun; beyond it the air is the cool gradient
  float a = acos(clamp(s, -1.0, 1.0));
  float cone = mix(1.0, 1.0 - smoothstep(0.3, 0.55, a), uSunCone);
  side *= cone;
  vec3 warmG = mix(uWarm, uWarmHi, smoothstep(0.0, 0.3, hp));
  vec3 coolG = mix(uCoolLo, uCoolHi, smoothstep(0.0, 0.3, hp));
  vec3 col = mix(coolG, warmG, side * side * (3.0 - 2.0 * side));
  col = mix(col, uZenith, smoothstep(0.25, 0.8, hp) * 0.7);
  // hot band just above the horizon under the sun
  float az = dot(normalize(d.xz + 1e-5), normalize(uSun.xz)) * 0.5 + 0.5;
  col = mix(col, screen(col, uSunGlow * 0.55), pow(max(az, 0.0), 10.0) * (1.0 - smoothstep(0.0, 0.25, hp)) * cone);
  // --- clouds: soft painterly bands, lit from the sun side
  if (uClouds > 0.0 && h > 0.0) {
    // critic r4: the old uv (d.xz / (h + 0.12), y \xD7 2.4) smeared the noise into horizontal scanlines near the
    // horizon; now a flatter projection (less stretch), a domain warp and billowy (abs-folded) puffs
    vec2 uv = d.xz / (hp + 0.28);
    uv = vec2(uv.x * 0.8 + uTime * 0.004, uv.y * 1.25);
    uv += (vec2(evn(uv * 1.3 + 3.1), evn(uv * 1.3 + 7.7)) - 0.5) * 0.55;
    float n = efbm(uv * 1.1) * 0.75 + (1.0 - abs(evn(uv * 2.6 + 5.0) * 2.0 - 1.0)) * 0.25;
    vec2 toSun = normalize(uSun.xz / (uSun.y + 0.28) - uv) * 0.09;
    float nl = efbm(uv * 1.1 + toSun) * 0.75 + (1.0 - abs(evn(uv * 2.6 + 5.0 + toSun) * 2.0 - 1.0)) * 0.25;
    float band = smoothstep(0.05, 0.13, hp) * (1.0 - smoothstep(0.22, 0.42, hp));
    float body = smoothstep(0.50, 0.58, n);           // soft painted edge
    float core = smoothstep(0.62, 0.66, n);           // second value step (posterised)
    float lit = clamp((n - nl) * 7.0 + 0.45, 0.0, 1.0);
    vec3 cc = mix(uCloudShade, uCloudLit, lit);
    cc = mix(cc, uCloudLit * 1.03, core * 0.45);
    // clouds share the colour script: cream-gold on the sun side, cool jade-grey away from it
    cc = mix(cc * mix(vec3(0.84, 0.95, 0.97), vec3(0.66, 0.88, 0.96), uSunCone), cc, side);   // (early-b6: cooler under uSunCone)
    float lining = pow(max(s, 0.0), 10.0) * (1.0 - core);
    cc += uSunGlow * lining * 0.9;
    col = mix(col, cc, body * band * mix(0.55 - 0.2 * uSunCone, 0.85, side) * uClouds);
  }
  // --- sun: hot core, corona, broad golden glow (screen-blended so it stays luminous)
  float glow = exp(-a / 0.04) * 1.2 + exp(-a / 0.13) * 0.7 + (exp(-a / 0.4) * 0.45 + exp(-a / 1.1) * 0.08) * cone;
  col = screen(col, uSunGlow * clamp(glow, 0.0, 1.0));
  col = mix(col, uSunGlow * 1.25, clamp(exp(-a / 0.035), 0.0, 1.0) * 0.6);
  float aa = max(fwidth(a), 0.001);
  float disk = 1.0 - smoothstep(0.022 - aa, 0.022 + aa, a);
  col = mix(col, uSunCore * 2.2, disk);
  col = mix(col, uSunCore * 1.5, (1.0 - smoothstep(0.022, 0.05, a)) * 0.7);
  col += (eh21(gl_FragCoord.xy) - 0.5) / 255.0;
  gl_FragColor = vec4(col, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
#ifdef USE_FOG
  // melt the horizon into the height-fog colour so the far layers and the sky share one air
  // (only the last few degrees: the visible sky band is ~0\u201310\xB0 high, it must keep its own warm\u2192cool gradient)
  float hz = 1.0 - smoothstep(-0.02, 0.05, h);
  vec3 jf = jfColor(cameraPosition + d * 1000.0);
  gl_FragColor.rgb = mix(gl_FragColor.rgb, jf, hz * 0.6 * (1.0 - disk));
  // distant far-shore forest line in the haze (critic r4: open water ran to a ruler-straight horizon): a ragged
  // silhouette of canopy + emergent crowns from below the horizon to ~1.5\xB0 above it \u2014 where the layer artist's
  // far canopy leaves the lake open, the water now ends against a hazy shore instead of a straight line
  {
    float azA = atan(d.x, -d.z);
    float ridge = -0.004 + 0.009 * efbm(vec2(azA * 7.0, 1.7));
    float lumps = sqrt(evn(vec2(azA * 110.0, 3.0))) * 0.0025 + evn(vec2(azA * 45.0, 5.0)) * 0.003;   // rounded crowns
    float crowns = pow(evn(vec2(azA * 30.0, 8.0)), 5.0) * 0.009;   // a few emergent crowns
    ridge += lumps;
    float top = ridge + crowns;
    float aaT = max(fwidth(h), 0.0006);
    float tree = 1.0 - smoothstep(top - aaT, top + aaT, h);
    float away = 1.0 - pow(max(s, 0.0), 30.0) * 0.6;                      // the sun glare eats it right under the sun
    vec3 treeC = jf * mix(vec3(0.74, 0.85, 0.86), vec3(0.9, 0.93, 0.92), smoothstep(0.0, 0.02, top - h));
    gl_FragColor.rgb = mix(gl_FragColor.rgb, treeC, tree * away * uRidge);
  }
#endif
}`;function fr(s={}){let e=i=>new I(i),t=gt.merge([qt.fog,{uZenith:{value:e(Re.skyZenith)},uMid:{value:e(Re.skyMid)},uHorizon:{value:e(Re.skyHorizon)},uWarm:{value:e(Re.skyWarm)},uWarmHi:{value:e(Re.skyWarmHi)},uCoolLo:{value:e(Re.skyCoolLo)},uCoolHi:{value:e(Re.skyCoolHi)},uSunCore:{value:e(Re.sunCore)},uSunGlow:{value:e(Re.sunGlow)},uCloudLit:{value:e(Re.cloudLit)},uCloudShade:{value:e(Re.cloudShade)},uSun:{value:(s.sun??vt).clone()},uClouds:{value:s.clouds??1},uRidge:{value:s.ridge??1},uSunCone:{value:0}}]);t.uTime=ze.uTime;let o=new He({name:"JungleSky",uniforms:t,vertexShader:Jl,fragmentShader:Zl,side:wo,depthWrite:!1,fog:!0}),a=new Te(new ke(500,40,20),o);return a.name="env-sky",a.renderOrder=1e3,a.frustumCulled=!1,a.matrixAutoUpdate=!1,{mesh:a,uniforms:t,dispose(){a.geometry.dispose(),o.dispose()}}}var Ns=20,ia=20,Os=8,Ql=`
varying vec3 vWPos;
#include <fog_pars_vertex>
void main() {
  vec4 world = modelMatrix * vec4(position, 1.0);
  vWPos = world.xyz;
  vec4 mvPosition = viewMatrix * world;
  gl_Position = projectionMatrix * mvPosition;
  #include <fog_vertex>
}`,ec=`
#define MAX_BOX ${Ns}
#define MAX_CIRC ${ia}
#define MAX_POOLS ${Os}
uniform vec4 uPools[MAX_POOLS];  // god-ray landings: x, z, half width, intensity
uniform int uNPools;
uniform float uTime;
uniform vec4 uBoxes[MAX_BOX];   // x0, z0, x1, z1
uniform float uBoxR[MAX_BOX];   // corner radius
uniform vec4 uCircs[MAX_CIRC];  // x, z, r, kind
uniform int uNBox, uNCirc;
uniform vec3 uDeep, uMid, uShallow, uReflCanopy, uReflMist, uFoam, uSunGlow, uSunCore, uWarmSky;
uniform vec3 uSun;
uniform float uDetail, uLowMist;
uniform vec3 uMistCool, uMistWarm;
varying vec3 vWPos;
#include <fog_pars_fragment>
${rt}
float sminw(float a, float b, float k) { float h = clamp(0.5 + 0.5 * (b - a) / k, 0.0, 1.0); return mix(b, a, h) - k * h * (1.0 - h); }
float boxDist(vec2 p, vec4 b, float r) {
  vec2 c = (b.xy + b.zw) * 0.5, e = (b.zw - b.xy) * 0.5;
  r = min(r, min(e.x, e.y));
  vec2 q = abs(p - c) - (e - r);
  return length(max(q, 0.0)) + min(max(q.x, q.y), 0.0) - r;
}
// returns x = distance to any shore, y = churn weight (waterfall bases)
vec2 shore(vec2 p) {
  float d = 1e4, churn = 0.0;
  for (int i = 0; i < MAX_BOX; i++) { if (i >= uNBox) break; d = sminw(d, boxDist(p, uBoxes[i], uBoxR[i]), 0.35); }
  for (int i = 0; i < MAX_CIRC; i++) {
    if (i >= uNCirc) break;
    vec4 c = uCircs[i];
    float dc = length((p - c.xy) * vec2(1.0, 1.25)) - c.z;
    if (c.w > 0.5) { churn = max(churn, 1.0 - smoothstep(0.0, c.z * 2.2 + 2.0, dc)); d = sminw(d, dc, 0.35); }
    else d = sminw(d, dc + (evn(p * 0.55 + c.xy * 0.37) - 0.5) * min(c.z, 3.0) * 0.45, 0.35);   // never a perfect ellipse
  }
  return vec2(d, churn);
}
vec2 rippleGrad(vec2 p, float t) {
  vec2 g = vec2(0.0), k;
  k = vec2(0.9, 0.35);  g += 0.09 * k * cos(dot(k, p) + t * 1.3);
  k = vec2(-0.45, 1.3); g += 0.07 * k * cos(dot(k, p) + t * 1.7);
  k = vec2(1.9, -0.8);  g += 0.05 * k * cos(dot(k, p) - t * 2.3);
  k = vec2(0.6, 2.6);   g += 0.04 * k * cos(dot(k, p) + t * 2.9);
  k = vec2(-2.7, 1.2);  g += 0.03 * k * cos(dot(k, p) - t * 3.4);
  vec2 q = p * vec2(0.9, 1.6) + vec2(t * 0.15, -t * 0.05);
  g += (vec2(evn(q), evn(q + 17.3)) - 0.5) * 0.12;
  return g;
}
// expanding drip/insect rings on a sparse cell grid
float drips(vec2 p, float t) {
  vec2 cp = p / 3.2;
  vec2 ci = floor(cp);
  vec2 cf = fract(cp);
  float h = eh21(ci + 3.7);
  float period = 3.0 + h * 4.0;
  float ph = fract(t / period + h * 9.1);
  vec2 c0 = 0.25 + 0.5 * eh22(ci + floor(t / period + h * 9.1));
  float r = length((cf - c0) * vec2(1.0, 1.6)) * 3.2;
  float rad = ph * 1.4;
  float ring = smoothstep(0.08, 0.0, abs(r - rad)) * (1.0 - ph) * step(0.45, h);
  return ring;
}
void main() {
  vec2 p = vWPos.xz;
  float t = uTime;
  vec3 toCam = cameraPosition - vWPos;
  float dist = length(toCam);
  vec3 V = toCam / dist;
  float detail = (1.0 - smoothstep(35.0, 110.0, dist)) * uDetail;

  vec2 sh = shore(p);
  float d = sh.x, churn = sh.y;
  float wob = evn(p * 0.6 + vec2(t * 0.2, -t * 0.15)) * 2.0 - 1.0;
  float dw = d + wob * 0.25 + (evn(p * 0.23 + 4.1) - 0.5) * 0.5;   // low-frequency wander: no ruled edges

  // ripples bend the surface; fade with distance (and flatten near foam)
  vec2 g = rippleGrad(p, t) * mix(0.12, 0.32, detail);
  g += (vec2(evn(p * 2.3 + t * 0.6), evn(p * 2.3 - t * 0.5 + 9.0)) - 0.5) * churn * 0.9;
  vec3 N = normalize(vec3(-g.x, 1.0, -g.y));

  // --- body colour: dark jade, shallow teal only in a thin band at the shores
  vec3 col = mix(uShallow, uMid, smoothstep(0.05, 1.6, dw));
  col = mix(col, uDeep, smoothstep(1.2, 7.0, dw));
  col *= 0.9 + 0.2 * evn(p * 0.05 + 3.0);

  // --- planar reflection approximation (no extra pass)
  // near water mirrors the DARK canopy silhouettes standing over it (trunks = vertical streaks, crowns = blobs);
  // only far, grazing water may pick up the pale mist; sky gaps are rare, narrow and warm only near the sun column.
  vec3 R = reflect(-V, N);
  float re = R.y;
#ifdef WATER_LITE
  float trunk = evn(vec2(p.x * 0.35 + R.x * 4.0, p.y * 0.02 + re * 3.0));
#else
  float trunk = efbm3(vec2(p.x * 0.35 + R.x * 4.0, p.y * 0.02 + re * 3.0));
#endif
  vec3 canopy = uReflCanopy * (0.45 + 0.75 * smoothstep(0.35, 0.75, trunk));
  float farW = smoothstep(45.0, 120.0, dist);
  float gaps = smoothstep(0.7, 0.85, evn(vec2(p.x * 0.12 + R.x * 2.0, re * 5.0 + 1.3))) * (0.35 + 0.65 * farW);
  vec2 rxz = normalize(R.xz + 1e-5), sxz = normalize(uSun.xz);
  float sunAz = pow(max(dot(rxz, sxz), 0.0), 120.0);
  canopy = mix(canopy, mix(uReflMist * 0.8, uWarmSky, sunAz), gaps * 0.4);
  vec3 mistR = mix(uReflMist, uWarmSky, sunAz * 0.5);
  vec3 refl = mix(canopy, mistR, (1.0 - smoothstep(0.0, 0.06, re)) * farW);
  float ndv = clamp(dot(N, V), 0.0, 1.0);
  float fres = 0.2 + 0.7 * pow(1.0 - ndv, 4.0);
  col = mix(col, refl, fres);

  // --- dappled canopy light (scrolling leaf-shadow cookie) \u2014 only a gentle warm lift on the near water
  float dap = smoothstep(0.55, 0.75, evn(p * vec2(0.42, 0.7) + vec2(t * 0.03, -t * 0.02)) * 0.7 + evn(p * 1.3 - t * 0.05) * 0.3);
  col += uSunGlow * dap * 0.035 * detail;

  // never lighter than ~0.55 display value outside the glint band / light pools (linear \u2248 0.26)
  {
    float mx = max(col.r, max(col.g, col.b));
    col *= min(1.0, 0.26 / max(mx, 1e-4));
  }

  // --- god-ray light pools (critic r3 #4): NOT a fill \u2014 additive warm light that only rides the ripple crests
  // (so the existing water detail shows through), with a soft, noise-broken edge; the glitter below does the rest
  float pool = 0.0;
  for (int i = 0; i < MAX_POOLS; i++) {
    if (i >= uNPools) break;
    vec4 q = uPools[i];
    vec2 dq = (p - q.xy) / vec2(q.z * 1.25 + 0.4, q.z * 0.7 + 0.8);
    float e = dot(dq, dq) + (efbm3(p * 0.9 + vec2(t * 0.08, 0.0)) - 0.5) * 0.9;
    pool = max(pool, (1.0 - smoothstep(0.2, 1.0, e)) * q.w);
  }
  {
    float crest = smoothstep(0.08, 0.22, dot(g, normalize(vec2(-0.6, 0.8))) + (evn(p * 3.1 - t * 0.4) - 0.5) * 0.18);
    col += uSunCore * pool * (0.008 + 0.06 * crest);   // pale gold on the crests only (tan fill read as sand)
  }

  // --- sun column + glints: narrow and bright under the sun, sparkling inside the light pools
  // (the column is mostly glitter: a continuous band read as a beige plank floor at x6 \u2014 critic r2 #6)
  float column = pow(max(dot(rxz, sxz), 0.0), 900.0) * smoothstep(0.5, 0.05, re);
  float lobe = pow(max(dot(R, uSun), 0.0), 600.0);
  col += uSunGlow * (column * 0.07 + lobe * 0.35);
  {
    vec2 sp = p / vec2(0.55, 0.3);
    vec2 ci = floor(sp), cf = fract(sp) - 0.5;
    float hr = eh21(ci);
    vec2 dd = cf - (eh22(ci + 7.7) - 0.5) * 0.5;
    float tw = pow(max(0.0, sin(t * (1.5 + 2.5 * hr) + hr * 60.0)), 12.0);
    float star = max(0.0, 1.0 - length(dd * vec2(1.0, 2.2)) * 5.0);
    float resolve = smoothstep(2.0, 6.0, 1.0 / max(fwidth(sp.y), 1e-4));
    col += uSunCore * star * tw * resolve * (column * 5.0 + lobe * 3.0 + pool * 1.6 + 0.03 * detail);
  }

  // --- drip rings (near-mid only)
#ifndef WATER_LITE
  float dr = drips(p, t) * detail * smoothstep(0.8, 2.0, dw);
  col = mix(col, uReflMist, dr * 0.35);
#endif

  // --- foam: contact line + broken offshore line + churn at waterfall bases
  float aa = max(fwidth(dw), 1e-3);
  float lap = 0.18 + 0.1 * sin(t * 1.4 + wob * 2.0);
  // contact line: a broken band hugging the (wobbled) footprint, fading under the waterfall churn
  float foamA = (1.0 - smoothstep(lap - aa * 1.5, lap + aa * 1.5 + 0.06, dw)) * smoothstep(-0.45, -0.1, dw);   // a band, never a filled disc
  foamA *= smoothstep(0.34, 0.54, evn(p * 1.6 + vec2(t * 0.12, -t * 0.05)) * 0.75 + evn(p * 4.3 - t * 0.2) * 0.25);
  foamA *= 1.0 - smoothstep(0.12, 0.5, churn);
  foamA *= mix(0.45, 0.7, detail);   // r5: softer (the low-tier ring around islets read as a white outline)
  // offshore ring: faint, only 30-40 % of it survives, dim (never a drawn target outline); none on low
  float foamB = 0.0;
#ifndef WATER_LITE
  float rB = 0.75 + 0.15 * sin(t * 0.9 + p.x * 0.3) + 0.12 * wob;
  foamB = (1.0 - smoothstep(0.05, 0.1 + aa, abs(dw - rB))) * smoothstep(0.6, 0.7, evn(p * 0.8 + vec2(t * 0.1, 0.0)) * 0.7 + evn(p * 2.6 - t * 0.15) * 0.3);
  foamB *= 1.0 - smoothstep(0.1, 0.4, churn);
#endif
  float glow = (1.0 - smoothstep(0.0, 0.9, dw)) * smoothstep(-0.6, 0.0, dw) * 0.22;
  vec2 cp = p * 1.4 + vec2(0.0, t * 0.9);
  float churnN = churn > 0.001 ? efbm3(cp) : 0.0;
  float foamC = smoothstep(0.62 - churn * 0.35, 0.7 - churn * 0.35, churnN) * churn;
  float rings = churn * smoothstep(0.1, 0.0, abs(fract(d * 0.35 - t * 0.35) - 0.5) - 0.38) * 0.7;
  col = mix(col, mix(uShallow, uFoam, 0.4), glow * detail);
  col = mix(col, uFoam * 0.45, foamB * 0.35 * detail);        // \u2264 0.7 display value, 0.35 opacity
  col = mix(col, uFoam * 0.72, foamA);                         // contact line: soft off-white, never a UI stroke
  float foam = clamp(max(foamC, rings), 0.0, 1.0);
  col = mix(col, uFoam, foam * mix(0.55, 0.92, detail));

  // --- mist lying on the water: a continuous view-depth term (replaces the vertical bands: no seams)
  {
    float md = smoothstep(16.0, 85.0, dist);
    float patchy = efbm3(p * vec2(0.045, 0.09) + vec2(t * 0.012, -t * 0.004));
    float m = md * mix(0.35, 1.0, smoothstep(0.3, 0.75, patchy)) * uLowMist;
    vec3 v = -V;
    float s = max(dot(v, uSun), 0.0);
    // gold only right under the sun, and a pale luminous gold-jade, never a tan fill (critic r4: sand reflections)
    float warm = clamp(pow(s, 60.0) * 0.5 + pool * 0.35, 0.0, 1.0);
    col = mix(col, mix(uMistCool, uMistWarm, warm), m);
  }

  gl_FragColor = vec4(col, 1.0);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
#ifdef USE_FOG
  // aerial perspective on the water with a COOLER haze than the air (the warm in-scatter is kept for the air)
  {
    // r3: the cool (distance-graded teal) half of the in-scatter, only a quarter of the warm cone (khaki)
    vec3 coolF = mix(linearToOutputTexel(vec4(JF_MID_COL, 1.0)).rgb, fogColor, smoothstep(45.0, 150.0, vFogDepth));
    // pass2 r2: the near water read as saturated cyan (hue \u2248180\xB0, sat 0.7) \u2014 pull the water's haze toward jade
    coolF *= vec3(0.92, 1.0, 0.82);
    vec3 fc = mix(coolF, jfColor(vFogWorld), 0.12);
    gl_FragColor.rgb = mix(gl_FragColor.rgb, fc, jfAmount(vFogWorld, vFogDepth) * 0.9);
  }
#endif
}`;function pr(s={}){let e=s.waterY??-3.2,t=s.zNear??6,o=s.zFar??-560,a=s.width??1200,i=new Ze(a,t-o,4,8);i.rotateX(-Math.PI/2),i.translate(0,0,(t+o)/2);let n=y=>new I(y),r=[],l=[];for(let y=0;y<Ns;y++)r.push(new Rt(1e5,1e5,1e5,1e5));for(let y=0;y<ia;y++)l.push(new Rt(1e5,1e5,.1,0));let h=gt.merge([qt.fog,{uBoxes:{value:[]},uCircs:{value:[]},uNBox:{value:0},uNCirc:{value:0},uPools:{value:[]},uNPools:{value:0},uDeep:{value:n(Re.waterDeep)},uMid:{value:n(Re.waterMid)},uShallow:{value:n(Re.waterShallow)},uReflCanopy:{value:n(Re.waterReflCanopy)},uReflMist:{value:n(Re.waterReflMist)},uFoam:{value:n(Re.foam)},uSunGlow:{value:n(Re.sunGlow)},uSunCore:{value:n(Re.sunCore)},uWarmSky:{value:n(14673586)},uSun:{value:vt.clone()},uDetail:{value:s.tier==="low"?.6:1},uLowMist:{value:s.lowMist??.3},uMistCool:{value:n(Re.waterMist??Re.mistCool)},uMistWarm:{value:n(14281924)},uBoxR:{value:[]}}]);h.uTime=ze.uTime,h.uBoxes.value=r;let c=new Array(Ns).fill(.3);h.uBoxR.value=c,h.uCircs.value=l;let f=[];for(let y=0;y<Os;y++)f.push(new Rt(1e5,1e5,1,0));h.uPools.value=f;let u=[],p=new He({name:"JungleWater",uniforms:h,vertexShader:Ql,fragmentShader:ec,fog:!0,defines:s.tier==="low"?{WATER_LITE:1}:{}}),d=new Te(i,p);d.name="env-water",d.position.y=e,d.frustumCulled=!1;let x=[],M=[],m=s.tier==="low"?10:Ns,v=s.tier==="low"?10:ia,g=NaN,b={mesh:d,material:p,addShoreBox(y,z,E,H,D=.3){x.push({x0:y,z0:z,x1:E,z1:H,r:D,cx:(y+E)/2}),g=NaN},addShoreCircle(y,z,E,H=0){M.push({x:y,z,r:E,kind:H,cx:y}),g=NaN},setPools(y){u=y.slice(),g=NaN},visiblePools:[],update(y){if(d.position.x=Math.round(y/4)*4,Math.abs(y-g)<1)return;g=y;let z=u.filter(_=>Math.abs(_.x-y)<40+Math.max(0,-_.z)*.75).sort((_,W)=>Math.abs(_.x-y)-Math.abs(W.x-y)).slice(0,Os);for(let _=0;_<Os;_++){let W=z[_];W?f[_].set(W.x,W.z,W.w,W.i):f[_].set(1e5,1e5,1,0)}h.uNPools.value=z.length,b.visiblePools=z;let E=(_,W,U)=>W>y-26-Math.max(0,-U)*.75&&_<y+26+Math.max(0,-U)*.75,H=(_,W)=>Math.abs(_.cx-y)-Math.abs(W.cx-y),D=x.filter(_=>E(_.x0,_.x1,_.z1)).sort(H).slice(0,m);D.forEach((_,W)=>{r[W].set(_.x0,_.z0,_.x1,_.z1),c[W]=_.r}),h.uNBox.value=D.length;let L=M.filter(_=>E(_.x-_.r,_.x+_.r,_.z)).sort(H).slice(0,v);L.forEach((_,W)=>l[W].set(_.x,_.z,_.r,_.kind)),h.uNCirc.value=L.length},dispose(){i.dispose(),p.dispose()}};return b}var Ct=s=>new I(s);function Vs(s,e){let t=s.attributes.position,o=new Float32Array(t.count*3),a=new I;for(let i=0;i<t.count;i++)e(t.getX(i),t.getY(i),t.getZ(i),a),o[i*3]=a.r,o[i*3+1]=a.g,o[i*3+2]=a.b;return s.setAttribute("color",new Me(o,3)),s}function tc(){let t=[0,.02,0],o=[],a=[],i=[];for(let f=0;f<=18;f++){let u=.225+f/18*(Math.PI*2-.45);a.push([Math.cos(u)*.62,.015,Math.sin(u)*.62]),i.push([Math.cos(u),.05+.02*Math.sin(u*5),Math.sin(u)])}for(let f of a)t.push(...f);for(let f of i)t.push(...f);let n=19;for(let f=0;f<18;f++){o.push(0,1+f+1,1+f);let u=1+f,p=1+f+1,d=1+n+f,x=1+n+f+1;o.push(u,p,d,p,x,d)}let r=new je;r.setAttribute("position",new Ae(t,3)),r.setIndex(o),r.computeVertexNormals();let l=Ct(1325602),h=Ct(2841134),c=Ct(5603124);return Vs(r.toNonIndexed(),(f,u,p,d)=>{let x=Math.hypot(f,p),M=Math.atan2(p,f),m=Math.pow(Math.abs(Math.cos(M*4.5)),12);d.copy(h).lerp(c,Math.min(1,x*.8)).lerp(l,m*.35+(x<.1?.5:0))})}function oc(){let s=[],e=new ke(.2,6,4,0,Math.PI*2,0,Math.PI/2);e.scale(.55,1.5,1),e.translate(0,0,.12);for(let r=0;r<2;r++){let l=r?6:8;for(let h=0;h<l;h++){let c=e.clone();c.rotateX(r?-.35:-.9),c.rotateY(h/l*Math.PI*2+r*.3),r&&c.scale(.8,.9,.8),s.push(c.toNonIndexed())}}let t=new ke(.07,6,4);t.translate(0,.08,0),s.push(t.toNonIndexed());for(let r of s)for(let l of Object.keys(r.attributes))l!=="position"&&l!=="normal"&&r.deleteAttribute(l);let o=Pe(s,!1),a=Ct(G.flowerMagenta),i=Ct(G.flowerWhite),n=Ct(G.flowerYellow);return Vs(o,(r,l,h,c)=>{Math.hypot(r,h)<.075&&l>.04?c.copy(n):c.copy(i).lerp(a,Ee.clamp(l/.3,0,1)*.85)})}function sc(){let s=new Wt;s.moveTo(0,0),s.bezierCurveTo(.25,.22,.7,.2,1,0),s.bezierCurveTo(.7,-.2,.25,-.22,0,0);let e=new $t(s,5);return e.rotateX(-Math.PI/2),e.translate(-.5,.01,0),e.computeVertexNormals(),Vs(e.toNonIndexed(),(t,o,a,i)=>i.setRGB(1,1,1).multiplyScalar(.85+.15*(t+.5)))}function ic(){let s=[],e=so(5);for(let n=0;n<9;n++){let r=1.1+e()*1.3,l=.07+e()*.04,h=new Ze(l,r,1,4);h.translate(0,r/2,0);let c=h.attributes.position,f=(e()-.3)*.5;for(let u=0;u<c.count;u++){let p=c.getY(u)/r;c.setX(u,c.getX(u)*(1-p*.9)+f*p*p*r*.5)}h.rotateY(e()*Math.PI),h.translate((e()-.5)*.5,0,(e()-.5)*.4),h.computeVertexNormals(),s.push(h.toNonIndexed())}for(let n of s)for(let r of Object.keys(n.attributes))r!=="position"&&r!=="normal"&&n.deleteAttribute(r);let t=Pe(s,!1),o=Ct(1853994),a=Ct(5016116),i=Ct(13157482);return Vs(t,(n,r,l,h)=>{let c=Math.min(1,r/2.2);h.copy(o).lerp(a,Math.min(1,c*2)).lerp(i,Math.max(0,c-.55)*1.6)})}function Us(s,{amp:e=.05,drift:t=0}={}){let o=Ne(s),a=o.onBeforeCompile;o.onBeforeCompile=n=>{a(n),n.uniforms.uTime=ze.uTime,n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
uniform float uTime;`).replace("#include <project_vertex>",`
vec4 mvPosition = vec4(transformed, 1.0);
#ifdef USE_INSTANCING
  mvPosition = instanceMatrix * mvPosition;
  vec3 ip = instanceMatrix[3].xyz;
  float ph = ip.x * 0.37 + ip.z * 0.61;
  mvPosition.x += sin(uTime * 0.5 + ph) * ${t.toFixed(3)} + sin(uTime * 1.7 + ph * 3.0) * ${e.toFixed(3)} * max(position.y, 0.0);
  mvPosition.z += cos(uTime * 0.4 + ph) * ${(t*.6).toFixed(3)};
  mvPosition.y += sin(uTime * 1.1 + ph * 2.0) * 0.015;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`)};let i=o.customProgramCacheKey();return o.customProgramCacheKey=()=>`${i}-sway-${e}-${t}`,o}function dr(s){let e=s.waterY??-3.2,t=s.tier??"high",o=so(s.seed??11),a=new We;a.name="env-water-dressing";let i=t==="low"?.45:t==="med"?.75:1,n=new qe,r=new st,l=new dt,h=new Y,c=new Y,f=(E,H,D=.4)=>s.boxes.some(L=>E>L.x0-D&&E<L.x1+D&&H>L.z0-D&&H<L.z1+D)||s.circles.some(L=>Math.hypot(E-L.x,H-L.z)<L.r+D+(L.kind?2.5:0)),u=[],p=[],d=Math.round((s.xMax-s.xMin)/9*i),x=[...s.boxes.map(E=>({x:E.x0+o()*(E.x1-E.x0),z:E.z0-1.2-o()*1.5})),...s.circles.filter(E=>!E.kind).map(E=>({x:E.x+(o()-.5)*E.r*2,z:E.z+E.r+.8}))];for(let E=0;E<d;E++){let H=x.length&&o()<.7?x[Math.floor(o()*x.length)]:null,D=H?H.x:s.xMin+o()*(s.xMax-s.xMin),L=H?H.z:-4-Math.pow(o(),1.4)*26,_=3+Math.floor(o()*9);for(let W=0;W<_;W++){let U=D+(o()-.5)*3.2,ae=L+(o()-.5)*2.2;if(f(U,ae))continue;let ie=.28+Math.pow(o(),2)*.55;u.push({x:U,z:ae,s:ie,ry:o()*Math.PI*2}),o()<.12&&p.push({x:U+.05,z:ae,s:.8+o()*.5})}}let M=new at(tc(),Us({vertexColors:!0,rim:.12,sheen:.18,spec:.1},{amp:0,drift:.02}),u.length),m=[16777215,14213320,12108968,13215114,10464908].map(Ct);if(u.forEach((E,H)=>{l.set((o()-.5)*.06,E.ry,(o()-.5)*.06),r.setFromEuler(l),n.compose(c.set(E.x,e+.01+H*4e-4,E.z),r,h.set(E.s,E.s,E.s)),M.setMatrixAt(H,n),M.setColorAt(H,m[o()<.5?0:1+Math.floor(o()*4)])}),M.receiveShadow=!0,a.add(M),p.length){let E=new at(oc(),Us({vertexColors:!0,rim:.7,sheen:.1,emissive:3803680,emissiveIntensity:.25},{amp:0,drift:.02}),p.length);p.forEach((H,D)=>{l.set(0,o()*6.28,0),r.setFromEuler(l),n.compose(c.set(H.x,e+.03,H.z),r,h.setScalar(H.s)),E.setMatrixAt(D,n)}),a.add(E)}let v=Math.round((s.xMax-s.xMin)*1.4*i),g=[14263361,12083502,10274122,7313978,14729312].map(Ct),b=new at(sc(),Us({vertexColors:!0,rim:.3,sheen:.2},{amp:0,drift:.35}),v),y=0;for(let E=0;E<v;E++){let H=s.xMin+o()*(s.xMax-s.xMin),D=-3.2-Math.pow(o(),1.2)*30;if(f(H,D,.2))continue;l.set(0,o()*Math.PI*2,0),r.setFromEuler(l);let L=.18+o()*.22;n.compose(c.set(H,e+.012,D),r,h.set(L,L,L)),b.setMatrixAt(y,n),b.setColorAt(y,g[Math.floor(o()*g.length)]),y++}b.count=y,a.add(b);let z=[];for(let E of s.boxes){let H=Math.max(1,Math.round((E.x1-E.x0)*.5*i));for(let D=0;D<H;D++)o()<.8&&z.push({x:E.x0+o()*(E.x1-E.x0),z:E.z0-.35-o()*.7,s:.6+o()*.6})}for(let E of s.circles){if(E.kind)continue;let H=Math.round(2*i+o()*2);for(let D=0;D<H;D++){let L=o()*Math.PI*2;z.push({x:E.x+Math.cos(L)*(E.r+.3),z:E.z+Math.sin(L)*(E.r+.3),s:.7+o()*.7})}}if(z.length&&s.reeds!==!1){let E=new at(ic(),Us({vertexColors:!0,rim:.6,sheen:.15,side:tt},{amp:.04,drift:0}),z.length);z.forEach((H,D)=>{l.set(0,o()*6.28,0),r.setFromEuler(l),n.compose(c.set(H.x,e-.1,H.z),r,h.set(H.s,H.s*(.8+o()*.5),H.s)),E.setMatrixAt(D,n)}),E.castShadow=!1,a.add(E)}return{group:a,counts:{pads:u.length,lotus:p.length,leaves:y,reeds:z.length},dispose(){a.traverse(E=>{E.isMesh&&(E.geometry.dispose(),E.material.dispose())})}}}var Is=8,ac=`
varying vec3 vWPos;
void main() {
  vec4 w = modelMatrix * vec4(position, 1.0);
  vWPos = w.xyz;
  gl_Position = projectionMatrix * viewMatrix * w;
}`,nc=`
#define MAX_POOLS ${Is}
uniform float uTime, uDensity, uBaseY, uTopY, uSeed, uDrift, uScale, uWater, uBand;
uniform vec3 uCool, uWarm, uSun;
uniform vec4 uPools[MAX_POOLS];   // x, z, half width, intensity (god-ray landings)
uniform int uNPools;
varying vec3 vWPos;
${rt}
void main() {
  float y01 = clamp((vWPos.y - uBaseY) / (uTopY - uBaseY), 0.0, 1.0);
  vec2 q = vec2(vWPos.x * 0.03 * uScale + uTime * uDrift + uSeed, vWPos.y * 0.05 * uScale);
  float n = efbm(q);
  float n2 = evn(vec2(vWPos.x * 0.11 * uScale - uTime * uDrift * 2.3 + uSeed * 3.0, vWPos.y * 0.22 * uScale + uTime * 0.02));
  // billowing top edge: the fade height itself is displaced by noise
  float top = 1.0 - smoothstep(mix(0.15, 0.05, uBand), 0.95, y01 + (n - 0.5) * mix(0.75, 0.9, uBand) + (n2 - 0.5) * 0.18);
  float wisps = mix(0.5, 1.0, smoothstep(0.3, 0.75, n * 0.75 + n2 * 0.4));
  float a = clamp(top * wisps * mix(0.45 + 0.55 * smoothstep(0.0, 0.3, y01), 1.0, uBand), 0.0, 1.0) * uDensity;
  // soft contact with the water: no straight seam where the sheet plane dips under the surface. The fade
  // height is noise-broken so even the (very soft) transition never reads as a ruled line.
  float hw = vWPos.y - uWater;
  a *= smoothstep(0.0, 3.2 + (n - 0.5) * 2.0, hw + (n2 - 0.5) * 0.8);
  // colour: warm toward the sun side of the frame, cool elsewhere
  vec3 v = normalize(vWPos - cameraPosition);
  float s = max(dot(v, uSun), 0.0);
  // gold only in a cone around the sun (critic r3 #5), cool teal-jade everywhere else
  float warm = clamp(pow(s, 24.0) * 0.85 + pow(s, 10.0) * 0.12 + wisps * 0.03 - 0.03, 0.0, 1.0);
  // mist seen against the water stays cool (warm haze over the water read as a beige floor) \u2014 the god-ray
  // landings below still warm it locally
  warm *= mix(0.3, 1.0, smoothstep(-0.14, 0.0, v.y));
  // god-ray landings light the mist they fall through (x distance, rays are slanted slabs)
  float lit = 0.0;
  for (int i = 0; i < MAX_POOLS; i++) {
    if (i >= uNPools) break;
    vec4 p = uPools[i];
    // follow the slanted shaft (tan \u2248 0.45) instead of lighting a round blob around its foot (critic r3 #4)
    float dx = (vWPos.x + (vWPos.y - uWater) * 0.45 - p.x) / (p.z * 1.1 + 0.8);
    lit = max(lit, exp(-dx * dx * 2.5) * p.w * (1.0 - smoothstep(10.0, 24.0, abs(vWPos.z - p.y))));
  }
  // critic r4 (god-ray foot fog): the lit mist only warms, it no longer thickens under the shaft
  warm = clamp(warm + lit * 0.35, 0.0, 1.0);
  vec3 col = mix(uCool, uWarm, warm) * (1.0 + lit * 0.05);
  col *= mix(1.04, 0.92, y01);
  gl_FragColor = vec4(col, a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`,rc=[{z:-34,h:8,d:.12,sc:1.1,dr:.006,tiers:["high"]},{z:-48,h:13,d:.18,sc:.9,dr:-.005,tiers:["low","med","high"]},{z:-76,h:20,d:.27,sc:.7,dr:.004,tiers:["med","high"]},{z:-112,h:30,d:.38,sc:.5,dr:-.003,tiers:["low","med","high"]}],lc=[];function mr(s={}){let e=s.waterY??-3.2,t=s.tier??"high",o=s.camZ??17,a=Math.max(1.6,s.aspect??1.78),i=new We;i.name="env-mist";let n=[],r=f=>new I(f),l=[];for(let f=0;f<Is;f++)l.push(new Rt(1e5,0,1,0));let h={value:0},c=(f,u,p)=>{if(!f.tiers.includes(t))return;let x=(o-f.z)*.3*a*2.4+40,M=e-(p?.15:.6),m=e+f.h,v=new Ze(x,m-M,1,1);v.translate(0,(m+M)/2,0);let g={uTime:ze.uTime,uDensity:{value:f.d*(s.density??1)},uBaseY:{value:M},uTopY:{value:m},uWater:{value:e},uSeed:{value:u*17.3+(p?5.1:0)},uDrift:{value:f.dr},uScale:{value:f.sc},uBand:{value:p?1:0},uCool:{value:r(Re.mistCool)},uWarm:{value:r(Re.mistWarm)},uSun:{value:vt.clone()},uPools:{value:l},uNPools:h},b=new He({name:p?"JungleMistBand":"JungleMist",uniforms:g,vertexShader:ac,fragmentShader:nc,transparent:!0,depthWrite:!1,fog:!1}),y=new Te(v,b);y.position.z=f.z,y.frustumCulled=!1,y.renderOrder=2,y.userData.z=f.z,y.name=p?"env-mist-band":"env-mist-sheet",i.add(y),n.push(y)};return rc.forEach((f,u)=>c(f,u,!1)),lc.forEach((f,u)=>c(f,u,!0)),{group:i,sheets:n,setPools(f){let u=Math.min(Is,f.length);for(let p=0;p<Is;p++)p<u?l[p].set(f[p].x,f[p].z,f[p].w,f[p].i):l[p].set(1e5,0,1,0);h.value=u},update(f){for(let u of n)u.position.x=f},dispose(){for(let f of n)f.geometry.dispose(),f.material.dispose()}}}var cc=`
attribute vec3 aRay;   // seed, intensity, kind (1 = hero)
varying vec2 vUv; varying vec3 vRay; varying vec3 vWPos;
void main() {
  vUv = uv; vRay = aRay;
  vec4 w = modelMatrix * vec4(position, 1.0);
  vWPos = w.xyz;
  gl_Position = projectionMatrix * viewMatrix * w;
}`,hc=`
uniform float uTime, uWaterY, uGain;
uniform vec3 uColor, uHot;
varying vec2 vUv; varying vec3 vRay; varying vec3 vWPos;
${rt}
void main() {
  float seed = vRay.x, hero = step(0.5, vRay.z), farL = step(1.5, vRay.z);   // kind: 0 ambient, 1 hero, 2 landmark
  float x = vUv.x, along = 1.0 - vUv.y;           // along: 0 at the canopy gap, 1 at the landing
  // soft falloff on BOTH edges (critic r3 #7): the centre line wanders a little so no edge is ruled
  float cx = 0.5 + (evn(vec2(along * 2.2 + seed, seed * 1.7)) - 0.5) * 0.14;
  float core = 1.0 - clamp(abs(x - cx) / 0.5, 0.0, 1.0);
  float edge = smoothstep(0.0, 0.85, core);
  edge = edge * edge * (3.0 - 2.0 * edge);
  edge *= edge;
  // the top fades in where the shaft emerges from the canopy (ragged, leaf-broken), never at the frame edge
  float emerge = smoothstep(0.02, 0.38, along + (evn(vec2(x * 5.0 + seed * 9.0, seed)) - 0.5) * 0.22);
  // hero shafts thin out toward their foot too (critic r4: a milky fog veil pooled at the landing)
  float fall = emerge * mix(1.0 - smoothstep(0.55, 1.0, along), 1.0 - smoothstep(0.6, 1.0, along) * 0.6, hero);
  // landmark shafts end in mid-air on the temple: dissolve fully (no glowing blunt end \u2014 critic r3 #7)
  fall *= 1.0 - farL * smoothstep(0.55, 0.98, along + (evn(vec2(x * 4.0 + seed, 7.0)) - 0.5) * 0.25);
  float streak = 0.55 + 0.45 * evn(vec2(x * 6.0 + seed * 13.0, along * 1.2 - uTime * 0.04));
  // dappled: a scrolling leaf-occlusion mask breaks the shaft into beams (lower frequency across, stretched
  // along the light direction), strongest just under the canopy
  float lm = efbm3(vec2(x * 3.2 - uTime * 0.05 + seed * 7.0, along * 1.1 + seed * 3.1 + uTime * 0.02));
  float leaves = mix(1.0, smoothstep(0.28, 0.62, lm), mix(0.75, 0.45, along)) * (0.8 + 0.2 * evn(vec2(x * 2.5 - uTime * 0.18 + seed * 7.0, seed * 3.1 + uTime * 0.05)));
  float flick = 0.82 + 0.18 * sin(uTime * 0.45 + seed * 21.0) * sin(uTime * 0.23 + seed * 5.0);
  float d = distance(cameraPosition, vWPos);
  float distFade = smoothstep(18.0, 27.0, d) * mix(1.0, 0.5, smoothstep(50.0, 150.0, d));
  // foot: the slab plane meets the water in a straight line, so the shaft dissolves over the last ~3 units
  // (noise-broken) instead of brightening there; the landing is drawn by the water's light pool (critic r3 #4)
  float h = vWPos.y - uWaterY;
  float waterFade = smoothstep(0.0, 3.0, h + (evn(vec2(vWPos.x * 0.6 + seed, uTime * 0.05)) - 0.5) * 1.2);
  float spread = mix(1.0, 0.7, along);                // the same light spread over a wider foot is dimmer
  float a = edge * fall * streak * leaves * flick * distFade * waterFade * spread * vRay.y * uGain;
  vec3 col = mix(uColor, uHot, core * core * hero * 0.6);
  gl_FragColor = vec4(col * a, 1.0);
}`,uc=`
attribute vec4 aMote;     // seed, light, size, phase
attribute vec3 aShaft;    // shaft x at y = uWaterY, tan(tilt), half width at that height
uniform float uTime, uPx, uWaterY;
varying float vA;
void main() {
  vec3 p = position;
  float s = aMote.x;
  p.x += sin(uTime * 0.21 + s * 6.0) * 0.45 + sin(uTime * 0.53 + s * 11.0) * 0.12;
  p.y += sin(uTime * 0.17 + s * 3.0) * 0.55 + fract(uTime * 0.012 + s) * 0.6;
  p.z += cos(uTime * 0.19 + s * 5.0) * 0.3;
  // light only while the mote is inside its shaft (it drifts in and out of the light)
  float cx = aShaft.x - (p.y - uWaterY) * aShaft.y;
  float inside = 1.0 - smoothstep(0.55, 1.0, abs(p.x - cx) / max(aShaft.z, 0.2));
  vec4 mv = modelViewMatrix * vec4(p, 1.0);
  gl_Position = projectionMatrix * mv;
  float tw = 0.55 + 0.45 * sin(uTime * (1.3 + fract(s * 7.0) * 2.0) + aMote.w);
  float d = -mv.z;
  vA = aMote.y * tw * inside * smoothstep(18.0, 24.0, d) * (1.0 - smoothstep(60.0, 90.0, d));
  gl_PointSize = uPx * aMote.z * 90.0 / d;
}`,fc=`
uniform vec3 uColor;
varying float vA;
void main() {
  if (vA < 0.01) discard;
  vec2 c = gl_PointCoord - 0.5;
  float r = length(c);
  float a = smoothstep(0.5, 0.0, r);
  a = a * a * vA;
  gl_FragColor = vec4(uColor * a * 1.5, 1.0);
}`;function gr(s){let e=s.tier??"high",t=s.waterY??-3.2,o=s.topY??24,a=so(s.seed??7),i=[],n=()=>.33+a()*.2,r=30,l=s.heroZ??-37,h=(s.gaps??[]).slice().sort((H,D)=>H.x-D.x),c=[];for(let H=s.xMin;H<s.xMax;H+=r){let D=h.filter(L=>L.x>=H&&L.x<H+r).sort((L,_)=>(_.w??3)-(L.w??3));if(D.length){let L=D[0];i.push({x:L.x,z:l-a()*4,w:Math.min(3.6,Math.max(2.2,(L.w??3)*.7)),tilt:n(),inten:L.i??1,seed:a(),hero:!0}),c.push(L.x);let _=D.find(W=>Math.abs(W.x-L.x)>r*.45);_&&a()<.35&&(i.push({x:_.x,z:l-2-a()*4,w:Math.min(2.8,Math.max(1.8,(_.w??3)*.5)),tilt:n(),inten:.6,seed:a(),hero:!0}),c.push(_.x))}else{let L=H+r*(.3+a()*.4);i.push({x:L,z:l-a()*4,w:2.4+a()*1.2,tilt:n(),inten:.8,seed:a(),hero:!0}),c.push(L)}}for(let H=s.xMin-10;H<s.xMax+10;H+=14+a()*10)c.some(D=>Math.abs(D-H)<9)||i.push({x:H,z:-33-a()*10,w:.8+a()*1.4,tilt:n(),inten:.12+a()*.14,seed:a(),hero:!1});let f=s.avoid??[];if(e!=="low")for(let H=s.xMin-20;H<s.xMax+20;H+=40+a()*24){let D=3+a()*3,L=n(),_=-46-a()*20,W=.16+a()*.12,U=a(),ae=H+(o-t)*Math.tan(L)+D*1.5;f.some(ie=>ae>ie.x0&&H-D<ie.x1)||i.push({x:H,z:_,w:D,tilt:L,inten:W,seed:U,hero:!1})}for(let H of s.landmarks??[]){let D=n(),L=o+14,_=H.y??t+12;i.push({x:H.x-(L-_)*Math.tan(D),z:H.z+4,w:H.w??12,tilt:D,inten:.9,seed:a(),hero:!0,far:!0,top:L,bottom:_-6})}let u=[],p=[],d=[],x=[],M=(H,D,L)=>[H*Math.cos(L)-D*Math.sin(L),H*Math.sin(L)+D*Math.cos(L)],m=[];for(let H of i){let D=H.top??o+(a()-.5)*4,L=H.bottom??t-.2,_=(D-L)/Math.cos(H.tilt),W=H.w*.45,U=H.w*(H.far?1.5:2.1),ae=u.length/3,ie=[[-W/2,0,0,1],[W/2,0,1,1],[-U/2,-_,0,0],[U/2,-_,1,0]];for(let[C,O,F,J]of ie){let[Q,fe]=M(C,O,H.tilt);u.push(H.x+Q,D+fe,H.z),p.push(F,J),d.push(H.seed*10,H.inten,H.far?2:H.hero?1:0)}x.push(ae,ae+2,ae+1,ae+1,ae+2,ae+3),H.top=D,H.L=_,H.landX=H.x+(D-t)*Math.tan(H.tilt),H.wAt=C=>(W+(U-W)*((D-C)/(D-L)))/2,H.hero&&!H.far&&m.push({x:H.landX,z:H.z,w:H.wAt(t),i:H.inten})}let v=new je;v.setAttribute("position",new Ae(u,3)),v.setAttribute("uv",new Ae(p,2)),v.setAttribute("aRay",new Ae(d,3)),v.setIndex(x);let g=new He({name:"JungleRays",vertexShader:cc,fragmentShader:hc,uniforms:{uTime:ze.uTime,uWaterY:{value:t},uGain:{value:e==="low"?.36:.42},uColor:{value:new I(Re.ray)},uHot:{value:new I(16765562)}},transparent:!0,depthWrite:!1,blending:bt,side:tt,fog:!1}),b=new Te(v,g);b.name="env-rays",b.renderOrder=6,b.frustumCulled=!1;let y=new We;y.add(b);let z=null,E=e==="high"?110:e==="med"?60:0;if(E){let H=[],D=[],L=[];for(let U of i)if(!(!U.hero||U.far))for(let ae=0;ae<E*U.inten;ae++){let ie=.2+Math.pow(a(),.7)*.78,C=(a()-.5)*2*Math.pow(a(),.5),[O,F]=M(0,-ie*U.L,U.tilt),J=U.top+F;J<t+.3||(H.push(U.x+O+C*U.wAt(J)*.8,J,U.z+(a()-.5)*2),D.push(a()*100,(1-Math.abs(C)*.6)*U.inten,.5+a()*.9,a()*6.28),L.push(U.landX,Math.tan(U.tilt),U.wAt(J)))}let _=new je;_.setAttribute("position",new Ae(H,3)),_.setAttribute("aMote",new Ae(D,4)),_.setAttribute("aShaft",new Ae(L,3));let W=new He({name:"JungleMotes",vertexShader:uc,fragmentShader:fc,uniforms:{uTime:ze.uTime,uPx:{value:s.pixelRatio??1},uWaterY:{value:t},uColor:{value:new I(Re.mote)}},transparent:!0,depthWrite:!1,blending:bt,fog:!1});z=new xs(_,W),z.name="env-motes",z.frustumCulled=!1,z.renderOrder=7,y.add(z)}return{group:y,shafts:i,rays:b,motes:z,pools:m,setPixelRatio(H){z&&(z.material.uniforms.uPx.value=H)},dispose(){v.dispose(),g.dispose(),z&&(z.geometry.dispose(),z.material.dispose())}}}var vr=`
vec3 wfCap(vec3 c, vec2 cap) {
  float mx = max(c.r, max(c.g, c.b)), mn = min(c.r, min(c.g, c.b));
  float s = mx > 1e-4 ? (mx - mn) / mx : 0.0;
  if (s > cap.y) c = mix(vec3(mx), c, cap.y / s);
  if (mx > cap.x) c *= cap.x / mx;
  return c;
}`,pc=`
varying vec2 vUv;
varying vec3 vWPos;
#include <fog_pars_vertex>
void main() {
  vUv = uv;
  vec4 world = modelMatrix * vec4(position, 1.0);
  vWPos = world.xyz;
  vec4 mvPosition = viewMatrix * world;
  gl_Position = projectionMatrix * mvPosition;
  #include <fog_vertex>
}`,dc=`
uniform float uTime, uSeed;
uniform vec2 uSize, uCap;
uniform vec3 uCore, uStreak, uFoam, uWarm;
varying vec2 vUv;
varying vec3 vWPos;
#include <fog_pars_fragment>
${rt}
${vr}
void main() {
  float u = vUv.x;
  float v = 1.0 - vUv.y;                     // 0 at the lip -> 1 at the impact
  float x = (u - 0.5) * uSize.x;
  float y = v * uSize.y;
  float flow = y * 0.5 + v * v * uSize.y * 0.35 - uTime * 2.6;   // accelerating fall
  float side = abs(u - 0.5) * 2.0;

  // soft feathered sides (wobbling, a little narrower at the lip, spreading at the base)
  float en = evn(vec2(u * 4.0 + step(0.5, u) * 9.0 + uSeed, flow * 0.35));
  float edge = 0.78 + 0.16 * en + 0.06 * smoothstep(0.5, 1.0, v);
  float aa = max(fwidth(side), 1e-3) * 1.5;
  float feather = 1.0 - smoothstep(edge - 0.16 - aa, edge + aa, side);

  // strands: shorter than before (critic r3 #6: the ribbon read as a motion-blurred smear)
  float s1 = evn(vec2(x * 2.2 + uSeed, flow * 0.32));
  float s2 = evn(vec2(x * 6.5 + 13.0 + uSeed, flow * 0.7));
  float streak = s1 * 0.6 + s2 * 0.4;
  float st = smoothstep(0.42, 0.72, streak);

  // STEP BANDS: horizontal break-up fronts scrolling down with the water \u2014 a bright leading edge, then the sheet
  // thins a little behind it. Each front is broken into segments (steps) and only gently bowed, so they read as
  // water tumbling down ledges, never as ladder rungs or diagonal waves.
  float bph = flow * 0.3 + (evn(vec2(x * 0.7 + uSeed, 3.0)) - 0.5) * 0.35;
  float bid = floor(bph);
  float b = fract(bph);
  float seg = smoothstep(0.32, 0.5, evn(vec2(x * 1.6 + bid * 3.7 + uSeed, bid * 1.3)));
  float front = smoothstep(0.0, 0.035, b) * (1.0 - smoothstep(0.035, 0.28, b)) * seg;
  float thin = smoothstep(0.45, 0.95, b) * seg;
  float bandsOn = smoothstep(0.06, 0.16, v) * (1.0 - smoothstep(0.82, 0.95, v));

  // LIP: the water rolls over the rock edge (bright rounded crest), then a darker under-curl just below it
  float lipN = (s2 - 0.5) * 0.02;
  float lip = 1.0 - smoothstep(0.012, 0.05, v + lipN);
  float lipHi = exp(-pow((v + lipN - 0.018) / 0.012, 2.0));
  float underCurl = smoothstep(0.035, 0.06, v + lipN) * (1.0 - smoothstep(0.07, 0.14, v + lipN));

  // colour: dark translucent jade core, pale strands and step fronts; white only at the lip and the impact
  vec3 col = mix(uCore, uStreak, st * 0.75);
  col = mix(col, uStreak * 1.15, front * bandsOn * 0.7);
  col *= 1.0 - thin * bandsOn * 0.12;
  float mid = smoothstep(0.1, 0.3, v) * (1.0 - smoothstep(0.72, 0.9, v));
  col *= mix(1.0, 0.78, mid);                                     // the mid-section is the dimmest part
  col *= 1.0 - underCurl * 0.35;
  float impact = smoothstep(0.8, 0.97, v + (streak - 0.5) * 0.12);
  col = mix(col, uFoam, max(lip * 0.75 + lipHi * 0.25, impact * 0.9));
  // roundness + sun from the upper-left: the left flank catches warm light, the right one falls into shade
  col *= mix(0.74, 1.0, 1.0 - side * side);
  float sunSide = smoothstep(0.1, -0.9, (u - 0.5) * 2.0);
  col = mix(col, col * uWarm * 1.15, sunSide * 0.3);

  // alpha: a darker, more translucent core lets the cliff show through slightly; strands / fronts / lip / impact
  // are denser. Continuous (no holes).
  float a = mix(0.7, 0.92, st);
  a = max(a, front * bandsOn * 0.95);
  a *= 1.0 - thin * bandsOn * 0.12;
  a = max(a, max(lip, impact) * 0.95);
  a *= feather * smoothstep(0.0, 0.012, v) * (1.0 - smoothstep(0.93, 1.0, v) * 0.6);

  gl_FragColor = vec4(col, a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  #include <fog_fragment>
  // cap: the ribbon body stays dim, only the lip and the impact approach the plume's brightness
  gl_FragColor.rgb = wfCap(gl_FragColor.rgb, vec2(mix(uCap.x * 0.84, uCap.x, max(lip, impact)), uCap.y));
}`,mc=`
attribute vec4 aCard;    // corner x (-1..1), corner y (0..1), seed, size scale
attribute vec2 aSize;    // half width, height
varying vec2 vUv;
varying vec2 vCard;
varying vec3 vWPos;
#include <fog_pars_vertex>
void main() {
  vUv = vec2(aCard.x, aCard.y);
  vCard = aCard.zw;
  vec4 w = modelMatrix * vec4(position, 1.0);
  vec4 mvPosition = viewMatrix * w;
  mvPosition.xy += vec2(aCard.x * aSize.x, aCard.y * aSize.y);
  vWPos = (inverse(viewMatrix) * mvPosition).xyz;
  gl_Position = projectionMatrix * mvPosition;
  #include <fog_vertex>
}`,gc=`
uniform float uTime;
uniform vec2 uCap;
uniform vec3 uCool, uWarm, uSpray;
varying vec2 vUv;
varying vec2 vCard;
varying vec3 vWPos;
#include <fog_pars_fragment>
${rt}
${vr}
void main() {
  float seed = vCard.x;
  vec2 p = vUv;                                     // x -1..1, y 0..1 (bottom = water)
  float n = efbm3(vec2(p.x * 1.6 + seed * 7.0, p.y * 1.4 - uTime * 0.22 + seed));
  float n2 = evn(vec2(p.x * 4.0 - uTime * 0.1 + seed * 3.0, p.y * 3.5 - uTime * 0.5));
  // soft dome: wide at the water, billowing, fading upward
  float r = length(vec2(p.x * (1.0 + p.y * 0.2), (p.y - 0.12) * 1.25));
  float body = 1.0 - smoothstep(0.35, 1.0, r + (n - 0.5) * 0.55);
  float a = body * (0.55 + 0.45 * n2) * smoothstep(0.0, 0.08, p.y);
  // spray specks: tiny bright droplets flung up and out, strongest low on the sun side
  vec2 sp = vec2(p.x * 18.0, p.y * 12.0 - uTime * 2.4 - seed * 5.0);
  vec2 ci = floor(sp);
  float h = eh21(ci + seed * 31.0);
  vec2 f = fract(sp) - 0.5 - (eh22(ci) - 0.5) * 0.6;
  float speck = step(0.8, h) * (1.0 - smoothstep(0.05, 0.16, length(f))) * (1.0 - smoothstep(0.1, 0.7, p.y)) * body;
  // colour: cool mist, warm on the sun (left) side and where it is thin, bright spray
  float warm = smoothstep(0.6, -1.0, p.x) * 0.7 + (1.0 - body) * 0.3;
  vec3 col = mix(uCool, uWarm, clamp(warm, 0.0, 1.0));
  col = mix(col, uSpray, body * body * 0.55);        // dense, sunlit core of the plume: whitest part of the fall
  col = mix(col, uSpray, speck);
  a = clamp(a * vCard.y + speck * 0.5, 0.0, 1.0);
  gl_FragColor = vec4(col, a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
  #include <fog_fragment>
  gl_FragColor.rgb = wfCap(gl_FragColor.rgb, uCap);
}`;function vc(s,e,t){let i=[],n=[],r=[];for(let h=0;h<=36;h++){let c=h/36,f=c*1.02;for(let u=0;u<=8;u++){let p=u/8,d=2*p-1;i.push(d*.5*s*(1+.22*f),-f*e,t*Math.sqrt(f)+.16*s*.5*(1-d*d)),n.push(p,1-c)}}for(let h=0;h<36;h++)for(let c=0;c<8;c++){let f=h*9+c,u=f+1,p=f+8+1,d=p+1;r.push(f,p,u,u,p,d)}let l=new je;return l.setAttribute("position",new Ae(i,3)),l.setAttribute("uv",new Ae(n,2)),l.setIndex(r),l.computeBoundingSphere(),l}function xc(s){let e=[],t=[],o=[],a=[];s.forEach((r,l)=>{let h=[[-1,0],[1,0],[-1,1],[1,1]];for(let[f,u]of h)e.push(r.x,r.y,r.z),t.push(f,u,r.seed,r.a),o.push(r.hw,r.h);let c=l*4;a.push(c,c+1,c+2,c+1,c+3,c+2)});let i=new je;i.setAttribute("position",new Ae(e,3)),i.setAttribute("aCard",new Ae(t,4)),i.setAttribute("aSize",new Ae(o,2)),i.setIndex(a);let n=Math.max(...s.map(r=>Math.hypot(r.hw,r.h)))+1;return i.boundingSphere=new No(new Y(0,s[0].y+n*.4,s[0].z),n*1.2),i}function aa(s={}){let e=s.width??4,t=s.height??24,o=s.seed??1,a=new We;a.name="env-waterfall",a.position.copy(s.position??new Y);let i=Math.min(1.4,.05*t+.3),n=M=>new I(M),r=new De(...s.cap??[.85,.5]),l=()=>gt.clone(qt.fog),h=new He({name:"JungleWaterfall",uniforms:{...l(),uTime:ze.uTime,uSeed:{value:o*17.1},uSize:{value:new De(e,t)},uCap:{value:r},uCore:{value:n(3039064)},uStreak:{value:n(10273460)},uFoam:{value:n(15002850)},uWarm:{value:n(16767392)}},vertexShader:pc,fragmentShader:dc,transparent:!0,depthWrite:!1,side:tt,fog:!0}),c=new Te(vc(e,t,i),h);c.name="env-waterfall-ribbon",c.renderOrder=2,a.add(c);let f=-t,u=i+.6,p=[{x:0,y:f-.3,z:u+.4,hw:e*1.35,h:e*1.25,seed:o*1.3,a:.75},{x:-e*.35,y:f-.2,z:u+.9,hw:e*.8,h:e*1.6,seed:o*2.7+5,a:.6},{x:e*.4,y:f-.2,z:u+1.2,hw:e*.65,h:e*1.05,seed:o*3.9+11,a:.5}];s.tier==="low"&&(p.length=1);let d=new He({name:"JungleWaterfallPlume",uniforms:{...l(),uTime:ze.uTime,uCap:{value:new De(.92,.3)},uCool:{value:n(Re.mistCool)},uWarm:{value:n(Re.mistWarm)},uSpray:{value:n(16774364)}},vertexShader:mc,fragmentShader:gc,transparent:!0,depthWrite:!1,fog:!0}),x=new Te(xc(p),d);return x.name="env-waterfall-plume",x.renderOrder=2,a.add(x),{group:a,ribbon:c,plume:x,base:new Y(a.position.x,a.position.y-t,a.position.z+i),update(){},dispose(){c.geometry.dispose(),h.dispose(),x.geometry.dispose(),d.dispose()}}}var yc=1.4,wc=-2.3,xr={rock_mossy_a:.7,rock_mossy_b:.6,ruin_pillar_a:.45,ruin_pillar_b:.6,jungle_tree_giant:1.4,ruin_head:1.1,palm_tree:.2,temple_stepped:4};function bc(s){let e=s.s??1,t=no(s.name)?Yi(s.name):null;if(s.name==="ruin_arch"){let a=t?(t.max.x-t.min.x)/2:2.2,i=t?(t.max.z-t.min.z)/2:.6,n=Math.cos(s.ry??0);return[{x:s.x-(a-i)*e*n,z:s.z,r:i*e*1.05},{x:s.x+(a-i)*e*n,z:s.z,r:i*e*1.05}]}if(s.name==="palm_tree")return[];let o=t?Math.min(Math.min(t.max.x-t.min.x,t.max.z-t.min.z)*.3,(xr[s.name]??1)*1.3):xr[s.name];return o==null?[]:[{x:s.x,z:s.z,r:o*e}]}function Ec(s,e){for(let t of s.children)if(t.name===e.name&&t.visible&&Math.abs(t.position.x-e.x)<.05&&Math.abs(t.position.z-e.z)<.05)return!0;return!1}function yr(s,e,t,o,a=1){let i=so(a*7919+13),n=(t-s)/2,r=(o-e)/2,l=(s+t)/2,h=(e+o)/2,c=n>=r,f=c?n:r,u=Math.max(.4,c?r:n),p=Math.max(1,Math.min(5,Math.round(f/u)+1));if(p===1)return[{x:l,z:h,r:Math.max(n,r)*.95}];let d=[];for(let x=0;x<p;x++){let M=p===1?0:x/(p-1)*2-1,m=M*(f-u*.75)+(i()-.5)*u*.35,v=(i()-.5)*u*.35,g=u*(.85+i()*.3)*(1-Math.abs(M)*.18);d.push(c?{x:l+m,z:h+v,r:g}:{x:l+v,z:h+m,r:g})}return d}var Mc=0;function wr(s){let{scene:e,camera:t}=s,o=s.tier??"high",a=s.waterY??-3.2,i=s.level,n=i?.map,r=n?.w??200,l=(s.sunDir??$o).clone().normalize(),h=[],c=[],f=[],u=F=>(e.add(F),f.push(F),F);ur({waterY:a,sun:vt,top:.42}),c.push(sa);let p=e.fog,d=e.background;e.fog=new gs(Re.fogCool,24,290),e.background=new I(Re.fogCool);let x=s.hemi,M=s.sun,m=!M;x||(x=u(new bs(Re.hemiSky,Re.hemiGround,1.05)),x.name="env-hemi"),x.color.set(Re.hemiSky),x.groundColor.set(Re.hemiGround),x.intensity=1.05;let v=o==="high"?2048:o==="med"?1536:1024;if(m){M=new Es(Re.sunLight,2.75),M.name="env-sun",M.castShadow=!0,M.shadow.mapSize.set(v,v),Object.assign(M.shadow.camera,{left:-16,right:16,top:12,bottom:-10,near:1,far:70}),M.shadow.bias=-6e-4,M.shadow.normalBias=.03,u(M),u(M.target);let F=new Y,J=()=>{s.shadowFocus?F.copy(s.shadowFocus()):Vn(t,F);let Q=32/v,fe=Math.round(F.x/Q)*Q,ne=Math.round(F.y/Q)*Q;M.target.position.set(fe,ne,0),M.position.set(fe+l.x*30,ne+l.y*30,l.z*30)};J(),h.push(J)}if(M.color.set(Re.sunLight),M.intensity=2.75,M.shadow.radius=2,s.visualSunDir?.isVector3&&s.visualSunDir.copy(vt),s.layers&&s.gradeLayerMist!==!1){let F=new Set,J=new I(Re.mistNear),Q=new I(Re.mistMid),fe=new I(Re.mistFar),ne=new Y;s.layers.traverse(de=>{let xe=de.material?.userData?.grade;if(!xe?.uMistColor||F.has(xe))return;F.add(xe),de.getWorldPosition(ne);let R=null;de.isInstancedMesh?(de.boundingSphere||de.computeBoundingSphere(),R=de.boundingSphere):(de.geometry&&!de.geometry.boundingSphere&&de.geometry.computeBoundingSphere(),R=de.geometry?.boundingSphere);let P=R?ne.z+R.center.z:ne.z,j=Ee.smoothstep(-P,14,40),q=Ee.smoothstep(-P,45,110);xe.uMistColor.value.copy(J).lerp(Q,j).lerp(fe,q)})}let g=fr({sun:vt,clouds:o==="low"?0:1});u(g.mesh),c.push(g.dispose);let b=pr({waterY:a,tier:o});u(b.mesh),c.push(b.dispose);let y=[],z=[];if(n){for(let F of Nt(n,Ge.SOLID))F.yBottom===0&&y.push({x0:F.x0-.12,z0:wc-.12,x1:F.x1+.12,z1:yc+.12});for(let F of Nt(n,Ge.STONE))F.yBottom===0&&y.push({x0:F.x0,z0:-.55,x1:F.x1,z1:.55})}for(let F of s.waterfalls??i?.def?.waterfalls??[]){let J=F.w??3,Q=F.z??-30;z.push({x:F.x,z:Q+(s.layers?1.8:.9),r:J*.55,kind:1}),!s.waterfalls&&!s.layers&&z.push(...yr(F.x-J/2-5,Q-7,F.x+J/2+5,Q-.15,99+z.length))}let E=(i?.def?.props??[]).filter(F=>F.y<=a+1.05),H=()=>{for(let F=E.length-1;F>=0;F--){let J=E[F];if(Ec(e,J)){E.splice(F,1);for(let Q of bc(J))z.push(Q),b.addShoreCircle(Q.x,Q.z,Q.r,0)}}};for(let F of y)b.addShoreBox(F.x0,F.z0,F.x1,F.z1,.35);for(let F of z)b.addShoreCircle(F.x,F.z,F.r,F.kind??0);H();let D=0;h.push(()=>{E.length&&D++<600&&D%20===1&&H()});let L=dr({boxes:y,circles:z,xMin:-30,xMax:r+30,waterY:a,tier:o,reeds:s.waterDressing?.reeds??!s.layers});u(L.group),c.push(L.dispose);let _=mr({waterY:a,tier:o,camZ:t.position.z,aspect:t.aspect});u(_.group),c.push(_.dispose);let W=s.landmarks??[{x:r*.88,z:-126,w:12,y:a+16},{x:r*.34,z:-126,w:9,y:a+12}],U=gr({xMin:-20,xMax:r+20,waterY:a,topY:s.rayTopY??(n?n.h+6:24),tier:o,gaps:s.gaps,landmarks:W,avoid:(s.waterfalls??i?.def?.waterfalls??[]).map(F=>({x0:F.x-15,x1:F.x+15})),pixelRatio:s.renderer?.getPixelRatio?.()??1});u(U.group),c.push(U.dispose),b.setPools(o==="low"?[]:U.pools);let ae=[],ie=[];if(e.children.filter(F=>F.name==="waterfall"&&F.visible).forEach((F,J)=>{let Q=F.getObjectByName("waterfallRibbon")?.material?.uniforms?.uSize?.value;if(!Q)return;F.visible=!1,ie.push(F);let fe=aa({width:Q.x,height:Q.y,position:F.position,seed:J+1,tier:o});u(fe.group),ae.push(fe)}),!ae.length&&s.buildWaterfalls)for(let[F,J]of(s.waterfalls??[]).entries()){if(J.h==null||J.y==null)continue;let Q=aa({width:J.w,height:J.h,position:new Y(J.x,J.y,J.z),seed:F+1,tier:o});u(Q.group),ae.push(Q)}c.push(()=>{for(let F of ae)F.dispose();for(let F of ie)F.visible=!0});let C=null,O=()=>{let F=t.position.x;b.update(F),_.update(F),b.visiblePools!==C&&(C=b.visiblePools,_.setPools(C))};return h.push(O),O(),{updaters:h,sun:M,hemi:x,sunDir:l,visualSunDir:vt.clone(),water:b,mist:_,rays:U,sky:g,dressing:L,waterfalls:ae,addShoreBox:(F,J,Q,fe)=>{for(let ne of yr(F,J,Q,fe,++Mc))b.addShoreCircle(ne.x,ne.z,ne.r*.85,0)},addShoreCircle:(F,J,Q)=>b.addShoreCircle(F,J,Q*.8,0),provides:["sky","water","fog","mist","rays","motes","light-grade","waterfalls"],stats:()=>({mistSheets:_.sheets.length,shafts:U.shafts.length,heroShafts:U.shafts.filter(F=>F.hero).length,pools:U.pools.length,waterfalls:ae.length,motes:U.motes?U.motes.geometry.attributes.position.count:0,...L.counts,shoreBoxes:y.length,shoreCircles:z.length}),dispose(){for(let F of f)e.remove(F);for(let F of c)F();m&&M.shadow.map?.dispose(),e.fog=p,e.background=d}}}function Tc(s,e){return e.set(s.position.x,s.position.y-2.2,0)}async function br({scene:s,level:e,camera:t,tier:o="high",waterY:a=-3.2,renderer:i,focus:n}={}){let r=[],l=[],h=[],c=ie=>(s.add(ie),h.push(ie),ie);nr(e?.def?.id);let f=new Y(-.5,.75,.45).normalize(),u=new Y(-.55,.42,-.72).normalize(),p=c(new bs(G.hemiSky,G.hemiGround,1.1)),d=new Es(G.sunLight,2.6);d.name="env-sun",d.castShadow=!0;let x=o==="high"?2048:o==="med"?1536:1024;d.shadow.mapSize.set(x,x),Object.assign(d.shadow.camera,{left:-16,right:16,top:12,bottom:-10,near:1,far:70}),d.shadow.bias=-6e-4,d.shadow.normalBias=.03,c(d),c(d.target);let M=new Y;r.push(()=>{let ie=n?n():Tc(t,M),C=32/x,O=Math.round(ie.x/C)*C,F=Math.round(ie.y/C)*C;d.target.position.set(O,F,0),d.position.set(O+f.x*30,F+f.y*30,f.z*30)}),r.push(()=>{t.updateMatrixWorld(),zs.uBackSunView.value.copy(u).transformDirection(t.matrixWorldInverse)});let m=!1,v=!1,g=await Un({scene:s,level:e,camera:t,tier:o,waterY:a,vault:null});l.push(()=>g.dispose());let b={createWaterfall:cr};b&&g.waterfalls.forEach((ie,C)=>{let O=b.createWaterfall({width:ie.w,height:ie.h,position:new Y(ie.x,ie.y,ie.z),seed:C+1});c(O.group),r.push(F=>O.update(F))});let y={scene:s,camera:t,tier:o,waterY:a,renderer:i,level:e,sunDir:f,visualSunDir:u,sun:d,hemi:p,layers:g.group,waterfalls:g.waterfalls.map(ie=>({x:ie.x,z:ie.z,w:ie.w})),gaps:g.gaps,landmarks:g.landmarks,shadowFocus:n,mistY:g.mistY},z=wr,E=z?await z(y):null;if(E){r.push(...E.updaters??[]),E.dispose&&l.push(E.dispose);for(let ie of g.shore.circles)E.addShoreCircle?.(ie.x,ie.z,ie.r,0);for(let ie of g.shore.boxes)E.addShoreBox?.(ie.x0,ie.z0,ie.x1,ie.z1)}let H=new Set(E?E.provides??["sky","water","fog"]:[]);H.has("fog")||(s.fog=new gs(new I(G.fog).lerp(new I(G.skyHorizon),.3),40,230),s.background=new I(G.skyHorizon)),H.has("sky"),H.has("water");let D=new Set(h);D.add(g.group);let L=io(s,e,Ps,{owned:D});L&&console.info(`[env] graded ${L} background kit props`),ao(s,{owned:D});let _=tr({scene:s,level:e});_.group&&D.add(_.group),l.push(()=>_.dispose()),_.pass();let W=s.onBeforeRender,U=0;s.onBeforeRender=function(...ie){W?.apply(this,ie),U<3&&(U++,_.pass())},l.push(()=>{s.onBeforeRender=W});let ae=0;return r.push(()=>{ae>150||ae++%30===0&&(io(s,e,Ps,{owned:D}),ao(s,{owned:D}),_.pass())}),l.push(Yn),{updaters:r,sunDir:f,visualSunDir:u,sun:d,hemi:p,stats:g.stats,layers:g,atmosphere:E,dispose(){for(let ie of l)try{ie()}catch(C){console.warn("[env] dispose",C)}for(let ie of h)Ds(ie),s.remove(ie)}}}var lt=s=>new I(s),Er=`
varying vec3 vGWPos; varying vec3 vGWNrm;`,Mr=`
uniform vec4 uVault; uniform vec4 uTorch[4];
float gVaultK(vec3 p) {
  if (uVault.w < 0.5) return 0.0;
  return smoothstep(uVault.x - 1.0, uVault.x + uVault.z, p.x) * (1.0 - smoothstep(uVault.y - uVault.z, uVault.y + 1.0, p.x));
}
float gTorchK(vec3 p) {
  float k = 0.0;
  for (int i = 0; i < 4; i++) {
    vec4 t = uTorch[i];
    vec2 d = vec2((p.x - t.x) / 5.5, (p.y - t.y) / 4.0);
    k += t.w * exp(-dot(d, d) * 2.2);
  }
  return min(k, 1.0);
}`,Tr=()=>({uVault:{value:new Rt(0,0,3,0)},uTorch:{value:[0,1,2,3].map(()=>new Rt(0,-99,0,0))}}),Sc=`
// x = F1, y = F2 - F1, z = cell hash
vec3 gVoro(vec2 x) {
  vec2 n = floor(x), f = fract(x);
  float f1 = 8.0, f2 = 8.0, id = 0.0;
  for (int j = -1; j <= 1; j++) for (int i = -1; i <= 1; i++) {
    vec2 g = vec2(float(i), float(j));
    vec2 o = eh22(n + g);
    vec2 r = g + o - f;
    float d = dot(r, r);
    if (d < f1) { f2 = f1; f1 = d; id = eh21(n + g); } else if (d < f2) { f2 = d; }
  }
  return vec3(sqrt(f1), sqrt(f2) - sqrt(f1), id);
}
// grass clumps (p2r4 #1): xy = offset from the point to its clump centre, z = F2 - F1 (crevice), w = clump id
vec4 gClump(vec2 x) {
  vec2 n = floor(x), f = fract(x);
  float f1 = 8.0, f2 = 8.0, id = 0.0; vec2 rr = vec2(0.0);
  for (int j = -1; j <= 1; j++) for (int i = -1; i <= 1; i++) {
    vec2 g = vec2(float(i), float(j));
    vec2 r = g + eh22(n + g) * 0.85 + 0.075 - f;
    float d = dot(r, r);
    if (d < f1) { f2 = f1; f1 = d; id = eh21(n + g + 3.1); rr = r; } else if (d < f2) { f2 = d; }
  }
  return vec4(rr, sqrt(f2) - sqrt(f1), id);
}`;function Sr(s){s.vertexShader=s.vertexShader.replace("#include <common>","#include <common>"+Er).replace("#include <begin_vertex>",`#include <begin_vertex>
  vGWPos = (modelMatrix * vec4(transformed, 1.0)).xyz; vGWNrm = normalize(mat3(modelMatrix) * objectNormal);`),s.fragmentShader=s.fragmentShader.replace("#include <common>","#include <common>"+Er+rt+Sc)}var kr=`
{
  float endF = smoothstep(0.3, 0.7, abs(vGWNrm.x)) * (1.0 - smoothstep(0.45, 0.75, abs(vGWNrm.y)));
  if (endF > 0.001) {
    const vec3 LW = vec3(0.2126, 0.7152, 0.0722);
    vec3 alb = diffuseColor.rgb;
    float la = max(dot(alb, LW), 1e-4);
    float lo = dot(outgoingLight, LW);
    vec3 relit = alb * uEndLight * uEndTint + totalEmissiveRadiance;
    // keep only faces the key really lights (at grazing angles the cyan sheen alone can exceed the target)
    float keep = smoothstep(0.8, 1.05, lo / (la * uEndLight)) * smoothstep(0.05, 0.3, dot(vGWNrm, uKeyW));
    outgoingLight = mix(outgoingLight, mix(relit, outgoingLight, keep), endF);
  }
}`,kc=`
{
  vec3 relitS = gMStone * uEndLight * uEndTint;
  float lr = dot(relitS, vec3(0.2126, 0.7152, 0.0722));
  // p2r5 #2 (critic p2r4: "the joint between the top two courses is one ruler-straight dark band with a continuous
  // lit strip under it across the whole chunk \u2014 reads as a pipe"). Both chamfer facets of a course joint (the
  // down-facing one of the course above, the up-facing ledge of the course below) now sit in ONE shadow family,
  // the ledge no lighter than the groove, and the value of the whole joint is broken ALONG THE RUN: two-scale AO
  // noise per joint row (0.14\u20130.42 of the face), a darker core at the V, deeper at chipped arrises (gMChip), and
  // short worn stretches where the joint has closed up (stone value, never a continuous strip).
  float jRow = floor(vGWPos.y / 1.72 + 0.5);
  float ux = vGWPos.x + vGWPos.z * 0.7;
  float aoR = evn(vec2(ux * 0.6 + jRow * 7.3, jRow * 3.1)) * 0.55 + evn(vec2(ux * 1.8 + jRow * 1.7, 5.0 + jRow)) * 0.3
            + evn(vec2(ux * 5.2, 9.0 + jRow)) * 0.15;
  aoR = smoothstep(0.3, 0.7, aoR);
  float brk = max(smoothstep(0.58, 0.7, evn(vec2(ux * 1.25 + 11.0, jRow * 5.7))), gMBrk * 0.6) * (1.0 - gMChip);
  float core = 1.0 - smoothstep(0.0, 0.1, abs(vGWPos.y - jRow * 1.72));
  // (p2r3: 1.42/0.66 read as a rusty pink smear after the grade; a neutral-warm umber)
  // (early-b3r3, critic early-c2: "a dark horizontal seam through the ground masonry reads as a rendering glitch") the
  // grooved runs of a course joint were near-black bars with pointed ends at phone size: the groove is a mid umber now,
  // its darkest core only where the run is chipped
  vec3 umb = lr * vec3(1.22, 1.0, 0.8) * mix(0.42, 0.7, aoR) * mix(1.0, 0.88, core) * (1.0 - gMChip * 0.5);
  float dn = smoothstep(-0.03, -0.3, gMFacetW.y) * (1.0 - gMMoss);   // (p2r4: facet normal \u2014 only the chamfer, no smudge)
  // (early-b1, critic early-c0 #15: "the underside of the ceiling mass shows a stretched, smeared band lit warm \u2014 a plank
  // in the dark") a flat SOFFIT is not a course chamfer: it keeps its own (sky-less, dark) light, no warm umber relight
  dn *= 1.0 - smoothstep(-0.86, -0.96, gMFacetW.y);
  dn *= mix(0.3, 1.0, smoothstep(3.6, 4.3, vMTop + (vGWPos.y - jRow * 1.72)));   // (early-b5: the two joints under the lip)
  // (early-b5, critic early-c4: "floating dark joint dashes at 1-1 x80") a grooved run's down-facing chamfer is relit at
  // most half way to the umber, and that umber half way to the stone: at phone size the facet no longer reads as a
  // detached dark bar with pointed ends
  outgoingLight = mix(outgoingLight, mix(mix(umb, relitS * 0.72, 0.5), relitS * 0.6, brk), dn * 0.55);
  // the ledge of a recessed course under a proud one sits in its shadow; keyed on the FACET normal (masonryJungle
  // MASONRY_NORMAL): exactly the chamfer / ledge facets, no sliver. The walk top (vMTop < 0.3) is left alone.
  float upF = smoothstep(0.12, 0.3, gMFacetW.y) * step(0.3, vMTop);
  float upL = upF * (1.0 - gMMoss);
  // moss / roots on a ledge sit in the overhang's shade too (lit by the sky alone they read as a pale green strip)
  outgoingLight *= 1.0 - upF * gMMoss * 0.45;
  // p2r4: real ledges collect grit, leaf mould and moss (umber grit / dark moss, the odd bare chip) \u2014 p2r5: in the
  // same shadow family as the groove above (it was ~0.5\u20130.6 of the face: the "lit strip" under the dark band)
  float gN = evn(vec2(vGWPos.x * 1.9 + vGWPos.z * 0.7, vGWPos.y * 1.3 + 5.0));
  float gF = evn(vec2(vGWPos.x * 7.0, vGWPos.y * 3.0 + vGWPos.z * 5.0));
  vec3 grit = lr * mix(vec3(0.52, 0.41, 0.26), vec3(0.3, 0.42, 0.18), smoothstep(0.5, 0.7, gN)) * (0.75 + 0.5 * gF);
  grit *= mix(0.42, 0.8, aoR) * mix(1.0, 0.9, core) * (1.0 - gMChip * 0.6);
  // where the joint has closed up (brk) both facets turn to worn stone together: the dark line is interrupted
  grit = mix(grit, relitS * 0.46 * (0.85 + 0.3 * gF), brk * 0.75);
  // moss tufts squatting on the ledge (ragged, dark, with a lit crown) \u2014 they cross the ledge, breaking the strip
  {
    float ti = floor(ux / 0.75);
    float th = eh21(vec2(ti, jRow * 2.7 + 4.0));
    float tc = (ti + 0.25 + 0.5 * eh21(vec2(ti + 3.0, jRow))) * 0.75;
    float tw = 0.1 + 0.22 * fract(th * 9.1);
    float td = abs(ux - tc) / tw + (evn(vec2(ux * 13.0, vGWPos.z * 13.0 + vGWPos.y * 9.0)) - 0.5) * 0.7;
    float tAA = min(fwidth(td), 0.5);
    float tuft = (1.0 - smoothstep(1.0 - tAA, 1.0 + tAA, td)) * step(th, 0.5);
    vec3 tcol = lr * vec3(0.22, 0.34, 0.16) * (0.7 + 0.6 * (1.0 - smoothstep(0.0, 1.0, td)));
    grit = mix(grit, tcol, tuft * 0.9);
  }
  outgoingLight = mix(outgoingLight, grit, upL * 0.95);
}`,Rc=`
{
  const vec3 LWf = vec3(0.2126, 0.7152, 0.0722);
  vec3 ind = reflectedLight.indirectDiffuse;
  vec3 alb = max(diffuseColor.rgb, vec3(1e-4));
  vec3 indA = alb * (dot(ind, LWf) / max(dot(alb, LWf), 1e-4));
  float face = 1.0 - smoothstep(0.5, 0.8, vGWNrm.y);
  float occ = mix(0.5, 1.0, smoothstep(0.15, 0.6, gMH));
  vec3 ind2 = mix(ind, indA, 0.35) * occ;
  outgoingLight += (ind2 - ind) * face;
}`,Rr={low:2,med:3,high:4},js=null;function na(s={}){let e=JSON.stringify(s);if(js&&js.key===e)return js.mats;let t=s.waterY??-3.2,o=s.zBack??-2.3,a=s.zFront??1.4,i=Ne({vertexColors:!0,rim:.55,sheen:.14,spec:0}),n={uTime:ze.uTime,uGDeep:{value:lt(2518832)},uGMid:{value:lt(5021502)},uGLit:{value:lt(10143318)},uGMoss:{value:lt(2787938)},uGBack:{value:lt(1331263)},uGSkirt:{value:lt(2783804)},uGFlower:{value:lt(G.flowerWhite)},uGFlower2:{value:lt(G.flowerYellow)},uPMossDk:{value:lt(2637606)},uPMossLit:{value:lt(5597498)},uGOlive:{value:lt(5003822)},uGLitter:{value:lt(5785136)},uGLitter2:{value:lt(8745032)},uGSoil:{value:lt(4339242)},uZBack:{value:o},uZFront:{value:a},uSparkle:{value:s.sparkle??1},uDapple:{value:s.dapple??1},uGSat:{value:s.grassSat??.75},uEndLight:{value:(s.endLight??.72)*.9},uEndTint:{value:new Y(1.12,.99,.72)},uKeyW:{value:(s.sunDir??$o).clone().normalize()},uFlagStone:{value:lt(7239538)},uFlagAlgae:{value:lt(3029541)},uFlagWarm:{value:lt(16756838)},...Tr()};i.userData.groundUniforms=n;let r=i.onBeforeCompile;i.onBeforeCompile=u=>{r(u),Object.assign(u.uniforms,n),Sr(u),u.vertexShader=u.vertexShader.replace("#include <common>",`#include <common>
attribute float topDist; varying float vGPad;`).replace("#include <begin_vertex>",`#include <begin_vertex>
  vGPad = topDist;`),u.fragmentShader=u.fragmentShader.replace("#include <common>",`#include <common>
varying float vGPad;`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
if (vGPad < -0.5 && vGWNrm.y > 0.5) normal = normalize(mix(normal, normalize((viewMatrix * vec4(0.0, 1.0, 0.0, 0.0)).xyz), 0.8));`),Ni(u,Rr[s.tier??"high"]??4),u.fragmentShader=u.fragmentShader.replace("#include <common>",`#include <common>
uniform float uTime, uZBack, uZFront, uSparkle, uDapple, uGSat, uEndLight;
uniform vec3 uEndTint, uKeyW;
uniform vec3 uGDeep, uGMid, uGLit, uGMoss, uGBack, uGSkirt, uGFlower, uGFlower2, uGOlive, uGLitter, uGLitter2, uGSoil;
uniform vec3 uPMossDk, uPMossLit, uFlagStone, uFlagAlgae, uFlagWarm;
float lipD0(float z) { return smoothstep(uZFront - 0.5, uZFront + 0.1, z); }
${Mr}`).replace("#include <color_fragment>",`#include <color_fragment>
float gUp = smoothstep(0.45, 0.85, vGWNrm.y);
float gSpark = 0.0;
float gWet = 0.0;
{
  vec2 q = vGWPos.xz * vec2(1.0, 0.55);            // stretched in z: survives the grazing view
  // ---- top: mounded moss/turf height field, bump-lit from the key light (upper-left-front)
#ifdef GROUND_LITE
  vec2 w = vec2(evn(q * 0.7 + 5.2), evn(q * 0.7 + 1.7)) - 0.5;
#else
  vec2 w = vec2(efbm3(q * 0.7 + 5.2), efbm3(q * 0.7 + 1.7)) - 0.5;
#endif
  // p2r4 #1 (critic p2r3: "felt" \u2014 the fbm height field and every patch noise were ~2-9x longer in x than in z
  // on screen, because the gameplay camera sees the strip at ~20\xB0 (z is foreshortened \u22480.33x): horizontal smears).
  // Now everything lives in a space that is ~isotropic on screen (z scaled by 0.38): soft turf mounds bump-lit from
  // the key side, and CELLULAR CLUMPS whose blades each run in the clump's OWN direction (rotated per cell) with a
  // small tint jitter, so no streak direction dominates. (Lit domes per cell read as reptile scales \u2014 rejected.)
  vec2 iq = vec2(vGWPos.x, vGWPos.z * 0.38);                       // ~isotropic on screen
  // soft turf mounds (height field in the isotropic space), bump-lit from the key side
  vec2 hq = iq * 2.3 + w * 1.4;
  float h0 = efbm3(hq);
#ifdef GROUND_LITE
  float bump = 0.5;
#else
  vec2 grad = vec2(efbm3(hq + vec2(0.07, 0.0)) - h0, efbm3(hq + vec2(0.0, 0.07)) - h0) / 0.07;
  float bump = clamp(0.5 + dot(grad, vec2(0.62, -0.5)) * 0.8, 0.0, 1.0);
#endif
  float crown = smoothstep(0.4, 0.7, h0);
  // clumps: each cell has its own blade direction (and a small tint jitter); a dark gap only here and there
  vec2 cq = iq * 6.2 + w * 2.2;
  vec4 ck = gClump(cq);
  float crevice = 1.0 - smoothstep(0.2, 0.42, h0);
  float ca = ck.w * 6.2832;
  vec2 bq = mat2(cos(ca), -sin(ca), sin(ca), cos(ca)) * (cq + ck.w * 13.0);
  vec2 fq = bq * vec2(4.6, 0.6);
  // blade strokes faded to their mean where they would alias (fwidth also spikes on the cell seams)
  float fAA = 1.0 - smoothstep(0.35, 0.8, max(fwidth(fq.x), fwidth(fq.y)));
  float fine = mix(0.5, evn(fq), fAA);
  float fine2 = evn(iq * 3.4 + 7.0 + ck.w * 5.0);
  float mottle = efbm3(vec2(vGWPos.x, vGWPos.z * 0.38) * 0.34 + 3.1);
  vec3 top = mix(uGDeep, uGMid, clamp(crown * 0.4 + bump * 0.55 + fine2 * 0.1 + (ck.w - 0.5) * 0.36 - 0.05, 0.0, 1.0));
  top = mix(top, uGMoss, smoothstep(0.5, 0.72, mottle) * 0.55);
  top = mix(top, uGLit, bump * crown * smoothstep(0.3, 0.85, fine) * (0.45 + 0.4 * smoothstep(0.42, 0.25, mottle)));
  top *= 1.0 - crevice * 0.3;
  top *= 0.8 + fine * 0.4;
  top = mix(top, uGLit * 0.9, smoothstep(0.66, 0.84, fine) * smoothstep(0.35, 0.8, ck.w) * (0.3 + 0.5 * bump) * fAA);   // lit blade tips
  // pass2 r1 #3 \u2014 value structure so the cap reads as a surface, not a flat lime sheet:
  // back edge darker + cooler (volume), broad warm SUNLIT PATCHES (static, large), and a darkening toward the
  // front lip where the turf rolls over the edge
  float back = smoothstep(uZBack + 1.9, uZBack - 0.1, vGWPos.z);
  top = mix(top, uGBack, back * 0.45);
  float sunP = smoothstep(0.5, 0.7, efbm3(vec2(vGWPos.x * 0.16 + 1.3, vGWPos.z * 0.12 + 7.0)));
  top *= mix(vec3(0.9, 0.92, 0.95), vec3(1.16, 1.12, 0.92), sunP);
  // p2r4 #1: darker TRODDEN / SOIL patches (bare umber earth with the clump crowns still poking through) \u2014 the plate
  // gets a second, non-green material; none on the lip (it rolls over the edge as turf)
#ifdef GROUND_LITE
  float soilN = evn(vec2(vGWPos.x * 0.37 + 3.3, vGWPos.z * 0.2 + 8.2));
#else
  float soilN = efbm3(vec2(vGWPos.x * 0.37 + 3.3, vGWPos.z * 0.2 + 8.2));
#endif
  float soil = smoothstep(0.6, 0.74, soilN + (fine2 - 0.5) * 0.14) * (1.0 - lipD0(vGWPos.z)) * (1.0 - crown * 0.55);
  top = mix(top, uGSoil * (0.78 + fine * 0.3 + bump * 0.2), soil * 0.8);
  // p2r3 (critic p2r2 B#4: "flat saturated plate"): broad olive / dry-moss patches that break the single green,
  // and sparse fallen-leaf litter (warm ochre-brown flecks, rotated ellipses, AA'd by their screen footprint) \u2014 the
  // jungle floor reads as a surface with stuff lying on it, and the hue range widens without raising the value
#ifdef GROUND_LITE
  float oliveP = smoothstep(0.46, 0.7, evn(vec2(vGWPos.x * 0.31 + 9.1, vGWPos.z * 0.14 + 2.4)));
#else
  float oliveP = smoothstep(0.46, 0.7, efbm3(vec2(vGWPos.x * 0.31 + 9.1, vGWPos.z * 0.14 + 2.4)));
#endif
  top = mix(top, mix(uGOlive, top, 0.25) * (0.84 + fine * 0.24), oliveP * 0.85 * (1.0 - 0.5 * smoothstep(-0.2, 0.5, vGWPos.z)));
  float drift = smoothstep(0.45, 0.75, evn(vec2(vGWPos.x * 0.45 + 2.2, vGWPos.z * 0.9 + 5.5)));   // litter gathers in drifts
  {
    vec2 lc = vec2(vGWPos.x * 2.3, vGWPos.z * 1.4);
    vec2 lci = floor(lc);
    float lhs = eh21(lci + 63.0);
    vec2 lo = fract(lc) - 0.5 - 0.5 * (eh22(lci + 5.0) - 0.5);
    float la = lhs * 37.0;
    lo = mat2(cos(la), -sin(la), sin(la), cos(la)) * (lo / vec2(2.3, 1.4));
    float ld = length(lo * vec2(1.0, 2.1)) - 0.17 * (0.55 + 0.9 * fract(lhs * 13.0));
    float lAA = max(fwidth(ld), 1e-4);
    float leafM = (1.0 - smoothstep(-lAA, lAA, ld)) * step(0.9 - drift * 0.32, lhs) * (1.0 - back * 0.8) * (1.0 - lipD0(vGWPos.z));
    vec3 lcol = mix(uGLitter, uGLitter2, fract(lhs * 7.3)) * (0.8 + 0.35 * smoothstep(-0.1, 0.1, lo.x + lo.y));
    top = mix(top, lcol, leafM * 0.7);
  }
  // p2r4 #1: only the FRONT THIRD (hero lane \u2192 lip) is the bright plate; the back two thirds recede cooler, greyer
  // and a touch darker (aerial perspective across the 3.7-unit strip reads as depth, and the hero's lane pops)
  float recede = smoothstep(0.1, -1.7, vGWPos.z);
  float lT = dot(top, vec3(0.2126, 0.7152, 0.0722));
  top = mix(top, mix(vec3(lT), top, 0.5) * vec3(0.88, 0.97, 1.05) * 0.86, recede * 0.85);
  float lipD = smoothstep(uZFront - 1.1, uZFront + 0.16, vGWPos.z);
  top *= 1.0 - lipD * lipD * 0.26;
  // tiny clover / flower specks
  vec2 fc = q * vec2(3.0, 1.6);
  vec2 fi = floor(fc);
  float fh = eh21(fi + 41.0);
  float fd = length((fract(fc) - 0.25 - 0.5 * eh22(fi + 9.0)) * vec2(1.0, 1.8));
  float fl = step(0.93, fh) * (1.0 - smoothstep(0.05, 0.085, fd)) * (1.0 - back);
  top = mix(top, mix(uGFlower, uGFlower2, step(0.97, fh)), fl * 0.9);
  // wet-leaf sparkle: sparse twinkling glints
  vec2 sc = q * vec2(5.0, 2.6);
  vec2 si = floor(sc);
  float sh1 = eh21(si + 17.0);
  float sd = length((fract(sc) - 0.5 - 0.35 * (eh22(si) - 0.5)) * vec2(1.0, 1.9));
  float tw = pow(max(0.0, sin(uTime * (1.2 + sh1 * 2.3) + sh1 * 50.0)), 16.0);
  gSpark = step(0.86, sh1) * (1.0 - smoothstep(0.0, 0.08, sd)) * tw * uSparkle * (1.0 - back * 0.7);

  // ---- skirt: hanging moss strands, deepening downward (vertex colour carries the vertical ramp)
  float u = vGWPos.x + vGWPos.z;
  // strand noise faded where it would alias (grazing end skirts: pass2 r1 #5)
  float sAA = 1.0 - smoothstep(0.3, 0.7, fwidth(u * 19.0));
  float strands = evn(vec2(u * 7.0, vGWPos.y * 0.9)) * 0.6 + mix(0.5, evn(vec2(u * 19.0, vGWPos.y * 2.0)), sAA) * 0.4;
  float vramp = clamp(dot(diffuseColor.rgb, vec3(0.3, 0.59, 0.11)) * 2.2, 0.0, 1.0);
  vec3 skirt = mix(uGSkirt * 0.55, uGSkirt * 1.15, vramp);
  skirt *= 0.62 + strands * 0.7;
  // sunlit moss lip right under the cap edge, dark gaps between strands lower down
  float lip = smoothstep(0.5, 0.78, vramp);
  skirt = mix(skirt, uGMid * 1.1, lip * 0.35 * strands);
  skirt = mix(skirt, uGMoss, smoothstep(0.6, 0.8, evn(vec2(u * 2.0, vGWPos.y * 1.5 + 4.0))) * 0.35);

  // dark AO line where the cap slab meets the hanging fringe (terrain tops are integer y, so the depth below the
  // cap is fract(-y)): the slab's underside bevel and the root of the fringe sit in the turf's own shadow
  float dyC = fract(-vGWPos.y);
  float aoN = evn(vec2(u * 3.3, 2.0));
  float capAO = smoothstep(0.15, 0.24, dyC) * (1.0 - smoothstep(0.3 + aoN * 0.08, 0.42 + aoN * 0.12, dyC));
  capAO = max(capAO, (1.0 - smoothstep(-0.55, -0.1, vGWNrm.y)) * 0.8);               // down-facing bevel
  capAO *= (1.0 - gUp) * step(vramp, 0.9);
  skirt *= 1.0 - capAO * 0.55;
  // the slab's front band (just under the rounded edge): darker turf edge, not a bright stripe
  float band = smoothstep(0.06, 0.12, dyC) * (1.0 - smoothstep(0.16, 0.22, dyC));
  skirt = mix(skirt, top * 0.62, band * (1.0 - gUp) * 0.6);
  vec3 g = mix(skirt, top, gUp);
  // overall saturation of the cap (neon lime \u2192 living moss green)
  // (p2r4 #1) the front third (hero lane \u2192 lip) keeps more colour and a touch more light; the back recedes greyer
  float frontT = smoothstep(-0.2, 0.5, vGWPos.z) * gUp;
  g = mix(vec3(dot(g, vec3(0.2126, 0.7152, 0.0722))), g, uGSat * mix(0.9, 1.2, frontT));
  g *= 1.0 + frontT * 0.16;
  // dappled canopy light (drifts slowly; only on the top surface)
  float dap = efbm3(vec2(vGWPos.x * 0.21 + uTime * 0.035, vGWPos.z * 0.09 - uTime * 0.02));   // (p2r4: ~round on screen)
  float dapK = mix(0.84, 1.12, smoothstep(0.38, 0.62, dap));
  g *= mix(1.0, dapK, gUp * uDapple);
  // pass 3 B#1 (critic p2r5: "capless-top moss pads = lime slime \u2014 saturated, glossy lime puddles with a hard drip,
  // the most saturated green on the stair, fighting the coins"). terrain.js marks the pad with topDist \u2264 -1 (-1 at its
  // edge / skirt \u2192 -2 at the centre). The pad drops the turf look (lit lime blades, sparkle) for the curtains' matte
  // OLIVE moss ramp, ~0.7 of the cap's value: small cushion clumps (lit crowns, dark crevices), dry olive patches, a
  // ragged margin of leaf litter and grit where it thins out over the stone, and a dark damp roll-over on its skirt.
  if (vGPad < -0.5) {
    float pE = clamp(-vGPad - 1.0, 0.0, 1.0);
    vec2 pq = vec2(vGWPos.x, vGWPos.z * 0.62);
    vec3 pv = gVoro(pq * 6.5 + w * 1.2);
    float pn = evn(pq * 1.9 + 11.0) * 0.65 + evn(pq * 5.3 + 2.0) * 0.35;
    float crownP = (1.0 - smoothstep(0.08, 0.6, pv.x)) * 0.45 + smoothstep(0.35, 0.8, evn(pq * 9.0 + w * 3.0)) * 0.55;
    vec3 pm = mix(uPMossDk, uPMossLit, clamp(0.18 + crownP * 0.5 + (pv.z - 0.5) * 0.35, 0.0, 1.0));
    pm = mix(pm, pm * vec3(1.12, 1.03, 0.66), smoothstep(0.5, 0.72, pn) * 0.7);          // dry olive / golden patches
    pm *= 1.0 - (1.0 - smoothstep(0.02, 0.12, pv.y)) * 0.16 * (0.5 + evn(pq * 3.0));   // soft crevices between cushions
    // ragged margin: leaf litter / grit flecks where the pad thins out over the stone (plus a few inside it)
    float mar = 1.0 - smoothstep(0.08, 0.34, pE + (evn(pq * 8.0 + 4.0) - 0.5) * 0.24);
    float fleck = smoothstep(0.5, 0.64, evn(pq * 13.0 + 7.0) * 0.7 + evn(pq * 31.0) * 0.3);
    vec3 lit2 = mix(uGLitter, uGSoil, evn(pq * 4.1 + 1.0)) * (0.72 + 0.4 * evn(pq * 27.0 + 9.0));
    pm = mix(pm, lit2, fleck * mix(0.22, 0.85, mar));
    // skirt / roll-over: dark, damp moss
    float sk = 1.0 - smoothstep(0.45, 0.85, vGWNrm.y);
    pm = mix(pm, uPMossDk * (0.5 + 0.2 * pn), sk * 0.85);
    g = pm * mix(1.0, dapK, uDapple * (1.0 - sk));
    gSpark = 0.0;
  }
  // ---- biome 'undercroft': inside the vault the cap is FLAGSTONE \u2014 worn slabs in two rows across the strip, dark olive
  // algae only in the joints, darker wet patches (a sheen, below) \u2014 and its front roll-over is dark wet stone with a
  // thin algae fringe (\u2264 30 % of the curtain); cool, warmed near the torches
  float vK = gVaultK(vGWPos);
  if (vK > 0.001) {
    vec2 fp = vec2(vGWPos.x, vGWPos.z);
    float fRow = floor(fp.y / 1.25);
    float fOff = eh21(vec2(fRow, 4.1)) * 1.7;
    float fu = (fp.x + fOff) / 1.45;
    float fci = floor(fu);
    float fjx = min(fract(fu), 1.0 - fract(fu)) * 1.45, fjz = min(fract(fp.y / 1.25), 1.0 - fract(fp.y / 1.25)) * 1.25;
    float fjd = min(fjx, fjz) + (evn(fp * 3.1) - 0.5) * 0.05;
    float fsh = eh21(vec2(fci, fRow));
    vec3 flag = uFlagStone * (0.78 + 0.32 * fsh) * (0.88 + 0.22 * evn(fp * 2.3 + 7.0));
    flag *= 1.0 - 0.25 * smoothstep(0.08, 0.02, min(fract(fu), 1.0 - fract(fu)) * 1.45 * 0.0 + fjd);   // chamfered arrises
    float fAA = min(fwidth(fjd), 0.1);
    float fJoint = 1.0 - smoothstep(0.025, 0.05 + fAA, fjd);
    flag = mix(flag, uFlagAlgae * (0.75 + 0.45 * evn(fp * 5.0)), fJoint * 0.9);
    float wetP = smoothstep(0.52, 0.74, efbm3(fp * 0.55 + 3.0));
    flag *= 1.0 - 0.2 * wetP;
    flag = mix(flag, flag * vec3(0.85, 0.97, 1.02), 0.6);                  // (cool)
    float fringe = smoothstep(0.55, 0.8, strands) * (1.0 - smoothstep(0.08, 0.3, dyC));
    vec3 fr = mix(uFlagStone * 0.42, uFlagAlgae * 0.75, fringe);
    vec3 fl2 = mix(fr, flag, gUp);
    float tK = gTorchK(vGWPos);
    fl2 *= mix(vec3(1.0), uFlagWarm * 1.35, tK * (0.35 + 0.35 * gUp));
    g = mix(g, fl2, vK);
    gSpark *= 1.0 - vK;
    gWet = vK * gUp * (0.3 + 0.6 * wetP) * (1.0 - fJoint);
  }
  diffuseColor.rgb = g;
}`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance += vec3(1.0, 0.96, 0.82) * gSpark * 0.9;
// (undercroft) the wet flagstones' sheen: a soft highlight of the crack-light / torch across the damp slabs
{
  vec3 hV = normalize(normalize(vViewPosition) * -1.0 + normalize(vec3(-0.35, 0.82, 0.45)));
  totalEmissiveRadiance += vec3(0.62, 0.72, 0.74) * pow(max(dot(normalize(normal), hV), 0.0), 36.0) * gWet * 0.35;
}`).replace("#include <opaque_fragment>",kr+`
#include <opaque_fragment>`)},s.tier==="low"&&(i.defines={GROUND_LITE:1}),i.customProgramCacheKey=()=>`env-grass-v8-${s.tier??"high"}`;let l=Ne({vertexColors:!0,rim:.28,sheen:.1}),h={uTime:ze.uTime,uWaterY:{value:t},uCaustic:{value:lt(14221296)},uDapple:{value:s.dapple??1},uEndLight:{value:s.endLight??.72},uEndTint:{value:new Y(1.15,.985,.68)},uKeyW:{value:(s.sunDir??$o).clone().normalize()},...rr(),...Tr(),uVaultTint:{value:new Y(1,1,.98)},uTorchWarm:{value:lt(16756838)}};l.userData.masonryUniforms=h,l.userData.groundUniforms=h;let c=l.onBeforeCompile;l.onBeforeCompile=u=>{c(u),Object.assign(u.uniforms,h),Sr(u),Ni(u,Rr[s.tier??"high"]??4),u.vertexShader=u.vertexShader.replace("#include <common>","#include <common>"+oa+`
attribute float topDist; attribute float mossK;`).replace("#include <begin_vertex>",`#include <begin_vertex>
  vMWPos = (modelMatrix * vec4(transformed, 1.0)).xyz; vMWNrm = normalize(mat3(modelMatrix) * objectNormal);
  vMTop = topDist; vMMoss = mossK;`),u.fragmentShader=u.fragmentShader.replace("#include <common>",`#include <common>
uniform float uTime, uDapple, uEndLight; uniform vec3 uCaustic, uEndTint, uKeyW;`+oa).replace("void main() {",Mr+`
uniform vec3 uVaultTint, uTorchWarm;
`+or+`
void main() {`).replace("#include <color_fragment>",`#include <color_fragment>
`+sr+`
{
  // biome 'undercroft': the play masonry graded cool, warm on the stone near the torches (top faces most)
  float vKr = gVaultK(vMWPos);
  if (vKr > 0.001) {
    diffuseColor.rgb *= mix(vec3(1.0), uVaultTint, vKr);
    float tKr = gTorchK(vMWPos);
    diffuseColor.rgb *= mix(vec3(1.0), uTorchWarm * 1.3, tKr * vKr * (0.26 + 0.3 * step(0.7, vMWNrm.y)));
    // (early-b3r3, critic early-c2) the play solids' top 1.5 tiles a clear step brighter and warmer than the backdrop wall
    diffuseColor.rgb *= mix(vec3(1.0), vec3(1.2, 1.14, 1.02), vKr * (1.0 - smoothstep(0.4, 1.5, vMTop)));
    // (early-b4, critic early-c3: "at x200 the solid mass and the backdrop wall are the same dark value") every play solid in
    // the vault a clear step (\u2248 +35 %, a touch warmer) over the backdrop wall (whose cool light is brighter since early-b4)
    diffuseColor.rgb *= mix(vec3(1.0), vec3(1.36, 1.3, 1.2), vKr);
  }
}`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
`+ir).replace("#include <alphamap_fragment>",`#include <alphamap_fragment>
float rCaus = 0.0;
{
  float hw = vGWPos.y - uWaterY;
  // caustic light bouncing off the water onto the stone
  vec2 cp = vec2(vGWPos.x + vGWPos.z, hw * 2.2) * 1.6;
  cp += 0.3 * vec2(sin(cp.y * 1.3 + uTime * 1.1), cos(cp.x * 1.1 - uTime * 0.9));
  vec3 cv = gVoro(cp + vec2(uTime * 0.25, -uTime * 0.12));
  float line = 1.0 - smoothstep(0.02, 0.12, cv.y);
  rCaus = line * (1.0 - smoothstep(0.1, 1.1, hw)) * step(0.0, hw) * (1.0 - smoothstep(0.5, 0.9, vGWNrm.y));
  float dap = efbm3(vec2(vGWPos.x * 0.21 + uTime * 0.035, vGWPos.y * 0.3 - uTime * 0.02));
  diffuseColor.rgb *= mix(1.0, mix(0.88, 1.1, smoothstep(0.38, 0.62, dap)), uDapple);
}`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance += uCaustic * rCaus * 0.12;
// (early-b4) in the vault the play solids carry their own lift (a bounce of the torches / shafts): they read a clear
// step over the backdrop wall even where the ceiling shades them from the sun
// (early-b5, critic early-c4: "x50 / x200 lane front faces read milky") on the block faces only (gMH: 0 in a joint), so
// the joints keep their dark
totalEmissiveRadiance += diffuseColor.rgb * vec3(0.2, 0.21, 0.2) * gVaultK(vMWPos) * smoothstep(0.35, 0.75, gMH);`).replace("#include <opaque_fragment>",Rc+kr+kc+`
#include <opaque_fragment>`)},s.tier==="low"&&(l.defines={GROUND_LITE:1}),l.customProgramCacheKey=()=>`env-rock-v11-${s.tier??"high"}`;let f={rock:l,grass:i};return js={key:e,mats:f},f}function _r(s,e=na()){let t=Cs();return s.traverse(o=>{o.isMesh&&(o.material===t.grass?o.material=e.grass:o.material===t.rock&&(o.material=e.rock))}),e}var Ys=1.4,ro=-2.3,lo=-3.2;function _c(s){let e=s>>>0||1;return()=>(e=e*1664525+1013904223>>>0)/4294967296}var ra=24,Cc=24;function Qo(s,e,t=ra,o=.6){let a=new Map;for(let r of s){let l=Math.floor(r.x/t),h=a.get(l);h||a.set(l,h=[]),h.push(r)}let i=new We,n=null;for(let r of a.values()){let l=e(r);n?l.material=n:n=l.material,l.isInstancedMesh&&(l.computeBoundingSphere(),l.boundingSphere.radius+=o),l.matrixAutoUpdate=!1,i.add(l)}return i}function Ac(s,e,t,o,{zNear:a=-6.5,zFar:i=3.8,margin:n=.9}={}){let r=e.clone().normalize(),l=new Y(0,1,0).cross(r).normalize(),h=r.clone().cross(l),c=s.shadow.camera,f=new Y,u=new Y,p=new Y,d="",x=0,M=0,m=.02,v=.02;function g(){let b=t.camera.cam,y=t.camera.focus;b.updateMatrixWorld();let z=1e9,E=-1e9,H=1e9,D=-1e9;for(let W=0;W<4;W++){u.set(W&1?1:-1,W&2?1:-1,.5).unproject(b).sub(b.position).normalize();for(let U of[a,i]){let ae=(U-b.position.z)/u.z;f.copy(b.position).addScaledVector(u,ae).sub(y);let ie=f.dot(l),C=f.dot(h);z=Math.min(z,ie),E=Math.max(E,ie),H=Math.min(H,C),D=Math.max(D,C)}}let L=(E-z)/2+n,_=(D-H)/2+n;x=(z+E)/2,M=(H+D)/2,Object.assign(c,{left:-L,right:L,top:_,bottom:-_,near:1,far:75}),c.updateProjectionMatrix(),m=2*L/o,v=2*_/o}return()=>{let b=t.camera,y=b.focus,z=`${b.dist.toFixed(2)}|${b.cam.aspect.toFixed(3)}`;z!==d&&(d=z,g());let E=Math.round((y.dot(l)+x)/m)*m,H=Math.round((y.dot(h)+M)/v)*v;p.copy(l).multiplyScalar(E).addScaledVector(h,H).addScaledVector(r,y.dot(r)),s.target.position.copy(p),s.position.copy(p).addScaledVector(r,32),s.target.updateMatrixWorld()}}var Hc=new Set(["rock_mossy_a","rock_mossy_b","ruin_pillar_a","ruin_pillar_b","ruin_arch","jungle_tree_giant","ruin_head"]);function zc(s,e,t){let o=[];for(let a of s.props||[]){if(!Hc.has(a.name)||a.y>lo+.2||a.z<-24)continue;let i=a.s??1,n=e?.has(a.name)?t?.assetBounds?.(a.name):null,r=n?n.max.x-n.min.x:1.4,l=n?n.max.z-n.min.z:1.4;if(a.name==="ruin_arch"){let c=r/2,f=l/2,u=Math.cos(a.ry??0);for(let p of[-1,1])o.push({x:a.x+p*(c-f)*i*u,z:a.z,rx:f*i*1.1,rz:f*i*1.1});continue}let h=a.name==="jungle_tree_giant"?1.1*i:Math.min(r,l)*.4*i;o.push({x:a.x,z:a.z,rx:h,rz:h})}return o}async function Cr(s,e,{tier:t}){let o=s.scene,a=e.map,i=_c(e.def.seed??1234),n=[],r=t==="low",l=(e.def.lianas||[]).map(C=>({x:C.x+.5,y0:C.y-C.len-.5,y1:C.y+1})),h=l.length?(C,O,F)=>l.some(J=>Math.abs(C-J.x)<1.5&&O<J.y1&&F>J.y0):void 0,c=Nt(a,Ge.SOLID),f=new We;f.name="terrain";let u=new Map,p=(C,O)=>{let F=Math.floor((C+O)/2/Cc),J=u.get(F);return J||u.set(F,J={rock:[],grass:[],bark:[]}),J};c.forEach((C,O)=>{let F=C.yBottom===0?lo-1.5:C.yBottom,J=_i({x0:C.x0,x1:C.x1,yTop:C.yTop,yBottom:F,z0:ro,z1:Ys,seed:O*3+1,ends:!0,cap:C.topExposed,noVine:h}),Q=p(C.x0,C.x1);Q.rock.push(J.rock),J.grass&&Q.grass.push(J.grass)}),Nt(a,Ge.STONE).forEach((C,O)=>{let F=_i({x0:C.x0+.02,x1:C.x1-.02,yTop:C.yTop,yBottom:C.yBottom,z0:-.55,z1:.55,seed:90+O,cap:!1});p(C.x0,C.x1).rock.push(F.rock)});let d=Cs();for(let C of u.values())for(let[O,F]of[[C.rock,d.rock],[C.grass,d.grass]]){if(!O.length)continue;let J=O.length===1?O[0]:Pe(O,!1);if(O.length>1)for(let fe of O)fe.dispose();J.computeBoundingSphere();let Q=new Te(J,F);Q.castShadow=!0,Q.receiveShadow=!0,Q.matrixAutoUpdate=!1,f.add(Q)}o.add(f),_r(f,na({waterY:lo,tier:t}));let x=[],M=[],m=[],v=[],g=[],b=[];for(let C=0;C<a.w;C++)for(let O=0;O<a.h;O++)a.get(C,O)===Ge.SOLID&&!a.isSolid(C,O+1)&&a.get(C,O+1)!==Ge.ONEWAY&&b.push({tx:C,ty:O+1});let y={push(){}},z=new Set;for(let C of b){let O=C.tx+.5,F=C.ty,J=a.get(C.tx,C.ty)===Ge.SPIKE,Q=z.has(`${C.tx},${C.ty}`),fe=J||Q||a.get(C.tx-1,C.ty)===Ge.SPIKE||a.get(C.tx+1,C.ty)===Ge.SPIKE,ne=J||Q?y:x,de=J?y:g,xe=fe?y:M,R=fe?y:m,P=fe?y:v;if(i()<.9&&ne.push({x:O+(i()-.5)*.8,y:F,z:Ys-.15-i()*.3,s:.8+i()*.6}),i()<.5&&ne.push({x:O+(i()-.5)*.8,y:F,z:ro+.4+i()*1.2,s:.9+i()*.6}),i()<.22&&xe.push({x:O+(i()-.5)*.8,y:F,z:ro+.4+i()*1.4,s:.9+i()*.5}),i()<.35&&R.push({x:O+(i()-.5)*.6,y:F,z:ro+.35+i()*.5,s:1+i()*.8}),i()<.12&&P.push({x:O+(i()-.5)*.6,y:F,z:ro+.25+i()*.3,s:1.1+i()*.9}),i()<.14&&!a.isSolid(C.tx,C.ty-2)){let j={x:O+(i()-.5)*.5,y:C.ty-.15,z:Ys+.12,len:1.2+i()*2.2};(h?.(j.x,j.y-j.len,j.y)?y:de).push(j)}}let E=C=>(r&&C.traverse(O=>{O.castShadow=!1}),C),H=[G.flowerMagenta,G.flowerRed,G.flowerOrange,G.flowerWhite,G.flowerViolet];x.length&&o.add(Qo(x,yn)),M.length&&o.add(E(Qo(M,C=>wn(C,H)))),m.length&&o.add(E(Qo(m,kn))),v.length&&o.add(E(Qo(v,Rn))),g.length&&o.add(E(Qo(g,_n,ra,.2)));let D=a.w,L=await br({scene:o,level:e,camera:s.camera.cam,tier:t,waterY:lo,renderer:s.renderer,focus:()=>s.camera.focus});n.push(...L.updaters),s.sunDir=L.sunDir,s.env=L;let _=L.sun,W=_.shadow.mapSize.x,U=Ac(_,L.sunDir,s,W);if(U(),n.push(U),!r){let C=bn({count:70,area:{x0:-16,x1:16,y0:0,y1:10,z0:-4,z1:4}});C.setPixelRatio(s.renderer.getPixelRatio()),n.push(()=>{C.points.position.x=s.camera.focus.x,C.points.position.y=s.camera.focus.y-4}),o.add(C.points);let O=Cn(4,{x0:4,x1:D-4,y0:2,y1:7,z0:-1.5,z1:1.5});o.add(O.group),n.push(F=>O.update(F))}let ae=L.atmosphere;if(ae){for(let C of c)C.yBottom===0&&ae.addShoreBox?.(C.x0-.3,ro-.3,C.x1+.3,Ys+.3);for(let C of zc(e.def,s.assets,Bs))ae.addShoreCircle?.(C.x,C.z,Math.max(C.rx,C.rz),0)}function ie(C,O){let F=C.clone(),J=F.attributes.position,Q=O.clone().invert(),fe=new Y;F.userData={};for(let ne=0;ne<J.count;ne++)fe.fromBufferAttribute(J,ne).applyMatrix4(O),fe.z>.25&&fe.y>.12&&(fe.y=.12+(fe.y-.12)*.42,fe.applyMatrix4(Q),J.setXYZ(ne,fe.x,fe.y,fe.z));return J.needsUpdate=!0,F.computeBoundingSphere(),F}if(s.assets?.has("rope_bridge_segment")){let C=[];for(let Q=0;Q<a.h;Q++)for(let fe=0;fe<a.w;fe++)a.get(fe,Q)===Ge.ONEWAY&&C.push(fe,Q);let O=s.assets.clone("rope_bridge_segment");O.updateMatrixWorld(!0);let F=new qe,J=new Map;for(let Q=0;Q<C.length;Q+=2){let fe=Math.floor(C[Q]/ra),ne=J.get(fe);ne||J.set(fe,ne=[]),ne.push(C[Q],C[Q+1])}O.traverse(Q=>{if(!Q.isMesh||!C.length)return;let fe=ie(Q.geometry,Q.matrixWorld);for(let ne of J.values()){let de=new at(fe,Q.material,ne.length/2);for(let xe=0;xe<ne.length;xe+=2)de.setMatrixAt(xe/2,F.makeTranslation(ne[xe]+.5,ne[xe+1]+.93,0).multiply(Q.matrixWorld));Q.customDepthMaterial&&(de.customDepthMaterial=Q.customDepthMaterial),de.castShadow=!0,de.receiveShadow=!0,de.computeBoundingSphere(),de.matrixAutoUpdate=!1,o.add(de)}})}if(s.assets&&e.def.props)for(let C of e.def.props){if(!s.assets.has(C.name)||r&&C.hi)continue;let O=s.assets.clone(C.name);O.position.set(C.x,C.y,C.z),O.scale.setScalar(C.s??1),O.rotation.y=C.ry??0,C.z<=(r?ro-1:-8)&&O.traverse(F=>{F.isMesh&&(F.castShadow=!1)}),o.add(O)}return{updaters:n,sun:_}}var Pt=Math.PI/180,Z=Object.freeze({handY:1.95,comOff:1,bodyMid:1.14,rMin:1.1,tipGrip:.1,grabR:.5,gripLo:1,gripHi:2.05,grabSettle:.1,regrabSame:.3,regrabHurt:.6,g:40,thetaMax:60,thetaEntryMax:75,pumpA:13,pumpStartW:.5,pumpDeadX:.2,dampPump:.1,dampIdle:.45,dampSettle:1.6,settleAfter:1.2,settleRamp:.6,climbUp:3.2,slideDown:5.5,climbRunMul:1.5,vertMaxX:.55,tipDropHold:.18,boostVx:1.2,boostVy:5.5,releaseVyMin:10.5,floorK:.55,floorFrom:.2,floorTo:.5,stickPick:.35,releaseGrace:.1,graceMinAmp:15,snapCoyote:.12,dropVxMul:.5,gpLockAfterDrop:.15,bumpRestitution:.35,dismountSpeed:3,dismountGap:.5,freeLenK:.6,freeDamp:2.2,swayDefault:3,swayPeriod:3.2,frayMin:.9,restoreAfter:1,restoreUncoil:.35,camAnchorLift:1,camRevealZoom:1.65,facingTau:1.5,facingFlip:.5,swingMax:60,periodMin:1.4,periodMax:3.2}),wt=(s,e,t)=>s<e?e:s>t?t:s,co=(s,e,t)=>{let o=wt((t-s)/(e-s),0,1);return o*o*(3-2*o)};function ho(s,e,t){let a=1-(.5*(e*t)**2+Z.g*t*(1-Math.cos(s)))/(Z.g*t);return a<=-1?Math.PI:Math.acos(wt(a,-1,1))}function $s(s,e){return Math.sqrt(2*Z.g*e*(1-Math.cos(s)))}function la(s,e,t){return Math.sqrt(Math.max(0,2*Z.g*(Math.cos(s)-Math.cos(e))/t))}function Ar(s,e,t,o){return ho(e,s,t)>o?Math.sign(s)*la(e,o,t):s}function Hr(s){return 2*Math.PI*Math.sqrt((s-Z.tipGrip+Z.comOff)/Z.g)}function zr(s,e,t=1){let o=s.r+Z.comOff,a=s.w*o,i=s.amp,n=s.vb,r=Math.abs(e)>Z.pumpDeadX?Math.sign(e):0,l=r||s.facing,h,c=!1;s.sinceApex<=Z.releaseGrace*t&&i>=Z.graceMinAmp*Pt&&s.apexDir===l?(h=s.apexDir,c=!0):r&&Math.abs(a)<Z.stickPick*n?h=r:Math.abs(a)>.6?h=Math.sign(a):h=l;let f=!c&&Math.sign(a)===h?Math.abs(a):0,u=s.th*h/Math.max(i,.001);u>0&&(f=Math.max(f,Z.floorK*n*co(Z.floorFrom,Z.floorTo,u)));let p=f*h*Math.cos(s.th)+Z.boostVx*h,d=Math.max(f*h*Math.sin(s.th)+Z.boostVy,Z.releaseVyMin),x=c||u>.75;return{vx:p,vy:d,d:h,top:x,perfect:x&&i>=.9*Z.thetaMax*Pt}}function ca(s,e,t,o,a,i,n,r){let l=(p,d,x,M,m,v)=>(x-p)*(v-d)-(M-d)*(m-p),h=l(s,e,t,o,a,i),c=l(s,e,t,o,n,r),f=l(a,i,n,r,s,e),u=l(a,i,n,r,t,o);return(h>0&&c<0||h<0&&c>0)&&(f>0&&u<0||f<0&&u>0)?0:Math.min(Ks(s,e,a,i,n,r),Ks(t,o,a,i,n,r),Ks(a,i,s,e,t,o),Ks(n,r,s,e,t,o))}function Ks(s,e,t,o,a,i){let n=a-t,r=i-o,l=n*n+r*r||1e-12,h=wt(((s-t)*n+(e-o)*r)/l,0,1);return Math.hypot(s-t-h*n,e-o-h*r)}var Ao=Object.freeze({fb:.35,hull:.7,K:49,C:4.2,drag:3,landK:.05,landHeavy:3,gpDunk:9,washZ:-.55,swept:1,enemySwept:.3,tipTime:.5,gAir:80,maxFall:23,plungePush:3,Kplunge:100,Cplunge:2.8,surfaceZ:-.4,popWindow:.4,popVel:22,restockDelay:1,restockDist:2.5,slideIn:.6,strandAfter:2,strandClear:12,maxRafts:10,wMin:3,wMax:6,riderIn:.04,riderTol:.08,enemyUp:.5,enemyDown:.05});function Lr(s,e){if(!s||e.liana)return null;let t=s.reachAt(e.x);return!t||t.kind==="shallow"?null:e.y<t.deck-Ao.fb-Ao.swept?t:null}var X={width:.62,height:1.62,crouchHeight:1,walkMax:6.2,runMax:10.2,crouchMax:2.4,accelGround:44,accelRun:18,decelGround:38,skidDecel:64,skidMin:3,turnBoost:1.6,crouchDecel:13,accelAir:28,accelAirTurn:40,decelAir:7,gravityUp:36,gravityHoldApex:19,gravityCut:70,gravityDown:80,maxFall:23,jumpVel:17.4,runJumpBonus:1.3,apexThreshold:2.6,coyote:.1,buffer:.13,wallSlideMax:3.6,wallSlideAccel:22,wallGrabVy:-.6,wallProbe:.08,wallJumpProbe:.22,wallJumpVx:8.6,wallJumpVy:16.4,wallJumpMaxRise:8,wallLock:.15,wallStick:.1,wallReturn:.3,wallReturnMul:.3,wallCoyote:.12,gpHang:.2,gpSpeed:28,gpRecover:.14,gpRiseMax:3,gpBounce:17.5,stompBounce:12.5,stompBounceHeld:17,stompLateJump:.1,cornerNudge:.34,blockNudge:.12,ledgeAssist:.3,hurtInvuln:1.6,hurtKnock:7,hurtLock:.3},Xs=Object.freeze({vy:8,below:3,cols:4,rope:2,fade:.3}),ct=0,es=1,uo=2,qs=3,Lc=.3,ts=class{constructor(e,t,o){this.game=e,this.x=t,this.y=o,this.px=t,this.py=o,this.vx=0,this.vy=0,this.h=X.height,this.facing=1,this.grounded=!1,this.onOneWay=!1,this.sinceGround=1,this.sincePress=1,this.coyoteT=0,this.bufferT=0,this.jumping=!1,this.launched=!1,this.jumpHeld=!1,this.wall=0,this.prevWall=0,this.wallContact=0,this.wallStickT=0,this.wallLockT=0,this.lastWallJumpDir=0,this.wallSlideT=0,this.wallClimbT=9,this.wallEmitted=!1,this.wallPushSide=0,this.wallPushT=9,this.skid=!1,this.skidEmitted=!1,this.crouch=!1,this.gp=ct,this.gpT=0,this.gpQueued=!1,this.dropT=0,this.bounceT=9,this.invulnT=0,this.hurtT=9,this.dead=!1,this.power=0,this.airT=0,this.lastGroundY=o,this.peakY=o,this.lastImpact=.5,this.stepAcc=0,this.onSpring=!1,this.liana=null,this.lianaCarry=!1,this.lastLiana=null,this.lastLianaT=9,this.lastLianaLock=0,this.lastLianaNeedExit=!1,this.lastLianaExited=!0,this.gpLockT=0,this.snapState=null,this.snapT=9,this.visTh=0,this.pvisTh=0,this.visW=0,this.lianaSnapX=0,this.lianaSnapY=0,this.lianaCatchT=-9,this.lianaLaunchT=9,this.lianaLaunchTop=!1,this.lianaDropT=9,this.doomT=-1,this.raft=null,this.carryVx=0,this.popT=9,this._anim={vx:0,vy:0,grounded:!0,runSpeed:X.runMax,wall:0,skid:!1,crouch:!1,groundPound:0,glide:!1,hurt:!1,pose:void 0,landImpact:.5,swingTh:0,liana:null,lianaLaunch:null,lianaDrop:-1},this._animLiana={th:0,w:0,vt:0,r:0,amp:0,pump:0,climb:!1,slide:!1,fray01:0,facing:1,catchT:0},this._animLaunch={t:0,top:!1}}get aabb(){let e=X.width/2;return{x0:this.x-e,x1:this.x+e,y0:this.y,y1:this.y+this.h}}get coyote(){return X.coyote*(this.game.diff?.coyoteMul??1)}get buffer(){return X.buffer*(this.game.diff?.bufferMul??1)}get groundPounding(){return this.gp!==ct}step(e,t){let o=this.game,a=o.map,i=o.events;if(this.px=this.x,this.py=this.y,this.pvisTh=this.visTh,this.frame=(this.frame||0)+1,this.dead)return;this.invulnT>0&&(this.invulnT-=e),this.hurtT+=e,this.bounceT+=e,this.wallClimbT+=e,this.wallPushT+=e,this.dropT>0&&(this.dropT-=e),this.gpLockT>0&&(this.gpLockT-=e),this.lastLianaT+=e,this.lianaLaunchT+=e,this.lianaDropT+=e,this.popT+=e;let n=t.axisX(),r=t.held("run"),l=t.held("down"),h=t.pressed("jump"),c=t.pressed("down");if(this.jumpHeld=t.held("jump"),this.liana){this.stepLiana(e,t,n,r,l,h);return}(this.visTh!==0||this.visW!==0)&&this.settleSwingTilt(e),this.snapState&&(this.snapT+=e,h&&this.snapT<=Z.snapCoyote*(o.diff?.coyoteMul??1)?(this.launchFromLiana(this.snapState,n,!0),h=!1):this.snapT>.5&&(this.snapState=null)),h?this.sincePress=0:this.sincePress+=e;let f=this.hurtT<X.hurtLock,u=!f&&Math.abs(n)>.2?Math.sign(n):0,p=l&&!f&&(t.lastDevice!=="touch"||Math.abs(n)<.55);this.grounded&&p&&this.gp===ct?this.setCrouch(!0):this.crouch&&(!p||!this.grounded)&&this.hasHeadroom(X.height)&&this.setCrouch(!1);let d=Math.abs(n)>.2?Math.min(1,Math.abs(n)*1.25):1,x=(this.crouch&&this.grounded?X.crouchMax:r||this.lianaCarry?X.runMax:X.walkMax)*d;if(this.skid=!1,this.gp!==ct)this.vx=fo(this.vx,0,60*e);else if(this.wallLockT>0)this.wallLockT-=e,u!==0&&u!==this.lastWallJumpDir&&(this.facing=u);else if(this.grounded)if(u!==0){if(Math.sign(this.vx)===-u&&Math.abs(this.vx)>X.skidMin&&!this.crouch)this.vx+=u*X.skidDecel*e,this.skid=!0,Math.sign(this.vx)!==-u&&(this.vx=u*X.turnBoost),this.skidEmitted||(i.emit(ge.SKID,{x:this.x,y:this.y,dir:u}),this.skidEmitted=!0);else if(Math.abs(this.vx)>x&&Math.sign(this.vx)===u)this.vx=fo(this.vx,u*x,(this.crouch?X.crouchDecel:X.decelGround*.5)*e),this.skidEmitted=!1;else{let _=Math.abs(this.vx)>X.walkMax?X.accelRun:X.accelGround;this.vx=fo(this.vx,u*x,_*e),this.skidEmitted=!1}this.facing=u}else this.vx=fo(this.vx,0,(this.crouch?X.crouchDecel:X.decelGround)*e),this.skidEmitted=!1;else if(u!==0){let _=Math.sign(this.vx)===-u,W=u===this.lastWallJumpDir&&this.wallClimbT<X.wallLock+X.wallReturn?X.wallReturnMul:1;_?this.vx+=u*X.accelAirTurn*W*e:Math.abs(this.vx)<x&&(this.vx=Math.min(Math.abs(this.vx)+X.accelAir*W*e,x)*u),this.facing=u}else this.vx=fo(this.vx,0,X.decelAir*e);this.vx=Vt(this.vx,-X.runMax*1.15,X.runMax*1.15);let M=!this.grounded;this.wallContact=0,M&&this.gp===ct&&(u!==0&&this.touchingWall(u,X.wallJumpProbe)?(this.wallContact=u,this.wallPushSide=u,this.wallPushT=0):this.prevWall&&this.touchingWall(this.prevWall,X.wallJumpProbe)?this.wallContact=this.prevWall:this.wallPushT<X.wallCoyote&&this.touchingWall(this.wallPushSide,X.wallJumpProbe)?this.wallContact=this.wallPushSide:this.wallClimbT<.8&&this.touchingWall(-this.lastWallJumpDir,X.wallJumpProbe)&&(this.wallContact=-this.lastWallJumpDir));let m=this.wall;this.wall=0,M&&this.gp===ct&&this.vy<.5&&!f&&(u!==0&&this.touchingWall(u,X.wallProbe)?this.wall=u:this.prevWall&&this.wallStickT>0&&this.touchingWall(this.prevWall,X.wallProbe)&&(this.wall=this.prevWall)),this.wall?(u===this.wall?this.wallStickT=X.wallStick:(this.wallStickT-=e,u===-this.wall&&(this.vx=0)),this.prevWall=this.wall,this.lianaCarry=!1,this.facing=-this.wall,m||(this.wallSlideT=0,this.vy<X.wallGrabVy&&(this.vy=Math.max(this.vy,-1.2))),this.wallSlideT+=e,this.vx*this.wall>0&&(this.vx=0),this.moveX(this.wall*(X.wallProbe+.01),o.map)):(this.wallStickT=0,this.wallSlideT=0,this.wallContact||(this.prevWall=0)),this.wall&&p&&(this.wall=0,this.wallStickT=0),this.wall&&this.vy<0&&!this.wallEmitted?(i.emit(ge.WALL_SLIDE,{x:this.x,y:this.y,dir:this.wall,active:!0}),this.wallEmitted=!0):(!this.wall||this.vy>=0)&&this.wallEmitted&&(i.emit(ge.WALL_SLIDE,{x:this.x,y:this.y,dir:0,active:!1}),this.wallEmitted=!1),this.grounded?(this.sinceGround=0,this.airT=0):(this.sinceGround+=e,this.airT+=e),this.grounded||this.wall?this.peakY=this.y:this.y>this.peakY&&(this.peakY=this.y),h&&(this.gp===es||this.gp===uo)?this.popArm=!0:this.gp===ct&&(this.popArm=!1);let v=this.popArm&&this.gp===qs&&this.raft&&this.popT<=Ao.popWindow*(this.game.diff?.bufferMul??1);(this.sincePress<=this.buffer||v)&&!f&&this.gp!==uo&&this.gp!==es&&(this.grounded&&p&&this.onOneWay&&this.standingOnlyOnOneWay()?this.dropThrough():this.sinceGround<=this.coyote&&!this.jumping&&this.dropT<=0?this.groundJump():M&&(this.wall||this.wallContact&&this.vy<X.wallJumpMaxRise)&&this.wallJump(this.wall||this.wallContact)),h&&this.bounceT<X.stompLateJump&&this.vy>0&&this.vy<X.stompBounceHeld&&(this.vy=X.stompBounceHeld-(X.stompLateJump>0?this.bounceT*X.gravityUp:0),this.jumping=!0,this.sincePress=1),M&&this.gp===ct&&!f&&this.dropT<=0&&this.gpLockT<=0?(c&&!this.wall&&(this.gpQueued=!0),this.gpQueued&&(!l||this.wall)&&(this.gpQueued=!1),this.gpQueued&&this.vy<=X.gpRiseMax&&this.airT>.05&&this.startGroundPound()):this.grounded&&(this.gpQueued=!1);let b=X.maxFall;if(this.gp===es)this.gpT+=e,this.vy=0,this.gpT>=X.gpHang&&(this.gp=uo,this.vy=-X.gpSpeed);else if(this.gp===uo)this.vy=-X.gpSpeed,b=X.gpSpeed;else if(this.gp===qs)this.gpT+=e,this.gpT>=X.gpRecover&&(this.gp=ct),this.vy-=X.gravityDown*e;else{let _=this.launched&&this.jumpHeld&&Math.abs(this.vy)<X.apexThreshold,W;this.vy>0?W=this.jumping&&!this.jumpHeld?X.gravityCut:_?X.gravityHoldApex:X.gravityUp:W=_?X.gravityHoldApex:X.gravityDown,this.vy-=W*e,this.wall&&this.vy<0&&(b=X.wallSlideMax,this.vy<-b?this.vy=fo(this.vy,-b,90*e):this.vy=Math.max(this.vy,X.wallGrabVy-X.wallSlideAccel*this.wallSlideT))}this.vy<-b&&(this.vy=fo(this.vy,-b,120*e));let y=this.grounded,z=-this.vy,E=this.vx*e,H=this.vy*e,D=Math.max(1,Math.ceil(Math.max(Math.abs(E),Math.abs(H))/Lc));this.grounded=!1,this.onOneWay=!1;for(let _=0;_<D;_++)this.moveX(this.vx*e/D,a),this.moveY(this.vy*e/D,a);this.grounded&&!y&&this.onLand(z),this.grounded&&Math.abs(this.vx)>1&&(this.stepAcc+=Math.abs(this.vx)*e,this.stepAcc>1.35&&(this.stepAcc=0,i.emit(ge.STEP,{x:this.x,y:this.y,speed:Math.abs(this.vx)}))),this.carryVx&&this.applyCarry(e),!this.grounded&&o.lianas?.length&&this.tryGrabLiana(),this.resolveEnemies(),this.overlapsHazard(a)&&this.hurt(this.x-this.facing,"hazard");let L=o.diff;if(this.doomT>=0){this.doomT+=e,(this.doomT>=Xs.fade-1e-9||this.y<-6)&&this.die("pit");return}if(o.level?.def?.fallDoom&&!this.dead&&this.fallIsDoomed()){if(L?.pitRescue&&o.startRescue?.(this))return;this.doomT=0,i.emit(ge.DOOM,{x:this.x,y:this.y,vx:this.vx,vy:this.vy});return}if(!(L?.pitRescue&&this.y<L.pitRescueY&&!this.dead&&o.startRescue?.(this))&&(this.y<-6&&this.die("pit"),o.river&&!this.dead&&o.state==="play")){let _=Lr(o.river,this);_&&this.swept(_)}}applyCarry(e){if(this.grounded||this.wall||this.liana){this.carryVx=0;return}let t=this.x,o=this.vx,a=this.carryVx*e;this.moveX(a,this.game.map),Math.abs(this.x-(t+a))>1e-6&&(this.carryVx=0,this.vx=o)}swept(e){let t=this.game;if(e.ashore&&t.startRescue?.(this,{to:{x:e.ashore[0],y:e.ashore[1]},free:!0})){t.events.emit(ge.RAFT,{x:this.x,y:this.y,w:0,id:"",phase:"ashore",toX:e.ashore[0],toY:e.ashore[1]});return}t.diff?.pitRescue&&t.startRescue?.(this)||this.die("water")}fallIsDoomed(){let e=this.game,t=e.map,o=Xs;if(this.grounded||this.liana||this.vy>=-o.vy||this.y>(e.safeGround?.y??this.y)-o.below)return!1;let a=Math.floor(this.x),i=Math.floor(this.y+1e-6)-1;for(let h=a-o.cols;h<=a+o.cols;h++)if(!(h<0||h>=t.w)){for(let c=Math.min(i,t.h-1);c>=0;c--)if((t.isSolid(h,c)||t.isOneWay(h,c))&&!t.isSolid(h,c+1))return!1}let n=this.x,r=this.y+Z.gripLo,l=this.y+Z.gripHi;for(let h of e.lianas??[]){if(h.dead||h.snapped||Math.abs(h.x-n)>h.len+o.rope+1)continue;let c=h.angleNow();if(ca(h.x,h.y,h.x+h.len*Math.sin(c),h.y-h.len*Math.cos(c),n,r,n,l)<=o.rope)return!1}return!0}onLand(e){let t=this.game.events;if(this.jumping=!1,this.launched=!1,this.lianaCarry=!1,this.lastLianaNeedExit=!1,this.lastGroundY=this.y,this.gp===uo)this.gp=qs,this.gpT=0,t.emit(ge.GROUND_POUND,{x:this.x,y:this.y,phase:"land",impact:1}),this.lastImpact=1,t.emit(ge.LAND,{x:this.x,y:this.y,impact:1});else{let o=Vt((this.peakY-this.y-3.5)/5,0,1);this.lastImpact=o,t.emit(ge.LAND,{x:this.x,y:this.y,impact:o,fallSpeed:e})}this.sincePress<=this.buffer&&this.gp!==qs&&(this.game.input.held("down")&&this.onOneWay&&this.standingOnlyOnOneWay()||this.groundJump())}groundJump(){if(this.raft&&this.popT<=Ao.popWindow*(this.game.diff?.bufferMul??1)){this.popT=9,this.spring(Ao.popVel,"pop");return}let e=Math.abs(this.vx),t=X.runJumpBonus*Vt((e-2)/(X.runMax-2),0,1);this.crouch&&this.hasHeadroom(X.height)&&this.setCrouch(!1),this.doJump(X.jumpVel+t,"ground")}wallJump(e){this.vx=-e*X.wallJumpVx,this.facing=-e,this.lastWallJumpDir=e,this.wallLockT=X.wallLock,this.wallStickT=0,this.wall=0,this.prevWall=0,this.wallClimbT=0,this.doJump(X.wallJumpVy,"wall"),this.jumping=!1}doJump(e,t){this.vy=e,this.jumping=!0,this.launched=!0,this.grounded=!1,this.sinceGround=9,this.sincePress=9,this.gp=ct,this.gpQueued=!1,this.game.events.emit(ge.JUMP,{x:this.x,y:this.y,kind:t})}dropThrough(){this.y-=.02,this.vy=Math.min(this.vy,-1.5),this.grounded=!1,this.onOneWay=!1,this.sinceGround=9,this.sincePress=9,this.dropT=.22,this.jumping=!1,this.launched=!1,this.crouch&&this.hasHeadroom(X.height)&&this.setCrouch(!1)}startGroundPound(){this.gp=es,this.gpT=0,this.gpQueued=!1,this.vx=0,this.vy=0,this.jumping=!1,this.launched=!1,this.game.events.emit(ge.GROUND_POUND,{x:this.x,y:this.y,phase:"start"})}bounce(){if(this.gp===uo||this.gp===es)this.gp=ct,this.vy=X.gpBounce,this.game.events.emit(ge.GROUND_POUND,{x:this.x,y:this.y,phase:"bounce"});else{let e=this.jumpHeld||this.sincePress<=this.buffer;this.vy=e?X.stompBounceHeld:X.stompBounce}this.jumping=!0,this.launched=!0,this.grounded=!1,this.sinceGround=9,this.sincePress=9,this.bounceT=0}spring(e=24,t="spring"){this.vy=e,this.jumping=!1,this.launched=!0,this.grounded=!1,this.sinceGround=9,this.gp=ct,this.gpQueued=!1,t==="pop"&&(this.sincePress=9),this.crouch&&this.hasHeadroom(X.height)&&this.setCrouch(!1),this.game.events.emit(ge.JUMP,{x:this.x,y:this.y,kind:t})}hurt(e=this.x-this.facing,t="enemy"){if(this.invulnT>0||this.dead)return;let o=this.game,a=o.diff??{};if(!a.invincible){if(this.power>0&&!a.oneHit){this.power=0,this.knockback(e,t);return}if(this.power=0,o.stats&&o.stats.hearts>1){o.loseHeart(),this.knockback(e,t);return}this.die(t)}}knockback(e,t="enemy"){this.liana&&this.leaveLiana("hurt"),this.lianaCarry=!1,this.carryVx=0,this.invulnT=X.hurtInvuln*(this.game.diff?.hurtInvulnMul??1),this.hurtT=0,this.gp=ct,this.gpQueued=!1,this.wall=0,this.wallLockT=0,this.vx=Math.sign(this.x-e||-this.facing)*X.hurtKnock,this.vy=9,this.jumping=!1,this.launched=!1,this.grounded=!1,this.sinceGround=9,this.game.events.emit(ge.HURT,{x:this.x,y:this.y,cause:t,hearts:this.game.stats?.hearts})}die(e){this.dead||(this.liana&&this.leaveLiana("death"),this.lianaCarry=!1,this.lastLiana=null,this.snapState=null,this.visTh=this.pvisTh=this.visW=0,this.carryVx=0,this.raft=null,this.dead=!0,this.vx=0,this.vy=0,this.gp=ct,this.crouch=!1,this.h=X.height,this.game.events.emit(ge.DIE,{x:this.x,y:this.y,cause:e}))}resetMotion(){this.liana&&this.leaveLiana("reset"),this.vx=this.vy=0,this.gp=ct,this.gpQueued=!1,this.wall=0,this.prevWall=0,this.wallLockT=0,this.wallStickT=0,this.wallClimbT=9,this.wallPushT=9,this.lastWallJumpDir=0,this.jumping=this.launched=!1,this.sinceGround=1,this.sincePress=1,this.dropT=0,this.hurtT=9,this.bounceT=9,this.crouch=!1,this.h=X.height,this.skid=!1,this.peakY=-1/0,this.lianaCarry=!1,this.lastLiana=null,this.lastLianaNeedExit=!1,this.snapState=null,this.gpLockT=0,this.visTh=this.pvisTh=this.visW=0,this.doomT=-1,this.carryVx=0,this.raft=null,this.popT=9}animState(e=!1,t=void 0){let o=this._anim;o.vx=this.vx,o.vy=this.vy,o.grounded=this.grounded,o.runSpeed=X.runMax,o.wall=this.wall&&this.vy<.5?this.wall:0,o.skid=this.skid,o.crouch=this.crouch&&this.grounded,o.groundPound=this.gp,o.glide=!1,o.hurt=e||this.hurtT<.25,o.pose=t,o.landImpact=this.lastImpact,o.swingTh=this.visTh;let a=this.liana;if(a){let i=this._animLiana,n=a.e,r=a.r+Z.comOff;i.th=a.th,i.w=a.w,i.vt=a.w*r,i.r=a.r,i.amp=a.amp,i.pump=a.pump,i.climb=a.climb,i.slide=a.slide,i.fray01=n.fray?Math.min(1,n.frayT/(n.fray*(this.game.diff?.frayMul??1))):0,i.facing=a.facing,i.catchT=a.t,o.liana=i}else o.liana=null;return this.lianaLaunchT<.35?(this._animLaunch.t=this.lianaLaunchT,this._animLaunch.top=this.lianaLaunchTop,o.lianaLaunch=this._animLaunch):o.lianaLaunch=null,o.lianaDrop=this.lianaDropT<.2?this.lianaDropT:-1,o}tryGrabLiana(){let e=this.game;if(this.grounded||this.dead||this.gp!==ct||this.hurtT<X.hurtLock||e.state!=="play"||this.doomT>=0)return!1;if(this.carryVx){let l=this.carryVx;this.vx+=l,this.carryVx=0;let h=this.tryGrabLiana();return h||(this.vx-=l,this.carryVx=l),h}let t=Z.grabR*(e.diff?.lianaGrabMul??1),o=this.x,a=this.y+Z.gripLo,i=this.y+Z.gripHi,n=null,r=1/0;for(let l of e.lianas){if(l.dead||Math.abs(l.x-o)>l.len+2)continue;let h=l.angleNow(),c=ca(l.x,l.y,l.x+l.len*Math.sin(h),l.y-l.len*Math.cos(h),o,a,o,i);if(l===this.lastLiana){let f=this.lastLianaT<this.lastLianaLock||this.lastLianaNeedExit&&!this.lastLianaExited;if(c>t&&(this.lastLianaExited=!0),f)continue}l.snapped||c>t||c>=r||(n=l,r=c)}return n?this.grabLiana(n):!1}grabLiana(e){let t=this.game,o=t.events,a=e.angleNow(),i=Math.sin(a),n=-Math.cos(a),r=Vt((this.x-e.x)*i+(this.y+Z.handY-e.y)*n,Z.rMin,e.len-Z.tipGrip);if(!this.bodyFreeAt(e,a,r))return!1;let l=r+Z.comOff,h=this.vx,c=this.vy,f=e.driven?e.angVelAt(t.t):Ar((h*Math.cos(a)+c*Math.sin(a))/l,a,l,Z.thetaEntryMax*Pt),u=e.driven?e.A:ho(a,f,l),p=Math.abs(h)>1?Math.sign(h):this.facing;this.liana={e,r,th:a,w:f,t:0,amp:u,vb:e.driven?e.A*e.W*l:$s(u,l),sinceApex:9,apexDir:0,idleT:0,tipDownT:0,facing:p,facingEMA:p,catchV:Math.hypot(h,c),pump:0,climb:!1,slide:!1,bumpT:9},this.grounded=!1,this.onOneWay=!1,this.sinceGround=9,this.sincePress=9,this.jumping=!1,this.launched=!1,this.lianaCarry=!1,this.gp=ct,this.gpQueued=!1,this.skid=!1,this.wallEmitted&&(o.emit(ge.WALL_SLIDE,{x:this.x,y:this.y,dir:0,active:!1}),this.wallEmitted=!1),this.wall=0,this.prevWall=0,this.wallContact=0,this.wallStickT=0,this.wallLockT=0,this.lastWallJumpDir=0,this.wallClimbT=9,this.setCrouch(!1),this.snapState=null,this.facing=p;let d=this.x,x=this.y;this.placeOnLiana(e,this.liana),this.lianaSnapX=d-this.x,this.lianaSnapY=x-this.y,this.lianaCatchT=t.t,this.setSwingVelocity(this.liana),this.visTh=a,this.visW=0,e.loaded=!0;let M=e.x+r*i,m=e.y+r*n;return o.emit(ge.LIANA,{x:this.x,y:this.y,phase:"grab",id:e.id,speed01:Vt(this.liana.catchV/14,0,1),hx:M,hy:m}),!0}stepLiana(e,t,o,a,i,n){let r=this.game,l=r.events,h=this.liana,c=h.e;h.t+=e,h.sinceApex+=e;let f=Math.abs(o)<Z.vertMaxX;if(n&&h.t>=Z.grabSettle){i&&f?this.dropFromLiana("jump"):this.launchFromLiana(h,o);return}let u=h.r>=c.len-Z.tipGrip-1e-9;if(i&&f&&u){if(h.tipDownT+=e,h.tipDownT>=Z.tipDropHold-1e-9){this.dropFromLiana("tip");return}}else h.tipDownT=0;let p=t.held("up");if(h.climb=!1,h.slide=!1,f&&p!==i){let z=Vt(h.r+(p?-Z.climbUp*(a?Z.climbRunMul:1):Z.slideDown)*e,Z.rMin,c.len-Z.tipGrip);z!==h.r&&this.bodyFreeAt(c,h.th,z)&&(c.driven||(h.w=Math.sign(h.w)*la(h.th,ho(h.th,h.w,h.r+Z.comOff),z+Z.comOff)),h.r=z,h.climb=p,h.slide=!p)}let d=h.climb||h.slide,x=h.r+Z.comOff,M=h.w,m=h.th,v=Math.abs(o)>Z.pumpDeadX&&!d?Math.sign(o):0;if(h.pump=v,h.idleT=v||d?0:h.idleT+e,c.driven)h.th=c.angleAt(r.t),h.w=c.angVelAt(r.t),h.amp=c.A,h.vb=c.A*c.W*x;else{let z=Math.min(1,1.25*Math.abs(o)),E=v?Z.dampPump:Z.dampIdle+(Z.dampSettle-Z.dampIdle)*Vt((h.idleT-Z.settleAfter)/Z.settleRamp,0,1),H=-(Z.g/x)*Math.sin(h.th)-E*h.w;v&&(v*h.w>=0||Math.abs(h.w)<Z.pumpStartW)&&ho(h.th,h.w,x)<(c.pumpMax??Z.thetaMax)*Pt&&(H+=Z.pumpA*z*v/x),h.w+=H*e,h.th+=h.w*e,h.amp=ho(h.th,h.w,x),h.vb=$s(h.amp,x)}M&&Math.sign(h.w)!==Math.sign(M)&&(h.apexDir=Math.sign(M),h.sinceApex=0);let g=Math.abs(o)>Z.pumpDeadX?Math.sign(o):0;g&&(h.facingEMA+=(g-h.facingEMA)*(1-Math.exp(-e/Z.facingTau)),h.facingEMA*h.facing<-Z.facingFlip&&(h.facing=-h.facing)),this.facing=h.facing,h.bumpT+=e,this.placeOnLiana(c,h);let b=h.w*x;if(this.bodyFree()){if(i&&f&&Math.abs(b)<Z.dismountSpeed){let z=this.lianaFloor(Z.dismountGap,0);if(z!==null&&this.dismountLiana(z))return}}else{let z=this.lianaFloor(0,.6);if(z!==null&&Math.abs(b)<Z.dismountSpeed&&this.dismountLiana(z))return;if(h.th=m,this.placeOnLiana(c,h),c.driven){this.setSwingVelocity(h),this.dropFromLiana("bump",!1);return}h.w=-M*Z.bumpRestitution,h.amp=ho(h.th,h.w,x),h.vb=$s(h.amp,x),h.bumpT>=.25&&(h.bumpT=0,l.emit(ge.LIANA,{x:this.x,y:this.y,phase:"bump",id:c.id}))}this.setSwingVelocity(h),this.grounded=!1,this.visTh=h.th,this.visW=0,this.resolveEnemies(),this.overlapsHazard(r.map)&&this.hurt(this.x-this.facing,"hazard");let y=r.diff;y?.pitRescue&&this.y<y.pitRescueY&&!this.dead&&r.startRescue?.(this)||this.y<-6&&this.die("pit")}placeOnLiana(e,t){let o=t.r+Z.bodyMid;this.x=e.x+o*Math.sin(t.th),this.y=e.y-o*Math.cos(t.th)-X.height/2}setSwingVelocity(e){let t=e.w*(e.r+Z.bodyMid);this.vx=t*Math.cos(e.th),this.vy=t*Math.sin(e.th)}bodyFreeAt(e,t,o){let a=o+Z.bodyMid,i=e.x+a*Math.sin(t),n=e.y-a*Math.cos(t)-X.height/2,r=this.game.map,l=X.width/2,h=Math.floor(i-l+.001),c=Math.floor(i+l-.001);for(let f=Math.floor(n+.001);f<=Math.floor(n+X.height-.001);f++)for(let u=h;u<=c;u++)if(r.isSolid(u,f))return!1;return!0}lianaFloor(e,t){let o=this.game.map,a=X.width/2,i=Math.floor(this.x-a+.001),n=Math.floor(this.x+a-.001);for(let r=Math.floor(this.y+t-.001);r>=Math.floor(this.y-e);r--)for(let l=i;l<=n;l++){if(!o.isSolid(l,r))continue;let h=r+1;return h-this.y<=t+1e-9&&this.y-h<=e+1e-9?h:null}return null}leaveLiana(e){let t=this.liana;if(!t)return;let o=t.e;this.liana=null,o.loaded=!1,e!=="snap"&&o.onRelease?.(t.th,t.w),this.lastLiana=o,this.lastLianaT=0,this.lastLianaLock=e==="hurt"?Z.regrabHurt:Z.regrabSame,this.lastLianaNeedExit=e==="drop"||e==="dismount",this.lastLianaExited=!1,this.peakY=this.y,this.visW=0}launchFromLiana(e,t,o=!1){let a=this.game,i=a.events,n=e.e,r=zr(e,t,a.diff?.coyoteMul??1);o?this.snapState=null:this.leaveLiana("launch"),this.vx=Vt(r.vx,-X.runMax*1.15,X.runMax*1.15),this.vy=r.vy,this.grounded=!1,this.jumping=!1,this.launched=!0,this.lianaCarry=!0,this.sinceGround=9,this.sincePress=9,this.peakY=this.y,this.facing=r.d,this.gp=ct,this.gpQueued=!1,this.lianaLaunchT=0,this.lianaLaunchTop=r.top,i.emit(ge.JUMP,{x:this.x,y:this.y,kind:"liana"}),i.emit(ge.LIANA,{x:this.x,y:this.y,phase:"launch",id:n?.id,top:r.top,perfect:r.perfect,speed:Math.hypot(r.vx,r.vy),d:r.d})}dropFromLiana(e,t=!0){let o=this.liana,a=o.e,i=o.w*(o.r+Z.comOff);this.leaveLiana("drop"),t?(this.vx=i*Math.cos(o.th)*Z.dropVxMul,this.vy=Math.min(i*Math.sin(o.th),0)):(this.vx*=Z.dropVxMul,this.vy=Math.min(this.vy,0)),this.grounded=!1,this.jumping=!1,this.launched=!1,this.lianaCarry=!1,this.sincePress=9,this.gpQueued=!1,this.gpLockT=Z.gpLockAfterDrop,this.lianaDropT=0,this.game.events.emit(ge.LIANA,{x:this.x,y:this.y,phase:e==="bump"?"bump":"drop",id:a.id,kind:e})}dismountLiana(e){let t=this.liana,o=t.e,a=this.y,i=t.w*(t.r+Z.comOff)*Math.cos(t.th);return this.y=e,this.bodyFree()?(this.leaveLiana("dismount"),this.vx=i,this.vy=0,this.grounded=!0,this.onOneWay=!1,this.jumping=!1,this.launched=!1,this.sincePress=9,this.visTh=0,this.visW=0,this.game.events.emit(ge.LIANA,{x:this.x,y:this.y,phase:"dismount",id:o.id}),this.peakY=this.y,this.onLand(0),!0):(this.y=a,!1)}onLianaSnap(e){let t=this.liana;if(!t||t.e!==e)return;let o=t.w*(t.r+Z.comOff);this.leaveLiana("snap"),this.snapState={...t},this.snapT=0,this.vx=Vt(o*Math.cos(t.th),-X.runMax*1.15,X.runMax*1.15),this.vy=o*Math.sin(t.th),this.grounded=!1,this.jumping=!1,this.launched=!1,this.lianaCarry=!1,this.sinceGround=9}settleSwingTilt(e){this.visW+=(-400*this.visTh-40*this.visW)*e,this.visTh+=this.visW*e,Math.abs(this.visTh)<1e-4&&Math.abs(this.visW)<.001&&(this.visTh=this.visW=0)}resolveEnemies(){let e=this.game.entities;for(let t=0;t<e.length;t++){let o=e[t];!o.isEnemy||o.dead||o.deadT>=0||this.dead||this.resolveEnemyContact(o)}}resolveEnemyContact(e){if(this.dead||e.dead||e.deadT>=0||e._stompF===this.frame)return null;let t=X.width/2,o=e.w/2,a=e.x-o,i=e.x+o,n=e.y,r=e.y+e.h;if(this.x+t+.16<a||this.x-t-.16>i||this.y>r+.04||this.y+this.h<n)return null;let l=this.vy<=0||this.gp===uo||this.py>this.y,h=r-Math.max(.3,e.h*.5);return!this.liana&&e.stompable!==!1&&l&&this.py>=h&&this.y<=r+.04?(this.y=Math.max(this.y,r),e._stompF=this.frame,this.game.stomp(e,this),"stomp"):e.harmless||this.invulnT>0?null:this.x+t-.08>a+.12&&this.x-t+.08<i-.12&&this.y<r-.12&&this.y+this.h-.1>n?(this.hurt(e.x,"enemy"),this.dead||this.moveX(e.x+Math.sign(this.x-e.x||1)*(o+t+.02)-this.x,this.game.map),"hurt"):null}setCrouch(e){e!==this.crouch&&(this.crouch=e,this.h=e?X.crouchHeight:X.height)}hasHeadroom(e){let t=this.game.map,o=X.width/2,a=Math.floor(this.x-o+.001),i=Math.floor(this.x+o-.001),n=Math.floor(this.y+.001),r=Math.floor(this.y+e-.001);for(let l=n;l<=r;l++)for(let h=a;h<=i;h++)if(t.isSolid(h,l))return!1;return!0}standingOnlyOnOneWay(){let e=this.game.map,t=X.width/2,o=Math.floor(this.y-.01),a=Math.floor(this.x-t+.001),i=Math.floor(this.x+t-.001),n=!1;for(let r=a;r<=i;r++){if(e.isSolid(r,o))return!1;e.isOneWay(r,o)&&(n=!0)}return n}touchingWall(e,t){if(!e)return!1;let o=X.width/2,a=e>0?this.x+o+t:this.x-o-t,i=Math.floor(a),n=Math.floor(this.y+.2),r=Math.floor(this.y+this.h-.2);for(let l=n;l<=r;l++)if(this.game.map.isSolid(i,l))return!0;return!1}moveX(e,t){if(e===0)return;let o=X.width/2;this.x+=e;let a=Math.floor(e>0?this.x+o:this.x-o),i=Math.floor(this.y+.001),n=Math.floor(this.y+this.h-.001),r=-1,l=!0;for(let h=i;h<=n;h++)t.isSolid(a,h)&&(r<0&&(r=h),h!==i&&(l=!1));if(!(r<0)){if(l&&r===i&&i+1-this.y<=X.ledgeAssist&&this.vy<=1&&!this.grounded){let h=this.y;if(this.y=i+1,this.hasHeadroom(this.h)&&this.hasHeadroomAt(a,this.y)){this.vy>0&&(this.vy=0);return}this.y=h}this.x=e>0?a-o-1e-4:a+1+o+1e-4,this.vx=0}}hasHeadroomAt(e,t){let o=this.game.map;for(let a=Math.floor(t+.001);a<=Math.floor(t+this.h-.001);a++)if(o.isSolid(e,a))return!1;return!0}moveY(e,t){let o=X.width/2,a=this.y,i=Math.floor(this.x-o+.001),n=Math.floor(this.x+o-.001);if(e<0){this.y+=e;let r=Math.floor(this.y),l=!1,h=!0;for(let c=i;c<=n;c++)t.isSolid(c,r)?(l=!0,h=!1):t.isOneWay(c,r)&&a>=r+1-.001&&this.dropT<=0&&(l=!0);l&&(this.y=r+1,this.vy=0,this.grounded=!0,this.onOneWay=h)}else if(e>0){this.y+=e;let r=Math.floor(this.y+this.h),l=t.isSolid(i,r),h=n!==i&&t.isSolid(n,r);if(!l&&!h)return;if(i!==n&&l!==h){let u=l?i:n,p=l?i+1-(this.x-o):this.x+o-n,d=t.get(u,r)===Ge.BLOCK?X.blockNudge:X.cornerNudge;if(p<d){let x=this.x;if(this.x+=l?p+.001:-(p+.001),this.bodyFree())return;this.x=x}}this.y=r-this.h-1e-4,this.vy=0;let c=Math.floor(this.x),f=c===i&&l||c===n&&h?c:l?i:n;this.game.onHeadBump?.(f,r,this)}else{let r=Math.floor(this.y-.01);for(let l=i;l<=n;l++){if(t.isSolid(l,r)){this.grounded=!0,this.onOneWay=!1;break}t.isOneWay(l,r)&&Math.abs(this.y-(r+1))<.01&&this.dropT<=0&&(this.grounded=!0,this.onOneWay=!0)}}}bodyFree(){let e=this.game.map,t=X.width/2,o=Math.floor(this.x-t+.001),a=Math.floor(this.x+t-.001),i=Math.floor(this.y+.001),n=Math.floor(this.y+this.h-.001);for(let r=i;r<=n;r++)for(let l=o;l<=a;l++)if(e.isSolid(l,r))return!1;return!0}overlapsHazard(e){let t=X.width/2;for(let o=Math.floor(this.y+.05);o<=Math.floor(this.y+this.h-.05);o++)for(let a=Math.floor(this.x-t+.1);a<=Math.floor(this.x+t-.1);a++)if(e.isHazard(a,o))return!0;return!1}};function fo(s,e,t){return s<e?Math.min(s+t,e):Math.max(s-t,e)}function Vt(s,e,t){return s<e?e:s>t?t:s}var ua=33,po=Math.tan(Ee.degToRad(ua/2)),Pc=Ee.degToRad(ua/2),Dc=Z.releaseVyMin*Z.releaseVyMin/(2*X.gravityUp)+.4,Pr=10,Gc=11.5,Fc=38,ha=.28,Bc=6.3,Dr=new Y,Wc=10,Gr=1.35,Nc=8,Oc=11,Uc=2.4,Vc=.045,Fr=.3,Ic=-.15,jc=4.2+X.height+.5;function os(s,e,t,o,a,i,n){if(n<=0)return s;let r=2/a,l=r*n,h=1/(1+l+.48*l*l+.235*l*l*l),c=s-e,f=i*a;c=Math.max(-f,Math.min(f,c));let u=s-c,p=(t[o]+r*c)*n;t[o]=(t[o]-r*p)*h;let d=u+(c+p)*h;return e-s>0==d>e&&(d=e,t[o]=(d-e)/n),d}var Js=class{constructor(e){this.cam=new Ja(ua,e,1,700),this.focus=new Y,this.look=0,this.lookDir=1,this.dirHold=0,this.vel={look:0,y:0,zoom:0},this.zoom=1,this.zoomT=1,this.revealY=1/0,this.lip=null,this.baseY=0,this.trauma=0,this.dist=16.5,this.halfH=5,this.halfW=8,this.t=0,this.bands={top:0,bottom:0},this.feetF=ha,this.hMin=Gc,this.pose0={p:new Y,l:new Y,r:0},this.pose1={p:new Y,l:new Y,r:0},this.manual=!1,this.setAspect(e)}setBands({top:e=0,bottom:t=0}={}){return e=Math.max(0,Math.min(.3,+e||0)),t=Math.max(0,Math.min(.4,+t||0)),Math.abs(e-this.bands.top)<.001&&Math.abs(t-this.bands.bottom)<.001?!1:(this.bands={top:e,bottom:t},this.setAspect(this.cam.aspect),!0)}setAspect(e){this.cam.aspect=e;let{top:t,bottom:o}=this.bands;this.feetF=o>0?Math.max(ha,o+.08):ha;let i=(o>0?Math.max(Pr,Bc/Math.max(.4,1-t-this.feetF)):Pr)/(2*po),n=this.hMin/(2*po*e);this.dist0=Math.min(Fc,Math.max(i,n)),this.applyZoom(),this.cam.updateProjectionMatrix()}applyZoom(){this.dist=this.zoom===1?this.dist0:this.dist0*this.zoom,this.halfH=po*this.dist,this.halfW=this.halfH*this.cam.aspect}shake(e){this.trauma=Math.min(1,this.trauma+e)}snap(e,t){this.revealY=1/0,this.lip=null,(this.zoom!==1||this.zoomT!==1)&&(this.zoom=this.zoomT=1,this.vel.zoom=0,this.applyZoom()),this.lookDir=e.facing||1,this.dirHold=0,this.look=this.targetLook(e),this.vel.look=0,this.vel.y=0,this.baseY=e.y,this.focus.set(e.x+this.look,e.y+this.frameOffset(),0),this.update(0,e,t)}frameOffset(){return this.bands.bottom>0?this.halfH*(1-2*this.feetF)-.6:this.halfH*.44}feetFirstBase(e,t){let o=e.y-t-Z.handY,a=this.bands.bottom>0?this.feetF:.23,i=Math.max(.05,this.bands.top),n=e.y+1-2*po*this.dist0*(1-i-a);return o+Math.min(Math.max(n-o,0),Z.camAnchorLift)}frameOffsetAt(e){let t=po*this.dist0*e;return this.bands.bottom>0?t*(1-2*this.feetF)-.6:t*.44}edgeY(e,t,o){let a=this.dist0*t,i=Math.atan2(1.6,a);return e+2.2+o*a*Math.tan(Pc-o*i)}revealFor(e,t,o,a,i,n){let r=i?.map;if(!r)return null;a=a||1;for(let f of n??[])if(f!==e&&!f.snapped&&(f.x-e.x)*a>=3&&(f.x-e.x)*a<=10.5)return null;let l=e.y-t-Z.handY,h=null;for(let f=5;f<=10;f++){let u=Math.floor(e.x+a*f);for(let p=Math.min(r.h-1,Math.floor(l+2));p>=0;p--)if((r.isSolid(u,p)||r.isOneWay(u,p))&&!r.isSolid(u,p+1)){(h===null||p+1>h)&&(h=p+1);break}}if(h===null)return null;let c=e.y-(t+Z.bodyMid)*Math.cos(Math.max(o,30*Math.PI/180))+X.height/2;return{land:h,top:h>=l-6?c+Dc+.8:c+.3}}applyReveal(e,t){if(!e||e.land>=this.edgeY(t+this.frameOffsetAt(1),1,-1))return;let o=e.land-.3,a=n=>this.edgeY(0,n,1)-this.edgeY(0,n,-1),i=1;for(;i<Z.camRevealZoom&&a(i)<e.top-o;)i=Math.min(Z.camRevealZoom,i+.01);this.zoomT=i,this.revealY=a(i)>=e.top-o?o-this.edgeY(0,i,-1):e.top-this.edgeY(0,i,1)}lipFor(e){let t=e.game,o=t?.river;if(!o?.lips.length)return null;let a=e.raft;if(a){let i=a.reach;if(a.state==="fall"||a.state==="plunge")return o.lips.find(r=>r.lower===i)??this.lip;let n=i?.lip;return n&&(a.state==="tip"||n.x-e.x<=Wc&&n.x-e.x>=-1)?n:a.state==="float"&&this.lip&&this.lip.lower===i&&a.z<0?this.lip:null}return!e.grounded&&(e.carryVx||this.lip)&&!e.liana?this.lip:null}applyLip(e){let t={land:e.lower.deck-.7,top:e.upper.deck+jc},o=t.land-.3,a=n=>this.edgeY(0,n,1)-this.edgeY(0,n,-1),i=1;for(;i<Gr&&a(i)<t.top-o;)i=Math.min(Gr,i+.01);this.zoomT=i,this.revealY=a(i)>=t.top-o?o-this.edgeY(0,i,-1):t.top-this.edgeY(0,i,1)}arenaFrame(e,t){let o=e.cfg,a=o.door[0],i=o.floor[1]+3,n=e.F,r=(a+i)/2,l=this.bands.bottom>0?1.35:2.4,h=(i-a)/2/(po*this.dist0*this.cam.aspect),c=Math.min(l,Math.max(1,h));e.state==="trans23"&&(c=Math.min(l*1.1,c*1.1));let f=po*this.dist0*c*this.cam.aspect,u=f>=(i-a)/2-.01,p=u||e.state==="trans23"?r:Math.max(a+f-.5,Math.min(i-f+.5,t.x));e.phase===3&&/^(lean|vuln3|hit3|ungrip|unhit3)$/.test(e.state)&&(p+=(e.gside||1)<0?-Fr:Ic);let d=this.bands.bottom>0?1.9:1.6,x=n+d;return e.state==="intro"?x=n+2+d*.5:e.state==="trans23"?x=n-1:e.phase===2?x=n+.5+d:e.phase===3&&(t.y<n+7.5?x=n+1:t.grounded?x=t.y+d:x=Math.max(n+1,this.baseY,t.wall||t.wallClimbT<.5?t.y+.9:t.y-3.4)),{x:p,baseY:x,zoom:c,fit:u}}touchAhead(e,t){let o=t?.map;if(!o||e.raft)return 0;let a=this.edgeY(0,this.zoom,1)-this.edgeY(0,this.zoom,-1),i=Math.max(.05,this.bands.top),n=this.bands.bottom,r=(this.feetF-n)*a-.3,l=(1-i-this.feetF)*a,h=Math.max(0,(this.feetF-n-.02)*a),c=this.lookDir||1,f=e.y,u=Math.floor(f+.01),p=(m,v,g)=>{for(let b=v;b>=g;b--)if((o.isSolid(m,b)||o.isOneWay(m,b))&&!o.isSolid(m,b+1)&&!o.isSolid(m,b+2))return b+1;return null},d=Nc+Math.min(6,Math.floor(Math.abs(e.vx)*.6)),x=null,M=!1;for(let m=1;m<=Math.max(Oc,d);m++){let v=Math.floor(e.x)+c*m;if(v<0||v>=o.w)break;let g=p(v,u+6,u+3);if(g!==null&&g-f>=3.5){if(x!==null)break;return Math.max(0,Math.min(h,g+1-f-l))}let b=!0;for(let z=u;z<=u+6&&b;z++)b=o.isSolid(v,z);if(b)break;if(M||x!==null||m>d)continue;if(o.isSolid(v,u)||o.isSolid(v,u+1)){M=!0;continue}let y=p(v,u+2,u-5);if(y!==null){if(y>f+.5){M=!0;continue}f-y>=1.2&&f-y<=4.5&&(x=y)}}return x===null?0:-Math.max(0,Math.min(Uc,f-x-r))}targetLook(e){let t=Math.min(1,Math.abs(e.vx)/10.2),o=Math.min(this.halfW*.16,2.2),a=Math.min(this.halfW*.14,2);return this.lookDir*(o+a*t)}update(e,t,o){if(this.t+=e,!t.dead&&!(t.doomT>=0)){let c,f,u=t.game?.boss?.arena?t.game.boss:null;if(u){let g=this.arenaFrame(u,t);this.revealY=1/0,this.zoomT=g.zoom,this.look=os(this.look,0,this.vel,"look",.55,4.5,e),this.focus.x+=(g.x-this.focus.x)*(1-Math.exp(-(g.fit?3:8)*e)),this.baseY=g.baseY,c=.3,f=18}else if(t.liana){let g=t.liana,b=g.e;this.lookDir=g.facing,this.dirHold=0;let y=Math.min(this.halfW*.16,2.2),z=Math.min(this.halfW*.14,2);this.look=os(this.look,this.lookDir*(y+z*.6),this.vel,"look",.55,4.5,e);let E=b.x+.35*(t.x-b.x)+this.look;this.focus.x+=(E-this.focus.x)*(1-Math.exp(-4*e)),this.baseY=this.feetFirstBase(b,g.r),this.revealY=1/0,this.zoomT=1,this.applyReveal(this.revealFor(b,g.r,g.amp,g.facing,o,t.game?.lianas),this.baseY),c=.35,f=18}else{let g=Math.abs(t.vx)>1.2?Math.sign(t.vx):0;g&&g!==this.lookDir?(this.dirHold+=e*(Math.abs(t.vx)>7?2:1),this.dirHold>.28&&(this.lookDir=g,this.dirHold=0)):this.dirHold=Math.max(0,this.dirHold-e*2),this.lip=this.lipFor(t);let b=t.game?.frameHook?.(this,t)??null,y=this.lip?0:b?.look?Math.max(b.look[0],Math.min(b.look[1],this.targetLook(t))):this.targetLook(t);this.look=os(this.look,y,this.vel,"look",this.lip?.4:.55,4.5,e);let z=b?.x??t.x+this.look;this.focus.x+=(z-this.focus.x)*(1-Math.exp(-10*e));let E=t.wall||t.wallClimbT<.5,H=t.grounded&&this.bands.bottom>0?this.touchAhead(t,o):0;t.grounded?this.baseY=t.y+H:E?this.baseY=Math.max(this.baseY,t.y+.9):t.y>this.baseY+3.4?this.baseY=t.y-3.4:t.y<this.baseY-.8&&(this.baseY=t.y+.8),b?.baseY!=null&&(this.baseY=b.baseY);let D=!t.grounded&&t.vy<-10;if(c=D?.12:E?.16:t.grounded?H<-.2&&Math.abs(t.vx)>3?.15:.28:.4,f=D||E?40:18,this.lip)this.revealY=1/0,this.applyLip(this.lip);else if(t.grounded||t.wall||b?.zoom)this.zoomT=b?.zoom??1,this.revealY=1/0;else if(t.lianaCarry&&this.revealY===1/0){let L=null;for(let _ of t.game?.lianas??[])!_.snapped&&_!==t.lastLiana&&(_.x-t.x)*this.lookDir>.5&&(_.x-t.x)*this.lookDir<=10.5&&(!L||(_.x-t.x)*this.lookDir<(L.x-t.x)*this.lookDir)&&(L=_);if(L){let _=this.revealFor(L,Z.rMin,Z.thetaEntryMax*Math.PI/180,this.lookDir,o,t.game.lianas);_&&(_.top=Math.max(_.top,t.y+(t.vy>0?t.vy*t.vy/(2*X.gravityUp)+.3:0)+X.height+.3)),this.applyReveal(_,this.feetFirstBase(L,Z.rMin))}}}this.revealY<1/0&&(c=Math.min(c,.22)),this.zoom!==this.zoomT&&(this.zoom=os(this.zoom,this.zoomT,this.vel,"zoom",.2,3,e),Math.abs(this.zoom-this.zoomT)<1e-4&&(this.zoom=this.zoomT,this.vel.zoom=0),this.applyZoom());let p=t.liana&&this.revealY<1/0?this.revealY:Math.min(this.baseY+this.frameOffset(),this.revealY);this.focus.y=os(this.focus.y,p,this.vel,"y",c,f,e);let d=this.revealY<1/0?.02:Math.max(.05,this.bands.top),x=Math.max(.1,this.bands.bottom+.02),M=this.bands.bottom>0?.6:0,m=t.y+1.4-this.halfH*(1-2*d),v=t.y+this.halfH*(1-2*x)-M;u&&this.bands.bottom>0&&u.phase<=2&&u.state!=="trans23"&&(v=Math.max(m,Math.min(v,u.F+this.halfH*(1-2*(this.bands.bottom+Vc))-M))),this.focus.y<m&&(this.focus.y=m,this.vel.y=Math.max(0,this.vel.y)),this.focus.y>v&&(this.focus.y=v,this.vel.y=Math.min(0,this.vel.y))}if(o){let c=o.width??0,f=t.game?.boss?.arena&&t.game.boss.phase===3?Fr:0,u=this.halfW-.5-f,p=Math.max(u,c-this.halfW+.5+f);this.focus.x=Ee.clamp(this.focus.x,u,p);let d=this.halfH-.6-1.2,x=Math.max(d,(o.height??18)+3-this.halfH);this.focus.y=Ee.clamp(this.focus.y,d,x)}this.trauma=Math.max(0,this.trauma-e*1.6);let a=this.trauma*this.trauma,i=this.t,n=a*.45*(Math.sin(i*47.3)*.7+Math.sin(i*83.1+.7)*.3),r=a*.35*(Math.sin(i*41.7+1.3)*.7+Math.sin(i*71.9)*.3),l=this.pose0,h=this.pose1;l.p.copy(h.p),l.l.copy(h.l),l.r=h.r,h.p.set(this.focus.x+n,this.focus.y+2.2+r,this.dist),h.l.set(this.focus.x+n*.5,this.focus.y+.6+r*.5,0),h.r=a*.012*Math.sin(i*37),e<=0&&(l.p.copy(h.p),l.l.copy(h.l),l.r=h.r),this.interpolate(1)}interpolate(e){if(this.manual)return;let t=this.pose0,o=this.pose1;this.cam.position.lerpVectors(t.p,o.p,e),Dr.lerpVectors(t.l,o.l,e),this.cam.lookAt(Dr),this.cam.rotation.z+=t.r+(o.r-t.r)*e}};var Zs=null,fa=null;function Yc(){if(Zs)return{geo:Zs,mats:fa};let s=[],e=.36,t=.09,o=[[0,t*.55],[.12,t*.55],[.15,t*.35],[.24,t*.32],[.27,t*.5],[.31,t*.62],[e,t*.45],[e+.02,0],[e,-t*.45],[.31,-t*.62],[.27,-t*.5],[.24,-t*.32],[.15,-t*.35],[.12,-t*.55],[0,-t*.55]];for(let[h,c]of o.slice().reverse())s.push(new De(h,c));let a=new $a(s,20);a.rotateX(Math.PI/2);let i=new Wt,n=5;for(let h=0;h<=n*2;h++){let c=h/(n*2)*Math.PI*2+Math.PI/2,f=h%2===0?.13:.065,u=Math.cos(c)*f,p=Math.sin(c)*f;h===0?i.moveTo(u,p):i.lineTo(u,p)}let r=new ys(i,{depth:.012,bevelEnabled:!0,bevelThickness:.012,bevelSize:.012,bevelSegments:1});r.translate(0,0,t*.52);let l=r.clone();return l.rotateY(Math.PI),Zs={body:a,emblem:r,emblem2:l},fa={gold:Ne({color:G.gold,rim:1.1,rimColor:16775104,spec:.7,softSpec:!0,emissive:7027200,emissiveIntensity:.25}),emblem:Ne({color:G.goldLight,rim:1,spec:.75,softSpec:!0,emissive:8015872,emissiveIntensity:.3})},{geo:Zs,mats:fa}}var ss=null;function Kc(){if(ss)return ss;let{geo:s}=Yc(),e=new I(G.gold),t=new I(G.goldLight),o=(a,i)=>{let n=a.index?a.toNonIndexed():a.clone();for(let l of Object.keys(n.attributes))l!=="position"&&l!=="normal"&&n.deleteAttribute(l);let r=new Float32Array(n.attributes.position.count*3);for(let l=0;l<r.length;l+=3)r[l]=i.r,r[l+1]=i.g,r[l+2]=i.b;return n.setAttribute("color",new Me(r,3)),n};return ss=Pe([o(s.body,e),o(s.emblem,t),o(s.emblem2,t)],!1),ss.userData.persistent=!0,ss}function $c(s,e){return new He({uniforms:{uColor:{value:new I(s)},uThickness:{value:e}},vertexShader:`
      uniform float uThickness;
      #include <common>
      void main() {
        #include <beginnormal_vertex>
        #include <begin_vertex>
        transformed += normalize(objectNormal) * uThickness;
        #include <project_vertex>
      }`,fragmentShader:`
      uniform vec3 uColor;
      void main() { gl_FragColor = vec4(uColor, 1.0);
        #include <colorspace_fragment>
      }`,side:wo,polygonOffset:!0,polygonOffsetFactor:2,polygonOffsetUnits:4})}var Br=new qe,Wr=new st,qc=new Y,Xc=new Y,Jc=new Y(0,1,0),as=class s{constructor({shadows:e=!0,capacity:t=256}={}){this.coins=[],this.capacity=t,this.scale=1;let o=Kc(),a=Ne({vertexColors:!0,rim:1.1,rimColor:16775104,spec:.7,softSpec:!0,emissive:7027200,emissiveIntensity:.28});this.mesh=new at(o,a,t),this.hull=new at(o,$c(8010240,.012),t),this.hull.instanceMatrix=this.mesh.instanceMatrix,this.hull.userData.isOutline=!0;for(let i of[this.mesh,this.hull])i.count=0,i.frustumCulled=!1,i.matrixAutoUpdate=!1,i.instanceMatrix.setUsage(Bt);this.mesh.castShadow=e,this.mesh.receiveShadow=!1,this.hull.castShadow=!1,this.mesh.name="coins",this.hull.name="coins-outline",this.group=new We,this.group.name="coinBatch",this.group.add(this.mesh,this.hull)}add(e){this.coins.length<this.capacity&&this.coins.push(e)}update(e=-1/0,t=1/0){let o=this.mesh.instanceMatrix.array,a=s._pose,i=0,n=0;for(let r=0;r<this.coins.length;r++){let l=this.coins[r];if(l.dead){if(l.transient)continue;this.coins[n++]=l;continue}this.coins[n++]=l,l.pose(a),!(a.x<e||a.x>t)&&(Wr.setFromAxisAngle(Jc,a.rot),Br.compose(qc.set(a.x,a.y,a.z),Wr,Xc.setScalar(a.s*this.scale)),Br.toArray(o,i*16),i++)}return this.coins.length=n,this.mesh.count=this.hull.count=i,this.mesh.instanceMatrix.needsUpdate=!0,i}};as._pose={x:0,y:0,z:0,rot:0,s:1};var is=null;function Zc(){if(is)return is;let s=document.createElement("canvas");s.width=s.height=128;let e=s.getContext("2d"),t=e.createRadialGradient(64,64,4,64,64,62);return t.addColorStop(0,"rgba(40,20,70,0.55)"),t.addColorStop(.6,"rgba(40,20,70,0.35)"),t.addColorStop(1,"rgba(40,20,70,0)"),e.fillStyle=t,e.fillRect(0,0,128,128),is=new Oo(s),is.colorSpace=to,is}function Nr(s=.9){let e=new Te(new Ze(s,s),new mt({map:Zc(),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}));return e.rotation.x=-Math.PI/2,e.renderOrder=2,e}var Qc=new qe,eh=new st,th=new dt,oh=new Y,sh=new Y,Qs=new I;function Ce(s,e,{p:t=[0,0,0],r:o=[0,0,0],s:a=[1,1,1]}={}){let i=s.index?s.toNonIndexed():s;for(let l of Object.keys(i.attributes))l!=="position"&&l!=="normal"&&i.deleteAttribute(l);i.applyMatrix4(Qc.compose(oh.set(...t),eh.setFromEuler(th.set(...o)),sh.set(...a)));let n=i.attributes.position.count,r=new Float32Array(n*3);Qs.set(e);for(let l=0;l<n;l++)r[l*3]=Qs.r,r[l*3+1]=Qs.g,r[l*3+2]=Qs.b;return i.setAttribute("color",new Me(r,3)),i}function ti(s){let e=Pe(s,!1);return e.computeBoundingSphere(),e.userData.persistent=!0,e}var ih=null,ah=()=>ih??=Ne({vertexColors:!0,rim:.6,spec:.2}),pa=new Map;function nh(s){if(pa.has(s))return pa.get(s);let e=s==="fly",t=e?256:160,o=e?160:224,a=document.createElement("canvas");a.width=t,a.height=o;let i=a.getContext("2d");i.beginPath(),e?(i.moveTo(0,0),i.lineTo(t,0),i.lineTo(t*.8,o/2),i.lineTo(t,o),i.lineTo(0,o)):(i.moveTo(0,0),i.lineTo(t,0),i.lineTo(t,o),i.lineTo(t/2,o*.8),i.lineTo(0,o)),i.closePath(),i.save(),i.clip();let n=e?o*.5:o*.46,r=i.createLinearGradient(0,0,0,n);r.addColorStop(0,"#2fc596"),r.addColorStop(1,"#148a64"),i.fillStyle=r,i.fillRect(0,0,t,n),r=i.createLinearGradient(0,n,0,o),r.addColorStop(0,"#e82a36"),r.addColorStop(1,"#9e1220"),i.fillStyle=r,i.fillRect(0,n,t,o-n),i.fillStyle="#ffc21a",i.fillRect(0,n-5,t,10),i.strokeStyle="#ffd35a",i.lineWidth=5,i.setLineDash([10,7]),i.strokeRect(9,9,t-18,o-18),i.setLineDash([]);let l=e?t*.4:t/2,h=n,c=Math.min(t,o)*.2;i.fillStyle="#6a3a00",i.beginPath();for(let u=0;u<24;u++){let p=u/24*Math.PI*2,d=u%2?c*1.28:c*1.62;i.lineTo(l+Math.cos(p)*d,h+Math.sin(p)*d)}i.closePath(),i.fill(),i.fillStyle="#ffc21a",i.beginPath();for(let u=0;u<24;u++){let p=u/24*Math.PI*2,d=u%2?c*1.18:c*1.5;i.lineTo(l+Math.cos(p)*d,h+Math.sin(p)*d)}i.closePath(),i.fill(),i.fillStyle="#6a3a00",i.beginPath(),i.arc(l,h,c*1.02,0,Math.PI*2),i.fill(),i.fillStyle="#fff07a",i.beginPath(),i.arc(l,h,c*.9,0,Math.PI*2),i.fill(),i.fillStyle="#ffc21a",i.beginPath(),i.arc(l,h,c*.55,0,Math.PI*2),i.fill(),i.restore();let f=new Oo(a);return f.colorSpace=to,f.anisotropy=4,f.userData.persistent=!0,pa.set(s,f),f}function Ur({mode:s="fly",w:e=1.1,h:t=.72,active:o=1,amp:a=.11,speed:i=4.2,sat:n=1,val:r=1,dye:l=null}={}){let h=s==="fly",c=new Ze(e,t,h?10:5,h?4:8);c.translate(h?e/2:0,h?0:-t/2,0);let f={value:o},u={value:new De(n,r)},p={value:l?1:0},d={value:new I(l?.red??16777215)},x={value:new I(l?.green??16777215)},M=Ne({map:nh(s),rim:.8,spec:.05,side:tt});M.alphaTest=.5;let m=M.onBeforeCompile;M.onBeforeCompile=g=>{m(g),Object.assign(g.uniforms,{uTime:ze.uTime,uAct:f,uGrade:u,uDye:p,uDyeR:d,uDyeG:x,uLen:{value:h?e:t},uAmp:{value:a},uSpd:{value:i}}),g.vertexShader=g.vertexShader.replace("#include <common>",`#include <common>
uniform float uTime; uniform float uLen; uniform float uAmp; uniform float uSpd;`).replace("#include <begin_vertex>",`#include <begin_vertex>
  {
    float along = ${h?"transformed.x":"-transformed.y"};   // 0 at the attached edge
    float across = ${h?"transformed.y":"transformed.x"};
    float k = clamp(along / uLen, 0.0, 1.0);
    float wv = sin(uTime * uSpd - along * 5.2 + across * 1.6) + 0.35 * sin(uTime * uSpd * 1.9 - along * 9.0);
    transformed.z += wv * uAmp * k;
    ${h?"transformed.y -= k * k * 0.06 + wv * 0.018 * k;":"transformed.x += wv * 0.03 * k;"}
  }`),g.fragmentShader=g.fragmentShader.replace("#include <common>",`#include <common>
uniform float uAct, uDye; uniform vec2 uGrade; uniform vec3 uDyeR, uDyeG;`).replace("#include <map_fragment>",`#include <map_fragment>
  float bnDye = 0.0;                                                             // (the dyed cloth: 0 on the gold)
  {
    vec3 col = diffuseColor.rgb;
    float l = dot(col, vec3(0.299, 0.587, 0.114));
    vec3 dull = mix(vec3(l), col, 0.15) * vec3(0.72, 0.76, 0.72);
    float gold = smoothstep(0.62, 0.8, col.g) * smoothstep(0.55, 0.2, col.b);   // gold emblem / band / stitches
    if (uDye > 0.5) {
      float redK = smoothstep(0.05, 0.2, col.r - 3.0 * col.g - col.b);           // the crimson half (never the gold)
      float grnK = smoothstep(0.05, 0.15, col.g - 2.0 * col.r);                  // the jade half
      col = mix(col, uDyeR * (col.r / 0.58), redK);
      col = mix(col, uDyeG * (col.g / 0.41), grnK);
      bnDye = max(redK, grnK);
    }
    diffuseColor.rgb = mix(dull, col, uAct);
    // (the level's grade; on a dyed banner the gold stamp keeps its own saturation)
    float gKeep = uDye > 0.5 ? 1.0 - bnDye : 0.0;
    diffuseColor.rgb = mix(mix(vec3(dot(diffuseColor.rgb, vec3(0.299, 0.587, 0.114))), diffuseColor.rgb, uGrade.x), diffuseColor.rgb, gKeep) * uGrade.y;
    totalEmissiveRadiance += col * gold * uAct * 0.45 * uGrade.y;
  }`).replace("#include <opaque_fragment>",`
  if (uDye > 0.5) {
    float mxD = max(outgoingLight.r, max(outgoingLight.g, outgoingLight.b)), mnD = min(outgoingLight.r, min(outgoingLight.g, outgoingLight.b));
    float sD = (mxD - mnD) / max(mxD, 1e-4);
    vec3 capD = mix(vec3(dot(outgoingLight, vec3(0.2126, 0.7152, 0.0722))), outgoingLight, min(1.0, 0.6 / max(sD, 1e-3)));
    outgoingLight = mix(outgoingLight, capD, bnDye);
  }
#include <opaque_fragment>`)},M.customProgramCacheKey=()=>`banner-${s}-v2${Ke.low?"-lite":""}`;let v=new Te(c,M);return v.userData.noOutline=!0,v.userData.act=f,v.castShadow=!0,v.customDepthMaterial=new ws({depthPacking:ms,map:M.map,alphaTest:.5}),v}var rh={a:8095615,b:7042150,c:8551532,base:5397075,moss:3888432,mossLit:5663288,groove:2760213};function Or(s,e){return s.setAttribute("stoneK",new Me(new Float32Array(s.attributes.position.count).fill(e),1)),s}var da=null;function lh(){if(da)return da;let s=Ne({vertexColors:!0,rim:.35,spec:0,sheen:.1}),e=s.onBeforeCompile;return s.onBeforeCompile=(t,o)=>{e(t,o),t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
attribute float stoneK; varying float vStK; varying vec3 vStP; varying vec3 vStN;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vStK = stoneK; vStP = position; vStN = objectNormal;`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
varying float vStK; varying vec3 vStP; varying vec3 vStN;`+rt).replace("#include <color_fragment>",`#include <color_fragment>
if (vStK > 0.5) {
  vec3 q = vStP;
  vec2 u = abs(vStN.y) > 0.6 ? q.xz : (abs(vStN.x) > 0.6 ? q.zy : q.xy);      // face-aligned (no smearing)
  float n = evn(u * 4.3 + 3.1) * 0.55 + evn(u * 11.0 + 7.7) * 0.3 + evn(u * 29.0) * 0.15;
  vec3 c = diffuseColor.rgb * (0.72 + 0.5 * n);
  c *= mix(1.0, 0.84, smoothstep(0.5, 0.85, evn(u * 1.3 + vec2(5.0, q.y * 0.6))));   // large damp stains
  c *= 1.0 - smoothstep(0.8, 0.92, evn(u * 41.0 + 1.3)) * 0.3;                        // pitting
  float li = smoothstep(0.72, 0.8, evn(u * 6.5 + 11.0)) * step(-0.3, vStN.y);
  c = mix(c, vec3(0.6, 0.62, 0.5), li * 0.2);                                          // lichen crusts
  c = mix(c, c * vec3(0.8, 0.86, 0.7), smoothstep(0.5, 0.75, evn(vec2(u.x * 9.0, q.y * 1.3))) * 0.4);   // rain runs
  c *= mix(0.7, 1.0, smoothstep(0.1, 1.2, q.y));                                       // grime / damp toward the foot
  c *= mix(vec3(1.0), vec3(0.78, 0.84, 0.86), smoothstep(0.1, -0.7, vStN.y));         // under-sides: cool, dark
  diffuseColor.rgb = c;
}`)},s.customProgramCacheKey=()=>`totem-stone-v1${Ke.low?"-lite":""}`,da=s}var mo=(s,e)=>{let t=Math.sin(s*127.1+e*311.7)*43758.5453;return t-Math.floor(t)};function ns(s,e,t,o,a){let i=new Ts(s,e,t,2,o),n=i.attributes.position,r=new Y,l=[];for(let h=0;h<3&&!(h===2&&mo(a,9)<.5);h++){let c=new Y((mo(a,h)<.5?-1:1)*s/2,(mo(a+1,h)<.65?1:-1)*e/2,(mo(a+2,h)<.7?1:-1)*t/2);l.push({c,r:.07+.07*mo(a+3,h)})}for(let h=0;h<n.count;h++){r.fromBufferAttribute(n,h);for(let c of l){let f=r.distanceTo(c.c);f<c.r&&r.multiplyScalar(1-(c.r-f)*.6/Math.max(.2,r.length()))}r.x+=(mo(r.y*7+a,r.z*5)-.5)*.014,r.z+=(mo(r.y*5+a,r.x*7)-.5)*.014,n.setXYZ(h,r.x,r.y,r.z)}return i.computeVertexNormals(),i}var ei=null;function ch(){if(ei)return ei;let s=rh,e=i=>Or(i,1),t=i=>Or(i,0),o=[e(Ce(ns(1,.24,.97,.05,1),s.base,{p:[.02,.12,0],r:[0,.05,0]})),e(Ce(ns(.6,.64,.57,.06,2),s.a,{p:[.01,.56,0],r:[0,.08,.014]})),e(Ce(ns(.5,.58,.5,.05,3),s.b,{p:[-.02,1.17,.01],r:[0,-.07,.02]})),e(Ce(ns(.57,.6,.55,.06,4),s.c,{p:[.01,1.76,-.01],r:[0,.05,-.016]})),e(Ce(ns(.74,.14,.71,.04,5),s.base,{p:[0,2.13,0],r:[0,-.03,.01]})),t(Ce(new Oe(.36,.22,.28,10),3813418,{p:[0,2.33,0]})),t(Ce(new Ht(.34,.035,5,14),3023902,{p:[0,2.46,0],r:[Math.PI/2,0,0]})),t(Ce(new ke(.17,7,5),s.mossLit,{p:[-.32,.27,.3],s:[1.5,.42,1]})),t(Ce(new ke(.13,7,5),s.moss,{p:[-.02,.26,.4],s:[1.7,.38,.75]})),t(Ce(new ke(.13,7,5),s.moss,{p:[.36,.26,-.22],s:[1.3,.42,1.4]})),t(Ce(new ke(.1,6,4),s.moss,{p:[-.38,.26,-.3],s:[1.2,.4,1.2]})),t(Ce(new ke(.1,6,5),s.moss,{p:[-.15,.6,.285],s:[.75,2,.25]})),t(Ce(new ke(.1,6,4),s.mossLit,{p:[.22,.9,.22],s:[1.4,.42,1]})),t(Ce(new ke(.09,6,4),s.moss,{p:[.21,1.47,.22],s:[1.4,.4,1]})),t(Ce(new ke(.09,6,4),s.moss,{p:[-.26,2.2,.26],s:[1.3,.35,.9]})),t(Ce(new Oe(.05,.065,3.75,6),G.woodDark,{p:[0,1.875,-.36]})),t(Ce(new ke(.1,8,6),G.gold,{p:[0,3.8,-.36]}))];for(let i=0;i<8;i++){let n=i/8*Math.PI*2;o.push(t(Ce(new Ie(.035,.1,.02),s.groove,{p:[Math.cos(n)*.15,1.15+Math.sin(n)*.15,.26],r:[0,0,n+Math.PI/2]})))}o.push(t(Ce(new Ht(.09,.022,4,12),s.groove,{p:[0,1.15,.255]})));let a=[Ce(new Oe(.27,.27,.03,12),16777215,{p:[0,2.4,0]})];return ei={body:ti(o),embers:ti(a)},ei}function Vr(){let s=ch(),e=new We,t=new Te(s.body,lh());t.castShadow=!0,t.receiveShadow=!0,zt(t,1707528,.015);let o=new mt({color:2757128}),a=new Te(s.embers,o);a.userData.noOutline=!0;let i=Ur({mode:"fly",w:1.45,h:.92,active:0});i.position.set(.05,3.22,-.36),e.add(t,a,i);let n=new I(2757128),r=new I(16751146);return{group:e,setActive(l){i.userData.act.value=l,o.color.copy(n).lerp(r,l)},update(l,h){h>.99&&o.color.copy(r).multiplyScalar(.85+.15*Math.sin(l*9)*Math.sin(l*5.3))}}}var It={grab:6,sunY:6.15,bannerY:5.05},hh={causeway:{base:8748400,mid:10261895,top:11248531,groove:4866104,gold:13144622,banner:[.6,1.35],dye:{red:9058858,green:4155978},sunDrop:.35,sunScale:.72,halo:.8},sanctum:{base:4609615,mid:7044468,top:9215632,groove:1454122,gold:12094004,banner:[.62,.78]}},uh=s=>hh[s]??null,ma=new Map;function fh(s=null){let e=s?JSON.stringify(s):"jungle";if(ma.has(e))return ma.get(e);let t=s?.mid??G.stoneLight,o=s?.base??G.stoneMid,a=G.stoneCream,i=s?.gold??G.gold,n=G.goldLight,r=G.mossJade,l=It.sunY-(s?.sunDrop??0)-.62*((s?.sunScale??.8)/.8),h=s?[Ce(new Ie(1.6,.14,1.4),s.top,{p:[0,1.02,0],r:[0,.05,0]}),Ce(new Ie(1.36,.02,.05),s.groove,{p:[0,1.1,.56],r:[0,.05,0]}),Ce(new Ie(1.36,.02,.05),s.groove,{p:[0,1.1,-.56],r:[0,.05,0]}),Ce(new Ie(.05,.02,1.12),s.groove,{p:[.66,1.1,0],r:[0,.05,0]}),Ce(new Ie(.05,.02,1.12),s.groove,{p:[-.66,1.1,0],r:[0,.05,0]}),Ce(new Ht(.36,.035,4,28),i,{p:[0,1.095,0],r:[Math.PI/2,0,0]}),Ce(new Ie(1.52,.1,1.32),s.groove,{p:[0,.94,0],r:[0,.05,0]})]:[Ce(new Ie(1.56,.1,1.36),r,{p:[0,1,0],r:[0,.05,0]})],c=[Ce(new Ie(1.9,.5,1.6),o,{p:[0,.25,0]}),Ce(new Ie(1.5,.5,1.3),t,{p:[0,.72,0],r:[0,.05,0]}),...h,Ce(new Ie(1.62,.08,1.42),i,{p:[0,.5,0]}),Ce(new Oe(.15,.2,l-1,12),a,{p:[0,1+(l-1)/2,0]}),Ce(new Oe(.34,.24,.3,12),i,{p:[0,l+.1,0]}),Ce(new Oe(.24,.32,.14,12),n,{p:[0,l-.12,0]}),Ce(new Ie(1.45,.09,.09),i,{p:[-.62,It.bannerY+.02,0]})];for(let p=0;p<5;p++){let d=1.35+p*(l-1.6)/4;c.push(Ce(new Oe(.21,.21,.11,12),i,{p:[0,d,0]})),p<4&&c.push(Ce(new Ie(.08,.3,.04),1276508,{p:[0,d+.5,.18]}))}let f=[Ce(new Oe(.62,.62,.16,24),i,{r:[Math.PI/2,0,0]}),Ce(new Oe(.4,.4,.2,20),n,{r:[Math.PI/2,0,0]})];for(let p=0;p<12;p++){let d=p/12*Math.PI*2,x=p%2?.34:.5;f.push(Ce(new Uo(.12,x,4),i,{p:[Math.cos(d)*(.72+x/2),Math.sin(d)*(.72+x/2),0],r:[0,0,d-Math.PI/2]}))}let u={body:ti(c),sun:ti(f)};return ma.set(e,u),u}var ph=null,dh=null,mh=null;function ga(s,e,t){let o=document.createElement("canvas");o.width=s,o.height=e,t(o.getContext("2d"),s,e);let a=new Oo(o);return a.colorSpace=to,a.userData.persistent=!0,a}function gh(){return ph??=ga(64,256,(s,e,t)=>{let o=s.createImageData(e,t);for(let a=0;a<t;a++)for(let i=0;i<e;i++){let n=i/(e-1)-.5,r=a/(t-1),l=Math.max(0,1-Math.abs(n)*2)**1.4*r**.75,h=(a*e+i)*4;o.data[h]=255,o.data[h+1]=222,o.data[h+2]=140,o.data[h+3]=l*255}s.putImageData(o,0,0)})}function vh(){return dh??=ga(128,128,s=>{let e=s.createRadialGradient(64,64,4,64,64,63);e.addColorStop(0,"rgba(255,236,160,1)"),e.addColorStop(.35,"rgba(255,200,80,0.55)"),e.addColorStop(1,"rgba(255,180,60,0)"),s.fillStyle=e,s.fillRect(0,0,128,128)})}function xh(){return mh??=ga(256,256,s=>{s.translate(128,128),s.strokeStyle="rgba(120,255,210,0.95)",s.lineWidth=7,s.beginPath(),s.arc(0,0,112,0,Math.PI*2),s.stroke(),s.lineWidth=3,s.beginPath(),s.arc(0,0,92,0,Math.PI*2),s.stroke(),s.fillStyle="rgba(120,255,210,0.95)";for(let e=0;e<12;e++)s.save(),s.rotate(e/12*Math.PI*2),s.fillRect(-10,-106,20,5),s.fillRect(-10,-106,5,12),s.fillRect(5,-99,5,7),s.restore()})}function Ir({biome:s=null}={}){let e=uh(s),t=fh(e),o=new We,a=new Te(t.body,ah());a.castShadow=!0,a.receiveShadow=!0;let i=Ne({vertexColors:!0,rim:1,rimColor:16773808,spec:.7,emissive:13134336,emissiveIntensity:.4}),n=It.sunY-(e?.sunDrop??0),r=new Te(t.sun,i);r.position.y=n,r.scale.setScalar(e?.sunScale??.8),r.castShadow=!0;let l=Ur({mode:"hang",w:1.05,h:1,active:1,amp:.08,speed:3.2,sat:e?.banner[0]??1,val:e?.banner[1]??1,dye:e?.dye??null});l.position.set(-.78,It.bannerY,0),o.add(a,r,l),zt(o,2757632,.02);let h=(d,x)=>new mt({map:d,transparent:!0,opacity:x,depthWrite:!1,blending:bt,fog:!1}),c=3.6*(e?.halo??1),f=new Te(new Ze(c,c),h(vh(),.4));f.position.set(0,n,-.45),f.renderOrder=3;let u=new Te(new Ze(3,22),h(gh(),.6));u.position.set(0,11-.2,-.9),u.renderOrder=3;let p=new Te(new Ze(3.2,3.2),h(xh(),.7));p.rotation.x=-Math.PI/2,p.position.y=.04,p.renderOrder=3;for(let d of[f,u,p])d.userData.noOutline=!0,d.castShadow=!1;return o.add(f,u,p),{group:o,banner:l,sun:r,update(d,x=!1){let M=.5+.5*Math.sin(d*2.6);i.emissiveIntensity=.3+M*.3+(x?.3:0),r.rotation.z=d*.6,f.material.opacity=.28+M*.2,f.scale.setScalar(.95+M*.1),u.material.opacity=(x?.9:.55)+M*.2,p.rotation.z=d*.35,p.material.opacity=.45+M*.35}}}var go=Math.PI*2,si=.09,yh=.075,wh=.022,Ho=.13,bh=-.28,kt=.5,Eh=.04,Mh=30,Th=.96,va=.15,jr=.12,Yr=1.2,rs={period:2.4,width:.7,speed:12,pause:4,after:.25},Qe={living:[8015404,12618322,4861466],hemp:[13480570,15259302,10255950],knot:G.woodDark,fibre:15786168,fibreDim:14205068,iron:5985616,rust:9062954,deadWood:9209724,deadDark:6709850,cut:11040842},Sh=s=>s?{N:10,sides:5,step:.25,glint:!1,flutter:!1,branch:!1}:{N:14,sides:6,step:.16,glint:!0,flutter:!0,branch:!0},xa={uGlint:{value:1},uGlintT:{value:0},uGlintCol:{value:new I(G.glyphGlow)},uRopeCol:{value:[...Qe.living,...Qe.hemp,Qe.knot].map(s=>new I(s))}},oi=null;function ii(){if(oi)return oi;let s=Ne({rim:.8,spec:.15}),e=s.onBeforeCompile;s.onBeforeCompile=(i,n)=>{e(i,n),Object.assign(i.uniforms,xa);let r=!Ke.low;i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 aRope; varying vec4 vRope;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vRope = aRope;`),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
varying vec4 vRope; uniform vec3 uRopeCol[7]; uniform float uGlint; uniform float uGlintT; uniform vec3 uGlintCol;`).replace("#include <color_fragment>",`#include <color_fragment>
{
  float hemp = step(1.5, vRope.z);
  vec3 cb = mix(uRopeCol[0], uRopeCol[3], hemp), ch = mix(uRopeCol[1], uRopeCol[4], hemp), cg = mix(uRopeCol[2], uRopeCol[5], hemp);
  float h = sin(2.0 * vRope.y + vRope.x * 2.2 * 6.2831853);          // two strands, 2.2 turns per tile
  vec3 c = h > 0.0 ? mix(cb, ch, smoothstep(0.15, 0.85, h)) : mix(cb, cg, smoothstep(-0.1, -0.8, h));
  diffuseColor.rgb = mix(c, uRopeCol[6], clamp(vRope.w, 0.0, 1.0));
}`).replace("#include <opaque_fragment>",r?`{
  float cyc = mod(uGlintT + fract(vRope.z) * 0.7, ${rs.period.toFixed(2)});
  float d = (vRope.x - (cyc - 0.1) * ${rs.speed.toFixed(1)}) / ${rs.width.toFixed(2)};
  outgoingLight += uGlintCol * exp(-d * d) * uGlint * 0.3 * (1.0 - clamp(vRope.w, 0.0, 1.0));
}
#include <opaque_fragment>`:"#include <opaque_fragment>")},s.customProgramCacheKey=()=>Ke.low?"liana-rope-v1-lite":"liana-rope-v1";let t=Ne({vertexColors:!0,rim:.55,spec:.1}),o=t.onBeforeCompile;t.onBeforeCompile=(i,n)=>{o(i,n),i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
attribute float aGlow; varying float vGlow;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vGlow = aGlow;`),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
varying float vGlow;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance += diffuseColor.rgb * vGlow * 0.4;`)},t.customProgramCacheKey=()=>Ke.low?"liana-anchor-v1-lite":"liana-anchor-v1";let a=Ne({vertexColors:!0,side:tt,rim:.35});return oi={rope:s,anchor:t,leaf:a},oi}function kh(s){if(s._lianaGlint)return s._lianaGlint;let e={offUntil:-1,level:1};return s.events?.on?.(ge.LIANA,t=>{t.phase==="launch"&&e.level===1&&(e.offUntil=s.t+rs.pause,e.level=rs.after)}),s._lianaGlint=e,e}function qr(s,e){let t=s.liana;if(!t)return 0;let o=e-s.lianaCatchT,a=0;o>=0&&o<.45&&(a+=.12*(.4+.6*wt(t.catchV/14,0,1))*Math.exp(-12.5*o)*Math.sin(21.1*o)/.468);let i=t.e;if(i.fray){let n=i.fray*(s.game.diff?.frayMul??1);a+=.1*co(n-.5,n,i.frayT)}return a}var ya=new qe,ls=new st,Xr=new Y,Jr=new Y(1,1,1),At=(s,e=0)=>{let t=Math.sin(s*127.1+e*311.7)*43758.5453;return t-Math.floor(t)};function Et(s,e,{pos:t=[0,0,0],dir:o=null,scale:a=null,glow:i=0,moss:n=0,mossCol:r=G.mossJade,jitter:l=.1,seed:h=1,capCol:c=null}={}){let f=s.index?s.toNonIndexed():s;f!==s&&s.dispose(),f.deleteAttribute("uv"),o?ls.setFromUnitVectors(new Y(0,1,0),Xr.set(...o).normalize()):ls.identity(),ya.compose(new Y(...t),ls,a?new Y(...a):Jr);let u=f.attributes.normal.clone();f.applyMatrix4(ya);let p=f.attributes.position.count,d=new Float32Array(p*3),x=new Float32Array(p),M=new I(e),m=new I(r),v=c!=null?new I(c):null,g=new I;for(let b=0;b<p;b++){let y=f.attributes.normal.getY(b),z=1+(At(b,h)-.5)*2*l;g.copy(M).multiplyScalar(z),v&&Math.abs(u.getY(b))>.9&&g.copy(v).multiplyScalar(z),n&&y>.3&&g.lerp(m,Math.min(1,(y-.3)*2.2)*n),d[b*3]=g.r,d[b*3+1]=g.g,d[b*3+2]=g.b,x[b]=i}return f.setAttribute("color",new Me(d,3)),f.setAttribute("aGlow",new Me(x,1)),f}function Jt(s,e,t,o,a,i={}){let n=[e[0]-s[0],e[1]-s[1],e[2]-s[2]],r=Math.hypot(...n);return Et(new Oe(o,t,r,i.seg??7,2),a,{...i,pos:[(s[0]+e[0])/2,(s[1]+e[1])/2,(s[2]+e[2])/2],dir:n})}function Zr(s){let e=Pe(s,!1);for(let t of s)t.dispose();return e.computeBoundingSphere(),e}function Rh(s,e){let t=s.game,o=t.map,a=Math.floor(s.x),i=s.y,n=!!o?.isSolid?.(a,i+1),r=At(s.x,s.y)<.5?-1:1,l=s.x*.37+s.y,h=[],c=.12,f,u=(m,v,g)=>h.push(Et(new ke(.085,8,6),G.glyphGlow,{pos:[m,v,g],glow:1,jitter:0}));function p(m,v,g,b){let y=new Ht(g,.045,5,12);return y.deleteAttribute("uv"),ls.setFromUnitVectors(new Y(0,0,1),Xr.set(...v).normalize()),y.applyMatrix4(ya.compose(new Y(...m),ls,Jr)),Et(y,b,{seed:l})}let d=!n&&t.assets?.has?.(s.fray?"dead_stub":"canopy_limb")?t.assets.clone(s.fray?"dead_stub":"canopy_limb"):null;if(s.fray&&n){f="ring-stone",h.push(Jt([0,1.05,0],[0,.52,.02],.05,.045,Qe.iron,{seed:l,jitter:.15})),h.push(Et(new Oe(.14,.14,.05,8),Qe.iron,{pos:[0,.99,.02],seed:l,jitter:.2}));let m=Et(new Ht(.17,.042,6,14),Qe.iron,{pos:[0,.36,.03],seed:l,jitter:.05});Kr(m,l),h.push(m),h.push(Et(new ke(.095,7,5),Qe.hemp[2],{pos:[0,.19,.03],scale:[1,1.2,1],seed:l})),c=.2}else if(s.fray){f="ring-stub";let m=[.16*r,Math.sin(.2),-Math.cos(.2)],v=[0,.26,.12],g=[v[0]+m[0]*1.3,v[1]+m[1]*1.3,v[2]+m[2]*1.3];d||(h.push(Jt(v,g,.2,.24,Qe.deadWood,{seed:l,jitter:.12,capCol:Qe.deadDark})),h.push(Et(new Uo(.13,.3,6),Qe.deadDark,{pos:[v[0]-.05*r,v[1]+.05,v[2]+.1],dir:[.3*r,.4,1],seed:l})),e||h.push(Jt(g,[g[0]+.6*r,g[1]+2.6,g[2]-.6],.16,.06,Qe.deadWood,{seed:l+1,jitter:.12})));let b=p([v[0]+m[0]*.18,v[1]+m[1]*.18,v[2]+m[2]*.18],m,.24,Qe.iron);Kr(b,l),h.push(b),h.push(Et(new ke(.09,7,5),Qe.hemp[2],{pos:[0,.05,.1],scale:[1,1.2,1],seed:l})),c=.08}else if(n){f="knot";let m=new ke(.33,9,7),v=m.attributes.position;for(let g=0;g<v.count;g++){let b=v.getX(g),y=v.getY(g),z=v.getZ(g),E=1+(At(Math.round(b*50)+Math.round(z*50)*.37,Math.round(y*50)+l)-.5)*.3;v.setXYZ(g,b*E,y*E,z*E)}m.computeVertexNormals(),h.push(Et(m,G.rootBrown,{pos:[0,.68,.02],scale:[1,.85,.8],moss:.5,seed:l,jitter:.18}));for(let g=0;g<3;g++){let b=(g-1)*.9+r*.25;h.push(Jt([.12*Math.sin(b),.78,0],[Math.sin(b)*.55,1.12,-.15-.15*g],.07,.035,G.woodDark,{seed:l+g}))}for(let g=0;g<3;g++)h.push(p([0,.14+g*.1,0],[0,1,.15*(g-1)],.1,Qe.living[2]));u(.09*r,.26,.1),c=.42}else{f=s.driven?"rocking":"bough";let m=[.18*r,Math.sin(.21),-Math.cos(.21)],v=[0,.25,.16],g=1.7,b=[v[0]+m[0]*g,v[1]+m[1]*g,v[2]+m[2]*g];if(!d){h.push(Jt(v,b,.25,.3,G.woodDark,{moss:.85,seed:l,jitter:.14,capCol:Qe.cut,seg:8}));for(let y=0;y<2;y++)h.push(Et(new ke(.16,7,5),G.mossJade,{pos:[v[0]+m[0]*(.5+y*.6),v[1]+m[1]*(.5+y*.6)+.24,v[2]+m[2]*(.5+y*.6)],scale:[1.3,.55,1],seed:l+y,jitter:.2}));if(!e){let y=[b[0]+.45*r,b[1]+2.1,b[2]-.5],z=[y[0]+.7*r,y[1]+3.2,y[2]-.5];h.push(Jt(b,y,.26,.17,G.woodDark,{moss:.5,seed:l+2,jitter:.14})),h.push(Et(new ke(.18,7,5),G.woodDark,{pos:y,seed:l})),h.push(Jt(y,z,.17,.07,G.woodDark,{moss:.4,seed:l+3,jitter:.14})),h.push(Jt(y,[y[0]-.9*r,y[1]+1.1,y[2]-.3],.09,.04,G.woodDark,{seed:l+4}))}}h.push(p([v[0]+m[0]*.14,v[1]+m[1]*.14,v[2]+m[2]*.14],m,.29,Qe.living[2])),h.push(p([v[0]+m[0]*.3,v[1]+m[1]*.3,v[2]+m[2]*.3],m,.3,Qe.living[0])),u(.13*r,.02,.24),c=.14}let x=new Te(Zr(h),ii().anchor);x.frustumCulled=!1,x.castShadow=!1,zt(x,G.uiInk,.02);let M=new We;if(f==="rocking"){let m=[.18*r*1.7,.25+Math.sin(.21)*1.7,.16-Math.cos(.21)*1.7];M.position.set(...m),x.position.set(-m[0],-m[1],-m[2])}return M.add(x),d&&(d.position.set(0,.2,-.3),d.traverse(m=>{m.isMesh&&(m.castShadow=!1)}),M.add(d)),{obj:M,kind:f,top:c,rocking:f==="rocking"}}function Kr(s,e){let t=s.attributes.color,o=new I(Qe.rust),a=new I;for(let i=0;i<t.count;i++){let n=At(i*.31,e);n<.45&&(a.setRGB(t.getX(i),t.getY(i),t.getZ(i)).lerp(o,.4+n),t.setXYZ(i,a.r,a.g,a.b))}}function _h(s){let e=[Et(new Oe(si*.9,si*.6,kt,6,1),Qe.hemp[0],{pos:[0,-kt/2,0],seed:s,jitter:.12})];for(let a=0;a<5;a++){let i=a/5*go;e.push(Et(new Uo(.022,.2,3),Qe.fibre,{pos:[Math.cos(i)*.04,-kt-.06,Math.sin(i)*.04],dir:[Math.cos(i)*.8,-1,Math.sin(i)*.5],seed:s+a}))}let t=new Te(Zr(e),ii().anchor);t.frustumCulled=!1,zt(t,G.uiInk,.018);let o=new We;return o.add(t),o.visible=!1,o}var ai=class{constructor(e){this.e=e;let t=e.game;this.low=t.R?.tierName==="low";let o=this.Q=Sh(this.low);this.len=e.len,this.hemp=e.fray>0,this.seed=At(e.x,e.y),this.obj=new We,this.obj.position.set(e.x,e.y,0);let a=Rh(e,this.low);this.anchor=a,this.obj.add(a.obj);let i=this.len,n=new Set;for(let v=-a.top;v<i-.18;v+=o.step)n.add(+v.toFixed(4));if(this.hemp){for(let v of[-.14,-.07,-.03,0,.03,.07,.14])n.add(kt+v);this.knots=[.38,.62,.84].map(v=>+(v*i).toFixed(3));for(let v of this.knots)for(let g of[-.07,-.03,0,.03,.07])n.add(+(v+g).toFixed(4))}else this.knots=[];for(let v of[-.18,-.13,-.09,-.05,0,.05,.09,.115,.13])n.add(+(i+v).toFixed(4));this.rs=Float32Array.from([...n].sort((v,g)=>v-g));let r=this.rs.length,l=o.sides+1;this.nR=r,this.nS=l;let h=new je;this.pos=new Float32Array(r*l*3),this.nrm=new Float32Array(r*l*3);let c=new Float32Array(r*l*4),f=[];for(let v=0;v<r;v++){let g=this.rs[v],b=g>i-.07?wt((g-i+.07)/.06,0,1):0;for(let y=0;y<l;y++){let z=(v*l+y)*4;if(c[z]=g,c[z+1]=y/o.sides*go,c[z+2]=(this.hemp?2:0)+this.seed,c[z+3]=b,v<r-1&&y<o.sides){let E=v*l+y,H=E+l;f.push(E,H,E+1,E+1,H,H+1)}}}h.setAttribute("position",new Me(this.pos,3).setUsage(Bt)),h.setAttribute("normal",new Me(this.nrm,3).setUsage(Bt)),h.setAttribute("aRope",new Me(c,4)),h.setIndex(f),h.boundingSphere=new No(new Y(0,-i/2,0),i+2),this.geo=h,this.rope=new Te(h,ii().rope),this.rope.frustumCulled=!1,zt(this.rope,G.uiInk,wh),this.rope.children[0].frustumCulled=!1,this.obj.add(this.rope),this.nLeaf=this.hemp?11:(i<=4?4:i<=6?5:6)+3;let u=new je;this.lpos=new Float32Array(this.nLeaf*4*3),this.lnrm=new Float32Array(this.nLeaf*4*3);let p=new Float32Array(this.nLeaf*4*3),d=[],x=new I;this.leaves=[];for(let v=0;v<this.nLeaf;v++){let g;if(this.hemp)g=v<6?{neck:!0,s:kt,a:v/6*go+this.seed*3,len:.2+At(v,3)*.1,w:.04,down:.35+At(v,4)*.4,col:v%2?Qe.fibre:Qe.fibreDim}:{tip:!0,s:i+.08,a:(v-6)/5*go,len:.13+At(v,5)*.06,w:.035,down:.8,col:Qe.fibre};else if(v<this.nLeaf-3){let z=this.nLeaf-3,E=z>1?v/(z-1):0;g={s:i*(.36+.52*E)+(At(v,7)-.5)*.2,side:v%2?1:-1,len:.24,w:.13,down:.55,col:v%3===1?G.grassTop:G.mossLime,ph:At(v,9)*go}}else{let z=v-(this.nLeaf-3);g={tuft:!0,s:i+.06,fan:(z-1)*.72,len:z===1?.34:.28,w:.17,col:z===1?G.grassTop:G.mossLime,ph:At(z,11)*go}}this.leaves.push(g),x.set(g.col);let b=x.clone().multiplyScalar(.62);for(let z=0;z<4;z++){let E=z===0?b:x;p.set([E.r,E.g,E.b],(v*4+z)*3)}let y=v*4;d.push(y,y+1,y+2,y,y+2,y+3)}u.setAttribute("position",new Me(this.lpos,3).setUsage(Bt)),u.setAttribute("normal",new Me(this.lnrm,3).setUsage(Bt)),u.setAttribute("color",new Me(p,3)),u.setIndex(d),u.boundingSphere=new No(new Y(0,-i/2,0),i+2),this.leafMesh=new Te(u,ii().leaf),this.leafMesh.frustumCulled=!1,this.obj.add(this.leafMesh),this.hemp&&(this.stub=_h(this.seed),this.obj.add(this.stub),this.stubA=0,this.stubW=0);let M=o.N;this.N=M,this.K=4;let m=()=>new Float32Array(M+1);this.px=m(),this.py=m(),this.pz=m(),this.qx=m(),this.qy=m(),this.qz=m(),this.ns=m(),this.tx=m(),this.ty=m(),this.tz=m(),this.ts=m(),this.mode="free",this.lastT=null,this.snapSeen=!1,this.fallT=0,this.goneK=1,this.restPose(),this.build(0,0)}restPose(){let e=this.e,t=e.th,o=this.N;this.mode="free";for(let a=0;a<=o;a++){let i=a/o*this.len;this.ns[a]=i,this.px[a]=this.qx[a]=i*Math.sin(t),this.py[a]=this.qy[a]=-i*Math.cos(t),this.pz[a]=this.qz[a]=0}this.stubA=0,this.stubW=0,this.snapSeen=!1,this.fallT=0,this.coil=0,this.stub&&(this.stub.visible=!1),this.rope.visible=!0,this.leafMesh.visible=!0,this.goneK=1}resample(e){let t=this.N,o=this.ns,a=[this.tx,this.ty,this.tz];for(let i of[[this.px,this.py,this.pz],[this.qx,this.qy,this.qz]]){for(let n=0;n<=t;n++){let r=e[n],l=0;for(;l<t-1&&o[l+1]<r;)l++;let h=wt((r-o[l])/Math.max(1e-6,o[l+1]-o[l]),0,1);for(let c=0;c<3;c++)a[c][n]=i[c][l]+(i[c][l+1]-i[c][l])*h}for(let n=0;n<3;n++)i[n].set(a[n])}this.ns.set(e)}sync(e,t){let o=this.e;if(this.obj.visible=!o.dormant,o.dormant){this.lastT=null;return}let a=this.lastT==null?0:wt(t-this.lastT,0,1/20);this.lastT==null&&(this.restPose(),o.snapped&&o.uncoilT<0&&(this.snapSeen=!0,this.mode="fall",this.fallT=99,this.goneK=0,this.stub&&(this.stub.visible=!0,this.stubA=o.th))),this.lastT=t;let i=kh(o.game);xa.uGlintT.value=t,xa.uGlint.value=this.Q.glint?o.game.t<i.offUntil?0:i.level:0,this.anchor.rocking&&(this.anchor.obj.rotation.z=.3*(o.pth+(o.th-o.pth)*e)),this.simulate(a,e),this.build(a,t)}simulate(e,t){let o=this.e,a=o.game,i=a.player,n=this.N,r=this.len,l=o.pth+(o.th-o.pth)*t,h=o.loaded&&i?.liana?.e===o;if(o.snapped&&o.uncoilT<0){if(!this.snapSeen){this.snapSeen=!0,this.fallT=0,this.goneK=1;let m=this.ts;for(let v=0;v<=n;v++)m[v]=kt+(r-kt)*v/n;this.resample(m),this.mode="fall",this.stub&&(this.stub.visible=!0,this.stubA=l,this.stubW=16*(Math.sign(o.om||l)||1))}}else o.snapped?(this.mode="uncoil",this.stub&&(this.stub.visible=!1)):(this.snapSeen||this.mode==="uncoil")&&(this.snapSeen=!1,this.restPose());if(this.mode!=="fall"&&this.mode!=="uncoil"){let m=h?"held":"free";if(m!==this.mode){let v=this.ts;if(m==="held"){let g=i.liana.r;for(let b=0;b<=n;b++)v[b]=b<=this.K?g*b/this.K:g+(r-g)*(b-this.K)/(n-this.K)}else for(let g=0;g<=n;g++)v[g]=r*g/n;this.resample(v),this.mode=m}}this.stub?.visible&&(this.stubW+=(-260*(this.stubA-o.th)-11*this.stubW)*e,this.stubA+=this.stubW*e,this.stub.rotation.z=this.stubA);let c=this.px,f=this.py,u=this.pz;if(this.mode==="uncoil"){let m=co(0,1,wt(o.uncoilT/Z.restoreUncoil,0,1));this.coil=1-m,this.uncoilL=Math.max(.15,m*r),this.uncoilTh=l;for(let v=0;v<=n;v++){let g=r*v/n;this.ns[v]=g,c[v]=this.qx[v]=g*Math.sin(l),f[v]=this.qy[v]=-g*Math.cos(l),u[v]=this.qz[v]=0}return}if(this.coil=0,e<=0)return;let p=Math.pow(Th,e*60),d=-Mh*e*e,x=1;if(this.hemp&&h){let m=o.fray*(a.diff?.frayMul??1);x+=.15/r*co(m-.5,m,o.frayT)}if(this.mode==="held"){let m=i.liana,v=m.r,g=this.K,b=a.hero?.root?.position,y=b?b.x-o.x:v*Math.sin(l),z=b?b.y+Z.handY-o.y:-v*Math.cos(l),E=Math.hypot(y,z);for(let W=0;W<=g;W++){let U=W/g;this.ns[W]=v*U,c[W]=this.qx[W]=y*U,f[W]=this.qy[W]=z*U-Eh*Math.sin(Math.PI*U)*Math.min(1,E/2),u[W]=this.qz[W]=0}let H=n-g,D=(r-v)*x/H;for(let W=g+1;W<=n;W++){this.ns[W]=v+(r-v)*(W-g)/H;let U=(c[W]-this.qx[W])*p,ae=(f[W]-this.qy[W])*p;this.qx[W]=c[W],this.qy[W]=f[W],this.qz[W]=u[W],c[W]+=U,f[W]+=ae+d}let L=y/(E||1),_=z/(E||1);for(let W=0;W<3;W++){for(let U=g+1;U<=n;U++){let ae=(this.ns[U]-v)*x;c[U]+=(y+L*ae-c[U])*jr,f[U]+=(z+_*ae-f[U])*jr}for(let U=g+1;U<=n;U++)this.constrain(U-1,U,D,0);for(let U=g+1;U<=n;U++)u[U]=bh*co(0,.2,this.ns[U]-v)}return}if(this.mode==="free"){let m=r/n;for(let b=1;b<=n;b++){let y=(c[b]-this.qx[b])*p,z=(f[b]-this.qy[b])*p,E=(u[b]-this.qz[b])*p;this.qx[b]=c[b],this.qy[b]=f[b],this.qz[b]=u[b],c[b]+=y,f[b]+=z+d,u[b]+=E}c[0]=f[0]=u[0]=0;let v=Math.sin(l),g=Math.cos(l);for(let b=0;b<3;b++){for(let y=1;y<=n;y++){let z=this.ns[y];c[y]+=(z*v-c[y])*va,f[y]+=(-z*g-f[y])*va,u[y]+=(0-u[y])*va}for(let y=1;y<=n;y++)this.constrain(y-1,y,m,0)}return}this.fallT+=e;let M=(r-kt)/n;for(let m=0;m<=n;m++){let v=(c[m]-this.qx[m])*p,g=(f[m]-this.qy[m])*p;this.qx[m]=c[m],this.qy[m]=f[m],this.qz[m]=u[m],c[m]+=v,f[m]+=g+d*1.3,u[m]+=(-.2-u[m])*.1}for(let m=0;m<3;m++)for(let v=1;v<=n;v++)this.constrain(v-1,v,M,.5);this.goneK=1-co(Yr,Yr+.25,this.fallT)}constrain(e,t,o,a){let i=this.px,n=this.py,r=this.pz,l=i[t]-i[e],h=n[t]-n[e],c=r[t]-r[e],f=Math.hypot(l,h,c)||1e-6,u=(f-o)/f;i[e]+=l*u*a,n[e]+=h*u*a,r[e]+=c*u*a,i[t]-=l*u*(1-a),n[t]-=h*u*(1-a),r[t]-=c*u*(1-a)}radius(e,t,o){let a=this.len,i=si+(yh-si)*wt(e/a,0,1);if(this.hemp){let r=(e-kt)/.06;i*=1-(1-t)*Math.exp(-r*r);for(let l of this.knots){let h=(e-l)/.035;i*=1+.55*Math.exp(-h*h)}}let n=e-a;if(n>-Ho){let r=(1+1.6*o)*Math.sqrt(Math.max(0,Ho*Ho-n*n));i=n>0?r:Math.max(i,r)}return i}evalSpine(e,t){let o=this.N,a=this.ns,i=this.px,n=this.py,r=this.pz,l=0;if(e<=a[0])l=0;else if(e>=a[o])l=o-1;else for(;l<o-1&&a[l+1]<e;)l++;let h=a[l],c=a[l+1],f=Math.max(1e-6,c-h),u=(e-h)/f,p=Math.max(0,l-1),d=Math.min(o,l+2),x=Math.max(1e-6,a[l+1]-a[p]),M=Math.max(1e-6,a[d]-a[l]),m=t;for(let g=0;g<3;g++){let b=g===0?i:g===1?n:r,y=b[l],z=b[l+1],E=(b[l+1]-b[p])/x*f,H=(b[d]-b[l])/M*f;if(u<0||u>1){let D=u<0?E:H,L=u<0?y:z,_=u<0?u:u-1;m[g]=L+D*_,m[g+3]=D}else{let D=u*u,L=D*u;m[g]=(2*L-3*D+1)*y+(L-2*D+u)*E+(-2*L+3*D)*z+(L-D)*H,m[g+3]=(6*D-6*u)*y+(3*D-4*u+1)*E+(-6*D+6*u)*z+(3*D-2*u)*H}}let v=Math.hypot(m[3],m[4],m[5])||1;return m[3]/=v,m[4]/=v,m[5]/=v,m}build(e,t){let o=this.e,a=o.game,i=this.Q,n=this.nR,r=this.nS,l=this.pos,h=this.nrm,c=this.len,f=this.mode==="fall",u=this.coil??0,p=this.hemp?o.fray*(a.diff?.frayMul??1):1,d=this.hemp?wt(o.frayT/p,0,1):0,x=.55-.3*d,M=f?this.goneK:1;this.rope.visible=M>.001;let m=$r;for(let v=0;v<n;v++){let g=this.rs[v];if(f&&g<kt&&(g=kt),this.mode==="uncoil"){let Q=Math.sin(this.uncoilTh),fe=-Math.cos(this.uncoilTh),ne=g-c,de=1+1.6*u,xe=ne>=-Ho?this.uncoilL+ne*de:Math.min(g,this.uncoilL-Ho*de);m[0]=xe*Q,m[1]=xe*fe,m[2]=0,m[3]=Q,m[4]=fe,m[5]=0}else this.evalSpine(g,m);let b=m[3],y=m[4],z=m[5],E=-z*b,H=-z*y,D=1-z*z,L=Math.hypot(E,H,D)||1;E/=L,H/=L,D/=L;let _=y*D-z*H,W=z*E-b*D,U=b*H-y*E,ae=this.radius(this.rs[v],x,u)*M,ie=this.rs[v]-c,C=Ho,O=ie>-.02&&ie<C+1e-4,F=O?wt(ie/C,-1,1):0,J=Math.sqrt(1-F*F);for(let Q=0;Q<r;Q++){let fe=Q/i.sides*go,ne=Math.cos(fe),de=Math.sin(fe),xe=-ne*E+de*_,R=-ne*H+de*W,P=-ne*D+de*U,j=(v*r+Q)*3;l[j]=m[0]+xe*ae,l[j+1]=m[1]+R*ae,l[j+2]=m[2]+P*ae,O&&(xe=xe*J+b*F,R=R*J+y*F,P=P*J+z*F),h[j]=xe,h[j+1]=R,h[j+2]=P}}this.geo.attributes.position.needsUpdate=!0,this.geo.attributes.normal.needsUpdate=!0,this.buildLeaves(e,t,d,f,M)}buildLeaves(e,t,o,a,i){let n=this.e,r=this.lpos,l=this.lnrm,h=$r,c=this.len,f=Math.min(1.5,Math.abs(n.om)*c*.12);this.leafMesh.visible=i>.001&&this.mode!=="uncoil";for(let p=0;p<this.nLeaf;p++){let d=this.leaves[p],x=p*12,M=d.s;a&&d.neck&&(M=kt),this.evalSpine(Math.min(M,c+.12),h);let m=h[3],v=h[4],g=h[5],b=-g*m,y=-g*v,z=1-g*g,E=Math.hypot(b,y,z)||1;b/=E,y/=E,z/=E;let H=v*z-g*y,D=g*b-m*z,L=m*y-v*b,_,W,U,ae,ie,C,O=d.len*i,F=d.w*i,J=.03,Q=!1;if(this.hemp)if(d.neck){Q=!a&&o>(1+p%6)/7.5;let S=Math.cos(d.a),w=Math.sin(d.a),T=a?-1:1;_=S*H+w*b*.6+m*d.down*T,W=S*D+w*y*.6+v*d.down*T,U=S*L+w*z*.6+g*d.down*T}else{let S=Math.cos(d.a),w=Math.sin(d.a);_=m*d.down+S*H*.6+w*b*.4,W=v*d.down+S*D*.6+w*y*.4,U=g*d.down+S*L*.6+w*z*.4}else if(d.tuft){let S=d.fan+(this.Q.flutter?Math.sin(t*7+d.ph)*.08*(.3+f):0);_=m*Math.cos(S)+H*Math.sin(S)+b*.15,W=v*Math.cos(S)+D*Math.sin(S)+y*.15,U=g*Math.cos(S)+L*Math.sin(S)+z*.15}else{let S=this.Q.flutter?Math.sin(t*(6+5*f)+d.ph)*(.15+.45*f):0,w=Math.cos(S),T=Math.sin(S),A=H*w+b*T,k=D*w+y*T,B=L*w+z*T;_=A*d.side*.8+m*d.down+b*.25,W=k*d.side*.8+v*d.down+y*.25,U=B*d.side*.8+g*d.down+z*.25}let fe=Math.hypot(_,W,U)||1;_/=fe,W/=fe,U/=fe,ae=W*z-U*y,ie=U*b-_*z,C=_*y-W*b;let ne=Math.hypot(ae,ie,C)||1;ae/=ne,ie/=ne,C/=ne;let de=this.hemp&&!d.neck?.02:.06,xe=this.mode==="held"&&M>this.ns[this.K]-.05?-.14:0,R=h[0]+_*de,P=h[1]+W*de,j=h[2]+U*de+(d.tuft?.03:.02)+xe;if(Q||O<.001){for(let S=0;S<4;S++)r[x+S*3]=R,r[x+S*3+1]=P,r[x+S*3+2]=j;continue}let q=R+_*O*.42,ue=P+W*O*.42,oe=j+U*O*.42;r[x]=R,r[x+1]=P,r[x+2]=j,r[x+3]=q-ae*F*.5,r[x+4]=ue-ie*F*.5,r[x+5]=oe-C*F*.5+J,r[x+6]=R+_*O,r[x+7]=P+W*O,r[x+8]=j+U*O,r[x+9]=q+ae*F*.5,r[x+10]=ue+ie*F*.5,r[x+11]=oe+C*F*.5+J;for(let S=0;S<4;S++)l[x+S*3]=b,l[x+S*3+1]=y,l[x+S*3+2]=z}let u=this.leafMesh.geometry.attributes;u.position.needsUpdate=!0,u.normal.needsUpdate=!0}dispose(){this.geo.dispose(),this.leafMesh.geometry.dispose(),this.anchor.obj.traverse(e=>{e.isMesh&&!e.userData.isOutline&&e.geometry.dispose()}),this.stub?.traverse(e=>{e.isMesh&&!e.userData.isOutline&&e.geometry.dispose()})}},$r=new Float64Array(6);var vo=Math.PI*2,wa=1e-9,ni=class{constructor(e,t){this.game=e,this.cfg=t,this.isLiana=!0,this.dead=!1,this.id=`${t.x},${t.y}`,this.len=t.len,this.x=this.px=t.x+.5,this.y=this.py=t.y,this.sway=(t.sway??Z.swayDefault)*Pt,this.driven=(t.swing??0)>0,this.A=Math.min(t.swing??0,Z.swingMax)*Pt,this.period=wt(t.period||Math.round(Hr(t.len)/.05)*.05,Z.periodMin,Z.periodMax),this.W=vo/this.period,this.phase=t.phase??0,this.fray=(t.fray??0)>0?Math.max(Z.frayMin,t.fray):0,this.pumpMax=Math.min(t.pumpMax||Z.thetaMax,Z.thetaMax),this.seed=(t.x*.37+t.y*.11)%1*vo,this.thf=0,this.wf=0,this.loaded=!1,this.frayT=0,this.frayAcc=0,this.snapped=!1,this.sinceSnap=0,this.uncoilT=-1,this.held=!1,this.lastW=0,this.th=this.angleAt(e.t),this.pth=this.th,this.om=this.angVelAt(e.t),this.dormant=!1,this.buildVisual()}get rider(){return this.loaded?this.game.player:null}angleAt(e){return this.driven?this.A*Math.sin(vo*(e/this.period+this.phase)):this.sway*Math.sin(vo*e/Z.swayPeriod+this.seed)}angVelAt(e){return this.driven?this.A*this.W*Math.cos(vo*(e/this.period+this.phase)):this.sway*(vo/Z.swayPeriod)*Math.cos(vo*e/Z.swayPeriod+this.seed)}angleNow(){return this.th}get aabb(){let e=Math.sin(this.th)*this.len;return{x0:Math.min(this.x,this.x+e)-.1,x1:Math.max(this.x,this.x+e)+.1,y0:this.y-this.len,y1:this.y}}step(e){let t=this.game,o=t.player,a=t.t;this.pth=this.th;let i=t.camera;if(this.dormant=!!i&&Math.abs(this.x-i.focus.x)>i.halfW+this.len+3,this.loaded){let n=o?.liana;if(n&&n.e===this){this.th=n.th,this.om=n.w,this.creak(n.w,n.amp),this.fray&&this.tear(e,o);return}this.loaded=!1}if(this.snapped&&(this.sinceSnap+=e,this.uncoilT>=0?(this.uncoilT+=e,this.uncoilT>=Z.restoreUncoil-wa&&(this.snapped=!1,this.uncoilT=-1)):!this.held&&this.sinceSnap>=Z.restoreAfter-wa&&o&&o.grounded&&!o.dead&&(this.uncoilT=0,this.frayT=0,this.frayAcc=0,this.thf=this.wf=0,t.events.emit(ge.LIANA,{x:this.x,y:this.y,phase:"restore",id:this.id}))),!this.driven&&(this.thf!==0||this.wf!==0)){let n=Z.freeLenK*this.len;this.wf+=(-(Z.g/n)*Math.sin(this.thf)-Z.freeDamp*this.wf)*e,this.thf+=this.wf*e,Math.abs(this.thf)<1e-4&&Math.abs(this.wf)<.001&&(this.thf=this.wf=0)}this.th=this.thf+this.angleAt(a),this.om=this.wf+this.angVelAt(a),this.driven&&!this.dormant&&this.creak(this.om,this.A)}tear(e,t){let o=this.fray*(this.game.diff?.frayMul??1);this.frayT+=e;let a=Math.min(1,this.frayT/o);if(this.frayAcc+=(a<.6?3:3+9*(a-.6)/.4)*e,this.frayAcc>=1){this.frayAcc-=1;let i=this.x+.5*Math.sin(this.th),n=this.y-.5*Math.cos(this.th);this.game.events.emit(ge.LIANA,{x:i,y:n,phase:"fray",id:this.id,fray01:a,nx:i,ny:n})}this.frayT>=o-wa&&this.snap(t)}snap(e){this.snapped=!0,this.sinceSnap=0,this.uncoilT=-1,this.loaded=!1,this.thf=this.wf=0,this.game.events.emit(ge.LIANA,{x:this.x,y:this.y-.5,phase:"snap",id:this.id,ax:this.x,ay:this.y}),e?.onLianaSnap?.(this)}setMode(e){e==="coiled"?(this.loaded&&this.game.player?.onLianaSnap?.(this),this.snapped=!0,this.held=!0,this.sinceSnap=0,this.uncoilT=-1,this.loaded=!1,this.thf=this.wf=0):e==="snapped"?(this.snapped||this.snap(this.loaded?this.game.player:null),this.held=!0):(this.held=!1,this.snapped&&this.uncoilT<0&&(this.uncoilT=0,this.frayT=0,this.frayAcc=0,this.thf=this.wf=0,this.game.events.emit(ge.LIANA,{x:this.x,y:this.y,phase:"restore",id:this.id})))}creak(e,t){this.lastW&&e&&Math.sign(e)!==Math.sign(this.lastW)&&t>20*Pt&&!this.dormant&&this.game.events.emit(ge.LIANA,{x:this.x,y:this.y,phase:"creak",id:this.id,amp:t/Pt}),this.lastW=e}onRelease(e,t){this.loaded=!1,!(this.driven||this.snapped)&&(this.thf=e-this.angleAt(this.game.t),this.wf=.6*t)}reset(){this.loaded=!1,this.snapped=!1,this.sinceSnap=0,this.uncoilT=-1,this.frayT=0,this.frayAcc=0,this.thf=this.wf=0,this.lastW=0,this.th=this.pth=this.angleAt(this.game.t),this.om=this.angVelAt(this.game.t)}buildVisual(){this.vis=new ai(this),this.obj=this.vis.obj}sync(e,t){this.vis.sync(e,t??this.game.t)}remove(){this.dead=!0,this.obj.parent?.remove(this.obj)}};var Ch=(s,e)=>s.x0<e.x1&&s.x1>e.x0&&s.y0<e.y1&&s.y1>e.y0,Lo=class{constructor(e,t,o){this.game=e,this.x=t,this.y=o,this.px=t,this.py=o,this.dead=!1,this.obj=new We,this.w=.8,this.h=.8}get aabb(){return{x0:this.x-this.w/2,x1:this.x+this.w/2,y0:this.y,y1:this.y+this.h}}step(){}sync(e){this.obj.position.set(Ee.lerp(this.px,this.x,e),Ee.lerp(this.py,this.y,e),0)}remove(){this.dead=!0,this.obj.parent?.remove(this.obj)}},Ah={causeway:{scale:.85,ink:.022},sanctum:{scale:.85,ink:.022}};function Hh(s){if(s.coinBatch)return s.coinBatch;let e=new as({shadows:s.R?.tierName!=="low"}),t=Ah[s.level?.def?.biome];t&&(e.scale=t.scale,e.hull.material.uniforms.uThickness.value=t.ink),s.coinBatch=e,s.scene.add(e.group);let o=()=>{let a=s.camera,i=a.cam.position.x,n=(a.halfW||9)+2;e.update(i-n,i+n)};return s.updaters?s.updaters.push(o):e.update(),e}var Po=class extends Lo{constructor(e,t){super(e,t.x,t.y+.2),this.w=.6,this.h=.7,this.popT=-1,this.t=0,this.phase=(t.x*.37+t.y*.61)%6.283,this.transient=!!t.transient,Hh(e).add(this)}pose(e){let t=this.t,o=this.obj.position;return e.x=o.x,e.z=0,e.s=.9,e.y=o.y+.35+Math.sin(t*2.5+this.phase)*.054,e.rot=this.popT>=0?t*25:t*3.2+this.phase,e}step(e){if(this.popT>=0){this.popT+=e,this.y+=e*9*(1-this.popT*2.5),this.popT>.38&&this.remove();return}Ch(this.aabb,this.game.player.aabb)&&this.collect()}collect(){this.game.collectCoin(this.x,this.y+.35),this.remove()}pop(){this.popT=0}sync(e,t){super.sync(e),this.t=t}},hs=class extends Lo{constructor(e,t){super(e,t.x,t.y),this.w=1,this.h=2.4,this.active=!1,this.actK=0,this.actT=0,this.totem=Vr(),this.totem.group.position.z=-.75,this.obj.add(this.totem.group)}step(){let e=this.game.player;!this.active&&!e.dead&&e.x>=this.x-.3&&e.y<this.y+12&&(this.active=!0,this.actT=this.game.t,this.x>=this.game.checkpoint.x-.5&&this.game.setCheckpoint(this.x,this.y))}sync(e,t){super.sync(e);let o=this.active?Math.min(1,Math.max(0,(t-this.actT)/.7)):0;o!==this.actK&&(this.actK=o,this.totem.setActive(o*o*(3-2*o))),this.totem.update(t,o)}},Zt=class extends Lo{constructor(e,t){super(e,t.x,t.y),this.w=.8,this.h=It.sunY+.9,this.taken=!1,this.totem=Ir({biome:e.level?.def?.biome}),this.banner=this.totem.banner,this.obj.add(this.totem.group)}step(e){if(this.taken){this.banner.position.y=Math.max(1.9,this.banner.position.y-e*5);return}let t=this.game.player;if(t.x+X.width/2>this.x-.2&&t.y>this.y-1){this.taken=!0;let o=Ee.clamp((t.y-this.y)/It.grab,0,1);this.game.reachGoal(this,o)}}sync(e,t){super.sync(e),this.totem.update(t,this.taken),this.banner.rotation.y=Math.sin(t*1.3)*.12}},cs=class extends Lo{constructor(e,t,o="up"){super(e,t.x,t.y);let a=new We,i=e.level?.def?.biome;this.carved=i==="causeway"||i==="sanctum";let n=o==="right"?-Math.PI/2:o==="down"?Math.PI:0,r=()=>{let u=new Wt;return u.moveTo(0,.36),u.lineTo(.3,.02),u.lineTo(.11,.02),u.lineTo(.11,-.34),u.lineTo(-.11,-.34),u.lineTo(-.11,.02),u.lineTo(-.3,.02),u.closePath(),new $t(u)},l=this.carved?[zo(r(),9406586,{p:[0,.8,.143],r:[0,0,n],s:[1.36,1.3,1]}),zo(r(),1182986,{p:[0,.8,.147],r:[0,0,n],s:[1.2,1.16,1]})]:[],h=new Te(Gh([zo(new Ie(1.05,1.3,.28),G.stoneLight,{p:[0,.8,0],r:[0,0,.03]}),zo(new Ie(1.2,.18,.4),G.stoneDark,{p:[0,.09,0]}),zo(new Ie(1.12,.12,.34),this.carved?4612159:G.mossJade,{p:[.02,1.49,0],r:[0,0,.03]}),zo(new ke(.2,6,4),this.carved?5663546:G.mossLime,{p:[-.35,1.5,.08],s:[1.3,.5,1]}),...l]),Bh());h.material=ko(h.material,"tablet"),h.castShadow=!0,h.receiveShadow=!0,zt(h,1971212,.018);let c=new Wt;c.moveTo(0,.36),c.lineTo(.3,.02),c.lineTo(.11,.02),c.lineTo(.11,-.34),c.lineTo(-.11,-.34),c.lineTo(-.11,.02),c.lineTo(-.3,.02),c.closePath(),this.arrowMat=new mt({color:G.glyphGlow});let f=new Te(new $t(c),this.arrowMat);f.position.set(0,.8,this.carved?.152:.15),o==="right"?f.rotation.z=-Math.PI/2:o==="down"&&(f.rotation.z=Math.PI),f.userData.noOutline=!0,this.arrow=f,a.add(h,f),a.position.z=-1,a.rotation.y=.12,this.obj.add(a)}sync(e,t){super.sync(e);let o=.5+.5*Math.sin(t*4);this.arrow.scale.setScalar(this.carved?.9+o*.05:.92+o*.14),this.arrowMat.color.setHex(G.glyphGlow).multiplyScalar(this.carved?.42+o*.2:.75+o*.5)}};function e0(s,e){switch(e.ch){case"A":return new cs(s,e,"up");case">":return new cs(s,e,"right");case"V":return new cs(s,e,"down");case"L":{let t=s.level?.def?.lianas?.find(o=>o.x===e.tx&&o.y===e.ty);return t?new ni(s,t):null}default:return null}}var Qr=new qe,zh=new st,Lh=new dt,Ph=new Y,Dh=new Y,ri=new I;function zo(s,e,{p:t=[0,0,0],r:o=[0,0,0],s:a=[1,1,1]}={}){let i=s.index?s.toNonIndexed():s;if(i!==s&&s.dispose(),i.deleteAttribute("uv"),Qr.compose(Ph.set(t[0],t[1],t[2]),zh.setFromEuler(Lh.set(o[0],o[1],o[2])),Dh.set(a[0],a[1],a[2])),i.applyMatrix4(Qr),a[0]*a[1]*a[2]<0){let l=i.attributes.position,h=i.attributes.normal;for(let c=0;c<l.count;c+=3)for(let f of[l,h])for(let u=0;u<3;u++){let p=f.getComponent(c+1,u);f.setComponent(c+1,u,f.getComponent(c+2,u)),f.setComponent(c+2,u,p)}}let n=i.attributes.position.count,r=new Float32Array(n*3);ri.set(e);for(let l=0;l<n;l++)r[l*3]=ri.r,r[l*3+1]=ri.g,r[l*3+2]=ri.b;return i.setAttribute("color",new Me(r,3)),i}function Gh(s){let e=Pe(s,!1);for(let t of s)t.dispose();return e.computeBoundingSphere(),e}var Fh=null;function Bh(s=!1){return s?Ne({vertexColors:!0,rim:.7,spec:.25}):Fh??=Ne({vertexColors:!0,rim:.6,spec:.2})}var t0=1/120,Wh=Object.freeze({axisX:()=>0,held:()=>!1,pressed:()=>!1}),Nh=Object.freeze({preset:"explorer",gameSpeed:1,timer:!1,timeLimit:null,maxHearts:3,heartsMode:!0,heartRegenDelay:10,oneHit:!1,invincible:!1,hurtInvulnMul:1.25,pitRescue:!0,pitRescueY:-2,pitRescueHeartCost:0,rescueDuration:1,rescueInvuln:1.5,lives:5,infiniteLives:!0,enemySpeedMul:.8,enemySightMul:.8,enemyTelegraphMul:1.35,enemyHpBonus:0,coyoteMul:1.5,bufferMul:1.4,lianaGrabMul:1.25,frayMul:1.35,crumbleMul:1.35,checkpoints:"all",extraHazards:!1,scoreMul:1,helpOffers:!1,respawnPower:!1,mercyPowerAfterDeaths:null,guideTrail:!1});function Oh(s,e,t,o=.31){let a=Math.floor(t-.01),i=Math.floor(t+.01),n=l=>s.isSolid(l,a)&&!s.isCrumble?.(l,a)||s.isOneWay(l,a);if(!n(Math.floor(e-o))||!n(Math.floor(e+o)))return!1;let r=Math.floor(e);for(let l=0;l<2;l++){if(s.isSolid(r,i+l))return!1;for(let h=-1;h<=1;h++)if(s.isHazard(r+h,i+l)||s.isHazard(r+h,a))return!1}return!0}var li=class{constructor({renderer:e,R:t,input:o,fx:a,makeHero:i}){this.renderer=e,this.R=t,this.input=o,this.fx=a,this.makeHero=i,this.diff=Nh,this.events=new Ss,this.scene=new Ua,this.camera=new Js(16/9),this.entities=[],this.t=0,this.state="play",this.cutscene=!1,this.stats={coins:0,coinsLevel:0,hearts:3,maxHearts:3,rescues:0,elapsed:0,falls:0}}async load(e){this.level=nn(e),this.map=this.level.map,this.stats.hearts=this.stats.maxHearts=this.diff.maxHearts;let t=new Set((e.props??[]).map(i=>i.name).filter(i=>Fs.includes(i)&&i!=="temple_stepped"));e.map.some(i=>i.includes("="))&&t.add("rope_bridge_segment"),await ji([...t]),this.assets={has:i=>no(i),clone:i=>Zo(i)};let o=await Cr(this,this.level,{tier:this.R.tierName});this.updaters=o.updaters;let a=this.level.start;this.checkpoint={x:a.x,y:a.y},this.safeGround={x:a.x,y:a.y},this.safeT=0,this.player=new ts(this,a.x,a.y),this.hero=await this.makeHero(),this.heroShadow=Nr(1),this.scene.add(this.heroShadow);for(let i of this.level.spawns){let n=null;switch(i.ch){case"o":n=new Po(this,i);break;case"K":n=new hs(this,i);break;case"G":n=new Zt(this,i);break;default:n=e0(this,i)}n&&this.addEntity(n)}for(let i of this.entities)i.spawnAt={x:i.x,y:i.y},i instanceof Zt&&(i.bannerY0=i.banner.position.y);this.allEntities=[...this.entities],this.lianas=this.entities.filter(i=>i.isLiana),this.coinCount=this.entities.filter(i=>i instanceof Po).length,this.camera.snap(this.player,this.level),this.wireEvents(),this.fx?.attach?.(this),this.R.setupPost?.(this.scene,this.camera.cam),this.events.emit(ge.LEVEL_START,{id:e.id,name:e.name})}addEntity(e){this.entities.push(e),this.scene.add(e.obj)}wireEvents(){let e=this.events;e.on(ge.DIE,t=>this.onDeath(t)),e.on(ge.SHAKE,t=>this.camera.shake(t.amount??.2)),e.on(ge.RESPAWN,()=>{for(let t of this.lianas??[])t.reset()})}collectCoin(e,t,o=!1){this.stats.coins++,this.stats.coinsLevel++,this.events.emit(ge.COIN,{x:e,y:t,total:this.stats.coins,fromBlock:o})}loseHeart(){this.stats.hearts--,this.events.emit(ge.HEARTS,{hearts:this.stats.hearts,max:this.stats.maxHearts,delta:-1})}addScore(){}stomp(){}onHeadBump(e,t){this.events.emit(ge.BLOCK_HIT,{x:e+.5,y:t,content:"solid"})}setCheckpoint(e,t){this.checkpoint={x:e,y:t},this.safeGround={x:e,y:t},this.events.emit(ge.CHECKPOINT,{x:e,y:t})}restorePower(){return!1}reachGoal(e,t){this.player.liana&&this.player.leaveLiana("goal"),this.state="clear";let o=this.player;this.events.emit(ge.GOAL,{x:e.x,y:o.y,height01:t,goalY:e.y}),this.clearT=0,this.goal=e,this.slideV=Math.min(0,o.vy)}onDeath(e){this.state="dead",this.deadT=0,this.player.vy=14,this.deathCause=e?.cause,this.respawnDelay=this.deathCause==="pit"||this.deathCause==="water"?.9:1.4}respawn(){let e=this.player;e.resetMotion?.(),e.x=e.px=this.checkpoint.x,e.y=e.py=this.checkpoint.y+.01,e.vx=e.vy=0,e.dead=!1,e.power=0,e.invulnT=1,this.stats.hearts=this.diff.maxHearts,this.safeGround={...this.checkpoint},this.camera.snap(e,this.level),this.state="play",this.events.emit(ge.RESPAWN,{x:e.x,y:e.y})}resetLevel(){let e=this.level.start;for(let t of this.allEntities)t.x=t.px=t.spawnAt.x,t.y=t.py=t.spawnAt.y,t instanceof Po?(t.dead=!1,t.popT=-1,t.obj.parent||this.scene.add(t.obj)):t instanceof hs?t.active=!1:t instanceof Zt?(t.taken=!1,t.banner.position.y=t.bannerY0):t.isLiana&&t.reset();this.entities=[...this.allEntities],Object.assign(this.stats,{coins:0,coinsLevel:0,hearts:this.diff.maxHearts,rescues:0,elapsed:0,falls:0}),this.state="play",this.goal=null,this.clearT=0,this.clearStillT=null,this.victoryT=null,this.clearedEmitted=!1,this.rescueTo=null,this.checkpoint={x:e.x,y:e.y},this.safeGround={x:e.x,y:e.y},this.safeT=0,this.player=new ts(this,e.x,e.y),this.hero.resetSecondary?.(),this.fx&&(this.fx.n=0),this.camera.snap(this.player,this.level)}finishAtEdge(){let e=this.allEntities.find(i=>i instanceof Zt),t=this.player;t.liana&&t.leaveLiana("goal"),t.resetMotion?.(),e&&(e.taken=!0,this.goal=e);let o=this.level.def.clearStopX??e?.x??t.x,a=e?.y??t.y;t.x=t.px=o,t.y=t.py=a,t.vx=t.vy=0,t.grounded=!0,t.facing=1,t.dead=!1,this.state="clear",this.clearT=2,this.clearStillT=2,this.victoryT=2,this.clearedEmitted=!0,this.camera.snap(t,this.level);for(let i of this.lianas)i.step(1/120)}isTempStone(){return!1}isDeadEnd(){return!1}trackSafeGround(e){let t=this.player;this.safeT=t.grounded?this.safeT+e:0,!(this.safeT<.15||!Oh(this.map,t.x,t.y))&&(this.safeGround.x=t.x,this.safeGround.y=t.y)}startRescue(e,t=null){if(!this.diff.pitRescue&&!t?.to||this.state!=="play")return!1;this.state="rescue",this.rescueT=0,this.rescueFrom={x:e.x,y:e.y},t?.to&&(this.rescueTo=t.to),e.resetMotion?.(),e.dead=!1;let o=this.rescueTo??this.safeGround;return this.stats.falls++,this.events.emit(ge.RESCUE,{phase:"start",x:o.x,y:o.y,fromX:e.x,fromY:e.y}),!0}stepRescue(e){let t=this.player,o=this.diff,a=this.rescueFrom,i=this.rescueTo??this.safeGround;this.rescueT+=e;let n=Math.min(1,this.rescueT/o.rescueDuration),r=n*n*(3-2*n);t.px=t.x,t.py=t.y,t.x=a.x+(i.x-a.x)*r,t.y=a.y+(i.y+.4-a.y)*r+Math.sin(r*Math.PI)*2.5,t.vx=(t.x-t.px)/e,t.vy=(t.y-t.py)/e,Math.abs(i.x-a.x)>.05&&(t.facing=Math.sign(i.x-a.x)),t.grounded=!1,!(n<1)&&(t.x=t.px=i.x,t.y=t.py=i.y,t.vx=t.vy=0,t.grounded=!0,t.invulnT=o.rescueInvuln,this.rescueTo=null,this.stats.rescues++,this.state="play",this.events.emit(ge.RESCUE,{phase:"end",x:i.x,y:i.y}))}step(e){for(let t of this.entities)t.px=t.x,t.py=t.y;if(this.t+=e,this.state==="play"){if(this.player.step(e,this.cutscene?Wh:this.input),this.state==="rescue"){this.camera.update(e,this.player,this.level),this.fx?.step?.(e);return}for(let t of this.entities)t.dead||t.step(e);this.entities.some(t=>t.dead)&&(this.entities=this.entities.filter(t=>!t.dead)),this.stats.elapsed+=e,this.trackSafeGround(e)}else if(this.state==="rescue")this.stepRescue(e);else if(this.state==="dead"){this.deadT+=e;let t=this.player;this.deadT>.35&&(t.vy-=40*e,t.y+=t.vy*e),this.deadT>(this.respawnDelay??1.4)&&this.respawn()}else if(this.state==="clear"){this.clearT+=e;let t=this.player,o=this.goal;if(t.px=t.x,t.py=t.y,this.clearT<1.2){let a=o.x-.45-t.x;t.x+=Math.abs(a)<.005?a:a*(1-Math.exp(-e/.04));let i=o.y+It.grab+.3,n=t.y>i?16:7;this.slideV=Math.max(-n,(this.slideV??0)-e*(t.y>i?60:40)),t.y=Math.max(o.y,t.y+this.slideV*e),t.vx=0,t.vy=0,t.grounded=t.y<=o.y+.01}else{let a=this.level.def.clearStopX??1/0;t.vx=t.x<a-.02?Math.min(4.2,(a-t.x)*5+.6):0,t.x=Math.min(a,t.x+t.vx*e),t.y=Math.max(o.y,t.y-e*9),t.grounded=t.y<=o.y+.01,t.facing=1,t.vx===0&&this.clearStillT==null&&(this.clearStillT=this.clearT)}for(let a of this.entities)!a.dead&&a instanceof Zt&&a.step(e);for(let a of this.lianas)a.step(e);this.clearStillT!=null&&this.clearT-this.clearStillT>.15&&!this.clearedEmitted&&(this.clearedEmitted=!0,this.victoryT=this.clearT,this.events.emit(ge.LEVEL_CLEAR,{id:this.level.def.id,coins:this.stats.coinsLevel,coinsTotal:this.coinCount,elapsed:+this.stats.elapsed.toFixed(2),falls:this.stats.falls}))}this.camera.update(e,this.player,this.level),this.fx?.step?.(e)}pose(e,t){let o=this.player,a=this.t-(1-e)*t0;this.renderT=a,this.camera.interpolate(e);let i=Ee.lerp(o.px,o.x,e),n=Ee.lerp(o.py,o.y,e);if(!this.hero.claimed){this.heroShadow.visible=!1,this.poseWorld(e,t,a);return}let r=o.pvisTh+(o.visTh-o.pvisTh)*e;if(r!==0){let p=n+X.height/2,d=i-Z.bodyMid*Math.sin(r),x=p+Z.bodyMid*Math.cos(r)-Z.handY,M=this.t-o.lianaCatchT;if(M<.4){let v=Math.exp(-M/.06);d+=o.lianaSnapX*v,x+=o.lianaSnapY*v}let m=qr(o,a);m&&(d+=m*Math.sin(r),x-=m*Math.cos(r)),this.hero.root.position.set(d,x,0)}else this.hero.root.position.set(i,n,0);let l=o.doomT>=0?this.state==="dead"?1:Math.min(1,(o.doomT+e*t0)/Xs.fade):0;l>0?(this.hero.root.position.y-=.8*l,this.hero.root.scale.setScalar(1-.7*l*l)):this.hero.root.scale.x!==1&&this.hero.root.scale.setScalar(1),this.hero.setFacing(o.facing);let h=o.invulnT>0&&Math.sin(a*40)>0;this.hero.root.visible=!this.hideHero&&!h&&l<1;let c=o.animState(this.state==="dead",this.victoryT!=null?"victory":void 0);c.swingTh=r,this.hero.update(t,c);let f=Math.floor(o.y+.01);for(;f>-3&&!this.map.isSolid(Math.floor(o.x),f-1)&&!this.map.isOneWay(Math.floor(o.x),f-1);)f--;this.heroShadow.visible=!this.hideHero&&f>-3&&this.state!=="dead"&&!(o.doomT>=0),this.heroShadow.position.set(i,f+.03,.1);let u=Math.max(0,o.y-f);this.heroShadow.scale.setScalar(Math.max(.35,1-u*.08)),this.heroShadow.material.opacity=Math.max(.25,1-u*.1),this.poseWorld(e,t,a)}poseWorld(e,t,o){for(let a of this.entities)a.sync(e,o);for(let a of this.updaters)a(o,t);cn(this.camera.cam,this.sunDir,o),this.hero.updateUniforms?.(this.camera.cam,this.sunDir,o),this.fx?.render?.(e,t,this.camera.cam)}render(e,t){this.pose(e,t),this.R.render(this.scene,this.camera.cam)}resize(e,t){this.camera.setAspect(e/t)}dispose(){try{this.env?.dispose?.()}catch(t){console.warn("[env] dispose",t)}this.events.clear(),this.fx?.clear?.();let e=this.hero?.claimed;this.hero?.release?.(),e&&this.hero.root.parent===this.scene&&this.scene.remove(this.hero.root),this.R?.disposeScene?.(this.scene),this.scene.clear()}};var o0=()=>"",Uh=s=>String(s),Do=900,ci=1.55,Ve={PUFF:0,STAR:1,LEAF:2,RING:3,STREAK:4,FLAME:5,CONFETTI:6,DROP:7,FLASH:8},ut=Math.PI*2,s0=[15004394,13625052,16054512],V=Math.random,hi=new I,i0=new Map;function Vh(s){let e=i0.get(s);return e||(hi.set(s),e=new Float32Array([hi.r,hi.g,hi.b]),i0.set(s,e)),e}var ui=class{constructor(){let e=new Qa;e.setAttribute("position",new Ae([-.5,-.5,0,.5,-.5,0,.5,.5,0,-.5,.5,0],3)),e.setIndex([0,1,2,0,2,3]),this.aPos=new Float32Array(Do*3),this.aCol=new Float32Array(Do*3),this.aMisc=new Float32Array(Do*4),this.aExt=new Float32Array(Do*4);let t=(i,n)=>new vs(i,n).setUsage(Bt);e.setAttribute("iPos",t(this.aPos,3)),e.setAttribute("iCol",t(this.aCol,3)),e.setAttribute("iMisc",t(this.aMisc,4)),e.setAttribute("iExt",t(this.aExt,4)),e.instanceCount=0;let o=new He({vertexShader:`
        attribute vec3 iPos; attribute vec3 iCol; attribute vec4 iMisc; attribute vec4 iExt;
        varying vec3 vCol; varying vec2 vUv; varying float vA; varying float vShape; varying vec3 vExt;
        void main(){
          vCol = iCol; vA = iMisc.y; vShape = iMisc.w; vUv = position.xy + 0.5; vExt = iExt.yzw;
          float c = cos(iMisc.z), s = sin(iMisc.z);
          vec2 q = mat2(c, s, -s, c) * (position.xy * vec2(iMisc.x, iMisc.x * iExt.x));
          vec4 mv = modelViewMatrix * vec4(iPos, 1.0);
          mv.xy += q;
          gl_Position = projectionMatrix * mv;
        }`,fragmentShader:`
        varying vec3 vCol; varying vec2 vUv; varying float vA; varying float vShape; varying vec3 vExt;
        void main(){
          vec2 d = vUv - 0.5; float r = length(d); float a = 0.0; vec3 col = vCol; float u = vExt.y;
          if (vShape < 0.5) {            // soft toon puff
            a = smoothstep(0.5, 0.36, r);
            float shade = smoothstep(0.1, -0.35, d.y + d.x * 0.3);
            col = mix(vCol, vCol * 0.72, shade);
          } else if (vShape < 1.5) {     // 4-point sparkle star
            float s = max(0.0, 1.0 - (abs(d.x) * 7.0 + abs(d.y) * 1.1)) + max(0.0, 1.0 - (abs(d.y) * 7.0 + abs(d.x) * 1.1));
            float core = smoothstep(0.2, 0.0, r);
            a = clamp(s + core, 0.0, 1.0); col = mix(vCol, vec3(1.0), core);
          } else if (vShape < 2.5) {     // leaf with a mid-rib
            vec2 p = d * vec2(2.2, 1.0); a = smoothstep(0.5, 0.42, length(p));
            col = vCol * (0.8 + 0.4 * (d.y + 0.5)) * (1.0 - 0.25 * smoothstep(0.03, 0.0, abs(d.x)));
          } else if (vShape < 3.5) {     // shockwave ring (thins out as it expands)
            float w = mix(0.1, 0.02, u);
            a = smoothstep(w, 0.0, abs(r - (0.47 - w))) ;
            col = mix(vCol, vec3(1.0), 0.35 * (1.0 - u));
          } else if (vShape < 4.5) {     // streak / spark line (quad stretched along X = velocity)
            a = (1.0 - smoothstep(0.0, 0.5, abs(d.x))) * smoothstep(0.5, 0.12, abs(d.y));
            col = mix(vCol, vec3(1.0), smoothstep(0.3, 0.0, abs(d.y)) * 0.7);
          } else if (vShape < 5.5) {     // flame teardrop: white-hot core \u2192 colour \u2192 red tip
            vec2 p = vec2(d.x * (1.6 + d.y * 1.4), d.y);
            float body = smoothstep(0.42, 0.18, length(p + vec2(0.0, 0.08)));
            a = body;
            float heat = smoothstep(0.22, 0.02, length(p + vec2(0.0, 0.16))) * (1.0 - u);
            col = mix(vCol, vec3(1.0, 0.93, 0.62), heat) * mix(1.0, 0.55, u);
            col = mix(col, vec3(0.85, 0.18, 0.05), smoothstep(0.35, 1.0, u) * 0.6);
          } else if (vShape < 6.5) {     // confetti card
            a = step(abs(d.x), 0.45) * step(abs(d.y), 0.45);
            col = vCol * (0.75 + 0.5 * vExt.z);
          } else if (vShape < 7.5) {     // water droplet with highlight
            a = smoothstep(0.5, 0.4, r);
            col = mix(vCol, vec3(1.0), smoothstep(0.16, 0.0, length(d - vec2(-0.12, 0.14))));
          } else {                       // soft glow flash
            a = pow(smoothstep(0.5, 0.0, r), 1.6);
          }
          a *= vA;
          if (a < 0.01) discard;
          gl_FragColor = vec4(col, 1.0);
          #include <colorspace_fragment>
          gl_FragColor = vec4(gl_FragColor.rgb * a, a * (1.0 - vExt.x));
        }`,transparent:!0,depthWrite:!1,blending:Ra,blendEquation:_a,blendSrc:Ca,blendDst:Aa});this.mesh=new Te(e,o),this.mesh.frustumCulled=!1,this.mesh.renderOrder=10,this.geo=e;let a=()=>new Float32Array(Do);this.n=0,this.x=a(),this.y=a(),this.z=a(),this.vx=a(),this.vy=a(),this.vz=a(),this.grav=a(),this.drag=a(),this.s0=a(),this.s1=a(),this.rot=a(),this.vr=a(),this.life=a(),this.age=a(),this.cr=a(),this.cg=a(),this.cb=a(),this.shape=a(),this.aspect=a(),this.add=a(),this.flut=a(),this.seed=a(),this.align=a(),this.fields=[this.x,this.y,this.z,this.vx,this.vy,this.vz,this.grav,this.drag,this.s0,this.s1,this.rot,this.vr,this.life,this.age,this.cr,this.cg,this.cb,this.shape,this.aspect,this.add,this.flut,this.seed,this.align],this.density=1,this.onStep=[],this.onFrame=[],this.popups=[],this.layer=null,this.flyPool=[],this.flies=[],this._v=new Y}attach(e){this.game=e,e.scene.add(this.mesh),e.R?.tierName==="low"&&(this.density=.6);let t=e.events;t.on("score",o=>{o.popup!==!1&&this.popup(o.x,o.y,o.amount)}),t.on("gem",o=>this.popup(o.x,o.y+.6,o0("pop.idol"),"idol")),t.on("powerup",o=>this.popup(o.x,o.y+1.2,o0("pop.charm"),"power"))}emit(e,t,o,a,i,n,r,l,h,c){if(this.n>=Do)return-1;let f=this.n++,u=Vh(c);return this.x[f]=t,this.y[f]=o,this.z[f]=a,this.vx[f]=i,this.vy[f]=n,this.vz[f]=0,this.grav[f]=0,this.drag[f]=2,this.s0[f]=l,this.s1[f]=h,this.rot[f]=0,this.vr[f]=0,this.life[f]=r,this.age[f]=0,this.cr[f]=u[0],this.cg[f]=u[1],this.cb[f]=u[2],this.shape[f]=e,this.aspect[f]=1,this.add[f]=0,this.flut[f]=0,this.seed[f]=V()*ut,this.align[f]=0,f}kill(e){let t=--this.n;if(e===t)return;let o=this.fields;for(let a=0;a<o.length;a++)o[a][e]=o[a][t]}count(e){return Math.max(1,Math.round(e*this.density))}dust(e,t,o=6,a=G.dust??15918792,i=1){for(let n=this.count(o);n-- >0;){let r=(V()-.5)*Math.PI,l=this.emit(Ve.PUFF,e+(V()-.5)*.4,t+.1,.2+V()*.4,Math.sin(r)*(2+V()*2.5),.8+V()*1.6,.35+V()*.3,(.35+V()*.25)*i,.05,a);l>=0&&(this.drag[l]=5,this.grav[l]=-1.5)}}landDust(e,t,o){let a=this.count(4+o*10);for(let i=0;i<a;i++){let n=i%2?1:-1,r=(3+o*7)*(.5+V()*.7),l=this.emit(Ve.PUFF,e+n*(.2+V()*.2),t+.08,.15+V()*.5,n*r,.4+V()*(1+o*2),.35+V()*.3+o*.2,(.28+V()*.2)*(.8+o*.8),.06,15852482);l>=0&&(this.drag[l]=6,this.grav[l]=-1.2,this.rot[l]=V()*ut)}if(o>.55){this.ground(e,t+.05,.4,2.4+o*1.5,16773584,.35);for(let i=this.count(4+o*4);i-- >0;){let n=this.emit(Ve.DROP,e+(V()-.5)*.6,t+.1,.4,(V()-.5)*6,3+V()*4,.5+V()*.3,.12,.08,G.stoneMid??10127984);n>=0&&(this.grav[n]=24,this.drag[n]=1)}}}jumpDust(e,t,o){let a=this.count(o==="spring"?3:5);for(let i=0;i<a;i++){let n=i%2?1:-1,r=this.emit(Ve.PUFF,e+n*.15,t+.05,.3+V()*.3,n*(1.5+V()*2),-.2+V()*.6,.3+V()*.2,.3+V()*.15,.05,15852482);r>=0&&(this.drag[r]=6)}o==="spring"&&this.ground(e,t+.2,.5,2.6,G.flowerRed??14700586,.3,.6)}wallKick(e,t,o){let a=e+o*.35;for(let i=this.count(5);i-- >0;){let n=this.emit(Ve.PUFF,a,t+.4+V()*.8,ci,-o*(1.5+V()*2.5),(V()-.3)*2,.35+V()*.2,.3+V()*.15,.05,15391672);n>=0&&(this.drag[n]=5)}this.streaks(a,t+.8,4,16773312,-o,.6,7)}runPuff(e,t,o,a=1){let i=this.emit(Ve.PUFF,e-o*.25,t+.08,.2+V()*.4,-o*(.6+V()*1.2)*a,.5+V()*.9,.35+V()*.25,(.18+V()*.16)*(.7+a*.5),.36*a,15720639);i>=0&&(this.drag[i]=4,this.grav[i]=-.8,this.rot[i]=V()*ut)}skidSmoke(e,t,o){let a=this.emit(Ve.PUFF,e+o*.3,t+.06,.2+V()*.5,o*(1+V()*2),.6+V()*1.2,.45+V()*.25,.22+V()*.12,.5,15064267);a>=0&&(this.drag[a]=3.5,this.grav[a]=-1.5,this.rot[a]=V()*ut),V()<.35&&this.streaks(e+o*.2,t+.05,1,16773832,-o,.25,6)}wallSlide(e,t,o,a){let i=e+o*.33,n=t+.25,r=this.emit(Ve.PUFF,i,n+V()*.15,ci,-o*(.6+V()*1),.5+V()*.9,.45+V()*.25,.26+V()*.14,.55,V()<.5?13217408:14864292);if(r>=0&&(this.drag[r]=4,this.grav[r]=-.6,this.rot[r]=V()*ut),V()<.45){let l=this.emit(Ve.PUFF,i,t+1+V()*.2,ci,-o*(.4+V()*.6),.3+V()*.5,.35+V()*.2,.18+V()*.1,.36,14074263);l>=0&&(this.drag[l]=4,this.grav[l]=-.4,this.rot[l]=V()*ut)}if(V()<.5){let l=this.emit(Ve.STREAK,i,n+.1,ci,-o*(1+V()*2),1.5+V()*2.5,.18+V()*.12,.2,.08,V()<.5?16769674:16757575);l>=0&&(this.grav[l]=14,this.drag[l]=2,this.align[l]=1,this.aspect[l]=.22,this.add[l]=.9)}}sparkle(e,t,o=8,a=G.goldLight,i=1){for(let n=0,r=this.count(o);n<r;n++){let l=n/r*ut+V()*.4,h=(3+V()*3)*i,c=this.emit(Ve.STAR,e,t,.5,Math.cos(l)*h,Math.sin(l)*h,.45+V()*.25,.45,0,a);c>=0&&(this.drag[c]=4,this.rot[c]=V(),this.vr[c]=6,this.add[c]=.6)}}streaks(e,t,o,a,i=0,n=.5,r=9){for(let l=0,h=this.count(o);l<h;l++){let c=V()*ut;i&&(c=(i>0?0:Math.PI)+(V()-.5)*1.6);let f=r*(.6+V()*.6),u=this.emit(Ve.STREAK,e,t,.55,Math.cos(c)*f,Math.sin(c)*f,.18+V()*.14,n,n*.3,a);u>=0&&(this.drag[u]=6,this.align[u]=1,this.aspect[u]=.16,this.add[u]=.85,this.grav[u]=6)}}ring(e,t,o,a,i,n=.35,r=.7){let l=this.emit(Ve.RING,e,t,.6,0,0,n,o,a,i);return l>=0&&(this.add[l]=r),l}ground(e,t,o,a,i,n=.35,r=.3){let l=this.ring(e,t,o,a,i,n,r);l>=0&&(this.aspect[l]=.28)}flash(e,t,o,a,i=.16){let n=this.emit(Ve.FLASH,e,t,.7,0,0,i,o,o*1.3,a);n>=0&&(this.add[n]=1)}stompBurst(e,t,o=1,a){let i=Math.min(6,o);this.flash(e,t,1.4+i*.2,16774336,.12),this.ring(e,t,.4,2.4+i*.35,16773296,.3,.8),this.sparkle(e,t,5+i,16769146,.9),this.streaks(e,t,6+i,16777215,0,.55,10);for(let n=this.count(6);n-- >0;){let r=V()*ut,l=3+V()*4,h=this.emit(Ve.LEAF,e,t,.4,Math.cos(r)*l,Math.sin(r)*l+2,.55+V()*.3,.3,.1,a?a[n%a.length]:n%2?G.grassTip:G.leafTeal);h>=0&&(this.drag[h]=3,this.grav[h]=12,this.rot[h]=V()*6,this.vr[h]=10)}}burst(e,t,o=10,a){for(let i=this.count(o);i-- >0;){let n=V()*ut,r=3+V()*4,l=this.emit(Ve.LEAF,e,t,.4,Math.cos(n)*r,Math.sin(n)*r+2,.5+V()*.3,.3,.05,a?a[i%a.length]:i%2?G.grassTip:G.leafTeal);l>=0&&(this.drag[l]=3,this.grav[l]=12,this.rot[l]=V()*6,this.vr[l]=10)}this.flash(e,t,1.6,16777215,.16)}chips(e,t,o,a=G.stoneMid??10127984,i=5){for(let n=this.count(o);n-- >0;){let r=this.emit(Ve.CONFETTI,e+(V()-.5)*.6,t,.45,(V()-.5)*5,i*(.5+V()*.7),.5+V()*.3,.14+V()*.08,.1,a);r>=0&&(this.grav[r]=26,this.drag[r]=1,this.rot[r]=V()*ut,this.vr[r]=(V()-.5)*20)}}implode(e,t,o=6,a=13482138,i=.9,n=.35){for(let r=this.count(o);r-- >0;){let l=r/o*ut+V()*.5,h=Math.cos(l)*i,c=Math.sin(l)*i*.6,f=this.emit(Ve.PUFF,e+h,t+c,.5,-h/n,-c/n,n,.3,.12,a);f>=0&&(this.drag[f]=0,this.add[f]=.15)}}leaves(e,t,o,a=.8){let i=[G.grassTip??10275898,G.leafTeal??3116906,G.grassMid??5941306,G.flowerOrange??15764004];for(let n=this.count(o);n-- >0;){let r=this.emit(Ve.LEAF,e+(V()-.5)*a,t+V()*.3,.3+V()*.5,(V()-.5)*2.2,1.5+V()*2.5,1.2+V()*.9,.26+V()*.12,.2,i[n%(V()<.15?4:3)]);r>=0&&(this.grav[r]=5,this.drag[r]=2.5,this.flut[r]=1.6+V()*1.4,this.rot[r]=V()*ut,this.vr[r]=(V()-.5)*6)}}flame(e,t,o=.5,a=16747036){let i=this.emit(Ve.FLAME,e+(V()-.5)*o*.35,t,.25,(V()-.5)*.4,1.2+V()*1.2,.35+V()*.25,o*(.85+V()*.4),o*.3,V()<.3?16734740:a);i>=0&&(this.drag[i]=1.5,this.grav[i]=-1.5,this.add[i]=.45,this.flut[i]=.5,this.aspect[i]=1.4)}ember(e,t,o=16760896){let a=this.emit(Ve.FLASH,e,t,.5,(V()-.5)*.8,1+V()*1.6,.5+V()*.4,.2+V()*.12,.02,o);a>=0&&(this.drag[a]=1.5,this.add[a]=1,this.flut[a]=.8)}confetti(e,t,o,a=1){let i=[G.heroScarf??14168620,G.gold??15905076,G.jade??3129231,G.flowerOrange??15764004,G.flowerMagenta??13648010,16774360];for(let n=this.count(o);n-- >0;){let r=Math.PI/2+(V()-.5)*1.8*a,l=7+V()*8,h=this.emit(Ve.CONFETTI,e,t,.3+V()*.8,Math.cos(r)*l,Math.sin(r)*l,2+V()*1.4,.2+V()*.08,.16,i[n%i.length]);h>=0&&(this.grav[h]=9,this.drag[h]=2.2,this.flut[h]=1.2+V(),this.rot[h]=V()*ut,this.vr[h]=(V()-.5)*14,this.aspect[h]=.6)}}splash(e,t,o=1,a=0){let i=[G.waterShallow??8380624,15400955,G.waterMid??3125416];for(let n=this.count(18*o+a*16);n-- >0;){let r=n<a*16,l=Math.PI/2+(V()-.5)*(r?.5:1.5),h=r?11+V()*7:(5+V()*7)*o,c=this.emit(Ve.DROP,e+(V()-.5)*.5,t,.4+V()*.4,Math.cos(l)*h,Math.sin(l)*h,.6+V()*.4,.14+V()*.12,.08,i[n%3]);c>=0&&(this.grav[c]=26,this.drag[c]=.8,this.add[c]=.25)}this.ground(e,t+.05,.5,3.4*o,14680056,.55,.4),this.ground(e,t+.05,.3,2*o,14680056,.75,.4);for(let n=this.count(5+a*6);n-- >0;){let r=n<a*6?6+V()*8:1+V()*2,l=this.emit(Ve.PUFF,e+(V()-.5)*.8,t+.2,.5,(V()-.5)*2,r,.6+V()*.3,.4,.9,15400955);l>=0&&(this.drag[l]=2.2,this.grav[l]=3,this.add[l]=.2)}}mistSwallow(e,t,o=0,a=-8){for(let i=this.count(10);i-- >0;){let n=i/10*ut+V()*.4,r=.4+V()*.4,l=this.emit(Ve.PUFF,e+Math.cos(n)*r,t+.5+Math.sin(n)*r*.8,.6+V()*.5,o*.9+Math.cos(n)*1.2,a*.9+Math.sin(n)*1.2,.5+V()*.2,.4+V()*.2,1.3+V()*.5,s0[i%3]);l>=0&&(this.drag[l]=1.2,this.rot[l]=V()*ut,this.add[l]=.1)}}mistPuff(e,t,o,a,i){let n=this.emit(Ve.PUFF,e+(V()-.5)*.9,t+.2+V()*1.4,.7+V()*.4,o*.95,a*.95+(V()-.3)*1.5,.35+V()*.15,.5+i*.4,1.1+i*.9,s0[Math.floor(V()*3)]);n>=0&&(this.drag[n]=.6,this.grav[n]=0,this.rot[n]=V()*ut,this.add[n]=.08)}popup(e,t,o,a=""){if(!this.layer)return;let i=document.createElement("div");i.className="popup "+a,i.textContent=typeof o=="number"?Uh(o):o,this.layer.appendChild(i);let n=0;for(let r of this.popups)r.t<.45&&Math.abs(r.x-e)<1.3&&Math.abs(r.y+r.stack-(t+n))<.5&&(n=r.y+r.stack-t+.55);this.popups.push({el:i,x:e,y:t,t:0,stack:n,lift:0,w:0,h:0})}coinFly(e,t){if(!this.layer||this.flies.length>10)return;let o=this.flyPool.pop();o||(o=document.createElement("div"),o.style.cssText="position:absolute;left:0;top:0;width:22px;height:22px;margin:-11px 0 0 -11px;border-radius:50%;pointer-events:none;will-change:transform,opacity;background:radial-gradient(circle at 35% 30%,#fff6b0 0,#ffc21a 55%,#c77800 100%);border:2px solid #6a3a00;box-shadow:0 0 10px rgba(255,210,90,.8)"),this.layer.appendChild(o);let i=(document.querySelector("#coins .ico")||document.getElementById("coins"))?.getBoundingClientRect?.();this.flies.push({el:o,x:e,y:t,t:0,tx:i?i.left+i.width/2:60,ty:i?i.top+i.height/2:30,sx:0,sy:0,init:!1})}step(e){for(let o=0;o<this.onStep.length;o++)this.onStep[o](e);let t=0;for(;t<this.n;){let o=this.age[t]+=e;if(o>=this.life[t]){this.kill(t);continue}let a=Math.exp(-this.drag[t]*e);this.vx[t]*=a,this.vy[t]=this.vy[t]*a-this.grav[t]*e;let i=0;this.flut[t]&&(i=Math.sin(o*5.5+this.seed[t])*this.flut[t]),this.x[t]+=(this.vx[t]+i)*e,this.y[t]+=this.vy[t]*e,this.z[t]+=this.vz[t]*e,this.rot[t]+=this.vr[t]*e,t++}}render(e,t,o){for(let c=0;c<this.onFrame.length;c++)this.onFrame[c](t,o);let a=this.n,i=this.aPos,n=this.aCol,r=this.aMisc,l=this.aExt;for(let c=0;c<a;c++){let f=this.age[c]/this.life[c],u=this.shape[c],p=c*3,d=c*4;i[p]=this.x[c],i[p+1]=this.y[c],i[p+2]=this.z[c],n[p]=this.cr[c],n[p+1]=this.cg[c],n[p+2]=this.cb[c];let x,M,m=this.rot[c],v=this.aspect[c];if(u===Ve.RING){let g=1-(1-f)*(1-f)*(1-f);x=this.s0[c]+(this.s1[c]-this.s0[c])*g,M=Math.pow(1-f,1.5)}else if(u===Ve.STAR)x=(this.s0[c]+(this.s1[c]-this.s0[c])*f)*(Math.sin(Math.min(1,f*1.4)*Math.PI)+.2),M=1-f*f*f;else if(u===Ve.FLASH)x=this.s0[c]+(this.s1[c]-this.s0[c])*f,M=1-f;else if(u===Ve.PUFF){let g=Math.min(1,f*5);x=(this.s0[c]+(this.s1[c]-this.s0[c])*f)*(.55+.45*g),M=1-f*f}else x=this.s0[c]+(this.s1[c]-this.s0[c])*f,M=1-f*f*f;if(this.align[c]){let g=this.vx[c],b=this.vy[c],y=Math.sqrt(g*g+b*b);m=Math.atan2(b,g),x*=.6+Math.min(1.6,y*.09)}else u===Ve.CONFETTI&&this.flut[c]&&(v=.25+Math.abs(Math.cos(this.age[c]*9+this.seed[c]))*.75);r[d]=x,r[d+1]=M,r[d+2]=m,r[d+3]=u,l[d]=v,l[d+1]=this.add[c],l[d+2]=f,l[d+3]=u===Ve.CONFETTI?Math.abs(Math.cos(this.age[c]*9+this.seed[c])):this.seed[c]}this.geo.instanceCount=a;let h=this.geo.attributes;this.upload(h.iPos,a*3),this.upload(h.iCol,a*3),this.upload(h.iMisc,a*4),this.upload(h.iExt,a*4),this.renderDom(t,o)}upload(e,t){t!==0&&(e.clearUpdateRanges&&(e.clearUpdateRanges(),e.addUpdateRange(0,t)),e.needsUpdate=!0)}renderDom(e,t){if(!this.popups.length&&!this.flies.length)return;let o=this._v,a=innerWidth,i=innerHeight,n=this.game?.player,r=this.game?.camera,l=r?.halfH?i/(2*r.halfH):40;for(let h=this.popups.length-1;h>=0;h--){let c=this.popups[h];if(c.t+=e,c.t>1){c.el.remove(),this.popups[h]=this.popups[this.popups.length-1],this.popups.pop();continue}if(n&&!n.dead&&n.x>-100){c.w||(c.w=(c.el.offsetWidth||40)/2/l,c.h=(c.el.offsetHeight||20)/2/l);let x=c.y+c.lift+c.t*1.6;Math.abs(c.x-n.x)<.5+c.w&&x-c.h<n.y+2&&x+c.h+c.stack>n.y-.1&&(c.lift+=n.y+2.05+c.h-x,c.near=!0)}o.set(c.x,c.y+c.stack+c.lift+c.t*1.6,.5).project(t);let f=(o.x*.5+.5)*a,u=(-o.y*.5+.5)*i,p=c.t<.12?.6+c.t/.12*.7:c.t<.22?1.3-(c.t-.12)/.1*.3:1;c.el.style.transform=`translate(${f}px, ${u}px) translate(-50%, -50%) scale(${p})`;let d=c.near?.55:.7;c.el.style.opacity=c.t>d?String(Math.max(0,1-(c.t-d)/(1-d))):"1"}for(let h=this.flies.length-1;h>=0;h--){let c=this.flies[h];c.init||(o.set(c.x,c.y,.5).project(t),c.sx=(o.x*.5+.5)*a,c.sy=(-o.y*.5+.5)*i,c.init=!0),c.t+=e;let f=.5,u=Math.min(1,c.t/f),p=u*u*(3-2*u),d=c.sx+(c.tx-c.sx)*p,x=c.sy+(c.ty-c.sy)*p-Math.sin(u*Math.PI)*60,M=1-.35*u;c.el.style.transform=`translate(${d}px, ${x}px) scale(${M})`,c.el.style.opacity=u>.9?String((1-u)*10):"1",u>=1&&(c.el.remove(),this.flyPool.push(c.el),this.flies[h]=this.flies[this.flies.length-1],this.flies.pop(),this.onCoinArrive?.())}}clear(){this.n=0,this.geo.instanceCount=0;for(let e of this.popups)e.el.remove();this.popups=[];for(let e of this.flies)e.el.remove();this.flies=[],this.onStep.length=0,this.onFrame.length=0}};var Go={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform float opacity;

		uniform sampler2D tDiffuse;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );
			gl_FragColor = opacity * texel;


		}`};var Mt=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},Ih=new Za(-1,1,1,-1,0,1),ba=class extends je{constructor(){super(),this.setAttribute("position",new Ae([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Ae([0,2,0,0,2,0],2))}},jh=new ba,Qt=class{constructor(e){this._mesh=new Te(jh,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Ih)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var eo=class extends Mt{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof He?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=gt.clone(e.uniforms),this.material=new He({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Qt(this.material)}render(e,t,o){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=o.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var us=class extends Mt{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,o){let a=e.getContext(),i=e.state;i.buffers.color.setMask(!1),i.buffers.depth.setMask(!1),i.buffers.color.setLocked(!0),i.buffers.depth.setLocked(!0);let n,r;this.inverse?(n=0,r=1):(n=1,r=0),i.buffers.stencil.setTest(!0),i.buffers.stencil.setOp(a.REPLACE,a.REPLACE,a.REPLACE),i.buffers.stencil.setFunc(a.ALWAYS,n,4294967295),i.buffers.stencil.setClear(r),i.buffers.stencil.setLocked(!0),e.setRenderTarget(o),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),i.buffers.color.setLocked(!1),i.buffers.depth.setLocked(!1),i.buffers.color.setMask(!0),i.buffers.depth.setMask(!0),i.buffers.stencil.setLocked(!1),i.buffers.stencil.setFunc(a.EQUAL,1,4294967295),i.buffers.stencil.setOp(a.KEEP,a.KEEP,a.KEEP),i.buffers.stencil.setLocked(!0)}},fi=class extends Mt{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var pi=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let o=e.getSize(new De);this._width=o.width,this._height=o.height,t=new Kt(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Yt}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new eo(Go),this.copyPass.material.blending=ka,this.timer=new en}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),o=!1;for(let a=0,i=this.passes.length;a<i;a++){let n=this.passes[a];if(n.enabled!==!1){if(n.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(a),n.render(this.renderer,this.writeBuffer,this.readBuffer,e,o),n.needsSwap){if(o){let r=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(r.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(r.EQUAL,1,4294967295)}this.swapBuffers()}us!==void 0&&(n instanceof us?o=!0:n instanceof fi&&(o=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new De);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let o=this._width*this._pixelRatio,a=this._height*this._pixelRatio;this.renderTarget1.setSize(o,a),this.renderTarget2.setSize(o,a);for(let i=0;i<this.passes.length;i++)this.passes[i].setSize(o,a)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var di=class extends Mt{constructor(e,t,o=null,a=null,i=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=o,this.clearColor=a,this.clearAlpha=i,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new I}render(e,t,o){let a=e.autoClear;e.autoClear=!1;let i,n;this.overrideMaterial!==null&&(n=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(i=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:o),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(i),this.overrideMaterial!==null&&(this.scene.overrideMaterial=n),e.autoClear=a}};var a0={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new I(0)},defaultOpacity:{value:0}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;

			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec3 defaultColor;
		uniform float defaultOpacity;
		uniform float luminosityThreshold;
		uniform float smoothWidth;

		varying vec2 vUv;

		void main() {

			vec4 texel = texture2D( tDiffuse, vUv );

			float v = luminance( texel.xyz );

			vec4 outputColor = vec4( defaultColor.rgb, defaultOpacity );

			float alpha = smoothstep( luminosityThreshold, luminosityThreshold + smoothWidth, v );

			gl_FragColor = mix( outputColor, texel, alpha );

		}`};var Fo=class s extends Mt{constructor(e,t=1,o,a){super(),this.strength=t,this.radius=o,this.threshold=a,this.resolution=e!==void 0?new De(e.x,e.y):new De(256,256),this.clearColor=new I(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let i=Math.round(this.resolution.x/2),n=Math.round(this.resolution.y/2);this.renderTargetBright=new Kt(i,n,{type:Yt,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let c=0;c<this.nMips;c++){let f=new Kt(i,n,{type:Yt,depthBuffer:!1});f.texture.name="UnrealBloomPass.h"+c,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);let u=new Kt(i,n,{type:Yt,depthBuffer:!1});u.texture.name="UnrealBloomPass.v"+c,u.texture.generateMipmaps=!1,this.renderTargetsVertical.push(u),i=Math.round(i/2),n=Math.round(n/2)}let r=a0;this.highPassUniforms=gt.clone(r.uniforms),this.highPassUniforms.luminosityThreshold.value=a,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new He({uniforms:this.highPassUniforms,vertexShader:r.vertexShader,fragmentShader:r.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];i=Math.round(this.resolution.x/2),n=Math.round(this.resolution.y/2);for(let c=0;c<this.nMips;c++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[c])),this.separableBlurMaterials[c].uniforms.invSize.value=new De(1/i,1/n),i=Math.round(i/2),n=Math.round(n/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let h=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=h,this.bloomTintColors=[new Y(1,1,1),new Y(1,1,1),new Y(1,1,1),new Y(1,1,1),new Y(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=gt.clone(Go.uniforms),this.blendMaterial=new He({uniforms:this.copyUniforms,vertexShader:Go.vertexShader,fragmentShader:Go.fragmentShader,premultipliedAlpha:!0,blending:bt,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new I,this._oldClearAlpha=1,this._basic=new mt,this._fsQuad=new Qt(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let o=Math.round(e/2),a=Math.round(t/2);this.renderTargetBright.setSize(o,a);for(let i=0;i<this.nMips;i++)this.renderTargetsHorizontal[i].setSize(o,a),this.renderTargetsVertical[i].setSize(o,a),this.separableBlurMaterials[i].uniforms.invSize.value=new De(1/o,1/a),o=Math.round(o/2),a=Math.round(a/2)}render(e,t,o,a,i){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let n=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),i&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=o.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=o.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let r=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=r.texture,this.separableBlurMaterials[l].uniforms.direction.value=s.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=s.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),r=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,i&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(o),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=n}_getSeparableBlurMaterial(e){let t=[],o=e/3;for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(o*o))/o);let a=[],i=[];for(let n=1;n<e;n+=2){let r=t[n],l=n+1<e?t[n+1]:0,h=r+l;a.push((n*r+(n+1)*l)/h),i.push(h)}return new He({defines:{KERNEL_PAIRS:a.length},uniforms:{colorTexture:{value:null},invSize:{value:new De(.5,.5)},direction:{value:new De(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:a},gaussianWeights:{value:i}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				#include <common>

				varying vec2 vUv;

				uniform sampler2D colorTexture;
				uniform vec2 invSize;
				uniform vec2 direction;
				uniform float centerWeight;
				uniform float gaussianOffsets[KERNEL_PAIRS];
				uniform float gaussianWeights[KERNEL_PAIRS];

				void main() {

					vec3 diffuseSum = texture2D( colorTexture, vUv ).rgb * centerWeight;

					for ( int i = 0; i < KERNEL_PAIRS; i ++ ) {

						vec2 uvOffset = direction * invSize * gaussianOffsets[ i ];
						vec3 sample1 = texture2D( colorTexture, vUv + uvOffset ).rgb;
						vec3 sample2 = texture2D( colorTexture, vUv - uvOffset ).rgb;
						diffuseSum += ( sample1 + sample2 ) * gaussianWeights[ i ];

					}

					gl_FragColor = vec4( diffuseSum, 1.0 );

				}`})}_getCompositeMaterial(e){return new He({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

				varying vec2 vUv;

				void main() {

					vUv = uv;
					gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

				}`,fragmentShader:`

				varying vec2 vUv;

				uniform sampler2D blurTexture1;
				uniform sampler2D blurTexture2;
				uniform sampler2D blurTexture3;
				uniform sampler2D blurTexture4;
				uniform sampler2D blurTexture5;
				uniform float bloomStrength;
				uniform float bloomRadius;
				uniform float bloomFactors[NUM_MIPS];
				uniform vec3 bloomTintColors[NUM_MIPS];

				float lerpBloomFactor( const in float factor ) {

					float mirrorFactor = 1.2 - factor;
					return mix( factor, mirrorFactor, bloomRadius );

				}

				void main() {

					// 3.0 for backwards compatibility with previous alpha-based intensity
					vec3 bloom = 3.0 * bloomStrength * (
						lerpBloomFactor( bloomFactors[ 0 ] ) * bloomTintColors[ 0 ] * texture2D( blurTexture1, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 1 ] ) * bloomTintColors[ 1 ] * texture2D( blurTexture2, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 2 ] ) * bloomTintColors[ 2 ] * texture2D( blurTexture3, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 3 ] ) * bloomTintColors[ 3 ] * texture2D( blurTexture4, vUv ).rgb +
						lerpBloomFactor( bloomFactors[ 4 ] ) * bloomTintColors[ 4 ] * texture2D( blurTexture5, vUv ).rgb
					);

					float bloomAlpha = max( bloom.r, max( bloom.g, bloom.b ) );
					gl_FragColor = vec4( bloom, bloomAlpha );

				}`})}};Fo.BlurDirectionX=new De(1,0);Fo.BlurDirectionY=new De(0,1);var fs={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
		precision highp float;

		uniform mat4 modelViewMatrix;
		uniform mat4 projectionMatrix;

		attribute vec3 position;
		attribute vec2 uv;

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		precision highp float;

		uniform sampler2D tDiffuse;

		#include <tonemapping_pars_fragment>
		#include <colorspace_pars_fragment>

		varying vec2 vUv;

		void main() {

			gl_FragColor = texture2D( tDiffuse, vUv );

			// tone mapping

			#ifdef LINEAR_TONE_MAPPING

				gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );

			#elif defined( REINHARD_TONE_MAPPING )

				gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );

			#elif defined( CINEON_TONE_MAPPING )

				gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );

			#elif defined( ACES_FILMIC_TONE_MAPPING )

				gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );

			#elif defined( AGX_TONE_MAPPING )

				gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );

			#elif defined( NEUTRAL_TONE_MAPPING )

				gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );

			#elif defined( CUSTOM_TONE_MAPPING )

				gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );

			#endif

			// color space

			#ifdef SRGB_TRANSFER

				gl_FragColor = sRGBTransferOETF( gl_FragColor );

			#endif

		}`};var mi=class extends Mt{constructor(){super(),this.isOutputPass=!0,this.uniforms=gt.clone(fs.uniforms),this.material=new qa({name:fs.name,uniforms:this.uniforms,vertexShader:fs.vertexShader,fragmentShader:fs.fragmentShader}),this._fsQuad=new Qt(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,o){this.uniforms.tDiffuse.value=o.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Oa.getTransfer(this._outputColorSpace)===Na&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Ha?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===za?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===La?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Pa?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Ga?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===ds?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Da&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var n0={name:"FXAAShader",uniforms:{tDiffuse:{value:null},resolution:{value:new De(1/1024,1/512)}},vertexShader:`

		varying vec2 vUv;

		void main() {

			vUv = uv;
			gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );

		}`,fragmentShader:`

		uniform sampler2D tDiffuse;
		uniform vec2 resolution;
		varying vec2 vUv;

		#define EDGE_STEP_COUNT 6
		#define EDGE_GUESS 8.0
		#define EDGE_STEPS 1.0, 1.5, 2.0, 2.0, 2.0, 4.0
		const float edgeSteps[EDGE_STEP_COUNT] = float[EDGE_STEP_COUNT]( EDGE_STEPS );

		float _ContrastThreshold = 0.0312;
		float _RelativeThreshold = 0.063;
		float _SubpixelBlending = 1.0;

		vec4 Sample( sampler2D  tex2D, vec2 uv ) {

			return texture( tex2D, uv );

		}

		float SampleLuminance( sampler2D tex2D, vec2 uv ) {

			return dot( Sample( tex2D, uv ).rgb, vec3( 0.3, 0.59, 0.11 ) );

		}

		float SampleLuminance( sampler2D tex2D, vec2 texSize, vec2 uv, float uOffset, float vOffset ) {

			uv += texSize * vec2(uOffset, vOffset);
			return SampleLuminance(tex2D, uv);

		}

		struct LuminanceData {

			float m, n, e, s, w;
			float ne, nw, se, sw;
			float highest, lowest, contrast;

		};

		LuminanceData SampleLuminanceNeighborhood( sampler2D tex2D, vec2 texSize, vec2 uv ) {

			LuminanceData l;
			l.m = SampleLuminance( tex2D, uv );
			l.n = SampleLuminance( tex2D, texSize, uv,  0.0,  1.0 );
			l.e = SampleLuminance( tex2D, texSize, uv,  1.0,  0.0 );
			l.s = SampleLuminance( tex2D, texSize, uv,  0.0, -1.0 );
			l.w = SampleLuminance( tex2D, texSize, uv, -1.0,  0.0 );

			l.ne = SampleLuminance( tex2D, texSize, uv,  1.0,  1.0 );
			l.nw = SampleLuminance( tex2D, texSize, uv, -1.0,  1.0 );
			l.se = SampleLuminance( tex2D, texSize, uv,  1.0, -1.0 );
			l.sw = SampleLuminance( tex2D, texSize, uv, -1.0, -1.0 );

			l.highest = max( max( max( max( l.n, l.e ), l.s ), l.w ), l.m );
			l.lowest = min( min( min( min( l.n, l.e ), l.s ), l.w ), l.m );
			l.contrast = l.highest - l.lowest;
			return l;

		}

		bool ShouldSkipPixel( LuminanceData l ) {

			float threshold = max( _ContrastThreshold, _RelativeThreshold * l.highest );
			return l.contrast < threshold;

		}

		float DeterminePixelBlendFactor( LuminanceData l ) {

			float f = 2.0 * ( l.n + l.e + l.s + l.w );
			f += l.ne + l.nw + l.se + l.sw;
			f *= 1.0 / 12.0;
			f = abs( f - l.m );
			f = clamp( f / l.contrast, 0.0, 1.0 );

			float blendFactor = smoothstep( 0.0, 1.0, f );
			return blendFactor * blendFactor * _SubpixelBlending;

		}

		struct EdgeData {

			bool isHorizontal;
			float pixelStep;
			float oppositeLuminance, gradient;

		};

		EdgeData DetermineEdge( vec2 texSize, LuminanceData l ) {

			EdgeData e;
			float horizontal =
				abs( l.n + l.s - 2.0 * l.m ) * 2.0 +
				abs( l.ne + l.se - 2.0 * l.e ) +
				abs( l.nw + l.sw - 2.0 * l.w );
			float vertical =
				abs( l.e + l.w - 2.0 * l.m ) * 2.0 +
				abs( l.ne + l.nw - 2.0 * l.n ) +
				abs( l.se + l.sw - 2.0 * l.s );
			e.isHorizontal = horizontal >= vertical;

			float pLuminance = e.isHorizontal ? l.n : l.e;
			float nLuminance = e.isHorizontal ? l.s : l.w;
			float pGradient = abs( pLuminance - l.m );
			float nGradient = abs( nLuminance - l.m );

			e.pixelStep = e.isHorizontal ? texSize.y : texSize.x;

			if (pGradient < nGradient) {

				e.pixelStep = -e.pixelStep;
				e.oppositeLuminance = nLuminance;
				e.gradient = nGradient;

			} else {

				e.oppositeLuminance = pLuminance;
				e.gradient = pGradient;

			}

			return e;

		}

		float DetermineEdgeBlendFactor( sampler2D  tex2D, vec2 texSize, LuminanceData l, EdgeData e, vec2 uv ) {

			vec2 uvEdge = uv;
			vec2 edgeStep;
			if (e.isHorizontal) {

				uvEdge.y += e.pixelStep * 0.5;
				edgeStep = vec2( texSize.x, 0.0 );

			} else {

				uvEdge.x += e.pixelStep * 0.5;
				edgeStep = vec2( 0.0, texSize.y );

			}

			float edgeLuminance = ( l.m + e.oppositeLuminance ) * 0.5;
			float gradientThreshold = e.gradient * 0.25;

			vec2 puv = uvEdge + edgeStep * edgeSteps[0];
			float pLuminanceDelta = SampleLuminance( tex2D, puv ) - edgeLuminance;
			bool pAtEnd = abs( pLuminanceDelta ) >= gradientThreshold;

			for ( int i = 1; i < EDGE_STEP_COUNT && !pAtEnd; i++ ) {

				puv += edgeStep * edgeSteps[i];
				pLuminanceDelta = SampleLuminance( tex2D, puv ) - edgeLuminance;
				pAtEnd = abs( pLuminanceDelta ) >= gradientThreshold;

			}

			if ( !pAtEnd ) {

				puv += edgeStep * EDGE_GUESS;

			}

			vec2 nuv = uvEdge - edgeStep * edgeSteps[0];
			float nLuminanceDelta = SampleLuminance( tex2D, nuv ) - edgeLuminance;
			bool nAtEnd = abs( nLuminanceDelta ) >= gradientThreshold;

			for ( int i = 1; i < EDGE_STEP_COUNT && !nAtEnd; i++ ) {

				nuv -= edgeStep * edgeSteps[i];
				nLuminanceDelta = SampleLuminance( tex2D, nuv ) - edgeLuminance;
				nAtEnd = abs( nLuminanceDelta ) >= gradientThreshold;

			}

			if ( !nAtEnd ) {

				nuv -= edgeStep * EDGE_GUESS;

			}

			float pDistance, nDistance;
			if ( e.isHorizontal ) {

				pDistance = puv.x - uv.x;
				nDistance = uv.x - nuv.x;

			} else {

				pDistance = puv.y - uv.y;
				nDistance = uv.y - nuv.y;

			}

			float shortestDistance;
			bool deltaSign;
			if ( pDistance <= nDistance ) {

				shortestDistance = pDistance;
				deltaSign = pLuminanceDelta >= 0.0;

			} else {

				shortestDistance = nDistance;
				deltaSign = nLuminanceDelta >= 0.0;

			}

			if ( deltaSign == ( l.m - edgeLuminance >= 0.0 ) ) {

				return 0.0;

			}

			return 0.5 - shortestDistance / ( pDistance + nDistance );

		}

		vec4 ApplyFXAA( sampler2D  tex2D, vec2 texSize, vec2 uv ) {

			LuminanceData luminance = SampleLuminanceNeighborhood( tex2D, texSize, uv );
			if ( ShouldSkipPixel( luminance ) ) {

				return Sample( tex2D, uv );

			}

			float pixelBlend = DeterminePixelBlendFactor( luminance );
			EdgeData edge = DetermineEdge( texSize, luminance );
			float edgeBlend = DetermineEdgeBlendFactor( tex2D, texSize, luminance, edge, uv );
			float finalBlend = max( pixelBlend, edgeBlend );

			if (edge.isHorizontal) {

				uv.y += edge.pixelStep * finalBlend;

			} else {

				uv.x += edge.pixelStep * finalBlend;

			}

			return Sample( tex2D, uv );

		}

		void main() {

			gl_FragColor = ApplyFXAA( tDiffuse, resolution.xy, vUv );

		}`};var gi=class extends eo{constructor(){super(n0)}setSize(e,t){this.material.uniforms.resolution.value.set(1/e,1/t)}};var Yh={name:"JungleGrade",uniforms:{tDiffuse:{value:null},uShadowTint:{value:new Y(.82,.98,1.1)},uHighTint:{value:new Y(1.05,1,.92)},uContrast:{value:.12},uSat:{value:1.08},uVignette:{value:.32},uSunUV:{value:new De(.18,.88)},uSunVis:{value:1},uAspect:{value:16/9},uVeil:{value:.16}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
uniform sampler2D tDiffuse;
uniform vec3 uShadowTint, uHighTint;
uniform float uContrast, uSat, uVignette, uSunVis, uAspect, uVeil;
uniform vec2 uSunUV;
varying vec2 vUv;
void main() {
  vec4 c = texture2D(tDiffuse, vUv);
  // (a NaN / Inf from any scene shader must not survive the grade: on AMD / Direct3D it blacked the whole map)
  if (any(isnan(c)) || any(isinf(c))) c = vec4(0.0, 0.0, 0.0, 1.0);
  vec3 col = c.rgb;
  float l = dot(col, vec3(0.2126, 0.7152, 0.0722));
  // split tone
  float sh = 1.0 - smoothstep(0.05, 0.5, l);
  float hi = smoothstep(0.45, 0.95, l);
  col *= mix(vec3(1.0), uShadowTint, sh);
  col *= mix(vec3(1.0), uHighTint, hi);
  // S-curve around mid grey
  col = mix(col, col * col * (3.0 - 2.0 * col), uContrast);
  // mid-tone saturation (protect near-black and near-white)
  float l2 = dot(col, vec3(0.2126, 0.7152, 0.0722));
  float midW = smoothstep(0.02, 0.25, l2) * (1.0 - smoothstep(0.75, 1.0, l2));
  col = mix(vec3(l2), col, mix(1.0, uSat, midW));
  // anti-sepia: olive / khaki mid-tones away from the sun drift toward jade-teal (keeps the warm/cool script
  // readable instead of one mixed khaki band behind the gameplay plane \u2014 critic r3 #5)
  {
    vec2 ds = (vUv - uSunUV) * vec2(uAspect, 1.0);
    float away = smoothstep(0.35, 0.9, length(ds));
    float mx = max(col.r, max(col.g, col.b)), mn = min(col.r, min(col.g, col.b));
    float sat = mx > 1e-4 ? (mx - mn) / mx : 0.0;
    // only the low-saturation haze (sat < ~0.22): the tan gameplay bricks / hero skin are more saturated
    float olive = smoothstep(0.0, 0.06, col.r - col.b) * (1.0 - smoothstep(0.12, 0.22, sat)) * midW;
    float rb = (col.r - col.b) * olive * away;
    col.b += rb * 0.3;
    col.r -= rb * 0.1;
  }
  // sun veil: broad warm glare from the sun position + a faint diagonal fan
  vec2 d = (vUv - uSunUV) * vec2(uAspect, 1.0);
  float r = length(d);
  float veil = exp(-r * 3.6) * 0.7 + exp(-r * 9.0) * 0.55;   // gold only in a cone around the sun (critic r3 #5)
  vec2 dir = normalize(vec2(1.0, -1.2));
  float fan = r < 1.4 ? exp(-abs(dot(d, vec2(-dir.y, dir.x))) * 3.0) * smoothstep(1.4, 0.0, r) * step(0.0, dot(d, dir)) : 0.0;
  vec3 warm = vec3(1.0, 0.8, 0.5);
  col = 1.0 - (1.0 - col) * (1.0 - warm * (veil + fan * 0.25) * uVeil * uSunVis);
  // vignette (cool-dark, framing)
  vec2 v = vUv - 0.5;
  float vig = smoothstep(0.25, 0.95, length(v * vec2(1.0, 1.15)) * 1.2);
  col *= mix(vec3(1.0), vec3(0.72, 0.8, 0.82), vig * uVignette * 2.0);
  if (any(isnan(col)) || any(isinf(col))) col = vec3(0.0);
  gl_FragColor = vec4(clamp(col, 0.0, 1.0), 1.0);   // (opaque: a stray alpha must never show the page behind the canvas)
}`};function r0(s){let{renderer:e,scene:t,camera:o}=s,a=s.tier??"high";if(a==="low")return{enabled:!1,render(){e.render(t,o)},setSize(){},dispose(){}};let i=a==="high",n=e.getSize(new De),r=e.getPixelRatio(),l=new Kt(n.x*r,n.y*r,{type:Yt,samples:i?4:0}),h=new pi(e,l);h.addPass(new di(t,o));let c=null;i&&s.bloom!==!1&&(c=new Fo(new De(n.x/2,n.y/2),.2,.45,.9),h.addPass(c)),h.addPass(new mi);let f=null;i&&s.grade!==!1&&(f=new eo(Yh),h.addPass(f));let u=null;s.fxaa!==!1&&(u=new gi,u.setSize(n.x*r,n.y*r),h.addPass(u));let p=new Y,d=f?.uniforms;return{enabled:!0,composer:h,gradePass:f,bloom:c,fxaa:u,render(){d&&(p.copy(o.position).addScaledVector(vt,1e3).project(o),d.uSunUV.value.set(p.x*.5+.5,p.y*.5+.5),d.uSunVis.value=p.z<1?1:0,d.uAspect.value=o.aspect??1.78),h.render()},setSize(x,M){h.setSize(x,M);let m=e.getPixelRatio();u?.setSize(x*m,M*m)},dispose(){h.dispose(),l.dispose()}}}var l0=()=>/Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent||"")||navigator.maxTouchPoints>1&&/Mac/.test(navigator.userAgent||"");function c0(s){let e=new URLSearchParams(location.search).get("q");return e==="low"||e==="med"||e==="high"?e:(s&&typeof s=="object"&&(s=s.tier),s==="medium"?"med":s==="off"?"low":s==="low"||s==="med"||s==="high"?s:l0()?(navigator.hardwareConcurrency||4)>=8?"med":"low":"high")}function h0(s){let e=s.tier,t=!!s.renderer;ln(e);let o=s.renderer??new tn({canvas:s.canvas,antialias:!0,powerPreference:"high-performance",preserveDrawingBuffer:!!s.preserveDrawingBuffer});if(!t){let d={low:1.25,med:1.6,high:2}[e];o.setPixelRatio(Math.min(window.devicePixelRatio||1,d,l0()?1.5:1/0))}let a={outputColorSpace:to,toneMapping:ds,toneMappingExposure:1},i=null,n=null,r=null,l={},h=new De;function c(){t&&(l.outputColorSpace=o.outputColorSpace,l.toneMapping=o.toneMapping,l.toneMappingExposure=o.toneMappingExposure,l.shadow=o.shadowMap.enabled,l.shadowType=o.shadowMap.type,l.autoClear=o.autoClear,l.target=o.getRenderTarget(),o.setRenderTarget(null))}function f(){t&&(o.outputColorSpace=l.outputColorSpace,o.toneMapping=l.toneMapping,o.toneMappingExposure=l.toneMappingExposure,o.shadowMap.enabled=l.shadow,o.shadowMap.type=l.shadowType,o.autoClear=l.autoClear,o.setRenderTarget(l.target))}function u(){Object.assign(o,a),o.shadowMap.enabled=!0,o.shadowMap.type=Sa,o.autoClear=!0}return t||u(),{renderer:o,tierName:e,shared:t,setupPost(d,x){i?.dispose?.(),i=null,n=d,r=x,e!=="low"&&(i=r0({renderer:o,scene:d,camera:x,tier:"high",bloom:e==="high",fxaa:e==="high"}))},resize(d,x){t||o.setSize(d,x,!1),o.getSize(h),i?.setSize(h.x,h.y)},aspect(){return o.getSize(h),h.y?h.x/h.y:16/9},render(d,x){c(),u();try{i&&d===n&&x===r?i.render():o.render(d,x)}finally{f()}},disposeScene(d){let x=Ds(d);return o.info.render.frame++,x},dispose(){i?.dispose?.(),i=null,t||(o.dispose(),o.forceContextLoss?.())}}}var vi=["left","right","up","down","jump","run"],u0={ArrowLeft:"left",KeyA:"left",ArrowRight:"right",KeyD:"right",ArrowUp:"up",KeyW:"up",ArrowDown:"down",KeyS:"down",Space:"jump",KeyZ:"jump",KeyK:"jump",KeyX:"run",KeyJ:"run",ShiftLeft:"run",ShiftRight:"run"},Kh=new Set(["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"]);function f0({isActive:s,onCommand:e,onAction:t}){let o=Object.fromEntries(vi.map(u=>[u,!1])),a=Object.fromEntries(vi.map(u=>[u,0])),i={key:{},pad:{},touch:{}},n=0;function r(u){let p=!!(i.key[u]||i.pad[u]||i.touch[u]);p&&!o[u]&&(a[u]++,t?.(u)),o[u]=p}let l=u=>!!u&&(u.isContentEditable||/^(INPUT|TEXTAREA|SELECT)$/.test(u.tagName));function h(u){if(u.defaultPrevented||u.ctrlKey||u.metaKey||u.altKey||l(u.target)||!s())return;if(u.code==="Escape"||u.code==="KeyP"){u.repeat||e("pause"),u.preventDefault();return}if(u.code==="KeyR"){u.repeat||e("restart"),u.preventDefault();return}let p=u0[u.code];p&&(Kh.has(u.code)&&u.preventDefault(),f.lastDevice="keyboard",!u.repeat&&(i.key[p]=!0,r(p)))}function c(u){let p=u0[u.code];!p||!i.key[p]||(i.key[p]=!1,r(p))}let f={lastDevice:matchMedia?.("(pointer: coarse)").matches?"touch":"keyboard",held:u=>!!o[u],pressed(u){return a[u]>0?(a[u]=0,!0):!1},axisX:()=>(o.right?1:0)-(o.left?1:0),rumble(){},setTouch(u,p){p&&!s()||(i.touch[u]=!!p,f.lastDevice="touch",r(u))},poll(){let u=navigator.getGamepads?.()??[],p=null;for(let x of u)if(x&&x.connected){p=x;break}let d=i.pad;for(let x in d)d[x]=!1;if(p&&s()){let x=p.buttons,M=b=>{let y=x[b];return!!y&&(y.pressed||y.value>.5)},m=p.axes[0]||0,v=p.axes[1]||0;d.jump=M(0)||M(3),d.run=M(2)||M(1)||M(7)||M(6)||M(5)||M(4),d.left=M(14)||m<-.35,d.right=M(15)||m>.35,d.up=M(12)||v<-.55,d.down=M(13)||v>.55;let g=M(9)?1:0;g&&!n&&e("pause"),n=g,x.some(b=>b?.pressed)&&(f.lastDevice="gamepad")}for(let x of vi)r(x)},release(){i.key={},i.touch={},i.pad={};for(let u of vi)o[u]=!1,a[u]=0},attach(){addEventListener("keydown",h),addEventListener("keyup",c)},detach(){removeEventListener("keydown",h),removeEventListener("keyup",c),f.release()}};return f}var xi={left:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15.5 4.5 7 12l8.5 7.5z" fill="currentColor"/></svg>',right:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8.5 4.5 17 12l-8.5 7.5z" fill="currentColor"/></svg>',jump:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3.5 4.5 12h4.6v8h5.8v-8h4.6z" fill="currentColor"/></svg>',run:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5.5 11.5 12 5 18.5M12 5.5l6.5 6.5-6.5 6.5" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>'};function p0(s,{input:e,t}){let o=document.createElement("div");o.className="mg-touch",o.hidden=!0,o.innerHTML=`
    <div class="mg-touch-pad mg-touch-left">
      <button type="button" tabindex="-1" class="mg-tb mg-tb-dir" data-act="left" aria-label="${t("left")}">${xi.left}</button>
      <button type="button" tabindex="-1" class="mg-tb mg-tb-dir" data-act="right" aria-label="${t("right")}">${xi.right}</button>
    </div>
    <div class="mg-touch-pad mg-touch-right">
      <button type="button" tabindex="-1" class="mg-tb mg-tb-run" data-toggle="run" aria-pressed="false" aria-label="${t("run")}">${xi.run}<span>${t("runShort")}</span></button>
      <button type="button" tabindex="-1" class="mg-tb mg-tb-jump" data-act="jump" aria-label="${t("jump")}">${xi.jump}</button>
    </div>`,s.appendChild(o);let a=new Map,i=!1,n=o.querySelector('[data-toggle="run"]');function r(p,d){let x=p.dataset.act;a.set(d,x),p.classList.add("is-down"),e.setTouch(x,!0),navigator.vibrate?.(8)}function l(p){let d=a.get(p);d&&(a.delete(p),[...a.values()].includes(d)||(e.setTouch(d,!1),o.querySelector(`[data-act="${d}"]`)?.classList.remove("is-down")))}function h(p){i=p,n.setAttribute("aria-pressed",String(p)),n.classList.toggle("is-on",p),e.setTouch("run",p)}let c=p=>{let d=p.target.closest(".mg-tb");if(d){if(p.preventDefault(),d.dataset.toggle){h(!i);return}d.setPointerCapture?.(p.pointerId),r(d,p.pointerId)}},f=p=>l(p.pointerId),u=p=>{let d=a.get(p.pointerId);if(d!=="left"&&d!=="right")return;let x=document.elementFromPoint(p.clientX,p.clientY)?.closest?.(".mg-tb-dir");x&&x.dataset.act!==d&&(l(p.pointerId),r(x,p.pointerId))};return o.addEventListener("pointerdown",c),o.addEventListener("pointerup",f),o.addEventListener("pointercancel",f),o.addEventListener("lostpointercapture",f),o.addEventListener("pointermove",u),o.addEventListener("contextmenu",p=>p.preventDefault()),{el:o,get visible(){return!o.hidden},show(p){o.hidden=!p,p||this.reset()},reset(){for(let p of[...a.keys()])l(p);for(let p of o.querySelectorAll(".is-down"))p.classList.remove("is-down");i&&h(!1)},dispose(){this.reset(),o.remove()}}}var Ma="https://mara.davidpalmero.dev/",ps={es:{region:"Nivel jugable de Mara Vey: El umbral",keys:"<kbd>\u2190</kbd><kbd>\u2192</kbd> mover \xB7 <kbd>May\xFAs</kbd> correr \xB7 <kbd>Espacio</kbd> saltar \xB7 <kbd>Esc</kbd> pausa \xB7 <kbd>R</kbd> reiniciar",touchHelp:"\u25C0 \u25B6 mover \xB7 \u2912 saltar \xB7 \xBB correr",introTitle:"Este nivel se juega",introKeys:'<kbd>\u2190</kbd><kbd>\u2192</kbd> mover \xB7 <kbd class="mg-wide">Espacio</kbd> saltar',introTouch:'<span class="mg-pill">\u2190</span><span class="mg-pill">\u2192</span> mover \xB7 <span class="mg-pill mg-wide">Saltar</span> saltar',introScroll:"o sigue bajando \u2193",goal:"Llega al t\xF3tem del sol",metres:"m",pause:"Pausa",resume:"Seguir jugando",restart:"Reiniciar",skip:"Saltar el juego",full:"Juego completo",paused:"Pausa",pausedHint:"El juego est\xE1 en pausa. La p\xE1gina vuelve a desplazarse con normalidad.",coins:"monedas",won:"\xA1Lo lograste!",wonBody:"Mara llega al borde del umbral. Abajo la espera una liana.",again:"Jugar otra vez",playFull:"Jugar el juego completo",rope:"Mant\xE9n <kbd>\u2192</kbd> para balancearte \xB7 <kbd>Espacio</kbd> para soltarte",ropeTouch:"Mant\xE9n \u2192 para balancearte \xB7 Saltar para soltarte",left:"Izquierda",right:"Derecha",jump:"Saltar",run:"Correr",runShort:"Correr",sound:"Sonido",newTab:"(se abre en otra pesta\xF1a)"},en:{region:"Mara Vey playable level: The Threshold",keys:"<kbd>\u2190</kbd><kbd>\u2192</kbd> move \xB7 <kbd>Shift</kbd> run \xB7 <kbd>Space</kbd> jump \xB7 <kbd>Esc</kbd> pause \xB7 <kbd>R</kbd> restart",touchHelp:"\u25C0 \u25B6 move \xB7 \u2912 jump \xB7 \xBB run",introTitle:"This level is playable",introKeys:'<kbd>\u2190</kbd><kbd>\u2192</kbd> move \xB7 <kbd class="mg-wide">Space</kbd> jump',introTouch:'<span class="mg-pill">\u2190</span><span class="mg-pill">\u2192</span> move \xB7 <span class="mg-pill mg-wide">Jump</span> jump',introScroll:"or keep scrolling \u2193",goal:"Reach the sun totem",metres:"m",pause:"Pause",resume:"Keep playing",restart:"Restart",skip:"Skip the game",full:"Full game",paused:"Paused",pausedHint:"The game is paused. The page scrolls normally again.",coins:"coins",won:"You made it!",wonBody:"Mara reaches the edge of the threshold. A liana waits below.",again:"Play again",playFull:"Play the full game",rope:"Hold <kbd>\u2192</kbd> to swing \xB7 <kbd>Space</kbd> to let go",ropeTouch:"Hold \u2192 to swing \xB7 Jump to let go",left:"Left",right:"Right",jump:"Jump",run:"Run",runShort:"Run",sound:"Sound",newTab:"(opens in a new tab)"}},$h=`
.mg-root{position:absolute;inset:0;pointer-events:none;font:500 14px/1.35 Manrope,system-ui,sans-serif;color:#fffbe9;z-index:2;
  -webkit-user-select:none;user-select:none;-webkit-tap-highlight-color:transparent}
.mg-root [hidden]{display:none!important}
.mg-root button,.mg-root a{pointer-events:auto;font:inherit;color:inherit}
.mg-root kbd,.mg-pill{font:700 12px/1 Manrope,system-ui,sans-serif;display:inline-block;min-width:1.7em;padding:.3em .45em;margin:0 .14em;
  border-radius:6px;background:rgba(255,251,233,.16);border:1px solid rgba(255,251,233,.4);text-align:center;box-shadow:0 2px 0 rgba(0,0,0,.25)}
.mg-chip{background:rgba(16,41,31,.72);-webkit-backdrop-filter:blur(6px);backdrop-filter:blur(6px);border:1px solid rgba(255,251,233,.18);
  border-radius:999px;box-shadow:0 6px 18px rgba(8,20,14,.25)}
.mg-top{position:absolute;top:10px;left:10px;right:10px;display:flex;gap:8px;align-items:flex-start;justify-content:space-between}
.mg-coins{padding:6px 12px 6px 8px;display:flex;align-items:center;gap:7px;font-weight:700;font-variant-numeric:tabular-nums}
.mg-coins i{width:16px;height:16px;border-radius:50%;background:radial-gradient(circle at 35% 30%,#fff6b0 0,#ffc21a 55%,#c77800 100%);
  border:2px solid #6a3a00;display:inline-block}
.mg-bar{display:flex;gap:6px;flex-wrap:wrap;justify-content:flex-end}
.mg-btn{border:0;cursor:pointer;padding:7px 12px;display:inline-flex;align-items:center;gap:6px;text-decoration:none;white-space:nowrap}
.mg-btn:hover{background:rgba(25,60,48,.9)}
.mg-btn:focus-visible,.mg-panel button:focus-visible,.mg-panel a:focus-visible{outline:3px solid #ffd36a;outline-offset:2px}
.mg-btn svg{width:14px;height:14px}
.mg-help{position:absolute;left:50%;bottom:14px;transform:translateX(-50%);padding:8px 14px;white-space:nowrap;transition:opacity .6s}
.mg-help.is-faded{opacity:0}
.mg-hint{position:absolute;left:50%;top:calc(var(--mg-top,0px) + 58px);transform:translateX(-50%);padding:7px 13px;white-space:nowrap;font-size:13px}
.mg-goal{position:absolute;left:50%;top:calc(var(--mg-top,0px) + 12px);transform:translateX(-50%);padding:6px 14px;white-space:nowrap;
  font-size:13px;font-weight:700;display:flex;align-items:center;gap:8px;transition:opacity .5s,transform .5s}
.mg-goal b{color:#ffd36a;font-size:15px;line-height:1}
.mg-goal span.mg-dist{font-weight:600;opacity:.75;font-variant-numeric:tabular-nums}
.mg-goal.is-off{opacity:0;transform:translate(-50%,-6px)}
.mg-intro{position:absolute;left:50%;top:42%;transform:translate(-50%,-50%);width:max-content;max-width:calc(100% - 32px);
  padding:18px 24px 16px;border-radius:18px;text-align:center;background:rgba(16,41,31,.8);-webkit-backdrop-filter:blur(8px);
  backdrop-filter:blur(8px);border:1px solid rgba(255,251,233,.22);box-shadow:0 18px 50px rgba(5,15,10,.4);transition:opacity .45s,transform .45s}
.mg-intro.is-off{opacity:0;transform:translate(-50%,-46%)}
.mg-intro h3{margin:0 0 10px;font-size:20px;font-weight:800;letter-spacing:-.01em}
.mg-intro p{margin:0;font-size:15px}
.mg-intro .mg-wide{min-width:4.5em}
.mg-intro .mg-scroll{margin-top:10px;font-size:13px;color:rgba(255,251,233,.75)}
.mg-intro .mg-touchrow{display:none}
.mg-root.is-touch .mg-intro .mg-touchrow{display:block}
.mg-root.is-touch .mg-intro .mg-keyrow{display:none}
.mg-panel{position:absolute;left:50%;top:50%;transform:translate(-50%,-50%);width:min(380px,calc(100% - 32px));padding:20px 22px;
  border-radius:18px;background:rgba(16,41,31,.86);-webkit-backdrop-filter:blur(8px);backdrop-filter:blur(8px);
  border:1px solid rgba(255,251,233,.2);box-shadow:0 18px 50px rgba(5,15,10,.45);pointer-events:auto;text-align:center}
.mg-panel h3{margin:0 0 6px;font-size:22px;font-weight:800;letter-spacing:-.01em}
.mg-panel p{margin:0 0 14px;color:rgba(255,251,233,.85)}
.mg-panel .mg-actions{display:flex;flex-wrap:wrap;gap:8px;justify-content:center}
.mg-panel button,.mg-panel a{border:0;cursor:pointer;border-radius:999px;padding:9px 15px;background:rgba(255,251,233,.14);text-decoration:none;font-weight:700}
.mg-panel .mg-primary{background:#ffd36a;color:#1d2a16}
.mg-win{top:auto;bottom:16px;transform:translateX(-50%)}
.mg-touch{position:absolute;left:0;right:0;bottom:0;height:0;pointer-events:none}
.mg-touch-pad{position:absolute;bottom:calc(14px + env(safe-area-inset-bottom,0px));display:flex;gap:12px;align-items:flex-end}
.mg-touch-left{left:calc(12px + env(safe-area-inset-left,0px))}
.mg-touch-right{right:calc(12px + env(safe-area-inset-right,0px))}
.mg-tb{pointer-events:auto;touch-action:none;border:2px solid rgba(255,251,233,.55);background:rgba(16,41,31,.5);color:#fffbe9;
  border-radius:50%;width:68px;height:68px;display:grid;place-items:center;padding:0;cursor:pointer;
  -webkit-backdrop-filter:blur(4px);backdrop-filter:blur(4px);box-shadow:0 6px 16px rgba(5,15,10,.3)}
.mg-tb svg{width:34px;height:34px}
.mg-tb.is-down{background:rgba(255,211,106,.55);transform:scale(.94)}
.mg-tb-jump{width:84px;height:84px;background:rgba(165,72,44,.62)}
.mg-tb-run{width:54px;height:54px;font-size:10px;font-weight:800;text-transform:uppercase;letter-spacing:.04em;grid-template-rows:auto auto;gap:0}
.mg-tb-run svg{width:22px;height:22px}
.mg-tb-run.is-on{background:rgba(255,211,106,.7);color:#1d2a16}
.mg-focus-ring{position:absolute;inset:0;border-radius:inherit;pointer-events:none;box-shadow:inset 0 0 0 3px #ffd36a;opacity:0;transition:opacity .2s}
.mg-host:focus-visible .mg-focus-ring{opacity:1}
.mg-host{outline:none}
/* the page's own top bar on touch layouts: the coin counter sits low, between the page's thumb buttons */
.mg-root.coins-low .mg-top{top:auto;bottom:calc(.75rem + 11px + env(safe-area-inset-bottom,0px));left:50%;right:auto;transform:translateX(-50%)}
.mg-root.coins-low .mg-coins{padding:4px 10px 4px 6px;font-size:12px;gap:5px}
.mg-root.coins-low .mg-coins i{width:13px;height:13px}
/* the level's own toolbar (test page) sits top-right: the chips go one row lower */
.mg-root.has-toolbar .mg-goal{top:54px}.mg-root.has-toolbar .mg-hint{top:96px}
@media (max-width:560px){.mg-bar .mg-label{display:none}.mg-btn{padding:8px 10px}.mg-help{font-size:12px;bottom:auto;top:56px}
  .mg-intro{top:38%;padding:16px 18px 14px}.mg-intro h3{font-size:18px}.mg-intro p{font-size:14px}
  .mg-root:not(.coins-low) .mg-goal{top:calc(var(--mg-top,0px) + 54px)}
  .mg-root:not(.coins-low) .mg-hint{top:calc(var(--mg-top,0px) + 96px)}}
@media (pointer:coarse){.mg-help .mg-keys{display:none}}
@media (pointer:fine){.mg-help .mg-touchhelp{display:none}}
@media (prefers-reduced-motion:reduce){.mg-help,.mg-intro,.mg-goal{transition:none}}
`,yi={pause:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" fill="currentColor"/></svg>',restart:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12a7 7 0 1 0 2.1-5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/><path d="M4.5 3.5v5h5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>',skip:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5l8 7-8 7zM14 5l8 7-8 7z" fill="currentColor"/></svg>',ext:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>'},Ea="position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)",d0=!1;function qh(){let s=document.getElementById("mg-css");if(d0&&s)return;let e=s??document.createElement("style");e.id="mg-css",e.textContent=$h,s||document.head.appendChild(e),d0=!0}function m0(s,{lang:e="es",toolbar:t=!0,coinsLow:o=!1,onAction:a}){qh();let i=ps[e]??ps.es,n=_=>i[_]??ps.es[_]??_,r=_=>`data-k="${_}"`,l=document.createElement("div");l.className="mg-root",o&&matchMedia("(pointer: coarse)").matches&&l.classList.add("coins-low"),t&&l.classList.add("has-toolbar"),l.innerHTML=`
    <div class="mg-focus-ring"></div>
    <div class="mg-top">
      <div class="mg-chip mg-coins" aria-live="off"><i aria-hidden="true"></i><span class="mg-c">0</span><span style="${Ea}" ${r("coins")}></span></div>
      <div class="mg-bar" ${t?"":"hidden"}>
        <button type="button" class="mg-chip mg-btn" data-a="pause">${yi.pause}<span class="mg-label" ${r("pause")}></span></button>
        <button type="button" class="mg-chip mg-btn" data-a="restart">${yi.restart}<span class="mg-label" ${r("restart")}></span></button>
        <button type="button" class="mg-chip mg-btn" data-a="skip">${yi.skip}<span class="mg-label" ${r("skip")}></span></button>
        <a class="mg-chip mg-btn" href="${Ma}" target="_blank" rel="noopener">${yi.ext}<span class="mg-label" ${r("full")}></span><span style="${Ea}" ${r("newTab")}></span></a>
      </div>
    </div>
    <div class="mg-chip mg-goal is-off" hidden><span ${r("goal")}></span><b aria-hidden="true">\u2192</b><span class="mg-dist"></span></div>
    <div class="mg-chip mg-hint" hidden></div>
    <div class="mg-intro is-off" role="status" hidden>
      <h3 ${r("introTitle")}></h3>
      <p class="mg-keyrow" ${r("introKeys")}></p>
      <p class="mg-touchrow" ${r("introTouch")}></p>
      <p class="mg-scroll" ${r("introScroll")}></p>
    </div>
    <div class="mg-chip mg-help" hidden><span class="mg-keys" ${r("keys")}></span><span class="mg-touchhelp" ${r("touchHelp")}></span></div>
    <div class="mg-panel mg-pause" role="dialog" aria-modal="false" aria-labelledby="mg-pause-h" hidden>
      <h3 id="mg-pause-h" ${r("paused")}></h3>
      <p ${r("pausedHint")}></p>
      <p style="font-size:12.5px" ${r("keys")}></p>
      <div class="mg-actions">
        <button type="button" class="mg-primary" data-a="resume" ${r("resume")}></button>
        <button type="button" data-a="restart" ${r("restart")}></button>
        <button type="button" data-a="skip" ${r("skip")}></button>
      </div>
    </div>
    <div class="mg-panel mg-win" role="status" hidden>
      <h3 ${r("won")}></h3>
      <p><span ${r("wonBody")}></span> <span class="mg-wcoins"></span></p>
      <div class="mg-actions">
        <a class="mg-primary" href="${Ma}" target="_blank" rel="noopener"><span ${r("playFull")}></span> \u2197<span style="${Ea}" ${r("newTab")}></span></a>
        <button type="button" data-a="restart" ${r("again")}></button>
      </div>
    </div>`,s.appendChild(l);let h=_=>l.querySelector(_);l.addEventListener("click",_=>{let W=_.target.closest("[data-a]");W&&(_.preventDefault(),a(W.dataset.a))});let c=h(".mg-help"),f=h(".mg-hint"),u=h(".mg-pause"),p=h(".mg-win"),d=h(".mg-c"),x=h(".mg-intro"),M=h(".mg-goal"),m=h(".mg-dist"),v=0,g=-1,b="",y=-1,z=null,E=0,H=()=>matchMedia("(pointer: coarse)").matches,D=(_,W)=>{if(W){_.hidden=!1,requestAnimationFrame(()=>_.classList.remove("is-off"));return}_.classList.add("is-off"),setTimeout(()=>{_.classList.contains("is-off")&&(_.hidden=!0)},500)},L={root:l,t:n,get introVisible(){return!x.hidden&&!x.classList.contains("is-off")},setLang(_){i=ps[_]??ps.es;for(let W of l.querySelectorAll("[data-k]"))W.innerHTML=n(W.dataset.k);b="",z&&L.showWin(!p.hidden,z)},setTouch(_){l.classList.toggle("is-touch",!!_)},showHelp(_){c.hidden=!_,c.classList.remove("is-faded"),v=_?9:0},showIntro(_,W=6e3){clearTimeout(E),D(x,_),_&&(E=setTimeout(()=>L.showIntro(!1),W))},showGoal(_){_===!M.hidden&&_===!M.classList.contains("is-off")||D(M,_)},setGoalDistance(_){let W=Math.max(0,Math.round(_));W!==y&&(y=W,m.textContent=`${W} ${n("metres")}`)},setCoins(_,W){_!==g&&(g=_,d.textContent=`${_}/${W}`)},setHint(_){let W=_==="rope"?H()?"ropeTouch":"rope":"";W!==b&&(b=W,f.hidden=!W,W&&(f.innerHTML=n(W)))},showPause(_){u.hidden=!_,_&&u.querySelector('[data-a="resume"]').focus({preventScroll:!0})},showWin(_,{coins:W=0,total:U=0}={}){p.hidden=!_,z={coins:W,total:U},_&&(h(".mg-wcoins").textContent=`${W}/${U} ${n("coins")}.`)},tick(_){v>0&&(v-=_,v<=0&&c.classList.add("is-faded"))},dispose(){clearTimeout(E),l.remove()}};return L.setLang(e),L}function g0(){let s=null,e=!1,t=(o,a,i,n="triangle",r=.12,l=0)=>{if(e)try{s??=new AudioContext,s.state==="suspended"&&s.resume();let h=s.currentTime+l,c=s.createOscillator(),f=s.createGain();c.type=n,c.frequency.setValueAtTime(o,h),c.frequency.exponentialRampToValueAtTime(a,h+i),f.gain.setValueAtTime(1e-4,h),f.gain.exponentialRampToValueAtTime(r,h+.01),f.gain.exponentialRampToValueAtTime(1e-4,h+i),c.connect(f).connect(s.destination),c.start(h),c.stop(h+i+.02)}catch{}};return{get on(){return e},set on(o){e=!!o,!e&&s&&(s.close().catch(()=>{}),s=null)},jump:()=>t(330,620,.12,"square",.05),coin:()=>{t(988,988,.07,"square",.05),t(1319,1319,.16,"square",.05,.06)},land:()=>t(140,70,.08,"sine",.06),goal:()=>[523,659,784,1047].forEach((o,a)=>t(o,o,.22,"triangle",.08,a*.11)),rescue:()=>t(300,900,.5,"sine",.05)}}function v0(s,e){let t=s.events,o=s.fx,a=s.camera,i=c=>s.hero?.kick?.(c),n=()=>!!s.hero?.autoSquash,r=c=>a.shake(c),l={goalT:-1,goalX:0,goalTop:0,acc:{run:0,skid:0,conf:0}};t.on(ge.JUMP,c=>{c.kind!=="liana"&&((!n()||c.kind==="wall")&&i(3.2),c.kind==="wall"?o?.wallKick(c.x,c.y,-(s.player?.facing||1)):o?.jumpDust(c.x,c.y,c.kind),e?.jump())}),t.on(ge.LAND,c=>{let f=c.impact||0;n()||i(-2.5-f*5),f>.08?(o?.landDust(c.x,c.y,f),e?.land()):(o?.runPuff(c.x,c.y,1,.4),o?.runPuff(c.x,c.y,-1,.4)),f>.5&&r(.1+f*.25)}),t.on(ge.SKID,c=>{for(let f=0;f<3;f++)o?.skidSmoke(c.x,c.y,-c.dir)}),t.on(ge.STEP,c=>{(c.speed??X.walkMax)<=X.walkMax+.5&&Math.random()<.5&&o?.runPuff(c.x,c.y,Math.sign(s.player?.vx||1),.35)}),t.on(ge.LIANA,c=>{switch(c.phase){case"grab":{let f=c.speed01??.5;o?.leaves(c.hx,c.hy+.3,2+Math.round(3*f),.5),o?.chips(c.hx,c.hy,3,10119740,1.5),i(-1.6);break}case"launch":o?.streaks(c.x,c.y+1,4,16774364,-(c.d||1),.5,8),c.perfect&&(o?.ring(c.x,c.y+1,.3,1.8,G.goldLight,.3,.6),o?.sparkle(c.x,c.y+1,6,G.goldLight,.9)),i(2.4),e?.jump();break;case"drop":o?.leaves(c.x,c.y+1.8,1,.3);break;default:break}}),t.on(ge.COIN,c=>{o?.sparkle(c.x,c.y,6,G.goldLight,.8),o?.flash(c.x,c.y,.9,16771488,.12),e?.coin()}),t.on(ge.CHECKPOINT,c=>{let f=c.y+2.45;for(let u=0;u<10;u++)o?.flame(c.x,f,.7);o?.ring(c.x,f,.3,3,G.flowerOrange,.4,.9),o?.sparkle(c.x,f,14,G.glyphGlow,.9),o?.flash(c.x,f,2.2,16760944,.2)}),t.on(ge.GOAL,c=>{let f=(c.goalY??c.y)+9.1;o?.flash(c.x,f,4,16773296,.3),o?.ring(c.x,f,.6,6,G.gold,.6,.9),o?.sparkle(c.x,f,30,G.gold,1.3);let u=c.y+1.2;o?.flash(c.x,u,2.6,16773296,.2),o?.ring(c.x,u,.4,4.5,G.gold,.5,.9),o?.confetti(c.x,u,44,1.3),o?.leaves(c.x,u+1,12,3),o?.sparkle(c.x,u,14,G.goldLight,1),l.goalT=0,r(.3),e?.goal()}),t.on(ge.LEVEL_CLEAR,()=>{let c=s.player;o?.sparkle(c.x,c.y+1.4,18,G.goldLight,1.1),o?.ring(c.x,c.y+1,.4,3.2,G.glyphGlow,.5,.8)}),t.on(ge.RESCUE,c=>{c.phase==="start"?(o?.leaves(c.fromX,Math.max(c.fromY,lo)+.5,10,1.5),o?.ring(c.fromX,Math.max(c.fromY,lo)+.8,.4,2.6,G.glyphGlow,.4,.7),e?.rescue()):(o?.landDust(c.x,c.y,.35),o?.ring(c.x,c.y+.9,1.4,.2,G.glyphGlow,.35,.8),o?.sparkle(c.x,c.y+.9,10,G.glyphGlow,.6))}),t.on(ge.RESPAWN,c=>{o?.ring(c.x,c.y+.9,2.6,.3,G.glyphGlow,.4,.9),o?.sparkle(c.x,c.y+.9,10,G.glyphGlow,.7)});let h=l.acc;o?.onStep?.push(c=>{let f=s.player;if(f){if(s.state==="play"&&!f.dead){let u=Math.abs(f.vx),p=Math.sign(f.vx)||f.facing||1;if(f.grounded&&u>X.walkMax+.5){h.run+=c;let d=Math.min(1,(u-X.walkMax)/(X.runMax-X.walkMax));for(;h.run>.075;)h.run-=.075,o.runPuff(f.x,f.y,p,.5+d*.6)}else h.run=0;if(f.skid&&f.grounded)for(h.skid+=c;h.skid>.028;)h.skid-=.028,o.skidSmoke(f.x,f.y,p);else h.skid=0}if(l.goalT>=0&&l.goalT<2.6){l.goalT+=c,h.conf+=c;let u=[G.heroScarf,G.gold,G.jade,G.flowerOrange,G.flowerMagenta,16774360];for(;h.conf>.05;){h.conf-=.05;let p=o.emit(6,a.focus.x+(Math.random()-.5)*20,a.focus.y+6.5,.3+Math.random(),(Math.random()-.5)*2,-1-Math.random()*2,2.6,.22,.18,u[Math.random()*u.length|0]);p>=0&&(o.grav[p]=2.5,o.drag[p]=1.2,o.flut[p]=1.5+Math.random(),o.vr[p]=(Math.random()-.5)*12,o.aspect[p]=.6),Math.random()<.3&&o.leaves(a.focus.x+(Math.random()-.5)*20,a.focus.y+6,1,.5)}}}})}async function x0(s={},{driveUpdate:e=!0,onClaim:t}={}){let o=s.mara??await sn(s,{castShadow:!0}),a=o.object3d,i=1,n=!1,r=1;return{root:a,mara:o,get claimed(){return n},get autoSquash(){return!!o.rig?.autoSquash},setFacing(l){i=l},kick(l){n&&o.rig?.kick?.(l)},resetSecondary(){o.rig?.resetSecondary?.()},claim(l){a.parent!==l&&l.add(a),!n&&(n=!0,r=a.scale.x,a.scale.setScalar(1),a.rotation.set(0,0,0),o.stop?.(),t?.())},update(l,h){n&&(h.facing=i,h.onLiana=h.liana,o.setLocomotion(h),e&&o.update(l))},updateUniforms(l,h,c){n&&on(l,h,c)},release(){n&&(n=!1,o.setLocomotion(null),a.visible=!0,a.scale.setScalar(r))}}}var wi=class{constructor(e,t){this.w=e,this.h=t,this.g=Array.from({length:t},()=>Array(e).fill(".")),this.movers=[],this.props=[],this.lianas=[],this.slabs=[],this.reaches=[],this.moorings=[],this.boss=null,this.seals=[]}put(e,t,o){return e>=0&&e<this.w&&t>=0&&t<this.h&&(this.g[this.h-1-t][e]=o),this}get(e,t){return this.g[this.h-1-t]?.[e]}ground(e,t,o,a="#"){for(let i=e;i<=t;i++)for(let n=0;n<o;n++)this.put(i,n,a);return this}rect(e,t,o,a,i="#"){for(let n=e;n<=o;n++)for(let r=t;r<=a;r++)this.put(n,r,i);return this}clear(e,t,o,a){return this.rect(e,t,o,a,".")}plank(e,t,o){for(let a=e;a<=t;a++)this.put(a,o,"=");return this}coins(e,t,o){for(let a=e;a<=t;a++)this.put(a,o,"o");return this}column(e,t,o,a=1){for(let i=t;i<=o;i+=a)this.put(e,i,"o");return this}arc(e,t,o,a){let i=t-e;for(let n=0;n<=i;n++){let r=n/i;this.put(e+n,Math.round(o+Math.sin(r*Math.PI)*a),"o")}return this}stairs(e,t,o,a=1,i="%"){for(let n=0;n<o;n++)for(let r=0;r<=n;r++)this.put(e+n*a,t+r,i);return this}mover(e,t,o,{dx:a=0,dy:i=0,period:n=4,phase:r=0}={}){return this.put(e,t-1,"H"),this.movers.push({x:e,y:t,w:o,dx:a,dy:i,period:n,phase:r}),this}liana(e,t,o,{sway:a=3,swing:i=0,period:n=0,phase:r=0,fray:l=0,pumpMax:h=0,hint:c=""}={}){return this.put(e,t,"L"),this.lianas.push({x:e,y:t,len:o,sway:a,swing:i,period:n,phase:r,fray:l,...h?{pumpMax:h}:null,...c?{hint:c}:null}),this}slab(e,t,o=2,{delay:a=0,reset:i=0,link:n=0}={}){for(let l=0;l<o;l++)this.put(e+l,t,":");let r={x:e,y:t,w:o};return a&&(r.delay=a),i&&(r.reset=i),n&&(r.link=n),this.slabs.push(r),this}slabRun(e,t,o,a={}){for(let i=e;i<=t;i++)this.slab(i,o,1,a);return this}river(e,t,o,{u:a=2.5,kind:i="deep",bed:n=!0,ashore:r=null}={}){let l={x0:e,x1:t,deck:o,u:a,kind:i};return r&&(l.ashore=r),this.reaches.push(l),n&&this.rect(e,0,t,i==="shallow"?o-2:o-5),this}dock(e,t,o=4,{keep:a=!1}={}){this.put(e,t-1,"D");let i={x:e,deck:t,w:o};return a&&(i.keep=!0),this.moorings.push(i),this}bossRect(e,t,o,a){return this.rect(e,t,o,a,"&")}warden(e,t,o){return this.put(e,t,"W"),this.boss={x:e,y:t,...o},this}seal(e,t,{time:o=0,blocks:a=[]}={}){this.put(e,t,"@");let i={x:e,y:t,blocks:a.map(n=>({...n}))};o&&(i.time=o);for(let n of i.blocks)for(let r=Math.min(n.x0,n.x1);r<=Math.max(n.x0,n.x1);r++)for(let l=Math.min(n.y0,n.y1);l<=Math.max(n.y0,n.y1);l++)this.put(r,l,n.lit?".":"+");return this.seals.push(i),this}prop(e,t,o,a,i=1,n=0,r={}){return this.props.push({name:e,x:t,y:o,z:a,s:i,ry:n,...r}),this}toRows(){return this.g.map(e=>e.join(""))}};var Xh=145,Jh=24,Se=new wi(Xh,Jh),jt=-3.2;Se.ground(0,14,3);Se.put(4,3,"S");Se.put(7,3,">");Se.coins(9,12,3);Se.ground(15,22,4);Se.arc(13,17,4,2);Se.coins(19,21,4);Se.arc(22,26,5,3);Se.ground(26,35,4);Se.put(29,4,"K");Se.stairs(32,4,3);Se.ground(35,47,7);Se.coins(33,34,7);Se.plank(39,44,10);Se.coins(39,44,11);Se.column(37,8,9);Se.liana(50,16,6);Se.arc(46,56,9,2);Se.ground(55,66,7);Se.coins(57,61,8);Se.put(58,7,"K");Se.ground(69,71,9);Se.ground(74,76,11);Se.ground(79,84,13);Se.arc(65,70,9,2);Se.arc(71,75,11,2);Se.arc(76,80,13,2);Se.liana(87,22,6);Se.arc(83,93,15,2);Se.ground(92,110,7);Se.rect(92,7,97,12);Se.stairs(102,7,5,-1);Se.coins(93,95,13);for(let s=0;s<5;s++)Se.coins(97+s,97+s,13-s);Se.coins(105,108,7);Se.put(103,7,"K");Se.ground(113,116,8);Se.arc(109,113,8,2);Se.arc(116,120,8,2);Se.plank(110,119,11);Se.coins(110,119,12);Se.ground(119,140,7);Se.coins(121,124,7);Se.put(134,7,"G");Se.liana(141,17,15,{sway:0});Se.prop("env_ruin_arch",5,jt-.1,-11,1.45,.25).prop("rock_mossy_b",1,jt,-4.6,2,.3).prop("heliconia",13.2,3,-2,1.1,0).prop("ruin_pillar_b",25,jt,-5.2,1.15,.4).prop("monstera",30.6,4,-2,1.15,.5).prop("vine_hang",39.15,13.6,-.55,2.55,.8).prop("vine_hang",44.85,13.6,-.55,2.55,2.4).prop("rock_mossy_b",51,jt,-6,2.4,1.1).prop("fern",46.5,7,2.6,1.6,1.2).prop("heliconia",61.6,7,-2,1.2,1).prop("ruin_pillar_b",72.4,jt,-5.4,1.2,1.9).prop("rock_mossy_b",77.5,jt,-6.2,2.2,.6).prop("fern",66.5,7,2.6,1.5,.3).prop("rock_mossy_b",88.5,jt,-6.5,2.6,2.2).prop("monstera",94.4,13,-2,1.2,1.6).prop("vine_hang",106.15,15.6,-.55,2.55,1.1).prop("ruin_pillar_b",111.8,jt,-5,1.1,.9).prop("heliconia",128.6,7,-2,1.25,.4).prop("fern",137.5,7,2.6,1.5,.3).prop("temple_stepped",155,jt-1,-58,1.9,-.12);var Dt={id:"umbral",name:"El umbral",seed:1771,map:Se.toRows(),lianas:Se.lianas,props:Se.props,waterfalls:[{x:40,z:-54,h:24,w:4},{x:88,z:-40,h:28,w:5}],clearStopX:140.6,anchors:{start:{x:4.5,y:3},goal:{x:134.5,y:7},edge:{x:140.6,y:7},liana:{x:141.5,y:17,tipY:2}}};var Bo=1/120,Zh=9,Qh=1.76,eu=7.6,tu=6e3;async function Pm(s={},e={}){let{container:t,onEvent:o=()=>{},lang:a=document.documentElement.lang?.startsWith("en")?"en":"es"}=e;if(!t)throw new Error("mountGame: container is required");An(e.assetBase??"/assets/game/");let i=(K,pe={})=>{try{o(K,pe)}catch(ye){console.error(ye)}},n=e.focusTarget??t,r=s.renderer?e.surface??null:null,l=r?.getContext("2d",{alpha:!1})??null;getComputedStyle(t).position==="static"&&(t.style.position="relative"),t.classList.add("mg-host"),n.hasAttribute("tabindex")||(n.tabIndex=0);let h=null;s.renderer||(h=document.createElement("canvas"),h.className="mg-canvas",h.style.cssText="position:absolute;inset:0;width:100%;height:100%;display:block;touch-action:manipulation",h.setAttribute("aria-hidden","true"),t.prepend(h));let c=c0(s.quality),f=h0({renderer:s.renderer,canvas:h,tier:c,preserveDrawingBuffer:e.preserveDrawingBuffer}),u="loading",p=()=>t.contains(document.activeElement),d=f0({isActive:()=>u==="playing"&&p(),onCommand:K=>K==="pause"?Le.pause():Le.restart(),onAction:()=>C()}),x=new ui,M=g0(),m=new li({renderer:f.renderer,R:f,input:d,fx:x,makeHero:()=>x0(s,{driveUpdate:e.driveMara!==!1,onClaim:e.onClaimMara})});try{await m.load(Dt)}catch(K){throw f.dispose(),h?.remove(),i("lost",{reason:"load",error:String(K?.message??K)}),K}v0(m,M),s.reducedMotion&&(m.camera.shake=()=>{}),m.hideHero=!0;let v=()=>m.hero.claim(m.scene);s.mara||v();let g=m0(t,{lang:a,toolbar:e.toolbar!==!1,coinsLow:!!e.coinsLow,onAction:K=>{K==="pause"?Le.pause():K==="resume"?Le.resume():K==="restart"?Le.restart():K==="skip"&&Le.skip()}}),b=e.panels!==!1,y=e.help!==!1;t.getAttribute("aria-label")||t.setAttribute("aria-label",g.t("region")),t.getAttribute("role")||t.setAttribute("role","region"),g.setCoins(0,m.coinCount);let z=p0(g.root,{input:d,t:g.t}),E=e.touch!==!1,H=E&&matchMedia("(pointer: coarse)").matches;g.setTouch(matchMedia("(pointer: coarse)").matches);let D=K=>{let pe=K.detail?.lang;pe&&(g.setLang(pe),t.setAttribute("aria-label",g.t("region")))};document.addEventListener("portfolio-language",D);let L=e.intro!==!1,_=!1,W=!1,U=0;function ae(){if(!L)return;if(_){g.showGoal(!0);return}_=W=!0;let K=e.introMs??tu;g.showIntro(!0,K+1e3),U=setTimeout(ie,K)}function ie(){clearTimeout(U),W&&(W=!1,g.showIntro(!1)),u==="playing"&&L&&g.showGoal(!0)}function C(){W&&ie(),u==="playing"&&!m.cutscene&&g.setTouch(d.lastDevice==="touch"||matchMedia("(pointer: coarse)").matches)}let O=0,F=0,J=!0;function Q(){let K=t.getBoundingClientRect(),pe=Math.max(1,Math.round(K.width)),ye=Math.max(1,Math.round(K.height));m.camera.hMin=ye>pe*1.15?eu:11.5,s.renderer?(xe(),m.resize(f.aspect(),1)):((pe!==O||ye!==F)&&(O=pe,F=ye,f.resize(pe,ye)),m.resize(pe,ye)),m.camera.setBands({top:.08,bottom:z.visible||e.touchBand?ye>pe?.17:.24:0}),J=!0}let fe=new Y,ne=0,de=0;function xe(){if(!r)return!1;let K=Math.max(1,r.clientWidth||t.clientWidth),pe=Math.max(1,r.clientHeight||t.clientHeight),ye=Math.min(window.devicePixelRatio||1,e.maxDpr??{low:1,med:1.25,high:1.5}[c]),ce=Math.round(K*ye),be=Math.round(pe*ye);(r.width!==ce||r.height!==be)&&(r.width=ce,r.height=be);let et=f.renderer;return et.getSize(fe),et.getPixelRatio()!==1&&et.setPixelRatio(1),(fe.x!==ce||fe.y!==be)&&et.setSize(ce,be,!1),ce===ne&&be===de?!1:(ne=ce,de=be,f.resize(),m.resize(ce/be,1),!0)}function R(K,pe){s.renderer&&xe(),m.render(K,pe),l&&l.drawImage(f.renderer.domElement,0,0,r.width,r.height)}let P=new ResizeObserver(Q);P.observe(t);let j=0,q=!1,ue=!1,oe=null,S=!1,w=0,T=null;function A(K){T?.(K,m),q&&m.player.grounded&&(q=!1,m.cutscene=!1),m.step(K)}function k(K){if(u==="disposed"||oe)return!1;K=Math.min(.1,Math.max(0,K)),S&&!m.hero.claimed&&(v(),m.hideHero=!1),d.poll();let pe=u==="playing"||u==="won"||u==="skipped";if(pe){j+=K;let ye=0;for(;j>=Bo&&ye<12;)if(A(Bo),j-=Bo,ye++,u==="paused"){j=0;break}ye>=12&&(j=0);let ce=m.player;g.setCoins(m.stats.coinsLevel,m.coinCount),g.setHint(u==="playing"&&ce.liana?"rope":""),u==="playing"&&g.setGoalDistance(Dt.anchors.goal.x-ce.x),g.tick(K)}return(pe||J)&&(R(pe?j/Bo:1,pe?K:0),J=!1),u==="playing"?w=0:pe&&(w+=K),u==="playing"||pe&&w<6}let B=0,N=-1,$=e.loop?e.loop==="own":!s.director;function ee(K){B=requestAnimationFrame(ee);let pe=K/1e3;N<0&&(N=pe);let ye=pe-N;N=pe,k(ye)}$&&(B=requestAnimationFrame(ee)),m.events.on(ge.LEVEL_CLEAR,K=>{u==="playing"&&(u="won",ue=!0,d.release(),z.show(!1),g.showHelp(!1),g.setHint(""),g.showGoal(!1),g.showIntro(!1),b&&g.showWin(!0,{coins:K.coins,total:K.coinsTotal}),i("won",{...K,anchors:_e()}))}),m.events.on(ge.RESCUE,K=>{K.phase==="start"&&i("fell",{x:K.fromX,y:K.fromY})});let se=()=>{u==="playing"&&Le.pause({reason:"blur"})},te=()=>{document.hidden&&se()},le=K=>{if(u!=="playing")return;let pe=K.relatedTarget;pe&&!t.contains(pe)&&Le.pause({reason:"focus"})},he=K=>{K.pointerType==="touch"&&E&&!H&&(H=!0,u==="playing"&&(z.show(!0),Q())),u==="playing"&&!p()&&n.focus({preventScroll:!0})},re=K=>{u!=="paused"||!p()||(K.code==="Escape"||K.code==="KeyP")&&(K.preventDefault(),Le.resume())};addEventListener("blur",se),document.addEventListener("visibilitychange",te),t.addEventListener("focusout",le),t.addEventListener("pointerdown",he),e.keyboard!==!1&&(addEventListener("keydown",re),d.attach());let me=K=>{K.preventDefault?.(),u!=="disposed"&&(Le.pause({reason:"context"}),i("lost",{reason:"contextlost"}))};f.renderer.domElement.addEventListener("webglcontextlost",me);function _e(){return{...Dt.anchors,player:{x:m.player.x,y:m.player.y}}}function Fe(){u="playing",S=!0,v(),m.hideHero=!1,z.show(H),Q(),g.showPause(!1),g.showWin(!1),e.focusOnPlay!==!1&&n.focus({preventScroll:!0})}let Be=new Y;function xt(K,pe){let ye=m.camera.cam;ye.updateMatrixWorld(),Be.set(K,pe,0).project(ye);let ce=(Be.x+1)/2,be=(1-Be.y)/2;return Be.set(K,pe+Qh,0).project(ye),{x:ce,y:be,height:be-(1-Be.y)/2}}function ft(K){let pe=Dt.anchors.start,ye=K*K;m.camera.snap({...m.player,x:pe.x,y:pe.y+1.65*(1-ye),vx:0,vy:0,facing:1,grounded:!0,liana:null},m.level);let ce=Math.min(6.5,m.camera.halfW*.67)*(1-Ee.smoothstep(K,.24,1));for(let be of[m.camera.pose0,m.camera.pose1])be.p.x-=ce,be.l.x-=ce;m.camera.interpolate(1)}let Le={get status(){return u},get canvas(){return r??h},get started(){return S},get playing(){return u==="playing"},get finished(){return u==="won"},get scene(){return m.scene},get camera(){return m.camera.cam},get anchors(){return _e()},get stats(){return{...m.stats,coinsTotal:m.coinCount}},update(K){return k(K)},render(){Q(),J=!0,k(0)},resize:Q,focus(){n.focus({preventScroll:!0})},key(K,pe){pe&&u!=="playing"||(d.setTouch(K,pe),d.lastDevice="keyboard")},project(K,pe,ye=0){let ce=Be.set(K,pe,ye).project(m.camera.cam),be=t.getBoundingClientRect();return{x:(ce.x+1)/2*be.width,y:(1-ce.y)/2*be.height}},setSound(K){M.on=K},get mara(){return m.hero.mara},drop(K,{hidden:pe=!1}={}){if(S||u==="disposed")return;let ye=m.player,ce=Dt.anchors.start,be=K*K;ye.x=ye.px=ce.x-.35*(1-K),ye.y=ye.py=ce.y+5.25*(1-be),ye.vx=0,ye.vy=K>=1?0:-5-11*K,ye.grounded=K>=1,ye.facing=1,m.hideHero=pe,pe||v(),s.renderer&&xe(),ft(K),m.pose(1,1/60),ft(K),f.render(m.scene,m.camera.cam),l&&l.drawImage(f.renderer.domElement,0,0,r.width,r.height),J=!1},landingFrame(){return s.renderer&&xe(),ft(1),xt(Dt.anchors.start.x,Dt.anchors.start.y)},departureFrame(){let K=m.player;return{...xt(K.x,K.y),facing:K.facing}},take(){if(oe)return oe;let K=Le.departureFrame();if(!Number.isFinite(K.x)||K.x<0||K.x>1||K.y<0||K.y>1)return null;let pe=u==="playing";pe&&Le.pause({reason:"story"});let ye=m.player;m.hideHero=!0,R(1,0),m.hero.release();let ce={pose:K,world:{x:ye.x,y:ye.y,z:0},rope:Le.ropeCurve(),restore(be){oe===ce&&(oe=null,m.hideHero=!1,J=!0,be&&(v(),pe?Le.resume():k(0)))}};return oe=ce,ce},releaseHero(){m.hero.release(),J=!0},ropeCurve(){let K=Dt.anchors.liana;return new ja(new Y(K.x,K.y,0),new Y(K.x,K.tipY,0))},start({fromDrop:K=!0}={}){if(u==="disposed"||u==="playing"||oe)return;if(u==="paused"){Le.resume();return}u!=="ready"&&m.resetLevel();let pe=m.player,ye=Dt.anchors.start;pe.x=pe.px=ye.x,pe.vx=0,pe.facing=1,K?(pe.y=pe.py=ye.y+Zh,pe.vy=-2,pe.grounded=!1,m.cutscene=!0,q=!0):(pe.y=pe.py=ye.y,pe.vy=0,pe.grounded=!0,m.camera.snap(pe,m.level)),j=0,Fe(),y&&!L&&g.showHelp(!0),ae(),i("started",{fromDrop:K})},pause({reason:K="user"}={}){u==="playing"&&(u="paused",d.release(),z.show(!1),g.setHint(""),g.showGoal(!1),W&&(W=!1,clearTimeout(U),g.showIntro(!1)),b&&g.showPause(!0),J=!0,i("paused",{reason:K}))},resume(){u!=="paused"||oe||(Fe(),L&&g.showGoal(!0),i("resumed"))},restart(){u==="disposed"||u==="loading"||(oe&&oe.restore(!1),d.release(),m.resetLevel(),q=!1,m.cutscene=!1,ue=!1,j=0,Fe(),y&&!L&&g.showHelp(!0),ae(),i("restarted"))},skip(){u==="disposed"||u==="loading"||(oe&&oe.restore(!1),d.release(),z.show(!1),g.showPause(!1),g.showHelp(!1),g.setHint(""),g.showGoal(!1),W&&(W=!1,clearTimeout(U),g.showIntro(!1)),S=!0,q=!1,m.cutscene=!1,v(),m.hideHero=!1,m.finishAtEdge(),u="skipped",g.showWin(!1),J=!0,i("skipped",{anchors:_e()}))},dispose(){u!=="disposed"&&(u="disposed",cancelAnimationFrame(B),P.disconnect(),d.detach(),removeEventListener("blur",se),document.removeEventListener("visibilitychange",te),t.removeEventListener("focusout",le),t.removeEventListener("pointerdown",he),removeEventListener("keydown",re),document.removeEventListener("portfolio-language",D),clearTimeout(U),f.renderer.domElement.removeEventListener("webglcontextlost",me),z.dispose(),g.dispose(),M.on=!1,m.dispose(),f.dispose(),h?.remove(),t.classList.remove("mg-host"))},get _debug(){return{game:m,input:d,R:f,tier:c,wonSent:ue,onStep(K){T=K},holdIntro(K){clearTimeout(U),g.showIntro(K,1e9),K&&g.showGoal(!1)},place(K,pe){let ye=m.player;ye.x=ye.px=K,ye.y=ye.py=pe,ye.vx=ye.vy=0,m.camera.snap(ye,m.level);for(let ce=0;ce<30;ce++)m.step(Bo);R(1,Bo)},flush(){let K=f.renderer.getContext();K.readPixels(0,0,1,1,K.RGBA,K.UNSIGNED_BYTE,new Uint8Array(4))},freeze(K){$&&(cancelAnimationFrame(B),K||(N=-1,B=requestAnimationFrame(ee)))}}}};return Q(),u="ready",J=!0,$||k(0),i("ready",{anchors:_e(),tier:c,sharedRenderer:!!s.renderer}),Le}export{Ma as FULL_GAME_URL,Pm as mountGame};
