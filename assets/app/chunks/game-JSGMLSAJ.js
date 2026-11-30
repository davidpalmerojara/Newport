import{b as on,n as sn}from"./chunk-MYFXGBEP.js";import{a as _e,c as Es,d as Ms}from"./chunk-4I5ZCUOY.js";import{$ as Hi,$b as Wi,$d as pt,$e as Yi,Ad as q,B as Ci,Cd as ms,Ce as je,Dd as Ni,F as _i,Fd as Vi,Fe,Gc as Ft,Ge as Bo,Ha as Vt,Hd as ye,Ne as xo,Pa as ji,Qd as Re,Rd as jo,Re as qi,Sd as Be,Wb as ds,Xe as Lt,Xf as $i,Ye as Ki,Ze as vs,Zf as ws,_e as Ii,aa as zi,ac as Qt,ae as Ee,ag as Xi,ba as Pi,bf as Ye,ca as Di,da as Fi,dc as Bi,dd as we,de as Ui,df as qt,dg as Qi,ea as Li,ed as He,ef as Te,eg as ys,eh as St,fa as ps,fd as Qe,fe as gs,fh as Kt,gd as I,ge as et,gf as Ct,i as ki,id as Oi,if as Oo,kh as tn,l as bo,lf as dt,lg as Zi,m as vo,mf as Ae,n as $e,nd as kt,nf as Ji,o as Si,pd as Ut,pe as bs,q as vt,rf as wo,t as Ri,ud as qe,uf as xs,ug as en,v as Ai,va as Go,vd as ut,xe as Wo,ya as Gi,yd as Pe}from"./chunk-EVDX6SCN.js";import{a as vl}from"./chunk-VC46IEJQ.js";var Ts=class{constructor(){this.map=new Map}on(e,t){return this.map.has(e)||this.map.set(e,new Set),this.map.get(e).add(t),()=>this.map.get(e)?.delete(t)}emit(e,t){let o=this.map.get(e);if(o)for(let a of[...o])a(t);let i=this.map.get("*");if(i)for(let a of[...i])a({name:e,payload:t})}clear(){this.map.clear()}},me={JUMP:"jump",LAND:"land",SKID:"skid",STEP:"step",WALL_SLIDE:"wallSlide",GROUND_POUND:"groundPound",GLIDE:"glide",LIANA:"liana",SLAB:"slab",RAFT:"raft",SEAL:"seal",BOSS:"boss",COIN:"coin",GEM:"gem",BLOCK_HIT:"blockHit",BLOCK_BREAK:"blockBreak",STOMP:"stomp",ENEMY_DEFEAT:"enemyDefeat",POWERUP_SPAWN:"powerupSpawn",POWERUP:"powerup",HURT:"hurt",DIE:"die",DOOM:"doom",RESPAWN:"respawn",CHECKPOINT:"checkpoint",ENEMY_ALERT:"enemyAlert",ENEMY_ACT:"enemyAct",RESCUE:"rescue",HEARTS:"hearts",HELP_OFFER:"helpOffer",DIFFICULTY:"difficulty",SPRING:"spring",GOAL:"goal",LEVEL_START:"levelStart",LEVEL_CLEAR:"levelClear",SCORE:"score",LIFE:"life",TIME_WARN:"timeWarn",PAUSE:"pause",UI_MOVE:"uiMove",UI_CONFIRM:"uiConfirm",UI_BACK:"uiBack",SHAKE:"shake",HITSTOP:"hitstop",SOUND_CUE:"soundCue"};var ze={EMPTY:0,SOLID:1,ONEWAY:2,BLOCK:3,SPIKE:4,STONE:5,CRUMBLE:6,BOSS:7};var wa=class{constructor(e,t){this.w=e,this.h=t,this.t=new Uint8Array(e*t)}inBounds(e,t){return e>=0&&t>=0&&e<this.w&&t<this.h}get(e,t){return e<0||e>=this.w?ze.SOLID:t<0||t>=this.h?ze.EMPTY:this.t[t*this.w+e]}set(e,t,o){if(this.inBounds(e,t)){let i=t*this.w+e;this.t[i]!==o&&(this.t[i]=o,this.rev=(this.rev||0)+1)}}isSolid(e,t){let o=this.get(e,t);return o===ze.SOLID||o===ze.BLOCK||o===ze.STONE||o===ze.CRUMBLE||o===ze.BOSS}isCrumble(e,t){return this.get(e,t)===ze.CRUMBLE}isOneWay(e,t){return this.get(e,t)===ze.ONEWAY}isHazard(e,t){return this.get(e,t)===ze.SPIKE}};function an(s){let e=s.map,t=e.length,o=Math.max(...e.map(h=>h.length)),i=new wa(o,t),a=[],n={x:2.5,y:2};for(let h=0;h<t;h++){let c=e[h],f=t-1-h;for(let u=0;u<o;u++){let d=c[u]??".";switch(d){case"#":i.set(u,f,ze.SOLID);break;case"%":i.set(u,f,ze.STONE);break;case"=":i.set(u,f,ze.ONEWAY);break;case"x":i.set(u,f,ze.SPIKE);break;case"&":i.set(u,f,ze.BOSS);break;case":":i.set(u,f,ze.CRUMBLE),a.push({ch:d,x:u+.5,y:f,tx:u,ty:f});break;case"B":case"P":case"M":i.set(u,f,ze.BLOCK),a.push({ch:d,x:u+.5,y:f,tx:u,ty:f});break;case"S":n={x:u+.5,y:f};break;case".":case" ":break;default:a.push({ch:d,x:u+.5,y:f,tx:u,ty:f})}}}let r=[];a.forEach((h,c)=>{h.ch==="J"&&r.push(c)});let l=r.map(h=>a[h]).sort((h,c)=>h.tx-c.tx||c.ty-h.ty);return r.forEach((h,c)=>{a[h]=l[c]}),{map:i,spawns:a,start:n,width:o,height:t,def:s}}function Gt(s,e=ze.SOLID){let t=new Uint8Array(s.w*s.h),o=[],i=(a,n)=>s.inBounds(a,n)&&s.t[n*s.w+a]===e&&!t[n*s.w+a];for(let a=s.h-1;a>=0;a--)for(let n=0;n<s.w;n++){if(!i(n,a))continue;let r=1;for(;i(n+r,a);)r++;let l=1;e:for(;a-l>=0;){for(let c=0;c<r;c++)if(!i(n+c,a-l))break e;l++}for(let c=0;c<l;c++)for(let f=0;f<r;f++)t[(a-c)*s.w+n+f]=1;let h=[...Array(r)].some((c,f)=>!s.isSolid(n+f,a+1));o.push({x0:n,x1:n+r,yBottom:a-l+1,yTop:a+1,topExposed:h})}return o}var L={skyZenith:2787048,skyMid:6272238,skyHorizon:14086866,sunCore:16774095,sunGlow:16761950,cloudLit:16775920,cloudShade:11123929,cloudRim:16769184,sunLight:16769192,hemiSky:10476747,hemiGround:7311162,rimWarm:16764806,fog:8373926,godRay:16773304,grassTop:5226038,grassMid:2595400,grassDeep:1011262,grassTip:11067966,leafDark:741940,leafTeal:1348222,mossJade:4177791,mossLime:10147386,stoneLight:14733222,stoneMid:12099449,stoneDark:7692620,stoneTeal:8825756,stoneShadow:3879232,stoneCream:14733222,stonePeach:13216640,stoneCoral:11045736,stoneTerracotta:9073240,glyphGlow:4063176,earth:5913126,rootBrown:7029288,waterShallow:4253380,waterMid:1225644,waterDeep:681600,waterFoam:16777215,caustic:14876656,woodLight:12089925,woodDark:6175266,rope:14267002,flowerMagenta:16723855,flowerRed:16726570,flowerOrange:16747034,flowerYellow:16765503,flowerWhite:16774374,flowerViolet:9067519,gold:16761370,goldLight:16773242,goldDark:12085760,jade:3137696,gem:3531775,heroSkin:13931624,heroHair:5185302,heroJacket:15124106,heroShirt:3108710,heroPants:2503262,heroScarf:14950190,heroScarfDark:10687007,heroLeather:8013092,heroBoots:4663835,heroAccent:16751146,heroLens:8380671,uiInk:1254428,uiCream:16774364,uiGold:16761370,uiRed:14950190,uiJade:3135136};var It=null;function No(){if(It)return It;let s=256,e=new Uint8Array(s*4);for(let t=0;t<s;t++){let o=t/(s-1),i=(r,l,h)=>{let c=Math.min(1,Math.max(0,(h-r)/(l-r)));return c*c*(3-2*c)},a=.52+.3*i(.4,.52,o)+.18*i(.62,.8,o),n=Math.round(a*255);e[t*4]=n,e[t*4+1]=n,e[t*4+2]=n,e[t*4+3]=255}return It=new Ui(e,s,1,ji),It.magFilter=Go,It.minFilter=Go,It.generateMipmaps=!1,It.needsUpdate=!0,It}var Ne={low:!1};function rn(s){Ne.low=s==="low"}var Ce={uSunDirView:{value:new I(.5,.6,.4)},uTime:{value:0},uGloss:{value:1}},nn=new I;function ln(s,e,t){nn.copy(e).transformDirection(s.matrixWorldInverse),Ce.uSunDirView.value.copy(nn),Ce.uTime.value=t}function De(s={}){let e=new wo({color:s.color??16777215,vertexColors:!!s.vertexColors,gradientMap:No(),map:s.map??null,emissive:s.emissive??0,emissiveIntensity:s.emissiveIntensity??1,transparent:!!s.transparent,opacity:s.opacity??1,side:s.side??bo}),t=s.rim??.55,o=new q(s.rimColor??L.rimWarm),i=s.rimPower??3,a=s.sheen??.18,n=s.spec??0,[r,l,h]=s.softSpec?[10,.25,.95]:[60,.5,.62],c=()=>Ne.low&&t<.8,f={uRim:{value:t},uRimColor:{value:o},uRimPower:{value:i},uSheen:{value:a},uSheenColor:{value:new q(L.hemiSky)},uSpec:{value:n},uSpecShape:{value:new I(r,l,h)}};return e.onBeforeCompile=u=>{c()||(u.uniforms.uSunDirView=Ce.uSunDirView,Object.assign(u.uniforms,f),u.uniforms.uGloss=Ce.uGloss,u.fragmentShader=u.fragmentShader.replace("#include <common>",`#include <common>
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
#include <opaque_fragment>`))},e.customProgramCacheKey=()=>c()?"toon-v2-lite":"toon-v2",e.userData.toonLite=c,e.userData.toonU=f,e}function xl(s=2758224,e=.03){return new Ae({uniforms:{uColor:{value:new q(s)},uThickness:{value:e}},vertexShader:`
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
      }`,side:vo,polygonOffset:!0,polygonOffsetFactor:2,polygonOffsetUnits:4})}function _t(s,e=2758224,t=.03){let o=xl(e,t),i=[];s.traverse(a=>{a.isMesh&&!a.userData.noOutline&&!a.userData.isOutline&&i.push(a)});for(let a of i){let n=new Ee(a.geometry,o);n.userData.isOutline=!0,n.castShadow=!1,n.receiveShadow=!1,a.add(n)}return o}var Ze=s=>new q(s);function Ve(s,e){let t=Math.sin(s*127.1+e*311.7)*43758.5453;return t-Math.floor(t)}function Oe(s,e){let t=Math.floor(s),o=Math.floor(e),i=s-t,a=e-o,n=i*i*(3-2*i),r=a*a*(3-2*a),l=Ve(t,o),h=Ve(t+1,o),c=Ve(t,o+1),f=Ve(t+1,o+1);return l+(h-l)*n+(c-l)*r+(l-h-c+f)*n*r}var yo,ks,cn=`
varying vec3 vWPos; varying vec3 vWNrm; varying float vTopDist; varying float vMossK;`,wl=`
float h21(vec2 p){ p = fract(p*vec2(123.34, 456.21)); p += dot(p, p+45.32); return fract(p.x*p.y); }
float vn(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.0-2.0*f);
  return mix(mix(h21(i),h21(i+vec2(1,0)),f.x), mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x), f.y); }`;function hn(s,e,t,o,i=""){let a=s.onBeforeCompile;return s.onBeforeCompile=n=>{a(n),Object.assign(n.uniforms,s.userData.extraUniforms||{}),n.vertexShader=n.vertexShader.replace("#include <common>","#include <common>"+cn+`
attribute float topDist;`+(s.userData.mossK?`
attribute float mossK;`:"")).replace("#include <begin_vertex>",`#include <begin_vertex>
  vWPos = (modelMatrix * vec4(transformed, 1.0)).xyz; vWNrm = normalize(mat3(modelMatrix) * objectNormal); vTopDist = topDist;
  vMossK = ${s.userData.mossK?"mossK":"1.0"};`),n.fragmentShader=n.fragmentShader.replace("#include <common>","#include <common>"+cn+wl+t).replace("#include <color_fragment>",`#include <color_fragment>
`+o).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
`+(Ne.low?"":i))},s.customProgramCacheKey=()=>Ne.low?e+"-lite":e,s}var yl=`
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
}`;function As(){return yo||(yo=De({vertexColors:!0,rim:.4,sheen:.12}),yo.userData.mossK=!0,yo.userData.extraUniforms={uStoneA:{value:Ze(L.stoneLight)},uStoneB:{value:Ze(L.stoneMid)},uStoneC:{value:Ze(L.stoneTeal)},uStoneDark:{value:Ze(L.stoneShadow)},uMoss:{value:Ze(L.mossJade)},uMossLime:{value:Ze(L.grassMid)},uGlyph:{value:Ze(L.glyphGlow)},uEarth:{value:Ze(L.earth)}},hn(yo,"rock-masonry-v3",yl,`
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
}`),ks=De({vertexColors:!0,rim:.6,sheen:.1,spec:.04}),ks.userData.extraUniforms={uLime:{value:Ze(L.grassTip)},uDeep:{value:Ze(L.grassDeep)},uJade:{value:Ze(L.mossJade)}},hn(ks,"grass-top-v3","uniform vec3 uLime; uniform vec3 uDeep; uniform vec3 uJade;",`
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
}`)),{rock:yo,grass:ks}}var gt=1.72,tt=Math.fround,ya=s=>tt(s-Math.floor(s));function rt(s,e){let t=ya(tt(s*tt(.1031))),o=ya(tt(e*tt(.1031))),i=t,a=tt(tt(t*tt(o+tt(33.33)))+tt(o*tt(i+tt(33.33)))+tt(i*tt(t+tt(33.33))));return t=tt(t+a),o=tt(o+a),i=tt(i+a),ya(tt(tt(t+o)*i))}function Eo(s,e){let t=gt,o=2.05,i=Math.floor(e/t),a=i*t,n=rt(i,3.7)*9,r=s+n,l=Math.floor(r/o),h=l*o+(rt(l,i)-.5)*o*.5,c=(l+1)*o+(rt(l+1,i)-.5)*o*.5,f=l;r<h?(c=h,f=l-1,h=f*o+(rt(f,i)-.5)*o*.5):r>c&&(h=c,f=l+1,c=(f+1)*o+(rt(f+1,i)-.5)*o*.5);let u=h,d=c,m=a,v=a+t,M=0,p=null;if(rt(f*1.7+.3,i*2.3+5.1)<.16&&d-u<2.4)M=1;else{p=a+t*(.4+rt(i,8.1)*.2)+(rt(f,i+.5)-.5)*.12;let w=e>=p?1:0;if(w?m=p:v=p,rt(f*3.1+w,i*1.3+2)<.38&&d-u>1.5){let x=u+(d-u)*(.35+rt(f+w*7,i+4)*.3);r<x?d=x:u=x}}let b=Math.floor((u+d)*3),g=Math.floor((m+v)*3);return{x0:u-n,x1:d-n,y0:m,y1:v,kind:M,split:p,bh:rt(b+.37,g+.37),bh2:rt(b+5.9,g+5.9)}}var fn=s=>s.bh>.57&&s.bh<.85,ka=(s,e,t)=>-e*t+s*.37+11;function El(s,e,t){let o=[],i=[],a=(d,m,v,M)=>{let p=o.length/3;for(let g=0;g<m.length;g++)for(let w=0;w<d.length;w++)o.push(...v(d[w],m[g]));let b=d.length;for(let g=0;g+1<m.length;g++)for(let w=0;w+1<b;w++){let x=p+g*b+w,C=x+1,E=x+b,H=E+1;M?i.push(x,E,C,C,E,H):i.push(x,C,E,C,H,E)}},n=s[0],r=s[s.length-1],l=e[0],h=e[e.length-1],c=t[0],f=t[t.length-1];a(s,e,(d,m)=>[d,m,f],!1),a([n,r],[l,h],(d,m)=>[d,m,c],!0),a(t,e,(d,m)=>[r,m,d],!0),a(t,e,(d,m)=>[n,m,d],!1),a(s,t,(d,m)=>[d,h,m],!0),a([n,r],[c,f],(d,m)=>[d,l,m],!1);let u=new Be;return u.setAttribute("position",new Re(o,3)),u.setIndex(i),u}function Ea(s,e,t,o){let i=[s],a=s+t,n=e-t;if(n-a>.02){i.push(a);let r=Math.max(1,Math.round((n-a)/o));for(let l=1;l<r;l++)i.push(a+(n-a)*l/r);i.push(n)}return i.push(e),i}function Sa(s){let e=s.cap!==!1,t=e?s.yTop-.12:s.yTop,o=s.seed??0,i=[s.yBottom],a=e?.6:.3,n=.8,r=s.x1-s.x0<=4.5&&s.yTop-s.yBottom>=5;if(r){let c=[];for(let d=Math.ceil(s.yBottom/gt+1e-6)-1;d*gt<t;d++){let m=d*gt;m>s.yBottom&&c.push(m);let v=!0,M=0,p=0,b=g=>{let w=Eo(g,m+.86);w.kind?v=!1:(M+=w.split,p++)};for(let g=s.x0+.05;g<s.x1;g+=.2)b(g);for(let g=s.z0+.05;g<s.z1;g+=.25)b(ka(s.x0,g,-1)),b(ka(s.x1,g,1));if(v&&p){let g=M/p;g>s.yBottom&&c.push(g)}}c.sort((d,m)=>d-m);let f=s.yBottom,u=0;for(;;){let d=f+(f===s.yBottom?Math.max(n,1.2):1.2),m=c.filter(M=>M>=d&&M<=f+3.5&&t-M>=a),v=m.length?m[Math.floor(Ve(o*1.31+u++*.77,s.x0*.19+3.3)*m.length)]:c.find(M=>M>=d&&t-M>=a);if(v===void 0)break;i.push(v),f=v}}else for(let c=Math.ceil(s.yBottom/gt+1e-6);c*gt<t-1e-6;c++){let f=c*gt;f-i[i.length-1]<(i.length===1?n:.3)||t-f<a||i.push(f)}i.push(t);let l=s.x1-s.x0<2.5,h=[];for(let c=0;c+1<i.length;c++){let f=i[c],u=i[c+1],d=c+2===i.length,m=Math.round(f/gt*8),v=Ve(m*1.37+o*.71,s.x0*.13+2.1),M=Ve(m*2.11+o,s.x1*.17+5.3),p=Ve(m*.73+o*1.9,s.x0*.29+8.7),b=Ve(m*3.3+o*.3,11.1),g=r?.5:1;h.push({y0:f,y1:u,top:d,dz:d&&e?b*.03:(b-.5)*.04,dxL:(l?.35:g)*(v*.13-.02),dxR:(l?.35:g)*(M*.13-.02),c:Math.min((.07+p*.08)*(r?.6:1),(u-f)*.3)})}if(e&&h.length>1){let c=h[h.length-1],f=h[h.length-2];f.dxL=Math.min(f.dxL,c.dxL),f.dxR=Math.min(f.dxR,c.dxR)}return{yTop:t,courses:h,capped:e,seed:o,column:r}}function Ma(s,e,t){let o=t*(.5+.8*Oe(s*3.3+e*1.9,2.7)),i=.34,a=Math.floor(s/i);if(Ve(a*1.93+e*.37,5.1)<.34){let r=(s/i-a-.2-.25*Ve(a,e+2.2))/(.3+.3*Ve(a+.5,e));r>0&&r<1&&(o=Math.max(o,(.1+.14*Ve(a+.7,e+1.1))*Math.pow(Math.sin(Math.PI*r),.35)))}return o}var Ml=.12;function Tl(s,e,t){let o=[];for(let i=s,a=0;i<e&&a<600;a++){let n=Eo(i,t),r=Math.max(n.x1,i+.02);o.push({u0:i,u1:r,b:n}),i=r+1e-4}return o}function kl(s,e,t){let i=[];for(let a=Math.floor((s-1)/2.9);a<=Math.floor((e+1)/2.9);a++){let n=rt(a,51.3);if(n>=.62)continue;let r=1.2+3.4*rt(a,2.2);if(t>r+.1)continue;let h=(a+.3+.4*rt(a,9.9))*2.9+.22*Math.sin(t*1.4+n*20)+.1*Math.sin(t*3.3+n*7)+(n-.3)*.25*t;i.push(h);let c=.4+r*.3;t>c&&t<r*.75+.1&&i.push(h+(rt(a,6.6)>.5?1:-1)*(t-c)*.4)}return i}function Sl(s,e,t){let{courses:o,seed:i}=e,a=[],n=t>.9;for(let l=0;l+1<o.length;l++){let h=o[l].y1,c=h-Math.min(Ml,(h-o[l].y0)*.5),f=s.yTop-.12-h,u=n?kl(s.x0,s.x1,Math.max(0,f)):[],d=e.column?.5:1,m=f<4&&t>.9||s.ends&&s.cap===!1&&f<2.2,v=(b,g)=>{let w=0,x=()=>Ve(i*3.71+l*17.3+g+w++*.618,h*1.37+s.x0*.11+5.5),C=x()<.5,E=0,H=0,F=()=>{E=0,H=(x()<.7?1:-1)*(.035+.055*x())*d};F();for(let P of b)(E>=4||E>0&&x()<.45)&&(C=!C,F()),E++,P.flush=C||g===0&&u.some(z=>z>P.u0-.2&&z<P.u1+.2),P.step=P.flush?0:H,P.r=P.flush?.1:.5+.55*x(),m&&(P.flush=!0,P.step=0,P.r=.1);if(!m&&b.length>=3&&b.every(P=>P.flush===b[0].flush)){let P=b[Math.floor(b.length/2)];P.flush=!P.flush,P.step=P.flush?0:H||.05*d,P.r=P.flush?.1:.8}return b},M=v(Tl(s.x0-.4,s.x1+.4,c),0),p=(b,g,w)=>{let x=[],C=null;for(let E=s.z0-.3;E<=s.z1+.3+1e-6;E+=.04){let H=Eo(ka(b,E,g),c);(!C||H.x0!==C.b.x0)&&(C={u0:E,u1:E,b:H},x.push(C)),C.u1=E}return v(x,w)};a.push({Y:h,front:M,L:p(s.x0,-1,17.3),R:p(s.x1,1,29.1)})}return{joints:a,at:(l,h)=>{for(let c of l)if(h<=c.u1+5e-5)return c;return l[l.length-1]}}}function Rl(s){let e=s.detail??1,t=Sa(s),{capped:o,seed:i}=t,a=o?mn(s,t):null,n=a?a.feats.filter(M=>M.set):[],r=Ve(i*1.7+s.x0*.37,6.1),l=s.x1-s.x0>=1.9&&s.yTop-s.yBottom>=2.5,h=s.moss??(o?1:l&&r<.4?.92+r*.2:.62+Ve(i*2.3+s.x0,3.3)*.16),c=null;if(t.column&&o&&s.moss===void 0){let M=s.yTop-s.yBottom,p=s.x1-s.x0,b=Ve(i*2.9+s.x0*.61,12.7),g=we.clamp(M*(.45+.2*Ve(i*1.3,4.9)),2.5,8),w=Math.min(.42+.26*Ve(i,s.x0+1.7),p*.3);c={xt:s.x0+w+.1+b*(p-2*w-.2),hw:w,K:g/.5,Lt:g,ph:b*6.28},c.at=(x,C)=>{let E=c.xt+.16*Math.sin(C*.9+c.ph)+.07*Math.sin(C*2.3+c.ph*2);return Math.pow(jt((x-E)/c.hw),1.6)}}let f=[],u=(M,p,b,g)=>{for(let w of p)w>b&&w<g&&M.push(w);return M.sort((w,x)=>w-x),M.filter((w,x)=>x===0||w-M[x-1]>.012||x===M.length-1)},d=Sl(s,t,h),m=t.courses.length;for(let M of t.courses){let{y0:p,y1:b,top:g,dz:w,dxL:x,dxR:C,c:E}=M,H=s.x0-x,F=s.x1+C,P=s.z1+w,z=s.z0,U=Ea(H,F,E,1/(1.5*e)),N=Ea(p,b,E,1/(2.2*e)),re=[z,P-E,P],ne=t.courses.indexOf(M),A=ne+1<m?d.joints[ne]:null,B=ne>0?d.joints[ne-1]:null,G=!Ne.low&&o&&ne===m-2,Q=s.yTop-b<4.6,oe=!!B&&B.front.some(y=>y.flush),pe=(y,T)=>{if(!A)return 0;let _=we.clamp(T,p+.01,b-.01),R=Eo(y,_),j=d.at(A.front,y),O=j.b,Y=j.flush?0:j.step;return G&&(Y+=(Ve(O.x0*1.37+.2,O.y0*2.11+7.7)-.5)*(j.flush?.02:.06)),(O.x0!==R.x0||O.y0!==R.y0)&&(Y*=we.clamp((T-p)/Math.max(.05,O.y0-p),0,1)),B&&d.at(B.front,y).flush&&(Y*=Et(p+.02,p+.34,T)),Y};if(Q&&(A||B)&&!Ne.low){let y=[],T=(_,R,j)=>{for(let O=0;O+1<_.length;O++){let Y=_[O],ee=_[O+1];if(!R&&Y.flush===ee.flush&&Math.abs(Y.r-ee.r)<.06)continue;let ie=(Y.u1+ee.u0)/2;j.push(ie-.04,ie+.04)}};for(let _ of[A,B])_&&T(_.front,!!(G&&_===A),y);if(A){let _=[];for(let R=Math.floor(p/gt);R*gt<b;R++){let j=R*gt+gt*(.4+rt(R,8.1)*.2);_.push(j-.07,j+.07)}N=u(N,_,p+E+.03,b-E*.3-.03)}oe&&A&&(N=u(N,[p+.17,p+.34],p+E+.02,b-E-.02)),U=u(Ea(H,F,E,1/e),y,H+E+.02,F-E-.02)}let ae=g&&n.length>0,de=n.length>0&&b>s.yTop-1.9;if(de){let y=[];for(let T of n)for(let _=T.c-T.hw*2;_<=T.c+T.hw*2;_+=ae&&Math.abs(_-T.c)<T.hw*1.05?.09:.2)y.push(_);U=u(U,y,H+E+.02,F-E-.02)}if(ae){N=u(N,[b-.08,b-.2,b-.34],p+E+.03,b-.02),re=u(re,[P-.08,P-.2,P-.34,P-.5,P-.7],z+.05,P-.02);let y=[];for(let T of n)for(let _ of T.cuts)y.push(_-.05,_-.02,_,_+.02,_+.05);U=u(U,y,H+E+.02,F-E-.02)}let be=g&&!o&&!s.ends,S=M===t.courses[0]&&o&&s.yBottom>-2,D=S?Math.min(.34,(b-p)*.4):0;if(S&&(N=u(N,[p+.05,p+.12,p+.2,p+.3,p+.4].filter(y=>y<p+D+.02),p+.02,b-E-.03),re=u(re,[P-.05,P-.12,P-.2,P-.3],z+.05,P-.02),U=u(U,[H+.06,H+.15,H+.26,F-.06,F-.15,F-.26],H+.02,F-.02)),be){let y=[];for(let _=H+.04;_<F-.04;_+=.1)y.push(_);U=u(U,y,H+.02,F-.02),N=u(N,[b-.05,b-.12,b-.22,b-.34],p+E+.03,b-.02);let T=[];for(let _=z+.3;_<P-.4;_+=.3)T.push(_);re=u(re,[...T,P-.05,P-.12,P-.22,P-.34,z+.12,z+.25],z+.02,P-.02),U=u(U,[H+.05,H+.12,H+.22,F-.05,F-.12,F-.22],H+.02,F-.02)}if(c&&b>s.yTop-c.Lt-1){let y=[];for(let T=c.xt-c.hw-.25;T<=c.xt+c.hw+.25;T+=.1)y.push(T);U=u(U,y,H+E+.02,F-E-.02)}if(c&&b>s.yTop-c.Lt-1){let y=[];for(let T=p+.2;T<b-.2;T+=.45)y.push(T);N=u(N,y,p+E+.03,b-E-.03)}let K=El(U,N,re),J=K.attributes.position,fe=new Float32Array(J.count*3),le=new Float32Array(J.count),k=new Float32Array(J.count).fill(h);for(let y=0;y<J.count;y++){let T=J.getX(y),_=J.getY(y),R=J.getZ(y),j=Math.abs(R-P)<1e-5,O=Math.abs(T-H)<1e-5,Y=Math.abs(T-F)<1e-5,ee=Math.abs(_-p)<1e-5,ie=Math.abs(_-b)<1e-5,te=0,ce=T,ue=_,se=R,W=ve=>ve?d.at(ve.front,ce).r:1,X=ve=>ve?d.at(O?ve.L:ve.R,se).r:1,he=1;if(j&&(O||Y||ee&&!S||ie&&!g)){let ve=O||Y?1:0;ee&&!S&&(ve=Math.max(ve,W(B))),ie&&!g&&(ve=Math.max(ve,W(A))),R-=E*ve,te=1,!O&&!Y&&(he=Math.min(1,ve))}if((O||Y)&&(ee&&!S||ie&&!g)){let ve=Math.max(ee&&!S?X(B):0,ie&&!g?X(A):0);T+=(O?1:-1)*E*.8*ve,te=1,j||(he=Math.min(1,ve))}g&&!o&&ie&&(j||O||Y)&&(te=Math.max(te,.6)),g&&o&&ie&&(O||Y)&&(T+=O?.05:-.05,_-=.035);let ge=0,Me=0;if(ae&&T>H+E&&T<F-E){ge=a.setMask(T);let ve=a.crumble(T);Me=ve.crack*ge;let We=ge*Math.max(.04,.1+ve.drop+ve.side)+Me*.07,nt=go=>ge*ve.tilt*we.clamp((go-(P-.7))/.7,0,1),Ie=b-We-nt(P);ie&&(_-=We+nt(R));let Xe=ge*ve.r*(.06+.2*Oe(T*4.1+i*1.7,4.4)+.12*Math.pow(Oe(T*9.3+i,7.7),2)),Pt=R-(P-Xe),Dt=_-(Ie-Xe);if(Xe>.01&&Pt>0&&Dt>0){let go=Math.hypot(Pt,Dt),Ti=Xe/go;R=P-Xe+Pt*Ti,_=Ie-Xe+Dt*Ti,te=Math.max(te,.5)}}if(S&&_<p+D+1e-6){let ve=D*(.55+.45*Oe(T*1.9+i,3.1)),We=D*(.6+.4*Oe(R*2.3+i,6.2)),nt=(Xe,Pt,Dt)=>Dt>.01&&Xe>0&&Pt>0?Dt/Math.hypot(Xe,Pt):0,Ie=nt(R-(P-ve),p+ve-_,ve);Ie&&(R=P-ve+(R-(P-ve))*Ie,_=p+ve-(p+ve-_)*Ie,te=Math.max(te,.7)),Ie=nt(H+We-T,p+We-_,We),Ie&&(T=H+We-(H+We-T)*Ie,_=p+We-(p+We-_)*Ie,te=Math.max(te,.7)),Ie=nt(T-(F-We),p+We-_,We),Ie&&(T=F-We+(T-(F-We))*Ie,_=p+We-(p+We-_)*Ie,te=Math.max(te,.7))}let ct=0;if(be&&_>b-.4){ct=1,ie&&!j&&!O&&!Y&&(_+=(Oe(T*3.7+i,R*3.7)-.5)*.035);let ve=Ma(T,i,E),We=Ma(R+7.3,i+3,E),nt=Ma(R+13.9,i+5,E),Ie=(Pt,Dt,go)=>go>.01&&Pt>0&&Dt>0?go/Math.hypot(Pt,Dt):0,Xe=Ie(R-(P-ve),_-(b-ve),ve);Xe&&(R=P-ve+(R-(P-ve))*Xe,_=b-ve+(_-(b-ve))*Xe,te=Math.max(te,.5)),Xe=Ie(H+We-T,_-(b-We),We),Xe&&(T=H+We-(H+We-T)*Xe,_=b-We+(_-(b-We))*Xe,te=Math.max(te,.5)),Xe=Ie(T-(F-nt),_-(b-nt),nt),Xe&&(T=F-nt+(T-(F-nt))*Xe,_=b-nt+(_-(b-nt))*Xe,te=Math.max(te,.5))}let yt=s.yTop-_;if(yt>.2){let ve=((Oe(T*.7+i*3,_*.5)-.5)*.1+Math.min(yt,4)*.012)*(1-ge);R>P-E-1e-4&&(R+=ve),T<H+E*.8+1e-4?T-=ve*.6:T>F-E*.8-1e-4&&(T+=ve*.6)}if(A){let ve=we.clamp((se-(P-.8))/Math.max(.05,.8-E),0,1);ve>0&&(R+=pe(ce,ue)*ve)}J.setXYZ(y,T,_,R);let at=o?1-Math.exp(-Math.max(0,yt-.1)*2.4)*.45*(1-ge):1,ft=we.lerp(1,.7,we.clamp(yt/7,0,1)),us=te&&te!==.5?1-(1-(ee?.62:ie?.8:.78))*he:1,mo=at*ft*us*(1-(ie?.4:0)*ge)*(1-.75*Me);if(ct&&(mo*=ie?.34:te===.5?.62:1),s.yBottom>-2&&(mo*=we.lerp(.2,1,Et(0,.75,_-s.yBottom))),fe[y*3]=mo,fe[y*3+1]=mo,fe[y*3+2]=mo,le[y]=Math.max(0,yt-.12),c&&R>P-E-.02){let ve=c.at(T,_)*(.3+.95*Oe(T*4+i*1.3,_*1.5+i));k[y]=h*(1+(c.K-1)*ve),fe[y*3]*=1-.45*Math.min(1,ve*1.5),fe[y*3+1]=fe[y*3+2]=fe[y*3]}de&&(k[y]=h*(1-Math.min(1,a.tear(T))),te===.5&&(le[y]=Math.min(le[y],.27)));{let ve=Math.round(ue/gt)*gt,We=d.joints.find(Ie=>Math.abs(Ie.Y-ve)<.02),nt=0;if(We){let Ie=(O||Y)&&!j?d.at(O?We.L:We.R,se):d.at(We.front,ce);nt=Ie.flush?0:Math.min(1,Ie.r)}fe[y*3+2]=fe[y*3]*(.9+.1*nt)}}K.setAttribute("color",new ye(fe,3)),K.setAttribute("topDist",new ye(le,1)),K.setAttribute("mossK",new ye(k,1)),f.push(K)}let v=f.length===1?f[0]:_e(f,!1);if(f.length>1)for(let M of f)M.dispose();return v.computeVertexNormals(),v}var Rs=.14,jt=s=>Math.abs(s)>=1?0:.5+.5*Math.cos(Math.PI*s),Et=(s,e,t)=>{let o=we.clamp((t-s)/(e-s),0,1);return o*o*(3-2*o)},dn=(s,e=.55)=>Et(1,e,Math.abs(s));function mn(s,e){let t=e.seed,o=e.courses[e.courses.length-1],i=s.x1-s.x0,a=Math.min(s.x0-Rs,s.x0-o.dxL-.12),n=Math.max(s.x1+Rs,s.x1+o.dxR+.12),r=0,l=()=>Ve(t*7.13+r++*1.618+.5,s.x0*.31+s.yTop*.7+4.2),h=[],c=e.yTop,f=(p,b)=>{for(let g=p-b*1.2;g<=p+b*1.2+1e-6;g+=.1){for(let w of[.2,.75])if(fn(Eo(g,c-w)))return!1;if(fn(Eo(g+(s.z1-.2)*.21,.86)))return!1}return!0};for(let p=a+.45+l()*1.4;p<n-.5;){let b=l();if(i>=2.2&&b<.62){let g=.25+l()*.5,w=-(.42+l()*.26),x=p;for(;x+2*g<n-.35&&x<p+4&&!f(x+g,g);)x+=.15;x+2*g<n-.35&&x<p+4&&(h.push({set:!0,c:x+g,hw:g,a:w}),p=x+g*2+.6)}else if(b<.72){let g=.3+l()*.7;h.push({c:p+g,hw:g,a:.035+l()*.07}),p+=g*2}p+=.6+l()*1.8}let u=p=>{let b=0;for(let g of h)g.set&&(b=Math.max(b,dn((p-g.c)/g.hw,.5)));return b},d=p=>{let b=0;for(let g of h)g.set&&(b=Math.max(b,Et(2,.25,Math.abs(p-g.c)/g.hw)));return b*1.3*(.7+.6*Oe(p*5.3+t*.37,8.8))},m=0,v=()=>Ve(t*4.07+m++*1.37+.2,s.x0*.43+s.yTop*1.1+13.3);for(let p of h){if(!p.set)continue;let b=p.hw>.45&&v()<.6?3:2,g=p.c-p.hw*.75,w=p.c+p.hw*.75;p.cuts=[];for(let x=1;x<b;x++)p.cuts.push(g+(w-g)*(x+(v()-.5)*.5)/b);p.pieces=[];for(let x=0;x<b;x++)p.pieces.push({drop:.02+v()*.12,tilt:v()*.1,side:(v()-.5)*.08,r:.7+v()*.8})}return{feats:h,XL:a,XR:n,H:l,setMask:u,tear:d,w:i,crumble:p=>{for(let b of h){if(!b.set||Math.abs(p-b.c)>b.hw*1.05)continue;let g=0;for(;g<b.cuts.length&&p>b.cuts[g];)g++;let w=b.pieces[g],x=0;for(let H of b.cuts)x=Math.max(x,1-Et(.015,.05,Math.abs(p-H)));let C=g?b.cuts[g-1]:b.c-b.hw,E=g<b.cuts.length?b.cuts[g]:b.c+b.hw;return{drop:w.drop,tilt:w.tilt,side:w.side*(p-(C+E)/2),r:w.r,crack:x}}return{drop:0,tilt:0,side:0,r:1,crack:0}}}}function Al(s,e,t,o=[]){let i=e.seed,a=e.courses[e.courses.length-1],n=mn(s,e),{feats:r,XL:l,XR:h,H:c,w:f}=n,u=Math.max(s.z1+Rs,s.z1+a.dz+.11),d=s.z0-Rs,m=()=>f>=1.5&&c()<.6?{d:.2+c()*.16,e:.32+c()*Math.min(.45,f*.15)}:null,v=o.some(A=>A.kind==="wall"&&A.side<0),M=o.some(A=>A.kind==="wall"&&A.side>0),p=m(),b=m(),g=v?null:p,w=M?null:b,x=A=>{let B=(Oe(A*1.7+i*3.1,3.7)-.5)*.05;for(let G of r){if(!G.set){B+=G.a*jt((A-G.c)/G.hw);continue}let Q=dn((A-G.c)/G.hw);B+=Q*(G.a+(Oe(A*6.3+i*2.3,1.9)-.5)*.16)}return g&&(B-=g.d*jt((A-l)/g.e)),w&&(B-=w.d*jt((h-A)/w.e)),Math.max(B,-.8)},C=(A,B,G)=>(Oe(A*1.9+i*1.3,G)-.5)*.04-(B?B.d*jt((u-A)/B.e):0),E=.18,H=[],F=(A,B,G,Q,oe,pe)=>H.push({bx:A,bz:B,nx:G,nz:Q,off:oe,edge:pe}),P=(A,B,G,Q)=>{let oe=Math.max(1,Math.round(Math.abs(B-A)/G));for(let pe=0;pe<oe;pe++)Q(A+(B-A)*pe/oe)},z=(A,B,G,Q,oe,pe,ae)=>{for(let be=0;be<3;be++){let S=be/3,D=G+(Q-G)*S;F(A+Math.cos(D)*E,B+Math.sin(D)*E,Math.cos(D),Math.sin(D),oe+(pe-oe)*S,ae)}},U=t?.24:.16,N=t?.3:.2;P(d+E,u-E,N,A=>F(l,A,-1,0,C(A,g,5.3),"L")),z(l+E,u-E,Math.PI,Math.PI/2,C(u-E,g,5.3),x(l+E),"C");{let A=B=>r.some(G=>G.set&&Math.abs(B-G.c)<G.hw+.12);for(let B=l+E;B<h-E-1e-4;)F(B,u,0,1,x(B),"F"),B+=A(B)?t?.1:.06:U}z(h-E,u-E,Math.PI/2,0,x(h-E),C(u-E,w,8.1),"C"),P(u-E,d+E,N,A=>F(h,A,1,0,C(A,w,8.1),"R")),z(h-E,d+E,0,-Math.PI/2,C(d+E,w,8.1),0,"B"),P(h-E,l+E,1,A=>F(A,d,0,-1,0,"B")),z(l+E,d+E,-Math.PI/2,-Math.PI,0,C(d+E,g,5.3),"B");let re=0;for(let A=0;A<H.length;A++){let B=H[A];B.x=B.bx+B.nx*B.off,B.z=B.bz+B.nz*B.off}for(let A=0;A<H.length;A++){let B=H[A],G=H[(A+H.length-1)%H.length],Q=H[(A+1)%H.length],oe=Q.x-G.x,pe=Q.z-G.z,ae=Math.hypot(oe,pe)||1;oe/=ae,pe/=ae;let de=pe,be=-oe;de*B.nx+be*B.nz<0&&(de=-de,be=-be),B.nx=de,B.nz=be,B.tx=oe,B.tz=pe,A&&(re+=Math.hypot(B.x-H[A-1].x,B.z-H[A-1].z)),B.S=re}let ne=[];for(let A=c()*.5;A<re;A+=.3+c()*1.3)c()<.6&&ne.push({c:A,hw:.13+c()*.3,a:.07+Math.pow(c(),1.3)*.26});for(let A of H){let B=A.edge==="B",G=Et(-.1,-.3,A.off),Q=0;if(!B)for(let oe of ne)Q=Math.max(Q,oe.a*jt((A.S-oe.c)/oe.hw));Q*=1-G,A.t=B?.22:.11+.1*Math.pow(Oe(A.S*1.15+i*1.7,7.7),1.4)+Math.max(0,A.off)*1.2+Q,(A.edge==="L"||A.edge==="R")&&(A.t=Math.max(A.t,.17)),A.t=Math.max(A.t,.13+.12*G),A.x+=A.nx*Q*.18,A.z+=A.nz*Q*.18,A.roll=Math.min(.4*A.t,.018+.075*Oe(A.S*2.7+i*.9,9.1)),A.jit=(Oe(A.S*5.3+i,2.6)-.5)*.035,A.k=B?0:Et(-.13,-.05,A.off)}return{pts:H,tc:a,XL:l,XR:h,ZF:u,ZB:d,cf:n}}var un=(s,e=.055,t=0)=>[[-.08,0],[-.03,e*.26],[t*.3,e],[.006+t,.45*s],[-.025+t*.5,.85*s],[-.09,s],[-.3,s+.02]];function pn(s,e=[]){let t=Ne.low,o=Sa(s),{pts:i,tc:a,ZF:n,cf:r}=Al(s,o,t,e),l=s.yTop,h=[],c=[],f=[],u=(k,y,T,_,R,j)=>(h.push(k,y,T),c.push(_,R,j),h.length/3-1),d=[],m=null,v=i.length;{let k=i.map(ce=>new He(ce.x-ce.nx*.08,ce.z-ce.nz*.08)),y=Ki.triangulateShape(k,[]),T=h.length/3;for(let ce of k)u(ce.x,l,ce.y,0,1,0);let[_,R,j]=y[0],O=k[R].x-k[_].x,Y=k[R].y-k[_].y,ee=k[j].x-k[_].x,ie=k[j].y-k[_].y,te=Y*ee-O*ie;for(let[ce,ue,se]of y)te>0?f.push(T+ce,T+ue,T+se):f.push(T+ce,T+se,T+ue)}let M=new Be;{let k=[],y=un(.2).length;for(let O of i)for(let[Y,ee]of un(O.t,O.roll,O.jit))k.push(O.x+O.nx*Y,l-ee,O.z+O.nz*Y);let T=[];for(let O=0;O<v;O++){let Y=(O+1)%v;for(let ee=0;ee+1<y;ee++){let ie=O*y+ee,te=Y*y+ee,ce=ie+1,ue=te+1;T.push(ie,te,ce,te,ue,ce)}}M.setAttribute("position",new Re(k,3)),M.setIndex(T),M.computeVertexNormals();let _=i.findIndex(O=>O.edge==="F"),R=M.attributes.normal;if(R.getX(_*y+3)*i[_].nx+R.getZ(_*y+3)*i[_].nz<0){for(let O=0;O<T.length;O+=3){let Y=T[O+1];T[O+1]=T[O+2],T[O+2]=Y}M.setIndex(T),M.computeVertexNormals()}for(let O=0;O<v;O++){let Y=i[O];if(Y.edge==="B")continue;let ee=(Oe(Y.S*3.1+o.seed*.7,4.1)-.5)*.9,ie=(Oe(Y.S*4.7+o.seed*1.3,6.3)-.5)*.7;for(let te=1;te<y-1;te++){let ce=O*y+te,ue=te===1||te===y-2?.5:1,se=R.getX(ce)+Y.tx*ie*ue,W=R.getY(ce)+ee*ue,X=R.getZ(ce)+Y.tz*ie*ue,he=Math.hypot(se,W,X)||1;R.setXYZ(ce,se/he,W/he,X/he)}}let j=h.length/3;for(let O=0;O<k.length/3;O++)u(k[O*3],k[O*3+1],k[O*3+2],R.getX(O),R.getY(O),R.getZ(O));m=[j,h.length/3,y];for(let O of T)f.push(j+O);M.dispose()}let p=o.seed,b=0,g=()=>Ve(p*3.77+b++*.917+.3,s.x0*.23+s.yTop*1.3+9.1),w=s.x0-a.dxL-.05,x=s.x1+a.dxR+.05,C=s.z1+a.dz+.08,E=k=>{if(k.x>w&&k.x<x&&k.z<C&&k.z>s.z0){let y=C-k.z,T=k.x-w,_=x-k.x;y<=T&&y<=_?k.z=C:T<_?k.x=w:k.x=x}return k},H=i.findIndex((k,y)=>y>0&&k.edge==="B"),F=i.slice(0,H),P=k=>{let y=0;for(;y+2<F.length&&F[y+1].S<k;)y++;let T=F[y],_=F[y+1],R=we.clamp((k-T.S)/Math.max(1e-4,_.S-T.S),0,1),j=(ce,ue)=>ce+(ue-ce)*R,O=j(T.t,_.t),Y=j(T.nx,_.nx),ee=j(T.nz,_.nz),ie=Math.hypot(Y,ee)||1,te=.025;return{x:j(T.x,_.x)+Y/ie*te,z:j(T.z,_.z)+ee/ie*te,y:l-O*.55,nx:Y/ie,nz:ee/ie,tx:j(T.tx,_.tx),tz:j(T.tz,_.tz),k:Math.min(T.k,_.k)*.5+j(T.k,_.k)*.5,edge:T.edge}},z=t?[0,.5,1]:[0,.33,.68,1],U=t?[1,.6,0]:[1,.8,.5,0],N=(k,y=1/0)=>{let T=k.map((se,W)=>{if(W===k.length-1&&se.length===1){let X=u(se[0].p.x,se[0].p.y,se[0].p.z,...se[0].n);return[X,X]}return se.map(X=>u(X.p.x,X.p.y,X.p.z,...X.n))}),_=[];for(let se=0;se+1<T.length;se++){let[W,X]=T[se],[he,ge]=T[se+1];_.push([W,he,X]),he!==ge&&_.push([X,he,ge])}let R=k[0][0].p,j=k[1][0].p,O=k[0][1].p,Y=[j.x-R.x,j.y-R.y,j.z-R.z],ee=[O.x-R.x,O.y-R.y,O.z-R.z],ie=[Y[1]*ee[2]-Y[2]*ee[1],Y[2]*ee[0]-Y[0]*ee[2],Y[0]*ee[1]-Y[1]*ee[0]],te=k[0][0].n,ce=ie[0]*te[0]+ie[1]*te[1]+ie[2]*te[2]<0;for(let[se,W,X]of _)ce?f.push(se,X,W):f.push(se,W,X);let ue=Math.min(_.length,y*2);for(let se=0;se<ue;se++){let[W,X,he]=_[se];ce?f.push(W,X,he):f.push(W,he,X)}},re=k=>{let y=Math.hypot(k[0],k[1],k[2])||1;return[k[0]/y,k[1]/y,k[2]/y]},ne=(k,y,T,_,R,j,O=1)=>{let Y=re([k.nx-k.tx*.55,-.05,k.nz-k.tz*.55]),ee=re([k.nx+k.tx*.55,-.05,k.nz+k.tz*.55]),ie=z.map((te,ce)=>{let ue=T*.5*U[ce],se=R*Math.sin(Math.PI*te)+j*te*te,W=_*Math.pow(te,1.5),X=k.x+k.tx*W+k.nx*se,he=k.y-y*te,ge=k.z+k.tz*W+k.nz*se;if(ce===z.length-1){let Me=Math.min(T*.14,.018);return[{p:E({x:X-k.tx*Me,y:he+Me,z:ge-k.tz*Me}),n:Y},{p:E({x:X+k.tx*Me,y:he+Me*.4,z:ge+k.tz*Me}),n:ee}]}return[{p:E({x:X-k.tx*ue,y:he,z:ge-k.tz*ue}),n:Y},{p:E({x:X+k.tx*ue,y:he,z:ge+k.tz*ue}),n:ee}]});N(ie,O)},A=F[F.length-1].S;for(let k=F[0].S+g()*.2;k<A;){if(P(k).k<.2){k+=.1;continue}let T=g();if(T<.32){k+=.2+g()*.75;continue}let _=T<.58?"stub":T<.94?"tuft":"string",R=_==="stub"?.2+g()*.3:_==="tuft"?.25+g()*.45:.18+g()*.22,j=_==="stub"?.05+g()*.08:_==="tuft"?.12+Math.pow(g(),1.4)*.52:.5+g()*.45,O=_==="string"?2+Math.floor(g()*2):Math.max(2,Math.round(R/(t?.16:.11))),Y=.2+g()*.6;for(let ee=0;ee<O;ee++){let ie=(ee+.5)/O,te=P(Math.min(A,k+ie*R+(g()-.5)*.04));if(te.k<.2)continue;let ce=1-.8*Math.abs(ie-Y)/Math.max(Y,1-Y),ue=j*(_==="string"?.7+.3*g():ce*(.4+.8*g()))*te.k;if(ue<.03)continue;let se=_==="string"?.035+g()*.03:R/O*(1.05+.6*g()),W=((ie-Y)*.4+(g()-.5)*.3)*ue;ne(te,ue,se,W,.02+.04*g(),(g()-.5)*.05,ue<.2?3:1)}k+=R*(.85+.4*g())}let B=s.yTop-s.yBottom,G=s.x1-s.x0<=4.5,Q=F.filter(k=>k.edge==="F"),oe=(k,y,T=1)=>{let _=P(k);if(_.k<.5&&T<=1||_.edge!=="F"||s.noVine?.(_.x,_.y-y,_.y))return;let R=Math.max(4,Math.min(t?8:16,Math.round(y*(t?2:4)))),j=g()*6.28,O=(.05+g()*.1)*(T>1?1.6:1),Y=(1.1+g()*1.2)/(T>1?1.4:1),ee=(g()-.5)*.25,ie=(.045+g()*.02)*T,te=Math.max(_.z,s.z1+.2),ce=[],ue=[];for(let se=0;se<=R;se++){let W=se/R,X=y*W,he=_.x+Math.sin(X*Y+j)*O*Math.min(1,X*2)+ee*X,ge=_.y+.04-X,Me=we.lerp(_.z,te,Et(0,.35,X)),ct=ie*(1-.7*W)*.5,yt=Math.cos(X*Y+j)*O*Y*Math.min(1,X*2)+ee,at=1/Math.hypot(1,yt),ft=yt*at;ce.push([{p:{x:he-at*ct,y:ge-ft*ct,z:Me},n:[-.4,0,.92]},{p:{x:he+at*ct,y:ge+ft*ct,z:Me},n:[.4,0,.92]}]),!t&&se>0&&se<R&&g()<(T>1?.45:.28)&&ue.push({x:he,y:ge,z:Me,side:g()<.5?-1:1,sz:.07+g()*.06})}ce[ce.length-1]=[ce[ce.length-1][0]],N(ce);for(let se of ue){let W=se.sz,X=W*.32,he=[0,0,1],ge={x:se.x+se.side*W*.8,y:se.y-W*.55,z:se.z+.03},Me={x:(se.x+ge.x)/2,y:(se.y+ge.y)/2,z:se.z+.035};N([[{p:{x:se.x,y:se.y+.004,z:se.z+.01},n:he},{p:{x:se.x,y:se.y-.004,z:se.z+.01},n:he}],[{p:{x:Me.x,y:Me.y+X,z:Me.z},n:re([0,.3,.95])},{p:{x:Me.x,y:Me.y-X,z:Me.z},n:re([0,-.3,.95])}],[{p:ge,n:he}]])}};if(Q.length>1){let k=Q[0].S,y=Q[Q.length-1].S,T=B>5&&G?1+(B>9&&g()<.5?1:0):0;for(let _=k+.4+g()*2;_<y-.3;){if(g()<.6){let R=.5+g()*1.4,j=1;T&&g()<.6?(R=Math.min(8,B*(.45+g()*.3)),T--,j=1.7):g()<.2&&(R=Math.min(3.5,1.6+g()*2.2)),oe(_,R,j)}_+=(G?1.2:2.2)+g()*(G?1.5:3.4)}for(;T>0;T--)oe(k+(y-k)*(.2+.6*g()),Math.min(8,B*(.45+g()*.25)),1.7);if(B<=1.01&&s.yBottom>1)for(let _ of[.1,.9])for(let R=0;R<3;R++)oe(k+(y-k)*(_+(g()-.5)*.1),.9+g()*1.1,R?1.2:1.8)}let pe=0,ae=()=>Ve(p*5.31+pe++*.773+.9,s.x0*.41+s.yTop*2.3+17.7),de=t?[0,.5,1]:[0,.35,.7,1],be=t?[1,.55,0]:[1,.75,.45,0],S=(k,y,T,_,R,j,O,Y,ee)=>{let ie=re([j*.8,.78,.62]);N(de.map((te,ce)=>{let ue=R*.5*be[ce],se=k+j*te*te,W=y+_*te,X=T+O*te*te;return ce===de.length-1?[{p:{x:se,y:W,z:X},n:ie}]:[{p:{x:se-Y*ue,y:W,z:X-ee*ue},n:ie},{p:{x:se+Y*ue,y:W,z:X+ee*ue},n:ie}]}),1)},D=(k,y,T,_,R,j=0)=>{let O=t?3:3+Math.floor(ae()*4);for(let Y=0;Y<O;Y++){let ee=ae()*Math.PI*2,ie=ae()*R,te=_*(.35+.65*ae()),ce=(ae()-.5)*1.2;S(k+Math.cos(ee)*ie,y-.02,T+Math.sin(ee)*ie*.7,te,.045+.04*ae(),((ae()-.5)*.6+j*.3)*te,(ae()-.3)*.3*te,Math.cos(ce),Math.sin(ce)*.5)}};{let k=h.length/3,y=0,T=()=>Ve(p*2.19+y++*.611+.7,s.x0*.53+s.yTop*1.9+23.1);for(let _=F[0].S+.15+T()*.9;_<A-.1;){let R=P(_);if(R.k>.6&&R.edge!=="B"&&T()<.62){let j=t?4:5+Math.floor(T()*5),O=.26+Math.pow(T(),1.2)*.3,Y=.1+T()*.18;for(let ee=0;ee<j;ee++){let ie=(T()-.5)*2*Y,te=.07+T()*.07,ce=R.x+R.tx*ie-R.nx*te,ue=R.z+R.tz*ie-R.nz*te,se=O*(.5+.5*T()),W=(.2+.4*T())*se,X=(T()-.5+ie*1.5)*.6*se;S(ce,l-.015,ue,se,.05+.04*T(),R.nx*W+R.tx*X,R.nz*W+R.tz*X,R.tx,R.tz)}}_+=.5+T()*1.5}d.push([k,h.length/3])}let K=(k,y,T,_,R)=>{let j=Math.max(3,Math.round((y-k)/(t?.1:.04))),O=[];for(let ce=k+ae()*.15;ce<y+.1;ce+=.14+ae()*.22)O.push({c:ce,w:.14+ae()*.16,a:R*(.3+.7*Math.pow(ae(),1.5))});let Y=ce=>{let ue=.03+.03*Oe(ce*9+p,2.2);for(let W of O)ue=Math.max(ue,W.a*jt((ce-W.c)/W.w));let se=Math.min(1,(ce-k)/.06,(y-ce)/.06);return ue*Math.max(0,se)},ee=[[-.14,.035],[-.04,.075],[0,.06],[1,.012]],ie=h.length/3,te=ee.length;for(let ce=0;ce<=j;ce++){let ue=k+(y-k)*ce/j,se=Y(ue);for(let[W,X]of ee){let he=W===1?T+se:T+W,ge=W===1?.2:W<-.1?-.3:.45,Me=re([0,ge,1]);u(ue,he,_+X,...Me)}}for(let ce=0;ce<j;ce++)for(let ue=0;ue+1<te;ue++){let se=ie+ce*te+ue,W=se+te,X=se+1,he=W+1;f.push(se,W,X,W,he,X)}J.push([ie,h.length/3])},J=[],fe=[];{let k=0,y=()=>Ve(p*6.11+k++*.533+.4,s.x0*.37+s.yTop*2.9+31.7),T=s.z1+a.dz,_=o.yTop,R=i.filter(ee=>ee.edge==="F"),j=ee=>{let ie=R[0];for(let te of R)Math.abs(te.x-ee)<Math.abs(ie.x-ee)&&(ie=te);return ie.z},O=(ee,ie)=>{let te=r.setMask(ee),ce=r.crumble(ee);return _-te*Math.max(.04,.1+ce.drop+ce.side)-te*ce.tilt*we.clamp((ie-(T-.7))/.7,0,1)},Y=(ee,ie,te,ce)=>{let ue=j(ee),se=h.length/3,W=[],X=ee,he=(y()-.5)*.12;W.push([X,l-.05,ue-.07]);for(let at of[.2,.55,.85]){let ft=we.lerp(ue+.02,T-.06,at);X+=he*.4+(y()-.5)*.03,W.push([X,O(X,ft)+.014,ft])}let ge=O(X,T);W.push([X+he*.3,ge-.03,T+.05]);let Me=t?2:Math.max(2,Math.round(ie/.12));for(let at=1;at<=Me;at++){let ft=at/Me;W.push([X+he*(.3+ft)+Math.sin(ft*5+ee*7)*.02,ge-.08-ie*ft,T+.09+.02*ft])}let ct=W.map((at,ft)=>{let us=te*.5*(1-.75*Math.pow(ft/(W.length-1),1.5)),ve=ft>=4?[0,.1,1]:re([0,.42,.9]);return[{p:{x:at[0]-us,y:at[1],z:at[2]},n:ve},{p:{x:at[0]+us,y:at[1],z:at[2]},n:ve}]}),yt=W[W.length-1];ct[ct.length-1]=[{p:{x:yt[0],y:yt[1]-.02,z:yt[2]},n:[0,.1,1]}],N(ct,2),(ce?fe:J).push([se,h.length/3])};for(let ee of r.feats){if(!ee.set)continue;let ie=1+Math.floor(y()*2.6);for(let te=0;te<ie;te++){let ce=ee.c+(y()-.5)*1.5*ee.hw;Y(ce,.1+Math.pow(y(),1.5)*(te===0?.6:.3),.035+y()*.04,!1)}y()<.5&&Y(ee.c+(y()-.5)*ee.hw,.3+y()*.6,.07+y()*.04,!0)}}for(let k of e)if(k.kind==="wall"){let y=k.side,T=k.xw,_=Math.min(.6,.2+.3*k.h);for(let Y=s.z0+.2+ae()*.2;Y<n-.05;Y+=.2+ae()*.28){let ee=Et(-.2,1.1,Y);D(T-y*(.05+ae()*.22),l,Y,_*(1-.6*ee)*(.6+.5*ae()),.12,y)}let R=Math.max(n-.08,s.z1+.16),j=T-y*.1,O=T+y*Math.min(.45,.2+.12*k.h);K(Math.min(j,O),Math.max(j,O),l,R,Math.min(.26,.1+.06*k.h))}else if(k.kind==="base"){for(let y=k.x0-.02+ae()*.12;y<k.x1+.02;y+=.16+ae()*.26)ae()<.35||D(y,l,k.z1+.1+ae()*.1,.08+ae()*.16,.07);for(let[y,T]of[[k.x0,-1],[k.x1,1]])for(let _=k.z0+.05+ae()*.1;_<k.z1+.12;_+=.18+ae()*.22)D(y+T*(.04+ae()*.12),l,_,(.14+.28*ae())*(1-.5*Et(-.3,.6,_)),.07,-T);for(let y=k.x0-.04+ae()*.3;y<k.x1-.1;){let T=.25+ae()*.45,_=Math.min(k.x1+.04,y+T);ae()<.7&&K(y,_,l+.1,k.z1+.17,.12+ae()*.1),y=_+.2+ae()*.5}}let le=new Be;le.setAttribute("position",new Re(h,3)),le.setAttribute("normal",new Re(c,3)),le.setIndex(f),gn(le,l);{let k=le.attributes.color,y=le.attributes.position,T=new q,_=Ze(L.grassMid),R=Ze(L.grassDeep),j=Ze(L.grassTip),O=Ze(6187572);if(m){let[Y,ee,ie]=m;for(let te=Y;te<ee;te++){let ce=(te-Y)%ie;if(ce<1||ce>4)continue;let ue=.62+.55*Et(.3,.75,Oe(y.getX(te)*1.9+y.getZ(te)*1.3+p,5.7));k.setXYZ(te,k.getX(te)*ue,k.getY(te)*ue,k.getZ(te)*ue)}}for(let[Y,ee]of d)for(let ie=Y;ie<ee;ie++){let te=we.clamp((y.getY(ie)-l+.02)/.4,0,1),ce=Oe(y.getX(ie)*3.1,y.getZ(ie)*2.3+1.7);T.copy(R).multiplyScalar(.8).lerp(ce>.55?O:_,Math.min(1,te*2.2)).lerp(j,Math.min(1,Math.max(0,te-.3)*1.6)*.8),k.setXYZ(ie,T.r,T.g,T.b)}}if(fe.length){let k=le.attributes.color,y=le.attributes.position;for(let[T,_]of fe)for(let R=T;R<_;R++){let j=.1+.06*Oe(y.getX(R)*6.1,y.getY(R)*5.3);k.setXYZ(R,j*1.1,j,j*.8)}}if(J.length){let k=le.attributes.color,y=le.attributes.position,T=Ze(L.grassMid),_=Ze(L.grassDeep),R=new q;for(let[j,O]of J)for(let Y=j;Y<O;Y++){let ee=y.getY(Y);R.copy(T).lerp(_,we.clamp(.55+(l-ee)*1.5,.45,.95)),R.multiplyScalar(.55+.4*Oe(y.getX(Y)*2.1+y.getZ(Y),ee*3.1+1.3)),k.setXYZ(Y,R.r,R.g,R.b)}}return le.setAttribute("topDist",new ye(new Float32Array(le.attributes.position.count),1)),le}function Cl(s){let e=Ne.low,t=s.seed??0,o=Sa(s),i=o.courses[o.courses.length-1],a=s.x0-i.dxL,n=s.x1+i.dxR,r=s.z0,l=s.z1+i.dz,h=s.yTop+.03,c=0,f=()=>Ve(t*8.31+c++*.719+.6,s.x0*.29+s.yTop*1.7+41.3),u=[];for(let D=0,K=1+(f()<.5?1:0);D<K;D++)u.push({s:f(),w:.035+f()*.05,d:.2+f()*.25});let d=[];for(let D=0,K=1+Math.floor(f()*2);D<K;D++)d.push({x:a+.2+f()*(n-a-.4),w:.12+f()*.18});let m=.32,v=[],M=[],p=[],b=a+m+.08,g=n-m-.08,w=Math.max(0,g-b),x=w*(.45+f()*.3),C=b+f()*(w-x),E=C+x,H=D=>w<.3?0:Et(0,.22,Math.min(D-C,E-D)),F=[],P=(D,K,J,fe,le,k,y)=>{let T=Math.hypot(J-D,fe-K),_=Math.max(2,Math.round(T/(e?.14:.07)));for(let R=0;R<_;R++){let j=R/_;F.push({x:D+(J-D)*j,z:K+(fe-K)*j,nx:le,nz:k,side:y})}};P(a+m,l,n-m,l,0,1,"F");for(let D=0;D<5;D++){let K=Math.PI/2-Math.PI/2*(D/5);F.push({x:n-m+Math.cos(K)*m,z:l-m+Math.sin(K)*m,nx:Math.cos(K),nz:Math.sin(K),side:"C"})}P(n,l-m,n,r+m,1,0,"R");for(let D=0;D<5;D++){let K=-(Math.PI/2)*(D/5);F.push({x:n-m+Math.cos(K)*m,z:r+m+Math.sin(K)*m,nx:Math.cos(K),nz:Math.sin(K),side:"C"})}P(n-m,r,a+m,r,0,-1,"B");for(let D=0;D<5;D++){let K=-Math.PI/2-Math.PI/2*(D/5);F.push({x:a+m+Math.cos(K)*m,z:r+m+Math.sin(K)*m,nx:Math.cos(K),nz:Math.sin(K),side:"C"})}P(a,r+m,a,l-m,-1,0,"L");for(let D=0;D<5;D++){let K=Math.PI-Math.PI/2*(D/5);F.push({x:a+m+Math.cos(K)*m,z:l-m+Math.sin(K)*m,nx:Math.cos(K),nz:Math.sin(K),side:"C"})}let z=F.length,U=2*(n-a+l-r),N=F.map((D,K)=>{let J=K/z,fe=Math.max(0,D.nz)**2,le=Math.max(0,-D.nz)**2,k=D.nx*D.nx,y=fe+le+k,T=Oe(J*U*3.2+t*1.7,1.3),_=((.07+.2*T)*fe+(.05+.1*T)*le+(.1+.22*T)*k)/y;_+=.05*(Oe(J*U*9+t,8.8)-.5);for(let j of u){let O=Math.abs((J-j.s+1.5)%1-.5);_+=j.d*jt(O/j.w)}let R=0;if(D.side==="F"){for(let j of d)R=Math.max(R,jt((D.x-j.x)/j.w));R=Math.max(R,H(D.x))}return _=Math.min(_,.3*Math.min(n-a,l-r),m-.02),_=we.lerp(_,-.015,R),{x:D.x-D.nx*_,z:D.z-D.nz*_,nx:D.nx,nz:D.nz,ov:R}}),re=0,ne=0;for(let D of N)re+=D.x,ne+=D.z;re/=z,ne/=z;let A=e?[1,.5]:[1,.68,.36];for(let D of A)for(let K of N){let J=re+(K.x-re)*D,fe=ne+(K.z-ne)*D;v.push(J,h+.03*(1-D*D),fe);let le=(Oe(J*5.3+t,fe*5.3)-.5)*1.7+K.nx*D*.6,k=(Oe(J*5.3+7.7,fe*5.3+t)-.5)*1.7+K.nz*D*.6,y=Math.hypot(le,1,k);M.push(le/y,1/y,k/y)}v.push(re,h+.03,ne),M.push(0,1,0);let B=A.length*z,G=0;for(let D=0;D<z;D++){let K=N[D],J=N[(D+1)%z];G+=K.x*J.z-J.x*K.z}let Q=(D,K,J)=>G<0?p.push(D,K,J):p.push(D,J,K);for(let D=0;D+1<A.length;D++)for(let K=0;K<z;K++){let J=(K+1)%z,fe=D*z+K,le=D*z+J,k=(D+1)*z+K,y=(D+1)*z+J;Q(fe,le,k),Q(le,y,k)}for(let D=0;D<z;D++)Q((A.length-1)*z+D,(A.length-1)*z+(D+1)%z,B);let oe=p.length,pe=v.length/3;for(let D of N){let K=.035+D.ov*(.06+.08*Oe(D.x*3.7+t,3.3));for(let[J,fe,le]of[[.025,.012,.75],[.04+D.ov*.03,K,.3]]){v.push(D.x+D.nx*J,h-fe,D.z+D.nz*J);let k=Math.hypot(D.nx,le,D.nz);M.push(D.nx/k,le/k,D.nz/k)}}let ae=2;for(let D=0;D<z;D++){let K=(D+1)%z,J=D,fe=K,le=pe+D*ae,k=pe+K*ae;p.push(J,le,fe,fe,le,k,le,le+1,k,k,le+1,k+1)}let de=new Be;de.setAttribute("position",new Re(v,3)),de.setAttribute("normal",new Re(M,3)),de.setIndex(p);{let D=de.index.array,K=de.attributes.position.array,J=oe,fe=_=>new I(K[D[_]*3],K[D[_]*3+1],K[D[_]*3+2]),le=fe(J),k=fe(J+1),y=fe(J+2),T=new I().subVectors(k,le).cross(new I().subVectors(y,le));if(T.x*N[0].nx+T.z*N[0].nz<0){let _=Array.from(D);for(let R=oe;R<_.length;R+=3){let j=_[R+1];_[R+1]=_[R+2],_[R+2]=j}de.setIndex(_)}}gn(de,h);let be=de.attributes.color;for(let D=pe;D<v.length/3;D++)be.setXYZ(D,be.getX(D)*.7,be.getY(D)*.7,be.getZ(D)*.7);let S=new Float32Array(de.attributes.position.count).fill(-1);for(let D=0;D<A.length;D++)for(let K=0;K<z;K++)S[D*z+K]=-(2-A[D]);return S[B]=-2,de.setAttribute("topDist",new ye(S,1)),de}function gn(s,e){let t=s.attributes.position,o=new Float32Array(t.count*3),i=Ze(L.grassTop),a=Ze(L.grassMid),n=Ze(L.grassDeep),r=Ze(L.grassTip),l=new q;for(let h=0;h<t.count;h++){let c=t.getY(h),f=t.getX(h),u=t.getZ(h),d=e-c;if(d<.06)l.copy(i).lerp(r,we.clamp((Oe(f*.6,u*.6)-.35)*.9,0,.45));else{let m=we.clamp(d/.55,0,1);l.copy(a).lerp(n,m),l.multiplyScalar(.62+.55*Oe(f*1.3+u*.9,c*.8+3.3))}o[h*3]=l.r,o[h*3+1]=l.g,o[h*3+2]=l.b}s.setAttribute("color",new ye(o,3))}function Ra(s){let e=Hl(Rl(s.ends&&s.cap===!1?{...s,yTop:s.yTop+.1}:s));e.clearGroups();let t={o:s,grass:null,collars:[],pads:[]},o=_l(t);if(s.cap!==!1)t.grass=pn(s,t.collars);else if(s.pad!==!1&&!s.ends){let i=Cl(s),a=(s.x0+s.x1)/2,n=null;for(let r of Ss)r!==t&&r.grass&&(!n||Math.abs((r.o.x0+r.o.x1)/2-a)<Math.abs((n.o.x0+n.o.x1)/2-a))&&(n=r);n?(n.pads.push(i),o.add(n)):t.grass=i}for(let i of o){let a=pn(i.o,i.collars);if(i.pads.length){let n=_e([a,...i.pads],!1);a.dispose(),a=n}i.grass.copy(a),a.dispose()}return{rock:e,grass:t.grass}}var Ss=[],Ta=!1;function _l(s){Ta||(Ta=!0,queueMicrotask(()=>{Ss.length=0,Ta=!1}));let e=new Set,t=(o,i)=>{let a=o.o,n=i.o;if(a.cap===!1||n.z1<a.z0||n.z0>a.z1)return!1;let r=n.yTop>a.yTop+.5&&n.yBottom<a.yTop-.01;if(r&&Math.abs(a.x1-n.x0)<.06)o.collars.push({kind:"wall",side:1,xw:a.x1,h:n.yTop-a.yTop});else if(r&&Math.abs(a.x0-n.x1)<.06)o.collars.push({kind:"wall",side:-1,xw:a.x0,h:n.yTop-a.yTop});else if(Math.abs(n.yBottom-a.yTop)<.06&&n.x0<a.x1-.1&&n.x1>a.x0+.1)o.collars.push({kind:"base",x0:Math.max(a.x0,n.x0),x1:Math.min(a.x1,n.x1),z0:n.z0,z1:n.z1});else return!1;return!0};for(let o of Ss)o.o.cap!==!1&&t(o,s)&&o.grass&&e.add(o),s.o.cap!==!1&&t(s,o);return Ss.push(s),e}function Hl(s){return s.attributes.uv&&s.deleteAttribute("uv"),s}var zl=`
uniform float uTime;
vec3 windOffset(vec3 wpos, float h, float strength) {
  float gust = smoothstep(0.55, 1.0, sin(uTime * 0.7 - wpos.x * 0.18 + wpos.z * 0.05) * 0.5 + 0.5);
  float w = sin(uTime * 1.9 + wpos.x * 0.8 + wpos.z * 0.35) * 0.55 + sin(uTime * 3.7 + wpos.x * 1.9) * 0.2;
  float amt = (w + gust * 1.3) * strength * h * h;
  return vec3(amt, -abs(amt) * 0.35, amt * 0.35);
}`;function bn({color:s=16777215,wind:e=.25,vertexColors:t=!0,rim:o=.5,side:i=$e}={}){let a=new wo({color:s,gradientMap:No(),vertexColors:t,side:i});return a.onBeforeCompile=n=>{n.uniforms.uTime=Ce.uTime,n.uniforms.uWind={value:e},n.uniforms.uSunDirView=Ce.uSunDirView,n.uniforms.uRim={value:o},n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
${zl}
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
gl_Position = projectionMatrix * mvPosition;`),!Ne.low&&(n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
uniform vec3 uSunDirView; uniform float uRim;`).replace("#include <opaque_fragment>",`
{ vec3 nV = normalize(normal); vec3 vV = normalize(vViewPosition);
  float fres = 1.0 - clamp(abs(dot(nV, vV)), 0.0, 1.0);
  outgoingLight += diffuseColor.rgb * pow(fres, 3.0) * uRim * 0.6; }
#include <opaque_fragment>`))},a.customProgramCacheKey=()=>Ne.low?"windtoon-v2-lite":"windtoon-v2",a}function Pl(s=.5,e=.09,t=.12){let o=new Ye(e,s,1,3);o.translate(0,s/2,0);let i=o.attributes.position;for(let a=0;a<i.count;a++){let r=i.getY(a)/s;i.setX(a,i.getX(a)*(1-r*.92)),i.setZ(a,i.getZ(a)+r*r*t)}return o.computeVertexNormals(),o}function Dl(s=0){let e=[];for(let f=0;f<10;f++){let u=f/10*Math.PI*2+s,d=.24+(f*37+Math.round(s*11))%10/10*.26,m=Pl(d,.15,.12+f%3*.06);m.rotateZ(Math.cos(u)*.45),m.rotateX(Math.sin(u)*.35),m.rotateY(u),e.push(m)}let o=_e(e.map(f=>f.toNonIndexed()),!1),i=o.attributes.position,a=new Float32Array(i.count*3),n=new q(L.grassDeep),r=new q(L.grassMid),l=new q(L.grassTip),h=new q;for(let f=0;f<i.count;f++){let u=we.clamp(i.getY(f)/.55,0,1);u<.5?h.copy(n).lerp(r,u*2):h.copy(r).lerp(l,(u-.5)*2),a[f*3]=h.r,a[f*3+1]=h.g,a[f*3+2]=h.b}o.setAttribute("color",new ye(a,3)),o.deleteAttribute("uv"),o.computeVertexNormals();let c=o.attributes.normal;for(let f=0;f<c.count;f++)c.setY(f,c.getY(f)*.3+.9);return c.needsUpdate=!0,o}var Fl=null;function vn(s){let e=Fl??=Dl(.3);e.userData.persistent=!0;let t=bn({wind:.35,rim:.4}),o=new et(e,t,s.length),i=new qe,a=new Qe,n=new I,r=new ut;return s.forEach((l,h)=>{r.set(0,h*2.399%(Math.PI*2),0),a.setFromEuler(r);let c=l.s??1;n.set(c,c*(.85+h*7%5*.08),c),i.compose(new I(l.x,l.y,l.z),a,n),o.setMatrixAt(h,i)}),o.instanceMatrix.needsUpdate=!0,o.castShadow=!1,o.receiveShadow=!0,o}function Ll(){let s=[];for(let c=0;c<5;c++){let f=new Te(.09,10,6);f.scale(1,.32,.62),f.translate(.1,0,0),f.rotateY(c/5*Math.PI*2),s.push(f)}let e=new Te(.06,10,6);e.scale(1,.6,1),e.translate(0,.025,0);let t=new Fe(.014,.018,.5,5);t.translate(0,-.25,0);let o=new Te(.06,8,5);o.scale(1.6,.25,.7),o.translate(.08,-.32,0),o.rotateY(.6);let i=[...s,e,t,o].map(c=>{let f=c.index?c.toNonIndexed():c;return f.deleteAttribute("uv"),f}),a=[],n=new q(1,1,1),r=new q(L.flowerYellow),l=new q(L.grassDeep);i.forEach((c,f)=>{let u=f<5?n:f===5?r:l,d=new Float32Array(c.attributes.position.count*3);for(let m=0;m<d.length;m+=3)d[m]=u.r,d[m+1]=u.g,d[m+2]=u.b;c.setAttribute("color",new ye(d,3))});let h=_e(i,!1);return h.translate(0,.5,0),h}var Gl=null;function xn(s,e=[L.flowerMagenta,L.flowerWhite,L.flowerYellow,L.flowerViolet,L.flowerOrange]){let t=Gl??=Ll();t.userData.persistent=!0;let o=bn({wind:.5,rim:.6,side:bo}),i=new et(t,o,s.length),a=new qe,n=new Qe,r=new ut,l=new I,h=new q;return s.forEach((c,f)=>{r.set((f*13%7-3)*.05,f*1.7,(f*5%7-3)*.06),n.setFromEuler(r);let u=(c.s??1)*(.85+f*3%5*.08);l.set(u,u*(.8+f*11%7*.07),u),a.compose(new I(c.x,c.y,c.z),n,l),i.setMatrixAt(f,a),h.setHex(c.color??e[f%e.length]),i.setColorAt(f,h)}),o.onBeforeCompile=(c=>f=>{c(f),f.vertexShader=f.vertexShader.replace("#include <color_vertex>",`
vColor = vec4( 1.0 );
#ifdef USE_COLOR
  vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
  float isPetal = step(0.95, min(color.r, min(color.g, color.b)));
  vColor.rgb = mix(vColor.rgb, vColor.rgb * instanceColor.rgb, isPetal);
#endif`)})(o.onBeforeCompile),o.customProgramCacheKey=()=>Ne.low?"flower-v2-lite":"flower-v2",i.instanceMatrix.needsUpdate=!0,i.instanceColor.needsUpdate=!0,i.castShadow=!0,i.receiveShadow=!0,i}function wn({count:s=70,area:e={x0:-16,x1:16,y0:0,y1:8,z0:-4,z1:5}}={}){let t=new Float32Array(s*3),o=new Float32Array(s);for(let r=0;r<s;r++)t[r*3]=e.x0+Math.random()*(e.x1-e.x0),t[r*3+1]=e.y0+Math.random()*(e.y1-e.y0),t[r*3+2]=e.z0+Math.random()*(e.z1-e.z0),o[r]=Math.random()*100;let i=new Be;i.setAttribute("position",new ye(t,3)),i.setAttribute("seed",new ye(o,1));let a=new Ae({uniforms:{uTime:Ce.uTime,uColor:{value:new q(16774832)},uPx:{value:1}},vertexShader:`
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
        gl_FragColor = vec4(uColor * (1.2 + cross), (a + cross*0.5) * vA); }`,transparent:!0,depthWrite:!1,blending:vt}),n=new bs(i,a);return n.frustumCulled=!1,{points:n,setPixelRatio:r=>{a.uniforms.uPx.value=r}}}var jl=`
uniform float uTime;
vec3 windOffset(vec3 wpos, float h, float strength) {
  float gust = smoothstep(0.55, 1.0, sin(uTime * 0.6 - wpos.x * 0.16 + wpos.z * 0.05) * 0.5 + 0.5);
  float w = sin(uTime * 1.6 + wpos.x * 0.7 + wpos.z * 0.35) * 0.5 + sin(uTime * 3.3 + wpos.x * 1.7 + wpos.y) * 0.2;
  float amt = (w + gust * 1.1) * strength * h * h;
  return vec3(amt, -abs(amt) * 0.3, amt * 0.4);
}`;function Aa({wind:s=.2,rim:e=.5,translucency:t=.35,tint:o=!0,side:i=$e}={}){let a=new wo({color:16777215,gradientMap:No(),vertexColors:!0,side:i});return a.onBeforeCompile=n=>{n.uniforms.uTime=Ce.uTime,n.uniforms.uWind={value:s},n.uniforms.uSunDirView=Ce.uSunDirView,n.uniforms.uRim={value:e},n.uniforms.uTrans={value:t},n.uniforms.uTransCol={value:new q(L.grassTip)},n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
${jl}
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
gl_Position = projectionMatrix * mvPosition;`),!Ne.low&&(n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
uniform vec3 uSunDirView; uniform float uRim; uniform float uTrans; uniform vec3 uTransCol;`).replace("#include <opaque_fragment>",`
{ vec3 nV = normalize(normal); vec3 vV = normalize(vViewPosition);
  float fres = 1.0 - clamp(abs(dot(nV, vV)), 0.0, 1.0);
  outgoingLight += diffuseColor.rgb * pow(fres, 3.0) * uRim * 0.6;
  // back-lit leaves glow golden-green when the sun is behind them (subsurface fake)
  float back = clamp(dot(-vV, uSunDirView), 0.0, 1.0);
  float thru = clamp(-dot(nV, uSunDirView) , 0.0, 1.0);
  outgoingLight += uTransCol * diffuseColor.rgb * (back * 0.6 + thru * 0.4) * uTrans; }
#include <opaque_fragment>`))},a.customProgramCacheKey=()=>Ne.low?"foliage-v2-lite":"foliage-v2",a}function Mn(s,e,t){let o=s.attributes.position,i=new Float32Array(o.count*3),a=e.map(r=>new q(r)),n=new q;for(let r=0;r<o.count;r++){let l=we.clamp(o.getY(r)/t,0,.999)*(a.length-1),h=Math.floor(l);n.copy(a[h]).lerp(a[h+1],l-h),i[r*3]=n.r,i[r*3+1]=n.g,i[r*3+2]=n.b}s.setAttribute("color",new ye(i,3))}function Mo(s){let e=s.index?s.toNonIndexed():s;for(let t of Object.keys(e.attributes))t!=="position"&&t!=="normal"&&e.deleteAttribute(t);return e}function Wl(s=1,e=9){let t=[],o=[];for(let a=0;a<=e;a++){let n=a/e;o.push(new I(n*s,Math.sin(n*Math.PI*.85)*s*.42-n*n*s*.12,0))}for(let a=1;a<e;a++){let n=o[a],l=o[a+1].clone().sub(n).normalize(),c=.2*(1-a/e*.75)*s;for(let f of[-1,1]){let u=new Be,d=new I(0,0,f),m=n.clone().addScaledVector(d,c).addScaledVector(l,c*.45).add(new I(0,-c*.25,0)),v=n.clone().addScaledVector(l,-c*.18),M=n.clone().addScaledVector(l,c*.3),p=n.clone().addScaledVector(d,c*.5).addScaledVector(l,c*.1).add(new I(0,c*.06,0)),b=[v,p,m,v,m,M,M,m,p];u.setAttribute("position",new Re(b.flatMap(g=>[g.x,g.y,g.z]),3)),u.computeVertexNormals(),t.push(u)}}let i=new xo(o);return t.push(Mo(new Oo(i,e,.018*s,4,!1))),_e(t.map(Mo),!1)}function Bl(s=9,e=.95){let t=[];for(let a=0;a<s;a++){let n=Wl(e*(.8+a*37%10/45),9);n.rotateZ(.25+a*13%5*.06),n.rotateY(a/s*Math.PI*2+a%2*.2),t.push(n)}let o=_e(t,!1);Mn(o,[L.leafDark,L.grassMid,L.grassTop,L.grassTip],.55);let i=o.attributes.normal;for(let a=0;a<i.count;a++)i.setY(a,i.getY(a)*.4+.8);return o}function Ca(s=5,e=1){let t=[];for(let i=0;i<s;i++){let a=e*(.75+i*7%5*.08),n=a*.55,r=8,l=[],h=[];for(let d=0;d<=r;d++){let m=d/r,v=Math.sin(Math.pow(m,.8)*Math.PI)*n*(m<.15?.7:1),M=Math.sin(m*Math.PI*.7)*a*.28-m*m*a*.2,p=m*a;for(let b of[-1,0,1])l.push(p,M+(b===0?.03*a:-.05*a*Math.abs(b)),b*v*.5)}for(let d=0;d<r;d++)for(let m=0;m<2;m++){let v=d*3+m,M=v+1,p=v+3,b=v+4;h.push(v,p,M,M,p,b)}let c=new Be;c.setAttribute("position",new Re(l,3)),c.setIndex(h),c.computeVertexNormals();let f=new Fe(.018*e,.03*e,.55*e,5);f.translate(0,.27*e,0),f.rotateZ(-.35),c.translate(0,0,0),c.rotateZ(.5+i*3%4*.1),c.translate(.16*e,.5*e,0);let u=_e([Mo(c),Mo(f)],!1);u.rotateY(i/s*Math.PI*2+i*.4),t.push(u)}let o=_e(t,!1);return Mn(o,[L.leafDark,L.leafTeal,L.grassMid,L.grassTop],1.2*e),o}function Tn(s,e,{yawJitter:t=!0,tintVar:o=.12}={}){let i=new qe,a=new Qe,n=new ut,r=new I,l=new q;e.forEach((h,c)=>{n.set((c*13%7-3)*.03,t?c*2.399:h.ry||0,(c*5%7-3)*.04),a.setFromEuler(n);let f=h.s??1;r.set(f,f*(.9+c*11%5*.05),f),i.compose(new I(h.x,h.y,h.z),a,r),s.setMatrixAt(c,i);let u=1-o/2+c*29%11/10*o;l.setRGB(u,u*(1+(c%3-1)*.03),u),h.dark&&l.multiplyScalar(h.dark),s.setColorAt(c,l)}),s.instanceMatrix.needsUpdate=!0,s.instanceColor&&(s.instanceColor.needsUpdate=!0)}var yn=null,En=null;function kn(s,e={}){(yn??=Bl()).userData.persistent=!0;let t=new et(yn,Aa({wind:.28,translucency:.4}),s.length);return Tn(t,s,e),t.castShadow=!0,t.receiveShadow=!0,t}function Sn(s,e={}){(En??=Ca(5,1)).userData.persistent=!0;let t=new et(En,Aa({wind:.16,translucency:.5,rim:.55}),s.length);return Tn(t,s,e),t.castShadow=!0,t.receiveShadow=!0,t}function Rn(s){let e=[],t=new Te(.07,6,4);t.scale(1.4,.25,.8),s.forEach((u,d)=>{let m=u.len??2,v=[],M=8;for(let g=0;g<=M;g++){let w=g/M;v.push(new I(u.x+Math.sin(w*3+d)*.12,u.y-w*m,u.z+Math.cos(w*2+d)*.06))}let p=new xo(v),b=Mo(new Oo(p,10,.03,4,!1));e.push(b);for(let g=1;g<9;g++){let w=g/9,x=p.getPoint(w),C=t.clone();C.rotateZ((g%2?1:-1)*.6),C.rotateY(g*1.3+d),C.translate(x.x+(g%2?.07:-.07),x.y,x.z+.03),e.push(Mo(C))}});let o=_e(e,!1),i=o.attributes.position,a=new Float32Array(i.count*3),n=new q(L.leafDark),r=new q(L.grassTop),l=new q;for(let u=0;u<i.count;u++){let d=u*7%13/13;l.copy(n).lerp(r,.35+d*.5),a[u*3]=l.r,a[u*3+1]=l.g,a[u*3+2]=l.b}o.setAttribute("color",new ye(a,3));let h=Aa({wind:0,translucency:.3}),c=h.onBeforeCompile;h.onBeforeCompile=u=>{c(u),u.vertexShader=u.vertexShader.replace("mvPosition = modelViewMatrix * mvPosition;",`
  mvPosition.x += sin(uTime * 1.3 + mvPosition.x * 0.8) * 0.06 * clamp(-mvPosition.y * 0.0 + 1.0, 0.0, 1.0);
  mvPosition = modelViewMatrix * mvPosition;`)},h.customProgramCacheKey=()=>Ne.low?"vines-v2-lite":"vines-v2";let f=new Ee(o,h);return f.castShadow=!0,f}function An(s=6,e={x0:-10,x1:10,y0:1,y1:5,z0:-2,z1:3}){let t=new Ye(.22,.18);t.translate(.11,0,0);let o=new Ae({uniforms:{uA:{value:new q(2078975)},uB:{value:new q(666250)}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`uniform vec3 uA; uniform vec3 uB; varying vec2 vUv;
      void main(){ vec2 p = vUv - vec2(0.0, 0.5); float r = length(p * vec2(1.0, 1.3));
        if (r > 0.62) discard; vec3 c = mix(uA, uB, smoothstep(0.25, 0.6, r)); c = mix(c, vec3(0.05), smoothstep(0.52, 0.6, r));
        gl_FragColor = vec4(c, 1.0);
        #include <colorspace_fragment>
      }`,side:$e}),i=[],a=new Pe;for(let r=0;r<s;r++){let l=new Pe,h=new Ee(t,o),c=new Ee(t,o);c.scale.x=-1,l.add(h,c),a.add(l),i.push({b:l,l:h,r:c,ph:r*1.7,cx:we.lerp(e.x0,e.x1,(r+.5)/s),cy:we.lerp(e.y0,e.y1,r*37%10/10),cz:we.lerp(e.z0,e.z1,r*53%10/10)})}function n(r){for(let l of i){let h=r*.5+l.ph;l.b.position.set(l.cx+Math.sin(h)*1.6,l.cy+Math.sin(h*2.3)*.5,l.cz+Math.cos(h*.9)*.8),l.b.rotation.y=Math.atan2(Math.cos(h)*1.6,-Math.sin(h*.9)*.8);let c=Math.sin(r*16+l.ph*3)*1.1;l.l.rotation.y=c,l.r.rotation.y=-c,l.b.rotation.x=-.4}}return{group:a,update:n}}var _a="/assets/game/";function Cn(s){_a=s.endsWith("/")?s:`${s}/`}function Ha(){return _a}function _n(s){return`${_a}models/${s}.glb`}var Hn=(function(){var s="b9H79Tebbbe8Fv9Gbb9Gvuuuuueu9Giuuub9Geueu9Giuuueuixkbeeeddddillviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbeY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVbdE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbiL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtblK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WboY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbrl79IV9Rbwq:VZkdbk:XYi5ud9:du8Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaicefhxcj;abad9Uc;WFbGcjdadca0EhmaialfgPar9Rgoadfhsavaoadz:jjjjbgzceVhHcbhOdndninaeaO9nmeaPax9RaD6mdamaeaO9RaOamfgoae6EgAcsfglc9WGhCabaOad2fhXaAcethQaxaDfhiaOaeaoaeao6E9RhLalcl4cifcd4hKazcj;cbfaAfhYcbh8AazcjdfhEaHh3incbh5dnawTmbaxa8Acd4fRbbh5kcbh8Eazcj;cbfhqinaih8Fdndndndna5a8Ecet4ciGgoc9:fPdebdkaPa8F9RaA6mrazcj;cbfa8EaA2fa8FaAz:jjjjb8Aa8FaAfhixdkazcj;cbfa8EaA2fcbaAz:kjjjb8Aa8FhixekaPa8F9RaK6mva8FaKfhidnaCTmbaPai9RcK6mbaocdtc:q:G:cjbfcj:G:cjbawEhaczhrcbhlinargoc9Wfghaqfhrdndndndndndnaaa8Fahco4fRbbalcoG4ciGcdtfydbPDbedvivvvlvkar9cb83bwar9cb83bbxlkarcbaiRbdai8Xbb9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbaqaofgrcGfcbaicdfa8J9c8N1:NfghRbbag9cjjjjjw:dg8J9qE86bbarcVfcbaha8J9c8M1:NfghRbbag9cjjjjjl:dg8J9qE86bbarc7fcbaha8J9c8L1:NfghRbbag9cjjjjjd:dg8J9qE86bbarctfcbaha8J9c8K1:NfghRbbag9cjjjjje:dg8J9qE86bbarc91fcbaha8J9c8J1:NfghRbbag9cjjjj;ab:dg8J9qE86bbarc4fcbaha8J9cg1:NfghRbbag9cjjjja:dg8J9qE86bbarc93fcbaha8J9ch1:NfghRbbag9cjjjjz:dgg9qE86bbarc94fcbahag9ca1:NfghRbbai8Xbe9c:c:qj:bw9:9c:q;c1:I1e:d9c:b:c:e1z9:gg9cjjjjjz:dg8J9qE86bbarc95fcbaha8J9c8N1:NfgiRbbag9cjjjjjw:dg8J9qE86bbarc96fcbaia8J9c8M1:NfgiRbbag9cjjjjjl:dg8J9qE86bbarc97fcbaia8J9c8L1:NfgiRbbag9cjjjjjd:dg8J9qE86bbarc98fcbaia8J9c8K1:NfgiRbbag9cjjjjje:dg8J9qE86bbarc99fcbaia8J9c8J1:NfgiRbbag9cjjjj;ab:dg8J9qE86bbarc9:fcbaia8J9cg1:NfgiRbbag9cjjjja:dg8J9qE86bbarcufcbaia8J9ch1:NfgiRbbag9cjjjjz:dgg9qE86bbaiag9ca1:NfhixikaraiRblaiRbbghco4g8Ka8KciSg8KE86bbaqaofgrcGfaiclfa8Kfg8KRbbahcl4ciGg8La8LciSg8LE86bbarcVfa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc7fa8Ka8Lfg8KRbbahciGghahciSghE86bbarctfa8Kahfg8KRbbaiRbeghco4g8La8LciSg8LE86bbarc91fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc4fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc93fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc94fa8Kahfg8KRbbaiRbdghco4g8La8LciSg8LE86bbarc95fa8Ka8Lfg8KRbbahcl4ciGg8La8LciSg8LE86bbarc96fa8Ka8Lfg8KRbbahcd4ciGg8La8LciSg8LE86bbarc97fa8Ka8Lfg8KRbbahciGghahciSghE86bbarc98fa8KahfghRbbaiRbigico4g8Ka8KciSg8KE86bbarc99faha8KfghRbbaicl4ciGg8Ka8KciSg8KE86bbarc9:faha8KfghRbbaicd4ciGg8Ka8KciSg8KE86bbarcufaha8KfgrRbbaiciGgiaiciSgiE86bbaraifhixdkaraiRbwaiRbbghcl4g8Ka8KcsSg8KE86bbaqaofgrcGfaicwfa8Kfg8KRbbahcsGghahcsSghE86bbarcVfa8KahfghRbbaiRbeg8Kcl4g8La8LcsSg8LE86bbarc7faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarctfaha8KfghRbbaiRbdg8Kcl4g8La8LcsSg8LE86bbarc91faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc4faha8KfghRbbaiRbig8Kcl4g8La8LcsSg8LE86bbarc93faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc94faha8KfghRbbaiRblg8Kcl4g8La8LcsSg8LE86bbarc95faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc96faha8KfghRbbaiRbvg8Kcl4g8La8LcsSg8LE86bbarc97faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc98faha8KfghRbbaiRbog8Kcl4g8La8LcsSg8LE86bbarc99faha8LfghRbba8KcsGg8Ka8KcsSg8KE86bbarc9:faha8KfghRbbaiRbrgicl4g8Ka8KcsSg8KE86bbarcufaha8KfgrRbbaicsGgiaicsSgiE86bbaraifhixekarai8Pbw83bwarai8Pbb83bbaiczfhikdnaoaC9pmbalcdfhlaoczfhraPai9RcL0mekkaoaC6moaimexokaCmva8FTmvkaqaAfhqa8Ecefg8Ecl9hmbkdndndndnawTmbasa8Acd4fRbbgociGPlbedrbkaATmdaza8Afh8Fazcj;cbfhhcbh8EaEhaina8FRbbhraahocbhlinaoahalfRbbgqce4cbaqceG9R7arfgr86bbaoadfhoaAalcefgl9hmbkaacefhaa8Fcefh8FahaAfhha8Ecefg8Ecl9hmbxikkaATmeaza8Afhaazcj;cbfhhcbhoceh8EaYh8FinaEaofhlaa8Vbbhrcbhoinala8FaofRbbcwtahaofRbbgqVc;:FiGce4cbaqceG9R7arfgr87bbaladfhlaLaocefgofmbka8FaQfh8FcdhoaacdfhaahaQfhha8EceGhlcbh8EalmbxdkkaATmbaocl4h8Eaza8AfRbbhqcwhoa3hlinalRbbaotaqVhqalcefhlaocwfgoca9hmbkcbhhaEh8FaYhainazcj;cbfahfRbbhrcwhoaahlinalRbbaotarVhralaAfhlaocwfgoca9hmbkara8E94aq7hqcbhoa8Fhlinalaqao486bbalcefhlaocwfgoca9hmbka8Fadfh8FaacefhaahcefghaA9hmbkkaEclfhEa3clfh3a8Aclfg8Aad6mbkaXazcjdfaAad2z:jjjjb8AazazcjdfaAcufad2fadz:jjjjb8AaAaOfhOaihxaimbkc9:hoxdkcbc99aPax9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaok:ysezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecjez:kjjjb8Aav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk:Lvoeue99dud99eud99dndnadcl9hmbaeTmeindndnabcdfgd8Sbb:Yab8Sbbgi:Ygl:l:tabcefgv8Sbbgo:Ygr:l:tgwJbb;:9cawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai86bbdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad86bbdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad86bbabclfhbaecufgembxdkkaeTmbindndnabclfgd8Ueb:Yab8Uebgi:Ygl:l:tabcdfgv8Uebgo:Ygr:l:tgwJb;:FSawawNJbbbbawawJbbbb9GgDEgq:mgkaqaicb9iEalMgwawNakaqaocb9iEarMgqaqNMM:r:vglNJbbbZJbbb:;aDEMgr:lJbbb9p9DTmbar:Ohixekcjjjj94hikadai87ebdndnaqalNJbbbZJbbb:;aqJbbbb9GEMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkavad87ebdndnawalNJbbbZJbbb:;awJbbbb9GEMgw:lJbbb9p9DTmbaw:Ohdxekcjjjj94hdkabad87ebabcwfhbaecufgembkkk:4ioiue99dud99dud99dnaeTmbcbhiabhlindndnal8Uebgv:YgoJ:ji:1Salcof8UebgrciVgw:Y:vgDNJbbbZJbbb:;avcu9kEMgq:lJbbb9p9DTmbaq:Ohkxekcjjjj94hkkalclf8Uebhvalcdf8UebhxalarcefciGcetfak87ebdndnax:YgqaDNJbbbZJbbb:;axcu9kEMgm:lJbbb9p9DTmbam:Ohxxekcjjjj94hxkabaiarciGgkfcd7cetfax87ebdndnav:YgmaDNJbbbZJbbb:;avcu9kEMgP:lJbbb9p9DTmbaP:Ohvxekcjjjj94hvkalarcufciGcetfav87ebdndnawaw2:ZgPaPMaoaoN:taqaqN:tamamN:tgoJbbbbaoJbbbb9GE:raDNJbbbZMgD:lJbbb9p9DTmbaD:Ohrxekcjjjj94hrkalakcetfar87ebalcwfhlaiclfhiaecufgembkkk9mbdnadcd4ae2gdTmbinababydbgecwtcw91:Yaece91cjjj98Gcjjj;8if::NUdbabclfhbadcufgdmbkkk:Tvirud99eudndnadcl9hmbaeTmeindndnabRbbgiabcefgl8Sbbgvabcdfgo8Sbbgrf9R:YJbbuJabcifgwRbbgdce4adVgDcd4aDVgDcl4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax86bbdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao86bbdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai86bbdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad86bbabclfhbaecufgembxdkkaeTmbindndnab8Vebgiabcdfgl8Uebgvabclfgo8Uebgrf9R:YJbFu9habcofgw8Vebgdce4adVgDcd4aDVgDcl4aDVgDcw4aDVgD:Z:vgqNJbbbZMgk:lJbbb9p9DTmbak:Ohxxekcjjjj94hxkaoax87ebdndnaraif:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohoxekcjjjj94hokalao87ebdndnavaifar9R:YaqNJbbbZMgk:lJbbb9p9DTmbak:Ohixekcjjjj94hikabai87ebdndnaDadcetGadceGV:ZaqNJbbbZMgq:lJbbb9p9DTmbaq:Ohdxekcjjjj94hdkawad87ebabcwfhbaecufgembkkk9teiucbcbyd:K:G:cjbgeabcifc98GfgbBd:K:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaik;LeeeudndnaeabVciGTmbabhixekdndnadcz9pmbabhixekabhiinaiaeydbBdbaiclfaeclfydbBdbaicwfaecwfydbBdbaicxfaecxfydbBdbaeczfheaiczfhiadc9Wfgdcs0mbkkadcl6mbinaiaeydbBdbaeclfheaiclfhiadc98fgdci0mbkkdnadTmbinaiaeRbb86bbaicefhiaecefheadcufgdmbkkabk;aeedudndnabciGTmbabhixekaecFeGc:b:c:ew2hldndnadcz9pmbabhixekabhiinaialBdbaicxfalBdbaicwfalBdbaiclfalBdbaiczfhiadc9Wfgdcs0mbkkadcl6mbinaialBdbaiclfhiadc98fgdci0mbkkdnadTmbinaiae86bbaicefhiadcufgdmbkkabkk83dbcj:Gdk8Kbbbbdbbblbbbwbbbbbbbebbbdbbblbbbwbbbbc:K:Gdkl8W:qbb",e="b9H79TebbbeKl9Gbb9Gvuuuuueu9Giuuub9Geueuixkbbebeeddddilve9Weeeviebeoweuecj:Gdkr;Neqo9TW9T9VV95dbH9F9F939H79T9F9J9H229F9Jt9VV7bb8A9TW79O9V9Wt9F9KW9J9V9KW9wWVtW949c919M9MWVbdY9TW79O9V9Wt9F9KW9J9V9KW69U9KW949c919M9MWVblE9TW79O9V9Wt9F9KW9J9V9KW69U9KW949tWG91W9U9JWbvL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9p9JtboK9TW79O9V9Wt9F9KW9J9V9KWS9P2tWV9r919HtbrL9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVT949WbwY9TW79O9V9Wt9F9KW9J9V9KWS9P2tWVJ9V29VVbDl79IV9Rbqq:W9Dklbzik94evu8Jjjjjbcz9Rhbcbheincbhdcbhiinabcwfadfaicjuaead4ceGglE86bbaialfhiadcefgdcw9hmbkaeai86b:q:W:cjbaecitab8Piw83i:q:G:cjbaecefgecjd9hmbkk:JBl8Aud97dur978Jjjjjbcj;kb9Rgv8Kjjjjbc9:hodnalTmbcuhoaiRbbgrc;WeGc:Ge9hmbarcsGgwce0mbc9:hoalcufadcd4cbawEgDadfgrcKcaawEgqaraq0Egk6mbaialfgxar9RhodnadTgmmbavaoad;8qbbkaicefhPcj;abad9Uc;WFbGcjdadca0EhsdndndnadTmbaoadfhzcbhHinaeaH9nmdaxaP9RaD6miabaHad2fhOaPaDfhAasaeaH9RaHasfae6EgCcsfgocl4cifcd4hXavcj;cbfaoc9WGgQcetfhLavcj;cbfaQci2fhKavcj;cbfaQfhYcbh8Aaoc;ab6hEincbh3dnawTmbaPa8Acd4fRbbh3kcbh5avcj;cbfh8Eindndndndna3a5cet4ciGgoc9:fPdebdkaxaA9RaQ6mwdnaQTmbavcj;cbfa5aQ2faAaQ;8qbbkaAaCfhAxdkaQTmeavcj;cbfa5aQ2fcbaQ;8kbxekaxaA9RaX6moaoclVcbawEhraAaXfhocbhidnaEmbaxao9Rc;Gb6mbcbhlina8EalfhidndndndndndnaAalco4fRbbgqciGarfPDbedibledibkaipxbbbbbbbbbbbbbbbbpklbxlkaiaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiaopbbbpklbaoczfhoxekaiaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcd4ciGarfPDbedibledibkaiczfpxbbbbbbbbbbbbbbbbpklbxlkaiczfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaiczfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaiczfaopbbbpklbaoczfhoxekaiczfaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqcl4ciGarfPDbedibledibkaicafpxbbbbbbbbbbbbbbbbpklbxlkaicafaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaoclffagRb:q:W:cjbfhoxikaicafaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbahaocwffagRb:q:W:cjbfhoxdkaicafaopbbbpklbaoczfhoxekaicafaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbahaocdffagRb:q:W:cjbfhokdndndndndndnaqco4arfPDbedibledibkaic8Wfpxbbbbbbbbbbbbbbbbpklbxlkaic8Wfaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaoclffaqRb:q:W:cjbfhoxikaic8Wfaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Ngicitpbi:q:G:cjbaiRb:q:W:cjbgipsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Ngqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spklbaiaocwffaqRb:q:W:cjbfhoxdkaic8Wfaopbbbpklbaoczfhoxekaic8WfaopbbdaoRbbgicitpbi:q:G:cjbaiRb:q:W:cjbgipsaoRbegqcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpklbaiaocdffaqRb:q:W:cjbfhokalc;abfhialcjefaQ0meaihlaxao9Rc;Fb0mbkkdnaiaQ9pmbaici4hlinaxao9RcK6mwa8EaifhqdndndndndndnaAaico4fRbbalcoG4ciGarfPDbedibledibkaqpxbbbbbbbbbbbbbbbbpkbbxlkaqaopbblaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLg8Fcdp:mea8FpmbzeHdOiAlCvXoQrLpxiiiiiiiiiiiiiiiip9ogapxiiiiiiiiiiiiiiiip8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaoclffagRb:q:W:cjbfhoxikaqaopbbwaopbbbg8Fclp:mea8FpmbzeHdOiAlCvXoQrLpxssssssssssssssssp9ogapxssssssssssssssssp8Jg8Fp5b9cjF;8;4;W;G;ab9:9cU1:Nghcitpbi:q:G:cjbahRb:q:W:cjbghpsa8Fp5e9cjF;8;4;W;G;ab9:9cU1:Nggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPaaa8Fp9spkbbahaocwffagRb:q:W:cjbfhoxdkaqaopbbbpkbbaoczfhoxekaqaopbbdaoRbbghcitpbi:q:G:cjbahRb:q:W:cjbghpsaoRbeggcitpbi:q:G:cjbp9UpmbedilvorzHOACXQLpPpkbbahaocdffagRb:q:W:cjbfhokalcdfhlaiczfgiaQ6mbkkaohAaoTmoka8EaQfh8Ea5cefg5cl9hmbkdndndndnawTmbaza8Acd4fRbbglciGPlbedwbkaQTmdavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep9Ta8Fpxeeeeeeeeeeeeeeeegap9op9Hp9rg8Fa8Jp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ug8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp9Ug8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep9Ta8Faap9op9Hp9rg8Fp9Ugap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp9Ugap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp9Ugap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp9Ug8Jp9AbbbaladfhlaoczfgoaQ6mbxikkaQTmeavcjdfa8Afhlava8Afpbdbh8Jcbhoinalavcj;cbfaofpblbg8KaYaofpblbg8LpmbzeHdOiAlCvXoQrLg8MaLaofpblbg8NaKaofpblbgypmbzeHdOiAlCvXoQrLg8PpmbezHdiOAlvCXorQLg8Fcep:nea8Fpxebebebebebebebebgap9op:bep9rg8Fa8Jp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ma8PpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwKDYq8AkEx3m5P8Es8Fg8Ka8NaypmwKDYq8AkEx3m5P8Es8Fg8LpmbezHdiOAlvCXorQLg8Fcep:nea8Faap9op:bep9rg8Fp:oeg8Jp9Abbbaladfgla8Ja8Fa8Fpmlvorlvorlvorlvorp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmwDqkwDqkwDqkwDqkp:oeg8Jp9Abbbaladfgla8Ja8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9Abbbaladfgla8Ja8Ka8LpmwDKYqk8AExm35Ps8E8Fg8Fcep:nea8Faap9op:bep9rg8Fp:oegap9Abbbaladfglaaa8Fa8Fpmlvorlvorlvorlvorp:oegap9Abbbaladfglaaa8Fa8FpmwDqkwDqkwDqkwDqkp:oegap9Abbbaladfglaaa8Fa8FpmxmPsxmPsxmPsxmPsp:oeg8Jp9AbbbaladfhlaoczfgoaQ6mbxdkkaQTmbcbhocbalcl4gl9Rc8FGhiavcjdfa8Afhrava8Afpbdbhainaravcj;cbfaofpblbg8JaYaofpblbg8KpmbzeHdOiAlCvXoQrLg8LaLaofpblbg8MaKaofpblbg8NpmbzeHdOiAlCvXoQrLgypmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Faap9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8LaypmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwKDYq8AkEx3m5P8Es8Fg8Ja8Ma8NpmwKDYq8AkEx3m5P8Es8Fg8KpmbezHdiOAlvCXorQLg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9Abbbaradfgraaa8Ja8KpmwDKYqk8AExm35Ps8E8Fg8Faip:Rea8Falp:Tep9qg8Fp9rgap9Abbbaradfgraaa8Fa8Fpmlvorlvorlvorlvorp9rgap9Abbbaradfgraaa8Fa8FpmwDqkwDqkwDqkwDqkp9rgap9Abbbaradfgraaa8Fa8FpmxmPsxmPsxmPsxmPsp9rgap9AbbbaradfhraoczfgoaQ6mbkka8Aclfg8Aad6mbkdnaCad2goTmbaOavcjdfao;8qbbkdnammbavavcjdfaCcufad2fad;8qbbkaCaHfhHc9:hoaAhPaAmbxlkkaeTmbaDalfhrcbhocuhlinaralaD9RglfaD6mdasaeao9Raoasfae6Eaofgoae6mbkaial9RhPkcbc99axaP9RakSEhoxekc9:hokavcj;kbf8Kjjjjbaokwbz:bjjjbkNsezu8Jjjjjbc;ae9Rgv8Kjjjjbc9:hodnalaeci9UgrcHf6mbcuhoaiRbbgwc;WeGc;Ge9hmbawcsGgDce0mbavc;abfcFecje;8kbav9cu83iUav9cu83i8Wav9cu83iyav9cu83iaav9cu83iKav9cu83izav9cu83iwav9cu83ibaialfc9WfhqaicefgwarfhldnaeTmbcmcsaDceSEhkcbhxcbhmcbhrcbhicbhoindnalaq9nmbc9:hoxikdndnawRbbgDc;Ve0mbavc;abfaoaDcu7gPcl4fcsGcitfgsydlhzasydbhHdndnaDcsGgsak9pmbavaiaPfcsGcdtfydbaxasEhDaxasTgOfhxxekdndnascsSmbcehOasc987asamffcefhDxekalcefhDal8SbbgscFeGhPdndnascu9mmbaDhlxekalcvfhlaPcFbGhPcrhsdninaD8SbbgOcFbGastaPVhPaOcu9kmeaDcefhDascrfgsc8J9hmbxdkkaDcefhlkcehOaPce4cbaPceG9R7amfhDkaDhmkavc;abfaocitfgsaDBdbasazBdlavaicdtfaDBdbavc;abfaocefcsGcitfgsaHBdbasaDBdlaocdfhoaOaifhidnadcd9hmbabarcetfgsaH87ebasclfaD87ebascdfaz87ebxdkabarcdtfgsaHBdbascwfaDBdbasclfazBdbxekdnaDcpe0mbavaiaqaDcsGfRbbgscl4gP9RcsGcdtfydbaxcefgOaPEhDavaias9RcsGcdtfydbaOaPTgzfgOascsGgPEhsaPThPdndnadcd9hmbabarcetfgHax87ebaHclfas87ebaHcdfaD87ebxekabarcdtfgHaxBdbaHcwfasBdbaHclfaDBdbkavaicdtfaxBdbavc;abfaocitfgHaDBdbaHaxBdlavaicefgicsGcdtfaDBdbavc;abfaocefcsGcitfgHasBdbaHaDBdlavaiazfgicsGcdtfasBdbavc;abfaocdfcsGcitfgDaxBdbaDasBdlaocifhoaiaPfhiaOaPfhxxekaxcbalRbbgsEgHaDc;:eSgDfhOascsGhAdndnascl4gCmbaOcefhzxekaOhzavaiaC9RcsGcdtfydbhOkdndnaAmbazcefhxxekazhxavaias9RcsGcdtfydbhzkdndnaDTmbalcefhDxekalcdfhDal8SbegPcFeGhsdnaPcu9kmbalcofhHascFbGhscrhldninaD8SbbgPcFbGaltasVhsaPcu9kmeaDcefhDalcrfglc8J9hmbkaHhDxekaDcefhDkasce4cbasceG9R7amfgmhHkdndnaCcsSmbaDhsxekaDcefhsaD8SbbglcFeGhPdnalcu9kmbaDcvfhOaPcFbGhPcrhldninas8SbbgDcFbGaltaPVhPaDcu9kmeascefhsalcrfglc8J9hmbkaOhsxekascefhskaPce4cbaPceG9R7amfgmhOkdndnaAcsSmbashlxekascefhlas8SbbgDcFeGhPdnaDcu9kmbascvfhzaPcFbGhPcrhDdninal8SbbgscFbGaDtaPVhPascu9kmealcefhlaDcrfgDc8J9hmbkazhlxekalcefhlkaPce4cbaPceG9R7amfgmhzkdndnadcd9hmbabarcetfgDaH87ebaDclfaz87ebaDcdfaO87ebxekabarcdtfgDaHBdbaDcwfazBdbaDclfaOBdbkavc;abfaocitfgDaOBdbaDaHBdlavaicdtfaHBdbavc;abfaocefcsGcitfgDazBdbaDaOBdlavaicefgicsGcdtfaOBdbavc;abfaocdfcsGcitfgDaHBdbaDazBdlavaiaCTaCcsSVfgicsGcdtfazBdbaiaATaAcsSVfhiaocifhokawcefhwaocsGhoaicsGhiarcifgrae6mbkkcbc99alaqSEhokavc;aef8Kjjjjbaok:clevu8Jjjjjbcz9Rhvdnalaecvf9pmbc9:skdnaiRbbc;:eGc;qeSmbcuskav9cb83iwaicefhoaialfc98fhrdnaeTmbdnadcdSmbcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcdtfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgiBdbalaiBdbawcefgwae9hmbxdkkcbhwindnaoar6mbc9:skaocefhlao8SbbgicFeGhddndnaicu9mmbalhoxekaocvfhoadcFbGhdcrhidninal8SbbgDcFbGaitadVhdaDcu9kmealcefhlaicrfgic8J9hmbxdkkalcefhokabawcetfadc8Etc8F91adcd47avcwfadceGcdtVglydbfgi87ebalaiBdbawcefgwae9hmbkkcbc99aoarSEk;Toio97eue97aec98Ghedndnadcl9hmbaeTmecbhdinababpbbbgicKp:RecKp:Sep;6eglaicwp:RecKp:Sep;6ealp;Geaiczp:RecKp:Sep;6egvp;Gep;Kep;Legopxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgwp9op9rp;Keglpxbb;:9cbb;:9cbb;:9cbb;:9calalp;Meaoaop;Meavaravawp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFbbbFbbbFbbbFbbbp9oaipxbbbFbbbFbbbFbbbFp9op9qalavp;Mearp;Kecwp:RepxbFbbbFbbbFbbbFbbp9op9qaoavp;Mearp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgDaDpbbbgipxbbbbbbFFbbbbbbFFgwp9oabpbbbgoaipmbediwDqkzHOAKY8AEgvczp:Reczp:Sep;6eglaoaipmlvorxmPsCXQL358E8FpxFubbFubbFubbFubbp9op;6eavczp:Sep;6egvp;Gealp;Gep;Kep;Legipxbbbbbbbbbbbbbbbbp:2egralpxbbbjbbbjbbbjbbbjgqp9op9rp;Keglpxb;:FSb;:FSb;:FSb;:FSalalp;Meaiaip;Meavaravaqp9op9rp;Keglalp;Mep;Kep;Kep;Jep;Negvp;Mepxbbn0bbn0bbn0bbn0grp;KepxFFbbFFbbFFbbFFbbp9oaiavp;Mearp;Keczp:Rep9qgialavp;Mearp;KepxFFbbFFbbFFbbFFbbp9oglpmwDKYqk8AExm35Ps8E8Fp9qpkbbabaoawp9oaialpmbezHdiOAlvCXorQLp9qpkbbabcafhbadclfgdae6mbkkk;2ileue97euo97dnaec98GgiTmbcbheinabcKfpx:ji:1S:ji:1S:ji:1S:ji:1SabpbbbglabczfgvpbbbgopmlvorxmPsCXQL358E8Fgrczp:Segwpxibbbibbbibbbibbbp9qp;6egDp;NegqaDaDp;MegDaDp;KealaopmbediwDqkzHOAKY8AEgDczp:Reczp:Sep;6eglalp;MeaDczp:Sep;6egoaop;Mearczp:Reczp:Sep;6egrarp;Mep;Kep;Kep;Lepxbbbbbbbbbbbbbbbbp:4ep;Jep;Mepxbbn0bbn0bbn0bbn0gDp;KepxFFbbFFbbFFbbFFbbgkp9oaqaop;MeaDp;Keczp:Rep9qgoaqalp;MeaDp;Keakp9oaqarp;MeaDp;Keczp:Rep9qgDpmwDKYqk8AExm35Ps8E8Fglp5eawclp:RegqpEi:T:j83ibavalp5baqpEd:T:j83ibabcwfaoaDpmbezHdiOAlvCXorQLgDp5eaqpEe:T:j83ibabaDp5baqpEb:T:j83ibabcafhbaeclfgeai6mbkkkuee97dnadcd4ae2c98GgeTmbcbhdinababpbbbgicwp:Recwp:Sep;6eaicep:SepxbbjFbbjFbbjFbbjFp9opxbbjZbbjZbbjZbbjZp:Uep;Mepkbbabczfhbadclfgdae6mbkkk:Sodw97euaec98Ghedndnadcl9hmbaeTmecbhdinabpxbbuJbbuJbbuJbbuJabpbbbgicKp:TeglaicYp:Tep9qgvcdp:Teavp9qgvclp:Teavp9qgop;6ep;Negvaicwp:RecKp:SegraipxFbbbFbbbFbbbFbbbgwp9ogDp:Uep;6ep;Mepxbbn0bbn0bbn0bbn0gqp;Kecwp:RepxbFbbbFbbbFbbbFbbp9oavaDarp:Xeaiczp:RecKp:Segip:Uep;6ep;Meaqp;Keawp9op9qavaDaraip:Uep:Xep;6ep;Meaqp;Keczp:RepxbbFbbbFbbbFbbbFbp9op9qavaoalcep:Rep9oalpxebbbebbbebbbebbbp9op9qp;6ep;Meaqp;KecKp:Rep9qpkbbabczfhbadclfgdae6mbxdkkaeTmbcbhdinabczfgkpxbFu9hbFu9hbFu9hbFu9habpbbbglakpbbbgrpmlvorxmPsCXQL358E8Fgvczp:TegqavcHp:Tep9qgicdp:Teaip9qgiclp:Teaip9qgicwp:Teaip9qgop;6ep;NegialarpmbediwDqkzHOAKY8AEgDpxFFbbFFbbFFbbFFbbglp9ograDczp:Segwp:Ueavczp:Reczp:SegDp:Xep;6ep;Mepxbbn0bbn0bbn0bbn0gvp;Kealp9oaiarawaDp:Uep:Xep;6ep;Meavp;Keczp:Rep9qgwaiaoaqcep:Rep9oaqpxebbbebbbebbbebbbp9op9qp;6ep;Meavp;Keczp:ReaiaDarp:Uep;6ep;Meavp;Kealp9op9qgipmwDKYqk8AExm35Ps8E8FpkbbabawaipmbezHdiOAlvCXorQLpkbbabcafhbadclfgdae6mbkkk9teiucbcbydj:G:cjbgeabcifc98GfgbBdj:G:cjbdndnabZbcztgd9nmbcuhiabad9RcFFifcz4nbcuSmekaehikaikkxebcj:Gdklz:zbb",t=new Uint8Array([0,97,115,109,1,0,0,0,1,4,1,96,0,0,3,3,2,0,0,5,3,1,0,1,12,1,0,10,22,2,12,0,65,0,65,0,65,0,252,10,0,0,11,7,0,65,0,253,15,26,11]),o=new Uint8Array([32,0,65,2,1,106,34,33,3,128,11,4,13,64,6,253,10,7,15,116,127,5,8,12,40,16,19,54,20,9,27,255,113,17,42,67,24,23,146,148,18,14,22,45,70,69,56,114,101,21,25,63,75,136,108,28,118,29,73,115]);if(typeof WebAssembly!="object")return{supported:!1};var i=WebAssembly.validate(t)?r(e):r(s),a,n=WebAssembly.instantiate(i,{}).then(function(p){a=p.instance,a.exports.__wasm_call_ctors()});function r(p){for(var b=new Uint8Array(p.length),g=0;g<p.length;++g){var w=p.charCodeAt(g);b[g]=w>96?w-97:w>64?w-39:w+4}for(var x=0,g=0;g<p.length;++g)b[x++]=b[g]<60?o[b[g]]:(b[g]-60)*64+b[++g];return b.buffer.slice(0,x)}function l(p,b,g,w,x,C,E){var H=p.exports.sbrk,F=w+3&-4,P=H(F*x),z=H(C.length),U=new Uint8Array(p.exports.memory.buffer);U.set(C,z);var N=b(P,w,x,z,C.length);if(N==0&&E&&E(P,F,x),g.set(U.subarray(P,P+w*x)),H(P-H(0)),N!=0)throw new Error("Malformed buffer data: "+N)}var h={NONE:"",OCTAHEDRAL:"meshopt_decodeFilterOct",QUATERNION:"meshopt_decodeFilterQuat",EXPONENTIAL:"meshopt_decodeFilterExp",COLOR:"meshopt_decodeFilterColor"},c={ATTRIBUTES:"meshopt_decodeVertexBuffer",TRIANGLES:"meshopt_decodeIndexBuffer",INDICES:"meshopt_decodeIndexSequence"},f=[],u=0;function d(p){var b={object:new Worker(p),pending:0,requests:{}};return b.object.onmessage=function(g){var w=g.data;b.pending-=w.count,b.requests[w.id][w.action](w.value),delete b.requests[w.id]},b}function m(p){for(var b="self.ready = WebAssembly.instantiate(new Uint8Array(["+new Uint8Array(i)+"]), {}).then(function(result) { result.instance.exports.__wasm_call_ctors(); return result.instance; });self.onmessage = "+M.name+";"+l.toString()+M.toString(),g=new Blob([b],{type:"text/javascript"}),w=URL.createObjectURL(g),x=f.length;x<p;++x)f[x]=d(w);for(var x=p;x<f.length;++x)f[x].object.postMessage({});f.length=p,URL.revokeObjectURL(w)}function v(p,b,g,w,x){for(var C=f[0],E=1;E<f.length;++E)f[E].pending<C.pending&&(C=f[E]);return new Promise(function(H,F){var P=new Uint8Array(g),z=++u;C.pending+=p,C.requests[z]={resolve:H,reject:F},C.object.postMessage({id:z,count:p,size:b,source:P,mode:w,filter:x},[P.buffer])})}function M(p){var b=p.data;self.ready.then(function(g){if(!b.id)return self.close();try{var w=new Uint8Array(b.count*b.size);l(g,g.exports[b.mode],w,b.count,b.size,b.source,g.exports[b.filter]),self.postMessage({id:b.id,count:b.count,action:"resolve",value:w},[w.buffer])}catch(x){self.postMessage({id:b.id,count:b.count,action:"reject",value:x})}})}return{ready:n,supported:!0,useWorkers:function(p){m(p)},decodeVertexBuffer:function(p,b,g,w,x){l(a,a.exports.meshopt_decodeVertexBuffer,p,b,g,w,a.exports[h[x]])},decodeIndexBuffer:function(p,b,g,w){l(a,a.exports.meshopt_decodeIndexBuffer,p,b,g,w)},decodeIndexSequence:function(p,b,g,w){l(a,a.exports.meshopt_decodeIndexSequence,p,b,g,w)},decodeGltfBuffer:function(p,b,g,w,x,C){l(a,a.exports[c[x]],p,b,g,w,a.exports[h[C]])},decodeGltfBufferAsync:function(p,b,g,w,x){return f.length>0?v(p,b,g,c[w],h[x]):n.then(function(){var C=new Uint8Array(p*b);return l(a,a.exports[c[w]],C,p,b,g,a.exports[h[x]]),C})}}})();function Cs(s,e){return s.setMeshoptDecoder&&!s.meshoptDecoder&&s.setMeshoptDecoder(Hn),s.loadAsync(_n(e))}async function zn(s,e){let t=await fetch(e);if(!t.ok)throw new Error(`${t.status} ${e}`);return URL.createObjectURL(await t.blob())}var Pa=["env_canopy_wall_a","env_canopy_wall_b","env_canopy_far","env_liana_curtain","env_liana_curtain_b","env_understory_trees","env_fern_cluster_bg","env_palm_cluster","env_fg_leaves","env_fg_leaves_b","env_fg_leaves_c","env_fg_hang","env_shore_plants","env_island_mid","env_giant_trunk","env_strangler_fig","env_snag","env_temple_far","env_ruin_wall_mid","env_rocks_shore","env_cliff_falls","env_cliff_falls_lo","env_temple_ruin","env_ruin_gate","env_ruin_arch"],Vo=new Map,_s=new Map,Ol=new Es;function Pn(s,e){if(!s||s.array instanceof Float32Array)return s;let t=new Float32Array(s.count*e);for(let o=0;o<s.count;o++)t[o*e]=s.getX(o),e>1&&(t[o*e+1]=s.getY(o)),e>2&&(t[o*e+2]=s.getZ(o));return new ye(t,e)}function Nl(s,e){let t=[];return e.scene.updateMatrixWorld(!0),e.scene.traverse(o=>{if(!o.isMesh)return;let i=o.geometry.clone();if(i.setAttribute("position",Pn(i.attributes.position,3)),i.attributes.normal&&i.setAttribute("normal",Pn(i.attributes.normal,3)),i.applyMatrix4(o.matrixWorld),i.attributes.normal){let a=i.attributes.normal,n=new I;for(let r=0;r<a.count;r++)n.fromBufferAttribute(a,r).normalize(),a.setXYZ(r,n.x,n.y,n.z)}i.computeBoundingBox(),i.computeBoundingSphere(),t.push({name:o.name,geometry:i,leaves:/Leaves$/.test(o.name)})}),t}async function Dn(s=Pa){await Promise.all(s.map(t=>{if(Vo.has(t))return null;if(_s.has(t))return _s.get(t);let o=Cs(Ol,t).then(i=>Vo.set(t,Nl(t,i))).catch(i=>{console.warn(`[env] missing ${t}`,i?.message??i),Vo.set(t,[])}).finally(()=>_s.delete(t));return _s.set(t,o),o}));let e=new Map;for(let t of s)e.set(t,Vo.get(t)??[]);return e}function Uo(s){return Vo.get(s)??[]}var za=new Map;function Fn(s="high"){let e=s==="low"?"lo":"hi";if(za.has(e))return za.get(e);let t=`${Ha()}textures/${s==="low"?"env_leaves_lo":"env_leaves"}.webp`,i=zn(`textures/${s==="low"?"env_leaves_lo":"env_leaves"}.webp`,t).then(a=>new $i().loadAsync(a).finally(()=>URL.revokeObjectURL(a))).then(a=>(a.flipY=!1,a.colorSpace=Wi,a.anisotropy=s==="high"?4:2,a.generateMipmaps=!0,a.minFilter=Gi,a.magFilter=Go,a.needsUpdate=!0,a)).catch(a=>(console.warn("[env] leaf atlas missing",a?.message??a),null));return za.set(e,i),i}var Hs={uBackSunView:{value:new I(-.4,.5,-.75)},uWind:{value:1}};function zs(s={}){let e=s.mul instanceof q?s.mul:new q().setScalar(s.mul??1);return{uGradeSat:{value:s.sat??1},uGradeMul:{value:e},uGradeLift:{value:new q(s.liftColor??L.fog).multiplyScalar(s.lift??0)},uMistColor:{value:new q(s.mistColor??L.fog)},uMist:{value:new I(s.mist??0,s.mistY?.[0]??-3,s.mistY?.[1]??4)},uKiss:{value:new He(s.kiss??.3,s.cool??.35)},uKissCol:{value:new I(1,.72,.32)},uCoolTint:{value:new I(.62,.86,.92)}}}var Vl={uKissCol:{value:new I(1,.72,.32)},uCoolTint:{value:new I(.62,.86,.92)}},Ul=`
uniform float uGradeSat; uniform vec3 uGradeMul; uniform vec3 uGradeLift; uniform vec3 uMistColor; uniform vec3 uMist;
uniform vec2 uKiss; uniform vec3 uKissCol; uniform vec3 uCoolTint;
varying float vEnvY;`,ql=`
{
  float l = dot(gl_FragColor.rgb, vec3(0.2126, 0.7152, 0.0722));
  gl_FragColor.rgb = mix(vec3(l), gl_FragColor.rgb, uGradeSat) * uGradeMul + uGradeLift;
  float m = uMist.x * (1.0 - smoothstep(uMist.y, uMist.z, vEnvY));
  gl_FragColor.rgb = mix(gl_FragColor.rgb, uMistColor, m);
}`,Kl=`
uniform float uTime; uniform float uWind; uniform vec4 uSway; // amp, heightRef, flutter, y0
varying float vEnvY;
vec4 envWorld(vec3 p) {
#ifdef USE_INSTANCING
  return modelMatrix * instanceMatrix * vec4(p, 1.0);
#else
  return modelMatrix * vec4(p, 1.0);
#endif
}`;function Ln(s,e,{sway:t=null}={}){Object.assign(s.uniforms,Vl,e),s.uniforms.uTime=Ce.uTime,s.uniforms.uWind=Hs.uWind,s.uniforms.uBackSunView=Hs.uBackSunView,s.uniforms.uSway={value:new kt(t?.amp??0,t?.h??10,t?.flutter??0,t?.y0??0)},s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
${Kl}`).replace("#include <begin_vertex>",`#include <begin_vertex>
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
${Ul}
uniform vec3 uBackSunView;`).replace("#include <color_fragment>",`
#if defined( USE_COLOR_ALPHA )
  diffuseColor.rgb *= vColor.rgb; float envExpo = vColor.a < 0.03 ? 0.3 : vColor.a;
#elif defined( USE_COLOR )
  diffuseColor.rgb *= vColor; float envExpo = 0.5;
#else
  float envExpo = 0.5;
#endif`).replace("#include <tonemapping_fragment>",`${ql}
#include <tonemapping_fragment>`)}function Gn(s,{rim:e=.45,sheen:t=.12,sway:o=null,key:i=""}={}){let a=De({vertexColors:!0,rim:e,sheen:t}),n=a.onBeforeCompile;a.onBeforeCompile=(l,h)=>{n(l,h),Ln(l,s,{sway:o})};let r=a.customProgramCacheKey;return a.customProgramCacheKey=()=>`${r()}-envsolid`,a.userData.grade=s,a}function jn(s,e={}){let t=De({vertexColors:!0,rim:e.rim??.6,sheen:.1,map:e.map,side:$e});t.alphaTest=e.alphaTest??.45,t.alphaToCoverage=!!globalThis.__ENV_A2C,t.defines={ENV_LEAVES:""};let o=e.trans??.35,i=t.onBeforeCompile;t.onBeforeCompile=(n,r)=>{i(n,r),Ln(n,s,{sway:e.sway}),n.uniforms.uTrans={value:o},n.uniforms.uTransColor={value:new q(L.grassTip).lerp(new q(L.sunGlow),.35)},n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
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
#endif`).replace("#include <normal_fragment_begin>",St.normal_fragment_begin.replace(/normal \*= faceDirection;/,"")).replace("#include <opaque_fragment>",`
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
#include <opaque_fragment>`)};let a=t.customProgramCacheKey;return t.customProgramCacheKey=()=>`${a()}-envleaf`,t.userData.grade=s,t}function On(s){let e=s>>>0||1;return()=>(e=e*1664525+1013904223>>>0)/4294967296}var Da=(s,e,t)=>s+(e-s)*t,Il={env_canopy_wall_a:{amp:.16,h:22,flutter:.03},env_canopy_wall_b:{amp:.16,h:22,flutter:.03},env_canopy_far:{amp:.1,h:25,flutter:0},env_liana_curtain:{amp:.35,h:-14,flutter:.04,y0:0},env_liana_curtain_b:{amp:.35,h:-14,flutter:.04,y0:0},env_understory_trees:{amp:.1,h:9,flutter:.03},env_fern_cluster_bg:{amp:.08,h:2.5,flutter:.03},env_palm_cluster:{amp:.25,h:11,flutter:.04},env_fg_leaves:{amp:.1,h:4,flutter:.02},env_fg_leaves_b:{amp:.1,h:4,flutter:.02},env_fg_leaves_c:{amp:.1,h:4,flutter:.02},env_fg_hang:{amp:.12,h:-5,flutter:.02,y0:0},env_shore_plants:{amp:.07,h:2.5,flutter:.02},env_island_mid:{amp:.06,h:5,flutter:.02},env_giant_trunk:{amp:.05,h:30,flutter:.02},env_strangler_fig:{amp:.05,h:30,flutter:.02},env_snag:{amp:.03,h:20,flutter:.02},env_ruin_wall_mid:{amp:.04,h:8,flutter:.02},env_cliff_falls:{amp:.05,h:26,flutter:.02},env_temple_far:{amp:0,h:20,flutter:0}},Ps={fg:{sat:.62,mul:.6,lift:.012,mist:0,kiss:.1,cool:.45},shore:{sat:.95,mul:.78,lift:0,mist:.1,mistY:[-3.4,-1.5],kiss:.25,cool:.4},near:{sat:.72,mul:.5,lift:0,mist:.12,mistY:[-3.4,-.5],kiss:.35,cool:.4},mid:{sat:.65,mul:.52,lift:.02,mist:.28,mistY:[-3.2,2.5],kiss:.35,cool:.45},back:{sat:.6,mul:.56,lift:.03,mist:.32,mistY:[-3,5],kiss:.4,cool:.4},far:{sat:.55,mul:.52,lift:.04,mist:.28,mistY:[-3,7],kiss:.35,cool:.35},landmark:{sat:.4,mul:.3,lift:0,mist:.08,mistY:[-3,4],kiss:.2,cool:.2},midlow:{sat:.9,mul:.36,lift:0,mist:0,mistY:[-3.2,-1],kiss:.4,cool:.5},landmarkMid:{sat:.35,mul:.4,lift:.015,mist:.1,mistY:[-3,3],kiss:.25,cool:.3},cliff:{sat:.62,mul:.48,lift:0,mist:.18,mistY:[-3,3],kiss:.4,cool:.45},palmNear:{sat:.5,mul:.44,lift:0,mist:.12,mistY:[-3.4,-.5],kiss:.22,cool:.45},palmMidlow:{sat:.62,mul:.34,lift:0,mist:0,mistY:[-3.2,-1],kiss:.25,cool:.5}},Yl={"1-1":[{asset:"env_strangler_fig",x:97.3,z:-22.5,s:.62,ry:2.4}]},Jl={env_ruin_gate:1.55,env_ruin_arch:1.6},$l={low:{far:.5,back:1,mid:.5,midlow:1,palmMidlow:.7,near:.6,palmNear:.6,shore:.4,fg:1},med:{far:.85,back:1,mid:.95,near:1,shore:1,fg:1},high:{}},qo={env_canopy_wall_a:{to:"env_canopy_far",sx:.85,sy:.9},env_canopy_wall_b:{to:"env_canopy_far",sx:.85,sy:.95},env_cliff_falls:{to:"env_cliff_falls_lo",sx:1,sy:1,tiers:["low"]}},Xl={low:new Set(["back","mid","near","cliff"]),med:new Set(["back"]),high:new Set},La=class{constructor(e,{grade:t,chunk:o=0,atlas:i,tier:a,mat:n={},vault:r=null}){this.name=e,this.vault=r,this.tier=a,this.keep=$l[a]?.[e]??1,this.thin=On(e.length*977+31),this.grade=zs(t),this.chunk=o,this.atlas=i,this.matOpts=n,this.items=new Map,this.mats=new Map}place(e,t,o,i,a={}){if(this.vault?.(t,i))return!1;if(Xl[this.tier]?.has(this.name)&&qo[e]&&(!qo[e].tiers||qo[e].tiers.includes(this.tier))&&Uo(qo[e].to).length){let h=qo[e];a={...a,sx:(a.sx??a.s??1)*h.sx,sy:(a.sy??a.s??1)*h.sy,sz:a.sz??a.s??1},e=h.to}if(!Uo(e).length||this.keep<1&&!a.landmark&&this.thin()>this.keep)return!1;let n=a.s??1,r=new qe().compose(new I(t,o,i),new Qe().setFromEuler(new ut(a.rx??0,a.ry??0,a.rz??0,"ZYX")),new I(a.sx??n,a.sy??n,a.sz??n)),l=new q().setScalar(a.tint??1);return a.hue&&l.multiply(new q(a.hue)),this.items.has(e)||this.items.set(e,[]),this.items.get(e).push({m:r,c:l,x:t}),!0}material(e,t){let o=`${e}|${t}`;if(!this.mats.has(o)){let i=Il[e],a=this.matOpts,n=t?jn(this.grade,{map:this.atlas,sway:i,trans:a.trans??.4,rim:a.rim??.6}):Gn(this.grade,{sway:e==="env_liana_curtain"?i:null,rim:a.solidRim??.45});this.mats.set(o,n)}return this.mats.get(o)}build(e,t){for(let[o,i]of this.items){let a=Uo(o),n=new Map;for(let r of i){let l=this.chunk?Math.floor((r.x+this.chunk/2)/this.chunk):0;n.has(l)||n.set(l,[]),n.get(l).push(r)}for(let r of a)if(!(r.leaves&&!this.atlas))for(let[,l]of n){let h=new et(r.geometry,this.material(o,r.leaves),l.length);l.forEach((u,d)=>{h.setMatrixAt(d,u.m),h.setColorAt(d,u.c)}),h.instanceMatrix.needsUpdate=!0,h.instanceColor&&(h.instanceColor.needsUpdate=!0),h.computeBoundingBox(),h.computeBoundingSphere(),h.castShadow=!1,h.receiveShadow=!1,h.name=`env:${this.name}:${o}:${r.name}`,e.add(h);let c=(r.geometry.index?r.geometry.index.count:r.geometry.attributes.position.count)/3*l.length;t.meshes++,t.instances+=l.length,t.tris+=c,t.perLayer[this.name]=(t.perLayer[this.name]??0)+c;let f=`${this.name}:${o.replace("env_","")}`;t.perAsset[f]=(t.perAsset[f]??0)+c}}}};function Ql(s){let e=s.width??s.map.w,t=Gt(s.map,1),o=t.filter(u=>u.yBottom===0).map(u=>({x0:u.x0,x1:u.x1,top:u.yTop})).sort((u,d)=>u.x0-d.x0),i=[],a=-30;for(let u of o)u.x0>a+.5&&i.push({x0:a,x1:u.x0}),a=Math.max(a,u.x1);a<e+30&&i.push({x0:a,x1:e+30});let n=u=>{for(let d of o)if(u>=d.x0&&u<=d.x1)return d.top;return null},r=new Float32Array(e);for(let u=0;u<e;u++)for(let d=s.map.h-1;d>=0;d--)if(s.map.get(u,d)!==0){r[u]=d+1;break}let l=[];for(let u=0;u<e;u++){let d=[];for(let m=0;m<s.map.h;m++)s.map.get(u,m)!==0&&s.map.get(u,m+1)===0&&d.push(m+1);l.push(d)}let h=(u,d)=>{let m=new Set;for(let v=Math.max(0,Math.floor(u-d));v<=Math.min(e-1,Math.ceil(u+d));v++)for(let M of l[v])m.add(M);return[...m]},c=(u,d=9)=>{let m=3;for(let v=Math.max(0,Math.floor(u-d));v<=Math.min(e-1,Math.ceil(u+d));v++)m=Math.max(m,r[v]);return m},f=[];for(let u of[...t,...Gt(s.map,ze.STONE)]){let d=Math.min(n(u.x0-.5)??-9,n(u.x1+.5)??-9);(u.yTop>d+.5||u.yBottom>0)&&f.push(u.x0,u.x1)}return{W:e,rects:t,ground:o,pits:i,groundTop:n,skyline:c,floorsNear:h,edges:f}}function Zl(s,e){let t=16.5-s,o=Math.max(e?.aspect??1.78,1.78);return Math.tan(we.degToRad((e?.fov??33)/2))*t*o}function Mt(s,e,t,{step:o=[8,14],gap:i=.15,gapLen:a=[8,16],cluster:n=.25,clusterStep:r=[2,4]}={}){let l=[],h=e+s()*o[0];for(;h<t;){if(s()<i){h+=Da(a[0],a[1],s());continue}if(l.push(h),s()<n){h+=Da(r[0],r[1],s());continue}h+=Da(o[0],o[1],s())}return l}function Wn(s,{bw:e=1.15,bh:t=.62,wob:o=0,tag:i="ruincourse"}={}){if(s.userData.coursed)return;s.userData.coursed=!0;let a=l=>l.toFixed(3),n=s.onBeforeCompile;s.onBeforeCompile=(l,h)=>{n(l,h),l.vertexShader=l.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vRuinW;`).replace("vEnvY = envWorld(transformed).y;","vEnvY = envWorld(transformed).y; vRuinW = envWorld(transformed).xyz;"),l.fragmentShader=l.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vRuinW;`).replace("tx = mix(tx, vec4(1.0, 0.0, 1.0, 1.0), solidPart);",`tx = mix(tx, vec4(1.0, 0.0, 1.0, 1.0), solidPart);
  if (solidPart > 0.5) {
    vec3 fn = normalize(cross(dFdx(vRuinW), dFdy(vRuinW)));
    vec2 q = abs(fn.x) > 0.6 ? vRuinW.zy : (abs(fn.y) > 0.6 ? vRuinW.xz : vRuinW.xy);
    q.y += ${a(o)} * (sin(q.x * 0.31) + 0.5 * sin(q.x * 0.87 + 1.3));   // (strata: the beds undulate)
    float row = floor(q.y / ${a(t)});
    float u = q.x / (${a(e)} * (0.75 + 0.5 * fract(sin(row * 3.17) * 917.3))) + fract(sin(row * 12.9898) * 43758.5453) * 3.0;
    vec2 f = vec2(fract(u), fract(q.y / ${a(t)}));
    float bn = fract(sin((floor(u) + row * 17.0) * 78.233) * 43758.5453);
    float jd = min(min(f.x, 1.0 - f.x) * ${a(e)}, min(f.y, 1.0 - f.y) * ${a(t)});
    float jAA = fwidth(jd) + 0.01;
    float joint = 1.0 - smoothstep(0.015, 0.03 + jAA, jd);
    tx.r = (0.8 + 0.34 * bn) * (1.0 - 0.5 * joint) * (1.0 - 0.18 * smoothstep(0.5, 0.0, f.y));
  }`)};let r=s.customProgramCacheKey;s.customProgramCacheKey=()=>`${r()}-${i}`}var Zt=(s,e,t)=>t+(s-t)*16.5/(16.5-e),Fa=(s,e,t)=>t+(s-t)*16.5/(16.5-e),Bn=2.9+2.2;async function Nn({scene:s,level:e,camera:t,tier:o="high",waterY:i=-3.2,vault:a=null}){let n=o==="low",r=e.def?.biome==="canopy",l=new Set((e.def?.props??[]).map(S=>S.name)),h=Pa.filter(S=>(S==="env_cliff_falls"?!n:S==="env_cliff_falls_lo"?n:S==="env_ruin_gate"||S==="env_ruin_arch"?l.has(S):!0)&&(S.includes("cliff_falls")?e.def?.waterfalls?.length:!0)),[c]=await Promise.all([Fn(o),Dn(h)]),f=new Pe;f.name="env-layers";let u=Ql(e),d=u.W,m=(e.def?.seed??1771)*7+13,v=S=>On(m+S*1013),M={},p={circles:[],boxes:[]},b=[],g=(S,D,K=0,J={})=>M[S]=new La(S,{grade:Ps[D??S],chunk:K,atlas:c,tier:o,mat:J,vault:a}),w=S=>{let D=Zl(S,t)+6;return[-D,d+D]},x=i,C=[],E=(e.def?.waterfalls??[]).map(S=>({x:S.x,z:S.z??-55,h:S.h??24,w:S.w??4})),H=(S,D,K=6)=>E.some(J=>{let fe=16.5-J.z,le=16.5-D;return Math.abs(S-J.x)/le<(J.h*.45+K)/fe}),F=(e.def?.props??[]).find(S=>S.name==="temple_stepped"),z=[{x:F?Math.min(F.x-12,d-2):d*.86,z:-104,s:1.25,ry:-.1,sun:!0},{x:d*.33,z:-100,s:1.35,ry:.18,sink:-2.2,twin:!0,asset:"env_temple_ruin"}],U=e.def?.id;U==="camp"&&z.splice(1,1);let N=z.map(S=>({...S})),re=0,ne=S=>U==="camp"&&S>8&&S<44,A=S=>ne(S)&&re++%3!==2;U==="1-3"&&(z[0].gx=z[0].x,z[0].s*=.7,z[0].x-=50,z[0].ry=.2);for(let S of[...z,...N])S.T=21*S.s*Math.abs(S.sx??1);let B=(S,D,K)=>N.some(J=>[-8,0,8].some(fe=>{let le=J.x+fe,k=16.5-D,y=16.5-J.z,T=(S-K/2-le)/k,_=(S+K/2-le)/k,R=(J.x-J.T-le)/y,j=(J.x+J.T-le)/y;return _>R&&T<j}));for(let S of z)b.push({x:(S.gx??S.x)+2,z:-26,w:6,landmark:!0});let G=[],Q=[],oe=(S,D,K=6)=>G.every(J=>{let fe=(S+J.x)/2;return Math.abs(Zt(S,D,fe)-Zt(J.x,J.z,fe))>=K}),pe=(S,D,K,J)=>{let fe=u.floorsNear(S,12),le=null,k=-1;for(let y=J;y>=J-6;y-=.25){let T=1/0;for(let _ of[-8,0,8]){let R=u.groundTop(S+_)??3,j=Fa(y+K,D,R+2.9+2.2);for(let O of fe)T=Math.min(T,Math.abs(j-O))}if(T>=1.5)return y;T>k&&(k=T,le=y)}return k>=.9?le:null},ae=(S,D,K)=>[-4,0,4].some(J=>{let fe=u.groundTop(S+J);if(fe===null)return!1;let le=Fa(K,D,fe+Bn);return le>fe+.8&&le<fe+4.2}),de=(S,D,K)=>{for(let J=Math.floor(S-14);J<=S+14;J+=1){let fe=u.groundTop(J+.5)??3;for(let le of u.floorsNear(J+.5,.4)){if(le<fe+2)continue;let k=Zt(S,D,J+.5),y=Fa(K,D,le+Bn);if(Math.abs(k-J-.5)<6&&y>fe&&y<le+3)return!0}}return!1};{let S=v(1),D=g("landmark","landmark",0,{trans:.1,rim:.2,solidRim:.15});for(let y of z)D.place(y.asset??"env_temple_far",y.x,x-3.2-(y.sink??0),y.z,{s:y.s,sx:y.s*(y.sx??1),sy:y.s*(y.sy??1),ry:y.ry,landmark:!0});let K=g("farShore","back",120,{trans:.3,rim:.4,solidRim:.3}),J=v(8);for(let y of N.filter(T=>T.sun))for(let T=-y.T*1.1;T<=y.T*1.1;T+=5+J()*5){let _=-78-J()*12,R=1.6+J()*1.4;K.place("env_fern_cluster_bg",y.x+T,x-.5-J()*.4,_,{s:R,sx:R*(1.3+J()*.8)*(J()<.5?-1:1),sy:R*(.45+J()*.35),ry:(J()-.5)*.6,landmark:!0}),J()<.45&&K.place("env_rocks_shore",y.x+T+2+J()*2,x-.3,_+2,{s:1.5+J()*1.5,sy:1+J()*.8,ry:J()*6.28,landmark:!0})}let fe=g("far","far",140,{trans:.2,rim:.4}),[le,k]=w(-112);for(let y of Mt(S,le,k,{step:[30,44],gap:.12,gapLen:[10,18],cluster:.2,clusterStep:[10,14]})){let T=.95+S()*.45,_=-110-S()*16;if(B(y,_,40*T*.6)){fe.place("env_canopy_far",y,x-1.5-9*T,-106+S()*3,{sx:T,sy:T*.85,sz:T,ry:(S()-.5)*.4});continue}fe.place("env_canopy_far",y,x-1.5-S()*3,_,{sx:T*(.8+S()*.4),sy:T*(.7+S()*.6),sz:T,ry:(S()<.35?Math.PI:0)+(S()-.5)*.4,tint:.92+S()*.16})}}{let S=v(2),D=g("back","back",100,{trans:.35,rim:.55}),K=g("cliff","cliff",100,{trans:.3,rim:.5,solidRim:.35});for(let k of E){let y=k.h/26;K.place("env_cliff_falls",k.x,x-.5,k.z,{s:y,ry:(S()-.5)*.1,landmark:!0}),C.push({x:k.x,y:x-.5+k.h,z:k.z+1.6*y,w:k.w,h:k.h-.5}),p.boxes.push({x0:k.x-12*y,z0:k.z-5*y,x1:k.x+12*y,z1:k.z+4.5*y})}let[J,fe]=w(-62),le=0;for(let k of Mt(S,J,fe,{step:[16,26],gap:.18,gapLen:[8,16],cluster:.15,clusterStep:[7,10]})){let y=-58-S()*14,T=.66+S()*.2,_=E.find(Y=>Math.abs(k-Y.x)<Y.h*.6);_&&(y=Math.min(y,_.z-6));let R=le++%2?"env_canopy_wall_a":"env_canopy_wall_b";if(B(k,y,36*T)){D.place("env_fern_cluster_bg",k,x-.3,y+6,{s:1.2+S()*.4,sx:(1.2+S()*.4)*(S()<.5?-1:1),ry:(S()-.5)*.6});continue}let j=S()<.4,O=j?1.15+S()*.35:.6+S()*.35;D.place(R,k,x-.8-S()*1.6-(j?0:2.5),y,{sx:T*(.8+S()*.4),sy:T*O,sz:T,ry:(S()<.4?Math.PI:0)+(S()-.5)*.3,tint:.94+S()*.12})}}{let S=v(3),D=g("mid","mid",60,{trans:.4,rim:.6}),[K,J]=w(-30),fe=g("midlow","midlow",60,{trans:.1,rim:.55}),le=g("islandMidlow","palmMidlow",60,{trans:.1,rim:.45}),k=g("palmMidlow","palmMidlow",60,{trans:.1,rim:.45}),y=0;for(let R of Mt(S,K,J,{step:[6,22],gap:.33,gapLen:[8,16],cluster:.15,clusterStep:[3,6]})){let j=-26-S()*12,O=.6+S()*1,Y=S(),ee=y++%7===3?"env_strangler_fig":Y<.14?"env_snag":Y<.26?"env_palm_cluster":"env_giant_trunk",ie=S()<.4,te={env_palm_cluster:9,env_strangler_fig:7,env_snag:4,env_giant_trunk:ie?7:5}[ee]*O;if(B(R,j,te)||H(R,j,1))continue;let ce=S()<.3?(S()-.5)*.28:0;if(ee==="env_giant_trunk"){let ue=ie?.55+S()*.2:.38+S()*.1,se=ie?.8+S()*.25:.5+S()*.25;D.place(ee,R,x-.4,j,{sx:ue*se,sy:ue*(ie?1+S()*.3:1.3+S()*.3),sz:ue*se,ry:S()*6.28,rz:ie?ce*.4:ce}),p.circles.push({x:R,z:j,r:3*ue*se}),G.push({x:R+2*ue,z:j})}else if(ee==="env_strangler_fig"){let ue=(S()<.5?.55:.36)+S()*.12;D.place(ee,R,x-.4,j,{s:ue,sy:ue*(1+S()*.2),ry:(S()-.5)*.8,rz:ce*.5}),p.circles.push({x:R,z:j,r:3.2*ue}),G.push({x:R,z:j})}else if(ee==="env_snag"){let ue=.5*O;D.place(ee,R,x-.3,j,{s:ue,ry:S()*6.28,rz:ce}),p.circles.push({x:R,z:j,r:1.6*ue})}else{let ue=.62*O,se=-16-S()*4;if(ae(R,se,x-.2+12.8*ue)&&(ue=Math.max(ue,1),ae(R,se,x-.2+12.8*ue)))continue;if(de(R,se,x-.2+12.8*ue)){S();continue}let W=(S()-.5)*1.2;if(A(R))continue;k.place(ee,R,x-.2,ne(R)?se*1.2:se,{s:ue,ry:W}),p.circles.push({x:R,z:ne(R)?se*1.2:se,r:2.2*ue})}}{let R=v(7);for(let j of Mt(R,K,J,{step:[12,24],gap:.25,gapLen:[8,14],cluster:.1,clusterStep:[8,10]})){let O=-23-R()*7,Y=.75+R()*.5;if(B(j,O,15*Y)||H(j,O,2))continue;let ee={s:Y,sx:Y*(R()<.5?-1:1),sy:Y*(.85+R()*.35),ry:(R()-.5)*.5};if(A(j))continue;D.place("env_understory_trees",j,x-.2,ne(j)?O*1.2:O,ee);let ie=ne(j)?O*1.2:O;p.circles.push({x:j-3.8*Y,z:ie,r:2.4*Y},{x:j+3.6*Y,z:ie,r:2*Y})}}for(let R of Yl[e.def?.id]??[])D.place(R.asset,R.x,x-.4,R.z,{s:R.s,ry:R.ry,landmark:!0}),p.circles.push({x:R.x,z:R.z,r:3.4*R.s}),G.push({x:R.x,z:R.z});let T=[];for(let R of Mt(S,K,J,{step:[15,24],gap:.3,gapLen:[8,14],cluster:.1,clusterStep:[5,7]})){let j=.8+S()*.55,O=-24-S()*12;if(n||B(R,O,12*j))continue;let Y=oe(R,O)?"env_liana_curtain":"env_liana_curtain_b";Y==="env_liana_curtain"&&G.push({x:R,z:O});let ee=Math.max(14.8,u.skyline(R,12)+9)-1.5+S()*5,ie={sx:j*(.8+S()*.5)*(S()<.5?-1:1),sy:j*(.8+S()*.5),sz:j,ry:(S()-.5)*.7,rz:(S()-.5)*.12};r||D.place(Y,R,ee,O,ie),T.push([R-7*j,R+7*j])}T.sort((R,j)=>R[0]-j[0]);for(let R=0;R+1<T.length;R++){let j=T[R][1],O=T[R+1][0];O-j>2.5&&!b.some(Y=>Math.abs(Y.x-(j+O)/2)<6)&&b.push({x:(j+O)/2,z:-26,w:Math.min(6,1.5+(O-j)*.4)})}let _=K+S()*10;for(;_<J;){let R=-15.5-S()*4.5;if(!H(_,R,-2)){let j=.8+S()*.5,O=x+.05+7.8*j,Y=B(_,R,4*j)||ae(_+1.5*j,R,O);Y||de(_+1.5*j,R,O)||de(_-1.5*j,R,O)?(Y||S(),fe.place("env_fern_cluster_bg",_,x-.1,R,{s:j*1.15,sx:j*1.5,ry:(S()-.5)*.5,landmark:!0})):le.place("env_island_mid",_,x+.05,R,{s:j,sx:j*(S()<.5?-1:1),ry:(S()-.5)*.5,landmark:!0}),p.circles.push({x:_,z:R,r:4.5*j})}S()<.4&&fe.place("env_fern_cluster_bg",_+6+S()*5,x-.1,-15-S()*4.5,{s:.8+S()*.4,ry:(S()-.5)*.8}),_+=15+S()*10}for(let R of Mt(S,K+30,J,{step:[70,110],gap:0,cluster:0})){let j=-33-S()*4;if(n||H(R,j,0)||B(R,j,12))continue;let O=.9+S()*.2,Y=pe(R,j,8*O,x-2.2);Y!==null&&(D.place("env_ruin_wall_mid",R,Y,j,{s:O,ry:(S()-.5)*.3}),Q.push(`wall@${R.toFixed(0)},${Y.toFixed(1)},${j.toFixed(0)}`),p.boxes.push({x0:R-7*O,z0:j-1*O,x1:R+7*O,z1:j+2*O}))}}{let S=v(4),D=g("near","near",50,{trans:.4,rim:.6}),K=g("palmNear","palmNear",50,{trans:.3,rim:.45}),[J,fe]=w(-13),le=[],k=(y,T,_)=>{let R=1/0;for(let j of[-8,-4,0,4,8]){let O=y+j,Y=Zt(y-_,T,O),ee=Zt(y+_,T,O);for(let ie of u.edges)R=Math.min(R,Math.abs(Y-ie),Math.abs(ee-ie))}return R};for(let y of Mt(S,J+4,fe,{step:[28,44],gap:.05,cluster:0})){let T=-11.5-S()*3;if(B(y,T,5))continue;let _=S()<.3,R=_?.55+S()*.1:.58+S()*.14,j=y,O=-1;for(let ee of[0,1,-1,2,-2,3,-3,4,-4,5,-5,6,-6,7,-7]){let ie=k(y+ee,T,1.8*R);if(ie>=.5){j=y+ee;break}ie>O&&(O=ie,j=y+ee)}let Y=S()*6.28;e.def?.biome!=="gorge"&&(D.place(_?"env_strangler_fig":"env_giant_trunk",j,x-.3,T,{s:R,ry:Y}),p.circles.push({x:j,z:T,r:(_?3.4:3.6)*R}),le.push(j),G.push({x:j,z:T}))}!B(-4.5,-8,6)&&e.def?.biome!=="gorge"&&(D.place("env_giant_trunk",-4.2,x-.3,-7.6,{s:.66,ry:2.2,landmark:!0}),p.circles.push({x:-4.2,z:-7.6,r:3.6*.66}),G.push({x:-4.2,z:-7.6}));for(let y of e.def?.props??[]){if(!y.name?.startsWith("env_")||!Uo(y.name).length)continue;if((y.z>-9?M.shore??D:y.z>-18?D:y.z>-45?M.mid:M.back).place(y.name,y.x,y.y,y.z,{s:y.s??1,ry:y.ry??0,landmark:!0,tint:Jl[y.name]??1}),Q.push(`${y.name}@${y.x}`),y.name==="env_ruin_arch"){let _=Math.cos(y.ry??0)*2.8*(y.s??1),R=Math.sin(y.ry??0)*2.8*(y.s??1);for(let j of[-1,1])p.circles.push({x:y.x+j*_,z:y.z-j*R,r:1.1*(y.s??1)})}else p.circles.push({x:y.x,z:y.z,r:3.2*(y.s??1)})}for(let y of Mt(S,J,fe,{step:[22,36],gap:.25,gapLen:[10,20],cluster:.2,clusterStep:[5,8]})){if(le.some(j=>Math.abs(j-y)<6))continue;let T=.6+S()*.25,_=-10-S()*4;if(B(y,_,9*T)||ae(y,_,x-.2+12.8*T)&&(T=1.05,ae(y,_,x-.2+12.8*T)))continue;if(de(y,_,x-.2+12.8*T)){S();continue}let R=(S()-.5)*.8;A(y)||(K.place("env_palm_cluster",y,x-.2,ne(y)?_*1.2:_,{s:T,ry:R}),p.circles.push({x:y,z:ne(y)?_*1.2:_,r:2.2*T}))}for(let y of Mt(S,J,fe,{step:n?[30,44]:[20,30],gap:.3,gapLen:[8,14],cluster:.1,clusterStep:[6,8]})){let T=.7+S()*.35,_=!n&&oe(y,-13)?"env_liana_curtain":"env_liana_curtain_b";_==="env_liana_curtain"&&G.push({x:y,z:-13});let R=Math.max(12.6,u.skyline(y,10)+7.2)-.5+S()*3,j=-12-S()*3,O={sx:T*(.8+S()*.5)*(S()<.5?-1:1),sy:T*(.8+S()*.4),sz:T,ry:(S()-.5)*.6,rz:(S()-.5)*.1};r||D.place(_,y,R,j,O)}}{let S=v(5),D=g("shore","shore",50,{trans:.25,rim:.5}),[K,J]=w(-6),fe=le=>u.pits.some(k=>le>k.x0-4&&le<k.x1+4);for(let le of Mt(S,K,J,{step:[7,13],gap:.15,cluster:.35,clusterStep:[1.5,3]})){if(!fe(le))continue;let k=.6+S()*.6,y=-4.5-S()*4;D.place("env_rocks_shore",le,x-.2,y,{s:k,ry:S()*6.28,tint:.85+S()*.15}),p.circles.push({x:le,z:y,r:1.7*k})}for(let[le,k,y]of[[-1.6,-4.4,1.35],[-6.8,-5.2,1.2],[-10.5,-6.5,1.4]])D.place("env_shore_plants",le,x+.05,k,{s:y,sx:y*(le<-5?-1:1),ry:(S()-.5)*.6,landmark:!0}),p.circles.push({x:le,z:k,r:2.1*y});D.place("env_rocks_shore",-3.4,x-.2,-5,{s:1.1,ry:1.3,landmark:!0});for(let le of Mt(S,K,J,{step:[5,10],gap:.2,cluster:.3,clusterStep:[1.5,3]})){if(!fe(le))continue;let k=.8+S()*.5,y=-4.2-S()*4.5;D.place("env_shore_plants",le,x+.05,y,{s:k,sx:k*(S()<.5?-1:1),ry:(S()-.5)*1}),p.circles.push({x:le,z:y,r:2.1*k})}}{let S=v(6),D=g("fg","fg",24,{trans:.32,rim:.5,solidRim:.15}),K=(y,T,_)=>{let R=0;for(let j of[-6,0,6]){let O=y+j,Y=Zt(y-3*_,T,O),ee=Zt(y+3*_,T,O),ie=0;for(let te of u.pits)ie+=Math.max(0,Math.min(ee,te.x1)-Math.max(Y,te.x0));R=Math.max(R,ie/(ee-Y))}return R},J=-6+S()*6,fe=0;for(;J<d+12;){if(J>1&&J<d-1&&K(J,5.8,1.1)>.25){J+=1.5;continue}let y=u.groundTop(J),T=y===null?1.5:Math.min(1,y-2),_=4.8+S()*2,R=.95+S()*.3,j=["env_fg_leaves","env_fg_leaves_b","env_fg_leaves_c"][fe++%3];D.place(j,J,T,_,{s:R,sx:R*(S()<.5?-1:1),sy:R*(.9+S()*.25),ry:(S()-.5)*.9,rz:(S()-.5)*.22}),J+=S()<.25?4+S()*3:16+S()*10}let le=e.def?.lianas||[],k=y=>le.some(T=>Math.abs(y-(T.x+.5))<T.len+10);for(let y of Mt(S,8,d-8,{step:[40,70],gap:.1,cluster:0}))u.skyline(y,10)>8||k(y)||(Q.push(`hang@${y.toFixed(0)}`),D.place("env_fg_hang",y,11.4,5.4+S()*1.2,{s:.62+S()*.12,sx:(.62+S()*.12)*(S()<.5?-1:1),ry:(S()-.5)*.4}))}let be={meshes:0,instances:0,tris:0,perLayer:{},perAsset:{},placed:Q,pendants:G.length};for(let S of Object.keys(M))M[S].build(f,be);for(let S of Object.values(M))for(let[D,K]of S.mats)D.startsWith("env_ruin_wall_mid|")?Wn(K):D.startsWith("env_cliff_falls")&&Wn(K,{bw:3.4,bh:1.35,wob:.35,tag:"cliffcourse"});s.add(f),be.tris=Math.round(be.tris);for(let S in be.perLayer)be.perLayer[S]=Math.round(be.perLayer[S]/100)/10;for(let S in be.perAsset)be.perAsset[S]=Math.round(be.perAsset[S]/100)/10;return{group:f,stats:be,layers:M,waterfalls:C,shore:p,gaps:b,landmarks:z.map(S=>({x:S.x,z:S.z,s:S.s})),dispose(){s.remove(f),f.traverse(S=>{S.isInstancedMesh&&S.dispose()});for(let S of Object.values(M))for(let D of S.mats.values())D.dispose()}}}var ke={skyZenith:3114672,skyMid:8176828,skyHorizon:13625024,skyWarm:16762478,skyWarmHi:16769960,skyCoolLo:10273986,skyCoolHi:8434367,sunCore:L.sunCore,sunGlow:16760666,cloudLit:16773586,cloudShade:9681328,fogCool:8172208,fogMid:3108724,fogWarm:16045466,mistCool:9224898,mistWarm:16769704,mistNear:2908255,mistMid:4885130,mistFar:8238256,sunLight:16768170,hemiSky:10935499,hemiGround:5337135,ray:16770982,mote:16773824,waterDeep:865065,waterMid:1792330,waterShallow:3639920,waterReflCanopy:1989180,waterReflMist:10473392,foam:15398888,waterMist:8370360},mt=(()=>{let s=we.degToRad(7.5),e=we.degToRad(-19);return new I(Math.cos(s)*Math.sin(e),Math.sin(s),-Math.cos(s)*Math.cos(e)).normalize()})(),Ko=new I(-.5,.75,.45).normalize(),Ga=s=>new q(s),ja=s=>`vec3(${s.r.toFixed(5)}, ${s.g.toFixed(5)}, ${s.b.toFixed(5)})`,ot=`
float eh21(vec2 p) { vec3 p3 = fract(vec3(p.xyx) * 0.1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
vec2 eh22(vec2 p) { vec3 p3 = fract(vec3(p.xyx) * vec3(0.1031, 0.1030, 0.0973)); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.xx + p3.yz) * p3.zy); }
float evn(vec2 p) { vec2 i = floor(p), f = fract(p); vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(eh21(i), eh21(i + vec2(1, 0)), u.x), mix(eh21(i + vec2(0, 1)), eh21(i + vec2(1, 1)), u.x), u.y); }
float efbm(vec2 p) { float a = 0.5, s = 0.0; mat2 r = mat2(0.8, -0.6, 0.6, 0.8);
  for (int i = 0; i < 4; i++) { s += a * evn(p); p = r * p * 2.03 + 11.7; a *= 0.5; } return s / 0.9375; }
float efbm3(vec2 p) { float a = 0.5, s = 0.0; mat2 r = mat2(0.8, -0.6, 0.6, 0.8);
  for (int i = 0; i < 3; i++) { s += a * evn(p); p = r * p * 2.03 + 11.7; a *= 0.5; } return s / 0.875; }
`;function eo(s){let e=s>>>0||1;return()=>(e=e*1664525+1013904223>>>0)/4294967296}function Vn(s,e=new I){let t=new I;s.getWorldDirection(t);let o=Math.abs(t.z)>1e-4?-s.position.z/t.z:16;return e.copy(s.position).addScaledVector(t,o)}function Wa(s,e=4){let t=St.shadowmap_pars_fragment,o=/float phi = interleavedGradientNoise\( gl_FragCoord\.xy \) \* PI2;\s*shadow = \([\s\S]*?\) \* 0\.2;/;if(!o.test(t)||!s.fragmentShader.includes("#include <shadowmap_pars_fragment>"))return!1;let i=Math.max(2,Math.min(5,e|0)),a=`
				float sAcc = 0.0;
				for (int j = 0; j < ${i}; j++) for (int i = 0; i < ${i}; i++) {
					vec2 o = (vec2(float(i), float(j)) - ${((i-1)/2).toFixed(1)}) * texelSize * max(shadowRadius, 1.0);
					sAcc += texture( shadowMap, vec3( shadowCoord.xy + o, shadowCoord.z ) );
				}
				shadow = sAcc * ${(1/(i*i)).toFixed(6)};`;return s.fragmentShader=s.fragmentShader.replace("#include <shadowmap_pars_fragment>",t.replace(o,a)),!0}var e0=`
{
  float l = dot(gl_FragColor.rgb, vec3(0.2126, 0.7152, 0.0722));
  gl_FragColor.rgb = mix(vec3(l), gl_FragColor.rgb, uGradeSat) * uGradeMul + uGradeLift;
}`,t0=new Set(["temple_stepped"]),Un={ruin_pillar_b:1.5},o0={ruin_arch:{hideGlow:!0,sat:.32,mul:new q(.4,.46,.43)},ruin_head:{sat:.42,mul:new q(.26,.29,.25),damp:{y:-3.2,h:.9}}},s0=({y:s,h:e})=>t=>{t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
varying float vPGWy;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vPGWy = (modelMatrix * vec4(transformed, 1.0)).y;`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
varying float vPGWy;`).replace("#include <colorspace_fragment>",`{
  float wet = 1.0 - smoothstep(${s.toFixed(3)} + 0.04, ${(s+e).toFixed(3)}, vPGWy);
  gl_FragColor.rgb *= mix(vec3(1.0), vec3(0.58, 0.7, 0.68), wet);
}
#include <colorspace_fragment>`)},Io=3,a0=new Set(["1-4"]);function qn(s,e){if(s>=Io)return{...e.fg,mul:.42,sat:.6,lift:.01};let t=s>-9?e.shore:s>-18?e.near:s>-45?e.mid:e.back,o=s>-9?.66:s>-18?.58:s>-45?.55:.6;return{...t,mul:o,sat:Math.min(.8,t.sat??1),lift:s>-18?0:.02}}function Oa(s,e,t=null,o="kitgrade"){let i=s.clone(),a=s.onBeforeCompile,n=zs(e);i.onBeforeCompile=(l,h)=>{a?.call(s,l,h),t?.(l),l.uniforms.uGradeSat=n.uGradeSat,l.uniforms.uGradeMul=n.uGradeMul,l.uniforms.uGradeLift=n.uGradeLift,l.fragmentShader=l.fragmentShader.replace("#include <common>",`#include <common>
uniform float uGradeSat; uniform vec3 uGradeMul; uniform vec3 uGradeLift;`).replace("#include <colorspace_fragment>",`${e0}
#include <colorspace_fragment>`)};let r=s.customProgramCacheKey?.bind(s);return i.customProgramCacheKey=()=>`${r?r():""}-${o}`,i.userData={...s.userData,envGraded:!0},i}function to(s,e,t,{zMax:o=-4,owned:i=null}={}){let a=(e?.def?.props??[]).filter(l=>(l.z??0)<=o||(l.z??0)>=Io);if(!a.length)return 0;let n=to.cache,r=0;for(let l of s.children){if(l.userData?.envPropGraded||i?.has(l))continue;let h=a.find(m=>Math.abs(l.position.x-m.x)<.001&&Math.abs(l.position.y-m.y)<.001&&Math.abs(l.position.z-m.z)<.001);if(!h)continue;if(t0.has(h.name)){l.visible=!1,l.userData.envPropGraded=!0,l.userData.envSuperseded=!0,r++;continue}let c=h.z;h.z>=Io&&a0.has(e.def?.id)&&(e.spawns??[]).find(v=>v.ch==="K"&&Math.abs(v.x-h.x)<4.5&&Math.abs(v.y-h.y)<3)&&(l.position.y=h.y-1.5,l.scale.multiplyScalar(.9)),Un[h.name]&&h.z>-9&&(l.position.y=h.y-Un[h.name],c=-10);let f=o0[h.name],u=f?{...qn(c,t),sat:f.sat,mul:f.mul}:qn(c,t),d=(c>=Io?"fg":c>-9?"shore":c>-18?"near":c>-45?"mid":"back")+(f?`|${h.name}`:"");l.traverse(m=>{if(m.isMesh&&c<=-4.5&&c<Io&&(m.castShadow=!1),!m.isMesh||!m.material||m.material.userData?.envGraded)return;if(m.material.isMeshBasicMaterial){f?.hideGlow&&(m.visible=!1);return}let v=`${m.material.uuid}|${d}`;n.has(v)||n.set(v,Oa(m.material,u,f?.damp?s0(f.damp):null,f?.damp?`kitgrade-${h.name}`:"kitgrade")),m.material=n.get(v)}),l.userData.envPropGraded=!0,r++}return r}to.cache=new Map;var i0=[{key:"foliage-v2",grade:{sat:.66,mul:.84,lift:0},rim:.28,trans:.2},{key:"windtoon-v2",grade:{sat:.66,mul:.88,lift:0},rim:.22}],n0=`
#include <normal_fragment_begin>
#ifdef DOUBLE_SIDED
  normal *= faceDirection;   // the bent normals are volume normals: the same on both sides of a leaf
#endif`;function r0(s,e=.6){if(!s||s.userData.envSoftened)return;let t=s.attributes.position,o=s.attributes.normal;if(!t||!o)return;let i=new I,a=new I;for(let n=0;n<t.count;n++)a.set(t.getX(n),Math.max(t.getY(n),0)*.6+.3,t.getZ(n)).normalize(),i.set(o.getX(n),o.getY(n),o.getZ(n)),i.dot(a)<0&&i.negate(),i.lerp(a,e).normalize(),o.setXYZ(n,i.x,i.y,i.z);o.needsUpdate=!0,s.userData.envSoftened=!0}var Ba=0;function l0(s){if(!Ba){let e=Ca(5,1);Ba=e.attributes.position.count,e.dispose()}return s?.attributes?.position?.count===Ba}function oo(s,{owned:e=null}={}){let t=oo.cache,o=0;for(let i of s.children){if(e?.has(i)||i.userData?.envFloraGraded)continue;let a=!1;i.traverse(n=>{if(!n.isInstancedMesh||!n.material?.customProgramCacheKey||n.material.userData?.envGraded)return;let r=n.material.customProgramCacheKey(),l=i0.find(f=>r.startsWith(f.key));if(!l)return;let h=Ne.low,c=l0(n.geometry);if(h||r0(n.geometry,c?.85:.6),c&&(n.receiveShadow=!1),!t.has(n.material)){let f=h?{...l.grade,sat:.8,mul:.94}:l.grade;t.set(n.material,Oa(n.material,f,h?null:u=>{u.uniforms.uRim&&(u.uniforms.uRim={value:l.rim}),u.uniforms.uTrans&&l.trans!=null&&(u.uniforms.uTrans={value:l.trans}),u.fragmentShader=u.fragmentShader.replace("#include <normal_fragment_begin>",n0)},h?"floragrade-lite":"floragrade"))}n.material=t.get(n.material),a=!0}),a&&(i.userData.envFloraGraded=!0,o++)}return o}oo.cache=new Map;function To(s,e="slab"){let t=To.cache,o=`${s.uuid}|${e}`;if(!t.has(o)){let i=e==="tablet"?{sat:.4,mul:new q(.4,.425,.38),lift:0}:{sat:.42,mul:new q(.445,.46,.41),lift:0},a=e==="tablet"?"1.0":"0.0";t.set(o,Oa(s,i,n=>{n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vSEPos; varying vec3 vSENrm;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vSEPos = position; vSENrm = objectNormal;`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vSEPos; varying vec3 vSENrm;`+ot).replace("#include <color_fragment>",`#include <color_fragment>
{
  vec3 q = vSEPos;
  vec2 u = abs(vSENrm.y) > 0.6 ? q.xz : (abs(vSENrm.x) > 0.6 ? q.zy : q.xy);   // face-aligned (no smearing)
  float fineK = max(${a}, step(0.6, abs(vSENrm.y)));                     // 0 on a slab's sides
  float n = evn(u * 2.3 + 3.1) * 0.55 + evn(u * 6.1 + 7.7) * 0.3 + mix(0.5, evn(u * 19.0), fineK) * 0.15;
  diffuseColor.rgb *= 0.66 + 0.6 * n;
  diffuseColor.rgb *= mix(1.0, 0.72, smoothstep(0.55, 0.75, evn(u * 0.9 + 5.0)));   // large damp stains
  float sp = smoothstep(0.8, 0.92, evn(u * 27.0 + 1.3)) * fineK;
  diffuseColor.rgb *= 1.0 - sp * 0.3;                                         // pitting
  float li = smoothstep(0.72, 0.8, evn(u * 3.7 + 11.0)) * step(0.0, vSENrm.y + 0.3);
  diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.62, 0.64, 0.5), li * 0.18); // lichen crusts
  diffuseColor.rgb *= mix(vec3(1.0), vec3(0.8, 0.86, 0.88), smoothstep(0.1, -0.7, vSENrm.y));   // under-sides: cool, dark
}`)},e==="tablet"?"stonetablet":"stonegrade")),t.get(o).userData.stoneVariant=e}return t.get(o)}To.cache=new Map;function Kn(){for(let s of to.cache.values())s.dispose();to.cache.clear();for(let s of oo.cache.values())s.dispose();oo.cache.clear();for(let s of To.cache.values())s.dispose();To.cache.clear()}function Ds(s){let e=new Set,t=new Set;s.traverse(o=>{o.geometry&&!o.geometry.userData?.persistent&&e.add(o.geometry);let i=Array.isArray(o.material)?o.material:o.material?[o.material]:[];for(let a of i){for(let n in a){let r=a[n];r&&r.isTexture&&!r.userData?.persistent&&t.add(r)}if(a.uniforms)for(let n in a.uniforms){let r=a.uniforms[n]?.value;r&&r.isTexture&&!r.userData?.persistent&&t.add(r)}}o.isInstancedMesh&&o.dispose?.(),o.isSkinnedMesh&&o.skeleton?.boneTexture&&o.skeleton.dispose(),o.isLight&&o.shadow?.map&&(o.shadow.map.dispose(),o.shadow.map=null)});for(let o of e)o.dispose();for(let o of t)o.dispose();return{geometries:e.size,textures:t.size}}var Gs={};vl(Gs,{ASSET_NAMES:()=>Ls,assetBounds:()=>qa,cloneAsset:()=>$o,hasAsset:()=>so,loadAssets:()=>Ua});var Ls=["ruin_pillar_a","ruin_pillar_b","ruin_arch","ruin_head","temple_stepped","jungle_tree_giant","palm_tree","fern","monstera","heliconia","bush_jungle","stone_block","relic_block","rock_mossy_a","rock_mossy_b","crate","rope_bridge_segment","vine_hang"],c0={palm_tree:{h:7,amp:.22,flutter:.035},fern:{h:.7,amp:.05,flutter:.018},monstera:{h:1.5,amp:.07,flutter:.02},heliconia:{h:1.8,amp:.09,flutter:.02},bush_jungle:{h:1.3,amp:.045,flutter:.018},vine_hang:{h:3,amp:.22,flutter:.03,dir:-1},jungle_tree_giant:{h:18,amp:.35,flutter:.06,only:["Canopy"]}},Yn=new Set(["palm_tree","fern","monstera","heliconia","bush_jungle","vine_hang"]),Jo=new Map,Va=new WeakMap,Fs=new Map,Na=null,Yo=null,h0=`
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
}`;function In(s,e){s.uniforms.uTime=Ce.uTime,s.uniforms.uSwayAmp={value:e.amp},s.uniforms.uSwayH={value:e.h},s.uniforms.uSwayDir={value:e.dir??1},s.uniforms.uFlutter={value:e.flutter??.02},s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
${h0}`).replace("#include <begin_vertex>",`#include <begin_vertex>
transformed += kitSway(position);`)}function f0(){return Na||(Na=De({vertexColors:!0,rim:.5,sheen:.16})),Na}function u0(){return Yo||(Yo=new pt({color:new q(L.glyphGlow).multiplyScalar(1.15)}),Yo.toneMapped=!1,Yo.userData.isGlyphGlow=!0),Yo}function p0(s,e){let t=Yn.has(s)?$e:bo,o=De({vertexColors:!0,rim:.45,sheen:.2,side:t}),i=o.onBeforeCompile;o.onBeforeCompile=(r,l)=>{i(r,l),In(r,e)};let a=o.customProgramCacheKey;o.customProgramCacheKey=()=>`${a()}-sway`;let n=new xs({depthPacking:ds,side:t});return n.onBeforeCompile=r=>In(r,e),n.customProgramCacheKey=()=>"kitdepth-sway",{mat:o,depth:n}}function d0(s){let e=s.geometry;for(let t of["position","normal"]){let o=e.attributes[t];if(!o||o.array instanceof Float32Array)continue;let i=new Float32Array(o.count*3);for(let a=0;a<o.count;a++)i[a*3]=o.getX(a),i[a*3+1]=o.getY(a),i[a*3+2]=o.getZ(a);e.setAttribute(t,new ye(i,3))}s.updateMatrix(),s.matrix.equals(new qe)||(e.applyMatrix4(s.matrix),s.position.set(0,0,0),s.quaternion.identity(),s.scale.set(1,1,1),s.updateMatrix()),e.computeBoundingBox(),e.computeBoundingSphere()}function m0(s,e){let t=e.getObjectByName(s)||e;t.name=s;let o=c0[s],i=o?p0(s,o):null,a=Yn.has(s)&&!o?De({vertexColors:!0,rim:.5,side:$e}):null;return t.traverse(n=>{n.isMesh&&(d0(n),n.geometry.userData.persistent=!0)}),t.traverse(n=>{if(!n.isMesh)return;let r=/_Glow$/.test(n.name)||/_Glow$/.test(n.parent?.name??"");if(n.geometry.attributes.color===void 0&&!r&&console.warn(`[assets] ${s}/${n.name} has no COLOR_0`),r){n.material=u0(),n.castShadow=!1,n.receiveShadow=!1,n.userData.glow=!0;return}let l=!!o;if(o?.only){l=!1;for(let h=n;h&&h!==t.parent;h=h.parent)o.only.includes(h.name)&&(l=!0)}l?(n.material=i.mat,Va.set(i.mat,i.depth),n.customDepthMaterial=i.depth):n.material=a||f0(),n.castShadow=!0,n.receiveShadow=!0}),t.position.set(0,0,0),t.updateMatrixWorld(!0),t}var g0=new Es;async function Ua(s=Ls){await Promise.all(s.map(e=>{if(Jo.has(e))return null;if(Fs.has(e))return Fs.get(e);let t=Cs(g0,e).then(o=>{Jo.set(e,m0(e,o.scene)),Fs.delete(e)});return Fs.set(e,t),t}))}function so(s){return Jo.has(s)}function $o(s){let e=Jo.get(s);if(!e)throw new Error(`[assets] "${s}" not loaded \u2014 call loadAssets() first`);let t=e.clone(!0);return t.traverse(o=>{o.isMesh&&Va.has(o.material)&&(o.customDepthMaterial=Va.get(o.material))}),t}function qa(s){let e=Jo.get(s);return e?new Vi().setFromObject(e):null}var b0=new qe,v0=new Qe,x0=new ut,w0=new I,y0=new I,Ht=new q,Ke=(s,e)=>{let t=Math.sin(s*127.1+e*311.7)*43758.5453;return t-Math.floor(t)};function xe(s,e,{p:t=[0,0,0],r:o=[0,0,0],s:i=[1,1,1],k:a=1,stone:n=0}={}){let r=s.index?s.toNonIndexed():s;r!==s&&s.dispose();for(let f of Object.keys(r.attributes))f!=="position"&&f!=="normal"&&r.deleteAttribute(f);r.applyMatrix4(b0.compose(w0.set(...t),v0.setFromEuler(x0.set(...o)),y0.set(...i))),r.attributes.normal||r.computeVertexNormals();let l=r.attributes.position.count,h=new Float32Array(l*3),c=new Float32Array(l);Ht.set(e).multiplyScalar(a);for(let f=0;f<l;f++)h[f*3]=Ht.r,h[f*3+1]=Ht.g,h[f*3+2]=Ht.b,c[f]=n;return r.setAttribute("color",new ye(h,3)),r.setAttribute("aStone",new ye(c,1)),r}function er(s,e=.016,t=1971212){let o=s.attributes.position,i=s.attributes.normal,a=o.count,n=m=>`${Math.round(o.getX(m)*500)},${Math.round(o.getY(m)*500)},${Math.round(o.getZ(m)*500)}`,r=new Map;for(let m=0;m<a;m++){let v=n(m),M=r.get(v);M||r.set(v,M=new I),M.x+=i.getX(m),M.y+=i.getY(m),M.z+=i.getZ(m)}for(let m of r.values())m.normalize();let l=new Float32Array(a*3),h=new Float32Array(a*3),c=new Float32Array(a*3),f=new Float32Array(a).fill(-1);Ht.set(t);for(let m=0;m<a;m+=3)for(let v=0;v<3;v++){let M=m+v,p=m+(v===0?0:3-v),b=r.get(n(M));l[p*3]=o.getX(M)+b.x*e,l[p*3+1]=o.getY(M)+b.y*e,l[p*3+2]=o.getZ(M)+b.z*e,h[p*3]=-b.x,h[p*3+1]=-b.y,h[p*3+2]=-b.z,c[p*3]=Ht.r,c[p*3+1]=Ht.g,c[p*3+2]=Ht.b}let u=new Be;u.setAttribute("position",new ye(l,3)),u.setAttribute("normal",new ye(h,3)),u.setAttribute("color",new ye(c,3)),u.setAttribute("aStone",new ye(f,1));let d=_e([s,u],!1);return u.dispose(),s.dispose(),d}var Ka=null;function So(){if(Ka)return Ka;let s=De({vertexColors:!0,rim:.35,spec:.35,softSpec:!0,sheen:.1}),e=s.onBeforeCompile;return s.onBeforeCompile=(t,o)=>{e(t,o),t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
attribute float aStone; varying float vKSt; varying vec3 vKP; varying vec3 vKN;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vKSt = aStone; vKP = position; vKN = objectNormal;`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
varying float vKSt; varying vec3 vKP; varying vec3 vKN;`+ot).replace("#include <color_fragment>",`#include <color_fragment>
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
#include <opaque_fragment>`)},s.customProgramCacheKey=()=>`kitlook-v1${Ne.low?"-lite":""}`,Ka=s}var Wt={plank:5913378,plank2:5124637,stringer:3811094,post:4861984,rope:8016432,ropeDk:6044964},Jn=24;function ei(s,e,t){let o=new xo(s);return xe(new Oo(o,Math.max(2,s.length*2),e,5,!1),t)}function E0(s,e,t){let o=new xo(s),i=Math.max(2,s.length*2),a=5,n=o.computeFrenetFrames(i,!1),r=new I,l=[],h=[];for(let f=0;f<=i;f++){let u=f/i,d=e(u);o.getPointAt(u,r);let m=[];for(let v=0;v<a;v++){let M=v/a*Math.PI*2,p=Math.cos(M),b=Math.sin(M),g=n.normals[f],w=n.binormals[f];m.push([r.x+d*(p*g.x+b*w.x),r.y+d*(p*g.y+b*w.y),r.z+d*(p*g.z+b*w.z)])}h.push(m)}for(let f=0;f<i;f++)for(let u=0;u<a;u++){let d=h[f][u],m=h[f][(u+1)%a],v=h[f+1][(u+1)%a],M=h[f+1][u];l.push(...d,...v,...M,...d,...m,...v)}let c=new Be;return c.setAttribute("position",new Re(l,3)),c.computeVertexNormals(),xe(c,t)}function M0(s,e,t,o,i,a=1){let n=[],l=Math.cos(o),h=Math.sin(o),c=(f,u,d)=>[t[0]+l*f-h*u,t[1]+h*f+l*u,t[2]+d];for(let f of[1,-1]){let u=[];for(let v=0;v<6;v++){let M=v/6,p=(v+1)/6,b=E=>e*.5*Math.sin(Math.PI*Math.min(1,E*1.08)**.85)*(1-.25*E),g=c(s*M,0,.025),w=c(s*p,0,.025),x=c(s*M,f*b(M),0),C=c(s*p,f*b(p),0);f>0?u.push(...g,...w,...C,...g,...C,...x):u.push(...g,...C,...w,...g,...x,...C)}let d=new Be;d.setAttribute("position",new Re(u,3)),d.computeVertexNormals();let m=f*(i>0?1:-1)>0;n.push(xe(d,m?5213998:3104546,{k:a}))}return n}function T0(s,e,t,o){let i=[],a=s,n=e+1,r=t+1,l=n-a;for(let d of[-.42,.42]){let m=[];for(let v=0;v<=Math.max(2,l);v++){let M=v/Math.max(2,l);m.push(new I(a+M*l,r-.12-.05*Math.sin(Math.PI*M)*Math.min(1,l/4),d))}i.push(ei(m,.055,Wt.stringer))}for(let d=0;d<l*3;d++){let m=Ke(o+d,3.1),v=Ke(o+d,7.7),M=Ke(o+d,1.3),p=a+(d+.5)/3,b=.05*Math.sin(Math.PI*(p-a)/l)*Math.min(1,l/4),g=1.12+M*.14;i.push(xe(new je(.28,.07,g),v<.3?Wt.plank2:Wt.plank,{p:[p+(m-.5)*.03,r-.04-b-v*.015,(M-.5)*.08],r:[(m-.5)*.03,(v-.5)*.1,(M-.5)*.04],k:.85+m*.3}))}let h=[a+.12];for(let d=a+3;d<n-1.5;d+=3)h.push(d);h.push(n-.12);let c=r+.92,f=r+.42;for(let d of h)i.push(xe(new Fe(.055,.07,c-r+.35,7),Wt.post,{p:[d,(c+r-.35)/2,-.56],r:[0,0,(Ke(d,2)-.5)*.06]})),i.push(xe(new Fe(.05,.065,f-r+.3,7),Wt.post,{p:[d,(f+r-.3)/2,.56],r:[0,0,(Ke(d,5)-.5)*.06]})),i.push(xe(new Ct(.075,.026,4,8),Wt.ropeDk,{p:[d,c-.08,-.56],r:[Math.PI/2,0,0]})),i.push(xe(new Ct(.07,.024,4,8),Wt.ropeDk,{p:[d,f-.06,.56],r:[Math.PI/2,0,0]}));let u=(d,m,v,M)=>{for(let p=0;p+1<h.length;p++){let b=h[p],g=h[p+1],w=g-b,x=v*Math.min(1.4,w/3),C=[];for(let E=0;E<=6;E++){let H=E/6;C.push(new I(b+H*w,m-.1-x*4*H*(1-H),d))}i.push(ei(C,M,Wt.rope));for(let E=Math.ceil(b+.6);E<g-.4;E+=1){let H=(E-b)/w,F=m-.1-x*4*H*(1-H);i.push(xe(new Fe(.014,.014,F-r+.02,3),Wt.ropeDk,{p:[E,(F+r-.02)/2,d]}))}}};return u(-.56,c,.2,.034),u(.56,f,.1,.03),i}function k0(){if(!so("rope_bridge_segment"))return;$o("rope_bridge_segment").traverse(e=>{e.isMesh&&!e.geometry.attributes.aKitBridge&&e.geometry.setAttribute("aKitBridge",new ye(new Float32Array(e.geometry.attributes.position.count),1))})}var S0={"1-1":[[77,80,9,11,3.7]]};function R0(s){let e=s.map,t=[];for(let a=0;a<e.h;a++){let n=0;for(;n<e.w;){if(!e.isOneWay(n,a)){n++;continue}let r=n;for(;n<e.w&&e.isOneWay(n,a);)n++;t.push({x0:r,x1:n-1,ty:a})}}let o=new Map;for(let a of t){let n=Math.floor((a.x0+a.x1+1)/2/Jn),r=o.get(n);r||o.set(n,r=[]),r.push(...T0(a.x0,a.x1,a.ty,a.x0*7.3+a.ty))}for(let[a,n,r,l,h]of S0[s.def?.id]??[]){let c=Math.floor((a+n)/2/Jn),f=o.get(c);if(!f)continue;[[a-.2,r-1.6,.6,1.56],[a+.35,r-.8,.33,1.62]].forEach(([d,m,v,M],p)=>{let b=l+7,g=v*Math.acosh(1+(b-m)/v),w=[],x=40;for(let C=0;C<=x;C++){let E=C/x,H=E<.5?-1:1,F=Math.abs(2*E-1)**1.6,P=H*g*F,z=m+v*(Math.cosh(P/v)-1),U=Math.max(0,z-l+1);w.push(new I(d+P+.18*Math.sin(z*.9+p*2)*Math.min(1,U/3),z,M+.1*(1-F)-Math.min(1.2,U*.15)))}f.push(E0(w,C=>.035+.015*Math.abs(2*C-1),p?4866344:4143652));for(let C=3;C<x-2;C++){let E=w[C];if(E.y>l-.2||Ke(h+C,p)<.3)continue;let H=C%2?1:-1,F=.36*(.7+.5*Ke(C,h+p)),P=(Ke(C*1.7,p+3)-.5)*1.22,z=H>0?-.55+P:Math.PI+.55+P,U=Ke(C*3,p)<.35?.82:1;f.push(...M0(F,F*.34,[E.x+H*.03,E.y-.02,E.z+.04],z,H,U))}});{let d=[],m=a+2.1;for(let v=0;v<=14;v++){let M=v/14,p=r+.1-1.1*Math.min(1,M*1.3),b=Math.max(0,M-.7)/.3;d.push(new I(m+.05*Math.sin(M*5)+.16*Math.sin(b*5.5),p+.16*(1-Math.cos(b*5.5)),1.5))}f.push(ei(d,.035,3813408))}}let i=new Pe;i.name="env-rope-bridges";for(let a of o.values()){let n=er(_e(a,!1),.014);for(let l of a)l.dispose();n.computeBoundingSphere();let r=new Ee(n,So());r.castShadow=!0,r.receiveShadow=!0,r.matrixAutoUpdate=!1,r.name="env-rope-bridge",i.add(r)}return{group:i,spans:t.length}}var js=null;function A0(){if(js)return js;let s=i=>{let a=new Lt;return[[0,.36],[.3,.02],[.11,.02],[.11,-.34],[-.11,-.34],[-.11,.02],[-.3,.02]].forEach(([r,l],h)=>{let c=r*i,f=(l-.01)*i+.01;h?a.lineTo(c,f):a.moveTo(c,f)}),a.closePath(),a},e=xe(new qt(s(1.2)),65280,{p:[.01,-.035,-.008]}),t=xe(new qt(s(1.16)),0,{p:[0,0,-.004]}),o=xe(new vs(s(.92),{depth:.02,bevelEnabled:!0,bevelThickness:.012,bevelSize:.012,bevelSegments:1}),16777215,{p:[0,0,-.02]});return js=_e([e,t,o],!1),e.dispose(),t.dispose(),o.dispose(),js}function C0(s){let e=new pt({vertexColors:!0});return e.color=s,e.onBeforeCompile=t=>{t.fragmentShader=t.fragmentShader.replace("#include <color_fragment>",`
  // jade inlay at 0.35-0.6 of the old neon (emissive pulse only), set in a dark carved groove
  // (early-b3) a deep jade inlay (#2d6b5e) with its pulse capped at 0.25 of the entity's glow; a pale chisel lip
  diffuseColor.rgb = vColor.r > 0.5 ? vec3(0.026, 0.147, 0.11) + diffuse * 0.1
    : vColor.g > 0.5 ? vec3(0.34, 0.33, 0.28) : vec3(0.02, 0.018, 0.014);`)},e.customProgramCacheKey=()=>"kit-inlay-v3",e}var Ia=new Map;function _0(s){if(Ia.has(s.uuid))return Ia.get(s.uuid);let e=s.index?s.toNonIndexed():s.clone();e.attributes.normal||e.computeVertexNormals(),e.computeBoundingBox();let t=e.boundingBox,o=(t.min.x+t.max.x)/2,i=(t.min.y+t.max.y)/2,a=(t.min.z+t.max.z)/2,n=(t.max.x-t.min.x)/2,r=(t.max.y-t.min.y)/2,l=(t.max.z-t.min.z)/2,h=e.attributes.position,c=e.attributes.color,f=h.count,u=new Float32Array(f*3),d=new Float32Array(f),m=new q(6964518),v=new q(4861722),M=new q(11836016),p=new q(9205078),b=new q(14065980);for(let g=0;g<f;g++){let w=(h.getX(g)-o)/n,x=(h.getY(g)-i)/r,C=(h.getZ(g)-a)/l,E=c?c.getX(g):.5,H=c?c.getY(g):.5,F=[Math.abs(w)>.82,Math.abs(x)>.82,Math.abs(C)>.82].filter(Boolean).length,P,z=1;F>=3?(P=b,z=2):E>.2&&E>H*1.6?P=Ke(w*3+C,x*3)<.5?m:v:P=Ht.copy(M).lerp(p,Ke(Math.round(w*4)+Math.round(C*4)*7,Math.round(x*4))).clone(),u[g*3]=P.r,u[g*3+1]=P.g,u[g*3+2]=P.b,d[g]=z}for(let g of Object.keys(e.attributes))g!=="position"&&g!=="normal"&&e.deleteAttribute(g);return e.setAttribute("color",new ye(u,3)),e.setAttribute("aStone",new ye(d,1)),e.computeBoundingSphere(),e.userData.persistent=!0,Ia.set(s.uuid,e),e}var H0=6.15,$n=5.05;function ht(s,e,t,o,i,a=2){let n=new Ms(s,e,t,a,o),r=n.attributes.position,l=new I,h=[];for(let c=0;c<3;c++)h.push({c:new I((Ke(i,c)<.5?-1:1)*s/2,(Ke(i+1,c)<.65?1:-1)*e/2,(Ke(i+2,c)<.7?1:-1)*t/2),r:.08+.09*Ke(i+3,c)});for(let c=0;c<r.count;c++){l.fromBufferAttribute(r,c);for(let f of h){let u=l.distanceTo(f.c);u<f.r&&l.multiplyScalar(1-(f.r-u)*.6/Math.max(.2,l.length()))}l.x+=(Ke(l.y*7+i,l.z*5)-.5)*.016,l.z+=(Ke(l.y*5+i,l.x*7)-.5)*.016,r.setXYZ(c,l.x,l.y,l.z)}return n.computeVertexNormals(),n}function Xn(s,e,t,o){let i=new Fe(s,e,t,10,1),a=i.attributes.position;for(let n=0;n<a.count;n++){let r=a.getX(n),l=a.getZ(n),h=a.getY(n),c=Math.atan2(l,r),f=1+(Ke(Math.round(c*10)+o,h>0?1:2)-.5)*.08;a.setXYZ(n,r*f,h+(Ke(Math.round(c*10),o)-.5)*.02,l*f)}return i.computeVertexNormals(),i}var z0={base:{stone:[10196096,9407096,10788231],plinth:[7172198,8092784,8750198],moss:3888432,mossLit:5663288,groove:2760213,gold:13935166,band:1,wood:4863011},wet:{stone:[8288362,7630690,8748912],plinth:[5592138,6249810,6775898],moss:2374956,mossLit:3428922,groove:1316114,gold:12095807,band:1,wood:3352348},gilded:{stone:[11573876,10784620,12100218],plinth:[8747620,9405548,9931634],moss:4872750,mossLit:6976568,groove:3810322,gold:15250506,band:2,wood:5913890}},Ya=new Map;function P0(s){if(Ya.has(s))return Ya.get(s);let e=z0[s],t=(c,f,u={})=>xe(c,f,{...u,stone:1}),o=[t(ht(1.95,.42,1.55,.06,11),e.plinth[0],{p:[.02,.21,0],r:[0,.04,0]}),t(ht(1.46,.42,1.22,.06,12),e.plinth[1],{p:[-.01,.62,.01],r:[0,-.05,.01]}),t(ht(1.02,.3,.9,.05,13),e.plinth[2],{p:[.01,.97,0],r:[0,.07,-.01]}),xe(new Te(.2,7,5),e.mossLit,{p:[-.62,.44,.5],s:[1.6,.4,1]}),xe(new Te(.15,7,5),e.moss,{p:[.55,.43,.56],s:[1.8,.36,.8]}),xe(new Te(.14,7,5),e.moss,{p:[.7,.44,-.4],s:[1.3,.4,1.4]}),xe(new Te(.12,6,5),e.mossLit,{p:[-.42,.85,.4],s:[1.5,.4,1]}),xe(new Te(.1,6,4),e.moss,{p:[.35,1.13,.3],s:[1.4,.38,1]}),xe(new Te(.1,6,5),e.moss,{p:[-.72,.3,.62],s:[.7,1.8,.25]})],i=H0-.62,a=1.12,n=i-a,r=6,l=n/r;for(let c=0;c<r;c++){let f=.31+(Ke(c,4)-.5)*.03;if(o.push(t(Xn(f,f+.012,l-.05,20+c),e.stone[c%3],{p:[0,a+l/2,0],r:[0,Ke(c,9)*3,0],k:.94+Ke(c,6)*.12})),o.push(xe(new Fe(f-.035,f-.035,.07,10),e.groove,{p:[0,a+l-.01,0]})),c===1||c===3||c===5){let u=a+l*.5;o.push(xe(new Fe(f+.006,f+.006,.05,10),e.groove,{p:[0,u+.13,0]})),o.push(xe(new Fe(f+.006,f+.006,.05,10),e.groove,{p:[0,u-.13,0]}));for(let d=0;d<7;d++){let m=-Math.PI/2+(d-3)*.42;o.push(xe(new je(.05,.13,.03),e.groove,{p:[Math.sin(m)*(f+.004),u,Math.cos(m)*(f+.004)],r:[0,m,d%2?.5:-.5]}))}}e.band===2&&c%2===0&&o.push(xe(new Fe(f+.012,f+.012,.045,12),e.gold,{p:[0,a+l-.04,0],stone:2})),a+=l}o.push(xe(new Fe(.328,.328,.06,14),e.gold,{p:[0,i-.42,0],stone:2})),o.push(t(Xn(.42,.32,.26,40),e.stone[0],{p:[0,i+.08,0]})),o.push(xe(new Fe(.4,.39,.06,14),e.gold,{p:[0,i+.23,0],stone:2})),o.push(xe(new Fe(.045,.045,1.45,6),e.wood,{p:[-.62,$n+.02,0],r:[0,0,Math.PI/2]})),o.push(xe(new Fe(.335,.335,.07,10),2893346,{p:[0,$n+.02,0]}));let h=er(_e(o,!1),.018,2757632);for(let c of o)c.dispose();return h.computeBoundingSphere(),h.userData.persistent=!0,Ya.set(s,h),h}var Qn={base:{face:10196096,cap:9407096,foot:7172198,moss:6257210,mossDk:4479020},wet:{face:8288874,cap:7630946,foot:5592138,moss:4086326,mossDk:2900520},gilded:{face:11048826,cap:10259310,foot:8024158,moss:6257210,mossDk:4479020}},Ja=new Map;function D0(s){if(Ja.has(s))return Ja.get(s);let e=Qn[s]??Qn.base,t=(a,n,r={})=>xe(a,n,{...r,stone:1}),o=[t(ht(1.05,1.3,.28,.06,31,1),e.face,{p:[0,.8,0],r:[0,0,.03]}),t(ht(1.22,.2,.42,.05,32,1),e.foot,{p:[0,.1,0],r:[0,.02,0]}),t(ht(1.2,.15,.4,.04,33,1),e.cap,{p:[.03,1.52,.01],r:[0,-.03,.035]}),xe(new Te(.2,7,5),e.moss,{p:[-.33,1.6,.06],s:[1.5,.42,1.05]}),xe(new Te(.14,7,5),e.mossDk,{p:[.3,1.6,-.06],s:[1.4,.38,1.2]}),xe(new Te(.09,6,4),e.moss,{p:[-.52,1.42,.16],s:[.6,1.6,.3]}),xe(new Te(.12,6,4),e.mossDk,{p:[.48,.24,.18],s:[1.4,.5,.8]})],i=_e(o,!1);for(let a of o)a.dispose();return i.computeBoundingSphere(),i.userData.persistent=!0,Ja.set(s,i),i}var $a=new Map,Xa=new Map;function F0(s){if(Xa.has(s))return Xa.get(s);let e=(i,a,n={})=>xe(i,a,{...n,stone:1}),t=[];for(let i=0;i<s;i++){let a=i+.5,n=Ke(i,s*3.1);t.push(e(ht(.97,.47,1.25,.07,60+i*3+s,1),n<.5?11836020:10849900,{p:[a,-.31,0],r:[0,0,(n-.5)*.03]})),t.push(xe(ht(.99,.13,1.29,.05,90+i,1),5665327,{p:[a,-.07,.01]})),t.push(xe(new Te(.15,7,5),4876844,{p:[a-.25+n*.4,-.12,.6],s:[1.5,.55,.5]})),t.push(xe(new Te(.19,8,5,0,Math.PI*2,Math.PI/2,Math.PI/2),4151850,{p:[a+(i%2?.12:-.1),-.54,.05],s:[1.5,.7,1.8]})),t.push(xe(new Fe(.014,.03,i%2?.34:.22,5),6178352,{p:[a+(i%2?.3:-.28),i%2?-.7:-.64,.3],r:[0,0,i%2?.2:-.16]}))}let o=_e(t,!1);for(let i of t)i.dispose();return o.computeBoundingSphere(),o.userData.persistent=!0,Xa.set(s,o),o}function L0(s){if($a.has(s))return $a.get(s);let e=[],t=(n,r,l,h,c,f,u)=>{let d=Math.hypot(l-n,h-r)+c;e.push(xe(new Ye(d,c),u,{p:[(n+l)/2,(r+h)/2,f],r:[0,0,Math.atan2(h-r,l-n)]}))},o=[[-.2,-.08],[.2,-.08],[.2,.08],[-.05,.08],[-.05,-.01],[.08,-.01]],i=[[-.18,.09],[.18,.09],[.18,-.09],[-.1,-.09],[-.1,.03],[.09,.03],[.09,-.03]];for(let n=0;n<s;n++){let r=n+.5,l=-.3,h=n%2?i:o,c=Ke(n,s)<.5?1:-1;for(let f=0;f+1<h.length;f++){let[u,d]=h[f],[m,v]=h[f+1];t(r+u*c,l+d,r+m*c,l+v,.075,.641,0),t(r+u*c,l+d,r+m*c,l+v,.022,.646,16711680)}}let a=_e(e,!1);for(let n of e)n.dispose();return a.userData.persistent=!0,$a.set(s,a),a}var Qa=null;function G0(){if(Qa)return Qa;let s=new pt({vertexColors:!0});return s.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace("#include <color_fragment>",`
  diffuseColor.rgb = vColor.r > 0.5 ? vec3(0.176, 0.42, 0.37) * 0.55 + vec3(0.08, 0.3, 0.22) * 0.25 : vec3(0.075, 0.13, 0.12) * 0.55;`)},s.customProgramCacheKey=()=>"kit-rune-v1",Qa=s}var Zn={base:{a:9407096,b:10196096,c:8354668,dk:6118224},wet:{a:7762018,b:8551532,c:6972760,dk:4867903},gilded:{a:10784620,b:11573876,c:9403486,dk:6969924}},Za=new Map;function j0(s){if(Za.has(s))return Za.get(s);let e=Zn[s]??Zn.base,t=6257210,o=4544812,i=1709586,a=723978,n=(h,c,f={})=>xe(h,c,{...f,stone:1}),r=[n(ht(1.14,.78,.86,.06,51,1),e.a,{p:[0,.62,-.02],r:[0,0,.02]}),n(ht(.96,.5,.8,.06,52,1),e.b,{p:[0,1.1,.04],r:[0,0,-.03]}),n(ht(1.18,.2,.46,.05,53,1),e.c,{p:[0,1.33,.26],r:[.14,0,.02]}),n(ht(.84,.2,.38,.04,54,1),e.dk,{p:[0,.85,.32]}),n(ht(.34,.52,.44,.05,55,1),e.c,{p:[-.68,.64,.04],r:[0,0,.1]}),n(ht(.34,.52,.44,.05,56,1),e.c,{p:[.68,.64,.04],r:[0,0,-.1]}),n(ht(.4,.34,.46,.05,57,1),e.dk,{p:[-.72,.17,.2],r:[0,.1,0]}),n(ht(.4,.34,.46,.05,58,1),e.dk,{p:[.72,.17,.2],r:[0,-.1,0]}),xe(new je(.3,.19,.08),a,{p:[-.24,1.13,.43],r:[0,0,-.12]}),xe(new je(.3,.19,.08),a,{p:[.24,1.13,.43],r:[0,0,.12]}),xe(new je(.09,.2,.08),13221276,{p:[-.28,.98,.47]}),xe(new je(.09,.2,.08),13221276,{p:[.28,.98,.47]}),xe(new je(1,.035,.03),i,{p:[0,.76,.415]}),xe(new je(1,.035,.03),i,{p:[0,.46,.415]}),xe(new Te(.22,6,4),t,{p:[-.26,1.36,.02],s:[1.5,.45,1.2]}),xe(new Te(.17,6,4),o,{p:[.3,1.36,-.16],s:[1.5,.5,1.3]}),xe(new Te(.13,6,4),t,{p:[-.7,.92,0],s:[1.3,.45,1.3]}),xe(new Te(.1,6,4),o,{p:[.52,1.02,.3],s:[.7,1.5,.3]})];for(let h=0;h<6;h++){let c=-.4+h*.16;r.push(xe(new je(.035,.18,.03),i,{p:[c,.61,.415],r:[0,0,h%2?.45:-.45]}))}let l=_e(r,!1);for(let h of r)h.dispose();return l.computeVertexNormals(),l.computeBoundingSphere(),l.userData.persistent=!0,Za.set(s,l),l}var ko=null;function W0(){if(ko)return ko;let s=[],e=(t,o,i,a)=>{let n=xe(t,16777215,a),r=n.attributes.position.count,l=new Float32Array(r*2),h=t.attributes?.uv;for(let c=0;c<r;c++)l[c*2]=o,l[c*2+1]=i;if(n.setAttribute("aCard",new ye(l,2)),o){let c=new Float32Array(r*2),f=n.attributes.position;for(let u=0;u<r;u++)c[u*2]=(f.getX(u)-a.p[0])/a.s[0]+.5,c[u*2+1]=(f.getY(u)-a.p[1])/a.s[1]+.5;n.setAttribute("uv",new ye(c,2))}else n.setAttribute("uv",new ye(new Float32Array(r*2),2));s.push(n)};e(new je(.17,.08,.04),0,1,{p:[-.24,1.13,.465],r:[0,0,-.12]}),e(new je(.17,.08,.04),0,1,{p:[.24,1.13,.465],r:[0,0,.12]}),e(new je(.06,.14,.02),0,.45,{p:[0,.61,.425]}),e(new Ye(1,1),1,1,{p:[-.24,1.13,.5],s:[.62,.42,1]}),e(new Ye(1,1),1,1,{p:[.24,1.13,.5],s:[.62,.42,1]}),ko=_e(s,!1);for(let t of s)t.dispose();return ko.computeBoundingSphere(),ko.userData.persistent=!0,ko}function B0(s){return new Ae({uniforms:{uCol:{value:s}},vertexShader:`attribute vec2 aCard; varying vec2 vC; varying vec2 vUv2;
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
      }`,transparent:!0,depthWrite:!1,blending:vt})}function tr({scene:s,level:e}){k0();let t=R0(e);t.spans&&s.add(t.group);let o=e.def?.id==="1-3"?"wet":e.def?.id==="1-4"?"gilded":"base",i=new WeakSet,a=()=>{let n=0;return s.traverse(r=>{if(!r.isMesh||i.has(r))return;if(r.geometry?.attributes?.aKitBridge){r.visible=!1,i.add(r),n++;return}let l=r.material?.userData?.stoneVariant;if(l==="tablet"){i.add(r),r.geometry=D0(o),r.material=So();for(let u of r.children)u.userData.isOutline&&(u.geometry=r.geometry);let c=r.parent,f=c?.children.find(u=>u.isMesh&&u!==r&&u.material?.isMeshBasicMaterial);if(f&&!f.userData.kitCarved){let u=new Ee(A0(),C0(f.material.color));u.position.copy(f.position),u.position.z=.156,u.rotation.copy(f.rotation),u.userData.noOutline=!0,u.name="kit-carved-arrow",c.add(u),f.visible=!1,f.userData.kitCarved=!0,n++}return}if(l==="slab"){i.add(r);for(let c of r.parent?.children??[])if(c.isMesh&&c.material?.isMeshBasicMaterial&&!c.userData.kitRune){c.geometry.computeBoundingBox();let f=c.geometry.boundingBox,u=Math.round(f.max.x-f.min.x+.5);if(u>0&&(c.geometry=L0(u),c.material=G0()),u>0&&!r.userData.kitPlat){r.userData.kitPlat=!0,r.geometry=F0(u),r.material=So();for(let d of r.children)d.userData.isOutline&&(d.geometry=r.geometry)}else c.material.color.set(L.glyphGlow).multiplyScalar(.36).add(Ht.set(725519));c.userData.kitRune=!0}return}if(!r.userData.kitGuard&&r.children.length>=2){let c=r.children.filter(d=>d.isMesh&&d.material?.isMeshBasicMaterial),f=c.find(d=>d.material.color.getHex()===1314314&&d.visible===!1),u=c.find(d=>d!==f);if(f&&u){i.add(r),r.userData.kitGuard=!0,r.geometry=j0(o),r.material=So();for(let d of r.children)d.userData.isOutline&&(d.geometry=r.geometry);u.geometry=W0(),u.material=B0(u.material.color),u.renderOrder=3,n++;return}}if((r.material?.customProgramCacheKey?.()??"").startsWith("liana-rope")&&!r.material.userData.kitHemp){let c=r.material,f=c.onBeforeCompile,u=c.customProgramCacheKey;c.onBeforeCompile=(d,m)=>{f.call(c,d,m);let v=d.uniforms.uRopeCol?.value;v&&(v[0].set(8019258),v[1].set(9071170),v[2].set(7032367))},c.customProgramCacheKey=()=>u.call(c)+"-hemp",c.userData.kitHemp=!0,c.needsUpdate=!0,i.add(r),n++;return}if(r.name==="Relic"&&r.parent?.name==="relic_block"&&!r.userData.kitRelic){r.geometry=_0(r.geometry),r.material=So(),r.userData.kitRelic=!0,i.add(r),n++;return}if(r.geometry?.parameters?.width===3&&r.geometry.parameters.height===22&&r.material?.blending===vt){i.add(r);let c=r.parent?.children.find(f=>f.isMesh&&f.material?.vertexColors&&f.geometry?.userData?.persistent&&!f.userData.kitTotem);if(c){let f=P0(o);c.geometry=f,c.material=So();for(let u of c.children)u.userData.isOutline&&(u.visible=!1);c.userData.kitTotem=!0,n++}}}),n};return{group:t.spans?t.group:null,pass:a,dispose(){t.spans&&(s.remove(t.group),t.group.traverse(n=>n.geometry?.dispose()))}}}var ti=`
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
}`,ar=`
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
#endif`,ir={uMSeed:{value:0}},O0={camp:17.3,"1-2":29.1,"1-3":41.7,"1-4":53.9};function nr(s){ir.uMSeed.value=O0[s]??0}var rr=()=>({uMSeed:ir.uMSeed,uMStoneCool:{value:new q(7306874)},uMStoneWarm:{value:new q(8748910)},uMStoneDark:{value:new q(5463639)},uMStoneSlate:{value:new q(6714223)},uMJoint:{value:new q(2760213)},uMMossDk:{value:new q(2771502)},uMMossLit:{value:new q(5470778)},uMRoot:{value:new q(4143665)},uMAlgae:{value:new q(2046502)},uMLichen:{value:new q(12171412)}});var lr=`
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
}`,N0=`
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
}`,V0=`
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
}`,U0=`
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
}`,q0=`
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
}`,K0=`
varying vec2 vUv;
#include <fog_pars_vertex>
void main() {
  vUv = uv * 2.0 - 1.0;
  vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
  gl_Position = projectionMatrix * mvPosition;
  #include <fog_vertex>
}`,I0=`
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
}`;function Y0(s){return function(){s|=0,s=s+1831565813|0;let e=Math.imul(s^s>>>15,1|s);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function J0(s,e,t){let a=[],n=[],r=[];for(let h=0;h<=48;h++){let c=h/48,f=c*1.03;for(let u=0;u<=12;u++){let d=u/12,m=2*d-1,v=m*.5*s*(1+.14*f),M=-f*e,p=t*Math.sqrt(f)+.18*s*.5*(1-m*m)*(.4+.6*Math.min(1,f*3));a.push(v,M,p),n.push(d,1-c)}}for(let h=0;h<48;h++)for(let c=0;c<12;c++){let f=h*13+c,u=f+1,d=f+12+1,m=d+1;r.push(f,d,u,u,d,m)}let l=new Be;return l.setAttribute("position",new Re(a,3)),l.setAttribute("uv",new Re(n,2)),l.setIndex(r),l.computeVertexNormals(),l}function cr({width:s=2.2,height:e=8,position:t=new I,facing:o=new I(0,0,1),seed:i=1,foamDetail:a=2}={}){let n=Y0(i*7919+3),r=new Pe;r.name="waterfall",r.position.copy(t);let l=o.clone();l.y=0,l.lengthSq()<1e-6&&l.set(0,0,1),l.normalize(),r.quaternion.setFromUnitVectors(new I(0,0,1),l);let h=Math.min(1.2,.18*e+.2),c={value:0},f=()=>dt.clone(Kt.fog),u=new Ae({name:"PetalwindWaterfall",uniforms:{...f(),uTime:c,uSize:{value:new He(s,e)},uCyan:{value:new q(L.waterMid).lerp(new q(L.waterShallow),.35)},uDeep:{value:new q(L.waterDeep).lerp(new q(L.waterMid),.35)},uShallow:{value:new q(L.waterShallow)},uWhite:{value:new q(L.waterFoam)}},vertexShader:N0,fragmentShader:V0,side:$e,fog:!0}),d=new Ee(J0(s,e,h),u);d.name="waterfallRibbon",r.add(d);let m=[],v=Math.max(4,Math.round(s/.38));for(let N=0;N<v;N++){let re=v===1?.5:N/(v-1),ne=(re-.5)*s*.98,A=.26+.1*n()+.08*(1-Math.abs(re-.5)*2);m.push({p:[ne,.02+.05*n(),.12+.08*n()],s:[A*1.15,A*.8,A],anim:[n()*6.28,2+n()*1.5,0,0]})}let M=h+.05,p=Math.max(7,Math.round(s*4.5));for(let N=0;N<p;N++){let re=N/p*Math.PI*2+n()*.5,ne=(.35+.35*n())*s*.55,A=(.34+.3*n())*Math.min(1.4,.55+s*.25);m.push({p:[Math.cos(re)*ne*1.2,-e+.05+.1*n(),M+Math.sin(re)*ne*.6],s:[A,A*.9,A],anim:[n()*6.28,1.6+n()*1.4,1,1]})}m.push({p:[0,-e+.1,M],s:[s*.38,s*.3,s*.32],anim:[0,1.8,1,.6]});let b=Math.max(5,Math.round(s*3));for(let N=0;N<b;N++){let re=(.22+.2*n())*Math.min(1.4,.55+s*.25);m.push({p:[(n()-.5)*s*.9,-e+.25,M+(n()-.3)*.5],s:[re,re,re],anim:[N/b+n()*.1,.45+n()*.25,2,.9+n()*.8]})}let g=new Ii(1,a),w=new Float32Array(m.length*4);m.forEach((N,re)=>w.set(N.anim,re*4)),g.setAttribute("aAnim",new gs(w,4));let x=new Ae({name:"PetalwindFoamPuffs",uniforms:{...f(),uTime:c,uSunDirView:Ce.uSunDirView,uLit:{value:new q(L.waterFoam)},uShade:{value:new q(L.cloudShade).lerp(new q(L.waterShallow),.35)},uRimCol:{value:new q(L.cloudRim)}},vertexShader:U0,fragmentShader:q0,fog:!0}),C=new et(g,x,m.length);C.name="waterfallFoam";let E=new qe,H=new Qe;m.forEach((N,re)=>{E.compose(new I(...N.p),H,new I(...N.s)),C.setMatrixAt(re,E)}),C.instanceMatrix.needsUpdate=!0,C.computeBoundingSphere(),C.boundingSphere.radius+=2.5,r.add(C);let F=s*1.25+.6,P=new Ye(F*2,F*2);P.rotateX(-Math.PI/2);let z=new Ae({name:"PetalwindSplash",uniforms:{...f(),uTime:c,uFoam:{value:new q(L.waterFoam)},uTint:{value:new q(L.caustic)}},vertexShader:K0,fragmentShader:I0,fog:!0,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4}),U=new Ee(P,z);return U.name="waterfallSplash",U.position.set(0,-e+.1,M),r.add(U),{group:r,update(N){c.value=N}}}var hr=["fog_pars_vertex","fog_vertex","fog_pars_fragment","fog_fragment"],Ro=null;function fr(s={}){let e=s.waterY??-3.2,t=(s.sun??mt).clone().normalize();if(!Ro){Ro={};for(let i of hr)Ro[i]=St[i]}let o=`
#define JF_BASE_Y ${e.toFixed(3)}
#define JF_FALL ${(s.falloff??.075).toFixed(4)}
#define JF_TOP ${(s.top??.5).toFixed(3)}
#define JF_MAX ${(s.max??.93).toFixed(3)}
#define JF_WARM ${(s.warm??.85).toFixed(3)}
#define JF_SUN vec3(${t.x.toFixed(4)}, ${t.y.toFixed(4)}, ${t.z.toFixed(4)})
#define JF_WARM_COL ${ja(Ga(s.warmCol??ke.fogWarm))}
#define JF_MID_COL ${ja(Ga(s.midCol??ke.fogMid))}
#define JF_COOL_NEAR ${(s.coolRange?.[0]??45).toFixed(1)}
#define JF_COOL_FAR ${(s.coolRange?.[1]??150).toFixed(1)}
`;return St.fog_pars_vertex=`
#ifdef USE_FOG
  varying float vFogDepth;
  varying vec3 vFogWorld;
#endif`,St.fog_vertex=`
#ifdef USE_FOG
  vFogDepth = - mvPosition.z;
  vFogWorld = transpose(mat3(viewMatrix)) * (mvPosition.xyz - viewMatrix[3].xyz);
#endif`,St.fog_pars_fragment=`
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
#endif`,St.fog_fragment=`
#ifdef USE_FOG
  gl_FragColor.rgb = mix(gl_FragColor.rgb, jfColor(vFogWorld), jfAmount(vFogWorld, vFogDepth));
#endif`,{uninstall:oi}}function oi(){if(Ro){for(let s of hr)St[s]=Ro[s];Ro=null}}var $0=`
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
}`,X0=`
uniform vec3 uZenith, uMid, uHorizon, uWarm, uWarmHi, uCoolLo, uCoolHi, uSunCore, uSunGlow, uCloudLit, uCloudShade;
uniform vec3 uSun;
uniform float uTime, uClouds, uRidge, uSunCone;
varying vec3 vDir;
#include <fog_pars_fragment>
${ot}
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
}`;function ur(s={}){let e=a=>new q(a),t=dt.merge([Kt.fog,{uZenith:{value:e(ke.skyZenith)},uMid:{value:e(ke.skyMid)},uHorizon:{value:e(ke.skyHorizon)},uWarm:{value:e(ke.skyWarm)},uWarmHi:{value:e(ke.skyWarmHi)},uCoolLo:{value:e(ke.skyCoolLo)},uCoolHi:{value:e(ke.skyCoolHi)},uSunCore:{value:e(ke.sunCore)},uSunGlow:{value:e(ke.sunGlow)},uCloudLit:{value:e(ke.cloudLit)},uCloudShade:{value:e(ke.cloudShade)},uSun:{value:(s.sun??mt).clone()},uClouds:{value:s.clouds??1},uRidge:{value:s.ridge??1},uSunCone:{value:0}}]);t.uTime=Ce.uTime;let o=new Ae({name:"JungleSky",uniforms:t,vertexShader:$0,fragmentShader:X0,side:vo,depthWrite:!1,fog:!0}),i=new Ee(new Te(500,40,20),o);return i.name="env-sky",i.renderOrder=1e3,i.frustumCulled=!1,i.matrixAutoUpdate=!1,{mesh:i,uniforms:t,dispose(){i.geometry.dispose(),o.dispose()}}}var Ws=20,si=20,Bs=8,Q0=`
varying vec3 vWPos;
#include <fog_pars_vertex>
void main() {
  vec4 world = modelMatrix * vec4(position, 1.0);
  vWPos = world.xyz;
  vec4 mvPosition = viewMatrix * world;
  gl_Position = projectionMatrix * mvPosition;
  #include <fog_vertex>
}`,Z0=`
#define MAX_BOX ${Ws}
#define MAX_CIRC ${si}
#define MAX_POOLS ${Bs}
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
${ot}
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
}`;function pr(s={}){let e=s.waterY??-3.2,t=s.zNear??6,o=s.zFar??-560,i=s.width??1200,a=new Ye(i,t-o,4,8);a.rotateX(-Math.PI/2),a.translate(0,0,(t+o)/2);let n=x=>new q(x),r=[],l=[];for(let x=0;x<Ws;x++)r.push(new kt(1e5,1e5,1e5,1e5));for(let x=0;x<si;x++)l.push(new kt(1e5,1e5,.1,0));let h=dt.merge([Kt.fog,{uBoxes:{value:[]},uCircs:{value:[]},uNBox:{value:0},uNCirc:{value:0},uPools:{value:[]},uNPools:{value:0},uDeep:{value:n(ke.waterDeep)},uMid:{value:n(ke.waterMid)},uShallow:{value:n(ke.waterShallow)},uReflCanopy:{value:n(ke.waterReflCanopy)},uReflMist:{value:n(ke.waterReflMist)},uFoam:{value:n(ke.foam)},uSunGlow:{value:n(ke.sunGlow)},uSunCore:{value:n(ke.sunCore)},uWarmSky:{value:n(14673586)},uSun:{value:mt.clone()},uDetail:{value:s.tier==="low"?.6:1},uLowMist:{value:s.lowMist??.3},uMistCool:{value:n(ke.waterMist??ke.mistCool)},uMistWarm:{value:n(14281924)},uBoxR:{value:[]}}]);h.uTime=Ce.uTime,h.uBoxes.value=r;let c=new Array(Ws).fill(.3);h.uBoxR.value=c,h.uCircs.value=l;let f=[];for(let x=0;x<Bs;x++)f.push(new kt(1e5,1e5,1,0));h.uPools.value=f;let u=[],d=new Ae({name:"JungleWater",uniforms:h,vertexShader:Q0,fragmentShader:Z0,fog:!0,defines:s.tier==="low"?{WATER_LITE:1}:{}}),m=new Ee(a,d);m.name="env-water",m.position.y=e,m.frustumCulled=!1;let v=[],M=[],p=s.tier==="low"?10:Ws,b=s.tier==="low"?10:si,g=NaN,w={mesh:m,material:d,addShoreBox(x,C,E,H,F=.3){v.push({x0:x,z0:C,x1:E,z1:H,r:F,cx:(x+E)/2}),g=NaN},addShoreCircle(x,C,E,H=0){M.push({x,z:C,r:E,kind:H,cx:x}),g=NaN},setPools(x){u=x.slice(),g=NaN},visiblePools:[],update(x){if(m.position.x=Math.round(x/4)*4,Math.abs(x-g)<1)return;g=x;let C=u.filter(z=>Math.abs(z.x-x)<40+Math.max(0,-z.z)*.75).sort((z,U)=>Math.abs(z.x-x)-Math.abs(U.x-x)).slice(0,Bs);for(let z=0;z<Bs;z++){let U=C[z];U?f[z].set(U.x,U.z,U.w,U.i):f[z].set(1e5,1e5,1,0)}h.uNPools.value=C.length,w.visiblePools=C;let E=(z,U,N)=>U>x-26-Math.max(0,-N)*.75&&z<x+26+Math.max(0,-N)*.75,H=(z,U)=>Math.abs(z.cx-x)-Math.abs(U.cx-x),F=v.filter(z=>E(z.x0,z.x1,z.z1)).sort(H).slice(0,p);F.forEach((z,U)=>{r[U].set(z.x0,z.z0,z.x1,z.z1),c[U]=z.r}),h.uNBox.value=F.length;let P=M.filter(z=>E(z.x-z.r,z.x+z.r,z.z)).sort(H).slice(0,b);P.forEach((z,U)=>l[U].set(z.x,z.z,z.r,z.kind)),h.uNCirc.value=P.length},dispose(){a.dispose(),d.dispose()}};return w}var Rt=s=>new q(s);function Ns(s,e){let t=s.attributes.position,o=new Float32Array(t.count*3),i=new q;for(let a=0;a<t.count;a++)e(t.getX(a),t.getY(a),t.getZ(a),i),o[a*3]=i.r,o[a*3+1]=i.g,o[a*3+2]=i.b;return s.setAttribute("color",new ye(o,3)),s}function ec(){let t=[0,.02,0],o=[],i=[],a=[];for(let f=0;f<=18;f++){let u=.225+f/18*(Math.PI*2-.45);i.push([Math.cos(u)*.62,.015,Math.sin(u)*.62]),a.push([Math.cos(u),.05+.02*Math.sin(u*5),Math.sin(u)])}for(let f of i)t.push(...f);for(let f of a)t.push(...f);let n=19;for(let f=0;f<18;f++){o.push(0,1+f+1,1+f);let u=1+f,d=1+f+1,m=1+n+f,v=1+n+f+1;o.push(u,d,m,d,v,m)}let r=new Be;r.setAttribute("position",new Re(t,3)),r.setIndex(o),r.computeVertexNormals();let l=Rt(1325602),h=Rt(2841134),c=Rt(5603124);return Ns(r.toNonIndexed(),(f,u,d,m)=>{let v=Math.hypot(f,d),M=Math.atan2(d,f),p=Math.pow(Math.abs(Math.cos(M*4.5)),12);m.copy(h).lerp(c,Math.min(1,v*.8)).lerp(l,p*.35+(v<.1?.5:0))})}function tc(){let s=[],e=new Te(.2,6,4,0,Math.PI*2,0,Math.PI/2);e.scale(.55,1.5,1),e.translate(0,0,.12);for(let r=0;r<2;r++){let l=r?6:8;for(let h=0;h<l;h++){let c=e.clone();c.rotateX(r?-.35:-.9),c.rotateY(h/l*Math.PI*2+r*.3),r&&c.scale(.8,.9,.8),s.push(c.toNonIndexed())}}let t=new Te(.07,6,4);t.translate(0,.08,0),s.push(t.toNonIndexed());for(let r of s)for(let l of Object.keys(r.attributes))l!=="position"&&l!=="normal"&&r.deleteAttribute(l);let o=_e(s,!1),i=Rt(L.flowerMagenta),a=Rt(L.flowerWhite),n=Rt(L.flowerYellow);return Ns(o,(r,l,h,c)=>{Math.hypot(r,h)<.075&&l>.04?c.copy(n):c.copy(a).lerp(i,we.clamp(l/.3,0,1)*.85)})}function oc(){let s=new Lt;s.moveTo(0,0),s.bezierCurveTo(.25,.22,.7,.2,1,0),s.bezierCurveTo(.7,-.2,.25,-.22,0,0);let e=new qt(s,5);return e.rotateX(-Math.PI/2),e.translate(-.5,.01,0),e.computeVertexNormals(),Ns(e.toNonIndexed(),(t,o,i,a)=>a.setRGB(1,1,1).multiplyScalar(.85+.15*(t+.5)))}function sc(){let s=[],e=eo(5);for(let n=0;n<9;n++){let r=1.1+e()*1.3,l=.07+e()*.04,h=new Ye(l,r,1,4);h.translate(0,r/2,0);let c=h.attributes.position,f=(e()-.3)*.5;for(let u=0;u<c.count;u++){let d=c.getY(u)/r;c.setX(u,c.getX(u)*(1-d*.9)+f*d*d*r*.5)}h.rotateY(e()*Math.PI),h.translate((e()-.5)*.5,0,(e()-.5)*.4),h.computeVertexNormals(),s.push(h.toNonIndexed())}for(let n of s)for(let r of Object.keys(n.attributes))r!=="position"&&r!=="normal"&&n.deleteAttribute(r);let t=_e(s,!1),o=Rt(1853994),i=Rt(5016116),a=Rt(13157482);return Ns(t,(n,r,l,h)=>{let c=Math.min(1,r/2.2);h.copy(o).lerp(i,Math.min(1,c*2)).lerp(a,Math.max(0,c-.55)*1.6)})}function Os(s,{amp:e=.05,drift:t=0}={}){let o=De(s),i=o.onBeforeCompile;o.onBeforeCompile=n=>{i(n),n.uniforms.uTime=Ce.uTime,n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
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
gl_Position = projectionMatrix * mvPosition;`)};let a=o.customProgramCacheKey();return o.customProgramCacheKey=()=>`${a}-sway-${e}-${t}`,o}function dr(s){let e=s.waterY??-3.2,t=s.tier??"high",o=eo(s.seed??11),i=new Pe;i.name="env-water-dressing";let a=t==="low"?.45:t==="med"?.75:1,n=new qe,r=new Qe,l=new ut,h=new I,c=new I,f=(E,H,F=.4)=>s.boxes.some(P=>E>P.x0-F&&E<P.x1+F&&H>P.z0-F&&H<P.z1+F)||s.circles.some(P=>Math.hypot(E-P.x,H-P.z)<P.r+F+(P.kind?2.5:0)),u=[],d=[],m=Math.round((s.xMax-s.xMin)/9*a),v=[...s.boxes.map(E=>({x:E.x0+o()*(E.x1-E.x0),z:E.z0-1.2-o()*1.5})),...s.circles.filter(E=>!E.kind).map(E=>({x:E.x+(o()-.5)*E.r*2,z:E.z+E.r+.8}))];for(let E=0;E<m;E++){let H=v.length&&o()<.7?v[Math.floor(o()*v.length)]:null,F=H?H.x:s.xMin+o()*(s.xMax-s.xMin),P=H?H.z:-4-Math.pow(o(),1.4)*26,z=3+Math.floor(o()*9);for(let U=0;U<z;U++){let N=F+(o()-.5)*3.2,re=P+(o()-.5)*2.2;if(f(N,re))continue;let ne=.28+Math.pow(o(),2)*.55;u.push({x:N,z:re,s:ne,ry:o()*Math.PI*2}),o()<.12&&d.push({x:N+.05,z:re,s:.8+o()*.5})}}let M=new et(ec(),Os({vertexColors:!0,rim:.12,sheen:.18,spec:.1},{amp:0,drift:.02}),u.length),p=[16777215,14213320,12108968,13215114,10464908].map(Rt);if(u.forEach((E,H)=>{l.set((o()-.5)*.06,E.ry,(o()-.5)*.06),r.setFromEuler(l),n.compose(c.set(E.x,e+.01+H*4e-4,E.z),r,h.set(E.s,E.s,E.s)),M.setMatrixAt(H,n),M.setColorAt(H,p[o()<.5?0:1+Math.floor(o()*4)])}),M.receiveShadow=!0,i.add(M),d.length){let E=new et(tc(),Os({vertexColors:!0,rim:.7,sheen:.1,emissive:3803680,emissiveIntensity:.25},{amp:0,drift:.02}),d.length);d.forEach((H,F)=>{l.set(0,o()*6.28,0),r.setFromEuler(l),n.compose(c.set(H.x,e+.03,H.z),r,h.setScalar(H.s)),E.setMatrixAt(F,n)}),i.add(E)}let b=Math.round((s.xMax-s.xMin)*1.4*a),g=[14263361,12083502,10274122,7313978,14729312].map(Rt),w=new et(oc(),Os({vertexColors:!0,rim:.3,sheen:.2},{amp:0,drift:.35}),b),x=0;for(let E=0;E<b;E++){let H=s.xMin+o()*(s.xMax-s.xMin),F=-3.2-Math.pow(o(),1.2)*30;if(f(H,F,.2))continue;l.set(0,o()*Math.PI*2,0),r.setFromEuler(l);let P=.18+o()*.22;n.compose(c.set(H,e+.012,F),r,h.set(P,P,P)),w.setMatrixAt(x,n),w.setColorAt(x,g[Math.floor(o()*g.length)]),x++}w.count=x,i.add(w);let C=[];for(let E of s.boxes){let H=Math.max(1,Math.round((E.x1-E.x0)*.5*a));for(let F=0;F<H;F++)o()<.8&&C.push({x:E.x0+o()*(E.x1-E.x0),z:E.z0-.35-o()*.7,s:.6+o()*.6})}for(let E of s.circles){if(E.kind)continue;let H=Math.round(2*a+o()*2);for(let F=0;F<H;F++){let P=o()*Math.PI*2;C.push({x:E.x+Math.cos(P)*(E.r+.3),z:E.z+Math.sin(P)*(E.r+.3),s:.7+o()*.7})}}if(C.length&&s.reeds!==!1){let E=new et(sc(),Os({vertexColors:!0,rim:.6,sheen:.15,side:$e},{amp:.04,drift:0}),C.length);C.forEach((H,F)=>{l.set(0,o()*6.28,0),r.setFromEuler(l),n.compose(c.set(H.x,e-.1,H.z),r,h.set(H.s,H.s*(.8+o()*.5),H.s)),E.setMatrixAt(F,n)}),E.castShadow=!1,i.add(E)}return{group:i,counts:{pads:u.length,lotus:d.length,leaves:x,reeds:C.length},dispose(){i.traverse(E=>{E.isMesh&&(E.geometry.dispose(),E.material.dispose())})}}}var Vs=8,ac=`
varying vec3 vWPos;
void main() {
  vec4 w = modelMatrix * vec4(position, 1.0);
  vWPos = w.xyz;
  gl_Position = projectionMatrix * viewMatrix * w;
}`,ic=`
#define MAX_POOLS ${Vs}
uniform float uTime, uDensity, uBaseY, uTopY, uSeed, uDrift, uScale, uWater, uBand;
uniform vec3 uCool, uWarm, uSun;
uniform vec4 uPools[MAX_POOLS];   // x, z, half width, intensity (god-ray landings)
uniform int uNPools;
varying vec3 vWPos;
${ot}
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
}`,nc=[{z:-34,h:8,d:.12,sc:1.1,dr:.006,tiers:["high"]},{z:-48,h:13,d:.18,sc:.9,dr:-.005,tiers:["low","med","high"]},{z:-76,h:20,d:.27,sc:.7,dr:.004,tiers:["med","high"]},{z:-112,h:30,d:.38,sc:.5,dr:-.003,tiers:["low","med","high"]}],rc=[];function mr(s={}){let e=s.waterY??-3.2,t=s.tier??"high",o=s.camZ??17,i=Math.max(1.6,s.aspect??1.78),a=new Pe;a.name="env-mist";let n=[],r=f=>new q(f),l=[];for(let f=0;f<Vs;f++)l.push(new kt(1e5,0,1,0));let h={value:0},c=(f,u,d)=>{if(!f.tiers.includes(t))return;let v=(o-f.z)*.3*i*2.4+40,M=e-(d?.15:.6),p=e+f.h,b=new Ye(v,p-M,1,1);b.translate(0,(p+M)/2,0);let g={uTime:Ce.uTime,uDensity:{value:f.d*(s.density??1)},uBaseY:{value:M},uTopY:{value:p},uWater:{value:e},uSeed:{value:u*17.3+(d?5.1:0)},uDrift:{value:f.dr},uScale:{value:f.sc},uBand:{value:d?1:0},uCool:{value:r(ke.mistCool)},uWarm:{value:r(ke.mistWarm)},uSun:{value:mt.clone()},uPools:{value:l},uNPools:h},w=new Ae({name:d?"JungleMistBand":"JungleMist",uniforms:g,vertexShader:ac,fragmentShader:ic,transparent:!0,depthWrite:!1,fog:!1}),x=new Ee(b,w);x.position.z=f.z,x.frustumCulled=!1,x.renderOrder=2,x.userData.z=f.z,x.name=d?"env-mist-band":"env-mist-sheet",a.add(x),n.push(x)};return nc.forEach((f,u)=>c(f,u,!1)),rc.forEach((f,u)=>c(f,u,!0)),{group:a,sheets:n,setPools(f){let u=Math.min(Vs,f.length);for(let d=0;d<Vs;d++)d<u?l[d].set(f[d].x,f[d].z,f[d].w,f[d].i):l[d].set(1e5,0,1,0);h.value=u},update(f){for(let u of n)u.position.x=f},dispose(){for(let f of n)f.geometry.dispose(),f.material.dispose()}}}var lc=`
attribute vec3 aRay;   // seed, intensity, kind (1 = hero)
varying vec2 vUv; varying vec3 vRay; varying vec3 vWPos;
void main() {
  vUv = uv; vRay = aRay;
  vec4 w = modelMatrix * vec4(position, 1.0);
  vWPos = w.xyz;
  gl_Position = projectionMatrix * viewMatrix * w;
}`,cc=`
uniform float uTime, uWaterY, uGain;
uniform vec3 uColor, uHot;
varying vec2 vUv; varying vec3 vRay; varying vec3 vWPos;
${ot}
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
}`,hc=`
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
}`;function gr(s){let e=s.tier??"high",t=s.waterY??-3.2,o=s.topY??24,i=eo(s.seed??7),a=[],n=()=>.33+i()*.2,r=30,l=s.heroZ??-37,h=(s.gaps??[]).slice().sort((H,F)=>H.x-F.x),c=[];for(let H=s.xMin;H<s.xMax;H+=r){let F=h.filter(P=>P.x>=H&&P.x<H+r).sort((P,z)=>(z.w??3)-(P.w??3));if(F.length){let P=F[0];a.push({x:P.x,z:l-i()*4,w:Math.min(3.6,Math.max(2.2,(P.w??3)*.7)),tilt:n(),inten:P.i??1,seed:i(),hero:!0}),c.push(P.x);let z=F.find(U=>Math.abs(U.x-P.x)>r*.45);z&&i()<.35&&(a.push({x:z.x,z:l-2-i()*4,w:Math.min(2.8,Math.max(1.8,(z.w??3)*.5)),tilt:n(),inten:.6,seed:i(),hero:!0}),c.push(z.x))}else{let P=H+r*(.3+i()*.4);a.push({x:P,z:l-i()*4,w:2.4+i()*1.2,tilt:n(),inten:.8,seed:i(),hero:!0}),c.push(P)}}for(let H=s.xMin-10;H<s.xMax+10;H+=14+i()*10)c.some(F=>Math.abs(F-H)<9)||a.push({x:H,z:-33-i()*10,w:.8+i()*1.4,tilt:n(),inten:.12+i()*.14,seed:i(),hero:!1});let f=s.avoid??[];if(e!=="low")for(let H=s.xMin-20;H<s.xMax+20;H+=40+i()*24){let F=3+i()*3,P=n(),z=-46-i()*20,U=.16+i()*.12,N=i(),re=H+(o-t)*Math.tan(P)+F*1.5;f.some(ne=>re>ne.x0&&H-F<ne.x1)||a.push({x:H,z,w:F,tilt:P,inten:U,seed:N,hero:!1})}for(let H of s.landmarks??[]){let F=n(),P=o+14,z=H.y??t+12;a.push({x:H.x-(P-z)*Math.tan(F),z:H.z+4,w:H.w??12,tilt:F,inten:.9,seed:i(),hero:!0,far:!0,top:P,bottom:z-6})}let u=[],d=[],m=[],v=[],M=(H,F,P)=>[H*Math.cos(P)-F*Math.sin(P),H*Math.sin(P)+F*Math.cos(P)],p=[];for(let H of a){let F=H.top??o+(i()-.5)*4,P=H.bottom??t-.2,z=(F-P)/Math.cos(H.tilt),U=H.w*.45,N=H.w*(H.far?1.5:2.1),re=u.length/3,ne=[[-U/2,0,0,1],[U/2,0,1,1],[-N/2,-z,0,0],[N/2,-z,1,0]];for(let[A,B,G,Q]of ne){let[oe,pe]=M(A,B,H.tilt);u.push(H.x+oe,F+pe,H.z),d.push(G,Q),m.push(H.seed*10,H.inten,H.far?2:H.hero?1:0)}v.push(re,re+2,re+1,re+1,re+2,re+3),H.top=F,H.L=z,H.landX=H.x+(F-t)*Math.tan(H.tilt),H.wAt=A=>(U+(N-U)*((F-A)/(F-P)))/2,H.hero&&!H.far&&p.push({x:H.landX,z:H.z,w:H.wAt(t),i:H.inten})}let b=new Be;b.setAttribute("position",new Re(u,3)),b.setAttribute("uv",new Re(d,2)),b.setAttribute("aRay",new Re(m,3)),b.setIndex(v);let g=new Ae({name:"JungleRays",vertexShader:lc,fragmentShader:cc,uniforms:{uTime:Ce.uTime,uWaterY:{value:t},uGain:{value:e==="low"?.36:.42},uColor:{value:new q(ke.ray)},uHot:{value:new q(16765562)}},transparent:!0,depthWrite:!1,blending:vt,side:$e,fog:!1}),w=new Ee(b,g);w.name="env-rays",w.renderOrder=6,w.frustumCulled=!1;let x=new Pe;x.add(w);let C=null,E=e==="high"?110:e==="med"?60:0;if(E){let H=[],F=[],P=[];for(let N of a)if(!(!N.hero||N.far))for(let re=0;re<E*N.inten;re++){let ne=.2+Math.pow(i(),.7)*.78,A=(i()-.5)*2*Math.pow(i(),.5),[B,G]=M(0,-ne*N.L,N.tilt),Q=N.top+G;Q<t+.3||(H.push(N.x+B+A*N.wAt(Q)*.8,Q,N.z+(i()-.5)*2),F.push(i()*100,(1-Math.abs(A)*.6)*N.inten,.5+i()*.9,i()*6.28),P.push(N.landX,Math.tan(N.tilt),N.wAt(Q)))}let z=new Be;z.setAttribute("position",new Re(H,3)),z.setAttribute("aMote",new Re(F,4)),z.setAttribute("aShaft",new Re(P,3));let U=new Ae({name:"JungleMotes",vertexShader:hc,fragmentShader:fc,uniforms:{uTime:Ce.uTime,uPx:{value:s.pixelRatio??1},uWaterY:{value:t},uColor:{value:new q(ke.mote)}},transparent:!0,depthWrite:!1,blending:vt,fog:!1});C=new bs(z,U),C.name="env-motes",C.frustumCulled=!1,C.renderOrder=7,x.add(C)}return{group:x,shafts:a,rays:w,motes:C,pools:p,setPixelRatio(H){C&&(C.material.uniforms.uPx.value=H)},dispose(){b.dispose(),g.dispose(),C&&(C.geometry.dispose(),C.material.dispose())}}}var br=`
vec3 wfCap(vec3 c, vec2 cap) {
  float mx = max(c.r, max(c.g, c.b)), mn = min(c.r, min(c.g, c.b));
  float s = mx > 1e-4 ? (mx - mn) / mx : 0.0;
  if (s > cap.y) c = mix(vec3(mx), c, cap.y / s);
  if (mx > cap.x) c *= cap.x / mx;
  return c;
}`,uc=`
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
}`,pc=`
uniform float uTime, uSeed;
uniform vec2 uSize, uCap;
uniform vec3 uCore, uStreak, uFoam, uWarm;
varying vec2 vUv;
varying vec3 vWPos;
#include <fog_pars_fragment>
${ot}
${br}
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
}`,dc=`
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
}`,mc=`
uniform float uTime;
uniform vec2 uCap;
uniform vec3 uCool, uWarm, uSpray;
varying vec2 vUv;
varying vec2 vCard;
varying vec3 vWPos;
#include <fog_pars_fragment>
${ot}
${br}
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
}`;function gc(s,e,t){let a=[],n=[],r=[];for(let h=0;h<=36;h++){let c=h/36,f=c*1.02;for(let u=0;u<=8;u++){let d=u/8,m=2*d-1;a.push(m*.5*s*(1+.22*f),-f*e,t*Math.sqrt(f)+.16*s*.5*(1-m*m)),n.push(d,1-c)}}for(let h=0;h<36;h++)for(let c=0;c<8;c++){let f=h*9+c,u=f+1,d=f+8+1,m=d+1;r.push(f,d,u,u,d,m)}let l=new Be;return l.setAttribute("position",new Re(a,3)),l.setAttribute("uv",new Re(n,2)),l.setIndex(r),l.computeBoundingSphere(),l}function bc(s){let e=[],t=[],o=[],i=[];s.forEach((r,l)=>{let h=[[-1,0],[1,0],[-1,1],[1,1]];for(let[f,u]of h)e.push(r.x,r.y,r.z),t.push(f,u,r.seed,r.a),o.push(r.hw,r.h);let c=l*4;i.push(c,c+1,c+2,c+1,c+3,c+2)});let a=new Be;a.setAttribute("position",new Re(e,3)),a.setAttribute("aCard",new Re(t,4)),a.setAttribute("aSize",new Re(o,2)),a.setIndex(i);let n=Math.max(...s.map(r=>Math.hypot(r.hw,r.h)))+1;return a.boundingSphere=new jo(new I(0,s[0].y+n*.4,s[0].z),n*1.2),a}function ai(s={}){let e=s.width??4,t=s.height??24,o=s.seed??1,i=new Pe;i.name="env-waterfall",i.position.copy(s.position??new I);let a=Math.min(1.4,.05*t+.3),n=M=>new q(M),r=new He(...s.cap??[.85,.5]),l=()=>dt.clone(Kt.fog),h=new Ae({name:"JungleWaterfall",uniforms:{...l(),uTime:Ce.uTime,uSeed:{value:o*17.1},uSize:{value:new He(e,t)},uCap:{value:r},uCore:{value:n(3039064)},uStreak:{value:n(10273460)},uFoam:{value:n(15002850)},uWarm:{value:n(16767392)}},vertexShader:uc,fragmentShader:pc,transparent:!0,depthWrite:!1,side:$e,fog:!0}),c=new Ee(gc(e,t,a),h);c.name="env-waterfall-ribbon",c.renderOrder=2,i.add(c);let f=-t,u=a+.6,d=[{x:0,y:f-.3,z:u+.4,hw:e*1.35,h:e*1.25,seed:o*1.3,a:.75},{x:-e*.35,y:f-.2,z:u+.9,hw:e*.8,h:e*1.6,seed:o*2.7+5,a:.6},{x:e*.4,y:f-.2,z:u+1.2,hw:e*.65,h:e*1.05,seed:o*3.9+11,a:.5}];s.tier==="low"&&(d.length=1);let m=new Ae({name:"JungleWaterfallPlume",uniforms:{...l(),uTime:Ce.uTime,uCap:{value:new He(.92,.3)},uCool:{value:n(ke.mistCool)},uWarm:{value:n(ke.mistWarm)},uSpray:{value:n(16774364)}},vertexShader:dc,fragmentShader:mc,transparent:!0,depthWrite:!1,fog:!0}),v=new Ee(bc(d),m);return v.name="env-waterfall-plume",v.renderOrder=2,i.add(v),{group:i,ribbon:c,plume:v,base:new I(i.position.x,i.position.y-t,i.position.z+a),update(){},dispose(){c.geometry.dispose(),h.dispose(),v.geometry.dispose(),m.dispose()}}}var vc=1.4,xc=-2.3,vr={rock_mossy_a:.7,rock_mossy_b:.6,ruin_pillar_a:.45,ruin_pillar_b:.6,jungle_tree_giant:1.4,ruin_head:1.1,palm_tree:.2,temple_stepped:4};function wc(s){let e=s.s??1,t=so(s.name)?qa(s.name):null;if(s.name==="ruin_arch"){let i=t?(t.max.x-t.min.x)/2:2.2,a=t?(t.max.z-t.min.z)/2:.6,n=Math.cos(s.ry??0);return[{x:s.x-(i-a)*e*n,z:s.z,r:a*e*1.05},{x:s.x+(i-a)*e*n,z:s.z,r:a*e*1.05}]}if(s.name==="palm_tree")return[];let o=t?Math.min(Math.min(t.max.x-t.min.x,t.max.z-t.min.z)*.3,(vr[s.name]??1)*1.3):vr[s.name];return o==null?[]:[{x:s.x,z:s.z,r:o*e}]}function yc(s,e){for(let t of s.children)if(t.name===e.name&&t.visible&&Math.abs(t.position.x-e.x)<.05&&Math.abs(t.position.z-e.z)<.05)return!0;return!1}function xr(s,e,t,o,i=1){let a=eo(i*7919+13),n=(t-s)/2,r=(o-e)/2,l=(s+t)/2,h=(e+o)/2,c=n>=r,f=c?n:r,u=Math.max(.4,c?r:n),d=Math.max(1,Math.min(5,Math.round(f/u)+1));if(d===1)return[{x:l,z:h,r:Math.max(n,r)*.95}];let m=[];for(let v=0;v<d;v++){let M=d===1?0:v/(d-1)*2-1,p=M*(f-u*.75)+(a()-.5)*u*.35,b=(a()-.5)*u*.35,g=u*(.85+a()*.3)*(1-Math.abs(M)*.18);m.push(c?{x:l+p,z:h+b,r:g}:{x:l+b,z:h+p,r:g})}return m}var Ec=0;function wr(s){let{scene:e,camera:t}=s,o=s.tier??"high",i=s.waterY??-3.2,a=s.level,n=a?.map,r=n?.w??200,l=(s.sunDir??Ko).clone().normalize(),h=[],c=[],f=[],u=G=>(e.add(G),f.push(G),G);fr({waterY:i,sun:mt,top:.42}),c.push(oi);let d=e.fog,m=e.background;e.fog=new ms(ke.fogCool,24,290),e.background=new q(ke.fogCool);let v=s.hemi,M=s.sun,p=!M;v||(v=u(new ws(ke.hemiSky,ke.hemiGround,1.05)),v.name="env-hemi"),v.color.set(ke.hemiSky),v.groundColor.set(ke.hemiGround),v.intensity=1.05;let b=o==="high"?2048:o==="med"?1536:1024;if(p){M=new ys(ke.sunLight,2.75),M.name="env-sun",M.castShadow=!0,M.shadow.mapSize.set(b,b),Object.assign(M.shadow.camera,{left:-16,right:16,top:12,bottom:-10,near:1,far:70}),M.shadow.bias=-6e-4,M.shadow.normalBias=.03,u(M),u(M.target);let G=new I,Q=()=>{s.shadowFocus?G.copy(s.shadowFocus()):Vn(t,G);let oe=32/b,pe=Math.round(G.x/oe)*oe,ae=Math.round(G.y/oe)*oe;M.target.position.set(pe,ae,0),M.position.set(pe+l.x*30,ae+l.y*30,l.z*30)};Q(),h.push(Q)}if(M.color.set(ke.sunLight),M.intensity=2.75,M.shadow.radius=2,s.visualSunDir?.isVector3&&s.visualSunDir.copy(mt),s.layers&&s.gradeLayerMist!==!1){let G=new Set,Q=new q(ke.mistNear),oe=new q(ke.mistMid),pe=new q(ke.mistFar),ae=new I;s.layers.traverse(de=>{let be=de.material?.userData?.grade;if(!be?.uMistColor||G.has(be))return;G.add(be),de.getWorldPosition(ae);let S=null;de.isInstancedMesh?(de.boundingSphere||de.computeBoundingSphere(),S=de.boundingSphere):(de.geometry&&!de.geometry.boundingSphere&&de.geometry.computeBoundingSphere(),S=de.geometry?.boundingSphere);let D=S?ae.z+S.center.z:ae.z,K=we.smoothstep(-D,14,40),J=we.smoothstep(-D,45,110);be.uMistColor.value.copy(Q).lerp(oe,K).lerp(pe,J)})}let g=ur({sun:mt,clouds:o==="low"?0:1});u(g.mesh),c.push(g.dispose);let w=pr({waterY:i,tier:o});u(w.mesh),c.push(w.dispose);let x=[],C=[];if(n){for(let G of Gt(n,ze.SOLID))G.yBottom===0&&x.push({x0:G.x0-.12,z0:xc-.12,x1:G.x1+.12,z1:vc+.12});for(let G of Gt(n,ze.STONE))G.yBottom===0&&x.push({x0:G.x0,z0:-.55,x1:G.x1,z1:.55})}for(let G of s.waterfalls??a?.def?.waterfalls??[]){let Q=G.w??3,oe=G.z??-30;C.push({x:G.x,z:oe+(s.layers?1.8:.9),r:Q*.55,kind:1}),!s.waterfalls&&!s.layers&&C.push(...xr(G.x-Q/2-5,oe-7,G.x+Q/2+5,oe-.15,99+C.length))}let E=(a?.def?.props??[]).filter(G=>G.y<=i+1.05),H=()=>{for(let G=E.length-1;G>=0;G--){let Q=E[G];if(yc(e,Q)){E.splice(G,1);for(let oe of wc(Q))C.push(oe),w.addShoreCircle(oe.x,oe.z,oe.r,0)}}};for(let G of x)w.addShoreBox(G.x0,G.z0,G.x1,G.z1,.35);for(let G of C)w.addShoreCircle(G.x,G.z,G.r,G.kind??0);H();let F=0;h.push(()=>{E.length&&F++<600&&F%20===1&&H()});let P=dr({boxes:x,circles:C,xMin:-30,xMax:r+30,waterY:i,tier:o,reeds:s.waterDressing?.reeds??!s.layers});u(P.group),c.push(P.dispose);let z=mr({waterY:i,tier:o,camZ:t.position.z,aspect:t.aspect});u(z.group),c.push(z.dispose);let U=s.landmarks??[{x:r*.88,z:-126,w:12,y:i+16},{x:r*.34,z:-126,w:9,y:i+12}],N=gr({xMin:-20,xMax:r+20,waterY:i,topY:s.rayTopY??(n?n.h+6:24),tier:o,gaps:s.gaps,landmarks:U,avoid:(s.waterfalls??a?.def?.waterfalls??[]).map(G=>({x0:G.x-15,x1:G.x+15})),pixelRatio:s.renderer?.getPixelRatio?.()??1});u(N.group),c.push(N.dispose),w.setPools(o==="low"?[]:N.pools);let re=[],ne=[];if(e.children.filter(G=>G.name==="waterfall"&&G.visible).forEach((G,Q)=>{let oe=G.getObjectByName("waterfallRibbon")?.material?.uniforms?.uSize?.value;if(!oe)return;G.visible=!1,ne.push(G);let pe=ai({width:oe.x,height:oe.y,position:G.position,seed:Q+1,tier:o});u(pe.group),re.push(pe)}),!re.length&&s.buildWaterfalls)for(let[G,Q]of(s.waterfalls??[]).entries()){if(Q.h==null||Q.y==null)continue;let oe=ai({width:Q.w,height:Q.h,position:new I(Q.x,Q.y,Q.z),seed:G+1,tier:o});u(oe.group),re.push(oe)}c.push(()=>{for(let G of re)G.dispose();for(let G of ne)G.visible=!0});let A=null,B=()=>{let G=t.position.x;w.update(G),z.update(G),w.visiblePools!==A&&(A=w.visiblePools,z.setPools(A))};return h.push(B),B(),{updaters:h,sun:M,hemi:v,sunDir:l,visualSunDir:mt.clone(),water:w,mist:z,rays:N,sky:g,dressing:P,waterfalls:re,addShoreBox:(G,Q,oe,pe)=>{for(let ae of xr(G,Q,oe,pe,++Ec))w.addShoreCircle(ae.x,ae.z,ae.r*.85,0)},addShoreCircle:(G,Q,oe)=>w.addShoreCircle(G,Q,oe*.8,0),provides:["sky","water","fog","mist","rays","motes","light-grade","waterfalls"],stats:()=>({mistSheets:z.sheets.length,shafts:N.shafts.length,heroShafts:N.shafts.filter(G=>G.hero).length,pools:N.pools.length,waterfalls:re.length,motes:N.motes?N.motes.geometry.attributes.position.count:0,...P.counts,shoreBoxes:x.length,shoreCircles:C.length}),dispose(){for(let G of f)e.remove(G);for(let G of c)G();p&&M.shadow.map?.dispose(),e.fog=d,e.background=m}}}function Mc(s,e){return e.set(s.position.x,s.position.y-2.2,0)}async function yr({scene:s,level:e,camera:t,tier:o="high",waterY:i=-3.2,renderer:a,focus:n}={}){let r=[],l=[],h=[],c=ne=>(s.add(ne),h.push(ne),ne);nr(e?.def?.id);let f=new I(-.5,.75,.45).normalize(),u=new I(-.55,.42,-.72).normalize(),d=c(new ws(L.hemiSky,L.hemiGround,1.1)),m=new ys(L.sunLight,2.6);m.name="env-sun",m.castShadow=!0;let v=o==="high"?2048:o==="med"?1536:1024;m.shadow.mapSize.set(v,v),Object.assign(m.shadow.camera,{left:-16,right:16,top:12,bottom:-10,near:1,far:70}),m.shadow.bias=-6e-4,m.shadow.normalBias=.03,c(m),c(m.target);let M=new I;r.push(()=>{let ne=n?n():Mc(t,M),A=32/v,B=Math.round(ne.x/A)*A,G=Math.round(ne.y/A)*A;m.target.position.set(B,G,0),m.position.set(B+f.x*30,G+f.y*30,f.z*30)}),r.push(()=>{t.updateMatrixWorld(),Hs.uBackSunView.value.copy(u).transformDirection(t.matrixWorldInverse)});let p=!1,b=!1,g=await Nn({scene:s,level:e,camera:t,tier:o,waterY:i,vault:null});l.push(()=>g.dispose());let w={createWaterfall:cr};w&&g.waterfalls.forEach((ne,A)=>{let B=w.createWaterfall({width:ne.w,height:ne.h,position:new I(ne.x,ne.y,ne.z),seed:A+1});c(B.group),r.push(G=>B.update(G))});let x={scene:s,camera:t,tier:o,waterY:i,renderer:a,level:e,sunDir:f,visualSunDir:u,sun:m,hemi:d,layers:g.group,waterfalls:g.waterfalls.map(ne=>({x:ne.x,z:ne.z,w:ne.w})),gaps:g.gaps,landmarks:g.landmarks,shadowFocus:n,mistY:g.mistY},C=wr,E=C?await C(x):null;if(E){r.push(...E.updaters??[]),E.dispose&&l.push(E.dispose);for(let ne of g.shore.circles)E.addShoreCircle?.(ne.x,ne.z,ne.r,0);for(let ne of g.shore.boxes)E.addShoreBox?.(ne.x0,ne.z0,ne.x1,ne.z1)}let H=new Set(E?E.provides??["sky","water","fog"]:[]);H.has("fog")||(s.fog=new ms(new q(L.fog).lerp(new q(L.skyHorizon),.3),40,230),s.background=new q(L.skyHorizon)),H.has("sky"),H.has("water");let F=new Set(h);F.add(g.group);let P=to(s,e,Ps,{owned:F});P&&console.info(`[env] graded ${P} background kit props`),oo(s,{owned:F});let z=tr({scene:s,level:e});z.group&&F.add(z.group),l.push(()=>z.dispose()),z.pass();let U=s.onBeforeRender,N=0;s.onBeforeRender=function(...ne){U?.apply(this,ne),N<3&&(N++,z.pass())},l.push(()=>{s.onBeforeRender=U});let re=0;return r.push(()=>{re>150||re++%30===0&&(to(s,e,Ps,{owned:F}),oo(s,{owned:F}),z.pass())}),l.push(Kn),{updaters:r,sunDir:f,visualSunDir:u,sun:m,hemi:d,stats:g.stats,layers:g,atmosphere:E,dispose(){for(let ne of l)try{ne()}catch(A){console.warn("[env] dispose",A)}for(let ne of h)Ds(ne),s.remove(ne)}}}var st=s=>new q(s),Er=`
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
}`,Tr=()=>({uVault:{value:new kt(0,0,3,0)},uTorch:{value:[0,1,2,3].map(()=>new kt(0,-99,0,0))}}),Tc=`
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
}`;function kr(s){s.vertexShader=s.vertexShader.replace("#include <common>","#include <common>"+Er).replace("#include <begin_vertex>",`#include <begin_vertex>
  vGWPos = (modelMatrix * vec4(transformed, 1.0)).xyz; vGWNrm = normalize(mat3(modelMatrix) * objectNormal);`),s.fragmentShader=s.fragmentShader.replace("#include <common>","#include <common>"+Er+ot+Tc)}var Sr=`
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
}`,Sc=`
{
  const vec3 LWf = vec3(0.2126, 0.7152, 0.0722);
  vec3 ind = reflectedLight.indirectDiffuse;
  vec3 alb = max(diffuseColor.rgb, vec3(1e-4));
  vec3 indA = alb * (dot(ind, LWf) / max(dot(alb, LWf), 1e-4));
  float face = 1.0 - smoothstep(0.5, 0.8, vGWNrm.y);
  float occ = mix(0.5, 1.0, smoothstep(0.15, 0.6, gMH));
  vec3 ind2 = mix(ind, indA, 0.35) * occ;
  outgoingLight += (ind2 - ind) * face;
}`,Rr={low:2,med:3,high:4},Us=null;function ii(s={}){let e=JSON.stringify(s);if(Us&&Us.key===e)return Us.mats;let t=s.waterY??-3.2,o=s.zBack??-2.3,i=s.zFront??1.4,a=De({vertexColors:!0,rim:.55,sheen:.14,spec:0}),n={uTime:Ce.uTime,uGDeep:{value:st(2518832)},uGMid:{value:st(5021502)},uGLit:{value:st(10143318)},uGMoss:{value:st(2787938)},uGBack:{value:st(1331263)},uGSkirt:{value:st(2783804)},uGFlower:{value:st(L.flowerWhite)},uGFlower2:{value:st(L.flowerYellow)},uPMossDk:{value:st(2637606)},uPMossLit:{value:st(5597498)},uGOlive:{value:st(5003822)},uGLitter:{value:st(5785136)},uGLitter2:{value:st(8745032)},uGSoil:{value:st(4339242)},uZBack:{value:o},uZFront:{value:i},uSparkle:{value:s.sparkle??1},uDapple:{value:s.dapple??1},uGSat:{value:s.grassSat??.75},uEndLight:{value:(s.endLight??.72)*.9},uEndTint:{value:new I(1.12,.99,.72)},uKeyW:{value:(s.sunDir??Ko).clone().normalize()},uFlagStone:{value:st(7239538)},uFlagAlgae:{value:st(3029541)},uFlagWarm:{value:st(16756838)},...Tr()};a.userData.groundUniforms=n;let r=a.onBeforeCompile;a.onBeforeCompile=u=>{r(u),Object.assign(u.uniforms,n),kr(u),u.vertexShader=u.vertexShader.replace("#include <common>",`#include <common>
attribute float topDist; varying float vGPad;`).replace("#include <begin_vertex>",`#include <begin_vertex>
  vGPad = topDist;`),u.fragmentShader=u.fragmentShader.replace("#include <common>",`#include <common>
varying float vGPad;`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
if (vGPad < -0.5 && vGWNrm.y > 0.5) normal = normalize(mix(normal, normalize((viewMatrix * vec4(0.0, 1.0, 0.0, 0.0)).xyz), 0.8));`),Wa(u,Rr[s.tier??"high"]??4),u.fragmentShader=u.fragmentShader.replace("#include <common>",`#include <common>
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
}`).replace("#include <opaque_fragment>",Sr+`
#include <opaque_fragment>`)},s.tier==="low"&&(a.defines={GROUND_LITE:1}),a.customProgramCacheKey=()=>`env-grass-v8-${s.tier??"high"}`;let l=De({vertexColors:!0,rim:.28,sheen:.1}),h={uTime:Ce.uTime,uWaterY:{value:t},uCaustic:{value:st(14221296)},uDapple:{value:s.dapple??1},uEndLight:{value:s.endLight??.72},uEndTint:{value:new I(1.15,.985,.68)},uKeyW:{value:(s.sunDir??Ko).clone().normalize()},...rr(),...Tr(),uVaultTint:{value:new I(1,1,.98)},uTorchWarm:{value:st(16756838)}};l.userData.masonryUniforms=h,l.userData.groundUniforms=h;let c=l.onBeforeCompile;l.onBeforeCompile=u=>{c(u),Object.assign(u.uniforms,h),kr(u),Wa(u,Rr[s.tier??"high"]??4),u.vertexShader=u.vertexShader.replace("#include <common>","#include <common>"+ti+`
attribute float topDist; attribute float mossK;`).replace("#include <begin_vertex>",`#include <begin_vertex>
  vMWPos = (modelMatrix * vec4(transformed, 1.0)).xyz; vMWNrm = normalize(mat3(modelMatrix) * objectNormal);
  vMTop = topDist; vMMoss = mossK;`),u.fragmentShader=u.fragmentShader.replace("#include <common>",`#include <common>
uniform float uTime, uDapple, uEndLight; uniform vec3 uCaustic, uEndTint, uKeyW;`+ti).replace("void main() {",Mr+`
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
`+ar).replace("#include <alphamap_fragment>",`#include <alphamap_fragment>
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
totalEmissiveRadiance += diffuseColor.rgb * vec3(0.2, 0.21, 0.2) * gVaultK(vMWPos) * smoothstep(0.35, 0.75, gMH);`).replace("#include <opaque_fragment>",Sc+Sr+kc+`
#include <opaque_fragment>`)},s.tier==="low"&&(l.defines={GROUND_LITE:1}),l.customProgramCacheKey=()=>`env-rock-v11-${s.tier??"high"}`;let f={rock:l,grass:a};return Us={key:e,mats:f},f}function Ar(s,e=ii()){let t=As();return s.traverse(o=>{o.isMesh&&(o.material===t.grass?o.material=e.grass:o.material===t.rock&&(o.material=e.rock))}),e}var qs=1.4,ao=-2.3,io=-3.2;function Rc(s){let e=s>>>0||1;return()=>(e=e*1664525+1013904223>>>0)/4294967296}var ni=24,Ac=24;function Xo(s,e,t=ni,o=.6){let i=new Map;for(let r of s){let l=Math.floor(r.x/t),h=i.get(l);h||i.set(l,h=[]),h.push(r)}let a=new Pe,n=null;for(let r of i.values()){let l=e(r);n?l.material=n:n=l.material,l.isInstancedMesh&&(l.computeBoundingSphere(),l.boundingSphere.radius+=o),l.matrixAutoUpdate=!1,a.add(l)}return a}function Cc(s,e,t,o,{zNear:i=-6.5,zFar:a=3.8,margin:n=.9}={}){let r=e.clone().normalize(),l=new I(0,1,0).cross(r).normalize(),h=r.clone().cross(l),c=s.shadow.camera,f=new I,u=new I,d=new I,m="",v=0,M=0,p=.02,b=.02;function g(){let w=t.camera.cam,x=t.camera.focus;w.updateMatrixWorld();let C=1e9,E=-1e9,H=1e9,F=-1e9;for(let U=0;U<4;U++){u.set(U&1?1:-1,U&2?1:-1,.5).unproject(w).sub(w.position).normalize();for(let N of[i,a]){let re=(N-w.position.z)/u.z;f.copy(w.position).addScaledVector(u,re).sub(x);let ne=f.dot(l),A=f.dot(h);C=Math.min(C,ne),E=Math.max(E,ne),H=Math.min(H,A),F=Math.max(F,A)}}let P=(E-C)/2+n,z=(F-H)/2+n;v=(C+E)/2,M=(H+F)/2,Object.assign(c,{left:-P,right:P,top:z,bottom:-z,near:1,far:75}),c.updateProjectionMatrix(),p=2*P/o,b=2*z/o}return()=>{let w=t.camera,x=w.focus,C=`${w.dist.toFixed(2)}|${w.cam.aspect.toFixed(3)}`;C!==m&&(m=C,g());let E=Math.round((x.dot(l)+v)/p)*p,H=Math.round((x.dot(h)+M)/b)*b;d.copy(l).multiplyScalar(E).addScaledVector(h,H).addScaledVector(r,x.dot(r)),s.target.position.copy(d),s.position.copy(d).addScaledVector(r,32),s.target.updateMatrixWorld()}}var _c=new Set(["rock_mossy_a","rock_mossy_b","ruin_pillar_a","ruin_pillar_b","ruin_arch","jungle_tree_giant","ruin_head"]);function Hc(s,e,t){let o=[];for(let i of s.props||[]){if(!_c.has(i.name)||i.y>io+.2||i.z<-24)continue;let a=i.s??1,n=e?.has(i.name)?t?.assetBounds?.(i.name):null,r=n?n.max.x-n.min.x:1.4,l=n?n.max.z-n.min.z:1.4;if(i.name==="ruin_arch"){let c=r/2,f=l/2,u=Math.cos(i.ry??0);for(let d of[-1,1])o.push({x:i.x+d*(c-f)*a*u,z:i.z,rx:f*a*1.1,rz:f*a*1.1});continue}let h=i.name==="jungle_tree_giant"?1.1*a:Math.min(r,l)*.4*a;o.push({x:i.x,z:i.z,rx:h,rz:h})}return o}async function Cr(s,e,{tier:t}){let o=s.scene,i=e.map,a=Rc(e.def.seed??1234),n=[],r=t==="low",l=(e.def.lianas||[]).map(A=>({x:A.x+.5,y0:A.y-A.len-.5,y1:A.y+1})),h=l.length?(A,B,G)=>l.some(Q=>Math.abs(A-Q.x)<1.5&&B<Q.y1&&G>Q.y0):void 0,c=Gt(i,ze.SOLID),f=new Pe;f.name="terrain";let u=new Map,d=(A,B)=>{let G=Math.floor((A+B)/2/Ac),Q=u.get(G);return Q||u.set(G,Q={rock:[],grass:[],bark:[]}),Q};c.forEach((A,B)=>{let G=A.yBottom===0?io-1.5:A.yBottom,Q=Ra({x0:A.x0,x1:A.x1,yTop:A.yTop,yBottom:G,z0:ao,z1:qs,seed:B*3+1,ends:!0,cap:A.topExposed,noVine:h}),oe=d(A.x0,A.x1);oe.rock.push(Q.rock),Q.grass&&oe.grass.push(Q.grass)}),Gt(i,ze.STONE).forEach((A,B)=>{let G=Ra({x0:A.x0+.02,x1:A.x1-.02,yTop:A.yTop,yBottom:A.yBottom,z0:-.55,z1:.55,seed:90+B,cap:!1});d(A.x0,A.x1).rock.push(G.rock)});let m=As();for(let A of u.values())for(let[B,G]of[[A.rock,m.rock],[A.grass,m.grass]]){if(!B.length)continue;let Q=B.length===1?B[0]:_e(B,!1);if(B.length>1)for(let pe of B)pe.dispose();Q.computeBoundingSphere();let oe=new Ee(Q,G);oe.castShadow=!0,oe.receiveShadow=!0,oe.matrixAutoUpdate=!1,f.add(oe)}o.add(f),Ar(f,ii({waterY:io,tier:t}));let v=[],M=[],p=[],b=[],g=[],w=[];for(let A=0;A<i.w;A++)for(let B=0;B<i.h;B++)i.get(A,B)===ze.SOLID&&!i.isSolid(A,B+1)&&i.get(A,B+1)!==ze.ONEWAY&&w.push({tx:A,ty:B+1});let x={push(){}},C=new Set;for(let A of w){let B=A.tx+.5,G=A.ty,Q=i.get(A.tx,A.ty)===ze.SPIKE,oe=C.has(`${A.tx},${A.ty}`),pe=Q||oe||i.get(A.tx-1,A.ty)===ze.SPIKE||i.get(A.tx+1,A.ty)===ze.SPIKE,ae=Q||oe?x:v,de=Q?x:g,be=pe?x:M,S=pe?x:p,D=pe?x:b;if(a()<.9&&ae.push({x:B+(a()-.5)*.8,y:G,z:qs-.15-a()*.3,s:.8+a()*.6}),a()<.5&&ae.push({x:B+(a()-.5)*.8,y:G,z:ao+.4+a()*1.2,s:.9+a()*.6}),a()<.22&&be.push({x:B+(a()-.5)*.8,y:G,z:ao+.4+a()*1.4,s:.9+a()*.5}),a()<.35&&S.push({x:B+(a()-.5)*.6,y:G,z:ao+.35+a()*.5,s:1+a()*.8}),a()<.12&&D.push({x:B+(a()-.5)*.6,y:G,z:ao+.25+a()*.3,s:1.1+a()*.9}),a()<.14&&!i.isSolid(A.tx,A.ty-2)){let K={x:B+(a()-.5)*.5,y:A.ty-.15,z:qs+.12,len:1.2+a()*2.2};(h?.(K.x,K.y-K.len,K.y)?x:de).push(K)}}let E=A=>(r&&A.traverse(B=>{B.castShadow=!1}),A),H=[L.flowerMagenta,L.flowerRed,L.flowerOrange,L.flowerWhite,L.flowerViolet];v.length&&o.add(Xo(v,vn)),M.length&&o.add(E(Xo(M,A=>xn(A,H)))),p.length&&o.add(E(Xo(p,kn))),b.length&&o.add(E(Xo(b,Sn))),g.length&&o.add(E(Xo(g,Rn,ni,.2)));let F=i.w,P=await yr({scene:o,level:e,camera:s.camera.cam,tier:t,waterY:io,renderer:s.renderer,focus:()=>s.camera.focus});n.push(...P.updaters),s.sunDir=P.sunDir,s.env=P;let z=P.sun,U=z.shadow.mapSize.x,N=Cc(z,P.sunDir,s,U);if(N(),n.push(N),!r){let A=wn({count:70,area:{x0:-16,x1:16,y0:0,y1:10,z0:-4,z1:4}});A.setPixelRatio(s.renderer.getPixelRatio()),n.push(()=>{A.points.position.x=s.camera.focus.x,A.points.position.y=s.camera.focus.y-4}),o.add(A.points);let B=An(4,{x0:4,x1:F-4,y0:2,y1:7,z0:-1.5,z1:1.5});o.add(B.group),n.push(G=>B.update(G))}let re=P.atmosphere;if(re){for(let A of c)A.yBottom===0&&re.addShoreBox?.(A.x0-.3,ao-.3,A.x1+.3,qs+.3);for(let A of Hc(e.def,s.assets,Gs))re.addShoreCircle?.(A.x,A.z,Math.max(A.rx,A.rz),0)}function ne(A,B){let G=A.clone(),Q=G.attributes.position,oe=B.clone().invert(),pe=new I;G.userData={};for(let ae=0;ae<Q.count;ae++)pe.fromBufferAttribute(Q,ae).applyMatrix4(B),pe.z>.25&&pe.y>.12&&(pe.y=.12+(pe.y-.12)*.42,pe.applyMatrix4(oe),Q.setXYZ(ae,pe.x,pe.y,pe.z));return Q.needsUpdate=!0,G.computeBoundingSphere(),G}if(s.assets?.has("rope_bridge_segment")){let A=[];for(let oe=0;oe<i.h;oe++)for(let pe=0;pe<i.w;pe++)i.get(pe,oe)===ze.ONEWAY&&A.push(pe,oe);let B=s.assets.clone("rope_bridge_segment");B.updateMatrixWorld(!0);let G=new qe,Q=new Map;for(let oe=0;oe<A.length;oe+=2){let pe=Math.floor(A[oe]/ni),ae=Q.get(pe);ae||Q.set(pe,ae=[]),ae.push(A[oe],A[oe+1])}B.traverse(oe=>{if(!oe.isMesh||!A.length)return;let pe=ne(oe.geometry,oe.matrixWorld);for(let ae of Q.values()){let de=new et(pe,oe.material,ae.length/2);for(let be=0;be<ae.length;be+=2)de.setMatrixAt(be/2,G.makeTranslation(ae[be]+.5,ae[be+1]+.93,0).multiply(oe.matrixWorld));oe.customDepthMaterial&&(de.customDepthMaterial=oe.customDepthMaterial),de.castShadow=!0,de.receiveShadow=!0,de.computeBoundingSphere(),de.matrixAutoUpdate=!1,o.add(de)}})}if(s.assets&&e.def.props)for(let A of e.def.props){if(!s.assets.has(A.name)||r&&A.hi)continue;let B=s.assets.clone(A.name);B.position.set(A.x,A.y,A.z),B.scale.setScalar(A.s??1),B.rotation.y=A.ry??0,A.z<=(r?ao-1:-8)&&B.traverse(G=>{G.isMesh&&(G.castShadow=!1)}),o.add(B)}return{updaters:n,sun:z}}var zt=Math.PI/180,Z=Object.freeze({handY:1.95,comOff:1,bodyMid:1.14,rMin:1.1,tipGrip:.1,grabR:.5,gripLo:1,gripHi:2.05,grabSettle:.1,regrabSame:.3,regrabHurt:.6,g:40,thetaMax:60,thetaEntryMax:75,pumpA:13,pumpStartW:.5,pumpDeadX:.2,dampPump:.1,dampIdle:.45,dampSettle:1.6,settleAfter:1.2,settleRamp:.6,climbUp:3.2,slideDown:5.5,climbRunMul:1.5,vertMaxX:.55,tipDropHold:.18,boostVx:1.2,boostVy:5.5,releaseVyMin:10.5,floorK:.55,floorFrom:.2,floorTo:.5,stickPick:.35,releaseGrace:.1,graceMinAmp:15,snapCoyote:.12,dropVxMul:.5,gpLockAfterDrop:.15,bumpRestitution:.35,dismountSpeed:3,dismountGap:.5,freeLenK:.6,freeDamp:2.2,swayDefault:3,swayPeriod:3.2,frayMin:.9,restoreAfter:1,restoreUncoil:.35,camAnchorLift:1,camRevealZoom:1.65,facingTau:1.5,facingFlip:.5,swingMax:60,periodMin:1.4,periodMax:3.2}),bt=(s,e,t)=>s<e?e:s>t?t:s,no=(s,e,t)=>{let o=bt((t-s)/(e-s),0,1);return o*o*(3-2*o)};function ro(s,e,t){let i=1-(.5*(e*t)**2+Z.g*t*(1-Math.cos(s)))/(Z.g*t);return i<=-1?Math.PI:Math.acos(bt(i,-1,1))}function Is(s,e){return Math.sqrt(2*Z.g*e*(1-Math.cos(s)))}function ri(s,e,t){return Math.sqrt(Math.max(0,2*Z.g*(Math.cos(s)-Math.cos(e))/t))}function _r(s,e,t,o){return ro(e,s,t)>o?Math.sign(s)*ri(e,o,t):s}function Hr(s){return 2*Math.PI*Math.sqrt((s-Z.tipGrip+Z.comOff)/Z.g)}function zr(s,e,t=1){let o=s.r+Z.comOff,i=s.w*o,a=s.amp,n=s.vb,r=Math.abs(e)>Z.pumpDeadX?Math.sign(e):0,l=r||s.facing,h,c=!1;s.sinceApex<=Z.releaseGrace*t&&a>=Z.graceMinAmp*zt&&s.apexDir===l?(h=s.apexDir,c=!0):r&&Math.abs(i)<Z.stickPick*n?h=r:Math.abs(i)>.6?h=Math.sign(i):h=l;let f=!c&&Math.sign(i)===h?Math.abs(i):0,u=s.th*h/Math.max(a,.001);u>0&&(f=Math.max(f,Z.floorK*n*no(Z.floorFrom,Z.floorTo,u)));let d=f*h*Math.cos(s.th)+Z.boostVx*h,m=Math.max(f*h*Math.sin(s.th)+Z.boostVy,Z.releaseVyMin),v=c||u>.75;return{vx:d,vy:m,d:h,top:v,perfect:v&&a>=.9*Z.thetaMax*zt}}function li(s,e,t,o,i,a,n,r){let l=(d,m,v,M,p,b)=>(v-d)*(b-m)-(M-m)*(p-d),h=l(s,e,t,o,i,a),c=l(s,e,t,o,n,r),f=l(i,a,n,r,s,e),u=l(i,a,n,r,t,o);return(h>0&&c<0||h<0&&c>0)&&(f>0&&u<0||f<0&&u>0)?0:Math.min(Ks(s,e,i,a,n,r),Ks(t,o,i,a,n,r),Ks(i,a,s,e,t,o),Ks(n,r,s,e,t,o))}function Ks(s,e,t,o,i,a){let n=i-t,r=a-o,l=n*n+r*r||1e-12,h=bt(((s-t)*n+(e-o)*r)/l,0,1);return Math.hypot(s-t-h*n,e-o-h*r)}var Ao=Object.freeze({fb:.35,hull:.7,K:49,C:4.2,drag:3,landK:.05,landHeavy:3,gpDunk:9,washZ:-.55,swept:1,enemySwept:.3,tipTime:.5,gAir:80,maxFall:23,plungePush:3,Kplunge:100,Cplunge:2.8,surfaceZ:-.4,popWindow:.4,popVel:22,restockDelay:1,restockDist:2.5,slideIn:.6,strandAfter:2,strandClear:12,maxRafts:10,wMin:3,wMax:6,riderIn:.04,riderTol:.08,enemyUp:.5,enemyDown:.05});function Pr(s,e){if(!s||e.liana)return null;let t=s.reachAt(e.x);return!t||t.kind==="shallow"?null:e.y<t.deck-Ao.fb-Ao.swept?t:null}var $={width:.62,height:1.62,crouchHeight:1,walkMax:6.2,runMax:10.2,crouchMax:2.4,accelGround:44,accelRun:18,decelGround:38,skidDecel:64,skidMin:3,turnBoost:1.6,crouchDecel:13,accelAir:28,accelAirTurn:40,decelAir:7,gravityUp:36,gravityHoldApex:19,gravityCut:70,gravityDown:80,maxFall:23,jumpVel:17.4,runJumpBonus:1.3,apexThreshold:2.6,coyote:.1,buffer:.13,wallSlideMax:3.6,wallSlideAccel:22,wallGrabVy:-.6,wallProbe:.08,wallJumpProbe:.22,wallJumpVx:8.6,wallJumpVy:16.4,wallJumpMaxRise:8,wallLock:.15,wallStick:.1,wallReturn:.3,wallReturnMul:.3,wallCoyote:.12,gpHang:.2,gpSpeed:28,gpRecover:.14,gpRiseMax:3,gpBounce:17.5,stompBounce:12.5,stompBounceHeld:17,stompLateJump:.1,cornerNudge:.34,blockNudge:.12,ledgeAssist:.3,hurtInvuln:1.6,hurtKnock:7,hurtLock:.3},Js=Object.freeze({vy:8,below:3,cols:4,rope:2,fade:.3}),it=0,Qo=1,lo=2,Ys=3,zc=.3,Zo=class{constructor(e,t,o){this.game=e,this.x=t,this.y=o,this.px=t,this.py=o,this.vx=0,this.vy=0,this.h=$.height,this.facing=1,this.grounded=!1,this.onOneWay=!1,this.sinceGround=1,this.sincePress=1,this.coyoteT=0,this.bufferT=0,this.jumping=!1,this.launched=!1,this.jumpHeld=!1,this.wall=0,this.prevWall=0,this.wallContact=0,this.wallStickT=0,this.wallLockT=0,this.lastWallJumpDir=0,this.wallSlideT=0,this.wallClimbT=9,this.wallEmitted=!1,this.wallPushSide=0,this.wallPushT=9,this.skid=!1,this.skidEmitted=!1,this.crouch=!1,this.gp=it,this.gpT=0,this.gpQueued=!1,this.dropT=0,this.bounceT=9,this.invulnT=0,this.hurtT=9,this.dead=!1,this.power=0,this.airT=0,this.lastGroundY=o,this.peakY=o,this.lastImpact=.5,this.stepAcc=0,this.onSpring=!1,this.liana=null,this.lianaCarry=!1,this.lastLiana=null,this.lastLianaT=9,this.lastLianaLock=0,this.lastLianaNeedExit=!1,this.lastLianaExited=!0,this.gpLockT=0,this.snapState=null,this.snapT=9,this.visTh=0,this.pvisTh=0,this.visW=0,this.lianaSnapX=0,this.lianaSnapY=0,this.lianaCatchT=-9,this.lianaLaunchT=9,this.lianaLaunchTop=!1,this.lianaDropT=9,this.doomT=-1,this.raft=null,this.carryVx=0,this.popT=9,this._anim={vx:0,vy:0,grounded:!0,runSpeed:$.runMax,wall:0,skid:!1,crouch:!1,groundPound:0,glide:!1,hurt:!1,pose:void 0,landImpact:.5,swingTh:0,liana:null,lianaLaunch:null,lianaDrop:-1},this._animLiana={th:0,w:0,vt:0,r:0,amp:0,pump:0,climb:!1,slide:!1,fray01:0,facing:1,catchT:0},this._animLaunch={t:0,top:!1}}get aabb(){let e=$.width/2;return{x0:this.x-e,x1:this.x+e,y0:this.y,y1:this.y+this.h}}get coyote(){return $.coyote*(this.game.diff?.coyoteMul??1)}get buffer(){return $.buffer*(this.game.diff?.bufferMul??1)}get groundPounding(){return this.gp!==it}step(e,t){let o=this.game,i=o.map,a=o.events;if(this.px=this.x,this.py=this.y,this.pvisTh=this.visTh,this.frame=(this.frame||0)+1,this.dead)return;this.invulnT>0&&(this.invulnT-=e),this.hurtT+=e,this.bounceT+=e,this.wallClimbT+=e,this.wallPushT+=e,this.dropT>0&&(this.dropT-=e),this.gpLockT>0&&(this.gpLockT-=e),this.lastLianaT+=e,this.lianaLaunchT+=e,this.lianaDropT+=e,this.popT+=e;let n=t.axisX(),r=t.held("run"),l=t.held("down"),h=t.pressed("jump"),c=t.pressed("down");if(this.jumpHeld=t.held("jump"),this.liana){this.stepLiana(e,t,n,r,l,h);return}(this.visTh!==0||this.visW!==0)&&this.settleSwingTilt(e),this.snapState&&(this.snapT+=e,h&&this.snapT<=Z.snapCoyote*(o.diff?.coyoteMul??1)?(this.launchFromLiana(this.snapState,n,!0),h=!1):this.snapT>.5&&(this.snapState=null)),h?this.sincePress=0:this.sincePress+=e;let f=this.hurtT<$.hurtLock,u=!f&&Math.abs(n)>.2?Math.sign(n):0,d=l&&!f&&(t.lastDevice!=="touch"||Math.abs(n)<.55);this.grounded&&d&&this.gp===it?this.setCrouch(!0):this.crouch&&(!d||!this.grounded)&&this.hasHeadroom($.height)&&this.setCrouch(!1);let m=Math.abs(n)>.2?Math.min(1,Math.abs(n)*1.25):1,v=(this.crouch&&this.grounded?$.crouchMax:r||this.lianaCarry?$.runMax:$.walkMax)*m;if(this.skid=!1,this.gp!==it)this.vx=co(this.vx,0,60*e);else if(this.wallLockT>0)this.wallLockT-=e,u!==0&&u!==this.lastWallJumpDir&&(this.facing=u);else if(this.grounded)if(u!==0){if(Math.sign(this.vx)===-u&&Math.abs(this.vx)>$.skidMin&&!this.crouch)this.vx+=u*$.skidDecel*e,this.skid=!0,Math.sign(this.vx)!==-u&&(this.vx=u*$.turnBoost),this.skidEmitted||(a.emit(me.SKID,{x:this.x,y:this.y,dir:u}),this.skidEmitted=!0);else if(Math.abs(this.vx)>v&&Math.sign(this.vx)===u)this.vx=co(this.vx,u*v,(this.crouch?$.crouchDecel:$.decelGround*.5)*e),this.skidEmitted=!1;else{let z=Math.abs(this.vx)>$.walkMax?$.accelRun:$.accelGround;this.vx=co(this.vx,u*v,z*e),this.skidEmitted=!1}this.facing=u}else this.vx=co(this.vx,0,(this.crouch?$.crouchDecel:$.decelGround)*e),this.skidEmitted=!1;else if(u!==0){let z=Math.sign(this.vx)===-u,U=u===this.lastWallJumpDir&&this.wallClimbT<$.wallLock+$.wallReturn?$.wallReturnMul:1;z?this.vx+=u*$.accelAirTurn*U*e:Math.abs(this.vx)<v&&(this.vx=Math.min(Math.abs(this.vx)+$.accelAir*U*e,v)*u),this.facing=u}else this.vx=co(this.vx,0,$.decelAir*e);this.vx=Bt(this.vx,-$.runMax*1.15,$.runMax*1.15);let M=!this.grounded;this.wallContact=0,M&&this.gp===it&&(u!==0&&this.touchingWall(u,$.wallJumpProbe)?(this.wallContact=u,this.wallPushSide=u,this.wallPushT=0):this.prevWall&&this.touchingWall(this.prevWall,$.wallJumpProbe)?this.wallContact=this.prevWall:this.wallPushT<$.wallCoyote&&this.touchingWall(this.wallPushSide,$.wallJumpProbe)?this.wallContact=this.wallPushSide:this.wallClimbT<.8&&this.touchingWall(-this.lastWallJumpDir,$.wallJumpProbe)&&(this.wallContact=-this.lastWallJumpDir));let p=this.wall;this.wall=0,M&&this.gp===it&&this.vy<.5&&!f&&(u!==0&&this.touchingWall(u,$.wallProbe)?this.wall=u:this.prevWall&&this.wallStickT>0&&this.touchingWall(this.prevWall,$.wallProbe)&&(this.wall=this.prevWall)),this.wall?(u===this.wall?this.wallStickT=$.wallStick:(this.wallStickT-=e,u===-this.wall&&(this.vx=0)),this.prevWall=this.wall,this.lianaCarry=!1,this.facing=-this.wall,p||(this.wallSlideT=0,this.vy<$.wallGrabVy&&(this.vy=Math.max(this.vy,-1.2))),this.wallSlideT+=e,this.vx*this.wall>0&&(this.vx=0),this.moveX(this.wall*($.wallProbe+.01),o.map)):(this.wallStickT=0,this.wallSlideT=0,this.wallContact||(this.prevWall=0)),this.wall&&d&&(this.wall=0,this.wallStickT=0),this.wall&&this.vy<0&&!this.wallEmitted?(a.emit(me.WALL_SLIDE,{x:this.x,y:this.y,dir:this.wall,active:!0}),this.wallEmitted=!0):(!this.wall||this.vy>=0)&&this.wallEmitted&&(a.emit(me.WALL_SLIDE,{x:this.x,y:this.y,dir:0,active:!1}),this.wallEmitted=!1),this.grounded?(this.sinceGround=0,this.airT=0):(this.sinceGround+=e,this.airT+=e),this.grounded||this.wall?this.peakY=this.y:this.y>this.peakY&&(this.peakY=this.y),h&&(this.gp===Qo||this.gp===lo)?this.popArm=!0:this.gp===it&&(this.popArm=!1);let b=this.popArm&&this.gp===Ys&&this.raft&&this.popT<=Ao.popWindow*(this.game.diff?.bufferMul??1);(this.sincePress<=this.buffer||b)&&!f&&this.gp!==lo&&this.gp!==Qo&&(this.grounded&&d&&this.onOneWay&&this.standingOnlyOnOneWay()?this.dropThrough():this.sinceGround<=this.coyote&&!this.jumping&&this.dropT<=0?this.groundJump():M&&(this.wall||this.wallContact&&this.vy<$.wallJumpMaxRise)&&this.wallJump(this.wall||this.wallContact)),h&&this.bounceT<$.stompLateJump&&this.vy>0&&this.vy<$.stompBounceHeld&&(this.vy=$.stompBounceHeld-($.stompLateJump>0?this.bounceT*$.gravityUp:0),this.jumping=!0,this.sincePress=1),M&&this.gp===it&&!f&&this.dropT<=0&&this.gpLockT<=0?(c&&!this.wall&&(this.gpQueued=!0),this.gpQueued&&(!l||this.wall)&&(this.gpQueued=!1),this.gpQueued&&this.vy<=$.gpRiseMax&&this.airT>.05&&this.startGroundPound()):this.grounded&&(this.gpQueued=!1);let w=$.maxFall;if(this.gp===Qo)this.gpT+=e,this.vy=0,this.gpT>=$.gpHang&&(this.gp=lo,this.vy=-$.gpSpeed);else if(this.gp===lo)this.vy=-$.gpSpeed,w=$.gpSpeed;else if(this.gp===Ys)this.gpT+=e,this.gpT>=$.gpRecover&&(this.gp=it),this.vy-=$.gravityDown*e;else{let z=this.launched&&this.jumpHeld&&Math.abs(this.vy)<$.apexThreshold,U;this.vy>0?U=this.jumping&&!this.jumpHeld?$.gravityCut:z?$.gravityHoldApex:$.gravityUp:U=z?$.gravityHoldApex:$.gravityDown,this.vy-=U*e,this.wall&&this.vy<0&&(w=$.wallSlideMax,this.vy<-w?this.vy=co(this.vy,-w,90*e):this.vy=Math.max(this.vy,$.wallGrabVy-$.wallSlideAccel*this.wallSlideT))}this.vy<-w&&(this.vy=co(this.vy,-w,120*e));let x=this.grounded,C=-this.vy,E=this.vx*e,H=this.vy*e,F=Math.max(1,Math.ceil(Math.max(Math.abs(E),Math.abs(H))/zc));this.grounded=!1,this.onOneWay=!1;for(let z=0;z<F;z++)this.moveX(this.vx*e/F,i),this.moveY(this.vy*e/F,i);this.grounded&&!x&&this.onLand(C),this.grounded&&Math.abs(this.vx)>1&&(this.stepAcc+=Math.abs(this.vx)*e,this.stepAcc>1.35&&(this.stepAcc=0,a.emit(me.STEP,{x:this.x,y:this.y,speed:Math.abs(this.vx)}))),this.carryVx&&this.applyCarry(e),!this.grounded&&o.lianas?.length&&this.tryGrabLiana(),this.resolveEnemies(),this.overlapsHazard(i)&&this.hurt(this.x-this.facing,"hazard");let P=o.diff;if(this.doomT>=0){this.doomT+=e,(this.doomT>=Js.fade-1e-9||this.y<-6)&&this.die("pit");return}if(o.level?.def?.fallDoom&&!this.dead&&this.fallIsDoomed()){if(P?.pitRescue&&o.startRescue?.(this))return;this.doomT=0,a.emit(me.DOOM,{x:this.x,y:this.y,vx:this.vx,vy:this.vy});return}if(!(P?.pitRescue&&this.y<P.pitRescueY&&!this.dead&&o.startRescue?.(this))&&(this.y<-6&&this.die("pit"),o.river&&!this.dead&&o.state==="play")){let z=Pr(o.river,this);z&&this.swept(z)}}applyCarry(e){if(this.grounded||this.wall||this.liana){this.carryVx=0;return}let t=this.x,o=this.vx,i=this.carryVx*e;this.moveX(i,this.game.map),Math.abs(this.x-(t+i))>1e-6&&(this.carryVx=0,this.vx=o)}swept(e){let t=this.game;if(e.ashore&&t.startRescue?.(this,{to:{x:e.ashore[0],y:e.ashore[1]},free:!0})){t.events.emit(me.RAFT,{x:this.x,y:this.y,w:0,id:"",phase:"ashore",toX:e.ashore[0],toY:e.ashore[1]});return}t.diff?.pitRescue&&t.startRescue?.(this)||this.die("water")}fallIsDoomed(){let e=this.game,t=e.map,o=Js;if(this.grounded||this.liana||this.vy>=-o.vy||this.y>(e.safeGround?.y??this.y)-o.below)return!1;let i=Math.floor(this.x),a=Math.floor(this.y+1e-6)-1;for(let h=i-o.cols;h<=i+o.cols;h++)if(!(h<0||h>=t.w)){for(let c=Math.min(a,t.h-1);c>=0;c--)if((t.isSolid(h,c)||t.isOneWay(h,c))&&!t.isSolid(h,c+1))return!1}let n=this.x,r=this.y+Z.gripLo,l=this.y+Z.gripHi;for(let h of e.lianas??[]){if(h.dead||h.snapped||Math.abs(h.x-n)>h.len+o.rope+1)continue;let c=h.angleNow();if(li(h.x,h.y,h.x+h.len*Math.sin(c),h.y-h.len*Math.cos(c),n,r,n,l)<=o.rope)return!1}return!0}onLand(e){let t=this.game.events;if(this.jumping=!1,this.launched=!1,this.lianaCarry=!1,this.lastLianaNeedExit=!1,this.lastGroundY=this.y,this.gp===lo)this.gp=Ys,this.gpT=0,t.emit(me.GROUND_POUND,{x:this.x,y:this.y,phase:"land",impact:1}),this.lastImpact=1,t.emit(me.LAND,{x:this.x,y:this.y,impact:1});else{let o=Bt((this.peakY-this.y-3.5)/5,0,1);this.lastImpact=o,t.emit(me.LAND,{x:this.x,y:this.y,impact:o,fallSpeed:e})}this.sincePress<=this.buffer&&this.gp!==Ys&&(this.game.input.held("down")&&this.onOneWay&&this.standingOnlyOnOneWay()||this.groundJump())}groundJump(){if(this.raft&&this.popT<=Ao.popWindow*(this.game.diff?.bufferMul??1)){this.popT=9,this.spring(Ao.popVel,"pop");return}let e=Math.abs(this.vx),t=$.runJumpBonus*Bt((e-2)/($.runMax-2),0,1);this.crouch&&this.hasHeadroom($.height)&&this.setCrouch(!1),this.doJump($.jumpVel+t,"ground")}wallJump(e){this.vx=-e*$.wallJumpVx,this.facing=-e,this.lastWallJumpDir=e,this.wallLockT=$.wallLock,this.wallStickT=0,this.wall=0,this.prevWall=0,this.wallClimbT=0,this.doJump($.wallJumpVy,"wall"),this.jumping=!1}doJump(e,t){this.vy=e,this.jumping=!0,this.launched=!0,this.grounded=!1,this.sinceGround=9,this.sincePress=9,this.gp=it,this.gpQueued=!1,this.game.events.emit(me.JUMP,{x:this.x,y:this.y,kind:t})}dropThrough(){this.y-=.02,this.vy=Math.min(this.vy,-1.5),this.grounded=!1,this.onOneWay=!1,this.sinceGround=9,this.sincePress=9,this.dropT=.22,this.jumping=!1,this.launched=!1,this.crouch&&this.hasHeadroom($.height)&&this.setCrouch(!1)}startGroundPound(){this.gp=Qo,this.gpT=0,this.gpQueued=!1,this.vx=0,this.vy=0,this.jumping=!1,this.launched=!1,this.game.events.emit(me.GROUND_POUND,{x:this.x,y:this.y,phase:"start"})}bounce(){if(this.gp===lo||this.gp===Qo)this.gp=it,this.vy=$.gpBounce,this.game.events.emit(me.GROUND_POUND,{x:this.x,y:this.y,phase:"bounce"});else{let e=this.jumpHeld||this.sincePress<=this.buffer;this.vy=e?$.stompBounceHeld:$.stompBounce}this.jumping=!0,this.launched=!0,this.grounded=!1,this.sinceGround=9,this.sincePress=9,this.bounceT=0}spring(e=24,t="spring"){this.vy=e,this.jumping=!1,this.launched=!0,this.grounded=!1,this.sinceGround=9,this.gp=it,this.gpQueued=!1,t==="pop"&&(this.sincePress=9),this.crouch&&this.hasHeadroom($.height)&&this.setCrouch(!1),this.game.events.emit(me.JUMP,{x:this.x,y:this.y,kind:t})}hurt(e=this.x-this.facing,t="enemy"){if(this.invulnT>0||this.dead)return;let o=this.game,i=o.diff??{};if(!i.invincible){if(this.power>0&&!i.oneHit){this.power=0,this.knockback(e,t);return}if(this.power=0,o.stats&&o.stats.hearts>1){o.loseHeart(),this.knockback(e,t);return}this.die(t)}}knockback(e,t="enemy"){this.liana&&this.leaveLiana("hurt"),this.lianaCarry=!1,this.carryVx=0,this.invulnT=$.hurtInvuln*(this.game.diff?.hurtInvulnMul??1),this.hurtT=0,this.gp=it,this.gpQueued=!1,this.wall=0,this.wallLockT=0,this.vx=Math.sign(this.x-e||-this.facing)*$.hurtKnock,this.vy=9,this.jumping=!1,this.launched=!1,this.grounded=!1,this.sinceGround=9,this.game.events.emit(me.HURT,{x:this.x,y:this.y,cause:t,hearts:this.game.stats?.hearts})}die(e){this.dead||(this.liana&&this.leaveLiana("death"),this.lianaCarry=!1,this.lastLiana=null,this.snapState=null,this.visTh=this.pvisTh=this.visW=0,this.carryVx=0,this.raft=null,this.dead=!0,this.vx=0,this.vy=0,this.gp=it,this.crouch=!1,this.h=$.height,this.game.events.emit(me.DIE,{x:this.x,y:this.y,cause:e}))}resetMotion(){this.liana&&this.leaveLiana("reset"),this.vx=this.vy=0,this.gp=it,this.gpQueued=!1,this.wall=0,this.prevWall=0,this.wallLockT=0,this.wallStickT=0,this.wallClimbT=9,this.wallPushT=9,this.lastWallJumpDir=0,this.jumping=this.launched=!1,this.sinceGround=1,this.sincePress=1,this.dropT=0,this.hurtT=9,this.bounceT=9,this.crouch=!1,this.h=$.height,this.skid=!1,this.peakY=-1/0,this.lianaCarry=!1,this.lastLiana=null,this.lastLianaNeedExit=!1,this.snapState=null,this.gpLockT=0,this.visTh=this.pvisTh=this.visW=0,this.doomT=-1,this.carryVx=0,this.raft=null,this.popT=9}animState(e=!1,t=void 0){let o=this._anim;o.vx=this.vx,o.vy=this.vy,o.grounded=this.grounded,o.runSpeed=$.runMax,o.wall=this.wall&&this.vy<.5?this.wall:0,o.skid=this.skid,o.crouch=this.crouch&&this.grounded,o.groundPound=this.gp,o.glide=!1,o.hurt=e||this.hurtT<.25,o.pose=t,o.landImpact=this.lastImpact,o.swingTh=this.visTh;let i=this.liana;if(i){let a=this._animLiana,n=i.e,r=i.r+Z.comOff;a.th=i.th,a.w=i.w,a.vt=i.w*r,a.r=i.r,a.amp=i.amp,a.pump=i.pump,a.climb=i.climb,a.slide=i.slide,a.fray01=n.fray?Math.min(1,n.frayT/(n.fray*(this.game.diff?.frayMul??1))):0,a.facing=i.facing,a.catchT=i.t,o.liana=a}else o.liana=null;return this.lianaLaunchT<.35?(this._animLaunch.t=this.lianaLaunchT,this._animLaunch.top=this.lianaLaunchTop,o.lianaLaunch=this._animLaunch):o.lianaLaunch=null,o.lianaDrop=this.lianaDropT<.2?this.lianaDropT:-1,o}tryGrabLiana(){let e=this.game;if(this.grounded||this.dead||this.gp!==it||this.hurtT<$.hurtLock||e.state!=="play"||this.doomT>=0)return!1;if(this.carryVx){let l=this.carryVx;this.vx+=l,this.carryVx=0;let h=this.tryGrabLiana();return h||(this.vx-=l,this.carryVx=l),h}let t=Z.grabR*(e.diff?.lianaGrabMul??1),o=this.x,i=this.y+Z.gripLo,a=this.y+Z.gripHi,n=null,r=1/0;for(let l of e.lianas){if(l.dead||Math.abs(l.x-o)>l.len+2)continue;let h=l.angleNow(),c=li(l.x,l.y,l.x+l.len*Math.sin(h),l.y-l.len*Math.cos(h),o,i,o,a);if(l===this.lastLiana){let f=this.lastLianaT<this.lastLianaLock||this.lastLianaNeedExit&&!this.lastLianaExited;if(c>t&&(this.lastLianaExited=!0),f)continue}l.snapped||c>t||c>=r||(n=l,r=c)}return n?this.grabLiana(n):!1}grabLiana(e){let t=this.game,o=t.events,i=e.angleNow(),a=Math.sin(i),n=-Math.cos(i),r=Bt((this.x-e.x)*a+(this.y+Z.handY-e.y)*n,Z.rMin,e.len-Z.tipGrip);if(!this.bodyFreeAt(e,i,r))return!1;let l=r+Z.comOff,h=this.vx,c=this.vy,f=e.driven?e.angVelAt(t.t):_r((h*Math.cos(i)+c*Math.sin(i))/l,i,l,Z.thetaEntryMax*zt),u=e.driven?e.A:ro(i,f,l),d=Math.abs(h)>1?Math.sign(h):this.facing;this.liana={e,r,th:i,w:f,t:0,amp:u,vb:e.driven?e.A*e.W*l:Is(u,l),sinceApex:9,apexDir:0,idleT:0,tipDownT:0,facing:d,facingEMA:d,catchV:Math.hypot(h,c),pump:0,climb:!1,slide:!1,bumpT:9},this.grounded=!1,this.onOneWay=!1,this.sinceGround=9,this.sincePress=9,this.jumping=!1,this.launched=!1,this.lianaCarry=!1,this.gp=it,this.gpQueued=!1,this.skid=!1,this.wallEmitted&&(o.emit(me.WALL_SLIDE,{x:this.x,y:this.y,dir:0,active:!1}),this.wallEmitted=!1),this.wall=0,this.prevWall=0,this.wallContact=0,this.wallStickT=0,this.wallLockT=0,this.lastWallJumpDir=0,this.wallClimbT=9,this.setCrouch(!1),this.snapState=null,this.facing=d;let m=this.x,v=this.y;this.placeOnLiana(e,this.liana),this.lianaSnapX=m-this.x,this.lianaSnapY=v-this.y,this.lianaCatchT=t.t,this.setSwingVelocity(this.liana),this.visTh=i,this.visW=0,e.loaded=!0;let M=e.x+r*a,p=e.y+r*n;return o.emit(me.LIANA,{x:this.x,y:this.y,phase:"grab",id:e.id,speed01:Bt(this.liana.catchV/14,0,1),hx:M,hy:p}),!0}stepLiana(e,t,o,i,a,n){let r=this.game,l=r.events,h=this.liana,c=h.e;h.t+=e,h.sinceApex+=e;let f=Math.abs(o)<Z.vertMaxX;if(n&&h.t>=Z.grabSettle){a&&f?this.dropFromLiana("jump"):this.launchFromLiana(h,o);return}let u=h.r>=c.len-Z.tipGrip-1e-9;if(a&&f&&u){if(h.tipDownT+=e,h.tipDownT>=Z.tipDropHold-1e-9){this.dropFromLiana("tip");return}}else h.tipDownT=0;let d=t.held("up");if(h.climb=!1,h.slide=!1,f&&d!==a){let C=Bt(h.r+(d?-Z.climbUp*(i?Z.climbRunMul:1):Z.slideDown)*e,Z.rMin,c.len-Z.tipGrip);C!==h.r&&this.bodyFreeAt(c,h.th,C)&&(c.driven||(h.w=Math.sign(h.w)*ri(h.th,ro(h.th,h.w,h.r+Z.comOff),C+Z.comOff)),h.r=C,h.climb=d,h.slide=!d)}let m=h.climb||h.slide,v=h.r+Z.comOff,M=h.w,p=h.th,b=Math.abs(o)>Z.pumpDeadX&&!m?Math.sign(o):0;if(h.pump=b,h.idleT=b||m?0:h.idleT+e,c.driven)h.th=c.angleAt(r.t),h.w=c.angVelAt(r.t),h.amp=c.A,h.vb=c.A*c.W*v;else{let C=Math.min(1,1.25*Math.abs(o)),E=b?Z.dampPump:Z.dampIdle+(Z.dampSettle-Z.dampIdle)*Bt((h.idleT-Z.settleAfter)/Z.settleRamp,0,1),H=-(Z.g/v)*Math.sin(h.th)-E*h.w;b&&(b*h.w>=0||Math.abs(h.w)<Z.pumpStartW)&&ro(h.th,h.w,v)<(c.pumpMax??Z.thetaMax)*zt&&(H+=Z.pumpA*C*b/v),h.w+=H*e,h.th+=h.w*e,h.amp=ro(h.th,h.w,v),h.vb=Is(h.amp,v)}M&&Math.sign(h.w)!==Math.sign(M)&&(h.apexDir=Math.sign(M),h.sinceApex=0);let g=Math.abs(o)>Z.pumpDeadX?Math.sign(o):0;g&&(h.facingEMA+=(g-h.facingEMA)*(1-Math.exp(-e/Z.facingTau)),h.facingEMA*h.facing<-Z.facingFlip&&(h.facing=-h.facing)),this.facing=h.facing,h.bumpT+=e,this.placeOnLiana(c,h);let w=h.w*v;if(this.bodyFree()){if(a&&f&&Math.abs(w)<Z.dismountSpeed){let C=this.lianaFloor(Z.dismountGap,0);if(C!==null&&this.dismountLiana(C))return}}else{let C=this.lianaFloor(0,.6);if(C!==null&&Math.abs(w)<Z.dismountSpeed&&this.dismountLiana(C))return;if(h.th=p,this.placeOnLiana(c,h),c.driven){this.setSwingVelocity(h),this.dropFromLiana("bump",!1);return}h.w=-M*Z.bumpRestitution,h.amp=ro(h.th,h.w,v),h.vb=Is(h.amp,v),h.bumpT>=.25&&(h.bumpT=0,l.emit(me.LIANA,{x:this.x,y:this.y,phase:"bump",id:c.id}))}this.setSwingVelocity(h),this.grounded=!1,this.visTh=h.th,this.visW=0,this.resolveEnemies(),this.overlapsHazard(r.map)&&this.hurt(this.x-this.facing,"hazard");let x=r.diff;x?.pitRescue&&this.y<x.pitRescueY&&!this.dead&&r.startRescue?.(this)||this.y<-6&&this.die("pit")}placeOnLiana(e,t){let o=t.r+Z.bodyMid;this.x=e.x+o*Math.sin(t.th),this.y=e.y-o*Math.cos(t.th)-$.height/2}setSwingVelocity(e){let t=e.w*(e.r+Z.bodyMid);this.vx=t*Math.cos(e.th),this.vy=t*Math.sin(e.th)}bodyFreeAt(e,t,o){let i=o+Z.bodyMid,a=e.x+i*Math.sin(t),n=e.y-i*Math.cos(t)-$.height/2,r=this.game.map,l=$.width/2,h=Math.floor(a-l+.001),c=Math.floor(a+l-.001);for(let f=Math.floor(n+.001);f<=Math.floor(n+$.height-.001);f++)for(let u=h;u<=c;u++)if(r.isSolid(u,f))return!1;return!0}lianaFloor(e,t){let o=this.game.map,i=$.width/2,a=Math.floor(this.x-i+.001),n=Math.floor(this.x+i-.001);for(let r=Math.floor(this.y+t-.001);r>=Math.floor(this.y-e);r--)for(let l=a;l<=n;l++){if(!o.isSolid(l,r))continue;let h=r+1;return h-this.y<=t+1e-9&&this.y-h<=e+1e-9?h:null}return null}leaveLiana(e){let t=this.liana;if(!t)return;let o=t.e;this.liana=null,o.loaded=!1,e!=="snap"&&o.onRelease?.(t.th,t.w),this.lastLiana=o,this.lastLianaT=0,this.lastLianaLock=e==="hurt"?Z.regrabHurt:Z.regrabSame,this.lastLianaNeedExit=e==="drop"||e==="dismount",this.lastLianaExited=!1,this.peakY=this.y,this.visW=0}launchFromLiana(e,t,o=!1){let i=this.game,a=i.events,n=e.e,r=zr(e,t,i.diff?.coyoteMul??1);o?this.snapState=null:this.leaveLiana("launch"),this.vx=Bt(r.vx,-$.runMax*1.15,$.runMax*1.15),this.vy=r.vy,this.grounded=!1,this.jumping=!1,this.launched=!0,this.lianaCarry=!0,this.sinceGround=9,this.sincePress=9,this.peakY=this.y,this.facing=r.d,this.gp=it,this.gpQueued=!1,this.lianaLaunchT=0,this.lianaLaunchTop=r.top,a.emit(me.JUMP,{x:this.x,y:this.y,kind:"liana"}),a.emit(me.LIANA,{x:this.x,y:this.y,phase:"launch",id:n?.id,top:r.top,perfect:r.perfect,speed:Math.hypot(r.vx,r.vy),d:r.d})}dropFromLiana(e,t=!0){let o=this.liana,i=o.e,a=o.w*(o.r+Z.comOff);this.leaveLiana("drop"),t?(this.vx=a*Math.cos(o.th)*Z.dropVxMul,this.vy=Math.min(a*Math.sin(o.th),0)):(this.vx*=Z.dropVxMul,this.vy=Math.min(this.vy,0)),this.grounded=!1,this.jumping=!1,this.launched=!1,this.lianaCarry=!1,this.sincePress=9,this.gpQueued=!1,this.gpLockT=Z.gpLockAfterDrop,this.lianaDropT=0,this.game.events.emit(me.LIANA,{x:this.x,y:this.y,phase:e==="bump"?"bump":"drop",id:i.id,kind:e})}dismountLiana(e){let t=this.liana,o=t.e,i=this.y,a=t.w*(t.r+Z.comOff)*Math.cos(t.th);return this.y=e,this.bodyFree()?(this.leaveLiana("dismount"),this.vx=a,this.vy=0,this.grounded=!0,this.onOneWay=!1,this.jumping=!1,this.launched=!1,this.sincePress=9,this.visTh=0,this.visW=0,this.game.events.emit(me.LIANA,{x:this.x,y:this.y,phase:"dismount",id:o.id}),this.peakY=this.y,this.onLand(0),!0):(this.y=i,!1)}onLianaSnap(e){let t=this.liana;if(!t||t.e!==e)return;let o=t.w*(t.r+Z.comOff);this.leaveLiana("snap"),this.snapState={...t},this.snapT=0,this.vx=Bt(o*Math.cos(t.th),-$.runMax*1.15,$.runMax*1.15),this.vy=o*Math.sin(t.th),this.grounded=!1,this.jumping=!1,this.launched=!1,this.lianaCarry=!1,this.sinceGround=9}settleSwingTilt(e){this.visW+=(-400*this.visTh-40*this.visW)*e,this.visTh+=this.visW*e,Math.abs(this.visTh)<1e-4&&Math.abs(this.visW)<.001&&(this.visTh=this.visW=0)}resolveEnemies(){let e=this.game.entities;for(let t=0;t<e.length;t++){let o=e[t];!o.isEnemy||o.dead||o.deadT>=0||this.dead||this.resolveEnemyContact(o)}}resolveEnemyContact(e){if(this.dead||e.dead||e.deadT>=0||e._stompF===this.frame)return null;let t=$.width/2,o=e.w/2,i=e.x-o,a=e.x+o,n=e.y,r=e.y+e.h;if(this.x+t+.16<i||this.x-t-.16>a||this.y>r+.04||this.y+this.h<n)return null;let l=this.vy<=0||this.gp===lo||this.py>this.y,h=r-Math.max(.3,e.h*.5);return!this.liana&&e.stompable!==!1&&l&&this.py>=h&&this.y<=r+.04?(this.y=Math.max(this.y,r),e._stompF=this.frame,this.game.stomp(e,this),"stomp"):e.harmless||this.invulnT>0?null:this.x+t-.08>i+.12&&this.x-t+.08<a-.12&&this.y<r-.12&&this.y+this.h-.1>n?(this.hurt(e.x,"enemy"),this.dead||this.moveX(e.x+Math.sign(this.x-e.x||1)*(o+t+.02)-this.x,this.game.map),"hurt"):null}setCrouch(e){e!==this.crouch&&(this.crouch=e,this.h=e?$.crouchHeight:$.height)}hasHeadroom(e){let t=this.game.map,o=$.width/2,i=Math.floor(this.x-o+.001),a=Math.floor(this.x+o-.001),n=Math.floor(this.y+.001),r=Math.floor(this.y+e-.001);for(let l=n;l<=r;l++)for(let h=i;h<=a;h++)if(t.isSolid(h,l))return!1;return!0}standingOnlyOnOneWay(){let e=this.game.map,t=$.width/2,o=Math.floor(this.y-.01),i=Math.floor(this.x-t+.001),a=Math.floor(this.x+t-.001),n=!1;for(let r=i;r<=a;r++){if(e.isSolid(r,o))return!1;e.isOneWay(r,o)&&(n=!0)}return n}touchingWall(e,t){if(!e)return!1;let o=$.width/2,i=e>0?this.x+o+t:this.x-o-t,a=Math.floor(i),n=Math.floor(this.y+.2),r=Math.floor(this.y+this.h-.2);for(let l=n;l<=r;l++)if(this.game.map.isSolid(a,l))return!0;return!1}moveX(e,t){if(e===0)return;let o=$.width/2;this.x+=e;let i=Math.floor(e>0?this.x+o:this.x-o),a=Math.floor(this.y+.001),n=Math.floor(this.y+this.h-.001),r=-1,l=!0;for(let h=a;h<=n;h++)t.isSolid(i,h)&&(r<0&&(r=h),h!==a&&(l=!1));if(!(r<0)){if(l&&r===a&&a+1-this.y<=$.ledgeAssist&&this.vy<=1&&!this.grounded){let h=this.y;if(this.y=a+1,this.hasHeadroom(this.h)&&this.hasHeadroomAt(i,this.y)){this.vy>0&&(this.vy=0);return}this.y=h}this.x=e>0?i-o-1e-4:i+1+o+1e-4,this.vx=0}}hasHeadroomAt(e,t){let o=this.game.map;for(let i=Math.floor(t+.001);i<=Math.floor(t+this.h-.001);i++)if(o.isSolid(e,i))return!1;return!0}moveY(e,t){let o=$.width/2,i=this.y,a=Math.floor(this.x-o+.001),n=Math.floor(this.x+o-.001);if(e<0){this.y+=e;let r=Math.floor(this.y),l=!1,h=!0;for(let c=a;c<=n;c++)t.isSolid(c,r)?(l=!0,h=!1):t.isOneWay(c,r)&&i>=r+1-.001&&this.dropT<=0&&(l=!0);l&&(this.y=r+1,this.vy=0,this.grounded=!0,this.onOneWay=h)}else if(e>0){this.y+=e;let r=Math.floor(this.y+this.h),l=t.isSolid(a,r),h=n!==a&&t.isSolid(n,r);if(!l&&!h)return;if(a!==n&&l!==h){let u=l?a:n,d=l?a+1-(this.x-o):this.x+o-n,m=t.get(u,r)===ze.BLOCK?$.blockNudge:$.cornerNudge;if(d<m){let v=this.x;if(this.x+=l?d+.001:-(d+.001),this.bodyFree())return;this.x=v}}this.y=r-this.h-1e-4,this.vy=0;let c=Math.floor(this.x),f=c===a&&l||c===n&&h?c:l?a:n;this.game.onHeadBump?.(f,r,this)}else{let r=Math.floor(this.y-.01);for(let l=a;l<=n;l++){if(t.isSolid(l,r)){this.grounded=!0,this.onOneWay=!1;break}t.isOneWay(l,r)&&Math.abs(this.y-(r+1))<.01&&this.dropT<=0&&(this.grounded=!0,this.onOneWay=!0)}}}bodyFree(){let e=this.game.map,t=$.width/2,o=Math.floor(this.x-t+.001),i=Math.floor(this.x+t-.001),a=Math.floor(this.y+.001),n=Math.floor(this.y+this.h-.001);for(let r=a;r<=n;r++)for(let l=o;l<=i;l++)if(e.isSolid(l,r))return!1;return!0}overlapsHazard(e){let t=$.width/2;for(let o=Math.floor(this.y+.05);o<=Math.floor(this.y+this.h-.05);o++)for(let i=Math.floor(this.x-t+.1);i<=Math.floor(this.x+t-.1);i++)if(e.isHazard(i,o))return!0;return!1}};function co(s,e,t){return s<e?Math.min(s+t,e):Math.max(s-t,e)}function Bt(s,e,t){return s<e?e:s>t?t:s}var hi=33,ho=Math.tan(we.degToRad(hi/2)),Pc=we.degToRad(hi/2),Dc=Z.releaseVyMin*Z.releaseVyMin/(2*$.gravityUp)+.4,Dr=10,Fc=11.5,Lc=38,ci=.28,Gc=6.3,Fr=new I,jc=10,Lr=1.35,Wc=8,Bc=11,Oc=2.4,Nc=.045,Gr=.3,Vc=-.15,Uc=4.2+$.height+.5;function es(s,e,t,o,i,a,n){if(n<=0)return s;let r=2/i,l=r*n,h=1/(1+l+.48*l*l+.235*l*l*l),c=s-e,f=a*i;c=Math.max(-f,Math.min(f,c));let u=s-c,d=(t[o]+r*c)*n;t[o]=(t[o]-r*d)*h;let m=u+(c+d)*h;return e-s>0==m>e&&(m=e,t[o]=(m-e)/n),m}var $s=class{constructor(e){this.cam=new Xi(hi,e,1,700),this.focus=new I,this.look=0,this.lookDir=1,this.dirHold=0,this.vel={look:0,y:0,zoom:0},this.zoom=1,this.zoomT=1,this.revealY=1/0,this.lip=null,this.baseY=0,this.trauma=0,this.dist=16.5,this.halfH=5,this.halfW=8,this.t=0,this.bands={top:0,bottom:0},this.feetF=ci,this.pose0={p:new I,l:new I,r:0},this.pose1={p:new I,l:new I,r:0},this.manual=!1,this.setAspect(e)}setBands({top:e=0,bottom:t=0}={}){return e=Math.max(0,Math.min(.3,+e||0)),t=Math.max(0,Math.min(.4,+t||0)),Math.abs(e-this.bands.top)<.001&&Math.abs(t-this.bands.bottom)<.001?!1:(this.bands={top:e,bottom:t},this.setAspect(this.cam.aspect),!0)}setAspect(e){this.cam.aspect=e;let{top:t,bottom:o}=this.bands;this.feetF=o>0?Math.max(ci,o+.08):ci;let a=(o>0?Math.max(Dr,Gc/Math.max(.4,1-t-this.feetF)):Dr)/(2*ho),n=Fc/(2*ho*e);this.dist0=Math.min(Lc,Math.max(a,n)),this.applyZoom(),this.cam.updateProjectionMatrix()}applyZoom(){this.dist=this.zoom===1?this.dist0:this.dist0*this.zoom,this.halfH=ho*this.dist,this.halfW=this.halfH*this.cam.aspect}shake(e){this.trauma=Math.min(1,this.trauma+e)}snap(e,t){this.revealY=1/0,this.lip=null,(this.zoom!==1||this.zoomT!==1)&&(this.zoom=this.zoomT=1,this.vel.zoom=0,this.applyZoom()),this.lookDir=e.facing||1,this.dirHold=0,this.look=this.targetLook(e),this.vel.look=0,this.vel.y=0,this.baseY=e.y,this.focus.set(e.x+this.look,e.y+this.frameOffset(),0),this.update(0,e,t)}frameOffset(){return this.bands.bottom>0?this.halfH*(1-2*this.feetF)-.6:this.halfH*.44}feetFirstBase(e,t){let o=e.y-t-Z.handY,i=this.bands.bottom>0?this.feetF:.23,a=Math.max(.05,this.bands.top),n=e.y+1-2*ho*this.dist0*(1-a-i);return o+Math.min(Math.max(n-o,0),Z.camAnchorLift)}frameOffsetAt(e){let t=ho*this.dist0*e;return this.bands.bottom>0?t*(1-2*this.feetF)-.6:t*.44}edgeY(e,t,o){let i=this.dist0*t,a=Math.atan2(1.6,i);return e+2.2+o*i*Math.tan(Pc-o*a)}revealFor(e,t,o,i,a,n){let r=a?.map;if(!r)return null;i=i||1;for(let f of n??[])if(f!==e&&!f.snapped&&(f.x-e.x)*i>=3&&(f.x-e.x)*i<=10.5)return null;let l=e.y-t-Z.handY,h=null;for(let f=5;f<=10;f++){let u=Math.floor(e.x+i*f);for(let d=Math.min(r.h-1,Math.floor(l+2));d>=0;d--)if((r.isSolid(u,d)||r.isOneWay(u,d))&&!r.isSolid(u,d+1)){(h===null||d+1>h)&&(h=d+1);break}}if(h===null)return null;let c=e.y-(t+Z.bodyMid)*Math.cos(Math.max(o,30*Math.PI/180))+$.height/2;return{land:h,top:h>=l-6?c+Dc+.8:c+.3}}applyReveal(e,t){if(!e||e.land>=this.edgeY(t+this.frameOffsetAt(1),1,-1))return;let o=e.land-.3,i=n=>this.edgeY(0,n,1)-this.edgeY(0,n,-1),a=1;for(;a<Z.camRevealZoom&&i(a)<e.top-o;)a=Math.min(Z.camRevealZoom,a+.01);this.zoomT=a,this.revealY=i(a)>=e.top-o?o-this.edgeY(0,a,-1):e.top-this.edgeY(0,a,1)}lipFor(e){let t=e.game,o=t?.river;if(!o?.lips.length)return null;let i=e.raft;if(i){let a=i.reach;if(i.state==="fall"||i.state==="plunge")return o.lips.find(r=>r.lower===a)??this.lip;let n=a?.lip;return n&&(i.state==="tip"||n.x-e.x<=jc&&n.x-e.x>=-1)?n:i.state==="float"&&this.lip&&this.lip.lower===a&&i.z<0?this.lip:null}return!e.grounded&&(e.carryVx||this.lip)&&!e.liana?this.lip:null}applyLip(e){let t={land:e.lower.deck-.7,top:e.upper.deck+Uc},o=t.land-.3,i=n=>this.edgeY(0,n,1)-this.edgeY(0,n,-1),a=1;for(;a<Lr&&i(a)<t.top-o;)a=Math.min(Lr,a+.01);this.zoomT=a,this.revealY=i(a)>=t.top-o?o-this.edgeY(0,a,-1):t.top-this.edgeY(0,a,1)}arenaFrame(e,t){let o=e.cfg,i=o.door[0],a=o.floor[1]+3,n=e.F,r=(i+a)/2,l=this.bands.bottom>0?1.35:2.4,h=(a-i)/2/(ho*this.dist0*this.cam.aspect),c=Math.min(l,Math.max(1,h));e.state==="trans23"&&(c=Math.min(l*1.1,c*1.1));let f=ho*this.dist0*c*this.cam.aspect,u=f>=(a-i)/2-.01,d=u||e.state==="trans23"?r:Math.max(i+f-.5,Math.min(a-f+.5,t.x));e.phase===3&&/^(lean|vuln3|hit3|ungrip|unhit3)$/.test(e.state)&&(d+=(e.gside||1)<0?-Gr:Vc);let m=this.bands.bottom>0?1.9:1.6,v=n+m;return e.state==="intro"?v=n+2+m*.5:e.state==="trans23"?v=n-1:e.phase===2?v=n+.5+m:e.phase===3&&(t.y<n+7.5?v=n+1:t.grounded?v=t.y+m:v=Math.max(n+1,this.baseY,t.wall||t.wallClimbT<.5?t.y+.9:t.y-3.4)),{x:d,baseY:v,zoom:c,fit:u}}touchAhead(e,t){let o=t?.map;if(!o||e.raft)return 0;let i=this.edgeY(0,this.zoom,1)-this.edgeY(0,this.zoom,-1),a=Math.max(.05,this.bands.top),n=this.bands.bottom,r=(this.feetF-n)*i-.3,l=(1-a-this.feetF)*i,h=Math.max(0,(this.feetF-n-.02)*i),c=this.lookDir||1,f=e.y,u=Math.floor(f+.01),d=(p,b,g)=>{for(let w=b;w>=g;w--)if((o.isSolid(p,w)||o.isOneWay(p,w))&&!o.isSolid(p,w+1)&&!o.isSolid(p,w+2))return w+1;return null},m=Wc+Math.min(6,Math.floor(Math.abs(e.vx)*.6)),v=null,M=!1;for(let p=1;p<=Math.max(Bc,m);p++){let b=Math.floor(e.x)+c*p;if(b<0||b>=o.w)break;let g=d(b,u+6,u+3);if(g!==null&&g-f>=3.5){if(v!==null)break;return Math.max(0,Math.min(h,g+1-f-l))}let w=!0;for(let C=u;C<=u+6&&w;C++)w=o.isSolid(b,C);if(w)break;if(M||v!==null||p>m)continue;if(o.isSolid(b,u)||o.isSolid(b,u+1)){M=!0;continue}let x=d(b,u+2,u-5);if(x!==null){if(x>f+.5){M=!0;continue}f-x>=1.2&&f-x<=4.5&&(v=x)}}return v===null?0:-Math.max(0,Math.min(Oc,f-v-r))}targetLook(e){let t=Math.min(1,Math.abs(e.vx)/10.2),o=Math.min(this.halfW*.16,2.2),i=Math.min(this.halfW*.14,2);return this.lookDir*(o+i*t)}update(e,t,o){if(this.t+=e,!t.dead&&!(t.doomT>=0)){let c,f,u=t.game?.boss?.arena?t.game.boss:null;if(u){let g=this.arenaFrame(u,t);this.revealY=1/0,this.zoomT=g.zoom,this.look=es(this.look,0,this.vel,"look",.55,4.5,e),this.focus.x+=(g.x-this.focus.x)*(1-Math.exp(-(g.fit?3:8)*e)),this.baseY=g.baseY,c=.3,f=18}else if(t.liana){let g=t.liana,w=g.e;this.lookDir=g.facing,this.dirHold=0;let x=Math.min(this.halfW*.16,2.2),C=Math.min(this.halfW*.14,2);this.look=es(this.look,this.lookDir*(x+C*.6),this.vel,"look",.55,4.5,e);let E=w.x+.35*(t.x-w.x)+this.look;this.focus.x+=(E-this.focus.x)*(1-Math.exp(-4*e)),this.baseY=this.feetFirstBase(w,g.r),this.revealY=1/0,this.zoomT=1,this.applyReveal(this.revealFor(w,g.r,g.amp,g.facing,o,t.game?.lianas),this.baseY),c=.35,f=18}else{let g=Math.abs(t.vx)>1.2?Math.sign(t.vx):0;g&&g!==this.lookDir?(this.dirHold+=e*(Math.abs(t.vx)>7?2:1),this.dirHold>.28&&(this.lookDir=g,this.dirHold=0)):this.dirHold=Math.max(0,this.dirHold-e*2),this.lip=this.lipFor(t);let w=t.game?.frameHook?.(this,t)??null,x=this.lip?0:w?.look?Math.max(w.look[0],Math.min(w.look[1],this.targetLook(t))):this.targetLook(t);this.look=es(this.look,x,this.vel,"look",this.lip?.4:.55,4.5,e);let C=w?.x??t.x+this.look;this.focus.x+=(C-this.focus.x)*(1-Math.exp(-10*e));let E=t.wall||t.wallClimbT<.5,H=t.grounded&&this.bands.bottom>0?this.touchAhead(t,o):0;t.grounded?this.baseY=t.y+H:E?this.baseY=Math.max(this.baseY,t.y+.9):t.y>this.baseY+3.4?this.baseY=t.y-3.4:t.y<this.baseY-.8&&(this.baseY=t.y+.8),w?.baseY!=null&&(this.baseY=w.baseY);let F=!t.grounded&&t.vy<-10;if(c=F?.12:E?.16:t.grounded?H<-.2&&Math.abs(t.vx)>3?.15:.28:.4,f=F||E?40:18,this.lip)this.revealY=1/0,this.applyLip(this.lip);else if(t.grounded||t.wall||w?.zoom)this.zoomT=w?.zoom??1,this.revealY=1/0;else if(t.lianaCarry&&this.revealY===1/0){let P=null;for(let z of t.game?.lianas??[])!z.snapped&&z!==t.lastLiana&&(z.x-t.x)*this.lookDir>.5&&(z.x-t.x)*this.lookDir<=10.5&&(!P||(z.x-t.x)*this.lookDir<(P.x-t.x)*this.lookDir)&&(P=z);if(P){let z=this.revealFor(P,Z.rMin,Z.thetaEntryMax*Math.PI/180,this.lookDir,o,t.game.lianas);z&&(z.top=Math.max(z.top,t.y+(t.vy>0?t.vy*t.vy/(2*$.gravityUp)+.3:0)+$.height+.3)),this.applyReveal(z,this.feetFirstBase(P,Z.rMin))}}}this.revealY<1/0&&(c=Math.min(c,.22)),this.zoom!==this.zoomT&&(this.zoom=es(this.zoom,this.zoomT,this.vel,"zoom",.2,3,e),Math.abs(this.zoom-this.zoomT)<1e-4&&(this.zoom=this.zoomT,this.vel.zoom=0),this.applyZoom());let d=t.liana&&this.revealY<1/0?this.revealY:Math.min(this.baseY+this.frameOffset(),this.revealY);this.focus.y=es(this.focus.y,d,this.vel,"y",c,f,e);let m=this.revealY<1/0?.02:Math.max(.05,this.bands.top),v=Math.max(.1,this.bands.bottom+.02),M=this.bands.bottom>0?.6:0,p=t.y+1.4-this.halfH*(1-2*m),b=t.y+this.halfH*(1-2*v)-M;u&&this.bands.bottom>0&&u.phase<=2&&u.state!=="trans23"&&(b=Math.max(p,Math.min(b,u.F+this.halfH*(1-2*(this.bands.bottom+Nc))-M))),this.focus.y<p&&(this.focus.y=p,this.vel.y=Math.max(0,this.vel.y)),this.focus.y>b&&(this.focus.y=b,this.vel.y=Math.min(0,this.vel.y))}if(o){let c=o.width??0,f=t.game?.boss?.arena&&t.game.boss.phase===3?Gr:0,u=this.halfW-.5-f,d=Math.max(u,c-this.halfW+.5+f);this.focus.x=we.clamp(this.focus.x,u,d);let m=this.halfH-.6-1.2,v=Math.max(m,(o.height??18)+3-this.halfH);this.focus.y=we.clamp(this.focus.y,m,v)}this.trauma=Math.max(0,this.trauma-e*1.6);let i=this.trauma*this.trauma,a=this.t,n=i*.45*(Math.sin(a*47.3)*.7+Math.sin(a*83.1+.7)*.3),r=i*.35*(Math.sin(a*41.7+1.3)*.7+Math.sin(a*71.9)*.3),l=this.pose0,h=this.pose1;l.p.copy(h.p),l.l.copy(h.l),l.r=h.r,h.p.set(this.focus.x+n,this.focus.y+2.2+r,this.dist),h.l.set(this.focus.x+n*.5,this.focus.y+.6+r*.5,0),h.r=i*.012*Math.sin(a*37),e<=0&&(l.p.copy(h.p),l.l.copy(h.l),l.r=h.r),this.interpolate(1)}interpolate(e){if(this.manual)return;let t=this.pose0,o=this.pose1;this.cam.position.lerpVectors(t.p,o.p,e),Fr.lerpVectors(t.l,o.l,e),this.cam.lookAt(Fr),this.cam.rotation.z+=t.r+(o.r-t.r)*e}};var Xs=null,fi=null;function qc(){if(Xs)return{geo:Xs,mats:fi};let s=[],e=.36,t=.09,o=[[0,t*.55],[.12,t*.55],[.15,t*.35],[.24,t*.32],[.27,t*.5],[.31,t*.62],[e,t*.45],[e+.02,0],[e,-t*.45],[.31,-t*.62],[.27,-t*.5],[.24,-t*.32],[.15,-t*.35],[.12,-t*.55],[0,-t*.55]];for(let[h,c]of o.slice().reverse())s.push(new He(h,c));let i=new Yi(s,20);i.rotateX(Math.PI/2);let a=new Lt,n=5;for(let h=0;h<=n*2;h++){let c=h/(n*2)*Math.PI*2+Math.PI/2,f=h%2===0?.13:.065,u=Math.cos(c)*f,d=Math.sin(c)*f;h===0?a.moveTo(u,d):a.lineTo(u,d)}let r=new vs(a,{depth:.012,bevelEnabled:!0,bevelThickness:.012,bevelSize:.012,bevelSegments:1});r.translate(0,0,t*.52);let l=r.clone();return l.rotateY(Math.PI),Xs={body:i,emblem:r,emblem2:l},fi={gold:De({color:L.gold,rim:1.1,rimColor:16775104,spec:.7,softSpec:!0,emissive:7027200,emissiveIntensity:.25}),emblem:De({color:L.goldLight,rim:1,spec:.75,softSpec:!0,emissive:8015872,emissiveIntensity:.3})},{geo:Xs,mats:fi}}var ts=null;function Kc(){if(ts)return ts;let{geo:s}=qc(),e=new q(L.gold),t=new q(L.goldLight),o=(i,a)=>{let n=i.index?i.toNonIndexed():i.clone();for(let l of Object.keys(n.attributes))l!=="position"&&l!=="normal"&&n.deleteAttribute(l);let r=new Float32Array(n.attributes.position.count*3);for(let l=0;l<r.length;l+=3)r[l]=a.r,r[l+1]=a.g,r[l+2]=a.b;return n.setAttribute("color",new ye(r,3)),n};return ts=_e([o(s.body,e),o(s.emblem,t),o(s.emblem2,t)],!1),ts.userData.persistent=!0,ts}function Ic(s,e){return new Ae({uniforms:{uColor:{value:new q(s)},uThickness:{value:e}},vertexShader:`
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
      }`,side:vo,polygonOffset:!0,polygonOffsetFactor:2,polygonOffsetUnits:4})}var jr=new qe,Wr=new Qe,Yc=new I,Jc=new I,$c=new I(0,1,0),ss=class s{constructor({shadows:e=!0,capacity:t=256}={}){this.coins=[],this.capacity=t,this.scale=1;let o=Kc(),i=De({vertexColors:!0,rim:1.1,rimColor:16775104,spec:.7,softSpec:!0,emissive:7027200,emissiveIntensity:.28});this.mesh=new et(o,i,t),this.hull=new et(o,Ic(8010240,.012),t),this.hull.instanceMatrix=this.mesh.instanceMatrix,this.hull.userData.isOutline=!0;for(let a of[this.mesh,this.hull])a.count=0,a.frustumCulled=!1,a.matrixAutoUpdate=!1,a.instanceMatrix.setUsage(Ft);this.mesh.castShadow=e,this.mesh.receiveShadow=!1,this.hull.castShadow=!1,this.mesh.name="coins",this.hull.name="coins-outline",this.group=new Pe,this.group.name="coinBatch",this.group.add(this.mesh,this.hull)}add(e){this.coins.length<this.capacity&&this.coins.push(e)}update(e=-1/0,t=1/0){let o=this.mesh.instanceMatrix.array,i=s._pose,a=0,n=0;for(let r=0;r<this.coins.length;r++){let l=this.coins[r];if(l.dead){if(l.transient)continue;this.coins[n++]=l;continue}this.coins[n++]=l,l.pose(i),!(i.x<e||i.x>t)&&(Wr.setFromAxisAngle($c,i.rot),jr.compose(Yc.set(i.x,i.y,i.z),Wr,Jc.setScalar(i.s*this.scale)),jr.toArray(o,a*16),a++)}return this.coins.length=n,this.mesh.count=this.hull.count=a,this.mesh.instanceMatrix.needsUpdate=!0,a}};ss._pose={x:0,y:0,z:0,rot:0,s:1};var os=null;function Xc(){if(os)return os;let s=document.createElement("canvas");s.width=s.height=128;let e=s.getContext("2d"),t=e.createRadialGradient(64,64,4,64,64,62);return t.addColorStop(0,"rgba(40,20,70,0.55)"),t.addColorStop(.6,"rgba(40,20,70,0.35)"),t.addColorStop(1,"rgba(40,20,70,0)"),e.fillStyle=t,e.fillRect(0,0,128,128),os=new Wo(s),os.colorSpace=Qt,os}function Br(s=.9){let e=new Ee(new Ye(s,s),new pt({map:Xc(),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}));return e.rotation.x=-Math.PI/2,e.renderOrder=2,e}var Qc=new qe,Zc=new Qe,eh=new ut,th=new I,oh=new I,Qs=new q;function Se(s,e,{p:t=[0,0,0],r:o=[0,0,0],s:i=[1,1,1]}={}){let a=s.index?s.toNonIndexed():s;for(let l of Object.keys(a.attributes))l!=="position"&&l!=="normal"&&a.deleteAttribute(l);a.applyMatrix4(Qc.compose(th.set(...t),Zc.setFromEuler(eh.set(...o)),oh.set(...i)));let n=a.attributes.position.count,r=new Float32Array(n*3);Qs.set(e);for(let l=0;l<n;l++)r[l*3]=Qs.r,r[l*3+1]=Qs.g,r[l*3+2]=Qs.b;return a.setAttribute("color",new ye(r,3)),a}function ea(s){let e=_e(s,!1);return e.computeBoundingSphere(),e.userData.persistent=!0,e}var sh=null,ah=()=>sh??=De({vertexColors:!0,rim:.6,spec:.2}),ui=new Map;function ih(s){if(ui.has(s))return ui.get(s);let e=s==="fly",t=e?256:160,o=e?160:224,i=document.createElement("canvas");i.width=t,i.height=o;let a=i.getContext("2d");a.beginPath(),e?(a.moveTo(0,0),a.lineTo(t,0),a.lineTo(t*.8,o/2),a.lineTo(t,o),a.lineTo(0,o)):(a.moveTo(0,0),a.lineTo(t,0),a.lineTo(t,o),a.lineTo(t/2,o*.8),a.lineTo(0,o)),a.closePath(),a.save(),a.clip();let n=e?o*.5:o*.46,r=a.createLinearGradient(0,0,0,n);r.addColorStop(0,"#2fc596"),r.addColorStop(1,"#148a64"),a.fillStyle=r,a.fillRect(0,0,t,n),r=a.createLinearGradient(0,n,0,o),r.addColorStop(0,"#e82a36"),r.addColorStop(1,"#9e1220"),a.fillStyle=r,a.fillRect(0,n,t,o-n),a.fillStyle="#ffc21a",a.fillRect(0,n-5,t,10),a.strokeStyle="#ffd35a",a.lineWidth=5,a.setLineDash([10,7]),a.strokeRect(9,9,t-18,o-18),a.setLineDash([]);let l=e?t*.4:t/2,h=n,c=Math.min(t,o)*.2;a.fillStyle="#6a3a00",a.beginPath();for(let u=0;u<24;u++){let d=u/24*Math.PI*2,m=u%2?c*1.28:c*1.62;a.lineTo(l+Math.cos(d)*m,h+Math.sin(d)*m)}a.closePath(),a.fill(),a.fillStyle="#ffc21a",a.beginPath();for(let u=0;u<24;u++){let d=u/24*Math.PI*2,m=u%2?c*1.18:c*1.5;a.lineTo(l+Math.cos(d)*m,h+Math.sin(d)*m)}a.closePath(),a.fill(),a.fillStyle="#6a3a00",a.beginPath(),a.arc(l,h,c*1.02,0,Math.PI*2),a.fill(),a.fillStyle="#fff07a",a.beginPath(),a.arc(l,h,c*.9,0,Math.PI*2),a.fill(),a.fillStyle="#ffc21a",a.beginPath(),a.arc(l,h,c*.55,0,Math.PI*2),a.fill(),a.restore();let f=new Wo(i);return f.colorSpace=Qt,f.anisotropy=4,f.userData.persistent=!0,ui.set(s,f),f}function Nr({mode:s="fly",w:e=1.1,h:t=.72,active:o=1,amp:i=.11,speed:a=4.2,sat:n=1,val:r=1,dye:l=null}={}){let h=s==="fly",c=new Ye(e,t,h?10:5,h?4:8);c.translate(h?e/2:0,h?0:-t/2,0);let f={value:o},u={value:new He(n,r)},d={value:l?1:0},m={value:new q(l?.red??16777215)},v={value:new q(l?.green??16777215)},M=De({map:ih(s),rim:.8,spec:.05,side:$e});M.alphaTest=.5;let p=M.onBeforeCompile;M.onBeforeCompile=g=>{p(g),Object.assign(g.uniforms,{uTime:Ce.uTime,uAct:f,uGrade:u,uDye:d,uDyeR:m,uDyeG:v,uLen:{value:h?e:t},uAmp:{value:i},uSpd:{value:a}}),g.vertexShader=g.vertexShader.replace("#include <common>",`#include <common>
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
#include <opaque_fragment>`)},M.customProgramCacheKey=()=>`banner-${s}-v2${Ne.low?"-lite":""}`;let b=new Ee(c,M);return b.userData.noOutline=!0,b.userData.act=f,b.castShadow=!0,b.customDepthMaterial=new xs({depthPacking:ds,map:M.map,alphaTest:.5}),b}var nh={a:8095615,b:7042150,c:8551532,base:5397075,moss:3888432,mossLit:5663288,groove:2760213};function Or(s,e){return s.setAttribute("stoneK",new ye(new Float32Array(s.attributes.position.count).fill(e),1)),s}var pi=null;function rh(){if(pi)return pi;let s=De({vertexColors:!0,rim:.35,spec:0,sheen:.1}),e=s.onBeforeCompile;return s.onBeforeCompile=(t,o)=>{e(t,o),t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
attribute float stoneK; varying float vStK; varying vec3 vStP; varying vec3 vStN;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vStK = stoneK; vStP = position; vStN = objectNormal;`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
varying float vStK; varying vec3 vStP; varying vec3 vStN;`+ot).replace("#include <color_fragment>",`#include <color_fragment>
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
}`)},s.customProgramCacheKey=()=>`totem-stone-v1${Ne.low?"-lite":""}`,pi=s}var fo=(s,e)=>{let t=Math.sin(s*127.1+e*311.7)*43758.5453;return t-Math.floor(t)};function as(s,e,t,o,i){let a=new Ms(s,e,t,2,o),n=a.attributes.position,r=new I,l=[];for(let h=0;h<3&&!(h===2&&fo(i,9)<.5);h++){let c=new I((fo(i,h)<.5?-1:1)*s/2,(fo(i+1,h)<.65?1:-1)*e/2,(fo(i+2,h)<.7?1:-1)*t/2);l.push({c,r:.07+.07*fo(i+3,h)})}for(let h=0;h<n.count;h++){r.fromBufferAttribute(n,h);for(let c of l){let f=r.distanceTo(c.c);f<c.r&&r.multiplyScalar(1-(c.r-f)*.6/Math.max(.2,r.length()))}r.x+=(fo(r.y*7+i,r.z*5)-.5)*.014,r.z+=(fo(r.y*5+i,r.x*7)-.5)*.014,n.setXYZ(h,r.x,r.y,r.z)}return a.computeVertexNormals(),a}var Zs=null;function lh(){if(Zs)return Zs;let s=nh,e=a=>Or(a,1),t=a=>Or(a,0),o=[e(Se(as(1,.24,.97,.05,1),s.base,{p:[.02,.12,0],r:[0,.05,0]})),e(Se(as(.6,.64,.57,.06,2),s.a,{p:[.01,.56,0],r:[0,.08,.014]})),e(Se(as(.5,.58,.5,.05,3),s.b,{p:[-.02,1.17,.01],r:[0,-.07,.02]})),e(Se(as(.57,.6,.55,.06,4),s.c,{p:[.01,1.76,-.01],r:[0,.05,-.016]})),e(Se(as(.74,.14,.71,.04,5),s.base,{p:[0,2.13,0],r:[0,-.03,.01]})),t(Se(new Fe(.36,.22,.28,10),3813418,{p:[0,2.33,0]})),t(Se(new Ct(.34,.035,5,14),3023902,{p:[0,2.46,0],r:[Math.PI/2,0,0]})),t(Se(new Te(.17,7,5),s.mossLit,{p:[-.32,.27,.3],s:[1.5,.42,1]})),t(Se(new Te(.13,7,5),s.moss,{p:[-.02,.26,.4],s:[1.7,.38,.75]})),t(Se(new Te(.13,7,5),s.moss,{p:[.36,.26,-.22],s:[1.3,.42,1.4]})),t(Se(new Te(.1,6,4),s.moss,{p:[-.38,.26,-.3],s:[1.2,.4,1.2]})),t(Se(new Te(.1,6,5),s.moss,{p:[-.15,.6,.285],s:[.75,2,.25]})),t(Se(new Te(.1,6,4),s.mossLit,{p:[.22,.9,.22],s:[1.4,.42,1]})),t(Se(new Te(.09,6,4),s.moss,{p:[.21,1.47,.22],s:[1.4,.4,1]})),t(Se(new Te(.09,6,4),s.moss,{p:[-.26,2.2,.26],s:[1.3,.35,.9]})),t(Se(new Fe(.05,.065,3.75,6),L.woodDark,{p:[0,1.875,-.36]})),t(Se(new Te(.1,8,6),L.gold,{p:[0,3.8,-.36]}))];for(let a=0;a<8;a++){let n=a/8*Math.PI*2;o.push(t(Se(new je(.035,.1,.02),s.groove,{p:[Math.cos(n)*.15,1.15+Math.sin(n)*.15,.26],r:[0,0,n+Math.PI/2]})))}o.push(t(Se(new Ct(.09,.022,4,12),s.groove,{p:[0,1.15,.255]})));let i=[Se(new Fe(.27,.27,.03,12),16777215,{p:[0,2.4,0]})];return Zs={body:ea(o),embers:ea(i)},Zs}function Vr(){let s=lh(),e=new Pe,t=new Ee(s.body,rh());t.castShadow=!0,t.receiveShadow=!0,_t(t,1707528,.015);let o=new pt({color:2757128}),i=new Ee(s.embers,o);i.userData.noOutline=!0;let a=Nr({mode:"fly",w:1.45,h:.92,active:0});a.position.set(.05,3.22,-.36),e.add(t,i,a);let n=new q(2757128),r=new q(16751146);return{group:e,setActive(l){a.userData.act.value=l,o.color.copy(n).lerp(r,l)},update(l,h){h>.99&&o.color.copy(r).multiplyScalar(.85+.15*Math.sin(l*9)*Math.sin(l*5.3))}}}var Ot={grab:6,sunY:6.15,bannerY:5.05},ch={causeway:{base:8748400,mid:10261895,top:11248531,groove:4866104,gold:13144622,banner:[.6,1.35],dye:{red:9058858,green:4155978},sunDrop:.35,sunScale:.72,halo:.8},sanctum:{base:4609615,mid:7044468,top:9215632,groove:1454122,gold:12094004,banner:[.62,.78]}},hh=s=>ch[s]??null,di=new Map;function fh(s=null){let e=s?JSON.stringify(s):"jungle";if(di.has(e))return di.get(e);let t=s?.mid??L.stoneLight,o=s?.base??L.stoneMid,i=L.stoneCream,a=s?.gold??L.gold,n=L.goldLight,r=L.mossJade,l=Ot.sunY-(s?.sunDrop??0)-.62*((s?.sunScale??.8)/.8),h=s?[Se(new je(1.6,.14,1.4),s.top,{p:[0,1.02,0],r:[0,.05,0]}),Se(new je(1.36,.02,.05),s.groove,{p:[0,1.1,.56],r:[0,.05,0]}),Se(new je(1.36,.02,.05),s.groove,{p:[0,1.1,-.56],r:[0,.05,0]}),Se(new je(.05,.02,1.12),s.groove,{p:[.66,1.1,0],r:[0,.05,0]}),Se(new je(.05,.02,1.12),s.groove,{p:[-.66,1.1,0],r:[0,.05,0]}),Se(new Ct(.36,.035,4,28),a,{p:[0,1.095,0],r:[Math.PI/2,0,0]}),Se(new je(1.52,.1,1.32),s.groove,{p:[0,.94,0],r:[0,.05,0]})]:[Se(new je(1.56,.1,1.36),r,{p:[0,1,0],r:[0,.05,0]})],c=[Se(new je(1.9,.5,1.6),o,{p:[0,.25,0]}),Se(new je(1.5,.5,1.3),t,{p:[0,.72,0],r:[0,.05,0]}),...h,Se(new je(1.62,.08,1.42),a,{p:[0,.5,0]}),Se(new Fe(.15,.2,l-1,12),i,{p:[0,1+(l-1)/2,0]}),Se(new Fe(.34,.24,.3,12),a,{p:[0,l+.1,0]}),Se(new Fe(.24,.32,.14,12),n,{p:[0,l-.12,0]}),Se(new je(1.45,.09,.09),a,{p:[-.62,Ot.bannerY+.02,0]})];for(let d=0;d<5;d++){let m=1.35+d*(l-1.6)/4;c.push(Se(new Fe(.21,.21,.11,12),a,{p:[0,m,0]})),d<4&&c.push(Se(new je(.08,.3,.04),1276508,{p:[0,m+.5,.18]}))}let f=[Se(new Fe(.62,.62,.16,24),a,{r:[Math.PI/2,0,0]}),Se(new Fe(.4,.4,.2,20),n,{r:[Math.PI/2,0,0]})];for(let d=0;d<12;d++){let m=d/12*Math.PI*2,v=d%2?.34:.5;f.push(Se(new Bo(.12,v,4),a,{p:[Math.cos(m)*(.72+v/2),Math.sin(m)*(.72+v/2),0],r:[0,0,m-Math.PI/2]}))}let u={body:ea(c),sun:ea(f)};return di.set(e,u),u}var uh=null,ph=null,dh=null;function mi(s,e,t){let o=document.createElement("canvas");o.width=s,o.height=e,t(o.getContext("2d"),s,e);let i=new Wo(o);return i.colorSpace=Qt,i.userData.persistent=!0,i}function mh(){return uh??=mi(64,256,(s,e,t)=>{let o=s.createImageData(e,t);for(let i=0;i<t;i++)for(let a=0;a<e;a++){let n=a/(e-1)-.5,r=i/(t-1),l=Math.max(0,1-Math.abs(n)*2)**1.4*r**.75,h=(i*e+a)*4;o.data[h]=255,o.data[h+1]=222,o.data[h+2]=140,o.data[h+3]=l*255}s.putImageData(o,0,0)})}function gh(){return ph??=mi(128,128,s=>{let e=s.createRadialGradient(64,64,4,64,64,63);e.addColorStop(0,"rgba(255,236,160,1)"),e.addColorStop(.35,"rgba(255,200,80,0.55)"),e.addColorStop(1,"rgba(255,180,60,0)"),s.fillStyle=e,s.fillRect(0,0,128,128)})}function bh(){return dh??=mi(256,256,s=>{s.translate(128,128),s.strokeStyle="rgba(120,255,210,0.95)",s.lineWidth=7,s.beginPath(),s.arc(0,0,112,0,Math.PI*2),s.stroke(),s.lineWidth=3,s.beginPath(),s.arc(0,0,92,0,Math.PI*2),s.stroke(),s.fillStyle="rgba(120,255,210,0.95)";for(let e=0;e<12;e++)s.save(),s.rotate(e/12*Math.PI*2),s.fillRect(-10,-106,20,5),s.fillRect(-10,-106,5,12),s.fillRect(5,-99,5,7),s.restore()})}function Ur({biome:s=null}={}){let e=hh(s),t=fh(e),o=new Pe,i=new Ee(t.body,ah());i.castShadow=!0,i.receiveShadow=!0;let a=De({vertexColors:!0,rim:1,rimColor:16773808,spec:.7,emissive:13134336,emissiveIntensity:.4}),n=Ot.sunY-(e?.sunDrop??0),r=new Ee(t.sun,a);r.position.y=n,r.scale.setScalar(e?.sunScale??.8),r.castShadow=!0;let l=Nr({mode:"hang",w:1.05,h:1,active:1,amp:.08,speed:3.2,sat:e?.banner[0]??1,val:e?.banner[1]??1,dye:e?.dye??null});l.position.set(-.78,Ot.bannerY,0),o.add(i,r,l),_t(o,2757632,.02);let h=(m,v)=>new pt({map:m,transparent:!0,opacity:v,depthWrite:!1,blending:vt,fog:!1}),c=3.6*(e?.halo??1),f=new Ee(new Ye(c,c),h(gh(),.4));f.position.set(0,n,-.45),f.renderOrder=3;let u=new Ee(new Ye(3,22),h(mh(),.6));u.position.set(0,11-.2,-.9),u.renderOrder=3;let d=new Ee(new Ye(3.2,3.2),h(bh(),.7));d.rotation.x=-Math.PI/2,d.position.y=.04,d.renderOrder=3;for(let m of[f,u,d])m.userData.noOutline=!0,m.castShadow=!1;return o.add(f,u,d),{group:o,banner:l,sun:r,update(m,v=!1){let M=.5+.5*Math.sin(m*2.6);a.emissiveIntensity=.3+M*.3+(v?.3:0),r.rotation.z=m*.6,f.material.opacity=.28+M*.2,f.scale.setScalar(.95+M*.1),u.material.opacity=(v?.9:.55)+M*.2,d.rotation.z=m*.35,d.material.opacity=.45+M*.35}}}var uo=Math.PI*2,oa=.09,vh=.075,xh=.022,Co=.13,wh=-.28,Tt=.5,yh=.04,Eh=30,Mh=.96,gi=.15,qr=.12,Kr=1.2,is={period:2.4,width:.7,speed:12,pause:4,after:.25},Je={living:[8015404,12618322,4861466],hemp:[13480570,15259302,10255950],knot:L.woodDark,fibre:15786168,fibreDim:14205068,iron:5985616,rust:9062954,deadWood:9209724,deadDark:6709850,cut:11040842},Th=s=>s?{N:10,sides:5,step:.25,glint:!1,flutter:!1,branch:!1}:{N:14,sides:6,step:.16,glint:!0,flutter:!0,branch:!0},bi={uGlint:{value:1},uGlintT:{value:0},uGlintCol:{value:new q(L.glyphGlow)},uRopeCol:{value:[...Je.living,...Je.hemp,Je.knot].map(s=>new q(s))}},ta=null;function sa(){if(ta)return ta;let s=De({rim:.8,spec:.15}),e=s.onBeforeCompile;s.onBeforeCompile=(a,n)=>{e(a,n),Object.assign(a.uniforms,bi);let r=!Ne.low;a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 aRope; varying vec4 vRope;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vRope = aRope;`),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
varying vec4 vRope; uniform vec3 uRopeCol[7]; uniform float uGlint; uniform float uGlintT; uniform vec3 uGlintCol;`).replace("#include <color_fragment>",`#include <color_fragment>
{
  float hemp = step(1.5, vRope.z);
  vec3 cb = mix(uRopeCol[0], uRopeCol[3], hemp), ch = mix(uRopeCol[1], uRopeCol[4], hemp), cg = mix(uRopeCol[2], uRopeCol[5], hemp);
  float h = sin(2.0 * vRope.y + vRope.x * 2.2 * 6.2831853);          // two strands, 2.2 turns per tile
  vec3 c = h > 0.0 ? mix(cb, ch, smoothstep(0.15, 0.85, h)) : mix(cb, cg, smoothstep(-0.1, -0.8, h));
  diffuseColor.rgb = mix(c, uRopeCol[6], clamp(vRope.w, 0.0, 1.0));
}`).replace("#include <opaque_fragment>",r?`{
  float cyc = mod(uGlintT + fract(vRope.z) * 0.7, ${is.period.toFixed(2)});
  float d = (vRope.x - (cyc - 0.1) * ${is.speed.toFixed(1)}) / ${is.width.toFixed(2)};
  outgoingLight += uGlintCol * exp(-d * d) * uGlint * 0.3 * (1.0 - clamp(vRope.w, 0.0, 1.0));
}
#include <opaque_fragment>`:"#include <opaque_fragment>")},s.customProgramCacheKey=()=>Ne.low?"liana-rope-v1-lite":"liana-rope-v1";let t=De({vertexColors:!0,rim:.55,spec:.1}),o=t.onBeforeCompile;t.onBeforeCompile=(a,n)=>{o(a,n),a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
attribute float aGlow; varying float vGlow;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vGlow = aGlow;`),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
varying float vGlow;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance += diffuseColor.rgb * vGlow * 0.4;`)},t.customProgramCacheKey=()=>Ne.low?"liana-anchor-v1-lite":"liana-anchor-v1";let i=De({vertexColors:!0,side:$e,rim:.35});return ta={rope:s,anchor:t,leaf:i},ta}function kh(s){if(s._lianaGlint)return s._lianaGlint;let e={offUntil:-1,level:1};return s.events?.on?.(me.LIANA,t=>{t.phase==="launch"&&e.level===1&&(e.offUntil=s.t+is.pause,e.level=is.after)}),s._lianaGlint=e,e}function Jr(s,e){let t=s.liana;if(!t)return 0;let o=e-s.lianaCatchT,i=0;o>=0&&o<.45&&(i+=.12*(.4+.6*bt(t.catchV/14,0,1))*Math.exp(-12.5*o)*Math.sin(21.1*o)/.468);let a=t.e;if(a.fray){let n=a.fray*(s.game.diff?.frayMul??1);i+=.1*no(n-.5,n,a.frayT)}return i}var vi=new qe,ns=new Qe,$r=new I,Xr=new I(1,1,1),At=(s,e=0)=>{let t=Math.sin(s*127.1+e*311.7)*43758.5453;return t-Math.floor(t)};function xt(s,e,{pos:t=[0,0,0],dir:o=null,scale:i=null,glow:a=0,moss:n=0,mossCol:r=L.mossJade,jitter:l=.1,seed:h=1,capCol:c=null}={}){let f=s.index?s.toNonIndexed():s;f!==s&&s.dispose(),f.deleteAttribute("uv"),o?ns.setFromUnitVectors(new I(0,1,0),$r.set(...o).normalize()):ns.identity(),vi.compose(new I(...t),ns,i?new I(...i):Xr);let u=f.attributes.normal.clone();f.applyMatrix4(vi);let d=f.attributes.position.count,m=new Float32Array(d*3),v=new Float32Array(d),M=new q(e),p=new q(r),b=c!=null?new q(c):null,g=new q;for(let w=0;w<d;w++){let x=f.attributes.normal.getY(w),C=1+(At(w,h)-.5)*2*l;g.copy(M).multiplyScalar(C),b&&Math.abs(u.getY(w))>.9&&g.copy(b).multiplyScalar(C),n&&x>.3&&g.lerp(p,Math.min(1,(x-.3)*2.2)*n),m[w*3]=g.r,m[w*3+1]=g.g,m[w*3+2]=g.b,v[w]=a}return f.setAttribute("color",new ye(m,3)),f.setAttribute("aGlow",new ye(v,1)),f}function Yt(s,e,t,o,i,a={}){let n=[e[0]-s[0],e[1]-s[1],e[2]-s[2]],r=Math.hypot(...n);return xt(new Fe(o,t,r,a.seg??7,2),i,{...a,pos:[(s[0]+e[0])/2,(s[1]+e[1])/2,(s[2]+e[2])/2],dir:n})}function Qr(s){let e=_e(s,!1);for(let t of s)t.dispose();return e.computeBoundingSphere(),e}function Sh(s,e){let t=s.game,o=t.map,i=Math.floor(s.x),a=s.y,n=!!o?.isSolid?.(i,a+1),r=At(s.x,s.y)<.5?-1:1,l=s.x*.37+s.y,h=[],c=.12,f,u=(p,b,g)=>h.push(xt(new Te(.085,8,6),L.glyphGlow,{pos:[p,b,g],glow:1,jitter:0}));function d(p,b,g,w){let x=new Ct(g,.045,5,12);return x.deleteAttribute("uv"),ns.setFromUnitVectors(new I(0,0,1),$r.set(...b).normalize()),x.applyMatrix4(vi.compose(new I(...p),ns,Xr)),xt(x,w,{seed:l})}let m=!n&&t.assets?.has?.(s.fray?"dead_stub":"canopy_limb")?t.assets.clone(s.fray?"dead_stub":"canopy_limb"):null;if(s.fray&&n){f="ring-stone",h.push(Yt([0,1.05,0],[0,.52,.02],.05,.045,Je.iron,{seed:l,jitter:.15})),h.push(xt(new Fe(.14,.14,.05,8),Je.iron,{pos:[0,.99,.02],seed:l,jitter:.2}));let p=xt(new Ct(.17,.042,6,14),Je.iron,{pos:[0,.36,.03],seed:l,jitter:.05});Ir(p,l),h.push(p),h.push(xt(new Te(.095,7,5),Je.hemp[2],{pos:[0,.19,.03],scale:[1,1.2,1],seed:l})),c=.2}else if(s.fray){f="ring-stub";let p=[.16*r,Math.sin(.2),-Math.cos(.2)],b=[0,.26,.12],g=[b[0]+p[0]*1.3,b[1]+p[1]*1.3,b[2]+p[2]*1.3];m||(h.push(Yt(b,g,.2,.24,Je.deadWood,{seed:l,jitter:.12,capCol:Je.deadDark})),h.push(xt(new Bo(.13,.3,6),Je.deadDark,{pos:[b[0]-.05*r,b[1]+.05,b[2]+.1],dir:[.3*r,.4,1],seed:l})),e||h.push(Yt(g,[g[0]+.6*r,g[1]+2.6,g[2]-.6],.16,.06,Je.deadWood,{seed:l+1,jitter:.12})));let w=d([b[0]+p[0]*.18,b[1]+p[1]*.18,b[2]+p[2]*.18],p,.24,Je.iron);Ir(w,l),h.push(w),h.push(xt(new Te(.09,7,5),Je.hemp[2],{pos:[0,.05,.1],scale:[1,1.2,1],seed:l})),c=.08}else if(n){f="knot";let p=new Te(.33,9,7),b=p.attributes.position;for(let g=0;g<b.count;g++){let w=b.getX(g),x=b.getY(g),C=b.getZ(g),E=1+(At(Math.round(w*50)+Math.round(C*50)*.37,Math.round(x*50)+l)-.5)*.3;b.setXYZ(g,w*E,x*E,C*E)}p.computeVertexNormals(),h.push(xt(p,L.rootBrown,{pos:[0,.68,.02],scale:[1,.85,.8],moss:.5,seed:l,jitter:.18}));for(let g=0;g<3;g++){let w=(g-1)*.9+r*.25;h.push(Yt([.12*Math.sin(w),.78,0],[Math.sin(w)*.55,1.12,-.15-.15*g],.07,.035,L.woodDark,{seed:l+g}))}for(let g=0;g<3;g++)h.push(d([0,.14+g*.1,0],[0,1,.15*(g-1)],.1,Je.living[2]));u(.09*r,.26,.1),c=.42}else{f=s.driven?"rocking":"bough";let p=[.18*r,Math.sin(.21),-Math.cos(.21)],b=[0,.25,.16],g=1.7,w=[b[0]+p[0]*g,b[1]+p[1]*g,b[2]+p[2]*g];if(!m){h.push(Yt(b,w,.25,.3,L.woodDark,{moss:.85,seed:l,jitter:.14,capCol:Je.cut,seg:8}));for(let x=0;x<2;x++)h.push(xt(new Te(.16,7,5),L.mossJade,{pos:[b[0]+p[0]*(.5+x*.6),b[1]+p[1]*(.5+x*.6)+.24,b[2]+p[2]*(.5+x*.6)],scale:[1.3,.55,1],seed:l+x,jitter:.2}));if(!e){let x=[w[0]+.45*r,w[1]+2.1,w[2]-.5],C=[x[0]+.7*r,x[1]+3.2,x[2]-.5];h.push(Yt(w,x,.26,.17,L.woodDark,{moss:.5,seed:l+2,jitter:.14})),h.push(xt(new Te(.18,7,5),L.woodDark,{pos:x,seed:l})),h.push(Yt(x,C,.17,.07,L.woodDark,{moss:.4,seed:l+3,jitter:.14})),h.push(Yt(x,[x[0]-.9*r,x[1]+1.1,x[2]-.3],.09,.04,L.woodDark,{seed:l+4}))}}h.push(d([b[0]+p[0]*.14,b[1]+p[1]*.14,b[2]+p[2]*.14],p,.29,Je.living[2])),h.push(d([b[0]+p[0]*.3,b[1]+p[1]*.3,b[2]+p[2]*.3],p,.3,Je.living[0])),u(.13*r,.02,.24),c=.14}let v=new Ee(Qr(h),sa().anchor);v.frustumCulled=!1,v.castShadow=!1,_t(v,L.uiInk,.02);let M=new Pe;if(f==="rocking"){let p=[.18*r*1.7,.25+Math.sin(.21)*1.7,.16-Math.cos(.21)*1.7];M.position.set(...p),v.position.set(-p[0],-p[1],-p[2])}return M.add(v),m&&(m.position.set(0,.2,-.3),m.traverse(p=>{p.isMesh&&(p.castShadow=!1)}),M.add(m)),{obj:M,kind:f,top:c,rocking:f==="rocking"}}function Ir(s,e){let t=s.attributes.color,o=new q(Je.rust),i=new q;for(let a=0;a<t.count;a++){let n=At(a*.31,e);n<.45&&(i.setRGB(t.getX(a),t.getY(a),t.getZ(a)).lerp(o,.4+n),t.setXYZ(a,i.r,i.g,i.b))}}function Rh(s){let e=[xt(new Fe(oa*.9,oa*.6,Tt,6,1),Je.hemp[0],{pos:[0,-Tt/2,0],seed:s,jitter:.12})];for(let i=0;i<5;i++){let a=i/5*uo;e.push(xt(new Bo(.022,.2,3),Je.fibre,{pos:[Math.cos(a)*.04,-Tt-.06,Math.sin(a)*.04],dir:[Math.cos(a)*.8,-1,Math.sin(a)*.5],seed:s+i}))}let t=new Ee(Qr(e),sa().anchor);t.frustumCulled=!1,_t(t,L.uiInk,.018);let o=new Pe;return o.add(t),o.visible=!1,o}var aa=class{constructor(e){this.e=e;let t=e.game;this.low=t.R?.tierName==="low";let o=this.Q=Th(this.low);this.len=e.len,this.hemp=e.fray>0,this.seed=At(e.x,e.y),this.obj=new Pe,this.obj.position.set(e.x,e.y,0);let i=Sh(e,this.low);this.anchor=i,this.obj.add(i.obj);let a=this.len,n=new Set;for(let b=-i.top;b<a-.18;b+=o.step)n.add(+b.toFixed(4));if(this.hemp){for(let b of[-.14,-.07,-.03,0,.03,.07,.14])n.add(Tt+b);this.knots=[.38,.62,.84].map(b=>+(b*a).toFixed(3));for(let b of this.knots)for(let g of[-.07,-.03,0,.03,.07])n.add(+(b+g).toFixed(4))}else this.knots=[];for(let b of[-.18,-.13,-.09,-.05,0,.05,.09,.115,.13])n.add(+(a+b).toFixed(4));this.rs=Float32Array.from([...n].sort((b,g)=>b-g));let r=this.rs.length,l=o.sides+1;this.nR=r,this.nS=l;let h=new Be;this.pos=new Float32Array(r*l*3),this.nrm=new Float32Array(r*l*3);let c=new Float32Array(r*l*4),f=[];for(let b=0;b<r;b++){let g=this.rs[b],w=g>a-.07?bt((g-a+.07)/.06,0,1):0;for(let x=0;x<l;x++){let C=(b*l+x)*4;if(c[C]=g,c[C+1]=x/o.sides*uo,c[C+2]=(this.hemp?2:0)+this.seed,c[C+3]=w,b<r-1&&x<o.sides){let E=b*l+x,H=E+l;f.push(E,H,E+1,E+1,H,H+1)}}}h.setAttribute("position",new ye(this.pos,3).setUsage(Ft)),h.setAttribute("normal",new ye(this.nrm,3).setUsage(Ft)),h.setAttribute("aRope",new ye(c,4)),h.setIndex(f),h.boundingSphere=new jo(new I(0,-a/2,0),a+2),this.geo=h,this.rope=new Ee(h,sa().rope),this.rope.frustumCulled=!1,_t(this.rope,L.uiInk,xh),this.rope.children[0].frustumCulled=!1,this.obj.add(this.rope),this.nLeaf=this.hemp?11:(a<=4?4:a<=6?5:6)+3;let u=new Be;this.lpos=new Float32Array(this.nLeaf*4*3),this.lnrm=new Float32Array(this.nLeaf*4*3);let d=new Float32Array(this.nLeaf*4*3),m=[],v=new q;this.leaves=[];for(let b=0;b<this.nLeaf;b++){let g;if(this.hemp)g=b<6?{neck:!0,s:Tt,a:b/6*uo+this.seed*3,len:.2+At(b,3)*.1,w:.04,down:.35+At(b,4)*.4,col:b%2?Je.fibre:Je.fibreDim}:{tip:!0,s:a+.08,a:(b-6)/5*uo,len:.13+At(b,5)*.06,w:.035,down:.8,col:Je.fibre};else if(b<this.nLeaf-3){let C=this.nLeaf-3,E=C>1?b/(C-1):0;g={s:a*(.36+.52*E)+(At(b,7)-.5)*.2,side:b%2?1:-1,len:.24,w:.13,down:.55,col:b%3===1?L.grassTop:L.mossLime,ph:At(b,9)*uo}}else{let C=b-(this.nLeaf-3);g={tuft:!0,s:a+.06,fan:(C-1)*.72,len:C===1?.34:.28,w:.17,col:C===1?L.grassTop:L.mossLime,ph:At(C,11)*uo}}this.leaves.push(g),v.set(g.col);let w=v.clone().multiplyScalar(.62);for(let C=0;C<4;C++){let E=C===0?w:v;d.set([E.r,E.g,E.b],(b*4+C)*3)}let x=b*4;m.push(x,x+1,x+2,x,x+2,x+3)}u.setAttribute("position",new ye(this.lpos,3).setUsage(Ft)),u.setAttribute("normal",new ye(this.lnrm,3).setUsage(Ft)),u.setAttribute("color",new ye(d,3)),u.setIndex(m),u.boundingSphere=new jo(new I(0,-a/2,0),a+2),this.leafMesh=new Ee(u,sa().leaf),this.leafMesh.frustumCulled=!1,this.obj.add(this.leafMesh),this.hemp&&(this.stub=Rh(this.seed),this.obj.add(this.stub),this.stubA=0,this.stubW=0);let M=o.N;this.N=M,this.K=4;let p=()=>new Float32Array(M+1);this.px=p(),this.py=p(),this.pz=p(),this.qx=p(),this.qy=p(),this.qz=p(),this.ns=p(),this.tx=p(),this.ty=p(),this.tz=p(),this.ts=p(),this.mode="free",this.lastT=null,this.snapSeen=!1,this.fallT=0,this.goneK=1,this.restPose(),this.build(0,0)}restPose(){let e=this.e,t=e.th,o=this.N;this.mode="free";for(let i=0;i<=o;i++){let a=i/o*this.len;this.ns[i]=a,this.px[i]=this.qx[i]=a*Math.sin(t),this.py[i]=this.qy[i]=-a*Math.cos(t),this.pz[i]=this.qz[i]=0}this.stubA=0,this.stubW=0,this.snapSeen=!1,this.fallT=0,this.coil=0,this.stub&&(this.stub.visible=!1),this.rope.visible=!0,this.leafMesh.visible=!0,this.goneK=1}resample(e){let t=this.N,o=this.ns,i=[this.tx,this.ty,this.tz];for(let a of[[this.px,this.py,this.pz],[this.qx,this.qy,this.qz]]){for(let n=0;n<=t;n++){let r=e[n],l=0;for(;l<t-1&&o[l+1]<r;)l++;let h=bt((r-o[l])/Math.max(1e-6,o[l+1]-o[l]),0,1);for(let c=0;c<3;c++)i[c][n]=a[c][l]+(a[c][l+1]-a[c][l])*h}for(let n=0;n<3;n++)a[n].set(i[n])}this.ns.set(e)}sync(e,t){let o=this.e;if(this.obj.visible=!o.dormant,o.dormant){this.lastT=null;return}let i=this.lastT==null?0:bt(t-this.lastT,0,1/20);this.lastT==null&&(this.restPose(),o.snapped&&o.uncoilT<0&&(this.snapSeen=!0,this.mode="fall",this.fallT=99,this.goneK=0,this.stub&&(this.stub.visible=!0,this.stubA=o.th))),this.lastT=t;let a=kh(o.game);bi.uGlintT.value=t,bi.uGlint.value=this.Q.glint?o.game.t<a.offUntil?0:a.level:0,this.anchor.rocking&&(this.anchor.obj.rotation.z=.3*(o.pth+(o.th-o.pth)*e)),this.simulate(i,e),this.build(i,t)}simulate(e,t){let o=this.e,i=o.game,a=i.player,n=this.N,r=this.len,l=o.pth+(o.th-o.pth)*t,h=o.loaded&&a?.liana?.e===o;if(o.snapped&&o.uncoilT<0){if(!this.snapSeen){this.snapSeen=!0,this.fallT=0,this.goneK=1;let p=this.ts;for(let b=0;b<=n;b++)p[b]=Tt+(r-Tt)*b/n;this.resample(p),this.mode="fall",this.stub&&(this.stub.visible=!0,this.stubA=l,this.stubW=16*(Math.sign(o.om||l)||1))}}else o.snapped?(this.mode="uncoil",this.stub&&(this.stub.visible=!1)):(this.snapSeen||this.mode==="uncoil")&&(this.snapSeen=!1,this.restPose());if(this.mode!=="fall"&&this.mode!=="uncoil"){let p=h?"held":"free";if(p!==this.mode){let b=this.ts;if(p==="held"){let g=a.liana.r;for(let w=0;w<=n;w++)b[w]=w<=this.K?g*w/this.K:g+(r-g)*(w-this.K)/(n-this.K)}else for(let g=0;g<=n;g++)b[g]=r*g/n;this.resample(b),this.mode=p}}this.stub?.visible&&(this.stubW+=(-260*(this.stubA-o.th)-11*this.stubW)*e,this.stubA+=this.stubW*e,this.stub.rotation.z=this.stubA);let c=this.px,f=this.py,u=this.pz;if(this.mode==="uncoil"){let p=no(0,1,bt(o.uncoilT/Z.restoreUncoil,0,1));this.coil=1-p,this.uncoilL=Math.max(.15,p*r),this.uncoilTh=l;for(let b=0;b<=n;b++){let g=r*b/n;this.ns[b]=g,c[b]=this.qx[b]=g*Math.sin(l),f[b]=this.qy[b]=-g*Math.cos(l),u[b]=this.qz[b]=0}return}if(this.coil=0,e<=0)return;let d=Math.pow(Mh,e*60),m=-Eh*e*e,v=1;if(this.hemp&&h){let p=o.fray*(i.diff?.frayMul??1);v+=.15/r*no(p-.5,p,o.frayT)}if(this.mode==="held"){let p=a.liana,b=p.r,g=this.K,w=i.hero?.root?.position,x=w?w.x-o.x:b*Math.sin(l),C=w?w.y+Z.handY-o.y:-b*Math.cos(l),E=Math.hypot(x,C);for(let U=0;U<=g;U++){let N=U/g;this.ns[U]=b*N,c[U]=this.qx[U]=x*N,f[U]=this.qy[U]=C*N-yh*Math.sin(Math.PI*N)*Math.min(1,E/2),u[U]=this.qz[U]=0}let H=n-g,F=(r-b)*v/H;for(let U=g+1;U<=n;U++){this.ns[U]=b+(r-b)*(U-g)/H;let N=(c[U]-this.qx[U])*d,re=(f[U]-this.qy[U])*d;this.qx[U]=c[U],this.qy[U]=f[U],this.qz[U]=u[U],c[U]+=N,f[U]+=re+m}let P=x/(E||1),z=C/(E||1);for(let U=0;U<3;U++){for(let N=g+1;N<=n;N++){let re=(this.ns[N]-b)*v;c[N]+=(x+P*re-c[N])*qr,f[N]+=(C+z*re-f[N])*qr}for(let N=g+1;N<=n;N++)this.constrain(N-1,N,F,0);for(let N=g+1;N<=n;N++)u[N]=wh*no(0,.2,this.ns[N]-b)}return}if(this.mode==="free"){let p=r/n;for(let w=1;w<=n;w++){let x=(c[w]-this.qx[w])*d,C=(f[w]-this.qy[w])*d,E=(u[w]-this.qz[w])*d;this.qx[w]=c[w],this.qy[w]=f[w],this.qz[w]=u[w],c[w]+=x,f[w]+=C+m,u[w]+=E}c[0]=f[0]=u[0]=0;let b=Math.sin(l),g=Math.cos(l);for(let w=0;w<3;w++){for(let x=1;x<=n;x++){let C=this.ns[x];c[x]+=(C*b-c[x])*gi,f[x]+=(-C*g-f[x])*gi,u[x]+=(0-u[x])*gi}for(let x=1;x<=n;x++)this.constrain(x-1,x,p,0)}return}this.fallT+=e;let M=(r-Tt)/n;for(let p=0;p<=n;p++){let b=(c[p]-this.qx[p])*d,g=(f[p]-this.qy[p])*d;this.qx[p]=c[p],this.qy[p]=f[p],this.qz[p]=u[p],c[p]+=b,f[p]+=g+m*1.3,u[p]+=(-.2-u[p])*.1}for(let p=0;p<3;p++)for(let b=1;b<=n;b++)this.constrain(b-1,b,M,.5);this.goneK=1-no(Kr,Kr+.25,this.fallT)}constrain(e,t,o,i){let a=this.px,n=this.py,r=this.pz,l=a[t]-a[e],h=n[t]-n[e],c=r[t]-r[e],f=Math.hypot(l,h,c)||1e-6,u=(f-o)/f;a[e]+=l*u*i,n[e]+=h*u*i,r[e]+=c*u*i,a[t]-=l*u*(1-i),n[t]-=h*u*(1-i),r[t]-=c*u*(1-i)}radius(e,t,o){let i=this.len,a=oa+(vh-oa)*bt(e/i,0,1);if(this.hemp){let r=(e-Tt)/.06;a*=1-(1-t)*Math.exp(-r*r);for(let l of this.knots){let h=(e-l)/.035;a*=1+.55*Math.exp(-h*h)}}let n=e-i;if(n>-Co){let r=(1+1.6*o)*Math.sqrt(Math.max(0,Co*Co-n*n));a=n>0?r:Math.max(a,r)}return a}evalSpine(e,t){let o=this.N,i=this.ns,a=this.px,n=this.py,r=this.pz,l=0;if(e<=i[0])l=0;else if(e>=i[o])l=o-1;else for(;l<o-1&&i[l+1]<e;)l++;let h=i[l],c=i[l+1],f=Math.max(1e-6,c-h),u=(e-h)/f,d=Math.max(0,l-1),m=Math.min(o,l+2),v=Math.max(1e-6,i[l+1]-i[d]),M=Math.max(1e-6,i[m]-i[l]),p=t;for(let g=0;g<3;g++){let w=g===0?a:g===1?n:r,x=w[l],C=w[l+1],E=(w[l+1]-w[d])/v*f,H=(w[m]-w[l])/M*f;if(u<0||u>1){let F=u<0?E:H,P=u<0?x:C,z=u<0?u:u-1;p[g]=P+F*z,p[g+3]=F}else{let F=u*u,P=F*u;p[g]=(2*P-3*F+1)*x+(P-2*F+u)*E+(-2*P+3*F)*C+(P-F)*H,p[g+3]=(6*F-6*u)*x+(3*F-4*u+1)*E+(-6*F+6*u)*C+(3*F-2*u)*H}}let b=Math.hypot(p[3],p[4],p[5])||1;return p[3]/=b,p[4]/=b,p[5]/=b,p}build(e,t){let o=this.e,i=o.game,a=this.Q,n=this.nR,r=this.nS,l=this.pos,h=this.nrm,c=this.len,f=this.mode==="fall",u=this.coil??0,d=this.hemp?o.fray*(i.diff?.frayMul??1):1,m=this.hemp?bt(o.frayT/d,0,1):0,v=.55-.3*m,M=f?this.goneK:1;this.rope.visible=M>.001;let p=Yr;for(let b=0;b<n;b++){let g=this.rs[b];if(f&&g<Tt&&(g=Tt),this.mode==="uncoil"){let oe=Math.sin(this.uncoilTh),pe=-Math.cos(this.uncoilTh),ae=g-c,de=1+1.6*u,be=ae>=-Co?this.uncoilL+ae*de:Math.min(g,this.uncoilL-Co*de);p[0]=be*oe,p[1]=be*pe,p[2]=0,p[3]=oe,p[4]=pe,p[5]=0}else this.evalSpine(g,p);let w=p[3],x=p[4],C=p[5],E=-C*w,H=-C*x,F=1-C*C,P=Math.hypot(E,H,F)||1;E/=P,H/=P,F/=P;let z=x*F-C*H,U=C*E-w*F,N=w*H-x*E,re=this.radius(this.rs[b],v,u)*M,ne=this.rs[b]-c,A=Co,B=ne>-.02&&ne<A+1e-4,G=B?bt(ne/A,-1,1):0,Q=Math.sqrt(1-G*G);for(let oe=0;oe<r;oe++){let pe=oe/a.sides*uo,ae=Math.cos(pe),de=Math.sin(pe),be=-ae*E+de*z,S=-ae*H+de*U,D=-ae*F+de*N,K=(b*r+oe)*3;l[K]=p[0]+be*re,l[K+1]=p[1]+S*re,l[K+2]=p[2]+D*re,B&&(be=be*Q+w*G,S=S*Q+x*G,D=D*Q+C*G),h[K]=be,h[K+1]=S,h[K+2]=D}}this.geo.attributes.position.needsUpdate=!0,this.geo.attributes.normal.needsUpdate=!0,this.buildLeaves(e,t,m,f,M)}buildLeaves(e,t,o,i,a){let n=this.e,r=this.lpos,l=this.lnrm,h=Yr,c=this.len,f=Math.min(1.5,Math.abs(n.om)*c*.12);this.leafMesh.visible=a>.001&&this.mode!=="uncoil";for(let d=0;d<this.nLeaf;d++){let m=this.leaves[d],v=d*12,M=m.s;i&&m.neck&&(M=Tt),this.evalSpine(Math.min(M,c+.12),h);let p=h[3],b=h[4],g=h[5],w=-g*p,x=-g*b,C=1-g*g,E=Math.hypot(w,x,C)||1;w/=E,x/=E,C/=E;let H=b*C-g*x,F=g*w-p*C,P=p*x-b*w,z,U,N,re,ne,A,B=m.len*a,G=m.w*a,Q=.03,oe=!1;if(this.hemp)if(m.neck){oe=!i&&o>(1+d%6)/7.5;let k=Math.cos(m.a),y=Math.sin(m.a),T=i?-1:1;z=k*H+y*w*.6+p*m.down*T,U=k*F+y*x*.6+b*m.down*T,N=k*P+y*C*.6+g*m.down*T}else{let k=Math.cos(m.a),y=Math.sin(m.a);z=p*m.down+k*H*.6+y*w*.4,U=b*m.down+k*F*.6+y*x*.4,N=g*m.down+k*P*.6+y*C*.4}else if(m.tuft){let k=m.fan+(this.Q.flutter?Math.sin(t*7+m.ph)*.08*(.3+f):0);z=p*Math.cos(k)+H*Math.sin(k)+w*.15,U=b*Math.cos(k)+F*Math.sin(k)+x*.15,N=g*Math.cos(k)+P*Math.sin(k)+C*.15}else{let k=this.Q.flutter?Math.sin(t*(6+5*f)+m.ph)*(.15+.45*f):0,y=Math.cos(k),T=Math.sin(k),_=H*y+w*T,R=F*y+x*T,j=P*y+C*T;z=_*m.side*.8+p*m.down+w*.25,U=R*m.side*.8+b*m.down+x*.25,N=j*m.side*.8+g*m.down+C*.25}let pe=Math.hypot(z,U,N)||1;z/=pe,U/=pe,N/=pe,re=U*C-N*x,ne=N*w-z*C,A=z*x-U*w;let ae=Math.hypot(re,ne,A)||1;re/=ae,ne/=ae,A/=ae;let de=this.hemp&&!m.neck?.02:.06,be=this.mode==="held"&&M>this.ns[this.K]-.05?-.14:0,S=h[0]+z*de,D=h[1]+U*de,K=h[2]+N*de+(m.tuft?.03:.02)+be;if(oe||B<.001){for(let k=0;k<4;k++)r[v+k*3]=S,r[v+k*3+1]=D,r[v+k*3+2]=K;continue}let J=S+z*B*.42,fe=D+U*B*.42,le=K+N*B*.42;r[v]=S,r[v+1]=D,r[v+2]=K,r[v+3]=J-re*G*.5,r[v+4]=fe-ne*G*.5,r[v+5]=le-A*G*.5+Q,r[v+6]=S+z*B,r[v+7]=D+U*B,r[v+8]=K+N*B,r[v+9]=J+re*G*.5,r[v+10]=fe+ne*G*.5,r[v+11]=le+A*G*.5+Q;for(let k=0;k<4;k++)l[v+k*3]=w,l[v+k*3+1]=x,l[v+k*3+2]=C}let u=this.leafMesh.geometry.attributes;u.position.needsUpdate=!0,u.normal.needsUpdate=!0}dispose(){this.geo.dispose(),this.leafMesh.geometry.dispose(),this.anchor.obj.traverse(e=>{e.isMesh&&!e.userData.isOutline&&e.geometry.dispose()}),this.stub?.traverse(e=>{e.isMesh&&!e.userData.isOutline&&e.geometry.dispose()})}},Yr=new Float64Array(6);var po=Math.PI*2,xi=1e-9,ia=class{constructor(e,t){this.game=e,this.cfg=t,this.isLiana=!0,this.dead=!1,this.id=`${t.x},${t.y}`,this.len=t.len,this.x=this.px=t.x+.5,this.y=this.py=t.y,this.sway=(t.sway??Z.swayDefault)*zt,this.driven=(t.swing??0)>0,this.A=Math.min(t.swing??0,Z.swingMax)*zt,this.period=bt(t.period||Math.round(Hr(t.len)/.05)*.05,Z.periodMin,Z.periodMax),this.W=po/this.period,this.phase=t.phase??0,this.fray=(t.fray??0)>0?Math.max(Z.frayMin,t.fray):0,this.pumpMax=Math.min(t.pumpMax||Z.thetaMax,Z.thetaMax),this.seed=(t.x*.37+t.y*.11)%1*po,this.thf=0,this.wf=0,this.loaded=!1,this.frayT=0,this.frayAcc=0,this.snapped=!1,this.sinceSnap=0,this.uncoilT=-1,this.held=!1,this.lastW=0,this.th=this.angleAt(e.t),this.pth=this.th,this.om=this.angVelAt(e.t),this.dormant=!1,this.buildVisual()}get rider(){return this.loaded?this.game.player:null}angleAt(e){return this.driven?this.A*Math.sin(po*(e/this.period+this.phase)):this.sway*Math.sin(po*e/Z.swayPeriod+this.seed)}angVelAt(e){return this.driven?this.A*this.W*Math.cos(po*(e/this.period+this.phase)):this.sway*(po/Z.swayPeriod)*Math.cos(po*e/Z.swayPeriod+this.seed)}angleNow(){return this.th}get aabb(){let e=Math.sin(this.th)*this.len;return{x0:Math.min(this.x,this.x+e)-.1,x1:Math.max(this.x,this.x+e)+.1,y0:this.y-this.len,y1:this.y}}step(e){let t=this.game,o=t.player,i=t.t;this.pth=this.th;let a=t.camera;if(this.dormant=!!a&&Math.abs(this.x-a.focus.x)>a.halfW+this.len+3,this.loaded){let n=o?.liana;if(n&&n.e===this){this.th=n.th,this.om=n.w,this.creak(n.w,n.amp),this.fray&&this.tear(e,o);return}this.loaded=!1}if(this.snapped&&(this.sinceSnap+=e,this.uncoilT>=0?(this.uncoilT+=e,this.uncoilT>=Z.restoreUncoil-xi&&(this.snapped=!1,this.uncoilT=-1)):!this.held&&this.sinceSnap>=Z.restoreAfter-xi&&o&&o.grounded&&!o.dead&&(this.uncoilT=0,this.frayT=0,this.frayAcc=0,this.thf=this.wf=0,t.events.emit(me.LIANA,{x:this.x,y:this.y,phase:"restore",id:this.id}))),!this.driven&&(this.thf!==0||this.wf!==0)){let n=Z.freeLenK*this.len;this.wf+=(-(Z.g/n)*Math.sin(this.thf)-Z.freeDamp*this.wf)*e,this.thf+=this.wf*e,Math.abs(this.thf)<1e-4&&Math.abs(this.wf)<.001&&(this.thf=this.wf=0)}this.th=this.thf+this.angleAt(i),this.om=this.wf+this.angVelAt(i),this.driven&&!this.dormant&&this.creak(this.om,this.A)}tear(e,t){let o=this.fray*(this.game.diff?.frayMul??1);this.frayT+=e;let i=Math.min(1,this.frayT/o);if(this.frayAcc+=(i<.6?3:3+9*(i-.6)/.4)*e,this.frayAcc>=1){this.frayAcc-=1;let a=this.x+.5*Math.sin(this.th),n=this.y-.5*Math.cos(this.th);this.game.events.emit(me.LIANA,{x:a,y:n,phase:"fray",id:this.id,fray01:i,nx:a,ny:n})}this.frayT>=o-xi&&this.snap(t)}snap(e){this.snapped=!0,this.sinceSnap=0,this.uncoilT=-1,this.loaded=!1,this.thf=this.wf=0,this.game.events.emit(me.LIANA,{x:this.x,y:this.y-.5,phase:"snap",id:this.id,ax:this.x,ay:this.y}),e?.onLianaSnap?.(this)}setMode(e){e==="coiled"?(this.loaded&&this.game.player?.onLianaSnap?.(this),this.snapped=!0,this.held=!0,this.sinceSnap=0,this.uncoilT=-1,this.loaded=!1,this.thf=this.wf=0):e==="snapped"?(this.snapped||this.snap(this.loaded?this.game.player:null),this.held=!0):(this.held=!1,this.snapped&&this.uncoilT<0&&(this.uncoilT=0,this.frayT=0,this.frayAcc=0,this.thf=this.wf=0,this.game.events.emit(me.LIANA,{x:this.x,y:this.y,phase:"restore",id:this.id})))}creak(e,t){this.lastW&&e&&Math.sign(e)!==Math.sign(this.lastW)&&t>20*zt&&!this.dormant&&this.game.events.emit(me.LIANA,{x:this.x,y:this.y,phase:"creak",id:this.id,amp:t/zt}),this.lastW=e}onRelease(e,t){this.loaded=!1,!(this.driven||this.snapped)&&(this.thf=e-this.angleAt(this.game.t),this.wf=.6*t)}reset(){this.loaded=!1,this.snapped=!1,this.sinceSnap=0,this.uncoilT=-1,this.frayT=0,this.frayAcc=0,this.thf=this.wf=0,this.lastW=0,this.th=this.pth=this.angleAt(this.game.t),this.om=this.angVelAt(this.game.t)}buildVisual(){this.vis=new aa(this),this.obj=this.vis.obj}sync(e,t){this.vis.sync(e,t??this.game.t)}remove(){this.dead=!0,this.obj.parent?.remove(this.obj)}};var Ah=(s,e)=>s.x0<e.x1&&s.x1>e.x0&&s.y0<e.y1&&s.y1>e.y0,Ho=class{constructor(e,t,o){this.game=e,this.x=t,this.y=o,this.px=t,this.py=o,this.dead=!1,this.obj=new Pe,this.w=.8,this.h=.8}get aabb(){return{x0:this.x-this.w/2,x1:this.x+this.w/2,y0:this.y,y1:this.y+this.h}}step(){}sync(e){this.obj.position.set(we.lerp(this.px,this.x,e),we.lerp(this.py,this.y,e),0)}remove(){this.dead=!0,this.obj.parent?.remove(this.obj)}},Ch={causeway:{scale:.85,ink:.022},sanctum:{scale:.85,ink:.022}};function _h(s){if(s.coinBatch)return s.coinBatch;let e=new ss({shadows:s.R?.tierName!=="low"}),t=Ch[s.level?.def?.biome];t&&(e.scale=t.scale,e.hull.material.uniforms.uThickness.value=t.ink),s.coinBatch=e,s.scene.add(e.group);let o=()=>{let i=s.camera,a=i.cam.position.x,n=(i.halfW||9)+2;e.update(a-n,a+n)};return s.updaters?s.updaters.push(o):e.update(),e}var zo=class extends Ho{constructor(e,t){super(e,t.x,t.y+.2),this.w=.6,this.h=.7,this.popT=-1,this.t=0,this.phase=(t.x*.37+t.y*.61)%6.283,this.transient=!!t.transient,_h(e).add(this)}pose(e){let t=this.t,o=this.obj.position;return e.x=o.x,e.z=0,e.s=.9,e.y=o.y+.35+Math.sin(t*2.5+this.phase)*.054,e.rot=this.popT>=0?t*25:t*3.2+this.phase,e}step(e){if(this.popT>=0){this.popT+=e,this.y+=e*9*(1-this.popT*2.5),this.popT>.38&&this.remove();return}Ah(this.aabb,this.game.player.aabb)&&this.collect()}collect(){this.game.collectCoin(this.x,this.y+.35),this.remove()}pop(){this.popT=0}sync(e,t){super.sync(e),this.t=t}},ls=class extends Ho{constructor(e,t){super(e,t.x,t.y),this.w=1,this.h=2.4,this.active=!1,this.actK=0,this.actT=0,this.totem=Vr(),this.totem.group.position.z=-.75,this.obj.add(this.totem.group)}step(){let e=this.game.player;!this.active&&!e.dead&&e.x>=this.x-.3&&e.y<this.y+12&&(this.active=!0,this.actT=this.game.t,this.x>=this.game.checkpoint.x-.5&&this.game.setCheckpoint(this.x,this.y))}sync(e,t){super.sync(e);let o=this.active?Math.min(1,Math.max(0,(t-this.actT)/.7)):0;o!==this.actK&&(this.actK=o,this.totem.setActive(o*o*(3-2*o))),this.totem.update(t,o)}},Jt=class extends Ho{constructor(e,t){super(e,t.x,t.y),this.w=.8,this.h=Ot.sunY+.9,this.taken=!1,this.totem=Ur({biome:e.level?.def?.biome}),this.banner=this.totem.banner,this.obj.add(this.totem.group)}step(e){if(this.taken){this.banner.position.y=Math.max(1.9,this.banner.position.y-e*5);return}let t=this.game.player;if(t.x+$.width/2>this.x-.2&&t.y>this.y-1){this.taken=!0;let o=we.clamp((t.y-this.y)/Ot.grab,0,1);this.game.reachGoal(this,o)}}sync(e,t){super.sync(e),this.totem.update(t,this.taken),this.banner.rotation.y=Math.sin(t*1.3)*.12}},rs=class extends Ho{constructor(e,t,o="up"){super(e,t.x,t.y);let i=new Pe,a=e.level?.def?.biome;this.carved=a==="causeway"||a==="sanctum";let n=o==="right"?-Math.PI/2:o==="down"?Math.PI:0,r=()=>{let u=new Lt;return u.moveTo(0,.36),u.lineTo(.3,.02),u.lineTo(.11,.02),u.lineTo(.11,-.34),u.lineTo(-.11,-.34),u.lineTo(-.11,.02),u.lineTo(-.3,.02),u.closePath(),new qt(u)},l=this.carved?[_o(r(),9406586,{p:[0,.8,.143],r:[0,0,n],s:[1.36,1.3,1]}),_o(r(),1182986,{p:[0,.8,.147],r:[0,0,n],s:[1.2,1.16,1]})]:[],h=new Ee(Fh([_o(new je(1.05,1.3,.28),L.stoneLight,{p:[0,.8,0],r:[0,0,.03]}),_o(new je(1.2,.18,.4),L.stoneDark,{p:[0,.09,0]}),_o(new je(1.12,.12,.34),this.carved?4612159:L.mossJade,{p:[.02,1.49,0],r:[0,0,.03]}),_o(new Te(.2,6,4),this.carved?5663546:L.mossLime,{p:[-.35,1.5,.08],s:[1.3,.5,1]}),...l]),Gh());h.material=To(h.material,"tablet"),h.castShadow=!0,h.receiveShadow=!0,_t(h,1971212,.018);let c=new Lt;c.moveTo(0,.36),c.lineTo(.3,.02),c.lineTo(.11,.02),c.lineTo(.11,-.34),c.lineTo(-.11,-.34),c.lineTo(-.11,.02),c.lineTo(-.3,.02),c.closePath(),this.arrowMat=new pt({color:L.glyphGlow});let f=new Ee(new qt(c),this.arrowMat);f.position.set(0,.8,this.carved?.152:.15),o==="right"?f.rotation.z=-Math.PI/2:o==="down"&&(f.rotation.z=Math.PI),f.userData.noOutline=!0,this.arrow=f,i.add(h,f),i.position.z=-1,i.rotation.y=.12,this.obj.add(i)}sync(e,t){super.sync(e);let o=.5+.5*Math.sin(t*4);this.arrow.scale.setScalar(this.carved?.9+o*.05:.92+o*.14),this.arrowMat.color.setHex(L.glyphGlow).multiplyScalar(this.carved?.42+o*.2:.75+o*.5)}};function el(s,e){switch(e.ch){case"A":return new rs(s,e,"up");case">":return new rs(s,e,"right");case"V":return new rs(s,e,"down");case"L":{let t=s.level?.def?.lianas?.find(o=>o.x===e.tx&&o.y===e.ty);return t?new ia(s,t):null}default:return null}}var Zr=new qe,Hh=new Qe,zh=new ut,Ph=new I,Dh=new I,na=new q;function _o(s,e,{p:t=[0,0,0],r:o=[0,0,0],s:i=[1,1,1]}={}){let a=s.index?s.toNonIndexed():s;if(a!==s&&s.dispose(),a.deleteAttribute("uv"),Zr.compose(Ph.set(t[0],t[1],t[2]),Hh.setFromEuler(zh.set(o[0],o[1],o[2])),Dh.set(i[0],i[1],i[2])),a.applyMatrix4(Zr),i[0]*i[1]*i[2]<0){let l=a.attributes.position,h=a.attributes.normal;for(let c=0;c<l.count;c+=3)for(let f of[l,h])for(let u=0;u<3;u++){let d=f.getComponent(c+1,u);f.setComponent(c+1,u,f.getComponent(c+2,u)),f.setComponent(c+2,u,d)}}let n=a.attributes.position.count,r=new Float32Array(n*3);na.set(e);for(let l=0;l<n;l++)r[l*3]=na.r,r[l*3+1]=na.g,r[l*3+2]=na.b;return a.setAttribute("color",new ye(r,3)),a}function Fh(s){let e=_e(s,!1);for(let t of s)t.dispose();return e.computeBoundingSphere(),e}var Lh=null;function Gh(s=!1){return s?De({vertexColors:!0,rim:.7,spec:.25}):Lh??=De({vertexColors:!0,rim:.6,spec:.2})}var tl=1/120,jh=Object.freeze({axisX:()=>0,held:()=>!1,pressed:()=>!1}),Wh=Object.freeze({preset:"explorer",gameSpeed:1,timer:!1,timeLimit:null,maxHearts:3,heartsMode:!0,heartRegenDelay:10,oneHit:!1,invincible:!1,hurtInvulnMul:1.25,pitRescue:!0,pitRescueY:-2,pitRescueHeartCost:0,rescueDuration:1,rescueInvuln:1.5,lives:5,infiniteLives:!0,enemySpeedMul:.8,enemySightMul:.8,enemyTelegraphMul:1.35,enemyHpBonus:0,coyoteMul:1.5,bufferMul:1.4,lianaGrabMul:1.25,frayMul:1.35,crumbleMul:1.35,checkpoints:"all",extraHazards:!1,scoreMul:1,helpOffers:!1,respawnPower:!1,mercyPowerAfterDeaths:null,guideTrail:!1});function Bh(s,e,t,o=.31){let i=Math.floor(t-.01),a=Math.floor(t+.01),n=l=>s.isSolid(l,i)&&!s.isCrumble?.(l,i)||s.isOneWay(l,i);if(!n(Math.floor(e-o))||!n(Math.floor(e+o)))return!1;let r=Math.floor(e);for(let l=0;l<2;l++){if(s.isSolid(r,a+l))return!1;for(let h=-1;h<=1;h++)if(s.isHazard(r+h,a+l)||s.isHazard(r+h,i))return!1}return!0}var ra=class{constructor({renderer:e,R:t,input:o,fx:i,makeHero:a}){this.renderer=e,this.R=t,this.input=o,this.fx=i,this.makeHero=a,this.diff=Wh,this.events=new Ts,this.scene=new Ni,this.camera=new $s(16/9),this.entities=[],this.t=0,this.state="play",this.cutscene=!1,this.stats={coins:0,coinsLevel:0,hearts:3,maxHearts:3,rescues:0,elapsed:0,falls:0}}async load(e){this.level=an(e),this.map=this.level.map,this.stats.hearts=this.stats.maxHearts=this.diff.maxHearts;let t=new Set((e.props??[]).map(a=>a.name).filter(a=>Ls.includes(a)&&a!=="temple_stepped"));e.map.some(a=>a.includes("="))&&t.add("rope_bridge_segment"),await Ua([...t]),this.assets={has:a=>so(a),clone:a=>$o(a)};let o=await Cr(this,this.level,{tier:this.R.tierName});this.updaters=o.updaters;let i=this.level.start;this.checkpoint={x:i.x,y:i.y},this.safeGround={x:i.x,y:i.y},this.safeT=0,this.player=new Zo(this,i.x,i.y),this.hero=await this.makeHero(),this.heroShadow=Br(1),this.scene.add(this.heroShadow);for(let a of this.level.spawns){let n=null;switch(a.ch){case"o":n=new zo(this,a);break;case"K":n=new ls(this,a);break;case"G":n=new Jt(this,a);break;default:n=el(this,a)}n&&this.addEntity(n)}for(let a of this.entities)a.spawnAt={x:a.x,y:a.y},a instanceof Jt&&(a.bannerY0=a.banner.position.y);this.allEntities=[...this.entities],this.lianas=this.entities.filter(a=>a.isLiana),this.coinCount=this.entities.filter(a=>a instanceof zo).length,this.camera.snap(this.player,this.level),this.wireEvents(),this.fx?.attach?.(this),this.R.setupPost?.(this.scene,this.camera.cam),this.events.emit(me.LEVEL_START,{id:e.id,name:e.name})}addEntity(e){this.entities.push(e),this.scene.add(e.obj)}wireEvents(){let e=this.events;e.on(me.DIE,t=>this.onDeath(t)),e.on(me.SHAKE,t=>this.camera.shake(t.amount??.2)),e.on(me.RESPAWN,()=>{for(let t of this.lianas??[])t.reset()})}collectCoin(e,t,o=!1){this.stats.coins++,this.stats.coinsLevel++,this.events.emit(me.COIN,{x:e,y:t,total:this.stats.coins,fromBlock:o})}loseHeart(){this.stats.hearts--,this.events.emit(me.HEARTS,{hearts:this.stats.hearts,max:this.stats.maxHearts,delta:-1})}addScore(){}stomp(){}onHeadBump(e,t){this.events.emit(me.BLOCK_HIT,{x:e+.5,y:t,content:"solid"})}setCheckpoint(e,t){this.checkpoint={x:e,y:t},this.safeGround={x:e,y:t},this.events.emit(me.CHECKPOINT,{x:e,y:t})}restorePower(){return!1}reachGoal(e,t){this.player.liana&&this.player.leaveLiana("goal"),this.state="clear";let o=this.player;this.events.emit(me.GOAL,{x:e.x,y:o.y,height01:t,goalY:e.y}),this.clearT=0,this.goal=e,this.slideV=Math.min(0,o.vy)}onDeath(e){this.state="dead",this.deadT=0,this.player.vy=14,this.deathCause=e?.cause,this.respawnDelay=this.deathCause==="pit"||this.deathCause==="water"?.9:1.4}respawn(){let e=this.player;e.resetMotion?.(),e.x=e.px=this.checkpoint.x,e.y=e.py=this.checkpoint.y+.01,e.vx=e.vy=0,e.dead=!1,e.power=0,e.invulnT=1,this.stats.hearts=this.diff.maxHearts,this.safeGround={...this.checkpoint},this.camera.snap(e,this.level),this.state="play",this.events.emit(me.RESPAWN,{x:e.x,y:e.y})}resetLevel(){let e=this.level.start;for(let t of this.allEntities)t.x=t.px=t.spawnAt.x,t.y=t.py=t.spawnAt.y,t instanceof zo?(t.dead=!1,t.popT=-1,t.obj.parent||this.scene.add(t.obj)):t instanceof ls?t.active=!1:t instanceof Jt?(t.taken=!1,t.banner.position.y=t.bannerY0):t.isLiana&&t.reset();this.entities=[...this.allEntities],Object.assign(this.stats,{coins:0,coinsLevel:0,hearts:this.diff.maxHearts,rescues:0,elapsed:0,falls:0}),this.state="play",this.goal=null,this.clearT=0,this.clearStillT=null,this.victoryT=null,this.clearedEmitted=!1,this.rescueTo=null,this.checkpoint={x:e.x,y:e.y},this.safeGround={x:e.x,y:e.y},this.safeT=0,this.player=new Zo(this,e.x,e.y),this.hero.resetSecondary?.(),this.fx&&(this.fx.n=0),this.camera.snap(this.player,this.level)}finishAtEdge(){let e=this.allEntities.find(a=>a instanceof Jt),t=this.player;t.liana&&t.leaveLiana("goal"),t.resetMotion?.(),e&&(e.taken=!0,this.goal=e);let o=this.level.def.clearStopX??e?.x??t.x,i=e?.y??t.y;t.x=t.px=o,t.y=t.py=i,t.vx=t.vy=0,t.grounded=!0,t.facing=1,t.dead=!1,this.state="clear",this.clearT=2,this.clearStillT=2,this.victoryT=2,this.clearedEmitted=!0,this.camera.snap(t,this.level);for(let a of this.lianas)a.step(1/120)}isTempStone(){return!1}isDeadEnd(){return!1}trackSafeGround(e){let t=this.player;this.safeT=t.grounded?this.safeT+e:0,!(this.safeT<.15||!Bh(this.map,t.x,t.y))&&(this.safeGround.x=t.x,this.safeGround.y=t.y)}startRescue(e,t=null){if(!this.diff.pitRescue&&!t?.to||this.state!=="play")return!1;this.state="rescue",this.rescueT=0,this.rescueFrom={x:e.x,y:e.y},t?.to&&(this.rescueTo=t.to),e.resetMotion?.(),e.dead=!1;let o=this.rescueTo??this.safeGround;return this.stats.falls++,this.events.emit(me.RESCUE,{phase:"start",x:o.x,y:o.y,fromX:e.x,fromY:e.y}),!0}stepRescue(e){let t=this.player,o=this.diff,i=this.rescueFrom,a=this.rescueTo??this.safeGround;this.rescueT+=e;let n=Math.min(1,this.rescueT/o.rescueDuration),r=n*n*(3-2*n);t.px=t.x,t.py=t.y,t.x=i.x+(a.x-i.x)*r,t.y=i.y+(a.y+.4-i.y)*r+Math.sin(r*Math.PI)*2.5,t.vx=(t.x-t.px)/e,t.vy=(t.y-t.py)/e,Math.abs(a.x-i.x)>.05&&(t.facing=Math.sign(a.x-i.x)),t.grounded=!1,!(n<1)&&(t.x=t.px=a.x,t.y=t.py=a.y,t.vx=t.vy=0,t.grounded=!0,t.invulnT=o.rescueInvuln,this.rescueTo=null,this.stats.rescues++,this.state="play",this.events.emit(me.RESCUE,{phase:"end",x:a.x,y:a.y}))}step(e){for(let t of this.entities)t.px=t.x,t.py=t.y;if(this.t+=e,this.state==="play"){if(this.player.step(e,this.cutscene?jh:this.input),this.state==="rescue"){this.camera.update(e,this.player,this.level),this.fx?.step?.(e);return}for(let t of this.entities)t.dead||t.step(e);this.entities.some(t=>t.dead)&&(this.entities=this.entities.filter(t=>!t.dead)),this.stats.elapsed+=e,this.trackSafeGround(e)}else if(this.state==="rescue")this.stepRescue(e);else if(this.state==="dead"){this.deadT+=e;let t=this.player;this.deadT>.35&&(t.vy-=40*e,t.y+=t.vy*e),this.deadT>(this.respawnDelay??1.4)&&this.respawn()}else if(this.state==="clear"){this.clearT+=e;let t=this.player,o=this.goal;if(t.px=t.x,t.py=t.y,this.clearT<1.2){let i=o.x-.45-t.x;t.x+=Math.abs(i)<.005?i:i*(1-Math.exp(-e/.04));let a=o.y+Ot.grab+.3,n=t.y>a?16:7;this.slideV=Math.max(-n,(this.slideV??0)-e*(t.y>a?60:40)),t.y=Math.max(o.y,t.y+this.slideV*e),t.vx=0,t.vy=0,t.grounded=t.y<=o.y+.01}else{let i=this.level.def.clearStopX??1/0;t.vx=t.x<i-.02?Math.min(4.2,(i-t.x)*5+.6):0,t.x=Math.min(i,t.x+t.vx*e),t.y=Math.max(o.y,t.y-e*9),t.grounded=t.y<=o.y+.01,t.facing=1,t.vx===0&&this.clearStillT==null&&(this.clearStillT=this.clearT)}for(let i of this.entities)!i.dead&&i instanceof Jt&&i.step(e);for(let i of this.lianas)i.step(e);this.clearStillT!=null&&this.clearT-this.clearStillT>.15&&!this.clearedEmitted&&(this.clearedEmitted=!0,this.victoryT=this.clearT,this.events.emit(me.LEVEL_CLEAR,{id:this.level.def.id,coins:this.stats.coinsLevel,coinsTotal:this.coinCount,elapsed:+this.stats.elapsed.toFixed(2),falls:this.stats.falls}))}this.camera.update(e,this.player,this.level),this.fx?.step?.(e)}pose(e,t){let o=this.player,i=this.t-(1-e)*tl;this.renderT=i,this.camera.interpolate(e);let a=we.lerp(o.px,o.x,e),n=we.lerp(o.py,o.y,e);if(!this.hero.claimed){this.heroShadow.visible=!1,this.poseWorld(e,t,i);return}let r=o.pvisTh+(o.visTh-o.pvisTh)*e;if(r!==0){let d=n+$.height/2,m=a-Z.bodyMid*Math.sin(r),v=d+Z.bodyMid*Math.cos(r)-Z.handY,M=this.t-o.lianaCatchT;if(M<.4){let b=Math.exp(-M/.06);m+=o.lianaSnapX*b,v+=o.lianaSnapY*b}let p=Jr(o,i);p&&(m+=p*Math.sin(r),v-=p*Math.cos(r)),this.hero.root.position.set(m,v,0)}else this.hero.root.position.set(a,n,0);let l=o.doomT>=0?this.state==="dead"?1:Math.min(1,(o.doomT+e*tl)/Js.fade):0;l>0?(this.hero.root.position.y-=.8*l,this.hero.root.scale.setScalar(1-.7*l*l)):this.hero.root.scale.x!==1&&this.hero.root.scale.setScalar(1),this.hero.setFacing(o.facing);let h=o.invulnT>0&&Math.sin(i*40)>0;this.hero.root.visible=!this.hideHero&&!h&&l<1;let c=o.animState(this.state==="dead",this.victoryT!=null?"victory":void 0);c.swingTh=r,this.hero.update(t,c);let f=Math.floor(o.y+.01);for(;f>-3&&!this.map.isSolid(Math.floor(o.x),f-1)&&!this.map.isOneWay(Math.floor(o.x),f-1);)f--;this.heroShadow.visible=!this.hideHero&&f>-3&&this.state!=="dead"&&!(o.doomT>=0),this.heroShadow.position.set(a,f+.03,.1);let u=Math.max(0,o.y-f);this.heroShadow.scale.setScalar(Math.max(.35,1-u*.08)),this.heroShadow.material.opacity=Math.max(.25,1-u*.1),this.poseWorld(e,t,i)}poseWorld(e,t,o){for(let i of this.entities)i.sync(e,o);for(let i of this.updaters)i(o,t);ln(this.camera.cam,this.sunDir,o),this.hero.updateUniforms?.(this.camera.cam,this.sunDir,o),this.fx?.render?.(e,t,this.camera.cam)}render(e,t){this.pose(e,t),this.R.render(this.scene,this.camera.cam)}resize(e,t){this.camera.setAspect(e/t)}dispose(){try{this.env?.dispose?.()}catch(t){console.warn("[env] dispose",t)}this.events.clear(),this.fx?.clear?.();let e=this.hero?.claimed;this.hero?.release?.(),e&&this.hero.root.parent===this.scene&&this.scene.remove(this.hero.root),this.R?.disposeScene?.(this.scene),this.scene.clear()}};var ol=()=>"",Oh=s=>String(s),Po=900,la=1.55,Ge={PUFF:0,STAR:1,LEAF:2,RING:3,STREAK:4,FLAME:5,CONFETTI:6,DROP:7,FLASH:8},lt=Math.PI*2,sl=[15004394,13625052,16054512],V=Math.random,ca=new q,al=new Map;function Nh(s){let e=al.get(s);return e||(ca.set(s),e=new Float32Array([ca.r,ca.g,ca.b]),al.set(s,e)),e}var ha=class{constructor(){let e=new Zi;e.setAttribute("position",new Re([-.5,-.5,0,.5,-.5,0,.5,.5,0,-.5,.5,0],3)),e.setIndex([0,1,2,0,2,3]),this.aPos=new Float32Array(Po*3),this.aCol=new Float32Array(Po*3),this.aMisc=new Float32Array(Po*4),this.aExt=new Float32Array(Po*4);let t=(a,n)=>new gs(a,n).setUsage(Ft);e.setAttribute("iPos",t(this.aPos,3)),e.setAttribute("iCol",t(this.aCol,3)),e.setAttribute("iMisc",t(this.aMisc,4)),e.setAttribute("iExt",t(this.aExt,4)),e.instanceCount=0;let o=new Ae({vertexShader:`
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
        }`,transparent:!0,depthWrite:!1,blending:Ri,blendEquation:Ai,blendSrc:Ci,blendDst:_i});this.mesh=new Ee(e,o),this.mesh.frustumCulled=!1,this.mesh.renderOrder=10,this.geo=e;let i=()=>new Float32Array(Po);this.n=0,this.x=i(),this.y=i(),this.z=i(),this.vx=i(),this.vy=i(),this.vz=i(),this.grav=i(),this.drag=i(),this.s0=i(),this.s1=i(),this.rot=i(),this.vr=i(),this.life=i(),this.age=i(),this.cr=i(),this.cg=i(),this.cb=i(),this.shape=i(),this.aspect=i(),this.add=i(),this.flut=i(),this.seed=i(),this.align=i(),this.fields=[this.x,this.y,this.z,this.vx,this.vy,this.vz,this.grav,this.drag,this.s0,this.s1,this.rot,this.vr,this.life,this.age,this.cr,this.cg,this.cb,this.shape,this.aspect,this.add,this.flut,this.seed,this.align],this.density=1,this.onStep=[],this.onFrame=[],this.popups=[],this.layer=null,this.flyPool=[],this.flies=[],this._v=new I}attach(e){this.game=e,e.scene.add(this.mesh),e.R?.tierName==="low"&&(this.density=.6);let t=e.events;t.on("score",o=>{o.popup!==!1&&this.popup(o.x,o.y,o.amount)}),t.on("gem",o=>this.popup(o.x,o.y+.6,ol("pop.idol"),"idol")),t.on("powerup",o=>this.popup(o.x,o.y+1.2,ol("pop.charm"),"power"))}emit(e,t,o,i,a,n,r,l,h,c){if(this.n>=Po)return-1;let f=this.n++,u=Nh(c);return this.x[f]=t,this.y[f]=o,this.z[f]=i,this.vx[f]=a,this.vy[f]=n,this.vz[f]=0,this.grav[f]=0,this.drag[f]=2,this.s0[f]=l,this.s1[f]=h,this.rot[f]=0,this.vr[f]=0,this.life[f]=r,this.age[f]=0,this.cr[f]=u[0],this.cg[f]=u[1],this.cb[f]=u[2],this.shape[f]=e,this.aspect[f]=1,this.add[f]=0,this.flut[f]=0,this.seed[f]=V()*lt,this.align[f]=0,f}kill(e){let t=--this.n;if(e===t)return;let o=this.fields;for(let i=0;i<o.length;i++)o[i][e]=o[i][t]}count(e){return Math.max(1,Math.round(e*this.density))}dust(e,t,o=6,i=L.dust??15918792,a=1){for(let n=this.count(o);n-- >0;){let r=(V()-.5)*Math.PI,l=this.emit(Ge.PUFF,e+(V()-.5)*.4,t+.1,.2+V()*.4,Math.sin(r)*(2+V()*2.5),.8+V()*1.6,.35+V()*.3,(.35+V()*.25)*a,.05,i);l>=0&&(this.drag[l]=5,this.grav[l]=-1.5)}}landDust(e,t,o){let i=this.count(4+o*10);for(let a=0;a<i;a++){let n=a%2?1:-1,r=(3+o*7)*(.5+V()*.7),l=this.emit(Ge.PUFF,e+n*(.2+V()*.2),t+.08,.15+V()*.5,n*r,.4+V()*(1+o*2),.35+V()*.3+o*.2,(.28+V()*.2)*(.8+o*.8),.06,15852482);l>=0&&(this.drag[l]=6,this.grav[l]=-1.2,this.rot[l]=V()*lt)}if(o>.55){this.ground(e,t+.05,.4,2.4+o*1.5,16773584,.35);for(let a=this.count(4+o*4);a-- >0;){let n=this.emit(Ge.DROP,e+(V()-.5)*.6,t+.1,.4,(V()-.5)*6,3+V()*4,.5+V()*.3,.12,.08,L.stoneMid??10127984);n>=0&&(this.grav[n]=24,this.drag[n]=1)}}}jumpDust(e,t,o){let i=this.count(o==="spring"?3:5);for(let a=0;a<i;a++){let n=a%2?1:-1,r=this.emit(Ge.PUFF,e+n*.15,t+.05,.3+V()*.3,n*(1.5+V()*2),-.2+V()*.6,.3+V()*.2,.3+V()*.15,.05,15852482);r>=0&&(this.drag[r]=6)}o==="spring"&&this.ground(e,t+.2,.5,2.6,L.flowerRed??14700586,.3,.6)}wallKick(e,t,o){let i=e+o*.35;for(let a=this.count(5);a-- >0;){let n=this.emit(Ge.PUFF,i,t+.4+V()*.8,la,-o*(1.5+V()*2.5),(V()-.3)*2,.35+V()*.2,.3+V()*.15,.05,15391672);n>=0&&(this.drag[n]=5)}this.streaks(i,t+.8,4,16773312,-o,.6,7)}runPuff(e,t,o,i=1){let a=this.emit(Ge.PUFF,e-o*.25,t+.08,.2+V()*.4,-o*(.6+V()*1.2)*i,.5+V()*.9,.35+V()*.25,(.18+V()*.16)*(.7+i*.5),.36*i,15720639);a>=0&&(this.drag[a]=4,this.grav[a]=-.8,this.rot[a]=V()*lt)}skidSmoke(e,t,o){let i=this.emit(Ge.PUFF,e+o*.3,t+.06,.2+V()*.5,o*(1+V()*2),.6+V()*1.2,.45+V()*.25,.22+V()*.12,.5,15064267);i>=0&&(this.drag[i]=3.5,this.grav[i]=-1.5,this.rot[i]=V()*lt),V()<.35&&this.streaks(e+o*.2,t+.05,1,16773832,-o,.25,6)}wallSlide(e,t,o,i){let a=e+o*.33,n=t+.25,r=this.emit(Ge.PUFF,a,n+V()*.15,la,-o*(.6+V()*1),.5+V()*.9,.45+V()*.25,.26+V()*.14,.55,V()<.5?13217408:14864292);if(r>=0&&(this.drag[r]=4,this.grav[r]=-.6,this.rot[r]=V()*lt),V()<.45){let l=this.emit(Ge.PUFF,a,t+1+V()*.2,la,-o*(.4+V()*.6),.3+V()*.5,.35+V()*.2,.18+V()*.1,.36,14074263);l>=0&&(this.drag[l]=4,this.grav[l]=-.4,this.rot[l]=V()*lt)}if(V()<.5){let l=this.emit(Ge.STREAK,a,n+.1,la,-o*(1+V()*2),1.5+V()*2.5,.18+V()*.12,.2,.08,V()<.5?16769674:16757575);l>=0&&(this.grav[l]=14,this.drag[l]=2,this.align[l]=1,this.aspect[l]=.22,this.add[l]=.9)}}sparkle(e,t,o=8,i=L.goldLight,a=1){for(let n=0,r=this.count(o);n<r;n++){let l=n/r*lt+V()*.4,h=(3+V()*3)*a,c=this.emit(Ge.STAR,e,t,.5,Math.cos(l)*h,Math.sin(l)*h,.45+V()*.25,.45,0,i);c>=0&&(this.drag[c]=4,this.rot[c]=V(),this.vr[c]=6,this.add[c]=.6)}}streaks(e,t,o,i,a=0,n=.5,r=9){for(let l=0,h=this.count(o);l<h;l++){let c=V()*lt;a&&(c=(a>0?0:Math.PI)+(V()-.5)*1.6);let f=r*(.6+V()*.6),u=this.emit(Ge.STREAK,e,t,.55,Math.cos(c)*f,Math.sin(c)*f,.18+V()*.14,n,n*.3,i);u>=0&&(this.drag[u]=6,this.align[u]=1,this.aspect[u]=.16,this.add[u]=.85,this.grav[u]=6)}}ring(e,t,o,i,a,n=.35,r=.7){let l=this.emit(Ge.RING,e,t,.6,0,0,n,o,i,a);return l>=0&&(this.add[l]=r),l}ground(e,t,o,i,a,n=.35,r=.3){let l=this.ring(e,t,o,i,a,n,r);l>=0&&(this.aspect[l]=.28)}flash(e,t,o,i,a=.16){let n=this.emit(Ge.FLASH,e,t,.7,0,0,a,o,o*1.3,i);n>=0&&(this.add[n]=1)}stompBurst(e,t,o=1,i){let a=Math.min(6,o);this.flash(e,t,1.4+a*.2,16774336,.12),this.ring(e,t,.4,2.4+a*.35,16773296,.3,.8),this.sparkle(e,t,5+a,16769146,.9),this.streaks(e,t,6+a,16777215,0,.55,10);for(let n=this.count(6);n-- >0;){let r=V()*lt,l=3+V()*4,h=this.emit(Ge.LEAF,e,t,.4,Math.cos(r)*l,Math.sin(r)*l+2,.55+V()*.3,.3,.1,i?i[n%i.length]:n%2?L.grassTip:L.leafTeal);h>=0&&(this.drag[h]=3,this.grav[h]=12,this.rot[h]=V()*6,this.vr[h]=10)}}burst(e,t,o=10,i){for(let a=this.count(o);a-- >0;){let n=V()*lt,r=3+V()*4,l=this.emit(Ge.LEAF,e,t,.4,Math.cos(n)*r,Math.sin(n)*r+2,.5+V()*.3,.3,.05,i?i[a%i.length]:a%2?L.grassTip:L.leafTeal);l>=0&&(this.drag[l]=3,this.grav[l]=12,this.rot[l]=V()*6,this.vr[l]=10)}this.flash(e,t,1.6,16777215,.16)}chips(e,t,o,i=L.stoneMid??10127984,a=5){for(let n=this.count(o);n-- >0;){let r=this.emit(Ge.CONFETTI,e+(V()-.5)*.6,t,.45,(V()-.5)*5,a*(.5+V()*.7),.5+V()*.3,.14+V()*.08,.1,i);r>=0&&(this.grav[r]=26,this.drag[r]=1,this.rot[r]=V()*lt,this.vr[r]=(V()-.5)*20)}}implode(e,t,o=6,i=13482138,a=.9,n=.35){for(let r=this.count(o);r-- >0;){let l=r/o*lt+V()*.5,h=Math.cos(l)*a,c=Math.sin(l)*a*.6,f=this.emit(Ge.PUFF,e+h,t+c,.5,-h/n,-c/n,n,.3,.12,i);f>=0&&(this.drag[f]=0,this.add[f]=.15)}}leaves(e,t,o,i=.8){let a=[L.grassTip??10275898,L.leafTeal??3116906,L.grassMid??5941306,L.flowerOrange??15764004];for(let n=this.count(o);n-- >0;){let r=this.emit(Ge.LEAF,e+(V()-.5)*i,t+V()*.3,.3+V()*.5,(V()-.5)*2.2,1.5+V()*2.5,1.2+V()*.9,.26+V()*.12,.2,a[n%(V()<.15?4:3)]);r>=0&&(this.grav[r]=5,this.drag[r]=2.5,this.flut[r]=1.6+V()*1.4,this.rot[r]=V()*lt,this.vr[r]=(V()-.5)*6)}}flame(e,t,o=.5,i=16747036){let a=this.emit(Ge.FLAME,e+(V()-.5)*o*.35,t,.25,(V()-.5)*.4,1.2+V()*1.2,.35+V()*.25,o*(.85+V()*.4),o*.3,V()<.3?16734740:i);a>=0&&(this.drag[a]=1.5,this.grav[a]=-1.5,this.add[a]=.45,this.flut[a]=.5,this.aspect[a]=1.4)}ember(e,t,o=16760896){let i=this.emit(Ge.FLASH,e,t,.5,(V()-.5)*.8,1+V()*1.6,.5+V()*.4,.2+V()*.12,.02,o);i>=0&&(this.drag[i]=1.5,this.add[i]=1,this.flut[i]=.8)}confetti(e,t,o,i=1){let a=[L.heroScarf??14168620,L.gold??15905076,L.jade??3129231,L.flowerOrange??15764004,L.flowerMagenta??13648010,16774360];for(let n=this.count(o);n-- >0;){let r=Math.PI/2+(V()-.5)*1.8*i,l=7+V()*8,h=this.emit(Ge.CONFETTI,e,t,.3+V()*.8,Math.cos(r)*l,Math.sin(r)*l,2+V()*1.4,.2+V()*.08,.16,a[n%a.length]);h>=0&&(this.grav[h]=9,this.drag[h]=2.2,this.flut[h]=1.2+V(),this.rot[h]=V()*lt,this.vr[h]=(V()-.5)*14,this.aspect[h]=.6)}}splash(e,t,o=1,i=0){let a=[L.waterShallow??8380624,15400955,L.waterMid??3125416];for(let n=this.count(18*o+i*16);n-- >0;){let r=n<i*16,l=Math.PI/2+(V()-.5)*(r?.5:1.5),h=r?11+V()*7:(5+V()*7)*o,c=this.emit(Ge.DROP,e+(V()-.5)*.5,t,.4+V()*.4,Math.cos(l)*h,Math.sin(l)*h,.6+V()*.4,.14+V()*.12,.08,a[n%3]);c>=0&&(this.grav[c]=26,this.drag[c]=.8,this.add[c]=.25)}this.ground(e,t+.05,.5,3.4*o,14680056,.55,.4),this.ground(e,t+.05,.3,2*o,14680056,.75,.4);for(let n=this.count(5+i*6);n-- >0;){let r=n<i*6?6+V()*8:1+V()*2,l=this.emit(Ge.PUFF,e+(V()-.5)*.8,t+.2,.5,(V()-.5)*2,r,.6+V()*.3,.4,.9,15400955);l>=0&&(this.drag[l]=2.2,this.grav[l]=3,this.add[l]=.2)}}mistSwallow(e,t,o=0,i=-8){for(let a=this.count(10);a-- >0;){let n=a/10*lt+V()*.4,r=.4+V()*.4,l=this.emit(Ge.PUFF,e+Math.cos(n)*r,t+.5+Math.sin(n)*r*.8,.6+V()*.5,o*.9+Math.cos(n)*1.2,i*.9+Math.sin(n)*1.2,.5+V()*.2,.4+V()*.2,1.3+V()*.5,sl[a%3]);l>=0&&(this.drag[l]=1.2,this.rot[l]=V()*lt,this.add[l]=.1)}}mistPuff(e,t,o,i,a){let n=this.emit(Ge.PUFF,e+(V()-.5)*.9,t+.2+V()*1.4,.7+V()*.4,o*.95,i*.95+(V()-.3)*1.5,.35+V()*.15,.5+a*.4,1.1+a*.9,sl[Math.floor(V()*3)]);n>=0&&(this.drag[n]=.6,this.grav[n]=0,this.rot[n]=V()*lt,this.add[n]=.08)}popup(e,t,o,i=""){if(!this.layer)return;let a=document.createElement("div");a.className="popup "+i,a.textContent=typeof o=="number"?Oh(o):o,this.layer.appendChild(a);let n=0;for(let r of this.popups)r.t<.45&&Math.abs(r.x-e)<1.3&&Math.abs(r.y+r.stack-(t+n))<.5&&(n=r.y+r.stack-t+.55);this.popups.push({el:a,x:e,y:t,t:0,stack:n,lift:0,w:0,h:0})}coinFly(e,t){if(!this.layer||this.flies.length>10)return;let o=this.flyPool.pop();o||(o=document.createElement("div"),o.style.cssText="position:absolute;left:0;top:0;width:22px;height:22px;margin:-11px 0 0 -11px;border-radius:50%;pointer-events:none;will-change:transform,opacity;background:radial-gradient(circle at 35% 30%,#fff6b0 0,#ffc21a 55%,#c77800 100%);border:2px solid #6a3a00;box-shadow:0 0 10px rgba(255,210,90,.8)"),this.layer.appendChild(o);let a=(document.querySelector("#coins .ico")||document.getElementById("coins"))?.getBoundingClientRect?.();this.flies.push({el:o,x:e,y:t,t:0,tx:a?a.left+a.width/2:60,ty:a?a.top+a.height/2:30,sx:0,sy:0,init:!1})}step(e){for(let o=0;o<this.onStep.length;o++)this.onStep[o](e);let t=0;for(;t<this.n;){let o=this.age[t]+=e;if(o>=this.life[t]){this.kill(t);continue}let i=Math.exp(-this.drag[t]*e);this.vx[t]*=i,this.vy[t]=this.vy[t]*i-this.grav[t]*e;let a=0;this.flut[t]&&(a=Math.sin(o*5.5+this.seed[t])*this.flut[t]),this.x[t]+=(this.vx[t]+a)*e,this.y[t]+=this.vy[t]*e,this.z[t]+=this.vz[t]*e,this.rot[t]+=this.vr[t]*e,t++}}render(e,t,o){for(let c=0;c<this.onFrame.length;c++)this.onFrame[c](t,o);let i=this.n,a=this.aPos,n=this.aCol,r=this.aMisc,l=this.aExt;for(let c=0;c<i;c++){let f=this.age[c]/this.life[c],u=this.shape[c],d=c*3,m=c*4;a[d]=this.x[c],a[d+1]=this.y[c],a[d+2]=this.z[c],n[d]=this.cr[c],n[d+1]=this.cg[c],n[d+2]=this.cb[c];let v,M,p=this.rot[c],b=this.aspect[c];if(u===Ge.RING){let g=1-(1-f)*(1-f)*(1-f);v=this.s0[c]+(this.s1[c]-this.s0[c])*g,M=Math.pow(1-f,1.5)}else if(u===Ge.STAR)v=(this.s0[c]+(this.s1[c]-this.s0[c])*f)*(Math.sin(Math.min(1,f*1.4)*Math.PI)+.2),M=1-f*f*f;else if(u===Ge.FLASH)v=this.s0[c]+(this.s1[c]-this.s0[c])*f,M=1-f;else if(u===Ge.PUFF){let g=Math.min(1,f*5);v=(this.s0[c]+(this.s1[c]-this.s0[c])*f)*(.55+.45*g),M=1-f*f}else v=this.s0[c]+(this.s1[c]-this.s0[c])*f,M=1-f*f*f;if(this.align[c]){let g=this.vx[c],w=this.vy[c],x=Math.sqrt(g*g+w*w);p=Math.atan2(w,g),v*=.6+Math.min(1.6,x*.09)}else u===Ge.CONFETTI&&this.flut[c]&&(b=.25+Math.abs(Math.cos(this.age[c]*9+this.seed[c]))*.75);r[m]=v,r[m+1]=M,r[m+2]=p,r[m+3]=u,l[m]=b,l[m+1]=this.add[c],l[m+2]=f,l[m+3]=u===Ge.CONFETTI?Math.abs(Math.cos(this.age[c]*9+this.seed[c])):this.seed[c]}this.geo.instanceCount=i;let h=this.geo.attributes;this.upload(h.iPos,i*3),this.upload(h.iCol,i*3),this.upload(h.iMisc,i*4),this.upload(h.iExt,i*4),this.renderDom(t,o)}upload(e,t){t!==0&&(e.clearUpdateRanges&&(e.clearUpdateRanges(),e.addUpdateRange(0,t)),e.needsUpdate=!0)}renderDom(e,t){if(!this.popups.length&&!this.flies.length)return;let o=this._v,i=innerWidth,a=innerHeight,n=this.game?.player,r=this.game?.camera,l=r?.halfH?a/(2*r.halfH):40;for(let h=this.popups.length-1;h>=0;h--){let c=this.popups[h];if(c.t+=e,c.t>1){c.el.remove(),this.popups[h]=this.popups[this.popups.length-1],this.popups.pop();continue}if(n&&!n.dead&&n.x>-100){c.w||(c.w=(c.el.offsetWidth||40)/2/l,c.h=(c.el.offsetHeight||20)/2/l);let v=c.y+c.lift+c.t*1.6;Math.abs(c.x-n.x)<.5+c.w&&v-c.h<n.y+2&&v+c.h+c.stack>n.y-.1&&(c.lift+=n.y+2.05+c.h-v,c.near=!0)}o.set(c.x,c.y+c.stack+c.lift+c.t*1.6,.5).project(t);let f=(o.x*.5+.5)*i,u=(-o.y*.5+.5)*a,d=c.t<.12?.6+c.t/.12*.7:c.t<.22?1.3-(c.t-.12)/.1*.3:1;c.el.style.transform=`translate(${f}px, ${u}px) translate(-50%, -50%) scale(${d})`;let m=c.near?.55:.7;c.el.style.opacity=c.t>m?String(Math.max(0,1-(c.t-m)/(1-m))):"1"}for(let h=this.flies.length-1;h>=0;h--){let c=this.flies[h];c.init||(o.set(c.x,c.y,.5).project(t),c.sx=(o.x*.5+.5)*i,c.sy=(-o.y*.5+.5)*a,c.init=!0),c.t+=e;let f=.5,u=Math.min(1,c.t/f),d=u*u*(3-2*u),m=c.sx+(c.tx-c.sx)*d,v=c.sy+(c.ty-c.sy)*d-Math.sin(u*Math.PI)*60,M=1-.35*u;c.el.style.transform=`translate(${m}px, ${v}px) scale(${M})`,c.el.style.opacity=u>.9?String((1-u)*10):"1",u>=1&&(c.el.remove(),this.flyPool.push(c.el),this.flies[h]=this.flies[this.flies.length-1],this.flies.pop(),this.onCoinArrive?.())}}clear(){this.n=0,this.geo.instanceCount=0;for(let e of this.popups)e.el.remove();this.popups=[];for(let e of this.flies)e.el.remove();this.flies=[],this.onStep.length=0,this.onFrame.length=0}};var Do={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var wt=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},Vh=new Qi(-1,1,1,-1,0,1),wi=class extends Be{constructor(){super(),this.setAttribute("position",new Re([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Re([0,2,0,0,2,0],2))}},Uh=new wi,$t=class{constructor(e){this._mesh=new Ee(Uh,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Vh)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var Xt=class extends wt{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof Ae?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=dt.clone(e.uniforms),this.material=new Ae({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new $t(this.material)}render(e,t,o){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=o.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var cs=class extends wt{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,o){let i=e.getContext(),a=e.state;a.buffers.color.setMask(!1),a.buffers.depth.setMask(!1),a.buffers.color.setLocked(!0),a.buffers.depth.setLocked(!0);let n,r;this.inverse?(n=0,r=1):(n=1,r=0),a.buffers.stencil.setTest(!0),a.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),a.buffers.stencil.setFunc(i.ALWAYS,n,4294967295),a.buffers.stencil.setClear(r),a.buffers.stencil.setLocked(!0),e.setRenderTarget(o),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),a.buffers.color.setLocked(!1),a.buffers.depth.setLocked(!1),a.buffers.color.setMask(!0),a.buffers.depth.setMask(!0),a.buffers.stencil.setLocked(!1),a.buffers.stencil.setFunc(i.EQUAL,1,4294967295),a.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),a.buffers.stencil.setLocked(!0)}},fa=class extends wt{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var ua=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let o=e.getSize(new He);this._width=o.width,this._height=o.height,t=new Ut(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Vt}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Xt(Do),this.copyPass.material.blending=Si,this.timer=new en}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),o=!1;for(let i=0,a=this.passes.length;i<a;i++){let n=this.passes[i];if(n.enabled!==!1){if(n.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),n.render(this.renderer,this.writeBuffer,this.readBuffer,e,o),n.needsSwap){if(o){let r=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(r.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(r.EQUAL,1,4294967295)}this.swapBuffers()}cs!==void 0&&(n instanceof cs?o=!0:n instanceof fa&&(o=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new He);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let o=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(o,i),this.renderTarget2.setSize(o,i);for(let a=0;a<this.passes.length;a++)this.passes[a].setSize(o,i)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var pa=class extends wt{constructor(e,t,o=null,i=null,a=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=o,this.clearColor=i,this.clearAlpha=a,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new q}render(e,t,o){let i=e.autoClear;e.autoClear=!1;let a,n;this.overrideMaterial!==null&&(n=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(a=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:o),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(a),this.overrideMaterial!==null&&(this.scene.overrideMaterial=n),e.autoClear=i}};var il={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new q(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var Fo=class s extends wt{constructor(e,t=1,o,i){super(),this.strength=t,this.radius=o,this.threshold=i,this.resolution=e!==void 0?new He(e.x,e.y):new He(256,256),this.clearColor=new q(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let a=Math.round(this.resolution.x/2),n=Math.round(this.resolution.y/2);this.renderTargetBright=new Ut(a,n,{type:Vt,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let c=0;c<this.nMips;c++){let f=new Ut(a,n,{type:Vt,depthBuffer:!1});f.texture.name="UnrealBloomPass.h"+c,f.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(f);let u=new Ut(a,n,{type:Vt,depthBuffer:!1});u.texture.name="UnrealBloomPass.v"+c,u.texture.generateMipmaps=!1,this.renderTargetsVertical.push(u),a=Math.round(a/2),n=Math.round(n/2)}let r=il;this.highPassUniforms=dt.clone(r.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Ae({uniforms:this.highPassUniforms,vertexShader:r.vertexShader,fragmentShader:r.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];a=Math.round(this.resolution.x/2),n=Math.round(this.resolution.y/2);for(let c=0;c<this.nMips;c++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[c])),this.separableBlurMaterials[c].uniforms.invSize.value=new He(1/a,1/n),a=Math.round(a/2),n=Math.round(n/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let h=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=h,this.bloomTintColors=[new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1),new I(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=dt.clone(Do.uniforms),this.blendMaterial=new Ae({uniforms:this.copyUniforms,vertexShader:Do.vertexShader,fragmentShader:Do.fragmentShader,premultipliedAlpha:!0,blending:vt,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new q,this._oldClearAlpha=1,this._basic=new pt,this._fsQuad=new $t(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let o=Math.round(e/2),i=Math.round(t/2);this.renderTargetBright.setSize(o,i);for(let a=0;a<this.nMips;a++)this.renderTargetsHorizontal[a].setSize(o,i),this.renderTargetsVertical[a].setSize(o,i),this.separableBlurMaterials[a].uniforms.invSize.value=new He(1/o,1/i),o=Math.round(o/2),i=Math.round(i/2)}render(e,t,o,i,a){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let n=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),a&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=o.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=o.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let r=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=r.texture,this.separableBlurMaterials[l].uniforms.direction.value=s.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=s.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),r=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(o),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=n}_getSeparableBlurMaterial(e){let t=[],o=e/3;for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(o*o))/o);let i=[],a=[];for(let n=1;n<e;n+=2){let r=t[n],l=n+1<e?t[n+1]:0,h=r+l;i.push((n*r+(n+1)*l)/h),a.push(h)}return new Ae({defines:{KERNEL_PAIRS:i.length},uniforms:{colorTexture:{value:null},invSize:{value:new He(.5,.5)},direction:{value:new He(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:i},gaussianWeights:{value:a}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new Ae({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};Fo.BlurDirectionX=new He(1,0);Fo.BlurDirectionY=new He(0,1);var hs={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var da=class extends wt{constructor(){super(),this.isOutputPass=!0,this.uniforms=dt.clone(hs.uniforms),this.material=new Ji({name:hs.name,uniforms:this.uniforms,vertexShader:hs.vertexShader,fragmentShader:hs.fragmentShader}),this._fsQuad=new $t(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,o){this.uniforms.tDiffuse.value=o.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Oi.getTransfer(this._outputColorSpace)===Bi&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Hi?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===zi?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Pi?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Di?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Li?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===ps?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Fi&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var nl={name:"FXAAShader",uniforms:{tDiffuse:{value:null},resolution:{value:new He(1/1024,1/512)}},vertexShader:`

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

		}`};var ma=class extends Xt{constructor(){super(nl)}setSize(e,t){this.material.uniforms.resolution.value.set(1/e,1/t)}};var qh={name:"JungleGrade",uniforms:{tDiffuse:{value:null},uShadowTint:{value:new I(.82,.98,1.1)},uHighTint:{value:new I(1.05,1,.92)},uContrast:{value:.12},uSat:{value:1.08},uVignette:{value:.32},uSunUV:{value:new He(.18,.88)},uSunVis:{value:1},uAspect:{value:16/9},uVeil:{value:.16}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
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
}`};function rl(s){let{renderer:e,scene:t,camera:o}=s,i=s.tier??"high";if(i==="low")return{enabled:!1,render(){e.render(t,o)},setSize(){},dispose(){}};let a=i==="high",n=e.getSize(new He),r=e.getPixelRatio(),l=new Ut(n.x*r,n.y*r,{type:Vt,samples:a?4:0}),h=new ua(e,l);h.addPass(new pa(t,o));let c=null;a&&s.bloom!==!1&&(c=new Fo(new He(n.x/2,n.y/2),.2,.45,.9),h.addPass(c)),h.addPass(new da);let f=null;a&&s.grade!==!1&&(f=new Xt(qh),h.addPass(f));let u=null;s.fxaa!==!1&&(u=new ma,u.setSize(n.x*r,n.y*r),h.addPass(u));let d=new I,m=f?.uniforms;return{enabled:!0,composer:h,gradePass:f,bloom:c,fxaa:u,render(){m&&(d.copy(o.position).addScaledVector(mt,1e3).project(o),m.uSunUV.value.set(d.x*.5+.5,d.y*.5+.5),m.uSunVis.value=d.z<1?1:0,m.uAspect.value=o.aspect??1.78),h.render()},setSize(v,M){h.setSize(v,M);let p=e.getPixelRatio();u?.setSize(v*p,M*p)},dispose(){h.dispose(),l.dispose()}}}var ll=()=>/Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent||"")||navigator.maxTouchPoints>1&&/Mac/.test(navigator.userAgent||"");function cl(s){let e=new URLSearchParams(location.search).get("q");return e==="low"||e==="med"||e==="high"?e:(s&&typeof s=="object"&&(s=s.tier),s==="medium"?"med":s==="off"?"low":s==="low"||s==="med"||s==="high"?s:ll()?(navigator.hardwareConcurrency||4)>=8?"med":"low":"high")}function hl(s){let e=s.tier,t=!!s.renderer;rn(e);let o=s.renderer??new tn({canvas:s.canvas,antialias:!0,powerPreference:"high-performance",preserveDrawingBuffer:!!s.preserveDrawingBuffer});if(!t){let m={low:1.25,med:1.6,high:2}[e];o.setPixelRatio(Math.min(window.devicePixelRatio||1,m,ll()?1.5:1/0))}let i={outputColorSpace:Qt,toneMapping:ps,toneMappingExposure:1},a=null,n=null,r=null,l={},h=new He;function c(){t&&(l.outputColorSpace=o.outputColorSpace,l.toneMapping=o.toneMapping,l.toneMappingExposure=o.toneMappingExposure,l.shadow=o.shadowMap.enabled,l.shadowType=o.shadowMap.type,l.autoClear=o.autoClear,l.target=o.getRenderTarget(),o.setRenderTarget(null))}function f(){t&&(o.outputColorSpace=l.outputColorSpace,o.toneMapping=l.toneMapping,o.toneMappingExposure=l.toneMappingExposure,o.shadowMap.enabled=l.shadow,o.shadowMap.type=l.shadowType,o.autoClear=l.autoClear,o.setRenderTarget(l.target))}function u(){Object.assign(o,i),o.shadowMap.enabled=!0,o.shadowMap.type=ki,o.autoClear=!0}return t||u(),{renderer:o,tierName:e,shared:t,setupPost(m,v){a?.dispose?.(),a=null,n=m,r=v,e!=="low"&&(a=rl({renderer:o,scene:m,camera:v,tier:"high",bloom:e==="high",fxaa:e==="high"}))},resize(m,v){t||o.setSize(m,v,!1),o.getSize(h),a?.setSize(h.x,h.y)},aspect(){return o.getSize(h),h.y?h.x/h.y:16/9},render(m,v){c(),u();try{a&&m===n&&v===r?a.render():o.render(m,v)}finally{f()}},disposeScene(m){let v=Ds(m);return o.info.render.frame++,v},dispose(){a?.dispose?.(),a=null,t||(o.dispose(),o.forceContextLoss?.())}}}var ga=["left","right","up","down","jump","run"],fl={ArrowLeft:"left",KeyA:"left",ArrowRight:"right",KeyD:"right",ArrowUp:"up",KeyW:"up",ArrowDown:"down",KeyS:"down",Space:"jump",KeyZ:"jump",KeyK:"jump",KeyX:"run",KeyJ:"run",ShiftLeft:"run",ShiftRight:"run"},Kh=new Set(["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"]);function ul({isActive:s,onCommand:e}){let t=Object.fromEntries(ga.map(f=>[f,!1])),o=Object.fromEntries(ga.map(f=>[f,0])),i={key:{},pad:{},touch:{}},a=0;function n(f){let u=!!(i.key[f]||i.pad[f]||i.touch[f]);u&&!t[f]&&o[f]++,t[f]=u}let r=f=>!!f&&(f.isContentEditable||/^(INPUT|TEXTAREA|SELECT)$/.test(f.tagName));function l(f){if(f.defaultPrevented||f.ctrlKey||f.metaKey||f.altKey||r(f.target)||!s())return;if(f.code==="Escape"||f.code==="KeyP"){f.repeat||e("pause"),f.preventDefault();return}if(f.code==="KeyR"){f.repeat||e("restart"),f.preventDefault();return}let u=fl[f.code];u&&(Kh.has(f.code)&&f.preventDefault(),c.lastDevice="keyboard",!f.repeat&&(i.key[u]=!0,n(u)))}function h(f){let u=fl[f.code];!u||!i.key[u]||(i.key[u]=!1,n(u))}let c={lastDevice:matchMedia?.("(pointer: coarse)").matches?"touch":"keyboard",held:f=>!!t[f],pressed(f){return o[f]>0?(o[f]=0,!0):!1},axisX:()=>(t.right?1:0)-(t.left?1:0),rumble(){},setTouch(f,u){u&&!s()||(i.touch[f]=!!u,c.lastDevice="touch",n(f))},poll(){let f=navigator.getGamepads?.()??[],u=null;for(let m of f)if(m&&m.connected){u=m;break}let d=i.pad;for(let m in d)d[m]=!1;if(u&&s()){let m=u.buttons,v=g=>{let w=m[g];return!!w&&(w.pressed||w.value>.5)},M=u.axes[0]||0,p=u.axes[1]||0;d.jump=v(0)||v(3),d.run=v(2)||v(1)||v(7)||v(6)||v(5)||v(4),d.left=v(14)||M<-.35,d.right=v(15)||M>.35,d.up=v(12)||p<-.55,d.down=v(13)||p>.55;let b=v(9)?1:0;b&&!a&&e("pause"),a=b,m.some(g=>g?.pressed)&&(c.lastDevice="gamepad")}for(let m of ga)n(m)},release(){i.key={},i.touch={},i.pad={};for(let f of ga)t[f]=!1,o[f]=0},attach(){addEventListener("keydown",l),addEventListener("keyup",h)},detach(){removeEventListener("keydown",l),removeEventListener("keyup",h),c.release()}};return c}var ba={left:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15.5 4.5 7 12l8.5 7.5z" fill="currentColor"/></svg>',right:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8.5 4.5 17 12l-8.5 7.5z" fill="currentColor"/></svg>',jump:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3.5 4.5 12h4.6v8h5.8v-8h4.6z" fill="currentColor"/></svg>',run:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5.5 11.5 12 5 18.5M12 5.5l6.5 6.5-6.5 6.5" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>'};function pl(s,{input:e,t}){let o=document.createElement("div");o.className="mg-touch",o.hidden=!0,o.innerHTML=`
    <div class="mg-touch-pad mg-touch-left">
      <button type="button" tabindex="-1" class="mg-tb mg-tb-dir" data-act="left" aria-label="${t("left")}">${ba.left}</button>
      <button type="button" tabindex="-1" class="mg-tb mg-tb-dir" data-act="right" aria-label="${t("right")}">${ba.right}</button>
    </div>
    <div class="mg-touch-pad mg-touch-right">
      <button type="button" tabindex="-1" class="mg-tb mg-tb-run" data-toggle="run" aria-pressed="false" aria-label="${t("run")}">${ba.run}<span>${t("runShort")}</span></button>
      <button type="button" tabindex="-1" class="mg-tb mg-tb-jump" data-act="jump" aria-label="${t("jump")}">${ba.jump}</button>
    </div>`,s.appendChild(o);let i=new Map,a=!1,n=o.querySelector('[data-toggle="run"]');function r(d,m){let v=d.dataset.act;i.set(m,v),d.classList.add("is-down"),e.setTouch(v,!0),navigator.vibrate?.(8)}function l(d){let m=i.get(d);m&&(i.delete(d),[...i.values()].includes(m)||(e.setTouch(m,!1),o.querySelector(`[data-act="${m}"]`)?.classList.remove("is-down")))}function h(d){a=d,n.setAttribute("aria-pressed",String(d)),n.classList.toggle("is-on",d),e.setTouch("run",d)}let c=d=>{let m=d.target.closest(".mg-tb");if(m){if(d.preventDefault(),m.dataset.toggle){h(!a);return}m.setPointerCapture?.(d.pointerId),r(m,d.pointerId)}},f=d=>l(d.pointerId),u=d=>{let m=i.get(d.pointerId);if(m!=="left"&&m!=="right")return;let v=document.elementFromPoint(d.clientX,d.clientY)?.closest?.(".mg-tb-dir");v&&v.dataset.act!==m&&(l(d.pointerId),r(v,d.pointerId))};return o.addEventListener("pointerdown",c),o.addEventListener("pointerup",f),o.addEventListener("pointercancel",f),o.addEventListener("lostpointercapture",f),o.addEventListener("pointermove",u),o.addEventListener("contextmenu",d=>d.preventDefault()),{el:o,get visible(){return!o.hidden},show(d){o.hidden=!d,d||this.reset()},reset(){for(let d of[...i.keys()])l(d);for(let d of o.querySelectorAll(".is-down"))d.classList.remove("is-down");a&&h(!1)},dispose(){this.reset(),o.remove()}}}var Mi="https://mara.davidpalmero.dev/",yi={es:{region:"Nivel jugable de Mara Vey: El umbral",keys:"<kbd>\u2190</kbd><kbd>\u2192</kbd> mover \xB7 <kbd>May\xFAs</kbd> correr \xB7 <kbd>Espacio</kbd> saltar \xB7 <kbd>Esc</kbd> pausa \xB7 <kbd>R</kbd> reiniciar",touchHelp:"\u25C0 \u25B6 mover \xB7 \u2912 saltar \xB7 \xBB correr",pause:"Pausa",resume:"Seguir jugando",restart:"Reiniciar",skip:"Saltar el juego",full:"Juego completo",paused:"Pausa",pausedHint:"El juego est\xE1 en pausa. La p\xE1gina vuelve a desplazarse con normalidad.",coins:"monedas",won:"\xA1Lo lograste!",wonBody:"Mara llega al borde del umbral. Abajo la espera una liana.",again:"Jugar otra vez",playFull:"Jugar el juego completo",rope:"Mant\xE9n <kbd>\u2192</kbd> para balancearte \xB7 <kbd>Espacio</kbd> para soltarte",ropeTouch:"Mant\xE9n \u25B6 para balancearte \xB7 \u2912 para soltarte",left:"Izquierda",right:"Derecha",jump:"Saltar",run:"Correr",runShort:"Correr",sound:"Sonido",newTab:"(se abre en otra pesta\xF1a)"},en:{region:"Mara Vey playable level: The Threshold",keys:"<kbd>\u2190</kbd><kbd>\u2192</kbd> move \xB7 <kbd>Shift</kbd> run \xB7 <kbd>Space</kbd> jump \xB7 <kbd>Esc</kbd> pause \xB7 <kbd>R</kbd> restart",touchHelp:"\u25C0 \u25B6 move \xB7 \u2912 jump \xB7 \xBB run",pause:"Pause",resume:"Keep playing",restart:"Restart",skip:"Skip the game",full:"Full game",paused:"Paused",pausedHint:"The game is paused. The page scrolls normally again.",coins:"coins",won:"You made it!",wonBody:"Mara reaches the edge of the threshold. A liana waits below.",again:"Play again",playFull:"Play the full game",rope:"Hold <kbd>\u2192</kbd> to swing \xB7 <kbd>Space</kbd> to let go",ropeTouch:"Hold \u25B6 to swing \xB7 \u2912 to let go",left:"Left",right:"Right",jump:"Jump",run:"Run",runShort:"Run",sound:"Sound",newTab:"(opens in a new tab)"}},Ih=`
.mg-root{position:absolute;inset:0;pointer-events:none;font:500 14px/1.35 Manrope,system-ui,sans-serif;color:#fffbe9;z-index:2;
  -webkit-user-select:none;user-select:none;-webkit-tap-highlight-color:transparent}
.mg-root [hidden]{display:none!important}
.mg-root button,.mg-root a{pointer-events:auto;font:inherit;color:inherit}
.mg-root kbd{font:600 12px/1 Manrope,system-ui,sans-serif;display:inline-block;min-width:1.6em;padding:.25em .4em;margin:0 .12em;
  border-radius:5px;background:rgba(255,251,233,.16);border:1px solid rgba(255,251,233,.35);text-align:center}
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
.mg-hint{position:absolute;left:50%;top:58px;transform:translateX(-50%);padding:7px 13px;white-space:nowrap;font-size:13px}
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
@media (max-width:560px){.mg-bar .mg-label{display:none}.mg-btn{padding:8px 10px}.mg-help{font-size:12px;bottom:auto;top:56px}
  .mg-hint{top:96px}}
@media (pointer:coarse){.mg-help .mg-keys{display:none}}
@media (pointer:fine){.mg-help .mg-touchhelp{display:none}}
@media (prefers-reduced-motion:reduce){.mg-help{transition:none}}
`,va={pause:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" fill="currentColor"/></svg>',restart:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12a7 7 0 1 0 2.1-5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/><path d="M4.5 3.5v5h5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>',skip:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5l8 7-8 7zM14 5l8 7-8 7z" fill="currentColor"/></svg>',ext:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>'},Ei=!1;function Yh(){if(Ei||document.getElementById("mg-css")){Ei=!0;return}let s=document.createElement("style");s.id="mg-css",s.textContent=Ih,document.head.appendChild(s),Ei=!0}function dl(s,{lang:e="es",toolbar:t=!0,onAction:o}){Yh();let i=yi[e]??yi.es,a=p=>i[p]??yi.es[p]??p,n=document.createElement("div");n.className="mg-root",n.innerHTML=`
    <div class="mg-focus-ring"></div>
    <div class="mg-top">
      <div class="mg-chip mg-coins" aria-live="off"><i aria-hidden="true"></i><span class="mg-c">0</span><span class="mg-vh" style="position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)">${a("coins")}</span></div>
      <div class="mg-bar" ${t?"":"hidden"}>
        <button type="button" class="mg-chip mg-btn" data-a="pause">${va.pause}<span class="mg-label">${a("pause")}</span></button>
        <button type="button" class="mg-chip mg-btn" data-a="restart">${va.restart}<span class="mg-label">${a("restart")}</span></button>
        <button type="button" class="mg-chip mg-btn" data-a="skip">${va.skip}<span class="mg-label">${a("skip")}</span></button>
        <a class="mg-chip mg-btn" href="${Mi}" target="_blank" rel="noopener">${va.ext}<span class="mg-label">${a("full")}</span><span style="position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)">${a("newTab")}</span></a>
      </div>
    </div>
    <div class="mg-chip mg-hint" hidden></div>
    <div class="mg-chip mg-help" hidden><span class="mg-keys">${a("keys")}</span><span class="mg-touchhelp">${a("touchHelp")}</span></div>
    <div class="mg-panel mg-pause" role="dialog" aria-modal="false" aria-labelledby="mg-pause-h" hidden>
      <h3 id="mg-pause-h">${a("paused")}</h3>
      <p>${a("pausedHint")}</p>
      <p class="mg-keys-p" style="font-size:12.5px">${a("keys")}</p>
      <div class="mg-actions">
        <button type="button" class="mg-primary" data-a="resume">${a("resume")}</button>
        <button type="button" data-a="restart">${a("restart")}</button>
        <button type="button" data-a="skip">${a("skip")}</button>
      </div>
    </div>
    <div class="mg-panel mg-win" role="status" hidden>
      <h3>${a("won")}</h3>
      <p><span class="mg-wonbody">${a("wonBody")}</span> <span class="mg-wcoins"></span></p>
      <div class="mg-actions">
        <a class="mg-primary" href="${Mi}" target="_blank" rel="noopener">${a("playFull")} \u2197<span style="position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)">${a("newTab")}</span></a>
        <button type="button" data-a="restart">${a("again")}</button>
      </div>
    </div>`,s.appendChild(n);let r=p=>n.querySelector(p);n.addEventListener("click",p=>{let b=p.target.closest("[data-a]");b&&(p.preventDefault(),o(b.dataset.a))});let l=r(".mg-help"),h=r(".mg-hint"),c=r(".mg-pause"),f=r(".mg-win"),u=r(".mg-c"),d=0,m=-1,v="",M=()=>matchMedia("(pointer: coarse)").matches;return{root:n,t:a,showHelp(p){l.hidden=!p,l.classList.remove("is-faded"),d=p?9:0},setCoins(p,b){p!==m&&(m=p,u.textContent=`${p}/${b}`)},setHint(p){let b=p==="rope"?M()?"ropeTouch":"rope":"";b!==v&&(v=b,h.hidden=!b,b&&(h.innerHTML=a(b)))},showPause(p){c.hidden=!p,p&&c.querySelector('[data-a="resume"]').focus({preventScroll:!0})},showWin(p,{coins:b=0,total:g=0}={}){f.hidden=!p,p&&(r(".mg-wcoins").textContent=`${b}/${g} ${a("coins")}.`)},tick(p){d>0&&(d-=p,d<=0&&l.classList.add("is-faded"))},dispose(){n.remove()}}}function ml(){let s=null,e=!1,t=(o,i,a,n="triangle",r=.12,l=0)=>{if(e)try{s??=new AudioContext,s.state==="suspended"&&s.resume();let h=s.currentTime+l,c=s.createOscillator(),f=s.createGain();c.type=n,c.frequency.setValueAtTime(o,h),c.frequency.exponentialRampToValueAtTime(i,h+a),f.gain.setValueAtTime(1e-4,h),f.gain.exponentialRampToValueAtTime(r,h+.01),f.gain.exponentialRampToValueAtTime(1e-4,h+a),c.connect(f).connect(s.destination),c.start(h),c.stop(h+a+.02)}catch{}};return{get on(){return e},set on(o){e=!!o,!e&&s&&(s.close().catch(()=>{}),s=null)},jump:()=>t(330,620,.12,"square",.05),coin:()=>{t(988,988,.07,"square",.05),t(1319,1319,.16,"square",.05,.06)},land:()=>t(140,70,.08,"sine",.06),goal:()=>[523,659,784,1047].forEach((o,i)=>t(o,o,.22,"triangle",.08,i*.11)),rescue:()=>t(300,900,.5,"sine",.05)}}function gl(s,e){let t=s.events,o=s.fx,i=s.camera,a=c=>s.hero?.kick?.(c),n=()=>!!s.hero?.autoSquash,r=c=>i.shake(c),l={goalT:-1,goalX:0,goalTop:0,acc:{run:0,skid:0,conf:0}};t.on(me.JUMP,c=>{c.kind!=="liana"&&((!n()||c.kind==="wall")&&a(3.2),c.kind==="wall"?o?.wallKick(c.x,c.y,-(s.player?.facing||1)):o?.jumpDust(c.x,c.y,c.kind),e?.jump())}),t.on(me.LAND,c=>{let f=c.impact||0;n()||a(-2.5-f*5),f>.08?(o?.landDust(c.x,c.y,f),e?.land()):(o?.runPuff(c.x,c.y,1,.4),o?.runPuff(c.x,c.y,-1,.4)),f>.5&&r(.1+f*.25)}),t.on(me.SKID,c=>{for(let f=0;f<3;f++)o?.skidSmoke(c.x,c.y,-c.dir)}),t.on(me.STEP,c=>{(c.speed??$.walkMax)<=$.walkMax+.5&&Math.random()<.5&&o?.runPuff(c.x,c.y,Math.sign(s.player?.vx||1),.35)}),t.on(me.LIANA,c=>{switch(c.phase){case"grab":{let f=c.speed01??.5;o?.leaves(c.hx,c.hy+.3,2+Math.round(3*f),.5),o?.chips(c.hx,c.hy,3,10119740,1.5),a(-1.6);break}case"launch":o?.streaks(c.x,c.y+1,4,16774364,-(c.d||1),.5,8),c.perfect&&(o?.ring(c.x,c.y+1,.3,1.8,L.goldLight,.3,.6),o?.sparkle(c.x,c.y+1,6,L.goldLight,.9)),a(2.4),e?.jump();break;case"drop":o?.leaves(c.x,c.y+1.8,1,.3);break;default:break}}),t.on(me.COIN,c=>{o?.sparkle(c.x,c.y,6,L.goldLight,.8),o?.flash(c.x,c.y,.9,16771488,.12),e?.coin()}),t.on(me.CHECKPOINT,c=>{let f=c.y+2.45;for(let u=0;u<10;u++)o?.flame(c.x,f,.7);o?.ring(c.x,f,.3,3,L.flowerOrange,.4,.9),o?.sparkle(c.x,f,14,L.glyphGlow,.9),o?.flash(c.x,f,2.2,16760944,.2)}),t.on(me.GOAL,c=>{let f=(c.goalY??c.y)+9.1;o?.flash(c.x,f,4,16773296,.3),o?.ring(c.x,f,.6,6,L.gold,.6,.9),o?.sparkle(c.x,f,30,L.gold,1.3);let u=c.y+1.2;o?.flash(c.x,u,2.6,16773296,.2),o?.ring(c.x,u,.4,4.5,L.gold,.5,.9),o?.confetti(c.x,u,44,1.3),o?.leaves(c.x,u+1,12,3),o?.sparkle(c.x,u,14,L.goldLight,1),l.goalT=0,r(.3),e?.goal()}),t.on(me.LEVEL_CLEAR,()=>{let c=s.player;o?.sparkle(c.x,c.y+1.4,18,L.goldLight,1.1),o?.ring(c.x,c.y+1,.4,3.2,L.glyphGlow,.5,.8)}),t.on(me.RESCUE,c=>{c.phase==="start"?(o?.leaves(c.fromX,Math.max(c.fromY,io)+.5,10,1.5),o?.ring(c.fromX,Math.max(c.fromY,io)+.8,.4,2.6,L.glyphGlow,.4,.7),e?.rescue()):(o?.landDust(c.x,c.y,.35),o?.ring(c.x,c.y+.9,1.4,.2,L.glyphGlow,.35,.8),o?.sparkle(c.x,c.y+.9,10,L.glyphGlow,.6))}),t.on(me.RESPAWN,c=>{o?.ring(c.x,c.y+.9,2.6,.3,L.glyphGlow,.4,.9),o?.sparkle(c.x,c.y+.9,10,L.glyphGlow,.7)});let h=l.acc;o?.onStep?.push(c=>{let f=s.player;if(f){if(s.state==="play"&&!f.dead){let u=Math.abs(f.vx),d=Math.sign(f.vx)||f.facing||1;if(f.grounded&&u>$.walkMax+.5){h.run+=c;let m=Math.min(1,(u-$.walkMax)/($.runMax-$.walkMax));for(;h.run>.075;)h.run-=.075,o.runPuff(f.x,f.y,d,.5+m*.6)}else h.run=0;if(f.skid&&f.grounded)for(h.skid+=c;h.skid>.028;)h.skid-=.028,o.skidSmoke(f.x,f.y,d);else h.skid=0}if(l.goalT>=0&&l.goalT<2.6){l.goalT+=c,h.conf+=c;let u=[L.heroScarf,L.gold,L.jade,L.flowerOrange,L.flowerMagenta,16774360];for(;h.conf>.05;){h.conf-=.05;let d=o.emit(6,i.focus.x+(Math.random()-.5)*20,i.focus.y+6.5,.3+Math.random(),(Math.random()-.5)*2,-1-Math.random()*2,2.6,.22,.18,u[Math.random()*u.length|0]);d>=0&&(o.grav[d]=2.5,o.drag[d]=1.2,o.flut[d]=1.5+Math.random(),o.vr[d]=(Math.random()-.5)*12,o.aspect[d]=.6),Math.random()<.3&&o.leaves(i.focus.x+(Math.random()-.5)*20,i.focus.y+6,1,.5)}}}})}async function bl(s={},{driveUpdate:e=!0,onClaim:t}={}){let o=s.mara??await sn(s,{castShadow:!0}),i=o.object3d,a=1,n=!1,r=1;return{root:i,mara:o,get claimed(){return n},get autoSquash(){return!!o.rig?.autoSquash},setFacing(l){a=l},kick(l){n&&o.rig?.kick?.(l)},resetSecondary(){o.rig?.resetSecondary?.()},claim(l){i.parent!==l&&l.add(i),!n&&(n=!0,r=i.scale.x,i.scale.setScalar(1),i.rotation.set(0,0,0),o.stop?.(),t?.())},update(l,h){n&&(h.facing=a,h.onLiana=h.liana,o.setLocomotion(h),e&&o.update(l))},updateUniforms(l,h,c){n&&on(l,h,c)},release(){n&&(n=!1,o.setLocomotion(null),i.visible=!0,i.scale.setScalar(r))}}}var xa=class{constructor(e,t){this.w=e,this.h=t,this.g=Array.from({length:t},()=>Array(e).fill(".")),this.movers=[],this.props=[],this.lianas=[],this.slabs=[],this.reaches=[],this.moorings=[],this.boss=null,this.seals=[]}put(e,t,o){return e>=0&&e<this.w&&t>=0&&t<this.h&&(this.g[this.h-1-t][e]=o),this}get(e,t){return this.g[this.h-1-t]?.[e]}ground(e,t,o,i="#"){for(let a=e;a<=t;a++)for(let n=0;n<o;n++)this.put(a,n,i);return this}rect(e,t,o,i,a="#"){for(let n=e;n<=o;n++)for(let r=t;r<=i;r++)this.put(n,r,a);return this}clear(e,t,o,i){return this.rect(e,t,o,i,".")}plank(e,t,o){for(let i=e;i<=t;i++)this.put(i,o,"=");return this}coins(e,t,o){for(let i=e;i<=t;i++)this.put(i,o,"o");return this}column(e,t,o,i=1){for(let a=t;a<=o;a+=i)this.put(e,a,"o");return this}arc(e,t,o,i){let a=t-e;for(let n=0;n<=a;n++){let r=n/a;this.put(e+n,Math.round(o+Math.sin(r*Math.PI)*i),"o")}return this}stairs(e,t,o,i=1,a="%"){for(let n=0;n<o;n++)for(let r=0;r<=n;r++)this.put(e+n*i,t+r,a);return this}mover(e,t,o,{dx:i=0,dy:a=0,period:n=4,phase:r=0}={}){return this.put(e,t-1,"H"),this.movers.push({x:e,y:t,w:o,dx:i,dy:a,period:n,phase:r}),this}liana(e,t,o,{sway:i=3,swing:a=0,period:n=0,phase:r=0,fray:l=0,pumpMax:h=0,hint:c=""}={}){return this.put(e,t,"L"),this.lianas.push({x:e,y:t,len:o,sway:i,swing:a,period:n,phase:r,fray:l,...h?{pumpMax:h}:null,...c?{hint:c}:null}),this}slab(e,t,o=2,{delay:i=0,reset:a=0,link:n=0}={}){for(let l=0;l<o;l++)this.put(e+l,t,":");let r={x:e,y:t,w:o};return i&&(r.delay=i),a&&(r.reset=a),n&&(r.link=n),this.slabs.push(r),this}slabRun(e,t,o,i={}){for(let a=e;a<=t;a++)this.slab(a,o,1,i);return this}river(e,t,o,{u:i=2.5,kind:a="deep",bed:n=!0,ashore:r=null}={}){let l={x0:e,x1:t,deck:o,u:i,kind:a};return r&&(l.ashore=r),this.reaches.push(l),n&&this.rect(e,0,t,a==="shallow"?o-2:o-5),this}dock(e,t,o=4,{keep:i=!1}={}){this.put(e,t-1,"D");let a={x:e,deck:t,w:o};return i&&(a.keep=!0),this.moorings.push(a),this}bossRect(e,t,o,i){return this.rect(e,t,o,i,"&")}warden(e,t,o){return this.put(e,t,"W"),this.boss={x:e,y:t,...o},this}seal(e,t,{time:o=0,blocks:i=[]}={}){this.put(e,t,"@");let a={x:e,y:t,blocks:i.map(n=>({...n}))};o&&(a.time=o);for(let n of a.blocks)for(let r=Math.min(n.x0,n.x1);r<=Math.max(n.x0,n.x1);r++)for(let l=Math.min(n.y0,n.y1);l<=Math.max(n.y0,n.y1);l++)this.put(r,l,n.lit?".":"+");return this.seals.push(a),this}prop(e,t,o,i,a=1,n=0,r={}){return this.props.push({name:e,x:t,y:o,z:i,s:a,ry:n,...r}),this}toRows(){return this.g.map(e=>e.join(""))}};var Jh=75,$h=18,Ue=new xa(Jh,$h),fs=-3.2;Ue.ground(0,14,3);Ue.put(4,3,"S");Ue.put(7,3,">");Ue.coins(9,12,3);Ue.ground(15,22,4);Ue.arc(13,17,4,2);Ue.coins(19,21,4);Ue.arc(22,26,5,3);Ue.ground(26,35,4);Ue.put(29,4,"K");Ue.stairs(32,4,3);Ue.ground(35,47,7);Ue.coins(33,34,7);Ue.plank(39,44,10);Ue.coins(39,44,11);Ue.column(37,8,9);Ue.liana(50,16,6);Ue.arc(46,56,9,2);Ue.ground(55,70,7);Ue.coins(57,61,8);Ue.put(64,7,"G");Ue.liana(72,17,15,{sway:0});Ue.prop("env_ruin_arch",5,fs-.1,-11,1.45,.25).prop("rock_mossy_b",1,fs,-4.6,2,.3).prop("heliconia",13.2,3,-2,1.1,0).prop("ruin_pillar_b",25,fs,-5.2,1.15,.4).prop("monstera",30.6,4,-2,1.15,.5).prop("vine_hang",39.15,13.6,-.55,2.55,.8).prop("vine_hang",44.85,13.6,-.55,2.55,2.4).prop("rock_mossy_b",51,fs,-6,2.4,1.1).prop("fern",46.5,7,2.6,1.6,1.2).prop("heliconia",58.6,7,-2,1.2,1).prop("fern",67.5,7,2.6,1.5,.3).prop("temple_stepped",92,fs-1,-58,1.9,-.12);var Nt={id:"umbral",name:"El umbral",seed:1771,map:Ue.toRows(),lianas:Ue.lianas,props:Ue.props,waterfalls:[{x:40,z:-54,h:24,w:4}],clearStopX:70.25,anchors:{start:{x:4.5,y:3},goal:{x:64.5,y:7},edge:{x:70.25,y:7},liana:{x:72.5,y:17,tipY:2,id:1}}};var Lo=1/120,Xh=9,Qh=1.76;async function zm(s={},e={}){let{container:t,onEvent:o=()=>{},lang:i=document.documentElement.lang?.startsWith("en")?"en":"es"}=e;if(!t)throw new Error("mountGame: container is required");Cn(e.assetBase??"/assets/game/");let a=(W,X={})=>{try{o(W,X)}catch(he){console.error(he)}},n=e.focusTarget??t,r=s.renderer?e.surface??null:null,l=r?.getContext("2d",{alpha:!1})??null;getComputedStyle(t).position==="static"&&(t.style.position="relative"),t.classList.add("mg-host"),n.hasAttribute("tabindex")||(n.tabIndex=0);let h=null;s.renderer||(h=document.createElement("canvas"),h.className="mg-canvas",h.style.cssText="position:absolute;inset:0;width:100%;height:100%;display:block;touch-action:manipulation",h.setAttribute("aria-hidden","true"),t.prepend(h));let c=cl(s.quality),f=hl({renderer:s.renderer,canvas:h,tier:c,preserveDrawingBuffer:e.preserveDrawingBuffer}),u="loading",d=()=>t.contains(document.activeElement),m=ul({isActive:()=>u==="playing"&&d(),onCommand:W=>W==="pause"?se.pause():se.restart()}),v=new ha,M=ml(),p=new ra({renderer:f.renderer,R:f,input:m,fx:v,makeHero:()=>bl(s,{driveUpdate:e.driveMara!==!1,onClaim:e.onClaimMara})});try{await p.load(Nt)}catch(W){throw f.dispose(),h?.remove(),a("lost",{reason:"load",error:String(W?.message??W)}),W}gl(p,M),s.reducedMotion&&(p.camera.shake=()=>{}),p.hideHero=!0;let b=()=>p.hero.claim(p.scene);s.mara||b();let g=dl(t,{lang:i,toolbar:e.toolbar!==!1,onAction:W=>{W==="pause"?se.pause():W==="resume"?se.resume():W==="restart"?se.restart():W==="skip"&&se.skip()}}),w=e.panels!==!1,x=e.help!==!1;t.getAttribute("aria-label")||t.setAttribute("aria-label",g.t("region")),t.getAttribute("role")||t.setAttribute("role","region"),g.setCoins(0,p.coinCount);let C=pl(g.root,{input:m,t:g.t}),E=e.touch!==!1,H=E&&matchMedia("(pointer: coarse)").matches,F=0,P=0,z=!0;function U(){let W=t.getBoundingClientRect(),X=Math.max(1,Math.round(W.width)),he=Math.max(1,Math.round(W.height));s.renderer?(A(),p.resize(f.aspect(),1)):((X!==F||he!==P)&&(F=X,P=he,f.resize(X,he)),p.resize(X,he)),p.camera.setBands({top:.08,bottom:C.visible||e.touchBand?he>X?.17:.24:0}),z=!0}let N=new I,re=0,ne=0;function A(){if(!r)return!1;let W=Math.max(1,r.clientWidth||t.clientWidth),X=Math.max(1,r.clientHeight||t.clientHeight),he=Math.min(window.devicePixelRatio||1,e.maxDpr??{low:1,med:1.25,high:1.5}[c]),ge=Math.round(W*he),Me=Math.round(X*he);(r.width!==ge||r.height!==Me)&&(r.width=ge,r.height=Me);let ct=f.renderer;return ct.getSize(N),ct.getPixelRatio()!==1&&ct.setPixelRatio(1),(N.x!==ge||N.y!==Me)&&ct.setSize(ge,Me,!1),ge===re&&Me===ne?!1:(re=ge,ne=Me,f.resize(),p.resize(ge/Me,1),!0)}function B(W,X){s.renderer&&A(),p.render(W,X),l&&l.drawImage(f.renderer.domElement,0,0,r.width,r.height)}let G=new ResizeObserver(U);G.observe(t);let Q=0,oe=!1,pe=!1,ae=null,de=!1,be=0,S=null;function D(W){S?.(W,p),oe&&p.player.grounded&&(oe=!1,p.cutscene=!1),p.step(W)}function K(W){if(u==="disposed"||ae)return!1;W=Math.min(.1,Math.max(0,W)),de&&!p.hero.claimed&&(b(),p.hideHero=!1),m.poll();let X=u==="playing"||u==="won"||u==="skipped";if(X){Q+=W;let he=0;for(;Q>=Lo&&he<12;)if(D(Lo),Q-=Lo,he++,u==="paused"){Q=0;break}he>=12&&(Q=0);let ge=p.player;g.setCoins(p.stats.coinsLevel,p.coinCount),g.setHint(u==="playing"&&ge.liana?"rope":""),g.tick(W)}return(X||z)&&(B(X?Q/Lo:1,X?W:0),z=!1),u==="playing"?be=0:X&&(be+=W),u==="playing"||X&&be<6}let J=0,fe=-1,le=e.loop?e.loop==="own":!s.director;function k(W){J=requestAnimationFrame(k);let X=W/1e3;fe<0&&(fe=X);let he=X-fe;fe=X,K(he)}le&&(J=requestAnimationFrame(k)),p.events.on(me.LEVEL_CLEAR,W=>{u==="playing"&&(u="won",pe=!0,m.release(),C.show(!1),g.showHelp(!1),g.setHint(""),w&&g.showWin(!0,{coins:W.coins,total:W.coinsTotal}),a("won",{...W,anchors:ee()}))}),p.events.on(me.RESCUE,W=>{W.phase==="start"&&a("fell",{x:W.fromX,y:W.fromY})});let y=()=>{u==="playing"&&se.pause({reason:"blur"})},T=()=>{document.hidden&&y()},_=W=>{if(u!=="playing")return;let X=W.relatedTarget;X&&!t.contains(X)&&se.pause({reason:"focus"})},R=W=>{W.pointerType==="touch"&&E&&!H&&(H=!0,u==="playing"&&(C.show(!0),U())),u==="playing"&&!d()&&n.focus({preventScroll:!0})},j=W=>{u!=="paused"||!d()||(W.code==="Escape"||W.code==="KeyP")&&(W.preventDefault(),se.resume())};addEventListener("blur",y),document.addEventListener("visibilitychange",T),t.addEventListener("focusout",_),t.addEventListener("pointerdown",R),e.keyboard!==!1&&(addEventListener("keydown",j),m.attach());let Y=W=>{W.preventDefault?.(),u!=="disposed"&&(se.pause({reason:"context"}),a("lost",{reason:"contextlost"}))};f.renderer.domElement.addEventListener("webglcontextlost",Y);function ee(){return{...Nt.anchors,player:{x:p.player.x,y:p.player.y}}}function ie(){u="playing",de=!0,b(),p.hideHero=!1,C.show(H),U(),g.showPause(!1),g.showWin(!1),e.focusOnPlay!==!1&&n.focus({preventScroll:!0})}let te=new I;function ce(W,X){let he=p.camera.cam;he.updateMatrixWorld(),te.set(W,X,0).project(he);let ge=(te.x+1)/2,Me=(1-te.y)/2;return te.set(W,X+Qh,0).project(he),{x:ge,y:Me,height:Me-(1-te.y)/2}}function ue(W){let X=Nt.anchors.start,he=W*W;p.camera.snap({...p.player,x:X.x,y:X.y+1.65*(1-he),vx:0,vy:0,facing:1,grounded:!0,liana:null},p.level);let ge=Math.min(6.5,p.camera.halfW*.67)*(1-we.smoothstep(W,.24,1));for(let Me of[p.camera.pose0,p.camera.pose1])Me.p.x-=ge,Me.l.x-=ge;p.camera.interpolate(1)}let se={get status(){return u},get canvas(){return r??h},get started(){return de},get playing(){return u==="playing"},get finished(){return u==="won"},get scene(){return p.scene},get camera(){return p.camera.cam},get anchors(){return ee()},get stats(){return{...p.stats,coinsTotal:p.coinCount}},update(W){return K(W)},render(){U(),z=!0,K(0)},resize:U,focus(){n.focus({preventScroll:!0})},key(W,X){X&&u!=="playing"||(m.setTouch(W,X),m.lastDevice="keyboard")},project(W,X,he=0){let ge=te.set(W,X,he).project(p.camera.cam),Me=t.getBoundingClientRect();return{x:(ge.x+1)/2*Me.width,y:(1-ge.y)/2*Me.height}},setSound(W){M.on=W},get mara(){return p.hero.mara},drop(W,{hidden:X=!1}={}){if(de||u==="disposed")return;let he=p.player,ge=Nt.anchors.start,Me=W*W;he.x=he.px=ge.x-.35*(1-W),he.y=he.py=ge.y+5.25*(1-Me),he.vx=0,he.vy=W>=1?0:-5-11*W,he.grounded=W>=1,he.facing=1,p.hideHero=X,X||b(),s.renderer&&A(),ue(W),p.pose(1,1/60),ue(W),f.render(p.scene,p.camera.cam),l&&l.drawImage(f.renderer.domElement,0,0,r.width,r.height),z=!1},landingFrame(){return s.renderer&&A(),ue(1),ce(Nt.anchors.start.x,Nt.anchors.start.y)},departureFrame(){let W=p.player;return{...ce(W.x,W.y),facing:W.facing}},take(){if(ae)return ae;let W=se.departureFrame();if(!Number.isFinite(W.x)||W.x<0||W.x>1||W.y<0||W.y>1)return null;let X=u==="playing";X&&se.pause({reason:"story"});let he=p.player;p.hideHero=!0,B(1,0),p.hero.release();let ge={pose:W,world:{x:he.x,y:he.y,z:0},rope:se.ropeCurve(),restore(Me){ae===ge&&(ae=null,p.hideHero=!1,z=!0,Me&&(b(),X?se.resume():K(0)))}};return ae=ge,ge},releaseHero(){p.hero.release(),z=!0},ropeCurve(){let W=Nt.anchors.liana;return new qi(new I(W.x,W.y,0),new I(W.x,W.tipY,0))},start({fromDrop:W=!0}={}){if(u==="disposed"||u==="playing"||ae)return;if(u==="paused"){se.resume();return}u!=="ready"&&p.resetLevel();let X=p.player,he=Nt.anchors.start;X.x=X.px=he.x,X.vx=0,X.facing=1,W?(X.y=X.py=he.y+Xh,X.vy=-2,X.grounded=!1,p.cutscene=!0,oe=!0):(X.y=X.py=he.y,X.vy=0,X.grounded=!0,p.camera.snap(X,p.level)),Q=0,ie(),x&&g.showHelp(!0),a("started",{fromDrop:W})},pause({reason:W="user"}={}){u==="playing"&&(u="paused",m.release(),C.show(!1),g.setHint(""),w&&g.showPause(!0),z=!0,a("paused",{reason:W}))},resume(){u!=="paused"||ae||(ie(),a("resumed"))},restart(){u==="disposed"||u==="loading"||(ae&&ae.restore(!1),m.release(),p.resetLevel(),oe=!1,p.cutscene=!1,pe=!1,Q=0,ie(),x&&g.showHelp(!0),a("restarted"))},skip(){u==="disposed"||u==="loading"||(ae&&ae.restore(!1),m.release(),C.show(!1),g.showPause(!1),g.showHelp(!1),g.setHint(""),de=!0,oe=!1,p.cutscene=!1,b(),p.hideHero=!1,p.finishAtEdge(),u="skipped",g.showWin(!1),z=!0,a("skipped",{anchors:ee()}))},dispose(){u!=="disposed"&&(u="disposed",cancelAnimationFrame(J),G.disconnect(),m.detach(),removeEventListener("blur",y),document.removeEventListener("visibilitychange",T),t.removeEventListener("focusout",_),t.removeEventListener("pointerdown",R),removeEventListener("keydown",j),f.renderer.domElement.removeEventListener("webglcontextlost",Y),C.dispose(),g.dispose(),M.on=!1,p.dispose(),f.dispose(),h?.remove(),t.classList.remove("mg-host"))},get _debug(){return{game:p,input:m,R:f,tier:c,wonSent:pe,onStep(W){S=W},place(W,X){let he=p.player;he.x=he.px=W,he.y=he.py=X,he.vx=he.vy=0,p.camera.snap(he,p.level);for(let ge=0;ge<30;ge++)p.step(Lo);B(1,Lo)},flush(){let W=f.renderer.getContext();W.readPixels(0,0,1,1,W.RGBA,W.UNSIGNED_BYTE,new Uint8Array(4))},freeze(W){le&&(cancelAnimationFrame(J),W||(fe=-1,J=requestAnimationFrame(k)))}}}};return U(),u="ready",z=!0,le||K(0),a("ready",{anchors:ee(),tier:c,sharedRenderer:!!s.renderer}),se}export{Mi as FULL_GAME_URL,zm as mountGame};
