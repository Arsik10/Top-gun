// Particles (smoke / fire), tracer rendering.
import * as THREE from 'three';
import { gfx, atmosU, ATMOS } from './gfx.js';

const VERT = `
attribute float size, rot; attribute vec4 pcolor; varying vec4 vColor; varying vec3 vWPos; varying vec2 vR; uniform float scale;
void main(){ vColor = pcolor; vWPos = position; vR = vec2(cos(rot), sin(rot)); vec4 mv = modelViewMatrix * vec4(position,1.0);
  gl_PointSize = min(512.0, size * scale / max(1.0,-mv.z)); gl_Position = projectionMatrix * mv; }`;
const FRAG = `
varying vec4 vColor; varying vec3 vWPos; varying vec2 vR; uniform sampler2D map; uniform float boost; ${ATMOS}
void main(){ vec2 q = gl_PointCoord - 0.5; vec4 t = texture2D(map, clamp(vec2(q.x*vR.x - q.y*vR.y, q.x*vR.y + q.y*vR.x) + 0.5, 0.0, 1.0)); if (t.a*vColor.a < 0.008) discard;
  vec3 c = pow(vColor.rgb, vec3(2.2)) * t.rgb * boost;
  #ifdef LIT // treat each puff as a small volume: round normal, self-shadowing, light leaking through thin edges
    vec2 p = q*2.0*vec2(1.0,-1.0); vec3 n = normalize(vec3(p + (t.rg - 0.8)*1.4, sqrt(max(0.05, 1.0 - dot(p,p))))); vec3 S = normalize((viewMatrix*vec4(uSunDir,0.0)).xyz), V = normalize(vWPos - cameraPosition);
    float d = dot(n, S)*0.5 + 0.5, thin = 1.0 - t.a, back = pow(max(dot(V, uSunDir), 0.0), 5.0);
    c *= mix(skyLut(vec3(V.x,0.6,V.z))*0.8 + 0.06, uSunCol*1.35, d*d*(1.0-0.5*uHaze.z)); c += uSunCol*back*thin*(0.15 + c)*1.6;
  #endif
  #ifndef GLOW
    vec4 ae = aerial(vWPos, cameraPosition); c = c*ae.a + ae.rgb;
  #endif
  gl_FragColor = vec4(c, vColor.a * t.a * smoothstep(9.0, 45.0, distance(vWPos, cameraPosition)));
  #include <tonemapping_fragment>
  #include <colorspace_fragment>
}`;
let puffTex = null;
function puffTexture() {
  if (puffTex) return puffTex;
  const cv = document.createElement('canvas'); cv.width = cv.height = 128;
  const g = cv.getContext('2d');
  for (let i = 0; i < 26; i++) { // overlapping soft blobs give a billowy outline
    const a = Math.random() * 6.28, r = Math.random() * 30, x = 64 + Math.cos(a) * r, y = 64 + Math.sin(a) * r, s = 16 + Math.random() * 18;
    const gr = g.createRadialGradient(x, y, 0, x, y, s);
    const v = 200 + Math.round(Math.random() * 55);
    gr.addColorStop(0, `rgba(${v},${v},${v},0.5)`); gr.addColorStop(1, `rgba(${v},${v},${v},0)`);
    g.fillStyle = gr; g.fillRect(0, 0, 128, 128);
  }
  puffTex = new THREE.CanvasTexture(cv);
  return puffTex;
}

class Particles {
  constructor(scene, max, additive) {
    this.max = max; this.n = 0; this.head = 0;
    this.pos = new Float32Array(max * 3); this.vel = new Float32Array(max * 3);
    this.col = new Float32Array(max * 4); this.size = new Float32Array(max);
    this.life = new Float32Array(max); this.maxLife = new Float32Array(max);
    this.s0 = new Float32Array(max); this.s1 = new Float32Array(max); this.a0 = new Float32Array(max);
    this.drag = new Float32Array(max); this.grav = new Float32Array(max);
    const g = new THREE.BufferGeometry();
    g.setAttribute('position', new THREE.BufferAttribute(this.pos, 3));
    g.setAttribute('pcolor', new THREE.BufferAttribute(this.col, 4));
    g.setAttribute('size', new THREE.BufferAttribute(this.size, 1));
    const rot = new Float32Array(max); for (let i = 0; i < max; i++) rot[i] = Math.random() * 6.283;
    g.setAttribute('rot', new THREE.BufferAttribute(rot, 1));
    this.mat = new THREE.ShaderMaterial({
      vertexShader: VERT, fragmentShader: FRAG, defines: additive ? { GLOW: '' } : gfx.smoke ? { LIT: '' } : {}, uniforms: { ...atmosU, scale: { value: 600 }, map: { value: puffTexture() }, boost: { value: additive ? 2.6 : 1 } },
      transparent: true, depthWrite: false, blending: additive ? THREE.AdditiveBlending : THREE.NormalBlending,
    });
    this.points = new THREE.Points(g, this.mat);
    this.points.frustumCulled = false;
    this.points.renderOrder = additive ? 6 : 5;
    scene.add(this.points);
    this.scene = scene;
  }
  emit(x, y, z, vx, vy, vz, life, s0, s1, r, g, b, a, drag = 0, grav = 0) {
    const i = this.head; this.head = (this.head + 1) % this.max;
    this.pos[i * 3] = x; this.pos[i * 3 + 1] = y; this.pos[i * 3 + 2] = z;
    this.vel[i * 3] = vx; this.vel[i * 3 + 1] = vy; this.vel[i * 3 + 2] = vz;
    this.col[i * 4] = r; this.col[i * 4 + 1] = g; this.col[i * 4 + 2] = b; this.col[i * 4 + 3] = a;
    this.life[i] = life; this.maxLife[i] = life; this.s0[i] = s0; this.s1[i] = s1; this.a0[i] = a;
    this.drag[i] = drag; this.grav[i] = grav; this.size[i] = s0;
  }
  update(dt) {
    const { pos, vel, life, maxLife, col, size } = this;
    for (let i = 0; i < this.max; i++) {
      if (life[i] <= 0) continue;
      life[i] -= dt;
      if (life[i] <= 0) { size[i] = 0; col[i * 4 + 3] = 0; continue; }
      const t = 1 - life[i] / maxLife[i];
      const d = Math.max(0, 1 - this.drag[i] * dt);
      vel[i * 3] *= d; vel[i * 3 + 1] = vel[i * 3 + 1] * d - this.grav[i] * dt; vel[i * 3 + 2] *= d;
      pos[i * 3] += vel[i * 3] * dt; pos[i * 3 + 1] += vel[i * 3 + 1] * dt; pos[i * 3 + 2] += vel[i * 3 + 2] * dt;
      size[i] = this.s0[i] + (this.s1[i] - this.s0[i]) * t;
      col[i * 4 + 3] = this.a0[i] * (1 - t * t);
    }
    const g = this.points.geometry;
    g.attributes.position.needsUpdate = true; g.attributes.pcolor.needsUpdate = true; g.attributes.size.needsUpdate = true;
  }
  clear() { this.life.fill(0); this.size.fill(0); }
  dispose() { this.scene.remove(this.points); this.points.geometry.dispose(); this.mat.dispose(); }
}

// Wingtip vapour: every trail is a continuous camera-facing strip, all of them in one mesh and one draw call.
const RIBS = 46, RPTS = 48;
class Ribbons {
  constructor(scene) {
    const nv = RIBS * RPTS * 2, side = new Float32Array(nv), idx = new Uint16Array(RIBS * (RPTS - 1) * 6);
    this.pos = new Float32Array(nv * 3); this.col = new Float32Array(nv * 4);
    for (let i = 0; i < nv; i++) side[i] = i % 2 ? 1 : -1;
    for (let r = 0, k = 0; r < RIBS; r++) for (let i = 0; i < RPTS - 1; i++) { const a = (r * RPTS + i) * 2; idx.set([a, a + 1, a + 2, a + 1, a + 3, a + 2], k); k += 6; }
    const g = (this.geo = new THREE.BufferGeometry());
    g.setAttribute('position', new THREE.BufferAttribute(this.pos, 3).setUsage(THREE.DynamicDrawUsage)); g.setAttribute('rcol', new THREE.BufferAttribute(this.col, 4).setUsage(THREE.DynamicDrawUsage)); g.setAttribute('side', new THREE.BufferAttribute(side, 1)); g.setIndex(new THREE.BufferAttribute(idx, 1));
    this.mat = new THREE.ShaderMaterial({ transparent: true, depthWrite: false, side: THREE.DoubleSide, defines: gfx.smoke ? { LIT: '' } : {}, uniforms: { ...atmosU },
      vertexShader: 'attribute vec4 rcol; attribute float side; varying vec4 vC; varying float vS; varying vec3 vW; void main(){ vC = rcol; vS = side; vW = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0); }',
      fragmentShader: `varying vec4 vC; varying float vS; varying vec3 vW; ${ATMOS}
        void main(){ float k = 1.0 - vS * vS; vec3 c = pow(vC.rgb, vec3(2.2));
        #ifdef LIT
          vec3 V = normalize(vW - cameraPosition); c *= skyLut(vec3(V.x, 0.6, V.z)) * 0.7 + uSunCol * 0.75;
        #endif
        vec4 ae = aerial(vW, cameraPosition); c = c * ae.a + ae.rgb;
        gl_FragColor = vec4(c, vC.a * k * k * smoothstep(5.0, 26.0, distance(vW, cameraPosition)));
        #include <tonemapping_fragment>
        #include <colorspace_fragment>
        }` });
    this.mesh = new THREE.Mesh(g, this.mat); this.mesh.frustumCulled = false; this.mesh.renderOrder = 4; scene.add(this.mesh); this.scene = scene;
    this.list = []; this.t = 0;
  }
  // moves the live end of a trail to (x, y, z); a = strength there, 0 = none. Returns the trail to pass in next time.
  feed(o, x, y, z, c, a, life, gap = 9, width = 0.16, grow = 1.15) { // gap: metres between the points that stay behind
    if (!o || o.dead) { if (a <= 0 || this.list.length >= RIBS) return null; o = { p: new Float32Array(RPTS * 5), n: 0, r: c.r, g: c.g, b: c.b, life, dead: false, gap: gap * gap, w: width, grow }; this.list.push(o); }
    const p = o.p; let n = o.n;
    if (n >= 2) { // the last point rides on the wingtip until it is far enough from the one before
      const i = (n - 1) * 5, j = i - 5, dx = p[i] - p[j], dy = p[i + 1] - p[j + 1], dz = p[i + 2] - p[j + 2];
      if (dx * dx + dy * dy + dz * dz < o.gap || (a <= 0 && p[j + 3] <= 0)) { p[i] = x; p[i + 1] = y; p[i + 2] = z; p[i + 3] = a; p[i + 4] = 0; return o; }
      if (n === RPTS) { p.copyWithin(0, 5); n--; }
    }
    p.set([x, y, z, a, 0], n * 5); o.n = n + 1; return o;
  }
  draw(cam, dt) {
    const { pos, col, list } = this; let k = 0;
    for (const o of list) {
      const p = o.p; let cut = 0;
      for (let i = 0; i < o.n; i++) { p[i * 5 + 4] += dt / o.life; if (p[i * 5 + 4] >= 1) cut = i + 1; }
      if (cut) { p.copyWithin(0, cut * 5, o.n * 5); o.n -= cut; }
      if (o.n < 1) { o.dead = true; continue; }
      const base = k++ * RPTS * 2;
      for (let i = 0; i < RPTS; i++) {
        const q = Math.min(i, o.n - 1), e = q * 5, f = Math.min(q + 1, o.n - 1) * 5, b = Math.max(q - 1, 0) * 5, x = p[e], y = p[e + 1], z = p[e + 2];
        const tx = p[f] - p[b], ty = p[f + 1] - p[b + 1], tz = p[f + 2] - p[b + 2], vx = x - cam.x, vy = y - cam.y, vz = z - cam.z;
        let nx = ty * vz - tz * vy, ny = tz * vx - tx * vz, nz = tx * vy - ty * vx; const l = Math.hypot(nx, ny, nz) || 1, age = p[e + 4], w = Math.max(o.w + o.grow * age, Math.hypot(vx, vy, vz) * 0.0011) / l;
        nx *= w; ny *= w; nz *= w; const v = (base + i * 2) * 3, c = (base + i * 2) * 4, a = p[e + 3] * (1 - age) * (1 - age);
        pos[v] = x - nx; pos[v + 1] = y - ny; pos[v + 2] = z - nz; pos[v + 3] = x + nx; pos[v + 4] = y + ny; pos[v + 5] = z + nz;
        col[c] = col[c + 4] = o.r; col[c + 1] = col[c + 5] = o.g; col[c + 2] = col[c + 6] = o.b; col[c + 3] = col[c + 7] = a;
      }
    }
    if (list.some((o) => o.dead)) this.list = list.filter((o) => !o.dead);
    this.mesh.visible = k > 0; this.geo.setDrawRange(0, k * (RPTS - 1) * 6);
    for (const [n, s] of [['position', 3], ['rcol', 4]]) { const at = this.geo.attributes[n]; at.clearUpdateRanges(); at.addUpdateRange(0, k * RPTS * 2 * s); at.needsUpdate = true; }
  }
  dispose() { this.scene.remove(this.mesh); this.geo.dispose(); this.mat.dispose(); }
}

const rnd = (a = 1) => (Math.random() - 0.5) * 2 * a;

export class FX {
  constructor(scene, quality = 1) {
    this.q = quality;
    this.smoke = new Particles(scene, quality >= 1 ? 2200 : 1100, false);
    this.fire = new Particles(scene, quality >= 1 ? 1600 : 800, true);
    this.scene = scene; this.ribbons = new Ribbons(scene);
    // tracers
    this.maxB = 700;
    const bg = new THREE.BoxGeometry(0.35, 0.35, 1).translate(0, 0, 0.5);
    this.tracers = new THREE.InstancedMesh(bg, new THREE.MeshBasicMaterial({ color: 0xffffff, fog: false, toneMapped: gfx.post }), this.maxB);
    this.tracers.frustumCulled = false; this.tracers.count = 0;
    this.tracers.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    this.tracers.setColorAt(0, new THREE.Color(1, 1, 1));
    scene.add(this.tracers);
    this._m = new THREE.Matrix4(); this._q = new THREE.Quaternion(); this._s = new THREE.Vector3(); this._d = new THREE.Vector3();
    this._c = [new THREE.Color(2.6, 2.2, 1.0), new THREE.Color(2.8, 0.9, 0.5)];
  }
  setViewport(h, fov) { const s = h / (2 * Math.tan((fov * Math.PI) / 360)); this.smoke.mat.uniforms.scale.value = s; this.fire.mat.uniforms.scale.value = s; }
  update(dt) { this.smoke.update(dt); this.fire.update(dt); }

  drawBullets(b) {
    const n = Math.min(b.n, this.maxB);
    const Z = new THREE.Vector3(0, 0, 1);
    for (let i = 0; i < n; i++) {
      this._d.set(b.vx[i], b.vy[i], b.vz[i]).normalize();
      this._q.setFromUnitVectors(Z, this._d);
      this._s.set(1, 1, 22);
      this._m.compose(this._d.clone().multiplyScalar(-22).add(new THREE.Vector3(b.x[i], b.y[i], b.z[i])), this._q, this._s);
      this.tracers.setMatrixAt(i, this._m);
      this.tracers.setColorAt(i, this._c[b.team[i]]);
    }
    this.tracers.count = n;
    this.tracers.instanceMatrix.needsUpdate = true;
    if (this.tracers.instanceColor) this.tracers.instanceColor.needsUpdate = true;
  }

  explosion(p, size = 1) {
    if (gfx.smoke) for (let i = 0; i < 7; i++) this.smoke.emit(p.x + rnd(6 * size), p.y + rnd(6 * size), p.z + rnd(6 * size), rnd(9 * size), 5 + rnd(6), rnd(9 * size), 5 + Math.random() * 3, 34 * size, 120 * size, 0.30, 0.28, 0.27, 0.55, 0.9, -1.5);
    const n = Math.round((this.q >= 1 ? 16 : 9) * Math.min(2, size));
    for (let i = 0; i < n; i++) {
      const sp = 22 * size;
      this.fire.emit(p.x + rnd(3 * size), p.y + rnd(3 * size), p.z + rnd(3 * size), rnd(sp), rnd(sp) + sp * 0.3, rnd(sp), 0.5 + Math.random() * 0.6, 14 * size, 46 * size, 1, 0.55 + Math.random() * 0.3, 0.15, 0.9, 2.5);
    }
    for (let i = 0; i < n; i++) {
      const sp = 16 * size;
      this.smoke.emit(p.x + rnd(5 * size), p.y + rnd(5 * size), p.z + rnd(5 * size), rnd(sp), rnd(sp) + 6, rnd(sp), 2 + Math.random() * 2.5, 20 * size, 80 * size, 0.12, 0.12, 0.13, 0.75, 1.2, -2);
    }
    this.fire.emit(p.x, p.y, p.z, 0, 0, 0, 0.18, 120 * size, 200 * size, 1, 0.95, 0.8, 1);
    for (let i = 0; i < 8; i++) this.fire.emit(p.x, p.y, p.z, rnd(70 * size), rnd(70 * size) + 20, rnd(70 * size), 0.8 + Math.random(), 5, 2, 1, 0.8, 0.4, 1, 0.8, 30);
  }
  spark(p) {
    for (let i = 0; i < 3; i++) this.fire.emit(p.x, p.y, p.z, rnd(30), rnd(30), rnd(30), 0.2 + Math.random() * 0.2, 5, 1, 1, 0.9, 0.5, 1);
    this.smoke.emit(p.x, p.y, p.z, rnd(5), rnd(5), rnd(5), 0.5, 4, 12, 0.3, 0.3, 0.3, 0.5);
  }
  dust(p) {
    for (let i = 0; i < 2; i++) this.smoke.emit(p.x, p.y + 1, p.z, rnd(8), 6 + Math.random() * 8, rnd(8), 0.9, 6, 22, 0.62, 0.55, 0.45, 0.6, 1.5);
  }
  flak(p) {
    this.fire.emit(p.x, p.y, p.z, 0, 0, 0, 0.12, 40, 60, 1, 0.8, 0.5, 1);
    for (let i = 0; i < 4; i++) this.smoke.emit(p.x + rnd(6), p.y + rnd(6), p.z + rnd(6), rnd(6), rnd(6), rnd(6), 2.5, 22, 50, 0.1, 0.1, 0.1, 0.7, 1);
  }
  trail(p, r, g, b, size = 5, life = 1.6, a = 0.5) {
    this.smoke.emit(p.x + rnd(0.6), p.y + rnd(0.6), p.z + rnd(0.6), rnd(1.5), rnd(1.5), rnd(1.5), life, size, size * 3.2, r, g, b, a, 0.5);
  }
  flame(p, size = 6) {
    this.fire.emit(p.x + rnd(1), p.y + rnd(1), p.z + rnd(1), rnd(3), rnd(3) + 2, rnd(3), 0.35, size, size * 2.2, 1, 0.5 + Math.random() * 0.3, 0.12, 0.9, 1);
  }
  glow(p, size, r, g, b) { this.fire.emit(p.x, p.y, p.z, 0, 0, 0, 0.06, size, size, r, g, b, 1); }
  splash(p) {
    for (let i = 0; i < 6; i++) this.smoke.emit(p.x + rnd(4), 1, p.z + rnd(4), rnd(10), 18 + Math.random() * 20, rnd(10), 1.2, 8, 26, 0.9, 0.95, 1, 0.7, 0.5, 30);
  }
  dispose() { this.smoke.dispose(); this.fire.dispose(); this.ribbons.dispose(); this.scene.remove(this.tracers); this.tracers.geometry.dispose(); this.tracers.material.dispose(); }
}
