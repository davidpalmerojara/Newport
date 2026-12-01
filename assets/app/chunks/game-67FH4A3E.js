import{b as ln,h as Ro,o as cn}from"./chunk-OER26HOK.js";import{a as hn}from"./chunk-6I6YQMCX.js";import{a as Pe,c as ko}from"./chunk-WIXXVZQO.js";import{$ as Da,$b as Va,$d as dt,$e as Qa,Ad as V,B as Pa,Cd as xo,Ce as He,Dd as Ka,Ee as bo,F as Ga,Fd as $a,Fe as De,Gc as Bt,Ge as Os,Ha as Yt,Hd as Me,Ne as Es,Pa as Ia,Qd as Ae,Rd as Ws,Re as Xa,Sd as Ve,Wb as vo,Xe as Wt,Xf as tn,Ye as Ja,Ze as Eo,Zf as To,_e as Za,aa as Fa,ac as ts,ae as we,ag as sn,ba as Ba,bf as Je,ca as Wa,da as Na,dc as ja,dd as Ee,de as qa,df as $t,dg as on,ea as Oa,ed as Ge,ef as be,eg as So,eh as _t,fa as go,fd as st,fe as yo,fh as qt,gd as j,ge as it,gf as Lt,i as Aa,id as Ya,if as Us,kh as rn,l as ws,lf as xt,lg as an,m as bs,mf as ze,n as Qe,nd as Ct,nf as en,o as Ha,pd as Kt,pe as wo,q as Et,rf as Ms,t as za,ud as qe,uf as Mo,ug as nn,v as La,va as Bs,vd as vt,xe as Ns,ya as Ua,yd as Be}from"./chunk-SFDVSQPB.js";import{a as R0}from"./chunk-VC46IEJQ.js";var Co=class{constructor(){this.map=new Map}on(e,t){return this.map.has(e)||this.map.set(e,new Set),this.map.get(e).add(t),()=>this.map.get(e)?.delete(t)}emit(e,t){let s=this.map.get(e);if(s)for(let i of[...s])i(t);let a=this.map.get("*");if(a)for(let i of[...a])i({name:e,payload:t})}clear(){this.map.clear()}},ve={JUMP:"jump",LAND:"land",SKID:"skid",STEP:"step",WALL_SLIDE:"wallSlide",GROUND_POUND:"groundPound",GLIDE:"glide",LIANA:"liana",SLAB:"slab",RAFT:"raft",SEAL:"seal",BOSS:"boss",COIN:"coin",GEM:"gem",BLOCK_HIT:"blockHit",BLOCK_BREAK:"blockBreak",STOMP:"stomp",ENEMY_DEFEAT:"enemyDefeat",POWERUP_SPAWN:"powerupSpawn",POWERUP:"powerup",HURT:"hurt",DIE:"die",DOOM:"doom",RESPAWN:"respawn",CHECKPOINT:"checkpoint",ENEMY_ALERT:"enemyAlert",ENEMY_ACT:"enemyAct",RESCUE:"rescue",HEARTS:"hearts",HELP_OFFER:"helpOffer",DIFFICULTY:"difficulty",SPRING:"spring",GOAL:"goal",LEVEL_START:"levelStart",LEVEL_CLEAR:"levelClear",SCORE:"score",LIFE:"life",TIME_WARN:"timeWarn",PAUSE:"pause",UI_MOVE:"uiMove",UI_CONFIRM:"uiConfirm",UI_BACK:"uiBack",SHAKE:"shake",HITSTOP:"hitstop",SOUND_CUE:"soundCue"};var Fe={EMPTY:0,SOLID:1,ONEWAY:2,BLOCK:3,SPIKE:4,STONE:5,CRUMBLE:6,BOSS:7};var Mi=class{constructor(e,t){this.w=e,this.h=t,this.t=new Uint8Array(e*t)}inBounds(e,t){return e>=0&&t>=0&&e<this.w&&t<this.h}get(e,t){return e<0||e>=this.w?Fe.SOLID:t<0||t>=this.h?Fe.EMPTY:this.t[t*this.w+e]}set(e,t,s){if(this.inBounds(e,t)){let a=t*this.w+e;this.t[a]!==s&&(this.t[a]=s,this.rev=(this.rev||0)+1)}}isSolid(e,t){let s=this.get(e,t);return s===Fe.SOLID||s===Fe.BLOCK||s===Fe.STONE||s===Fe.CRUMBLE||s===Fe.BOSS}isCrumble(e,t){return this.get(e,t)===Fe.CRUMBLE}isOneWay(e,t){return this.get(e,t)===Fe.ONEWAY}isHazard(e,t){return this.get(e,t)===Fe.SPIKE}};function un(o){let e=o.map,t=e.length,s=Math.max(...e.map(h=>h.length)),a=new Mi(s,t),i=[],n={x:2.5,y:2};for(let h=0;h<t;h++){let l=e[h],u=t-1-h;for(let f=0;f<s;f++){let p=l[f]??".";switch(p){case"#":a.set(f,u,Fe.SOLID);break;case"%":a.set(f,u,Fe.STONE);break;case"=":a.set(f,u,Fe.ONEWAY);break;case"x":a.set(f,u,Fe.SPIKE);break;case"&":a.set(f,u,Fe.BOSS);break;case":":a.set(f,u,Fe.CRUMBLE),i.push({ch:p,x:f+.5,y:u,tx:f,ty:u});break;case"B":case"P":case"M":a.set(f,u,Fe.BLOCK),i.push({ch:p,x:f+.5,y:u,tx:f,ty:u});break;case"S":n={x:f+.5,y:u};break;case".":case" ":break;default:i.push({ch:p,x:f+.5,y:u,tx:f,ty:u})}}}let r=[];i.forEach((h,l)=>{h.ch==="J"&&r.push(l)});let c=r.map(h=>i[h]).sort((h,l)=>h.tx-l.tx||l.ty-h.ty);return r.forEach((h,l)=>{i[h]=c[l]}),{map:a,spawns:i,start:n,width:s,height:t,def:o}}function Nt(o,e=Fe.SOLID){let t=new Uint8Array(o.w*o.h),s=[],a=(i,n)=>o.inBounds(i,n)&&o.t[n*o.w+i]===e&&!t[n*o.w+i];for(let i=o.h-1;i>=0;i--)for(let n=0;n<o.w;n++){if(!a(n,i))continue;let r=1;for(;a(n+r,i);)r++;let c=1;e:for(;i-c>=0;){for(let l=0;l<r;l++)if(!a(n+l,i-c))break e;c++}for(let l=0;l<c;l++)for(let u=0;u<r;u++)t[(i-l)*o.w+n+u]=1;let h=[...Array(r)].some((l,u)=>!o.isSolid(n+u,i+1));s.push({x0:n,x1:n+r,yBottom:i-c+1,yTop:i+1,topExposed:h})}return s}var D={skyZenith:2787048,skyMid:6272238,skyHorizon:14086866,sunCore:16774095,sunGlow:16761950,cloudLit:16775920,cloudShade:11123929,cloudRim:16769184,sunLight:16769192,hemiSky:10476747,hemiGround:7311162,rimWarm:16764806,fog:8373926,godRay:16773304,grassTop:5226038,grassMid:2595400,grassDeep:1011262,grassTip:11067966,leafDark:741940,leafTeal:1348222,mossJade:4177791,mossLime:10147386,stoneLight:14733222,stoneMid:12099449,stoneDark:7692620,stoneTeal:8825756,stoneShadow:3879232,stoneCream:14733222,stonePeach:13216640,stoneCoral:11045736,stoneTerracotta:9073240,glyphGlow:4063176,earth:5913126,rootBrown:7029288,waterShallow:4253380,waterMid:1225644,waterDeep:681600,waterFoam:16777215,caustic:14876656,woodLight:12089925,woodDark:6175266,rope:14267002,flowerMagenta:16723855,flowerRed:16726570,flowerOrange:16747034,flowerYellow:16765503,flowerWhite:16774374,flowerViolet:9067519,gold:16761370,goldLight:16773242,goldDark:12085760,jade:3137696,gem:3531775,heroSkin:13931624,heroHair:5185302,heroJacket:15124106,heroShirt:3108710,heroPants:2503262,heroScarf:14950190,heroScarfDark:10687007,heroLeather:8013092,heroBoots:4663835,heroAccent:16751146,heroLens:8380671,uiInk:1254428,uiCream:16774364,uiGold:16761370,uiRed:14950190,uiJade:3135136};var Xt=null;function Is(){if(Xt)return Xt;let o=256,e=new Uint8Array(o*4);for(let t=0;t<o;t++){let s=t/(o-1),a=(r,c,h)=>{let l=Math.min(1,Math.max(0,(h-r)/(c-r)));return l*l*(3-2*l)},i=.52+.3*a(.4,.52,s)+.18*a(.62,.8,s),n=Math.round(i*255);e[t*4]=n,e[t*4+1]=n,e[t*4+2]=n,e[t*4+3]=255}return Xt=new qa(e,o,1,Ia),Xt.magFilter=Bs,Xt.minFilter=Bs,Xt.generateMipmaps=!1,Xt.needsUpdate=!0,Xt}var Ye={low:!1};function pn(o){Ye.low=o==="low"}var Le={uSunDirView:{value:new j(.5,.6,.4)},uTime:{value:0},uGloss:{value:1}},fn=new j;function dn(o,e,t){fn.copy(e).transformDirection(o.matrixWorldInverse),Le.uSunDirView.value.copy(fn),Le.uTime.value=t}function We(o={}){let e=new Ms({color:o.color??16777215,vertexColors:!!o.vertexColors,gradientMap:Is(),map:o.map??null,emissive:o.emissive??0,emissiveIntensity:o.emissiveIntensity??1,transparent:!!o.transparent,opacity:o.opacity??1,side:o.side??ws}),t=o.rim??.55,s=new V(o.rimColor??D.rimWarm),a=o.rimPower??3,i=o.sheen??.18,n=o.spec??0,[r,c,h]=o.softSpec?[10,.25,.95]:[60,.5,.62],l=()=>Ye.low&&t<.8,u={uRim:{value:t},uRimColor:{value:s},uRimPower:{value:a},uSheen:{value:i},uSheenColor:{value:new V(D.hemiSky)},uSpec:{value:n},uSpecShape:{value:new j(r,c,h)}};return e.onBeforeCompile=f=>{l()||(f.uniforms.uSunDirView=Le.uSunDirView,Object.assign(f.uniforms,u),f.uniforms.uGloss=Le.uGloss,f.fragmentShader=f.fragmentShader.replace("#include <common>",`#include <common>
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
#include <opaque_fragment>`))},e.customProgramCacheKey=()=>l()?"toon-v2-lite":"toon-v2",e.userData.toonLite=l,e.userData.toonU=u,e}function C0(o=2758224,e=.03){return new ze({uniforms:{uColor:{value:new V(o)},uThickness:{value:e}},vertexShader:`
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
      }`,side:bs,polygonOffset:!0,polygonOffsetFactor:2,polygonOffsetUnits:4})}function At(o,e=2758224,t=.03){let s=C0(e,t),a=[];o.traverse(i=>{i.isMesh&&!i.userData.noOutline&&!i.userData.isOutline&&a.push(i)});for(let i of a){let n=new we(i.geometry,s);n.userData.isOutline=!0,n.castShadow=!1,n.receiveShadow=!1,i.add(n)}return s}var ot=o=>new V(o);function Ke(o,e){let t=Math.sin(o*127.1+e*311.7)*43758.5453;return t-Math.floor(t)}function je(o,e){let t=Math.floor(o),s=Math.floor(e),a=o-t,i=e-s,n=a*a*(3-2*a),r=i*i*(3-2*i),c=Ke(t,s),h=Ke(t+1,s),l=Ke(t,s+1),u=Ke(t+1,s+1);return c+(h-c)*n+(l-c)*r+(c-h-l+u)*n*r}var Ts,_o,mn=`
varying vec3 vWPos; varying vec3 vWNrm; varying float vTopDist; varying float vMossK;`,_0=`
float h21(vec2 p){ p = fract(p*vec2(123.34, 456.21)); p += dot(p, p+45.32); return fract(p.x*p.y); }
float vn(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.0-2.0*f);
  return mix(mix(h21(i),h21(i+vec2(1,0)),f.x), mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x), f.y); }`;function gn(o,e,t,s,a=""){let i=o.onBeforeCompile;return o.onBeforeCompile=n=>{i(n),Object.assign(n.uniforms,o.userData.extraUniforms||{}),n.vertexShader=n.vertexShader.replace("#include <common>","#include <common>"+mn+`
attribute float topDist;`+(o.userData.mossK?`
attribute float mossK;`:"")).replace("#include <begin_vertex>",`#include <begin_vertex>
  vWPos = (modelMatrix * vec4(transformed, 1.0)).xyz; vWNrm = normalize(mat3(modelMatrix) * objectNormal); vTopDist = topDist;
  vMossK = ${o.userData.mossK?"mossK":"1.0"};`),n.fragmentShader=n.fragmentShader.replace("#include <common>","#include <common>"+mn+_0+t).replace("#include <color_fragment>",`#include <color_fragment>
`+s).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
`+(Ye.low?"":a))},o.customProgramCacheKey=()=>Ye.low?e+"-lite":e,o}var A0=`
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
}`;function zo(){return Ts||(Ts=We({vertexColors:!0,rim:.4,sheen:.12}),Ts.userData.mossK=!0,Ts.userData.extraUniforms={uStoneA:{value:ot(D.stoneLight)},uStoneB:{value:ot(D.stoneMid)},uStoneC:{value:ot(D.stoneTeal)},uStoneDark:{value:ot(D.stoneShadow)},uMoss:{value:ot(D.mossJade)},uMossLime:{value:ot(D.grassMid)},uGlyph:{value:ot(D.glyphGlow)},uEarth:{value:ot(D.earth)}},gn(Ts,"rock-masonry-v3",A0,`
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
}`),_o=We({vertexColors:!0,rim:.6,sheen:.1,spec:.04}),_o.userData.extraUniforms={uLime:{value:ot(D.grassTip)},uDeep:{value:ot(D.grassDeep)},uJade:{value:ot(D.mossJade)}},gn(_o,"grass-top-v3","uniform vec3 uLime; uniform vec3 uDeep; uniform vec3 uJade;",`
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
}`)),{rock:Ts,grass:_o}}var wt=1.72,at=Math.fround,Ti=o=>at(o-Math.floor(o));function ft(o,e){let t=Ti(at(o*at(.1031))),s=Ti(at(e*at(.1031))),a=t,i=at(at(t*at(s+at(33.33)))+at(s*at(a+at(33.33)))+at(a*at(t+at(33.33))));return t=at(t+i),s=at(s+i),a=at(a+i),Ti(at(at(t+s)*a))}function Ss(o,e){let t=wt,s=2.05,a=Math.floor(e/t),i=a*t,n=ft(a,3.7)*9,r=o+n,c=Math.floor(r/s),h=c*s+(ft(c,a)-.5)*s*.5,l=(c+1)*s+(ft(c+1,a)-.5)*s*.5,u=c;r<h?(l=h,u=c-1,h=u*s+(ft(u,a)-.5)*s*.5):r>l&&(h=l,u=c+1,l=(u+1)*s+(ft(u+1,a)-.5)*s*.5);let f=h,p=l,d=i,y=i+t,E=0,g=null;if(ft(u*1.7+.3,a*2.3+5.1)<.16&&p-f<2.4)E=1;else{g=i+t*(.4+ft(a,8.1)*.2)+(ft(u,a+.5)-.5)*.12;let b=e>=g?1:0;if(b?d=g:y=g,ft(u*3.1+b,a*1.3+2)<.38&&p-f>1.5){let x=f+(p-f)*(.35+ft(u+b*7,a+4)*.3);r<x?p=x:f=x}}let v=Math.floor((f+p)*3),m=Math.floor((d+y)*3);return{x0:f-n,x1:p-n,y0:d,y1:y,kind:E,split:g,bh:ft(v+.37,m+.37),bh2:ft(v+5.9,m+5.9)}}var vn=o=>o.bh>.57&&o.bh<.85,Ci=(o,e,t)=>-e*t+o*.37+11;function H0(o,e,t){let s=[],a=[],i=(p,d,y,E)=>{let g=s.length/3;for(let m=0;m<d.length;m++)for(let b=0;b<p.length;b++)s.push(...y(p[b],d[m]));let v=p.length;for(let m=0;m+1<d.length;m++)for(let b=0;b+1<v;b++){let x=g+m*v+b,H=x+1,M=x+v,A=M+1;E?a.push(x,M,H,H,M,A):a.push(x,H,M,H,A,M)}},n=o[0],r=o[o.length-1],c=e[0],h=e[e.length-1],l=t[0],u=t[t.length-1];i(o,e,(p,d)=>[p,d,u],!1),i([n,r],[c,h],(p,d)=>[p,d,l],!0),i(t,e,(p,d)=>[r,d,p],!0),i(t,e,(p,d)=>[n,d,p],!1),i(o,t,(p,d)=>[p,h,d],!0),i([n,r],[l,u],(p,d)=>[p,c,d],!1);let f=new Ve;return f.setAttribute("position",new Ae(s,3)),f.setIndex(a),f}function Si(o,e,t,s){let a=[o],i=o+t,n=e-t;if(n-i>.02){a.push(i);let r=Math.max(1,Math.round((n-i)/s));for(let c=1;c<r;c++)a.push(i+(n-i)*c/r);a.push(n)}return a.push(e),a}function _i(o){let e=o.cap!==!1,t=e?o.yTop-.12:o.yTop,s=o.seed??0,a=[o.yBottom],i=e?.6:.3,n=.8,r=o.x1-o.x0<=4.5&&o.yTop-o.yBottom>=5;if(r){let l=[];for(let p=Math.ceil(o.yBottom/wt+1e-6)-1;p*wt<t;p++){let d=p*wt;d>o.yBottom&&l.push(d);let y=!0,E=0,g=0,v=m=>{let b=Ss(m,d+.86);b.kind?y=!1:(E+=b.split,g++)};for(let m=o.x0+.05;m<o.x1;m+=.2)v(m);for(let m=o.z0+.05;m<o.z1;m+=.25)v(Ci(o.x0,m,-1)),v(Ci(o.x1,m,1));if(y&&g){let m=E/g;m>o.yBottom&&l.push(m)}}l.sort((p,d)=>p-d);let u=o.yBottom,f=0;for(;;){let p=u+(u===o.yBottom?Math.max(n,1.2):1.2),d=l.filter(E=>E>=p&&E<=u+3.5&&t-E>=i),y=d.length?d[Math.floor(Ke(s*1.31+f++*.77,o.x0*.19+3.3)*d.length)]:l.find(E=>E>=p&&t-E>=i);if(y===void 0)break;a.push(y),u=y}}else for(let l=Math.ceil(o.yBottom/wt+1e-6);l*wt<t-1e-6;l++){let u=l*wt;u-a[a.length-1]<(a.length===1?n:.3)||t-u<i||a.push(u)}a.push(t);let c=o.x1-o.x0<2.5,h=[];for(let l=0;l+1<a.length;l++){let u=a[l],f=a[l+1],p=l+2===a.length,d=Math.round(u/wt*8),y=Ke(d*1.37+s*.71,o.x0*.13+2.1),E=Ke(d*2.11+s,o.x1*.17+5.3),g=Ke(d*.73+s*1.9,o.x0*.29+8.7),v=Ke(d*3.3+s*.3,11.1),m=r?.5:1;h.push({y0:u,y1:f,top:p,dz:p&&e?v*.03:(v-.5)*.04,dxL:(c?.35:m)*(y*.13-.02),dxR:(c?.35:m)*(E*.13-.02),c:Math.min((.07+g*.08)*(r?.6:1),(f-u)*.3)})}if(e&&h.length>1){let l=h[h.length-1],u=h[h.length-2];u.dxL=Math.min(u.dxL,l.dxL),u.dxR=Math.min(u.dxR,l.dxR)}return{yTop:t,courses:h,capped:e,seed:s,column:r}}function ki(o,e,t){let s=t*(.5+.8*je(o*3.3+e*1.9,2.7)),a=.34,i=Math.floor(o/a);if(Ke(i*1.93+e*.37,5.1)<.34){let r=(o/a-i-.2-.25*Ke(i,e+2.2))/(.3+.3*Ke(i+.5,e));r>0&&r<1&&(s=Math.max(s,(.1+.14*Ke(i+.7,e+1.1))*Math.pow(Math.sin(Math.PI*r),.35)))}return s}var z0=.12;function L0(o,e,t){let s=[];for(let a=o,i=0;a<e&&i<600;i++){let n=Ss(a,t),r=Math.max(n.x1,a+.02);s.push({u0:a,u1:r,b:n}),a=r+1e-4}return s}function P0(o,e,t){let a=[];for(let i=Math.floor((o-1)/2.9);i<=Math.floor((e+1)/2.9);i++){let n=ft(i,51.3);if(n>=.62)continue;let r=1.2+3.4*ft(i,2.2);if(t>r+.1)continue;let h=(i+.3+.4*ft(i,9.9))*2.9+.22*Math.sin(t*1.4+n*20)+.1*Math.sin(t*3.3+n*7)+(n-.3)*.25*t;a.push(h);let l=.4+r*.3;t>l&&t<r*.75+.1&&a.push(h+(ft(i,6.6)>.5?1:-1)*(t-l)*.4)}return a}function G0(o,e,t){let{courses:s,seed:a}=e,i=[],n=t>.9;for(let c=0;c+1<s.length;c++){let h=s[c].y1,l=h-Math.min(z0,(h-s[c].y0)*.5),u=o.yTop-.12-h,f=n?P0(o.x0,o.x1,Math.max(0,u)):[],p=e.column?.5:1,d=u<4&&t>.9||o.ends&&o.cap===!1&&u<2.2,y=(v,m)=>{let b=0,x=()=>Ke(a*3.71+c*17.3+m+b++*.618,h*1.37+o.x0*.11+5.5),H=x()<.5,M=0,A=0,F=()=>{M=0,A=(x()<.7?1:-1)*(.035+.055*x())*p};F();for(let z of v)(M>=4||M>0&&x()<.45)&&(H=!H,F()),M++,z.flush=H||m===0&&f.some(L=>L>z.u0-.2&&L<z.u1+.2),z.step=z.flush?0:A,z.r=z.flush?.1:.5+.55*x(),d&&(z.flush=!0,z.step=0,z.r=.1);if(!d&&v.length>=3&&v.every(z=>z.flush===v[0].flush)){let z=v[Math.floor(v.length/2)];z.flush=!z.flush,z.step=z.flush?0:A||.05*p,z.r=z.flush?.1:.8}return v},E=y(L0(o.x0-.4,o.x1+.4,l),0),g=(v,m,b)=>{let x=[],H=null;for(let M=o.z0-.3;M<=o.z1+.3+1e-6;M+=.04){let A=Ss(Ci(v,M,m),l);(!H||A.x0!==H.b.x0)&&(H={u0:M,u1:M,b:A},x.push(H)),H.u1=M}return y(x,b)};i.push({Y:h,front:E,L:g(o.x0,-1,17.3),R:g(o.x1,1,29.1)})}return{joints:i,at:(c,h)=>{for(let l of c)if(h<=l.u1+5e-5)return l;return c[c.length-1]}}}function D0(o){let e=o.detail??1,t=_i(o),{capped:s,seed:a}=t,i=s?bn(o,t):null,n=i?i.feats.filter(E=>E.set):[],r=Ke(a*1.7+o.x0*.37,6.1),c=o.x1-o.x0>=1.9&&o.yTop-o.yBottom>=2.5,h=o.moss??(s?1:c&&r<.4?.92+r*.2:.62+Ke(a*2.3+o.x0,3.3)*.16),l=null;if(t.column&&s&&o.moss===void 0){let E=o.yTop-o.yBottom,g=o.x1-o.x0,v=Ke(a*2.9+o.x0*.61,12.7),m=Ee.clamp(E*(.45+.2*Ke(a*1.3,4.9)),2.5,8),b=Math.min(.42+.26*Ke(a,o.x0+1.7),g*.3);l={xt:o.x0+b+.1+v*(g-2*b-.2),hw:b,K:m/.5,Lt:m,ph:v*6.28},l.at=(x,H)=>{let M=l.xt+.16*Math.sin(H*.9+l.ph)+.07*Math.sin(H*2.3+l.ph*2);return Math.pow(Ot((x-M)/l.hw),1.6)}}let u=[],f=(E,g,v,m)=>{for(let b of g)b>v&&b<m&&E.push(b);return E.sort((b,x)=>b-x),E.filter((b,x)=>x===0||b-E[x-1]>.012||x===E.length-1)},p=G0(o,t,h),d=t.courses.length;for(let E of t.courses){let{y0:g,y1:v,top:m,dz:b,dxL:x,dxR:H,c:M}=E,A=o.x0-x,F=o.x1+H,z=o.z1+b,L=o.z0,U=Si(A,F,M,1/(1.5*e)),G=Si(g,v,M,1/(2.2*e)),K=[L,z-M,z],te=t.courses.indexOf(E),C=te+1<d?p.joints[te]:null,O=te>0?p.joints[te-1]:null,B=!Ye.low&&s&&te===d-2,se=o.yTop-v<4.6,ie=!!O&&O.front.some(w=>w.flush),he=(w,T)=>{if(!C)return 0;let _=Ee.clamp(T,g+.01,v-.01),R=Ss(w,_),W=p.at(C.front,w),N=W.b,$=W.flush?0:W.step;return B&&($+=(Ke(N.x0*1.37+.2,N.y0*2.11+7.7)-.5)*(W.flush?.02:.06)),(N.x0!==R.x0||N.y0!==R.y0)&&($*=Ee.clamp((T-g)/Math.max(.05,N.y0-g),0,1)),O&&p.at(O.front,w).flush&&($*=St(g+.02,g+.34,T)),$};if(se&&(C||O)&&!Ye.low){let w=[],T=(_,R,W)=>{for(let N=0;N+1<_.length;N++){let $=_[N],Q=_[N+1];if(!R&&$.flush===Q.flush&&Math.abs($.r-Q.r)<.06)continue;let ae=($.u1+Q.u0)/2;W.push(ae-.04,ae+.04)}};for(let _ of[C,O])_&&T(_.front,!!(B&&_===C),w);if(C){let _=[];for(let R=Math.floor(g/wt);R*wt<v;R++){let W=R*wt+wt*(.4+ft(R,8.1)*.2);_.push(W-.07,W+.07)}G=f(G,_,g+M+.03,v-M*.3-.03)}ie&&C&&(G=f(G,[g+.17,g+.34],g+M+.02,v-M-.02)),U=f(Si(A,F,M,1/e),w,A+M+.02,F-M-.02)}let ne=m&&n.length>0,de=n.length>0&&v>o.yTop-1.9;if(de){let w=[];for(let T of n)for(let _=T.c-T.hw*2;_<=T.c+T.hw*2;_+=ne&&Math.abs(_-T.c)<T.hw*1.05?.09:.2)w.push(_);U=f(U,w,A+M+.02,F-M-.02)}if(ne){G=f(G,[v-.08,v-.2,v-.34],g+M+.03,v-.02),K=f(K,[z-.08,z-.2,z-.34,z-.5,z-.7],L+.05,z-.02);let w=[];for(let T of n)for(let _ of T.cuts)w.push(_-.05,_-.02,_,_+.02,_+.05);U=f(U,w,A+M+.02,F-M-.02)}let xe=m&&!s&&!o.ends,k=E===t.courses[0]&&s&&o.yBottom>-2,P=k?Math.min(.34,(v-g)*.4):0;if(k&&(G=f(G,[g+.05,g+.12,g+.2,g+.3,g+.4].filter(w=>w<g+P+.02),g+.02,v-M-.03),K=f(K,[z-.05,z-.12,z-.2,z-.3],L+.05,z-.02),U=f(U,[A+.06,A+.15,A+.26,F-.06,F-.15,F-.26],A+.02,F-.02)),xe){let w=[];for(let _=A+.04;_<F-.04;_+=.1)w.push(_);U=f(U,w,A+.02,F-.02),G=f(G,[v-.05,v-.12,v-.22,v-.34],g+M+.03,v-.02);let T=[];for(let _=L+.3;_<z-.4;_+=.3)T.push(_);K=f(K,[...T,z-.05,z-.12,z-.22,z-.34,L+.12,L+.25],L+.02,z-.02),U=f(U,[A+.05,A+.12,A+.22,F-.05,F-.12,F-.22],A+.02,F-.02)}if(l&&v>o.yTop-l.Lt-1){let w=[];for(let T=l.xt-l.hw-.25;T<=l.xt+l.hw+.25;T+=.1)w.push(T);U=f(U,w,A+M+.02,F-M-.02)}if(l&&v>o.yTop-l.Lt-1){let w=[];for(let T=g+.2;T<v-.2;T+=.45)w.push(T);G=f(G,w,g+M+.03,v-M-.03)}let Y=H0(U,G,K),J=Y.attributes.position,ue=new Float32Array(J.count*3),re=new Float32Array(J.count),S=new Float32Array(J.count).fill(h);for(let w=0;w<J.count;w++){let T=J.getX(w),_=J.getY(w),R=J.getZ(w),W=Math.abs(R-z)<1e-5,N=Math.abs(T-A)<1e-5,$=Math.abs(T-F)<1e-5,Q=Math.abs(_-g)<1e-5,ae=Math.abs(_-v)<1e-5,oe=0,le=T,pe=_,ce=R,me=Z=>Z?p.at(Z.front,le).r:1,ge=Z=>Z?p.at(N?Z.L:Z.R,ce).r:1,_e=1;if(W&&(N||$||Q&&!k||ae&&!m)){let Z=N||$?1:0;Q&&!k&&(Z=Math.max(Z,me(O))),ae&&!m&&(Z=Math.max(Z,me(C))),R-=M*Z,oe=1,!N&&!$&&(_e=Math.min(1,Z))}if((N||$)&&(Q&&!k||ae&&!m)){let Z=Math.max(Q&&!k?ge(O):0,ae&&!m?ge(C):0);T+=(N?1:-1)*M*.8*Z,oe=1,W||(_e=Math.min(1,Z))}m&&!s&&ae&&(W||N||$)&&(oe=Math.max(oe,.6)),m&&s&&ae&&(N||$)&&(T+=N?.05:-.05,_-=.035);let Ne=0,Ie=0;if(ne&&T>A+M&&T<F-M){Ne=i.setMask(T);let Z=i.crumble(T);Ie=Z.crack*Ne;let fe=Ne*Math.max(.04,.1+Z.drop+Z.side)+Ie*.07,ke=ys=>Ne*Z.tilt*Ee.clamp((ys-(z-.7))/.7,0,1),Re=v-fe-ke(z);ae&&(_-=fe+ke(R));let $e=Ne*Z.r*(.06+.2*je(T*4.1+a*1.7,4.4)+.12*Math.pow(je(T*9.3+a,7.7),2)),Dt=R-(z-$e),Ft=_-(Re-$e);if($e>.01&&Dt>0&&Ft>0){let ys=Math.hypot(Dt,Ft),_a=$e/ys;R=z-$e+Dt*_a,_=Re-$e+Ft*_a,oe=Math.max(oe,.5)}}if(k&&_<g+P+1e-6){let Z=P*(.55+.45*je(T*1.9+a,3.1)),fe=P*(.6+.4*je(R*2.3+a,6.2)),ke=($e,Dt,Ft)=>Ft>.01&&$e>0&&Dt>0?Ft/Math.hypot($e,Dt):0,Re=ke(R-(z-Z),g+Z-_,Z);Re&&(R=z-Z+(R-(z-Z))*Re,_=g+Z-(g+Z-_)*Re,oe=Math.max(oe,.7)),Re=ke(A+fe-T,g+fe-_,fe),Re&&(T=A+fe-(A+fe-T)*Re,_=g+fe-(g+fe-_)*Re,oe=Math.max(oe,.7)),Re=ke(T-(F-fe),g+fe-_,fe),Re&&(T=F-fe+(T-(F-fe))*Re,_=g+fe-(g+fe-_)*Re,oe=Math.max(oe,.7))}let gt=0;if(xe&&_>v-.4){gt=1,ae&&!W&&!N&&!$&&(_+=(je(T*3.7+a,R*3.7)-.5)*.035);let Z=ki(T,a,M),fe=ki(R+7.3,a+3,M),ke=ki(R+13.9,a+5,M),Re=(Dt,Ft,ys)=>ys>.01&&Dt>0&&Ft>0?ys/Math.hypot(Dt,Ft):0,$e=Re(R-(z-Z),_-(v-Z),Z);$e&&(R=z-Z+(R-(z-Z))*$e,_=v-Z+(_-(v-Z))*$e,oe=Math.max(oe,.5)),$e=Re(A+fe-T,_-(v-fe),fe),$e&&(T=A+fe-(A+fe-T)*$e,_=v-fe+(_-(v-fe))*$e,oe=Math.max(oe,.5)),$e=Re(T-(F-ke),_-(v-ke),ke),$e&&(T=F-ke+(T-(F-ke))*$e,_=v-ke+(_-(v-ke))*$e,oe=Math.max(oe,.5))}let rt=o.yTop-_;if(rt>.2){let Z=((je(T*.7+a*3,_*.5)-.5)*.1+Math.min(rt,4)*.012)*(1-Ne);R>z-M-1e-4&&(R+=Z),T<A+M*.8+1e-4?T-=Z*.6:T>F-M*.8-1e-4&&(T+=Z*.6)}if(C){let Z=Ee.clamp((ce-(z-.8))/Math.max(.05,.8-M),0,1);Z>0&&(R+=he(le,pe)*Z)}J.setXYZ(w,T,_,R);let et=s?1-Math.exp(-Math.max(0,rt-.1)*2.4)*.45*(1-Ne):1,lt=Ee.lerp(1,.7,Ee.clamp(rt/7,0,1)),tt=oe&&oe!==.5?1-(1-(Q?.62:ae?.8:.78))*_e:1,q=et*lt*tt*(1-(ae?.4:0)*Ne)*(1-.75*Ie);if(gt&&(q*=ae?.34:oe===.5?.62:1),o.yBottom>-2&&(q*=Ee.lerp(.2,1,St(0,.75,_-o.yBottom))),ue[w*3]=q,ue[w*3+1]=q,ue[w*3+2]=q,re[w]=Math.max(0,rt-.12),l&&R>z-M-.02){let Z=l.at(T,_)*(.3+.95*je(T*4+a*1.3,_*1.5+a));S[w]=h*(1+(l.K-1)*Z),ue[w*3]*=1-.45*Math.min(1,Z*1.5),ue[w*3+1]=ue[w*3+2]=ue[w*3]}de&&(S[w]=h*(1-Math.min(1,i.tear(T))),oe===.5&&(re[w]=Math.min(re[w],.27)));{let Z=Math.round(pe/wt)*wt,fe=p.joints.find(Re=>Math.abs(Re.Y-Z)<.02),ke=0;if(fe){let Re=(N||$)&&!W?p.at(N?fe.L:fe.R,ce):p.at(fe.front,le);ke=Re.flush?0:Math.min(1,Re.r)}ue[w*3+2]=ue[w*3]*(.9+.1*ke)}}Y.setAttribute("color",new Me(ue,3)),Y.setAttribute("topDist",new Me(re,1)),Y.setAttribute("mossK",new Me(S,1)),u.push(Y)}let y=u.length===1?u[0]:Pe(u,!1);if(u.length>1)for(let E of u)E.dispose();return y.computeVertexNormals(),y}var Ho=.14,Ot=o=>Math.abs(o)>=1?0:.5+.5*Math.cos(Math.PI*o),St=(o,e,t)=>{let s=Ee.clamp((t-o)/(e-o),0,1);return s*s*(3-2*s)},wn=(o,e=.55)=>St(1,e,Math.abs(o));function bn(o,e){let t=e.seed,s=e.courses[e.courses.length-1],a=o.x1-o.x0,i=Math.min(o.x0-Ho,o.x0-s.dxL-.12),n=Math.max(o.x1+Ho,o.x1+s.dxR+.12),r=0,c=()=>Ke(t*7.13+r++*1.618+.5,o.x0*.31+o.yTop*.7+4.2),h=[],l=e.yTop,u=(g,v)=>{for(let m=g-v*1.2;m<=g+v*1.2+1e-6;m+=.1){for(let b of[.2,.75])if(vn(Ss(m,l-b)))return!1;if(vn(Ss(m+(o.z1-.2)*.21,.86)))return!1}return!0};for(let g=i+.45+c()*1.4;g<n-.5;){let v=c();if(a>=2.2&&v<.62){let m=.25+c()*.5,b=-(.42+c()*.26),x=g;for(;x+2*m<n-.35&&x<g+4&&!u(x+m,m);)x+=.15;x+2*m<n-.35&&x<g+4&&(h.push({set:!0,c:x+m,hw:m,a:b}),g=x+m*2+.6)}else if(v<.72){let m=.3+c()*.7;h.push({c:g+m,hw:m,a:.035+c()*.07}),g+=m*2}g+=.6+c()*1.8}let f=g=>{let v=0;for(let m of h)m.set&&(v=Math.max(v,wn((g-m.c)/m.hw,.5)));return v},p=g=>{let v=0;for(let m of h)m.set&&(v=Math.max(v,St(2,.25,Math.abs(g-m.c)/m.hw)));return v*1.3*(.7+.6*je(g*5.3+t*.37,8.8))},d=0,y=()=>Ke(t*4.07+d++*1.37+.2,o.x0*.43+o.yTop*1.1+13.3);for(let g of h){if(!g.set)continue;let v=g.hw>.45&&y()<.6?3:2,m=g.c-g.hw*.75,b=g.c+g.hw*.75;g.cuts=[];for(let x=1;x<v;x++)g.cuts.push(m+(b-m)*(x+(y()-.5)*.5)/v);g.pieces=[];for(let x=0;x<v;x++)g.pieces.push({drop:.02+y()*.12,tilt:y()*.1,side:(y()-.5)*.08,r:.7+y()*.8})}return{feats:h,XL:i,XR:n,H:c,setMask:f,tear:p,w:a,crumble:g=>{for(let v of h){if(!v.set||Math.abs(g-v.c)>v.hw*1.05)continue;let m=0;for(;m<v.cuts.length&&g>v.cuts[m];)m++;let b=v.pieces[m],x=0;for(let A of v.cuts)x=Math.max(x,1-St(.015,.05,Math.abs(g-A)));let H=m?v.cuts[m-1]:v.c-v.hw,M=m<v.cuts.length?v.cuts[m]:v.c+v.hw;return{drop:b.drop,tilt:b.tilt,side:b.side*(g-(H+M)/2),r:b.r,crack:x}}return{drop:0,tilt:0,side:0,r:1,crack:0}}}}function F0(o,e,t,s=[]){let a=e.seed,i=e.courses[e.courses.length-1],n=bn(o,e),{feats:r,XL:c,XR:h,H:l,w:u}=n,f=Math.max(o.z1+Ho,o.z1+i.dz+.11),p=o.z0-Ho,d=()=>u>=1.5&&l()<.6?{d:.2+l()*.16,e:.32+l()*Math.min(.45,u*.15)}:null,y=s.some(C=>C.kind==="wall"&&C.side<0),E=s.some(C=>C.kind==="wall"&&C.side>0),g=d(),v=d(),m=y?null:g,b=E?null:v,x=C=>{let O=(je(C*1.7+a*3.1,3.7)-.5)*.05;for(let B of r){if(!B.set){O+=B.a*Ot((C-B.c)/B.hw);continue}let se=wn((C-B.c)/B.hw);O+=se*(B.a+(je(C*6.3+a*2.3,1.9)-.5)*.16)}return m&&(O-=m.d*Ot((C-c)/m.e)),b&&(O-=b.d*Ot((h-C)/b.e)),Math.max(O,-.8)},H=(C,O,B)=>(je(C*1.9+a*1.3,B)-.5)*.04-(O?O.d*Ot((f-C)/O.e):0),M=.18,A=[],F=(C,O,B,se,ie,he)=>A.push({bx:C,bz:O,nx:B,nz:se,off:ie,edge:he}),z=(C,O,B,se)=>{let ie=Math.max(1,Math.round(Math.abs(O-C)/B));for(let he=0;he<ie;he++)se(C+(O-C)*he/ie)},L=(C,O,B,se,ie,he,ne)=>{for(let xe=0;xe<3;xe++){let k=xe/3,P=B+(se-B)*k;F(C+Math.cos(P)*M,O+Math.sin(P)*M,Math.cos(P),Math.sin(P),ie+(he-ie)*k,ne)}},U=t?.24:.16,G=t?.3:.2;z(p+M,f-M,G,C=>F(c,C,-1,0,H(C,m,5.3),"L")),L(c+M,f-M,Math.PI,Math.PI/2,H(f-M,m,5.3),x(c+M),"C");{let C=O=>r.some(B=>B.set&&Math.abs(O-B.c)<B.hw+.12);for(let O=c+M;O<h-M-1e-4;)F(O,f,0,1,x(O),"F"),O+=C(O)?t?.1:.06:U}L(h-M,f-M,Math.PI/2,0,x(h-M),H(f-M,b,8.1),"C"),z(f-M,p+M,G,C=>F(h,C,1,0,H(C,b,8.1),"R")),L(h-M,p+M,0,-Math.PI/2,H(p+M,b,8.1),0,"B"),z(h-M,c+M,1,C=>F(C,p,0,-1,0,"B")),L(c+M,p+M,-Math.PI/2,-Math.PI,0,H(p+M,m,5.3),"B");let K=0;for(let C=0;C<A.length;C++){let O=A[C];O.x=O.bx+O.nx*O.off,O.z=O.bz+O.nz*O.off}for(let C=0;C<A.length;C++){let O=A[C],B=A[(C+A.length-1)%A.length],se=A[(C+1)%A.length],ie=se.x-B.x,he=se.z-B.z,ne=Math.hypot(ie,he)||1;ie/=ne,he/=ne;let de=he,xe=-ie;de*O.nx+xe*O.nz<0&&(de=-de,xe=-xe),O.nx=de,O.nz=xe,O.tx=ie,O.tz=he,C&&(K+=Math.hypot(O.x-A[C-1].x,O.z-A[C-1].z)),O.S=K}let te=[];for(let C=l()*.5;C<K;C+=.3+l()*1.3)l()<.6&&te.push({c:C,hw:.13+l()*.3,a:.07+Math.pow(l(),1.3)*.26});for(let C of A){let O=C.edge==="B",B=St(-.1,-.3,C.off),se=0;if(!O)for(let ie of te)se=Math.max(se,ie.a*Ot((C.S-ie.c)/ie.hw));se*=1-B,C.t=O?.22:.11+.1*Math.pow(je(C.S*1.15+a*1.7,7.7),1.4)+Math.max(0,C.off)*1.2+se,(C.edge==="L"||C.edge==="R")&&(C.t=Math.max(C.t,.17)),C.t=Math.max(C.t,.13+.12*B),C.x+=C.nx*se*.18,C.z+=C.nz*se*.18,C.roll=Math.min(.4*C.t,.018+.075*je(C.S*2.7+a*.9,9.1)),C.jit=(je(C.S*5.3+a,2.6)-.5)*.035,C.k=O?0:St(-.13,-.05,C.off)}return{pts:A,tc:i,XL:c,XR:h,ZF:f,ZB:p,cf:n}}var xn=(o,e=.055,t=0)=>[[-.08,0],[-.03,e*.26],[t*.3,e],[.006+t,.45*o],[-.025+t*.5,.85*o],[-.09,o],[-.3,o+.02]];function yn(o,e=[]){let t=Ye.low,s=_i(o),{pts:a,tc:i,ZF:n,cf:r}=F0(o,s,t,e),c=o.yTop,h=[],l=[],u=[],f=(S,w,T,_,R,W)=>(h.push(S,w,T),l.push(_,R,W),h.length/3-1),p=[],d=null,y=a.length;{let S=a.map(le=>new Ge(le.x-le.nx*.08,le.z-le.nz*.08)),w=Ja.triangulateShape(S,[]),T=h.length/3;for(let le of S)f(le.x,c,le.y,0,1,0);let[_,R,W]=w[0],N=S[R].x-S[_].x,$=S[R].y-S[_].y,Q=S[W].x-S[_].x,ae=S[W].y-S[_].y,oe=$*Q-N*ae;for(let[le,pe,ce]of w)oe>0?u.push(T+le,T+pe,T+ce):u.push(T+le,T+ce,T+pe)}let E=new Ve;{let S=[],w=xn(.2).length;for(let N of a)for(let[$,Q]of xn(N.t,N.roll,N.jit))S.push(N.x+N.nx*$,c-Q,N.z+N.nz*$);let T=[];for(let N=0;N<y;N++){let $=(N+1)%y;for(let Q=0;Q+1<w;Q++){let ae=N*w+Q,oe=$*w+Q,le=ae+1,pe=oe+1;T.push(ae,oe,le,oe,pe,le)}}E.setAttribute("position",new Ae(S,3)),E.setIndex(T),E.computeVertexNormals();let _=a.findIndex(N=>N.edge==="F"),R=E.attributes.normal;if(R.getX(_*w+3)*a[_].nx+R.getZ(_*w+3)*a[_].nz<0){for(let N=0;N<T.length;N+=3){let $=T[N+1];T[N+1]=T[N+2],T[N+2]=$}E.setIndex(T),E.computeVertexNormals()}for(let N=0;N<y;N++){let $=a[N];if($.edge==="B")continue;let Q=(je($.S*3.1+s.seed*.7,4.1)-.5)*.9,ae=(je($.S*4.7+s.seed*1.3,6.3)-.5)*.7;for(let oe=1;oe<w-1;oe++){let le=N*w+oe,pe=oe===1||oe===w-2?.5:1,ce=R.getX(le)+$.tx*ae*pe,me=R.getY(le)+Q*pe,ge=R.getZ(le)+$.tz*ae*pe,_e=Math.hypot(ce,me,ge)||1;R.setXYZ(le,ce/_e,me/_e,ge/_e)}}let W=h.length/3;for(let N=0;N<S.length/3;N++)f(S[N*3],S[N*3+1],S[N*3+2],R.getX(N),R.getY(N),R.getZ(N));d=[W,h.length/3,w];for(let N of T)u.push(W+N);E.dispose()}let g=s.seed,v=0,m=()=>Ke(g*3.77+v++*.917+.3,o.x0*.23+o.yTop*1.3+9.1),b=o.x0-i.dxL-.05,x=o.x1+i.dxR+.05,H=o.z1+i.dz+.08,M=S=>{if(S.x>b&&S.x<x&&S.z<H&&S.z>o.z0){let w=H-S.z,T=S.x-b,_=x-S.x;w<=T&&w<=_?S.z=H:T<_?S.x=b:S.x=x}return S},A=a.findIndex((S,w)=>w>0&&S.edge==="B"),F=a.slice(0,A),z=S=>{let w=0;for(;w+2<F.length&&F[w+1].S<S;)w++;let T=F[w],_=F[w+1],R=Ee.clamp((S-T.S)/Math.max(1e-4,_.S-T.S),0,1),W=(le,pe)=>le+(pe-le)*R,N=W(T.t,_.t),$=W(T.nx,_.nx),Q=W(T.nz,_.nz),ae=Math.hypot($,Q)||1,oe=.025;return{x:W(T.x,_.x)+$/ae*oe,z:W(T.z,_.z)+Q/ae*oe,y:c-N*.55,nx:$/ae,nz:Q/ae,tx:W(T.tx,_.tx),tz:W(T.tz,_.tz),k:Math.min(T.k,_.k)*.5+W(T.k,_.k)*.5,edge:T.edge}},L=t?[0,.5,1]:[0,.33,.68,1],U=t?[1,.6,0]:[1,.8,.5,0],G=(S,w=1/0)=>{let T=S.map((ce,me)=>{if(me===S.length-1&&ce.length===1){let ge=f(ce[0].p.x,ce[0].p.y,ce[0].p.z,...ce[0].n);return[ge,ge]}return ce.map(ge=>f(ge.p.x,ge.p.y,ge.p.z,...ge.n))}),_=[];for(let ce=0;ce+1<T.length;ce++){let[me,ge]=T[ce],[_e,Ne]=T[ce+1];_.push([me,_e,ge]),_e!==Ne&&_.push([ge,_e,Ne])}let R=S[0][0].p,W=S[1][0].p,N=S[0][1].p,$=[W.x-R.x,W.y-R.y,W.z-R.z],Q=[N.x-R.x,N.y-R.y,N.z-R.z],ae=[$[1]*Q[2]-$[2]*Q[1],$[2]*Q[0]-$[0]*Q[2],$[0]*Q[1]-$[1]*Q[0]],oe=S[0][0].n,le=ae[0]*oe[0]+ae[1]*oe[1]+ae[2]*oe[2]<0;for(let[ce,me,ge]of _)le?u.push(ce,ge,me):u.push(ce,me,ge);let pe=Math.min(_.length,w*2);for(let ce=0;ce<pe;ce++){let[me,ge,_e]=_[ce];le?u.push(me,ge,_e):u.push(me,_e,ge)}},K=S=>{let w=Math.hypot(S[0],S[1],S[2])||1;return[S[0]/w,S[1]/w,S[2]/w]},te=(S,w,T,_,R,W,N=1)=>{let $=K([S.nx-S.tx*.55,-.05,S.nz-S.tz*.55]),Q=K([S.nx+S.tx*.55,-.05,S.nz+S.tz*.55]),ae=L.map((oe,le)=>{let pe=T*.5*U[le],ce=R*Math.sin(Math.PI*oe)+W*oe*oe,me=_*Math.pow(oe,1.5),ge=S.x+S.tx*me+S.nx*ce,_e=S.y-w*oe,Ne=S.z+S.tz*me+S.nz*ce;if(le===L.length-1){let Ie=Math.min(T*.14,.018);return[{p:M({x:ge-S.tx*Ie,y:_e+Ie,z:Ne-S.tz*Ie}),n:$},{p:M({x:ge+S.tx*Ie,y:_e+Ie*.4,z:Ne+S.tz*Ie}),n:Q}]}return[{p:M({x:ge-S.tx*pe,y:_e,z:Ne-S.tz*pe}),n:$},{p:M({x:ge+S.tx*pe,y:_e,z:Ne+S.tz*pe}),n:Q}]});G(ae,N)},C=F[F.length-1].S;for(let S=F[0].S+m()*.2;S<C;){if(z(S).k<.2){S+=.1;continue}let T=m();if(T<.32){S+=.2+m()*.75;continue}let _=T<.58?"stub":T<.94?"tuft":"string",R=_==="stub"?.2+m()*.3:_==="tuft"?.25+m()*.45:.18+m()*.22,W=_==="stub"?.05+m()*.08:_==="tuft"?.12+Math.pow(m(),1.4)*.52:.5+m()*.45,N=_==="string"?2+Math.floor(m()*2):Math.max(2,Math.round(R/(t?.16:.11))),$=.2+m()*.6;for(let Q=0;Q<N;Q++){let ae=(Q+.5)/N,oe=z(Math.min(C,S+ae*R+(m()-.5)*.04));if(oe.k<.2)continue;let le=1-.8*Math.abs(ae-$)/Math.max($,1-$),pe=W*(_==="string"?.7+.3*m():le*(.4+.8*m()))*oe.k;if(pe<.03)continue;let ce=_==="string"?.035+m()*.03:R/N*(1.05+.6*m()),me=((ae-$)*.4+(m()-.5)*.3)*pe;te(oe,pe,ce,me,.02+.04*m(),(m()-.5)*.05,pe<.2?3:1)}S+=R*(.85+.4*m())}let O=o.yTop-o.yBottom,B=o.x1-o.x0<=4.5,se=F.filter(S=>S.edge==="F"),ie=(S,w,T=1)=>{let _=z(S);if(_.k<.5&&T<=1||_.edge!=="F"||o.noVine?.(_.x,_.y-w,_.y))return;let R=Math.max(4,Math.min(t?8:16,Math.round(w*(t?2:4)))),W=m()*6.28,N=(.05+m()*.1)*(T>1?1.6:1),$=(1.1+m()*1.2)/(T>1?1.4:1),Q=(m()-.5)*.25,ae=(.045+m()*.02)*T,oe=Math.max(_.z,o.z1+.2),le=[],pe=[];for(let ce=0;ce<=R;ce++){let me=ce/R,ge=w*me,_e=_.x+Math.sin(ge*$+W)*N*Math.min(1,ge*2)+Q*ge,Ne=_.y+.04-ge,Ie=Ee.lerp(_.z,oe,St(0,.35,ge)),gt=ae*(1-.7*me)*.5,rt=Math.cos(ge*$+W)*N*$*Math.min(1,ge*2)+Q,et=1/Math.hypot(1,rt),lt=rt*et;le.push([{p:{x:_e-et*gt,y:Ne-lt*gt,z:Ie},n:[-.4,0,.92]},{p:{x:_e+et*gt,y:Ne+lt*gt,z:Ie},n:[.4,0,.92]}]),!t&&ce>0&&ce<R&&m()<(T>1?.45:.28)&&pe.push({x:_e,y:Ne,z:Ie,side:m()<.5?-1:1,sz:.07+m()*.06})}le[le.length-1]=[le[le.length-1][0]],G(le);for(let ce of pe){let me=ce.sz,ge=me*.32,_e=[0,0,1],Ne={x:ce.x+ce.side*me*.8,y:ce.y-me*.55,z:ce.z+.03},Ie={x:(ce.x+Ne.x)/2,y:(ce.y+Ne.y)/2,z:ce.z+.035};G([[{p:{x:ce.x,y:ce.y+.004,z:ce.z+.01},n:_e},{p:{x:ce.x,y:ce.y-.004,z:ce.z+.01},n:_e}],[{p:{x:Ie.x,y:Ie.y+ge,z:Ie.z},n:K([0,.3,.95])},{p:{x:Ie.x,y:Ie.y-ge,z:Ie.z},n:K([0,-.3,.95])}],[{p:Ne,n:_e}]])}};if(se.length>1){let S=se[0].S,w=se[se.length-1].S,T=O>5&&B?1+(O>9&&m()<.5?1:0):0;for(let _=S+.4+m()*2;_<w-.3;){if(m()<.6){let R=.5+m()*1.4,W=1;T&&m()<.6?(R=Math.min(8,O*(.45+m()*.3)),T--,W=1.7):m()<.2&&(R=Math.min(3.5,1.6+m()*2.2)),ie(_,R,W)}_+=(B?1.2:2.2)+m()*(B?1.5:3.4)}for(;T>0;T--)ie(S+(w-S)*(.2+.6*m()),Math.min(8,O*(.45+m()*.25)),1.7);if(O<=1.01&&o.yBottom>1)for(let _ of[.1,.9])for(let R=0;R<3;R++)ie(S+(w-S)*(_+(m()-.5)*.1),.9+m()*1.1,R?1.2:1.8)}let he=0,ne=()=>Ke(g*5.31+he++*.773+.9,o.x0*.41+o.yTop*2.3+17.7),de=t?[0,.5,1]:[0,.35,.7,1],xe=t?[1,.55,0]:[1,.75,.45,0],k=(S,w,T,_,R,W,N,$,Q)=>{let ae=K([W*.8,.78,.62]);G(de.map((oe,le)=>{let pe=R*.5*xe[le],ce=S+W*oe*oe,me=w+_*oe,ge=T+N*oe*oe;return le===de.length-1?[{p:{x:ce,y:me,z:ge},n:ae}]:[{p:{x:ce-$*pe,y:me,z:ge-Q*pe},n:ae},{p:{x:ce+$*pe,y:me,z:ge+Q*pe},n:ae}]}),1)},P=(S,w,T,_,R,W=0)=>{let N=t?3:3+Math.floor(ne()*4);for(let $=0;$<N;$++){let Q=ne()*Math.PI*2,ae=ne()*R,oe=_*(.35+.65*ne()),le=(ne()-.5)*1.2;k(S+Math.cos(Q)*ae,w-.02,T+Math.sin(Q)*ae*.7,oe,.045+.04*ne(),((ne()-.5)*.6+W*.3)*oe,(ne()-.3)*.3*oe,Math.cos(le),Math.sin(le)*.5)}};{let S=h.length/3,w=0,T=()=>Ke(g*2.19+w++*.611+.7,o.x0*.53+o.yTop*1.9+23.1);for(let _=F[0].S+.15+T()*.9;_<C-.1;){let R=z(_);if(R.k>.6&&R.edge!=="B"&&T()<.62){let W=t?4:5+Math.floor(T()*5),N=.26+Math.pow(T(),1.2)*.3,$=.1+T()*.18;for(let Q=0;Q<W;Q++){let ae=(T()-.5)*2*$,oe=.07+T()*.07,le=R.x+R.tx*ae-R.nx*oe,pe=R.z+R.tz*ae-R.nz*oe,ce=N*(.5+.5*T()),me=(.2+.4*T())*ce,ge=(T()-.5+ae*1.5)*.6*ce;k(le,c-.015,pe,ce,.05+.04*T(),R.nx*me+R.tx*ge,R.nz*me+R.tz*ge,R.tx,R.tz)}}_+=.5+T()*1.5}p.push([S,h.length/3])}let Y=(S,w,T,_,R)=>{let W=Math.max(3,Math.round((w-S)/(t?.1:.04))),N=[];for(let le=S+ne()*.15;le<w+.1;le+=.14+ne()*.22)N.push({c:le,w:.14+ne()*.16,a:R*(.3+.7*Math.pow(ne(),1.5))});let $=le=>{let pe=.03+.03*je(le*9+g,2.2);for(let me of N)pe=Math.max(pe,me.a*Ot((le-me.c)/me.w));let ce=Math.min(1,(le-S)/.06,(w-le)/.06);return pe*Math.max(0,ce)},Q=[[-.14,.035],[-.04,.075],[0,.06],[1,.012]],ae=h.length/3,oe=Q.length;for(let le=0;le<=W;le++){let pe=S+(w-S)*le/W,ce=$(pe);for(let[me,ge]of Q){let _e=me===1?T+ce:T+me,Ne=me===1?.2:me<-.1?-.3:.45,Ie=K([0,Ne,1]);f(pe,_e,_+ge,...Ie)}}for(let le=0;le<W;le++)for(let pe=0;pe+1<oe;pe++){let ce=ae+le*oe+pe,me=ce+oe,ge=ce+1,_e=me+1;u.push(ce,me,ge,me,_e,ge)}J.push([ae,h.length/3])},J=[],ue=[];{let S=0,w=()=>Ke(g*6.11+S++*.533+.4,o.x0*.37+o.yTop*2.9+31.7),T=o.z1+i.dz,_=s.yTop,R=a.filter(Q=>Q.edge==="F"),W=Q=>{let ae=R[0];for(let oe of R)Math.abs(oe.x-Q)<Math.abs(ae.x-Q)&&(ae=oe);return ae.z},N=(Q,ae)=>{let oe=r.setMask(Q),le=r.crumble(Q);return _-oe*Math.max(.04,.1+le.drop+le.side)-oe*le.tilt*Ee.clamp((ae-(T-.7))/.7,0,1)},$=(Q,ae,oe,le)=>{let pe=W(Q),ce=h.length/3,me=[],ge=Q,_e=(w()-.5)*.12;me.push([ge,c-.05,pe-.07]);for(let et of[.2,.55,.85]){let lt=Ee.lerp(pe+.02,T-.06,et);ge+=_e*.4+(w()-.5)*.03,me.push([ge,N(ge,lt)+.014,lt])}let Ne=N(ge,T);me.push([ge+_e*.3,Ne-.03,T+.05]);let Ie=t?2:Math.max(2,Math.round(ae/.12));for(let et=1;et<=Ie;et++){let lt=et/Ie;me.push([ge+_e*(.3+lt)+Math.sin(lt*5+Q*7)*.02,Ne-.08-ae*lt,T+.09+.02*lt])}let gt=me.map((et,lt)=>{let tt=oe*.5*(1-.75*Math.pow(lt/(me.length-1),1.5)),Z=lt>=4?[0,.1,1]:K([0,.42,.9]);return[{p:{x:et[0]-tt,y:et[1],z:et[2]},n:Z},{p:{x:et[0]+tt,y:et[1],z:et[2]},n:Z}]}),rt=me[me.length-1];gt[gt.length-1]=[{p:{x:rt[0],y:rt[1]-.02,z:rt[2]},n:[0,.1,1]}],G(gt,2),(le?ue:J).push([ce,h.length/3])};for(let Q of r.feats){if(!Q.set)continue;let ae=1+Math.floor(w()*2.6);for(let oe=0;oe<ae;oe++){let le=Q.c+(w()-.5)*1.5*Q.hw;$(le,.1+Math.pow(w(),1.5)*(oe===0?.6:.3),.035+w()*.04,!1)}w()<.5&&$(Q.c+(w()-.5)*Q.hw,.3+w()*.6,.07+w()*.04,!0)}}for(let S of e)if(S.kind==="wall"){let w=S.side,T=S.xw,_=Math.min(.6,.2+.3*S.h);for(let $=o.z0+.2+ne()*.2;$<n-.05;$+=.2+ne()*.28){let Q=St(-.2,1.1,$);P(T-w*(.05+ne()*.22),c,$,_*(1-.6*Q)*(.6+.5*ne()),.12,w)}let R=Math.max(n-.08,o.z1+.16),W=T-w*.1,N=T+w*Math.min(.45,.2+.12*S.h);Y(Math.min(W,N),Math.max(W,N),c,R,Math.min(.26,.1+.06*S.h))}else if(S.kind==="base"){for(let w=S.x0-.02+ne()*.12;w<S.x1+.02;w+=.16+ne()*.26)ne()<.35||P(w,c,S.z1+.1+ne()*.1,.08+ne()*.16,.07);for(let[w,T]of[[S.x0,-1],[S.x1,1]])for(let _=S.z0+.05+ne()*.1;_<S.z1+.12;_+=.18+ne()*.22)P(w+T*(.04+ne()*.12),c,_,(.14+.28*ne())*(1-.5*St(-.3,.6,_)),.07,-T);for(let w=S.x0-.04+ne()*.3;w<S.x1-.1;){let T=.25+ne()*.45,_=Math.min(S.x1+.04,w+T);ne()<.7&&Y(w,_,c+.1,S.z1+.17,.12+ne()*.1),w=_+.2+ne()*.5}}let re=new Ve;re.setAttribute("position",new Ae(h,3)),re.setAttribute("normal",new Ae(l,3)),re.setIndex(u),En(re,c);{let S=re.attributes.color,w=re.attributes.position,T=new V,_=ot(D.grassMid),R=ot(D.grassDeep),W=ot(D.grassTip),N=ot(6187572);if(d){let[$,Q,ae]=d;for(let oe=$;oe<Q;oe++){let le=(oe-$)%ae;if(le<1||le>4)continue;let pe=.62+.55*St(.3,.75,je(w.getX(oe)*1.9+w.getZ(oe)*1.3+g,5.7));S.setXYZ(oe,S.getX(oe)*pe,S.getY(oe)*pe,S.getZ(oe)*pe)}}for(let[$,Q]of p)for(let ae=$;ae<Q;ae++){let oe=Ee.clamp((w.getY(ae)-c+.02)/.4,0,1),le=je(w.getX(ae)*3.1,w.getZ(ae)*2.3+1.7);T.copy(R).multiplyScalar(.8).lerp(le>.55?N:_,Math.min(1,oe*2.2)).lerp(W,Math.min(1,Math.max(0,oe-.3)*1.6)*.8),S.setXYZ(ae,T.r,T.g,T.b)}}if(ue.length){let S=re.attributes.color,w=re.attributes.position;for(let[T,_]of ue)for(let R=T;R<_;R++){let W=.1+.06*je(w.getX(R)*6.1,w.getY(R)*5.3);S.setXYZ(R,W*1.1,W,W*.8)}}if(J.length){let S=re.attributes.color,w=re.attributes.position,T=ot(D.grassMid),_=ot(D.grassDeep),R=new V;for(let[W,N]of J)for(let $=W;$<N;$++){let Q=w.getY($);R.copy(T).lerp(_,Ee.clamp(.55+(c-Q)*1.5,.45,.95)),R.multiplyScalar(.55+.4*je(w.getX($)*2.1+w.getZ($),Q*3.1+1.3)),S.setXYZ($,R.r,R.g,R.b)}}return re.setAttribute("topDist",new Me(new Float32Array(re.attributes.position.count),1)),re}function B0(o){let e=Ye.low,t=o.seed??0,s=_i(o),a=s.courses[s.courses.length-1],i=o.x0-a.dxL,n=o.x1+a.dxR,r=o.z0,c=o.z1+a.dz,h=o.yTop+.03,l=0,u=()=>Ke(t*8.31+l++*.719+.6,o.x0*.29+o.yTop*1.7+41.3),f=[];for(let P=0,Y=1+(u()<.5?1:0);P<Y;P++)f.push({s:u(),w:.035+u()*.05,d:.2+u()*.25});let p=[];for(let P=0,Y=1+Math.floor(u()*2);P<Y;P++)p.push({x:i+.2+u()*(n-i-.4),w:.12+u()*.18});let d=.32,y=[],E=[],g=[],v=i+d+.08,m=n-d-.08,b=Math.max(0,m-v),x=b*(.45+u()*.3),H=v+u()*(b-x),M=H+x,A=P=>b<.3?0:St(0,.22,Math.min(P-H,M-P)),F=[],z=(P,Y,J,ue,re,S,w)=>{let T=Math.hypot(J-P,ue-Y),_=Math.max(2,Math.round(T/(e?.14:.07)));for(let R=0;R<_;R++){let W=R/_;F.push({x:P+(J-P)*W,z:Y+(ue-Y)*W,nx:re,nz:S,side:w})}};z(i+d,c,n-d,c,0,1,"F");for(let P=0;P<5;P++){let Y=Math.PI/2-Math.PI/2*(P/5);F.push({x:n-d+Math.cos(Y)*d,z:c-d+Math.sin(Y)*d,nx:Math.cos(Y),nz:Math.sin(Y),side:"C"})}z(n,c-d,n,r+d,1,0,"R");for(let P=0;P<5;P++){let Y=-(Math.PI/2)*(P/5);F.push({x:n-d+Math.cos(Y)*d,z:r+d+Math.sin(Y)*d,nx:Math.cos(Y),nz:Math.sin(Y),side:"C"})}z(n-d,r,i+d,r,0,-1,"B");for(let P=0;P<5;P++){let Y=-Math.PI/2-Math.PI/2*(P/5);F.push({x:i+d+Math.cos(Y)*d,z:r+d+Math.sin(Y)*d,nx:Math.cos(Y),nz:Math.sin(Y),side:"C"})}z(i,r+d,i,c-d,-1,0,"L");for(let P=0;P<5;P++){let Y=Math.PI-Math.PI/2*(P/5);F.push({x:i+d+Math.cos(Y)*d,z:c-d+Math.sin(Y)*d,nx:Math.cos(Y),nz:Math.sin(Y),side:"C"})}let L=F.length,U=2*(n-i+c-r),G=F.map((P,Y)=>{let J=Y/L,ue=Math.max(0,P.nz)**2,re=Math.max(0,-P.nz)**2,S=P.nx*P.nx,w=ue+re+S,T=je(J*U*3.2+t*1.7,1.3),_=((.07+.2*T)*ue+(.05+.1*T)*re+(.1+.22*T)*S)/w;_+=.05*(je(J*U*9+t,8.8)-.5);for(let W of f){let N=Math.abs((J-W.s+1.5)%1-.5);_+=W.d*Ot(N/W.w)}let R=0;if(P.side==="F"){for(let W of p)R=Math.max(R,Ot((P.x-W.x)/W.w));R=Math.max(R,A(P.x))}return _=Math.min(_,.3*Math.min(n-i,c-r),d-.02),_=Ee.lerp(_,-.015,R),{x:P.x-P.nx*_,z:P.z-P.nz*_,nx:P.nx,nz:P.nz,ov:R}}),K=0,te=0;for(let P of G)K+=P.x,te+=P.z;K/=L,te/=L;let C=e?[1,.5]:[1,.68,.36];for(let P of C)for(let Y of G){let J=K+(Y.x-K)*P,ue=te+(Y.z-te)*P;y.push(J,h+.03*(1-P*P),ue);let re=(je(J*5.3+t,ue*5.3)-.5)*1.7+Y.nx*P*.6,S=(je(J*5.3+7.7,ue*5.3+t)-.5)*1.7+Y.nz*P*.6,w=Math.hypot(re,1,S);E.push(re/w,1/w,S/w)}y.push(K,h+.03,te),E.push(0,1,0);let O=C.length*L,B=0;for(let P=0;P<L;P++){let Y=G[P],J=G[(P+1)%L];B+=Y.x*J.z-J.x*Y.z}let se=(P,Y,J)=>B<0?g.push(P,Y,J):g.push(P,J,Y);for(let P=0;P+1<C.length;P++)for(let Y=0;Y<L;Y++){let J=(Y+1)%L,ue=P*L+Y,re=P*L+J,S=(P+1)*L+Y,w=(P+1)*L+J;se(ue,re,S),se(re,w,S)}for(let P=0;P<L;P++)se((C.length-1)*L+P,(C.length-1)*L+(P+1)%L,O);let ie=g.length,he=y.length/3;for(let P of G){let Y=.035+P.ov*(.06+.08*je(P.x*3.7+t,3.3));for(let[J,ue,re]of[[.025,.012,.75],[.04+P.ov*.03,Y,.3]]){y.push(P.x+P.nx*J,h-ue,P.z+P.nz*J);let S=Math.hypot(P.nx,re,P.nz);E.push(P.nx/S,re/S,P.nz/S)}}let ne=2;for(let P=0;P<L;P++){let Y=(P+1)%L,J=P,ue=Y,re=he+P*ne,S=he+Y*ne;g.push(J,re,ue,ue,re,S,re,re+1,S,S,re+1,S+1)}let de=new Ve;de.setAttribute("position",new Ae(y,3)),de.setAttribute("normal",new Ae(E,3)),de.setIndex(g);{let P=de.index.array,Y=de.attributes.position.array,J=ie,ue=_=>new j(Y[P[_]*3],Y[P[_]*3+1],Y[P[_]*3+2]),re=ue(J),S=ue(J+1),w=ue(J+2),T=new j().subVectors(S,re).cross(new j().subVectors(w,re));if(T.x*G[0].nx+T.z*G[0].nz<0){let _=Array.from(P);for(let R=ie;R<_.length;R+=3){let W=_[R+1];_[R+1]=_[R+2],_[R+2]=W}de.setIndex(_)}}En(de,h);let xe=de.attributes.color;for(let P=he;P<y.length/3;P++)xe.setXYZ(P,xe.getX(P)*.7,xe.getY(P)*.7,xe.getZ(P)*.7);let k=new Float32Array(de.attributes.position.count).fill(-1);for(let P=0;P<C.length;P++)for(let Y=0;Y<L;Y++)k[P*L+Y]=-(2-C[P]);return k[O]=-2,de.setAttribute("topDist",new Me(k,1)),de}function En(o,e){let t=o.attributes.position,s=new Float32Array(t.count*3),a=ot(D.grassTop),i=ot(D.grassMid),n=ot(D.grassDeep),r=ot(D.grassTip),c=new V;for(let h=0;h<t.count;h++){let l=t.getY(h),u=t.getX(h),f=t.getZ(h),p=e-l;if(p<.06)c.copy(a).lerp(r,Ee.clamp((je(u*.6,f*.6)-.35)*.9,0,.45));else{let d=Ee.clamp(p/.55,0,1);c.copy(i).lerp(n,d),c.multiplyScalar(.62+.55*je(u*1.3+f*.9,l*.8+3.3))}s[h*3]=c.r,s[h*3+1]=c.g,s[h*3+2]=c.b}o.setAttribute("color",new Me(s,3))}function Ai(o){let e=N0(D0(o.ends&&o.cap===!1?{...o,yTop:o.yTop+.1}:o));e.clearGroups();let t={o,grass:null,collars:[],pads:[]},s=W0(t);if(o.cap!==!1)t.grass=yn(o,t.collars);else if(o.pad!==!1&&!o.ends){let a=B0(o),i=(o.x0+o.x1)/2,n=null;for(let r of Ao)r!==t&&r.grass&&(!n||Math.abs((r.o.x0+r.o.x1)/2-i)<Math.abs((n.o.x0+n.o.x1)/2-i))&&(n=r);n?(n.pads.push(a),s.add(n)):t.grass=a}for(let a of s){let i=yn(a.o,a.collars);if(a.pads.length){let n=Pe([i,...a.pads],!1);i.dispose(),i=n}a.grass.copy(i),i.dispose()}return{rock:e,grass:t.grass}}var Ao=[],Ri=!1;function W0(o){Ri||(Ri=!0,queueMicrotask(()=>{Ao.length=0,Ri=!1}));let e=new Set,t=(s,a)=>{let i=s.o,n=a.o;if(i.cap===!1||n.z1<i.z0||n.z0>i.z1)return!1;let r=n.yTop>i.yTop+.5&&n.yBottom<i.yTop-.01;if(r&&Math.abs(i.x1-n.x0)<.06)s.collars.push({kind:"wall",side:1,xw:i.x1,h:n.yTop-i.yTop});else if(r&&Math.abs(i.x0-n.x1)<.06)s.collars.push({kind:"wall",side:-1,xw:i.x0,h:n.yTop-i.yTop});else if(Math.abs(n.yBottom-i.yTop)<.06&&n.x0<i.x1-.1&&n.x1>i.x0+.1)s.collars.push({kind:"base",x0:Math.max(i.x0,n.x0),x1:Math.min(i.x1,n.x1),z0:n.z0,z1:n.z1});else return!1;return!0};for(let s of Ao)s.o.cap!==!1&&t(s,o)&&s.grass&&e.add(s),o.o.cap!==!1&&t(o,s);return Ao.push(o),e}function N0(o){return o.attributes.uv&&o.deleteAttribute("uv"),o}var O0=`
uniform float uTime;
vec3 windOffset(vec3 wpos, float h, float strength) {
  float gust = smoothstep(0.55, 1.0, sin(uTime * 0.7 - wpos.x * 0.18 + wpos.z * 0.05) * 0.5 + 0.5);
  float w = sin(uTime * 1.9 + wpos.x * 0.8 + wpos.z * 0.35) * 0.55 + sin(uTime * 3.7 + wpos.x * 1.9) * 0.2;
  float amt = (w + gust * 1.3) * strength * h * h;
  return vec3(amt, -abs(amt) * 0.35, amt * 0.35);
}`;function Mn({color:o=16777215,wind:e=.25,vertexColors:t=!0,rim:s=.5,side:a=Qe}={}){let i=new Ms({color:o,gradientMap:Is(),vertexColors:t,side:a});return i.onBeforeCompile=n=>{n.uniforms.uTime=Le.uTime,n.uniforms.uWind={value:e},n.uniforms.uSunDirView=Le.uSunDirView,n.uniforms.uRim={value:s},n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
${O0}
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
gl_Position = projectionMatrix * mvPosition;`),!Ye.low&&(n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
uniform vec3 uSunDirView; uniform float uRim;`).replace("#include <opaque_fragment>",`
{ vec3 nV = normalize(normal); vec3 vV = normalize(vViewPosition);
  float fres = 1.0 - clamp(abs(dot(nV, vV)), 0.0, 1.0);
  outgoingLight += diffuseColor.rgb * pow(fres, 3.0) * uRim * 0.6; }
#include <opaque_fragment>`))},i.customProgramCacheKey=()=>Ye.low?"windtoon-v2-lite":"windtoon-v2",i}function U0(o=.5,e=.09,t=.12){let s=new Je(e,o,1,3);s.translate(0,o/2,0);let a=s.attributes.position;for(let i=0;i<a.count;i++){let r=a.getY(i)/o;a.setX(i,a.getX(i)*(1-r*.92)),a.setZ(i,a.getZ(i)+r*r*t)}return s.computeVertexNormals(),s}function I0(o=0){let e=[];for(let u=0;u<10;u++){let f=u/10*Math.PI*2+o,p=.24+(u*37+Math.round(o*11))%10/10*.26,d=U0(p,.15,.12+u%3*.06);d.rotateZ(Math.cos(f)*.45),d.rotateX(Math.sin(f)*.35),d.rotateY(f),e.push(d)}let s=Pe(e.map(u=>u.toNonIndexed()),!1),a=s.attributes.position,i=new Float32Array(a.count*3),n=new V(D.grassDeep),r=new V(D.grassMid),c=new V(D.grassTip),h=new V;for(let u=0;u<a.count;u++){let f=Ee.clamp(a.getY(u)/.55,0,1);f<.5?h.copy(n).lerp(r,f*2):h.copy(r).lerp(c,(f-.5)*2),i[u*3]=h.r,i[u*3+1]=h.g,i[u*3+2]=h.b}s.setAttribute("color",new Me(i,3)),s.deleteAttribute("uv"),s.computeVertexNormals();let l=s.attributes.normal;for(let u=0;u<l.count;u++)l.setY(u,l.getY(u)*.3+.9);return l.needsUpdate=!0,s}var V0=null;function Tn(o){let e=V0??=I0(.3);e.userData.persistent=!0;let t=Mn({wind:.35,rim:.4}),s=new it(e,t,o.length),a=new qe,i=new st,n=new j,r=new vt;return o.forEach((c,h)=>{r.set(0,h*2.399%(Math.PI*2),0),i.setFromEuler(r);let l=c.s??1;n.set(l,l*(.85+h*7%5*.08),l),a.compose(new j(c.x,c.y,c.z),i,n),s.setMatrixAt(h,a)}),s.instanceMatrix.needsUpdate=!0,s.castShadow=!1,s.receiveShadow=!0,s}function j0(){let o=[];for(let l=0;l<5;l++){let u=new be(.09,10,6);u.scale(1,.32,.62),u.translate(.1,0,0),u.rotateY(l/5*Math.PI*2),o.push(u)}let e=new be(.06,10,6);e.scale(1,.6,1),e.translate(0,.025,0);let t=new De(.014,.018,.5,5);t.translate(0,-.25,0);let s=new be(.06,8,5);s.scale(1.6,.25,.7),s.translate(.08,-.32,0),s.rotateY(.6);let a=[...o,e,t,s].map(l=>{let u=l.index?l.toNonIndexed():l;return u.deleteAttribute("uv"),u}),i=[],n=new V(1,1,1),r=new V(D.flowerYellow),c=new V(D.grassDeep);a.forEach((l,u)=>{let f=u<5?n:u===5?r:c,p=new Float32Array(l.attributes.position.count*3);for(let d=0;d<p.length;d+=3)p[d]=f.r,p[d+1]=f.g,p[d+2]=f.b;l.setAttribute("color",new Me(p,3))});let h=Pe(a,!1);return h.translate(0,.5,0),h}var Y0=null;function Sn(o,e=[D.flowerMagenta,D.flowerWhite,D.flowerYellow,D.flowerViolet,D.flowerOrange]){let t=Y0??=j0();t.userData.persistent=!0;let s=Mn({wind:.5,rim:.6,side:ws}),a=new it(t,s,o.length),i=new qe,n=new st,r=new vt,c=new j,h=new V;return o.forEach((l,u)=>{r.set((u*13%7-3)*.05,u*1.7,(u*5%7-3)*.06),n.setFromEuler(r);let f=(l.s??1)*(.85+u*3%5*.08);c.set(f,f*(.8+u*11%7*.07),f),i.compose(new j(l.x,l.y,l.z),n,c),a.setMatrixAt(u,i),h.setHex(l.color??e[u%e.length]),a.setColorAt(u,h)}),s.onBeforeCompile=(l=>u=>{l(u),u.vertexShader=u.vertexShader.replace("#include <color_vertex>",`
vColor = vec4( 1.0 );
#ifdef USE_COLOR
  vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
  float isPetal = step(0.95, min(color.r, min(color.g, color.b)));
  vColor.rgb = mix(vColor.rgb, vColor.rgb * instanceColor.rgb, isPetal);
#endif`)})(s.onBeforeCompile),s.customProgramCacheKey=()=>Ye.low?"flower-v2-lite":"flower-v2",a.instanceMatrix.needsUpdate=!0,a.instanceColor.needsUpdate=!0,a.castShadow=!0,a.receiveShadow=!0,a}function kn({count:o=70,area:e={x0:-16,x1:16,y0:0,y1:8,z0:-4,z1:5}}={}){let t=new Float32Array(o*3),s=new Float32Array(o);for(let r=0;r<o;r++)t[r*3]=e.x0+Math.random()*(e.x1-e.x0),t[r*3+1]=e.y0+Math.random()*(e.y1-e.y0),t[r*3+2]=e.z0+Math.random()*(e.z1-e.z0),s[r]=Math.random()*100;let a=new Ve;a.setAttribute("position",new Me(t,3)),a.setAttribute("seed",new Me(s,1));let i=new ze({uniforms:{uTime:Le.uTime,uColor:{value:new V(16774832)},uPx:{value:1}},vertexShader:`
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
        gl_FragColor = vec4(uColor * (1.2 + cross), (a + cross*0.5) * vA); }`,transparent:!0,depthWrite:!1,blending:Et}),n=new wo(a,i);return n.frustumCulled=!1,{points:n,setPixelRatio:r=>{i.uniforms.uPx.value=r}}}var K0=`
uniform float uTime;
vec3 windOffset(vec3 wpos, float h, float strength) {
  float gust = smoothstep(0.55, 1.0, sin(uTime * 0.6 - wpos.x * 0.16 + wpos.z * 0.05) * 0.5 + 0.5);
  float w = sin(uTime * 1.6 + wpos.x * 0.7 + wpos.z * 0.35) * 0.5 + sin(uTime * 3.3 + wpos.x * 1.7 + wpos.y) * 0.2;
  float amt = (w + gust * 1.1) * strength * h * h;
  return vec3(amt, -abs(amt) * 0.3, amt * 0.4);
}`;function Hi({wind:o=.2,rim:e=.5,translucency:t=.35,tint:s=!0,side:a=Qe}={}){let i=new Ms({color:16777215,gradientMap:Is(),vertexColors:!0,side:a});return i.onBeforeCompile=n=>{n.uniforms.uTime=Le.uTime,n.uniforms.uWind={value:o},n.uniforms.uSunDirView=Le.uSunDirView,n.uniforms.uRim={value:e},n.uniforms.uTrans={value:t},n.uniforms.uTransCol={value:new V(D.grassTip)},n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
${K0}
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
gl_Position = projectionMatrix * mvPosition;`),!Ye.low&&(n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
uniform vec3 uSunDirView; uniform float uRim; uniform float uTrans; uniform vec3 uTransCol;`).replace("#include <opaque_fragment>",`
{ vec3 nV = normalize(normal); vec3 vV = normalize(vViewPosition);
  float fres = 1.0 - clamp(abs(dot(nV, vV)), 0.0, 1.0);
  outgoingLight += diffuseColor.rgb * pow(fres, 3.0) * uRim * 0.6;
  // back-lit leaves glow golden-green when the sun is behind them (subsurface fake)
  float back = clamp(dot(-vV, uSunDirView), 0.0, 1.0);
  float thru = clamp(-dot(nV, uSunDirView) , 0.0, 1.0);
  outgoingLight += uTransCol * diffuseColor.rgb * (back * 0.6 + thru * 0.4) * uTrans; }
#include <opaque_fragment>`))},i.customProgramCacheKey=()=>Ye.low?"foliage-v2-lite":"foliage-v2",i}function _n(o,e,t){let s=o.attributes.position,a=new Float32Array(s.count*3),i=e.map(r=>new V(r)),n=new V;for(let r=0;r<s.count;r++){let c=Ee.clamp(s.getY(r)/t,0,.999)*(i.length-1),h=Math.floor(c);n.copy(i[h]).lerp(i[h+1],c-h),a[r*3]=n.r,a[r*3+1]=n.g,a[r*3+2]=n.b}o.setAttribute("color",new Me(a,3))}function ks(o){let e=o.index?o.toNonIndexed():o;for(let t of Object.keys(e.attributes))t!=="position"&&t!=="normal"&&e.deleteAttribute(t);return e}function $0(o=1,e=9){let t=[],s=[];for(let i=0;i<=e;i++){let n=i/e;s.push(new j(n*o,Math.sin(n*Math.PI*.85)*o*.42-n*n*o*.12,0))}for(let i=1;i<e;i++){let n=s[i],c=s[i+1].clone().sub(n).normalize(),l=.2*(1-i/e*.75)*o;for(let u of[-1,1]){let f=new Ve,p=new j(0,0,u),d=n.clone().addScaledVector(p,l).addScaledVector(c,l*.45).add(new j(0,-l*.25,0)),y=n.clone().addScaledVector(c,-l*.18),E=n.clone().addScaledVector(c,l*.3),g=n.clone().addScaledVector(p,l*.5).addScaledVector(c,l*.1).add(new j(0,l*.06,0)),v=[y,g,d,y,d,E,E,d,g];f.setAttribute("position",new Ae(v.flatMap(m=>[m.x,m.y,m.z]),3)),f.computeVertexNormals(),t.push(f)}}let a=new Es(s);return t.push(ks(new Us(a,e,.018*o,4,!1))),Pe(t.map(ks),!1)}function q0(o=9,e=.95){let t=[];for(let i=0;i<o;i++){let n=$0(e*(.8+i*37%10/45),9);n.rotateZ(.25+i*13%5*.06),n.rotateY(i/o*Math.PI*2+i%2*.2),t.push(n)}let s=Pe(t,!1);_n(s,[D.leafDark,D.grassMid,D.grassTop,D.grassTip],.55);let a=s.attributes.normal;for(let i=0;i<a.count;i++)a.setY(i,a.getY(i)*.4+.8);return s}function zi(o=5,e=1){let t=[];for(let a=0;a<o;a++){let i=e*(.75+a*7%5*.08),n=i*.55,r=8,c=[],h=[];for(let p=0;p<=r;p++){let d=p/r,y=Math.sin(Math.pow(d,.8)*Math.PI)*n*(d<.15?.7:1),E=Math.sin(d*Math.PI*.7)*i*.28-d*d*i*.2,g=d*i;for(let v of[-1,0,1])c.push(g,E+(v===0?.03*i:-.05*i*Math.abs(v)),v*y*.5)}for(let p=0;p<r;p++)for(let d=0;d<2;d++){let y=p*3+d,E=y+1,g=y+3,v=y+4;h.push(y,g,E,E,g,v)}let l=new Ve;l.setAttribute("position",new Ae(c,3)),l.setIndex(h),l.computeVertexNormals();let u=new De(.018*e,.03*e,.55*e,5);u.translate(0,.27*e,0),u.rotateZ(-.35),l.translate(0,0,0),l.rotateZ(.5+a*3%4*.1),l.translate(.16*e,.5*e,0);let f=Pe([ks(l),ks(u)],!1);f.rotateY(a/o*Math.PI*2+a*.4),t.push(f)}let s=Pe(t,!1);return _n(s,[D.leafDark,D.leafTeal,D.grassMid,D.grassTop],1.2*e),s}function An(o,e,{yawJitter:t=!0,tintVar:s=.12}={}){let a=new qe,i=new st,n=new vt,r=new j,c=new V;e.forEach((h,l)=>{n.set((l*13%7-3)*.03,t?l*2.399:h.ry||0,(l*5%7-3)*.04),i.setFromEuler(n);let u=h.s??1;r.set(u,u*(.9+l*11%5*.05),u),a.compose(new j(h.x,h.y,h.z),i,r),o.setMatrixAt(l,a);let f=1-s/2+l*29%11/10*s;c.setRGB(f,f*(1+(l%3-1)*.03),f),h.dark&&c.multiplyScalar(h.dark),o.setColorAt(l,c)}),o.instanceMatrix.needsUpdate=!0,o.instanceColor&&(o.instanceColor.needsUpdate=!0)}var Rn=null,Cn=null;function Hn(o,e={}){(Rn??=q0()).userData.persistent=!0;let t=new it(Rn,Hi({wind:.28,translucency:.4}),o.length);return An(t,o,e),t.castShadow=!0,t.receiveShadow=!0,t}function zn(o,e={}){(Cn??=zi(5,1)).userData.persistent=!0;let t=new it(Cn,Hi({wind:.16,translucency:.5,rim:.55}),o.length);return An(t,o,e),t.castShadow=!0,t.receiveShadow=!0,t}function Ln(o){let e=[],t=new be(.07,6,4);t.scale(1.4,.25,.8),o.forEach((f,p)=>{let d=f.len??2,y=[],E=8;for(let m=0;m<=E;m++){let b=m/E;y.push(new j(f.x+Math.sin(b*3+p)*.12,f.y-b*d,f.z+Math.cos(b*2+p)*.06))}let g=new Es(y),v=ks(new Us(g,10,.03,4,!1));e.push(v);for(let m=1;m<9;m++){let b=m/9,x=g.getPoint(b),H=t.clone();H.rotateZ((m%2?1:-1)*.6),H.rotateY(m*1.3+p),H.translate(x.x+(m%2?.07:-.07),x.y,x.z+.03),e.push(ks(H))}});let s=Pe(e,!1),a=s.attributes.position,i=new Float32Array(a.count*3),n=new V(D.leafDark),r=new V(D.grassTop),c=new V;for(let f=0;f<a.count;f++){let p=f*7%13/13;c.copy(n).lerp(r,.35+p*.5),i[f*3]=c.r,i[f*3+1]=c.g,i[f*3+2]=c.b}s.setAttribute("color",new Me(i,3));let h=Hi({wind:0,translucency:.3}),l=h.onBeforeCompile;h.onBeforeCompile=f=>{l(f),f.vertexShader=f.vertexShader.replace("mvPosition = modelViewMatrix * mvPosition;",`
  mvPosition.x += sin(uTime * 1.3 + mvPosition.x * 0.8) * 0.06 * clamp(-mvPosition.y * 0.0 + 1.0, 0.0, 1.0);
  mvPosition = modelViewMatrix * mvPosition;`)},h.customProgramCacheKey=()=>Ye.low?"vines-v2-lite":"vines-v2";let u=new we(s,h);return u.castShadow=!0,u}function Pn(o=6,e={x0:-10,x1:10,y0:1,y1:5,z0:-2,z1:3}){let t=new Je(.22,.18);t.translate(.11,0,0);let s=new ze({uniforms:{uA:{value:new V(2078975)},uB:{value:new V(666250)}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`uniform vec3 uA; uniform vec3 uB; varying vec2 vUv;
      void main(){ vec2 p = vUv - vec2(0.0, 0.5); float r = length(p * vec2(1.0, 1.3));
        if (r > 0.62) discard; vec3 c = mix(uA, uB, smoothstep(0.25, 0.6, r)); c = mix(c, vec3(0.05), smoothstep(0.52, 0.6, r));
        gl_FragColor = vec4(c, 1.0);
        #include <colorspace_fragment>
      }`,side:Qe}),a=[],i=new Be;for(let r=0;r<o;r++){let c=new Be,h=new we(t,s),l=new we(t,s);l.scale.x=-1,c.add(h,l),i.add(c),a.push({b:c,l:h,r:l,ph:r*1.7,cx:Ee.lerp(e.x0,e.x1,(r+.5)/o),cy:Ee.lerp(e.y0,e.y1,r*37%10/10),cz:Ee.lerp(e.z0,e.z1,r*53%10/10)})}function n(r){for(let c of a){let h=r*.5+c.ph;c.b.position.set(c.cx+Math.sin(h)*1.6,c.cy+Math.sin(h*2.3)*.5,c.cz+Math.cos(h*.9)*.8),c.b.rotation.y=Math.atan2(Math.cos(h)*1.6,-Math.sin(h*.9)*.8);let l=Math.sin(r*16+c.ph*3)*1.1;c.l.rotation.y=l,c.r.rotation.y=-l,c.b.rotation.x=-.4}}return{group:i,update:n}}var Li="/assets/game/";function Gn(o){Li=o.endsWith("/")?o:`${o}/`}function Vs(){return Li}function Dn(o){return`${Li}models/${o}.glb`}function Lo(o,e){return o.setMeshoptDecoder&&!o.meshoptDecoder&&o.setMeshoptDecoder(hn),o.loadAsync(Dn(e))}async function Fn(o,e){let t=await fetch(e);if(!t.ok)throw new Error(`${t.status} ${e}`);return URL.createObjectURL(await t.blob())}var Gi=["env_canopy_wall_a","env_canopy_wall_b","env_canopy_far","env_liana_curtain","env_liana_curtain_b","env_understory_trees","env_fern_cluster_bg","env_palm_cluster","env_fg_leaves","env_fg_leaves_b","env_fg_leaves_c","env_fg_hang","env_shore_plants","env_island_mid","env_giant_trunk","env_strangler_fig","env_snag","env_temple_far","env_ruin_wall_mid","env_rocks_shore","env_cliff_falls","env_cliff_falls_lo","env_temple_ruin","env_ruin_gate","env_ruin_arch"],js=new Map,Po=new Map,X0=new ko;function Bn(o,e){if(!o||o.array instanceof Float32Array)return o;let t=new Float32Array(o.count*e);for(let s=0;s<o.count;s++)t[s*e]=o.getX(s),e>1&&(t[s*e+1]=o.getY(s)),e>2&&(t[s*e+2]=o.getZ(s));return new Me(t,e)}function J0(o,e){let t=[];return e.scene.updateMatrixWorld(!0),e.scene.traverse(s=>{if(!s.isMesh)return;let a=s.geometry.clone();if(a.setAttribute("position",Bn(a.attributes.position,3)),a.attributes.normal&&a.setAttribute("normal",Bn(a.attributes.normal,3)),a.applyMatrix4(s.matrixWorld),a.attributes.normal){let i=a.attributes.normal,n=new j;for(let r=0;r<i.count;r++)n.fromBufferAttribute(i,r).normalize(),i.setXYZ(r,n.x,n.y,n.z)}a.computeBoundingBox(),a.computeBoundingSphere(),t.push({name:s.name,geometry:a,leaves:/Leaves$/.test(s.name)})}),t}async function Wn(o=Gi){await Promise.all(o.map(t=>{if(js.has(t))return null;if(Po.has(t))return Po.get(t);let s=Lo(X0,t).then(a=>js.set(t,J0(t,a))).catch(a=>{console.warn(`[env] missing ${t}`,a?.message??a),js.set(t,[])}).finally(()=>Po.delete(t));return Po.set(t,s),s}));let e=new Map;for(let t of o)e.set(t,js.get(t)??[]);return e}function Ys(o){return js.get(o)??[]}var Pi=new Map;function Nn(o="high"){let e=o==="low"?"lo":"hi";if(Pi.has(e))return Pi.get(e);let t=`${Vs()}textures/${o==="low"?"env_leaves_lo":"env_leaves"}.webp`,a=Fn(`textures/${o==="low"?"env_leaves_lo":"env_leaves"}.webp`,t).then(i=>new tn().loadAsync(i).finally(()=>URL.revokeObjectURL(i))).then(i=>(i.flipY=!1,i.colorSpace=Va,i.anisotropy=o==="high"?4:2,i.generateMipmaps=!0,i.minFilter=Ua,i.magFilter=Bs,i.needsUpdate=!0,i)).catch(i=>(console.warn("[env] leaf atlas missing",i?.message??i),null));return Pi.set(e,a),a}var Go={uBackSunView:{value:new j(-.4,.5,-.75)},uWind:{value:1}};function Do(o={}){let e=o.mul instanceof V?o.mul:new V().setScalar(o.mul??1);return{uGradeSat:{value:o.sat??1},uGradeMul:{value:e},uGradeLift:{value:new V(o.liftColor??D.fog).multiplyScalar(o.lift??0)},uMistColor:{value:new V(o.mistColor??D.fog)},uMist:{value:new j(o.mist??0,o.mistY?.[0]??-3,o.mistY?.[1]??4)},uKiss:{value:new Ge(o.kiss??.3,o.cool??.35)},uKissCol:{value:new j(1,.72,.32)},uCoolTint:{value:new j(.62,.86,.92)}}}var Z0={uKissCol:{value:new j(1,.72,.32)},uCoolTint:{value:new j(.62,.86,.92)}},Q0=`
uniform float uGradeSat; uniform vec3 uGradeMul; uniform vec3 uGradeLift; uniform vec3 uMistColor; uniform vec3 uMist;
uniform vec2 uKiss; uniform vec3 uKissCol; uniform vec3 uCoolTint;
varying float vEnvY;`,el=`
{
  float l = dot(gl_FragColor.rgb, vec3(0.2126, 0.7152, 0.0722));
  gl_FragColor.rgb = mix(vec3(l), gl_FragColor.rgb, uGradeSat) * uGradeMul + uGradeLift;
  float m = uMist.x * (1.0 - smoothstep(uMist.y, uMist.z, vEnvY));
  gl_FragColor.rgb = mix(gl_FragColor.rgb, uMistColor, m);
}`,tl=`
uniform float uTime; uniform float uWind; uniform vec4 uSway; // amp, heightRef, flutter, y0
varying float vEnvY;
vec4 envWorld(vec3 p) {
#ifdef USE_INSTANCING
  return modelMatrix * instanceMatrix * vec4(p, 1.0);
#else
  return modelMatrix * vec4(p, 1.0);
#endif
}`;function On(o,e,{sway:t=null}={}){Object.assign(o.uniforms,Z0,e),o.uniforms.uTime=Le.uTime,o.uniforms.uWind=Go.uWind,o.uniforms.uBackSunView=Go.uBackSunView,o.uniforms.uSway={value:new Ct(t?.amp??0,t?.h??10,t?.flutter??0,t?.y0??0)},o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
${tl}`).replace("#include <begin_vertex>",`#include <begin_vertex>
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
${Q0}
uniform vec3 uBackSunView;`).replace("#include <color_fragment>",`
#if defined( USE_COLOR_ALPHA )
  diffuseColor.rgb *= vColor.rgb; float envExpo = vColor.a < 0.03 ? 0.3 : vColor.a;
#elif defined( USE_COLOR )
  diffuseColor.rgb *= vColor; float envExpo = 0.5;
#else
  float envExpo = 0.5;
#endif`).replace("#include <tonemapping_fragment>",`${el}
#include <tonemapping_fragment>`)}function Un(o,{rim:e=.45,sheen:t=.12,sway:s=null,key:a=""}={}){let i=We({vertexColors:!0,rim:e,sheen:t}),n=i.onBeforeCompile;i.onBeforeCompile=(c,h)=>{n(c,h),On(c,o,{sway:s})};let r=i.customProgramCacheKey;return i.customProgramCacheKey=()=>`${r()}-envsolid`,i.userData.grade=o,i}function In(o,e={}){let t=We({vertexColors:!0,rim:e.rim??.6,sheen:.1,map:e.map,side:Qe});t.alphaTest=e.alphaTest??.45,t.alphaToCoverage=!!globalThis.__ENV_A2C,t.defines={ENV_LEAVES:""};let s=e.trans??.35,a=t.onBeforeCompile;t.onBeforeCompile=(n,r)=>{a(n,r),On(n,o,{sway:e.sway}),n.uniforms.uTrans={value:s},n.uniforms.uTransColor={value:new V(D.grassTip).lerp(new V(D.sunGlow),.35)},n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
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
#include <opaque_fragment>`)};let i=t.customProgramCacheKey;return t.customProgramCacheKey=()=>`${i()}-envleaf`,t.userData.grade=o,t}function Yn(o){let e=o>>>0||1;return()=>(e=e*1664525+1013904223>>>0)/4294967296}var Di=(o,e,t)=>o+(e-o)*t,sl={env_canopy_wall_a:{amp:.16,h:22,flutter:.03},env_canopy_wall_b:{amp:.16,h:22,flutter:.03},env_canopy_far:{amp:.1,h:25,flutter:0},env_liana_curtain:{amp:.35,h:-14,flutter:.04,y0:0},env_liana_curtain_b:{amp:.35,h:-14,flutter:.04,y0:0},env_understory_trees:{amp:.1,h:9,flutter:.03},env_fern_cluster_bg:{amp:.08,h:2.5,flutter:.03},env_palm_cluster:{amp:.25,h:11,flutter:.04},env_fg_leaves:{amp:.1,h:4,flutter:.02},env_fg_leaves_b:{amp:.1,h:4,flutter:.02},env_fg_leaves_c:{amp:.1,h:4,flutter:.02},env_fg_hang:{amp:.12,h:-5,flutter:.02,y0:0},env_shore_plants:{amp:.07,h:2.5,flutter:.02},env_island_mid:{amp:.06,h:5,flutter:.02},env_giant_trunk:{amp:.05,h:30,flutter:.02},env_strangler_fig:{amp:.05,h:30,flutter:.02},env_snag:{amp:.03,h:20,flutter:.02},env_ruin_wall_mid:{amp:.04,h:8,flutter:.02},env_cliff_falls:{amp:.05,h:26,flutter:.02},env_temple_far:{amp:0,h:20,flutter:0}},Fo={fg:{sat:.62,mul:.6,lift:.012,mist:0,kiss:.1,cool:.45},shore:{sat:.95,mul:.78,lift:0,mist:.1,mistY:[-3.4,-1.5],kiss:.25,cool:.4},near:{sat:.72,mul:.5,lift:0,mist:.12,mistY:[-3.4,-.5],kiss:.35,cool:.4},mid:{sat:.65,mul:.52,lift:.02,mist:.28,mistY:[-3.2,2.5],kiss:.35,cool:.45},back:{sat:.6,mul:.56,lift:.03,mist:.32,mistY:[-3,5],kiss:.4,cool:.4},far:{sat:.55,mul:.52,lift:.04,mist:.28,mistY:[-3,7],kiss:.35,cool:.35},landmark:{sat:.4,mul:.3,lift:0,mist:.08,mistY:[-3,4],kiss:.2,cool:.2},midlow:{sat:.9,mul:.36,lift:0,mist:0,mistY:[-3.2,-1],kiss:.4,cool:.5},landmarkMid:{sat:.35,mul:.4,lift:.015,mist:.1,mistY:[-3,3],kiss:.25,cool:.3},cliff:{sat:.62,mul:.48,lift:0,mist:.18,mistY:[-3,3],kiss:.4,cool:.45},palmNear:{sat:.5,mul:.44,lift:0,mist:.12,mistY:[-3.4,-.5],kiss:.22,cool:.45},palmMidlow:{sat:.62,mul:.34,lift:0,mist:0,mistY:[-3.2,-1],kiss:.25,cool:.5}},ol={"1-1":[{asset:"env_strangler_fig",x:97.3,z:-22.5,s:.62,ry:2.4}]},il={env_ruin_gate:1.55,env_ruin_arch:1.6},al={low:{far:.5,back:1,mid:.5,midlow:1,palmMidlow:.7,near:.6,palmNear:.6,shore:.4,fg:1},med:{far:.85,back:1,mid:.95,near:1,shore:1,fg:1},high:{}},Ks={env_canopy_wall_a:{to:"env_canopy_far",sx:.85,sy:.9},env_canopy_wall_b:{to:"env_canopy_far",sx:.85,sy:.95},env_cliff_falls:{to:"env_cliff_falls_lo",sx:1,sy:1,tiers:["low"]}},nl={low:new Set(["back","mid","near","cliff"]),med:new Set(["back"]),high:new Set},Bi=class{constructor(e,{grade:t,chunk:s=0,atlas:a,tier:i,mat:n={},vault:r=null}){this.name=e,this.vault=r,this.tier=i,this.keep=al[i]?.[e]??1,this.thin=Yn(e.length*977+31),this.grade=Do(t),this.chunk=s,this.atlas=a,this.matOpts=n,this.items=new Map,this.mats=new Map}place(e,t,s,a,i={}){if(this.vault?.(t,a))return!1;if(nl[this.tier]?.has(this.name)&&Ks[e]&&(!Ks[e].tiers||Ks[e].tiers.includes(this.tier))&&Ys(Ks[e].to).length){let h=Ks[e];i={...i,sx:(i.sx??i.s??1)*h.sx,sy:(i.sy??i.s??1)*h.sy,sz:i.sz??i.s??1},e=h.to}if(!Ys(e).length||this.keep<1&&!i.landmark&&this.thin()>this.keep)return!1;let n=i.s??1,r=new qe().compose(new j(t,s,a),new st().setFromEuler(new vt(i.rx??0,i.ry??0,i.rz??0,"ZYX")),new j(i.sx??n,i.sy??n,i.sz??n)),c=new V().setScalar(i.tint??1);return i.hue&&c.multiply(new V(i.hue)),this.items.has(e)||this.items.set(e,[]),this.items.get(e).push({m:r,c,x:t}),!0}material(e,t){let s=`${e}|${t}`;if(!this.mats.has(s)){let a=sl[e],i=this.matOpts,n=t?In(this.grade,{map:this.atlas,sway:a,trans:i.trans??.4,rim:i.rim??.6}):Un(this.grade,{sway:e==="env_liana_curtain"?a:null,rim:i.solidRim??.45});this.mats.set(s,n)}return this.mats.get(s)}build(e,t){for(let[s,a]of this.items){let i=Ys(s),n=new Map;for(let r of a){let c=this.chunk?Math.floor((r.x+this.chunk/2)/this.chunk):0;n.has(c)||n.set(c,[]),n.get(c).push(r)}for(let r of i)if(!(r.leaves&&!this.atlas))for(let[,c]of n){let h=new it(r.geometry,this.material(s,r.leaves),c.length);c.forEach((f,p)=>{h.setMatrixAt(p,f.m),h.setColorAt(p,f.c)}),h.instanceMatrix.needsUpdate=!0,h.instanceColor&&(h.instanceColor.needsUpdate=!0),h.computeBoundingBox(),h.computeBoundingSphere(),h.castShadow=!1,h.receiveShadow=!1,h.name=`env:${this.name}:${s}:${r.name}`,e.add(h);let l=(r.geometry.index?r.geometry.index.count:r.geometry.attributes.position.count)/3*c.length;t.meshes++,t.instances+=c.length,t.tris+=l,t.perLayer[this.name]=(t.perLayer[this.name]??0)+l;let u=`${this.name}:${s.replace("env_","")}`;t.perAsset[u]=(t.perAsset[u]??0)+l}}}};function rl(o){let e=o.width??o.map.w,t=Nt(o.map,1),s=t.filter(f=>f.yBottom===0).map(f=>({x0:f.x0,x1:f.x1,top:f.yTop})).sort((f,p)=>f.x0-p.x0),a=[],i=-30;for(let f of s)f.x0>i+.5&&a.push({x0:i,x1:f.x0}),i=Math.max(i,f.x1);i<e+30&&a.push({x0:i,x1:e+30});let n=f=>{for(let p of s)if(f>=p.x0&&f<=p.x1)return p.top;return null},r=new Float32Array(e);for(let f=0;f<e;f++)for(let p=o.map.h-1;p>=0;p--)if(o.map.get(f,p)!==0){r[f]=p+1;break}let c=[];for(let f=0;f<e;f++){let p=[];for(let d=0;d<o.map.h;d++)o.map.get(f,d)!==0&&o.map.get(f,d+1)===0&&p.push(d+1);c.push(p)}let h=(f,p)=>{let d=new Set;for(let y=Math.max(0,Math.floor(f-p));y<=Math.min(e-1,Math.ceil(f+p));y++)for(let E of c[y])d.add(E);return[...d]},l=(f,p=9)=>{let d=3;for(let y=Math.max(0,Math.floor(f-p));y<=Math.min(e-1,Math.ceil(f+p));y++)d=Math.max(d,r[y]);return d},u=[];for(let f of[...t,...Nt(o.map,Fe.STONE)]){let p=Math.min(n(f.x0-.5)??-9,n(f.x1+.5)??-9);(f.yTop>p+.5||f.yBottom>0)&&u.push(f.x0,f.x1)}return{W:e,rects:t,ground:s,pits:a,groundTop:n,skyline:l,floorsNear:h,edges:u}}function ll(o,e){let t=16.5-o,s=Math.max(e?.aspect??1.78,1.78);return Math.tan(Ee.degToRad((e?.fov??33)/2))*t*s}function kt(o,e,t,{step:s=[8,14],gap:a=.15,gapLen:i=[8,16],cluster:n=.25,clusterStep:r=[2,4]}={}){let c=[],h=e+o()*s[0];for(;h<t;){if(o()<a){h+=Di(i[0],i[1],o());continue}if(c.push(h),o()<n){h+=Di(r[0],r[1],o());continue}h+=Di(s[0],s[1],o())}return c}function Vn(o,{bw:e=1.15,bh:t=.62,wob:s=0,tag:a="ruincourse"}={}){if(o.userData.coursed)return;o.userData.coursed=!0;let i=c=>c.toFixed(3),n=o.onBeforeCompile;o.onBeforeCompile=(c,h)=>{n(c,h),c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vRuinW;`).replace("vEnvY = envWorld(transformed).y;","vEnvY = envWorld(transformed).y; vRuinW = envWorld(transformed).xyz;"),c.fragmentShader=c.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vRuinW;`).replace("tx = mix(tx, vec4(1.0, 0.0, 1.0, 1.0), solidPart);",`tx = mix(tx, vec4(1.0, 0.0, 1.0, 1.0), solidPart);
  if (solidPart > 0.5) {
    vec3 fn = normalize(cross(dFdx(vRuinW), dFdy(vRuinW)));
    vec2 q = abs(fn.x) > 0.6 ? vRuinW.zy : (abs(fn.y) > 0.6 ? vRuinW.xz : vRuinW.xy);
    q.y += ${i(s)} * (sin(q.x * 0.31) + 0.5 * sin(q.x * 0.87 + 1.3));   // (strata: the beds undulate)
    float row = floor(q.y / ${i(t)});
    float u = q.x / (${i(e)} * (0.75 + 0.5 * fract(sin(row * 3.17) * 917.3))) + fract(sin(row * 12.9898) * 43758.5453) * 3.0;
    vec2 f = vec2(fract(u), fract(q.y / ${i(t)}));
    float bn = fract(sin((floor(u) + row * 17.0) * 78.233) * 43758.5453);
    float jd = min(min(f.x, 1.0 - f.x) * ${i(e)}, min(f.y, 1.0 - f.y) * ${i(t)});
    float jAA = fwidth(jd) + 0.01;
    float joint = 1.0 - smoothstep(0.015, 0.03 + jAA, jd);
    tx.r = (0.8 + 0.34 * bn) * (1.0 - 0.5 * joint) * (1.0 - 0.18 * smoothstep(0.5, 0.0, f.y));
  }`)};let r=o.customProgramCacheKey;o.customProgramCacheKey=()=>`${r()}-${a}`}var ss=(o,e,t)=>t+(o-t)*16.5/(16.5-e),Fi=(o,e,t)=>t+(o-t)*16.5/(16.5-e),jn=2.9+2.2;async function Kn({scene:o,level:e,camera:t,tier:s="high",waterY:a=-3.2,vault:i=null}){let n=s==="low",r=e.def?.biome==="canopy",c=new Set((e.def?.props??[]).map(k=>k.name)),h=Gi.filter(k=>(k==="env_cliff_falls"?!n:k==="env_cliff_falls_lo"?n:k==="env_ruin_gate"||k==="env_ruin_arch"?c.has(k):!0)&&(k.includes("cliff_falls")?e.def?.waterfalls?.length:!0)),[l]=await Promise.all([Nn(s),Wn(h)]),u=new Be;u.name="env-layers";let f=rl(e),p=f.W,d=(e.def?.seed??1771)*7+13,y=k=>Yn(d+k*1013),E={},g={circles:[],boxes:[]},v=[],m=(k,P,Y=0,J={})=>E[k]=new Bi(k,{grade:Fo[P??k],chunk:Y,atlas:l,tier:s,mat:J,vault:i}),b=k=>{let P=ll(k,t)+6;return[-P,p+P]},x=a,H=[],M=(e.def?.waterfalls??[]).map(k=>({x:k.x,z:k.z??-55,h:k.h??24,w:k.w??4})),A=(k,P,Y=6)=>M.some(J=>{let ue=16.5-J.z,re=16.5-P;return Math.abs(k-J.x)/re<(J.h*.45+Y)/ue}),F=(e.def?.props??[]).find(k=>k.name==="temple_stepped"),L=[{x:F?Math.min(F.x-12,p-2):p*.86,z:-104,s:1.25,ry:-.1,sun:!0},{x:p*.33,z:-100,s:1.35,ry:.18,sink:-2.2,twin:!0,asset:"env_temple_ruin"}],U=e.def?.id;U==="camp"&&L.splice(1,1);let G=L.map(k=>({...k})),K=0,te=k=>U==="camp"&&k>8&&k<44,C=k=>te(k)&&K++%3!==2;U==="1-3"&&(L[0].gx=L[0].x,L[0].s*=.7,L[0].x-=50,L[0].ry=.2);for(let k of[...L,...G])k.T=21*k.s*Math.abs(k.sx??1);let O=(k,P,Y)=>G.some(J=>[-8,0,8].some(ue=>{let re=J.x+ue,S=16.5-P,w=16.5-J.z,T=(k-Y/2-re)/S,_=(k+Y/2-re)/S,R=(J.x-J.T-re)/w,W=(J.x+J.T-re)/w;return _>R&&T<W}));for(let k of L)v.push({x:(k.gx??k.x)+2,z:-26,w:6,landmark:!0});let B=[],se=[],ie=(k,P,Y=6)=>B.every(J=>{let ue=(k+J.x)/2;return Math.abs(ss(k,P,ue)-ss(J.x,J.z,ue))>=Y}),he=(k,P,Y,J)=>{let ue=f.floorsNear(k,12),re=null,S=-1;for(let w=J;w>=J-6;w-=.25){let T=1/0;for(let _ of[-8,0,8]){let R=f.groundTop(k+_)??3,W=Fi(w+Y,P,R+2.9+2.2);for(let N of ue)T=Math.min(T,Math.abs(W-N))}if(T>=1.5)return w;T>S&&(S=T,re=w)}return S>=.9?re:null},ne=(k,P,Y)=>[-4,0,4].some(J=>{let ue=f.groundTop(k+J);if(ue===null)return!1;let re=Fi(Y,P,ue+jn);return re>ue+.8&&re<ue+4.2}),de=(k,P,Y)=>{for(let J=Math.floor(k-14);J<=k+14;J+=1){let ue=f.groundTop(J+.5)??3;for(let re of f.floorsNear(J+.5,.4)){if(re<ue+2)continue;let S=ss(k,P,J+.5),w=Fi(Y,P,re+jn);if(Math.abs(S-J-.5)<6&&w>ue&&w<re+3)return!0}}return!1};{let k=y(1),P=m("landmark","landmark",0,{trans:.1,rim:.2,solidRim:.15});for(let w of L)P.place(w.asset??"env_temple_far",w.x,x-3.2-(w.sink??0),w.z,{s:w.s,sx:w.s*(w.sx??1),sy:w.s*(w.sy??1),ry:w.ry,landmark:!0});let Y=m("farShore","back",120,{trans:.3,rim:.4,solidRim:.3}),J=y(8);for(let w of G.filter(T=>T.sun))for(let T=-w.T*1.1;T<=w.T*1.1;T+=5+J()*5){let _=-78-J()*12,R=1.6+J()*1.4;Y.place("env_fern_cluster_bg",w.x+T,x-.5-J()*.4,_,{s:R,sx:R*(1.3+J()*.8)*(J()<.5?-1:1),sy:R*(.45+J()*.35),ry:(J()-.5)*.6,landmark:!0}),J()<.45&&Y.place("env_rocks_shore",w.x+T+2+J()*2,x-.3,_+2,{s:1.5+J()*1.5,sy:1+J()*.8,ry:J()*6.28,landmark:!0})}let ue=m("far","far",140,{trans:.2,rim:.4}),[re,S]=b(-112);for(let w of kt(k,re,S,{step:[30,44],gap:.12,gapLen:[10,18],cluster:.2,clusterStep:[10,14]})){let T=.95+k()*.45,_=-110-k()*16;if(O(w,_,40*T*.6)){ue.place("env_canopy_far",w,x-1.5-9*T,-106+k()*3,{sx:T,sy:T*.85,sz:T,ry:(k()-.5)*.4});continue}ue.place("env_canopy_far",w,x-1.5-k()*3,_,{sx:T*(.8+k()*.4),sy:T*(.7+k()*.6),sz:T,ry:(k()<.35?Math.PI:0)+(k()-.5)*.4,tint:.92+k()*.16})}}{let k=y(2),P=m("back","back",100,{trans:.35,rim:.55}),Y=m("cliff","cliff",100,{trans:.3,rim:.5,solidRim:.35});for(let S of M){let w=S.h/26;Y.place("env_cliff_falls",S.x,x-.5,S.z,{s:w,ry:(k()-.5)*.1,landmark:!0}),H.push({x:S.x,y:x-.5+S.h,z:S.z+1.6*w,w:S.w,h:S.h-.5}),g.boxes.push({x0:S.x-12*w,z0:S.z-5*w,x1:S.x+12*w,z1:S.z+4.5*w})}let[J,ue]=b(-62),re=0;for(let S of kt(k,J,ue,{step:[16,26],gap:.18,gapLen:[8,16],cluster:.15,clusterStep:[7,10]})){let w=-58-k()*14,T=.66+k()*.2,_=M.find($=>Math.abs(S-$.x)<$.h*.6);_&&(w=Math.min(w,_.z-6));let R=re++%2?"env_canopy_wall_a":"env_canopy_wall_b";if(O(S,w,36*T)){P.place("env_fern_cluster_bg",S,x-.3,w+6,{s:1.2+k()*.4,sx:(1.2+k()*.4)*(k()<.5?-1:1),ry:(k()-.5)*.6});continue}let W=k()<.4,N=W?1.15+k()*.35:.6+k()*.35;P.place(R,S,x-.8-k()*1.6-(W?0:2.5),w,{sx:T*(.8+k()*.4),sy:T*N,sz:T,ry:(k()<.4?Math.PI:0)+(k()-.5)*.3,tint:.94+k()*.12})}}{let k=y(3),P=m("mid","mid",60,{trans:.4,rim:.6}),[Y,J]=b(-30),ue=m("midlow","midlow",60,{trans:.1,rim:.55}),re=m("islandMidlow","palmMidlow",60,{trans:.1,rim:.45}),S=m("palmMidlow","palmMidlow",60,{trans:.1,rim:.45}),w=0;for(let R of kt(k,Y,J,{step:[6,22],gap:.33,gapLen:[8,16],cluster:.15,clusterStep:[3,6]})){let W=-26-k()*12,N=.6+k()*1,$=k(),Q=w++%7===3?"env_strangler_fig":$<.14?"env_snag":$<.26?"env_palm_cluster":"env_giant_trunk",ae=k()<.4,oe={env_palm_cluster:9,env_strangler_fig:7,env_snag:4,env_giant_trunk:ae?7:5}[Q]*N;if(O(R,W,oe)||A(R,W,1))continue;let le=k()<.3?(k()-.5)*.28:0;if(Q==="env_giant_trunk"){let pe=ae?.55+k()*.2:.38+k()*.1,ce=ae?.8+k()*.25:.5+k()*.25;P.place(Q,R,x-.4,W,{sx:pe*ce,sy:pe*(ae?1+k()*.3:1.3+k()*.3),sz:pe*ce,ry:k()*6.28,rz:ae?le*.4:le}),g.circles.push({x:R,z:W,r:3*pe*ce}),B.push({x:R+2*pe,z:W})}else if(Q==="env_strangler_fig"){let pe=(k()<.5?.55:.36)+k()*.12;P.place(Q,R,x-.4,W,{s:pe,sy:pe*(1+k()*.2),ry:(k()-.5)*.8,rz:le*.5}),g.circles.push({x:R,z:W,r:3.2*pe}),B.push({x:R,z:W})}else if(Q==="env_snag"){let pe=.5*N;P.place(Q,R,x-.3,W,{s:pe,ry:k()*6.28,rz:le}),g.circles.push({x:R,z:W,r:1.6*pe})}else{let pe=.62*N,ce=-16-k()*4;if(ne(R,ce,x-.2+12.8*pe)&&(pe=Math.max(pe,1),ne(R,ce,x-.2+12.8*pe)))continue;if(de(R,ce,x-.2+12.8*pe)){k();continue}let me=(k()-.5)*1.2;if(C(R))continue;S.place(Q,R,x-.2,te(R)?ce*1.2:ce,{s:pe,ry:me}),g.circles.push({x:R,z:te(R)?ce*1.2:ce,r:2.2*pe})}}{let R=y(7);for(let W of kt(R,Y,J,{step:[12,24],gap:.25,gapLen:[8,14],cluster:.1,clusterStep:[8,10]})){let N=-23-R()*7,$=.75+R()*.5;if(O(W,N,15*$)||A(W,N,2))continue;let Q={s:$,sx:$*(R()<.5?-1:1),sy:$*(.85+R()*.35),ry:(R()-.5)*.5};if(C(W))continue;P.place("env_understory_trees",W,x-.2,te(W)?N*1.2:N,Q);let ae=te(W)?N*1.2:N;g.circles.push({x:W-3.8*$,z:ae,r:2.4*$},{x:W+3.6*$,z:ae,r:2*$})}}for(let R of ol[e.def?.id]??[])P.place(R.asset,R.x,x-.4,R.z,{s:R.s,ry:R.ry,landmark:!0}),g.circles.push({x:R.x,z:R.z,r:3.4*R.s}),B.push({x:R.x,z:R.z});let T=[];for(let R of kt(k,Y,J,{step:[15,24],gap:.3,gapLen:[8,14],cluster:.1,clusterStep:[5,7]})){let W=.8+k()*.55,N=-24-k()*12;if(n||O(R,N,12*W))continue;let $=ie(R,N)?"env_liana_curtain":"env_liana_curtain_b";$==="env_liana_curtain"&&B.push({x:R,z:N});let Q=Math.max(14.8,f.skyline(R,12)+9)-1.5+k()*5,ae={sx:W*(.8+k()*.5)*(k()<.5?-1:1),sy:W*(.8+k()*.5),sz:W,ry:(k()-.5)*.7,rz:(k()-.5)*.12};r||P.place($,R,Q,N,ae),T.push([R-7*W,R+7*W])}T.sort((R,W)=>R[0]-W[0]);for(let R=0;R+1<T.length;R++){let W=T[R][1],N=T[R+1][0];N-W>2.5&&!v.some($=>Math.abs($.x-(W+N)/2)<6)&&v.push({x:(W+N)/2,z:-26,w:Math.min(6,1.5+(N-W)*.4)})}let _=Y+k()*10;for(;_<J;){let R=-15.5-k()*4.5;if(!A(_,R,-2)){let W=.8+k()*.5,N=x+.05+7.8*W,$=O(_,R,4*W)||ne(_+1.5*W,R,N);$||de(_+1.5*W,R,N)||de(_-1.5*W,R,N)?($||k(),ue.place("env_fern_cluster_bg",_,x-.1,R,{s:W*1.15,sx:W*1.5,ry:(k()-.5)*.5,landmark:!0})):re.place("env_island_mid",_,x+.05,R,{s:W,sx:W*(k()<.5?-1:1),ry:(k()-.5)*.5,landmark:!0}),g.circles.push({x:_,z:R,r:4.5*W})}k()<.4&&ue.place("env_fern_cluster_bg",_+6+k()*5,x-.1,-15-k()*4.5,{s:.8+k()*.4,ry:(k()-.5)*.8}),_+=15+k()*10}for(let R of kt(k,Y+30,J,{step:[70,110],gap:0,cluster:0})){let W=-33-k()*4;if(n||A(R,W,0)||O(R,W,12))continue;let N=.9+k()*.2,$=he(R,W,8*N,x-2.2);$!==null&&(P.place("env_ruin_wall_mid",R,$,W,{s:N,ry:(k()-.5)*.3}),se.push(`wall@${R.toFixed(0)},${$.toFixed(1)},${W.toFixed(0)}`),g.boxes.push({x0:R-7*N,z0:W-1*N,x1:R+7*N,z1:W+2*N}))}}{let k=y(4),P=m("near","near",50,{trans:.4,rim:.6}),Y=m("palmNear","palmNear",50,{trans:.3,rim:.45}),[J,ue]=b(-13),re=[],S=(w,T,_)=>{let R=1/0;for(let W of[-8,-4,0,4,8]){let N=w+W,$=ss(w-_,T,N),Q=ss(w+_,T,N);for(let ae of f.edges)R=Math.min(R,Math.abs($-ae),Math.abs(Q-ae))}return R};for(let w of kt(k,J+4,ue,{step:[28,44],gap:.05,cluster:0})){let T=-11.5-k()*3;if(O(w,T,5))continue;let _=k()<.3,R=_?.55+k()*.1:.58+k()*.14,W=w,N=-1;for(let Q of[0,1,-1,2,-2,3,-3,4,-4,5,-5,6,-6,7,-7]){let ae=S(w+Q,T,1.8*R);if(ae>=.5){W=w+Q;break}ae>N&&(N=ae,W=w+Q)}let $=k()*6.28;e.def?.biome!=="gorge"&&(P.place(_?"env_strangler_fig":"env_giant_trunk",W,x-.3,T,{s:R,ry:$}),g.circles.push({x:W,z:T,r:(_?3.4:3.6)*R}),re.push(W),B.push({x:W,z:T}))}!O(-4.5,-8,6)&&e.def?.biome!=="gorge"&&(P.place("env_giant_trunk",-4.2,x-.3,-7.6,{s:.66,ry:2.2,landmark:!0}),g.circles.push({x:-4.2,z:-7.6,r:3.6*.66}),B.push({x:-4.2,z:-7.6}));for(let w of e.def?.props??[]){if(!w.name?.startsWith("env_")||!Ys(w.name).length)continue;if((w.z>-9?E.shore??P:w.z>-18?P:w.z>-45?E.mid:E.back).place(w.name,w.x,w.y,w.z,{s:w.s??1,ry:w.ry??0,landmark:!0,tint:il[w.name]??1}),se.push(`${w.name}@${w.x}`),w.name==="env_ruin_arch"){let _=Math.cos(w.ry??0)*2.8*(w.s??1),R=Math.sin(w.ry??0)*2.8*(w.s??1);for(let W of[-1,1])g.circles.push({x:w.x+W*_,z:w.z-W*R,r:1.1*(w.s??1)})}else g.circles.push({x:w.x,z:w.z,r:3.2*(w.s??1)})}for(let w of kt(k,J,ue,{step:[22,36],gap:.25,gapLen:[10,20],cluster:.2,clusterStep:[5,8]})){if(re.some(W=>Math.abs(W-w)<6))continue;let T=.6+k()*.25,_=-10-k()*4;if(O(w,_,9*T)||ne(w,_,x-.2+12.8*T)&&(T=1.05,ne(w,_,x-.2+12.8*T)))continue;if(de(w,_,x-.2+12.8*T)){k();continue}let R=(k()-.5)*.8;C(w)||(Y.place("env_palm_cluster",w,x-.2,te(w)?_*1.2:_,{s:T,ry:R}),g.circles.push({x:w,z:te(w)?_*1.2:_,r:2.2*T}))}for(let w of kt(k,J,ue,{step:n?[30,44]:[20,30],gap:.3,gapLen:[8,14],cluster:.1,clusterStep:[6,8]})){let T=.7+k()*.35,_=!n&&ie(w,-13)?"env_liana_curtain":"env_liana_curtain_b";_==="env_liana_curtain"&&B.push({x:w,z:-13});let R=Math.max(12.6,f.skyline(w,10)+7.2)-.5+k()*3,W=-12-k()*3,N={sx:T*(.8+k()*.5)*(k()<.5?-1:1),sy:T*(.8+k()*.4),sz:T,ry:(k()-.5)*.6,rz:(k()-.5)*.1};r||P.place(_,w,R,W,N)}}{let k=y(5),P=m("shore","shore",50,{trans:.25,rim:.5}),[Y,J]=b(-6),ue=re=>f.pits.some(S=>re>S.x0-4&&re<S.x1+4);for(let re of kt(k,Y,J,{step:[7,13],gap:.15,cluster:.35,clusterStep:[1.5,3]})){if(!ue(re))continue;let S=.6+k()*.6,w=-4.5-k()*4;P.place("env_rocks_shore",re,x-.2,w,{s:S,ry:k()*6.28,tint:.85+k()*.15}),g.circles.push({x:re,z:w,r:1.7*S})}for(let[re,S,w]of[[-1.6,-4.4,1.35],[-6.8,-5.2,1.2],[-10.5,-6.5,1.4]])P.place("env_shore_plants",re,x+.05,S,{s:w,sx:w*(re<-5?-1:1),ry:(k()-.5)*.6,landmark:!0}),g.circles.push({x:re,z:S,r:2.1*w});P.place("env_rocks_shore",-3.4,x-.2,-5,{s:1.1,ry:1.3,landmark:!0});for(let re of kt(k,Y,J,{step:[5,10],gap:.2,cluster:.3,clusterStep:[1.5,3]})){if(!ue(re))continue;let S=.8+k()*.5,w=-4.2-k()*4.5;P.place("env_shore_plants",re,x+.05,w,{s:S,sx:S*(k()<.5?-1:1),ry:(k()-.5)*1}),g.circles.push({x:re,z:w,r:2.1*S})}}{let k=y(6),P=m("fg","fg",24,{trans:.32,rim:.5,solidRim:.15}),Y=(w,T,_)=>{let R=0;for(let W of[-6,0,6]){let N=w+W,$=ss(w-3*_,T,N),Q=ss(w+3*_,T,N),ae=0;for(let oe of f.pits)ae+=Math.max(0,Math.min(Q,oe.x1)-Math.max($,oe.x0));R=Math.max(R,ae/(Q-$))}return R},J=-6+k()*6,ue=0;for(;J<p+12;){if(J>1&&J<p-1&&Y(J,5.8,1.1)>.25){J+=1.5;continue}let w=f.groundTop(J),T=w===null?1.5:Math.min(1,w-2),_=4.8+k()*2,R=.95+k()*.3,W=["env_fg_leaves","env_fg_leaves_b","env_fg_leaves_c"][ue++%3];P.place(W,J,T,_,{s:R,sx:R*(k()<.5?-1:1),sy:R*(.9+k()*.25),ry:(k()-.5)*.9,rz:(k()-.5)*.22}),J+=k()<.25?4+k()*3:16+k()*10}let re=e.def?.lianas||[],S=w=>re.some(T=>Math.abs(w-(T.x+.5))<T.len+10);for(let w of kt(k,8,p-8,{step:[40,70],gap:.1,cluster:0}))f.skyline(w,10)>8||S(w)||(se.push(`hang@${w.toFixed(0)}`),P.place("env_fg_hang",w,11.4,5.4+k()*1.2,{s:.62+k()*.12,sx:(.62+k()*.12)*(k()<.5?-1:1),ry:(k()-.5)*.4}))}let xe={meshes:0,instances:0,tris:0,perLayer:{},perAsset:{},placed:se,pendants:B.length};for(let k of Object.keys(E))E[k].build(u,xe);for(let k of Object.values(E))for(let[P,Y]of k.mats)P.startsWith("env_ruin_wall_mid|")?Vn(Y):P.startsWith("env_cliff_falls")&&Vn(Y,{bw:3.4,bh:1.35,wob:.35,tag:"cliffcourse"});o.add(u),xe.tris=Math.round(xe.tris);for(let k in xe.perLayer)xe.perLayer[k]=Math.round(xe.perLayer[k]/100)/10;for(let k in xe.perAsset)xe.perAsset[k]=Math.round(xe.perAsset[k]/100)/10;return{group:u,stats:xe,layers:E,waterfalls:H,shore:g,gaps:v,landmarks:L.map(k=>({x:k.x,z:k.z,s:k.s})),dispose(){o.remove(u),u.traverse(k=>{k.isInstancedMesh&&k.dispose()});for(let k of Object.values(E))for(let P of k.mats.values())P.dispose()}}}var Se={skyZenith:3114672,skyMid:8176828,skyHorizon:13625024,skyWarm:16762478,skyWarmHi:16769960,skyCoolLo:10273986,skyCoolHi:8434367,sunCore:D.sunCore,sunGlow:16760666,cloudLit:16773586,cloudShade:9681328,fogCool:8172208,fogMid:3108724,fogWarm:16045466,mistCool:9224898,mistWarm:16769704,mistNear:2908255,mistMid:4885130,mistFar:8238256,sunLight:16768170,hemiSky:10935499,hemiGround:5337135,ray:16770982,mote:16773824,waterDeep:865065,waterMid:1792330,waterShallow:3639920,waterReflCanopy:1989180,waterReflMist:10473392,foam:15398888,waterMist:8370360},yt=(()=>{let o=Ee.degToRad(7.5),e=Ee.degToRad(-19);return new j(Math.cos(o)*Math.sin(e),Math.sin(o),-Math.cos(o)*Math.cos(e)).normalize()})(),$s=new j(-.5,.75,.45).normalize(),Wi=o=>new V(o),Ni=o=>`vec3(${o.r.toFixed(5)}, ${o.g.toFixed(5)}, ${o.b.toFixed(5)})`,nt=`
float eh21(vec2 p) { vec3 p3 = fract(vec3(p.xyx) * 0.1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
vec2 eh22(vec2 p) { vec3 p3 = fract(vec3(p.xyx) * vec3(0.1031, 0.1030, 0.0973)); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.xx + p3.yz) * p3.zy); }
float evn(vec2 p) { vec2 i = floor(p), f = fract(p); vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(eh21(i), eh21(i + vec2(1, 0)), u.x), mix(eh21(i + vec2(0, 1)), eh21(i + vec2(1, 1)), u.x), u.y); }
float efbm(vec2 p) { float a = 0.5, s = 0.0; mat2 r = mat2(0.8, -0.6, 0.6, 0.8);
  for (int i = 0; i < 4; i++) { s += a * evn(p); p = r * p * 2.03 + 11.7; a *= 0.5; } return s / 0.9375; }
float efbm3(vec2 p) { float a = 0.5, s = 0.0; mat2 r = mat2(0.8, -0.6, 0.6, 0.8);
  for (int i = 0; i < 3; i++) { s += a * evn(p); p = r * p * 2.03 + 11.7; a *= 0.5; } return s / 0.875; }
`;function os(o){let e=o>>>0||1;return()=>(e=e*1664525+1013904223>>>0)/4294967296}function $n(o,e=new j){let t=new j;o.getWorldDirection(t);let s=Math.abs(t.z)>1e-4?-o.position.z/t.z:16;return e.copy(o.position).addScaledVector(t,s)}function Oi(o,e=4){let t=_t.shadowmap_pars_fragment,s=/float phi = interleavedGradientNoise\( gl_FragCoord\.xy \) \* PI2;\s*shadow = \([\s\S]*?\) \* 0\.2;/;if(!s.test(t)||!o.fragmentShader.includes("#include <shadowmap_pars_fragment>"))return!1;let a=Math.max(2,Math.min(5,e|0)),i=`
				float sAcc = 0.0;
				for (int j = 0; j < ${a}; j++) for (int i = 0; i < ${a}; i++) {
					vec2 o = (vec2(float(i), float(j)) - ${((a-1)/2).toFixed(1)}) * texelSize * max(shadowRadius, 1.0);
					sAcc += texture( shadowMap, vec3( shadowCoord.xy + o, shadowCoord.z ) );
				}
				shadow = sAcc * ${(1/(a*a)).toFixed(6)};`;return o.fragmentShader=o.fragmentShader.replace("#include <shadowmap_pars_fragment>",t.replace(s,i)),!0}var cl=`
{
  float l = dot(gl_FragColor.rgb, vec3(0.2126, 0.7152, 0.0722));
  gl_FragColor.rgb = mix(vec3(l), gl_FragColor.rgb, uGradeSat) * uGradeMul + uGradeLift;
}`,hl=new Set(["temple_stepped"]),qn={ruin_pillar_b:1.5},ul={ruin_arch:{hideGlow:!0,sat:.32,mul:new V(.4,.46,.43)},ruin_head:{sat:.42,mul:new V(.26,.29,.25),damp:{y:-3.2,h:.9}}},fl=({y:o,h:e})=>t=>{t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
varying float vPGWy;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vPGWy = (modelMatrix * vec4(transformed, 1.0)).y;`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
varying float vPGWy;`).replace("#include <colorspace_fragment>",`{
  float wet = 1.0 - smoothstep(${o.toFixed(3)} + 0.04, ${(o+e).toFixed(3)}, vPGWy);
  gl_FragColor.rgb *= mix(vec3(1.0), vec3(0.58, 0.7, 0.68), wet);
}
#include <colorspace_fragment>`)},qs=3,pl=new Set(["1-4"]);function Xn(o,e){if(o>=qs)return{...e.fg,mul:.42,sat:.6,lift:.01};let t=o>-9?e.shore:o>-18?e.near:o>-45?e.mid:e.back,s=o>-9?.66:o>-18?.58:o>-45?.55:.6;return{...t,mul:s,sat:Math.min(.8,t.sat??1),lift:o>-18?0:.02}}function Ii(o,e,t=null,s="kitgrade"){let a=o.clone(),i=o.onBeforeCompile,n=Do(e);a.onBeforeCompile=(c,h)=>{i?.call(o,c,h),t?.(c),c.uniforms.uGradeSat=n.uGradeSat,c.uniforms.uGradeMul=n.uGradeMul,c.uniforms.uGradeLift=n.uGradeLift,c.fragmentShader=c.fragmentShader.replace("#include <common>",`#include <common>
uniform float uGradeSat; uniform vec3 uGradeMul; uniform vec3 uGradeLift;`).replace("#include <colorspace_fragment>",`${cl}
#include <colorspace_fragment>`)};let r=o.customProgramCacheKey?.bind(o);return a.customProgramCacheKey=()=>`${r?r():""}-${s}`,a.userData={...o.userData,envGraded:!0},a}function is(o,e,t,{zMax:s=-4,owned:a=null}={}){let i=(e?.def?.props??[]).filter(c=>(c.z??0)<=s||(c.z??0)>=qs);if(!i.length)return 0;let n=is.cache,r=0;for(let c of o.children){if(c.userData?.envPropGraded||a?.has(c))continue;let h=i.find(d=>Math.abs(c.position.x-d.x)<.001&&Math.abs(c.position.y-d.y)<.001&&Math.abs(c.position.z-d.z)<.001);if(!h)continue;if(hl.has(h.name)){c.visible=!1,c.userData.envPropGraded=!0,c.userData.envSuperseded=!0,r++;continue}let l=h.z;h.z>=qs&&pl.has(e.def?.id)&&(e.spawns??[]).find(y=>y.ch==="K"&&Math.abs(y.x-h.x)<4.5&&Math.abs(y.y-h.y)<3)&&(c.position.y=h.y-1.5,c.scale.multiplyScalar(.9)),qn[h.name]&&h.z>-9&&(c.position.y=h.y-qn[h.name],l=-10);let u=ul[h.name],f=u?{...Xn(l,t),sat:u.sat,mul:u.mul}:Xn(l,t),p=(l>=qs?"fg":l>-9?"shore":l>-18?"near":l>-45?"mid":"back")+(u?`|${h.name}`:"");c.traverse(d=>{if(d.isMesh&&l<=-4.5&&l<qs&&(d.castShadow=!1),!d.isMesh||!d.material||d.material.userData?.envGraded)return;if(d.material.isMeshBasicMaterial){u?.hideGlow&&(d.visible=!1);return}let y=`${d.material.uuid}|${p}`;n.has(y)||n.set(y,Ii(d.material,f,u?.damp?fl(u.damp):null,u?.damp?`kitgrade-${h.name}`:"kitgrade")),d.material=n.get(y)}),c.userData.envPropGraded=!0,r++}return r}is.cache=new Map;var dl=[{key:"foliage-v2",grade:{sat:.66,mul:.84,lift:0},rim:.28,trans:.2},{key:"windtoon-v2",grade:{sat:.66,mul:.88,lift:0},rim:.22}],ml=`
#include <normal_fragment_begin>
#ifdef DOUBLE_SIDED
  normal *= faceDirection;   // the bent normals are volume normals: the same on both sides of a leaf
#endif`;function gl(o,e=.6){if(!o||o.userData.envSoftened)return;let t=o.attributes.position,s=o.attributes.normal;if(!t||!s)return;let a=new j,i=new j;for(let n=0;n<t.count;n++)i.set(t.getX(n),Math.max(t.getY(n),0)*.6+.3,t.getZ(n)).normalize(),a.set(s.getX(n),s.getY(n),s.getZ(n)),a.dot(i)<0&&a.negate(),a.lerp(i,e).normalize(),s.setXYZ(n,a.x,a.y,a.z);s.needsUpdate=!0,o.userData.envSoftened=!0}var Ui=0;function vl(o){if(!Ui){let e=zi(5,1);Ui=e.attributes.position.count,e.dispose()}return o?.attributes?.position?.count===Ui}function as(o,{owned:e=null}={}){let t=as.cache,s=0;for(let a of o.children){if(e?.has(a)||a.userData?.envFloraGraded)continue;let i=!1;a.traverse(n=>{if(!n.isInstancedMesh||!n.material?.customProgramCacheKey||n.material.userData?.envGraded)return;let r=n.material.customProgramCacheKey(),c=dl.find(u=>r.startsWith(u.key));if(!c)return;let h=Ye.low,l=vl(n.geometry);if(h||gl(n.geometry,l?.85:.6),l&&(n.receiveShadow=!1),!t.has(n.material)){let u=h?{...c.grade,sat:.8,mul:.94}:c.grade;t.set(n.material,Ii(n.material,u,h?null:f=>{f.uniforms.uRim&&(f.uniforms.uRim={value:c.rim}),f.uniforms.uTrans&&c.trans!=null&&(f.uniforms.uTrans={value:c.trans}),f.fragmentShader=f.fragmentShader.replace("#include <normal_fragment_begin>",ml)},h?"floragrade-lite":"floragrade"))}n.material=t.get(n.material),i=!0}),i&&(a.userData.envFloraGraded=!0,s++)}return s}as.cache=new Map;function ns(o,e="slab"){let t=ns.cache,s=`${o.uuid}|${e}`;if(!t.has(s)){let a=e==="tablet"?{sat:.4,mul:new V(.4,.425,.38),lift:0}:{sat:.42,mul:new V(.445,.46,.41),lift:0},i=e==="tablet"?"1.0":"0.0";t.set(s,Ii(o,a,n=>{n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vSEPos; varying vec3 vSENrm;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vSEPos = position; vSENrm = objectNormal;`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vSEPos; varying vec3 vSENrm;`+nt).replace("#include <color_fragment>",`#include <color_fragment>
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
}`)},e==="tablet"?"stonetablet":"stonegrade")),t.get(s).userData.stoneVariant=e}return t.get(s)}ns.cache=new Map;function Jn(){for(let o of is.cache.values())o.dispose();is.cache.clear();for(let o of as.cache.values())o.dispose();as.cache.clear();for(let o of ns.cache.values())o.dispose();ns.cache.clear()}function Bo(o){let e=new Set,t=new Set;o.traverse(s=>{s.geometry&&!s.geometry.userData?.persistent&&e.add(s.geometry);let a=Array.isArray(s.material)?s.material:s.material?[s.material]:[];for(let i of a){for(let n in i){let r=i[n];r&&r.isTexture&&!r.userData?.persistent&&t.add(r)}if(i.uniforms)for(let n in i.uniforms){let r=i.uniforms[n]?.value;r&&r.isTexture&&!r.userData?.persistent&&t.add(r)}}s.isInstancedMesh&&s.dispose?.(),s.isSkinnedMesh&&s.skeleton?.boneTexture&&s.skeleton.dispose(),s.isLight&&s.shadow?.map&&(s.shadow.map.dispose(),s.shadow.map=null)});for(let s of e)s.dispose();for(let s of t)s.dispose();return{geometries:e.size,textures:t.size}}var Oo={};R0(Oo,{ASSET_NAMES:()=>No,assetBounds:()=>Ki,cloneAsset:()=>Zs,hasAsset:()=>rs,loadAssets:()=>Yi});var No=["ruin_pillar_a","ruin_pillar_b","ruin_arch","ruin_head","temple_stepped","jungle_tree_giant","palm_tree","fern","monstera","heliconia","bush_jungle","stone_block","relic_block","rock_mossy_a","rock_mossy_b","crate","rope_bridge_segment","vine_hang"],xl={palm_tree:{h:7,amp:.22,flutter:.035},fern:{h:.7,amp:.05,flutter:.018},monstera:{h:1.5,amp:.07,flutter:.02},heliconia:{h:1.8,amp:.09,flutter:.02},bush_jungle:{h:1.3,amp:.045,flutter:.018},vine_hang:{h:3,amp:.22,flutter:.03,dir:-1},jungle_tree_giant:{h:18,amp:.35,flutter:.06,only:["Canopy"]}},Qn=new Set(["palm_tree","fern","monstera","heliconia","bush_jungle","vine_hang"]),Js=new Map,ji=new WeakMap,Wo=new Map,Vi=null,Xs=null,yl=`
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
}`;function Zn(o,e){o.uniforms.uTime=Le.uTime,o.uniforms.uSwayAmp={value:e.amp},o.uniforms.uSwayH={value:e.h},o.uniforms.uSwayDir={value:e.dir??1},o.uniforms.uFlutter={value:e.flutter??.02},o.vertexShader=o.vertexShader.replace("#include <common>",`#include <common>
${yl}`).replace("#include <begin_vertex>",`#include <begin_vertex>
transformed += kitSway(position);`)}function wl(){return Vi||(Vi=We({vertexColors:!0,rim:.5,sheen:.16})),Vi}function bl(){return Xs||(Xs=new dt({color:new V(D.glyphGlow).multiplyScalar(1.15)}),Xs.toneMapped=!1,Xs.userData.isGlyphGlow=!0),Xs}function El(o,e){let t=Qn.has(o)?Qe:ws,s=We({vertexColors:!0,rim:.45,sheen:.2,side:t}),a=s.onBeforeCompile;s.onBeforeCompile=(r,c)=>{a(r,c),Zn(r,e)};let i=s.customProgramCacheKey;s.customProgramCacheKey=()=>`${i()}-sway`;let n=new Mo({depthPacking:vo,side:t});return n.onBeforeCompile=r=>Zn(r,e),n.customProgramCacheKey=()=>"kitdepth-sway",{mat:s,depth:n}}function Ml(o){let e=o.geometry;for(let t of["position","normal"]){let s=e.attributes[t];if(!s||s.array instanceof Float32Array)continue;let a=new Float32Array(s.count*3);for(let i=0;i<s.count;i++)a[i*3]=s.getX(i),a[i*3+1]=s.getY(i),a[i*3+2]=s.getZ(i);e.setAttribute(t,new Me(a,3))}o.updateMatrix(),o.matrix.equals(new qe)||(e.applyMatrix4(o.matrix),o.position.set(0,0,0),o.quaternion.identity(),o.scale.set(1,1,1),o.updateMatrix()),e.computeBoundingBox(),e.computeBoundingSphere()}function Tl(o,e){let t=e.getObjectByName(o)||e;t.name=o;let s=xl[o],a=s?El(o,s):null,i=Qn.has(o)&&!s?We({vertexColors:!0,rim:.5,side:Qe}):null;return t.traverse(n=>{n.isMesh&&(Ml(n),n.geometry.userData.persistent=!0)}),t.traverse(n=>{if(!n.isMesh)return;let r=/_Glow$/.test(n.name)||/_Glow$/.test(n.parent?.name??"");if(n.geometry.attributes.color===void 0&&!r&&console.warn(`[assets] ${o}/${n.name} has no COLOR_0`),r){n.material=bl(),n.castShadow=!1,n.receiveShadow=!1,n.userData.glow=!0;return}let c=!!s;if(s?.only){c=!1;for(let h=n;h&&h!==t.parent;h=h.parent)s.only.includes(h.name)&&(c=!0)}c?(n.material=a.mat,ji.set(a.mat,a.depth),n.customDepthMaterial=a.depth):n.material=i||wl(),n.castShadow=!0,n.receiveShadow=!0}),t.position.set(0,0,0),t.updateMatrixWorld(!0),t}var Sl=new ko;async function Yi(o=No){await Promise.all(o.map(e=>{if(Js.has(e))return null;if(Wo.has(e))return Wo.get(e);let t=Lo(Sl,e).then(s=>{Js.set(e,Tl(e,s.scene)),Wo.delete(e)});return Wo.set(e,t),t}))}function rs(o){return Js.has(o)}function Zs(o){let e=Js.get(o);if(!e)throw new Error(`[assets] "${o}" not loaded \u2014 call loadAssets() first`);let t=e.clone(!0);return t.traverse(s=>{s.isMesh&&ji.has(s.material)&&(s.customDepthMaterial=ji.get(s.material))}),t}function Ki(o){let e=Js.get(o);return e?new $a().setFromObject(e):null}var kl=new qe,Rl=new st,Cl=new vt,_l=new j,Al=new j,Pt=new V,Xe=(o,e)=>{let t=Math.sin(o*127.1+e*311.7)*43758.5453;return t-Math.floor(t)};function ye(o,e,{p:t=[0,0,0],r:s=[0,0,0],s:a=[1,1,1],k:i=1,stone:n=0}={}){let r=o.index?o.toNonIndexed():o;r!==o&&o.dispose();for(let u of Object.keys(r.attributes))u!=="position"&&u!=="normal"&&r.deleteAttribute(u);r.applyMatrix4(kl.compose(_l.set(...t),Rl.setFromEuler(Cl.set(...s)),Al.set(...a))),r.attributes.normal||r.computeVertexNormals();let c=r.attributes.position.count,h=new Float32Array(c*3),l=new Float32Array(c);Pt.set(e).multiplyScalar(i);for(let u=0;u<c;u++)h[u*3]=Pt.r,h[u*3+1]=Pt.g,h[u*3+2]=Pt.b,l[u]=n;return r.setAttribute("color",new Me(h,3)),r.setAttribute("aStone",new Me(l,1)),r}function ar(o,e=.016,t=1971212){let s=o.attributes.position,a=o.attributes.normal,i=s.count,n=d=>`${Math.round(s.getX(d)*500)},${Math.round(s.getY(d)*500)},${Math.round(s.getZ(d)*500)}`,r=new Map;for(let d=0;d<i;d++){let y=n(d),E=r.get(y);E||r.set(y,E=new j),E.x+=a.getX(d),E.y+=a.getY(d),E.z+=a.getZ(d)}for(let d of r.values())d.normalize();let c=new Float32Array(i*3),h=new Float32Array(i*3),l=new Float32Array(i*3),u=new Float32Array(i).fill(-1);Pt.set(t);for(let d=0;d<i;d+=3)for(let y=0;y<3;y++){let E=d+y,g=d+(y===0?0:3-y),v=r.get(n(E));c[g*3]=s.getX(E)+v.x*e,c[g*3+1]=s.getY(E)+v.y*e,c[g*3+2]=s.getZ(E)+v.z*e,h[g*3]=-v.x,h[g*3+1]=-v.y,h[g*3+2]=-v.z,l[g*3]=Pt.r,l[g*3+1]=Pt.g,l[g*3+2]=Pt.b}let f=new Ve;f.setAttribute("position",new Me(c,3)),f.setAttribute("normal",new Me(h,3)),f.setAttribute("color",new Me(l,3)),f.setAttribute("aStone",new Me(u,1));let p=Pe([o,f],!1);return f.dispose(),o.dispose(),p}var $i=null;function Cs(){if($i)return $i;let o=We({vertexColors:!0,rim:.35,spec:.35,softSpec:!0,sheen:.1}),e=o.onBeforeCompile;return o.onBeforeCompile=(t,s)=>{e(t,s),t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
attribute float aStone; varying float vKSt; varying vec3 vKP; varying vec3 vKN;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vKSt = aStone; vKP = position; vKN = objectNormal;`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
varying float vKSt; varying vec3 vKP; varying vec3 vKN;`+nt).replace("#include <color_fragment>",`#include <color_fragment>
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
#include <opaque_fragment>`)},o.customProgramCacheKey=()=>`kitlook-v1${Ye.low?"-lite":""}`,$i=o}var Ut={plank:5913378,plank2:5124637,stringer:3811094,post:4861984,rope:8016432,ropeDk:6044964},er=24;function sa(o,e,t){let s=new Es(o);return ye(new Us(s,Math.max(2,o.length*2),e,5,!1),t)}function Hl(o,e,t){let s=new Es(o),a=Math.max(2,o.length*2),i=5,n=s.computeFrenetFrames(a,!1),r=new j,c=[],h=[];for(let u=0;u<=a;u++){let f=u/a,p=e(f);s.getPointAt(f,r);let d=[];for(let y=0;y<i;y++){let E=y/i*Math.PI*2,g=Math.cos(E),v=Math.sin(E),m=n.normals[u],b=n.binormals[u];d.push([r.x+p*(g*m.x+v*b.x),r.y+p*(g*m.y+v*b.y),r.z+p*(g*m.z+v*b.z)])}h.push(d)}for(let u=0;u<a;u++)for(let f=0;f<i;f++){let p=h[u][f],d=h[u][(f+1)%i],y=h[u+1][(f+1)%i],E=h[u+1][f];c.push(...p,...y,...E,...p,...d,...y)}let l=new Ve;return l.setAttribute("position",new Ae(c,3)),l.computeVertexNormals(),ye(l,t)}function zl(o,e,t,s,a,i=1){let n=[],c=Math.cos(s),h=Math.sin(s),l=(u,f,p)=>[t[0]+c*u-h*f,t[1]+h*u+c*f,t[2]+p];for(let u of[1,-1]){let f=[];for(let y=0;y<6;y++){let E=y/6,g=(y+1)/6,v=M=>e*.5*Math.sin(Math.PI*Math.min(1,M*1.08)**.85)*(1-.25*M),m=l(o*E,0,.025),b=l(o*g,0,.025),x=l(o*E,u*v(E),0),H=l(o*g,u*v(g),0);u>0?f.push(...m,...b,...H,...m,...H,...x):f.push(...m,...H,...b,...m,...x,...H)}let p=new Ve;p.setAttribute("position",new Ae(f,3)),p.computeVertexNormals();let d=u*(a>0?1:-1)>0;n.push(ye(p,d?5213998:3104546,{k:i}))}return n}function Ll(o,e,t,s){let a=[],i=o,n=e+1,r=t+1,c=n-i;for(let p of[-.42,.42]){let d=[];for(let y=0;y<=Math.max(2,c);y++){let E=y/Math.max(2,c);d.push(new j(i+E*c,r-.12-.05*Math.sin(Math.PI*E)*Math.min(1,c/4),p))}a.push(sa(d,.055,Ut.stringer))}for(let p=0;p<c*3;p++){let d=Xe(s+p,3.1),y=Xe(s+p,7.7),E=Xe(s+p,1.3),g=i+(p+.5)/3,v=.05*Math.sin(Math.PI*(g-i)/c)*Math.min(1,c/4),m=1.12+E*.14;a.push(ye(new He(.28,.07,m),y<.3?Ut.plank2:Ut.plank,{p:[g+(d-.5)*.03,r-.04-v-y*.015,(E-.5)*.08],r:[(d-.5)*.03,(y-.5)*.1,(E-.5)*.04],k:.85+d*.3}))}let h=[i+.12];for(let p=i+3;p<n-1.5;p+=3)h.push(p);h.push(n-.12);let l=r+.92,u=r+.42;for(let p of h)a.push(ye(new De(.055,.07,l-r+.35,7),Ut.post,{p:[p,(l+r-.35)/2,-.56],r:[0,0,(Xe(p,2)-.5)*.06]})),a.push(ye(new De(.05,.065,u-r+.3,7),Ut.post,{p:[p,(u+r-.3)/2,.56],r:[0,0,(Xe(p,5)-.5)*.06]})),a.push(ye(new Lt(.075,.026,4,8),Ut.ropeDk,{p:[p,l-.08,-.56],r:[Math.PI/2,0,0]})),a.push(ye(new Lt(.07,.024,4,8),Ut.ropeDk,{p:[p,u-.06,.56],r:[Math.PI/2,0,0]}));let f=(p,d,y,E)=>{for(let g=0;g+1<h.length;g++){let v=h[g],m=h[g+1],b=m-v,x=y*Math.min(1.4,b/3),H=[];for(let M=0;M<=6;M++){let A=M/6;H.push(new j(v+A*b,d-.1-x*4*A*(1-A),p))}a.push(sa(H,E,Ut.rope));for(let M=Math.ceil(v+.6);M<m-.4;M+=1){let A=(M-v)/b,F=d-.1-x*4*A*(1-A);a.push(ye(new De(.014,.014,F-r+.02,3),Ut.ropeDk,{p:[M,(F+r-.02)/2,p]}))}}};return f(-.56,l,.2,.034),f(.56,u,.1,.03),a}function Pl(){if(!rs("rope_bridge_segment"))return;Zs("rope_bridge_segment").traverse(e=>{e.isMesh&&!e.geometry.attributes.aKitBridge&&e.geometry.setAttribute("aKitBridge",new Me(new Float32Array(e.geometry.attributes.position.count),1))})}var Gl={"1-1":[[77,80,9,11,3.7]]};function Dl(o){let e=o.map,t=[];for(let i=0;i<e.h;i++){let n=0;for(;n<e.w;){if(!e.isOneWay(n,i)){n++;continue}let r=n;for(;n<e.w&&e.isOneWay(n,i);)n++;t.push({x0:r,x1:n-1,ty:i})}}let s=new Map;for(let i of t){let n=Math.floor((i.x0+i.x1+1)/2/er),r=s.get(n);r||s.set(n,r=[]),r.push(...Ll(i.x0,i.x1,i.ty,i.x0*7.3+i.ty))}for(let[i,n,r,c,h]of Gl[o.def?.id]??[]){let l=Math.floor((i+n)/2/er),u=s.get(l);if(!u)continue;[[i-.2,r-1.6,.6,1.56],[i+.35,r-.8,.33,1.62]].forEach(([p,d,y,E],g)=>{let v=c+7,m=y*Math.acosh(1+(v-d)/y),b=[],x=40;for(let H=0;H<=x;H++){let M=H/x,A=M<.5?-1:1,F=Math.abs(2*M-1)**1.6,z=A*m*F,L=d+y*(Math.cosh(z/y)-1),U=Math.max(0,L-c+1);b.push(new j(p+z+.18*Math.sin(L*.9+g*2)*Math.min(1,U/3),L,E+.1*(1-F)-Math.min(1.2,U*.15)))}u.push(Hl(b,H=>.035+.015*Math.abs(2*H-1),g?4866344:4143652));for(let H=3;H<x-2;H++){let M=b[H];if(M.y>c-.2||Xe(h+H,g)<.3)continue;let A=H%2?1:-1,F=.36*(.7+.5*Xe(H,h+g)),z=(Xe(H*1.7,g+3)-.5)*1.22,L=A>0?-.55+z:Math.PI+.55+z,U=Xe(H*3,g)<.35?.82:1;u.push(...zl(F,F*.34,[M.x+A*.03,M.y-.02,M.z+.04],L,A,U))}});{let p=[],d=i+2.1;for(let y=0;y<=14;y++){let E=y/14,g=r+.1-1.1*Math.min(1,E*1.3),v=Math.max(0,E-.7)/.3;p.push(new j(d+.05*Math.sin(E*5)+.16*Math.sin(v*5.5),g+.16*(1-Math.cos(v*5.5)),1.5))}u.push(sa(p,.035,3813408))}}let a=new Be;a.name="env-rope-bridges";for(let i of s.values()){let n=ar(Pe(i,!1),.014);for(let c of i)c.dispose();n.computeBoundingSphere();let r=new we(n,Cs());r.castShadow=!0,r.receiveShadow=!0,r.matrixAutoUpdate=!1,r.name="env-rope-bridge",a.add(r)}return{group:a,spans:t.length}}var Uo=null;function Fl(){if(Uo)return Uo;let o=a=>{let i=new Wt;return[[0,.36],[.3,.02],[.11,.02],[.11,-.34],[-.11,-.34],[-.11,.02],[-.3,.02]].forEach(([r,c],h)=>{let l=r*a,u=(c-.01)*a+.01;h?i.lineTo(l,u):i.moveTo(l,u)}),i.closePath(),i},e=ye(new $t(o(1.2)),65280,{p:[.01,-.035,-.008]}),t=ye(new $t(o(1.16)),0,{p:[0,0,-.004]}),s=ye(new Eo(o(.92),{depth:.02,bevelEnabled:!0,bevelThickness:.012,bevelSize:.012,bevelSegments:1}),16777215,{p:[0,0,-.02]});return Uo=Pe([e,t,s],!1),e.dispose(),t.dispose(),s.dispose(),Uo}function Bl(o){let e=new dt({vertexColors:!0});return e.color=o,e.onBeforeCompile=t=>{t.fragmentShader=t.fragmentShader.replace("#include <color_fragment>",`
  // jade inlay at 0.35-0.6 of the old neon (emissive pulse only), set in a dark carved groove
  // (early-b3) a deep jade inlay (#2d6b5e) with its pulse capped at 0.25 of the entity's glow; a pale chisel lip
  diffuseColor.rgb = vColor.r > 0.5 ? vec3(0.026, 0.147, 0.11) + diffuse * 0.1
    : vColor.g > 0.5 ? vec3(0.34, 0.33, 0.28) : vec3(0.02, 0.018, 0.014);`)},e.customProgramCacheKey=()=>"kit-inlay-v3",e}var qi=new Map;function Wl(o){if(qi.has(o.uuid))return qi.get(o.uuid);let e=o.index?o.toNonIndexed():o.clone();e.attributes.normal||e.computeVertexNormals(),e.computeBoundingBox();let t=e.boundingBox,s=(t.min.x+t.max.x)/2,a=(t.min.y+t.max.y)/2,i=(t.min.z+t.max.z)/2,n=(t.max.x-t.min.x)/2,r=(t.max.y-t.min.y)/2,c=(t.max.z-t.min.z)/2,h=e.attributes.position,l=e.attributes.color,u=h.count,f=new Float32Array(u*3),p=new Float32Array(u),d=new V(6964518),y=new V(4861722),E=new V(11836016),g=new V(9205078),v=new V(14065980);for(let m=0;m<u;m++){let b=(h.getX(m)-s)/n,x=(h.getY(m)-a)/r,H=(h.getZ(m)-i)/c,M=l?l.getX(m):.5,A=l?l.getY(m):.5,F=[Math.abs(b)>.82,Math.abs(x)>.82,Math.abs(H)>.82].filter(Boolean).length,z,L=1;F>=3?(z=v,L=2):M>.2&&M>A*1.6?z=Xe(b*3+H,x*3)<.5?d:y:z=Pt.copy(E).lerp(g,Xe(Math.round(b*4)+Math.round(H*4)*7,Math.round(x*4))).clone(),f[m*3]=z.r,f[m*3+1]=z.g,f[m*3+2]=z.b,p[m]=L}for(let m of Object.keys(e.attributes))m!=="position"&&m!=="normal"&&e.deleteAttribute(m);return e.setAttribute("color",new Me(f,3)),e.setAttribute("aStone",new Me(p,1)),e.computeBoundingSphere(),e.userData.persistent=!0,qi.set(o.uuid,e),e}var Nl=6.15,tr=5.05;function mt(o,e,t,s,a,i=2){let n=new Ro(o,e,t,i,s),r=n.attributes.position,c=new j,h=[];for(let l=0;l<3;l++)h.push({c:new j((Xe(a,l)<.5?-1:1)*o/2,(Xe(a+1,l)<.65?1:-1)*e/2,(Xe(a+2,l)<.7?1:-1)*t/2),r:.08+.09*Xe(a+3,l)});for(let l=0;l<r.count;l++){c.fromBufferAttribute(r,l);for(let u of h){let f=c.distanceTo(u.c);f<u.r&&c.multiplyScalar(1-(u.r-f)*.6/Math.max(.2,c.length()))}c.x+=(Xe(c.y*7+a,c.z*5)-.5)*.016,c.z+=(Xe(c.y*5+a,c.x*7)-.5)*.016,r.setXYZ(l,c.x,c.y,c.z)}return n.computeVertexNormals(),n}function sr(o,e,t,s){let a=new De(o,e,t,10,1),i=a.attributes.position;for(let n=0;n<i.count;n++){let r=i.getX(n),c=i.getZ(n),h=i.getY(n),l=Math.atan2(c,r),u=1+(Xe(Math.round(l*10)+s,h>0?1:2)-.5)*.08;i.setXYZ(n,r*u,h+(Xe(Math.round(l*10),s)-.5)*.02,c*u)}return a.computeVertexNormals(),a}var Ol={base:{stone:[10196096,9407096,10788231],plinth:[7172198,8092784,8750198],moss:3888432,mossLit:5663288,groove:2760213,gold:13935166,band:1,wood:4863011},wet:{stone:[8288362,7630690,8748912],plinth:[5592138,6249810,6775898],moss:2374956,mossLit:3428922,groove:1316114,gold:12095807,band:1,wood:3352348},gilded:{stone:[11573876,10784620,12100218],plinth:[8747620,9405548,9931634],moss:4872750,mossLit:6976568,groove:3810322,gold:15250506,band:2,wood:5913890}},Xi=new Map;function Ul(o){if(Xi.has(o))return Xi.get(o);let e=Ol[o],t=(l,u,f={})=>ye(l,u,{...f,stone:1}),s=[t(mt(1.95,.42,1.55,.06,11),e.plinth[0],{p:[.02,.21,0],r:[0,.04,0]}),t(mt(1.46,.42,1.22,.06,12),e.plinth[1],{p:[-.01,.62,.01],r:[0,-.05,.01]}),t(mt(1.02,.3,.9,.05,13),e.plinth[2],{p:[.01,.97,0],r:[0,.07,-.01]}),ye(new be(.2,7,5),e.mossLit,{p:[-.62,.44,.5],s:[1.6,.4,1]}),ye(new be(.15,7,5),e.moss,{p:[.55,.43,.56],s:[1.8,.36,.8]}),ye(new be(.14,7,5),e.moss,{p:[.7,.44,-.4],s:[1.3,.4,1.4]}),ye(new be(.12,6,5),e.mossLit,{p:[-.42,.85,.4],s:[1.5,.4,1]}),ye(new be(.1,6,4),e.moss,{p:[.35,1.13,.3],s:[1.4,.38,1]}),ye(new be(.1,6,5),e.moss,{p:[-.72,.3,.62],s:[.7,1.8,.25]})],a=Nl-.62,i=1.12,n=a-i,r=6,c=n/r;for(let l=0;l<r;l++){let u=.31+(Xe(l,4)-.5)*.03;if(s.push(t(sr(u,u+.012,c-.05,20+l),e.stone[l%3],{p:[0,i+c/2,0],r:[0,Xe(l,9)*3,0],k:.94+Xe(l,6)*.12})),s.push(ye(new De(u-.035,u-.035,.07,10),e.groove,{p:[0,i+c-.01,0]})),l===1||l===3||l===5){let f=i+c*.5;s.push(ye(new De(u+.006,u+.006,.05,10),e.groove,{p:[0,f+.13,0]})),s.push(ye(new De(u+.006,u+.006,.05,10),e.groove,{p:[0,f-.13,0]}));for(let p=0;p<7;p++){let d=-Math.PI/2+(p-3)*.42;s.push(ye(new He(.05,.13,.03),e.groove,{p:[Math.sin(d)*(u+.004),f,Math.cos(d)*(u+.004)],r:[0,d,p%2?.5:-.5]}))}}e.band===2&&l%2===0&&s.push(ye(new De(u+.012,u+.012,.045,12),e.gold,{p:[0,i+c-.04,0],stone:2})),i+=c}s.push(ye(new De(.328,.328,.06,14),e.gold,{p:[0,a-.42,0],stone:2})),s.push(t(sr(.42,.32,.26,40),e.stone[0],{p:[0,a+.08,0]})),s.push(ye(new De(.4,.39,.06,14),e.gold,{p:[0,a+.23,0],stone:2})),s.push(ye(new De(.045,.045,1.45,6),e.wood,{p:[-.62,tr+.02,0],r:[0,0,Math.PI/2]})),s.push(ye(new De(.335,.335,.07,10),2893346,{p:[0,tr+.02,0]}));let h=ar(Pe(s,!1),.018,2757632);for(let l of s)l.dispose();return h.computeBoundingSphere(),h.userData.persistent=!0,Xi.set(o,h),h}var or={base:{face:10196096,cap:9407096,foot:7172198,moss:6257210,mossDk:4479020},wet:{face:8288874,cap:7630946,foot:5592138,moss:4086326,mossDk:2900520},gilded:{face:11048826,cap:10259310,foot:8024158,moss:6257210,mossDk:4479020}},Ji=new Map;function Il(o){if(Ji.has(o))return Ji.get(o);let e=or[o]??or.base,t=(i,n,r={})=>ye(i,n,{...r,stone:1}),s=[t(mt(1.05,1.3,.28,.06,31,1),e.face,{p:[0,.8,0],r:[0,0,.03]}),t(mt(1.22,.2,.42,.05,32,1),e.foot,{p:[0,.1,0],r:[0,.02,0]}),t(mt(1.2,.15,.4,.04,33,1),e.cap,{p:[.03,1.52,.01],r:[0,-.03,.035]}),ye(new be(.2,7,5),e.moss,{p:[-.33,1.6,.06],s:[1.5,.42,1.05]}),ye(new be(.14,7,5),e.mossDk,{p:[.3,1.6,-.06],s:[1.4,.38,1.2]}),ye(new be(.09,6,4),e.moss,{p:[-.52,1.42,.16],s:[.6,1.6,.3]}),ye(new be(.12,6,4),e.mossDk,{p:[.48,.24,.18],s:[1.4,.5,.8]})],a=Pe(s,!1);for(let i of s)i.dispose();return a.computeBoundingSphere(),a.userData.persistent=!0,Ji.set(o,a),a}var Zi=new Map,Qi=new Map;function Vl(o){if(Qi.has(o))return Qi.get(o);let e=(a,i,n={})=>ye(a,i,{...n,stone:1}),t=[];for(let a=0;a<o;a++){let i=a+.5,n=Xe(a,o*3.1);t.push(e(mt(.97,.47,1.25,.07,60+a*3+o,1),n<.5?11836020:10849900,{p:[i,-.31,0],r:[0,0,(n-.5)*.03]})),t.push(ye(mt(.99,.13,1.29,.05,90+a,1),5665327,{p:[i,-.07,.01]})),t.push(ye(new be(.15,7,5),4876844,{p:[i-.25+n*.4,-.12,.6],s:[1.5,.55,.5]})),t.push(ye(new be(.19,8,5,0,Math.PI*2,Math.PI/2,Math.PI/2),4151850,{p:[i+(a%2?.12:-.1),-.54,.05],s:[1.5,.7,1.8]})),t.push(ye(new De(.014,.03,a%2?.34:.22,5),6178352,{p:[i+(a%2?.3:-.28),a%2?-.7:-.64,.3],r:[0,0,a%2?.2:-.16]}))}let s=Pe(t,!1);for(let a of t)a.dispose();return s.computeBoundingSphere(),s.userData.persistent=!0,Qi.set(o,s),s}function jl(o){if(Zi.has(o))return Zi.get(o);let e=[],t=(n,r,c,h,l,u,f)=>{let p=Math.hypot(c-n,h-r)+l;e.push(ye(new Je(p,l),f,{p:[(n+c)/2,(r+h)/2,u],r:[0,0,Math.atan2(h-r,c-n)]}))},s=[[-.2,-.08],[.2,-.08],[.2,.08],[-.05,.08],[-.05,-.01],[.08,-.01]],a=[[-.18,.09],[.18,.09],[.18,-.09],[-.1,-.09],[-.1,.03],[.09,.03],[.09,-.03]];for(let n=0;n<o;n++){let r=n+.5,c=-.3,h=n%2?a:s,l=Xe(n,o)<.5?1:-1;for(let u=0;u+1<h.length;u++){let[f,p]=h[u],[d,y]=h[u+1];t(r+f*l,c+p,r+d*l,c+y,.075,.641,0),t(r+f*l,c+p,r+d*l,c+y,.022,.646,16711680)}}let i=Pe(e,!1);for(let n of e)n.dispose();return i.userData.persistent=!0,Zi.set(o,i),i}var ea=null;function Yl(){if(ea)return ea;let o=new dt({vertexColors:!0});return o.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace("#include <color_fragment>",`
  diffuseColor.rgb = vColor.r > 0.5 ? vec3(0.176, 0.42, 0.37) * 0.55 + vec3(0.08, 0.3, 0.22) * 0.25 : vec3(0.075, 0.13, 0.12) * 0.55;`)},o.customProgramCacheKey=()=>"kit-rune-v1",ea=o}var ir={base:{a:9407096,b:10196096,c:8354668,dk:6118224},wet:{a:7762018,b:8551532,c:6972760,dk:4867903},gilded:{a:10784620,b:11573876,c:9403486,dk:6969924}},ta=new Map;function Kl(o){if(ta.has(o))return ta.get(o);let e=ir[o]??ir.base,t=6257210,s=4544812,a=1709586,i=723978,n=(h,l,u={})=>ye(h,l,{...u,stone:1}),r=[n(mt(1.14,.78,.86,.06,51,1),e.a,{p:[0,.62,-.02],r:[0,0,.02]}),n(mt(.96,.5,.8,.06,52,1),e.b,{p:[0,1.1,.04],r:[0,0,-.03]}),n(mt(1.18,.2,.46,.05,53,1),e.c,{p:[0,1.33,.26],r:[.14,0,.02]}),n(mt(.84,.2,.38,.04,54,1),e.dk,{p:[0,.85,.32]}),n(mt(.34,.52,.44,.05,55,1),e.c,{p:[-.68,.64,.04],r:[0,0,.1]}),n(mt(.34,.52,.44,.05,56,1),e.c,{p:[.68,.64,.04],r:[0,0,-.1]}),n(mt(.4,.34,.46,.05,57,1),e.dk,{p:[-.72,.17,.2],r:[0,.1,0]}),n(mt(.4,.34,.46,.05,58,1),e.dk,{p:[.72,.17,.2],r:[0,-.1,0]}),ye(new He(.3,.19,.08),i,{p:[-.24,1.13,.43],r:[0,0,-.12]}),ye(new He(.3,.19,.08),i,{p:[.24,1.13,.43],r:[0,0,.12]}),ye(new He(.09,.2,.08),13221276,{p:[-.28,.98,.47]}),ye(new He(.09,.2,.08),13221276,{p:[.28,.98,.47]}),ye(new He(1,.035,.03),a,{p:[0,.76,.415]}),ye(new He(1,.035,.03),a,{p:[0,.46,.415]}),ye(new be(.22,6,4),t,{p:[-.26,1.36,.02],s:[1.5,.45,1.2]}),ye(new be(.17,6,4),s,{p:[.3,1.36,-.16],s:[1.5,.5,1.3]}),ye(new be(.13,6,4),t,{p:[-.7,.92,0],s:[1.3,.45,1.3]}),ye(new be(.1,6,4),s,{p:[.52,1.02,.3],s:[.7,1.5,.3]})];for(let h=0;h<6;h++){let l=-.4+h*.16;r.push(ye(new He(.035,.18,.03),a,{p:[l,.61,.415],r:[0,0,h%2?.45:-.45]}))}let c=Pe(r,!1);for(let h of r)h.dispose();return c.computeVertexNormals(),c.computeBoundingSphere(),c.userData.persistent=!0,ta.set(o,c),c}var Rs=null;function $l(){if(Rs)return Rs;let o=[],e=(t,s,a,i)=>{let n=ye(t,16777215,i),r=n.attributes.position.count,c=new Float32Array(r*2),h=t.attributes?.uv;for(let l=0;l<r;l++)c[l*2]=s,c[l*2+1]=a;if(n.setAttribute("aCard",new Me(c,2)),s){let l=new Float32Array(r*2),u=n.attributes.position;for(let f=0;f<r;f++)l[f*2]=(u.getX(f)-i.p[0])/i.s[0]+.5,l[f*2+1]=(u.getY(f)-i.p[1])/i.s[1]+.5;n.setAttribute("uv",new Me(l,2))}else n.setAttribute("uv",new Me(new Float32Array(r*2),2));o.push(n)};e(new He(.17,.08,.04),0,1,{p:[-.24,1.13,.465],r:[0,0,-.12]}),e(new He(.17,.08,.04),0,1,{p:[.24,1.13,.465],r:[0,0,.12]}),e(new He(.06,.14,.02),0,.45,{p:[0,.61,.425]}),e(new Je(1,1),1,1,{p:[-.24,1.13,.5],s:[.62,.42,1]}),e(new Je(1,1),1,1,{p:[.24,1.13,.5],s:[.62,.42,1]}),Rs=Pe(o,!1);for(let t of o)t.dispose();return Rs.computeBoundingSphere(),Rs.userData.persistent=!0,Rs}function ql(o){return new ze({uniforms:{uCol:{value:o}},vertexShader:`attribute vec2 aCard; varying vec2 vC; varying vec2 vUv2;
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
      }`,transparent:!0,depthWrite:!1,blending:Et})}function nr({scene:o,level:e}){Pl();let t=Dl(e);t.spans&&o.add(t.group);let s=e.def?.id==="1-3"?"wet":e.def?.id==="1-4"?"gilded":"base",a=new WeakSet,i=()=>{let n=0;return o.traverse(r=>{if(!r.isMesh||a.has(r))return;if(r.geometry?.attributes?.aKitBridge){r.visible=!1,a.add(r),n++;return}let c=r.material?.userData?.stoneVariant;if(c==="tablet"){a.add(r),r.geometry=Il(s),r.material=Cs();for(let f of r.children)f.userData.isOutline&&(f.geometry=r.geometry);let l=r.parent,u=l?.children.find(f=>f.isMesh&&f!==r&&f.material?.isMeshBasicMaterial);if(u&&!u.userData.kitCarved){let f=new we(Fl(),Bl(u.material.color));f.position.copy(u.position),f.position.z=.156,f.rotation.copy(u.rotation),f.userData.noOutline=!0,f.name="kit-carved-arrow",l.add(f),u.visible=!1,u.userData.kitCarved=!0,n++}return}if(c==="slab"){a.add(r);for(let l of r.parent?.children??[])if(l.isMesh&&l.material?.isMeshBasicMaterial&&!l.userData.kitRune){l.geometry.computeBoundingBox();let u=l.geometry.boundingBox,f=Math.round(u.max.x-u.min.x+.5);if(f>0&&(l.geometry=jl(f),l.material=Yl()),f>0&&!r.userData.kitPlat){r.userData.kitPlat=!0,r.geometry=Vl(f),r.material=Cs();for(let p of r.children)p.userData.isOutline&&(p.geometry=r.geometry)}else l.material.color.set(D.glyphGlow).multiplyScalar(.36).add(Pt.set(725519));l.userData.kitRune=!0}return}if(!r.userData.kitGuard&&r.children.length>=2){let l=r.children.filter(p=>p.isMesh&&p.material?.isMeshBasicMaterial),u=l.find(p=>p.material.color.getHex()===1314314&&p.visible===!1),f=l.find(p=>p!==u);if(u&&f){a.add(r),r.userData.kitGuard=!0,r.geometry=Kl(s),r.material=Cs();for(let p of r.children)p.userData.isOutline&&(p.geometry=r.geometry);f.geometry=$l(),f.material=ql(f.material.color),f.renderOrder=3,n++;return}}if((r.material?.customProgramCacheKey?.()??"").startsWith("liana-rope")&&!r.material.userData.kitHemp){let l=r.material,u=l.onBeforeCompile,f=l.customProgramCacheKey;l.onBeforeCompile=(p,d)=>{u.call(l,p,d);let y=p.uniforms.uRopeCol?.value;y&&(y[0].set(8019258),y[1].set(9071170),y[2].set(7032367))},l.customProgramCacheKey=()=>f.call(l)+"-hemp",l.userData.kitHemp=!0,l.needsUpdate=!0,a.add(r),n++;return}if(r.name==="Relic"&&r.parent?.name==="relic_block"&&!r.userData.kitRelic){r.geometry=Wl(r.geometry),r.material=Cs(),r.userData.kitRelic=!0,a.add(r),n++;return}if(r.geometry?.parameters?.width===3&&r.geometry.parameters.height===22&&r.material?.blending===Et){a.add(r);let l=r.parent?.children.find(u=>u.isMesh&&u.material?.vertexColors&&u.geometry?.userData?.persistent&&!u.userData.kitTotem);if(l){let u=Ul(s);l.geometry=u,l.material=Cs();for(let f of l.children)f.userData.isOutline&&(f.visible=!1);l.userData.kitTotem=!0,n++}}}),n};return{group:t.spans?t.group:null,pass:i,dispose(){t.spans&&(o.remove(t.group),t.group.traverse(n=>n.geometry?.dispose()))}}}var oa=`
varying vec3 vMWPos; varying vec3 vMWNrm; varying float vMTop; varying float vMMoss;`,rr=`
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
`,lr=`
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
}`,cr=`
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
#endif`,hr={uMSeed:{value:0}},Xl={camp:17.3,"1-2":29.1,"1-3":41.7,"1-4":53.9};function ur(o){hr.uMSeed.value=Xl[o]??0}var fr=()=>({uMSeed:hr.uMSeed,uMStoneCool:{value:new V(7306874)},uMStoneWarm:{value:new V(8748910)},uMStoneDark:{value:new V(5463639)},uMStoneSlate:{value:new V(6714223)},uMJoint:{value:new V(2760213)},uMMossDk:{value:new V(2771502)},uMMossLit:{value:new V(5470778)},uMRoot:{value:new V(4143665)},uMAlgae:{value:new V(2046502)},uMLichen:{value:new V(12171412)}});var pr=`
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
}`,Jl=`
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
}`,Zl=`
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
${pr}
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
}`,Ql=`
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
}`,ec=`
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
}`,tc=`
varying vec2 vUv;
#include <fog_pars_vertex>
void main() {
  vUv = uv * 2.0 - 1.0;
  vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
  gl_Position = projectionMatrix * mvPosition;
  #include <fog_vertex>
}`,sc=`
uniform float uTime;
uniform vec3 uFoam;
uniform vec3 uTint;
varying vec2 vUv;
#include <fog_pars_fragment>
${pr}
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
}`;function oc(o){return function(){o|=0,o=o+1831565813|0;let e=Math.imul(o^o>>>15,1|o);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function ic(o,e,t){let i=[],n=[],r=[];for(let h=0;h<=48;h++){let l=h/48,u=l*1.03;for(let f=0;f<=12;f++){let p=f/12,d=2*p-1,y=d*.5*o*(1+.14*u),E=-u*e,g=t*Math.sqrt(u)+.18*o*.5*(1-d*d)*(.4+.6*Math.min(1,u*3));i.push(y,E,g),n.push(p,1-l)}}for(let h=0;h<48;h++)for(let l=0;l<12;l++){let u=h*13+l,f=u+1,p=u+12+1,d=p+1;r.push(u,p,f,f,p,d)}let c=new Ve;return c.setAttribute("position",new Ae(i,3)),c.setAttribute("uv",new Ae(n,2)),c.setIndex(r),c.computeVertexNormals(),c}function dr({width:o=2.2,height:e=8,position:t=new j,facing:s=new j(0,0,1),seed:a=1,foamDetail:i=2}={}){let n=oc(a*7919+3),r=new Be;r.name="waterfall",r.position.copy(t);let c=s.clone();c.y=0,c.lengthSq()<1e-6&&c.set(0,0,1),c.normalize(),r.quaternion.setFromUnitVectors(new j(0,0,1),c);let h=Math.min(1.2,.18*e+.2),l={value:0},u=()=>xt.clone(qt.fog),f=new ze({name:"PetalwindWaterfall",uniforms:{...u(),uTime:l,uSize:{value:new Ge(o,e)},uCyan:{value:new V(D.waterMid).lerp(new V(D.waterShallow),.35)},uDeep:{value:new V(D.waterDeep).lerp(new V(D.waterMid),.35)},uShallow:{value:new V(D.waterShallow)},uWhite:{value:new V(D.waterFoam)}},vertexShader:Jl,fragmentShader:Zl,side:Qe,fog:!0}),p=new we(ic(o,e,h),f);p.name="waterfallRibbon",r.add(p);let d=[],y=Math.max(4,Math.round(o/.38));for(let G=0;G<y;G++){let K=y===1?.5:G/(y-1),te=(K-.5)*o*.98,C=.26+.1*n()+.08*(1-Math.abs(K-.5)*2);d.push({p:[te,.02+.05*n(),.12+.08*n()],s:[C*1.15,C*.8,C],anim:[n()*6.28,2+n()*1.5,0,0]})}let E=h+.05,g=Math.max(7,Math.round(o*4.5));for(let G=0;G<g;G++){let K=G/g*Math.PI*2+n()*.5,te=(.35+.35*n())*o*.55,C=(.34+.3*n())*Math.min(1.4,.55+o*.25);d.push({p:[Math.cos(K)*te*1.2,-e+.05+.1*n(),E+Math.sin(K)*te*.6],s:[C,C*.9,C],anim:[n()*6.28,1.6+n()*1.4,1,1]})}d.push({p:[0,-e+.1,E],s:[o*.38,o*.3,o*.32],anim:[0,1.8,1,.6]});let v=Math.max(5,Math.round(o*3));for(let G=0;G<v;G++){let K=(.22+.2*n())*Math.min(1.4,.55+o*.25);d.push({p:[(n()-.5)*o*.9,-e+.25,E+(n()-.3)*.5],s:[K,K,K],anim:[G/v+n()*.1,.45+n()*.25,2,.9+n()*.8]})}let m=new Za(1,i),b=new Float32Array(d.length*4);d.forEach((G,K)=>b.set(G.anim,K*4)),m.setAttribute("aAnim",new yo(b,4));let x=new ze({name:"PetalwindFoamPuffs",uniforms:{...u(),uTime:l,uSunDirView:Le.uSunDirView,uLit:{value:new V(D.waterFoam)},uShade:{value:new V(D.cloudShade).lerp(new V(D.waterShallow),.35)},uRimCol:{value:new V(D.cloudRim)}},vertexShader:Ql,fragmentShader:ec,fog:!0}),H=new it(m,x,d.length);H.name="waterfallFoam";let M=new qe,A=new st;d.forEach((G,K)=>{M.compose(new j(...G.p),A,new j(...G.s)),H.setMatrixAt(K,M)}),H.instanceMatrix.needsUpdate=!0,H.computeBoundingSphere(),H.boundingSphere.radius+=2.5,r.add(H);let F=o*1.25+.6,z=new Je(F*2,F*2);z.rotateX(-Math.PI/2);let L=new ze({name:"PetalwindSplash",uniforms:{...u(),uTime:l,uFoam:{value:new V(D.waterFoam)},uTint:{value:new V(D.caustic)}},vertexShader:tc,fragmentShader:sc,fog:!0,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4}),U=new we(z,L);return U.name="waterfallSplash",U.position.set(0,-e+.1,E),r.add(U),{group:r,update(G){l.value=G}}}var mr=["fog_pars_vertex","fog_vertex","fog_pars_fragment","fog_fragment"],_s=null;function gr(o={}){let e=o.waterY??-3.2,t=(o.sun??yt).clone().normalize();if(!_s){_s={};for(let a of mr)_s[a]=_t[a]}let s=`
#define JF_BASE_Y ${e.toFixed(3)}
#define JF_FALL ${(o.falloff??.075).toFixed(4)}
#define JF_TOP ${(o.top??.5).toFixed(3)}
#define JF_MAX ${(o.max??.93).toFixed(3)}
#define JF_WARM ${(o.warm??.85).toFixed(3)}
#define JF_SUN vec3(${t.x.toFixed(4)}, ${t.y.toFixed(4)}, ${t.z.toFixed(4)})
#define JF_WARM_COL ${Ni(Wi(o.warmCol??Se.fogWarm))}
#define JF_MID_COL ${Ni(Wi(o.midCol??Se.fogMid))}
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
#endif`,{uninstall:ia}}function ia(){if(_s){for(let o of mr)_t[o]=_s[o];_s=null}}var ac=`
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
}`,nc=`
uniform vec3 uZenith, uMid, uHorizon, uWarm, uWarmHi, uCoolLo, uCoolHi, uSunCore, uSunGlow, uCloudLit, uCloudShade;
uniform vec3 uSun;
uniform float uTime, uClouds, uRidge, uSunCone;
varying vec3 vDir;
#include <fog_pars_fragment>
${nt}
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
}`;function vr(o={}){let e=i=>new V(i),t=xt.merge([qt.fog,{uZenith:{value:e(Se.skyZenith)},uMid:{value:e(Se.skyMid)},uHorizon:{value:e(Se.skyHorizon)},uWarm:{value:e(Se.skyWarm)},uWarmHi:{value:e(Se.skyWarmHi)},uCoolLo:{value:e(Se.skyCoolLo)},uCoolHi:{value:e(Se.skyCoolHi)},uSunCore:{value:e(Se.sunCore)},uSunGlow:{value:e(Se.sunGlow)},uCloudLit:{value:e(Se.cloudLit)},uCloudShade:{value:e(Se.cloudShade)},uSun:{value:(o.sun??yt).clone()},uClouds:{value:o.clouds??1},uRidge:{value:o.ridge??1},uSunCone:{value:0}}]);t.uTime=Le.uTime;let s=new ze({name:"JungleSky",uniforms:t,vertexShader:ac,fragmentShader:nc,side:bs,depthWrite:!1,fog:!0}),a=new we(new be(500,40,20),s);return a.name="env-sky",a.renderOrder=1e3,a.frustumCulled=!1,a.matrixAutoUpdate=!1,{mesh:a,uniforms:t,dispose(){a.geometry.dispose(),s.dispose()}}}var Io=20,aa=20,Vo=8,rc=`
varying vec3 vWPos;
#include <fog_pars_vertex>
void main() {
  vec4 world = modelMatrix * vec4(position, 1.0);
  vWPos = world.xyz;
  vec4 mvPosition = viewMatrix * world;
  gl_Position = projectionMatrix * mvPosition;
  #include <fog_vertex>
}`,lc=`
#define MAX_BOX ${Io}
#define MAX_CIRC ${aa}
#define MAX_POOLS ${Vo}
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
${nt}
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
}`;function xr(o={}){let e=o.waterY??-3.2,t=o.zNear??6,s=o.zFar??-560,a=o.width??1200,i=new Je(a,t-s,4,8);i.rotateX(-Math.PI/2),i.translate(0,0,(t+s)/2);let n=x=>new V(x),r=[],c=[];for(let x=0;x<Io;x++)r.push(new Ct(1e5,1e5,1e5,1e5));for(let x=0;x<aa;x++)c.push(new Ct(1e5,1e5,.1,0));let h=xt.merge([qt.fog,{uBoxes:{value:[]},uCircs:{value:[]},uNBox:{value:0},uNCirc:{value:0},uPools:{value:[]},uNPools:{value:0},uDeep:{value:n(Se.waterDeep)},uMid:{value:n(Se.waterMid)},uShallow:{value:n(Se.waterShallow)},uReflCanopy:{value:n(Se.waterReflCanopy)},uReflMist:{value:n(Se.waterReflMist)},uFoam:{value:n(Se.foam)},uSunGlow:{value:n(Se.sunGlow)},uSunCore:{value:n(Se.sunCore)},uWarmSky:{value:n(14673586)},uSun:{value:yt.clone()},uDetail:{value:o.tier==="low"?.6:1},uLowMist:{value:o.lowMist??.3},uMistCool:{value:n(Se.waterMist??Se.mistCool)},uMistWarm:{value:n(14281924)},uBoxR:{value:[]}}]);h.uTime=Le.uTime,h.uBoxes.value=r;let l=new Array(Io).fill(.3);h.uBoxR.value=l,h.uCircs.value=c;let u=[];for(let x=0;x<Vo;x++)u.push(new Ct(1e5,1e5,1,0));h.uPools.value=u;let f=[],p=new ze({name:"JungleWater",uniforms:h,vertexShader:rc,fragmentShader:lc,fog:!0,defines:o.tier==="low"?{WATER_LITE:1}:{}}),d=new we(i,p);d.name="env-water",d.position.y=e,d.frustumCulled=!1;let y=[],E=[],g=o.tier==="low"?10:Io,v=o.tier==="low"?10:aa,m=NaN,b={mesh:d,material:p,addShoreBox(x,H,M,A,F=.3){y.push({x0:x,z0:H,x1:M,z1:A,r:F,cx:(x+M)/2}),m=NaN},addShoreCircle(x,H,M,A=0){E.push({x,z:H,r:M,kind:A,cx:x}),m=NaN},setPools(x){f=x.slice(),m=NaN},visiblePools:[],update(x){if(d.position.x=Math.round(x/4)*4,Math.abs(x-m)<1)return;m=x;let H=f.filter(L=>Math.abs(L.x-x)<40+Math.max(0,-L.z)*.75).sort((L,U)=>Math.abs(L.x-x)-Math.abs(U.x-x)).slice(0,Vo);for(let L=0;L<Vo;L++){let U=H[L];U?u[L].set(U.x,U.z,U.w,U.i):u[L].set(1e5,1e5,1,0)}h.uNPools.value=H.length,b.visiblePools=H;let M=(L,U,G)=>U>x-26-Math.max(0,-G)*.75&&L<x+26+Math.max(0,-G)*.75,A=(L,U)=>Math.abs(L.cx-x)-Math.abs(U.cx-x),F=y.filter(L=>M(L.x0,L.x1,L.z1)).sort(A).slice(0,g);F.forEach((L,U)=>{r[U].set(L.x0,L.z0,L.x1,L.z1),l[U]=L.r}),h.uNBox.value=F.length;let z=E.filter(L=>M(L.x-L.r,L.x+L.r,L.z)).sort(A).slice(0,v);z.forEach((L,U)=>c[U].set(L.x,L.z,L.r,L.kind)),h.uNCirc.value=z.length},dispose(){i.dispose(),p.dispose()}};return b}var Ht=o=>new V(o);function Yo(o,e){let t=o.attributes.position,s=new Float32Array(t.count*3),a=new V;for(let i=0;i<t.count;i++)e(t.getX(i),t.getY(i),t.getZ(i),a),s[i*3]=a.r,s[i*3+1]=a.g,s[i*3+2]=a.b;return o.setAttribute("color",new Me(s,3)),o}function cc(){let t=[0,.02,0],s=[],a=[],i=[];for(let u=0;u<=18;u++){let f=.225+u/18*(Math.PI*2-.45);a.push([Math.cos(f)*.62,.015,Math.sin(f)*.62]),i.push([Math.cos(f),.05+.02*Math.sin(f*5),Math.sin(f)])}for(let u of a)t.push(...u);for(let u of i)t.push(...u);let n=19;for(let u=0;u<18;u++){s.push(0,1+u+1,1+u);let f=1+u,p=1+u+1,d=1+n+u,y=1+n+u+1;s.push(f,p,d,p,y,d)}let r=new Ve;r.setAttribute("position",new Ae(t,3)),r.setIndex(s),r.computeVertexNormals();let c=Ht(1325602),h=Ht(2841134),l=Ht(5603124);return Yo(r.toNonIndexed(),(u,f,p,d)=>{let y=Math.hypot(u,p),E=Math.atan2(p,u),g=Math.pow(Math.abs(Math.cos(E*4.5)),12);d.copy(h).lerp(l,Math.min(1,y*.8)).lerp(c,g*.35+(y<.1?.5:0))})}function hc(){let o=[],e=new be(.2,6,4,0,Math.PI*2,0,Math.PI/2);e.scale(.55,1.5,1),e.translate(0,0,.12);for(let r=0;r<2;r++){let c=r?6:8;for(let h=0;h<c;h++){let l=e.clone();l.rotateX(r?-.35:-.9),l.rotateY(h/c*Math.PI*2+r*.3),r&&l.scale(.8,.9,.8),o.push(l.toNonIndexed())}}let t=new be(.07,6,4);t.translate(0,.08,0),o.push(t.toNonIndexed());for(let r of o)for(let c of Object.keys(r.attributes))c!=="position"&&c!=="normal"&&r.deleteAttribute(c);let s=Pe(o,!1),a=Ht(D.flowerMagenta),i=Ht(D.flowerWhite),n=Ht(D.flowerYellow);return Yo(s,(r,c,h,l)=>{Math.hypot(r,h)<.075&&c>.04?l.copy(n):l.copy(i).lerp(a,Ee.clamp(c/.3,0,1)*.85)})}function uc(){let o=new Wt;o.moveTo(0,0),o.bezierCurveTo(.25,.22,.7,.2,1,0),o.bezierCurveTo(.7,-.2,.25,-.22,0,0);let e=new $t(o,5);return e.rotateX(-Math.PI/2),e.translate(-.5,.01,0),e.computeVertexNormals(),Yo(e.toNonIndexed(),(t,s,a,i)=>i.setRGB(1,1,1).multiplyScalar(.85+.15*(t+.5)))}function fc(){let o=[],e=os(5);for(let n=0;n<9;n++){let r=1.1+e()*1.3,c=.07+e()*.04,h=new Je(c,r,1,4);h.translate(0,r/2,0);let l=h.attributes.position,u=(e()-.3)*.5;for(let f=0;f<l.count;f++){let p=l.getY(f)/r;l.setX(f,l.getX(f)*(1-p*.9)+u*p*p*r*.5)}h.rotateY(e()*Math.PI),h.translate((e()-.5)*.5,0,(e()-.5)*.4),h.computeVertexNormals(),o.push(h.toNonIndexed())}for(let n of o)for(let r of Object.keys(n.attributes))r!=="position"&&r!=="normal"&&n.deleteAttribute(r);let t=Pe(o,!1),s=Ht(1853994),a=Ht(5016116),i=Ht(13157482);return Yo(t,(n,r,c,h)=>{let l=Math.min(1,r/2.2);h.copy(s).lerp(a,Math.min(1,l*2)).lerp(i,Math.max(0,l-.55)*1.6)})}function jo(o,{amp:e=.05,drift:t=0}={}){let s=We(o),a=s.onBeforeCompile;s.onBeforeCompile=n=>{a(n),n.uniforms.uTime=Le.uTime,n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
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
gl_Position = projectionMatrix * mvPosition;`)};let i=s.customProgramCacheKey();return s.customProgramCacheKey=()=>`${i}-sway-${e}-${t}`,s}function yr(o){let e=o.waterY??-3.2,t=o.tier??"high",s=os(o.seed??11),a=new Be;a.name="env-water-dressing";let i=t==="low"?.45:t==="med"?.75:1,n=new qe,r=new st,c=new vt,h=new j,l=new j,u=(M,A,F=.4)=>o.boxes.some(z=>M>z.x0-F&&M<z.x1+F&&A>z.z0-F&&A<z.z1+F)||o.circles.some(z=>Math.hypot(M-z.x,A-z.z)<z.r+F+(z.kind?2.5:0)),f=[],p=[],d=Math.round((o.xMax-o.xMin)/9*i),y=[...o.boxes.map(M=>({x:M.x0+s()*(M.x1-M.x0),z:M.z0-1.2-s()*1.5})),...o.circles.filter(M=>!M.kind).map(M=>({x:M.x+(s()-.5)*M.r*2,z:M.z+M.r+.8}))];for(let M=0;M<d;M++){let A=y.length&&s()<.7?y[Math.floor(s()*y.length)]:null,F=A?A.x:o.xMin+s()*(o.xMax-o.xMin),z=A?A.z:-4-Math.pow(s(),1.4)*26,L=3+Math.floor(s()*9);for(let U=0;U<L;U++){let G=F+(s()-.5)*3.2,K=z+(s()-.5)*2.2;if(u(G,K))continue;let te=.28+Math.pow(s(),2)*.55;f.push({x:G,z:K,s:te,ry:s()*Math.PI*2}),s()<.12&&p.push({x:G+.05,z:K,s:.8+s()*.5})}}let E=new it(cc(),jo({vertexColors:!0,rim:.12,sheen:.18,spec:.1},{amp:0,drift:.02}),f.length),g=[16777215,14213320,12108968,13215114,10464908].map(Ht);if(f.forEach((M,A)=>{c.set((s()-.5)*.06,M.ry,(s()-.5)*.06),r.setFromEuler(c),n.compose(l.set(M.x,e+.01+A*4e-4,M.z),r,h.set(M.s,M.s,M.s)),E.setMatrixAt(A,n),E.setColorAt(A,g[s()<.5?0:1+Math.floor(s()*4)])}),E.receiveShadow=!0,a.add(E),p.length){let M=new it(hc(),jo({vertexColors:!0,rim:.7,sheen:.1,emissive:3803680,emissiveIntensity:.25},{amp:0,drift:.02}),p.length);p.forEach((A,F)=>{c.set(0,s()*6.28,0),r.setFromEuler(c),n.compose(l.set(A.x,e+.03,A.z),r,h.setScalar(A.s)),M.setMatrixAt(F,n)}),a.add(M)}let v=Math.round((o.xMax-o.xMin)*1.4*i),m=[14263361,12083502,10274122,7313978,14729312].map(Ht),b=new it(uc(),jo({vertexColors:!0,rim:.3,sheen:.2},{amp:0,drift:.35}),v),x=0;for(let M=0;M<v;M++){let A=o.xMin+s()*(o.xMax-o.xMin),F=-3.2-Math.pow(s(),1.2)*30;if(u(A,F,.2))continue;c.set(0,s()*Math.PI*2,0),r.setFromEuler(c);let z=.18+s()*.22;n.compose(l.set(A,e+.012,F),r,h.set(z,z,z)),b.setMatrixAt(x,n),b.setColorAt(x,m[Math.floor(s()*m.length)]),x++}b.count=x,a.add(b);let H=[];for(let M of o.boxes){let A=Math.max(1,Math.round((M.x1-M.x0)*.5*i));for(let F=0;F<A;F++)s()<.8&&H.push({x:M.x0+s()*(M.x1-M.x0),z:M.z0-.35-s()*.7,s:.6+s()*.6})}for(let M of o.circles){if(M.kind)continue;let A=Math.round(2*i+s()*2);for(let F=0;F<A;F++){let z=s()*Math.PI*2;H.push({x:M.x+Math.cos(z)*(M.r+.3),z:M.z+Math.sin(z)*(M.r+.3),s:.7+s()*.7})}}if(H.length&&o.reeds!==!1){let M=new it(fc(),jo({vertexColors:!0,rim:.6,sheen:.15,side:Qe},{amp:.04,drift:0}),H.length);H.forEach((A,F)=>{c.set(0,s()*6.28,0),r.setFromEuler(c),n.compose(l.set(A.x,e-.1,A.z),r,h.set(A.s,A.s*(.8+s()*.5),A.s)),M.setMatrixAt(F,n)}),M.castShadow=!1,a.add(M)}return{group:a,counts:{pads:f.length,lotus:p.length,leaves:x,reeds:H.length},dispose(){a.traverse(M=>{M.isMesh&&(M.geometry.dispose(),M.material.dispose())})}}}var Ko=8,pc=`
varying vec3 vWPos;
void main() {
  vec4 w = modelMatrix * vec4(position, 1.0);
  vWPos = w.xyz;
  gl_Position = projectionMatrix * viewMatrix * w;
}`,dc=`
#define MAX_POOLS ${Ko}
uniform float uTime, uDensity, uBaseY, uTopY, uSeed, uDrift, uScale, uWater, uBand;
uniform vec3 uCool, uWarm, uSun;
uniform vec4 uPools[MAX_POOLS];   // x, z, half width, intensity (god-ray landings)
uniform int uNPools;
varying vec3 vWPos;
${nt}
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
}`,mc=[{z:-34,h:8,d:.12,sc:1.1,dr:.006,tiers:["high"]},{z:-48,h:13,d:.18,sc:.9,dr:-.005,tiers:["low","med","high"]},{z:-76,h:20,d:.27,sc:.7,dr:.004,tiers:["med","high"]},{z:-112,h:30,d:.38,sc:.5,dr:-.003,tiers:["low","med","high"]}],gc=[];function wr(o={}){let e=o.waterY??-3.2,t=o.tier??"high",s=o.camZ??17,a=Math.max(1.6,o.aspect??1.78),i=new Be;i.name="env-mist";let n=[],r=u=>new V(u),c=[];for(let u=0;u<Ko;u++)c.push(new Ct(1e5,0,1,0));let h={value:0},l=(u,f,p)=>{if(!u.tiers.includes(t))return;let y=(s-u.z)*.3*a*2.4+40,E=e-(p?.15:.6),g=e+u.h,v=new Je(y,g-E,1,1);v.translate(0,(g+E)/2,0);let m={uTime:Le.uTime,uDensity:{value:u.d*(o.density??1)},uBaseY:{value:E},uTopY:{value:g},uWater:{value:e},uSeed:{value:f*17.3+(p?5.1:0)},uDrift:{value:u.dr},uScale:{value:u.sc},uBand:{value:p?1:0},uCool:{value:r(Se.mistCool)},uWarm:{value:r(Se.mistWarm)},uSun:{value:yt.clone()},uPools:{value:c},uNPools:h},b=new ze({name:p?"JungleMistBand":"JungleMist",uniforms:m,vertexShader:pc,fragmentShader:dc,transparent:!0,depthWrite:!1,fog:!1}),x=new we(v,b);x.position.z=u.z,x.frustumCulled=!1,x.renderOrder=2,x.userData.z=u.z,x.name=p?"env-mist-band":"env-mist-sheet",i.add(x),n.push(x)};return mc.forEach((u,f)=>l(u,f,!1)),gc.forEach((u,f)=>l(u,f,!0)),{group:i,sheets:n,setPools(u){let f=Math.min(Ko,u.length);for(let p=0;p<Ko;p++)p<f?c[p].set(u[p].x,u[p].z,u[p].w,u[p].i):c[p].set(1e5,0,1,0);h.value=f},update(u){for(let f of n)f.position.x=u},dispose(){for(let u of n)u.geometry.dispose(),u.material.dispose()}}}var vc=`
attribute vec3 aRay;   // seed, intensity, kind (1 = hero)
varying vec2 vUv; varying vec3 vRay; varying vec3 vWPos;
void main() {
  vUv = uv; vRay = aRay;
  vec4 w = modelMatrix * vec4(position, 1.0);
  vWPos = w.xyz;
  gl_Position = projectionMatrix * viewMatrix * w;
}`,xc=`
uniform float uTime, uWaterY, uGain;
uniform vec3 uColor, uHot;
varying vec2 vUv; varying vec3 vRay; varying vec3 vWPos;
${nt}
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
}`,yc=`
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
}`,wc=`
uniform vec3 uColor;
varying float vA;
void main() {
  if (vA < 0.01) discard;
  vec2 c = gl_PointCoord - 0.5;
  float r = length(c);
  float a = smoothstep(0.5, 0.0, r);
  a = a * a * vA;
  gl_FragColor = vec4(uColor * a * 1.5, 1.0);
}`;function br(o){let e=o.tier??"high",t=o.waterY??-3.2,s=o.topY??24,a=os(o.seed??7),i=[],n=()=>.33+a()*.2,r=30,c=o.heroZ??-37,h=(o.gaps??[]).slice().sort((A,F)=>A.x-F.x),l=[];for(let A=o.xMin;A<o.xMax;A+=r){let F=h.filter(z=>z.x>=A&&z.x<A+r).sort((z,L)=>(L.w??3)-(z.w??3));if(F.length){let z=F[0];i.push({x:z.x,z:c-a()*4,w:Math.min(3.6,Math.max(2.2,(z.w??3)*.7)),tilt:n(),inten:z.i??1,seed:a(),hero:!0}),l.push(z.x);let L=F.find(U=>Math.abs(U.x-z.x)>r*.45);L&&a()<.35&&(i.push({x:L.x,z:c-2-a()*4,w:Math.min(2.8,Math.max(1.8,(L.w??3)*.5)),tilt:n(),inten:.6,seed:a(),hero:!0}),l.push(L.x))}else{let z=A+r*(.3+a()*.4);i.push({x:z,z:c-a()*4,w:2.4+a()*1.2,tilt:n(),inten:.8,seed:a(),hero:!0}),l.push(z)}}for(let A=o.xMin-10;A<o.xMax+10;A+=14+a()*10)l.some(F=>Math.abs(F-A)<9)||i.push({x:A,z:-33-a()*10,w:.8+a()*1.4,tilt:n(),inten:.12+a()*.14,seed:a(),hero:!1});let u=o.avoid??[];if(e!=="low")for(let A=o.xMin-20;A<o.xMax+20;A+=40+a()*24){let F=3+a()*3,z=n(),L=-46-a()*20,U=.16+a()*.12,G=a(),K=A+(s-t)*Math.tan(z)+F*1.5;u.some(te=>K>te.x0&&A-F<te.x1)||i.push({x:A,z:L,w:F,tilt:z,inten:U,seed:G,hero:!1})}for(let A of o.landmarks??[]){let F=n(),z=s+14,L=A.y??t+12;i.push({x:A.x-(z-L)*Math.tan(F),z:A.z+4,w:A.w??12,tilt:F,inten:.9,seed:a(),hero:!0,far:!0,top:z,bottom:L-6})}let f=[],p=[],d=[],y=[],E=(A,F,z)=>[A*Math.cos(z)-F*Math.sin(z),A*Math.sin(z)+F*Math.cos(z)],g=[];for(let A of i){let F=A.top??s+(a()-.5)*4,z=A.bottom??t-.2,L=(F-z)/Math.cos(A.tilt),U=A.w*.45,G=A.w*(A.far?1.5:2.1),K=f.length/3,te=[[-U/2,0,0,1],[U/2,0,1,1],[-G/2,-L,0,0],[G/2,-L,1,0]];for(let[C,O,B,se]of te){let[ie,he]=E(C,O,A.tilt);f.push(A.x+ie,F+he,A.z),p.push(B,se),d.push(A.seed*10,A.inten,A.far?2:A.hero?1:0)}y.push(K,K+2,K+1,K+1,K+2,K+3),A.top=F,A.L=L,A.landX=A.x+(F-t)*Math.tan(A.tilt),A.wAt=C=>(U+(G-U)*((F-C)/(F-z)))/2,A.hero&&!A.far&&g.push({x:A.landX,z:A.z,w:A.wAt(t),i:A.inten})}let v=new Ve;v.setAttribute("position",new Ae(f,3)),v.setAttribute("uv",new Ae(p,2)),v.setAttribute("aRay",new Ae(d,3)),v.setIndex(y);let m=new ze({name:"JungleRays",vertexShader:vc,fragmentShader:xc,uniforms:{uTime:Le.uTime,uWaterY:{value:t},uGain:{value:e==="low"?.36:.42},uColor:{value:new V(Se.ray)},uHot:{value:new V(16765562)}},transparent:!0,depthWrite:!1,blending:Et,side:Qe,fog:!1}),b=new we(v,m);b.name="env-rays",b.renderOrder=6,b.frustumCulled=!1;let x=new Be;x.add(b);let H=null,M=e==="high"?110:e==="med"?60:0;if(M){let A=[],F=[],z=[];for(let G of i)if(!(!G.hero||G.far))for(let K=0;K<M*G.inten;K++){let te=.2+Math.pow(a(),.7)*.78,C=(a()-.5)*2*Math.pow(a(),.5),[O,B]=E(0,-te*G.L,G.tilt),se=G.top+B;se<t+.3||(A.push(G.x+O+C*G.wAt(se)*.8,se,G.z+(a()-.5)*2),F.push(a()*100,(1-Math.abs(C)*.6)*G.inten,.5+a()*.9,a()*6.28),z.push(G.landX,Math.tan(G.tilt),G.wAt(se)))}let L=new Ve;L.setAttribute("position",new Ae(A,3)),L.setAttribute("aMote",new Ae(F,4)),L.setAttribute("aShaft",new Ae(z,3));let U=new ze({name:"JungleMotes",vertexShader:yc,fragmentShader:wc,uniforms:{uTime:Le.uTime,uPx:{value:o.pixelRatio??1},uWaterY:{value:t},uColor:{value:new V(Se.mote)}},transparent:!0,depthWrite:!1,blending:Et,fog:!1});H=new wo(L,U),H.name="env-motes",H.frustumCulled=!1,H.renderOrder=7,x.add(H)}return{group:x,shafts:i,rays:b,motes:H,pools:g,setPixelRatio(A){H&&(H.material.uniforms.uPx.value=A)},dispose(){v.dispose(),m.dispose(),H&&(H.geometry.dispose(),H.material.dispose())}}}var Er=`
vec3 wfCap(vec3 c, vec2 cap) {
  float mx = max(c.r, max(c.g, c.b)), mn = min(c.r, min(c.g, c.b));
  float s = mx > 1e-4 ? (mx - mn) / mx : 0.0;
  if (s > cap.y) c = mix(vec3(mx), c, cap.y / s);
  if (mx > cap.x) c *= cap.x / mx;
  return c;
}`,bc=`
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
}`,Ec=`
uniform float uTime, uSeed;
uniform vec2 uSize, uCap;
uniform vec3 uCore, uStreak, uFoam, uWarm;
varying vec2 vUv;
varying vec3 vWPos;
#include <fog_pars_fragment>
${nt}
${Er}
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
}`,Mc=`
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
}`,Tc=`
uniform float uTime;
uniform vec2 uCap;
uniform vec3 uCool, uWarm, uSpray;
varying vec2 vUv;
varying vec2 vCard;
varying vec3 vWPos;
#include <fog_pars_fragment>
${nt}
${Er}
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
}`;function Sc(o,e,t){let i=[],n=[],r=[];for(let h=0;h<=36;h++){let l=h/36,u=l*1.02;for(let f=0;f<=8;f++){let p=f/8,d=2*p-1;i.push(d*.5*o*(1+.22*u),-u*e,t*Math.sqrt(u)+.16*o*.5*(1-d*d)),n.push(p,1-l)}}for(let h=0;h<36;h++)for(let l=0;l<8;l++){let u=h*9+l,f=u+1,p=u+8+1,d=p+1;r.push(u,p,f,f,p,d)}let c=new Ve;return c.setAttribute("position",new Ae(i,3)),c.setAttribute("uv",new Ae(n,2)),c.setIndex(r),c.computeBoundingSphere(),c}function kc(o){let e=[],t=[],s=[],a=[];o.forEach((r,c)=>{let h=[[-1,0],[1,0],[-1,1],[1,1]];for(let[u,f]of h)e.push(r.x,r.y,r.z),t.push(u,f,r.seed,r.a),s.push(r.hw,r.h);let l=c*4;a.push(l,l+1,l+2,l+1,l+3,l+2)});let i=new Ve;i.setAttribute("position",new Ae(e,3)),i.setAttribute("aCard",new Ae(t,4)),i.setAttribute("aSize",new Ae(s,2)),i.setIndex(a);let n=Math.max(...o.map(r=>Math.hypot(r.hw,r.h)))+1;return i.boundingSphere=new Ws(new j(0,o[0].y+n*.4,o[0].z),n*1.2),i}function na(o={}){let e=o.width??4,t=o.height??24,s=o.seed??1,a=new Be;a.name="env-waterfall",a.position.copy(o.position??new j);let i=Math.min(1.4,.05*t+.3),n=E=>new V(E),r=new Ge(...o.cap??[.85,.5]),c=()=>xt.clone(qt.fog),h=new ze({name:"JungleWaterfall",uniforms:{...c(),uTime:Le.uTime,uSeed:{value:s*17.1},uSize:{value:new Ge(e,t)},uCap:{value:r},uCore:{value:n(3039064)},uStreak:{value:n(10273460)},uFoam:{value:n(15002850)},uWarm:{value:n(16767392)}},vertexShader:bc,fragmentShader:Ec,transparent:!0,depthWrite:!1,side:Qe,fog:!0}),l=new we(Sc(e,t,i),h);l.name="env-waterfall-ribbon",l.renderOrder=2,a.add(l);let u=-t,f=i+.6,p=[{x:0,y:u-.3,z:f+.4,hw:e*1.35,h:e*1.25,seed:s*1.3,a:.75},{x:-e*.35,y:u-.2,z:f+.9,hw:e*.8,h:e*1.6,seed:s*2.7+5,a:.6},{x:e*.4,y:u-.2,z:f+1.2,hw:e*.65,h:e*1.05,seed:s*3.9+11,a:.5}];o.tier==="low"&&(p.length=1);let d=new ze({name:"JungleWaterfallPlume",uniforms:{...c(),uTime:Le.uTime,uCap:{value:new Ge(.92,.3)},uCool:{value:n(Se.mistCool)},uWarm:{value:n(Se.mistWarm)},uSpray:{value:n(16774364)}},vertexShader:Mc,fragmentShader:Tc,transparent:!0,depthWrite:!1,fog:!0}),y=new we(kc(p),d);return y.name="env-waterfall-plume",y.renderOrder=2,a.add(y),{group:a,ribbon:l,plume:y,base:new j(a.position.x,a.position.y-t,a.position.z+i),update(){},dispose(){l.geometry.dispose(),h.dispose(),y.geometry.dispose(),d.dispose()}}}var Rc=1.4,Cc=-2.3,Mr={rock_mossy_a:.7,rock_mossy_b:.6,ruin_pillar_a:.45,ruin_pillar_b:.6,jungle_tree_giant:1.4,ruin_head:1.1,palm_tree:.2,temple_stepped:4};function _c(o){let e=o.s??1,t=rs(o.name)?Ki(o.name):null;if(o.name==="ruin_arch"){let a=t?(t.max.x-t.min.x)/2:2.2,i=t?(t.max.z-t.min.z)/2:.6,n=Math.cos(o.ry??0);return[{x:o.x-(a-i)*e*n,z:o.z,r:i*e*1.05},{x:o.x+(a-i)*e*n,z:o.z,r:i*e*1.05}]}if(o.name==="palm_tree")return[];let s=t?Math.min(Math.min(t.max.x-t.min.x,t.max.z-t.min.z)*.3,(Mr[o.name]??1)*1.3):Mr[o.name];return s==null?[]:[{x:o.x,z:o.z,r:s*e}]}function Ac(o,e){for(let t of o.children)if(t.name===e.name&&t.visible&&Math.abs(t.position.x-e.x)<.05&&Math.abs(t.position.z-e.z)<.05)return!0;return!1}function Tr(o,e,t,s,a=1){let i=os(a*7919+13),n=(t-o)/2,r=(s-e)/2,c=(o+t)/2,h=(e+s)/2,l=n>=r,u=l?n:r,f=Math.max(.4,l?r:n),p=Math.max(1,Math.min(5,Math.round(u/f)+1));if(p===1)return[{x:c,z:h,r:Math.max(n,r)*.95}];let d=[];for(let y=0;y<p;y++){let E=p===1?0:y/(p-1)*2-1,g=E*(u-f*.75)+(i()-.5)*f*.35,v=(i()-.5)*f*.35,m=f*(.85+i()*.3)*(1-Math.abs(E)*.18);d.push(l?{x:c+g,z:h+v,r:m}:{x:c+v,z:h+g,r:m})}return d}var Hc=0;function Sr(o){let{scene:e,camera:t}=o,s=o.tier??"high",a=o.waterY??-3.2,i=o.level,n=i?.map,r=n?.w??200,c=(o.sunDir??$s).clone().normalize(),h=[],l=[],u=[],f=B=>(e.add(B),u.push(B),B);gr({waterY:a,sun:yt,top:.42}),l.push(ia);let p=e.fog,d=e.background;e.fog=new xo(Se.fogCool,24,290),e.background=new V(Se.fogCool);let y=o.hemi,E=o.sun,g=!E;y||(y=f(new To(Se.hemiSky,Se.hemiGround,1.05)),y.name="env-hemi"),y.color.set(Se.hemiSky),y.groundColor.set(Se.hemiGround),y.intensity=1.05;let v=s==="high"?2048:s==="med"?1536:1024;if(g){E=new So(Se.sunLight,2.75),E.name="env-sun",E.castShadow=!0,E.shadow.mapSize.set(v,v),Object.assign(E.shadow.camera,{left:-16,right:16,top:12,bottom:-10,near:1,far:70}),E.shadow.bias=-6e-4,E.shadow.normalBias=.03,f(E),f(E.target);let B=new j,se=()=>{o.shadowFocus?B.copy(o.shadowFocus()):$n(t,B);let ie=32/v,he=Math.round(B.x/ie)*ie,ne=Math.round(B.y/ie)*ie;E.target.position.set(he,ne,0),E.position.set(he+c.x*30,ne+c.y*30,c.z*30)};se(),h.push(se)}if(E.color.set(Se.sunLight),E.intensity=2.75,E.shadow.radius=2,o.visualSunDir?.isVector3&&o.visualSunDir.copy(yt),o.layers&&o.gradeLayerMist!==!1){let B=new Set,se=new V(Se.mistNear),ie=new V(Se.mistMid),he=new V(Se.mistFar),ne=new j;o.layers.traverse(de=>{let xe=de.material?.userData?.grade;if(!xe?.uMistColor||B.has(xe))return;B.add(xe),de.getWorldPosition(ne);let k=null;de.isInstancedMesh?(de.boundingSphere||de.computeBoundingSphere(),k=de.boundingSphere):(de.geometry&&!de.geometry.boundingSphere&&de.geometry.computeBoundingSphere(),k=de.geometry?.boundingSphere);let P=k?ne.z+k.center.z:ne.z,Y=Ee.smoothstep(-P,14,40),J=Ee.smoothstep(-P,45,110);xe.uMistColor.value.copy(se).lerp(ie,Y).lerp(he,J)})}let m=vr({sun:yt,clouds:s==="low"?0:1});f(m.mesh),l.push(m.dispose);let b=xr({waterY:a,tier:s});f(b.mesh),l.push(b.dispose);let x=[],H=[];if(n){for(let B of Nt(n,Fe.SOLID))B.yBottom===0&&x.push({x0:B.x0-.12,z0:Cc-.12,x1:B.x1+.12,z1:Rc+.12});for(let B of Nt(n,Fe.STONE))B.yBottom===0&&x.push({x0:B.x0,z0:-.55,x1:B.x1,z1:.55})}for(let B of o.waterfalls??i?.def?.waterfalls??[]){let se=B.w??3,ie=B.z??-30;H.push({x:B.x,z:ie+(o.layers?1.8:.9),r:se*.55,kind:1}),!o.waterfalls&&!o.layers&&H.push(...Tr(B.x-se/2-5,ie-7,B.x+se/2+5,ie-.15,99+H.length))}let M=(i?.def?.props??[]).filter(B=>B.y<=a+1.05),A=()=>{for(let B=M.length-1;B>=0;B--){let se=M[B];if(Ac(e,se)){M.splice(B,1);for(let ie of _c(se))H.push(ie),b.addShoreCircle(ie.x,ie.z,ie.r,0)}}};for(let B of x)b.addShoreBox(B.x0,B.z0,B.x1,B.z1,.35);for(let B of H)b.addShoreCircle(B.x,B.z,B.r,B.kind??0);A();let F=0;h.push(()=>{M.length&&F++<600&&F%20===1&&A()});let z=yr({boxes:x,circles:H,xMin:-30,xMax:r+30,waterY:a,tier:s,reeds:o.waterDressing?.reeds??!o.layers});f(z.group),l.push(z.dispose);let L=wr({waterY:a,tier:s,camZ:t.position.z,aspect:t.aspect});f(L.group),l.push(L.dispose);let U=o.landmarks??[{x:r*.88,z:-126,w:12,y:a+16},{x:r*.34,z:-126,w:9,y:a+12}],G=br({xMin:-20,xMax:r+20,waterY:a,topY:o.rayTopY??(n?n.h+6:24),tier:s,gaps:o.gaps,landmarks:U,avoid:(o.waterfalls??i?.def?.waterfalls??[]).map(B=>({x0:B.x-15,x1:B.x+15})),pixelRatio:o.renderer?.getPixelRatio?.()??1});f(G.group),l.push(G.dispose),b.setPools(s==="low"?[]:G.pools);let K=[],te=[];if(e.children.filter(B=>B.name==="waterfall"&&B.visible).forEach((B,se)=>{let ie=B.getObjectByName("waterfallRibbon")?.material?.uniforms?.uSize?.value;if(!ie)return;B.visible=!1,te.push(B);let he=na({width:ie.x,height:ie.y,position:B.position,seed:se+1,tier:s});f(he.group),K.push(he)}),!K.length&&o.buildWaterfalls)for(let[B,se]of(o.waterfalls??[]).entries()){if(se.h==null||se.y==null)continue;let ie=na({width:se.w,height:se.h,position:new j(se.x,se.y,se.z),seed:B+1,tier:s});f(ie.group),K.push(ie)}l.push(()=>{for(let B of K)B.dispose();for(let B of te)B.visible=!0});let C=null,O=()=>{let B=t.position.x;b.update(B),L.update(B),b.visiblePools!==C&&(C=b.visiblePools,L.setPools(C))};return h.push(O),O(),{updaters:h,sun:E,hemi:y,sunDir:c,visualSunDir:yt.clone(),water:b,mist:L,rays:G,sky:m,dressing:z,waterfalls:K,addShoreBox:(B,se,ie,he)=>{for(let ne of Tr(B,se,ie,he,++Hc))b.addShoreCircle(ne.x,ne.z,ne.r*.85,0)},addShoreCircle:(B,se,ie)=>b.addShoreCircle(B,se,ie*.8,0),provides:["sky","water","fog","mist","rays","motes","light-grade","waterfalls"],stats:()=>({mistSheets:L.sheets.length,shafts:G.shafts.length,heroShafts:G.shafts.filter(B=>B.hero).length,pools:G.pools.length,waterfalls:K.length,motes:G.motes?G.motes.geometry.attributes.position.count:0,...z.counts,shoreBoxes:x.length,shoreCircles:H.length}),dispose(){for(let B of u)e.remove(B);for(let B of l)B();g&&E.shadow.map?.dispose(),e.fog=p,e.background=d}}}function zc(o,e){return e.set(o.position.x,o.position.y-2.2,0)}async function kr({scene:o,level:e,camera:t,tier:s="high",waterY:a=-3.2,renderer:i,focus:n}={}){let r=[],c=[],h=[],l=te=>(o.add(te),h.push(te),te);ur(e?.def?.id);let u=new j(-.5,.75,.45).normalize(),f=new j(-.55,.42,-.72).normalize(),p=l(new To(D.hemiSky,D.hemiGround,1.1)),d=new So(D.sunLight,2.6);d.name="env-sun",d.castShadow=!0;let y=s==="high"?2048:s==="med"?1536:1024;d.shadow.mapSize.set(y,y),Object.assign(d.shadow.camera,{left:-16,right:16,top:12,bottom:-10,near:1,far:70}),d.shadow.bias=-6e-4,d.shadow.normalBias=.03,l(d),l(d.target);let E=new j;r.push(()=>{let te=n?n():zc(t,E),C=32/y,O=Math.round(te.x/C)*C,B=Math.round(te.y/C)*C;d.target.position.set(O,B,0),d.position.set(O+u.x*30,B+u.y*30,u.z*30)}),r.push(()=>{t.updateMatrixWorld(),Go.uBackSunView.value.copy(f).transformDirection(t.matrixWorldInverse)});let g=!1,v=!1,m=await Kn({scene:o,level:e,camera:t,tier:s,waterY:a,vault:null});c.push(()=>m.dispose());let b={createWaterfall:dr};b&&m.waterfalls.forEach((te,C)=>{let O=b.createWaterfall({width:te.w,height:te.h,position:new j(te.x,te.y,te.z),seed:C+1});l(O.group),r.push(B=>O.update(B))});let x={scene:o,camera:t,tier:s,waterY:a,renderer:i,level:e,sunDir:u,visualSunDir:f,sun:d,hemi:p,layers:m.group,waterfalls:m.waterfalls.map(te=>({x:te.x,z:te.z,w:te.w})),gaps:m.gaps,landmarks:m.landmarks,shadowFocus:n,mistY:m.mistY},H=Sr,M=H?await H(x):null;if(M){r.push(...M.updaters??[]),M.dispose&&c.push(M.dispose);for(let te of m.shore.circles)M.addShoreCircle?.(te.x,te.z,te.r,0);for(let te of m.shore.boxes)M.addShoreBox?.(te.x0,te.z0,te.x1,te.z1)}let A=new Set(M?M.provides??["sky","water","fog"]:[]);A.has("fog")||(o.fog=new xo(new V(D.fog).lerp(new V(D.skyHorizon),.3),40,230),o.background=new V(D.skyHorizon)),A.has("sky"),A.has("water");let F=new Set(h);F.add(m.group);let z=is(o,e,Fo,{owned:F});z&&console.info(`[env] graded ${z} background kit props`),as(o,{owned:F});let L=nr({scene:o,level:e});L.group&&F.add(L.group),c.push(()=>L.dispose()),L.pass();let U=o.onBeforeRender,G=0;o.onBeforeRender=function(...te){U?.apply(this,te),G<3&&(G++,L.pass())},c.push(()=>{o.onBeforeRender=U});let K=0;return r.push(()=>{K>150||K++%30===0&&(is(o,e,Fo,{owned:F}),as(o,{owned:F}),L.pass())}),c.push(Jn),{updaters:r,sunDir:u,visualSunDir:f,sun:d,hemi:p,stats:m.stats,layers:m,atmosphere:M,dispose(){for(let te of c)try{te()}catch(C){console.warn("[env] dispose",C)}for(let te of h)Bo(te),o.remove(te)}}}var ct=o=>new V(o),Rr=`
varying vec3 vGWPos; varying vec3 vGWNrm;`,Cr=`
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
}`,_r=()=>({uVault:{value:new Ct(0,0,3,0)},uTorch:{value:[0,1,2,3].map(()=>new Ct(0,-99,0,0))}}),Lc=`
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
}`;function Ar(o){o.vertexShader=o.vertexShader.replace("#include <common>","#include <common>"+Rr).replace("#include <begin_vertex>",`#include <begin_vertex>
  vGWPos = (modelMatrix * vec4(transformed, 1.0)).xyz; vGWNrm = normalize(mat3(modelMatrix) * objectNormal);`),o.fragmentShader=o.fragmentShader.replace("#include <common>","#include <common>"+Rr+nt+Lc)}var Hr=`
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
}`,Pc=`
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
}`,Gc=`
{
  const vec3 LWf = vec3(0.2126, 0.7152, 0.0722);
  vec3 ind = reflectedLight.indirectDiffuse;
  vec3 alb = max(diffuseColor.rgb, vec3(1e-4));
  vec3 indA = alb * (dot(ind, LWf) / max(dot(alb, LWf), 1e-4));
  float face = 1.0 - smoothstep(0.5, 0.8, vGWNrm.y);
  float occ = mix(0.5, 1.0, smoothstep(0.15, 0.6, gMH));
  vec3 ind2 = mix(ind, indA, 0.35) * occ;
  outgoingLight += (ind2 - ind) * face;
}`,zr={low:2,med:3,high:4},$o=null;function ra(o={}){let e=JSON.stringify(o);if($o&&$o.key===e)return $o.mats;let t=o.waterY??-3.2,s=o.zBack??-2.3,a=o.zFront??1.4,i=We({vertexColors:!0,rim:.55,sheen:.14,spec:0}),n={uTime:Le.uTime,uGDeep:{value:ct(2518832)},uGMid:{value:ct(5021502)},uGLit:{value:ct(10143318)},uGMoss:{value:ct(2787938)},uGBack:{value:ct(1331263)},uGSkirt:{value:ct(2783804)},uGFlower:{value:ct(D.flowerWhite)},uGFlower2:{value:ct(D.flowerYellow)},uPMossDk:{value:ct(2637606)},uPMossLit:{value:ct(5597498)},uGOlive:{value:ct(5003822)},uGLitter:{value:ct(5785136)},uGLitter2:{value:ct(8745032)},uGSoil:{value:ct(4339242)},uZBack:{value:s},uZFront:{value:a},uSparkle:{value:o.sparkle??1},uDapple:{value:o.dapple??1},uGSat:{value:o.grassSat??.75},uEndLight:{value:(o.endLight??.72)*.9},uEndTint:{value:new j(1.12,.99,.72)},uKeyW:{value:(o.sunDir??$s).clone().normalize()},uFlagStone:{value:ct(7239538)},uFlagAlgae:{value:ct(3029541)},uFlagWarm:{value:ct(16756838)},..._r()};i.userData.groundUniforms=n;let r=i.onBeforeCompile;i.onBeforeCompile=f=>{r(f),Object.assign(f.uniforms,n),Ar(f),f.vertexShader=f.vertexShader.replace("#include <common>",`#include <common>
attribute float topDist; varying float vGPad;`).replace("#include <begin_vertex>",`#include <begin_vertex>
  vGPad = topDist;`),f.fragmentShader=f.fragmentShader.replace("#include <common>",`#include <common>
varying float vGPad;`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
if (vGPad < -0.5 && vGWNrm.y > 0.5) normal = normalize(mix(normal, normalize((viewMatrix * vec4(0.0, 1.0, 0.0, 0.0)).xyz), 0.8));`),Oi(f,zr[o.tier??"high"]??4),f.fragmentShader=f.fragmentShader.replace("#include <common>",`#include <common>
uniform float uTime, uZBack, uZFront, uSparkle, uDapple, uGSat, uEndLight;
uniform vec3 uEndTint, uKeyW;
uniform vec3 uGDeep, uGMid, uGLit, uGMoss, uGBack, uGSkirt, uGFlower, uGFlower2, uGOlive, uGLitter, uGLitter2, uGSoil;
uniform vec3 uPMossDk, uPMossLit, uFlagStone, uFlagAlgae, uFlagWarm;
float lipD0(float z) { return smoothstep(uZFront - 0.5, uZFront + 0.1, z); }
${Cr}`).replace("#include <color_fragment>",`#include <color_fragment>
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
}`).replace("#include <opaque_fragment>",Hr+`
#include <opaque_fragment>`)},o.tier==="low"&&(i.defines={GROUND_LITE:1}),i.customProgramCacheKey=()=>`env-grass-v8-${o.tier??"high"}`;let c=We({vertexColors:!0,rim:.28,sheen:.1}),h={uTime:Le.uTime,uWaterY:{value:t},uCaustic:{value:ct(14221296)},uDapple:{value:o.dapple??1},uEndLight:{value:o.endLight??.72},uEndTint:{value:new j(1.15,.985,.68)},uKeyW:{value:(o.sunDir??$s).clone().normalize()},...fr(),..._r(),uVaultTint:{value:new j(1,1,.98)},uTorchWarm:{value:ct(16756838)}};c.userData.masonryUniforms=h,c.userData.groundUniforms=h;let l=c.onBeforeCompile;c.onBeforeCompile=f=>{l(f),Object.assign(f.uniforms,h),Ar(f),Oi(f,zr[o.tier??"high"]??4),f.vertexShader=f.vertexShader.replace("#include <common>","#include <common>"+oa+`
attribute float topDist; attribute float mossK;`).replace("#include <begin_vertex>",`#include <begin_vertex>
  vMWPos = (modelMatrix * vec4(transformed, 1.0)).xyz; vMWNrm = normalize(mat3(modelMatrix) * objectNormal);
  vMTop = topDist; vMMoss = mossK;`),f.fragmentShader=f.fragmentShader.replace("#include <common>",`#include <common>
uniform float uTime, uDapple, uEndLight; uniform vec3 uCaustic, uEndTint, uKeyW;`+oa).replace("void main() {",Cr+`
uniform vec3 uVaultTint, uTorchWarm;
`+rr+`
void main() {`).replace("#include <color_fragment>",`#include <color_fragment>
`+lr+`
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
`+cr).replace("#include <alphamap_fragment>",`#include <alphamap_fragment>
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
totalEmissiveRadiance += diffuseColor.rgb * vec3(0.2, 0.21, 0.2) * gVaultK(vMWPos) * smoothstep(0.35, 0.75, gMH);`).replace("#include <opaque_fragment>",Gc+Hr+Pc+`
#include <opaque_fragment>`)},o.tier==="low"&&(c.defines={GROUND_LITE:1}),c.customProgramCacheKey=()=>`env-rock-v11-${o.tier??"high"}`;let u={rock:c,grass:i};return $o={key:e,mats:u},u}function Lr(o,e=ra()){let t=zo();return o.traverse(s=>{s.isMesh&&(s.material===t.grass?s.material=e.grass:s.material===t.rock&&(s.material=e.rock))}),e}var qo=1.4,ls=-2.3,cs=-3.2;function Dc(o){let e=o>>>0||1;return()=>(e=e*1664525+1013904223>>>0)/4294967296}var la=24,Fc=24;function Qs(o,e,t=la,s=.6){let a=new Map;for(let r of o){let c=Math.floor(r.x/t),h=a.get(c);h||a.set(c,h=[]),h.push(r)}let i=new Be,n=null;for(let r of a.values()){let c=e(r);n?c.material=n:n=c.material,c.isInstancedMesh&&(c.computeBoundingSphere(),c.boundingSphere.radius+=s),c.matrixAutoUpdate=!1,i.add(c)}return i}function Bc(o,e,t,s,{zNear:a=-6.5,zFar:i=3.8,margin:n=.9}={}){let r=e.clone().normalize(),c=new j(0,1,0).cross(r).normalize(),h=r.clone().cross(c),l=o.shadow.camera,u=new j,f=new j,p=new j,d="",y=0,E=0,g=.02,v=.02;function m(){let b=t.camera.cam,x=t.camera.focus;b.updateMatrixWorld();let H=1e9,M=-1e9,A=1e9,F=-1e9;for(let U=0;U<4;U++){f.set(U&1?1:-1,U&2?1:-1,.5).unproject(b).sub(b.position).normalize();for(let G of[a,i]){let K=(G-b.position.z)/f.z;u.copy(b.position).addScaledVector(f,K).sub(x);let te=u.dot(c),C=u.dot(h);H=Math.min(H,te),M=Math.max(M,te),A=Math.min(A,C),F=Math.max(F,C)}}let z=(M-H)/2+n,L=(F-A)/2+n;y=(H+M)/2,E=(A+F)/2,Object.assign(l,{left:-z,right:z,top:L,bottom:-L,near:1,far:75}),l.updateProjectionMatrix(),g=2*z/s,v=2*L/s}return()=>{let b=t.camera,x=b.focus,H=`${b.dist.toFixed(2)}|${b.cam.aspect.toFixed(3)}`;H!==d&&(d=H,m());let M=Math.round((x.dot(c)+y)/g)*g,A=Math.round((x.dot(h)+E)/v)*v;p.copy(c).multiplyScalar(M).addScaledVector(h,A).addScaledVector(r,x.dot(r)),o.target.position.copy(p),o.position.copy(p).addScaledVector(r,32),o.target.updateMatrixWorld()}}var Wc=new Set(["rock_mossy_a","rock_mossy_b","ruin_pillar_a","ruin_pillar_b","ruin_arch","jungle_tree_giant","ruin_head"]);function Nc(o,e,t){let s=[];for(let a of o.props||[]){if(!Wc.has(a.name)||a.y>cs+.2||a.z<-24)continue;let i=a.s??1,n=e?.has(a.name)?t?.assetBounds?.(a.name):null,r=n?n.max.x-n.min.x:1.4,c=n?n.max.z-n.min.z:1.4;if(a.name==="ruin_arch"){let l=r/2,u=c/2,f=Math.cos(a.ry??0);for(let p of[-1,1])s.push({x:a.x+p*(l-u)*i*f,z:a.z,rx:u*i*1.1,rz:u*i*1.1});continue}let h=a.name==="jungle_tree_giant"?1.1*i:Math.min(r,c)*.4*i;s.push({x:a.x,z:a.z,rx:h,rz:h})}return s}async function Pr(o,e,{tier:t}){let s=o.scene,a=e.map,i=Dc(e.def.seed??1234),n=[],r=t==="low",c=(e.def.lianas||[]).map(C=>({x:C.x+.5,y0:C.y-C.len-.5,y1:C.y+1})),h=c.length?(C,O,B)=>c.some(se=>Math.abs(C-se.x)<1.5&&O<se.y1&&B>se.y0):void 0,l=Nt(a,Fe.SOLID),u=new Be;u.name="terrain";let f=new Map,p=(C,O)=>{let B=Math.floor((C+O)/2/Fc),se=f.get(B);return se||f.set(B,se={rock:[],grass:[],bark:[]}),se};l.forEach((C,O)=>{let B=C.yBottom===0?cs-1.5:C.yBottom,se=Ai({x0:C.x0,x1:C.x1,yTop:C.yTop,yBottom:B,z0:ls,z1:qo,seed:O*3+1,ends:!0,cap:C.topExposed,noVine:h}),ie=p(C.x0,C.x1);ie.rock.push(se.rock),se.grass&&ie.grass.push(se.grass)}),Nt(a,Fe.STONE).forEach((C,O)=>{let B=Ai({x0:C.x0+.02,x1:C.x1-.02,yTop:C.yTop,yBottom:C.yBottom,z0:-.55,z1:.55,seed:90+O,cap:!1});p(C.x0,C.x1).rock.push(B.rock)});let d=zo();for(let C of f.values())for(let[O,B]of[[C.rock,d.rock],[C.grass,d.grass]]){if(!O.length)continue;let se=O.length===1?O[0]:Pe(O,!1);if(O.length>1)for(let he of O)he.dispose();se.computeBoundingSphere();let ie=new we(se,B);ie.castShadow=!0,ie.receiveShadow=!0,ie.matrixAutoUpdate=!1,u.add(ie)}s.add(u),Lr(u,ra({waterY:cs,tier:t}));let y=[],E=[],g=[],v=[],m=[],b=[];for(let C=0;C<a.w;C++)for(let O=0;O<a.h;O++)a.get(C,O)===Fe.SOLID&&!a.isSolid(C,O+1)&&a.get(C,O+1)!==Fe.ONEWAY&&b.push({tx:C,ty:O+1});let x={push(){}},H=new Set;for(let C of b){let O=C.tx+.5,B=C.ty,se=a.get(C.tx,C.ty)===Fe.SPIKE,ie=H.has(`${C.tx},${C.ty}`),he=se||ie||a.get(C.tx-1,C.ty)===Fe.SPIKE||a.get(C.tx+1,C.ty)===Fe.SPIKE,ne=se||ie?x:y,de=se?x:m,xe=he?x:E,k=he?x:g,P=he?x:v;if(i()<.9&&ne.push({x:O+(i()-.5)*.8,y:B,z:qo-.15-i()*.3,s:.8+i()*.6}),i()<.5&&ne.push({x:O+(i()-.5)*.8,y:B,z:ls+.4+i()*1.2,s:.9+i()*.6}),i()<.22&&xe.push({x:O+(i()-.5)*.8,y:B,z:ls+.4+i()*1.4,s:.9+i()*.5}),i()<.35&&k.push({x:O+(i()-.5)*.6,y:B,z:ls+.35+i()*.5,s:1+i()*.8}),i()<.12&&P.push({x:O+(i()-.5)*.6,y:B,z:ls+.25+i()*.3,s:1.1+i()*.9}),i()<.14&&!a.isSolid(C.tx,C.ty-2)){let Y={x:O+(i()-.5)*.5,y:C.ty-.15,z:qo+.12,len:1.2+i()*2.2};(h?.(Y.x,Y.y-Y.len,Y.y)?x:de).push(Y)}}let M=C=>(r&&C.traverse(O=>{O.castShadow=!1}),C),A=[D.flowerMagenta,D.flowerRed,D.flowerOrange,D.flowerWhite,D.flowerViolet];y.length&&s.add(Qs(y,Tn)),E.length&&s.add(M(Qs(E,C=>Sn(C,A)))),g.length&&s.add(M(Qs(g,Hn))),v.length&&s.add(M(Qs(v,zn))),m.length&&s.add(M(Qs(m,Ln,la,.2)));let F=a.w,z=await kr({scene:s,level:e,camera:o.camera.cam,tier:t,waterY:cs,renderer:o.renderer,focus:()=>o.camera.focus});n.push(...z.updaters),o.sunDir=z.sunDir,o.env=z;let L=z.sun,U=L.shadow.mapSize.x,G=Bc(L,z.sunDir,o,U);if(G(),n.push(G),!r){let C=kn({count:70,area:{x0:-16,x1:16,y0:0,y1:10,z0:-4,z1:4}});C.setPixelRatio(o.renderer.getPixelRatio()),n.push(()=>{C.points.position.x=o.camera.focus.x,C.points.position.y=o.camera.focus.y-4}),s.add(C.points);let O=Pn(4,{x0:4,x1:F-4,y0:2,y1:7,z0:-1.5,z1:1.5});s.add(O.group),n.push(B=>O.update(B))}let K=z.atmosphere;if(K){for(let C of l)C.yBottom===0&&K.addShoreBox?.(C.x0-.3,ls-.3,C.x1+.3,qo+.3);for(let C of Nc(e.def,o.assets,Oo))K.addShoreCircle?.(C.x,C.z,Math.max(C.rx,C.rz),0)}function te(C,O){let B=C.clone(),se=B.attributes.position,ie=O.clone().invert(),he=new j;B.userData={};for(let ne=0;ne<se.count;ne++)he.fromBufferAttribute(se,ne).applyMatrix4(O),he.z>.25&&he.y>.12&&(he.y=.12+(he.y-.12)*.42,he.applyMatrix4(ie),se.setXYZ(ne,he.x,he.y,he.z));return se.needsUpdate=!0,B.computeBoundingSphere(),B}if(o.assets?.has("rope_bridge_segment")){let C=[];for(let ie=0;ie<a.h;ie++)for(let he=0;he<a.w;he++)a.get(he,ie)===Fe.ONEWAY&&C.push(he,ie);let O=o.assets.clone("rope_bridge_segment");O.updateMatrixWorld(!0);let B=new qe,se=new Map;for(let ie=0;ie<C.length;ie+=2){let he=Math.floor(C[ie]/la),ne=se.get(he);ne||se.set(he,ne=[]),ne.push(C[ie],C[ie+1])}O.traverse(ie=>{if(!ie.isMesh||!C.length)return;let he=te(ie.geometry,ie.matrixWorld);for(let ne of se.values()){let de=new it(he,ie.material,ne.length/2);for(let xe=0;xe<ne.length;xe+=2)de.setMatrixAt(xe/2,B.makeTranslation(ne[xe]+.5,ne[xe+1]+.93,0).multiply(ie.matrixWorld));ie.customDepthMaterial&&(de.customDepthMaterial=ie.customDepthMaterial),de.castShadow=!0,de.receiveShadow=!0,de.computeBoundingSphere(),de.matrixAutoUpdate=!1,s.add(de)}})}if(o.assets&&e.def.props)for(let C of e.def.props){if(!o.assets.has(C.name)||r&&C.hi)continue;let O=o.assets.clone(C.name);O.position.set(C.x,C.y,C.z),O.scale.setScalar(C.s??1),O.rotation.y=C.ry??0,C.z<=(r?ls-1:-8)&&O.traverse(B=>{B.isMesh&&(B.castShadow=!1)}),s.add(O)}return{updaters:n,sun:L}}var Gt=Math.PI/180,ee=Object.freeze({handY:1.95,comOff:1,bodyMid:1.14,rMin:1.1,tipGrip:.1,grabR:.5,gripLo:1,gripHi:2.05,grabSettle:.1,regrabSame:.3,regrabHurt:.6,g:40,thetaMax:60,thetaEntryMax:75,pumpA:13,pumpStartW:.5,pumpDeadX:.2,dampPump:.1,dampIdle:.45,dampSettle:1.6,settleAfter:1.2,settleRamp:.6,climbUp:3.2,slideDown:5.5,climbRunMul:1.5,vertMaxX:.55,tipDropHold:.18,boostVx:1.2,boostVy:5.5,releaseVyMin:10.5,floorK:.55,floorFrom:.2,floorTo:.5,stickPick:.35,releaseGrace:.1,graceMinAmp:15,snapCoyote:.12,dropVxMul:.5,gpLockAfterDrop:.15,bumpRestitution:.35,dismountSpeed:3,dismountGap:.5,freeLenK:.6,freeDamp:2.2,swayDefault:3,swayPeriod:3.2,frayMin:.9,restoreAfter:1,restoreUncoil:.35,camAnchorLift:1,camRevealZoom:1.65,facingTau:1.5,facingFlip:.5,swingMax:60,periodMin:1.4,periodMax:3.2}),bt=(o,e,t)=>o<e?e:o>t?t:o,hs=(o,e,t)=>{let s=bt((t-o)/(e-o),0,1);return s*s*(3-2*s)};function us(o,e,t){let a=1-(.5*(e*t)**2+ee.g*t*(1-Math.cos(o)))/(ee.g*t);return a<=-1?Math.PI:Math.acos(bt(a,-1,1))}function Jo(o,e){return Math.sqrt(2*ee.g*e*(1-Math.cos(o)))}function ca(o,e,t){return Math.sqrt(Math.max(0,2*ee.g*(Math.cos(o)-Math.cos(e))/t))}function Gr(o,e,t,s){return us(e,o,t)>s?Math.sign(o)*ca(e,s,t):o}function Dr(o){return 2*Math.PI*Math.sqrt((o-ee.tipGrip+ee.comOff)/ee.g)}function Fr(o,e,t=1){let s=o.r+ee.comOff,a=o.w*s,i=o.amp,n=o.vb,r=Math.abs(e)>ee.pumpDeadX?Math.sign(e):0,c=r||o.facing,h,l=!1;o.sinceApex<=ee.releaseGrace*t&&i>=ee.graceMinAmp*Gt&&o.apexDir===c?(h=o.apexDir,l=!0):r&&Math.abs(a)<ee.stickPick*n?h=r:Math.abs(a)>.6?h=Math.sign(a):h=c;let u=!l&&Math.sign(a)===h?Math.abs(a):0,f=o.th*h/Math.max(i,.001);f>0&&(u=Math.max(u,ee.floorK*n*hs(ee.floorFrom,ee.floorTo,f)));let p=u*h*Math.cos(o.th)+ee.boostVx*h,d=Math.max(u*h*Math.sin(o.th)+ee.boostVy,ee.releaseVyMin),y=l||f>.75;return{vx:p,vy:d,d:h,top:y,perfect:y&&i>=.9*ee.thetaMax*Gt}}function ha(o,e,t,s,a,i,n,r){let c=(p,d,y,E,g,v)=>(y-p)*(v-d)-(E-d)*(g-p),h=c(o,e,t,s,a,i),l=c(o,e,t,s,n,r),u=c(a,i,n,r,o,e),f=c(a,i,n,r,t,s);return(h>0&&l<0||h<0&&l>0)&&(u>0&&f<0||u<0&&f>0)?0:Math.min(Xo(o,e,a,i,n,r),Xo(t,s,a,i,n,r),Xo(a,i,o,e,t,s),Xo(n,r,o,e,t,s))}function Xo(o,e,t,s,a,i){let n=a-t,r=i-s,c=n*n+r*r||1e-12,h=bt(((o-t)*n+(e-s)*r)/c,0,1);return Math.hypot(o-t-h*n,e-s-h*r)}var As=Object.freeze({fb:.35,hull:.7,K:49,C:4.2,drag:3,landK:.05,landHeavy:3,gpDunk:9,washZ:-.55,swept:1,enemySwept:.3,tipTime:.5,gAir:80,maxFall:23,plungePush:3,Kplunge:100,Cplunge:2.8,surfaceZ:-.4,popWindow:.4,popVel:22,restockDelay:1,restockDist:2.5,slideIn:.6,strandAfter:2,strandClear:12,maxRafts:10,wMin:3,wMax:6,riderIn:.04,riderTol:.08,enemyUp:.5,enemyDown:.05});function Br(o,e){if(!o||e.liana)return null;let t=o.reachAt(e.x);return!t||t.kind==="shallow"?null:e.y<t.deck-As.fb-As.swept?t:null}var X={width:.62,height:1.62,crouchHeight:1,walkMax:6.2,runMax:10.2,crouchMax:2.4,accelGround:44,accelRun:18,decelGround:38,skidDecel:64,skidMin:3,turnBoost:1.6,crouchDecel:13,accelAir:28,accelAirTurn:40,decelAir:7,gravityUp:36,gravityHoldApex:19,gravityCut:70,gravityDown:80,maxFall:23,jumpVel:17.4,runJumpBonus:1.3,apexThreshold:2.6,coyote:.1,buffer:.13,wallSlideMax:3.6,wallSlideAccel:22,wallGrabVy:-.6,wallProbe:.08,wallJumpProbe:.22,wallJumpVx:8.6,wallJumpVy:16.4,wallJumpMaxRise:8,wallLock:.15,wallStick:.1,wallReturn:.3,wallReturnMul:.3,wallCoyote:.12,gpHang:.2,gpSpeed:28,gpRecover:.14,gpRiseMax:3,gpBounce:17.5,stompBounce:12.5,stompBounceHeld:17,stompLateJump:.1,cornerNudge:.34,blockNudge:.12,ledgeAssist:.3,hurtInvuln:1.6,hurtKnock:7,hurtLock:.3},Qo=Object.freeze({vy:8,below:3,cols:4,rope:2,fade:.3}),ht=0,eo=1,fs=2,Zo=3,Oc=.3,to=class{constructor(e,t,s){this.game=e,this.x=t,this.y=s,this.px=t,this.py=s,this.vx=0,this.vy=0,this.h=X.height,this.facing=1,this.grounded=!1,this.onOneWay=!1,this.sinceGround=1,this.sincePress=1,this.coyoteT=0,this.bufferT=0,this.jumping=!1,this.launched=!1,this.jumpHeld=!1,this.wall=0,this.prevWall=0,this.wallContact=0,this.wallStickT=0,this.wallLockT=0,this.lastWallJumpDir=0,this.wallSlideT=0,this.wallClimbT=9,this.wallEmitted=!1,this.wallPushSide=0,this.wallPushT=9,this.skid=!1,this.skidEmitted=!1,this.crouch=!1,this.gp=ht,this.gpT=0,this.gpQueued=!1,this.dropT=0,this.bounceT=9,this.invulnT=0,this.hurtT=9,this.dead=!1,this.power=0,this.airT=0,this.lastGroundY=s,this.peakY=s,this.lastImpact=.5,this.stepAcc=0,this.onSpring=!1,this.liana=null,this.lianaCarry=!1,this.lastLiana=null,this.lastLianaT=9,this.lastLianaLock=0,this.lastLianaNeedExit=!1,this.lastLianaExited=!0,this.gpLockT=0,this.snapState=null,this.snapT=9,this.visTh=0,this.pvisTh=0,this.visW=0,this.lianaSnapX=0,this.lianaSnapY=0,this.lianaCatchT=-9,this.lianaLaunchT=9,this.lianaLaunchTop=!1,this.lianaDropT=9,this.doomT=-1,this.raft=null,this.carryVx=0,this.popT=9,this._anim={vx:0,vy:0,grounded:!0,runSpeed:X.runMax,wall:0,skid:!1,crouch:!1,groundPound:0,glide:!1,hurt:!1,pose:void 0,landImpact:.5,swingTh:0,liana:null,lianaLaunch:null,lianaDrop:-1},this._animLiana={th:0,w:0,vt:0,r:0,amp:0,pump:0,climb:!1,slide:!1,fray01:0,facing:1,catchT:0},this._animLaunch={t:0,top:!1}}get aabb(){let e=X.width/2;return{x0:this.x-e,x1:this.x+e,y0:this.y,y1:this.y+this.h}}get coyote(){return X.coyote*(this.game.diff?.coyoteMul??1)}get buffer(){return X.buffer*(this.game.diff?.bufferMul??1)}get groundPounding(){return this.gp!==ht}step(e,t){let s=this.game,a=s.map,i=s.events;if(this.px=this.x,this.py=this.y,this.pvisTh=this.visTh,this.frame=(this.frame||0)+1,this.dead)return;this.invulnT>0&&(this.invulnT-=e),this.hurtT+=e,this.bounceT+=e,this.wallClimbT+=e,this.wallPushT+=e,this.dropT>0&&(this.dropT-=e),this.gpLockT>0&&(this.gpLockT-=e),this.lastLianaT+=e,this.lianaLaunchT+=e,this.lianaDropT+=e,this.popT+=e;let n=t.axisX(),r=t.held("run"),c=t.held("down"),h=t.pressed("jump"),l=t.pressed("down");if(this.jumpHeld=t.held("jump"),this.liana){this.stepLiana(e,t,n,r,c,h);return}(this.visTh!==0||this.visW!==0)&&this.settleSwingTilt(e),this.snapState&&(this.snapT+=e,h&&this.snapT<=ee.snapCoyote*(s.diff?.coyoteMul??1)?(this.launchFromLiana(this.snapState,n,!0),h=!1):this.snapT>.5&&(this.snapState=null)),h?this.sincePress=0:this.sincePress+=e;let u=this.hurtT<X.hurtLock,f=!u&&Math.abs(n)>.2?Math.sign(n):0,p=c&&!u&&(t.lastDevice!=="touch"||Math.abs(n)<.55);this.grounded&&p&&this.gp===ht?this.setCrouch(!0):this.crouch&&(!p||!this.grounded)&&this.hasHeadroom(X.height)&&this.setCrouch(!1);let d=Math.abs(n)>.2?Math.min(1,Math.abs(n)*1.25):1,y=(this.crouch&&this.grounded?X.crouchMax:r||this.lianaCarry?X.runMax:X.walkMax)*d;if(this.skid=!1,this.gp!==ht)this.vx=ps(this.vx,0,60*e);else if(this.wallLockT>0)this.wallLockT-=e,f!==0&&f!==this.lastWallJumpDir&&(this.facing=f);else if(this.grounded)if(f!==0){if(Math.sign(this.vx)===-f&&Math.abs(this.vx)>X.skidMin&&!this.crouch)this.vx+=f*X.skidDecel*e,this.skid=!0,Math.sign(this.vx)!==-f&&(this.vx=f*X.turnBoost),this.skidEmitted||(i.emit(ve.SKID,{x:this.x,y:this.y,dir:f}),this.skidEmitted=!0);else if(Math.abs(this.vx)>y&&Math.sign(this.vx)===f)this.vx=ps(this.vx,f*y,(this.crouch?X.crouchDecel:X.decelGround*.5)*e),this.skidEmitted=!1;else{let L=Math.abs(this.vx)>X.walkMax?X.accelRun:X.accelGround;this.vx=ps(this.vx,f*y,L*e),this.skidEmitted=!1}this.facing=f}else this.vx=ps(this.vx,0,(this.crouch?X.crouchDecel:X.decelGround)*e),this.skidEmitted=!1;else if(f!==0){let L=Math.sign(this.vx)===-f,U=f===this.lastWallJumpDir&&this.wallClimbT<X.wallLock+X.wallReturn?X.wallReturnMul:1;L?this.vx+=f*X.accelAirTurn*U*e:Math.abs(this.vx)<y&&(this.vx=Math.min(Math.abs(this.vx)+X.accelAir*U*e,y)*f),this.facing=f}else this.vx=ps(this.vx,0,X.decelAir*e);this.vx=It(this.vx,-X.runMax*1.15,X.runMax*1.15);let E=!this.grounded;this.wallContact=0,E&&this.gp===ht&&(f!==0&&this.touchingWall(f,X.wallJumpProbe)?(this.wallContact=f,this.wallPushSide=f,this.wallPushT=0):this.prevWall&&this.touchingWall(this.prevWall,X.wallJumpProbe)?this.wallContact=this.prevWall:this.wallPushT<X.wallCoyote&&this.touchingWall(this.wallPushSide,X.wallJumpProbe)?this.wallContact=this.wallPushSide:this.wallClimbT<.8&&this.touchingWall(-this.lastWallJumpDir,X.wallJumpProbe)&&(this.wallContact=-this.lastWallJumpDir));let g=this.wall;this.wall=0,E&&this.gp===ht&&this.vy<.5&&!u&&(f!==0&&this.touchingWall(f,X.wallProbe)?this.wall=f:this.prevWall&&this.wallStickT>0&&this.touchingWall(this.prevWall,X.wallProbe)&&(this.wall=this.prevWall)),this.wall?(f===this.wall?this.wallStickT=X.wallStick:(this.wallStickT-=e,f===-this.wall&&(this.vx=0)),this.prevWall=this.wall,this.lianaCarry=!1,this.facing=-this.wall,g||(this.wallSlideT=0,this.vy<X.wallGrabVy&&(this.vy=Math.max(this.vy,-1.2))),this.wallSlideT+=e,this.vx*this.wall>0&&(this.vx=0),this.moveX(this.wall*(X.wallProbe+.01),s.map)):(this.wallStickT=0,this.wallSlideT=0,this.wallContact||(this.prevWall=0)),this.wall&&p&&(this.wall=0,this.wallStickT=0),this.wall&&this.vy<0&&!this.wallEmitted?(i.emit(ve.WALL_SLIDE,{x:this.x,y:this.y,dir:this.wall,active:!0}),this.wallEmitted=!0):(!this.wall||this.vy>=0)&&this.wallEmitted&&(i.emit(ve.WALL_SLIDE,{x:this.x,y:this.y,dir:0,active:!1}),this.wallEmitted=!1),this.grounded?(this.sinceGround=0,this.airT=0):(this.sinceGround+=e,this.airT+=e),this.grounded||this.wall?this.peakY=this.y:this.y>this.peakY&&(this.peakY=this.y),h&&(this.gp===eo||this.gp===fs)?this.popArm=!0:this.gp===ht&&(this.popArm=!1);let v=this.popArm&&this.gp===Zo&&this.raft&&this.popT<=As.popWindow*(this.game.diff?.bufferMul??1);(this.sincePress<=this.buffer||v)&&!u&&this.gp!==fs&&this.gp!==eo&&(this.grounded&&p&&this.onOneWay&&this.standingOnlyOnOneWay()?this.dropThrough():this.sinceGround<=this.coyote&&!this.jumping&&this.dropT<=0?this.groundJump():E&&(this.wall||this.wallContact&&this.vy<X.wallJumpMaxRise)&&this.wallJump(this.wall||this.wallContact)),h&&this.bounceT<X.stompLateJump&&this.vy>0&&this.vy<X.stompBounceHeld&&(this.vy=X.stompBounceHeld-(X.stompLateJump>0?this.bounceT*X.gravityUp:0),this.jumping=!0,this.sincePress=1),E&&this.gp===ht&&!u&&this.dropT<=0&&this.gpLockT<=0?(l&&!this.wall&&(this.gpQueued=!0),this.gpQueued&&(!c||this.wall)&&(this.gpQueued=!1),this.gpQueued&&this.vy<=X.gpRiseMax&&this.airT>.05&&this.startGroundPound()):this.grounded&&(this.gpQueued=!1);let b=X.maxFall;if(this.gp===eo)this.gpT+=e,this.vy=0,this.gpT>=X.gpHang&&(this.gp=fs,this.vy=-X.gpSpeed);else if(this.gp===fs)this.vy=-X.gpSpeed,b=X.gpSpeed;else if(this.gp===Zo)this.gpT+=e,this.gpT>=X.gpRecover&&(this.gp=ht),this.vy-=X.gravityDown*e;else{let L=this.launched&&this.jumpHeld&&Math.abs(this.vy)<X.apexThreshold,U;this.vy>0?U=this.jumping&&!this.jumpHeld?X.gravityCut:L?X.gravityHoldApex:X.gravityUp:U=L?X.gravityHoldApex:X.gravityDown,this.vy-=U*e,this.wall&&this.vy<0&&(b=X.wallSlideMax,this.vy<-b?this.vy=ps(this.vy,-b,90*e):this.vy=Math.max(this.vy,X.wallGrabVy-X.wallSlideAccel*this.wallSlideT))}this.vy<-b&&(this.vy=ps(this.vy,-b,120*e));let x=this.grounded,H=-this.vy,M=this.vx*e,A=this.vy*e,F=Math.max(1,Math.ceil(Math.max(Math.abs(M),Math.abs(A))/Oc));this.grounded=!1,this.onOneWay=!1;for(let L=0;L<F;L++)this.moveX(this.vx*e/F,a),this.moveY(this.vy*e/F,a);this.grounded&&!x&&this.onLand(H),this.grounded&&Math.abs(this.vx)>1&&(this.stepAcc+=Math.abs(this.vx)*e,this.stepAcc>1.35&&(this.stepAcc=0,i.emit(ve.STEP,{x:this.x,y:this.y,speed:Math.abs(this.vx)}))),this.carryVx&&this.applyCarry(e),!this.grounded&&s.lianas?.length&&this.tryGrabLiana(),this.resolveEnemies(),this.overlapsHazard(a)&&this.hurt(this.x-this.facing,"hazard");let z=s.diff;if(this.doomT>=0){this.doomT+=e,(this.doomT>=Qo.fade-1e-9||this.y<-6)&&this.die("pit");return}if(s.level?.def?.fallDoom&&!this.dead&&this.fallIsDoomed()){if(z?.pitRescue&&s.startRescue?.(this))return;this.doomT=0,i.emit(ve.DOOM,{x:this.x,y:this.y,vx:this.vx,vy:this.vy});return}if(!(z?.pitRescue&&this.y<z.pitRescueY&&!this.dead&&s.startRescue?.(this))&&(this.y<-6&&this.die("pit"),s.river&&!this.dead&&s.state==="play")){let L=Br(s.river,this);L&&this.swept(L)}}applyCarry(e){if(this.grounded||this.wall||this.liana){this.carryVx=0;return}let t=this.x,s=this.vx,a=this.carryVx*e;this.moveX(a,this.game.map),Math.abs(this.x-(t+a))>1e-6&&(this.carryVx=0,this.vx=s)}swept(e){let t=this.game;if(e.ashore&&t.startRescue?.(this,{to:{x:e.ashore[0],y:e.ashore[1]},free:!0})){t.events.emit(ve.RAFT,{x:this.x,y:this.y,w:0,id:"",phase:"ashore",toX:e.ashore[0],toY:e.ashore[1]});return}t.diff?.pitRescue&&t.startRescue?.(this)||this.die("water")}fallIsDoomed(){let e=this.game,t=e.map,s=Qo;if(this.grounded||this.liana||this.vy>=-s.vy||this.y>(e.safeGround?.y??this.y)-s.below)return!1;let a=Math.floor(this.x),i=Math.floor(this.y+1e-6)-1;for(let h=a-s.cols;h<=a+s.cols;h++)if(!(h<0||h>=t.w)){for(let l=Math.min(i,t.h-1);l>=0;l--)if((t.isSolid(h,l)||t.isOneWay(h,l))&&!t.isSolid(h,l+1))return!1}let n=this.x,r=this.y+ee.gripLo,c=this.y+ee.gripHi;for(let h of e.lianas??[]){if(h.dead||h.snapped||Math.abs(h.x-n)>h.len+s.rope+1)continue;let l=h.angleNow();if(ha(h.x,h.y,h.x+h.len*Math.sin(l),h.y-h.len*Math.cos(l),n,r,n,c)<=s.rope)return!1}return!0}onLand(e){let t=this.game.events;if(this.jumping=!1,this.launched=!1,this.lianaCarry=!1,this.lastLianaNeedExit=!1,this.lastGroundY=this.y,this.gp===fs)this.gp=Zo,this.gpT=0,t.emit(ve.GROUND_POUND,{x:this.x,y:this.y,phase:"land",impact:1}),this.lastImpact=1,t.emit(ve.LAND,{x:this.x,y:this.y,impact:1});else{let s=It((this.peakY-this.y-3.5)/5,0,1);this.lastImpact=s,t.emit(ve.LAND,{x:this.x,y:this.y,impact:s,fallSpeed:e})}this.sincePress<=this.buffer&&this.gp!==Zo&&(this.game.input.held("down")&&this.onOneWay&&this.standingOnlyOnOneWay()||this.groundJump())}groundJump(){if(this.raft&&this.popT<=As.popWindow*(this.game.diff?.bufferMul??1)){this.popT=9,this.spring(As.popVel,"pop");return}let e=Math.abs(this.vx),t=X.runJumpBonus*It((e-2)/(X.runMax-2),0,1);this.crouch&&this.hasHeadroom(X.height)&&this.setCrouch(!1),this.doJump(X.jumpVel+t,"ground")}wallJump(e){this.vx=-e*X.wallJumpVx,this.facing=-e,this.lastWallJumpDir=e,this.wallLockT=X.wallLock,this.wallStickT=0,this.wall=0,this.prevWall=0,this.wallClimbT=0,this.doJump(X.wallJumpVy,"wall"),this.jumping=!1}doJump(e,t){this.vy=e,this.jumping=!0,this.launched=!0,this.grounded=!1,this.sinceGround=9,this.sincePress=9,this.gp=ht,this.gpQueued=!1,this.game.events.emit(ve.JUMP,{x:this.x,y:this.y,kind:t})}dropThrough(){this.y-=.02,this.vy=Math.min(this.vy,-1.5),this.grounded=!1,this.onOneWay=!1,this.sinceGround=9,this.sincePress=9,this.dropT=.22,this.jumping=!1,this.launched=!1,this.crouch&&this.hasHeadroom(X.height)&&this.setCrouch(!1)}startGroundPound(){this.gp=eo,this.gpT=0,this.gpQueued=!1,this.vx=0,this.vy=0,this.jumping=!1,this.launched=!1,this.game.events.emit(ve.GROUND_POUND,{x:this.x,y:this.y,phase:"start"})}bounce(){if(this.gp===fs||this.gp===eo)this.gp=ht,this.vy=X.gpBounce,this.game.events.emit(ve.GROUND_POUND,{x:this.x,y:this.y,phase:"bounce"});else{let e=this.jumpHeld||this.sincePress<=this.buffer;this.vy=e?X.stompBounceHeld:X.stompBounce}this.jumping=!0,this.launched=!0,this.grounded=!1,this.sinceGround=9,this.sincePress=9,this.bounceT=0}spring(e=24,t="spring"){this.vy=e,this.jumping=!1,this.launched=!0,this.grounded=!1,this.sinceGround=9,this.gp=ht,this.gpQueued=!1,t==="pop"&&(this.sincePress=9),this.crouch&&this.hasHeadroom(X.height)&&this.setCrouch(!1),this.game.events.emit(ve.JUMP,{x:this.x,y:this.y,kind:t})}hurt(e=this.x-this.facing,t="enemy"){if(this.invulnT>0||this.dead)return;let s=this.game,a=s.diff??{};if(!a.invincible){if(this.power>0&&!a.oneHit){this.power=0,this.knockback(e,t);return}if(this.power=0,s.stats&&s.stats.hearts>1){s.loseHeart(),this.knockback(e,t);return}this.die(t)}}knockback(e,t="enemy"){this.liana&&this.leaveLiana("hurt"),this.lianaCarry=!1,this.carryVx=0,this.invulnT=X.hurtInvuln*(this.game.diff?.hurtInvulnMul??1),this.hurtT=0,this.gp=ht,this.gpQueued=!1,this.wall=0,this.wallLockT=0,this.vx=Math.sign(this.x-e||-this.facing)*X.hurtKnock,this.vy=9,this.jumping=!1,this.launched=!1,this.grounded=!1,this.sinceGround=9,this.game.events.emit(ve.HURT,{x:this.x,y:this.y,cause:t,hearts:this.game.stats?.hearts})}die(e){this.dead||(this.liana&&this.leaveLiana("death"),this.lianaCarry=!1,this.lastLiana=null,this.snapState=null,this.visTh=this.pvisTh=this.visW=0,this.carryVx=0,this.raft=null,this.dead=!0,this.vx=0,this.vy=0,this.gp=ht,this.crouch=!1,this.h=X.height,this.game.events.emit(ve.DIE,{x:this.x,y:this.y,cause:e}))}resetMotion(){this.liana&&this.leaveLiana("reset"),this.vx=this.vy=0,this.gp=ht,this.gpQueued=!1,this.wall=0,this.prevWall=0,this.wallLockT=0,this.wallStickT=0,this.wallClimbT=9,this.wallPushT=9,this.lastWallJumpDir=0,this.jumping=this.launched=!1,this.sinceGround=1,this.sincePress=1,this.dropT=0,this.hurtT=9,this.bounceT=9,this.crouch=!1,this.h=X.height,this.skid=!1,this.peakY=-1/0,this.lianaCarry=!1,this.lastLiana=null,this.lastLianaNeedExit=!1,this.snapState=null,this.gpLockT=0,this.visTh=this.pvisTh=this.visW=0,this.doomT=-1,this.carryVx=0,this.raft=null,this.popT=9}animState(e=!1,t=void 0){let s=this._anim;s.vx=this.vx,s.vy=this.vy,s.grounded=this.grounded,s.runSpeed=X.runMax,s.wall=this.wall&&this.vy<.5?this.wall:0,s.skid=this.skid,s.crouch=this.crouch&&this.grounded,s.groundPound=this.gp,s.glide=!1,s.hurt=e||this.hurtT<.25,s.pose=t,s.landImpact=this.lastImpact,s.swingTh=this.visTh;let a=this.liana;if(a){let i=this._animLiana,n=a.e,r=a.r+ee.comOff;i.th=a.th,i.w=a.w,i.vt=a.w*r,i.r=a.r,i.amp=a.amp,i.pump=a.pump,i.climb=a.climb,i.slide=a.slide,i.fray01=n.fray?Math.min(1,n.frayT/(n.fray*(this.game.diff?.frayMul??1))):0,i.facing=a.facing,i.catchT=a.t,s.liana=i}else s.liana=null;return this.lianaLaunchT<.35?(this._animLaunch.t=this.lianaLaunchT,this._animLaunch.top=this.lianaLaunchTop,s.lianaLaunch=this._animLaunch):s.lianaLaunch=null,s.lianaDrop=this.lianaDropT<.2?this.lianaDropT:-1,s}tryGrabLiana(){let e=this.game;if(this.grounded||this.dead||this.gp!==ht||this.hurtT<X.hurtLock||e.state!=="play"||this.doomT>=0)return!1;if(this.carryVx){let c=this.carryVx;this.vx+=c,this.carryVx=0;let h=this.tryGrabLiana();return h||(this.vx-=c,this.carryVx=c),h}let t=ee.grabR*(e.diff?.lianaGrabMul??1),s=this.x,a=this.y+ee.gripLo,i=this.y+ee.gripHi,n=null,r=1/0;for(let c of e.lianas){if(c.dead||Math.abs(c.x-s)>c.len+2)continue;let h=c.angleNow(),l=ha(c.x,c.y,c.x+c.len*Math.sin(h),c.y-c.len*Math.cos(h),s,a,s,i);if(c===this.lastLiana){let u=this.lastLianaT<this.lastLianaLock||this.lastLianaNeedExit&&!this.lastLianaExited;if(l>t&&(this.lastLianaExited=!0),u)continue}c.snapped||l>t||l>=r||(n=c,r=l)}return n?this.grabLiana(n):!1}grabLiana(e){let t=this.game,s=t.events,a=e.angleNow(),i=Math.sin(a),n=-Math.cos(a),r=It((this.x-e.x)*i+(this.y+ee.handY-e.y)*n,ee.rMin,e.len-ee.tipGrip);if(!this.bodyFreeAt(e,a,r))return!1;let c=r+ee.comOff,h=this.vx,l=this.vy,u=e.driven?e.angVelAt(t.t):Gr((h*Math.cos(a)+l*Math.sin(a))/c,a,c,ee.thetaEntryMax*Gt),f=e.driven?e.A:us(a,u,c),p=Math.abs(h)>1?Math.sign(h):this.facing;this.liana={e,r,th:a,w:u,t:0,amp:f,vb:e.driven?e.A*e.W*c:Jo(f,c),sinceApex:9,apexDir:0,idleT:0,tipDownT:0,facing:p,facingEMA:p,catchV:Math.hypot(h,l),pump:0,climb:!1,slide:!1,bumpT:9},this.grounded=!1,this.onOneWay=!1,this.sinceGround=9,this.sincePress=9,this.jumping=!1,this.launched=!1,this.lianaCarry=!1,this.gp=ht,this.gpQueued=!1,this.skid=!1,this.wallEmitted&&(s.emit(ve.WALL_SLIDE,{x:this.x,y:this.y,dir:0,active:!1}),this.wallEmitted=!1),this.wall=0,this.prevWall=0,this.wallContact=0,this.wallStickT=0,this.wallLockT=0,this.lastWallJumpDir=0,this.wallClimbT=9,this.setCrouch(!1),this.snapState=null,this.facing=p;let d=this.x,y=this.y;this.placeOnLiana(e,this.liana),this.lianaSnapX=d-this.x,this.lianaSnapY=y-this.y,this.lianaCatchT=t.t,this.setSwingVelocity(this.liana),this.visTh=a,this.visW=0,e.loaded=!0;let E=e.x+r*i,g=e.y+r*n;return s.emit(ve.LIANA,{x:this.x,y:this.y,phase:"grab",id:e.id,speed01:It(this.liana.catchV/14,0,1),hx:E,hy:g}),!0}stepLiana(e,t,s,a,i,n){let r=this.game,c=r.events,h=this.liana,l=h.e;h.t+=e,h.sinceApex+=e;let u=Math.abs(s)<ee.vertMaxX;if(n&&h.t>=ee.grabSettle){i&&u?this.dropFromLiana("jump"):this.launchFromLiana(h,s);return}let f=h.r>=l.len-ee.tipGrip-1e-9;if(i&&u&&f){if(h.tipDownT+=e,h.tipDownT>=ee.tipDropHold-1e-9){this.dropFromLiana("tip");return}}else h.tipDownT=0;let p=t.held("up");if(h.climb=!1,h.slide=!1,u&&p!==i){let H=It(h.r+(p?-ee.climbUp*(a?ee.climbRunMul:1):ee.slideDown)*e,ee.rMin,l.len-ee.tipGrip);H!==h.r&&this.bodyFreeAt(l,h.th,H)&&(l.driven||(h.w=Math.sign(h.w)*ca(h.th,us(h.th,h.w,h.r+ee.comOff),H+ee.comOff)),h.r=H,h.climb=p,h.slide=!p)}let d=h.climb||h.slide,y=h.r+ee.comOff,E=h.w,g=h.th,v=Math.abs(s)>ee.pumpDeadX&&!d?Math.sign(s):0;if(h.pump=v,h.idleT=v||d?0:h.idleT+e,l.driven)h.th=l.angleAt(r.t),h.w=l.angVelAt(r.t),h.amp=l.A,h.vb=l.A*l.W*y;else{let H=Math.min(1,1.25*Math.abs(s)),M=v?ee.dampPump:ee.dampIdle+(ee.dampSettle-ee.dampIdle)*It((h.idleT-ee.settleAfter)/ee.settleRamp,0,1),A=-(ee.g/y)*Math.sin(h.th)-M*h.w;v&&(v*h.w>=0||Math.abs(h.w)<ee.pumpStartW)&&us(h.th,h.w,y)<(l.pumpMax??ee.thetaMax)*Gt&&(A+=ee.pumpA*H*v/y),h.w+=A*e,h.th+=h.w*e,h.amp=us(h.th,h.w,y),h.vb=Jo(h.amp,y)}E&&Math.sign(h.w)!==Math.sign(E)&&(h.apexDir=Math.sign(E),h.sinceApex=0);let m=Math.abs(s)>ee.pumpDeadX?Math.sign(s):0;m&&(h.facingEMA+=(m-h.facingEMA)*(1-Math.exp(-e/ee.facingTau)),h.facingEMA*h.facing<-ee.facingFlip&&(h.facing=-h.facing)),this.facing=h.facing,h.bumpT+=e,this.placeOnLiana(l,h);let b=h.w*y;if(this.bodyFree()){if(i&&u&&Math.abs(b)<ee.dismountSpeed){let H=this.lianaFloor(ee.dismountGap,0);if(H!==null&&this.dismountLiana(H))return}}else{let H=this.lianaFloor(0,.6);if(H!==null&&Math.abs(b)<ee.dismountSpeed&&this.dismountLiana(H))return;if(h.th=g,this.placeOnLiana(l,h),l.driven){this.setSwingVelocity(h),this.dropFromLiana("bump",!1);return}h.w=-E*ee.bumpRestitution,h.amp=us(h.th,h.w,y),h.vb=Jo(h.amp,y),h.bumpT>=.25&&(h.bumpT=0,c.emit(ve.LIANA,{x:this.x,y:this.y,phase:"bump",id:l.id}))}this.setSwingVelocity(h),this.grounded=!1,this.visTh=h.th,this.visW=0,this.resolveEnemies(),this.overlapsHazard(r.map)&&this.hurt(this.x-this.facing,"hazard");let x=r.diff;x?.pitRescue&&this.y<x.pitRescueY&&!this.dead&&r.startRescue?.(this)||this.y<-6&&this.die("pit")}placeOnLiana(e,t){let s=t.r+ee.bodyMid;this.x=e.x+s*Math.sin(t.th),this.y=e.y-s*Math.cos(t.th)-X.height/2}setSwingVelocity(e){let t=e.w*(e.r+ee.bodyMid);this.vx=t*Math.cos(e.th),this.vy=t*Math.sin(e.th)}bodyFreeAt(e,t,s){let a=s+ee.bodyMid,i=e.x+a*Math.sin(t),n=e.y-a*Math.cos(t)-X.height/2,r=this.game.map,c=X.width/2,h=Math.floor(i-c+.001),l=Math.floor(i+c-.001);for(let u=Math.floor(n+.001);u<=Math.floor(n+X.height-.001);u++)for(let f=h;f<=l;f++)if(r.isSolid(f,u))return!1;return!0}lianaFloor(e,t){let s=this.game.map,a=X.width/2,i=Math.floor(this.x-a+.001),n=Math.floor(this.x+a-.001);for(let r=Math.floor(this.y+t-.001);r>=Math.floor(this.y-e);r--)for(let c=i;c<=n;c++){if(!s.isSolid(c,r))continue;let h=r+1;return h-this.y<=t+1e-9&&this.y-h<=e+1e-9?h:null}return null}leaveLiana(e){let t=this.liana;if(!t)return;let s=t.e;this.liana=null,s.loaded=!1,e!=="snap"&&s.onRelease?.(t.th,t.w),this.lastLiana=s,this.lastLianaT=0,this.lastLianaLock=e==="hurt"?ee.regrabHurt:ee.regrabSame,this.lastLianaNeedExit=e==="drop"||e==="dismount",this.lastLianaExited=!1,this.peakY=this.y,this.visW=0}launchFromLiana(e,t,s=!1){let a=this.game,i=a.events,n=e.e,r=Fr(e,t,a.diff?.coyoteMul??1);s?this.snapState=null:this.leaveLiana("launch"),this.vx=It(r.vx,-X.runMax*1.15,X.runMax*1.15),this.vy=r.vy,this.grounded=!1,this.jumping=!1,this.launched=!0,this.lianaCarry=!0,this.sinceGround=9,this.sincePress=9,this.peakY=this.y,this.facing=r.d,this.gp=ht,this.gpQueued=!1,this.lianaLaunchT=0,this.lianaLaunchTop=r.top,i.emit(ve.JUMP,{x:this.x,y:this.y,kind:"liana"}),i.emit(ve.LIANA,{x:this.x,y:this.y,phase:"launch",id:n?.id,top:r.top,perfect:r.perfect,speed:Math.hypot(r.vx,r.vy),d:r.d})}dropFromLiana(e,t=!0){let s=this.liana,a=s.e,i=s.w*(s.r+ee.comOff);this.leaveLiana("drop"),t?(this.vx=i*Math.cos(s.th)*ee.dropVxMul,this.vy=Math.min(i*Math.sin(s.th),0)):(this.vx*=ee.dropVxMul,this.vy=Math.min(this.vy,0)),this.grounded=!1,this.jumping=!1,this.launched=!1,this.lianaCarry=!1,this.sincePress=9,this.gpQueued=!1,this.gpLockT=ee.gpLockAfterDrop,this.lianaDropT=0,this.game.events.emit(ve.LIANA,{x:this.x,y:this.y,phase:e==="bump"?"bump":"drop",id:a.id,kind:e})}dismountLiana(e){let t=this.liana,s=t.e,a=this.y,i=t.w*(t.r+ee.comOff)*Math.cos(t.th);return this.y=e,this.bodyFree()?(this.leaveLiana("dismount"),this.vx=i,this.vy=0,this.grounded=!0,this.onOneWay=!1,this.jumping=!1,this.launched=!1,this.sincePress=9,this.visTh=0,this.visW=0,this.game.events.emit(ve.LIANA,{x:this.x,y:this.y,phase:"dismount",id:s.id}),this.peakY=this.y,this.onLand(0),!0):(this.y=a,!1)}onLianaSnap(e){let t=this.liana;if(!t||t.e!==e)return;let s=t.w*(t.r+ee.comOff);this.leaveLiana("snap"),this.snapState={...t},this.snapT=0,this.vx=It(s*Math.cos(t.th),-X.runMax*1.15,X.runMax*1.15),this.vy=s*Math.sin(t.th),this.grounded=!1,this.jumping=!1,this.launched=!1,this.lianaCarry=!1,this.sinceGround=9}settleSwingTilt(e){this.visW+=(-400*this.visTh-40*this.visW)*e,this.visTh+=this.visW*e,Math.abs(this.visTh)<1e-4&&Math.abs(this.visW)<.001&&(this.visTh=this.visW=0)}resolveEnemies(){let e=this.game.entities;for(let t=0;t<e.length;t++){let s=e[t];!s.isEnemy||s.dead||s.deadT>=0||this.dead||this.resolveEnemyContact(s)}}resolveEnemyContact(e){if(this.dead||e.dead||e.deadT>=0||e._stompF===this.frame)return null;let t=X.width/2,s=e.w/2,a=e.x-s,i=e.x+s,n=e.y,r=e.y+e.h;if(this.x+t+.16<a||this.x-t-.16>i||this.y>r+.04||this.y+this.h<n)return null;let c=this.vy<=0||this.gp===fs||this.py>this.y,h=r-Math.max(.3,e.h*.5);return!this.liana&&e.stompable!==!1&&c&&this.py>=h&&this.y<=r+.04?(this.y=Math.max(this.y,r),e._stompF=this.frame,this.game.stomp(e,this),"stomp"):e.harmless||this.invulnT>0?null:this.x+t-.08>a+.12&&this.x-t+.08<i-.12&&this.y<r-.12&&this.y+this.h-.1>n?(this.hurt(e.x,"enemy"),this.dead||this.moveX(e.x+Math.sign(this.x-e.x||1)*(s+t+.02)-this.x,this.game.map),"hurt"):null}setCrouch(e){e!==this.crouch&&(this.crouch=e,this.h=e?X.crouchHeight:X.height)}hasHeadroom(e){let t=this.game.map,s=X.width/2,a=Math.floor(this.x-s+.001),i=Math.floor(this.x+s-.001),n=Math.floor(this.y+.001),r=Math.floor(this.y+e-.001);for(let c=n;c<=r;c++)for(let h=a;h<=i;h++)if(t.isSolid(h,c))return!1;return!0}standingOnlyOnOneWay(){let e=this.game.map,t=X.width/2,s=Math.floor(this.y-.01),a=Math.floor(this.x-t+.001),i=Math.floor(this.x+t-.001),n=!1;for(let r=a;r<=i;r++){if(e.isSolid(r,s))return!1;e.isOneWay(r,s)&&(n=!0)}return n}touchingWall(e,t){if(!e)return!1;let s=X.width/2,a=e>0?this.x+s+t:this.x-s-t,i=Math.floor(a),n=Math.floor(this.y+.2),r=Math.floor(this.y+this.h-.2);for(let c=n;c<=r;c++)if(this.game.map.isSolid(i,c))return!0;return!1}moveX(e,t){if(e===0)return;let s=X.width/2;this.x+=e;let a=Math.floor(e>0?this.x+s:this.x-s),i=Math.floor(this.y+.001),n=Math.floor(this.y+this.h-.001),r=-1,c=!0;for(let h=i;h<=n;h++)t.isSolid(a,h)&&(r<0&&(r=h),h!==i&&(c=!1));if(!(r<0)){if(c&&r===i&&i+1-this.y<=X.ledgeAssist&&this.vy<=1&&!this.grounded){let h=this.y;if(this.y=i+1,this.hasHeadroom(this.h)&&this.hasHeadroomAt(a,this.y)){this.vy>0&&(this.vy=0);return}this.y=h}this.x=e>0?a-s-1e-4:a+1+s+1e-4,this.vx=0}}hasHeadroomAt(e,t){let s=this.game.map;for(let a=Math.floor(t+.001);a<=Math.floor(t+this.h-.001);a++)if(s.isSolid(e,a))return!1;return!0}moveY(e,t){let s=X.width/2,a=this.y,i=Math.floor(this.x-s+.001),n=Math.floor(this.x+s-.001);if(e<0){this.y+=e;let r=Math.floor(this.y),c=!1,h=!0;for(let l=i;l<=n;l++)t.isSolid(l,r)?(c=!0,h=!1):t.isOneWay(l,r)&&a>=r+1-.001&&this.dropT<=0&&(c=!0);c&&(this.y=r+1,this.vy=0,this.grounded=!0,this.onOneWay=h)}else if(e>0){this.y+=e;let r=Math.floor(this.y+this.h),c=t.isSolid(i,r),h=n!==i&&t.isSolid(n,r);if(!c&&!h)return;if(i!==n&&c!==h){let f=c?i:n,p=c?i+1-(this.x-s):this.x+s-n,d=t.get(f,r)===Fe.BLOCK?X.blockNudge:X.cornerNudge;if(p<d){let y=this.x;if(this.x+=c?p+.001:-(p+.001),this.bodyFree())return;this.x=y}}this.y=r-this.h-1e-4,this.vy=0;let l=Math.floor(this.x),u=l===i&&c||l===n&&h?l:c?i:n;this.game.onHeadBump?.(u,r,this)}else{let r=Math.floor(this.y-.01);for(let c=i;c<=n;c++){if(t.isSolid(c,r)){this.grounded=!0,this.onOneWay=!1;break}t.isOneWay(c,r)&&Math.abs(this.y-(r+1))<.01&&this.dropT<=0&&(this.grounded=!0,this.onOneWay=!0)}}}bodyFree(){let e=this.game.map,t=X.width/2,s=Math.floor(this.x-t+.001),a=Math.floor(this.x+t-.001),i=Math.floor(this.y+.001),n=Math.floor(this.y+this.h-.001);for(let r=i;r<=n;r++)for(let c=s;c<=a;c++)if(e.isSolid(c,r))return!1;return!0}overlapsHazard(e){let t=X.width/2;for(let s=Math.floor(this.y+.05);s<=Math.floor(this.y+this.h-.05);s++)for(let a=Math.floor(this.x-t+.1);a<=Math.floor(this.x+t-.1);a++)if(e.isHazard(a,s))return!0;return!1}};function ps(o,e,t){return o<e?Math.min(o+t,e):Math.max(o-t,e)}function It(o,e,t){return o<e?e:o>t?t:o}var fa=33,ds=Math.tan(Ee.degToRad(fa/2)),Uc=Ee.degToRad(fa/2),Ic=ee.releaseVyMin*ee.releaseVyMin/(2*X.gravityUp)+.4,Wr=10,Vc=11.5,jc=38,ua=.28,Yc=6.3,Nr=new j,Kc=10,Or=1.35,$c=8,qc=11,Xc=2.4,Jc=.045,Ur=.3,Zc=-.15,Qc=4.2+X.height+.5;function so(o,e,t,s,a,i,n){if(n<=0)return o;let r=2/a,c=r*n,h=1/(1+c+.48*c*c+.235*c*c*c),l=o-e,u=i*a;l=Math.max(-u,Math.min(u,l));let f=o-l,p=(t[s]+r*l)*n;t[s]=(t[s]-r*p)*h;let d=f+(l+p)*h;return e-o>0==d>e&&(d=e,t[s]=(d-e)/n),d}var ei=class{constructor(e){this.cam=new sn(fa,e,1,700),this.focus=new j,this.look=0,this.lookDir=1,this.dirHold=0,this.vel={look:0,y:0,zoom:0},this.zoom=1,this.zoomT=1,this.revealY=1/0,this.lip=null,this.baseY=0,this.trauma=0,this.dist=16.5,this.halfH=5,this.halfW=8,this.t=0,this.bands={top:0,bottom:0},this.feetF=ua,this.hMin=Vc,this.lookMul=1,this.pose0={p:new j,l:new j,r:0},this.pose1={p:new j,l:new j,r:0},this.manual=!1,this.setAspect(e)}setBands({top:e=0,bottom:t=0}={}){return e=Math.max(0,Math.min(.3,+e||0)),t=Math.max(0,Math.min(.4,+t||0)),Math.abs(e-this.bands.top)<.001&&Math.abs(t-this.bands.bottom)<.001?!1:(this.bands={top:e,bottom:t},this.setAspect(this.cam.aspect),!0)}setAspect(e){this.cam.aspect=e;let{top:t,bottom:s}=this.bands;this.feetF=s>0?Math.max(ua,s+.08):ua;let i=(s>0?Math.max(Wr,Yc/Math.max(.4,1-t-this.feetF)):Wr)/(2*ds),n=this.hMin/(2*ds*e);this.dist0=Math.min(jc,Math.max(i,n)),this.applyZoom(),this.cam.updateProjectionMatrix()}applyZoom(){this.dist=this.zoom===1?this.dist0:this.dist0*this.zoom,this.halfH=ds*this.dist,this.halfW=this.halfH*this.cam.aspect}shake(e){this.trauma=Math.min(1,this.trauma+e)}snap(e,t){this.revealY=1/0,this.lip=null,(this.zoom!==1||this.zoomT!==1)&&(this.zoom=this.zoomT=1,this.vel.zoom=0,this.applyZoom()),this.lookDir=e.facing||1,this.dirHold=0,this.look=this.targetLook(e),this.vel.look=0,this.vel.y=0,this.baseY=e.y,this.focus.set(e.x+this.look,e.y+this.frameOffset(),0),this.update(0,e,t)}frameOffset(){return this.bands.bottom>0?this.halfH*(1-2*this.feetF)-.6:this.halfH*.44}feetFirstBase(e,t){let s=e.y-t-ee.handY,a=this.bands.bottom>0?this.feetF:.23,i=Math.max(.05,this.bands.top),n=e.y+1-2*ds*this.dist0*(1-i-a);return s+Math.min(Math.max(n-s,0),ee.camAnchorLift)}frameOffsetAt(e){let t=ds*this.dist0*e;return this.bands.bottom>0?t*(1-2*this.feetF)-.6:t*.44}edgeY(e,t,s){let a=this.dist0*t,i=Math.atan2(1.6,a);return e+2.2+s*a*Math.tan(Uc-s*i)}revealFor(e,t,s,a,i,n){let r=i?.map;if(!r)return null;a=a||1;for(let u of n??[])if(u!==e&&!u.snapped&&(u.x-e.x)*a>=3&&(u.x-e.x)*a<=10.5)return null;let c=e.y-t-ee.handY,h=null;for(let u=5;u<=10;u++){let f=Math.floor(e.x+a*u);for(let p=Math.min(r.h-1,Math.floor(c+2));p>=0;p--)if((r.isSolid(f,p)||r.isOneWay(f,p))&&!r.isSolid(f,p+1)){(h===null||p+1>h)&&(h=p+1);break}}if(h===null)return null;let l=e.y-(t+ee.bodyMid)*Math.cos(Math.max(s,30*Math.PI/180))+X.height/2;return{land:h,top:h>=c-6?l+Ic+.8:l+.3}}applyReveal(e,t){if(!e||e.land>=this.edgeY(t+this.frameOffsetAt(1),1,-1))return;let s=e.land-.3,a=n=>this.edgeY(0,n,1)-this.edgeY(0,n,-1),i=1;for(;i<ee.camRevealZoom&&a(i)<e.top-s;)i=Math.min(ee.camRevealZoom,i+.01);this.zoomT=i,this.revealY=a(i)>=e.top-s?s-this.edgeY(0,i,-1):e.top-this.edgeY(0,i,1)}lipFor(e){let t=e.game,s=t?.river;if(!s?.lips.length)return null;let a=e.raft;if(a){let i=a.reach;if(a.state==="fall"||a.state==="plunge")return s.lips.find(r=>r.lower===i)??this.lip;let n=i?.lip;return n&&(a.state==="tip"||n.x-e.x<=Kc&&n.x-e.x>=-1)?n:a.state==="float"&&this.lip&&this.lip.lower===i&&a.z<0?this.lip:null}return!e.grounded&&(e.carryVx||this.lip)&&!e.liana?this.lip:null}applyLip(e){let t={land:e.lower.deck-.7,top:e.upper.deck+Qc},s=t.land-.3,a=n=>this.edgeY(0,n,1)-this.edgeY(0,n,-1),i=1;for(;i<Or&&a(i)<t.top-s;)i=Math.min(Or,i+.01);this.zoomT=i,this.revealY=a(i)>=t.top-s?s-this.edgeY(0,i,-1):t.top-this.edgeY(0,i,1)}arenaFrame(e,t){let s=e.cfg,a=s.door[0],i=s.floor[1]+3,n=e.F,r=(a+i)/2,c=this.bands.bottom>0?1.35:2.4,h=(i-a)/2/(ds*this.dist0*this.cam.aspect),l=Math.min(c,Math.max(1,h));e.state==="trans23"&&(l=Math.min(c*1.1,l*1.1));let u=ds*this.dist0*l*this.cam.aspect,f=u>=(i-a)/2-.01,p=f||e.state==="trans23"?r:Math.max(a+u-.5,Math.min(i-u+.5,t.x));e.phase===3&&/^(lean|vuln3|hit3|ungrip|unhit3)$/.test(e.state)&&(p+=(e.gside||1)<0?-Ur:Zc);let d=this.bands.bottom>0?1.9:1.6,y=n+d;return e.state==="intro"?y=n+2+d*.5:e.state==="trans23"?y=n-1:e.phase===2?y=n+.5+d:e.phase===3&&(t.y<n+7.5?y=n+1:t.grounded?y=t.y+d:y=Math.max(n+1,this.baseY,t.wall||t.wallClimbT<.5?t.y+.9:t.y-3.4)),{x:p,baseY:y,zoom:l,fit:f}}touchAhead(e,t){let s=t?.map;if(!s||e.raft)return 0;let a=this.edgeY(0,this.zoom,1)-this.edgeY(0,this.zoom,-1),i=Math.max(.05,this.bands.top),n=this.bands.bottom,r=(this.feetF-n)*a-.3,c=(1-i-this.feetF)*a,h=Math.max(0,(this.feetF-n-.02)*a),l=this.lookDir||1,u=e.y,f=Math.floor(u+.01),p=(g,v,m)=>{for(let b=v;b>=m;b--)if((s.isSolid(g,b)||s.isOneWay(g,b))&&!s.isSolid(g,b+1)&&!s.isSolid(g,b+2))return b+1;return null},d=$c+Math.min(6,Math.floor(Math.abs(e.vx)*.6)),y=null,E=!1;for(let g=1;g<=Math.max(qc,d);g++){let v=Math.floor(e.x)+l*g;if(v<0||v>=s.w)break;let m=p(v,f+6,f+3);if(m!==null&&m-u>=3.5){if(y!==null)break;return Math.max(0,Math.min(h,m+1-u-c))}let b=!0;for(let H=f;H<=f+6&&b;H++)b=s.isSolid(v,H);if(b)break;if(E||y!==null||g>d)continue;if(s.isSolid(v,f)||s.isSolid(v,f+1)){E=!0;continue}let x=p(v,f+2,f-5);if(x!==null){if(x>u+.5){E=!0;continue}u-x>=1.2&&u-x<=4.5&&(y=x)}}return y===null?0:-Math.max(0,Math.min(Xc,u-y-r))}targetLook(e){let t=Math.min(1,Math.abs(e.vx)/10.2),s=Math.min(this.halfW*.16*this.lookMul,2.2),a=Math.min(this.halfW*.14*this.lookMul,2);return this.lookDir*(s+a*t)}update(e,t,s){if(this.t+=e,!t.dead&&!(t.doomT>=0)){let l,u,f=t.game?.boss?.arena?t.game.boss:null;if(f){let m=this.arenaFrame(f,t);this.revealY=1/0,this.zoomT=m.zoom,this.look=so(this.look,0,this.vel,"look",.55,4.5,e),this.focus.x+=(m.x-this.focus.x)*(1-Math.exp(-(m.fit?3:8)*e)),this.baseY=m.baseY,l=.3,u=18}else if(t.liana){let m=t.liana,b=m.e;this.lookDir=m.facing,this.dirHold=0;let x=Math.min(this.halfW*.16*this.lookMul,2.2),H=Math.min(this.halfW*.14*this.lookMul,2);this.look=so(this.look,this.lookDir*(x+H*.6),this.vel,"look",.55,4.5,e);let M=b.x+.35*(t.x-b.x)+this.look;this.focus.x+=(M-this.focus.x)*(1-Math.exp(-4*e)),this.baseY=this.feetFirstBase(b,m.r),this.revealY=1/0,this.zoomT=1,this.applyReveal(this.revealFor(b,m.r,m.amp,m.facing,s,t.game?.lianas),this.baseY),l=.35,u=18}else{let m=Math.abs(t.vx)>1.2?Math.sign(t.vx):0;m&&m!==this.lookDir?(this.dirHold+=e*(Math.abs(t.vx)>7?2:1),this.dirHold>.28&&(this.lookDir=m,this.dirHold=0)):this.dirHold=Math.max(0,this.dirHold-e*2),this.lip=this.lipFor(t);let b=t.game?.frameHook?.(this,t)??null,x=this.lip?0:b?.look?Math.max(b.look[0],Math.min(b.look[1],this.targetLook(t))):this.targetLook(t);this.look=so(this.look,x,this.vel,"look",this.lip?.4:.55,4.5,e);let H=b?.x??t.x+this.look;this.focus.x+=(H-this.focus.x)*(1-Math.exp(-10*e));let M=t.wall||t.wallClimbT<.5,A=t.grounded&&this.bands.bottom>0?this.touchAhead(t,s):0;t.grounded?this.baseY=t.y+A:M?this.baseY=Math.max(this.baseY,t.y+.9):t.y>this.baseY+3.4?this.baseY=t.y-3.4:t.y<this.baseY-.8&&(this.baseY=t.y+.8),b?.baseY!=null&&(this.baseY=b.baseY);let F=!t.grounded&&t.vy<-10;if(l=F?.12:M?.16:t.grounded?A<-.2&&Math.abs(t.vx)>3?.15:.28:.4,u=F||M?40:18,this.lip)this.revealY=1/0,this.applyLip(this.lip);else if(t.grounded||t.wall||b?.zoom)this.zoomT=b?.zoom??1,this.revealY=1/0;else if(t.lianaCarry&&this.revealY===1/0){let z=null;for(let L of t.game?.lianas??[])!L.snapped&&L!==t.lastLiana&&(L.x-t.x)*this.lookDir>.5&&(L.x-t.x)*this.lookDir<=10.5&&(!z||(L.x-t.x)*this.lookDir<(z.x-t.x)*this.lookDir)&&(z=L);if(z){let L=this.revealFor(z,ee.rMin,ee.thetaEntryMax*Math.PI/180,this.lookDir,s,t.game.lianas);L&&(L.top=Math.max(L.top,t.y+(t.vy>0?t.vy*t.vy/(2*X.gravityUp)+.3:0)+X.height+.3)),this.applyReveal(L,this.feetFirstBase(z,ee.rMin))}}}this.revealY<1/0&&(l=Math.min(l,.22)),this.zoom!==this.zoomT&&(this.zoom=so(this.zoom,this.zoomT,this.vel,"zoom",.2,3,e),Math.abs(this.zoom-this.zoomT)<1e-4&&(this.zoom=this.zoomT,this.vel.zoom=0),this.applyZoom());let p=t.liana&&this.revealY<1/0?this.revealY:Math.min(this.baseY+this.frameOffset(),this.revealY);this.focus.y=so(this.focus.y,p,this.vel,"y",l,u,e);let d=this.revealY<1/0?.02:Math.max(.05,this.bands.top),y=Math.max(.1,this.bands.bottom+.02),E=this.bands.bottom>0?.6:0,g=t.y+1.4-this.halfH*(1-2*d),v=t.y+this.halfH*(1-2*y)-E;f&&this.bands.bottom>0&&f.phase<=2&&f.state!=="trans23"&&(v=Math.max(g,Math.min(v,f.F+this.halfH*(1-2*(this.bands.bottom+Jc))-E))),this.focus.y<g&&(this.focus.y=g,this.vel.y=Math.max(0,this.vel.y)),this.focus.y>v&&(this.focus.y=v,this.vel.y=Math.min(0,this.vel.y))}if(s){let l=s.width??0,u=t.game?.boss?.arena&&t.game.boss.phase===3?Ur:0,f=this.halfW-.5-u,p=Math.max(f,l-this.halfW+.5+u);this.focus.x=Ee.clamp(this.focus.x,f,p);let d=this.halfH-.6-1.2,y=Math.max(d,(s.height??18)+3-this.halfH);this.focus.y=Ee.clamp(this.focus.y,d,y)}this.trauma=Math.max(0,this.trauma-e*1.6);let a=this.trauma*this.trauma,i=this.t,n=a*.45*(Math.sin(i*47.3)*.7+Math.sin(i*83.1+.7)*.3),r=a*.35*(Math.sin(i*41.7+1.3)*.7+Math.sin(i*71.9)*.3),c=this.pose0,h=this.pose1;c.p.copy(h.p),c.l.copy(h.l),c.r=h.r,h.p.set(this.focus.x+n,this.focus.y+2.2+r,this.dist),h.l.set(this.focus.x+n*.5,this.focus.y+.6+r*.5,0),h.r=a*.012*Math.sin(i*37),e<=0&&(c.p.copy(h.p),c.l.copy(h.l),c.r=h.r),this.interpolate(1)}interpolate(e){if(this.manual)return;let t=this.pose0,s=this.pose1;this.cam.position.lerpVectors(t.p,s.p,e),Nr.lerpVectors(t.l,s.l,e),this.cam.lookAt(Nr),this.cam.rotation.z+=t.r+(s.r-t.r)*e}};var ti=null,pa=null;function eh(){if(ti)return{geo:ti,mats:pa};let o=[],e=.36,t=.09,s=[[0,t*.55],[.12,t*.55],[.15,t*.35],[.24,t*.32],[.27,t*.5],[.31,t*.62],[e,t*.45],[e+.02,0],[e,-t*.45],[.31,-t*.62],[.27,-t*.5],[.24,-t*.32],[.15,-t*.35],[.12,-t*.55],[0,-t*.55]];for(let[h,l]of s.slice().reverse())o.push(new Ge(h,l));let a=new Qa(o,20);a.rotateX(Math.PI/2);let i=new Wt,n=5;for(let h=0;h<=n*2;h++){let l=h/(n*2)*Math.PI*2+Math.PI/2,u=h%2===0?.13:.065,f=Math.cos(l)*u,p=Math.sin(l)*u;h===0?i.moveTo(f,p):i.lineTo(f,p)}let r=new Eo(i,{depth:.012,bevelEnabled:!0,bevelThickness:.012,bevelSize:.012,bevelSegments:1});r.translate(0,0,t*.52);let c=r.clone();return c.rotateY(Math.PI),ti={body:a,emblem:r,emblem2:c},pa={gold:We({color:D.gold,rim:1.1,rimColor:16775104,spec:.7,softSpec:!0,emissive:7027200,emissiveIntensity:.25}),emblem:We({color:D.goldLight,rim:1,spec:.75,softSpec:!0,emissive:8015872,emissiveIntensity:.3})},{geo:ti,mats:pa}}var oo=null;function th(){if(oo)return oo;let{geo:o}=eh(),e=new V(D.gold),t=new V(D.goldLight),s=(a,i)=>{let n=a.index?a.toNonIndexed():a.clone();for(let c of Object.keys(n.attributes))c!=="position"&&c!=="normal"&&n.deleteAttribute(c);let r=new Float32Array(n.attributes.position.count*3);for(let c=0;c<r.length;c+=3)r[c]=i.r,r[c+1]=i.g,r[c+2]=i.b;return n.setAttribute("color",new Me(r,3)),n};return oo=Pe([s(o.body,e),s(o.emblem,t),s(o.emblem2,t)],!1),oo.userData.persistent=!0,oo}function sh(o,e){return new ze({uniforms:{uColor:{value:new V(o)},uThickness:{value:e}},vertexShader:`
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
      }`,side:bs,polygonOffset:!0,polygonOffsetFactor:2,polygonOffsetUnits:4})}var Ir=new qe,Vr=new st,oh=new j,ih=new j,ah=new j(0,1,0),ao=class o{constructor({shadows:e=!0,capacity:t=256}={}){this.coins=[],this.capacity=t,this.scale=1;let s=th(),a=We({vertexColors:!0,rim:1.1,rimColor:16775104,spec:.7,softSpec:!0,emissive:7027200,emissiveIntensity:.28});this.mesh=new it(s,a,t),this.hull=new it(s,sh(8010240,.012),t),this.hull.instanceMatrix=this.mesh.instanceMatrix,this.hull.userData.isOutline=!0;for(let i of[this.mesh,this.hull])i.count=0,i.frustumCulled=!1,i.matrixAutoUpdate=!1,i.instanceMatrix.setUsage(Bt);this.mesh.castShadow=e,this.mesh.receiveShadow=!1,this.hull.castShadow=!1,this.mesh.name="coins",this.hull.name="coins-outline",this.group=new Be,this.group.name="coinBatch",this.group.add(this.mesh,this.hull)}add(e){this.coins.length<this.capacity&&this.coins.push(e)}update(e=-1/0,t=1/0){let s=this.mesh.instanceMatrix.array,a=o._pose,i=0,n=0;for(let r=0;r<this.coins.length;r++){let c=this.coins[r];if(c.dead){if(c.transient)continue;this.coins[n++]=c;continue}this.coins[n++]=c,c.pose(a),!(a.x<e||a.x>t)&&(Vr.setFromAxisAngle(ah,a.rot),Ir.compose(oh.set(a.x,a.y,a.z),Vr,ih.setScalar(a.s*this.scale)),Ir.toArray(s,i*16),i++)}return this.coins.length=n,this.mesh.count=this.hull.count=i,this.mesh.instanceMatrix.needsUpdate=!0,i}};ao._pose={x:0,y:0,z:0,rot:0,s:1};var io=null;function nh(){if(io)return io;let o=document.createElement("canvas");o.width=o.height=128;let e=o.getContext("2d"),t=e.createRadialGradient(64,64,4,64,64,62);return t.addColorStop(0,"rgba(40,20,70,0.55)"),t.addColorStop(.6,"rgba(40,20,70,0.35)"),t.addColorStop(1,"rgba(40,20,70,0)"),e.fillStyle=t,e.fillRect(0,0,128,128),io=new Ns(o),io.colorSpace=ts,io}function jr(o=.9){let e=new we(new Je(o,o),new dt({map:nh(),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}));return e.rotation.x=-Math.PI/2,e.renderOrder=2,e}var rh=new qe,lh=new st,ch=new vt,hh=new j,uh=new j,si=new V;function Ce(o,e,{p:t=[0,0,0],r:s=[0,0,0],s:a=[1,1,1]}={}){let i=o.index?o.toNonIndexed():o;for(let c of Object.keys(i.attributes))c!=="position"&&c!=="normal"&&i.deleteAttribute(c);i.applyMatrix4(rh.compose(hh.set(...t),lh.setFromEuler(ch.set(...s)),uh.set(...a)));let n=i.attributes.position.count,r=new Float32Array(n*3);si.set(e);for(let c=0;c<n;c++)r[c*3]=si.r,r[c*3+1]=si.g,r[c*3+2]=si.b;return i.setAttribute("color",new Me(r,3)),i}function ii(o){let e=Pe(o,!1);return e.computeBoundingSphere(),e.userData.persistent=!0,e}var fh=null,ph=()=>fh??=We({vertexColors:!0,rim:.6,spec:.2}),da=new Map;function dh(o){if(da.has(o))return da.get(o);let e=o==="fly",t=e?256:160,s=e?160:224,a=document.createElement("canvas");a.width=t,a.height=s;let i=a.getContext("2d");i.beginPath(),e?(i.moveTo(0,0),i.lineTo(t,0),i.lineTo(t*.8,s/2),i.lineTo(t,s),i.lineTo(0,s)):(i.moveTo(0,0),i.lineTo(t,0),i.lineTo(t,s),i.lineTo(t/2,s*.8),i.lineTo(0,s)),i.closePath(),i.save(),i.clip();let n=e?s*.5:s*.46,r=i.createLinearGradient(0,0,0,n);r.addColorStop(0,"#2fc596"),r.addColorStop(1,"#148a64"),i.fillStyle=r,i.fillRect(0,0,t,n),r=i.createLinearGradient(0,n,0,s),r.addColorStop(0,"#e82a36"),r.addColorStop(1,"#9e1220"),i.fillStyle=r,i.fillRect(0,n,t,s-n),i.fillStyle="#ffc21a",i.fillRect(0,n-5,t,10),i.strokeStyle="#ffd35a",i.lineWidth=5,i.setLineDash([10,7]),i.strokeRect(9,9,t-18,s-18),i.setLineDash([]);let c=e?t*.4:t/2,h=n,l=Math.min(t,s)*.2;i.fillStyle="#6a3a00",i.beginPath();for(let f=0;f<24;f++){let p=f/24*Math.PI*2,d=f%2?l*1.28:l*1.62;i.lineTo(c+Math.cos(p)*d,h+Math.sin(p)*d)}i.closePath(),i.fill(),i.fillStyle="#ffc21a",i.beginPath();for(let f=0;f<24;f++){let p=f/24*Math.PI*2,d=f%2?l*1.18:l*1.5;i.lineTo(c+Math.cos(p)*d,h+Math.sin(p)*d)}i.closePath(),i.fill(),i.fillStyle="#6a3a00",i.beginPath(),i.arc(c,h,l*1.02,0,Math.PI*2),i.fill(),i.fillStyle="#fff07a",i.beginPath(),i.arc(c,h,l*.9,0,Math.PI*2),i.fill(),i.fillStyle="#ffc21a",i.beginPath(),i.arc(c,h,l*.55,0,Math.PI*2),i.fill(),i.restore();let u=new Ns(a);return u.colorSpace=ts,u.anisotropy=4,u.userData.persistent=!0,da.set(o,u),u}function Kr({mode:o="fly",w:e=1.1,h:t=.72,active:s=1,amp:a=.11,speed:i=4.2,sat:n=1,val:r=1,dye:c=null}={}){let h=o==="fly",l=new Je(e,t,h?10:5,h?4:8);l.translate(h?e/2:0,h?0:-t/2,0);let u={value:s},f={value:new Ge(n,r)},p={value:c?1:0},d={value:new V(c?.red??16777215)},y={value:new V(c?.green??16777215)},E=We({map:dh(o),rim:.8,spec:.05,side:Qe});E.alphaTest=.5;let g=E.onBeforeCompile;E.onBeforeCompile=m=>{g(m),Object.assign(m.uniforms,{uTime:Le.uTime,uAct:u,uGrade:f,uDye:p,uDyeR:d,uDyeG:y,uLen:{value:h?e:t},uAmp:{value:a},uSpd:{value:i}}),m.vertexShader=m.vertexShader.replace("#include <common>",`#include <common>
uniform float uTime; uniform float uLen; uniform float uAmp; uniform float uSpd;`).replace("#include <begin_vertex>",`#include <begin_vertex>
  {
    float along = ${h?"transformed.x":"-transformed.y"};   // 0 at the attached edge
    float across = ${h?"transformed.y":"transformed.x"};
    float k = clamp(along / uLen, 0.0, 1.0);
    float wv = sin(uTime * uSpd - along * 5.2 + across * 1.6) + 0.35 * sin(uTime * uSpd * 1.9 - along * 9.0);
    transformed.z += wv * uAmp * k;
    ${h?"transformed.y -= k * k * 0.06 + wv * 0.018 * k;":"transformed.x += wv * 0.03 * k;"}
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
#include <opaque_fragment>`)},E.customProgramCacheKey=()=>`banner-${o}-v2${Ye.low?"-lite":""}`;let v=new we(l,E);return v.userData.noOutline=!0,v.userData.act=u,v.castShadow=!0,v.customDepthMaterial=new Mo({depthPacking:vo,map:E.map,alphaTest:.5}),v}var mh={a:8095615,b:7042150,c:8551532,base:5397075,moss:3888432,mossLit:5663288,groove:2760213};function Yr(o,e){return o.setAttribute("stoneK",new Me(new Float32Array(o.attributes.position.count).fill(e),1)),o}var ma=null;function gh(){if(ma)return ma;let o=We({vertexColors:!0,rim:.35,spec:0,sheen:.1}),e=o.onBeforeCompile;return o.onBeforeCompile=(t,s)=>{e(t,s),t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
attribute float stoneK; varying float vStK; varying vec3 vStP; varying vec3 vStN;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vStK = stoneK; vStP = position; vStN = objectNormal;`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
varying float vStK; varying vec3 vStP; varying vec3 vStN;`+nt).replace("#include <color_fragment>",`#include <color_fragment>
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
}`)},o.customProgramCacheKey=()=>`totem-stone-v1${Ye.low?"-lite":""}`,ma=o}var ms=(o,e)=>{let t=Math.sin(o*127.1+e*311.7)*43758.5453;return t-Math.floor(t)};function no(o,e,t,s,a){let i=new Ro(o,e,t,2,s),n=i.attributes.position,r=new j,c=[];for(let h=0;h<3&&!(h===2&&ms(a,9)<.5);h++){let l=new j((ms(a,h)<.5?-1:1)*o/2,(ms(a+1,h)<.65?1:-1)*e/2,(ms(a+2,h)<.7?1:-1)*t/2);c.push({c:l,r:.07+.07*ms(a+3,h)})}for(let h=0;h<n.count;h++){r.fromBufferAttribute(n,h);for(let l of c){let u=r.distanceTo(l.c);u<l.r&&r.multiplyScalar(1-(l.r-u)*.6/Math.max(.2,r.length()))}r.x+=(ms(r.y*7+a,r.z*5)-.5)*.014,r.z+=(ms(r.y*5+a,r.x*7)-.5)*.014,n.setXYZ(h,r.x,r.y,r.z)}return i.computeVertexNormals(),i}var oi=null;function vh(){if(oi)return oi;let o=mh,e=i=>Yr(i,1),t=i=>Yr(i,0),s=[e(Ce(no(1,.24,.97,.05,1),o.base,{p:[.02,.12,0],r:[0,.05,0]})),e(Ce(no(.6,.64,.57,.06,2),o.a,{p:[.01,.56,0],r:[0,.08,.014]})),e(Ce(no(.5,.58,.5,.05,3),o.b,{p:[-.02,1.17,.01],r:[0,-.07,.02]})),e(Ce(no(.57,.6,.55,.06,4),o.c,{p:[.01,1.76,-.01],r:[0,.05,-.016]})),e(Ce(no(.74,.14,.71,.04,5),o.base,{p:[0,2.13,0],r:[0,-.03,.01]})),t(Ce(new De(.36,.22,.28,10),3813418,{p:[0,2.33,0]})),t(Ce(new Lt(.34,.035,5,14),3023902,{p:[0,2.46,0],r:[Math.PI/2,0,0]})),t(Ce(new be(.17,7,5),o.mossLit,{p:[-.32,.27,.3],s:[1.5,.42,1]})),t(Ce(new be(.13,7,5),o.moss,{p:[-.02,.26,.4],s:[1.7,.38,.75]})),t(Ce(new be(.13,7,5),o.moss,{p:[.36,.26,-.22],s:[1.3,.42,1.4]})),t(Ce(new be(.1,6,4),o.moss,{p:[-.38,.26,-.3],s:[1.2,.4,1.2]})),t(Ce(new be(.1,6,5),o.moss,{p:[-.15,.6,.285],s:[.75,2,.25]})),t(Ce(new be(.1,6,4),o.mossLit,{p:[.22,.9,.22],s:[1.4,.42,1]})),t(Ce(new be(.09,6,4),o.moss,{p:[.21,1.47,.22],s:[1.4,.4,1]})),t(Ce(new be(.09,6,4),o.moss,{p:[-.26,2.2,.26],s:[1.3,.35,.9]})),t(Ce(new De(.05,.065,3.75,6),D.woodDark,{p:[0,1.875,-.36]})),t(Ce(new be(.1,8,6),D.gold,{p:[0,3.8,-.36]}))];for(let i=0;i<8;i++){let n=i/8*Math.PI*2;s.push(t(Ce(new He(.035,.1,.02),o.groove,{p:[Math.cos(n)*.15,1.15+Math.sin(n)*.15,.26],r:[0,0,n+Math.PI/2]})))}s.push(t(Ce(new Lt(.09,.022,4,12),o.groove,{p:[0,1.15,.255]})));let a=[Ce(new De(.27,.27,.03,12),16777215,{p:[0,2.4,0]})];return oi={body:ii(s),embers:ii(a)},oi}function $r(){let o=vh(),e=new Be,t=new we(o.body,gh());t.castShadow=!0,t.receiveShadow=!0,At(t,1707528,.015);let s=new dt({color:2757128}),a=new we(o.embers,s);a.userData.noOutline=!0;let i=Kr({mode:"fly",w:1.45,h:.92,active:0});i.position.set(.05,3.22,-.36),e.add(t,a,i);let n=new V(2757128),r=new V(16751146);return{group:e,setActive(c){i.userData.act.value=c,s.color.copy(n).lerp(r,c)},update(c,h){h>.99&&s.color.copy(r).multiplyScalar(.85+.15*Math.sin(c*9)*Math.sin(c*5.3))}}}var Vt={grab:6,sunY:6.15,bannerY:5.05},xh={causeway:{base:8748400,mid:10261895,top:11248531,groove:4866104,gold:13144622,banner:[.6,1.35],dye:{red:9058858,green:4155978},sunDrop:.35,sunScale:.72,halo:.8},sanctum:{base:4609615,mid:7044468,top:9215632,groove:1454122,gold:12094004,banner:[.62,.78]}},yh=o=>xh[o]??null,ga=new Map;function wh(o=null){let e=o?JSON.stringify(o):"jungle";if(ga.has(e))return ga.get(e);let t=o?.mid??D.stoneLight,s=o?.base??D.stoneMid,a=D.stoneCream,i=o?.gold??D.gold,n=D.goldLight,r=D.mossJade,c=Vt.sunY-(o?.sunDrop??0)-.62*((o?.sunScale??.8)/.8),h=o?[Ce(new He(1.6,.14,1.4),o.top,{p:[0,1.02,0],r:[0,.05,0]}),Ce(new He(1.36,.02,.05),o.groove,{p:[0,1.1,.56],r:[0,.05,0]}),Ce(new He(1.36,.02,.05),o.groove,{p:[0,1.1,-.56],r:[0,.05,0]}),Ce(new He(.05,.02,1.12),o.groove,{p:[.66,1.1,0],r:[0,.05,0]}),Ce(new He(.05,.02,1.12),o.groove,{p:[-.66,1.1,0],r:[0,.05,0]}),Ce(new Lt(.36,.035,4,28),i,{p:[0,1.095,0],r:[Math.PI/2,0,0]}),Ce(new He(1.52,.1,1.32),o.groove,{p:[0,.94,0],r:[0,.05,0]})]:[Ce(new He(1.56,.1,1.36),r,{p:[0,1,0],r:[0,.05,0]})],l=[Ce(new He(1.9,.5,1.6),s,{p:[0,.25,0]}),Ce(new He(1.5,.5,1.3),t,{p:[0,.72,0],r:[0,.05,0]}),...h,Ce(new He(1.62,.08,1.42),i,{p:[0,.5,0]}),Ce(new De(.15,.2,c-1,12),a,{p:[0,1+(c-1)/2,0]}),Ce(new De(.34,.24,.3,12),i,{p:[0,c+.1,0]}),Ce(new De(.24,.32,.14,12),n,{p:[0,c-.12,0]}),Ce(new He(1.45,.09,.09),i,{p:[-.62,Vt.bannerY+.02,0]})];for(let p=0;p<5;p++){let d=1.35+p*(c-1.6)/4;l.push(Ce(new De(.21,.21,.11,12),i,{p:[0,d,0]})),p<4&&l.push(Ce(new He(.08,.3,.04),1276508,{p:[0,d+.5,.18]}))}let u=[Ce(new De(.62,.62,.16,24),i,{r:[Math.PI/2,0,0]}),Ce(new De(.4,.4,.2,20),n,{r:[Math.PI/2,0,0]})];for(let p=0;p<12;p++){let d=p/12*Math.PI*2,y=p%2?.34:.5;u.push(Ce(new Os(.12,y,4),i,{p:[Math.cos(d)*(.72+y/2),Math.sin(d)*(.72+y/2),0],r:[0,0,d-Math.PI/2]}))}let f={body:ii(l),sun:ii(u)};return ga.set(e,f),f}var bh=null,Eh=null,Mh=null;function va(o,e,t){let s=document.createElement("canvas");s.width=o,s.height=e,t(s.getContext("2d"),o,e);let a=new Ns(s);return a.colorSpace=ts,a.userData.persistent=!0,a}function Th(){return bh??=va(64,256,(o,e,t)=>{let s=o.createImageData(e,t);for(let a=0;a<t;a++)for(let i=0;i<e;i++){let n=i/(e-1)-.5,r=a/(t-1),c=Math.max(0,1-Math.abs(n)*2)**1.4*r**.75,h=(a*e+i)*4;s.data[h]=255,s.data[h+1]=222,s.data[h+2]=140,s.data[h+3]=c*255}o.putImageData(s,0,0)})}function Sh(){return Eh??=va(128,128,o=>{let e=o.createRadialGradient(64,64,4,64,64,63);e.addColorStop(0,"rgba(255,236,160,1)"),e.addColorStop(.35,"rgba(255,200,80,0.55)"),e.addColorStop(1,"rgba(255,180,60,0)"),o.fillStyle=e,o.fillRect(0,0,128,128)})}function kh(){return Mh??=va(256,256,o=>{o.translate(128,128),o.strokeStyle="rgba(120,255,210,0.95)",o.lineWidth=7,o.beginPath(),o.arc(0,0,112,0,Math.PI*2),o.stroke(),o.lineWidth=3,o.beginPath(),o.arc(0,0,92,0,Math.PI*2),o.stroke(),o.fillStyle="rgba(120,255,210,0.95)";for(let e=0;e<12;e++)o.save(),o.rotate(e/12*Math.PI*2),o.fillRect(-10,-106,20,5),o.fillRect(-10,-106,5,12),o.fillRect(5,-99,5,7),o.restore()})}function qr({biome:o=null}={}){let e=yh(o),t=wh(e),s=new Be,a=new we(t.body,ph());a.castShadow=!0,a.receiveShadow=!0;let i=We({vertexColors:!0,rim:1,rimColor:16773808,spec:.7,emissive:13134336,emissiveIntensity:.4}),n=Vt.sunY-(e?.sunDrop??0),r=new we(t.sun,i);r.position.y=n,r.scale.setScalar(e?.sunScale??.8),r.castShadow=!0;let c=Kr({mode:"hang",w:1.05,h:1,active:1,amp:.08,speed:3.2,sat:e?.banner[0]??1,val:e?.banner[1]??1,dye:e?.dye??null});c.position.set(-.78,Vt.bannerY,0),s.add(a,r,c),At(s,2757632,.02);let h=(d,y)=>new dt({map:d,transparent:!0,opacity:y,depthWrite:!1,blending:Et,fog:!1}),l=3.6*(e?.halo??1),u=new we(new Je(l,l),h(Sh(),.4));u.position.set(0,n,-.45),u.renderOrder=3;let f=new we(new Je(3,22),h(Th(),.6));f.position.set(0,11-.2,-.9),f.renderOrder=3;let p=new we(new Je(3.2,3.2),h(kh(),.7));p.rotation.x=-Math.PI/2,p.position.y=.04,p.renderOrder=3;for(let d of[u,f,p])d.userData.noOutline=!0,d.castShadow=!1;return s.add(u,f,p),{group:s,banner:c,sun:r,update(d,y=!1){let E=.5+.5*Math.sin(d*2.6);i.emissiveIntensity=.3+E*.3+(y?.3:0),r.rotation.z=d*.6,u.material.opacity=.28+E*.2,u.scale.setScalar(.95+E*.1),f.material.opacity=(y?.9:.55)+E*.2,p.rotation.z=d*.35,p.material.opacity=.45+E*.35}}}var gs=Math.PI*2,ni=.09,Rh=.075,Ch=.022,Hs=.13,_h=-.28,Rt=.5,Ah=.04,Hh=30,zh=.96,xa=.15,Xr=.12,Jr=1.2,ro={period:2.4,width:.7,speed:12,pause:4,after:.25},Ze={living:[8015404,12618322,4861466],hemp:[13480570,15259302,10255950],knot:D.woodDark,fibre:15786168,fibreDim:14205068,iron:5985616,rust:9062954,deadWood:9209724,deadDark:6709850,cut:11040842},Lh=o=>o?{N:10,sides:5,step:.25,glint:!1,flutter:!1,branch:!1}:{N:14,sides:6,step:.16,glint:!0,flutter:!0,branch:!0},ya={uGlint:{value:1},uGlintT:{value:0},uGlintCol:{value:new V(D.glyphGlow)},uRopeCol:{value:[...Ze.living,...Ze.hemp,Ze.knot].map(o=>new V(o))}},ai=null;function ri(){if(ai)return ai;let o=We({rim:.8,spec:.15}),e=o.onBeforeCompile;o.onBeforeCompile=(i,n)=>{e(i,n),Object.assign(i.uniforms,ya);let r=!Ye.low;i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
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
  float cyc = mod(uGlintT + fract(vRope.z) * 0.7, ${ro.period.toFixed(2)});
  float d = (vRope.x - (cyc - 0.1) * ${ro.speed.toFixed(1)}) / ${ro.width.toFixed(2)};
  outgoingLight += uGlintCol * exp(-d * d) * uGlint * 0.3 * (1.0 - clamp(vRope.w, 0.0, 1.0));
}
#include <opaque_fragment>`:"#include <opaque_fragment>")},o.customProgramCacheKey=()=>Ye.low?"liana-rope-v1-lite":"liana-rope-v1";let t=We({vertexColors:!0,rim:.55,spec:.1}),s=t.onBeforeCompile;t.onBeforeCompile=(i,n)=>{s(i,n),i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
attribute float aGlow; varying float vGlow;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vGlow = aGlow;`),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
varying float vGlow;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance += diffuseColor.rgb * vGlow * 0.4;`)},t.customProgramCacheKey=()=>Ye.low?"liana-anchor-v1-lite":"liana-anchor-v1";let a=We({vertexColors:!0,side:Qe,rim:.35});return ai={rope:o,anchor:t,leaf:a},ai}function Ph(o){if(o._lianaGlint)return o._lianaGlint;let e={offUntil:-1,level:1};return o.events?.on?.(ve.LIANA,t=>{t.phase==="launch"&&e.level===1&&(e.offUntil=o.t+ro.pause,e.level=ro.after)}),o._lianaGlint=e,e}function e0(o,e){let t=o.liana;if(!t)return 0;let s=e-o.lianaCatchT,a=0;s>=0&&s<.45&&(a+=.12*(.4+.6*bt(t.catchV/14,0,1))*Math.exp(-12.5*s)*Math.sin(21.1*s)/.468);let i=t.e;if(i.fray){let n=i.fray*(o.game.diff?.frayMul??1);a+=.1*hs(n-.5,n,i.frayT)}return a}var wa=new qe,lo=new st,t0=new j,s0=new j(1,1,1),zt=(o,e=0)=>{let t=Math.sin(o*127.1+e*311.7)*43758.5453;return t-Math.floor(t)};function Mt(o,e,{pos:t=[0,0,0],dir:s=null,scale:a=null,glow:i=0,moss:n=0,mossCol:r=D.mossJade,jitter:c=.1,seed:h=1,capCol:l=null}={}){let u=o.index?o.toNonIndexed():o;u!==o&&o.dispose(),u.deleteAttribute("uv"),s?lo.setFromUnitVectors(new j(0,1,0),t0.set(...s).normalize()):lo.identity(),wa.compose(new j(...t),lo,a?new j(...a):s0);let f=u.attributes.normal.clone();u.applyMatrix4(wa);let p=u.attributes.position.count,d=new Float32Array(p*3),y=new Float32Array(p),E=new V(e),g=new V(r),v=l!=null?new V(l):null,m=new V;for(let b=0;b<p;b++){let x=u.attributes.normal.getY(b),H=1+(zt(b,h)-.5)*2*c;m.copy(E).multiplyScalar(H),v&&Math.abs(f.getY(b))>.9&&m.copy(v).multiplyScalar(H),n&&x>.3&&m.lerp(g,Math.min(1,(x-.3)*2.2)*n),d[b*3]=m.r,d[b*3+1]=m.g,d[b*3+2]=m.b,y[b]=i}return u.setAttribute("color",new Me(d,3)),u.setAttribute("aGlow",new Me(y,1)),u}function Jt(o,e,t,s,a,i={}){let n=[e[0]-o[0],e[1]-o[1],e[2]-o[2]],r=Math.hypot(...n);return Mt(new De(s,t,r,i.seg??7,2),a,{...i,pos:[(o[0]+e[0])/2,(o[1]+e[1])/2,(o[2]+e[2])/2],dir:n})}function o0(o){let e=Pe(o,!1);for(let t of o)t.dispose();return e.computeBoundingSphere(),e}function Gh(o,e){let t=o.game,s=t.map,a=Math.floor(o.x),i=o.y,n=!!s?.isSolid?.(a,i+1),r=zt(o.x,o.y)<.5?-1:1,c=o.x*.37+o.y,h=[],l=.12,u,f=(g,v,m)=>h.push(Mt(new be(.085,8,6),D.glyphGlow,{pos:[g,v,m],glow:1,jitter:0}));function p(g,v,m,b){let x=new Lt(m,.045,5,12);return x.deleteAttribute("uv"),lo.setFromUnitVectors(new j(0,0,1),t0.set(...v).normalize()),x.applyMatrix4(wa.compose(new j(...g),lo,s0)),Mt(x,b,{seed:c})}let d=!n&&t.assets?.has?.(o.fray?"dead_stub":"canopy_limb")?t.assets.clone(o.fray?"dead_stub":"canopy_limb"):null;if(o.fray&&n){u="ring-stone",h.push(Jt([0,1.05,0],[0,.52,.02],.05,.045,Ze.iron,{seed:c,jitter:.15})),h.push(Mt(new De(.14,.14,.05,8),Ze.iron,{pos:[0,.99,.02],seed:c,jitter:.2}));let g=Mt(new Lt(.17,.042,6,14),Ze.iron,{pos:[0,.36,.03],seed:c,jitter:.05});Zr(g,c),h.push(g),h.push(Mt(new be(.095,7,5),Ze.hemp[2],{pos:[0,.19,.03],scale:[1,1.2,1],seed:c})),l=.2}else if(o.fray){u="ring-stub";let g=[.16*r,Math.sin(.2),-Math.cos(.2)],v=[0,.26,.12],m=[v[0]+g[0]*1.3,v[1]+g[1]*1.3,v[2]+g[2]*1.3];d||(h.push(Jt(v,m,.2,.24,Ze.deadWood,{seed:c,jitter:.12,capCol:Ze.deadDark})),h.push(Mt(new Os(.13,.3,6),Ze.deadDark,{pos:[v[0]-.05*r,v[1]+.05,v[2]+.1],dir:[.3*r,.4,1],seed:c})),e||h.push(Jt(m,[m[0]+.6*r,m[1]+2.6,m[2]-.6],.16,.06,Ze.deadWood,{seed:c+1,jitter:.12})));let b=p([v[0]+g[0]*.18,v[1]+g[1]*.18,v[2]+g[2]*.18],g,.24,Ze.iron);Zr(b,c),h.push(b),h.push(Mt(new be(.09,7,5),Ze.hemp[2],{pos:[0,.05,.1],scale:[1,1.2,1],seed:c})),l=.08}else if(n){u="knot";let g=new be(.33,9,7),v=g.attributes.position;for(let m=0;m<v.count;m++){let b=v.getX(m),x=v.getY(m),H=v.getZ(m),M=1+(zt(Math.round(b*50)+Math.round(H*50)*.37,Math.round(x*50)+c)-.5)*.3;v.setXYZ(m,b*M,x*M,H*M)}g.computeVertexNormals(),h.push(Mt(g,D.rootBrown,{pos:[0,.68,.02],scale:[1,.85,.8],moss:.5,seed:c,jitter:.18}));for(let m=0;m<3;m++){let b=(m-1)*.9+r*.25;h.push(Jt([.12*Math.sin(b),.78,0],[Math.sin(b)*.55,1.12,-.15-.15*m],.07,.035,D.woodDark,{seed:c+m}))}for(let m=0;m<3;m++)h.push(p([0,.14+m*.1,0],[0,1,.15*(m-1)],.1,Ze.living[2]));f(.09*r,.26,.1),l=.42}else{u=o.driven?"rocking":"bough";let g=[.18*r,Math.sin(.21),-Math.cos(.21)],v=[0,.25,.16],m=1.7,b=[v[0]+g[0]*m,v[1]+g[1]*m,v[2]+g[2]*m];if(!d){h.push(Jt(v,b,.25,.3,D.woodDark,{moss:.85,seed:c,jitter:.14,capCol:Ze.cut,seg:8}));for(let x=0;x<2;x++)h.push(Mt(new be(.16,7,5),D.mossJade,{pos:[v[0]+g[0]*(.5+x*.6),v[1]+g[1]*(.5+x*.6)+.24,v[2]+g[2]*(.5+x*.6)],scale:[1.3,.55,1],seed:c+x,jitter:.2}));if(!e){let x=[b[0]+.45*r,b[1]+2.1,b[2]-.5],H=[x[0]+.7*r,x[1]+3.2,x[2]-.5];h.push(Jt(b,x,.26,.17,D.woodDark,{moss:.5,seed:c+2,jitter:.14})),h.push(Mt(new be(.18,7,5),D.woodDark,{pos:x,seed:c})),h.push(Jt(x,H,.17,.07,D.woodDark,{moss:.4,seed:c+3,jitter:.14})),h.push(Jt(x,[x[0]-.9*r,x[1]+1.1,x[2]-.3],.09,.04,D.woodDark,{seed:c+4}))}}h.push(p([v[0]+g[0]*.14,v[1]+g[1]*.14,v[2]+g[2]*.14],g,.29,Ze.living[2])),h.push(p([v[0]+g[0]*.3,v[1]+g[1]*.3,v[2]+g[2]*.3],g,.3,Ze.living[0])),f(.13*r,.02,.24),l=.14}let y=new we(o0(h),ri().anchor);y.frustumCulled=!1,y.castShadow=!1,At(y,D.uiInk,.02);let E=new Be;if(u==="rocking"){let g=[.18*r*1.7,.25+Math.sin(.21)*1.7,.16-Math.cos(.21)*1.7];E.position.set(...g),y.position.set(-g[0],-g[1],-g[2])}return E.add(y),d&&(d.position.set(0,.2,-.3),d.traverse(g=>{g.isMesh&&(g.castShadow=!1)}),E.add(d)),{obj:E,kind:u,top:l,rocking:u==="rocking"}}function Zr(o,e){let t=o.attributes.color,s=new V(Ze.rust),a=new V;for(let i=0;i<t.count;i++){let n=zt(i*.31,e);n<.45&&(a.setRGB(t.getX(i),t.getY(i),t.getZ(i)).lerp(s,.4+n),t.setXYZ(i,a.r,a.g,a.b))}}function Dh(o){let e=[Mt(new De(ni*.9,ni*.6,Rt,6,1),Ze.hemp[0],{pos:[0,-Rt/2,0],seed:o,jitter:.12})];for(let a=0;a<5;a++){let i=a/5*gs;e.push(Mt(new Os(.022,.2,3),Ze.fibre,{pos:[Math.cos(i)*.04,-Rt-.06,Math.sin(i)*.04],dir:[Math.cos(i)*.8,-1,Math.sin(i)*.5],seed:o+a}))}let t=new we(o0(e),ri().anchor);t.frustumCulled=!1,At(t,D.uiInk,.018);let s=new Be;return s.add(t),s.visible=!1,s}var li=class{constructor(e){this.e=e;let t=e.game;this.low=t.R?.tierName==="low";let s=this.Q=Lh(this.low);this.len=e.len,this.hemp=e.fray>0,this.seed=zt(e.x,e.y),this.obj=new Be,this.obj.position.set(e.x,e.y,0);let a=Gh(e,this.low);this.anchor=a,this.obj.add(a.obj);let i=this.len,n=new Set;for(let v=-a.top;v<i-.18;v+=s.step)n.add(+v.toFixed(4));if(this.hemp){for(let v of[-.14,-.07,-.03,0,.03,.07,.14])n.add(Rt+v);this.knots=[.38,.62,.84].map(v=>+(v*i).toFixed(3));for(let v of this.knots)for(let m of[-.07,-.03,0,.03,.07])n.add(+(v+m).toFixed(4))}else this.knots=[];for(let v of[-.18,-.13,-.09,-.05,0,.05,.09,.115,.13])n.add(+(i+v).toFixed(4));this.rs=Float32Array.from([...n].sort((v,m)=>v-m));let r=this.rs.length,c=s.sides+1;this.nR=r,this.nS=c;let h=new Ve;this.pos=new Float32Array(r*c*3),this.nrm=new Float32Array(r*c*3);let l=new Float32Array(r*c*4),u=[];for(let v=0;v<r;v++){let m=this.rs[v],b=m>i-.07?bt((m-i+.07)/.06,0,1):0;for(let x=0;x<c;x++){let H=(v*c+x)*4;if(l[H]=m,l[H+1]=x/s.sides*gs,l[H+2]=(this.hemp?2:0)+this.seed,l[H+3]=b,v<r-1&&x<s.sides){let M=v*c+x,A=M+c;u.push(M,A,M+1,M+1,A,A+1)}}}h.setAttribute("position",new Me(this.pos,3).setUsage(Bt)),h.setAttribute("normal",new Me(this.nrm,3).setUsage(Bt)),h.setAttribute("aRope",new Me(l,4)),h.setIndex(u),h.boundingSphere=new Ws(new j(0,-i/2,0),i+2),this.geo=h,this.rope=new we(h,ri().rope),this.rope.frustumCulled=!1,At(this.rope,D.uiInk,Ch),this.rope.children[0].frustumCulled=!1,this.obj.add(this.rope),this.nLeaf=this.hemp?11:(i<=4?4:i<=6?5:6)+3;let f=new Ve;this.lpos=new Float32Array(this.nLeaf*4*3),this.lnrm=new Float32Array(this.nLeaf*4*3);let p=new Float32Array(this.nLeaf*4*3),d=[],y=new V;this.leaves=[];for(let v=0;v<this.nLeaf;v++){let m;if(this.hemp)m=v<6?{neck:!0,s:Rt,a:v/6*gs+this.seed*3,len:.2+zt(v,3)*.1,w:.04,down:.35+zt(v,4)*.4,col:v%2?Ze.fibre:Ze.fibreDim}:{tip:!0,s:i+.08,a:(v-6)/5*gs,len:.13+zt(v,5)*.06,w:.035,down:.8,col:Ze.fibre};else if(v<this.nLeaf-3){let H=this.nLeaf-3,M=H>1?v/(H-1):0;m={s:i*(.36+.52*M)+(zt(v,7)-.5)*.2,side:v%2?1:-1,len:.24,w:.13,down:.55,col:v%3===1?D.grassTop:D.mossLime,ph:zt(v,9)*gs}}else{let H=v-(this.nLeaf-3);m={tuft:!0,s:i+.06,fan:(H-1)*.72,len:H===1?.34:.28,w:.17,col:H===1?D.grassTop:D.mossLime,ph:zt(H,11)*gs}}this.leaves.push(m),y.set(m.col);let b=y.clone().multiplyScalar(.62);for(let H=0;H<4;H++){let M=H===0?b:y;p.set([M.r,M.g,M.b],(v*4+H)*3)}let x=v*4;d.push(x,x+1,x+2,x,x+2,x+3)}f.setAttribute("position",new Me(this.lpos,3).setUsage(Bt)),f.setAttribute("normal",new Me(this.lnrm,3).setUsage(Bt)),f.setAttribute("color",new Me(p,3)),f.setIndex(d),f.boundingSphere=new Ws(new j(0,-i/2,0),i+2),this.leafMesh=new we(f,ri().leaf),this.leafMesh.frustumCulled=!1,this.obj.add(this.leafMesh),this.hemp&&(this.stub=Dh(this.seed),this.obj.add(this.stub),this.stubA=0,this.stubW=0);let E=s.N;this.N=E,this.K=4;let g=()=>new Float32Array(E+1);this.px=g(),this.py=g(),this.pz=g(),this.qx=g(),this.qy=g(),this.qz=g(),this.ns=g(),this.tx=g(),this.ty=g(),this.tz=g(),this.ts=g(),this.mode="free",this.lastT=null,this.snapSeen=!1,this.fallT=0,this.goneK=1,this.restPose(),this.build(0,0)}restPose(){let e=this.e,t=e.th,s=this.N;this.mode="free";for(let a=0;a<=s;a++){let i=a/s*this.len;this.ns[a]=i,this.px[a]=this.qx[a]=i*Math.sin(t),this.py[a]=this.qy[a]=-i*Math.cos(t),this.pz[a]=this.qz[a]=0}this.stubA=0,this.stubW=0,this.snapSeen=!1,this.fallT=0,this.coil=0,this.stub&&(this.stub.visible=!1),this.rope.visible=!0,this.leafMesh.visible=!0,this.goneK=1}resample(e){let t=this.N,s=this.ns,a=[this.tx,this.ty,this.tz];for(let i of[[this.px,this.py,this.pz],[this.qx,this.qy,this.qz]]){for(let n=0;n<=t;n++){let r=e[n],c=0;for(;c<t-1&&s[c+1]<r;)c++;let h=bt((r-s[c])/Math.max(1e-6,s[c+1]-s[c]),0,1);for(let l=0;l<3;l++)a[l][n]=i[l][c]+(i[l][c+1]-i[l][c])*h}for(let n=0;n<3;n++)i[n].set(a[n])}this.ns.set(e)}sync(e,t){let s=this.e;if(this.obj.visible=!s.dormant,s.dormant){this.lastT=null;return}let a=this.lastT==null?0:bt(t-this.lastT,0,1/20);this.lastT==null&&(this.restPose(),s.snapped&&s.uncoilT<0&&(this.snapSeen=!0,this.mode="fall",this.fallT=99,this.goneK=0,this.stub&&(this.stub.visible=!0,this.stubA=s.th))),this.lastT=t;let i=Ph(s.game);ya.uGlintT.value=t,ya.uGlint.value=this.Q.glint?s.game.t<i.offUntil?0:i.level:0,this.anchor.rocking&&(this.anchor.obj.rotation.z=.3*(s.pth+(s.th-s.pth)*e)),this.simulate(a,e),this.build(a,t)}simulate(e,t){let s=this.e,a=s.game,i=a.player,n=this.N,r=this.len,c=s.pth+(s.th-s.pth)*t,h=s.loaded&&i?.liana?.e===s;if(s.snapped&&s.uncoilT<0){if(!this.snapSeen){this.snapSeen=!0,this.fallT=0,this.goneK=1;let g=this.ts;for(let v=0;v<=n;v++)g[v]=Rt+(r-Rt)*v/n;this.resample(g),this.mode="fall",this.stub&&(this.stub.visible=!0,this.stubA=c,this.stubW=16*(Math.sign(s.om||c)||1))}}else s.snapped?(this.mode="uncoil",this.stub&&(this.stub.visible=!1)):(this.snapSeen||this.mode==="uncoil")&&(this.snapSeen=!1,this.restPose());if(this.mode!=="fall"&&this.mode!=="uncoil"){let g=h?"held":"free";if(g!==this.mode){let v=this.ts;if(g==="held"){let m=i.liana.r;for(let b=0;b<=n;b++)v[b]=b<=this.K?m*b/this.K:m+(r-m)*(b-this.K)/(n-this.K)}else for(let m=0;m<=n;m++)v[m]=r*m/n;this.resample(v),this.mode=g}}this.stub?.visible&&(this.stubW+=(-260*(this.stubA-s.th)-11*this.stubW)*e,this.stubA+=this.stubW*e,this.stub.rotation.z=this.stubA);let l=this.px,u=this.py,f=this.pz;if(this.mode==="uncoil"){let g=hs(0,1,bt(s.uncoilT/ee.restoreUncoil,0,1));this.coil=1-g,this.uncoilL=Math.max(.15,g*r),this.uncoilTh=c;for(let v=0;v<=n;v++){let m=r*v/n;this.ns[v]=m,l[v]=this.qx[v]=m*Math.sin(c),u[v]=this.qy[v]=-m*Math.cos(c),f[v]=this.qz[v]=0}return}if(this.coil=0,e<=0)return;let p=Math.pow(zh,e*60),d=-Hh*e*e,y=1;if(this.hemp&&h){let g=s.fray*(a.diff?.frayMul??1);y+=.15/r*hs(g-.5,g,s.frayT)}if(this.mode==="held"){let g=i.liana,v=g.r,m=this.K,b=a.hero?.root?.position,x=b?b.x-s.x:v*Math.sin(c),H=b?b.y+ee.handY-s.y:-v*Math.cos(c),M=Math.hypot(x,H);for(let U=0;U<=m;U++){let G=U/m;this.ns[U]=v*G,l[U]=this.qx[U]=x*G,u[U]=this.qy[U]=H*G-Ah*Math.sin(Math.PI*G)*Math.min(1,M/2),f[U]=this.qz[U]=0}let A=n-m,F=(r-v)*y/A;for(let U=m+1;U<=n;U++){this.ns[U]=v+(r-v)*(U-m)/A;let G=(l[U]-this.qx[U])*p,K=(u[U]-this.qy[U])*p;this.qx[U]=l[U],this.qy[U]=u[U],this.qz[U]=f[U],l[U]+=G,u[U]+=K+d}let z=x/(M||1),L=H/(M||1);for(let U=0;U<3;U++){for(let G=m+1;G<=n;G++){let K=(this.ns[G]-v)*y;l[G]+=(x+z*K-l[G])*Xr,u[G]+=(H+L*K-u[G])*Xr}for(let G=m+1;G<=n;G++)this.constrain(G-1,G,F,0);for(let G=m+1;G<=n;G++)f[G]=_h*hs(0,.2,this.ns[G]-v)}return}if(this.mode==="free"){let g=r/n;for(let b=1;b<=n;b++){let x=(l[b]-this.qx[b])*p,H=(u[b]-this.qy[b])*p,M=(f[b]-this.qz[b])*p;this.qx[b]=l[b],this.qy[b]=u[b],this.qz[b]=f[b],l[b]+=x,u[b]+=H+d,f[b]+=M}l[0]=u[0]=f[0]=0;let v=Math.sin(c),m=Math.cos(c);for(let b=0;b<3;b++){for(let x=1;x<=n;x++){let H=this.ns[x];l[x]+=(H*v-l[x])*xa,u[x]+=(-H*m-u[x])*xa,f[x]+=(0-f[x])*xa}for(let x=1;x<=n;x++)this.constrain(x-1,x,g,0)}return}this.fallT+=e;let E=(r-Rt)/n;for(let g=0;g<=n;g++){let v=(l[g]-this.qx[g])*p,m=(u[g]-this.qy[g])*p;this.qx[g]=l[g],this.qy[g]=u[g],this.qz[g]=f[g],l[g]+=v,u[g]+=m+d*1.3,f[g]+=(-.2-f[g])*.1}for(let g=0;g<3;g++)for(let v=1;v<=n;v++)this.constrain(v-1,v,E,.5);this.goneK=1-hs(Jr,Jr+.25,this.fallT)}constrain(e,t,s,a){let i=this.px,n=this.py,r=this.pz,c=i[t]-i[e],h=n[t]-n[e],l=r[t]-r[e],u=Math.hypot(c,h,l)||1e-6,f=(u-s)/u;i[e]+=c*f*a,n[e]+=h*f*a,r[e]+=l*f*a,i[t]-=c*f*(1-a),n[t]-=h*f*(1-a),r[t]-=l*f*(1-a)}radius(e,t,s){let a=this.len,i=ni+(Rh-ni)*bt(e/a,0,1);if(this.hemp){let r=(e-Rt)/.06;i*=1-(1-t)*Math.exp(-r*r);for(let c of this.knots){let h=(e-c)/.035;i*=1+.55*Math.exp(-h*h)}}let n=e-a;if(n>-Hs){let r=(1+1.6*s)*Math.sqrt(Math.max(0,Hs*Hs-n*n));i=n>0?r:Math.max(i,r)}return i}evalSpine(e,t){let s=this.N,a=this.ns,i=this.px,n=this.py,r=this.pz,c=0;if(e<=a[0])c=0;else if(e>=a[s])c=s-1;else for(;c<s-1&&a[c+1]<e;)c++;let h=a[c],l=a[c+1],u=Math.max(1e-6,l-h),f=(e-h)/u,p=Math.max(0,c-1),d=Math.min(s,c+2),y=Math.max(1e-6,a[c+1]-a[p]),E=Math.max(1e-6,a[d]-a[c]),g=t;for(let m=0;m<3;m++){let b=m===0?i:m===1?n:r,x=b[c],H=b[c+1],M=(b[c+1]-b[p])/y*u,A=(b[d]-b[c])/E*u;if(f<0||f>1){let F=f<0?M:A,z=f<0?x:H,L=f<0?f:f-1;g[m]=z+F*L,g[m+3]=F}else{let F=f*f,z=F*f;g[m]=(2*z-3*F+1)*x+(z-2*F+f)*M+(-2*z+3*F)*H+(z-F)*A,g[m+3]=(6*F-6*f)*x+(3*F-4*f+1)*M+(-6*F+6*f)*H+(3*F-2*f)*A}}let v=Math.hypot(g[3],g[4],g[5])||1;return g[3]/=v,g[4]/=v,g[5]/=v,g}build(e,t){let s=this.e,a=s.game,i=this.Q,n=this.nR,r=this.nS,c=this.pos,h=this.nrm,l=this.len,u=this.mode==="fall",f=this.coil??0,p=this.hemp?s.fray*(a.diff?.frayMul??1):1,d=this.hemp?bt(s.frayT/p,0,1):0,y=.55-.3*d,E=u?this.goneK:1;this.rope.visible=E>.001;let g=Qr;for(let v=0;v<n;v++){let m=this.rs[v];if(u&&m<Rt&&(m=Rt),this.mode==="uncoil"){let ie=Math.sin(this.uncoilTh),he=-Math.cos(this.uncoilTh),ne=m-l,de=1+1.6*f,xe=ne>=-Hs?this.uncoilL+ne*de:Math.min(m,this.uncoilL-Hs*de);g[0]=xe*ie,g[1]=xe*he,g[2]=0,g[3]=ie,g[4]=he,g[5]=0}else this.evalSpine(m,g);let b=g[3],x=g[4],H=g[5],M=-H*b,A=-H*x,F=1-H*H,z=Math.hypot(M,A,F)||1;M/=z,A/=z,F/=z;let L=x*F-H*A,U=H*M-b*F,G=b*A-x*M,K=this.radius(this.rs[v],y,f)*E,te=this.rs[v]-l,C=Hs,O=te>-.02&&te<C+1e-4,B=O?bt(te/C,-1,1):0,se=Math.sqrt(1-B*B);for(let ie=0;ie<r;ie++){let he=ie/i.sides*gs,ne=Math.cos(he),de=Math.sin(he),xe=-ne*M+de*L,k=-ne*A+de*U,P=-ne*F+de*G,Y=(v*r+ie)*3;c[Y]=g[0]+xe*K,c[Y+1]=g[1]+k*K,c[Y+2]=g[2]+P*K,O&&(xe=xe*se+b*B,k=k*se+x*B,P=P*se+H*B),h[Y]=xe,h[Y+1]=k,h[Y+2]=P}}this.geo.attributes.position.needsUpdate=!0,this.geo.attributes.normal.needsUpdate=!0,this.buildLeaves(e,t,d,u,E)}buildLeaves(e,t,s,a,i){let n=this.e,r=this.lpos,c=this.lnrm,h=Qr,l=this.len,u=Math.min(1.5,Math.abs(n.om)*l*.12);this.leafMesh.visible=i>.001&&this.mode!=="uncoil";for(let p=0;p<this.nLeaf;p++){let d=this.leaves[p],y=p*12,E=d.s;a&&d.neck&&(E=Rt),this.evalSpine(Math.min(E,l+.12),h);let g=h[3],v=h[4],m=h[5],b=-m*g,x=-m*v,H=1-m*m,M=Math.hypot(b,x,H)||1;b/=M,x/=M,H/=M;let A=v*H-m*x,F=m*b-g*H,z=g*x-v*b,L,U,G,K,te,C,O=d.len*i,B=d.w*i,se=.03,ie=!1;if(this.hemp)if(d.neck){ie=!a&&s>(1+p%6)/7.5;let S=Math.cos(d.a),w=Math.sin(d.a),T=a?-1:1;L=S*A+w*b*.6+g*d.down*T,U=S*F+w*x*.6+v*d.down*T,G=S*z+w*H*.6+m*d.down*T}else{let S=Math.cos(d.a),w=Math.sin(d.a);L=g*d.down+S*A*.6+w*b*.4,U=v*d.down+S*F*.6+w*x*.4,G=m*d.down+S*z*.6+w*H*.4}else if(d.tuft){let S=d.fan+(this.Q.flutter?Math.sin(t*7+d.ph)*.08*(.3+u):0);L=g*Math.cos(S)+A*Math.sin(S)+b*.15,U=v*Math.cos(S)+F*Math.sin(S)+x*.15,G=m*Math.cos(S)+z*Math.sin(S)+H*.15}else{let S=this.Q.flutter?Math.sin(t*(6+5*u)+d.ph)*(.15+.45*u):0,w=Math.cos(S),T=Math.sin(S),_=A*w+b*T,R=F*w+x*T,W=z*w+H*T;L=_*d.side*.8+g*d.down+b*.25,U=R*d.side*.8+v*d.down+x*.25,G=W*d.side*.8+m*d.down+H*.25}let he=Math.hypot(L,U,G)||1;L/=he,U/=he,G/=he,K=U*H-G*x,te=G*b-L*H,C=L*x-U*b;let ne=Math.hypot(K,te,C)||1;K/=ne,te/=ne,C/=ne;let de=this.hemp&&!d.neck?.02:.06,xe=this.mode==="held"&&E>this.ns[this.K]-.05?-.14:0,k=h[0]+L*de,P=h[1]+U*de,Y=h[2]+G*de+(d.tuft?.03:.02)+xe;if(ie||O<.001){for(let S=0;S<4;S++)r[y+S*3]=k,r[y+S*3+1]=P,r[y+S*3+2]=Y;continue}let J=k+L*O*.42,ue=P+U*O*.42,re=Y+G*O*.42;r[y]=k,r[y+1]=P,r[y+2]=Y,r[y+3]=J-K*B*.5,r[y+4]=ue-te*B*.5,r[y+5]=re-C*B*.5+se,r[y+6]=k+L*O,r[y+7]=P+U*O,r[y+8]=Y+G*O,r[y+9]=J+K*B*.5,r[y+10]=ue+te*B*.5,r[y+11]=re+C*B*.5+se;for(let S=0;S<4;S++)c[y+S*3]=b,c[y+S*3+1]=x,c[y+S*3+2]=H}let f=this.leafMesh.geometry.attributes;f.position.needsUpdate=!0,f.normal.needsUpdate=!0}dispose(){this.geo.dispose(),this.leafMesh.geometry.dispose(),this.anchor.obj.traverse(e=>{e.isMesh&&!e.userData.isOutline&&e.geometry.dispose()}),this.stub?.traverse(e=>{e.isMesh&&!e.userData.isOutline&&e.geometry.dispose()})}},Qr=new Float64Array(6);var vs=Math.PI*2,ba=1e-9,ci=class{constructor(e,t){this.game=e,this.cfg=t,this.isLiana=!0,this.dead=!1,this.id=`${t.x},${t.y}`,this.len=t.len,this.x=this.px=t.x+.5,this.y=this.py=t.y,this.sway=(t.sway??ee.swayDefault)*Gt,this.driven=(t.swing??0)>0,this.A=Math.min(t.swing??0,ee.swingMax)*Gt,this.period=bt(t.period||Math.round(Dr(t.len)/.05)*.05,ee.periodMin,ee.periodMax),this.W=vs/this.period,this.phase=t.phase??0,this.fray=(t.fray??0)>0?Math.max(ee.frayMin,t.fray):0,this.pumpMax=Math.min(t.pumpMax||ee.thetaMax,ee.thetaMax),this.seed=(t.x*.37+t.y*.11)%1*vs,this.thf=0,this.wf=0,this.loaded=!1,this.frayT=0,this.frayAcc=0,this.snapped=!1,this.sinceSnap=0,this.uncoilT=-1,this.held=!1,this.lastW=0,this.th=this.angleAt(e.t),this.pth=this.th,this.om=this.angVelAt(e.t),this.dormant=!1,this.buildVisual()}get rider(){return this.loaded?this.game.player:null}angleAt(e){return this.driven?this.A*Math.sin(vs*(e/this.period+this.phase)):this.sway*Math.sin(vs*e/ee.swayPeriod+this.seed)}angVelAt(e){return this.driven?this.A*this.W*Math.cos(vs*(e/this.period+this.phase)):this.sway*(vs/ee.swayPeriod)*Math.cos(vs*e/ee.swayPeriod+this.seed)}angleNow(){return this.th}get aabb(){let e=Math.sin(this.th)*this.len;return{x0:Math.min(this.x,this.x+e)-.1,x1:Math.max(this.x,this.x+e)+.1,y0:this.y-this.len,y1:this.y}}step(e){let t=this.game,s=t.player,a=t.t;this.pth=this.th;let i=t.camera;if(this.dormant=!!i&&Math.abs(this.x-i.focus.x)>i.halfW+this.len+3,this.loaded){let n=s?.liana;if(n&&n.e===this){this.th=n.th,this.om=n.w,this.creak(n.w,n.amp),this.fray&&this.tear(e,s);return}this.loaded=!1}if(this.snapped&&(this.sinceSnap+=e,this.uncoilT>=0?(this.uncoilT+=e,this.uncoilT>=ee.restoreUncoil-ba&&(this.snapped=!1,this.uncoilT=-1)):!this.held&&this.sinceSnap>=ee.restoreAfter-ba&&s&&s.grounded&&!s.dead&&(this.uncoilT=0,this.frayT=0,this.frayAcc=0,this.thf=this.wf=0,t.events.emit(ve.LIANA,{x:this.x,y:this.y,phase:"restore",id:this.id}))),!this.driven&&(this.thf!==0||this.wf!==0)){let n=ee.freeLenK*this.len;this.wf+=(-(ee.g/n)*Math.sin(this.thf)-ee.freeDamp*this.wf)*e,this.thf+=this.wf*e,Math.abs(this.thf)<1e-4&&Math.abs(this.wf)<.001&&(this.thf=this.wf=0)}this.th=this.thf+this.angleAt(a),this.om=this.wf+this.angVelAt(a),this.driven&&!this.dormant&&this.creak(this.om,this.A)}tear(e,t){let s=this.fray*(this.game.diff?.frayMul??1);this.frayT+=e;let a=Math.min(1,this.frayT/s);if(this.frayAcc+=(a<.6?3:3+9*(a-.6)/.4)*e,this.frayAcc>=1){this.frayAcc-=1;let i=this.x+.5*Math.sin(this.th),n=this.y-.5*Math.cos(this.th);this.game.events.emit(ve.LIANA,{x:i,y:n,phase:"fray",id:this.id,fray01:a,nx:i,ny:n})}this.frayT>=s-ba&&this.snap(t)}snap(e){this.snapped=!0,this.sinceSnap=0,this.uncoilT=-1,this.loaded=!1,this.thf=this.wf=0,this.game.events.emit(ve.LIANA,{x:this.x,y:this.y-.5,phase:"snap",id:this.id,ax:this.x,ay:this.y}),e?.onLianaSnap?.(this)}setMode(e){e==="coiled"?(this.loaded&&this.game.player?.onLianaSnap?.(this),this.snapped=!0,this.held=!0,this.sinceSnap=0,this.uncoilT=-1,this.loaded=!1,this.thf=this.wf=0):e==="snapped"?(this.snapped||this.snap(this.loaded?this.game.player:null),this.held=!0):(this.held=!1,this.snapped&&this.uncoilT<0&&(this.uncoilT=0,this.frayT=0,this.frayAcc=0,this.thf=this.wf=0,this.game.events.emit(ve.LIANA,{x:this.x,y:this.y,phase:"restore",id:this.id})))}creak(e,t){this.lastW&&e&&Math.sign(e)!==Math.sign(this.lastW)&&t>20*Gt&&!this.dormant&&this.game.events.emit(ve.LIANA,{x:this.x,y:this.y,phase:"creak",id:this.id,amp:t/Gt}),this.lastW=e}onRelease(e,t){this.loaded=!1,!(this.driven||this.snapped)&&(this.thf=e-this.angleAt(this.game.t),this.wf=.6*t)}reset(){this.loaded=!1,this.snapped=!1,this.sinceSnap=0,this.uncoilT=-1,this.frayT=0,this.frayAcc=0,this.thf=this.wf=0,this.lastW=0,this.th=this.pth=this.angleAt(this.game.t),this.om=this.angVelAt(this.game.t)}buildVisual(){this.vis=new li(this),this.obj=this.vis.obj}sync(e,t){this.vis.sync(e,t??this.game.t)}remove(){this.dead=!0,this.obj.parent?.remove(this.obj)}};var Fh=(o,e)=>o.x0<e.x1&&o.x1>e.x0&&o.y0<e.y1&&o.y1>e.y0,xs=class{constructor(e,t,s){this.game=e,this.x=t,this.y=s,this.px=t,this.py=s,this.dead=!1,this.obj=new Be,this.w=.8,this.h=.8}get aabb(){return{x0:this.x-this.w/2,x1:this.x+this.w/2,y0:this.y,y1:this.y+this.h}}step(){}sync(e){this.obj.position.set(Ee.lerp(this.px,this.x,e),Ee.lerp(this.py,this.y,e),0)}remove(){this.dead=!0,this.obj.parent?.remove(this.obj)}},Bh={causeway:{scale:.85,ink:.022},sanctum:{scale:.85,ink:.022}};function Wh(o){if(o.coinBatch)return o.coinBatch;let e=new ao({shadows:o.R?.tierName!=="low"}),t=Bh[o.level?.def?.biome];t&&(e.scale=t.scale,e.hull.material.uniforms.uThickness.value=t.ink),o.coinBatch=e,o.scene.add(e.group);let s=()=>{let a=o.camera,i=a.cam.position.x,n=(a.halfW||9)+2;e.update(i-n,i+n)};return o.updaters?o.updaters.push(s):e.update(),e}var zs=class extends xs{constructor(e,t){super(e,t.x,t.y+.2),this.w=.6,this.h=.7,this.popT=-1,this.t=0,this.phase=(t.x*.37+t.y*.61)%6.283,this.transient=!!t.transient,Wh(e).add(this)}pose(e){let t=this.t,s=this.obj.position;return e.x=s.x,e.z=0,e.s=.9,e.y=s.y+.35+Math.sin(t*2.5+this.phase)*.054,e.rot=this.popT>=0?t*25:t*3.2+this.phase,e}step(e){if(this.popT>=0){this.popT+=e,this.y+=e*9*(1-this.popT*2.5),this.popT>.38&&this.remove();return}Fh(this.aabb,this.game.player.aabb)&&this.collect()}collect(){this.game.collectCoin(this.x,this.y+.35),this.remove()}pop(){this.popT=0}sync(e,t){super.sync(e),this.t=t}},ho=class extends xs{constructor(e,t){super(e,t.x,t.y),this.w=1,this.h=2.4,this.active=!1,this.actK=0,this.actT=0,this.totem=$r(),this.totem.group.position.z=-.75,this.obj.add(this.totem.group)}step(){let e=this.game.player;!this.active&&!e.dead&&e.x>=this.x-.3&&e.y<this.y+12&&(this.active=!0,this.actT=this.game.t,this.x>=this.game.checkpoint.x-.5&&this.game.setCheckpoint(this.x,this.y))}sync(e,t){super.sync(e);let s=this.active?Math.min(1,Math.max(0,(t-this.actT)/.7)):0;s!==this.actK&&(this.actK=s,this.totem.setActive(s*s*(3-2*s))),this.totem.update(t,s)}},Zt=class extends xs{constructor(e,t){super(e,t.x,t.y),this.w=.8,this.h=Vt.sunY+.9,this.taken=!1,this.totem=qr({biome:e.level?.def?.biome}),this.banner=this.totem.banner,this.obj.add(this.totem.group)}step(e){if(this.taken){this.banner.position.y=Math.max(1.9,this.banner.position.y-e*5);return}let t=this.game.player;if(t.x+X.width/2>this.x-.2&&t.y>this.y-1){this.taken=!0;let s=Ee.clamp((t.y-this.y)/Vt.grab,0,1);this.game.reachGoal(this,s)}}sync(e,t){super.sync(e),this.totem.update(t,this.taken),this.banner.rotation.y=Math.sin(t*1.3)*.12}},Ea=null;function i0(){if(Ea)return Ea;let o=D.stoneLight,e=D.stoneDark,t=D.mossJade,s=D.mossLime,a=[];for(let i=0;i<4;i++){let n=i+.5;a.push(ut(new He(.97,.52,1.25),i%2?o:D.stoneCream,{p:[n,-.3,0],r:[0,0,(i%2?1:-1)*.012]})),a.push(ut(new He(.99,.1,1.3),t,{p:[n,-.03,.01]})),a.push(ut(new be(.16,6,4),s,{p:[n-.25,-.02,.55],s:[1.4,.45,1]})),a.push(ut(new He(.62,.07,.05),e,{p:[n,-.33,.64]})),a.push(ut(new be(.2,8,5,0,Math.PI*2,Math.PI/2,Math.PI/2),t,{p:[n+(i%2?.12:-.1),-.55,.05],s:[1.5,.75,1.9]})),a.push(ut(new be(.1,6,4),i%2?s:t,{p:[n+(i%2?-.22:.26),-.63,.42],s:[1,1.5,1]})),a.push(ut(new De(.014,.03,i%2?.34:.22,5),8016436,{p:[n+(i%2?.3:-.28),i%2?-.7:-.64,.3],r:[0,0,i%2?.2:-.16]})),a.push(ut(new be(.12,7,4,0,Math.PI*2,Math.PI/2,Math.PI/2),t,{p:[n+(i%2?-.3:.1),-.56,-.35],s:[1.6,.9,1.3]}))}return Ea=a,a}var Ma=new Map;function Nh(o){if(!Ma.has(o)){let e=i0().length/4,t=[];for(let s=0;s<o;s++)for(let a=0;a<e;a++)t.push(i0()[s%4*e+a].clone().translate(Math.floor(s/4)*4,0,0));Ma.set(o,ka(t))}return Ma.get(o)}var Sa=class extends xs{constructor(e,t){super(e,t.x+t.w/2,t.y),this.cfg=t,this.w=t.w,this.h=.6,this.isPlatform=!0,this.x0=this.x,this.y0=this.y,this.riding=!1,this.period=t.period??4,this.phase=t.phase??0;let s=new we(Nh(t.w),r0());s.material=ns(s.material),s.position.x=-t.w/2,s.castShadow=!0,s.receiveShadow=!0,At(s,1971212,.018);let a=new we(Oh(t.w),$h());a.position.x=-t.w/2,a.userData.noOutline=!0,this.obj.add(s,a),this.place(e.t),this.px=this.x,this.py=this.y}place(e){let t=.5-.5*Math.cos((e/this.period+this.phase)*Math.PI*2);this.x=this.x0+(this.cfg.dx??0)*t,this.y=this.y0+(this.cfg.dy??0)*t}get aabb(){return{x0:this.x-this.w/2,x1:this.x+this.w/2,y0:this.y-this.h,y1:this.y}}step(){let e=this.game,t=e.player,s=this.x,a=this.y;this.px=s,this.py=a,this.place(e.t);let i=this.x,n=this.y;if(!t||t.dead||t.liana){this.riding=!1;return}let r=X.width/2,c=this.w/2,h=t.x+r>s-c+.04&&t.x-r<s+c-.04,l=.08+Math.abs(n-a);if(!(h&&t.vy<=.01&&t.py>=a-l&&t.y<=n+l&&t.y>=n-.7)){this.riding=!1;return}let f=-t.vy,p=this.riding;p&&i!==s&&t.moveX(i-s,e.map);let d=t.y;if(t.y=n,!t.bodyFree()){t.y=d,this.riding=!1;return}t.vy=0,this.riding=!0,t.grounded||(t.grounded=!0,p||t.onLand(f))}sync(e){super.sync(e)}},Ta=new Map;function Oh(o){if(Ta.has(o))return Ta.get(o);let e=[];for(let s=0;s<o;s++){let a=s+.5;e.push(ut(new He(.34,.06,.02),16777215,{p:[a,-.24,.64]})),e.push(ut(new He(.06,.22,.02),16777215,{p:[a,-.3,.64]})),e.push(ut(new bo(.05,8),16777215,{p:[a+.2,-.38,.655]})),e.push(ut(new bo(.05,8),16777215,{p:[a-.2,-.38,.655]}))}let t=ka(e);return Ta.set(o,t),t}var co=class extends xs{constructor(e,t,s="up"){super(e,t.x,t.y);let a=new Be,i=e.level?.def?.biome;this.carved=i==="causeway"||i==="sanctum";let n=s==="right"?-Math.PI/2:s==="down"?Math.PI:0,r=()=>{let f=new Wt;return f.moveTo(0,.36),f.lineTo(.3,.02),f.lineTo(.11,.02),f.lineTo(.11,-.34),f.lineTo(-.11,-.34),f.lineTo(-.11,.02),f.lineTo(-.3,.02),f.closePath(),new $t(f)},c=this.carved?[ut(r(),9406586,{p:[0,.8,.143],r:[0,0,n],s:[1.36,1.3,1]}),ut(r(),1182986,{p:[0,.8,.147],r:[0,0,n],s:[1.2,1.16,1]})]:[],h=new we(ka([ut(new He(1.05,1.3,.28),D.stoneLight,{p:[0,.8,0],r:[0,0,.03]}),ut(new He(1.2,.18,.4),D.stoneDark,{p:[0,.09,0]}),ut(new He(1.12,.12,.34),this.carved?4612159:D.mossJade,{p:[.02,1.49,0],r:[0,0,.03]}),ut(new be(.2,6,4),this.carved?5663546:D.mossLime,{p:[-.35,1.5,.08],s:[1.3,.5,1]}),...c]),r0());h.material=ns(h.material,"tablet"),h.castShadow=!0,h.receiveShadow=!0,At(h,1971212,.018);let l=new Wt;l.moveTo(0,.36),l.lineTo(.3,.02),l.lineTo(.11,.02),l.lineTo(.11,-.34),l.lineTo(-.11,-.34),l.lineTo(-.11,.02),l.lineTo(-.3,.02),l.closePath(),this.arrowMat=new dt({color:D.glyphGlow});let u=new we(new $t(l),this.arrowMat);u.position.set(0,.8,this.carved?.152:.15),s==="right"?u.rotation.z=-Math.PI/2:s==="down"&&(u.rotation.z=Math.PI),u.userData.noOutline=!0,this.arrow=u,a.add(h,u),a.position.z=-1,a.rotation.y=.12,this.obj.add(a)}sync(e,t){super.sync(e);let s=.5+.5*Math.sin(t*4);this.arrow.scale.setScalar(this.carved?.9+s*.05:.92+s*.14),this.arrowMat.color.setHex(D.glyphGlow).multiplyScalar(this.carved?.42+s*.2:.75+s*.5)}};function n0(o,e){switch(e.ch){case"A":return new co(o,e,"up");case">":return new co(o,e,"right");case"V":return new co(o,e,"down");case"H":{let t=(o.level?.def?.movers||[]).find(s=>s.x===e.tx&&s.y===e.ty+1);return t?new Sa(o,t):null}case"L":{let t=o.level?.def?.lianas?.find(s=>s.x===e.tx&&s.y===e.ty);return t?new ci(o,t):null}default:return null}}var a0=new qe,Uh=new st,Ih=new vt,Vh=new j,jh=new j,hi=new V;function ut(o,e,{p:t=[0,0,0],r:s=[0,0,0],s:a=[1,1,1]}={}){let i=o.index?o.toNonIndexed():o;if(i!==o&&o.dispose(),i.deleteAttribute("uv"),a0.compose(Vh.set(t[0],t[1],t[2]),Uh.setFromEuler(Ih.set(s[0],s[1],s[2])),jh.set(a[0],a[1],a[2])),i.applyMatrix4(a0),a[0]*a[1]*a[2]<0){let c=i.attributes.position,h=i.attributes.normal;for(let l=0;l<c.count;l+=3)for(let u of[c,h])for(let f=0;f<3;f++){let p=u.getComponent(l+1,f);u.setComponent(l+1,f,u.getComponent(l+2,f)),u.setComponent(l+2,f,p)}}let n=i.attributes.position.count,r=new Float32Array(n*3);hi.set(e);for(let c=0;c<n;c++)r[c*3]=hi.r,r[c*3+1]=hi.g,r[c*3+2]=hi.b;return i.setAttribute("color",new Me(r,3)),i}function ka(o){let e=Pe(o,!1);for(let t of o)t.dispose();return e.computeBoundingSphere(),e}var Yh=null,Kh=null;function $h(){return Kh??=new dt({color:D.glyphGlow})}function r0(o=!1){return o?We({vertexColors:!0,rim:.7,spec:.25}):Yh??=We({vertexColors:!0,rim:.6,spec:.2})}var l0=1/120,qh=Object.freeze({axisX:()=>0,held:()=>!1,pressed:()=>!1}),Xh=Object.freeze({preset:"explorer",gameSpeed:1,timer:!1,timeLimit:null,maxHearts:3,heartsMode:!0,heartRegenDelay:10,oneHit:!1,invincible:!1,hurtInvulnMul:1.25,pitRescue:!0,pitRescueY:-2,pitRescueHeartCost:0,rescueDuration:1,rescueInvuln:1.5,lives:5,infiniteLives:!0,enemySpeedMul:.8,enemySightMul:.8,enemyTelegraphMul:1.35,enemyHpBonus:0,coyoteMul:1.5,bufferMul:1.4,lianaGrabMul:1.25,frayMul:1.35,crumbleMul:1.35,checkpoints:"all",extraHazards:!1,scoreMul:1,helpOffers:!1,respawnPower:!1,mercyPowerAfterDeaths:null,guideTrail:!1});function Jh(o,e,t,s=.31){let a=Math.floor(t-.01),i=Math.floor(t+.01),n=c=>o.isSolid(c,a)&&!o.isCrumble?.(c,a)||o.isOneWay(c,a);if(!n(Math.floor(e-s))||!n(Math.floor(e+s)))return!1;let r=Math.floor(e);for(let c=0;c<2;c++){if(o.isSolid(r,i+c))return!1;for(let h=-1;h<=1;h++)if(o.isHazard(r+h,i+c)||o.isHazard(r+h,a))return!1}return!0}var ui=class{constructor({renderer:e,R:t,input:s,fx:a,makeHero:i}){this.renderer=e,this.R=t,this.input=s,this.fx=a,this.makeHero=i,this.diff=Xh,this.events=new Co,this.scene=new Ka,this.camera=new ei(16/9),this.entities=[],this.t=0,this.state="play",this.cutscene=!1,this.stats={coins:0,coinsLevel:0,hearts:3,maxHearts:3,rescues:0,elapsed:0,falls:0}}async load(e){this.level=un(e),this.map=this.level.map,this.stats.hearts=this.stats.maxHearts=this.diff.maxHearts;let t=new Set((e.props??[]).map(i=>i.name).filter(i=>No.includes(i)&&i!=="temple_stepped"));e.map.some(i=>i.includes("="))&&t.add("rope_bridge_segment"),await Yi([...t]),this.assets={has:i=>rs(i),clone:i=>Zs(i)};let s=await Pr(this,this.level,{tier:this.R.tierName});this.updaters=s.updaters;let a=this.level.start;this.checkpoint={x:a.x,y:a.y},this.safeGround={x:a.x,y:a.y},this.safeT=0,this.player=new to(this,a.x,a.y),this.hero=await this.makeHero(),this.heroShadow=jr(1),this.scene.add(this.heroShadow);for(let i of this.level.spawns){let n=null;switch(i.ch){case"o":n=new zs(this,i);break;case"K":n=new ho(this,i);break;case"G":n=new Zt(this,i);break;default:n=n0(this,i)}n&&this.addEntity(n)}for(let i of this.entities)i.spawnAt={x:i.x,y:i.y},i instanceof Zt&&(i.bannerY0=i.banner.position.y);this.allEntities=[...this.entities],this.lianas=this.entities.filter(i=>i.isLiana),this.coinCount=this.entities.filter(i=>i instanceof zs).length,this.camera.snap(this.player,this.level),this.wireEvents(),this.fx?.attach?.(this),this.R.setupPost?.(this.scene,this.camera.cam),this.events.emit(ve.LEVEL_START,{id:e.id,name:e.name})}addEntity(e){this.entities.push(e),this.scene.add(e.obj)}wireEvents(){let e=this.events;e.on(ve.DIE,t=>this.onDeath(t)),e.on(ve.SHAKE,t=>this.camera.shake(t.amount??.2)),e.on(ve.RESPAWN,()=>{for(let t of this.lianas??[])t.reset()})}collectCoin(e,t,s=!1){this.stats.coins++,this.stats.coinsLevel++,this.events.emit(ve.COIN,{x:e,y:t,total:this.stats.coins,fromBlock:s})}loseHeart(){this.stats.hearts--,this.events.emit(ve.HEARTS,{hearts:this.stats.hearts,max:this.stats.maxHearts,delta:-1})}addScore(){}stomp(){}onHeadBump(e,t){this.events.emit(ve.BLOCK_HIT,{x:e+.5,y:t,content:"solid"})}setCheckpoint(e,t){this.checkpoint={x:e,y:t},this.safeGround={x:e,y:t},this.events.emit(ve.CHECKPOINT,{x:e,y:t})}restorePower(){return!1}reachGoal(e,t){this.player.liana&&this.player.leaveLiana("goal"),this.state="clear";let s=this.player;this.events.emit(ve.GOAL,{x:e.x,y:s.y,height01:t,goalY:e.y}),this.clearT=0,this.goal=e,this.slideV=Math.min(0,s.vy)}onDeath(e){this.state="dead",this.deadT=0,this.player.vy=14,this.deathCause=e?.cause,this.respawnDelay=this.deathCause==="pit"||this.deathCause==="water"?.9:1.4}respawn(){let e=this.player;e.resetMotion?.(),e.x=e.px=this.checkpoint.x,e.y=e.py=this.checkpoint.y+.01,e.vx=e.vy=0,e.dead=!1,e.power=0,e.invulnT=1,this.stats.hearts=this.diff.maxHearts,this.safeGround={...this.checkpoint},this.camera.snap(e,this.level),this.state="play",this.events.emit(ve.RESPAWN,{x:e.x,y:e.y})}resetLevel(){let e=this.level.start;for(let t of this.allEntities)t.x=t.px=t.spawnAt.x,t.y=t.py=t.spawnAt.y,t instanceof zs?(t.dead=!1,t.popT=-1,t.obj.parent||this.scene.add(t.obj)):t instanceof ho?t.active=!1:t instanceof Zt?(t.taken=!1,t.banner.position.y=t.bannerY0):t.isLiana&&t.reset();this.entities=[...this.allEntities],Object.assign(this.stats,{coins:0,coinsLevel:0,hearts:this.diff.maxHearts,rescues:0,elapsed:0,falls:0}),this.state="play",this.goal=null,this.clearT=0,this.clearStillT=null,this.victoryT=null,this.clearedEmitted=!1,this.rescueTo=null,this.checkpoint={x:e.x,y:e.y},this.safeGround={x:e.x,y:e.y},this.safeT=0,this.player=new to(this,e.x,e.y),this.hero.resetSecondary?.(),this.fx&&(this.fx.n=0),this.camera.snap(this.player,this.level)}finishAtEdge(){let e=this.allEntities.find(i=>i instanceof Zt),t=this.player;t.liana&&t.leaveLiana("goal"),t.resetMotion?.(),e&&(e.taken=!0,this.goal=e);let s=this.level.def.clearStopX??e?.x??t.x,a=e?.y??t.y;t.x=t.px=s,t.y=t.py=a,t.vx=t.vy=0,t.grounded=!0,t.facing=1,t.dead=!1,this.state="clear",this.clearT=2,this.clearStillT=2,this.victoryT=2,this.clearedEmitted=!0,this.camera.snap(t,this.level);for(let i of this.lianas)i.step(1/120)}isTempStone(){return!1}isDeadEnd(){return!1}trackSafeGround(e){let t=this.player;this.safeT=t.grounded?this.safeT+e:0,!(this.safeT<.15||!Jh(this.map,t.x,t.y))&&(this.safeGround.x=t.x,this.safeGround.y=t.y)}startRescue(e,t=null){if(!this.diff.pitRescue&&!t?.to||this.state!=="play")return!1;this.state="rescue",this.rescueT=0,this.rescueFrom={x:e.x,y:e.y},t?.to&&(this.rescueTo=t.to),e.resetMotion?.(),e.dead=!1;let s=this.rescueTo??this.safeGround;return this.stats.falls++,this.events.emit(ve.RESCUE,{phase:"start",x:s.x,y:s.y,fromX:e.x,fromY:e.y}),!0}stepRescue(e){let t=this.player,s=this.diff,a=this.rescueFrom,i=this.rescueTo??this.safeGround;this.rescueT+=e;let n=Math.min(1,this.rescueT/s.rescueDuration),r=n*n*(3-2*n);t.px=t.x,t.py=t.y,t.x=a.x+(i.x-a.x)*r,t.y=a.y+(i.y+.4-a.y)*r+Math.sin(r*Math.PI)*2.5,t.vx=(t.x-t.px)/e,t.vy=(t.y-t.py)/e,Math.abs(i.x-a.x)>.05&&(t.facing=Math.sign(i.x-a.x)),t.grounded=!1,!(n<1)&&(t.x=t.px=i.x,t.y=t.py=i.y,t.vx=t.vy=0,t.grounded=!0,t.invulnT=s.rescueInvuln,this.rescueTo=null,this.stats.rescues++,this.state="play",this.events.emit(ve.RESCUE,{phase:"end",x:i.x,y:i.y}))}step(e){for(let t of this.entities)t.px=t.x,t.py=t.y;if(this.t+=e,this.state==="play"){if(this.player.step(e,this.cutscene?qh:this.input),this.state==="rescue"){this.camera.update(e,this.player,this.level),this.fx?.step?.(e);return}for(let t of this.entities)t.dead||t.step(e);this.entities.some(t=>t.dead)&&(this.entities=this.entities.filter(t=>!t.dead)),this.stats.elapsed+=e,this.trackSafeGround(e)}else if(this.state==="rescue")this.stepRescue(e);else if(this.state==="dead"){this.deadT+=e;let t=this.player;this.deadT>.35&&(t.vy-=40*e,t.y+=t.vy*e),this.deadT>(this.respawnDelay??1.4)&&this.respawn()}else if(this.state==="clear"){this.clearT+=e;let t=this.player,s=this.goal;if(t.px=t.x,t.py=t.y,this.clearT<1.2){let a=s.x-.45-t.x;t.x+=Math.abs(a)<.005?a:a*(1-Math.exp(-e/.04));let i=s.y+Vt.grab+.3,n=t.y>i?16:7;this.slideV=Math.max(-n,(this.slideV??0)-e*(t.y>i?60:40)),t.y=Math.max(s.y,t.y+this.slideV*e),t.vx=0,t.vy=0,t.grounded=t.y<=s.y+.01}else{let a=this.level.def.clearStopX??1/0;t.vx=t.x<a-.02?Math.min(4.2,(a-t.x)*5+.6):0,t.x=Math.min(a,t.x+t.vx*e),t.y=Math.max(s.y,t.y-e*9),t.grounded=t.y<=s.y+.01,t.facing=1,t.vx===0&&this.clearStillT==null&&(this.clearStillT=this.clearT)}for(let a of this.entities)!a.dead&&a instanceof Zt&&a.step(e);for(let a of this.lianas)a.step(e);this.clearStillT!=null&&this.clearT-this.clearStillT>.15&&!this.clearedEmitted&&(this.clearedEmitted=!0,this.victoryT=this.clearT,this.events.emit(ve.LEVEL_CLEAR,{id:this.level.def.id,coins:this.stats.coinsLevel,coinsTotal:this.coinCount,elapsed:+this.stats.elapsed.toFixed(2),falls:this.stats.falls}))}this.camera.update(e,this.player,this.level),this.fx?.step?.(e)}pose(e,t){let s=this.player,a=this.t-(1-e)*l0;this.renderT=a,this.camera.interpolate(e);let i=Ee.lerp(s.px,s.x,e),n=Ee.lerp(s.py,s.y,e);if(!this.hero.claimed){this.heroShadow.visible=!1,this.poseWorld(e,t,a);return}let r=s.pvisTh+(s.visTh-s.pvisTh)*e;if(r!==0){let p=n+X.height/2,d=i-ee.bodyMid*Math.sin(r),y=p+ee.bodyMid*Math.cos(r)-ee.handY,E=this.t-s.lianaCatchT;if(E<.4){let v=Math.exp(-E/.06);d+=s.lianaSnapX*v,y+=s.lianaSnapY*v}let g=e0(s,a);g&&(d+=g*Math.sin(r),y-=g*Math.cos(r)),this.hero.root.position.set(d,y,0)}else this.hero.root.position.set(i,n,0);let c=s.doomT>=0?this.state==="dead"?1:Math.min(1,(s.doomT+e*l0)/Qo.fade):0;c>0?(this.hero.root.position.y-=.8*c,this.hero.root.scale.setScalar(1-.7*c*c)):this.hero.root.scale.x!==1&&this.hero.root.scale.setScalar(1),this.hero.setFacing(s.facing);let h=s.invulnT>0&&Math.sin(a*40)>0;this.hero.root.visible=!this.hideHero&&!h&&c<1;let l=s.animState(this.state==="dead",this.victoryT!=null?"victory":void 0);l.swingTh=r,this.hero.update(t,l);let u=Math.floor(s.y+.01);for(;u>-3&&!this.map.isSolid(Math.floor(s.x),u-1)&&!this.map.isOneWay(Math.floor(s.x),u-1);)u--;this.heroShadow.visible=!this.hideHero&&u>-3&&this.state!=="dead"&&!(s.doomT>=0),this.heroShadow.position.set(i,u+.03,.1);let f=Math.max(0,s.y-u);this.heroShadow.scale.setScalar(Math.max(.35,1-f*.08)),this.heroShadow.material.opacity=Math.max(.25,1-f*.1),this.poseWorld(e,t,a)}poseWorld(e,t,s){for(let a of this.entities)a.sync(e,s);for(let a of this.updaters)a(s,t);dn(this.camera.cam,this.sunDir,s),this.hero.updateUniforms?.(this.camera.cam,this.sunDir,s),this.fx?.render?.(e,t,this.camera.cam)}render(e,t){this.pose(e,t),this.R.render(this.scene,this.camera.cam)}resize(e,t){this.camera.setAspect(e/t)}dispose(){try{this.env?.dispose?.()}catch(t){console.warn("[env] dispose",t)}this.events.clear(),this.fx?.clear?.();let e=this.hero?.claimed;this.hero?.release?.(),e&&this.hero.root.parent===this.scene&&this.scene.remove(this.hero.root),this.R?.disposeScene?.(this.scene),this.scene.clear()}};var c0=()=>"",Zh=o=>String(o),Ls=900,fi=1.55,Ue={PUFF:0,STAR:1,LEAF:2,RING:3,STREAK:4,FLAME:5,CONFETTI:6,DROP:7,FLASH:8},pt=Math.PI*2,h0=[15004394,13625052,16054512],I=Math.random,pi=new V,u0=new Map;function Qh(o){let e=u0.get(o);return e||(pi.set(o),e=new Float32Array([pi.r,pi.g,pi.b]),u0.set(o,e)),e}var di=class{constructor(){let e=new an;e.setAttribute("position",new Ae([-.5,-.5,0,.5,-.5,0,.5,.5,0,-.5,.5,0],3)),e.setIndex([0,1,2,0,2,3]),this.aPos=new Float32Array(Ls*3),this.aCol=new Float32Array(Ls*3),this.aMisc=new Float32Array(Ls*4),this.aExt=new Float32Array(Ls*4);let t=(i,n)=>new yo(i,n).setUsage(Bt);e.setAttribute("iPos",t(this.aPos,3)),e.setAttribute("iCol",t(this.aCol,3)),e.setAttribute("iMisc",t(this.aMisc,4)),e.setAttribute("iExt",t(this.aExt,4)),e.instanceCount=0;let s=new ze({vertexShader:`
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
        }`,transparent:!0,depthWrite:!1,blending:za,blendEquation:La,blendSrc:Pa,blendDst:Ga});this.mesh=new we(e,s),this.mesh.frustumCulled=!1,this.mesh.renderOrder=10,this.geo=e;let a=()=>new Float32Array(Ls);this.n=0,this.x=a(),this.y=a(),this.z=a(),this.vx=a(),this.vy=a(),this.vz=a(),this.grav=a(),this.drag=a(),this.s0=a(),this.s1=a(),this.rot=a(),this.vr=a(),this.life=a(),this.age=a(),this.cr=a(),this.cg=a(),this.cb=a(),this.shape=a(),this.aspect=a(),this.add=a(),this.flut=a(),this.seed=a(),this.align=a(),this.fields=[this.x,this.y,this.z,this.vx,this.vy,this.vz,this.grav,this.drag,this.s0,this.s1,this.rot,this.vr,this.life,this.age,this.cr,this.cg,this.cb,this.shape,this.aspect,this.add,this.flut,this.seed,this.align],this.density=1,this.onStep=[],this.onFrame=[],this.popups=[],this.layer=null,this.flyPool=[],this.flies=[],this._v=new j}attach(e){this.game=e,e.scene.add(this.mesh),e.R?.tierName==="low"&&(this.density=.6);let t=e.events;t.on("score",s=>{s.popup!==!1&&this.popup(s.x,s.y,s.amount)}),t.on("gem",s=>this.popup(s.x,s.y+.6,c0("pop.idol"),"idol")),t.on("powerup",s=>this.popup(s.x,s.y+1.2,c0("pop.charm"),"power"))}emit(e,t,s,a,i,n,r,c,h,l){if(this.n>=Ls)return-1;let u=this.n++,f=Qh(l);return this.x[u]=t,this.y[u]=s,this.z[u]=a,this.vx[u]=i,this.vy[u]=n,this.vz[u]=0,this.grav[u]=0,this.drag[u]=2,this.s0[u]=c,this.s1[u]=h,this.rot[u]=0,this.vr[u]=0,this.life[u]=r,this.age[u]=0,this.cr[u]=f[0],this.cg[u]=f[1],this.cb[u]=f[2],this.shape[u]=e,this.aspect[u]=1,this.add[u]=0,this.flut[u]=0,this.seed[u]=I()*pt,this.align[u]=0,u}kill(e){let t=--this.n;if(e===t)return;let s=this.fields;for(let a=0;a<s.length;a++)s[a][e]=s[a][t]}count(e){return Math.max(1,Math.round(e*this.density))}dust(e,t,s=6,a=D.dust??15918792,i=1){for(let n=this.count(s);n-- >0;){let r=(I()-.5)*Math.PI,c=this.emit(Ue.PUFF,e+(I()-.5)*.4,t+.1,.2+I()*.4,Math.sin(r)*(2+I()*2.5),.8+I()*1.6,.35+I()*.3,(.35+I()*.25)*i,.05,a);c>=0&&(this.drag[c]=5,this.grav[c]=-1.5)}}landDust(e,t,s){let a=this.count(4+s*10);for(let i=0;i<a;i++){let n=i%2?1:-1,r=(3+s*7)*(.5+I()*.7),c=this.emit(Ue.PUFF,e+n*(.2+I()*.2),t+.08,.15+I()*.5,n*r,.4+I()*(1+s*2),.35+I()*.3+s*.2,(.28+I()*.2)*(.8+s*.8),.06,15852482);c>=0&&(this.drag[c]=6,this.grav[c]=-1.2,this.rot[c]=I()*pt)}if(s>.55){this.ground(e,t+.05,.4,2.4+s*1.5,16773584,.35);for(let i=this.count(4+s*4);i-- >0;){let n=this.emit(Ue.DROP,e+(I()-.5)*.6,t+.1,.4,(I()-.5)*6,3+I()*4,.5+I()*.3,.12,.08,D.stoneMid??10127984);n>=0&&(this.grav[n]=24,this.drag[n]=1)}}}jumpDust(e,t,s){let a=this.count(s==="spring"?3:5);for(let i=0;i<a;i++){let n=i%2?1:-1,r=this.emit(Ue.PUFF,e+n*.15,t+.05,.3+I()*.3,n*(1.5+I()*2),-.2+I()*.6,.3+I()*.2,.3+I()*.15,.05,15852482);r>=0&&(this.drag[r]=6)}s==="spring"&&this.ground(e,t+.2,.5,2.6,D.flowerRed??14700586,.3,.6)}wallKick(e,t,s){let a=e+s*.35;for(let i=this.count(5);i-- >0;){let n=this.emit(Ue.PUFF,a,t+.4+I()*.8,fi,-s*(1.5+I()*2.5),(I()-.3)*2,.35+I()*.2,.3+I()*.15,.05,15391672);n>=0&&(this.drag[n]=5)}this.streaks(a,t+.8,4,16773312,-s,.6,7)}runPuff(e,t,s,a=1){let i=this.emit(Ue.PUFF,e-s*.25,t+.08,.2+I()*.4,-s*(.6+I()*1.2)*a,.5+I()*.9,.35+I()*.25,(.18+I()*.16)*(.7+a*.5),.36*a,15720639);i>=0&&(this.drag[i]=4,this.grav[i]=-.8,this.rot[i]=I()*pt)}skidSmoke(e,t,s){let a=this.emit(Ue.PUFF,e+s*.3,t+.06,.2+I()*.5,s*(1+I()*2),.6+I()*1.2,.45+I()*.25,.22+I()*.12,.5,15064267);a>=0&&(this.drag[a]=3.5,this.grav[a]=-1.5,this.rot[a]=I()*pt),I()<.35&&this.streaks(e+s*.2,t+.05,1,16773832,-s,.25,6)}wallSlide(e,t,s,a){let i=e+s*.33,n=t+.25,r=this.emit(Ue.PUFF,i,n+I()*.15,fi,-s*(.6+I()*1),.5+I()*.9,.45+I()*.25,.26+I()*.14,.55,I()<.5?13217408:14864292);if(r>=0&&(this.drag[r]=4,this.grav[r]=-.6,this.rot[r]=I()*pt),I()<.45){let c=this.emit(Ue.PUFF,i,t+1+I()*.2,fi,-s*(.4+I()*.6),.3+I()*.5,.35+I()*.2,.18+I()*.1,.36,14074263);c>=0&&(this.drag[c]=4,this.grav[c]=-.4,this.rot[c]=I()*pt)}if(I()<.5){let c=this.emit(Ue.STREAK,i,n+.1,fi,-s*(1+I()*2),1.5+I()*2.5,.18+I()*.12,.2,.08,I()<.5?16769674:16757575);c>=0&&(this.grav[c]=14,this.drag[c]=2,this.align[c]=1,this.aspect[c]=.22,this.add[c]=.9)}}sparkle(e,t,s=8,a=D.goldLight,i=1){for(let n=0,r=this.count(s);n<r;n++){let c=n/r*pt+I()*.4,h=(3+I()*3)*i,l=this.emit(Ue.STAR,e,t,.5,Math.cos(c)*h,Math.sin(c)*h,.45+I()*.25,.45,0,a);l>=0&&(this.drag[l]=4,this.rot[l]=I(),this.vr[l]=6,this.add[l]=.6)}}streaks(e,t,s,a,i=0,n=.5,r=9){for(let c=0,h=this.count(s);c<h;c++){let l=I()*pt;i&&(l=(i>0?0:Math.PI)+(I()-.5)*1.6);let u=r*(.6+I()*.6),f=this.emit(Ue.STREAK,e,t,.55,Math.cos(l)*u,Math.sin(l)*u,.18+I()*.14,n,n*.3,a);f>=0&&(this.drag[f]=6,this.align[f]=1,this.aspect[f]=.16,this.add[f]=.85,this.grav[f]=6)}}ring(e,t,s,a,i,n=.35,r=.7){let c=this.emit(Ue.RING,e,t,.6,0,0,n,s,a,i);return c>=0&&(this.add[c]=r),c}ground(e,t,s,a,i,n=.35,r=.3){let c=this.ring(e,t,s,a,i,n,r);c>=0&&(this.aspect[c]=.28)}flash(e,t,s,a,i=.16){let n=this.emit(Ue.FLASH,e,t,.7,0,0,i,s,s*1.3,a);n>=0&&(this.add[n]=1)}stompBurst(e,t,s=1,a){let i=Math.min(6,s);this.flash(e,t,1.4+i*.2,16774336,.12),this.ring(e,t,.4,2.4+i*.35,16773296,.3,.8),this.sparkle(e,t,5+i,16769146,.9),this.streaks(e,t,6+i,16777215,0,.55,10);for(let n=this.count(6);n-- >0;){let r=I()*pt,c=3+I()*4,h=this.emit(Ue.LEAF,e,t,.4,Math.cos(r)*c,Math.sin(r)*c+2,.55+I()*.3,.3,.1,a?a[n%a.length]:n%2?D.grassTip:D.leafTeal);h>=0&&(this.drag[h]=3,this.grav[h]=12,this.rot[h]=I()*6,this.vr[h]=10)}}burst(e,t,s=10,a){for(let i=this.count(s);i-- >0;){let n=I()*pt,r=3+I()*4,c=this.emit(Ue.LEAF,e,t,.4,Math.cos(n)*r,Math.sin(n)*r+2,.5+I()*.3,.3,.05,a?a[i%a.length]:i%2?D.grassTip:D.leafTeal);c>=0&&(this.drag[c]=3,this.grav[c]=12,this.rot[c]=I()*6,this.vr[c]=10)}this.flash(e,t,1.6,16777215,.16)}chips(e,t,s,a=D.stoneMid??10127984,i=5){for(let n=this.count(s);n-- >0;){let r=this.emit(Ue.CONFETTI,e+(I()-.5)*.6,t,.45,(I()-.5)*5,i*(.5+I()*.7),.5+I()*.3,.14+I()*.08,.1,a);r>=0&&(this.grav[r]=26,this.drag[r]=1,this.rot[r]=I()*pt,this.vr[r]=(I()-.5)*20)}}implode(e,t,s=6,a=13482138,i=.9,n=.35){for(let r=this.count(s);r-- >0;){let c=r/s*pt+I()*.5,h=Math.cos(c)*i,l=Math.sin(c)*i*.6,u=this.emit(Ue.PUFF,e+h,t+l,.5,-h/n,-l/n,n,.3,.12,a);u>=0&&(this.drag[u]=0,this.add[u]=.15)}}leaves(e,t,s,a=.8){let i=[D.grassTip??10275898,D.leafTeal??3116906,D.grassMid??5941306,D.flowerOrange??15764004];for(let n=this.count(s);n-- >0;){let r=this.emit(Ue.LEAF,e+(I()-.5)*a,t+I()*.3,.3+I()*.5,(I()-.5)*2.2,1.5+I()*2.5,1.2+I()*.9,.26+I()*.12,.2,i[n%(I()<.15?4:3)]);r>=0&&(this.grav[r]=5,this.drag[r]=2.5,this.flut[r]=1.6+I()*1.4,this.rot[r]=I()*pt,this.vr[r]=(I()-.5)*6)}}flame(e,t,s=.5,a=16747036){let i=this.emit(Ue.FLAME,e+(I()-.5)*s*.35,t,.25,(I()-.5)*.4,1.2+I()*1.2,.35+I()*.25,s*(.85+I()*.4),s*.3,I()<.3?16734740:a);i>=0&&(this.drag[i]=1.5,this.grav[i]=-1.5,this.add[i]=.45,this.flut[i]=.5,this.aspect[i]=1.4)}ember(e,t,s=16760896){let a=this.emit(Ue.FLASH,e,t,.5,(I()-.5)*.8,1+I()*1.6,.5+I()*.4,.2+I()*.12,.02,s);a>=0&&(this.drag[a]=1.5,this.add[a]=1,this.flut[a]=.8)}confetti(e,t,s,a=1){let i=[D.heroScarf??14168620,D.gold??15905076,D.jade??3129231,D.flowerOrange??15764004,D.flowerMagenta??13648010,16774360];for(let n=this.count(s);n-- >0;){let r=Math.PI/2+(I()-.5)*1.8*a,c=7+I()*8,h=this.emit(Ue.CONFETTI,e,t,.3+I()*.8,Math.cos(r)*c,Math.sin(r)*c,2+I()*1.4,.2+I()*.08,.16,i[n%i.length]);h>=0&&(this.grav[h]=9,this.drag[h]=2.2,this.flut[h]=1.2+I(),this.rot[h]=I()*pt,this.vr[h]=(I()-.5)*14,this.aspect[h]=.6)}}splash(e,t,s=1,a=0){let i=[D.waterShallow??8380624,15400955,D.waterMid??3125416];for(let n=this.count(18*s+a*16);n-- >0;){let r=n<a*16,c=Math.PI/2+(I()-.5)*(r?.5:1.5),h=r?11+I()*7:(5+I()*7)*s,l=this.emit(Ue.DROP,e+(I()-.5)*.5,t,.4+I()*.4,Math.cos(c)*h,Math.sin(c)*h,.6+I()*.4,.14+I()*.12,.08,i[n%3]);l>=0&&(this.grav[l]=26,this.drag[l]=.8,this.add[l]=.25)}this.ground(e,t+.05,.5,3.4*s,14680056,.55,.4),this.ground(e,t+.05,.3,2*s,14680056,.75,.4);for(let n=this.count(5+a*6);n-- >0;){let r=n<a*6?6+I()*8:1+I()*2,c=this.emit(Ue.PUFF,e+(I()-.5)*.8,t+.2,.5,(I()-.5)*2,r,.6+I()*.3,.4,.9,15400955);c>=0&&(this.drag[c]=2.2,this.grav[c]=3,this.add[c]=.2)}}mistSwallow(e,t,s=0,a=-8){for(let i=this.count(10);i-- >0;){let n=i/10*pt+I()*.4,r=.4+I()*.4,c=this.emit(Ue.PUFF,e+Math.cos(n)*r,t+.5+Math.sin(n)*r*.8,.6+I()*.5,s*.9+Math.cos(n)*1.2,a*.9+Math.sin(n)*1.2,.5+I()*.2,.4+I()*.2,1.3+I()*.5,h0[i%3]);c>=0&&(this.drag[c]=1.2,this.rot[c]=I()*pt,this.add[c]=.1)}}mistPuff(e,t,s,a,i){let n=this.emit(Ue.PUFF,e+(I()-.5)*.9,t+.2+I()*1.4,.7+I()*.4,s*.95,a*.95+(I()-.3)*1.5,.35+I()*.15,.5+i*.4,1.1+i*.9,h0[Math.floor(I()*3)]);n>=0&&(this.drag[n]=.6,this.grav[n]=0,this.rot[n]=I()*pt,this.add[n]=.08)}popup(e,t,s,a=""){if(!this.layer)return;let i=document.createElement("div");i.className="popup "+a,i.textContent=typeof s=="number"?Zh(s):s,this.layer.appendChild(i);let n=0;for(let r of this.popups)r.t<.45&&Math.abs(r.x-e)<1.3&&Math.abs(r.y+r.stack-(t+n))<.5&&(n=r.y+r.stack-t+.55);this.popups.push({el:i,x:e,y:t,t:0,stack:n,lift:0,w:0,h:0})}coinFly(e,t){if(!this.layer||this.flies.length>10)return;let s=this.flyPool.pop();s||(s=document.createElement("div"),s.style.cssText="position:absolute;left:0;top:0;width:22px;height:22px;margin:-11px 0 0 -11px;border-radius:50%;pointer-events:none;will-change:transform,opacity;background:radial-gradient(circle at 35% 30%,#fff6b0 0,#ffc21a 55%,#c77800 100%);border:2px solid #6a3a00;box-shadow:0 0 10px rgba(255,210,90,.8)"),this.layer.appendChild(s);let i=(document.querySelector("#coins .ico")||document.getElementById("coins"))?.getBoundingClientRect?.();this.flies.push({el:s,x:e,y:t,t:0,tx:i?i.left+i.width/2:60,ty:i?i.top+i.height/2:30,sx:0,sy:0,init:!1})}step(e){for(let s=0;s<this.onStep.length;s++)this.onStep[s](e);let t=0;for(;t<this.n;){let s=this.age[t]+=e;if(s>=this.life[t]){this.kill(t);continue}let a=Math.exp(-this.drag[t]*e);this.vx[t]*=a,this.vy[t]=this.vy[t]*a-this.grav[t]*e;let i=0;this.flut[t]&&(i=Math.sin(s*5.5+this.seed[t])*this.flut[t]),this.x[t]+=(this.vx[t]+i)*e,this.y[t]+=this.vy[t]*e,this.z[t]+=this.vz[t]*e,this.rot[t]+=this.vr[t]*e,t++}}render(e,t,s){for(let l=0;l<this.onFrame.length;l++)this.onFrame[l](t,s);let a=this.n,i=this.aPos,n=this.aCol,r=this.aMisc,c=this.aExt;for(let l=0;l<a;l++){let u=this.age[l]/this.life[l],f=this.shape[l],p=l*3,d=l*4;i[p]=this.x[l],i[p+1]=this.y[l],i[p+2]=this.z[l],n[p]=this.cr[l],n[p+1]=this.cg[l],n[p+2]=this.cb[l];let y,E,g=this.rot[l],v=this.aspect[l];if(f===Ue.RING){let m=1-(1-u)*(1-u)*(1-u);y=this.s0[l]+(this.s1[l]-this.s0[l])*m,E=Math.pow(1-u,1.5)}else if(f===Ue.STAR)y=(this.s0[l]+(this.s1[l]-this.s0[l])*u)*(Math.sin(Math.min(1,u*1.4)*Math.PI)+.2),E=1-u*u*u;else if(f===Ue.FLASH)y=this.s0[l]+(this.s1[l]-this.s0[l])*u,E=1-u;else if(f===Ue.PUFF){let m=Math.min(1,u*5);y=(this.s0[l]+(this.s1[l]-this.s0[l])*u)*(.55+.45*m),E=1-u*u}else y=this.s0[l]+(this.s1[l]-this.s0[l])*u,E=1-u*u*u;if(this.align[l]){let m=this.vx[l],b=this.vy[l],x=Math.sqrt(m*m+b*b);g=Math.atan2(b,m),y*=.6+Math.min(1.6,x*.09)}else f===Ue.CONFETTI&&this.flut[l]&&(v=.25+Math.abs(Math.cos(this.age[l]*9+this.seed[l]))*.75);r[d]=y,r[d+1]=E,r[d+2]=g,r[d+3]=f,c[d]=v,c[d+1]=this.add[l],c[d+2]=u,c[d+3]=f===Ue.CONFETTI?Math.abs(Math.cos(this.age[l]*9+this.seed[l])):this.seed[l]}this.geo.instanceCount=a;let h=this.geo.attributes;this.upload(h.iPos,a*3),this.upload(h.iCol,a*3),this.upload(h.iMisc,a*4),this.upload(h.iExt,a*4),this.renderDom(t,s)}upload(e,t){t!==0&&(e.clearUpdateRanges&&(e.clearUpdateRanges(),e.addUpdateRange(0,t)),e.needsUpdate=!0)}renderDom(e,t){if(!this.popups.length&&!this.flies.length)return;let s=this._v,a=innerWidth,i=innerHeight,n=this.game?.player,r=this.game?.camera,c=r?.halfH?i/(2*r.halfH):40;for(let h=this.popups.length-1;h>=0;h--){let l=this.popups[h];if(l.t+=e,l.t>1){l.el.remove(),this.popups[h]=this.popups[this.popups.length-1],this.popups.pop();continue}if(n&&!n.dead&&n.x>-100){l.w||(l.w=(l.el.offsetWidth||40)/2/c,l.h=(l.el.offsetHeight||20)/2/c);let y=l.y+l.lift+l.t*1.6;Math.abs(l.x-n.x)<.5+l.w&&y-l.h<n.y+2&&y+l.h+l.stack>n.y-.1&&(l.lift+=n.y+2.05+l.h-y,l.near=!0)}s.set(l.x,l.y+l.stack+l.lift+l.t*1.6,.5).project(t);let u=(s.x*.5+.5)*a,f=(-s.y*.5+.5)*i,p=l.t<.12?.6+l.t/.12*.7:l.t<.22?1.3-(l.t-.12)/.1*.3:1;l.el.style.transform=`translate(${u}px, ${f}px) translate(-50%, -50%) scale(${p})`;let d=l.near?.55:.7;l.el.style.opacity=l.t>d?String(Math.max(0,1-(l.t-d)/(1-d))):"1"}for(let h=this.flies.length-1;h>=0;h--){let l=this.flies[h];l.init||(s.set(l.x,l.y,.5).project(t),l.sx=(s.x*.5+.5)*a,l.sy=(-s.y*.5+.5)*i,l.init=!0),l.t+=e;let u=.5,f=Math.min(1,l.t/u),p=f*f*(3-2*f),d=l.sx+(l.tx-l.sx)*p,y=l.sy+(l.ty-l.sy)*p-Math.sin(f*Math.PI)*60,E=1-.35*f;l.el.style.transform=`translate(${d}px, ${y}px) scale(${E})`,l.el.style.opacity=f>.9?String((1-f)*10):"1",f>=1&&(l.el.remove(),this.flyPool.push(l.el),this.flies[h]=this.flies[this.flies.length-1],this.flies.pop(),this.onCoinArrive?.())}}clear(){this.n=0,this.geo.instanceCount=0;for(let e of this.popups)e.el.remove();this.popups=[];for(let e of this.flies)e.el.remove();this.flies=[],this.onStep.length=0,this.onFrame.length=0}};var Ps={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var Tt=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},eu=new on(-1,1,1,-1,0,1),Ra=class extends Ve{constructor(){super(),this.setAttribute("position",new Ae([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new Ae([0,2,0,0,2,0],2))}},tu=new Ra,Qt=class{constructor(e){this._mesh=new we(tu,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,eu)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var es=class extends Tt{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof ze?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=xt.clone(e.uniforms),this.material=new ze({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Qt(this.material)}render(e,t,s){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=s.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var uo=class extends Tt{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,s){let a=e.getContext(),i=e.state;i.buffers.color.setMask(!1),i.buffers.depth.setMask(!1),i.buffers.color.setLocked(!0),i.buffers.depth.setLocked(!0);let n,r;this.inverse?(n=0,r=1):(n=1,r=0),i.buffers.stencil.setTest(!0),i.buffers.stencil.setOp(a.REPLACE,a.REPLACE,a.REPLACE),i.buffers.stencil.setFunc(a.ALWAYS,n,4294967295),i.buffers.stencil.setClear(r),i.buffers.stencil.setLocked(!0),e.setRenderTarget(s),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),i.buffers.color.setLocked(!1),i.buffers.depth.setLocked(!1),i.buffers.color.setMask(!0),i.buffers.depth.setMask(!0),i.buffers.stencil.setLocked(!1),i.buffers.stencil.setFunc(a.EQUAL,1,4294967295),i.buffers.stencil.setOp(a.KEEP,a.KEEP,a.KEEP),i.buffers.stencil.setLocked(!0)}},mi=class extends Tt{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var gi=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let s=e.getSize(new Ge);this._width=s.width,this._height=s.height,t=new Kt(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:Yt}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new es(Ps),this.copyPass.material.blending=Ha,this.timer=new nn}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),s=!1;for(let a=0,i=this.passes.length;a<i;a++){let n=this.passes[a];if(n.enabled!==!1){if(n.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(a),n.render(this.renderer,this.writeBuffer,this.readBuffer,e,s),n.needsSwap){if(s){let r=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(r.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),c.setFunc(r.EQUAL,1,4294967295)}this.swapBuffers()}uo!==void 0&&(n instanceof uo?s=!0:n instanceof mi&&(s=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new Ge);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let s=this._width*this._pixelRatio,a=this._height*this._pixelRatio;this.renderTarget1.setSize(s,a),this.renderTarget2.setSize(s,a);for(let i=0;i<this.passes.length;i++)this.passes[i].setSize(s,a)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var vi=class extends Tt{constructor(e,t,s=null,a=null,i=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=s,this.clearColor=a,this.clearAlpha=i,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new V}render(e,t,s){let a=e.autoClear;e.autoClear=!1;let i,n;this.overrideMaterial!==null&&(n=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(i=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:s),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(i),this.overrideMaterial!==null&&(this.scene.overrideMaterial=n),e.autoClear=a}};var f0={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new V(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var Gs=class o extends Tt{constructor(e,t=1,s,a){super(),this.strength=t,this.radius=s,this.threshold=a,this.resolution=e!==void 0?new Ge(e.x,e.y):new Ge(256,256),this.clearColor=new V(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let i=Math.round(this.resolution.x/2),n=Math.round(this.resolution.y/2);this.renderTargetBright=new Kt(i,n,{type:Yt,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let l=0;l<this.nMips;l++){let u=new Kt(i,n,{type:Yt,depthBuffer:!1});u.texture.name="UnrealBloomPass.h"+l,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);let f=new Kt(i,n,{type:Yt,depthBuffer:!1});f.texture.name="UnrealBloomPass.v"+l,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),i=Math.round(i/2),n=Math.round(n/2)}let r=f0;this.highPassUniforms=xt.clone(r.uniforms),this.highPassUniforms.luminosityThreshold.value=a,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new ze({uniforms:this.highPassUniforms,vertexShader:r.vertexShader,fragmentShader:r.fragmentShader}),this.separableBlurMaterials=[];let c=[6,10,14,18,22];i=Math.round(this.resolution.x/2),n=Math.round(this.resolution.y/2);for(let l=0;l<this.nMips;l++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(c[l])),this.separableBlurMaterials[l].uniforms.invSize.value=new Ge(1/i,1/n),i=Math.round(i/2),n=Math.round(n/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let h=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=h,this.bloomTintColors=[new j(1,1,1),new j(1,1,1),new j(1,1,1),new j(1,1,1),new j(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=xt.clone(Ps.uniforms),this.blendMaterial=new ze({uniforms:this.copyUniforms,vertexShader:Ps.vertexShader,fragmentShader:Ps.fragmentShader,premultipliedAlpha:!0,blending:Et,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new V,this._oldClearAlpha=1,this._basic=new dt,this._fsQuad=new Qt(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let s=Math.round(e/2),a=Math.round(t/2);this.renderTargetBright.setSize(s,a);for(let i=0;i<this.nMips;i++)this.renderTargetsHorizontal[i].setSize(s,a),this.renderTargetsVertical[i].setSize(s,a),this.separableBlurMaterials[i].uniforms.invSize.value=new Ge(1/s,1/a),s=Math.round(s/2),a=Math.round(a/2)}render(e,t,s,a,i){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let n=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),i&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=s.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=s.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let r=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this._fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=r.texture,this.separableBlurMaterials[c].uniforms.direction.value=o.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[c]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=o.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[c]),e.clear(),this._fsQuad.render(e),r=this.renderTargetsVertical[c];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,i&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(s),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=n}_getSeparableBlurMaterial(e){let t=[],s=e/3;for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(s*s))/s);let a=[],i=[];for(let n=1;n<e;n+=2){let r=t[n],c=n+1<e?t[n+1]:0,h=r+c;a.push((n*r+(n+1)*c)/h),i.push(h)}return new ze({defines:{KERNEL_PAIRS:a.length},uniforms:{colorTexture:{value:null},invSize:{value:new Ge(.5,.5)},direction:{value:new Ge(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:a},gaussianWeights:{value:i}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new ze({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};Gs.BlurDirectionX=new Ge(1,0);Gs.BlurDirectionY=new Ge(0,1);var fo={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var xi=class extends Tt{constructor(){super(),this.isOutputPass=!0,this.uniforms=xt.clone(fo.uniforms),this.material=new en({name:fo.name,uniforms:this.uniforms,vertexShader:fo.vertexShader,fragmentShader:fo.fragmentShader}),this._fsQuad=new Qt(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,s){this.uniforms.tDiffuse.value=s.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Ya.getTransfer(this._outputColorSpace)===ja&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Da?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===Fa?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===Ba?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Wa?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Oa?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===go?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Na&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var p0={name:"FXAAShader",uniforms:{tDiffuse:{value:null},resolution:{value:new Ge(1/1024,1/512)}},vertexShader:`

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

		}`};var yi=class extends es{constructor(){super(p0)}setSize(e,t){this.material.uniforms.resolution.value.set(1/e,1/t)}};var su={name:"JungleGrade",uniforms:{tDiffuse:{value:null},uShadowTint:{value:new j(.82,.98,1.1)},uHighTint:{value:new j(1.05,1,.92)},uContrast:{value:.12},uSat:{value:1.08},uVignette:{value:.32},uSunUV:{value:new Ge(.18,.88)},uSunVis:{value:1},uAspect:{value:16/9},uVeil:{value:.16}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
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
}`};function d0(o){let{renderer:e,scene:t,camera:s}=o,a=o.tier??"high";if(a==="low")return{enabled:!1,render(){e.render(t,s)},setSize(){},dispose(){}};let i=a==="high",n=e.getSize(new Ge),r=e.getPixelRatio(),c=new Kt(n.x*r,n.y*r,{type:Yt,samples:i?4:0}),h=new gi(e,c);h.addPass(new vi(t,s));let l=null;i&&o.bloom!==!1&&(l=new Gs(new Ge(n.x/2,n.y/2),.2,.45,.9),h.addPass(l)),h.addPass(new xi);let u=null;i&&o.grade!==!1&&(u=new es(su),h.addPass(u));let f=null;o.fxaa!==!1&&(f=new yi,f.setSize(n.x*r,n.y*r),h.addPass(f));let p=new j,d=u?.uniforms;return{enabled:!0,composer:h,gradePass:u,bloom:l,fxaa:f,render(){d&&(p.copy(s.position).addScaledVector(yt,1e3).project(s),d.uSunUV.value.set(p.x*.5+.5,p.y*.5+.5),d.uSunVis.value=p.z<1?1:0,d.uAspect.value=s.aspect??1.78),h.render()},setSize(y,E){h.setSize(y,E);let g=e.getPixelRatio();f?.setSize(y*g,E*g)},dispose(){h.dispose(),c.dispose()}}}var m0=()=>/Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent||"")||navigator.maxTouchPoints>1&&/Mac/.test(navigator.userAgent||"");function g0(o){let e=new URLSearchParams(location.search).get("q");return e==="low"||e==="med"||e==="high"?e:(o&&typeof o=="object"&&(o=o.tier),o==="medium"?"med":o==="off"?"low":o==="low"||o==="med"||o==="high"?o:m0()?(navigator.hardwareConcurrency||4)>=8?"med":"low":"high")}function v0(o){let e=o.tier,t=!!o.renderer;pn(e);let s=o.renderer??new rn({canvas:o.canvas,antialias:!0,powerPreference:"high-performance",preserveDrawingBuffer:!!o.preserveDrawingBuffer});if(!t){let d={low:1.25,med:1.6,high:2}[e];s.setPixelRatio(Math.min(window.devicePixelRatio||1,d,m0()?1.5:1/0))}let a={outputColorSpace:ts,toneMapping:go,toneMappingExposure:1},i=null,n=null,r=null,c={},h=new Ge;function l(){t&&(c.outputColorSpace=s.outputColorSpace,c.toneMapping=s.toneMapping,c.toneMappingExposure=s.toneMappingExposure,c.shadow=s.shadowMap.enabled,c.shadowType=s.shadowMap.type,c.autoClear=s.autoClear,c.target=s.getRenderTarget(),s.setRenderTarget(null))}function u(){t&&(s.outputColorSpace=c.outputColorSpace,s.toneMapping=c.toneMapping,s.toneMappingExposure=c.toneMappingExposure,s.shadowMap.enabled=c.shadow,s.shadowMap.type=c.shadowType,s.autoClear=c.autoClear,s.setRenderTarget(c.target))}function f(){Object.assign(s,a),s.shadowMap.enabled=!0,s.shadowMap.type=Aa,s.autoClear=!0}return t||f(),{renderer:s,tierName:e,shared:t,setupPost(d,y){i?.dispose?.(),i=null,n=d,r=y,e!=="low"&&(i=d0({renderer:s,scene:d,camera:y,tier:"high",bloom:e==="high",fxaa:e==="high"}))},resize(d,y){t||s.setSize(d,y,!1),s.getSize(h),i?.setSize(h.x,h.y)},aspect(){return s.getSize(h),h.y?h.x/h.y:16/9},render(d,y){l(),f();try{i&&d===n&&y===r?i.render():s.render(d,y)}finally{u()}},disposeScene(d){let y=Bo(d);return s.info.render.frame++,y},dispose(){i?.dispose?.(),i=null,t||(s.dispose(),s.forceContextLoss?.())}}}var wi=["left","right","up","down","jump","run"],x0={ArrowLeft:"left",KeyA:"left",ArrowRight:"right",KeyD:"right",ArrowUp:"up",KeyW:"up",ArrowDown:"down",KeyS:"down",Space:"jump",KeyZ:"jump",KeyK:"jump",KeyX:"run",KeyJ:"run",ShiftLeft:"run",ShiftRight:"run"},ou=new Set(["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"]);function y0({isActive:o,onCommand:e,onAction:t}){let s=Object.fromEntries(wi.map(f=>[f,!1])),a=Object.fromEntries(wi.map(f=>[f,0])),i={key:{},pad:{},touch:{}},n=0;function r(f){let p=!!(i.key[f]||i.pad[f]||i.touch[f]);p&&!s[f]&&(a[f]++,t?.(f)),s[f]=p}let c=f=>!!f&&(f.isContentEditable||/^(INPUT|TEXTAREA|SELECT)$/.test(f.tagName));function h(f){if(f.defaultPrevented||f.ctrlKey||f.metaKey||f.altKey||c(f.target)||!o())return;if(f.code==="Escape"||f.code==="KeyP"){f.repeat||e("pause"),f.preventDefault();return}if(f.code==="KeyR"){f.repeat||e("restart"),f.preventDefault();return}let p=x0[f.code];p&&(ou.has(f.code)&&f.preventDefault(),u.lastDevice="keyboard",!f.repeat&&(i.key[p]=!0,r(p)))}function l(f){let p=x0[f.code];!p||!i.key[p]||(i.key[p]=!1,r(p))}let u={lastDevice:matchMedia?.("(pointer: coarse)").matches?"touch":"keyboard",held:f=>!!s[f],pressed(f){return a[f]>0?(a[f]=0,!0):!1},axisX:()=>(s.right?1:0)-(s.left?1:0),rumble(){},setTouch(f,p){p&&!o()||(i.touch[f]=!!p,u.lastDevice="touch",r(f))},poll(){let f=navigator.getGamepads?.()??[],p=null;for(let y of f)if(y&&y.connected){p=y;break}let d=i.pad;for(let y in d)d[y]=!1;if(p&&o()){let y=p.buttons,E=b=>{let x=y[b];return!!x&&(x.pressed||x.value>.5)},g=p.axes[0]||0,v=p.axes[1]||0;d.jump=E(0)||E(3),d.run=E(2)||E(1)||E(7)||E(6)||E(5)||E(4),d.left=E(14)||g<-.35,d.right=E(15)||g>.35,d.up=E(12)||v<-.55,d.down=E(13)||v>.55;let m=E(9)?1:0;m&&!n&&e("pause"),n=m,y.some(b=>b?.pressed)&&(u.lastDevice="gamepad")}for(let y of wi)r(y)},release(){i.key={},i.touch={},i.pad={};for(let f of wi)s[f]=!1,a[f]=0},attach(){addEventListener("keydown",h),addEventListener("keyup",l)},detach(){removeEventListener("keydown",h),removeEventListener("keyup",l),u.release()}};return u}var bi={left:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15.5 4.5 7 12l8.5 7.5z" fill="currentColor"/></svg>',right:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8.5 4.5 17 12l-8.5 7.5z" fill="currentColor"/></svg>',jump:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3.5 4.5 12h4.6v8h5.8v-8h4.6z" fill="currentColor"/></svg>',run:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5.5 11.5 12 5 18.5M12 5.5l6.5 6.5-6.5 6.5" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>'};function w0(o,{input:e,t}){let s=document.createElement("div");s.className="mg-touch",s.hidden=!0,s.innerHTML=`
    <div class="mg-touch-pad mg-touch-left">
      <button type="button" tabindex="-1" class="mg-tb mg-tb-dir" data-act="left" aria-label="${t("left")}">${bi.left}</button>
      <button type="button" tabindex="-1" class="mg-tb mg-tb-dir" data-act="right" aria-label="${t("right")}">${bi.right}</button>
    </div>
    <div class="mg-touch-pad mg-touch-right">
      <button type="button" tabindex="-1" class="mg-tb mg-tb-run" data-toggle="run" aria-pressed="false" aria-label="${t("run")}">${bi.run}<span>${t("runShort")}</span></button>
      <button type="button" tabindex="-1" class="mg-tb mg-tb-jump" data-act="jump" aria-label="${t("jump")}">${bi.jump}</button>
    </div>`,o.appendChild(s);let a=new Map,i=!1,n=s.querySelector('[data-toggle="run"]');function r(p,d){let y=p.dataset.act;a.set(d,y),p.classList.add("is-down"),e.setTouch(y,!0),navigator.vibrate?.(8)}function c(p){let d=a.get(p);d&&(a.delete(p),[...a.values()].includes(d)||(e.setTouch(d,!1),s.querySelector(`[data-act="${d}"]`)?.classList.remove("is-down")))}function h(p){i=p,n.setAttribute("aria-pressed",String(p)),n.classList.toggle("is-on",p),e.setTouch("run",p)}let l=p=>{let d=p.target.closest(".mg-tb");if(d){if(p.preventDefault(),d.dataset.toggle){h(!i);return}d.setPointerCapture?.(p.pointerId),r(d,p.pointerId)}},u=p=>c(p.pointerId),f=p=>{let d=a.get(p.pointerId);if(d!=="left"&&d!=="right")return;let y=document.elementFromPoint(p.clientX,p.clientY)?.closest?.(".mg-tb-dir");y&&y.dataset.act!==d&&(c(p.pointerId),r(y,p.pointerId))};return s.addEventListener("pointerdown",l),s.addEventListener("pointerup",u),s.addEventListener("pointercancel",u),s.addEventListener("lostpointercapture",u),s.addEventListener("pointermove",f),s.addEventListener("contextmenu",p=>p.preventDefault()),{el:s,get visible(){return!s.hidden},show(p){s.hidden=!p,p||this.reset()},reset(){for(let p of[...a.keys()])c(p);for(let p of s.querySelectorAll(".is-down"))p.classList.remove("is-down");i&&h(!1)},dispose(){this.reset(),s.remove()}}}var Ca="https://mara.davidpalmero.dev/",po={es:{region:"Nivel jugable de Mara Vey: El umbral",keys:"<kbd>\u2190</kbd><kbd>\u2192</kbd> mover \xB7 <kbd>May\xFAs</kbd> correr \xB7 <kbd>Espacio</kbd> saltar \xB7 <kbd>Esc</kbd> pausa \xB7 <kbd>R</kbd> reiniciar",touchHelp:"\u25C0 \u25B6 mover \xB7 \u2912 saltar \xB7 \xBB correr",introTitle:"Este nivel se juega",introKeys:'<kbd>\u2190</kbd><kbd>\u2192</kbd> mover \xB7 <kbd class="mg-wide">Espacio</kbd> saltar',introTouch:'<span class="mg-pill">\u2190</span><span class="mg-pill">\u2192</span> mover \xB7 <span class="mg-pill mg-wide">Saltar</span> saltar',introScroll:"o sigue bajando \u2193",goal:"Llega al t\xF3tem del sol",metres:"m",pause:"Pausa",resume:"Seguir jugando",restart:"Reiniciar",skip:"Saltar el juego",full:"Juego completo",paused:"Pausa",pausedHint:"El juego est\xE1 en pausa. La p\xE1gina vuelve a desplazarse con normalidad.",coins:"monedas",won:"\xA1Lo lograste!",wonBody:"Mara llega al borde del umbral. Abajo la espera una liana.",again:"Jugar otra vez",playFull:"Jugar el juego completo",rope:"Mant\xE9n <kbd>\u2192</kbd> para balancearte \xB7 <kbd>Espacio</kbd> para soltarte",ropeTouch:"Mant\xE9n \u2192 para balancearte \xB7 Saltar para soltarte",left:"Izquierda",right:"Derecha",jump:"Saltar",run:"Correr",runShort:"Correr",sound:"Sonido",newTab:"(se abre en otra pesta\xF1a)",exit:"Salir del juego",wonTotem:"Has llegado al t\xF3tem",wonTotemBody:"El primer mundo de Mara Vey sigue en el juego completo.",playWorld:"Juega el primer mundo completo",story:"Seguir la historia \u2193"},en:{region:"Mara Vey playable level: The Threshold",keys:"<kbd>\u2190</kbd><kbd>\u2192</kbd> move \xB7 <kbd>Shift</kbd> run \xB7 <kbd>Space</kbd> jump \xB7 <kbd>Esc</kbd> pause \xB7 <kbd>R</kbd> restart",touchHelp:"\u25C0 \u25B6 move \xB7 \u2912 jump \xB7 \xBB run",introTitle:"This level is playable",introKeys:'<kbd>\u2190</kbd><kbd>\u2192</kbd> move \xB7 <kbd class="mg-wide">Space</kbd> jump',introTouch:'<span class="mg-pill">\u2190</span><span class="mg-pill">\u2192</span> move \xB7 <span class="mg-pill mg-wide">Jump</span> jump',introScroll:"or keep scrolling \u2193",goal:"Reach the sun totem",metres:"m",pause:"Pause",resume:"Keep playing",restart:"Restart",skip:"Skip the game",full:"Full game",paused:"Paused",pausedHint:"The game is paused. The page scrolls normally again.",coins:"coins",won:"You made it!",wonBody:"Mara reaches the edge of the threshold. A liana waits below.",again:"Play again",playFull:"Play the full game",rope:"Hold <kbd>\u2192</kbd> to swing \xB7 <kbd>Space</kbd> to let go",ropeTouch:"Hold \u2192 to swing \xB7 Jump to let go",left:"Left",right:"Right",jump:"Jump",run:"Run",runShort:"Run",sound:"Sound",newTab:"(opens in a new tab)",exit:"Leave the game",wonTotem:"You reached the totem",wonTotemBody:"Mara Vey's first world goes on in the full game.",playWorld:"Play the whole first world",story:"Continue the story \u2193"}},Ds={pause:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" fill="currentColor"/></svg>',restart:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12a7 7 0 1 0 2.1-5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/><path d="M4.5 3.5v5h5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>',play:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 4.5 19 12 7 19.5z" fill="currentColor"/></svg>',skip:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5l8 7-8 7zM14 5l8 7-8 7z" fill="currentColor"/></svg>',ext:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>'},mo=null;function b0(o){if(mo)return mo;if(document.querySelector("link[data-mg-css]"))return mo=Promise.resolve();let t=document.createElement("link");return t.rel="stylesheet",t.href=o,t.dataset.mgCss="",mo=new Promise(s=>{t.onload=t.onerror=()=>s(),setTimeout(s,4e3)}),document.head.appendChild(t),mo}function E0(o,{lang:e="es",toolbar:t=!0,coinsLow:s=!1,finish:a=!1,skipLabel:i="skip",onAction:n}){let r=po[e]??po.es,c=G=>r[G]??po.es[G]??G,h=G=>`data-k="${G}"`,l=document.createElement("div");l.className="mg-root",s&&matchMedia("(pointer: coarse)").matches&&l.classList.add("coins-low"),t&&l.classList.add("has-toolbar"),l.innerHTML=`
    <div class="mg-focus-ring"></div>
    <div class="mg-top">
      <div class="mg-chip mg-coins" aria-live="off"><i aria-hidden="true"></i><span class="mg-c">0</span><span class="mg-vh" ${h("coins")}></span></div>
      <div class="mg-bar" ${t?"":"hidden"}>
        <button type="button" class="mg-chip mg-btn" data-a="pause">${Ds.pause}<span class="mg-label" ${h("pause")}></span></button>
        <button type="button" class="mg-chip mg-btn" data-a="restart">${Ds.restart}<span class="mg-label" ${h("restart")}></span></button>
        <button type="button" class="mg-chip mg-btn" data-a="skip">${Ds.skip}<span class="mg-label" ${h(i==="exit"?"exit":"skip")}></span></button>
        <a class="mg-chip mg-btn" href="${Ca}" target="_blank" rel="noopener">${Ds.ext}<span class="mg-label" ${h("full")}></span><span class="mg-vh" ${h("newTab")}></span></a>
      </div>
    </div>
    <div class="mg-chip mg-goal is-off" hidden><span ${h("goal")}></span><b aria-hidden="true">\u2192</b><span class="mg-dist"></span></div>
    <div class="mg-chip mg-hint" hidden></div>
    <div class="mg-intro is-off" role="status" hidden>
      <h3 ${h("introTitle")}></h3>
      <p class="mg-keyrow" ${h("introKeys")}></p>
      <p class="mg-touchrow" ${h("introTouch")}></p>
      <p class="mg-scroll" ${h("introScroll")}></p>
    </div>
    <div class="mg-chip mg-help" hidden><span class="mg-keys" ${h("keys")}></span><span class="mg-touchhelp" ${h("touchHelp")}></span></div>
    <div class="mg-panel mg-pause" role="dialog" aria-modal="false" aria-labelledby="mg-pause-h" hidden>
      <h3 id="mg-pause-h" ${h("paused")}></h3>
      <p ${h("pausedHint")}></p>
      <p class="mg-keys-p" ${h("keys")}></p>
      <div class="mg-actions">
        <button type="button" class="mg-primary" data-a="resume" ${h("resume")}></button>
        <button type="button" data-a="restart" ${h("restart")}></button>
        <button type="button" data-a="skip" ${h(i==="exit"?"exit":"skip")}></button>
      </div>
    </div>
    <div class="mg-panel mg-win" role="status" hidden>
      <h3 ${h(a?"wonTotem":"won")}></h3>
      <p><span ${h(a?"wonTotemBody":"wonBody")}></span> <span class="mg-wcoins"></span></p>
      <div class="mg-actions">
        <a class="mg-primary" href="${Ca}" target="_blank" rel="noopener"><span ${h(a?"playWorld":"playFull")}></span> \u2197<span class="mg-vh" ${h("newTab")}></span></a>
        ${a?`<button type="button" data-a="finish" ${h("story")}></button>`:""}
        <button type="button" data-a="restart" ${h("again")}></button>
      </div>
    </div>`,o.appendChild(l);let u=G=>l.querySelector(G);l.addEventListener("click",G=>{let K=G.target.closest("[data-a]");K&&(G.preventDefault(),n(K.dataset.a))});let f=u(".mg-help"),p=u(".mg-hint"),d=u(".mg-pause"),y=u(".mg-win"),E=u(".mg-c"),g=u(".mg-intro"),v=u(".mg-goal"),m=u(".mg-dist"),b=0,x=-1,H="",M=-1,A=null,F=0,z=()=>matchMedia("(pointer: coarse)").matches,L=(G,K)=>{if(K){G.hidden=!1,requestAnimationFrame(()=>G.classList.remove("is-off"));return}G.classList.add("is-off"),setTimeout(()=>{G.classList.contains("is-off")&&(G.hidden=!0)},500)},U={root:l,t:c,get introVisible(){return!g.hidden&&!g.classList.contains("is-off")},setLang(G){r=po[G]??po.es;for(let K of l.querySelectorAll("[data-k]"))K.innerHTML=c(K.dataset.k);H="",A&&U.showWin(!y.hidden,A)},setTouch(G){l.classList.toggle("is-touch",!!G)},showHelp(G){f.hidden=!G,f.classList.remove("is-faded"),b=G?9:0},showIntro(G,K=6e3){clearTimeout(F),L(g,G),G&&(F=setTimeout(()=>U.showIntro(!1),K))},showGoal(G){G===!v.hidden&&G===!v.classList.contains("is-off")||L(v,G)},setGoalDistance(G){let K=Math.max(0,Math.round(G));K!==M&&(M=K,m.textContent=`${K} ${c("metres")}`)},setCoins(G,K){G!==x&&(x=G,E.textContent=`${G}/${K}`)},setHint(G){let K=G==="rope"?z()?"ropeTouch":"rope":"";K!==H&&(H=K,p.hidden=!K,K&&(p.innerHTML=c(K)))},showPause(G){d.hidden=!G;let K=l.querySelector('.mg-bar [data-a="pause"], .mg-bar [data-a="resume"]'),te=K?.querySelector(".mg-label");K&&(K.dataset.a=G?"resume":"pause",te.dataset.k=G?"resume":"pause",te.innerHTML=c(te.dataset.k),K.querySelector("svg").outerHTML=G?Ds.play:Ds.pause),G&&d.querySelector('[data-a="resume"]').focus({preventScroll:!0})},showWin(G,{coins:K=0,total:te=0}={}){y.hidden=!G,A={coins:K,total:te},G&&(u(".mg-wcoins").textContent=`${K}/${te} ${c("coins")}.`)},tick(G){b>0&&(b-=G,b<=0&&f.classList.add("is-faded"))},dispose(){clearTimeout(F),l.remove()}};return U.setLang(e),U}function M0(){let o=null,e=!1,t=(s,a,i,n="triangle",r=.12,c=0)=>{if(e)try{o??=new AudioContext,o.state==="suspended"&&o.resume();let h=o.currentTime+c,l=o.createOscillator(),u=o.createGain();l.type=n,l.frequency.setValueAtTime(s,h),l.frequency.exponentialRampToValueAtTime(a,h+i),u.gain.setValueAtTime(1e-4,h),u.gain.exponentialRampToValueAtTime(r,h+.01),u.gain.exponentialRampToValueAtTime(1e-4,h+i),l.connect(u).connect(o.destination),l.start(h),l.stop(h+i+.02)}catch{}};return{get on(){return e},set on(s){e=!!s,!e&&o&&(o.close().catch(()=>{}),o=null)},jump:()=>t(330,620,.12,"square",.05),coin:()=>{t(988,988,.07,"square",.05),t(1319,1319,.16,"square",.05,.06)},land:()=>t(140,70,.08,"sine",.06),goal:()=>[523,659,784,1047].forEach((s,a)=>t(s,s,.22,"triangle",.08,a*.11)),rescue:()=>t(300,900,.5,"sine",.05)}}function T0(o,e){let t=o.events,s=o.fx,a=o.camera,i=l=>o.hero?.kick?.(l),n=()=>!!o.hero?.autoSquash,r=l=>a.shake(l),c={goalT:-1,goalX:0,goalTop:0,acc:{run:0,skid:0,conf:0}};t.on(ve.JUMP,l=>{l.kind!=="liana"&&((!n()||l.kind==="wall")&&i(3.2),l.kind==="wall"?s?.wallKick(l.x,l.y,-(o.player?.facing||1)):s?.jumpDust(l.x,l.y,l.kind),e?.jump())}),t.on(ve.LAND,l=>{let u=l.impact||0;n()||i(-2.5-u*5),u>.08?(s?.landDust(l.x,l.y,u),e?.land()):(s?.runPuff(l.x,l.y,1,.4),s?.runPuff(l.x,l.y,-1,.4)),u>.5&&r(.1+u*.25)}),t.on(ve.SKID,l=>{for(let u=0;u<3;u++)s?.skidSmoke(l.x,l.y,-l.dir)}),t.on(ve.STEP,l=>{(l.speed??X.walkMax)<=X.walkMax+.5&&Math.random()<.5&&s?.runPuff(l.x,l.y,Math.sign(o.player?.vx||1),.35)}),t.on(ve.LIANA,l=>{switch(l.phase){case"grab":{let u=l.speed01??.5;s?.leaves(l.hx,l.hy+.3,2+Math.round(3*u),.5),s?.chips(l.hx,l.hy,3,10119740,1.5),i(-1.6);break}case"launch":s?.streaks(l.x,l.y+1,4,16774364,-(l.d||1),.5,8),l.perfect&&(s?.ring(l.x,l.y+1,.3,1.8,D.goldLight,.3,.6),s?.sparkle(l.x,l.y+1,6,D.goldLight,.9)),i(2.4),e?.jump();break;case"drop":s?.leaves(l.x,l.y+1.8,1,.3);break;default:break}}),t.on(ve.COIN,l=>{s?.sparkle(l.x,l.y,6,D.goldLight,.8),s?.flash(l.x,l.y,.9,16771488,.12),e?.coin()}),t.on(ve.CHECKPOINT,l=>{let u=l.y+2.45;for(let f=0;f<10;f++)s?.flame(l.x,u,.7);s?.ring(l.x,u,.3,3,D.flowerOrange,.4,.9),s?.sparkle(l.x,u,14,D.glyphGlow,.9),s?.flash(l.x,u,2.2,16760944,.2)}),t.on(ve.GOAL,l=>{let u=(l.goalY??l.y)+9.1;s?.flash(l.x,u,4,16773296,.3),s?.ring(l.x,u,.6,6,D.gold,.6,.9),s?.sparkle(l.x,u,30,D.gold,1.3);let f=l.y+1.2;s?.flash(l.x,f,2.6,16773296,.2),s?.ring(l.x,f,.4,4.5,D.gold,.5,.9),s?.confetti(l.x,f,44,1.3),s?.leaves(l.x,f+1,12,3),s?.sparkle(l.x,f,14,D.goldLight,1),c.goalT=0,r(.3),e?.goal()}),t.on(ve.LEVEL_CLEAR,()=>{let l=o.player;s?.sparkle(l.x,l.y+1.4,18,D.goldLight,1.1),s?.ring(l.x,l.y+1,.4,3.2,D.glyphGlow,.5,.8)}),t.on(ve.RESCUE,l=>{l.phase==="start"?(s?.leaves(l.fromX,Math.max(l.fromY,cs)+.5,10,1.5),s?.ring(l.fromX,Math.max(l.fromY,cs)+.8,.4,2.6,D.glyphGlow,.4,.7),e?.rescue()):(s?.landDust(l.x,l.y,.35),s?.ring(l.x,l.y+.9,1.4,.2,D.glyphGlow,.35,.8),s?.sparkle(l.x,l.y+.9,10,D.glyphGlow,.6))}),t.on(ve.RESPAWN,l=>{s?.ring(l.x,l.y+.9,2.6,.3,D.glyphGlow,.4,.9),s?.sparkle(l.x,l.y+.9,10,D.glyphGlow,.7)});let h=c.acc;s?.onStep?.push(l=>{let u=o.player;if(u){if(o.state==="play"&&!u.dead){let f=Math.abs(u.vx),p=Math.sign(u.vx)||u.facing||1;if(u.grounded&&f>X.walkMax+.5){h.run+=l;let d=Math.min(1,(f-X.walkMax)/(X.runMax-X.walkMax));for(;h.run>.075;)h.run-=.075,s.runPuff(u.x,u.y,p,.5+d*.6)}else h.run=0;if(u.skid&&u.grounded)for(h.skid+=l;h.skid>.028;)h.skid-=.028,s.skidSmoke(u.x,u.y,p);else h.skid=0}if(c.goalT>=0&&c.goalT<2.6){c.goalT+=l,h.conf+=l;let f=[D.heroScarf,D.gold,D.jade,D.flowerOrange,D.flowerMagenta,16774360];for(;h.conf>.05;){h.conf-=.05;let p=s.emit(6,a.focus.x+(Math.random()-.5)*20,a.focus.y+6.5,.3+Math.random(),(Math.random()-.5)*2,-1-Math.random()*2,2.6,.22,.18,f[Math.random()*f.length|0]);p>=0&&(s.grav[p]=2.5,s.drag[p]=1.2,s.flut[p]=1.5+Math.random(),s.vr[p]=(Math.random()-.5)*12,s.aspect[p]=.6),Math.random()<.3&&s.leaves(a.focus.x+(Math.random()-.5)*20,a.focus.y+6,1,.5)}}}})}async function S0(o={},{driveUpdate:e=!0,onClaim:t,url:s}={}){let a=o.mara??await cn(o,{castShadow:!0,...s?{url:s}:null}),i=a.object3d,n=1,r=!1,c=1;return{root:i,mara:a,get claimed(){return r},get autoSquash(){return!!a.rig?.autoSquash},setFacing(h){n=h},kick(h){r&&a.rig?.kick?.(h)},resetSecondary(){a.rig?.resetSecondary?.()},claim(h){i.parent!==h&&h.add(i),!r&&(r=!0,c=i.scale.x,i.scale.setScalar(1),i.rotation.set(0,0,0),a.stop?.(),t?.())},update(h,l){r&&(l.facing=n,l.onLiana=l.liana,a.setLocomotion(l),e&&a.update(h))},updateUniforms(h,l,u){r&&ln(h,l,u)},release(){r&&(r=!1,a.setLocomotion(null),i.visible=!0,i.scale.setScalar(c))}}}var Ei=class{constructor(e,t){this.w=e,this.h=t,this.g=Array.from({length:t},()=>Array(e).fill(".")),this.movers=[],this.props=[],this.lianas=[],this.slabs=[],this.reaches=[],this.moorings=[],this.boss=null,this.seals=[]}put(e,t,s){return e>=0&&e<this.w&&t>=0&&t<this.h&&(this.g[this.h-1-t][e]=s),this}get(e,t){return this.g[this.h-1-t]?.[e]}ground(e,t,s,a="#"){for(let i=e;i<=t;i++)for(let n=0;n<s;n++)this.put(i,n,a);return this}rect(e,t,s,a,i="#"){for(let n=e;n<=s;n++)for(let r=t;r<=a;r++)this.put(n,r,i);return this}clear(e,t,s,a){return this.rect(e,t,s,a,".")}plank(e,t,s){for(let a=e;a<=t;a++)this.put(a,s,"=");return this}coins(e,t,s){for(let a=e;a<=t;a++)this.put(a,s,"o");return this}column(e,t,s,a=1){for(let i=t;i<=s;i+=a)this.put(e,i,"o");return this}arc(e,t,s,a){let i=t-e;for(let n=0;n<=i;n++){let r=n/i;this.put(e+n,Math.round(s+Math.sin(r*Math.PI)*a),"o")}return this}stairs(e,t,s,a=1,i="%"){for(let n=0;n<s;n++)for(let r=0;r<=n;r++)this.put(e+n*a,t+r,i);return this}mover(e,t,s,{dx:a=0,dy:i=0,period:n=4,phase:r=0}={}){return this.put(e,t-1,"H"),this.movers.push({x:e,y:t,w:s,dx:a,dy:i,period:n,phase:r}),this}liana(e,t,s,{sway:a=3,swing:i=0,period:n=0,phase:r=0,fray:c=0,pumpMax:h=0,hint:l=""}={}){return this.put(e,t,"L"),this.lianas.push({x:e,y:t,len:s,sway:a,swing:i,period:n,phase:r,fray:c,...h?{pumpMax:h}:null,...l?{hint:l}:null}),this}slab(e,t,s=2,{delay:a=0,reset:i=0,link:n=0}={}){for(let c=0;c<s;c++)this.put(e+c,t,":");let r={x:e,y:t,w:s};return a&&(r.delay=a),i&&(r.reset=i),n&&(r.link=n),this.slabs.push(r),this}slabRun(e,t,s,a={}){for(let i=e;i<=t;i++)this.slab(i,s,1,a);return this}river(e,t,s,{u:a=2.5,kind:i="deep",bed:n=!0,ashore:r=null}={}){let c={x0:e,x1:t,deck:s,u:a,kind:i};return r&&(c.ashore=r),this.reaches.push(c),n&&this.rect(e,0,t,i==="shallow"?s-2:s-5),this}dock(e,t,s=4,{keep:a=!1}={}){this.put(e,t-1,"D");let i={x:e,deck:t,w:s};return a&&(i.keep=!0),this.moorings.push(i),this}bossRect(e,t,s,a){return this.rect(e,t,s,a,"&")}warden(e,t,s){return this.put(e,t,"W"),this.boss={x:e,y:t,...s},this}seal(e,t,{time:s=0,blocks:a=[]}={}){this.put(e,t,"@");let i={x:e,y:t,blocks:a.map(n=>({...n}))};s&&(i.time=s);for(let n of i.blocks)for(let r=Math.min(n.x0,n.x1);r<=Math.max(n.x0,n.x1);r++)for(let c=Math.min(n.y0,n.y1);c<=Math.max(n.y0,n.y1);c++)this.put(r,c,n.lit?".":"+");return this.seals.push(i),this}prop(e,t,s,a,i=1,n=0,r={}){return this.props.push({name:e,x:t,y:s,z:a,s:i,ry:n,...r}),this}toRows(){return this.g.map(e=>e.join(""))}};var iu=145,au=24,Te=new Ei(iu,au),jt=-3.2;Te.ground(0,14,3);Te.put(4,3,"S");Te.put(7,3,">");Te.coins(9,12,3);Te.ground(15,22,4);Te.arc(13,17,4,2);Te.coins(19,21,4);Te.arc(22,26,5,3);Te.ground(26,35,4);Te.put(29,4,"K");Te.stairs(32,4,3);Te.ground(35,47,7);Te.coins(33,34,7);Te.plank(39,44,10);Te.coins(39,44,11);Te.column(37,8,9);Te.liana(50,16,6);Te.arc(46,56,9,2);Te.ground(55,66,7);Te.coins(57,61,8);Te.put(58,7,"K");Te.ground(69,71,9);Te.ground(74,76,11);Te.ground(79,84,13);Te.arc(65,70,9,2);Te.arc(71,75,11,2);Te.arc(76,80,13,2);Te.liana(87,22,6);Te.arc(83,93,15,2);Te.ground(92,110,7);Te.rect(92,7,97,12);Te.stairs(102,7,5,-1);Te.coins(93,95,13);for(let o=0;o<5;o++)Te.coins(97+o,97+o,13-o);Te.coins(105,108,7);Te.put(103,7,"K");Te.ground(113,116,8);Te.arc(109,113,8,2);Te.arc(116,120,8,2);Te.plank(110,119,11);Te.coins(110,119,12);Te.ground(119,140,7);Te.coins(121,124,7);Te.put(134,7,"G");Te.liana(141,17,15,{sway:0});Te.prop("env_ruin_arch",5,jt-.1,-11,1.45,.25).prop("rock_mossy_b",1,jt,-4.6,2,.3).prop("heliconia",13.2,3,-2,1.1,0).prop("ruin_pillar_b",25,jt,-5.2,1.15,.4).prop("monstera",30.6,4,-2,1.15,.5).prop("vine_hang",39.15,13.6,-.55,2.55,.8).prop("vine_hang",44.85,13.6,-.55,2.55,2.4).prop("rock_mossy_b",51,jt,-6,2.4,1.1).prop("fern",46.5,7,2.6,1.6,1.2).prop("heliconia",61.6,7,-2,1.2,1).prop("ruin_pillar_b",72.4,jt,-5.4,1.2,1.9).prop("rock_mossy_b",77.5,jt,-6.2,2.2,.6).prop("fern",66.5,7,2.6,1.5,.3).prop("rock_mossy_b",88.5,jt,-6.5,2.6,2.2).prop("monstera",94.4,13,-2,1.2,1.6).prop("vine_hang",106.15,15.6,-.55,2.55,1.1).prop("ruin_pillar_b",111.8,jt,-5,1.1,.9).prop("heliconia",128.6,7,-2,1.25,.4).prop("fern",137.5,7,2.6,1.5,.3).prop("temple_stepped",155,jt-1,-58,1.9,-.12);var k0={id:"umbral",name:"El umbral",seed:1771,map:Te.toRows(),lianas:Te.lianas,props:Te.props,waterfalls:[{x:40,z:-54,h:24,w:4},{x:88,z:-40,h:28,w:5}],clearStopX:140.6,anchors:{start:{x:4.5,y:3},goal:{x:134.5,y:7},edge:{x:140.6,y:7},liana:{x:141.5,y:17,tipY:2}}};var Fs=1/120,nu=9,ru=1.76,lu=7.6,cu=6e3;async function Om(o={},e={}){let t=e.level??k0,{container:s,onEvent:a=()=>{},lang:i=document.documentElement.lang?.startsWith("en")?"en":"es"}=e;if(!s)throw new Error("mountGame: container is required");Gn(e.assetBase??"/assets/game/");let n=(q,Z={})=>{try{a(q,Z)}catch(fe){console.error(fe)}},r=b0(`${Vs()}ui.css`),c=e.focusTarget??s,h=o.renderer?e.surface??null:null,l=h?.getContext("2d",{alpha:!1})??null;getComputedStyle(s).position==="static"&&(s.style.position="relative"),s.classList.add("mg-host"),c.hasAttribute("tabindex")||(c.tabIndex=0);let u=null;o.renderer||(u=document.createElement("canvas"),u.className="mg-canvas",u.style.cssText="position:absolute;inset:0;width:100%;height:100%;display:block;touch-action:manipulation",u.setAttribute("aria-hidden","true"),s.prepend(u));let f=g0(o.quality),p=v0({renderer:o.renderer,canvas:u,tier:f,preserveDrawingBuffer:e.preserveDrawingBuffer}),d="loading",y=()=>s.contains(document.activeElement),E=y0({isActive:()=>d==="playing"&&y(),onCommand:q=>q==="pause"?tt.pause():tt.restart(),onAction:()=>B()}),g=new di,v=M0(),m=new ui({renderer:p.renderer,R:p,input:E,fx:g,makeHero:()=>S0(o,{driveUpdate:e.driveMara!==!1,onClaim:e.onClaimMara,url:e.maraUrl})});try{await m.load(t)}catch(q){throw p.dispose(),u?.remove(),n("lost",{reason:"load",error:String(q?.message??q)}),q}T0(m,v),o.reducedMotion&&(m.camera.shake=()=>{}),m.hideHero=!0;let b=()=>m.hero.claim(m.scene);o.mara||b(),await r;let x=E0(s,{lang:i,toolbar:e.toolbar!==!1,coinsLow:!!e.coinsLow,finish:!!e.finishLabel,skipLabel:e.skipLabel,onAction:q=>{q==="pause"?tt.pause():q==="resume"?tt.resume():q==="restart"?tt.restart():q==="skip"?tt.skip():q==="finish"&&n("finish",{...m.stats,coinsTotal:m.coinCount})}}),H=e.panels!==!1,M=e.help!==!1;s.getAttribute("aria-label")||s.setAttribute("aria-label",x.t("region")),s.getAttribute("role")||s.setAttribute("role","region"),x.setCoins(0,m.coinCount);let A=w0(x.root,{input:E,t:x.t}),F=e.touch!==!1,z=F&&matchMedia("(pointer: coarse)").matches;x.setTouch(matchMedia("(pointer: coarse)").matches);let L=q=>{let Z=q.detail?.lang;Z&&(x.setLang(Z),s.setAttribute("aria-label",x.t("region")))};document.addEventListener("portfolio-language",L);let U=e.intro!==!1,G=!1,K=!1,te=0;function C(){if(!U)return;if(G){x.showGoal(!0);return}G=K=!0;let q=e.introMs??cu;x.showIntro(!0,q+1e3),te=setTimeout(O,q)}function O(){clearTimeout(te),K&&(K=!1,x.showIntro(!1)),d==="playing"&&U&&x.showGoal(!0)}function B(){K&&O(),d==="playing"&&!m.cutscene&&x.setTouch(E.lastDevice==="touch"||matchMedia("(pointer: coarse)").matches)}let se=0,ie=0,he=!0;function ne(){let q=s.getBoundingClientRect(),Z=Math.max(1,Math.round(q.width)),fe=Math.max(1,Math.round(q.height));m.camera.hMin=fe>Z*1.15?lu:11.5,m.camera.lookMul=fe>Z*1.15?2.8:1,o.renderer?(P(),m.resize(p.aspect(),1)):((Z!==se||fe!==ie)&&(se=Z,ie=fe,p.resize(Z,fe)),m.resize(Z,fe)),m.camera.setBands({top:.08,bottom:A.visible||e.touchBand?fe>Z?.17:.24:0}),he=!0}let de=new j,xe=0,k=0;function P(){if(!h)return!1;let q=Math.max(1,h.clientWidth||s.clientWidth),Z=Math.max(1,h.clientHeight||s.clientHeight),fe=Math.min(window.devicePixelRatio||1,e.maxDpr??{low:1,med:1.25,high:1.5}[f]),ke=Math.round(q*fe),Re=Math.round(Z*fe);(h.width!==ke||h.height!==Re)&&(h.width=ke,h.height=Re);let $e=p.renderer;return $e.getSize(de),$e.getPixelRatio()!==1&&$e.setPixelRatio(1),(de.x!==ke||de.y!==Re)&&$e.setSize(ke,Re,!1),ke===xe&&Re===k?!1:(xe=ke,k=Re,p.resize(),m.resize(ke/Re,1),!0)}function Y(q,Z){o.renderer&&P(),m.render(q,Z),l&&l.drawImage(p.renderer.domElement,0,0,h.width,h.height)}let J=new ResizeObserver(ne);J.observe(s);let ue=0,re=!1,S=!1,w=null,T=!1,_=0,R=null;function W(q){R?.(q,m),re&&m.player.grounded&&(re=!1,m.cutscene=!1),m.step(q)}function N(q){if(d==="disposed"||w)return!1;q=Math.min(.1,Math.max(0,q)),T&&!m.hero.claimed&&(b(),m.hideHero=!1),E.poll();let Z=d==="playing"||d==="won"||d==="skipped";if(Z){ue+=q;let fe=0;for(;ue>=Fs&&fe<12;)if(W(Fs),ue-=Fs,fe++,d==="paused"){ue=0;break}fe>=12&&(ue=0);let ke=m.player;x.setCoins(m.stats.coinsLevel,m.coinCount),x.setHint(d==="playing"&&ke.liana?"rope":""),d==="playing"&&x.setGoalDistance(t.anchors.goal.x-ke.x),x.tick(q)}return(Z||he)&&(Y(Z?ue/Fs:1,Z?q:0),he=!1),d==="playing"?_=0:Z&&(_+=q),d==="playing"||Z&&_<6}let $=0,Q=-1,ae=e.loop?e.loop==="own":!o.director;function oe(q){$=requestAnimationFrame(oe);let Z=q/1e3;Q<0&&(Q=Z);let fe=Z-Q;Q=Z,N(fe)}ae&&($=requestAnimationFrame(oe)),m.events.on(ve.LEVEL_CLEAR,q=>{d==="playing"&&(d="won",S=!0,E.release(),A.show(!1),x.showHelp(!1),x.setHint(""),x.showGoal(!1),x.showIntro(!1),H&&x.showWin(!0,{coins:q.coins,total:q.coinsTotal}),n("won",{...q,anchors:Ie()}))}),m.events.on(ve.RESCUE,q=>{q.phase==="start"&&n("fell",{x:q.fromX,y:q.fromY})});let le=()=>{d==="playing"&&tt.pause({reason:"blur"})},pe=()=>{document.hidden&&le()},ce=q=>{if(d!=="playing")return;let Z=q.relatedTarget;Z&&!s.contains(Z)&&tt.pause({reason:"focus"})},me=q=>{q.pointerType==="touch"&&F&&!z&&(z=!0,d==="playing"&&(A.show(!0),ne())),d==="playing"&&!y()&&c.focus({preventScroll:!0})},ge=q=>{d!=="paused"||!y()||(q.code==="Escape"||q.code==="KeyP")&&(q.preventDefault(),tt.resume())};addEventListener("blur",le),document.addEventListener("visibilitychange",pe),s.addEventListener("focusout",ce),s.addEventListener("pointerdown",me),e.keyboard!==!1&&(addEventListener("keydown",ge),E.attach());let Ne=q=>{q.preventDefault?.(),d!=="disposed"&&(tt.pause({reason:"context"}),n("lost",{reason:"contextlost"}))};p.renderer.domElement.addEventListener("webglcontextlost",Ne);function Ie(){return{...t.anchors,player:{x:m.player.x,y:m.player.y}}}function gt(){d="playing",T=!0,b(),m.hideHero=!1,A.show(z),ne(),x.showPause(!1),x.showWin(!1),e.focusOnPlay!==!1&&c.focus({preventScroll:!0})}let rt=new j;function et(q,Z){let fe=m.camera.cam;fe.updateMatrixWorld(),rt.set(q,Z,0).project(fe);let ke=(rt.x+1)/2,Re=(1-rt.y)/2;return rt.set(q,Z+ru,0).project(fe),{x:ke,y:Re,height:Re-(1-rt.y)/2}}function lt(q){let Z=t.anchors.start,fe=q*q;m.camera.snap({...m.player,x:Z.x,y:Z.y+1.65*(1-fe),vx:0,vy:0,facing:1,grounded:!0,liana:null},m.level);let ke=Math.min(6.5,m.camera.halfW*.67)*(1-Ee.smoothstep(q,.24,1));for(let Re of[m.camera.pose0,m.camera.pose1])Re.p.x-=ke,Re.l.x-=ke;m.camera.interpolate(1)}let tt={get status(){return d},get canvas(){return h??u},get started(){return T},get playing(){return d==="playing"},get finished(){return d==="won"},get scene(){return m.scene},get camera(){return m.camera.cam},get anchors(){return Ie()},get stats(){return{...m.stats,coinsTotal:m.coinCount}},update(q){return N(q)},render(){ne(),he=!0,N(0)},resize:ne,focus(){c.focus({preventScroll:!0})},key(q,Z){Z&&d!=="playing"||(E.setTouch(q,Z),E.lastDevice="keyboard")},project(q,Z,fe=0){let ke=rt.set(q,Z,fe).project(m.camera.cam),Re=s.getBoundingClientRect();return{x:(ke.x+1)/2*Re.width,y:(1-ke.y)/2*Re.height}},setSound(q){v.on=q},get mara(){return m.hero.mara},drop(q,{hidden:Z=!1}={}){if(T||d==="disposed")return;let fe=m.player,ke=t.anchors.start,Re=q*q;fe.x=fe.px=ke.x-.35*(1-q),fe.y=fe.py=ke.y+5.25*(1-Re),fe.vx=0,fe.vy=q>=1?0:-5-11*q,fe.grounded=q>=1,fe.facing=1,m.hideHero=Z,Z||b(),o.renderer&&P(),lt(q),m.pose(1,1/60),lt(q),p.render(m.scene,m.camera.cam),l&&l.drawImage(p.renderer.domElement,0,0,h.width,h.height),he=!1},landingFrame(){return o.renderer&&P(),lt(1),et(t.anchors.start.x,t.anchors.start.y)},departureFrame(){let q=m.player;return{...et(q.x,q.y),facing:q.facing}},take(){if(w)return w;let q=tt.departureFrame();if(!Number.isFinite(q.x)||q.x<0||q.x>1||q.y<0||q.y>1)return null;let Z=d==="playing";Z&&tt.pause({reason:"story"});let fe=m.player;m.hideHero=!0,Y(1,0),m.hero.release();let ke={pose:q,world:{x:fe.x,y:fe.y,z:0},rope:tt.ropeCurve(),restore(Re){w===ke&&(w=null,m.hideHero=!1,he=!0,Re&&(b(),Z?tt.resume():N(0)))}};return w=ke,ke},releaseHero(){m.hero.release(),he=!0},ropeCurve(){let q=t.anchors.liana;return q?new Xa(new j(q.x,q.y,0),new j(q.x,q.tipY,0)):null},start({fromDrop:q=!0}={}){if(d==="disposed"||d==="playing"||w)return;if(d==="paused"){tt.resume();return}d!=="ready"&&m.resetLevel();let Z=m.player,fe=t.anchors.start;Z.x=Z.px=fe.x,Z.vx=0,Z.facing=1,q?(Z.y=Z.py=fe.y+nu,Z.vy=-2,Z.grounded=!1,m.cutscene=!0,re=!0):(Z.y=Z.py=fe.y,Z.vy=0,Z.grounded=!0,m.camera.snap(Z,m.level)),ue=0,gt(),M&&!U&&x.showHelp(!0),C(),n("started",{fromDrop:q})},pause({reason:q="user"}={}){d==="playing"&&(d="paused",E.release(),A.show(!1),x.setHint(""),x.showGoal(!1),K&&(K=!1,clearTimeout(te),x.showIntro(!1)),H&&x.showPause(!0),he=!0,n("paused",{reason:q}))},resume(){d!=="paused"||w||(gt(),U&&x.showGoal(!0),n("resumed"))},restart(){d==="disposed"||d==="loading"||(w&&w.restore(!1),E.release(),m.resetLevel(),re=!1,m.cutscene=!1,S=!1,ue=0,gt(),M&&!U&&x.showHelp(!0),C(),n("restarted"))},skip(){d==="disposed"||d==="loading"||(w&&w.restore(!1),E.release(),A.show(!1),x.showPause(!1),x.showHelp(!1),x.setHint(""),x.showGoal(!1),K&&(K=!1,clearTimeout(te),x.showIntro(!1)),T=!0,re=!1,m.cutscene=!1,b(),m.hideHero=!1,m.finishAtEdge(),d="skipped",x.showWin(!1),he=!0,n("skipped",{anchors:Ie()}))},dispose(){d!=="disposed"&&(d="disposed",cancelAnimationFrame($),J.disconnect(),E.detach(),removeEventListener("blur",le),document.removeEventListener("visibilitychange",pe),s.removeEventListener("focusout",ce),s.removeEventListener("pointerdown",me),removeEventListener("keydown",ge),document.removeEventListener("portfolio-language",L),clearTimeout(te),p.renderer.domElement.removeEventListener("webglcontextlost",Ne),A.dispose(),x.dispose(),v.on=!1,m.dispose(),p.dispose(),u?.remove(),s.classList.remove("mg-host"))},get _debug(){return{game:m,input:E,R:p,tier:f,wonSent:S,onStep(q){R=q},holdIntro(q){clearTimeout(te),x.showIntro(q,1e9),q&&x.showGoal(!1)},place(q,Z){let fe=m.player;fe.x=fe.px=q,fe.y=fe.py=Z,fe.vx=fe.vy=0,m.camera.snap(fe,m.level);for(let ke=0;ke<30;ke++)m.step(Fs);Y(1,Fs)},flush(){let q=p.renderer.getContext();q.readPixels(0,0,1,1,q.RGBA,q.UNSIGNED_BYTE,new Uint8Array(4))},freeze(q){ae&&(cancelAnimationFrame($),q||(Q=-1,$=requestAnimationFrame(oe)))}}}};return ne(),d="ready",he=!0,ae||N(0),n("ready",{anchors:Ie(),tier:f,sharedRenderer:!!o.renderer}),tt}export{Ca as FULL_GAME_URL,Om as mountGame};
