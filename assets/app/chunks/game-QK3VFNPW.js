import{c as ln}from"./chunk-DUWTR5VK.js";import"./chunk-OJMI4QSP.js";import{b as an,h as Ss,o as nn}from"./chunk-ZJYVZADE.js";import{a as rn}from"./chunk-6I6YQMCX.js";import{a as Le,c as Ts}from"./chunk-WIXXVZQO.js";import{$ as Li,$b as Oi,$d as pt,$e as Xi,Ad as V,B as Hi,Cd as gs,Ce as Ae,Dd as Vi,Ee as ys,F as zi,Fd as ji,Fe as Ge,Gc as Ft,Ge as No,Ha as Vt,Hd as Me,Ne as bo,Pa as Ni,Qd as _e,Rd as Bo,Re as Ki,Sd as Ie,Wb as ms,Xe as Bt,Xf as Zi,Ye as $i,Ze as ws,Zf as Es,_e as qi,aa as Pi,ac as Qt,ae as we,ag as Qi,ba as Gi,bf as Xe,ca as Di,da as Fi,dc as Ui,dd as Ee,de as Yi,df as Yt,dg as en,ea as Bi,ed as Pe,ef as be,eg as Ms,eh as Ct,fa as ds,fd as tt,fe as vs,fh as Kt,gd as j,ge as st,gf as zt,i as Ri,id as Ii,if as Oo,kh as sn,l as yo,lf as vt,lg as tn,m as wo,mf as He,n as Ze,nd as Rt,nf as Ji,o as Ci,pd as jt,pe as xs,q as bt,rf as Eo,t as _i,ud as $e,uf as bs,ug as on,v as Ai,va as Fo,vd as gt,xe as Wo,ya as Wi,yd as Fe}from"./chunk-SFDVSQPB.js";import{a as T0}from"./chunk-VC46IEJQ.js";var ks=class{constructor(){this.map=new Map}on(e,t){return this.map.has(e)||this.map.set(e,new Set),this.map.get(e).add(t),()=>this.map.get(e)?.delete(t)}emit(e,t){let o=this.map.get(e);if(o)for(let a of[...o])a(t);let i=this.map.get("*");if(i)for(let a of[...i])a({name:e,payload:t})}clear(){this.map.clear()}},ve={JUMP:"jump",LAND:"land",SKID:"skid",STEP:"step",WALL_SLIDE:"wallSlide",GROUND_POUND:"groundPound",GLIDE:"glide",LIANA:"liana",SLAB:"slab",RAFT:"raft",SEAL:"seal",BOSS:"boss",COIN:"coin",GEM:"gem",BLOCK_HIT:"blockHit",BLOCK_BREAK:"blockBreak",STOMP:"stomp",ENEMY_DEFEAT:"enemyDefeat",POWERUP_SPAWN:"powerupSpawn",POWERUP:"powerup",HURT:"hurt",DIE:"die",DOOM:"doom",RESPAWN:"respawn",CHECKPOINT:"checkpoint",ENEMY_ALERT:"enemyAlert",ENEMY_ACT:"enemyAct",RESCUE:"rescue",HEARTS:"hearts",HELP_OFFER:"helpOffer",DIFFICULTY:"difficulty",SPRING:"spring",GOAL:"goal",LEVEL_START:"levelStart",LEVEL_CLEAR:"levelClear",SCORE:"score",LIFE:"life",TIME_WARN:"timeWarn",PAUSE:"pause",UI_MOVE:"uiMove",UI_CONFIRM:"uiConfirm",UI_BACK:"uiBack",SHAKE:"shake",HITSTOP:"hitstop",SOUND_CUE:"soundCue"};var De={EMPTY:0,SOLID:1,ONEWAY:2,BLOCK:3,SPIKE:4,STONE:5,CRUMBLE:6,BOSS:7};var wa=class{constructor(e,t){this.w=e,this.h=t,this.t=new Uint8Array(e*t)}inBounds(e,t){return e>=0&&t>=0&&e<this.w&&t<this.h}get(e,t){return e<0||e>=this.w?De.SOLID:t<0||t>=this.h?De.EMPTY:this.t[t*this.w+e]}set(e,t,o){if(this.inBounds(e,t)){let i=t*this.w+e;this.t[i]!==o&&(this.t[i]=o,this.rev=(this.rev||0)+1)}}isSolid(e,t){let o=this.get(e,t);return o===De.SOLID||o===De.BLOCK||o===De.STONE||o===De.CRUMBLE||o===De.BOSS}isCrumble(e,t){return this.get(e,t)===De.CRUMBLE}isOneWay(e,t){return this.get(e,t)===De.ONEWAY}isHazard(e,t){return this.get(e,t)===De.SPIKE}};function cn(s){let e=s.map,t=e.length,o=Math.max(...e.map(c=>c.length)),i=new wa(o,t),a=[],n={x:2.5,y:2};for(let c=0;c<t;c++){let r=e[c],u=t-1-c;for(let f=0;f<o;f++){let p=r[f]??".";switch(p){case"#":i.set(f,u,De.SOLID);break;case"%":i.set(f,u,De.STONE);break;case"=":i.set(f,u,De.ONEWAY);break;case"x":i.set(f,u,De.SPIKE);break;case"&":i.set(f,u,De.BOSS);break;case":":i.set(f,u,De.CRUMBLE),a.push({ch:p,x:f+.5,y:u,tx:f,ty:u});break;case"B":case"P":case"M":i.set(f,u,De.BLOCK),a.push({ch:p,x:f+.5,y:u,tx:f,ty:u});break;case"S":n={x:f+.5,y:u};break;case".":case" ":break;default:a.push({ch:p,x:f+.5,y:u,tx:f,ty:u})}}}let l=[];a.forEach((c,r)=>{c.ch==="J"&&l.push(r)});let h=l.map(c=>a[c]).sort((c,r)=>c.tx-r.tx||r.ty-c.ty);return l.forEach((c,r)=>{a[c]=h[r]}),{map:i,spawns:a,start:n,width:o,height:t,def:s}}function Wt(s,e=De.SOLID){let t=new Uint8Array(s.w*s.h),o=[],i=(a,n)=>s.inBounds(a,n)&&s.t[n*s.w+a]===e&&!t[n*s.w+a];for(let a=s.h-1;a>=0;a--)for(let n=0;n<s.w;n++){if(!i(n,a))continue;let l=1;for(;i(n+l,a);)l++;let h=1;e:for(;a-h>=0;){for(let r=0;r<l;r++)if(!i(n+r,a-h))break e;h++}for(let r=0;r<h;r++)for(let u=0;u<l;u++)t[(a-r)*s.w+n+u]=1;let c=[...Array(l)].some((r,u)=>!s.isSolid(n+u,a+1));o.push({x0:n,x1:n+l,yBottom:a-h+1,yTop:a+1,topExposed:c})}return o}var D={skyZenith:2787048,skyMid:6272238,skyHorizon:14086866,sunCore:16774095,sunGlow:16761950,cloudLit:16775920,cloudShade:11123929,cloudRim:16769184,sunLight:16769192,hemiSky:10476747,hemiGround:7311162,rimWarm:16764806,fog:8373926,godRay:16773304,grassTop:5226038,grassMid:2595400,grassDeep:1011262,grassTip:11067966,leafDark:741940,leafTeal:1348222,mossJade:4177791,mossLime:10147386,stoneLight:14733222,stoneMid:12099449,stoneDark:7692620,stoneTeal:8825756,stoneShadow:3879232,stoneCream:14733222,stonePeach:13216640,stoneCoral:11045736,stoneTerracotta:9073240,glyphGlow:4063176,earth:5913126,rootBrown:7029288,waterShallow:4253380,waterMid:1225644,waterDeep:681600,waterFoam:16777215,caustic:14876656,woodLight:12089925,woodDark:6175266,rope:14267002,flowerMagenta:16723855,flowerRed:16726570,flowerOrange:16747034,flowerYellow:16765503,flowerWhite:16774374,flowerViolet:9067519,gold:16761370,goldLight:16773242,goldDark:12085760,jade:3137696,gem:3531775,heroSkin:13931624,heroHair:5185302,heroJacket:15124106,heroShirt:3108710,heroPants:2503262,heroScarf:14950190,heroScarfDark:10687007,heroLeather:8013092,heroBoots:4663835,heroAccent:16751146,heroLens:8380671,uiInk:1254428,uiCream:16774364,uiGold:16761370,uiRed:14950190,uiJade:3135136};var $t=null;function Uo(){if($t)return $t;let s=256,e=new Uint8Array(s*4);for(let t=0;t<s;t++){let o=t/(s-1),i=(l,h,c)=>{let r=Math.min(1,Math.max(0,(c-l)/(h-l)));return r*r*(3-2*r)},a=.52+.3*i(.4,.52,o)+.18*i(.62,.8,o),n=Math.round(a*255);e[t*4]=n,e[t*4+1]=n,e[t*4+2]=n,e[t*4+3]=255}return $t=new Yi(e,s,1,Ni),$t.magFilter=Fo,$t.minFilter=Fo,$t.generateMipmaps=!1,$t.needsUpdate=!0,$t}var je={low:!1};function un(s){je.low=s==="low"}var ze={uSunDirView:{value:new j(.5,.6,.4)},uTime:{value:0},uGloss:{value:1}},hn=new j;function fn(s,e,t){hn.copy(e).transformDirection(s.matrixWorldInverse),ze.uSunDirView.value.copy(hn),ze.uTime.value=t}function Be(s={}){let e=new Eo({color:s.color??16777215,vertexColors:!!s.vertexColors,gradientMap:Uo(),map:s.map??null,emissive:s.emissive??0,emissiveIntensity:s.emissiveIntensity??1,transparent:!!s.transparent,opacity:s.opacity??1,side:s.side??yo}),t=s.rim??.55,o=new V(s.rimColor??D.rimWarm),i=s.rimPower??3,a=s.sheen??.18,n=s.spec??0,[l,h,c]=s.softSpec?[10,.25,.95]:[60,.5,.62],r=()=>je.low&&t<.8,u={uRim:{value:t},uRimColor:{value:o},uRimPower:{value:i},uSheen:{value:a},uSheenColor:{value:new V(D.hemiSky)},uSpec:{value:n},uSpecShape:{value:new j(l,h,c)}};return e.onBeforeCompile=f=>{r()||(f.uniforms.uSunDirView=ze.uSunDirView,Object.assign(f.uniforms,u),f.uniforms.uGloss=ze.uGloss,f.fragmentShader=f.fragmentShader.replace("#include <common>",`#include <common>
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
#include <opaque_fragment>`))},e.customProgramCacheKey=()=>r()?"toon-v2-lite":"toon-v2",e.userData.toonLite=r,e.userData.toonU=u,e}function S0(s=2758224,e=.03){return new He({uniforms:{uColor:{value:new V(s)},uThickness:{value:e}},vertexShader:`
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
      }`,side:wo,polygonOffset:!0,polygonOffsetFactor:2,polygonOffsetUnits:4})}function _t(s,e=2758224,t=.03){let o=S0(e,t),i=[];s.traverse(a=>{a.isMesh&&!a.userData.noOutline&&!a.userData.isOutline&&i.push(a)});for(let a of i){let n=new we(a.geometry,o);n.userData.isOutline=!0,n.castShadow=!1,n.receiveShadow=!1,a.add(n)}return o}var ot=s=>new V(s);function Ye(s,e){let t=Math.sin(s*127.1+e*311.7)*43758.5453;return t-Math.floor(t)}function Ve(s,e){let t=Math.floor(s),o=Math.floor(e),i=s-t,a=e-o,n=i*i*(3-2*i),l=a*a*(3-2*a),h=Ye(t,o),c=Ye(t+1,o),r=Ye(t,o+1),u=Ye(t+1,o+1);return h+(c-h)*n+(r-h)*l+(h-c-r+u)*n*l}var Mo,Rs,pn=`
varying vec3 vWPos; varying vec3 vWNrm; varying float vTopDist; varying float vMossK;`,k0=`
float h21(vec2 p){ p = fract(p*vec2(123.34, 456.21)); p += dot(p, p+45.32); return fract(p.x*p.y); }
float vn(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.0-2.0*f);
  return mix(mix(h21(i),h21(i+vec2(1,0)),f.x), mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x), f.y); }`;function dn(s,e,t,o,i=""){let a=s.onBeforeCompile;return s.onBeforeCompile=n=>{a(n),Object.assign(n.uniforms,s.userData.extraUniforms||{}),n.vertexShader=n.vertexShader.replace("#include <common>","#include <common>"+pn+`
attribute float topDist;`+(s.userData.mossK?`
attribute float mossK;`:"")).replace("#include <begin_vertex>",`#include <begin_vertex>
  vWPos = (modelMatrix * vec4(transformed, 1.0)).xyz; vWNrm = normalize(mat3(modelMatrix) * objectNormal); vTopDist = topDist;
  vMossK = ${s.userData.mossK?"mossK":"1.0"};`),n.fragmentShader=n.fragmentShader.replace("#include <common>","#include <common>"+pn+k0+t).replace("#include <color_fragment>",`#include <color_fragment>
`+o).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
`+(je.low?"":i))},s.customProgramCacheKey=()=>je.low?e+"-lite":e,s}var R0=`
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
}`;function As(){return Mo||(Mo=Be({vertexColors:!0,rim:.4,sheen:.12}),Mo.userData.mossK=!0,Mo.userData.extraUniforms={uStoneA:{value:ot(D.stoneLight)},uStoneB:{value:ot(D.stoneMid)},uStoneC:{value:ot(D.stoneTeal)},uStoneDark:{value:ot(D.stoneShadow)},uMoss:{value:ot(D.mossJade)},uMossLime:{value:ot(D.grassMid)},uGlyph:{value:ot(D.glyphGlow)},uEarth:{value:ot(D.earth)}},dn(Mo,"rock-masonry-v3",R0,`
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
}`),Rs=Be({vertexColors:!0,rim:.6,sheen:.1,spec:.04}),Rs.userData.extraUniforms={uLime:{value:ot(D.grassTip)},uDeep:{value:ot(D.grassDeep)},uJade:{value:ot(D.mossJade)}},dn(Rs,"grass-top-v3","uniform vec3 uLime; uniform vec3 uDeep; uniform vec3 uJade;",`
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
}`)),{rock:Mo,grass:Rs}}var yt=1.72,at=Math.fround,ba=s=>at(s-Math.floor(s));function ut(s,e){let t=ba(at(s*at(.1031))),o=ba(at(e*at(.1031))),i=t,a=at(at(t*at(o+at(33.33)))+at(o*at(i+at(33.33)))+at(i*at(t+at(33.33))));return t=at(t+a),o=at(o+a),i=at(i+a),ba(at(at(t+o)*i))}function To(s,e){let t=yt,o=2.05,i=Math.floor(e/t),a=i*t,n=ut(i,3.7)*9,l=s+n,h=Math.floor(l/o),c=h*o+(ut(h,i)-.5)*o*.5,r=(h+1)*o+(ut(h+1,i)-.5)*o*.5,u=h;l<c?(r=c,u=h-1,c=u*o+(ut(u,i)-.5)*o*.5):l>r&&(c=r,u=h+1,r=(u+1)*o+(ut(u+1,i)-.5)*o*.5);let f=c,p=r,d=a,y=a+t,E=0,g=null;if(ut(u*1.7+.3,i*2.3+5.1)<.16&&p-f<2.4)E=1;else{g=a+t*(.4+ut(i,8.1)*.2)+(ut(u,i+.5)-.5)*.12;let b=e>=g?1:0;if(b?d=g:y=g,ut(u*3.1+b,i*1.3+2)<.38&&p-f>1.5){let x=f+(p-f)*(.35+ut(u+b*7,i+4)*.3);l<x?p=x:f=x}}let v=Math.floor((f+p)*3),m=Math.floor((d+y)*3);return{x0:f-n,x1:p-n,y0:d,y1:y,kind:E,split:g,bh:ut(v+.37,m+.37),bh2:ut(v+5.9,m+5.9)}}var mn=s=>s.bh>.57&&s.bh<.85,Sa=(s,e,t)=>-e*t+s*.37+11;function C0(s,e,t){let o=[],i=[],a=(p,d,y,E)=>{let g=o.length/3;for(let m=0;m<d.length;m++)for(let b=0;b<p.length;b++)o.push(...y(p[b],d[m]));let v=p.length;for(let m=0;m+1<d.length;m++)for(let b=0;b+1<v;b++){let x=g+m*v+b,H=x+1,M=x+v,A=M+1;E?i.push(x,M,H,H,M,A):i.push(x,H,M,H,A,M)}},n=s[0],l=s[s.length-1],h=e[0],c=e[e.length-1],r=t[0],u=t[t.length-1];a(s,e,(p,d)=>[p,d,u],!1),a([n,l],[h,c],(p,d)=>[p,d,r],!0),a(t,e,(p,d)=>[l,d,p],!0),a(t,e,(p,d)=>[n,d,p],!1),a(s,t,(p,d)=>[p,c,d],!0),a([n,l],[r,u],(p,d)=>[p,h,d],!1);let f=new Ie;return f.setAttribute("position",new _e(o,3)),f.setIndex(i),f}function Ea(s,e,t,o){let i=[s],a=s+t,n=e-t;if(n-a>.02){i.push(a);let l=Math.max(1,Math.round((n-a)/o));for(let h=1;h<l;h++)i.push(a+(n-a)*h/l);i.push(n)}return i.push(e),i}function ka(s){let e=s.cap!==!1,t=e?s.yTop-.12:s.yTop,o=s.seed??0,i=[s.yBottom],a=e?.6:.3,n=.8,l=s.x1-s.x0<=4.5&&s.yTop-s.yBottom>=5;if(l){let r=[];for(let p=Math.ceil(s.yBottom/yt+1e-6)-1;p*yt<t;p++){let d=p*yt;d>s.yBottom&&r.push(d);let y=!0,E=0,g=0,v=m=>{let b=To(m,d+.86);b.kind?y=!1:(E+=b.split,g++)};for(let m=s.x0+.05;m<s.x1;m+=.2)v(m);for(let m=s.z0+.05;m<s.z1;m+=.25)v(Sa(s.x0,m,-1)),v(Sa(s.x1,m,1));if(y&&g){let m=E/g;m>s.yBottom&&r.push(m)}}r.sort((p,d)=>p-d);let u=s.yBottom,f=0;for(;;){let p=u+(u===s.yBottom?Math.max(n,1.2):1.2),d=r.filter(E=>E>=p&&E<=u+3.5&&t-E>=a),y=d.length?d[Math.floor(Ye(o*1.31+f++*.77,s.x0*.19+3.3)*d.length)]:r.find(E=>E>=p&&t-E>=a);if(y===void 0)break;i.push(y),u=y}}else for(let r=Math.ceil(s.yBottom/yt+1e-6);r*yt<t-1e-6;r++){let u=r*yt;u-i[i.length-1]<(i.length===1?n:.3)||t-u<a||i.push(u)}i.push(t);let h=s.x1-s.x0<2.5,c=[];for(let r=0;r+1<i.length;r++){let u=i[r],f=i[r+1],p=r+2===i.length,d=Math.round(u/yt*8),y=Ye(d*1.37+o*.71,s.x0*.13+2.1),E=Ye(d*2.11+o,s.x1*.17+5.3),g=Ye(d*.73+o*1.9,s.x0*.29+8.7),v=Ye(d*3.3+o*.3,11.1),m=l?.5:1;c.push({y0:u,y1:f,top:p,dz:p&&e?v*.03:(v-.5)*.04,dxL:(h?.35:m)*(y*.13-.02),dxR:(h?.35:m)*(E*.13-.02),c:Math.min((.07+g*.08)*(l?.6:1),(f-u)*.3)})}if(e&&c.length>1){let r=c[c.length-1],u=c[c.length-2];u.dxL=Math.min(u.dxL,r.dxL),u.dxR=Math.min(u.dxR,r.dxR)}return{yTop:t,courses:c,capped:e,seed:o,column:l}}function Ma(s,e,t){let o=t*(.5+.8*Ve(s*3.3+e*1.9,2.7)),i=.34,a=Math.floor(s/i);if(Ye(a*1.93+e*.37,5.1)<.34){let l=(s/i-a-.2-.25*Ye(a,e+2.2))/(.3+.3*Ye(a+.5,e));l>0&&l<1&&(o=Math.max(o,(.1+.14*Ye(a+.7,e+1.1))*Math.pow(Math.sin(Math.PI*l),.35)))}return o}var _0=.12;function A0(s,e,t){let o=[];for(let i=s,a=0;i<e&&a<600;a++){let n=To(i,t),l=Math.max(n.x1,i+.02);o.push({u0:i,u1:l,b:n}),i=l+1e-4}return o}function H0(s,e,t){let i=[];for(let a=Math.floor((s-1)/2.9);a<=Math.floor((e+1)/2.9);a++){let n=ut(a,51.3);if(n>=.62)continue;let l=1.2+3.4*ut(a,2.2);if(t>l+.1)continue;let c=(a+.3+.4*ut(a,9.9))*2.9+.22*Math.sin(t*1.4+n*20)+.1*Math.sin(t*3.3+n*7)+(n-.3)*.25*t;i.push(c);let r=.4+l*.3;t>r&&t<l*.75+.1&&i.push(c+(ut(a,6.6)>.5?1:-1)*(t-r)*.4)}return i}function z0(s,e,t){let{courses:o,seed:i}=e,a=[],n=t>.9;for(let h=0;h+1<o.length;h++){let c=o[h].y1,r=c-Math.min(_0,(c-o[h].y0)*.5),u=s.yTop-.12-c,f=n?H0(s.x0,s.x1,Math.max(0,u)):[],p=e.column?.5:1,d=u<4&&t>.9||s.ends&&s.cap===!1&&u<2.2,y=(v,m)=>{let b=0,x=()=>Ye(i*3.71+h*17.3+m+b++*.618,c*1.37+s.x0*.11+5.5),H=x()<.5,M=0,A=0,F=()=>{M=0,A=(x()<.7?1:-1)*(.035+.055*x())*p};F();for(let z of v)(M>=4||M>0&&x()<.45)&&(H=!H,F()),M++,z.flush=H||m===0&&f.some(L=>L>z.u0-.2&&L<z.u1+.2),z.step=z.flush?0:A,z.r=z.flush?.1:.5+.55*x(),d&&(z.flush=!0,z.step=0,z.r=.1);if(!d&&v.length>=3&&v.every(z=>z.flush===v[0].flush)){let z=v[Math.floor(v.length/2)];z.flush=!z.flush,z.step=z.flush?0:A||.05*p,z.r=z.flush?.1:.8}return v},E=y(A0(s.x0-.4,s.x1+.4,r),0),g=(v,m,b)=>{let x=[],H=null;for(let M=s.z0-.3;M<=s.z1+.3+1e-6;M+=.04){let A=To(Sa(v,M,m),r);(!H||A.x0!==H.b.x0)&&(H={u0:M,u1:M,b:A},x.push(H)),H.u1=M}return y(x,b)};a.push({Y:c,front:E,L:g(s.x0,-1,17.3),R:g(s.x1,1,29.1)})}return{joints:a,at:(h,c)=>{for(let r of h)if(c<=r.u1+5e-5)return r;return h[h.length-1]}}}function L0(s){let e=s.detail??1,t=ka(s),{capped:o,seed:i}=t,a=o?yn(s,t):null,n=a?a.feats.filter(E=>E.set):[],l=Ye(i*1.7+s.x0*.37,6.1),h=s.x1-s.x0>=1.9&&s.yTop-s.yBottom>=2.5,c=s.moss??(o?1:h&&l<.4?.92+l*.2:.62+Ye(i*2.3+s.x0,3.3)*.16),r=null;if(t.column&&o&&s.moss===void 0){let E=s.yTop-s.yBottom,g=s.x1-s.x0,v=Ye(i*2.9+s.x0*.61,12.7),m=Ee.clamp(E*(.45+.2*Ye(i*1.3,4.9)),2.5,8),b=Math.min(.42+.26*Ye(i,s.x0+1.7),g*.3);r={xt:s.x0+b+.1+v*(g-2*b-.2),hw:b,K:m/.5,Lt:m,ph:v*6.28},r.at=(x,H)=>{let M=r.xt+.16*Math.sin(H*.9+r.ph)+.07*Math.sin(H*2.3+r.ph*2);return Math.pow(Nt((x-M)/r.hw),1.6)}}let u=[],f=(E,g,v,m)=>{for(let b of g)b>v&&b<m&&E.push(b);return E.sort((b,x)=>b-x),E.filter((b,x)=>x===0||b-E[x-1]>.012||x===E.length-1)},p=z0(s,t,c),d=t.courses.length;for(let E of t.courses){let{y0:g,y1:v,top:m,dz:b,dxL:x,dxR:H,c:M}=E,A=s.x0-x,F=s.x1+H,z=s.z1+b,L=s.z0,U=Ea(A,F,M,1/(1.5*e)),G=Ea(g,v,M,1/(2.2*e)),K=[L,z-M,z],te=t.courses.indexOf(E),C=te+1<d?p.joints[te]:null,O=te>0?p.joints[te-1]:null,B=!je.low&&o&&te===d-2,oe=s.yTop-v<4.6,ae=!!O&&O.front.some(w=>w.flush),he=(w,T)=>{if(!C)return 0;let _=Ee.clamp(T,g+.01,v-.01),R=To(w,_),W=p.at(C.front,w),N=W.b,$=W.flush?0:W.step;return B&&($+=(Ye(N.x0*1.37+.2,N.y0*2.11+7.7)-.5)*(W.flush?.02:.06)),(N.x0!==R.x0||N.y0!==R.y0)&&($*=Ee.clamp((T-g)/Math.max(.05,N.y0-g),0,1)),O&&p.at(O.front,w).flush&&($*=Tt(g+.02,g+.34,T)),$};if(oe&&(C||O)&&!je.low){let w=[],T=(_,R,W)=>{for(let N=0;N+1<_.length;N++){let $=_[N],Q=_[N+1];if(!R&&$.flush===Q.flush&&Math.abs($.r-Q.r)<.06)continue;let ie=($.u1+Q.u0)/2;W.push(ie-.04,ie+.04)}};for(let _ of[C,O])_&&T(_.front,!!(B&&_===C),w);if(C){let _=[];for(let R=Math.floor(g/yt);R*yt<v;R++){let W=R*yt+yt*(.4+ut(R,8.1)*.2);_.push(W-.07,W+.07)}G=f(G,_,g+M+.03,v-M*.3-.03)}ae&&C&&(G=f(G,[g+.17,g+.34],g+M+.02,v-M-.02)),U=f(Ea(A,F,M,1/e),w,A+M+.02,F-M-.02)}let ne=m&&n.length>0,de=n.length>0&&v>s.yTop-1.9;if(de){let w=[];for(let T of n)for(let _=T.c-T.hw*2;_<=T.c+T.hw*2;_+=ne&&Math.abs(_-T.c)<T.hw*1.05?.09:.2)w.push(_);U=f(U,w,A+M+.02,F-M-.02)}if(ne){G=f(G,[v-.08,v-.2,v-.34],g+M+.03,v-.02),K=f(K,[z-.08,z-.2,z-.34,z-.5,z-.7],L+.05,z-.02);let w=[];for(let T of n)for(let _ of T.cuts)w.push(_-.05,_-.02,_,_+.02,_+.05);U=f(U,w,A+M+.02,F-M-.02)}let xe=m&&!o&&!s.ends,k=E===t.courses[0]&&o&&s.yBottom>-2,P=k?Math.min(.34,(v-g)*.4):0;if(k&&(G=f(G,[g+.05,g+.12,g+.2,g+.3,g+.4].filter(w=>w<g+P+.02),g+.02,v-M-.03),K=f(K,[z-.05,z-.12,z-.2,z-.3],L+.05,z-.02),U=f(U,[A+.06,A+.15,A+.26,F-.06,F-.15,F-.26],A+.02,F-.02)),xe){let w=[];for(let _=A+.04;_<F-.04;_+=.1)w.push(_);U=f(U,w,A+.02,F-.02),G=f(G,[v-.05,v-.12,v-.22,v-.34],g+M+.03,v-.02);let T=[];for(let _=L+.3;_<z-.4;_+=.3)T.push(_);K=f(K,[...T,z-.05,z-.12,z-.22,z-.34,L+.12,L+.25],L+.02,z-.02),U=f(U,[A+.05,A+.12,A+.22,F-.05,F-.12,F-.22],A+.02,F-.02)}if(r&&v>s.yTop-r.Lt-1){let w=[];for(let T=r.xt-r.hw-.25;T<=r.xt+r.hw+.25;T+=.1)w.push(T);U=f(U,w,A+M+.02,F-M-.02)}if(r&&v>s.yTop-r.Lt-1){let w=[];for(let T=g+.2;T<v-.2;T+=.45)w.push(T);G=f(G,w,g+M+.03,v-M-.03)}let Y=C0(U,G,K),J=Y.attributes.position,ue=new Float32Array(J.count*3),re=new Float32Array(J.count),S=new Float32Array(J.count).fill(c);for(let w=0;w<J.count;w++){let T=J.getX(w),_=J.getY(w),R=J.getZ(w),W=Math.abs(R-z)<1e-5,N=Math.abs(T-A)<1e-5,$=Math.abs(T-F)<1e-5,Q=Math.abs(_-g)<1e-5,ie=Math.abs(_-v)<1e-5,se=0,le=T,pe=_,ce=R,me=Z=>Z?p.at(Z.front,le).r:1,ge=Z=>Z?p.at(N?Z.L:Z.R,ce).r:1,Ce=1;if(W&&(N||$||Q&&!k||ie&&!m)){let Z=N||$?1:0;Q&&!k&&(Z=Math.max(Z,me(O))),ie&&!m&&(Z=Math.max(Z,me(C))),R-=M*Z,se=1,!N&&!$&&(Ce=Math.min(1,Z))}if((N||$)&&(Q&&!k||ie&&!m)){let Z=Math.max(Q&&!k?ge(O):0,ie&&!m?ge(C):0);T+=(N?1:-1)*M*.8*Z,se=1,W||(Ce=Math.min(1,Z))}m&&!o&&ie&&(W||N||$)&&(se=Math.max(se,.6)),m&&o&&ie&&(N||$)&&(T+=N?.05:-.05,_-=.035);let We=0,Ue=0;if(ne&&T>A+M&&T<F-M){We=a.setMask(T);let Z=a.crumble(T);Ue=Z.crack*We;let fe=We*Math.max(.04,.1+Z.drop+Z.side)+Ue*.07,Se=xo=>We*Z.tilt*Ee.clamp((xo-(z-.7))/.7,0,1),ke=v-fe-Se(z);ie&&(_-=fe+Se(R));let Ke=We*Z.r*(.06+.2*Ve(T*4.1+i*1.7,4.4)+.12*Math.pow(Ve(T*9.3+i,7.7),2)),Gt=R-(z-Ke),Dt=_-(ke-Ke);if(Ke>.01&&Gt>0&&Dt>0){let xo=Math.hypot(Gt,Dt),ki=Ke/xo;R=z-Ke+Gt*ki,_=ke-Ke+Dt*ki,se=Math.max(se,.5)}}if(k&&_<g+P+1e-6){let Z=P*(.55+.45*Ve(T*1.9+i,3.1)),fe=P*(.6+.4*Ve(R*2.3+i,6.2)),Se=(Ke,Gt,Dt)=>Dt>.01&&Ke>0&&Gt>0?Dt/Math.hypot(Ke,Gt):0,ke=Se(R-(z-Z),g+Z-_,Z);ke&&(R=z-Z+(R-(z-Z))*ke,_=g+Z-(g+Z-_)*ke,se=Math.max(se,.7)),ke=Se(A+fe-T,g+fe-_,fe),ke&&(T=A+fe-(A+fe-T)*ke,_=g+fe-(g+fe-_)*ke,se=Math.max(se,.7)),ke=Se(T-(F-fe),g+fe-_,fe),ke&&(T=F-fe+(T-(F-fe))*ke,_=g+fe-(g+fe-_)*ke,se=Math.max(se,.7))}let mt=0;if(xe&&_>v-.4){mt=1,ie&&!W&&!N&&!$&&(_+=(Ve(T*3.7+i,R*3.7)-.5)*.035);let Z=Ma(T,i,M),fe=Ma(R+7.3,i+3,M),Se=Ma(R+13.9,i+5,M),ke=(Gt,Dt,xo)=>xo>.01&&Gt>0&&Dt>0?xo/Math.hypot(Gt,Dt):0,Ke=ke(R-(z-Z),_-(v-Z),Z);Ke&&(R=z-Z+(R-(z-Z))*Ke,_=v-Z+(_-(v-Z))*Ke,se=Math.max(se,.5)),Ke=ke(A+fe-T,_-(v-fe),fe),Ke&&(T=A+fe-(A+fe-T)*Ke,_=v-fe+(_-(v-fe))*Ke,se=Math.max(se,.5)),Ke=ke(T-(F-Se),_-(v-Se),Se),Ke&&(T=F-Se+(T-(F-Se))*Ke,_=v-Se+(_-(v-Se))*Ke,se=Math.max(se,.5))}let nt=s.yTop-_;if(nt>.2){let Z=((Ve(T*.7+i*3,_*.5)-.5)*.1+Math.min(nt,4)*.012)*(1-We);R>z-M-1e-4&&(R+=Z),T<A+M*.8+1e-4?T-=Z*.6:T>F-M*.8-1e-4&&(T+=Z*.6)}if(C){let Z=Ee.clamp((ce-(z-.8))/Math.max(.05,.8-M),0,1);Z>0&&(R+=he(le,pe)*Z)}J.setXYZ(w,T,_,R);let Qe=o?1-Math.exp(-Math.max(0,nt-.1)*2.4)*.45*(1-We):1,rt=Ee.lerp(1,.7,Ee.clamp(nt/7,0,1)),et=se&&se!==.5?1-(1-(Q?.62:ie?.8:.78))*Ce:1,q=Qe*rt*et*(1-(ie?.4:0)*We)*(1-.75*Ue);if(mt&&(q*=ie?.34:se===.5?.62:1),s.yBottom>-2&&(q*=Ee.lerp(.2,1,Tt(0,.75,_-s.yBottom))),ue[w*3]=q,ue[w*3+1]=q,ue[w*3+2]=q,re[w]=Math.max(0,nt-.12),r&&R>z-M-.02){let Z=r.at(T,_)*(.3+.95*Ve(T*4+i*1.3,_*1.5+i));S[w]=c*(1+(r.K-1)*Z),ue[w*3]*=1-.45*Math.min(1,Z*1.5),ue[w*3+1]=ue[w*3+2]=ue[w*3]}de&&(S[w]=c*(1-Math.min(1,a.tear(T))),se===.5&&(re[w]=Math.min(re[w],.27)));{let Z=Math.round(pe/yt)*yt,fe=p.joints.find(ke=>Math.abs(ke.Y-Z)<.02),Se=0;if(fe){let ke=(N||$)&&!W?p.at(N?fe.L:fe.R,ce):p.at(fe.front,le);Se=ke.flush?0:Math.min(1,ke.r)}ue[w*3+2]=ue[w*3]*(.9+.1*Se)}}Y.setAttribute("color",new Me(ue,3)),Y.setAttribute("topDist",new Me(re,1)),Y.setAttribute("mossK",new Me(S,1)),u.push(Y)}let y=u.length===1?u[0]:Le(u,!1);if(u.length>1)for(let E of u)E.dispose();return y.computeVertexNormals(),y}var _s=.14,Nt=s=>Math.abs(s)>=1?0:.5+.5*Math.cos(Math.PI*s),Tt=(s,e,t)=>{let o=Ee.clamp((t-s)/(e-s),0,1);return o*o*(3-2*o)},xn=(s,e=.55)=>Tt(1,e,Math.abs(s));function yn(s,e){let t=e.seed,o=e.courses[e.courses.length-1],i=s.x1-s.x0,a=Math.min(s.x0-_s,s.x0-o.dxL-.12),n=Math.max(s.x1+_s,s.x1+o.dxR+.12),l=0,h=()=>Ye(t*7.13+l++*1.618+.5,s.x0*.31+s.yTop*.7+4.2),c=[],r=e.yTop,u=(g,v)=>{for(let m=g-v*1.2;m<=g+v*1.2+1e-6;m+=.1){for(let b of[.2,.75])if(mn(To(m,r-b)))return!1;if(mn(To(m+(s.z1-.2)*.21,.86)))return!1}return!0};for(let g=a+.45+h()*1.4;g<n-.5;){let v=h();if(i>=2.2&&v<.62){let m=.25+h()*.5,b=-(.42+h()*.26),x=g;for(;x+2*m<n-.35&&x<g+4&&!u(x+m,m);)x+=.15;x+2*m<n-.35&&x<g+4&&(c.push({set:!0,c:x+m,hw:m,a:b}),g=x+m*2+.6)}else if(v<.72){let m=.3+h()*.7;c.push({c:g+m,hw:m,a:.035+h()*.07}),g+=m*2}g+=.6+h()*1.8}let f=g=>{let v=0;for(let m of c)m.set&&(v=Math.max(v,xn((g-m.c)/m.hw,.5)));return v},p=g=>{let v=0;for(let m of c)m.set&&(v=Math.max(v,Tt(2,.25,Math.abs(g-m.c)/m.hw)));return v*1.3*(.7+.6*Ve(g*5.3+t*.37,8.8))},d=0,y=()=>Ye(t*4.07+d++*1.37+.2,s.x0*.43+s.yTop*1.1+13.3);for(let g of c){if(!g.set)continue;let v=g.hw>.45&&y()<.6?3:2,m=g.c-g.hw*.75,b=g.c+g.hw*.75;g.cuts=[];for(let x=1;x<v;x++)g.cuts.push(m+(b-m)*(x+(y()-.5)*.5)/v);g.pieces=[];for(let x=0;x<v;x++)g.pieces.push({drop:.02+y()*.12,tilt:y()*.1,side:(y()-.5)*.08,r:.7+y()*.8})}return{feats:c,XL:a,XR:n,H:h,setMask:f,tear:p,w:i,crumble:g=>{for(let v of c){if(!v.set||Math.abs(g-v.c)>v.hw*1.05)continue;let m=0;for(;m<v.cuts.length&&g>v.cuts[m];)m++;let b=v.pieces[m],x=0;for(let A of v.cuts)x=Math.max(x,1-Tt(.015,.05,Math.abs(g-A)));let H=m?v.cuts[m-1]:v.c-v.hw,M=m<v.cuts.length?v.cuts[m]:v.c+v.hw;return{drop:b.drop,tilt:b.tilt,side:b.side*(g-(H+M)/2),r:b.r,crack:x}}return{drop:0,tilt:0,side:0,r:1,crack:0}}}}function P0(s,e,t,o=[]){let i=e.seed,a=e.courses[e.courses.length-1],n=yn(s,e),{feats:l,XL:h,XR:c,H:r,w:u}=n,f=Math.max(s.z1+_s,s.z1+a.dz+.11),p=s.z0-_s,d=()=>u>=1.5&&r()<.6?{d:.2+r()*.16,e:.32+r()*Math.min(.45,u*.15)}:null,y=o.some(C=>C.kind==="wall"&&C.side<0),E=o.some(C=>C.kind==="wall"&&C.side>0),g=d(),v=d(),m=y?null:g,b=E?null:v,x=C=>{let O=(Ve(C*1.7+i*3.1,3.7)-.5)*.05;for(let B of l){if(!B.set){O+=B.a*Nt((C-B.c)/B.hw);continue}let oe=xn((C-B.c)/B.hw);O+=oe*(B.a+(Ve(C*6.3+i*2.3,1.9)-.5)*.16)}return m&&(O-=m.d*Nt((C-h)/m.e)),b&&(O-=b.d*Nt((c-C)/b.e)),Math.max(O,-.8)},H=(C,O,B)=>(Ve(C*1.9+i*1.3,B)-.5)*.04-(O?O.d*Nt((f-C)/O.e):0),M=.18,A=[],F=(C,O,B,oe,ae,he)=>A.push({bx:C,bz:O,nx:B,nz:oe,off:ae,edge:he}),z=(C,O,B,oe)=>{let ae=Math.max(1,Math.round(Math.abs(O-C)/B));for(let he=0;he<ae;he++)oe(C+(O-C)*he/ae)},L=(C,O,B,oe,ae,he,ne)=>{for(let xe=0;xe<3;xe++){let k=xe/3,P=B+(oe-B)*k;F(C+Math.cos(P)*M,O+Math.sin(P)*M,Math.cos(P),Math.sin(P),ae+(he-ae)*k,ne)}},U=t?.24:.16,G=t?.3:.2;z(p+M,f-M,G,C=>F(h,C,-1,0,H(C,m,5.3),"L")),L(h+M,f-M,Math.PI,Math.PI/2,H(f-M,m,5.3),x(h+M),"C");{let C=O=>l.some(B=>B.set&&Math.abs(O-B.c)<B.hw+.12);for(let O=h+M;O<c-M-1e-4;)F(O,f,0,1,x(O),"F"),O+=C(O)?t?.1:.06:U}L(c-M,f-M,Math.PI/2,0,x(c-M),H(f-M,b,8.1),"C"),z(f-M,p+M,G,C=>F(c,C,1,0,H(C,b,8.1),"R")),L(c-M,p+M,0,-Math.PI/2,H(p+M,b,8.1),0,"B"),z(c-M,h+M,1,C=>F(C,p,0,-1,0,"B")),L(h+M,p+M,-Math.PI/2,-Math.PI,0,H(p+M,m,5.3),"B");let K=0;for(let C=0;C<A.length;C++){let O=A[C];O.x=O.bx+O.nx*O.off,O.z=O.bz+O.nz*O.off}for(let C=0;C<A.length;C++){let O=A[C],B=A[(C+A.length-1)%A.length],oe=A[(C+1)%A.length],ae=oe.x-B.x,he=oe.z-B.z,ne=Math.hypot(ae,he)||1;ae/=ne,he/=ne;let de=he,xe=-ae;de*O.nx+xe*O.nz<0&&(de=-de,xe=-xe),O.nx=de,O.nz=xe,O.tx=ae,O.tz=he,C&&(K+=Math.hypot(O.x-A[C-1].x,O.z-A[C-1].z)),O.S=K}let te=[];for(let C=r()*.5;C<K;C+=.3+r()*1.3)r()<.6&&te.push({c:C,hw:.13+r()*.3,a:.07+Math.pow(r(),1.3)*.26});for(let C of A){let O=C.edge==="B",B=Tt(-.1,-.3,C.off),oe=0;if(!O)for(let ae of te)oe=Math.max(oe,ae.a*Nt((C.S-ae.c)/ae.hw));oe*=1-B,C.t=O?.22:.11+.1*Math.pow(Ve(C.S*1.15+i*1.7,7.7),1.4)+Math.max(0,C.off)*1.2+oe,(C.edge==="L"||C.edge==="R")&&(C.t=Math.max(C.t,.17)),C.t=Math.max(C.t,.13+.12*B),C.x+=C.nx*oe*.18,C.z+=C.nz*oe*.18,C.roll=Math.min(.4*C.t,.018+.075*Ve(C.S*2.7+i*.9,9.1)),C.jit=(Ve(C.S*5.3+i,2.6)-.5)*.035,C.k=O?0:Tt(-.13,-.05,C.off)}return{pts:A,tc:a,XL:h,XR:c,ZF:f,ZB:p,cf:n}}var gn=(s,e=.055,t=0)=>[[-.08,0],[-.03,e*.26],[t*.3,e],[.006+t,.45*s],[-.025+t*.5,.85*s],[-.09,s],[-.3,s+.02]];function vn(s,e=[]){let t=je.low,o=ka(s),{pts:i,tc:a,ZF:n,cf:l}=P0(s,o,t,e),h=s.yTop,c=[],r=[],u=[],f=(S,w,T,_,R,W)=>(c.push(S,w,T),r.push(_,R,W),c.length/3-1),p=[],d=null,y=i.length;{let S=i.map(le=>new Pe(le.x-le.nx*.08,le.z-le.nz*.08)),w=$i.triangulateShape(S,[]),T=c.length/3;for(let le of S)f(le.x,h,le.y,0,1,0);let[_,R,W]=w[0],N=S[R].x-S[_].x,$=S[R].y-S[_].y,Q=S[W].x-S[_].x,ie=S[W].y-S[_].y,se=$*Q-N*ie;for(let[le,pe,ce]of w)se>0?u.push(T+le,T+pe,T+ce):u.push(T+le,T+ce,T+pe)}let E=new Ie;{let S=[],w=gn(.2).length;for(let N of i)for(let[$,Q]of gn(N.t,N.roll,N.jit))S.push(N.x+N.nx*$,h-Q,N.z+N.nz*$);let T=[];for(let N=0;N<y;N++){let $=(N+1)%y;for(let Q=0;Q+1<w;Q++){let ie=N*w+Q,se=$*w+Q,le=ie+1,pe=se+1;T.push(ie,se,le,se,pe,le)}}E.setAttribute("position",new _e(S,3)),E.setIndex(T),E.computeVertexNormals();let _=i.findIndex(N=>N.edge==="F"),R=E.attributes.normal;if(R.getX(_*w+3)*i[_].nx+R.getZ(_*w+3)*i[_].nz<0){for(let N=0;N<T.length;N+=3){let $=T[N+1];T[N+1]=T[N+2],T[N+2]=$}E.setIndex(T),E.computeVertexNormals()}for(let N=0;N<y;N++){let $=i[N];if($.edge==="B")continue;let Q=(Ve($.S*3.1+o.seed*.7,4.1)-.5)*.9,ie=(Ve($.S*4.7+o.seed*1.3,6.3)-.5)*.7;for(let se=1;se<w-1;se++){let le=N*w+se,pe=se===1||se===w-2?.5:1,ce=R.getX(le)+$.tx*ie*pe,me=R.getY(le)+Q*pe,ge=R.getZ(le)+$.tz*ie*pe,Ce=Math.hypot(ce,me,ge)||1;R.setXYZ(le,ce/Ce,me/Ce,ge/Ce)}}let W=c.length/3;for(let N=0;N<S.length/3;N++)f(S[N*3],S[N*3+1],S[N*3+2],R.getX(N),R.getY(N),R.getZ(N));d=[W,c.length/3,w];for(let N of T)u.push(W+N);E.dispose()}let g=o.seed,v=0,m=()=>Ye(g*3.77+v++*.917+.3,s.x0*.23+s.yTop*1.3+9.1),b=s.x0-a.dxL-.05,x=s.x1+a.dxR+.05,H=s.z1+a.dz+.08,M=S=>{if(S.x>b&&S.x<x&&S.z<H&&S.z>s.z0){let w=H-S.z,T=S.x-b,_=x-S.x;w<=T&&w<=_?S.z=H:T<_?S.x=b:S.x=x}return S},A=i.findIndex((S,w)=>w>0&&S.edge==="B"),F=i.slice(0,A),z=S=>{let w=0;for(;w+2<F.length&&F[w+1].S<S;)w++;let T=F[w],_=F[w+1],R=Ee.clamp((S-T.S)/Math.max(1e-4,_.S-T.S),0,1),W=(le,pe)=>le+(pe-le)*R,N=W(T.t,_.t),$=W(T.nx,_.nx),Q=W(T.nz,_.nz),ie=Math.hypot($,Q)||1,se=.025;return{x:W(T.x,_.x)+$/ie*se,z:W(T.z,_.z)+Q/ie*se,y:h-N*.55,nx:$/ie,nz:Q/ie,tx:W(T.tx,_.tx),tz:W(T.tz,_.tz),k:Math.min(T.k,_.k)*.5+W(T.k,_.k)*.5,edge:T.edge}},L=t?[0,.5,1]:[0,.33,.68,1],U=t?[1,.6,0]:[1,.8,.5,0],G=(S,w=1/0)=>{let T=S.map((ce,me)=>{if(me===S.length-1&&ce.length===1){let ge=f(ce[0].p.x,ce[0].p.y,ce[0].p.z,...ce[0].n);return[ge,ge]}return ce.map(ge=>f(ge.p.x,ge.p.y,ge.p.z,...ge.n))}),_=[];for(let ce=0;ce+1<T.length;ce++){let[me,ge]=T[ce],[Ce,We]=T[ce+1];_.push([me,Ce,ge]),Ce!==We&&_.push([ge,Ce,We])}let R=S[0][0].p,W=S[1][0].p,N=S[0][1].p,$=[W.x-R.x,W.y-R.y,W.z-R.z],Q=[N.x-R.x,N.y-R.y,N.z-R.z],ie=[$[1]*Q[2]-$[2]*Q[1],$[2]*Q[0]-$[0]*Q[2],$[0]*Q[1]-$[1]*Q[0]],se=S[0][0].n,le=ie[0]*se[0]+ie[1]*se[1]+ie[2]*se[2]<0;for(let[ce,me,ge]of _)le?u.push(ce,ge,me):u.push(ce,me,ge);let pe=Math.min(_.length,w*2);for(let ce=0;ce<pe;ce++){let[me,ge,Ce]=_[ce];le?u.push(me,ge,Ce):u.push(me,Ce,ge)}},K=S=>{let w=Math.hypot(S[0],S[1],S[2])||1;return[S[0]/w,S[1]/w,S[2]/w]},te=(S,w,T,_,R,W,N=1)=>{let $=K([S.nx-S.tx*.55,-.05,S.nz-S.tz*.55]),Q=K([S.nx+S.tx*.55,-.05,S.nz+S.tz*.55]),ie=L.map((se,le)=>{let pe=T*.5*U[le],ce=R*Math.sin(Math.PI*se)+W*se*se,me=_*Math.pow(se,1.5),ge=S.x+S.tx*me+S.nx*ce,Ce=S.y-w*se,We=S.z+S.tz*me+S.nz*ce;if(le===L.length-1){let Ue=Math.min(T*.14,.018);return[{p:M({x:ge-S.tx*Ue,y:Ce+Ue,z:We-S.tz*Ue}),n:$},{p:M({x:ge+S.tx*Ue,y:Ce+Ue*.4,z:We+S.tz*Ue}),n:Q}]}return[{p:M({x:ge-S.tx*pe,y:Ce,z:We-S.tz*pe}),n:$},{p:M({x:ge+S.tx*pe,y:Ce,z:We+S.tz*pe}),n:Q}]});G(ie,N)},C=F[F.length-1].S;for(let S=F[0].S+m()*.2;S<C;){if(z(S).k<.2){S+=.1;continue}let T=m();if(T<.32){S+=.2+m()*.75;continue}let _=T<.58?"stub":T<.94?"tuft":"string",R=_==="stub"?.2+m()*.3:_==="tuft"?.25+m()*.45:.18+m()*.22,W=_==="stub"?.05+m()*.08:_==="tuft"?.12+Math.pow(m(),1.4)*.52:.5+m()*.45,N=_==="string"?2+Math.floor(m()*2):Math.max(2,Math.round(R/(t?.16:.11))),$=.2+m()*.6;for(let Q=0;Q<N;Q++){let ie=(Q+.5)/N,se=z(Math.min(C,S+ie*R+(m()-.5)*.04));if(se.k<.2)continue;let le=1-.8*Math.abs(ie-$)/Math.max($,1-$),pe=W*(_==="string"?.7+.3*m():le*(.4+.8*m()))*se.k;if(pe<.03)continue;let ce=_==="string"?.035+m()*.03:R/N*(1.05+.6*m()),me=((ie-$)*.4+(m()-.5)*.3)*pe;te(se,pe,ce,me,.02+.04*m(),(m()-.5)*.05,pe<.2?3:1)}S+=R*(.85+.4*m())}let O=s.yTop-s.yBottom,B=s.x1-s.x0<=4.5,oe=F.filter(S=>S.edge==="F"),ae=(S,w,T=1)=>{let _=z(S);if(_.k<.5&&T<=1||_.edge!=="F"||s.noVine?.(_.x,_.y-w,_.y))return;let R=Math.max(4,Math.min(t?8:16,Math.round(w*(t?2:4)))),W=m()*6.28,N=(.05+m()*.1)*(T>1?1.6:1),$=(1.1+m()*1.2)/(T>1?1.4:1),Q=(m()-.5)*.25,ie=(.045+m()*.02)*T,se=Math.max(_.z,s.z1+.2),le=[],pe=[];for(let ce=0;ce<=R;ce++){let me=ce/R,ge=w*me,Ce=_.x+Math.sin(ge*$+W)*N*Math.min(1,ge*2)+Q*ge,We=_.y+.04-ge,Ue=Ee.lerp(_.z,se,Tt(0,.35,ge)),mt=ie*(1-.7*me)*.5,nt=Math.cos(ge*$+W)*N*$*Math.min(1,ge*2)+Q,Qe=1/Math.hypot(1,nt),rt=nt*Qe;le.push([{p:{x:Ce-Qe*mt,y:We-rt*mt,z:Ue},n:[-.4,0,.92]},{p:{x:Ce+Qe*mt,y:We+rt*mt,z:Ue},n:[.4,0,.92]}]),!t&&ce>0&&ce<R&&m()<(T>1?.45:.28)&&pe.push({x:Ce,y:We,z:Ue,side:m()<.5?-1:1,sz:.07+m()*.06})}le[le.length-1]=[le[le.length-1][0]],G(le);for(let ce of pe){let me=ce.sz,ge=me*.32,Ce=[0,0,1],We={x:ce.x+ce.side*me*.8,y:ce.y-me*.55,z:ce.z+.03},Ue={x:(ce.x+We.x)/2,y:(ce.y+We.y)/2,z:ce.z+.035};G([[{p:{x:ce.x,y:ce.y+.004,z:ce.z+.01},n:Ce},{p:{x:ce.x,y:ce.y-.004,z:ce.z+.01},n:Ce}],[{p:{x:Ue.x,y:Ue.y+ge,z:Ue.z},n:K([0,.3,.95])},{p:{x:Ue.x,y:Ue.y-ge,z:Ue.z},n:K([0,-.3,.95])}],[{p:We,n:Ce}]])}};if(oe.length>1){let S=oe[0].S,w=oe[oe.length-1].S,T=O>5&&B?1+(O>9&&m()<.5?1:0):0;for(let _=S+.4+m()*2;_<w-.3;){if(m()<.6){let R=.5+m()*1.4,W=1;T&&m()<.6?(R=Math.min(8,O*(.45+m()*.3)),T--,W=1.7):m()<.2&&(R=Math.min(3.5,1.6+m()*2.2)),ae(_,R,W)}_+=(B?1.2:2.2)+m()*(B?1.5:3.4)}for(;T>0;T--)ae(S+(w-S)*(.2+.6*m()),Math.min(8,O*(.45+m()*.25)),1.7);if(O<=1.01&&s.yBottom>1)for(let _ of[.1,.9])for(let R=0;R<3;R++)ae(S+(w-S)*(_+(m()-.5)*.1),.9+m()*1.1,R?1.2:1.8)}let he=0,ne=()=>Ye(g*5.31+he++*.773+.9,s.x0*.41+s.yTop*2.3+17.7),de=t?[0,.5,1]:[0,.35,.7,1],xe=t?[1,.55,0]:[1,.75,.45,0],k=(S,w,T,_,R,W,N,$,Q)=>{let ie=K([W*.8,.78,.62]);G(de.map((se,le)=>{let pe=R*.5*xe[le],ce=S+W*se*se,me=w+_*se,ge=T+N*se*se;return le===de.length-1?[{p:{x:ce,y:me,z:ge},n:ie}]:[{p:{x:ce-$*pe,y:me,z:ge-Q*pe},n:ie},{p:{x:ce+$*pe,y:me,z:ge+Q*pe},n:ie}]}),1)},P=(S,w,T,_,R,W=0)=>{let N=t?3:3+Math.floor(ne()*4);for(let $=0;$<N;$++){let Q=ne()*Math.PI*2,ie=ne()*R,se=_*(.35+.65*ne()),le=(ne()-.5)*1.2;k(S+Math.cos(Q)*ie,w-.02,T+Math.sin(Q)*ie*.7,se,.045+.04*ne(),((ne()-.5)*.6+W*.3)*se,(ne()-.3)*.3*se,Math.cos(le),Math.sin(le)*.5)}};{let S=c.length/3,w=0,T=()=>Ye(g*2.19+w++*.611+.7,s.x0*.53+s.yTop*1.9+23.1);for(let _=F[0].S+.15+T()*.9;_<C-.1;){let R=z(_);if(R.k>.6&&R.edge!=="B"&&T()<.62){let W=t?4:5+Math.floor(T()*5),N=.26+Math.pow(T(),1.2)*.3,$=.1+T()*.18;for(let Q=0;Q<W;Q++){let ie=(T()-.5)*2*$,se=.07+T()*.07,le=R.x+R.tx*ie-R.nx*se,pe=R.z+R.tz*ie-R.nz*se,ce=N*(.5+.5*T()),me=(.2+.4*T())*ce,ge=(T()-.5+ie*1.5)*.6*ce;k(le,h-.015,pe,ce,.05+.04*T(),R.nx*me+R.tx*ge,R.nz*me+R.tz*ge,R.tx,R.tz)}}_+=.5+T()*1.5}p.push([S,c.length/3])}let Y=(S,w,T,_,R)=>{let W=Math.max(3,Math.round((w-S)/(t?.1:.04))),N=[];for(let le=S+ne()*.15;le<w+.1;le+=.14+ne()*.22)N.push({c:le,w:.14+ne()*.16,a:R*(.3+.7*Math.pow(ne(),1.5))});let $=le=>{let pe=.03+.03*Ve(le*9+g,2.2);for(let me of N)pe=Math.max(pe,me.a*Nt((le-me.c)/me.w));let ce=Math.min(1,(le-S)/.06,(w-le)/.06);return pe*Math.max(0,ce)},Q=[[-.14,.035],[-.04,.075],[0,.06],[1,.012]],ie=c.length/3,se=Q.length;for(let le=0;le<=W;le++){let pe=S+(w-S)*le/W,ce=$(pe);for(let[me,ge]of Q){let Ce=me===1?T+ce:T+me,We=me===1?.2:me<-.1?-.3:.45,Ue=K([0,We,1]);f(pe,Ce,_+ge,...Ue)}}for(let le=0;le<W;le++)for(let pe=0;pe+1<se;pe++){let ce=ie+le*se+pe,me=ce+se,ge=ce+1,Ce=me+1;u.push(ce,me,ge,me,Ce,ge)}J.push([ie,c.length/3])},J=[],ue=[];{let S=0,w=()=>Ye(g*6.11+S++*.533+.4,s.x0*.37+s.yTop*2.9+31.7),T=s.z1+a.dz,_=o.yTop,R=i.filter(Q=>Q.edge==="F"),W=Q=>{let ie=R[0];for(let se of R)Math.abs(se.x-Q)<Math.abs(ie.x-Q)&&(ie=se);return ie.z},N=(Q,ie)=>{let se=l.setMask(Q),le=l.crumble(Q);return _-se*Math.max(.04,.1+le.drop+le.side)-se*le.tilt*Ee.clamp((ie-(T-.7))/.7,0,1)},$=(Q,ie,se,le)=>{let pe=W(Q),ce=c.length/3,me=[],ge=Q,Ce=(w()-.5)*.12;me.push([ge,h-.05,pe-.07]);for(let Qe of[.2,.55,.85]){let rt=Ee.lerp(pe+.02,T-.06,Qe);ge+=Ce*.4+(w()-.5)*.03,me.push([ge,N(ge,rt)+.014,rt])}let We=N(ge,T);me.push([ge+Ce*.3,We-.03,T+.05]);let Ue=t?2:Math.max(2,Math.round(ie/.12));for(let Qe=1;Qe<=Ue;Qe++){let rt=Qe/Ue;me.push([ge+Ce*(.3+rt)+Math.sin(rt*5+Q*7)*.02,We-.08-ie*rt,T+.09+.02*rt])}let mt=me.map((Qe,rt)=>{let et=se*.5*(1-.75*Math.pow(rt/(me.length-1),1.5)),Z=rt>=4?[0,.1,1]:K([0,.42,.9]);return[{p:{x:Qe[0]-et,y:Qe[1],z:Qe[2]},n:Z},{p:{x:Qe[0]+et,y:Qe[1],z:Qe[2]},n:Z}]}),nt=me[me.length-1];mt[mt.length-1]=[{p:{x:nt[0],y:nt[1]-.02,z:nt[2]},n:[0,.1,1]}],G(mt,2),(le?ue:J).push([ce,c.length/3])};for(let Q of l.feats){if(!Q.set)continue;let ie=1+Math.floor(w()*2.6);for(let se=0;se<ie;se++){let le=Q.c+(w()-.5)*1.5*Q.hw;$(le,.1+Math.pow(w(),1.5)*(se===0?.6:.3),.035+w()*.04,!1)}w()<.5&&$(Q.c+(w()-.5)*Q.hw,.3+w()*.6,.07+w()*.04,!0)}}for(let S of e)if(S.kind==="wall"){let w=S.side,T=S.xw,_=Math.min(.6,.2+.3*S.h);for(let $=s.z0+.2+ne()*.2;$<n-.05;$+=.2+ne()*.28){let Q=Tt(-.2,1.1,$);P(T-w*(.05+ne()*.22),h,$,_*(1-.6*Q)*(.6+.5*ne()),.12,w)}let R=Math.max(n-.08,s.z1+.16),W=T-w*.1,N=T+w*Math.min(.45,.2+.12*S.h);Y(Math.min(W,N),Math.max(W,N),h,R,Math.min(.26,.1+.06*S.h))}else if(S.kind==="base"){for(let w=S.x0-.02+ne()*.12;w<S.x1+.02;w+=.16+ne()*.26)ne()<.35||P(w,h,S.z1+.1+ne()*.1,.08+ne()*.16,.07);for(let[w,T]of[[S.x0,-1],[S.x1,1]])for(let _=S.z0+.05+ne()*.1;_<S.z1+.12;_+=.18+ne()*.22)P(w+T*(.04+ne()*.12),h,_,(.14+.28*ne())*(1-.5*Tt(-.3,.6,_)),.07,-T);for(let w=S.x0-.04+ne()*.3;w<S.x1-.1;){let T=.25+ne()*.45,_=Math.min(S.x1+.04,w+T);ne()<.7&&Y(w,_,h+.1,S.z1+.17,.12+ne()*.1),w=_+.2+ne()*.5}}let re=new Ie;re.setAttribute("position",new _e(c,3)),re.setAttribute("normal",new _e(r,3)),re.setIndex(u),wn(re,h);{let S=re.attributes.color,w=re.attributes.position,T=new V,_=ot(D.grassMid),R=ot(D.grassDeep),W=ot(D.grassTip),N=ot(6187572);if(d){let[$,Q,ie]=d;for(let se=$;se<Q;se++){let le=(se-$)%ie;if(le<1||le>4)continue;let pe=.62+.55*Tt(.3,.75,Ve(w.getX(se)*1.9+w.getZ(se)*1.3+g,5.7));S.setXYZ(se,S.getX(se)*pe,S.getY(se)*pe,S.getZ(se)*pe)}}for(let[$,Q]of p)for(let ie=$;ie<Q;ie++){let se=Ee.clamp((w.getY(ie)-h+.02)/.4,0,1),le=Ve(w.getX(ie)*3.1,w.getZ(ie)*2.3+1.7);T.copy(R).multiplyScalar(.8).lerp(le>.55?N:_,Math.min(1,se*2.2)).lerp(W,Math.min(1,Math.max(0,se-.3)*1.6)*.8),S.setXYZ(ie,T.r,T.g,T.b)}}if(ue.length){let S=re.attributes.color,w=re.attributes.position;for(let[T,_]of ue)for(let R=T;R<_;R++){let W=.1+.06*Ve(w.getX(R)*6.1,w.getY(R)*5.3);S.setXYZ(R,W*1.1,W,W*.8)}}if(J.length){let S=re.attributes.color,w=re.attributes.position,T=ot(D.grassMid),_=ot(D.grassDeep),R=new V;for(let[W,N]of J)for(let $=W;$<N;$++){let Q=w.getY($);R.copy(T).lerp(_,Ee.clamp(.55+(h-Q)*1.5,.45,.95)),R.multiplyScalar(.55+.4*Ve(w.getX($)*2.1+w.getZ($),Q*3.1+1.3)),S.setXYZ($,R.r,R.g,R.b)}}return re.setAttribute("topDist",new Me(new Float32Array(re.attributes.position.count),1)),re}function G0(s){let e=je.low,t=s.seed??0,o=ka(s),i=o.courses[o.courses.length-1],a=s.x0-i.dxL,n=s.x1+i.dxR,l=s.z0,h=s.z1+i.dz,c=s.yTop+.03,r=0,u=()=>Ye(t*8.31+r++*.719+.6,s.x0*.29+s.yTop*1.7+41.3),f=[];for(let P=0,Y=1+(u()<.5?1:0);P<Y;P++)f.push({s:u(),w:.035+u()*.05,d:.2+u()*.25});let p=[];for(let P=0,Y=1+Math.floor(u()*2);P<Y;P++)p.push({x:a+.2+u()*(n-a-.4),w:.12+u()*.18});let d=.32,y=[],E=[],g=[],v=a+d+.08,m=n-d-.08,b=Math.max(0,m-v),x=b*(.45+u()*.3),H=v+u()*(b-x),M=H+x,A=P=>b<.3?0:Tt(0,.22,Math.min(P-H,M-P)),F=[],z=(P,Y,J,ue,re,S,w)=>{let T=Math.hypot(J-P,ue-Y),_=Math.max(2,Math.round(T/(e?.14:.07)));for(let R=0;R<_;R++){let W=R/_;F.push({x:P+(J-P)*W,z:Y+(ue-Y)*W,nx:re,nz:S,side:w})}};z(a+d,h,n-d,h,0,1,"F");for(let P=0;P<5;P++){let Y=Math.PI/2-Math.PI/2*(P/5);F.push({x:n-d+Math.cos(Y)*d,z:h-d+Math.sin(Y)*d,nx:Math.cos(Y),nz:Math.sin(Y),side:"C"})}z(n,h-d,n,l+d,1,0,"R");for(let P=0;P<5;P++){let Y=-(Math.PI/2)*(P/5);F.push({x:n-d+Math.cos(Y)*d,z:l+d+Math.sin(Y)*d,nx:Math.cos(Y),nz:Math.sin(Y),side:"C"})}z(n-d,l,a+d,l,0,-1,"B");for(let P=0;P<5;P++){let Y=-Math.PI/2-Math.PI/2*(P/5);F.push({x:a+d+Math.cos(Y)*d,z:l+d+Math.sin(Y)*d,nx:Math.cos(Y),nz:Math.sin(Y),side:"C"})}z(a,l+d,a,h-d,-1,0,"L");for(let P=0;P<5;P++){let Y=Math.PI-Math.PI/2*(P/5);F.push({x:a+d+Math.cos(Y)*d,z:h-d+Math.sin(Y)*d,nx:Math.cos(Y),nz:Math.sin(Y),side:"C"})}let L=F.length,U=2*(n-a+h-l),G=F.map((P,Y)=>{let J=Y/L,ue=Math.max(0,P.nz)**2,re=Math.max(0,-P.nz)**2,S=P.nx*P.nx,w=ue+re+S,T=Ve(J*U*3.2+t*1.7,1.3),_=((.07+.2*T)*ue+(.05+.1*T)*re+(.1+.22*T)*S)/w;_+=.05*(Ve(J*U*9+t,8.8)-.5);for(let W of f){let N=Math.abs((J-W.s+1.5)%1-.5);_+=W.d*Nt(N/W.w)}let R=0;if(P.side==="F"){for(let W of p)R=Math.max(R,Nt((P.x-W.x)/W.w));R=Math.max(R,A(P.x))}return _=Math.min(_,.3*Math.min(n-a,h-l),d-.02),_=Ee.lerp(_,-.015,R),{x:P.x-P.nx*_,z:P.z-P.nz*_,nx:P.nx,nz:P.nz,ov:R}}),K=0,te=0;for(let P of G)K+=P.x,te+=P.z;K/=L,te/=L;let C=e?[1,.5]:[1,.68,.36];for(let P of C)for(let Y of G){let J=K+(Y.x-K)*P,ue=te+(Y.z-te)*P;y.push(J,c+.03*(1-P*P),ue);let re=(Ve(J*5.3+t,ue*5.3)-.5)*1.7+Y.nx*P*.6,S=(Ve(J*5.3+7.7,ue*5.3+t)-.5)*1.7+Y.nz*P*.6,w=Math.hypot(re,1,S);E.push(re/w,1/w,S/w)}y.push(K,c+.03,te),E.push(0,1,0);let O=C.length*L,B=0;for(let P=0;P<L;P++){let Y=G[P],J=G[(P+1)%L];B+=Y.x*J.z-J.x*Y.z}let oe=(P,Y,J)=>B<0?g.push(P,Y,J):g.push(P,J,Y);for(let P=0;P+1<C.length;P++)for(let Y=0;Y<L;Y++){let J=(Y+1)%L,ue=P*L+Y,re=P*L+J,S=(P+1)*L+Y,w=(P+1)*L+J;oe(ue,re,S),oe(re,w,S)}for(let P=0;P<L;P++)oe((C.length-1)*L+P,(C.length-1)*L+(P+1)%L,O);let ae=g.length,he=y.length/3;for(let P of G){let Y=.035+P.ov*(.06+.08*Ve(P.x*3.7+t,3.3));for(let[J,ue,re]of[[.025,.012,.75],[.04+P.ov*.03,Y,.3]]){y.push(P.x+P.nx*J,c-ue,P.z+P.nz*J);let S=Math.hypot(P.nx,re,P.nz);E.push(P.nx/S,re/S,P.nz/S)}}let ne=2;for(let P=0;P<L;P++){let Y=(P+1)%L,J=P,ue=Y,re=he+P*ne,S=he+Y*ne;g.push(J,re,ue,ue,re,S,re,re+1,S,S,re+1,S+1)}let de=new Ie;de.setAttribute("position",new _e(y,3)),de.setAttribute("normal",new _e(E,3)),de.setIndex(g);{let P=de.index.array,Y=de.attributes.position.array,J=ae,ue=_=>new j(Y[P[_]*3],Y[P[_]*3+1],Y[P[_]*3+2]),re=ue(J),S=ue(J+1),w=ue(J+2),T=new j().subVectors(S,re).cross(new j().subVectors(w,re));if(T.x*G[0].nx+T.z*G[0].nz<0){let _=Array.from(P);for(let R=ae;R<_.length;R+=3){let W=_[R+1];_[R+1]=_[R+2],_[R+2]=W}de.setIndex(_)}}wn(de,c);let xe=de.attributes.color;for(let P=he;P<y.length/3;P++)xe.setXYZ(P,xe.getX(P)*.7,xe.getY(P)*.7,xe.getZ(P)*.7);let k=new Float32Array(de.attributes.position.count).fill(-1);for(let P=0;P<C.length;P++)for(let Y=0;Y<L;Y++)k[P*L+Y]=-(2-C[P]);return k[O]=-2,de.setAttribute("topDist",new Me(k,1)),de}function wn(s,e){let t=s.attributes.position,o=new Float32Array(t.count*3),i=ot(D.grassTop),a=ot(D.grassMid),n=ot(D.grassDeep),l=ot(D.grassTip),h=new V;for(let c=0;c<t.count;c++){let r=t.getY(c),u=t.getX(c),f=t.getZ(c),p=e-r;if(p<.06)h.copy(i).lerp(l,Ee.clamp((Ve(u*.6,f*.6)-.35)*.9,0,.45));else{let d=Ee.clamp(p/.55,0,1);h.copy(a).lerp(n,d),h.multiplyScalar(.62+.55*Ve(u*1.3+f*.9,r*.8+3.3))}o[c*3]=h.r,o[c*3+1]=h.g,o[c*3+2]=h.b}s.setAttribute("color",new Me(o,3))}function Ra(s){let e=F0(L0(s.ends&&s.cap===!1?{...s,yTop:s.yTop+.1}:s));e.clearGroups();let t={o:s,grass:null,collars:[],pads:[]},o=D0(t);if(s.cap!==!1)t.grass=vn(s,t.collars);else if(s.pad!==!1&&!s.ends){let i=G0(s),a=(s.x0+s.x1)/2,n=null;for(let l of Cs)l!==t&&l.grass&&(!n||Math.abs((l.o.x0+l.o.x1)/2-a)<Math.abs((n.o.x0+n.o.x1)/2-a))&&(n=l);n?(n.pads.push(i),o.add(n)):t.grass=i}for(let i of o){let a=vn(i.o,i.collars);if(i.pads.length){let n=Le([a,...i.pads],!1);a.dispose(),a=n}i.grass.copy(a),a.dispose()}return{rock:e,grass:t.grass}}var Cs=[],Ta=!1;function D0(s){Ta||(Ta=!0,queueMicrotask(()=>{Cs.length=0,Ta=!1}));let e=new Set,t=(o,i)=>{let a=o.o,n=i.o;if(a.cap===!1||n.z1<a.z0||n.z0>a.z1)return!1;let l=n.yTop>a.yTop+.5&&n.yBottom<a.yTop-.01;if(l&&Math.abs(a.x1-n.x0)<.06)o.collars.push({kind:"wall",side:1,xw:a.x1,h:n.yTop-a.yTop});else if(l&&Math.abs(a.x0-n.x1)<.06)o.collars.push({kind:"wall",side:-1,xw:a.x0,h:n.yTop-a.yTop});else if(Math.abs(n.yBottom-a.yTop)<.06&&n.x0<a.x1-.1&&n.x1>a.x0+.1)o.collars.push({kind:"base",x0:Math.max(a.x0,n.x0),x1:Math.min(a.x1,n.x1),z0:n.z0,z1:n.z1});else return!1;return!0};for(let o of Cs)o.o.cap!==!1&&t(o,s)&&o.grass&&e.add(o),s.o.cap!==!1&&t(s,o);return Cs.push(s),e}function F0(s){return s.attributes.uv&&s.deleteAttribute("uv"),s}var B0=`
uniform float uTime;
vec3 windOffset(vec3 wpos, float h, float strength) {
  float gust = smoothstep(0.55, 1.0, sin(uTime * 0.7 - wpos.x * 0.18 + wpos.z * 0.05) * 0.5 + 0.5);
  float w = sin(uTime * 1.9 + wpos.x * 0.8 + wpos.z * 0.35) * 0.55 + sin(uTime * 3.7 + wpos.x * 1.9) * 0.2;
  float amt = (w + gust * 1.3) * strength * h * h;
  return vec3(amt, -abs(amt) * 0.35, amt * 0.35);
}`;function bn({color:s=16777215,wind:e=.25,vertexColors:t=!0,rim:o=.5,side:i=Ze}={}){let a=new Eo({color:s,gradientMap:Uo(),vertexColors:t,side:i});return a.onBeforeCompile=n=>{n.uniforms.uTime=ze.uTime,n.uniforms.uWind={value:e},n.uniforms.uSunDirView=ze.uSunDirView,n.uniforms.uRim={value:o},n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
${B0}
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
gl_Position = projectionMatrix * mvPosition;`),!je.low&&(n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
uniform vec3 uSunDirView; uniform float uRim;`).replace("#include <opaque_fragment>",`
{ vec3 nV = normalize(normal); vec3 vV = normalize(vViewPosition);
  float fres = 1.0 - clamp(abs(dot(nV, vV)), 0.0, 1.0);
  outgoingLight += diffuseColor.rgb * pow(fres, 3.0) * uRim * 0.6; }
#include <opaque_fragment>`))},a.customProgramCacheKey=()=>je.low?"windtoon-v2-lite":"windtoon-v2",a}function W0(s=.5,e=.09,t=.12){let o=new Xe(e,s,1,3);o.translate(0,s/2,0);let i=o.attributes.position;for(let a=0;a<i.count;a++){let l=i.getY(a)/s;i.setX(a,i.getX(a)*(1-l*.92)),i.setZ(a,i.getZ(a)+l*l*t)}return o.computeVertexNormals(),o}function N0(s=0){let e=[];for(let u=0;u<10;u++){let f=u/10*Math.PI*2+s,p=.24+(u*37+Math.round(s*11))%10/10*.26,d=W0(p,.15,.12+u%3*.06);d.rotateZ(Math.cos(f)*.45),d.rotateX(Math.sin(f)*.35),d.rotateY(f),e.push(d)}let o=Le(e.map(u=>u.toNonIndexed()),!1),i=o.attributes.position,a=new Float32Array(i.count*3),n=new V(D.grassDeep),l=new V(D.grassMid),h=new V(D.grassTip),c=new V;for(let u=0;u<i.count;u++){let f=Ee.clamp(i.getY(u)/.55,0,1);f<.5?c.copy(n).lerp(l,f*2):c.copy(l).lerp(h,(f-.5)*2),a[u*3]=c.r,a[u*3+1]=c.g,a[u*3+2]=c.b}o.setAttribute("color",new Me(a,3)),o.deleteAttribute("uv"),o.computeVertexNormals();let r=o.attributes.normal;for(let u=0;u<r.count;u++)r.setY(u,r.getY(u)*.3+.9);return r.needsUpdate=!0,o}var O0=null;function En(s){let e=O0??=N0(.3);e.userData.persistent=!0;let t=bn({wind:.35,rim:.4}),o=new st(e,t,s.length),i=new $e,a=new tt,n=new j,l=new gt;return s.forEach((h,c)=>{l.set(0,c*2.399%(Math.PI*2),0),a.setFromEuler(l);let r=h.s??1;n.set(r,r*(.85+c*7%5*.08),r),i.compose(new j(h.x,h.y,h.z),a,n),o.setMatrixAt(c,i)}),o.instanceMatrix.needsUpdate=!0,o.castShadow=!1,o.receiveShadow=!0,o}function U0(){let s=[];for(let r=0;r<5;r++){let u=new be(.09,10,6);u.scale(1,.32,.62),u.translate(.1,0,0),u.rotateY(r/5*Math.PI*2),s.push(u)}let e=new be(.06,10,6);e.scale(1,.6,1),e.translate(0,.025,0);let t=new Ge(.014,.018,.5,5);t.translate(0,-.25,0);let o=new be(.06,8,5);o.scale(1.6,.25,.7),o.translate(.08,-.32,0),o.rotateY(.6);let i=[...s,e,t,o].map(r=>{let u=r.index?r.toNonIndexed():r;return u.deleteAttribute("uv"),u}),a=[],n=new V(1,1,1),l=new V(D.flowerYellow),h=new V(D.grassDeep);i.forEach((r,u)=>{let f=u<5?n:u===5?l:h,p=new Float32Array(r.attributes.position.count*3);for(let d=0;d<p.length;d+=3)p[d]=f.r,p[d+1]=f.g,p[d+2]=f.b;r.setAttribute("color",new Me(p,3))});let c=Le(i,!1);return c.translate(0,.5,0),c}var I0=null;function Mn(s,e=[D.flowerMagenta,D.flowerWhite,D.flowerYellow,D.flowerViolet,D.flowerOrange]){let t=I0??=U0();t.userData.persistent=!0;let o=bn({wind:.5,rim:.6,side:yo}),i=new st(t,o,s.length),a=new $e,n=new tt,l=new gt,h=new j,c=new V;return s.forEach((r,u)=>{l.set((u*13%7-3)*.05,u*1.7,(u*5%7-3)*.06),n.setFromEuler(l);let f=(r.s??1)*(.85+u*3%5*.08);h.set(f,f*(.8+u*11%7*.07),f),a.compose(new j(r.x,r.y,r.z),n,h),i.setMatrixAt(u,a),c.setHex(r.color??e[u%e.length]),i.setColorAt(u,c)}),o.onBeforeCompile=(r=>u=>{r(u),u.vertexShader=u.vertexShader.replace("#include <color_vertex>",`
vColor = vec4( 1.0 );
#ifdef USE_COLOR
  vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
  float isPetal = step(0.95, min(color.r, min(color.g, color.b)));
  vColor.rgb = mix(vColor.rgb, vColor.rgb * instanceColor.rgb, isPetal);
#endif`)})(o.onBeforeCompile),o.customProgramCacheKey=()=>je.low?"flower-v2-lite":"flower-v2",i.instanceMatrix.needsUpdate=!0,i.instanceColor.needsUpdate=!0,i.castShadow=!0,i.receiveShadow=!0,i}function Tn({count:s=70,area:e={x0:-16,x1:16,y0:0,y1:8,z0:-4,z1:5}}={}){let t=new Float32Array(s*3),o=new Float32Array(s);for(let l=0;l<s;l++)t[l*3]=e.x0+Math.random()*(e.x1-e.x0),t[l*3+1]=e.y0+Math.random()*(e.y1-e.y0),t[l*3+2]=e.z0+Math.random()*(e.z1-e.z0),o[l]=Math.random()*100;let i=new Ie;i.setAttribute("position",new Me(t,3)),i.setAttribute("seed",new Me(o,1));let a=new He({uniforms:{uTime:ze.uTime,uColor:{value:new V(16774832)},uPx:{value:1}},vertexShader:`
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
        gl_FragColor = vec4(uColor * (1.2 + cross), (a + cross*0.5) * vA); }`,transparent:!0,depthWrite:!1,blending:bt}),n=new xs(i,a);return n.frustumCulled=!1,{points:n,setPixelRatio:l=>{a.uniforms.uPx.value=l}}}var V0=`
uniform float uTime;
vec3 windOffset(vec3 wpos, float h, float strength) {
  float gust = smoothstep(0.55, 1.0, sin(uTime * 0.6 - wpos.x * 0.16 + wpos.z * 0.05) * 0.5 + 0.5);
  float w = sin(uTime * 1.6 + wpos.x * 0.7 + wpos.z * 0.35) * 0.5 + sin(uTime * 3.3 + wpos.x * 1.7 + wpos.y) * 0.2;
  float amt = (w + gust * 1.1) * strength * h * h;
  return vec3(amt, -abs(amt) * 0.3, amt * 0.4);
}`;function Ca({wind:s=.2,rim:e=.5,translucency:t=.35,tint:o=!0,side:i=Ze}={}){let a=new Eo({color:16777215,gradientMap:Uo(),vertexColors:!0,side:i});return a.onBeforeCompile=n=>{n.uniforms.uTime=ze.uTime,n.uniforms.uWind={value:s},n.uniforms.uSunDirView=ze.uSunDirView,n.uniforms.uRim={value:e},n.uniforms.uTrans={value:t},n.uniforms.uTransCol={value:new V(D.grassTip)},n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
${V0}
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
gl_Position = projectionMatrix * mvPosition;`),!je.low&&(n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
uniform vec3 uSunDirView; uniform float uRim; uniform float uTrans; uniform vec3 uTransCol;`).replace("#include <opaque_fragment>",`
{ vec3 nV = normalize(normal); vec3 vV = normalize(vViewPosition);
  float fres = 1.0 - clamp(abs(dot(nV, vV)), 0.0, 1.0);
  outgoingLight += diffuseColor.rgb * pow(fres, 3.0) * uRim * 0.6;
  // back-lit leaves glow golden-green when the sun is behind them (subsurface fake)
  float back = clamp(dot(-vV, uSunDirView), 0.0, 1.0);
  float thru = clamp(-dot(nV, uSunDirView) , 0.0, 1.0);
  outgoingLight += uTransCol * diffuseColor.rgb * (back * 0.6 + thru * 0.4) * uTrans; }
#include <opaque_fragment>`))},a.customProgramCacheKey=()=>je.low?"foliage-v2-lite":"foliage-v2",a}function Rn(s,e,t){let o=s.attributes.position,i=new Float32Array(o.count*3),a=e.map(l=>new V(l)),n=new V;for(let l=0;l<o.count;l++){let h=Ee.clamp(o.getY(l)/t,0,.999)*(a.length-1),c=Math.floor(h);n.copy(a[c]).lerp(a[c+1],h-c),i[l*3]=n.r,i[l*3+1]=n.g,i[l*3+2]=n.b}s.setAttribute("color",new Me(i,3))}function So(s){let e=s.index?s.toNonIndexed():s;for(let t of Object.keys(e.attributes))t!=="position"&&t!=="normal"&&e.deleteAttribute(t);return e}function j0(s=1,e=9){let t=[],o=[];for(let a=0;a<=e;a++){let n=a/e;o.push(new j(n*s,Math.sin(n*Math.PI*.85)*s*.42-n*n*s*.12,0))}for(let a=1;a<e;a++){let n=o[a],h=o[a+1].clone().sub(n).normalize(),r=.2*(1-a/e*.75)*s;for(let u of[-1,1]){let f=new Ie,p=new j(0,0,u),d=n.clone().addScaledVector(p,r).addScaledVector(h,r*.45).add(new j(0,-r*.25,0)),y=n.clone().addScaledVector(h,-r*.18),E=n.clone().addScaledVector(h,r*.3),g=n.clone().addScaledVector(p,r*.5).addScaledVector(h,r*.1).add(new j(0,r*.06,0)),v=[y,g,d,y,d,E,E,d,g];f.setAttribute("position",new _e(v.flatMap(m=>[m.x,m.y,m.z]),3)),f.computeVertexNormals(),t.push(f)}}let i=new bo(o);return t.push(So(new Oo(i,e,.018*s,4,!1))),Le(t.map(So),!1)}function Y0(s=9,e=.95){let t=[];for(let a=0;a<s;a++){let n=j0(e*(.8+a*37%10/45),9);n.rotateZ(.25+a*13%5*.06),n.rotateY(a/s*Math.PI*2+a%2*.2),t.push(n)}let o=Le(t,!1);Rn(o,[D.leafDark,D.grassMid,D.grassTop,D.grassTip],.55);let i=o.attributes.normal;for(let a=0;a<i.count;a++)i.setY(a,i.getY(a)*.4+.8);return o}function _a(s=5,e=1){let t=[];for(let i=0;i<s;i++){let a=e*(.75+i*7%5*.08),n=a*.55,l=8,h=[],c=[];for(let p=0;p<=l;p++){let d=p/l,y=Math.sin(Math.pow(d,.8)*Math.PI)*n*(d<.15?.7:1),E=Math.sin(d*Math.PI*.7)*a*.28-d*d*a*.2,g=d*a;for(let v of[-1,0,1])h.push(g,E+(v===0?.03*a:-.05*a*Math.abs(v)),v*y*.5)}for(let p=0;p<l;p++)for(let d=0;d<2;d++){let y=p*3+d,E=y+1,g=y+3,v=y+4;c.push(y,g,E,E,g,v)}let r=new Ie;r.setAttribute("position",new _e(h,3)),r.setIndex(c),r.computeVertexNormals();let u=new Ge(.018*e,.03*e,.55*e,5);u.translate(0,.27*e,0),u.rotateZ(-.35),r.translate(0,0,0),r.rotateZ(.5+i*3%4*.1),r.translate(.16*e,.5*e,0);let f=Le([So(r),So(u)],!1);f.rotateY(i/s*Math.PI*2+i*.4),t.push(f)}let o=Le(t,!1);return Rn(o,[D.leafDark,D.leafTeal,D.grassMid,D.grassTop],1.2*e),o}function Cn(s,e,{yawJitter:t=!0,tintVar:o=.12}={}){let i=new $e,a=new tt,n=new gt,l=new j,h=new V;e.forEach((c,r)=>{n.set((r*13%7-3)*.03,t?r*2.399:c.ry||0,(r*5%7-3)*.04),a.setFromEuler(n);let u=c.s??1;l.set(u,u*(.9+r*11%5*.05),u),i.compose(new j(c.x,c.y,c.z),a,l),s.setMatrixAt(r,i);let f=1-o/2+r*29%11/10*o;h.setRGB(f,f*(1+(r%3-1)*.03),f),c.dark&&h.multiplyScalar(c.dark),s.setColorAt(r,h)}),s.instanceMatrix.needsUpdate=!0,s.instanceColor&&(s.instanceColor.needsUpdate=!0)}var Sn=null,kn=null;function _n(s,e={}){(Sn??=Y0()).userData.persistent=!0;let t=new st(Sn,Ca({wind:.28,translucency:.4}),s.length);return Cn(t,s,e),t.castShadow=!0,t.receiveShadow=!0,t}function An(s,e={}){(kn??=_a(5,1)).userData.persistent=!0;let t=new st(kn,Ca({wind:.16,translucency:.5,rim:.55}),s.length);return Cn(t,s,e),t.castShadow=!0,t.receiveShadow=!0,t}function Hn(s){let e=[],t=new be(.07,6,4);t.scale(1.4,.25,.8),s.forEach((f,p)=>{let d=f.len??2,y=[],E=8;for(let m=0;m<=E;m++){let b=m/E;y.push(new j(f.x+Math.sin(b*3+p)*.12,f.y-b*d,f.z+Math.cos(b*2+p)*.06))}let g=new bo(y),v=So(new Oo(g,10,.03,4,!1));e.push(v);for(let m=1;m<9;m++){let b=m/9,x=g.getPoint(b),H=t.clone();H.rotateZ((m%2?1:-1)*.6),H.rotateY(m*1.3+p),H.translate(x.x+(m%2?.07:-.07),x.y,x.z+.03),e.push(So(H))}});let o=Le(e,!1),i=o.attributes.position,a=new Float32Array(i.count*3),n=new V(D.leafDark),l=new V(D.grassTop),h=new V;for(let f=0;f<i.count;f++){let p=f*7%13/13;h.copy(n).lerp(l,.35+p*.5),a[f*3]=h.r,a[f*3+1]=h.g,a[f*3+2]=h.b}o.setAttribute("color",new Me(a,3));let c=Ca({wind:0,translucency:.3}),r=c.onBeforeCompile;c.onBeforeCompile=f=>{r(f),f.vertexShader=f.vertexShader.replace("mvPosition = modelViewMatrix * mvPosition;",`
  mvPosition.x += sin(uTime * 1.3 + mvPosition.x * 0.8) * 0.06 * clamp(-mvPosition.y * 0.0 + 1.0, 0.0, 1.0);
  mvPosition = modelViewMatrix * mvPosition;`)},c.customProgramCacheKey=()=>je.low?"vines-v2-lite":"vines-v2";let u=new we(o,c);return u.castShadow=!0,u}function zn(s=6,e={x0:-10,x1:10,y0:1,y1:5,z0:-2,z1:3}){let t=new Xe(.22,.18);t.translate(.11,0,0);let o=new He({uniforms:{uA:{value:new V(2078975)},uB:{value:new V(666250)}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`uniform vec3 uA; uniform vec3 uB; varying vec2 vUv;
      void main(){ vec2 p = vUv - vec2(0.0, 0.5); float r = length(p * vec2(1.0, 1.3));
        if (r > 0.62) discard; vec3 c = mix(uA, uB, smoothstep(0.25, 0.6, r)); c = mix(c, vec3(0.05), smoothstep(0.52, 0.6, r));
        gl_FragColor = vec4(c, 1.0);
        #include <colorspace_fragment>
      }`,side:Ze}),i=[],a=new Fe;for(let l=0;l<s;l++){let h=new Fe,c=new we(t,o),r=new we(t,o);r.scale.x=-1,h.add(c,r),a.add(h),i.push({b:h,l:c,r,ph:l*1.7,cx:Ee.lerp(e.x0,e.x1,(l+.5)/s),cy:Ee.lerp(e.y0,e.y1,l*37%10/10),cz:Ee.lerp(e.z0,e.z1,l*53%10/10)})}function n(l){for(let h of i){let c=l*.5+h.ph;h.b.position.set(h.cx+Math.sin(c)*1.6,h.cy+Math.sin(c*2.3)*.5,h.cz+Math.cos(c*.9)*.8),h.b.rotation.y=Math.atan2(Math.cos(c)*1.6,-Math.sin(c*.9)*.8);let r=Math.sin(l*16+h.ph*3)*1.1;h.l.rotation.y=r,h.r.rotation.y=-r,h.b.rotation.x=-.4}}return{group:a,update:n}}var Aa="/assets/game/";function Ln(s){Aa=s.endsWith("/")?s:`${s}/`}function Io(){return Aa}function Pn(s){return`${Aa}models/${s}.glb`}function Hs(s,e){return s.setMeshoptDecoder&&!s.meshoptDecoder&&s.setMeshoptDecoder(rn),s.loadAsync(Pn(e))}async function Gn(s,e){let t=await fetch(e);if(!t.ok)throw new Error(`${t.status} ${e}`);return URL.createObjectURL(await t.blob())}var za=["env_canopy_wall_a","env_canopy_wall_b","env_canopy_far","env_liana_curtain","env_liana_curtain_b","env_understory_trees","env_fern_cluster_bg","env_palm_cluster","env_fg_leaves","env_fg_leaves_b","env_fg_leaves_c","env_fg_hang","env_shore_plants","env_island_mid","env_giant_trunk","env_strangler_fig","env_snag","env_temple_far","env_ruin_wall_mid","env_rocks_shore","env_cliff_falls","env_cliff_falls_lo","env_temple_ruin","env_ruin_gate","env_ruin_arch"],Vo=new Map,zs=new Map,K0=new Ts;function Dn(s,e){if(!s||s.array instanceof Float32Array)return s;let t=new Float32Array(s.count*e);for(let o=0;o<s.count;o++)t[o*e]=s.getX(o),e>1&&(t[o*e+1]=s.getY(o)),e>2&&(t[o*e+2]=s.getZ(o));return new Me(t,e)}function $0(s,e){let t=[];return e.scene.updateMatrixWorld(!0),e.scene.traverse(o=>{if(!o.isMesh)return;let i=o.geometry.clone();if(i.setAttribute("position",Dn(i.attributes.position,3)),i.attributes.normal&&i.setAttribute("normal",Dn(i.attributes.normal,3)),i.applyMatrix4(o.matrixWorld),i.attributes.normal){let a=i.attributes.normal,n=new j;for(let l=0;l<a.count;l++)n.fromBufferAttribute(a,l).normalize(),a.setXYZ(l,n.x,n.y,n.z)}i.computeBoundingBox(),i.computeBoundingSphere(),t.push({name:o.name,geometry:i,leaves:/Leaves$/.test(o.name)})}),t}async function Fn(s=za){await Promise.all(s.map(t=>{if(Vo.has(t))return null;if(zs.has(t))return zs.get(t);let o=Hs(K0,t).then(i=>Vo.set(t,$0(t,i))).catch(i=>{console.warn(`[env] missing ${t}`,i?.message??i),Vo.set(t,[])}).finally(()=>zs.delete(t));return zs.set(t,o),o}));let e=new Map;for(let t of s)e.set(t,Vo.get(t)??[]);return e}function jo(s){return Vo.get(s)??[]}var Ha=new Map;function Bn(s="high"){let e=s==="low"?"lo":"hi";if(Ha.has(e))return Ha.get(e);let t=`${Io()}textures/${s==="low"?"env_leaves_lo":"env_leaves"}.webp`,i=Gn(`textures/${s==="low"?"env_leaves_lo":"env_leaves"}.webp`,t).then(a=>new Zi().loadAsync(a).finally(()=>URL.revokeObjectURL(a))).then(a=>(a.flipY=!1,a.colorSpace=Oi,a.anisotropy=s==="high"?4:2,a.generateMipmaps=!0,a.minFilter=Wi,a.magFilter=Fo,a.needsUpdate=!0,a)).catch(a=>(console.warn("[env] leaf atlas missing",a?.message??a),null));return Ha.set(e,i),i}var Ls={uBackSunView:{value:new j(-.4,.5,-.75)},uWind:{value:1}};function Ps(s={}){let e=s.mul instanceof V?s.mul:new V().setScalar(s.mul??1);return{uGradeSat:{value:s.sat??1},uGradeMul:{value:e},uGradeLift:{value:new V(s.liftColor??D.fog).multiplyScalar(s.lift??0)},uMistColor:{value:new V(s.mistColor??D.fog)},uMist:{value:new j(s.mist??0,s.mistY?.[0]??-3,s.mistY?.[1]??4)},uKiss:{value:new Pe(s.kiss??.3,s.cool??.35)},uKissCol:{value:new j(1,.72,.32)},uCoolTint:{value:new j(.62,.86,.92)}}}var q0={uKissCol:{value:new j(1,.72,.32)},uCoolTint:{value:new j(.62,.86,.92)}},X0=`
uniform float uGradeSat; uniform vec3 uGradeMul; uniform vec3 uGradeLift; uniform vec3 uMistColor; uniform vec3 uMist;
uniform vec2 uKiss; uniform vec3 uKissCol; uniform vec3 uCoolTint;
varying float vEnvY;`,J0=`
{
  float l = dot(gl_FragColor.rgb, vec3(0.2126, 0.7152, 0.0722));
  gl_FragColor.rgb = mix(vec3(l), gl_FragColor.rgb, uGradeSat) * uGradeMul + uGradeLift;
  float m = uMist.x * (1.0 - smoothstep(uMist.y, uMist.z, vEnvY));
  gl_FragColor.rgb = mix(gl_FragColor.rgb, uMistColor, m);
}`,Z0=`
uniform float uTime; uniform float uWind; uniform vec4 uSway; // amp, heightRef, flutter, y0
varying float vEnvY;
vec4 envWorld(vec3 p) {
#ifdef USE_INSTANCING
  return modelMatrix * instanceMatrix * vec4(p, 1.0);
#else
  return modelMatrix * vec4(p, 1.0);
#endif
}`;function Wn(s,e,{sway:t=null}={}){Object.assign(s.uniforms,q0,e),s.uniforms.uTime=ze.uTime,s.uniforms.uWind=Ls.uWind,s.uniforms.uBackSunView=Ls.uBackSunView,s.uniforms.uSway={value:new Rt(t?.amp??0,t?.h??10,t?.flutter??0,t?.y0??0)},s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
${Z0}`).replace("#include <begin_vertex>",`#include <begin_vertex>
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
${X0}
uniform vec3 uBackSunView;`).replace("#include <color_fragment>",`
#if defined( USE_COLOR_ALPHA )
  diffuseColor.rgb *= vColor.rgb; float envExpo = vColor.a < 0.03 ? 0.3 : vColor.a;
#elif defined( USE_COLOR )
  diffuseColor.rgb *= vColor; float envExpo = 0.5;
#else
  float envExpo = 0.5;
#endif`).replace("#include <tonemapping_fragment>",`${J0}
#include <tonemapping_fragment>`)}function Nn(s,{rim:e=.45,sheen:t=.12,sway:o=null,key:i=""}={}){let a=Be({vertexColors:!0,rim:e,sheen:t}),n=a.onBeforeCompile;a.onBeforeCompile=(h,c)=>{n(h,c),Wn(h,s,{sway:o})};let l=a.customProgramCacheKey;return a.customProgramCacheKey=()=>`${l()}-envsolid`,a.userData.grade=s,a}function On(s,e={}){let t=Be({vertexColors:!0,rim:e.rim??.6,sheen:.1,map:e.map,side:Ze});t.alphaTest=e.alphaTest??.45,t.alphaToCoverage=!!globalThis.__ENV_A2C,t.defines={ENV_LEAVES:""};let o=e.trans??.35,i=t.onBeforeCompile;t.onBeforeCompile=(n,l)=>{i(n,l),Wn(n,s,{sway:e.sway}),n.uniforms.uTrans={value:o},n.uniforms.uTransColor={value:new V(D.grassTip).lerp(new V(D.sunGlow),.35)},n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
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
#endif`).replace("#include <normal_fragment_begin>",Ct.normal_fragment_begin.replace(/normal \*= faceDirection;/,"")).replace("#include <opaque_fragment>",`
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
#include <opaque_fragment>`)};let a=t.customProgramCacheKey;return t.customProgramCacheKey=()=>`${a()}-envleaf`,t.userData.grade=s,t}function Vn(s){let e=s>>>0||1;return()=>(e=e*1664525+1013904223>>>0)/4294967296}var La=(s,e,t)=>s+(e-s)*t,Q0={env_canopy_wall_a:{amp:.16,h:22,flutter:.03},env_canopy_wall_b:{amp:.16,h:22,flutter:.03},env_canopy_far:{amp:.1,h:25,flutter:0},env_liana_curtain:{amp:.35,h:-14,flutter:.04,y0:0},env_liana_curtain_b:{amp:.35,h:-14,flutter:.04,y0:0},env_understory_trees:{amp:.1,h:9,flutter:.03},env_fern_cluster_bg:{amp:.08,h:2.5,flutter:.03},env_palm_cluster:{amp:.25,h:11,flutter:.04},env_fg_leaves:{amp:.1,h:4,flutter:.02},env_fg_leaves_b:{amp:.1,h:4,flutter:.02},env_fg_leaves_c:{amp:.1,h:4,flutter:.02},env_fg_hang:{amp:.12,h:-5,flutter:.02,y0:0},env_shore_plants:{amp:.07,h:2.5,flutter:.02},env_island_mid:{amp:.06,h:5,flutter:.02},env_giant_trunk:{amp:.05,h:30,flutter:.02},env_strangler_fig:{amp:.05,h:30,flutter:.02},env_snag:{amp:.03,h:20,flutter:.02},env_ruin_wall_mid:{amp:.04,h:8,flutter:.02},env_cliff_falls:{amp:.05,h:26,flutter:.02},env_temple_far:{amp:0,h:20,flutter:0}},Gs={fg:{sat:.62,mul:.6,lift:.012,mist:0,kiss:.1,cool:.45},shore:{sat:.95,mul:.78,lift:0,mist:.1,mistY:[-3.4,-1.5],kiss:.25,cool:.4},near:{sat:.72,mul:.5,lift:0,mist:.12,mistY:[-3.4,-.5],kiss:.35,cool:.4},mid:{sat:.65,mul:.52,lift:.02,mist:.28,mistY:[-3.2,2.5],kiss:.35,cool:.45},back:{sat:.6,mul:.56,lift:.03,mist:.32,mistY:[-3,5],kiss:.4,cool:.4},far:{sat:.55,mul:.52,lift:.04,mist:.28,mistY:[-3,7],kiss:.35,cool:.35},landmark:{sat:.4,mul:.3,lift:0,mist:.08,mistY:[-3,4],kiss:.2,cool:.2},midlow:{sat:.9,mul:.36,lift:0,mist:0,mistY:[-3.2,-1],kiss:.4,cool:.5},landmarkMid:{sat:.35,mul:.4,lift:.015,mist:.1,mistY:[-3,3],kiss:.25,cool:.3},cliff:{sat:.62,mul:.48,lift:0,mist:.18,mistY:[-3,3],kiss:.4,cool:.45},palmNear:{sat:.5,mul:.44,lift:0,mist:.12,mistY:[-3.4,-.5],kiss:.22,cool:.45},palmMidlow:{sat:.62,mul:.34,lift:0,mist:0,mistY:[-3.2,-1],kiss:.25,cool:.5}},el={"1-1":[{asset:"env_strangler_fig",x:97.3,z:-22.5,s:.62,ry:2.4}]},tl={env_ruin_gate:1.55,env_ruin_arch:1.6},ol={low:{far:.5,back:1,mid:.5,midlow:1,palmMidlow:.7,near:.6,palmNear:.6,shore:.4,fg:1},med:{far:.85,back:1,mid:.95,near:1,shore:1,fg:1},high:{}},Yo={env_canopy_wall_a:{to:"env_canopy_far",sx:.85,sy:.9},env_canopy_wall_b:{to:"env_canopy_far",sx:.85,sy:.95},env_cliff_falls:{to:"env_cliff_falls_lo",sx:1,sy:1,tiers:["low"]}},sl={low:new Set(["back","mid","near","cliff"]),med:new Set(["back"]),high:new Set},Ga=class{constructor(e,{grade:t,chunk:o=0,atlas:i,tier:a,mat:n={},vault:l=null}){this.name=e,this.vault=l,this.tier=a,this.keep=ol[a]?.[e]??1,this.thin=Vn(e.length*977+31),this.grade=Ps(t),this.chunk=o,this.atlas=i,this.matOpts=n,this.items=new Map,this.mats=new Map}place(e,t,o,i,a={}){if(this.vault?.(t,i))return!1;if(sl[this.tier]?.has(this.name)&&Yo[e]&&(!Yo[e].tiers||Yo[e].tiers.includes(this.tier))&&jo(Yo[e].to).length){let c=Yo[e];a={...a,sx:(a.sx??a.s??1)*c.sx,sy:(a.sy??a.s??1)*c.sy,sz:a.sz??a.s??1},e=c.to}if(!jo(e).length||this.keep<1&&!a.landmark&&this.thin()>this.keep)return!1;let n=a.s??1,l=new $e().compose(new j(t,o,i),new tt().setFromEuler(new gt(a.rx??0,a.ry??0,a.rz??0,"ZYX")),new j(a.sx??n,a.sy??n,a.sz??n)),h=new V().setScalar(a.tint??1);return a.hue&&h.multiply(new V(a.hue)),this.items.has(e)||this.items.set(e,[]),this.items.get(e).push({m:l,c:h,x:t}),!0}material(e,t){let o=`${e}|${t}`;if(!this.mats.has(o)){let i=Q0[e],a=this.matOpts,n=t?On(this.grade,{map:this.atlas,sway:i,trans:a.trans??.4,rim:a.rim??.6}):Nn(this.grade,{sway:e==="env_liana_curtain"?i:null,rim:a.solidRim??.45});this.mats.set(o,n)}return this.mats.get(o)}build(e,t){for(let[o,i]of this.items){let a=jo(o),n=new Map;for(let l of i){let h=this.chunk?Math.floor((l.x+this.chunk/2)/this.chunk):0;n.has(h)||n.set(h,[]),n.get(h).push(l)}for(let l of a)if(!(l.leaves&&!this.atlas))for(let[,h]of n){let c=new st(l.geometry,this.material(o,l.leaves),h.length);h.forEach((f,p)=>{c.setMatrixAt(p,f.m),c.setColorAt(p,f.c)}),c.instanceMatrix.needsUpdate=!0,c.instanceColor&&(c.instanceColor.needsUpdate=!0),c.computeBoundingBox(),c.computeBoundingSphere(),c.castShadow=!1,c.receiveShadow=!1,c.name=`env:${this.name}:${o}:${l.name}`,e.add(c);let r=(l.geometry.index?l.geometry.index.count:l.geometry.attributes.position.count)/3*h.length;t.meshes++,t.instances+=h.length,t.tris+=r,t.perLayer[this.name]=(t.perLayer[this.name]??0)+r;let u=`${this.name}:${o.replace("env_","")}`;t.perAsset[u]=(t.perAsset[u]??0)+r}}}};function al(s){let e=s.width??s.map.w,t=Wt(s.map,1),o=t.filter(f=>f.yBottom===0).map(f=>({x0:f.x0,x1:f.x1,top:f.yTop})).sort((f,p)=>f.x0-p.x0),i=[],a=-30;for(let f of o)f.x0>a+.5&&i.push({x0:a,x1:f.x0}),a=Math.max(a,f.x1);a<e+30&&i.push({x0:a,x1:e+30});let n=f=>{for(let p of o)if(f>=p.x0&&f<=p.x1)return p.top;return null},l=new Float32Array(e);for(let f=0;f<e;f++)for(let p=s.map.h-1;p>=0;p--)if(s.map.get(f,p)!==0){l[f]=p+1;break}let h=[];for(let f=0;f<e;f++){let p=[];for(let d=0;d<s.map.h;d++)s.map.get(f,d)!==0&&s.map.get(f,d+1)===0&&p.push(d+1);h.push(p)}let c=(f,p)=>{let d=new Set;for(let y=Math.max(0,Math.floor(f-p));y<=Math.min(e-1,Math.ceil(f+p));y++)for(let E of h[y])d.add(E);return[...d]},r=(f,p=9)=>{let d=3;for(let y=Math.max(0,Math.floor(f-p));y<=Math.min(e-1,Math.ceil(f+p));y++)d=Math.max(d,l[y]);return d},u=[];for(let f of[...t,...Wt(s.map,De.STONE)]){let p=Math.min(n(f.x0-.5)??-9,n(f.x1+.5)??-9);(f.yTop>p+.5||f.yBottom>0)&&u.push(f.x0,f.x1)}return{W:e,rects:t,ground:o,pits:i,groundTop:n,skyline:r,floorsNear:c,edges:u}}function il(s,e){let t=16.5-s,o=Math.max(e?.aspect??1.78,1.78);return Math.tan(Ee.degToRad((e?.fov??33)/2))*t*o}function St(s,e,t,{step:o=[8,14],gap:i=.15,gapLen:a=[8,16],cluster:n=.25,clusterStep:l=[2,4]}={}){let h=[],c=e+s()*o[0];for(;c<t;){if(s()<i){c+=La(a[0],a[1],s());continue}if(h.push(c),s()<n){c+=La(l[0],l[1],s());continue}c+=La(o[0],o[1],s())}return h}function Un(s,{bw:e=1.15,bh:t=.62,wob:o=0,tag:i="ruincourse"}={}){if(s.userData.coursed)return;s.userData.coursed=!0;let a=h=>h.toFixed(3),n=s.onBeforeCompile;s.onBeforeCompile=(h,c)=>{n(h,c),h.vertexShader=h.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vRuinW;`).replace("vEnvY = envWorld(transformed).y;","vEnvY = envWorld(transformed).y; vRuinW = envWorld(transformed).xyz;"),h.fragmentShader=h.fragmentShader.replace("#include <common>",`#include <common>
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
  }`)};let l=s.customProgramCacheKey;s.customProgramCacheKey=()=>`${l()}-${i}`}var eo=(s,e,t)=>t+(s-t)*16.5/(16.5-e),Pa=(s,e,t)=>t+(s-t)*16.5/(16.5-e),In=2.9+2.2;async function jn({scene:s,level:e,camera:t,tier:o="high",waterY:i=-3.2,vault:a=null}){let n=o==="low",l=e.def?.biome==="canopy",h=new Set((e.def?.props??[]).map(k=>k.name)),c=za.filter(k=>(k==="env_cliff_falls"?!n:k==="env_cliff_falls_lo"?n:k==="env_ruin_gate"||k==="env_ruin_arch"?h.has(k):!0)&&(k.includes("cliff_falls")?e.def?.waterfalls?.length:!0)),[r]=await Promise.all([Bn(o),Fn(c)]),u=new Fe;u.name="env-layers";let f=al(e),p=f.W,d=(e.def?.seed??1771)*7+13,y=k=>Vn(d+k*1013),E={},g={circles:[],boxes:[]},v=[],m=(k,P,Y=0,J={})=>E[k]=new Ga(k,{grade:Gs[P??k],chunk:Y,atlas:r,tier:o,mat:J,vault:a}),b=k=>{let P=il(k,t)+6;return[-P,p+P]},x=i,H=[],M=(e.def?.waterfalls??[]).map(k=>({x:k.x,z:k.z??-55,h:k.h??24,w:k.w??4})),A=(k,P,Y=6)=>M.some(J=>{let ue=16.5-J.z,re=16.5-P;return Math.abs(k-J.x)/re<(J.h*.45+Y)/ue}),F=(e.def?.props??[]).find(k=>k.name==="temple_stepped"),L=[{x:F?Math.min(F.x-12,p-2):p*.86,z:-104,s:1.25,ry:-.1,sun:!0},{x:p*.33,z:-100,s:1.35,ry:.18,sink:-2.2,twin:!0,asset:"env_temple_ruin"}],U=e.def?.id;U==="camp"&&L.splice(1,1);let G=L.map(k=>({...k})),K=0,te=k=>U==="camp"&&k>8&&k<44,C=k=>te(k)&&K++%3!==2;U==="1-3"&&(L[0].gx=L[0].x,L[0].s*=.7,L[0].x-=50,L[0].ry=.2);for(let k of[...L,...G])k.T=21*k.s*Math.abs(k.sx??1);let O=(k,P,Y)=>G.some(J=>[-8,0,8].some(ue=>{let re=J.x+ue,S=16.5-P,w=16.5-J.z,T=(k-Y/2-re)/S,_=(k+Y/2-re)/S,R=(J.x-J.T-re)/w,W=(J.x+J.T-re)/w;return _>R&&T<W}));for(let k of L)v.push({x:(k.gx??k.x)+2,z:-26,w:6,landmark:!0});let B=[],oe=[],ae=(k,P,Y=6)=>B.every(J=>{let ue=(k+J.x)/2;return Math.abs(eo(k,P,ue)-eo(J.x,J.z,ue))>=Y}),he=(k,P,Y,J)=>{let ue=f.floorsNear(k,12),re=null,S=-1;for(let w=J;w>=J-6;w-=.25){let T=1/0;for(let _ of[-8,0,8]){let R=f.groundTop(k+_)??3,W=Pa(w+Y,P,R+2.9+2.2);for(let N of ue)T=Math.min(T,Math.abs(W-N))}if(T>=1.5)return w;T>S&&(S=T,re=w)}return S>=.9?re:null},ne=(k,P,Y)=>[-4,0,4].some(J=>{let ue=f.groundTop(k+J);if(ue===null)return!1;let re=Pa(Y,P,ue+In);return re>ue+.8&&re<ue+4.2}),de=(k,P,Y)=>{for(let J=Math.floor(k-14);J<=k+14;J+=1){let ue=f.groundTop(J+.5)??3;for(let re of f.floorsNear(J+.5,.4)){if(re<ue+2)continue;let S=eo(k,P,J+.5),w=Pa(Y,P,re+In);if(Math.abs(S-J-.5)<6&&w>ue&&w<re+3)return!0}}return!1};{let k=y(1),P=m("landmark","landmark",0,{trans:.1,rim:.2,solidRim:.15});for(let w of L)P.place(w.asset??"env_temple_far",w.x,x-3.2-(w.sink??0),w.z,{s:w.s,sx:w.s*(w.sx??1),sy:w.s*(w.sy??1),ry:w.ry,landmark:!0});let Y=m("farShore","back",120,{trans:.3,rim:.4,solidRim:.3}),J=y(8);for(let w of G.filter(T=>T.sun))for(let T=-w.T*1.1;T<=w.T*1.1;T+=5+J()*5){let _=-78-J()*12,R=1.6+J()*1.4;Y.place("env_fern_cluster_bg",w.x+T,x-.5-J()*.4,_,{s:R,sx:R*(1.3+J()*.8)*(J()<.5?-1:1),sy:R*(.45+J()*.35),ry:(J()-.5)*.6,landmark:!0}),J()<.45&&Y.place("env_rocks_shore",w.x+T+2+J()*2,x-.3,_+2,{s:1.5+J()*1.5,sy:1+J()*.8,ry:J()*6.28,landmark:!0})}let ue=m("far","far",140,{trans:.2,rim:.4}),[re,S]=b(-112);for(let w of St(k,re,S,{step:[30,44],gap:.12,gapLen:[10,18],cluster:.2,clusterStep:[10,14]})){let T=.95+k()*.45,_=-110-k()*16;if(O(w,_,40*T*.6)){ue.place("env_canopy_far",w,x-1.5-9*T,-106+k()*3,{sx:T,sy:T*.85,sz:T,ry:(k()-.5)*.4});continue}ue.place("env_canopy_far",w,x-1.5-k()*3,_,{sx:T*(.8+k()*.4),sy:T*(.7+k()*.6),sz:T,ry:(k()<.35?Math.PI:0)+(k()-.5)*.4,tint:.92+k()*.16})}}{let k=y(2),P=m("back","back",100,{trans:.35,rim:.55}),Y=m("cliff","cliff",100,{trans:.3,rim:.5,solidRim:.35});for(let S of M){let w=S.h/26;Y.place("env_cliff_falls",S.x,x-.5,S.z,{s:w,ry:(k()-.5)*.1,landmark:!0}),H.push({x:S.x,y:x-.5+S.h,z:S.z+1.6*w,w:S.w,h:S.h-.5}),g.boxes.push({x0:S.x-12*w,z0:S.z-5*w,x1:S.x+12*w,z1:S.z+4.5*w})}let[J,ue]=b(-62),re=0;for(let S of St(k,J,ue,{step:[16,26],gap:.18,gapLen:[8,16],cluster:.15,clusterStep:[7,10]})){let w=-58-k()*14,T=.66+k()*.2,_=M.find($=>Math.abs(S-$.x)<$.h*.6);_&&(w=Math.min(w,_.z-6));let R=re++%2?"env_canopy_wall_a":"env_canopy_wall_b";if(O(S,w,36*T)){P.place("env_fern_cluster_bg",S,x-.3,w+6,{s:1.2+k()*.4,sx:(1.2+k()*.4)*(k()<.5?-1:1),ry:(k()-.5)*.6});continue}let W=k()<.4,N=W?1.15+k()*.35:.6+k()*.35;P.place(R,S,x-.8-k()*1.6-(W?0:2.5),w,{sx:T*(.8+k()*.4),sy:T*N,sz:T,ry:(k()<.4?Math.PI:0)+(k()-.5)*.3,tint:.94+k()*.12})}}{let k=y(3),P=m("mid","mid",60,{trans:.4,rim:.6}),[Y,J]=b(-30),ue=m("midlow","midlow",60,{trans:.1,rim:.55}),re=m("islandMidlow","palmMidlow",60,{trans:.1,rim:.45}),S=m("palmMidlow","palmMidlow",60,{trans:.1,rim:.45}),w=0;for(let R of St(k,Y,J,{step:[6,22],gap:.33,gapLen:[8,16],cluster:.15,clusterStep:[3,6]})){let W=-26-k()*12,N=.6+k()*1,$=k(),Q=w++%7===3?"env_strangler_fig":$<.14?"env_snag":$<.26?"env_palm_cluster":"env_giant_trunk",ie=k()<.4,se={env_palm_cluster:9,env_strangler_fig:7,env_snag:4,env_giant_trunk:ie?7:5}[Q]*N;if(O(R,W,se)||A(R,W,1))continue;let le=k()<.3?(k()-.5)*.28:0;if(Q==="env_giant_trunk"){let pe=ie?.55+k()*.2:.38+k()*.1,ce=ie?.8+k()*.25:.5+k()*.25;P.place(Q,R,x-.4,W,{sx:pe*ce,sy:pe*(ie?1+k()*.3:1.3+k()*.3),sz:pe*ce,ry:k()*6.28,rz:ie?le*.4:le}),g.circles.push({x:R,z:W,r:3*pe*ce}),B.push({x:R+2*pe,z:W})}else if(Q==="env_strangler_fig"){let pe=(k()<.5?.55:.36)+k()*.12;P.place(Q,R,x-.4,W,{s:pe,sy:pe*(1+k()*.2),ry:(k()-.5)*.8,rz:le*.5}),g.circles.push({x:R,z:W,r:3.2*pe}),B.push({x:R,z:W})}else if(Q==="env_snag"){let pe=.5*N;P.place(Q,R,x-.3,W,{s:pe,ry:k()*6.28,rz:le}),g.circles.push({x:R,z:W,r:1.6*pe})}else{let pe=.62*N,ce=-16-k()*4;if(ne(R,ce,x-.2+12.8*pe)&&(pe=Math.max(pe,1),ne(R,ce,x-.2+12.8*pe)))continue;if(de(R,ce,x-.2+12.8*pe)){k();continue}let me=(k()-.5)*1.2;if(C(R))continue;S.place(Q,R,x-.2,te(R)?ce*1.2:ce,{s:pe,ry:me}),g.circles.push({x:R,z:te(R)?ce*1.2:ce,r:2.2*pe})}}{let R=y(7);for(let W of St(R,Y,J,{step:[12,24],gap:.25,gapLen:[8,14],cluster:.1,clusterStep:[8,10]})){let N=-23-R()*7,$=.75+R()*.5;if(O(W,N,15*$)||A(W,N,2))continue;let Q={s:$,sx:$*(R()<.5?-1:1),sy:$*(.85+R()*.35),ry:(R()-.5)*.5};if(C(W))continue;P.place("env_understory_trees",W,x-.2,te(W)?N*1.2:N,Q);let ie=te(W)?N*1.2:N;g.circles.push({x:W-3.8*$,z:ie,r:2.4*$},{x:W+3.6*$,z:ie,r:2*$})}}for(let R of el[e.def?.id]??[])P.place(R.asset,R.x,x-.4,R.z,{s:R.s,ry:R.ry,landmark:!0}),g.circles.push({x:R.x,z:R.z,r:3.4*R.s}),B.push({x:R.x,z:R.z});let T=[];for(let R of St(k,Y,J,{step:[15,24],gap:.3,gapLen:[8,14],cluster:.1,clusterStep:[5,7]})){let W=.8+k()*.55,N=-24-k()*12;if(n||O(R,N,12*W))continue;let $=ae(R,N)?"env_liana_curtain":"env_liana_curtain_b";$==="env_liana_curtain"&&B.push({x:R,z:N});let Q=Math.max(14.8,f.skyline(R,12)+9)-1.5+k()*5,ie={sx:W*(.8+k()*.5)*(k()<.5?-1:1),sy:W*(.8+k()*.5),sz:W,ry:(k()-.5)*.7,rz:(k()-.5)*.12};l||P.place($,R,Q,N,ie),T.push([R-7*W,R+7*W])}T.sort((R,W)=>R[0]-W[0]);for(let R=0;R+1<T.length;R++){let W=T[R][1],N=T[R+1][0];N-W>2.5&&!v.some($=>Math.abs($.x-(W+N)/2)<6)&&v.push({x:(W+N)/2,z:-26,w:Math.min(6,1.5+(N-W)*.4)})}let _=Y+k()*10;for(;_<J;){let R=-15.5-k()*4.5;if(!A(_,R,-2)){let W=.8+k()*.5,N=x+.05+7.8*W,$=O(_,R,4*W)||ne(_+1.5*W,R,N);$||de(_+1.5*W,R,N)||de(_-1.5*W,R,N)?($||k(),ue.place("env_fern_cluster_bg",_,x-.1,R,{s:W*1.15,sx:W*1.5,ry:(k()-.5)*.5,landmark:!0})):re.place("env_island_mid",_,x+.05,R,{s:W,sx:W*(k()<.5?-1:1),ry:(k()-.5)*.5,landmark:!0}),g.circles.push({x:_,z:R,r:4.5*W})}k()<.4&&ue.place("env_fern_cluster_bg",_+6+k()*5,x-.1,-15-k()*4.5,{s:.8+k()*.4,ry:(k()-.5)*.8}),_+=15+k()*10}for(let R of St(k,Y+30,J,{step:[70,110],gap:0,cluster:0})){let W=-33-k()*4;if(n||A(R,W,0)||O(R,W,12))continue;let N=.9+k()*.2,$=he(R,W,8*N,x-2.2);$!==null&&(P.place("env_ruin_wall_mid",R,$,W,{s:N,ry:(k()-.5)*.3}),oe.push(`wall@${R.toFixed(0)},${$.toFixed(1)},${W.toFixed(0)}`),g.boxes.push({x0:R-7*N,z0:W-1*N,x1:R+7*N,z1:W+2*N}))}}{let k=y(4),P=m("near","near",50,{trans:.4,rim:.6}),Y=m("palmNear","palmNear",50,{trans:.3,rim:.45}),[J,ue]=b(-13),re=[],S=(w,T,_)=>{let R=1/0;for(let W of[-8,-4,0,4,8]){let N=w+W,$=eo(w-_,T,N),Q=eo(w+_,T,N);for(let ie of f.edges)R=Math.min(R,Math.abs($-ie),Math.abs(Q-ie))}return R};for(let w of St(k,J+4,ue,{step:[28,44],gap:.05,cluster:0})){let T=-11.5-k()*3;if(O(w,T,5))continue;let _=k()<.3,R=_?.55+k()*.1:.58+k()*.14,W=w,N=-1;for(let Q of[0,1,-1,2,-2,3,-3,4,-4,5,-5,6,-6,7,-7]){let ie=S(w+Q,T,1.8*R);if(ie>=.5){W=w+Q;break}ie>N&&(N=ie,W=w+Q)}let $=k()*6.28;e.def?.biome!=="gorge"&&(P.place(_?"env_strangler_fig":"env_giant_trunk",W,x-.3,T,{s:R,ry:$}),g.circles.push({x:W,z:T,r:(_?3.4:3.6)*R}),re.push(W),B.push({x:W,z:T}))}!O(-4.5,-8,6)&&e.def?.biome!=="gorge"&&(P.place("env_giant_trunk",-4.2,x-.3,-7.6,{s:.66,ry:2.2,landmark:!0}),g.circles.push({x:-4.2,z:-7.6,r:3.6*.66}),B.push({x:-4.2,z:-7.6}));for(let w of e.def?.props??[]){if(!w.name?.startsWith("env_")||!jo(w.name).length)continue;if((w.z>-9?E.shore??P:w.z>-18?P:w.z>-45?E.mid:E.back).place(w.name,w.x,w.y,w.z,{s:w.s??1,ry:w.ry??0,landmark:!0,tint:tl[w.name]??1}),oe.push(`${w.name}@${w.x}`),w.name==="env_ruin_arch"){let _=Math.cos(w.ry??0)*2.8*(w.s??1),R=Math.sin(w.ry??0)*2.8*(w.s??1);for(let W of[-1,1])g.circles.push({x:w.x+W*_,z:w.z-W*R,r:1.1*(w.s??1)})}else g.circles.push({x:w.x,z:w.z,r:3.2*(w.s??1)})}for(let w of St(k,J,ue,{step:[22,36],gap:.25,gapLen:[10,20],cluster:.2,clusterStep:[5,8]})){if(re.some(W=>Math.abs(W-w)<6))continue;let T=.6+k()*.25,_=-10-k()*4;if(O(w,_,9*T)||ne(w,_,x-.2+12.8*T)&&(T=1.05,ne(w,_,x-.2+12.8*T)))continue;if(de(w,_,x-.2+12.8*T)){k();continue}let R=(k()-.5)*.8;C(w)||(Y.place("env_palm_cluster",w,x-.2,te(w)?_*1.2:_,{s:T,ry:R}),g.circles.push({x:w,z:te(w)?_*1.2:_,r:2.2*T}))}for(let w of St(k,J,ue,{step:n?[30,44]:[20,30],gap:.3,gapLen:[8,14],cluster:.1,clusterStep:[6,8]})){let T=.7+k()*.35,_=!n&&ae(w,-13)?"env_liana_curtain":"env_liana_curtain_b";_==="env_liana_curtain"&&B.push({x:w,z:-13});let R=Math.max(12.6,f.skyline(w,10)+7.2)-.5+k()*3,W=-12-k()*3,N={sx:T*(.8+k()*.5)*(k()<.5?-1:1),sy:T*(.8+k()*.4),sz:T,ry:(k()-.5)*.6,rz:(k()-.5)*.1};l||P.place(_,w,R,W,N)}}{let k=y(5),P=m("shore","shore",50,{trans:.25,rim:.5}),[Y,J]=b(-6),ue=re=>f.pits.some(S=>re>S.x0-4&&re<S.x1+4);for(let re of St(k,Y,J,{step:[7,13],gap:.15,cluster:.35,clusterStep:[1.5,3]})){if(!ue(re))continue;let S=.6+k()*.6,w=-4.5-k()*4;P.place("env_rocks_shore",re,x-.2,w,{s:S,ry:k()*6.28,tint:.85+k()*.15}),g.circles.push({x:re,z:w,r:1.7*S})}for(let[re,S,w]of[[-1.6,-4.4,1.35],[-6.8,-5.2,1.2],[-10.5,-6.5,1.4]])P.place("env_shore_plants",re,x+.05,S,{s:w,sx:w*(re<-5?-1:1),ry:(k()-.5)*.6,landmark:!0}),g.circles.push({x:re,z:S,r:2.1*w});P.place("env_rocks_shore",-3.4,x-.2,-5,{s:1.1,ry:1.3,landmark:!0});for(let re of St(k,Y,J,{step:[5,10],gap:.2,cluster:.3,clusterStep:[1.5,3]})){if(!ue(re))continue;let S=.8+k()*.5,w=-4.2-k()*4.5;P.place("env_shore_plants",re,x+.05,w,{s:S,sx:S*(k()<.5?-1:1),ry:(k()-.5)*1}),g.circles.push({x:re,z:w,r:2.1*S})}}{let k=y(6),P=m("fg","fg",24,{trans:.32,rim:.5,solidRim:.15}),Y=(w,T,_)=>{let R=0;for(let W of[-6,0,6]){let N=w+W,$=eo(w-3*_,T,N),Q=eo(w+3*_,T,N),ie=0;for(let se of f.pits)ie+=Math.max(0,Math.min(Q,se.x1)-Math.max($,se.x0));R=Math.max(R,ie/(Q-$))}return R},J=-6+k()*6,ue=0;for(;J<p+12;){if(J>1&&J<p-1&&Y(J,5.8,1.1)>.25){J+=1.5;continue}let w=f.groundTop(J),T=w===null?1.5:Math.min(1,w-2),_=4.8+k()*2,R=.95+k()*.3,W=["env_fg_leaves","env_fg_leaves_b","env_fg_leaves_c"][ue++%3];P.place(W,J,T,_,{s:R,sx:R*(k()<.5?-1:1),sy:R*(.9+k()*.25),ry:(k()-.5)*.9,rz:(k()-.5)*.22}),J+=k()<.25?4+k()*3:16+k()*10}let re=e.def?.lianas||[],S=w=>re.some(T=>Math.abs(w-(T.x+.5))<T.len+10);for(let w of St(k,8,p-8,{step:[40,70],gap:.1,cluster:0}))f.skyline(w,10)>8||S(w)||(oe.push(`hang@${w.toFixed(0)}`),P.place("env_fg_hang",w,11.4,5.4+k()*1.2,{s:.62+k()*.12,sx:(.62+k()*.12)*(k()<.5?-1:1),ry:(k()-.5)*.4}))}let xe={meshes:0,instances:0,tris:0,perLayer:{},perAsset:{},placed:oe,pendants:B.length};for(let k of Object.keys(E))E[k].build(u,xe);for(let k of Object.values(E))for(let[P,Y]of k.mats)P.startsWith("env_ruin_wall_mid|")?Un(Y):P.startsWith("env_cliff_falls")&&Un(Y,{bw:3.4,bh:1.35,wob:.35,tag:"cliffcourse"});s.add(u),xe.tris=Math.round(xe.tris);for(let k in xe.perLayer)xe.perLayer[k]=Math.round(xe.perLayer[k]/100)/10;for(let k in xe.perAsset)xe.perAsset[k]=Math.round(xe.perAsset[k]/100)/10;return{group:u,stats:xe,layers:E,waterfalls:H,shore:g,gaps:v,landmarks:L.map(k=>({x:k.x,z:k.z,s:k.s})),dispose(){s.remove(u),u.traverse(k=>{k.isInstancedMesh&&k.dispose()});for(let k of Object.values(E))for(let P of k.mats.values())P.dispose()}}}var Te={skyZenith:3114672,skyMid:8176828,skyHorizon:13625024,skyWarm:16762478,skyWarmHi:16769960,skyCoolLo:10273986,skyCoolHi:8434367,sunCore:D.sunCore,sunGlow:16760666,cloudLit:16773586,cloudShade:9681328,fogCool:8172208,fogMid:3108724,fogWarm:16045466,mistCool:9224898,mistWarm:16769704,mistNear:2908255,mistMid:4885130,mistFar:8238256,sunLight:16768170,hemiSky:10935499,hemiGround:5337135,ray:16770982,mote:16773824,waterDeep:865065,waterMid:1792330,waterShallow:3639920,waterReflCanopy:1989180,waterReflMist:10473392,foam:15398888,waterMist:8370360},xt=(()=>{let s=Ee.degToRad(7.5),e=Ee.degToRad(-19);return new j(Math.cos(s)*Math.sin(e),Math.sin(s),-Math.cos(s)*Math.cos(e)).normalize()})(),Ko=new j(-.5,.75,.45).normalize(),Da=s=>new V(s),Fa=s=>`vec3(${s.r.toFixed(5)}, ${s.g.toFixed(5)}, ${s.b.toFixed(5)})`,it=`
float eh21(vec2 p) { vec3 p3 = fract(vec3(p.xyx) * 0.1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
vec2 eh22(vec2 p) { vec3 p3 = fract(vec3(p.xyx) * vec3(0.1031, 0.1030, 0.0973)); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.xx + p3.yz) * p3.zy); }
float evn(vec2 p) { vec2 i = floor(p), f = fract(p); vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(eh21(i), eh21(i + vec2(1, 0)), u.x), mix(eh21(i + vec2(0, 1)), eh21(i + vec2(1, 1)), u.x), u.y); }
float efbm(vec2 p) { float a = 0.5, s = 0.0; mat2 r = mat2(0.8, -0.6, 0.6, 0.8);
  for (int i = 0; i < 4; i++) { s += a * evn(p); p = r * p * 2.03 + 11.7; a *= 0.5; } return s / 0.9375; }
float efbm3(vec2 p) { float a = 0.5, s = 0.0; mat2 r = mat2(0.8, -0.6, 0.6, 0.8);
  for (int i = 0; i < 3; i++) { s += a * evn(p); p = r * p * 2.03 + 11.7; a *= 0.5; } return s / 0.875; }
`;function to(s){let e=s>>>0||1;return()=>(e=e*1664525+1013904223>>>0)/4294967296}function Yn(s,e=new j){let t=new j;s.getWorldDirection(t);let o=Math.abs(t.z)>1e-4?-s.position.z/t.z:16;return e.copy(s.position).addScaledVector(t,o)}function Ba(s,e=4){let t=Ct.shadowmap_pars_fragment,o=/float phi = interleavedGradientNoise\( gl_FragCoord\.xy \) \* PI2;\s*shadow = \([\s\S]*?\) \* 0\.2;/;if(!o.test(t)||!s.fragmentShader.includes("#include <shadowmap_pars_fragment>"))return!1;let i=Math.max(2,Math.min(5,e|0)),a=`
				float sAcc = 0.0;
				for (int j = 0; j < ${i}; j++) for (int i = 0; i < ${i}; i++) {
					vec2 o = (vec2(float(i), float(j)) - ${((i-1)/2).toFixed(1)}) * texelSize * max(shadowRadius, 1.0);
					sAcc += texture( shadowMap, vec3( shadowCoord.xy + o, shadowCoord.z ) );
				}
				shadow = sAcc * ${(1/(i*i)).toFixed(6)};`;return s.fragmentShader=s.fragmentShader.replace("#include <shadowmap_pars_fragment>",t.replace(o,a)),!0}var nl=`
{
  float l = dot(gl_FragColor.rgb, vec3(0.2126, 0.7152, 0.0722));
  gl_FragColor.rgb = mix(vec3(l), gl_FragColor.rgb, uGradeSat) * uGradeMul + uGradeLift;
}`,rl=new Set(["temple_stepped"]),Kn={ruin_pillar_b:1.5},ll={ruin_arch:{hideGlow:!0,sat:.32,mul:new V(.4,.46,.43)},ruin_head:{sat:.42,mul:new V(.26,.29,.25),damp:{y:-3.2,h:.9}}},cl=({y:s,h:e})=>t=>{t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
varying float vPGWy;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vPGWy = (modelMatrix * vec4(transformed, 1.0)).y;`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
varying float vPGWy;`).replace("#include <colorspace_fragment>",`{
  float wet = 1.0 - smoothstep(${s.toFixed(3)} + 0.04, ${(s+e).toFixed(3)}, vPGWy);
  gl_FragColor.rgb *= mix(vec3(1.0), vec3(0.58, 0.7, 0.68), wet);
}
#include <colorspace_fragment>`)},$o=3,hl=new Set(["1-4"]);function $n(s,e){if(s>=$o)return{...e.fg,mul:.42,sat:.6,lift:.01};let t=s>-9?e.shore:s>-18?e.near:s>-45?e.mid:e.back,o=s>-9?.66:s>-18?.58:s>-45?.55:.6;return{...t,mul:o,sat:Math.min(.8,t.sat??1),lift:s>-18?0:.02}}function Na(s,e,t=null,o="kitgrade"){let i=s.clone(),a=s.onBeforeCompile,n=Ps(e);i.onBeforeCompile=(h,c)=>{a?.call(s,h,c),t?.(h),h.uniforms.uGradeSat=n.uGradeSat,h.uniforms.uGradeMul=n.uGradeMul,h.uniforms.uGradeLift=n.uGradeLift,h.fragmentShader=h.fragmentShader.replace("#include <common>",`#include <common>
uniform float uGradeSat; uniform vec3 uGradeMul; uniform vec3 uGradeLift;`).replace("#include <colorspace_fragment>",`${nl}
#include <colorspace_fragment>`)};let l=s.customProgramCacheKey?.bind(s);return i.customProgramCacheKey=()=>`${l?l():""}-${o}`,i.userData={...s.userData,envGraded:!0},i}function oo(s,e,t,{zMax:o=-4,owned:i=null}={}){let a=(e?.def?.props??[]).filter(h=>(h.z??0)<=o||(h.z??0)>=$o);if(!a.length)return 0;let n=oo.cache,l=0;for(let h of s.children){if(h.userData?.envPropGraded||i?.has(h))continue;let c=a.find(d=>Math.abs(h.position.x-d.x)<.001&&Math.abs(h.position.y-d.y)<.001&&Math.abs(h.position.z-d.z)<.001);if(!c)continue;if(rl.has(c.name)){h.visible=!1,h.userData.envPropGraded=!0,h.userData.envSuperseded=!0,l++;continue}let r=c.z;c.z>=$o&&hl.has(e.def?.id)&&(e.spawns??[]).find(y=>y.ch==="K"&&Math.abs(y.x-c.x)<4.5&&Math.abs(y.y-c.y)<3)&&(h.position.y=c.y-1.5,h.scale.multiplyScalar(.9)),Kn[c.name]&&c.z>-9&&(h.position.y=c.y-Kn[c.name],r=-10);let u=ll[c.name],f=u?{...$n(r,t),sat:u.sat,mul:u.mul}:$n(r,t),p=(r>=$o?"fg":r>-9?"shore":r>-18?"near":r>-45?"mid":"back")+(u?`|${c.name}`:"");h.traverse(d=>{if(d.isMesh&&r<=-4.5&&r<$o&&(d.castShadow=!1),!d.isMesh||!d.material||d.material.userData?.envGraded)return;if(d.material.isMeshBasicMaterial){u?.hideGlow&&(d.visible=!1);return}let y=`${d.material.uuid}|${p}`;n.has(y)||n.set(y,Na(d.material,f,u?.damp?cl(u.damp):null,u?.damp?`kitgrade-${c.name}`:"kitgrade")),d.material=n.get(y)}),h.userData.envPropGraded=!0,l++}return l}oo.cache=new Map;var ul=[{key:"foliage-v2",grade:{sat:.66,mul:.84,lift:0},rim:.28,trans:.2},{key:"windtoon-v2",grade:{sat:.66,mul:.88,lift:0},rim:.22}],fl=`
#include <normal_fragment_begin>
#ifdef DOUBLE_SIDED
  normal *= faceDirection;   // the bent normals are volume normals: the same on both sides of a leaf
#endif`;function pl(s,e=.6){if(!s||s.userData.envSoftened)return;let t=s.attributes.position,o=s.attributes.normal;if(!t||!o)return;let i=new j,a=new j;for(let n=0;n<t.count;n++)a.set(t.getX(n),Math.max(t.getY(n),0)*.6+.3,t.getZ(n)).normalize(),i.set(o.getX(n),o.getY(n),o.getZ(n)),i.dot(a)<0&&i.negate(),i.lerp(a,e).normalize(),o.setXYZ(n,i.x,i.y,i.z);o.needsUpdate=!0,s.userData.envSoftened=!0}var Wa=0;function dl(s){if(!Wa){let e=_a(5,1);Wa=e.attributes.position.count,e.dispose()}return s?.attributes?.position?.count===Wa}function so(s,{owned:e=null}={}){let t=so.cache,o=0;for(let i of s.children){if(e?.has(i)||i.userData?.envFloraGraded)continue;let a=!1;i.traverse(n=>{if(!n.isInstancedMesh||!n.material?.customProgramCacheKey||n.material.userData?.envGraded)return;let l=n.material.customProgramCacheKey(),h=ul.find(u=>l.startsWith(u.key));if(!h)return;let c=je.low,r=dl(n.geometry);if(c||pl(n.geometry,r?.85:.6),r&&(n.receiveShadow=!1),!t.has(n.material)){let u=c?{...h.grade,sat:.8,mul:.94}:h.grade;t.set(n.material,Na(n.material,u,c?null:f=>{f.uniforms.uRim&&(f.uniforms.uRim={value:h.rim}),f.uniforms.uTrans&&h.trans!=null&&(f.uniforms.uTrans={value:h.trans}),f.fragmentShader=f.fragmentShader.replace("#include <normal_fragment_begin>",fl)},c?"floragrade-lite":"floragrade"))}n.material=t.get(n.material),a=!0}),a&&(i.userData.envFloraGraded=!0,o++)}return o}so.cache=new Map;function ao(s,e="slab"){let t=ao.cache,o=`${s.uuid}|${e}`;if(!t.has(o)){let i=e==="tablet"?{sat:.4,mul:new V(.4,.425,.38),lift:0}:{sat:.42,mul:new V(.445,.46,.41),lift:0},a=e==="tablet"?"1.0":"0.0";t.set(o,Na(s,i,n=>{n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vSEPos; varying vec3 vSENrm;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vSEPos = position; vSENrm = objectNormal;`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vSEPos; varying vec3 vSENrm;`+it).replace("#include <color_fragment>",`#include <color_fragment>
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
}`)},e==="tablet"?"stonetablet":"stonegrade")),t.get(o).userData.stoneVariant=e}return t.get(o)}ao.cache=new Map;function qn(){for(let s of oo.cache.values())s.dispose();oo.cache.clear();for(let s of so.cache.values())s.dispose();so.cache.clear();for(let s of ao.cache.values())s.dispose();ao.cache.clear()}function Ds(s){let e=new Set,t=new Set;s.traverse(o=>{o.geometry&&!o.geometry.userData?.persistent&&e.add(o.geometry);let i=Array.isArray(o.material)?o.material:o.material?[o.material]:[];for(let a of i){for(let n in a){let l=a[n];l&&l.isTexture&&!l.userData?.persistent&&t.add(l)}if(a.uniforms)for(let n in a.uniforms){let l=a.uniforms[n]?.value;l&&l.isTexture&&!l.userData?.persistent&&t.add(l)}}o.isInstancedMesh&&o.dispose?.(),o.isSkinnedMesh&&o.skeleton?.boneTexture&&o.skeleton.dispose(),o.isLight&&o.shadow?.map&&(o.shadow.map.dispose(),o.shadow.map=null)});for(let o of e)o.dispose();for(let o of t)o.dispose();return{geometries:e.size,textures:t.size}}var Ws={};T0(Ws,{ASSET_NAMES:()=>Bs,assetBounds:()=>Va,cloneAsset:()=>Jo,hasAsset:()=>io,loadAssets:()=>Ia});var Bs=["ruin_pillar_a","ruin_pillar_b","ruin_arch","ruin_head","temple_stepped","jungle_tree_giant","palm_tree","fern","monstera","heliconia","bush_jungle","stone_block","relic_block","rock_mossy_a","rock_mossy_b","crate","rope_bridge_segment","vine_hang"],ml={palm_tree:{h:7,amp:.22,flutter:.035},fern:{h:.7,amp:.05,flutter:.018},monstera:{h:1.5,amp:.07,flutter:.02},heliconia:{h:1.8,amp:.09,flutter:.02},bush_jungle:{h:1.3,amp:.045,flutter:.018},vine_hang:{h:3,amp:.22,flutter:.03,dir:-1},jungle_tree_giant:{h:18,amp:.35,flutter:.06,only:["Canopy"]}},Jn=new Set(["palm_tree","fern","monstera","heliconia","bush_jungle","vine_hang"]),Xo=new Map,Ua=new WeakMap,Fs=new Map,Oa=null,qo=null,gl=`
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
}`;function Xn(s,e){s.uniforms.uTime=ze.uTime,s.uniforms.uSwayAmp={value:e.amp},s.uniforms.uSwayH={value:e.h},s.uniforms.uSwayDir={value:e.dir??1},s.uniforms.uFlutter={value:e.flutter??.02},s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
${gl}`).replace("#include <begin_vertex>",`#include <begin_vertex>
transformed += kitSway(position);`)}function vl(){return Oa||(Oa=Be({vertexColors:!0,rim:.5,sheen:.16})),Oa}function xl(){return qo||(qo=new pt({color:new V(D.glyphGlow).multiplyScalar(1.15)}),qo.toneMapped=!1,qo.userData.isGlyphGlow=!0),qo}function yl(s,e){let t=Jn.has(s)?Ze:yo,o=Be({vertexColors:!0,rim:.45,sheen:.2,side:t}),i=o.onBeforeCompile;o.onBeforeCompile=(l,h)=>{i(l,h),Xn(l,e)};let a=o.customProgramCacheKey;o.customProgramCacheKey=()=>`${a()}-sway`;let n=new bs({depthPacking:ms,side:t});return n.onBeforeCompile=l=>Xn(l,e),n.customProgramCacheKey=()=>"kitdepth-sway",{mat:o,depth:n}}function wl(s){let e=s.geometry;for(let t of["position","normal"]){let o=e.attributes[t];if(!o||o.array instanceof Float32Array)continue;let i=new Float32Array(o.count*3);for(let a=0;a<o.count;a++)i[a*3]=o.getX(a),i[a*3+1]=o.getY(a),i[a*3+2]=o.getZ(a);e.setAttribute(t,new Me(i,3))}s.updateMatrix(),s.matrix.equals(new $e)||(e.applyMatrix4(s.matrix),s.position.set(0,0,0),s.quaternion.identity(),s.scale.set(1,1,1),s.updateMatrix()),e.computeBoundingBox(),e.computeBoundingSphere()}function bl(s,e){let t=e.getObjectByName(s)||e;t.name=s;let o=ml[s],i=o?yl(s,o):null,a=Jn.has(s)&&!o?Be({vertexColors:!0,rim:.5,side:Ze}):null;return t.traverse(n=>{n.isMesh&&(wl(n),n.geometry.userData.persistent=!0)}),t.traverse(n=>{if(!n.isMesh)return;let l=/_Glow$/.test(n.name)||/_Glow$/.test(n.parent?.name??"");if(n.geometry.attributes.color===void 0&&!l&&console.warn(`[assets] ${s}/${n.name} has no COLOR_0`),l){n.material=xl(),n.castShadow=!1,n.receiveShadow=!1,n.userData.glow=!0;return}let h=!!o;if(o?.only){h=!1;for(let c=n;c&&c!==t.parent;c=c.parent)o.only.includes(c.name)&&(h=!0)}h?(n.material=i.mat,Ua.set(i.mat,i.depth),n.customDepthMaterial=i.depth):n.material=a||vl(),n.castShadow=!0,n.receiveShadow=!0}),t.position.set(0,0,0),t.updateMatrixWorld(!0),t}var El=new Ts;async function Ia(s=Bs){await Promise.all(s.map(e=>{if(Xo.has(e))return null;if(Fs.has(e))return Fs.get(e);let t=Hs(El,e).then(o=>{Xo.set(e,bl(e,o.scene)),Fs.delete(e)});return Fs.set(e,t),t}))}function io(s){return Xo.has(s)}function Jo(s){let e=Xo.get(s);if(!e)throw new Error(`[assets] "${s}" not loaded \u2014 call loadAssets() first`);let t=e.clone(!0);return t.traverse(o=>{o.isMesh&&Ua.has(o.material)&&(o.customDepthMaterial=Ua.get(o.material))}),t}function Va(s){let e=Xo.get(s);return e?new ji().setFromObject(e):null}var Ml=new $e,Tl=new tt,Sl=new gt,kl=new j,Rl=new j,Lt=new V,qe=(s,e)=>{let t=Math.sin(s*127.1+e*311.7)*43758.5453;return t-Math.floor(t)};function ye(s,e,{p:t=[0,0,0],r:o=[0,0,0],s:i=[1,1,1],k:a=1,stone:n=0}={}){let l=s.index?s.toNonIndexed():s;l!==s&&s.dispose();for(let u of Object.keys(l.attributes))u!=="position"&&u!=="normal"&&l.deleteAttribute(u);l.applyMatrix4(Ml.compose(kl.set(...t),Tl.setFromEuler(Sl.set(...o)),Rl.set(...i))),l.attributes.normal||l.computeVertexNormals();let h=l.attributes.position.count,c=new Float32Array(h*3),r=new Float32Array(h);Lt.set(e).multiplyScalar(a);for(let u=0;u<h;u++)c[u*3]=Lt.r,c[u*3+1]=Lt.g,c[u*3+2]=Lt.b,r[u]=n;return l.setAttribute("color",new Me(c,3)),l.setAttribute("aStone",new Me(r,1)),l}function sr(s,e=.016,t=1971212){let o=s.attributes.position,i=s.attributes.normal,a=o.count,n=d=>`${Math.round(o.getX(d)*500)},${Math.round(o.getY(d)*500)},${Math.round(o.getZ(d)*500)}`,l=new Map;for(let d=0;d<a;d++){let y=n(d),E=l.get(y);E||l.set(y,E=new j),E.x+=i.getX(d),E.y+=i.getY(d),E.z+=i.getZ(d)}for(let d of l.values())d.normalize();let h=new Float32Array(a*3),c=new Float32Array(a*3),r=new Float32Array(a*3),u=new Float32Array(a).fill(-1);Lt.set(t);for(let d=0;d<a;d+=3)for(let y=0;y<3;y++){let E=d+y,g=d+(y===0?0:3-y),v=l.get(n(E));h[g*3]=o.getX(E)+v.x*e,h[g*3+1]=o.getY(E)+v.y*e,h[g*3+2]=o.getZ(E)+v.z*e,c[g*3]=-v.x,c[g*3+1]=-v.y,c[g*3+2]=-v.z,r[g*3]=Lt.r,r[g*3+1]=Lt.g,r[g*3+2]=Lt.b}let f=new Ie;f.setAttribute("position",new Me(h,3)),f.setAttribute("normal",new Me(c,3)),f.setAttribute("color",new Me(r,3)),f.setAttribute("aStone",new Me(u,1));let p=Le([s,f],!1);return f.dispose(),s.dispose(),p}var ja=null;function Ro(){if(ja)return ja;let s=Be({vertexColors:!0,rim:.35,spec:.35,softSpec:!0,sheen:.1}),e=s.onBeforeCompile;return s.onBeforeCompile=(t,o)=>{e(t,o),t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
attribute float aStone; varying float vKSt; varying vec3 vKP; varying vec3 vKN;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vKSt = aStone; vKP = position; vKN = objectNormal;`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
varying float vKSt; varying vec3 vKP; varying vec3 vKN;`+it).replace("#include <color_fragment>",`#include <color_fragment>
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
#include <opaque_fragment>`)},s.customProgramCacheKey=()=>`kitlook-v1${je.low?"-lite":""}`,ja=s}var Ot={plank:5913378,plank2:5124637,stringer:3811094,post:4861984,rope:8016432,ropeDk:6044964},Zn=24;function Qa(s,e,t){let o=new bo(s);return ye(new Oo(o,Math.max(2,s.length*2),e,5,!1),t)}function Cl(s,e,t){let o=new bo(s),i=Math.max(2,s.length*2),a=5,n=o.computeFrenetFrames(i,!1),l=new j,h=[],c=[];for(let u=0;u<=i;u++){let f=u/i,p=e(f);o.getPointAt(f,l);let d=[];for(let y=0;y<a;y++){let E=y/a*Math.PI*2,g=Math.cos(E),v=Math.sin(E),m=n.normals[u],b=n.binormals[u];d.push([l.x+p*(g*m.x+v*b.x),l.y+p*(g*m.y+v*b.y),l.z+p*(g*m.z+v*b.z)])}c.push(d)}for(let u=0;u<i;u++)for(let f=0;f<a;f++){let p=c[u][f],d=c[u][(f+1)%a],y=c[u+1][(f+1)%a],E=c[u+1][f];h.push(...p,...y,...E,...p,...d,...y)}let r=new Ie;return r.setAttribute("position",new _e(h,3)),r.computeVertexNormals(),ye(r,t)}function _l(s,e,t,o,i,a=1){let n=[],h=Math.cos(o),c=Math.sin(o),r=(u,f,p)=>[t[0]+h*u-c*f,t[1]+c*u+h*f,t[2]+p];for(let u of[1,-1]){let f=[];for(let y=0;y<6;y++){let E=y/6,g=(y+1)/6,v=M=>e*.5*Math.sin(Math.PI*Math.min(1,M*1.08)**.85)*(1-.25*M),m=r(s*E,0,.025),b=r(s*g,0,.025),x=r(s*E,u*v(E),0),H=r(s*g,u*v(g),0);u>0?f.push(...m,...b,...H,...m,...H,...x):f.push(...m,...H,...b,...m,...x,...H)}let p=new Ie;p.setAttribute("position",new _e(f,3)),p.computeVertexNormals();let d=u*(i>0?1:-1)>0;n.push(ye(p,d?5213998:3104546,{k:a}))}return n}function Al(s,e,t,o){let i=[],a=s,n=e+1,l=t+1,h=n-a;for(let p of[-.42,.42]){let d=[];for(let y=0;y<=Math.max(2,h);y++){let E=y/Math.max(2,h);d.push(new j(a+E*h,l-.12-.05*Math.sin(Math.PI*E)*Math.min(1,h/4),p))}i.push(Qa(d,.055,Ot.stringer))}for(let p=0;p<h*3;p++){let d=qe(o+p,3.1),y=qe(o+p,7.7),E=qe(o+p,1.3),g=a+(p+.5)/3,v=.05*Math.sin(Math.PI*(g-a)/h)*Math.min(1,h/4),m=1.12+E*.14;i.push(ye(new Ae(.28,.07,m),y<.3?Ot.plank2:Ot.plank,{p:[g+(d-.5)*.03,l-.04-v-y*.015,(E-.5)*.08],r:[(d-.5)*.03,(y-.5)*.1,(E-.5)*.04],k:.85+d*.3}))}let c=[a+.12];for(let p=a+3;p<n-1.5;p+=3)c.push(p);c.push(n-.12);let r=l+.92,u=l+.42;for(let p of c)i.push(ye(new Ge(.055,.07,r-l+.35,7),Ot.post,{p:[p,(r+l-.35)/2,-.56],r:[0,0,(qe(p,2)-.5)*.06]})),i.push(ye(new Ge(.05,.065,u-l+.3,7),Ot.post,{p:[p,(u+l-.3)/2,.56],r:[0,0,(qe(p,5)-.5)*.06]})),i.push(ye(new zt(.075,.026,4,8),Ot.ropeDk,{p:[p,r-.08,-.56],r:[Math.PI/2,0,0]})),i.push(ye(new zt(.07,.024,4,8),Ot.ropeDk,{p:[p,u-.06,.56],r:[Math.PI/2,0,0]}));let f=(p,d,y,E)=>{for(let g=0;g+1<c.length;g++){let v=c[g],m=c[g+1],b=m-v,x=y*Math.min(1.4,b/3),H=[];for(let M=0;M<=6;M++){let A=M/6;H.push(new j(v+A*b,d-.1-x*4*A*(1-A),p))}i.push(Qa(H,E,Ot.rope));for(let M=Math.ceil(v+.6);M<m-.4;M+=1){let A=(M-v)/b,F=d-.1-x*4*A*(1-A);i.push(ye(new Ge(.014,.014,F-l+.02,3),Ot.ropeDk,{p:[M,(F+l-.02)/2,p]}))}}};return f(-.56,r,.2,.034),f(.56,u,.1,.03),i}function Hl(){if(!io("rope_bridge_segment"))return;Jo("rope_bridge_segment").traverse(e=>{e.isMesh&&!e.geometry.attributes.aKitBridge&&e.geometry.setAttribute("aKitBridge",new Me(new Float32Array(e.geometry.attributes.position.count),1))})}var zl={"1-1":[[77,80,9,11,3.7]]};function Ll(s){let e=s.map,t=[];for(let a=0;a<e.h;a++){let n=0;for(;n<e.w;){if(!e.isOneWay(n,a)){n++;continue}let l=n;for(;n<e.w&&e.isOneWay(n,a);)n++;t.push({x0:l,x1:n-1,ty:a})}}let o=new Map;for(let a of t){let n=Math.floor((a.x0+a.x1+1)/2/Zn),l=o.get(n);l||o.set(n,l=[]),l.push(...Al(a.x0,a.x1,a.ty,a.x0*7.3+a.ty))}for(let[a,n,l,h,c]of zl[s.def?.id]??[]){let r=Math.floor((a+n)/2/Zn),u=o.get(r);if(!u)continue;[[a-.2,l-1.6,.6,1.56],[a+.35,l-.8,.33,1.62]].forEach(([p,d,y,E],g)=>{let v=h+7,m=y*Math.acosh(1+(v-d)/y),b=[],x=40;for(let H=0;H<=x;H++){let M=H/x,A=M<.5?-1:1,F=Math.abs(2*M-1)**1.6,z=A*m*F,L=d+y*(Math.cosh(z/y)-1),U=Math.max(0,L-h+1);b.push(new j(p+z+.18*Math.sin(L*.9+g*2)*Math.min(1,U/3),L,E+.1*(1-F)-Math.min(1.2,U*.15)))}u.push(Cl(b,H=>.035+.015*Math.abs(2*H-1),g?4866344:4143652));for(let H=3;H<x-2;H++){let M=b[H];if(M.y>h-.2||qe(c+H,g)<.3)continue;let A=H%2?1:-1,F=.36*(.7+.5*qe(H,c+g)),z=(qe(H*1.7,g+3)-.5)*1.22,L=A>0?-.55+z:Math.PI+.55+z,U=qe(H*3,g)<.35?.82:1;u.push(..._l(F,F*.34,[M.x+A*.03,M.y-.02,M.z+.04],L,A,U))}});{let p=[],d=a+2.1;for(let y=0;y<=14;y++){let E=y/14,g=l+.1-1.1*Math.min(1,E*1.3),v=Math.max(0,E-.7)/.3;p.push(new j(d+.05*Math.sin(E*5)+.16*Math.sin(v*5.5),g+.16*(1-Math.cos(v*5.5)),1.5))}u.push(Qa(p,.035,3813408))}}let i=new Fe;i.name="env-rope-bridges";for(let a of o.values()){let n=sr(Le(a,!1),.014);for(let h of a)h.dispose();n.computeBoundingSphere();let l=new we(n,Ro());l.castShadow=!0,l.receiveShadow=!0,l.matrixAutoUpdate=!1,l.name="env-rope-bridge",i.add(l)}return{group:i,spans:t.length}}var Ns=null;function Pl(){if(Ns)return Ns;let s=i=>{let a=new Bt;return[[0,.36],[.3,.02],[.11,.02],[.11,-.34],[-.11,-.34],[-.11,.02],[-.3,.02]].forEach(([l,h],c)=>{let r=l*i,u=(h-.01)*i+.01;c?a.lineTo(r,u):a.moveTo(r,u)}),a.closePath(),a},e=ye(new Yt(s(1.2)),65280,{p:[.01,-.035,-.008]}),t=ye(new Yt(s(1.16)),0,{p:[0,0,-.004]}),o=ye(new ws(s(.92),{depth:.02,bevelEnabled:!0,bevelThickness:.012,bevelSize:.012,bevelSegments:1}),16777215,{p:[0,0,-.02]});return Ns=Le([e,t,o],!1),e.dispose(),t.dispose(),o.dispose(),Ns}function Gl(s){let e=new pt({vertexColors:!0});return e.color=s,e.onBeforeCompile=t=>{t.fragmentShader=t.fragmentShader.replace("#include <color_fragment>",`
  // jade inlay at 0.35-0.6 of the old neon (emissive pulse only), set in a dark carved groove
  // (early-b3) a deep jade inlay (#2d6b5e) with its pulse capped at 0.25 of the entity's glow; a pale chisel lip
  diffuseColor.rgb = vColor.r > 0.5 ? vec3(0.026, 0.147, 0.11) + diffuse * 0.1
    : vColor.g > 0.5 ? vec3(0.34, 0.33, 0.28) : vec3(0.02, 0.018, 0.014);`)},e.customProgramCacheKey=()=>"kit-inlay-v3",e}var Ya=new Map;function Dl(s){if(Ya.has(s.uuid))return Ya.get(s.uuid);let e=s.index?s.toNonIndexed():s.clone();e.attributes.normal||e.computeVertexNormals(),e.computeBoundingBox();let t=e.boundingBox,o=(t.min.x+t.max.x)/2,i=(t.min.y+t.max.y)/2,a=(t.min.z+t.max.z)/2,n=(t.max.x-t.min.x)/2,l=(t.max.y-t.min.y)/2,h=(t.max.z-t.min.z)/2,c=e.attributes.position,r=e.attributes.color,u=c.count,f=new Float32Array(u*3),p=new Float32Array(u),d=new V(6964518),y=new V(4861722),E=new V(11836016),g=new V(9205078),v=new V(14065980);for(let m=0;m<u;m++){let b=(c.getX(m)-o)/n,x=(c.getY(m)-i)/l,H=(c.getZ(m)-a)/h,M=r?r.getX(m):.5,A=r?r.getY(m):.5,F=[Math.abs(b)>.82,Math.abs(x)>.82,Math.abs(H)>.82].filter(Boolean).length,z,L=1;F>=3?(z=v,L=2):M>.2&&M>A*1.6?z=qe(b*3+H,x*3)<.5?d:y:z=Lt.copy(E).lerp(g,qe(Math.round(b*4)+Math.round(H*4)*7,Math.round(x*4))).clone(),f[m*3]=z.r,f[m*3+1]=z.g,f[m*3+2]=z.b,p[m]=L}for(let m of Object.keys(e.attributes))m!=="position"&&m!=="normal"&&e.deleteAttribute(m);return e.setAttribute("color",new Me(f,3)),e.setAttribute("aStone",new Me(p,1)),e.computeBoundingSphere(),e.userData.persistent=!0,Ya.set(s.uuid,e),e}var Fl=6.15,Qn=5.05;function dt(s,e,t,o,i,a=2){let n=new Ss(s,e,t,a,o),l=n.attributes.position,h=new j,c=[];for(let r=0;r<3;r++)c.push({c:new j((qe(i,r)<.5?-1:1)*s/2,(qe(i+1,r)<.65?1:-1)*e/2,(qe(i+2,r)<.7?1:-1)*t/2),r:.08+.09*qe(i+3,r)});for(let r=0;r<l.count;r++){h.fromBufferAttribute(l,r);for(let u of c){let f=h.distanceTo(u.c);f<u.r&&h.multiplyScalar(1-(u.r-f)*.6/Math.max(.2,h.length()))}h.x+=(qe(h.y*7+i,h.z*5)-.5)*.016,h.z+=(qe(h.y*5+i,h.x*7)-.5)*.016,l.setXYZ(r,h.x,h.y,h.z)}return n.computeVertexNormals(),n}function er(s,e,t,o){let i=new Ge(s,e,t,10,1),a=i.attributes.position;for(let n=0;n<a.count;n++){let l=a.getX(n),h=a.getZ(n),c=a.getY(n),r=Math.atan2(h,l),u=1+(qe(Math.round(r*10)+o,c>0?1:2)-.5)*.08;a.setXYZ(n,l*u,c+(qe(Math.round(r*10),o)-.5)*.02,h*u)}return i.computeVertexNormals(),i}var Bl={base:{stone:[10196096,9407096,10788231],plinth:[7172198,8092784,8750198],moss:3888432,mossLit:5663288,groove:2760213,gold:13935166,band:1,wood:4863011},wet:{stone:[8288362,7630690,8748912],plinth:[5592138,6249810,6775898],moss:2374956,mossLit:3428922,groove:1316114,gold:12095807,band:1,wood:3352348},gilded:{stone:[11573876,10784620,12100218],plinth:[8747620,9405548,9931634],moss:4872750,mossLit:6976568,groove:3810322,gold:15250506,band:2,wood:5913890}},Ka=new Map;function Wl(s){if(Ka.has(s))return Ka.get(s);let e=Bl[s],t=(r,u,f={})=>ye(r,u,{...f,stone:1}),o=[t(dt(1.95,.42,1.55,.06,11),e.plinth[0],{p:[.02,.21,0],r:[0,.04,0]}),t(dt(1.46,.42,1.22,.06,12),e.plinth[1],{p:[-.01,.62,.01],r:[0,-.05,.01]}),t(dt(1.02,.3,.9,.05,13),e.plinth[2],{p:[.01,.97,0],r:[0,.07,-.01]}),ye(new be(.2,7,5),e.mossLit,{p:[-.62,.44,.5],s:[1.6,.4,1]}),ye(new be(.15,7,5),e.moss,{p:[.55,.43,.56],s:[1.8,.36,.8]}),ye(new be(.14,7,5),e.moss,{p:[.7,.44,-.4],s:[1.3,.4,1.4]}),ye(new be(.12,6,5),e.mossLit,{p:[-.42,.85,.4],s:[1.5,.4,1]}),ye(new be(.1,6,4),e.moss,{p:[.35,1.13,.3],s:[1.4,.38,1]}),ye(new be(.1,6,5),e.moss,{p:[-.72,.3,.62],s:[.7,1.8,.25]})],i=Fl-.62,a=1.12,n=i-a,l=6,h=n/l;for(let r=0;r<l;r++){let u=.31+(qe(r,4)-.5)*.03;if(o.push(t(er(u,u+.012,h-.05,20+r),e.stone[r%3],{p:[0,a+h/2,0],r:[0,qe(r,9)*3,0],k:.94+qe(r,6)*.12})),o.push(ye(new Ge(u-.035,u-.035,.07,10),e.groove,{p:[0,a+h-.01,0]})),r===1||r===3||r===5){let f=a+h*.5;o.push(ye(new Ge(u+.006,u+.006,.05,10),e.groove,{p:[0,f+.13,0]})),o.push(ye(new Ge(u+.006,u+.006,.05,10),e.groove,{p:[0,f-.13,0]}));for(let p=0;p<7;p++){let d=-Math.PI/2+(p-3)*.42;o.push(ye(new Ae(.05,.13,.03),e.groove,{p:[Math.sin(d)*(u+.004),f,Math.cos(d)*(u+.004)],r:[0,d,p%2?.5:-.5]}))}}e.band===2&&r%2===0&&o.push(ye(new Ge(u+.012,u+.012,.045,12),e.gold,{p:[0,a+h-.04,0],stone:2})),a+=h}o.push(ye(new Ge(.328,.328,.06,14),e.gold,{p:[0,i-.42,0],stone:2})),o.push(t(er(.42,.32,.26,40),e.stone[0],{p:[0,i+.08,0]})),o.push(ye(new Ge(.4,.39,.06,14),e.gold,{p:[0,i+.23,0],stone:2})),o.push(ye(new Ge(.045,.045,1.45,6),e.wood,{p:[-.62,Qn+.02,0],r:[0,0,Math.PI/2]})),o.push(ye(new Ge(.335,.335,.07,10),2893346,{p:[0,Qn+.02,0]}));let c=sr(Le(o,!1),.018,2757632);for(let r of o)r.dispose();return c.computeBoundingSphere(),c.userData.persistent=!0,Ka.set(s,c),c}var tr={base:{face:10196096,cap:9407096,foot:7172198,moss:6257210,mossDk:4479020},wet:{face:8288874,cap:7630946,foot:5592138,moss:4086326,mossDk:2900520},gilded:{face:11048826,cap:10259310,foot:8024158,moss:6257210,mossDk:4479020}},$a=new Map;function Nl(s){if($a.has(s))return $a.get(s);let e=tr[s]??tr.base,t=(a,n,l={})=>ye(a,n,{...l,stone:1}),o=[t(dt(1.05,1.3,.28,.06,31,1),e.face,{p:[0,.8,0],r:[0,0,.03]}),t(dt(1.22,.2,.42,.05,32,1),e.foot,{p:[0,.1,0],r:[0,.02,0]}),t(dt(1.2,.15,.4,.04,33,1),e.cap,{p:[.03,1.52,.01],r:[0,-.03,.035]}),ye(new be(.2,7,5),e.moss,{p:[-.33,1.6,.06],s:[1.5,.42,1.05]}),ye(new be(.14,7,5),e.mossDk,{p:[.3,1.6,-.06],s:[1.4,.38,1.2]}),ye(new be(.09,6,4),e.moss,{p:[-.52,1.42,.16],s:[.6,1.6,.3]}),ye(new be(.12,6,4),e.mossDk,{p:[.48,.24,.18],s:[1.4,.5,.8]})],i=Le(o,!1);for(let a of o)a.dispose();return i.computeBoundingSphere(),i.userData.persistent=!0,$a.set(s,i),i}var qa=new Map,Xa=new Map;function Ol(s){if(Xa.has(s))return Xa.get(s);let e=(i,a,n={})=>ye(i,a,{...n,stone:1}),t=[];for(let i=0;i<s;i++){let a=i+.5,n=qe(i,s*3.1);t.push(e(dt(.97,.47,1.25,.07,60+i*3+s,1),n<.5?11836020:10849900,{p:[a,-.31,0],r:[0,0,(n-.5)*.03]})),t.push(ye(dt(.99,.13,1.29,.05,90+i,1),5665327,{p:[a,-.07,.01]})),t.push(ye(new be(.15,7,5),4876844,{p:[a-.25+n*.4,-.12,.6],s:[1.5,.55,.5]})),t.push(ye(new be(.19,8,5,0,Math.PI*2,Math.PI/2,Math.PI/2),4151850,{p:[a+(i%2?.12:-.1),-.54,.05],s:[1.5,.7,1.8]})),t.push(ye(new Ge(.014,.03,i%2?.34:.22,5),6178352,{p:[a+(i%2?.3:-.28),i%2?-.7:-.64,.3],r:[0,0,i%2?.2:-.16]}))}let o=Le(t,!1);for(let i of t)i.dispose();return o.computeBoundingSphere(),o.userData.persistent=!0,Xa.set(s,o),o}function Ul(s){if(qa.has(s))return qa.get(s);let e=[],t=(n,l,h,c,r,u,f)=>{let p=Math.hypot(h-n,c-l)+r;e.push(ye(new Xe(p,r),f,{p:[(n+h)/2,(l+c)/2,u],r:[0,0,Math.atan2(c-l,h-n)]}))},o=[[-.2,-.08],[.2,-.08],[.2,.08],[-.05,.08],[-.05,-.01],[.08,-.01]],i=[[-.18,.09],[.18,.09],[.18,-.09],[-.1,-.09],[-.1,.03],[.09,.03],[.09,-.03]];for(let n=0;n<s;n++){let l=n+.5,h=-.3,c=n%2?i:o,r=qe(n,s)<.5?1:-1;for(let u=0;u+1<c.length;u++){let[f,p]=c[u],[d,y]=c[u+1];t(l+f*r,h+p,l+d*r,h+y,.075,.641,0),t(l+f*r,h+p,l+d*r,h+y,.022,.646,16711680)}}let a=Le(e,!1);for(let n of e)n.dispose();return a.userData.persistent=!0,qa.set(s,a),a}var Ja=null;function Il(){if(Ja)return Ja;let s=new pt({vertexColors:!0});return s.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace("#include <color_fragment>",`
  diffuseColor.rgb = vColor.r > 0.5 ? vec3(0.176, 0.42, 0.37) * 0.55 + vec3(0.08, 0.3, 0.22) * 0.25 : vec3(0.075, 0.13, 0.12) * 0.55;`)},s.customProgramCacheKey=()=>"kit-rune-v1",Ja=s}var or={base:{a:9407096,b:10196096,c:8354668,dk:6118224},wet:{a:7762018,b:8551532,c:6972760,dk:4867903},gilded:{a:10784620,b:11573876,c:9403486,dk:6969924}},Za=new Map;function Vl(s){if(Za.has(s))return Za.get(s);let e=or[s]??or.base,t=6257210,o=4544812,i=1709586,a=723978,n=(c,r,u={})=>ye(c,r,{...u,stone:1}),l=[n(dt(1.14,.78,.86,.06,51,1),e.a,{p:[0,.62,-.02],r:[0,0,.02]}),n(dt(.96,.5,.8,.06,52,1),e.b,{p:[0,1.1,.04],r:[0,0,-.03]}),n(dt(1.18,.2,.46,.05,53,1),e.c,{p:[0,1.33,.26],r:[.14,0,.02]}),n(dt(.84,.2,.38,.04,54,1),e.dk,{p:[0,.85,.32]}),n(dt(.34,.52,.44,.05,55,1),e.c,{p:[-.68,.64,.04],r:[0,0,.1]}),n(dt(.34,.52,.44,.05,56,1),e.c,{p:[.68,.64,.04],r:[0,0,-.1]}),n(dt(.4,.34,.46,.05,57,1),e.dk,{p:[-.72,.17,.2],r:[0,.1,0]}),n(dt(.4,.34,.46,.05,58,1),e.dk,{p:[.72,.17,.2],r:[0,-.1,0]}),ye(new Ae(.3,.19,.08),a,{p:[-.24,1.13,.43],r:[0,0,-.12]}),ye(new Ae(.3,.19,.08),a,{p:[.24,1.13,.43],r:[0,0,.12]}),ye(new Ae(.09,.2,.08),13221276,{p:[-.28,.98,.47]}),ye(new Ae(.09,.2,.08),13221276,{p:[.28,.98,.47]}),ye(new Ae(1,.035,.03),i,{p:[0,.76,.415]}),ye(new Ae(1,.035,.03),i,{p:[0,.46,.415]}),ye(new be(.22,6,4),t,{p:[-.26,1.36,.02],s:[1.5,.45,1.2]}),ye(new be(.17,6,4),o,{p:[.3,1.36,-.16],s:[1.5,.5,1.3]}),ye(new be(.13,6,4),t,{p:[-.7,.92,0],s:[1.3,.45,1.3]}),ye(new be(.1,6,4),o,{p:[.52,1.02,.3],s:[.7,1.5,.3]})];for(let c=0;c<6;c++){let r=-.4+c*.16;l.push(ye(new Ae(.035,.18,.03),i,{p:[r,.61,.415],r:[0,0,c%2?.45:-.45]}))}let h=Le(l,!1);for(let c of l)c.dispose();return h.computeVertexNormals(),h.computeBoundingSphere(),h.userData.persistent=!0,Za.set(s,h),h}var ko=null;function jl(){if(ko)return ko;let s=[],e=(t,o,i,a)=>{let n=ye(t,16777215,a),l=n.attributes.position.count,h=new Float32Array(l*2),c=t.attributes?.uv;for(let r=0;r<l;r++)h[r*2]=o,h[r*2+1]=i;if(n.setAttribute("aCard",new Me(h,2)),o){let r=new Float32Array(l*2),u=n.attributes.position;for(let f=0;f<l;f++)r[f*2]=(u.getX(f)-a.p[0])/a.s[0]+.5,r[f*2+1]=(u.getY(f)-a.p[1])/a.s[1]+.5;n.setAttribute("uv",new Me(r,2))}else n.setAttribute("uv",new Me(new Float32Array(l*2),2));s.push(n)};e(new Ae(.17,.08,.04),0,1,{p:[-.24,1.13,.465],r:[0,0,-.12]}),e(new Ae(.17,.08,.04),0,1,{p:[.24,1.13,.465],r:[0,0,.12]}),e(new Ae(.06,.14,.02),0,.45,{p:[0,.61,.425]}),e(new Xe(1,1),1,1,{p:[-.24,1.13,.5],s:[.62,.42,1]}),e(new Xe(1,1),1,1,{p:[.24,1.13,.5],s:[.62,.42,1]}),ko=Le(s,!1);for(let t of s)t.dispose();return ko.computeBoundingSphere(),ko.userData.persistent=!0,ko}function Yl(s){return new He({uniforms:{uCol:{value:s}},vertexShader:`attribute vec2 aCard; varying vec2 vC; varying vec2 vUv2;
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
      }`,transparent:!0,depthWrite:!1,blending:bt})}function ar({scene:s,level:e}){Hl();let t=Ll(e);t.spans&&s.add(t.group);let o=e.def?.id==="1-3"?"wet":e.def?.id==="1-4"?"gilded":"base",i=new WeakSet,a=()=>{let n=0;return s.traverse(l=>{if(!l.isMesh||i.has(l))return;if(l.geometry?.attributes?.aKitBridge){l.visible=!1,i.add(l),n++;return}let h=l.material?.userData?.stoneVariant;if(h==="tablet"){i.add(l),l.geometry=Nl(o),l.material=Ro();for(let f of l.children)f.userData.isOutline&&(f.geometry=l.geometry);let r=l.parent,u=r?.children.find(f=>f.isMesh&&f!==l&&f.material?.isMeshBasicMaterial);if(u&&!u.userData.kitCarved){let f=new we(Pl(),Gl(u.material.color));f.position.copy(u.position),f.position.z=.156,f.rotation.copy(u.rotation),f.userData.noOutline=!0,f.name="kit-carved-arrow",r.add(f),u.visible=!1,u.userData.kitCarved=!0,n++}return}if(h==="slab"){i.add(l);for(let r of l.parent?.children??[])if(r.isMesh&&r.material?.isMeshBasicMaterial&&!r.userData.kitRune){r.geometry.computeBoundingBox();let u=r.geometry.boundingBox,f=Math.round(u.max.x-u.min.x+.5);if(f>0&&(r.geometry=Ul(f),r.material=Il()),f>0&&!l.userData.kitPlat){l.userData.kitPlat=!0,l.geometry=Ol(f),l.material=Ro();for(let p of l.children)p.userData.isOutline&&(p.geometry=l.geometry)}else r.material.color.set(D.glyphGlow).multiplyScalar(.36).add(Lt.set(725519));r.userData.kitRune=!0}return}if(!l.userData.kitGuard&&l.children.length>=2){let r=l.children.filter(p=>p.isMesh&&p.material?.isMeshBasicMaterial),u=r.find(p=>p.material.color.getHex()===1314314&&p.visible===!1),f=r.find(p=>p!==u);if(u&&f){i.add(l),l.userData.kitGuard=!0,l.geometry=Vl(o),l.material=Ro();for(let p of l.children)p.userData.isOutline&&(p.geometry=l.geometry);f.geometry=jl(),f.material=Yl(f.material.color),f.renderOrder=3,n++;return}}if((l.material?.customProgramCacheKey?.()??"").startsWith("liana-rope")&&!l.material.userData.kitHemp){let r=l.material,u=r.onBeforeCompile,f=r.customProgramCacheKey;r.onBeforeCompile=(p,d)=>{u.call(r,p,d);let y=p.uniforms.uRopeCol?.value;y&&(y[0].set(8019258),y[1].set(9071170),y[2].set(7032367))},r.customProgramCacheKey=()=>f.call(r)+"-hemp",r.userData.kitHemp=!0,r.needsUpdate=!0,i.add(l),n++;return}if(l.name==="Relic"&&l.parent?.name==="relic_block"&&!l.userData.kitRelic){l.geometry=Dl(l.geometry),l.material=Ro(),l.userData.kitRelic=!0,i.add(l),n++;return}if(l.geometry?.parameters?.width===3&&l.geometry.parameters.height===22&&l.material?.blending===bt){i.add(l);let r=l.parent?.children.find(u=>u.isMesh&&u.material?.vertexColors&&u.geometry?.userData?.persistent&&!u.userData.kitTotem);if(r){let u=Wl(o);r.geometry=u,r.material=Ro();for(let f of r.children)f.userData.isOutline&&(f.visible=!1);r.userData.kitTotem=!0,n++}}}),n};return{group:t.spans?t.group:null,pass:a,dispose(){t.spans&&(s.remove(t.group),t.group.traverse(n=>n.geometry?.dispose()))}}}var ei=`
varying vec3 vMWPos; varying vec3 vMWNrm; varying float vMTop; varying float vMMoss;`,ir=`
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
`,nr=`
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
}`,rr=`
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
#endif`,lr={uMSeed:{value:0}},Kl={camp:17.3,"1-2":29.1,"1-3":41.7,"1-4":53.9};function cr(s){lr.uMSeed.value=Kl[s]??0}var hr=()=>({uMSeed:lr.uMSeed,uMStoneCool:{value:new V(7306874)},uMStoneWarm:{value:new V(8748910)},uMStoneDark:{value:new V(5463639)},uMStoneSlate:{value:new V(6714223)},uMJoint:{value:new V(2760213)},uMMossDk:{value:new V(2771502)},uMMossLit:{value:new V(5470778)},uMRoot:{value:new V(4143665)},uMAlgae:{value:new V(2046502)},uMLichen:{value:new V(12171412)}});var ur=`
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
}`,$l=`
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
}`,ql=`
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
${ur}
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
}`,Xl=`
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
}`,Jl=`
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
}`,Zl=`
varying vec2 vUv;
#include <fog_pars_vertex>
void main() {
  vUv = uv * 2.0 - 1.0;
  vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
  gl_Position = projectionMatrix * mvPosition;
  #include <fog_vertex>
}`,Ql=`
uniform float uTime;
uniform vec3 uFoam;
uniform vec3 uTint;
varying vec2 vUv;
#include <fog_pars_fragment>
${ur}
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
}`;function ec(s){return function(){s|=0,s=s+1831565813|0;let e=Math.imul(s^s>>>15,1|s);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function tc(s,e,t){let a=[],n=[],l=[];for(let c=0;c<=48;c++){let r=c/48,u=r*1.03;for(let f=0;f<=12;f++){let p=f/12,d=2*p-1,y=d*.5*s*(1+.14*u),E=-u*e,g=t*Math.sqrt(u)+.18*s*.5*(1-d*d)*(.4+.6*Math.min(1,u*3));a.push(y,E,g),n.push(p,1-r)}}for(let c=0;c<48;c++)for(let r=0;r<12;r++){let u=c*13+r,f=u+1,p=u+12+1,d=p+1;l.push(u,p,f,f,p,d)}let h=new Ie;return h.setAttribute("position",new _e(a,3)),h.setAttribute("uv",new _e(n,2)),h.setIndex(l),h.computeVertexNormals(),h}function fr({width:s=2.2,height:e=8,position:t=new j,facing:o=new j(0,0,1),seed:i=1,foamDetail:a=2}={}){let n=ec(i*7919+3),l=new Fe;l.name="waterfall",l.position.copy(t);let h=o.clone();h.y=0,h.lengthSq()<1e-6&&h.set(0,0,1),h.normalize(),l.quaternion.setFromUnitVectors(new j(0,0,1),h);let c=Math.min(1.2,.18*e+.2),r={value:0},u=()=>vt.clone(Kt.fog),f=new He({name:"PetalwindWaterfall",uniforms:{...u(),uTime:r,uSize:{value:new Pe(s,e)},uCyan:{value:new V(D.waterMid).lerp(new V(D.waterShallow),.35)},uDeep:{value:new V(D.waterDeep).lerp(new V(D.waterMid),.35)},uShallow:{value:new V(D.waterShallow)},uWhite:{value:new V(D.waterFoam)}},vertexShader:$l,fragmentShader:ql,side:Ze,fog:!0}),p=new we(tc(s,e,c),f);p.name="waterfallRibbon",l.add(p);let d=[],y=Math.max(4,Math.round(s/.38));for(let G=0;G<y;G++){let K=y===1?.5:G/(y-1),te=(K-.5)*s*.98,C=.26+.1*n()+.08*(1-Math.abs(K-.5)*2);d.push({p:[te,.02+.05*n(),.12+.08*n()],s:[C*1.15,C*.8,C],anim:[n()*6.28,2+n()*1.5,0,0]})}let E=c+.05,g=Math.max(7,Math.round(s*4.5));for(let G=0;G<g;G++){let K=G/g*Math.PI*2+n()*.5,te=(.35+.35*n())*s*.55,C=(.34+.3*n())*Math.min(1.4,.55+s*.25);d.push({p:[Math.cos(K)*te*1.2,-e+.05+.1*n(),E+Math.sin(K)*te*.6],s:[C,C*.9,C],anim:[n()*6.28,1.6+n()*1.4,1,1]})}d.push({p:[0,-e+.1,E],s:[s*.38,s*.3,s*.32],anim:[0,1.8,1,.6]});let v=Math.max(5,Math.round(s*3));for(let G=0;G<v;G++){let K=(.22+.2*n())*Math.min(1.4,.55+s*.25);d.push({p:[(n()-.5)*s*.9,-e+.25,E+(n()-.3)*.5],s:[K,K,K],anim:[G/v+n()*.1,.45+n()*.25,2,.9+n()*.8]})}let m=new qi(1,a),b=new Float32Array(d.length*4);d.forEach((G,K)=>b.set(G.anim,K*4)),m.setAttribute("aAnim",new vs(b,4));let x=new He({name:"PetalwindFoamPuffs",uniforms:{...u(),uTime:r,uSunDirView:ze.uSunDirView,uLit:{value:new V(D.waterFoam)},uShade:{value:new V(D.cloudShade).lerp(new V(D.waterShallow),.35)},uRimCol:{value:new V(D.cloudRim)}},vertexShader:Xl,fragmentShader:Jl,fog:!0}),H=new st(m,x,d.length);H.name="waterfallFoam";let M=new $e,A=new tt;d.forEach((G,K)=>{M.compose(new j(...G.p),A,new j(...G.s)),H.setMatrixAt(K,M)}),H.instanceMatrix.needsUpdate=!0,H.computeBoundingSphere(),H.boundingSphere.radius+=2.5,l.add(H);let F=s*1.25+.6,z=new Xe(F*2,F*2);z.rotateX(-Math.PI/2);let L=new He({name:"PetalwindSplash",uniforms:{...u(),uTime:r,uFoam:{value:new V(D.waterFoam)},uTint:{value:new V(D.caustic)}},vertexShader:Zl,fragmentShader:Ql,fog:!0,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4}),U=new we(z,L);return U.name="waterfallSplash",U.position.set(0,-e+.1,E),l.add(U),{group:l,update(G){r.value=G}}}var pr=["fog_pars_vertex","fog_vertex","fog_pars_fragment","fog_fragment"],Co=null;function dr(s={}){let e=s.waterY??-3.2,t=(s.sun??xt).clone().normalize();if(!Co){Co={};for(let i of pr)Co[i]=Ct[i]}let o=`
#define JF_BASE_Y ${e.toFixed(3)}
#define JF_FALL ${(s.falloff??.075).toFixed(4)}
#define JF_TOP ${(s.top??.5).toFixed(3)}
#define JF_MAX ${(s.max??.93).toFixed(3)}
#define JF_WARM ${(s.warm??.85).toFixed(3)}
#define JF_SUN vec3(${t.x.toFixed(4)}, ${t.y.toFixed(4)}, ${t.z.toFixed(4)})
#define JF_WARM_COL ${Fa(Da(s.warmCol??Te.fogWarm))}
#define JF_MID_COL ${Fa(Da(s.midCol??Te.fogMid))}
#define JF_COOL_NEAR ${(s.coolRange?.[0]??45).toFixed(1)}
#define JF_COOL_FAR ${(s.coolRange?.[1]??150).toFixed(1)}
`;return Ct.fog_pars_vertex=`
#ifdef USE_FOG
  varying float vFogDepth;
  varying vec3 vFogWorld;
#endif`,Ct.fog_vertex=`
#ifdef USE_FOG
  vFogDepth = - mvPosition.z;
  vFogWorld = transpose(mat3(viewMatrix)) * (mvPosition.xyz - viewMatrix[3].xyz);
#endif`,Ct.fog_pars_fragment=`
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
#endif`,Ct.fog_fragment=`
#ifdef USE_FOG
  gl_FragColor.rgb = mix(gl_FragColor.rgb, jfColor(vFogWorld), jfAmount(vFogWorld, vFogDepth));
#endif`,{uninstall:ti}}function ti(){if(Co){for(let s of pr)Ct[s]=Co[s];Co=null}}var oc=`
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
}`,sc=`
uniform vec3 uZenith, uMid, uHorizon, uWarm, uWarmHi, uCoolLo, uCoolHi, uSunCore, uSunGlow, uCloudLit, uCloudShade;
uniform vec3 uSun;
uniform float uTime, uClouds, uRidge, uSunCone;
varying vec3 vDir;
#include <fog_pars_fragment>
${it}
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
}`;function mr(s={}){let e=a=>new V(a),t=vt.merge([Kt.fog,{uZenith:{value:e(Te.skyZenith)},uMid:{value:e(Te.skyMid)},uHorizon:{value:e(Te.skyHorizon)},uWarm:{value:e(Te.skyWarm)},uWarmHi:{value:e(Te.skyWarmHi)},uCoolLo:{value:e(Te.skyCoolLo)},uCoolHi:{value:e(Te.skyCoolHi)},uSunCore:{value:e(Te.sunCore)},uSunGlow:{value:e(Te.sunGlow)},uCloudLit:{value:e(Te.cloudLit)},uCloudShade:{value:e(Te.cloudShade)},uSun:{value:(s.sun??xt).clone()},uClouds:{value:s.clouds??1},uRidge:{value:s.ridge??1},uSunCone:{value:0}}]);t.uTime=ze.uTime;let o=new He({name:"JungleSky",uniforms:t,vertexShader:oc,fragmentShader:sc,side:wo,depthWrite:!1,fog:!0}),i=new we(new be(500,40,20),o);return i.name="env-sky",i.renderOrder=1e3,i.frustumCulled=!1,i.matrixAutoUpdate=!1,{mesh:i,uniforms:t,dispose(){i.geometry.dispose(),o.dispose()}}}var Os=20,oi=20,Us=8,ac=`
varying vec3 vWPos;
#include <fog_pars_vertex>
void main() {
  vec4 world = modelMatrix * vec4(position, 1.0);
  vWPos = world.xyz;
  vec4 mvPosition = viewMatrix * world;
  gl_Position = projectionMatrix * mvPosition;
  #include <fog_vertex>
}`,ic=`
#define MAX_BOX ${Os}
#define MAX_CIRC ${oi}
#define MAX_POOLS ${Us}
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
${it}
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
}`;function gr(s={}){let e=s.waterY??-3.2,t=s.zNear??6,o=s.zFar??-560,i=s.width??1200,a=new Xe(i,t-o,4,8);a.rotateX(-Math.PI/2),a.translate(0,0,(t+o)/2);let n=x=>new V(x),l=[],h=[];for(let x=0;x<Os;x++)l.push(new Rt(1e5,1e5,1e5,1e5));for(let x=0;x<oi;x++)h.push(new Rt(1e5,1e5,.1,0));let c=vt.merge([Kt.fog,{uBoxes:{value:[]},uCircs:{value:[]},uNBox:{value:0},uNCirc:{value:0},uPools:{value:[]},uNPools:{value:0},uDeep:{value:n(Te.waterDeep)},uMid:{value:n(Te.waterMid)},uShallow:{value:n(Te.waterShallow)},uReflCanopy:{value:n(Te.waterReflCanopy)},uReflMist:{value:n(Te.waterReflMist)},uFoam:{value:n(Te.foam)},uSunGlow:{value:n(Te.sunGlow)},uSunCore:{value:n(Te.sunCore)},uWarmSky:{value:n(14673586)},uSun:{value:xt.clone()},uDetail:{value:s.tier==="low"?.6:1},uLowMist:{value:s.lowMist??.3},uMistCool:{value:n(Te.waterMist??Te.mistCool)},uMistWarm:{value:n(14281924)},uBoxR:{value:[]}}]);c.uTime=ze.uTime,c.uBoxes.value=l;let r=new Array(Os).fill(.3);c.uBoxR.value=r,c.uCircs.value=h;let u=[];for(let x=0;x<Us;x++)u.push(new Rt(1e5,1e5,1,0));c.uPools.value=u;let f=[],p=new He({name:"JungleWater",uniforms:c,vertexShader:ac,fragmentShader:ic,fog:!0,defines:s.tier==="low"?{WATER_LITE:1}:{}}),d=new we(a,p);d.name="env-water",d.position.y=e,d.frustumCulled=!1;let y=[],E=[],g=s.tier==="low"?10:Os,v=s.tier==="low"?10:oi,m=NaN,b={mesh:d,material:p,addShoreBox(x,H,M,A,F=.3){y.push({x0:x,z0:H,x1:M,z1:A,r:F,cx:(x+M)/2}),m=NaN},addShoreCircle(x,H,M,A=0){E.push({x,z:H,r:M,kind:A,cx:x}),m=NaN},setPools(x){f=x.slice(),m=NaN},visiblePools:[],update(x){if(d.position.x=Math.round(x/4)*4,Math.abs(x-m)<1)return;m=x;let H=f.filter(L=>Math.abs(L.x-x)<40+Math.max(0,-L.z)*.75).sort((L,U)=>Math.abs(L.x-x)-Math.abs(U.x-x)).slice(0,Us);for(let L=0;L<Us;L++){let U=H[L];U?u[L].set(U.x,U.z,U.w,U.i):u[L].set(1e5,1e5,1,0)}c.uNPools.value=H.length,b.visiblePools=H;let M=(L,U,G)=>U>x-26-Math.max(0,-G)*.75&&L<x+26+Math.max(0,-G)*.75,A=(L,U)=>Math.abs(L.cx-x)-Math.abs(U.cx-x),F=y.filter(L=>M(L.x0,L.x1,L.z1)).sort(A).slice(0,g);F.forEach((L,U)=>{l[U].set(L.x0,L.z0,L.x1,L.z1),r[U]=L.r}),c.uNBox.value=F.length;let z=E.filter(L=>M(L.x-L.r,L.x+L.r,L.z)).sort(A).slice(0,v);z.forEach((L,U)=>h[U].set(L.x,L.z,L.r,L.kind)),c.uNCirc.value=z.length},dispose(){a.dispose(),p.dispose()}};return b}var At=s=>new V(s);function Vs(s,e){let t=s.attributes.position,o=new Float32Array(t.count*3),i=new V;for(let a=0;a<t.count;a++)e(t.getX(a),t.getY(a),t.getZ(a),i),o[a*3]=i.r,o[a*3+1]=i.g,o[a*3+2]=i.b;return s.setAttribute("color",new Me(o,3)),s}function nc(){let t=[0,.02,0],o=[],i=[],a=[];for(let u=0;u<=18;u++){let f=.225+u/18*(Math.PI*2-.45);i.push([Math.cos(f)*.62,.015,Math.sin(f)*.62]),a.push([Math.cos(f),.05+.02*Math.sin(f*5),Math.sin(f)])}for(let u of i)t.push(...u);for(let u of a)t.push(...u);let n=19;for(let u=0;u<18;u++){o.push(0,1+u+1,1+u);let f=1+u,p=1+u+1,d=1+n+u,y=1+n+u+1;o.push(f,p,d,p,y,d)}let l=new Ie;l.setAttribute("position",new _e(t,3)),l.setIndex(o),l.computeVertexNormals();let h=At(1325602),c=At(2841134),r=At(5603124);return Vs(l.toNonIndexed(),(u,f,p,d)=>{let y=Math.hypot(u,p),E=Math.atan2(p,u),g=Math.pow(Math.abs(Math.cos(E*4.5)),12);d.copy(c).lerp(r,Math.min(1,y*.8)).lerp(h,g*.35+(y<.1?.5:0))})}function rc(){let s=[],e=new be(.2,6,4,0,Math.PI*2,0,Math.PI/2);e.scale(.55,1.5,1),e.translate(0,0,.12);for(let l=0;l<2;l++){let h=l?6:8;for(let c=0;c<h;c++){let r=e.clone();r.rotateX(l?-.35:-.9),r.rotateY(c/h*Math.PI*2+l*.3),l&&r.scale(.8,.9,.8),s.push(r.toNonIndexed())}}let t=new be(.07,6,4);t.translate(0,.08,0),s.push(t.toNonIndexed());for(let l of s)for(let h of Object.keys(l.attributes))h!=="position"&&h!=="normal"&&l.deleteAttribute(h);let o=Le(s,!1),i=At(D.flowerMagenta),a=At(D.flowerWhite),n=At(D.flowerYellow);return Vs(o,(l,h,c,r)=>{Math.hypot(l,c)<.075&&h>.04?r.copy(n):r.copy(a).lerp(i,Ee.clamp(h/.3,0,1)*.85)})}function lc(){let s=new Bt;s.moveTo(0,0),s.bezierCurveTo(.25,.22,.7,.2,1,0),s.bezierCurveTo(.7,-.2,.25,-.22,0,0);let e=new Yt(s,5);return e.rotateX(-Math.PI/2),e.translate(-.5,.01,0),e.computeVertexNormals(),Vs(e.toNonIndexed(),(t,o,i,a)=>a.setRGB(1,1,1).multiplyScalar(.85+.15*(t+.5)))}function cc(){let s=[],e=to(5);for(let n=0;n<9;n++){let l=1.1+e()*1.3,h=.07+e()*.04,c=new Xe(h,l,1,4);c.translate(0,l/2,0);let r=c.attributes.position,u=(e()-.3)*.5;for(let f=0;f<r.count;f++){let p=r.getY(f)/l;r.setX(f,r.getX(f)*(1-p*.9)+u*p*p*l*.5)}c.rotateY(e()*Math.PI),c.translate((e()-.5)*.5,0,(e()-.5)*.4),c.computeVertexNormals(),s.push(c.toNonIndexed())}for(let n of s)for(let l of Object.keys(n.attributes))l!=="position"&&l!=="normal"&&n.deleteAttribute(l);let t=Le(s,!1),o=At(1853994),i=At(5016116),a=At(13157482);return Vs(t,(n,l,h,c)=>{let r=Math.min(1,l/2.2);c.copy(o).lerp(i,Math.min(1,r*2)).lerp(a,Math.max(0,r-.55)*1.6)})}function Is(s,{amp:e=.05,drift:t=0}={}){let o=Be(s),i=o.onBeforeCompile;o.onBeforeCompile=n=>{i(n),n.uniforms.uTime=ze.uTime,n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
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
gl_Position = projectionMatrix * mvPosition;`)};let a=o.customProgramCacheKey();return o.customProgramCacheKey=()=>`${a}-sway-${e}-${t}`,o}function vr(s){let e=s.waterY??-3.2,t=s.tier??"high",o=to(s.seed??11),i=new Fe;i.name="env-water-dressing";let a=t==="low"?.45:t==="med"?.75:1,n=new $e,l=new tt,h=new gt,c=new j,r=new j,u=(M,A,F=.4)=>s.boxes.some(z=>M>z.x0-F&&M<z.x1+F&&A>z.z0-F&&A<z.z1+F)||s.circles.some(z=>Math.hypot(M-z.x,A-z.z)<z.r+F+(z.kind?2.5:0)),f=[],p=[],d=Math.round((s.xMax-s.xMin)/9*a),y=[...s.boxes.map(M=>({x:M.x0+o()*(M.x1-M.x0),z:M.z0-1.2-o()*1.5})),...s.circles.filter(M=>!M.kind).map(M=>({x:M.x+(o()-.5)*M.r*2,z:M.z+M.r+.8}))];for(let M=0;M<d;M++){let A=y.length&&o()<.7?y[Math.floor(o()*y.length)]:null,F=A?A.x:s.xMin+o()*(s.xMax-s.xMin),z=A?A.z:-4-Math.pow(o(),1.4)*26,L=3+Math.floor(o()*9);for(let U=0;U<L;U++){let G=F+(o()-.5)*3.2,K=z+(o()-.5)*2.2;if(u(G,K))continue;let te=.28+Math.pow(o(),2)*.55;f.push({x:G,z:K,s:te,ry:o()*Math.PI*2}),o()<.12&&p.push({x:G+.05,z:K,s:.8+o()*.5})}}let E=new st(nc(),Is({vertexColors:!0,rim:.12,sheen:.18,spec:.1},{amp:0,drift:.02}),f.length),g=[16777215,14213320,12108968,13215114,10464908].map(At);if(f.forEach((M,A)=>{h.set((o()-.5)*.06,M.ry,(o()-.5)*.06),l.setFromEuler(h),n.compose(r.set(M.x,e+.01+A*4e-4,M.z),l,c.set(M.s,M.s,M.s)),E.setMatrixAt(A,n),E.setColorAt(A,g[o()<.5?0:1+Math.floor(o()*4)])}),E.receiveShadow=!0,i.add(E),p.length){let M=new st(rc(),Is({vertexColors:!0,rim:.7,sheen:.1,emissive:3803680,emissiveIntensity:.25},{amp:0,drift:.02}),p.length);p.forEach((A,F)=>{h.set(0,o()*6.28,0),l.setFromEuler(h),n.compose(r.set(A.x,e+.03,A.z),l,c.setScalar(A.s)),M.setMatrixAt(F,n)}),i.add(M)}let v=Math.round((s.xMax-s.xMin)*1.4*a),m=[14263361,12083502,10274122,7313978,14729312].map(At),b=new st(lc(),Is({vertexColors:!0,rim:.3,sheen:.2},{amp:0,drift:.35}),v),x=0;for(let M=0;M<v;M++){let A=s.xMin+o()*(s.xMax-s.xMin),F=-3.2-Math.pow(o(),1.2)*30;if(u(A,F,.2))continue;h.set(0,o()*Math.PI*2,0),l.setFromEuler(h);let z=.18+o()*.22;n.compose(r.set(A,e+.012,F),l,c.set(z,z,z)),b.setMatrixAt(x,n),b.setColorAt(x,m[Math.floor(o()*m.length)]),x++}b.count=x,i.add(b);let H=[];for(let M of s.boxes){let A=Math.max(1,Math.round((M.x1-M.x0)*.5*a));for(let F=0;F<A;F++)o()<.8&&H.push({x:M.x0+o()*(M.x1-M.x0),z:M.z0-.35-o()*.7,s:.6+o()*.6})}for(let M of s.circles){if(M.kind)continue;let A=Math.round(2*a+o()*2);for(let F=0;F<A;F++){let z=o()*Math.PI*2;H.push({x:M.x+Math.cos(z)*(M.r+.3),z:M.z+Math.sin(z)*(M.r+.3),s:.7+o()*.7})}}if(H.length&&s.reeds!==!1){let M=new st(cc(),Is({vertexColors:!0,rim:.6,sheen:.15,side:Ze},{amp:.04,drift:0}),H.length);H.forEach((A,F)=>{h.set(0,o()*6.28,0),l.setFromEuler(h),n.compose(r.set(A.x,e-.1,A.z),l,c.set(A.s,A.s*(.8+o()*.5),A.s)),M.setMatrixAt(F,n)}),M.castShadow=!1,i.add(M)}return{group:i,counts:{pads:f.length,lotus:p.length,leaves:x,reeds:H.length},dispose(){i.traverse(M=>{M.isMesh&&(M.geometry.dispose(),M.material.dispose())})}}}var js=8,hc=`
varying vec3 vWPos;
void main() {
  vec4 w = modelMatrix * vec4(position, 1.0);
  vWPos = w.xyz;
  gl_Position = projectionMatrix * viewMatrix * w;
}`,uc=`
#define MAX_POOLS ${js}
uniform float uTime, uDensity, uBaseY, uTopY, uSeed, uDrift, uScale, uWater, uBand;
uniform vec3 uCool, uWarm, uSun;
uniform vec4 uPools[MAX_POOLS];   // x, z, half width, intensity (god-ray landings)
uniform int uNPools;
varying vec3 vWPos;
${it}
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
}`,fc=[{z:-34,h:8,d:.12,sc:1.1,dr:.006,tiers:["high"]},{z:-48,h:13,d:.18,sc:.9,dr:-.005,tiers:["low","med","high"]},{z:-76,h:20,d:.27,sc:.7,dr:.004,tiers:["med","high"]},{z:-112,h:30,d:.38,sc:.5,dr:-.003,tiers:["low","med","high"]}],pc=[];function xr(s={}){let e=s.waterY??-3.2,t=s.tier??"high",o=s.camZ??17,i=Math.max(1.6,s.aspect??1.78),a=new Fe;a.name="env-mist";let n=[],l=u=>new V(u),h=[];for(let u=0;u<js;u++)h.push(new Rt(1e5,0,1,0));let c={value:0},r=(u,f,p)=>{if(!u.tiers.includes(t))return;let y=(o-u.z)*.3*i*2.4+40,E=e-(p?.15:.6),g=e+u.h,v=new Xe(y,g-E,1,1);v.translate(0,(g+E)/2,0);let m={uTime:ze.uTime,uDensity:{value:u.d*(s.density??1)},uBaseY:{value:E},uTopY:{value:g},uWater:{value:e},uSeed:{value:f*17.3+(p?5.1:0)},uDrift:{value:u.dr},uScale:{value:u.sc},uBand:{value:p?1:0},uCool:{value:l(Te.mistCool)},uWarm:{value:l(Te.mistWarm)},uSun:{value:xt.clone()},uPools:{value:h},uNPools:c},b=new He({name:p?"JungleMistBand":"JungleMist",uniforms:m,vertexShader:hc,fragmentShader:uc,transparent:!0,depthWrite:!1,fog:!1}),x=new we(v,b);x.position.z=u.z,x.frustumCulled=!1,x.renderOrder=2,x.userData.z=u.z,x.name=p?"env-mist-band":"env-mist-sheet",a.add(x),n.push(x)};return fc.forEach((u,f)=>r(u,f,!1)),pc.forEach((u,f)=>r(u,f,!0)),{group:a,sheets:n,setPools(u){let f=Math.min(js,u.length);for(let p=0;p<js;p++)p<f?h[p].set(u[p].x,u[p].z,u[p].w,u[p].i):h[p].set(1e5,0,1,0);c.value=f},update(u){for(let f of n)f.position.x=u},dispose(){for(let u of n)u.geometry.dispose(),u.material.dispose()}}}var dc=`
attribute vec3 aRay;   // seed, intensity, kind (1 = hero)
varying vec2 vUv; varying vec3 vRay; varying vec3 vWPos;
void main() {
  vUv = uv; vRay = aRay;
  vec4 w = modelMatrix * vec4(position, 1.0);
  vWPos = w.xyz;
  gl_Position = projectionMatrix * viewMatrix * w;
}`,mc=`
uniform float uTime, uWaterY, uGain;
uniform vec3 uColor, uHot;
varying vec2 vUv; varying vec3 vRay; varying vec3 vWPos;
${it}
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
}`,gc=`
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
}`,vc=`
uniform vec3 uColor;
varying float vA;
void main() {
  if (vA < 0.01) discard;
  vec2 c = gl_PointCoord - 0.5;
  float r = length(c);
  float a = smoothstep(0.5, 0.0, r);
  a = a * a * vA;
  gl_FragColor = vec4(uColor * a * 1.5, 1.0);
}`;function yr(s){let e=s.tier??"high",t=s.waterY??-3.2,o=s.topY??24,i=to(s.seed??7),a=[],n=()=>.33+i()*.2,l=30,h=s.heroZ??-37,c=(s.gaps??[]).slice().sort((A,F)=>A.x-F.x),r=[];for(let A=s.xMin;A<s.xMax;A+=l){let F=c.filter(z=>z.x>=A&&z.x<A+l).sort((z,L)=>(L.w??3)-(z.w??3));if(F.length){let z=F[0];a.push({x:z.x,z:h-i()*4,w:Math.min(3.6,Math.max(2.2,(z.w??3)*.7)),tilt:n(),inten:z.i??1,seed:i(),hero:!0}),r.push(z.x);let L=F.find(U=>Math.abs(U.x-z.x)>l*.45);L&&i()<.35&&(a.push({x:L.x,z:h-2-i()*4,w:Math.min(2.8,Math.max(1.8,(L.w??3)*.5)),tilt:n(),inten:.6,seed:i(),hero:!0}),r.push(L.x))}else{let z=A+l*(.3+i()*.4);a.push({x:z,z:h-i()*4,w:2.4+i()*1.2,tilt:n(),inten:.8,seed:i(),hero:!0}),r.push(z)}}for(let A=s.xMin-10;A<s.xMax+10;A+=14+i()*10)r.some(F=>Math.abs(F-A)<9)||a.push({x:A,z:-33-i()*10,w:.8+i()*1.4,tilt:n(),inten:.12+i()*.14,seed:i(),hero:!1});let u=s.avoid??[];if(e!=="low")for(let A=s.xMin-20;A<s.xMax+20;A+=40+i()*24){let F=3+i()*3,z=n(),L=-46-i()*20,U=.16+i()*.12,G=i(),K=A+(o-t)*Math.tan(z)+F*1.5;u.some(te=>K>te.x0&&A-F<te.x1)||a.push({x:A,z:L,w:F,tilt:z,inten:U,seed:G,hero:!1})}for(let A of s.landmarks??[]){let F=n(),z=o+14,L=A.y??t+12;a.push({x:A.x-(z-L)*Math.tan(F),z:A.z+4,w:A.w??12,tilt:F,inten:.9,seed:i(),hero:!0,far:!0,top:z,bottom:L-6})}let f=[],p=[],d=[],y=[],E=(A,F,z)=>[A*Math.cos(z)-F*Math.sin(z),A*Math.sin(z)+F*Math.cos(z)],g=[];for(let A of a){let F=A.top??o+(i()-.5)*4,z=A.bottom??t-.2,L=(F-z)/Math.cos(A.tilt),U=A.w*.45,G=A.w*(A.far?1.5:2.1),K=f.length/3,te=[[-U/2,0,0,1],[U/2,0,1,1],[-G/2,-L,0,0],[G/2,-L,1,0]];for(let[C,O,B,oe]of te){let[ae,he]=E(C,O,A.tilt);f.push(A.x+ae,F+he,A.z),p.push(B,oe),d.push(A.seed*10,A.inten,A.far?2:A.hero?1:0)}y.push(K,K+2,K+1,K+1,K+2,K+3),A.top=F,A.L=L,A.landX=A.x+(F-t)*Math.tan(A.tilt),A.wAt=C=>(U+(G-U)*((F-C)/(F-z)))/2,A.hero&&!A.far&&g.push({x:A.landX,z:A.z,w:A.wAt(t),i:A.inten})}let v=new Ie;v.setAttribute("position",new _e(f,3)),v.setAttribute("uv",new _e(p,2)),v.setAttribute("aRay",new _e(d,3)),v.setIndex(y);let m=new He({name:"JungleRays",vertexShader:dc,fragmentShader:mc,uniforms:{uTime:ze.uTime,uWaterY:{value:t},uGain:{value:e==="low"?.36:.42},uColor:{value:new V(Te.ray)},uHot:{value:new V(16765562)}},transparent:!0,depthWrite:!1,blending:bt,side:Ze,fog:!1}),b=new we(v,m);b.name="env-rays",b.renderOrder=6,b.frustumCulled=!1;let x=new Fe;x.add(b);let H=null,M=e==="high"?110:e==="med"?60:0;if(M){let A=[],F=[],z=[];for(let G of a)if(!(!G.hero||G.far))for(let K=0;K<M*G.inten;K++){let te=.2+Math.pow(i(),.7)*.78,C=(i()-.5)*2*Math.pow(i(),.5),[O,B]=E(0,-te*G.L,G.tilt),oe=G.top+B;oe<t+.3||(A.push(G.x+O+C*G.wAt(oe)*.8,oe,G.z+(i()-.5)*2),F.push(i()*100,(1-Math.abs(C)*.6)*G.inten,.5+i()*.9,i()*6.28),z.push(G.landX,Math.tan(G.tilt),G.wAt(oe)))}let L=new Ie;L.setAttribute("position",new _e(A,3)),L.setAttribute("aMote",new _e(F,4)),L.setAttribute("aShaft",new _e(z,3));let U=new He({name:"JungleMotes",vertexShader:gc,fragmentShader:vc,uniforms:{uTime:ze.uTime,uPx:{value:s.pixelRatio??1},uWaterY:{value:t},uColor:{value:new V(Te.mote)}},transparent:!0,depthWrite:!1,blending:bt,fog:!1});H=new xs(L,U),H.name="env-motes",H.frustumCulled=!1,H.renderOrder=7,x.add(H)}return{group:x,shafts:a,rays:b,motes:H,pools:g,setPixelRatio(A){H&&(H.material.uniforms.uPx.value=A)},dispose(){v.dispose(),m.dispose(),H&&(H.geometry.dispose(),H.material.dispose())}}}var wr=`
vec3 wfCap(vec3 c, vec2 cap) {
  float mx = max(c.r, max(c.g, c.b)), mn = min(c.r, min(c.g, c.b));
  float s = mx > 1e-4 ? (mx - mn) / mx : 0.0;
  if (s > cap.y) c = mix(vec3(mx), c, cap.y / s);
  if (mx > cap.x) c *= cap.x / mx;
  return c;
}`,xc=`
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
}`,yc=`
uniform float uTime, uSeed;
uniform vec2 uSize, uCap;
uniform vec3 uCore, uStreak, uFoam, uWarm;
varying vec2 vUv;
varying vec3 vWPos;
#include <fog_pars_fragment>
${it}
${wr}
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
}`,wc=`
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
}`,bc=`
uniform float uTime;
uniform vec2 uCap;
uniform vec3 uCool, uWarm, uSpray;
varying vec2 vUv;
varying vec2 vCard;
varying vec3 vWPos;
#include <fog_pars_fragment>
${it}
${wr}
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
}`;function Ec(s,e,t){let a=[],n=[],l=[];for(let c=0;c<=36;c++){let r=c/36,u=r*1.02;for(let f=0;f<=8;f++){let p=f/8,d=2*p-1;a.push(d*.5*s*(1+.22*u),-u*e,t*Math.sqrt(u)+.16*s*.5*(1-d*d)),n.push(p,1-r)}}for(let c=0;c<36;c++)for(let r=0;r<8;r++){let u=c*9+r,f=u+1,p=u+8+1,d=p+1;l.push(u,p,f,f,p,d)}let h=new Ie;return h.setAttribute("position",new _e(a,3)),h.setAttribute("uv",new _e(n,2)),h.setIndex(l),h.computeBoundingSphere(),h}function Mc(s){let e=[],t=[],o=[],i=[];s.forEach((l,h)=>{let c=[[-1,0],[1,0],[-1,1],[1,1]];for(let[u,f]of c)e.push(l.x,l.y,l.z),t.push(u,f,l.seed,l.a),o.push(l.hw,l.h);let r=h*4;i.push(r,r+1,r+2,r+1,r+3,r+2)});let a=new Ie;a.setAttribute("position",new _e(e,3)),a.setAttribute("aCard",new _e(t,4)),a.setAttribute("aSize",new _e(o,2)),a.setIndex(i);let n=Math.max(...s.map(l=>Math.hypot(l.hw,l.h)))+1;return a.boundingSphere=new Bo(new j(0,s[0].y+n*.4,s[0].z),n*1.2),a}function si(s={}){let e=s.width??4,t=s.height??24,o=s.seed??1,i=new Fe;i.name="env-waterfall",i.position.copy(s.position??new j);let a=Math.min(1.4,.05*t+.3),n=E=>new V(E),l=new Pe(...s.cap??[.85,.5]),h=()=>vt.clone(Kt.fog),c=new He({name:"JungleWaterfall",uniforms:{...h(),uTime:ze.uTime,uSeed:{value:o*17.1},uSize:{value:new Pe(e,t)},uCap:{value:l},uCore:{value:n(3039064)},uStreak:{value:n(10273460)},uFoam:{value:n(15002850)},uWarm:{value:n(16767392)}},vertexShader:xc,fragmentShader:yc,transparent:!0,depthWrite:!1,side:Ze,fog:!0}),r=new we(Ec(e,t,a),c);r.name="env-waterfall-ribbon",r.renderOrder=2,i.add(r);let u=-t,f=a+.6,p=[{x:0,y:u-.3,z:f+.4,hw:e*1.35,h:e*1.25,seed:o*1.3,a:.75},{x:-e*.35,y:u-.2,z:f+.9,hw:e*.8,h:e*1.6,seed:o*2.7+5,a:.6},{x:e*.4,y:u-.2,z:f+1.2,hw:e*.65,h:e*1.05,seed:o*3.9+11,a:.5}];s.tier==="low"&&(p.length=1);let d=new He({name:"JungleWaterfallPlume",uniforms:{...h(),uTime:ze.uTime,uCap:{value:new Pe(.92,.3)},uCool:{value:n(Te.mistCool)},uWarm:{value:n(Te.mistWarm)},uSpray:{value:n(16774364)}},vertexShader:wc,fragmentShader:bc,transparent:!0,depthWrite:!1,fog:!0}),y=new we(Mc(p),d);return y.name="env-waterfall-plume",y.renderOrder=2,i.add(y),{group:i,ribbon:r,plume:y,base:new j(i.position.x,i.position.y-t,i.position.z+a),update(){},dispose(){r.geometry.dispose(),c.dispose(),y.geometry.dispose(),d.dispose()}}}var Tc=1.4,Sc=-2.3,br={rock_mossy_a:.7,rock_mossy_b:.6,ruin_pillar_a:.45,ruin_pillar_b:.6,jungle_tree_giant:1.4,ruin_head:1.1,palm_tree:.2,temple_stepped:4};function kc(s){let e=s.s??1,t=io(s.name)?Va(s.name):null;if(s.name==="ruin_arch"){let i=t?(t.max.x-t.min.x)/2:2.2,a=t?(t.max.z-t.min.z)/2:.6,n=Math.cos(s.ry??0);return[{x:s.x-(i-a)*e*n,z:s.z,r:a*e*1.05},{x:s.x+(i-a)*e*n,z:s.z,r:a*e*1.05}]}if(s.name==="palm_tree")return[];let o=t?Math.min(Math.min(t.max.x-t.min.x,t.max.z-t.min.z)*.3,(br[s.name]??1)*1.3):br[s.name];return o==null?[]:[{x:s.x,z:s.z,r:o*e}]}function Rc(s,e){for(let t of s.children)if(t.name===e.name&&t.visible&&Math.abs(t.position.x-e.x)<.05&&Math.abs(t.position.z-e.z)<.05)return!0;return!1}function Er(s,e,t,o,i=1){let a=to(i*7919+13),n=(t-s)/2,l=(o-e)/2,h=(s+t)/2,c=(e+o)/2,r=n>=l,u=r?n:l,f=Math.max(.4,r?l:n),p=Math.max(1,Math.min(5,Math.round(u/f)+1));if(p===1)return[{x:h,z:c,r:Math.max(n,l)*.95}];let d=[];for(let y=0;y<p;y++){let E=p===1?0:y/(p-1)*2-1,g=E*(u-f*.75)+(a()-.5)*f*.35,v=(a()-.5)*f*.35,m=f*(.85+a()*.3)*(1-Math.abs(E)*.18);d.push(r?{x:h+g,z:c+v,r:m}:{x:h+v,z:c+g,r:m})}return d}var Cc=0;function Mr(s){let{scene:e,camera:t}=s,o=s.tier??"high",i=s.waterY??-3.2,a=s.level,n=a?.map,l=n?.w??200,h=(s.sunDir??Ko).clone().normalize(),c=[],r=[],u=[],f=B=>(e.add(B),u.push(B),B);dr({waterY:i,sun:xt,top:.42}),r.push(ti);let p=e.fog,d=e.background;e.fog=new gs(Te.fogCool,24,290),e.background=new V(Te.fogCool);let y=s.hemi,E=s.sun,g=!E;y||(y=f(new Es(Te.hemiSky,Te.hemiGround,1.05)),y.name="env-hemi"),y.color.set(Te.hemiSky),y.groundColor.set(Te.hemiGround),y.intensity=1.05;let v=o==="high"?2048:o==="med"?1536:1024;if(g){E=new Ms(Te.sunLight,2.75),E.name="env-sun",E.castShadow=!0,E.shadow.mapSize.set(v,v),Object.assign(E.shadow.camera,{left:-16,right:16,top:12,bottom:-10,near:1,far:70}),E.shadow.bias=-6e-4,E.shadow.normalBias=.03,f(E),f(E.target);let B=new j,oe=()=>{s.shadowFocus?B.copy(s.shadowFocus()):Yn(t,B);let ae=32/v,he=Math.round(B.x/ae)*ae,ne=Math.round(B.y/ae)*ae;E.target.position.set(he,ne,0),E.position.set(he+h.x*30,ne+h.y*30,h.z*30)};oe(),c.push(oe)}if(E.color.set(Te.sunLight),E.intensity=2.75,E.shadow.radius=2,s.visualSunDir?.isVector3&&s.visualSunDir.copy(xt),s.layers&&s.gradeLayerMist!==!1){let B=new Set,oe=new V(Te.mistNear),ae=new V(Te.mistMid),he=new V(Te.mistFar),ne=new j;s.layers.traverse(de=>{let xe=de.material?.userData?.grade;if(!xe?.uMistColor||B.has(xe))return;B.add(xe),de.getWorldPosition(ne);let k=null;de.isInstancedMesh?(de.boundingSphere||de.computeBoundingSphere(),k=de.boundingSphere):(de.geometry&&!de.geometry.boundingSphere&&de.geometry.computeBoundingSphere(),k=de.geometry?.boundingSphere);let P=k?ne.z+k.center.z:ne.z,Y=Ee.smoothstep(-P,14,40),J=Ee.smoothstep(-P,45,110);xe.uMistColor.value.copy(oe).lerp(ae,Y).lerp(he,J)})}let m=mr({sun:xt,clouds:o==="low"?0:1});f(m.mesh),r.push(m.dispose);let b=gr({waterY:i,tier:o});f(b.mesh),r.push(b.dispose);let x=[],H=[];if(n){for(let B of Wt(n,De.SOLID))B.yBottom===0&&x.push({x0:B.x0-.12,z0:Sc-.12,x1:B.x1+.12,z1:Tc+.12});for(let B of Wt(n,De.STONE))B.yBottom===0&&x.push({x0:B.x0,z0:-.55,x1:B.x1,z1:.55})}for(let B of s.waterfalls??a?.def?.waterfalls??[]){let oe=B.w??3,ae=B.z??-30;H.push({x:B.x,z:ae+(s.layers?1.8:.9),r:oe*.55,kind:1}),!s.waterfalls&&!s.layers&&H.push(...Er(B.x-oe/2-5,ae-7,B.x+oe/2+5,ae-.15,99+H.length))}let M=(a?.def?.props??[]).filter(B=>B.y<=i+1.05),A=()=>{for(let B=M.length-1;B>=0;B--){let oe=M[B];if(Rc(e,oe)){M.splice(B,1);for(let ae of kc(oe))H.push(ae),b.addShoreCircle(ae.x,ae.z,ae.r,0)}}};for(let B of x)b.addShoreBox(B.x0,B.z0,B.x1,B.z1,.35);for(let B of H)b.addShoreCircle(B.x,B.z,B.r,B.kind??0);A();let F=0;c.push(()=>{M.length&&F++<600&&F%20===1&&A()});let z=vr({boxes:x,circles:H,xMin:-30,xMax:l+30,waterY:i,tier:o,reeds:s.waterDressing?.reeds??!s.layers});f(z.group),r.push(z.dispose);let L=xr({waterY:i,tier:o,camZ:t.position.z,aspect:t.aspect});f(L.group),r.push(L.dispose);let U=s.landmarks??[{x:l*.88,z:-126,w:12,y:i+16},{x:l*.34,z:-126,w:9,y:i+12}],G=yr({xMin:-20,xMax:l+20,waterY:i,topY:s.rayTopY??(n?n.h+6:24),tier:o,gaps:s.gaps,landmarks:U,avoid:(s.waterfalls??a?.def?.waterfalls??[]).map(B=>({x0:B.x-15,x1:B.x+15})),pixelRatio:s.renderer?.getPixelRatio?.()??1});f(G.group),r.push(G.dispose),b.setPools(o==="low"?[]:G.pools);let K=[],te=[];if(e.children.filter(B=>B.name==="waterfall"&&B.visible).forEach((B,oe)=>{let ae=B.getObjectByName("waterfallRibbon")?.material?.uniforms?.uSize?.value;if(!ae)return;B.visible=!1,te.push(B);let he=si({width:ae.x,height:ae.y,position:B.position,seed:oe+1,tier:o});f(he.group),K.push(he)}),!K.length&&s.buildWaterfalls)for(let[B,oe]of(s.waterfalls??[]).entries()){if(oe.h==null||oe.y==null)continue;let ae=si({width:oe.w,height:oe.h,position:new j(oe.x,oe.y,oe.z),seed:B+1,tier:o});f(ae.group),K.push(ae)}r.push(()=>{for(let B of K)B.dispose();for(let B of te)B.visible=!0});let C=null,O=()=>{let B=t.position.x;b.update(B),L.update(B),b.visiblePools!==C&&(C=b.visiblePools,L.setPools(C))};return c.push(O),O(),{updaters:c,sun:E,hemi:y,sunDir:h,visualSunDir:xt.clone(),water:b,mist:L,rays:G,sky:m,dressing:z,waterfalls:K,addShoreBox:(B,oe,ae,he)=>{for(let ne of Er(B,oe,ae,he,++Cc))b.addShoreCircle(ne.x,ne.z,ne.r*.85,0)},addShoreCircle:(B,oe,ae)=>b.addShoreCircle(B,oe,ae*.8,0),provides:["sky","water","fog","mist","rays","motes","light-grade","waterfalls"],stats:()=>({mistSheets:L.sheets.length,shafts:G.shafts.length,heroShafts:G.shafts.filter(B=>B.hero).length,pools:G.pools.length,waterfalls:K.length,motes:G.motes?G.motes.geometry.attributes.position.count:0,...z.counts,shoreBoxes:x.length,shoreCircles:H.length}),dispose(){for(let B of u)e.remove(B);for(let B of r)B();g&&E.shadow.map?.dispose(),e.fog=p,e.background=d}}}function _c(s,e){return e.set(s.position.x,s.position.y-2.2,0)}async function Tr({scene:s,level:e,camera:t,tier:o="high",waterY:i=-3.2,renderer:a,focus:n}={}){let l=[],h=[],c=[],r=te=>(s.add(te),c.push(te),te);cr(e?.def?.id);let u=new j(-.5,.75,.45).normalize(),f=new j(-.55,.42,-.72).normalize(),p=r(new Es(D.hemiSky,D.hemiGround,1.1)),d=new Ms(D.sunLight,2.6);d.name="env-sun",d.castShadow=!0;let y=o==="high"?2048:o==="med"?1536:1024;d.shadow.mapSize.set(y,y),Object.assign(d.shadow.camera,{left:-16,right:16,top:12,bottom:-10,near:1,far:70}),d.shadow.bias=-6e-4,d.shadow.normalBias=.03,r(d),r(d.target);let E=new j;l.push(()=>{let te=n?n():_c(t,E),C=32/y,O=Math.round(te.x/C)*C,B=Math.round(te.y/C)*C;d.target.position.set(O,B,0),d.position.set(O+u.x*30,B+u.y*30,u.z*30)}),l.push(()=>{t.updateMatrixWorld(),Ls.uBackSunView.value.copy(f).transformDirection(t.matrixWorldInverse)});let g=!1,v=!1,m=await jn({scene:s,level:e,camera:t,tier:o,waterY:i,vault:null});h.push(()=>m.dispose());let b={createWaterfall:fr};b&&m.waterfalls.forEach((te,C)=>{let O=b.createWaterfall({width:te.w,height:te.h,position:new j(te.x,te.y,te.z),seed:C+1});r(O.group),l.push(B=>O.update(B))});let x={scene:s,camera:t,tier:o,waterY:i,renderer:a,level:e,sunDir:u,visualSunDir:f,sun:d,hemi:p,layers:m.group,waterfalls:m.waterfalls.map(te=>({x:te.x,z:te.z,w:te.w})),gaps:m.gaps,landmarks:m.landmarks,shadowFocus:n,mistY:m.mistY},H=Mr,M=H?await H(x):null;if(M){l.push(...M.updaters??[]),M.dispose&&h.push(M.dispose);for(let te of m.shore.circles)M.addShoreCircle?.(te.x,te.z,te.r,0);for(let te of m.shore.boxes)M.addShoreBox?.(te.x0,te.z0,te.x1,te.z1)}let A=new Set(M?M.provides??["sky","water","fog"]:[]);A.has("fog")||(s.fog=new gs(new V(D.fog).lerp(new V(D.skyHorizon),.3),40,230),s.background=new V(D.skyHorizon)),A.has("sky"),A.has("water");let F=new Set(c);F.add(m.group);let z=oo(s,e,Gs,{owned:F});z&&console.info(`[env] graded ${z} background kit props`),so(s,{owned:F});let L=ar({scene:s,level:e});L.group&&F.add(L.group),h.push(()=>L.dispose()),L.pass();let U=s.onBeforeRender,G=0;s.onBeforeRender=function(...te){U?.apply(this,te),G<3&&(G++,L.pass())},h.push(()=>{s.onBeforeRender=U});let K=0;return l.push(()=>{K>150||K++%30===0&&(oo(s,e,Gs,{owned:F}),so(s,{owned:F}),L.pass())}),h.push(qn),{updaters:l,sunDir:u,visualSunDir:f,sun:d,hemi:p,stats:m.stats,layers:m,atmosphere:M,dispose(){for(let te of h)try{te()}catch(C){console.warn("[env] dispose",C)}for(let te of c)Ds(te),s.remove(te)}}}var lt=s=>new V(s),Sr=`
varying vec3 vGWPos; varying vec3 vGWNrm;`,kr=`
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
}`,Rr=()=>({uVault:{value:new Rt(0,0,3,0)},uTorch:{value:[0,1,2,3].map(()=>new Rt(0,-99,0,0))}}),Ac=`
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
}`;function Cr(s){s.vertexShader=s.vertexShader.replace("#include <common>","#include <common>"+Sr).replace("#include <begin_vertex>",`#include <begin_vertex>
  vGWPos = (modelMatrix * vec4(transformed, 1.0)).xyz; vGWNrm = normalize(mat3(modelMatrix) * objectNormal);`),s.fragmentShader=s.fragmentShader.replace("#include <common>","#include <common>"+Sr+it+Ac)}var _r=`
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
}`,Hc=`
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
}`,zc=`
{
  const vec3 LWf = vec3(0.2126, 0.7152, 0.0722);
  vec3 ind = reflectedLight.indirectDiffuse;
  vec3 alb = max(diffuseColor.rgb, vec3(1e-4));
  vec3 indA = alb * (dot(ind, LWf) / max(dot(alb, LWf), 1e-4));
  float face = 1.0 - smoothstep(0.5, 0.8, vGWNrm.y);
  float occ = mix(0.5, 1.0, smoothstep(0.15, 0.6, gMH));
  vec3 ind2 = mix(ind, indA, 0.35) * occ;
  outgoingLight += (ind2 - ind) * face;
}`,Ar={low:2,med:3,high:4},Ys=null;function ai(s={}){let e=JSON.stringify(s);if(Ys&&Ys.key===e)return Ys.mats;let t=s.waterY??-3.2,o=s.zBack??-2.3,i=s.zFront??1.4,a=Be({vertexColors:!0,rim:.55,sheen:.14,spec:0}),n={uTime:ze.uTime,uGDeep:{value:lt(2518832)},uGMid:{value:lt(5021502)},uGLit:{value:lt(10143318)},uGMoss:{value:lt(2787938)},uGBack:{value:lt(1331263)},uGSkirt:{value:lt(2783804)},uGFlower:{value:lt(D.flowerWhite)},uGFlower2:{value:lt(D.flowerYellow)},uPMossDk:{value:lt(2637606)},uPMossLit:{value:lt(5597498)},uGOlive:{value:lt(5003822)},uGLitter:{value:lt(5785136)},uGLitter2:{value:lt(8745032)},uGSoil:{value:lt(4339242)},uZBack:{value:o},uZFront:{value:i},uSparkle:{value:s.sparkle??1},uDapple:{value:s.dapple??1},uGSat:{value:s.grassSat??.75},uEndLight:{value:(s.endLight??.72)*.9},uEndTint:{value:new j(1.12,.99,.72)},uKeyW:{value:(s.sunDir??Ko).clone().normalize()},uFlagStone:{value:lt(7239538)},uFlagAlgae:{value:lt(3029541)},uFlagWarm:{value:lt(16756838)},...Rr()};a.userData.groundUniforms=n;let l=a.onBeforeCompile;a.onBeforeCompile=f=>{l(f),Object.assign(f.uniforms,n),Cr(f),f.vertexShader=f.vertexShader.replace("#include <common>",`#include <common>
attribute float topDist; varying float vGPad;`).replace("#include <begin_vertex>",`#include <begin_vertex>
  vGPad = topDist;`),f.fragmentShader=f.fragmentShader.replace("#include <common>",`#include <common>
varying float vGPad;`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
if (vGPad < -0.5 && vGWNrm.y > 0.5) normal = normalize(mix(normal, normalize((viewMatrix * vec4(0.0, 1.0, 0.0, 0.0)).xyz), 0.8));`),Ba(f,Ar[s.tier??"high"]??4),f.fragmentShader=f.fragmentShader.replace("#include <common>",`#include <common>
uniform float uTime, uZBack, uZFront, uSparkle, uDapple, uGSat, uEndLight;
uniform vec3 uEndTint, uKeyW;
uniform vec3 uGDeep, uGMid, uGLit, uGMoss, uGBack, uGSkirt, uGFlower, uGFlower2, uGOlive, uGLitter, uGLitter2, uGSoil;
uniform vec3 uPMossDk, uPMossLit, uFlagStone, uFlagAlgae, uFlagWarm;
float lipD0(float z) { return smoothstep(uZFront - 0.5, uZFront + 0.1, z); }
${kr}`).replace("#include <color_fragment>",`#include <color_fragment>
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
}`).replace("#include <opaque_fragment>",_r+`
#include <opaque_fragment>`)},s.tier==="low"&&(a.defines={GROUND_LITE:1}),a.customProgramCacheKey=()=>`env-grass-v8-${s.tier??"high"}`;let h=Be({vertexColors:!0,rim:.28,sheen:.1}),c={uTime:ze.uTime,uWaterY:{value:t},uCaustic:{value:lt(14221296)},uDapple:{value:s.dapple??1},uEndLight:{value:s.endLight??.72},uEndTint:{value:new j(1.15,.985,.68)},uKeyW:{value:(s.sunDir??Ko).clone().normalize()},...hr(),...Rr(),uVaultTint:{value:new j(1,1,.98)},uTorchWarm:{value:lt(16756838)}};h.userData.masonryUniforms=c,h.userData.groundUniforms=c;let r=h.onBeforeCompile;h.onBeforeCompile=f=>{r(f),Object.assign(f.uniforms,c),Cr(f),Ba(f,Ar[s.tier??"high"]??4),f.vertexShader=f.vertexShader.replace("#include <common>","#include <common>"+ei+`
attribute float topDist; attribute float mossK;`).replace("#include <begin_vertex>",`#include <begin_vertex>
  vMWPos = (modelMatrix * vec4(transformed, 1.0)).xyz; vMWNrm = normalize(mat3(modelMatrix) * objectNormal);
  vMTop = topDist; vMMoss = mossK;`),f.fragmentShader=f.fragmentShader.replace("#include <common>",`#include <common>
uniform float uTime, uDapple, uEndLight; uniform vec3 uCaustic, uEndTint, uKeyW;`+ei).replace("void main() {",kr+`
uniform vec3 uVaultTint, uTorchWarm;
`+ir+`
void main() {`).replace("#include <color_fragment>",`#include <color_fragment>
`+nr+`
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
`+rr).replace("#include <alphamap_fragment>",`#include <alphamap_fragment>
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
totalEmissiveRadiance += diffuseColor.rgb * vec3(0.2, 0.21, 0.2) * gVaultK(vMWPos) * smoothstep(0.35, 0.75, gMH);`).replace("#include <opaque_fragment>",zc+_r+Hc+`
#include <opaque_fragment>`)},s.tier==="low"&&(h.defines={GROUND_LITE:1}),h.customProgramCacheKey=()=>`env-rock-v11-${s.tier??"high"}`;let u={rock:h,grass:a};return Ys={key:e,mats:u},u}function Hr(s,e=ai()){let t=As();return s.traverse(o=>{o.isMesh&&(o.material===t.grass?o.material=e.grass:o.material===t.rock&&(o.material=e.rock))}),e}var Ks=1.4,no=-2.3,ro=-3.2;function Lc(s){let e=s>>>0||1;return()=>(e=e*1664525+1013904223>>>0)/4294967296}var ii=24,Pc=24;function Zo(s,e,t=ii,o=.6){let i=new Map;for(let l of s){let h=Math.floor(l.x/t),c=i.get(h);c||i.set(h,c=[]),c.push(l)}let a=new Fe,n=null;for(let l of i.values()){let h=e(l);n?h.material=n:n=h.material,h.isInstancedMesh&&(h.computeBoundingSphere(),h.boundingSphere.radius+=o),h.matrixAutoUpdate=!1,a.add(h)}return a}function Gc(s,e,t,o,{zNear:i=-6.5,zFar:a=3.8,margin:n=.9}={}){let l=e.clone().normalize(),h=new j(0,1,0).cross(l).normalize(),c=l.clone().cross(h),r=s.shadow.camera,u=new j,f=new j,p=new j,d="",y=0,E=0,g=.02,v=.02;function m(){let b=t.camera.cam,x=t.camera.focus;b.updateMatrixWorld();let H=1e9,M=-1e9,A=1e9,F=-1e9;for(let U=0;U<4;U++){f.set(U&1?1:-1,U&2?1:-1,.5).unproject(b).sub(b.position).normalize();for(let G of[i,a]){let K=(G-b.position.z)/f.z;u.copy(b.position).addScaledVector(f,K).sub(x);let te=u.dot(h),C=u.dot(c);H=Math.min(H,te),M=Math.max(M,te),A=Math.min(A,C),F=Math.max(F,C)}}let z=(M-H)/2+n,L=(F-A)/2+n;y=(H+M)/2,E=(A+F)/2,Object.assign(r,{left:-z,right:z,top:L,bottom:-L,near:1,far:75}),r.updateProjectionMatrix(),g=2*z/o,v=2*L/o}return()=>{let b=t.camera,x=b.focus,H=`${b.dist.toFixed(2)}|${b.cam.aspect.toFixed(3)}`;H!==d&&(d=H,m());let M=Math.round((x.dot(h)+y)/g)*g,A=Math.round((x.dot(c)+E)/v)*v;p.copy(h).multiplyScalar(M).addScaledVector(c,A).addScaledVector(l,x.dot(l)),s.target.position.copy(p),s.position.copy(p).addScaledVector(l,32),s.target.updateMatrixWorld()}}var Dc=new Set(["rock_mossy_a","rock_mossy_b","ruin_pillar_a","ruin_pillar_b","ruin_arch","jungle_tree_giant","ruin_head"]);function Fc(s,e,t){let o=[];for(let i of s.props||[]){if(!Dc.has(i.name)||i.y>ro+.2||i.z<-24)continue;let a=i.s??1,n=e?.has(i.name)?t?.assetBounds?.(i.name):null,l=n?n.max.x-n.min.x:1.4,h=n?n.max.z-n.min.z:1.4;if(i.name==="ruin_arch"){let r=l/2,u=h/2,f=Math.cos(i.ry??0);for(let p of[-1,1])o.push({x:i.x+p*(r-u)*a*f,z:i.z,rx:u*a*1.1,rz:u*a*1.1});continue}let c=i.name==="jungle_tree_giant"?1.1*a:Math.min(l,h)*.4*a;o.push({x:i.x,z:i.z,rx:c,rz:c})}return o}async function zr(s,e,{tier:t}){let o=s.scene,i=e.map,a=Lc(e.def.seed??1234),n=[],l=t==="low",h=(e.def.lianas||[]).map(C=>({x:C.x+.5,y0:C.y-C.len-.5,y1:C.y+1})),c=h.length?(C,O,B)=>h.some(oe=>Math.abs(C-oe.x)<1.5&&O<oe.y1&&B>oe.y0):void 0,r=Wt(i,De.SOLID),u=new Fe;u.name="terrain";let f=new Map,p=(C,O)=>{let B=Math.floor((C+O)/2/Pc),oe=f.get(B);return oe||f.set(B,oe={rock:[],grass:[],bark:[]}),oe};r.forEach((C,O)=>{let B=C.yBottom===0?ro-1.5:C.yBottom,oe=Ra({x0:C.x0,x1:C.x1,yTop:C.yTop,yBottom:B,z0:no,z1:Ks,seed:O*3+1,ends:!0,cap:C.topExposed,noVine:c}),ae=p(C.x0,C.x1);ae.rock.push(oe.rock),oe.grass&&ae.grass.push(oe.grass)}),Wt(i,De.STONE).forEach((C,O)=>{let B=Ra({x0:C.x0+.02,x1:C.x1-.02,yTop:C.yTop,yBottom:C.yBottom,z0:-.55,z1:.55,seed:90+O,cap:!1});p(C.x0,C.x1).rock.push(B.rock)});let d=As();for(let C of f.values())for(let[O,B]of[[C.rock,d.rock],[C.grass,d.grass]]){if(!O.length)continue;let oe=O.length===1?O[0]:Le(O,!1);if(O.length>1)for(let he of O)he.dispose();oe.computeBoundingSphere();let ae=new we(oe,B);ae.castShadow=!0,ae.receiveShadow=!0,ae.matrixAutoUpdate=!1,u.add(ae)}o.add(u),Hr(u,ai({waterY:ro,tier:t}));let y=[],E=[],g=[],v=[],m=[],b=[];for(let C=0;C<i.w;C++)for(let O=0;O<i.h;O++)i.get(C,O)===De.SOLID&&!i.isSolid(C,O+1)&&i.get(C,O+1)!==De.ONEWAY&&b.push({tx:C,ty:O+1});let x={push(){}},H=new Set;for(let C of b){let O=C.tx+.5,B=C.ty,oe=i.get(C.tx,C.ty)===De.SPIKE,ae=H.has(`${C.tx},${C.ty}`),he=oe||ae||i.get(C.tx-1,C.ty)===De.SPIKE||i.get(C.tx+1,C.ty)===De.SPIKE,ne=oe||ae?x:y,de=oe?x:m,xe=he?x:E,k=he?x:g,P=he?x:v;if(a()<.9&&ne.push({x:O+(a()-.5)*.8,y:B,z:Ks-.15-a()*.3,s:.8+a()*.6}),a()<.5&&ne.push({x:O+(a()-.5)*.8,y:B,z:no+.4+a()*1.2,s:.9+a()*.6}),a()<.22&&xe.push({x:O+(a()-.5)*.8,y:B,z:no+.4+a()*1.4,s:.9+a()*.5}),a()<.35&&k.push({x:O+(a()-.5)*.6,y:B,z:no+.35+a()*.5,s:1+a()*.8}),a()<.12&&P.push({x:O+(a()-.5)*.6,y:B,z:no+.25+a()*.3,s:1.1+a()*.9}),a()<.14&&!i.isSolid(C.tx,C.ty-2)){let Y={x:O+(a()-.5)*.5,y:C.ty-.15,z:Ks+.12,len:1.2+a()*2.2};(c?.(Y.x,Y.y-Y.len,Y.y)?x:de).push(Y)}}let M=C=>(l&&C.traverse(O=>{O.castShadow=!1}),C),A=[D.flowerMagenta,D.flowerRed,D.flowerOrange,D.flowerWhite,D.flowerViolet];y.length&&o.add(Zo(y,En)),E.length&&o.add(M(Zo(E,C=>Mn(C,A)))),g.length&&o.add(M(Zo(g,_n))),v.length&&o.add(M(Zo(v,An))),m.length&&o.add(M(Zo(m,Hn,ii,.2)));let F=i.w,z=await Tr({scene:o,level:e,camera:s.camera.cam,tier:t,waterY:ro,renderer:s.renderer,focus:()=>s.camera.focus});n.push(...z.updaters),s.sunDir=z.sunDir,s.env=z;let L=z.sun,U=L.shadow.mapSize.x,G=Gc(L,z.sunDir,s,U);if(G(),n.push(G),!l){let C=Tn({count:70,area:{x0:-16,x1:16,y0:0,y1:10,z0:-4,z1:4}});C.setPixelRatio(s.renderer.getPixelRatio()),n.push(()=>{C.points.position.x=s.camera.focus.x,C.points.position.y=s.camera.focus.y-4}),o.add(C.points);let O=zn(4,{x0:4,x1:F-4,y0:2,y1:7,z0:-1.5,z1:1.5});o.add(O.group),n.push(B=>O.update(B))}let K=z.atmosphere;if(K){for(let C of r)C.yBottom===0&&K.addShoreBox?.(C.x0-.3,no-.3,C.x1+.3,Ks+.3);for(let C of Fc(e.def,s.assets,Ws))K.addShoreCircle?.(C.x,C.z,Math.max(C.rx,C.rz),0)}function te(C,O){let B=C.clone(),oe=B.attributes.position,ae=O.clone().invert(),he=new j;B.userData={};for(let ne=0;ne<oe.count;ne++)he.fromBufferAttribute(oe,ne).applyMatrix4(O),he.z>.25&&he.y>.12&&(he.y=.12+(he.y-.12)*.42,he.applyMatrix4(ae),oe.setXYZ(ne,he.x,he.y,he.z));return oe.needsUpdate=!0,B.computeBoundingSphere(),B}if(s.assets?.has("rope_bridge_segment")){let C=[];for(let ae=0;ae<i.h;ae++)for(let he=0;he<i.w;he++)i.get(he,ae)===De.ONEWAY&&C.push(he,ae);let O=s.assets.clone("rope_bridge_segment");O.updateMatrixWorld(!0);let B=new $e,oe=new Map;for(let ae=0;ae<C.length;ae+=2){let he=Math.floor(C[ae]/ii),ne=oe.get(he);ne||oe.set(he,ne=[]),ne.push(C[ae],C[ae+1])}O.traverse(ae=>{if(!ae.isMesh||!C.length)return;let he=te(ae.geometry,ae.matrixWorld);for(let ne of oe.values()){let de=new st(he,ae.material,ne.length/2);for(let xe=0;xe<ne.length;xe+=2)de.setMatrixAt(xe/2,B.makeTranslation(ne[xe]+.5,ne[xe+1]+.93,0).multiply(ae.matrixWorld));ae.customDepthMaterial&&(de.customDepthMaterial=ae.customDepthMaterial),de.castShadow=!0,de.receiveShadow=!0,de.computeBoundingSphere(),de.matrixAutoUpdate=!1,o.add(de)}})}if(s.assets&&e.def.props)for(let C of e.def.props){if(!s.assets.has(C.name)||l&&C.hi)continue;let O=s.assets.clone(C.name);O.position.set(C.x,C.y,C.z),O.scale.setScalar(C.s??1),O.rotation.y=C.ry??0,C.z<=(l?no-1:-8)&&O.traverse(B=>{B.isMesh&&(B.castShadow=!1)}),o.add(O)}return{updaters:n,sun:L}}var Pt=Math.PI/180,ee=Object.freeze({handY:1.95,comOff:1,bodyMid:1.14,rMin:1.1,tipGrip:.1,grabR:.5,gripLo:1,gripHi:2.05,grabSettle:.1,regrabSame:.3,regrabHurt:.6,g:40,thetaMax:60,thetaEntryMax:75,pumpA:13,pumpStartW:.5,pumpDeadX:.2,dampPump:.1,dampIdle:.45,dampSettle:1.6,settleAfter:1.2,settleRamp:.6,climbUp:3.2,slideDown:5.5,climbRunMul:1.5,vertMaxX:.55,tipDropHold:.18,boostVx:1.2,boostVy:5.5,releaseVyMin:10.5,floorK:.55,floorFrom:.2,floorTo:.5,stickPick:.35,releaseGrace:.1,graceMinAmp:15,snapCoyote:.12,dropVxMul:.5,gpLockAfterDrop:.15,bumpRestitution:.35,dismountSpeed:3,dismountGap:.5,freeLenK:.6,freeDamp:2.2,swayDefault:3,swayPeriod:3.2,frayMin:.9,restoreAfter:1,restoreUncoil:.35,camAnchorLift:1,camRevealZoom:1.65,facingTau:1.5,facingFlip:.5,swingMax:60,periodMin:1.4,periodMax:3.2}),wt=(s,e,t)=>s<e?e:s>t?t:s,lo=(s,e,t)=>{let o=wt((t-s)/(e-s),0,1);return o*o*(3-2*o)};function co(s,e,t){let i=1-(.5*(e*t)**2+ee.g*t*(1-Math.cos(s)))/(ee.g*t);return i<=-1?Math.PI:Math.acos(wt(i,-1,1))}function qs(s,e){return Math.sqrt(2*ee.g*e*(1-Math.cos(s)))}function ni(s,e,t){return Math.sqrt(Math.max(0,2*ee.g*(Math.cos(s)-Math.cos(e))/t))}function Lr(s,e,t,o){return co(e,s,t)>o?Math.sign(s)*ni(e,o,t):s}function Pr(s){return 2*Math.PI*Math.sqrt((s-ee.tipGrip+ee.comOff)/ee.g)}function Gr(s,e,t=1){let o=s.r+ee.comOff,i=s.w*o,a=s.amp,n=s.vb,l=Math.abs(e)>ee.pumpDeadX?Math.sign(e):0,h=l||s.facing,c,r=!1;s.sinceApex<=ee.releaseGrace*t&&a>=ee.graceMinAmp*Pt&&s.apexDir===h?(c=s.apexDir,r=!0):l&&Math.abs(i)<ee.stickPick*n?c=l:Math.abs(i)>.6?c=Math.sign(i):c=h;let u=!r&&Math.sign(i)===c?Math.abs(i):0,f=s.th*c/Math.max(a,.001);f>0&&(u=Math.max(u,ee.floorK*n*lo(ee.floorFrom,ee.floorTo,f)));let p=u*c*Math.cos(s.th)+ee.boostVx*c,d=Math.max(u*c*Math.sin(s.th)+ee.boostVy,ee.releaseVyMin),y=r||f>.75;return{vx:p,vy:d,d:c,top:y,perfect:y&&a>=.9*ee.thetaMax*Pt}}function ri(s,e,t,o,i,a,n,l){let h=(p,d,y,E,g,v)=>(y-p)*(v-d)-(E-d)*(g-p),c=h(s,e,t,o,i,a),r=h(s,e,t,o,n,l),u=h(i,a,n,l,s,e),f=h(i,a,n,l,t,o);return(c>0&&r<0||c<0&&r>0)&&(u>0&&f<0||u<0&&f>0)?0:Math.min($s(s,e,i,a,n,l),$s(t,o,i,a,n,l),$s(i,a,s,e,t,o),$s(n,l,s,e,t,o))}function $s(s,e,t,o,i,a){let n=i-t,l=a-o,h=n*n+l*l||1e-12,c=wt(((s-t)*n+(e-o)*l)/h,0,1);return Math.hypot(s-t-c*n,e-o-c*l)}var _o=Object.freeze({fb:.35,hull:.7,K:49,C:4.2,drag:3,landK:.05,landHeavy:3,gpDunk:9,washZ:-.55,swept:1,enemySwept:.3,tipTime:.5,gAir:80,maxFall:23,plungePush:3,Kplunge:100,Cplunge:2.8,surfaceZ:-.4,popWindow:.4,popVel:22,restockDelay:1,restockDist:2.5,slideIn:.6,strandAfter:2,strandClear:12,maxRafts:10,wMin:3,wMax:6,riderIn:.04,riderTol:.08,enemyUp:.5,enemyDown:.05});function Dr(s,e){if(!s||e.liana)return null;let t=s.reachAt(e.x);return!t||t.kind==="shallow"?null:e.y<t.deck-_o.fb-_o.swept?t:null}var X={width:.62,height:1.62,crouchHeight:1,walkMax:6.2,runMax:10.2,crouchMax:2.4,accelGround:44,accelRun:18,decelGround:38,skidDecel:64,skidMin:3,turnBoost:1.6,crouchDecel:13,accelAir:28,accelAirTurn:40,decelAir:7,gravityUp:36,gravityHoldApex:19,gravityCut:70,gravityDown:80,maxFall:23,jumpVel:17.4,runJumpBonus:1.3,apexThreshold:2.6,coyote:.1,buffer:.13,wallSlideMax:3.6,wallSlideAccel:22,wallGrabVy:-.6,wallProbe:.08,wallJumpProbe:.22,wallJumpVx:8.6,wallJumpVy:16.4,wallJumpMaxRise:8,wallLock:.15,wallStick:.1,wallReturn:.3,wallReturnMul:.3,wallCoyote:.12,gpHang:.2,gpSpeed:28,gpRecover:.14,gpRiseMax:3,gpBounce:17.5,stompBounce:12.5,stompBounceHeld:17,stompLateJump:.1,cornerNudge:.34,blockNudge:.12,ledgeAssist:.3,hurtInvuln:1.6,hurtKnock:7,hurtLock:.3},Js=Object.freeze({vy:8,below:3,cols:4,rope:2,fade:.3}),ct=0,Qo=1,ho=2,Xs=3,Bc=.3,es=class{constructor(e,t,o){this.game=e,this.x=t,this.y=o,this.px=t,this.py=o,this.vx=0,this.vy=0,this.h=X.height,this.facing=1,this.grounded=!1,this.onOneWay=!1,this.sinceGround=1,this.sincePress=1,this.coyoteT=0,this.bufferT=0,this.jumping=!1,this.launched=!1,this.jumpHeld=!1,this.wall=0,this.prevWall=0,this.wallContact=0,this.wallStickT=0,this.wallLockT=0,this.lastWallJumpDir=0,this.wallSlideT=0,this.wallClimbT=9,this.wallEmitted=!1,this.wallPushSide=0,this.wallPushT=9,this.skid=!1,this.skidEmitted=!1,this.crouch=!1,this.gp=ct,this.gpT=0,this.gpQueued=!1,this.dropT=0,this.bounceT=9,this.invulnT=0,this.hurtT=9,this.dead=!1,this.power=0,this.airT=0,this.lastGroundY=o,this.peakY=o,this.lastImpact=.5,this.stepAcc=0,this.onSpring=!1,this.liana=null,this.lianaCarry=!1,this.lastLiana=null,this.lastLianaT=9,this.lastLianaLock=0,this.lastLianaNeedExit=!1,this.lastLianaExited=!0,this.gpLockT=0,this.snapState=null,this.snapT=9,this.visTh=0,this.pvisTh=0,this.visW=0,this.lianaSnapX=0,this.lianaSnapY=0,this.lianaCatchT=-9,this.lianaLaunchT=9,this.lianaLaunchTop=!1,this.lianaDropT=9,this.doomT=-1,this.raft=null,this.carryVx=0,this.popT=9,this._anim={vx:0,vy:0,grounded:!0,runSpeed:X.runMax,wall:0,skid:!1,crouch:!1,groundPound:0,glide:!1,hurt:!1,pose:void 0,landImpact:.5,swingTh:0,liana:null,lianaLaunch:null,lianaDrop:-1},this._animLiana={th:0,w:0,vt:0,r:0,amp:0,pump:0,climb:!1,slide:!1,fray01:0,facing:1,catchT:0},this._animLaunch={t:0,top:!1}}get aabb(){let e=X.width/2;return{x0:this.x-e,x1:this.x+e,y0:this.y,y1:this.y+this.h}}get coyote(){return X.coyote*(this.game.diff?.coyoteMul??1)}get buffer(){return X.buffer*(this.game.diff?.bufferMul??1)}get groundPounding(){return this.gp!==ct}step(e,t){let o=this.game,i=o.map,a=o.events;if(this.px=this.x,this.py=this.y,this.pvisTh=this.visTh,this.frame=(this.frame||0)+1,this.dead)return;this.invulnT>0&&(this.invulnT-=e),this.hurtT+=e,this.bounceT+=e,this.wallClimbT+=e,this.wallPushT+=e,this.dropT>0&&(this.dropT-=e),this.gpLockT>0&&(this.gpLockT-=e),this.lastLianaT+=e,this.lianaLaunchT+=e,this.lianaDropT+=e,this.popT+=e;let n=t.axisX(),l=t.held("run"),h=t.held("down"),c=t.pressed("jump"),r=t.pressed("down");if(this.jumpHeld=t.held("jump"),this.liana){this.stepLiana(e,t,n,l,h,c);return}(this.visTh!==0||this.visW!==0)&&this.settleSwingTilt(e),this.snapState&&(this.snapT+=e,c&&this.snapT<=ee.snapCoyote*(o.diff?.coyoteMul??1)?(this.launchFromLiana(this.snapState,n,!0),c=!1):this.snapT>.5&&(this.snapState=null)),c?this.sincePress=0:this.sincePress+=e;let u=this.hurtT<X.hurtLock,f=!u&&Math.abs(n)>.2?Math.sign(n):0,p=h&&!u&&(t.lastDevice!=="touch"||Math.abs(n)<.55);this.grounded&&p&&this.gp===ct?this.setCrouch(!0):this.crouch&&(!p||!this.grounded)&&this.hasHeadroom(X.height)&&this.setCrouch(!1);let d=Math.abs(n)>.2?Math.min(1,Math.abs(n)*1.25):1,y=(this.crouch&&this.grounded?X.crouchMax:l||this.lianaCarry?X.runMax:X.walkMax)*d;if(this.skid=!1,this.gp!==ct)this.vx=uo(this.vx,0,60*e);else if(this.wallLockT>0)this.wallLockT-=e,f!==0&&f!==this.lastWallJumpDir&&(this.facing=f);else if(this.grounded)if(f!==0){if(Math.sign(this.vx)===-f&&Math.abs(this.vx)>X.skidMin&&!this.crouch)this.vx+=f*X.skidDecel*e,this.skid=!0,Math.sign(this.vx)!==-f&&(this.vx=f*X.turnBoost),this.skidEmitted||(a.emit(ve.SKID,{x:this.x,y:this.y,dir:f}),this.skidEmitted=!0);else if(Math.abs(this.vx)>y&&Math.sign(this.vx)===f)this.vx=uo(this.vx,f*y,(this.crouch?X.crouchDecel:X.decelGround*.5)*e),this.skidEmitted=!1;else{let L=Math.abs(this.vx)>X.walkMax?X.accelRun:X.accelGround;this.vx=uo(this.vx,f*y,L*e),this.skidEmitted=!1}this.facing=f}else this.vx=uo(this.vx,0,(this.crouch?X.crouchDecel:X.decelGround)*e),this.skidEmitted=!1;else if(f!==0){let L=Math.sign(this.vx)===-f,U=f===this.lastWallJumpDir&&this.wallClimbT<X.wallLock+X.wallReturn?X.wallReturnMul:1;L?this.vx+=f*X.accelAirTurn*U*e:Math.abs(this.vx)<y&&(this.vx=Math.min(Math.abs(this.vx)+X.accelAir*U*e,y)*f),this.facing=f}else this.vx=uo(this.vx,0,X.decelAir*e);this.vx=Ut(this.vx,-X.runMax*1.15,X.runMax*1.15);let E=!this.grounded;this.wallContact=0,E&&this.gp===ct&&(f!==0&&this.touchingWall(f,X.wallJumpProbe)?(this.wallContact=f,this.wallPushSide=f,this.wallPushT=0):this.prevWall&&this.touchingWall(this.prevWall,X.wallJumpProbe)?this.wallContact=this.prevWall:this.wallPushT<X.wallCoyote&&this.touchingWall(this.wallPushSide,X.wallJumpProbe)?this.wallContact=this.wallPushSide:this.wallClimbT<.8&&this.touchingWall(-this.lastWallJumpDir,X.wallJumpProbe)&&(this.wallContact=-this.lastWallJumpDir));let g=this.wall;this.wall=0,E&&this.gp===ct&&this.vy<.5&&!u&&(f!==0&&this.touchingWall(f,X.wallProbe)?this.wall=f:this.prevWall&&this.wallStickT>0&&this.touchingWall(this.prevWall,X.wallProbe)&&(this.wall=this.prevWall)),this.wall?(f===this.wall?this.wallStickT=X.wallStick:(this.wallStickT-=e,f===-this.wall&&(this.vx=0)),this.prevWall=this.wall,this.lianaCarry=!1,this.facing=-this.wall,g||(this.wallSlideT=0,this.vy<X.wallGrabVy&&(this.vy=Math.max(this.vy,-1.2))),this.wallSlideT+=e,this.vx*this.wall>0&&(this.vx=0),this.moveX(this.wall*(X.wallProbe+.01),o.map)):(this.wallStickT=0,this.wallSlideT=0,this.wallContact||(this.prevWall=0)),this.wall&&p&&(this.wall=0,this.wallStickT=0),this.wall&&this.vy<0&&!this.wallEmitted?(a.emit(ve.WALL_SLIDE,{x:this.x,y:this.y,dir:this.wall,active:!0}),this.wallEmitted=!0):(!this.wall||this.vy>=0)&&this.wallEmitted&&(a.emit(ve.WALL_SLIDE,{x:this.x,y:this.y,dir:0,active:!1}),this.wallEmitted=!1),this.grounded?(this.sinceGround=0,this.airT=0):(this.sinceGround+=e,this.airT+=e),this.grounded||this.wall?this.peakY=this.y:this.y>this.peakY&&(this.peakY=this.y),c&&(this.gp===Qo||this.gp===ho)?this.popArm=!0:this.gp===ct&&(this.popArm=!1);let v=this.popArm&&this.gp===Xs&&this.raft&&this.popT<=_o.popWindow*(this.game.diff?.bufferMul??1);(this.sincePress<=this.buffer||v)&&!u&&this.gp!==ho&&this.gp!==Qo&&(this.grounded&&p&&this.onOneWay&&this.standingOnlyOnOneWay()?this.dropThrough():this.sinceGround<=this.coyote&&!this.jumping&&this.dropT<=0?this.groundJump():E&&(this.wall||this.wallContact&&this.vy<X.wallJumpMaxRise)&&this.wallJump(this.wall||this.wallContact)),c&&this.bounceT<X.stompLateJump&&this.vy>0&&this.vy<X.stompBounceHeld&&(this.vy=X.stompBounceHeld-(X.stompLateJump>0?this.bounceT*X.gravityUp:0),this.jumping=!0,this.sincePress=1),E&&this.gp===ct&&!u&&this.dropT<=0&&this.gpLockT<=0?(r&&!this.wall&&(this.gpQueued=!0),this.gpQueued&&(!h||this.wall)&&(this.gpQueued=!1),this.gpQueued&&this.vy<=X.gpRiseMax&&this.airT>.05&&this.startGroundPound()):this.grounded&&(this.gpQueued=!1);let b=X.maxFall;if(this.gp===Qo)this.gpT+=e,this.vy=0,this.gpT>=X.gpHang&&(this.gp=ho,this.vy=-X.gpSpeed);else if(this.gp===ho)this.vy=-X.gpSpeed,b=X.gpSpeed;else if(this.gp===Xs)this.gpT+=e,this.gpT>=X.gpRecover&&(this.gp=ct),this.vy-=X.gravityDown*e;else{let L=this.launched&&this.jumpHeld&&Math.abs(this.vy)<X.apexThreshold,U;this.vy>0?U=this.jumping&&!this.jumpHeld?X.gravityCut:L?X.gravityHoldApex:X.gravityUp:U=L?X.gravityHoldApex:X.gravityDown,this.vy-=U*e,this.wall&&this.vy<0&&(b=X.wallSlideMax,this.vy<-b?this.vy=uo(this.vy,-b,90*e):this.vy=Math.max(this.vy,X.wallGrabVy-X.wallSlideAccel*this.wallSlideT))}this.vy<-b&&(this.vy=uo(this.vy,-b,120*e));let x=this.grounded,H=-this.vy,M=this.vx*e,A=this.vy*e,F=Math.max(1,Math.ceil(Math.max(Math.abs(M),Math.abs(A))/Bc));this.grounded=!1,this.onOneWay=!1;for(let L=0;L<F;L++)this.moveX(this.vx*e/F,i),this.moveY(this.vy*e/F,i);this.grounded&&!x&&this.onLand(H),this.grounded&&Math.abs(this.vx)>1&&(this.stepAcc+=Math.abs(this.vx)*e,this.stepAcc>1.35&&(this.stepAcc=0,a.emit(ve.STEP,{x:this.x,y:this.y,speed:Math.abs(this.vx)}))),this.carryVx&&this.applyCarry(e),!this.grounded&&o.lianas?.length&&this.tryGrabLiana(),this.resolveEnemies(),this.overlapsHazard(i)&&this.hurt(this.x-this.facing,"hazard");let z=o.diff;if(this.doomT>=0){this.doomT+=e,(this.doomT>=Js.fade-1e-9||this.y<-6)&&this.die("pit");return}if(o.level?.def?.fallDoom&&!this.dead&&this.fallIsDoomed()){if(z?.pitRescue&&o.startRescue?.(this))return;this.doomT=0,a.emit(ve.DOOM,{x:this.x,y:this.y,vx:this.vx,vy:this.vy});return}if(!(z?.pitRescue&&this.y<z.pitRescueY&&!this.dead&&o.startRescue?.(this))&&(this.y<-6&&this.die("pit"),o.river&&!this.dead&&o.state==="play")){let L=Dr(o.river,this);L&&this.swept(L)}}applyCarry(e){if(this.grounded||this.wall||this.liana){this.carryVx=0;return}let t=this.x,o=this.vx,i=this.carryVx*e;this.moveX(i,this.game.map),Math.abs(this.x-(t+i))>1e-6&&(this.carryVx=0,this.vx=o)}swept(e){let t=this.game;if(e.ashore&&t.startRescue?.(this,{to:{x:e.ashore[0],y:e.ashore[1]},free:!0})){t.events.emit(ve.RAFT,{x:this.x,y:this.y,w:0,id:"",phase:"ashore",toX:e.ashore[0],toY:e.ashore[1]});return}t.diff?.pitRescue&&t.startRescue?.(this)||this.die("water")}fallIsDoomed(){let e=this.game,t=e.map,o=Js;if(this.grounded||this.liana||this.vy>=-o.vy||this.y>(e.safeGround?.y??this.y)-o.below)return!1;let i=Math.floor(this.x),a=Math.floor(this.y+1e-6)-1;for(let c=i-o.cols;c<=i+o.cols;c++)if(!(c<0||c>=t.w)){for(let r=Math.min(a,t.h-1);r>=0;r--)if((t.isSolid(c,r)||t.isOneWay(c,r))&&!t.isSolid(c,r+1))return!1}let n=this.x,l=this.y+ee.gripLo,h=this.y+ee.gripHi;for(let c of e.lianas??[]){if(c.dead||c.snapped||Math.abs(c.x-n)>c.len+o.rope+1)continue;let r=c.angleNow();if(ri(c.x,c.y,c.x+c.len*Math.sin(r),c.y-c.len*Math.cos(r),n,l,n,h)<=o.rope)return!1}return!0}onLand(e){let t=this.game.events;if(this.jumping=!1,this.launched=!1,this.lianaCarry=!1,this.lastLianaNeedExit=!1,this.lastGroundY=this.y,this.gp===ho)this.gp=Xs,this.gpT=0,t.emit(ve.GROUND_POUND,{x:this.x,y:this.y,phase:"land",impact:1}),this.lastImpact=1,t.emit(ve.LAND,{x:this.x,y:this.y,impact:1});else{let o=Ut((this.peakY-this.y-3.5)/5,0,1);this.lastImpact=o,t.emit(ve.LAND,{x:this.x,y:this.y,impact:o,fallSpeed:e})}this.sincePress<=this.buffer&&this.gp!==Xs&&(this.game.input.held("down")&&this.onOneWay&&this.standingOnlyOnOneWay()||this.groundJump())}groundJump(){if(this.raft&&this.popT<=_o.popWindow*(this.game.diff?.bufferMul??1)){this.popT=9,this.spring(_o.popVel,"pop");return}let e=Math.abs(this.vx),t=X.runJumpBonus*Ut((e-2)/(X.runMax-2),0,1);this.crouch&&this.hasHeadroom(X.height)&&this.setCrouch(!1),this.doJump(X.jumpVel+t,"ground")}wallJump(e){this.vx=-e*X.wallJumpVx,this.facing=-e,this.lastWallJumpDir=e,this.wallLockT=X.wallLock,this.wallStickT=0,this.wall=0,this.prevWall=0,this.wallClimbT=0,this.doJump(X.wallJumpVy,"wall"),this.jumping=!1}doJump(e,t){this.vy=e,this.jumping=!0,this.launched=!0,this.grounded=!1,this.sinceGround=9,this.sincePress=9,this.gp=ct,this.gpQueued=!1,this.game.events.emit(ve.JUMP,{x:this.x,y:this.y,kind:t})}dropThrough(){this.y-=.02,this.vy=Math.min(this.vy,-1.5),this.grounded=!1,this.onOneWay=!1,this.sinceGround=9,this.sincePress=9,this.dropT=.22,this.jumping=!1,this.launched=!1,this.crouch&&this.hasHeadroom(X.height)&&this.setCrouch(!1)}startGroundPound(){this.gp=Qo,this.gpT=0,this.gpQueued=!1,this.vx=0,this.vy=0,this.jumping=!1,this.launched=!1,this.game.events.emit(ve.GROUND_POUND,{x:this.x,y:this.y,phase:"start"})}bounce(){if(this.gp===ho||this.gp===Qo)this.gp=ct,this.vy=X.gpBounce,this.game.events.emit(ve.GROUND_POUND,{x:this.x,y:this.y,phase:"bounce"});else{let e=this.jumpHeld||this.sincePress<=this.buffer;this.vy=e?X.stompBounceHeld:X.stompBounce}this.jumping=!0,this.launched=!0,this.grounded=!1,this.sinceGround=9,this.sincePress=9,this.bounceT=0}spring(e=24,t="spring"){this.vy=e,this.jumping=!1,this.launched=!0,this.grounded=!1,this.sinceGround=9,this.gp=ct,this.gpQueued=!1,t==="pop"&&(this.sincePress=9),this.crouch&&this.hasHeadroom(X.height)&&this.setCrouch(!1),this.game.events.emit(ve.JUMP,{x:this.x,y:this.y,kind:t})}hurt(e=this.x-this.facing,t="enemy"){if(this.invulnT>0||this.dead)return;let o=this.game,i=o.diff??{};if(!i.invincible){if(this.power>0&&!i.oneHit){this.power=0,this.knockback(e,t);return}if(this.power=0,o.stats&&o.stats.hearts>1){o.loseHeart(),this.knockback(e,t);return}this.die(t)}}knockback(e,t="enemy"){this.liana&&this.leaveLiana("hurt"),this.lianaCarry=!1,this.carryVx=0,this.invulnT=X.hurtInvuln*(this.game.diff?.hurtInvulnMul??1),this.hurtT=0,this.gp=ct,this.gpQueued=!1,this.wall=0,this.wallLockT=0,this.vx=Math.sign(this.x-e||-this.facing)*X.hurtKnock,this.vy=9,this.jumping=!1,this.launched=!1,this.grounded=!1,this.sinceGround=9,this.game.events.emit(ve.HURT,{x:this.x,y:this.y,cause:t,hearts:this.game.stats?.hearts})}die(e){this.dead||(this.liana&&this.leaveLiana("death"),this.lianaCarry=!1,this.lastLiana=null,this.snapState=null,this.visTh=this.pvisTh=this.visW=0,this.carryVx=0,this.raft=null,this.dead=!0,this.vx=0,this.vy=0,this.gp=ct,this.crouch=!1,this.h=X.height,this.game.events.emit(ve.DIE,{x:this.x,y:this.y,cause:e}))}resetMotion(){this.liana&&this.leaveLiana("reset"),this.vx=this.vy=0,this.gp=ct,this.gpQueued=!1,this.wall=0,this.prevWall=0,this.wallLockT=0,this.wallStickT=0,this.wallClimbT=9,this.wallPushT=9,this.lastWallJumpDir=0,this.jumping=this.launched=!1,this.sinceGround=1,this.sincePress=1,this.dropT=0,this.hurtT=9,this.bounceT=9,this.crouch=!1,this.h=X.height,this.skid=!1,this.peakY=-1/0,this.lianaCarry=!1,this.lastLiana=null,this.lastLianaNeedExit=!1,this.snapState=null,this.gpLockT=0,this.visTh=this.pvisTh=this.visW=0,this.doomT=-1,this.carryVx=0,this.raft=null,this.popT=9}animState(e=!1,t=void 0){let o=this._anim;o.vx=this.vx,o.vy=this.vy,o.grounded=this.grounded,o.runSpeed=X.runMax,o.wall=this.wall&&this.vy<.5?this.wall:0,o.skid=this.skid,o.crouch=this.crouch&&this.grounded,o.groundPound=this.gp,o.glide=!1,o.hurt=e||this.hurtT<.25,o.pose=t,o.landImpact=this.lastImpact,o.swingTh=this.visTh;let i=this.liana;if(i){let a=this._animLiana,n=i.e,l=i.r+ee.comOff;a.th=i.th,a.w=i.w,a.vt=i.w*l,a.r=i.r,a.amp=i.amp,a.pump=i.pump,a.climb=i.climb,a.slide=i.slide,a.fray01=n.fray?Math.min(1,n.frayT/(n.fray*(this.game.diff?.frayMul??1))):0,a.facing=i.facing,a.catchT=i.t,o.liana=a}else o.liana=null;return this.lianaLaunchT<.35?(this._animLaunch.t=this.lianaLaunchT,this._animLaunch.top=this.lianaLaunchTop,o.lianaLaunch=this._animLaunch):o.lianaLaunch=null,o.lianaDrop=this.lianaDropT<.2?this.lianaDropT:-1,o}tryGrabLiana(){let e=this.game;if(this.grounded||this.dead||this.gp!==ct||this.hurtT<X.hurtLock||e.state!=="play"||this.doomT>=0)return!1;if(this.carryVx){let h=this.carryVx;this.vx+=h,this.carryVx=0;let c=this.tryGrabLiana();return c||(this.vx-=h,this.carryVx=h),c}let t=ee.grabR*(e.diff?.lianaGrabMul??1),o=this.x,i=this.y+ee.gripLo,a=this.y+ee.gripHi,n=null,l=1/0;for(let h of e.lianas){if(h.dead||Math.abs(h.x-o)>h.len+2)continue;let c=h.angleNow(),r=ri(h.x,h.y,h.x+h.len*Math.sin(c),h.y-h.len*Math.cos(c),o,i,o,a);if(h===this.lastLiana){let u=this.lastLianaT<this.lastLianaLock||this.lastLianaNeedExit&&!this.lastLianaExited;if(r>t&&(this.lastLianaExited=!0),u)continue}h.snapped||r>t||r>=l||(n=h,l=r)}return n?this.grabLiana(n):!1}grabLiana(e){let t=this.game,o=t.events,i=e.angleNow(),a=Math.sin(i),n=-Math.cos(i),l=Ut((this.x-e.x)*a+(this.y+ee.handY-e.y)*n,ee.rMin,e.len-ee.tipGrip);if(!this.bodyFreeAt(e,i,l))return!1;let h=l+ee.comOff,c=this.vx,r=this.vy,u=e.driven?e.angVelAt(t.t):Lr((c*Math.cos(i)+r*Math.sin(i))/h,i,h,ee.thetaEntryMax*Pt),f=e.driven?e.A:co(i,u,h),p=Math.abs(c)>1?Math.sign(c):this.facing;this.liana={e,r:l,th:i,w:u,t:0,amp:f,vb:e.driven?e.A*e.W*h:qs(f,h),sinceApex:9,apexDir:0,idleT:0,tipDownT:0,facing:p,facingEMA:p,catchV:Math.hypot(c,r),pump:0,climb:!1,slide:!1,bumpT:9},this.grounded=!1,this.onOneWay=!1,this.sinceGround=9,this.sincePress=9,this.jumping=!1,this.launched=!1,this.lianaCarry=!1,this.gp=ct,this.gpQueued=!1,this.skid=!1,this.wallEmitted&&(o.emit(ve.WALL_SLIDE,{x:this.x,y:this.y,dir:0,active:!1}),this.wallEmitted=!1),this.wall=0,this.prevWall=0,this.wallContact=0,this.wallStickT=0,this.wallLockT=0,this.lastWallJumpDir=0,this.wallClimbT=9,this.setCrouch(!1),this.snapState=null,this.facing=p;let d=this.x,y=this.y;this.placeOnLiana(e,this.liana),this.lianaSnapX=d-this.x,this.lianaSnapY=y-this.y,this.lianaCatchT=t.t,this.setSwingVelocity(this.liana),this.visTh=i,this.visW=0,e.loaded=!0;let E=e.x+l*a,g=e.y+l*n;return o.emit(ve.LIANA,{x:this.x,y:this.y,phase:"grab",id:e.id,speed01:Ut(this.liana.catchV/14,0,1),hx:E,hy:g}),!0}stepLiana(e,t,o,i,a,n){let l=this.game,h=l.events,c=this.liana,r=c.e;c.t+=e,c.sinceApex+=e;let u=Math.abs(o)<ee.vertMaxX;if(n&&c.t>=ee.grabSettle){a&&u?this.dropFromLiana("jump"):this.launchFromLiana(c,o);return}let f=c.r>=r.len-ee.tipGrip-1e-9;if(a&&u&&f){if(c.tipDownT+=e,c.tipDownT>=ee.tipDropHold-1e-9){this.dropFromLiana("tip");return}}else c.tipDownT=0;let p=t.held("up");if(c.climb=!1,c.slide=!1,u&&p!==a){let H=Ut(c.r+(p?-ee.climbUp*(i?ee.climbRunMul:1):ee.slideDown)*e,ee.rMin,r.len-ee.tipGrip);H!==c.r&&this.bodyFreeAt(r,c.th,H)&&(r.driven||(c.w=Math.sign(c.w)*ni(c.th,co(c.th,c.w,c.r+ee.comOff),H+ee.comOff)),c.r=H,c.climb=p,c.slide=!p)}let d=c.climb||c.slide,y=c.r+ee.comOff,E=c.w,g=c.th,v=Math.abs(o)>ee.pumpDeadX&&!d?Math.sign(o):0;if(c.pump=v,c.idleT=v||d?0:c.idleT+e,r.driven)c.th=r.angleAt(l.t),c.w=r.angVelAt(l.t),c.amp=r.A,c.vb=r.A*r.W*y;else{let H=Math.min(1,1.25*Math.abs(o)),M=v?ee.dampPump:ee.dampIdle+(ee.dampSettle-ee.dampIdle)*Ut((c.idleT-ee.settleAfter)/ee.settleRamp,0,1),A=-(ee.g/y)*Math.sin(c.th)-M*c.w;v&&(v*c.w>=0||Math.abs(c.w)<ee.pumpStartW)&&co(c.th,c.w,y)<(r.pumpMax??ee.thetaMax)*Pt&&(A+=ee.pumpA*H*v/y),c.w+=A*e,c.th+=c.w*e,c.amp=co(c.th,c.w,y),c.vb=qs(c.amp,y)}E&&Math.sign(c.w)!==Math.sign(E)&&(c.apexDir=Math.sign(E),c.sinceApex=0);let m=Math.abs(o)>ee.pumpDeadX?Math.sign(o):0;m&&(c.facingEMA+=(m-c.facingEMA)*(1-Math.exp(-e/ee.facingTau)),c.facingEMA*c.facing<-ee.facingFlip&&(c.facing=-c.facing)),this.facing=c.facing,c.bumpT+=e,this.placeOnLiana(r,c);let b=c.w*y;if(this.bodyFree()){if(a&&u&&Math.abs(b)<ee.dismountSpeed){let H=this.lianaFloor(ee.dismountGap,0);if(H!==null&&this.dismountLiana(H))return}}else{let H=this.lianaFloor(0,.6);if(H!==null&&Math.abs(b)<ee.dismountSpeed&&this.dismountLiana(H))return;if(c.th=g,this.placeOnLiana(r,c),r.driven){this.setSwingVelocity(c),this.dropFromLiana("bump",!1);return}c.w=-E*ee.bumpRestitution,c.amp=co(c.th,c.w,y),c.vb=qs(c.amp,y),c.bumpT>=.25&&(c.bumpT=0,h.emit(ve.LIANA,{x:this.x,y:this.y,phase:"bump",id:r.id}))}this.setSwingVelocity(c),this.grounded=!1,this.visTh=c.th,this.visW=0,this.resolveEnemies(),this.overlapsHazard(l.map)&&this.hurt(this.x-this.facing,"hazard");let x=l.diff;x?.pitRescue&&this.y<x.pitRescueY&&!this.dead&&l.startRescue?.(this)||this.y<-6&&this.die("pit")}placeOnLiana(e,t){let o=t.r+ee.bodyMid;this.x=e.x+o*Math.sin(t.th),this.y=e.y-o*Math.cos(t.th)-X.height/2}setSwingVelocity(e){let t=e.w*(e.r+ee.bodyMid);this.vx=t*Math.cos(e.th),this.vy=t*Math.sin(e.th)}bodyFreeAt(e,t,o){let i=o+ee.bodyMid,a=e.x+i*Math.sin(t),n=e.y-i*Math.cos(t)-X.height/2,l=this.game.map,h=X.width/2,c=Math.floor(a-h+.001),r=Math.floor(a+h-.001);for(let u=Math.floor(n+.001);u<=Math.floor(n+X.height-.001);u++)for(let f=c;f<=r;f++)if(l.isSolid(f,u))return!1;return!0}lianaFloor(e,t){let o=this.game.map,i=X.width/2,a=Math.floor(this.x-i+.001),n=Math.floor(this.x+i-.001);for(let l=Math.floor(this.y+t-.001);l>=Math.floor(this.y-e);l--)for(let h=a;h<=n;h++){if(!o.isSolid(h,l))continue;let c=l+1;return c-this.y<=t+1e-9&&this.y-c<=e+1e-9?c:null}return null}leaveLiana(e){let t=this.liana;if(!t)return;let o=t.e;this.liana=null,o.loaded=!1,e!=="snap"&&o.onRelease?.(t.th,t.w),this.lastLiana=o,this.lastLianaT=0,this.lastLianaLock=e==="hurt"?ee.regrabHurt:ee.regrabSame,this.lastLianaNeedExit=e==="drop"||e==="dismount",this.lastLianaExited=!1,this.peakY=this.y,this.visW=0}launchFromLiana(e,t,o=!1){let i=this.game,a=i.events,n=e.e,l=Gr(e,t,i.diff?.coyoteMul??1);o?this.snapState=null:this.leaveLiana("launch"),this.vx=Ut(l.vx,-X.runMax*1.15,X.runMax*1.15),this.vy=l.vy,this.grounded=!1,this.jumping=!1,this.launched=!0,this.lianaCarry=!0,this.sinceGround=9,this.sincePress=9,this.peakY=this.y,this.facing=l.d,this.gp=ct,this.gpQueued=!1,this.lianaLaunchT=0,this.lianaLaunchTop=l.top,a.emit(ve.JUMP,{x:this.x,y:this.y,kind:"liana"}),a.emit(ve.LIANA,{x:this.x,y:this.y,phase:"launch",id:n?.id,top:l.top,perfect:l.perfect,speed:Math.hypot(l.vx,l.vy),d:l.d})}dropFromLiana(e,t=!0){let o=this.liana,i=o.e,a=o.w*(o.r+ee.comOff);this.leaveLiana("drop"),t?(this.vx=a*Math.cos(o.th)*ee.dropVxMul,this.vy=Math.min(a*Math.sin(o.th),0)):(this.vx*=ee.dropVxMul,this.vy=Math.min(this.vy,0)),this.grounded=!1,this.jumping=!1,this.launched=!1,this.lianaCarry=!1,this.sincePress=9,this.gpQueued=!1,this.gpLockT=ee.gpLockAfterDrop,this.lianaDropT=0,this.game.events.emit(ve.LIANA,{x:this.x,y:this.y,phase:e==="bump"?"bump":"drop",id:i.id,kind:e})}dismountLiana(e){let t=this.liana,o=t.e,i=this.y,a=t.w*(t.r+ee.comOff)*Math.cos(t.th);return this.y=e,this.bodyFree()?(this.leaveLiana("dismount"),this.vx=a,this.vy=0,this.grounded=!0,this.onOneWay=!1,this.jumping=!1,this.launched=!1,this.sincePress=9,this.visTh=0,this.visW=0,this.game.events.emit(ve.LIANA,{x:this.x,y:this.y,phase:"dismount",id:o.id}),this.peakY=this.y,this.onLand(0),!0):(this.y=i,!1)}onLianaSnap(e){let t=this.liana;if(!t||t.e!==e)return;let o=t.w*(t.r+ee.comOff);this.leaveLiana("snap"),this.snapState={...t},this.snapT=0,this.vx=Ut(o*Math.cos(t.th),-X.runMax*1.15,X.runMax*1.15),this.vy=o*Math.sin(t.th),this.grounded=!1,this.jumping=!1,this.launched=!1,this.lianaCarry=!1,this.sinceGround=9}settleSwingTilt(e){this.visW+=(-400*this.visTh-40*this.visW)*e,this.visTh+=this.visW*e,Math.abs(this.visTh)<1e-4&&Math.abs(this.visW)<.001&&(this.visTh=this.visW=0)}resolveEnemies(){let e=this.game.entities;for(let t=0;t<e.length;t++){let o=e[t];!o.isEnemy||o.dead||o.deadT>=0||this.dead||this.resolveEnemyContact(o)}}resolveEnemyContact(e){if(this.dead||e.dead||e.deadT>=0||e._stompF===this.frame)return null;let t=X.width/2,o=e.w/2,i=e.x-o,a=e.x+o,n=e.y,l=e.y+e.h;if(this.x+t+.16<i||this.x-t-.16>a||this.y>l+.04||this.y+this.h<n)return null;let h=this.vy<=0||this.gp===ho||this.py>this.y,c=l-Math.max(.3,e.h*.5);return!this.liana&&e.stompable!==!1&&h&&this.py>=c&&this.y<=l+.04?(this.y=Math.max(this.y,l),e._stompF=this.frame,this.game.stomp(e,this),"stomp"):e.harmless||this.invulnT>0?null:this.x+t-.08>i+.12&&this.x-t+.08<a-.12&&this.y<l-.12&&this.y+this.h-.1>n?(this.hurt(e.x,"enemy"),this.dead||this.moveX(e.x+Math.sign(this.x-e.x||1)*(o+t+.02)-this.x,this.game.map),"hurt"):null}setCrouch(e){e!==this.crouch&&(this.crouch=e,this.h=e?X.crouchHeight:X.height)}hasHeadroom(e){let t=this.game.map,o=X.width/2,i=Math.floor(this.x-o+.001),a=Math.floor(this.x+o-.001),n=Math.floor(this.y+.001),l=Math.floor(this.y+e-.001);for(let h=n;h<=l;h++)for(let c=i;c<=a;c++)if(t.isSolid(c,h))return!1;return!0}standingOnlyOnOneWay(){let e=this.game.map,t=X.width/2,o=Math.floor(this.y-.01),i=Math.floor(this.x-t+.001),a=Math.floor(this.x+t-.001),n=!1;for(let l=i;l<=a;l++){if(e.isSolid(l,o))return!1;e.isOneWay(l,o)&&(n=!0)}return n}touchingWall(e,t){if(!e)return!1;let o=X.width/2,i=e>0?this.x+o+t:this.x-o-t,a=Math.floor(i),n=Math.floor(this.y+.2),l=Math.floor(this.y+this.h-.2);for(let h=n;h<=l;h++)if(this.game.map.isSolid(a,h))return!0;return!1}moveX(e,t){if(e===0)return;let o=X.width/2;this.x+=e;let i=Math.floor(e>0?this.x+o:this.x-o),a=Math.floor(this.y+.001),n=Math.floor(this.y+this.h-.001),l=-1,h=!0;for(let c=a;c<=n;c++)t.isSolid(i,c)&&(l<0&&(l=c),c!==a&&(h=!1));if(!(l<0)){if(h&&l===a&&a+1-this.y<=X.ledgeAssist&&this.vy<=1&&!this.grounded){let c=this.y;if(this.y=a+1,this.hasHeadroom(this.h)&&this.hasHeadroomAt(i,this.y)){this.vy>0&&(this.vy=0);return}this.y=c}this.x=e>0?i-o-1e-4:i+1+o+1e-4,this.vx=0}}hasHeadroomAt(e,t){let o=this.game.map;for(let i=Math.floor(t+.001);i<=Math.floor(t+this.h-.001);i++)if(o.isSolid(e,i))return!1;return!0}moveY(e,t){let o=X.width/2,i=this.y,a=Math.floor(this.x-o+.001),n=Math.floor(this.x+o-.001);if(e<0){this.y+=e;let l=Math.floor(this.y),h=!1,c=!0;for(let r=a;r<=n;r++)t.isSolid(r,l)?(h=!0,c=!1):t.isOneWay(r,l)&&i>=l+1-.001&&this.dropT<=0&&(h=!0);h&&(this.y=l+1,this.vy=0,this.grounded=!0,this.onOneWay=c)}else if(e>0){this.y+=e;let l=Math.floor(this.y+this.h),h=t.isSolid(a,l),c=n!==a&&t.isSolid(n,l);if(!h&&!c)return;if(a!==n&&h!==c){let f=h?a:n,p=h?a+1-(this.x-o):this.x+o-n,d=t.get(f,l)===De.BLOCK?X.blockNudge:X.cornerNudge;if(p<d){let y=this.x;if(this.x+=h?p+.001:-(p+.001),this.bodyFree())return;this.x=y}}this.y=l-this.h-1e-4,this.vy=0;let r=Math.floor(this.x),u=r===a&&h||r===n&&c?r:h?a:n;this.game.onHeadBump?.(u,l,this)}else{let l=Math.floor(this.y-.01);for(let h=a;h<=n;h++){if(t.isSolid(h,l)){this.grounded=!0,this.onOneWay=!1;break}t.isOneWay(h,l)&&Math.abs(this.y-(l+1))<.01&&this.dropT<=0&&(this.grounded=!0,this.onOneWay=!0)}}}bodyFree(){let e=this.game.map,t=X.width/2,o=Math.floor(this.x-t+.001),i=Math.floor(this.x+t-.001),a=Math.floor(this.y+.001),n=Math.floor(this.y+this.h-.001);for(let l=a;l<=n;l++)for(let h=o;h<=i;h++)if(e.isSolid(h,l))return!1;return!0}overlapsHazard(e){let t=X.width/2;for(let o=Math.floor(this.y+.05);o<=Math.floor(this.y+this.h-.05);o++)for(let i=Math.floor(this.x-t+.1);i<=Math.floor(this.x+t-.1);i++)if(e.isHazard(i,o))return!0;return!1}};function uo(s,e,t){return s<e?Math.min(s+t,e):Math.max(s-t,e)}function Ut(s,e,t){return s<e?e:s>t?t:s}var ci=33,fo=Math.tan(Ee.degToRad(ci/2)),Wc=Ee.degToRad(ci/2),Nc=ee.releaseVyMin*ee.releaseVyMin/(2*X.gravityUp)+.4,Fr=10,Oc=11.5,Uc=38,li=.28,Ic=6.3,Br=new j,Vc=10,Wr=1.35,jc=8,Yc=11,Kc=2.4,$c=.045,Nr=.3,qc=-.15,Xc=4.2+X.height+.5;function ts(s,e,t,o,i,a,n){if(n<=0)return s;let l=2/i,h=l*n,c=1/(1+h+.48*h*h+.235*h*h*h),r=s-e,u=a*i;r=Math.max(-u,Math.min(u,r));let f=s-r,p=(t[o]+l*r)*n;t[o]=(t[o]-l*p)*c;let d=f+(r+p)*c;return e-s>0==d>e&&(d=e,t[o]=(d-e)/n),d}var Zs=class{constructor(e){this.cam=new Qi(ci,e,1,700),this.focus=new j,this.look=0,this.lookDir=1,this.dirHold=0,this.vel={look:0,y:0,zoom:0},this.zoom=1,this.zoomT=1,this.revealY=1/0,this.lip=null,this.baseY=0,this.trauma=0,this.dist=16.5,this.halfH=5,this.halfW=8,this.t=0,this.bands={top:0,bottom:0},this.feetF=li,this.hMin=Oc,this.lookMul=1,this.pose0={p:new j,l:new j,r:0},this.pose1={p:new j,l:new j,r:0},this.manual=!1,this.setAspect(e)}setBands({top:e=0,bottom:t=0}={}){return e=Math.max(0,Math.min(.3,+e||0)),t=Math.max(0,Math.min(.4,+t||0)),Math.abs(e-this.bands.top)<.001&&Math.abs(t-this.bands.bottom)<.001?!1:(this.bands={top:e,bottom:t},this.setAspect(this.cam.aspect),!0)}setAspect(e){this.cam.aspect=e;let{top:t,bottom:o}=this.bands;this.feetF=o>0?Math.max(li,o+.08):li;let a=(o>0?Math.max(Fr,Ic/Math.max(.4,1-t-this.feetF)):Fr)/(2*fo),n=this.hMin/(2*fo*e);this.dist0=Math.min(Uc,Math.max(a,n)),this.applyZoom(),this.cam.updateProjectionMatrix()}applyZoom(){this.dist=this.zoom===1?this.dist0:this.dist0*this.zoom,this.halfH=fo*this.dist,this.halfW=this.halfH*this.cam.aspect}shake(e){this.trauma=Math.min(1,this.trauma+e)}snap(e,t){this.revealY=1/0,this.lip=null,(this.zoom!==1||this.zoomT!==1)&&(this.zoom=this.zoomT=1,this.vel.zoom=0,this.applyZoom()),this.lookDir=e.facing||1,this.dirHold=0,this.look=this.targetLook(e),this.vel.look=0,this.vel.y=0,this.baseY=e.y,this.focus.set(e.x+this.look,e.y+this.frameOffset(),0),this.update(0,e,t)}frameOffset(){return this.bands.bottom>0?this.halfH*(1-2*this.feetF)-.6:this.halfH*.44}feetFirstBase(e,t){let o=e.y-t-ee.handY,i=this.bands.bottom>0?this.feetF:.23,a=Math.max(.05,this.bands.top),n=e.y+1-2*fo*this.dist0*(1-a-i);return o+Math.min(Math.max(n-o,0),ee.camAnchorLift)}frameOffsetAt(e){let t=fo*this.dist0*e;return this.bands.bottom>0?t*(1-2*this.feetF)-.6:t*.44}edgeY(e,t,o){let i=this.dist0*t,a=Math.atan2(1.6,i);return e+2.2+o*i*Math.tan(Wc-o*a)}revealFor(e,t,o,i,a,n){let l=a?.map;if(!l)return null;i=i||1;for(let u of n??[])if(u!==e&&!u.snapped&&(u.x-e.x)*i>=3&&(u.x-e.x)*i<=10.5)return null;let h=e.y-t-ee.handY,c=null;for(let u=5;u<=10;u++){let f=Math.floor(e.x+i*u);for(let p=Math.min(l.h-1,Math.floor(h+2));p>=0;p--)if((l.isSolid(f,p)||l.isOneWay(f,p))&&!l.isSolid(f,p+1)){(c===null||p+1>c)&&(c=p+1);break}}if(c===null)return null;let r=e.y-(t+ee.bodyMid)*Math.cos(Math.max(o,30*Math.PI/180))+X.height/2;return{land:c,top:c>=h-6?r+Nc+.8:r+.3}}applyReveal(e,t){if(!e||e.land>=this.edgeY(t+this.frameOffsetAt(1),1,-1))return;let o=e.land-.3,i=n=>this.edgeY(0,n,1)-this.edgeY(0,n,-1),a=1;for(;a<ee.camRevealZoom&&i(a)<e.top-o;)a=Math.min(ee.camRevealZoom,a+.01);this.zoomT=a,this.revealY=i(a)>=e.top-o?o-this.edgeY(0,a,-1):e.top-this.edgeY(0,a,1)}lipFor(e){let t=e.game,o=t?.river;if(!o?.lips.length)return null;let i=e.raft;if(i){let a=i.reach;if(i.state==="fall"||i.state==="plunge")return o.lips.find(l=>l.lower===a)??this.lip;let n=a?.lip;return n&&(i.state==="tip"||n.x-e.x<=Vc&&n.x-e.x>=-1)?n:i.state==="float"&&this.lip&&this.lip.lower===a&&i.z<0?this.lip:null}return!e.grounded&&(e.carryVx||this.lip)&&!e.liana?this.lip:null}applyLip(e){let t={land:e.lower.deck-.7,top:e.upper.deck+Xc},o=t.land-.3,i=n=>this.edgeY(0,n,1)-this.edgeY(0,n,-1),a=1;for(;a<Wr&&i(a)<t.top-o;)a=Math.min(Wr,a+.01);this.zoomT=a,this.revealY=i(a)>=t.top-o?o-this.edgeY(0,a,-1):t.top-this.edgeY(0,a,1)}arenaFrame(e,t){let o=e.cfg,i=o.door[0],a=o.floor[1]+3,n=e.F,l=(i+a)/2,h=this.bands.bottom>0?1.35:2.4,c=(a-i)/2/(fo*this.dist0*this.cam.aspect),r=Math.min(h,Math.max(1,c));e.state==="trans23"&&(r=Math.min(h*1.1,r*1.1));let u=fo*this.dist0*r*this.cam.aspect,f=u>=(a-i)/2-.01,p=f||e.state==="trans23"?l:Math.max(i+u-.5,Math.min(a-u+.5,t.x));e.phase===3&&/^(lean|vuln3|hit3|ungrip|unhit3)$/.test(e.state)&&(p+=(e.gside||1)<0?-Nr:qc);let d=this.bands.bottom>0?1.9:1.6,y=n+d;return e.state==="intro"?y=n+2+d*.5:e.state==="trans23"?y=n-1:e.phase===2?y=n+.5+d:e.phase===3&&(t.y<n+7.5?y=n+1:t.grounded?y=t.y+d:y=Math.max(n+1,this.baseY,t.wall||t.wallClimbT<.5?t.y+.9:t.y-3.4)),{x:p,baseY:y,zoom:r,fit:f}}touchAhead(e,t){let o=t?.map;if(!o||e.raft)return 0;let i=this.edgeY(0,this.zoom,1)-this.edgeY(0,this.zoom,-1),a=Math.max(.05,this.bands.top),n=this.bands.bottom,l=(this.feetF-n)*i-.3,h=(1-a-this.feetF)*i,c=Math.max(0,(this.feetF-n-.02)*i),r=this.lookDir||1,u=e.y,f=Math.floor(u+.01),p=(g,v,m)=>{for(let b=v;b>=m;b--)if((o.isSolid(g,b)||o.isOneWay(g,b))&&!o.isSolid(g,b+1)&&!o.isSolid(g,b+2))return b+1;return null},d=jc+Math.min(6,Math.floor(Math.abs(e.vx)*.6)),y=null,E=!1;for(let g=1;g<=Math.max(Yc,d);g++){let v=Math.floor(e.x)+r*g;if(v<0||v>=o.w)break;let m=p(v,f+6,f+3);if(m!==null&&m-u>=3.5){if(y!==null)break;return Math.max(0,Math.min(c,m+1-u-h))}let b=!0;for(let H=f;H<=f+6&&b;H++)b=o.isSolid(v,H);if(b)break;if(E||y!==null||g>d)continue;if(o.isSolid(v,f)||o.isSolid(v,f+1)){E=!0;continue}let x=p(v,f+2,f-5);if(x!==null){if(x>u+.5){E=!0;continue}u-x>=1.2&&u-x<=4.5&&(y=x)}}return y===null?0:-Math.max(0,Math.min(Kc,u-y-l))}targetLook(e){let t=Math.min(1,Math.abs(e.vx)/10.2),o=Math.min(this.halfW*.16*this.lookMul,2.2),i=Math.min(this.halfW*.14*this.lookMul,2);return this.lookDir*(o+i*t)}update(e,t,o){if(this.t+=e,!t.dead&&!(t.doomT>=0)){let r,u,f=t.game?.boss?.arena?t.game.boss:null;if(f){let m=this.arenaFrame(f,t);this.revealY=1/0,this.zoomT=m.zoom,this.look=ts(this.look,0,this.vel,"look",.55,4.5,e),this.focus.x+=(m.x-this.focus.x)*(1-Math.exp(-(m.fit?3:8)*e)),this.baseY=m.baseY,r=.3,u=18}else if(t.liana){let m=t.liana,b=m.e;this.lookDir=m.facing,this.dirHold=0;let x=Math.min(this.halfW*.16*this.lookMul,2.2),H=Math.min(this.halfW*.14*this.lookMul,2);this.look=ts(this.look,this.lookDir*(x+H*.6),this.vel,"look",.55,4.5,e);let M=b.x+.35*(t.x-b.x)+this.look;this.focus.x+=(M-this.focus.x)*(1-Math.exp(-4*e)),this.baseY=this.feetFirstBase(b,m.r),this.revealY=1/0,this.zoomT=1,this.applyReveal(this.revealFor(b,m.r,m.amp,m.facing,o,t.game?.lianas),this.baseY),r=.35,u=18}else{let m=Math.abs(t.vx)>1.2?Math.sign(t.vx):0;m&&m!==this.lookDir?(this.dirHold+=e*(Math.abs(t.vx)>7?2:1),this.dirHold>.28&&(this.lookDir=m,this.dirHold=0)):this.dirHold=Math.max(0,this.dirHold-e*2),this.lip=this.lipFor(t);let b=t.game?.frameHook?.(this,t)??null,x=this.lip?0:b?.look?Math.max(b.look[0],Math.min(b.look[1],this.targetLook(t))):this.targetLook(t);this.look=ts(this.look,x,this.vel,"look",this.lip?.4:.55,4.5,e);let H=b?.x??t.x+this.look;this.focus.x+=(H-this.focus.x)*(1-Math.exp(-10*e));let M=t.wall||t.wallClimbT<.5,A=t.grounded&&this.bands.bottom>0?this.touchAhead(t,o):0;t.grounded?this.baseY=t.y+A:M?this.baseY=Math.max(this.baseY,t.y+.9):t.y>this.baseY+3.4?this.baseY=t.y-3.4:t.y<this.baseY-.8&&(this.baseY=t.y+.8),b?.baseY!=null&&(this.baseY=b.baseY);let F=!t.grounded&&t.vy<-10;if(r=F?.12:M?.16:t.grounded?A<-.2&&Math.abs(t.vx)>3?.15:.28:.4,u=F||M?40:18,this.lip)this.revealY=1/0,this.applyLip(this.lip);else if(t.grounded||t.wall||b?.zoom)this.zoomT=b?.zoom??1,this.revealY=1/0;else if(t.lianaCarry&&this.revealY===1/0){let z=null;for(let L of t.game?.lianas??[])!L.snapped&&L!==t.lastLiana&&(L.x-t.x)*this.lookDir>.5&&(L.x-t.x)*this.lookDir<=10.5&&(!z||(L.x-t.x)*this.lookDir<(z.x-t.x)*this.lookDir)&&(z=L);if(z){let L=this.revealFor(z,ee.rMin,ee.thetaEntryMax*Math.PI/180,this.lookDir,o,t.game.lianas);L&&(L.top=Math.max(L.top,t.y+(t.vy>0?t.vy*t.vy/(2*X.gravityUp)+.3:0)+X.height+.3)),this.applyReveal(L,this.feetFirstBase(z,ee.rMin))}}}this.revealY<1/0&&(r=Math.min(r,.22)),this.zoom!==this.zoomT&&(this.zoom=ts(this.zoom,this.zoomT,this.vel,"zoom",.2,3,e),Math.abs(this.zoom-this.zoomT)<1e-4&&(this.zoom=this.zoomT,this.vel.zoom=0),this.applyZoom());let p=t.liana&&this.revealY<1/0?this.revealY:Math.min(this.baseY+this.frameOffset(),this.revealY);this.focus.y=ts(this.focus.y,p,this.vel,"y",r,u,e);let d=this.revealY<1/0?.02:Math.max(.05,this.bands.top),y=Math.max(.1,this.bands.bottom+.02),E=this.bands.bottom>0?.6:0,g=t.y+1.4-this.halfH*(1-2*d),v=t.y+this.halfH*(1-2*y)-E;f&&this.bands.bottom>0&&f.phase<=2&&f.state!=="trans23"&&(v=Math.max(g,Math.min(v,f.F+this.halfH*(1-2*(this.bands.bottom+$c))-E))),this.focus.y<g&&(this.focus.y=g,this.vel.y=Math.max(0,this.vel.y)),this.focus.y>v&&(this.focus.y=v,this.vel.y=Math.min(0,this.vel.y))}if(o){let r=o.width??0,u=t.game?.boss?.arena&&t.game.boss.phase===3?Nr:0,f=this.halfW-.5-u,p=Math.max(f,r-this.halfW+.5+u);this.focus.x=Ee.clamp(this.focus.x,f,p);let d=this.halfH-.6-1.2,y=Math.max(d,(o.height??18)+3-this.halfH);this.focus.y=Ee.clamp(this.focus.y,d,y)}this.trauma=Math.max(0,this.trauma-e*1.6);let i=this.trauma*this.trauma,a=this.t,n=i*.45*(Math.sin(a*47.3)*.7+Math.sin(a*83.1+.7)*.3),l=i*.35*(Math.sin(a*41.7+1.3)*.7+Math.sin(a*71.9)*.3),h=this.pose0,c=this.pose1;h.p.copy(c.p),h.l.copy(c.l),h.r=c.r,c.p.set(this.focus.x+n,this.focus.y+2.2+l,this.dist),c.l.set(this.focus.x+n*.5,this.focus.y+.6+l*.5,0),c.r=i*.012*Math.sin(a*37),e<=0&&(h.p.copy(c.p),h.l.copy(c.l),h.r=c.r),this.interpolate(1)}interpolate(e){if(this.manual)return;let t=this.pose0,o=this.pose1;this.cam.position.lerpVectors(t.p,o.p,e),Br.lerpVectors(t.l,o.l,e),this.cam.lookAt(Br),this.cam.rotation.z+=t.r+(o.r-t.r)*e}};var Qs=null,hi=null;function Jc(){if(Qs)return{geo:Qs,mats:hi};let s=[],e=.36,t=.09,o=[[0,t*.55],[.12,t*.55],[.15,t*.35],[.24,t*.32],[.27,t*.5],[.31,t*.62],[e,t*.45],[e+.02,0],[e,-t*.45],[.31,-t*.62],[.27,-t*.5],[.24,-t*.32],[.15,-t*.35],[.12,-t*.55],[0,-t*.55]];for(let[c,r]of o.slice().reverse())s.push(new Pe(c,r));let i=new Xi(s,20);i.rotateX(Math.PI/2);let a=new Bt,n=5;for(let c=0;c<=n*2;c++){let r=c/(n*2)*Math.PI*2+Math.PI/2,u=c%2===0?.13:.065,f=Math.cos(r)*u,p=Math.sin(r)*u;c===0?a.moveTo(f,p):a.lineTo(f,p)}let l=new ws(a,{depth:.012,bevelEnabled:!0,bevelThickness:.012,bevelSize:.012,bevelSegments:1});l.translate(0,0,t*.52);let h=l.clone();return h.rotateY(Math.PI),Qs={body:i,emblem:l,emblem2:h},hi={gold:Be({color:D.gold,rim:1.1,rimColor:16775104,spec:.7,softSpec:!0,emissive:7027200,emissiveIntensity:.25}),emblem:Be({color:D.goldLight,rim:1,spec:.75,softSpec:!0,emissive:8015872,emissiveIntensity:.3})},{geo:Qs,mats:hi}}var os=null;function Zc(){if(os)return os;let{geo:s}=Jc(),e=new V(D.gold),t=new V(D.goldLight),o=(i,a)=>{let n=i.index?i.toNonIndexed():i.clone();for(let h of Object.keys(n.attributes))h!=="position"&&h!=="normal"&&n.deleteAttribute(h);let l=new Float32Array(n.attributes.position.count*3);for(let h=0;h<l.length;h+=3)l[h]=a.r,l[h+1]=a.g,l[h+2]=a.b;return n.setAttribute("color",new Me(l,3)),n};return os=Le([o(s.body,e),o(s.emblem,t),o(s.emblem2,t)],!1),os.userData.persistent=!0,os}function Qc(s,e){return new He({uniforms:{uColor:{value:new V(s)},uThickness:{value:e}},vertexShader:`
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
      }`,side:wo,polygonOffset:!0,polygonOffsetFactor:2,polygonOffsetUnits:4})}var Or=new $e,Ur=new tt,eh=new j,th=new j,oh=new j(0,1,0),as=class s{constructor({shadows:e=!0,capacity:t=256}={}){this.coins=[],this.capacity=t,this.scale=1;let o=Zc(),i=Be({vertexColors:!0,rim:1.1,rimColor:16775104,spec:.7,softSpec:!0,emissive:7027200,emissiveIntensity:.28});this.mesh=new st(o,i,t),this.hull=new st(o,Qc(8010240,.012),t),this.hull.instanceMatrix=this.mesh.instanceMatrix,this.hull.userData.isOutline=!0;for(let a of[this.mesh,this.hull])a.count=0,a.frustumCulled=!1,a.matrixAutoUpdate=!1,a.instanceMatrix.setUsage(Ft);this.mesh.castShadow=e,this.mesh.receiveShadow=!1,this.hull.castShadow=!1,this.mesh.name="coins",this.hull.name="coins-outline",this.group=new Fe,this.group.name="coinBatch",this.group.add(this.mesh,this.hull)}add(e){this.coins.length<this.capacity&&this.coins.push(e)}update(e=-1/0,t=1/0){let o=this.mesh.instanceMatrix.array,i=s._pose,a=0,n=0;for(let l=0;l<this.coins.length;l++){let h=this.coins[l];if(h.dead){if(h.transient)continue;this.coins[n++]=h;continue}this.coins[n++]=h,h.pose(i),!(i.x<e||i.x>t)&&(Ur.setFromAxisAngle(oh,i.rot),Or.compose(eh.set(i.x,i.y,i.z),Ur,th.setScalar(i.s*this.scale)),Or.toArray(o,a*16),a++)}return this.coins.length=n,this.mesh.count=this.hull.count=a,this.mesh.instanceMatrix.needsUpdate=!0,a}};as._pose={x:0,y:0,z:0,rot:0,s:1};var ss=null;function sh(){if(ss)return ss;let s=document.createElement("canvas");s.width=s.height=128;let e=s.getContext("2d"),t=e.createRadialGradient(64,64,4,64,64,62);return t.addColorStop(0,"rgba(40,20,70,0.55)"),t.addColorStop(.6,"rgba(40,20,70,0.35)"),t.addColorStop(1,"rgba(40,20,70,0)"),e.fillStyle=t,e.fillRect(0,0,128,128),ss=new Wo(s),ss.colorSpace=Qt,ss}function Ir(s=.9){let e=new we(new Xe(s,s),new pt({map:sh(),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}));return e.rotation.x=-Math.PI/2,e.renderOrder=2,e}var ah=new $e,ih=new tt,nh=new gt,rh=new j,lh=new j,ea=new V;function Re(s,e,{p:t=[0,0,0],r:o=[0,0,0],s:i=[1,1,1]}={}){let a=s.index?s.toNonIndexed():s;for(let h of Object.keys(a.attributes))h!=="position"&&h!=="normal"&&a.deleteAttribute(h);a.applyMatrix4(ah.compose(rh.set(...t),ih.setFromEuler(nh.set(...o)),lh.set(...i)));let n=a.attributes.position.count,l=new Float32Array(n*3);ea.set(e);for(let h=0;h<n;h++)l[h*3]=ea.r,l[h*3+1]=ea.g,l[h*3+2]=ea.b;return a.setAttribute("color",new Me(l,3)),a}function oa(s){let e=Le(s,!1);return e.computeBoundingSphere(),e.userData.persistent=!0,e}var ch=null,hh=()=>ch??=Be({vertexColors:!0,rim:.6,spec:.2}),ui=new Map;function uh(s){if(ui.has(s))return ui.get(s);let e=s==="fly",t=e?256:160,o=e?160:224,i=document.createElement("canvas");i.width=t,i.height=o;let a=i.getContext("2d");a.beginPath(),e?(a.moveTo(0,0),a.lineTo(t,0),a.lineTo(t*.8,o/2),a.lineTo(t,o),a.lineTo(0,o)):(a.moveTo(0,0),a.lineTo(t,0),a.lineTo(t,o),a.lineTo(t/2,o*.8),a.lineTo(0,o)),a.closePath(),a.save(),a.clip();let n=e?o*.5:o*.46,l=a.createLinearGradient(0,0,0,n);l.addColorStop(0,"#2fc596"),l.addColorStop(1,"#148a64"),a.fillStyle=l,a.fillRect(0,0,t,n),l=a.createLinearGradient(0,n,0,o),l.addColorStop(0,"#e82a36"),l.addColorStop(1,"#9e1220"),a.fillStyle=l,a.fillRect(0,n,t,o-n),a.fillStyle="#ffc21a",a.fillRect(0,n-5,t,10),a.strokeStyle="#ffd35a",a.lineWidth=5,a.setLineDash([10,7]),a.strokeRect(9,9,t-18,o-18),a.setLineDash([]);let h=e?t*.4:t/2,c=n,r=Math.min(t,o)*.2;a.fillStyle="#6a3a00",a.beginPath();for(let f=0;f<24;f++){let p=f/24*Math.PI*2,d=f%2?r*1.28:r*1.62;a.lineTo(h+Math.cos(p)*d,c+Math.sin(p)*d)}a.closePath(),a.fill(),a.fillStyle="#ffc21a",a.beginPath();for(let f=0;f<24;f++){let p=f/24*Math.PI*2,d=f%2?r*1.18:r*1.5;a.lineTo(h+Math.cos(p)*d,c+Math.sin(p)*d)}a.closePath(),a.fill(),a.fillStyle="#6a3a00",a.beginPath(),a.arc(h,c,r*1.02,0,Math.PI*2),a.fill(),a.fillStyle="#fff07a",a.beginPath(),a.arc(h,c,r*.9,0,Math.PI*2),a.fill(),a.fillStyle="#ffc21a",a.beginPath(),a.arc(h,c,r*.55,0,Math.PI*2),a.fill(),a.restore();let u=new Wo(i);return u.colorSpace=Qt,u.anisotropy=4,u.userData.persistent=!0,ui.set(s,u),u}function jr({mode:s="fly",w:e=1.1,h:t=.72,active:o=1,amp:i=.11,speed:a=4.2,sat:n=1,val:l=1,dye:h=null}={}){let c=s==="fly",r=new Xe(e,t,c?10:5,c?4:8);r.translate(c?e/2:0,c?0:-t/2,0);let u={value:o},f={value:new Pe(n,l)},p={value:h?1:0},d={value:new V(h?.red??16777215)},y={value:new V(h?.green??16777215)},E=Be({map:uh(s),rim:.8,spec:.05,side:Ze});E.alphaTest=.5;let g=E.onBeforeCompile;E.onBeforeCompile=m=>{g(m),Object.assign(m.uniforms,{uTime:ze.uTime,uAct:u,uGrade:f,uDye:p,uDyeR:d,uDyeG:y,uLen:{value:c?e:t},uAmp:{value:i},uSpd:{value:a}}),m.vertexShader=m.vertexShader.replace("#include <common>",`#include <common>
uniform float uTime; uniform float uLen; uniform float uAmp; uniform float uSpd;`).replace("#include <begin_vertex>",`#include <begin_vertex>
  {
    float along = ${c?"transformed.x":"-transformed.y"};   // 0 at the attached edge
    float across = ${c?"transformed.y":"transformed.x"};
    float k = clamp(along / uLen, 0.0, 1.0);
    float wv = sin(uTime * uSpd - along * 5.2 + across * 1.6) + 0.35 * sin(uTime * uSpd * 1.9 - along * 9.0);
    transformed.z += wv * uAmp * k;
    ${c?"transformed.y -= k * k * 0.06 + wv * 0.018 * k;":"transformed.x += wv * 0.03 * k;"}
  }`),m.fragmentShader=m.fragmentShader.replace("#include <common>",`#include <common>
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
#include <opaque_fragment>`)},E.customProgramCacheKey=()=>`banner-${s}-v2${je.low?"-lite":""}`;let v=new we(r,E);return v.userData.noOutline=!0,v.userData.act=u,v.castShadow=!0,v.customDepthMaterial=new bs({depthPacking:ms,map:E.map,alphaTest:.5}),v}var fh={a:8095615,b:7042150,c:8551532,base:5397075,moss:3888432,mossLit:5663288,groove:2760213};function Vr(s,e){return s.setAttribute("stoneK",new Me(new Float32Array(s.attributes.position.count).fill(e),1)),s}var fi=null;function ph(){if(fi)return fi;let s=Be({vertexColors:!0,rim:.35,spec:0,sheen:.1}),e=s.onBeforeCompile;return s.onBeforeCompile=(t,o)=>{e(t,o),t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
attribute float stoneK; varying float vStK; varying vec3 vStP; varying vec3 vStN;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vStK = stoneK; vStP = position; vStN = objectNormal;`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
varying float vStK; varying vec3 vStP; varying vec3 vStN;`+it).replace("#include <color_fragment>",`#include <color_fragment>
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
}`)},s.customProgramCacheKey=()=>`totem-stone-v1${je.low?"-lite":""}`,fi=s}var po=(s,e)=>{let t=Math.sin(s*127.1+e*311.7)*43758.5453;return t-Math.floor(t)};function is(s,e,t,o,i){let a=new Ss(s,e,t,2,o),n=a.attributes.position,l=new j,h=[];for(let c=0;c<3&&!(c===2&&po(i,9)<.5);c++){let r=new j((po(i,c)<.5?-1:1)*s/2,(po(i+1,c)<.65?1:-1)*e/2,(po(i+2,c)<.7?1:-1)*t/2);h.push({c:r,r:.07+.07*po(i+3,c)})}for(let c=0;c<n.count;c++){l.fromBufferAttribute(n,c);for(let r of h){let u=l.distanceTo(r.c);u<r.r&&l.multiplyScalar(1-(r.r-u)*.6/Math.max(.2,l.length()))}l.x+=(po(l.y*7+i,l.z*5)-.5)*.014,l.z+=(po(l.y*5+i,l.x*7)-.5)*.014,n.setXYZ(c,l.x,l.y,l.z)}return a.computeVertexNormals(),a}var ta=null;function dh(){if(ta)return ta;let s=fh,e=a=>Vr(a,1),t=a=>Vr(a,0),o=[e(Re(is(1,.24,.97,.05,1),s.base,{p:[.02,.12,0],r:[0,.05,0]})),e(Re(is(.6,.64,.57,.06,2),s.a,{p:[.01,.56,0],r:[0,.08,.014]})),e(Re(is(.5,.58,.5,.05,3),s.b,{p:[-.02,1.17,.01],r:[0,-.07,.02]})),e(Re(is(.57,.6,.55,.06,4),s.c,{p:[.01,1.76,-.01],r:[0,.05,-.016]})),e(Re(is(.74,.14,.71,.04,5),s.base,{p:[0,2.13,0],r:[0,-.03,.01]})),t(Re(new Ge(.36,.22,.28,10),3813418,{p:[0,2.33,0]})),t(Re(new zt(.34,.035,5,14),3023902,{p:[0,2.46,0],r:[Math.PI/2,0,0]})),t(Re(new be(.17,7,5),s.mossLit,{p:[-.32,.27,.3],s:[1.5,.42,1]})),t(Re(new be(.13,7,5),s.moss,{p:[-.02,.26,.4],s:[1.7,.38,.75]})),t(Re(new be(.13,7,5),s.moss,{p:[.36,.26,-.22],s:[1.3,.42,1.4]})),t(Re(new be(.1,6,4),s.moss,{p:[-.38,.26,-.3],s:[1.2,.4,1.2]})),t(Re(new be(.1,6,5),s.moss,{p:[-.15,.6,.285],s:[.75,2,.25]})),t(Re(new be(.1,6,4),s.mossLit,{p:[.22,.9,.22],s:[1.4,.42,1]})),t(Re(new be(.09,6,4),s.moss,{p:[.21,1.47,.22],s:[1.4,.4,1]})),t(Re(new be(.09,6,4),s.moss,{p:[-.26,2.2,.26],s:[1.3,.35,.9]})),t(Re(new Ge(.05,.065,3.75,6),D.woodDark,{p:[0,1.875,-.36]})),t(Re(new be(.1,8,6),D.gold,{p:[0,3.8,-.36]}))];for(let a=0;a<8;a++){let n=a/8*Math.PI*2;o.push(t(Re(new Ae(.035,.1,.02),s.groove,{p:[Math.cos(n)*.15,1.15+Math.sin(n)*.15,.26],r:[0,0,n+Math.PI/2]})))}o.push(t(Re(new zt(.09,.022,4,12),s.groove,{p:[0,1.15,.255]})));let i=[Re(new Ge(.27,.27,.03,12),16777215,{p:[0,2.4,0]})];return ta={body:oa(o),embers:oa(i)},ta}function Yr(){let s=dh(),e=new Fe,t=new we(s.body,ph());t.castShadow=!0,t.receiveShadow=!0,_t(t,1707528,.015);let o=new pt({color:2757128}),i=new we(s.embers,o);i.userData.noOutline=!0;let a=jr({mode:"fly",w:1.45,h:.92,active:0});a.position.set(.05,3.22,-.36),e.add(t,i,a);let n=new V(2757128),l=new V(16751146);return{group:e,setActive(h){a.userData.act.value=h,o.color.copy(n).lerp(l,h)},update(h,c){c>.99&&o.color.copy(l).multiplyScalar(.85+.15*Math.sin(h*9)*Math.sin(h*5.3))}}}var It={grab:6,sunY:6.15,bannerY:5.05},mh={causeway:{base:8748400,mid:10261895,top:11248531,groove:4866104,gold:13144622,banner:[.6,1.35],dye:{red:9058858,green:4155978},sunDrop:.35,sunScale:.72,halo:.8},sanctum:{base:4609615,mid:7044468,top:9215632,groove:1454122,gold:12094004,banner:[.62,.78]}},gh=s=>mh[s]??null,pi=new Map;function vh(s=null){let e=s?JSON.stringify(s):"jungle";if(pi.has(e))return pi.get(e);let t=s?.mid??D.stoneLight,o=s?.base??D.stoneMid,i=D.stoneCream,a=s?.gold??D.gold,n=D.goldLight,l=D.mossJade,h=It.sunY-(s?.sunDrop??0)-.62*((s?.sunScale??.8)/.8),c=s?[Re(new Ae(1.6,.14,1.4),s.top,{p:[0,1.02,0],r:[0,.05,0]}),Re(new Ae(1.36,.02,.05),s.groove,{p:[0,1.1,.56],r:[0,.05,0]}),Re(new Ae(1.36,.02,.05),s.groove,{p:[0,1.1,-.56],r:[0,.05,0]}),Re(new Ae(.05,.02,1.12),s.groove,{p:[.66,1.1,0],r:[0,.05,0]}),Re(new Ae(.05,.02,1.12),s.groove,{p:[-.66,1.1,0],r:[0,.05,0]}),Re(new zt(.36,.035,4,28),a,{p:[0,1.095,0],r:[Math.PI/2,0,0]}),Re(new Ae(1.52,.1,1.32),s.groove,{p:[0,.94,0],r:[0,.05,0]})]:[Re(new Ae(1.56,.1,1.36),l,{p:[0,1,0],r:[0,.05,0]})],r=[Re(new Ae(1.9,.5,1.6),o,{p:[0,.25,0]}),Re(new Ae(1.5,.5,1.3),t,{p:[0,.72,0],r:[0,.05,0]}),...c,Re(new Ae(1.62,.08,1.42),a,{p:[0,.5,0]}),Re(new Ge(.15,.2,h-1,12),i,{p:[0,1+(h-1)/2,0]}),Re(new Ge(.34,.24,.3,12),a,{p:[0,h+.1,0]}),Re(new Ge(.24,.32,.14,12),n,{p:[0,h-.12,0]}),Re(new Ae(1.45,.09,.09),a,{p:[-.62,It.bannerY+.02,0]})];for(let p=0;p<5;p++){let d=1.35+p*(h-1.6)/4;r.push(Re(new Ge(.21,.21,.11,12),a,{p:[0,d,0]})),p<4&&r.push(Re(new Ae(.08,.3,.04),1276508,{p:[0,d+.5,.18]}))}let u=[Re(new Ge(.62,.62,.16,24),a,{r:[Math.PI/2,0,0]}),Re(new Ge(.4,.4,.2,20),n,{r:[Math.PI/2,0,0]})];for(let p=0;p<12;p++){let d=p/12*Math.PI*2,y=p%2?.34:.5;u.push(Re(new No(.12,y,4),a,{p:[Math.cos(d)*(.72+y/2),Math.sin(d)*(.72+y/2),0],r:[0,0,d-Math.PI/2]}))}let f={body:oa(r),sun:oa(u)};return pi.set(e,f),f}var xh=null,yh=null,wh=null;function di(s,e,t){let o=document.createElement("canvas");o.width=s,o.height=e,t(o.getContext("2d"),s,e);let i=new Wo(o);return i.colorSpace=Qt,i.userData.persistent=!0,i}function bh(){return xh??=di(64,256,(s,e,t)=>{let o=s.createImageData(e,t);for(let i=0;i<t;i++)for(let a=0;a<e;a++){let n=a/(e-1)-.5,l=i/(t-1),h=Math.max(0,1-Math.abs(n)*2)**1.4*l**.75,c=(i*e+a)*4;o.data[c]=255,o.data[c+1]=222,o.data[c+2]=140,o.data[c+3]=h*255}s.putImageData(o,0,0)})}function Eh(){return yh??=di(128,128,s=>{let e=s.createRadialGradient(64,64,4,64,64,63);e.addColorStop(0,"rgba(255,236,160,1)"),e.addColorStop(.35,"rgba(255,200,80,0.55)"),e.addColorStop(1,"rgba(255,180,60,0)"),s.fillStyle=e,s.fillRect(0,0,128,128)})}function Mh(){return wh??=di(256,256,s=>{s.translate(128,128),s.strokeStyle="rgba(120,255,210,0.95)",s.lineWidth=7,s.beginPath(),s.arc(0,0,112,0,Math.PI*2),s.stroke(),s.lineWidth=3,s.beginPath(),s.arc(0,0,92,0,Math.PI*2),s.stroke(),s.fillStyle="rgba(120,255,210,0.95)";for(let e=0;e<12;e++)s.save(),s.rotate(e/12*Math.PI*2),s.fillRect(-10,-106,20,5),s.fillRect(-10,-106,5,12),s.fillRect(5,-99,5,7),s.restore()})}function Kr({biome:s=null}={}){let e=gh(s),t=vh(e),o=new Fe,i=new we(t.body,hh());i.castShadow=!0,i.receiveShadow=!0;let a=Be({vertexColors:!0,rim:1,rimColor:16773808,spec:.7,emissive:13134336,emissiveIntensity:.4}),n=It.sunY-(e?.sunDrop??0),l=new we(t.sun,a);l.position.y=n,l.scale.setScalar(e?.sunScale??.8),l.castShadow=!0;let h=jr({mode:"hang",w:1.05,h:1,active:1,amp:.08,speed:3.2,sat:e?.banner[0]??1,val:e?.banner[1]??1,dye:e?.dye??null});h.position.set(-.78,It.bannerY,0),o.add(i,l,h),_t(o,2757632,.02);let c=(d,y)=>new pt({map:d,transparent:!0,opacity:y,depthWrite:!1,blending:bt,fog:!1}),r=3.6*(e?.halo??1),u=new we(new Xe(r,r),c(Eh(),.4));u.position.set(0,n,-.45),u.renderOrder=3;let f=new we(new Xe(3,22),c(bh(),.6));f.position.set(0,11-.2,-.9),f.renderOrder=3;let p=new we(new Xe(3.2,3.2),c(Mh(),.7));p.rotation.x=-Math.PI/2,p.position.y=.04,p.renderOrder=3;for(let d of[u,f,p])d.userData.noOutline=!0,d.castShadow=!1;return o.add(u,f,p),{group:o,banner:h,sun:l,update(d,y=!1){let E=.5+.5*Math.sin(d*2.6);a.emissiveIntensity=.3+E*.3+(y?.3:0),l.rotation.z=d*.6,u.material.opacity=.28+E*.2,u.scale.setScalar(.95+E*.1),f.material.opacity=(y?.9:.55)+E*.2,p.rotation.z=d*.35,p.material.opacity=.45+E*.35}}}var mo=Math.PI*2,aa=.09,Th=.075,Sh=.022,Ao=.13,kh=-.28,kt=.5,Rh=.04,Ch=30,_h=.96,mi=.15,$r=.12,qr=1.2,ns={period:2.4,width:.7,speed:12,pause:4,after:.25},Je={living:[8015404,12618322,4861466],hemp:[13480570,15259302,10255950],knot:D.woodDark,fibre:15786168,fibreDim:14205068,iron:5985616,rust:9062954,deadWood:9209724,deadDark:6709850,cut:11040842},Ah=s=>s?{N:10,sides:5,step:.25,glint:!1,flutter:!1,branch:!1}:{N:14,sides:6,step:.16,glint:!0,flutter:!0,branch:!0},gi={uGlint:{value:1},uGlintT:{value:0},uGlintCol:{value:new V(D.glyphGlow)},uRopeCol:{value:[...Je.living,...Je.hemp,Je.knot].map(s=>new V(s))}},sa=null;function ia(){if(sa)return sa;let s=Be({rim:.8,spec:.15}),e=s.onBeforeCompile;s.onBeforeCompile=(a,n)=>{e(a,n),Object.assign(a.uniforms,gi);let l=!je.low;a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
attribute vec4 aRope; varying vec4 vRope;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vRope = aRope;`),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
varying vec4 vRope; uniform vec3 uRopeCol[7]; uniform float uGlint; uniform float uGlintT; uniform vec3 uGlintCol;`).replace("#include <color_fragment>",`#include <color_fragment>
{
  float hemp = step(1.5, vRope.z);
  vec3 cb = mix(uRopeCol[0], uRopeCol[3], hemp), ch = mix(uRopeCol[1], uRopeCol[4], hemp), cg = mix(uRopeCol[2], uRopeCol[5], hemp);
  float h = sin(2.0 * vRope.y + vRope.x * 2.2 * 6.2831853);          // two strands, 2.2 turns per tile
  vec3 c = h > 0.0 ? mix(cb, ch, smoothstep(0.15, 0.85, h)) : mix(cb, cg, smoothstep(-0.1, -0.8, h));
  diffuseColor.rgb = mix(c, uRopeCol[6], clamp(vRope.w, 0.0, 1.0));
}`).replace("#include <opaque_fragment>",l?`{
  float cyc = mod(uGlintT + fract(vRope.z) * 0.7, ${ns.period.toFixed(2)});
  float d = (vRope.x - (cyc - 0.1) * ${ns.speed.toFixed(1)}) / ${ns.width.toFixed(2)};
  outgoingLight += uGlintCol * exp(-d * d) * uGlint * 0.3 * (1.0 - clamp(vRope.w, 0.0, 1.0));
}
#include <opaque_fragment>`:"#include <opaque_fragment>")},s.customProgramCacheKey=()=>je.low?"liana-rope-v1-lite":"liana-rope-v1";let t=Be({vertexColors:!0,rim:.55,spec:.1}),o=t.onBeforeCompile;t.onBeforeCompile=(a,n)=>{o(a,n),a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
attribute float aGlow; varying float vGlow;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vGlow = aGlow;`),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
varying float vGlow;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance += diffuseColor.rgb * vGlow * 0.4;`)},t.customProgramCacheKey=()=>je.low?"liana-anchor-v1-lite":"liana-anchor-v1";let i=Be({vertexColors:!0,side:Ze,rim:.35});return sa={rope:s,anchor:t,leaf:i},sa}function Hh(s){if(s._lianaGlint)return s._lianaGlint;let e={offUntil:-1,level:1};return s.events?.on?.(ve.LIANA,t=>{t.phase==="launch"&&e.level===1&&(e.offUntil=s.t+ns.pause,e.level=ns.after)}),s._lianaGlint=e,e}function Zr(s,e){let t=s.liana;if(!t)return 0;let o=e-s.lianaCatchT,i=0;o>=0&&o<.45&&(i+=.12*(.4+.6*wt(t.catchV/14,0,1))*Math.exp(-12.5*o)*Math.sin(21.1*o)/.468);let a=t.e;if(a.fray){let n=a.fray*(s.game.diff?.frayMul??1);i+=.1*lo(n-.5,n,a.frayT)}return i}var vi=new $e,rs=new tt,Qr=new j,e0=new j(1,1,1),Ht=(s,e=0)=>{let t=Math.sin(s*127.1+e*311.7)*43758.5453;return t-Math.floor(t)};function Et(s,e,{pos:t=[0,0,0],dir:o=null,scale:i=null,glow:a=0,moss:n=0,mossCol:l=D.mossJade,jitter:h=.1,seed:c=1,capCol:r=null}={}){let u=s.index?s.toNonIndexed():s;u!==s&&s.dispose(),u.deleteAttribute("uv"),o?rs.setFromUnitVectors(new j(0,1,0),Qr.set(...o).normalize()):rs.identity(),vi.compose(new j(...t),rs,i?new j(...i):e0);let f=u.attributes.normal.clone();u.applyMatrix4(vi);let p=u.attributes.position.count,d=new Float32Array(p*3),y=new Float32Array(p),E=new V(e),g=new V(l),v=r!=null?new V(r):null,m=new V;for(let b=0;b<p;b++){let x=u.attributes.normal.getY(b),H=1+(Ht(b,c)-.5)*2*h;m.copy(E).multiplyScalar(H),v&&Math.abs(f.getY(b))>.9&&m.copy(v).multiplyScalar(H),n&&x>.3&&m.lerp(g,Math.min(1,(x-.3)*2.2)*n),d[b*3]=m.r,d[b*3+1]=m.g,d[b*3+2]=m.b,y[b]=a}return u.setAttribute("color",new Me(d,3)),u.setAttribute("aGlow",new Me(y,1)),u}function qt(s,e,t,o,i,a={}){let n=[e[0]-s[0],e[1]-s[1],e[2]-s[2]],l=Math.hypot(...n);return Et(new Ge(o,t,l,a.seg??7,2),i,{...a,pos:[(s[0]+e[0])/2,(s[1]+e[1])/2,(s[2]+e[2])/2],dir:n})}function t0(s){let e=Le(s,!1);for(let t of s)t.dispose();return e.computeBoundingSphere(),e}function zh(s,e){let t=s.game,o=t.map,i=Math.floor(s.x),a=s.y,n=!!o?.isSolid?.(i,a+1),l=Ht(s.x,s.y)<.5?-1:1,h=s.x*.37+s.y,c=[],r=.12,u,f=(g,v,m)=>c.push(Et(new be(.085,8,6),D.glyphGlow,{pos:[g,v,m],glow:1,jitter:0}));function p(g,v,m,b){let x=new zt(m,.045,5,12);return x.deleteAttribute("uv"),rs.setFromUnitVectors(new j(0,0,1),Qr.set(...v).normalize()),x.applyMatrix4(vi.compose(new j(...g),rs,e0)),Et(x,b,{seed:h})}let d=!n&&t.assets?.has?.(s.fray?"dead_stub":"canopy_limb")?t.assets.clone(s.fray?"dead_stub":"canopy_limb"):null;if(s.fray&&n){u="ring-stone",c.push(qt([0,1.05,0],[0,.52,.02],.05,.045,Je.iron,{seed:h,jitter:.15})),c.push(Et(new Ge(.14,.14,.05,8),Je.iron,{pos:[0,.99,.02],seed:h,jitter:.2}));let g=Et(new zt(.17,.042,6,14),Je.iron,{pos:[0,.36,.03],seed:h,jitter:.05});Xr(g,h),c.push(g),c.push(Et(new be(.095,7,5),Je.hemp[2],{pos:[0,.19,.03],scale:[1,1.2,1],seed:h})),r=.2}else if(s.fray){u="ring-stub";let g=[.16*l,Math.sin(.2),-Math.cos(.2)],v=[0,.26,.12],m=[v[0]+g[0]*1.3,v[1]+g[1]*1.3,v[2]+g[2]*1.3];d||(c.push(qt(v,m,.2,.24,Je.deadWood,{seed:h,jitter:.12,capCol:Je.deadDark})),c.push(Et(new No(.13,.3,6),Je.deadDark,{pos:[v[0]-.05*l,v[1]+.05,v[2]+.1],dir:[.3*l,.4,1],seed:h})),e||c.push(qt(m,[m[0]+.6*l,m[1]+2.6,m[2]-.6],.16,.06,Je.deadWood,{seed:h+1,jitter:.12})));let b=p([v[0]+g[0]*.18,v[1]+g[1]*.18,v[2]+g[2]*.18],g,.24,Je.iron);Xr(b,h),c.push(b),c.push(Et(new be(.09,7,5),Je.hemp[2],{pos:[0,.05,.1],scale:[1,1.2,1],seed:h})),r=.08}else if(n){u="knot";let g=new be(.33,9,7),v=g.attributes.position;for(let m=0;m<v.count;m++){let b=v.getX(m),x=v.getY(m),H=v.getZ(m),M=1+(Ht(Math.round(b*50)+Math.round(H*50)*.37,Math.round(x*50)+h)-.5)*.3;v.setXYZ(m,b*M,x*M,H*M)}g.computeVertexNormals(),c.push(Et(g,D.rootBrown,{pos:[0,.68,.02],scale:[1,.85,.8],moss:.5,seed:h,jitter:.18}));for(let m=0;m<3;m++){let b=(m-1)*.9+l*.25;c.push(qt([.12*Math.sin(b),.78,0],[Math.sin(b)*.55,1.12,-.15-.15*m],.07,.035,D.woodDark,{seed:h+m}))}for(let m=0;m<3;m++)c.push(p([0,.14+m*.1,0],[0,1,.15*(m-1)],.1,Je.living[2]));f(.09*l,.26,.1),r=.42}else{u=s.driven?"rocking":"bough";let g=[.18*l,Math.sin(.21),-Math.cos(.21)],v=[0,.25,.16],m=1.7,b=[v[0]+g[0]*m,v[1]+g[1]*m,v[2]+g[2]*m];if(!d){c.push(qt(v,b,.25,.3,D.woodDark,{moss:.85,seed:h,jitter:.14,capCol:Je.cut,seg:8}));for(let x=0;x<2;x++)c.push(Et(new be(.16,7,5),D.mossJade,{pos:[v[0]+g[0]*(.5+x*.6),v[1]+g[1]*(.5+x*.6)+.24,v[2]+g[2]*(.5+x*.6)],scale:[1.3,.55,1],seed:h+x,jitter:.2}));if(!e){let x=[b[0]+.45*l,b[1]+2.1,b[2]-.5],H=[x[0]+.7*l,x[1]+3.2,x[2]-.5];c.push(qt(b,x,.26,.17,D.woodDark,{moss:.5,seed:h+2,jitter:.14})),c.push(Et(new be(.18,7,5),D.woodDark,{pos:x,seed:h})),c.push(qt(x,H,.17,.07,D.woodDark,{moss:.4,seed:h+3,jitter:.14})),c.push(qt(x,[x[0]-.9*l,x[1]+1.1,x[2]-.3],.09,.04,D.woodDark,{seed:h+4}))}}c.push(p([v[0]+g[0]*.14,v[1]+g[1]*.14,v[2]+g[2]*.14],g,.29,Je.living[2])),c.push(p([v[0]+g[0]*.3,v[1]+g[1]*.3,v[2]+g[2]*.3],g,.3,Je.living[0])),f(.13*l,.02,.24),r=.14}let y=new we(t0(c),ia().anchor);y.frustumCulled=!1,y.castShadow=!1,_t(y,D.uiInk,.02);let E=new Fe;if(u==="rocking"){let g=[.18*l*1.7,.25+Math.sin(.21)*1.7,.16-Math.cos(.21)*1.7];E.position.set(...g),y.position.set(-g[0],-g[1],-g[2])}return E.add(y),d&&(d.position.set(0,.2,-.3),d.traverse(g=>{g.isMesh&&(g.castShadow=!1)}),E.add(d)),{obj:E,kind:u,top:r,rocking:u==="rocking"}}function Xr(s,e){let t=s.attributes.color,o=new V(Je.rust),i=new V;for(let a=0;a<t.count;a++){let n=Ht(a*.31,e);n<.45&&(i.setRGB(t.getX(a),t.getY(a),t.getZ(a)).lerp(o,.4+n),t.setXYZ(a,i.r,i.g,i.b))}}function Lh(s){let e=[Et(new Ge(aa*.9,aa*.6,kt,6,1),Je.hemp[0],{pos:[0,-kt/2,0],seed:s,jitter:.12})];for(let i=0;i<5;i++){let a=i/5*mo;e.push(Et(new No(.022,.2,3),Je.fibre,{pos:[Math.cos(a)*.04,-kt-.06,Math.sin(a)*.04],dir:[Math.cos(a)*.8,-1,Math.sin(a)*.5],seed:s+i}))}let t=new we(t0(e),ia().anchor);t.frustumCulled=!1,_t(t,D.uiInk,.018);let o=new Fe;return o.add(t),o.visible=!1,o}var na=class{constructor(e){this.e=e;let t=e.game;this.low=t.R?.tierName==="low";let o=this.Q=Ah(this.low);this.len=e.len,this.hemp=e.fray>0,this.seed=Ht(e.x,e.y),this.obj=new Fe,this.obj.position.set(e.x,e.y,0);let i=zh(e,this.low);this.anchor=i,this.obj.add(i.obj);let a=this.len,n=new Set;for(let v=-i.top;v<a-.18;v+=o.step)n.add(+v.toFixed(4));if(this.hemp){for(let v of[-.14,-.07,-.03,0,.03,.07,.14])n.add(kt+v);this.knots=[.38,.62,.84].map(v=>+(v*a).toFixed(3));for(let v of this.knots)for(let m of[-.07,-.03,0,.03,.07])n.add(+(v+m).toFixed(4))}else this.knots=[];for(let v of[-.18,-.13,-.09,-.05,0,.05,.09,.115,.13])n.add(+(a+v).toFixed(4));this.rs=Float32Array.from([...n].sort((v,m)=>v-m));let l=this.rs.length,h=o.sides+1;this.nR=l,this.nS=h;let c=new Ie;this.pos=new Float32Array(l*h*3),this.nrm=new Float32Array(l*h*3);let r=new Float32Array(l*h*4),u=[];for(let v=0;v<l;v++){let m=this.rs[v],b=m>a-.07?wt((m-a+.07)/.06,0,1):0;for(let x=0;x<h;x++){let H=(v*h+x)*4;if(r[H]=m,r[H+1]=x/o.sides*mo,r[H+2]=(this.hemp?2:0)+this.seed,r[H+3]=b,v<l-1&&x<o.sides){let M=v*h+x,A=M+h;u.push(M,A,M+1,M+1,A,A+1)}}}c.setAttribute("position",new Me(this.pos,3).setUsage(Ft)),c.setAttribute("normal",new Me(this.nrm,3).setUsage(Ft)),c.setAttribute("aRope",new Me(r,4)),c.setIndex(u),c.boundingSphere=new Bo(new j(0,-a/2,0),a+2),this.geo=c,this.rope=new we(c,ia().rope),this.rope.frustumCulled=!1,_t(this.rope,D.uiInk,Sh),this.rope.children[0].frustumCulled=!1,this.obj.add(this.rope),this.nLeaf=this.hemp?11:(a<=4?4:a<=6?5:6)+3;let f=new Ie;this.lpos=new Float32Array(this.nLeaf*4*3),this.lnrm=new Float32Array(this.nLeaf*4*3);let p=new Float32Array(this.nLeaf*4*3),d=[],y=new V;this.leaves=[];for(let v=0;v<this.nLeaf;v++){let m;if(this.hemp)m=v<6?{neck:!0,s:kt,a:v/6*mo+this.seed*3,len:.2+Ht(v,3)*.1,w:.04,down:.35+Ht(v,4)*.4,col:v%2?Je.fibre:Je.fibreDim}:{tip:!0,s:a+.08,a:(v-6)/5*mo,len:.13+Ht(v,5)*.06,w:.035,down:.8,col:Je.fibre};else if(v<this.nLeaf-3){let H=this.nLeaf-3,M=H>1?v/(H-1):0;m={s:a*(.36+.52*M)+(Ht(v,7)-.5)*.2,side:v%2?1:-1,len:.24,w:.13,down:.55,col:v%3===1?D.grassTop:D.mossLime,ph:Ht(v,9)*mo}}else{let H=v-(this.nLeaf-3);m={tuft:!0,s:a+.06,fan:(H-1)*.72,len:H===1?.34:.28,w:.17,col:H===1?D.grassTop:D.mossLime,ph:Ht(H,11)*mo}}this.leaves.push(m),y.set(m.col);let b=y.clone().multiplyScalar(.62);for(let H=0;H<4;H++){let M=H===0?b:y;p.set([M.r,M.g,M.b],(v*4+H)*3)}let x=v*4;d.push(x,x+1,x+2,x,x+2,x+3)}f.setAttribute("position",new Me(this.lpos,3).setUsage(Ft)),f.setAttribute("normal",new Me(this.lnrm,3).setUsage(Ft)),f.setAttribute("color",new Me(p,3)),f.setIndex(d),f.boundingSphere=new Bo(new j(0,-a/2,0),a+2),this.leafMesh=new we(f,ia().leaf),this.leafMesh.frustumCulled=!1,this.obj.add(this.leafMesh),this.hemp&&(this.stub=Lh(this.seed),this.obj.add(this.stub),this.stubA=0,this.stubW=0);let E=o.N;this.N=E,this.K=4;let g=()=>new Float32Array(E+1);this.px=g(),this.py=g(),this.pz=g(),this.qx=g(),this.qy=g(),this.qz=g(),this.ns=g(),this.tx=g(),this.ty=g(),this.tz=g(),this.ts=g(),this.mode="free",this.lastT=null,this.snapSeen=!1,this.fallT=0,this.goneK=1,this.restPose(),this.build(0,0)}restPose(){let e=this.e,t=e.th,o=this.N;this.mode="free";for(let i=0;i<=o;i++){let a=i/o*this.len;this.ns[i]=a,this.px[i]=this.qx[i]=a*Math.sin(t),this.py[i]=this.qy[i]=-a*Math.cos(t),this.pz[i]=this.qz[i]=0}this.stubA=0,this.stubW=0,this.snapSeen=!1,this.fallT=0,this.coil=0,this.stub&&(this.stub.visible=!1),this.rope.visible=!0,this.leafMesh.visible=!0,this.goneK=1}resample(e){let t=this.N,o=this.ns,i=[this.tx,this.ty,this.tz];for(let a of[[this.px,this.py,this.pz],[this.qx,this.qy,this.qz]]){for(let n=0;n<=t;n++){let l=e[n],h=0;for(;h<t-1&&o[h+1]<l;)h++;let c=wt((l-o[h])/Math.max(1e-6,o[h+1]-o[h]),0,1);for(let r=0;r<3;r++)i[r][n]=a[r][h]+(a[r][h+1]-a[r][h])*c}for(let n=0;n<3;n++)a[n].set(i[n])}this.ns.set(e)}sync(e,t){let o=this.e;if(this.obj.visible=!o.dormant,o.dormant){this.lastT=null;return}let i=this.lastT==null?0:wt(t-this.lastT,0,1/20);this.lastT==null&&(this.restPose(),o.snapped&&o.uncoilT<0&&(this.snapSeen=!0,this.mode="fall",this.fallT=99,this.goneK=0,this.stub&&(this.stub.visible=!0,this.stubA=o.th))),this.lastT=t;let a=Hh(o.game);gi.uGlintT.value=t,gi.uGlint.value=this.Q.glint?o.game.t<a.offUntil?0:a.level:0,this.anchor.rocking&&(this.anchor.obj.rotation.z=.3*(o.pth+(o.th-o.pth)*e)),this.simulate(i,e),this.build(i,t)}simulate(e,t){let o=this.e,i=o.game,a=i.player,n=this.N,l=this.len,h=o.pth+(o.th-o.pth)*t,c=o.loaded&&a?.liana?.e===o;if(o.snapped&&o.uncoilT<0){if(!this.snapSeen){this.snapSeen=!0,this.fallT=0,this.goneK=1;let g=this.ts;for(let v=0;v<=n;v++)g[v]=kt+(l-kt)*v/n;this.resample(g),this.mode="fall",this.stub&&(this.stub.visible=!0,this.stubA=h,this.stubW=16*(Math.sign(o.om||h)||1))}}else o.snapped?(this.mode="uncoil",this.stub&&(this.stub.visible=!1)):(this.snapSeen||this.mode==="uncoil")&&(this.snapSeen=!1,this.restPose());if(this.mode!=="fall"&&this.mode!=="uncoil"){let g=c?"held":"free";if(g!==this.mode){let v=this.ts;if(g==="held"){let m=a.liana.r;for(let b=0;b<=n;b++)v[b]=b<=this.K?m*b/this.K:m+(l-m)*(b-this.K)/(n-this.K)}else for(let m=0;m<=n;m++)v[m]=l*m/n;this.resample(v),this.mode=g}}this.stub?.visible&&(this.stubW+=(-260*(this.stubA-o.th)-11*this.stubW)*e,this.stubA+=this.stubW*e,this.stub.rotation.z=this.stubA);let r=this.px,u=this.py,f=this.pz;if(this.mode==="uncoil"){let g=lo(0,1,wt(o.uncoilT/ee.restoreUncoil,0,1));this.coil=1-g,this.uncoilL=Math.max(.15,g*l),this.uncoilTh=h;for(let v=0;v<=n;v++){let m=l*v/n;this.ns[v]=m,r[v]=this.qx[v]=m*Math.sin(h),u[v]=this.qy[v]=-m*Math.cos(h),f[v]=this.qz[v]=0}return}if(this.coil=0,e<=0)return;let p=Math.pow(_h,e*60),d=-Ch*e*e,y=1;if(this.hemp&&c){let g=o.fray*(i.diff?.frayMul??1);y+=.15/l*lo(g-.5,g,o.frayT)}if(this.mode==="held"){let g=a.liana,v=g.r,m=this.K,b=i.hero?.root?.position,x=b?b.x-o.x:v*Math.sin(h),H=b?b.y+ee.handY-o.y:-v*Math.cos(h),M=Math.hypot(x,H);for(let U=0;U<=m;U++){let G=U/m;this.ns[U]=v*G,r[U]=this.qx[U]=x*G,u[U]=this.qy[U]=H*G-Rh*Math.sin(Math.PI*G)*Math.min(1,M/2),f[U]=this.qz[U]=0}let A=n-m,F=(l-v)*y/A;for(let U=m+1;U<=n;U++){this.ns[U]=v+(l-v)*(U-m)/A;let G=(r[U]-this.qx[U])*p,K=(u[U]-this.qy[U])*p;this.qx[U]=r[U],this.qy[U]=u[U],this.qz[U]=f[U],r[U]+=G,u[U]+=K+d}let z=x/(M||1),L=H/(M||1);for(let U=0;U<3;U++){for(let G=m+1;G<=n;G++){let K=(this.ns[G]-v)*y;r[G]+=(x+z*K-r[G])*$r,u[G]+=(H+L*K-u[G])*$r}for(let G=m+1;G<=n;G++)this.constrain(G-1,G,F,0);for(let G=m+1;G<=n;G++)f[G]=kh*lo(0,.2,this.ns[G]-v)}return}if(this.mode==="free"){let g=l/n;for(let b=1;b<=n;b++){let x=(r[b]-this.qx[b])*p,H=(u[b]-this.qy[b])*p,M=(f[b]-this.qz[b])*p;this.qx[b]=r[b],this.qy[b]=u[b],this.qz[b]=f[b],r[b]+=x,u[b]+=H+d,f[b]+=M}r[0]=u[0]=f[0]=0;let v=Math.sin(h),m=Math.cos(h);for(let b=0;b<3;b++){for(let x=1;x<=n;x++){let H=this.ns[x];r[x]+=(H*v-r[x])*mi,u[x]+=(-H*m-u[x])*mi,f[x]+=(0-f[x])*mi}for(let x=1;x<=n;x++)this.constrain(x-1,x,g,0)}return}this.fallT+=e;let E=(l-kt)/n;for(let g=0;g<=n;g++){let v=(r[g]-this.qx[g])*p,m=(u[g]-this.qy[g])*p;this.qx[g]=r[g],this.qy[g]=u[g],this.qz[g]=f[g],r[g]+=v,u[g]+=m+d*1.3,f[g]+=(-.2-f[g])*.1}for(let g=0;g<3;g++)for(let v=1;v<=n;v++)this.constrain(v-1,v,E,.5);this.goneK=1-lo(qr,qr+.25,this.fallT)}constrain(e,t,o,i){let a=this.px,n=this.py,l=this.pz,h=a[t]-a[e],c=n[t]-n[e],r=l[t]-l[e],u=Math.hypot(h,c,r)||1e-6,f=(u-o)/u;a[e]+=h*f*i,n[e]+=c*f*i,l[e]+=r*f*i,a[t]-=h*f*(1-i),n[t]-=c*f*(1-i),l[t]-=r*f*(1-i)}radius(e,t,o){let i=this.len,a=aa+(Th-aa)*wt(e/i,0,1);if(this.hemp){let l=(e-kt)/.06;a*=1-(1-t)*Math.exp(-l*l);for(let h of this.knots){let c=(e-h)/.035;a*=1+.55*Math.exp(-c*c)}}let n=e-i;if(n>-Ao){let l=(1+1.6*o)*Math.sqrt(Math.max(0,Ao*Ao-n*n));a=n>0?l:Math.max(a,l)}return a}evalSpine(e,t){let o=this.N,i=this.ns,a=this.px,n=this.py,l=this.pz,h=0;if(e<=i[0])h=0;else if(e>=i[o])h=o-1;else for(;h<o-1&&i[h+1]<e;)h++;let c=i[h],r=i[h+1],u=Math.max(1e-6,r-c),f=(e-c)/u,p=Math.max(0,h-1),d=Math.min(o,h+2),y=Math.max(1e-6,i[h+1]-i[p]),E=Math.max(1e-6,i[d]-i[h]),g=t;for(let m=0;m<3;m++){let b=m===0?a:m===1?n:l,x=b[h],H=b[h+1],M=(b[h+1]-b[p])/y*u,A=(b[d]-b[h])/E*u;if(f<0||f>1){let F=f<0?M:A,z=f<0?x:H,L=f<0?f:f-1;g[m]=z+F*L,g[m+3]=F}else{let F=f*f,z=F*f;g[m]=(2*z-3*F+1)*x+(z-2*F+f)*M+(-2*z+3*F)*H+(z-F)*A,g[m+3]=(6*F-6*f)*x+(3*F-4*f+1)*M+(-6*F+6*f)*H+(3*F-2*f)*A}}let v=Math.hypot(g[3],g[4],g[5])||1;return g[3]/=v,g[4]/=v,g[5]/=v,g}build(e,t){let o=this.e,i=o.game,a=this.Q,n=this.nR,l=this.nS,h=this.pos,c=this.nrm,r=this.len,u=this.mode==="fall",f=this.coil??0,p=this.hemp?o.fray*(i.diff?.frayMul??1):1,d=this.hemp?wt(o.frayT/p,0,1):0,y=.55-.3*d,E=u?this.goneK:1;this.rope.visible=E>.001;let g=Jr;for(let v=0;v<n;v++){let m=this.rs[v];if(u&&m<kt&&(m=kt),this.mode==="uncoil"){let ae=Math.sin(this.uncoilTh),he=-Math.cos(this.uncoilTh),ne=m-r,de=1+1.6*f,xe=ne>=-Ao?this.uncoilL+ne*de:Math.min(m,this.uncoilL-Ao*de);g[0]=xe*ae,g[1]=xe*he,g[2]=0,g[3]=ae,g[4]=he,g[5]=0}else this.evalSpine(m,g);let b=g[3],x=g[4],H=g[5],M=-H*b,A=-H*x,F=1-H*H,z=Math.hypot(M,A,F)||1;M/=z,A/=z,F/=z;let L=x*F-H*A,U=H*M-b*F,G=b*A-x*M,K=this.radius(this.rs[v],y,f)*E,te=this.rs[v]-r,C=Ao,O=te>-.02&&te<C+1e-4,B=O?wt(te/C,-1,1):0,oe=Math.sqrt(1-B*B);for(let ae=0;ae<l;ae++){let he=ae/a.sides*mo,ne=Math.cos(he),de=Math.sin(he),xe=-ne*M+de*L,k=-ne*A+de*U,P=-ne*F+de*G,Y=(v*l+ae)*3;h[Y]=g[0]+xe*K,h[Y+1]=g[1]+k*K,h[Y+2]=g[2]+P*K,O&&(xe=xe*oe+b*B,k=k*oe+x*B,P=P*oe+H*B),c[Y]=xe,c[Y+1]=k,c[Y+2]=P}}this.geo.attributes.position.needsUpdate=!0,this.geo.attributes.normal.needsUpdate=!0,this.buildLeaves(e,t,d,u,E)}buildLeaves(e,t,o,i,a){let n=this.e,l=this.lpos,h=this.lnrm,c=Jr,r=this.len,u=Math.min(1.5,Math.abs(n.om)*r*.12);this.leafMesh.visible=a>.001&&this.mode!=="uncoil";for(let p=0;p<this.nLeaf;p++){let d=this.leaves[p],y=p*12,E=d.s;i&&d.neck&&(E=kt),this.evalSpine(Math.min(E,r+.12),c);let g=c[3],v=c[4],m=c[5],b=-m*g,x=-m*v,H=1-m*m,M=Math.hypot(b,x,H)||1;b/=M,x/=M,H/=M;let A=v*H-m*x,F=m*b-g*H,z=g*x-v*b,L,U,G,K,te,C,O=d.len*a,B=d.w*a,oe=.03,ae=!1;if(this.hemp)if(d.neck){ae=!i&&o>(1+p%6)/7.5;let S=Math.cos(d.a),w=Math.sin(d.a),T=i?-1:1;L=S*A+w*b*.6+g*d.down*T,U=S*F+w*x*.6+v*d.down*T,G=S*z+w*H*.6+m*d.down*T}else{let S=Math.cos(d.a),w=Math.sin(d.a);L=g*d.down+S*A*.6+w*b*.4,U=v*d.down+S*F*.6+w*x*.4,G=m*d.down+S*z*.6+w*H*.4}else if(d.tuft){let S=d.fan+(this.Q.flutter?Math.sin(t*7+d.ph)*.08*(.3+u):0);L=g*Math.cos(S)+A*Math.sin(S)+b*.15,U=v*Math.cos(S)+F*Math.sin(S)+x*.15,G=m*Math.cos(S)+z*Math.sin(S)+H*.15}else{let S=this.Q.flutter?Math.sin(t*(6+5*u)+d.ph)*(.15+.45*u):0,w=Math.cos(S),T=Math.sin(S),_=A*w+b*T,R=F*w+x*T,W=z*w+H*T;L=_*d.side*.8+g*d.down+b*.25,U=R*d.side*.8+v*d.down+x*.25,G=W*d.side*.8+m*d.down+H*.25}let he=Math.hypot(L,U,G)||1;L/=he,U/=he,G/=he,K=U*H-G*x,te=G*b-L*H,C=L*x-U*b;let ne=Math.hypot(K,te,C)||1;K/=ne,te/=ne,C/=ne;let de=this.hemp&&!d.neck?.02:.06,xe=this.mode==="held"&&E>this.ns[this.K]-.05?-.14:0,k=c[0]+L*de,P=c[1]+U*de,Y=c[2]+G*de+(d.tuft?.03:.02)+xe;if(ae||O<.001){for(let S=0;S<4;S++)l[y+S*3]=k,l[y+S*3+1]=P,l[y+S*3+2]=Y;continue}let J=k+L*O*.42,ue=P+U*O*.42,re=Y+G*O*.42;l[y]=k,l[y+1]=P,l[y+2]=Y,l[y+3]=J-K*B*.5,l[y+4]=ue-te*B*.5,l[y+5]=re-C*B*.5+oe,l[y+6]=k+L*O,l[y+7]=P+U*O,l[y+8]=Y+G*O,l[y+9]=J+K*B*.5,l[y+10]=ue+te*B*.5,l[y+11]=re+C*B*.5+oe;for(let S=0;S<4;S++)h[y+S*3]=b,h[y+S*3+1]=x,h[y+S*3+2]=H}let f=this.leafMesh.geometry.attributes;f.position.needsUpdate=!0,f.normal.needsUpdate=!0}dispose(){this.geo.dispose(),this.leafMesh.geometry.dispose(),this.anchor.obj.traverse(e=>{e.isMesh&&!e.userData.isOutline&&e.geometry.dispose()}),this.stub?.traverse(e=>{e.isMesh&&!e.userData.isOutline&&e.geometry.dispose()})}},Jr=new Float64Array(6);var go=Math.PI*2,xi=1e-9,ra=class{constructor(e,t){this.game=e,this.cfg=t,this.isLiana=!0,this.dead=!1,this.id=`${t.x},${t.y}`,this.len=t.len,this.x=this.px=t.x+.5,this.y=this.py=t.y,this.sway=(t.sway??ee.swayDefault)*Pt,this.driven=(t.swing??0)>0,this.A=Math.min(t.swing??0,ee.swingMax)*Pt,this.period=wt(t.period||Math.round(Pr(t.len)/.05)*.05,ee.periodMin,ee.periodMax),this.W=go/this.period,this.phase=t.phase??0,this.fray=(t.fray??0)>0?Math.max(ee.frayMin,t.fray):0,this.pumpMax=Math.min(t.pumpMax||ee.thetaMax,ee.thetaMax),this.seed=(t.x*.37+t.y*.11)%1*go,this.thf=0,this.wf=0,this.loaded=!1,this.frayT=0,this.frayAcc=0,this.snapped=!1,this.sinceSnap=0,this.uncoilT=-1,this.held=!1,this.lastW=0,this.th=this.angleAt(e.t),this.pth=this.th,this.om=this.angVelAt(e.t),this.dormant=!1,this.buildVisual()}get rider(){return this.loaded?this.game.player:null}angleAt(e){return this.driven?this.A*Math.sin(go*(e/this.period+this.phase)):this.sway*Math.sin(go*e/ee.swayPeriod+this.seed)}angVelAt(e){return this.driven?this.A*this.W*Math.cos(go*(e/this.period+this.phase)):this.sway*(go/ee.swayPeriod)*Math.cos(go*e/ee.swayPeriod+this.seed)}angleNow(){return this.th}get aabb(){let e=Math.sin(this.th)*this.len;return{x0:Math.min(this.x,this.x+e)-.1,x1:Math.max(this.x,this.x+e)+.1,y0:this.y-this.len,y1:this.y}}step(e){let t=this.game,o=t.player,i=t.t;this.pth=this.th;let a=t.camera;if(this.dormant=!!a&&Math.abs(this.x-a.focus.x)>a.halfW+this.len+3,this.loaded){let n=o?.liana;if(n&&n.e===this){this.th=n.th,this.om=n.w,this.creak(n.w,n.amp),this.fray&&this.tear(e,o);return}this.loaded=!1}if(this.snapped&&(this.sinceSnap+=e,this.uncoilT>=0?(this.uncoilT+=e,this.uncoilT>=ee.restoreUncoil-xi&&(this.snapped=!1,this.uncoilT=-1)):!this.held&&this.sinceSnap>=ee.restoreAfter-xi&&o&&o.grounded&&!o.dead&&(this.uncoilT=0,this.frayT=0,this.frayAcc=0,this.thf=this.wf=0,t.events.emit(ve.LIANA,{x:this.x,y:this.y,phase:"restore",id:this.id}))),!this.driven&&(this.thf!==0||this.wf!==0)){let n=ee.freeLenK*this.len;this.wf+=(-(ee.g/n)*Math.sin(this.thf)-ee.freeDamp*this.wf)*e,this.thf+=this.wf*e,Math.abs(this.thf)<1e-4&&Math.abs(this.wf)<.001&&(this.thf=this.wf=0)}this.th=this.thf+this.angleAt(i),this.om=this.wf+this.angVelAt(i),this.driven&&!this.dormant&&this.creak(this.om,this.A)}tear(e,t){let o=this.fray*(this.game.diff?.frayMul??1);this.frayT+=e;let i=Math.min(1,this.frayT/o);if(this.frayAcc+=(i<.6?3:3+9*(i-.6)/.4)*e,this.frayAcc>=1){this.frayAcc-=1;let a=this.x+.5*Math.sin(this.th),n=this.y-.5*Math.cos(this.th);this.game.events.emit(ve.LIANA,{x:a,y:n,phase:"fray",id:this.id,fray01:i,nx:a,ny:n})}this.frayT>=o-xi&&this.snap(t)}snap(e){this.snapped=!0,this.sinceSnap=0,this.uncoilT=-1,this.loaded=!1,this.thf=this.wf=0,this.game.events.emit(ve.LIANA,{x:this.x,y:this.y-.5,phase:"snap",id:this.id,ax:this.x,ay:this.y}),e?.onLianaSnap?.(this)}setMode(e){e==="coiled"?(this.loaded&&this.game.player?.onLianaSnap?.(this),this.snapped=!0,this.held=!0,this.sinceSnap=0,this.uncoilT=-1,this.loaded=!1,this.thf=this.wf=0):e==="snapped"?(this.snapped||this.snap(this.loaded?this.game.player:null),this.held=!0):(this.held=!1,this.snapped&&this.uncoilT<0&&(this.uncoilT=0,this.frayT=0,this.frayAcc=0,this.thf=this.wf=0,this.game.events.emit(ve.LIANA,{x:this.x,y:this.y,phase:"restore",id:this.id})))}creak(e,t){this.lastW&&e&&Math.sign(e)!==Math.sign(this.lastW)&&t>20*Pt&&!this.dormant&&this.game.events.emit(ve.LIANA,{x:this.x,y:this.y,phase:"creak",id:this.id,amp:t/Pt}),this.lastW=e}onRelease(e,t){this.loaded=!1,!(this.driven||this.snapped)&&(this.thf=e-this.angleAt(this.game.t),this.wf=.6*t)}reset(){this.loaded=!1,this.snapped=!1,this.sinceSnap=0,this.uncoilT=-1,this.frayT=0,this.frayAcc=0,this.thf=this.wf=0,this.lastW=0,this.th=this.pth=this.angleAt(this.game.t),this.om=this.angVelAt(this.game.t)}buildVisual(){this.vis=new na(this),this.obj=this.vis.obj}sync(e,t){this.vis.sync(e,t??this.game.t)}remove(){this.dead=!0,this.obj.parent?.remove(this.obj)}};var Ph=(s,e)=>s.x0<e.x1&&s.x1>e.x0&&s.y0<e.y1&&s.y1>e.y0,vo=class{constructor(e,t,o){this.game=e,this.x=t,this.y=o,this.px=t,this.py=o,this.dead=!1,this.obj=new Fe,this.w=.8,this.h=.8}get aabb(){return{x0:this.x-this.w/2,x1:this.x+this.w/2,y0:this.y,y1:this.y+this.h}}step(){}sync(e){this.obj.position.set(Ee.lerp(this.px,this.x,e),Ee.lerp(this.py,this.y,e),0)}remove(){this.dead=!0,this.obj.parent?.remove(this.obj)}},Gh={causeway:{scale:.85,ink:.022},sanctum:{scale:.85,ink:.022}};function Dh(s){if(s.coinBatch)return s.coinBatch;let e=new as({shadows:s.R?.tierName!=="low"}),t=Gh[s.level?.def?.biome];t&&(e.scale=t.scale,e.hull.material.uniforms.uThickness.value=t.ink),s.coinBatch=e,s.scene.add(e.group);let o=()=>{let i=s.camera,a=i.cam.position.x,n=(i.halfW||9)+2;e.update(a-n,a+n)};return s.updaters?s.updaters.push(o):e.update(),e}var Ho=class extends vo{constructor(e,t){super(e,t.x,t.y+.2),this.w=.6,this.h=.7,this.popT=-1,this.t=0,this.phase=(t.x*.37+t.y*.61)%6.283,this.transient=!!t.transient,Dh(e).add(this)}pose(e){let t=this.t,o=this.obj.position;return e.x=o.x,e.z=0,e.s=.9,e.y=o.y+.35+Math.sin(t*2.5+this.phase)*.054,e.rot=this.popT>=0?t*25:t*3.2+this.phase,e}step(e){if(this.popT>=0){this.popT+=e,this.y+=e*9*(1-this.popT*2.5),this.popT>.38&&this.remove();return}Ph(this.aabb,this.game.player.aabb)&&this.collect()}collect(){this.game.collectCoin(this.x,this.y+.35),this.remove()}pop(){this.popT=0}sync(e,t){super.sync(e),this.t=t}},cs=class extends vo{constructor(e,t){super(e,t.x,t.y),this.w=1,this.h=2.4,this.active=!1,this.actK=0,this.actT=0,this.totem=Yr(),this.totem.group.position.z=-.75,this.obj.add(this.totem.group)}step(){let e=this.game.player;!this.active&&!e.dead&&e.x>=this.x-.3&&e.y<this.y+12&&(this.active=!0,this.actT=this.game.t,this.x>=this.game.checkpoint.x-.5&&this.game.setCheckpoint(this.x,this.y))}sync(e,t){super.sync(e);let o=this.active?Math.min(1,Math.max(0,(t-this.actT)/.7)):0;o!==this.actK&&(this.actK=o,this.totem.setActive(o*o*(3-2*o))),this.totem.update(t,o)}},Xt=class extends vo{constructor(e,t){super(e,t.x,t.y),this.w=.8,this.h=It.sunY+.9,this.taken=!1,this.totem=Kr({biome:e.level?.def?.biome}),this.banner=this.totem.banner,this.obj.add(this.totem.group)}step(e){if(this.taken){this.banner.position.y=Math.max(1.9,this.banner.position.y-e*5);return}let t=this.game.player;if(t.x+X.width/2>this.x-.2&&t.y>this.y-1){this.taken=!0;let o=Ee.clamp((t.y-this.y)/It.grab,0,1);this.game.reachGoal(this,o)}}sync(e,t){super.sync(e),this.totem.update(t,this.taken),this.banner.rotation.y=Math.sin(t*1.3)*.12}},yi=null;function o0(){if(yi)return yi;let s=D.stoneLight,e=D.stoneDark,t=D.mossJade,o=D.mossLime,i=[];for(let a=0;a<4;a++){let n=a+.5;i.push(ht(new Ae(.97,.52,1.25),a%2?s:D.stoneCream,{p:[n,-.3,0],r:[0,0,(a%2?1:-1)*.012]})),i.push(ht(new Ae(.99,.1,1.3),t,{p:[n,-.03,.01]})),i.push(ht(new be(.16,6,4),o,{p:[n-.25,-.02,.55],s:[1.4,.45,1]})),i.push(ht(new Ae(.62,.07,.05),e,{p:[n,-.33,.64]})),i.push(ht(new be(.2,8,5,0,Math.PI*2,Math.PI/2,Math.PI/2),t,{p:[n+(a%2?.12:-.1),-.55,.05],s:[1.5,.75,1.9]})),i.push(ht(new be(.1,6,4),a%2?o:t,{p:[n+(a%2?-.22:.26),-.63,.42],s:[1,1.5,1]})),i.push(ht(new Ge(.014,.03,a%2?.34:.22,5),8016436,{p:[n+(a%2?.3:-.28),a%2?-.7:-.64,.3],r:[0,0,a%2?.2:-.16]})),i.push(ht(new be(.12,7,4,0,Math.PI*2,Math.PI/2,Math.PI/2),t,{p:[n+(a%2?-.3:.1),-.56,-.35],s:[1.6,.9,1.3]}))}return yi=i,i}var wi=new Map;function Fh(s){if(!wi.has(s)){let e=o0().length/4,t=[];for(let o=0;o<s;o++)for(let i=0;i<e;i++)t.push(o0()[o%4*e+i].clone().translate(Math.floor(o/4)*4,0,0));wi.set(s,Mi(t))}return wi.get(s)}var Ei=class extends vo{constructor(e,t){super(e,t.x+t.w/2,t.y),this.cfg=t,this.w=t.w,this.h=.6,this.isPlatform=!0,this.x0=this.x,this.y0=this.y,this.riding=!1,this.period=t.period??4,this.phase=t.phase??0;let o=new we(Fh(t.w),i0());o.material=ao(o.material),o.position.x=-t.w/2,o.castShadow=!0,o.receiveShadow=!0,_t(o,1971212,.018);let i=new we(Bh(t.w),jh());i.position.x=-t.w/2,i.userData.noOutline=!0,this.obj.add(o,i),this.place(e.t),this.px=this.x,this.py=this.y}place(e){let t=.5-.5*Math.cos((e/this.period+this.phase)*Math.PI*2);this.x=this.x0+(this.cfg.dx??0)*t,this.y=this.y0+(this.cfg.dy??0)*t}get aabb(){return{x0:this.x-this.w/2,x1:this.x+this.w/2,y0:this.y-this.h,y1:this.y}}step(){let e=this.game,t=e.player,o=this.x,i=this.y;this.px=o,this.py=i,this.place(e.t);let a=this.x,n=this.y;if(!t||t.dead||t.liana){this.riding=!1;return}let l=X.width/2,h=this.w/2,c=t.x+l>o-h+.04&&t.x-l<o+h-.04,r=.08+Math.abs(n-i);if(!(c&&t.vy<=.01&&t.py>=i-r&&t.y<=n+r&&t.y>=n-.7)){this.riding=!1;return}let f=-t.vy,p=this.riding;p&&a!==o&&t.moveX(a-o,e.map);let d=t.y;if(t.y=n,!t.bodyFree()){t.y=d,this.riding=!1;return}t.vy=0,this.riding=!0,t.grounded||(t.grounded=!0,p||t.onLand(f))}sync(e){super.sync(e)}},bi=new Map;function Bh(s){if(bi.has(s))return bi.get(s);let e=[];for(let o=0;o<s;o++){let i=o+.5;e.push(ht(new Ae(.34,.06,.02),16777215,{p:[i,-.24,.64]})),e.push(ht(new Ae(.06,.22,.02),16777215,{p:[i,-.3,.64]})),e.push(ht(new ys(.05,8),16777215,{p:[i+.2,-.38,.655]})),e.push(ht(new ys(.05,8),16777215,{p:[i-.2,-.38,.655]}))}let t=Mi(e);return bi.set(s,t),t}var ls=class extends vo{constructor(e,t,o="up"){super(e,t.x,t.y);let i=new Fe,a=e.level?.def?.biome;this.carved=a==="causeway"||a==="sanctum";let n=o==="right"?-Math.PI/2:o==="down"?Math.PI:0,l=()=>{let f=new Bt;return f.moveTo(0,.36),f.lineTo(.3,.02),f.lineTo(.11,.02),f.lineTo(.11,-.34),f.lineTo(-.11,-.34),f.lineTo(-.11,.02),f.lineTo(-.3,.02),f.closePath(),new Yt(f)},h=this.carved?[ht(l(),9406586,{p:[0,.8,.143],r:[0,0,n],s:[1.36,1.3,1]}),ht(l(),1182986,{p:[0,.8,.147],r:[0,0,n],s:[1.2,1.16,1]})]:[],c=new we(Mi([ht(new Ae(1.05,1.3,.28),D.stoneLight,{p:[0,.8,0],r:[0,0,.03]}),ht(new Ae(1.2,.18,.4),D.stoneDark,{p:[0,.09,0]}),ht(new Ae(1.12,.12,.34),this.carved?4612159:D.mossJade,{p:[.02,1.49,0],r:[0,0,.03]}),ht(new be(.2,6,4),this.carved?5663546:D.mossLime,{p:[-.35,1.5,.08],s:[1.3,.5,1]}),...h]),i0());c.material=ao(c.material,"tablet"),c.castShadow=!0,c.receiveShadow=!0,_t(c,1971212,.018);let r=new Bt;r.moveTo(0,.36),r.lineTo(.3,.02),r.lineTo(.11,.02),r.lineTo(.11,-.34),r.lineTo(-.11,-.34),r.lineTo(-.11,.02),r.lineTo(-.3,.02),r.closePath(),this.arrowMat=new pt({color:D.glyphGlow});let u=new we(new Yt(r),this.arrowMat);u.position.set(0,.8,this.carved?.152:.15),o==="right"?u.rotation.z=-Math.PI/2:o==="down"&&(u.rotation.z=Math.PI),u.userData.noOutline=!0,this.arrow=u,i.add(c,u),i.position.z=-1,i.rotation.y=.12,this.obj.add(i)}sync(e,t){super.sync(e);let o=.5+.5*Math.sin(t*4);this.arrow.scale.setScalar(this.carved?.9+o*.05:.92+o*.14),this.arrowMat.color.setHex(D.glyphGlow).multiplyScalar(this.carved?.42+o*.2:.75+o*.5)}};function a0(s,e){switch(e.ch){case"A":return new ls(s,e,"up");case">":return new ls(s,e,"right");case"V":return new ls(s,e,"down");case"H":{let t=(s.level?.def?.movers||[]).find(o=>o.x===e.tx&&o.y===e.ty+1);return t?new Ei(s,t):null}case"L":{let t=s.level?.def?.lianas?.find(o=>o.x===e.tx&&o.y===e.ty);return t?new ra(s,t):null}default:return null}}var s0=new $e,Wh=new tt,Nh=new gt,Oh=new j,Uh=new j,la=new V;function ht(s,e,{p:t=[0,0,0],r:o=[0,0,0],s:i=[1,1,1]}={}){let a=s.index?s.toNonIndexed():s;if(a!==s&&s.dispose(),a.deleteAttribute("uv"),s0.compose(Oh.set(t[0],t[1],t[2]),Wh.setFromEuler(Nh.set(o[0],o[1],o[2])),Uh.set(i[0],i[1],i[2])),a.applyMatrix4(s0),i[0]*i[1]*i[2]<0){let h=a.attributes.position,c=a.attributes.normal;for(let r=0;r<h.count;r+=3)for(let u of[h,c])for(let f=0;f<3;f++){let p=u.getComponent(r+1,f);u.setComponent(r+1,f,u.getComponent(r+2,f)),u.setComponent(r+2,f,p)}}let n=a.attributes.position.count,l=new Float32Array(n*3);la.set(e);for(let h=0;h<n;h++)l[h*3]=la.r,l[h*3+1]=la.g,l[h*3+2]=la.b;return a.setAttribute("color",new Me(l,3)),a}function Mi(s){let e=Le(s,!1);for(let t of s)t.dispose();return e.computeBoundingSphere(),e}var Ih=null,Vh=null;function jh(){return Vh??=new pt({color:D.glyphGlow})}function i0(s=!1){return s?Be({vertexColors:!0,rim:.7,spec:.25}):Ih??=Be({vertexColors:!0,rim:.6,spec:.2})}var n0=1/120,Yh=Object.freeze({axisX:()=>0,held:()=>!1,pressed:()=>!1}),Kh=Object.freeze({preset:"explorer",gameSpeed:1,timer:!1,timeLimit:null,maxHearts:3,heartsMode:!0,heartRegenDelay:10,oneHit:!1,invincible:!1,hurtInvulnMul:1.25,pitRescue:!0,pitRescueY:-2,pitRescueHeartCost:0,rescueDuration:1,rescueInvuln:1.5,lives:5,infiniteLives:!0,enemySpeedMul:.8,enemySightMul:.8,enemyTelegraphMul:1.35,enemyHpBonus:0,coyoteMul:1.5,bufferMul:1.4,lianaGrabMul:1.25,frayMul:1.35,crumbleMul:1.35,checkpoints:"all",extraHazards:!1,scoreMul:1,helpOffers:!1,respawnPower:!1,mercyPowerAfterDeaths:null,guideTrail:!1});function $h(s,e,t,o=.31){let i=Math.floor(t-.01),a=Math.floor(t+.01),n=h=>s.isSolid(h,i)&&!s.isCrumble?.(h,i)||s.isOneWay(h,i);if(!n(Math.floor(e-o))||!n(Math.floor(e+o)))return!1;let l=Math.floor(e);for(let h=0;h<2;h++){if(s.isSolid(l,a+h))return!1;for(let c=-1;c<=1;c++)if(s.isHazard(l+c,a+h)||s.isHazard(l+c,i))return!1}return!0}var ca=class{constructor({renderer:e,R:t,input:o,fx:i,makeHero:a}){this.renderer=e,this.R=t,this.input=o,this.fx=i,this.makeHero=a,this.diff=Kh,this.events=new ks,this.scene=new Vi,this.camera=new Zs(16/9),this.entities=[],this.t=0,this.state="play",this.cutscene=!1,this.stats={coins:0,coinsLevel:0,hearts:3,maxHearts:3,rescues:0,elapsed:0,falls:0}}async load(e){this.level=cn(e),this.map=this.level.map,this.stats.hearts=this.stats.maxHearts=this.diff.maxHearts;let t=new Set((e.props??[]).map(a=>a.name).filter(a=>Bs.includes(a)&&a!=="temple_stepped"));e.map.some(a=>a.includes("="))&&t.add("rope_bridge_segment"),await Ia([...t]),this.assets={has:a=>io(a),clone:a=>Jo(a)};let o=await zr(this,this.level,{tier:this.R.tierName});this.updaters=o.updaters;let i=this.level.start;this.checkpoint={x:i.x,y:i.y},this.safeGround={x:i.x,y:i.y},this.safeT=0,this.player=new es(this,i.x,i.y),this.hero=await this.makeHero(),this.heroShadow=Ir(1),this.scene.add(this.heroShadow);for(let a of this.level.spawns){let n=null;switch(a.ch){case"o":n=new Ho(this,a);break;case"K":n=new cs(this,a);break;case"G":n=new Xt(this,a);break;default:n=a0(this,a)}n&&this.addEntity(n)}for(let a of this.entities)a.spawnAt={x:a.x,y:a.y},a instanceof Xt&&(a.bannerY0=a.banner.position.y);this.allEntities=[...this.entities],this.lianas=this.entities.filter(a=>a.isLiana),this.coinCount=this.entities.filter(a=>a instanceof Ho).length,this.camera.snap(this.player,this.level),this.wireEvents(),this.fx?.attach?.(this),this.R.setupPost?.(this.scene,this.camera.cam),this.events.emit(ve.LEVEL_START,{id:e.id,name:e.name})}addEntity(e){this.entities.push(e),this.scene.add(e.obj)}wireEvents(){let e=this.events;e.on(ve.DIE,t=>this.onDeath(t)),e.on(ve.SHAKE,t=>this.camera.shake(t.amount??.2)),e.on(ve.RESPAWN,()=>{for(let t of this.lianas??[])t.reset()})}collectCoin(e,t,o=!1){this.stats.coins++,this.stats.coinsLevel++,this.events.emit(ve.COIN,{x:e,y:t,total:this.stats.coins,fromBlock:o})}loseHeart(){this.stats.hearts--,this.events.emit(ve.HEARTS,{hearts:this.stats.hearts,max:this.stats.maxHearts,delta:-1})}addScore(){}stomp(){}onHeadBump(e,t){this.events.emit(ve.BLOCK_HIT,{x:e+.5,y:t,content:"solid"})}setCheckpoint(e,t){this.checkpoint={x:e,y:t},this.safeGround={x:e,y:t},this.events.emit(ve.CHECKPOINT,{x:e,y:t})}restorePower(){return!1}reachGoal(e,t){this.player.liana&&this.player.leaveLiana("goal"),this.state="clear";let o=this.player;this.events.emit(ve.GOAL,{x:e.x,y:o.y,height01:t,goalY:e.y}),this.clearT=0,this.goal=e,this.slideV=Math.min(0,o.vy)}onDeath(e){this.state="dead",this.deadT=0,this.player.vy=14,this.deathCause=e?.cause,this.respawnDelay=this.deathCause==="pit"||this.deathCause==="water"?.9:1.4}respawn(){let e=this.player;e.resetMotion?.(),e.x=e.px=this.checkpoint.x,e.y=e.py=this.checkpoint.y+.01,e.vx=e.vy=0,e.dead=!1,e.power=0,e.invulnT=1,this.stats.hearts=this.diff.maxHearts,this.safeGround={...this.checkpoint},this.camera.snap(e,this.level),this.state="play",this.events.emit(ve.RESPAWN,{x:e.x,y:e.y})}resetLevel(){let e=this.level.start;for(let t of this.allEntities)t.x=t.px=t.spawnAt.x,t.y=t.py=t.spawnAt.y,t instanceof Ho?(t.dead=!1,t.popT=-1,t.obj.parent||this.scene.add(t.obj)):t instanceof cs?t.active=!1:t instanceof Xt?(t.taken=!1,t.banner.position.y=t.bannerY0):t.isLiana&&t.reset();this.entities=[...this.allEntities],Object.assign(this.stats,{coins:0,coinsLevel:0,hearts:this.diff.maxHearts,rescues:0,elapsed:0,falls:0}),this.state="play",this.goal=null,this.clearT=0,this.clearStillT=null,this.victoryT=null,this.clearedEmitted=!1,this.rescueTo=null,this.checkpoint={x:e.x,y:e.y},this.safeGround={x:e.x,y:e.y},this.safeT=0,this.player=new es(this,e.x,e.y),this.hero.resetSecondary?.(),this.fx&&(this.fx.n=0),this.camera.snap(this.player,this.level)}finishAtEdge(){let e=this.allEntities.find(a=>a instanceof Xt),t=this.player;t.liana&&t.leaveLiana("goal"),t.resetMotion?.(),e&&(e.taken=!0,this.goal=e);let o=this.level.def.clearStopX??e?.x??t.x,i=e?.y??t.y;t.x=t.px=o,t.y=t.py=i,t.vx=t.vy=0,t.grounded=!0,t.facing=1,t.dead=!1,this.state="clear",this.clearT=2,this.clearStillT=2,this.victoryT=2,this.clearedEmitted=!0,this.camera.snap(t,this.level);for(let a of this.lianas)a.step(1/120)}isTempStone(){return!1}isDeadEnd(){return!1}trackSafeGround(e){let t=this.player;this.safeT=t.grounded?this.safeT+e:0,!(this.safeT<.15||!$h(this.map,t.x,t.y))&&(this.safeGround.x=t.x,this.safeGround.y=t.y)}startRescue(e,t=null){if(!this.diff.pitRescue&&!t?.to||this.state!=="play")return!1;this.state="rescue",this.rescueT=0,this.rescueFrom={x:e.x,y:e.y},t?.to&&(this.rescueTo=t.to),e.resetMotion?.(),e.dead=!1;let o=this.rescueTo??this.safeGround;return this.stats.falls++,this.events.emit(ve.RESCUE,{phase:"start",x:o.x,y:o.y,fromX:e.x,fromY:e.y}),!0}stepRescue(e){let t=this.player,o=this.diff,i=this.rescueFrom,a=this.rescueTo??this.safeGround;this.rescueT+=e;let n=Math.min(1,this.rescueT/o.rescueDuration),l=n*n*(3-2*n);t.px=t.x,t.py=t.y,t.x=i.x+(a.x-i.x)*l,t.y=i.y+(a.y+.4-i.y)*l+Math.sin(l*Math.PI)*2.5,t.vx=(t.x-t.px)/e,t.vy=(t.y-t.py)/e,Math.abs(a.x-i.x)>.05&&(t.facing=Math.sign(a.x-i.x)),t.grounded=!1,!(n<1)&&(t.x=t.px=a.x,t.y=t.py=a.y,t.vx=t.vy=0,t.grounded=!0,t.invulnT=o.rescueInvuln,this.rescueTo=null,this.stats.rescues++,this.state="play",this.events.emit(ve.RESCUE,{phase:"end",x:a.x,y:a.y}))}step(e){for(let t of this.entities)t.px=t.x,t.py=t.y;if(this.t+=e,this.state==="play"){if(this.player.step(e,this.cutscene?Yh:this.input),this.state==="rescue"){this.camera.update(e,this.player,this.level),this.fx?.step?.(e);return}for(let t of this.entities)t.dead||t.step(e);this.entities.some(t=>t.dead)&&(this.entities=this.entities.filter(t=>!t.dead)),this.stats.elapsed+=e,this.trackSafeGround(e)}else if(this.state==="rescue")this.stepRescue(e);else if(this.state==="dead"){this.deadT+=e;let t=this.player;this.deadT>.35&&(t.vy-=40*e,t.y+=t.vy*e),this.deadT>(this.respawnDelay??1.4)&&this.respawn()}else if(this.state==="clear"){this.clearT+=e;let t=this.player,o=this.goal;if(t.px=t.x,t.py=t.y,this.clearT<1.2){let i=o.x-.45-t.x;t.x+=Math.abs(i)<.005?i:i*(1-Math.exp(-e/.04));let a=o.y+It.grab+.3,n=t.y>a?16:7;this.slideV=Math.max(-n,(this.slideV??0)-e*(t.y>a?60:40)),t.y=Math.max(o.y,t.y+this.slideV*e),t.vx=0,t.vy=0,t.grounded=t.y<=o.y+.01}else{let i=this.level.def.clearStopX??1/0;t.vx=t.x<i-.02?Math.min(4.2,(i-t.x)*5+.6):0,t.x=Math.min(i,t.x+t.vx*e),t.y=Math.max(o.y,t.y-e*9),t.grounded=t.y<=o.y+.01,t.facing=1,t.vx===0&&this.clearStillT==null&&(this.clearStillT=this.clearT)}for(let i of this.entities)!i.dead&&i instanceof Xt&&i.step(e);for(let i of this.lianas)i.step(e);this.clearStillT!=null&&this.clearT-this.clearStillT>.15&&!this.clearedEmitted&&(this.clearedEmitted=!0,this.victoryT=this.clearT,this.events.emit(ve.LEVEL_CLEAR,{id:this.level.def.id,coins:this.stats.coinsLevel,coinsTotal:this.coinCount,elapsed:+this.stats.elapsed.toFixed(2),falls:this.stats.falls}))}this.camera.update(e,this.player,this.level),this.fx?.step?.(e)}pose(e,t){let o=this.player,i=this.t-(1-e)*n0;this.renderT=i,this.camera.interpolate(e);let a=Ee.lerp(o.px,o.x,e),n=Ee.lerp(o.py,o.y,e);if(!this.hero.claimed){this.heroShadow.visible=!1,this.poseWorld(e,t,i);return}let l=o.pvisTh+(o.visTh-o.pvisTh)*e;if(l!==0){let p=n+X.height/2,d=a-ee.bodyMid*Math.sin(l),y=p+ee.bodyMid*Math.cos(l)-ee.handY,E=this.t-o.lianaCatchT;if(E<.4){let v=Math.exp(-E/.06);d+=o.lianaSnapX*v,y+=o.lianaSnapY*v}let g=Zr(o,i);g&&(d+=g*Math.sin(l),y-=g*Math.cos(l)),this.hero.root.position.set(d,y,0)}else this.hero.root.position.set(a,n,0);let h=o.doomT>=0?this.state==="dead"?1:Math.min(1,(o.doomT+e*n0)/Js.fade):0;h>0?(this.hero.root.position.y-=.8*h,this.hero.root.scale.setScalar(1-.7*h*h)):this.hero.root.scale.x!==1&&this.hero.root.scale.setScalar(1),this.hero.setFacing(o.facing);let c=o.invulnT>0&&Math.sin(i*40)>0;this.hero.root.visible=!this.hideHero&&!c&&h<1;let r=o.animState(this.state==="dead",this.victoryT!=null?"victory":void 0);r.swingTh=l,this.hero.update(t,r);let u=Math.floor(o.y+.01);for(;u>-3&&!this.map.isSolid(Math.floor(o.x),u-1)&&!this.map.isOneWay(Math.floor(o.x),u-1);)u--;this.heroShadow.visible=!this.hideHero&&u>-3&&this.state!=="dead"&&!(o.doomT>=0),this.heroShadow.position.set(a,u+.03,.1);let f=Math.max(0,o.y-u);this.heroShadow.scale.setScalar(Math.max(.35,1-f*.08)),this.heroShadow.material.opacity=Math.max(.25,1-f*.1),this.poseWorld(e,t,i)}poseWorld(e,t,o){for(let i of this.entities)i.sync(e,o);for(let i of this.updaters)i(o,t);fn(this.camera.cam,this.sunDir,o),this.hero.updateUniforms?.(this.camera.cam,this.sunDir,o),this.fx?.render?.(e,t,this.camera.cam)}render(e,t){this.pose(e,t),this.R.render(this.scene,this.camera.cam)}resize(e,t){this.camera.setAspect(e/t)}dispose(){try{this.env?.dispose?.()}catch(t){console.warn("[env] dispose",t)}this.events.clear(),this.fx?.clear?.();let e=this.hero?.claimed;this.hero?.release?.(),e&&this.hero.root.parent===this.scene&&this.scene.remove(this.hero.root),this.R?.disposeScene?.(this.scene),this.scene.clear()}};var r0=()=>"",qh=s=>String(s),zo=900,ha=1.55,Oe={PUFF:0,STAR:1,LEAF:2,RING:3,STREAK:4,FLAME:5,CONFETTI:6,DROP:7,FLASH:8},ft=Math.PI*2,l0=[15004394,13625052,16054512],I=Math.random,ua=new V,c0=new Map;function Xh(s){let e=c0.get(s);return e||(ua.set(s),e=new Float32Array([ua.r,ua.g,ua.b]),c0.set(s,e)),e}var fa=class{constructor(){let e=new tn;e.setAttribute("position",new _e([-.5,-.5,0,.5,-.5,0,.5,.5,0,-.5,.5,0],3)),e.setIndex([0,1,2,0,2,3]),this.aPos=new Float32Array(zo*3),this.aCol=new Float32Array(zo*3),this.aMisc=new Float32Array(zo*4),this.aExt=new Float32Array(zo*4);let t=(a,n)=>new vs(a,n).setUsage(Ft);e.setAttribute("iPos",t(this.aPos,3)),e.setAttribute("iCol",t(this.aCol,3)),e.setAttribute("iMisc",t(this.aMisc,4)),e.setAttribute("iExt",t(this.aExt,4)),e.instanceCount=0;let o=new He({vertexShader:`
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
        }`,transparent:!0,depthWrite:!1,blending:_i,blendEquation:Ai,blendSrc:Hi,blendDst:zi});this.mesh=new we(e,o),this.mesh.frustumCulled=!1,this.mesh.renderOrder=10,this.geo=e;let i=()=>new Float32Array(zo);this.n=0,this.x=i(),this.y=i(),this.z=i(),this.vx=i(),this.vy=i(),this.vz=i(),this.grav=i(),this.drag=i(),this.s0=i(),this.s1=i(),this.rot=i(),this.vr=i(),this.life=i(),this.age=i(),this.cr=i(),this.cg=i(),this.cb=i(),this.shape=i(),this.aspect=i(),this.add=i(),this.flut=i(),this.seed=i(),this.align=i(),this.fields=[this.x,this.y,this.z,this.vx,this.vy,this.vz,this.grav,this.drag,this.s0,this.s1,this.rot,this.vr,this.life,this.age,this.cr,this.cg,this.cb,this.shape,this.aspect,this.add,this.flut,this.seed,this.align],this.density=1,this.onStep=[],this.onFrame=[],this.popups=[],this.layer=null,this.flyPool=[],this.flies=[],this._v=new j}attach(e){this.game=e,e.scene.add(this.mesh),e.R?.tierName==="low"&&(this.density=.6);let t=e.events;t.on("score",o=>{o.popup!==!1&&this.popup(o.x,o.y,o.amount)}),t.on("gem",o=>this.popup(o.x,o.y+.6,r0("pop.idol"),"idol")),t.on("powerup",o=>this.popup(o.x,o.y+1.2,r0("pop.charm"),"power"))}emit(e,t,o,i,a,n,l,h,c,r){if(this.n>=zo)return-1;let u=this.n++,f=Xh(r);return this.x[u]=t,this.y[u]=o,this.z[u]=i,this.vx[u]=a,this.vy[u]=n,this.vz[u]=0,this.grav[u]=0,this.drag[u]=2,this.s0[u]=h,this.s1[u]=c,this.rot[u]=0,this.vr[u]=0,this.life[u]=l,this.age[u]=0,this.cr[u]=f[0],this.cg[u]=f[1],this.cb[u]=f[2],this.shape[u]=e,this.aspect[u]=1,this.add[u]=0,this.flut[u]=0,this.seed[u]=I()*ft,this.align[u]=0,u}kill(e){let t=--this.n;if(e===t)return;let o=this.fields;for(let i=0;i<o.length;i++)o[i][e]=o[i][t]}count(e){return Math.max(1,Math.round(e*this.density))}dust(e,t,o=6,i=D.dust??15918792,a=1){for(let n=this.count(o);n-- >0;){let l=(I()-.5)*Math.PI,h=this.emit(Oe.PUFF,e+(I()-.5)*.4,t+.1,.2+I()*.4,Math.sin(l)*(2+I()*2.5),.8+I()*1.6,.35+I()*.3,(.35+I()*.25)*a,.05,i);h>=0&&(this.drag[h]=5,this.grav[h]=-1.5)}}landDust(e,t,o){let i=this.count(4+o*10);for(let a=0;a<i;a++){let n=a%2?1:-1,l=(3+o*7)*(.5+I()*.7),h=this.emit(Oe.PUFF,e+n*(.2+I()*.2),t+.08,.15+I()*.5,n*l,.4+I()*(1+o*2),.35+I()*.3+o*.2,(.28+I()*.2)*(.8+o*.8),.06,15852482);h>=0&&(this.drag[h]=6,this.grav[h]=-1.2,this.rot[h]=I()*ft)}if(o>.55){this.ground(e,t+.05,.4,2.4+o*1.5,16773584,.35);for(let a=this.count(4+o*4);a-- >0;){let n=this.emit(Oe.DROP,e+(I()-.5)*.6,t+.1,.4,(I()-.5)*6,3+I()*4,.5+I()*.3,.12,.08,D.stoneMid??10127984);n>=0&&(this.grav[n]=24,this.drag[n]=1)}}}jumpDust(e,t,o){let i=this.count(o==="spring"?3:5);for(let a=0;a<i;a++){let n=a%2?1:-1,l=this.emit(Oe.PUFF,e+n*.15,t+.05,.3+I()*.3,n*(1.5+I()*2),-.2+I()*.6,.3+I()*.2,.3+I()*.15,.05,15852482);l>=0&&(this.drag[l]=6)}o==="spring"&&this.ground(e,t+.2,.5,2.6,D.flowerRed??14700586,.3,.6)}wallKick(e,t,o){let i=e+o*.35;for(let a=this.count(5);a-- >0;){let n=this.emit(Oe.PUFF,i,t+.4+I()*.8,ha,-o*(1.5+I()*2.5),(I()-.3)*2,.35+I()*.2,.3+I()*.15,.05,15391672);n>=0&&(this.drag[n]=5)}this.streaks(i,t+.8,4,16773312,-o,.6,7)}runPuff(e,t,o,i=1){let a=this.emit(Oe.PUFF,e-o*.25,t+.08,.2+I()*.4,-o*(.6+I()*1.2)*i,.5+I()*.9,.35+I()*.25,(.18+I()*.16)*(.7+i*.5),.36*i,15720639);a>=0&&(this.drag[a]=4,this.grav[a]=-.8,this.rot[a]=I()*ft)}skidSmoke(e,t,o){let i=this.emit(Oe.PUFF,e+o*.3,t+.06,.2+I()*.5,o*(1+I()*2),.6+I()*1.2,.45+I()*.25,.22+I()*.12,.5,15064267);i>=0&&(this.drag[i]=3.5,this.grav[i]=-1.5,this.rot[i]=I()*ft),I()<.35&&this.streaks(e+o*.2,t+.05,1,16773832,-o,.25,6)}wallSlide(e,t,o,i){let a=e+o*.33,n=t+.25,l=this.emit(Oe.PUFF,a,n+I()*.15,ha,-o*(.6+I()*1),.5+I()*.9,.45+I()*.25,.26+I()*.14,.55,I()<.5?13217408:14864292);if(l>=0&&(this.drag[l]=4,this.grav[l]=-.6,this.rot[l]=I()*ft),I()<.45){let h=this.emit(Oe.PUFF,a,t+1+I()*.2,ha,-o*(.4+I()*.6),.3+I()*.5,.35+I()*.2,.18+I()*.1,.36,14074263);h>=0&&(this.drag[h]=4,this.grav[h]=-.4,this.rot[h]=I()*ft)}if(I()<.5){let h=this.emit(Oe.STREAK,a,n+.1,ha,-o*(1+I()*2),1.5+I()*2.5,.18+I()*.12,.2,.08,I()<.5?16769674:16757575);h>=0&&(this.grav[h]=14,this.drag[h]=2,this.align[h]=1,this.aspect[h]=.22,this.add[h]=.9)}}sparkle(e,t,o=8,i=D.goldLight,a=1){for(let n=0,l=this.count(o);n<l;n++){let h=n/l*ft+I()*.4,c=(3+I()*3)*a,r=this.emit(Oe.STAR,e,t,.5,Math.cos(h)*c,Math.sin(h)*c,.45+I()*.25,.45,0,i);r>=0&&(this.drag[r]=4,this.rot[r]=I(),this.vr[r]=6,this.add[r]=.6)}}streaks(e,t,o,i,a=0,n=.5,l=9){for(let h=0,c=this.count(o);h<c;h++){let r=I()*ft;a&&(r=(a>0?0:Math.PI)+(I()-.5)*1.6);let u=l*(.6+I()*.6),f=this.emit(Oe.STREAK,e,t,.55,Math.cos(r)*u,Math.sin(r)*u,.18+I()*.14,n,n*.3,i);f>=0&&(this.drag[f]=6,this.align[f]=1,this.aspect[f]=.16,this.add[f]=.85,this.grav[f]=6)}}ring(e,t,o,i,a,n=.35,l=.7){let h=this.emit(Oe.RING,e,t,.6,0,0,n,o,i,a);return h>=0&&(this.add[h]=l),h}ground(e,t,o,i,a,n=.35,l=.3){let h=this.ring(e,t,o,i,a,n,l);h>=0&&(this.aspect[h]=.28)}flash(e,t,o,i,a=.16){let n=this.emit(Oe.FLASH,e,t,.7,0,0,a,o,o*1.3,i);n>=0&&(this.add[n]=1)}stompBurst(e,t,o=1,i){let a=Math.min(6,o);this.flash(e,t,1.4+a*.2,16774336,.12),this.ring(e,t,.4,2.4+a*.35,16773296,.3,.8),this.sparkle(e,t,5+a,16769146,.9),this.streaks(e,t,6+a,16777215,0,.55,10);for(let n=this.count(6);n-- >0;){let l=I()*ft,h=3+I()*4,c=this.emit(Oe.LEAF,e,t,.4,Math.cos(l)*h,Math.sin(l)*h+2,.55+I()*.3,.3,.1,i?i[n%i.length]:n%2?D.grassTip:D.leafTeal);c>=0&&(this.drag[c]=3,this.grav[c]=12,this.rot[c]=I()*6,this.vr[c]=10)}}burst(e,t,o=10,i){for(let a=this.count(o);a-- >0;){let n=I()*ft,l=3+I()*4,h=this.emit(Oe.LEAF,e,t,.4,Math.cos(n)*l,Math.sin(n)*l+2,.5+I()*.3,.3,.05,i?i[a%i.length]:a%2?D.grassTip:D.leafTeal);h>=0&&(this.drag[h]=3,this.grav[h]=12,this.rot[h]=I()*6,this.vr[h]=10)}this.flash(e,t,1.6,16777215,.16)}chips(e,t,o,i=D.stoneMid??10127984,a=5){for(let n=this.count(o);n-- >0;){let l=this.emit(Oe.CONFETTI,e+(I()-.5)*.6,t,.45,(I()-.5)*5,a*(.5+I()*.7),.5+I()*.3,.14+I()*.08,.1,i);l>=0&&(this.grav[l]=26,this.drag[l]=1,this.rot[l]=I()*ft,this.vr[l]=(I()-.5)*20)}}implode(e,t,o=6,i=13482138,a=.9,n=.35){for(let l=this.count(o);l-- >0;){let h=l/o*ft+I()*.5,c=Math.cos(h)*a,r=Math.sin(h)*a*.6,u=this.emit(Oe.PUFF,e+c,t+r,.5,-c/n,-r/n,n,.3,.12,i);u>=0&&(this.drag[u]=0,this.add[u]=.15)}}leaves(e,t,o,i=.8){let a=[D.grassTip??10275898,D.leafTeal??3116906,D.grassMid??5941306,D.flowerOrange??15764004];for(let n=this.count(o);n-- >0;){let l=this.emit(Oe.LEAF,e+(I()-.5)*i,t+I()*.3,.3+I()*.5,(I()-.5)*2.2,1.5+I()*2.5,1.2+I()*.9,.26+I()*.12,.2,a[n%(I()<.15?4:3)]);l>=0&&(this.grav[l]=5,this.drag[l]=2.5,this.flut[l]=1.6+I()*1.4,this.rot[l]=I()*ft,this.vr[l]=(I()-.5)*6)}}flame(e,t,o=.5,i=16747036){let a=this.emit(Oe.FLAME,e+(I()-.5)*o*.35,t,.25,(I()-.5)*.4,1.2+I()*1.2,.35+I()*.25,o*(.85+I()*.4),o*.3,I()<.3?16734740:i);a>=0&&(this.drag[a]=1.5,this.grav[a]=-1.5,this.add[a]=.45,this.flut[a]=.5,this.aspect[a]=1.4)}ember(e,t,o=16760896){let i=this.emit(Oe.FLASH,e,t,.5,(I()-.5)*.8,1+I()*1.6,.5+I()*.4,.2+I()*.12,.02,o);i>=0&&(this.drag[i]=1.5,this.add[i]=1,this.flut[i]=.8)}confetti(e,t,o,i=1){let a=[D.heroScarf??14168620,D.gold??15905076,D.jade??3129231,D.flowerOrange??15764004,D.flowerMagenta??13648010,16774360];for(let n=this.count(o);n-- >0;){let l=Math.PI/2+(I()-.5)*1.8*i,h=7+I()*8,c=this.emit(Oe.CONFETTI,e,t,.3+I()*.8,Math.cos(l)*h,Math.sin(l)*h,2+I()*1.4,.2+I()*.08,.16,a[n%a.length]);c>=0&&(this.grav[c]=9,this.drag[c]=2.2,this.flut[c]=1.2+I(),this.rot[c]=I()*ft,this.vr[c]=(I()-.5)*14,this.aspect[c]=.6)}}splash(e,t,o=1,i=0){let a=[D.waterShallow??8380624,15400955,D.waterMid??3125416];for(let n=this.count(18*o+i*16);n-- >0;){let l=n<i*16,h=Math.PI/2+(I()-.5)*(l?.5:1.5),c=l?11+I()*7:(5+I()*7)*o,r=this.emit(Oe.DROP,e+(I()-.5)*.5,t,.4+I()*.4,Math.cos(h)*c,Math.sin(h)*c,.6+I()*.4,.14+I()*.12,.08,a[n%3]);r>=0&&(this.grav[r]=26,this.drag[r]=.8,this.add[r]=.25)}this.ground(e,t+.05,.5,3.4*o,14680056,.55,.4),this.ground(e,t+.05,.3,2*o,14680056,.75,.4);for(let n=this.count(5+i*6);n-- >0;){let l=n<i*6?6+I()*8:1+I()*2,h=this.emit(Oe.PUFF,e+(I()-.5)*.8,t+.2,.5,(I()-.5)*2,l,.6+I()*.3,.4,.9,15400955);h>=0&&(this.drag[h]=2.2,this.grav[h]=3,this.add[h]=.2)}}mistSwallow(e,t,o=0,i=-8){for(let a=this.count(10);a-- >0;){let n=a/10*ft+I()*.4,l=.4+I()*.4,h=this.emit(Oe.PUFF,e+Math.cos(n)*l,t+.5+Math.sin(n)*l*.8,.6+I()*.5,o*.9+Math.cos(n)*1.2,i*.9+Math.sin(n)*1.2,.5+I()*.2,.4+I()*.2,1.3+I()*.5,l0[a%3]);h>=0&&(this.drag[h]=1.2,this.rot[h]=I()*ft,this.add[h]=.1)}}mistPuff(e,t,o,i,a){let n=this.emit(Oe.PUFF,e+(I()-.5)*.9,t+.2+I()*1.4,.7+I()*.4,o*.95,i*.95+(I()-.3)*1.5,.35+I()*.15,.5+a*.4,1.1+a*.9,l0[Math.floor(I()*3)]);n>=0&&(this.drag[n]=.6,this.grav[n]=0,this.rot[n]=I()*ft,this.add[n]=.08)}popup(e,t,o,i=""){if(!this.layer)return;let a=document.createElement("div");a.className="popup "+i,a.textContent=typeof o=="number"?qh(o):o,this.layer.appendChild(a);let n=0;for(let l of this.popups)l.t<.45&&Math.abs(l.x-e)<1.3&&Math.abs(l.y+l.stack-(t+n))<.5&&(n=l.y+l.stack-t+.55);this.popups.push({el:a,x:e,y:t,t:0,stack:n,lift:0,w:0,h:0})}coinFly(e,t){if(!this.layer||this.flies.length>10)return;let o=this.flyPool.pop();o||(o=document.createElement("div"),o.style.cssText="position:absolute;left:0;top:0;width:22px;height:22px;margin:-11px 0 0 -11px;border-radius:50%;pointer-events:none;will-change:transform,opacity;background:radial-gradient(circle at 35% 30%,#fff6b0 0,#ffc21a 55%,#c77800 100%);border:2px solid #6a3a00;box-shadow:0 0 10px rgba(255,210,90,.8)"),this.layer.appendChild(o);let a=(document.querySelector("#coins .ico")||document.getElementById("coins"))?.getBoundingClientRect?.();this.flies.push({el:o,x:e,y:t,t:0,tx:a?a.left+a.width/2:60,ty:a?a.top+a.height/2:30,sx:0,sy:0,init:!1})}step(e){for(let o=0;o<this.onStep.length;o++)this.onStep[o](e);let t=0;for(;t<this.n;){let o=this.age[t]+=e;if(o>=this.life[t]){this.kill(t);continue}let i=Math.exp(-this.drag[t]*e);this.vx[t]*=i,this.vy[t]=this.vy[t]*i-this.grav[t]*e;let a=0;this.flut[t]&&(a=Math.sin(o*5.5+this.seed[t])*this.flut[t]),this.x[t]+=(this.vx[t]+a)*e,this.y[t]+=this.vy[t]*e,this.z[t]+=this.vz[t]*e,this.rot[t]+=this.vr[t]*e,t++}}render(e,t,o){for(let r=0;r<this.onFrame.length;r++)this.onFrame[r](t,o);let i=this.n,a=this.aPos,n=this.aCol,l=this.aMisc,h=this.aExt;for(let r=0;r<i;r++){let u=this.age[r]/this.life[r],f=this.shape[r],p=r*3,d=r*4;a[p]=this.x[r],a[p+1]=this.y[r],a[p+2]=this.z[r],n[p]=this.cr[r],n[p+1]=this.cg[r],n[p+2]=this.cb[r];let y,E,g=this.rot[r],v=this.aspect[r];if(f===Oe.RING){let m=1-(1-u)*(1-u)*(1-u);y=this.s0[r]+(this.s1[r]-this.s0[r])*m,E=Math.pow(1-u,1.5)}else if(f===Oe.STAR)y=(this.s0[r]+(this.s1[r]-this.s0[r])*u)*(Math.sin(Math.min(1,u*1.4)*Math.PI)+.2),E=1-u*u*u;else if(f===Oe.FLASH)y=this.s0[r]+(this.s1[r]-this.s0[r])*u,E=1-u;else if(f===Oe.PUFF){let m=Math.min(1,u*5);y=(this.s0[r]+(this.s1[r]-this.s0[r])*u)*(.55+.45*m),E=1-u*u}else y=this.s0[r]+(this.s1[r]-this.s0[r])*u,E=1-u*u*u;if(this.align[r]){let m=this.vx[r],b=this.vy[r],x=Math.sqrt(m*m+b*b);g=Math.atan2(b,m),y*=.6+Math.min(1.6,x*.09)}else f===Oe.CONFETTI&&this.flut[r]&&(v=.25+Math.abs(Math.cos(this.age[r]*9+this.seed[r]))*.75);l[d]=y,l[d+1]=E,l[d+2]=g,l[d+3]=f,h[d]=v,h[d+1]=this.add[r],h[d+2]=u,h[d+3]=f===Oe.CONFETTI?Math.abs(Math.cos(this.age[r]*9+this.seed[r])):this.seed[r]}this.geo.instanceCount=i;let c=this.geo.attributes;this.upload(c.iPos,i*3),this.upload(c.iCol,i*3),this.upload(c.iMisc,i*4),this.upload(c.iExt,i*4),this.renderDom(t,o)}upload(e,t){t!==0&&(e.clearUpdateRanges&&(e.clearUpdateRanges(),e.addUpdateRange(0,t)),e.needsUpdate=!0)}renderDom(e,t){if(!this.popups.length&&!this.flies.length)return;let o=this._v,i=innerWidth,a=innerHeight,n=this.game?.player,l=this.game?.camera,h=l?.halfH?a/(2*l.halfH):40;for(let c=this.popups.length-1;c>=0;c--){let r=this.popups[c];if(r.t+=e,r.t>1){r.el.remove(),this.popups[c]=this.popups[this.popups.length-1],this.popups.pop();continue}if(n&&!n.dead&&n.x>-100){r.w||(r.w=(r.el.offsetWidth||40)/2/h,r.h=(r.el.offsetHeight||20)/2/h);let y=r.y+r.lift+r.t*1.6;Math.abs(r.x-n.x)<.5+r.w&&y-r.h<n.y+2&&y+r.h+r.stack>n.y-.1&&(r.lift+=n.y+2.05+r.h-y,r.near=!0)}o.set(r.x,r.y+r.stack+r.lift+r.t*1.6,.5).project(t);let u=(o.x*.5+.5)*i,f=(-o.y*.5+.5)*a,p=r.t<.12?.6+r.t/.12*.7:r.t<.22?1.3-(r.t-.12)/.1*.3:1;r.el.style.transform=`translate(${u}px, ${f}px) translate(-50%, -50%) scale(${p})`;let d=r.near?.55:.7;r.el.style.opacity=r.t>d?String(Math.max(0,1-(r.t-d)/(1-d))):"1"}for(let c=this.flies.length-1;c>=0;c--){let r=this.flies[c];r.init||(o.set(r.x,r.y,.5).project(t),r.sx=(o.x*.5+.5)*i,r.sy=(-o.y*.5+.5)*a,r.init=!0),r.t+=e;let u=.5,f=Math.min(1,r.t/u),p=f*f*(3-2*f),d=r.sx+(r.tx-r.sx)*p,y=r.sy+(r.ty-r.sy)*p-Math.sin(f*Math.PI)*60,E=1-.35*f;r.el.style.transform=`translate(${d}px, ${y}px) scale(${E})`,r.el.style.opacity=f>.9?String((1-f)*10):"1",f>=1&&(r.el.remove(),this.flyPool.push(r.el),this.flies[c]=this.flies[this.flies.length-1],this.flies.pop(),this.onCoinArrive?.())}}clear(){this.n=0,this.geo.instanceCount=0;for(let e of this.popups)e.el.remove();this.popups=[];for(let e of this.flies)e.el.remove();this.flies=[],this.onStep.length=0,this.onFrame.length=0}};var Lo={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Mt=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},Jh=new en(-1,1,1,-1,0,1),Ti=class extends Ie{constructor(){super(),this.setAttribute("position",new _e([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new _e([0,2,0,0,2,0],2))}},Zh=new Ti,Jt=class{constructor(e){this._mesh=new we(Zh,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Jh)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var Zt=class extends Mt{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof He?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=vt.clone(e.uniforms),this.material=new He({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Jt(this.material)}render(e,t,o){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=o.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var hs=class extends Mt{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,o){let i=e.getContext(),a=e.state;a.buffers.color.setMask(!1),a.buffers.depth.setMask(!1),a.buffers.color.setLocked(!0),a.buffers.depth.setLocked(!0);let n,l;this.inverse?(n=0,l=1):(n=1,l=0),a.buffers.stencil.setTest(!0),a.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),a.buffers.stencil.setFunc(i.ALWAYS,n,4294967295),a.buffers.stencil.setClear(l),a.buffers.stencil.setLocked(!0),e.setRenderTarget(o),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),a.buffers.color.setLocked(!1),a.buffers.depth.setLocked(!1),a.buffers.color.setMask(!0),a.buffers.depth.setMask(!0),a.buffers.stencil.setLocked(!1),a.buffers.stencil.setFunc(i.EQUAL,1,4294967295),a.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),a.buffers.stencil.setLocked(!0)}},pa=class extends Mt{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var da=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let o=e.getSize(new Pe);this._width=o.width,this._height=o.height,t=new jt(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Vt}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Zt(Lo),this.copyPass.material.blending=Ci,this.timer=new on}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),o=!1;for(let i=0,a=this.passes.length;i<a;i++){let n=this.passes[i];if(n.enabled!==!1){if(n.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),n.render(this.renderer,this.writeBuffer,this.readBuffer,e,o),n.needsSwap){if(o){let l=this.renderer.getContext(),h=this.renderer.state.buffers.stencil;h.setFunc(l.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),h.setFunc(l.EQUAL,1,4294967295)}this.swapBuffers()}hs!==void 0&&(n instanceof hs?o=!0:n instanceof pa&&(o=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new Pe);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let o=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(o,i),this.renderTarget2.setSize(o,i);for(let a=0;a<this.passes.length;a++)this.passes[a].setSize(o,i)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var ma=class extends Mt{constructor(e,t,o=null,i=null,a=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=o,this.clearColor=i,this.clearAlpha=a,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new V}render(e,t,o){let i=e.autoClear;e.autoClear=!1;let a,n;this.overrideMaterial!==null&&(n=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(a=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:o),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(a),this.overrideMaterial!==null&&(this.scene.overrideMaterial=n),e.autoClear=i}};var h0={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new V(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var Po=class s extends Mt{constructor(e,t=1,o,i){super(),this.strength=t,this.radius=o,this.threshold=i,this.resolution=e!==void 0?new Pe(e.x,e.y):new Pe(256,256),this.clearColor=new V(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let a=Math.round(this.resolution.x/2),n=Math.round(this.resolution.y/2);this.renderTargetBright=new jt(a,n,{type:Vt,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let r=0;r<this.nMips;r++){let u=new jt(a,n,{type:Vt,depthBuffer:!1});u.texture.name="UnrealBloomPass.h"+r,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);let f=new jt(a,n,{type:Vt,depthBuffer:!1});f.texture.name="UnrealBloomPass.v"+r,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),a=Math.round(a/2),n=Math.round(n/2)}let l=h0;this.highPassUniforms=vt.clone(l.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new He({uniforms:this.highPassUniforms,vertexShader:l.vertexShader,fragmentShader:l.fragmentShader}),this.separableBlurMaterials=[];let h=[6,10,14,18,22];a=Math.round(this.resolution.x/2),n=Math.round(this.resolution.y/2);for(let r=0;r<this.nMips;r++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(h[r])),this.separableBlurMaterials[r].uniforms.invSize.value=new Pe(1/a,1/n),a=Math.round(a/2),n=Math.round(n/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let c=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=c,this.bloomTintColors=[new j(1,1,1),new j(1,1,1),new j(1,1,1),new j(1,1,1),new j(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=vt.clone(Lo.uniforms),this.blendMaterial=new He({uniforms:this.copyUniforms,vertexShader:Lo.vertexShader,fragmentShader:Lo.fragmentShader,premultipliedAlpha:!0,blending:bt,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new V,this._oldClearAlpha=1,this._basic=new pt,this._fsQuad=new Jt(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let o=Math.round(e/2),i=Math.round(t/2);this.renderTargetBright.setSize(o,i);for(let a=0;a<this.nMips;a++)this.renderTargetsHorizontal[a].setSize(o,i),this.renderTargetsVertical[a].setSize(o,i),this.separableBlurMaterials[a].uniforms.invSize.value=new Pe(1/o,1/i),o=Math.round(o/2),i=Math.round(i/2)}render(e,t,o,i,a){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let n=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),a&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=o.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=o.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let l=this.renderTargetBright;for(let h=0;h<this.nMips;h++)this._fsQuad.material=this.separableBlurMaterials[h],this.separableBlurMaterials[h].uniforms.colorTexture.value=l.texture,this.separableBlurMaterials[h].uniforms.direction.value=s.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[h]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[h].uniforms.colorTexture.value=this.renderTargetsHorizontal[h].texture,this.separableBlurMaterials[h].uniforms.direction.value=s.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[h]),e.clear(),this._fsQuad.render(e),l=this.renderTargetsVertical[h];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(o),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=n}_getSeparableBlurMaterial(e){let t=[],o=e/3;for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(o*o))/o);let i=[],a=[];for(let n=1;n<e;n+=2){let l=t[n],h=n+1<e?t[n+1]:0,c=l+h;i.push((n*l+(n+1)*h)/c),a.push(c)}return new He({defines:{KERNEL_PAIRS:i.length},uniforms:{colorTexture:{value:null},invSize:{value:new Pe(.5,.5)},direction:{value:new Pe(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:i},gaussianWeights:{value:a}},vertexShader:`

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

				}`})}};Po.BlurDirectionX=new Pe(1,0);Po.BlurDirectionY=new Pe(0,1);var us={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var ga=class extends Mt{constructor(){super(),this.isOutputPass=!0,this.uniforms=vt.clone(us.uniforms),this.material=new Ji({name:us.name,uniforms:this.uniforms,vertexShader:us.vertexShader,fragmentShader:us.fragmentShader}),this._fsQuad=new Jt(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,o){this.uniforms.tDiffuse.value=o.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Ii.getTransfer(this._outputColorSpace)===Ui&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Li?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Pi?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Gi?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Di?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Bi?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===ds?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Fi&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var u0={name:"FXAAShader",uniforms:{tDiffuse:{value:null},resolution:{value:new Pe(1/1024,1/512)}},vertexShader:`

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

		}`};var va=class extends Zt{constructor(){super(u0)}setSize(e,t){this.material.uniforms.resolution.value.set(1/e,1/t)}};var Qh={name:"JungleGrade",uniforms:{tDiffuse:{value:null},uShadowTint:{value:new j(.82,.98,1.1)},uHighTint:{value:new j(1.05,1,.92)},uContrast:{value:.12},uSat:{value:1.08},uVignette:{value:.32},uSunUV:{value:new Pe(.18,.88)},uSunVis:{value:1},uAspect:{value:16/9},uVeil:{value:.16}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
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
}`};function f0(s){let{renderer:e,scene:t,camera:o}=s,i=s.tier??"high";if(i==="low")return{enabled:!1,render(){e.render(t,o)},setSize(){},dispose(){}};let a=i==="high",n=e.getSize(new Pe),l=e.getPixelRatio(),h=new jt(n.x*l,n.y*l,{type:Vt,samples:a?4:0}),c=new da(e,h);c.addPass(new ma(t,o));let r=null;a&&s.bloom!==!1&&(r=new Po(new Pe(n.x/2,n.y/2),.2,.45,.9),c.addPass(r)),c.addPass(new ga);let u=null;a&&s.grade!==!1&&(u=new Zt(Qh),c.addPass(u));let f=null;s.fxaa!==!1&&(f=new va,f.setSize(n.x*l,n.y*l),c.addPass(f));let p=new j,d=u?.uniforms;return{enabled:!0,composer:c,gradePass:u,bloom:r,fxaa:f,render(){d&&(p.copy(o.position).addScaledVector(xt,1e3).project(o),d.uSunUV.value.set(p.x*.5+.5,p.y*.5+.5),d.uSunVis.value=p.z<1?1:0,d.uAspect.value=o.aspect??1.78),c.render()},setSize(y,E){c.setSize(y,E);let g=e.getPixelRatio();f?.setSize(y*g,E*g)},dispose(){c.dispose(),h.dispose()}}}var p0=()=>/Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent||"")||navigator.maxTouchPoints>1&&/Mac/.test(navigator.userAgent||"");function d0(s){let e=new URLSearchParams(location.search).get("q");return e==="low"||e==="med"||e==="high"?e:(s&&typeof s=="object"&&(s=s.tier),s==="medium"?"med":s==="off"?"low":s==="low"||s==="med"||s==="high"?s:p0()?(navigator.hardwareConcurrency||4)>=8?"med":"low":"high")}function m0(s){let e=s.tier,t=!!s.renderer;un(e);let o=s.renderer??new sn({canvas:s.canvas,antialias:!0,powerPreference:"high-performance",preserveDrawingBuffer:!!s.preserveDrawingBuffer});if(!t){let d={low:1.25,med:1.6,high:2}[e];o.setPixelRatio(Math.min(window.devicePixelRatio||1,d,p0()?1.5:1/0))}let i={outputColorSpace:Qt,toneMapping:ds,toneMappingExposure:1},a=null,n=null,l=null,h={},c=new Pe;function r(){t&&(h.outputColorSpace=o.outputColorSpace,h.toneMapping=o.toneMapping,h.toneMappingExposure=o.toneMappingExposure,h.shadow=o.shadowMap.enabled,h.shadowType=o.shadowMap.type,h.autoClear=o.autoClear,h.target=o.getRenderTarget(),o.setRenderTarget(null))}function u(){t&&(o.outputColorSpace=h.outputColorSpace,o.toneMapping=h.toneMapping,o.toneMappingExposure=h.toneMappingExposure,o.shadowMap.enabled=h.shadow,o.shadowMap.type=h.shadowType,o.autoClear=h.autoClear,o.setRenderTarget(h.target))}function f(){Object.assign(o,i),o.shadowMap.enabled=!0,o.shadowMap.type=Ri,o.autoClear=!0}return t||f(),{renderer:o,tierName:e,shared:t,setupPost(d,y){a?.dispose?.(),a=null,n=d,l=y,e!=="low"&&(a=f0({renderer:o,scene:d,camera:y,tier:"high",bloom:e==="high",fxaa:e==="high"}))},resize(d,y){t||o.setSize(d,y,!1),o.getSize(c),a?.setSize(c.x,c.y)},aspect(){return o.getSize(c),c.y?c.x/c.y:16/9},render(d,y){r(),f();try{a&&d===n&&y===l?a.render():o.render(d,y)}finally{u()}},disposeScene(d){let y=Ds(d);return o.info.render.frame++,y},dispose(){a?.dispose?.(),a=null,t||(o.dispose(),o.forceContextLoss?.())}}}var xa=["left","right","up","down","jump","run"],g0={ArrowLeft:"left",KeyA:"left",ArrowRight:"right",KeyD:"right",ArrowUp:"up",KeyW:"up",ArrowDown:"down",KeyS:"down",Space:"jump",KeyZ:"jump",KeyK:"jump",KeyX:"run",KeyJ:"run",ShiftLeft:"run",ShiftRight:"run"},eu=new Set(["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"]);function v0({isActive:s,onCommand:e,onAction:t}){let o=Object.fromEntries(xa.map(f=>[f,!1])),i=Object.fromEntries(xa.map(f=>[f,0])),a={key:{},pad:{},touch:{}},n=0;function l(f){let p=!!(a.key[f]||a.pad[f]||a.touch[f]);p&&!o[f]&&(i[f]++,t?.(f)),o[f]=p}let h=f=>!!f&&(f.isContentEditable||/^(INPUT|TEXTAREA|SELECT)$/.test(f.tagName));function c(f){if(f.defaultPrevented||f.ctrlKey||f.metaKey||f.altKey||h(f.target)||!s())return;if(f.code==="Escape"||f.code==="KeyP"){f.repeat||e("pause"),f.preventDefault();return}if(f.code==="KeyR"){f.repeat||e("restart"),f.preventDefault();return}let p=g0[f.code];p&&(eu.has(f.code)&&f.preventDefault(),u.lastDevice="keyboard",!f.repeat&&(a.key[p]=!0,l(p)))}function r(f){let p=g0[f.code];!p||!a.key[p]||(a.key[p]=!1,l(p))}let u={lastDevice:matchMedia?.("(pointer: coarse)").matches?"touch":"keyboard",held:f=>!!o[f],pressed(f){return i[f]>0?(i[f]=0,!0):!1},axisX:()=>(o.right?1:0)-(o.left?1:0),rumble(){},setTouch(f,p){p&&!s()||(a.touch[f]=!!p,u.lastDevice="touch",l(f))},poll(){let f=navigator.getGamepads?.()??[],p=null;for(let y of f)if(y&&y.connected){p=y;break}let d=a.pad;for(let y in d)d[y]=!1;if(p&&s()){let y=p.buttons,E=b=>{let x=y[b];return!!x&&(x.pressed||x.value>.5)},g=p.axes[0]||0,v=p.axes[1]||0;d.jump=E(0)||E(3),d.run=E(2)||E(1)||E(7)||E(6)||E(5)||E(4),d.left=E(14)||g<-.35,d.right=E(15)||g>.35,d.up=E(12)||v<-.55,d.down=E(13)||v>.55;let m=E(9)?1:0;m&&!n&&e("pause"),n=m,y.some(b=>b?.pressed)&&(u.lastDevice="gamepad")}for(let y of xa)l(y)},release(){a.key={},a.touch={},a.pad={};for(let f of xa)o[f]=!1,i[f]=0},attach(){addEventListener("keydown",c),addEventListener("keyup",r)},detach(){removeEventListener("keydown",c),removeEventListener("keyup",r),u.release()}};return u}var ya={left:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15.5 4.5 7 12l8.5 7.5z" fill="currentColor"/></svg>',right:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8.5 4.5 17 12l-8.5 7.5z" fill="currentColor"/></svg>',jump:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3.5 4.5 12h4.6v8h5.8v-8h4.6z" fill="currentColor"/></svg>',run:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5.5 11.5 12 5 18.5M12 5.5l6.5 6.5-6.5 6.5" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>'};function x0(s,{input:e,t}){let o=document.createElement("div");o.className="mg-touch",o.hidden=!0,o.innerHTML=`
    <div class="mg-touch-pad mg-touch-left">
      <button type="button" tabindex="-1" class="mg-tb mg-tb-dir" data-act="left" aria-label="${t("left")}">${ya.left}</button>
      <button type="button" tabindex="-1" class="mg-tb mg-tb-dir" data-act="right" aria-label="${t("right")}">${ya.right}</button>
    </div>
    <div class="mg-touch-pad mg-touch-right">
      <button type="button" tabindex="-1" class="mg-tb mg-tb-run" data-toggle="run" aria-pressed="false" aria-label="${t("run")}">${ya.run}<span>${t("runShort")}</span></button>
      <button type="button" tabindex="-1" class="mg-tb mg-tb-jump" data-act="jump" aria-label="${t("jump")}">${ya.jump}</button>
    </div>`,s.appendChild(o);let i=new Map,a=!1,n=o.querySelector('[data-toggle="run"]');function l(p,d){let y=p.dataset.act;i.set(d,y),p.classList.add("is-down"),e.setTouch(y,!0),navigator.vibrate?.(8)}function h(p){let d=i.get(p);d&&(i.delete(p),[...i.values()].includes(d)||(e.setTouch(d,!1),o.querySelector(`[data-act="${d}"]`)?.classList.remove("is-down")))}function c(p){a=p,n.setAttribute("aria-pressed",String(p)),n.classList.toggle("is-on",p),e.setTouch("run",p)}let r=p=>{let d=p.target.closest(".mg-tb");if(d){if(p.preventDefault(),d.dataset.toggle){c(!a);return}d.setPointerCapture?.(p.pointerId),l(d,p.pointerId)}},u=p=>h(p.pointerId),f=p=>{let d=i.get(p.pointerId);if(d!=="left"&&d!=="right")return;let y=document.elementFromPoint(p.clientX,p.clientY)?.closest?.(".mg-tb-dir");y&&y.dataset.act!==d&&(h(p.pointerId),l(y,p.pointerId))};return o.addEventListener("pointerdown",r),o.addEventListener("pointerup",u),o.addEventListener("pointercancel",u),o.addEventListener("lostpointercapture",u),o.addEventListener("pointermove",f),o.addEventListener("contextmenu",p=>p.preventDefault()),{el:o,get visible(){return!o.hidden},show(p){o.hidden=!p,p||this.reset()},reset(){for(let p of[...i.keys()])h(p);for(let p of o.querySelectorAll(".is-down"))p.classList.remove("is-down");a&&c(!1)},dispose(){this.reset(),o.remove()}}}var Si="https://mara.davidpalmero.dev/",fs={es:{region:"Nivel jugable de Mara Vey: El umbral",keys:"<kbd>\u2190</kbd><kbd>\u2192</kbd> mover \xB7 <kbd>May\xFAs</kbd> correr \xB7 <kbd>Espacio</kbd> saltar \xB7 <kbd>Esc</kbd> pausa \xB7 <kbd>R</kbd> reiniciar",touchHelp:"\u25C0 \u25B6 mover \xB7 \u2912 saltar \xB7 \xBB correr",introTitle:"Este nivel se juega",introKeys:'<kbd>\u2190</kbd><kbd>\u2192</kbd> mover \xB7 <kbd class="mg-wide">Espacio</kbd> saltar',introTouch:'<span class="mg-pill">\u2190</span><span class="mg-pill">\u2192</span> mover \xB7 <span class="mg-pill mg-wide">Saltar</span> saltar',introScroll:"o sigue bajando \u2193",goal:"Llega al t\xF3tem del sol",metres:"m",pause:"Pausa",resume:"Seguir jugando",restart:"Reiniciar",skip:"Saltar el juego",full:"Juego completo",paused:"Pausa",pausedHint:"El juego est\xE1 en pausa. La p\xE1gina vuelve a desplazarse con normalidad.",coins:"monedas",won:"\xA1Lo lograste!",wonBody:"Mara llega al borde del umbral. Abajo la espera una liana.",again:"Jugar otra vez",playFull:"Jugar el juego completo",rope:"Mant\xE9n <kbd>\u2192</kbd> para balancearte \xB7 <kbd>Espacio</kbd> para soltarte",ropeTouch:"Mant\xE9n \u2192 para balancearte \xB7 Saltar para soltarte",left:"Izquierda",right:"Derecha",jump:"Saltar",run:"Correr",runShort:"Correr",sound:"Sonido",newTab:"(se abre en otra pesta\xF1a)",exit:"Salir del juego",wonTotem:"Has llegado al t\xF3tem",wonTotemBody:"El primer mundo de Mara Vey sigue en el juego completo.",playWorld:"Juega el primer mundo completo",story:"Seguir la historia \u2193"},en:{region:"Mara Vey playable level: The Threshold",keys:"<kbd>\u2190</kbd><kbd>\u2192</kbd> move \xB7 <kbd>Shift</kbd> run \xB7 <kbd>Space</kbd> jump \xB7 <kbd>Esc</kbd> pause \xB7 <kbd>R</kbd> restart",touchHelp:"\u25C0 \u25B6 move \xB7 \u2912 jump \xB7 \xBB run",introTitle:"This level is playable",introKeys:'<kbd>\u2190</kbd><kbd>\u2192</kbd> move \xB7 <kbd class="mg-wide">Space</kbd> jump',introTouch:'<span class="mg-pill">\u2190</span><span class="mg-pill">\u2192</span> move \xB7 <span class="mg-pill mg-wide">Jump</span> jump',introScroll:"or keep scrolling \u2193",goal:"Reach the sun totem",metres:"m",pause:"Pause",resume:"Keep playing",restart:"Restart",skip:"Skip the game",full:"Full game",paused:"Paused",pausedHint:"The game is paused. The page scrolls normally again.",coins:"coins",won:"You made it!",wonBody:"Mara reaches the edge of the threshold. A liana waits below.",again:"Play again",playFull:"Play the full game",rope:"Hold <kbd>\u2192</kbd> to swing \xB7 <kbd>Space</kbd> to let go",ropeTouch:"Hold \u2192 to swing \xB7 Jump to let go",left:"Left",right:"Right",jump:"Jump",run:"Run",runShort:"Run",sound:"Sound",newTab:"(opens in a new tab)",exit:"Leave the game",wonTotem:"You reached the totem",wonTotemBody:"Mara Vey's first world goes on in the full game.",playWorld:"Play the whole first world",story:"Continue the story \u2193"}},Go={pause:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" fill="currentColor"/></svg>',restart:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12a7 7 0 1 0 2.1-5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/><path d="M4.5 3.5v5h5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>',play:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4.5 19 12 7 19.5z" fill="currentColor"/></svg>',skip:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5l8 7-8 7zM14 5l8 7-8 7z" fill="currentColor"/></svg>',ext:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>'},ps=null;function y0(s){if(ps)return ps;if(document.querySelector("link[data-mg-css]"))return ps=Promise.resolve();let t=document.createElement("link");return t.rel="stylesheet",t.href=s,t.dataset.mgCss="",ps=new Promise(o=>{t.onload=t.onerror=()=>o(),setTimeout(o,4e3)}),document.head.appendChild(t),ps}function w0(s,{lang:e="es",toolbar:t=!0,coinsLow:o=!1,finish:i=!1,skipLabel:a="skip",onAction:n}){let l=fs[e]??fs.es,h=G=>l[G]??fs.es[G]??G,c=G=>`data-k="${G}"`,r=document.createElement("div");r.className="mg-root",o&&matchMedia("(pointer: coarse)").matches&&r.classList.add("coins-low"),t&&r.classList.add("has-toolbar"),r.innerHTML=`
    <div class="mg-focus-ring"></div>
    <div class="mg-top">
      <div class="mg-chip mg-coins" aria-live="off"><i aria-hidden="true"></i><span class="mg-c">0</span><span class="mg-vh" ${c("coins")}></span></div>
      <div class="mg-bar" ${t?"":"hidden"}>
        <button type="button" class="mg-chip mg-btn" data-a="pause">${Go.pause}<span class="mg-label" ${c("pause")}></span></button>
        <button type="button" class="mg-chip mg-btn" data-a="restart">${Go.restart}<span class="mg-label" ${c("restart")}></span></button>
        <button type="button" class="mg-chip mg-btn" data-a="skip">${Go.skip}<span class="mg-label" ${c(a==="exit"?"exit":"skip")}></span></button>
        <a class="mg-chip mg-btn" href="${Si}" target="_blank" rel="noopener">${Go.ext}<span class="mg-label" ${c("full")}></span><span class="mg-vh" ${c("newTab")}></span></a>
      </div>
    </div>
    <div class="mg-chip mg-goal is-off" hidden><span ${c("goal")}></span><b aria-hidden="true">\u2192</b><span class="mg-dist"></span></div>
    <div class="mg-chip mg-hint" hidden></div>
    <div class="mg-intro is-off" role="status" hidden>
      <h3 ${c("introTitle")}></h3>
      <p class="mg-keyrow" ${c("introKeys")}></p>
      <p class="mg-touchrow" ${c("introTouch")}></p>
      <p class="mg-scroll" ${c("introScroll")}></p>
    </div>
    <div class="mg-chip mg-help" hidden><span class="mg-keys" ${c("keys")}></span><span class="mg-touchhelp" ${c("touchHelp")}></span></div>
    <div class="mg-panel mg-pause" role="dialog" aria-modal="false" aria-labelledby="mg-pause-h" hidden>
      <h3 id="mg-pause-h" ${c("paused")}></h3>
      <p ${c("pausedHint")}></p>
      <p class="mg-keys-p" ${c("keys")}></p>
      <div class="mg-actions">
        <button type="button" class="mg-primary" data-a="resume" ${c("resume")}></button>
        <button type="button" data-a="restart" ${c("restart")}></button>
        <button type="button" data-a="skip" ${c(a==="exit"?"exit":"skip")}></button>
      </div>
    </div>
    <div class="mg-panel mg-win" role="status" hidden>
      <h3 ${c(i?"wonTotem":"won")}></h3>
      <p><span ${c(i?"wonTotemBody":"wonBody")}></span> <span class="mg-wcoins"></span></p>
      <div class="mg-actions">
        <a class="mg-primary" href="${Si}" target="_blank" rel="noopener"><span ${c(i?"playWorld":"playFull")}></span> \u2197<span class="mg-vh" ${c("newTab")}></span></a>
        ${i?`<button type="button" data-a="finish" ${c("story")}></button>`:""}
        <button type="button" data-a="restart" ${c("again")}></button>
      </div>
    </div>`,s.appendChild(r);let u=G=>r.querySelector(G);r.addEventListener("click",G=>{let K=G.target.closest("[data-a]");K&&(G.preventDefault(),n(K.dataset.a))});let f=u(".mg-help"),p=u(".mg-hint"),d=u(".mg-pause"),y=u(".mg-win"),E=u(".mg-c"),g=u(".mg-intro"),v=u(".mg-goal"),m=u(".mg-dist"),b=0,x=-1,H="",M=-1,A=null,F=0,z=()=>matchMedia("(pointer: coarse)").matches,L=(G,K)=>{if(K){G.hidden=!1,requestAnimationFrame(()=>G.classList.remove("is-off"));return}G.classList.add("is-off"),setTimeout(()=>{G.classList.contains("is-off")&&(G.hidden=!0)},500)},U={root:r,t:h,get introVisible(){return!g.hidden&&!g.classList.contains("is-off")},setLang(G){l=fs[G]??fs.es;for(let K of r.querySelectorAll("[data-k]"))K.innerHTML=h(K.dataset.k);H="",A&&U.showWin(!y.hidden,A)},setTouch(G){r.classList.toggle("is-touch",!!G)},showHelp(G){f.hidden=!G,f.classList.remove("is-faded"),b=G?9:0},showIntro(G,K=6e3){clearTimeout(F),L(g,G),G&&(F=setTimeout(()=>U.showIntro(!1),K))},showGoal(G){G===!v.hidden&&G===!v.classList.contains("is-off")||L(v,G)},setGoalDistance(G){let K=Math.max(0,Math.round(G));K!==M&&(M=K,m.textContent=`${K} ${h("metres")}`)},setCoins(G,K){G!==x&&(x=G,E.textContent=`${G}/${K}`)},setHint(G){let K=G==="rope"?z()?"ropeTouch":"rope":"";K!==H&&(H=K,p.hidden=!K,K&&(p.innerHTML=h(K)))},showPause(G){d.hidden=!G;let K=r.querySelector('.mg-bar [data-a="pause"], .mg-bar [data-a="resume"]'),te=K?.querySelector(".mg-label");K&&(K.dataset.a=G?"resume":"pause",te.dataset.k=G?"resume":"pause",te.innerHTML=h(te.dataset.k),K.querySelector("svg").outerHTML=G?Go.play:Go.pause),G&&d.querySelector('[data-a="resume"]').focus({preventScroll:!0})},showWin(G,{coins:K=0,total:te=0}={}){y.hidden=!G,A={coins:K,total:te},G&&(u(".mg-wcoins").textContent=`${K}/${te} ${h("coins")}.`)},tick(G){b>0&&(b-=G,b<=0&&f.classList.add("is-faded"))},dispose(){clearTimeout(F),r.remove()}};return U.setLang(e),U}function b0(){let s=null,e=!1,t=(o,i,a,n="triangle",l=.12,h=0)=>{if(e)try{s??=new AudioContext,s.state==="suspended"&&s.resume();let c=s.currentTime+h,r=s.createOscillator(),u=s.createGain();r.type=n,r.frequency.setValueAtTime(o,c),r.frequency.exponentialRampToValueAtTime(i,c+a),u.gain.setValueAtTime(1e-4,c),u.gain.exponentialRampToValueAtTime(l,c+.01),u.gain.exponentialRampToValueAtTime(1e-4,c+a),r.connect(u).connect(s.destination),r.start(c),r.stop(c+a+.02)}catch{}};return{get on(){return e},set on(o){e=!!o,!e&&s&&(s.close().catch(()=>{}),s=null)},jump:()=>t(330,620,.12,"square",.05),coin:()=>{t(988,988,.07,"square",.05),t(1319,1319,.16,"square",.05,.06)},land:()=>t(140,70,.08,"sine",.06),goal:()=>[523,659,784,1047].forEach((o,i)=>t(o,o,.22,"triangle",.08,i*.11)),rescue:()=>t(300,900,.5,"sine",.05)}}function E0(s,e){let t=s.events,o=s.fx,i=s.camera,a=r=>s.hero?.kick?.(r),n=()=>!!s.hero?.autoSquash,l=r=>i.shake(r),h={goalT:-1,goalX:0,goalTop:0,acc:{run:0,skid:0,conf:0}};t.on(ve.JUMP,r=>{r.kind!=="liana"&&((!n()||r.kind==="wall")&&a(3.2),r.kind==="wall"?o?.wallKick(r.x,r.y,-(s.player?.facing||1)):o?.jumpDust(r.x,r.y,r.kind),e?.jump())}),t.on(ve.LAND,r=>{let u=r.impact||0;n()||a(-2.5-u*5),u>.08?(o?.landDust(r.x,r.y,u),e?.land()):(o?.runPuff(r.x,r.y,1,.4),o?.runPuff(r.x,r.y,-1,.4)),u>.5&&l(.1+u*.25)}),t.on(ve.SKID,r=>{for(let u=0;u<3;u++)o?.skidSmoke(r.x,r.y,-r.dir)}),t.on(ve.STEP,r=>{(r.speed??X.walkMax)<=X.walkMax+.5&&Math.random()<.5&&o?.runPuff(r.x,r.y,Math.sign(s.player?.vx||1),.35)}),t.on(ve.LIANA,r=>{switch(r.phase){case"grab":{let u=r.speed01??.5;o?.leaves(r.hx,r.hy+.3,2+Math.round(3*u),.5),o?.chips(r.hx,r.hy,3,10119740,1.5),a(-1.6);break}case"launch":o?.streaks(r.x,r.y+1,4,16774364,-(r.d||1),.5,8),r.perfect&&(o?.ring(r.x,r.y+1,.3,1.8,D.goldLight,.3,.6),o?.sparkle(r.x,r.y+1,6,D.goldLight,.9)),a(2.4),e?.jump();break;case"drop":o?.leaves(r.x,r.y+1.8,1,.3);break;default:break}}),t.on(ve.COIN,r=>{o?.sparkle(r.x,r.y,6,D.goldLight,.8),o?.flash(r.x,r.y,.9,16771488,.12),e?.coin()}),t.on(ve.CHECKPOINT,r=>{let u=r.y+2.45;for(let f=0;f<10;f++)o?.flame(r.x,u,.7);o?.ring(r.x,u,.3,3,D.flowerOrange,.4,.9),o?.sparkle(r.x,u,14,D.glyphGlow,.9),o?.flash(r.x,u,2.2,16760944,.2)}),t.on(ve.GOAL,r=>{let u=(r.goalY??r.y)+9.1;o?.flash(r.x,u,4,16773296,.3),o?.ring(r.x,u,.6,6,D.gold,.6,.9),o?.sparkle(r.x,u,30,D.gold,1.3);let f=r.y+1.2;o?.flash(r.x,f,2.6,16773296,.2),o?.ring(r.x,f,.4,4.5,D.gold,.5,.9),o?.confetti(r.x,f,44,1.3),o?.leaves(r.x,f+1,12,3),o?.sparkle(r.x,f,14,D.goldLight,1),h.goalT=0,l(.3),e?.goal()}),t.on(ve.LEVEL_CLEAR,()=>{let r=s.player;o?.sparkle(r.x,r.y+1.4,18,D.goldLight,1.1),o?.ring(r.x,r.y+1,.4,3.2,D.glyphGlow,.5,.8)}),t.on(ve.RESCUE,r=>{r.phase==="start"?(o?.leaves(r.fromX,Math.max(r.fromY,ro)+.5,10,1.5),o?.ring(r.fromX,Math.max(r.fromY,ro)+.8,.4,2.6,D.glyphGlow,.4,.7),e?.rescue()):(o?.landDust(r.x,r.y,.35),o?.ring(r.x,r.y+.9,1.4,.2,D.glyphGlow,.35,.8),o?.sparkle(r.x,r.y+.9,10,D.glyphGlow,.6))}),t.on(ve.RESPAWN,r=>{o?.ring(r.x,r.y+.9,2.6,.3,D.glyphGlow,.4,.9),o?.sparkle(r.x,r.y+.9,10,D.glyphGlow,.7)});let c=h.acc;o?.onStep?.push(r=>{let u=s.player;if(u){if(s.state==="play"&&!u.dead){let f=Math.abs(u.vx),p=Math.sign(u.vx)||u.facing||1;if(u.grounded&&f>X.walkMax+.5){c.run+=r;let d=Math.min(1,(f-X.walkMax)/(X.runMax-X.walkMax));for(;c.run>.075;)c.run-=.075,o.runPuff(u.x,u.y,p,.5+d*.6)}else c.run=0;if(u.skid&&u.grounded)for(c.skid+=r;c.skid>.028;)c.skid-=.028,o.skidSmoke(u.x,u.y,p);else c.skid=0}if(h.goalT>=0&&h.goalT<2.6){h.goalT+=r,c.conf+=r;let f=[D.heroScarf,D.gold,D.jade,D.flowerOrange,D.flowerMagenta,16774360];for(;c.conf>.05;){c.conf-=.05;let p=o.emit(6,i.focus.x+(Math.random()-.5)*20,i.focus.y+6.5,.3+Math.random(),(Math.random()-.5)*2,-1-Math.random()*2,2.6,.22,.18,f[Math.random()*f.length|0]);p>=0&&(o.grav[p]=2.5,o.drag[p]=1.2,o.flut[p]=1.5+Math.random(),o.vr[p]=(Math.random()-.5)*12,o.aspect[p]=.6),Math.random()<.3&&o.leaves(i.focus.x+(Math.random()-.5)*20,i.focus.y+6,1,.5)}}}})}async function M0(s={},{driveUpdate:e=!0,onClaim:t,url:o}={}){let i=s.mara??await nn(s,{castShadow:!0,...o?{url:o}:null}),a=i.object3d,n=1,l=!1,h=1;return{root:a,mara:i,get claimed(){return l},get autoSquash(){return!!i.rig?.autoSquash},setFacing(c){n=c},kick(c){l&&i.rig?.kick?.(c)},resetSecondary(){i.rig?.resetSecondary?.()},claim(c){a.parent!==c&&c.add(a),!l&&(l=!0,h=a.scale.x,a.scale.setScalar(1),a.rotation.set(0,0,0),i.stop?.(),t?.())},update(c,r){l&&(r.facing=n,r.onLiana=r.liana,i.setLocomotion(r),e&&i.update(c))},updateUniforms(c,r,u){l&&an(c,r,u)},release(){l&&(l=!1,i.setLocomotion(null),a.visible=!0,a.scale.setScalar(h))}}}var Do=1/120,tu=9,ou=1.76,su=7.6,au=6e3;async function Lm(s={},e={}){let t=e.level??ln,{container:o,onEvent:i=()=>{},lang:a=document.documentElement.lang?.startsWith("en")?"en":"es"}=e;if(!o)throw new Error("mountGame: container is required");Ln(e.assetBase??"/assets/game/");let n=(q,Z={})=>{try{i(q,Z)}catch(fe){console.error(fe)}},l=y0(`${Io()}ui.css`),h=e.focusTarget??o,c=s.renderer?e.surface??null:null,r=c?.getContext("2d",{alpha:!1})??null;getComputedStyle(o).position==="static"&&(o.style.position="relative"),o.classList.add("mg-host"),h.hasAttribute("tabindex")||(h.tabIndex=0);let u=null;s.renderer||(u=document.createElement("canvas"),u.className="mg-canvas",u.style.cssText="position:absolute;inset:0;width:100%;height:100%;display:block;touch-action:manipulation",u.setAttribute("aria-hidden","true"),o.prepend(u));let f=d0(s.quality),p=m0({renderer:s.renderer,canvas:u,tier:f,preserveDrawingBuffer:e.preserveDrawingBuffer}),d="loading",y=()=>o.contains(document.activeElement),E=v0({isActive:()=>d==="playing"&&y(),onCommand:q=>q==="pause"?et.pause():et.restart(),onAction:()=>B()}),g=new fa,v=b0(),m=new ca({renderer:p.renderer,R:p,input:E,fx:g,makeHero:()=>M0(s,{driveUpdate:e.driveMara!==!1,onClaim:e.onClaimMara,url:e.maraUrl})});try{await m.load(t)}catch(q){throw p.dispose(),u?.remove(),n("lost",{reason:"load",error:String(q?.message??q)}),q}E0(m,v),s.reducedMotion&&(m.camera.shake=()=>{}),m.hideHero=!0;let b=()=>m.hero.claim(m.scene);s.mara||b(),await l;let x=w0(o,{lang:a,toolbar:e.toolbar!==!1,coinsLow:!!e.coinsLow,finish:!!e.finishLabel,skipLabel:e.skipLabel,onAction:q=>{q==="pause"?et.pause():q==="resume"?et.resume():q==="restart"?et.restart():q==="skip"?et.skip():q==="finish"&&n("finish",{...m.stats,coinsTotal:m.coinCount})}}),H=e.panels!==!1,M=e.help!==!1;o.getAttribute("aria-label")||o.setAttribute("aria-label",x.t("region")),o.getAttribute("role")||o.setAttribute("role","region"),x.setCoins(0,m.coinCount);let A=x0(x.root,{input:E,t:x.t}),F=e.touch!==!1,z=F&&matchMedia("(pointer: coarse)").matches;x.setTouch(matchMedia("(pointer: coarse)").matches);let L=q=>{let Z=q.detail?.lang;Z&&(x.setLang(Z),o.setAttribute("aria-label",x.t("region")))};document.addEventListener("portfolio-language",L);let U=e.intro!==!1,G=!1,K=!1,te=0;function C(){if(!U)return;if(G){x.showGoal(!0);return}G=K=!0;let q=e.introMs??au;x.showIntro(!0,q+1e3),te=setTimeout(O,q)}function O(){clearTimeout(te),K&&(K=!1,x.showIntro(!1)),d==="playing"&&U&&x.showGoal(!0)}function B(){K&&O(),d==="playing"&&!m.cutscene&&x.setTouch(E.lastDevice==="touch"||matchMedia("(pointer: coarse)").matches)}let oe=0,ae=0,he=!0;function ne(){let q=o.getBoundingClientRect(),Z=Math.max(1,Math.round(q.width)),fe=Math.max(1,Math.round(q.height));m.camera.hMin=fe>Z*1.15?su:11.5,m.camera.lookMul=fe>Z*1.15?2.8:1,s.renderer?(P(),m.resize(p.aspect(),1)):((Z!==oe||fe!==ae)&&(oe=Z,ae=fe,p.resize(Z,fe)),m.resize(Z,fe)),m.camera.setBands({top:.08,bottom:A.visible||e.touchBand?fe>Z?.17:.24:0}),he=!0}let de=new j,xe=0,k=0;function P(){if(!c)return!1;let q=Math.max(1,c.clientWidth||o.clientWidth),Z=Math.max(1,c.clientHeight||o.clientHeight),fe=Math.min(window.devicePixelRatio||1,e.maxDpr??{low:1,med:1.25,high:1.5}[f]),Se=Math.round(q*fe),ke=Math.round(Z*fe);(c.width!==Se||c.height!==ke)&&(c.width=Se,c.height=ke);let Ke=p.renderer;return Ke.getSize(de),Ke.getPixelRatio()!==1&&Ke.setPixelRatio(1),(de.x!==Se||de.y!==ke)&&Ke.setSize(Se,ke,!1),Se===xe&&ke===k?!1:(xe=Se,k=ke,p.resize(),m.resize(Se/ke,1),!0)}function Y(q,Z){s.renderer&&P(),m.render(q,Z),r&&r.drawImage(p.renderer.domElement,0,0,c.width,c.height)}let J=new ResizeObserver(ne);J.observe(o);let ue=0,re=!1,S=!1,w=null,T=!1,_=0,R=null;function W(q){R?.(q,m),re&&m.player.grounded&&(re=!1,m.cutscene=!1),m.step(q)}function N(q){if(d==="disposed"||w)return!1;q=Math.min(.1,Math.max(0,q)),T&&!m.hero.claimed&&(b(),m.hideHero=!1),E.poll();let Z=d==="playing"||d==="won"||d==="skipped";if(Z){ue+=q;let fe=0;for(;ue>=Do&&fe<12;)if(W(Do),ue-=Do,fe++,d==="paused"){ue=0;break}fe>=12&&(ue=0);let Se=m.player;x.setCoins(m.stats.coinsLevel,m.coinCount),x.setHint(d==="playing"&&Se.liana?"rope":""),d==="playing"&&x.setGoalDistance(t.anchors.goal.x-Se.x),x.tick(q)}return(Z||he)&&(Y(Z?ue/Do:1,Z?q:0),he=!1),d==="playing"?_=0:Z&&(_+=q),d==="playing"||Z&&_<6}let $=0,Q=-1,ie=e.loop?e.loop==="own":!s.director;function se(q){$=requestAnimationFrame(se);let Z=q/1e3;Q<0&&(Q=Z);let fe=Z-Q;Q=Z,N(fe)}ie&&($=requestAnimationFrame(se)),m.events.on(ve.LEVEL_CLEAR,q=>{d==="playing"&&(d="won",S=!0,E.release(),A.show(!1),x.showHelp(!1),x.setHint(""),x.showGoal(!1),x.showIntro(!1),H&&x.showWin(!0,{coins:q.coins,total:q.coinsTotal}),n("won",{...q,anchors:Ue()}))}),m.events.on(ve.RESCUE,q=>{q.phase==="start"&&n("fell",{x:q.fromX,y:q.fromY})});let le=()=>{d==="playing"&&et.pause({reason:"blur"})},pe=()=>{document.hidden&&le()},ce=q=>{if(d!=="playing")return;let Z=q.relatedTarget;Z&&!o.contains(Z)&&et.pause({reason:"focus"})},me=q=>{q.pointerType==="touch"&&F&&!z&&(z=!0,d==="playing"&&(A.show(!0),ne())),d==="playing"&&!y()&&h.focus({preventScroll:!0})},ge=q=>{d!=="paused"||!y()||(q.code==="Escape"||q.code==="KeyP")&&(q.preventDefault(),et.resume())};addEventListener("blur",le),document.addEventListener("visibilitychange",pe),o.addEventListener("focusout",ce),o.addEventListener("pointerdown",me),e.keyboard!==!1&&(addEventListener("keydown",ge),E.attach());let We=q=>{q.preventDefault?.(),d!=="disposed"&&(et.pause({reason:"context"}),n("lost",{reason:"contextlost"}))};p.renderer.domElement.addEventListener("webglcontextlost",We);function Ue(){return{...t.anchors,player:{x:m.player.x,y:m.player.y}}}function mt(){d="playing",T=!0,b(),m.hideHero=!1,A.show(z),ne(),x.showPause(!1),x.showWin(!1),e.focusOnPlay!==!1&&h.focus({preventScroll:!0})}let nt=new j;function Qe(q,Z){let fe=m.camera.cam;fe.updateMatrixWorld(),nt.set(q,Z,0).project(fe);let Se=(nt.x+1)/2,ke=(1-nt.y)/2;return nt.set(q,Z+ou,0).project(fe),{x:Se,y:ke,height:ke-(1-nt.y)/2}}function rt(q){let Z=t.anchors.start,fe=q*q;m.camera.snap({...m.player,x:Z.x,y:Z.y+1.65*(1-fe),vx:0,vy:0,facing:1,grounded:!0,liana:null},m.level);let Se=Math.min(6.5,m.camera.halfW*.67)*(1-Ee.smoothstep(q,.24,1));for(let ke of[m.camera.pose0,m.camera.pose1])ke.p.x-=Se,ke.l.x-=Se;m.camera.interpolate(1)}let et={get status(){return d},get canvas(){return c??u},get started(){return T},get playing(){return d==="playing"},get finished(){return d==="won"},get scene(){return m.scene},get camera(){return m.camera.cam},get anchors(){return Ue()},get stats(){return{...m.stats,coinsTotal:m.coinCount}},update(q){return N(q)},render(){ne(),he=!0,N(0)},resize:ne,focus(){h.focus({preventScroll:!0})},key(q,Z){Z&&d!=="playing"||(E.setTouch(q,Z),E.lastDevice="keyboard")},project(q,Z,fe=0){let Se=nt.set(q,Z,fe).project(m.camera.cam),ke=o.getBoundingClientRect();return{x:(Se.x+1)/2*ke.width,y:(1-Se.y)/2*ke.height}},setSound(q){v.on=q},get mara(){return m.hero.mara},drop(q,{hidden:Z=!1}={}){if(T||d==="disposed")return;let fe=m.player,Se=t.anchors.start,ke=q*q;fe.x=fe.px=Se.x-.35*(1-q),fe.y=fe.py=Se.y+5.25*(1-ke),fe.vx=0,fe.vy=q>=1?0:-5-11*q,fe.grounded=q>=1,fe.facing=1,m.hideHero=Z,Z||b(),s.renderer&&P(),rt(q),m.pose(1,1/60),rt(q),p.render(m.scene,m.camera.cam),r&&r.drawImage(p.renderer.domElement,0,0,c.width,c.height),he=!1},landingFrame(){return s.renderer&&P(),rt(1),Qe(t.anchors.start.x,t.anchors.start.y)},departureFrame(){let q=m.player;return{...Qe(q.x,q.y),facing:q.facing}},take(){if(w)return w;let q=et.departureFrame();if(!Number.isFinite(q.x)||q.x<0||q.x>1||q.y<0||q.y>1)return null;let Z=d==="playing";Z&&et.pause({reason:"story"});let fe=m.player;m.hideHero=!0,Y(1,0),m.hero.release();let Se={pose:q,world:{x:fe.x,y:fe.y,z:0},rope:et.ropeCurve(),restore(ke){w===Se&&(w=null,m.hideHero=!1,he=!0,ke&&(b(),Z?et.resume():N(0)))}};return w=Se,Se},releaseHero(){m.hero.release(),he=!0},ropeCurve(){let q=t.anchors.liana;return q?new Ki(new j(q.x,q.y,0),new j(q.x,q.tipY,0)):null},start({fromDrop:q=!0}={}){if(d==="disposed"||d==="playing"||w)return;if(d==="paused"){et.resume();return}d!=="ready"&&m.resetLevel();let Z=m.player,fe=t.anchors.start;Z.x=Z.px=fe.x,Z.vx=0,Z.facing=1,q?(Z.y=Z.py=fe.y+tu,Z.vy=-2,Z.grounded=!1,m.cutscene=!0,re=!0):(Z.y=Z.py=fe.y,Z.vy=0,Z.grounded=!0,m.camera.snap(Z,m.level)),ue=0,mt(),M&&!U&&x.showHelp(!0),C(),n("started",{fromDrop:q})},pause({reason:q="user"}={}){d==="playing"&&(d="paused",E.release(),A.show(!1),x.setHint(""),x.showGoal(!1),K&&(K=!1,clearTimeout(te),x.showIntro(!1)),H&&x.showPause(!0),he=!0,n("paused",{reason:q}))},resume(){d!=="paused"||w||(mt(),U&&x.showGoal(!0),n("resumed"))},restart(){d==="disposed"||d==="loading"||(w&&w.restore(!1),E.release(),m.resetLevel(),re=!1,m.cutscene=!1,S=!1,ue=0,mt(),M&&!U&&x.showHelp(!0),C(),n("restarted"))},skip(){d==="disposed"||d==="loading"||(w&&w.restore(!1),E.release(),A.show(!1),x.showPause(!1),x.showHelp(!1),x.setHint(""),x.showGoal(!1),K&&(K=!1,clearTimeout(te),x.showIntro(!1)),T=!0,re=!1,m.cutscene=!1,b(),m.hideHero=!1,m.finishAtEdge(),d="skipped",x.showWin(!1),he=!0,n("skipped",{anchors:Ue()}))},dispose(){d!=="disposed"&&(d="disposed",cancelAnimationFrame($),J.disconnect(),E.detach(),removeEventListener("blur",le),document.removeEventListener("visibilitychange",pe),o.removeEventListener("focusout",ce),o.removeEventListener("pointerdown",me),removeEventListener("keydown",ge),document.removeEventListener("portfolio-language",L),clearTimeout(te),p.renderer.domElement.removeEventListener("webglcontextlost",We),A.dispose(),x.dispose(),v.on=!1,m.dispose(),p.dispose(),u?.remove(),o.classList.remove("mg-host"))},get _debug(){return{game:m,input:E,R:p,tier:f,wonSent:S,onStep(q){R=q},holdIntro(q){clearTimeout(te),x.showIntro(q,1e9),q&&x.showGoal(!1)},place(q,Z){let fe=m.player;fe.x=fe.px=q,fe.y=fe.py=Z,fe.vx=fe.vy=0,m.camera.snap(fe,m.level);for(let Se=0;Se<30;Se++)m.step(Do);Y(1,Do)},flush(){let q=p.renderer.getContext();q.readPixels(0,0,1,1,q.RGBA,q.UNSIGNED_BYTE,new Uint8Array(4))},freeze(q){ie&&(cancelAnimationFrame($),q||(Q=-1,$=requestAnimationFrame(se)))}}}};return ne(),d="ready",he=!0,ie||N(0),n("ready",{anchors:Ue(),tier:f,sharedRenderer:!!s.renderer}),et}export{Si as FULL_GAME_URL,Lm as mountGame};
