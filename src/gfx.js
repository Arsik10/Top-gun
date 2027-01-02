// Shared graphics toolkit: effect presets, atmosphere, GPU-baked textures and shader patches.
import * as THREE from 'three';
import { WAVES } from './water.js';

// ------------------------------------------------------------------ effect switches
// min = lowest quality preset (0 Low, 1 Medium, 2 High) that turns the effect on by default.
export const EFFECTS = [
  { id: 'noise', name: 'Procedural noise', min: 1, desc: 'Ground colours blended by layered noise instead of flat paint.' },
  { id: 'maps', name: 'Normal & roughness maps', min: 1, desc: 'Rock cracks, soil grain, panel lines and rivets.' },
  { id: 'parallax', name: 'Parallax occlusion', min: 2, desc: 'Real depth in the ground when you fly low.' },
  { id: 'paint', name: 'Clearcoat flake paint', min: 1, desc: 'Metal flake under lacquer on the jets.' },
  { id: 'reflect', name: 'Planar reflections', min: 2, desc: 'The sea mirrors the islands and your jet.' },
  { id: 'shadow', name: 'Soft shadows', min: 1, desc: 'Jet shadows, mountain shadows and drifting cloud shadows.' },
  { id: 'ao', name: 'Ambient occlusion', min: 1, desc: 'Darker valleys and creases. High adds a screen-space pass.' },
  { id: 'leaf', name: 'Leaf translucency', min: 1, desc: 'Trees and scrub that glow when the sun is behind them.' },
  { id: 'ripple', name: 'Ripple simulation', min: 2, desc: 'Low passes, bullets and bombs push real waves across the sea.' },
  { id: 'smoke', name: 'Volumetric smoke', min: 1, desc: 'Smoke and explosions lit by the sun.' },
  { id: 'clouds', name: 'Volumetric clouds', min: 2, desc: 'Ray-marched clouds you can fly through.' },
  { id: 'rays', name: 'God rays', min: 2, desc: 'Shafts of light around the sun.' },
  { id: 'haze', name: 'Heat haze', min: 2, desc: 'Hot exhaust bends the view behind the engines.' },
  { id: 'mblur', name: 'Per-object motion blur', min: 2, desc: 'The world streaks past while your jet stays sharp.' },
  { id: 'bloom', name: 'Bloom', min: 2, desc: 'Glow on afterburners, tracers and the sun.' },
  { id: 'grade', name: 'Colour grade', min: 0, desc: 'A different film look for each time of day.' },
];
export function resolveFx(settings) {
  const q = settings.quality, o = settings.fx || {}, r = { q };
  for (const e of EFFECTS) r[e.id] = o[e.id] === undefined ? q >= e.min : !!o[e.id];
  r.post = r.clouds || r.rays || r.haze || r.mblur || r.bloom; // any of these needs the off-screen pipeline
  return r;
}
export const gfx = { q: 1, post: false };
export function setGfx(settings) { for (const k of Object.keys(gfx)) delete gfx[k]; Object.assign(gfx, resolveFx(settings)); return gfx; }

// ------------------------------------------------------------------ times of day
// dir: where the light comes from. pal: sky colours zenith, middle, horizon, horizon below the sun, horizon opposite; palK: how much they replace the computed scattering.
// light: hue of the sunlight (computed if missing), lum: its strength in the shaders. cir: high cirrus [colour, strength, cover]. puff: clouds in the light and in the shade. dark: how much lamps and flames stand out. amb: skylight on matte things.
const D = Math.PI / 180;
const T = (az, el, o) => ({ dir: [Math.cos(el * D) * Math.cos(az * D), Math.sin(el * D), Math.cos(el * D) * Math.sin(az * D)], lum: 1, grey: 0, ...o });
export const TIMES = {
  day: T(37, 46, { gain: 8.5, sun: 3.3, haze: 0.95, mie: 1, exp: 1.16, lift: [0.0, 0.004, 0.012], gainC: [1.02, 1.0, 0.98], sat: 1.14, con: 0.26, amb: 1.25, ambC: 0xbfd3ee, pal: [0x12489c, 0x4f90d6, 0xbcd6ea, 0xfff0d8, 0xa9c4e2], puff: [0xeef1f4, 0x8296b8], dark: 0, palK: 0.6, cir: [0xffffff, 0.5, 0.62] }),
  dawn: T(27, 7.5, { gain: 9, sun: 4.2, haze: 0.72, mie: 1.3, exp: 1.02, lift: [0.014, 0.006, 0.026], gainC: [1.05, 1.0, 0.97], sat: 1.14, con: 0.22, amb: 1.2, ambC: 0xc3b9dc, light: [1.0, 0.72, 0.52], pal: [0x2450a4, 0x7792cc, 0xe8a894, 0xffbd84, 0xa98fc4], puff: [0xffdcc8, 0x9a86c4], dark: 0.35, palK: 0.84, cir: [0xff9f88, 0.85, 0.44] }),
  dusk: T(200, 5, { gain: 8.5, sun: 4.6, haze: 0.62, mie: 1.4, exp: 1.02, lift: [0.014, 0.004, 0.030], gainC: [1.05, 0.98, 0.98], sat: 1.08, con: 0.26, amb: 1.05, ambC: 0x9d9ac6, light: [1.0, 0.62, 0.34], pal: [0x0d2656, 0x3a5c92, 0xd8795a, 0xff8c48, 0x78609a], puff: [0xffb88a, 0x5f5488], dark: 0.55, palK: 0.9, cir: [0xff9560, 0.9, 0.40] }),
  ember: T(214, 2.6, { gain: 8, sun: 4.4, haze: 0.5, mie: 1.5, exp: 1.04, lift: [0.018, 0.003, 0.030], gainC: [1.06, 0.97, 0.95], sat: 1.06, con: 0.3, amb: 0.72, ambC: 0x746a9c, light: [1.0, 0.42, 0.18], lum: 0.92, pal: [0x050b22, 0x1f2652, 0xa83f2a, 0xe8642a, 0x3a2b56], puff: [0xe25f3e, 0x34244c], dark: 0.85, palK: 0.96, cir: [0xb84a3c, 0.85, 0.44] }),
  overcast: T(45, 48, { gain: 9, sun: 1.5, haze: 1.8, mie: 3, grey: 0.82, exp: 1.02, lift: [0.004, 0.008, 0.014], gainC: [0.98, 1.0, 1.03], sat: 0.95, con: 0.2, amb: 2.1, ambC: 0xc6d0da, pal: [0x9fb0c0, 0xb4c0ca, 0xc6ccd0, 0xd8d8d4, 0xb8c2ca], puff: [0xe6eaee, 0x98a3ae], dark: 0.15, palK: 0.0, cir: [0xd8dee4, 0.3, 0.5] }),
  night: T(140, 34, { gain: 1.2, sun: 3.0, haze: 0.6, mie: 1, exp: 1.3, lift: [0.002, 0.006, 0.022], gainC: [0.98, 1.0, 1.05], sat: 0.9, con: 0.24, amb: 0.5, ambC: 0x5f7bb4, light: [0.74, 0.86, 1.0], lum: 0.30, pal: [0x050a1c, 0x0d1a3a, 0x22385e, 0x3c5a84, 0x14223f], puff: [0x5d73a0, 0x0e1830], dark: 1, palK: 1.0, cir: [0x8ea6cc, 0.28, 0.46], night: true }),
};
export const LOOK_IDS = Object.keys(TIMES);

// ------------------------------------------------------------------ film look (shared by both render paths)
export const FILM = /* glsl */`
vec3 filmTone(vec3 c){ // ACES fit (Narkowicz)
  c *= 0.72; return clamp((c*(2.51*c+0.03))/(c*(2.43*c+0.59)+0.14), 0.0, 1.0);
}
vec3 filmGrade(vec3 c, vec3 lift, vec3 gain, float sat, float con){
  c = c*gain + lift*(1.0-c)*(1.0-c);
  float l = dot(c, vec3(0.2126,0.7152,0.0722));
  c = mix(vec3(l), c, sat);
  return clamp(mix(c, c*c*(3.0-2.0*c), con), 0.0, 1.0);
}`;
// Low/Medium draw straight to the screen, so the look is baked into three's custom tone-mapping hook.
THREE.ShaderChunk.tonemapping_pars_fragment = THREE.ShaderChunk.tonemapping_pars_fragment.replace(
  /vec3 CustomToneMapping\( vec3 color \) \{[^}]*\}/,
  // the exposure uniform also carries which look to use: value = look*10 + exposure (0 = no grade)
  `${FILM}\nvec3 CustomToneMapping( vec3 color ) { float k=floor(toneMappingExposure/10.0); vec3 c=filmTone(color*(toneMappingExposure-k*10.0)); if(k<0.5) return c; if(k<1.5) return filmGrade(c,vec3(0.004,0.008,0.016),vec3(1.02,1.0,0.98),1.1,0.22);
    ${LOOK_IDS.map((id, i) => { const t = TIMES[id], v = (a) => `vec3(${a.map((x) => x.toFixed(3)).join()})`; return `if(k<${i + 2}.5) return filmGrade(c,${v(t.lift)},${v(t.gainC)},${t.sat.toFixed(3)},${t.con.toFixed(3)});`; }).join('\n    ')} return c; }`);
export function filmExposure(todId) { const e = todId ? TIMES[todId].exp : 1; return gfx.grade ? (todId ? LOOK_IDS.indexOf(todId) + 2 : 1) * 10 + e : e; }

// ------------------------------------------------------------------ atmosphere: Rayleigh/Mie/ozone single scattering
const RAY = [5.8e-6, 13.5e-6, 33.1e-6], OZ = [0.65e-6, 1.88e-6, 0.085e-6], MIE = 4e-6, RE = 6371000, RT = 6451000;
export const atmosU = {
  uSky: { value: null }, uSunDir: { value: new THREE.Vector3(0, 1, 0) }, uSunCol: { value: new THREE.Color(1, 1, 1) },
  uSunAz: { value: 0 }, uHaze: { value: new THREE.Vector3(1 / 15000, 1 / 1900, 0) }, uTime: { value: 0 }, uDark: { value: 0 },
};
export function sunLight(t) { // colour and strength of the light that reaches the jets, 0..1
  if (t.light) return t.light.map((v) => v * t.lum);
  const tr = sunTransmittance(t.dir, t.mie), pk = Math.max(...tr), w = [0.95, 0.98, 1.0]; // the hue of real extinction, softened so that whites stay readable
  return tr.map((v, i) => { const h = Math.pow(v / pk, 0.62); return (h + (w[i] - h) * t.grey) * t.lum; });
}
function sunTransmittance(dir, mie) { // colour of sunlight that reaches 1 km altitude
  const o = [0, RE + 1000, 0], b = o[1] * dir[1], t = -b + Math.sqrt(b * b - (o[1] * o[1] - RT * RT));
  let dr = 0, dm = 0, dz = 0; const n = 40, ds = t / n;
  for (let i = 0; i < n; i++) {
    const s = (i + 0.5) * ds, x = dir[0] * s, y = o[1] + dir[1] * s, z = dir[2] * s, h = Math.hypot(x, y, z) - RE;
    dr += Math.exp(-h / 8000) * ds; dm += Math.exp(-h / 1200) * ds; dz += Math.max(0, 1 - Math.abs(h - 25000) / 15000) * ds;
  }
  return RAY.map((r, i) => Math.exp(-(r * dr + MIE * mie * 1.1 * dm + OZ[i] * dz)));
}
const QUAD_VS = 'varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }';
const quad = { scene: new THREE.Scene(), cam: new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1), mesh: null };
quad.mesh = new THREE.Mesh(new THREE.PlaneGeometry(2, 2)); quad.mesh.frustumCulled = false; quad.scene.add(quad.mesh);
export function fsMaterial(fragmentShader, uniforms, extra = {}) {
  return new THREE.ShaderMaterial({ vertexShader: QUAD_VS, fragmentShader, uniforms, depthTest: false, depthWrite: false, toneMapped: false, ...extra });
}
export function blit(renderer, material, target) {
  const prev = renderer.getRenderTarget(), ac = renderer.autoClear;
  quad.mesh.material = material; renderer.autoClear = false;
  renderer.setRenderTarget(target); renderer.render(quad.scene, quad.cam);
  renderer.setRenderTarget(prev); renderer.autoClear = ac;
}
const SKY_FS = /* glsl */`
varying vec2 vUv; uniform float uEl, uMie, uGain, uGrey, uPalK; uniform vec3 uGround, uPal[5];
const float RE=6371000.0, RT=6451000.0; const vec3 BR=vec3(5.8e-6,13.5e-6,33.1e-6), BO=vec3(0.65e-6,1.88e-6,0.085e-6); const float BM=4e-6;
vec2 sph(vec3 o, vec3 d, float r){ float b=dot(o,d), c=dot(o,o)-r*r, h=b*b-c; if(h<0.0) return vec2(1e9,-1e9); h=sqrt(h); return vec2(-b-h,-b+h); }
vec3 dens(vec3 p){ float h=length(p)-RE; return vec3(exp(-h/8000.0), exp(-h/1200.0), max(0.0,1.0-abs(h-25000.0)/15000.0)); }
vec3 ext(vec3 od){ return exp(-(BR*od.x + BM*uMie*1.1*od.y + BO*od.z)); }
void main(){
  float az=vUv.x*6.2831853, e=vUv.y*2.0-1.0, el=sign(e)*e*e*1.5707963;
  vec3 d=vec3(cos(el)*cos(az),sin(el),cos(el)*sin(az)), S=vec3(cos(uEl),sin(uEl),0.0), o=vec3(0.0,RE+1500.0,0.0);
  float t1=sph(o,d,RT).y; vec2 g=sph(o,d,RE); bool hit=g.x>0.0&&g.x<1e8; if(hit) t1=g.x;
  float mu=dot(d,S), pr=0.0596831*(1.0+mu*mu), gg=0.76;
  float pm=0.1193662*((1.0-gg*gg)*(1.0+mu*mu))/((2.0+gg*gg)*pow(1.0+gg*gg-2.0*gg*mu,1.5));
  vec3 od=vec3(0.0), sr=vec3(0.0), sm=vec3(0.0); float t=0.0;
  for(int i=0;i<24;i++){
    float a=(float(i)+1.0)/24.0, nt=t1*a*a, ds=nt-t; vec3 p=o+d*(t+ds*0.5); t=nt;
    vec3 dn=dens(p)*ds; od+=dn; float ls=sph(p,S,RT).y/8.0; vec3 lo=vec3(0.0);
    for(int j=0;j<8;j++) lo+=dens(p+S*ls*(float(j)+0.5))*ls;
    vec3 T=ext(od+lo); sr+=T*dn.x; sm+=T*dn.y;
    vec3 ms=ext(od+lo*0.35)*0.055; sr+=ms*dn.x; sm+=ms*dn.y*0.5; // cheap multiple-scattering fill
  }
  vec3 c=(sr*BR*pr + sm*BM*uMie*pm)*uGain;
  if(hit) c+=ext(od)*uGround*uGain*0.05*max(sin(uEl),0.12);
  c*=mix(vec3(1.0),vec3(1.06,0.93,1.07),smoothstep(0.5,0.0,abs(d.y))); // multiple scattering takes the green out of the horizon
  float l=dot(c,vec3(0.2126,0.7152,0.0722)); c=mix(c, vec3(0.93,0.98,1.05)*(0.35*l+0.42)*(0.75+0.25*d.y), uGrey);
  { float y=max(d.y,0.0), ca=dot(normalize(d.xz+vec2(1e-5,0.0)),vec2(1.0,0.0)), su=0.5+0.5*ca; // chosen colours over the computed ones
    vec3 p=mix(uPal[2],uPal[1],smoothstep(0.02,0.34,y)); p=mix(p,uPal[0],smoothstep(0.22,0.92,y));
    p=mix(p,uPal[3]*1.1,exp(-y*6.5)*su*su*su*0.9); p=mix(p,uPal[4],exp(-pow((y-0.07)*8.0,2.0))*(1.0-su)*(1.0-su)*0.85); p*=1.0+0.35*exp(-y*18.0)*su*su*su;
    c=mix(c,p,uPalK); }
  gl_FragColor=vec4(c,1.0);
}`;
let skyRT = null;
export function setAtmosphere(renderer, tod, ground) {
  if (!skyRT) skyRT = new THREE.WebGLRenderTarget(256, 160, { type: THREE.HalfFloatType, wrapS: THREE.RepeatWrapping, minFilter: THREE.LinearFilter, depthBuffer: false, generateMipmaps: false });
  const el = Math.asin(tod.dir[1]);
  const m = fsMaterial(SKY_FS, { uEl: { value: el }, uMie: { value: tod.mie }, uGain: { value: tod.gain }, uGrey: { value: tod.grey }, uGround: { value: new THREE.Color(ground) }, uPalK: { value: tod.palK }, uPal: { value: tod.pal.map((h) => new THREE.Color(h)) } });
  blit(renderer, m, skyRT); m.dispose();
  atmosU.uSky.value = skyRT.texture;
  atmosU.uSunDir.value.set(...tod.dir); atmosU.uSunAz.value = Math.atan2(tod.dir[2], tod.dir[0]);
  atmosU.uSunCol.value.setRGB(...sunLight(tod));
  atmosU.uDark.value = tod.dark; atmosU.uHaze.value.set(tod.haze / 21000, 1 / 2100, tod.grey);
}
export const ATMOS = /* glsl */`
#ifndef ATMOS_FN
#define ATMOS_FN
uniform sampler2D uSky; uniform vec3 uSunDir; uniform vec3 uSunCol, uHaze; uniform float uSunAz, uTime;
vec3 skyLut(vec3 d){ float el=asin(clamp(d.y,-1.0,1.0))/1.5707963; return texture2D(uSky, vec2((atan(d.z,d.x)-uSunAz)/6.2831853, 0.5+0.5*sign(el)*sqrt(abs(el)))).rgb; }
vec4 aerial(vec3 P, vec3 cam){ // rgb = light scattered in, a = how much of the surface survives
  vec3 v=P-cam; float d=length(v); vec3 n=v/max(d,1e-3);
  float a=clamp(cam.y*uHaze.y,-1.0,8.0), k=v.y*uHaze.y; k=abs(k)<1e-3?1e-3:k;
  float od=uHaze.x*d*exp(-a)*(1.0-exp(-clamp(k,-8.0,20.0)))/k;
  float q=d*1.05e-5; od+=q*q*q; // the last kilometres before the horizon always melt into the sky
  float T=exp(-od); return vec4(skyLut(normalize(vec3(n.x,max(n.y,0.012),n.z)))*(1.0-T), T);
}
#endif`;
// Adds aerial perspective to any built-in material (replaces three's fog).
export function patchAtmos(mat, key = '', perVertex = false) { // perVertex: haze computed at the vertices (dense or tiny meshes)
  const prev = mat.onBeforeCompile;
  mat.fog = false;
  mat.onBeforeCompile = (s, r) => {
    if (prev) prev(s, r);
    Object.assign(s.uniforms, atmosU);
    if (!/varying vec3 vWPos;/.test(s.vertexShader)) {
      s.vertexShader = 'varying vec3 vWPos;\n' + s.vertexShader.replace('#include <project_vertex>', `#include <project_vertex>
        { vec4 wp_ = vec4(transformed,1.0);
        #ifdef USE_INSTANCING
          wp_ = instanceMatrix*wp_;
        #endif
        vWPos = (modelMatrix*wp_).xyz; }`);
      s.fragmentShader = 'varying vec3 vWPos;\n' + s.fragmentShader;
    }
    if (perVertex) {
      s.vertexShader = 'varying vec4 vAe;\n' + s.vertexShader.replace('#include <common>', '#include <common>\n' + ATMOS).replace(/(vWPos = \(modelMatrix\*wp_\)\.xyz; \})/, '$1\nvAe = aerial(vWPos,cameraPosition);');
      s.fragmentShader = 'varying vec4 vAe;\n' + s.fragmentShader;
    }
    s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\n' + ATMOS)
      .replace('#include <opaque_fragment>', '#include <opaque_fragment>\n{ vec4 ae_=' + (perVertex ? 'vAe' : 'aerial(vWPos,cameraPosition)') + '; gl_FragColor.rgb=gl_FragColor.rgb*ae_.a+ae_.rgb*gl_FragColor.a; }');
  };
  mat.customProgramCacheKey = () => 'atmos' + key;
  return mat;
}

// ------------------------------------------------------------------ GPU-baked tileable textures
export const TILE = /* glsl */`
varying vec2 vUv; uniform float uSeed;
float h1(vec2 p){ vec3 q=fract(vec3(p.xyx)*0.1031+uSeed*0.017); q+=dot(q,q.yzx+33.33); return fract((q.x+q.y)*q.z); }
vec2 h2(vec2 p){ return vec2(h1(p),h1(p+71.7)); }
float vn(vec2 p,float f){ vec2 i=floor(p),u=fract(p); u=u*u*(3.0-2.0*u);
  return mix(mix(h1(mod(i,f)),h1(mod(i+vec2(1,0),f)),u.x),mix(h1(mod(i+vec2(0,1),f)),h1(mod(i+vec2(1,1),f)),u.x),u.y); }
float fbm(vec2 uv,float f){ float s=0.0,a=0.5; for(int i=0;i<6;i++){ s+=a*vn(uv*f,f); f*=2.0; a*=0.5; } return s; }
vec2 cell(vec2 uv,float f){ vec2 p=uv*f,i=floor(p); float a=9.0,b=9.0; for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){ vec2 c=vec2(x,y); float d=length(c+h2(mod(i+c,f))-fract(p)); if(d<a){b=a;a=d;}else b=min(b,d);} return vec2(a,b); }
`;
const NORMAL_MAIN = (amp) => `void main(){ float e=1.0/512.0; float c=H(vUv), x=H(vUv+vec2(e,0.0))-c, y=H(vUv+vec2(0.0,e))-c;
  vec2 n=clamp(-vec2(x,y)*${amp.toFixed(1)},-1.0,1.0); gl_FragColor=vec4(n*0.5+0.5, clamp(c,0.0,1.0), R(vUv,c)); }`;
const BAKES = { // rg = normal, b = height, a = roughness / cavity
  ground: TILE + `float H(vec2 u){ float a=fbm(u,6.0), b=1.0-smoothstep(0.0,0.5,cell(u+a*0.05,22.0).x); return a*0.75+b*0.18+fbm(u+0.3,40.0)*0.16; } float R(vec2 u,float c){ return 0.7+0.3*fbm(u,18.0); }` + NORMAL_MAIN(14),
  rock: TILE + `float H(vec2 u){ vec2 w=u+vec2(fbm(u,5.0),fbm(u+0.5,5.0))*0.10; vec2 c=cell(w,7.0), d=cell(w+0.2,19.0); float k=smoothstep(0.0,0.10,c.y-c.x)*0.35+smoothstep(0.0,0.14,d.y-d.x)*0.16; return k+fbm(u,9.0)*0.5; } float R(vec2 u,float c){ return smoothstep(0.2,0.75,c); }` + NORMAL_MAIN(11),
  water: WAVES,
  noise: TILE + `void main(){ vec2 u=vUv; float a=fbm(u,4.0),b=fbm(u+0.31,8.0),c=fbm(u+0.67,16.0); vec2 w=cell(u+a*0.08,9.0); gl_FragColor=vec4(a,b,c,1.0-w.x); }`,
  cirrus: TILE + `float v2(vec2 p,vec2 f){ vec2 i=floor(p),u=fract(p); u=u*u*(3.0-2.0*u); return mix(mix(h1(mod(i,f)),h1(mod(i+vec2(1,0),f)),u.x),mix(h1(mod(i+vec2(0,1),f)),h1(mod(i+vec2(1,1),f)),u.x),u.y); }
    float f2(vec2 u,vec2 f){ float s=0.0,a=0.5; for(int i=0;i<5;i++){ s+=a*v2(u*f,f); f*=2.0; a*=0.52; } return s; }
    void main(){ vec2 u=vUv; float bend=fbm(u,3.0); vec2 w=u+vec2(0.05*fbm(u+0.4,4.0),0.16*bend); float a=f2(w,vec2(4.0,26.0)), b=f2(w+0.3,vec2(9.0,48.0));
      vec2 m=u+vec2(0.10*bend,0.03*fbm(u+0.7,6.0)); float rip=f2(m,vec2(46.0,14.0)); gl_FragColor=vec4(a*0.62+b*0.42,rip,fbm(u+0.13,3.0),1.0); }`,
};
// towns at night, seen from above: lamps along bent streets, warm and cold, a = street glow
BAKES.town = TILE + `void main(){ vec2 u=vUv, b=u+0.012*vec2(sin(u.y*25.13),sin(u.x*18.85)); vec2 g=abs(fract(b*11.0)-0.5); float st=smoothstep(0.455,0.495,max(g.x,g.y)); vec2 p=u*128.0, i=floor(p), k=mod(i,128.0); vec2 o=vec2(h1(k+3.1),h1(k+8.7))*0.6+0.2; float q=fbm(u+0.5,5.0), on=step(mix(0.93,0.42,st)+(0.5-q)*0.9,h1(k)), d=smoothstep(0.36,0.0,length(fract(p)-o))*on*(0.5+1.2*h1(k+2.2));
  vec3 c=mix(vec3(1.0,0.56,0.22),vec3(0.80,0.90,1.0),step(0.82,h1(k+5.5))); gl_FragColor=vec4(c*d+vec3(1.0,0.50,0.18)*st*0.008,1.0); }`;
const baked = {};
export function bakeTexture(renderer, id) {
  if (baked[id]) return baked[id].texture;
  const size = id === 'noise' ? 256 : 512;
  const rt = (baked[id] = new THREE.WebGLRenderTarget(size, size, { depthBuffer: false, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter, magFilter: THREE.LinearFilter }));
  rt.texture.wrapS = rt.texture.wrapT = THREE.RepeatWrapping;
  rt.texture.anisotropy = gfx.q >= 2 ? 4 : 1;
  const m = fsMaterial('precision highp float;\n' + BAKES[id], { uSeed: { value: id.length } });
  blit(renderer, m, rt); m.dispose();
  return rt.texture;
}

// Aircraft skin: panel lines, rivets, hatches and grime. rg = normal, b = tone, a = roughness.
let skin = null;
export function skinTexture() {
  if (skin) return skin;
  const N = 512, H = new Float32Array(N * N).fill(1), cv = document.createElement('canvas'); cv.width = cv.height = N;
  const g = cv.getContext('2d'); let sd = 7; const rnd = () => ((sd = (sd * 16807) % 2147483647) / 2147483647);
  g.fillStyle = '#fff'; g.fillRect(0, 0, N, N);
  const panels = [];
  const split = (x, y, w, h, d) => {
    if (d === 0 || (w < 90 && h < 90)) { panels.push([x, y, w, h]); return; }
    if (w > h ? rnd() < 0.8 : rnd() < 0.2) { const k = Math.round(w * (0.35 + rnd() * 0.3)); split(x, y, k, h, d - 1); split(x + k, y, w - k, h, d - 1); }
    else { const k = Math.round(h * (0.35 + rnd() * 0.3)); split(x, y, w, k, d - 1); split(x, y + k, w, h - k, d - 1); }
  };
  split(0, 0, N, N, 5);
  const tone = new Float32Array(N * N);
  for (const [x, y, w, h] of panels) {
    const t = rnd(); for (let j = y; j < y + h; j++) for (let i = x; i < x + w; i++) tone[j * N + i] = t;
    g.strokeStyle = '#555'; g.lineWidth = 2.4; g.strokeRect(x + 0.5, y + 0.5, w, h);
    g.fillStyle = '#9a9a9a';
    for (let i = x + 8; i < x + w - 4; i += 11) { g.fillRect(i, y + 6, 2, 2); g.fillRect(i, y + h - 7, 2, 2); }
    for (let j = y + 8; j < y + h - 4; j += 11) { g.fillRect(x + 6, j, 2, 2); g.fillRect(x + w - 7, j, 2, 2); }
    if (rnd() < 0.35 && w > 60 && h > 40) { g.strokeStyle = '#777'; g.lineWidth = 1.6; g.strokeRect(x + w * 0.3, y + h * 0.3, w * 0.35, h * 0.35); }
  }
  const px = g.getImageData(0, 0, N, N).data; for (let i = 0; i < N * N; i++) H[i] = px[i * 4] / 255;
  const out = new Uint8Array(N * N * 4), at = (x, y) => H[((y + N) % N) * N + ((x + N) % N)];
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
    const k = y * N + x, dx = (at(x + 1, y) - at(x - 1, y)) * 0.9, dy = (at(x, y + 1) - at(x, y - 1)) * 0.9, n = rnd();
    out[k * 4] = 127 - dx * 110; out[k * 4 + 1] = 127 - dy * 110;
    out[k * 4 + 2] = Math.min(255, (0.35 + 0.65 * H[k]) * (205 + tone[k] * 38 + n * 10)); out[k * 4 + 3] = 110 + tone[k] * 80 + n * 26;
  }
  skin = new THREE.DataTexture(out, N, N, THREE.RGBAFormat); skin.wrapS = skin.wrapT = THREE.RepeatWrapping;
  skin.minFilter = THREE.LinearMipmapLinearFilter; skin.magFilter = THREE.LinearFilter; skin.generateMipmaps = true; skin.anisotropy = 4; skin.needsUpdate = true;
  return skin;
}
