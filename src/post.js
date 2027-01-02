// Off-screen render pipeline used when any post effect is switched on (High preset by default).
import * as THREE from 'three';
import { UnrealBloomPass } from 'three/examples/jsm/postprocessing/UnrealBloomPass.js';
import { gfx, ATMOS, atmosU, FILM, fsMaterial, blit, TIMES } from './gfx.js';

const HF = { type: THREE.HalfFloatType, depthBuffer: false };
const DEPTH = `uniform sampler2D tD; uniform mat4 uIP, uIV;
vec3 viewAt(vec2 u){ vec4 p=uIP*vec4(vec3(u,texture2D(tD,u).r)*2.0-1.0,1.0); return p.xyz/p.w; }
float ign(vec2 p){ return fract(52.9829189*fract(dot(p,vec2(0.06711056,0.00583715)))); }`;

const AO_FS = `varying vec2 vUv; uniform vec2 uPx; ${DEPTH}
void main(){ vec3 p=viewAt(vUv); if(-p.z>420.0){ gl_FragColor=vec4(1.0); return; }
  vec3 r=viewAt(vUv+vec2(uPx.x,0.0))-p, l=p-viewAt(vUv-vec2(uPx.x,0.0)), u=viewAt(vUv+vec2(0.0,uPx.y))-p, d=p-viewAt(vUv-vec2(0.0,uPx.y));
  vec3 n=normalize(cross(abs(r.z)<abs(l.z)?r:l, abs(u.z)<abs(d.z)?u:d)); float R=0.8-p.z*0.022, o=0.0, a=ign(gl_FragCoord.xy)*6.2832; float s=min(R/(-p.z)*0.9,0.12);
  for(int i=0;i<10;i++){ float f=(float(i)+0.5)/10.0; a+=2.3999632; vec2 q=vUv+vec2(cos(a)*uPx.x/uPx.y,sin(a))*s*sqrt(f); vec3 v=viewAt(q)-p; float dd=dot(v,v); o+=max(dot(v,n)/sqrt(dd+1e-4)-0.12,0.0)*smoothstep(R*R*2.0,0.0,dd); }
  gl_FragColor=vec4(mix(clamp(1.0-o*0.24,0.0,1.0),1.0,smoothstep(200.0,420.0,-p.z))); }`;
const RAY_FS = `varying vec2 vUv; uniform sampler2D tD, tS; uniform vec3 uSun; uniform float uAsp;
void main(){ vec2 d=(uSun.xy-vUv)*0.92; float w=1.0, s=0.0, tw=0.0; float j=fract(52.98*fract(dot(gl_FragCoord.xy,vec2(0.0671,0.00583))));
  for(int i=0;i<24;i++){ vec2 q=vUv+d*(float(i)+j)/24.0; vec2 k=(q-uSun.xy)*vec2(uAsp,1.0); float sky=step(0.99999,texture2D(tD,q).r)*texture2D(tS,q).a; s+=sky*w*exp(-dot(k,k)*16.0); tw+=w; w*=0.965; }
  gl_FragColor=vec4(s/tw*uSun.z); }`;
const COMP_FS = `varying vec2 vUv; uniform sampler2D tS, tAO, tR; uniform vec4 uOn; uniform vec4 uEx[2]; uniform vec2 uExN; uniform float uT, uAsp, uBlur; uniform vec3 uSunC; uniform vec2 uPx; uniform mat4 uPrev, uJet; uniform vec4 uJetP;
${DEPTH}
float hn(vec2 p){ vec2 i=floor(p),f=fract(p); f=f*f*(3.0-2.0*f); vec4 h=fract(sin(vec4(dot(i,vec2(127.1,311.7)),dot(i+vec2(1,0),vec2(127.1,311.7)),dot(i+vec2(0,1),vec2(127.1,311.7)),dot(i+vec2(1,1),vec2(127.1,311.7))))*43758.55); return mix(mix(h.x,h.y,f.x),mix(h.z,h.w,f.x),f.y); }
vec3 scene(vec2 u){ vec3 c=min(texture2D(tS,u).rgb,vec3(60.0));
#ifdef AO
  c*=0.25*(texture2D(tAO,u+uPx*vec2(1.0,1.0)).r+texture2D(tAO,u+uPx*vec2(-1.0,1.0)).r+texture2D(tAO,u+uPx*vec2(1.0,-1.0)).r+texture2D(tAO,u-uPx).r);
#endif
  return c; }
void main(){ vec2 u=vUv;
#ifdef HAZE
  float onJet=length((uIV*vec4(viewAt(vUv),1.0)).xyz-uJetP.xyz)<uJetP.w?0.12:1.0; // bend the background, not the airframe
  for(int i=0;i<2;i++){ if(uEx[i].z<=0.0) continue; vec2 a=uEx[i].xy, q=(vUv-a)*vec2(uAsp,1.0); float r=uEx[i].z, m=smoothstep(r,0.0,length(q*vec2(1.0,q.y>0.0?0.62:1.25)))*uEx[i].w*onJet;
    if(m>0.0){ float f=11.0/r; u+=(vec2(hn(vUv*f*vec2(uAsp,1.0)+vec2(0.0,-uT*7.0)),hn(vUv*f*1.3*vec2(uAsp,1.0)+vec2(31.0,-uT*9.0)))-0.5)*r*0.012*m; } }
#endif
  vec3 c;
#ifdef MBLUR
  vec4 w=uIV*vec4(viewAt(u),1.0); vec4 pw=length(w.xyz-uJetP.xyz)<uJetP.w?uJet*w:w; vec4 pc=uPrev*pw; vec2 v=(u-(pc.xy/pc.w*0.5+0.5))*uBlur; if(pc.w<=0.0) v=vec2(0.0); float l=length(v); if(l>0.03) v*=0.03/l;
  if(l*uAsp/uPx.x>1.0){ c=vec3(0.0); float j=ign(gl_FragCoord.xy)-0.5; for(int i=0;i<8;i++) c+=scene(u+v*((float(i)+0.5+j)/8.0-0.5)); c/=8.0; } else c=scene(u);
#else
  c=scene(u);
#endif
#ifdef RAYS
  c+=texture2D(tR,u).r*uSunC;
#endif
  gl_FragColor=vec4(c,1.0); }`;
const FINAL_FS = `varying vec2 vUv; uniform sampler2D tS; uniform vec3 uLift, uGain; uniform vec4 uP; uniform float uT; ${FILM}
void main(){ vec3 c=filmTone(texture2D(tS,vUv).rgb*uP.x); c=filmGrade(c,uLift,uGain,uP.y,uP.z); vec2 q=vUv-0.5; c*=1.0-uP.w*smoothstep(0.25,0.95,dot(q,q)*2.2);
  c=mix(c*12.92,1.055*pow(max(c,vec3(0.0)),vec3(0.41666))-0.055,step(0.0031308,c)); float n=fract(sin(dot(gl_FragCoord.xy+uT,vec2(12.9898,78.233)))*43758.5453); gl_FragColor=vec4(c+(n-0.5)*0.014,1.0); }`;

const _v = new THREE.Vector3(), _m = new THREE.Matrix4();
const NEUTRAL = { exp: 1, lift: [0.004, 0.008, 0.016], gainC: [1.02, 1, 0.98], sat: 1.1, con: 0.22 };

export class Post {
  constructor(renderer) { this.r = renderer; this.w = 0; this.frame = 0; this.prevVP = new THREE.Matrix4(); this.prevJet = new THREE.Matrix4(); this.has = false; }
  setSize(w, h) {
    w = Math.max(8, Math.round(w)); h = Math.max(8, Math.round(h));
    if (w === this.w && h === this.h) return;
    this.free(); this.w = w; this.h = h;
    this.rtS = new THREE.WebGLRenderTarget(w, h, { type: THREE.HalfFloatType, samples: 4, depthTexture: new THREE.DepthTexture(w, h) });
    const hw = w >> 1, hh = h >> 1;
    this.rtAO = new THREE.WebGLRenderTarget(hw, hh, { depthBuffer: false }); this.rtR = new THREE.WebGLRenderTarget(w >> 2, h >> 2, HF); this.rtH = new THREE.WebGLRenderTarget(w, h, HF);
    const dep = { tD: { value: this.rtS.depthTexture }, uIP: { value: new THREE.Matrix4() }, uIV: { value: new THREE.Matrix4() } }, px = new THREE.Vector2(1 / hw, 1 / hh);
    this.dep = dep;
    this.mAO = fsMaterial(AO_FS, { ...dep, uPx: { value: px } });
    this.mR = fsMaterial(RAY_FS, { ...dep, tS: { value: this.rtS.texture }, uSun: { value: new THREE.Vector3() }, uAsp: { value: w / h } });
    this.mH = fsMaterial(COMP_FS, { ...dep, tS: { value: this.rtS.texture }, tAO: { value: this.rtAO.texture }, tR: { value: this.rtR.texture }, uOn: { value: new THREE.Vector4() }, uEx: { value: [new THREE.Vector4(), new THREE.Vector4()] }, uExN: { value: new THREE.Vector2() }, uT: { value: 0 }, uAsp: { value: w / h }, uBlur: { value: 0 }, uSunC: atmosU.uSunCol, uPx: { value: px }, uPrev: { value: this.prevVP }, uJet: { value: new THREE.Matrix4() }, uJetP: { value: new THREE.Vector4() } });
    this.mF = fsMaterial(FINAL_FS, { tS: { value: this.rtH.texture }, uLift: { value: new THREE.Vector3() }, uGain: { value: new THREE.Vector3() }, uP: { value: new THREE.Vector4() }, uT: { value: 0 } });
    this.bloom = new UnrealBloomPass(new THREE.Vector2(hw, hh), 0.2, 0.5, 1.7); this.bloom.setSize(w, h);
  }
  free() { for (const o of [this.rtS, this.rtAO, this.rtR, this.rtH, this.mAO, this.mR, this.mH, this.mF, this.bloom]) if (o) o.dispose(); if (this.rtS && this.rtS.depthTexture) this.rtS.depthTexture.dispose(); this.w = 0; }

  render(scene, cam, game, dt) {
    const r = this.r, fly = !!game, t = (this.frame++ % 64);
    r.setRenderTarget(this.rtS); r.clear(); r.render(scene, cam); r.setRenderTarget(null);
    this.dep.uIP.value.copy(cam.projectionMatrixInverse); this.dep.uIV.value.copy(cam.matrixWorld);
    const ao = gfx.ao, sun = atmosU.uSunDir.value, U = this.mH.uniforms, D = {};
    if (ao) { blit(r, this.mAO, this.rtAO); D.AO = ''; }
    if (gfx.rays && fly) {
      _v.copy(cam.position).addScaledVector(sun, 1000).project(cam); const f = _v.z < 1 ? Math.max(0, 1 - Math.max(0, Math.max(Math.abs(_v.x), Math.abs(_v.y)) - 1) * 1.4) : 0;
      if (f > 0.01) { this.mR.uniforms.uSun.value.set(_v.x * 0.5 + 0.5, _v.y * 0.5 + 0.5, f * 0.34 * (1 - atmosU.uHaze.value.z * 0.8)); blit(r, this.mR, this.rtR); D.RAYS = ''; }
    }
    const p = fly ? game.player : null;
    if (p && gfx.haze && p.alive && !p.removed && p.mesh.visible) {
      const fl = p.mesh.rig.flames; D.HAZE = '';
      for (let i = 0; i < 2; i++) { const e = U.uEx.value[i]; e.set(0, 0, 0, 0); if (!fl[i]) continue; fl[i].getWorldPosition(_v).addScaledVector(p.fwd, -2.5); const d = _v.distanceTo(cam.position); _v.project(cam); if (_v.z < 1) e.set(_v.x * 0.5 + 0.5, _v.y * 0.5 + 0.5, (1.7 + (p.ab ? 1.1 : 0)) / d / Math.tan((cam.fov * Math.PI) / 360), 0.35 + p.throttle * 0.3 + (p.ab ? 0.5 : 0)); }
    }
    if (p) U.uJetP.value.set(p.pos.x, p.pos.y, p.pos.z, p.half * 1.5);
    _m.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse);
    if (p && gfx.mblur && this.has && dt > 0) {
      D.MBLUR = ''; U.uBlur.value = Math.min(1, 0.011 / dt); // about half a 1/45 s shutter, whatever the frame rate
      U.uJet.value.copy(this.prevJet).multiply(new THREE.Matrix4().copy(p.mesh.matrixWorld).invert());
    }
    const key = Object.keys(D).join(); if (key !== this.key) { this.key = key; this.mH.defines = D; this.mH.needsUpdate = true; }
    U.uT.value = atmosU.uTime.value % 50; blit(r, this.mH, this.rtH);
    this.prevVP.copy(_m); if (p) this.prevJet.copy(p.mesh.matrixWorld); this.has = !!p;
    if (gfx.bloom) this.bloom.render(r, null, this.rtH, dt, false);
    const g = gfx.grade && fly ? TIMES[game.world.todId] : NEUTRAL, F = this.mF.uniforms;
    F.uLift.value.set(...g.lift); F.uGain.value.set(...g.gainC); F.uP.value.set(g.exp, gfx.grade ? g.sat : 1, gfx.grade ? g.con : 0, gfx.grade ? 0.32 : 0); F.uT.value = t;
    blit(r, this.mF, null);
  }
}
