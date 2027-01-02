// The cloud deck. A map of billows (height, sunlight, openness, wisps) is baked once per mission; a full-screen pass in the normal
// picture walks through the layer along each line of sight. From scattered cumulus to a closed sea of clouds, seen from above, inside or below.
import * as THREE from 'three';
import { gfx, ATMOS, atmosU, TILE, fsMaterial, blit } from './gfx.js';

export const DECK = 13000; // metres after which the billows repeat; the cover pattern on top has other periods, so the eye does not find it
export const COVER = 42000;
export const cloudU = { uNoise: { value: null }, uCov: { value: null }, uCover: { value: new THREE.Vector2(0.5, 0.2) }, uWind: { value: new THREE.Vector2() }, uCloudY: { value: new THREE.Vector2(2300, 3200) } }; // y: flat underside, highest tops
// how cloudy it is over a place: shadows on the ground, reflections in the water and the deck itself all ask this
export const CLOUD_COV = `
uniform sampler2D uCov; uniform vec2 uCover, uWind, uCloudY;
float cloudCov(vec2 p){ return smoothstep(uCover.x,uCover.x+uCover.y,textureLod(uCov,p/${COVER.toFixed(1)}+uWind,0.0).r); }`;
// sky: { cover 0..1, base, thick } of a mission -> uniforms. Loose clouds thin out slowly toward the rim of a field.
export function setDeck(sky, base) { const c = { cover: 0.42, base: base > 500 ? 3000 : 2300, thick: 1000, ...(sky || {}) }; const q = c.cover; cloudU.uCover.value.set(q < 0.8 ? 0.60 - 0.42 * q : 0.30 - 0.5 * (q - 0.8), q < 0.8 ? 0.46 : 0.2); cloudU.uCloudY.value.set(c.base, c.base + c.thick); return c; }

const SHAPE = `${TILE}
float bill(vec2 u,float f,float s){ vec2 p=u*f,i=floor(p),q=fract(p); float m=0.0; for(int y=-1;y<=1;y++)for(int x=-1;x<=1;x++){ vec2 c=vec2(x,y), k=mod(i+c,f)+s*31.0; float r=0.62+0.50*h1(k+5.3); vec2 d=c+h2(k)*0.9-q; float e=1.0-dot(d,d)/(r*r); if(e>0.0) m=max(m,sqrt(e)*(0.45+0.55*h1(k+9.1))); } return m; }
void main(){ vec2 u=vUv, w=vec2(fbm(u,6.0),fbm(u+0.37,6.0))-0.5; float a=bill(u+w*0.05,7.0,1.0), b=bill(u+w*0.07,15.0,2.0), c=bill(u+w*0.05+a*0.004,31.0,3.0), d=bill(u+w*0.03,67.0,4.0), e=bill(u+w*0.02,131.0,5.0);
  float h=a*0.40+b*0.27*(0.45+0.55*a)+c*0.17*(0.35+0.65*b)+d*0.10*(0.3+0.7*c)+e*0.06*d; gl_FragColor=vec4(clamp(h*1.08,0.0,1.0),d,fbm(u+0.2,40.0),1.0); }`;
// the highest billow within REACH metres of every point: rays above it may take long steps
const REACH = 260, MAXF = (v) => `varying vec2 vUv; uniform sampler2D tH; void main(){ float m=0.0; for(int i=-10;i<=10;i++) m=max(m,texture2D(tH,vUv+vec2(${v ? '0.0,float(i)' : 'float(i),0.0'})*${(REACH / DECK / 10).toFixed(6)}).r); gl_FragColor=vec4(m,0.0,0.0,1.0); }`;
// light: walk from every point of the surface toward the sun; clouds are not stones, so light leaks through
const LIGHT = `varying vec2 vUv; uniform sampler2D tH, tX; uniform vec3 uS; uniform float uT, uP;
void main(){ vec4 t=texture2D(tH,vUv); float h=t.r*uT, e=1.0/1024.0; vec2 g=vec2(texture2D(tH,vUv+vec2(e,0.0)).r-texture2D(tH,vUv-vec2(e,0.0)).r,texture2D(tH,vUv+vec2(0.0,e)).r-texture2D(tH,vUv-vec2(0.0,e)).r)*uT/(2.0*e*uP);
  vec3 n=normalize(vec3(-g.x,1.0,-g.y)); vec2 s=uS.xz/uP; float od=0.0, d=12.0; for(int i=0;i<30;i++){ d*=1.17; float y=h+uS.y*d; od+=clamp((texture2D(tH,vUv+s*d).r*uT-y)/60.0,0.0,1.0)*d*0.17; if(y>uT) break; }
  float lit=exp(-od*0.0065)*smoothstep(-0.55,0.75,dot(n,uS)); float o=0.0; for(int i=0;i<8;i++){ float a=float(i)*0.7854; for(int j=1;j<4;j++){ float r=float(j*j)*55.0; o+=max(0.0,(texture2D(tH,vUv+vec2(cos(a),sin(a))*r/uP).r*uT-h)/r); } }
  gl_FragColor=vec4(t.r,lit,exp(-o*0.085)*(0.45+0.55*smoothstep(0.0,0.75,t.r)),texture2D(tX,vUv).r); }`;
// where clouds stand at all: large fields, smaller groups and streets between them
const FIELD = `${TILE} void main(){ vec2 u=vUv, w=vec2(fbm(u,5.0),fbm(u+0.43,5.0))-0.5; float a=fbm(u+w*0.10,6.0), b=fbm(u+w*0.06+0.3,15.0); gl_FragColor=vec4((a*0.56+b*0.44-0.5)*1.25+0.5,0.0,0.0,1.0); }`;
let field = null;
export function bakeField(renderer) {
  if (!field) { field = new THREE.WebGLRenderTarget(512, 512, { type: THREE.HalfFloatType, depthBuffer: false, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter, wrapS: THREE.RepeatWrapping, wrapT: THREE.RepeatWrapping }); const m = fsMaterial('precision highp float;\n' + FIELD, { uSeed: { value: 11 } }); blit(renderer, m, field); m.dispose(); }
  return field.texture;
}
let shape = null, peak = null, map = null, key = '';
export function bakeDeck(renderer, sun, thick) {
  const mk = (fine) => new THREE.WebGLRenderTarget(1024, 1024, { type: fine ? THREE.HalfFloatType : THREE.UnsignedByteType, depthBuffer: false, generateMipmaps: true, minFilter: THREE.LinearMipmapLinearFilter, magFilter: THREE.LinearFilter, wrapS: THREE.RepeatWrapping, wrapT: THREE.RepeatWrapping });
  if (!shape) { shape = mk(true); // 256 steps of height would leave contour lines in the light
    const m = fsMaterial('precision highp float;\n' + SHAPE, { uSeed: { value: 3 } }); blit(renderer, m, shape); m.dispose(); map = mk(gfx.q >= 2); const half = mk(); peak = mk(); for (const [v, from, to] of [[0, shape, half], [1, half, peak]]) { const f = fsMaterial('precision highp float;\n' + MAXF(v), { tH: { value: from.texture } }); blit(renderer, f, to); f.dispose(); } half.dispose(); }
  const k = [...sun.toArray().map((v) => v.toFixed(3)), thick].join(); if (k !== key) { key = k; const m = fsMaterial('precision highp float;\n' + LIGHT, { tH: { value: shape.texture }, tX: { value: peak.texture }, uS: { value: sun }, uT: { value: thick }, uP: { value: DECK } }); blit(renderer, m, map); m.dispose(); }
  return map.texture;
}

const VS = `varying vec3 vDir; void main(){ vec4 p=inverse(projectionMatrix)*vec4(position.xy,1.0,1.0); vDir=transpose(mat3(viewMatrix))*(p.xyz/p.w); gl_Position=vec4(position.xy,0.0,1.0); }`;
// Pass 1, at reduced resolution: colour (premultiplied) and cover in the first picture, distance in the second.
const FS = `precision highp float; varying vec3 vDir; uniform sampler2D tM; uniform vec3 uLit, uShade; layout(location=0) out vec4 o0; layout(location=1) out vec4 o1;
${ATMOS}${CLOUD_COV}
vec4 lump(vec2 q,float k,float t){ return textureLod(tM,(q+uWind*${DECK.toFixed(1)})/${DECK.toFixed(1)}*k,log2(max(t*k,1.0))); }
float H, y0, px;
// Far away the billows are flattened: their height is below a pixel there, and steps can be long.
// cloud surface over a place: r = how far p is below it (metres), g = sunlight there, b = openness, a = metres above the highest billow nearby
vec4 look(vec3 p,float t){ float cov=cloudCov(p.xz), y=p.y-y0;
#ifdef LOOSE
  if(cov<0.035) return vec4(-y-260.0,1.0,1.0,1e6);
  float gap=(1.0-cov)*0.96, lid=smoothstep(0.03,0.22,cov);
  vec4 m=lump(p.xz,1.0,t*px); { float x=clamp((m.a*0.86+0.20-gap)/(1.10-gap),0.0,1.0), c=(1.0-pow(1.0-x,1.9))*lid*H; if(y>c+40.0) return vec4(c-y-1000.0,1.0,1.0,y-c); }
#else
  float gap=(1.0-cov)*0.72, lid=smoothstep(0.02,0.35,cov), fl=0.88*smoothstep(7000.0,24000.0,t); vec4 m=lump(p.xz,1.0,t*px); m.ra=mix(m.ra,vec2(0.58),fl); float c=(0.20+0.85*max(m.a-gap,0.0)/(1.0-gap))*lid*H; if(y>c) return vec4(c-y-1000.0,1.0,1.0,y-c+4.0);
#endif
#ifdef DETAIL
  if(t<5200.0){ vec4 f=lump(p.xz+1700.0,4.7,t*px); float k=1.0-smoothstep(2400.0,5200.0,t); m.r+=(f.r-0.42)*0.17*k*(0.35+m.r); m.g*=1.0+(f.g-0.62)*0.40*k; }
#endif
#ifdef LOOSE
  // single clouds: only the highest billows stand where there is little cover. Billows on their sides come from the same map turned upright, read only near the rim.
  float x0=m.r*0.86-gap+0.10, hi=min((x0+0.35)/(1.10-gap),1.0); if(hi<=0.0) return vec4(-y-40.0,m.g,m.b,0.0);
  hi=(1.0-pow(1.0-hi,1.9))*lid*H; if(y>hi+60.0) return vec4(hi-y,m.g,m.b,0.0);
  float lo=clamp((x0-0.25)/(1.10-gap),0.0,1.0); lo=(1.0-pow(1.0-lo,1.9))*lid*H; if(y<lo-130.0) return vec4(lo-y,m.g,m.b,0.0);
  vec2 w=vec2(lump(vec2(p.x+p.z*0.37,y*1.15+900.0),2.3,t*px).r,lump(vec2(p.z-p.x*0.29,y*1.15+5100.0),2.3,t*px).r);
  float x=max(x0+(w.x+w.y-0.84)*0.30*smoothstep(0.0,160.0,y),0.0)/(1.10-gap), top=(1.0-pow(1.0-min(x,1.0),1.9))*lid;
#else
  float top=(0.15+0.85*max(m.r-gap,0.0)/(1.0-gap))*lid;
#endif
  return vec4(top*H-y,m.g,m.b,0.0); }
void main(){
  vec3 o=cameraPosition, d=normalize(vDir); y0=uCloudY.x; H=uCloudY.y-y0; float dy=abs(d.y)<1e-4?1e-4:d.y, a=(y0-o.y)/dy, b=(uCloudY.y-o.y)/dy, t=max(min(a,b),0.0), te=min(max(a,b),FAR);
#ifndef LOOSE
  if(o.y>uCloudY.y&&d.y<0.0){ float fl=0.88*smoothstep(7000.0,24000.0,t); t=(y0+H*mix(1.0,0.68,fl)-o.y)/dy; }
#endif
  o0=o1=vec4(0.0); if(te<=t) return; px=length(fwidth(d))*${(0.45 * 1024 / DECK).toFixed(5)}/sqrt(abs(d.y)+0.03);
  float A=0.0, tHit=-1.0, tp=t, flat_=max(length(d.xz),0.05), mu=max(dot(d,uSunDir),0.0), g=1.0-uHaze.z; vec3 C=vec3(0.0), edge=uSunCol*(pow(mu,6.0)*1.1+pow(mu,40.0)*2.4)*g; bool in_=false, last=false, fresh=false; float fp=-1.0, rim=0.0; float side=0.0, wall=0.0, bulge=0.5; int seen=0;
  // the last look is at the underside, so thin cloud is never stepped over
  for(int i=0;i<STEPS;i++){
    if(t>te){ if(in_||last) break; last=true; t=te-0.5; } if(A>0.97) break;
    vec3 p=o+d*t; vec4 m=look(p,t); float skin=14.0+t*0.0035, f=m.r+skin;
    if(f<=0.0&&!fresh){ in_=false; tp=t; fp=f; t+=m.a>5e5?430.0+t*0.035:m.a>0.0?max(min(${(REACH * 0.92).toFixed(1)}/flat_,d.y<0.0?m.a/-d.y+6.0:1e5),14.0+t*STEPK):max((-m.r-skin)*0.62/max(abs(d.y)*0.75+0.30,0.35),14.0+t*STEPK); continue; }
    fresh=false; // find the exact rim: halve the last step a few times, then straight to the crossing. Any rest would show as contour lines
    if(!in_){ in_=true; float lo=tp, hi=t, a0=fp, a1=f; for(int k=0;k<FIND;k++){ float q=0.5*(lo+hi), v=look(o+d*q,q).r+skin; if(v>0.0){ hi=q; a1=v; } else { lo=q; a0=v; } } rim=mix(lo,hi,clamp(a0/min(a0-a1,-0.001),0.0,1.0)); hi=rim+THICK*0.3; if(hi<t-1.0){ t=hi; fresh=true; continue; } }
    float dz=max(m.r,0.0), h=clamp((p.y-y0)/H,0.0,1.0), s=clamp((m.r+skin)/(skin+30.0+t*0.004),0.0,1.0); s*=s*smoothstep(0.0,0.05,(p.y-y0)/H+0.015)*smoothstep(14.0,150.0,t);
    float st=max(THICK+t*0.005,dz*0.30), e=1.0-exp(-s*st*0.040);
    // steep sides: the baked light changes there within a few metres, so they get billows and light of their own from the map turned upright
    if(seen<2&&t<9000.0){ wall=max(wall,smoothstep(1.3,3.6,f/max(t-rim,1.0))*smoothstep(9000.0,5000.0,t)); if(wall>0.0){ float y=p.y-y0; bulge=(lump(vec2(p.x+p.z*0.41,y*1.2+700.0),WALLK,t*px).r+lump(vec2(p.z-p.x*0.33,y*1.2+4300.0),WALLK,t*px).r)*0.5; } } seen++;
    m.b=mix(m.b,clamp((bulge-0.20)*2.1,0.0,1.25),wall);
#ifdef LOOSE
    if(seen<2) side=look(p+uSunDir*(70.0+t*0.006),t).r;
    float lit=mix(mix(m.g,1.0,0.35),0.35+1.05*clamp((bulge-0.16)*2.0,0.0,1.0),wall)*smoothstep(150.0,-90.0,side)*(0.55+0.45*h), seep=exp(-dz*0.0036)*(1.0-h)*0.16;
#else
    float lit=mix(m.g,m.g*0.35+0.15+0.95*clamp((bulge-0.16)*2.0,0.0,1.0),wall)*(0.30+0.70*exp(-dz*0.0062*(1.0-0.7*wall)))*(0.42+0.58*h)*(CREASE+(1.0-CREASE)*m.b), seep=exp(-dz*0.0042)*(1.0-h)*0.30;
#endif
    vec3 c=uShade*(0.38+0.62*m.b*mix(0.6,1.0,h))*1.15+uLit*(lit*LITK+seep); c+=edge*(1.0-min(dz/110.0,1.0))*(0.25+0.75*m.g);
    if(tHit<0.0&&e>0.02) tHit=t; C+=(1.0-A)*e*c; A+=(1.0-A)*e; t+=st; tp=t;
  }
#ifndef LOOSE
  if(A<0.9&&t<te&&d.y<0.0){ // out of steps just above a distant deck: take the surface to be here
    vec3 p=o+d*t; vec4 m=lump(p.xz,1.0,t*px); float k=smoothstep(0.02,0.35,cloudCov(p.xz)), h=clamp((p.y-y0)/H,0.0,1.0); vec3 c=uShade*(0.38+0.62*m.b)*1.15+uLit*m.g*(0.42+0.58*h)*LITK+edge*(0.25+0.75*m.g); if(tHit<0.0) tHit=t; C+=(1.0-A)*k*c; A+=(1.0-A)*k; }
#endif
  if(A<0.012) return; C/=A; A=smoothstep(0.012,0.93,A); if(tHit<0.0) tHit=t;
  vec4 ae=aerial(o+d*tHit,o); float far=smoothstep(9000.0,64000.0,tHit); C=mix(C*ae.a+ae.rgb,skyLut(vec3(d.x,max(d.y,0.012),d.z)),far); A*=1.0-far*step(0.0,d.y);
  o0=vec4(C*A,A); o1=vec4(tHit*0.1*A,A,0.0,1.0);
}`;
// the rims are softened at the low resolution, which hides its coarse grid
const SOFT = `varying vec2 vUv; uniform sampler2D tC; uniform vec2 uTexel; void main(){ vec2 k=uTexel; gl_FragColor=texture2D(tC,vUv)*0.36+0.16*(texture2D(tC,vUv+vec2(k.x,k.y*0.4))+texture2D(tC,vUv+vec2(-k.x*0.4,k.y))+texture2D(tC,vUv-vec2(k.x,k.y*0.4))+texture2D(tC,vUv+vec2(k.x*0.4,-k.y))); }`;
// Solid cloud is drawn before everything else, so that land and sea behind it cost nothing; thin cloud after everything.
// Pass 2, inside the normal picture: lays the clouds over the scene and gives every cloud pixel its depth, so that jets and mountains sort correctly and stay sharp.
// The clouds are not traced in every picture: in between, the last ones are looked up where they appear from the new place and direction.
const LAY_VS = `varying vec3 vDir; varying vec4 vU; uniform mat4 uVP0; void main(){ vec4 p=inverse(projectionMatrix)*vec4(position.xy,1.0,1.0); vDir=transpose(mat3(viewMatrix))*(p.xyz/p.w); vU=uVP0*vec4(vDir,0.0); gl_Position=vec4(position.xy,0.0,1.0); }`;
const LAY = `precision highp float; varying vec3 vDir; varying vec4 vU; uniform sampler2D tC, tD; uniform mat4 uVP; uniform vec4 uShift; uniform float uOld;
void main(){ float l=1.0/length(vDir); vec2 u=vU.xy/vU.w*0.5+0.5, q=texture2D(tD,u).rg; float t=q.r*10.0/max(q.g,0.004);
  if(uOld>0.5&&q.g>0.03){ vec4 s=vU*(l*t)+uShift; u=s.xy/s.w*0.5+0.5; }
#ifdef THIN
  if(uOld<0.5&&q.g>=0.985) discard;
#endif
  vec4 c=texture2D(tC,u);
#ifdef SOLID
  if(c.a<0.985) discard;
#else
  if(c.a<0.008) discard;
#endif
  if(t<1.0) t=60000.0; vec4 p=uVP*vec4(cameraPosition+vDir*(l*t),1.0); gl_FragDepth=clamp(p.z/p.w*0.5+0.5,0.0,0.9999999);
  gl_FragColor=vec4(c.rgb/c.a,c.a);
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;

export class Deck {
  constructor(renderer, tod, sun, at) {
    const q = gfx.q, loose = at.cover < 0.8 && q >= 1, geo = (this.geo = new THREE.BufferGeometry()); geo.setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 3, -1, 0, -1, 3, 0], 3));
    this.scale = q >= 2 ? 0.66 : (q >= 1 ? 0.38 : 0.32) * (loose ? 0.88 : 1); this.scene = new THREE.Scene(); this.buf = new THREE.Vector2();
    const trace = (this.trace = new THREE.ShaderMaterial({ glslVersion: THREE.GLSL3, vertexShader: VS, fragmentShader: FS, depthTest: false, depthWrite: false, toneMapped: false, blending: THREE.NoBlending, uniforms: { ...atmosU, ...cloudU, tM: { value: bakeDeck(renderer, sun, at.thick) }, uLit: { value: new THREE.Color(tod.puff[0]) }, uShade: { value: new THREE.Color(tod.puff[1]) } },
      defines: { FAR: loose && q < 2 ? '36000.0' : '90000.0', STEPS: q >= 2 ? 80 : (q >= 1 ? 34 : 20) - (loose ? (q >= 1 ? 4 : 0) : 0), FIND: q >= 2 ? 5 : 4, THICK: q >= 2 ? '16.0' : '26.0', STEPK: q >= 2 ? '0.006' : '0.012', LITK: loose ? '0.86' : (1.12 - 0.42 * Math.min(1, Math.max(0, tod.dir[1] - 0.15) * 2)).toFixed(3), // a high sun lights every top fully: less of it keeps their shape visible
        WALLK: '4.3', CREASE: (1 - 0.62 * Math.min(1, Math.max(0, tod.dir[1] - 0.1) * 2)).toFixed(3), ...(q >= 1 ? { DETAIL: '' } : {}), ...(loose ? { LOOSE: '' } : {}) } }));
    const tri = new THREE.Mesh(geo, trace); tri.frustumCulled = false; this.scene.add(tri);
    this.rt = new THREE.WebGLRenderTarget(8, 8, { count: 2, type: THREE.HalfFloatType, depthBuffer: false, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter });
    const U = (this.layU = { tD: { value: this.rt.textures[1] }, uVP: { value: new THREE.Matrix4() }, uVP0: { value: new THREE.Matrix4() }, uShift: { value: new THREE.Vector4() }, uOld: { value: 0 } }); this.eye = new THREE.PerspectiveCamera(); this.every = q >= 2 ? 2 : q >= 1 ? 3 : 4; this.most = q >= 2 ? 420000 : q >= 1 ? 62000 : 30000; /* points traced at the most */ this.age = 99; this.fov = 0;
    this.rb = new THREE.WebGLRenderTarget(8, 8, { type: THREE.HalfFloatType, depthBuffer: false, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter }); this.soft = fsMaterial(SOFT, { tC: { value: this.rt.textures[0] }, uTexel: { value: new THREE.Vector2() } }); this.mesh = new THREE.Group(); this.lay = []; const half = (this.half = new THREE.BufferGeometry()); half.setAttribute('position', new THREE.Float32BufferAttribute([-1, -1, 0, 3, -1, 0, -1, 3, 0, 0, 0, 0], 3)); half.setIndex([0, 1, 2, 0, 2, 3]);
    for (const solid of q < 1 && at.cover < 0.8 ? [false] : [true, false]) { // single clouds at Low: one layer for both, they hide little of the land
      const m = new THREE.ShaderMaterial({ vertexShader: LAY_VS, fragmentShader: LAY, transparent: !solid, depthWrite: solid, fog: false, uniforms: { ...U, tC: { value: (solid ? this.rt.textures[0] : this.rb.texture) } }, defines: solid ? { SOLID: '' } : q < 1 && at.cover < 0.8 ? {} : { THIN: '' } }), o = new THREE.Mesh(half, m); o.frustumCulled = false; o.renderOrder = solid ? -20 : 2; this.lay.push(m); this.mesh.add(o);
      o.onBeforeRender = (r, sc, cam) => { U.uVP.value.multiplyMatrices(cam.projectionMatrix, cam.matrixWorldInverse); m.uniformsNeedUpdate = true; };
    }
  }
  // the layer lies above or below the horizon line; a rectangle along that line covers just that part of the screen
  fit(cam) {
    const a = this.half.attributes.position, y = cam.position.y, e = cam.matrixWorldInverse.elements, P = cam.projectionMatrix.elements, [y0, y1] = cloudU.uCloudY.value.toArray(), side = y > y1 ? -1 : y < y0 ? 1 : 0, full = [-1, -1, 3, -1, -1, 3, -1, -1]; let c = full;
    if (side) { // "up" in camera space; a direction (x/P0, y/P5, -1) is level where its product with up is zero
      const ux = e[4] / P[0], uy = e[5] / P[5], uz = -e[6], l = Math.hypot(ux, uy);
      if (l > 1e-4) { const nx = (ux / l) * side, ny = (uy / l) * side, d = (-uz / l) * side - 0.03, x = nx * d, z = ny * d, t = 4; if (d > -2) c = [x - ny * t, z + nx * t, x + ny * t, z - nx * t, x + ny * t + nx * t * 2, z - nx * t + ny * t * 2, x - ny * t + nx * t * 2, z + nx * t + ny * t * 2]; }
    }
    for (let i = 0; i < 4; i++) a.setXY(i, c[i * 2], c[i * 2 + 1]); a.needsUpdate = true;
  }
  render(r, cam) { // before the picture itself
    const e = this.eye, U = this.layU, M = 1.07; r.getDrawingBufferSize(this.buf); cam.updateMatrixWorld(); this.fit(cam);
    const k = Math.max(0.22, Math.min(this.scale, Math.sqrt(this.most / (this.buf.x * this.buf.y)))) * M, w = Math.max(8, Math.round(this.buf.x * k)), h = Math.max(8, Math.round(this.buf.y * k)), size = w !== this.rt.width || h !== this.rt.height, turn = 2 * Math.acos(Math.min(1, Math.abs(e.quaternion.dot(cam.quaternion))));
    const old = ++this.age < this.every && !size && turn < 0.075 && e.position.distanceToSquared(cam.position) < 3600 && Math.abs(cam.fov - this.fov) < 1.5; U.uOld.value = old ? 1 : 0; if (old) { U.uShift.value.set(cam.position.x, cam.position.y, cam.position.z, 1).applyMatrix4(U.uVP0.value); return; }
    if (size) { this.rt.setSize(w, h); this.rb.setSize(w, h); this.soft.uniforms.uTexel.value.set(1 / w, 1 / h); }
    // traced a little wider than the picture, so that a turn finds clouds beyond its edge
    this.age = 0; this.fov = cam.fov; e.position.copy(cam.position); e.quaternion.copy(cam.quaternion); e.projectionMatrix.copy(cam.projectionMatrix); e.projectionMatrix.elements[0] /= M; e.projectionMatrix.elements[5] /= M; e.projectionMatrixInverse.copy(e.projectionMatrix).invert(); e.updateMatrixWorld(); U.uVP0.value.multiplyMatrices(e.projectionMatrix, e.matrixWorldInverse);
    const prev = r.getRenderTarget(), ac = r.autoClear; r.autoClear = false; r.setRenderTarget(this.rt); r.render(this.scene, e); blit(r, this.soft, this.rb); r.setRenderTarget(prev); r.autoClear = ac;
  }
  dispose() { this.rt.dispose(); this.rb.dispose(); this.soft.dispose(); this.trace.dispose(); this.half.dispose(); for (const m of this.lay) m.dispose(); this.geo.dispose(); }
}
