import{b as sn,h as Ro,o as on}from"./chunk-OER26HOK.js";import{a as an}from"./chunk-6I6YQMCX.js";import{a as Le,c as ko}from"./chunk-WIXXVZQO.js";import{$ as Hi,$b as Wi,$d as gt,$e as $i,Ad as I,B as Ci,Cd as yo,Ce as Ve,Dd as Ui,F as Ai,Fd as Vi,Fe as Ne,Gc as Bt,Ge as Us,Ha as Yt,Hd as Ee,Ne as ws,Pa as Bi,Qd as Ae,Rd as Ns,Re as ji,Sd as je,Wb as xo,Xe as Wt,Xf as Xi,Ye as Yi,Ze as Eo,Zf as To,_e as Ki,aa as zi,ac as ts,ae as Me,ag as Ji,ba as Li,bf as Ze,ca as Pi,da as Di,dc as Ni,dd as be,de as Ii,df as $t,dg as Zi,ea as Gi,ed as De,ef as Se,eg as So,eh as _t,fa as vo,fd as ot,fe as wo,fh as qt,gd as j,ge as it,gf as Ht,i as Si,id as Oi,if as Vs,kh as tn,l as xs,lf as vt,lg as Qi,m as ys,mf as He,n as tt,nd as Rt,nf as qi,o as ki,pd as Kt,pe as bo,q as bt,rf as bs,t as Ri,ud as Xe,uf as Mo,ug as en,v as _i,va as Ws,vd as mt,xe as Os,ya as Fi,yd as Fe}from"./chunk-SFDVSQPB.js";import{a as y0}from"./chunk-VC46IEJQ.js";var _o=class{constructor(){this.map=new Map}on(e,t){return this.map.has(e)||this.map.set(e,new Set),this.map.get(e).add(t),()=>this.map.get(e)?.delete(t)}emit(e,t){let s=this.map.get(e);if(s)for(let a of[...s])a(t);let i=this.map.get("*");if(i)for(let a of[...i])a({name:e,payload:t})}clear(){this.map.clear()}},ge={JUMP:"jump",LAND:"land",SKID:"skid",STEP:"step",WALL_SLIDE:"wallSlide",GROUND_POUND:"groundPound",GLIDE:"glide",LIANA:"liana",SLAB:"slab",RAFT:"raft",SEAL:"seal",BOSS:"boss",COIN:"coin",GEM:"gem",BLOCK_HIT:"blockHit",BLOCK_BREAK:"blockBreak",STOMP:"stomp",ENEMY_DEFEAT:"enemyDefeat",POWERUP_SPAWN:"powerupSpawn",POWERUP:"powerup",HURT:"hurt",DIE:"die",DOOM:"doom",RESPAWN:"respawn",CHECKPOINT:"checkpoint",ENEMY_ALERT:"enemyAlert",ENEMY_ACT:"enemyAct",RESCUE:"rescue",HEARTS:"hearts",HELP_OFFER:"helpOffer",DIFFICULTY:"difficulty",SPRING:"spring",GOAL:"goal",LEVEL_START:"levelStart",LEVEL_CLEAR:"levelClear",SCORE:"score",LIFE:"life",TIME_WARN:"timeWarn",PAUSE:"pause",UI_MOVE:"uiMove",UI_CONFIRM:"uiConfirm",UI_BACK:"uiBack",SHAKE:"shake",HITSTOP:"hitstop",SOUND_CUE:"soundCue"};var Ge={EMPTY:0,SOLID:1,ONEWAY:2,BLOCK:3,SPIKE:4,STONE:5,CRUMBLE:6,BOSS:7};var Ma=class{constructor(e,t){this.w=e,this.h=t,this.t=new Uint8Array(e*t)}inBounds(e,t){return e>=0&&t>=0&&e<this.w&&t<this.h}get(e,t){return e<0||e>=this.w?Ge.SOLID:t<0||t>=this.h?Ge.EMPTY:this.t[t*this.w+e]}set(e,t,s){if(this.inBounds(e,t)){let i=t*this.w+e;this.t[i]!==s&&(this.t[i]=s,this.rev=(this.rev||0)+1)}}isSolid(e,t){let s=this.get(e,t);return s===Ge.SOLID||s===Ge.BLOCK||s===Ge.STONE||s===Ge.CRUMBLE||s===Ge.BOSS}isCrumble(e,t){return this.get(e,t)===Ge.CRUMBLE}isOneWay(e,t){return this.get(e,t)===Ge.ONEWAY}isHazard(e,t){return this.get(e,t)===Ge.SPIKE}};function nn(o){let e=o.map,t=e.length,s=Math.max(...e.map(h=>h.length)),i=new Ma(s,t),a=[],n={x:2.5,y:2};for(let h=0;h<t;h++){let c=e[h],u=t-1-h;for(let f=0;f<s;f++){let p=c[f]??".";switch(p){case"#":i.set(f,u,Ge.SOLID);break;case"%":i.set(f,u,Ge.STONE);break;case"=":i.set(f,u,Ge.ONEWAY);break;case"x":i.set(f,u,Ge.SPIKE);break;case"&":i.set(f,u,Ge.BOSS);break;case":":i.set(f,u,Ge.CRUMBLE),a.push({ch:p,x:f+.5,y:u,tx:f,ty:u});break;case"B":case"P":case"M":i.set(f,u,Ge.BLOCK),a.push({ch:p,x:f+.5,y:u,tx:f,ty:u});break;case"S":n={x:f+.5,y:u};break;case".":case" ":break;default:a.push({ch:p,x:f+.5,y:u,tx:f,ty:u})}}}let r=[];a.forEach((h,c)=>{h.ch==="J"&&r.push(c)});let l=r.map(h=>a[h]).sort((h,c)=>h.tx-c.tx||c.ty-h.ty);return r.forEach((h,c)=>{a[h]=l[c]}),{map:i,spawns:a,start:n,width:s,height:t,def:o}}function Nt(o,e=Ge.SOLID){let t=new Uint8Array(o.w*o.h),s=[],i=(a,n)=>o.inBounds(a,n)&&o.t[n*o.w+a]===e&&!t[n*o.w+a];for(let a=o.h-1;a>=0;a--)for(let n=0;n<o.w;n++){if(!i(n,a))continue;let r=1;for(;i(n+r,a);)r++;let l=1;e:for(;a-l>=0;){for(let c=0;c<r;c++)if(!i(n+c,a-l))break e;l++}for(let c=0;c<l;c++)for(let u=0;u<r;u++)t[(a-c)*o.w+n+u]=1;let h=[...Array(r)].some((c,u)=>!o.isSolid(n+u,a+1));s.push({x0:n,x1:n+r,yBottom:a-l+1,yTop:a+1,topExposed:h})}return s}var G={skyZenith:2787048,skyMid:6272238,skyHorizon:14086866,sunCore:16774095,sunGlow:16761950,cloudLit:16775920,cloudShade:11123929,cloudRim:16769184,sunLight:16769192,hemiSky:10476747,hemiGround:7311162,rimWarm:16764806,fog:8373926,godRay:16773304,grassTop:5226038,grassMid:2595400,grassDeep:1011262,grassTip:11067966,leafDark:741940,leafTeal:1348222,mossJade:4177791,mossLime:10147386,stoneLight:14733222,stoneMid:12099449,stoneDark:7692620,stoneTeal:8825756,stoneShadow:3879232,stoneCream:14733222,stonePeach:13216640,stoneCoral:11045736,stoneTerracotta:9073240,glyphGlow:4063176,earth:5913126,rootBrown:7029288,waterShallow:4253380,waterMid:1225644,waterDeep:681600,waterFoam:16777215,caustic:14876656,woodLight:12089925,woodDark:6175266,rope:14267002,flowerMagenta:16723855,flowerRed:16726570,flowerOrange:16747034,flowerYellow:16765503,flowerWhite:16774374,flowerViolet:9067519,gold:16761370,goldLight:16773242,goldDark:12085760,jade:3137696,gem:3531775,heroSkin:13931624,heroHair:5185302,heroJacket:15124106,heroShirt:3108710,heroPants:2503262,heroScarf:14950190,heroScarfDark:10687007,heroLeather:8013092,heroBoots:4663835,heroAccent:16751146,heroLens:8380671,uiInk:1254428,uiCream:16774364,uiGold:16761370,uiRed:14950190,uiJade:3135136};var Xt=null;function Is(){if(Xt)return Xt;let o=256,e=new Uint8Array(o*4);for(let t=0;t<o;t++){let s=t/(o-1),i=(r,l,h)=>{let c=Math.min(1,Math.max(0,(h-r)/(l-r)));return c*c*(3-2*c)},a=.52+.3*i(.4,.52,s)+.18*i(.62,.8,s),n=Math.round(a*255);e[t*4]=n,e[t*4+1]=n,e[t*4+2]=n,e[t*4+3]=255}return Xt=new Ii(e,o,1,Bi),Xt.magFilter=Ws,Xt.minFilter=Ws,Xt.generateMipmaps=!1,Xt.needsUpdate=!0,Xt}var $e={low:!1};function ln(o){$e.low=o==="low"}var ze={uSunDirView:{value:new j(.5,.6,.4)},uTime:{value:0},uGloss:{value:1}},rn=new j;function cn(o,e,t){rn.copy(e).transformDirection(o.matrixWorldInverse),ze.uSunDirView.value.copy(rn),ze.uTime.value=t}function Be(o={}){let e=new bs({color:o.color??16777215,vertexColors:!!o.vertexColors,gradientMap:Is(),map:o.map??null,emissive:o.emissive??0,emissiveIntensity:o.emissiveIntensity??1,transparent:!!o.transparent,opacity:o.opacity??1,side:o.side??xs}),t=o.rim??.55,s=new I(o.rimColor??G.rimWarm),i=o.rimPower??3,a=o.sheen??.18,n=o.spec??0,[r,l,h]=o.softSpec?[10,.25,.95]:[60,.5,.62],c=()=>$e.low&&t<.8,u={uRim:{value:t},uRimColor:{value:s},uRimPower:{value:i},uSheen:{value:a},uSheenColor:{value:new I(G.hemiSky)},uSpec:{value:n},uSpecShape:{value:new j(r,l,h)}};return e.onBeforeCompile=f=>{c()||(f.uniforms.uSunDirView=ze.uSunDirView,Object.assign(f.uniforms,u),f.uniforms.uGloss=ze.uGloss,f.fragmentShader=f.fragmentShader.replace("#include <common>",`#include <common>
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
#include <opaque_fragment>`))},e.customProgramCacheKey=()=>c()?"toon-v2-lite":"toon-v2",e.userData.toonLite=c,e.userData.toonU=u,e}function w0(o=2758224,e=.03){return new He({uniforms:{uColor:{value:new I(o)},uThickness:{value:e}},vertexShader:`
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
      }`,side:ys,polygonOffset:!0,polygonOffsetFactor:2,polygonOffsetUnits:4})}function zt(o,e=2758224,t=.03){let s=w0(e,t),i=[];o.traverse(a=>{a.isMesh&&!a.userData.noOutline&&!a.userData.isOutline&&i.push(a)});for(let a of i){let n=new Me(a.geometry,s);n.userData.isOutline=!0,n.castShadow=!1,n.receiveShadow=!1,a.add(n)}return s}var at=o=>new I(o);function qe(o,e){let t=Math.sin(o*127.1+e*311.7)*43758.5453;return t-Math.floor(t)}function Ye(o,e){let t=Math.floor(o),s=Math.floor(e),i=o-t,a=e-s,n=i*i*(3-2*i),r=a*a*(3-2*a),l=qe(t,s),h=qe(t+1,s),c=qe(t,s+1),u=qe(t+1,s+1);return l+(h-l)*n+(c-l)*r+(l-h-c+u)*n*r}var Es,Co,hn=`
varying vec3 vWPos; varying vec3 vWNrm; varying float vTopDist; varying float vMossK;`,b0=`
float h21(vec2 p){ p = fract(p*vec2(123.34, 456.21)); p += dot(p, p+45.32); return fract(p.x*p.y); }
float vn(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.0-2.0*f);
  return mix(mix(h21(i),h21(i+vec2(1,0)),f.x), mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x), f.y); }`;function un(o,e,t,s,i=""){let a=o.onBeforeCompile;return o.onBeforeCompile=n=>{a(n),Object.assign(n.uniforms,o.userData.extraUniforms||{}),n.vertexShader=n.vertexShader.replace("#include <common>","#include <common>"+hn+`
attribute float topDist;`+(o.userData.mossK?`
attribute float mossK;`:"")).replace("#include <begin_vertex>",`#include <begin_vertex>
  vWPos = (modelMatrix * vec4(transformed, 1.0)).xyz; vWNrm = normalize(mat3(modelMatrix) * objectNormal); vTopDist = topDist;
  vMossK = ${o.userData.mossK?"mossK":"1.0"};`),n.fragmentShader=n.fragmentShader.replace("#include <common>","#include <common>"+hn+b0+t).replace("#include <color_fragment>",`#include <color_fragment>
`+s).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
`+($e.low?"":i))},o.customProgramCacheKey=()=>$e.low?e+"-lite":e,o}var E0=`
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
}`;function zo(){return Es||(Es=Be({vertexColors:!0,rim:.4,sheen:.12}),Es.userData.mossK=!0,Es.userData.extraUniforms={uStoneA:{value:at(G.stoneLight)},uStoneB:{value:at(G.stoneMid)},uStoneC:{value:at(G.stoneTeal)},uStoneDark:{value:at(G.stoneShadow)},uMoss:{value:at(G.mossJade)},uMossLime:{value:at(G.grassMid)},uGlyph:{value:at(G.glyphGlow)},uEarth:{value:at(G.earth)}},un(Es,"rock-masonry-v3",E0,`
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
}`),Co=Be({vertexColors:!0,rim:.6,sheen:.1,spec:.04}),Co.userData.extraUniforms={uLime:{value:at(G.grassTip)},uDeep:{value:at(G.grassDeep)},uJade:{value:at(G.mossJade)}},un(Co,"grass-top-v3","uniform vec3 uLime; uniform vec3 uDeep; uniform vec3 uJade;",`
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
}`)),{rock:Es,grass:Co}}var yt=1.72,nt=Math.fround,Ta=o=>nt(o-Math.floor(o));function ut(o,e){let t=Ta(nt(o*nt(.1031))),s=Ta(nt(e*nt(.1031))),i=t,a=nt(nt(t*nt(s+nt(33.33)))+nt(s*nt(i+nt(33.33)))+nt(i*nt(t+nt(33.33))));return t=nt(t+a),s=nt(s+a),i=nt(i+a),Ta(nt(nt(t+s)*i))}function Ms(o,e){let t=yt,s=2.05,i=Math.floor(e/t),a=i*t,n=ut(i,3.7)*9,r=o+n,l=Math.floor(r/s),h=l*s+(ut(l,i)-.5)*s*.5,c=(l+1)*s+(ut(l+1,i)-.5)*s*.5,u=l;r<h?(c=h,u=l-1,h=u*s+(ut(u,i)-.5)*s*.5):r>c&&(h=c,u=l+1,c=(u+1)*s+(ut(u+1,i)-.5)*s*.5);let f=h,p=c,d=a,x=a+t,M=0,v=null;if(ut(u*1.7+.3,i*2.3+5.1)<.16&&p-f<2.4)M=1;else{v=a+t*(.4+ut(i,8.1)*.2)+(ut(u,i+.5)-.5)*.12;let y=e>=v?1:0;if(y?d=v:x=v,ut(u*3.1+y,i*1.3+2)<.38&&p-f>1.5){let w=f+(p-f)*(.35+ut(u+y*7,i+4)*.3);r<w?p=w:f=w}}let m=Math.floor((f+p)*3),g=Math.floor((d+x)*3);return{x0:f-n,x1:p-n,y0:d,y1:x,kind:M,split:v,bh:ut(m+.37,g+.37),bh2:ut(m+5.9,g+5.9)}}var fn=o=>o.bh>.57&&o.bh<.85,_a=(o,e,t)=>-e*t+o*.37+11;function M0(o,e,t){let s=[],i=[],a=(p,d,x,M)=>{let v=s.length/3;for(let g=0;g<d.length;g++)for(let y=0;y<p.length;y++)s.push(...x(p[y],d[g]));let m=p.length;for(let g=0;g+1<d.length;g++)for(let y=0;y+1<m;y++){let w=v+g*m+y,z=w+1,E=w+m,H=E+1;M?i.push(w,E,z,z,E,H):i.push(w,z,E,z,H,E)}},n=o[0],r=o[o.length-1],l=e[0],h=e[e.length-1],c=t[0],u=t[t.length-1];a(o,e,(p,d)=>[p,d,u],!1),a([n,r],[l,h],(p,d)=>[p,d,c],!0),a(t,e,(p,d)=>[r,d,p],!0),a(t,e,(p,d)=>[n,d,p],!1),a(o,t,(p,d)=>[p,h,d],!0),a([n,r],[c,u],(p,d)=>[p,l,d],!1);let f=new je;return f.setAttribute("position",new Ae(s,3)),f.setIndex(i),f}function Sa(o,e,t,s){let i=[o],a=o+t,n=e-t;if(n-a>.02){i.push(a);let r=Math.max(1,Math.round((n-a)/s));for(let l=1;l<r;l++)i.push(a+(n-a)*l/r);i.push(n)}return i.push(e),i}function Ca(o){let e=o.cap!==!1,t=e?o.yTop-.12:o.yTop,s=o.seed??0,i=[o.yBottom],a=e?.6:.3,n=.8,r=o.x1-o.x0<=4.5&&o.yTop-o.yBottom>=5;if(r){let c=[];for(let p=Math.ceil(o.yBottom/yt+1e-6)-1;p*yt<t;p++){let d=p*yt;d>o.yBottom&&c.push(d);let x=!0,M=0,v=0,m=g=>{let y=Ms(g,d+.86);y.kind?x=!1:(M+=y.split,v++)};for(let g=o.x0+.05;g<o.x1;g+=.2)m(g);for(let g=o.z0+.05;g<o.z1;g+=.25)m(_a(o.x0,g,-1)),m(_a(o.x1,g,1));if(x&&v){let g=M/v;g>o.yBottom&&c.push(g)}}c.sort((p,d)=>p-d);let u=o.yBottom,f=0;for(;;){let p=u+(u===o.yBottom?Math.max(n,1.2):1.2),d=c.filter(M=>M>=p&&M<=u+3.5&&t-M>=a),x=d.length?d[Math.floor(qe(s*1.31+f++*.77,o.x0*.19+3.3)*d.length)]:c.find(M=>M>=p&&t-M>=a);if(x===void 0)break;i.push(x),u=x}}else for(let c=Math.ceil(o.yBottom/yt+1e-6);c*yt<t-1e-6;c++){let u=c*yt;u-i[i.length-1]<(i.length===1?n:.3)||t-u<a||i.push(u)}i.push(t);let l=o.x1-o.x0<2.5,h=[];for(let c=0;c+1<i.length;c++){let u=i[c],f=i[c+1],p=c+2===i.length,d=Math.round(u/yt*8),x=qe(d*1.37+s*.71,o.x0*.13+2.1),M=qe(d*2.11+s,o.x1*.17+5.3),v=qe(d*.73+s*1.9,o.x0*.29+8.7),m=qe(d*3.3+s*.3,11.1),g=r?.5:1;h.push({y0:u,y1:f,top:p,dz:p&&e?m*.03:(m-.5)*.04,dxL:(l?.35:g)*(x*.13-.02),dxR:(l?.35:g)*(M*.13-.02),c:Math.min((.07+v*.08)*(r?.6:1),(f-u)*.3)})}if(e&&h.length>1){let c=h[h.length-1],u=h[h.length-2];u.dxL=Math.min(u.dxL,c.dxL),u.dxR=Math.min(u.dxR,c.dxR)}return{yTop:t,courses:h,capped:e,seed:s,column:r}}function ka(o,e,t){let s=t*(.5+.8*Ye(o*3.3+e*1.9,2.7)),i=.34,a=Math.floor(o/i);if(qe(a*1.93+e*.37,5.1)<.34){let r=(o/i-a-.2-.25*qe(a,e+2.2))/(.3+.3*qe(a+.5,e));r>0&&r<1&&(s=Math.max(s,(.1+.14*qe(a+.7,e+1.1))*Math.pow(Math.sin(Math.PI*r),.35)))}return s}var T0=.12;function S0(o,e,t){let s=[];for(let i=o,a=0;i<e&&a<600;a++){let n=Ms(i,t),r=Math.max(n.x1,i+.02);s.push({u0:i,u1:r,b:n}),i=r+1e-4}return s}function k0(o,e,t){let i=[];for(let a=Math.floor((o-1)/2.9);a<=Math.floor((e+1)/2.9);a++){let n=ut(a,51.3);if(n>=.62)continue;let r=1.2+3.4*ut(a,2.2);if(t>r+.1)continue;let h=(a+.3+.4*ut(a,9.9))*2.9+.22*Math.sin(t*1.4+n*20)+.1*Math.sin(t*3.3+n*7)+(n-.3)*.25*t;i.push(h);let c=.4+r*.3;t>c&&t<r*.75+.1&&i.push(h+(ut(a,6.6)>.5?1:-1)*(t-c)*.4)}return i}function R0(o,e,t){let{courses:s,seed:i}=e,a=[],n=t>.9;for(let l=0;l+1<s.length;l++){let h=s[l].y1,c=h-Math.min(T0,(h-s[l].y0)*.5),u=o.yTop-.12-h,f=n?k0(o.x0,o.x1,Math.max(0,u)):[],p=e.column?.5:1,d=u<4&&t>.9||o.ends&&o.cap===!1&&u<2.2,x=(m,g)=>{let y=0,w=()=>qe(i*3.71+l*17.3+g+y++*.618,h*1.37+o.x0*.11+5.5),z=w()<.5,E=0,H=0,D=()=>{E=0,H=(w()<.7?1:-1)*(.035+.055*w())*p};D();for(let L of m)(E>=4||E>0&&w()<.45)&&(z=!z,D()),E++,L.flush=z||g===0&&f.some(k=>k>L.u0-.2&&k<L.u1+.2),L.step=L.flush?0:H,L.r=L.flush?.1:.5+.55*w(),d&&(L.flush=!0,L.step=0,L.r=.1);if(!d&&m.length>=3&&m.every(L=>L.flush===m[0].flush)){let L=m[Math.floor(m.length/2)];L.flush=!L.flush,L.step=L.flush?0:H||.05*p,L.r=L.flush?.1:.8}return m},M=x(S0(o.x0-.4,o.x1+.4,c),0),v=(m,g,y)=>{let w=[],z=null;for(let E=o.z0-.3;E<=o.z1+.3+1e-6;E+=.04){let H=Ms(_a(m,E,g),c);(!z||H.x0!==z.b.x0)&&(z={u0:E,u1:E,b:H},w.push(z)),z.u1=E}return x(w,y)};a.push({Y:h,front:M,L:v(o.x0,-1,17.3),R:v(o.x1,1,29.1)})}return{joints:a,at:(l,h)=>{for(let c of l)if(h<=c.u1+5e-5)return c;return l[l.length-1]}}}function _0(o){let e=o.detail??1,t=Ca(o),{capped:s,seed:i}=t,a=s?gn(o,t):null,n=a?a.feats.filter(M=>M.set):[],r=qe(i*1.7+o.x0*.37,6.1),l=o.x1-o.x0>=1.9&&o.yTop-o.yBottom>=2.5,h=o.moss??(s?1:l&&r<.4?.92+r*.2:.62+qe(i*2.3+o.x0,3.3)*.16),c=null;if(t.column&&s&&o.moss===void 0){let M=o.yTop-o.yBottom,v=o.x1-o.x0,m=qe(i*2.9+o.x0*.61,12.7),g=be.clamp(M*(.45+.2*qe(i*1.3,4.9)),2.5,8),y=Math.min(.42+.26*qe(i,o.x0+1.7),v*.3);c={xt:o.x0+y+.1+m*(v-2*y-.2),hw:y,K:g/.5,Lt:g,ph:m*6.28},c.at=(w,z)=>{let E=c.xt+.16*Math.sin(z*.9+c.ph)+.07*Math.sin(z*2.3+c.ph*2);return Math.pow(Ot((w-E)/c.hw),1.6)}}let u=[],f=(M,v,m,g)=>{for(let y of v)y>m&&y<g&&M.push(y);return M.sort((y,w)=>y-w),M.filter((y,w)=>w===0||y-M[w-1]>.012||w===M.length-1)},p=R0(o,t,h),d=t.courses.length;for(let M of t.courses){let{y0:v,y1:m,top:g,dz:y,dxL:w,dxR:z,c:E}=M,H=o.x0-w,D=o.x1+z,L=o.z1+y,k=o.z0,W=Sa(H,D,E,1/(1.5*e)),N=Sa(v,m,E,1/(2.2*e)),ae=[k,L-E,L],ie=t.courses.indexOf(M),C=ie+1<d?p.joints[ie]:null,U=ie>0?p.joints[ie-1]:null,F=!$e.low&&s&&ie===d-2,ee=o.yTop-m<4.6,J=!!U&&U.front.some(b=>b.flush),ue=(b,S)=>{if(!C)return 0;let A=be.clamp(S,v+.01,m-.01),_=Ms(b,A),B=p.at(C.front,b),O=B.b,K=B.flush?0:B.step;return F&&(K+=(qe(O.x0*1.37+.2,O.y0*2.11+7.7)-.5)*(B.flush?.02:.06)),(O.x0!==_.x0||O.y0!==_.y0)&&(K*=be.clamp((S-v)/Math.max(.05,O.y0-v),0,1)),U&&p.at(U.front,b).flush&&(K*=Tt(v+.02,v+.34,S)),K};if(ee&&(C||U)&&!$e.low){let b=[],S=(A,_,B)=>{for(let O=0;O+1<A.length;O++){let K=A[O],Q=A[O+1];if(!_&&K.flush===Q.flush&&Math.abs(K.r-Q.r)<.06)continue;let oe=(K.u1+Q.u0)/2;B.push(oe-.04,oe+.04)}};for(let A of[C,U])A&&S(A.front,!!(F&&A===C),b);if(C){let A=[];for(let _=Math.floor(v/yt);_*yt<m;_++){let B=_*yt+yt*(.4+ut(_,8.1)*.2);A.push(B-.07,B+.07)}N=f(N,A,v+E+.03,m-E*.3-.03)}J&&C&&(N=f(N,[v+.17,v+.34],v+E+.02,m-E-.02)),W=f(Sa(H,D,E,1/e),b,H+E+.02,D-E-.02)}let ne=g&&n.length>0,de=n.length>0&&m>o.yTop-1.9;if(de){let b=[];for(let S of n)for(let A=S.c-S.hw*2;A<=S.c+S.hw*2;A+=ne&&Math.abs(A-S.c)<S.hw*1.05?.09:.2)b.push(A);W=f(W,b,H+E+.02,D-E-.02)}if(ne){N=f(N,[m-.08,m-.2,m-.34],v+E+.03,m-.02),ae=f(ae,[L-.08,L-.2,L-.34,L-.5,L-.7],k+.05,L-.02);let b=[];for(let S of n)for(let A of S.cuts)b.push(A-.05,A-.02,A,A+.02,A+.05);W=f(W,b,H+E+.02,D-E-.02)}let ye=g&&!s&&!o.ends,R=M===t.courses[0]&&s&&o.yBottom>-2,P=R?Math.min(.34,(m-v)*.4):0;if(R&&(N=f(N,[v+.05,v+.12,v+.2,v+.3,v+.4].filter(b=>b<v+P+.02),v+.02,m-E-.03),ae=f(ae,[L-.05,L-.12,L-.2,L-.3],k+.05,L-.02),W=f(W,[H+.06,H+.15,H+.26,D-.06,D-.15,D-.26],H+.02,D-.02)),ye){let b=[];for(let A=H+.04;A<D-.04;A+=.1)b.push(A);W=f(W,b,H+.02,D-.02),N=f(N,[m-.05,m-.12,m-.22,m-.34],v+E+.03,m-.02);let S=[];for(let A=k+.3;A<L-.4;A+=.3)S.push(A);ae=f(ae,[...S,L-.05,L-.12,L-.22,L-.34,k+.12,k+.25],k+.02,L-.02),W=f(W,[H+.05,H+.12,H+.22,D-.05,D-.12,D-.22],H+.02,D-.02)}if(c&&m>o.yTop-c.Lt-1){let b=[];for(let S=c.xt-c.hw-.25;S<=c.xt+c.hw+.25;S+=.1)b.push(S);W=f(W,b,H+E+.02,D-E-.02)}if(c&&m>o.yTop-c.Lt-1){let b=[];for(let S=v+.2;S<m-.2;S+=.45)b.push(S);N=f(N,b,v+E+.03,m-E-.03)}let Y=M0(W,N,ae),$=Y.attributes.position,he=new Float32Array($.count*3),re=new Float32Array($.count),T=new Float32Array($.count).fill(h);for(let b=0;b<$.count;b++){let S=$.getX(b),A=$.getY(b),_=$.getZ(b),B=Math.abs(_-L)<1e-5,O=Math.abs(S-H)<1e-5,K=Math.abs(S-D)<1e-5,Q=Math.abs(A-v)<1e-5,oe=Math.abs(A-m)<1e-5,te=0,ce=S,fe=A,le=_,me=se=>se?p.at(se.front,ce).r:1,ve=se=>se?p.at(O?se.L:se.R,le).r:1,_e=1;if(B&&(O||K||Q&&!R||oe&&!g)){let se=O||K?1:0;Q&&!R&&(se=Math.max(se,me(U))),oe&&!g&&(se=Math.max(se,me(C))),_-=E*se,te=1,!O&&!K&&(_e=Math.min(1,se))}if((O||K)&&(Q&&!R||oe&&!g)){let se=Math.max(Q&&!R?ve(U):0,oe&&!g?ve(C):0);S+=(O?1:-1)*E*.8*se,te=1,B||(_e=Math.min(1,se))}g&&!s&&oe&&(B||O||K)&&(te=Math.max(te,.6)),g&&s&&oe&&(O||K)&&(S+=O?.05:-.05,A-=.035);let Pe=0,Ie=0;if(ne&&S>H+E&&S<D-E){Pe=a.setMask(S);let se=a.crumble(S);Ie=se.crack*Pe;let xe=Pe*Math.max(.04,.1+se.drop+se.side)+Ie*.07,Ce=vs=>Pe*se.tilt*be.clamp((vs-(L-.7))/.7,0,1),Ke=m-xe-Ce(L);oe&&(A-=xe+Ce(_));let st=Pe*se.r*(.06+.2*Ye(S*4.1+i*1.7,4.4)+.12*Math.pow(Ye(S*9.3+i,7.7),2)),Gt=_-(L-st),Ft=A-(Ke-st);if(st>.01&&Gt>0&&Ft>0){let vs=Math.hypot(Gt,Ft),Ti=st/vs;_=L-st+Gt*Ti,A=Ke-st+Ft*Ti,te=Math.max(te,.5)}}if(R&&A<v+P+1e-6){let se=P*(.55+.45*Ye(S*1.9+i,3.1)),xe=P*(.6+.4*Ye(_*2.3+i,6.2)),Ce=(st,Gt,Ft)=>Ft>.01&&st>0&&Gt>0?Ft/Math.hypot(st,Gt):0,Ke=Ce(_-(L-se),v+se-A,se);Ke&&(_=L-se+(_-(L-se))*Ke,A=v+se-(v+se-A)*Ke,te=Math.max(te,.7)),Ke=Ce(H+xe-S,v+xe-A,xe),Ke&&(S=H+xe-(H+xe-S)*Ke,A=v+xe-(v+xe-A)*Ke,te=Math.max(te,.7)),Ke=Ce(S-(D-xe),v+xe-A,xe),Ke&&(S=D-xe+(S-(D-xe))*Ke,A=v+xe-(v+xe-A)*Ke,te=Math.max(te,.7))}let ct=0;if(ye&&A>m-.4){ct=1,oe&&!B&&!O&&!K&&(A+=(Ye(S*3.7+i,_*3.7)-.5)*.035);let se=ka(S,i,E),xe=ka(_+7.3,i+3,E),Ce=ka(_+13.9,i+5,E),Ke=(Gt,Ft,vs)=>vs>.01&&Gt>0&&Ft>0?vs/Math.hypot(Gt,Ft):0,st=Ke(_-(L-se),A-(m-se),se);st&&(_=L-se+(_-(L-se))*st,A=m-se+(A-(m-se))*st,te=Math.max(te,.5)),st=Ke(H+xe-S,A-(m-xe),xe),st&&(S=H+xe-(H+xe-S)*st,A=m-xe+(A-(m-xe))*st,te=Math.max(te,.5)),st=Ke(S-(D-Ce),A-(m-Ce),Ce),st&&(S=D-Ce+(S-(D-Ce))*st,A=m-Ce+(A-(m-Ce))*st,te=Math.max(te,.5))}let dt=o.yTop-A;if(dt>.2){let se=((Ye(S*.7+i*3,A*.5)-.5)*.1+Math.min(dt,4)*.012)*(1-Pe);_>L-E-1e-4&&(_+=se),S<H+E*.8+1e-4?S-=se*.6:S>D-E*.8-1e-4&&(S+=se*.6)}if(C){let se=be.clamp((le-(L-.8))/Math.max(.05,.8-E),0,1);se>0&&(_+=ue(ce,fe)*se)}$.setXYZ(b,S,A,_);let et=s?1-Math.exp(-Math.max(0,dt-.1)*2.4)*.45*(1-Pe):1,We=be.lerp(1,.7,be.clamp(dt/7,0,1)),X=te&&te!==.5?1-(1-(Q?.62:oe?.8:.78))*_e:1,pe=et*We*X*(1-(oe?.4:0)*Pe)*(1-.75*Ie);if(ct&&(pe*=oe?.34:te===.5?.62:1),o.yBottom>-2&&(pe*=be.lerp(.2,1,Tt(0,.75,A-o.yBottom))),he[b*3]=pe,he[b*3+1]=pe,he[b*3+2]=pe,re[b]=Math.max(0,dt-.12),c&&_>L-E-.02){let se=c.at(S,A)*(.3+.95*Ye(S*4+i*1.3,A*1.5+i));T[b]=h*(1+(c.K-1)*se),he[b*3]*=1-.45*Math.min(1,se*1.5),he[b*3+1]=he[b*3+2]=he[b*3]}de&&(T[b]=h*(1-Math.min(1,a.tear(S))),te===.5&&(re[b]=Math.min(re[b],.27)));{let se=Math.round(fe/yt)*yt,xe=p.joints.find(Ke=>Math.abs(Ke.Y-se)<.02),Ce=0;if(xe){let Ke=(O||K)&&!B?p.at(O?xe.L:xe.R,le):p.at(xe.front,ce);Ce=Ke.flush?0:Math.min(1,Ke.r)}he[b*3+2]=he[b*3]*(.9+.1*Ce)}}Y.setAttribute("color",new Ee(he,3)),Y.setAttribute("topDist",new Ee(re,1)),Y.setAttribute("mossK",new Ee(T,1)),u.push(Y)}let x=u.length===1?u[0]:Le(u,!1);if(u.length>1)for(let M of u)M.dispose();return x.computeVertexNormals(),x}var Ho=.14,Ot=o=>Math.abs(o)>=1?0:.5+.5*Math.cos(Math.PI*o),Tt=(o,e,t)=>{let s=be.clamp((t-o)/(e-o),0,1);return s*s*(3-2*s)},mn=(o,e=.55)=>Tt(1,e,Math.abs(o));function gn(o,e){let t=e.seed,s=e.courses[e.courses.length-1],i=o.x1-o.x0,a=Math.min(o.x0-Ho,o.x0-s.dxL-.12),n=Math.max(o.x1+Ho,o.x1+s.dxR+.12),r=0,l=()=>qe(t*7.13+r++*1.618+.5,o.x0*.31+o.yTop*.7+4.2),h=[],c=e.yTop,u=(v,m)=>{for(let g=v-m*1.2;g<=v+m*1.2+1e-6;g+=.1){for(let y of[.2,.75])if(fn(Ms(g,c-y)))return!1;if(fn(Ms(g+(o.z1-.2)*.21,.86)))return!1}return!0};for(let v=a+.45+l()*1.4;v<n-.5;){let m=l();if(i>=2.2&&m<.62){let g=.25+l()*.5,y=-(.42+l()*.26),w=v;for(;w+2*g<n-.35&&w<v+4&&!u(w+g,g);)w+=.15;w+2*g<n-.35&&w<v+4&&(h.push({set:!0,c:w+g,hw:g,a:y}),v=w+g*2+.6)}else if(m<.72){let g=.3+l()*.7;h.push({c:v+g,hw:g,a:.035+l()*.07}),v+=g*2}v+=.6+l()*1.8}let f=v=>{let m=0;for(let g of h)g.set&&(m=Math.max(m,mn((v-g.c)/g.hw,.5)));return m},p=v=>{let m=0;for(let g of h)g.set&&(m=Math.max(m,Tt(2,.25,Math.abs(v-g.c)/g.hw)));return m*1.3*(.7+.6*Ye(v*5.3+t*.37,8.8))},d=0,x=()=>qe(t*4.07+d++*1.37+.2,o.x0*.43+o.yTop*1.1+13.3);for(let v of h){if(!v.set)continue;let m=v.hw>.45&&x()<.6?3:2,g=v.c-v.hw*.75,y=v.c+v.hw*.75;v.cuts=[];for(let w=1;w<m;w++)v.cuts.push(g+(y-g)*(w+(x()-.5)*.5)/m);v.pieces=[];for(let w=0;w<m;w++)v.pieces.push({drop:.02+x()*.12,tilt:x()*.1,side:(x()-.5)*.08,r:.7+x()*.8})}return{feats:h,XL:a,XR:n,H:l,setMask:f,tear:p,w:i,crumble:v=>{for(let m of h){if(!m.set||Math.abs(v-m.c)>m.hw*1.05)continue;let g=0;for(;g<m.cuts.length&&v>m.cuts[g];)g++;let y=m.pieces[g],w=0;for(let H of m.cuts)w=Math.max(w,1-Tt(.015,.05,Math.abs(v-H)));let z=g?m.cuts[g-1]:m.c-m.hw,E=g<m.cuts.length?m.cuts[g]:m.c+m.hw;return{drop:y.drop,tilt:y.tilt,side:y.side*(v-(z+E)/2),r:y.r,crack:w}}return{drop:0,tilt:0,side:0,r:1,crack:0}}}}function C0(o,e,t,s=[]){let i=e.seed,a=e.courses[e.courses.length-1],n=gn(o,e),{feats:r,XL:l,XR:h,H:c,w:u}=n,f=Math.max(o.z1+Ho,o.z1+a.dz+.11),p=o.z0-Ho,d=()=>u>=1.5&&c()<.6?{d:.2+c()*.16,e:.32+c()*Math.min(.45,u*.15)}:null,x=s.some(C=>C.kind==="wall"&&C.side<0),M=s.some(C=>C.kind==="wall"&&C.side>0),v=d(),m=d(),g=x?null:v,y=M?null:m,w=C=>{let U=(Ye(C*1.7+i*3.1,3.7)-.5)*.05;for(let F of r){if(!F.set){U+=F.a*Ot((C-F.c)/F.hw);continue}let ee=mn((C-F.c)/F.hw);U+=ee*(F.a+(Ye(C*6.3+i*2.3,1.9)-.5)*.16)}return g&&(U-=g.d*Ot((C-l)/g.e)),y&&(U-=y.d*Ot((h-C)/y.e)),Math.max(U,-.8)},z=(C,U,F)=>(Ye(C*1.9+i*1.3,F)-.5)*.04-(U?U.d*Ot((f-C)/U.e):0),E=.18,H=[],D=(C,U,F,ee,J,ue)=>H.push({bx:C,bz:U,nx:F,nz:ee,off:J,edge:ue}),L=(C,U,F,ee)=>{let J=Math.max(1,Math.round(Math.abs(U-C)/F));for(let ue=0;ue<J;ue++)ee(C+(U-C)*ue/J)},k=(C,U,F,ee,J,ue,ne)=>{for(let ye=0;ye<3;ye++){let R=ye/3,P=F+(ee-F)*R;D(C+Math.cos(P)*E,U+Math.sin(P)*E,Math.cos(P),Math.sin(P),J+(ue-J)*R,ne)}},W=t?.24:.16,N=t?.3:.2;L(p+E,f-E,N,C=>D(l,C,-1,0,z(C,g,5.3),"L")),k(l+E,f-E,Math.PI,Math.PI/2,z(f-E,g,5.3),w(l+E),"C");{let C=U=>r.some(F=>F.set&&Math.abs(U-F.c)<F.hw+.12);for(let U=l+E;U<h-E-1e-4;)D(U,f,0,1,w(U),"F"),U+=C(U)?t?.1:.06:W}k(h-E,f-E,Math.PI/2,0,w(h-E),z(f-E,y,8.1),"C"),L(f-E,p+E,N,C=>D(h,C,1,0,z(C,y,8.1),"R")),k(h-E,p+E,0,-Math.PI/2,z(p+E,y,8.1),0,"B"),L(h-E,l+E,1,C=>D(C,p,0,-1,0,"B")),k(l+E,p+E,-Math.PI/2,-Math.PI,0,z(p+E,g,5.3),"B");let ae=0;for(let C=0;C<H.length;C++){let U=H[C];U.x=U.bx+U.nx*U.off,U.z=U.bz+U.nz*U.off}for(let C=0;C<H.length;C++){let U=H[C],F=H[(C+H.length-1)%H.length],ee=H[(C+1)%H.length],J=ee.x-F.x,ue=ee.z-F.z,ne=Math.hypot(J,ue)||1;J/=ne,ue/=ne;let de=ue,ye=-J;de*U.nx+ye*U.nz<0&&(de=-de,ye=-ye),U.nx=de,U.nz=ye,U.tx=J,U.tz=ue,C&&(ae+=Math.hypot(U.x-H[C-1].x,U.z-H[C-1].z)),U.S=ae}let ie=[];for(let C=c()*.5;C<ae;C+=.3+c()*1.3)c()<.6&&ie.push({c:C,hw:.13+c()*.3,a:.07+Math.pow(c(),1.3)*.26});for(let C of H){let U=C.edge==="B",F=Tt(-.1,-.3,C.off),ee=0;if(!U)for(let J of ie)ee=Math.max(ee,J.a*Ot((C.S-J.c)/J.hw));ee*=1-F,C.t=U?.22:.11+.1*Math.pow(Ye(C.S*1.15+i*1.7,7.7),1.4)+Math.max(0,C.off)*1.2+ee,(C.edge==="L"||C.edge==="R")&&(C.t=Math.max(C.t,.17)),C.t=Math.max(C.t,.13+.12*F),C.x+=C.nx*ee*.18,C.z+=C.nz*ee*.18,C.roll=Math.min(.4*C.t,.018+.075*Ye(C.S*2.7+i*.9,9.1)),C.jit=(Ye(C.S*5.3+i,2.6)-.5)*.035,C.k=U?0:Tt(-.13,-.05,C.off)}return{pts:H,tc:a,XL:l,XR:h,ZF:f,ZB:p,cf:n}}var pn=(o,e=.055,t=0)=>[[-.08,0],[-.03,e*.26],[t*.3,e],[.006+t,.45*o],[-.025+t*.5,.85*o],[-.09,o],[-.3,o+.02]];function dn(o,e=[]){let t=$e.low,s=Ca(o),{pts:i,tc:a,ZF:n,cf:r}=C0(o,s,t,e),l=o.yTop,h=[],c=[],u=[],f=(T,b,S,A,_,B)=>(h.push(T,b,S),c.push(A,_,B),h.length/3-1),p=[],d=null,x=i.length;{let T=i.map(ce=>new De(ce.x-ce.nx*.08,ce.z-ce.nz*.08)),b=Yi.triangulateShape(T,[]),S=h.length/3;for(let ce of T)f(ce.x,l,ce.y,0,1,0);let[A,_,B]=b[0],O=T[_].x-T[A].x,K=T[_].y-T[A].y,Q=T[B].x-T[A].x,oe=T[B].y-T[A].y,te=K*Q-O*oe;for(let[ce,fe,le]of b)te>0?u.push(S+ce,S+fe,S+le):u.push(S+ce,S+le,S+fe)}let M=new je;{let T=[],b=pn(.2).length;for(let O of i)for(let[K,Q]of pn(O.t,O.roll,O.jit))T.push(O.x+O.nx*K,l-Q,O.z+O.nz*K);let S=[];for(let O=0;O<x;O++){let K=(O+1)%x;for(let Q=0;Q+1<b;Q++){let oe=O*b+Q,te=K*b+Q,ce=oe+1,fe=te+1;S.push(oe,te,ce,te,fe,ce)}}M.setAttribute("position",new Ae(T,3)),M.setIndex(S),M.computeVertexNormals();let A=i.findIndex(O=>O.edge==="F"),_=M.attributes.normal;if(_.getX(A*b+3)*i[A].nx+_.getZ(A*b+3)*i[A].nz<0){for(let O=0;O<S.length;O+=3){let K=S[O+1];S[O+1]=S[O+2],S[O+2]=K}M.setIndex(S),M.computeVertexNormals()}for(let O=0;O<x;O++){let K=i[O];if(K.edge==="B")continue;let Q=(Ye(K.S*3.1+s.seed*.7,4.1)-.5)*.9,oe=(Ye(K.S*4.7+s.seed*1.3,6.3)-.5)*.7;for(let te=1;te<b-1;te++){let ce=O*b+te,fe=te===1||te===b-2?.5:1,le=_.getX(ce)+K.tx*oe*fe,me=_.getY(ce)+Q*fe,ve=_.getZ(ce)+K.tz*oe*fe,_e=Math.hypot(le,me,ve)||1;_.setXYZ(ce,le/_e,me/_e,ve/_e)}}let B=h.length/3;for(let O=0;O<T.length/3;O++)f(T[O*3],T[O*3+1],T[O*3+2],_.getX(O),_.getY(O),_.getZ(O));d=[B,h.length/3,b];for(let O of S)u.push(B+O);M.dispose()}let v=s.seed,m=0,g=()=>qe(v*3.77+m++*.917+.3,o.x0*.23+o.yTop*1.3+9.1),y=o.x0-a.dxL-.05,w=o.x1+a.dxR+.05,z=o.z1+a.dz+.08,E=T=>{if(T.x>y&&T.x<w&&T.z<z&&T.z>o.z0){let b=z-T.z,S=T.x-y,A=w-T.x;b<=S&&b<=A?T.z=z:S<A?T.x=y:T.x=w}return T},H=i.findIndex((T,b)=>b>0&&T.edge==="B"),D=i.slice(0,H),L=T=>{let b=0;for(;b+2<D.length&&D[b+1].S<T;)b++;let S=D[b],A=D[b+1],_=be.clamp((T-S.S)/Math.max(1e-4,A.S-S.S),0,1),B=(ce,fe)=>ce+(fe-ce)*_,O=B(S.t,A.t),K=B(S.nx,A.nx),Q=B(S.nz,A.nz),oe=Math.hypot(K,Q)||1,te=.025;return{x:B(S.x,A.x)+K/oe*te,z:B(S.z,A.z)+Q/oe*te,y:l-O*.55,nx:K/oe,nz:Q/oe,tx:B(S.tx,A.tx),tz:B(S.tz,A.tz),k:Math.min(S.k,A.k)*.5+B(S.k,A.k)*.5,edge:S.edge}},k=t?[0,.5,1]:[0,.33,.68,1],W=t?[1,.6,0]:[1,.8,.5,0],N=(T,b=1/0)=>{let S=T.map((le,me)=>{if(me===T.length-1&&le.length===1){let ve=f(le[0].p.x,le[0].p.y,le[0].p.z,...le[0].n);return[ve,ve]}return le.map(ve=>f(ve.p.x,ve.p.y,ve.p.z,...ve.n))}),A=[];for(let le=0;le+1<S.length;le++){let[me,ve]=S[le],[_e,Pe]=S[le+1];A.push([me,_e,ve]),_e!==Pe&&A.push([ve,_e,Pe])}let _=T[0][0].p,B=T[1][0].p,O=T[0][1].p,K=[B.x-_.x,B.y-_.y,B.z-_.z],Q=[O.x-_.x,O.y-_.y,O.z-_.z],oe=[K[1]*Q[2]-K[2]*Q[1],K[2]*Q[0]-K[0]*Q[2],K[0]*Q[1]-K[1]*Q[0]],te=T[0][0].n,ce=oe[0]*te[0]+oe[1]*te[1]+oe[2]*te[2]<0;for(let[le,me,ve]of A)ce?u.push(le,ve,me):u.push(le,me,ve);let fe=Math.min(A.length,b*2);for(let le=0;le<fe;le++){let[me,ve,_e]=A[le];ce?u.push(me,ve,_e):u.push(me,_e,ve)}},ae=T=>{let b=Math.hypot(T[0],T[1],T[2])||1;return[T[0]/b,T[1]/b,T[2]/b]},ie=(T,b,S,A,_,B,O=1)=>{let K=ae([T.nx-T.tx*.55,-.05,T.nz-T.tz*.55]),Q=ae([T.nx+T.tx*.55,-.05,T.nz+T.tz*.55]),oe=k.map((te,ce)=>{let fe=S*.5*W[ce],le=_*Math.sin(Math.PI*te)+B*te*te,me=A*Math.pow(te,1.5),ve=T.x+T.tx*me+T.nx*le,_e=T.y-b*te,Pe=T.z+T.tz*me+T.nz*le;if(ce===k.length-1){let Ie=Math.min(S*.14,.018);return[{p:E({x:ve-T.tx*Ie,y:_e+Ie,z:Pe-T.tz*Ie}),n:K},{p:E({x:ve+T.tx*Ie,y:_e+Ie*.4,z:Pe+T.tz*Ie}),n:Q}]}return[{p:E({x:ve-T.tx*fe,y:_e,z:Pe-T.tz*fe}),n:K},{p:E({x:ve+T.tx*fe,y:_e,z:Pe+T.tz*fe}),n:Q}]});N(oe,O)},C=D[D.length-1].S;for(let T=D[0].S+g()*.2;T<C;){if(L(T).k<.2){T+=.1;continue}let S=g();if(S<.32){T+=.2+g()*.75;continue}let A=S<.58?"stub":S<.94?"tuft":"string",_=A==="stub"?.2+g()*.3:A==="tuft"?.25+g()*.45:.18+g()*.22,B=A==="stub"?.05+g()*.08:A==="tuft"?.12+Math.pow(g(),1.4)*.52:.5+g()*.45,O=A==="string"?2+Math.floor(g()*2):Math.max(2,Math.round(_/(t?.16:.11))),K=.2+g()*.6;for(let Q=0;Q<O;Q++){let oe=(Q+.5)/O,te=L(Math.min(C,T+oe*_+(g()-.5)*.04));if(te.k<.2)continue;let ce=1-.8*Math.abs(oe-K)/Math.max(K,1-K),fe=B*(A==="string"?.7+.3*g():ce*(.4+.8*g()))*te.k;if(fe<.03)continue;let le=A==="string"?.035+g()*.03:_/O*(1.05+.6*g()),me=((oe-K)*.4+(g()-.5)*.3)*fe;ie(te,fe,le,me,.02+.04*g(),(g()-.5)*.05,fe<.2?3:1)}T+=_*(.85+.4*g())}let U=o.yTop-o.yBottom,F=o.x1-o.x0<=4.5,ee=D.filter(T=>T.edge==="F"),J=(T,b,S=1)=>{let A=L(T);if(A.k<.5&&S<=1||A.edge!=="F"||o.noVine?.(A.x,A.y-b,A.y))return;let _=Math.max(4,Math.min(t?8:16,Math.round(b*(t?2:4)))),B=g()*6.28,O=(.05+g()*.1)*(S>1?1.6:1),K=(1.1+g()*1.2)/(S>1?1.4:1),Q=(g()-.5)*.25,oe=(.045+g()*.02)*S,te=Math.max(A.z,o.z1+.2),ce=[],fe=[];for(let le=0;le<=_;le++){let me=le/_,ve=b*me,_e=A.x+Math.sin(ve*K+B)*O*Math.min(1,ve*2)+Q*ve,Pe=A.y+.04-ve,Ie=be.lerp(A.z,te,Tt(0,.35,ve)),ct=oe*(1-.7*me)*.5,dt=Math.cos(ve*K+B)*O*K*Math.min(1,ve*2)+Q,et=1/Math.hypot(1,dt),We=dt*et;ce.push([{p:{x:_e-et*ct,y:Pe-We*ct,z:Ie},n:[-.4,0,.92]},{p:{x:_e+et*ct,y:Pe+We*ct,z:Ie},n:[.4,0,.92]}]),!t&&le>0&&le<_&&g()<(S>1?.45:.28)&&fe.push({x:_e,y:Pe,z:Ie,side:g()<.5?-1:1,sz:.07+g()*.06})}ce[ce.length-1]=[ce[ce.length-1][0]],N(ce);for(let le of fe){let me=le.sz,ve=me*.32,_e=[0,0,1],Pe={x:le.x+le.side*me*.8,y:le.y-me*.55,z:le.z+.03},Ie={x:(le.x+Pe.x)/2,y:(le.y+Pe.y)/2,z:le.z+.035};N([[{p:{x:le.x,y:le.y+.004,z:le.z+.01},n:_e},{p:{x:le.x,y:le.y-.004,z:le.z+.01},n:_e}],[{p:{x:Ie.x,y:Ie.y+ve,z:Ie.z},n:ae([0,.3,.95])},{p:{x:Ie.x,y:Ie.y-ve,z:Ie.z},n:ae([0,-.3,.95])}],[{p:Pe,n:_e}]])}};if(ee.length>1){let T=ee[0].S,b=ee[ee.length-1].S,S=U>5&&F?1+(U>9&&g()<.5?1:0):0;for(let A=T+.4+g()*2;A<b-.3;){if(g()<.6){let _=.5+g()*1.4,B=1;S&&g()<.6?(_=Math.min(8,U*(.45+g()*.3)),S--,B=1.7):g()<.2&&(_=Math.min(3.5,1.6+g()*2.2)),J(A,_,B)}A+=(F?1.2:2.2)+g()*(F?1.5:3.4)}for(;S>0;S--)J(T+(b-T)*(.2+.6*g()),Math.min(8,U*(.45+g()*.25)),1.7);if(U<=1.01&&o.yBottom>1)for(let A of[.1,.9])for(let _=0;_<3;_++)J(T+(b-T)*(A+(g()-.5)*.1),.9+g()*1.1,_?1.2:1.8)}let ue=0,ne=()=>qe(v*5.31+ue++*.773+.9,o.x0*.41+o.yTop*2.3+17.7),de=t?[0,.5,1]:[0,.35,.7,1],ye=t?[1,.55,0]:[1,.75,.45,0],R=(T,b,S,A,_,B,O,K,Q)=>{let oe=ae([B*.8,.78,.62]);N(de.map((te,ce)=>{let fe=_*.5*ye[ce],le=T+B*te*te,me=b+A*te,ve=S+O*te*te;return ce===de.length-1?[{p:{x:le,y:me,z:ve},n:oe}]:[{p:{x:le-K*fe,y:me,z:ve-Q*fe},n:oe},{p:{x:le+K*fe,y:me,z:ve+Q*fe},n:oe}]}),1)},P=(T,b,S,A,_,B=0)=>{let O=t?3:3+Math.floor(ne()*4);for(let K=0;K<O;K++){let Q=ne()*Math.PI*2,oe=ne()*_,te=A*(.35+.65*ne()),ce=(ne()-.5)*1.2;R(T+Math.cos(Q)*oe,b-.02,S+Math.sin(Q)*oe*.7,te,.045+.04*ne(),((ne()-.5)*.6+B*.3)*te,(ne()-.3)*.3*te,Math.cos(ce),Math.sin(ce)*.5)}};{let T=h.length/3,b=0,S=()=>qe(v*2.19+b++*.611+.7,o.x0*.53+o.yTop*1.9+23.1);for(let A=D[0].S+.15+S()*.9;A<C-.1;){let _=L(A);if(_.k>.6&&_.edge!=="B"&&S()<.62){let B=t?4:5+Math.floor(S()*5),O=.26+Math.pow(S(),1.2)*.3,K=.1+S()*.18;for(let Q=0;Q<B;Q++){let oe=(S()-.5)*2*K,te=.07+S()*.07,ce=_.x+_.tx*oe-_.nx*te,fe=_.z+_.tz*oe-_.nz*te,le=O*(.5+.5*S()),me=(.2+.4*S())*le,ve=(S()-.5+oe*1.5)*.6*le;R(ce,l-.015,fe,le,.05+.04*S(),_.nx*me+_.tx*ve,_.nz*me+_.tz*ve,_.tx,_.tz)}}A+=.5+S()*1.5}p.push([T,h.length/3])}let Y=(T,b,S,A,_)=>{let B=Math.max(3,Math.round((b-T)/(t?.1:.04))),O=[];for(let ce=T+ne()*.15;ce<b+.1;ce+=.14+ne()*.22)O.push({c:ce,w:.14+ne()*.16,a:_*(.3+.7*Math.pow(ne(),1.5))});let K=ce=>{let fe=.03+.03*Ye(ce*9+v,2.2);for(let me of O)fe=Math.max(fe,me.a*Ot((ce-me.c)/me.w));let le=Math.min(1,(ce-T)/.06,(b-ce)/.06);return fe*Math.max(0,le)},Q=[[-.14,.035],[-.04,.075],[0,.06],[1,.012]],oe=h.length/3,te=Q.length;for(let ce=0;ce<=B;ce++){let fe=T+(b-T)*ce/B,le=K(fe);for(let[me,ve]of Q){let _e=me===1?S+le:S+me,Pe=me===1?.2:me<-.1?-.3:.45,Ie=ae([0,Pe,1]);f(fe,_e,A+ve,...Ie)}}for(let ce=0;ce<B;ce++)for(let fe=0;fe+1<te;fe++){let le=oe+ce*te+fe,me=le+te,ve=le+1,_e=me+1;u.push(le,me,ve,me,_e,ve)}$.push([oe,h.length/3])},$=[],he=[];{let T=0,b=()=>qe(v*6.11+T++*.533+.4,o.x0*.37+o.yTop*2.9+31.7),S=o.z1+a.dz,A=s.yTop,_=i.filter(Q=>Q.edge==="F"),B=Q=>{let oe=_[0];for(let te of _)Math.abs(te.x-Q)<Math.abs(oe.x-Q)&&(oe=te);return oe.z},O=(Q,oe)=>{let te=r.setMask(Q),ce=r.crumble(Q);return A-te*Math.max(.04,.1+ce.drop+ce.side)-te*ce.tilt*be.clamp((oe-(S-.7))/.7,0,1)},K=(Q,oe,te,ce)=>{let fe=B(Q),le=h.length/3,me=[],ve=Q,_e=(b()-.5)*.12;me.push([ve,l-.05,fe-.07]);for(let et of[.2,.55,.85]){let We=be.lerp(fe+.02,S-.06,et);ve+=_e*.4+(b()-.5)*.03,me.push([ve,O(ve,We)+.014,We])}let Pe=O(ve,S);me.push([ve+_e*.3,Pe-.03,S+.05]);let Ie=t?2:Math.max(2,Math.round(oe/.12));for(let et=1;et<=Ie;et++){let We=et/Ie;me.push([ve+_e*(.3+We)+Math.sin(We*5+Q*7)*.02,Pe-.08-oe*We,S+.09+.02*We])}let ct=me.map((et,We)=>{let X=te*.5*(1-.75*Math.pow(We/(me.length-1),1.5)),se=We>=4?[0,.1,1]:ae([0,.42,.9]);return[{p:{x:et[0]-X,y:et[1],z:et[2]},n:se},{p:{x:et[0]+X,y:et[1],z:et[2]},n:se}]}),dt=me[me.length-1];ct[ct.length-1]=[{p:{x:dt[0],y:dt[1]-.02,z:dt[2]},n:[0,.1,1]}],N(ct,2),(ce?he:$).push([le,h.length/3])};for(let Q of r.feats){if(!Q.set)continue;let oe=1+Math.floor(b()*2.6);for(let te=0;te<oe;te++){let ce=Q.c+(b()-.5)*1.5*Q.hw;K(ce,.1+Math.pow(b(),1.5)*(te===0?.6:.3),.035+b()*.04,!1)}b()<.5&&K(Q.c+(b()-.5)*Q.hw,.3+b()*.6,.07+b()*.04,!0)}}for(let T of e)if(T.kind==="wall"){let b=T.side,S=T.xw,A=Math.min(.6,.2+.3*T.h);for(let K=o.z0+.2+ne()*.2;K<n-.05;K+=.2+ne()*.28){let Q=Tt(-.2,1.1,K);P(S-b*(.05+ne()*.22),l,K,A*(1-.6*Q)*(.6+.5*ne()),.12,b)}let _=Math.max(n-.08,o.z1+.16),B=S-b*.1,O=S+b*Math.min(.45,.2+.12*T.h);Y(Math.min(B,O),Math.max(B,O),l,_,Math.min(.26,.1+.06*T.h))}else if(T.kind==="base"){for(let b=T.x0-.02+ne()*.12;b<T.x1+.02;b+=.16+ne()*.26)ne()<.35||P(b,l,T.z1+.1+ne()*.1,.08+ne()*.16,.07);for(let[b,S]of[[T.x0,-1],[T.x1,1]])for(let A=T.z0+.05+ne()*.1;A<T.z1+.12;A+=.18+ne()*.22)P(b+S*(.04+ne()*.12),l,A,(.14+.28*ne())*(1-.5*Tt(-.3,.6,A)),.07,-S);for(let b=T.x0-.04+ne()*.3;b<T.x1-.1;){let S=.25+ne()*.45,A=Math.min(T.x1+.04,b+S);ne()<.7&&Y(b,A,l+.1,T.z1+.17,.12+ne()*.1),b=A+.2+ne()*.5}}let re=new je;re.setAttribute("position",new Ae(h,3)),re.setAttribute("normal",new Ae(c,3)),re.setIndex(u),vn(re,l);{let T=re.attributes.color,b=re.attributes.position,S=new I,A=at(G.grassMid),_=at(G.grassDeep),B=at(G.grassTip),O=at(6187572);if(d){let[K,Q,oe]=d;for(let te=K;te<Q;te++){let ce=(te-K)%oe;if(ce<1||ce>4)continue;let fe=.62+.55*Tt(.3,.75,Ye(b.getX(te)*1.9+b.getZ(te)*1.3+v,5.7));T.setXYZ(te,T.getX(te)*fe,T.getY(te)*fe,T.getZ(te)*fe)}}for(let[K,Q]of p)for(let oe=K;oe<Q;oe++){let te=be.clamp((b.getY(oe)-l+.02)/.4,0,1),ce=Ye(b.getX(oe)*3.1,b.getZ(oe)*2.3+1.7);S.copy(_).multiplyScalar(.8).lerp(ce>.55?O:A,Math.min(1,te*2.2)).lerp(B,Math.min(1,Math.max(0,te-.3)*1.6)*.8),T.setXYZ(oe,S.r,S.g,S.b)}}if(he.length){let T=re.attributes.color,b=re.attributes.position;for(let[S,A]of he)for(let _=S;_<A;_++){let B=.1+.06*Ye(b.getX(_)*6.1,b.getY(_)*5.3);T.setXYZ(_,B*1.1,B,B*.8)}}if($.length){let T=re.attributes.color,b=re.attributes.position,S=at(G.grassMid),A=at(G.grassDeep),_=new I;for(let[B,O]of $)for(let K=B;K<O;K++){let Q=b.getY(K);_.copy(S).lerp(A,be.clamp(.55+(l-Q)*1.5,.45,.95)),_.multiplyScalar(.55+.4*Ye(b.getX(K)*2.1+b.getZ(K),Q*3.1+1.3)),T.setXYZ(K,_.r,_.g,_.b)}}return re.setAttribute("topDist",new Ee(new Float32Array(re.attributes.position.count),1)),re}function A0(o){let e=$e.low,t=o.seed??0,s=Ca(o),i=s.courses[s.courses.length-1],a=o.x0-i.dxL,n=o.x1+i.dxR,r=o.z0,l=o.z1+i.dz,h=o.yTop+.03,c=0,u=()=>qe(t*8.31+c++*.719+.6,o.x0*.29+o.yTop*1.7+41.3),f=[];for(let P=0,Y=1+(u()<.5?1:0);P<Y;P++)f.push({s:u(),w:.035+u()*.05,d:.2+u()*.25});let p=[];for(let P=0,Y=1+Math.floor(u()*2);P<Y;P++)p.push({x:a+.2+u()*(n-a-.4),w:.12+u()*.18});let d=.32,x=[],M=[],v=[],m=a+d+.08,g=n-d-.08,y=Math.max(0,g-m),w=y*(.45+u()*.3),z=m+u()*(y-w),E=z+w,H=P=>y<.3?0:Tt(0,.22,Math.min(P-z,E-P)),D=[],L=(P,Y,$,he,re,T,b)=>{let S=Math.hypot($-P,he-Y),A=Math.max(2,Math.round(S/(e?.14:.07)));for(let _=0;_<A;_++){let B=_/A;D.push({x:P+($-P)*B,z:Y+(he-Y)*B,nx:re,nz:T,side:b})}};L(a+d,l,n-d,l,0,1,"F");for(let P=0;P<5;P++){let Y=Math.PI/2-Math.PI/2*(P/5);D.push({x:n-d+Math.cos(Y)*d,z:l-d+Math.sin(Y)*d,nx:Math.cos(Y),nz:Math.sin(Y),side:"C"})}L(n,l-d,n,r+d,1,0,"R");for(let P=0;P<5;P++){let Y=-(Math.PI/2)*(P/5);D.push({x:n-d+Math.cos(Y)*d,z:r+d+Math.sin(Y)*d,nx:Math.cos(Y),nz:Math.sin(Y),side:"C"})}L(n-d,r,a+d,r,0,-1,"B");for(let P=0;P<5;P++){let Y=-Math.PI/2-Math.PI/2*(P/5);D.push({x:a+d+Math.cos(Y)*d,z:r+d+Math.sin(Y)*d,nx:Math.cos(Y),nz:Math.sin(Y),side:"C"})}L(a,r+d,a,l-d,-1,0,"L");for(let P=0;P<5;P++){let Y=Math.PI-Math.PI/2*(P/5);D.push({x:a+d+Math.cos(Y)*d,z:l-d+Math.sin(Y)*d,nx:Math.cos(Y),nz:Math.sin(Y),side:"C"})}let k=D.length,W=2*(n-a+l-r),N=D.map((P,Y)=>{let $=Y/k,he=Math.max(0,P.nz)**2,re=Math.max(0,-P.nz)**2,T=P.nx*P.nx,b=he+re+T,S=Ye($*W*3.2+t*1.7,1.3),A=((.07+.2*S)*he+(.05+.1*S)*re+(.1+.22*S)*T)/b;A+=.05*(Ye($*W*9+t,8.8)-.5);for(let B of f){let O=Math.abs(($-B.s+1.5)%1-.5);A+=B.d*Ot(O/B.w)}let _=0;if(P.side==="F"){for(let B of p)_=Math.max(_,Ot((P.x-B.x)/B.w));_=Math.max(_,H(P.x))}return A=Math.min(A,.3*Math.min(n-a,l-r),d-.02),A=be.lerp(A,-.015,_),{x:P.x-P.nx*A,z:P.z-P.nz*A,nx:P.nx,nz:P.nz,ov:_}}),ae=0,ie=0;for(let P of N)ae+=P.x,ie+=P.z;ae/=k,ie/=k;let C=e?[1,.5]:[1,.68,.36];for(let P of C)for(let Y of N){let $=ae+(Y.x-ae)*P,he=ie+(Y.z-ie)*P;x.push($,h+.03*(1-P*P),he);let re=(Ye($*5.3+t,he*5.3)-.5)*1.7+Y.nx*P*.6,T=(Ye($*5.3+7.7,he*5.3+t)-.5)*1.7+Y.nz*P*.6,b=Math.hypot(re,1,T);M.push(re/b,1/b,T/b)}x.push(ae,h+.03,ie),M.push(0,1,0);let U=C.length*k,F=0;for(let P=0;P<k;P++){let Y=N[P],$=N[(P+1)%k];F+=Y.x*$.z-$.x*Y.z}let ee=(P,Y,$)=>F<0?v.push(P,Y,$):v.push(P,$,Y);for(let P=0;P+1<C.length;P++)for(let Y=0;Y<k;Y++){let $=(Y+1)%k,he=P*k+Y,re=P*k+$,T=(P+1)*k+Y,b=(P+1)*k+$;ee(he,re,T),ee(re,b,T)}for(let P=0;P<k;P++)ee((C.length-1)*k+P,(C.length-1)*k+(P+1)%k,U);let J=v.length,ue=x.length/3;for(let P of N){let Y=.035+P.ov*(.06+.08*Ye(P.x*3.7+t,3.3));for(let[$,he,re]of[[.025,.012,.75],[.04+P.ov*.03,Y,.3]]){x.push(P.x+P.nx*$,h-he,P.z+P.nz*$);let T=Math.hypot(P.nx,re,P.nz);M.push(P.nx/T,re/T,P.nz/T)}}let ne=2;for(let P=0;P<k;P++){let Y=(P+1)%k,$=P,he=Y,re=ue+P*ne,T=ue+Y*ne;v.push($,re,he,he,re,T,re,re+1,T,T,re+1,T+1)}let de=new je;de.setAttribute("position",new Ae(x,3)),de.setAttribute("normal",new Ae(M,3)),de.setIndex(v);{let P=de.index.array,Y=de.attributes.position.array,$=J,he=A=>new j(Y[P[A]*3],Y[P[A]*3+1],Y[P[A]*3+2]),re=he($),T=he($+1),b=he($+2),S=new j().subVectors(T,re).cross(new j().subVectors(b,re));if(S.x*N[0].nx+S.z*N[0].nz<0){let A=Array.from(P);for(let _=J;_<A.length;_+=3){let B=A[_+1];A[_+1]=A[_+2],A[_+2]=B}de.setIndex(A)}}vn(de,h);let ye=de.attributes.color;for(let P=ue;P<x.length/3;P++)ye.setXYZ(P,ye.getX(P)*.7,ye.getY(P)*.7,ye.getZ(P)*.7);let R=new Float32Array(de.attributes.position.count).fill(-1);for(let P=0;P<C.length;P++)for(let Y=0;Y<k;Y++)R[P*k+Y]=-(2-C[P]);return R[U]=-2,de.setAttribute("topDist",new Ee(R,1)),de}function vn(o,e){let t=o.attributes.position,s=new Float32Array(t.count*3),i=at(G.grassTop),a=at(G.grassMid),n=at(G.grassDeep),r=at(G.grassTip),l=new I;for(let h=0;h<t.count;h++){let c=t.getY(h),u=t.getX(h),f=t.getZ(h),p=e-c;if(p<.06)l.copy(i).lerp(r,be.clamp((Ye(u*.6,f*.6)-.35)*.9,0,.45));else{let d=be.clamp(p/.55,0,1);l.copy(a).lerp(n,d),l.multiplyScalar(.62+.55*Ye(u*1.3+f*.9,c*.8+3.3))}s[h*3]=l.r,s[h*3+1]=l.g,s[h*3+2]=l.b}o.setAttribute("color",new Ee(s,3))}function Aa(o){let e=z0(_0(o.ends&&o.cap===!1?{...o,yTop:o.yTop+.1}:o));e.clearGroups();let t={o,grass:null,collars:[],pads:[]},s=H0(t);if(o.cap!==!1)t.grass=dn(o,t.collars);else if(o.pad!==!1&&!o.ends){let i=A0(o),a=(o.x0+o.x1)/2,n=null;for(let r of Ao)r!==t&&r.grass&&(!n||Math.abs((r.o.x0+r.o.x1)/2-a)<Math.abs((n.o.x0+n.o.x1)/2-a))&&(n=r);n?(n.pads.push(i),s.add(n)):t.grass=i}for(let i of s){let a=dn(i.o,i.collars);if(i.pads.length){let n=Le([a,...i.pads],!1);a.dispose(),a=n}i.grass.copy(a),a.dispose()}return{rock:e,grass:t.grass}}var Ao=[],Ra=!1;function H0(o){Ra||(Ra=!0,queueMicrotask(()=>{Ao.length=0,Ra=!1}));let e=new Set,t=(s,i)=>{let a=s.o,n=i.o;if(a.cap===!1||n.z1<a.z0||n.z0>a.z1)return!1;let r=n.yTop>a.yTop+.5&&n.yBottom<a.yTop-.01;if(r&&Math.abs(a.x1-n.x0)<.06)s.collars.push({kind:"wall",side:1,xw:a.x1,h:n.yTop-a.yTop});else if(r&&Math.abs(a.x0-n.x1)<.06)s.collars.push({kind:"wall",side:-1,xw:a.x0,h:n.yTop-a.yTop});else if(Math.abs(n.yBottom-a.yTop)<.06&&n.x0<a.x1-.1&&n.x1>a.x0+.1)s.collars.push({kind:"base",x0:Math.max(a.x0,n.x0),x1:Math.min(a.x1,n.x1),z0:n.z0,z1:n.z1});else return!1;return!0};for(let s of Ao)s.o.cap!==!1&&t(s,o)&&s.grass&&e.add(s),o.o.cap!==!1&&t(o,s);return Ao.push(o),e}function z0(o){return o.attributes.uv&&o.deleteAttribute("uv"),o}var L0=`
uniform float uTime;
vec3 windOffset(vec3 wpos, float h, float strength) {
  float gust = smoothstep(0.55, 1.0, sin(uTime * 0.7 - wpos.x * 0.18 + wpos.z * 0.05) * 0.5 + 0.5);
  float w = sin(uTime * 1.9 + wpos.x * 0.8 + wpos.z * 0.35) * 0.55 + sin(uTime * 3.7 + wpos.x * 1.9) * 0.2;
  float amt = (w + gust * 1.3) * strength * h * h;
  return vec3(amt, -abs(amt) * 0.35, amt * 0.35);
}`;function xn({color:o=16777215,wind:e=.25,vertexColors:t=!0,rim:s=.5,side:i=tt}={}){let a=new bs({color:o,gradientMap:Is(),vertexColors:t,side:i});return a.onBeforeCompile=n=>{n.uniforms.uTime=ze.uTime,n.uniforms.uWind={value:e},n.uniforms.uSunDirView=ze.uSunDirView,n.uniforms.uRim={value:s},n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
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
gl_Position = projectionMatrix * mvPosition;`),!$e.low&&(n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
uniform vec3 uSunDirView; uniform float uRim;`).replace("#include <opaque_fragment>",`
{ vec3 nV = normalize(normal); vec3 vV = normalize(vViewPosition);
  float fres = 1.0 - clamp(abs(dot(nV, vV)), 0.0, 1.0);
  outgoingLight += diffuseColor.rgb * pow(fres, 3.0) * uRim * 0.6; }
#include <opaque_fragment>`))},a.customProgramCacheKey=()=>$e.low?"windtoon-v2-lite":"windtoon-v2",a}function P0(o=.5,e=.09,t=.12){let s=new Ze(e,o,1,3);s.translate(0,o/2,0);let i=s.attributes.position;for(let a=0;a<i.count;a++){let r=i.getY(a)/o;i.setX(a,i.getX(a)*(1-r*.92)),i.setZ(a,i.getZ(a)+r*r*t)}return s.computeVertexNormals(),s}function D0(o=0){let e=[];for(let u=0;u<10;u++){let f=u/10*Math.PI*2+o,p=.24+(u*37+Math.round(o*11))%10/10*.26,d=P0(p,.15,.12+u%3*.06);d.rotateZ(Math.cos(f)*.45),d.rotateX(Math.sin(f)*.35),d.rotateY(f),e.push(d)}let s=Le(e.map(u=>u.toNonIndexed()),!1),i=s.attributes.position,a=new Float32Array(i.count*3),n=new I(G.grassDeep),r=new I(G.grassMid),l=new I(G.grassTip),h=new I;for(let u=0;u<i.count;u++){let f=be.clamp(i.getY(u)/.55,0,1);f<.5?h.copy(n).lerp(r,f*2):h.copy(r).lerp(l,(f-.5)*2),a[u*3]=h.r,a[u*3+1]=h.g,a[u*3+2]=h.b}s.setAttribute("color",new Ee(a,3)),s.deleteAttribute("uv"),s.computeVertexNormals();let c=s.attributes.normal;for(let u=0;u<c.count;u++)c.setY(u,c.getY(u)*.3+.9);return c.needsUpdate=!0,s}var G0=null;function yn(o){let e=G0??=D0(.3);e.userData.persistent=!0;let t=xn({wind:.35,rim:.4}),s=new it(e,t,o.length),i=new Xe,a=new ot,n=new j,r=new mt;return o.forEach((l,h)=>{r.set(0,h*2.399%(Math.PI*2),0),a.setFromEuler(r);let c=l.s??1;n.set(c,c*(.85+h*7%5*.08),c),i.compose(new j(l.x,l.y,l.z),a,n),s.setMatrixAt(h,i)}),s.instanceMatrix.needsUpdate=!0,s.castShadow=!1,s.receiveShadow=!0,s}function F0(){let o=[];for(let c=0;c<5;c++){let u=new Se(.09,10,6);u.scale(1,.32,.62),u.translate(.1,0,0),u.rotateY(c/5*Math.PI*2),o.push(u)}let e=new Se(.06,10,6);e.scale(1,.6,1),e.translate(0,.025,0);let t=new Ne(.014,.018,.5,5);t.translate(0,-.25,0);let s=new Se(.06,8,5);s.scale(1.6,.25,.7),s.translate(.08,-.32,0),s.rotateY(.6);let i=[...o,e,t,s].map(c=>{let u=c.index?c.toNonIndexed():c;return u.deleteAttribute("uv"),u}),a=[],n=new I(1,1,1),r=new I(G.flowerYellow),l=new I(G.grassDeep);i.forEach((c,u)=>{let f=u<5?n:u===5?r:l,p=new Float32Array(c.attributes.position.count*3);for(let d=0;d<p.length;d+=3)p[d]=f.r,p[d+1]=f.g,p[d+2]=f.b;c.setAttribute("color",new Ee(p,3))});let h=Le(i,!1);return h.translate(0,.5,0),h}var B0=null;function wn(o,e=[G.flowerMagenta,G.flowerWhite,G.flowerYellow,G.flowerViolet,G.flowerOrange]){let t=B0??=F0();t.userData.persistent=!0;let s=xn({wind:.5,rim:.6,side:xs}),i=new it(t,s,o.length),a=new Xe,n=new ot,r=new mt,l=new j,h=new I;return o.forEach((c,u)=>{r.set((u*13%7-3)*.05,u*1.7,(u*5%7-3)*.06),n.setFromEuler(r);let f=(c.s??1)*(.85+u*3%5*.08);l.set(f,f*(.8+u*11%7*.07),f),a.compose(new j(c.x,c.y,c.z),n,l),i.setMatrixAt(u,a),h.setHex(c.color??e[u%e.length]),i.setColorAt(u,h)}),s.onBeforeCompile=(c=>u=>{c(u),u.vertexShader=u.vertexShader.replace("#include <color_vertex>",`
vColor = vec4( 1.0 );
#ifdef USE_COLOR
  vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
  float isPetal = step(0.95, min(color.r, min(color.g, color.b)));
  vColor.rgb = mix(vColor.rgb, vColor.rgb * instanceColor.rgb, isPetal);
#endif`)})(s.onBeforeCompile),s.customProgramCacheKey=()=>$e.low?"flower-v2-lite":"flower-v2",i.instanceMatrix.needsUpdate=!0,i.instanceColor.needsUpdate=!0,i.castShadow=!0,i.receiveShadow=!0,i}function bn({count:o=70,area:e={x0:-16,x1:16,y0:0,y1:8,z0:-4,z1:5}}={}){let t=new Float32Array(o*3),s=new Float32Array(o);for(let r=0;r<o;r++)t[r*3]=e.x0+Math.random()*(e.x1-e.x0),t[r*3+1]=e.y0+Math.random()*(e.y1-e.y0),t[r*3+2]=e.z0+Math.random()*(e.z1-e.z0),s[r]=Math.random()*100;let i=new je;i.setAttribute("position",new Ee(t,3)),i.setAttribute("seed",new Ee(s,1));let a=new He({uniforms:{uTime:ze.uTime,uColor:{value:new I(16774832)},uPx:{value:1}},vertexShader:`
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
        gl_FragColor = vec4(uColor * (1.2 + cross), (a + cross*0.5) * vA); }`,transparent:!0,depthWrite:!1,blending:bt}),n=new bo(i,a);return n.frustumCulled=!1,{points:n,setPixelRatio:r=>{a.uniforms.uPx.value=r}}}var W0=`
uniform float uTime;
vec3 windOffset(vec3 wpos, float h, float strength) {
  float gust = smoothstep(0.55, 1.0, sin(uTime * 0.6 - wpos.x * 0.16 + wpos.z * 0.05) * 0.5 + 0.5);
  float w = sin(uTime * 1.6 + wpos.x * 0.7 + wpos.z * 0.35) * 0.5 + sin(uTime * 3.3 + wpos.x * 1.7 + wpos.y) * 0.2;
  float amt = (w + gust * 1.1) * strength * h * h;
  return vec3(amt, -abs(amt) * 0.3, amt * 0.4);
}`;function Ha({wind:o=.2,rim:e=.5,translucency:t=.35,tint:s=!0,side:i=tt}={}){let a=new bs({color:16777215,gradientMap:Is(),vertexColors:!0,side:i});return a.onBeforeCompile=n=>{n.uniforms.uTime=ze.uTime,n.uniforms.uWind={value:o},n.uniforms.uSunDirView=ze.uSunDirView,n.uniforms.uRim={value:e},n.uniforms.uTrans={value:t},n.uniforms.uTransCol={value:new I(G.grassTip)},n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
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
gl_Position = projectionMatrix * mvPosition;`),!$e.low&&(n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
uniform vec3 uSunDirView; uniform float uRim; uniform float uTrans; uniform vec3 uTransCol;`).replace("#include <opaque_fragment>",`
{ vec3 nV = normalize(normal); vec3 vV = normalize(vViewPosition);
  float fres = 1.0 - clamp(abs(dot(nV, vV)), 0.0, 1.0);
  outgoingLight += diffuseColor.rgb * pow(fres, 3.0) * uRim * 0.6;
  // back-lit leaves glow golden-green when the sun is behind them (subsurface fake)
  float back = clamp(dot(-vV, uSunDirView), 0.0, 1.0);
  float thru = clamp(-dot(nV, uSunDirView) , 0.0, 1.0);
  outgoingLight += uTransCol * diffuseColor.rgb * (back * 0.6 + thru * 0.4) * uTrans; }
#include <opaque_fragment>`))},a.customProgramCacheKey=()=>$e.low?"foliage-v2-lite":"foliage-v2",a}function Tn(o,e,t){let s=o.attributes.position,i=new Float32Array(s.count*3),a=e.map(r=>new I(r)),n=new I;for(let r=0;r<s.count;r++){let l=be.clamp(s.getY(r)/t,0,.999)*(a.length-1),h=Math.floor(l);n.copy(a[h]).lerp(a[h+1],l-h),i[r*3]=n.r,i[r*3+1]=n.g,i[r*3+2]=n.b}o.setAttribute("color",new Ee(i,3))}function Ts(o){let e=o.index?o.toNonIndexed():o;for(let t of Object.keys(e.attributes))t!=="position"&&t!=="normal"&&e.deleteAttribute(t);return e}function N0(o=1,e=9){let t=[],s=[];for(let a=0;a<=e;a++){let n=a/e;s.push(new j(n*o,Math.sin(n*Math.PI*.85)*o*.42-n*n*o*.12,0))}for(let a=1;a<e;a++){let n=s[a],l=s[a+1].clone().sub(n).normalize(),c=.2*(1-a/e*.75)*o;for(let u of[-1,1]){let f=new je,p=new j(0,0,u),d=n.clone().addScaledVector(p,c).addScaledVector(l,c*.45).add(new j(0,-c*.25,0)),x=n.clone().addScaledVector(l,-c*.18),M=n.clone().addScaledVector(l,c*.3),v=n.clone().addScaledVector(p,c*.5).addScaledVector(l,c*.1).add(new j(0,c*.06,0)),m=[x,v,d,x,d,M,M,d,v];f.setAttribute("position",new Ae(m.flatMap(g=>[g.x,g.y,g.z]),3)),f.computeVertexNormals(),t.push(f)}}let i=new ws(s);return t.push(Ts(new Vs(i,e,.018*o,4,!1))),Le(t.map(Ts),!1)}function O0(o=9,e=.95){let t=[];for(let a=0;a<o;a++){let n=N0(e*(.8+a*37%10/45),9);n.rotateZ(.25+a*13%5*.06),n.rotateY(a/o*Math.PI*2+a%2*.2),t.push(n)}let s=Le(t,!1);Tn(s,[G.leafDark,G.grassMid,G.grassTop,G.grassTip],.55);let i=s.attributes.normal;for(let a=0;a<i.count;a++)i.setY(a,i.getY(a)*.4+.8);return s}function za(o=5,e=1){let t=[];for(let i=0;i<o;i++){let a=e*(.75+i*7%5*.08),n=a*.55,r=8,l=[],h=[];for(let p=0;p<=r;p++){let d=p/r,x=Math.sin(Math.pow(d,.8)*Math.PI)*n*(d<.15?.7:1),M=Math.sin(d*Math.PI*.7)*a*.28-d*d*a*.2,v=d*a;for(let m of[-1,0,1])l.push(v,M+(m===0?.03*a:-.05*a*Math.abs(m)),m*x*.5)}for(let p=0;p<r;p++)for(let d=0;d<2;d++){let x=p*3+d,M=x+1,v=x+3,m=x+4;h.push(x,v,M,M,v,m)}let c=new je;c.setAttribute("position",new Ae(l,3)),c.setIndex(h),c.computeVertexNormals();let u=new Ne(.018*e,.03*e,.55*e,5);u.translate(0,.27*e,0),u.rotateZ(-.35),c.translate(0,0,0),c.rotateZ(.5+i*3%4*.1),c.translate(.16*e,.5*e,0);let f=Le([Ts(c),Ts(u)],!1);f.rotateY(i/o*Math.PI*2+i*.4),t.push(f)}let s=Le(t,!1);return Tn(s,[G.leafDark,G.leafTeal,G.grassMid,G.grassTop],1.2*e),s}function Sn(o,e,{yawJitter:t=!0,tintVar:s=.12}={}){let i=new Xe,a=new ot,n=new mt,r=new j,l=new I;e.forEach((h,c)=>{n.set((c*13%7-3)*.03,t?c*2.399:h.ry||0,(c*5%7-3)*.04),a.setFromEuler(n);let u=h.s??1;r.set(u,u*(.9+c*11%5*.05),u),i.compose(new j(h.x,h.y,h.z),a,r),o.setMatrixAt(c,i);let f=1-s/2+c*29%11/10*s;l.setRGB(f,f*(1+(c%3-1)*.03),f),h.dark&&l.multiplyScalar(h.dark),o.setColorAt(c,l)}),o.instanceMatrix.needsUpdate=!0,o.instanceColor&&(o.instanceColor.needsUpdate=!0)}var En=null,Mn=null;function kn(o,e={}){(En??=O0()).userData.persistent=!0;let t=new it(En,Ha({wind:.28,translucency:.4}),o.length);return Sn(t,o,e),t.castShadow=!0,t.receiveShadow=!0,t}function Rn(o,e={}){(Mn??=za(5,1)).userData.persistent=!0;let t=new it(Mn,Ha({wind:.16,translucency:.5,rim:.55}),o.length);return Sn(t,o,e),t.castShadow=!0,t.receiveShadow=!0,t}function _n(o){let e=[],t=new Se(.07,6,4);t.scale(1.4,.25,.8),o.forEach((f,p)=>{let d=f.len??2,x=[],M=8;for(let g=0;g<=M;g++){let y=g/M;x.push(new j(f.x+Math.sin(y*3+p)*.12,f.y-y*d,f.z+Math.cos(y*2+p)*.06))}let v=new ws(x),m=Ts(new Vs(v,10,.03,4,!1));e.push(m);for(let g=1;g<9;g++){let y=g/9,w=v.getPoint(y),z=t.clone();z.rotateZ((g%2?1:-1)*.6),z.rotateY(g*1.3+p),z.translate(w.x+(g%2?.07:-.07),w.y,w.z+.03),e.push(Ts(z))}});let s=Le(e,!1),i=s.attributes.position,a=new Float32Array(i.count*3),n=new I(G.leafDark),r=new I(G.grassTop),l=new I;for(let f=0;f<i.count;f++){let p=f*7%13/13;l.copy(n).lerp(r,.35+p*.5),a[f*3]=l.r,a[f*3+1]=l.g,a[f*3+2]=l.b}s.setAttribute("color",new Ee(a,3));let h=Ha({wind:0,translucency:.3}),c=h.onBeforeCompile;h.onBeforeCompile=f=>{c(f),f.vertexShader=f.vertexShader.replace("mvPosition = modelViewMatrix * mvPosition;",`
  mvPosition.x += sin(uTime * 1.3 + mvPosition.x * 0.8) * 0.06 * clamp(-mvPosition.y * 0.0 + 1.0, 0.0, 1.0);
  mvPosition = modelViewMatrix * mvPosition;`)},h.customProgramCacheKey=()=>$e.low?"vines-v2-lite":"vines-v2";let u=new Me(s,h);return u.castShadow=!0,u}function Cn(o=6,e={x0:-10,x1:10,y0:1,y1:5,z0:-2,z1:3}){let t=new Ze(.22,.18);t.translate(.11,0,0);let s=new He({uniforms:{uA:{value:new I(2078975)},uB:{value:new I(666250)}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`uniform vec3 uA; uniform vec3 uB; varying vec2 vUv;
      void main(){ vec2 p = vUv - vec2(0.0, 0.5); float r = length(p * vec2(1.0, 1.3));
        if (r > 0.62) discard; vec3 c = mix(uA, uB, smoothstep(0.25, 0.6, r)); c = mix(c, vec3(0.05), smoothstep(0.52, 0.6, r));
        gl_FragColor = vec4(c, 1.0);
        #include <colorspace_fragment>
      }`,side:tt}),i=[],a=new Fe;for(let r=0;r<o;r++){let l=new Fe,h=new Me(t,s),c=new Me(t,s);c.scale.x=-1,l.add(h,c),a.add(l),i.push({b:l,l:h,r:c,ph:r*1.7,cx:be.lerp(e.x0,e.x1,(r+.5)/o),cy:be.lerp(e.y0,e.y1,r*37%10/10),cz:be.lerp(e.z0,e.z1,r*53%10/10)})}function n(r){for(let l of i){let h=r*.5+l.ph;l.b.position.set(l.cx+Math.sin(h)*1.6,l.cy+Math.sin(h*2.3)*.5,l.cz+Math.cos(h*.9)*.8),l.b.rotation.y=Math.atan2(Math.cos(h)*1.6,-Math.sin(h*.9)*.8);let c=Math.sin(r*16+l.ph*3)*1.1;l.l.rotation.y=c,l.r.rotation.y=-c,l.b.rotation.x=-.4}}return{group:a,update:n}}var La="/assets/game/";function An(o){La=o.endsWith("/")?o:`${o}/`}function js(){return La}function Hn(o){return`${La}models/${o}.glb`}function Lo(o,e){return o.setMeshoptDecoder&&!o.meshoptDecoder&&o.setMeshoptDecoder(an),o.loadAsync(Hn(e))}async function zn(o,e){let t=await fetch(e);if(!t.ok)throw new Error(`${t.status} ${e}`);return URL.createObjectURL(await t.blob())}var Da=["env_canopy_wall_a","env_canopy_wall_b","env_canopy_far","env_liana_curtain","env_liana_curtain_b","env_understory_trees","env_fern_cluster_bg","env_palm_cluster","env_fg_leaves","env_fg_leaves_b","env_fg_leaves_c","env_fg_hang","env_shore_plants","env_island_mid","env_giant_trunk","env_strangler_fig","env_snag","env_temple_far","env_ruin_wall_mid","env_rocks_shore","env_cliff_falls","env_cliff_falls_lo","env_temple_ruin","env_ruin_gate","env_ruin_arch"],Ys=new Map,Po=new Map,U0=new ko;function Ln(o,e){if(!o||o.array instanceof Float32Array)return o;let t=new Float32Array(o.count*e);for(let s=0;s<o.count;s++)t[s*e]=o.getX(s),e>1&&(t[s*e+1]=o.getY(s)),e>2&&(t[s*e+2]=o.getZ(s));return new Ee(t,e)}function V0(o,e){let t=[];return e.scene.updateMatrixWorld(!0),e.scene.traverse(s=>{if(!s.isMesh)return;let i=s.geometry.clone();if(i.setAttribute("position",Ln(i.attributes.position,3)),i.attributes.normal&&i.setAttribute("normal",Ln(i.attributes.normal,3)),i.applyMatrix4(s.matrixWorld),i.attributes.normal){let a=i.attributes.normal,n=new j;for(let r=0;r<a.count;r++)n.fromBufferAttribute(a,r).normalize(),a.setXYZ(r,n.x,n.y,n.z)}i.computeBoundingBox(),i.computeBoundingSphere(),t.push({name:s.name,geometry:i,leaves:/Leaves$/.test(s.name)})}),t}async function Pn(o=Da){await Promise.all(o.map(t=>{if(Ys.has(t))return null;if(Po.has(t))return Po.get(t);let s=Lo(U0,t).then(i=>Ys.set(t,V0(t,i))).catch(i=>{console.warn(`[env] missing ${t}`,i?.message??i),Ys.set(t,[])}).finally(()=>Po.delete(t));return Po.set(t,s),s}));let e=new Map;for(let t of o)e.set(t,Ys.get(t)??[]);return e}function Ks(o){return Ys.get(o)??[]}var Pa=new Map;function Dn(o="high"){let e=o==="low"?"lo":"hi";if(Pa.has(e))return Pa.get(e);let t=`${js()}textures/${o==="low"?"env_leaves_lo":"env_leaves"}.webp`,i=zn(`textures/${o==="low"?"env_leaves_lo":"env_leaves"}.webp`,t).then(a=>new Xi().loadAsync(a).finally(()=>URL.revokeObjectURL(a))).then(a=>(a.flipY=!1,a.colorSpace=Wi,a.anisotropy=o==="high"?4:2,a.generateMipmaps=!0,a.minFilter=Fi,a.magFilter=Ws,a.needsUpdate=!0,a)).catch(a=>(console.warn("[env] leaf atlas missing",a?.message??a),null));return Pa.set(e,i),i}var Do={uBackSunView:{value:new j(-.4,.5,-.75)},uWind:{value:1}};function Go(o={}){let e=o.mul instanceof I?o.mul:new I().setScalar(o.mul??1);return{uGradeSat:{value:o.sat??1},uGradeMul:{value:e},uGradeLift:{value:new I(o.liftColor??G.fog).multiplyScalar(o.lift??0)},uMistColor:{value:new I(o.mistColor??G.fog)},uMist:{value:new j(o.mist??0,o.mistY?.[0]??-3,o.mistY?.[1]??4)},uKiss:{value:new De(o.kiss??.3,o.cool??.35)},uKissCol:{value:new j(1,.72,.32)},uCoolTint:{value:new j(.62,.86,.92)}}}var I0={uKissCol:{value:new j(1,.72,.32)},uCoolTint:{value:new j(.62,.86,.92)}},j0=`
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
}`;function Gn(o,e,{sway:t=null}={}){Object.assign(o.uniforms,I0,e),o.uniforms.uTime=ze.uTime,o.uniforms.uWind=Do.uWind,o.uniforms.uBackSunView=Do.uBackSunView,o.uniforms.uSway={value:new Rt(t?.amp??0,t?.h??10,t?.flutter??0,t?.y0??0)},o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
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
  vEnvY = envWorld(transformed).y;`),o.fragmentShader=o.fragmentShader.replace("#include <common>",`#include <common>
${j0}
uniform vec3 uBackSunView;`).replace("#include <color_fragment>",`
#if defined( USE_COLOR_ALPHA )
  diffuseColor.rgb *= vColor.rgb; float envExpo = vColor.a < 0.03 ? 0.3 : vColor.a;
#elif defined( USE_COLOR )
  diffuseColor.rgb *= vColor; float envExpo = 0.5;
#else
  float envExpo = 0.5;
#endif`).replace("#include <tonemapping_fragment>",`${Y0}
#include <tonemapping_fragment>`)}function Fn(o,{rim:e=.45,sheen:t=.12,sway:s=null,key:i=""}={}){let a=Be({vertexColors:!0,rim:e,sheen:t}),n=a.onBeforeCompile;a.onBeforeCompile=(l,h)=>{n(l,h),Gn(l,o,{sway:s})};let r=a.customProgramCacheKey;return a.customProgramCacheKey=()=>`${r()}-envsolid`,a.userData.grade=o,a}function Bn(o,e={}){let t=Be({vertexColors:!0,rim:e.rim??.6,sheen:.1,map:e.map,side:tt});t.alphaTest=e.alphaTest??.45,t.alphaToCoverage=!!globalThis.__ENV_A2C,t.defines={ENV_LEAVES:""};let s=e.trans??.35,i=t.onBeforeCompile;t.onBeforeCompile=(n,r)=>{i(n,r),Gn(n,o,{sway:e.sway}),n.uniforms.uTrans={value:s},n.uniforms.uTransColor={value:new I(G.grassTip).lerp(new I(G.sunGlow),.35)},n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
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
#include <opaque_fragment>`)};let a=t.customProgramCacheKey;return t.customProgramCacheKey=()=>`${a()}-envleaf`,t.userData.grade=o,t}function On(o){let e=o>>>0||1;return()=>(e=e*1664525+1013904223>>>0)/4294967296}var Ga=(o,e,t)=>o+(e-o)*t,$0={env_canopy_wall_a:{amp:.16,h:22,flutter:.03},env_canopy_wall_b:{amp:.16,h:22,flutter:.03},env_canopy_far:{amp:.1,h:25,flutter:0},env_liana_curtain:{amp:.35,h:-14,flutter:.04,y0:0},env_liana_curtain_b:{amp:.35,h:-14,flutter:.04,y0:0},env_understory_trees:{amp:.1,h:9,flutter:.03},env_fern_cluster_bg:{amp:.08,h:2.5,flutter:.03},env_palm_cluster:{amp:.25,h:11,flutter:.04},env_fg_leaves:{amp:.1,h:4,flutter:.02},env_fg_leaves_b:{amp:.1,h:4,flutter:.02},env_fg_leaves_c:{amp:.1,h:4,flutter:.02},env_fg_hang:{amp:.12,h:-5,flutter:.02,y0:0},env_shore_plants:{amp:.07,h:2.5,flutter:.02},env_island_mid:{amp:.06,h:5,flutter:.02},env_giant_trunk:{amp:.05,h:30,flutter:.02},env_strangler_fig:{amp:.05,h:30,flutter:.02},env_snag:{amp:.03,h:20,flutter:.02},env_ruin_wall_mid:{amp:.04,h:8,flutter:.02},env_cliff_falls:{amp:.05,h:26,flutter:.02},env_temple_far:{amp:0,h:20,flutter:0}},Fo={fg:{sat:.62,mul:.6,lift:.012,mist:0,kiss:.1,cool:.45},shore:{sat:.95,mul:.78,lift:0,mist:.1,mistY:[-3.4,-1.5],kiss:.25,cool:.4},near:{sat:.72,mul:.5,lift:0,mist:.12,mistY:[-3.4,-.5],kiss:.35,cool:.4},mid:{sat:.65,mul:.52,lift:.02,mist:.28,mistY:[-3.2,2.5],kiss:.35,cool:.45},back:{sat:.6,mul:.56,lift:.03,mist:.32,mistY:[-3,5],kiss:.4,cool:.4},far:{sat:.55,mul:.52,lift:.04,mist:.28,mistY:[-3,7],kiss:.35,cool:.35},landmark:{sat:.4,mul:.3,lift:0,mist:.08,mistY:[-3,4],kiss:.2,cool:.2},midlow:{sat:.9,mul:.36,lift:0,mist:0,mistY:[-3.2,-1],kiss:.4,cool:.5},landmarkMid:{sat:.35,mul:.4,lift:.015,mist:.1,mistY:[-3,3],kiss:.25,cool:.3},cliff:{sat:.62,mul:.48,lift:0,mist:.18,mistY:[-3,3],kiss:.4,cool:.45},palmNear:{sat:.5,mul:.44,lift:0,mist:.12,mistY:[-3.4,-.5],kiss:.22,cool:.45},palmMidlow:{sat:.62,mul:.34,lift:0,mist:0,mistY:[-3.2,-1],kiss:.25,cool:.5}},q0={"1-1":[{asset:"env_strangler_fig",x:97.3,z:-22.5,s:.62,ry:2.4}]},X0={env_ruin_gate:1.55,env_ruin_arch:1.6},J0={low:{far:.5,back:1,mid:.5,midlow:1,palmMidlow:.7,near:.6,palmNear:.6,shore:.4,fg:1},med:{far:.85,back:1,mid:.95,near:1,shore:1,fg:1},high:{}},$s={env_canopy_wall_a:{to:"env_canopy_far",sx:.85,sy:.9},env_canopy_wall_b:{to:"env_canopy_far",sx:.85,sy:.95},env_cliff_falls:{to:"env_cliff_falls_lo",sx:1,sy:1,tiers:["low"]}},Z0={low:new Set(["back","mid","near","cliff"]),med:new Set(["back"]),high:new Set},Ba=class{constructor(e,{grade:t,chunk:s=0,atlas:i,tier:a,mat:n={},vault:r=null}){this.name=e,this.vault=r,this.tier=a,this.keep=J0[a]?.[e]??1,this.thin=On(e.length*977+31),this.grade=Go(t),this.chunk=s,this.atlas=i,this.matOpts=n,this.items=new Map,this.mats=new Map}place(e,t,s,i,a={}){if(this.vault?.(t,i))return!1;if(Z0[this.tier]?.has(this.name)&&$s[e]&&(!$s[e].tiers||$s[e].tiers.includes(this.tier))&&Ks($s[e].to).length){let h=$s[e];a={...a,sx:(a.sx??a.s??1)*h.sx,sy:(a.sy??a.s??1)*h.sy,sz:a.sz??a.s??1},e=h.to}if(!Ks(e).length||this.keep<1&&!a.landmark&&this.thin()>this.keep)return!1;let n=a.s??1,r=new Xe().compose(new j(t,s,i),new ot().setFromEuler(new mt(a.rx??0,a.ry??0,a.rz??0,"ZYX")),new j(a.sx??n,a.sy??n,a.sz??n)),l=new I().setScalar(a.tint??1);return a.hue&&l.multiply(new I(a.hue)),this.items.has(e)||this.items.set(e,[]),this.items.get(e).push({m:r,c:l,x:t}),!0}material(e,t){let s=`${e}|${t}`;if(!this.mats.has(s)){let i=$0[e],a=this.matOpts,n=t?Bn(this.grade,{map:this.atlas,sway:i,trans:a.trans??.4,rim:a.rim??.6}):Fn(this.grade,{sway:e==="env_liana_curtain"?i:null,rim:a.solidRim??.45});this.mats.set(s,n)}return this.mats.get(s)}build(e,t){for(let[s,i]of this.items){let a=Ks(s),n=new Map;for(let r of i){let l=this.chunk?Math.floor((r.x+this.chunk/2)/this.chunk):0;n.has(l)||n.set(l,[]),n.get(l).push(r)}for(let r of a)if(!(r.leaves&&!this.atlas))for(let[,l]of n){let h=new it(r.geometry,this.material(s,r.leaves),l.length);l.forEach((f,p)=>{h.setMatrixAt(p,f.m),h.setColorAt(p,f.c)}),h.instanceMatrix.needsUpdate=!0,h.instanceColor&&(h.instanceColor.needsUpdate=!0),h.computeBoundingBox(),h.computeBoundingSphere(),h.castShadow=!1,h.receiveShadow=!1,h.name=`env:${this.name}:${s}:${r.name}`,e.add(h);let c=(r.geometry.index?r.geometry.index.count:r.geometry.attributes.position.count)/3*l.length;t.meshes++,t.instances+=l.length,t.tris+=c,t.perLayer[this.name]=(t.perLayer[this.name]??0)+c;let u=`${this.name}:${s.replace("env_","")}`;t.perAsset[u]=(t.perAsset[u]??0)+c}}}};function Q0(o){let e=o.width??o.map.w,t=Nt(o.map,1),s=t.filter(f=>f.yBottom===0).map(f=>({x0:f.x0,x1:f.x1,top:f.yTop})).sort((f,p)=>f.x0-p.x0),i=[],a=-30;for(let f of s)f.x0>a+.5&&i.push({x0:a,x1:f.x0}),a=Math.max(a,f.x1);a<e+30&&i.push({x0:a,x1:e+30});let n=f=>{for(let p of s)if(f>=p.x0&&f<=p.x1)return p.top;return null},r=new Float32Array(e);for(let f=0;f<e;f++)for(let p=o.map.h-1;p>=0;p--)if(o.map.get(f,p)!==0){r[f]=p+1;break}let l=[];for(let f=0;f<e;f++){let p=[];for(let d=0;d<o.map.h;d++)o.map.get(f,d)!==0&&o.map.get(f,d+1)===0&&p.push(d+1);l.push(p)}let h=(f,p)=>{let d=new Set;for(let x=Math.max(0,Math.floor(f-p));x<=Math.min(e-1,Math.ceil(f+p));x++)for(let M of l[x])d.add(M);return[...d]},c=(f,p=9)=>{let d=3;for(let x=Math.max(0,Math.floor(f-p));x<=Math.min(e-1,Math.ceil(f+p));x++)d=Math.max(d,r[x]);return d},u=[];for(let f of[...t,...Nt(o.map,Ge.STONE)]){let p=Math.min(n(f.x0-.5)??-9,n(f.x1+.5)??-9);(f.yTop>p+.5||f.yBottom>0)&&u.push(f.x0,f.x1)}return{W:e,rects:t,ground:s,pits:i,groundTop:n,skyline:c,floorsNear:h,edges:u}}function el(o,e){let t=16.5-o,s=Math.max(e?.aspect??1.78,1.78);return Math.tan(be.degToRad((e?.fov??33)/2))*t*s}function St(o,e,t,{step:s=[8,14],gap:i=.15,gapLen:a=[8,16],cluster:n=.25,clusterStep:r=[2,4]}={}){let l=[],h=e+o()*s[0];for(;h<t;){if(o()<i){h+=Ga(a[0],a[1],o());continue}if(l.push(h),o()<n){h+=Ga(r[0],r[1],o());continue}h+=Ga(s[0],s[1],o())}return l}function Wn(o,{bw:e=1.15,bh:t=.62,wob:s=0,tag:i="ruincourse"}={}){if(o.userData.coursed)return;o.userData.coursed=!0;let a=l=>l.toFixed(3),n=o.onBeforeCompile;o.onBeforeCompile=(l,h)=>{n(l,h),l.vertexShader=l.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vRuinW;`).replace("vEnvY = envWorld(transformed).y;","vEnvY = envWorld(transformed).y; vRuinW = envWorld(transformed).xyz;"),l.fragmentShader=l.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vRuinW;`).replace("tx = mix(tx, vec4(1.0, 0.0, 1.0, 1.0), solidPart);",`tx = mix(tx, vec4(1.0, 0.0, 1.0, 1.0), solidPart);
  if (solidPart > 0.5) {
    vec3 fn = normalize(cross(dFdx(vRuinW), dFdy(vRuinW)));
    vec2 q = abs(fn.x) > 0.6 ? vRuinW.zy : (abs(fn.y) > 0.6 ? vRuinW.xz : vRuinW.xy);
    q.y += ${a(s)} * (sin(q.x * 0.31) + 0.5 * sin(q.x * 0.87 + 1.3));   // (strata: the beds undulate)
    float row = floor(q.y / ${a(t)});
    float u = q.x / (${a(e)} * (0.75 + 0.5 * fract(sin(row * 3.17) * 917.3))) + fract(sin(row * 12.9898) * 43758.5453) * 3.0;
    vec2 f = vec2(fract(u), fract(q.y / ${a(t)}));
    float bn = fract(sin((floor(u) + row * 17.0) * 78.233) * 43758.5453);
    float jd = min(min(f.x, 1.0 - f.x) * ${a(e)}, min(f.y, 1.0 - f.y) * ${a(t)});
    float jAA = fwidth(jd) + 0.01;
    float joint = 1.0 - smoothstep(0.015, 0.03 + jAA, jd);
    tx.r = (0.8 + 0.34 * bn) * (1.0 - 0.5 * joint) * (1.0 - 0.18 * smoothstep(0.5, 0.0, f.y));
  }`)};let r=o.customProgramCacheKey;o.customProgramCacheKey=()=>`${r()}-${i}`}var ss=(o,e,t)=>t+(o-t)*16.5/(16.5-e),Fa=(o,e,t)=>t+(o-t)*16.5/(16.5-e),Nn=2.9+2.2;async function Un({scene:o,level:e,camera:t,tier:s="high",waterY:i=-3.2,vault:a=null}){let n=s==="low",r=e.def?.biome==="canopy",l=new Set((e.def?.props??[]).map(R=>R.name)),h=Da.filter(R=>(R==="env_cliff_falls"?!n:R==="env_cliff_falls_lo"?n:R==="env_ruin_gate"||R==="env_ruin_arch"?l.has(R):!0)&&(R.includes("cliff_falls")?e.def?.waterfalls?.length:!0)),[c]=await Promise.all([Dn(s),Pn(h)]),u=new Fe;u.name="env-layers";let f=Q0(e),p=f.W,d=(e.def?.seed??1771)*7+13,x=R=>On(d+R*1013),M={},v={circles:[],boxes:[]},m=[],g=(R,P,Y=0,$={})=>M[R]=new Ba(R,{grade:Fo[P??R],chunk:Y,atlas:c,tier:s,mat:$,vault:a}),y=R=>{let P=el(R,t)+6;return[-P,p+P]},w=i,z=[],E=(e.def?.waterfalls??[]).map(R=>({x:R.x,z:R.z??-55,h:R.h??24,w:R.w??4})),H=(R,P,Y=6)=>E.some($=>{let he=16.5-$.z,re=16.5-P;return Math.abs(R-$.x)/re<($.h*.45+Y)/he}),D=(e.def?.props??[]).find(R=>R.name==="temple_stepped"),k=[{x:D?Math.min(D.x-12,p-2):p*.86,z:-104,s:1.25,ry:-.1,sun:!0},{x:p*.33,z:-100,s:1.35,ry:.18,sink:-2.2,twin:!0,asset:"env_temple_ruin"}],W=e.def?.id;W==="camp"&&k.splice(1,1);let N=k.map(R=>({...R})),ae=0,ie=R=>W==="camp"&&R>8&&R<44,C=R=>ie(R)&&ae++%3!==2;W==="1-3"&&(k[0].gx=k[0].x,k[0].s*=.7,k[0].x-=50,k[0].ry=.2);for(let R of[...k,...N])R.T=21*R.s*Math.abs(R.sx??1);let U=(R,P,Y)=>N.some($=>[-8,0,8].some(he=>{let re=$.x+he,T=16.5-P,b=16.5-$.z,S=(R-Y/2-re)/T,A=(R+Y/2-re)/T,_=($.x-$.T-re)/b,B=($.x+$.T-re)/b;return A>_&&S<B}));for(let R of k)m.push({x:(R.gx??R.x)+2,z:-26,w:6,landmark:!0});let F=[],ee=[],J=(R,P,Y=6)=>F.every($=>{let he=(R+$.x)/2;return Math.abs(ss(R,P,he)-ss($.x,$.z,he))>=Y}),ue=(R,P,Y,$)=>{let he=f.floorsNear(R,12),re=null,T=-1;for(let b=$;b>=$-6;b-=.25){let S=1/0;for(let A of[-8,0,8]){let _=f.groundTop(R+A)??3,B=Fa(b+Y,P,_+2.9+2.2);for(let O of he)S=Math.min(S,Math.abs(B-O))}if(S>=1.5)return b;S>T&&(T=S,re=b)}return T>=.9?re:null},ne=(R,P,Y)=>[-4,0,4].some($=>{let he=f.groundTop(R+$);if(he===null)return!1;let re=Fa(Y,P,he+Nn);return re>he+.8&&re<he+4.2}),de=(R,P,Y)=>{for(let $=Math.floor(R-14);$<=R+14;$+=1){let he=f.groundTop($+.5)??3;for(let re of f.floorsNear($+.5,.4)){if(re<he+2)continue;let T=ss(R,P,$+.5),b=Fa(Y,P,re+Nn);if(Math.abs(T-$-.5)<6&&b>he&&b<re+3)return!0}}return!1};{let R=x(1),P=g("landmark","landmark",0,{trans:.1,rim:.2,solidRim:.15});for(let b of k)P.place(b.asset??"env_temple_far",b.x,w-3.2-(b.sink??0),b.z,{s:b.s,sx:b.s*(b.sx??1),sy:b.s*(b.sy??1),ry:b.ry,landmark:!0});let Y=g("farShore","back",120,{trans:.3,rim:.4,solidRim:.3}),$=x(8);for(let b of N.filter(S=>S.sun))for(let S=-b.T*1.1;S<=b.T*1.1;S+=5+$()*5){let A=-78-$()*12,_=1.6+$()*1.4;Y.place("env_fern_cluster_bg",b.x+S,w-.5-$()*.4,A,{s:_,sx:_*(1.3+$()*.8)*($()<.5?-1:1),sy:_*(.45+$()*.35),ry:($()-.5)*.6,landmark:!0}),$()<.45&&Y.place("env_rocks_shore",b.x+S+2+$()*2,w-.3,A+2,{s:1.5+$()*1.5,sy:1+$()*.8,ry:$()*6.28,landmark:!0})}let he=g("far","far",140,{trans:.2,rim:.4}),[re,T]=y(-112);for(let b of St(R,re,T,{step:[30,44],gap:.12,gapLen:[10,18],cluster:.2,clusterStep:[10,14]})){let S=.95+R()*.45,A=-110-R()*16;if(U(b,A,40*S*.6)){he.place("env_canopy_far",b,w-1.5-9*S,-106+R()*3,{sx:S,sy:S*.85,sz:S,ry:(R()-.5)*.4});continue}he.place("env_canopy_far",b,w-1.5-R()*3,A,{sx:S*(.8+R()*.4),sy:S*(.7+R()*.6),sz:S,ry:(R()<.35?Math.PI:0)+(R()-.5)*.4,tint:.92+R()*.16})}}{let R=x(2),P=g("back","back",100,{trans:.35,rim:.55}),Y=g("cliff","cliff",100,{trans:.3,rim:.5,solidRim:.35});for(let T of E){let b=T.h/26;Y.place("env_cliff_falls",T.x,w-.5,T.z,{s:b,ry:(R()-.5)*.1,landmark:!0}),z.push({x:T.x,y:w-.5+T.h,z:T.z+1.6*b,w:T.w,h:T.h-.5}),v.boxes.push({x0:T.x-12*b,z0:T.z-5*b,x1:T.x+12*b,z1:T.z+4.5*b})}let[$,he]=y(-62),re=0;for(let T of St(R,$,he,{step:[16,26],gap:.18,gapLen:[8,16],cluster:.15,clusterStep:[7,10]})){let b=-58-R()*14,S=.66+R()*.2,A=E.find(K=>Math.abs(T-K.x)<K.h*.6);A&&(b=Math.min(b,A.z-6));let _=re++%2?"env_canopy_wall_a":"env_canopy_wall_b";if(U(T,b,36*S)){P.place("env_fern_cluster_bg",T,w-.3,b+6,{s:1.2+R()*.4,sx:(1.2+R()*.4)*(R()<.5?-1:1),ry:(R()-.5)*.6});continue}let B=R()<.4,O=B?1.15+R()*.35:.6+R()*.35;P.place(_,T,w-.8-R()*1.6-(B?0:2.5),b,{sx:S*(.8+R()*.4),sy:S*O,sz:S,ry:(R()<.4?Math.PI:0)+(R()-.5)*.3,tint:.94+R()*.12})}}{let R=x(3),P=g("mid","mid",60,{trans:.4,rim:.6}),[Y,$]=y(-30),he=g("midlow","midlow",60,{trans:.1,rim:.55}),re=g("islandMidlow","palmMidlow",60,{trans:.1,rim:.45}),T=g("palmMidlow","palmMidlow",60,{trans:.1,rim:.45}),b=0;for(let _ of St(R,Y,$,{step:[6,22],gap:.33,gapLen:[8,16],cluster:.15,clusterStep:[3,6]})){let B=-26-R()*12,O=.6+R()*1,K=R(),Q=b++%7===3?"env_strangler_fig":K<.14?"env_snag":K<.26?"env_palm_cluster":"env_giant_trunk",oe=R()<.4,te={env_palm_cluster:9,env_strangler_fig:7,env_snag:4,env_giant_trunk:oe?7:5}[Q]*O;if(U(_,B,te)||H(_,B,1))continue;let ce=R()<.3?(R()-.5)*.28:0;if(Q==="env_giant_trunk"){let fe=oe?.55+R()*.2:.38+R()*.1,le=oe?.8+R()*.25:.5+R()*.25;P.place(Q,_,w-.4,B,{sx:fe*le,sy:fe*(oe?1+R()*.3:1.3+R()*.3),sz:fe*le,ry:R()*6.28,rz:oe?ce*.4:ce}),v.circles.push({x:_,z:B,r:3*fe*le}),F.push({x:_+2*fe,z:B})}else if(Q==="env_strangler_fig"){let fe=(R()<.5?.55:.36)+R()*.12;P.place(Q,_,w-.4,B,{s:fe,sy:fe*(1+R()*.2),ry:(R()-.5)*.8,rz:ce*.5}),v.circles.push({x:_,z:B,r:3.2*fe}),F.push({x:_,z:B})}else if(Q==="env_snag"){let fe=.5*O;P.place(Q,_,w-.3,B,{s:fe,ry:R()*6.28,rz:ce}),v.circles.push({x:_,z:B,r:1.6*fe})}else{let fe=.62*O,le=-16-R()*4;if(ne(_,le,w-.2+12.8*fe)&&(fe=Math.max(fe,1),ne(_,le,w-.2+12.8*fe)))continue;if(de(_,le,w-.2+12.8*fe)){R();continue}let me=(R()-.5)*1.2;if(C(_))continue;T.place(Q,_,w-.2,ie(_)?le*1.2:le,{s:fe,ry:me}),v.circles.push({x:_,z:ie(_)?le*1.2:le,r:2.2*fe})}}{let _=x(7);for(let B of St(_,Y,$,{step:[12,24],gap:.25,gapLen:[8,14],cluster:.1,clusterStep:[8,10]})){let O=-23-_()*7,K=.75+_()*.5;if(U(B,O,15*K)||H(B,O,2))continue;let Q={s:K,sx:K*(_()<.5?-1:1),sy:K*(.85+_()*.35),ry:(_()-.5)*.5};if(C(B))continue;P.place("env_understory_trees",B,w-.2,ie(B)?O*1.2:O,Q);let oe=ie(B)?O*1.2:O;v.circles.push({x:B-3.8*K,z:oe,r:2.4*K},{x:B+3.6*K,z:oe,r:2*K})}}for(let _ of q0[e.def?.id]??[])P.place(_.asset,_.x,w-.4,_.z,{s:_.s,ry:_.ry,landmark:!0}),v.circles.push({x:_.x,z:_.z,r:3.4*_.s}),F.push({x:_.x,z:_.z});let S=[];for(let _ of St(R,Y,$,{step:[15,24],gap:.3,gapLen:[8,14],cluster:.1,clusterStep:[5,7]})){let B=.8+R()*.55,O=-24-R()*12;if(n||U(_,O,12*B))continue;let K=J(_,O)?"env_liana_curtain":"env_liana_curtain_b";K==="env_liana_curtain"&&F.push({x:_,z:O});let Q=Math.max(14.8,f.skyline(_,12)+9)-1.5+R()*5,oe={sx:B*(.8+R()*.5)*(R()<.5?-1:1),sy:B*(.8+R()*.5),sz:B,ry:(R()-.5)*.7,rz:(R()-.5)*.12};r||P.place(K,_,Q,O,oe),S.push([_-7*B,_+7*B])}S.sort((_,B)=>_[0]-B[0]);for(let _=0;_+1<S.length;_++){let B=S[_][1],O=S[_+1][0];O-B>2.5&&!m.some(K=>Math.abs(K.x-(B+O)/2)<6)&&m.push({x:(B+O)/2,z:-26,w:Math.min(6,1.5+(O-B)*.4)})}let A=Y+R()*10;for(;A<$;){let _=-15.5-R()*4.5;if(!H(A,_,-2)){let B=.8+R()*.5,O=w+.05+7.8*B,K=U(A,_,4*B)||ne(A+1.5*B,_,O);K||de(A+1.5*B,_,O)||de(A-1.5*B,_,O)?(K||R(),he.place("env_fern_cluster_bg",A,w-.1,_,{s:B*1.15,sx:B*1.5,ry:(R()-.5)*.5,landmark:!0})):re.place("env_island_mid",A,w+.05,_,{s:B,sx:B*(R()<.5?-1:1),ry:(R()-.5)*.5,landmark:!0}),v.circles.push({x:A,z:_,r:4.5*B})}R()<.4&&he.place("env_fern_cluster_bg",A+6+R()*5,w-.1,-15-R()*4.5,{s:.8+R()*.4,ry:(R()-.5)*.8}),A+=15+R()*10}for(let _ of St(R,Y+30,$,{step:[70,110],gap:0,cluster:0})){let B=-33-R()*4;if(n||H(_,B,0)||U(_,B,12))continue;let O=.9+R()*.2,K=ue(_,B,8*O,w-2.2);K!==null&&(P.place("env_ruin_wall_mid",_,K,B,{s:O,ry:(R()-.5)*.3}),ee.push(`wall@${_.toFixed(0)},${K.toFixed(1)},${B.toFixed(0)}`),v.boxes.push({x0:_-7*O,z0:B-1*O,x1:_+7*O,z1:B+2*O}))}}{let R=x(4),P=g("near","near",50,{trans:.4,rim:.6}),Y=g("palmNear","palmNear",50,{trans:.3,rim:.45}),[$,he]=y(-13),re=[],T=(b,S,A)=>{let _=1/0;for(let B of[-8,-4,0,4,8]){let O=b+B,K=ss(b-A,S,O),Q=ss(b+A,S,O);for(let oe of f.edges)_=Math.min(_,Math.abs(K-oe),Math.abs(Q-oe))}return _};for(let b of St(R,$+4,he,{step:[28,44],gap:.05,cluster:0})){let S=-11.5-R()*3;if(U(b,S,5))continue;let A=R()<.3,_=A?.55+R()*.1:.58+R()*.14,B=b,O=-1;for(let Q of[0,1,-1,2,-2,3,-3,4,-4,5,-5,6,-6,7,-7]){let oe=T(b+Q,S,1.8*_);if(oe>=.5){B=b+Q;break}oe>O&&(O=oe,B=b+Q)}let K=R()*6.28;e.def?.biome!=="gorge"&&(P.place(A?"env_strangler_fig":"env_giant_trunk",B,w-.3,S,{s:_,ry:K}),v.circles.push({x:B,z:S,r:(A?3.4:3.6)*_}),re.push(B),F.push({x:B,z:S}))}!U(-4.5,-8,6)&&e.def?.biome!=="gorge"&&(P.place("env_giant_trunk",-4.2,w-.3,-7.6,{s:.66,ry:2.2,landmark:!0}),v.circles.push({x:-4.2,z:-7.6,r:3.6*.66}),F.push({x:-4.2,z:-7.6}));for(let b of e.def?.props??[]){if(!b.name?.startsWith("env_")||!Ks(b.name).length)continue;if((b.z>-9?M.shore??P:b.z>-18?P:b.z>-45?M.mid:M.back).place(b.name,b.x,b.y,b.z,{s:b.s??1,ry:b.ry??0,landmark:!0,tint:X0[b.name]??1}),ee.push(`${b.name}@${b.x}`),b.name==="env_ruin_arch"){let A=Math.cos(b.ry??0)*2.8*(b.s??1),_=Math.sin(b.ry??0)*2.8*(b.s??1);for(let B of[-1,1])v.circles.push({x:b.x+B*A,z:b.z-B*_,r:1.1*(b.s??1)})}else v.circles.push({x:b.x,z:b.z,r:3.2*(b.s??1)})}for(let b of St(R,$,he,{step:[22,36],gap:.25,gapLen:[10,20],cluster:.2,clusterStep:[5,8]})){if(re.some(B=>Math.abs(B-b)<6))continue;let S=.6+R()*.25,A=-10-R()*4;if(U(b,A,9*S)||ne(b,A,w-.2+12.8*S)&&(S=1.05,ne(b,A,w-.2+12.8*S)))continue;if(de(b,A,w-.2+12.8*S)){R();continue}let _=(R()-.5)*.8;C(b)||(Y.place("env_palm_cluster",b,w-.2,ie(b)?A*1.2:A,{s:S,ry:_}),v.circles.push({x:b,z:ie(b)?A*1.2:A,r:2.2*S}))}for(let b of St(R,$,he,{step:n?[30,44]:[20,30],gap:.3,gapLen:[8,14],cluster:.1,clusterStep:[6,8]})){let S=.7+R()*.35,A=!n&&J(b,-13)?"env_liana_curtain":"env_liana_curtain_b";A==="env_liana_curtain"&&F.push({x:b,z:-13});let _=Math.max(12.6,f.skyline(b,10)+7.2)-.5+R()*3,B=-12-R()*3,O={sx:S*(.8+R()*.5)*(R()<.5?-1:1),sy:S*(.8+R()*.4),sz:S,ry:(R()-.5)*.6,rz:(R()-.5)*.1};r||P.place(A,b,_,B,O)}}{let R=x(5),P=g("shore","shore",50,{trans:.25,rim:.5}),[Y,$]=y(-6),he=re=>f.pits.some(T=>re>T.x0-4&&re<T.x1+4);for(let re of St(R,Y,$,{step:[7,13],gap:.15,cluster:.35,clusterStep:[1.5,3]})){if(!he(re))continue;let T=.6+R()*.6,b=-4.5-R()*4;P.place("env_rocks_shore",re,w-.2,b,{s:T,ry:R()*6.28,tint:.85+R()*.15}),v.circles.push({x:re,z:b,r:1.7*T})}for(let[re,T,b]of[[-1.6,-4.4,1.35],[-6.8,-5.2,1.2],[-10.5,-6.5,1.4]])P.place("env_shore_plants",re,w+.05,T,{s:b,sx:b*(re<-5?-1:1),ry:(R()-.5)*.6,landmark:!0}),v.circles.push({x:re,z:T,r:2.1*b});P.place("env_rocks_shore",-3.4,w-.2,-5,{s:1.1,ry:1.3,landmark:!0});for(let re of St(R,Y,$,{step:[5,10],gap:.2,cluster:.3,clusterStep:[1.5,3]})){if(!he(re))continue;let T=.8+R()*.5,b=-4.2-R()*4.5;P.place("env_shore_plants",re,w+.05,b,{s:T,sx:T*(R()<.5?-1:1),ry:(R()-.5)*1}),v.circles.push({x:re,z:b,r:2.1*T})}}{let R=x(6),P=g("fg","fg",24,{trans:.32,rim:.5,solidRim:.15}),Y=(b,S,A)=>{let _=0;for(let B of[-6,0,6]){let O=b+B,K=ss(b-3*A,S,O),Q=ss(b+3*A,S,O),oe=0;for(let te of f.pits)oe+=Math.max(0,Math.min(Q,te.x1)-Math.max(K,te.x0));_=Math.max(_,oe/(Q-K))}return _},$=-6+R()*6,he=0;for(;$<p+12;){if($>1&&$<p-1&&Y($,5.8,1.1)>.25){$+=1.5;continue}let b=f.groundTop($),S=b===null?1.5:Math.min(1,b-2),A=4.8+R()*2,_=.95+R()*.3,B=["env_fg_leaves","env_fg_leaves_b","env_fg_leaves_c"][he++%3];P.place(B,$,S,A,{s:_,sx:_*(R()<.5?-1:1),sy:_*(.9+R()*.25),ry:(R()-.5)*.9,rz:(R()-.5)*.22}),$+=R()<.25?4+R()*3:16+R()*10}let re=e.def?.lianas||[],T=b=>re.some(S=>Math.abs(b-(S.x+.5))<S.len+10);for(let b of St(R,8,p-8,{step:[40,70],gap:.1,cluster:0}))f.skyline(b,10)>8||T(b)||(ee.push(`hang@${b.toFixed(0)}`),P.place("env_fg_hang",b,11.4,5.4+R()*1.2,{s:.62+R()*.12,sx:(.62+R()*.12)*(R()<.5?-1:1),ry:(R()-.5)*.4}))}let ye={meshes:0,instances:0,tris:0,perLayer:{},perAsset:{},placed:ee,pendants:F.length};for(let R of Object.keys(M))M[R].build(u,ye);for(let R of Object.values(M))for(let[P,Y]of R.mats)P.startsWith("env_ruin_wall_mid|")?Wn(Y):P.startsWith("env_cliff_falls")&&Wn(Y,{bw:3.4,bh:1.35,wob:.35,tag:"cliffcourse"});o.add(u),ye.tris=Math.round(ye.tris);for(let R in ye.perLayer)ye.perLayer[R]=Math.round(ye.perLayer[R]/100)/10;for(let R in ye.perAsset)ye.perAsset[R]=Math.round(ye.perAsset[R]/100)/10;return{group:u,stats:ye,layers:M,waterfalls:z,shore:v,gaps:m,landmarks:k.map(R=>({x:R.x,z:R.z,s:R.s})),dispose(){o.remove(u),u.traverse(R=>{R.isInstancedMesh&&R.dispose()});for(let R of Object.values(M))for(let P of R.mats.values())P.dispose()}}}var ke={skyZenith:3114672,skyMid:8176828,skyHorizon:13625024,skyWarm:16762478,skyWarmHi:16769960,skyCoolLo:10273986,skyCoolHi:8434367,sunCore:G.sunCore,sunGlow:16760666,cloudLit:16773586,cloudShade:9681328,fogCool:8172208,fogMid:3108724,fogWarm:16045466,mistCool:9224898,mistWarm:16769704,mistNear:2908255,mistMid:4885130,mistFar:8238256,sunLight:16768170,hemiSky:10935499,hemiGround:5337135,ray:16770982,mote:16773824,waterDeep:865065,waterMid:1792330,waterShallow:3639920,waterReflCanopy:1989180,waterReflMist:10473392,foam:15398888,waterMist:8370360},xt=(()=>{let o=be.degToRad(7.5),e=be.degToRad(-19);return new j(Math.cos(o)*Math.sin(e),Math.sin(o),-Math.cos(o)*Math.cos(e)).normalize()})(),qs=new j(-.5,.75,.45).normalize(),Wa=o=>new I(o),Na=o=>`vec3(${o.r.toFixed(5)}, ${o.g.toFixed(5)}, ${o.b.toFixed(5)})`,rt=`
float eh21(vec2 p) { vec3 p3 = fract(vec3(p.xyx) * 0.1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
vec2 eh22(vec2 p) { vec3 p3 = fract(vec3(p.xyx) * vec3(0.1031, 0.1030, 0.0973)); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.xx + p3.yz) * p3.zy); }
float evn(vec2 p) { vec2 i = floor(p), f = fract(p); vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(eh21(i), eh21(i + vec2(1, 0)), u.x), mix(eh21(i + vec2(0, 1)), eh21(i + vec2(1, 1)), u.x), u.y); }
float efbm(vec2 p) { float a = 0.5, s = 0.0; mat2 r = mat2(0.8, -0.6, 0.6, 0.8);
  for (int i = 0; i < 4; i++) { s += a * evn(p); p = r * p * 2.03 + 11.7; a *= 0.5; } return s / 0.9375; }
float efbm3(vec2 p) { float a = 0.5, s = 0.0; mat2 r = mat2(0.8, -0.6, 0.6, 0.8);
  for (int i = 0; i < 3; i++) { s += a * evn(p); p = r * p * 2.03 + 11.7; a *= 0.5; } return s / 0.875; }
`;function os(o){let e=o>>>0||1;return()=>(e=e*1664525+1013904223>>>0)/4294967296}function Vn(o,e=new j){let t=new j;o.getWorldDirection(t);let s=Math.abs(t.z)>1e-4?-o.position.z/t.z:16;return e.copy(o.position).addScaledVector(t,s)}function Oa(o,e=4){let t=_t.shadowmap_pars_fragment,s=/float phi = interleavedGradientNoise\( gl_FragCoord\.xy \) \* PI2;\s*shadow = \([\s\S]*?\) \* 0\.2;/;if(!s.test(t)||!o.fragmentShader.includes("#include <shadowmap_pars_fragment>"))return!1;let i=Math.max(2,Math.min(5,e|0)),a=`
				float sAcc = 0.0;
				for (int j = 0; j < ${i}; j++) for (int i = 0; i < ${i}; i++) {
					vec2 o = (vec2(float(i), float(j)) - ${((i-1)/2).toFixed(1)}) * texelSize * max(shadowRadius, 1.0);
					sAcc += texture( shadowMap, vec3( shadowCoord.xy + o, shadowCoord.z ) );
				}
				shadow = sAcc * ${(1/(i*i)).toFixed(6)};`;return o.fragmentShader=o.fragmentShader.replace("#include <shadowmap_pars_fragment>",t.replace(s,a)),!0}var tl=`
{
  float l = dot(gl_FragColor.rgb, vec3(0.2126, 0.7152, 0.0722));
  gl_FragColor.rgb = mix(vec3(l), gl_FragColor.rgb, uGradeSat) * uGradeMul + uGradeLift;
}`,sl=new Set(["temple_stepped"]),In={ruin_pillar_b:1.5},ol={ruin_arch:{hideGlow:!0,sat:.32,mul:new I(.4,.46,.43)},ruin_head:{sat:.42,mul:new I(.26,.29,.25),damp:{y:-3.2,h:.9}}},al=({y:o,h:e})=>t=>{t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
varying float vPGWy;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vPGWy = (modelMatrix * vec4(transformed, 1.0)).y;`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
varying float vPGWy;`).replace("#include <colorspace_fragment>",`{
  float wet = 1.0 - smoothstep(${o.toFixed(3)} + 0.04, ${(o+e).toFixed(3)}, vPGWy);
  gl_FragColor.rgb *= mix(vec3(1.0), vec3(0.58, 0.7, 0.68), wet);
}
#include <colorspace_fragment>`)},Xs=3,il=new Set(["1-4"]);function jn(o,e){if(o>=Xs)return{...e.fg,mul:.42,sat:.6,lift:.01};let t=o>-9?e.shore:o>-18?e.near:o>-45?e.mid:e.back,s=o>-9?.66:o>-18?.58:o>-45?.55:.6;return{...t,mul:s,sat:Math.min(.8,t.sat??1),lift:o>-18?0:.02}}function Va(o,e,t=null,s="kitgrade"){let i=o.clone(),a=o.onBeforeCompile,n=Go(e);i.onBeforeCompile=(l,h)=>{a?.call(o,l,h),t?.(l),l.uniforms.uGradeSat=n.uGradeSat,l.uniforms.uGradeMul=n.uGradeMul,l.uniforms.uGradeLift=n.uGradeLift,l.fragmentShader=l.fragmentShader.replace("#include <common>",`#include <common>
uniform float uGradeSat; uniform vec3 uGradeMul; uniform vec3 uGradeLift;`).replace("#include <colorspace_fragment>",`${tl}
#include <colorspace_fragment>`)};let r=o.customProgramCacheKey?.bind(o);return i.customProgramCacheKey=()=>`${r?r():""}-${s}`,i.userData={...o.userData,envGraded:!0},i}function as(o,e,t,{zMax:s=-4,owned:i=null}={}){let a=(e?.def?.props??[]).filter(l=>(l.z??0)<=s||(l.z??0)>=Xs);if(!a.length)return 0;let n=as.cache,r=0;for(let l of o.children){if(l.userData?.envPropGraded||i?.has(l))continue;let h=a.find(d=>Math.abs(l.position.x-d.x)<.001&&Math.abs(l.position.y-d.y)<.001&&Math.abs(l.position.z-d.z)<.001);if(!h)continue;if(sl.has(h.name)){l.visible=!1,l.userData.envPropGraded=!0,l.userData.envSuperseded=!0,r++;continue}let c=h.z;h.z>=Xs&&il.has(e.def?.id)&&(e.spawns??[]).find(x=>x.ch==="K"&&Math.abs(x.x-h.x)<4.5&&Math.abs(x.y-h.y)<3)&&(l.position.y=h.y-1.5,l.scale.multiplyScalar(.9)),In[h.name]&&h.z>-9&&(l.position.y=h.y-In[h.name],c=-10);let u=ol[h.name],f=u?{...jn(c,t),sat:u.sat,mul:u.mul}:jn(c,t),p=(c>=Xs?"fg":c>-9?"shore":c>-18?"near":c>-45?"mid":"back")+(u?`|${h.name}`:"");l.traverse(d=>{if(d.isMesh&&c<=-4.5&&c<Xs&&(d.castShadow=!1),!d.isMesh||!d.material||d.material.userData?.envGraded)return;if(d.material.isMeshBasicMaterial){u?.hideGlow&&(d.visible=!1);return}let x=`${d.material.uuid}|${p}`;n.has(x)||n.set(x,Va(d.material,f,u?.damp?al(u.damp):null,u?.damp?`kitgrade-${h.name}`:"kitgrade")),d.material=n.get(x)}),l.userData.envPropGraded=!0,r++}return r}as.cache=new Map;var nl=[{key:"foliage-v2",grade:{sat:.66,mul:.84,lift:0},rim:.28,trans:.2},{key:"windtoon-v2",grade:{sat:.66,mul:.88,lift:0},rim:.22}],rl=`
#include <normal_fragment_begin>
#ifdef DOUBLE_SIDED
  normal *= faceDirection;   // the bent normals are volume normals: the same on both sides of a leaf
#endif`;function ll(o,e=.6){if(!o||o.userData.envSoftened)return;let t=o.attributes.position,s=o.attributes.normal;if(!t||!s)return;let i=new j,a=new j;for(let n=0;n<t.count;n++)a.set(t.getX(n),Math.max(t.getY(n),0)*.6+.3,t.getZ(n)).normalize(),i.set(s.getX(n),s.getY(n),s.getZ(n)),i.dot(a)<0&&i.negate(),i.lerp(a,e).normalize(),s.setXYZ(n,i.x,i.y,i.z);s.needsUpdate=!0,o.userData.envSoftened=!0}var Ua=0;function cl(o){if(!Ua){let e=za(5,1);Ua=e.attributes.position.count,e.dispose()}return o?.attributes?.position?.count===Ua}function is(o,{owned:e=null}={}){let t=is.cache,s=0;for(let i of o.children){if(e?.has(i)||i.userData?.envFloraGraded)continue;let a=!1;i.traverse(n=>{if(!n.isInstancedMesh||!n.material?.customProgramCacheKey||n.material.userData?.envGraded)return;let r=n.material.customProgramCacheKey(),l=nl.find(u=>r.startsWith(u.key));if(!l)return;let h=$e.low,c=cl(n.geometry);if(h||ll(n.geometry,c?.85:.6),c&&(n.receiveShadow=!1),!t.has(n.material)){let u=h?{...l.grade,sat:.8,mul:.94}:l.grade;t.set(n.material,Va(n.material,u,h?null:f=>{f.uniforms.uRim&&(f.uniforms.uRim={value:l.rim}),f.uniforms.uTrans&&l.trans!=null&&(f.uniforms.uTrans={value:l.trans}),f.fragmentShader=f.fragmentShader.replace("#include <normal_fragment_begin>",rl)},h?"floragrade-lite":"floragrade"))}n.material=t.get(n.material),a=!0}),a&&(i.userData.envFloraGraded=!0,s++)}return s}is.cache=new Map;function Ss(o,e="slab"){let t=Ss.cache,s=`${o.uuid}|${e}`;if(!t.has(s)){let i=e==="tablet"?{sat:.4,mul:new I(.4,.425,.38),lift:0}:{sat:.42,mul:new I(.445,.46,.41),lift:0},a=e==="tablet"?"1.0":"0.0";t.set(s,Va(o,i,n=>{n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vSEPos; varying vec3 vSENrm;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vSEPos = position; vSENrm = objectNormal;`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vSEPos; varying vec3 vSENrm;`+rt).replace("#include <color_fragment>",`#include <color_fragment>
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
}`)},e==="tablet"?"stonetablet":"stonegrade")),t.get(s).userData.stoneVariant=e}return t.get(s)}Ss.cache=new Map;function Yn(){for(let o of as.cache.values())o.dispose();as.cache.clear();for(let o of is.cache.values())o.dispose();is.cache.clear();for(let o of Ss.cache.values())o.dispose();Ss.cache.clear()}function Bo(o){let e=new Set,t=new Set;o.traverse(s=>{s.geometry&&!s.geometry.userData?.persistent&&e.add(s.geometry);let i=Array.isArray(s.material)?s.material:s.material?[s.material]:[];for(let a of i){for(let n in a){let r=a[n];r&&r.isTexture&&!r.userData?.persistent&&t.add(r)}if(a.uniforms)for(let n in a.uniforms){let r=a.uniforms[n]?.value;r&&r.isTexture&&!r.userData?.persistent&&t.add(r)}}s.isInstancedMesh&&s.dispose?.(),s.isSkinnedMesh&&s.skeleton?.boneTexture&&s.skeleton.dispose(),s.isLight&&s.shadow?.map&&(s.shadow.map.dispose(),s.shadow.map=null)});for(let s of e)s.dispose();for(let s of t)s.dispose();return{geometries:e.size,textures:t.size}}var Oo={};y0(Oo,{ASSET_NAMES:()=>No,assetBounds:()=>Ka,cloneAsset:()=>Qs,hasAsset:()=>ns,loadAssets:()=>Ya});var No=["ruin_pillar_a","ruin_pillar_b","ruin_arch","ruin_head","temple_stepped","jungle_tree_giant","palm_tree","fern","monstera","heliconia","bush_jungle","stone_block","relic_block","rock_mossy_a","rock_mossy_b","crate","rope_bridge_segment","vine_hang"],hl={palm_tree:{h:7,amp:.22,flutter:.035},fern:{h:.7,amp:.05,flutter:.018},monstera:{h:1.5,amp:.07,flutter:.02},heliconia:{h:1.8,amp:.09,flutter:.02},bush_jungle:{h:1.3,amp:.045,flutter:.018},vine_hang:{h:3,amp:.22,flutter:.03,dir:-1},jungle_tree_giant:{h:18,amp:.35,flutter:.06,only:["Canopy"]}},$n=new Set(["palm_tree","fern","monstera","heliconia","bush_jungle","vine_hang"]),Zs=new Map,ja=new WeakMap,Wo=new Map,Ia=null,Js=null,ul=`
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
}`;function Kn(o,e){o.uniforms.uTime=ze.uTime,o.uniforms.uSwayAmp={value:e.amp},o.uniforms.uSwayH={value:e.h},o.uniforms.uSwayDir={value:e.dir??1},o.uniforms.uFlutter={value:e.flutter??.02},o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
${ul}`).replace("#include <begin_vertex>",`#include <begin_vertex>
transformed += kitSway(position);`)}function fl(){return Ia||(Ia=Be({vertexColors:!0,rim:.5,sheen:.16})),Ia}function pl(){return Js||(Js=new gt({color:new I(G.glyphGlow).multiplyScalar(1.15)}),Js.toneMapped=!1,Js.userData.isGlyphGlow=!0),Js}function dl(o,e){let t=$n.has(o)?tt:xs,s=Be({vertexColors:!0,rim:.45,sheen:.2,side:t}),i=s.onBeforeCompile;s.onBeforeCompile=(r,l)=>{i(r,l),Kn(r,e)};let a=s.customProgramCacheKey;s.customProgramCacheKey=()=>`${a()}-sway`;let n=new Mo({depthPacking:xo,side:t});return n.onBeforeCompile=r=>Kn(r,e),n.customProgramCacheKey=()=>"kitdepth-sway",{mat:s,depth:n}}function ml(o){let e=o.geometry;for(let t of["position","normal"]){let s=e.attributes[t];if(!s||s.array instanceof Float32Array)continue;let i=new Float32Array(s.count*3);for(let a=0;a<s.count;a++)i[a*3]=s.getX(a),i[a*3+1]=s.getY(a),i[a*3+2]=s.getZ(a);e.setAttribute(t,new Ee(i,3))}o.updateMatrix(),o.matrix.equals(new Xe)||(e.applyMatrix4(o.matrix),o.position.set(0,0,0),o.quaternion.identity(),o.scale.set(1,1,1),o.updateMatrix()),e.computeBoundingBox(),e.computeBoundingSphere()}function gl(o,e){let t=e.getObjectByName(o)||e;t.name=o;let s=hl[o],i=s?dl(o,s):null,a=$n.has(o)&&!s?Be({vertexColors:!0,rim:.5,side:tt}):null;return t.traverse(n=>{n.isMesh&&(ml(n),n.geometry.userData.persistent=!0)}),t.traverse(n=>{if(!n.isMesh)return;let r=/_Glow$/.test(n.name)||/_Glow$/.test(n.parent?.name??"");if(n.geometry.attributes.color===void 0&&!r&&console.warn(`[assets] ${o}/${n.name} has no COLOR_0`),r){n.material=pl(),n.castShadow=!1,n.receiveShadow=!1,n.userData.glow=!0;return}let l=!!s;if(s?.only){l=!1;for(let h=n;h&&h!==t.parent;h=h.parent)s.only.includes(h.name)&&(l=!0)}l?(n.material=i.mat,ja.set(i.mat,i.depth),n.customDepthMaterial=i.depth):n.material=a||fl(),n.castShadow=!0,n.receiveShadow=!0}),t.position.set(0,0,0),t.updateMatrixWorld(!0),t}var vl=new ko;async function Ya(o=No){await Promise.all(o.map(e=>{if(Zs.has(e))return null;if(Wo.has(e))return Wo.get(e);let t=Lo(vl,e).then(s=>{Zs.set(e,gl(e,s.scene)),Wo.delete(e)});return Wo.set(e,t),t}))}function ns(o){return Zs.has(o)}function Qs(o){let e=Zs.get(o);if(!e)throw new Error(`[assets] "${o}" not loaded \u2014 call loadAssets() first`);let t=e.clone(!0);return t.traverse(s=>{s.isMesh&&ja.has(s.material)&&(s.customDepthMaterial=ja.get(s.material))}),t}function Ka(o){let e=Zs.get(o);return e?new Vi().setFromObject(e):null}var xl=new Xe,yl=new ot,wl=new mt,bl=new j,El=new j,Lt=new I,Je=(o,e)=>{let t=Math.sin(o*127.1+e*311.7)*43758.5453;return t-Math.floor(t)};function we(o,e,{p:t=[0,0,0],r:s=[0,0,0],s:i=[1,1,1],k:a=1,stone:n=0}={}){let r=o.index?o.toNonIndexed():o;r!==o&&o.dispose();for(let u of Object.keys(r.attributes))u!=="position"&&u!=="normal"&&r.deleteAttribute(u);r.applyMatrix4(xl.compose(bl.set(...t),yl.setFromEuler(wl.set(...s)),El.set(...i))),r.attributes.normal||r.computeVertexNormals();let l=r.attributes.position.count,h=new Float32Array(l*3),c=new Float32Array(l);Lt.set(e).multiplyScalar(a);for(let u=0;u<l;u++)h[u*3]=Lt.r,h[u*3+1]=Lt.g,h[u*3+2]=Lt.b,c[u]=n;return r.setAttribute("color",new Ee(h,3)),r.setAttribute("aStone",new Ee(c,1)),r}function er(o,e=.016,t=1971212){let s=o.attributes.position,i=o.attributes.normal,a=s.count,n=d=>`${Math.round(s.getX(d)*500)},${Math.round(s.getY(d)*500)},${Math.round(s.getZ(d)*500)}`,r=new Map;for(let d=0;d<a;d++){let x=n(d),M=r.get(x);M||r.set(x,M=new j),M.x+=i.getX(d),M.y+=i.getY(d),M.z+=i.getZ(d)}for(let d of r.values())d.normalize();let l=new Float32Array(a*3),h=new Float32Array(a*3),c=new Float32Array(a*3),u=new Float32Array(a).fill(-1);Lt.set(t);for(let d=0;d<a;d+=3)for(let x=0;x<3;x++){let M=d+x,v=d+(x===0?0:3-x),m=r.get(n(M));l[v*3]=s.getX(M)+m.x*e,l[v*3+1]=s.getY(M)+m.y*e,l[v*3+2]=s.getZ(M)+m.z*e,h[v*3]=-m.x,h[v*3+1]=-m.y,h[v*3+2]=-m.z,c[v*3]=Lt.r,c[v*3+1]=Lt.g,c[v*3+2]=Lt.b}let f=new je;f.setAttribute("position",new Ee(l,3)),f.setAttribute("normal",new Ee(h,3)),f.setAttribute("color",new Ee(c,3)),f.setAttribute("aStone",new Ee(u,1));let p=Le([o,f],!1);return f.dispose(),o.dispose(),p}var $a=null;function Rs(){if($a)return $a;let o=Be({vertexColors:!0,rim:.35,spec:.35,softSpec:!0,sheen:.1}),e=o.onBeforeCompile;return o.onBeforeCompile=(t,s)=>{e(t,s),t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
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
#include <opaque_fragment>`)},o.customProgramCacheKey=()=>`kitlook-v1${$e.low?"-lite":""}`,$a=o}var Ut={plank:5913378,plank2:5124637,stringer:3811094,post:4861984,rope:8016432,ropeDk:6044964},qn=24;function si(o,e,t){let s=new ws(o);return we(new Vs(s,Math.max(2,o.length*2),e,5,!1),t)}function Ml(o,e,t){let s=new ws(o),i=Math.max(2,o.length*2),a=5,n=s.computeFrenetFrames(i,!1),r=new j,l=[],h=[];for(let u=0;u<=i;u++){let f=u/i,p=e(f);s.getPointAt(f,r);let d=[];for(let x=0;x<a;x++){let M=x/a*Math.PI*2,v=Math.cos(M),m=Math.sin(M),g=n.normals[u],y=n.binormals[u];d.push([r.x+p*(v*g.x+m*y.x),r.y+p*(v*g.y+m*y.y),r.z+p*(v*g.z+m*y.z)])}h.push(d)}for(let u=0;u<i;u++)for(let f=0;f<a;f++){let p=h[u][f],d=h[u][(f+1)%a],x=h[u+1][(f+1)%a],M=h[u+1][f];l.push(...p,...x,...M,...p,...d,...x)}let c=new je;return c.setAttribute("position",new Ae(l,3)),c.computeVertexNormals(),we(c,t)}function Tl(o,e,t,s,i,a=1){let n=[],l=Math.cos(s),h=Math.sin(s),c=(u,f,p)=>[t[0]+l*u-h*f,t[1]+h*u+l*f,t[2]+p];for(let u of[1,-1]){let f=[];for(let x=0;x<6;x++){let M=x/6,v=(x+1)/6,m=E=>e*.5*Math.sin(Math.PI*Math.min(1,E*1.08)**.85)*(1-.25*E),g=c(o*M,0,.025),y=c(o*v,0,.025),w=c(o*M,u*m(M),0),z=c(o*v,u*m(v),0);u>0?f.push(...g,...y,...z,...g,...z,...w):f.push(...g,...z,...y,...g,...w,...z)}let p=new je;p.setAttribute("position",new Ae(f,3)),p.computeVertexNormals();let d=u*(i>0?1:-1)>0;n.push(we(p,d?5213998:3104546,{k:a}))}return n}function Sl(o,e,t,s){let i=[],a=o,n=e+1,r=t+1,l=n-a;for(let p of[-.42,.42]){let d=[];for(let x=0;x<=Math.max(2,l);x++){let M=x/Math.max(2,l);d.push(new j(a+M*l,r-.12-.05*Math.sin(Math.PI*M)*Math.min(1,l/4),p))}i.push(si(d,.055,Ut.stringer))}for(let p=0;p<l*3;p++){let d=Je(s+p,3.1),x=Je(s+p,7.7),M=Je(s+p,1.3),v=a+(p+.5)/3,m=.05*Math.sin(Math.PI*(v-a)/l)*Math.min(1,l/4),g=1.12+M*.14;i.push(we(new Ve(.28,.07,g),x<.3?Ut.plank2:Ut.plank,{p:[v+(d-.5)*.03,r-.04-m-x*.015,(M-.5)*.08],r:[(d-.5)*.03,(x-.5)*.1,(M-.5)*.04],k:.85+d*.3}))}let h=[a+.12];for(let p=a+3;p<n-1.5;p+=3)h.push(p);h.push(n-.12);let c=r+.92,u=r+.42;for(let p of h)i.push(we(new Ne(.055,.07,c-r+.35,7),Ut.post,{p:[p,(c+r-.35)/2,-.56],r:[0,0,(Je(p,2)-.5)*.06]})),i.push(we(new Ne(.05,.065,u-r+.3,7),Ut.post,{p:[p,(u+r-.3)/2,.56],r:[0,0,(Je(p,5)-.5)*.06]})),i.push(we(new Ht(.075,.026,4,8),Ut.ropeDk,{p:[p,c-.08,-.56],r:[Math.PI/2,0,0]})),i.push(we(new Ht(.07,.024,4,8),Ut.ropeDk,{p:[p,u-.06,.56],r:[Math.PI/2,0,0]}));let f=(p,d,x,M)=>{for(let v=0;v+1<h.length;v++){let m=h[v],g=h[v+1],y=g-m,w=x*Math.min(1.4,y/3),z=[];for(let E=0;E<=6;E++){let H=E/6;z.push(new j(m+H*y,d-.1-w*4*H*(1-H),p))}i.push(si(z,M,Ut.rope));for(let E=Math.ceil(m+.6);E<g-.4;E+=1){let H=(E-m)/y,D=d-.1-w*4*H*(1-H);i.push(we(new Ne(.014,.014,D-r+.02,3),Ut.ropeDk,{p:[E,(D+r-.02)/2,p]}))}}};return f(-.56,c,.2,.034),f(.56,u,.1,.03),i}function kl(){if(!ns("rope_bridge_segment"))return;Qs("rope_bridge_segment").traverse(e=>{e.isMesh&&!e.geometry.attributes.aKitBridge&&e.geometry.setAttribute("aKitBridge",new Ee(new Float32Array(e.geometry.attributes.position.count),1))})}var Rl={"1-1":[[77,80,9,11,3.7]]};function _l(o){let e=o.map,t=[];for(let a=0;a<e.h;a++){let n=0;for(;n<e.w;){if(!e.isOneWay(n,a)){n++;continue}let r=n;for(;n<e.w&&e.isOneWay(n,a);)n++;t.push({x0:r,x1:n-1,ty:a})}}let s=new Map;for(let a of t){let n=Math.floor((a.x0+a.x1+1)/2/qn),r=s.get(n);r||s.set(n,r=[]),r.push(...Sl(a.x0,a.x1,a.ty,a.x0*7.3+a.ty))}for(let[a,n,r,l,h]of Rl[o.def?.id]??[]){let c=Math.floor((a+n)/2/qn),u=s.get(c);if(!u)continue;[[a-.2,r-1.6,.6,1.56],[a+.35,r-.8,.33,1.62]].forEach(([p,d,x,M],v)=>{let m=l+7,g=x*Math.acosh(1+(m-d)/x),y=[],w=40;for(let z=0;z<=w;z++){let E=z/w,H=E<.5?-1:1,D=Math.abs(2*E-1)**1.6,L=H*g*D,k=d+x*(Math.cosh(L/x)-1),W=Math.max(0,k-l+1);y.push(new j(p+L+.18*Math.sin(k*.9+v*2)*Math.min(1,W/3),k,M+.1*(1-D)-Math.min(1.2,W*.15)))}u.push(Ml(y,z=>.035+.015*Math.abs(2*z-1),v?4866344:4143652));for(let z=3;z<w-2;z++){let E=y[z];if(E.y>l-.2||Je(h+z,v)<.3)continue;let H=z%2?1:-1,D=.36*(.7+.5*Je(z,h+v)),L=(Je(z*1.7,v+3)-.5)*1.22,k=H>0?-.55+L:Math.PI+.55+L,W=Je(z*3,v)<.35?.82:1;u.push(...Tl(D,D*.34,[E.x+H*.03,E.y-.02,E.z+.04],k,H,W))}});{let p=[],d=a+2.1;for(let x=0;x<=14;x++){let M=x/14,v=r+.1-1.1*Math.min(1,M*1.3),m=Math.max(0,M-.7)/.3;p.push(new j(d+.05*Math.sin(M*5)+.16*Math.sin(m*5.5),v+.16*(1-Math.cos(m*5.5)),1.5))}u.push(si(p,.035,3813408))}}let i=new Fe;i.name="env-rope-bridges";for(let a of s.values()){let n=er(Le(a,!1),.014);for(let l of a)l.dispose();n.computeBoundingSphere();let r=new Me(n,Rs());r.castShadow=!0,r.receiveShadow=!0,r.matrixAutoUpdate=!1,r.name="env-rope-bridge",i.add(r)}return{group:i,spans:t.length}}var Uo=null;function Cl(){if(Uo)return Uo;let o=i=>{let a=new Wt;return[[0,.36],[.3,.02],[.11,.02],[.11,-.34],[-.11,-.34],[-.11,.02],[-.3,.02]].forEach(([r,l],h)=>{let c=r*i,u=(l-.01)*i+.01;h?a.lineTo(c,u):a.moveTo(c,u)}),a.closePath(),a},e=we(new $t(o(1.2)),65280,{p:[.01,-.035,-.008]}),t=we(new $t(o(1.16)),0,{p:[0,0,-.004]}),s=we(new Eo(o(.92),{depth:.02,bevelEnabled:!0,bevelThickness:.012,bevelSize:.012,bevelSegments:1}),16777215,{p:[0,0,-.02]});return Uo=Le([e,t,s],!1),e.dispose(),t.dispose(),s.dispose(),Uo}function Al(o){let e=new gt({vertexColors:!0});return e.color=o,e.onBeforeCompile=t=>{t.fragmentShader=t.fragmentShader.replace("#include <color_fragment>",`
  // jade inlay at 0.35-0.6 of the old neon (emissive pulse only), set in a dark carved groove
  // (early-b3) a deep jade inlay (#2d6b5e) with its pulse capped at 0.25 of the entity's glow; a pale chisel lip
  diffuseColor.rgb = vColor.r > 0.5 ? vec3(0.026, 0.147, 0.11) + diffuse * 0.1
    : vColor.g > 0.5 ? vec3(0.34, 0.33, 0.28) : vec3(0.02, 0.018, 0.014);`)},e.customProgramCacheKey=()=>"kit-inlay-v3",e}var qa=new Map;function Hl(o){if(qa.has(o.uuid))return qa.get(o.uuid);let e=o.index?o.toNonIndexed():o.clone();e.attributes.normal||e.computeVertexNormals(),e.computeBoundingBox();let t=e.boundingBox,s=(t.min.x+t.max.x)/2,i=(t.min.y+t.max.y)/2,a=(t.min.z+t.max.z)/2,n=(t.max.x-t.min.x)/2,r=(t.max.y-t.min.y)/2,l=(t.max.z-t.min.z)/2,h=e.attributes.position,c=e.attributes.color,u=h.count,f=new Float32Array(u*3),p=new Float32Array(u),d=new I(6964518),x=new I(4861722),M=new I(11836016),v=new I(9205078),m=new I(14065980);for(let g=0;g<u;g++){let y=(h.getX(g)-s)/n,w=(h.getY(g)-i)/r,z=(h.getZ(g)-a)/l,E=c?c.getX(g):.5,H=c?c.getY(g):.5,D=[Math.abs(y)>.82,Math.abs(w)>.82,Math.abs(z)>.82].filter(Boolean).length,L,k=1;D>=3?(L=m,k=2):E>.2&&E>H*1.6?L=Je(y*3+z,w*3)<.5?d:x:L=Lt.copy(M).lerp(v,Je(Math.round(y*4)+Math.round(z*4)*7,Math.round(w*4))).clone(),f[g*3]=L.r,f[g*3+1]=L.g,f[g*3+2]=L.b,p[g]=k}for(let g of Object.keys(e.attributes))g!=="position"&&g!=="normal"&&e.deleteAttribute(g);return e.setAttribute("color",new Ee(f,3)),e.setAttribute("aStone",new Ee(p,1)),e.computeBoundingSphere(),e.userData.persistent=!0,qa.set(o.uuid,e),e}var zl=6.15,Xn=5.05;function pt(o,e,t,s,i,a=2){let n=new Ro(o,e,t,a,s),r=n.attributes.position,l=new j,h=[];for(let c=0;c<3;c++)h.push({c:new j((Je(i,c)<.5?-1:1)*o/2,(Je(i+1,c)<.65?1:-1)*e/2,(Je(i+2,c)<.7?1:-1)*t/2),r:.08+.09*Je(i+3,c)});for(let c=0;c<r.count;c++){l.fromBufferAttribute(r,c);for(let u of h){let f=l.distanceTo(u.c);f<u.r&&l.multiplyScalar(1-(u.r-f)*.6/Math.max(.2,l.length()))}l.x+=(Je(l.y*7+i,l.z*5)-.5)*.016,l.z+=(Je(l.y*5+i,l.x*7)-.5)*.016,r.setXYZ(c,l.x,l.y,l.z)}return n.computeVertexNormals(),n}function Jn(o,e,t,s){let i=new Ne(o,e,t,10,1),a=i.attributes.position;for(let n=0;n<a.count;n++){let r=a.getX(n),l=a.getZ(n),h=a.getY(n),c=Math.atan2(l,r),u=1+(Je(Math.round(c*10)+s,h>0?1:2)-.5)*.08;a.setXYZ(n,r*u,h+(Je(Math.round(c*10),s)-.5)*.02,l*u)}return i.computeVertexNormals(),i}var Ll={base:{stone:[10196096,9407096,10788231],plinth:[7172198,8092784,8750198],moss:3888432,mossLit:5663288,groove:2760213,gold:13935166,band:1,wood:4863011},wet:{stone:[8288362,7630690,8748912],plinth:[5592138,6249810,6775898],moss:2374956,mossLit:3428922,groove:1316114,gold:12095807,band:1,wood:3352348},gilded:{stone:[11573876,10784620,12100218],plinth:[8747620,9405548,9931634],moss:4872750,mossLit:6976568,groove:3810322,gold:15250506,band:2,wood:5913890}},Xa=new Map;function Pl(o){if(Xa.has(o))return Xa.get(o);let e=Ll[o],t=(c,u,f={})=>we(c,u,{...f,stone:1}),s=[t(pt(1.95,.42,1.55,.06,11),e.plinth[0],{p:[.02,.21,0],r:[0,.04,0]}),t(pt(1.46,.42,1.22,.06,12),e.plinth[1],{p:[-.01,.62,.01],r:[0,-.05,.01]}),t(pt(1.02,.3,.9,.05,13),e.plinth[2],{p:[.01,.97,0],r:[0,.07,-.01]}),we(new Se(.2,7,5),e.mossLit,{p:[-.62,.44,.5],s:[1.6,.4,1]}),we(new Se(.15,7,5),e.moss,{p:[.55,.43,.56],s:[1.8,.36,.8]}),we(new Se(.14,7,5),e.moss,{p:[.7,.44,-.4],s:[1.3,.4,1.4]}),we(new Se(.12,6,5),e.mossLit,{p:[-.42,.85,.4],s:[1.5,.4,1]}),we(new Se(.1,6,4),e.moss,{p:[.35,1.13,.3],s:[1.4,.38,1]}),we(new Se(.1,6,5),e.moss,{p:[-.72,.3,.62],s:[.7,1.8,.25]})],i=zl-.62,a=1.12,n=i-a,r=6,l=n/r;for(let c=0;c<r;c++){let u=.31+(Je(c,4)-.5)*.03;if(s.push(t(Jn(u,u+.012,l-.05,20+c),e.stone[c%3],{p:[0,a+l/2,0],r:[0,Je(c,9)*3,0],k:.94+Je(c,6)*.12})),s.push(we(new Ne(u-.035,u-.035,.07,10),e.groove,{p:[0,a+l-.01,0]})),c===1||c===3||c===5){let f=a+l*.5;s.push(we(new Ne(u+.006,u+.006,.05,10),e.groove,{p:[0,f+.13,0]})),s.push(we(new Ne(u+.006,u+.006,.05,10),e.groove,{p:[0,f-.13,0]}));for(let p=0;p<7;p++){let d=-Math.PI/2+(p-3)*.42;s.push(we(new Ve(.05,.13,.03),e.groove,{p:[Math.sin(d)*(u+.004),f,Math.cos(d)*(u+.004)],r:[0,d,p%2?.5:-.5]}))}}e.band===2&&c%2===0&&s.push(we(new Ne(u+.012,u+.012,.045,12),e.gold,{p:[0,a+l-.04,0],stone:2})),a+=l}s.push(we(new Ne(.328,.328,.06,14),e.gold,{p:[0,i-.42,0],stone:2})),s.push(t(Jn(.42,.32,.26,40),e.stone[0],{p:[0,i+.08,0]})),s.push(we(new Ne(.4,.39,.06,14),e.gold,{p:[0,i+.23,0],stone:2})),s.push(we(new Ne(.045,.045,1.45,6),e.wood,{p:[-.62,Xn+.02,0],r:[0,0,Math.PI/2]})),s.push(we(new Ne(.335,.335,.07,10),2893346,{p:[0,Xn+.02,0]}));let h=er(Le(s,!1),.018,2757632);for(let c of s)c.dispose();return h.computeBoundingSphere(),h.userData.persistent=!0,Xa.set(o,h),h}var Zn={base:{face:10196096,cap:9407096,foot:7172198,moss:6257210,mossDk:4479020},wet:{face:8288874,cap:7630946,foot:5592138,moss:4086326,mossDk:2900520},gilded:{face:11048826,cap:10259310,foot:8024158,moss:6257210,mossDk:4479020}},Ja=new Map;function Dl(o){if(Ja.has(o))return Ja.get(o);let e=Zn[o]??Zn.base,t=(a,n,r={})=>we(a,n,{...r,stone:1}),s=[t(pt(1.05,1.3,.28,.06,31,1),e.face,{p:[0,.8,0],r:[0,0,.03]}),t(pt(1.22,.2,.42,.05,32,1),e.foot,{p:[0,.1,0],r:[0,.02,0]}),t(pt(1.2,.15,.4,.04,33,1),e.cap,{p:[.03,1.52,.01],r:[0,-.03,.035]}),we(new Se(.2,7,5),e.moss,{p:[-.33,1.6,.06],s:[1.5,.42,1.05]}),we(new Se(.14,7,5),e.mossDk,{p:[.3,1.6,-.06],s:[1.4,.38,1.2]}),we(new Se(.09,6,4),e.moss,{p:[-.52,1.42,.16],s:[.6,1.6,.3]}),we(new Se(.12,6,4),e.mossDk,{p:[.48,.24,.18],s:[1.4,.5,.8]})],i=Le(s,!1);for(let a of s)a.dispose();return i.computeBoundingSphere(),i.userData.persistent=!0,Ja.set(o,i),i}var Za=new Map,Qa=new Map;function Gl(o){if(Qa.has(o))return Qa.get(o);let e=(i,a,n={})=>we(i,a,{...n,stone:1}),t=[];for(let i=0;i<o;i++){let a=i+.5,n=Je(i,o*3.1);t.push(e(pt(.97,.47,1.25,.07,60+i*3+o,1),n<.5?11836020:10849900,{p:[a,-.31,0],r:[0,0,(n-.5)*.03]})),t.push(we(pt(.99,.13,1.29,.05,90+i,1),5665327,{p:[a,-.07,.01]})),t.push(we(new Se(.15,7,5),4876844,{p:[a-.25+n*.4,-.12,.6],s:[1.5,.55,.5]})),t.push(we(new Se(.19,8,5,0,Math.PI*2,Math.PI/2,Math.PI/2),4151850,{p:[a+(i%2?.12:-.1),-.54,.05],s:[1.5,.7,1.8]})),t.push(we(new Ne(.014,.03,i%2?.34:.22,5),6178352,{p:[a+(i%2?.3:-.28),i%2?-.7:-.64,.3],r:[0,0,i%2?.2:-.16]}))}let s=Le(t,!1);for(let i of t)i.dispose();return s.computeBoundingSphere(),s.userData.persistent=!0,Qa.set(o,s),s}function Fl(o){if(Za.has(o))return Za.get(o);let e=[],t=(n,r,l,h,c,u,f)=>{let p=Math.hypot(l-n,h-r)+c;e.push(we(new Ze(p,c),f,{p:[(n+l)/2,(r+h)/2,u],r:[0,0,Math.atan2(h-r,l-n)]}))},s=[[-.2,-.08],[.2,-.08],[.2,.08],[-.05,.08],[-.05,-.01],[.08,-.01]],i=[[-.18,.09],[.18,.09],[.18,-.09],[-.1,-.09],[-.1,.03],[.09,.03],[.09,-.03]];for(let n=0;n<o;n++){let r=n+.5,l=-.3,h=n%2?i:s,c=Je(n,o)<.5?1:-1;for(let u=0;u+1<h.length;u++){let[f,p]=h[u],[d,x]=h[u+1];t(r+f*c,l+p,r+d*c,l+x,.075,.641,0),t(r+f*c,l+p,r+d*c,l+x,.022,.646,16711680)}}let a=Le(e,!1);for(let n of e)n.dispose();return a.userData.persistent=!0,Za.set(o,a),a}var ei=null;function Bl(){if(ei)return ei;let o=new gt({vertexColors:!0});return o.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace("#include <color_fragment>",`
  diffuseColor.rgb = vColor.r > 0.5 ? vec3(0.176, 0.42, 0.37) * 0.55 + vec3(0.08, 0.3, 0.22) * 0.25 : vec3(0.075, 0.13, 0.12) * 0.55;`)},o.customProgramCacheKey=()=>"kit-rune-v1",ei=o}var Qn={base:{a:9407096,b:10196096,c:8354668,dk:6118224},wet:{a:7762018,b:8551532,c:6972760,dk:4867903},gilded:{a:10784620,b:11573876,c:9403486,dk:6969924}},ti=new Map;function Wl(o){if(ti.has(o))return ti.get(o);let e=Qn[o]??Qn.base,t=6257210,s=4544812,i=1709586,a=723978,n=(h,c,u={})=>we(h,c,{...u,stone:1}),r=[n(pt(1.14,.78,.86,.06,51,1),e.a,{p:[0,.62,-.02],r:[0,0,.02]}),n(pt(.96,.5,.8,.06,52,1),e.b,{p:[0,1.1,.04],r:[0,0,-.03]}),n(pt(1.18,.2,.46,.05,53,1),e.c,{p:[0,1.33,.26],r:[.14,0,.02]}),n(pt(.84,.2,.38,.04,54,1),e.dk,{p:[0,.85,.32]}),n(pt(.34,.52,.44,.05,55,1),e.c,{p:[-.68,.64,.04],r:[0,0,.1]}),n(pt(.34,.52,.44,.05,56,1),e.c,{p:[.68,.64,.04],r:[0,0,-.1]}),n(pt(.4,.34,.46,.05,57,1),e.dk,{p:[-.72,.17,.2],r:[0,.1,0]}),n(pt(.4,.34,.46,.05,58,1),e.dk,{p:[.72,.17,.2],r:[0,-.1,0]}),we(new Ve(.3,.19,.08),a,{p:[-.24,1.13,.43],r:[0,0,-.12]}),we(new Ve(.3,.19,.08),a,{p:[.24,1.13,.43],r:[0,0,.12]}),we(new Ve(.09,.2,.08),13221276,{p:[-.28,.98,.47]}),we(new Ve(.09,.2,.08),13221276,{p:[.28,.98,.47]}),we(new Ve(1,.035,.03),i,{p:[0,.76,.415]}),we(new Ve(1,.035,.03),i,{p:[0,.46,.415]}),we(new Se(.22,6,4),t,{p:[-.26,1.36,.02],s:[1.5,.45,1.2]}),we(new Se(.17,6,4),s,{p:[.3,1.36,-.16],s:[1.5,.5,1.3]}),we(new Se(.13,6,4),t,{p:[-.7,.92,0],s:[1.3,.45,1.3]}),we(new Se(.1,6,4),s,{p:[.52,1.02,.3],s:[.7,1.5,.3]})];for(let h=0;h<6;h++){let c=-.4+h*.16;r.push(we(new Ve(.035,.18,.03),i,{p:[c,.61,.415],r:[0,0,h%2?.45:-.45]}))}let l=Le(r,!1);for(let h of r)h.dispose();return l.computeVertexNormals(),l.computeBoundingSphere(),l.userData.persistent=!0,ti.set(o,l),l}var ks=null;function Nl(){if(ks)return ks;let o=[],e=(t,s,i,a)=>{let n=we(t,16777215,a),r=n.attributes.position.count,l=new Float32Array(r*2),h=t.attributes?.uv;for(let c=0;c<r;c++)l[c*2]=s,l[c*2+1]=i;if(n.setAttribute("aCard",new Ee(l,2)),s){let c=new Float32Array(r*2),u=n.attributes.position;for(let f=0;f<r;f++)c[f*2]=(u.getX(f)-a.p[0])/a.s[0]+.5,c[f*2+1]=(u.getY(f)-a.p[1])/a.s[1]+.5;n.setAttribute("uv",new Ee(c,2))}else n.setAttribute("uv",new Ee(new Float32Array(r*2),2));o.push(n)};e(new Ve(.17,.08,.04),0,1,{p:[-.24,1.13,.465],r:[0,0,-.12]}),e(new Ve(.17,.08,.04),0,1,{p:[.24,1.13,.465],r:[0,0,.12]}),e(new Ve(.06,.14,.02),0,.45,{p:[0,.61,.425]}),e(new Ze(1,1),1,1,{p:[-.24,1.13,.5],s:[.62,.42,1]}),e(new Ze(1,1),1,1,{p:[.24,1.13,.5],s:[.62,.42,1]}),ks=Le(o,!1);for(let t of o)t.dispose();return ks.computeBoundingSphere(),ks.userData.persistent=!0,ks}function Ol(o){return new He({uniforms:{uCol:{value:o}},vertexShader:`attribute vec2 aCard; varying vec2 vC; varying vec2 vUv2;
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
      }`,transparent:!0,depthWrite:!1,blending:bt})}function tr({scene:o,level:e}){kl();let t=_l(e);t.spans&&o.add(t.group);let s=e.def?.id==="1-3"?"wet":e.def?.id==="1-4"?"gilded":"base",i=new WeakSet,a=()=>{let n=0;return o.traverse(r=>{if(!r.isMesh||i.has(r))return;if(r.geometry?.attributes?.aKitBridge){r.visible=!1,i.add(r),n++;return}let l=r.material?.userData?.stoneVariant;if(l==="tablet"){i.add(r),r.geometry=Dl(s),r.material=Rs();for(let f of r.children)f.userData.isOutline&&(f.geometry=r.geometry);let c=r.parent,u=c?.children.find(f=>f.isMesh&&f!==r&&f.material?.isMeshBasicMaterial);if(u&&!u.userData.kitCarved){let f=new Me(Cl(),Al(u.material.color));f.position.copy(u.position),f.position.z=.156,f.rotation.copy(u.rotation),f.userData.noOutline=!0,f.name="kit-carved-arrow",c.add(f),u.visible=!1,u.userData.kitCarved=!0,n++}return}if(l==="slab"){i.add(r);for(let c of r.parent?.children??[])if(c.isMesh&&c.material?.isMeshBasicMaterial&&!c.userData.kitRune){c.geometry.computeBoundingBox();let u=c.geometry.boundingBox,f=Math.round(u.max.x-u.min.x+.5);if(f>0&&(c.geometry=Fl(f),c.material=Bl()),f>0&&!r.userData.kitPlat){r.userData.kitPlat=!0,r.geometry=Gl(f),r.material=Rs();for(let p of r.children)p.userData.isOutline&&(p.geometry=r.geometry)}else c.material.color.set(G.glyphGlow).multiplyScalar(.36).add(Lt.set(725519));c.userData.kitRune=!0}return}if(!r.userData.kitGuard&&r.children.length>=2){let c=r.children.filter(p=>p.isMesh&&p.material?.isMeshBasicMaterial),u=c.find(p=>p.material.color.getHex()===1314314&&p.visible===!1),f=c.find(p=>p!==u);if(u&&f){i.add(r),r.userData.kitGuard=!0,r.geometry=Wl(s),r.material=Rs();for(let p of r.children)p.userData.isOutline&&(p.geometry=r.geometry);f.geometry=Nl(),f.material=Ol(f.material.color),f.renderOrder=3,n++;return}}if((r.material?.customProgramCacheKey?.()??"").startsWith("liana-rope")&&!r.material.userData.kitHemp){let c=r.material,u=c.onBeforeCompile,f=c.customProgramCacheKey;c.onBeforeCompile=(p,d)=>{u.call(c,p,d);let x=p.uniforms.uRopeCol?.value;x&&(x[0].set(8019258),x[1].set(9071170),x[2].set(7032367))},c.customProgramCacheKey=()=>f.call(c)+"-hemp",c.userData.kitHemp=!0,c.needsUpdate=!0,i.add(r),n++;return}if(r.name==="Relic"&&r.parent?.name==="relic_block"&&!r.userData.kitRelic){r.geometry=Hl(r.geometry),r.material=Rs(),r.userData.kitRelic=!0,i.add(r),n++;return}if(r.geometry?.parameters?.width===3&&r.geometry.parameters.height===22&&r.material?.blending===bt){i.add(r);let c=r.parent?.children.find(u=>u.isMesh&&u.material?.vertexColors&&u.geometry?.userData?.persistent&&!u.userData.kitTotem);if(c){let u=Pl(s);c.geometry=u,c.material=Rs();for(let f of c.children)f.userData.isOutline&&(f.visible=!1);c.userData.kitTotem=!0,n++}}}),n};return{group:t.spans?t.group:null,pass:a,dispose(){t.spans&&(o.remove(t.group),t.group.traverse(n=>n.geometry?.dispose()))}}}var oi=`
varying vec3 vMWPos; varying vec3 vMWNrm; varying float vMTop; varying float vMMoss;`,sr=`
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
`,or=`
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
#endif`,ir={uMSeed:{value:0}},Ul={camp:17.3,"1-2":29.1,"1-3":41.7,"1-4":53.9};function nr(o){ir.uMSeed.value=Ul[o]??0}var rr=()=>({uMSeed:ir.uMSeed,uMStoneCool:{value:new I(7306874)},uMStoneWarm:{value:new I(8748910)},uMStoneDark:{value:new I(5463639)},uMStoneSlate:{value:new I(6714223)},uMJoint:{value:new I(2760213)},uMMossDk:{value:new I(2771502)},uMMossLit:{value:new I(5470778)},uMRoot:{value:new I(4143665)},uMAlgae:{value:new I(2046502)},uMLichen:{value:new I(12171412)}});var lr=`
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
}`;function ql(o){return function(){o|=0,o=o+1831565813|0;let e=Math.imul(o^o>>>15,1|o);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function Xl(o,e,t){let a=[],n=[],r=[];for(let h=0;h<=48;h++){let c=h/48,u=c*1.03;for(let f=0;f<=12;f++){let p=f/12,d=2*p-1,x=d*.5*o*(1+.14*u),M=-u*e,v=t*Math.sqrt(u)+.18*o*.5*(1-d*d)*(.4+.6*Math.min(1,u*3));a.push(x,M,v),n.push(p,1-c)}}for(let h=0;h<48;h++)for(let c=0;c<12;c++){let u=h*13+c,f=u+1,p=u+12+1,d=p+1;r.push(u,p,f,f,p,d)}let l=new je;return l.setAttribute("position",new Ae(a,3)),l.setAttribute("uv",new Ae(n,2)),l.setIndex(r),l.computeVertexNormals(),l}function cr({width:o=2.2,height:e=8,position:t=new j,facing:s=new j(0,0,1),seed:i=1,foamDetail:a=2}={}){let n=ql(i*7919+3),r=new Fe;r.name="waterfall",r.position.copy(t);let l=s.clone();l.y=0,l.lengthSq()<1e-6&&l.set(0,0,1),l.normalize(),r.quaternion.setFromUnitVectors(new j(0,0,1),l);let h=Math.min(1.2,.18*e+.2),c={value:0},u=()=>vt.clone(qt.fog),f=new He({name:"PetalwindWaterfall",uniforms:{...u(),uTime:c,uSize:{value:new De(o,e)},uCyan:{value:new I(G.waterMid).lerp(new I(G.waterShallow),.35)},uDeep:{value:new I(G.waterDeep).lerp(new I(G.waterMid),.35)},uShallow:{value:new I(G.waterShallow)},uWhite:{value:new I(G.waterFoam)}},vertexShader:Vl,fragmentShader:Il,side:tt,fog:!0}),p=new Me(Xl(o,e,h),f);p.name="waterfallRibbon",r.add(p);let d=[],x=Math.max(4,Math.round(o/.38));for(let N=0;N<x;N++){let ae=x===1?.5:N/(x-1),ie=(ae-.5)*o*.98,C=.26+.1*n()+.08*(1-Math.abs(ae-.5)*2);d.push({p:[ie,.02+.05*n(),.12+.08*n()],s:[C*1.15,C*.8,C],anim:[n()*6.28,2+n()*1.5,0,0]})}let M=h+.05,v=Math.max(7,Math.round(o*4.5));for(let N=0;N<v;N++){let ae=N/v*Math.PI*2+n()*.5,ie=(.35+.35*n())*o*.55,C=(.34+.3*n())*Math.min(1.4,.55+o*.25);d.push({p:[Math.cos(ae)*ie*1.2,-e+.05+.1*n(),M+Math.sin(ae)*ie*.6],s:[C,C*.9,C],anim:[n()*6.28,1.6+n()*1.4,1,1]})}d.push({p:[0,-e+.1,M],s:[o*.38,o*.3,o*.32],anim:[0,1.8,1,.6]});let m=Math.max(5,Math.round(o*3));for(let N=0;N<m;N++){let ae=(.22+.2*n())*Math.min(1.4,.55+o*.25);d.push({p:[(n()-.5)*o*.9,-e+.25,M+(n()-.3)*.5],s:[ae,ae,ae],anim:[N/m+n()*.1,.45+n()*.25,2,.9+n()*.8]})}let g=new Ki(1,a),y=new Float32Array(d.length*4);d.forEach((N,ae)=>y.set(N.anim,ae*4)),g.setAttribute("aAnim",new wo(y,4));let w=new He({name:"PetalwindFoamPuffs",uniforms:{...u(),uTime:c,uSunDirView:ze.uSunDirView,uLit:{value:new I(G.waterFoam)},uShade:{value:new I(G.cloudShade).lerp(new I(G.waterShallow),.35)},uRimCol:{value:new I(G.cloudRim)}},vertexShader:jl,fragmentShader:Yl,fog:!0}),z=new it(g,w,d.length);z.name="waterfallFoam";let E=new Xe,H=new ot;d.forEach((N,ae)=>{E.compose(new j(...N.p),H,new j(...N.s)),z.setMatrixAt(ae,E)}),z.instanceMatrix.needsUpdate=!0,z.computeBoundingSphere(),z.boundingSphere.radius+=2.5,r.add(z);let D=o*1.25+.6,L=new Ze(D*2,D*2);L.rotateX(-Math.PI/2);let k=new He({name:"PetalwindSplash",uniforms:{...u(),uTime:c,uFoam:{value:new I(G.waterFoam)},uTint:{value:new I(G.caustic)}},vertexShader:Kl,fragmentShader:$l,fog:!0,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4}),W=new Me(L,k);return W.name="waterfallSplash",W.position.set(0,-e+.1,M),r.add(W),{group:r,update(N){c.value=N}}}var hr=["fog_pars_vertex","fog_vertex","fog_pars_fragment","fog_fragment"],_s=null;function ur(o={}){let e=o.waterY??-3.2,t=(o.sun??xt).clone().normalize();if(!_s){_s={};for(let i of hr)_s[i]=_t[i]}let s=`
#define JF_BASE_Y ${e.toFixed(3)}
#define JF_FALL ${(o.falloff??.075).toFixed(4)}
#define JF_TOP ${(o.top??.5).toFixed(3)}
#define JF_MAX ${(o.max??.93).toFixed(3)}
#define JF_WARM ${(o.warm??.85).toFixed(3)}
#define JF_SUN vec3(${t.x.toFixed(4)}, ${t.y.toFixed(4)}, ${t.z.toFixed(4)})
#define JF_WARM_COL ${Na(Wa(o.warmCol??ke.fogWarm))}
#define JF_MID_COL ${Na(Wa(o.midCol??ke.fogMid))}
#define JF_COOL_NEAR ${(o.coolRange?.[0]??45).toFixed(1)}
#define JF_COOL_FAR ${(o.coolRange?.[1]??150).toFixed(1)}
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
${s}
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
#endif`,{uninstall:ai}}function ai(){if(_s){for(let o of hr)_t[o]=_s[o];_s=null}}var Jl=`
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
}`;function fr(o={}){let e=a=>new I(a),t=vt.merge([qt.fog,{uZenith:{value:e(ke.skyZenith)},uMid:{value:e(ke.skyMid)},uHorizon:{value:e(ke.skyHorizon)},uWarm:{value:e(ke.skyWarm)},uWarmHi:{value:e(ke.skyWarmHi)},uCoolLo:{value:e(ke.skyCoolLo)},uCoolHi:{value:e(ke.skyCoolHi)},uSunCore:{value:e(ke.sunCore)},uSunGlow:{value:e(ke.sunGlow)},uCloudLit:{value:e(ke.cloudLit)},uCloudShade:{value:e(ke.cloudShade)},uSun:{value:(o.sun??xt).clone()},uClouds:{value:o.clouds??1},uRidge:{value:o.ridge??1},uSunCone:{value:0}}]);t.uTime=ze.uTime;let s=new He({name:"JungleSky",uniforms:t,vertexShader:Jl,fragmentShader:Zl,side:ys,depthWrite:!1,fog:!0}),i=new Me(new Se(500,40,20),s);return i.name="env-sky",i.renderOrder=1e3,i.frustumCulled=!1,i.matrixAutoUpdate=!1,{mesh:i,uniforms:t,dispose(){i.geometry.dispose(),s.dispose()}}}var Vo=20,ii=20,Io=8,Ql=`
varying vec3 vWPos;
#include <fog_pars_vertex>
void main() {
  vec4 world = modelMatrix * vec4(position, 1.0);
  vWPos = world.xyz;
  vec4 mvPosition = viewMatrix * world;
  gl_Position = projectionMatrix * mvPosition;
  #include <fog_vertex>
}`,ec=`
#define MAX_BOX ${Vo}
#define MAX_CIRC ${ii}
#define MAX_POOLS ${Io}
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
}`;function pr(o={}){let e=o.waterY??-3.2,t=o.zNear??6,s=o.zFar??-560,i=o.width??1200,a=new Ze(i,t-s,4,8);a.rotateX(-Math.PI/2),a.translate(0,0,(t+s)/2);let n=w=>new I(w),r=[],l=[];for(let w=0;w<Vo;w++)r.push(new Rt(1e5,1e5,1e5,1e5));for(let w=0;w<ii;w++)l.push(new Rt(1e5,1e5,.1,0));let h=vt.merge([qt.fog,{uBoxes:{value:[]},uCircs:{value:[]},uNBox:{value:0},uNCirc:{value:0},uPools:{value:[]},uNPools:{value:0},uDeep:{value:n(ke.waterDeep)},uMid:{value:n(ke.waterMid)},uShallow:{value:n(ke.waterShallow)},uReflCanopy:{value:n(ke.waterReflCanopy)},uReflMist:{value:n(ke.waterReflMist)},uFoam:{value:n(ke.foam)},uSunGlow:{value:n(ke.sunGlow)},uSunCore:{value:n(ke.sunCore)},uWarmSky:{value:n(14673586)},uSun:{value:xt.clone()},uDetail:{value:o.tier==="low"?.6:1},uLowMist:{value:o.lowMist??.3},uMistCool:{value:n(ke.waterMist??ke.mistCool)},uMistWarm:{value:n(14281924)},uBoxR:{value:[]}}]);h.uTime=ze.uTime,h.uBoxes.value=r;let c=new Array(Vo).fill(.3);h.uBoxR.value=c,h.uCircs.value=l;let u=[];for(let w=0;w<Io;w++)u.push(new Rt(1e5,1e5,1,0));h.uPools.value=u;let f=[],p=new He({name:"JungleWater",uniforms:h,vertexShader:Ql,fragmentShader:ec,fog:!0,defines:o.tier==="low"?{WATER_LITE:1}:{}}),d=new Me(a,p);d.name="env-water",d.position.y=e,d.frustumCulled=!1;let x=[],M=[],v=o.tier==="low"?10:Vo,m=o.tier==="low"?10:ii,g=NaN,y={mesh:d,material:p,addShoreBox(w,z,E,H,D=.3){x.push({x0:w,z0:z,x1:E,z1:H,r:D,cx:(w+E)/2}),g=NaN},addShoreCircle(w,z,E,H=0){M.push({x:w,z,r:E,kind:H,cx:w}),g=NaN},setPools(w){f=w.slice(),g=NaN},visiblePools:[],update(w){if(d.position.x=Math.round(w/4)*4,Math.abs(w-g)<1)return;g=w;let z=f.filter(k=>Math.abs(k.x-w)<40+Math.max(0,-k.z)*.75).sort((k,W)=>Math.abs(k.x-w)-Math.abs(W.x-w)).slice(0,Io);for(let k=0;k<Io;k++){let W=z[k];W?u[k].set(W.x,W.z,W.w,W.i):u[k].set(1e5,1e5,1,0)}h.uNPools.value=z.length,y.visiblePools=z;let E=(k,W,N)=>W>w-26-Math.max(0,-N)*.75&&k<w+26+Math.max(0,-N)*.75,H=(k,W)=>Math.abs(k.cx-w)-Math.abs(W.cx-w),D=x.filter(k=>E(k.x0,k.x1,k.z1)).sort(H).slice(0,v);D.forEach((k,W)=>{r[W].set(k.x0,k.z0,k.x1,k.z1),c[W]=k.r}),h.uNBox.value=D.length;let L=M.filter(k=>E(k.x-k.r,k.x+k.r,k.z)).sort(H).slice(0,m);L.forEach((k,W)=>l[W].set(k.x,k.z,k.r,k.kind)),h.uNCirc.value=L.length},dispose(){a.dispose(),p.dispose()}};return y}var Ct=o=>new I(o);function Yo(o,e){let t=o.attributes.position,s=new Float32Array(t.count*3),i=new I;for(let a=0;a<t.count;a++)e(t.getX(a),t.getY(a),t.getZ(a),i),s[a*3]=i.r,s[a*3+1]=i.g,s[a*3+2]=i.b;return o.setAttribute("color",new Ee(s,3)),o}function tc(){let t=[0,.02,0],s=[],i=[],a=[];for(let u=0;u<=18;u++){let f=.225+u/18*(Math.PI*2-.45);i.push([Math.cos(f)*.62,.015,Math.sin(f)*.62]),a.push([Math.cos(f),.05+.02*Math.sin(f*5),Math.sin(f)])}for(let u of i)t.push(...u);for(let u of a)t.push(...u);let n=19;for(let u=0;u<18;u++){s.push(0,1+u+1,1+u);let f=1+u,p=1+u+1,d=1+n+u,x=1+n+u+1;s.push(f,p,d,p,x,d)}let r=new je;r.setAttribute("position",new Ae(t,3)),r.setIndex(s),r.computeVertexNormals();let l=Ct(1325602),h=Ct(2841134),c=Ct(5603124);return Yo(r.toNonIndexed(),(u,f,p,d)=>{let x=Math.hypot(u,p),M=Math.atan2(p,u),v=Math.pow(Math.abs(Math.cos(M*4.5)),12);d.copy(h).lerp(c,Math.min(1,x*.8)).lerp(l,v*.35+(x<.1?.5:0))})}function sc(){let o=[],e=new Se(.2,6,4,0,Math.PI*2,0,Math.PI/2);e.scale(.55,1.5,1),e.translate(0,0,.12);for(let r=0;r<2;r++){let l=r?6:8;for(let h=0;h<l;h++){let c=e.clone();c.rotateX(r?-.35:-.9),c.rotateY(h/l*Math.PI*2+r*.3),r&&c.scale(.8,.9,.8),o.push(c.toNonIndexed())}}let t=new Se(.07,6,4);t.translate(0,.08,0),o.push(t.toNonIndexed());for(let r of o)for(let l of Object.keys(r.attributes))l!=="position"&&l!=="normal"&&r.deleteAttribute(l);let s=Le(o,!1),i=Ct(G.flowerMagenta),a=Ct(G.flowerWhite),n=Ct(G.flowerYellow);return Yo(s,(r,l,h,c)=>{Math.hypot(r,h)<.075&&l>.04?c.copy(n):c.copy(a).lerp(i,be.clamp(l/.3,0,1)*.85)})}function oc(){let o=new Wt;o.moveTo(0,0),o.bezierCurveTo(.25,.22,.7,.2,1,0),o.bezierCurveTo(.7,-.2,.25,-.22,0,0);let e=new $t(o,5);return e.rotateX(-Math.PI/2),e.translate(-.5,.01,0),e.computeVertexNormals(),Yo(e.toNonIndexed(),(t,s,i,a)=>a.setRGB(1,1,1).multiplyScalar(.85+.15*(t+.5)))}function ac(){let o=[],e=os(5);for(let n=0;n<9;n++){let r=1.1+e()*1.3,l=.07+e()*.04,h=new Ze(l,r,1,4);h.translate(0,r/2,0);let c=h.attributes.position,u=(e()-.3)*.5;for(let f=0;f<c.count;f++){let p=c.getY(f)/r;c.setX(f,c.getX(f)*(1-p*.9)+u*p*p*r*.5)}h.rotateY(e()*Math.PI),h.translate((e()-.5)*.5,0,(e()-.5)*.4),h.computeVertexNormals(),o.push(h.toNonIndexed())}for(let n of o)for(let r of Object.keys(n.attributes))r!=="position"&&r!=="normal"&&n.deleteAttribute(r);let t=Le(o,!1),s=Ct(1853994),i=Ct(5016116),a=Ct(13157482);return Yo(t,(n,r,l,h)=>{let c=Math.min(1,r/2.2);h.copy(s).lerp(i,Math.min(1,c*2)).lerp(a,Math.max(0,c-.55)*1.6)})}function jo(o,{amp:e=.05,drift:t=0}={}){let s=Be(o),i=s.onBeforeCompile;s.onBeforeCompile=n=>{i(n),n.uniforms.uTime=ze.uTime,n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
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
gl_Position = projectionMatrix * mvPosition;`)};let a=s.customProgramCacheKey();return s.customProgramCacheKey=()=>`${a}-sway-${e}-${t}`,s}function dr(o){let e=o.waterY??-3.2,t=o.tier??"high",s=os(o.seed??11),i=new Fe;i.name="env-water-dressing";let a=t==="low"?.45:t==="med"?.75:1,n=new Xe,r=new ot,l=new mt,h=new j,c=new j,u=(E,H,D=.4)=>o.boxes.some(L=>E>L.x0-D&&E<L.x1+D&&H>L.z0-D&&H<L.z1+D)||o.circles.some(L=>Math.hypot(E-L.x,H-L.z)<L.r+D+(L.kind?2.5:0)),f=[],p=[],d=Math.round((o.xMax-o.xMin)/9*a),x=[...o.boxes.map(E=>({x:E.x0+s()*(E.x1-E.x0),z:E.z0-1.2-s()*1.5})),...o.circles.filter(E=>!E.kind).map(E=>({x:E.x+(s()-.5)*E.r*2,z:E.z+E.r+.8}))];for(let E=0;E<d;E++){let H=x.length&&s()<.7?x[Math.floor(s()*x.length)]:null,D=H?H.x:o.xMin+s()*(o.xMax-o.xMin),L=H?H.z:-4-Math.pow(s(),1.4)*26,k=3+Math.floor(s()*9);for(let W=0;W<k;W++){let N=D+(s()-.5)*3.2,ae=L+(s()-.5)*2.2;if(u(N,ae))continue;let ie=.28+Math.pow(s(),2)*.55;f.push({x:N,z:ae,s:ie,ry:s()*Math.PI*2}),s()<.12&&p.push({x:N+.05,z:ae,s:.8+s()*.5})}}let M=new it(tc(),jo({vertexColors:!0,rim:.12,sheen:.18,spec:.1},{amp:0,drift:.02}),f.length),v=[16777215,14213320,12108968,13215114,10464908].map(Ct);if(f.forEach((E,H)=>{l.set((s()-.5)*.06,E.ry,(s()-.5)*.06),r.setFromEuler(l),n.compose(c.set(E.x,e+.01+H*4e-4,E.z),r,h.set(E.s,E.s,E.s)),M.setMatrixAt(H,n),M.setColorAt(H,v[s()<.5?0:1+Math.floor(s()*4)])}),M.receiveShadow=!0,i.add(M),p.length){let E=new it(sc(),jo({vertexColors:!0,rim:.7,sheen:.1,emissive:3803680,emissiveIntensity:.25},{amp:0,drift:.02}),p.length);p.forEach((H,D)=>{l.set(0,s()*6.28,0),r.setFromEuler(l),n.compose(c.set(H.x,e+.03,H.z),r,h.setScalar(H.s)),E.setMatrixAt(D,n)}),i.add(E)}let m=Math.round((o.xMax-o.xMin)*1.4*a),g=[14263361,12083502,10274122,7313978,14729312].map(Ct),y=new it(oc(),jo({vertexColors:!0,rim:.3,sheen:.2},{amp:0,drift:.35}),m),w=0;for(let E=0;E<m;E++){let H=o.xMin+s()*(o.xMax-o.xMin),D=-3.2-Math.pow(s(),1.2)*30;if(u(H,D,.2))continue;l.set(0,s()*Math.PI*2,0),r.setFromEuler(l);let L=.18+s()*.22;n.compose(c.set(H,e+.012,D),r,h.set(L,L,L)),y.setMatrixAt(w,n),y.setColorAt(w,g[Math.floor(s()*g.length)]),w++}y.count=w,i.add(y);let z=[];for(let E of o.boxes){let H=Math.max(1,Math.round((E.x1-E.x0)*.5*a));for(let D=0;D<H;D++)s()<.8&&z.push({x:E.x0+s()*(E.x1-E.x0),z:E.z0-.35-s()*.7,s:.6+s()*.6})}for(let E of o.circles){if(E.kind)continue;let H=Math.round(2*a+s()*2);for(let D=0;D<H;D++){let L=s()*Math.PI*2;z.push({x:E.x+Math.cos(L)*(E.r+.3),z:E.z+Math.sin(L)*(E.r+.3),s:.7+s()*.7})}}if(z.length&&o.reeds!==!1){let E=new it(ac(),jo({vertexColors:!0,rim:.6,sheen:.15,side:tt},{amp:.04,drift:0}),z.length);z.forEach((H,D)=>{l.set(0,s()*6.28,0),r.setFromEuler(l),n.compose(c.set(H.x,e-.1,H.z),r,h.set(H.s,H.s*(.8+s()*.5),H.s)),E.setMatrixAt(D,n)}),E.castShadow=!1,i.add(E)}return{group:i,counts:{pads:f.length,lotus:p.length,leaves:w,reeds:z.length},dispose(){i.traverse(E=>{E.isMesh&&(E.geometry.dispose(),E.material.dispose())})}}}var Ko=8,ic=`
varying vec3 vWPos;
void main() {
  vec4 w = modelMatrix * vec4(position, 1.0);
  vWPos = w.xyz;
  gl_Position = projectionMatrix * viewMatrix * w;
}`,nc=`
#define MAX_POOLS ${Ko}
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
}`,rc=[{z:-34,h:8,d:.12,sc:1.1,dr:.006,tiers:["high"]},{z:-48,h:13,d:.18,sc:.9,dr:-.005,tiers:["low","med","high"]},{z:-76,h:20,d:.27,sc:.7,dr:.004,tiers:["med","high"]},{z:-112,h:30,d:.38,sc:.5,dr:-.003,tiers:["low","med","high"]}],lc=[];function mr(o={}){let e=o.waterY??-3.2,t=o.tier??"high",s=o.camZ??17,i=Math.max(1.6,o.aspect??1.78),a=new Fe;a.name="env-mist";let n=[],r=u=>new I(u),l=[];for(let u=0;u<Ko;u++)l.push(new Rt(1e5,0,1,0));let h={value:0},c=(u,f,p)=>{if(!u.tiers.includes(t))return;let x=(s-u.z)*.3*i*2.4+40,M=e-(p?.15:.6),v=e+u.h,m=new Ze(x,v-M,1,1);m.translate(0,(v+M)/2,0);let g={uTime:ze.uTime,uDensity:{value:u.d*(o.density??1)},uBaseY:{value:M},uTopY:{value:v},uWater:{value:e},uSeed:{value:f*17.3+(p?5.1:0)},uDrift:{value:u.dr},uScale:{value:u.sc},uBand:{value:p?1:0},uCool:{value:r(ke.mistCool)},uWarm:{value:r(ke.mistWarm)},uSun:{value:xt.clone()},uPools:{value:l},uNPools:h},y=new He({name:p?"JungleMistBand":"JungleMist",uniforms:g,vertexShader:ic,fragmentShader:nc,transparent:!0,depthWrite:!1,fog:!1}),w=new Me(m,y);w.position.z=u.z,w.frustumCulled=!1,w.renderOrder=2,w.userData.z=u.z,w.name=p?"env-mist-band":"env-mist-sheet",a.add(w),n.push(w)};return rc.forEach((u,f)=>c(u,f,!1)),lc.forEach((u,f)=>c(u,f,!0)),{group:a,sheets:n,setPools(u){let f=Math.min(Ko,u.length);for(let p=0;p<Ko;p++)p<f?l[p].set(u[p].x,u[p].z,u[p].w,u[p].i):l[p].set(1e5,0,1,0);h.value=f},update(u){for(let f of n)f.position.x=u},dispose(){for(let u of n)u.geometry.dispose(),u.material.dispose()}}}var cc=`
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
}`;function gr(o){let e=o.tier??"high",t=o.waterY??-3.2,s=o.topY??24,i=os(o.seed??7),a=[],n=()=>.33+i()*.2,r=30,l=o.heroZ??-37,h=(o.gaps??[]).slice().sort((H,D)=>H.x-D.x),c=[];for(let H=o.xMin;H<o.xMax;H+=r){let D=h.filter(L=>L.x>=H&&L.x<H+r).sort((L,k)=>(k.w??3)-(L.w??3));if(D.length){let L=D[0];a.push({x:L.x,z:l-i()*4,w:Math.min(3.6,Math.max(2.2,(L.w??3)*.7)),tilt:n(),inten:L.i??1,seed:i(),hero:!0}),c.push(L.x);let k=D.find(W=>Math.abs(W.x-L.x)>r*.45);k&&i()<.35&&(a.push({x:k.x,z:l-2-i()*4,w:Math.min(2.8,Math.max(1.8,(k.w??3)*.5)),tilt:n(),inten:.6,seed:i(),hero:!0}),c.push(k.x))}else{let L=H+r*(.3+i()*.4);a.push({x:L,z:l-i()*4,w:2.4+i()*1.2,tilt:n(),inten:.8,seed:i(),hero:!0}),c.push(L)}}for(let H=o.xMin-10;H<o.xMax+10;H+=14+i()*10)c.some(D=>Math.abs(D-H)<9)||a.push({x:H,z:-33-i()*10,w:.8+i()*1.4,tilt:n(),inten:.12+i()*.14,seed:i(),hero:!1});let u=o.avoid??[];if(e!=="low")for(let H=o.xMin-20;H<o.xMax+20;H+=40+i()*24){let D=3+i()*3,L=n(),k=-46-i()*20,W=.16+i()*.12,N=i(),ae=H+(s-t)*Math.tan(L)+D*1.5;u.some(ie=>ae>ie.x0&&H-D<ie.x1)||a.push({x:H,z:k,w:D,tilt:L,inten:W,seed:N,hero:!1})}for(let H of o.landmarks??[]){let D=n(),L=s+14,k=H.y??t+12;a.push({x:H.x-(L-k)*Math.tan(D),z:H.z+4,w:H.w??12,tilt:D,inten:.9,seed:i(),hero:!0,far:!0,top:L,bottom:k-6})}let f=[],p=[],d=[],x=[],M=(H,D,L)=>[H*Math.cos(L)-D*Math.sin(L),H*Math.sin(L)+D*Math.cos(L)],v=[];for(let H of a){let D=H.top??s+(i()-.5)*4,L=H.bottom??t-.2,k=(D-L)/Math.cos(H.tilt),W=H.w*.45,N=H.w*(H.far?1.5:2.1),ae=f.length/3,ie=[[-W/2,0,0,1],[W/2,0,1,1],[-N/2,-k,0,0],[N/2,-k,1,0]];for(let[C,U,F,ee]of ie){let[J,ue]=M(C,U,H.tilt);f.push(H.x+J,D+ue,H.z),p.push(F,ee),d.push(H.seed*10,H.inten,H.far?2:H.hero?1:0)}x.push(ae,ae+2,ae+1,ae+1,ae+2,ae+3),H.top=D,H.L=k,H.landX=H.x+(D-t)*Math.tan(H.tilt),H.wAt=C=>(W+(N-W)*((D-C)/(D-L)))/2,H.hero&&!H.far&&v.push({x:H.landX,z:H.z,w:H.wAt(t),i:H.inten})}let m=new je;m.setAttribute("position",new Ae(f,3)),m.setAttribute("uv",new Ae(p,2)),m.setAttribute("aRay",new Ae(d,3)),m.setIndex(x);let g=new He({name:"JungleRays",vertexShader:cc,fragmentShader:hc,uniforms:{uTime:ze.uTime,uWaterY:{value:t},uGain:{value:e==="low"?.36:.42},uColor:{value:new I(ke.ray)},uHot:{value:new I(16765562)}},transparent:!0,depthWrite:!1,blending:bt,side:tt,fog:!1}),y=new Me(m,g);y.name="env-rays",y.renderOrder=6,y.frustumCulled=!1;let w=new Fe;w.add(y);let z=null,E=e==="high"?110:e==="med"?60:0;if(E){let H=[],D=[],L=[];for(let N of a)if(!(!N.hero||N.far))for(let ae=0;ae<E*N.inten;ae++){let ie=.2+Math.pow(i(),.7)*.78,C=(i()-.5)*2*Math.pow(i(),.5),[U,F]=M(0,-ie*N.L,N.tilt),ee=N.top+F;ee<t+.3||(H.push(N.x+U+C*N.wAt(ee)*.8,ee,N.z+(i()-.5)*2),D.push(i()*100,(1-Math.abs(C)*.6)*N.inten,.5+i()*.9,i()*6.28),L.push(N.landX,Math.tan(N.tilt),N.wAt(ee)))}let k=new je;k.setAttribute("position",new Ae(H,3)),k.setAttribute("aMote",new Ae(D,4)),k.setAttribute("aShaft",new Ae(L,3));let W=new He({name:"JungleMotes",vertexShader:uc,fragmentShader:fc,uniforms:{uTime:ze.uTime,uPx:{value:o.pixelRatio??1},uWaterY:{value:t},uColor:{value:new I(ke.mote)}},transparent:!0,depthWrite:!1,blending:bt,fog:!1});z=new bo(k,W),z.name="env-motes",z.frustumCulled=!1,z.renderOrder=7,w.add(z)}return{group:w,shafts:a,rays:y,motes:z,pools:v,setPixelRatio(H){z&&(z.material.uniforms.uPx.value=H)},dispose(){m.dispose(),g.dispose(),z&&(z.geometry.dispose(),z.material.dispose())}}}var vr=`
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
}`;function vc(o,e,t){let a=[],n=[],r=[];for(let h=0;h<=36;h++){let c=h/36,u=c*1.02;for(let f=0;f<=8;f++){let p=f/8,d=2*p-1;a.push(d*.5*o*(1+.22*u),-u*e,t*Math.sqrt(u)+.16*o*.5*(1-d*d)),n.push(p,1-c)}}for(let h=0;h<36;h++)for(let c=0;c<8;c++){let u=h*9+c,f=u+1,p=u+8+1,d=p+1;r.push(u,p,f,f,p,d)}let l=new je;return l.setAttribute("position",new Ae(a,3)),l.setAttribute("uv",new Ae(n,2)),l.setIndex(r),l.computeBoundingSphere(),l}function xc(o){let e=[],t=[],s=[],i=[];o.forEach((r,l)=>{let h=[[-1,0],[1,0],[-1,1],[1,1]];for(let[u,f]of h)e.push(r.x,r.y,r.z),t.push(u,f,r.seed,r.a),s.push(r.hw,r.h);let c=l*4;i.push(c,c+1,c+2,c+1,c+3,c+2)});let a=new je;a.setAttribute("position",new Ae(e,3)),a.setAttribute("aCard",new Ae(t,4)),a.setAttribute("aSize",new Ae(s,2)),a.setIndex(i);let n=Math.max(...o.map(r=>Math.hypot(r.hw,r.h)))+1;return a.boundingSphere=new Ns(new j(0,o[0].y+n*.4,o[0].z),n*1.2),a}function ni(o={}){let e=o.width??4,t=o.height??24,s=o.seed??1,i=new Fe;i.name="env-waterfall",i.position.copy(o.position??new j);let a=Math.min(1.4,.05*t+.3),n=M=>new I(M),r=new De(...o.cap??[.85,.5]),l=()=>vt.clone(qt.fog),h=new He({name:"JungleWaterfall",uniforms:{...l(),uTime:ze.uTime,uSeed:{value:s*17.1},uSize:{value:new De(e,t)},uCap:{value:r},uCore:{value:n(3039064)},uStreak:{value:n(10273460)},uFoam:{value:n(15002850)},uWarm:{value:n(16767392)}},vertexShader:pc,fragmentShader:dc,transparent:!0,depthWrite:!1,side:tt,fog:!0}),c=new Me(vc(e,t,a),h);c.name="env-waterfall-ribbon",c.renderOrder=2,i.add(c);let u=-t,f=a+.6,p=[{x:0,y:u-.3,z:f+.4,hw:e*1.35,h:e*1.25,seed:s*1.3,a:.75},{x:-e*.35,y:u-.2,z:f+.9,hw:e*.8,h:e*1.6,seed:s*2.7+5,a:.6},{x:e*.4,y:u-.2,z:f+1.2,hw:e*.65,h:e*1.05,seed:s*3.9+11,a:.5}];o.tier==="low"&&(p.length=1);let d=new He({name:"JungleWaterfallPlume",uniforms:{...l(),uTime:ze.uTime,uCap:{value:new De(.92,.3)},uCool:{value:n(ke.mistCool)},uWarm:{value:n(ke.mistWarm)},uSpray:{value:n(16774364)}},vertexShader:mc,fragmentShader:gc,transparent:!0,depthWrite:!1,fog:!0}),x=new Me(xc(p),d);return x.name="env-waterfall-plume",x.renderOrder=2,i.add(x),{group:i,ribbon:c,plume:x,base:new j(i.position.x,i.position.y-t,i.position.z+a),update(){},dispose(){c.geometry.dispose(),h.dispose(),x.geometry.dispose(),d.dispose()}}}var yc=1.4,wc=-2.3,xr={rock_mossy_a:.7,rock_mossy_b:.6,ruin_pillar_a:.45,ruin_pillar_b:.6,jungle_tree_giant:1.4,ruin_head:1.1,palm_tree:.2,temple_stepped:4};function bc(o){let e=o.s??1,t=ns(o.name)?Ka(o.name):null;if(o.name==="ruin_arch"){let i=t?(t.max.x-t.min.x)/2:2.2,a=t?(t.max.z-t.min.z)/2:.6,n=Math.cos(o.ry??0);return[{x:o.x-(i-a)*e*n,z:o.z,r:a*e*1.05},{x:o.x+(i-a)*e*n,z:o.z,r:a*e*1.05}]}if(o.name==="palm_tree")return[];let s=t?Math.min(Math.min(t.max.x-t.min.x,t.max.z-t.min.z)*.3,(xr[o.name]??1)*1.3):xr[o.name];return s==null?[]:[{x:o.x,z:o.z,r:s*e}]}function Ec(o,e){for(let t of o.children)if(t.name===e.name&&t.visible&&Math.abs(t.position.x-e.x)<.05&&Math.abs(t.position.z-e.z)<.05)return!0;return!1}function yr(o,e,t,s,i=1){let a=os(i*7919+13),n=(t-o)/2,r=(s-e)/2,l=(o+t)/2,h=(e+s)/2,c=n>=r,u=c?n:r,f=Math.max(.4,c?r:n),p=Math.max(1,Math.min(5,Math.round(u/f)+1));if(p===1)return[{x:l,z:h,r:Math.max(n,r)*.95}];let d=[];for(let x=0;x<p;x++){let M=p===1?0:x/(p-1)*2-1,v=M*(u-f*.75)+(a()-.5)*f*.35,m=(a()-.5)*f*.35,g=f*(.85+a()*.3)*(1-Math.abs(M)*.18);d.push(c?{x:l+v,z:h+m,r:g}:{x:l+m,z:h+v,r:g})}return d}var Mc=0;function wr(o){let{scene:e,camera:t}=o,s=o.tier??"high",i=o.waterY??-3.2,a=o.level,n=a?.map,r=n?.w??200,l=(o.sunDir??qs).clone().normalize(),h=[],c=[],u=[],f=F=>(e.add(F),u.push(F),F);ur({waterY:i,sun:xt,top:.42}),c.push(ai);let p=e.fog,d=e.background;e.fog=new yo(ke.fogCool,24,290),e.background=new I(ke.fogCool);let x=o.hemi,M=o.sun,v=!M;x||(x=f(new To(ke.hemiSky,ke.hemiGround,1.05)),x.name="env-hemi"),x.color.set(ke.hemiSky),x.groundColor.set(ke.hemiGround),x.intensity=1.05;let m=s==="high"?2048:s==="med"?1536:1024;if(v){M=new So(ke.sunLight,2.75),M.name="env-sun",M.castShadow=!0,M.shadow.mapSize.set(m,m),Object.assign(M.shadow.camera,{left:-16,right:16,top:12,bottom:-10,near:1,far:70}),M.shadow.bias=-6e-4,M.shadow.normalBias=.03,f(M),f(M.target);let F=new j,ee=()=>{o.shadowFocus?F.copy(o.shadowFocus()):Vn(t,F);let J=32/m,ue=Math.round(F.x/J)*J,ne=Math.round(F.y/J)*J;M.target.position.set(ue,ne,0),M.position.set(ue+l.x*30,ne+l.y*30,l.z*30)};ee(),h.push(ee)}if(M.color.set(ke.sunLight),M.intensity=2.75,M.shadow.radius=2,o.visualSunDir?.isVector3&&o.visualSunDir.copy(xt),o.layers&&o.gradeLayerMist!==!1){let F=new Set,ee=new I(ke.mistNear),J=new I(ke.mistMid),ue=new I(ke.mistFar),ne=new j;o.layers.traverse(de=>{let ye=de.material?.userData?.grade;if(!ye?.uMistColor||F.has(ye))return;F.add(ye),de.getWorldPosition(ne);let R=null;de.isInstancedMesh?(de.boundingSphere||de.computeBoundingSphere(),R=de.boundingSphere):(de.geometry&&!de.geometry.boundingSphere&&de.geometry.computeBoundingSphere(),R=de.geometry?.boundingSphere);let P=R?ne.z+R.center.z:ne.z,Y=be.smoothstep(-P,14,40),$=be.smoothstep(-P,45,110);ye.uMistColor.value.copy(ee).lerp(J,Y).lerp(ue,$)})}let g=fr({sun:xt,clouds:s==="low"?0:1});f(g.mesh),c.push(g.dispose);let y=pr({waterY:i,tier:s});f(y.mesh),c.push(y.dispose);let w=[],z=[];if(n){for(let F of Nt(n,Ge.SOLID))F.yBottom===0&&w.push({x0:F.x0-.12,z0:wc-.12,x1:F.x1+.12,z1:yc+.12});for(let F of Nt(n,Ge.STONE))F.yBottom===0&&w.push({x0:F.x0,z0:-.55,x1:F.x1,z1:.55})}for(let F of o.waterfalls??a?.def?.waterfalls??[]){let ee=F.w??3,J=F.z??-30;z.push({x:F.x,z:J+(o.layers?1.8:.9),r:ee*.55,kind:1}),!o.waterfalls&&!o.layers&&z.push(...yr(F.x-ee/2-5,J-7,F.x+ee/2+5,J-.15,99+z.length))}let E=(a?.def?.props??[]).filter(F=>F.y<=i+1.05),H=()=>{for(let F=E.length-1;F>=0;F--){let ee=E[F];if(Ec(e,ee)){E.splice(F,1);for(let J of bc(ee))z.push(J),y.addShoreCircle(J.x,J.z,J.r,0)}}};for(let F of w)y.addShoreBox(F.x0,F.z0,F.x1,F.z1,.35);for(let F of z)y.addShoreCircle(F.x,F.z,F.r,F.kind??0);H();let D=0;h.push(()=>{E.length&&D++<600&&D%20===1&&H()});let L=dr({boxes:w,circles:z,xMin:-30,xMax:r+30,waterY:i,tier:s,reeds:o.waterDressing?.reeds??!o.layers});f(L.group),c.push(L.dispose);let k=mr({waterY:i,tier:s,camZ:t.position.z,aspect:t.aspect});f(k.group),c.push(k.dispose);let W=o.landmarks??[{x:r*.88,z:-126,w:12,y:i+16},{x:r*.34,z:-126,w:9,y:i+12}],N=gr({xMin:-20,xMax:r+20,waterY:i,topY:o.rayTopY??(n?n.h+6:24),tier:s,gaps:o.gaps,landmarks:W,avoid:(o.waterfalls??a?.def?.waterfalls??[]).map(F=>({x0:F.x-15,x1:F.x+15})),pixelRatio:o.renderer?.getPixelRatio?.()??1});f(N.group),c.push(N.dispose),y.setPools(s==="low"?[]:N.pools);let ae=[],ie=[];if(e.children.filter(F=>F.name==="waterfall"&&F.visible).forEach((F,ee)=>{let J=F.getObjectByName("waterfallRibbon")?.material?.uniforms?.uSize?.value;if(!J)return;F.visible=!1,ie.push(F);let ue=ni({width:J.x,height:J.y,position:F.position,seed:ee+1,tier:s});f(ue.group),ae.push(ue)}),!ae.length&&o.buildWaterfalls)for(let[F,ee]of(o.waterfalls??[]).entries()){if(ee.h==null||ee.y==null)continue;let J=ni({width:ee.w,height:ee.h,position:new j(ee.x,ee.y,ee.z),seed:F+1,tier:s});f(J.group),ae.push(J)}c.push(()=>{for(let F of ae)F.dispose();for(let F of ie)F.visible=!0});let C=null,U=()=>{let F=t.position.x;y.update(F),k.update(F),y.visiblePools!==C&&(C=y.visiblePools,k.setPools(C))};return h.push(U),U(),{updaters:h,sun:M,hemi:x,sunDir:l,visualSunDir:xt.clone(),water:y,mist:k,rays:N,sky:g,dressing:L,waterfalls:ae,addShoreBox:(F,ee,J,ue)=>{for(let ne of yr(F,ee,J,ue,++Mc))y.addShoreCircle(ne.x,ne.z,ne.r*.85,0)},addShoreCircle:(F,ee,J)=>y.addShoreCircle(F,ee,J*.8,0),provides:["sky","water","fog","mist","rays","motes","light-grade","waterfalls"],stats:()=>({mistSheets:k.sheets.length,shafts:N.shafts.length,heroShafts:N.shafts.filter(F=>F.hero).length,pools:N.pools.length,waterfalls:ae.length,motes:N.motes?N.motes.geometry.attributes.position.count:0,...L.counts,shoreBoxes:w.length,shoreCircles:z.length}),dispose(){for(let F of u)e.remove(F);for(let F of c)F();v&&M.shadow.map?.dispose(),e.fog=p,e.background=d}}}function Tc(o,e){return e.set(o.position.x,o.position.y-2.2,0)}async function br({scene:o,level:e,camera:t,tier:s="high",waterY:i=-3.2,renderer:a,focus:n}={}){let r=[],l=[],h=[],c=ie=>(o.add(ie),h.push(ie),ie);nr(e?.def?.id);let u=new j(-.5,.75,.45).normalize(),f=new j(-.55,.42,-.72).normalize(),p=c(new To(G.hemiSky,G.hemiGround,1.1)),d=new So(G.sunLight,2.6);d.name="env-sun",d.castShadow=!0;let x=s==="high"?2048:s==="med"?1536:1024;d.shadow.mapSize.set(x,x),Object.assign(d.shadow.camera,{left:-16,right:16,top:12,bottom:-10,near:1,far:70}),d.shadow.bias=-6e-4,d.shadow.normalBias=.03,c(d),c(d.target);let M=new j;r.push(()=>{let ie=n?n():Tc(t,M),C=32/x,U=Math.round(ie.x/C)*C,F=Math.round(ie.y/C)*C;d.target.position.set(U,F,0),d.position.set(U+u.x*30,F+u.y*30,u.z*30)}),r.push(()=>{t.updateMatrixWorld(),Do.uBackSunView.value.copy(f).transformDirection(t.matrixWorldInverse)});let v=!1,m=!1,g=await Un({scene:o,level:e,camera:t,tier:s,waterY:i,vault:null});l.push(()=>g.dispose());let y={createWaterfall:cr};y&&g.waterfalls.forEach((ie,C)=>{let U=y.createWaterfall({width:ie.w,height:ie.h,position:new j(ie.x,ie.y,ie.z),seed:C+1});c(U.group),r.push(F=>U.update(F))});let w={scene:o,camera:t,tier:s,waterY:i,renderer:a,level:e,sunDir:u,visualSunDir:f,sun:d,hemi:p,layers:g.group,waterfalls:g.waterfalls.map(ie=>({x:ie.x,z:ie.z,w:ie.w})),gaps:g.gaps,landmarks:g.landmarks,shadowFocus:n,mistY:g.mistY},z=wr,E=z?await z(w):null;if(E){r.push(...E.updaters??[]),E.dispose&&l.push(E.dispose);for(let ie of g.shore.circles)E.addShoreCircle?.(ie.x,ie.z,ie.r,0);for(let ie of g.shore.boxes)E.addShoreBox?.(ie.x0,ie.z0,ie.x1,ie.z1)}let H=new Set(E?E.provides??["sky","water","fog"]:[]);H.has("fog")||(o.fog=new yo(new I(G.fog).lerp(new I(G.skyHorizon),.3),40,230),o.background=new I(G.skyHorizon)),H.has("sky"),H.has("water");let D=new Set(h);D.add(g.group);let L=as(o,e,Fo,{owned:D});L&&console.info(`[env] graded ${L} background kit props`),is(o,{owned:D});let k=tr({scene:o,level:e});k.group&&D.add(k.group),l.push(()=>k.dispose()),k.pass();let W=o.onBeforeRender,N=0;o.onBeforeRender=function(...ie){W?.apply(this,ie),N<3&&(N++,k.pass())},l.push(()=>{o.onBeforeRender=W});let ae=0;return r.push(()=>{ae>150||ae++%30===0&&(as(o,e,Fo,{owned:D}),is(o,{owned:D}),k.pass())}),l.push(Yn),{updaters:r,sunDir:u,visualSunDir:f,sun:d,hemi:p,stats:g.stats,layers:g,atmosphere:E,dispose(){for(let ie of l)try{ie()}catch(C){console.warn("[env] dispose",C)}for(let ie of h)Bo(ie),o.remove(ie)}}}var lt=o=>new I(o),Er=`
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
}`;function Sr(o){o.vertexShader=o.vertexShader.replace("#include <common>","#include <common>"+Er).replace("#include <begin_vertex>",`#include <begin_vertex>
  vGWPos = (modelMatrix * vec4(transformed, 1.0)).xyz; vGWNrm = normalize(mat3(modelMatrix) * objectNormal);`),o.fragmentShader=o.fragmentShader.replace("#include <common>","#include <common>"+Er+rt+Sc)}var kr=`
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
}`,Rr={low:2,med:3,high:4},$o=null;function ri(o={}){let e=JSON.stringify(o);if($o&&$o.key===e)return $o.mats;let t=o.waterY??-3.2,s=o.zBack??-2.3,i=o.zFront??1.4,a=Be({vertexColors:!0,rim:.55,sheen:.14,spec:0}),n={uTime:ze.uTime,uGDeep:{value:lt(2518832)},uGMid:{value:lt(5021502)},uGLit:{value:lt(10143318)},uGMoss:{value:lt(2787938)},uGBack:{value:lt(1331263)},uGSkirt:{value:lt(2783804)},uGFlower:{value:lt(G.flowerWhite)},uGFlower2:{value:lt(G.flowerYellow)},uPMossDk:{value:lt(2637606)},uPMossLit:{value:lt(5597498)},uGOlive:{value:lt(5003822)},uGLitter:{value:lt(5785136)},uGLitter2:{value:lt(8745032)},uGSoil:{value:lt(4339242)},uZBack:{value:s},uZFront:{value:i},uSparkle:{value:o.sparkle??1},uDapple:{value:o.dapple??1},uGSat:{value:o.grassSat??.75},uEndLight:{value:(o.endLight??.72)*.9},uEndTint:{value:new j(1.12,.99,.72)},uKeyW:{value:(o.sunDir??qs).clone().normalize()},uFlagStone:{value:lt(7239538)},uFlagAlgae:{value:lt(3029541)},uFlagWarm:{value:lt(16756838)},...Tr()};a.userData.groundUniforms=n;let r=a.onBeforeCompile;a.onBeforeCompile=f=>{r(f),Object.assign(f.uniforms,n),Sr(f),f.vertexShader=f.vertexShader.replace("#include <common>",`#include <common>
attribute float topDist; varying float vGPad;`).replace("#include <begin_vertex>",`#include <begin_vertex>
  vGPad = topDist;`),f.fragmentShader=f.fragmentShader.replace("#include <common>",`#include <common>
varying float vGPad;`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
if (vGPad < -0.5 && vGWNrm.y > 0.5) normal = normalize(mix(normal, normalize((viewMatrix * vec4(0.0, 1.0, 0.0, 0.0)).xyz), 0.8));`),Oa(f,Rr[o.tier??"high"]??4),f.fragmentShader=f.fragmentShader.replace("#include <common>",`#include <common>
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
#include <opaque_fragment>`)},o.tier==="low"&&(a.defines={GROUND_LITE:1}),a.customProgramCacheKey=()=>`env-grass-v8-${o.tier??"high"}`;let l=Be({vertexColors:!0,rim:.28,sheen:.1}),h={uTime:ze.uTime,uWaterY:{value:t},uCaustic:{value:lt(14221296)},uDapple:{value:o.dapple??1},uEndLight:{value:o.endLight??.72},uEndTint:{value:new j(1.15,.985,.68)},uKeyW:{value:(o.sunDir??qs).clone().normalize()},...rr(),...Tr(),uVaultTint:{value:new j(1,1,.98)},uTorchWarm:{value:lt(16756838)}};l.userData.masonryUniforms=h,l.userData.groundUniforms=h;let c=l.onBeforeCompile;l.onBeforeCompile=f=>{c(f),Object.assign(f.uniforms,h),Sr(f),Oa(f,Rr[o.tier??"high"]??4),f.vertexShader=f.vertexShader.replace("#include <common>","#include <common>"+oi+`
attribute float topDist; attribute float mossK;`).replace("#include <begin_vertex>",`#include <begin_vertex>
  vMWPos = (modelMatrix * vec4(transformed, 1.0)).xyz; vMWNrm = normalize(mat3(modelMatrix) * objectNormal);
  vMTop = topDist; vMMoss = mossK;`),f.fragmentShader=f.fragmentShader.replace("#include <common>",`#include <common>
uniform float uTime, uDapple, uEndLight; uniform vec3 uCaustic, uEndTint, uKeyW;`+oi).replace("void main() {",Mr+`
uniform vec3 uVaultTint, uTorchWarm;
`+sr+`
void main() {`).replace("#include <color_fragment>",`#include <color_fragment>
`+or+`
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
totalEmissiveRadiance += diffuseColor.rgb * vec3(0.2, 0.21, 0.2) * gVaultK(vMWPos) * smoothstep(0.35, 0.75, gMH);`).replace("#include <opaque_fragment>",Rc+kr+kc+`
#include <opaque_fragment>`)},o.tier==="low"&&(l.defines={GROUND_LITE:1}),l.customProgramCacheKey=()=>`env-rock-v11-${o.tier??"high"}`;let u={rock:l,grass:a};return $o={key:e,mats:u},u}function _r(o,e=ri()){let t=zo();return o.traverse(s=>{s.isMesh&&(s.material===t.grass?s.material=e.grass:s.material===t.rock&&(s.material=e.rock))}),e}var qo=1.4,rs=-2.3,ls=-3.2;function _c(o){let e=o>>>0||1;return()=>(e=e*1664525+1013904223>>>0)/4294967296}var li=24,Cc=24;function eo(o,e,t=li,s=.6){let i=new Map;for(let r of o){let l=Math.floor(r.x/t),h=i.get(l);h||i.set(l,h=[]),h.push(r)}let a=new Fe,n=null;for(let r of i.values()){let l=e(r);n?l.material=n:n=l.material,l.isInstancedMesh&&(l.computeBoundingSphere(),l.boundingSphere.radius+=s),l.matrixAutoUpdate=!1,a.add(l)}return a}function Ac(o,e,t,s,{zNear:i=-6.5,zFar:a=3.8,margin:n=.9}={}){let r=e.clone().normalize(),l=new j(0,1,0).cross(r).normalize(),h=r.clone().cross(l),c=o.shadow.camera,u=new j,f=new j,p=new j,d="",x=0,M=0,v=.02,m=.02;function g(){let y=t.camera.cam,w=t.camera.focus;y.updateMatrixWorld();let z=1e9,E=-1e9,H=1e9,D=-1e9;for(let W=0;W<4;W++){f.set(W&1?1:-1,W&2?1:-1,.5).unproject(y).sub(y.position).normalize();for(let N of[i,a]){let ae=(N-y.position.z)/f.z;u.copy(y.position).addScaledVector(f,ae).sub(w);let ie=u.dot(l),C=u.dot(h);z=Math.min(z,ie),E=Math.max(E,ie),H=Math.min(H,C),D=Math.max(D,C)}}let L=(E-z)/2+n,k=(D-H)/2+n;x=(z+E)/2,M=(H+D)/2,Object.assign(c,{left:-L,right:L,top:k,bottom:-k,near:1,far:75}),c.updateProjectionMatrix(),v=2*L/s,m=2*k/s}return()=>{let y=t.camera,w=y.focus,z=`${y.dist.toFixed(2)}|${y.cam.aspect.toFixed(3)}`;z!==d&&(d=z,g());let E=Math.round((w.dot(l)+x)/v)*v,H=Math.round((w.dot(h)+M)/m)*m;p.copy(l).multiplyScalar(E).addScaledVector(h,H).addScaledVector(r,w.dot(r)),o.target.position.copy(p),o.position.copy(p).addScaledVector(r,32),o.target.updateMatrixWorld()}}var Hc=new Set(["rock_mossy_a","rock_mossy_b","ruin_pillar_a","ruin_pillar_b","ruin_arch","jungle_tree_giant","ruin_head"]);function zc(o,e,t){let s=[];for(let i of o.props||[]){if(!Hc.has(i.name)||i.y>ls+.2||i.z<-24)continue;let a=i.s??1,n=e?.has(i.name)?t?.assetBounds?.(i.name):null,r=n?n.max.x-n.min.x:1.4,l=n?n.max.z-n.min.z:1.4;if(i.name==="ruin_arch"){let c=r/2,u=l/2,f=Math.cos(i.ry??0);for(let p of[-1,1])s.push({x:i.x+p*(c-u)*a*f,z:i.z,rx:u*a*1.1,rz:u*a*1.1});continue}let h=i.name==="jungle_tree_giant"?1.1*a:Math.min(r,l)*.4*a;s.push({x:i.x,z:i.z,rx:h,rz:h})}return s}async function Cr(o,e,{tier:t}){let s=o.scene,i=e.map,a=_c(e.def.seed??1234),n=[],r=t==="low",l=(e.def.lianas||[]).map(C=>({x:C.x+.5,y0:C.y-C.len-.5,y1:C.y+1})),h=l.length?(C,U,F)=>l.some(ee=>Math.abs(C-ee.x)<1.5&&U<ee.y1&&F>ee.y0):void 0,c=Nt(i,Ge.SOLID),u=new Fe;u.name="terrain";let f=new Map,p=(C,U)=>{let F=Math.floor((C+U)/2/Cc),ee=f.get(F);return ee||f.set(F,ee={rock:[],grass:[],bark:[]}),ee};c.forEach((C,U)=>{let F=C.yBottom===0?ls-1.5:C.yBottom,ee=Aa({x0:C.x0,x1:C.x1,yTop:C.yTop,yBottom:F,z0:rs,z1:qo,seed:U*3+1,ends:!0,cap:C.topExposed,noVine:h}),J=p(C.x0,C.x1);J.rock.push(ee.rock),ee.grass&&J.grass.push(ee.grass)}),Nt(i,Ge.STONE).forEach((C,U)=>{let F=Aa({x0:C.x0+.02,x1:C.x1-.02,yTop:C.yTop,yBottom:C.yBottom,z0:-.55,z1:.55,seed:90+U,cap:!1});p(C.x0,C.x1).rock.push(F.rock)});let d=zo();for(let C of f.values())for(let[U,F]of[[C.rock,d.rock],[C.grass,d.grass]]){if(!U.length)continue;let ee=U.length===1?U[0]:Le(U,!1);if(U.length>1)for(let ue of U)ue.dispose();ee.computeBoundingSphere();let J=new Me(ee,F);J.castShadow=!0,J.receiveShadow=!0,J.matrixAutoUpdate=!1,u.add(J)}s.add(u),_r(u,ri({waterY:ls,tier:t}));let x=[],M=[],v=[],m=[],g=[],y=[];for(let C=0;C<i.w;C++)for(let U=0;U<i.h;U++)i.get(C,U)===Ge.SOLID&&!i.isSolid(C,U+1)&&i.get(C,U+1)!==Ge.ONEWAY&&y.push({tx:C,ty:U+1});let w={push(){}},z=new Set;for(let C of y){let U=C.tx+.5,F=C.ty,ee=i.get(C.tx,C.ty)===Ge.SPIKE,J=z.has(`${C.tx},${C.ty}`),ue=ee||J||i.get(C.tx-1,C.ty)===Ge.SPIKE||i.get(C.tx+1,C.ty)===Ge.SPIKE,ne=ee||J?w:x,de=ee?w:g,ye=ue?w:M,R=ue?w:v,P=ue?w:m;if(a()<.9&&ne.push({x:U+(a()-.5)*.8,y:F,z:qo-.15-a()*.3,s:.8+a()*.6}),a()<.5&&ne.push({x:U+(a()-.5)*.8,y:F,z:rs+.4+a()*1.2,s:.9+a()*.6}),a()<.22&&ye.push({x:U+(a()-.5)*.8,y:F,z:rs+.4+a()*1.4,s:.9+a()*.5}),a()<.35&&R.push({x:U+(a()-.5)*.6,y:F,z:rs+.35+a()*.5,s:1+a()*.8}),a()<.12&&P.push({x:U+(a()-.5)*.6,y:F,z:rs+.25+a()*.3,s:1.1+a()*.9}),a()<.14&&!i.isSolid(C.tx,C.ty-2)){let Y={x:U+(a()-.5)*.5,y:C.ty-.15,z:qo+.12,len:1.2+a()*2.2};(h?.(Y.x,Y.y-Y.len,Y.y)?w:de).push(Y)}}let E=C=>(r&&C.traverse(U=>{U.castShadow=!1}),C),H=[G.flowerMagenta,G.flowerRed,G.flowerOrange,G.flowerWhite,G.flowerViolet];x.length&&s.add(eo(x,yn)),M.length&&s.add(E(eo(M,C=>wn(C,H)))),v.length&&s.add(E(eo(v,kn))),m.length&&s.add(E(eo(m,Rn))),g.length&&s.add(E(eo(g,_n,li,.2)));let D=i.w,L=await br({scene:s,level:e,camera:o.camera.cam,tier:t,waterY:ls,renderer:o.renderer,focus:()=>o.camera.focus});n.push(...L.updaters),o.sunDir=L.sunDir,o.env=L;let k=L.sun,W=k.shadow.mapSize.x,N=Ac(k,L.sunDir,o,W);if(N(),n.push(N),!r){let C=bn({count:70,area:{x0:-16,x1:16,y0:0,y1:10,z0:-4,z1:4}});C.setPixelRatio(o.renderer.getPixelRatio()),n.push(()=>{C.points.position.x=o.camera.focus.x,C.points.position.y=o.camera.focus.y-4}),s.add(C.points);let U=Cn(4,{x0:4,x1:D-4,y0:2,y1:7,z0:-1.5,z1:1.5});s.add(U.group),n.push(F=>U.update(F))}let ae=L.atmosphere;if(ae){for(let C of c)C.yBottom===0&&ae.addShoreBox?.(C.x0-.3,rs-.3,C.x1+.3,qo+.3);for(let C of zc(e.def,o.assets,Oo))ae.addShoreCircle?.(C.x,C.z,Math.max(C.rx,C.rz),0)}function ie(C,U){let F=C.clone(),ee=F.attributes.position,J=U.clone().invert(),ue=new j;F.userData={};for(let ne=0;ne<ee.count;ne++)ue.fromBufferAttribute(ee,ne).applyMatrix4(U),ue.z>.25&&ue.y>.12&&(ue.y=.12+(ue.y-.12)*.42,ue.applyMatrix4(J),ee.setXYZ(ne,ue.x,ue.y,ue.z));return ee.needsUpdate=!0,F.computeBoundingSphere(),F}if(o.assets?.has("rope_bridge_segment")){let C=[];for(let J=0;J<i.h;J++)for(let ue=0;ue<i.w;ue++)i.get(ue,J)===Ge.ONEWAY&&C.push(ue,J);let U=o.assets.clone("rope_bridge_segment");U.updateMatrixWorld(!0);let F=new Xe,ee=new Map;for(let J=0;J<C.length;J+=2){let ue=Math.floor(C[J]/li),ne=ee.get(ue);ne||ee.set(ue,ne=[]),ne.push(C[J],C[J+1])}U.traverse(J=>{if(!J.isMesh||!C.length)return;let ue=ie(J.geometry,J.matrixWorld);for(let ne of ee.values()){let de=new it(ue,J.material,ne.length/2);for(let ye=0;ye<ne.length;ye+=2)de.setMatrixAt(ye/2,F.makeTranslation(ne[ye]+.5,ne[ye+1]+.93,0).multiply(J.matrixWorld));J.customDepthMaterial&&(de.customDepthMaterial=J.customDepthMaterial),de.castShadow=!0,de.receiveShadow=!0,de.computeBoundingSphere(),de.matrixAutoUpdate=!1,s.add(de)}})}if(o.assets&&e.def.props)for(let C of e.def.props){if(!o.assets.has(C.name)||r&&C.hi)continue;let U=o.assets.clone(C.name);U.position.set(C.x,C.y,C.z),U.scale.setScalar(C.s??1),U.rotation.y=C.ry??0,C.z<=(r?rs-1:-8)&&U.traverse(F=>{F.isMesh&&(F.castShadow=!1)}),s.add(U)}return{updaters:n,sun:k}}var Pt=Math.PI/180,Z=Object.freeze({handY:1.95,comOff:1,bodyMid:1.14,rMin:1.1,tipGrip:.1,grabR:.5,gripLo:1,gripHi:2.05,grabSettle:.1,regrabSame:.3,regrabHurt:.6,g:40,thetaMax:60,thetaEntryMax:75,pumpA:13,pumpStartW:.5,pumpDeadX:.2,dampPump:.1,dampIdle:.45,dampSettle:1.6,settleAfter:1.2,settleRamp:.6,climbUp:3.2,slideDown:5.5,climbRunMul:1.5,vertMaxX:.55,tipDropHold:.18,boostVx:1.2,boostVy:5.5,releaseVyMin:10.5,floorK:.55,floorFrom:.2,floorTo:.5,stickPick:.35,releaseGrace:.1,graceMinAmp:15,snapCoyote:.12,dropVxMul:.5,gpLockAfterDrop:.15,bumpRestitution:.35,dismountSpeed:3,dismountGap:.5,freeLenK:.6,freeDamp:2.2,swayDefault:3,swayPeriod:3.2,frayMin:.9,restoreAfter:1,restoreUncoil:.35,camAnchorLift:1,camRevealZoom:1.65,facingTau:1.5,facingFlip:.5,swingMax:60,periodMin:1.4,periodMax:3.2}),wt=(o,e,t)=>o<e?e:o>t?t:o,cs=(o,e,t)=>{let s=wt((t-o)/(e-o),0,1);return s*s*(3-2*s)};function hs(o,e,t){let i=1-(.5*(e*t)**2+Z.g*t*(1-Math.cos(o)))/(Z.g*t);return i<=-1?Math.PI:Math.acos(wt(i,-1,1))}function Jo(o,e){return Math.sqrt(2*Z.g*e*(1-Math.cos(o)))}function ci(o,e,t){return Math.sqrt(Math.max(0,2*Z.g*(Math.cos(o)-Math.cos(e))/t))}function Ar(o,e,t,s){return hs(e,o,t)>s?Math.sign(o)*ci(e,s,t):o}function Hr(o){return 2*Math.PI*Math.sqrt((o-Z.tipGrip+Z.comOff)/Z.g)}function zr(o,e,t=1){let s=o.r+Z.comOff,i=o.w*s,a=o.amp,n=o.vb,r=Math.abs(e)>Z.pumpDeadX?Math.sign(e):0,l=r||o.facing,h,c=!1;o.sinceApex<=Z.releaseGrace*t&&a>=Z.graceMinAmp*Pt&&o.apexDir===l?(h=o.apexDir,c=!0):r&&Math.abs(i)<Z.stickPick*n?h=r:Math.abs(i)>.6?h=Math.sign(i):h=l;let u=!c&&Math.sign(i)===h?Math.abs(i):0,f=o.th*h/Math.max(a,.001);f>0&&(u=Math.max(u,Z.floorK*n*cs(Z.floorFrom,Z.floorTo,f)));let p=u*h*Math.cos(o.th)+Z.boostVx*h,d=Math.max(u*h*Math.sin(o.th)+Z.boostVy,Z.releaseVyMin),x=c||f>.75;return{vx:p,vy:d,d:h,top:x,perfect:x&&a>=.9*Z.thetaMax*Pt}}function hi(o,e,t,s,i,a,n,r){let l=(p,d,x,M,v,m)=>(x-p)*(m-d)-(M-d)*(v-p),h=l(o,e,t,s,i,a),c=l(o,e,t,s,n,r),u=l(i,a,n,r,o,e),f=l(i,a,n,r,t,s);return(h>0&&c<0||h<0&&c>0)&&(u>0&&f<0||u<0&&f>0)?0:Math.min(Xo(o,e,i,a,n,r),Xo(t,s,i,a,n,r),Xo(i,a,o,e,t,s),Xo(n,r,o,e,t,s))}function Xo(o,e,t,s,i,a){let n=i-t,r=a-s,l=n*n+r*r||1e-12,h=wt(((o-t)*n+(e-s)*r)/l,0,1);return Math.hypot(o-t-h*n,e-s-h*r)}var Cs=Object.freeze({fb:.35,hull:.7,K:49,C:4.2,drag:3,landK:.05,landHeavy:3,gpDunk:9,washZ:-.55,swept:1,enemySwept:.3,tipTime:.5,gAir:80,maxFall:23,plungePush:3,Kplunge:100,Cplunge:2.8,surfaceZ:-.4,popWindow:.4,popVel:22,restockDelay:1,restockDist:2.5,slideIn:.6,strandAfter:2,strandClear:12,maxRafts:10,wMin:3,wMax:6,riderIn:.04,riderTol:.08,enemyUp:.5,enemyDown:.05});function Lr(o,e){if(!o||e.liana)return null;let t=o.reachAt(e.x);return!t||t.kind==="shallow"?null:e.y<t.deck-Cs.fb-Cs.swept?t:null}var q={width:.62,height:1.62,crouchHeight:1,walkMax:6.2,runMax:10.2,crouchMax:2.4,accelGround:44,accelRun:18,decelGround:38,skidDecel:64,skidMin:3,turnBoost:1.6,crouchDecel:13,accelAir:28,accelAirTurn:40,decelAir:7,gravityUp:36,gravityHoldApex:19,gravityCut:70,gravityDown:80,maxFall:23,jumpVel:17.4,runJumpBonus:1.3,apexThreshold:2.6,coyote:.1,buffer:.13,wallSlideMax:3.6,wallSlideAccel:22,wallGrabVy:-.6,wallProbe:.08,wallJumpProbe:.22,wallJumpVx:8.6,wallJumpVy:16.4,wallJumpMaxRise:8,wallLock:.15,wallStick:.1,wallReturn:.3,wallReturnMul:.3,wallCoyote:.12,gpHang:.2,gpSpeed:28,gpRecover:.14,gpRiseMax:3,gpBounce:17.5,stompBounce:12.5,stompBounceHeld:17,stompLateJump:.1,cornerNudge:.34,blockNudge:.12,ledgeAssist:.3,hurtInvuln:1.6,hurtKnock:7,hurtLock:.3},Qo=Object.freeze({vy:8,below:3,cols:4,rope:2,fade:.3}),ht=0,to=1,us=2,Zo=3,Lc=.3,so=class{constructor(e,t,s){this.game=e,this.x=t,this.y=s,this.px=t,this.py=s,this.vx=0,this.vy=0,this.h=q.height,this.facing=1,this.grounded=!1,this.onOneWay=!1,this.sinceGround=1,this.sincePress=1,this.coyoteT=0,this.bufferT=0,this.jumping=!1,this.launched=!1,this.jumpHeld=!1,this.wall=0,this.prevWall=0,this.wallContact=0,this.wallStickT=0,this.wallLockT=0,this.lastWallJumpDir=0,this.wallSlideT=0,this.wallClimbT=9,this.wallEmitted=!1,this.wallPushSide=0,this.wallPushT=9,this.skid=!1,this.skidEmitted=!1,this.crouch=!1,this.gp=ht,this.gpT=0,this.gpQueued=!1,this.dropT=0,this.bounceT=9,this.invulnT=0,this.hurtT=9,this.dead=!1,this.power=0,this.airT=0,this.lastGroundY=s,this.peakY=s,this.lastImpact=.5,this.stepAcc=0,this.onSpring=!1,this.liana=null,this.lianaCarry=!1,this.lastLiana=null,this.lastLianaT=9,this.lastLianaLock=0,this.lastLianaNeedExit=!1,this.lastLianaExited=!0,this.gpLockT=0,this.snapState=null,this.snapT=9,this.visTh=0,this.pvisTh=0,this.visW=0,this.lianaSnapX=0,this.lianaSnapY=0,this.lianaCatchT=-9,this.lianaLaunchT=9,this.lianaLaunchTop=!1,this.lianaDropT=9,this.doomT=-1,this.raft=null,this.carryVx=0,this.popT=9,this._anim={vx:0,vy:0,grounded:!0,runSpeed:q.runMax,wall:0,skid:!1,crouch:!1,groundPound:0,glide:!1,hurt:!1,pose:void 0,landImpact:.5,swingTh:0,liana:null,lianaLaunch:null,lianaDrop:-1},this._animLiana={th:0,w:0,vt:0,r:0,amp:0,pump:0,climb:!1,slide:!1,fray01:0,facing:1,catchT:0},this._animLaunch={t:0,top:!1}}get aabb(){let e=q.width/2;return{x0:this.x-e,x1:this.x+e,y0:this.y,y1:this.y+this.h}}get coyote(){return q.coyote*(this.game.diff?.coyoteMul??1)}get buffer(){return q.buffer*(this.game.diff?.bufferMul??1)}get groundPounding(){return this.gp!==ht}step(e,t){let s=this.game,i=s.map,a=s.events;if(this.px=this.x,this.py=this.y,this.pvisTh=this.visTh,this.frame=(this.frame||0)+1,this.dead)return;this.invulnT>0&&(this.invulnT-=e),this.hurtT+=e,this.bounceT+=e,this.wallClimbT+=e,this.wallPushT+=e,this.dropT>0&&(this.dropT-=e),this.gpLockT>0&&(this.gpLockT-=e),this.lastLianaT+=e,this.lianaLaunchT+=e,this.lianaDropT+=e,this.popT+=e;let n=t.axisX(),r=t.held("run"),l=t.held("down"),h=t.pressed("jump"),c=t.pressed("down");if(this.jumpHeld=t.held("jump"),this.liana){this.stepLiana(e,t,n,r,l,h);return}(this.visTh!==0||this.visW!==0)&&this.settleSwingTilt(e),this.snapState&&(this.snapT+=e,h&&this.snapT<=Z.snapCoyote*(s.diff?.coyoteMul??1)?(this.launchFromLiana(this.snapState,n,!0),h=!1):this.snapT>.5&&(this.snapState=null)),h?this.sincePress=0:this.sincePress+=e;let u=this.hurtT<q.hurtLock,f=!u&&Math.abs(n)>.2?Math.sign(n):0,p=l&&!u&&(t.lastDevice!=="touch"||Math.abs(n)<.55);this.grounded&&p&&this.gp===ht?this.setCrouch(!0):this.crouch&&(!p||!this.grounded)&&this.hasHeadroom(q.height)&&this.setCrouch(!1);let d=Math.abs(n)>.2?Math.min(1,Math.abs(n)*1.25):1,x=(this.crouch&&this.grounded?q.crouchMax:r||this.lianaCarry?q.runMax:q.walkMax)*d;if(this.skid=!1,this.gp!==ht)this.vx=fs(this.vx,0,60*e);else if(this.wallLockT>0)this.wallLockT-=e,f!==0&&f!==this.lastWallJumpDir&&(this.facing=f);else if(this.grounded)if(f!==0){if(Math.sign(this.vx)===-f&&Math.abs(this.vx)>q.skidMin&&!this.crouch)this.vx+=f*q.skidDecel*e,this.skid=!0,Math.sign(this.vx)!==-f&&(this.vx=f*q.turnBoost),this.skidEmitted||(a.emit(ge.SKID,{x:this.x,y:this.y,dir:f}),this.skidEmitted=!0);else if(Math.abs(this.vx)>x&&Math.sign(this.vx)===f)this.vx=fs(this.vx,f*x,(this.crouch?q.crouchDecel:q.decelGround*.5)*e),this.skidEmitted=!1;else{let k=Math.abs(this.vx)>q.walkMax?q.accelRun:q.accelGround;this.vx=fs(this.vx,f*x,k*e),this.skidEmitted=!1}this.facing=f}else this.vx=fs(this.vx,0,(this.crouch?q.crouchDecel:q.decelGround)*e),this.skidEmitted=!1;else if(f!==0){let k=Math.sign(this.vx)===-f,W=f===this.lastWallJumpDir&&this.wallClimbT<q.wallLock+q.wallReturn?q.wallReturnMul:1;k?this.vx+=f*q.accelAirTurn*W*e:Math.abs(this.vx)<x&&(this.vx=Math.min(Math.abs(this.vx)+q.accelAir*W*e,x)*f),this.facing=f}else this.vx=fs(this.vx,0,q.decelAir*e);this.vx=Vt(this.vx,-q.runMax*1.15,q.runMax*1.15);let M=!this.grounded;this.wallContact=0,M&&this.gp===ht&&(f!==0&&this.touchingWall(f,q.wallJumpProbe)?(this.wallContact=f,this.wallPushSide=f,this.wallPushT=0):this.prevWall&&this.touchingWall(this.prevWall,q.wallJumpProbe)?this.wallContact=this.prevWall:this.wallPushT<q.wallCoyote&&this.touchingWall(this.wallPushSide,q.wallJumpProbe)?this.wallContact=this.wallPushSide:this.wallClimbT<.8&&this.touchingWall(-this.lastWallJumpDir,q.wallJumpProbe)&&(this.wallContact=-this.lastWallJumpDir));let v=this.wall;this.wall=0,M&&this.gp===ht&&this.vy<.5&&!u&&(f!==0&&this.touchingWall(f,q.wallProbe)?this.wall=f:this.prevWall&&this.wallStickT>0&&this.touchingWall(this.prevWall,q.wallProbe)&&(this.wall=this.prevWall)),this.wall?(f===this.wall?this.wallStickT=q.wallStick:(this.wallStickT-=e,f===-this.wall&&(this.vx=0)),this.prevWall=this.wall,this.lianaCarry=!1,this.facing=-this.wall,v||(this.wallSlideT=0,this.vy<q.wallGrabVy&&(this.vy=Math.max(this.vy,-1.2))),this.wallSlideT+=e,this.vx*this.wall>0&&(this.vx=0),this.moveX(this.wall*(q.wallProbe+.01),s.map)):(this.wallStickT=0,this.wallSlideT=0,this.wallContact||(this.prevWall=0)),this.wall&&p&&(this.wall=0,this.wallStickT=0),this.wall&&this.vy<0&&!this.wallEmitted?(a.emit(ge.WALL_SLIDE,{x:this.x,y:this.y,dir:this.wall,active:!0}),this.wallEmitted=!0):(!this.wall||this.vy>=0)&&this.wallEmitted&&(a.emit(ge.WALL_SLIDE,{x:this.x,y:this.y,dir:0,active:!1}),this.wallEmitted=!1),this.grounded?(this.sinceGround=0,this.airT=0):(this.sinceGround+=e,this.airT+=e),this.grounded||this.wall?this.peakY=this.y:this.y>this.peakY&&(this.peakY=this.y),h&&(this.gp===to||this.gp===us)?this.popArm=!0:this.gp===ht&&(this.popArm=!1);let m=this.popArm&&this.gp===Zo&&this.raft&&this.popT<=Cs.popWindow*(this.game.diff?.bufferMul??1);(this.sincePress<=this.buffer||m)&&!u&&this.gp!==us&&this.gp!==to&&(this.grounded&&p&&this.onOneWay&&this.standingOnlyOnOneWay()?this.dropThrough():this.sinceGround<=this.coyote&&!this.jumping&&this.dropT<=0?this.groundJump():M&&(this.wall||this.wallContact&&this.vy<q.wallJumpMaxRise)&&this.wallJump(this.wall||this.wallContact)),h&&this.bounceT<q.stompLateJump&&this.vy>0&&this.vy<q.stompBounceHeld&&(this.vy=q.stompBounceHeld-(q.stompLateJump>0?this.bounceT*q.gravityUp:0),this.jumping=!0,this.sincePress=1),M&&this.gp===ht&&!u&&this.dropT<=0&&this.gpLockT<=0?(c&&!this.wall&&(this.gpQueued=!0),this.gpQueued&&(!l||this.wall)&&(this.gpQueued=!1),this.gpQueued&&this.vy<=q.gpRiseMax&&this.airT>.05&&this.startGroundPound()):this.grounded&&(this.gpQueued=!1);let y=q.maxFall;if(this.gp===to)this.gpT+=e,this.vy=0,this.gpT>=q.gpHang&&(this.gp=us,this.vy=-q.gpSpeed);else if(this.gp===us)this.vy=-q.gpSpeed,y=q.gpSpeed;else if(this.gp===Zo)this.gpT+=e,this.gpT>=q.gpRecover&&(this.gp=ht),this.vy-=q.gravityDown*e;else{let k=this.launched&&this.jumpHeld&&Math.abs(this.vy)<q.apexThreshold,W;this.vy>0?W=this.jumping&&!this.jumpHeld?q.gravityCut:k?q.gravityHoldApex:q.gravityUp:W=k?q.gravityHoldApex:q.gravityDown,this.vy-=W*e,this.wall&&this.vy<0&&(y=q.wallSlideMax,this.vy<-y?this.vy=fs(this.vy,-y,90*e):this.vy=Math.max(this.vy,q.wallGrabVy-q.wallSlideAccel*this.wallSlideT))}this.vy<-y&&(this.vy=fs(this.vy,-y,120*e));let w=this.grounded,z=-this.vy,E=this.vx*e,H=this.vy*e,D=Math.max(1,Math.ceil(Math.max(Math.abs(E),Math.abs(H))/Lc));this.grounded=!1,this.onOneWay=!1;for(let k=0;k<D;k++)this.moveX(this.vx*e/D,i),this.moveY(this.vy*e/D,i);this.grounded&&!w&&this.onLand(z),this.grounded&&Math.abs(this.vx)>1&&(this.stepAcc+=Math.abs(this.vx)*e,this.stepAcc>1.35&&(this.stepAcc=0,a.emit(ge.STEP,{x:this.x,y:this.y,speed:Math.abs(this.vx)}))),this.carryVx&&this.applyCarry(e),!this.grounded&&s.lianas?.length&&this.tryGrabLiana(),this.resolveEnemies(),this.overlapsHazard(i)&&this.hurt(this.x-this.facing,"hazard");let L=s.diff;if(this.doomT>=0){this.doomT+=e,(this.doomT>=Qo.fade-1e-9||this.y<-6)&&this.die("pit");return}if(s.level?.def?.fallDoom&&!this.dead&&this.fallIsDoomed()){if(L?.pitRescue&&s.startRescue?.(this))return;this.doomT=0,a.emit(ge.DOOM,{x:this.x,y:this.y,vx:this.vx,vy:this.vy});return}if(!(L?.pitRescue&&this.y<L.pitRescueY&&!this.dead&&s.startRescue?.(this))&&(this.y<-6&&this.die("pit"),s.river&&!this.dead&&s.state==="play")){let k=Lr(s.river,this);k&&this.swept(k)}}applyCarry(e){if(this.grounded||this.wall||this.liana){this.carryVx=0;return}let t=this.x,s=this.vx,i=this.carryVx*e;this.moveX(i,this.game.map),Math.abs(this.x-(t+i))>1e-6&&(this.carryVx=0,this.vx=s)}swept(e){let t=this.game;if(e.ashore&&t.startRescue?.(this,{to:{x:e.ashore[0],y:e.ashore[1]},free:!0})){t.events.emit(ge.RAFT,{x:this.x,y:this.y,w:0,id:"",phase:"ashore",toX:e.ashore[0],toY:e.ashore[1]});return}t.diff?.pitRescue&&t.startRescue?.(this)||this.die("water")}fallIsDoomed(){let e=this.game,t=e.map,s=Qo;if(this.grounded||this.liana||this.vy>=-s.vy||this.y>(e.safeGround?.y??this.y)-s.below)return!1;let i=Math.floor(this.x),a=Math.floor(this.y+1e-6)-1;for(let h=i-s.cols;h<=i+s.cols;h++)if(!(h<0||h>=t.w)){for(let c=Math.min(a,t.h-1);c>=0;c--)if((t.isSolid(h,c)||t.isOneWay(h,c))&&!t.isSolid(h,c+1))return!1}let n=this.x,r=this.y+Z.gripLo,l=this.y+Z.gripHi;for(let h of e.lianas??[]){if(h.dead||h.snapped||Math.abs(h.x-n)>h.len+s.rope+1)continue;let c=h.angleNow();if(hi(h.x,h.y,h.x+h.len*Math.sin(c),h.y-h.len*Math.cos(c),n,r,n,l)<=s.rope)return!1}return!0}onLand(e){let t=this.game.events;if(this.jumping=!1,this.launched=!1,this.lianaCarry=!1,this.lastLianaNeedExit=!1,this.lastGroundY=this.y,this.gp===us)this.gp=Zo,this.gpT=0,t.emit(ge.GROUND_POUND,{x:this.x,y:this.y,phase:"land",impact:1}),this.lastImpact=1,t.emit(ge.LAND,{x:this.x,y:this.y,impact:1});else{let s=Vt((this.peakY-this.y-3.5)/5,0,1);this.lastImpact=s,t.emit(ge.LAND,{x:this.x,y:this.y,impact:s,fallSpeed:e})}this.sincePress<=this.buffer&&this.gp!==Zo&&(this.game.input.held("down")&&this.onOneWay&&this.standingOnlyOnOneWay()||this.groundJump())}groundJump(){if(this.raft&&this.popT<=Cs.popWindow*(this.game.diff?.bufferMul??1)){this.popT=9,this.spring(Cs.popVel,"pop");return}let e=Math.abs(this.vx),t=q.runJumpBonus*Vt((e-2)/(q.runMax-2),0,1);this.crouch&&this.hasHeadroom(q.height)&&this.setCrouch(!1),this.doJump(q.jumpVel+t,"ground")}wallJump(e){this.vx=-e*q.wallJumpVx,this.facing=-e,this.lastWallJumpDir=e,this.wallLockT=q.wallLock,this.wallStickT=0,this.wall=0,this.prevWall=0,this.wallClimbT=0,this.doJump(q.wallJumpVy,"wall"),this.jumping=!1}doJump(e,t){this.vy=e,this.jumping=!0,this.launched=!0,this.grounded=!1,this.sinceGround=9,this.sincePress=9,this.gp=ht,this.gpQueued=!1,this.game.events.emit(ge.JUMP,{x:this.x,y:this.y,kind:t})}dropThrough(){this.y-=.02,this.vy=Math.min(this.vy,-1.5),this.grounded=!1,this.onOneWay=!1,this.sinceGround=9,this.sincePress=9,this.dropT=.22,this.jumping=!1,this.launched=!1,this.crouch&&this.hasHeadroom(q.height)&&this.setCrouch(!1)}startGroundPound(){this.gp=to,this.gpT=0,this.gpQueued=!1,this.vx=0,this.vy=0,this.jumping=!1,this.launched=!1,this.game.events.emit(ge.GROUND_POUND,{x:this.x,y:this.y,phase:"start"})}bounce(){if(this.gp===us||this.gp===to)this.gp=ht,this.vy=q.gpBounce,this.game.events.emit(ge.GROUND_POUND,{x:this.x,y:this.y,phase:"bounce"});else{let e=this.jumpHeld||this.sincePress<=this.buffer;this.vy=e?q.stompBounceHeld:q.stompBounce}this.jumping=!0,this.launched=!0,this.grounded=!1,this.sinceGround=9,this.sincePress=9,this.bounceT=0}spring(e=24,t="spring"){this.vy=e,this.jumping=!1,this.launched=!0,this.grounded=!1,this.sinceGround=9,this.gp=ht,this.gpQueued=!1,t==="pop"&&(this.sincePress=9),this.crouch&&this.hasHeadroom(q.height)&&this.setCrouch(!1),this.game.events.emit(ge.JUMP,{x:this.x,y:this.y,kind:t})}hurt(e=this.x-this.facing,t="enemy"){if(this.invulnT>0||this.dead)return;let s=this.game,i=s.diff??{};if(!i.invincible){if(this.power>0&&!i.oneHit){this.power=0,this.knockback(e,t);return}if(this.power=0,s.stats&&s.stats.hearts>1){s.loseHeart(),this.knockback(e,t);return}this.die(t)}}knockback(e,t="enemy"){this.liana&&this.leaveLiana("hurt"),this.lianaCarry=!1,this.carryVx=0,this.invulnT=q.hurtInvuln*(this.game.diff?.hurtInvulnMul??1),this.hurtT=0,this.gp=ht,this.gpQueued=!1,this.wall=0,this.wallLockT=0,this.vx=Math.sign(this.x-e||-this.facing)*q.hurtKnock,this.vy=9,this.jumping=!1,this.launched=!1,this.grounded=!1,this.sinceGround=9,this.game.events.emit(ge.HURT,{x:this.x,y:this.y,cause:t,hearts:this.game.stats?.hearts})}die(e){this.dead||(this.liana&&this.leaveLiana("death"),this.lianaCarry=!1,this.lastLiana=null,this.snapState=null,this.visTh=this.pvisTh=this.visW=0,this.carryVx=0,this.raft=null,this.dead=!0,this.vx=0,this.vy=0,this.gp=ht,this.crouch=!1,this.h=q.height,this.game.events.emit(ge.DIE,{x:this.x,y:this.y,cause:e}))}resetMotion(){this.liana&&this.leaveLiana("reset"),this.vx=this.vy=0,this.gp=ht,this.gpQueued=!1,this.wall=0,this.prevWall=0,this.wallLockT=0,this.wallStickT=0,this.wallClimbT=9,this.wallPushT=9,this.lastWallJumpDir=0,this.jumping=this.launched=!1,this.sinceGround=1,this.sincePress=1,this.dropT=0,this.hurtT=9,this.bounceT=9,this.crouch=!1,this.h=q.height,this.skid=!1,this.peakY=-1/0,this.lianaCarry=!1,this.lastLiana=null,this.lastLianaNeedExit=!1,this.snapState=null,this.gpLockT=0,this.visTh=this.pvisTh=this.visW=0,this.doomT=-1,this.carryVx=0,this.raft=null,this.popT=9}animState(e=!1,t=void 0){let s=this._anim;s.vx=this.vx,s.vy=this.vy,s.grounded=this.grounded,s.runSpeed=q.runMax,s.wall=this.wall&&this.vy<.5?this.wall:0,s.skid=this.skid,s.crouch=this.crouch&&this.grounded,s.groundPound=this.gp,s.glide=!1,s.hurt=e||this.hurtT<.25,s.pose=t,s.landImpact=this.lastImpact,s.swingTh=this.visTh;let i=this.liana;if(i){let a=this._animLiana,n=i.e,r=i.r+Z.comOff;a.th=i.th,a.w=i.w,a.vt=i.w*r,a.r=i.r,a.amp=i.amp,a.pump=i.pump,a.climb=i.climb,a.slide=i.slide,a.fray01=n.fray?Math.min(1,n.frayT/(n.fray*(this.game.diff?.frayMul??1))):0,a.facing=i.facing,a.catchT=i.t,s.liana=a}else s.liana=null;return this.lianaLaunchT<.35?(this._animLaunch.t=this.lianaLaunchT,this._animLaunch.top=this.lianaLaunchTop,s.lianaLaunch=this._animLaunch):s.lianaLaunch=null,s.lianaDrop=this.lianaDropT<.2?this.lianaDropT:-1,s}tryGrabLiana(){let e=this.game;if(this.grounded||this.dead||this.gp!==ht||this.hurtT<q.hurtLock||e.state!=="play"||this.doomT>=0)return!1;if(this.carryVx){let l=this.carryVx;this.vx+=l,this.carryVx=0;let h=this.tryGrabLiana();return h||(this.vx-=l,this.carryVx=l),h}let t=Z.grabR*(e.diff?.lianaGrabMul??1),s=this.x,i=this.y+Z.gripLo,a=this.y+Z.gripHi,n=null,r=1/0;for(let l of e.lianas){if(l.dead||Math.abs(l.x-s)>l.len+2)continue;let h=l.angleNow(),c=hi(l.x,l.y,l.x+l.len*Math.sin(h),l.y-l.len*Math.cos(h),s,i,s,a);if(l===this.lastLiana){let u=this.lastLianaT<this.lastLianaLock||this.lastLianaNeedExit&&!this.lastLianaExited;if(c>t&&(this.lastLianaExited=!0),u)continue}l.snapped||c>t||c>=r||(n=l,r=c)}return n?this.grabLiana(n):!1}grabLiana(e){let t=this.game,s=t.events,i=e.angleNow(),a=Math.sin(i),n=-Math.cos(i),r=Vt((this.x-e.x)*a+(this.y+Z.handY-e.y)*n,Z.rMin,e.len-Z.tipGrip);if(!this.bodyFreeAt(e,i,r))return!1;let l=r+Z.comOff,h=this.vx,c=this.vy,u=e.driven?e.angVelAt(t.t):Ar((h*Math.cos(i)+c*Math.sin(i))/l,i,l,Z.thetaEntryMax*Pt),f=e.driven?e.A:hs(i,u,l),p=Math.abs(h)>1?Math.sign(h):this.facing;this.liana={e,r,th:i,w:u,t:0,amp:f,vb:e.driven?e.A*e.W*l:Jo(f,l),sinceApex:9,apexDir:0,idleT:0,tipDownT:0,facing:p,facingEMA:p,catchV:Math.hypot(h,c),pump:0,climb:!1,slide:!1,bumpT:9},this.grounded=!1,this.onOneWay=!1,this.sinceGround=9,this.sincePress=9,this.jumping=!1,this.launched=!1,this.lianaCarry=!1,this.gp=ht,this.gpQueued=!1,this.skid=!1,this.wallEmitted&&(s.emit(ge.WALL_SLIDE,{x:this.x,y:this.y,dir:0,active:!1}),this.wallEmitted=!1),this.wall=0,this.prevWall=0,this.wallContact=0,this.wallStickT=0,this.wallLockT=0,this.lastWallJumpDir=0,this.wallClimbT=9,this.setCrouch(!1),this.snapState=null,this.facing=p;let d=this.x,x=this.y;this.placeOnLiana(e,this.liana),this.lianaSnapX=d-this.x,this.lianaSnapY=x-this.y,this.lianaCatchT=t.t,this.setSwingVelocity(this.liana),this.visTh=i,this.visW=0,e.loaded=!0;let M=e.x+r*a,v=e.y+r*n;return s.emit(ge.LIANA,{x:this.x,y:this.y,phase:"grab",id:e.id,speed01:Vt(this.liana.catchV/14,0,1),hx:M,hy:v}),!0}stepLiana(e,t,s,i,a,n){let r=this.game,l=r.events,h=this.liana,c=h.e;h.t+=e,h.sinceApex+=e;let u=Math.abs(s)<Z.vertMaxX;if(n&&h.t>=Z.grabSettle){a&&u?this.dropFromLiana("jump"):this.launchFromLiana(h,s);return}let f=h.r>=c.len-Z.tipGrip-1e-9;if(a&&u&&f){if(h.tipDownT+=e,h.tipDownT>=Z.tipDropHold-1e-9){this.dropFromLiana("tip");return}}else h.tipDownT=0;let p=t.held("up");if(h.climb=!1,h.slide=!1,u&&p!==a){let z=Vt(h.r+(p?-Z.climbUp*(i?Z.climbRunMul:1):Z.slideDown)*e,Z.rMin,c.len-Z.tipGrip);z!==h.r&&this.bodyFreeAt(c,h.th,z)&&(c.driven||(h.w=Math.sign(h.w)*ci(h.th,hs(h.th,h.w,h.r+Z.comOff),z+Z.comOff)),h.r=z,h.climb=p,h.slide=!p)}let d=h.climb||h.slide,x=h.r+Z.comOff,M=h.w,v=h.th,m=Math.abs(s)>Z.pumpDeadX&&!d?Math.sign(s):0;if(h.pump=m,h.idleT=m||d?0:h.idleT+e,c.driven)h.th=c.angleAt(r.t),h.w=c.angVelAt(r.t),h.amp=c.A,h.vb=c.A*c.W*x;else{let z=Math.min(1,1.25*Math.abs(s)),E=m?Z.dampPump:Z.dampIdle+(Z.dampSettle-Z.dampIdle)*Vt((h.idleT-Z.settleAfter)/Z.settleRamp,0,1),H=-(Z.g/x)*Math.sin(h.th)-E*h.w;m&&(m*h.w>=0||Math.abs(h.w)<Z.pumpStartW)&&hs(h.th,h.w,x)<(c.pumpMax??Z.thetaMax)*Pt&&(H+=Z.pumpA*z*m/x),h.w+=H*e,h.th+=h.w*e,h.amp=hs(h.th,h.w,x),h.vb=Jo(h.amp,x)}M&&Math.sign(h.w)!==Math.sign(M)&&(h.apexDir=Math.sign(M),h.sinceApex=0);let g=Math.abs(s)>Z.pumpDeadX?Math.sign(s):0;g&&(h.facingEMA+=(g-h.facingEMA)*(1-Math.exp(-e/Z.facingTau)),h.facingEMA*h.facing<-Z.facingFlip&&(h.facing=-h.facing)),this.facing=h.facing,h.bumpT+=e,this.placeOnLiana(c,h);let y=h.w*x;if(this.bodyFree()){if(a&&u&&Math.abs(y)<Z.dismountSpeed){let z=this.lianaFloor(Z.dismountGap,0);if(z!==null&&this.dismountLiana(z))return}}else{let z=this.lianaFloor(0,.6);if(z!==null&&Math.abs(y)<Z.dismountSpeed&&this.dismountLiana(z))return;if(h.th=v,this.placeOnLiana(c,h),c.driven){this.setSwingVelocity(h),this.dropFromLiana("bump",!1);return}h.w=-M*Z.bumpRestitution,h.amp=hs(h.th,h.w,x),h.vb=Jo(h.amp,x),h.bumpT>=.25&&(h.bumpT=0,l.emit(ge.LIANA,{x:this.x,y:this.y,phase:"bump",id:c.id}))}this.setSwingVelocity(h),this.grounded=!1,this.visTh=h.th,this.visW=0,this.resolveEnemies(),this.overlapsHazard(r.map)&&this.hurt(this.x-this.facing,"hazard");let w=r.diff;w?.pitRescue&&this.y<w.pitRescueY&&!this.dead&&r.startRescue?.(this)||this.y<-6&&this.die("pit")}placeOnLiana(e,t){let s=t.r+Z.bodyMid;this.x=e.x+s*Math.sin(t.th),this.y=e.y-s*Math.cos(t.th)-q.height/2}setSwingVelocity(e){let t=e.w*(e.r+Z.bodyMid);this.vx=t*Math.cos(e.th),this.vy=t*Math.sin(e.th)}bodyFreeAt(e,t,s){let i=s+Z.bodyMid,a=e.x+i*Math.sin(t),n=e.y-i*Math.cos(t)-q.height/2,r=this.game.map,l=q.width/2,h=Math.floor(a-l+.001),c=Math.floor(a+l-.001);for(let u=Math.floor(n+.001);u<=Math.floor(n+q.height-.001);u++)for(let f=h;f<=c;f++)if(r.isSolid(f,u))return!1;return!0}lianaFloor(e,t){let s=this.game.map,i=q.width/2,a=Math.floor(this.x-i+.001),n=Math.floor(this.x+i-.001);for(let r=Math.floor(this.y+t-.001);r>=Math.floor(this.y-e);r--)for(let l=a;l<=n;l++){if(!s.isSolid(l,r))continue;let h=r+1;return h-this.y<=t+1e-9&&this.y-h<=e+1e-9?h:null}return null}leaveLiana(e){let t=this.liana;if(!t)return;let s=t.e;this.liana=null,s.loaded=!1,e!=="snap"&&s.onRelease?.(t.th,t.w),this.lastLiana=s,this.lastLianaT=0,this.lastLianaLock=e==="hurt"?Z.regrabHurt:Z.regrabSame,this.lastLianaNeedExit=e==="drop"||e==="dismount",this.lastLianaExited=!1,this.peakY=this.y,this.visW=0}launchFromLiana(e,t,s=!1){let i=this.game,a=i.events,n=e.e,r=zr(e,t,i.diff?.coyoteMul??1);s?this.snapState=null:this.leaveLiana("launch"),this.vx=Vt(r.vx,-q.runMax*1.15,q.runMax*1.15),this.vy=r.vy,this.grounded=!1,this.jumping=!1,this.launched=!0,this.lianaCarry=!0,this.sinceGround=9,this.sincePress=9,this.peakY=this.y,this.facing=r.d,this.gp=ht,this.gpQueued=!1,this.lianaLaunchT=0,this.lianaLaunchTop=r.top,a.emit(ge.JUMP,{x:this.x,y:this.y,kind:"liana"}),a.emit(ge.LIANA,{x:this.x,y:this.y,phase:"launch",id:n?.id,top:r.top,perfect:r.perfect,speed:Math.hypot(r.vx,r.vy),d:r.d})}dropFromLiana(e,t=!0){let s=this.liana,i=s.e,a=s.w*(s.r+Z.comOff);this.leaveLiana("drop"),t?(this.vx=a*Math.cos(s.th)*Z.dropVxMul,this.vy=Math.min(a*Math.sin(s.th),0)):(this.vx*=Z.dropVxMul,this.vy=Math.min(this.vy,0)),this.grounded=!1,this.jumping=!1,this.launched=!1,this.lianaCarry=!1,this.sincePress=9,this.gpQueued=!1,this.gpLockT=Z.gpLockAfterDrop,this.lianaDropT=0,this.game.events.emit(ge.LIANA,{x:this.x,y:this.y,phase:e==="bump"?"bump":"drop",id:i.id,kind:e})}dismountLiana(e){let t=this.liana,s=t.e,i=this.y,a=t.w*(t.r+Z.comOff)*Math.cos(t.th);return this.y=e,this.bodyFree()?(this.leaveLiana("dismount"),this.vx=a,this.vy=0,this.grounded=!0,this.onOneWay=!1,this.jumping=!1,this.launched=!1,this.sincePress=9,this.visTh=0,this.visW=0,this.game.events.emit(ge.LIANA,{x:this.x,y:this.y,phase:"dismount",id:s.id}),this.peakY=this.y,this.onLand(0),!0):(this.y=i,!1)}onLianaSnap(e){let t=this.liana;if(!t||t.e!==e)return;let s=t.w*(t.r+Z.comOff);this.leaveLiana("snap"),this.snapState={...t},this.snapT=0,this.vx=Vt(s*Math.cos(t.th),-q.runMax*1.15,q.runMax*1.15),this.vy=s*Math.sin(t.th),this.grounded=!1,this.jumping=!1,this.launched=!1,this.lianaCarry=!1,this.sinceGround=9}settleSwingTilt(e){this.visW+=(-400*this.visTh-40*this.visW)*e,this.visTh+=this.visW*e,Math.abs(this.visTh)<1e-4&&Math.abs(this.visW)<.001&&(this.visTh=this.visW=0)}resolveEnemies(){let e=this.game.entities;for(let t=0;t<e.length;t++){let s=e[t];!s.isEnemy||s.dead||s.deadT>=0||this.dead||this.resolveEnemyContact(s)}}resolveEnemyContact(e){if(this.dead||e.dead||e.deadT>=0||e._stompF===this.frame)return null;let t=q.width/2,s=e.w/2,i=e.x-s,a=e.x+s,n=e.y,r=e.y+e.h;if(this.x+t+.16<i||this.x-t-.16>a||this.y>r+.04||this.y+this.h<n)return null;let l=this.vy<=0||this.gp===us||this.py>this.y,h=r-Math.max(.3,e.h*.5);return!this.liana&&e.stompable!==!1&&l&&this.py>=h&&this.y<=r+.04?(this.y=Math.max(this.y,r),e._stompF=this.frame,this.game.stomp(e,this),"stomp"):e.harmless||this.invulnT>0?null:this.x+t-.08>i+.12&&this.x-t+.08<a-.12&&this.y<r-.12&&this.y+this.h-.1>n?(this.hurt(e.x,"enemy"),this.dead||this.moveX(e.x+Math.sign(this.x-e.x||1)*(s+t+.02)-this.x,this.game.map),"hurt"):null}setCrouch(e){e!==this.crouch&&(this.crouch=e,this.h=e?q.crouchHeight:q.height)}hasHeadroom(e){let t=this.game.map,s=q.width/2,i=Math.floor(this.x-s+.001),a=Math.floor(this.x+s-.001),n=Math.floor(this.y+.001),r=Math.floor(this.y+e-.001);for(let l=n;l<=r;l++)for(let h=i;h<=a;h++)if(t.isSolid(h,l))return!1;return!0}standingOnlyOnOneWay(){let e=this.game.map,t=q.width/2,s=Math.floor(this.y-.01),i=Math.floor(this.x-t+.001),a=Math.floor(this.x+t-.001),n=!1;for(let r=i;r<=a;r++){if(e.isSolid(r,s))return!1;e.isOneWay(r,s)&&(n=!0)}return n}touchingWall(e,t){if(!e)return!1;let s=q.width/2,i=e>0?this.x+s+t:this.x-s-t,a=Math.floor(i),n=Math.floor(this.y+.2),r=Math.floor(this.y+this.h-.2);for(let l=n;l<=r;l++)if(this.game.map.isSolid(a,l))return!0;return!1}moveX(e,t){if(e===0)return;let s=q.width/2;this.x+=e;let i=Math.floor(e>0?this.x+s:this.x-s),a=Math.floor(this.y+.001),n=Math.floor(this.y+this.h-.001),r=-1,l=!0;for(let h=a;h<=n;h++)t.isSolid(i,h)&&(r<0&&(r=h),h!==a&&(l=!1));if(!(r<0)){if(l&&r===a&&a+1-this.y<=q.ledgeAssist&&this.vy<=1&&!this.grounded){let h=this.y;if(this.y=a+1,this.hasHeadroom(this.h)&&this.hasHeadroomAt(i,this.y)){this.vy>0&&(this.vy=0);return}this.y=h}this.x=e>0?i-s-1e-4:i+1+s+1e-4,this.vx=0}}hasHeadroomAt(e,t){let s=this.game.map;for(let i=Math.floor(t+.001);i<=Math.floor(t+this.h-.001);i++)if(s.isSolid(e,i))return!1;return!0}moveY(e,t){let s=q.width/2,i=this.y,a=Math.floor(this.x-s+.001),n=Math.floor(this.x+s-.001);if(e<0){this.y+=e;let r=Math.floor(this.y),l=!1,h=!0;for(let c=a;c<=n;c++)t.isSolid(c,r)?(l=!0,h=!1):t.isOneWay(c,r)&&i>=r+1-.001&&this.dropT<=0&&(l=!0);l&&(this.y=r+1,this.vy=0,this.grounded=!0,this.onOneWay=h)}else if(e>0){this.y+=e;let r=Math.floor(this.y+this.h),l=t.isSolid(a,r),h=n!==a&&t.isSolid(n,r);if(!l&&!h)return;if(a!==n&&l!==h){let f=l?a:n,p=l?a+1-(this.x-s):this.x+s-n,d=t.get(f,r)===Ge.BLOCK?q.blockNudge:q.cornerNudge;if(p<d){let x=this.x;if(this.x+=l?p+.001:-(p+.001),this.bodyFree())return;this.x=x}}this.y=r-this.h-1e-4,this.vy=0;let c=Math.floor(this.x),u=c===a&&l||c===n&&h?c:l?a:n;this.game.onHeadBump?.(u,r,this)}else{let r=Math.floor(this.y-.01);for(let l=a;l<=n;l++){if(t.isSolid(l,r)){this.grounded=!0,this.onOneWay=!1;break}t.isOneWay(l,r)&&Math.abs(this.y-(r+1))<.01&&this.dropT<=0&&(this.grounded=!0,this.onOneWay=!0)}}}bodyFree(){let e=this.game.map,t=q.width/2,s=Math.floor(this.x-t+.001),i=Math.floor(this.x+t-.001),a=Math.floor(this.y+.001),n=Math.floor(this.y+this.h-.001);for(let r=a;r<=n;r++)for(let l=s;l<=i;l++)if(e.isSolid(l,r))return!1;return!0}overlapsHazard(e){let t=q.width/2;for(let s=Math.floor(this.y+.05);s<=Math.floor(this.y+this.h-.05);s++)for(let i=Math.floor(this.x-t+.1);i<=Math.floor(this.x+t-.1);i++)if(e.isHazard(i,s))return!0;return!1}};function fs(o,e,t){return o<e?Math.min(o+t,e):Math.max(o-t,e)}function Vt(o,e,t){return o<e?e:o>t?t:o}var fi=33,ps=Math.tan(be.degToRad(fi/2)),Pc=be.degToRad(fi/2),Dc=Z.releaseVyMin*Z.releaseVyMin/(2*q.gravityUp)+.4,Pr=10,Gc=11.5,Fc=38,ui=.28,Bc=6.3,Dr=new j,Wc=10,Gr=1.35,Nc=8,Oc=11,Uc=2.4,Vc=.045,Fr=.3,Ic=-.15,jc=4.2+q.height+.5;function oo(o,e,t,s,i,a,n){if(n<=0)return o;let r=2/i,l=r*n,h=1/(1+l+.48*l*l+.235*l*l*l),c=o-e,u=a*i;c=Math.max(-u,Math.min(u,c));let f=o-c,p=(t[s]+r*c)*n;t[s]=(t[s]-r*p)*h;let d=f+(c+p)*h;return e-o>0==d>e&&(d=e,t[s]=(d-e)/n),d}var ea=class{constructor(e){this.cam=new Ji(fi,e,1,700),this.focus=new j,this.look=0,this.lookDir=1,this.dirHold=0,this.vel={look:0,y:0,zoom:0},this.zoom=1,this.zoomT=1,this.revealY=1/0,this.lip=null,this.baseY=0,this.trauma=0,this.dist=16.5,this.halfH=5,this.halfW=8,this.t=0,this.bands={top:0,bottom:0},this.feetF=ui,this.hMin=Gc,this.pose0={p:new j,l:new j,r:0},this.pose1={p:new j,l:new j,r:0},this.manual=!1,this.setAspect(e)}setBands({top:e=0,bottom:t=0}={}){return e=Math.max(0,Math.min(.3,+e||0)),t=Math.max(0,Math.min(.4,+t||0)),Math.abs(e-this.bands.top)<.001&&Math.abs(t-this.bands.bottom)<.001?!1:(this.bands={top:e,bottom:t},this.setAspect(this.cam.aspect),!0)}setAspect(e){this.cam.aspect=e;let{top:t,bottom:s}=this.bands;this.feetF=s>0?Math.max(ui,s+.08):ui;let a=(s>0?Math.max(Pr,Bc/Math.max(.4,1-t-this.feetF)):Pr)/(2*ps),n=this.hMin/(2*ps*e);this.dist0=Math.min(Fc,Math.max(a,n)),this.applyZoom(),this.cam.updateProjectionMatrix()}applyZoom(){this.dist=this.zoom===1?this.dist0:this.dist0*this.zoom,this.halfH=ps*this.dist,this.halfW=this.halfH*this.cam.aspect}shake(e){this.trauma=Math.min(1,this.trauma+e)}snap(e,t){this.revealY=1/0,this.lip=null,(this.zoom!==1||this.zoomT!==1)&&(this.zoom=this.zoomT=1,this.vel.zoom=0,this.applyZoom()),this.lookDir=e.facing||1,this.dirHold=0,this.look=this.targetLook(e),this.vel.look=0,this.vel.y=0,this.baseY=e.y,this.focus.set(e.x+this.look,e.y+this.frameOffset(),0),this.update(0,e,t)}frameOffset(){return this.bands.bottom>0?this.halfH*(1-2*this.feetF)-.6:this.halfH*.44}feetFirstBase(e,t){let s=e.y-t-Z.handY,i=this.bands.bottom>0?this.feetF:.23,a=Math.max(.05,this.bands.top),n=e.y+1-2*ps*this.dist0*(1-a-i);return s+Math.min(Math.max(n-s,0),Z.camAnchorLift)}frameOffsetAt(e){let t=ps*this.dist0*e;return this.bands.bottom>0?t*(1-2*this.feetF)-.6:t*.44}edgeY(e,t,s){let i=this.dist0*t,a=Math.atan2(1.6,i);return e+2.2+s*i*Math.tan(Pc-s*a)}revealFor(e,t,s,i,a,n){let r=a?.map;if(!r)return null;i=i||1;for(let u of n??[])if(u!==e&&!u.snapped&&(u.x-e.x)*i>=3&&(u.x-e.x)*i<=10.5)return null;let l=e.y-t-Z.handY,h=null;for(let u=5;u<=10;u++){let f=Math.floor(e.x+i*u);for(let p=Math.min(r.h-1,Math.floor(l+2));p>=0;p--)if((r.isSolid(f,p)||r.isOneWay(f,p))&&!r.isSolid(f,p+1)){(h===null||p+1>h)&&(h=p+1);break}}if(h===null)return null;let c=e.y-(t+Z.bodyMid)*Math.cos(Math.max(s,30*Math.PI/180))+q.height/2;return{land:h,top:h>=l-6?c+Dc+.8:c+.3}}applyReveal(e,t){if(!e||e.land>=this.edgeY(t+this.frameOffsetAt(1),1,-1))return;let s=e.land-.3,i=n=>this.edgeY(0,n,1)-this.edgeY(0,n,-1),a=1;for(;a<Z.camRevealZoom&&i(a)<e.top-s;)a=Math.min(Z.camRevealZoom,a+.01);this.zoomT=a,this.revealY=i(a)>=e.top-s?s-this.edgeY(0,a,-1):e.top-this.edgeY(0,a,1)}lipFor(e){let t=e.game,s=t?.river;if(!s?.lips.length)return null;let i=e.raft;if(i){let a=i.reach;if(i.state==="fall"||i.state==="plunge")return s.lips.find(r=>r.lower===a)??this.lip;let n=a?.lip;return n&&(i.state==="tip"||n.x-e.x<=Wc&&n.x-e.x>=-1)?n:i.state==="float"&&this.lip&&this.lip.lower===a&&i.z<0?this.lip:null}return!e.grounded&&(e.carryVx||this.lip)&&!e.liana?this.lip:null}applyLip(e){let t={land:e.lower.deck-.7,top:e.upper.deck+jc},s=t.land-.3,i=n=>this.edgeY(0,n,1)-this.edgeY(0,n,-1),a=1;for(;a<Gr&&i(a)<t.top-s;)a=Math.min(Gr,a+.01);this.zoomT=a,this.revealY=i(a)>=t.top-s?s-this.edgeY(0,a,-1):t.top-this.edgeY(0,a,1)}arenaFrame(e,t){let s=e.cfg,i=s.door[0],a=s.floor[1]+3,n=e.F,r=(i+a)/2,l=this.bands.bottom>0?1.35:2.4,h=(a-i)/2/(ps*this.dist0*this.cam.aspect),c=Math.min(l,Math.max(1,h));e.state==="trans23"&&(c=Math.min(l*1.1,c*1.1));let u=ps*this.dist0*c*this.cam.aspect,f=u>=(a-i)/2-.01,p=f||e.state==="trans23"?r:Math.max(i+u-.5,Math.min(a-u+.5,t.x));e.phase===3&&/^(lean|vuln3|hit3|ungrip|unhit3)$/.test(e.state)&&(p+=(e.gside||1)<0?-Fr:Ic);let d=this.bands.bottom>0?1.9:1.6,x=n+d;return e.state==="intro"?x=n+2+d*.5:e.state==="trans23"?x=n-1:e.phase===2?x=n+.5+d:e.phase===3&&(t.y<n+7.5?x=n+1:t.grounded?x=t.y+d:x=Math.max(n+1,this.baseY,t.wall||t.wallClimbT<.5?t.y+.9:t.y-3.4)),{x:p,baseY:x,zoom:c,fit:f}}touchAhead(e,t){let s=t?.map;if(!s||e.raft)return 0;let i=this.edgeY(0,this.zoom,1)-this.edgeY(0,this.zoom,-1),a=Math.max(.05,this.bands.top),n=this.bands.bottom,r=(this.feetF-n)*i-.3,l=(1-a-this.feetF)*i,h=Math.max(0,(this.feetF-n-.02)*i),c=this.lookDir||1,u=e.y,f=Math.floor(u+.01),p=(v,m,g)=>{for(let y=m;y>=g;y--)if((s.isSolid(v,y)||s.isOneWay(v,y))&&!s.isSolid(v,y+1)&&!s.isSolid(v,y+2))return y+1;return null},d=Nc+Math.min(6,Math.floor(Math.abs(e.vx)*.6)),x=null,M=!1;for(let v=1;v<=Math.max(Oc,d);v++){let m=Math.floor(e.x)+c*v;if(m<0||m>=s.w)break;let g=p(m,f+6,f+3);if(g!==null&&g-u>=3.5){if(x!==null)break;return Math.max(0,Math.min(h,g+1-u-l))}let y=!0;for(let z=f;z<=f+6&&y;z++)y=s.isSolid(m,z);if(y)break;if(M||x!==null||v>d)continue;if(s.isSolid(m,f)||s.isSolid(m,f+1)){M=!0;continue}let w=p(m,f+2,f-5);if(w!==null){if(w>u+.5){M=!0;continue}u-w>=1.2&&u-w<=4.5&&(x=w)}}return x===null?0:-Math.max(0,Math.min(Uc,u-x-r))}targetLook(e){let t=Math.min(1,Math.abs(e.vx)/10.2),s=Math.min(this.halfW*.16,2.2),i=Math.min(this.halfW*.14,2);return this.lookDir*(s+i*t)}update(e,t,s){if(this.t+=e,!t.dead&&!(t.doomT>=0)){let c,u,f=t.game?.boss?.arena?t.game.boss:null;if(f){let g=this.arenaFrame(f,t);this.revealY=1/0,this.zoomT=g.zoom,this.look=oo(this.look,0,this.vel,"look",.55,4.5,e),this.focus.x+=(g.x-this.focus.x)*(1-Math.exp(-(g.fit?3:8)*e)),this.baseY=g.baseY,c=.3,u=18}else if(t.liana){let g=t.liana,y=g.e;this.lookDir=g.facing,this.dirHold=0;let w=Math.min(this.halfW*.16,2.2),z=Math.min(this.halfW*.14,2);this.look=oo(this.look,this.lookDir*(w+z*.6),this.vel,"look",.55,4.5,e);let E=y.x+.35*(t.x-y.x)+this.look;this.focus.x+=(E-this.focus.x)*(1-Math.exp(-4*e)),this.baseY=this.feetFirstBase(y,g.r),this.revealY=1/0,this.zoomT=1,this.applyReveal(this.revealFor(y,g.r,g.amp,g.facing,s,t.game?.lianas),this.baseY),c=.35,u=18}else{let g=Math.abs(t.vx)>1.2?Math.sign(t.vx):0;g&&g!==this.lookDir?(this.dirHold+=e*(Math.abs(t.vx)>7?2:1),this.dirHold>.28&&(this.lookDir=g,this.dirHold=0)):this.dirHold=Math.max(0,this.dirHold-e*2),this.lip=this.lipFor(t);let y=t.game?.frameHook?.(this,t)??null,w=this.lip?0:y?.look?Math.max(y.look[0],Math.min(y.look[1],this.targetLook(t))):this.targetLook(t);this.look=oo(this.look,w,this.vel,"look",this.lip?.4:.55,4.5,e);let z=y?.x??t.x+this.look;this.focus.x+=(z-this.focus.x)*(1-Math.exp(-10*e));let E=t.wall||t.wallClimbT<.5,H=t.grounded&&this.bands.bottom>0?this.touchAhead(t,s):0;t.grounded?this.baseY=t.y+H:E?this.baseY=Math.max(this.baseY,t.y+.9):t.y>this.baseY+3.4?this.baseY=t.y-3.4:t.y<this.baseY-.8&&(this.baseY=t.y+.8),y?.baseY!=null&&(this.baseY=y.baseY);let D=!t.grounded&&t.vy<-10;if(c=D?.12:E?.16:t.grounded?H<-.2&&Math.abs(t.vx)>3?.15:.28:.4,u=D||E?40:18,this.lip)this.revealY=1/0,this.applyLip(this.lip);else if(t.grounded||t.wall||y?.zoom)this.zoomT=y?.zoom??1,this.revealY=1/0;else if(t.lianaCarry&&this.revealY===1/0){let L=null;for(let k of t.game?.lianas??[])!k.snapped&&k!==t.lastLiana&&(k.x-t.x)*this.lookDir>.5&&(k.x-t.x)*this.lookDir<=10.5&&(!L||(k.x-t.x)*this.lookDir<(L.x-t.x)*this.lookDir)&&(L=k);if(L){let k=this.revealFor(L,Z.rMin,Z.thetaEntryMax*Math.PI/180,this.lookDir,s,t.game.lianas);k&&(k.top=Math.max(k.top,t.y+(t.vy>0?t.vy*t.vy/(2*q.gravityUp)+.3:0)+q.height+.3)),this.applyReveal(k,this.feetFirstBase(L,Z.rMin))}}}this.revealY<1/0&&(c=Math.min(c,.22)),this.zoom!==this.zoomT&&(this.zoom=oo(this.zoom,this.zoomT,this.vel,"zoom",.2,3,e),Math.abs(this.zoom-this.zoomT)<1e-4&&(this.zoom=this.zoomT,this.vel.zoom=0),this.applyZoom());let p=t.liana&&this.revealY<1/0?this.revealY:Math.min(this.baseY+this.frameOffset(),this.revealY);this.focus.y=oo(this.focus.y,p,this.vel,"y",c,u,e);let d=this.revealY<1/0?.02:Math.max(.05,this.bands.top),x=Math.max(.1,this.bands.bottom+.02),M=this.bands.bottom>0?.6:0,v=t.y+1.4-this.halfH*(1-2*d),m=t.y+this.halfH*(1-2*x)-M;f&&this.bands.bottom>0&&f.phase<=2&&f.state!=="trans23"&&(m=Math.max(v,Math.min(m,f.F+this.halfH*(1-2*(this.bands.bottom+Vc))-M))),this.focus.y<v&&(this.focus.y=v,this.vel.y=Math.max(0,this.vel.y)),this.focus.y>m&&(this.focus.y=m,this.vel.y=Math.min(0,this.vel.y))}if(s){let c=s.width??0,u=t.game?.boss?.arena&&t.game.boss.phase===3?Fr:0,f=this.halfW-.5-u,p=Math.max(f,c-this.halfW+.5+u);this.focus.x=be.clamp(this.focus.x,f,p);let d=this.halfH-.6-1.2,x=Math.max(d,(s.height??18)+3-this.halfH);this.focus.y=be.clamp(this.focus.y,d,x)}this.trauma=Math.max(0,this.trauma-e*1.6);let i=this.trauma*this.trauma,a=this.t,n=i*.45*(Math.sin(a*47.3)*.7+Math.sin(a*83.1+.7)*.3),r=i*.35*(Math.sin(a*41.7+1.3)*.7+Math.sin(a*71.9)*.3),l=this.pose0,h=this.pose1;l.p.copy(h.p),l.l.copy(h.l),l.r=h.r,h.p.set(this.focus.x+n,this.focus.y+2.2+r,this.dist),h.l.set(this.focus.x+n*.5,this.focus.y+.6+r*.5,0),h.r=i*.012*Math.sin(a*37),e<=0&&(l.p.copy(h.p),l.l.copy(h.l),l.r=h.r),this.interpolate(1)}interpolate(e){if(this.manual)return;let t=this.pose0,s=this.pose1;this.cam.position.lerpVectors(t.p,s.p,e),Dr.lerpVectors(t.l,s.l,e),this.cam.lookAt(Dr),this.cam.rotation.z+=t.r+(s.r-t.r)*e}};var ta=null,pi=null;function Yc(){if(ta)return{geo:ta,mats:pi};let o=[],e=.36,t=.09,s=[[0,t*.55],[.12,t*.55],[.15,t*.35],[.24,t*.32],[.27,t*.5],[.31,t*.62],[e,t*.45],[e+.02,0],[e,-t*.45],[.31,-t*.62],[.27,-t*.5],[.24,-t*.32],[.15,-t*.35],[.12,-t*.55],[0,-t*.55]];for(let[h,c]of s.slice().reverse())o.push(new De(h,c));let i=new $i(o,20);i.rotateX(Math.PI/2);let a=new Wt,n=5;for(let h=0;h<=n*2;h++){let c=h/(n*2)*Math.PI*2+Math.PI/2,u=h%2===0?.13:.065,f=Math.cos(c)*u,p=Math.sin(c)*u;h===0?a.moveTo(f,p):a.lineTo(f,p)}let r=new Eo(a,{depth:.012,bevelEnabled:!0,bevelThickness:.012,bevelSize:.012,bevelSegments:1});r.translate(0,0,t*.52);let l=r.clone();return l.rotateY(Math.PI),ta={body:i,emblem:r,emblem2:l},pi={gold:Be({color:G.gold,rim:1.1,rimColor:16775104,spec:.7,softSpec:!0,emissive:7027200,emissiveIntensity:.25}),emblem:Be({color:G.goldLight,rim:1,spec:.75,softSpec:!0,emissive:8015872,emissiveIntensity:.3})},{geo:ta,mats:pi}}var ao=null;function Kc(){if(ao)return ao;let{geo:o}=Yc(),e=new I(G.gold),t=new I(G.goldLight),s=(i,a)=>{let n=i.index?i.toNonIndexed():i.clone();for(let l of Object.keys(n.attributes))l!=="position"&&l!=="normal"&&n.deleteAttribute(l);let r=new Float32Array(n.attributes.position.count*3);for(let l=0;l<r.length;l+=3)r[l]=a.r,r[l+1]=a.g,r[l+2]=a.b;return n.setAttribute("color",new Ee(r,3)),n};return ao=Le([s(o.body,e),s(o.emblem,t),s(o.emblem2,t)],!1),ao.userData.persistent=!0,ao}function $c(o,e){return new He({uniforms:{uColor:{value:new I(o)},uThickness:{value:e}},vertexShader:`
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
      }`,side:ys,polygonOffset:!0,polygonOffsetFactor:2,polygonOffsetUnits:4})}var Br=new Xe,Wr=new ot,qc=new j,Xc=new j,Jc=new j(0,1,0),no=class o{constructor({shadows:e=!0,capacity:t=256}={}){this.coins=[],this.capacity=t,this.scale=1;let s=Kc(),i=Be({vertexColors:!0,rim:1.1,rimColor:16775104,spec:.7,softSpec:!0,emissive:7027200,emissiveIntensity:.28});this.mesh=new it(s,i,t),this.hull=new it(s,$c(8010240,.012),t),this.hull.instanceMatrix=this.mesh.instanceMatrix,this.hull.userData.isOutline=!0;for(let a of[this.mesh,this.hull])a.count=0,a.frustumCulled=!1,a.matrixAutoUpdate=!1,a.instanceMatrix.setUsage(Bt);this.mesh.castShadow=e,this.mesh.receiveShadow=!1,this.hull.castShadow=!1,this.mesh.name="coins",this.hull.name="coins-outline",this.group=new Fe,this.group.name="coinBatch",this.group.add(this.mesh,this.hull)}add(e){this.coins.length<this.capacity&&this.coins.push(e)}update(e=-1/0,t=1/0){let s=this.mesh.instanceMatrix.array,i=o._pose,a=0,n=0;for(let r=0;r<this.coins.length;r++){let l=this.coins[r];if(l.dead){if(l.transient)continue;this.coins[n++]=l;continue}this.coins[n++]=l,l.pose(i),!(i.x<e||i.x>t)&&(Wr.setFromAxisAngle(Jc,i.rot),Br.compose(qc.set(i.x,i.y,i.z),Wr,Xc.setScalar(i.s*this.scale)),Br.toArray(s,a*16),a++)}return this.coins.length=n,this.mesh.count=this.hull.count=a,this.mesh.instanceMatrix.needsUpdate=!0,a}};no._pose={x:0,y:0,z:0,rot:0,s:1};var io=null;function Zc(){if(io)return io;let o=document.createElement("canvas");o.width=o.height=128;let e=o.getContext("2d"),t=e.createRadialGradient(64,64,4,64,64,62);return t.addColorStop(0,"rgba(40,20,70,0.55)"),t.addColorStop(.6,"rgba(40,20,70,0.35)"),t.addColorStop(1,"rgba(40,20,70,0)"),e.fillStyle=t,e.fillRect(0,0,128,128),io=new Os(o),io.colorSpace=ts,io}function Nr(o=.9){let e=new Me(new Ze(o,o),new gt({map:Zc(),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}));return e.rotation.x=-Math.PI/2,e.renderOrder=2,e}var Qc=new Xe,eh=new ot,th=new mt,sh=new j,oh=new j,sa=new I;function Re(o,e,{p:t=[0,0,0],r:s=[0,0,0],s:i=[1,1,1]}={}){let a=o.index?o.toNonIndexed():o;for(let l of Object.keys(a.attributes))l!=="position"&&l!=="normal"&&a.deleteAttribute(l);a.applyMatrix4(Qc.compose(sh.set(...t),eh.setFromEuler(th.set(...s)),oh.set(...i)));let n=a.attributes.position.count,r=new Float32Array(n*3);sa.set(e);for(let l=0;l<n;l++)r[l*3]=sa.r,r[l*3+1]=sa.g,r[l*3+2]=sa.b;return a.setAttribute("color",new Ee(r,3)),a}function aa(o){let e=Le(o,!1);return e.computeBoundingSphere(),e.userData.persistent=!0,e}var ah=null,ih=()=>ah??=Be({vertexColors:!0,rim:.6,spec:.2}),di=new Map;function nh(o){if(di.has(o))return di.get(o);let e=o==="fly",t=e?256:160,s=e?160:224,i=document.createElement("canvas");i.width=t,i.height=s;let a=i.getContext("2d");a.beginPath(),e?(a.moveTo(0,0),a.lineTo(t,0),a.lineTo(t*.8,s/2),a.lineTo(t,s),a.lineTo(0,s)):(a.moveTo(0,0),a.lineTo(t,0),a.lineTo(t,s),a.lineTo(t/2,s*.8),a.lineTo(0,s)),a.closePath(),a.save(),a.clip();let n=e?s*.5:s*.46,r=a.createLinearGradient(0,0,0,n);r.addColorStop(0,"#2fc596"),r.addColorStop(1,"#148a64"),a.fillStyle=r,a.fillRect(0,0,t,n),r=a.createLinearGradient(0,n,0,s),r.addColorStop(0,"#e82a36"),r.addColorStop(1,"#9e1220"),a.fillStyle=r,a.fillRect(0,n,t,s-n),a.fillStyle="#ffc21a",a.fillRect(0,n-5,t,10),a.strokeStyle="#ffd35a",a.lineWidth=5,a.setLineDash([10,7]),a.strokeRect(9,9,t-18,s-18),a.setLineDash([]);let l=e?t*.4:t/2,h=n,c=Math.min(t,s)*.2;a.fillStyle="#6a3a00",a.beginPath();for(let f=0;f<24;f++){let p=f/24*Math.PI*2,d=f%2?c*1.28:c*1.62;a.lineTo(l+Math.cos(p)*d,h+Math.sin(p)*d)}a.closePath(),a.fill(),a.fillStyle="#ffc21a",a.beginPath();for(let f=0;f<24;f++){let p=f/24*Math.PI*2,d=f%2?c*1.18:c*1.5;a.lineTo(l+Math.cos(p)*d,h+Math.sin(p)*d)}a.closePath(),a.fill(),a.fillStyle="#6a3a00",a.beginPath(),a.arc(l,h,c*1.02,0,Math.PI*2),a.fill(),a.fillStyle="#fff07a",a.beginPath(),a.arc(l,h,c*.9,0,Math.PI*2),a.fill(),a.fillStyle="#ffc21a",a.beginPath(),a.arc(l,h,c*.55,0,Math.PI*2),a.fill(),a.restore();let u=new Os(i);return u.colorSpace=ts,u.anisotropy=4,u.userData.persistent=!0,di.set(o,u),u}function Ur({mode:o="fly",w:e=1.1,h:t=.72,active:s=1,amp:i=.11,speed:a=4.2,sat:n=1,val:r=1,dye:l=null}={}){let h=o==="fly",c=new Ze(e,t,h?10:5,h?4:8);c.translate(h?e/2:0,h?0:-t/2,0);let u={value:s},f={value:new De(n,r)},p={value:l?1:0},d={value:new I(l?.red??16777215)},x={value:new I(l?.green??16777215)},M=Be({map:nh(o),rim:.8,spec:.05,side:tt});M.alphaTest=.5;let v=M.onBeforeCompile;M.onBeforeCompile=g=>{v(g),Object.assign(g.uniforms,{uTime:ze.uTime,uAct:u,uGrade:f,uDye:p,uDyeR:d,uDyeG:x,uLen:{value:h?e:t},uAmp:{value:i},uSpd:{value:a}}),g.vertexShader=g.vertexShader.replace("#include <common>",`#include <common>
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
#include <opaque_fragment>`)},M.customProgramCacheKey=()=>`banner-${o}-v2${$e.low?"-lite":""}`;let m=new Me(c,M);return m.userData.noOutline=!0,m.userData.act=u,m.castShadow=!0,m.customDepthMaterial=new Mo({depthPacking:xo,map:M.map,alphaTest:.5}),m}var rh={a:8095615,b:7042150,c:8551532,base:5397075,moss:3888432,mossLit:5663288,groove:2760213};function Or(o,e){return o.setAttribute("stoneK",new Ee(new Float32Array(o.attributes.position.count).fill(e),1)),o}var mi=null;function lh(){if(mi)return mi;let o=Be({vertexColors:!0,rim:.35,spec:0,sheen:.1}),e=o.onBeforeCompile;return o.onBeforeCompile=(t,s)=>{e(t,s),t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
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
}`)},o.customProgramCacheKey=()=>`totem-stone-v1${$e.low?"-lite":""}`,mi=o}var ds=(o,e)=>{let t=Math.sin(o*127.1+e*311.7)*43758.5453;return t-Math.floor(t)};function ro(o,e,t,s,i){let a=new Ro(o,e,t,2,s),n=a.attributes.position,r=new j,l=[];for(let h=0;h<3&&!(h===2&&ds(i,9)<.5);h++){let c=new j((ds(i,h)<.5?-1:1)*o/2,(ds(i+1,h)<.65?1:-1)*e/2,(ds(i+2,h)<.7?1:-1)*t/2);l.push({c,r:.07+.07*ds(i+3,h)})}for(let h=0;h<n.count;h++){r.fromBufferAttribute(n,h);for(let c of l){let u=r.distanceTo(c.c);u<c.r&&r.multiplyScalar(1-(c.r-u)*.6/Math.max(.2,r.length()))}r.x+=(ds(r.y*7+i,r.z*5)-.5)*.014,r.z+=(ds(r.y*5+i,r.x*7)-.5)*.014,n.setXYZ(h,r.x,r.y,r.z)}return a.computeVertexNormals(),a}var oa=null;function ch(){if(oa)return oa;let o=rh,e=a=>Or(a,1),t=a=>Or(a,0),s=[e(Re(ro(1,.24,.97,.05,1),o.base,{p:[.02,.12,0],r:[0,.05,0]})),e(Re(ro(.6,.64,.57,.06,2),o.a,{p:[.01,.56,0],r:[0,.08,.014]})),e(Re(ro(.5,.58,.5,.05,3),o.b,{p:[-.02,1.17,.01],r:[0,-.07,.02]})),e(Re(ro(.57,.6,.55,.06,4),o.c,{p:[.01,1.76,-.01],r:[0,.05,-.016]})),e(Re(ro(.74,.14,.71,.04,5),o.base,{p:[0,2.13,0],r:[0,-.03,.01]})),t(Re(new Ne(.36,.22,.28,10),3813418,{p:[0,2.33,0]})),t(Re(new Ht(.34,.035,5,14),3023902,{p:[0,2.46,0],r:[Math.PI/2,0,0]})),t(Re(new Se(.17,7,5),o.mossLit,{p:[-.32,.27,.3],s:[1.5,.42,1]})),t(Re(new Se(.13,7,5),o.moss,{p:[-.02,.26,.4],s:[1.7,.38,.75]})),t(Re(new Se(.13,7,5),o.moss,{p:[.36,.26,-.22],s:[1.3,.42,1.4]})),t(Re(new Se(.1,6,4),o.moss,{p:[-.38,.26,-.3],s:[1.2,.4,1.2]})),t(Re(new Se(.1,6,5),o.moss,{p:[-.15,.6,.285],s:[.75,2,.25]})),t(Re(new Se(.1,6,4),o.mossLit,{p:[.22,.9,.22],s:[1.4,.42,1]})),t(Re(new Se(.09,6,4),o.moss,{p:[.21,1.47,.22],s:[1.4,.4,1]})),t(Re(new Se(.09,6,4),o.moss,{p:[-.26,2.2,.26],s:[1.3,.35,.9]})),t(Re(new Ne(.05,.065,3.75,6),G.woodDark,{p:[0,1.875,-.36]})),t(Re(new Se(.1,8,6),G.gold,{p:[0,3.8,-.36]}))];for(let a=0;a<8;a++){let n=a/8*Math.PI*2;s.push(t(Re(new Ve(.035,.1,.02),o.groove,{p:[Math.cos(n)*.15,1.15+Math.sin(n)*.15,.26],r:[0,0,n+Math.PI/2]})))}s.push(t(Re(new Ht(.09,.022,4,12),o.groove,{p:[0,1.15,.255]})));let i=[Re(new Ne(.27,.27,.03,12),16777215,{p:[0,2.4,0]})];return oa={body:aa(s),embers:aa(i)},oa}function Vr(){let o=ch(),e=new Fe,t=new Me(o.body,lh());t.castShadow=!0,t.receiveShadow=!0,zt(t,1707528,.015);let s=new gt({color:2757128}),i=new Me(o.embers,s);i.userData.noOutline=!0;let a=Ur({mode:"fly",w:1.45,h:.92,active:0});a.position.set(.05,3.22,-.36),e.add(t,i,a);let n=new I(2757128),r=new I(16751146);return{group:e,setActive(l){a.userData.act.value=l,s.color.copy(n).lerp(r,l)},update(l,h){h>.99&&s.color.copy(r).multiplyScalar(.85+.15*Math.sin(l*9)*Math.sin(l*5.3))}}}var It={grab:6,sunY:6.15,bannerY:5.05},hh={causeway:{base:8748400,mid:10261895,top:11248531,groove:4866104,gold:13144622,banner:[.6,1.35],dye:{red:9058858,green:4155978},sunDrop:.35,sunScale:.72,halo:.8},sanctum:{base:4609615,mid:7044468,top:9215632,groove:1454122,gold:12094004,banner:[.62,.78]}},uh=o=>hh[o]??null,gi=new Map;function fh(o=null){let e=o?JSON.stringify(o):"jungle";if(gi.has(e))return gi.get(e);let t=o?.mid??G.stoneLight,s=o?.base??G.stoneMid,i=G.stoneCream,a=o?.gold??G.gold,n=G.goldLight,r=G.mossJade,l=It.sunY-(o?.sunDrop??0)-.62*((o?.sunScale??.8)/.8),h=o?[Re(new Ve(1.6,.14,1.4),o.top,{p:[0,1.02,0],r:[0,.05,0]}),Re(new Ve(1.36,.02,.05),o.groove,{p:[0,1.1,.56],r:[0,.05,0]}),Re(new Ve(1.36,.02,.05),o.groove,{p:[0,1.1,-.56],r:[0,.05,0]}),Re(new Ve(.05,.02,1.12),o.groove,{p:[.66,1.1,0],r:[0,.05,0]}),Re(new Ve(.05,.02,1.12),o.groove,{p:[-.66,1.1,0],r:[0,.05,0]}),Re(new Ht(.36,.035,4,28),a,{p:[0,1.095,0],r:[Math.PI/2,0,0]}),Re(new Ve(1.52,.1,1.32),o.groove,{p:[0,.94,0],r:[0,.05,0]})]:[Re(new Ve(1.56,.1,1.36),r,{p:[0,1,0],r:[0,.05,0]})],c=[Re(new Ve(1.9,.5,1.6),s,{p:[0,.25,0]}),Re(new Ve(1.5,.5,1.3),t,{p:[0,.72,0],r:[0,.05,0]}),...h,Re(new Ve(1.62,.08,1.42),a,{p:[0,.5,0]}),Re(new Ne(.15,.2,l-1,12),i,{p:[0,1+(l-1)/2,0]}),Re(new Ne(.34,.24,.3,12),a,{p:[0,l+.1,0]}),Re(new Ne(.24,.32,.14,12),n,{p:[0,l-.12,0]}),Re(new Ve(1.45,.09,.09),a,{p:[-.62,It.bannerY+.02,0]})];for(let p=0;p<5;p++){let d=1.35+p*(l-1.6)/4;c.push(Re(new Ne(.21,.21,.11,12),a,{p:[0,d,0]})),p<4&&c.push(Re(new Ve(.08,.3,.04),1276508,{p:[0,d+.5,.18]}))}let u=[Re(new Ne(.62,.62,.16,24),a,{r:[Math.PI/2,0,0]}),Re(new Ne(.4,.4,.2,20),n,{r:[Math.PI/2,0,0]})];for(let p=0;p<12;p++){let d=p/12*Math.PI*2,x=p%2?.34:.5;u.push(Re(new Us(.12,x,4),a,{p:[Math.cos(d)*(.72+x/2),Math.sin(d)*(.72+x/2),0],r:[0,0,d-Math.PI/2]}))}let f={body:aa(c),sun:aa(u)};return gi.set(e,f),f}var ph=null,dh=null,mh=null;function vi(o,e,t){let s=document.createElement("canvas");s.width=o,s.height=e,t(s.getContext("2d"),o,e);let i=new Os(s);return i.colorSpace=ts,i.userData.persistent=!0,i}function gh(){return ph??=vi(64,256,(o,e,t)=>{let s=o.createImageData(e,t);for(let i=0;i<t;i++)for(let a=0;a<e;a++){let n=a/(e-1)-.5,r=i/(t-1),l=Math.max(0,1-Math.abs(n)*2)**1.4*r**.75,h=(i*e+a)*4;s.data[h]=255,s.data[h+1]=222,s.data[h+2]=140,s.data[h+3]=l*255}o.putImageData(s,0,0)})}function vh(){return dh??=vi(128,128,o=>{let e=o.createRadialGradient(64,64,4,64,64,63);e.addColorStop(0,"rgba(255,236,160,1)"),e.addColorStop(.35,"rgba(255,200,80,0.55)"),e.addColorStop(1,"rgba(255,180,60,0)"),o.fillStyle=e,o.fillRect(0,0,128,128)})}function xh(){return mh??=vi(256,256,o=>{o.translate(128,128),o.strokeStyle="rgba(120,255,210,0.95)",o.lineWidth=7,o.beginPath(),o.arc(0,0,112,0,Math.PI*2),o.stroke(),o.lineWidth=3,o.beginPath(),o.arc(0,0,92,0,Math.PI*2),o.stroke(),o.fillStyle="rgba(120,255,210,0.95)";for(let e=0;e<12;e++)o.save(),o.rotate(e/12*Math.PI*2),o.fillRect(-10,-106,20,5),o.fillRect(-10,-106,5,12),o.fillRect(5,-99,5,7),o.restore()})}function Ir({biome:o=null}={}){let e=uh(o),t=fh(e),s=new Fe,i=new Me(t.body,ih());i.castShadow=!0,i.receiveShadow=!0;let a=Be({vertexColors:!0,rim:1,rimColor:16773808,spec:.7,emissive:13134336,emissiveIntensity:.4}),n=It.sunY-(e?.sunDrop??0),r=new Me(t.sun,a);r.position.y=n,r.scale.setScalar(e?.sunScale??.8),r.castShadow=!0;let l=Ur({mode:"hang",w:1.05,h:1,active:1,amp:.08,speed:3.2,sat:e?.banner[0]??1,val:e?.banner[1]??1,dye:e?.dye??null});l.position.set(-.78,It.bannerY,0),s.add(i,r,l),zt(s,2757632,.02);let h=(d,x)=>new gt({map:d,transparent:!0,opacity:x,depthWrite:!1,blending:bt,fog:!1}),c=3.6*(e?.halo??1),u=new Me(new Ze(c,c),h(vh(),.4));u.position.set(0,n,-.45),u.renderOrder=3;let f=new Me(new Ze(3,22),h(gh(),.6));f.position.set(0,11-.2,-.9),f.renderOrder=3;let p=new Me(new Ze(3.2,3.2),h(xh(),.7));p.rotation.x=-Math.PI/2,p.position.y=.04,p.renderOrder=3;for(let d of[u,f,p])d.userData.noOutline=!0,d.castShadow=!1;return s.add(u,f,p),{group:s,banner:l,sun:r,update(d,x=!1){let M=.5+.5*Math.sin(d*2.6);a.emissiveIntensity=.3+M*.3+(x?.3:0),r.rotation.z=d*.6,u.material.opacity=.28+M*.2,u.scale.setScalar(.95+M*.1),f.material.opacity=(x?.9:.55)+M*.2,p.rotation.z=d*.35,p.material.opacity=.45+M*.35}}}var ms=Math.PI*2,na=.09,yh=.075,wh=.022,As=.13,bh=-.28,kt=.5,Eh=.04,Mh=30,Th=.96,xi=.15,jr=.12,Yr=1.2,lo={period:2.4,width:.7,speed:12,pause:4,after:.25},Qe={living:[8015404,12618322,4861466],hemp:[13480570,15259302,10255950],knot:G.woodDark,fibre:15786168,fibreDim:14205068,iron:5985616,rust:9062954,deadWood:9209724,deadDark:6709850,cut:11040842},Sh=o=>o?{N:10,sides:5,step:.25,glint:!1,flutter:!1,branch:!1}:{N:14,sides:6,step:.16,glint:!0,flutter:!0,branch:!0},yi={uGlint:{value:1},uGlintT:{value:0},uGlintCol:{value:new I(G.glyphGlow)},uRopeCol:{value:[...Qe.living,...Qe.hemp,Qe.knot].map(o=>new I(o))}},ia=null;function ra(){if(ia)return ia;let o=Be({rim:.8,spec:.15}),e=o.onBeforeCompile;o.onBeforeCompile=(a,n)=>{e(a,n),Object.assign(a.uniforms,yi);let r=!$e.low;a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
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
  float cyc = mod(uGlintT + fract(vRope.z) * 0.7, ${lo.period.toFixed(2)});
  float d = (vRope.x - (cyc - 0.1) * ${lo.speed.toFixed(1)}) / ${lo.width.toFixed(2)};
  outgoingLight += uGlintCol * exp(-d * d) * uGlint * 0.3 * (1.0 - clamp(vRope.w, 0.0, 1.0));
}
#include <opaque_fragment>`:"#include <opaque_fragment>")},o.customProgramCacheKey=()=>$e.low?"liana-rope-v1-lite":"liana-rope-v1";let t=Be({vertexColors:!0,rim:.55,spec:.1}),s=t.onBeforeCompile;t.onBeforeCompile=(a,n)=>{s(a,n),a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
attribute float aGlow; varying float vGlow;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vGlow = aGlow;`),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
varying float vGlow;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance += diffuseColor.rgb * vGlow * 0.4;`)},t.customProgramCacheKey=()=>$e.low?"liana-anchor-v1-lite":"liana-anchor-v1";let i=Be({vertexColors:!0,side:tt,rim:.35});return ia={rope:o,anchor:t,leaf:i},ia}function kh(o){if(o._lianaGlint)return o._lianaGlint;let e={offUntil:-1,level:1};return o.events?.on?.(ge.LIANA,t=>{t.phase==="launch"&&e.level===1&&(e.offUntil=o.t+lo.pause,e.level=lo.after)}),o._lianaGlint=e,e}function qr(o,e){let t=o.liana;if(!t)return 0;let s=e-o.lianaCatchT,i=0;s>=0&&s<.45&&(i+=.12*(.4+.6*wt(t.catchV/14,0,1))*Math.exp(-12.5*s)*Math.sin(21.1*s)/.468);let a=t.e;if(a.fray){let n=a.fray*(o.game.diff?.frayMul??1);i+=.1*cs(n-.5,n,a.frayT)}return i}var wi=new Xe,co=new ot,Xr=new j,Jr=new j(1,1,1),At=(o,e=0)=>{let t=Math.sin(o*127.1+e*311.7)*43758.5453;return t-Math.floor(t)};function Et(o,e,{pos:t=[0,0,0],dir:s=null,scale:i=null,glow:a=0,moss:n=0,mossCol:r=G.mossJade,jitter:l=.1,seed:h=1,capCol:c=null}={}){let u=o.index?o.toNonIndexed():o;u!==o&&o.dispose(),u.deleteAttribute("uv"),s?co.setFromUnitVectors(new j(0,1,0),Xr.set(...s).normalize()):co.identity(),wi.compose(new j(...t),co,i?new j(...i):Jr);let f=u.attributes.normal.clone();u.applyMatrix4(wi);let p=u.attributes.position.count,d=new Float32Array(p*3),x=new Float32Array(p),M=new I(e),v=new I(r),m=c!=null?new I(c):null,g=new I;for(let y=0;y<p;y++){let w=u.attributes.normal.getY(y),z=1+(At(y,h)-.5)*2*l;g.copy(M).multiplyScalar(z),m&&Math.abs(f.getY(y))>.9&&g.copy(m).multiplyScalar(z),n&&w>.3&&g.lerp(v,Math.min(1,(w-.3)*2.2)*n),d[y*3]=g.r,d[y*3+1]=g.g,d[y*3+2]=g.b,x[y]=a}return u.setAttribute("color",new Ee(d,3)),u.setAttribute("aGlow",new Ee(x,1)),u}function Jt(o,e,t,s,i,a={}){let n=[e[0]-o[0],e[1]-o[1],e[2]-o[2]],r=Math.hypot(...n);return Et(new Ne(s,t,r,a.seg??7,2),i,{...a,pos:[(o[0]+e[0])/2,(o[1]+e[1])/2,(o[2]+e[2])/2],dir:n})}function Zr(o){let e=Le(o,!1);for(let t of o)t.dispose();return e.computeBoundingSphere(),e}function Rh(o,e){let t=o.game,s=t.map,i=Math.floor(o.x),a=o.y,n=!!s?.isSolid?.(i,a+1),r=At(o.x,o.y)<.5?-1:1,l=o.x*.37+o.y,h=[],c=.12,u,f=(v,m,g)=>h.push(Et(new Se(.085,8,6),G.glyphGlow,{pos:[v,m,g],glow:1,jitter:0}));function p(v,m,g,y){let w=new Ht(g,.045,5,12);return w.deleteAttribute("uv"),co.setFromUnitVectors(new j(0,0,1),Xr.set(...m).normalize()),w.applyMatrix4(wi.compose(new j(...v),co,Jr)),Et(w,y,{seed:l})}let d=!n&&t.assets?.has?.(o.fray?"dead_stub":"canopy_limb")?t.assets.clone(o.fray?"dead_stub":"canopy_limb"):null;if(o.fray&&n){u="ring-stone",h.push(Jt([0,1.05,0],[0,.52,.02],.05,.045,Qe.iron,{seed:l,jitter:.15})),h.push(Et(new Ne(.14,.14,.05,8),Qe.iron,{pos:[0,.99,.02],seed:l,jitter:.2}));let v=Et(new Ht(.17,.042,6,14),Qe.iron,{pos:[0,.36,.03],seed:l,jitter:.05});Kr(v,l),h.push(v),h.push(Et(new Se(.095,7,5),Qe.hemp[2],{pos:[0,.19,.03],scale:[1,1.2,1],seed:l})),c=.2}else if(o.fray){u="ring-stub";let v=[.16*r,Math.sin(.2),-Math.cos(.2)],m=[0,.26,.12],g=[m[0]+v[0]*1.3,m[1]+v[1]*1.3,m[2]+v[2]*1.3];d||(h.push(Jt(m,g,.2,.24,Qe.deadWood,{seed:l,jitter:.12,capCol:Qe.deadDark})),h.push(Et(new Us(.13,.3,6),Qe.deadDark,{pos:[m[0]-.05*r,m[1]+.05,m[2]+.1],dir:[.3*r,.4,1],seed:l})),e||h.push(Jt(g,[g[0]+.6*r,g[1]+2.6,g[2]-.6],.16,.06,Qe.deadWood,{seed:l+1,jitter:.12})));let y=p([m[0]+v[0]*.18,m[1]+v[1]*.18,m[2]+v[2]*.18],v,.24,Qe.iron);Kr(y,l),h.push(y),h.push(Et(new Se(.09,7,5),Qe.hemp[2],{pos:[0,.05,.1],scale:[1,1.2,1],seed:l})),c=.08}else if(n){u="knot";let v=new Se(.33,9,7),m=v.attributes.position;for(let g=0;g<m.count;g++){let y=m.getX(g),w=m.getY(g),z=m.getZ(g),E=1+(At(Math.round(y*50)+Math.round(z*50)*.37,Math.round(w*50)+l)-.5)*.3;m.setXYZ(g,y*E,w*E,z*E)}v.computeVertexNormals(),h.push(Et(v,G.rootBrown,{pos:[0,.68,.02],scale:[1,.85,.8],moss:.5,seed:l,jitter:.18}));for(let g=0;g<3;g++){let y=(g-1)*.9+r*.25;h.push(Jt([.12*Math.sin(y),.78,0],[Math.sin(y)*.55,1.12,-.15-.15*g],.07,.035,G.woodDark,{seed:l+g}))}for(let g=0;g<3;g++)h.push(p([0,.14+g*.1,0],[0,1,.15*(g-1)],.1,Qe.living[2]));f(.09*r,.26,.1),c=.42}else{u=o.driven?"rocking":"bough";let v=[.18*r,Math.sin(.21),-Math.cos(.21)],m=[0,.25,.16],g=1.7,y=[m[0]+v[0]*g,m[1]+v[1]*g,m[2]+v[2]*g];if(!d){h.push(Jt(m,y,.25,.3,G.woodDark,{moss:.85,seed:l,jitter:.14,capCol:Qe.cut,seg:8}));for(let w=0;w<2;w++)h.push(Et(new Se(.16,7,5),G.mossJade,{pos:[m[0]+v[0]*(.5+w*.6),m[1]+v[1]*(.5+w*.6)+.24,m[2]+v[2]*(.5+w*.6)],scale:[1.3,.55,1],seed:l+w,jitter:.2}));if(!e){let w=[y[0]+.45*r,y[1]+2.1,y[2]-.5],z=[w[0]+.7*r,w[1]+3.2,w[2]-.5];h.push(Jt(y,w,.26,.17,G.woodDark,{moss:.5,seed:l+2,jitter:.14})),h.push(Et(new Se(.18,7,5),G.woodDark,{pos:w,seed:l})),h.push(Jt(w,z,.17,.07,G.woodDark,{moss:.4,seed:l+3,jitter:.14})),h.push(Jt(w,[w[0]-.9*r,w[1]+1.1,w[2]-.3],.09,.04,G.woodDark,{seed:l+4}))}}h.push(p([m[0]+v[0]*.14,m[1]+v[1]*.14,m[2]+v[2]*.14],v,.29,Qe.living[2])),h.push(p([m[0]+v[0]*.3,m[1]+v[1]*.3,m[2]+v[2]*.3],v,.3,Qe.living[0])),f(.13*r,.02,.24),c=.14}let x=new Me(Zr(h),ra().anchor);x.frustumCulled=!1,x.castShadow=!1,zt(x,G.uiInk,.02);let M=new Fe;if(u==="rocking"){let v=[.18*r*1.7,.25+Math.sin(.21)*1.7,.16-Math.cos(.21)*1.7];M.position.set(...v),x.position.set(-v[0],-v[1],-v[2])}return M.add(x),d&&(d.position.set(0,.2,-.3),d.traverse(v=>{v.isMesh&&(v.castShadow=!1)}),M.add(d)),{obj:M,kind:u,top:c,rocking:u==="rocking"}}function Kr(o,e){let t=o.attributes.color,s=new I(Qe.rust),i=new I;for(let a=0;a<t.count;a++){let n=At(a*.31,e);n<.45&&(i.setRGB(t.getX(a),t.getY(a),t.getZ(a)).lerp(s,.4+n),t.setXYZ(a,i.r,i.g,i.b))}}function _h(o){let e=[Et(new Ne(na*.9,na*.6,kt,6,1),Qe.hemp[0],{pos:[0,-kt/2,0],seed:o,jitter:.12})];for(let i=0;i<5;i++){let a=i/5*ms;e.push(Et(new Us(.022,.2,3),Qe.fibre,{pos:[Math.cos(a)*.04,-kt-.06,Math.sin(a)*.04],dir:[Math.cos(a)*.8,-1,Math.sin(a)*.5],seed:o+i}))}let t=new Me(Zr(e),ra().anchor);t.frustumCulled=!1,zt(t,G.uiInk,.018);let s=new Fe;return s.add(t),s.visible=!1,s}var la=class{constructor(e){this.e=e;let t=e.game;this.low=t.R?.tierName==="low";let s=this.Q=Sh(this.low);this.len=e.len,this.hemp=e.fray>0,this.seed=At(e.x,e.y),this.obj=new Fe,this.obj.position.set(e.x,e.y,0);let i=Rh(e,this.low);this.anchor=i,this.obj.add(i.obj);let a=this.len,n=new Set;for(let m=-i.top;m<a-.18;m+=s.step)n.add(+m.toFixed(4));if(this.hemp){for(let m of[-.14,-.07,-.03,0,.03,.07,.14])n.add(kt+m);this.knots=[.38,.62,.84].map(m=>+(m*a).toFixed(3));for(let m of this.knots)for(let g of[-.07,-.03,0,.03,.07])n.add(+(m+g).toFixed(4))}else this.knots=[];for(let m of[-.18,-.13,-.09,-.05,0,.05,.09,.115,.13])n.add(+(a+m).toFixed(4));this.rs=Float32Array.from([...n].sort((m,g)=>m-g));let r=this.rs.length,l=s.sides+1;this.nR=r,this.nS=l;let h=new je;this.pos=new Float32Array(r*l*3),this.nrm=new Float32Array(r*l*3);let c=new Float32Array(r*l*4),u=[];for(let m=0;m<r;m++){let g=this.rs[m],y=g>a-.07?wt((g-a+.07)/.06,0,1):0;for(let w=0;w<l;w++){let z=(m*l+w)*4;if(c[z]=g,c[z+1]=w/s.sides*ms,c[z+2]=(this.hemp?2:0)+this.seed,c[z+3]=y,m<r-1&&w<s.sides){let E=m*l+w,H=E+l;u.push(E,H,E+1,E+1,H,H+1)}}}h.setAttribute("position",new Ee(this.pos,3).setUsage(Bt)),h.setAttribute("normal",new Ee(this.nrm,3).setUsage(Bt)),h.setAttribute("aRope",new Ee(c,4)),h.setIndex(u),h.boundingSphere=new Ns(new j(0,-a/2,0),a+2),this.geo=h,this.rope=new Me(h,ra().rope),this.rope.frustumCulled=!1,zt(this.rope,G.uiInk,wh),this.rope.children[0].frustumCulled=!1,this.obj.add(this.rope),this.nLeaf=this.hemp?11:(a<=4?4:a<=6?5:6)+3;let f=new je;this.lpos=new Float32Array(this.nLeaf*4*3),this.lnrm=new Float32Array(this.nLeaf*4*3);let p=new Float32Array(this.nLeaf*4*3),d=[],x=new I;this.leaves=[];for(let m=0;m<this.nLeaf;m++){let g;if(this.hemp)g=m<6?{neck:!0,s:kt,a:m/6*ms+this.seed*3,len:.2+At(m,3)*.1,w:.04,down:.35+At(m,4)*.4,col:m%2?Qe.fibre:Qe.fibreDim}:{tip:!0,s:a+.08,a:(m-6)/5*ms,len:.13+At(m,5)*.06,w:.035,down:.8,col:Qe.fibre};else if(m<this.nLeaf-3){let z=this.nLeaf-3,E=z>1?m/(z-1):0;g={s:a*(.36+.52*E)+(At(m,7)-.5)*.2,side:m%2?1:-1,len:.24,w:.13,down:.55,col:m%3===1?G.grassTop:G.mossLime,ph:At(m,9)*ms}}else{let z=m-(this.nLeaf-3);g={tuft:!0,s:a+.06,fan:(z-1)*.72,len:z===1?.34:.28,w:.17,col:z===1?G.grassTop:G.mossLime,ph:At(z,11)*ms}}this.leaves.push(g),x.set(g.col);let y=x.clone().multiplyScalar(.62);for(let z=0;z<4;z++){let E=z===0?y:x;p.set([E.r,E.g,E.b],(m*4+z)*3)}let w=m*4;d.push(w,w+1,w+2,w,w+2,w+3)}f.setAttribute("position",new Ee(this.lpos,3).setUsage(Bt)),f.setAttribute("normal",new Ee(this.lnrm,3).setUsage(Bt)),f.setAttribute("color",new Ee(p,3)),f.setIndex(d),f.boundingSphere=new Ns(new j(0,-a/2,0),a+2),this.leafMesh=new Me(f,ra().leaf),this.leafMesh.frustumCulled=!1,this.obj.add(this.leafMesh),this.hemp&&(this.stub=_h(this.seed),this.obj.add(this.stub),this.stubA=0,this.stubW=0);let M=s.N;this.N=M,this.K=4;let v=()=>new Float32Array(M+1);this.px=v(),this.py=v(),this.pz=v(),this.qx=v(),this.qy=v(),this.qz=v(),this.ns=v(),this.tx=v(),this.ty=v(),this.tz=v(),this.ts=v(),this.mode="free",this.lastT=null,this.snapSeen=!1,this.fallT=0,this.goneK=1,this.restPose(),this.build(0,0)}restPose(){let e=this.e,t=e.th,s=this.N;this.mode="free";for(let i=0;i<=s;i++){let a=i/s*this.len;this.ns[i]=a,this.px[i]=this.qx[i]=a*Math.sin(t),this.py[i]=this.qy[i]=-a*Math.cos(t),this.pz[i]=this.qz[i]=0}this.stubA=0,this.stubW=0,this.snapSeen=!1,this.fallT=0,this.coil=0,this.stub&&(this.stub.visible=!1),this.rope.visible=!0,this.leafMesh.visible=!0,this.goneK=1}resample(e){let t=this.N,s=this.ns,i=[this.tx,this.ty,this.tz];for(let a of[[this.px,this.py,this.pz],[this.qx,this.qy,this.qz]]){for(let n=0;n<=t;n++){let r=e[n],l=0;for(;l<t-1&&s[l+1]<r;)l++;let h=wt((r-s[l])/Math.max(1e-6,s[l+1]-s[l]),0,1);for(let c=0;c<3;c++)i[c][n]=a[c][l]+(a[c][l+1]-a[c][l])*h}for(let n=0;n<3;n++)a[n].set(i[n])}this.ns.set(e)}sync(e,t){let s=this.e;if(this.obj.visible=!s.dormant,s.dormant){this.lastT=null;return}let i=this.lastT==null?0:wt(t-this.lastT,0,1/20);this.lastT==null&&(this.restPose(),s.snapped&&s.uncoilT<0&&(this.snapSeen=!0,this.mode="fall",this.fallT=99,this.goneK=0,this.stub&&(this.stub.visible=!0,this.stubA=s.th))),this.lastT=t;let a=kh(s.game);yi.uGlintT.value=t,yi.uGlint.value=this.Q.glint?s.game.t<a.offUntil?0:a.level:0,this.anchor.rocking&&(this.anchor.obj.rotation.z=.3*(s.pth+(s.th-s.pth)*e)),this.simulate(i,e),this.build(i,t)}simulate(e,t){let s=this.e,i=s.game,a=i.player,n=this.N,r=this.len,l=s.pth+(s.th-s.pth)*t,h=s.loaded&&a?.liana?.e===s;if(s.snapped&&s.uncoilT<0){if(!this.snapSeen){this.snapSeen=!0,this.fallT=0,this.goneK=1;let v=this.ts;for(let m=0;m<=n;m++)v[m]=kt+(r-kt)*m/n;this.resample(v),this.mode="fall",this.stub&&(this.stub.visible=!0,this.stubA=l,this.stubW=16*(Math.sign(s.om||l)||1))}}else s.snapped?(this.mode="uncoil",this.stub&&(this.stub.visible=!1)):(this.snapSeen||this.mode==="uncoil")&&(this.snapSeen=!1,this.restPose());if(this.mode!=="fall"&&this.mode!=="uncoil"){let v=h?"held":"free";if(v!==this.mode){let m=this.ts;if(v==="held"){let g=a.liana.r;for(let y=0;y<=n;y++)m[y]=y<=this.K?g*y/this.K:g+(r-g)*(y-this.K)/(n-this.K)}else for(let g=0;g<=n;g++)m[g]=r*g/n;this.resample(m),this.mode=v}}this.stub?.visible&&(this.stubW+=(-260*(this.stubA-s.th)-11*this.stubW)*e,this.stubA+=this.stubW*e,this.stub.rotation.z=this.stubA);let c=this.px,u=this.py,f=this.pz;if(this.mode==="uncoil"){let v=cs(0,1,wt(s.uncoilT/Z.restoreUncoil,0,1));this.coil=1-v,this.uncoilL=Math.max(.15,v*r),this.uncoilTh=l;for(let m=0;m<=n;m++){let g=r*m/n;this.ns[m]=g,c[m]=this.qx[m]=g*Math.sin(l),u[m]=this.qy[m]=-g*Math.cos(l),f[m]=this.qz[m]=0}return}if(this.coil=0,e<=0)return;let p=Math.pow(Th,e*60),d=-Mh*e*e,x=1;if(this.hemp&&h){let v=s.fray*(i.diff?.frayMul??1);x+=.15/r*cs(v-.5,v,s.frayT)}if(this.mode==="held"){let v=a.liana,m=v.r,g=this.K,y=i.hero?.root?.position,w=y?y.x-s.x:m*Math.sin(l),z=y?y.y+Z.handY-s.y:-m*Math.cos(l),E=Math.hypot(w,z);for(let W=0;W<=g;W++){let N=W/g;this.ns[W]=m*N,c[W]=this.qx[W]=w*N,u[W]=this.qy[W]=z*N-Eh*Math.sin(Math.PI*N)*Math.min(1,E/2),f[W]=this.qz[W]=0}let H=n-g,D=(r-m)*x/H;for(let W=g+1;W<=n;W++){this.ns[W]=m+(r-m)*(W-g)/H;let N=(c[W]-this.qx[W])*p,ae=(u[W]-this.qy[W])*p;this.qx[W]=c[W],this.qy[W]=u[W],this.qz[W]=f[W],c[W]+=N,u[W]+=ae+d}let L=w/(E||1),k=z/(E||1);for(let W=0;W<3;W++){for(let N=g+1;N<=n;N++){let ae=(this.ns[N]-m)*x;c[N]+=(w+L*ae-c[N])*jr,u[N]+=(z+k*ae-u[N])*jr}for(let N=g+1;N<=n;N++)this.constrain(N-1,N,D,0);for(let N=g+1;N<=n;N++)f[N]=bh*cs(0,.2,this.ns[N]-m)}return}if(this.mode==="free"){let v=r/n;for(let y=1;y<=n;y++){let w=(c[y]-this.qx[y])*p,z=(u[y]-this.qy[y])*p,E=(f[y]-this.qz[y])*p;this.qx[y]=c[y],this.qy[y]=u[y],this.qz[y]=f[y],c[y]+=w,u[y]+=z+d,f[y]+=E}c[0]=u[0]=f[0]=0;let m=Math.sin(l),g=Math.cos(l);for(let y=0;y<3;y++){for(let w=1;w<=n;w++){let z=this.ns[w];c[w]+=(z*m-c[w])*xi,u[w]+=(-z*g-u[w])*xi,f[w]+=(0-f[w])*xi}for(let w=1;w<=n;w++)this.constrain(w-1,w,v,0)}return}this.fallT+=e;let M=(r-kt)/n;for(let v=0;v<=n;v++){let m=(c[v]-this.qx[v])*p,g=(u[v]-this.qy[v])*p;this.qx[v]=c[v],this.qy[v]=u[v],this.qz[v]=f[v],c[v]+=m,u[v]+=g+d*1.3,f[v]+=(-.2-f[v])*.1}for(let v=0;v<3;v++)for(let m=1;m<=n;m++)this.constrain(m-1,m,M,.5);this.goneK=1-cs(Yr,Yr+.25,this.fallT)}constrain(e,t,s,i){let a=this.px,n=this.py,r=this.pz,l=a[t]-a[e],h=n[t]-n[e],c=r[t]-r[e],u=Math.hypot(l,h,c)||1e-6,f=(u-s)/u;a[e]+=l*f*i,n[e]+=h*f*i,r[e]+=c*f*i,a[t]-=l*f*(1-i),n[t]-=h*f*(1-i),r[t]-=c*f*(1-i)}radius(e,t,s){let i=this.len,a=na+(yh-na)*wt(e/i,0,1);if(this.hemp){let r=(e-kt)/.06;a*=1-(1-t)*Math.exp(-r*r);for(let l of this.knots){let h=(e-l)/.035;a*=1+.55*Math.exp(-h*h)}}let n=e-i;if(n>-As){let r=(1+1.6*s)*Math.sqrt(Math.max(0,As*As-n*n));a=n>0?r:Math.max(a,r)}return a}evalSpine(e,t){let s=this.N,i=this.ns,a=this.px,n=this.py,r=this.pz,l=0;if(e<=i[0])l=0;else if(e>=i[s])l=s-1;else for(;l<s-1&&i[l+1]<e;)l++;let h=i[l],c=i[l+1],u=Math.max(1e-6,c-h),f=(e-h)/u,p=Math.max(0,l-1),d=Math.min(s,l+2),x=Math.max(1e-6,i[l+1]-i[p]),M=Math.max(1e-6,i[d]-i[l]),v=t;for(let g=0;g<3;g++){let y=g===0?a:g===1?n:r,w=y[l],z=y[l+1],E=(y[l+1]-y[p])/x*u,H=(y[d]-y[l])/M*u;if(f<0||f>1){let D=f<0?E:H,L=f<0?w:z,k=f<0?f:f-1;v[g]=L+D*k,v[g+3]=D}else{let D=f*f,L=D*f;v[g]=(2*L-3*D+1)*w+(L-2*D+f)*E+(-2*L+3*D)*z+(L-D)*H,v[g+3]=(6*D-6*f)*w+(3*D-4*f+1)*E+(-6*D+6*f)*z+(3*D-2*f)*H}}let m=Math.hypot(v[3],v[4],v[5])||1;return v[3]/=m,v[4]/=m,v[5]/=m,v}build(e,t){let s=this.e,i=s.game,a=this.Q,n=this.nR,r=this.nS,l=this.pos,h=this.nrm,c=this.len,u=this.mode==="fall",f=this.coil??0,p=this.hemp?s.fray*(i.diff?.frayMul??1):1,d=this.hemp?wt(s.frayT/p,0,1):0,x=.55-.3*d,M=u?this.goneK:1;this.rope.visible=M>.001;let v=$r;for(let m=0;m<n;m++){let g=this.rs[m];if(u&&g<kt&&(g=kt),this.mode==="uncoil"){let J=Math.sin(this.uncoilTh),ue=-Math.cos(this.uncoilTh),ne=g-c,de=1+1.6*f,ye=ne>=-As?this.uncoilL+ne*de:Math.min(g,this.uncoilL-As*de);v[0]=ye*J,v[1]=ye*ue,v[2]=0,v[3]=J,v[4]=ue,v[5]=0}else this.evalSpine(g,v);let y=v[3],w=v[4],z=v[5],E=-z*y,H=-z*w,D=1-z*z,L=Math.hypot(E,H,D)||1;E/=L,H/=L,D/=L;let k=w*D-z*H,W=z*E-y*D,N=y*H-w*E,ae=this.radius(this.rs[m],x,f)*M,ie=this.rs[m]-c,C=As,U=ie>-.02&&ie<C+1e-4,F=U?wt(ie/C,-1,1):0,ee=Math.sqrt(1-F*F);for(let J=0;J<r;J++){let ue=J/a.sides*ms,ne=Math.cos(ue),de=Math.sin(ue),ye=-ne*E+de*k,R=-ne*H+de*W,P=-ne*D+de*N,Y=(m*r+J)*3;l[Y]=v[0]+ye*ae,l[Y+1]=v[1]+R*ae,l[Y+2]=v[2]+P*ae,U&&(ye=ye*ee+y*F,R=R*ee+w*F,P=P*ee+z*F),h[Y]=ye,h[Y+1]=R,h[Y+2]=P}}this.geo.attributes.position.needsUpdate=!0,this.geo.attributes.normal.needsUpdate=!0,this.buildLeaves(e,t,d,u,M)}buildLeaves(e,t,s,i,a){let n=this.e,r=this.lpos,l=this.lnrm,h=$r,c=this.len,u=Math.min(1.5,Math.abs(n.om)*c*.12);this.leafMesh.visible=a>.001&&this.mode!=="uncoil";for(let p=0;p<this.nLeaf;p++){let d=this.leaves[p],x=p*12,M=d.s;i&&d.neck&&(M=kt),this.evalSpine(Math.min(M,c+.12),h);let v=h[3],m=h[4],g=h[5],y=-g*v,w=-g*m,z=1-g*g,E=Math.hypot(y,w,z)||1;y/=E,w/=E,z/=E;let H=m*z-g*w,D=g*y-v*z,L=v*w-m*y,k,W,N,ae,ie,C,U=d.len*a,F=d.w*a,ee=.03,J=!1;if(this.hemp)if(d.neck){J=!i&&s>(1+p%6)/7.5;let T=Math.cos(d.a),b=Math.sin(d.a),S=i?-1:1;k=T*H+b*y*.6+v*d.down*S,W=T*D+b*w*.6+m*d.down*S,N=T*L+b*z*.6+g*d.down*S}else{let T=Math.cos(d.a),b=Math.sin(d.a);k=v*d.down+T*H*.6+b*y*.4,W=m*d.down+T*D*.6+b*w*.4,N=g*d.down+T*L*.6+b*z*.4}else if(d.tuft){let T=d.fan+(this.Q.flutter?Math.sin(t*7+d.ph)*.08*(.3+u):0);k=v*Math.cos(T)+H*Math.sin(T)+y*.15,W=m*Math.cos(T)+D*Math.sin(T)+w*.15,N=g*Math.cos(T)+L*Math.sin(T)+z*.15}else{let T=this.Q.flutter?Math.sin(t*(6+5*u)+d.ph)*(.15+.45*u):0,b=Math.cos(T),S=Math.sin(T),A=H*b+y*S,_=D*b+w*S,B=L*b+z*S;k=A*d.side*.8+v*d.down+y*.25,W=_*d.side*.8+m*d.down+w*.25,N=B*d.side*.8+g*d.down+z*.25}let ue=Math.hypot(k,W,N)||1;k/=ue,W/=ue,N/=ue,ae=W*z-N*w,ie=N*y-k*z,C=k*w-W*y;let ne=Math.hypot(ae,ie,C)||1;ae/=ne,ie/=ne,C/=ne;let de=this.hemp&&!d.neck?.02:.06,ye=this.mode==="held"&&M>this.ns[this.K]-.05?-.14:0,R=h[0]+k*de,P=h[1]+W*de,Y=h[2]+N*de+(d.tuft?.03:.02)+ye;if(J||U<.001){for(let T=0;T<4;T++)r[x+T*3]=R,r[x+T*3+1]=P,r[x+T*3+2]=Y;continue}let $=R+k*U*.42,he=P+W*U*.42,re=Y+N*U*.42;r[x]=R,r[x+1]=P,r[x+2]=Y,r[x+3]=$-ae*F*.5,r[x+4]=he-ie*F*.5,r[x+5]=re-C*F*.5+ee,r[x+6]=R+k*U,r[x+7]=P+W*U,r[x+8]=Y+N*U,r[x+9]=$+ae*F*.5,r[x+10]=he+ie*F*.5,r[x+11]=re+C*F*.5+ee;for(let T=0;T<4;T++)l[x+T*3]=y,l[x+T*3+1]=w,l[x+T*3+2]=z}let f=this.leafMesh.geometry.attributes;f.position.needsUpdate=!0,f.normal.needsUpdate=!0}dispose(){this.geo.dispose(),this.leafMesh.geometry.dispose(),this.anchor.obj.traverse(e=>{e.isMesh&&!e.userData.isOutline&&e.geometry.dispose()}),this.stub?.traverse(e=>{e.isMesh&&!e.userData.isOutline&&e.geometry.dispose()})}},$r=new Float64Array(6);var gs=Math.PI*2,bi=1e-9,ca=class{constructor(e,t){this.game=e,this.cfg=t,this.isLiana=!0,this.dead=!1,this.id=`${t.x},${t.y}`,this.len=t.len,this.x=this.px=t.x+.5,this.y=this.py=t.y,this.sway=(t.sway??Z.swayDefault)*Pt,this.driven=(t.swing??0)>0,this.A=Math.min(t.swing??0,Z.swingMax)*Pt,this.period=wt(t.period||Math.round(Hr(t.len)/.05)*.05,Z.periodMin,Z.periodMax),this.W=gs/this.period,this.phase=t.phase??0,this.fray=(t.fray??0)>0?Math.max(Z.frayMin,t.fray):0,this.pumpMax=Math.min(t.pumpMax||Z.thetaMax,Z.thetaMax),this.seed=(t.x*.37+t.y*.11)%1*gs,this.thf=0,this.wf=0,this.loaded=!1,this.frayT=0,this.frayAcc=0,this.snapped=!1,this.sinceSnap=0,this.uncoilT=-1,this.held=!1,this.lastW=0,this.th=this.angleAt(e.t),this.pth=this.th,this.om=this.angVelAt(e.t),this.dormant=!1,this.buildVisual()}get rider(){return this.loaded?this.game.player:null}angleAt(e){return this.driven?this.A*Math.sin(gs*(e/this.period+this.phase)):this.sway*Math.sin(gs*e/Z.swayPeriod+this.seed)}angVelAt(e){return this.driven?this.A*this.W*Math.cos(gs*(e/this.period+this.phase)):this.sway*(gs/Z.swayPeriod)*Math.cos(gs*e/Z.swayPeriod+this.seed)}angleNow(){return this.th}get aabb(){let e=Math.sin(this.th)*this.len;return{x0:Math.min(this.x,this.x+e)-.1,x1:Math.max(this.x,this.x+e)+.1,y0:this.y-this.len,y1:this.y}}step(e){let t=this.game,s=t.player,i=t.t;this.pth=this.th;let a=t.camera;if(this.dormant=!!a&&Math.abs(this.x-a.focus.x)>a.halfW+this.len+3,this.loaded){let n=s?.liana;if(n&&n.e===this){this.th=n.th,this.om=n.w,this.creak(n.w,n.amp),this.fray&&this.tear(e,s);return}this.loaded=!1}if(this.snapped&&(this.sinceSnap+=e,this.uncoilT>=0?(this.uncoilT+=e,this.uncoilT>=Z.restoreUncoil-bi&&(this.snapped=!1,this.uncoilT=-1)):!this.held&&this.sinceSnap>=Z.restoreAfter-bi&&s&&s.grounded&&!s.dead&&(this.uncoilT=0,this.frayT=0,this.frayAcc=0,this.thf=this.wf=0,t.events.emit(ge.LIANA,{x:this.x,y:this.y,phase:"restore",id:this.id}))),!this.driven&&(this.thf!==0||this.wf!==0)){let n=Z.freeLenK*this.len;this.wf+=(-(Z.g/n)*Math.sin(this.thf)-Z.freeDamp*this.wf)*e,this.thf+=this.wf*e,Math.abs(this.thf)<1e-4&&Math.abs(this.wf)<.001&&(this.thf=this.wf=0)}this.th=this.thf+this.angleAt(i),this.om=this.wf+this.angVelAt(i),this.driven&&!this.dormant&&this.creak(this.om,this.A)}tear(e,t){let s=this.fray*(this.game.diff?.frayMul??1);this.frayT+=e;let i=Math.min(1,this.frayT/s);if(this.frayAcc+=(i<.6?3:3+9*(i-.6)/.4)*e,this.frayAcc>=1){this.frayAcc-=1;let a=this.x+.5*Math.sin(this.th),n=this.y-.5*Math.cos(this.th);this.game.events.emit(ge.LIANA,{x:a,y:n,phase:"fray",id:this.id,fray01:i,nx:a,ny:n})}this.frayT>=s-bi&&this.snap(t)}snap(e){this.snapped=!0,this.sinceSnap=0,this.uncoilT=-1,this.loaded=!1,this.thf=this.wf=0,this.game.events.emit(ge.LIANA,{x:this.x,y:this.y-.5,phase:"snap",id:this.id,ax:this.x,ay:this.y}),e?.onLianaSnap?.(this)}setMode(e){e==="coiled"?(this.loaded&&this.game.player?.onLianaSnap?.(this),this.snapped=!0,this.held=!0,this.sinceSnap=0,this.uncoilT=-1,this.loaded=!1,this.thf=this.wf=0):e==="snapped"?(this.snapped||this.snap(this.loaded?this.game.player:null),this.held=!0):(this.held=!1,this.snapped&&this.uncoilT<0&&(this.uncoilT=0,this.frayT=0,this.frayAcc=0,this.thf=this.wf=0,this.game.events.emit(ge.LIANA,{x:this.x,y:this.y,phase:"restore",id:this.id})))}creak(e,t){this.lastW&&e&&Math.sign(e)!==Math.sign(this.lastW)&&t>20*Pt&&!this.dormant&&this.game.events.emit(ge.LIANA,{x:this.x,y:this.y,phase:"creak",id:this.id,amp:t/Pt}),this.lastW=e}onRelease(e,t){this.loaded=!1,!(this.driven||this.snapped)&&(this.thf=e-this.angleAt(this.game.t),this.wf=.6*t)}reset(){this.loaded=!1,this.snapped=!1,this.sinceSnap=0,this.uncoilT=-1,this.frayT=0,this.frayAcc=0,this.thf=this.wf=0,this.lastW=0,this.th=this.pth=this.angleAt(this.game.t),this.om=this.angVelAt(this.game.t)}buildVisual(){this.vis=new la(this),this.obj=this.vis.obj}sync(e,t){this.vis.sync(e,t??this.game.t)}remove(){this.dead=!0,this.obj.parent?.remove(this.obj)}};var Ch=(o,e)=>o.x0<e.x1&&o.x1>e.x0&&o.y0<e.y1&&o.y1>e.y0,zs=class{constructor(e,t,s){this.game=e,this.x=t,this.y=s,this.px=t,this.py=s,this.dead=!1,this.obj=new Fe,this.w=.8,this.h=.8}get aabb(){return{x0:this.x-this.w/2,x1:this.x+this.w/2,y0:this.y,y1:this.y+this.h}}step(){}sync(e){this.obj.position.set(be.lerp(this.px,this.x,e),be.lerp(this.py,this.y,e),0)}remove(){this.dead=!0,this.obj.parent?.remove(this.obj)}},Ah={causeway:{scale:.85,ink:.022},sanctum:{scale:.85,ink:.022}};function Hh(o){if(o.coinBatch)return o.coinBatch;let e=new no({shadows:o.R?.tierName!=="low"}),t=Ah[o.level?.def?.biome];t&&(e.scale=t.scale,e.hull.material.uniforms.uThickness.value=t.ink),o.coinBatch=e,o.scene.add(e.group);let s=()=>{let i=o.camera,a=i.cam.position.x,n=(i.halfW||9)+2;e.update(a-n,a+n)};return o.updaters?o.updaters.push(s):e.update(),e}var Ls=class extends zs{constructor(e,t){super(e,t.x,t.y+.2),this.w=.6,this.h=.7,this.popT=-1,this.t=0,this.phase=(t.x*.37+t.y*.61)%6.283,this.transient=!!t.transient,Hh(e).add(this)}pose(e){let t=this.t,s=this.obj.position;return e.x=s.x,e.z=0,e.s=.9,e.y=s.y+.35+Math.sin(t*2.5+this.phase)*.054,e.rot=this.popT>=0?t*25:t*3.2+this.phase,e}step(e){if(this.popT>=0){this.popT+=e,this.y+=e*9*(1-this.popT*2.5),this.popT>.38&&this.remove();return}Ch(this.aabb,this.game.player.aabb)&&this.collect()}collect(){this.game.collectCoin(this.x,this.y+.35),this.remove()}pop(){this.popT=0}sync(e,t){super.sync(e),this.t=t}},uo=class extends zs{constructor(e,t){super(e,t.x,t.y),this.w=1,this.h=2.4,this.active=!1,this.actK=0,this.actT=0,this.totem=Vr(),this.totem.group.position.z=-.75,this.obj.add(this.totem.group)}step(){let e=this.game.player;!this.active&&!e.dead&&e.x>=this.x-.3&&e.y<this.y+12&&(this.active=!0,this.actT=this.game.t,this.x>=this.game.checkpoint.x-.5&&this.game.setCheckpoint(this.x,this.y))}sync(e,t){super.sync(e);let s=this.active?Math.min(1,Math.max(0,(t-this.actT)/.7)):0;s!==this.actK&&(this.actK=s,this.totem.setActive(s*s*(3-2*s))),this.totem.update(t,s)}},Zt=class extends zs{constructor(e,t){super(e,t.x,t.y),this.w=.8,this.h=It.sunY+.9,this.taken=!1,this.totem=Ir({biome:e.level?.def?.biome}),this.banner=this.totem.banner,this.obj.add(this.totem.group)}step(e){if(this.taken){this.banner.position.y=Math.max(1.9,this.banner.position.y-e*5);return}let t=this.game.player;if(t.x+q.width/2>this.x-.2&&t.y>this.y-1){this.taken=!0;let s=be.clamp((t.y-this.y)/It.grab,0,1);this.game.reachGoal(this,s)}}sync(e,t){super.sync(e),this.totem.update(t,this.taken),this.banner.rotation.y=Math.sin(t*1.3)*.12}},ho=class extends zs{constructor(e,t,s="up"){super(e,t.x,t.y);let i=new Fe,a=e.level?.def?.biome;this.carved=a==="causeway"||a==="sanctum";let n=s==="right"?-Math.PI/2:s==="down"?Math.PI:0,r=()=>{let f=new Wt;return f.moveTo(0,.36),f.lineTo(.3,.02),f.lineTo(.11,.02),f.lineTo(.11,-.34),f.lineTo(-.11,-.34),f.lineTo(-.11,.02),f.lineTo(-.3,.02),f.closePath(),new $t(f)},l=this.carved?[Hs(r(),9406586,{p:[0,.8,.143],r:[0,0,n],s:[1.36,1.3,1]}),Hs(r(),1182986,{p:[0,.8,.147],r:[0,0,n],s:[1.2,1.16,1]})]:[],h=new Me(Gh([Hs(new Ve(1.05,1.3,.28),G.stoneLight,{p:[0,.8,0],r:[0,0,.03]}),Hs(new Ve(1.2,.18,.4),G.stoneDark,{p:[0,.09,0]}),Hs(new Ve(1.12,.12,.34),this.carved?4612159:G.mossJade,{p:[.02,1.49,0],r:[0,0,.03]}),Hs(new Se(.2,6,4),this.carved?5663546:G.mossLime,{p:[-.35,1.5,.08],s:[1.3,.5,1]}),...l]),Bh());h.material=Ss(h.material,"tablet"),h.castShadow=!0,h.receiveShadow=!0,zt(h,1971212,.018);let c=new Wt;c.moveTo(0,.36),c.lineTo(.3,.02),c.lineTo(.11,.02),c.lineTo(.11,-.34),c.lineTo(-.11,-.34),c.lineTo(-.11,.02),c.lineTo(-.3,.02),c.closePath(),this.arrowMat=new gt({color:G.glyphGlow});let u=new Me(new $t(c),this.arrowMat);u.position.set(0,.8,this.carved?.152:.15),s==="right"?u.rotation.z=-Math.PI/2:s==="down"&&(u.rotation.z=Math.PI),u.userData.noOutline=!0,this.arrow=u,i.add(h,u),i.position.z=-1,i.rotation.y=.12,this.obj.add(i)}sync(e,t){super.sync(e);let s=.5+.5*Math.sin(t*4);this.arrow.scale.setScalar(this.carved?.9+s*.05:.92+s*.14),this.arrowMat.color.setHex(G.glyphGlow).multiplyScalar(this.carved?.42+s*.2:.75+s*.5)}};function e0(o,e){switch(e.ch){case"A":return new ho(o,e,"up");case">":return new ho(o,e,"right");case"V":return new ho(o,e,"down");case"L":{let t=o.level?.def?.lianas?.find(s=>s.x===e.tx&&s.y===e.ty);return t?new ca(o,t):null}default:return null}}var Qr=new Xe,zh=new ot,Lh=new mt,Ph=new j,Dh=new j,ha=new I;function Hs(o,e,{p:t=[0,0,0],r:s=[0,0,0],s:i=[1,1,1]}={}){let a=o.index?o.toNonIndexed():o;if(a!==o&&o.dispose(),a.deleteAttribute("uv"),Qr.compose(Ph.set(t[0],t[1],t[2]),zh.setFromEuler(Lh.set(s[0],s[1],s[2])),Dh.set(i[0],i[1],i[2])),a.applyMatrix4(Qr),i[0]*i[1]*i[2]<0){let l=a.attributes.position,h=a.attributes.normal;for(let c=0;c<l.count;c+=3)for(let u of[l,h])for(let f=0;f<3;f++){let p=u.getComponent(c+1,f);u.setComponent(c+1,f,u.getComponent(c+2,f)),u.setComponent(c+2,f,p)}}let n=a.attributes.position.count,r=new Float32Array(n*3);ha.set(e);for(let l=0;l<n;l++)r[l*3]=ha.r,r[l*3+1]=ha.g,r[l*3+2]=ha.b;return a.setAttribute("color",new Ee(r,3)),a}function Gh(o){let e=Le(o,!1);for(let t of o)t.dispose();return e.computeBoundingSphere(),e}var Fh=null;function Bh(o=!1){return o?Be({vertexColors:!0,rim:.7,spec:.25}):Fh??=Be({vertexColors:!0,rim:.6,spec:.2})}var t0=1/120,Wh=Object.freeze({axisX:()=>0,held:()=>!1,pressed:()=>!1}),Nh=Object.freeze({preset:"explorer",gameSpeed:1,timer:!1,timeLimit:null,maxHearts:3,heartsMode:!0,heartRegenDelay:10,oneHit:!1,invincible:!1,hurtInvulnMul:1.25,pitRescue:!0,pitRescueY:-2,pitRescueHeartCost:0,rescueDuration:1,rescueInvuln:1.5,lives:5,infiniteLives:!0,enemySpeedMul:.8,enemySightMul:.8,enemyTelegraphMul:1.35,enemyHpBonus:0,coyoteMul:1.5,bufferMul:1.4,lianaGrabMul:1.25,frayMul:1.35,crumbleMul:1.35,checkpoints:"all",extraHazards:!1,scoreMul:1,helpOffers:!1,respawnPower:!1,mercyPowerAfterDeaths:null,guideTrail:!1});function Oh(o,e,t,s=.31){let i=Math.floor(t-.01),a=Math.floor(t+.01),n=l=>o.isSolid(l,i)&&!o.isCrumble?.(l,i)||o.isOneWay(l,i);if(!n(Math.floor(e-s))||!n(Math.floor(e+s)))return!1;let r=Math.floor(e);for(let l=0;l<2;l++){if(o.isSolid(r,a+l))return!1;for(let h=-1;h<=1;h++)if(o.isHazard(r+h,a+l)||o.isHazard(r+h,i))return!1}return!0}var ua=class{constructor({renderer:e,R:t,input:s,fx:i,makeHero:a}){this.renderer=e,this.R=t,this.input=s,this.fx=i,this.makeHero=a,this.diff=Nh,this.events=new _o,this.scene=new Ui,this.camera=new ea(16/9),this.entities=[],this.t=0,this.state="play",this.cutscene=!1,this.stats={coins:0,coinsLevel:0,hearts:3,maxHearts:3,rescues:0,elapsed:0,falls:0}}async load(e){this.level=nn(e),this.map=this.level.map,this.stats.hearts=this.stats.maxHearts=this.diff.maxHearts;let t=new Set((e.props??[]).map(a=>a.name).filter(a=>No.includes(a)&&a!=="temple_stepped"));e.map.some(a=>a.includes("="))&&t.add("rope_bridge_segment"),await Ya([...t]),this.assets={has:a=>ns(a),clone:a=>Qs(a)};let s=await Cr(this,this.level,{tier:this.R.tierName});this.updaters=s.updaters;let i=this.level.start;this.checkpoint={x:i.x,y:i.y},this.safeGround={x:i.x,y:i.y},this.safeT=0,this.player=new so(this,i.x,i.y),this.hero=await this.makeHero(),this.heroShadow=Nr(1),this.scene.add(this.heroShadow);for(let a of this.level.spawns){let n=null;switch(a.ch){case"o":n=new Ls(this,a);break;case"K":n=new uo(this,a);break;case"G":n=new Zt(this,a);break;default:n=e0(this,a)}n&&this.addEntity(n)}for(let a of this.entities)a.spawnAt={x:a.x,y:a.y},a instanceof Zt&&(a.bannerY0=a.banner.position.y);this.allEntities=[...this.entities],this.lianas=this.entities.filter(a=>a.isLiana),this.coinCount=this.entities.filter(a=>a instanceof Ls).length,this.camera.snap(this.player,this.level),this.wireEvents(),this.fx?.attach?.(this),this.R.setupPost?.(this.scene,this.camera.cam),this.events.emit(ge.LEVEL_START,{id:e.id,name:e.name})}addEntity(e){this.entities.push(e),this.scene.add(e.obj)}wireEvents(){let e=this.events;e.on(ge.DIE,t=>this.onDeath(t)),e.on(ge.SHAKE,t=>this.camera.shake(t.amount??.2)),e.on(ge.RESPAWN,()=>{for(let t of this.lianas??[])t.reset()})}collectCoin(e,t,s=!1){this.stats.coins++,this.stats.coinsLevel++,this.events.emit(ge.COIN,{x:e,y:t,total:this.stats.coins,fromBlock:s})}loseHeart(){this.stats.hearts--,this.events.emit(ge.HEARTS,{hearts:this.stats.hearts,max:this.stats.maxHearts,delta:-1})}addScore(){}stomp(){}onHeadBump(e,t){this.events.emit(ge.BLOCK_HIT,{x:e+.5,y:t,content:"solid"})}setCheckpoint(e,t){this.checkpoint={x:e,y:t},this.safeGround={x:e,y:t},this.events.emit(ge.CHECKPOINT,{x:e,y:t})}restorePower(){return!1}reachGoal(e,t){this.player.liana&&this.player.leaveLiana("goal"),this.state="clear";let s=this.player;this.events.emit(ge.GOAL,{x:e.x,y:s.y,height01:t,goalY:e.y}),this.clearT=0,this.goal=e,this.slideV=Math.min(0,s.vy)}onDeath(e){this.state="dead",this.deadT=0,this.player.vy=14,this.deathCause=e?.cause,this.respawnDelay=this.deathCause==="pit"||this.deathCause==="water"?.9:1.4}respawn(){let e=this.player;e.resetMotion?.(),e.x=e.px=this.checkpoint.x,e.y=e.py=this.checkpoint.y+.01,e.vx=e.vy=0,e.dead=!1,e.power=0,e.invulnT=1,this.stats.hearts=this.diff.maxHearts,this.safeGround={...this.checkpoint},this.camera.snap(e,this.level),this.state="play",this.events.emit(ge.RESPAWN,{x:e.x,y:e.y})}resetLevel(){let e=this.level.start;for(let t of this.allEntities)t.x=t.px=t.spawnAt.x,t.y=t.py=t.spawnAt.y,t instanceof Ls?(t.dead=!1,t.popT=-1,t.obj.parent||this.scene.add(t.obj)):t instanceof uo?t.active=!1:t instanceof Zt?(t.taken=!1,t.banner.position.y=t.bannerY0):t.isLiana&&t.reset();this.entities=[...this.allEntities],Object.assign(this.stats,{coins:0,coinsLevel:0,hearts:this.diff.maxHearts,rescues:0,elapsed:0,falls:0}),this.state="play",this.goal=null,this.clearT=0,this.clearStillT=null,this.victoryT=null,this.clearedEmitted=!1,this.rescueTo=null,this.checkpoint={x:e.x,y:e.y},this.safeGround={x:e.x,y:e.y},this.safeT=0,this.player=new so(this,e.x,e.y),this.hero.resetSecondary?.(),this.fx&&(this.fx.n=0),this.camera.snap(this.player,this.level)}finishAtEdge(){let e=this.allEntities.find(a=>a instanceof Zt),t=this.player;t.liana&&t.leaveLiana("goal"),t.resetMotion?.(),e&&(e.taken=!0,this.goal=e);let s=this.level.def.clearStopX??e?.x??t.x,i=e?.y??t.y;t.x=t.px=s,t.y=t.py=i,t.vx=t.vy=0,t.grounded=!0,t.facing=1,t.dead=!1,this.state="clear",this.clearT=2,this.clearStillT=2,this.victoryT=2,this.clearedEmitted=!0,this.camera.snap(t,this.level);for(let a of this.lianas)a.step(1/120)}isTempStone(){return!1}isDeadEnd(){return!1}trackSafeGround(e){let t=this.player;this.safeT=t.grounded?this.safeT+e:0,!(this.safeT<.15||!Oh(this.map,t.x,t.y))&&(this.safeGround.x=t.x,this.safeGround.y=t.y)}startRescue(e,t=null){if(!this.diff.pitRescue&&!t?.to||this.state!=="play")return!1;this.state="rescue",this.rescueT=0,this.rescueFrom={x:e.x,y:e.y},t?.to&&(this.rescueTo=t.to),e.resetMotion?.(),e.dead=!1;let s=this.rescueTo??this.safeGround;return this.stats.falls++,this.events.emit(ge.RESCUE,{phase:"start",x:s.x,y:s.y,fromX:e.x,fromY:e.y}),!0}stepRescue(e){let t=this.player,s=this.diff,i=this.rescueFrom,a=this.rescueTo??this.safeGround;this.rescueT+=e;let n=Math.min(1,this.rescueT/s.rescueDuration),r=n*n*(3-2*n);t.px=t.x,t.py=t.y,t.x=i.x+(a.x-i.x)*r,t.y=i.y+(a.y+.4-i.y)*r+Math.sin(r*Math.PI)*2.5,t.vx=(t.x-t.px)/e,t.vy=(t.y-t.py)/e,Math.abs(a.x-i.x)>.05&&(t.facing=Math.sign(a.x-i.x)),t.grounded=!1,!(n<1)&&(t.x=t.px=a.x,t.y=t.py=a.y,t.vx=t.vy=0,t.grounded=!0,t.invulnT=s.rescueInvuln,this.rescueTo=null,this.stats.rescues++,this.state="play",this.events.emit(ge.RESCUE,{phase:"end",x:a.x,y:a.y}))}step(e){for(let t of this.entities)t.px=t.x,t.py=t.y;if(this.t+=e,this.state==="play"){if(this.player.step(e,this.cutscene?Wh:this.input),this.state==="rescue"){this.camera.update(e,this.player,this.level),this.fx?.step?.(e);return}for(let t of this.entities)t.dead||t.step(e);this.entities.some(t=>t.dead)&&(this.entities=this.entities.filter(t=>!t.dead)),this.stats.elapsed+=e,this.trackSafeGround(e)}else if(this.state==="rescue")this.stepRescue(e);else if(this.state==="dead"){this.deadT+=e;let t=this.player;this.deadT>.35&&(t.vy-=40*e,t.y+=t.vy*e),this.deadT>(this.respawnDelay??1.4)&&this.respawn()}else if(this.state==="clear"){this.clearT+=e;let t=this.player,s=this.goal;if(t.px=t.x,t.py=t.y,this.clearT<1.2){let i=s.x-.45-t.x;t.x+=Math.abs(i)<.005?i:i*(1-Math.exp(-e/.04));let a=s.y+It.grab+.3,n=t.y>a?16:7;this.slideV=Math.max(-n,(this.slideV??0)-e*(t.y>a?60:40)),t.y=Math.max(s.y,t.y+this.slideV*e),t.vx=0,t.vy=0,t.grounded=t.y<=s.y+.01}else{let i=this.level.def.clearStopX??1/0;t.vx=t.x<i-.02?Math.min(4.2,(i-t.x)*5+.6):0,t.x=Math.min(i,t.x+t.vx*e),t.y=Math.max(s.y,t.y-e*9),t.grounded=t.y<=s.y+.01,t.facing=1,t.vx===0&&this.clearStillT==null&&(this.clearStillT=this.clearT)}for(let i of this.entities)!i.dead&&i instanceof Zt&&i.step(e);for(let i of this.lianas)i.step(e);this.clearStillT!=null&&this.clearT-this.clearStillT>.15&&!this.clearedEmitted&&(this.clearedEmitted=!0,this.victoryT=this.clearT,this.events.emit(ge.LEVEL_CLEAR,{id:this.level.def.id,coins:this.stats.coinsLevel,coinsTotal:this.coinCount,elapsed:+this.stats.elapsed.toFixed(2),falls:this.stats.falls}))}this.camera.update(e,this.player,this.level),this.fx?.step?.(e)}pose(e,t){let s=this.player,i=this.t-(1-e)*t0;this.renderT=i,this.camera.interpolate(e);let a=be.lerp(s.px,s.x,e),n=be.lerp(s.py,s.y,e);if(!this.hero.claimed){this.heroShadow.visible=!1,this.poseWorld(e,t,i);return}let r=s.pvisTh+(s.visTh-s.pvisTh)*e;if(r!==0){let p=n+q.height/2,d=a-Z.bodyMid*Math.sin(r),x=p+Z.bodyMid*Math.cos(r)-Z.handY,M=this.t-s.lianaCatchT;if(M<.4){let m=Math.exp(-M/.06);d+=s.lianaSnapX*m,x+=s.lianaSnapY*m}let v=qr(s,i);v&&(d+=v*Math.sin(r),x-=v*Math.cos(r)),this.hero.root.position.set(d,x,0)}else this.hero.root.position.set(a,n,0);let l=s.doomT>=0?this.state==="dead"?1:Math.min(1,(s.doomT+e*t0)/Qo.fade):0;l>0?(this.hero.root.position.y-=.8*l,this.hero.root.scale.setScalar(1-.7*l*l)):this.hero.root.scale.x!==1&&this.hero.root.scale.setScalar(1),this.hero.setFacing(s.facing);let h=s.invulnT>0&&Math.sin(i*40)>0;this.hero.root.visible=!this.hideHero&&!h&&l<1;let c=s.animState(this.state==="dead",this.victoryT!=null?"victory":void 0);c.swingTh=r,this.hero.update(t,c);let u=Math.floor(s.y+.01);for(;u>-3&&!this.map.isSolid(Math.floor(s.x),u-1)&&!this.map.isOneWay(Math.floor(s.x),u-1);)u--;this.heroShadow.visible=!this.hideHero&&u>-3&&this.state!=="dead"&&!(s.doomT>=0),this.heroShadow.position.set(a,u+.03,.1);let f=Math.max(0,s.y-u);this.heroShadow.scale.setScalar(Math.max(.35,1-f*.08)),this.heroShadow.material.opacity=Math.max(.25,1-f*.1),this.poseWorld(e,t,i)}poseWorld(e,t,s){for(let i of this.entities)i.sync(e,s);for(let i of this.updaters)i(s,t);cn(this.camera.cam,this.sunDir,s),this.hero.updateUniforms?.(this.camera.cam,this.sunDir,s),this.fx?.render?.(e,t,this.camera.cam)}render(e,t){this.pose(e,t),this.R.render(this.scene,this.camera.cam)}resize(e,t){this.camera.setAspect(e/t)}dispose(){try{this.env?.dispose?.()}catch(t){console.warn("[env] dispose",t)}this.events.clear(),this.fx?.clear?.();let e=this.hero?.claimed;this.hero?.release?.(),e&&this.hero.root.parent===this.scene&&this.scene.remove(this.hero.root),this.R?.disposeScene?.(this.scene),this.scene.clear()}};var s0=()=>"",Uh=o=>String(o),Ps=900,fa=1.55,Ue={PUFF:0,STAR:1,LEAF:2,RING:3,STREAK:4,FLAME:5,CONFETTI:6,DROP:7,FLASH:8},ft=Math.PI*2,o0=[15004394,13625052,16054512],V=Math.random,pa=new I,a0=new Map;function Vh(o){let e=a0.get(o);return e||(pa.set(o),e=new Float32Array([pa.r,pa.g,pa.b]),a0.set(o,e)),e}var da=class{constructor(){let e=new Qi;e.setAttribute("position",new Ae([-.5,-.5,0,.5,-.5,0,.5,.5,0,-.5,.5,0],3)),e.setIndex([0,1,2,0,2,3]),this.aPos=new Float32Array(Ps*3),this.aCol=new Float32Array(Ps*3),this.aMisc=new Float32Array(Ps*4),this.aExt=new Float32Array(Ps*4);let t=(a,n)=>new wo(a,n).setUsage(Bt);e.setAttribute("iPos",t(this.aPos,3)),e.setAttribute("iCol",t(this.aCol,3)),e.setAttribute("iMisc",t(this.aMisc,4)),e.setAttribute("iExt",t(this.aExt,4)),e.instanceCount=0;let s=new He({vertexShader:`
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
        }`,transparent:!0,depthWrite:!1,blending:Ri,blendEquation:_i,blendSrc:Ci,blendDst:Ai});this.mesh=new Me(e,s),this.mesh.frustumCulled=!1,this.mesh.renderOrder=10,this.geo=e;let i=()=>new Float32Array(Ps);this.n=0,this.x=i(),this.y=i(),this.z=i(),this.vx=i(),this.vy=i(),this.vz=i(),this.grav=i(),this.drag=i(),this.s0=i(),this.s1=i(),this.rot=i(),this.vr=i(),this.life=i(),this.age=i(),this.cr=i(),this.cg=i(),this.cb=i(),this.shape=i(),this.aspect=i(),this.add=i(),this.flut=i(),this.seed=i(),this.align=i(),this.fields=[this.x,this.y,this.z,this.vx,this.vy,this.vz,this.grav,this.drag,this.s0,this.s1,this.rot,this.vr,this.life,this.age,this.cr,this.cg,this.cb,this.shape,this.aspect,this.add,this.flut,this.seed,this.align],this.density=1,this.onStep=[],this.onFrame=[],this.popups=[],this.layer=null,this.flyPool=[],this.flies=[],this._v=new j}attach(e){this.game=e,e.scene.add(this.mesh),e.R?.tierName==="low"&&(this.density=.6);let t=e.events;t.on("score",s=>{s.popup!==!1&&this.popup(s.x,s.y,s.amount)}),t.on("gem",s=>this.popup(s.x,s.y+.6,s0("pop.idol"),"idol")),t.on("powerup",s=>this.popup(s.x,s.y+1.2,s0("pop.charm"),"power"))}emit(e,t,s,i,a,n,r,l,h,c){if(this.n>=Ps)return-1;let u=this.n++,f=Vh(c);return this.x[u]=t,this.y[u]=s,this.z[u]=i,this.vx[u]=a,this.vy[u]=n,this.vz[u]=0,this.grav[u]=0,this.drag[u]=2,this.s0[u]=l,this.s1[u]=h,this.rot[u]=0,this.vr[u]=0,this.life[u]=r,this.age[u]=0,this.cr[u]=f[0],this.cg[u]=f[1],this.cb[u]=f[2],this.shape[u]=e,this.aspect[u]=1,this.add[u]=0,this.flut[u]=0,this.seed[u]=V()*ft,this.align[u]=0,u}kill(e){let t=--this.n;if(e===t)return;let s=this.fields;for(let i=0;i<s.length;i++)s[i][e]=s[i][t]}count(e){return Math.max(1,Math.round(e*this.density))}dust(e,t,s=6,i=G.dust??15918792,a=1){for(let n=this.count(s);n-- >0;){let r=(V()-.5)*Math.PI,l=this.emit(Ue.PUFF,e+(V()-.5)*.4,t+.1,.2+V()*.4,Math.sin(r)*(2+V()*2.5),.8+V()*1.6,.35+V()*.3,(.35+V()*.25)*a,.05,i);l>=0&&(this.drag[l]=5,this.grav[l]=-1.5)}}landDust(e,t,s){let i=this.count(4+s*10);for(let a=0;a<i;a++){let n=a%2?1:-1,r=(3+s*7)*(.5+V()*.7),l=this.emit(Ue.PUFF,e+n*(.2+V()*.2),t+.08,.15+V()*.5,n*r,.4+V()*(1+s*2),.35+V()*.3+s*.2,(.28+V()*.2)*(.8+s*.8),.06,15852482);l>=0&&(this.drag[l]=6,this.grav[l]=-1.2,this.rot[l]=V()*ft)}if(s>.55){this.ground(e,t+.05,.4,2.4+s*1.5,16773584,.35);for(let a=this.count(4+s*4);a-- >0;){let n=this.emit(Ue.DROP,e+(V()-.5)*.6,t+.1,.4,(V()-.5)*6,3+V()*4,.5+V()*.3,.12,.08,G.stoneMid??10127984);n>=0&&(this.grav[n]=24,this.drag[n]=1)}}}jumpDust(e,t,s){let i=this.count(s==="spring"?3:5);for(let a=0;a<i;a++){let n=a%2?1:-1,r=this.emit(Ue.PUFF,e+n*.15,t+.05,.3+V()*.3,n*(1.5+V()*2),-.2+V()*.6,.3+V()*.2,.3+V()*.15,.05,15852482);r>=0&&(this.drag[r]=6)}s==="spring"&&this.ground(e,t+.2,.5,2.6,G.flowerRed??14700586,.3,.6)}wallKick(e,t,s){let i=e+s*.35;for(let a=this.count(5);a-- >0;){let n=this.emit(Ue.PUFF,i,t+.4+V()*.8,fa,-s*(1.5+V()*2.5),(V()-.3)*2,.35+V()*.2,.3+V()*.15,.05,15391672);n>=0&&(this.drag[n]=5)}this.streaks(i,t+.8,4,16773312,-s,.6,7)}runPuff(e,t,s,i=1){let a=this.emit(Ue.PUFF,e-s*.25,t+.08,.2+V()*.4,-s*(.6+V()*1.2)*i,.5+V()*.9,.35+V()*.25,(.18+V()*.16)*(.7+i*.5),.36*i,15720639);a>=0&&(this.drag[a]=4,this.grav[a]=-.8,this.rot[a]=V()*ft)}skidSmoke(e,t,s){let i=this.emit(Ue.PUFF,e+s*.3,t+.06,.2+V()*.5,s*(1+V()*2),.6+V()*1.2,.45+V()*.25,.22+V()*.12,.5,15064267);i>=0&&(this.drag[i]=3.5,this.grav[i]=-1.5,this.rot[i]=V()*ft),V()<.35&&this.streaks(e+s*.2,t+.05,1,16773832,-s,.25,6)}wallSlide(e,t,s,i){let a=e+s*.33,n=t+.25,r=this.emit(Ue.PUFF,a,n+V()*.15,fa,-s*(.6+V()*1),.5+V()*.9,.45+V()*.25,.26+V()*.14,.55,V()<.5?13217408:14864292);if(r>=0&&(this.drag[r]=4,this.grav[r]=-.6,this.rot[r]=V()*ft),V()<.45){let l=this.emit(Ue.PUFF,a,t+1+V()*.2,fa,-s*(.4+V()*.6),.3+V()*.5,.35+V()*.2,.18+V()*.1,.36,14074263);l>=0&&(this.drag[l]=4,this.grav[l]=-.4,this.rot[l]=V()*ft)}if(V()<.5){let l=this.emit(Ue.STREAK,a,n+.1,fa,-s*(1+V()*2),1.5+V()*2.5,.18+V()*.12,.2,.08,V()<.5?16769674:16757575);l>=0&&(this.grav[l]=14,this.drag[l]=2,this.align[l]=1,this.aspect[l]=.22,this.add[l]=.9)}}sparkle(e,t,s=8,i=G.goldLight,a=1){for(let n=0,r=this.count(s);n<r;n++){let l=n/r*ft+V()*.4,h=(3+V()*3)*a,c=this.emit(Ue.STAR,e,t,.5,Math.cos(l)*h,Math.sin(l)*h,.45+V()*.25,.45,0,i);c>=0&&(this.drag[c]=4,this.rot[c]=V(),this.vr[c]=6,this.add[c]=.6)}}streaks(e,t,s,i,a=0,n=.5,r=9){for(let l=0,h=this.count(s);l<h;l++){let c=V()*ft;a&&(c=(a>0?0:Math.PI)+(V()-.5)*1.6);let u=r*(.6+V()*.6),f=this.emit(Ue.STREAK,e,t,.55,Math.cos(c)*u,Math.sin(c)*u,.18+V()*.14,n,n*.3,i);f>=0&&(this.drag[f]=6,this.align[f]=1,this.aspect[f]=.16,this.add[f]=.85,this.grav[f]=6)}}ring(e,t,s,i,a,n=.35,r=.7){let l=this.emit(Ue.RING,e,t,.6,0,0,n,s,i,a);return l>=0&&(this.add[l]=r),l}ground(e,t,s,i,a,n=.35,r=.3){let l=this.ring(e,t,s,i,a,n,r);l>=0&&(this.aspect[l]=.28)}flash(e,t,s,i,a=.16){let n=this.emit(Ue.FLASH,e,t,.7,0,0,a,s,s*1.3,i);n>=0&&(this.add[n]=1)}stompBurst(e,t,s=1,i){let a=Math.min(6,s);this.flash(e,t,1.4+a*.2,16774336,.12),this.ring(e,t,.4,2.4+a*.35,16773296,.3,.8),this.sparkle(e,t,5+a,16769146,.9),this.streaks(e,t,6+a,16777215,0,.55,10);for(let n=this.count(6);n-- >0;){let r=V()*ft,l=3+V()*4,h=this.emit(Ue.LEAF,e,t,.4,Math.cos(r)*l,Math.sin(r)*l+2,.55+V()*.3,.3,.1,i?i[n%i.length]:n%2?G.grassTip:G.leafTeal);h>=0&&(this.drag[h]=3,this.grav[h]=12,this.rot[h]=V()*6,this.vr[h]=10)}}burst(e,t,s=10,i){for(let a=this.count(s);a-- >0;){let n=V()*ft,r=3+V()*4,l=this.emit(Ue.LEAF,e,t,.4,Math.cos(n)*r,Math.sin(n)*r+2,.5+V()*.3,.3,.05,i?i[a%i.length]:a%2?G.grassTip:G.leafTeal);l>=0&&(this.drag[l]=3,this.grav[l]=12,this.rot[l]=V()*6,this.vr[l]=10)}this.flash(e,t,1.6,16777215,.16)}chips(e,t,s,i=G.stoneMid??10127984,a=5){for(let n=this.count(s);n-- >0;){let r=this.emit(Ue.CONFETTI,e+(V()-.5)*.6,t,.45,(V()-.5)*5,a*(.5+V()*.7),.5+V()*.3,.14+V()*.08,.1,i);r>=0&&(this.grav[r]=26,this.drag[r]=1,this.rot[r]=V()*ft,this.vr[r]=(V()-.5)*20)}}implode(e,t,s=6,i=13482138,a=.9,n=.35){for(let r=this.count(s);r-- >0;){let l=r/s*ft+V()*.5,h=Math.cos(l)*a,c=Math.sin(l)*a*.6,u=this.emit(Ue.PUFF,e+h,t+c,.5,-h/n,-c/n,n,.3,.12,i);u>=0&&(this.drag[u]=0,this.add[u]=.15)}}leaves(e,t,s,i=.8){let a=[G.grassTip??10275898,G.leafTeal??3116906,G.grassMid??5941306,G.flowerOrange??15764004];for(let n=this.count(s);n-- >0;){let r=this.emit(Ue.LEAF,e+(V()-.5)*i,t+V()*.3,.3+V()*.5,(V()-.5)*2.2,1.5+V()*2.5,1.2+V()*.9,.26+V()*.12,.2,a[n%(V()<.15?4:3)]);r>=0&&(this.grav[r]=5,this.drag[r]=2.5,this.flut[r]=1.6+V()*1.4,this.rot[r]=V()*ft,this.vr[r]=(V()-.5)*6)}}flame(e,t,s=.5,i=16747036){let a=this.emit(Ue.FLAME,e+(V()-.5)*s*.35,t,.25,(V()-.5)*.4,1.2+V()*1.2,.35+V()*.25,s*(.85+V()*.4),s*.3,V()<.3?16734740:i);a>=0&&(this.drag[a]=1.5,this.grav[a]=-1.5,this.add[a]=.45,this.flut[a]=.5,this.aspect[a]=1.4)}ember(e,t,s=16760896){let i=this.emit(Ue.FLASH,e,t,.5,(V()-.5)*.8,1+V()*1.6,.5+V()*.4,.2+V()*.12,.02,s);i>=0&&(this.drag[i]=1.5,this.add[i]=1,this.flut[i]=.8)}confetti(e,t,s,i=1){let a=[G.heroScarf??14168620,G.gold??15905076,G.jade??3129231,G.flowerOrange??15764004,G.flowerMagenta??13648010,16774360];for(let n=this.count(s);n-- >0;){let r=Math.PI/2+(V()-.5)*1.8*i,l=7+V()*8,h=this.emit(Ue.CONFETTI,e,t,.3+V()*.8,Math.cos(r)*l,Math.sin(r)*l,2+V()*1.4,.2+V()*.08,.16,a[n%a.length]);h>=0&&(this.grav[h]=9,this.drag[h]=2.2,this.flut[h]=1.2+V(),this.rot[h]=V()*ft,this.vr[h]=(V()-.5)*14,this.aspect[h]=.6)}}splash(e,t,s=1,i=0){let a=[G.waterShallow??8380624,15400955,G.waterMid??3125416];for(let n=this.count(18*s+i*16);n-- >0;){let r=n<i*16,l=Math.PI/2+(V()-.5)*(r?.5:1.5),h=r?11+V()*7:(5+V()*7)*s,c=this.emit(Ue.DROP,e+(V()-.5)*.5,t,.4+V()*.4,Math.cos(l)*h,Math.sin(l)*h,.6+V()*.4,.14+V()*.12,.08,a[n%3]);c>=0&&(this.grav[c]=26,this.drag[c]=.8,this.add[c]=.25)}this.ground(e,t+.05,.5,3.4*s,14680056,.55,.4),this.ground(e,t+.05,.3,2*s,14680056,.75,.4);for(let n=this.count(5+i*6);n-- >0;){let r=n<i*6?6+V()*8:1+V()*2,l=this.emit(Ue.PUFF,e+(V()-.5)*.8,t+.2,.5,(V()-.5)*2,r,.6+V()*.3,.4,.9,15400955);l>=0&&(this.drag[l]=2.2,this.grav[l]=3,this.add[l]=.2)}}mistSwallow(e,t,s=0,i=-8){for(let a=this.count(10);a-- >0;){let n=a/10*ft+V()*.4,r=.4+V()*.4,l=this.emit(Ue.PUFF,e+Math.cos(n)*r,t+.5+Math.sin(n)*r*.8,.6+V()*.5,s*.9+Math.cos(n)*1.2,i*.9+Math.sin(n)*1.2,.5+V()*.2,.4+V()*.2,1.3+V()*.5,o0[a%3]);l>=0&&(this.drag[l]=1.2,this.rot[l]=V()*ft,this.add[l]=.1)}}mistPuff(e,t,s,i,a){let n=this.emit(Ue.PUFF,e+(V()-.5)*.9,t+.2+V()*1.4,.7+V()*.4,s*.95,i*.95+(V()-.3)*1.5,.35+V()*.15,.5+a*.4,1.1+a*.9,o0[Math.floor(V()*3)]);n>=0&&(this.drag[n]=.6,this.grav[n]=0,this.rot[n]=V()*ft,this.add[n]=.08)}popup(e,t,s,i=""){if(!this.layer)return;let a=document.createElement("div");a.className="popup "+i,a.textContent=typeof s=="number"?Uh(s):s,this.layer.appendChild(a);let n=0;for(let r of this.popups)r.t<.45&&Math.abs(r.x-e)<1.3&&Math.abs(r.y+r.stack-(t+n))<.5&&(n=r.y+r.stack-t+.55);this.popups.push({el:a,x:e,y:t,t:0,stack:n,lift:0,w:0,h:0})}coinFly(e,t){if(!this.layer||this.flies.length>10)return;let s=this.flyPool.pop();s||(s=document.createElement("div"),s.style.cssText="position:absolute;left:0;top:0;width:22px;height:22px;margin:-11px 0 0 -11px;border-radius:50%;pointer-events:none;will-change:transform,opacity;background:radial-gradient(circle at 35% 30%,#fff6b0 0,#ffc21a 55%,#c77800 100%);border:2px solid #6a3a00;box-shadow:0 0 10px rgba(255,210,90,.8)"),this.layer.appendChild(s);let a=(document.querySelector("#coins .ico")||document.getElementById("coins"))?.getBoundingClientRect?.();this.flies.push({el:s,x:e,y:t,t:0,tx:a?a.left+a.width/2:60,ty:a?a.top+a.height/2:30,sx:0,sy:0,init:!1})}step(e){for(let s=0;s<this.onStep.length;s++)this.onStep[s](e);let t=0;for(;t<this.n;){let s=this.age[t]+=e;if(s>=this.life[t]){this.kill(t);continue}let i=Math.exp(-this.drag[t]*e);this.vx[t]*=i,this.vy[t]=this.vy[t]*i-this.grav[t]*e;let a=0;this.flut[t]&&(a=Math.sin(s*5.5+this.seed[t])*this.flut[t]),this.x[t]+=(this.vx[t]+a)*e,this.y[t]+=this.vy[t]*e,this.z[t]+=this.vz[t]*e,this.rot[t]+=this.vr[t]*e,t++}}render(e,t,s){for(let c=0;c<this.onFrame.length;c++)this.onFrame[c](t,s);let i=this.n,a=this.aPos,n=this.aCol,r=this.aMisc,l=this.aExt;for(let c=0;c<i;c++){let u=this.age[c]/this.life[c],f=this.shape[c],p=c*3,d=c*4;a[p]=this.x[c],a[p+1]=this.y[c],a[p+2]=this.z[c],n[p]=this.cr[c],n[p+1]=this.cg[c],n[p+2]=this.cb[c];let x,M,v=this.rot[c],m=this.aspect[c];if(f===Ue.RING){let g=1-(1-u)*(1-u)*(1-u);x=this.s0[c]+(this.s1[c]-this.s0[c])*g,M=Math.pow(1-u,1.5)}else if(f===Ue.STAR)x=(this.s0[c]+(this.s1[c]-this.s0[c])*u)*(Math.sin(Math.min(1,u*1.4)*Math.PI)+.2),M=1-u*u*u;else if(f===Ue.FLASH)x=this.s0[c]+(this.s1[c]-this.s0[c])*u,M=1-u;else if(f===Ue.PUFF){let g=Math.min(1,u*5);x=(this.s0[c]+(this.s1[c]-this.s0[c])*u)*(.55+.45*g),M=1-u*u}else x=this.s0[c]+(this.s1[c]-this.s0[c])*u,M=1-u*u*u;if(this.align[c]){let g=this.vx[c],y=this.vy[c],w=Math.sqrt(g*g+y*y);v=Math.atan2(y,g),x*=.6+Math.min(1.6,w*.09)}else f===Ue.CONFETTI&&this.flut[c]&&(m=.25+Math.abs(Math.cos(this.age[c]*9+this.seed[c]))*.75);r[d]=x,r[d+1]=M,r[d+2]=v,r[d+3]=f,l[d]=m,l[d+1]=this.add[c],l[d+2]=u,l[d+3]=f===Ue.CONFETTI?Math.abs(Math.cos(this.age[c]*9+this.seed[c])):this.seed[c]}this.geo.instanceCount=i;let h=this.geo.attributes;this.upload(h.iPos,i*3),this.upload(h.iCol,i*3),this.upload(h.iMisc,i*4),this.upload(h.iExt,i*4),this.renderDom(t,s)}upload(e,t){t!==0&&(e.clearUpdateRanges&&(e.clearUpdateRanges(),e.addUpdateRange(0,t)),e.needsUpdate=!0)}renderDom(e,t){if(!this.popups.length&&!this.flies.length)return;let s=this._v,i=innerWidth,a=innerHeight,n=this.game?.player,r=this.game?.camera,l=r?.halfH?a/(2*r.halfH):40;for(let h=this.popups.length-1;h>=0;h--){let c=this.popups[h];if(c.t+=e,c.t>1){c.el.remove(),this.popups[h]=this.popups[this.popups.length-1],this.popups.pop();continue}if(n&&!n.dead&&n.x>-100){c.w||(c.w=(c.el.offsetWidth||40)/2/l,c.h=(c.el.offsetHeight||20)/2/l);let x=c.y+c.lift+c.t*1.6;Math.abs(c.x-n.x)<.5+c.w&&x-c.h<n.y+2&&x+c.h+c.stack>n.y-.1&&(c.lift+=n.y+2.05+c.h-x,c.near=!0)}s.set(c.x,c.y+c.stack+c.lift+c.t*1.6,.5).project(t);let u=(s.x*.5+.5)*i,f=(-s.y*.5+.5)*a,p=c.t<.12?.6+c.t/.12*.7:c.t<.22?1.3-(c.t-.12)/.1*.3:1;c.el.style.transform=`translate(${u}px, ${f}px) translate(-50%, -50%) scale(${p})`;let d=c.near?.55:.7;c.el.style.opacity=c.t>d?String(Math.max(0,1-(c.t-d)/(1-d))):"1"}for(let h=this.flies.length-1;h>=0;h--){let c=this.flies[h];c.init||(s.set(c.x,c.y,.5).project(t),c.sx=(s.x*.5+.5)*i,c.sy=(-s.y*.5+.5)*a,c.init=!0),c.t+=e;let u=.5,f=Math.min(1,c.t/u),p=f*f*(3-2*f),d=c.sx+(c.tx-c.sx)*p,x=c.sy+(c.ty-c.sy)*p-Math.sin(f*Math.PI)*60,M=1-.35*f;c.el.style.transform=`translate(${d}px, ${x}px) scale(${M})`,c.el.style.opacity=f>.9?String((1-f)*10):"1",f>=1&&(c.el.remove(),this.flyPool.push(c.el),this.flies[h]=this.flies[this.flies.length-1],this.flies.pop(),this.onCoinArrive?.())}}clear(){this.n=0,this.geo.instanceCount=0;for(let e of this.popups)e.el.remove();this.popups=[];for(let e of this.flies)e.el.remove();this.flies=[],this.onStep.length=0,this.onFrame.length=0}};var Ds={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Mt=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},Ih=new Zi(-1,1,1,-1,0,1),Ei=class extends je{constructor(){super(),this.setAttribute("position",new Ae([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Ae([0,2,0,0,2,0],2))}},jh=new Ei,Qt=class{constructor(e){this._mesh=new Me(jh,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Ih)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var es=class extends Mt{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof He?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=vt.clone(e.uniforms),this.material=new He({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Qt(this.material)}render(e,t,s){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=s.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var fo=class extends Mt{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,s){let i=e.getContext(),a=e.state;a.buffers.color.setMask(!1),a.buffers.depth.setMask(!1),a.buffers.color.setLocked(!0),a.buffers.depth.setLocked(!0);let n,r;this.inverse?(n=0,r=1):(n=1,r=0),a.buffers.stencil.setTest(!0),a.buffers.stencil.setOp(i.REPLACE,i.REPLACE,i.REPLACE),a.buffers.stencil.setFunc(i.ALWAYS,n,4294967295),a.buffers.stencil.setClear(r),a.buffers.stencil.setLocked(!0),e.setRenderTarget(s),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),a.buffers.color.setLocked(!1),a.buffers.depth.setLocked(!1),a.buffers.color.setMask(!0),a.buffers.depth.setMask(!0),a.buffers.stencil.setLocked(!1),a.buffers.stencil.setFunc(i.EQUAL,1,4294967295),a.buffers.stencil.setOp(i.KEEP,i.KEEP,i.KEEP),a.buffers.stencil.setLocked(!0)}},ma=class extends Mt{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var ga=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let s=e.getSize(new De);this._width=s.width,this._height=s.height,t=new Kt(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Yt}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new es(Ds),this.copyPass.material.blending=ki,this.timer=new en}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),s=!1;for(let i=0,a=this.passes.length;i<a;i++){let n=this.passes[i];if(n.enabled!==!1){if(n.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(i),n.render(this.renderer,this.writeBuffer,this.readBuffer,e,s),n.needsSwap){if(s){let r=this.renderer.getContext(),l=this.renderer.state.buffers.stencil;l.setFunc(r.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),l.setFunc(r.EQUAL,1,4294967295)}this.swapBuffers()}fo!==void 0&&(n instanceof fo?s=!0:n instanceof ma&&(s=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new De);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let s=this._width*this._pixelRatio,i=this._height*this._pixelRatio;this.renderTarget1.setSize(s,i),this.renderTarget2.setSize(s,i);for(let a=0;a<this.passes.length;a++)this.passes[a].setSize(s,i)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var va=class extends Mt{constructor(e,t,s=null,i=null,a=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=s,this.clearColor=i,this.clearAlpha=a,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new I}render(e,t,s){let i=e.autoClear;e.autoClear=!1;let a,n;this.overrideMaterial!==null&&(n=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(a=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:s),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(a),this.overrideMaterial!==null&&(this.scene.overrideMaterial=n),e.autoClear=i}};var i0={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new I(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var Gs=class o extends Mt{constructor(e,t=1,s,i){super(),this.strength=t,this.radius=s,this.threshold=i,this.resolution=e!==void 0?new De(e.x,e.y):new De(256,256),this.clearColor=new I(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let a=Math.round(this.resolution.x/2),n=Math.round(this.resolution.y/2);this.renderTargetBright=new Kt(a,n,{type:Yt,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let c=0;c<this.nMips;c++){let u=new Kt(a,n,{type:Yt,depthBuffer:!1});u.texture.name="UnrealBloomPass.h"+c,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);let f=new Kt(a,n,{type:Yt,depthBuffer:!1});f.texture.name="UnrealBloomPass.v"+c,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),a=Math.round(a/2),n=Math.round(n/2)}let r=i0;this.highPassUniforms=vt.clone(r.uniforms),this.highPassUniforms.luminosityThreshold.value=i,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new He({uniforms:this.highPassUniforms,vertexShader:r.vertexShader,fragmentShader:r.fragmentShader}),this.separableBlurMaterials=[];let l=[6,10,14,18,22];a=Math.round(this.resolution.x/2),n=Math.round(this.resolution.y/2);for(let c=0;c<this.nMips;c++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(l[c])),this.separableBlurMaterials[c].uniforms.invSize.value=new De(1/a,1/n),a=Math.round(a/2),n=Math.round(n/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let h=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=h,this.bloomTintColors=[new j(1,1,1),new j(1,1,1),new j(1,1,1),new j(1,1,1),new j(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=vt.clone(Ds.uniforms),this.blendMaterial=new He({uniforms:this.copyUniforms,vertexShader:Ds.vertexShader,fragmentShader:Ds.fragmentShader,premultipliedAlpha:!0,blending:bt,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new I,this._oldClearAlpha=1,this._basic=new gt,this._fsQuad=new Qt(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let s=Math.round(e/2),i=Math.round(t/2);this.renderTargetBright.setSize(s,i);for(let a=0;a<this.nMips;a++)this.renderTargetsHorizontal[a].setSize(s,i),this.renderTargetsVertical[a].setSize(s,i),this.separableBlurMaterials[a].uniforms.invSize.value=new De(1/s,1/i),s=Math.round(s/2),i=Math.round(i/2)}render(e,t,s,i,a){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let n=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),a&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=s.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=s.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let r=this.renderTargetBright;for(let l=0;l<this.nMips;l++)this._fsQuad.material=this.separableBlurMaterials[l],this.separableBlurMaterials[l].uniforms.colorTexture.value=r.texture,this.separableBlurMaterials[l].uniforms.direction.value=o.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[l]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[l].uniforms.colorTexture.value=this.renderTargetsHorizontal[l].texture,this.separableBlurMaterials[l].uniforms.direction.value=o.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[l]),e.clear(),this._fsQuad.render(e),r=this.renderTargetsVertical[l];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,a&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(s),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=n}_getSeparableBlurMaterial(e){let t=[],s=e/3;for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(s*s))/s);let i=[],a=[];for(let n=1;n<e;n+=2){let r=t[n],l=n+1<e?t[n+1]:0,h=r+l;i.push((n*r+(n+1)*l)/h),a.push(h)}return new He({defines:{KERNEL_PAIRS:i.length},uniforms:{colorTexture:{value:null},invSize:{value:new De(.5,.5)},direction:{value:new De(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:i},gaussianWeights:{value:a}},vertexShader:`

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

				}`})}};Gs.BlurDirectionX=new De(1,0);Gs.BlurDirectionY=new De(0,1);var po={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var xa=class extends Mt{constructor(){super(),this.isOutputPass=!0,this.uniforms=vt.clone(po.uniforms),this.material=new qi({name:po.name,uniforms:this.uniforms,vertexShader:po.vertexShader,fragmentShader:po.fragmentShader}),this._fsQuad=new Qt(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,s){this.uniforms.tDiffuse.value=s.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Oi.getTransfer(this._outputColorSpace)===Ni&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Hi?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===zi?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Li?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Pi?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Gi?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===vo?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Di&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var n0={name:"FXAAShader",uniforms:{tDiffuse:{value:null},resolution:{value:new De(1/1024,1/512)}},vertexShader:`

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

		}`};var ya=class extends es{constructor(){super(n0)}setSize(e,t){this.material.uniforms.resolution.value.set(1/e,1/t)}};var Yh={name:"JungleGrade",uniforms:{tDiffuse:{value:null},uShadowTint:{value:new j(.82,.98,1.1)},uHighTint:{value:new j(1.05,1,.92)},uContrast:{value:.12},uSat:{value:1.08},uVignette:{value:.32},uSunUV:{value:new De(.18,.88)},uSunVis:{value:1},uAspect:{value:16/9},uVeil:{value:.16}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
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
}`};function r0(o){let{renderer:e,scene:t,camera:s}=o,i=o.tier??"high";if(i==="low")return{enabled:!1,render(){e.render(t,s)},setSize(){},dispose(){}};let a=i==="high",n=e.getSize(new De),r=e.getPixelRatio(),l=new Kt(n.x*r,n.y*r,{type:Yt,samples:a?4:0}),h=new ga(e,l);h.addPass(new va(t,s));let c=null;a&&o.bloom!==!1&&(c=new Gs(new De(n.x/2,n.y/2),.2,.45,.9),h.addPass(c)),h.addPass(new xa);let u=null;a&&o.grade!==!1&&(u=new es(Yh),h.addPass(u));let f=null;o.fxaa!==!1&&(f=new ya,f.setSize(n.x*r,n.y*r),h.addPass(f));let p=new j,d=u?.uniforms;return{enabled:!0,composer:h,gradePass:u,bloom:c,fxaa:f,render(){d&&(p.copy(s.position).addScaledVector(xt,1e3).project(s),d.uSunUV.value.set(p.x*.5+.5,p.y*.5+.5),d.uSunVis.value=p.z<1?1:0,d.uAspect.value=s.aspect??1.78),h.render()},setSize(x,M){h.setSize(x,M);let v=e.getPixelRatio();f?.setSize(x*v,M*v)},dispose(){h.dispose(),l.dispose()}}}var l0=()=>/Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent||"")||navigator.maxTouchPoints>1&&/Mac/.test(navigator.userAgent||"");function c0(o){let e=new URLSearchParams(location.search).get("q");return e==="low"||e==="med"||e==="high"?e:(o&&typeof o=="object"&&(o=o.tier),o==="medium"?"med":o==="off"?"low":o==="low"||o==="med"||o==="high"?o:l0()?(navigator.hardwareConcurrency||4)>=8?"med":"low":"high")}function h0(o){let e=o.tier,t=!!o.renderer;ln(e);let s=o.renderer??new tn({canvas:o.canvas,antialias:!0,powerPreference:"high-performance",preserveDrawingBuffer:!!o.preserveDrawingBuffer});if(!t){let d={low:1.25,med:1.6,high:2}[e];s.setPixelRatio(Math.min(window.devicePixelRatio||1,d,l0()?1.5:1/0))}let i={outputColorSpace:ts,toneMapping:vo,toneMappingExposure:1},a=null,n=null,r=null,l={},h=new De;function c(){t&&(l.outputColorSpace=s.outputColorSpace,l.toneMapping=s.toneMapping,l.toneMappingExposure=s.toneMappingExposure,l.shadow=s.shadowMap.enabled,l.shadowType=s.shadowMap.type,l.autoClear=s.autoClear,l.target=s.getRenderTarget(),s.setRenderTarget(null))}function u(){t&&(s.outputColorSpace=l.outputColorSpace,s.toneMapping=l.toneMapping,s.toneMappingExposure=l.toneMappingExposure,s.shadowMap.enabled=l.shadow,s.shadowMap.type=l.shadowType,s.autoClear=l.autoClear,s.setRenderTarget(l.target))}function f(){Object.assign(s,i),s.shadowMap.enabled=!0,s.shadowMap.type=Si,s.autoClear=!0}return t||f(),{renderer:s,tierName:e,shared:t,setupPost(d,x){a?.dispose?.(),a=null,n=d,r=x,e!=="low"&&(a=r0({renderer:s,scene:d,camera:x,tier:"high",bloom:e==="high",fxaa:e==="high"}))},resize(d,x){t||s.setSize(d,x,!1),s.getSize(h),a?.setSize(h.x,h.y)},aspect(){return s.getSize(h),h.y?h.x/h.y:16/9},render(d,x){c(),f();try{a&&d===n&&x===r?a.render():s.render(d,x)}finally{u()}},disposeScene(d){let x=Bo(d);return s.info.render.frame++,x},dispose(){a?.dispose?.(),a=null,t||(s.dispose(),s.forceContextLoss?.())}}}var wa=["left","right","up","down","jump","run"],u0={ArrowLeft:"left",KeyA:"left",ArrowRight:"right",KeyD:"right",ArrowUp:"up",KeyW:"up",ArrowDown:"down",KeyS:"down",Space:"jump",KeyZ:"jump",KeyK:"jump",KeyX:"run",KeyJ:"run",ShiftLeft:"run",ShiftRight:"run"},Kh=new Set(["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"]);function f0({isActive:o,onCommand:e,onAction:t}){let s=Object.fromEntries(wa.map(f=>[f,!1])),i=Object.fromEntries(wa.map(f=>[f,0])),a={key:{},pad:{},touch:{}},n=0;function r(f){let p=!!(a.key[f]||a.pad[f]||a.touch[f]);p&&!s[f]&&(i[f]++,t?.(f)),s[f]=p}let l=f=>!!f&&(f.isContentEditable||/^(INPUT|TEXTAREA|SELECT)$/.test(f.tagName));function h(f){if(f.defaultPrevented||f.ctrlKey||f.metaKey||f.altKey||l(f.target)||!o())return;if(f.code==="Escape"||f.code==="KeyP"){f.repeat||e("pause"),f.preventDefault();return}if(f.code==="KeyR"){f.repeat||e("restart"),f.preventDefault();return}let p=u0[f.code];p&&(Kh.has(f.code)&&f.preventDefault(),u.lastDevice="keyboard",!f.repeat&&(a.key[p]=!0,r(p)))}function c(f){let p=u0[f.code];!p||!a.key[p]||(a.key[p]=!1,r(p))}let u={lastDevice:matchMedia?.("(pointer: coarse)").matches?"touch":"keyboard",held:f=>!!s[f],pressed(f){return i[f]>0?(i[f]=0,!0):!1},axisX:()=>(s.right?1:0)-(s.left?1:0),rumble(){},setTouch(f,p){p&&!o()||(a.touch[f]=!!p,u.lastDevice="touch",r(f))},poll(){let f=navigator.getGamepads?.()??[],p=null;for(let x of f)if(x&&x.connected){p=x;break}let d=a.pad;for(let x in d)d[x]=!1;if(p&&o()){let x=p.buttons,M=y=>{let w=x[y];return!!w&&(w.pressed||w.value>.5)},v=p.axes[0]||0,m=p.axes[1]||0;d.jump=M(0)||M(3),d.run=M(2)||M(1)||M(7)||M(6)||M(5)||M(4),d.left=M(14)||v<-.35,d.right=M(15)||v>.35,d.up=M(12)||m<-.55,d.down=M(13)||m>.55;let g=M(9)?1:0;g&&!n&&e("pause"),n=g,x.some(y=>y?.pressed)&&(u.lastDevice="gamepad")}for(let x of wa)r(x)},release(){a.key={},a.touch={},a.pad={};for(let f of wa)s[f]=!1,i[f]=0},attach(){addEventListener("keydown",h),addEventListener("keyup",c)},detach(){removeEventListener("keydown",h),removeEventListener("keyup",c),u.release()}};return u}var ba={left:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15.5 4.5 7 12l8.5 7.5z" fill="currentColor"/></svg>',right:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8.5 4.5 17 12l-8.5 7.5z" fill="currentColor"/></svg>',jump:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3.5 4.5 12h4.6v8h5.8v-8h4.6z" fill="currentColor"/></svg>',run:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5.5 11.5 12 5 18.5M12 5.5l6.5 6.5-6.5 6.5" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>'};function p0(o,{input:e,t}){let s=document.createElement("div");s.className="mg-touch",s.hidden=!0,s.innerHTML=`
    <div class="mg-touch-pad mg-touch-left">
      <button type="button" tabindex="-1" class="mg-tb mg-tb-dir" data-act="left" aria-label="${t("left")}">${ba.left}</button>
      <button type="button" tabindex="-1" class="mg-tb mg-tb-dir" data-act="right" aria-label="${t("right")}">${ba.right}</button>
    </div>
    <div class="mg-touch-pad mg-touch-right">
      <button type="button" tabindex="-1" class="mg-tb mg-tb-run" data-toggle="run" aria-pressed="false" aria-label="${t("run")}">${ba.run}<span>${t("runShort")}</span></button>
      <button type="button" tabindex="-1" class="mg-tb mg-tb-jump" data-act="jump" aria-label="${t("jump")}">${ba.jump}</button>
    </div>`,o.appendChild(s);let i=new Map,a=!1,n=s.querySelector('[data-toggle="run"]');function r(p,d){let x=p.dataset.act;i.set(d,x),p.classList.add("is-down"),e.setTouch(x,!0),navigator.vibrate?.(8)}function l(p){let d=i.get(p);d&&(i.delete(p),[...i.values()].includes(d)||(e.setTouch(d,!1),s.querySelector(`[data-act="${d}"]`)?.classList.remove("is-down")))}function h(p){a=p,n.setAttribute("aria-pressed",String(p)),n.classList.toggle("is-on",p),e.setTouch("run",p)}let c=p=>{let d=p.target.closest(".mg-tb");if(d){if(p.preventDefault(),d.dataset.toggle){h(!a);return}d.setPointerCapture?.(p.pointerId),r(d,p.pointerId)}},u=p=>l(p.pointerId),f=p=>{let d=i.get(p.pointerId);if(d!=="left"&&d!=="right")return;let x=document.elementFromPoint(p.clientX,p.clientY)?.closest?.(".mg-tb-dir");x&&x.dataset.act!==d&&(l(p.pointerId),r(x,p.pointerId))};return s.addEventListener("pointerdown",c),s.addEventListener("pointerup",u),s.addEventListener("pointercancel",u),s.addEventListener("lostpointercapture",u),s.addEventListener("pointermove",f),s.addEventListener("contextmenu",p=>p.preventDefault()),{el:s,get visible(){return!s.hidden},show(p){s.hidden=!p,p||this.reset()},reset(){for(let p of[...i.keys()])l(p);for(let p of s.querySelectorAll(".is-down"))p.classList.remove("is-down");a&&h(!1)},dispose(){this.reset(),s.remove()}}}var Mi="https://mara.davidpalmero.dev/",mo={es:{region:"Nivel jugable de Mara Vey: El umbral",keys:"<kbd>\u2190</kbd><kbd>\u2192</kbd> mover \xB7 <kbd>May\xFAs</kbd> correr \xB7 <kbd>Espacio</kbd> saltar \xB7 <kbd>Esc</kbd> pausa \xB7 <kbd>R</kbd> reiniciar",touchHelp:"\u25C0 \u25B6 mover \xB7 \u2912 saltar \xB7 \xBB correr",introTitle:"Este nivel se juega",introKeys:'<kbd>\u2190</kbd><kbd>\u2192</kbd> mover \xB7 <kbd class="mg-wide">Espacio</kbd> saltar',introTouch:'<span class="mg-pill">\u2190</span><span class="mg-pill">\u2192</span> mover \xB7 <span class="mg-pill mg-wide">Saltar</span> saltar',introScroll:"o sigue bajando \u2193",goal:"Llega al t\xF3tem del sol",metres:"m",pause:"Pausa",resume:"Seguir jugando",restart:"Reiniciar",skip:"Saltar el juego",full:"Juego completo",paused:"Pausa",pausedHint:"El juego est\xE1 en pausa. La p\xE1gina vuelve a desplazarse con normalidad.",coins:"monedas",won:"\xA1Lo lograste!",wonBody:"Mara llega al borde del umbral. Abajo la espera una liana.",again:"Jugar otra vez",playFull:"Jugar el juego completo",rope:"Mant\xE9n <kbd>\u2192</kbd> para balancearte \xB7 <kbd>Espacio</kbd> para soltarte",ropeTouch:"Mant\xE9n \u2192 para balancearte \xB7 Saltar para soltarte",left:"Izquierda",right:"Derecha",jump:"Saltar",run:"Correr",runShort:"Correr",sound:"Sonido",newTab:"(se abre en otra pesta\xF1a)"},en:{region:"Mara Vey playable level: The Threshold",keys:"<kbd>\u2190</kbd><kbd>\u2192</kbd> move \xB7 <kbd>Shift</kbd> run \xB7 <kbd>Space</kbd> jump \xB7 <kbd>Esc</kbd> pause \xB7 <kbd>R</kbd> restart",touchHelp:"\u25C0 \u25B6 move \xB7 \u2912 jump \xB7 \xBB run",introTitle:"This level is playable",introKeys:'<kbd>\u2190</kbd><kbd>\u2192</kbd> move \xB7 <kbd class="mg-wide">Space</kbd> jump',introTouch:'<span class="mg-pill">\u2190</span><span class="mg-pill">\u2192</span> move \xB7 <span class="mg-pill mg-wide">Jump</span> jump',introScroll:"or keep scrolling \u2193",goal:"Reach the sun totem",metres:"m",pause:"Pause",resume:"Keep playing",restart:"Restart",skip:"Skip the game",full:"Full game",paused:"Paused",pausedHint:"The game is paused. The page scrolls normally again.",coins:"coins",won:"You made it!",wonBody:"Mara reaches the edge of the threshold. A liana waits below.",again:"Play again",playFull:"Play the full game",rope:"Hold <kbd>\u2192</kbd> to swing \xB7 <kbd>Space</kbd> to let go",ropeTouch:"Hold \u2192 to swing \xB7 Jump to let go",left:"Left",right:"Right",jump:"Jump",run:"Run",runShort:"Run",sound:"Sound",newTab:"(opens in a new tab)"}},Fs={pause:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" fill="currentColor"/></svg>',restart:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12a7 7 0 1 0 2.1-5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/><path d="M4.5 3.5v5h5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>',play:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4.5 19 12 7 19.5z" fill="currentColor"/></svg>',skip:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5l8 7-8 7zM14 5l8 7-8 7z" fill="currentColor"/></svg>',ext:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>'},go=null;function d0(o){if(go)return go;if(document.querySelector("link[data-mg-css]"))return go=Promise.resolve();let t=document.createElement("link");return t.rel="stylesheet",t.href=o,t.dataset.mgCss="",go=new Promise(s=>{t.onload=t.onerror=()=>s(),setTimeout(s,4e3)}),document.head.appendChild(t),go}function m0(o,{lang:e="es",toolbar:t=!0,coinsLow:s=!1,onAction:i}){let a=mo[e]??mo.es,n=k=>a[k]??mo.es[k]??k,r=k=>`data-k="${k}"`,l=document.createElement("div");l.className="mg-root",s&&matchMedia("(pointer: coarse)").matches&&l.classList.add("coins-low"),t&&l.classList.add("has-toolbar"),l.innerHTML=`
    <div class="mg-focus-ring"></div>
    <div class="mg-top">
      <div class="mg-chip mg-coins" aria-live="off"><i aria-hidden="true"></i><span class="mg-c">0</span><span class="mg-vh" ${r("coins")}></span></div>
      <div class="mg-bar" ${t?"":"hidden"}>
        <button type="button" class="mg-chip mg-btn" data-a="pause">${Fs.pause}<span class="mg-label" ${r("pause")}></span></button>
        <button type="button" class="mg-chip mg-btn" data-a="restart">${Fs.restart}<span class="mg-label" ${r("restart")}></span></button>
        <button type="button" class="mg-chip mg-btn" data-a="skip">${Fs.skip}<span class="mg-label" ${r("skip")}></span></button>
        <a class="mg-chip mg-btn" href="${Mi}" target="_blank" rel="noopener">${Fs.ext}<span class="mg-label" ${r("full")}></span><span class="mg-vh" ${r("newTab")}></span></a>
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
      <p class="mg-keys-p" ${r("keys")}></p>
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
        <a class="mg-primary" href="${Mi}" target="_blank" rel="noopener"><span ${r("playFull")}></span> \u2197<span class="mg-vh" ${r("newTab")}></span></a>
        <button type="button" data-a="restart" ${r("again")}></button>
      </div>
    </div>`,o.appendChild(l);let h=k=>l.querySelector(k);l.addEventListener("click",k=>{let W=k.target.closest("[data-a]");W&&(k.preventDefault(),i(W.dataset.a))});let c=h(".mg-help"),u=h(".mg-hint"),f=h(".mg-pause"),p=h(".mg-win"),d=h(".mg-c"),x=h(".mg-intro"),M=h(".mg-goal"),v=h(".mg-dist"),m=0,g=-1,y="",w=-1,z=null,E=0,H=()=>matchMedia("(pointer: coarse)").matches,D=(k,W)=>{if(W){k.hidden=!1,requestAnimationFrame(()=>k.classList.remove("is-off"));return}k.classList.add("is-off"),setTimeout(()=>{k.classList.contains("is-off")&&(k.hidden=!0)},500)},L={root:l,t:n,get introVisible(){return!x.hidden&&!x.classList.contains("is-off")},setLang(k){a=mo[k]??mo.es;for(let W of l.querySelectorAll("[data-k]"))W.innerHTML=n(W.dataset.k);y="",z&&L.showWin(!p.hidden,z)},setTouch(k){l.classList.toggle("is-touch",!!k)},showHelp(k){c.hidden=!k,c.classList.remove("is-faded"),m=k?9:0},showIntro(k,W=6e3){clearTimeout(E),D(x,k),k&&(E=setTimeout(()=>L.showIntro(!1),W))},showGoal(k){k===!M.hidden&&k===!M.classList.contains("is-off")||D(M,k)},setGoalDistance(k){let W=Math.max(0,Math.round(k));W!==w&&(w=W,v.textContent=`${W} ${n("metres")}`)},setCoins(k,W){k!==g&&(g=k,d.textContent=`${k}/${W}`)},setHint(k){let W=k==="rope"?H()?"ropeTouch":"rope":"";W!==y&&(y=W,u.hidden=!W,W&&(u.innerHTML=n(W)))},showPause(k){f.hidden=!k;let W=l.querySelector('.mg-bar [data-a="pause"], .mg-bar [data-a="resume"]'),N=W?.querySelector(".mg-label");W&&(W.dataset.a=k?"resume":"pause",N.dataset.k=k?"resume":"pause",N.innerHTML=n(N.dataset.k),W.querySelector("svg").outerHTML=k?Fs.play:Fs.pause),k&&f.querySelector('[data-a="resume"]').focus({preventScroll:!0})},showWin(k,{coins:W=0,total:N=0}={}){p.hidden=!k,z={coins:W,total:N},k&&(h(".mg-wcoins").textContent=`${W}/${N} ${n("coins")}.`)},tick(k){m>0&&(m-=k,m<=0&&c.classList.add("is-faded"))},dispose(){clearTimeout(E),l.remove()}};return L.setLang(e),L}function g0(){let o=null,e=!1,t=(s,i,a,n="triangle",r=.12,l=0)=>{if(e)try{o??=new AudioContext,o.state==="suspended"&&o.resume();let h=o.currentTime+l,c=o.createOscillator(),u=o.createGain();c.type=n,c.frequency.setValueAtTime(s,h),c.frequency.exponentialRampToValueAtTime(i,h+a),u.gain.setValueAtTime(1e-4,h),u.gain.exponentialRampToValueAtTime(r,h+.01),u.gain.exponentialRampToValueAtTime(1e-4,h+a),c.connect(u).connect(o.destination),c.start(h),c.stop(h+a+.02)}catch{}};return{get on(){return e},set on(s){e=!!s,!e&&o&&(o.close().catch(()=>{}),o=null)},jump:()=>t(330,620,.12,"square",.05),coin:()=>{t(988,988,.07,"square",.05),t(1319,1319,.16,"square",.05,.06)},land:()=>t(140,70,.08,"sine",.06),goal:()=>[523,659,784,1047].forEach((s,i)=>t(s,s,.22,"triangle",.08,i*.11)),rescue:()=>t(300,900,.5,"sine",.05)}}function v0(o,e){let t=o.events,s=o.fx,i=o.camera,a=c=>o.hero?.kick?.(c),n=()=>!!o.hero?.autoSquash,r=c=>i.shake(c),l={goalT:-1,goalX:0,goalTop:0,acc:{run:0,skid:0,conf:0}};t.on(ge.JUMP,c=>{c.kind!=="liana"&&((!n()||c.kind==="wall")&&a(3.2),c.kind==="wall"?s?.wallKick(c.x,c.y,-(o.player?.facing||1)):s?.jumpDust(c.x,c.y,c.kind),e?.jump())}),t.on(ge.LAND,c=>{let u=c.impact||0;n()||a(-2.5-u*5),u>.08?(s?.landDust(c.x,c.y,u),e?.land()):(s?.runPuff(c.x,c.y,1,.4),s?.runPuff(c.x,c.y,-1,.4)),u>.5&&r(.1+u*.25)}),t.on(ge.SKID,c=>{for(let u=0;u<3;u++)s?.skidSmoke(c.x,c.y,-c.dir)}),t.on(ge.STEP,c=>{(c.speed??q.walkMax)<=q.walkMax+.5&&Math.random()<.5&&s?.runPuff(c.x,c.y,Math.sign(o.player?.vx||1),.35)}),t.on(ge.LIANA,c=>{switch(c.phase){case"grab":{let u=c.speed01??.5;s?.leaves(c.hx,c.hy+.3,2+Math.round(3*u),.5),s?.chips(c.hx,c.hy,3,10119740,1.5),a(-1.6);break}case"launch":s?.streaks(c.x,c.y+1,4,16774364,-(c.d||1),.5,8),c.perfect&&(s?.ring(c.x,c.y+1,.3,1.8,G.goldLight,.3,.6),s?.sparkle(c.x,c.y+1,6,G.goldLight,.9)),a(2.4),e?.jump();break;case"drop":s?.leaves(c.x,c.y+1.8,1,.3);break;default:break}}),t.on(ge.COIN,c=>{s?.sparkle(c.x,c.y,6,G.goldLight,.8),s?.flash(c.x,c.y,.9,16771488,.12),e?.coin()}),t.on(ge.CHECKPOINT,c=>{let u=c.y+2.45;for(let f=0;f<10;f++)s?.flame(c.x,u,.7);s?.ring(c.x,u,.3,3,G.flowerOrange,.4,.9),s?.sparkle(c.x,u,14,G.glyphGlow,.9),s?.flash(c.x,u,2.2,16760944,.2)}),t.on(ge.GOAL,c=>{let u=(c.goalY??c.y)+9.1;s?.flash(c.x,u,4,16773296,.3),s?.ring(c.x,u,.6,6,G.gold,.6,.9),s?.sparkle(c.x,u,30,G.gold,1.3);let f=c.y+1.2;s?.flash(c.x,f,2.6,16773296,.2),s?.ring(c.x,f,.4,4.5,G.gold,.5,.9),s?.confetti(c.x,f,44,1.3),s?.leaves(c.x,f+1,12,3),s?.sparkle(c.x,f,14,G.goldLight,1),l.goalT=0,r(.3),e?.goal()}),t.on(ge.LEVEL_CLEAR,()=>{let c=o.player;s?.sparkle(c.x,c.y+1.4,18,G.goldLight,1.1),s?.ring(c.x,c.y+1,.4,3.2,G.glyphGlow,.5,.8)}),t.on(ge.RESCUE,c=>{c.phase==="start"?(s?.leaves(c.fromX,Math.max(c.fromY,ls)+.5,10,1.5),s?.ring(c.fromX,Math.max(c.fromY,ls)+.8,.4,2.6,G.glyphGlow,.4,.7),e?.rescue()):(s?.landDust(c.x,c.y,.35),s?.ring(c.x,c.y+.9,1.4,.2,G.glyphGlow,.35,.8),s?.sparkle(c.x,c.y+.9,10,G.glyphGlow,.6))}),t.on(ge.RESPAWN,c=>{s?.ring(c.x,c.y+.9,2.6,.3,G.glyphGlow,.4,.9),s?.sparkle(c.x,c.y+.9,10,G.glyphGlow,.7)});let h=l.acc;s?.onStep?.push(c=>{let u=o.player;if(u){if(o.state==="play"&&!u.dead){let f=Math.abs(u.vx),p=Math.sign(u.vx)||u.facing||1;if(u.grounded&&f>q.walkMax+.5){h.run+=c;let d=Math.min(1,(f-q.walkMax)/(q.runMax-q.walkMax));for(;h.run>.075;)h.run-=.075,s.runPuff(u.x,u.y,p,.5+d*.6)}else h.run=0;if(u.skid&&u.grounded)for(h.skid+=c;h.skid>.028;)h.skid-=.028,s.skidSmoke(u.x,u.y,p);else h.skid=0}if(l.goalT>=0&&l.goalT<2.6){l.goalT+=c,h.conf+=c;let f=[G.heroScarf,G.gold,G.jade,G.flowerOrange,G.flowerMagenta,16774360];for(;h.conf>.05;){h.conf-=.05;let p=s.emit(6,i.focus.x+(Math.random()-.5)*20,i.focus.y+6.5,.3+Math.random(),(Math.random()-.5)*2,-1-Math.random()*2,2.6,.22,.18,f[Math.random()*f.length|0]);p>=0&&(s.grav[p]=2.5,s.drag[p]=1.2,s.flut[p]=1.5+Math.random(),s.vr[p]=(Math.random()-.5)*12,s.aspect[p]=.6),Math.random()<.3&&s.leaves(i.focus.x+(Math.random()-.5)*20,i.focus.y+6,1,.5)}}}})}async function x0(o={},{driveUpdate:e=!0,onClaim:t}={}){let s=o.mara??await on(o,{castShadow:!0}),i=s.object3d,a=1,n=!1,r=1;return{root:i,mara:s,get claimed(){return n},get autoSquash(){return!!s.rig?.autoSquash},setFacing(l){a=l},kick(l){n&&s.rig?.kick?.(l)},resetSecondary(){s.rig?.resetSecondary?.()},claim(l){i.parent!==l&&l.add(i),!n&&(n=!0,r=i.scale.x,i.scale.setScalar(1),i.rotation.set(0,0,0),s.stop?.(),t?.())},update(l,h){n&&(h.facing=a,h.onLiana=h.liana,s.setLocomotion(h),e&&s.update(l))},updateUniforms(l,h,c){n&&sn(l,h,c)},release(){n&&(n=!1,s.setLocomotion(null),i.visible=!0,i.scale.setScalar(r))}}}var Ea=class{constructor(e,t){this.w=e,this.h=t,this.g=Array.from({length:t},()=>Array(e).fill(".")),this.movers=[],this.props=[],this.lianas=[],this.slabs=[],this.reaches=[],this.moorings=[],this.boss=null,this.seals=[]}put(e,t,s){return e>=0&&e<this.w&&t>=0&&t<this.h&&(this.g[this.h-1-t][e]=s),this}get(e,t){return this.g[this.h-1-t]?.[e]}ground(e,t,s,i="#"){for(let a=e;a<=t;a++)for(let n=0;n<s;n++)this.put(a,n,i);return this}rect(e,t,s,i,a="#"){for(let n=e;n<=s;n++)for(let r=t;r<=i;r++)this.put(n,r,a);return this}clear(e,t,s,i){return this.rect(e,t,s,i,".")}plank(e,t,s){for(let i=e;i<=t;i++)this.put(i,s,"=");return this}coins(e,t,s){for(let i=e;i<=t;i++)this.put(i,s,"o");return this}column(e,t,s,i=1){for(let a=t;a<=s;a+=i)this.put(e,a,"o");return this}arc(e,t,s,i){let a=t-e;for(let n=0;n<=a;n++){let r=n/a;this.put(e+n,Math.round(s+Math.sin(r*Math.PI)*i),"o")}return this}stairs(e,t,s,i=1,a="%"){for(let n=0;n<s;n++)for(let r=0;r<=n;r++)this.put(e+n*i,t+r,a);return this}mover(e,t,s,{dx:i=0,dy:a=0,period:n=4,phase:r=0}={}){return this.put(e,t-1,"H"),this.movers.push({x:e,y:t,w:s,dx:i,dy:a,period:n,phase:r}),this}liana(e,t,s,{sway:i=3,swing:a=0,period:n=0,phase:r=0,fray:l=0,pumpMax:h=0,hint:c=""}={}){return this.put(e,t,"L"),this.lianas.push({x:e,y:t,len:s,sway:i,swing:a,period:n,phase:r,fray:l,...h?{pumpMax:h}:null,...c?{hint:c}:null}),this}slab(e,t,s=2,{delay:i=0,reset:a=0,link:n=0}={}){for(let l=0;l<s;l++)this.put(e+l,t,":");let r={x:e,y:t,w:s};return i&&(r.delay=i),a&&(r.reset=a),n&&(r.link=n),this.slabs.push(r),this}slabRun(e,t,s,i={}){for(let a=e;a<=t;a++)this.slab(a,s,1,i);return this}river(e,t,s,{u:i=2.5,kind:a="deep",bed:n=!0,ashore:r=null}={}){let l={x0:e,x1:t,deck:s,u:i,kind:a};return r&&(l.ashore=r),this.reaches.push(l),n&&this.rect(e,0,t,a==="shallow"?s-2:s-5),this}dock(e,t,s=4,{keep:i=!1}={}){this.put(e,t-1,"D");let a={x:e,deck:t,w:s};return i&&(a.keep=!0),this.moorings.push(a),this}bossRect(e,t,s,i){return this.rect(e,t,s,i,"&")}warden(e,t,s){return this.put(e,t,"W"),this.boss={x:e,y:t,...s},this}seal(e,t,{time:s=0,blocks:i=[]}={}){this.put(e,t,"@");let a={x:e,y:t,blocks:i.map(n=>({...n}))};s&&(a.time=s);for(let n of a.blocks)for(let r=Math.min(n.x0,n.x1);r<=Math.max(n.x0,n.x1);r++)for(let l=Math.min(n.y0,n.y1);l<=Math.max(n.y0,n.y1);l++)this.put(r,l,n.lit?".":"+");return this.seals.push(a),this}prop(e,t,s,i,a=1,n=0,r={}){return this.props.push({name:e,x:t,y:s,z:i,s:a,ry:n,...r}),this}toRows(){return this.g.map(e=>e.join(""))}};var $h=145,qh=24,Te=new Ea($h,qh),jt=-3.2;Te.ground(0,14,3);Te.put(4,3,"S");Te.put(7,3,">");Te.coins(9,12,3);Te.ground(15,22,4);Te.arc(13,17,4,2);Te.coins(19,21,4);Te.arc(22,26,5,3);Te.ground(26,35,4);Te.put(29,4,"K");Te.stairs(32,4,3);Te.ground(35,47,7);Te.coins(33,34,7);Te.plank(39,44,10);Te.coins(39,44,11);Te.column(37,8,9);Te.liana(50,16,6);Te.arc(46,56,9,2);Te.ground(55,66,7);Te.coins(57,61,8);Te.put(58,7,"K");Te.ground(69,71,9);Te.ground(74,76,11);Te.ground(79,84,13);Te.arc(65,70,9,2);Te.arc(71,75,11,2);Te.arc(76,80,13,2);Te.liana(87,22,6);Te.arc(83,93,15,2);Te.ground(92,110,7);Te.rect(92,7,97,12);Te.stairs(102,7,5,-1);Te.coins(93,95,13);for(let o=0;o<5;o++)Te.coins(97+o,97+o,13-o);Te.coins(105,108,7);Te.put(103,7,"K");Te.ground(113,116,8);Te.arc(109,113,8,2);Te.arc(116,120,8,2);Te.plank(110,119,11);Te.coins(110,119,12);Te.ground(119,140,7);Te.coins(121,124,7);Te.put(134,7,"G");Te.liana(141,17,15,{sway:0});Te.prop("env_ruin_arch",5,jt-.1,-11,1.45,.25).prop("rock_mossy_b",1,jt,-4.6,2,.3).prop("heliconia",13.2,3,-2,1.1,0).prop("ruin_pillar_b",25,jt,-5.2,1.15,.4).prop("monstera",30.6,4,-2,1.15,.5).prop("vine_hang",39.15,13.6,-.55,2.55,.8).prop("vine_hang",44.85,13.6,-.55,2.55,2.4).prop("rock_mossy_b",51,jt,-6,2.4,1.1).prop("fern",46.5,7,2.6,1.6,1.2).prop("heliconia",61.6,7,-2,1.2,1).prop("ruin_pillar_b",72.4,jt,-5.4,1.2,1.9).prop("rock_mossy_b",77.5,jt,-6.2,2.2,.6).prop("fern",66.5,7,2.6,1.5,.3).prop("rock_mossy_b",88.5,jt,-6.5,2.6,2.2).prop("monstera",94.4,13,-2,1.2,1.6).prop("vine_hang",106.15,15.6,-.55,2.55,1.1).prop("ruin_pillar_b",111.8,jt,-5,1.1,.9).prop("heliconia",128.6,7,-2,1.25,.4).prop("fern",137.5,7,2.6,1.5,.3).prop("temple_stepped",155,jt-1,-58,1.9,-.12);var Dt={id:"umbral",name:"El umbral",seed:1771,map:Te.toRows(),lianas:Te.lianas,props:Te.props,waterfalls:[{x:40,z:-54,h:24,w:4},{x:88,z:-40,h:28,w:5}],clearStopX:140.6,anchors:{start:{x:4.5,y:3},goal:{x:134.5,y:7},edge:{x:140.6,y:7},liana:{x:141.5,y:17,tipY:2}}};var Bs=1/120,Xh=9,Jh=1.76,Zh=7.6,Qh=6e3;async function zm(o={},e={}){let{container:t,onEvent:s=()=>{},lang:i=document.documentElement.lang?.startsWith("en")?"en":"es"}=e;if(!t)throw new Error("mountGame: container is required");An(e.assetBase??"/assets/game/");let a=(X,pe={})=>{try{s(X,pe)}catch(se){console.error(se)}},n=d0(`${js()}ui.css`),r=e.focusTarget??t,l=o.renderer?e.surface??null:null,h=l?.getContext("2d",{alpha:!1})??null;getComputedStyle(t).position==="static"&&(t.style.position="relative"),t.classList.add("mg-host"),r.hasAttribute("tabindex")||(r.tabIndex=0);let c=null;o.renderer||(c=document.createElement("canvas"),c.className="mg-canvas",c.style.cssText="position:absolute;inset:0;width:100%;height:100%;display:block;touch-action:manipulation",c.setAttribute("aria-hidden","true"),t.prepend(c));let u=c0(o.quality),f=h0({renderer:o.renderer,canvas:c,tier:u,preserveDrawingBuffer:e.preserveDrawingBuffer}),p="loading",d=()=>t.contains(document.activeElement),x=f0({isActive:()=>p==="playing"&&d(),onCommand:X=>X==="pause"?We.pause():We.restart(),onAction:()=>U()}),M=new da,v=g0(),m=new ua({renderer:f.renderer,R:f,input:x,fx:M,makeHero:()=>x0(o,{driveUpdate:e.driveMara!==!1,onClaim:e.onClaimMara})});try{await m.load(Dt)}catch(X){throw f.dispose(),c?.remove(),a("lost",{reason:"load",error:String(X?.message??X)}),X}v0(m,v),o.reducedMotion&&(m.camera.shake=()=>{}),m.hideHero=!0;let g=()=>m.hero.claim(m.scene);o.mara||g(),await n;let y=m0(t,{lang:i,toolbar:e.toolbar!==!1,coinsLow:!!e.coinsLow,onAction:X=>{X==="pause"?We.pause():X==="resume"?We.resume():X==="restart"?We.restart():X==="skip"&&We.skip()}}),w=e.panels!==!1,z=e.help!==!1;t.getAttribute("aria-label")||t.setAttribute("aria-label",y.t("region")),t.getAttribute("role")||t.setAttribute("role","region"),y.setCoins(0,m.coinCount);let E=p0(y.root,{input:x,t:y.t}),H=e.touch!==!1,D=H&&matchMedia("(pointer: coarse)").matches;y.setTouch(matchMedia("(pointer: coarse)").matches);let L=X=>{let pe=X.detail?.lang;pe&&(y.setLang(pe),t.setAttribute("aria-label",y.t("region")))};document.addEventListener("portfolio-language",L);let k=e.intro!==!1,W=!1,N=!1,ae=0;function ie(){if(!k)return;if(W){y.showGoal(!0);return}W=N=!0;let X=e.introMs??Qh;y.showIntro(!0,X+1e3),ae=setTimeout(C,X)}function C(){clearTimeout(ae),N&&(N=!1,y.showIntro(!1)),p==="playing"&&k&&y.showGoal(!0)}function U(){N&&C(),p==="playing"&&!m.cutscene&&y.setTouch(x.lastDevice==="touch"||matchMedia("(pointer: coarse)").matches)}let F=0,ee=0,J=!0;function ue(){let X=t.getBoundingClientRect(),pe=Math.max(1,Math.round(X.width)),se=Math.max(1,Math.round(X.height));m.camera.hMin=se>pe*1.15?Zh:11.5,o.renderer?(R(),m.resize(f.aspect(),1)):((pe!==F||se!==ee)&&(F=pe,ee=se,f.resize(pe,se)),m.resize(pe,se)),m.camera.setBands({top:.08,bottom:E.visible||e.touchBand?se>pe?.17:.24:0}),J=!0}let ne=new j,de=0,ye=0;function R(){if(!l)return!1;let X=Math.max(1,l.clientWidth||t.clientWidth),pe=Math.max(1,l.clientHeight||t.clientHeight),se=Math.min(window.devicePixelRatio||1,e.maxDpr??{low:1,med:1.25,high:1.5}[u]),xe=Math.round(X*se),Ce=Math.round(pe*se);(l.width!==xe||l.height!==Ce)&&(l.width=xe,l.height=Ce);let Ke=f.renderer;return Ke.getSize(ne),Ke.getPixelRatio()!==1&&Ke.setPixelRatio(1),(ne.x!==xe||ne.y!==Ce)&&Ke.setSize(xe,Ce,!1),xe===de&&Ce===ye?!1:(de=xe,ye=Ce,f.resize(),m.resize(xe/Ce,1),!0)}function P(X,pe){o.renderer&&R(),m.render(X,pe),h&&h.drawImage(f.renderer.domElement,0,0,l.width,l.height)}let Y=new ResizeObserver(ue);Y.observe(t);let $=0,he=!1,re=!1,T=null,b=!1,S=0,A=null;function _(X){A?.(X,m),he&&m.player.grounded&&(he=!1,m.cutscene=!1),m.step(X)}function B(X){if(p==="disposed"||T)return!1;X=Math.min(.1,Math.max(0,X)),b&&!m.hero.claimed&&(g(),m.hideHero=!1),x.poll();let pe=p==="playing"||p==="won"||p==="skipped";if(pe){$+=X;let se=0;for(;$>=Bs&&se<12;)if(_(Bs),$-=Bs,se++,p==="paused"){$=0;break}se>=12&&($=0);let xe=m.player;y.setCoins(m.stats.coinsLevel,m.coinCount),y.setHint(p==="playing"&&xe.liana?"rope":""),p==="playing"&&y.setGoalDistance(Dt.anchors.goal.x-xe.x),y.tick(X)}return(pe||J)&&(P(pe?$/Bs:1,pe?X:0),J=!1),p==="playing"?S=0:pe&&(S+=X),p==="playing"||pe&&S<6}let O=0,K=-1,Q=e.loop?e.loop==="own":!o.director;function oe(X){O=requestAnimationFrame(oe);let pe=X/1e3;K<0&&(K=pe);let se=pe-K;K=pe,B(se)}Q&&(O=requestAnimationFrame(oe)),m.events.on(ge.LEVEL_CLEAR,X=>{p==="playing"&&(p="won",re=!0,x.release(),E.show(!1),y.showHelp(!1),y.setHint(""),y.showGoal(!1),y.showIntro(!1),w&&y.showWin(!0,{coins:X.coins,total:X.coinsTotal}),a("won",{...X,anchors:Pe()}))}),m.events.on(ge.RESCUE,X=>{X.phase==="start"&&a("fell",{x:X.fromX,y:X.fromY})});let te=()=>{p==="playing"&&We.pause({reason:"blur"})},ce=()=>{document.hidden&&te()},fe=X=>{if(p!=="playing")return;let pe=X.relatedTarget;pe&&!t.contains(pe)&&We.pause({reason:"focus"})},le=X=>{X.pointerType==="touch"&&H&&!D&&(D=!0,p==="playing"&&(E.show(!0),ue())),p==="playing"&&!d()&&r.focus({preventScroll:!0})},me=X=>{p!=="paused"||!d()||(X.code==="Escape"||X.code==="KeyP")&&(X.preventDefault(),We.resume())};addEventListener("blur",te),document.addEventListener("visibilitychange",ce),t.addEventListener("focusout",fe),t.addEventListener("pointerdown",le),e.keyboard!==!1&&(addEventListener("keydown",me),x.attach());let _e=X=>{X.preventDefault?.(),p!=="disposed"&&(We.pause({reason:"context"}),a("lost",{reason:"contextlost"}))};f.renderer.domElement.addEventListener("webglcontextlost",_e);function Pe(){return{...Dt.anchors,player:{x:m.player.x,y:m.player.y}}}function Ie(){p="playing",b=!0,g(),m.hideHero=!1,E.show(D),ue(),y.showPause(!1),y.showWin(!1),e.focusOnPlay!==!1&&r.focus({preventScroll:!0})}let ct=new j;function dt(X,pe){let se=m.camera.cam;se.updateMatrixWorld(),ct.set(X,pe,0).project(se);let xe=(ct.x+1)/2,Ce=(1-ct.y)/2;return ct.set(X,pe+Jh,0).project(se),{x:xe,y:Ce,height:Ce-(1-ct.y)/2}}function et(X){let pe=Dt.anchors.start,se=X*X;m.camera.snap({...m.player,x:pe.x,y:pe.y+1.65*(1-se),vx:0,vy:0,facing:1,grounded:!0,liana:null},m.level);let xe=Math.min(6.5,m.camera.halfW*.67)*(1-be.smoothstep(X,.24,1));for(let Ce of[m.camera.pose0,m.camera.pose1])Ce.p.x-=xe,Ce.l.x-=xe;m.camera.interpolate(1)}let We={get status(){return p},get canvas(){return l??c},get started(){return b},get playing(){return p==="playing"},get finished(){return p==="won"},get scene(){return m.scene},get camera(){return m.camera.cam},get anchors(){return Pe()},get stats(){return{...m.stats,coinsTotal:m.coinCount}},update(X){return B(X)},render(){ue(),J=!0,B(0)},resize:ue,focus(){r.focus({preventScroll:!0})},key(X,pe){pe&&p!=="playing"||(x.setTouch(X,pe),x.lastDevice="keyboard")},project(X,pe,se=0){let xe=ct.set(X,pe,se).project(m.camera.cam),Ce=t.getBoundingClientRect();return{x:(xe.x+1)/2*Ce.width,y:(1-xe.y)/2*Ce.height}},setSound(X){v.on=X},get mara(){return m.hero.mara},drop(X,{hidden:pe=!1}={}){if(b||p==="disposed")return;let se=m.player,xe=Dt.anchors.start,Ce=X*X;se.x=se.px=xe.x-.35*(1-X),se.y=se.py=xe.y+5.25*(1-Ce),se.vx=0,se.vy=X>=1?0:-5-11*X,se.grounded=X>=1,se.facing=1,m.hideHero=pe,pe||g(),o.renderer&&R(),et(X),m.pose(1,1/60),et(X),f.render(m.scene,m.camera.cam),h&&h.drawImage(f.renderer.domElement,0,0,l.width,l.height),J=!1},landingFrame(){return o.renderer&&R(),et(1),dt(Dt.anchors.start.x,Dt.anchors.start.y)},departureFrame(){let X=m.player;return{...dt(X.x,X.y),facing:X.facing}},take(){if(T)return T;let X=We.departureFrame();if(!Number.isFinite(X.x)||X.x<0||X.x>1||X.y<0||X.y>1)return null;let pe=p==="playing";pe&&We.pause({reason:"story"});let se=m.player;m.hideHero=!0,P(1,0),m.hero.release();let xe={pose:X,world:{x:se.x,y:se.y,z:0},rope:We.ropeCurve(),restore(Ce){T===xe&&(T=null,m.hideHero=!1,J=!0,Ce&&(g(),pe?We.resume():B(0)))}};return T=xe,xe},releaseHero(){m.hero.release(),J=!0},ropeCurve(){let X=Dt.anchors.liana;return new ji(new j(X.x,X.y,0),new j(X.x,X.tipY,0))},start({fromDrop:X=!0}={}){if(p==="disposed"||p==="playing"||T)return;if(p==="paused"){We.resume();return}p!=="ready"&&m.resetLevel();let pe=m.player,se=Dt.anchors.start;pe.x=pe.px=se.x,pe.vx=0,pe.facing=1,X?(pe.y=pe.py=se.y+Xh,pe.vy=-2,pe.grounded=!1,m.cutscene=!0,he=!0):(pe.y=pe.py=se.y,pe.vy=0,pe.grounded=!0,m.camera.snap(pe,m.level)),$=0,Ie(),z&&!k&&y.showHelp(!0),ie(),a("started",{fromDrop:X})},pause({reason:X="user"}={}){p==="playing"&&(p="paused",x.release(),E.show(!1),y.setHint(""),y.showGoal(!1),N&&(N=!1,clearTimeout(ae),y.showIntro(!1)),w&&y.showPause(!0),J=!0,a("paused",{reason:X}))},resume(){p!=="paused"||T||(Ie(),k&&y.showGoal(!0),a("resumed"))},restart(){p==="disposed"||p==="loading"||(T&&T.restore(!1),x.release(),m.resetLevel(),he=!1,m.cutscene=!1,re=!1,$=0,Ie(),z&&!k&&y.showHelp(!0),ie(),a("restarted"))},skip(){p==="disposed"||p==="loading"||(T&&T.restore(!1),x.release(),E.show(!1),y.showPause(!1),y.showHelp(!1),y.setHint(""),y.showGoal(!1),N&&(N=!1,clearTimeout(ae),y.showIntro(!1)),b=!0,he=!1,m.cutscene=!1,g(),m.hideHero=!1,m.finishAtEdge(),p="skipped",y.showWin(!1),J=!0,a("skipped",{anchors:Pe()}))},dispose(){p!=="disposed"&&(p="disposed",cancelAnimationFrame(O),Y.disconnect(),x.detach(),removeEventListener("blur",te),document.removeEventListener("visibilitychange",ce),t.removeEventListener("focusout",fe),t.removeEventListener("pointerdown",le),removeEventListener("keydown",me),document.removeEventListener("portfolio-language",L),clearTimeout(ae),f.renderer.domElement.removeEventListener("webglcontextlost",_e),E.dispose(),y.dispose(),v.on=!1,m.dispose(),f.dispose(),c?.remove(),t.classList.remove("mg-host"))},get _debug(){return{game:m,input:x,R:f,tier:u,wonSent:re,onStep(X){A=X},holdIntro(X){clearTimeout(ae),y.showIntro(X,1e9),X&&y.showGoal(!1)},place(X,pe){let se=m.player;se.x=se.px=X,se.y=se.py=pe,se.vx=se.vy=0,m.camera.snap(se,m.level);for(let xe=0;xe<30;xe++)m.step(Bs);P(1,Bs)},flush(){let X=f.renderer.getContext();X.readPixels(0,0,1,1,X.RGBA,X.UNSIGNED_BYTE,new Uint8Array(4))},freeze(X){Q&&(cancelAnimationFrame(O),X||(K=-1,O=requestAnimationFrame(oe)))}}}};return ue(),p="ready",J=!0,Q||B(0),a("ready",{anchors:Pe(),tier:u,sharedRenderer:!!o.renderer}),We}export{Mi as FULL_GAME_URL,zm as mountGame};
