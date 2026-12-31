// Aircraft assembly (shape from airframes.js, paint from skin.js) plus ground and naval units.
import * as THREE from 'three';
import { PAINTS } from './data.js';
import { frameShape } from './airframes.js';
import { airframe, wingAt, ringPoint } from './jetbuild.js';
import { paintSkin, lum } from './skin.js';
import { instanceModel } from './glb.js';
import { gfx, patchAtmos, skinTexture, atmosU } from './gfx.js';

function drawEmblem(g, id) { // 64 x 64 artwork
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

// ---- paint schemes
const PAT = { sea: 'camo', forest: 'camo', desert: 'camo', aggdesert: 'camo', aggressor: 'camo', flanker: 'splinter', splinter: 'splinter', arctic: 'splinter', tiger: 'tiger', blueang: 'display', redarrow: 'display', navyhv: 'squad', jolly: 'squad', crimson: 'squad', chrome: 'squad', violet: 'squad', gold: 'squad', navy: 'squad' };
const GLOSSY = new Set(['display', 'tiger']), SHINY = new Set([0xd4af37, 0xcfd6dc, 0xa32a2a, 0x5a3f8f]);
const skins = new Map();
function skinMaterial(id, colors, pat, hi) {
  const size = hi ? (gfx.q >= 2 ? 1536 : 1024) : 512, lvl = (gfx.maps ? 'm' : '') + (gfx.paint ? 'p' : '') + (gfx.q >= 2 && hi ? 'h' : ''), key = [id, colors, pat, size, lvl].join();
  const tex = paintSkin(id, colors, pat, size); if (skins.has(key)) { const m = skins.get(key); m.map = tex; return m; }
  const shiny = SHINY.has(colors[0]), gloss = GLOSSY.has(pat) || shiny, phys = gfx.paint && gfx.q >= 2 && hi;
  const m = new (phys ? THREE.MeshPhysicalMaterial : THREE.MeshStandardMaterial)({ map: tex, roughness: gloss ? 0.36 : 0.6, metalness: shiny ? 0.8 : gloss ? 0.35 : 0.25, side: THREE.DoubleSide });
  if (phys) { m.clearcoat = gloss ? 1 : 0.22; m.clearcoatRoughness = gloss ? 0.06 : 0.38; }
  m.defines = { ...m.defines, ...(gfx.maps ? { RELIEF: '' } : {}), ...(gfx.paint ? { FLAKE: gloss ? '0.16' : '0.045' } : {}) };
  m.onBeforeCompile = (s) => {
    s.uniforms.uSkin = { value: skinTexture() };
    s.vertexShader = 'varying vec3 vOP;\n' + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvOP=position;');
    s.fragmentShader = 'varying vec3 vOP; uniform sampler2D uSkin; float hgt_, rv_;\nfloat fh_(vec3 p){ p=fract(p*0.3183+0.1); p*=17.0; return fract(p.x*p.y*p.z*(p.x+p.y+p.z)); }\n' + s.fragmentShader
      .replace('#include <map_fragment>', 'vec4 sk_=texture2D(map,vMapUv); hgt_=sk_.a; rv_=texture2D(uSkin,vMapUv*vec2(5.0,7.0)).a; diffuseColor.rgb*=sk_.rgb*(0.62+0.485*smoothstep(0.1,0.75,hgt_))*(0.93+0.14*rv_);')
      .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nroughnessFactor=clamp(roughnessFactor*(0.78+0.5*rv_)+(0.7-hgt_)*0.25,0.05,1.0);')
      .replace('#include <normal_fragment_maps>', `
        #ifdef RELIEF // panel gaps and rivets are pressed into the surface from the height stored beside the paint
          { float df_=1.0-smoothstep(45.0,170.0,length(vViewPosition)); if(df_>0.0){ vec2 dh_=vec2(texture2D(map,vMapUv+dFdx(vMapUv)).a-hgt_,texture2D(map,vMapUv+dFdy(vMapUv)).a-hgt_)*0.035*df_;
            vec3 sx_=dFdx(-vViewPosition), sy_=dFdy(-vViewPosition), r1_=cross(sy_,normal), r2_=cross(normal,sx_); float dt_=dot(sx_,r1_)*faceDirection; vec3 gr_=sign(dt_)*(dh_.x*r1_+dh_.y*r2_); normal=normalize(abs(dt_)*normal-gr_); } }
        #endif
        #ifdef FLAKE
          { vec3 f_=floor(vOP*160.0); float df_=1.0-smoothstep(12.0,40.0,length(vViewPosition)); normal=normalize(normal+(vec3(fh_(f_),fh_(f_+7.1),fh_(f_+3.7))-0.5)*FLAKE*df_); }
        #endif`);
  };
  patchAtmos(m, 'skin2' + lvl + phys + gloss); skins.set(key, m);
  return m;
}
const lazy = {}; const once = (k, f) => lazy[k] || (lazy[k] = f());
const partMat = (k) => once('p' + k, () => patchAtmos({
  metal: () => new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.42, metalness: 0.75, side: THREE.DoubleSide }),
  dark: () => new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.9, metalness: 0.1, side: THREE.DoubleSide, envMapIntensity: 0.35 }),
  store: () => new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.5, metalness: 0.15, side: THREE.DoubleSide }),
  cock: () => new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.75, metalness: 0.05, side: THREE.DoubleSide }),
  glassb: () => new THREE.MeshStandardMaterial({ color: 0x10161c, roughness: 0.05, metalness: 0.9 }),
  glassGold: () => new THREE.MeshStandardMaterial({ color: 0x8a6420, roughness: 0.04, metalness: 0.95, envMapIntensity: 1.5, transparent: true, opacity: 0.6, depthWrite: false }),
  glass: () => new THREE.MeshStandardMaterial({ color: 0x49565f, roughness: 0.04, metalness: 0.95, envMapIntensity: 1.5, transparent: true, opacity: 0.5, depthWrite: false }),
  glassFar: () => new THREE.MeshStandardMaterial({ color: 0x1c242b, roughness: 0.07, metalness: 0.9, envMapIntensity: 1.2 }),
}[k](), k));
const glowMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(1.9, 0.62, 0.2), side: THREE.DoubleSide, fog: false });
const lampMat = new THREE.MeshBasicMaterial({ vertexColors: true, fog: false });

// afterburner plume: white-hot core, orange mantle, standing shock diamonds
const flameMat = new THREE.ShaderMaterial({
  uniforms: { uTime: atmosU.uTime }, transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, fog: false,
  vertexShader: 'varying float vZ, vL, vF; varying vec2 vA; void main(){ vZ=position.z; vL=length(modelMatrix[2].xyz); vA=position.xy; vec4 mv=modelViewMatrix*vec4(position,1.0); vec3 n=normalize(normalMatrix*normal); vF=abs(dot(n,normalize(mv.xyz))); gl_Position=projectionMatrix*mv; }',
  fragmentShader: `varying float vZ, vL, vF; varying vec2 vA; uniform float uTime;
    void main(){ float ab=smoothstep(2.0,5.0,vL), z=vZ*vL, t=uTime*38.0, fl=0.86+0.14*sin(t+z*2.3)*sin(t*0.61-z*1.7+atan(vA.y,vA.x)*2.0), d=pow(0.5+0.5*cos(z*3.1-0.5),7.0)*exp(-z*0.24);
      float body=pow(max(1.0-vZ,0.0),1.25), core=pow(vF,2.2)*pow(max(1.0-vZ*1.25,0.0),0.8);
      vec3 c=vec3(1.9,0.72,0.20)*body*pow(vF,1.1)*fl+mix(vec3(0.6,0.35,0.2),vec3(3.6,2.5,1.5),ab)*core*fl+vec3(2.6,2.1,1.6)*d*ab*vF*vF+vec3(0.2,0.45,1.5)*exp(-z*1.4)*vF*0.6*ab;
      gl_FragColor=vec4(c,1.0);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }`,
});
const flameGeo = (rx, ry) => once(`f${rx.toFixed(2)}_${ry.toFixed(2)}`, () => { const p = []; for (let i = 0; i <= 12; i++) { const v = i / 12; p.push(new THREE.Vector2(Math.max(0.001, v < 0.12 ? 0.94 + v * 1.2 : 1.084 * (1 - Math.pow((v - 0.12) / 0.88, 1.6))), v)); } const g = new THREE.LatheGeometry(p, 16); g.rotateX(Math.PI / 2); g.scale(rx, ry, 1); g.computeVertexNormals(); return g; });

// ---- markings: squadron number, insignia and tail art laid onto the curved surfaces
const marks = new Map();
function markMaterial(num, light, enemy, emblem, hi) {
  const key = [num, light, enemy, emblem, hi].join(), N = hi ? 512 : 256; if (marks.has(key)) return marks.get(key);
  const cv = document.createElement('canvas'); cv.width = cv.height = N; const g = cv.getContext('2d'); g.scale(N / 512, N / 512); const ink = light ? 'rgba(236,240,243,0.86)' : 'rgba(26,29,34,0.84)';
  g.lineWidth = 12; g.strokeStyle = g.fillStyle = enemy ? 'rgba(176,34,28,0.92)' : ink;
  if (enemy) { g.beginPath(); g.moveTo(128, 18); g.lineTo(238, 128); g.lineTo(128, 238); g.lineTo(18, 128); g.closePath(); g.fill(); g.fillStyle = 'rgba(240,226,190,0.95)'; g.beginPath(); g.moveTo(128, 74); g.lineTo(182, 128); g.lineTo(128, 182); g.lineTo(74, 128); g.closePath(); g.fill(); }
  else { g.beginPath(); g.arc(128, 128, 104, 0, 7); g.stroke(); for (const x of [84, 128, 172]) { g.beginPath(); g.moveTo(x - 17, 58 + Math.abs(x - 128) * 0.35); g.lineTo(x + 17, 58 + Math.abs(x - 128) * 0.35); g.lineTo(x + 6, 196 - Math.abs(x - 128) * 0.5); g.closePath(); g.fill(); } } // three talons in a ring
  if (emblem && emblem !== 'none') { g.save(); g.translate(256, 0); g.scale(4, 4); drawEmblem(g, emblem); g.restore(); }
  g.fillStyle = ink; g.font = '700 236px "Arial Narrow", "Roboto Condensed", Arial, sans-serif'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(num, 256, 394, 480);
  g.globalCompositeOperation = 'destination-out'; for (let i = 0; i < 260; i++) { g.fillStyle = `rgba(0,0,0,${Math.random() * 0.5})`; g.fillRect(Math.random() * 512, Math.random() * 512, Math.random() * 16, 1.5); } // worn paint
  const t = new THREE.CanvasTexture(cv); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4;
  const m = patchAtmos(new THREE.MeshStandardMaterial({ map: t, transparent: true, roughness: 0.6, metalness: 0.1, depthWrite: false, polygonOffset: true, polygonOffsetFactor: -1, polygonOffsetUnits: -2 }), 'mark');
  marks.set(key, m); return m;
}
const CELL = { ins: [0, 0.5, 0.5, 1], emb: [0.5, 0.5, 1, 1], num: [0, 0, 1, 0.5] };
const foilY = (r, s) => { const x = Math.min(1, Math.max(0.001, (s - r[1]) / (r[2] - r[1]))); return 5 * (0.2969 * Math.sqrt(x) - 0.126 * x - 0.3516 * x * x + 0.2843 * x * x * x - 0.1036 * x * x * x * x) * r[r.length - 1]; };
function markGeometry(F, emblem) {
  return once('m' + F.a.L + F.a.wing[0][1] + (emblem ? 'e' : ''), () => {
    const out = { body: [[], [], []], wingR: [[], [], []], wingL: [[], [], []] }, h2 = F.a.L / 2;
    const quad = (dst, cell, n, f, nx, ny) => { const [P, U, I] = out[dst], b = P.length / 3, c = CELL[cell], e0 = f(-0.5, 0), e1 = f(0.5, 0), e2 = f(0, -0.5), e3 = f(0, 0.5), d = [0, 1, 2].map((k) => e1[k] - e0[k]), w = [0, 1, 2].map((k) => e3[k] - e2[k]), out_ = (d[1] * w[2] - d[2] * w[1]) * nx + (d[2] * w[0] - d[0] * w[2]) * ny > 0; /* face outward: markings never show through a thin wing */ for (let i = 0; i <= n; i++) for (let j = 0; j <= n; j++) { const p = f(i / n - 0.5, j / n - 0.5); P.push(p[0], p[1], p[2] - h2); U.push(c[0] + (c[2] - c[0]) * (i / n), c[1] + (c[3] - c[1]) * (j / n)); } for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { const a = b + i * (n + 1) + j; if (out_) I.push(a, a + n + 1, a + 1, a + 1, a + n + 1, a + n + 2); else I.push(a, a + 1, a + n + 1, a + 1, a + n + 2, a + n + 1); } };
    const st = (F.a.swing || {}).st || F.a.wing, x1 = st[st.length - 1][0], big = F.a.big ? 2 : 1, xc = x1 * (F.a.swing ? 0.66 : 0.62), rc = wingAt(st, xc), ch = rc[2] - rc[1], sz = Math.min(1.5 * big, ch * 0.44, x1 * 0.2), sc = rc[1] + ch * 0.45;
    for (const [sg, up, cell] of [[1, 1, 'num'], [-1, 1, 'ins'], [1, -1, 'ins'], [-1, -1, 'num']]) quad(sg > 0 ? 'wingR' : 'wingL', cell, 6, (u, v) => { const w = cell === 'num' ? sz * 1.5 : sz, x = sg * xc + u * w * (up > 0 ? 1 : -1), s = sc - v * (cell === 'num' ? sz * 0.75 : sz), r = wingAt(st, Math.abs(x)); return [x, r[3] + up * (foilY(r, s) + 0.012), s]; }, 0, up);
    for (const f of (F.a.fins || []).slice(0, 1)) for (const sg of [1, -1]) for (const [cell, hf, k] of emblem ? [['num', 0.3, 0.2], ['emb', 0.6, 0.27]] : [['num', 0.42, 0.24]]) { const H = f.st[f.st.length - 1][0], c = (f.cant * Math.PI) / 180, a = Math.min(H * k * (big > 1 ? 0.8 : 1), 1.6), r0 = wingAt(f.st, H * hf), mid = (r0[1] + r0[2]) / 2 - (r0[2] - r0[1]) * 0.04;
      quad('body', cell, 4, (u, v) => { const w = cell === 'num' ? a * 2 : a, h = H * hf + v * a, s = mid - sg * u * w, r = wingAt(f.st, h), t = foilY(r, s) + 0.014; return [sg * (f.x + Math.sin(c) * h + Math.cos(c) * t), f.y + Math.cos(c) * h - Math.sin(c) * t, s]; }, sg * Math.cos(c), -Math.sin(c)); }
    if (!F.a.big) { const s0 = F.a.canopy[0][0] * 1.05 + 0.5; for (const sg of [1, -1]) quad('body', 'num', 4, (u, v) => { const s = s0 - sg * u * 0.72, q = F.bf(s), p = ringPoint(q, 1.62 - (v * 0.36) / Math.max(0.3, q[3])); return [sg * (p[0] + 0.012), p[1], s]; }, sg, 0); }
    const mk = ([P, U, I]) => { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2)); g.setIndex(I); g.computeVertexNormals(); return g; };
    return { body: mk(out.body), wingR: mk(out.wingR), wingL: mk(out.wingL) };
  });
}

export function paintColors(paintId) { return (PAINTS.find((p) => p.id === paintId) || PAINTS[0]).c; }

// sweeps variable-geometry wings; deg is the extra sweep behind fully forward
export function setSweep(mesh, deg) { const w = mesh.userData.swing; if (w) { const a = (deg * Math.PI) / 180; w[0].rotation.y = -a; w[1].rotation.y = a; } }

export function buildJet(jet, look = {}) {
  const colors = look.colors || paintColors(look.paint), id = jet.id, s = jet.shape, hi = !!look.hi, group = new THREE.Group(), flames = [];
  const pat = look.pat || PAT[look.paint] || 'lowvis', add = (g, m, parent = group) => { const o = new THREE.Mesh(g, m); parent.add(o); return o; };
  const real = instanceModel(id, colors), F = airframe(id, hi), G = F.geo, h2 = F.a.L / 2;
  if (real) { group.add(real.object); group.userData.real = true; }
  else {
    const skin = skinMaterial(id, colors, pat, hi);
    add(G.skin, skin);
    for (const k of ['metal', 'dark', 'store', 'cock', 'glassb']) if (G[k]) add(G[k], partMat(k));
    if (G.glow) add(G.glow, glowMat);
    if (G.glass) { const o = add(G.glass, partMat(hi && !F.a.big ? (F.a.gold ? 'glassGold' : 'glass') : 'glassFar')); if (hi && !F.a.big) o.renderOrder = 1; }
    const enemy = !!look.enemy, num = look.num || String(10 + ((id.charCodeAt(0) * 7 + id.length * 13) % 89)), em = look.emblem && look.emblem !== 'none' ? look.emblem : null;
    const M = markGeometry(F, em), mm = markMaterial(num, lum(colors[0]) < 0.36, enemy, em, hi), wings = [];
    if (F.swing) { const { px, ps } = F.a.swing; group.userData.swing = F.swing.map((g, i) => { const sg = i ? -1 : 1, p = new THREE.Group(); p.position.set(sg * px, 0, ps - h2); for (const o of [add(g, skin, p), add(i ? M.wingL : M.wingR, mm, p)]) o.position.set(-sg * px, 0, -(ps - h2)); group.add(p); wings.push(p); return p; }); setSweep(group, 12); }
    else { add(M.wingR, mm); add(M.wingL, mm); }
    add(M.body, mm);
    if (hi) for (const [x, y, z, red] of F.lights) { const o = add(once('lamp' + red, () => { const g = new THREE.SphereGeometry(0.055, 8, 6), n = g.attributes.position.count, c = new Float32Array(n * 3); for (let i = 0; i < n; i++) c.set(red ? [3, 0.15, 0.1] : [0.1, 2.6, 0.7], i * 3); g.setAttribute('color', new THREE.BufferAttribute(c, 3)); return g; }), lampMat, wings.length ? wings[red] : group); o.position.set(x - (wings.length ? wings[red].position.x : 0), y, z - h2 - (wings.length ? wings[red].position.z : 0)); }
  }
  for (const e of F.exits) { const f = add(flameGeo(e.rx * (e.fan ? 0.7 : 1), e.ry * (e.fan ? 0.7 : 1)), flameMat); f.position.set(e.x, e.y, e.z); f.scale.z = 0.01; flames.push(f); }
  if (gfx.shadow) group.traverse((o) => { if (o.isMesh && !flames.includes(o) && !o.material.transparent) { o.castShadow = true; o.receiveShadow = true; } });
  group.userData.flames = flames; group.userData.length = s.L;
  return group;
}

export const BIG_SHAPES = {
  bomber: { id: 'bomber', name: 'B-52 Anvil', tier: 3, shape: frameShape('bomber'), colors: [0x5d6a58, 0x4a5647, 0x2c332b], pat: 'camo' },
  transport: { id: 'transport', name: 'VC-25 Sovereign', tier: 3, shape: frameShape('transport'), colors: [0xeef2f6, 0xdfe5eb, 0x2a57a8], pat: 'squad' },
};
export function buildBig(kind, colors, enemy) {
  const d = BIG_SHAPES[kind];
  return buildJet(d, { colors: colors || d.colors, pat: d.pat, enemy });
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
