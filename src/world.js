// Procedural terrain, sky, clouds and lighting.
import * as THREE from 'three';
import { canyonCenter, volcano, gorgeDepth, CRATER } from './volcano.js';
import { cloudU, CLOUD_COV, setDeck, Deck, bakeField } from './clouds.js';
import { WATER_FS, WATER_VS } from './water.js';
import { gfx, TIMES, ATMOS, atmosU, setAtmosphere, patchAtmos, bakeTexture, fsMaterial, blit } from './gfx.js';

function hash(ix, iz, seed) {
  let h = Math.imul(ix, 374761393) + Math.imul(iz, 668265263) + Math.imul(seed, 1442695041);
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  return ((h ^ (h >>> 16)) >>> 0) / 4294967295;
}
function vnoise(x, z, seed) {
  const ix = Math.floor(x), iz = Math.floor(z);
  const fx = x - ix, fz = z - iz;
  const ux = fx * fx * (3 - 2 * fx), uz = fz * fz * (3 - 2 * fz);
  const a = hash(ix, iz, seed), b = hash(ix + 1, iz, seed), c = hash(ix, iz + 1, seed), d = hash(ix + 1, iz + 1, seed);
  return a + (b - a) * ux + (c - a) * uz + (a - b - c + d) * ux * uz;
}
function fbm(x, z, seed, oct = 5) {
  let s = 0, a = 0.5, f = 1, n = 0;
  for (let i = 0; i < oct; i++) { s += a * vnoise(x * f, z * f, seed + i * 17); n += a; a *= 0.5; f *= 2.03; }
  return s / n;
}
const sstep = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
const lerp = (a, b, t) => a + (b - a) * t;
// height on a grid at cell coordinates fx, fz: the same two triangles per cell that are drawn
function grid(H, nx, nz, fx, fz) {
  const i = Math.min(nx - 1, Math.floor(fx)), j = Math.min(nz - 1, Math.floor(fz)), u = fx - i, v = fz - j, k = j * (nx + 1) + i, b = H[k + 1], c = H[k + nx + 1];
  if (u + v < 1) return H[k] + (b - H[k]) * u + (c - H[k]) * v;
  const d = H[k + nx + 2]; return d + (c - d) * (1 - u) + (b - d) * (1 - v);
}

export { canyonCenter };

export const MAPS = {
  islands: {
    name: 'Coral Archipelago', sizeX: 36000, sizeZ: 36000, nx: 280, nz: 280, water: true, base: -40, baseColor: 0x1d5f8a,
    height(x, z, seed) {
      let h = (fbm(x / 9000, z / 9000, seed, 5) - 0.5) * 3000;
      h += (fbm(x / 1500, z / 1500, seed + 99, 3) - 0.5) * 160;
      if (h > 0) h = h * 0.75 + Math.pow(h / 600, 2) * 260;
      return h < 0 ? Math.max(-40, h * 0.3) : h;
    },
    color(h, slope, c) {
      if (h < 2) c.setHex(0x1d5f8a);
      else if (h < 22) c.setHex(0xd9c890);
      else if (slope > 0.75 || h > 900) c.setHex(0x7c7a72);
      else c.setHex(0x4f8a45).lerp(TMP.setHex(0x2f6336), sstep(100, 600, h));
    },
  },
  desert: {
    name: 'Red Mesa Desert', sizeX: 36000, sizeZ: 36000, nx: 280, nz: 280, water: false, base: 80, baseColor: 0xc79a5e,
    height(x, z, seed) {
      const n = fbm(x / 8000, z / 8000, seed, 5);
      let h = 80 + n * 380 + (fbm(x / 900, z / 900, seed + 5, 2) - 0.5) * 50;
      const m = fbm(x / 5200, z / 5200, seed + 31, 3);
      h += sstep(0.56, 0.61, m) * (380 + 200 * n);
      return h;
    },
    color(h, slope, c) {
      if (slope > 0.9) c.setHex(0x8f4f30);
      else c.setHex(0xd2a765).lerp(TMP.setHex(0xb5673a), sstep(260, 700, h));
      if (h > 760) c.lerp(TMP.setHex(0xc98a55), 0.6);
    },
  },
  mountains: {
    name: 'Frostfang Range', sizeX: 36000, sizeZ: 36000, nx: 280, nz: 280, water: false, base: 150, baseColor: 0x4c5f4f,
    height(x, z, seed) {
      const n = fbm(x / 7000, z / 7000, seed, 5);
      const r = 1 - Math.abs(2 * fbm(x / 5200, z / 5200, seed + 7, 4) - 1);
      const h = 150 + n * 500 + r * r * 2100 * sstep(0.25, 0.7, n), k = sstep(560, 1350, h); if (k <= 0) return h;
      const d = Math.abs(2 * fbm(x / 1750, z / 1750, seed + 13, 3) - 1) * 2.7, e = Math.max(0, 1.1 - Math.sqrt(d * d + 0.015)); return h + k * (e * e - 0.34) * 560; // crests and gullies high up, the valleys stay as they are
    },
    color(h, slope, c) {
      if (h > 1250 && slope < 1.3) c.setHex(0xf2f5f8);
      else if (slope > 0.8 || h > 1000) c.setHex(0x5f6468);
      else c.setHex(0x3f5f42).lerp(TMP.setHex(0x6d7a66), sstep(300, 1000, h));
    },
  },
  canyon: {
    name: 'Serpent Gorge', sizeX: 24000, sizeZ: 38000, nx: 240, nz: 380, water: false, base: 950, baseColor: 0xa9643c,
    height(x, z, seed) {
      const plateau = 950 + (fbm(x / 3000, z / 3000, seed, 4) - 0.5) * 320, peak = volcano(x, z, plateau), ground = peak === null ? plateau : peak;
      const d = Math.abs(x - canyonCenter(z));
      const wall = sstep(150, 560, d + (fbm(x / 500, z / 500, seed + 3, 2) - 0.5) * 160);
      const floor = 60 + sstep(0, 150, d) * 40;
      return lerp(ground, floor, (1 - wall) * gorgeDepth(x, z));
    },
    outer(x, z, seed) { return 950 + (fbm(x / 3000, z / 3000, seed, 4) - 0.5) * 320 + sstep(0.55, 0.62, fbm(x / 5200, z / 5200, seed + 31, 3)) * 240; }, // beyond the detailed map: plateau and mesas, no gorge
    color(h, slope, c, x, z) {
      if (h < 75) c.setHex(0x3d7f8f);
      else if (h < 110) c.setHex(0x8a9a5a);
      else {
        const band = Math.floor(h / 70) % 3;
        c.setHex(band === 0 ? 0xb5623a : band === 1 ? 0xc8804c : 0x9c4f30);
        if (slope < 0.25 && h > 800) c.setHex(0xc9935d);
      }
      const r = Math.hypot(x - CRATER.x, z - CRATER.z); if (r < CRATER.outR) c.lerp(TMP.setHex(slope > 0.9 ? 0x2b2626 : 0x3a3230), sstep(CRATER.outR, CRATER.outR - 900, r));
    },
  },
};
const TMP = new THREE.Color();
const TREE_M = new THREE.Matrix4(), TREE_C = new THREE.Color();

export { TIMES };

// ground palettes: low, midA, midB, rock, rockB, high  +  shaping: low top/soft, high start/soft, slope from/to, strata strength/height
const GROUND_LOOK = {
  islands: { c: [0xd2bf90, 0x76834f, 0x2f4a2f, 0x7b766c, 0x575248, 0x8d897e], h: [13, 9, 900, 200], s: [0.10, 0.26, 0.15, 90], tree: 'broad' },
  desert: { c: [0xdcbc82, 0xd0a066, 0xad7244, 0xa35a3a, 0xc07c54, 0xc98d5c], h: [150, 60, 900, 200], s: [0.10, 0.24, 0.85, 62], tree: 'scrub' },
  mountains: { c: [0x6a734e, 0x5a6c46, 0x25402e, 0x666a6e, 0x44474c, 0xeef3f9], h: [190, 70, 1120, 170], s: [0.16, 0.36, 0.25, 120], tree: 'pine' },
  canyon: { c: [0x7f8c55, 0xc48f5e, 0xa5653f, 0xa85c3a, 0xc4845a, 0xc2925f], h: [104, 14, 2400, 100], s: [0.08, 0.22, 0.72, 74], tree: 'scrub' },
};
const TERRAIN_FS = `
uniform sampler2D uGround, uRock; uniform vec3 uC[6]; uniform vec4 uHgt, uSlp;
varying vec3 vWN, vN1; varying vec3 vOcc;
#ifdef VOLCANO
varying float vVol;
#endif
vec3 tN; float tRough, tSun;
#ifdef NIGHT
uniform sampler2D uTown; uniform vec2 uTownH; vec3 tLamps;
#endif
vec3 terrain(){
  vec3 P=vWPos, N=normalize(vWN); float dist=length(P-cameraPosition), near=1.0-smoothstep(120.0,900.0,dist), mid=1.0-smoothstep(1800.0,7000.0,dist);
  vec3 n1=vN1; vec4 n2=texture2D(uNoise,P.xz/760.0+0.37);
  vec2 q=P.xz;
#ifdef POM
  if(dist<260.0){ // parallax occlusion: step through the height map along the view ray
    vec3 V=normalize(cameraPosition-P); vec2 st=V.xz/max(V.y,0.25)*0.55*(1.0-smoothstep(140.0,260.0,dist)); float lay=0.0, hh=1.0-texture2D(uGround,q/13.0).b;
    for(int i=0;i<10;i++){ if(lay>=hh) break; lay+=0.1; q-=st*0.1; hh=1.0-textureLod(uGround,q/13.0,0.0).b; }
  }
#endif
  float slope=1.0-N.y, m=clamp((n1.r-0.5)*2.6+(n2.g-0.5)*1.6+0.5,0.0,1.0);
#ifdef MAPS
  vec4 g2=texture2D(uGround,mat2(0.80,0.60,-0.60,0.80)*P.xz/171.0+n2.rg*0.35);
  vec2 side=mix(abs(N.x)>abs(N.z)?P.zy:P.xy,P.xz,step(slope,0.32)); vec4 r2=texture2D(uRock,side/420.0);
  #ifdef FINE // close-range layers
  vec4 g1=texture2D(uGround,q/13.0), r1=texture2D(uRock,side/64.0);
  #else
  vec4 g1=g2, r1=r2; near=0.0;
  #endif
#else
  vec4 g1=vec4(0.5), g2=vec4(0.5), r1=vec4(0.5), r2=vec4(0.5);
#endif
  float hN=P.y+(n2.b-0.5)*uHgt.y*3.0+(n1.g-0.5)*uHgt.w*1.6;
  float rock=smoothstep(uSlp.x,uSlp.y,slope+(n2.r-0.5)*0.16+(r2.b-0.5)*0.10);
  float low=1.0-smoothstep(uHgt.x-uHgt.y,uHgt.x+uHgt.y,P.y+(n2.b-0.5)*uHgt.y*2.0), high=smoothstep(uHgt.z,uHgt.z+uHgt.w,hN)*(1.0-smoothstep(SNOW,SNOW+0.13,slope+(r2.b-0.5)*0.13+(n2.r-0.5)*0.20+(g2.b-0.5)*0.10));
  float by=(P.y+(n2.r-0.5)*34.0+(n1.b-0.5)*60.0)/uSlp.w*6.2831853, band=smoothstep(0.1,0.9,0.5+0.27*sin(by)+0.15*sin(by*2.7+1.3)+0.12*sin(by*5.3+n2.g*4.0)); // uneven sediment layers
  vec3 gc=mix(uC[1],uC[2],smoothstep(0.35,0.7,m)); gc*=0.72+0.56*mix(g2.b,g1.b,near*0.6); gc=mix(gc,uC[0]*(0.86+0.26*g1.b),low);
#ifdef ALPINE
  gc=mix(gc,mix(vec3(0.115,0.108,0.094),vec3(0.17,0.165,0.155),g2.b)*(0.8+0.5*n2.g),smoothstep(620.0,1050.0,hN)); // scree above the tree line
#endif
  vec3 rc=mix(uC[3],uC[4],mix(n2.b,band,uSlp.z)); rc*=0.55+0.85*mix(r2.b,r1.b,0.5*mid);
  vec3 c=mix(gc,rc,rock); c=mix(c,uC[5]*(0.93+0.1*g2.b),high);
  c*=0.88+0.26*n1.g;
#ifdef VOLCANO
  { float l=dot(c,vec3(0.3,0.5,0.2)); vec3 b=mix(vec3(0.105,0.095,0.095),vec3(0.20,0.10,0.07),smoothstep(0.52,0.78,n2.g+(r2.b-0.5)*0.4)*0.6)*(0.45+2.1*l); // basalt with rusty streaks
    b=mix(b,vec3(0.16,0.15,0.145)*(0.8+0.5*g2.b),(1.0-rock)*0.55); c=mix(c,b,vVol); }
#endif
#ifdef MAPS
  vec2 gn=(g1.rg-0.5)*1.5*near+(g2.rg-0.5)*0.75*mid, rn=((r1.rg-0.5)*0.95*mid+(r2.rg-0.5)*1.35)*(1.0-high*0.7);
  vec2 bn=mix(gn*(1.0-high*0.6),rn,rock);
  vec3 up=abs(N.y)>0.68?vec3(bn.x,0.0,bn.y):(abs(N.x)>abs(N.z)?vec3(0.0,bn.y,bn.x):vec3(bn.x,bn.y,0.0));
  tN=normalize(N+up);
#else
  tN=N;
#endif
#ifdef NIGHT
  { float reg=smoothstep(0.50,0.64,n1.g+(n2.r-0.5)*0.12)*(1.0-smoothstep(0.045,0.11,slope))*smoothstep(uTownH.x,uTownH.x+14.0,P.y)*(1.0-smoothstep(uTownH.y,uTownH.y+120.0,P.y)); tLamps=reg>0.0?texture2D(uTown,P.xz/1900.0).rgb*reg*5.5:vec3(0.0); }
#endif
  tRough=mix(mix(0.95,0.8,rock),0.55,high);
  return c;
}`;

function treeGeometry(kind, fine, far = false) { // far: one rough body, a few triangles
  const parts = [], P = [], C = [];
  const put = (g, col, base) => { const n = g.index ? g.toNonIndexed() : g, p = n.attributes.position; for (let i = 0; i < p.count; i++) { P.push(p.getX(i), p.getY(i), p.getZ(i)); const k = base + (1 - base) * Math.min(1, Math.max(0, p.getY(i) / 16)); C.push(col[0] * k, col[1] * k, col[2] * k); } };
  const cone = (r, h, y, seg) => new THREE.ConeGeometry(r, h, seg, 1, true).translate(0, y + h / 2, 0);
  if (far) { if (kind === 'pine') put(cone(4.4, 15.5, 1.5, 5), [0.082, 0.185, 0.095], 0.35); else if (kind === 'broad') { const g = new THREE.OctahedronGeometry(5.6, 0); g.scale(1.1, 0.92, 1); put(g.translate(0.4, 7.6, 0), [0.07, 0.125, 0.042], 0.22); } else { const g = new THREE.OctahedronGeometry(2.7, 0); g.scale(1.2, 0.8, 1); g.translate(0, 1.6, 0); put(g, [0.24, 0.23, 0.09], 0.5); } }
  else if (kind === 'pine') { put(cone(4.6, 10, 1.5, 6), [0.075, 0.17, 0.09], 0.35); put(cone(3.3, 10, 7.5, 6), [0.09, 0.20, 0.10], 0.35); }
  else if (kind === 'broad') { for (const [x, y, z, r, k] of [[0, 9.5, 0, 4.6, 1], [3.1, 7, 1.4, 3.4, 0.86], [-2.4, 7.4, -1.2, 3.6, 0.78]]) { // clumped, uneven crown
      const g = new THREE.IcosahedronGeometry(r, fine ? 1 : 0), q = g.attributes.position; for (let i = 0; i < q.count; i++) { const n = 0.78 + 0.44 * hash(Math.round(q.getX(i) * 40), Math.round(q.getY(i) * 40 + q.getZ(i) * 900), 3); q.setXYZ(i, q.getX(i) * n, q.getY(i) * n * 0.85, q.getZ(i) * n); }
      put(g.translate(x, y, z), [0.075 * k, 0.135 * k, 0.045 * k], 0.22);
    } put(new THREE.ConeGeometry(0.9, 7, 4, 1, true).translate(0, 3.2, 0), [0.12, 0.08, 0.05], 0.7); }
  else { const g = new THREE.IcosahedronGeometry(2.6, 0); g.scale(1.2, 0.8, 1); g.translate(0, 1.6, 0); put(g, [0.24, 0.23, 0.09], 0.5); }
  void parts;
  const geo = new THREE.BufferGeometry();
  geo.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); geo.setAttribute('color', new THREE.Float32BufferAttribute(C, 3));
  geo.computeVertexNormals();
  return geo;
}

// fine mesh where the player can be, coarse out to the horizon
function seaGrid(ex, ez, n) {
  const cut = (e) => { const c = [-e]; if (e > 60000) c.push(-e / 2, -60000); for (let v = -Math.min(e, 42000); v <= Math.min(e, 42000) + 1; v += Math.min(e, 42000) / n) c.push(v); if (e > 60000) c.push(60000, e / 2); c.push(e); return [...new Set(c.map(Math.round))].sort((a, b) => a - b); };
  const X = cut(ex), Z = cut(ez), P = [], I = []; for (const z of Z) for (const x of X) P.push(x, 0, z); const w = X.length; for (let j = 0; j < Z.length - 1; j++) for (let i = 0; i < w - 1; i++) { const a = j * w + i; I.push(a, a + w, a + 1, a + 1, a + w, a + w + 1); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setIndex(I); return g;
}

export class World {
  constructor(scene, mapId = 'islands', tod = 'day', seed = 7, quality = 1, renderer = null, sky = null) {
    this.scene = scene; this.renderer = renderer;
    this.map = MAPS[mapId] || MAPS.islands;
    this.mapId = MAPS[mapId] ? mapId : 'islands';
    this.seed = seed;
    this.todId = TIMES[tod] ? tod : 'day'; this.tod = TIMES[this.todId];
    this.group = new THREE.Group();
    scene.add(this.group);
    setAtmosphere(renderer, this.tod, this.map.baseColor);
    cloudU.uNoise.value = bakeTexture(renderer, 'noise'); cloudU.uCov.value = bakeField(renderer);
    this.deckAt = setDeck(sky, this.map.base); this.deckMist = new THREE.Color(this.tod.puff[1]).multiplyScalar(0.85).add(new THREE.Color(this.tod.puff[0]).multiplyScalar(0.42));
    this.sunDir = new THREE.Vector3(...this.tod.dir);
    this.buildTerrain(quality);
    this.buildSky(quality);
    if (gfx.leaf) this.buildTrees(quality);
  }

  buildTerrain(quality) {
    const m = this.map;
    const div = quality >= 1 ? 1 : 2, F = div === 1 ? 4 : 2;
    const nx = (this.nx = Math.round(m.nx / div)), nz = (this.nz = Math.round(m.nz / div));
    const sx = m.sizeX, sz = m.sizeZ;
    this.cx = sx / nx; this.cz = sz / nz;
    // The world is about twice as wide as the detailed map: a coarse grid covers all of it, its cells F detailed cells wide, so the two share their border.
    const Nx = nx / F, Nz = nz / F, O = (this.outer = { cx: this.cx * F, cz: this.cz * F, px: Nx >> 1, pz: Nz >> 1 }); O.nx = Nx + 2 * O.px; O.nz = Nz + 2 * O.pz; O.x0 = -sx / 2 - O.px * O.cx; O.z0 = -sz / 2 - O.pz * O.cz;
    const land = m.outer || m.height; O.H = new Float32Array((O.nx + 1) * (O.nz + 1));
    for (let j = 0, k = 0; j <= O.nz; j++) for (let i = 0; i <= O.nx; i++, k++) O.H[k] = lerp(m.base, land(O.x0 + i * O.cx, O.z0 + j * O.cz, this.seed), sstep(0, 6, Math.min(i, O.nx - i, j, O.nz - j)));
    this.zone = [-O.x0 - 1500, -O.z0 - 1500]; // half size of the combat zone
    const band = m.outer ? 0.07 * nx : 2 * F; // the detailed land fades into the coarse grid along its border, so there is no gap
    const W = nx + 1, count = W * (nz + 1);
    const H = (this.heights = new Float32Array(count));
    const pos = new Float32Array(count * 3), col = new Float32Array(count * 3), occ = new Float32Array(count * 2);
    for (let j = 0; j <= nz; j++) {
      for (let i = 0; i <= nx; i++) {
        const x = -sx / 2 + i * this.cx, z = -sz / 2 + j * this.cz;
        let h = m.height(x, z, this.seed); const e = Math.min(i, nx - i, j, nz - j);
        if (e < band) h = lerp(grid(O.H, O.nx, O.nz, (x - O.x0) / O.cx, (z - O.z0) / O.cz), h, sstep(0, band, e));
        const k = j * W + i;
        H[k] = h; pos[k * 3] = x; pos[k * 3 + 1] = h; pos[k * 3 + 2] = z;
      }
    }
    // baked light: sun shadows cast by the mountains (with a soft edge) and valley ambient occlusion
    const S = this.sunDir, sh = Math.hypot(S.x, S.z) || 1e-3, dx = S.x / sh, dz = S.z / sh, tan = S.y / sh;
    const dirs = []; for (let a = 0; a < 8; a++) dirs.push([Math.cos(a * Math.PI / 4), Math.sin(a * Math.PI / 4)]);
    const c = new THREE.Color(), light = [1, 1];
    const shade = (x, z, h) => {
      let sun = 1, ao = 1;
      if (gfx.shadow) for (let d = this.cx * 1.2; d < 9000 && sun > 0; d *= 1.2) {
        const y = h + 3 + tan * d; if (y > 3000) break;
        sun = Math.min(sun, 0.5 + (y - this.heightAt(x + dx * d, z + dz * d)) / (d * 0.07 + 12));
      }
      if (gfx.ao) { let o = 0; for (const [ax, az] of dirs) { let t = 0; for (const d of [140, 330, 720, 1500]) { const r = (this.heightAt(x + ax * d, z + az * d) - h) / d; if (r > t) t = r; } o += t / Math.sqrt(1 + t * t); } ao = Math.pow(1 - o / 8, 1.5); }
      light[0] = Math.max(0, Math.min(1, sun)); light[1] = ao; return light;
    };
    for (let j = 0; j <= nz; j++) {
      for (let i = 0; i <= nx; i++) {
        const k = j * W + i, x = pos[k * 3], z = pos[k * 3 + 2], h = H[k];
        occ.set(shade(x, z, h), k * 2);
        const hl = H[j * W + Math.max(0, i - 1)], hr = H[j * W + Math.min(nx, i + 1)];
        const hu = H[Math.max(0, j - 1) * W + i], hd = H[Math.min(nz, j + 1) * W + i];
        m.color(h, Math.hypot((hr - hl) / (2 * this.cx), (hd - hu) / (2 * this.cz)), c, x, z);
        const v = 0.92 + 0.14 * hash(i, j, 3);
        col[k * 3] = c.r * v; col[k * 3 + 1] = c.g * v; col[k * 3 + 2] = c.b * v;
      }
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
    geo.setAttribute('aOcc', new THREE.BufferAttribute(occ, 2));
    const idx = new Uint32Array(nx * nz * 6); let p = 0;
    for (let j = 0; j < nz; j++) for (let i = 0; i < nx; i++) { const a = j * W + i; idx.set([a, a + W, a + 1, a + 1, a + W, a + W + 1], p); p += 6; }
    geo.setIndex(new THREE.BufferAttribute(idx, 1)); geo.computeVertexNormals(); geo.setIndex(null);
    // slopes of the coarse grid, used on both sides of the seam so that the light does not change there
    const C = (x, z) => grid(O.H, O.nx, O.nz, Math.min(O.nx - 1e-3, Math.max(0, (x - O.x0) / O.cx)), Math.min(O.nz - 1e-3, Math.max(0, (z - O.z0) / O.cz)));
    const normal = (a, k, x, z) => { const gx = (C(x - O.cx, z) - C(x + O.cx, z)) / (2 * O.cx), gz = (C(x, z - O.cz) - C(x, z + O.cz)) / (2 * O.cz), l = 1 / Math.hypot(gx, 1, gz); a[k * 3] = gx * l; a[k * 3 + 1] = l; a[k * 3 + 2] = gz * l; };
    const nA = geo.attributes.normal.array; for (let j = 0; j <= nz; j++) for (let i = 0; i <= nx; i += j % nz ? nx : 1) { const k = j * W + i; normal(nA, k, pos[k * 3], pos[k * 3 + 2]); }
    const OW = O.nx + 1, oc = OW * (O.nz + 1), oP = new Float32Array(oc * 3), oN = new Float32Array(oc * 3), oC = new Float32Array(oc * 3), oO = new Float32Array(oc * 2);
    const hole = (i, j) => i >= O.px && i < O.px + Nx && j >= O.pz && j < O.pz + Nz;
    for (let j = 0, k = 0; j <= O.nz; j++) for (let i = 0; i <= O.nx; i++, k++) {
      const x = O.x0 + i * O.cx, z = O.z0 + j * O.cz, h = O.H[k]; oP.set([x, h, z], k * 3);
      if (i > O.px && i < O.px + Nx && j > O.pz && j < O.pz + Nz) continue; // under the detailed map
      normal(oN, k, x, z); oO.set(shade(x, z, h), k * 2); m.color(h, Math.hypot(oN[k * 3], oN[k * 3 + 2]) / oN[k * 3 + 1], c, x, z); oC.set([c.r, c.g, c.b], k * 3);
    }
    const ring = new THREE.BufferGeometry(); for (const [n, a, s] of [['position', oP, 3], ['normal', oN, 3], ['color', oC, 3], ['aOcc', oO, 2]]) ring.setAttribute(n, new THREE.BufferAttribute(a, s));
    this.terrainMat = this.groundMaterial();
    // drawn in tiles that share their vertices, so that only the land in view costs anything
    this.land = [];
    const tiles = (g, P, w, n, m2, T, skip) => {
      for (let tj = 0; tj < m2; tj += T) for (let ti = 0; ti < n; ti += T) {
        const ix = []; let lo = 1e9, hi = -1e9; const i1 = Math.min(n, ti + T), j1 = Math.min(m2, tj + T);
        for (let j = tj; j < j1; j++) for (let i = ti; i < i1; i++) { if (skip && skip(i, j)) continue; const k = j * w + i; ix.push(k, k + w, k + 1, k + 1, k + w, k + w + 1); for (const q of [k, k + 1, k + w, k + w + 1]) { const y = P[q * 3 + 1]; if (y < lo) lo = y; if (y > hi) hi = y; } }
        if (!ix.length) continue;
        const t = new THREE.BufferGeometry(); for (const n2 of ['position', 'normal', 'color', 'aOcc']) t.setAttribute(n2, g.attributes[n2]); t.setIndex(new THREE.BufferAttribute(new Uint32Array(ix), 1));
        const A = (tj * w + ti) * 3, B = (j1 * w + i1) * 3, c0 = new THREE.Vector3((P[A] + P[B]) / 2, (lo + hi) / 2, (P[A + 2] + P[B + 2]) / 2); t.boundingSphere = new THREE.Sphere(c0, Math.hypot(P[B] - P[A], hi - lo, P[B + 2] - P[A + 2]) / 2 + 1);
        const mesh = new THREE.Mesh(t, this.terrainMat); mesh.receiveShadow = !!gfx.shadow && !skip; mesh.matrixAutoUpdate = false; this.land.push(mesh); this.group.add(mesh);
      }
    };
    tiles(geo, pos, W, nx, nz, 10 * F, null); tiles(ring, oP, OW, O.nx, O.nz, 18, hole);

    // land beyond the map edge (a frame, so it can never cover valleys inside the map)
    if (!m.water) {
      const far = patchAtmos(new THREE.MeshLambertMaterial({ color: m.baseColor })), E = 220000, ov = 400, y = m.base - 3, ex = -O.x0, ez = -O.z0;
      const strip = (x0, x1, z0, z1) => { const g = new THREE.PlaneGeometry(x1 - x0, z1 - z0).rotateX(-Math.PI / 2); g.translate((x0 + x1) / 2, y, (z0 + z1) / 2); this.group.add(new THREE.Mesh(g, far)); };
      strip(-E, -ex + ov, -E, E); strip(ex - ov, E, -E, E); strip(-ex, ex, -E, -ez + ov); strip(-ex, ex, ez - ov, E);
    }
    if (m.water) this.buildWater(0, 220000, 220000);
    else if (this.mapId === 'canyon') this.buildWater(77, sx / 2 - 400, sz / 2 - 400); // the river on the gorge floor
  }

  groundMaterial() {
    const L = GROUND_LOOK[this.mapId], full = gfx.noise;
    const mat = new THREE.MeshLambertMaterial({ vertexColors: !full }), volc = this.mapId === 'canyon' && full; this.baseGlow = { value: 0 }; // floodlights of the crater base
    mat.onBeforeCompile = (s) => {
      Object.assign(s.uniforms, cloudU, { uMist: { value: this.deckMist }, uGlow: this.baseGlow, uC: { value: L.c.map((h) => new THREE.Color(h)) }, uHgt: { value: new THREE.Vector4(...L.h) }, uSlp: { value: new THREE.Vector4(...L.s) } });
      if (full && this.tod.night) Object.assign(s.uniforms, { uTown: { value: bakeTexture(this.renderer, 'town') }, uTownH: { value: new THREE.Vector2(...{ islands: [14, 190], desert: [120, 400], mountains: [170, 560], canyon: [880, 1120] }[this.mapId]) } });
      if (full && gfx.maps) Object.assign(s.uniforms, { uGround: { value: bakeTexture(this.renderer, 'ground') }, uRock: { value: bakeTexture(this.renderer, 'rock') } });
      // slow-changing terms (haze, cloud shadow, kilometre-scale noise) are evaluated per vertex: the ground fills the screen, so this is where heat is saved
      s.vertexShader = 'uniform sampler2D uNoise; attribute vec2 aOcc; varying vec3 vOcc; varying vec3 vWN, vN1;' + (volc ? ' varying float vVol;' : '') + '\n' + s.vertexShader.replace('#include <common>', '#include <common>\n' + CLOUD_COV)
        .replace('#include <begin_vertex>', `#include <begin_vertex>\nvWN=normal; vN1=texture2D(uNoise,position.xz/5200.0).rgb; vOcc=vec3(aOcc,${gfx.shadow ? '1.0-0.62*cloudCov(position.xz+uSunDir.xz/max(uSunDir.y,0.2)*(uCloudY.x-position.y))' : '1.0'});${volc ? `vVol=1.0-smoothstep(${(CRATER.outR - 1000).toFixed(1)},${(CRATER.outR - 150).toFixed(1)},length(position.xz-vec2(${CRATER.x.toFixed(1)},${CRATER.z.toFixed(1)}))+(vN1.r-0.5)*900.0);` : ''}`);
      s.fragmentShader = s.fragmentShader
        .replace('void main() {', (full ? TERRAIN_FS : 'varying vec3 vWN; varying vec3 vOcc;') + '\nvoid main() {')
        .replace('#include <common>', '#include <common>\nuniform sampler2D uNoise; uniform vec3 uMist;' + (this.deckAt.cover >= 0.8 ? 'uniform vec2 uCloudY;' : '') + (volc ? 'uniform float uGlow;' : ''))
        .replace('#include <map_fragment>', full ? 'diffuseColor.rgb = terrain();' + (this.tod.night ? '\ntotalEmissiveRadiance+=tLamps;' : '') + (volc ? `\n{ vec2 k=vWPos.xz-vec2(${CRATER.x.toFixed(1)},${CRATER.z.toFixed(1)}); totalEmissiveRadiance+=diffuseColor.rgb*vec3(5.2,3.1,1.45)*uGlow*exp(-dot(k,k)/110000.0); }` : '') : 'diffuseColor.rgb *= 0.75+0.5*texture2D(uNoise,vWPos.xz/900.0).g;')
        .replace('#include <opaque_fragment>', this.deckAt.cover >= 0.8 ? 'outgoingLight=mix(outgoingLight,uMist,(1.0-smoothstep(uCloudY.x+(uCloudY.y-uCloudY.x)*0.30,uCloudY.y+40.0,vWPos.y))*smoothstep(uCloudY.x-140.0,uCloudY.x+40.0,vWPos.y)*0.92);\n#include <opaque_fragment>' : '#include <opaque_fragment>')
        .replace('#include <normal_fragment_maps>', full ? 'normal = normalize((viewMatrix*vec4(tN,0.0)).xyz);' : '')
        .replace('#include <lights_fragment_end>', `#include <lights_fragment_end>
          reflectedLight.directDiffuse*=vOcc.x*vOcc.z; reflectedLight.indirectDiffuse*=vOcc.y;`);
    };
    mat.defines = this.mapId === 'mountains' ? { SNOW: '0.13', ALPINE: '' } : { SNOW: (L.s[1] + 0.06).toFixed(2) };
    if (full) mat.defines = { ...mat.defines, ...(gfx.maps ? { MAPS: '' } : {}), ...(gfx.q >= 2 ? { FINE: '' } : {}), ...(gfx.parallax && gfx.maps ? { POM: '' } : {}) };
    if (volc) mat.defines = { ...mat.defines, VOLCANO: '' }; if (full && this.tod.night) mat.defines = { ...mat.defines, NIGHT: '' };
    return patchAtmos(mat, 'ground' + full + !!gfx.shadow + volc + !!this.tod.night + (this.deckAt.cover >= 0.8) + this.mapId, true);
  }

  buildWater(y, ex, ez) {
    const O = this.outer, geo = seaGrid(ex, ez, gfx.noise ? 32 : 20), W = 512, LX = -2 * O.x0, LZ = -2 * O.z0;
    const half = new Uint16Array(W * W); for (let j = 0, k = 0; j < W; j++) for (let i = 0; i < W; i++, k++) half[k] = THREE.DataUtils.toHalfFloat(this.heightAt(O.x0 + (i + 0.5) / W * LX, O.z0 + (j + 0.5) / W * LZ) - y); // depth of the whole world
    this.hm = new THREE.DataTexture(half, W, W, THREE.RedFormat, THREE.HalfFloatType); this.hm.magFilter = this.hm.minFilter = THREE.LinearFilter; this.hm.needsUpdate = true;
    const river = y > 1;
    this.waterU = {
      uWave: { value: bakeTexture(this.renderer, 'water') }, uHm: { value: this.hm }, uRefl: { value: null }, uReflM: { value: new THREE.Matrix4() }, uReflOn: { value: 0 },
      uHmS: { value: new THREE.Vector4(-O.x0, -O.z0, 1 / LX, 1 / LZ) },
      uRip: { value: null }, uRipC: { value: new THREE.Vector3(0, 0, 560) }, uRipOn: { value: 0 },
      uDeep: { value: new THREE.Color(river ? 0x1d4a4a : 0x0a2f4c) }, uShallow: { value: new THREE.Color(river ? 0x4f8a78 : 0x25a79f) }, uPx: { value: 0.002 }, uLit: { value: new THREE.Color(this.tod.puff[0]) }, uShade: { value: new THREE.Color(this.tod.puff[1]) },
    };
    const mat = new THREE.ShaderMaterial({ fog: false, uniforms: { ...atmosU, ...cloudU, ...this.waterU }, defines: gfx.noise ? { ...(gfx.q >= 2 && !gfx.reflect ? { COAST: '' } : {}), ...(gfx.ripple ? { RIPPLE: '' } : {}), ...(gfx.reflect ? { MIRROR: '' } : {}), ...(gfx.q >= 2 ? { FINE: '' } : {}) } : { LOWQ: '' },
      vertexShader: WATER_VS(ATMOS),
      fragmentShader: `precision highp float; varying vec3 vWPos; uniform sampler2D uNoise;\n${ATMOS}${CLOUD_COV}${WATER_FS}` });
    this.sea = new THREE.Mesh(geo, mat); this.sea.position.y = y; this.sea.frustumCulled = false;
    this.group.add(this.sea);
  }

  // mirrors the scene in the water plane (oblique near plane keeps everything below the surface out)
  renderReflection(renderer, scene, camera) {
    if (!gfx.reflect || !this.waterU || !this.sea) return;
    const y = this.sea.position.y, U = this.waterU, alt = camera.position.y - y;
    U.uReflOn.value = alt < 9000 ? 1 : 0; if (!U.uReflOn.value) return;
    if (!this.rRT) { this.rRT = new THREE.WebGLRenderTarget(640, 360, { type: THREE.HalfFloatType }); this.rCam = new THREE.PerspectiveCamera(); U.uRefl.value = this.rRT.texture; }
    const v = this.rCam; camera.updateMatrixWorld();
    const M = new THREE.Matrix4().set(1, 0, 0, 0, 0, -1, 0, 2 * y, 0, 0, 1, 0, 0, 0, 0, 1);
    v.matrixAutoUpdate = false; v.matrixWorldAutoUpdate = false;
    v.matrixWorld.multiplyMatrices(M, camera.matrixWorld); // mirrored view flips handedness, undone below
    v.matrixWorld.multiply(new THREE.Matrix4().makeScale(1, -1, 1)); v.matrixWorldInverse.copy(v.matrixWorld).invert();
    v.projectionMatrix.copy(camera.projectionMatrix);
    U.uReflM.value.set(0.5, 0, 0, 0.5, 0, 0.5, 0, 0.5, 0, 0, 0.5, 0.5, 0, 0, 0, 1).multiply(v.projectionMatrix).multiply(v.matrixWorldInverse);
    const pl = new THREE.Plane(new THREE.Vector3(0, 1, 0), -y).applyMatrix4(v.matrixWorldInverse), cp = new THREE.Vector4(pl.normal.x, pl.normal.y, pl.normal.z, pl.constant), e = v.projectionMatrix.elements;
    const q = new THREE.Vector4((Math.sign(cp.x) + e[8]) / e[0], (Math.sign(cp.y) + e[9]) / e[5], -1, (1 + e[10]) / e[14]);
    cp.multiplyScalar(2 / cp.dot(q)); e[2] = cp.x; e[6] = cp.y; e[10] = cp.z + 1; e[14] = cp.w;
    v.projectionMatrixInverse.copy(v.projectionMatrix).invert();
    const tv = this.trees && this.trees.visible, sa = renderer.shadowMap.autoUpdate;
    this.sea.visible = this.deck.mesh.visible = false; if (this.trees) this.trees.visible = false; renderer.shadowMap.autoUpdate = false; for (const t of this.land) t.frustumCulled = false; // the slanted near plane confuses culling
    const prev = renderer.getRenderTarget(); renderer.setRenderTarget(this.rRT); renderer.clear(); renderer.render(scene, v); renderer.setRenderTarget(prev);
    this.sea.visible = this.deck.mesh.visible = true; if (this.trees) this.trees.visible = tv; renderer.shadowMap.autoUpdate = sa; for (const t of this.land) t.frustumCulled = true;
  }

  // GPU wave equation in a window that follows the player; jets, bullets and bombs push on it
  addRipple(x, z, r, s) { if (this.drops && this.drops.length < 6) this.drops.push(new THREE.Vector4(x, z, r, s)); }
  stepRipples(p) {
    if (!gfx.ripple || !this.waterU) return;
    const U = this.waterU, y = this.sea.position.y, agl = p.pos.y - y, overSea = this.heightAt(p.pos.x, p.pos.z) < y;
    if (!this.rip) {
      const mk = () => new THREE.WebGLRenderTarget(256, 256, { type: THREE.HalfFloatType, depthBuffer: false });
      this.rip = [mk(), mk()]; this.drops = []; this.ripT = 0; for (const r of this.rip) { const pv = this.renderer.getRenderTarget(); this.renderer.setRenderTarget(r); this.renderer.clear(); this.renderer.setRenderTarget(pv); }
      this.ripM = fsMaterial(`varying vec2 vUv; uniform sampler2D t; uniform vec2 off; uniform vec4 dr[6]; uniform vec3 c;
        void main(){ vec2 u=vUv+off; float e=1.0/256.0; vec2 s=texture2D(t,u).rg; float k=0.25*(texture2D(t,u+vec2(e,0.0)).r+texture2D(t,u-vec2(e,0.0)).r+texture2D(t,u+vec2(0.0,e)).r+texture2D(t,u-vec2(0.0,e)).r);
          float v=(s.g+(k-s.r)*1.6)*0.985, h=(s.r+v)*0.992; vec2 w=c.xy+(vUv-0.5)*c.z;
          for(int i=0;i<6;i++){ float d=length(w-dr[i].xy)/max(dr[i].z,0.1); v-=dr[i].w*exp(-d*d); }
          vec2 b=abs(vUv-0.5); float ed=smoothstep(0.5,0.44,max(b.x,b.y)); gl_FragColor=vec4(clamp(vec2(h,v)*ed,-1.5,1.5),0.0,1.0); }`,
      { t: { value: null }, off: { value: new THREE.Vector2() }, c: { value: new THREE.Vector3(0, 0, 560) }, dr: { value: Array.from({ length: 6 }, () => new THREE.Vector4(0, 0, 1, 0)) } });
    }
    const on = agl < 420; U.uRipOn.value += ((on ? 1 : 0) - U.uRipOn.value) * 0.1;
    if (!on && !this.drops.length) return;
    if (overSea && agl < 70) this.addRipple(p.pos.x - p.fwd.x * p.half, p.pos.z - p.fwd.z * p.half, 7 + agl * 0.12, 0.42 * (1 - agl / 70));
    const m = this.ripM.uniforms, tx = 560 / 256, nx = Math.round(p.pos.x / tx) * tx, nz = Math.round(p.pos.z / tx) * tx;
    m.off.value.set((nx - m.c.value.x) / 560, (nz - m.c.value.y) / 560); m.c.value.set(nx, nz, 560);
    for (let i = 0; i < 6; i++) m.dr.value[i].copy(this.drops[i] || new THREE.Vector4(0, 0, 1, 0));
    this.drops.length = 0;
    m.t.value = this.rip[0].texture; blit(this.renderer, this.ripM, this.rip[1]); this.rip.reverse();
    U.uRip.value = this.rip[0].texture; U.uRipC.value.copy(m.c.value);
  }

  buildSky(quality) {
    this.scene.background = null; this.scene.fog = null;
    const t = this.tod;
    this.skyMat = new THREE.ShaderMaterial({
      uniforms: { ...atmosU, uDisc: { value: 1 }, uWind: cloudU.uWind, uCir: { value: bakeTexture(this.renderer, 'cirrus') }, uCirC: { value: new THREE.Color(t.cir[0]) }, uCirP: { value: new THREE.Vector2(t.cir[1], t.cir[2]) } }, side: THREE.BackSide, depthWrite: false, fog: false, defines: { ...(t.night ? { NIGHT: '', LAYERS: gfx.q >= 2 ? 2 : 1 } : {}), ...(gfx.q < 1 ? { LITE: '' } : {}) },
      vertexShader: 'varying vec3 vD; void main(){ vec4 w=modelMatrix*vec4(position,1.0); vD=w.xyz-cameraPosition; gl_Position=projectionMatrix*viewMatrix*w; }',
      fragmentShader: `varying vec3 vD; uniform float uDisc; uniform sampler2D uCir; uniform vec3 uCirC; uniform vec2 uCirP, uWind;\n${ATMOS}
        #ifdef NIGHT
        float hs(vec3 p){ p=fract(p*vec3(0.1031,0.1030,0.0973)); p+=dot(p,p.yxz+33.33); return fract((p.x+p.y)*p.z); }
        float stars(vec3 d){ vec3 a=abs(d); vec3 q=a.y>a.x&&a.y>a.z?vec3(d.xz/a.y,1.0+step(d.y,0.0)):a.x>a.z?vec3(d.yz/a.x,3.0+step(d.x,0.0)):vec3(d.xy/a.z,5.0+step(d.z,0.0)); // on the faces of a cube
          float s=0.0; for(int k=0;k<LAYERS;k++){ float f=k==0?(LAYERS==1?84.0:58.0):130.0; vec2 g=q.xy*f, i=floor(g); vec3 c=vec3(i,q.z+float(k)*9.0); float h=hs(c); if(h>0.86){ vec2 o=vec2(hs(c+7.1),hs(c+3.7))*0.7+0.15; float l=length(fract(g)-o), m=(h-0.86)/0.14; s+=smoothstep(0.10+0.06*m,0.0,l)*(0.25+m*m*1.7)*(0.8+0.2*sin(uTime*3.0+h*900.0))*(k==0?1.0:0.5); } } return s; }
        #endif
        void main(){ vec3 d=normalize(vD); vec3 c=skyLut(vec3(d.x,max(d.y,0.012),d.z)); float m=max(dot(d,uSunDir),0.0), g=1.0-uHaze.z, hi=smoothstep(2500.0,15000.0,cameraPosition.y);
          c*=1.0-0.5*hi*smoothstep(0.03,0.55,d.y); // the sky deepens with height
          #ifdef NIGHT
          c+=vec3(0.85,0.92,1.0)*stars(d)*smoothstep(0.01,0.16,d.y);
          #endif
          float glow=0.55*pow(m,1400.0)+0.20*pow(m,120.0)+0.09*pow(m,18.0)*(1.0-uSunDir.y)+0.03*pow(m,5.0)*(1.0-uSunDir.y); c+=uSunCol*g*uDisc*glow;
          if(d.y>0.0){ // cirrus on a plane high above, streaked along the wind
            vec2 p=cameraPosition.xz*0.5+d.xz/(d.y+0.055)*(10500.0-min(cameraPosition.y,9000.0)*0.6); p=mat2(0.86,0.51,-0.51,0.86)*p/46000.0+uWind*0.8;
            vec4 a=texture2D(uCir,p);
            #ifdef LITE
            vec4 b=a.gbra;
            #else
            vec4 b=texture2D(uCir,p*3.7+0.31);
            #endif
            float den=smoothstep(uCirP.y,uCirP.y+0.40,(a.r*0.62+b.g*0.34+b.r*0.16)*(0.55+0.95*a.b))*smoothstep(0.015,0.20,d.y)*uCirP.x*(1.0-0.5*hi);
            vec3 lit=uCirC*(0.50+0.55*uSunCol)+uSunCol*(0.55*pow(m,10.0)+0.35*pow(m,3.0)); c=mix(c,lit*(0.80+0.35*b.r),clamp(den,0.0,1.0)); }
          #ifdef NIGHT
          { float k=smoothstep(0.99990,0.99993,m); vec3 r=(d-uSunDir)*90.0; c=mix(c,vec3(1.25,1.3,1.35)*(0.72+0.28*sin(r.x*3.1+1.0)*sin(r.y*2.7+r.z*2.3)),k*uDisc); }
          #else
          c+=uSunCol*g*uDisc*smoothstep(0.99975,0.99988,m)*34.0;
          #endif
          gl_FragColor=vec4(c,1.0);
          #include <tonemapping_fragment>
          #include <colorspace_fragment>
        }`,
    });
    this.sky = new THREE.Mesh(new THREE.SphereGeometry(240000, 32, 16), this.skyMat);
    this.sky.renderOrder = 1; /* after everything solid, so that only the sky one can see is computed */ this.sky.frustumCulled = false;
    this.group.add(this.sky);

    const deep = this.mapId === 'canyon' ? 1 - Math.min(1, this.tod.dir[1] * 1.6) : 0; // a low sun does not reach the gorge floor; the lit rim throws warm light down the walls
    this.hemi = new THREE.HemisphereLight(new THREE.Color(this.tod.ambC).lerp(new THREE.Color(0xffb08a), deep * 0.35), new THREE.Color(this.map.baseColor).multiplyScalar(0.6 + deep * 0.8), this.tod.amb * (1 + deep * 1.5));
    this.group.add(this.hemi);
    const L = (this.dirLight = new THREE.DirectionalLight(atmosU.uSunCol.value.clone(), this.tod.sun));
    L.position.copy(this.sunDir).multiplyScalar(1000);
    this.group.add(L, L.target);
    if (gfx.shadow) { // sharp cascade around the jet; its far plane reaches the ground, so the jet also shadows the terrain
      L.castShadow = true; L.shadow.mapSize.setScalar(quality >= 2 ? 2048 : 1024);
      const c = L.shadow.camera; c.left = c.bottom = -17; c.right = c.top = 17; c.near = 1; c.far = 3200;
      L.shadow.bias = -0.00002; L.shadow.normalBias = 0.05; L.shadow.radius = 2.5;
    }
    this.deck = new Deck(this.renderer, this.tod, this.sunDir, this.deckAt); this.group.add(this.deck.mesh);
  }

  // trees and scrub in wrap-around grids that follow the camera: a small one with full shapes, a wide one with rough shapes around it
  buildTrees(quality) {
    const L = GROUND_LOOK[this.mapId]; this.tS = L.tree === 'broad' ? 30 : 34; this.tKind = L.tree; this.trees = new THREE.Group(); const wide = quality >= 2 ? 61 : 41, close = quality >= 2 ? 23 : 15, edge = (close / 2 - 1) * this.tS;
    this.treeSets = [[close, 0, edge], [wide, edge, (wide / 2 - 1) * this.tS]].map(([N, from, to], far) => {
      const mat = new THREE.MeshLambertMaterial({ vertexColors: true, flatShading: true });
      mat.onBeforeCompile = (s) => {
        Object.assign(s.uniforms, cloudU, { uR: { value: new THREE.Vector2(from, to) } });
        s.vertexShader = 'uniform vec2 uR;\n' + s.vertexShader.replace('#include <begin_vertex>', `#include <begin_vertex>\n{ vec3 o_=instanceMatrix[3].xyz; float d_=length(o_.xz-cameraPosition.xz); transformed*=${far ? 'step(uR.x,d_)*(1.0-smoothstep(uR.y*0.72,uR.y,d_))' : 'step(d_,uR.y)'}; vCs=1.0-0.62*cloudCov(o_.xz+uSunDir.xz/max(uSunDir.y,0.2)*uCloudY.x); }`).replace('#include <common>', '#include <common>\nvarying float vCs;\n' + CLOUD_COV);
        s.fragmentShader = s.fragmentShader.replace('#include <common>', '#include <common>\nvarying float vCs;')
          .replace('#include <lights_fragment_end>', `#include <lights_fragment_end>
            { vec3 V_=normalize(cameraPosition-vWPos); float cs=vCs; reflectedLight.directDiffuse*=cs;
              float tr=pow(max(dot(-V_,normalize(uSunDir+vec3(0.0,0.15,0.0))),0.0),2.5); // sun behind the leaves shines through
              reflectedLight.directDiffuse+=diffuseColor.rgb*vec3(1.35,1.5,0.45)*uSunCol*tr*cs*1.5; }`);
      };
      const mesh = new THREE.InstancedMesh(treeGeometry(L.tree, quality >= 2, !!far), patchAtmos(mat, 'tree' + far, true), N * N);
      mesh.frustumCulled = false; mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage); mesh.setColorAt(0, new THREE.Color(1, 1, 1)); this.trees.add(mesh);
      return { mesh, N, cell: new Int32Array(N * N * 2).fill(1 << 30), cx: NaN, cz: NaN };
    });
    this.group.add(this.trees);
  }
  updateTrees(cam) {
    const T = this.trees; if (!T) return;
    T.visible = cam.y - this.surfaceAt(cam.x, cam.z) < (gfx.q >= 2 ? 1100 : 550); if (!T.visible) return;
    const S = this.tS, cx = Math.round(cam.x / S), cz = Math.round(cam.z / S), M = TREE_M, C = TREE_C, Lk = GROUND_LOOK[this.mapId];
    for (const g of this.treeSets) {
      if (cx === g.cx && cz === g.cz) continue; g.cx = cx; g.cz = cz; const N = g.N, h = N >> 1; let ch = false;
      for (let j = cz - h; j <= cz + h; j++) for (let i = cx - h; i <= cx + h; i++) {
        const k = (((j % N) + N) % N) * N + (((i % N) + N) % N); if (g.cell[k * 2] === i && g.cell[k * 2 + 1] === j) continue;
        g.cell[k * 2] = i; g.cell[k * 2 + 1] = j; ch = true;
        const r = hash(i, j, 21), x = (i + (hash(i, j, 22) - 0.5) * 0.95) * S, z = (j + (hash(i, j, 23) - 0.5) * 0.95) * S, y = this.heightAt(x, z);
        const sl = Math.abs(this.heightAt(x + 40, z) - y) + Math.abs(this.heightAt(x, z + 40) - y), patch = vnoise(x / 420, z / 420, 77);
        let ok = sl < 34 && r < (this.tKind === 'scrub' ? 0.42 : sstep(0.22, 0.52, patch));
        if (this.map.water && y < 17) ok = false; if (this.mapId === 'canyon' && (y < 84 || Math.hypot(x - CRATER.x, z - CRATER.z) < CRATER.outR - 500)) ok = false; if (this.tKind === 'pine' && y > Lk.h[2] - 60) ok = false;
        const s = ok ? 0.65 + hash(i, j, 24) * 0.75 : 0, a = r * 40;
        M.set(Math.cos(a) * s, 0, Math.sin(a) * s, x, 0, s * (0.85 + 0.4 * hash(i, j, 25)), 0, y - 0.6, -Math.sin(a) * s, 0, Math.cos(a) * s, z, 0, 0, 0, 1);
        g.mesh.setMatrixAt(k, M); C.setHSL(0, 0, 0.5 + 0.35 * hash(i, j, 26)); C.r *= 1 + 0.35 * hash(i, j, 27); g.mesh.setColorAt(k, C.multiplyScalar(1.7));
      }
      if (ch) { g.mesh.instanceMatrix.needsUpdate = true; g.mesh.instanceColor.needsUpdate = true; }
    }
  }

  heightAt(x, z) {
    const m = this.map, fx = (x + m.sizeX / 2) / this.cx, fz = (z + m.sizeZ / 2) / this.cz;
    if (fx >= 0 && fz >= 0 && fx < this.nx && fz < this.nz) return grid(this.heights, this.nx, this.nz, fx, fz);
    const O = this.outer, gx = (x - O.x0) / O.cx, gz = (z - O.z0) / O.cz;
    return gx >= 0 && gz >= 0 && gx < O.nx && gz < O.nz ? grid(O.H, O.nx, O.nz, gx, gz) : m.base;
  }
  // solid surface height (water counts as surface)
  surfaceAt(x, z) {
    const h = this.heightAt(x, z);
    return this.map.water ? Math.max(0, h) : h;
  }
  // find a reasonably flat land (or water) site near x,z
  findSite(x, z, water = false) {
    let best = null, bestScore = 1e9;
    for (let r = 0; r <= 6000; r += 250) {
      const steps = r === 0 ? 1 : 16;
      for (let k = 0; k < steps; k++) {
        const a = (k / steps) * Math.PI * 2;
        const px = x + Math.cos(a) * r, pz = z + Math.sin(a) * r;
        const h = this.heightAt(px, pz);
        const sl = Math.abs(this.heightAt(px + 80, pz) - h) + Math.abs(this.heightAt(px, pz + 80) - h);
        let score;
        if (water) score = h < -8 ? r : 1e9;
        else score = (this.map.water && h < 12) ? 1e9 : r + sl * 40;
        if (score < bestScore) { bestScore = score; best = { x: px, z: pz, y: water ? 0 : h }; }
      }
      if (best && bestScore < r + 300) break;
    }
    return best || { x, z, y: this.surfaceAt(x, z) };
  }
  // line of sight against terrain
  los(a, b) {
    for (let i = 1; i < 8; i++) {
      const t = i / 8;
      const x = a.x + (b.x - a.x) * t, y = a.y + (b.y - a.y) * t, z = a.z + (b.z - a.z) * t;
      if (y < this.heightAt(x, z)) return false;
    }
    return true;
  }
  // the radar roof as a red grid overhead, fading in as the jet comes close to it
  showRoof(y, p) {
    if (y === null || Math.abs(p.y - y) > 190) { if (this.roofMesh) this.roofMesh.visible = false; return; }
    if (!this.roofMesh) {
      const mat = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, fog: false, uniforms: { uP: { value: new THREE.Vector3() }, uA: { value: 0 } },
        vertexShader: 'varying vec3 vW; void main(){ vec4 w=modelMatrix*vec4(position,1.0); vW=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }',
        fragmentShader: `varying vec3 vW; uniform vec3 uP; uniform float uA; void main(){ vec2 g=abs(fract(vW.xz/90.0)-0.5), w=fwidth(vW.xz/90.0); vec2 l=1.0-smoothstep(vec2(0.0),max(w*1.6,vec2(0.022)),0.5-g); float d=length(vW.xz-uP.xz);
          float a=(max(l.x,l.y)*0.62+0.05)*(1.0-smoothstep(250.0,1500.0,d))*uA; if(a<0.004) discard; gl_FragColor=vec4(1.0,0.16,0.10,a); }` });
      this.roofMesh = new THREE.Mesh(new THREE.PlaneGeometry(3200, 3200).rotateX(-Math.PI / 2), mat); this.roofMesh.frustumCulled = false; this.roofMesh.renderOrder = 3; this.group.add(this.roofMesh);
    }
    const m = this.roofMesh; m.visible = true; m.position.set(p.x, y, p.z); m.material.uniforms.uP.value.copy(p); m.material.uniforms.uA.value = 1 - Math.max(0, (Math.abs(p.y - y) - 40) / 150);
  }
  outOfBounds(p, margin = 0) {
    return Math.abs(p.x) > this.zone[0] - margin || Math.abs(p.z) > this.zone[1] - margin;
  }
  // HDRI lighting: the computed sky is turned into an environment map for aircraft and water
  makeEnvironment(renderer) {
    const sc = new THREE.Scene();
    this.skyMat.uniforms.uDisc.value = 0;
    sc.add(new THREE.Mesh(this.sky.geometry, this.skyMat));
    const gc = new THREE.Color(this.map.water ? 0x1b4c66 : this.map.baseColor).multiplyScalar(this.todId === 'day' || this.todId === 'overcast' ? 0.75 : 0.4);
    const gnd = new THREE.Mesh(new THREE.SphereGeometry(37000, 24, 8, 0, Math.PI * 2, Math.PI / 2 + 0.03, Math.PI / 2), new THREE.MeshBasicMaterial({ color: gc, side: THREE.BackSide, fog: false }));
    sc.add(gnd);
    const pm = new THREE.PMREMGenerator(renderer);
    this.envRT = pm.fromScene(sc, 0, 10, 300000);
    pm.dispose(); gnd.geometry.dispose();
    this.skyMat.uniforms.uDisc.value = 1;
    this.scene.environment = this.envRT.texture;
    this.scene.environmentIntensity = 0.72;
  }
  update(camPos, dt = 0, player = null) {
    atmosU.uTime.value += dt; cloudU.uWind.value.x += dt * 0.00028;
    this.sky.position.copy(camPos);
    this.updateTrees(camPos); if (this.waterU) this.waterU.uPx.value = 1.1 / Math.max(200, this.viewH || 500);
    if (player) {
      if (gfx.shadow) { this.dirLight.target.position.copy(player.pos); this.dirLight.position.copy(player.pos).addScaledVector(this.sunDir, 40); }
      if (dt > 0) this.stepRipples(player);
    }
  }
  dispose() {
    this.scene.remove(this.group); this.deck.dispose();
    this.group.traverse((o) => {
      if (o.geometry) o.geometry.dispose();
      if (o.material && o.material !== undefined && !o.isSprite) o.material.dispose();
    });
    this.scene.fog = null; this.scene.environment = null;
    for (const r of [this.envRT, this.rRT, this.hm, this.dirLight.shadow.map, ...(this.rip || [])]) if (r) r.dispose();
  }
}
