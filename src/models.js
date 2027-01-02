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
  m.defines = { ...m.defines, ...(gfx.maps ? { RELIEF: '' } : {}), ...(gfx.paint ? { FLAKE: gloss ? '0.12' : '0.018' } : {}) };
  m.onBeforeCompile = (s) => {
    s.uniforms.uSkin = { value: skinTexture() };
    s.vertexShader = 'varying vec3 vOP;\n' + s.vertexShader.replace('#include <begin_vertex>', '#include <begin_vertex>\nvOP=position;');
    s.fragmentShader = 'varying vec3 vOP; uniform sampler2D uSkin; float hgt_, rv_;\nfloat fh_(vec3 p){ p=fract(p*0.3183+0.1); p*=17.0; return fract(p.x*p.y*p.z*(p.x+p.y+p.z)); }\n' + s.fragmentShader
      .replace('#include <map_fragment>', 'vec4 sk_=texture2D(map,vMapUv); hgt_=sk_.a; rv_=texture2D(uSkin,vMapUv*vec2(5.0,7.0)).a; diffuseColor.rgb*=sk_.rgb*(0.62+0.485*smoothstep(0.1,0.75,hgt_))*(0.93+0.14*rv_);')
      .replace('#include <roughnessmap_fragment>', '#include <roughnessmap_fragment>\nroughnessFactor=clamp(roughnessFactor*(0.78+0.5*rv_)+(0.7-hgt_)*0.25,0.05,1.0);')
      .replace('#include <normal_fragment_maps>', `
        #ifdef RELIEF // panel gaps and rivets are pressed into the surface from the height stored beside the paint
          { float df_=1.0-smoothstep(45.0,170.0,length(vViewPosition)); if(df_>0.0){ vec2 dh_=vec2(texture2D(map,vMapUv+dFdx(vMapUv)).a-hgt_,texture2D(map,vMapUv+dFdy(vMapUv)).a-hgt_)*0.019*df_;
            vec3 sx_=dFdx(-vViewPosition), sy_=dFdy(-vViewPosition), r1_=cross(sy_,normal), r2_=cross(normal,sx_); float dt_=dot(sx_,r1_)*faceDirection; vec3 gr_=sign(dt_)*(dh_.x*r1_+dh_.y*r2_); normal=normalize(abs(dt_)*normal-gr_); } }
        #endif
        #ifdef FLAKE
          { vec3 f_=floor(vOP*160.0); float df_=1.0-smoothstep(12.0,40.0,length(vViewPosition)); normal=normalize(normal+(vec3(fh_(f_),fh_(f_+7.1),fh_(f_+3.7))-0.5)*FLAKE*df_); }
        #endif`);
  };
  patchAtmos(m, 'skin2' + lvl + phys + gloss); skins.set(key, m);
  return m;
}
// canopy glass: clear when you look straight through it, a mirror of the sky toward its edges and in the sun
const shiny = (o) => { const m = new THREE.MeshStandardMaterial({ transparent: true, depthWrite: false, roughness: 0.05, metalness: 0.95, envMapIntensity: 1.7, ...o }); m.onBeforeCompile = (s) => { s.fragmentShader = s.fragmentShader.replace('#include <opaque_fragment>', '{ float fr_=pow(1.0-abs(dot(normal,normalize(vViewPosition))),2.6), sp_=max(max(outgoingLight.r,outgoingLight.g),outgoingLight.b); diffuseColor.a=clamp(diffuseColor.a+fr_*0.62+smoothstep(0.75,2.0,sp_)*0.5,0.0,0.95); }\n#include <opaque_fragment>'); }; return m; };
const lazy = {}; const once = (k, f) => lazy[k] || (lazy[k] = f());
const partMat = (k) => once('p' + k, () => patchAtmos({
  metal: () => new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.42, metalness: 0.75, side: THREE.DoubleSide }),
  dark: () => new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.9, metalness: 0.1, side: THREE.DoubleSide, envMapIntensity: 0.35 }),
  store: () => new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.5, metalness: 0.15, side: THREE.DoubleSide }),
  cock: () => new THREE.MeshStandardMaterial({ vertexColors: true, roughness: 0.75, metalness: 0.05, side: THREE.DoubleSide }),
  visor: () => new THREE.MeshStandardMaterial({ color: 0x6b3a08, roughness: 0.08, metalness: 0.85, envMapIntensity: 1.6, side: THREE.DoubleSide }),
  glassb: () => new THREE.MeshStandardMaterial({ color: 0x10161c, roughness: 0.05, metalness: 0.9 }),
  glassGold: () => shiny({ color: 0xa87a2c, opacity: 0.30 }),
  glass: () => shiny({ color: 0x7d8d98, opacity: 0.17 }),
  glassFar: () => (gfx.q >= 1 ? shiny({ color: 0x5d6c77, opacity: 0.36 }) : new THREE.MeshStandardMaterial({ color: 0x2c3740, roughness: 0.06, metalness: 0.92, envMapIntensity: 1.3 })),
}[k](), k));
const glowMat = new THREE.MeshBasicMaterial({ color: new THREE.Color(1.9, 0.62, 0.2), side: THREE.DoubleSide, fog: false });
const lampMat = new THREE.MeshBasicMaterial({ vertexColors: true, fog: false });

// afterburner plume: white-hot core, orange mantle, standing shock diamonds
const flameMat = new THREE.ShaderMaterial({
  uniforms: { uTime: atmosU.uTime, uDark: atmosU.uDark }, transparent: true, depthWrite: false, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, fog: false,
  vertexShader: 'varying float vZ, vL, vF; varying vec2 vA; void main(){ vZ=position.z; vL=length(modelMatrix[2].xyz); vA=position.xy; vec4 mv=modelViewMatrix*vec4(position,1.0); vec3 n=normalize(normalMatrix*normal); vF=abs(dot(n,normalize(mv.xyz))); gl_Position=projectionMatrix*mv; }',
  fragmentShader: `varying float vZ, vL, vF; varying vec2 vA; uniform float uTime, uDark;
    void main(){ float ab=smoothstep(2.0,5.0,vL), z=vZ*vL, t=uTime*38.0, fl=0.86+0.14*sin(t+z*2.3)*sin(t*0.61-z*1.7+atan(vA.y,vA.x)*2.0);
      float gap=1.15+0.10*z, dia=pow(0.5+0.5*cos(6.2832*(z/gap)-0.7),6.0)*exp(-z*0.30), body=pow(max(1.0-vZ,0.0),1.9), core=pow(vF,2.6)*exp(-z*mix(1.6,0.55,ab)), soft=pow(vF,1.5);
      vec3 hue=mix(mix(vec3(0.55,0.34,1.5),vec3(1.5,0.46,0.62),smoothstep(0.1,1.9,z)),vec3(1.5,0.52,0.13),smoothstep(1.4,4.6,z)); // violet root, rose middle, ember tail
      vec3 c=mix(vec3(1.5,0.62,0.2)*body*soft*0.9,hue*body*soft*(0.34+0.30*uDark)*fl,ab)+mix(vec3(0.6,0.35,0.2),vec3(1.9,1.35,1.15),ab)*core*fl*0.8+vec3(2.0,1.35,1.3)*dia*ab*pow(vF,3.0)*fl;
      gl_FragColor=vec4(c*mix(mix(1.0,0.55,ab),1.0,uDark),1.0);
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
    const out = { body: [[], [], []], wingR: [[], [], []], wingL: [[], [], []], finR: [[], [], []], finL: [[], [], []] }, h2 = F.a.L / 2;
    const quad = (dst, cell, n, f, nx, ny) => { const [P, U, I] = out[dst], b = P.length / 3, c = CELL[cell], e0 = f(-0.5, 0), e1 = f(0.5, 0), e2 = f(0, -0.5), e3 = f(0, 0.5), d = [0, 1, 2].map((k) => e1[k] - e0[k]), w = [0, 1, 2].map((k) => e3[k] - e2[k]), out_ = (d[1] * w[2] - d[2] * w[1]) * nx + (d[2] * w[0] - d[0] * w[2]) * ny > 0; /* face outward: markings never show through a thin wing */ for (let i = 0; i <= n; i++) for (let j = 0; j <= n; j++) { const p = f(i / n - 0.5, j / n - 0.5); P.push(p[0], p[1], p[2] - h2); U.push(c[0] + (c[2] - c[0]) * (i / n), c[1] + (c[3] - c[1]) * (j / n)); } for (let i = 0; i < n; i++) for (let j = 0; j < n; j++) { const a = b + i * (n + 1) + j; if (out_) I.push(a, a + n + 1, a + 1, a + 1, a + n + 1, a + n + 2); else I.push(a, a + 1, a + n + 1, a + 1, a + n + 2, a + n + 1); } };
    const st = (F.a.swing || {}).st || F.a.wing, x1 = st[st.length - 1][0], big = F.a.big ? 2 : 1, xc = x1 * (F.a.swing ? 0.66 : 0.62), rc = wingAt(st, xc), ch = rc[2] - rc[1], sz = Math.min(1.5 * big, ch * 0.44, x1 * 0.2), sc = rc[1] + ch * 0.45;
    for (const [sg, up, cell] of [[1, 1, 'num'], [-1, 1, 'ins'], [1, -1, 'ins'], [-1, -1, 'num']]) quad(sg > 0 ? 'wingR' : 'wingL', cell, 6, (u, v) => { const w = cell === 'num' ? sz * 1.5 : sz, x = sg * xc + u * w * (up > 0 ? 1 : -1), s = sc - v * (cell === 'num' ? sz * 0.75 : sz), r = wingAt(st, Math.abs(x)); return [x, r[3] + up * (foilY(r, s) + 0.012), s]; }, 0, up);
    for (const f of (F.a.fins || []).slice(0, 1)) for (const sg of [1, -1]) for (const [cell, hf, k] of emblem ? [['num', 0.3, 0.2], ['emb', 0.6, 0.27]] : [['num', 0.42, 0.24]]) { const H = f.st[f.st.length - 1][0], c = (f.cant * Math.PI) / 180, a = Math.min(H * k * (big > 1 ? 0.8 : 1), 1.6), r0 = wingAt(f.st, H * hf), half = cell === 'num' ? a : a / 2, mid = Math.min((r0[1] + r0[2]) / 2 - (r0[2] - r0[1]) * 0.04, r0[1] + (r0[2] - r0[1]) * 0.7 - half); // clear of the rudder
      quad(f.x ? (sg > 0 ? 'finR' : 'finL') : 'body', cell, 4, (u, v) => { const w = cell === 'num' ? a * 2 : a, h = H * hf + v * a, s = mid - sg * u * w, r = wingAt(f.st, h), t = foilY(r, s) + 0.014; return [sg * (f.x + Math.sin(c) * h + Math.cos(c) * t), f.y + Math.cos(c) * h - Math.sin(c) * t, s]; }, sg * Math.cos(c), -Math.sin(c)); }
    if (!F.a.big) { const s0 = F.a.canopy[0][0] * 1.05 + 0.5; for (const sg of [1, -1]) quad('body', 'num', 4, (u, v) => { const s = s0 - sg * u * 0.72, q = F.bf(s), p = ringPoint(q, 1.62 - (v * 0.36) / Math.max(0.3, q[3])); return [sg * (p[0] + 0.012), p[1], s]; }, sg, 0); }
    const mk = ([P, U, I]) => { const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(U, 2)); g.setIndex(I); g.computeVertexNormals(); return g; };
    return Object.fromEntries(Object.entries(out).filter(([, v]) => v[0].length).map(([k, v]) => [k, mk(v)]));
  });
}

// glowing strips that wingmen use to hold formation in the dark: nose sides, rear body and outer fins. Pale green for us, amber for them.
const stripMats = [0x7dff9c, 0xffa94d].map((h) => new THREE.MeshBasicMaterial({ color: h, fog: false, polygonOffset: true, polygonOffsetFactor: -2, polygonOffsetUnits: -4, visible: false })), stripTone = stripMats.map((m) => m.color.clone());
export function setDark(d) { stripMats.forEach((m, i) => { m.visible = d > 0.3; m.color.copy(stripTone[i]).multiplyScalar(0.25 + 1.15 * d); }); }
function stripGeometry(F) {
  return once('strip' + F.id, () => {
    const a = F.a, P = [], h2 = a.L / 2, c0 = a.canopy[0][0], c1 = a.canopy[a.canopy.length - 1][0];
    const side = (s0, s1, y0, y1) => { for (const sg of [1, -1]) for (let i = 0; i < 4; i++) { const A = s0 + ((s1 - s0) * i) / 4, B = s0 + ((s1 - s0) * (i + 1)) / 4, p = [[A, y0], [B, y0], [B, y1], [A, y0], [B, y1], [A, y1]].map(([s, t]) => { const q = ringPoint(F.bf(s), t); return [sg * (q[0] + 0.015), q[1], s - h2]; }); for (const k of sg > 0 ? [0, 1, 2, 3, 4, 5] : [0, 2, 1, 3, 5, 4]) P.push(...p[k]); } };
    side(c0 - 1.15, c0 - 0.1, 1.36, 1.56); side(Math.min(c1 + 0.9, a.L * 0.62), Math.min(c1 + 2.3, a.L * 0.72), 1.28, 1.42);
    for (const f of (a.fins || []).slice(0, 1)) for (const sg of f.x ? [1, -1] : [1, -1]) { const H = f.st[f.st.length - 1][0], c = (f.cant * Math.PI) / 180, h0 = H * 0.70, r = wingAt(f.st, h0), s0 = r[1] + (r[2] - r[1]) * 0.18, s1 = r[1] + (r[2] - r[1]) * 0.62, t = foilY(r, (s0 + s1) / 2) + 0.02, at = (h, s) => [sg * (f.x + Math.sin(c) * h + Math.cos(c) * t), f.y + Math.cos(c) * h - Math.sin(c) * t, s - h2], p = [at(h0, s0), at(h0, s1), at(h0 + 0.13, s1), at(h0 + 0.13, s0)]; for (const k of sg > 0 ? [0, 1, 2, 0, 2, 3] : [0, 2, 1, 0, 3, 2]) P.push(...p[k]); }
    const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); return g;
  });
}

export function paintColors(paintId) { return (PAINTS.find((p) => p.id === paintId) || PAINTS[0]).c; }

// ---- moving parts
const RAD = Math.PI / 180, UP = new THREE.Vector3(0, 1, 0), _qa = new THREE.Quaternion();
const glowLive = new THREE.MeshBasicMaterial({ color: new THREE.Color(1.9, 0.62, 0.2), side: THREE.DoubleSide, fog: false }); // the close-up jet's engine glow follows its throttle

// sweeps variable-geometry wings; deg is the extra sweep behind fully forward
export function setSweep(mesh, deg) { const w = mesh.rig && mesh.rig.swing; if (w) { const a = deg * RAD; w[0].rotation.y = -a; w[1].rotation.y = a; mesh.rig.sweep = deg; } }

// Drives every control surface from what the pilot is asking for.
// c: p = pull (+ nose up), r = roll (+ right), y = yaw (+ right), flap 0..1, brake 0..1, open 0..1 (nozzle), all in body axes
export function poseJet(mesh, c, dt) {
  const R = mesh.rig; if (!R || !R.parts.length) return;
  const k = Math.min(1, dt * 12), { p, r, y } = c, fl = c.flap * (1 - Math.min(1, (R.sweep || 0) / 30)), br = c.brake;
  for (const q of R.parts) {
    const s = q.side; let d = 0, e = 0; // degrees: d + = trailing edge down (or right for fins), e = nozzle swing to the right
    switch (q.job) {
      case 'flap': d = 27 * fl + 24 * br - s * r * 5; break;
      case 'flaperon': d = 20 * fl + 15 * br - s * r * 20; break;
      case 'ail': d = 5 * fl - s * r * 24 - 19 * br; break;
      case 'elevin': d = -p * 16 - s * r * 11 + 20 * br; break;
      case 'elevout': d = -p * 18 - s * r * 20 - 20 * br; break;
      case 'stab': d = -p * 21 - s * r * 10; break;
      case 'can': d = p * 22 - s * r * 6 - 10 * br; break;
      case 'rud': d = y * 22 + r * 5 + s * br * 26; break;
      case 'fin': d = y * 12 + r * 4 + s * br * 12 - (q.vtail ? s * p * 15 : 0); break;
      case 'noz': if (q.tvc) { d = -p * (q.tvc === 'pitch' ? 20 : 16) - s * r * 8; if (q.tvc === '3d') e = y * 12 + r * 3; } break;
    }
    q.d += (d - q.d) * k; q.e += (e - q.e) * k;
    q.o.quaternion.setFromAxisAngle(q.axis, q.d * RAD); if (q.e) q.o.quaternion.premultiply(_qa.setFromAxisAngle(UP, q.e * RAD));
  }
  R.open += (c.open - R.open) * Math.min(1, dt * 3.5);
  for (const q of R.parts) for (const m of q.morph) m.morphTargetInfluences[0] = R.open;
}
// plume and engine glow; heat 0..1 is throttle, ab = afterburner lit
export function burnJet(mesh, heat, ab, flick = 0) {
  const R = mesh.rig, o = R.parts.length ? R.open : 0.6;
  for (const f of R.flames) f.scale.set(...(f.flat ? (ab ? [1, 1.05 + 0.6 * o] : [0.7, 0.7]) : ab ? [0.92 + 0.36 * o, 0.92 + 0.36 * o] : [0.62, 0.62]), ab ? 7.2 + 1.6 * atmosU.uDark.value + flick * 1.1 : 0.3 + heat * 1.3);
  if (R.parts.length) { const g = ab ? 3.4 : 0.35 + heat * 1.1; glowLive.color.setRGB(g, g * 0.36, g * 0.11); }
}
// keeps a cloned jet (the hangar floor reflection) in the same pose
export function pairPose(a, b) {
  const A = [], B = []; a.traverse((o) => A.push(o)); b.traverse((o) => B.push(o));
  const L = a.rig.parts.map((q) => [q.o, B[A.indexOf(q.o)], q.morph.map((m) => [m, B[A.indexOf(m)]])]), S = (a.rig.swing || []).map((o) => [o, B[A.indexOf(o)]]), Fl = a.rig.flames.map((o) => [o, B[A.indexOf(o)]]);
  return () => { for (const [x, z, ms] of L) { z.quaternion.copy(x.quaternion); for (const [m, n] of ms) n.morphTargetInfluences[0] = m.morphTargetInfluences[0]; } for (const [x, z] of S) z.quaternion.copy(x.quaternion); for (const [x, z] of Fl) z.scale.copy(x.scale); };
}

export function buildJet(jet, look = {}) {
  const colors = look.colors || paintColors(look.paint), id = jet.id, s = jet.shape, hi = !!look.hi, group = new THREE.Group();
  const pat = look.pat || PAT[look.paint] || 'lowvis', real = instanceModel(id, colors), F = airframe(id, hi), G = F.geo, h2 = F.a.L / 2;
  const rig = (group.rig = { flames: [], parts: [], swing: null, sweep: 0, open: 0.4 }); // live references stay out of userData, which three copies as JSON when cloning
  // a mount is a pivot placed at a hinge; geometry is modelled in aircraft coordinates, so meshes on it are shifted back
  const mounts = { '': { o: group, at: [0, 0, 0] } };
  const mount = (name, at, parent = '') => { const P = mounts[parent], o = new THREE.Group(); o.position.set(at[0] - P.at[0], at[1] - P.at[1], at[2] - P.at[2]); P.o.add(o); return (mounts[name] = { o, at }).o; };
  const put = (g, m, on = '') => { const M = mounts[on], o = new THREE.Mesh(g, m); o.position.set(-M.at[0], -M.at[1], -M.at[2]); M.o.add(o); return o; };
  if (real) { group.add(real.object); group.userData.real = true; }
  else {
    const skin = skinMaterial(id, colors, pat, hi), matOf = (k) => (k === 'skin' ? skin : k === 'glow' ? (hi ? glowLive : glowMat) : partMat(k));
    for (const k of ['skin', 'metal', 'dark', 'store', 'cock', 'visor', 'glassb', 'glow']) if (G[k]) put(G[k], matOf(k));
    if (G.glass) { const o = put(G.glass, partMat(hi && !F.a.big ? (F.a.gold ? 'glassGold' : 'glass') : 'glassFar')); if (hi && !F.a.big) o.renderOrder = 1; }
    if (F.swing) { const { px, ps } = F.a.swing; rig.swing = [['swR', 1], ['swL', -1]].map(([n, sg], i) => { const o = mount(n, [sg * px, 0, ps - h2]); put(F.swing[i], skin, n); return o; }); }
    for (const p of F.parts) { const o = mount(p.name, p.at, p.parent || ''), ms = p.geo.map(([k, g]) => put(g, matOf(k), p.name)); if (p.tvc) rig.tvc = p.tvc; rig.parts.push({ o, axis: new THREE.Vector3(...p.axis), job: p.job, side: p.side, tvc: p.tvc, vtail: p.vtail, d: 0, e: 0, morph: ms.filter((m) => m.morphTargetInfluences) }); }
    const enemy = !!look.enemy, num = look.num || String(10 + ((id.charCodeAt(0) * 7 + id.length * 13) % 89)), em = look.emblem && look.emblem !== 'none' ? look.emblem : null;
    const M = markGeometry(F, em), mm = markMaterial(num, lum(colors[0]) < 0.36, enemy, em, hi);
    for (const [k, g] of Object.entries(M)) put(g, mm, k === 'wingR' && mounts.swR ? 'swR' : k === 'wingL' && mounts.swL ? 'swL' : mounts[k] ? k : '');
    if (!F.a.big) put(stripGeometry(F), stripMats[enemy ? 1 : 0]);
    if (hi) for (const [x, y, z, red] of F.lights) { const g = once('lamp' + red, () => { const q = new THREE.SphereGeometry(0.055, 8, 6), n = q.attributes.position.count, c = new Float32Array(n * 3); for (let i = 0; i < n; i++) c.set(red ? [3, 0.15, 0.1] : [0.1, 2.6, 0.7], i * 3); q.setAttribute('color', new THREE.BufferAttribute(c, 3)); return q; }), o = put(g, lampMat, mounts.swR ? (red ? 'swL' : 'swR') : ''); o.position.x += x; o.position.y += y; o.position.z += z - h2; }
  }
  for (const e of F.exits) { const on = mounts[e.tag] ? e.tag : '', f = put(flameGeo(e.rx * (e.fan ? 0.7 : 1), e.ry * (e.fan ? 0.7 : 1)), flameMat, on); f.position.x += e.x; f.position.y += e.y; f.position.z += e.z; f.scale.z = 0.01; f.flat = e.rx > e.ry * 1.5; rig.flames.push(f); }
  if (gfx.shadow) group.traverse((o) => { if (o.isMesh && !rig.flames.includes(o) && !o.material.transparent) { o.castShadow = true; o.receiveShadow = true; } });
  group.userData.length = s.L; setSweep(group, 12);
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
