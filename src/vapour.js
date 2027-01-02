// Vapour: clouds over the wings in hard turns, the cone around Mach 1, trails in the cold.
import * as THREE from 'three';
import { AF } from './airframes.js';
import { loftOf, bodyRows, wingAt } from './jetbuild.js';
import { atmosU, ATMOS } from './gfx.js';
import { cloudU } from './clouds.js';

const ss = (a, b, x) => { const t = Math.min(1, Math.max(0, (x - a) / (b - a))); return t * t * (3 - 2 * t); };
export const moist = (y) => 1 - 0.88 * ss(3500, 11000, y);
export const wingVapour = (g, v, y) => ss(3.6, 8.2, Math.abs(g)) * ss(95, 210, v) * moist(y);
export const coneVapour = (mach, y) => Math.exp(-(((mach - 1.0) / 0.042) ** 2)) * (0.35 + 0.65 * moist(y));
export const contrail = (y) => ss(7200, 9000, y);

// one mesh per aircraft type: two sheets over each wing and a flared skirt around the body, told apart by attribute "part"
const shapes = {};
function shape(id) {
  if (shapes[id]) return shapes[id];
  const a = AF[id], h2 = a.L / 2, P = [], Q = [], I = [], w = a.wing, sw = (a.swing || {}).st, tip = (sw || w)[(sw || w).length - 1], x1 = tip[0] * (sw ? 0.8 : 1), x0 = Math.max(0.25, w[0][0] * 0.8);
  const put = (x, y, s, u, v, part) => { P.push(x, y, s - h2); Q.push(u, v, part); }, mesh = (n, m, b) => { for (let i = 0; i < n; i++) for (let j = 0; j < m; j++) { const k = b + i * (m + 1) + j; I.push(k, k + m + 1, k + 1, k + 1, k + m + 1, k + m + 2); } };
  const sec = (x) => { if (!sw || x < w[w.length - 1][0]) return wingAt(w, Math.min(x, w[w.length - 1][0])); return wingAt(sw, Math.max(x, sw[0][0])); };
  for (const sg of [1, -1]) for (const layer of [0, 1]) { const b = P.length / 3, n = 9, m = 7; for (let i = 0; i <= n; i++) { const f = i / n, x = x0 + (x1 * 0.97 - x0) * f, r = sec(x), c = r[2] - r[1]; for (let j = 0; j <= m; j++) { const q = j / m, s = r[1] + c * (0.14 + q * (1.25 + layer * 0.25)) + 0.2; put(sg * x, r[3] + r[r.length - 1] * 0.5 + 0.10 + (0.22 + 0.34 * layer) * Math.sin(Math.min(1, q * 1.25) * Math.PI * 0.62) * (1 - f * 0.55) * Math.min(1, c / 3), s, f, q, layer); } } mesh(n, m, b); }
  const bf = loftOf(bodyRows(a.body)), n = 7, m = 28; for (const [sA, sB, R, sh] of [[a.L * 0.44, a.L * 0.80, Math.min(x1 * 0.80, 4.6), 0], [a.L * 0.50, a.L * 0.84, Math.min(x1 * 0.66, 3.8), 0.31], [a.L * 0.56, a.L * 0.86, Math.min(x1 * 0.5, 3.0), 0.67]]) { const b = P.length / 3; for (let i = 0; i <= n; i++) { const f = i / n, s = sA + (sB - sA) * f, q = bf(Math.min(s, a.L)), r0 = Math.max(q[2], (q[3] + q[4]) / 2) * 1.05, r = r0 + (R - r0) * Math.pow(f, 0.72); for (let j = 0; j <= m; j++) { const t = (j / m) * Math.PI * 2; put(Math.sin(t) * r, q[1] * (1 - f) + Math.cos(t) * r, s, j / m + sh, f, 2); } } mesh(n, m, b); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(P, 3)); g.setAttribute('q', new THREE.Float32BufferAttribute(Q, 3)); g.setIndex(I); g.computeVertexNormals(); return (shapes[id] = g);
}

const mat = () => new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, fog: false, uniforms: { ...atmosU, uNoise: cloudU.uNoise, uA: { value: new THREE.Vector2() }, uS: { value: 0 } },
  vertexShader: 'attribute vec3 q; varying vec3 vQ, vN, vP; void main(){ vQ=q; vN=normalize(mat3(modelMatrix)*normal); vec4 w=modelMatrix*vec4(position,1.0); vP=w.xyz; gl_Position=projectionMatrix*viewMatrix*w; }',
  fragmentShader: `varying vec3 vQ, vN, vP; uniform sampler2D uNoise; uniform vec2 uA; uniform float uS;\n${ATMOS}
    void main(){ bool cone=vQ.z>1.5; float a; vec3 V=normalize(vP-cameraPosition); float rim=abs(dot(normalize(vN),V));
      if(cone){ float n=texture2D(uNoise,vec2(vQ.x*3.0,vQ.y*0.35-uS*1.7)).g*0.6+texture2D(uNoise,vec2(vQ.x*7.0+0.3,vQ.y*0.9-uS*2.6)).b*0.4; a=uA.y*smoothstep(0.0,0.30,vQ.y)*smoothstep(1.02,0.80,vQ.y+(n-0.5)*0.35)*(0.42+0.58*pow(1.0-rim,1.2))*(0.55+0.9*n)*0.9; }
      else { float n=texture2D(uNoise,vec2(vQ.x*0.9+vQ.z*0.37,vQ.y*0.55-uS)).g*0.55+texture2D(uNoise,vec2(vQ.x*2.3,vQ.y*1.1-uS*1.8)).b*0.45; float body=smoothstep(0.0,0.22,vQ.y)*smoothstep(1.0,0.45,vQ.y)*smoothstep(1.0,0.72,vQ.x)*smoothstep(-0.02,0.10,vQ.x); a=uA.x*body*smoothstep(0.62-0.50*uA.x,1.02-0.42*uA.x,n+0.30*(1.0-vQ.x)+0.12)*0.95; }
      if(a<0.01) discard; float mu=max(dot(V,uSunDir),0.0); vec3 c=skyLut(vec3(V.x,0.6,V.z))*0.60+uSunCol*(0.72+1.1*pow(mu,5.0)); gl_FragColor=vec4(c,min(a,0.92));
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
    }` });

// where trails leave the aircraft: engine exits and wing roots
const places = {};
export function places_(id) {
  if (!places[id]) { const a = AF[id], h2 = a.L / 2, w = a.wing, r = wingAt(w, Math.min(w[w.length - 1][0], w[1][0] * 1.1)); places[id] = { exits: a.noz.flatMap((n) => (n.x ? [1, -1] : [1]).map((g) => ({ x: g * n.x, y: n.y, z: n.s1 - h2 }))), root: [r[0], r[3] + r[r.length - 1] * 0.5, r[1] + (r[2] - r[1]) * 0.2 - h2] }; }
  return places[id];
}

// keeps the vapour of one aircraft; feed() once per frame after it has been placed
export class Vapour {
  constructor(a) { this.a = a; this.wing = 0; this.cone = 0; this.left = 0; this.was = a.mach || 0; this.mesh = null; this.flow = 0; }
  feed(dt, boom) { // returns true in the moment the aircraft breaks the sound barrier
    const a = this.a, y = a.pos.y, M = a.mach || 0, k = Math.min(1, dt * 7); this.wing += (wingVapour(a.gload, a.speed, y) - this.wing) * k;
    let hit = false; if (this.was < 1 && M >= 1 && this.left <= 0) { hit = true; this.left = 2.6; } if (Math.abs(M - 1) > 0.09) this.left = Math.min(this.left, 0); this.was = M; if (this.left > 0) this.left -= dt;
    const c = this.left > 0 || M < 1 ? coneVapour(M, y) * (M < 1 ? 1 : Math.min(1, this.left)) : 0; this.cone += (c - this.cone) * Math.min(1, dt * 9); void boom;
    const on = this.wing > 0.03 || this.cone > 0.03; if (!on) { if (this.mesh) this.mesh.visible = false; return hit; }
    if (!this.mesh) { this.mesh = new THREE.Mesh(shape(a.jetId), mat()); this.mesh.frustumCulled = false; this.mesh.renderOrder = 4; a.mesh.add(this.mesh); }
    this.flow += dt * a.speed * 0.016; this.mesh.visible = true; this.mesh.material.uniforms.uA.value.set(this.wing, this.cone); this.mesh.material.uniforms.uS.value = this.flow % 1000; return hit;
  }
  dispose() { if (this.mesh) { this.mesh.material.dispose(); if (this.mesh.parent) this.mesh.parent.remove(this.mesh); this.mesh = null; } }
}
