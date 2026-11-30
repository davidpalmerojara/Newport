import{a as an}from"./chunk-6I6YQMCX.js";import{b as on,n as sn}from"./chunk-QQHNYJE3.js";import{a as Ms}from"./chunk-DZP3EJS4.js";import{a as He,c as Es}from"./chunk-WIXXVZQO.js";import{$ as Ha,$b as Wa,$d as pt,$e as $a,Ad as j,B as Ca,Cd as ms,Ce as We,Dd as Ua,F as Aa,Fd as Va,Fe as Ge,Gc as Dt,Ge as Oo,Ha as It,Hd as be,Ne as wo,Pa as Ba,Qd as _e,Rd as Wo,Re as ja,Sd as Oe,Wb as ds,Xe as Gt,Xf as Xa,Ye as Ya,Ze as xs,Zf as ws,_e as Ka,aa as za,ac as Qt,ae as Ee,ag as Ja,ba as La,bf as $e,ca as Pa,da as Da,dc as Na,dd as we,de as Ia,df as Yt,dg as Za,ea as Ga,ed as ze,ef as Se,eg as bs,eh as kt,fa as ps,fd as Ze,fe as gs,fh as Kt,gd as K,ge as et,gf as Ct,i as Sa,id as Oa,if as Uo,kh as tn,l as xo,lf as dt,lg as Qa,m as yo,mf as Ce,n as Xe,nd as St,nf as qa,o as ka,pd as jt,pe as vs,q as xt,rf as bo,t as Ra,ud as je,uf as ys,ug as en,v as _a,va as Bo,vd as ft,xe as No,ya as Fa,yd as Pe}from"./chunk-SFDVSQPB.js";import{a as x0}from"./chunk-VC46IEJQ.js";var Ts=class{constructor(){this.map=new Map}on(e,t){return this.map.has(e)||this.map.set(e,new Set),this.map.get(e).add(t),()=>this.map.get(e)?.delete(t)}emit(e,t){let o=this.map.get(e);if(o)for(let i of[...o])i(t);let a=this.map.get("*");if(a)for(let i of[...a])i({name:e,payload:t})}clear(){this.map.clear()}},me={JUMP:"jump",LAND:"land",SKID:"skid",STEP:"step",WALL_SLIDE:"wallSlide",GROUND_POUND:"groundPound",GLIDE:"glide",LIANA:"liana",SLAB:"slab",RAFT:"raft",SEAL:"seal",BOSS:"boss",COIN:"coin",GEM:"gem",BLOCK_HIT:"blockHit",BLOCK_BREAK:"blockBreak",STOMP:"stomp",ENEMY_DEFEAT:"enemyDefeat",POWERUP_SPAWN:"powerupSpawn",POWERUP:"powerup",HURT:"hurt",DIE:"die",DOOM:"doom",RESPAWN:"respawn",CHECKPOINT:"checkpoint",ENEMY_ALERT:"enemyAlert",ENEMY_ACT:"enemyAct",RESCUE:"rescue",HEARTS:"hearts",HELP_OFFER:"helpOffer",DIFFICULTY:"difficulty",SPRING:"spring",GOAL:"goal",LEVEL_START:"levelStart",LEVEL_CLEAR:"levelClear",SCORE:"score",LIFE:"life",TIME_WARN:"timeWarn",PAUSE:"pause",UI_MOVE:"uiMove",UI_CONFIRM:"uiConfirm",UI_BACK:"uiBack",SHAKE:"shake",HITSTOP:"hitstop",SOUND_CUE:"soundCue"};var Le={EMPTY:0,SOLID:1,ONEWAY:2,BLOCK:3,SPIKE:4,STONE:5,CRUMBLE:6,BOSS:7};var wi=class{constructor(e,t){this.w=e,this.h=t,this.t=new Uint8Array(e*t)}inBounds(e,t){return e>=0&&t>=0&&e<this.w&&t<this.h}get(e,t){return e<0||e>=this.w?Le.SOLID:t<0||t>=this.h?Le.EMPTY:this.t[t*this.w+e]}set(e,t,o){if(this.inBounds(e,t)){let a=t*this.w+e;this.t[a]!==o&&(this.t[a]=o,this.rev=(this.rev||0)+1)}}isSolid(e,t){let o=this.get(e,t);return o===Le.SOLID||o===Le.BLOCK||o===Le.STONE||o===Le.CRUMBLE||o===Le.BOSS}isCrumble(e,t){return this.get(e,t)===Le.CRUMBLE}isOneWay(e,t){return this.get(e,t)===Le.ONEWAY}isHazard(e,t){return this.get(e,t)===Le.SPIKE}};function nn(s){let e=s.map,t=e.length,o=Math.max(...e.map(h=>h.length)),a=new wi(o,t),i=[],n={x:2.5,y:2};for(let h=0;h<t;h++){let l=e[h],u=t-1-h;for(let f=0;f<o;f++){let p=l[f]??".";switch(p){case"#":a.set(f,u,Le.SOLID);break;case"%":a.set(f,u,Le.STONE);break;case"=":a.set(f,u,Le.ONEWAY);break;case"x":a.set(f,u,Le.SPIKE);break;case"&":a.set(f,u,Le.BOSS);break;case":":a.set(f,u,Le.CRUMBLE),i.push({ch:p,x:f+.5,y:u,tx:f,ty:u});break;case"B":case"P":case"M":a.set(f,u,Le.BLOCK),i.push({ch:p,x:f+.5,y:u,tx:f,ty:u});break;case"S":n={x:f+.5,y:u};break;case".":case" ":break;default:i.push({ch:p,x:f+.5,y:u,tx:f,ty:u})}}}let r=[];i.forEach((h,l)=>{h.ch==="J"&&r.push(l)});let c=r.map(h=>i[h]).sort((h,l)=>h.tx-l.tx||l.ty-h.ty);return r.forEach((h,l)=>{i[h]=c[l]}),{map:a,spawns:i,start:n,width:o,height:t,def:s}}function Ft(s,e=Le.SOLID){let t=new Uint8Array(s.w*s.h),o=[],a=(i,n)=>s.inBounds(i,n)&&s.t[n*s.w+i]===e&&!t[n*s.w+i];for(let i=s.h-1;i>=0;i--)for(let n=0;n<s.w;n++){if(!a(n,i))continue;let r=1;for(;a(n+r,i);)r++;let c=1;e:for(;i-c>=0;){for(let l=0;l<r;l++)if(!a(n+l,i-c))break e;c++}for(let l=0;l<c;l++)for(let u=0;u<r;u++)t[(i-l)*s.w+n+u]=1;let h=[...Array(r)].some((l,u)=>!s.isSolid(n+u,i+1));o.push({x0:n,x1:n+r,yBottom:i-c+1,yTop:i+1,topExposed:h})}return o}var G={skyZenith:2787048,skyMid:6272238,skyHorizon:14086866,sunCore:16774095,sunGlow:16761950,cloudLit:16775920,cloudShade:11123929,cloudRim:16769184,sunLight:16769192,hemiSky:10476747,hemiGround:7311162,rimWarm:16764806,fog:8373926,godRay:16773304,grassTop:5226038,grassMid:2595400,grassDeep:1011262,grassTip:11067966,leafDark:741940,leafTeal:1348222,mossJade:4177791,mossLime:10147386,stoneLight:14733222,stoneMid:12099449,stoneDark:7692620,stoneTeal:8825756,stoneShadow:3879232,stoneCream:14733222,stonePeach:13216640,stoneCoral:11045736,stoneTerracotta:9073240,glyphGlow:4063176,earth:5913126,rootBrown:7029288,waterShallow:4253380,waterMid:1225644,waterDeep:681600,waterFoam:16777215,caustic:14876656,woodLight:12089925,woodDark:6175266,rope:14267002,flowerMagenta:16723855,flowerRed:16726570,flowerOrange:16747034,flowerYellow:16765503,flowerWhite:16774374,flowerViolet:9067519,gold:16761370,goldLight:16773242,goldDark:12085760,jade:3137696,gem:3531775,heroSkin:13931624,heroHair:5185302,heroJacket:15124106,heroShirt:3108710,heroPants:2503262,heroScarf:14950190,heroScarfDark:10687007,heroLeather:8013092,heroBoots:4663835,heroAccent:16751146,heroLens:8380671,uiInk:1254428,uiCream:16774364,uiGold:16761370,uiRed:14950190,uiJade:3135136};var $t=null;function Vo(){if($t)return $t;let s=256,e=new Uint8Array(s*4);for(let t=0;t<s;t++){let o=t/(s-1),a=(r,c,h)=>{let l=Math.min(1,Math.max(0,(h-r)/(c-r)));return l*l*(3-2*l)},i=.52+.3*a(.4,.52,o)+.18*a(.62,.8,o),n=Math.round(i*255);e[t*4]=n,e[t*4+1]=n,e[t*4+2]=n,e[t*4+3]=255}return $t=new Ia(e,s,1,Ba),$t.magFilter=Bo,$t.minFilter=Bo,$t.generateMipmaps=!1,$t.needsUpdate=!0,$t}var Ve={low:!1};function ln(s){Ve.low=s==="low"}var Ae={uSunDirView:{value:new K(.5,.6,.4)},uTime:{value:0},uGloss:{value:1}},rn=new K;function cn(s,e,t){rn.copy(e).transformDirection(s.matrixWorldInverse),Ae.uSunDirView.value.copy(rn),Ae.uTime.value=t}function De(s={}){let e=new bo({color:s.color??16777215,vertexColors:!!s.vertexColors,gradientMap:Vo(),map:s.map??null,emissive:s.emissive??0,emissiveIntensity:s.emissiveIntensity??1,transparent:!!s.transparent,opacity:s.opacity??1,side:s.side??xo}),t=s.rim??.55,o=new j(s.rimColor??G.rimWarm),a=s.rimPower??3,i=s.sheen??.18,n=s.spec??0,[r,c,h]=s.softSpec?[10,.25,.95]:[60,.5,.62],l=()=>Ve.low&&t<.8,u={uRim:{value:t},uRimColor:{value:o},uRimPower:{value:a},uSheen:{value:i},uSheenColor:{value:new j(G.hemiSky)},uSpec:{value:n},uSpecShape:{value:new K(r,c,h)}};return e.onBeforeCompile=f=>{l()||(f.uniforms.uSunDirView=Ae.uSunDirView,Object.assign(f.uniforms,u),f.uniforms.uGloss=Ae.uGloss,f.fragmentShader=f.fragmentShader.replace("#include <common>",`#include <common>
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
#include <opaque_fragment>`))},e.customProgramCacheKey=()=>l()?"toon-v2-lite":"toon-v2",e.userData.toonLite=l,e.userData.toonU=u,e}function y0(s=2758224,e=.03){return new Ce({uniforms:{uColor:{value:new j(s)},uThickness:{value:e}},vertexShader:`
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
      }`,side:yo,polygonOffset:!0,polygonOffsetFactor:2,polygonOffsetUnits:4})}function At(s,e=2758224,t=.03){let o=y0(e,t),a=[];s.traverse(i=>{i.isMesh&&!i.userData.noOutline&&!i.userData.isOutline&&a.push(i)});for(let i of a){let n=new Ee(i.geometry,o);n.userData.isOutline=!0,n.castShadow=!1,n.receiveShadow=!1,i.add(n)}return o}var Qe=s=>new j(s);function Ie(s,e){let t=Math.sin(s*127.1+e*311.7)*43758.5453;return t-Math.floor(t)}function Ue(s,e){let t=Math.floor(s),o=Math.floor(e),a=s-t,i=e-o,n=a*a*(3-2*a),r=i*i*(3-2*i),c=Ie(t,o),h=Ie(t+1,o),l=Ie(t,o+1),u=Ie(t+1,o+1);return c+(h-c)*n+(l-c)*r+(c-h-l+u)*n*r}var Eo,Ss,hn=`
varying vec3 vWPos; varying vec3 vWNrm; varying float vTopDist; varying float vMossK;`,w0=`
float h21(vec2 p){ p = fract(p*vec2(123.34, 456.21)); p += dot(p, p+45.32); return fract(p.x*p.y); }
float vn(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.0-2.0*f);
  return mix(mix(h21(i),h21(i+vec2(1,0)),f.x), mix(h21(i+vec2(0,1)),h21(i+vec2(1,1)),f.x), f.y); }`;function un(s,e,t,o,a=""){let i=s.onBeforeCompile;return s.onBeforeCompile=n=>{i(n),Object.assign(n.uniforms,s.userData.extraUniforms||{}),n.vertexShader=n.vertexShader.replace("#include <common>","#include <common>"+hn+`
attribute float topDist;`+(s.userData.mossK?`
attribute float mossK;`:"")).replace("#include <begin_vertex>",`#include <begin_vertex>
  vWPos = (modelMatrix * vec4(transformed, 1.0)).xyz; vWNrm = normalize(mat3(modelMatrix) * objectNormal); vTopDist = topDist;
  vMossK = ${s.userData.mossK?"mossK":"1.0"};`),n.fragmentShader=n.fragmentShader.replace("#include <common>","#include <common>"+hn+w0+t).replace("#include <color_fragment>",`#include <color_fragment>
`+o).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
`+(Ve.low?"":a))},s.customProgramCacheKey=()=>Ve.low?e+"-lite":e,s}var b0=`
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
}`;function _s(){return Eo||(Eo=De({vertexColors:!0,rim:.4,sheen:.12}),Eo.userData.mossK=!0,Eo.userData.extraUniforms={uStoneA:{value:Qe(G.stoneLight)},uStoneB:{value:Qe(G.stoneMid)},uStoneC:{value:Qe(G.stoneTeal)},uStoneDark:{value:Qe(G.stoneShadow)},uMoss:{value:Qe(G.mossJade)},uMossLime:{value:Qe(G.grassMid)},uGlyph:{value:Qe(G.glyphGlow)},uEarth:{value:Qe(G.earth)}},un(Eo,"rock-masonry-v3",b0,`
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
}`),Ss=De({vertexColors:!0,rim:.6,sheen:.1,spec:.04}),Ss.userData.extraUniforms={uLime:{value:Qe(G.grassTip)},uDeep:{value:Qe(G.grassDeep)},uJade:{value:Qe(G.mossJade)}},un(Ss,"grass-top-v3","uniform vec3 uLime; uniform vec3 uDeep; uniform vec3 uJade;",`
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
}`)),{rock:Eo,grass:Ss}}var gt=1.72,tt=Math.fround,bi=s=>tt(s-Math.floor(s));function rt(s,e){let t=bi(tt(s*tt(.1031))),o=bi(tt(e*tt(.1031))),a=t,i=tt(tt(t*tt(o+tt(33.33)))+tt(o*tt(a+tt(33.33)))+tt(a*tt(t+tt(33.33))));return t=tt(t+i),o=tt(o+i),a=tt(a+i),bi(tt(tt(t+o)*a))}function Mo(s,e){let t=gt,o=2.05,a=Math.floor(e/t),i=a*t,n=rt(a,3.7)*9,r=s+n,c=Math.floor(r/o),h=c*o+(rt(c,a)-.5)*o*.5,l=(c+1)*o+(rt(c+1,a)-.5)*o*.5,u=c;r<h?(l=h,u=c-1,h=u*o+(rt(u,a)-.5)*o*.5):r>l&&(h=l,u=c+1,l=(u+1)*o+(rt(u+1,a)-.5)*o*.5);let f=h,p=l,m=i,x=i+t,T=0,d=null;if(rt(u*1.7+.3,a*2.3+5.1)<.16&&p-f<2.4)T=1;else{d=i+t*(.4+rt(a,8.1)*.2)+(rt(u,a+.5)-.5)*.12;let b=e>=d?1:0;if(b?m=d:x=d,rt(u*3.1+b,a*1.3+2)<.38&&p-f>1.5){let w=f+(p-f)*(.35+rt(u+b*7,a+4)*.3);r<w?p=w:f=w}}let v=Math.floor((f+p)*3),g=Math.floor((m+x)*3);return{x0:f-n,x1:p-n,y0:m,y1:x,kind:T,split:d,bh:rt(v+.37,g+.37),bh2:rt(v+5.9,g+5.9)}}var fn=s=>s.bh>.57&&s.bh<.85,Si=(s,e,t)=>-e*t+s*.37+11;function E0(s,e,t){let o=[],a=[],i=(p,m,x,T)=>{let d=o.length/3;for(let g=0;g<m.length;g++)for(let b=0;b<p.length;b++)o.push(...x(p[b],m[g]));let v=p.length;for(let g=0;g+1<m.length;g++)for(let b=0;b+1<v;b++){let w=d+g*v+b,H=w+1,E=w+v,A=E+1;T?a.push(w,E,H,H,E,A):a.push(w,H,E,H,A,E)}},n=s[0],r=s[s.length-1],c=e[0],h=e[e.length-1],l=t[0],u=t[t.length-1];i(s,e,(p,m)=>[p,m,u],!1),i([n,r],[c,h],(p,m)=>[p,m,l],!0),i(t,e,(p,m)=>[r,m,p],!0),i(t,e,(p,m)=>[n,m,p],!1),i(s,t,(p,m)=>[p,h,m],!0),i([n,r],[l,u],(p,m)=>[p,c,m],!1);let f=new Oe;return f.setAttribute("position",new _e(o,3)),f.setIndex(a),f}function Ei(s,e,t,o){let a=[s],i=s+t,n=e-t;if(n-i>.02){a.push(i);let r=Math.max(1,Math.round((n-i)/o));for(let c=1;c<r;c++)a.push(i+(n-i)*c/r);a.push(n)}return a.push(e),a}function ki(s){let e=s.cap!==!1,t=e?s.yTop-.12:s.yTop,o=s.seed??0,a=[s.yBottom],i=e?.6:.3,n=.8,r=s.x1-s.x0<=4.5&&s.yTop-s.yBottom>=5;if(r){let l=[];for(let p=Math.ceil(s.yBottom/gt+1e-6)-1;p*gt<t;p++){let m=p*gt;m>s.yBottom&&l.push(m);let x=!0,T=0,d=0,v=g=>{let b=Mo(g,m+.86);b.kind?x=!1:(T+=b.split,d++)};for(let g=s.x0+.05;g<s.x1;g+=.2)v(g);for(let g=s.z0+.05;g<s.z1;g+=.25)v(Si(s.x0,g,-1)),v(Si(s.x1,g,1));if(x&&d){let g=T/d;g>s.yBottom&&l.push(g)}}l.sort((p,m)=>p-m);let u=s.yBottom,f=0;for(;;){let p=u+(u===s.yBottom?Math.max(n,1.2):1.2),m=l.filter(T=>T>=p&&T<=u+3.5&&t-T>=i),x=m.length?m[Math.floor(Ie(o*1.31+f++*.77,s.x0*.19+3.3)*m.length)]:l.find(T=>T>=p&&t-T>=i);if(x===void 0)break;a.push(x),u=x}}else for(let l=Math.ceil(s.yBottom/gt+1e-6);l*gt<t-1e-6;l++){let u=l*gt;u-a[a.length-1]<(a.length===1?n:.3)||t-u<i||a.push(u)}a.push(t);let c=s.x1-s.x0<2.5,h=[];for(let l=0;l+1<a.length;l++){let u=a[l],f=a[l+1],p=l+2===a.length,m=Math.round(u/gt*8),x=Ie(m*1.37+o*.71,s.x0*.13+2.1),T=Ie(m*2.11+o,s.x1*.17+5.3),d=Ie(m*.73+o*1.9,s.x0*.29+8.7),v=Ie(m*3.3+o*.3,11.1),g=r?.5:1;h.push({y0:u,y1:f,top:p,dz:p&&e?v*.03:(v-.5)*.04,dxL:(c?.35:g)*(x*.13-.02),dxR:(c?.35:g)*(T*.13-.02),c:Math.min((.07+d*.08)*(r?.6:1),(f-u)*.3)})}if(e&&h.length>1){let l=h[h.length-1],u=h[h.length-2];u.dxL=Math.min(u.dxL,l.dxL),u.dxR=Math.min(u.dxR,l.dxR)}return{yTop:t,courses:h,capped:e,seed:o,column:r}}function Mi(s,e,t){let o=t*(.5+.8*Ue(s*3.3+e*1.9,2.7)),a=.34,i=Math.floor(s/a);if(Ie(i*1.93+e*.37,5.1)<.34){let r=(s/a-i-.2-.25*Ie(i,e+2.2))/(.3+.3*Ie(i+.5,e));r>0&&r<1&&(o=Math.max(o,(.1+.14*Ie(i+.7,e+1.1))*Math.pow(Math.sin(Math.PI*r),.35)))}return o}var M0=.12;function T0(s,e,t){let o=[];for(let a=s,i=0;a<e&&i<600;i++){let n=Mo(a,t),r=Math.max(n.x1,a+.02);o.push({u0:a,u1:r,b:n}),a=r+1e-4}return o}function S0(s,e,t){let a=[];for(let i=Math.floor((s-1)/2.9);i<=Math.floor((e+1)/2.9);i++){let n=rt(i,51.3);if(n>=.62)continue;let r=1.2+3.4*rt(i,2.2);if(t>r+.1)continue;let h=(i+.3+.4*rt(i,9.9))*2.9+.22*Math.sin(t*1.4+n*20)+.1*Math.sin(t*3.3+n*7)+(n-.3)*.25*t;a.push(h);let l=.4+r*.3;t>l&&t<r*.75+.1&&a.push(h+(rt(i,6.6)>.5?1:-1)*(t-l)*.4)}return a}function k0(s,e,t){let{courses:o,seed:a}=e,i=[],n=t>.9;for(let c=0;c+1<o.length;c++){let h=o[c].y1,l=h-Math.min(M0,(h-o[c].y0)*.5),u=s.yTop-.12-h,f=n?S0(s.x0,s.x1,Math.max(0,u)):[],p=e.column?.5:1,m=u<4&&t>.9||s.ends&&s.cap===!1&&u<2.2,x=(v,g)=>{let b=0,w=()=>Ie(a*3.71+c*17.3+g+b++*.618,h*1.37+s.x0*.11+5.5),H=w()<.5,E=0,A=0,D=()=>{E=0,A=(w()<.7?1:-1)*(.035+.055*w())*p};D();for(let L of v)(E>=4||E>0&&w()<.45)&&(H=!H,D()),E++,L.flush=H||g===0&&f.some(z=>z>L.u0-.2&&z<L.u1+.2),L.step=L.flush?0:A,L.r=L.flush?.1:.5+.55*w(),m&&(L.flush=!0,L.step=0,L.r=.1);if(!m&&v.length>=3&&v.every(L=>L.flush===v[0].flush)){let L=v[Math.floor(v.length/2)];L.flush=!L.flush,L.step=L.flush?0:A||.05*p,L.r=L.flush?.1:.8}return v},T=x(T0(s.x0-.4,s.x1+.4,l),0),d=(v,g,b)=>{let w=[],H=null;for(let E=s.z0-.3;E<=s.z1+.3+1e-6;E+=.04){let A=Mo(Si(v,E,g),l);(!H||A.x0!==H.b.x0)&&(H={u0:E,u1:E,b:A},w.push(H)),H.u1=E}return x(w,b)};i.push({Y:h,front:T,L:d(s.x0,-1,17.3),R:d(s.x1,1,29.1)})}return{joints:i,at:(c,h)=>{for(let l of c)if(h<=l.u1+5e-5)return l;return c[c.length-1]}}}function R0(s){let e=s.detail??1,t=ki(s),{capped:o,seed:a}=t,i=o?gn(s,t):null,n=i?i.feats.filter(T=>T.set):[],r=Ie(a*1.7+s.x0*.37,6.1),c=s.x1-s.x0>=1.9&&s.yTop-s.yBottom>=2.5,h=s.moss??(o?1:c&&r<.4?.92+r*.2:.62+Ie(a*2.3+s.x0,3.3)*.16),l=null;if(t.column&&o&&s.moss===void 0){let T=s.yTop-s.yBottom,d=s.x1-s.x0,v=Ie(a*2.9+s.x0*.61,12.7),g=we.clamp(T*(.45+.2*Ie(a*1.3,4.9)),2.5,8),b=Math.min(.42+.26*Ie(a,s.x0+1.7),d*.3);l={xt:s.x0+b+.1+v*(d-2*b-.2),hw:b,K:g/.5,Lt:g,ph:v*6.28},l.at=(w,H)=>{let E=l.xt+.16*Math.sin(H*.9+l.ph)+.07*Math.sin(H*2.3+l.ph*2);return Math.pow(Bt((w-E)/l.hw),1.6)}}let u=[],f=(T,d,v,g)=>{for(let b of d)b>v&&b<g&&T.push(b);return T.sort((b,w)=>b-w),T.filter((b,w)=>w===0||b-T[w-1]>.012||w===T.length-1)},p=k0(s,t,h),m=t.courses.length;for(let T of t.courses){let{y0:d,y1:v,top:g,dz:b,dxL:w,dxR:H,c:E}=T,A=s.x0-w,D=s.x1+H,L=s.z1+b,z=s.z0,I=Ei(A,D,E,1/(1.5*e)),U=Ei(d,v,E,1/(2.2*e)),re=[z,L-E,L],ne=t.courses.indexOf(T),_=ne+1<m?p.joints[ne]:null,N=ne>0?p.joints[ne-1]:null,F=!Ve.low&&o&&ne===m-2,Z=s.yTop-v<4.6,oe=!!N&&N.front.some(y=>y.flush),pe=(y,M)=>{if(!_)return 0;let C=we.clamp(M,d+.01,v-.01),R=Mo(y,C),B=p.at(_.front,y),O=B.b,$=B.flush?0:B.step;return F&&($+=(Ie(O.x0*1.37+.2,O.y0*2.11+7.7)-.5)*(B.flush?.02:.06)),(O.x0!==R.x0||O.y0!==R.y0)&&($*=we.clamp((M-d)/Math.max(.05,O.y0-d),0,1)),N&&p.at(N.front,y).flush&&($*=Et(d+.02,d+.34,M)),$};if(Z&&(_||N)&&!Ve.low){let y=[],M=(C,R,B)=>{for(let O=0;O+1<C.length;O++){let $=C[O],ee=C[O+1];if(!R&&$.flush===ee.flush&&Math.abs($.r-ee.r)<.06)continue;let ae=($.u1+ee.u0)/2;B.push(ae-.04,ae+.04)}};for(let C of[_,N])C&&M(C.front,!!(F&&C===_),y);if(_){let C=[];for(let R=Math.floor(d/gt);R*gt<v;R++){let B=R*gt+gt*(.4+rt(R,8.1)*.2);C.push(B-.07,B+.07)}U=f(U,C,d+E+.03,v-E*.3-.03)}oe&&_&&(U=f(U,[d+.17,d+.34],d+E+.02,v-E-.02)),I=f(Ei(A,D,E,1/e),y,A+E+.02,D-E-.02)}let ie=g&&n.length>0,de=n.length>0&&v>s.yTop-1.9;if(de){let y=[];for(let M of n)for(let C=M.c-M.hw*2;C<=M.c+M.hw*2;C+=ie&&Math.abs(C-M.c)<M.hw*1.05?.09:.2)y.push(C);I=f(I,y,A+E+.02,D-E-.02)}if(ie){U=f(U,[v-.08,v-.2,v-.34],d+E+.03,v-.02),re=f(re,[L-.08,L-.2,L-.34,L-.5,L-.7],z+.05,L-.02);let y=[];for(let M of n)for(let C of M.cuts)y.push(C-.05,C-.02,C,C+.02,C+.05);I=f(I,y,A+E+.02,D-E-.02)}let ve=g&&!o&&!s.ends,k=T===t.courses[0]&&o&&s.yBottom>-2,P=k?Math.min(.34,(v-d)*.4):0;if(k&&(U=f(U,[d+.05,d+.12,d+.2,d+.3,d+.4].filter(y=>y<d+P+.02),d+.02,v-E-.03),re=f(re,[L-.05,L-.12,L-.2,L-.3],z+.05,L-.02),I=f(I,[A+.06,A+.15,A+.26,D-.06,D-.15,D-.26],A+.02,D-.02)),ve){let y=[];for(let C=A+.04;C<D-.04;C+=.1)y.push(C);I=f(I,y,A+.02,D-.02),U=f(U,[v-.05,v-.12,v-.22,v-.34],d+E+.03,v-.02);let M=[];for(let C=z+.3;C<L-.4;C+=.3)M.push(C);re=f(re,[...M,L-.05,L-.12,L-.22,L-.34,z+.12,z+.25],z+.02,L-.02),I=f(I,[A+.05,A+.12,A+.22,D-.05,D-.12,D-.22],A+.02,D-.02)}if(l&&v>s.yTop-l.Lt-1){let y=[];for(let M=l.xt-l.hw-.25;M<=l.xt+l.hw+.25;M+=.1)y.push(M);I=f(I,y,A+E+.02,D-E-.02)}if(l&&v>s.yTop-l.Lt-1){let y=[];for(let M=d+.2;M<v-.2;M+=.45)y.push(M);U=f(U,y,d+E+.03,v-E-.03)}let Y=E0(I,U,re),q=Y.attributes.position,ue=new Float32Array(q.count*3),le=new Float32Array(q.count),S=new Float32Array(q.count).fill(h);for(let y=0;y<q.count;y++){let M=q.getX(y),C=q.getY(y),R=q.getZ(y),B=Math.abs(R-L)<1e-5,O=Math.abs(M-A)<1e-5,$=Math.abs(M-D)<1e-5,ee=Math.abs(C-d)<1e-5,ae=Math.abs(C-v)<1e-5,te=0,ce=M,fe=C,se=R,W=xe=>xe?p.at(xe.front,ce).r:1,J=xe=>xe?p.at(O?xe.L:xe.R,se).r:1,he=1;if(B&&(O||$||ee&&!k||ae&&!g)){let xe=O||$?1:0;ee&&!k&&(xe=Math.max(xe,W(N))),ae&&!g&&(xe=Math.max(xe,W(_))),R-=E*xe,te=1,!O&&!$&&(he=Math.min(1,xe))}if((O||$)&&(ee&&!k||ae&&!g)){let xe=Math.max(ee&&!k?J(N):0,ae&&!g?J(_):0);M+=(O?1:-1)*E*.8*xe,te=1,B||(he=Math.min(1,xe))}g&&!o&&ae&&(B||O||$)&&(te=Math.max(te,.6)),g&&o&&ae&&(O||$)&&(M+=O?.05:-.05,C-=.035);let ge=0,Te=0;if(ie&&M>A+E&&M<D-E){ge=i.setMask(M);let xe=i.crumble(M);Te=xe.crack*ge;let Ne=ge*Math.max(.04,.1+xe.drop+xe.side)+Te*.07,nt=vo=>ge*xe.tilt*we.clamp((vo-(L-.7))/.7,0,1),Ke=v-Ne-nt(L);ae&&(C-=Ne+nt(R));let Je=ge*xe.r*(.06+.2*Ue(M*4.1+a*1.7,4.4)+.12*Math.pow(Ue(M*9.3+a,7.7),2)),Lt=R-(L-Je),Pt=C-(Ke-Je);if(Je>.01&&Lt>0&&Pt>0){let vo=Math.hypot(Lt,Pt),Ta=Je/vo;R=L-Je+Lt*Ta,C=Ke-Je+Pt*Ta,te=Math.max(te,.5)}}if(k&&C<d+P+1e-6){let xe=P*(.55+.45*Ue(M*1.9+a,3.1)),Ne=P*(.6+.4*Ue(R*2.3+a,6.2)),nt=(Je,Lt,Pt)=>Pt>.01&&Je>0&&Lt>0?Pt/Math.hypot(Je,Lt):0,Ke=nt(R-(L-xe),d+xe-C,xe);Ke&&(R=L-xe+(R-(L-xe))*Ke,C=d+xe-(d+xe-C)*Ke,te=Math.max(te,.7)),Ke=nt(A+Ne-M,d+Ne-C,Ne),Ke&&(M=A+Ne-(A+Ne-M)*Ke,C=d+Ne-(d+Ne-C)*Ke,te=Math.max(te,.7)),Ke=nt(M-(D-Ne),d+Ne-C,Ne),Ke&&(M=D-Ne+(M-(D-Ne))*Ke,C=d+Ne-(d+Ne-C)*Ke,te=Math.max(te,.7))}let ct=0;if(ve&&C>v-.4){ct=1,ae&&!B&&!O&&!$&&(C+=(Ue(M*3.7+a,R*3.7)-.5)*.035);let xe=Mi(M,a,E),Ne=Mi(R+7.3,a+3,E),nt=Mi(R+13.9,a+5,E),Ke=(Lt,Pt,vo)=>vo>.01&&Lt>0&&Pt>0?vo/Math.hypot(Lt,Pt):0,Je=Ke(R-(L-xe),C-(v-xe),xe);Je&&(R=L-xe+(R-(L-xe))*Je,C=v-xe+(C-(v-xe))*Je,te=Math.max(te,.5)),Je=Ke(A+Ne-M,C-(v-Ne),Ne),Je&&(M=A+Ne-(A+Ne-M)*Je,C=v-Ne+(C-(v-Ne))*Je,te=Math.max(te,.5)),Je=Ke(M-(D-nt),C-(v-nt),nt),Je&&(M=D-nt+(M-(D-nt))*Je,C=v-nt+(C-(v-nt))*Je,te=Math.max(te,.5))}let bt=s.yTop-C;if(bt>.2){let xe=((Ue(M*.7+a*3,C*.5)-.5)*.1+Math.min(bt,4)*.012)*(1-ge);R>L-E-1e-4&&(R+=xe),M<A+E*.8+1e-4?M-=xe*.6:M>D-E*.8-1e-4&&(M+=xe*.6)}if(_){let xe=we.clamp((se-(L-.8))/Math.max(.05,.8-E),0,1);xe>0&&(R+=pe(ce,fe)*xe)}q.setXYZ(y,M,C,R);let it=o?1-Math.exp(-Math.max(0,bt-.1)*2.4)*.45*(1-ge):1,ut=we.lerp(1,.7,we.clamp(bt/7,0,1)),fs=te&&te!==.5?1-(1-(ee?.62:ae?.8:.78))*he:1,go=it*ut*fs*(1-(ae?.4:0)*ge)*(1-.75*Te);if(ct&&(go*=ae?.34:te===.5?.62:1),s.yBottom>-2&&(go*=we.lerp(.2,1,Et(0,.75,C-s.yBottom))),ue[y*3]=go,ue[y*3+1]=go,ue[y*3+2]=go,le[y]=Math.max(0,bt-.12),l&&R>L-E-.02){let xe=l.at(M,C)*(.3+.95*Ue(M*4+a*1.3,C*1.5+a));S[y]=h*(1+(l.K-1)*xe),ue[y*3]*=1-.45*Math.min(1,xe*1.5),ue[y*3+1]=ue[y*3+2]=ue[y*3]}de&&(S[y]=h*(1-Math.min(1,i.tear(M))),te===.5&&(le[y]=Math.min(le[y],.27)));{let xe=Math.round(fe/gt)*gt,Ne=p.joints.find(Ke=>Math.abs(Ke.Y-xe)<.02),nt=0;if(Ne){let Ke=(O||$)&&!B?p.at(O?Ne.L:Ne.R,se):p.at(Ne.front,ce);nt=Ke.flush?0:Math.min(1,Ke.r)}ue[y*3+2]=ue[y*3]*(.9+.1*nt)}}Y.setAttribute("color",new be(ue,3)),Y.setAttribute("topDist",new be(le,1)),Y.setAttribute("mossK",new be(S,1)),u.push(Y)}let x=u.length===1?u[0]:He(u,!1);if(u.length>1)for(let T of u)T.dispose();return x.computeVertexNormals(),x}var Rs=.14,Bt=s=>Math.abs(s)>=1?0:.5+.5*Math.cos(Math.PI*s),Et=(s,e,t)=>{let o=we.clamp((t-s)/(e-s),0,1);return o*o*(3-2*o)},mn=(s,e=.55)=>Et(1,e,Math.abs(s));function gn(s,e){let t=e.seed,o=e.courses[e.courses.length-1],a=s.x1-s.x0,i=Math.min(s.x0-Rs,s.x0-o.dxL-.12),n=Math.max(s.x1+Rs,s.x1+o.dxR+.12),r=0,c=()=>Ie(t*7.13+r++*1.618+.5,s.x0*.31+s.yTop*.7+4.2),h=[],l=e.yTop,u=(d,v)=>{for(let g=d-v*1.2;g<=d+v*1.2+1e-6;g+=.1){for(let b of[.2,.75])if(fn(Mo(g,l-b)))return!1;if(fn(Mo(g+(s.z1-.2)*.21,.86)))return!1}return!0};for(let d=i+.45+c()*1.4;d<n-.5;){let v=c();if(a>=2.2&&v<.62){let g=.25+c()*.5,b=-(.42+c()*.26),w=d;for(;w+2*g<n-.35&&w<d+4&&!u(w+g,g);)w+=.15;w+2*g<n-.35&&w<d+4&&(h.push({set:!0,c:w+g,hw:g,a:b}),d=w+g*2+.6)}else if(v<.72){let g=.3+c()*.7;h.push({c:d+g,hw:g,a:.035+c()*.07}),d+=g*2}d+=.6+c()*1.8}let f=d=>{let v=0;for(let g of h)g.set&&(v=Math.max(v,mn((d-g.c)/g.hw,.5)));return v},p=d=>{let v=0;for(let g of h)g.set&&(v=Math.max(v,Et(2,.25,Math.abs(d-g.c)/g.hw)));return v*1.3*(.7+.6*Ue(d*5.3+t*.37,8.8))},m=0,x=()=>Ie(t*4.07+m++*1.37+.2,s.x0*.43+s.yTop*1.1+13.3);for(let d of h){if(!d.set)continue;let v=d.hw>.45&&x()<.6?3:2,g=d.c-d.hw*.75,b=d.c+d.hw*.75;d.cuts=[];for(let w=1;w<v;w++)d.cuts.push(g+(b-g)*(w+(x()-.5)*.5)/v);d.pieces=[];for(let w=0;w<v;w++)d.pieces.push({drop:.02+x()*.12,tilt:x()*.1,side:(x()-.5)*.08,r:.7+x()*.8})}return{feats:h,XL:i,XR:n,H:c,setMask:f,tear:p,w:a,crumble:d=>{for(let v of h){if(!v.set||Math.abs(d-v.c)>v.hw*1.05)continue;let g=0;for(;g<v.cuts.length&&d>v.cuts[g];)g++;let b=v.pieces[g],w=0;for(let A of v.cuts)w=Math.max(w,1-Et(.015,.05,Math.abs(d-A)));let H=g?v.cuts[g-1]:v.c-v.hw,E=g<v.cuts.length?v.cuts[g]:v.c+v.hw;return{drop:b.drop,tilt:b.tilt,side:b.side*(d-(H+E)/2),r:b.r,crack:w}}return{drop:0,tilt:0,side:0,r:1,crack:0}}}}function _0(s,e,t,o=[]){let a=e.seed,i=e.courses[e.courses.length-1],n=gn(s,e),{feats:r,XL:c,XR:h,H:l,w:u}=n,f=Math.max(s.z1+Rs,s.z1+i.dz+.11),p=s.z0-Rs,m=()=>u>=1.5&&l()<.6?{d:.2+l()*.16,e:.32+l()*Math.min(.45,u*.15)}:null,x=o.some(_=>_.kind==="wall"&&_.side<0),T=o.some(_=>_.kind==="wall"&&_.side>0),d=m(),v=m(),g=x?null:d,b=T?null:v,w=_=>{let N=(Ue(_*1.7+a*3.1,3.7)-.5)*.05;for(let F of r){if(!F.set){N+=F.a*Bt((_-F.c)/F.hw);continue}let Z=mn((_-F.c)/F.hw);N+=Z*(F.a+(Ue(_*6.3+a*2.3,1.9)-.5)*.16)}return g&&(N-=g.d*Bt((_-c)/g.e)),b&&(N-=b.d*Bt((h-_)/b.e)),Math.max(N,-.8)},H=(_,N,F)=>(Ue(_*1.9+a*1.3,F)-.5)*.04-(N?N.d*Bt((f-_)/N.e):0),E=.18,A=[],D=(_,N,F,Z,oe,pe)=>A.push({bx:_,bz:N,nx:F,nz:Z,off:oe,edge:pe}),L=(_,N,F,Z)=>{let oe=Math.max(1,Math.round(Math.abs(N-_)/F));for(let pe=0;pe<oe;pe++)Z(_+(N-_)*pe/oe)},z=(_,N,F,Z,oe,pe,ie)=>{for(let ve=0;ve<3;ve++){let k=ve/3,P=F+(Z-F)*k;D(_+Math.cos(P)*E,N+Math.sin(P)*E,Math.cos(P),Math.sin(P),oe+(pe-oe)*k,ie)}},I=t?.24:.16,U=t?.3:.2;L(p+E,f-E,U,_=>D(c,_,-1,0,H(_,g,5.3),"L")),z(c+E,f-E,Math.PI,Math.PI/2,H(f-E,g,5.3),w(c+E),"C");{let _=N=>r.some(F=>F.set&&Math.abs(N-F.c)<F.hw+.12);for(let N=c+E;N<h-E-1e-4;)D(N,f,0,1,w(N),"F"),N+=_(N)?t?.1:.06:I}z(h-E,f-E,Math.PI/2,0,w(h-E),H(f-E,b,8.1),"C"),L(f-E,p+E,U,_=>D(h,_,1,0,H(_,b,8.1),"R")),z(h-E,p+E,0,-Math.PI/2,H(p+E,b,8.1),0,"B"),L(h-E,c+E,1,_=>D(_,p,0,-1,0,"B")),z(c+E,p+E,-Math.PI/2,-Math.PI,0,H(p+E,g,5.3),"B");let re=0;for(let _=0;_<A.length;_++){let N=A[_];N.x=N.bx+N.nx*N.off,N.z=N.bz+N.nz*N.off}for(let _=0;_<A.length;_++){let N=A[_],F=A[(_+A.length-1)%A.length],Z=A[(_+1)%A.length],oe=Z.x-F.x,pe=Z.z-F.z,ie=Math.hypot(oe,pe)||1;oe/=ie,pe/=ie;let de=pe,ve=-oe;de*N.nx+ve*N.nz<0&&(de=-de,ve=-ve),N.nx=de,N.nz=ve,N.tx=oe,N.tz=pe,_&&(re+=Math.hypot(N.x-A[_-1].x,N.z-A[_-1].z)),N.S=re}let ne=[];for(let _=l()*.5;_<re;_+=.3+l()*1.3)l()<.6&&ne.push({c:_,hw:.13+l()*.3,a:.07+Math.pow(l(),1.3)*.26});for(let _ of A){let N=_.edge==="B",F=Et(-.1,-.3,_.off),Z=0;if(!N)for(let oe of ne)Z=Math.max(Z,oe.a*Bt((_.S-oe.c)/oe.hw));Z*=1-F,_.t=N?.22:.11+.1*Math.pow(Ue(_.S*1.15+a*1.7,7.7),1.4)+Math.max(0,_.off)*1.2+Z,(_.edge==="L"||_.edge==="R")&&(_.t=Math.max(_.t,.17)),_.t=Math.max(_.t,.13+.12*F),_.x+=_.nx*Z*.18,_.z+=_.nz*Z*.18,_.roll=Math.min(.4*_.t,.018+.075*Ue(_.S*2.7+a*.9,9.1)),_.jit=(Ue(_.S*5.3+a,2.6)-.5)*.035,_.k=N?0:Et(-.13,-.05,_.off)}return{pts:A,tc:i,XL:c,XR:h,ZF:f,ZB:p,cf:n}}var pn=(s,e=.055,t=0)=>[[-.08,0],[-.03,e*.26],[t*.3,e],[.006+t,.45*s],[-.025+t*.5,.85*s],[-.09,s],[-.3,s+.02]];function dn(s,e=[]){let t=Ve.low,o=ki(s),{pts:a,tc:i,ZF:n,cf:r}=_0(s,o,t,e),c=s.yTop,h=[],l=[],u=[],f=(S,y,M,C,R,B)=>(h.push(S,y,M),l.push(C,R,B),h.length/3-1),p=[],m=null,x=a.length;{let S=a.map(ce=>new ze(ce.x-ce.nx*.08,ce.z-ce.nz*.08)),y=Ya.triangulateShape(S,[]),M=h.length/3;for(let ce of S)f(ce.x,c,ce.y,0,1,0);let[C,R,B]=y[0],O=S[R].x-S[C].x,$=S[R].y-S[C].y,ee=S[B].x-S[C].x,ae=S[B].y-S[C].y,te=$*ee-O*ae;for(let[ce,fe,se]of y)te>0?u.push(M+ce,M+fe,M+se):u.push(M+ce,M+se,M+fe)}let T=new Oe;{let S=[],y=pn(.2).length;for(let O of a)for(let[$,ee]of pn(O.t,O.roll,O.jit))S.push(O.x+O.nx*$,c-ee,O.z+O.nz*$);let M=[];for(let O=0;O<x;O++){let $=(O+1)%x;for(let ee=0;ee+1<y;ee++){let ae=O*y+ee,te=$*y+ee,ce=ae+1,fe=te+1;M.push(ae,te,ce,te,fe,ce)}}T.setAttribute("position",new _e(S,3)),T.setIndex(M),T.computeVertexNormals();let C=a.findIndex(O=>O.edge==="F"),R=T.attributes.normal;if(R.getX(C*y+3)*a[C].nx+R.getZ(C*y+3)*a[C].nz<0){for(let O=0;O<M.length;O+=3){let $=M[O+1];M[O+1]=M[O+2],M[O+2]=$}T.setIndex(M),T.computeVertexNormals()}for(let O=0;O<x;O++){let $=a[O];if($.edge==="B")continue;let ee=(Ue($.S*3.1+o.seed*.7,4.1)-.5)*.9,ae=(Ue($.S*4.7+o.seed*1.3,6.3)-.5)*.7;for(let te=1;te<y-1;te++){let ce=O*y+te,fe=te===1||te===y-2?.5:1,se=R.getX(ce)+$.tx*ae*fe,W=R.getY(ce)+ee*fe,J=R.getZ(ce)+$.tz*ae*fe,he=Math.hypot(se,W,J)||1;R.setXYZ(ce,se/he,W/he,J/he)}}let B=h.length/3;for(let O=0;O<S.length/3;O++)f(S[O*3],S[O*3+1],S[O*3+2],R.getX(O),R.getY(O),R.getZ(O));m=[B,h.length/3,y];for(let O of M)u.push(B+O);T.dispose()}let d=o.seed,v=0,g=()=>Ie(d*3.77+v++*.917+.3,s.x0*.23+s.yTop*1.3+9.1),b=s.x0-i.dxL-.05,w=s.x1+i.dxR+.05,H=s.z1+i.dz+.08,E=S=>{if(S.x>b&&S.x<w&&S.z<H&&S.z>s.z0){let y=H-S.z,M=S.x-b,C=w-S.x;y<=M&&y<=C?S.z=H:M<C?S.x=b:S.x=w}return S},A=a.findIndex((S,y)=>y>0&&S.edge==="B"),D=a.slice(0,A),L=S=>{let y=0;for(;y+2<D.length&&D[y+1].S<S;)y++;let M=D[y],C=D[y+1],R=we.clamp((S-M.S)/Math.max(1e-4,C.S-M.S),0,1),B=(ce,fe)=>ce+(fe-ce)*R,O=B(M.t,C.t),$=B(M.nx,C.nx),ee=B(M.nz,C.nz),ae=Math.hypot($,ee)||1,te=.025;return{x:B(M.x,C.x)+$/ae*te,z:B(M.z,C.z)+ee/ae*te,y:c-O*.55,nx:$/ae,nz:ee/ae,tx:B(M.tx,C.tx),tz:B(M.tz,C.tz),k:Math.min(M.k,C.k)*.5+B(M.k,C.k)*.5,edge:M.edge}},z=t?[0,.5,1]:[0,.33,.68,1],I=t?[1,.6,0]:[1,.8,.5,0],U=(S,y=1/0)=>{let M=S.map((se,W)=>{if(W===S.length-1&&se.length===1){let J=f(se[0].p.x,se[0].p.y,se[0].p.z,...se[0].n);return[J,J]}return se.map(J=>f(J.p.x,J.p.y,J.p.z,...J.n))}),C=[];for(let se=0;se+1<M.length;se++){let[W,J]=M[se],[he,ge]=M[se+1];C.push([W,he,J]),he!==ge&&C.push([J,he,ge])}let R=S[0][0].p,B=S[1][0].p,O=S[0][1].p,$=[B.x-R.x,B.y-R.y,B.z-R.z],ee=[O.x-R.x,O.y-R.y,O.z-R.z],ae=[$[1]*ee[2]-$[2]*ee[1],$[2]*ee[0]-$[0]*ee[2],$[0]*ee[1]-$[1]*ee[0]],te=S[0][0].n,ce=ae[0]*te[0]+ae[1]*te[1]+ae[2]*te[2]<0;for(let[se,W,J]of C)ce?u.push(se,J,W):u.push(se,W,J);let fe=Math.min(C.length,y*2);for(let se=0;se<fe;se++){let[W,J,he]=C[se];ce?u.push(W,J,he):u.push(W,he,J)}},re=S=>{let y=Math.hypot(S[0],S[1],S[2])||1;return[S[0]/y,S[1]/y,S[2]/y]},ne=(S,y,M,C,R,B,O=1)=>{let $=re([S.nx-S.tx*.55,-.05,S.nz-S.tz*.55]),ee=re([S.nx+S.tx*.55,-.05,S.nz+S.tz*.55]),ae=z.map((te,ce)=>{let fe=M*.5*I[ce],se=R*Math.sin(Math.PI*te)+B*te*te,W=C*Math.pow(te,1.5),J=S.x+S.tx*W+S.nx*se,he=S.y-y*te,ge=S.z+S.tz*W+S.nz*se;if(ce===z.length-1){let Te=Math.min(M*.14,.018);return[{p:E({x:J-S.tx*Te,y:he+Te,z:ge-S.tz*Te}),n:$},{p:E({x:J+S.tx*Te,y:he+Te*.4,z:ge+S.tz*Te}),n:ee}]}return[{p:E({x:J-S.tx*fe,y:he,z:ge-S.tz*fe}),n:$},{p:E({x:J+S.tx*fe,y:he,z:ge+S.tz*fe}),n:ee}]});U(ae,O)},_=D[D.length-1].S;for(let S=D[0].S+g()*.2;S<_;){if(L(S).k<.2){S+=.1;continue}let M=g();if(M<.32){S+=.2+g()*.75;continue}let C=M<.58?"stub":M<.94?"tuft":"string",R=C==="stub"?.2+g()*.3:C==="tuft"?.25+g()*.45:.18+g()*.22,B=C==="stub"?.05+g()*.08:C==="tuft"?.12+Math.pow(g(),1.4)*.52:.5+g()*.45,O=C==="string"?2+Math.floor(g()*2):Math.max(2,Math.round(R/(t?.16:.11))),$=.2+g()*.6;for(let ee=0;ee<O;ee++){let ae=(ee+.5)/O,te=L(Math.min(_,S+ae*R+(g()-.5)*.04));if(te.k<.2)continue;let ce=1-.8*Math.abs(ae-$)/Math.max($,1-$),fe=B*(C==="string"?.7+.3*g():ce*(.4+.8*g()))*te.k;if(fe<.03)continue;let se=C==="string"?.035+g()*.03:R/O*(1.05+.6*g()),W=((ae-$)*.4+(g()-.5)*.3)*fe;ne(te,fe,se,W,.02+.04*g(),(g()-.5)*.05,fe<.2?3:1)}S+=R*(.85+.4*g())}let N=s.yTop-s.yBottom,F=s.x1-s.x0<=4.5,Z=D.filter(S=>S.edge==="F"),oe=(S,y,M=1)=>{let C=L(S);if(C.k<.5&&M<=1||C.edge!=="F"||s.noVine?.(C.x,C.y-y,C.y))return;let R=Math.max(4,Math.min(t?8:16,Math.round(y*(t?2:4)))),B=g()*6.28,O=(.05+g()*.1)*(M>1?1.6:1),$=(1.1+g()*1.2)/(M>1?1.4:1),ee=(g()-.5)*.25,ae=(.045+g()*.02)*M,te=Math.max(C.z,s.z1+.2),ce=[],fe=[];for(let se=0;se<=R;se++){let W=se/R,J=y*W,he=C.x+Math.sin(J*$+B)*O*Math.min(1,J*2)+ee*J,ge=C.y+.04-J,Te=we.lerp(C.z,te,Et(0,.35,J)),ct=ae*(1-.7*W)*.5,bt=Math.cos(J*$+B)*O*$*Math.min(1,J*2)+ee,it=1/Math.hypot(1,bt),ut=bt*it;ce.push([{p:{x:he-it*ct,y:ge-ut*ct,z:Te},n:[-.4,0,.92]},{p:{x:he+it*ct,y:ge+ut*ct,z:Te},n:[.4,0,.92]}]),!t&&se>0&&se<R&&g()<(M>1?.45:.28)&&fe.push({x:he,y:ge,z:Te,side:g()<.5?-1:1,sz:.07+g()*.06})}ce[ce.length-1]=[ce[ce.length-1][0]],U(ce);for(let se of fe){let W=se.sz,J=W*.32,he=[0,0,1],ge={x:se.x+se.side*W*.8,y:se.y-W*.55,z:se.z+.03},Te={x:(se.x+ge.x)/2,y:(se.y+ge.y)/2,z:se.z+.035};U([[{p:{x:se.x,y:se.y+.004,z:se.z+.01},n:he},{p:{x:se.x,y:se.y-.004,z:se.z+.01},n:he}],[{p:{x:Te.x,y:Te.y+J,z:Te.z},n:re([0,.3,.95])},{p:{x:Te.x,y:Te.y-J,z:Te.z},n:re([0,-.3,.95])}],[{p:ge,n:he}]])}};if(Z.length>1){let S=Z[0].S,y=Z[Z.length-1].S,M=N>5&&F?1+(N>9&&g()<.5?1:0):0;for(let C=S+.4+g()*2;C<y-.3;){if(g()<.6){let R=.5+g()*1.4,B=1;M&&g()<.6?(R=Math.min(8,N*(.45+g()*.3)),M--,B=1.7):g()<.2&&(R=Math.min(3.5,1.6+g()*2.2)),oe(C,R,B)}C+=(F?1.2:2.2)+g()*(F?1.5:3.4)}for(;M>0;M--)oe(S+(y-S)*(.2+.6*g()),Math.min(8,N*(.45+g()*.25)),1.7);if(N<=1.01&&s.yBottom>1)for(let C of[.1,.9])for(let R=0;R<3;R++)oe(S+(y-S)*(C+(g()-.5)*.1),.9+g()*1.1,R?1.2:1.8)}let pe=0,ie=()=>Ie(d*5.31+pe++*.773+.9,s.x0*.41+s.yTop*2.3+17.7),de=t?[0,.5,1]:[0,.35,.7,1],ve=t?[1,.55,0]:[1,.75,.45,0],k=(S,y,M,C,R,B,O,$,ee)=>{let ae=re([B*.8,.78,.62]);U(de.map((te,ce)=>{let fe=R*.5*ve[ce],se=S+B*te*te,W=y+C*te,J=M+O*te*te;return ce===de.length-1?[{p:{x:se,y:W,z:J},n:ae}]:[{p:{x:se-$*fe,y:W,z:J-ee*fe},n:ae},{p:{x:se+$*fe,y:W,z:J+ee*fe},n:ae}]}),1)},P=(S,y,M,C,R,B=0)=>{let O=t?3:3+Math.floor(ie()*4);for(let $=0;$<O;$++){let ee=ie()*Math.PI*2,ae=ie()*R,te=C*(.35+.65*ie()),ce=(ie()-.5)*1.2;k(S+Math.cos(ee)*ae,y-.02,M+Math.sin(ee)*ae*.7,te,.045+.04*ie(),((ie()-.5)*.6+B*.3)*te,(ie()-.3)*.3*te,Math.cos(ce),Math.sin(ce)*.5)}};{let S=h.length/3,y=0,M=()=>Ie(d*2.19+y++*.611+.7,s.x0*.53+s.yTop*1.9+23.1);for(let C=D[0].S+.15+M()*.9;C<_-.1;){let R=L(C);if(R.k>.6&&R.edge!=="B"&&M()<.62){let B=t?4:5+Math.floor(M()*5),O=.26+Math.pow(M(),1.2)*.3,$=.1+M()*.18;for(let ee=0;ee<B;ee++){let ae=(M()-.5)*2*$,te=.07+M()*.07,ce=R.x+R.tx*ae-R.nx*te,fe=R.z+R.tz*ae-R.nz*te,se=O*(.5+.5*M()),W=(.2+.4*M())*se,J=(M()-.5+ae*1.5)*.6*se;k(ce,c-.015,fe,se,.05+.04*M(),R.nx*W+R.tx*J,R.nz*W+R.tz*J,R.tx,R.tz)}}C+=.5+M()*1.5}p.push([S,h.length/3])}let Y=(S,y,M,C,R)=>{let B=Math.max(3,Math.round((y-S)/(t?.1:.04))),O=[];for(let ce=S+ie()*.15;ce<y+.1;ce+=.14+ie()*.22)O.push({c:ce,w:.14+ie()*.16,a:R*(.3+.7*Math.pow(ie(),1.5))});let $=ce=>{let fe=.03+.03*Ue(ce*9+d,2.2);for(let W of O)fe=Math.max(fe,W.a*Bt((ce-W.c)/W.w));let se=Math.min(1,(ce-S)/.06,(y-ce)/.06);return fe*Math.max(0,se)},ee=[[-.14,.035],[-.04,.075],[0,.06],[1,.012]],ae=h.length/3,te=ee.length;for(let ce=0;ce<=B;ce++){let fe=S+(y-S)*ce/B,se=$(fe);for(let[W,J]of ee){let he=W===1?M+se:M+W,ge=W===1?.2:W<-.1?-.3:.45,Te=re([0,ge,1]);f(fe,he,C+J,...Te)}}for(let ce=0;ce<B;ce++)for(let fe=0;fe+1<te;fe++){let se=ae+ce*te+fe,W=se+te,J=se+1,he=W+1;u.push(se,W,J,W,he,J)}q.push([ae,h.length/3])},q=[],ue=[];{let S=0,y=()=>Ie(d*6.11+S++*.533+.4,s.x0*.37+s.yTop*2.9+31.7),M=s.z1+i.dz,C=o.yTop,R=a.filter(ee=>ee.edge==="F"),B=ee=>{let ae=R[0];for(let te of R)Math.abs(te.x-ee)<Math.abs(ae.x-ee)&&(ae=te);return ae.z},O=(ee,ae)=>{let te=r.setMask(ee),ce=r.crumble(ee);return C-te*Math.max(.04,.1+ce.drop+ce.side)-te*ce.tilt*we.clamp((ae-(M-.7))/.7,0,1)},$=(ee,ae,te,ce)=>{let fe=B(ee),se=h.length/3,W=[],J=ee,he=(y()-.5)*.12;W.push([J,c-.05,fe-.07]);for(let it of[.2,.55,.85]){let ut=we.lerp(fe+.02,M-.06,it);J+=he*.4+(y()-.5)*.03,W.push([J,O(J,ut)+.014,ut])}let ge=O(J,M);W.push([J+he*.3,ge-.03,M+.05]);let Te=t?2:Math.max(2,Math.round(ae/.12));for(let it=1;it<=Te;it++){let ut=it/Te;W.push([J+he*(.3+ut)+Math.sin(ut*5+ee*7)*.02,ge-.08-ae*ut,M+.09+.02*ut])}let ct=W.map((it,ut)=>{let fs=te*.5*(1-.75*Math.pow(ut/(W.length-1),1.5)),xe=ut>=4?[0,.1,1]:re([0,.42,.9]);return[{p:{x:it[0]-fs,y:it[1],z:it[2]},n:xe},{p:{x:it[0]+fs,y:it[1],z:it[2]},n:xe}]}),bt=W[W.length-1];ct[ct.length-1]=[{p:{x:bt[0],y:bt[1]-.02,z:bt[2]},n:[0,.1,1]}],U(ct,2),(ce?ue:q).push([se,h.length/3])};for(let ee of r.feats){if(!ee.set)continue;let ae=1+Math.floor(y()*2.6);for(let te=0;te<ae;te++){let ce=ee.c+(y()-.5)*1.5*ee.hw;$(ce,.1+Math.pow(y(),1.5)*(te===0?.6:.3),.035+y()*.04,!1)}y()<.5&&$(ee.c+(y()-.5)*ee.hw,.3+y()*.6,.07+y()*.04,!0)}}for(let S of e)if(S.kind==="wall"){let y=S.side,M=S.xw,C=Math.min(.6,.2+.3*S.h);for(let $=s.z0+.2+ie()*.2;$<n-.05;$+=.2+ie()*.28){let ee=Et(-.2,1.1,$);P(M-y*(.05+ie()*.22),c,$,C*(1-.6*ee)*(.6+.5*ie()),.12,y)}let R=Math.max(n-.08,s.z1+.16),B=M-y*.1,O=M+y*Math.min(.45,.2+.12*S.h);Y(Math.min(B,O),Math.max(B,O),c,R,Math.min(.26,.1+.06*S.h))}else if(S.kind==="base"){for(let y=S.x0-.02+ie()*.12;y<S.x1+.02;y+=.16+ie()*.26)ie()<.35||P(y,c,S.z1+.1+ie()*.1,.08+ie()*.16,.07);for(let[y,M]of[[S.x0,-1],[S.x1,1]])for(let C=S.z0+.05+ie()*.1;C<S.z1+.12;C+=.18+ie()*.22)P(y+M*(.04+ie()*.12),c,C,(.14+.28*ie())*(1-.5*Et(-.3,.6,C)),.07,-M);for(let y=S.x0-.04+ie()*.3;y<S.x1-.1;){let M=.25+ie()*.45,C=Math.min(S.x1+.04,y+M);ie()<.7&&Y(y,C,c+.1,S.z1+.17,.12+ie()*.1),y=C+.2+ie()*.5}}let le=new Oe;le.setAttribute("position",new _e(h,3)),le.setAttribute("normal",new _e(l,3)),le.setIndex(u),vn(le,c);{let S=le.attributes.color,y=le.attributes.position,M=new j,C=Qe(G.grassMid),R=Qe(G.grassDeep),B=Qe(G.grassTip),O=Qe(6187572);if(m){let[$,ee,ae]=m;for(let te=$;te<ee;te++){let ce=(te-$)%ae;if(ce<1||ce>4)continue;let fe=.62+.55*Et(.3,.75,Ue(y.getX(te)*1.9+y.getZ(te)*1.3+d,5.7));S.setXYZ(te,S.getX(te)*fe,S.getY(te)*fe,S.getZ(te)*fe)}}for(let[$,ee]of p)for(let ae=$;ae<ee;ae++){let te=we.clamp((y.getY(ae)-c+.02)/.4,0,1),ce=Ue(y.getX(ae)*3.1,y.getZ(ae)*2.3+1.7);M.copy(R).multiplyScalar(.8).lerp(ce>.55?O:C,Math.min(1,te*2.2)).lerp(B,Math.min(1,Math.max(0,te-.3)*1.6)*.8),S.setXYZ(ae,M.r,M.g,M.b)}}if(ue.length){let S=le.attributes.color,y=le.attributes.position;for(let[M,C]of ue)for(let R=M;R<C;R++){let B=.1+.06*Ue(y.getX(R)*6.1,y.getY(R)*5.3);S.setXYZ(R,B*1.1,B,B*.8)}}if(q.length){let S=le.attributes.color,y=le.attributes.position,M=Qe(G.grassMid),C=Qe(G.grassDeep),R=new j;for(let[B,O]of q)for(let $=B;$<O;$++){let ee=y.getY($);R.copy(M).lerp(C,we.clamp(.55+(c-ee)*1.5,.45,.95)),R.multiplyScalar(.55+.4*Ue(y.getX($)*2.1+y.getZ($),ee*3.1+1.3)),S.setXYZ($,R.r,R.g,R.b)}}return le.setAttribute("topDist",new be(new Float32Array(le.attributes.position.count),1)),le}function C0(s){let e=Ve.low,t=s.seed??0,o=ki(s),a=o.courses[o.courses.length-1],i=s.x0-a.dxL,n=s.x1+a.dxR,r=s.z0,c=s.z1+a.dz,h=s.yTop+.03,l=0,u=()=>Ie(t*8.31+l++*.719+.6,s.x0*.29+s.yTop*1.7+41.3),f=[];for(let P=0,Y=1+(u()<.5?1:0);P<Y;P++)f.push({s:u(),w:.035+u()*.05,d:.2+u()*.25});let p=[];for(let P=0,Y=1+Math.floor(u()*2);P<Y;P++)p.push({x:i+.2+u()*(n-i-.4),w:.12+u()*.18});let m=.32,x=[],T=[],d=[],v=i+m+.08,g=n-m-.08,b=Math.max(0,g-v),w=b*(.45+u()*.3),H=v+u()*(b-w),E=H+w,A=P=>b<.3?0:Et(0,.22,Math.min(P-H,E-P)),D=[],L=(P,Y,q,ue,le,S,y)=>{let M=Math.hypot(q-P,ue-Y),C=Math.max(2,Math.round(M/(e?.14:.07)));for(let R=0;R<C;R++){let B=R/C;D.push({x:P+(q-P)*B,z:Y+(ue-Y)*B,nx:le,nz:S,side:y})}};L(i+m,c,n-m,c,0,1,"F");for(let P=0;P<5;P++){let Y=Math.PI/2-Math.PI/2*(P/5);D.push({x:n-m+Math.cos(Y)*m,z:c-m+Math.sin(Y)*m,nx:Math.cos(Y),nz:Math.sin(Y),side:"C"})}L(n,c-m,n,r+m,1,0,"R");for(let P=0;P<5;P++){let Y=-(Math.PI/2)*(P/5);D.push({x:n-m+Math.cos(Y)*m,z:r+m+Math.sin(Y)*m,nx:Math.cos(Y),nz:Math.sin(Y),side:"C"})}L(n-m,r,i+m,r,0,-1,"B");for(let P=0;P<5;P++){let Y=-Math.PI/2-Math.PI/2*(P/5);D.push({x:i+m+Math.cos(Y)*m,z:r+m+Math.sin(Y)*m,nx:Math.cos(Y),nz:Math.sin(Y),side:"C"})}L(i,r+m,i,c-m,-1,0,"L");for(let P=0;P<5;P++){let Y=Math.PI-Math.PI/2*(P/5);D.push({x:i+m+Math.cos(Y)*m,z:c-m+Math.sin(Y)*m,nx:Math.cos(Y),nz:Math.sin(Y),side:"C"})}let z=D.length,I=2*(n-i+c-r),U=D.map((P,Y)=>{let q=Y/z,ue=Math.max(0,P.nz)**2,le=Math.max(0,-P.nz)**2,S=P.nx*P.nx,y=ue+le+S,M=Ue(q*I*3.2+t*1.7,1.3),C=((.07+.2*M)*ue+(.05+.1*M)*le+(.1+.22*M)*S)/y;C+=.05*(Ue(q*I*9+t,8.8)-.5);for(let B of f){let O=Math.abs((q-B.s+1.5)%1-.5);C+=B.d*Bt(O/B.w)}let R=0;if(P.side==="F"){for(let B of p)R=Math.max(R,Bt((P.x-B.x)/B.w));R=Math.max(R,A(P.x))}return C=Math.min(C,.3*Math.min(n-i,c-r),m-.02),C=we.lerp(C,-.015,R),{x:P.x-P.nx*C,z:P.z-P.nz*C,nx:P.nx,nz:P.nz,ov:R}}),re=0,ne=0;for(let P of U)re+=P.x,ne+=P.z;re/=z,ne/=z;let _=e?[1,.5]:[1,.68,.36];for(let P of _)for(let Y of U){let q=re+(Y.x-re)*P,ue=ne+(Y.z-ne)*P;x.push(q,h+.03*(1-P*P),ue);let le=(Ue(q*5.3+t,ue*5.3)-.5)*1.7+Y.nx*P*.6,S=(Ue(q*5.3+7.7,ue*5.3+t)-.5)*1.7+Y.nz*P*.6,y=Math.hypot(le,1,S);T.push(le/y,1/y,S/y)}x.push(re,h+.03,ne),T.push(0,1,0);let N=_.length*z,F=0;for(let P=0;P<z;P++){let Y=U[P],q=U[(P+1)%z];F+=Y.x*q.z-q.x*Y.z}let Z=(P,Y,q)=>F<0?d.push(P,Y,q):d.push(P,q,Y);for(let P=0;P+1<_.length;P++)for(let Y=0;Y<z;Y++){let q=(Y+1)%z,ue=P*z+Y,le=P*z+q,S=(P+1)*z+Y,y=(P+1)*z+q;Z(ue,le,S),Z(le,y,S)}for(let P=0;P<z;P++)Z((_.length-1)*z+P,(_.length-1)*z+(P+1)%z,N);let oe=d.length,pe=x.length/3;for(let P of U){let Y=.035+P.ov*(.06+.08*Ue(P.x*3.7+t,3.3));for(let[q,ue,le]of[[.025,.012,.75],[.04+P.ov*.03,Y,.3]]){x.push(P.x+P.nx*q,h-ue,P.z+P.nz*q);let S=Math.hypot(P.nx,le,P.nz);T.push(P.nx/S,le/S,P.nz/S)}}let ie=2;for(let P=0;P<z;P++){let Y=(P+1)%z,q=P,ue=Y,le=pe+P*ie,S=pe+Y*ie;d.push(q,le,ue,ue,le,S,le,le+1,S,S,le+1,S+1)}let de=new Oe;de.setAttribute("position",new _e(x,3)),de.setAttribute("normal",new _e(T,3)),de.setIndex(d);{let P=de.index.array,Y=de.attributes.position.array,q=oe,ue=C=>new K(Y[P[C]*3],Y[P[C]*3+1],Y[P[C]*3+2]),le=ue(q),S=ue(q+1),y=ue(q+2),M=new K().subVectors(S,le).cross(new K().subVectors(y,le));if(M.x*U[0].nx+M.z*U[0].nz<0){let C=Array.from(P);for(let R=oe;R<C.length;R+=3){let B=C[R+1];C[R+1]=C[R+2],C[R+2]=B}de.setIndex(C)}}vn(de,h);let ve=de.attributes.color;for(let P=pe;P<x.length/3;P++)ve.setXYZ(P,ve.getX(P)*.7,ve.getY(P)*.7,ve.getZ(P)*.7);let k=new Float32Array(de.attributes.position.count).fill(-1);for(let P=0;P<_.length;P++)for(let Y=0;Y<z;Y++)k[P*z+Y]=-(2-_[P]);return k[N]=-2,de.setAttribute("topDist",new be(k,1)),de}function vn(s,e){let t=s.attributes.position,o=new Float32Array(t.count*3),a=Qe(G.grassTop),i=Qe(G.grassMid),n=Qe(G.grassDeep),r=Qe(G.grassTip),c=new j;for(let h=0;h<t.count;h++){let l=t.getY(h),u=t.getX(h),f=t.getZ(h),p=e-l;if(p<.06)c.copy(a).lerp(r,we.clamp((Ue(u*.6,f*.6)-.35)*.9,0,.45));else{let m=we.clamp(p/.55,0,1);c.copy(i).lerp(n,m),c.multiplyScalar(.62+.55*Ue(u*1.3+f*.9,l*.8+3.3))}o[h*3]=c.r,o[h*3+1]=c.g,o[h*3+2]=c.b}s.setAttribute("color",new be(o,3))}function Ri(s){let e=H0(R0(s.ends&&s.cap===!1?{...s,yTop:s.yTop+.1}:s));e.clearGroups();let t={o:s,grass:null,collars:[],pads:[]},o=A0(t);if(s.cap!==!1)t.grass=dn(s,t.collars);else if(s.pad!==!1&&!s.ends){let a=C0(s),i=(s.x0+s.x1)/2,n=null;for(let r of ks)r!==t&&r.grass&&(!n||Math.abs((r.o.x0+r.o.x1)/2-i)<Math.abs((n.o.x0+n.o.x1)/2-i))&&(n=r);n?(n.pads.push(a),o.add(n)):t.grass=a}for(let a of o){let i=dn(a.o,a.collars);if(a.pads.length){let n=He([i,...a.pads],!1);i.dispose(),i=n}a.grass.copy(i),i.dispose()}return{rock:e,grass:t.grass}}var ks=[],Ti=!1;function A0(s){Ti||(Ti=!0,queueMicrotask(()=>{ks.length=0,Ti=!1}));let e=new Set,t=(o,a)=>{let i=o.o,n=a.o;if(i.cap===!1||n.z1<i.z0||n.z0>i.z1)return!1;let r=n.yTop>i.yTop+.5&&n.yBottom<i.yTop-.01;if(r&&Math.abs(i.x1-n.x0)<.06)o.collars.push({kind:"wall",side:1,xw:i.x1,h:n.yTop-i.yTop});else if(r&&Math.abs(i.x0-n.x1)<.06)o.collars.push({kind:"wall",side:-1,xw:i.x0,h:n.yTop-i.yTop});else if(Math.abs(n.yBottom-i.yTop)<.06&&n.x0<i.x1-.1&&n.x1>i.x0+.1)o.collars.push({kind:"base",x0:Math.max(i.x0,n.x0),x1:Math.min(i.x1,n.x1),z0:n.z0,z1:n.z1});else return!1;return!0};for(let o of ks)o.o.cap!==!1&&t(o,s)&&o.grass&&e.add(o),s.o.cap!==!1&&t(s,o);return ks.push(s),e}function H0(s){return s.attributes.uv&&s.deleteAttribute("uv"),s}var z0=`
uniform float uTime;
vec3 windOffset(vec3 wpos, float h, float strength) {
  float gust = smoothstep(0.55, 1.0, sin(uTime * 0.7 - wpos.x * 0.18 + wpos.z * 0.05) * 0.5 + 0.5);
  float w = sin(uTime * 1.9 + wpos.x * 0.8 + wpos.z * 0.35) * 0.55 + sin(uTime * 3.7 + wpos.x * 1.9) * 0.2;
  float amt = (w + gust * 1.3) * strength * h * h;
  return vec3(amt, -abs(amt) * 0.35, amt * 0.35);
}`;function xn({color:s=16777215,wind:e=.25,vertexColors:t=!0,rim:o=.5,side:a=Xe}={}){let i=new bo({color:s,gradientMap:Vo(),vertexColors:t,side:a});return i.onBeforeCompile=n=>{n.uniforms.uTime=Ae.uTime,n.uniforms.uWind={value:e},n.uniforms.uSunDirView=Ae.uSunDirView,n.uniforms.uRim={value:o},n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
${z0}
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
gl_Position = projectionMatrix * mvPosition;`),!Ve.low&&(n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
uniform vec3 uSunDirView; uniform float uRim;`).replace("#include <opaque_fragment>",`
{ vec3 nV = normalize(normal); vec3 vV = normalize(vViewPosition);
  float fres = 1.0 - clamp(abs(dot(nV, vV)), 0.0, 1.0);
  outgoingLight += diffuseColor.rgb * pow(fres, 3.0) * uRim * 0.6; }
#include <opaque_fragment>`))},i.customProgramCacheKey=()=>Ve.low?"windtoon-v2-lite":"windtoon-v2",i}function L0(s=.5,e=.09,t=.12){let o=new $e(e,s,1,3);o.translate(0,s/2,0);let a=o.attributes.position;for(let i=0;i<a.count;i++){let r=a.getY(i)/s;a.setX(i,a.getX(i)*(1-r*.92)),a.setZ(i,a.getZ(i)+r*r*t)}return o.computeVertexNormals(),o}function P0(s=0){let e=[];for(let u=0;u<10;u++){let f=u/10*Math.PI*2+s,p=.24+(u*37+Math.round(s*11))%10/10*.26,m=L0(p,.15,.12+u%3*.06);m.rotateZ(Math.cos(f)*.45),m.rotateX(Math.sin(f)*.35),m.rotateY(f),e.push(m)}let o=He(e.map(u=>u.toNonIndexed()),!1),a=o.attributes.position,i=new Float32Array(a.count*3),n=new j(G.grassDeep),r=new j(G.grassMid),c=new j(G.grassTip),h=new j;for(let u=0;u<a.count;u++){let f=we.clamp(a.getY(u)/.55,0,1);f<.5?h.copy(n).lerp(r,f*2):h.copy(r).lerp(c,(f-.5)*2),i[u*3]=h.r,i[u*3+1]=h.g,i[u*3+2]=h.b}o.setAttribute("color",new be(i,3)),o.deleteAttribute("uv"),o.computeVertexNormals();let l=o.attributes.normal;for(let u=0;u<l.count;u++)l.setY(u,l.getY(u)*.3+.9);return l.needsUpdate=!0,o}var D0=null;function yn(s){let e=D0??=P0(.3);e.userData.persistent=!0;let t=xn({wind:.35,rim:.4}),o=new et(e,t,s.length),a=new je,i=new Ze,n=new K,r=new ft;return s.forEach((c,h)=>{r.set(0,h*2.399%(Math.PI*2),0),i.setFromEuler(r);let l=c.s??1;n.set(l,l*(.85+h*7%5*.08),l),a.compose(new K(c.x,c.y,c.z),i,n),o.setMatrixAt(h,a)}),o.instanceMatrix.needsUpdate=!0,o.castShadow=!1,o.receiveShadow=!0,o}function G0(){let s=[];for(let l=0;l<5;l++){let u=new Se(.09,10,6);u.scale(1,.32,.62),u.translate(.1,0,0),u.rotateY(l/5*Math.PI*2),s.push(u)}let e=new Se(.06,10,6);e.scale(1,.6,1),e.translate(0,.025,0);let t=new Ge(.014,.018,.5,5);t.translate(0,-.25,0);let o=new Se(.06,8,5);o.scale(1.6,.25,.7),o.translate(.08,-.32,0),o.rotateY(.6);let a=[...s,e,t,o].map(l=>{let u=l.index?l.toNonIndexed():l;return u.deleteAttribute("uv"),u}),i=[],n=new j(1,1,1),r=new j(G.flowerYellow),c=new j(G.grassDeep);a.forEach((l,u)=>{let f=u<5?n:u===5?r:c,p=new Float32Array(l.attributes.position.count*3);for(let m=0;m<p.length;m+=3)p[m]=f.r,p[m+1]=f.g,p[m+2]=f.b;l.setAttribute("color",new be(p,3))});let h=He(a,!1);return h.translate(0,.5,0),h}var F0=null;function wn(s,e=[G.flowerMagenta,G.flowerWhite,G.flowerYellow,G.flowerViolet,G.flowerOrange]){let t=F0??=G0();t.userData.persistent=!0;let o=xn({wind:.5,rim:.6,side:xo}),a=new et(t,o,s.length),i=new je,n=new Ze,r=new ft,c=new K,h=new j;return s.forEach((l,u)=>{r.set((u*13%7-3)*.05,u*1.7,(u*5%7-3)*.06),n.setFromEuler(r);let f=(l.s??1)*(.85+u*3%5*.08);c.set(f,f*(.8+u*11%7*.07),f),i.compose(new K(l.x,l.y,l.z),n,c),a.setMatrixAt(u,i),h.setHex(l.color??e[u%e.length]),a.setColorAt(u,h)}),o.onBeforeCompile=(l=>u=>{l(u),u.vertexShader=u.vertexShader.replace("#include <color_vertex>",`
vColor = vec4( 1.0 );
#ifdef USE_COLOR
  vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
  float isPetal = step(0.95, min(color.r, min(color.g, color.b)));
  vColor.rgb = mix(vColor.rgb, vColor.rgb * instanceColor.rgb, isPetal);
#endif`)})(o.onBeforeCompile),o.customProgramCacheKey=()=>Ve.low?"flower-v2-lite":"flower-v2",a.instanceMatrix.needsUpdate=!0,a.instanceColor.needsUpdate=!0,a.castShadow=!0,a.receiveShadow=!0,a}function bn({count:s=70,area:e={x0:-16,x1:16,y0:0,y1:8,z0:-4,z1:5}}={}){let t=new Float32Array(s*3),o=new Float32Array(s);for(let r=0;r<s;r++)t[r*3]=e.x0+Math.random()*(e.x1-e.x0),t[r*3+1]=e.y0+Math.random()*(e.y1-e.y0),t[r*3+2]=e.z0+Math.random()*(e.z1-e.z0),o[r]=Math.random()*100;let a=new Oe;a.setAttribute("position",new be(t,3)),a.setAttribute("seed",new be(o,1));let i=new Ce({uniforms:{uTime:Ae.uTime,uColor:{value:new j(16774832)},uPx:{value:1}},vertexShader:`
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
        gl_FragColor = vec4(uColor * (1.2 + cross), (a + cross*0.5) * vA); }`,transparent:!0,depthWrite:!1,blending:xt}),n=new vs(a,i);return n.frustumCulled=!1,{points:n,setPixelRatio:r=>{i.uniforms.uPx.value=r}}}var B0=`
uniform float uTime;
vec3 windOffset(vec3 wpos, float h, float strength) {
  float gust = smoothstep(0.55, 1.0, sin(uTime * 0.6 - wpos.x * 0.16 + wpos.z * 0.05) * 0.5 + 0.5);
  float w = sin(uTime * 1.6 + wpos.x * 0.7 + wpos.z * 0.35) * 0.5 + sin(uTime * 3.3 + wpos.x * 1.7 + wpos.y) * 0.2;
  float amt = (w + gust * 1.1) * strength * h * h;
  return vec3(amt, -abs(amt) * 0.3, amt * 0.4);
}`;function _i({wind:s=.2,rim:e=.5,translucency:t=.35,tint:o=!0,side:a=Xe}={}){let i=new bo({color:16777215,gradientMap:Vo(),vertexColors:!0,side:a});return i.onBeforeCompile=n=>{n.uniforms.uTime=Ae.uTime,n.uniforms.uWind={value:s},n.uniforms.uSunDirView=Ae.uSunDirView,n.uniforms.uRim={value:e},n.uniforms.uTrans={value:t},n.uniforms.uTransCol={value:new j(G.grassTip)},n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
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
gl_Position = projectionMatrix * mvPosition;`),!Ve.low&&(n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
uniform vec3 uSunDirView; uniform float uRim; uniform float uTrans; uniform vec3 uTransCol;`).replace("#include <opaque_fragment>",`
{ vec3 nV = normalize(normal); vec3 vV = normalize(vViewPosition);
  float fres = 1.0 - clamp(abs(dot(nV, vV)), 0.0, 1.0);
  outgoingLight += diffuseColor.rgb * pow(fres, 3.0) * uRim * 0.6;
  // back-lit leaves glow golden-green when the sun is behind them (subsurface fake)
  float back = clamp(dot(-vV, uSunDirView), 0.0, 1.0);
  float thru = clamp(-dot(nV, uSunDirView) , 0.0, 1.0);
  outgoingLight += uTransCol * diffuseColor.rgb * (back * 0.6 + thru * 0.4) * uTrans; }
#include <opaque_fragment>`))},i.customProgramCacheKey=()=>Ve.low?"foliage-v2-lite":"foliage-v2",i}function Tn(s,e,t){let o=s.attributes.position,a=new Float32Array(o.count*3),i=e.map(r=>new j(r)),n=new j;for(let r=0;r<o.count;r++){let c=we.clamp(o.getY(r)/t,0,.999)*(i.length-1),h=Math.floor(c);n.copy(i[h]).lerp(i[h+1],c-h),a[r*3]=n.r,a[r*3+1]=n.g,a[r*3+2]=n.b}s.setAttribute("color",new be(a,3))}function To(s){let e=s.index?s.toNonIndexed():s;for(let t of Object.keys(e.attributes))t!=="position"&&t!=="normal"&&e.deleteAttribute(t);return e}function W0(s=1,e=9){let t=[],o=[];for(let i=0;i<=e;i++){let n=i/e;o.push(new K(n*s,Math.sin(n*Math.PI*.85)*s*.42-n*n*s*.12,0))}for(let i=1;i<e;i++){let n=o[i],c=o[i+1].clone().sub(n).normalize(),l=.2*(1-i/e*.75)*s;for(let u of[-1,1]){let f=new Oe,p=new K(0,0,u),m=n.clone().addScaledVector(p,l).addScaledVector(c,l*.45).add(new K(0,-l*.25,0)),x=n.clone().addScaledVector(c,-l*.18),T=n.clone().addScaledVector(c,l*.3),d=n.clone().addScaledVector(p,l*.5).addScaledVector(c,l*.1).add(new K(0,l*.06,0)),v=[x,d,m,x,m,T,T,m,d];f.setAttribute("position",new _e(v.flatMap(g=>[g.x,g.y,g.z]),3)),f.computeVertexNormals(),t.push(f)}}let a=new wo(o);return t.push(To(new Uo(a,e,.018*s,4,!1))),He(t.map(To),!1)}function N0(s=9,e=.95){let t=[];for(let i=0;i<s;i++){let n=W0(e*(.8+i*37%10/45),9);n.rotateZ(.25+i*13%5*.06),n.rotateY(i/s*Math.PI*2+i%2*.2),t.push(n)}let o=He(t,!1);Tn(o,[G.leafDark,G.grassMid,G.grassTop,G.grassTip],.55);let a=o.attributes.normal;for(let i=0;i<a.count;i++)a.setY(i,a.getY(i)*.4+.8);return o}function Ci(s=5,e=1){let t=[];for(let a=0;a<s;a++){let i=e*(.75+a*7%5*.08),n=i*.55,r=8,c=[],h=[];for(let p=0;p<=r;p++){let m=p/r,x=Math.sin(Math.pow(m,.8)*Math.PI)*n*(m<.15?.7:1),T=Math.sin(m*Math.PI*.7)*i*.28-m*m*i*.2,d=m*i;for(let v of[-1,0,1])c.push(d,T+(v===0?.03*i:-.05*i*Math.abs(v)),v*x*.5)}for(let p=0;p<r;p++)for(let m=0;m<2;m++){let x=p*3+m,T=x+1,d=x+3,v=x+4;h.push(x,d,T,T,d,v)}let l=new Oe;l.setAttribute("position",new _e(c,3)),l.setIndex(h),l.computeVertexNormals();let u=new Ge(.018*e,.03*e,.55*e,5);u.translate(0,.27*e,0),u.rotateZ(-.35),l.translate(0,0,0),l.rotateZ(.5+a*3%4*.1),l.translate(.16*e,.5*e,0);let f=He([To(l),To(u)],!1);f.rotateY(a/s*Math.PI*2+a*.4),t.push(f)}let o=He(t,!1);return Tn(o,[G.leafDark,G.leafTeal,G.grassMid,G.grassTop],1.2*e),o}function Sn(s,e,{yawJitter:t=!0,tintVar:o=.12}={}){let a=new je,i=new Ze,n=new ft,r=new K,c=new j;e.forEach((h,l)=>{n.set((l*13%7-3)*.03,t?l*2.399:h.ry||0,(l*5%7-3)*.04),i.setFromEuler(n);let u=h.s??1;r.set(u,u*(.9+l*11%5*.05),u),a.compose(new K(h.x,h.y,h.z),i,r),s.setMatrixAt(l,a);let f=1-o/2+l*29%11/10*o;c.setRGB(f,f*(1+(l%3-1)*.03),f),h.dark&&c.multiplyScalar(h.dark),s.setColorAt(l,c)}),s.instanceMatrix.needsUpdate=!0,s.instanceColor&&(s.instanceColor.needsUpdate=!0)}var En=null,Mn=null;function kn(s,e={}){(En??=N0()).userData.persistent=!0;let t=new et(En,_i({wind:.28,translucency:.4}),s.length);return Sn(t,s,e),t.castShadow=!0,t.receiveShadow=!0,t}function Rn(s,e={}){(Mn??=Ci(5,1)).userData.persistent=!0;let t=new et(Mn,_i({wind:.16,translucency:.5,rim:.55}),s.length);return Sn(t,s,e),t.castShadow=!0,t.receiveShadow=!0,t}function _n(s){let e=[],t=new Se(.07,6,4);t.scale(1.4,.25,.8),s.forEach((f,p)=>{let m=f.len??2,x=[],T=8;for(let g=0;g<=T;g++){let b=g/T;x.push(new K(f.x+Math.sin(b*3+p)*.12,f.y-b*m,f.z+Math.cos(b*2+p)*.06))}let d=new wo(x),v=To(new Uo(d,10,.03,4,!1));e.push(v);for(let g=1;g<9;g++){let b=g/9,w=d.getPoint(b),H=t.clone();H.rotateZ((g%2?1:-1)*.6),H.rotateY(g*1.3+p),H.translate(w.x+(g%2?.07:-.07),w.y,w.z+.03),e.push(To(H))}});let o=He(e,!1),a=o.attributes.position,i=new Float32Array(a.count*3),n=new j(G.leafDark),r=new j(G.grassTop),c=new j;for(let f=0;f<a.count;f++){let p=f*7%13/13;c.copy(n).lerp(r,.35+p*.5),i[f*3]=c.r,i[f*3+1]=c.g,i[f*3+2]=c.b}o.setAttribute("color",new be(i,3));let h=_i({wind:0,translucency:.3}),l=h.onBeforeCompile;h.onBeforeCompile=f=>{l(f),f.vertexShader=f.vertexShader.replace("mvPosition = modelViewMatrix * mvPosition;",`
  mvPosition.x += sin(uTime * 1.3 + mvPosition.x * 0.8) * 0.06 * clamp(-mvPosition.y * 0.0 + 1.0, 0.0, 1.0);
  mvPosition = modelViewMatrix * mvPosition;`)},h.customProgramCacheKey=()=>Ve.low?"vines-v2-lite":"vines-v2";let u=new Ee(o,h);return u.castShadow=!0,u}function Cn(s=6,e={x0:-10,x1:10,y0:1,y1:5,z0:-2,z1:3}){let t=new $e(.22,.18);t.translate(.11,0,0);let o=new Ce({uniforms:{uA:{value:new j(2078975)},uB:{value:new j(666250)}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.0); }",fragmentShader:`uniform vec3 uA; uniform vec3 uB; varying vec2 vUv;
      void main(){ vec2 p = vUv - vec2(0.0, 0.5); float r = length(p * vec2(1.0, 1.3));
        if (r > 0.62) discard; vec3 c = mix(uA, uB, smoothstep(0.25, 0.6, r)); c = mix(c, vec3(0.05), smoothstep(0.52, 0.6, r));
        gl_FragColor = vec4(c, 1.0);
        #include <colorspace_fragment>
      }`,side:Xe}),a=[],i=new Pe;for(let r=0;r<s;r++){let c=new Pe,h=new Ee(t,o),l=new Ee(t,o);l.scale.x=-1,c.add(h,l),i.add(c),a.push({b:c,l:h,r:l,ph:r*1.7,cx:we.lerp(e.x0,e.x1,(r+.5)/s),cy:we.lerp(e.y0,e.y1,r*37%10/10),cz:we.lerp(e.z0,e.z1,r*53%10/10)})}function n(r){for(let c of a){let h=r*.5+c.ph;c.b.position.set(c.cx+Math.sin(h)*1.6,c.cy+Math.sin(h*2.3)*.5,c.cz+Math.cos(h*.9)*.8),c.b.rotation.y=Math.atan2(Math.cos(h)*1.6,-Math.sin(h*.9)*.8);let l=Math.sin(r*16+c.ph*3)*1.1;c.l.rotation.y=l,c.r.rotation.y=-l,c.b.rotation.x=-.4}}return{group:i,update:n}}var Ai="/assets/game/";function An(s){Ai=s.endsWith("/")?s:`${s}/`}function Hi(){return Ai}function Hn(s){return`${Ai}models/${s}.glb`}function Cs(s,e){return s.setMeshoptDecoder&&!s.meshoptDecoder&&s.setMeshoptDecoder(an),s.loadAsync(Hn(e))}async function zn(s,e){let t=await fetch(e);if(!t.ok)throw new Error(`${t.status} ${e}`);return URL.createObjectURL(await t.blob())}var Li=["env_canopy_wall_a","env_canopy_wall_b","env_canopy_far","env_liana_curtain","env_liana_curtain_b","env_understory_trees","env_fern_cluster_bg","env_palm_cluster","env_fg_leaves","env_fg_leaves_b","env_fg_leaves_c","env_fg_hang","env_shore_plants","env_island_mid","env_giant_trunk","env_strangler_fig","env_snag","env_temple_far","env_ruin_wall_mid","env_rocks_shore","env_cliff_falls","env_cliff_falls_lo","env_temple_ruin","env_ruin_gate","env_ruin_arch"],Io=new Map,As=new Map,O0=new Es;function Ln(s,e){if(!s||s.array instanceof Float32Array)return s;let t=new Float32Array(s.count*e);for(let o=0;o<s.count;o++)t[o*e]=s.getX(o),e>1&&(t[o*e+1]=s.getY(o)),e>2&&(t[o*e+2]=s.getZ(o));return new be(t,e)}function U0(s,e){let t=[];return e.scene.updateMatrixWorld(!0),e.scene.traverse(o=>{if(!o.isMesh)return;let a=o.geometry.clone();if(a.setAttribute("position",Ln(a.attributes.position,3)),a.attributes.normal&&a.setAttribute("normal",Ln(a.attributes.normal,3)),a.applyMatrix4(o.matrixWorld),a.attributes.normal){let i=a.attributes.normal,n=new K;for(let r=0;r<i.count;r++)n.fromBufferAttribute(i,r).normalize(),i.setXYZ(r,n.x,n.y,n.z)}a.computeBoundingBox(),a.computeBoundingSphere(),t.push({name:o.name,geometry:a,leaves:/Leaves$/.test(o.name)})}),t}async function Pn(s=Li){await Promise.all(s.map(t=>{if(Io.has(t))return null;if(As.has(t))return As.get(t);let o=Cs(O0,t).then(a=>Io.set(t,U0(t,a))).catch(a=>{console.warn(`[env] missing ${t}`,a?.message??a),Io.set(t,[])}).finally(()=>As.delete(t));return As.set(t,o),o}));let e=new Map;for(let t of s)e.set(t,Io.get(t)??[]);return e}function jo(s){return Io.get(s)??[]}var zi=new Map;function Dn(s="high"){let e=s==="low"?"lo":"hi";if(zi.has(e))return zi.get(e);let t=`${Hi()}textures/${s==="low"?"env_leaves_lo":"env_leaves"}.webp`,a=zn(`textures/${s==="low"?"env_leaves_lo":"env_leaves"}.webp`,t).then(i=>new Xa().loadAsync(i).finally(()=>URL.revokeObjectURL(i))).then(i=>(i.flipY=!1,i.colorSpace=Wa,i.anisotropy=s==="high"?4:2,i.generateMipmaps=!0,i.minFilter=Fa,i.magFilter=Bo,i.needsUpdate=!0,i)).catch(i=>(console.warn("[env] leaf atlas missing",i?.message??i),null));return zi.set(e,a),a}var Hs={uBackSunView:{value:new K(-.4,.5,-.75)},uWind:{value:1}};function zs(s={}){let e=s.mul instanceof j?s.mul:new j().setScalar(s.mul??1);return{uGradeSat:{value:s.sat??1},uGradeMul:{value:e},uGradeLift:{value:new j(s.liftColor??G.fog).multiplyScalar(s.lift??0)},uMistColor:{value:new j(s.mistColor??G.fog)},uMist:{value:new K(s.mist??0,s.mistY?.[0]??-3,s.mistY?.[1]??4)},uKiss:{value:new ze(s.kiss??.3,s.cool??.35)},uKissCol:{value:new K(1,.72,.32)},uCoolTint:{value:new K(.62,.86,.92)}}}var V0={uKissCol:{value:new K(1,.72,.32)},uCoolTint:{value:new K(.62,.86,.92)}},I0=`
uniform float uGradeSat; uniform vec3 uGradeMul; uniform vec3 uGradeLift; uniform vec3 uMistColor; uniform vec3 uMist;
uniform vec2 uKiss; uniform vec3 uKissCol; uniform vec3 uCoolTint;
varying float vEnvY;`,j0=`
{
  float l = dot(gl_FragColor.rgb, vec3(0.2126, 0.7152, 0.0722));
  gl_FragColor.rgb = mix(vec3(l), gl_FragColor.rgb, uGradeSat) * uGradeMul + uGradeLift;
  float m = uMist.x * (1.0 - smoothstep(uMist.y, uMist.z, vEnvY));
  gl_FragColor.rgb = mix(gl_FragColor.rgb, uMistColor, m);
}`,Y0=`
uniform float uTime; uniform float uWind; uniform vec4 uSway; // amp, heightRef, flutter, y0
varying float vEnvY;
vec4 envWorld(vec3 p) {
#ifdef USE_INSTANCING
  return modelMatrix * instanceMatrix * vec4(p, 1.0);
#else
  return modelMatrix * vec4(p, 1.0);
#endif
}`;function Gn(s,e,{sway:t=null}={}){Object.assign(s.uniforms,V0,e),s.uniforms.uTime=Ae.uTime,s.uniforms.uWind=Hs.uWind,s.uniforms.uBackSunView=Hs.uBackSunView,s.uniforms.uSway={value:new St(t?.amp??0,t?.h??10,t?.flutter??0,t?.y0??0)},s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
${Y0}`).replace("#include <begin_vertex>",`#include <begin_vertex>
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
${I0}
uniform vec3 uBackSunView;`).replace("#include <color_fragment>",`
#if defined( USE_COLOR_ALPHA )
  diffuseColor.rgb *= vColor.rgb; float envExpo = vColor.a < 0.03 ? 0.3 : vColor.a;
#elif defined( USE_COLOR )
  diffuseColor.rgb *= vColor; float envExpo = 0.5;
#else
  float envExpo = 0.5;
#endif`).replace("#include <tonemapping_fragment>",`${j0}
#include <tonemapping_fragment>`)}function Fn(s,{rim:e=.45,sheen:t=.12,sway:o=null,key:a=""}={}){let i=De({vertexColors:!0,rim:e,sheen:t}),n=i.onBeforeCompile;i.onBeforeCompile=(c,h)=>{n(c,h),Gn(c,s,{sway:o})};let r=i.customProgramCacheKey;return i.customProgramCacheKey=()=>`${r()}-envsolid`,i.userData.grade=s,i}function Bn(s,e={}){let t=De({vertexColors:!0,rim:e.rim??.6,sheen:.1,map:e.map,side:Xe});t.alphaTest=e.alphaTest??.45,t.alphaToCoverage=!!globalThis.__ENV_A2C,t.defines={ENV_LEAVES:""};let o=e.trans??.35,a=t.onBeforeCompile;t.onBeforeCompile=(n,r)=>{a(n,r),Gn(n,s,{sway:e.sway}),n.uniforms.uTrans={value:o},n.uniforms.uTransColor={value:new j(G.grassTip).lerp(new j(G.sunGlow),.35)},n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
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
#endif`).replace("#include <normal_fragment_begin>",kt.normal_fragment_begin.replace(/normal \*= faceDirection;/,"")).replace("#include <opaque_fragment>",`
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
#include <opaque_fragment>`)};let i=t.customProgramCacheKey;return t.customProgramCacheKey=()=>`${i()}-envleaf`,t.userData.grade=s,t}function On(s){let e=s>>>0||1;return()=>(e=e*1664525+1013904223>>>0)/4294967296}var Pi=(s,e,t)=>s+(e-s)*t,K0={env_canopy_wall_a:{amp:.16,h:22,flutter:.03},env_canopy_wall_b:{amp:.16,h:22,flutter:.03},env_canopy_far:{amp:.1,h:25,flutter:0},env_liana_curtain:{amp:.35,h:-14,flutter:.04,y0:0},env_liana_curtain_b:{amp:.35,h:-14,flutter:.04,y0:0},env_understory_trees:{amp:.1,h:9,flutter:.03},env_fern_cluster_bg:{amp:.08,h:2.5,flutter:.03},env_palm_cluster:{amp:.25,h:11,flutter:.04},env_fg_leaves:{amp:.1,h:4,flutter:.02},env_fg_leaves_b:{amp:.1,h:4,flutter:.02},env_fg_leaves_c:{amp:.1,h:4,flutter:.02},env_fg_hang:{amp:.12,h:-5,flutter:.02,y0:0},env_shore_plants:{amp:.07,h:2.5,flutter:.02},env_island_mid:{amp:.06,h:5,flutter:.02},env_giant_trunk:{amp:.05,h:30,flutter:.02},env_strangler_fig:{amp:.05,h:30,flutter:.02},env_snag:{amp:.03,h:20,flutter:.02},env_ruin_wall_mid:{amp:.04,h:8,flutter:.02},env_cliff_falls:{amp:.05,h:26,flutter:.02},env_temple_far:{amp:0,h:20,flutter:0}},Ls={fg:{sat:.62,mul:.6,lift:.012,mist:0,kiss:.1,cool:.45},shore:{sat:.95,mul:.78,lift:0,mist:.1,mistY:[-3.4,-1.5],kiss:.25,cool:.4},near:{sat:.72,mul:.5,lift:0,mist:.12,mistY:[-3.4,-.5],kiss:.35,cool:.4},mid:{sat:.65,mul:.52,lift:.02,mist:.28,mistY:[-3.2,2.5],kiss:.35,cool:.45},back:{sat:.6,mul:.56,lift:.03,mist:.32,mistY:[-3,5],kiss:.4,cool:.4},far:{sat:.55,mul:.52,lift:.04,mist:.28,mistY:[-3,7],kiss:.35,cool:.35},landmark:{sat:.4,mul:.3,lift:0,mist:.08,mistY:[-3,4],kiss:.2,cool:.2},midlow:{sat:.9,mul:.36,lift:0,mist:0,mistY:[-3.2,-1],kiss:.4,cool:.5},landmarkMid:{sat:.35,mul:.4,lift:.015,mist:.1,mistY:[-3,3],kiss:.25,cool:.3},cliff:{sat:.62,mul:.48,lift:0,mist:.18,mistY:[-3,3],kiss:.4,cool:.45},palmNear:{sat:.5,mul:.44,lift:0,mist:.12,mistY:[-3.4,-.5],kiss:.22,cool:.45},palmMidlow:{sat:.62,mul:.34,lift:0,mist:0,mistY:[-3.2,-1],kiss:.25,cool:.5}},$0={"1-1":[{asset:"env_strangler_fig",x:97.3,z:-22.5,s:.62,ry:2.4}]},q0={env_ruin_gate:1.55,env_ruin_arch:1.6},X0={low:{far:.5,back:1,mid:.5,midlow:1,palmMidlow:.7,near:.6,palmNear:.6,shore:.4,fg:1},med:{far:.85,back:1,mid:.95,near:1,shore:1,fg:1},high:{}},Yo={env_canopy_wall_a:{to:"env_canopy_far",sx:.85,sy:.9},env_canopy_wall_b:{to:"env_canopy_far",sx:.85,sy:.95},env_cliff_falls:{to:"env_cliff_falls_lo",sx:1,sy:1,tiers:["low"]}},J0={low:new Set(["back","mid","near","cliff"]),med:new Set(["back"]),high:new Set},Gi=class{constructor(e,{grade:t,chunk:o=0,atlas:a,tier:i,mat:n={},vault:r=null}){this.name=e,this.vault=r,this.tier=i,this.keep=X0[i]?.[e]??1,this.thin=On(e.length*977+31),this.grade=zs(t),this.chunk=o,this.atlas=a,this.matOpts=n,this.items=new Map,this.mats=new Map}place(e,t,o,a,i={}){if(this.vault?.(t,a))return!1;if(J0[this.tier]?.has(this.name)&&Yo[e]&&(!Yo[e].tiers||Yo[e].tiers.includes(this.tier))&&jo(Yo[e].to).length){let h=Yo[e];i={...i,sx:(i.sx??i.s??1)*h.sx,sy:(i.sy??i.s??1)*h.sy,sz:i.sz??i.s??1},e=h.to}if(!jo(e).length||this.keep<1&&!i.landmark&&this.thin()>this.keep)return!1;let n=i.s??1,r=new je().compose(new K(t,o,a),new Ze().setFromEuler(new ft(i.rx??0,i.ry??0,i.rz??0,"ZYX")),new K(i.sx??n,i.sy??n,i.sz??n)),c=new j().setScalar(i.tint??1);return i.hue&&c.multiply(new j(i.hue)),this.items.has(e)||this.items.set(e,[]),this.items.get(e).push({m:r,c,x:t}),!0}material(e,t){let o=`${e}|${t}`;if(!this.mats.has(o)){let a=K0[e],i=this.matOpts,n=t?Bn(this.grade,{map:this.atlas,sway:a,trans:i.trans??.4,rim:i.rim??.6}):Fn(this.grade,{sway:e==="env_liana_curtain"?a:null,rim:i.solidRim??.45});this.mats.set(o,n)}return this.mats.get(o)}build(e,t){for(let[o,a]of this.items){let i=jo(o),n=new Map;for(let r of a){let c=this.chunk?Math.floor((r.x+this.chunk/2)/this.chunk):0;n.has(c)||n.set(c,[]),n.get(c).push(r)}for(let r of i)if(!(r.leaves&&!this.atlas))for(let[,c]of n){let h=new et(r.geometry,this.material(o,r.leaves),c.length);c.forEach((f,p)=>{h.setMatrixAt(p,f.m),h.setColorAt(p,f.c)}),h.instanceMatrix.needsUpdate=!0,h.instanceColor&&(h.instanceColor.needsUpdate=!0),h.computeBoundingBox(),h.computeBoundingSphere(),h.castShadow=!1,h.receiveShadow=!1,h.name=`env:${this.name}:${o}:${r.name}`,e.add(h);let l=(r.geometry.index?r.geometry.index.count:r.geometry.attributes.position.count)/3*c.length;t.meshes++,t.instances+=c.length,t.tris+=l,t.perLayer[this.name]=(t.perLayer[this.name]??0)+l;let u=`${this.name}:${o.replace("env_","")}`;t.perAsset[u]=(t.perAsset[u]??0)+l}}}};function Z0(s){let e=s.width??s.map.w,t=Ft(s.map,1),o=t.filter(f=>f.yBottom===0).map(f=>({x0:f.x0,x1:f.x1,top:f.yTop})).sort((f,p)=>f.x0-p.x0),a=[],i=-30;for(let f of o)f.x0>i+.5&&a.push({x0:i,x1:f.x0}),i=Math.max(i,f.x1);i<e+30&&a.push({x0:i,x1:e+30});let n=f=>{for(let p of o)if(f>=p.x0&&f<=p.x1)return p.top;return null},r=new Float32Array(e);for(let f=0;f<e;f++)for(let p=s.map.h-1;p>=0;p--)if(s.map.get(f,p)!==0){r[f]=p+1;break}let c=[];for(let f=0;f<e;f++){let p=[];for(let m=0;m<s.map.h;m++)s.map.get(f,m)!==0&&s.map.get(f,m+1)===0&&p.push(m+1);c.push(p)}let h=(f,p)=>{let m=new Set;for(let x=Math.max(0,Math.floor(f-p));x<=Math.min(e-1,Math.ceil(f+p));x++)for(let T of c[x])m.add(T);return[...m]},l=(f,p=9)=>{let m=3;for(let x=Math.max(0,Math.floor(f-p));x<=Math.min(e-1,Math.ceil(f+p));x++)m=Math.max(m,r[x]);return m},u=[];for(let f of[...t,...Ft(s.map,Le.STONE)]){let p=Math.min(n(f.x0-.5)??-9,n(f.x1+.5)??-9);(f.yTop>p+.5||f.yBottom>0)&&u.push(f.x0,f.x1)}return{W:e,rects:t,ground:o,pits:a,groundTop:n,skyline:l,floorsNear:h,edges:u}}function Q0(s,e){let t=16.5-s,o=Math.max(e?.aspect??1.78,1.78);return Math.tan(we.degToRad((e?.fov??33)/2))*t*o}function Mt(s,e,t,{step:o=[8,14],gap:a=.15,gapLen:i=[8,16],cluster:n=.25,clusterStep:r=[2,4]}={}){let c=[],h=e+s()*o[0];for(;h<t;){if(s()<a){h+=Pi(i[0],i[1],s());continue}if(c.push(h),s()<n){h+=Pi(r[0],r[1],s());continue}h+=Pi(o[0],o[1],s())}return c}function Wn(s,{bw:e=1.15,bh:t=.62,wob:o=0,tag:a="ruincourse"}={}){if(s.userData.coursed)return;s.userData.coursed=!0;let i=c=>c.toFixed(3),n=s.onBeforeCompile;s.onBeforeCompile=(c,h)=>{n(c,h),c.vertexShader=c.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vRuinW;`).replace("vEnvY = envWorld(transformed).y;","vEnvY = envWorld(transformed).y; vRuinW = envWorld(transformed).xyz;"),c.fragmentShader=c.fragmentShader.replace("#include <common>",`#include <common>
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
  }`)};let r=s.customProgramCacheKey;s.customProgramCacheKey=()=>`${r()}-${a}`}var eo=(s,e,t)=>t+(s-t)*16.5/(16.5-e),Di=(s,e,t)=>t+(s-t)*16.5/(16.5-e),Nn=2.9+2.2;async function Un({scene:s,level:e,camera:t,tier:o="high",waterY:a=-3.2,vault:i=null}){let n=o==="low",r=e.def?.biome==="canopy",c=new Set((e.def?.props??[]).map(k=>k.name)),h=Li.filter(k=>(k==="env_cliff_falls"?!n:k==="env_cliff_falls_lo"?n:k==="env_ruin_gate"||k==="env_ruin_arch"?c.has(k):!0)&&(k.includes("cliff_falls")?e.def?.waterfalls?.length:!0)),[l]=await Promise.all([Dn(o),Pn(h)]),u=new Pe;u.name="env-layers";let f=Z0(e),p=f.W,m=(e.def?.seed??1771)*7+13,x=k=>On(m+k*1013),T={},d={circles:[],boxes:[]},v=[],g=(k,P,Y=0,q={})=>T[k]=new Gi(k,{grade:Ls[P??k],chunk:Y,atlas:l,tier:o,mat:q,vault:i}),b=k=>{let P=Q0(k,t)+6;return[-P,p+P]},w=a,H=[],E=(e.def?.waterfalls??[]).map(k=>({x:k.x,z:k.z??-55,h:k.h??24,w:k.w??4})),A=(k,P,Y=6)=>E.some(q=>{let ue=16.5-q.z,le=16.5-P;return Math.abs(k-q.x)/le<(q.h*.45+Y)/ue}),D=(e.def?.props??[]).find(k=>k.name==="temple_stepped"),z=[{x:D?Math.min(D.x-12,p-2):p*.86,z:-104,s:1.25,ry:-.1,sun:!0},{x:p*.33,z:-100,s:1.35,ry:.18,sink:-2.2,twin:!0,asset:"env_temple_ruin"}],I=e.def?.id;I==="camp"&&z.splice(1,1);let U=z.map(k=>({...k})),re=0,ne=k=>I==="camp"&&k>8&&k<44,_=k=>ne(k)&&re++%3!==2;I==="1-3"&&(z[0].gx=z[0].x,z[0].s*=.7,z[0].x-=50,z[0].ry=.2);for(let k of[...z,...U])k.T=21*k.s*Math.abs(k.sx??1);let N=(k,P,Y)=>U.some(q=>[-8,0,8].some(ue=>{let le=q.x+ue,S=16.5-P,y=16.5-q.z,M=(k-Y/2-le)/S,C=(k+Y/2-le)/S,R=(q.x-q.T-le)/y,B=(q.x+q.T-le)/y;return C>R&&M<B}));for(let k of z)v.push({x:(k.gx??k.x)+2,z:-26,w:6,landmark:!0});let F=[],Z=[],oe=(k,P,Y=6)=>F.every(q=>{let ue=(k+q.x)/2;return Math.abs(eo(k,P,ue)-eo(q.x,q.z,ue))>=Y}),pe=(k,P,Y,q)=>{let ue=f.floorsNear(k,12),le=null,S=-1;for(let y=q;y>=q-6;y-=.25){let M=1/0;for(let C of[-8,0,8]){let R=f.groundTop(k+C)??3,B=Di(y+Y,P,R+2.9+2.2);for(let O of ue)M=Math.min(M,Math.abs(B-O))}if(M>=1.5)return y;M>S&&(S=M,le=y)}return S>=.9?le:null},ie=(k,P,Y)=>[-4,0,4].some(q=>{let ue=f.groundTop(k+q);if(ue===null)return!1;let le=Di(Y,P,ue+Nn);return le>ue+.8&&le<ue+4.2}),de=(k,P,Y)=>{for(let q=Math.floor(k-14);q<=k+14;q+=1){let ue=f.groundTop(q+.5)??3;for(let le of f.floorsNear(q+.5,.4)){if(le<ue+2)continue;let S=eo(k,P,q+.5),y=Di(Y,P,le+Nn);if(Math.abs(S-q-.5)<6&&y>ue&&y<le+3)return!0}}return!1};{let k=x(1),P=g("landmark","landmark",0,{trans:.1,rim:.2,solidRim:.15});for(let y of z)P.place(y.asset??"env_temple_far",y.x,w-3.2-(y.sink??0),y.z,{s:y.s,sx:y.s*(y.sx??1),sy:y.s*(y.sy??1),ry:y.ry,landmark:!0});let Y=g("farShore","back",120,{trans:.3,rim:.4,solidRim:.3}),q=x(8);for(let y of U.filter(M=>M.sun))for(let M=-y.T*1.1;M<=y.T*1.1;M+=5+q()*5){let C=-78-q()*12,R=1.6+q()*1.4;Y.place("env_fern_cluster_bg",y.x+M,w-.5-q()*.4,C,{s:R,sx:R*(1.3+q()*.8)*(q()<.5?-1:1),sy:R*(.45+q()*.35),ry:(q()-.5)*.6,landmark:!0}),q()<.45&&Y.place("env_rocks_shore",y.x+M+2+q()*2,w-.3,C+2,{s:1.5+q()*1.5,sy:1+q()*.8,ry:q()*6.28,landmark:!0})}let ue=g("far","far",140,{trans:.2,rim:.4}),[le,S]=b(-112);for(let y of Mt(k,le,S,{step:[30,44],gap:.12,gapLen:[10,18],cluster:.2,clusterStep:[10,14]})){let M=.95+k()*.45,C=-110-k()*16;if(N(y,C,40*M*.6)){ue.place("env_canopy_far",y,w-1.5-9*M,-106+k()*3,{sx:M,sy:M*.85,sz:M,ry:(k()-.5)*.4});continue}ue.place("env_canopy_far",y,w-1.5-k()*3,C,{sx:M*(.8+k()*.4),sy:M*(.7+k()*.6),sz:M,ry:(k()<.35?Math.PI:0)+(k()-.5)*.4,tint:.92+k()*.16})}}{let k=x(2),P=g("back","back",100,{trans:.35,rim:.55}),Y=g("cliff","cliff",100,{trans:.3,rim:.5,solidRim:.35});for(let S of E){let y=S.h/26;Y.place("env_cliff_falls",S.x,w-.5,S.z,{s:y,ry:(k()-.5)*.1,landmark:!0}),H.push({x:S.x,y:w-.5+S.h,z:S.z+1.6*y,w:S.w,h:S.h-.5}),d.boxes.push({x0:S.x-12*y,z0:S.z-5*y,x1:S.x+12*y,z1:S.z+4.5*y})}let[q,ue]=b(-62),le=0;for(let S of Mt(k,q,ue,{step:[16,26],gap:.18,gapLen:[8,16],cluster:.15,clusterStep:[7,10]})){let y=-58-k()*14,M=.66+k()*.2,C=E.find($=>Math.abs(S-$.x)<$.h*.6);C&&(y=Math.min(y,C.z-6));let R=le++%2?"env_canopy_wall_a":"env_canopy_wall_b";if(N(S,y,36*M)){P.place("env_fern_cluster_bg",S,w-.3,y+6,{s:1.2+k()*.4,sx:(1.2+k()*.4)*(k()<.5?-1:1),ry:(k()-.5)*.6});continue}let B=k()<.4,O=B?1.15+k()*.35:.6+k()*.35;P.place(R,S,w-.8-k()*1.6-(B?0:2.5),y,{sx:M*(.8+k()*.4),sy:M*O,sz:M,ry:(k()<.4?Math.PI:0)+(k()-.5)*.3,tint:.94+k()*.12})}}{let k=x(3),P=g("mid","mid",60,{trans:.4,rim:.6}),[Y,q]=b(-30),ue=g("midlow","midlow",60,{trans:.1,rim:.55}),le=g("islandMidlow","palmMidlow",60,{trans:.1,rim:.45}),S=g("palmMidlow","palmMidlow",60,{trans:.1,rim:.45}),y=0;for(let R of Mt(k,Y,q,{step:[6,22],gap:.33,gapLen:[8,16],cluster:.15,clusterStep:[3,6]})){let B=-26-k()*12,O=.6+k()*1,$=k(),ee=y++%7===3?"env_strangler_fig":$<.14?"env_snag":$<.26?"env_palm_cluster":"env_giant_trunk",ae=k()<.4,te={env_palm_cluster:9,env_strangler_fig:7,env_snag:4,env_giant_trunk:ae?7:5}[ee]*O;if(N(R,B,te)||A(R,B,1))continue;let ce=k()<.3?(k()-.5)*.28:0;if(ee==="env_giant_trunk"){let fe=ae?.55+k()*.2:.38+k()*.1,se=ae?.8+k()*.25:.5+k()*.25;P.place(ee,R,w-.4,B,{sx:fe*se,sy:fe*(ae?1+k()*.3:1.3+k()*.3),sz:fe*se,ry:k()*6.28,rz:ae?ce*.4:ce}),d.circles.push({x:R,z:B,r:3*fe*se}),F.push({x:R+2*fe,z:B})}else if(ee==="env_strangler_fig"){let fe=(k()<.5?.55:.36)+k()*.12;P.place(ee,R,w-.4,B,{s:fe,sy:fe*(1+k()*.2),ry:(k()-.5)*.8,rz:ce*.5}),d.circles.push({x:R,z:B,r:3.2*fe}),F.push({x:R,z:B})}else if(ee==="env_snag"){let fe=.5*O;P.place(ee,R,w-.3,B,{s:fe,ry:k()*6.28,rz:ce}),d.circles.push({x:R,z:B,r:1.6*fe})}else{let fe=.62*O,se=-16-k()*4;if(ie(R,se,w-.2+12.8*fe)&&(fe=Math.max(fe,1),ie(R,se,w-.2+12.8*fe)))continue;if(de(R,se,w-.2+12.8*fe)){k();continue}let W=(k()-.5)*1.2;if(_(R))continue;S.place(ee,R,w-.2,ne(R)?se*1.2:se,{s:fe,ry:W}),d.circles.push({x:R,z:ne(R)?se*1.2:se,r:2.2*fe})}}{let R=x(7);for(let B of Mt(R,Y,q,{step:[12,24],gap:.25,gapLen:[8,14],cluster:.1,clusterStep:[8,10]})){let O=-23-R()*7,$=.75+R()*.5;if(N(B,O,15*$)||A(B,O,2))continue;let ee={s:$,sx:$*(R()<.5?-1:1),sy:$*(.85+R()*.35),ry:(R()-.5)*.5};if(_(B))continue;P.place("env_understory_trees",B,w-.2,ne(B)?O*1.2:O,ee);let ae=ne(B)?O*1.2:O;d.circles.push({x:B-3.8*$,z:ae,r:2.4*$},{x:B+3.6*$,z:ae,r:2*$})}}for(let R of $0[e.def?.id]??[])P.place(R.asset,R.x,w-.4,R.z,{s:R.s,ry:R.ry,landmark:!0}),d.circles.push({x:R.x,z:R.z,r:3.4*R.s}),F.push({x:R.x,z:R.z});let M=[];for(let R of Mt(k,Y,q,{step:[15,24],gap:.3,gapLen:[8,14],cluster:.1,clusterStep:[5,7]})){let B=.8+k()*.55,O=-24-k()*12;if(n||N(R,O,12*B))continue;let $=oe(R,O)?"env_liana_curtain":"env_liana_curtain_b";$==="env_liana_curtain"&&F.push({x:R,z:O});let ee=Math.max(14.8,f.skyline(R,12)+9)-1.5+k()*5,ae={sx:B*(.8+k()*.5)*(k()<.5?-1:1),sy:B*(.8+k()*.5),sz:B,ry:(k()-.5)*.7,rz:(k()-.5)*.12};r||P.place($,R,ee,O,ae),M.push([R-7*B,R+7*B])}M.sort((R,B)=>R[0]-B[0]);for(let R=0;R+1<M.length;R++){let B=M[R][1],O=M[R+1][0];O-B>2.5&&!v.some($=>Math.abs($.x-(B+O)/2)<6)&&v.push({x:(B+O)/2,z:-26,w:Math.min(6,1.5+(O-B)*.4)})}let C=Y+k()*10;for(;C<q;){let R=-15.5-k()*4.5;if(!A(C,R,-2)){let B=.8+k()*.5,O=w+.05+7.8*B,$=N(C,R,4*B)||ie(C+1.5*B,R,O);$||de(C+1.5*B,R,O)||de(C-1.5*B,R,O)?($||k(),ue.place("env_fern_cluster_bg",C,w-.1,R,{s:B*1.15,sx:B*1.5,ry:(k()-.5)*.5,landmark:!0})):le.place("env_island_mid",C,w+.05,R,{s:B,sx:B*(k()<.5?-1:1),ry:(k()-.5)*.5,landmark:!0}),d.circles.push({x:C,z:R,r:4.5*B})}k()<.4&&ue.place("env_fern_cluster_bg",C+6+k()*5,w-.1,-15-k()*4.5,{s:.8+k()*.4,ry:(k()-.5)*.8}),C+=15+k()*10}for(let R of Mt(k,Y+30,q,{step:[70,110],gap:0,cluster:0})){let B=-33-k()*4;if(n||A(R,B,0)||N(R,B,12))continue;let O=.9+k()*.2,$=pe(R,B,8*O,w-2.2);$!==null&&(P.place("env_ruin_wall_mid",R,$,B,{s:O,ry:(k()-.5)*.3}),Z.push(`wall@${R.toFixed(0)},${$.toFixed(1)},${B.toFixed(0)}`),d.boxes.push({x0:R-7*O,z0:B-1*O,x1:R+7*O,z1:B+2*O}))}}{let k=x(4),P=g("near","near",50,{trans:.4,rim:.6}),Y=g("palmNear","palmNear",50,{trans:.3,rim:.45}),[q,ue]=b(-13),le=[],S=(y,M,C)=>{let R=1/0;for(let B of[-8,-4,0,4,8]){let O=y+B,$=eo(y-C,M,O),ee=eo(y+C,M,O);for(let ae of f.edges)R=Math.min(R,Math.abs($-ae),Math.abs(ee-ae))}return R};for(let y of Mt(k,q+4,ue,{step:[28,44],gap:.05,cluster:0})){let M=-11.5-k()*3;if(N(y,M,5))continue;let C=k()<.3,R=C?.55+k()*.1:.58+k()*.14,B=y,O=-1;for(let ee of[0,1,-1,2,-2,3,-3,4,-4,5,-5,6,-6,7,-7]){let ae=S(y+ee,M,1.8*R);if(ae>=.5){B=y+ee;break}ae>O&&(O=ae,B=y+ee)}let $=k()*6.28;e.def?.biome!=="gorge"&&(P.place(C?"env_strangler_fig":"env_giant_trunk",B,w-.3,M,{s:R,ry:$}),d.circles.push({x:B,z:M,r:(C?3.4:3.6)*R}),le.push(B),F.push({x:B,z:M}))}!N(-4.5,-8,6)&&e.def?.biome!=="gorge"&&(P.place("env_giant_trunk",-4.2,w-.3,-7.6,{s:.66,ry:2.2,landmark:!0}),d.circles.push({x:-4.2,z:-7.6,r:3.6*.66}),F.push({x:-4.2,z:-7.6}));for(let y of e.def?.props??[]){if(!y.name?.startsWith("env_")||!jo(y.name).length)continue;if((y.z>-9?T.shore??P:y.z>-18?P:y.z>-45?T.mid:T.back).place(y.name,y.x,y.y,y.z,{s:y.s??1,ry:y.ry??0,landmark:!0,tint:q0[y.name]??1}),Z.push(`${y.name}@${y.x}`),y.name==="env_ruin_arch"){let C=Math.cos(y.ry??0)*2.8*(y.s??1),R=Math.sin(y.ry??0)*2.8*(y.s??1);for(let B of[-1,1])d.circles.push({x:y.x+B*C,z:y.z-B*R,r:1.1*(y.s??1)})}else d.circles.push({x:y.x,z:y.z,r:3.2*(y.s??1)})}for(let y of Mt(k,q,ue,{step:[22,36],gap:.25,gapLen:[10,20],cluster:.2,clusterStep:[5,8]})){if(le.some(B=>Math.abs(B-y)<6))continue;let M=.6+k()*.25,C=-10-k()*4;if(N(y,C,9*M)||ie(y,C,w-.2+12.8*M)&&(M=1.05,ie(y,C,w-.2+12.8*M)))continue;if(de(y,C,w-.2+12.8*M)){k();continue}let R=(k()-.5)*.8;_(y)||(Y.place("env_palm_cluster",y,w-.2,ne(y)?C*1.2:C,{s:M,ry:R}),d.circles.push({x:y,z:ne(y)?C*1.2:C,r:2.2*M}))}for(let y of Mt(k,q,ue,{step:n?[30,44]:[20,30],gap:.3,gapLen:[8,14],cluster:.1,clusterStep:[6,8]})){let M=.7+k()*.35,C=!n&&oe(y,-13)?"env_liana_curtain":"env_liana_curtain_b";C==="env_liana_curtain"&&F.push({x:y,z:-13});let R=Math.max(12.6,f.skyline(y,10)+7.2)-.5+k()*3,B=-12-k()*3,O={sx:M*(.8+k()*.5)*(k()<.5?-1:1),sy:M*(.8+k()*.4),sz:M,ry:(k()-.5)*.6,rz:(k()-.5)*.1};r||P.place(C,y,R,B,O)}}{let k=x(5),P=g("shore","shore",50,{trans:.25,rim:.5}),[Y,q]=b(-6),ue=le=>f.pits.some(S=>le>S.x0-4&&le<S.x1+4);for(let le of Mt(k,Y,q,{step:[7,13],gap:.15,cluster:.35,clusterStep:[1.5,3]})){if(!ue(le))continue;let S=.6+k()*.6,y=-4.5-k()*4;P.place("env_rocks_shore",le,w-.2,y,{s:S,ry:k()*6.28,tint:.85+k()*.15}),d.circles.push({x:le,z:y,r:1.7*S})}for(let[le,S,y]of[[-1.6,-4.4,1.35],[-6.8,-5.2,1.2],[-10.5,-6.5,1.4]])P.place("env_shore_plants",le,w+.05,S,{s:y,sx:y*(le<-5?-1:1),ry:(k()-.5)*.6,landmark:!0}),d.circles.push({x:le,z:S,r:2.1*y});P.place("env_rocks_shore",-3.4,w-.2,-5,{s:1.1,ry:1.3,landmark:!0});for(let le of Mt(k,Y,q,{step:[5,10],gap:.2,cluster:.3,clusterStep:[1.5,3]})){if(!ue(le))continue;let S=.8+k()*.5,y=-4.2-k()*4.5;P.place("env_shore_plants",le,w+.05,y,{s:S,sx:S*(k()<.5?-1:1),ry:(k()-.5)*1}),d.circles.push({x:le,z:y,r:2.1*S})}}{let k=x(6),P=g("fg","fg",24,{trans:.32,rim:.5,solidRim:.15}),Y=(y,M,C)=>{let R=0;for(let B of[-6,0,6]){let O=y+B,$=eo(y-3*C,M,O),ee=eo(y+3*C,M,O),ae=0;for(let te of f.pits)ae+=Math.max(0,Math.min(ee,te.x1)-Math.max($,te.x0));R=Math.max(R,ae/(ee-$))}return R},q=-6+k()*6,ue=0;for(;q<p+12;){if(q>1&&q<p-1&&Y(q,5.8,1.1)>.25){q+=1.5;continue}let y=f.groundTop(q),M=y===null?1.5:Math.min(1,y-2),C=4.8+k()*2,R=.95+k()*.3,B=["env_fg_leaves","env_fg_leaves_b","env_fg_leaves_c"][ue++%3];P.place(B,q,M,C,{s:R,sx:R*(k()<.5?-1:1),sy:R*(.9+k()*.25),ry:(k()-.5)*.9,rz:(k()-.5)*.22}),q+=k()<.25?4+k()*3:16+k()*10}let le=e.def?.lianas||[],S=y=>le.some(M=>Math.abs(y-(M.x+.5))<M.len+10);for(let y of Mt(k,8,p-8,{step:[40,70],gap:.1,cluster:0}))f.skyline(y,10)>8||S(y)||(Z.push(`hang@${y.toFixed(0)}`),P.place("env_fg_hang",y,11.4,5.4+k()*1.2,{s:.62+k()*.12,sx:(.62+k()*.12)*(k()<.5?-1:1),ry:(k()-.5)*.4}))}let ve={meshes:0,instances:0,tris:0,perLayer:{},perAsset:{},placed:Z,pendants:F.length};for(let k of Object.keys(T))T[k].build(u,ve);for(let k of Object.values(T))for(let[P,Y]of k.mats)P.startsWith("env_ruin_wall_mid|")?Wn(Y):P.startsWith("env_cliff_falls")&&Wn(Y,{bw:3.4,bh:1.35,wob:.35,tag:"cliffcourse"});s.add(u),ve.tris=Math.round(ve.tris);for(let k in ve.perLayer)ve.perLayer[k]=Math.round(ve.perLayer[k]/100)/10;for(let k in ve.perAsset)ve.perAsset[k]=Math.round(ve.perAsset[k]/100)/10;return{group:u,stats:ve,layers:T,waterfalls:H,shore:d,gaps:v,landmarks:z.map(k=>({x:k.x,z:k.z,s:k.s})),dispose(){s.remove(u),u.traverse(k=>{k.isInstancedMesh&&k.dispose()});for(let k of Object.values(T))for(let P of k.mats.values())P.dispose()}}}var ke={skyZenith:3114672,skyMid:8176828,skyHorizon:13625024,skyWarm:16762478,skyWarmHi:16769960,skyCoolLo:10273986,skyCoolHi:8434367,sunCore:G.sunCore,sunGlow:16760666,cloudLit:16773586,cloudShade:9681328,fogCool:8172208,fogMid:3108724,fogWarm:16045466,mistCool:9224898,mistWarm:16769704,mistNear:2908255,mistMid:4885130,mistFar:8238256,sunLight:16768170,hemiSky:10935499,hemiGround:5337135,ray:16770982,mote:16773824,waterDeep:865065,waterMid:1792330,waterShallow:3639920,waterReflCanopy:1989180,waterReflMist:10473392,foam:15398888,waterMist:8370360},mt=(()=>{let s=we.degToRad(7.5),e=we.degToRad(-19);return new K(Math.cos(s)*Math.sin(e),Math.sin(s),-Math.cos(s)*Math.cos(e)).normalize()})(),Ko=new K(-.5,.75,.45).normalize(),Fi=s=>new j(s),Bi=s=>`vec3(${s.r.toFixed(5)}, ${s.g.toFixed(5)}, ${s.b.toFixed(5)})`,ot=`
float eh21(vec2 p) { vec3 p3 = fract(vec3(p.xyx) * 0.1031); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.x + p3.y) * p3.z); }
vec2 eh22(vec2 p) { vec3 p3 = fract(vec3(p.xyx) * vec3(0.1031, 0.1030, 0.0973)); p3 += dot(p3, p3.yzx + 33.33); return fract((p3.xx + p3.yz) * p3.zy); }
float evn(vec2 p) { vec2 i = floor(p), f = fract(p); vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(eh21(i), eh21(i + vec2(1, 0)), u.x), mix(eh21(i + vec2(0, 1)), eh21(i + vec2(1, 1)), u.x), u.y); }
float efbm(vec2 p) { float a = 0.5, s = 0.0; mat2 r = mat2(0.8, -0.6, 0.6, 0.8);
  for (int i = 0; i < 4; i++) { s += a * evn(p); p = r * p * 2.03 + 11.7; a *= 0.5; } return s / 0.9375; }
float efbm3(vec2 p) { float a = 0.5, s = 0.0; mat2 r = mat2(0.8, -0.6, 0.6, 0.8);
  for (int i = 0; i < 3; i++) { s += a * evn(p); p = r * p * 2.03 + 11.7; a *= 0.5; } return s / 0.875; }
`;function to(s){let e=s>>>0||1;return()=>(e=e*1664525+1013904223>>>0)/4294967296}function Vn(s,e=new K){let t=new K;s.getWorldDirection(t);let o=Math.abs(t.z)>1e-4?-s.position.z/t.z:16;return e.copy(s.position).addScaledVector(t,o)}function Wi(s,e=4){let t=kt.shadowmap_pars_fragment,o=/float phi = interleavedGradientNoise\( gl_FragCoord\.xy \) \* PI2;\s*shadow = \([\s\S]*?\) \* 0\.2;/;if(!o.test(t)||!s.fragmentShader.includes("#include <shadowmap_pars_fragment>"))return!1;let a=Math.max(2,Math.min(5,e|0)),i=`
				float sAcc = 0.0;
				for (int j = 0; j < ${a}; j++) for (int i = 0; i < ${a}; i++) {
					vec2 o = (vec2(float(i), float(j)) - ${((a-1)/2).toFixed(1)}) * texelSize * max(shadowRadius, 1.0);
					sAcc += texture( shadowMap, vec3( shadowCoord.xy + o, shadowCoord.z ) );
				}
				shadow = sAcc * ${(1/(a*a)).toFixed(6)};`;return s.fragmentShader=s.fragmentShader.replace("#include <shadowmap_pars_fragment>",t.replace(o,i)),!0}var el=`
{
  float l = dot(gl_FragColor.rgb, vec3(0.2126, 0.7152, 0.0722));
  gl_FragColor.rgb = mix(vec3(l), gl_FragColor.rgb, uGradeSat) * uGradeMul + uGradeLift;
}`,tl=new Set(["temple_stepped"]),In={ruin_pillar_b:1.5},ol={ruin_arch:{hideGlow:!0,sat:.32,mul:new j(.4,.46,.43)},ruin_head:{sat:.42,mul:new j(.26,.29,.25),damp:{y:-3.2,h:.9}}},sl=({y:s,h:e})=>t=>{t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
varying float vPGWy;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vPGWy = (modelMatrix * vec4(transformed, 1.0)).y;`),t.fragmentShader=t.fragmentShader.replace("#include <common>",`#include <common>
varying float vPGWy;`).replace("#include <colorspace_fragment>",`{
  float wet = 1.0 - smoothstep(${s.toFixed(3)} + 0.04, ${(s+e).toFixed(3)}, vPGWy);
  gl_FragColor.rgb *= mix(vec3(1.0), vec3(0.58, 0.7, 0.68), wet);
}
#include <colorspace_fragment>`)},$o=3,il=new Set(["1-4"]);function jn(s,e){if(s>=$o)return{...e.fg,mul:.42,sat:.6,lift:.01};let t=s>-9?e.shore:s>-18?e.near:s>-45?e.mid:e.back,o=s>-9?.66:s>-18?.58:s>-45?.55:.6;return{...t,mul:o,sat:Math.min(.8,t.sat??1),lift:s>-18?0:.02}}function Oi(s,e,t=null,o="kitgrade"){let a=s.clone(),i=s.onBeforeCompile,n=zs(e);a.onBeforeCompile=(c,h)=>{i?.call(s,c,h),t?.(c),c.uniforms.uGradeSat=n.uGradeSat,c.uniforms.uGradeMul=n.uGradeMul,c.uniforms.uGradeLift=n.uGradeLift,c.fragmentShader=c.fragmentShader.replace("#include <common>",`#include <common>
uniform float uGradeSat; uniform vec3 uGradeMul; uniform vec3 uGradeLift;`).replace("#include <colorspace_fragment>",`${el}
#include <colorspace_fragment>`)};let r=s.customProgramCacheKey?.bind(s);return a.customProgramCacheKey=()=>`${r?r():""}-${o}`,a.userData={...s.userData,envGraded:!0},a}function oo(s,e,t,{zMax:o=-4,owned:a=null}={}){let i=(e?.def?.props??[]).filter(c=>(c.z??0)<=o||(c.z??0)>=$o);if(!i.length)return 0;let n=oo.cache,r=0;for(let c of s.children){if(c.userData?.envPropGraded||a?.has(c))continue;let h=i.find(m=>Math.abs(c.position.x-m.x)<.001&&Math.abs(c.position.y-m.y)<.001&&Math.abs(c.position.z-m.z)<.001);if(!h)continue;if(tl.has(h.name)){c.visible=!1,c.userData.envPropGraded=!0,c.userData.envSuperseded=!0,r++;continue}let l=h.z;h.z>=$o&&il.has(e.def?.id)&&(e.spawns??[]).find(x=>x.ch==="K"&&Math.abs(x.x-h.x)<4.5&&Math.abs(x.y-h.y)<3)&&(c.position.y=h.y-1.5,c.scale.multiplyScalar(.9)),In[h.name]&&h.z>-9&&(c.position.y=h.y-In[h.name],l=-10);let u=ol[h.name],f=u?{...jn(l,t),sat:u.sat,mul:u.mul}:jn(l,t),p=(l>=$o?"fg":l>-9?"shore":l>-18?"near":l>-45?"mid":"back")+(u?`|${h.name}`:"");c.traverse(m=>{if(m.isMesh&&l<=-4.5&&l<$o&&(m.castShadow=!1),!m.isMesh||!m.material||m.material.userData?.envGraded)return;if(m.material.isMeshBasicMaterial){u?.hideGlow&&(m.visible=!1);return}let x=`${m.material.uuid}|${p}`;n.has(x)||n.set(x,Oi(m.material,f,u?.damp?sl(u.damp):null,u?.damp?`kitgrade-${h.name}`:"kitgrade")),m.material=n.get(x)}),c.userData.envPropGraded=!0,r++}return r}oo.cache=new Map;var al=[{key:"foliage-v2",grade:{sat:.66,mul:.84,lift:0},rim:.28,trans:.2},{key:"windtoon-v2",grade:{sat:.66,mul:.88,lift:0},rim:.22}],nl=`
#include <normal_fragment_begin>
#ifdef DOUBLE_SIDED
  normal *= faceDirection;   // the bent normals are volume normals: the same on both sides of a leaf
#endif`;function rl(s,e=.6){if(!s||s.userData.envSoftened)return;let t=s.attributes.position,o=s.attributes.normal;if(!t||!o)return;let a=new K,i=new K;for(let n=0;n<t.count;n++)i.set(t.getX(n),Math.max(t.getY(n),0)*.6+.3,t.getZ(n)).normalize(),a.set(o.getX(n),o.getY(n),o.getZ(n)),a.dot(i)<0&&a.negate(),a.lerp(i,e).normalize(),o.setXYZ(n,a.x,a.y,a.z);o.needsUpdate=!0,s.userData.envSoftened=!0}var Ni=0;function ll(s){if(!Ni){let e=Ci(5,1);Ni=e.attributes.position.count,e.dispose()}return s?.attributes?.position?.count===Ni}function so(s,{owned:e=null}={}){let t=so.cache,o=0;for(let a of s.children){if(e?.has(a)||a.userData?.envFloraGraded)continue;let i=!1;a.traverse(n=>{if(!n.isInstancedMesh||!n.material?.customProgramCacheKey||n.material.userData?.envGraded)return;let r=n.material.customProgramCacheKey(),c=al.find(u=>r.startsWith(u.key));if(!c)return;let h=Ve.low,l=ll(n.geometry);if(h||rl(n.geometry,l?.85:.6),l&&(n.receiveShadow=!1),!t.has(n.material)){let u=h?{...c.grade,sat:.8,mul:.94}:c.grade;t.set(n.material,Oi(n.material,u,h?null:f=>{f.uniforms.uRim&&(f.uniforms.uRim={value:c.rim}),f.uniforms.uTrans&&c.trans!=null&&(f.uniforms.uTrans={value:c.trans}),f.fragmentShader=f.fragmentShader.replace("#include <normal_fragment_begin>",nl)},h?"floragrade-lite":"floragrade"))}n.material=t.get(n.material),i=!0}),i&&(a.userData.envFloraGraded=!0,o++)}return o}so.cache=new Map;function So(s,e="slab"){let t=So.cache,o=`${s.uuid}|${e}`;if(!t.has(o)){let a=e==="tablet"?{sat:.4,mul:new j(.4,.425,.38),lift:0}:{sat:.42,mul:new j(.445,.46,.41),lift:0},i=e==="tablet"?"1.0":"0.0";t.set(o,Oi(s,a,n=>{n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
varying vec3 vSEPos; varying vec3 vSENrm;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vSEPos = position; vSENrm = objectNormal;`),n.fragmentShader=n.fragmentShader.replace("#include <common>",`#include <common>
varying vec3 vSEPos; varying vec3 vSENrm;`+ot).replace("#include <color_fragment>",`#include <color_fragment>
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
}`)},e==="tablet"?"stonetablet":"stonegrade")),t.get(o).userData.stoneVariant=e}return t.get(o)}So.cache=new Map;function Yn(){for(let s of oo.cache.values())s.dispose();oo.cache.clear();for(let s of so.cache.values())s.dispose();so.cache.clear();for(let s of So.cache.values())s.dispose();So.cache.clear()}function Ps(s){let e=new Set,t=new Set;s.traverse(o=>{o.geometry&&!o.geometry.userData?.persistent&&e.add(o.geometry);let a=Array.isArray(o.material)?o.material:o.material?[o.material]:[];for(let i of a){for(let n in i){let r=i[n];r&&r.isTexture&&!r.userData?.persistent&&t.add(r)}if(i.uniforms)for(let n in i.uniforms){let r=i.uniforms[n]?.value;r&&r.isTexture&&!r.userData?.persistent&&t.add(r)}}o.isInstancedMesh&&o.dispose?.(),o.isSkinnedMesh&&o.skeleton?.boneTexture&&o.skeleton.dispose(),o.isLight&&o.shadow?.map&&(o.shadow.map.dispose(),o.shadow.map=null)});for(let o of e)o.dispose();for(let o of t)o.dispose();return{geometries:e.size,textures:t.size}}var Fs={};x0(Fs,{ASSET_NAMES:()=>Gs,assetBounds:()=>ji,cloneAsset:()=>Jo,hasAsset:()=>io,loadAssets:()=>Ii});var Gs=["ruin_pillar_a","ruin_pillar_b","ruin_arch","ruin_head","temple_stepped","jungle_tree_giant","palm_tree","fern","monstera","heliconia","bush_jungle","stone_block","relic_block","rock_mossy_a","rock_mossy_b","crate","rope_bridge_segment","vine_hang"],cl={palm_tree:{h:7,amp:.22,flutter:.035},fern:{h:.7,amp:.05,flutter:.018},monstera:{h:1.5,amp:.07,flutter:.02},heliconia:{h:1.8,amp:.09,flutter:.02},bush_jungle:{h:1.3,amp:.045,flutter:.018},vine_hang:{h:3,amp:.22,flutter:.03,dir:-1},jungle_tree_giant:{h:18,amp:.35,flutter:.06,only:["Canopy"]}},$n=new Set(["palm_tree","fern","monstera","heliconia","bush_jungle","vine_hang"]),Xo=new Map,Vi=new WeakMap,Ds=new Map,Ui=null,qo=null,hl=`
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
}`;function Kn(s,e){s.uniforms.uTime=Ae.uTime,s.uniforms.uSwayAmp={value:e.amp},s.uniforms.uSwayH={value:e.h},s.uniforms.uSwayDir={value:e.dir??1},s.uniforms.uFlutter={value:e.flutter??.02},s.vertexShader=s.vertexShader.replace("#include <common>",`#include <common>
${hl}`).replace("#include <begin_vertex>",`#include <begin_vertex>
transformed += kitSway(position);`)}function ul(){return Ui||(Ui=De({vertexColors:!0,rim:.5,sheen:.16})),Ui}function fl(){return qo||(qo=new pt({color:new j(G.glyphGlow).multiplyScalar(1.15)}),qo.toneMapped=!1,qo.userData.isGlyphGlow=!0),qo}function pl(s,e){let t=$n.has(s)?Xe:xo,o=De({vertexColors:!0,rim:.45,sheen:.2,side:t}),a=o.onBeforeCompile;o.onBeforeCompile=(r,c)=>{a(r,c),Kn(r,e)};let i=o.customProgramCacheKey;o.customProgramCacheKey=()=>`${i()}-sway`;let n=new ys({depthPacking:ds,side:t});return n.onBeforeCompile=r=>Kn(r,e),n.customProgramCacheKey=()=>"kitdepth-sway",{mat:o,depth:n}}function dl(s){let e=s.geometry;for(let t of["position","normal"]){let o=e.attributes[t];if(!o||o.array instanceof Float32Array)continue;let a=new Float32Array(o.count*3);for(let i=0;i<o.count;i++)a[i*3]=o.getX(i),a[i*3+1]=o.getY(i),a[i*3+2]=o.getZ(i);e.setAttribute(t,new be(a,3))}s.updateMatrix(),s.matrix.equals(new je)||(e.applyMatrix4(s.matrix),s.position.set(0,0,0),s.quaternion.identity(),s.scale.set(1,1,1),s.updateMatrix()),e.computeBoundingBox(),e.computeBoundingSphere()}function ml(s,e){let t=e.getObjectByName(s)||e;t.name=s;let o=cl[s],a=o?pl(s,o):null,i=$n.has(s)&&!o?De({vertexColors:!0,rim:.5,side:Xe}):null;return t.traverse(n=>{n.isMesh&&(dl(n),n.geometry.userData.persistent=!0)}),t.traverse(n=>{if(!n.isMesh)return;let r=/_Glow$/.test(n.name)||/_Glow$/.test(n.parent?.name??"");if(n.geometry.attributes.color===void 0&&!r&&console.warn(`[assets] ${s}/${n.name} has no COLOR_0`),r){n.material=fl(),n.castShadow=!1,n.receiveShadow=!1,n.userData.glow=!0;return}let c=!!o;if(o?.only){c=!1;for(let h=n;h&&h!==t.parent;h=h.parent)o.only.includes(h.name)&&(c=!0)}c?(n.material=a.mat,Vi.set(a.mat,a.depth),n.customDepthMaterial=a.depth):n.material=i||ul(),n.castShadow=!0,n.receiveShadow=!0}),t.position.set(0,0,0),t.updateMatrixWorld(!0),t}var gl=new Es;async function Ii(s=Gs){await Promise.all(s.map(e=>{if(Xo.has(e))return null;if(Ds.has(e))return Ds.get(e);let t=Cs(gl,e).then(o=>{Xo.set(e,ml(e,o.scene)),Ds.delete(e)});return Ds.set(e,t),t}))}function io(s){return Xo.has(s)}function Jo(s){let e=Xo.get(s);if(!e)throw new Error(`[assets] "${s}" not loaded \u2014 call loadAssets() first`);let t=e.clone(!0);return t.traverse(o=>{o.isMesh&&Vi.has(o.material)&&(o.customDepthMaterial=Vi.get(o.material))}),t}function ji(s){let e=Xo.get(s);return e?new Va().setFromObject(e):null}var vl=new je,xl=new Ze,yl=new ft,wl=new K,bl=new K,Ht=new j,Ye=(s,e)=>{let t=Math.sin(s*127.1+e*311.7)*43758.5453;return t-Math.floor(t)};function ye(s,e,{p:t=[0,0,0],r:o=[0,0,0],s:a=[1,1,1],k:i=1,stone:n=0}={}){let r=s.index?s.toNonIndexed():s;r!==s&&s.dispose();for(let u of Object.keys(r.attributes))u!=="position"&&u!=="normal"&&r.deleteAttribute(u);r.applyMatrix4(vl.compose(wl.set(...t),xl.setFromEuler(yl.set(...o)),bl.set(...a))),r.attributes.normal||r.computeVertexNormals();let c=r.attributes.position.count,h=new Float32Array(c*3),l=new Float32Array(c);Ht.set(e).multiplyScalar(i);for(let u=0;u<c;u++)h[u*3]=Ht.r,h[u*3+1]=Ht.g,h[u*3+2]=Ht.b,l[u]=n;return r.setAttribute("color",new be(h,3)),r.setAttribute("aStone",new be(l,1)),r}function er(s,e=.016,t=1971212){let o=s.attributes.position,a=s.attributes.normal,i=o.count,n=m=>`${Math.round(o.getX(m)*500)},${Math.round(o.getY(m)*500)},${Math.round(o.getZ(m)*500)}`,r=new Map;for(let m=0;m<i;m++){let x=n(m),T=r.get(x);T||r.set(x,T=new K),T.x+=a.getX(m),T.y+=a.getY(m),T.z+=a.getZ(m)}for(let m of r.values())m.normalize();let c=new Float32Array(i*3),h=new Float32Array(i*3),l=new Float32Array(i*3),u=new Float32Array(i).fill(-1);Ht.set(t);for(let m=0;m<i;m+=3)for(let x=0;x<3;x++){let T=m+x,d=m+(x===0?0:3-x),v=r.get(n(T));c[d*3]=o.getX(T)+v.x*e,c[d*3+1]=o.getY(T)+v.y*e,c[d*3+2]=o.getZ(T)+v.z*e,h[d*3]=-v.x,h[d*3+1]=-v.y,h[d*3+2]=-v.z,l[d*3]=Ht.r,l[d*3+1]=Ht.g,l[d*3+2]=Ht.b}let f=new Oe;f.setAttribute("position",new be(c,3)),f.setAttribute("normal",new be(h,3)),f.setAttribute("color",new be(l,3)),f.setAttribute("aStone",new be(u,1));let p=He([s,f],!1);return f.dispose(),s.dispose(),p}var Yi=null;function Ro(){if(Yi)return Yi;let s=De({vertexColors:!0,rim:.35,spec:.35,softSpec:!0,sheen:.1}),e=s.onBeforeCompile;return s.onBeforeCompile=(t,o)=>{e(t,o),t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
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
#include <opaque_fragment>`)},s.customProgramCacheKey=()=>`kitlook-v1${Ve.low?"-lite":""}`,Yi=s}var Wt={plank:5913378,plank2:5124637,stringer:3811094,post:4861984,rope:8016432,ropeDk:6044964},qn=24;function ea(s,e,t){let o=new wo(s);return ye(new Uo(o,Math.max(2,s.length*2),e,5,!1),t)}function El(s,e,t){let o=new wo(s),a=Math.max(2,s.length*2),i=5,n=o.computeFrenetFrames(a,!1),r=new K,c=[],h=[];for(let u=0;u<=a;u++){let f=u/a,p=e(f);o.getPointAt(f,r);let m=[];for(let x=0;x<i;x++){let T=x/i*Math.PI*2,d=Math.cos(T),v=Math.sin(T),g=n.normals[u],b=n.binormals[u];m.push([r.x+p*(d*g.x+v*b.x),r.y+p*(d*g.y+v*b.y),r.z+p*(d*g.z+v*b.z)])}h.push(m)}for(let u=0;u<a;u++)for(let f=0;f<i;f++){let p=h[u][f],m=h[u][(f+1)%i],x=h[u+1][(f+1)%i],T=h[u+1][f];c.push(...p,...x,...T,...p,...m,...x)}let l=new Oe;return l.setAttribute("position",new _e(c,3)),l.computeVertexNormals(),ye(l,t)}function Ml(s,e,t,o,a,i=1){let n=[],c=Math.cos(o),h=Math.sin(o),l=(u,f,p)=>[t[0]+c*u-h*f,t[1]+h*u+c*f,t[2]+p];for(let u of[1,-1]){let f=[];for(let x=0;x<6;x++){let T=x/6,d=(x+1)/6,v=E=>e*.5*Math.sin(Math.PI*Math.min(1,E*1.08)**.85)*(1-.25*E),g=l(s*T,0,.025),b=l(s*d,0,.025),w=l(s*T,u*v(T),0),H=l(s*d,u*v(d),0);u>0?f.push(...g,...b,...H,...g,...H,...w):f.push(...g,...H,...b,...g,...w,...H)}let p=new Oe;p.setAttribute("position",new _e(f,3)),p.computeVertexNormals();let m=u*(a>0?1:-1)>0;n.push(ye(p,m?5213998:3104546,{k:i}))}return n}function Tl(s,e,t,o){let a=[],i=s,n=e+1,r=t+1,c=n-i;for(let p of[-.42,.42]){let m=[];for(let x=0;x<=Math.max(2,c);x++){let T=x/Math.max(2,c);m.push(new K(i+T*c,r-.12-.05*Math.sin(Math.PI*T)*Math.min(1,c/4),p))}a.push(ea(m,.055,Wt.stringer))}for(let p=0;p<c*3;p++){let m=Ye(o+p,3.1),x=Ye(o+p,7.7),T=Ye(o+p,1.3),d=i+(p+.5)/3,v=.05*Math.sin(Math.PI*(d-i)/c)*Math.min(1,c/4),g=1.12+T*.14;a.push(ye(new We(.28,.07,g),x<.3?Wt.plank2:Wt.plank,{p:[d+(m-.5)*.03,r-.04-v-x*.015,(T-.5)*.08],r:[(m-.5)*.03,(x-.5)*.1,(T-.5)*.04],k:.85+m*.3}))}let h=[i+.12];for(let p=i+3;p<n-1.5;p+=3)h.push(p);h.push(n-.12);let l=r+.92,u=r+.42;for(let p of h)a.push(ye(new Ge(.055,.07,l-r+.35,7),Wt.post,{p:[p,(l+r-.35)/2,-.56],r:[0,0,(Ye(p,2)-.5)*.06]})),a.push(ye(new Ge(.05,.065,u-r+.3,7),Wt.post,{p:[p,(u+r-.3)/2,.56],r:[0,0,(Ye(p,5)-.5)*.06]})),a.push(ye(new Ct(.075,.026,4,8),Wt.ropeDk,{p:[p,l-.08,-.56],r:[Math.PI/2,0,0]})),a.push(ye(new Ct(.07,.024,4,8),Wt.ropeDk,{p:[p,u-.06,.56],r:[Math.PI/2,0,0]}));let f=(p,m,x,T)=>{for(let d=0;d+1<h.length;d++){let v=h[d],g=h[d+1],b=g-v,w=x*Math.min(1.4,b/3),H=[];for(let E=0;E<=6;E++){let A=E/6;H.push(new K(v+A*b,m-.1-w*4*A*(1-A),p))}a.push(ea(H,T,Wt.rope));for(let E=Math.ceil(v+.6);E<g-.4;E+=1){let A=(E-v)/b,D=m-.1-w*4*A*(1-A);a.push(ye(new Ge(.014,.014,D-r+.02,3),Wt.ropeDk,{p:[E,(D+r-.02)/2,p]}))}}};return f(-.56,l,.2,.034),f(.56,u,.1,.03),a}function Sl(){if(!io("rope_bridge_segment"))return;Jo("rope_bridge_segment").traverse(e=>{e.isMesh&&!e.geometry.attributes.aKitBridge&&e.geometry.setAttribute("aKitBridge",new be(new Float32Array(e.geometry.attributes.position.count),1))})}var kl={"1-1":[[77,80,9,11,3.7]]};function Rl(s){let e=s.map,t=[];for(let i=0;i<e.h;i++){let n=0;for(;n<e.w;){if(!e.isOneWay(n,i)){n++;continue}let r=n;for(;n<e.w&&e.isOneWay(n,i);)n++;t.push({x0:r,x1:n-1,ty:i})}}let o=new Map;for(let i of t){let n=Math.floor((i.x0+i.x1+1)/2/qn),r=o.get(n);r||o.set(n,r=[]),r.push(...Tl(i.x0,i.x1,i.ty,i.x0*7.3+i.ty))}for(let[i,n,r,c,h]of kl[s.def?.id]??[]){let l=Math.floor((i+n)/2/qn),u=o.get(l);if(!u)continue;[[i-.2,r-1.6,.6,1.56],[i+.35,r-.8,.33,1.62]].forEach(([p,m,x,T],d)=>{let v=c+7,g=x*Math.acosh(1+(v-m)/x),b=[],w=40;for(let H=0;H<=w;H++){let E=H/w,A=E<.5?-1:1,D=Math.abs(2*E-1)**1.6,L=A*g*D,z=m+x*(Math.cosh(L/x)-1),I=Math.max(0,z-c+1);b.push(new K(p+L+.18*Math.sin(z*.9+d*2)*Math.min(1,I/3),z,T+.1*(1-D)-Math.min(1.2,I*.15)))}u.push(El(b,H=>.035+.015*Math.abs(2*H-1),d?4866344:4143652));for(let H=3;H<w-2;H++){let E=b[H];if(E.y>c-.2||Ye(h+H,d)<.3)continue;let A=H%2?1:-1,D=.36*(.7+.5*Ye(H,h+d)),L=(Ye(H*1.7,d+3)-.5)*1.22,z=A>0?-.55+L:Math.PI+.55+L,I=Ye(H*3,d)<.35?.82:1;u.push(...Ml(D,D*.34,[E.x+A*.03,E.y-.02,E.z+.04],z,A,I))}});{let p=[],m=i+2.1;for(let x=0;x<=14;x++){let T=x/14,d=r+.1-1.1*Math.min(1,T*1.3),v=Math.max(0,T-.7)/.3;p.push(new K(m+.05*Math.sin(T*5)+.16*Math.sin(v*5.5),d+.16*(1-Math.cos(v*5.5)),1.5))}u.push(ea(p,.035,3813408))}}let a=new Pe;a.name="env-rope-bridges";for(let i of o.values()){let n=er(He(i,!1),.014);for(let c of i)c.dispose();n.computeBoundingSphere();let r=new Ee(n,Ro());r.castShadow=!0,r.receiveShadow=!0,r.matrixAutoUpdate=!1,r.name="env-rope-bridge",a.add(r)}return{group:a,spans:t.length}}var Bs=null;function _l(){if(Bs)return Bs;let s=a=>{let i=new Gt;return[[0,.36],[.3,.02],[.11,.02],[.11,-.34],[-.11,-.34],[-.11,.02],[-.3,.02]].forEach(([r,c],h)=>{let l=r*a,u=(c-.01)*a+.01;h?i.lineTo(l,u):i.moveTo(l,u)}),i.closePath(),i},e=ye(new Yt(s(1.2)),65280,{p:[.01,-.035,-.008]}),t=ye(new Yt(s(1.16)),0,{p:[0,0,-.004]}),o=ye(new xs(s(.92),{depth:.02,bevelEnabled:!0,bevelThickness:.012,bevelSize:.012,bevelSegments:1}),16777215,{p:[0,0,-.02]});return Bs=He([e,t,o],!1),e.dispose(),t.dispose(),o.dispose(),Bs}function Cl(s){let e=new pt({vertexColors:!0});return e.color=s,e.onBeforeCompile=t=>{t.fragmentShader=t.fragmentShader.replace("#include <color_fragment>",`
  // jade inlay at 0.35-0.6 of the old neon (emissive pulse only), set in a dark carved groove
  // (early-b3) a deep jade inlay (#2d6b5e) with its pulse capped at 0.25 of the entity's glow; a pale chisel lip
  diffuseColor.rgb = vColor.r > 0.5 ? vec3(0.026, 0.147, 0.11) + diffuse * 0.1
    : vColor.g > 0.5 ? vec3(0.34, 0.33, 0.28) : vec3(0.02, 0.018, 0.014);`)},e.customProgramCacheKey=()=>"kit-inlay-v3",e}var Ki=new Map;function Al(s){if(Ki.has(s.uuid))return Ki.get(s.uuid);let e=s.index?s.toNonIndexed():s.clone();e.attributes.normal||e.computeVertexNormals(),e.computeBoundingBox();let t=e.boundingBox,o=(t.min.x+t.max.x)/2,a=(t.min.y+t.max.y)/2,i=(t.min.z+t.max.z)/2,n=(t.max.x-t.min.x)/2,r=(t.max.y-t.min.y)/2,c=(t.max.z-t.min.z)/2,h=e.attributes.position,l=e.attributes.color,u=h.count,f=new Float32Array(u*3),p=new Float32Array(u),m=new j(6964518),x=new j(4861722),T=new j(11836016),d=new j(9205078),v=new j(14065980);for(let g=0;g<u;g++){let b=(h.getX(g)-o)/n,w=(h.getY(g)-a)/r,H=(h.getZ(g)-i)/c,E=l?l.getX(g):.5,A=l?l.getY(g):.5,D=[Math.abs(b)>.82,Math.abs(w)>.82,Math.abs(H)>.82].filter(Boolean).length,L,z=1;D>=3?(L=v,z=2):E>.2&&E>A*1.6?L=Ye(b*3+H,w*3)<.5?m:x:L=Ht.copy(T).lerp(d,Ye(Math.round(b*4)+Math.round(H*4)*7,Math.round(w*4))).clone(),f[g*3]=L.r,f[g*3+1]=L.g,f[g*3+2]=L.b,p[g]=z}for(let g of Object.keys(e.attributes))g!=="position"&&g!=="normal"&&e.deleteAttribute(g);return e.setAttribute("color",new be(f,3)),e.setAttribute("aStone",new be(p,1)),e.computeBoundingSphere(),e.userData.persistent=!0,Ki.set(s.uuid,e),e}var Hl=6.15,Xn=5.05;function ht(s,e,t,o,a,i=2){let n=new Ms(s,e,t,i,o),r=n.attributes.position,c=new K,h=[];for(let l=0;l<3;l++)h.push({c:new K((Ye(a,l)<.5?-1:1)*s/2,(Ye(a+1,l)<.65?1:-1)*e/2,(Ye(a+2,l)<.7?1:-1)*t/2),r:.08+.09*Ye(a+3,l)});for(let l=0;l<r.count;l++){c.fromBufferAttribute(r,l);for(let u of h){let f=c.distanceTo(u.c);f<u.r&&c.multiplyScalar(1-(u.r-f)*.6/Math.max(.2,c.length()))}c.x+=(Ye(c.y*7+a,c.z*5)-.5)*.016,c.z+=(Ye(c.y*5+a,c.x*7)-.5)*.016,r.setXYZ(l,c.x,c.y,c.z)}return n.computeVertexNormals(),n}function Jn(s,e,t,o){let a=new Ge(s,e,t,10,1),i=a.attributes.position;for(let n=0;n<i.count;n++){let r=i.getX(n),c=i.getZ(n),h=i.getY(n),l=Math.atan2(c,r),u=1+(Ye(Math.round(l*10)+o,h>0?1:2)-.5)*.08;i.setXYZ(n,r*u,h+(Ye(Math.round(l*10),o)-.5)*.02,c*u)}return a.computeVertexNormals(),a}var zl={base:{stone:[10196096,9407096,10788231],plinth:[7172198,8092784,8750198],moss:3888432,mossLit:5663288,groove:2760213,gold:13935166,band:1,wood:4863011},wet:{stone:[8288362,7630690,8748912],plinth:[5592138,6249810,6775898],moss:2374956,mossLit:3428922,groove:1316114,gold:12095807,band:1,wood:3352348},gilded:{stone:[11573876,10784620,12100218],plinth:[8747620,9405548,9931634],moss:4872750,mossLit:6976568,groove:3810322,gold:15250506,band:2,wood:5913890}},$i=new Map;function Ll(s){if($i.has(s))return $i.get(s);let e=zl[s],t=(l,u,f={})=>ye(l,u,{...f,stone:1}),o=[t(ht(1.95,.42,1.55,.06,11),e.plinth[0],{p:[.02,.21,0],r:[0,.04,0]}),t(ht(1.46,.42,1.22,.06,12),e.plinth[1],{p:[-.01,.62,.01],r:[0,-.05,.01]}),t(ht(1.02,.3,.9,.05,13),e.plinth[2],{p:[.01,.97,0],r:[0,.07,-.01]}),ye(new Se(.2,7,5),e.mossLit,{p:[-.62,.44,.5],s:[1.6,.4,1]}),ye(new Se(.15,7,5),e.moss,{p:[.55,.43,.56],s:[1.8,.36,.8]}),ye(new Se(.14,7,5),e.moss,{p:[.7,.44,-.4],s:[1.3,.4,1.4]}),ye(new Se(.12,6,5),e.mossLit,{p:[-.42,.85,.4],s:[1.5,.4,1]}),ye(new Se(.1,6,4),e.moss,{p:[.35,1.13,.3],s:[1.4,.38,1]}),ye(new Se(.1,6,5),e.moss,{p:[-.72,.3,.62],s:[.7,1.8,.25]})],a=Hl-.62,i=1.12,n=a-i,r=6,c=n/r;for(let l=0;l<r;l++){let u=.31+(Ye(l,4)-.5)*.03;if(o.push(t(Jn(u,u+.012,c-.05,20+l),e.stone[l%3],{p:[0,i+c/2,0],r:[0,Ye(l,9)*3,0],k:.94+Ye(l,6)*.12})),o.push(ye(new Ge(u-.035,u-.035,.07,10),e.groove,{p:[0,i+c-.01,0]})),l===1||l===3||l===5){let f=i+c*.5;o.push(ye(new Ge(u+.006,u+.006,.05,10),e.groove,{p:[0,f+.13,0]})),o.push(ye(new Ge(u+.006,u+.006,.05,10),e.groove,{p:[0,f-.13,0]}));for(let p=0;p<7;p++){let m=-Math.PI/2+(p-3)*.42;o.push(ye(new We(.05,.13,.03),e.groove,{p:[Math.sin(m)*(u+.004),f,Math.cos(m)*(u+.004)],r:[0,m,p%2?.5:-.5]}))}}e.band===2&&l%2===0&&o.push(ye(new Ge(u+.012,u+.012,.045,12),e.gold,{p:[0,i+c-.04,0],stone:2})),i+=c}o.push(ye(new Ge(.328,.328,.06,14),e.gold,{p:[0,a-.42,0],stone:2})),o.push(t(Jn(.42,.32,.26,40),e.stone[0],{p:[0,a+.08,0]})),o.push(ye(new Ge(.4,.39,.06,14),e.gold,{p:[0,a+.23,0],stone:2})),o.push(ye(new Ge(.045,.045,1.45,6),e.wood,{p:[-.62,Xn+.02,0],r:[0,0,Math.PI/2]})),o.push(ye(new Ge(.335,.335,.07,10),2893346,{p:[0,Xn+.02,0]}));let h=er(He(o,!1),.018,2757632);for(let l of o)l.dispose();return h.computeBoundingSphere(),h.userData.persistent=!0,$i.set(s,h),h}var Zn={base:{face:10196096,cap:9407096,foot:7172198,moss:6257210,mossDk:4479020},wet:{face:8288874,cap:7630946,foot:5592138,moss:4086326,mossDk:2900520},gilded:{face:11048826,cap:10259310,foot:8024158,moss:6257210,mossDk:4479020}},qi=new Map;function Pl(s){if(qi.has(s))return qi.get(s);let e=Zn[s]??Zn.base,t=(i,n,r={})=>ye(i,n,{...r,stone:1}),o=[t(ht(1.05,1.3,.28,.06,31,1),e.face,{p:[0,.8,0],r:[0,0,.03]}),t(ht(1.22,.2,.42,.05,32,1),e.foot,{p:[0,.1,0],r:[0,.02,0]}),t(ht(1.2,.15,.4,.04,33,1),e.cap,{p:[.03,1.52,.01],r:[0,-.03,.035]}),ye(new Se(.2,7,5),e.moss,{p:[-.33,1.6,.06],s:[1.5,.42,1.05]}),ye(new Se(.14,7,5),e.mossDk,{p:[.3,1.6,-.06],s:[1.4,.38,1.2]}),ye(new Se(.09,6,4),e.moss,{p:[-.52,1.42,.16],s:[.6,1.6,.3]}),ye(new Se(.12,6,4),e.mossDk,{p:[.48,.24,.18],s:[1.4,.5,.8]})],a=He(o,!1);for(let i of o)i.dispose();return a.computeBoundingSphere(),a.userData.persistent=!0,qi.set(s,a),a}var Xi=new Map,Ji=new Map;function Dl(s){if(Ji.has(s))return Ji.get(s);let e=(a,i,n={})=>ye(a,i,{...n,stone:1}),t=[];for(let a=0;a<s;a++){let i=a+.5,n=Ye(a,s*3.1);t.push(e(ht(.97,.47,1.25,.07,60+a*3+s,1),n<.5?11836020:10849900,{p:[i,-.31,0],r:[0,0,(n-.5)*.03]})),t.push(ye(ht(.99,.13,1.29,.05,90+a,1),5665327,{p:[i,-.07,.01]})),t.push(ye(new Se(.15,7,5),4876844,{p:[i-.25+n*.4,-.12,.6],s:[1.5,.55,.5]})),t.push(ye(new Se(.19,8,5,0,Math.PI*2,Math.PI/2,Math.PI/2),4151850,{p:[i+(a%2?.12:-.1),-.54,.05],s:[1.5,.7,1.8]})),t.push(ye(new Ge(.014,.03,a%2?.34:.22,5),6178352,{p:[i+(a%2?.3:-.28),a%2?-.7:-.64,.3],r:[0,0,a%2?.2:-.16]}))}let o=He(t,!1);for(let a of t)a.dispose();return o.computeBoundingSphere(),o.userData.persistent=!0,Ji.set(s,o),o}function Gl(s){if(Xi.has(s))return Xi.get(s);let e=[],t=(n,r,c,h,l,u,f)=>{let p=Math.hypot(c-n,h-r)+l;e.push(ye(new $e(p,l),f,{p:[(n+c)/2,(r+h)/2,u],r:[0,0,Math.atan2(h-r,c-n)]}))},o=[[-.2,-.08],[.2,-.08],[.2,.08],[-.05,.08],[-.05,-.01],[.08,-.01]],a=[[-.18,.09],[.18,.09],[.18,-.09],[-.1,-.09],[-.1,.03],[.09,.03],[.09,-.03]];for(let n=0;n<s;n++){let r=n+.5,c=-.3,h=n%2?a:o,l=Ye(n,s)<.5?1:-1;for(let u=0;u+1<h.length;u++){let[f,p]=h[u],[m,x]=h[u+1];t(r+f*l,c+p,r+m*l,c+x,.075,.641,0),t(r+f*l,c+p,r+m*l,c+x,.022,.646,16711680)}}let i=He(e,!1);for(let n of e)n.dispose();return i.userData.persistent=!0,Xi.set(s,i),i}var Zi=null;function Fl(){if(Zi)return Zi;let s=new pt({vertexColors:!0});return s.onBeforeCompile=e=>{e.fragmentShader=e.fragmentShader.replace("#include <color_fragment>",`
  diffuseColor.rgb = vColor.r > 0.5 ? vec3(0.176, 0.42, 0.37) * 0.55 + vec3(0.08, 0.3, 0.22) * 0.25 : vec3(0.075, 0.13, 0.12) * 0.55;`)},s.customProgramCacheKey=()=>"kit-rune-v1",Zi=s}var Qn={base:{a:9407096,b:10196096,c:8354668,dk:6118224},wet:{a:7762018,b:8551532,c:6972760,dk:4867903},gilded:{a:10784620,b:11573876,c:9403486,dk:6969924}},Qi=new Map;function Bl(s){if(Qi.has(s))return Qi.get(s);let e=Qn[s]??Qn.base,t=6257210,o=4544812,a=1709586,i=723978,n=(h,l,u={})=>ye(h,l,{...u,stone:1}),r=[n(ht(1.14,.78,.86,.06,51,1),e.a,{p:[0,.62,-.02],r:[0,0,.02]}),n(ht(.96,.5,.8,.06,52,1),e.b,{p:[0,1.1,.04],r:[0,0,-.03]}),n(ht(1.18,.2,.46,.05,53,1),e.c,{p:[0,1.33,.26],r:[.14,0,.02]}),n(ht(.84,.2,.38,.04,54,1),e.dk,{p:[0,.85,.32]}),n(ht(.34,.52,.44,.05,55,1),e.c,{p:[-.68,.64,.04],r:[0,0,.1]}),n(ht(.34,.52,.44,.05,56,1),e.c,{p:[.68,.64,.04],r:[0,0,-.1]}),n(ht(.4,.34,.46,.05,57,1),e.dk,{p:[-.72,.17,.2],r:[0,.1,0]}),n(ht(.4,.34,.46,.05,58,1),e.dk,{p:[.72,.17,.2],r:[0,-.1,0]}),ye(new We(.3,.19,.08),i,{p:[-.24,1.13,.43],r:[0,0,-.12]}),ye(new We(.3,.19,.08),i,{p:[.24,1.13,.43],r:[0,0,.12]}),ye(new We(.09,.2,.08),13221276,{p:[-.28,.98,.47]}),ye(new We(.09,.2,.08),13221276,{p:[.28,.98,.47]}),ye(new We(1,.035,.03),a,{p:[0,.76,.415]}),ye(new We(1,.035,.03),a,{p:[0,.46,.415]}),ye(new Se(.22,6,4),t,{p:[-.26,1.36,.02],s:[1.5,.45,1.2]}),ye(new Se(.17,6,4),o,{p:[.3,1.36,-.16],s:[1.5,.5,1.3]}),ye(new Se(.13,6,4),t,{p:[-.7,.92,0],s:[1.3,.45,1.3]}),ye(new Se(.1,6,4),o,{p:[.52,1.02,.3],s:[.7,1.5,.3]})];for(let h=0;h<6;h++){let l=-.4+h*.16;r.push(ye(new We(.035,.18,.03),a,{p:[l,.61,.415],r:[0,0,h%2?.45:-.45]}))}let c=He(r,!1);for(let h of r)h.dispose();return c.computeVertexNormals(),c.computeBoundingSphere(),c.userData.persistent=!0,Qi.set(s,c),c}var ko=null;function Wl(){if(ko)return ko;let s=[],e=(t,o,a,i)=>{let n=ye(t,16777215,i),r=n.attributes.position.count,c=new Float32Array(r*2),h=t.attributes?.uv;for(let l=0;l<r;l++)c[l*2]=o,c[l*2+1]=a;if(n.setAttribute("aCard",new be(c,2)),o){let l=new Float32Array(r*2),u=n.attributes.position;for(let f=0;f<r;f++)l[f*2]=(u.getX(f)-i.p[0])/i.s[0]+.5,l[f*2+1]=(u.getY(f)-i.p[1])/i.s[1]+.5;n.setAttribute("uv",new be(l,2))}else n.setAttribute("uv",new be(new Float32Array(r*2),2));s.push(n)};e(new We(.17,.08,.04),0,1,{p:[-.24,1.13,.465],r:[0,0,-.12]}),e(new We(.17,.08,.04),0,1,{p:[.24,1.13,.465],r:[0,0,.12]}),e(new We(.06,.14,.02),0,.45,{p:[0,.61,.425]}),e(new $e(1,1),1,1,{p:[-.24,1.13,.5],s:[.62,.42,1]}),e(new $e(1,1),1,1,{p:[.24,1.13,.5],s:[.62,.42,1]}),ko=He(s,!1);for(let t of s)t.dispose();return ko.computeBoundingSphere(),ko.userData.persistent=!0,ko}function Nl(s){return new Ce({uniforms:{uCol:{value:s}},vertexShader:`attribute vec2 aCard; varying vec2 vC; varying vec2 vUv2;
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
      }`,transparent:!0,depthWrite:!1,blending:xt})}function tr({scene:s,level:e}){Sl();let t=Rl(e);t.spans&&s.add(t.group);let o=e.def?.id==="1-3"?"wet":e.def?.id==="1-4"?"gilded":"base",a=new WeakSet,i=()=>{let n=0;return s.traverse(r=>{if(!r.isMesh||a.has(r))return;if(r.geometry?.attributes?.aKitBridge){r.visible=!1,a.add(r),n++;return}let c=r.material?.userData?.stoneVariant;if(c==="tablet"){a.add(r),r.geometry=Pl(o),r.material=Ro();for(let f of r.children)f.userData.isOutline&&(f.geometry=r.geometry);let l=r.parent,u=l?.children.find(f=>f.isMesh&&f!==r&&f.material?.isMeshBasicMaterial);if(u&&!u.userData.kitCarved){let f=new Ee(_l(),Cl(u.material.color));f.position.copy(u.position),f.position.z=.156,f.rotation.copy(u.rotation),f.userData.noOutline=!0,f.name="kit-carved-arrow",l.add(f),u.visible=!1,u.userData.kitCarved=!0,n++}return}if(c==="slab"){a.add(r);for(let l of r.parent?.children??[])if(l.isMesh&&l.material?.isMeshBasicMaterial&&!l.userData.kitRune){l.geometry.computeBoundingBox();let u=l.geometry.boundingBox,f=Math.round(u.max.x-u.min.x+.5);if(f>0&&(l.geometry=Gl(f),l.material=Fl()),f>0&&!r.userData.kitPlat){r.userData.kitPlat=!0,r.geometry=Dl(f),r.material=Ro();for(let p of r.children)p.userData.isOutline&&(p.geometry=r.geometry)}else l.material.color.set(G.glyphGlow).multiplyScalar(.36).add(Ht.set(725519));l.userData.kitRune=!0}return}if(!r.userData.kitGuard&&r.children.length>=2){let l=r.children.filter(p=>p.isMesh&&p.material?.isMeshBasicMaterial),u=l.find(p=>p.material.color.getHex()===1314314&&p.visible===!1),f=l.find(p=>p!==u);if(u&&f){a.add(r),r.userData.kitGuard=!0,r.geometry=Bl(o),r.material=Ro();for(let p of r.children)p.userData.isOutline&&(p.geometry=r.geometry);f.geometry=Wl(),f.material=Nl(f.material.color),f.renderOrder=3,n++;return}}if((r.material?.customProgramCacheKey?.()??"").startsWith("liana-rope")&&!r.material.userData.kitHemp){let l=r.material,u=l.onBeforeCompile,f=l.customProgramCacheKey;l.onBeforeCompile=(p,m)=>{u.call(l,p,m);let x=p.uniforms.uRopeCol?.value;x&&(x[0].set(8019258),x[1].set(9071170),x[2].set(7032367))},l.customProgramCacheKey=()=>f.call(l)+"-hemp",l.userData.kitHemp=!0,l.needsUpdate=!0,a.add(r),n++;return}if(r.name==="Relic"&&r.parent?.name==="relic_block"&&!r.userData.kitRelic){r.geometry=Al(r.geometry),r.material=Ro(),r.userData.kitRelic=!0,a.add(r),n++;return}if(r.geometry?.parameters?.width===3&&r.geometry.parameters.height===22&&r.material?.blending===xt){a.add(r);let l=r.parent?.children.find(u=>u.isMesh&&u.material?.vertexColors&&u.geometry?.userData?.persistent&&!u.userData.kitTotem);if(l){let u=Ll(o);l.geometry=u,l.material=Ro();for(let f of l.children)f.userData.isOutline&&(f.visible=!1);l.userData.kitTotem=!0,n++}}}),n};return{group:t.spans?t.group:null,pass:i,dispose(){t.spans&&(s.remove(t.group),t.group.traverse(n=>n.geometry?.dispose()))}}}var ta=`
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
#endif`,ar={uMSeed:{value:0}},Ol={camp:17.3,"1-2":29.1,"1-3":41.7,"1-4":53.9};function nr(s){ar.uMSeed.value=Ol[s]??0}var rr=()=>({uMSeed:ar.uMSeed,uMStoneCool:{value:new j(7306874)},uMStoneWarm:{value:new j(8748910)},uMStoneDark:{value:new j(5463639)},uMStoneSlate:{value:new j(6714223)},uMJoint:{value:new j(2760213)},uMMossDk:{value:new j(2771502)},uMMossLit:{value:new j(5470778)},uMRoot:{value:new j(4143665)},uMAlgae:{value:new j(2046502)},uMLichen:{value:new j(12171412)}});var lr=`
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
}`,Ul=`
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
}`,Vl=`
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
}`,Il=`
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
}`,jl=`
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
}`,Yl=`
varying vec2 vUv;
#include <fog_pars_vertex>
void main() {
  vUv = uv * 2.0 - 1.0;
  vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
  gl_Position = projectionMatrix * mvPosition;
  #include <fog_vertex>
}`,Kl=`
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
}`;function $l(s){return function(){s|=0,s=s+1831565813|0;let e=Math.imul(s^s>>>15,1|s);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}function ql(s,e,t){let i=[],n=[],r=[];for(let h=0;h<=48;h++){let l=h/48,u=l*1.03;for(let f=0;f<=12;f++){let p=f/12,m=2*p-1,x=m*.5*s*(1+.14*u),T=-u*e,d=t*Math.sqrt(u)+.18*s*.5*(1-m*m)*(.4+.6*Math.min(1,u*3));i.push(x,T,d),n.push(p,1-l)}}for(let h=0;h<48;h++)for(let l=0;l<12;l++){let u=h*13+l,f=u+1,p=u+12+1,m=p+1;r.push(u,p,f,f,p,m)}let c=new Oe;return c.setAttribute("position",new _e(i,3)),c.setAttribute("uv",new _e(n,2)),c.setIndex(r),c.computeVertexNormals(),c}function cr({width:s=2.2,height:e=8,position:t=new K,facing:o=new K(0,0,1),seed:a=1,foamDetail:i=2}={}){let n=$l(a*7919+3),r=new Pe;r.name="waterfall",r.position.copy(t);let c=o.clone();c.y=0,c.lengthSq()<1e-6&&c.set(0,0,1),c.normalize(),r.quaternion.setFromUnitVectors(new K(0,0,1),c);let h=Math.min(1.2,.18*e+.2),l={value:0},u=()=>dt.clone(Kt.fog),f=new Ce({name:"PetalwindWaterfall",uniforms:{...u(),uTime:l,uSize:{value:new ze(s,e)},uCyan:{value:new j(G.waterMid).lerp(new j(G.waterShallow),.35)},uDeep:{value:new j(G.waterDeep).lerp(new j(G.waterMid),.35)},uShallow:{value:new j(G.waterShallow)},uWhite:{value:new j(G.waterFoam)}},vertexShader:Ul,fragmentShader:Vl,side:Xe,fog:!0}),p=new Ee(ql(s,e,h),f);p.name="waterfallRibbon",r.add(p);let m=[],x=Math.max(4,Math.round(s/.38));for(let U=0;U<x;U++){let re=x===1?.5:U/(x-1),ne=(re-.5)*s*.98,_=.26+.1*n()+.08*(1-Math.abs(re-.5)*2);m.push({p:[ne,.02+.05*n(),.12+.08*n()],s:[_*1.15,_*.8,_],anim:[n()*6.28,2+n()*1.5,0,0]})}let T=h+.05,d=Math.max(7,Math.round(s*4.5));for(let U=0;U<d;U++){let re=U/d*Math.PI*2+n()*.5,ne=(.35+.35*n())*s*.55,_=(.34+.3*n())*Math.min(1.4,.55+s*.25);m.push({p:[Math.cos(re)*ne*1.2,-e+.05+.1*n(),T+Math.sin(re)*ne*.6],s:[_,_*.9,_],anim:[n()*6.28,1.6+n()*1.4,1,1]})}m.push({p:[0,-e+.1,T],s:[s*.38,s*.3,s*.32],anim:[0,1.8,1,.6]});let v=Math.max(5,Math.round(s*3));for(let U=0;U<v;U++){let re=(.22+.2*n())*Math.min(1.4,.55+s*.25);m.push({p:[(n()-.5)*s*.9,-e+.25,T+(n()-.3)*.5],s:[re,re,re],anim:[U/v+n()*.1,.45+n()*.25,2,.9+n()*.8]})}let g=new Ka(1,i),b=new Float32Array(m.length*4);m.forEach((U,re)=>b.set(U.anim,re*4)),g.setAttribute("aAnim",new gs(b,4));let w=new Ce({name:"PetalwindFoamPuffs",uniforms:{...u(),uTime:l,uSunDirView:Ae.uSunDirView,uLit:{value:new j(G.waterFoam)},uShade:{value:new j(G.cloudShade).lerp(new j(G.waterShallow),.35)},uRimCol:{value:new j(G.cloudRim)}},vertexShader:Il,fragmentShader:jl,fog:!0}),H=new et(g,w,m.length);H.name="waterfallFoam";let E=new je,A=new Ze;m.forEach((U,re)=>{E.compose(new K(...U.p),A,new K(...U.s)),H.setMatrixAt(re,E)}),H.instanceMatrix.needsUpdate=!0,H.computeBoundingSphere(),H.boundingSphere.radius+=2.5,r.add(H);let D=s*1.25+.6,L=new $e(D*2,D*2);L.rotateX(-Math.PI/2);let z=new Ce({name:"PetalwindSplash",uniforms:{...u(),uTime:l,uFoam:{value:new j(G.waterFoam)},uTint:{value:new j(G.caustic)}},vertexShader:Yl,fragmentShader:Kl,fog:!0,polygonOffset:!0,polygonOffsetFactor:-2,polygonOffsetUnits:-4}),I=new Ee(L,z);return I.name="waterfallSplash",I.position.set(0,-e+.1,T),r.add(I),{group:r,update(U){l.value=U}}}var hr=["fog_pars_vertex","fog_vertex","fog_pars_fragment","fog_fragment"],_o=null;function ur(s={}){let e=s.waterY??-3.2,t=(s.sun??mt).clone().normalize();if(!_o){_o={};for(let a of hr)_o[a]=kt[a]}let o=`
#define JF_BASE_Y ${e.toFixed(3)}
#define JF_FALL ${(s.falloff??.075).toFixed(4)}
#define JF_TOP ${(s.top??.5).toFixed(3)}
#define JF_MAX ${(s.max??.93).toFixed(3)}
#define JF_WARM ${(s.warm??.85).toFixed(3)}
#define JF_SUN vec3(${t.x.toFixed(4)}, ${t.y.toFixed(4)}, ${t.z.toFixed(4)})
#define JF_WARM_COL ${Bi(Fi(s.warmCol??ke.fogWarm))}
#define JF_MID_COL ${Bi(Fi(s.midCol??ke.fogMid))}
#define JF_COOL_NEAR ${(s.coolRange?.[0]??45).toFixed(1)}
#define JF_COOL_FAR ${(s.coolRange?.[1]??150).toFixed(1)}
`;return kt.fog_pars_vertex=`
#ifdef USE_FOG
  varying float vFogDepth;
  varying vec3 vFogWorld;
#endif`,kt.fog_vertex=`
#ifdef USE_FOG
  vFogDepth = - mvPosition.z;
  vFogWorld = transpose(mat3(viewMatrix)) * (mvPosition.xyz - viewMatrix[3].xyz);
#endif`,kt.fog_pars_fragment=`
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
#endif`,kt.fog_fragment=`
#ifdef USE_FOG
  gl_FragColor.rgb = mix(gl_FragColor.rgb, jfColor(vFogWorld), jfAmount(vFogWorld, vFogDepth));
#endif`,{uninstall:oa}}function oa(){if(_o){for(let s of hr)kt[s]=_o[s];_o=null}}var Xl=`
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
}`,Jl=`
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
}`;function fr(s={}){let e=i=>new j(i),t=dt.merge([Kt.fog,{uZenith:{value:e(ke.skyZenith)},uMid:{value:e(ke.skyMid)},uHorizon:{value:e(ke.skyHorizon)},uWarm:{value:e(ke.skyWarm)},uWarmHi:{value:e(ke.skyWarmHi)},uCoolLo:{value:e(ke.skyCoolLo)},uCoolHi:{value:e(ke.skyCoolHi)},uSunCore:{value:e(ke.sunCore)},uSunGlow:{value:e(ke.sunGlow)},uCloudLit:{value:e(ke.cloudLit)},uCloudShade:{value:e(ke.cloudShade)},uSun:{value:(s.sun??mt).clone()},uClouds:{value:s.clouds??1},uRidge:{value:s.ridge??1},uSunCone:{value:0}}]);t.uTime=Ae.uTime;let o=new Ce({name:"JungleSky",uniforms:t,vertexShader:Xl,fragmentShader:Jl,side:yo,depthWrite:!1,fog:!0}),a=new Ee(new Se(500,40,20),o);return a.name="env-sky",a.renderOrder=1e3,a.frustumCulled=!1,a.matrixAutoUpdate=!1,{mesh:a,uniforms:t,dispose(){a.geometry.dispose(),o.dispose()}}}var Ws=20,sa=20,Ns=8,Zl=`
varying vec3 vWPos;
#include <fog_pars_vertex>
void main() {
  vec4 world = modelMatrix * vec4(position, 1.0);
  vWPos = world.xyz;
  vec4 mvPosition = viewMatrix * world;
  gl_Position = projectionMatrix * mvPosition;
  #include <fog_vertex>
}`,Ql=`
#define MAX_BOX ${Ws}
#define MAX_CIRC ${sa}
#define MAX_POOLS ${Ns}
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
}`;function pr(s={}){let e=s.waterY??-3.2,t=s.zNear??6,o=s.zFar??-560,a=s.width??1200,i=new $e(a,t-o,4,8);i.rotateX(-Math.PI/2),i.translate(0,0,(t+o)/2);let n=w=>new j(w),r=[],c=[];for(let w=0;w<Ws;w++)r.push(new St(1e5,1e5,1e5,1e5));for(let w=0;w<sa;w++)c.push(new St(1e5,1e5,.1,0));let h=dt.merge([Kt.fog,{uBoxes:{value:[]},uCircs:{value:[]},uNBox:{value:0},uNCirc:{value:0},uPools:{value:[]},uNPools:{value:0},uDeep:{value:n(ke.waterDeep)},uMid:{value:n(ke.waterMid)},uShallow:{value:n(ke.waterShallow)},uReflCanopy:{value:n(ke.waterReflCanopy)},uReflMist:{value:n(ke.waterReflMist)},uFoam:{value:n(ke.foam)},uSunGlow:{value:n(ke.sunGlow)},uSunCore:{value:n(ke.sunCore)},uWarmSky:{value:n(14673586)},uSun:{value:mt.clone()},uDetail:{value:s.tier==="low"?.6:1},uLowMist:{value:s.lowMist??.3},uMistCool:{value:n(ke.waterMist??ke.mistCool)},uMistWarm:{value:n(14281924)},uBoxR:{value:[]}}]);h.uTime=Ae.uTime,h.uBoxes.value=r;let l=new Array(Ws).fill(.3);h.uBoxR.value=l,h.uCircs.value=c;let u=[];for(let w=0;w<Ns;w++)u.push(new St(1e5,1e5,1,0));h.uPools.value=u;let f=[],p=new Ce({name:"JungleWater",uniforms:h,vertexShader:Zl,fragmentShader:Ql,fog:!0,defines:s.tier==="low"?{WATER_LITE:1}:{}}),m=new Ee(i,p);m.name="env-water",m.position.y=e,m.frustumCulled=!1;let x=[],T=[],d=s.tier==="low"?10:Ws,v=s.tier==="low"?10:sa,g=NaN,b={mesh:m,material:p,addShoreBox(w,H,E,A,D=.3){x.push({x0:w,z0:H,x1:E,z1:A,r:D,cx:(w+E)/2}),g=NaN},addShoreCircle(w,H,E,A=0){T.push({x:w,z:H,r:E,kind:A,cx:w}),g=NaN},setPools(w){f=w.slice(),g=NaN},visiblePools:[],update(w){if(m.position.x=Math.round(w/4)*4,Math.abs(w-g)<1)return;g=w;let H=f.filter(z=>Math.abs(z.x-w)<40+Math.max(0,-z.z)*.75).sort((z,I)=>Math.abs(z.x-w)-Math.abs(I.x-w)).slice(0,Ns);for(let z=0;z<Ns;z++){let I=H[z];I?u[z].set(I.x,I.z,I.w,I.i):u[z].set(1e5,1e5,1,0)}h.uNPools.value=H.length,b.visiblePools=H;let E=(z,I,U)=>I>w-26-Math.max(0,-U)*.75&&z<w+26+Math.max(0,-U)*.75,A=(z,I)=>Math.abs(z.cx-w)-Math.abs(I.cx-w),D=x.filter(z=>E(z.x0,z.x1,z.z1)).sort(A).slice(0,d);D.forEach((z,I)=>{r[I].set(z.x0,z.z0,z.x1,z.z1),l[I]=z.r}),h.uNBox.value=D.length;let L=T.filter(z=>E(z.x-z.r,z.x+z.r,z.z)).sort(A).slice(0,v);L.forEach((z,I)=>c[I].set(z.x,z.z,z.r,z.kind)),h.uNCirc.value=L.length},dispose(){i.dispose(),p.dispose()}};return b}var Rt=s=>new j(s);function Us(s,e){let t=s.attributes.position,o=new Float32Array(t.count*3),a=new j;for(let i=0;i<t.count;i++)e(t.getX(i),t.getY(i),t.getZ(i),a),o[i*3]=a.r,o[i*3+1]=a.g,o[i*3+2]=a.b;return s.setAttribute("color",new be(o,3)),s}function ec(){let t=[0,.02,0],o=[],a=[],i=[];for(let u=0;u<=18;u++){let f=.225+u/18*(Math.PI*2-.45);a.push([Math.cos(f)*.62,.015,Math.sin(f)*.62]),i.push([Math.cos(f),.05+.02*Math.sin(f*5),Math.sin(f)])}for(let u of a)t.push(...u);for(let u of i)t.push(...u);let n=19;for(let u=0;u<18;u++){o.push(0,1+u+1,1+u);let f=1+u,p=1+u+1,m=1+n+u,x=1+n+u+1;o.push(f,p,m,p,x,m)}let r=new Oe;r.setAttribute("position",new _e(t,3)),r.setIndex(o),r.computeVertexNormals();let c=Rt(1325602),h=Rt(2841134),l=Rt(5603124);return Us(r.toNonIndexed(),(u,f,p,m)=>{let x=Math.hypot(u,p),T=Math.atan2(p,u),d=Math.pow(Math.abs(Math.cos(T*4.5)),12);m.copy(h).lerp(l,Math.min(1,x*.8)).lerp(c,d*.35+(x<.1?.5:0))})}function tc(){let s=[],e=new Se(.2,6,4,0,Math.PI*2,0,Math.PI/2);e.scale(.55,1.5,1),e.translate(0,0,.12);for(let r=0;r<2;r++){let c=r?6:8;for(let h=0;h<c;h++){let l=e.clone();l.rotateX(r?-.35:-.9),l.rotateY(h/c*Math.PI*2+r*.3),r&&l.scale(.8,.9,.8),s.push(l.toNonIndexed())}}let t=new Se(.07,6,4);t.translate(0,.08,0),s.push(t.toNonIndexed());for(let r of s)for(let c of Object.keys(r.attributes))c!=="position"&&c!=="normal"&&r.deleteAttribute(c);let o=He(s,!1),a=Rt(G.flowerMagenta),i=Rt(G.flowerWhite),n=Rt(G.flowerYellow);return Us(o,(r,c,h,l)=>{Math.hypot(r,h)<.075&&c>.04?l.copy(n):l.copy(i).lerp(a,we.clamp(c/.3,0,1)*.85)})}function oc(){let s=new Gt;s.moveTo(0,0),s.bezierCurveTo(.25,.22,.7,.2,1,0),s.bezierCurveTo(.7,-.2,.25,-.22,0,0);let e=new Yt(s,5);return e.rotateX(-Math.PI/2),e.translate(-.5,.01,0),e.computeVertexNormals(),Us(e.toNonIndexed(),(t,o,a,i)=>i.setRGB(1,1,1).multiplyScalar(.85+.15*(t+.5)))}function sc(){let s=[],e=to(5);for(let n=0;n<9;n++){let r=1.1+e()*1.3,c=.07+e()*.04,h=new $e(c,r,1,4);h.translate(0,r/2,0);let l=h.attributes.position,u=(e()-.3)*.5;for(let f=0;f<l.count;f++){let p=l.getY(f)/r;l.setX(f,l.getX(f)*(1-p*.9)+u*p*p*r*.5)}h.rotateY(e()*Math.PI),h.translate((e()-.5)*.5,0,(e()-.5)*.4),h.computeVertexNormals(),s.push(h.toNonIndexed())}for(let n of s)for(let r of Object.keys(n.attributes))r!=="position"&&r!=="normal"&&n.deleteAttribute(r);let t=He(s,!1),o=Rt(1853994),a=Rt(5016116),i=Rt(13157482);return Us(t,(n,r,c,h)=>{let l=Math.min(1,r/2.2);h.copy(o).lerp(a,Math.min(1,l*2)).lerp(i,Math.max(0,l-.55)*1.6)})}function Os(s,{amp:e=.05,drift:t=0}={}){let o=De(s),a=o.onBeforeCompile;o.onBeforeCompile=n=>{a(n),n.uniforms.uTime=Ae.uTime,n.vertexShader=n.vertexShader.replace("#include <common>",`#include <common>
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
gl_Position = projectionMatrix * mvPosition;`)};let i=o.customProgramCacheKey();return o.customProgramCacheKey=()=>`${i}-sway-${e}-${t}`,o}function dr(s){let e=s.waterY??-3.2,t=s.tier??"high",o=to(s.seed??11),a=new Pe;a.name="env-water-dressing";let i=t==="low"?.45:t==="med"?.75:1,n=new je,r=new Ze,c=new ft,h=new K,l=new K,u=(E,A,D=.4)=>s.boxes.some(L=>E>L.x0-D&&E<L.x1+D&&A>L.z0-D&&A<L.z1+D)||s.circles.some(L=>Math.hypot(E-L.x,A-L.z)<L.r+D+(L.kind?2.5:0)),f=[],p=[],m=Math.round((s.xMax-s.xMin)/9*i),x=[...s.boxes.map(E=>({x:E.x0+o()*(E.x1-E.x0),z:E.z0-1.2-o()*1.5})),...s.circles.filter(E=>!E.kind).map(E=>({x:E.x+(o()-.5)*E.r*2,z:E.z+E.r+.8}))];for(let E=0;E<m;E++){let A=x.length&&o()<.7?x[Math.floor(o()*x.length)]:null,D=A?A.x:s.xMin+o()*(s.xMax-s.xMin),L=A?A.z:-4-Math.pow(o(),1.4)*26,z=3+Math.floor(o()*9);for(let I=0;I<z;I++){let U=D+(o()-.5)*3.2,re=L+(o()-.5)*2.2;if(u(U,re))continue;let ne=.28+Math.pow(o(),2)*.55;f.push({x:U,z:re,s:ne,ry:o()*Math.PI*2}),o()<.12&&p.push({x:U+.05,z:re,s:.8+o()*.5})}}let T=new et(ec(),Os({vertexColors:!0,rim:.12,sheen:.18,spec:.1},{amp:0,drift:.02}),f.length),d=[16777215,14213320,12108968,13215114,10464908].map(Rt);if(f.forEach((E,A)=>{c.set((o()-.5)*.06,E.ry,(o()-.5)*.06),r.setFromEuler(c),n.compose(l.set(E.x,e+.01+A*4e-4,E.z),r,h.set(E.s,E.s,E.s)),T.setMatrixAt(A,n),T.setColorAt(A,d[o()<.5?0:1+Math.floor(o()*4)])}),T.receiveShadow=!0,a.add(T),p.length){let E=new et(tc(),Os({vertexColors:!0,rim:.7,sheen:.1,emissive:3803680,emissiveIntensity:.25},{amp:0,drift:.02}),p.length);p.forEach((A,D)=>{c.set(0,o()*6.28,0),r.setFromEuler(c),n.compose(l.set(A.x,e+.03,A.z),r,h.setScalar(A.s)),E.setMatrixAt(D,n)}),a.add(E)}let v=Math.round((s.xMax-s.xMin)*1.4*i),g=[14263361,12083502,10274122,7313978,14729312].map(Rt),b=new et(oc(),Os({vertexColors:!0,rim:.3,sheen:.2},{amp:0,drift:.35}),v),w=0;for(let E=0;E<v;E++){let A=s.xMin+o()*(s.xMax-s.xMin),D=-3.2-Math.pow(o(),1.2)*30;if(u(A,D,.2))continue;c.set(0,o()*Math.PI*2,0),r.setFromEuler(c);let L=.18+o()*.22;n.compose(l.set(A,e+.012,D),r,h.set(L,L,L)),b.setMatrixAt(w,n),b.setColorAt(w,g[Math.floor(o()*g.length)]),w++}b.count=w,a.add(b);let H=[];for(let E of s.boxes){let A=Math.max(1,Math.round((E.x1-E.x0)*.5*i));for(let D=0;D<A;D++)o()<.8&&H.push({x:E.x0+o()*(E.x1-E.x0),z:E.z0-.35-o()*.7,s:.6+o()*.6})}for(let E of s.circles){if(E.kind)continue;let A=Math.round(2*i+o()*2);for(let D=0;D<A;D++){let L=o()*Math.PI*2;H.push({x:E.x+Math.cos(L)*(E.r+.3),z:E.z+Math.sin(L)*(E.r+.3),s:.7+o()*.7})}}if(H.length&&s.reeds!==!1){let E=new et(sc(),Os({vertexColors:!0,rim:.6,sheen:.15,side:Xe},{amp:.04,drift:0}),H.length);H.forEach((A,D)=>{c.set(0,o()*6.28,0),r.setFromEuler(c),n.compose(l.set(A.x,e-.1,A.z),r,h.set(A.s,A.s*(.8+o()*.5),A.s)),E.setMatrixAt(D,n)}),E.castShadow=!1,a.add(E)}return{group:a,counts:{pads:f.length,lotus:p.length,leaves:w,reeds:H.length},dispose(){a.traverse(E=>{E.isMesh&&(E.geometry.dispose(),E.material.dispose())})}}}var Vs=8,ic=`
varying vec3 vWPos;
void main() {
  vec4 w = modelMatrix * vec4(position, 1.0);
  vWPos = w.xyz;
  gl_Position = projectionMatrix * viewMatrix * w;
}`,ac=`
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
}`,nc=[{z:-34,h:8,d:.12,sc:1.1,dr:.006,tiers:["high"]},{z:-48,h:13,d:.18,sc:.9,dr:-.005,tiers:["low","med","high"]},{z:-76,h:20,d:.27,sc:.7,dr:.004,tiers:["med","high"]},{z:-112,h:30,d:.38,sc:.5,dr:-.003,tiers:["low","med","high"]}],rc=[];function mr(s={}){let e=s.waterY??-3.2,t=s.tier??"high",o=s.camZ??17,a=Math.max(1.6,s.aspect??1.78),i=new Pe;i.name="env-mist";let n=[],r=u=>new j(u),c=[];for(let u=0;u<Vs;u++)c.push(new St(1e5,0,1,0));let h={value:0},l=(u,f,p)=>{if(!u.tiers.includes(t))return;let x=(o-u.z)*.3*a*2.4+40,T=e-(p?.15:.6),d=e+u.h,v=new $e(x,d-T,1,1);v.translate(0,(d+T)/2,0);let g={uTime:Ae.uTime,uDensity:{value:u.d*(s.density??1)},uBaseY:{value:T},uTopY:{value:d},uWater:{value:e},uSeed:{value:f*17.3+(p?5.1:0)},uDrift:{value:u.dr},uScale:{value:u.sc},uBand:{value:p?1:0},uCool:{value:r(ke.mistCool)},uWarm:{value:r(ke.mistWarm)},uSun:{value:mt.clone()},uPools:{value:c},uNPools:h},b=new Ce({name:p?"JungleMistBand":"JungleMist",uniforms:g,vertexShader:ic,fragmentShader:ac,transparent:!0,depthWrite:!1,fog:!1}),w=new Ee(v,b);w.position.z=u.z,w.frustumCulled=!1,w.renderOrder=2,w.userData.z=u.z,w.name=p?"env-mist-band":"env-mist-sheet",i.add(w),n.push(w)};return nc.forEach((u,f)=>l(u,f,!1)),rc.forEach((u,f)=>l(u,f,!0)),{group:i,sheets:n,setPools(u){let f=Math.min(Vs,u.length);for(let p=0;p<Vs;p++)p<f?c[p].set(u[p].x,u[p].z,u[p].w,u[p].i):c[p].set(1e5,0,1,0);h.value=f},update(u){for(let f of n)f.position.x=u},dispose(){for(let u of n)u.geometry.dispose(),u.material.dispose()}}}var lc=`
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
}`,uc=`
uniform vec3 uColor;
varying float vA;
void main() {
  if (vA < 0.01) discard;
  vec2 c = gl_PointCoord - 0.5;
  float r = length(c);
  float a = smoothstep(0.5, 0.0, r);
  a = a * a * vA;
  gl_FragColor = vec4(uColor * a * 1.5, 1.0);
}`;function gr(s){let e=s.tier??"high",t=s.waterY??-3.2,o=s.topY??24,a=to(s.seed??7),i=[],n=()=>.33+a()*.2,r=30,c=s.heroZ??-37,h=(s.gaps??[]).slice().sort((A,D)=>A.x-D.x),l=[];for(let A=s.xMin;A<s.xMax;A+=r){let D=h.filter(L=>L.x>=A&&L.x<A+r).sort((L,z)=>(z.w??3)-(L.w??3));if(D.length){let L=D[0];i.push({x:L.x,z:c-a()*4,w:Math.min(3.6,Math.max(2.2,(L.w??3)*.7)),tilt:n(),inten:L.i??1,seed:a(),hero:!0}),l.push(L.x);let z=D.find(I=>Math.abs(I.x-L.x)>r*.45);z&&a()<.35&&(i.push({x:z.x,z:c-2-a()*4,w:Math.min(2.8,Math.max(1.8,(z.w??3)*.5)),tilt:n(),inten:.6,seed:a(),hero:!0}),l.push(z.x))}else{let L=A+r*(.3+a()*.4);i.push({x:L,z:c-a()*4,w:2.4+a()*1.2,tilt:n(),inten:.8,seed:a(),hero:!0}),l.push(L)}}for(let A=s.xMin-10;A<s.xMax+10;A+=14+a()*10)l.some(D=>Math.abs(D-A)<9)||i.push({x:A,z:-33-a()*10,w:.8+a()*1.4,tilt:n(),inten:.12+a()*.14,seed:a(),hero:!1});let u=s.avoid??[];if(e!=="low")for(let A=s.xMin-20;A<s.xMax+20;A+=40+a()*24){let D=3+a()*3,L=n(),z=-46-a()*20,I=.16+a()*.12,U=a(),re=A+(o-t)*Math.tan(L)+D*1.5;u.some(ne=>re>ne.x0&&A-D<ne.x1)||i.push({x:A,z,w:D,tilt:L,inten:I,seed:U,hero:!1})}for(let A of s.landmarks??[]){let D=n(),L=o+14,z=A.y??t+12;i.push({x:A.x-(L-z)*Math.tan(D),z:A.z+4,w:A.w??12,tilt:D,inten:.9,seed:a(),hero:!0,far:!0,top:L,bottom:z-6})}let f=[],p=[],m=[],x=[],T=(A,D,L)=>[A*Math.cos(L)-D*Math.sin(L),A*Math.sin(L)+D*Math.cos(L)],d=[];for(let A of i){let D=A.top??o+(a()-.5)*4,L=A.bottom??t-.2,z=(D-L)/Math.cos(A.tilt),I=A.w*.45,U=A.w*(A.far?1.5:2.1),re=f.length/3,ne=[[-I/2,0,0,1],[I/2,0,1,1],[-U/2,-z,0,0],[U/2,-z,1,0]];for(let[_,N,F,Z]of ne){let[oe,pe]=T(_,N,A.tilt);f.push(A.x+oe,D+pe,A.z),p.push(F,Z),m.push(A.seed*10,A.inten,A.far?2:A.hero?1:0)}x.push(re,re+2,re+1,re+1,re+2,re+3),A.top=D,A.L=z,A.landX=A.x+(D-t)*Math.tan(A.tilt),A.wAt=_=>(I+(U-I)*((D-_)/(D-L)))/2,A.hero&&!A.far&&d.push({x:A.landX,z:A.z,w:A.wAt(t),i:A.inten})}let v=new Oe;v.setAttribute("position",new _e(f,3)),v.setAttribute("uv",new _e(p,2)),v.setAttribute("aRay",new _e(m,3)),v.setIndex(x);let g=new Ce({name:"JungleRays",vertexShader:lc,fragmentShader:cc,uniforms:{uTime:Ae.uTime,uWaterY:{value:t},uGain:{value:e==="low"?.36:.42},uColor:{value:new j(ke.ray)},uHot:{value:new j(16765562)}},transparent:!0,depthWrite:!1,blending:xt,side:Xe,fog:!1}),b=new Ee(v,g);b.name="env-rays",b.renderOrder=6,b.frustumCulled=!1;let w=new Pe;w.add(b);let H=null,E=e==="high"?110:e==="med"?60:0;if(E){let A=[],D=[],L=[];for(let U of i)if(!(!U.hero||U.far))for(let re=0;re<E*U.inten;re++){let ne=.2+Math.pow(a(),.7)*.78,_=(a()-.5)*2*Math.pow(a(),.5),[N,F]=T(0,-ne*U.L,U.tilt),Z=U.top+F;Z<t+.3||(A.push(U.x+N+_*U.wAt(Z)*.8,Z,U.z+(a()-.5)*2),D.push(a()*100,(1-Math.abs(_)*.6)*U.inten,.5+a()*.9,a()*6.28),L.push(U.landX,Math.tan(U.tilt),U.wAt(Z)))}let z=new Oe;z.setAttribute("position",new _e(A,3)),z.setAttribute("aMote",new _e(D,4)),z.setAttribute("aShaft",new _e(L,3));let I=new Ce({name:"JungleMotes",vertexShader:hc,fragmentShader:uc,uniforms:{uTime:Ae.uTime,uPx:{value:s.pixelRatio??1},uWaterY:{value:t},uColor:{value:new j(ke.mote)}},transparent:!0,depthWrite:!1,blending:xt,fog:!1});H=new vs(z,I),H.name="env-motes",H.frustumCulled=!1,H.renderOrder=7,w.add(H)}return{group:w,shafts:i,rays:b,motes:H,pools:d,setPixelRatio(A){H&&(H.material.uniforms.uPx.value=A)},dispose(){v.dispose(),g.dispose(),H&&(H.geometry.dispose(),H.material.dispose())}}}var vr=`
vec3 wfCap(vec3 c, vec2 cap) {
  float mx = max(c.r, max(c.g, c.b)), mn = min(c.r, min(c.g, c.b));
  float s = mx > 1e-4 ? (mx - mn) / mx : 0.0;
  if (s > cap.y) c = mix(vec3(mx), c, cap.y / s);
  if (mx > cap.x) c *= cap.x / mx;
  return c;
}`,fc=`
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
}`;function gc(s,e,t){let i=[],n=[],r=[];for(let h=0;h<=36;h++){let l=h/36,u=l*1.02;for(let f=0;f<=8;f++){let p=f/8,m=2*p-1;i.push(m*.5*s*(1+.22*u),-u*e,t*Math.sqrt(u)+.16*s*.5*(1-m*m)),n.push(p,1-l)}}for(let h=0;h<36;h++)for(let l=0;l<8;l++){let u=h*9+l,f=u+1,p=u+8+1,m=p+1;r.push(u,p,f,f,p,m)}let c=new Oe;return c.setAttribute("position",new _e(i,3)),c.setAttribute("uv",new _e(n,2)),c.setIndex(r),c.computeBoundingSphere(),c}function vc(s){let e=[],t=[],o=[],a=[];s.forEach((r,c)=>{let h=[[-1,0],[1,0],[-1,1],[1,1]];for(let[u,f]of h)e.push(r.x,r.y,r.z),t.push(u,f,r.seed,r.a),o.push(r.hw,r.h);let l=c*4;a.push(l,l+1,l+2,l+1,l+3,l+2)});let i=new Oe;i.setAttribute("position",new _e(e,3)),i.setAttribute("aCard",new _e(t,4)),i.setAttribute("aSize",new _e(o,2)),i.setIndex(a);let n=Math.max(...s.map(r=>Math.hypot(r.hw,r.h)))+1;return i.boundingSphere=new Wo(new K(0,s[0].y+n*.4,s[0].z),n*1.2),i}function ia(s={}){let e=s.width??4,t=s.height??24,o=s.seed??1,a=new Pe;a.name="env-waterfall",a.position.copy(s.position??new K);let i=Math.min(1.4,.05*t+.3),n=T=>new j(T),r=new ze(...s.cap??[.85,.5]),c=()=>dt.clone(Kt.fog),h=new Ce({name:"JungleWaterfall",uniforms:{...c(),uTime:Ae.uTime,uSeed:{value:o*17.1},uSize:{value:new ze(e,t)},uCap:{value:r},uCore:{value:n(3039064)},uStreak:{value:n(10273460)},uFoam:{value:n(15002850)},uWarm:{value:n(16767392)}},vertexShader:fc,fragmentShader:pc,transparent:!0,depthWrite:!1,side:Xe,fog:!0}),l=new Ee(gc(e,t,i),h);l.name="env-waterfall-ribbon",l.renderOrder=2,a.add(l);let u=-t,f=i+.6,p=[{x:0,y:u-.3,z:f+.4,hw:e*1.35,h:e*1.25,seed:o*1.3,a:.75},{x:-e*.35,y:u-.2,z:f+.9,hw:e*.8,h:e*1.6,seed:o*2.7+5,a:.6},{x:e*.4,y:u-.2,z:f+1.2,hw:e*.65,h:e*1.05,seed:o*3.9+11,a:.5}];s.tier==="low"&&(p.length=1);let m=new Ce({name:"JungleWaterfallPlume",uniforms:{...c(),uTime:Ae.uTime,uCap:{value:new ze(.92,.3)},uCool:{value:n(ke.mistCool)},uWarm:{value:n(ke.mistWarm)},uSpray:{value:n(16774364)}},vertexShader:dc,fragmentShader:mc,transparent:!0,depthWrite:!1,fog:!0}),x=new Ee(vc(p),m);return x.name="env-waterfall-plume",x.renderOrder=2,a.add(x),{group:a,ribbon:l,plume:x,base:new K(a.position.x,a.position.y-t,a.position.z+i),update(){},dispose(){l.geometry.dispose(),h.dispose(),x.geometry.dispose(),m.dispose()}}}var xc=1.4,yc=-2.3,xr={rock_mossy_a:.7,rock_mossy_b:.6,ruin_pillar_a:.45,ruin_pillar_b:.6,jungle_tree_giant:1.4,ruin_head:1.1,palm_tree:.2,temple_stepped:4};function wc(s){let e=s.s??1,t=io(s.name)?ji(s.name):null;if(s.name==="ruin_arch"){let a=t?(t.max.x-t.min.x)/2:2.2,i=t?(t.max.z-t.min.z)/2:.6,n=Math.cos(s.ry??0);return[{x:s.x-(a-i)*e*n,z:s.z,r:i*e*1.05},{x:s.x+(a-i)*e*n,z:s.z,r:i*e*1.05}]}if(s.name==="palm_tree")return[];let o=t?Math.min(Math.min(t.max.x-t.min.x,t.max.z-t.min.z)*.3,(xr[s.name]??1)*1.3):xr[s.name];return o==null?[]:[{x:s.x,z:s.z,r:o*e}]}function bc(s,e){for(let t of s.children)if(t.name===e.name&&t.visible&&Math.abs(t.position.x-e.x)<.05&&Math.abs(t.position.z-e.z)<.05)return!0;return!1}function yr(s,e,t,o,a=1){let i=to(a*7919+13),n=(t-s)/2,r=(o-e)/2,c=(s+t)/2,h=(e+o)/2,l=n>=r,u=l?n:r,f=Math.max(.4,l?r:n),p=Math.max(1,Math.min(5,Math.round(u/f)+1));if(p===1)return[{x:c,z:h,r:Math.max(n,r)*.95}];let m=[];for(let x=0;x<p;x++){let T=p===1?0:x/(p-1)*2-1,d=T*(u-f*.75)+(i()-.5)*f*.35,v=(i()-.5)*f*.35,g=f*(.85+i()*.3)*(1-Math.abs(T)*.18);m.push(l?{x:c+d,z:h+v,r:g}:{x:c+v,z:h+d,r:g})}return m}var Ec=0;function wr(s){let{scene:e,camera:t}=s,o=s.tier??"high",a=s.waterY??-3.2,i=s.level,n=i?.map,r=n?.w??200,c=(s.sunDir??Ko).clone().normalize(),h=[],l=[],u=[],f=F=>(e.add(F),u.push(F),F);ur({waterY:a,sun:mt,top:.42}),l.push(oa);let p=e.fog,m=e.background;e.fog=new ms(ke.fogCool,24,290),e.background=new j(ke.fogCool);let x=s.hemi,T=s.sun,d=!T;x||(x=f(new ws(ke.hemiSky,ke.hemiGround,1.05)),x.name="env-hemi"),x.color.set(ke.hemiSky),x.groundColor.set(ke.hemiGround),x.intensity=1.05;let v=o==="high"?2048:o==="med"?1536:1024;if(d){T=new bs(ke.sunLight,2.75),T.name="env-sun",T.castShadow=!0,T.shadow.mapSize.set(v,v),Object.assign(T.shadow.camera,{left:-16,right:16,top:12,bottom:-10,near:1,far:70}),T.shadow.bias=-6e-4,T.shadow.normalBias=.03,f(T),f(T.target);let F=new K,Z=()=>{s.shadowFocus?F.copy(s.shadowFocus()):Vn(t,F);let oe=32/v,pe=Math.round(F.x/oe)*oe,ie=Math.round(F.y/oe)*oe;T.target.position.set(pe,ie,0),T.position.set(pe+c.x*30,ie+c.y*30,c.z*30)};Z(),h.push(Z)}if(T.color.set(ke.sunLight),T.intensity=2.75,T.shadow.radius=2,s.visualSunDir?.isVector3&&s.visualSunDir.copy(mt),s.layers&&s.gradeLayerMist!==!1){let F=new Set,Z=new j(ke.mistNear),oe=new j(ke.mistMid),pe=new j(ke.mistFar),ie=new K;s.layers.traverse(de=>{let ve=de.material?.userData?.grade;if(!ve?.uMistColor||F.has(ve))return;F.add(ve),de.getWorldPosition(ie);let k=null;de.isInstancedMesh?(de.boundingSphere||de.computeBoundingSphere(),k=de.boundingSphere):(de.geometry&&!de.geometry.boundingSphere&&de.geometry.computeBoundingSphere(),k=de.geometry?.boundingSphere);let P=k?ie.z+k.center.z:ie.z,Y=we.smoothstep(-P,14,40),q=we.smoothstep(-P,45,110);ve.uMistColor.value.copy(Z).lerp(oe,Y).lerp(pe,q)})}let g=fr({sun:mt,clouds:o==="low"?0:1});f(g.mesh),l.push(g.dispose);let b=pr({waterY:a,tier:o});f(b.mesh),l.push(b.dispose);let w=[],H=[];if(n){for(let F of Ft(n,Le.SOLID))F.yBottom===0&&w.push({x0:F.x0-.12,z0:yc-.12,x1:F.x1+.12,z1:xc+.12});for(let F of Ft(n,Le.STONE))F.yBottom===0&&w.push({x0:F.x0,z0:-.55,x1:F.x1,z1:.55})}for(let F of s.waterfalls??i?.def?.waterfalls??[]){let Z=F.w??3,oe=F.z??-30;H.push({x:F.x,z:oe+(s.layers?1.8:.9),r:Z*.55,kind:1}),!s.waterfalls&&!s.layers&&H.push(...yr(F.x-Z/2-5,oe-7,F.x+Z/2+5,oe-.15,99+H.length))}let E=(i?.def?.props??[]).filter(F=>F.y<=a+1.05),A=()=>{for(let F=E.length-1;F>=0;F--){let Z=E[F];if(bc(e,Z)){E.splice(F,1);for(let oe of wc(Z))H.push(oe),b.addShoreCircle(oe.x,oe.z,oe.r,0)}}};for(let F of w)b.addShoreBox(F.x0,F.z0,F.x1,F.z1,.35);for(let F of H)b.addShoreCircle(F.x,F.z,F.r,F.kind??0);A();let D=0;h.push(()=>{E.length&&D++<600&&D%20===1&&A()});let L=dr({boxes:w,circles:H,xMin:-30,xMax:r+30,waterY:a,tier:o,reeds:s.waterDressing?.reeds??!s.layers});f(L.group),l.push(L.dispose);let z=mr({waterY:a,tier:o,camZ:t.position.z,aspect:t.aspect});f(z.group),l.push(z.dispose);let I=s.landmarks??[{x:r*.88,z:-126,w:12,y:a+16},{x:r*.34,z:-126,w:9,y:a+12}],U=gr({xMin:-20,xMax:r+20,waterY:a,topY:s.rayTopY??(n?n.h+6:24),tier:o,gaps:s.gaps,landmarks:I,avoid:(s.waterfalls??i?.def?.waterfalls??[]).map(F=>({x0:F.x-15,x1:F.x+15})),pixelRatio:s.renderer?.getPixelRatio?.()??1});f(U.group),l.push(U.dispose),b.setPools(o==="low"?[]:U.pools);let re=[],ne=[];if(e.children.filter(F=>F.name==="waterfall"&&F.visible).forEach((F,Z)=>{let oe=F.getObjectByName("waterfallRibbon")?.material?.uniforms?.uSize?.value;if(!oe)return;F.visible=!1,ne.push(F);let pe=ia({width:oe.x,height:oe.y,position:F.position,seed:Z+1,tier:o});f(pe.group),re.push(pe)}),!re.length&&s.buildWaterfalls)for(let[F,Z]of(s.waterfalls??[]).entries()){if(Z.h==null||Z.y==null)continue;let oe=ia({width:Z.w,height:Z.h,position:new K(Z.x,Z.y,Z.z),seed:F+1,tier:o});f(oe.group),re.push(oe)}l.push(()=>{for(let F of re)F.dispose();for(let F of ne)F.visible=!0});let _=null,N=()=>{let F=t.position.x;b.update(F),z.update(F),b.visiblePools!==_&&(_=b.visiblePools,z.setPools(_))};return h.push(N),N(),{updaters:h,sun:T,hemi:x,sunDir:c,visualSunDir:mt.clone(),water:b,mist:z,rays:U,sky:g,dressing:L,waterfalls:re,addShoreBox:(F,Z,oe,pe)=>{for(let ie of yr(F,Z,oe,pe,++Ec))b.addShoreCircle(ie.x,ie.z,ie.r*.85,0)},addShoreCircle:(F,Z,oe)=>b.addShoreCircle(F,Z,oe*.8,0),provides:["sky","water","fog","mist","rays","motes","light-grade","waterfalls"],stats:()=>({mistSheets:z.sheets.length,shafts:U.shafts.length,heroShafts:U.shafts.filter(F=>F.hero).length,pools:U.pools.length,waterfalls:re.length,motes:U.motes?U.motes.geometry.attributes.position.count:0,...L.counts,shoreBoxes:w.length,shoreCircles:H.length}),dispose(){for(let F of u)e.remove(F);for(let F of l)F();d&&T.shadow.map?.dispose(),e.fog=p,e.background=m}}}function Mc(s,e){return e.set(s.position.x,s.position.y-2.2,0)}async function br({scene:s,level:e,camera:t,tier:o="high",waterY:a=-3.2,renderer:i,focus:n}={}){let r=[],c=[],h=[],l=ne=>(s.add(ne),h.push(ne),ne);nr(e?.def?.id);let u=new K(-.5,.75,.45).normalize(),f=new K(-.55,.42,-.72).normalize(),p=l(new ws(G.hemiSky,G.hemiGround,1.1)),m=new bs(G.sunLight,2.6);m.name="env-sun",m.castShadow=!0;let x=o==="high"?2048:o==="med"?1536:1024;m.shadow.mapSize.set(x,x),Object.assign(m.shadow.camera,{left:-16,right:16,top:12,bottom:-10,near:1,far:70}),m.shadow.bias=-6e-4,m.shadow.normalBias=.03,l(m),l(m.target);let T=new K;r.push(()=>{let ne=n?n():Mc(t,T),_=32/x,N=Math.round(ne.x/_)*_,F=Math.round(ne.y/_)*_;m.target.position.set(N,F,0),m.position.set(N+u.x*30,F+u.y*30,u.z*30)}),r.push(()=>{t.updateMatrixWorld(),Hs.uBackSunView.value.copy(f).transformDirection(t.matrixWorldInverse)});let d=!1,v=!1,g=await Un({scene:s,level:e,camera:t,tier:o,waterY:a,vault:null});c.push(()=>g.dispose());let b={createWaterfall:cr};b&&g.waterfalls.forEach((ne,_)=>{let N=b.createWaterfall({width:ne.w,height:ne.h,position:new K(ne.x,ne.y,ne.z),seed:_+1});l(N.group),r.push(F=>N.update(F))});let w={scene:s,camera:t,tier:o,waterY:a,renderer:i,level:e,sunDir:u,visualSunDir:f,sun:m,hemi:p,layers:g.group,waterfalls:g.waterfalls.map(ne=>({x:ne.x,z:ne.z,w:ne.w})),gaps:g.gaps,landmarks:g.landmarks,shadowFocus:n,mistY:g.mistY},H=wr,E=H?await H(w):null;if(E){r.push(...E.updaters??[]),E.dispose&&c.push(E.dispose);for(let ne of g.shore.circles)E.addShoreCircle?.(ne.x,ne.z,ne.r,0);for(let ne of g.shore.boxes)E.addShoreBox?.(ne.x0,ne.z0,ne.x1,ne.z1)}let A=new Set(E?E.provides??["sky","water","fog"]:[]);A.has("fog")||(s.fog=new ms(new j(G.fog).lerp(new j(G.skyHorizon),.3),40,230),s.background=new j(G.skyHorizon)),A.has("sky"),A.has("water");let D=new Set(h);D.add(g.group);let L=oo(s,e,Ls,{owned:D});L&&console.info(`[env] graded ${L} background kit props`),so(s,{owned:D});let z=tr({scene:s,level:e});z.group&&D.add(z.group),c.push(()=>z.dispose()),z.pass();let I=s.onBeforeRender,U=0;s.onBeforeRender=function(...ne){I?.apply(this,ne),U<3&&(U++,z.pass())},c.push(()=>{s.onBeforeRender=I});let re=0;return r.push(()=>{re>150||re++%30===0&&(oo(s,e,Ls,{owned:D}),so(s,{owned:D}),z.pass())}),c.push(Yn),{updaters:r,sunDir:u,visualSunDir:f,sun:m,hemi:p,stats:g.stats,layers:g,atmosphere:E,dispose(){for(let ne of c)try{ne()}catch(_){console.warn("[env] dispose",_)}for(let ne of h)Ps(ne),s.remove(ne)}}}var st=s=>new j(s),Er=`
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
}`,Tr=()=>({uVault:{value:new St(0,0,3,0)},uTorch:{value:[0,1,2,3].map(()=>new St(0,-99,0,0))}}),Tc=`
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
  vGWPos = (modelMatrix * vec4(transformed, 1.0)).xyz; vGWNrm = normalize(mat3(modelMatrix) * objectNormal);`),s.fragmentShader=s.fragmentShader.replace("#include <common>","#include <common>"+Er+ot+Tc)}var kr=`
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
}`,Sc=`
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
}`,kc=`
{
  const vec3 LWf = vec3(0.2126, 0.7152, 0.0722);
  vec3 ind = reflectedLight.indirectDiffuse;
  vec3 alb = max(diffuseColor.rgb, vec3(1e-4));
  vec3 indA = alb * (dot(ind, LWf) / max(dot(alb, LWf), 1e-4));
  float face = 1.0 - smoothstep(0.5, 0.8, vGWNrm.y);
  float occ = mix(0.5, 1.0, smoothstep(0.15, 0.6, gMH));
  vec3 ind2 = mix(ind, indA, 0.35) * occ;
  outgoingLight += (ind2 - ind) * face;
}`,Rr={low:2,med:3,high:4},Is=null;function aa(s={}){let e=JSON.stringify(s);if(Is&&Is.key===e)return Is.mats;let t=s.waterY??-3.2,o=s.zBack??-2.3,a=s.zFront??1.4,i=De({vertexColors:!0,rim:.55,sheen:.14,spec:0}),n={uTime:Ae.uTime,uGDeep:{value:st(2518832)},uGMid:{value:st(5021502)},uGLit:{value:st(10143318)},uGMoss:{value:st(2787938)},uGBack:{value:st(1331263)},uGSkirt:{value:st(2783804)},uGFlower:{value:st(G.flowerWhite)},uGFlower2:{value:st(G.flowerYellow)},uPMossDk:{value:st(2637606)},uPMossLit:{value:st(5597498)},uGOlive:{value:st(5003822)},uGLitter:{value:st(5785136)},uGLitter2:{value:st(8745032)},uGSoil:{value:st(4339242)},uZBack:{value:o},uZFront:{value:a},uSparkle:{value:s.sparkle??1},uDapple:{value:s.dapple??1},uGSat:{value:s.grassSat??.75},uEndLight:{value:(s.endLight??.72)*.9},uEndTint:{value:new K(1.12,.99,.72)},uKeyW:{value:(s.sunDir??Ko).clone().normalize()},uFlagStone:{value:st(7239538)},uFlagAlgae:{value:st(3029541)},uFlagWarm:{value:st(16756838)},...Tr()};i.userData.groundUniforms=n;let r=i.onBeforeCompile;i.onBeforeCompile=f=>{r(f),Object.assign(f.uniforms,n),Sr(f),f.vertexShader=f.vertexShader.replace("#include <common>",`#include <common>
attribute float topDist; varying float vGPad;`).replace("#include <begin_vertex>",`#include <begin_vertex>
  vGPad = topDist;`),f.fragmentShader=f.fragmentShader.replace("#include <common>",`#include <common>
varying float vGPad;`).replace("#include <normal_fragment_maps>",`#include <normal_fragment_maps>
if (vGPad < -0.5 && vGWNrm.y > 0.5) normal = normalize(mix(normal, normalize((viewMatrix * vec4(0.0, 1.0, 0.0, 0.0)).xyz), 0.8));`),Wi(f,Rr[s.tier??"high"]??4),f.fragmentShader=f.fragmentShader.replace("#include <common>",`#include <common>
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
#include <opaque_fragment>`)},s.tier==="low"&&(i.defines={GROUND_LITE:1}),i.customProgramCacheKey=()=>`env-grass-v8-${s.tier??"high"}`;let c=De({vertexColors:!0,rim:.28,sheen:.1}),h={uTime:Ae.uTime,uWaterY:{value:t},uCaustic:{value:st(14221296)},uDapple:{value:s.dapple??1},uEndLight:{value:s.endLight??.72},uEndTint:{value:new K(1.15,.985,.68)},uKeyW:{value:(s.sunDir??Ko).clone().normalize()},...rr(),...Tr(),uVaultTint:{value:new K(1,1,.98)},uTorchWarm:{value:st(16756838)}};c.userData.masonryUniforms=h,c.userData.groundUniforms=h;let l=c.onBeforeCompile;c.onBeforeCompile=f=>{l(f),Object.assign(f.uniforms,h),Sr(f),Wi(f,Rr[s.tier??"high"]??4),f.vertexShader=f.vertexShader.replace("#include <common>","#include <common>"+ta+`
attribute float topDist; attribute float mossK;`).replace("#include <begin_vertex>",`#include <begin_vertex>
  vMWPos = (modelMatrix * vec4(transformed, 1.0)).xyz; vMWNrm = normalize(mat3(modelMatrix) * objectNormal);
  vMTop = topDist; vMMoss = mossK;`),f.fragmentShader=f.fragmentShader.replace("#include <common>",`#include <common>
uniform float uTime, uDapple, uEndLight; uniform vec3 uCaustic, uEndTint, uKeyW;`+ta).replace("void main() {",Mr+`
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
totalEmissiveRadiance += diffuseColor.rgb * vec3(0.2, 0.21, 0.2) * gVaultK(vMWPos) * smoothstep(0.35, 0.75, gMH);`).replace("#include <opaque_fragment>",kc+kr+Sc+`
#include <opaque_fragment>`)},s.tier==="low"&&(c.defines={GROUND_LITE:1}),c.customProgramCacheKey=()=>`env-rock-v11-${s.tier??"high"}`;let u={rock:c,grass:i};return Is={key:e,mats:u},u}function _r(s,e=aa()){let t=_s();return s.traverse(o=>{o.isMesh&&(o.material===t.grass?o.material=e.grass:o.material===t.rock&&(o.material=e.rock))}),e}var js=1.4,ao=-2.3,no=-3.2;function Rc(s){let e=s>>>0||1;return()=>(e=e*1664525+1013904223>>>0)/4294967296}var na=24,_c=24;function Zo(s,e,t=na,o=.6){let a=new Map;for(let r of s){let c=Math.floor(r.x/t),h=a.get(c);h||a.set(c,h=[]),h.push(r)}let i=new Pe,n=null;for(let r of a.values()){let c=e(r);n?c.material=n:n=c.material,c.isInstancedMesh&&(c.computeBoundingSphere(),c.boundingSphere.radius+=o),c.matrixAutoUpdate=!1,i.add(c)}return i}function Cc(s,e,t,o,{zNear:a=-6.5,zFar:i=3.8,margin:n=.9}={}){let r=e.clone().normalize(),c=new K(0,1,0).cross(r).normalize(),h=r.clone().cross(c),l=s.shadow.camera,u=new K,f=new K,p=new K,m="",x=0,T=0,d=.02,v=.02;function g(){let b=t.camera.cam,w=t.camera.focus;b.updateMatrixWorld();let H=1e9,E=-1e9,A=1e9,D=-1e9;for(let I=0;I<4;I++){f.set(I&1?1:-1,I&2?1:-1,.5).unproject(b).sub(b.position).normalize();for(let U of[a,i]){let re=(U-b.position.z)/f.z;u.copy(b.position).addScaledVector(f,re).sub(w);let ne=u.dot(c),_=u.dot(h);H=Math.min(H,ne),E=Math.max(E,ne),A=Math.min(A,_),D=Math.max(D,_)}}let L=(E-H)/2+n,z=(D-A)/2+n;x=(H+E)/2,T=(A+D)/2,Object.assign(l,{left:-L,right:L,top:z,bottom:-z,near:1,far:75}),l.updateProjectionMatrix(),d=2*L/o,v=2*z/o}return()=>{let b=t.camera,w=b.focus,H=`${b.dist.toFixed(2)}|${b.cam.aspect.toFixed(3)}`;H!==m&&(m=H,g());let E=Math.round((w.dot(c)+x)/d)*d,A=Math.round((w.dot(h)+T)/v)*v;p.copy(c).multiplyScalar(E).addScaledVector(h,A).addScaledVector(r,w.dot(r)),s.target.position.copy(p),s.position.copy(p).addScaledVector(r,32),s.target.updateMatrixWorld()}}var Ac=new Set(["rock_mossy_a","rock_mossy_b","ruin_pillar_a","ruin_pillar_b","ruin_arch","jungle_tree_giant","ruin_head"]);function Hc(s,e,t){let o=[];for(let a of s.props||[]){if(!Ac.has(a.name)||a.y>no+.2||a.z<-24)continue;let i=a.s??1,n=e?.has(a.name)?t?.assetBounds?.(a.name):null,r=n?n.max.x-n.min.x:1.4,c=n?n.max.z-n.min.z:1.4;if(a.name==="ruin_arch"){let l=r/2,u=c/2,f=Math.cos(a.ry??0);for(let p of[-1,1])o.push({x:a.x+p*(l-u)*i*f,z:a.z,rx:u*i*1.1,rz:u*i*1.1});continue}let h=a.name==="jungle_tree_giant"?1.1*i:Math.min(r,c)*.4*i;o.push({x:a.x,z:a.z,rx:h,rz:h})}return o}async function Cr(s,e,{tier:t}){let o=s.scene,a=e.map,i=Rc(e.def.seed??1234),n=[],r=t==="low",c=(e.def.lianas||[]).map(_=>({x:_.x+.5,y0:_.y-_.len-.5,y1:_.y+1})),h=c.length?(_,N,F)=>c.some(Z=>Math.abs(_-Z.x)<1.5&&N<Z.y1&&F>Z.y0):void 0,l=Ft(a,Le.SOLID),u=new Pe;u.name="terrain";let f=new Map,p=(_,N)=>{let F=Math.floor((_+N)/2/_c),Z=f.get(F);return Z||f.set(F,Z={rock:[],grass:[],bark:[]}),Z};l.forEach((_,N)=>{let F=_.yBottom===0?no-1.5:_.yBottom,Z=Ri({x0:_.x0,x1:_.x1,yTop:_.yTop,yBottom:F,z0:ao,z1:js,seed:N*3+1,ends:!0,cap:_.topExposed,noVine:h}),oe=p(_.x0,_.x1);oe.rock.push(Z.rock),Z.grass&&oe.grass.push(Z.grass)}),Ft(a,Le.STONE).forEach((_,N)=>{let F=Ri({x0:_.x0+.02,x1:_.x1-.02,yTop:_.yTop,yBottom:_.yBottom,z0:-.55,z1:.55,seed:90+N,cap:!1});p(_.x0,_.x1).rock.push(F.rock)});let m=_s();for(let _ of f.values())for(let[N,F]of[[_.rock,m.rock],[_.grass,m.grass]]){if(!N.length)continue;let Z=N.length===1?N[0]:He(N,!1);if(N.length>1)for(let pe of N)pe.dispose();Z.computeBoundingSphere();let oe=new Ee(Z,F);oe.castShadow=!0,oe.receiveShadow=!0,oe.matrixAutoUpdate=!1,u.add(oe)}o.add(u),_r(u,aa({waterY:no,tier:t}));let x=[],T=[],d=[],v=[],g=[],b=[];for(let _=0;_<a.w;_++)for(let N=0;N<a.h;N++)a.get(_,N)===Le.SOLID&&!a.isSolid(_,N+1)&&a.get(_,N+1)!==Le.ONEWAY&&b.push({tx:_,ty:N+1});let w={push(){}},H=new Set;for(let _ of b){let N=_.tx+.5,F=_.ty,Z=a.get(_.tx,_.ty)===Le.SPIKE,oe=H.has(`${_.tx},${_.ty}`),pe=Z||oe||a.get(_.tx-1,_.ty)===Le.SPIKE||a.get(_.tx+1,_.ty)===Le.SPIKE,ie=Z||oe?w:x,de=Z?w:g,ve=pe?w:T,k=pe?w:d,P=pe?w:v;if(i()<.9&&ie.push({x:N+(i()-.5)*.8,y:F,z:js-.15-i()*.3,s:.8+i()*.6}),i()<.5&&ie.push({x:N+(i()-.5)*.8,y:F,z:ao+.4+i()*1.2,s:.9+i()*.6}),i()<.22&&ve.push({x:N+(i()-.5)*.8,y:F,z:ao+.4+i()*1.4,s:.9+i()*.5}),i()<.35&&k.push({x:N+(i()-.5)*.6,y:F,z:ao+.35+i()*.5,s:1+i()*.8}),i()<.12&&P.push({x:N+(i()-.5)*.6,y:F,z:ao+.25+i()*.3,s:1.1+i()*.9}),i()<.14&&!a.isSolid(_.tx,_.ty-2)){let Y={x:N+(i()-.5)*.5,y:_.ty-.15,z:js+.12,len:1.2+i()*2.2};(h?.(Y.x,Y.y-Y.len,Y.y)?w:de).push(Y)}}let E=_=>(r&&_.traverse(N=>{N.castShadow=!1}),_),A=[G.flowerMagenta,G.flowerRed,G.flowerOrange,G.flowerWhite,G.flowerViolet];x.length&&o.add(Zo(x,yn)),T.length&&o.add(E(Zo(T,_=>wn(_,A)))),d.length&&o.add(E(Zo(d,kn))),v.length&&o.add(E(Zo(v,Rn))),g.length&&o.add(E(Zo(g,_n,na,.2)));let D=a.w,L=await br({scene:o,level:e,camera:s.camera.cam,tier:t,waterY:no,renderer:s.renderer,focus:()=>s.camera.focus});n.push(...L.updaters),s.sunDir=L.sunDir,s.env=L;let z=L.sun,I=z.shadow.mapSize.x,U=Cc(z,L.sunDir,s,I);if(U(),n.push(U),!r){let _=bn({count:70,area:{x0:-16,x1:16,y0:0,y1:10,z0:-4,z1:4}});_.setPixelRatio(s.renderer.getPixelRatio()),n.push(()=>{_.points.position.x=s.camera.focus.x,_.points.position.y=s.camera.focus.y-4}),o.add(_.points);let N=Cn(4,{x0:4,x1:D-4,y0:2,y1:7,z0:-1.5,z1:1.5});o.add(N.group),n.push(F=>N.update(F))}let re=L.atmosphere;if(re){for(let _ of l)_.yBottom===0&&re.addShoreBox?.(_.x0-.3,ao-.3,_.x1+.3,js+.3);for(let _ of Hc(e.def,s.assets,Fs))re.addShoreCircle?.(_.x,_.z,Math.max(_.rx,_.rz),0)}function ne(_,N){let F=_.clone(),Z=F.attributes.position,oe=N.clone().invert(),pe=new K;F.userData={};for(let ie=0;ie<Z.count;ie++)pe.fromBufferAttribute(Z,ie).applyMatrix4(N),pe.z>.25&&pe.y>.12&&(pe.y=.12+(pe.y-.12)*.42,pe.applyMatrix4(oe),Z.setXYZ(ie,pe.x,pe.y,pe.z));return Z.needsUpdate=!0,F.computeBoundingSphere(),F}if(s.assets?.has("rope_bridge_segment")){let _=[];for(let oe=0;oe<a.h;oe++)for(let pe=0;pe<a.w;pe++)a.get(pe,oe)===Le.ONEWAY&&_.push(pe,oe);let N=s.assets.clone("rope_bridge_segment");N.updateMatrixWorld(!0);let F=new je,Z=new Map;for(let oe=0;oe<_.length;oe+=2){let pe=Math.floor(_[oe]/na),ie=Z.get(pe);ie||Z.set(pe,ie=[]),ie.push(_[oe],_[oe+1])}N.traverse(oe=>{if(!oe.isMesh||!_.length)return;let pe=ne(oe.geometry,oe.matrixWorld);for(let ie of Z.values()){let de=new et(pe,oe.material,ie.length/2);for(let ve=0;ve<ie.length;ve+=2)de.setMatrixAt(ve/2,F.makeTranslation(ie[ve]+.5,ie[ve+1]+.93,0).multiply(oe.matrixWorld));oe.customDepthMaterial&&(de.customDepthMaterial=oe.customDepthMaterial),de.castShadow=!0,de.receiveShadow=!0,de.computeBoundingSphere(),de.matrixAutoUpdate=!1,o.add(de)}})}if(s.assets&&e.def.props)for(let _ of e.def.props){if(!s.assets.has(_.name)||r&&_.hi)continue;let N=s.assets.clone(_.name);N.position.set(_.x,_.y,_.z),N.scale.setScalar(_.s??1),N.rotation.y=_.ry??0,_.z<=(r?ao-1:-8)&&N.traverse(F=>{F.isMesh&&(F.castShadow=!1)}),o.add(N)}return{updaters:n,sun:z}}var zt=Math.PI/180,Q=Object.freeze({handY:1.95,comOff:1,bodyMid:1.14,rMin:1.1,tipGrip:.1,grabR:.5,gripLo:1,gripHi:2.05,grabSettle:.1,regrabSame:.3,regrabHurt:.6,g:40,thetaMax:60,thetaEntryMax:75,pumpA:13,pumpStartW:.5,pumpDeadX:.2,dampPump:.1,dampIdle:.45,dampSettle:1.6,settleAfter:1.2,settleRamp:.6,climbUp:3.2,slideDown:5.5,climbRunMul:1.5,vertMaxX:.55,tipDropHold:.18,boostVx:1.2,boostVy:5.5,releaseVyMin:10.5,floorK:.55,floorFrom:.2,floorTo:.5,stickPick:.35,releaseGrace:.1,graceMinAmp:15,snapCoyote:.12,dropVxMul:.5,gpLockAfterDrop:.15,bumpRestitution:.35,dismountSpeed:3,dismountGap:.5,freeLenK:.6,freeDamp:2.2,swayDefault:3,swayPeriod:3.2,frayMin:.9,restoreAfter:1,restoreUncoil:.35,camAnchorLift:1,camRevealZoom:1.65,facingTau:1.5,facingFlip:.5,swingMax:60,periodMin:1.4,periodMax:3.2}),vt=(s,e,t)=>s<e?e:s>t?t:s,ro=(s,e,t)=>{let o=vt((t-s)/(e-s),0,1);return o*o*(3-2*o)};function lo(s,e,t){let a=1-(.5*(e*t)**2+Q.g*t*(1-Math.cos(s)))/(Q.g*t);return a<=-1?Math.PI:Math.acos(vt(a,-1,1))}function Ks(s,e){return Math.sqrt(2*Q.g*e*(1-Math.cos(s)))}function ra(s,e,t){return Math.sqrt(Math.max(0,2*Q.g*(Math.cos(s)-Math.cos(e))/t))}function Ar(s,e,t,o){return lo(e,s,t)>o?Math.sign(s)*ra(e,o,t):s}function Hr(s){return 2*Math.PI*Math.sqrt((s-Q.tipGrip+Q.comOff)/Q.g)}function zr(s,e,t=1){let o=s.r+Q.comOff,a=s.w*o,i=s.amp,n=s.vb,r=Math.abs(e)>Q.pumpDeadX?Math.sign(e):0,c=r||s.facing,h,l=!1;s.sinceApex<=Q.releaseGrace*t&&i>=Q.graceMinAmp*zt&&s.apexDir===c?(h=s.apexDir,l=!0):r&&Math.abs(a)<Q.stickPick*n?h=r:Math.abs(a)>.6?h=Math.sign(a):h=c;let u=!l&&Math.sign(a)===h?Math.abs(a):0,f=s.th*h/Math.max(i,.001);f>0&&(u=Math.max(u,Q.floorK*n*ro(Q.floorFrom,Q.floorTo,f)));let p=u*h*Math.cos(s.th)+Q.boostVx*h,m=Math.max(u*h*Math.sin(s.th)+Q.boostVy,Q.releaseVyMin),x=l||f>.75;return{vx:p,vy:m,d:h,top:x,perfect:x&&i>=.9*Q.thetaMax*zt}}function la(s,e,t,o,a,i,n,r){let c=(p,m,x,T,d,v)=>(x-p)*(v-m)-(T-m)*(d-p),h=c(s,e,t,o,a,i),l=c(s,e,t,o,n,r),u=c(a,i,n,r,s,e),f=c(a,i,n,r,t,o);return(h>0&&l<0||h<0&&l>0)&&(u>0&&f<0||u<0&&f>0)?0:Math.min(Ys(s,e,a,i,n,r),Ys(t,o,a,i,n,r),Ys(a,i,s,e,t,o),Ys(n,r,s,e,t,o))}function Ys(s,e,t,o,a,i){let n=a-t,r=i-o,c=n*n+r*r||1e-12,h=vt(((s-t)*n+(e-o)*r)/c,0,1);return Math.hypot(s-t-h*n,e-o-h*r)}var Co=Object.freeze({fb:.35,hull:.7,K:49,C:4.2,drag:3,landK:.05,landHeavy:3,gpDunk:9,washZ:-.55,swept:1,enemySwept:.3,tipTime:.5,gAir:80,maxFall:23,plungePush:3,Kplunge:100,Cplunge:2.8,surfaceZ:-.4,popWindow:.4,popVel:22,restockDelay:1,restockDist:2.5,slideIn:.6,strandAfter:2,strandClear:12,maxRafts:10,wMin:3,wMax:6,riderIn:.04,riderTol:.08,enemyUp:.5,enemyDown:.05});function Lr(s,e){if(!s||e.liana)return null;let t=s.reachAt(e.x);return!t||t.kind==="shallow"?null:e.y<t.deck-Co.fb-Co.swept?t:null}var X={width:.62,height:1.62,crouchHeight:1,walkMax:6.2,runMax:10.2,crouchMax:2.4,accelGround:44,accelRun:18,decelGround:38,skidDecel:64,skidMin:3,turnBoost:1.6,crouchDecel:13,accelAir:28,accelAirTurn:40,decelAir:7,gravityUp:36,gravityHoldApex:19,gravityCut:70,gravityDown:80,maxFall:23,jumpVel:17.4,runJumpBonus:1.3,apexThreshold:2.6,coyote:.1,buffer:.13,wallSlideMax:3.6,wallSlideAccel:22,wallGrabVy:-.6,wallProbe:.08,wallJumpProbe:.22,wallJumpVx:8.6,wallJumpVy:16.4,wallJumpMaxRise:8,wallLock:.15,wallStick:.1,wallReturn:.3,wallReturnMul:.3,wallCoyote:.12,gpHang:.2,gpSpeed:28,gpRecover:.14,gpRiseMax:3,gpBounce:17.5,stompBounce:12.5,stompBounceHeld:17,stompLateJump:.1,cornerNudge:.34,blockNudge:.12,ledgeAssist:.3,hurtInvuln:1.6,hurtKnock:7,hurtLock:.3},qs=Object.freeze({vy:8,below:3,cols:4,rope:2,fade:.3}),at=0,Qo=1,co=2,$s=3,zc=.3,es=class{constructor(e,t,o){this.game=e,this.x=t,this.y=o,this.px=t,this.py=o,this.vx=0,this.vy=0,this.h=X.height,this.facing=1,this.grounded=!1,this.onOneWay=!1,this.sinceGround=1,this.sincePress=1,this.coyoteT=0,this.bufferT=0,this.jumping=!1,this.launched=!1,this.jumpHeld=!1,this.wall=0,this.prevWall=0,this.wallContact=0,this.wallStickT=0,this.wallLockT=0,this.lastWallJumpDir=0,this.wallSlideT=0,this.wallClimbT=9,this.wallEmitted=!1,this.wallPushSide=0,this.wallPushT=9,this.skid=!1,this.skidEmitted=!1,this.crouch=!1,this.gp=at,this.gpT=0,this.gpQueued=!1,this.dropT=0,this.bounceT=9,this.invulnT=0,this.hurtT=9,this.dead=!1,this.power=0,this.airT=0,this.lastGroundY=o,this.peakY=o,this.lastImpact=.5,this.stepAcc=0,this.onSpring=!1,this.liana=null,this.lianaCarry=!1,this.lastLiana=null,this.lastLianaT=9,this.lastLianaLock=0,this.lastLianaNeedExit=!1,this.lastLianaExited=!0,this.gpLockT=0,this.snapState=null,this.snapT=9,this.visTh=0,this.pvisTh=0,this.visW=0,this.lianaSnapX=0,this.lianaSnapY=0,this.lianaCatchT=-9,this.lianaLaunchT=9,this.lianaLaunchTop=!1,this.lianaDropT=9,this.doomT=-1,this.raft=null,this.carryVx=0,this.popT=9,this._anim={vx:0,vy:0,grounded:!0,runSpeed:X.runMax,wall:0,skid:!1,crouch:!1,groundPound:0,glide:!1,hurt:!1,pose:void 0,landImpact:.5,swingTh:0,liana:null,lianaLaunch:null,lianaDrop:-1},this._animLiana={th:0,w:0,vt:0,r:0,amp:0,pump:0,climb:!1,slide:!1,fray01:0,facing:1,catchT:0},this._animLaunch={t:0,top:!1}}get aabb(){let e=X.width/2;return{x0:this.x-e,x1:this.x+e,y0:this.y,y1:this.y+this.h}}get coyote(){return X.coyote*(this.game.diff?.coyoteMul??1)}get buffer(){return X.buffer*(this.game.diff?.bufferMul??1)}get groundPounding(){return this.gp!==at}step(e,t){let o=this.game,a=o.map,i=o.events;if(this.px=this.x,this.py=this.y,this.pvisTh=this.visTh,this.frame=(this.frame||0)+1,this.dead)return;this.invulnT>0&&(this.invulnT-=e),this.hurtT+=e,this.bounceT+=e,this.wallClimbT+=e,this.wallPushT+=e,this.dropT>0&&(this.dropT-=e),this.gpLockT>0&&(this.gpLockT-=e),this.lastLianaT+=e,this.lianaLaunchT+=e,this.lianaDropT+=e,this.popT+=e;let n=t.axisX(),r=t.held("run"),c=t.held("down"),h=t.pressed("jump"),l=t.pressed("down");if(this.jumpHeld=t.held("jump"),this.liana){this.stepLiana(e,t,n,r,c,h);return}(this.visTh!==0||this.visW!==0)&&this.settleSwingTilt(e),this.snapState&&(this.snapT+=e,h&&this.snapT<=Q.snapCoyote*(o.diff?.coyoteMul??1)?(this.launchFromLiana(this.snapState,n,!0),h=!1):this.snapT>.5&&(this.snapState=null)),h?this.sincePress=0:this.sincePress+=e;let u=this.hurtT<X.hurtLock,f=!u&&Math.abs(n)>.2?Math.sign(n):0,p=c&&!u&&(t.lastDevice!=="touch"||Math.abs(n)<.55);this.grounded&&p&&this.gp===at?this.setCrouch(!0):this.crouch&&(!p||!this.grounded)&&this.hasHeadroom(X.height)&&this.setCrouch(!1);let m=Math.abs(n)>.2?Math.min(1,Math.abs(n)*1.25):1,x=(this.crouch&&this.grounded?X.crouchMax:r||this.lianaCarry?X.runMax:X.walkMax)*m;if(this.skid=!1,this.gp!==at)this.vx=ho(this.vx,0,60*e);else if(this.wallLockT>0)this.wallLockT-=e,f!==0&&f!==this.lastWallJumpDir&&(this.facing=f);else if(this.grounded)if(f!==0){if(Math.sign(this.vx)===-f&&Math.abs(this.vx)>X.skidMin&&!this.crouch)this.vx+=f*X.skidDecel*e,this.skid=!0,Math.sign(this.vx)!==-f&&(this.vx=f*X.turnBoost),this.skidEmitted||(i.emit(me.SKID,{x:this.x,y:this.y,dir:f}),this.skidEmitted=!0);else if(Math.abs(this.vx)>x&&Math.sign(this.vx)===f)this.vx=ho(this.vx,f*x,(this.crouch?X.crouchDecel:X.decelGround*.5)*e),this.skidEmitted=!1;else{let z=Math.abs(this.vx)>X.walkMax?X.accelRun:X.accelGround;this.vx=ho(this.vx,f*x,z*e),this.skidEmitted=!1}this.facing=f}else this.vx=ho(this.vx,0,(this.crouch?X.crouchDecel:X.decelGround)*e),this.skidEmitted=!1;else if(f!==0){let z=Math.sign(this.vx)===-f,I=f===this.lastWallJumpDir&&this.wallClimbT<X.wallLock+X.wallReturn?X.wallReturnMul:1;z?this.vx+=f*X.accelAirTurn*I*e:Math.abs(this.vx)<x&&(this.vx=Math.min(Math.abs(this.vx)+X.accelAir*I*e,x)*f),this.facing=f}else this.vx=ho(this.vx,0,X.decelAir*e);this.vx=Nt(this.vx,-X.runMax*1.15,X.runMax*1.15);let T=!this.grounded;this.wallContact=0,T&&this.gp===at&&(f!==0&&this.touchingWall(f,X.wallJumpProbe)?(this.wallContact=f,this.wallPushSide=f,this.wallPushT=0):this.prevWall&&this.touchingWall(this.prevWall,X.wallJumpProbe)?this.wallContact=this.prevWall:this.wallPushT<X.wallCoyote&&this.touchingWall(this.wallPushSide,X.wallJumpProbe)?this.wallContact=this.wallPushSide:this.wallClimbT<.8&&this.touchingWall(-this.lastWallJumpDir,X.wallJumpProbe)&&(this.wallContact=-this.lastWallJumpDir));let d=this.wall;this.wall=0,T&&this.gp===at&&this.vy<.5&&!u&&(f!==0&&this.touchingWall(f,X.wallProbe)?this.wall=f:this.prevWall&&this.wallStickT>0&&this.touchingWall(this.prevWall,X.wallProbe)&&(this.wall=this.prevWall)),this.wall?(f===this.wall?this.wallStickT=X.wallStick:(this.wallStickT-=e,f===-this.wall&&(this.vx=0)),this.prevWall=this.wall,this.lianaCarry=!1,this.facing=-this.wall,d||(this.wallSlideT=0,this.vy<X.wallGrabVy&&(this.vy=Math.max(this.vy,-1.2))),this.wallSlideT+=e,this.vx*this.wall>0&&(this.vx=0),this.moveX(this.wall*(X.wallProbe+.01),o.map)):(this.wallStickT=0,this.wallSlideT=0,this.wallContact||(this.prevWall=0)),this.wall&&p&&(this.wall=0,this.wallStickT=0),this.wall&&this.vy<0&&!this.wallEmitted?(i.emit(me.WALL_SLIDE,{x:this.x,y:this.y,dir:this.wall,active:!0}),this.wallEmitted=!0):(!this.wall||this.vy>=0)&&this.wallEmitted&&(i.emit(me.WALL_SLIDE,{x:this.x,y:this.y,dir:0,active:!1}),this.wallEmitted=!1),this.grounded?(this.sinceGround=0,this.airT=0):(this.sinceGround+=e,this.airT+=e),this.grounded||this.wall?this.peakY=this.y:this.y>this.peakY&&(this.peakY=this.y),h&&(this.gp===Qo||this.gp===co)?this.popArm=!0:this.gp===at&&(this.popArm=!1);let v=this.popArm&&this.gp===$s&&this.raft&&this.popT<=Co.popWindow*(this.game.diff?.bufferMul??1);(this.sincePress<=this.buffer||v)&&!u&&this.gp!==co&&this.gp!==Qo&&(this.grounded&&p&&this.onOneWay&&this.standingOnlyOnOneWay()?this.dropThrough():this.sinceGround<=this.coyote&&!this.jumping&&this.dropT<=0?this.groundJump():T&&(this.wall||this.wallContact&&this.vy<X.wallJumpMaxRise)&&this.wallJump(this.wall||this.wallContact)),h&&this.bounceT<X.stompLateJump&&this.vy>0&&this.vy<X.stompBounceHeld&&(this.vy=X.stompBounceHeld-(X.stompLateJump>0?this.bounceT*X.gravityUp:0),this.jumping=!0,this.sincePress=1),T&&this.gp===at&&!u&&this.dropT<=0&&this.gpLockT<=0?(l&&!this.wall&&(this.gpQueued=!0),this.gpQueued&&(!c||this.wall)&&(this.gpQueued=!1),this.gpQueued&&this.vy<=X.gpRiseMax&&this.airT>.05&&this.startGroundPound()):this.grounded&&(this.gpQueued=!1);let b=X.maxFall;if(this.gp===Qo)this.gpT+=e,this.vy=0,this.gpT>=X.gpHang&&(this.gp=co,this.vy=-X.gpSpeed);else if(this.gp===co)this.vy=-X.gpSpeed,b=X.gpSpeed;else if(this.gp===$s)this.gpT+=e,this.gpT>=X.gpRecover&&(this.gp=at),this.vy-=X.gravityDown*e;else{let z=this.launched&&this.jumpHeld&&Math.abs(this.vy)<X.apexThreshold,I;this.vy>0?I=this.jumping&&!this.jumpHeld?X.gravityCut:z?X.gravityHoldApex:X.gravityUp:I=z?X.gravityHoldApex:X.gravityDown,this.vy-=I*e,this.wall&&this.vy<0&&(b=X.wallSlideMax,this.vy<-b?this.vy=ho(this.vy,-b,90*e):this.vy=Math.max(this.vy,X.wallGrabVy-X.wallSlideAccel*this.wallSlideT))}this.vy<-b&&(this.vy=ho(this.vy,-b,120*e));let w=this.grounded,H=-this.vy,E=this.vx*e,A=this.vy*e,D=Math.max(1,Math.ceil(Math.max(Math.abs(E),Math.abs(A))/zc));this.grounded=!1,this.onOneWay=!1;for(let z=0;z<D;z++)this.moveX(this.vx*e/D,a),this.moveY(this.vy*e/D,a);this.grounded&&!w&&this.onLand(H),this.grounded&&Math.abs(this.vx)>1&&(this.stepAcc+=Math.abs(this.vx)*e,this.stepAcc>1.35&&(this.stepAcc=0,i.emit(me.STEP,{x:this.x,y:this.y,speed:Math.abs(this.vx)}))),this.carryVx&&this.applyCarry(e),!this.grounded&&o.lianas?.length&&this.tryGrabLiana(),this.resolveEnemies(),this.overlapsHazard(a)&&this.hurt(this.x-this.facing,"hazard");let L=o.diff;if(this.doomT>=0){this.doomT+=e,(this.doomT>=qs.fade-1e-9||this.y<-6)&&this.die("pit");return}if(o.level?.def?.fallDoom&&!this.dead&&this.fallIsDoomed()){if(L?.pitRescue&&o.startRescue?.(this))return;this.doomT=0,i.emit(me.DOOM,{x:this.x,y:this.y,vx:this.vx,vy:this.vy});return}if(!(L?.pitRescue&&this.y<L.pitRescueY&&!this.dead&&o.startRescue?.(this))&&(this.y<-6&&this.die("pit"),o.river&&!this.dead&&o.state==="play")){let z=Lr(o.river,this);z&&this.swept(z)}}applyCarry(e){if(this.grounded||this.wall||this.liana){this.carryVx=0;return}let t=this.x,o=this.vx,a=this.carryVx*e;this.moveX(a,this.game.map),Math.abs(this.x-(t+a))>1e-6&&(this.carryVx=0,this.vx=o)}swept(e){let t=this.game;if(e.ashore&&t.startRescue?.(this,{to:{x:e.ashore[0],y:e.ashore[1]},free:!0})){t.events.emit(me.RAFT,{x:this.x,y:this.y,w:0,id:"",phase:"ashore",toX:e.ashore[0],toY:e.ashore[1]});return}t.diff?.pitRescue&&t.startRescue?.(this)||this.die("water")}fallIsDoomed(){let e=this.game,t=e.map,o=qs;if(this.grounded||this.liana||this.vy>=-o.vy||this.y>(e.safeGround?.y??this.y)-o.below)return!1;let a=Math.floor(this.x),i=Math.floor(this.y+1e-6)-1;for(let h=a-o.cols;h<=a+o.cols;h++)if(!(h<0||h>=t.w)){for(let l=Math.min(i,t.h-1);l>=0;l--)if((t.isSolid(h,l)||t.isOneWay(h,l))&&!t.isSolid(h,l+1))return!1}let n=this.x,r=this.y+Q.gripLo,c=this.y+Q.gripHi;for(let h of e.lianas??[]){if(h.dead||h.snapped||Math.abs(h.x-n)>h.len+o.rope+1)continue;let l=h.angleNow();if(la(h.x,h.y,h.x+h.len*Math.sin(l),h.y-h.len*Math.cos(l),n,r,n,c)<=o.rope)return!1}return!0}onLand(e){let t=this.game.events;if(this.jumping=!1,this.launched=!1,this.lianaCarry=!1,this.lastLianaNeedExit=!1,this.lastGroundY=this.y,this.gp===co)this.gp=$s,this.gpT=0,t.emit(me.GROUND_POUND,{x:this.x,y:this.y,phase:"land",impact:1}),this.lastImpact=1,t.emit(me.LAND,{x:this.x,y:this.y,impact:1});else{let o=Nt((this.peakY-this.y-3.5)/5,0,1);this.lastImpact=o,t.emit(me.LAND,{x:this.x,y:this.y,impact:o,fallSpeed:e})}this.sincePress<=this.buffer&&this.gp!==$s&&(this.game.input.held("down")&&this.onOneWay&&this.standingOnlyOnOneWay()||this.groundJump())}groundJump(){if(this.raft&&this.popT<=Co.popWindow*(this.game.diff?.bufferMul??1)){this.popT=9,this.spring(Co.popVel,"pop");return}let e=Math.abs(this.vx),t=X.runJumpBonus*Nt((e-2)/(X.runMax-2),0,1);this.crouch&&this.hasHeadroom(X.height)&&this.setCrouch(!1),this.doJump(X.jumpVel+t,"ground")}wallJump(e){this.vx=-e*X.wallJumpVx,this.facing=-e,this.lastWallJumpDir=e,this.wallLockT=X.wallLock,this.wallStickT=0,this.wall=0,this.prevWall=0,this.wallClimbT=0,this.doJump(X.wallJumpVy,"wall"),this.jumping=!1}doJump(e,t){this.vy=e,this.jumping=!0,this.launched=!0,this.grounded=!1,this.sinceGround=9,this.sincePress=9,this.gp=at,this.gpQueued=!1,this.game.events.emit(me.JUMP,{x:this.x,y:this.y,kind:t})}dropThrough(){this.y-=.02,this.vy=Math.min(this.vy,-1.5),this.grounded=!1,this.onOneWay=!1,this.sinceGround=9,this.sincePress=9,this.dropT=.22,this.jumping=!1,this.launched=!1,this.crouch&&this.hasHeadroom(X.height)&&this.setCrouch(!1)}startGroundPound(){this.gp=Qo,this.gpT=0,this.gpQueued=!1,this.vx=0,this.vy=0,this.jumping=!1,this.launched=!1,this.game.events.emit(me.GROUND_POUND,{x:this.x,y:this.y,phase:"start"})}bounce(){if(this.gp===co||this.gp===Qo)this.gp=at,this.vy=X.gpBounce,this.game.events.emit(me.GROUND_POUND,{x:this.x,y:this.y,phase:"bounce"});else{let e=this.jumpHeld||this.sincePress<=this.buffer;this.vy=e?X.stompBounceHeld:X.stompBounce}this.jumping=!0,this.launched=!0,this.grounded=!1,this.sinceGround=9,this.sincePress=9,this.bounceT=0}spring(e=24,t="spring"){this.vy=e,this.jumping=!1,this.launched=!0,this.grounded=!1,this.sinceGround=9,this.gp=at,this.gpQueued=!1,t==="pop"&&(this.sincePress=9),this.crouch&&this.hasHeadroom(X.height)&&this.setCrouch(!1),this.game.events.emit(me.JUMP,{x:this.x,y:this.y,kind:t})}hurt(e=this.x-this.facing,t="enemy"){if(this.invulnT>0||this.dead)return;let o=this.game,a=o.diff??{};if(!a.invincible){if(this.power>0&&!a.oneHit){this.power=0,this.knockback(e,t);return}if(this.power=0,o.stats&&o.stats.hearts>1){o.loseHeart(),this.knockback(e,t);return}this.die(t)}}knockback(e,t="enemy"){this.liana&&this.leaveLiana("hurt"),this.lianaCarry=!1,this.carryVx=0,this.invulnT=X.hurtInvuln*(this.game.diff?.hurtInvulnMul??1),this.hurtT=0,this.gp=at,this.gpQueued=!1,this.wall=0,this.wallLockT=0,this.vx=Math.sign(this.x-e||-this.facing)*X.hurtKnock,this.vy=9,this.jumping=!1,this.launched=!1,this.grounded=!1,this.sinceGround=9,this.game.events.emit(me.HURT,{x:this.x,y:this.y,cause:t,hearts:this.game.stats?.hearts})}die(e){this.dead||(this.liana&&this.leaveLiana("death"),this.lianaCarry=!1,this.lastLiana=null,this.snapState=null,this.visTh=this.pvisTh=this.visW=0,this.carryVx=0,this.raft=null,this.dead=!0,this.vx=0,this.vy=0,this.gp=at,this.crouch=!1,this.h=X.height,this.game.events.emit(me.DIE,{x:this.x,y:this.y,cause:e}))}resetMotion(){this.liana&&this.leaveLiana("reset"),this.vx=this.vy=0,this.gp=at,this.gpQueued=!1,this.wall=0,this.prevWall=0,this.wallLockT=0,this.wallStickT=0,this.wallClimbT=9,this.wallPushT=9,this.lastWallJumpDir=0,this.jumping=this.launched=!1,this.sinceGround=1,this.sincePress=1,this.dropT=0,this.hurtT=9,this.bounceT=9,this.crouch=!1,this.h=X.height,this.skid=!1,this.peakY=-1/0,this.lianaCarry=!1,this.lastLiana=null,this.lastLianaNeedExit=!1,this.snapState=null,this.gpLockT=0,this.visTh=this.pvisTh=this.visW=0,this.doomT=-1,this.carryVx=0,this.raft=null,this.popT=9}animState(e=!1,t=void 0){let o=this._anim;o.vx=this.vx,o.vy=this.vy,o.grounded=this.grounded,o.runSpeed=X.runMax,o.wall=this.wall&&this.vy<.5?this.wall:0,o.skid=this.skid,o.crouch=this.crouch&&this.grounded,o.groundPound=this.gp,o.glide=!1,o.hurt=e||this.hurtT<.25,o.pose=t,o.landImpact=this.lastImpact,o.swingTh=this.visTh;let a=this.liana;if(a){let i=this._animLiana,n=a.e,r=a.r+Q.comOff;i.th=a.th,i.w=a.w,i.vt=a.w*r,i.r=a.r,i.amp=a.amp,i.pump=a.pump,i.climb=a.climb,i.slide=a.slide,i.fray01=n.fray?Math.min(1,n.frayT/(n.fray*(this.game.diff?.frayMul??1))):0,i.facing=a.facing,i.catchT=a.t,o.liana=i}else o.liana=null;return this.lianaLaunchT<.35?(this._animLaunch.t=this.lianaLaunchT,this._animLaunch.top=this.lianaLaunchTop,o.lianaLaunch=this._animLaunch):o.lianaLaunch=null,o.lianaDrop=this.lianaDropT<.2?this.lianaDropT:-1,o}tryGrabLiana(){let e=this.game;if(this.grounded||this.dead||this.gp!==at||this.hurtT<X.hurtLock||e.state!=="play"||this.doomT>=0)return!1;if(this.carryVx){let c=this.carryVx;this.vx+=c,this.carryVx=0;let h=this.tryGrabLiana();return h||(this.vx-=c,this.carryVx=c),h}let t=Q.grabR*(e.diff?.lianaGrabMul??1),o=this.x,a=this.y+Q.gripLo,i=this.y+Q.gripHi,n=null,r=1/0;for(let c of e.lianas){if(c.dead||Math.abs(c.x-o)>c.len+2)continue;let h=c.angleNow(),l=la(c.x,c.y,c.x+c.len*Math.sin(h),c.y-c.len*Math.cos(h),o,a,o,i);if(c===this.lastLiana){let u=this.lastLianaT<this.lastLianaLock||this.lastLianaNeedExit&&!this.lastLianaExited;if(l>t&&(this.lastLianaExited=!0),u)continue}c.snapped||l>t||l>=r||(n=c,r=l)}return n?this.grabLiana(n):!1}grabLiana(e){let t=this.game,o=t.events,a=e.angleNow(),i=Math.sin(a),n=-Math.cos(a),r=Nt((this.x-e.x)*i+(this.y+Q.handY-e.y)*n,Q.rMin,e.len-Q.tipGrip);if(!this.bodyFreeAt(e,a,r))return!1;let c=r+Q.comOff,h=this.vx,l=this.vy,u=e.driven?e.angVelAt(t.t):Ar((h*Math.cos(a)+l*Math.sin(a))/c,a,c,Q.thetaEntryMax*zt),f=e.driven?e.A:lo(a,u,c),p=Math.abs(h)>1?Math.sign(h):this.facing;this.liana={e,r,th:a,w:u,t:0,amp:f,vb:e.driven?e.A*e.W*c:Ks(f,c),sinceApex:9,apexDir:0,idleT:0,tipDownT:0,facing:p,facingEMA:p,catchV:Math.hypot(h,l),pump:0,climb:!1,slide:!1,bumpT:9},this.grounded=!1,this.onOneWay=!1,this.sinceGround=9,this.sincePress=9,this.jumping=!1,this.launched=!1,this.lianaCarry=!1,this.gp=at,this.gpQueued=!1,this.skid=!1,this.wallEmitted&&(o.emit(me.WALL_SLIDE,{x:this.x,y:this.y,dir:0,active:!1}),this.wallEmitted=!1),this.wall=0,this.prevWall=0,this.wallContact=0,this.wallStickT=0,this.wallLockT=0,this.lastWallJumpDir=0,this.wallClimbT=9,this.setCrouch(!1),this.snapState=null,this.facing=p;let m=this.x,x=this.y;this.placeOnLiana(e,this.liana),this.lianaSnapX=m-this.x,this.lianaSnapY=x-this.y,this.lianaCatchT=t.t,this.setSwingVelocity(this.liana),this.visTh=a,this.visW=0,e.loaded=!0;let T=e.x+r*i,d=e.y+r*n;return o.emit(me.LIANA,{x:this.x,y:this.y,phase:"grab",id:e.id,speed01:Nt(this.liana.catchV/14,0,1),hx:T,hy:d}),!0}stepLiana(e,t,o,a,i,n){let r=this.game,c=r.events,h=this.liana,l=h.e;h.t+=e,h.sinceApex+=e;let u=Math.abs(o)<Q.vertMaxX;if(n&&h.t>=Q.grabSettle){i&&u?this.dropFromLiana("jump"):this.launchFromLiana(h,o);return}let f=h.r>=l.len-Q.tipGrip-1e-9;if(i&&u&&f){if(h.tipDownT+=e,h.tipDownT>=Q.tipDropHold-1e-9){this.dropFromLiana("tip");return}}else h.tipDownT=0;let p=t.held("up");if(h.climb=!1,h.slide=!1,u&&p!==i){let H=Nt(h.r+(p?-Q.climbUp*(a?Q.climbRunMul:1):Q.slideDown)*e,Q.rMin,l.len-Q.tipGrip);H!==h.r&&this.bodyFreeAt(l,h.th,H)&&(l.driven||(h.w=Math.sign(h.w)*ra(h.th,lo(h.th,h.w,h.r+Q.comOff),H+Q.comOff)),h.r=H,h.climb=p,h.slide=!p)}let m=h.climb||h.slide,x=h.r+Q.comOff,T=h.w,d=h.th,v=Math.abs(o)>Q.pumpDeadX&&!m?Math.sign(o):0;if(h.pump=v,h.idleT=v||m?0:h.idleT+e,l.driven)h.th=l.angleAt(r.t),h.w=l.angVelAt(r.t),h.amp=l.A,h.vb=l.A*l.W*x;else{let H=Math.min(1,1.25*Math.abs(o)),E=v?Q.dampPump:Q.dampIdle+(Q.dampSettle-Q.dampIdle)*Nt((h.idleT-Q.settleAfter)/Q.settleRamp,0,1),A=-(Q.g/x)*Math.sin(h.th)-E*h.w;v&&(v*h.w>=0||Math.abs(h.w)<Q.pumpStartW)&&lo(h.th,h.w,x)<(l.pumpMax??Q.thetaMax)*zt&&(A+=Q.pumpA*H*v/x),h.w+=A*e,h.th+=h.w*e,h.amp=lo(h.th,h.w,x),h.vb=Ks(h.amp,x)}T&&Math.sign(h.w)!==Math.sign(T)&&(h.apexDir=Math.sign(T),h.sinceApex=0);let g=Math.abs(o)>Q.pumpDeadX?Math.sign(o):0;g&&(h.facingEMA+=(g-h.facingEMA)*(1-Math.exp(-e/Q.facingTau)),h.facingEMA*h.facing<-Q.facingFlip&&(h.facing=-h.facing)),this.facing=h.facing,h.bumpT+=e,this.placeOnLiana(l,h);let b=h.w*x;if(this.bodyFree()){if(i&&u&&Math.abs(b)<Q.dismountSpeed){let H=this.lianaFloor(Q.dismountGap,0);if(H!==null&&this.dismountLiana(H))return}}else{let H=this.lianaFloor(0,.6);if(H!==null&&Math.abs(b)<Q.dismountSpeed&&this.dismountLiana(H))return;if(h.th=d,this.placeOnLiana(l,h),l.driven){this.setSwingVelocity(h),this.dropFromLiana("bump",!1);return}h.w=-T*Q.bumpRestitution,h.amp=lo(h.th,h.w,x),h.vb=Ks(h.amp,x),h.bumpT>=.25&&(h.bumpT=0,c.emit(me.LIANA,{x:this.x,y:this.y,phase:"bump",id:l.id}))}this.setSwingVelocity(h),this.grounded=!1,this.visTh=h.th,this.visW=0,this.resolveEnemies(),this.overlapsHazard(r.map)&&this.hurt(this.x-this.facing,"hazard");let w=r.diff;w?.pitRescue&&this.y<w.pitRescueY&&!this.dead&&r.startRescue?.(this)||this.y<-6&&this.die("pit")}placeOnLiana(e,t){let o=t.r+Q.bodyMid;this.x=e.x+o*Math.sin(t.th),this.y=e.y-o*Math.cos(t.th)-X.height/2}setSwingVelocity(e){let t=e.w*(e.r+Q.bodyMid);this.vx=t*Math.cos(e.th),this.vy=t*Math.sin(e.th)}bodyFreeAt(e,t,o){let a=o+Q.bodyMid,i=e.x+a*Math.sin(t),n=e.y-a*Math.cos(t)-X.height/2,r=this.game.map,c=X.width/2,h=Math.floor(i-c+.001),l=Math.floor(i+c-.001);for(let u=Math.floor(n+.001);u<=Math.floor(n+X.height-.001);u++)for(let f=h;f<=l;f++)if(r.isSolid(f,u))return!1;return!0}lianaFloor(e,t){let o=this.game.map,a=X.width/2,i=Math.floor(this.x-a+.001),n=Math.floor(this.x+a-.001);for(let r=Math.floor(this.y+t-.001);r>=Math.floor(this.y-e);r--)for(let c=i;c<=n;c++){if(!o.isSolid(c,r))continue;let h=r+1;return h-this.y<=t+1e-9&&this.y-h<=e+1e-9?h:null}return null}leaveLiana(e){let t=this.liana;if(!t)return;let o=t.e;this.liana=null,o.loaded=!1,e!=="snap"&&o.onRelease?.(t.th,t.w),this.lastLiana=o,this.lastLianaT=0,this.lastLianaLock=e==="hurt"?Q.regrabHurt:Q.regrabSame,this.lastLianaNeedExit=e==="drop"||e==="dismount",this.lastLianaExited=!1,this.peakY=this.y,this.visW=0}launchFromLiana(e,t,o=!1){let a=this.game,i=a.events,n=e.e,r=zr(e,t,a.diff?.coyoteMul??1);o?this.snapState=null:this.leaveLiana("launch"),this.vx=Nt(r.vx,-X.runMax*1.15,X.runMax*1.15),this.vy=r.vy,this.grounded=!1,this.jumping=!1,this.launched=!0,this.lianaCarry=!0,this.sinceGround=9,this.sincePress=9,this.peakY=this.y,this.facing=r.d,this.gp=at,this.gpQueued=!1,this.lianaLaunchT=0,this.lianaLaunchTop=r.top,i.emit(me.JUMP,{x:this.x,y:this.y,kind:"liana"}),i.emit(me.LIANA,{x:this.x,y:this.y,phase:"launch",id:n?.id,top:r.top,perfect:r.perfect,speed:Math.hypot(r.vx,r.vy),d:r.d})}dropFromLiana(e,t=!0){let o=this.liana,a=o.e,i=o.w*(o.r+Q.comOff);this.leaveLiana("drop"),t?(this.vx=i*Math.cos(o.th)*Q.dropVxMul,this.vy=Math.min(i*Math.sin(o.th),0)):(this.vx*=Q.dropVxMul,this.vy=Math.min(this.vy,0)),this.grounded=!1,this.jumping=!1,this.launched=!1,this.lianaCarry=!1,this.sincePress=9,this.gpQueued=!1,this.gpLockT=Q.gpLockAfterDrop,this.lianaDropT=0,this.game.events.emit(me.LIANA,{x:this.x,y:this.y,phase:e==="bump"?"bump":"drop",id:a.id,kind:e})}dismountLiana(e){let t=this.liana,o=t.e,a=this.y,i=t.w*(t.r+Q.comOff)*Math.cos(t.th);return this.y=e,this.bodyFree()?(this.leaveLiana("dismount"),this.vx=i,this.vy=0,this.grounded=!0,this.onOneWay=!1,this.jumping=!1,this.launched=!1,this.sincePress=9,this.visTh=0,this.visW=0,this.game.events.emit(me.LIANA,{x:this.x,y:this.y,phase:"dismount",id:o.id}),this.peakY=this.y,this.onLand(0),!0):(this.y=a,!1)}onLianaSnap(e){let t=this.liana;if(!t||t.e!==e)return;let o=t.w*(t.r+Q.comOff);this.leaveLiana("snap"),this.snapState={...t},this.snapT=0,this.vx=Nt(o*Math.cos(t.th),-X.runMax*1.15,X.runMax*1.15),this.vy=o*Math.sin(t.th),this.grounded=!1,this.jumping=!1,this.launched=!1,this.lianaCarry=!1,this.sinceGround=9}settleSwingTilt(e){this.visW+=(-400*this.visTh-40*this.visW)*e,this.visTh+=this.visW*e,Math.abs(this.visTh)<1e-4&&Math.abs(this.visW)<.001&&(this.visTh=this.visW=0)}resolveEnemies(){let e=this.game.entities;for(let t=0;t<e.length;t++){let o=e[t];!o.isEnemy||o.dead||o.deadT>=0||this.dead||this.resolveEnemyContact(o)}}resolveEnemyContact(e){if(this.dead||e.dead||e.deadT>=0||e._stompF===this.frame)return null;let t=X.width/2,o=e.w/2,a=e.x-o,i=e.x+o,n=e.y,r=e.y+e.h;if(this.x+t+.16<a||this.x-t-.16>i||this.y>r+.04||this.y+this.h<n)return null;let c=this.vy<=0||this.gp===co||this.py>this.y,h=r-Math.max(.3,e.h*.5);return!this.liana&&e.stompable!==!1&&c&&this.py>=h&&this.y<=r+.04?(this.y=Math.max(this.y,r),e._stompF=this.frame,this.game.stomp(e,this),"stomp"):e.harmless||this.invulnT>0?null:this.x+t-.08>a+.12&&this.x-t+.08<i-.12&&this.y<r-.12&&this.y+this.h-.1>n?(this.hurt(e.x,"enemy"),this.dead||this.moveX(e.x+Math.sign(this.x-e.x||1)*(o+t+.02)-this.x,this.game.map),"hurt"):null}setCrouch(e){e!==this.crouch&&(this.crouch=e,this.h=e?X.crouchHeight:X.height)}hasHeadroom(e){let t=this.game.map,o=X.width/2,a=Math.floor(this.x-o+.001),i=Math.floor(this.x+o-.001),n=Math.floor(this.y+.001),r=Math.floor(this.y+e-.001);for(let c=n;c<=r;c++)for(let h=a;h<=i;h++)if(t.isSolid(h,c))return!1;return!0}standingOnlyOnOneWay(){let e=this.game.map,t=X.width/2,o=Math.floor(this.y-.01),a=Math.floor(this.x-t+.001),i=Math.floor(this.x+t-.001),n=!1;for(let r=a;r<=i;r++){if(e.isSolid(r,o))return!1;e.isOneWay(r,o)&&(n=!0)}return n}touchingWall(e,t){if(!e)return!1;let o=X.width/2,a=e>0?this.x+o+t:this.x-o-t,i=Math.floor(a),n=Math.floor(this.y+.2),r=Math.floor(this.y+this.h-.2);for(let c=n;c<=r;c++)if(this.game.map.isSolid(i,c))return!0;return!1}moveX(e,t){if(e===0)return;let o=X.width/2;this.x+=e;let a=Math.floor(e>0?this.x+o:this.x-o),i=Math.floor(this.y+.001),n=Math.floor(this.y+this.h-.001),r=-1,c=!0;for(let h=i;h<=n;h++)t.isSolid(a,h)&&(r<0&&(r=h),h!==i&&(c=!1));if(!(r<0)){if(c&&r===i&&i+1-this.y<=X.ledgeAssist&&this.vy<=1&&!this.grounded){let h=this.y;if(this.y=i+1,this.hasHeadroom(this.h)&&this.hasHeadroomAt(a,this.y)){this.vy>0&&(this.vy=0);return}this.y=h}this.x=e>0?a-o-1e-4:a+1+o+1e-4,this.vx=0}}hasHeadroomAt(e,t){let o=this.game.map;for(let a=Math.floor(t+.001);a<=Math.floor(t+this.h-.001);a++)if(o.isSolid(e,a))return!1;return!0}moveY(e,t){let o=X.width/2,a=this.y,i=Math.floor(this.x-o+.001),n=Math.floor(this.x+o-.001);if(e<0){this.y+=e;let r=Math.floor(this.y),c=!1,h=!0;for(let l=i;l<=n;l++)t.isSolid(l,r)?(c=!0,h=!1):t.isOneWay(l,r)&&a>=r+1-.001&&this.dropT<=0&&(c=!0);c&&(this.y=r+1,this.vy=0,this.grounded=!0,this.onOneWay=h)}else if(e>0){this.y+=e;let r=Math.floor(this.y+this.h),c=t.isSolid(i,r),h=n!==i&&t.isSolid(n,r);if(!c&&!h)return;if(i!==n&&c!==h){let f=c?i:n,p=c?i+1-(this.x-o):this.x+o-n,m=t.get(f,r)===Le.BLOCK?X.blockNudge:X.cornerNudge;if(p<m){let x=this.x;if(this.x+=c?p+.001:-(p+.001),this.bodyFree())return;this.x=x}}this.y=r-this.h-1e-4,this.vy=0;let l=Math.floor(this.x),u=l===i&&c||l===n&&h?l:c?i:n;this.game.onHeadBump?.(u,r,this)}else{let r=Math.floor(this.y-.01);for(let c=i;c<=n;c++){if(t.isSolid(c,r)){this.grounded=!0,this.onOneWay=!1;break}t.isOneWay(c,r)&&Math.abs(this.y-(r+1))<.01&&this.dropT<=0&&(this.grounded=!0,this.onOneWay=!0)}}}bodyFree(){let e=this.game.map,t=X.width/2,o=Math.floor(this.x-t+.001),a=Math.floor(this.x+t-.001),i=Math.floor(this.y+.001),n=Math.floor(this.y+this.h-.001);for(let r=i;r<=n;r++)for(let c=o;c<=a;c++)if(e.isSolid(c,r))return!1;return!0}overlapsHazard(e){let t=X.width/2;for(let o=Math.floor(this.y+.05);o<=Math.floor(this.y+this.h-.05);o++)for(let a=Math.floor(this.x-t+.1);a<=Math.floor(this.x+t-.1);a++)if(e.isHazard(a,o))return!0;return!1}};function ho(s,e,t){return s<e?Math.min(s+t,e):Math.max(s-t,e)}function Nt(s,e,t){return s<e?e:s>t?t:s}var ha=33,uo=Math.tan(we.degToRad(ha/2)),Lc=we.degToRad(ha/2),Pc=Q.releaseVyMin*Q.releaseVyMin/(2*X.gravityUp)+.4,Pr=10,Dc=11.5,Gc=38,ca=.28,Fc=6.3,Dr=new K,Bc=10,Gr=1.35,Wc=8,Nc=11,Oc=2.4,Uc=.045,Fr=.3,Vc=-.15,Ic=4.2+X.height+.5;function ts(s,e,t,o,a,i,n){if(n<=0)return s;let r=2/a,c=r*n,h=1/(1+c+.48*c*c+.235*c*c*c),l=s-e,u=i*a;l=Math.max(-u,Math.min(u,l));let f=s-l,p=(t[o]+r*l)*n;t[o]=(t[o]-r*p)*h;let m=f+(l+p)*h;return e-s>0==m>e&&(m=e,t[o]=(m-e)/n),m}var Xs=class{constructor(e){this.cam=new Ja(ha,e,1,700),this.focus=new K,this.look=0,this.lookDir=1,this.dirHold=0,this.vel={look:0,y:0,zoom:0},this.zoom=1,this.zoomT=1,this.revealY=1/0,this.lip=null,this.baseY=0,this.trauma=0,this.dist=16.5,this.halfH=5,this.halfW=8,this.t=0,this.bands={top:0,bottom:0},this.feetF=ca,this.pose0={p:new K,l:new K,r:0},this.pose1={p:new K,l:new K,r:0},this.manual=!1,this.setAspect(e)}setBands({top:e=0,bottom:t=0}={}){return e=Math.max(0,Math.min(.3,+e||0)),t=Math.max(0,Math.min(.4,+t||0)),Math.abs(e-this.bands.top)<.001&&Math.abs(t-this.bands.bottom)<.001?!1:(this.bands={top:e,bottom:t},this.setAspect(this.cam.aspect),!0)}setAspect(e){this.cam.aspect=e;let{top:t,bottom:o}=this.bands;this.feetF=o>0?Math.max(ca,o+.08):ca;let i=(o>0?Math.max(Pr,Fc/Math.max(.4,1-t-this.feetF)):Pr)/(2*uo),n=Dc/(2*uo*e);this.dist0=Math.min(Gc,Math.max(i,n)),this.applyZoom(),this.cam.updateProjectionMatrix()}applyZoom(){this.dist=this.zoom===1?this.dist0:this.dist0*this.zoom,this.halfH=uo*this.dist,this.halfW=this.halfH*this.cam.aspect}shake(e){this.trauma=Math.min(1,this.trauma+e)}snap(e,t){this.revealY=1/0,this.lip=null,(this.zoom!==1||this.zoomT!==1)&&(this.zoom=this.zoomT=1,this.vel.zoom=0,this.applyZoom()),this.lookDir=e.facing||1,this.dirHold=0,this.look=this.targetLook(e),this.vel.look=0,this.vel.y=0,this.baseY=e.y,this.focus.set(e.x+this.look,e.y+this.frameOffset(),0),this.update(0,e,t)}frameOffset(){return this.bands.bottom>0?this.halfH*(1-2*this.feetF)-.6:this.halfH*.44}feetFirstBase(e,t){let o=e.y-t-Q.handY,a=this.bands.bottom>0?this.feetF:.23,i=Math.max(.05,this.bands.top),n=e.y+1-2*uo*this.dist0*(1-i-a);return o+Math.min(Math.max(n-o,0),Q.camAnchorLift)}frameOffsetAt(e){let t=uo*this.dist0*e;return this.bands.bottom>0?t*(1-2*this.feetF)-.6:t*.44}edgeY(e,t,o){let a=this.dist0*t,i=Math.atan2(1.6,a);return e+2.2+o*a*Math.tan(Lc-o*i)}revealFor(e,t,o,a,i,n){let r=i?.map;if(!r)return null;a=a||1;for(let u of n??[])if(u!==e&&!u.snapped&&(u.x-e.x)*a>=3&&(u.x-e.x)*a<=10.5)return null;let c=e.y-t-Q.handY,h=null;for(let u=5;u<=10;u++){let f=Math.floor(e.x+a*u);for(let p=Math.min(r.h-1,Math.floor(c+2));p>=0;p--)if((r.isSolid(f,p)||r.isOneWay(f,p))&&!r.isSolid(f,p+1)){(h===null||p+1>h)&&(h=p+1);break}}if(h===null)return null;let l=e.y-(t+Q.bodyMid)*Math.cos(Math.max(o,30*Math.PI/180))+X.height/2;return{land:h,top:h>=c-6?l+Pc+.8:l+.3}}applyReveal(e,t){if(!e||e.land>=this.edgeY(t+this.frameOffsetAt(1),1,-1))return;let o=e.land-.3,a=n=>this.edgeY(0,n,1)-this.edgeY(0,n,-1),i=1;for(;i<Q.camRevealZoom&&a(i)<e.top-o;)i=Math.min(Q.camRevealZoom,i+.01);this.zoomT=i,this.revealY=a(i)>=e.top-o?o-this.edgeY(0,i,-1):e.top-this.edgeY(0,i,1)}lipFor(e){let t=e.game,o=t?.river;if(!o?.lips.length)return null;let a=e.raft;if(a){let i=a.reach;if(a.state==="fall"||a.state==="plunge")return o.lips.find(r=>r.lower===i)??this.lip;let n=i?.lip;return n&&(a.state==="tip"||n.x-e.x<=Bc&&n.x-e.x>=-1)?n:a.state==="float"&&this.lip&&this.lip.lower===i&&a.z<0?this.lip:null}return!e.grounded&&(e.carryVx||this.lip)&&!e.liana?this.lip:null}applyLip(e){let t={land:e.lower.deck-.7,top:e.upper.deck+Ic},o=t.land-.3,a=n=>this.edgeY(0,n,1)-this.edgeY(0,n,-1),i=1;for(;i<Gr&&a(i)<t.top-o;)i=Math.min(Gr,i+.01);this.zoomT=i,this.revealY=a(i)>=t.top-o?o-this.edgeY(0,i,-1):t.top-this.edgeY(0,i,1)}arenaFrame(e,t){let o=e.cfg,a=o.door[0],i=o.floor[1]+3,n=e.F,r=(a+i)/2,c=this.bands.bottom>0?1.35:2.4,h=(i-a)/2/(uo*this.dist0*this.cam.aspect),l=Math.min(c,Math.max(1,h));e.state==="trans23"&&(l=Math.min(c*1.1,l*1.1));let u=uo*this.dist0*l*this.cam.aspect,f=u>=(i-a)/2-.01,p=f||e.state==="trans23"?r:Math.max(a+u-.5,Math.min(i-u+.5,t.x));e.phase===3&&/^(lean|vuln3|hit3|ungrip|unhit3)$/.test(e.state)&&(p+=(e.gside||1)<0?-Fr:Vc);let m=this.bands.bottom>0?1.9:1.6,x=n+m;return e.state==="intro"?x=n+2+m*.5:e.state==="trans23"?x=n-1:e.phase===2?x=n+.5+m:e.phase===3&&(t.y<n+7.5?x=n+1:t.grounded?x=t.y+m:x=Math.max(n+1,this.baseY,t.wall||t.wallClimbT<.5?t.y+.9:t.y-3.4)),{x:p,baseY:x,zoom:l,fit:f}}touchAhead(e,t){let o=t?.map;if(!o||e.raft)return 0;let a=this.edgeY(0,this.zoom,1)-this.edgeY(0,this.zoom,-1),i=Math.max(.05,this.bands.top),n=this.bands.bottom,r=(this.feetF-n)*a-.3,c=(1-i-this.feetF)*a,h=Math.max(0,(this.feetF-n-.02)*a),l=this.lookDir||1,u=e.y,f=Math.floor(u+.01),p=(d,v,g)=>{for(let b=v;b>=g;b--)if((o.isSolid(d,b)||o.isOneWay(d,b))&&!o.isSolid(d,b+1)&&!o.isSolid(d,b+2))return b+1;return null},m=Wc+Math.min(6,Math.floor(Math.abs(e.vx)*.6)),x=null,T=!1;for(let d=1;d<=Math.max(Nc,m);d++){let v=Math.floor(e.x)+l*d;if(v<0||v>=o.w)break;let g=p(v,f+6,f+3);if(g!==null&&g-u>=3.5){if(x!==null)break;return Math.max(0,Math.min(h,g+1-u-c))}let b=!0;for(let H=f;H<=f+6&&b;H++)b=o.isSolid(v,H);if(b)break;if(T||x!==null||d>m)continue;if(o.isSolid(v,f)||o.isSolid(v,f+1)){T=!0;continue}let w=p(v,f+2,f-5);if(w!==null){if(w>u+.5){T=!0;continue}u-w>=1.2&&u-w<=4.5&&(x=w)}}return x===null?0:-Math.max(0,Math.min(Oc,u-x-r))}targetLook(e){let t=Math.min(1,Math.abs(e.vx)/10.2),o=Math.min(this.halfW*.16,2.2),a=Math.min(this.halfW*.14,2);return this.lookDir*(o+a*t)}update(e,t,o){if(this.t+=e,!t.dead&&!(t.doomT>=0)){let l,u,f=t.game?.boss?.arena?t.game.boss:null;if(f){let g=this.arenaFrame(f,t);this.revealY=1/0,this.zoomT=g.zoom,this.look=ts(this.look,0,this.vel,"look",.55,4.5,e),this.focus.x+=(g.x-this.focus.x)*(1-Math.exp(-(g.fit?3:8)*e)),this.baseY=g.baseY,l=.3,u=18}else if(t.liana){let g=t.liana,b=g.e;this.lookDir=g.facing,this.dirHold=0;let w=Math.min(this.halfW*.16,2.2),H=Math.min(this.halfW*.14,2);this.look=ts(this.look,this.lookDir*(w+H*.6),this.vel,"look",.55,4.5,e);let E=b.x+.35*(t.x-b.x)+this.look;this.focus.x+=(E-this.focus.x)*(1-Math.exp(-4*e)),this.baseY=this.feetFirstBase(b,g.r),this.revealY=1/0,this.zoomT=1,this.applyReveal(this.revealFor(b,g.r,g.amp,g.facing,o,t.game?.lianas),this.baseY),l=.35,u=18}else{let g=Math.abs(t.vx)>1.2?Math.sign(t.vx):0;g&&g!==this.lookDir?(this.dirHold+=e*(Math.abs(t.vx)>7?2:1),this.dirHold>.28&&(this.lookDir=g,this.dirHold=0)):this.dirHold=Math.max(0,this.dirHold-e*2),this.lip=this.lipFor(t);let b=t.game?.frameHook?.(this,t)??null,w=this.lip?0:b?.look?Math.max(b.look[0],Math.min(b.look[1],this.targetLook(t))):this.targetLook(t);this.look=ts(this.look,w,this.vel,"look",this.lip?.4:.55,4.5,e);let H=b?.x??t.x+this.look;this.focus.x+=(H-this.focus.x)*(1-Math.exp(-10*e));let E=t.wall||t.wallClimbT<.5,A=t.grounded&&this.bands.bottom>0?this.touchAhead(t,o):0;t.grounded?this.baseY=t.y+A:E?this.baseY=Math.max(this.baseY,t.y+.9):t.y>this.baseY+3.4?this.baseY=t.y-3.4:t.y<this.baseY-.8&&(this.baseY=t.y+.8),b?.baseY!=null&&(this.baseY=b.baseY);let D=!t.grounded&&t.vy<-10;if(l=D?.12:E?.16:t.grounded?A<-.2&&Math.abs(t.vx)>3?.15:.28:.4,u=D||E?40:18,this.lip)this.revealY=1/0,this.applyLip(this.lip);else if(t.grounded||t.wall||b?.zoom)this.zoomT=b?.zoom??1,this.revealY=1/0;else if(t.lianaCarry&&this.revealY===1/0){let L=null;for(let z of t.game?.lianas??[])!z.snapped&&z!==t.lastLiana&&(z.x-t.x)*this.lookDir>.5&&(z.x-t.x)*this.lookDir<=10.5&&(!L||(z.x-t.x)*this.lookDir<(L.x-t.x)*this.lookDir)&&(L=z);if(L){let z=this.revealFor(L,Q.rMin,Q.thetaEntryMax*Math.PI/180,this.lookDir,o,t.game.lianas);z&&(z.top=Math.max(z.top,t.y+(t.vy>0?t.vy*t.vy/(2*X.gravityUp)+.3:0)+X.height+.3)),this.applyReveal(z,this.feetFirstBase(L,Q.rMin))}}}this.revealY<1/0&&(l=Math.min(l,.22)),this.zoom!==this.zoomT&&(this.zoom=ts(this.zoom,this.zoomT,this.vel,"zoom",.2,3,e),Math.abs(this.zoom-this.zoomT)<1e-4&&(this.zoom=this.zoomT,this.vel.zoom=0),this.applyZoom());let p=t.liana&&this.revealY<1/0?this.revealY:Math.min(this.baseY+this.frameOffset(),this.revealY);this.focus.y=ts(this.focus.y,p,this.vel,"y",l,u,e);let m=this.revealY<1/0?.02:Math.max(.05,this.bands.top),x=Math.max(.1,this.bands.bottom+.02),T=this.bands.bottom>0?.6:0,d=t.y+1.4-this.halfH*(1-2*m),v=t.y+this.halfH*(1-2*x)-T;f&&this.bands.bottom>0&&f.phase<=2&&f.state!=="trans23"&&(v=Math.max(d,Math.min(v,f.F+this.halfH*(1-2*(this.bands.bottom+Uc))-T))),this.focus.y<d&&(this.focus.y=d,this.vel.y=Math.max(0,this.vel.y)),this.focus.y>v&&(this.focus.y=v,this.vel.y=Math.min(0,this.vel.y))}if(o){let l=o.width??0,u=t.game?.boss?.arena&&t.game.boss.phase===3?Fr:0,f=this.halfW-.5-u,p=Math.max(f,l-this.halfW+.5+u);this.focus.x=we.clamp(this.focus.x,f,p);let m=this.halfH-.6-1.2,x=Math.max(m,(o.height??18)+3-this.halfH);this.focus.y=we.clamp(this.focus.y,m,x)}this.trauma=Math.max(0,this.trauma-e*1.6);let a=this.trauma*this.trauma,i=this.t,n=a*.45*(Math.sin(i*47.3)*.7+Math.sin(i*83.1+.7)*.3),r=a*.35*(Math.sin(i*41.7+1.3)*.7+Math.sin(i*71.9)*.3),c=this.pose0,h=this.pose1;c.p.copy(h.p),c.l.copy(h.l),c.r=h.r,h.p.set(this.focus.x+n,this.focus.y+2.2+r,this.dist),h.l.set(this.focus.x+n*.5,this.focus.y+.6+r*.5,0),h.r=a*.012*Math.sin(i*37),e<=0&&(c.p.copy(h.p),c.l.copy(h.l),c.r=h.r),this.interpolate(1)}interpolate(e){if(this.manual)return;let t=this.pose0,o=this.pose1;this.cam.position.lerpVectors(t.p,o.p,e),Dr.lerpVectors(t.l,o.l,e),this.cam.lookAt(Dr),this.cam.rotation.z+=t.r+(o.r-t.r)*e}};var Js=null,ua=null;function jc(){if(Js)return{geo:Js,mats:ua};let s=[],e=.36,t=.09,o=[[0,t*.55],[.12,t*.55],[.15,t*.35],[.24,t*.32],[.27,t*.5],[.31,t*.62],[e,t*.45],[e+.02,0],[e,-t*.45],[.31,-t*.62],[.27,-t*.5],[.24,-t*.32],[.15,-t*.35],[.12,-t*.55],[0,-t*.55]];for(let[h,l]of o.slice().reverse())s.push(new ze(h,l));let a=new $a(s,20);a.rotateX(Math.PI/2);let i=new Gt,n=5;for(let h=0;h<=n*2;h++){let l=h/(n*2)*Math.PI*2+Math.PI/2,u=h%2===0?.13:.065,f=Math.cos(l)*u,p=Math.sin(l)*u;h===0?i.moveTo(f,p):i.lineTo(f,p)}let r=new xs(i,{depth:.012,bevelEnabled:!0,bevelThickness:.012,bevelSize:.012,bevelSegments:1});r.translate(0,0,t*.52);let c=r.clone();return c.rotateY(Math.PI),Js={body:a,emblem:r,emblem2:c},ua={gold:De({color:G.gold,rim:1.1,rimColor:16775104,spec:.7,softSpec:!0,emissive:7027200,emissiveIntensity:.25}),emblem:De({color:G.goldLight,rim:1,spec:.75,softSpec:!0,emissive:8015872,emissiveIntensity:.3})},{geo:Js,mats:ua}}var os=null;function Yc(){if(os)return os;let{geo:s}=jc(),e=new j(G.gold),t=new j(G.goldLight),o=(a,i)=>{let n=a.index?a.toNonIndexed():a.clone();for(let c of Object.keys(n.attributes))c!=="position"&&c!=="normal"&&n.deleteAttribute(c);let r=new Float32Array(n.attributes.position.count*3);for(let c=0;c<r.length;c+=3)r[c]=i.r,r[c+1]=i.g,r[c+2]=i.b;return n.setAttribute("color",new be(r,3)),n};return os=He([o(s.body,e),o(s.emblem,t),o(s.emblem2,t)],!1),os.userData.persistent=!0,os}function Kc(s,e){return new Ce({uniforms:{uColor:{value:new j(s)},uThickness:{value:e}},vertexShader:`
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
      }`,side:yo,polygonOffset:!0,polygonOffsetFactor:2,polygonOffsetUnits:4})}var Br=new je,Wr=new Ze,$c=new K,qc=new K,Xc=new K(0,1,0),is=class s{constructor({shadows:e=!0,capacity:t=256}={}){this.coins=[],this.capacity=t,this.scale=1;let o=Yc(),a=De({vertexColors:!0,rim:1.1,rimColor:16775104,spec:.7,softSpec:!0,emissive:7027200,emissiveIntensity:.28});this.mesh=new et(o,a,t),this.hull=new et(o,Kc(8010240,.012),t),this.hull.instanceMatrix=this.mesh.instanceMatrix,this.hull.userData.isOutline=!0;for(let i of[this.mesh,this.hull])i.count=0,i.frustumCulled=!1,i.matrixAutoUpdate=!1,i.instanceMatrix.setUsage(Dt);this.mesh.castShadow=e,this.mesh.receiveShadow=!1,this.hull.castShadow=!1,this.mesh.name="coins",this.hull.name="coins-outline",this.group=new Pe,this.group.name="coinBatch",this.group.add(this.mesh,this.hull)}add(e){this.coins.length<this.capacity&&this.coins.push(e)}update(e=-1/0,t=1/0){let o=this.mesh.instanceMatrix.array,a=s._pose,i=0,n=0;for(let r=0;r<this.coins.length;r++){let c=this.coins[r];if(c.dead){if(c.transient)continue;this.coins[n++]=c;continue}this.coins[n++]=c,c.pose(a),!(a.x<e||a.x>t)&&(Wr.setFromAxisAngle(Xc,a.rot),Br.compose($c.set(a.x,a.y,a.z),Wr,qc.setScalar(a.s*this.scale)),Br.toArray(o,i*16),i++)}return this.coins.length=n,this.mesh.count=this.hull.count=i,this.mesh.instanceMatrix.needsUpdate=!0,i}};is._pose={x:0,y:0,z:0,rot:0,s:1};var ss=null;function Jc(){if(ss)return ss;let s=document.createElement("canvas");s.width=s.height=128;let e=s.getContext("2d"),t=e.createRadialGradient(64,64,4,64,64,62);return t.addColorStop(0,"rgba(40,20,70,0.55)"),t.addColorStop(.6,"rgba(40,20,70,0.35)"),t.addColorStop(1,"rgba(40,20,70,0)"),e.fillStyle=t,e.fillRect(0,0,128,128),ss=new No(s),ss.colorSpace=Qt,ss}function Nr(s=.9){let e=new Ee(new $e(s,s),new pt({map:Jc(),transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-2}));return e.rotation.x=-Math.PI/2,e.renderOrder=2,e}var Zc=new je,Qc=new Ze,eh=new ft,th=new K,oh=new K,Zs=new j;function Re(s,e,{p:t=[0,0,0],r:o=[0,0,0],s:a=[1,1,1]}={}){let i=s.index?s.toNonIndexed():s;for(let c of Object.keys(i.attributes))c!=="position"&&c!=="normal"&&i.deleteAttribute(c);i.applyMatrix4(Zc.compose(th.set(...t),Qc.setFromEuler(eh.set(...o)),oh.set(...a)));let n=i.attributes.position.count,r=new Float32Array(n*3);Zs.set(e);for(let c=0;c<n;c++)r[c*3]=Zs.r,r[c*3+1]=Zs.g,r[c*3+2]=Zs.b;return i.setAttribute("color",new be(r,3)),i}function ei(s){let e=He(s,!1);return e.computeBoundingSphere(),e.userData.persistent=!0,e}var sh=null,ih=()=>sh??=De({vertexColors:!0,rim:.6,spec:.2}),fa=new Map;function ah(s){if(fa.has(s))return fa.get(s);let e=s==="fly",t=e?256:160,o=e?160:224,a=document.createElement("canvas");a.width=t,a.height=o;let i=a.getContext("2d");i.beginPath(),e?(i.moveTo(0,0),i.lineTo(t,0),i.lineTo(t*.8,o/2),i.lineTo(t,o),i.lineTo(0,o)):(i.moveTo(0,0),i.lineTo(t,0),i.lineTo(t,o),i.lineTo(t/2,o*.8),i.lineTo(0,o)),i.closePath(),i.save(),i.clip();let n=e?o*.5:o*.46,r=i.createLinearGradient(0,0,0,n);r.addColorStop(0,"#2fc596"),r.addColorStop(1,"#148a64"),i.fillStyle=r,i.fillRect(0,0,t,n),r=i.createLinearGradient(0,n,0,o),r.addColorStop(0,"#e82a36"),r.addColorStop(1,"#9e1220"),i.fillStyle=r,i.fillRect(0,n,t,o-n),i.fillStyle="#ffc21a",i.fillRect(0,n-5,t,10),i.strokeStyle="#ffd35a",i.lineWidth=5,i.setLineDash([10,7]),i.strokeRect(9,9,t-18,o-18),i.setLineDash([]);let c=e?t*.4:t/2,h=n,l=Math.min(t,o)*.2;i.fillStyle="#6a3a00",i.beginPath();for(let f=0;f<24;f++){let p=f/24*Math.PI*2,m=f%2?l*1.28:l*1.62;i.lineTo(c+Math.cos(p)*m,h+Math.sin(p)*m)}i.closePath(),i.fill(),i.fillStyle="#ffc21a",i.beginPath();for(let f=0;f<24;f++){let p=f/24*Math.PI*2,m=f%2?l*1.18:l*1.5;i.lineTo(c+Math.cos(p)*m,h+Math.sin(p)*m)}i.closePath(),i.fill(),i.fillStyle="#6a3a00",i.beginPath(),i.arc(c,h,l*1.02,0,Math.PI*2),i.fill(),i.fillStyle="#fff07a",i.beginPath(),i.arc(c,h,l*.9,0,Math.PI*2),i.fill(),i.fillStyle="#ffc21a",i.beginPath(),i.arc(c,h,l*.55,0,Math.PI*2),i.fill(),i.restore();let u=new No(a);return u.colorSpace=Qt,u.anisotropy=4,u.userData.persistent=!0,fa.set(s,u),u}function Ur({mode:s="fly",w:e=1.1,h:t=.72,active:o=1,amp:a=.11,speed:i=4.2,sat:n=1,val:r=1,dye:c=null}={}){let h=s==="fly",l=new $e(e,t,h?10:5,h?4:8);l.translate(h?e/2:0,h?0:-t/2,0);let u={value:o},f={value:new ze(n,r)},p={value:c?1:0},m={value:new j(c?.red??16777215)},x={value:new j(c?.green??16777215)},T=De({map:ah(s),rim:.8,spec:.05,side:Xe});T.alphaTest=.5;let d=T.onBeforeCompile;T.onBeforeCompile=g=>{d(g),Object.assign(g.uniforms,{uTime:Ae.uTime,uAct:u,uGrade:f,uDye:p,uDyeR:m,uDyeG:x,uLen:{value:h?e:t},uAmp:{value:a},uSpd:{value:i}}),g.vertexShader=g.vertexShader.replace("#include <common>",`#include <common>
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
#include <opaque_fragment>`)},T.customProgramCacheKey=()=>`banner-${s}-v2${Ve.low?"-lite":""}`;let v=new Ee(l,T);return v.userData.noOutline=!0,v.userData.act=u,v.castShadow=!0,v.customDepthMaterial=new ys({depthPacking:ds,map:T.map,alphaTest:.5}),v}var nh={a:8095615,b:7042150,c:8551532,base:5397075,moss:3888432,mossLit:5663288,groove:2760213};function Or(s,e){return s.setAttribute("stoneK",new be(new Float32Array(s.attributes.position.count).fill(e),1)),s}var pa=null;function rh(){if(pa)return pa;let s=De({vertexColors:!0,rim:.35,spec:0,sheen:.1}),e=s.onBeforeCompile;return s.onBeforeCompile=(t,o)=>{e(t,o),t.vertexShader=t.vertexShader.replace("#include <common>",`#include <common>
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
}`)},s.customProgramCacheKey=()=>`totem-stone-v1${Ve.low?"-lite":""}`,pa=s}var fo=(s,e)=>{let t=Math.sin(s*127.1+e*311.7)*43758.5453;return t-Math.floor(t)};function as(s,e,t,o,a){let i=new Ms(s,e,t,2,o),n=i.attributes.position,r=new K,c=[];for(let h=0;h<3&&!(h===2&&fo(a,9)<.5);h++){let l=new K((fo(a,h)<.5?-1:1)*s/2,(fo(a+1,h)<.65?1:-1)*e/2,(fo(a+2,h)<.7?1:-1)*t/2);c.push({c:l,r:.07+.07*fo(a+3,h)})}for(let h=0;h<n.count;h++){r.fromBufferAttribute(n,h);for(let l of c){let u=r.distanceTo(l.c);u<l.r&&r.multiplyScalar(1-(l.r-u)*.6/Math.max(.2,r.length()))}r.x+=(fo(r.y*7+a,r.z*5)-.5)*.014,r.z+=(fo(r.y*5+a,r.x*7)-.5)*.014,n.setXYZ(h,r.x,r.y,r.z)}return i.computeVertexNormals(),i}var Qs=null;function lh(){if(Qs)return Qs;let s=nh,e=i=>Or(i,1),t=i=>Or(i,0),o=[e(Re(as(1,.24,.97,.05,1),s.base,{p:[.02,.12,0],r:[0,.05,0]})),e(Re(as(.6,.64,.57,.06,2),s.a,{p:[.01,.56,0],r:[0,.08,.014]})),e(Re(as(.5,.58,.5,.05,3),s.b,{p:[-.02,1.17,.01],r:[0,-.07,.02]})),e(Re(as(.57,.6,.55,.06,4),s.c,{p:[.01,1.76,-.01],r:[0,.05,-.016]})),e(Re(as(.74,.14,.71,.04,5),s.base,{p:[0,2.13,0],r:[0,-.03,.01]})),t(Re(new Ge(.36,.22,.28,10),3813418,{p:[0,2.33,0]})),t(Re(new Ct(.34,.035,5,14),3023902,{p:[0,2.46,0],r:[Math.PI/2,0,0]})),t(Re(new Se(.17,7,5),s.mossLit,{p:[-.32,.27,.3],s:[1.5,.42,1]})),t(Re(new Se(.13,7,5),s.moss,{p:[-.02,.26,.4],s:[1.7,.38,.75]})),t(Re(new Se(.13,7,5),s.moss,{p:[.36,.26,-.22],s:[1.3,.42,1.4]})),t(Re(new Se(.1,6,4),s.moss,{p:[-.38,.26,-.3],s:[1.2,.4,1.2]})),t(Re(new Se(.1,6,5),s.moss,{p:[-.15,.6,.285],s:[.75,2,.25]})),t(Re(new Se(.1,6,4),s.mossLit,{p:[.22,.9,.22],s:[1.4,.42,1]})),t(Re(new Se(.09,6,4),s.moss,{p:[.21,1.47,.22],s:[1.4,.4,1]})),t(Re(new Se(.09,6,4),s.moss,{p:[-.26,2.2,.26],s:[1.3,.35,.9]})),t(Re(new Ge(.05,.065,3.75,6),G.woodDark,{p:[0,1.875,-.36]})),t(Re(new Se(.1,8,6),G.gold,{p:[0,3.8,-.36]}))];for(let i=0;i<8;i++){let n=i/8*Math.PI*2;o.push(t(Re(new We(.035,.1,.02),s.groove,{p:[Math.cos(n)*.15,1.15+Math.sin(n)*.15,.26],r:[0,0,n+Math.PI/2]})))}o.push(t(Re(new Ct(.09,.022,4,12),s.groove,{p:[0,1.15,.255]})));let a=[Re(new Ge(.27,.27,.03,12),16777215,{p:[0,2.4,0]})];return Qs={body:ei(o),embers:ei(a)},Qs}function Vr(){let s=lh(),e=new Pe,t=new Ee(s.body,rh());t.castShadow=!0,t.receiveShadow=!0,At(t,1707528,.015);let o=new pt({color:2757128}),a=new Ee(s.embers,o);a.userData.noOutline=!0;let i=Ur({mode:"fly",w:1.45,h:.92,active:0});i.position.set(.05,3.22,-.36),e.add(t,a,i);let n=new j(2757128),r=new j(16751146);return{group:e,setActive(c){i.userData.act.value=c,o.color.copy(n).lerp(r,c)},update(c,h){h>.99&&o.color.copy(r).multiplyScalar(.85+.15*Math.sin(c*9)*Math.sin(c*5.3))}}}var Ot={grab:6,sunY:6.15,bannerY:5.05},ch={causeway:{base:8748400,mid:10261895,top:11248531,groove:4866104,gold:13144622,banner:[.6,1.35],dye:{red:9058858,green:4155978},sunDrop:.35,sunScale:.72,halo:.8},sanctum:{base:4609615,mid:7044468,top:9215632,groove:1454122,gold:12094004,banner:[.62,.78]}},hh=s=>ch[s]??null,da=new Map;function uh(s=null){let e=s?JSON.stringify(s):"jungle";if(da.has(e))return da.get(e);let t=s?.mid??G.stoneLight,o=s?.base??G.stoneMid,a=G.stoneCream,i=s?.gold??G.gold,n=G.goldLight,r=G.mossJade,c=Ot.sunY-(s?.sunDrop??0)-.62*((s?.sunScale??.8)/.8),h=s?[Re(new We(1.6,.14,1.4),s.top,{p:[0,1.02,0],r:[0,.05,0]}),Re(new We(1.36,.02,.05),s.groove,{p:[0,1.1,.56],r:[0,.05,0]}),Re(new We(1.36,.02,.05),s.groove,{p:[0,1.1,-.56],r:[0,.05,0]}),Re(new We(.05,.02,1.12),s.groove,{p:[.66,1.1,0],r:[0,.05,0]}),Re(new We(.05,.02,1.12),s.groove,{p:[-.66,1.1,0],r:[0,.05,0]}),Re(new Ct(.36,.035,4,28),i,{p:[0,1.095,0],r:[Math.PI/2,0,0]}),Re(new We(1.52,.1,1.32),s.groove,{p:[0,.94,0],r:[0,.05,0]})]:[Re(new We(1.56,.1,1.36),r,{p:[0,1,0],r:[0,.05,0]})],l=[Re(new We(1.9,.5,1.6),o,{p:[0,.25,0]}),Re(new We(1.5,.5,1.3),t,{p:[0,.72,0],r:[0,.05,0]}),...h,Re(new We(1.62,.08,1.42),i,{p:[0,.5,0]}),Re(new Ge(.15,.2,c-1,12),a,{p:[0,1+(c-1)/2,0]}),Re(new Ge(.34,.24,.3,12),i,{p:[0,c+.1,0]}),Re(new Ge(.24,.32,.14,12),n,{p:[0,c-.12,0]}),Re(new We(1.45,.09,.09),i,{p:[-.62,Ot.bannerY+.02,0]})];for(let p=0;p<5;p++){let m=1.35+p*(c-1.6)/4;l.push(Re(new Ge(.21,.21,.11,12),i,{p:[0,m,0]})),p<4&&l.push(Re(new We(.08,.3,.04),1276508,{p:[0,m+.5,.18]}))}let u=[Re(new Ge(.62,.62,.16,24),i,{r:[Math.PI/2,0,0]}),Re(new Ge(.4,.4,.2,20),n,{r:[Math.PI/2,0,0]})];for(let p=0;p<12;p++){let m=p/12*Math.PI*2,x=p%2?.34:.5;u.push(Re(new Oo(.12,x,4),i,{p:[Math.cos(m)*(.72+x/2),Math.sin(m)*(.72+x/2),0],r:[0,0,m-Math.PI/2]}))}let f={body:ei(l),sun:ei(u)};return da.set(e,f),f}var fh=null,ph=null,dh=null;function ma(s,e,t){let o=document.createElement("canvas");o.width=s,o.height=e,t(o.getContext("2d"),s,e);let a=new No(o);return a.colorSpace=Qt,a.userData.persistent=!0,a}function mh(){return fh??=ma(64,256,(s,e,t)=>{let o=s.createImageData(e,t);for(let a=0;a<t;a++)for(let i=0;i<e;i++){let n=i/(e-1)-.5,r=a/(t-1),c=Math.max(0,1-Math.abs(n)*2)**1.4*r**.75,h=(a*e+i)*4;o.data[h]=255,o.data[h+1]=222,o.data[h+2]=140,o.data[h+3]=c*255}s.putImageData(o,0,0)})}function gh(){return ph??=ma(128,128,s=>{let e=s.createRadialGradient(64,64,4,64,64,63);e.addColorStop(0,"rgba(255,236,160,1)"),e.addColorStop(.35,"rgba(255,200,80,0.55)"),e.addColorStop(1,"rgba(255,180,60,0)"),s.fillStyle=e,s.fillRect(0,0,128,128)})}function vh(){return dh??=ma(256,256,s=>{s.translate(128,128),s.strokeStyle="rgba(120,255,210,0.95)",s.lineWidth=7,s.beginPath(),s.arc(0,0,112,0,Math.PI*2),s.stroke(),s.lineWidth=3,s.beginPath(),s.arc(0,0,92,0,Math.PI*2),s.stroke(),s.fillStyle="rgba(120,255,210,0.95)";for(let e=0;e<12;e++)s.save(),s.rotate(e/12*Math.PI*2),s.fillRect(-10,-106,20,5),s.fillRect(-10,-106,5,12),s.fillRect(5,-99,5,7),s.restore()})}function Ir({biome:s=null}={}){let e=hh(s),t=uh(e),o=new Pe,a=new Ee(t.body,ih());a.castShadow=!0,a.receiveShadow=!0;let i=De({vertexColors:!0,rim:1,rimColor:16773808,spec:.7,emissive:13134336,emissiveIntensity:.4}),n=Ot.sunY-(e?.sunDrop??0),r=new Ee(t.sun,i);r.position.y=n,r.scale.setScalar(e?.sunScale??.8),r.castShadow=!0;let c=Ur({mode:"hang",w:1.05,h:1,active:1,amp:.08,speed:3.2,sat:e?.banner[0]??1,val:e?.banner[1]??1,dye:e?.dye??null});c.position.set(-.78,Ot.bannerY,0),o.add(a,r,c),At(o,2757632,.02);let h=(m,x)=>new pt({map:m,transparent:!0,opacity:x,depthWrite:!1,blending:xt,fog:!1}),l=3.6*(e?.halo??1),u=new Ee(new $e(l,l),h(gh(),.4));u.position.set(0,n,-.45),u.renderOrder=3;let f=new Ee(new $e(3,22),h(mh(),.6));f.position.set(0,11-.2,-.9),f.renderOrder=3;let p=new Ee(new $e(3.2,3.2),h(vh(),.7));p.rotation.x=-Math.PI/2,p.position.y=.04,p.renderOrder=3;for(let m of[u,f,p])m.userData.noOutline=!0,m.castShadow=!1;return o.add(u,f,p),{group:o,banner:c,sun:r,update(m,x=!1){let T=.5+.5*Math.sin(m*2.6);i.emissiveIntensity=.3+T*.3+(x?.3:0),r.rotation.z=m*.6,u.material.opacity=.28+T*.2,u.scale.setScalar(.95+T*.1),f.material.opacity=(x?.9:.55)+T*.2,p.rotation.z=m*.35,p.material.opacity=.45+T*.35}}}var po=Math.PI*2,oi=.09,xh=.075,yh=.022,Ao=.13,wh=-.28,Tt=.5,bh=.04,Eh=30,Mh=.96,ga=.15,jr=.12,Yr=1.2,ns={period:2.4,width:.7,speed:12,pause:4,after:.25},qe={living:[8015404,12618322,4861466],hemp:[13480570,15259302,10255950],knot:G.woodDark,fibre:15786168,fibreDim:14205068,iron:5985616,rust:9062954,deadWood:9209724,deadDark:6709850,cut:11040842},Th=s=>s?{N:10,sides:5,step:.25,glint:!1,flutter:!1,branch:!1}:{N:14,sides:6,step:.16,glint:!0,flutter:!0,branch:!0},va={uGlint:{value:1},uGlintT:{value:0},uGlintCol:{value:new j(G.glyphGlow)},uRopeCol:{value:[...qe.living,...qe.hemp,qe.knot].map(s=>new j(s))}},ti=null;function si(){if(ti)return ti;let s=De({rim:.8,spec:.15}),e=s.onBeforeCompile;s.onBeforeCompile=(i,n)=>{e(i,n),Object.assign(i.uniforms,va);let r=!Ve.low;i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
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
  float cyc = mod(uGlintT + fract(vRope.z) * 0.7, ${ns.period.toFixed(2)});
  float d = (vRope.x - (cyc - 0.1) * ${ns.speed.toFixed(1)}) / ${ns.width.toFixed(2)};
  outgoingLight += uGlintCol * exp(-d * d) * uGlint * 0.3 * (1.0 - clamp(vRope.w, 0.0, 1.0));
}
#include <opaque_fragment>`:"#include <opaque_fragment>")},s.customProgramCacheKey=()=>Ve.low?"liana-rope-v1-lite":"liana-rope-v1";let t=De({vertexColors:!0,rim:.55,spec:.1}),o=t.onBeforeCompile;t.onBeforeCompile=(i,n)=>{o(i,n),i.vertexShader=i.vertexShader.replace("#include <common>",`#include <common>
attribute float aGlow; varying float vGlow;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vGlow = aGlow;`),i.fragmentShader=i.fragmentShader.replace("#include <common>",`#include <common>
varying float vGlow;`).replace("#include <emissivemap_fragment>",`#include <emissivemap_fragment>
totalEmissiveRadiance += diffuseColor.rgb * vGlow * 0.4;`)},t.customProgramCacheKey=()=>Ve.low?"liana-anchor-v1-lite":"liana-anchor-v1";let a=De({vertexColors:!0,side:Xe,rim:.35});return ti={rope:s,anchor:t,leaf:a},ti}function Sh(s){if(s._lianaGlint)return s._lianaGlint;let e={offUntil:-1,level:1};return s.events?.on?.(me.LIANA,t=>{t.phase==="launch"&&e.level===1&&(e.offUntil=s.t+ns.pause,e.level=ns.after)}),s._lianaGlint=e,e}function qr(s,e){let t=s.liana;if(!t)return 0;let o=e-s.lianaCatchT,a=0;o>=0&&o<.45&&(a+=.12*(.4+.6*vt(t.catchV/14,0,1))*Math.exp(-12.5*o)*Math.sin(21.1*o)/.468);let i=t.e;if(i.fray){let n=i.fray*(s.game.diff?.frayMul??1);a+=.1*ro(n-.5,n,i.frayT)}return a}var xa=new je,rs=new Ze,Xr=new K,Jr=new K(1,1,1),_t=(s,e=0)=>{let t=Math.sin(s*127.1+e*311.7)*43758.5453;return t-Math.floor(t)};function yt(s,e,{pos:t=[0,0,0],dir:o=null,scale:a=null,glow:i=0,moss:n=0,mossCol:r=G.mossJade,jitter:c=.1,seed:h=1,capCol:l=null}={}){let u=s.index?s.toNonIndexed():s;u!==s&&s.dispose(),u.deleteAttribute("uv"),o?rs.setFromUnitVectors(new K(0,1,0),Xr.set(...o).normalize()):rs.identity(),xa.compose(new K(...t),rs,a?new K(...a):Jr);let f=u.attributes.normal.clone();u.applyMatrix4(xa);let p=u.attributes.position.count,m=new Float32Array(p*3),x=new Float32Array(p),T=new j(e),d=new j(r),v=l!=null?new j(l):null,g=new j;for(let b=0;b<p;b++){let w=u.attributes.normal.getY(b),H=1+(_t(b,h)-.5)*2*c;g.copy(T).multiplyScalar(H),v&&Math.abs(f.getY(b))>.9&&g.copy(v).multiplyScalar(H),n&&w>.3&&g.lerp(d,Math.min(1,(w-.3)*2.2)*n),m[b*3]=g.r,m[b*3+1]=g.g,m[b*3+2]=g.b,x[b]=i}return u.setAttribute("color",new be(m,3)),u.setAttribute("aGlow",new be(x,1)),u}function qt(s,e,t,o,a,i={}){let n=[e[0]-s[0],e[1]-s[1],e[2]-s[2]],r=Math.hypot(...n);return yt(new Ge(o,t,r,i.seg??7,2),a,{...i,pos:[(s[0]+e[0])/2,(s[1]+e[1])/2,(s[2]+e[2])/2],dir:n})}function Zr(s){let e=He(s,!1);for(let t of s)t.dispose();return e.computeBoundingSphere(),e}function kh(s,e){let t=s.game,o=t.map,a=Math.floor(s.x),i=s.y,n=!!o?.isSolid?.(a,i+1),r=_t(s.x,s.y)<.5?-1:1,c=s.x*.37+s.y,h=[],l=.12,u,f=(d,v,g)=>h.push(yt(new Se(.085,8,6),G.glyphGlow,{pos:[d,v,g],glow:1,jitter:0}));function p(d,v,g,b){let w=new Ct(g,.045,5,12);return w.deleteAttribute("uv"),rs.setFromUnitVectors(new K(0,0,1),Xr.set(...v).normalize()),w.applyMatrix4(xa.compose(new K(...d),rs,Jr)),yt(w,b,{seed:c})}let m=!n&&t.assets?.has?.(s.fray?"dead_stub":"canopy_limb")?t.assets.clone(s.fray?"dead_stub":"canopy_limb"):null;if(s.fray&&n){u="ring-stone",h.push(qt([0,1.05,0],[0,.52,.02],.05,.045,qe.iron,{seed:c,jitter:.15})),h.push(yt(new Ge(.14,.14,.05,8),qe.iron,{pos:[0,.99,.02],seed:c,jitter:.2}));let d=yt(new Ct(.17,.042,6,14),qe.iron,{pos:[0,.36,.03],seed:c,jitter:.05});Kr(d,c),h.push(d),h.push(yt(new Se(.095,7,5),qe.hemp[2],{pos:[0,.19,.03],scale:[1,1.2,1],seed:c})),l=.2}else if(s.fray){u="ring-stub";let d=[.16*r,Math.sin(.2),-Math.cos(.2)],v=[0,.26,.12],g=[v[0]+d[0]*1.3,v[1]+d[1]*1.3,v[2]+d[2]*1.3];m||(h.push(qt(v,g,.2,.24,qe.deadWood,{seed:c,jitter:.12,capCol:qe.deadDark})),h.push(yt(new Oo(.13,.3,6),qe.deadDark,{pos:[v[0]-.05*r,v[1]+.05,v[2]+.1],dir:[.3*r,.4,1],seed:c})),e||h.push(qt(g,[g[0]+.6*r,g[1]+2.6,g[2]-.6],.16,.06,qe.deadWood,{seed:c+1,jitter:.12})));let b=p([v[0]+d[0]*.18,v[1]+d[1]*.18,v[2]+d[2]*.18],d,.24,qe.iron);Kr(b,c),h.push(b),h.push(yt(new Se(.09,7,5),qe.hemp[2],{pos:[0,.05,.1],scale:[1,1.2,1],seed:c})),l=.08}else if(n){u="knot";let d=new Se(.33,9,7),v=d.attributes.position;for(let g=0;g<v.count;g++){let b=v.getX(g),w=v.getY(g),H=v.getZ(g),E=1+(_t(Math.round(b*50)+Math.round(H*50)*.37,Math.round(w*50)+c)-.5)*.3;v.setXYZ(g,b*E,w*E,H*E)}d.computeVertexNormals(),h.push(yt(d,G.rootBrown,{pos:[0,.68,.02],scale:[1,.85,.8],moss:.5,seed:c,jitter:.18}));for(let g=0;g<3;g++){let b=(g-1)*.9+r*.25;h.push(qt([.12*Math.sin(b),.78,0],[Math.sin(b)*.55,1.12,-.15-.15*g],.07,.035,G.woodDark,{seed:c+g}))}for(let g=0;g<3;g++)h.push(p([0,.14+g*.1,0],[0,1,.15*(g-1)],.1,qe.living[2]));f(.09*r,.26,.1),l=.42}else{u=s.driven?"rocking":"bough";let d=[.18*r,Math.sin(.21),-Math.cos(.21)],v=[0,.25,.16],g=1.7,b=[v[0]+d[0]*g,v[1]+d[1]*g,v[2]+d[2]*g];if(!m){h.push(qt(v,b,.25,.3,G.woodDark,{moss:.85,seed:c,jitter:.14,capCol:qe.cut,seg:8}));for(let w=0;w<2;w++)h.push(yt(new Se(.16,7,5),G.mossJade,{pos:[v[0]+d[0]*(.5+w*.6),v[1]+d[1]*(.5+w*.6)+.24,v[2]+d[2]*(.5+w*.6)],scale:[1.3,.55,1],seed:c+w,jitter:.2}));if(!e){let w=[b[0]+.45*r,b[1]+2.1,b[2]-.5],H=[w[0]+.7*r,w[1]+3.2,w[2]-.5];h.push(qt(b,w,.26,.17,G.woodDark,{moss:.5,seed:c+2,jitter:.14})),h.push(yt(new Se(.18,7,5),G.woodDark,{pos:w,seed:c})),h.push(qt(w,H,.17,.07,G.woodDark,{moss:.4,seed:c+3,jitter:.14})),h.push(qt(w,[w[0]-.9*r,w[1]+1.1,w[2]-.3],.09,.04,G.woodDark,{seed:c+4}))}}h.push(p([v[0]+d[0]*.14,v[1]+d[1]*.14,v[2]+d[2]*.14],d,.29,qe.living[2])),h.push(p([v[0]+d[0]*.3,v[1]+d[1]*.3,v[2]+d[2]*.3],d,.3,qe.living[0])),f(.13*r,.02,.24),l=.14}let x=new Ee(Zr(h),si().anchor);x.frustumCulled=!1,x.castShadow=!1,At(x,G.uiInk,.02);let T=new Pe;if(u==="rocking"){let d=[.18*r*1.7,.25+Math.sin(.21)*1.7,.16-Math.cos(.21)*1.7];T.position.set(...d),x.position.set(-d[0],-d[1],-d[2])}return T.add(x),m&&(m.position.set(0,.2,-.3),m.traverse(d=>{d.isMesh&&(d.castShadow=!1)}),T.add(m)),{obj:T,kind:u,top:l,rocking:u==="rocking"}}function Kr(s,e){let t=s.attributes.color,o=new j(qe.rust),a=new j;for(let i=0;i<t.count;i++){let n=_t(i*.31,e);n<.45&&(a.setRGB(t.getX(i),t.getY(i),t.getZ(i)).lerp(o,.4+n),t.setXYZ(i,a.r,a.g,a.b))}}function Rh(s){let e=[yt(new Ge(oi*.9,oi*.6,Tt,6,1),qe.hemp[0],{pos:[0,-Tt/2,0],seed:s,jitter:.12})];for(let a=0;a<5;a++){let i=a/5*po;e.push(yt(new Oo(.022,.2,3),qe.fibre,{pos:[Math.cos(i)*.04,-Tt-.06,Math.sin(i)*.04],dir:[Math.cos(i)*.8,-1,Math.sin(i)*.5],seed:s+a}))}let t=new Ee(Zr(e),si().anchor);t.frustumCulled=!1,At(t,G.uiInk,.018);let o=new Pe;return o.add(t),o.visible=!1,o}var ii=class{constructor(e){this.e=e;let t=e.game;this.low=t.R?.tierName==="low";let o=this.Q=Th(this.low);this.len=e.len,this.hemp=e.fray>0,this.seed=_t(e.x,e.y),this.obj=new Pe,this.obj.position.set(e.x,e.y,0);let a=kh(e,this.low);this.anchor=a,this.obj.add(a.obj);let i=this.len,n=new Set;for(let v=-a.top;v<i-.18;v+=o.step)n.add(+v.toFixed(4));if(this.hemp){for(let v of[-.14,-.07,-.03,0,.03,.07,.14])n.add(Tt+v);this.knots=[.38,.62,.84].map(v=>+(v*i).toFixed(3));for(let v of this.knots)for(let g of[-.07,-.03,0,.03,.07])n.add(+(v+g).toFixed(4))}else this.knots=[];for(let v of[-.18,-.13,-.09,-.05,0,.05,.09,.115,.13])n.add(+(i+v).toFixed(4));this.rs=Float32Array.from([...n].sort((v,g)=>v-g));let r=this.rs.length,c=o.sides+1;this.nR=r,this.nS=c;let h=new Oe;this.pos=new Float32Array(r*c*3),this.nrm=new Float32Array(r*c*3);let l=new Float32Array(r*c*4),u=[];for(let v=0;v<r;v++){let g=this.rs[v],b=g>i-.07?vt((g-i+.07)/.06,0,1):0;for(let w=0;w<c;w++){let H=(v*c+w)*4;if(l[H]=g,l[H+1]=w/o.sides*po,l[H+2]=(this.hemp?2:0)+this.seed,l[H+3]=b,v<r-1&&w<o.sides){let E=v*c+w,A=E+c;u.push(E,A,E+1,E+1,A,A+1)}}}h.setAttribute("position",new be(this.pos,3).setUsage(Dt)),h.setAttribute("normal",new be(this.nrm,3).setUsage(Dt)),h.setAttribute("aRope",new be(l,4)),h.setIndex(u),h.boundingSphere=new Wo(new K(0,-i/2,0),i+2),this.geo=h,this.rope=new Ee(h,si().rope),this.rope.frustumCulled=!1,At(this.rope,G.uiInk,yh),this.rope.children[0].frustumCulled=!1,this.obj.add(this.rope),this.nLeaf=this.hemp?11:(i<=4?4:i<=6?5:6)+3;let f=new Oe;this.lpos=new Float32Array(this.nLeaf*4*3),this.lnrm=new Float32Array(this.nLeaf*4*3);let p=new Float32Array(this.nLeaf*4*3),m=[],x=new j;this.leaves=[];for(let v=0;v<this.nLeaf;v++){let g;if(this.hemp)g=v<6?{neck:!0,s:Tt,a:v/6*po+this.seed*3,len:.2+_t(v,3)*.1,w:.04,down:.35+_t(v,4)*.4,col:v%2?qe.fibre:qe.fibreDim}:{tip:!0,s:i+.08,a:(v-6)/5*po,len:.13+_t(v,5)*.06,w:.035,down:.8,col:qe.fibre};else if(v<this.nLeaf-3){let H=this.nLeaf-3,E=H>1?v/(H-1):0;g={s:i*(.36+.52*E)+(_t(v,7)-.5)*.2,side:v%2?1:-1,len:.24,w:.13,down:.55,col:v%3===1?G.grassTop:G.mossLime,ph:_t(v,9)*po}}else{let H=v-(this.nLeaf-3);g={tuft:!0,s:i+.06,fan:(H-1)*.72,len:H===1?.34:.28,w:.17,col:H===1?G.grassTop:G.mossLime,ph:_t(H,11)*po}}this.leaves.push(g),x.set(g.col);let b=x.clone().multiplyScalar(.62);for(let H=0;H<4;H++){let E=H===0?b:x;p.set([E.r,E.g,E.b],(v*4+H)*3)}let w=v*4;m.push(w,w+1,w+2,w,w+2,w+3)}f.setAttribute("position",new be(this.lpos,3).setUsage(Dt)),f.setAttribute("normal",new be(this.lnrm,3).setUsage(Dt)),f.setAttribute("color",new be(p,3)),f.setIndex(m),f.boundingSphere=new Wo(new K(0,-i/2,0),i+2),this.leafMesh=new Ee(f,si().leaf),this.leafMesh.frustumCulled=!1,this.obj.add(this.leafMesh),this.hemp&&(this.stub=Rh(this.seed),this.obj.add(this.stub),this.stubA=0,this.stubW=0);let T=o.N;this.N=T,this.K=4;let d=()=>new Float32Array(T+1);this.px=d(),this.py=d(),this.pz=d(),this.qx=d(),this.qy=d(),this.qz=d(),this.ns=d(),this.tx=d(),this.ty=d(),this.tz=d(),this.ts=d(),this.mode="free",this.lastT=null,this.snapSeen=!1,this.fallT=0,this.goneK=1,this.restPose(),this.build(0,0)}restPose(){let e=this.e,t=e.th,o=this.N;this.mode="free";for(let a=0;a<=o;a++){let i=a/o*this.len;this.ns[a]=i,this.px[a]=this.qx[a]=i*Math.sin(t),this.py[a]=this.qy[a]=-i*Math.cos(t),this.pz[a]=this.qz[a]=0}this.stubA=0,this.stubW=0,this.snapSeen=!1,this.fallT=0,this.coil=0,this.stub&&(this.stub.visible=!1),this.rope.visible=!0,this.leafMesh.visible=!0,this.goneK=1}resample(e){let t=this.N,o=this.ns,a=[this.tx,this.ty,this.tz];for(let i of[[this.px,this.py,this.pz],[this.qx,this.qy,this.qz]]){for(let n=0;n<=t;n++){let r=e[n],c=0;for(;c<t-1&&o[c+1]<r;)c++;let h=vt((r-o[c])/Math.max(1e-6,o[c+1]-o[c]),0,1);for(let l=0;l<3;l++)a[l][n]=i[l][c]+(i[l][c+1]-i[l][c])*h}for(let n=0;n<3;n++)i[n].set(a[n])}this.ns.set(e)}sync(e,t){let o=this.e;if(this.obj.visible=!o.dormant,o.dormant){this.lastT=null;return}let a=this.lastT==null?0:vt(t-this.lastT,0,1/20);this.lastT==null&&(this.restPose(),o.snapped&&o.uncoilT<0&&(this.snapSeen=!0,this.mode="fall",this.fallT=99,this.goneK=0,this.stub&&(this.stub.visible=!0,this.stubA=o.th))),this.lastT=t;let i=Sh(o.game);va.uGlintT.value=t,va.uGlint.value=this.Q.glint?o.game.t<i.offUntil?0:i.level:0,this.anchor.rocking&&(this.anchor.obj.rotation.z=.3*(o.pth+(o.th-o.pth)*e)),this.simulate(a,e),this.build(a,t)}simulate(e,t){let o=this.e,a=o.game,i=a.player,n=this.N,r=this.len,c=o.pth+(o.th-o.pth)*t,h=o.loaded&&i?.liana?.e===o;if(o.snapped&&o.uncoilT<0){if(!this.snapSeen){this.snapSeen=!0,this.fallT=0,this.goneK=1;let d=this.ts;for(let v=0;v<=n;v++)d[v]=Tt+(r-Tt)*v/n;this.resample(d),this.mode="fall",this.stub&&(this.stub.visible=!0,this.stubA=c,this.stubW=16*(Math.sign(o.om||c)||1))}}else o.snapped?(this.mode="uncoil",this.stub&&(this.stub.visible=!1)):(this.snapSeen||this.mode==="uncoil")&&(this.snapSeen=!1,this.restPose());if(this.mode!=="fall"&&this.mode!=="uncoil"){let d=h?"held":"free";if(d!==this.mode){let v=this.ts;if(d==="held"){let g=i.liana.r;for(let b=0;b<=n;b++)v[b]=b<=this.K?g*b/this.K:g+(r-g)*(b-this.K)/(n-this.K)}else for(let g=0;g<=n;g++)v[g]=r*g/n;this.resample(v),this.mode=d}}this.stub?.visible&&(this.stubW+=(-260*(this.stubA-o.th)-11*this.stubW)*e,this.stubA+=this.stubW*e,this.stub.rotation.z=this.stubA);let l=this.px,u=this.py,f=this.pz;if(this.mode==="uncoil"){let d=ro(0,1,vt(o.uncoilT/Q.restoreUncoil,0,1));this.coil=1-d,this.uncoilL=Math.max(.15,d*r),this.uncoilTh=c;for(let v=0;v<=n;v++){let g=r*v/n;this.ns[v]=g,l[v]=this.qx[v]=g*Math.sin(c),u[v]=this.qy[v]=-g*Math.cos(c),f[v]=this.qz[v]=0}return}if(this.coil=0,e<=0)return;let p=Math.pow(Mh,e*60),m=-Eh*e*e,x=1;if(this.hemp&&h){let d=o.fray*(a.diff?.frayMul??1);x+=.15/r*ro(d-.5,d,o.frayT)}if(this.mode==="held"){let d=i.liana,v=d.r,g=this.K,b=a.hero?.root?.position,w=b?b.x-o.x:v*Math.sin(c),H=b?b.y+Q.handY-o.y:-v*Math.cos(c),E=Math.hypot(w,H);for(let I=0;I<=g;I++){let U=I/g;this.ns[I]=v*U,l[I]=this.qx[I]=w*U,u[I]=this.qy[I]=H*U-bh*Math.sin(Math.PI*U)*Math.min(1,E/2),f[I]=this.qz[I]=0}let A=n-g,D=(r-v)*x/A;for(let I=g+1;I<=n;I++){this.ns[I]=v+(r-v)*(I-g)/A;let U=(l[I]-this.qx[I])*p,re=(u[I]-this.qy[I])*p;this.qx[I]=l[I],this.qy[I]=u[I],this.qz[I]=f[I],l[I]+=U,u[I]+=re+m}let L=w/(E||1),z=H/(E||1);for(let I=0;I<3;I++){for(let U=g+1;U<=n;U++){let re=(this.ns[U]-v)*x;l[U]+=(w+L*re-l[U])*jr,u[U]+=(H+z*re-u[U])*jr}for(let U=g+1;U<=n;U++)this.constrain(U-1,U,D,0);for(let U=g+1;U<=n;U++)f[U]=wh*ro(0,.2,this.ns[U]-v)}return}if(this.mode==="free"){let d=r/n;for(let b=1;b<=n;b++){let w=(l[b]-this.qx[b])*p,H=(u[b]-this.qy[b])*p,E=(f[b]-this.qz[b])*p;this.qx[b]=l[b],this.qy[b]=u[b],this.qz[b]=f[b],l[b]+=w,u[b]+=H+m,f[b]+=E}l[0]=u[0]=f[0]=0;let v=Math.sin(c),g=Math.cos(c);for(let b=0;b<3;b++){for(let w=1;w<=n;w++){let H=this.ns[w];l[w]+=(H*v-l[w])*ga,u[w]+=(-H*g-u[w])*ga,f[w]+=(0-f[w])*ga}for(let w=1;w<=n;w++)this.constrain(w-1,w,d,0)}return}this.fallT+=e;let T=(r-Tt)/n;for(let d=0;d<=n;d++){let v=(l[d]-this.qx[d])*p,g=(u[d]-this.qy[d])*p;this.qx[d]=l[d],this.qy[d]=u[d],this.qz[d]=f[d],l[d]+=v,u[d]+=g+m*1.3,f[d]+=(-.2-f[d])*.1}for(let d=0;d<3;d++)for(let v=1;v<=n;v++)this.constrain(v-1,v,T,.5);this.goneK=1-ro(Yr,Yr+.25,this.fallT)}constrain(e,t,o,a){let i=this.px,n=this.py,r=this.pz,c=i[t]-i[e],h=n[t]-n[e],l=r[t]-r[e],u=Math.hypot(c,h,l)||1e-6,f=(u-o)/u;i[e]+=c*f*a,n[e]+=h*f*a,r[e]+=l*f*a,i[t]-=c*f*(1-a),n[t]-=h*f*(1-a),r[t]-=l*f*(1-a)}radius(e,t,o){let a=this.len,i=oi+(xh-oi)*vt(e/a,0,1);if(this.hemp){let r=(e-Tt)/.06;i*=1-(1-t)*Math.exp(-r*r);for(let c of this.knots){let h=(e-c)/.035;i*=1+.55*Math.exp(-h*h)}}let n=e-a;if(n>-Ao){let r=(1+1.6*o)*Math.sqrt(Math.max(0,Ao*Ao-n*n));i=n>0?r:Math.max(i,r)}return i}evalSpine(e,t){let o=this.N,a=this.ns,i=this.px,n=this.py,r=this.pz,c=0;if(e<=a[0])c=0;else if(e>=a[o])c=o-1;else for(;c<o-1&&a[c+1]<e;)c++;let h=a[c],l=a[c+1],u=Math.max(1e-6,l-h),f=(e-h)/u,p=Math.max(0,c-1),m=Math.min(o,c+2),x=Math.max(1e-6,a[c+1]-a[p]),T=Math.max(1e-6,a[m]-a[c]),d=t;for(let g=0;g<3;g++){let b=g===0?i:g===1?n:r,w=b[c],H=b[c+1],E=(b[c+1]-b[p])/x*u,A=(b[m]-b[c])/T*u;if(f<0||f>1){let D=f<0?E:A,L=f<0?w:H,z=f<0?f:f-1;d[g]=L+D*z,d[g+3]=D}else{let D=f*f,L=D*f;d[g]=(2*L-3*D+1)*w+(L-2*D+f)*E+(-2*L+3*D)*H+(L-D)*A,d[g+3]=(6*D-6*f)*w+(3*D-4*f+1)*E+(-6*D+6*f)*H+(3*D-2*f)*A}}let v=Math.hypot(d[3],d[4],d[5])||1;return d[3]/=v,d[4]/=v,d[5]/=v,d}build(e,t){let o=this.e,a=o.game,i=this.Q,n=this.nR,r=this.nS,c=this.pos,h=this.nrm,l=this.len,u=this.mode==="fall",f=this.coil??0,p=this.hemp?o.fray*(a.diff?.frayMul??1):1,m=this.hemp?vt(o.frayT/p,0,1):0,x=.55-.3*m,T=u?this.goneK:1;this.rope.visible=T>.001;let d=$r;for(let v=0;v<n;v++){let g=this.rs[v];if(u&&g<Tt&&(g=Tt),this.mode==="uncoil"){let oe=Math.sin(this.uncoilTh),pe=-Math.cos(this.uncoilTh),ie=g-l,de=1+1.6*f,ve=ie>=-Ao?this.uncoilL+ie*de:Math.min(g,this.uncoilL-Ao*de);d[0]=ve*oe,d[1]=ve*pe,d[2]=0,d[3]=oe,d[4]=pe,d[5]=0}else this.evalSpine(g,d);let b=d[3],w=d[4],H=d[5],E=-H*b,A=-H*w,D=1-H*H,L=Math.hypot(E,A,D)||1;E/=L,A/=L,D/=L;let z=w*D-H*A,I=H*E-b*D,U=b*A-w*E,re=this.radius(this.rs[v],x,f)*T,ne=this.rs[v]-l,_=Ao,N=ne>-.02&&ne<_+1e-4,F=N?vt(ne/_,-1,1):0,Z=Math.sqrt(1-F*F);for(let oe=0;oe<r;oe++){let pe=oe/i.sides*po,ie=Math.cos(pe),de=Math.sin(pe),ve=-ie*E+de*z,k=-ie*A+de*I,P=-ie*D+de*U,Y=(v*r+oe)*3;c[Y]=d[0]+ve*re,c[Y+1]=d[1]+k*re,c[Y+2]=d[2]+P*re,N&&(ve=ve*Z+b*F,k=k*Z+w*F,P=P*Z+H*F),h[Y]=ve,h[Y+1]=k,h[Y+2]=P}}this.geo.attributes.position.needsUpdate=!0,this.geo.attributes.normal.needsUpdate=!0,this.buildLeaves(e,t,m,u,T)}buildLeaves(e,t,o,a,i){let n=this.e,r=this.lpos,c=this.lnrm,h=$r,l=this.len,u=Math.min(1.5,Math.abs(n.om)*l*.12);this.leafMesh.visible=i>.001&&this.mode!=="uncoil";for(let p=0;p<this.nLeaf;p++){let m=this.leaves[p],x=p*12,T=m.s;a&&m.neck&&(T=Tt),this.evalSpine(Math.min(T,l+.12),h);let d=h[3],v=h[4],g=h[5],b=-g*d,w=-g*v,H=1-g*g,E=Math.hypot(b,w,H)||1;b/=E,w/=E,H/=E;let A=v*H-g*w,D=g*b-d*H,L=d*w-v*b,z,I,U,re,ne,_,N=m.len*i,F=m.w*i,Z=.03,oe=!1;if(this.hemp)if(m.neck){oe=!a&&o>(1+p%6)/7.5;let S=Math.cos(m.a),y=Math.sin(m.a),M=a?-1:1;z=S*A+y*b*.6+d*m.down*M,I=S*D+y*w*.6+v*m.down*M,U=S*L+y*H*.6+g*m.down*M}else{let S=Math.cos(m.a),y=Math.sin(m.a);z=d*m.down+S*A*.6+y*b*.4,I=v*m.down+S*D*.6+y*w*.4,U=g*m.down+S*L*.6+y*H*.4}else if(m.tuft){let S=m.fan+(this.Q.flutter?Math.sin(t*7+m.ph)*.08*(.3+u):0);z=d*Math.cos(S)+A*Math.sin(S)+b*.15,I=v*Math.cos(S)+D*Math.sin(S)+w*.15,U=g*Math.cos(S)+L*Math.sin(S)+H*.15}else{let S=this.Q.flutter?Math.sin(t*(6+5*u)+m.ph)*(.15+.45*u):0,y=Math.cos(S),M=Math.sin(S),C=A*y+b*M,R=D*y+w*M,B=L*y+H*M;z=C*m.side*.8+d*m.down+b*.25,I=R*m.side*.8+v*m.down+w*.25,U=B*m.side*.8+g*m.down+H*.25}let pe=Math.hypot(z,I,U)||1;z/=pe,I/=pe,U/=pe,re=I*H-U*w,ne=U*b-z*H,_=z*w-I*b;let ie=Math.hypot(re,ne,_)||1;re/=ie,ne/=ie,_/=ie;let de=this.hemp&&!m.neck?.02:.06,ve=this.mode==="held"&&T>this.ns[this.K]-.05?-.14:0,k=h[0]+z*de,P=h[1]+I*de,Y=h[2]+U*de+(m.tuft?.03:.02)+ve;if(oe||N<.001){for(let S=0;S<4;S++)r[x+S*3]=k,r[x+S*3+1]=P,r[x+S*3+2]=Y;continue}let q=k+z*N*.42,ue=P+I*N*.42,le=Y+U*N*.42;r[x]=k,r[x+1]=P,r[x+2]=Y,r[x+3]=q-re*F*.5,r[x+4]=ue-ne*F*.5,r[x+5]=le-_*F*.5+Z,r[x+6]=k+z*N,r[x+7]=P+I*N,r[x+8]=Y+U*N,r[x+9]=q+re*F*.5,r[x+10]=ue+ne*F*.5,r[x+11]=le+_*F*.5+Z;for(let S=0;S<4;S++)c[x+S*3]=b,c[x+S*3+1]=w,c[x+S*3+2]=H}let f=this.leafMesh.geometry.attributes;f.position.needsUpdate=!0,f.normal.needsUpdate=!0}dispose(){this.geo.dispose(),this.leafMesh.geometry.dispose(),this.anchor.obj.traverse(e=>{e.isMesh&&!e.userData.isOutline&&e.geometry.dispose()}),this.stub?.traverse(e=>{e.isMesh&&!e.userData.isOutline&&e.geometry.dispose()})}},$r=new Float64Array(6);var mo=Math.PI*2,ya=1e-9,ai=class{constructor(e,t){this.game=e,this.cfg=t,this.isLiana=!0,this.dead=!1,this.id=`${t.x},${t.y}`,this.len=t.len,this.x=this.px=t.x+.5,this.y=this.py=t.y,this.sway=(t.sway??Q.swayDefault)*zt,this.driven=(t.swing??0)>0,this.A=Math.min(t.swing??0,Q.swingMax)*zt,this.period=vt(t.period||Math.round(Hr(t.len)/.05)*.05,Q.periodMin,Q.periodMax),this.W=mo/this.period,this.phase=t.phase??0,this.fray=(t.fray??0)>0?Math.max(Q.frayMin,t.fray):0,this.pumpMax=Math.min(t.pumpMax||Q.thetaMax,Q.thetaMax),this.seed=(t.x*.37+t.y*.11)%1*mo,this.thf=0,this.wf=0,this.loaded=!1,this.frayT=0,this.frayAcc=0,this.snapped=!1,this.sinceSnap=0,this.uncoilT=-1,this.held=!1,this.lastW=0,this.th=this.angleAt(e.t),this.pth=this.th,this.om=this.angVelAt(e.t),this.dormant=!1,this.buildVisual()}get rider(){return this.loaded?this.game.player:null}angleAt(e){return this.driven?this.A*Math.sin(mo*(e/this.period+this.phase)):this.sway*Math.sin(mo*e/Q.swayPeriod+this.seed)}angVelAt(e){return this.driven?this.A*this.W*Math.cos(mo*(e/this.period+this.phase)):this.sway*(mo/Q.swayPeriod)*Math.cos(mo*e/Q.swayPeriod+this.seed)}angleNow(){return this.th}get aabb(){let e=Math.sin(this.th)*this.len;return{x0:Math.min(this.x,this.x+e)-.1,x1:Math.max(this.x,this.x+e)+.1,y0:this.y-this.len,y1:this.y}}step(e){let t=this.game,o=t.player,a=t.t;this.pth=this.th;let i=t.camera;if(this.dormant=!!i&&Math.abs(this.x-i.focus.x)>i.halfW+this.len+3,this.loaded){let n=o?.liana;if(n&&n.e===this){this.th=n.th,this.om=n.w,this.creak(n.w,n.amp),this.fray&&this.tear(e,o);return}this.loaded=!1}if(this.snapped&&(this.sinceSnap+=e,this.uncoilT>=0?(this.uncoilT+=e,this.uncoilT>=Q.restoreUncoil-ya&&(this.snapped=!1,this.uncoilT=-1)):!this.held&&this.sinceSnap>=Q.restoreAfter-ya&&o&&o.grounded&&!o.dead&&(this.uncoilT=0,this.frayT=0,this.frayAcc=0,this.thf=this.wf=0,t.events.emit(me.LIANA,{x:this.x,y:this.y,phase:"restore",id:this.id}))),!this.driven&&(this.thf!==0||this.wf!==0)){let n=Q.freeLenK*this.len;this.wf+=(-(Q.g/n)*Math.sin(this.thf)-Q.freeDamp*this.wf)*e,this.thf+=this.wf*e,Math.abs(this.thf)<1e-4&&Math.abs(this.wf)<.001&&(this.thf=this.wf=0)}this.th=this.thf+this.angleAt(a),this.om=this.wf+this.angVelAt(a),this.driven&&!this.dormant&&this.creak(this.om,this.A)}tear(e,t){let o=this.fray*(this.game.diff?.frayMul??1);this.frayT+=e;let a=Math.min(1,this.frayT/o);if(this.frayAcc+=(a<.6?3:3+9*(a-.6)/.4)*e,this.frayAcc>=1){this.frayAcc-=1;let i=this.x+.5*Math.sin(this.th),n=this.y-.5*Math.cos(this.th);this.game.events.emit(me.LIANA,{x:i,y:n,phase:"fray",id:this.id,fray01:a,nx:i,ny:n})}this.frayT>=o-ya&&this.snap(t)}snap(e){this.snapped=!0,this.sinceSnap=0,this.uncoilT=-1,this.loaded=!1,this.thf=this.wf=0,this.game.events.emit(me.LIANA,{x:this.x,y:this.y-.5,phase:"snap",id:this.id,ax:this.x,ay:this.y}),e?.onLianaSnap?.(this)}setMode(e){e==="coiled"?(this.loaded&&this.game.player?.onLianaSnap?.(this),this.snapped=!0,this.held=!0,this.sinceSnap=0,this.uncoilT=-1,this.loaded=!1,this.thf=this.wf=0):e==="snapped"?(this.snapped||this.snap(this.loaded?this.game.player:null),this.held=!0):(this.held=!1,this.snapped&&this.uncoilT<0&&(this.uncoilT=0,this.frayT=0,this.frayAcc=0,this.thf=this.wf=0,this.game.events.emit(me.LIANA,{x:this.x,y:this.y,phase:"restore",id:this.id})))}creak(e,t){this.lastW&&e&&Math.sign(e)!==Math.sign(this.lastW)&&t>20*zt&&!this.dormant&&this.game.events.emit(me.LIANA,{x:this.x,y:this.y,phase:"creak",id:this.id,amp:t/zt}),this.lastW=e}onRelease(e,t){this.loaded=!1,!(this.driven||this.snapped)&&(this.thf=e-this.angleAt(this.game.t),this.wf=.6*t)}reset(){this.loaded=!1,this.snapped=!1,this.sinceSnap=0,this.uncoilT=-1,this.frayT=0,this.frayAcc=0,this.thf=this.wf=0,this.lastW=0,this.th=this.pth=this.angleAt(this.game.t),this.om=this.angVelAt(this.game.t)}buildVisual(){this.vis=new ii(this),this.obj=this.vis.obj}sync(e,t){this.vis.sync(e,t??this.game.t)}remove(){this.dead=!0,this.obj.parent?.remove(this.obj)}};var _h=(s,e)=>s.x0<e.x1&&s.x1>e.x0&&s.y0<e.y1&&s.y1>e.y0,zo=class{constructor(e,t,o){this.game=e,this.x=t,this.y=o,this.px=t,this.py=o,this.dead=!1,this.obj=new Pe,this.w=.8,this.h=.8}get aabb(){return{x0:this.x-this.w/2,x1:this.x+this.w/2,y0:this.y,y1:this.y+this.h}}step(){}sync(e){this.obj.position.set(we.lerp(this.px,this.x,e),we.lerp(this.py,this.y,e),0)}remove(){this.dead=!0,this.obj.parent?.remove(this.obj)}},Ch={causeway:{scale:.85,ink:.022},sanctum:{scale:.85,ink:.022}};function Ah(s){if(s.coinBatch)return s.coinBatch;let e=new is({shadows:s.R?.tierName!=="low"}),t=Ch[s.level?.def?.biome];t&&(e.scale=t.scale,e.hull.material.uniforms.uThickness.value=t.ink),s.coinBatch=e,s.scene.add(e.group);let o=()=>{let a=s.camera,i=a.cam.position.x,n=(a.halfW||9)+2;e.update(i-n,i+n)};return s.updaters?s.updaters.push(o):e.update(),e}var Lo=class extends zo{constructor(e,t){super(e,t.x,t.y+.2),this.w=.6,this.h=.7,this.popT=-1,this.t=0,this.phase=(t.x*.37+t.y*.61)%6.283,this.transient=!!t.transient,Ah(e).add(this)}pose(e){let t=this.t,o=this.obj.position;return e.x=o.x,e.z=0,e.s=.9,e.y=o.y+.35+Math.sin(t*2.5+this.phase)*.054,e.rot=this.popT>=0?t*25:t*3.2+this.phase,e}step(e){if(this.popT>=0){this.popT+=e,this.y+=e*9*(1-this.popT*2.5),this.popT>.38&&this.remove();return}_h(this.aabb,this.game.player.aabb)&&this.collect()}collect(){this.game.collectCoin(this.x,this.y+.35),this.remove()}pop(){this.popT=0}sync(e,t){super.sync(e),this.t=t}},cs=class extends zo{constructor(e,t){super(e,t.x,t.y),this.w=1,this.h=2.4,this.active=!1,this.actK=0,this.actT=0,this.totem=Vr(),this.totem.group.position.z=-.75,this.obj.add(this.totem.group)}step(){let e=this.game.player;!this.active&&!e.dead&&e.x>=this.x-.3&&e.y<this.y+12&&(this.active=!0,this.actT=this.game.t,this.x>=this.game.checkpoint.x-.5&&this.game.setCheckpoint(this.x,this.y))}sync(e,t){super.sync(e);let o=this.active?Math.min(1,Math.max(0,(t-this.actT)/.7)):0;o!==this.actK&&(this.actK=o,this.totem.setActive(o*o*(3-2*o))),this.totem.update(t,o)}},Xt=class extends zo{constructor(e,t){super(e,t.x,t.y),this.w=.8,this.h=Ot.sunY+.9,this.taken=!1,this.totem=Ir({biome:e.level?.def?.biome}),this.banner=this.totem.banner,this.obj.add(this.totem.group)}step(e){if(this.taken){this.banner.position.y=Math.max(1.9,this.banner.position.y-e*5);return}let t=this.game.player;if(t.x+X.width/2>this.x-.2&&t.y>this.y-1){this.taken=!0;let o=we.clamp((t.y-this.y)/Ot.grab,0,1);this.game.reachGoal(this,o)}}sync(e,t){super.sync(e),this.totem.update(t,this.taken),this.banner.rotation.y=Math.sin(t*1.3)*.12}},ls=class extends zo{constructor(e,t,o="up"){super(e,t.x,t.y);let a=new Pe,i=e.level?.def?.biome;this.carved=i==="causeway"||i==="sanctum";let n=o==="right"?-Math.PI/2:o==="down"?Math.PI:0,r=()=>{let f=new Gt;return f.moveTo(0,.36),f.lineTo(.3,.02),f.lineTo(.11,.02),f.lineTo(.11,-.34),f.lineTo(-.11,-.34),f.lineTo(-.11,.02),f.lineTo(-.3,.02),f.closePath(),new Yt(f)},c=this.carved?[Ho(r(),9406586,{p:[0,.8,.143],r:[0,0,n],s:[1.36,1.3,1]}),Ho(r(),1182986,{p:[0,.8,.147],r:[0,0,n],s:[1.2,1.16,1]})]:[],h=new Ee(Dh([Ho(new We(1.05,1.3,.28),G.stoneLight,{p:[0,.8,0],r:[0,0,.03]}),Ho(new We(1.2,.18,.4),G.stoneDark,{p:[0,.09,0]}),Ho(new We(1.12,.12,.34),this.carved?4612159:G.mossJade,{p:[.02,1.49,0],r:[0,0,.03]}),Ho(new Se(.2,6,4),this.carved?5663546:G.mossLime,{p:[-.35,1.5,.08],s:[1.3,.5,1]}),...c]),Fh());h.material=So(h.material,"tablet"),h.castShadow=!0,h.receiveShadow=!0,At(h,1971212,.018);let l=new Gt;l.moveTo(0,.36),l.lineTo(.3,.02),l.lineTo(.11,.02),l.lineTo(.11,-.34),l.lineTo(-.11,-.34),l.lineTo(-.11,.02),l.lineTo(-.3,.02),l.closePath(),this.arrowMat=new pt({color:G.glyphGlow});let u=new Ee(new Yt(l),this.arrowMat);u.position.set(0,.8,this.carved?.152:.15),o==="right"?u.rotation.z=-Math.PI/2:o==="down"&&(u.rotation.z=Math.PI),u.userData.noOutline=!0,this.arrow=u,a.add(h,u),a.position.z=-1,a.rotation.y=.12,this.obj.add(a)}sync(e,t){super.sync(e);let o=.5+.5*Math.sin(t*4);this.arrow.scale.setScalar(this.carved?.9+o*.05:.92+o*.14),this.arrowMat.color.setHex(G.glyphGlow).multiplyScalar(this.carved?.42+o*.2:.75+o*.5)}};function e0(s,e){switch(e.ch){case"A":return new ls(s,e,"up");case">":return new ls(s,e,"right");case"V":return new ls(s,e,"down");case"L":{let t=s.level?.def?.lianas?.find(o=>o.x===e.tx&&o.y===e.ty);return t?new ai(s,t):null}default:return null}}var Qr=new je,Hh=new Ze,zh=new ft,Lh=new K,Ph=new K,ni=new j;function Ho(s,e,{p:t=[0,0,0],r:o=[0,0,0],s:a=[1,1,1]}={}){let i=s.index?s.toNonIndexed():s;if(i!==s&&s.dispose(),i.deleteAttribute("uv"),Qr.compose(Lh.set(t[0],t[1],t[2]),Hh.setFromEuler(zh.set(o[0],o[1],o[2])),Ph.set(a[0],a[1],a[2])),i.applyMatrix4(Qr),a[0]*a[1]*a[2]<0){let c=i.attributes.position,h=i.attributes.normal;for(let l=0;l<c.count;l+=3)for(let u of[c,h])for(let f=0;f<3;f++){let p=u.getComponent(l+1,f);u.setComponent(l+1,f,u.getComponent(l+2,f)),u.setComponent(l+2,f,p)}}let n=i.attributes.position.count,r=new Float32Array(n*3);ni.set(e);for(let c=0;c<n;c++)r[c*3]=ni.r,r[c*3+1]=ni.g,r[c*3+2]=ni.b;return i.setAttribute("color",new be(r,3)),i}function Dh(s){let e=He(s,!1);for(let t of s)t.dispose();return e.computeBoundingSphere(),e}var Gh=null;function Fh(s=!1){return s?De({vertexColors:!0,rim:.7,spec:.25}):Gh??=De({vertexColors:!0,rim:.6,spec:.2})}var t0=1/120,Bh=Object.freeze({axisX:()=>0,held:()=>!1,pressed:()=>!1}),Wh=Object.freeze({preset:"explorer",gameSpeed:1,timer:!1,timeLimit:null,maxHearts:3,heartsMode:!0,heartRegenDelay:10,oneHit:!1,invincible:!1,hurtInvulnMul:1.25,pitRescue:!0,pitRescueY:-2,pitRescueHeartCost:0,rescueDuration:1,rescueInvuln:1.5,lives:5,infiniteLives:!0,enemySpeedMul:.8,enemySightMul:.8,enemyTelegraphMul:1.35,enemyHpBonus:0,coyoteMul:1.5,bufferMul:1.4,lianaGrabMul:1.25,frayMul:1.35,crumbleMul:1.35,checkpoints:"all",extraHazards:!1,scoreMul:1,helpOffers:!1,respawnPower:!1,mercyPowerAfterDeaths:null,guideTrail:!1});function Nh(s,e,t,o=.31){let a=Math.floor(t-.01),i=Math.floor(t+.01),n=c=>s.isSolid(c,a)&&!s.isCrumble?.(c,a)||s.isOneWay(c,a);if(!n(Math.floor(e-o))||!n(Math.floor(e+o)))return!1;let r=Math.floor(e);for(let c=0;c<2;c++){if(s.isSolid(r,i+c))return!1;for(let h=-1;h<=1;h++)if(s.isHazard(r+h,i+c)||s.isHazard(r+h,a))return!1}return!0}var ri=class{constructor({renderer:e,R:t,input:o,fx:a,makeHero:i}){this.renderer=e,this.R=t,this.input=o,this.fx=a,this.makeHero=i,this.diff=Wh,this.events=new Ts,this.scene=new Ua,this.camera=new Xs(16/9),this.entities=[],this.t=0,this.state="play",this.cutscene=!1,this.stats={coins:0,coinsLevel:0,hearts:3,maxHearts:3,rescues:0,elapsed:0,falls:0}}async load(e){this.level=nn(e),this.map=this.level.map,this.stats.hearts=this.stats.maxHearts=this.diff.maxHearts;let t=new Set((e.props??[]).map(i=>i.name).filter(i=>Gs.includes(i)&&i!=="temple_stepped"));e.map.some(i=>i.includes("="))&&t.add("rope_bridge_segment"),await Ii([...t]),this.assets={has:i=>io(i),clone:i=>Jo(i)};let o=await Cr(this,this.level,{tier:this.R.tierName});this.updaters=o.updaters;let a=this.level.start;this.checkpoint={x:a.x,y:a.y},this.safeGround={x:a.x,y:a.y},this.safeT=0,this.player=new es(this,a.x,a.y),this.hero=await this.makeHero(),this.heroShadow=Nr(1),this.scene.add(this.heroShadow);for(let i of this.level.spawns){let n=null;switch(i.ch){case"o":n=new Lo(this,i);break;case"K":n=new cs(this,i);break;case"G":n=new Xt(this,i);break;default:n=e0(this,i)}n&&this.addEntity(n)}for(let i of this.entities)i.spawnAt={x:i.x,y:i.y},i instanceof Xt&&(i.bannerY0=i.banner.position.y);this.allEntities=[...this.entities],this.lianas=this.entities.filter(i=>i.isLiana),this.coinCount=this.entities.filter(i=>i instanceof Lo).length,this.camera.snap(this.player,this.level),this.wireEvents(),this.fx?.attach?.(this),this.R.setupPost?.(this.scene,this.camera.cam),this.events.emit(me.LEVEL_START,{id:e.id,name:e.name})}addEntity(e){this.entities.push(e),this.scene.add(e.obj)}wireEvents(){let e=this.events;e.on(me.DIE,t=>this.onDeath(t)),e.on(me.SHAKE,t=>this.camera.shake(t.amount??.2)),e.on(me.RESPAWN,()=>{for(let t of this.lianas??[])t.reset()})}collectCoin(e,t,o=!1){this.stats.coins++,this.stats.coinsLevel++,this.events.emit(me.COIN,{x:e,y:t,total:this.stats.coins,fromBlock:o})}loseHeart(){this.stats.hearts--,this.events.emit(me.HEARTS,{hearts:this.stats.hearts,max:this.stats.maxHearts,delta:-1})}addScore(){}stomp(){}onHeadBump(e,t){this.events.emit(me.BLOCK_HIT,{x:e+.5,y:t,content:"solid"})}setCheckpoint(e,t){this.checkpoint={x:e,y:t},this.safeGround={x:e,y:t},this.events.emit(me.CHECKPOINT,{x:e,y:t})}restorePower(){return!1}reachGoal(e,t){this.player.liana&&this.player.leaveLiana("goal"),this.state="clear";let o=this.player;this.events.emit(me.GOAL,{x:e.x,y:o.y,height01:t,goalY:e.y}),this.clearT=0,this.goal=e,this.slideV=Math.min(0,o.vy)}onDeath(e){this.state="dead",this.deadT=0,this.player.vy=14,this.deathCause=e?.cause,this.respawnDelay=this.deathCause==="pit"||this.deathCause==="water"?.9:1.4}respawn(){let e=this.player;e.resetMotion?.(),e.x=e.px=this.checkpoint.x,e.y=e.py=this.checkpoint.y+.01,e.vx=e.vy=0,e.dead=!1,e.power=0,e.invulnT=1,this.stats.hearts=this.diff.maxHearts,this.safeGround={...this.checkpoint},this.camera.snap(e,this.level),this.state="play",this.events.emit(me.RESPAWN,{x:e.x,y:e.y})}resetLevel(){let e=this.level.start;for(let t of this.allEntities)t.x=t.px=t.spawnAt.x,t.y=t.py=t.spawnAt.y,t instanceof Lo?(t.dead=!1,t.popT=-1,t.obj.parent||this.scene.add(t.obj)):t instanceof cs?t.active=!1:t instanceof Xt?(t.taken=!1,t.banner.position.y=t.bannerY0):t.isLiana&&t.reset();this.entities=[...this.allEntities],Object.assign(this.stats,{coins:0,coinsLevel:0,hearts:this.diff.maxHearts,rescues:0,elapsed:0,falls:0}),this.state="play",this.goal=null,this.clearT=0,this.clearStillT=null,this.victoryT=null,this.clearedEmitted=!1,this.rescueTo=null,this.checkpoint={x:e.x,y:e.y},this.safeGround={x:e.x,y:e.y},this.safeT=0,this.player=new es(this,e.x,e.y),this.hero.resetSecondary?.(),this.fx&&(this.fx.n=0),this.camera.snap(this.player,this.level)}finishAtEdge(){let e=this.allEntities.find(i=>i instanceof Xt),t=this.player;t.liana&&t.leaveLiana("goal"),t.resetMotion?.(),e&&(e.taken=!0,this.goal=e);let o=this.level.def.clearStopX??e?.x??t.x,a=e?.y??t.y;t.x=t.px=o,t.y=t.py=a,t.vx=t.vy=0,t.grounded=!0,t.facing=1,t.dead=!1,this.state="clear",this.clearT=2,this.clearStillT=2,this.victoryT=2,this.clearedEmitted=!0,this.camera.snap(t,this.level);for(let i of this.lianas)i.step(1/120)}isTempStone(){return!1}isDeadEnd(){return!1}trackSafeGround(e){let t=this.player;this.safeT=t.grounded?this.safeT+e:0,!(this.safeT<.15||!Nh(this.map,t.x,t.y))&&(this.safeGround.x=t.x,this.safeGround.y=t.y)}startRescue(e,t=null){if(!this.diff.pitRescue&&!t?.to||this.state!=="play")return!1;this.state="rescue",this.rescueT=0,this.rescueFrom={x:e.x,y:e.y},t?.to&&(this.rescueTo=t.to),e.resetMotion?.(),e.dead=!1;let o=this.rescueTo??this.safeGround;return this.stats.falls++,this.events.emit(me.RESCUE,{phase:"start",x:o.x,y:o.y,fromX:e.x,fromY:e.y}),!0}stepRescue(e){let t=this.player,o=this.diff,a=this.rescueFrom,i=this.rescueTo??this.safeGround;this.rescueT+=e;let n=Math.min(1,this.rescueT/o.rescueDuration),r=n*n*(3-2*n);t.px=t.x,t.py=t.y,t.x=a.x+(i.x-a.x)*r,t.y=a.y+(i.y+.4-a.y)*r+Math.sin(r*Math.PI)*2.5,t.vx=(t.x-t.px)/e,t.vy=(t.y-t.py)/e,Math.abs(i.x-a.x)>.05&&(t.facing=Math.sign(i.x-a.x)),t.grounded=!1,!(n<1)&&(t.x=t.px=i.x,t.y=t.py=i.y,t.vx=t.vy=0,t.grounded=!0,t.invulnT=o.rescueInvuln,this.rescueTo=null,this.stats.rescues++,this.state="play",this.events.emit(me.RESCUE,{phase:"end",x:i.x,y:i.y}))}step(e){for(let t of this.entities)t.px=t.x,t.py=t.y;if(this.t+=e,this.state==="play"){if(this.player.step(e,this.cutscene?Bh:this.input),this.state==="rescue"){this.camera.update(e,this.player,this.level),this.fx?.step?.(e);return}for(let t of this.entities)t.dead||t.step(e);this.entities.some(t=>t.dead)&&(this.entities=this.entities.filter(t=>!t.dead)),this.stats.elapsed+=e,this.trackSafeGround(e)}else if(this.state==="rescue")this.stepRescue(e);else if(this.state==="dead"){this.deadT+=e;let t=this.player;this.deadT>.35&&(t.vy-=40*e,t.y+=t.vy*e),this.deadT>(this.respawnDelay??1.4)&&this.respawn()}else if(this.state==="clear"){this.clearT+=e;let t=this.player,o=this.goal;if(t.px=t.x,t.py=t.y,this.clearT<1.2){let a=o.x-.45-t.x;t.x+=Math.abs(a)<.005?a:a*(1-Math.exp(-e/.04));let i=o.y+Ot.grab+.3,n=t.y>i?16:7;this.slideV=Math.max(-n,(this.slideV??0)-e*(t.y>i?60:40)),t.y=Math.max(o.y,t.y+this.slideV*e),t.vx=0,t.vy=0,t.grounded=t.y<=o.y+.01}else{let a=this.level.def.clearStopX??1/0;t.vx=t.x<a-.02?Math.min(4.2,(a-t.x)*5+.6):0,t.x=Math.min(a,t.x+t.vx*e),t.y=Math.max(o.y,t.y-e*9),t.grounded=t.y<=o.y+.01,t.facing=1,t.vx===0&&this.clearStillT==null&&(this.clearStillT=this.clearT)}for(let a of this.entities)!a.dead&&a instanceof Xt&&a.step(e);for(let a of this.lianas)a.step(e);this.clearStillT!=null&&this.clearT-this.clearStillT>.15&&!this.clearedEmitted&&(this.clearedEmitted=!0,this.victoryT=this.clearT,this.events.emit(me.LEVEL_CLEAR,{id:this.level.def.id,coins:this.stats.coinsLevel,coinsTotal:this.coinCount,elapsed:+this.stats.elapsed.toFixed(2),falls:this.stats.falls}))}this.camera.update(e,this.player,this.level),this.fx?.step?.(e)}pose(e,t){let o=this.player,a=this.t-(1-e)*t0;this.renderT=a,this.camera.interpolate(e);let i=we.lerp(o.px,o.x,e),n=we.lerp(o.py,o.y,e);if(!this.hero.claimed){this.heroShadow.visible=!1,this.poseWorld(e,t,a);return}let r=o.pvisTh+(o.visTh-o.pvisTh)*e;if(r!==0){let p=n+X.height/2,m=i-Q.bodyMid*Math.sin(r),x=p+Q.bodyMid*Math.cos(r)-Q.handY,T=this.t-o.lianaCatchT;if(T<.4){let v=Math.exp(-T/.06);m+=o.lianaSnapX*v,x+=o.lianaSnapY*v}let d=qr(o,a);d&&(m+=d*Math.sin(r),x-=d*Math.cos(r)),this.hero.root.position.set(m,x,0)}else this.hero.root.position.set(i,n,0);let c=o.doomT>=0?this.state==="dead"?1:Math.min(1,(o.doomT+e*t0)/qs.fade):0;c>0?(this.hero.root.position.y-=.8*c,this.hero.root.scale.setScalar(1-.7*c*c)):this.hero.root.scale.x!==1&&this.hero.root.scale.setScalar(1),this.hero.setFacing(o.facing);let h=o.invulnT>0&&Math.sin(a*40)>0;this.hero.root.visible=!this.hideHero&&!h&&c<1;let l=o.animState(this.state==="dead",this.victoryT!=null?"victory":void 0);l.swingTh=r,this.hero.update(t,l);let u=Math.floor(o.y+.01);for(;u>-3&&!this.map.isSolid(Math.floor(o.x),u-1)&&!this.map.isOneWay(Math.floor(o.x),u-1);)u--;this.heroShadow.visible=!this.hideHero&&u>-3&&this.state!=="dead"&&!(o.doomT>=0),this.heroShadow.position.set(i,u+.03,.1);let f=Math.max(0,o.y-u);this.heroShadow.scale.setScalar(Math.max(.35,1-f*.08)),this.heroShadow.material.opacity=Math.max(.25,1-f*.1),this.poseWorld(e,t,a)}poseWorld(e,t,o){for(let a of this.entities)a.sync(e,o);for(let a of this.updaters)a(o,t);cn(this.camera.cam,this.sunDir,o),this.hero.updateUniforms?.(this.camera.cam,this.sunDir,o),this.fx?.render?.(e,t,this.camera.cam)}render(e,t){this.pose(e,t),this.R.render(this.scene,this.camera.cam)}resize(e,t){this.camera.setAspect(e/t)}dispose(){try{this.env?.dispose?.()}catch(t){console.warn("[env] dispose",t)}this.events.clear(),this.fx?.clear?.();let e=this.hero?.claimed;this.hero?.release?.(),e&&this.hero.root.parent===this.scene&&this.scene.remove(this.hero.root),this.R?.disposeScene?.(this.scene),this.scene.clear()}};var o0=()=>"",Oh=s=>String(s),Po=900,li=1.55,Be={PUFF:0,STAR:1,LEAF:2,RING:3,STREAK:4,FLAME:5,CONFETTI:6,DROP:7,FLASH:8},lt=Math.PI*2,s0=[15004394,13625052,16054512],V=Math.random,ci=new j,i0=new Map;function Uh(s){let e=i0.get(s);return e||(ci.set(s),e=new Float32Array([ci.r,ci.g,ci.b]),i0.set(s,e)),e}var hi=class{constructor(){let e=new Qa;e.setAttribute("position",new _e([-.5,-.5,0,.5,-.5,0,.5,.5,0,-.5,.5,0],3)),e.setIndex([0,1,2,0,2,3]),this.aPos=new Float32Array(Po*3),this.aCol=new Float32Array(Po*3),this.aMisc=new Float32Array(Po*4),this.aExt=new Float32Array(Po*4);let t=(i,n)=>new gs(i,n).setUsage(Dt);e.setAttribute("iPos",t(this.aPos,3)),e.setAttribute("iCol",t(this.aCol,3)),e.setAttribute("iMisc",t(this.aMisc,4)),e.setAttribute("iExt",t(this.aExt,4)),e.instanceCount=0;let o=new Ce({vertexShader:`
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
        }`,transparent:!0,depthWrite:!1,blending:Ra,blendEquation:_a,blendSrc:Ca,blendDst:Aa});this.mesh=new Ee(e,o),this.mesh.frustumCulled=!1,this.mesh.renderOrder=10,this.geo=e;let a=()=>new Float32Array(Po);this.n=0,this.x=a(),this.y=a(),this.z=a(),this.vx=a(),this.vy=a(),this.vz=a(),this.grav=a(),this.drag=a(),this.s0=a(),this.s1=a(),this.rot=a(),this.vr=a(),this.life=a(),this.age=a(),this.cr=a(),this.cg=a(),this.cb=a(),this.shape=a(),this.aspect=a(),this.add=a(),this.flut=a(),this.seed=a(),this.align=a(),this.fields=[this.x,this.y,this.z,this.vx,this.vy,this.vz,this.grav,this.drag,this.s0,this.s1,this.rot,this.vr,this.life,this.age,this.cr,this.cg,this.cb,this.shape,this.aspect,this.add,this.flut,this.seed,this.align],this.density=1,this.onStep=[],this.onFrame=[],this.popups=[],this.layer=null,this.flyPool=[],this.flies=[],this._v=new K}attach(e){this.game=e,e.scene.add(this.mesh),e.R?.tierName==="low"&&(this.density=.6);let t=e.events;t.on("score",o=>{o.popup!==!1&&this.popup(o.x,o.y,o.amount)}),t.on("gem",o=>this.popup(o.x,o.y+.6,o0("pop.idol"),"idol")),t.on("powerup",o=>this.popup(o.x,o.y+1.2,o0("pop.charm"),"power"))}emit(e,t,o,a,i,n,r,c,h,l){if(this.n>=Po)return-1;let u=this.n++,f=Uh(l);return this.x[u]=t,this.y[u]=o,this.z[u]=a,this.vx[u]=i,this.vy[u]=n,this.vz[u]=0,this.grav[u]=0,this.drag[u]=2,this.s0[u]=c,this.s1[u]=h,this.rot[u]=0,this.vr[u]=0,this.life[u]=r,this.age[u]=0,this.cr[u]=f[0],this.cg[u]=f[1],this.cb[u]=f[2],this.shape[u]=e,this.aspect[u]=1,this.add[u]=0,this.flut[u]=0,this.seed[u]=V()*lt,this.align[u]=0,u}kill(e){let t=--this.n;if(e===t)return;let o=this.fields;for(let a=0;a<o.length;a++)o[a][e]=o[a][t]}count(e){return Math.max(1,Math.round(e*this.density))}dust(e,t,o=6,a=G.dust??15918792,i=1){for(let n=this.count(o);n-- >0;){let r=(V()-.5)*Math.PI,c=this.emit(Be.PUFF,e+(V()-.5)*.4,t+.1,.2+V()*.4,Math.sin(r)*(2+V()*2.5),.8+V()*1.6,.35+V()*.3,(.35+V()*.25)*i,.05,a);c>=0&&(this.drag[c]=5,this.grav[c]=-1.5)}}landDust(e,t,o){let a=this.count(4+o*10);for(let i=0;i<a;i++){let n=i%2?1:-1,r=(3+o*7)*(.5+V()*.7),c=this.emit(Be.PUFF,e+n*(.2+V()*.2),t+.08,.15+V()*.5,n*r,.4+V()*(1+o*2),.35+V()*.3+o*.2,(.28+V()*.2)*(.8+o*.8),.06,15852482);c>=0&&(this.drag[c]=6,this.grav[c]=-1.2,this.rot[c]=V()*lt)}if(o>.55){this.ground(e,t+.05,.4,2.4+o*1.5,16773584,.35);for(let i=this.count(4+o*4);i-- >0;){let n=this.emit(Be.DROP,e+(V()-.5)*.6,t+.1,.4,(V()-.5)*6,3+V()*4,.5+V()*.3,.12,.08,G.stoneMid??10127984);n>=0&&(this.grav[n]=24,this.drag[n]=1)}}}jumpDust(e,t,o){let a=this.count(o==="spring"?3:5);for(let i=0;i<a;i++){let n=i%2?1:-1,r=this.emit(Be.PUFF,e+n*.15,t+.05,.3+V()*.3,n*(1.5+V()*2),-.2+V()*.6,.3+V()*.2,.3+V()*.15,.05,15852482);r>=0&&(this.drag[r]=6)}o==="spring"&&this.ground(e,t+.2,.5,2.6,G.flowerRed??14700586,.3,.6)}wallKick(e,t,o){let a=e+o*.35;for(let i=this.count(5);i-- >0;){let n=this.emit(Be.PUFF,a,t+.4+V()*.8,li,-o*(1.5+V()*2.5),(V()-.3)*2,.35+V()*.2,.3+V()*.15,.05,15391672);n>=0&&(this.drag[n]=5)}this.streaks(a,t+.8,4,16773312,-o,.6,7)}runPuff(e,t,o,a=1){let i=this.emit(Be.PUFF,e-o*.25,t+.08,.2+V()*.4,-o*(.6+V()*1.2)*a,.5+V()*.9,.35+V()*.25,(.18+V()*.16)*(.7+a*.5),.36*a,15720639);i>=0&&(this.drag[i]=4,this.grav[i]=-.8,this.rot[i]=V()*lt)}skidSmoke(e,t,o){let a=this.emit(Be.PUFF,e+o*.3,t+.06,.2+V()*.5,o*(1+V()*2),.6+V()*1.2,.45+V()*.25,.22+V()*.12,.5,15064267);a>=0&&(this.drag[a]=3.5,this.grav[a]=-1.5,this.rot[a]=V()*lt),V()<.35&&this.streaks(e+o*.2,t+.05,1,16773832,-o,.25,6)}wallSlide(e,t,o,a){let i=e+o*.33,n=t+.25,r=this.emit(Be.PUFF,i,n+V()*.15,li,-o*(.6+V()*1),.5+V()*.9,.45+V()*.25,.26+V()*.14,.55,V()<.5?13217408:14864292);if(r>=0&&(this.drag[r]=4,this.grav[r]=-.6,this.rot[r]=V()*lt),V()<.45){let c=this.emit(Be.PUFF,i,t+1+V()*.2,li,-o*(.4+V()*.6),.3+V()*.5,.35+V()*.2,.18+V()*.1,.36,14074263);c>=0&&(this.drag[c]=4,this.grav[c]=-.4,this.rot[c]=V()*lt)}if(V()<.5){let c=this.emit(Be.STREAK,i,n+.1,li,-o*(1+V()*2),1.5+V()*2.5,.18+V()*.12,.2,.08,V()<.5?16769674:16757575);c>=0&&(this.grav[c]=14,this.drag[c]=2,this.align[c]=1,this.aspect[c]=.22,this.add[c]=.9)}}sparkle(e,t,o=8,a=G.goldLight,i=1){for(let n=0,r=this.count(o);n<r;n++){let c=n/r*lt+V()*.4,h=(3+V()*3)*i,l=this.emit(Be.STAR,e,t,.5,Math.cos(c)*h,Math.sin(c)*h,.45+V()*.25,.45,0,a);l>=0&&(this.drag[l]=4,this.rot[l]=V(),this.vr[l]=6,this.add[l]=.6)}}streaks(e,t,o,a,i=0,n=.5,r=9){for(let c=0,h=this.count(o);c<h;c++){let l=V()*lt;i&&(l=(i>0?0:Math.PI)+(V()-.5)*1.6);let u=r*(.6+V()*.6),f=this.emit(Be.STREAK,e,t,.55,Math.cos(l)*u,Math.sin(l)*u,.18+V()*.14,n,n*.3,a);f>=0&&(this.drag[f]=6,this.align[f]=1,this.aspect[f]=.16,this.add[f]=.85,this.grav[f]=6)}}ring(e,t,o,a,i,n=.35,r=.7){let c=this.emit(Be.RING,e,t,.6,0,0,n,o,a,i);return c>=0&&(this.add[c]=r),c}ground(e,t,o,a,i,n=.35,r=.3){let c=this.ring(e,t,o,a,i,n,r);c>=0&&(this.aspect[c]=.28)}flash(e,t,o,a,i=.16){let n=this.emit(Be.FLASH,e,t,.7,0,0,i,o,o*1.3,a);n>=0&&(this.add[n]=1)}stompBurst(e,t,o=1,a){let i=Math.min(6,o);this.flash(e,t,1.4+i*.2,16774336,.12),this.ring(e,t,.4,2.4+i*.35,16773296,.3,.8),this.sparkle(e,t,5+i,16769146,.9),this.streaks(e,t,6+i,16777215,0,.55,10);for(let n=this.count(6);n-- >0;){let r=V()*lt,c=3+V()*4,h=this.emit(Be.LEAF,e,t,.4,Math.cos(r)*c,Math.sin(r)*c+2,.55+V()*.3,.3,.1,a?a[n%a.length]:n%2?G.grassTip:G.leafTeal);h>=0&&(this.drag[h]=3,this.grav[h]=12,this.rot[h]=V()*6,this.vr[h]=10)}}burst(e,t,o=10,a){for(let i=this.count(o);i-- >0;){let n=V()*lt,r=3+V()*4,c=this.emit(Be.LEAF,e,t,.4,Math.cos(n)*r,Math.sin(n)*r+2,.5+V()*.3,.3,.05,a?a[i%a.length]:i%2?G.grassTip:G.leafTeal);c>=0&&(this.drag[c]=3,this.grav[c]=12,this.rot[c]=V()*6,this.vr[c]=10)}this.flash(e,t,1.6,16777215,.16)}chips(e,t,o,a=G.stoneMid??10127984,i=5){for(let n=this.count(o);n-- >0;){let r=this.emit(Be.CONFETTI,e+(V()-.5)*.6,t,.45,(V()-.5)*5,i*(.5+V()*.7),.5+V()*.3,.14+V()*.08,.1,a);r>=0&&(this.grav[r]=26,this.drag[r]=1,this.rot[r]=V()*lt,this.vr[r]=(V()-.5)*20)}}implode(e,t,o=6,a=13482138,i=.9,n=.35){for(let r=this.count(o);r-- >0;){let c=r/o*lt+V()*.5,h=Math.cos(c)*i,l=Math.sin(c)*i*.6,u=this.emit(Be.PUFF,e+h,t+l,.5,-h/n,-l/n,n,.3,.12,a);u>=0&&(this.drag[u]=0,this.add[u]=.15)}}leaves(e,t,o,a=.8){let i=[G.grassTip??10275898,G.leafTeal??3116906,G.grassMid??5941306,G.flowerOrange??15764004];for(let n=this.count(o);n-- >0;){let r=this.emit(Be.LEAF,e+(V()-.5)*a,t+V()*.3,.3+V()*.5,(V()-.5)*2.2,1.5+V()*2.5,1.2+V()*.9,.26+V()*.12,.2,i[n%(V()<.15?4:3)]);r>=0&&(this.grav[r]=5,this.drag[r]=2.5,this.flut[r]=1.6+V()*1.4,this.rot[r]=V()*lt,this.vr[r]=(V()-.5)*6)}}flame(e,t,o=.5,a=16747036){let i=this.emit(Be.FLAME,e+(V()-.5)*o*.35,t,.25,(V()-.5)*.4,1.2+V()*1.2,.35+V()*.25,o*(.85+V()*.4),o*.3,V()<.3?16734740:a);i>=0&&(this.drag[i]=1.5,this.grav[i]=-1.5,this.add[i]=.45,this.flut[i]=.5,this.aspect[i]=1.4)}ember(e,t,o=16760896){let a=this.emit(Be.FLASH,e,t,.5,(V()-.5)*.8,1+V()*1.6,.5+V()*.4,.2+V()*.12,.02,o);a>=0&&(this.drag[a]=1.5,this.add[a]=1,this.flut[a]=.8)}confetti(e,t,o,a=1){let i=[G.heroScarf??14168620,G.gold??15905076,G.jade??3129231,G.flowerOrange??15764004,G.flowerMagenta??13648010,16774360];for(let n=this.count(o);n-- >0;){let r=Math.PI/2+(V()-.5)*1.8*a,c=7+V()*8,h=this.emit(Be.CONFETTI,e,t,.3+V()*.8,Math.cos(r)*c,Math.sin(r)*c,2+V()*1.4,.2+V()*.08,.16,i[n%i.length]);h>=0&&(this.grav[h]=9,this.drag[h]=2.2,this.flut[h]=1.2+V(),this.rot[h]=V()*lt,this.vr[h]=(V()-.5)*14,this.aspect[h]=.6)}}splash(e,t,o=1,a=0){let i=[G.waterShallow??8380624,15400955,G.waterMid??3125416];for(let n=this.count(18*o+a*16);n-- >0;){let r=n<a*16,c=Math.PI/2+(V()-.5)*(r?.5:1.5),h=r?11+V()*7:(5+V()*7)*o,l=this.emit(Be.DROP,e+(V()-.5)*.5,t,.4+V()*.4,Math.cos(c)*h,Math.sin(c)*h,.6+V()*.4,.14+V()*.12,.08,i[n%3]);l>=0&&(this.grav[l]=26,this.drag[l]=.8,this.add[l]=.25)}this.ground(e,t+.05,.5,3.4*o,14680056,.55,.4),this.ground(e,t+.05,.3,2*o,14680056,.75,.4);for(let n=this.count(5+a*6);n-- >0;){let r=n<a*6?6+V()*8:1+V()*2,c=this.emit(Be.PUFF,e+(V()-.5)*.8,t+.2,.5,(V()-.5)*2,r,.6+V()*.3,.4,.9,15400955);c>=0&&(this.drag[c]=2.2,this.grav[c]=3,this.add[c]=.2)}}mistSwallow(e,t,o=0,a=-8){for(let i=this.count(10);i-- >0;){let n=i/10*lt+V()*.4,r=.4+V()*.4,c=this.emit(Be.PUFF,e+Math.cos(n)*r,t+.5+Math.sin(n)*r*.8,.6+V()*.5,o*.9+Math.cos(n)*1.2,a*.9+Math.sin(n)*1.2,.5+V()*.2,.4+V()*.2,1.3+V()*.5,s0[i%3]);c>=0&&(this.drag[c]=1.2,this.rot[c]=V()*lt,this.add[c]=.1)}}mistPuff(e,t,o,a,i){let n=this.emit(Be.PUFF,e+(V()-.5)*.9,t+.2+V()*1.4,.7+V()*.4,o*.95,a*.95+(V()-.3)*1.5,.35+V()*.15,.5+i*.4,1.1+i*.9,s0[Math.floor(V()*3)]);n>=0&&(this.drag[n]=.6,this.grav[n]=0,this.rot[n]=V()*lt,this.add[n]=.08)}popup(e,t,o,a=""){if(!this.layer)return;let i=document.createElement("div");i.className="popup "+a,i.textContent=typeof o=="number"?Oh(o):o,this.layer.appendChild(i);let n=0;for(let r of this.popups)r.t<.45&&Math.abs(r.x-e)<1.3&&Math.abs(r.y+r.stack-(t+n))<.5&&(n=r.y+r.stack-t+.55);this.popups.push({el:i,x:e,y:t,t:0,stack:n,lift:0,w:0,h:0})}coinFly(e,t){if(!this.layer||this.flies.length>10)return;let o=this.flyPool.pop();o||(o=document.createElement("div"),o.style.cssText="position:absolute;left:0;top:0;width:22px;height:22px;margin:-11px 0 0 -11px;border-radius:50%;pointer-events:none;will-change:transform,opacity;background:radial-gradient(circle at 35% 30%,#fff6b0 0,#ffc21a 55%,#c77800 100%);border:2px solid #6a3a00;box-shadow:0 0 10px rgba(255,210,90,.8)"),this.layer.appendChild(o);let i=(document.querySelector("#coins .ico")||document.getElementById("coins"))?.getBoundingClientRect?.();this.flies.push({el:o,x:e,y:t,t:0,tx:i?i.left+i.width/2:60,ty:i?i.top+i.height/2:30,sx:0,sy:0,init:!1})}step(e){for(let o=0;o<this.onStep.length;o++)this.onStep[o](e);let t=0;for(;t<this.n;){let o=this.age[t]+=e;if(o>=this.life[t]){this.kill(t);continue}let a=Math.exp(-this.drag[t]*e);this.vx[t]*=a,this.vy[t]=this.vy[t]*a-this.grav[t]*e;let i=0;this.flut[t]&&(i=Math.sin(o*5.5+this.seed[t])*this.flut[t]),this.x[t]+=(this.vx[t]+i)*e,this.y[t]+=this.vy[t]*e,this.z[t]+=this.vz[t]*e,this.rot[t]+=this.vr[t]*e,t++}}render(e,t,o){for(let l=0;l<this.onFrame.length;l++)this.onFrame[l](t,o);let a=this.n,i=this.aPos,n=this.aCol,r=this.aMisc,c=this.aExt;for(let l=0;l<a;l++){let u=this.age[l]/this.life[l],f=this.shape[l],p=l*3,m=l*4;i[p]=this.x[l],i[p+1]=this.y[l],i[p+2]=this.z[l],n[p]=this.cr[l],n[p+1]=this.cg[l],n[p+2]=this.cb[l];let x,T,d=this.rot[l],v=this.aspect[l];if(f===Be.RING){let g=1-(1-u)*(1-u)*(1-u);x=this.s0[l]+(this.s1[l]-this.s0[l])*g,T=Math.pow(1-u,1.5)}else if(f===Be.STAR)x=(this.s0[l]+(this.s1[l]-this.s0[l])*u)*(Math.sin(Math.min(1,u*1.4)*Math.PI)+.2),T=1-u*u*u;else if(f===Be.FLASH)x=this.s0[l]+(this.s1[l]-this.s0[l])*u,T=1-u;else if(f===Be.PUFF){let g=Math.min(1,u*5);x=(this.s0[l]+(this.s1[l]-this.s0[l])*u)*(.55+.45*g),T=1-u*u}else x=this.s0[l]+(this.s1[l]-this.s0[l])*u,T=1-u*u*u;if(this.align[l]){let g=this.vx[l],b=this.vy[l],w=Math.sqrt(g*g+b*b);d=Math.atan2(b,g),x*=.6+Math.min(1.6,w*.09)}else f===Be.CONFETTI&&this.flut[l]&&(v=.25+Math.abs(Math.cos(this.age[l]*9+this.seed[l]))*.75);r[m]=x,r[m+1]=T,r[m+2]=d,r[m+3]=f,c[m]=v,c[m+1]=this.add[l],c[m+2]=u,c[m+3]=f===Be.CONFETTI?Math.abs(Math.cos(this.age[l]*9+this.seed[l])):this.seed[l]}this.geo.instanceCount=a;let h=this.geo.attributes;this.upload(h.iPos,a*3),this.upload(h.iCol,a*3),this.upload(h.iMisc,a*4),this.upload(h.iExt,a*4),this.renderDom(t,o)}upload(e,t){t!==0&&(e.clearUpdateRanges&&(e.clearUpdateRanges(),e.addUpdateRange(0,t)),e.needsUpdate=!0)}renderDom(e,t){if(!this.popups.length&&!this.flies.length)return;let o=this._v,a=innerWidth,i=innerHeight,n=this.game?.player,r=this.game?.camera,c=r?.halfH?i/(2*r.halfH):40;for(let h=this.popups.length-1;h>=0;h--){let l=this.popups[h];if(l.t+=e,l.t>1){l.el.remove(),this.popups[h]=this.popups[this.popups.length-1],this.popups.pop();continue}if(n&&!n.dead&&n.x>-100){l.w||(l.w=(l.el.offsetWidth||40)/2/c,l.h=(l.el.offsetHeight||20)/2/c);let x=l.y+l.lift+l.t*1.6;Math.abs(l.x-n.x)<.5+l.w&&x-l.h<n.y+2&&x+l.h+l.stack>n.y-.1&&(l.lift+=n.y+2.05+l.h-x,l.near=!0)}o.set(l.x,l.y+l.stack+l.lift+l.t*1.6,.5).project(t);let u=(o.x*.5+.5)*a,f=(-o.y*.5+.5)*i,p=l.t<.12?.6+l.t/.12*.7:l.t<.22?1.3-(l.t-.12)/.1*.3:1;l.el.style.transform=`translate(${u}px, ${f}px) translate(-50%, -50%) scale(${p})`;let m=l.near?.55:.7;l.el.style.opacity=l.t>m?String(Math.max(0,1-(l.t-m)/(1-m))):"1"}for(let h=this.flies.length-1;h>=0;h--){let l=this.flies[h];l.init||(o.set(l.x,l.y,.5).project(t),l.sx=(o.x*.5+.5)*a,l.sy=(-o.y*.5+.5)*i,l.init=!0),l.t+=e;let u=.5,f=Math.min(1,l.t/u),p=f*f*(3-2*f),m=l.sx+(l.tx-l.sx)*p,x=l.sy+(l.ty-l.sy)*p-Math.sin(f*Math.PI)*60,T=1-.35*f;l.el.style.transform=`translate(${m}px, ${x}px) scale(${T})`,l.el.style.opacity=f>.9?String((1-f)*10):"1",f>=1&&(l.el.remove(),this.flyPool.push(l.el),this.flies[h]=this.flies[this.flies.length-1],this.flies.pop(),this.onCoinArrive?.())}}clear(){this.n=0,this.geo.instanceCount=0;for(let e of this.popups)e.el.remove();this.popups=[];for(let e of this.flies)e.el.remove();this.flies=[],this.onStep.length=0,this.onFrame.length=0}};var Do={name:"CopyShader",uniforms:{tDiffuse:{value:null},opacity:{value:1}},vertexShader:`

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


		}`};var wt=class{constructor(){this.isPass=!0,this.enabled=!0,this.needsSwap=!0,this.clear=!1,this.renderToScreen=!1}setSize(){}render(){console.error("THREE.Pass: .render() must be implemented in derived pass.")}dispose(){}},Vh=new Za(-1,1,1,-1,0,1),wa=class extends Oe{constructor(){super(),this.setAttribute("position",new _e([-1,3,0,-1,-1,0,3,-1,0],3)),this.setAttribute("uv",new _e([0,2,0,0,2,0],2))}},Ih=new wa,Jt=class{constructor(e){this._mesh=new Ee(Ih,e)}dispose(){this._mesh.geometry.dispose()}render(e){e.render(this._mesh,Vh)}get material(){return this._mesh.material}set material(e){this._mesh.material=e}};var Zt=class extends wt{constructor(e,t="tDiffuse"){super(),this.textureID=t,this.uniforms=null,this.material=null,e instanceof Ce?(this.uniforms=e.uniforms,this.material=e):e&&(this.uniforms=dt.clone(e.uniforms),this.material=new Ce({name:e.name!==void 0?e.name:"unspecified",defines:Object.assign({},e.defines),uniforms:this.uniforms,vertexShader:e.vertexShader,fragmentShader:e.fragmentShader})),this._fsQuad=new Jt(this.material)}render(e,t,o){this.uniforms[this.textureID]&&(this.uniforms[this.textureID].value=o.texture),this._fsQuad.material=this.material,this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var hs=class extends wt{constructor(e,t){super(),this.scene=e,this.camera=t,this.clear=!0,this.needsSwap=!1,this.inverse=!1}render(e,t,o){let a=e.getContext(),i=e.state;i.buffers.color.setMask(!1),i.buffers.depth.setMask(!1),i.buffers.color.setLocked(!0),i.buffers.depth.setLocked(!0);let n,r;this.inverse?(n=0,r=1):(n=1,r=0),i.buffers.stencil.setTest(!0),i.buffers.stencil.setOp(a.REPLACE,a.REPLACE,a.REPLACE),i.buffers.stencil.setFunc(a.ALWAYS,n,4294967295),i.buffers.stencil.setClear(r),i.buffers.stencil.setLocked(!0),e.setRenderTarget(o),this.clear&&e.clear(),e.render(this.scene,this.camera),e.setRenderTarget(t),this.clear&&e.clear(),e.render(this.scene,this.camera),i.buffers.color.setLocked(!1),i.buffers.depth.setLocked(!1),i.buffers.color.setMask(!0),i.buffers.depth.setMask(!0),i.buffers.stencil.setLocked(!1),i.buffers.stencil.setFunc(a.EQUAL,1,4294967295),i.buffers.stencil.setOp(a.KEEP,a.KEEP,a.KEEP),i.buffers.stencil.setLocked(!0)}},ui=class extends wt{constructor(){super(),this.needsSwap=!1}render(e){e.state.buffers.stencil.setLocked(!1),e.state.buffers.stencil.setTest(!1)}};var fi=class{constructor(e,t){if(this.renderer=e,this._pixelRatio=e.getPixelRatio(),t===void 0){let o=e.getSize(new ze);this._width=o.width,this._height=o.height,t=new jt(this._width*this._pixelRatio,this._height*this._pixelRatio,{type:It}),t.texture.name="EffectComposer.rt1"}else this._width=t.width,this._height=t.height;this.renderTarget1=t,this.renderTarget2=t.clone(),this.renderTarget2.texture.name="EffectComposer.rt2",this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2,this.renderToScreen=!0,this.passes=[],this.copyPass=new Zt(Do),this.copyPass.material.blending=ka,this.timer=new en}swapBuffers(){let e=this.readBuffer;this.readBuffer=this.writeBuffer,this.writeBuffer=e}addPass(e){this.passes.push(e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}insertPass(e,t){this.passes.splice(t,0,e),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}removePass(e){let t=this.passes.indexOf(e);t!==-1&&this.passes.splice(t,1)}isLastEnabledPass(e){for(let t=e+1;t<this.passes.length;t++)if(this.passes[t].enabled)return!1;return!0}render(e){this.timer.update(),e===void 0&&(e=this.timer.getDelta());let t=this.renderer.getRenderTarget(),o=!1;for(let a=0,i=this.passes.length;a<i;a++){let n=this.passes[a];if(n.enabled!==!1){if(n.renderToScreen=this.renderToScreen&&this.isLastEnabledPass(a),n.render(this.renderer,this.writeBuffer,this.readBuffer,e,o),n.needsSwap){if(o){let r=this.renderer.getContext(),c=this.renderer.state.buffers.stencil;c.setFunc(r.NOTEQUAL,1,4294967295),this.copyPass.render(this.renderer,this.writeBuffer,this.readBuffer,e),c.setFunc(r.EQUAL,1,4294967295)}this.swapBuffers()}hs!==void 0&&(n instanceof hs?o=!0:n instanceof ui&&(o=!1))}}this.renderer.setRenderTarget(t)}reset(e){if(e===void 0){let t=this.renderer.getSize(new ze);this._pixelRatio=this.renderer.getPixelRatio(),this._width=t.width,this._height=t.height,e=this.renderTarget1.clone(),e.setSize(this._width*this._pixelRatio,this._height*this._pixelRatio)}this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.renderTarget1=e,this.renderTarget2=e.clone(),this.writeBuffer=this.renderTarget1,this.readBuffer=this.renderTarget2}setSize(e,t){this._width=e,this._height=t;let o=this._width*this._pixelRatio,a=this._height*this._pixelRatio;this.renderTarget1.setSize(o,a),this.renderTarget2.setSize(o,a);for(let i=0;i<this.passes.length;i++)this.passes[i].setSize(o,a)}setPixelRatio(e){this._pixelRatio=e,this.setSize(this._width,this._height)}dispose(){this.renderTarget1.dispose(),this.renderTarget2.dispose(),this.copyPass.dispose()}};var pi=class extends wt{constructor(e,t,o=null,a=null,i=null){super(),this.scene=e,this.camera=t,this.overrideMaterial=o,this.clearColor=a,this.clearAlpha=i,this.clear=!0,this.clearDepth=!1,this.needsSwap=!1,this.isRenderPass=!0,this._oldClearColor=new j}render(e,t,o){let a=e.autoClear;e.autoClear=!1;let i,n;this.overrideMaterial!==null&&(n=this.scene.overrideMaterial,this.scene.overrideMaterial=this.overrideMaterial),this.clearColor!==null&&(e.getClearColor(this._oldClearColor),e.setClearColor(this.clearColor,e.getClearAlpha())),this.clearAlpha!==null&&(i=e.getClearAlpha(),e.setClearAlpha(this.clearAlpha)),this.clearDepth==!0&&e.clearDepth(),e.setRenderTarget(this.renderToScreen?null:o),this.clear===!0&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),e.render(this.scene,this.camera),this.clearColor!==null&&e.setClearColor(this._oldClearColor),this.clearAlpha!==null&&e.setClearAlpha(i),this.overrideMaterial!==null&&(this.scene.overrideMaterial=n),e.autoClear=a}};var a0={name:"LuminosityHighPassShader",uniforms:{tDiffuse:{value:null},luminosityThreshold:{value:1},smoothWidth:{value:1},defaultColor:{value:new j(0)},defaultOpacity:{value:0}},vertexShader:`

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

		}`};var Go=class s extends wt{constructor(e,t=1,o,a){super(),this.strength=t,this.radius=o,this.threshold=a,this.resolution=e!==void 0?new ze(e.x,e.y):new ze(256,256),this.clearColor=new j(0,0,0),this.needsSwap=!1,this.renderTargetsHorizontal=[],this.renderTargetsVertical=[],this.nMips=5;let i=Math.round(this.resolution.x/2),n=Math.round(this.resolution.y/2);this.renderTargetBright=new jt(i,n,{type:It,depthBuffer:!1}),this.renderTargetBright.texture.name="UnrealBloomPass.bright",this.renderTargetBright.texture.generateMipmaps=!1;for(let l=0;l<this.nMips;l++){let u=new jt(i,n,{type:It,depthBuffer:!1});u.texture.name="UnrealBloomPass.h"+l,u.texture.generateMipmaps=!1,this.renderTargetsHorizontal.push(u);let f=new jt(i,n,{type:It,depthBuffer:!1});f.texture.name="UnrealBloomPass.v"+l,f.texture.generateMipmaps=!1,this.renderTargetsVertical.push(f),i=Math.round(i/2),n=Math.round(n/2)}let r=a0;this.highPassUniforms=dt.clone(r.uniforms),this.highPassUniforms.luminosityThreshold.value=a,this.highPassUniforms.smoothWidth.value=.01,this.materialHighPassFilter=new Ce({uniforms:this.highPassUniforms,vertexShader:r.vertexShader,fragmentShader:r.fragmentShader}),this.separableBlurMaterials=[];let c=[6,10,14,18,22];i=Math.round(this.resolution.x/2),n=Math.round(this.resolution.y/2);for(let l=0;l<this.nMips;l++)this.separableBlurMaterials.push(this._getSeparableBlurMaterial(c[l])),this.separableBlurMaterials[l].uniforms.invSize.value=new ze(1/i,1/n),i=Math.round(i/2),n=Math.round(n/2);this.compositeMaterial=this._getCompositeMaterial(this.nMips),this.compositeMaterial.uniforms.blurTexture1.value=this.renderTargetsVertical[0].texture,this.compositeMaterial.uniforms.blurTexture2.value=this.renderTargetsVertical[1].texture,this.compositeMaterial.uniforms.blurTexture3.value=this.renderTargetsVertical[2].texture,this.compositeMaterial.uniforms.blurTexture4.value=this.renderTargetsVertical[3].texture,this.compositeMaterial.uniforms.blurTexture5.value=this.renderTargetsVertical[4].texture,this.compositeMaterial.uniforms.bloomStrength.value=t,this.compositeMaterial.uniforms.bloomRadius.value=.1;let h=[1,.8,.6,.4,.2];this.compositeMaterial.uniforms.bloomFactors.value=h,this.bloomTintColors=[new K(1,1,1),new K(1,1,1),new K(1,1,1),new K(1,1,1),new K(1,1,1)],this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,this.copyUniforms=dt.clone(Do.uniforms),this.blendMaterial=new Ce({uniforms:this.copyUniforms,vertexShader:Do.vertexShader,fragmentShader:Do.fragmentShader,premultipliedAlpha:!0,blending:xt,depthTest:!1,depthWrite:!1,transparent:!0}),this._oldClearColor=new j,this._oldClearAlpha=1,this._basic=new pt,this._fsQuad=new Jt(null)}dispose(){for(let e=0;e<this.renderTargetsHorizontal.length;e++)this.renderTargetsHorizontal[e].dispose();for(let e=0;e<this.renderTargetsVertical.length;e++)this.renderTargetsVertical[e].dispose();this.renderTargetBright.dispose();for(let e=0;e<this.separableBlurMaterials.length;e++)this.separableBlurMaterials[e].dispose();this.compositeMaterial.dispose(),this.blendMaterial.dispose(),this._basic.dispose(),this._fsQuad.dispose()}setSize(e,t){let o=Math.round(e/2),a=Math.round(t/2);this.renderTargetBright.setSize(o,a);for(let i=0;i<this.nMips;i++)this.renderTargetsHorizontal[i].setSize(o,a),this.renderTargetsVertical[i].setSize(o,a),this.separableBlurMaterials[i].uniforms.invSize.value=new ze(1/o,1/a),o=Math.round(o/2),a=Math.round(a/2)}render(e,t,o,a,i){e.getClearColor(this._oldClearColor),this._oldClearAlpha=e.getClearAlpha();let n=e.autoClear;e.autoClear=!1,e.setClearColor(this.clearColor,0),i&&e.state.buffers.stencil.setTest(!1),this.renderToScreen&&(this._fsQuad.material=this._basic,this._basic.map=o.texture,e.setRenderTarget(null),e.clear(),this._fsQuad.render(e)),this.highPassUniforms.tDiffuse.value=o.texture,this.highPassUniforms.luminosityThreshold.value=this.threshold,this._fsQuad.material=this.materialHighPassFilter,e.setRenderTarget(this.renderTargetBright),e.clear(),this._fsQuad.render(e);let r=this.renderTargetBright;for(let c=0;c<this.nMips;c++)this._fsQuad.material=this.separableBlurMaterials[c],this.separableBlurMaterials[c].uniforms.colorTexture.value=r.texture,this.separableBlurMaterials[c].uniforms.direction.value=s.BlurDirectionX,e.setRenderTarget(this.renderTargetsHorizontal[c]),e.clear(),this._fsQuad.render(e),this.separableBlurMaterials[c].uniforms.colorTexture.value=this.renderTargetsHorizontal[c].texture,this.separableBlurMaterials[c].uniforms.direction.value=s.BlurDirectionY,e.setRenderTarget(this.renderTargetsVertical[c]),e.clear(),this._fsQuad.render(e),r=this.renderTargetsVertical[c];this._fsQuad.material=this.compositeMaterial,this.compositeMaterial.uniforms.bloomStrength.value=this.strength,this.compositeMaterial.uniforms.bloomRadius.value=this.radius,this.compositeMaterial.uniforms.bloomTintColors.value=this.bloomTintColors,e.setRenderTarget(this.renderTargetsHorizontal[0]),e.clear(),this._fsQuad.render(e),this._fsQuad.material=this.blendMaterial,this.copyUniforms.tDiffuse.value=this.renderTargetsHorizontal[0].texture,i&&e.state.buffers.stencil.setTest(!0),this.renderToScreen?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(o),this._fsQuad.render(e)),e.setClearColor(this._oldClearColor,this._oldClearAlpha),e.autoClear=n}_getSeparableBlurMaterial(e){let t=[],o=e/3;for(let n=0;n<e;n++)t.push(.39894*Math.exp(-.5*n*n/(o*o))/o);let a=[],i=[];for(let n=1;n<e;n+=2){let r=t[n],c=n+1<e?t[n+1]:0,h=r+c;a.push((n*r+(n+1)*c)/h),i.push(h)}return new Ce({defines:{KERNEL_PAIRS:a.length},uniforms:{colorTexture:{value:null},invSize:{value:new ze(.5,.5)},direction:{value:new ze(.5,.5)},centerWeight:{value:t[0]},gaussianOffsets:{value:a},gaussianWeights:{value:i}},vertexShader:`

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

				}`})}_getCompositeMaterial(e){return new Ce({defines:{NUM_MIPS:e},uniforms:{blurTexture1:{value:null},blurTexture2:{value:null},blurTexture3:{value:null},blurTexture4:{value:null},blurTexture5:{value:null},bloomStrength:{value:1},bloomFactors:{value:null},bloomTintColors:{value:null},bloomRadius:{value:0}},vertexShader:`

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

				}`})}};Go.BlurDirectionX=new ze(1,0);Go.BlurDirectionY=new ze(0,1);var us={name:"OutputShader",uniforms:{tDiffuse:{value:null},toneMappingExposure:{value:1}},vertexShader:`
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

		}`};var di=class extends wt{constructor(){super(),this.isOutputPass=!0,this.uniforms=dt.clone(us.uniforms),this.material=new qa({name:us.name,uniforms:this.uniforms,vertexShader:us.vertexShader,fragmentShader:us.fragmentShader}),this._fsQuad=new Jt(this.material),this._outputColorSpace=null,this._toneMapping=null}render(e,t,o){this.uniforms.tDiffuse.value=o.texture,this.uniforms.toneMappingExposure.value=e.toneMappingExposure,(this._outputColorSpace!==e.outputColorSpace||this._toneMapping!==e.toneMapping)&&(this._outputColorSpace=e.outputColorSpace,this._toneMapping=e.toneMapping,this.material.defines={},Oa.getTransfer(this._outputColorSpace)===Na&&(this.material.defines.SRGB_TRANSFER=""),this._toneMapping===Ha?this.material.defines.LINEAR_TONE_MAPPING="":this._toneMapping===za?this.material.defines.REINHARD_TONE_MAPPING="":this._toneMapping===La?this.material.defines.CINEON_TONE_MAPPING="":this._toneMapping===Pa?this.material.defines.ACES_FILMIC_TONE_MAPPING="":this._toneMapping===Ga?this.material.defines.AGX_TONE_MAPPING="":this._toneMapping===ps?this.material.defines.NEUTRAL_TONE_MAPPING="":this._toneMapping===Da&&(this.material.defines.CUSTOM_TONE_MAPPING=""),this.material.needsUpdate=!0),this.renderToScreen===!0?(e.setRenderTarget(null),this._fsQuad.render(e)):(e.setRenderTarget(t),this.clear&&e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil),this._fsQuad.render(e))}dispose(){this.material.dispose(),this._fsQuad.dispose()}};var n0={name:"FXAAShader",uniforms:{tDiffuse:{value:null},resolution:{value:new ze(1/1024,1/512)}},vertexShader:`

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

		}`};var mi=class extends Zt{constructor(){super(n0)}setSize(e,t){this.material.uniforms.resolution.value.set(1/e,1/t)}};var jh={name:"JungleGrade",uniforms:{tDiffuse:{value:null},uShadowTint:{value:new K(.82,.98,1.1)},uHighTint:{value:new K(1.05,1,.92)},uContrast:{value:.12},uSat:{value:1.08},uVignette:{value:.32},uSunUV:{value:new ze(.18,.88)},uSunVis:{value:1},uAspect:{value:16/9},uVeil:{value:.16}},vertexShader:"varying vec2 vUv; void main(){ vUv = uv; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }",fragmentShader:`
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
}`};function r0(s){let{renderer:e,scene:t,camera:o}=s,a=s.tier??"high";if(a==="low")return{enabled:!1,render(){e.render(t,o)},setSize(){},dispose(){}};let i=a==="high",n=e.getSize(new ze),r=e.getPixelRatio(),c=new jt(n.x*r,n.y*r,{type:It,samples:i?4:0}),h=new fi(e,c);h.addPass(new pi(t,o));let l=null;i&&s.bloom!==!1&&(l=new Go(new ze(n.x/2,n.y/2),.2,.45,.9),h.addPass(l)),h.addPass(new di);let u=null;i&&s.grade!==!1&&(u=new Zt(jh),h.addPass(u));let f=null;s.fxaa!==!1&&(f=new mi,f.setSize(n.x*r,n.y*r),h.addPass(f));let p=new K,m=u?.uniforms;return{enabled:!0,composer:h,gradePass:u,bloom:l,fxaa:f,render(){m&&(p.copy(o.position).addScaledVector(mt,1e3).project(o),m.uSunUV.value.set(p.x*.5+.5,p.y*.5+.5),m.uSunVis.value=p.z<1?1:0,m.uAspect.value=o.aspect??1.78),h.render()},setSize(x,T){h.setSize(x,T);let d=e.getPixelRatio();f?.setSize(x*d,T*d)},dispose(){h.dispose(),c.dispose()}}}var l0=()=>/Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent||"")||navigator.maxTouchPoints>1&&/Mac/.test(navigator.userAgent||"");function c0(s){let e=new URLSearchParams(location.search).get("q");return e==="low"||e==="med"||e==="high"?e:(s&&typeof s=="object"&&(s=s.tier),s==="medium"?"med":s==="off"?"low":s==="low"||s==="med"||s==="high"?s:l0()?(navigator.hardwareConcurrency||4)>=8?"med":"low":"high")}function h0(s){let e=s.tier,t=!!s.renderer;ln(e);let o=s.renderer??new tn({canvas:s.canvas,antialias:!0,powerPreference:"high-performance",preserveDrawingBuffer:!!s.preserveDrawingBuffer});if(!t){let m={low:1.25,med:1.6,high:2}[e];o.setPixelRatio(Math.min(window.devicePixelRatio||1,m,l0()?1.5:1/0))}let a={outputColorSpace:Qt,toneMapping:ps,toneMappingExposure:1},i=null,n=null,r=null,c={},h=new ze;function l(){t&&(c.outputColorSpace=o.outputColorSpace,c.toneMapping=o.toneMapping,c.toneMappingExposure=o.toneMappingExposure,c.shadow=o.shadowMap.enabled,c.shadowType=o.shadowMap.type,c.autoClear=o.autoClear,c.target=o.getRenderTarget(),o.setRenderTarget(null))}function u(){t&&(o.outputColorSpace=c.outputColorSpace,o.toneMapping=c.toneMapping,o.toneMappingExposure=c.toneMappingExposure,o.shadowMap.enabled=c.shadow,o.shadowMap.type=c.shadowType,o.autoClear=c.autoClear,o.setRenderTarget(c.target))}function f(){Object.assign(o,a),o.shadowMap.enabled=!0,o.shadowMap.type=Sa,o.autoClear=!0}return t||f(),{renderer:o,tierName:e,shared:t,setupPost(m,x){i?.dispose?.(),i=null,n=m,r=x,e!=="low"&&(i=r0({renderer:o,scene:m,camera:x,tier:"high",bloom:e==="high",fxaa:e==="high"}))},resize(m,x){t||o.setSize(m,x,!1),o.getSize(h),i?.setSize(h.x,h.y)},aspect(){return o.getSize(h),h.y?h.x/h.y:16/9},render(m,x){l(),f();try{i&&m===n&&x===r?i.render():o.render(m,x)}finally{u()}},disposeScene(m){let x=Ps(m);return o.info.render.frame++,x},dispose(){i?.dispose?.(),i=null,t||(o.dispose(),o.forceContextLoss?.())}}}var gi=["left","right","up","down","jump","run"],u0={ArrowLeft:"left",KeyA:"left",ArrowRight:"right",KeyD:"right",ArrowUp:"up",KeyW:"up",ArrowDown:"down",KeyS:"down",Space:"jump",KeyZ:"jump",KeyK:"jump",KeyX:"run",KeyJ:"run",ShiftLeft:"run",ShiftRight:"run"},Yh=new Set(["Space","ArrowUp","ArrowDown","ArrowLeft","ArrowRight"]);function f0({isActive:s,onCommand:e}){let t=Object.fromEntries(gi.map(u=>[u,!1])),o=Object.fromEntries(gi.map(u=>[u,0])),a={key:{},pad:{},touch:{}},i=0;function n(u){let f=!!(a.key[u]||a.pad[u]||a.touch[u]);f&&!t[u]&&o[u]++,t[u]=f}let r=u=>!!u&&(u.isContentEditable||/^(INPUT|TEXTAREA|SELECT)$/.test(u.tagName));function c(u){if(u.defaultPrevented||u.ctrlKey||u.metaKey||u.altKey||r(u.target)||!s())return;if(u.code==="Escape"||u.code==="KeyP"){u.repeat||e("pause"),u.preventDefault();return}if(u.code==="KeyR"){u.repeat||e("restart"),u.preventDefault();return}let f=u0[u.code];f&&(Yh.has(u.code)&&u.preventDefault(),l.lastDevice="keyboard",!u.repeat&&(a.key[f]=!0,n(f)))}function h(u){let f=u0[u.code];!f||!a.key[f]||(a.key[f]=!1,n(f))}let l={lastDevice:matchMedia?.("(pointer: coarse)").matches?"touch":"keyboard",held:u=>!!t[u],pressed(u){return o[u]>0?(o[u]=0,!0):!1},axisX:()=>(t.right?1:0)-(t.left?1:0),rumble(){},setTouch(u,f){f&&!s()||(a.touch[u]=!!f,l.lastDevice="touch",n(u))},poll(){let u=navigator.getGamepads?.()??[],f=null;for(let m of u)if(m&&m.connected){f=m;break}let p=a.pad;for(let m in p)p[m]=!1;if(f&&s()){let m=f.buttons,x=g=>{let b=m[g];return!!b&&(b.pressed||b.value>.5)},T=f.axes[0]||0,d=f.axes[1]||0;p.jump=x(0)||x(3),p.run=x(2)||x(1)||x(7)||x(6)||x(5)||x(4),p.left=x(14)||T<-.35,p.right=x(15)||T>.35,p.up=x(12)||d<-.55,p.down=x(13)||d>.55;let v=x(9)?1:0;v&&!i&&e("pause"),i=v,m.some(g=>g?.pressed)&&(l.lastDevice="gamepad")}for(let m of gi)n(m)},release(){a.key={},a.touch={},a.pad={};for(let u of gi)t[u]=!1,o[u]=0},attach(){addEventListener("keydown",c),addEventListener("keyup",h)},detach(){removeEventListener("keydown",c),removeEventListener("keyup",h),l.release()}};return l}var vi={left:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M15.5 4.5 7 12l8.5 7.5z" fill="currentColor"/></svg>',right:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M8.5 4.5 17 12l-8.5 7.5z" fill="currentColor"/></svg>',jump:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 3.5 4.5 12h4.6v8h5.8v-8h4.6z" fill="currentColor"/></svg>',run:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5.5 11.5 12 5 18.5M12 5.5l6.5 6.5-6.5 6.5" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"/></svg>'};function p0(s,{input:e,t}){let o=document.createElement("div");o.className="mg-touch",o.hidden=!0,o.innerHTML=`
    <div class="mg-touch-pad mg-touch-left">
      <button type="button" tabindex="-1" class="mg-tb mg-tb-dir" data-act="left" aria-label="${t("left")}">${vi.left}</button>
      <button type="button" tabindex="-1" class="mg-tb mg-tb-dir" data-act="right" aria-label="${t("right")}">${vi.right}</button>
    </div>
    <div class="mg-touch-pad mg-touch-right">
      <button type="button" tabindex="-1" class="mg-tb mg-tb-run" data-toggle="run" aria-pressed="false" aria-label="${t("run")}">${vi.run}<span>${t("runShort")}</span></button>
      <button type="button" tabindex="-1" class="mg-tb mg-tb-jump" data-act="jump" aria-label="${t("jump")}">${vi.jump}</button>
    </div>`,s.appendChild(o);let a=new Map,i=!1,n=o.querySelector('[data-toggle="run"]');function r(p,m){let x=p.dataset.act;a.set(m,x),p.classList.add("is-down"),e.setTouch(x,!0),navigator.vibrate?.(8)}function c(p){let m=a.get(p);m&&(a.delete(p),[...a.values()].includes(m)||(e.setTouch(m,!1),o.querySelector(`[data-act="${m}"]`)?.classList.remove("is-down")))}function h(p){i=p,n.setAttribute("aria-pressed",String(p)),n.classList.toggle("is-on",p),e.setTouch("run",p)}let l=p=>{let m=p.target.closest(".mg-tb");if(m){if(p.preventDefault(),m.dataset.toggle){h(!i);return}m.setPointerCapture?.(p.pointerId),r(m,p.pointerId)}},u=p=>c(p.pointerId),f=p=>{let m=a.get(p.pointerId);if(m!=="left"&&m!=="right")return;let x=document.elementFromPoint(p.clientX,p.clientY)?.closest?.(".mg-tb-dir");x&&x.dataset.act!==m&&(c(p.pointerId),r(x,p.pointerId))};return o.addEventListener("pointerdown",l),o.addEventListener("pointerup",u),o.addEventListener("pointercancel",u),o.addEventListener("lostpointercapture",u),o.addEventListener("pointermove",f),o.addEventListener("contextmenu",p=>p.preventDefault()),{el:o,get visible(){return!o.hidden},show(p){o.hidden=!p,p||this.reset()},reset(){for(let p of[...a.keys()])c(p);for(let p of o.querySelectorAll(".is-down"))p.classList.remove("is-down");i&&h(!1)},dispose(){this.reset(),o.remove()}}}var Ma="https://mara.davidpalmero.dev/",ba={es:{region:"Nivel jugable de Mara Vey: El umbral",keys:"<kbd>\u2190</kbd><kbd>\u2192</kbd> mover \xB7 <kbd>May\xFAs</kbd> correr \xB7 <kbd>Espacio</kbd> saltar \xB7 <kbd>Esc</kbd> pausa \xB7 <kbd>R</kbd> reiniciar",touchHelp:"\u25C0 \u25B6 mover \xB7 \u2912 saltar \xB7 \xBB correr",pause:"Pausa",resume:"Seguir jugando",restart:"Reiniciar",skip:"Saltar el juego",full:"Juego completo",paused:"Pausa",pausedHint:"El juego est\xE1 en pausa. La p\xE1gina vuelve a desplazarse con normalidad.",coins:"monedas",won:"\xA1Lo lograste!",wonBody:"Mara llega al borde del umbral. Abajo la espera una liana.",again:"Jugar otra vez",playFull:"Jugar el juego completo",rope:"Mant\xE9n <kbd>\u2192</kbd> para balancearte \xB7 <kbd>Espacio</kbd> para soltarte",ropeTouch:"Mant\xE9n \u25B6 para balancearte \xB7 \u2912 para soltarte",left:"Izquierda",right:"Derecha",jump:"Saltar",run:"Correr",runShort:"Correr",sound:"Sonido",newTab:"(se abre en otra pesta\xF1a)"},en:{region:"Mara Vey playable level: The Threshold",keys:"<kbd>\u2190</kbd><kbd>\u2192</kbd> move \xB7 <kbd>Shift</kbd> run \xB7 <kbd>Space</kbd> jump \xB7 <kbd>Esc</kbd> pause \xB7 <kbd>R</kbd> restart",touchHelp:"\u25C0 \u25B6 move \xB7 \u2912 jump \xB7 \xBB run",pause:"Pause",resume:"Keep playing",restart:"Restart",skip:"Skip the game",full:"Full game",paused:"Paused",pausedHint:"The game is paused. The page scrolls normally again.",coins:"coins",won:"You made it!",wonBody:"Mara reaches the edge of the threshold. A liana waits below.",again:"Play again",playFull:"Play the full game",rope:"Hold <kbd>\u2192</kbd> to swing \xB7 <kbd>Space</kbd> to let go",ropeTouch:"Hold \u25B6 to swing \xB7 \u2912 to let go",left:"Left",right:"Right",jump:"Jump",run:"Run",runShort:"Run",sound:"Sound",newTab:"(opens in a new tab)"}},Kh=`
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
`,xi={pause:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 5h3.5v14H7zM13.5 5H17v14h-3.5z" fill="currentColor"/></svg>',restart:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 12a7 7 0 1 0 2.1-5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"/><path d="M4.5 3.5v5h5" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg>',skip:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M5 5l8 7-8 7zM14 5l8 7-8 7z" fill="currentColor"/></svg>',ext:'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"/></svg>'},Ea=!1;function $h(){if(Ea||document.getElementById("mg-css")){Ea=!0;return}let s=document.createElement("style");s.id="mg-css",s.textContent=Kh,document.head.appendChild(s),Ea=!0}function d0(s,{lang:e="es",toolbar:t=!0,onAction:o}){$h();let a=ba[e]??ba.es,i=d=>a[d]??ba.es[d]??d,n=document.createElement("div");n.className="mg-root",n.innerHTML=`
    <div class="mg-focus-ring"></div>
    <div class="mg-top">
      <div class="mg-chip mg-coins" aria-live="off"><i aria-hidden="true"></i><span class="mg-c">0</span><span class="mg-vh" style="position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)">${i("coins")}</span></div>
      <div class="mg-bar" ${t?"":"hidden"}>
        <button type="button" class="mg-chip mg-btn" data-a="pause">${xi.pause}<span class="mg-label">${i("pause")}</span></button>
        <button type="button" class="mg-chip mg-btn" data-a="restart">${xi.restart}<span class="mg-label">${i("restart")}</span></button>
        <button type="button" class="mg-chip mg-btn" data-a="skip">${xi.skip}<span class="mg-label">${i("skip")}</span></button>
        <a class="mg-chip mg-btn" href="${Ma}" target="_blank" rel="noopener">${xi.ext}<span class="mg-label">${i("full")}</span><span style="position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)">${i("newTab")}</span></a>
      </div>
    </div>
    <div class="mg-chip mg-hint" hidden></div>
    <div class="mg-chip mg-help" hidden><span class="mg-keys">${i("keys")}</span><span class="mg-touchhelp">${i("touchHelp")}</span></div>
    <div class="mg-panel mg-pause" role="dialog" aria-modal="false" aria-labelledby="mg-pause-h" hidden>
      <h3 id="mg-pause-h">${i("paused")}</h3>
      <p>${i("pausedHint")}</p>
      <p class="mg-keys-p" style="font-size:12.5px">${i("keys")}</p>
      <div class="mg-actions">
        <button type="button" class="mg-primary" data-a="resume">${i("resume")}</button>
        <button type="button" data-a="restart">${i("restart")}</button>
        <button type="button" data-a="skip">${i("skip")}</button>
      </div>
    </div>
    <div class="mg-panel mg-win" role="status" hidden>
      <h3>${i("won")}</h3>
      <p><span class="mg-wonbody">${i("wonBody")}</span> <span class="mg-wcoins"></span></p>
      <div class="mg-actions">
        <a class="mg-primary" href="${Ma}" target="_blank" rel="noopener">${i("playFull")} \u2197<span style="position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0)">${i("newTab")}</span></a>
        <button type="button" data-a="restart">${i("again")}</button>
      </div>
    </div>`,s.appendChild(n);let r=d=>n.querySelector(d);n.addEventListener("click",d=>{let v=d.target.closest("[data-a]");v&&(d.preventDefault(),o(v.dataset.a))});let c=r(".mg-help"),h=r(".mg-hint"),l=r(".mg-pause"),u=r(".mg-win"),f=r(".mg-c"),p=0,m=-1,x="",T=()=>matchMedia("(pointer: coarse)").matches;return{root:n,t:i,showHelp(d){c.hidden=!d,c.classList.remove("is-faded"),p=d?9:0},setCoins(d,v){d!==m&&(m=d,f.textContent=`${d}/${v}`)},setHint(d){let v=d==="rope"?T()?"ropeTouch":"rope":"";v!==x&&(x=v,h.hidden=!v,v&&(h.innerHTML=i(v)))},showPause(d){l.hidden=!d,d&&l.querySelector('[data-a="resume"]').focus({preventScroll:!0})},showWin(d,{coins:v=0,total:g=0}={}){u.hidden=!d,d&&(r(".mg-wcoins").textContent=`${v}/${g} ${i("coins")}.`)},tick(d){p>0&&(p-=d,p<=0&&c.classList.add("is-faded"))},dispose(){n.remove()}}}function m0(){let s=null,e=!1,t=(o,a,i,n="triangle",r=.12,c=0)=>{if(e)try{s??=new AudioContext,s.state==="suspended"&&s.resume();let h=s.currentTime+c,l=s.createOscillator(),u=s.createGain();l.type=n,l.frequency.setValueAtTime(o,h),l.frequency.exponentialRampToValueAtTime(a,h+i),u.gain.setValueAtTime(1e-4,h),u.gain.exponentialRampToValueAtTime(r,h+.01),u.gain.exponentialRampToValueAtTime(1e-4,h+i),l.connect(u).connect(s.destination),l.start(h),l.stop(h+i+.02)}catch{}};return{get on(){return e},set on(o){e=!!o,!e&&s&&(s.close().catch(()=>{}),s=null)},jump:()=>t(330,620,.12,"square",.05),coin:()=>{t(988,988,.07,"square",.05),t(1319,1319,.16,"square",.05,.06)},land:()=>t(140,70,.08,"sine",.06),goal:()=>[523,659,784,1047].forEach((o,a)=>t(o,o,.22,"triangle",.08,a*.11)),rescue:()=>t(300,900,.5,"sine",.05)}}function g0(s,e){let t=s.events,o=s.fx,a=s.camera,i=l=>s.hero?.kick?.(l),n=()=>!!s.hero?.autoSquash,r=l=>a.shake(l),c={goalT:-1,goalX:0,goalTop:0,acc:{run:0,skid:0,conf:0}};t.on(me.JUMP,l=>{l.kind!=="liana"&&((!n()||l.kind==="wall")&&i(3.2),l.kind==="wall"?o?.wallKick(l.x,l.y,-(s.player?.facing||1)):o?.jumpDust(l.x,l.y,l.kind),e?.jump())}),t.on(me.LAND,l=>{let u=l.impact||0;n()||i(-2.5-u*5),u>.08?(o?.landDust(l.x,l.y,u),e?.land()):(o?.runPuff(l.x,l.y,1,.4),o?.runPuff(l.x,l.y,-1,.4)),u>.5&&r(.1+u*.25)}),t.on(me.SKID,l=>{for(let u=0;u<3;u++)o?.skidSmoke(l.x,l.y,-l.dir)}),t.on(me.STEP,l=>{(l.speed??X.walkMax)<=X.walkMax+.5&&Math.random()<.5&&o?.runPuff(l.x,l.y,Math.sign(s.player?.vx||1),.35)}),t.on(me.LIANA,l=>{switch(l.phase){case"grab":{let u=l.speed01??.5;o?.leaves(l.hx,l.hy+.3,2+Math.round(3*u),.5),o?.chips(l.hx,l.hy,3,10119740,1.5),i(-1.6);break}case"launch":o?.streaks(l.x,l.y+1,4,16774364,-(l.d||1),.5,8),l.perfect&&(o?.ring(l.x,l.y+1,.3,1.8,G.goldLight,.3,.6),o?.sparkle(l.x,l.y+1,6,G.goldLight,.9)),i(2.4),e?.jump();break;case"drop":o?.leaves(l.x,l.y+1.8,1,.3);break;default:break}}),t.on(me.COIN,l=>{o?.sparkle(l.x,l.y,6,G.goldLight,.8),o?.flash(l.x,l.y,.9,16771488,.12),e?.coin()}),t.on(me.CHECKPOINT,l=>{let u=l.y+2.45;for(let f=0;f<10;f++)o?.flame(l.x,u,.7);o?.ring(l.x,u,.3,3,G.flowerOrange,.4,.9),o?.sparkle(l.x,u,14,G.glyphGlow,.9),o?.flash(l.x,u,2.2,16760944,.2)}),t.on(me.GOAL,l=>{let u=(l.goalY??l.y)+9.1;o?.flash(l.x,u,4,16773296,.3),o?.ring(l.x,u,.6,6,G.gold,.6,.9),o?.sparkle(l.x,u,30,G.gold,1.3);let f=l.y+1.2;o?.flash(l.x,f,2.6,16773296,.2),o?.ring(l.x,f,.4,4.5,G.gold,.5,.9),o?.confetti(l.x,f,44,1.3),o?.leaves(l.x,f+1,12,3),o?.sparkle(l.x,f,14,G.goldLight,1),c.goalT=0,r(.3),e?.goal()}),t.on(me.LEVEL_CLEAR,()=>{let l=s.player;o?.sparkle(l.x,l.y+1.4,18,G.goldLight,1.1),o?.ring(l.x,l.y+1,.4,3.2,G.glyphGlow,.5,.8)}),t.on(me.RESCUE,l=>{l.phase==="start"?(o?.leaves(l.fromX,Math.max(l.fromY,no)+.5,10,1.5),o?.ring(l.fromX,Math.max(l.fromY,no)+.8,.4,2.6,G.glyphGlow,.4,.7),e?.rescue()):(o?.landDust(l.x,l.y,.35),o?.ring(l.x,l.y+.9,1.4,.2,G.glyphGlow,.35,.8),o?.sparkle(l.x,l.y+.9,10,G.glyphGlow,.6))}),t.on(me.RESPAWN,l=>{o?.ring(l.x,l.y+.9,2.6,.3,G.glyphGlow,.4,.9),o?.sparkle(l.x,l.y+.9,10,G.glyphGlow,.7)});let h=c.acc;o?.onStep?.push(l=>{let u=s.player;if(u){if(s.state==="play"&&!u.dead){let f=Math.abs(u.vx),p=Math.sign(u.vx)||u.facing||1;if(u.grounded&&f>X.walkMax+.5){h.run+=l;let m=Math.min(1,(f-X.walkMax)/(X.runMax-X.walkMax));for(;h.run>.075;)h.run-=.075,o.runPuff(u.x,u.y,p,.5+m*.6)}else h.run=0;if(u.skid&&u.grounded)for(h.skid+=l;h.skid>.028;)h.skid-=.028,o.skidSmoke(u.x,u.y,p);else h.skid=0}if(c.goalT>=0&&c.goalT<2.6){c.goalT+=l,h.conf+=l;let f=[G.heroScarf,G.gold,G.jade,G.flowerOrange,G.flowerMagenta,16774360];for(;h.conf>.05;){h.conf-=.05;let p=o.emit(6,a.focus.x+(Math.random()-.5)*20,a.focus.y+6.5,.3+Math.random(),(Math.random()-.5)*2,-1-Math.random()*2,2.6,.22,.18,f[Math.random()*f.length|0]);p>=0&&(o.grav[p]=2.5,o.drag[p]=1.2,o.flut[p]=1.5+Math.random(),o.vr[p]=(Math.random()-.5)*12,o.aspect[p]=.6),Math.random()<.3&&o.leaves(a.focus.x+(Math.random()-.5)*20,a.focus.y+6,1,.5)}}}})}async function v0(s={},{driveUpdate:e=!0,onClaim:t}={}){let o=s.mara??await sn(s,{castShadow:!0}),a=o.object3d,i=1,n=!1,r=1;return{root:a,mara:o,get claimed(){return n},get autoSquash(){return!!o.rig?.autoSquash},setFacing(c){i=c},kick(c){n&&o.rig?.kick?.(c)},resetSecondary(){o.rig?.resetSecondary?.()},claim(c){a.parent!==c&&c.add(a),!n&&(n=!0,r=a.scale.x,a.scale.setScalar(1),a.rotation.set(0,0,0),o.stop?.(),t?.())},update(c,h){n&&(h.facing=i,h.onLiana=h.liana,o.setLocomotion(h),e&&o.update(c))},updateUniforms(c,h,l){n&&on(c,h,l)},release(){n&&(n=!1,o.setLocomotion(null),a.visible=!0,a.scale.setScalar(r))}}}var yi=class{constructor(e,t){this.w=e,this.h=t,this.g=Array.from({length:t},()=>Array(e).fill(".")),this.movers=[],this.props=[],this.lianas=[],this.slabs=[],this.reaches=[],this.moorings=[],this.boss=null,this.seals=[]}put(e,t,o){return e>=0&&e<this.w&&t>=0&&t<this.h&&(this.g[this.h-1-t][e]=o),this}get(e,t){return this.g[this.h-1-t]?.[e]}ground(e,t,o,a="#"){for(let i=e;i<=t;i++)for(let n=0;n<o;n++)this.put(i,n,a);return this}rect(e,t,o,a,i="#"){for(let n=e;n<=o;n++)for(let r=t;r<=a;r++)this.put(n,r,i);return this}clear(e,t,o,a){return this.rect(e,t,o,a,".")}plank(e,t,o){for(let a=e;a<=t;a++)this.put(a,o,"=");return this}coins(e,t,o){for(let a=e;a<=t;a++)this.put(a,o,"o");return this}column(e,t,o,a=1){for(let i=t;i<=o;i+=a)this.put(e,i,"o");return this}arc(e,t,o,a){let i=t-e;for(let n=0;n<=i;n++){let r=n/i;this.put(e+n,Math.round(o+Math.sin(r*Math.PI)*a),"o")}return this}stairs(e,t,o,a=1,i="%"){for(let n=0;n<o;n++)for(let r=0;r<=n;r++)this.put(e+n*a,t+r,i);return this}mover(e,t,o,{dx:a=0,dy:i=0,period:n=4,phase:r=0}={}){return this.put(e,t-1,"H"),this.movers.push({x:e,y:t,w:o,dx:a,dy:i,period:n,phase:r}),this}liana(e,t,o,{sway:a=3,swing:i=0,period:n=0,phase:r=0,fray:c=0,pumpMax:h=0,hint:l=""}={}){return this.put(e,t,"L"),this.lianas.push({x:e,y:t,len:o,sway:a,swing:i,period:n,phase:r,fray:c,...h?{pumpMax:h}:null,...l?{hint:l}:null}),this}slab(e,t,o=2,{delay:a=0,reset:i=0,link:n=0}={}){for(let c=0;c<o;c++)this.put(e+c,t,":");let r={x:e,y:t,w:o};return a&&(r.delay=a),i&&(r.reset=i),n&&(r.link=n),this.slabs.push(r),this}slabRun(e,t,o,a={}){for(let i=e;i<=t;i++)this.slab(i,o,1,a);return this}river(e,t,o,{u:a=2.5,kind:i="deep",bed:n=!0,ashore:r=null}={}){let c={x0:e,x1:t,deck:o,u:a,kind:i};return r&&(c.ashore=r),this.reaches.push(c),n&&this.rect(e,0,t,i==="shallow"?o-2:o-5),this}dock(e,t,o=4,{keep:a=!1}={}){this.put(e,t-1,"D");let i={x:e,deck:t,w:o};return a&&(i.keep=!0),this.moorings.push(i),this}bossRect(e,t,o,a){return this.rect(e,t,o,a,"&")}warden(e,t,o){return this.put(e,t,"W"),this.boss={x:e,y:t,...o},this}seal(e,t,{time:o=0,blocks:a=[]}={}){this.put(e,t,"@");let i={x:e,y:t,blocks:a.map(n=>({...n}))};o&&(i.time=o);for(let n of i.blocks)for(let r=Math.min(n.x0,n.x1);r<=Math.max(n.x0,n.x1);r++)for(let c=Math.min(n.y0,n.y1);c<=Math.max(n.y0,n.y1);c++)this.put(r,c,n.lit?".":"+");return this.seals.push(i),this}prop(e,t,o,a,i=1,n=0,r={}){return this.props.push({name:e,x:t,y:o,z:a,s:i,ry:n,...r}),this}toRows(){return this.g.map(e=>e.join(""))}};var qh=145,Xh=24,Me=new yi(qh,Xh),Ut=-3.2;Me.ground(0,14,3);Me.put(4,3,"S");Me.put(7,3,">");Me.coins(9,12,3);Me.ground(15,22,4);Me.arc(13,17,4,2);Me.coins(19,21,4);Me.arc(22,26,5,3);Me.ground(26,35,4);Me.put(29,4,"K");Me.stairs(32,4,3);Me.ground(35,47,7);Me.coins(33,34,7);Me.plank(39,44,10);Me.coins(39,44,11);Me.column(37,8,9);Me.liana(50,16,6);Me.arc(46,56,9,2);Me.ground(55,66,7);Me.coins(57,61,8);Me.put(58,7,"K");Me.ground(69,71,9);Me.ground(74,76,11);Me.ground(79,84,13);Me.arc(65,70,9,2);Me.arc(71,75,11,2);Me.arc(76,80,13,2);Me.liana(87,22,6);Me.arc(83,93,15,2);Me.ground(92,110,7);Me.rect(92,7,97,12);Me.stairs(102,7,5,-1);Me.coins(93,95,13);for(let s=0;s<5;s++)Me.coins(97+s,97+s,13-s);Me.coins(105,108,7);Me.put(103,7,"K");Me.ground(113,116,8);Me.arc(109,113,8,2);Me.arc(116,120,8,2);Me.plank(110,119,11);Me.coins(110,119,12);Me.ground(119,140,7);Me.coins(121,124,7);Me.put(134,7,"G");Me.liana(141,17,15,{sway:0});Me.prop("env_ruin_arch",5,Ut-.1,-11,1.45,.25).prop("rock_mossy_b",1,Ut,-4.6,2,.3).prop("heliconia",13.2,3,-2,1.1,0).prop("ruin_pillar_b",25,Ut,-5.2,1.15,.4).prop("monstera",30.6,4,-2,1.15,.5).prop("vine_hang",39.15,13.6,-.55,2.55,.8).prop("vine_hang",44.85,13.6,-.55,2.55,2.4).prop("rock_mossy_b",51,Ut,-6,2.4,1.1).prop("fern",46.5,7,2.6,1.6,1.2).prop("heliconia",61.6,7,-2,1.2,1).prop("ruin_pillar_b",72.4,Ut,-5.4,1.2,1.9).prop("rock_mossy_b",77.5,Ut,-6.2,2.2,.6).prop("fern",66.5,7,2.6,1.5,.3).prop("rock_mossy_b",88.5,Ut,-6.5,2.6,2.2).prop("monstera",94.4,13,-2,1.2,1.6).prop("vine_hang",106.15,15.6,-.55,2.55,1.1).prop("ruin_pillar_b",111.8,Ut,-5,1.1,.9).prop("heliconia",128.6,7,-2,1.25,.4).prop("fern",137.5,7,2.6,1.5,.3).prop("temple_stepped",155,Ut-1,-58,1.9,-.12);var Vt={id:"umbral",name:"El umbral",seed:1771,map:Me.toRows(),lianas:Me.lianas,props:Me.props,waterfalls:[{x:40,z:-54,h:24,w:4},{x:88,z:-40,h:28,w:5}],clearStopX:140.6,anchors:{start:{x:4.5,y:3},goal:{x:134.5,y:7},edge:{x:140.6,y:7},liana:{x:141.5,y:17,tipY:2}}};var Fo=1/120,Jh=9,Zh=1.76;async function Hm(s={},e={}){let{container:t,onEvent:o=()=>{},lang:a=document.documentElement.lang?.startsWith("en")?"en":"es"}=e;if(!t)throw new Error("mountGame: container is required");An(e.assetBase??"/assets/game/");let i=(W,J={})=>{try{o(W,J)}catch(he){console.error(he)}},n=e.focusTarget??t,r=s.renderer?e.surface??null:null,c=r?.getContext("2d",{alpha:!1})??null;getComputedStyle(t).position==="static"&&(t.style.position="relative"),t.classList.add("mg-host"),n.hasAttribute("tabindex")||(n.tabIndex=0);let h=null;s.renderer||(h=document.createElement("canvas"),h.className="mg-canvas",h.style.cssText="position:absolute;inset:0;width:100%;height:100%;display:block;touch-action:manipulation",h.setAttribute("aria-hidden","true"),t.prepend(h));let l=c0(s.quality),u=h0({renderer:s.renderer,canvas:h,tier:l,preserveDrawingBuffer:e.preserveDrawingBuffer}),f="loading",p=()=>t.contains(document.activeElement),m=f0({isActive:()=>f==="playing"&&p(),onCommand:W=>W==="pause"?se.pause():se.restart()}),x=new hi,T=m0(),d=new ri({renderer:u.renderer,R:u,input:m,fx:x,makeHero:()=>v0(s,{driveUpdate:e.driveMara!==!1,onClaim:e.onClaimMara})});try{await d.load(Vt)}catch(W){throw u.dispose(),h?.remove(),i("lost",{reason:"load",error:String(W?.message??W)}),W}g0(d,T),s.reducedMotion&&(d.camera.shake=()=>{}),d.hideHero=!0;let v=()=>d.hero.claim(d.scene);s.mara||v();let g=d0(t,{lang:a,toolbar:e.toolbar!==!1,onAction:W=>{W==="pause"?se.pause():W==="resume"?se.resume():W==="restart"?se.restart():W==="skip"&&se.skip()}}),b=e.panels!==!1,w=e.help!==!1;t.getAttribute("aria-label")||t.setAttribute("aria-label",g.t("region")),t.getAttribute("role")||t.setAttribute("role","region"),g.setCoins(0,d.coinCount);let H=p0(g.root,{input:m,t:g.t}),E=e.touch!==!1,A=E&&matchMedia("(pointer: coarse)").matches,D=0,L=0,z=!0;function I(){let W=t.getBoundingClientRect(),J=Math.max(1,Math.round(W.width)),he=Math.max(1,Math.round(W.height));s.renderer?(_(),d.resize(u.aspect(),1)):((J!==D||he!==L)&&(D=J,L=he,u.resize(J,he)),d.resize(J,he)),d.camera.setBands({top:.08,bottom:H.visible||e.touchBand?he>J?.17:.24:0}),z=!0}let U=new K,re=0,ne=0;function _(){if(!r)return!1;let W=Math.max(1,r.clientWidth||t.clientWidth),J=Math.max(1,r.clientHeight||t.clientHeight),he=Math.min(window.devicePixelRatio||1,e.maxDpr??{low:1,med:1.25,high:1.5}[l]),ge=Math.round(W*he),Te=Math.round(J*he);(r.width!==ge||r.height!==Te)&&(r.width=ge,r.height=Te);let ct=u.renderer;return ct.getSize(U),ct.getPixelRatio()!==1&&ct.setPixelRatio(1),(U.x!==ge||U.y!==Te)&&ct.setSize(ge,Te,!1),ge===re&&Te===ne?!1:(re=ge,ne=Te,u.resize(),d.resize(ge/Te,1),!0)}function N(W,J){s.renderer&&_(),d.render(W,J),c&&c.drawImage(u.renderer.domElement,0,0,r.width,r.height)}let F=new ResizeObserver(I);F.observe(t);let Z=0,oe=!1,pe=!1,ie=null,de=!1,ve=0,k=null;function P(W){k?.(W,d),oe&&d.player.grounded&&(oe=!1,d.cutscene=!1),d.step(W)}function Y(W){if(f==="disposed"||ie)return!1;W=Math.min(.1,Math.max(0,W)),de&&!d.hero.claimed&&(v(),d.hideHero=!1),m.poll();let J=f==="playing"||f==="won"||f==="skipped";if(J){Z+=W;let he=0;for(;Z>=Fo&&he<12;)if(P(Fo),Z-=Fo,he++,f==="paused"){Z=0;break}he>=12&&(Z=0);let ge=d.player;g.setCoins(d.stats.coinsLevel,d.coinCount),g.setHint(f==="playing"&&ge.liana?"rope":""),g.tick(W)}return(J||z)&&(N(J?Z/Fo:1,J?W:0),z=!1),f==="playing"?ve=0:J&&(ve+=W),f==="playing"||J&&ve<6}let q=0,ue=-1,le=e.loop?e.loop==="own":!s.director;function S(W){q=requestAnimationFrame(S);let J=W/1e3;ue<0&&(ue=J);let he=J-ue;ue=J,Y(he)}le&&(q=requestAnimationFrame(S)),d.events.on(me.LEVEL_CLEAR,W=>{f==="playing"&&(f="won",pe=!0,m.release(),H.show(!1),g.showHelp(!1),g.setHint(""),b&&g.showWin(!0,{coins:W.coins,total:W.coinsTotal}),i("won",{...W,anchors:ee()}))}),d.events.on(me.RESCUE,W=>{W.phase==="start"&&i("fell",{x:W.fromX,y:W.fromY})});let y=()=>{f==="playing"&&se.pause({reason:"blur"})},M=()=>{document.hidden&&y()},C=W=>{if(f!=="playing")return;let J=W.relatedTarget;J&&!t.contains(J)&&se.pause({reason:"focus"})},R=W=>{W.pointerType==="touch"&&E&&!A&&(A=!0,f==="playing"&&(H.show(!0),I())),f==="playing"&&!p()&&n.focus({preventScroll:!0})},B=W=>{f!=="paused"||!p()||(W.code==="Escape"||W.code==="KeyP")&&(W.preventDefault(),se.resume())};addEventListener("blur",y),document.addEventListener("visibilitychange",M),t.addEventListener("focusout",C),t.addEventListener("pointerdown",R),e.keyboard!==!1&&(addEventListener("keydown",B),m.attach());let $=W=>{W.preventDefault?.(),f!=="disposed"&&(se.pause({reason:"context"}),i("lost",{reason:"contextlost"}))};u.renderer.domElement.addEventListener("webglcontextlost",$);function ee(){return{...Vt.anchors,player:{x:d.player.x,y:d.player.y}}}function ae(){f="playing",de=!0,v(),d.hideHero=!1,H.show(A),I(),g.showPause(!1),g.showWin(!1),e.focusOnPlay!==!1&&n.focus({preventScroll:!0})}let te=new K;function ce(W,J){let he=d.camera.cam;he.updateMatrixWorld(),te.set(W,J,0).project(he);let ge=(te.x+1)/2,Te=(1-te.y)/2;return te.set(W,J+Zh,0).project(he),{x:ge,y:Te,height:Te-(1-te.y)/2}}function fe(W){let J=Vt.anchors.start,he=W*W;d.camera.snap({...d.player,x:J.x,y:J.y+1.65*(1-he),vx:0,vy:0,facing:1,grounded:!0,liana:null},d.level);let ge=Math.min(6.5,d.camera.halfW*.67)*(1-we.smoothstep(W,.24,1));for(let Te of[d.camera.pose0,d.camera.pose1])Te.p.x-=ge,Te.l.x-=ge;d.camera.interpolate(1)}let se={get status(){return f},get canvas(){return r??h},get started(){return de},get playing(){return f==="playing"},get finished(){return f==="won"},get scene(){return d.scene},get camera(){return d.camera.cam},get anchors(){return ee()},get stats(){return{...d.stats,coinsTotal:d.coinCount}},update(W){return Y(W)},render(){I(),z=!0,Y(0)},resize:I,focus(){n.focus({preventScroll:!0})},key(W,J){J&&f!=="playing"||(m.setTouch(W,J),m.lastDevice="keyboard")},project(W,J,he=0){let ge=te.set(W,J,he).project(d.camera.cam),Te=t.getBoundingClientRect();return{x:(ge.x+1)/2*Te.width,y:(1-ge.y)/2*Te.height}},setSound(W){T.on=W},get mara(){return d.hero.mara},drop(W,{hidden:J=!1}={}){if(de||f==="disposed")return;let he=d.player,ge=Vt.anchors.start,Te=W*W;he.x=he.px=ge.x-.35*(1-W),he.y=he.py=ge.y+5.25*(1-Te),he.vx=0,he.vy=W>=1?0:-5-11*W,he.grounded=W>=1,he.facing=1,d.hideHero=J,J||v(),s.renderer&&_(),fe(W),d.pose(1,1/60),fe(W),u.render(d.scene,d.camera.cam),c&&c.drawImage(u.renderer.domElement,0,0,r.width,r.height),z=!1},landingFrame(){return s.renderer&&_(),fe(1),ce(Vt.anchors.start.x,Vt.anchors.start.y)},departureFrame(){let W=d.player;return{...ce(W.x,W.y),facing:W.facing}},take(){if(ie)return ie;let W=se.departureFrame();if(!Number.isFinite(W.x)||W.x<0||W.x>1||W.y<0||W.y>1)return null;let J=f==="playing";J&&se.pause({reason:"story"});let he=d.player;d.hideHero=!0,N(1,0),d.hero.release();let ge={pose:W,world:{x:he.x,y:he.y,z:0},rope:se.ropeCurve(),restore(Te){ie===ge&&(ie=null,d.hideHero=!1,z=!0,Te&&(v(),J?se.resume():Y(0)))}};return ie=ge,ge},releaseHero(){d.hero.release(),z=!0},ropeCurve(){let W=Vt.anchors.liana;return new ja(new K(W.x,W.y,0),new K(W.x,W.tipY,0))},start({fromDrop:W=!0}={}){if(f==="disposed"||f==="playing"||ie)return;if(f==="paused"){se.resume();return}f!=="ready"&&d.resetLevel();let J=d.player,he=Vt.anchors.start;J.x=J.px=he.x,J.vx=0,J.facing=1,W?(J.y=J.py=he.y+Jh,J.vy=-2,J.grounded=!1,d.cutscene=!0,oe=!0):(J.y=J.py=he.y,J.vy=0,J.grounded=!0,d.camera.snap(J,d.level)),Z=0,ae(),w&&g.showHelp(!0),i("started",{fromDrop:W})},pause({reason:W="user"}={}){f==="playing"&&(f="paused",m.release(),H.show(!1),g.setHint(""),b&&g.showPause(!0),z=!0,i("paused",{reason:W}))},resume(){f!=="paused"||ie||(ae(),i("resumed"))},restart(){f==="disposed"||f==="loading"||(ie&&ie.restore(!1),m.release(),d.resetLevel(),oe=!1,d.cutscene=!1,pe=!1,Z=0,ae(),w&&g.showHelp(!0),i("restarted"))},skip(){f==="disposed"||f==="loading"||(ie&&ie.restore(!1),m.release(),H.show(!1),g.showPause(!1),g.showHelp(!1),g.setHint(""),de=!0,oe=!1,d.cutscene=!1,v(),d.hideHero=!1,d.finishAtEdge(),f="skipped",g.showWin(!1),z=!0,i("skipped",{anchors:ee()}))},dispose(){f!=="disposed"&&(f="disposed",cancelAnimationFrame(q),F.disconnect(),m.detach(),removeEventListener("blur",y),document.removeEventListener("visibilitychange",M),t.removeEventListener("focusout",C),t.removeEventListener("pointerdown",R),removeEventListener("keydown",B),u.renderer.domElement.removeEventListener("webglcontextlost",$),H.dispose(),g.dispose(),T.on=!1,d.dispose(),u.dispose(),h?.remove(),t.classList.remove("mg-host"))},get _debug(){return{game:d,input:m,R:u,tier:l,wonSent:pe,onStep(W){k=W},place(W,J){let he=d.player;he.x=he.px=W,he.y=he.py=J,he.vx=he.vy=0,d.camera.snap(he,d.level);for(let ge=0;ge<30;ge++)d.step(Fo);N(1,Fo)},flush(){let W=u.renderer.getContext();W.readPixels(0,0,1,1,W.RGBA,W.UNSIGNED_BYTE,new Uint8Array(4))},freeze(W){le&&(cancelAnimationFrame(q),W||(ue=-1,q=requestAnimationFrame(S)))}}}};return I(),f="ready",z=!0,le||Y(0),i("ready",{anchors:ee(),tier:l,sharedRenderer:!!s.renderer}),se}export{Ma as FULL_GAME_URL,Hm as mountGame};
