// Procedural low-poly models. Every aircraft is generated from a parametric
// "shape" description, so all designs are original to this game.
import * as THREE from 'three';
import { mergeGeometries, mergeVertices } from 'three/examples/jsm/utils/BufferGeometryUtils.js';
import { PAINTS } from './data.js';
import { instanceModel } from './glb.js';
import { gfx, patchAtmos, skinTexture, atmosU } from './gfx.js';

const sstep = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };

function prep(g, smooth) {
  for (const k of Object.keys(g.attributes)) if (k !== 'position') g.deleteAttribute(k);
  if (smooth) { // weld, then average normals for a rounded surface
    const w = mergeVertices(g, 1e-3);
    w.computeVertexNormals();
    return w.toNonIndexed();
  }
  const n = g.index ? g.toNonIndexed() : g;
  n.computeVertexNormals();
  return n;
}

// Tapered slab: root at x=0 (leading edge z=0), tip at x=span. Chord runs +z.
function slab(span, root, tip, sweep, tR = 0.22, tT = 0.08, dy = 0, sign = 1) {
  const X = sign * span;
  const v = [
    [0, tR / 2, 0], [0, -tR / 2, 0], [0, tR / 2, root], [0, -tR / 2, root],
    [X, dy + tT / 2, sweep], [X, dy - tT / 2, sweep], [X, dy + tT / 2, sweep + tip], [X, dy - tT / 2, sweep + tip],
  ];
  const q = [[0, 2, 6, 4], [1, 5, 7, 3], [0, 4, 5, 1], [2, 3, 7, 6], [4, 6, 7, 5], [0, 1, 3, 2]];
  const p = [];
  for (const [a, b, c, d] of q) for (const i of [a, b, c, a, c, d]) p.push(...v[i]);
  const g = new THREE.BufferGeometry();
  g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3));
  g.computeVertexNormals();
  return g;
}
// portion [f0,f1] of a slab along its span
function slabPart(span, root, tip, sweep, f0, f1, tR, tT) {
  const l = (a, b, t) => a + (b - a) * t;
  const g = slab(span * (f1 - f0), l(root, tip, f0), l(root, tip, f1), sweep * (f1 - f0), l(tR, tT, f0), l(tR, tT, f1));
  g.translate(span * f0, 0, sweep * f0);
  return g;
}

function fuselage(L, R, wide, flat, part) {
  const noseLen = L * 0.3;
  const split = L / 2 - noseLen * 0.42;
  const pts = [];
  const P = (r, y) => pts.push(new THREE.Vector2(Math.max(0.01, r), y));
  if (part === 'body') {
    P(R * 0.62, -L / 2); P(R * 0.86, -L / 2 + L * 0.1); P(R, -L / 2 + L * 0.28); P(R, L / 2 - noseLen);
    P(R * 0.86, L / 2 - noseLen * 0.72); P(R * 0.62, split);
  } else {
    P(R * 0.62, split); P(R * 0.36, L / 2 - noseLen * 0.2); P(R * 0.14, L / 2 - noseLen * 0.05); P(0.01, L / 2);
  }
  const g = new THREE.LatheGeometry(pts, 18);
  g.rotateX(-Math.PI / 2); // +y -> -z (nose forward)
  const pos = g.attributes.position;
  for (let i = 0; i < pos.count; i++) {
    const z = pos.getZ(i);
    const w = 1 + (wide - 1) * sstep(-L / 2 + L * 0.12, -L / 2 + L * 0.5, z);
    pos.setX(i, pos.getX(i) * w);
    pos.setY(i, pos.getY(i) * flat);
  }
  return prep(g, true);
}

const emblemCache = {};
function emblemTexture(id) {
  if (emblemCache[id]) return emblemCache[id];
  const cv = document.createElement('canvas'); cv.width = cv.height = 64;
  const g = cv.getContext('2d');
  g.lineJoin = 'round'; g.lineWidth = 5; g.strokeStyle = '#10141a'; g.fillStyle = '#f4d23c';
  const poly = (pts) => { g.beginPath(); pts.forEach(([x, y], i) => (i ? g.lineTo(x, y) : g.moveTo(x, y))); g.closePath(); g.stroke(); g.fill(); };
  if (id === 'star') {
    const pts = [];
    for (let i = 0; i < 10; i++) { const a = -Math.PI / 2 + (i * Math.PI) / 5, r = i % 2 ? 11 : 27; pts.push([32 + Math.cos(a) * r, 33 + Math.sin(a) * r]); }
    poly(pts);
  } else if (id === 'bolt') {
    poly([[38, 4], [14, 36], [29, 36], [22, 60], [50, 26], [34, 26]]);
  } else if (id === 'chevron') {
    for (const y of [12, 30]) poly([[8, y + 14], [32, y], [56, y + 14], [56, y + 24], [32, y + 10], [8, y + 24]]);
  } else if (id === 'talon') {
    g.fillStyle = '#e8edf2';
    for (const x of [14, 30, 46]) poly([[x - 6, 6], [x + 6, 6], [x + 4, 40], [x - 4, 58]]);
  } else if (id === 'skull') {
    g.fillStyle = '#eef0f2';
    g.beginPath(); g.arc(32, 27, 19, 0, Math.PI * 2); g.stroke(); g.fill();
    g.beginPath(); g.rect(22, 38, 20, 16); g.stroke(); g.fill();
    g.fillStyle = '#10141a';
    g.beginPath(); g.arc(24, 27, 5.5, 0, Math.PI * 2); g.arc(40, 27, 5.5, 0, Math.PI * 2); g.fill();
    g.fillRect(30, 34, 4, 6);
    for (const x of [27, 32, 37]) g.fillRect(x - 0.8, 44, 1.6, 10);
  }
  const t = new THREE.CanvasTexture(cv);
  emblemCache[id] = t;
  return t;
}

const MATS = {};
function mat(hex, shiny = 30) {
  const k = hex + ':' + shiny;
  if (!MATS[k]) {
    // shiny: 5 = matte concrete, 30 = painted airframe, 50+ = bare metal
    const rough = shiny <= 5 ? 0.95 : shiny >= 50 ? 0.32 : 0.5, metal = shiny <= 5 ? 0 : shiny >= 50 ? 0.85 : 0.45;
    MATS[k] = patchAtmos(new THREE.MeshStandardMaterial({ color: hex, roughness: rough, metalness: metal, side: THREE.DoubleSide }));
  }
  return MATS[k];
}

// Painted skin: triplanar panel lines + rivets, grime streaks, and metal flake under a clear lacquer.
const GLOSSY = new Set([0x1d3f8a, 0xc41e24, 0xa32a2a, 0xd4af37, 0xcfd6dc, 0x5a3f8f, 0x3d79c4]); // display and show paints
export function skinMat(hex) {
  const lvl = (gfx.maps ? 'm' : '') + (gfx.paint ? 'p' : '') + (gfx.q >= 2 ? 'h' : ''), k = 'skin' + hex + lvl;
  if (MATS[k]) return MATS[k];
  const gloss = GLOSSY.has(hex), phys = gfx.paint && gfx.q >= 2, Mat = phys ? THREE.MeshPhysicalMaterial : THREE.MeshStandardMaterial;
  const m = new Mat({ color: hex, roughness: gloss ? 0.34 : 0.56, metalness: gfx.paint ? (gloss ? 0.6 : 0.38) : 0.3, side: THREE.DoubleSide });
  if (phys) { m.clearcoat = gloss ? 1 : 0.35; m.clearcoatRoughness = gloss ? 0.05 : 0.3; }
  if (lvl) {
    if (gfx.maps) m.defines = { ...m.defines, SKIN: '' };
    if (gfx.paint) m.defines = { ...m.defines, FLAKE: gloss ? '0.30' : '0.12' };
    m.onBeforeCompile = (s) => {
      s.uniforms.uSkin = { value: skinTexture() };
      s.vertexShader = 'varying vec3 vOP, vON;\n' + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvOP=position; vON=normal;');
      s.fragmentShader = 'varying vec3 vOP, vON; uniform sampler2D uSkin; vec4 kx_, ky_, kz_; vec3 kw_; float kr_;\nfloat fh_(vec3 p){ p=fract(p*0.3183+0.1); p*=17.0; return fract(p.x*p.y*p.z*(p.x+p.y+p.z)); }\n' + s.fragmentShader
        .replace('#include <map_fragment>', `kr_=1.0;
          #ifdef SKIN
            kw_=pow(abs(normalize(vON)),vec3(6.0)); kw_/=kw_.x+kw_.y+kw_.z;
            kx_=texture2D(uSkin,vOP.zy/6.5+0.21); ky_=texture2D(uSkin,vOP.zx/6.5); kz_=texture2D(uSkin,vOP.xy/6.5+0.43); vec4 k_=kx_*kw_.x+ky_*kw_.y+kz_*kw_.z;
            float st_=texture2D(uSkin,vec2(vOP.z*0.02,(vOP.x+vOP.y)*0.31)).a; // streaks along the airflow
            diffuseColor.rgb*=(0.42+0.68*k_.b)*(0.88+0.26*st_); kr_=0.72+0.6*k_.a;
          #endif`)
        .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nroughnessFactor=clamp(roughnessFactor*kr_,0.04,1.0);')
        .replace('#include <normal_fragment_maps>', `#include <normal_fragment_maps>
          #ifdef SKIN
            { vec3 b_=vec3(0.0,kx_.g-0.5,kx_.r-0.5)*kw_.x+vec3(ky_.g-0.5,0.0,ky_.r-0.5)*kw_.y+vec3(kz_.r-0.5,kz_.g-0.5,0.0)*kw_.z; float df_=1.0-smoothstep(60.0,260.0,length(vViewPosition)); normal=normalize(normal+normalMatrix*b_*0.75*df_*faceDirection); }
          #endif
          #ifdef FLAKE
            { vec3 f_=floor(vOP*140.0); float df_=1.0-smoothstep(14.0,46.0,length(vViewPosition)); normal=normalize(normal+(vec3(fh_(f_),fh_(f_+7.1),fh_(f_+3.7))-0.5)*FLAKE*df_); }
          #endif`);
      s.fragmentShader = s.fragmentShader.replace('varying vec3 vOP, vON;', 'uniform mat3 normalMatrix; varying vec3 vOP, vON;');
    };
  }
  MATS[k] = patchAtmos(m, 'skin' + lvl + phys);
  return MATS[k];
}
let canopy = null;
function canopyMaterial() { return canopy || (canopy = patchAtmos(new THREE.MeshStandardMaterial({ color: 0x5a4a26, roughness: 0.04, metalness: 1, envMapIntensity: 1.25 }))); } // gold-tinted glass
const flameMat = new THREE.ShaderMaterial({ // hot core, blue root and standing shock diamonds when the afterburner is lit
  uniforms: { uTime: atmosU.uTime }, transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, fog: false,
  vertexShader: 'varying float vZ, vL, vF; void main(){ vZ=position.z; vL=length(modelMatrix[2].xyz); vec4 mv=modelViewMatrix*vec4(position,1.0); vec3 n=normalize(normalMatrix*normal); vF=abs(dot(n,normalize(mv.xyz))); gl_Position=projectionMatrix*mv; }',
  fragmentShader: `varying float vZ, vL, vF; uniform float uTime;
    void main(){ float ab=smoothstep(2.0,5.0,vL), z=vZ*vL, fl=0.85+0.15*sin(uTime*61.0+z*3.0), d=pow(0.5+0.5*cos(z*3.4-0.4),6.0)*exp(-z*0.28);
      float a=pow(1.0-vZ,1.5)*pow(vF,1.4)*fl; vec3 c=mix(vec3(2.6,1.25,0.42),vec3(4.2,2.1,0.85),ab)*a+vec3(3.4,2.7,2.0)*d*ab*vF+vec3(0.25,0.5,1.7)*exp(-z*1.6)*vF*0.8*ab;
      gl_FragColor=vec4(c,1.0);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`,
});

export function paintColors(paintId) {
  return (PAINTS.find((p) => p.id === paintId) || PAINTS[0]).c;
}

export function buildJet(jet, look = {}) {
  const s = jet.shape;
  const [c1, c2, c3] = look.colors || paintColors(look.paint);
  const L = s.L, R = s.R, wide = s.wide || 1, flat = s.flat || 0.85;
  const g1 = [], g2 = [], g3 = [], gd = [], gw = [];
  const group = new THREE.Group();
  const real = jet.id ? instanceModel(jet.id, [c1, c2, c3]) : null;
  if (real) { // imported 3D model: use it as-is and just add the engine flames
    group.add(real.object);
    const flames = [];
    const er = s.engines === 1 ? R * 0.72 : R * 0.58;
    const xs = s.engines === 1 ? [0] : [R * Math.max(0.62, wide * 0.42), -R * Math.max(0.62, wide * 0.42)];
    for (const x of xs) {
      const fm = new THREE.Mesh(new THREE.ConeGeometry(er * 0.75, 1, 8, 1, true).rotateX(Math.PI / 2).translate(0, 0, 0.5), flameMat);
      fm.position.set(x, 0, real.half - 0.2); fm.scale.z = 0.01;
      group.add(fm); flames.push(fm);
    }
    group.userData.flames = flames; group.userData.length = L; group.userData.real = true;
    return group;
  }

  g1.push(fuselage(L, R, wide, flat, 'body'));
  g3.push(fuselage(L, R, wide, flat, 'nose'));

  // wings
  const w = s.wing;
  const wz = -L / 2 + w.z * L, wy = -R * flat * (w.high ? -0.5 : 0.2);
  for (const sg of [1, -1]) {
    const g = slab(w.span, w.root, w.tip, w.sweep, 0.3, 0.08, w.dihedral || 0, sg);
    g.translate(sg * R * wide * 0.45, wy, wz);
    g2.push(g);
    if (!s.pods) { // underwing stores + wingtip rail
      for (const f of [0.42, 0.72, 1]) {
        const tip = f === 1;
        const st = prep(new THREE.CylinderGeometry(tip ? 0.07 : 0.11, tip ? 0.07 : 0.11, tip ? 2.0 : 2.3, 8).rotateX(Math.PI / 2), true);
        const ch = w.root + (w.tip - w.root) * f;
        st.translate(sg * (R * wide * 0.45 + w.span * f), wy + (w.dihedral || 0) * f - (tip ? 0 : 0.3), wz + w.sweep * f + ch * 0.55);
        gw.push(st);
      }
    }
    if (s.lerx) {
      const lx = slab(R * wide * 0.9 + 0.5, w.root * 0.9, 0.1, w.root * 0.85, 0.18, 0.05, 0, sg);
      lx.translate(sg * R * wide * 0.3, wy + 0.1, wz - w.root * 0.8);
      g1.push(lx);
    }
  }
  // stabilizers
  if (s.stab) {
    const st = s.stab;
    for (const sg of [1, -1]) {
      const g = slab(st.span, st.root, st.tip, st.sweep, 0.18, 0.06, 0, sg);
      g.translate(sg * R * wide * 0.55, 0, L / 2 - st.root - 0.2);
      g2.push(g);
    }
  }
  if (s.canard) {
    const c = s.canard;
    for (const sg of [1, -1]) {
      const g = slab(c.span, c.root, c.tip, c.sweep, 0.14, 0.05, 0.15, sg);
      g.translate(sg * R * 0.7, R * flat * 0.25, -L / 2 + c.z * L);
      g3.push(g);
    }
  }
  // fins
  const H = s.tailH, fr = H * 1.15, ft = fr * 0.38, fs = H * 0.85;
  const finZ = L / 2 - fr - 0.5, finY = R * flat * 0.55;
  const cant = ((s.tailCant || 0) * Math.PI) / 180;
  const finXs = s.tails === 2 ? [s.tailX || 1.4, -(s.tailX || 1.4)] : s.tails === 0 ? [] : [0];
  const emblems = [];
  for (const fx of finXs) {
    const rot = Math.PI / 2 - Math.sign(fx) * cant;
    const lo = slabPart(H, fr, ft, fs, 0, 0.68, 0.2, 0.08), hi = slabPart(H, fr, ft, fs, 0.68, 1, 0.2, 0.08);
    for (const [g, list] of [[lo, g2], [hi, g3]]) { g.rotateZ(rot); g.translate(fx, finY, finZ); list.push(g); }
    if (look.emblem && look.emblem !== 'none') {
      const ch = fr + (ft - fr) * 0.36;
      for (const side of [1, -1]) {
        if (s.tails === 2 && side !== -Math.sign(fx)) continue; // outer face only
        const pg = new THREE.PlaneGeometry(ch * 0.55, H * 0.42);
        pg.rotateX(-Math.PI / 2); pg.rotateY(Math.PI / 2);
        if (side < 0) pg.rotateZ(Math.PI);
        pg.translate(H * 0.36, side * 0.13, fs * 0.36 + ch * 0.5);
        pg.rotateZ(rot); pg.translate(fx, finY, finZ);
        emblems.push(pg);
      }
    }
  }
  // intakes
  const box = (sx, sy, sz, x, y, z) => { const g = prep(new THREE.BoxGeometry(sx, sy, sz)); g.translate(x, y, z); return g; };
  if (s.intakes === 'side') for (const sg of [1, -1]) g1.push(box(R * 0.7, R * flat * 1.1, L * 0.3, sg * R * wide * 0.8, -R * flat * 0.1, -L * 0.08));
  else if (s.intakes === 'chin') g1.push(box(R * 1.1 * wide, R * 0.7, L * 0.34, 0, -R * flat * 0.85, -L * 0.06));
  else if (s.intakes === 'under') for (const sg of [1, -1]) g1.push(box(R * 0.9, R * 0.75, L * 0.36, sg * R * wide * 0.5, -R * flat * 0.9, L * 0.0));

  // canopy
  const cg = new THREE.SphereGeometry(1, 14, 10);
  cg.scale(R * 0.6, R * 0.62, L * 0.13); cg.translate(0, R * flat * 0.62, -L / 2 + L * 0.27);
  group.add(new THREE.Mesh(cg, canopyMaterial()));

  // engines + flames
  const flames = [];
  const engR = s.engines === 1 ? R * 0.72 : R * 0.58;
  let engX = s.engines === 1 ? [0] : [R * Math.max(0.62, wide * 0.42), -R * Math.max(0.62, wide * 0.42)];
  let engY = 0, engZ = L / 2 - 0.2;
  if (s.intakes === 'pods') {
    engX = [1.7, -1.7]; engY = R * 0.95; engZ = L * 0.34;
    for (const x of engX) { const pg = prep(new THREE.CylinderGeometry(engR * 1.15, engR * 1.05, L * 0.24, 10).rotateX(Math.PI / 2)); pg.translate(x, engY, engZ - L * 0.12); g1.push(pg); }
  }
  for (const x of engX) {
    const ng = prep(new THREE.CylinderGeometry(engR * 0.8, engR, 1.2, 16, 1, true).rotateX(-Math.PI / 2), true);
    ng.translate(x, engY, engZ + 0.5); gd.push(ng);
    for (let i = 0; i < 12; i++) { // nozzle petals
      const pt = prep(new THREE.BoxGeometry(engR * 0.42, 0.06, 0.95)), a = (i / 12) * Math.PI * 2;
      pt.rotateX(-0.14); pt.translate(0, engR * 0.97, 0); pt.rotateZ(a); pt.translate(x, engY, engZ + 0.75); gd.push(pt);
    }
    const fg = new THREE.ConeGeometry(engR * 0.75, 1, 8, 1, true).rotateX(Math.PI / 2).translate(0, 0, 0.5);
    const fm = new THREE.Mesh(fg, flameMat);
    fm.position.set(x, engY, engZ + 0.9); fm.scale.z = 0.01;
    group.add(fm); flames.push(fm);
  }
  if (!s.pods) { // pitot probe, spine antenna and missile fins
    const pb = prep(new THREE.CylinderGeometry(0.02, 0.045, 1.5, 6).rotateX(Math.PI / 2), true); pb.translate(0, 0, -L / 2 - 0.6); gd.push(pb);
    g2.push(box(0.05, 0.42, 0.6, 0, R * flat + 0.12, -L * 0.02));
    for (const sg of [1, -1]) for (const f of [0.42, 0.72]) {
      const mx = sg * (R * wide * 0.45 + w.span * f), my = wy + (w.dihedral || 0) * f - 0.3, mz = wz + w.sweep * f + (w.root + (w.tip - w.root) * f) * 0.55;
      for (const e of [-0.85, 0.95]) { gw.push(box(0.62, 0.025, 0.28, mx, my, mz + e)); gw.push(box(0.025, 0.62, 0.28, mx, my, mz + e)); }
      gd.push(box(0.09, 0.22, 1.1, mx, my + 0.18, mz));
    }
  }
  // extra engine pods (large aircraft)
  for (const p of s.pods || []) {
    const pg = prep(new THREE.CylinderGeometry(p.r, p.r * 0.85, p.len, 14).rotateX(Math.PI / 2), true);
    pg.translate(p.x, p.y, p.z); gd.push(pg);
  }
  if (s.stripe) { // livery cheat line
    for (const sg of [1, -1]) g3.push(box(0.12, R * 0.22, L * 0.7, sg * R * wide * 1.0, 0, 0));
  }

  const add = (list, m) => { if (list.length) group.add(new THREE.Mesh(mergeGeometries(list), m)); };
  add(g1, skinMat(c1)); add(g2, skinMat(c2)); add(g3, skinMat(c3)); add(gd, mat(0x2a2d31, 60)); add(gw, mat(0xaab1b8));
  if (emblems.length) {
    group.add(new THREE.Mesh(mergeGeometries(emblems), new THREE.MeshLambertMaterial({ map: emblemTexture(look.emblem), transparent: true, side: THREE.DoubleSide, polygonOffset: true, polygonOffsetFactor: -2 })));
  }
  if (gfx.shadow) group.traverse((o) => { if (o.isMesh && !flames.includes(o)) { o.castShadow = true; o.receiveShadow = true; } });
  group.userData.flames = flames;
  group.userData.length = L;
  return group;
}

export const BIG_SHAPES = {
  bomber: {
    name: 'B-52 Anvil', tier: 3,
    shape: { L: 36, R: 2.0, flat: 1, wing: { type: 'swept', span: 17, root: 8, tip: 2.6, sweep: 7, z: 0.34, high: true }, tails: 1, tailH: 6.5, stab: { span: 6.5, root: 4.5, tip: 2, sweep: 3 }, engines: 0, intakes: 'none',
      pods: [{ x: 5.5, y: 0.2, z: -1, r: 1.0, len: 5 }, { x: -5.5, y: 0.2, z: -1, r: 1.0, len: 5 }, { x: 10.5, y: 0.2, z: 2.6, r: 1.0, len: 5 }, { x: -10.5, y: 0.2, z: 2.6, r: 1.0, len: 5 }] },
    colors: [0x5d6a58, 0x4a5647, 0x2c332b],
  },
  transport: {
    name: 'VC-25 Sovereign', tier: 3,
    shape: { L: 46, R: 2.7, flat: 1, stripe: true, wing: { type: 'swept', span: 20, root: 9, tip: 2.4, sweep: 9, z: 0.36, dihedral: 1.6 }, tails: 1, tailH: 8, stab: { span: 7.5, root: 5, tip: 2, sweep: 3.6 }, engines: 0, intakes: 'none',
      pods: [{ x: 7, y: -1.6, z: -2.5, r: 1.3, len: 5.5 }, { x: -7, y: -1.6, z: -2.5, r: 1.3, len: 5.5 }, { x: 13, y: -0.9, z: 1.5, r: 1.3, len: 5.5 }, { x: -13, y: -0.9, z: 1.5, r: 1.3, len: 5.5 }] },
    colors: [0xeef2f6, 0xdfe5eb, 0x2a57a8],
  },
};
export function buildBig(kind, colors) {
  const d = BIG_SHAPES[kind];
  return buildJet(d, { colors: colors || d.colors });
}

// ---------- ground / sea units ----------
function B(w, h, d, x, y, z, m, parent, ry = 0, rx = 0) {
  const mesh = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m);
  mesh.position.set(x, y, z); mesh.rotation.set(rx, ry, 0);
  parent.add(mesh); return mesh;
}
function C(rt, rb, h, x, y, z, m, parent, rx = 0, rz = 0) {
  const mesh = new THREE.Mesh(new THREE.CylinderGeometry(rt, rb, h, 10), m);
  mesh.position.set(x, y, z); mesh.rotation.set(rx, 0, rz);
  parent.add(mesh); return mesh;
}
export const GROUND = {
  truck: { hp: 40, radius: 9, name: 'Truck' },
  tank: { hp: 110, radius: 10, name: 'Tank' },
  aaa: { hp: 70, radius: 10, name: 'AA Gun' },
  sam: { hp: 90, radius: 12, name: 'SAM Site' },
  radar: { hp: 120, radius: 14, name: 'Radar' },
  bunker: { hp: 320, radius: 18, name: 'Bunker' },
  fuel: { hp: 90, radius: 16, name: 'Fuel Depot' },
  hangar: { hp: 260, radius: 22, name: 'Hangar' },
  core: { hp: 700, radius: 30, name: 'Command Core' },
  ship: { hp: 800, radius: 45, name: 'Warship' },
  cargo: { hp: 420, radius: 45, name: 'Cargo Ship' },
};
export function buildGround(kind, team) {
  const g = new THREE.Group();
  const body = mat(team === 1 ? 0x6b6046 : 0x4b5f6b), dark = mat(0x2c2f33, 50), conc = mat(0x9a9a92, 5), red = mat(team === 1 ? 0xb03a2e : 0x2e6fb0);
  switch (kind) {
    case 'truck': B(5, 3, 5, 0, 2.2, -4, body, g); B(5.4, 4, 9, 0, 2.8, 3.4, mat(0x55604a), g); break;
    case 'tank': B(8, 2.6, 13, 0, 1.6, 0, body, g); B(5, 2.2, 6, 0, 3.8, 0.6, body, g); C(0.45, 0.45, 9, 0, 4, -6, dark, g, Math.PI / 2); break;
    case 'aaa': B(8, 2, 8, 0, 1, 0, body, g); B(3.4, 2.4, 3.4, 0, 3, 0, dark, g); C(0.3, 0.3, 9, 0.8, 5.6, -2.4, dark, g, Math.PI / 3.2); C(0.3, 0.3, 9, -0.8, 5.6, -2.4, dark, g, Math.PI / 3.2); break;
    case 'sam': B(9, 2.4, 12, 0, 1.2, 0, body, g); for (const x of [-2.4, -0.8, 0.8, 2.4]) C(0.6, 0.6, 10, x, 5.6, -1, mat(0xd8dcd6), g, Math.PI / 3.4); B(2, 2, 2, 0, 2.6, 5, red, g); break;
    case 'radar': B(8, 5, 8, 0, 2.5, 0, body, g); C(0.5, 0.5, 9, 0, 9, 0, dark, g); { const d = new THREE.Mesh(new THREE.SphereGeometry(7, 10, 6, 0, Math.PI * 2, 0, 1.0), mat(0xd0d4d0)); d.position.set(0, 13, 3); d.rotation.x = -Math.PI / 2.6; g.add(d); } break;
    case 'bunker': B(30, 7, 22, 0, 3.5, 0, conc, g); B(22, 3, 16, 0, 8.5, 0, conc, g); B(6, 3, 1, 0, 2, -11.2, dark, g); break;
    case 'fuel': for (const x of [-11, 0, 11]) C(5, 5, 9, x, 4.5, 0, mat(0xc9cfd3, 60), g); B(34, 1, 14, 0, 0.5, 0, conc, g); break;
    case 'hangar': { const h = new THREE.Mesh(new THREE.CylinderGeometry(15, 15, 38, 12, 1, false, 0, Math.PI), mat(0x7d8a8f)); h.rotation.set(Math.PI / 2, 0, Math.PI / 2); h.position.y = 0; g.add(h); B(26, 9, 1, 0, 4.5, -19, dark, g); } break;
    case 'core': { const d = new THREE.Mesh(new THREE.SphereGeometry(26, 14, 8, 0, Math.PI * 2, 0, Math.PI / 2), conc); g.add(d); B(70, 6, 50, 0, 3, 0, mat(0x6f6f69, 5), g); C(3, 4, 36, 30, 18, 18, mat(0xb8b8b0), g); C(3, 4, 36, -30, 18, 18, mat(0xb8b8b0), g); B(10, 10, 10, 0, 28, 0, red, g); } break;
    case 'ship': case 'cargo': {
      const hull = mat(kind === 'ship' ? 0x66727c : 0x7a3b30);
      B(18, 9, 110, 0, 2, 0, hull, g);
      const bow = new THREE.Mesh(new THREE.ConeGeometry(9, 26, 4), hull); bow.rotation.set(-Math.PI / 2, 0, Math.PI / 4); bow.scale.set(1.4, 1, 0.64); bow.position.set(0, 2, -67); g.add(bow);
      if (kind === 'ship') { B(12, 10, 26, 0, 11, 6, mat(0x808c96), g); B(7, 9, 9, 0, 20, 4, mat(0x808c96), g); C(0.5, 0.5, 14, 0, 30, 4, dark, g); B(5, 3, 5, 0, 8, -34, dark, g); C(0.5, 0.5, 10, 0, 9.5, -40, dark, g, Math.PI / 2.4); B(5, 3, 5, 0, 8, 40, dark, g); }
      else { B(14, 16, 16, 0, 14, 40, mat(0xe2e2da), g); for (let i = 0; i < 5; i++) B(14, 7, 12, 0, 9.5, -42 + i * 14, mat([0x3a6ea5, 0xb5532f, 0x4a8a55, 0xc9a23a, 0x8a8f96][i]), g); }
      break;
    }
  }
  return g;
}
