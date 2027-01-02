// Lamps on the aircraft: position lights, beacon and strobes from dusk on. All aircraft share one draw call.
import * as THREE from 'three';
import { AF } from './airframes.js';
import { loftOf, bodyRows } from './jetbuild.js';

export const LAMP = { red: 0, green: 1, white: 2, beacon: 3, strobe: 4 };
const TONE = [[1, 0.09, 0.05], [0.08, 1, 0.34], [1, 0.95, 0.85], [1, 0.07, 0.03], [0.92, 0.97, 1]], SIZE = [0.6, 0.6, 0.42, 0.7, 0.82];
const spots = {};
// places in aircraft coordinates (x right, y up, z back from the middle)
export function lampSpots(id) {
  if (spots[id]) return spots[id];
  const a = AF[id], h2 = a.L / 2, w = (a.swing || {}).st || a.wing, t = w[w.length - 1], bf = loftOf(bodyRows(a.body)), P = [], K = [], put = (k, x, y, s) => { P.push(x, y, s - h2); K.push(LAMP[k]); };
  const ts = t[1] + (t[2] - t[1]) * 0.3; put('red', -t[0] - 0.06, t[3], ts); put('green', t[0] + 0.06, t[3], ts); put('strobe', -t[0] - 0.05, t[3], t[2] - 0.05); put('strobe', t[0] + 0.05, t[3], t[2] - 0.05);
  const f = (a.fins || [])[0], m = bf(a.L * 0.46), n = bf(a.L * 0.58); put('beacon', 0, m[1] + m[3] + 0.08, a.L * 0.46); put('beacon', 0, n[1] - n[4] - 0.1, a.L * 0.58);
  if (f) { const r = f.st[f.st.length - 1], c = (f.cant * Math.PI) / 180; for (const sg of f.x ? [1, -1] : [1]) put('white', sg * (f.x + Math.sin(c) * r[0]), f.y + Math.cos(c) * r[0] - 0.1, r[2] + 0.04); } else { const e = bf(a.L); put('white', 0, e[1], a.L + 0.05); }
  return (spots[id] = { pos: new Float32Array(P), kind: K });
}
export function lampGlow(kind, t, ph) { // brightness at a moment; ph sets the aircraft apart
  if (kind === LAMP.beacon) return Math.pow(0.5 + 0.5 * Math.sin((t + ph * 7) * 5.2), 7);
  if (kind === LAMP.strobe) { const q = (t + ph * 5) % 1.35; return q < 0.055 || (q > 0.13 && q < 0.185) ? 1.6 : 0; }
  return 1;
}

const MAX = 360, _v = new THREE.Vector3();
export class Lamps {
  constructor(scene, dark) {
    this.scene = scene; this.dark = dark; const g = (this.geo = new THREE.BufferGeometry()); this.p = new Float32Array(MAX * 3); this.c = new Float32Array(MAX * 4);
    g.setAttribute('position', new THREE.BufferAttribute(this.p, 3).setUsage(THREE.DynamicDrawUsage)); g.setAttribute('tone', new THREE.BufferAttribute(this.c, 4).setUsage(THREE.DynamicDrawUsage));
    this.mat = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, fog: false, uniforms: { uK: { value: 600 } },
      vertexShader: 'attribute vec4 tone; uniform float uK; varying vec3 vC; void main(){ vec4 m=modelViewMatrix*vec4(position,1.0); float d=max(1.0,-m.z), s=uK*tone.w*2.6/d; m.xyz*=1.0-min(0.9/d,0.2); vC=tone.rgb*min(1.0,0.35+s*0.10); gl_PointSize=clamp(s,2.6,70.0); gl_Position=projectionMatrix*m; }',
      fragmentShader: `varying vec3 vC; void main(){ vec2 q=gl_PointCoord*2.0-1.0; float r=dot(q,q), a=exp(-r*16.0)*2.6+exp(-r*3.6)*0.42; a*=smoothstep(1.0,0.5,r); float m=max(vC.r,max(vC.g,vC.b)); a*=m; if(a<0.004) discard; gl_FragColor=vec4(mix(vC/m,vec3(1.0),0.75*exp(-r*30.0))*2.4,min(a,1.0)); // strength goes into alpha: the film look would lift black to a visible box
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
      }` });
    this.points = new THREE.Points(g, this.mat); this.points.frustumCulled = false; this.points.renderOrder = 6; scene.add(this.points);
  }
  update(list, cam, t) {
    let n = 0; const { p, c, dark } = this; this.points.visible = dark > 0.05; if (!this.points.visible) return;
    for (let i = 0; i < list.length && n < MAX - 10; i++) {
      const a = list[i]; if (!a.alive || a.removed || !a.mesh.visible) continue; const d = a.pos.distanceTo(cam); if (d > 11000) continue;
      const S = lampSpots(a.jetId), far = Math.min(1, 1.25 - d / 11000) * dark * 1.5, ph = (i * 0.37) % 1, sw = AF[a.jetId].swing, R = a.mesh.rig.sweep * Math.PI / 180;
      for (let k = 0; k < S.kind.length; k++) {
        const kd = S.kind[k], g = lampGlow(kd, t, ph) * far; if (g <= 0) continue; let x = S.pos[k * 3], z = S.pos[k * 3 + 2];
        if (sw && k < 4) { const sg = Math.sign(x), px = sg * sw.px, pz = sw.ps - AF[a.jetId].L / 2, dx = x - px, dz = z - pz, q = sg * R; x = px + dx * Math.cos(q) - dz * Math.sin(q) * 0; z = pz + dz + Math.abs(dx) * Math.sin(R); x = px + sg * Math.abs(dx) * Math.cos(R); }
        _v.set(x, S.pos[k * 3 + 1], z).applyQuaternion(a.mesh.quaternion).add(a.mesh.position); p[n * 3] = _v.x; p[n * 3 + 1] = _v.y; p[n * 3 + 2] = _v.z; const q = TONE[kd]; c[n * 4] = q[0] * g; c[n * 4 + 1] = q[1] * g; c[n * 4 + 2] = q[2] * g; c[n * 4 + 3] = SIZE[kd]; n++;
      }
    }
    this.geo.setDrawRange(0, n); this.geo.attributes.position.needsUpdate = this.geo.attributes.tone.needsUpdate = true;
  }
  dispose() { this.scene.remove(this.points); this.geo.dispose(); this.mat.dispose(); }
}
