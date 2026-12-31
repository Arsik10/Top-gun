// Procedural terrain, sky, clouds and lighting.
import * as THREE from 'three';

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

export function canyonCenter(z) {
  return 1500 * Math.sin(z / 2700) + 600 * Math.sin(z / 950 + 1.3);
}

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
      return 150 + n * 500 + r * r * 2100 * sstep(0.25, 0.7, n);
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
      const plateau = 950 + (fbm(x / 3000, z / 3000, seed, 4) - 0.5) * 320;
      const d = Math.abs(x - canyonCenter(z));
      const wall = sstep(150, 560, d + (fbm(x / 500, z / 500, seed + 3, 2) - 0.5) * 160);
      const floor = 60 + sstep(0, 150, d) * 40;
      return lerp(floor, plateau, wall);
    },
    color(h, slope, c) {
      if (h < 75) c.setHex(0x3d7f8f);
      else if (h < 110) c.setHex(0x8a9a5a);
      else {
        const band = Math.floor(h / 70) % 3;
        c.setHex(band === 0 ? 0xb5623a : band === 1 ? 0xc8804c : 0x9c4f30);
        if (slope < 0.25 && h > 800) c.setHex(0xc9935d);
      }
    },
  },
};
const TMP = new THREE.Color();

export const TIMES = {
  day: { top: 0x2f6fc4, horizon: 0xa9cdea, sun: 0xfff4dd, amb: 1.0, sunI: 1.9, dir: [0.4, 0.8, 0.3], fogFar: 24000 },
  dawn: { top: 0x3a5a9a, horizon: 0xf2b98a, sun: 0xffc48a, amb: 0.8, sunI: 1.7, dir: [0.8, 0.28, 0.4], fogFar: 20000 },
  dusk: { top: 0x2a2f66, horizon: 0xe8875a, sun: 0xff9a5a, amb: 0.7, sunI: 1.5, dir: [-0.8, 0.22, -0.3], fogFar: 19000 },
  overcast: { top: 0x6f7f8f, horizon: 0xb5bfc7, sun: 0xdfe6ee, amb: 1.15, sunI: 0.9, dir: [0.2, 0.9, 0.2], fogFar: 15000 },
};

let detailTex = null;
function getDetailTexture() {
  if (detailTex) return detailTex;
  const N = 256, cv = document.createElement('canvas'); cv.width = cv.height = N;
  const g = cv.getContext('2d'), img = g.createImageData(N, N);
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
    // tileable multi-scale noise
    let v = 0, a = 0.5, f = 4;
    for (let o = 0; o < 4; o++) {
      const px = (x / N) * f, py = (y / N) * f, ix = Math.floor(px), iy = Math.floor(py), fx = px - ix, fy = py - iy;
      const h = (i, j) => hash(((i % f) + f) % f, ((j % f) + f) % f, 90 + o);
      const ux = fx * fx * (3 - 2 * fx), uy = fy * fy * (3 - 2 * fy);
      v += a * (h(ix, iy) * (1 - ux) * (1 - uy) + h(ix + 1, iy) * ux * (1 - uy) + h(ix, iy + 1) * (1 - ux) * uy + h(ix + 1, iy + 1) * ux * uy);
      a *= 0.5; f *= 2;
    }
    const c = Math.round(150 + v * 110 + (hash(x, y, 5) - 0.5) * 26);
    const k = (y * N + x) * 4;
    img.data[k] = img.data[k + 1] = img.data[k + 2] = Math.max(0, Math.min(255, c)); img.data[k + 3] = 255;
  }
  g.putImageData(img, 0, 0);
  detailTex = new THREE.CanvasTexture(cv);
  detailTex.wrapS = detailTex.wrapT = THREE.RepeatWrapping; detailTex.colorSpace = THREE.SRGBColorSpace; detailTex.anisotropy = 4;
  return detailTex;
}
let waterTex = null;
function getWaterNormals() {
  if (waterTex) return waterTex;
  const N = 256, cv = document.createElement('canvas'); cv.width = cv.height = N;
  const g = cv.getContext('2d'), img = g.createImageData(N, N);
  // tileable value-noise height field (no regular pattern, so no moire)
  const F = new Float32Array(N * N);
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
    let v = 0, amp = 0.5, f = 6;
    for (let o = 0; o < 4; o++) {
      const px = (x / N) * f, py = (y / N) * f, ix = Math.floor(px), iy = Math.floor(py), fx = px - ix, fy = py - iy;
      const h = (i, j) => hash(((i % f) + f) % f, ((j % f) + f) % f, 40 + o);
      const ux = fx * fx * (3 - 2 * fx), uy = fy * fy * (3 - 2 * fy);
      v += amp * (h(ix, iy) * (1 - ux) * (1 - uy) + h(ix + 1, iy) * ux * (1 - uy) + h(ix, iy + 1) * (1 - ux) * uy + h(ix + 1, iy + 1) * ux * uy);
      amp *= 0.5; f *= 2;
    }
    F[y * N + x] = v * 9;
  }
  const H = (x, y) => F[(((y % N) + N) % N) * N + (((x % N) + N) % N)];
  for (let y = 0; y < N; y++) for (let x = 0; x < N; x++) {
    const dx = H(x + 1, y) - H(x - 1, y), dy = H(x, y + 1) - H(x, y - 1);
    const l = Math.hypot(dx, dy, 1), k = (y * N + x) * 4;
    img.data[k] = (-dx / l * 0.5 + 0.5) * 255; img.data[k + 1] = (-dy / l * 0.5 + 0.5) * 255; img.data[k + 2] = (1 / l * 0.5 + 0.5) * 255; img.data[k + 3] = 255;
  }
  g.putImageData(img, 0, 0);
  waterTex = new THREE.CanvasTexture(cv);
  waterTex.wrapS = waterTex.wrapT = THREE.RepeatWrapping; waterTex.repeat.set(230, 230); waterTex.anisotropy = 8;
  return waterTex;
}
let cloudTex = null;
function getCloudTexture() {
  if (cloudTex) return cloudTex;
  const cv = document.createElement('canvas'); cv.width = cv.height = 128;
  const g = cv.getContext('2d');
  for (let i = 0; i < 16; i++) {
    const x = 28 + Math.random() * 72, y = 44 + Math.random() * 40, r = 14 + Math.random() * 22;
    const gr = g.createRadialGradient(x, y, 0, x, y, r);
    gr.addColorStop(0, 'rgba(255,255,255,0.55)'); gr.addColorStop(1, 'rgba(255,255,255,0)');
    g.fillStyle = gr; g.fillRect(0, 0, 128, 128);
  }
  cloudTex = new THREE.CanvasTexture(cv);
  return cloudTex;
}
let sunTex = null;
function getSunTexture() {
  if (sunTex) return sunTex;
  const cv = document.createElement('canvas'); cv.width = cv.height = 128;
  const g = cv.getContext('2d');
  const gr = g.createRadialGradient(64, 64, 0, 64, 64, 64);
  gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.15, 'rgba(255,250,220,0.9)');
  gr.addColorStop(0.4, 'rgba(255,220,160,0.25)'); gr.addColorStop(1, 'rgba(255,200,120,0)');
  g.fillStyle = gr; g.fillRect(0, 0, 128, 128);
  sunTex = new THREE.CanvasTexture(cv);
  return sunTex;
}

export class World {
  constructor(scene, mapId = 'islands', tod = 'day', seed = 7, quality = 1) {
    this.scene = scene;
    this.map = MAPS[mapId] || MAPS.islands;
    this.mapId = mapId;
    this.seed = seed;
    this.group = new THREE.Group();
    scene.add(this.group);
    this.radius = Math.min(this.map.sizeX, this.map.sizeZ) / 2 - 1500;
    this.buildTerrain(quality);
    this.buildSky(TIMES[tod] || TIMES.day, quality);
  }

  buildTerrain(quality) {
    const m = this.map;
    const div = quality >= 1 ? 1 : 2;
    const nx = (this.nx = Math.round(m.nx / div)), nz = (this.nz = Math.round(m.nz / div));
    const sx = m.sizeX, sz = m.sizeZ;
    this.cx = sx / nx; this.cz = sz / nz;
    const H = (this.heights = new Float32Array((nx + 1) * (nz + 1)));
    const pos = new Float32Array((nx + 1) * (nz + 1) * 3);
    const col = new Float32Array((nx + 1) * (nz + 1) * 3);
    const uv = new Float32Array((nx + 1) * (nz + 1) * 2);
    for (let j = 0; j <= nz; j++) {
      for (let i = 0; i <= nx; i++) {
        const x = -sx / 2 + i * this.cx, z = -sz / 2 + j * this.cz;
        let h = m.height(x, z, this.seed);
        const ex = Math.min(i, nx - i) / nx, ez = Math.min(j, nz - j) / nz;
        const e = sstep(0, 0.07, Math.min(ex, ez));
        h = lerp(m.base, h, e);
        const k = j * (nx + 1) + i;
        H[k] = h;
        pos[k * 3] = x; pos[k * 3 + 1] = h; pos[k * 3 + 2] = z;
        uv[k * 2] = x / 620; uv[k * 2 + 1] = z / 620;
      }
    }
    const c = new THREE.Color();
    for (let j = 0; j <= nz; j++) {
      for (let i = 0; i <= nx; i++) {
        const k = j * (nx + 1) + i;
        const hl = H[j * (nx + 1) + Math.max(0, i - 1)], hr = H[j * (nx + 1) + Math.min(nx, i + 1)];
        const hu = H[Math.max(0, j - 1) * (nx + 1) + i], hd = H[Math.min(nz, j + 1) * (nx + 1) + i];
        const slope = Math.hypot((hr - hl) / (2 * this.cx), (hd - hu) / (2 * this.cz));
        m.color(H[k], slope, c);
        const v = 1.3 + 0.14 * hash(i, j, 3);
        col[k * 3] = c.r * v; col[k * 3 + 1] = c.g * v; col[k * 3 + 2] = c.b * v;
      }
    }
    const idx = new Uint32Array(nx * nz * 6);
    let p = 0;
    for (let j = 0; j < nz; j++) {
      for (let i = 0; i < nx; i++) {
        const a = j * (nx + 1) + i, b = a + 1, d = a + nx + 1, e2 = d + 1;
        idx[p++] = a; idx[p++] = d; idx[p++] = b; idx[p++] = b; idx[p++] = d; idx[p++] = e2;
      }
    }
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(pos, 3));
    geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
    geo.setAttribute('uv', new THREE.BufferAttribute(uv, 2));
    geo.setIndex(new THREE.BufferAttribute(idx, 1));
    geo.computeVertexNormals();
    // Lambert keeps the full-screen terrain cheap on phone GPUs; reflections are reserved for aircraft and water
    const mat = new THREE.MeshLambertMaterial({ vertexColors: true, map: getDetailTexture() });
    this.terrain = new THREE.Mesh(geo, mat);
    this.terrain.frustumCulled = false;
    this.group.add(this.terrain);

    // far ground / sea
    const big = new THREE.Mesh(
      new THREE.PlaneGeometry(160000, 160000).rotateX(-Math.PI / 2),
      new THREE.MeshLambertMaterial({ color: m.baseColor })
    );
    big.position.y = m.water ? -45 : m.base - 3;
    this.group.add(big);
    if (m.water) {
      const sea = new THREE.Mesh(
        new THREE.PlaneGeometry(160000, 160000).rotateX(-Math.PI / 2),
        quality >= 1
          ? new THREE.MeshStandardMaterial({ color: 0x0f4a68, roughness: 0.2, metalness: 0.55, normalMap: getWaterNormals(), normalScale: new THREE.Vector2(0.3, 0.3), transparent: true, opacity: 0.93 })
          : new THREE.MeshPhongMaterial({ color: 0x1f6f9f, shininess: 80, specular: 0x8fb6c9, transparent: true, opacity: 0.88 })
      );
      sea.position.y = 0;
      this.sea = sea;
      this.group.add(sea);
    }
  }

  buildSky(t, quality) {
    const top = new THREE.Color(t.top), hor = new THREE.Color(t.horizon);
    this.scene.background = hor.clone();
    this.scene.fog = new THREE.Fog(hor.getHex(), 2500, t.fogFar);
    const geo = new THREE.SphereGeometry(38000, 24, 12);
    const col = new Float32Array(geo.attributes.position.count * 3);
    const c = new THREE.Color();
    for (let i = 0; i < geo.attributes.position.count; i++) {
      const y = geo.attributes.position.getY(i) / 38000;
      c.copy(hor).lerp(top, sstep(0.0, 0.55, y));
      col[i * 3] = c.r; col[i * 3 + 1] = c.g; col[i * 3 + 2] = c.b;
    }
    geo.setAttribute('color', new THREE.BufferAttribute(col, 3));
    this.sky = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.BackSide, fog: false, depthWrite: false }));
    this.sky.renderOrder = -10;
    this.group.add(this.sky);

    this.sunDir = new THREE.Vector3(...t.dir).normalize();
    this.sun = new THREE.Sprite(new THREE.SpriteMaterial({ map: getSunTexture(), color: t.sun, fog: false, depthWrite: false, blending: THREE.AdditiveBlending }));
    this.sun.scale.setScalar(9000);
    this.sun.renderOrder = -9;
    this.group.add(this.sun);

    this.hemi = new THREE.HemisphereLight(hor.clone().lerp(new THREE.Color(0xffffff), 0.4), new THREE.Color(this.map.baseColor).multiplyScalar(0.5), t.amb * 0.9);
    this.tod = t;
    this.group.add(this.hemi);
    this.dirLight = new THREE.DirectionalLight(t.sun, t.sunI * 1.25);
    this.dirLight.position.copy(this.sunDir).multiplyScalar(1000);
    this.group.add(this.dirLight);

    const n = quality >= 1 ? 46 : 22;
    const cm = new THREE.SpriteMaterial({ map: getCloudTexture(), color: new THREE.Color(0xffffff).lerp(hor, 0.25).multiplyScalar(0.92), transparent: true, opacity: 0.9, depthWrite: false });
    this.clouds = [];
    for (let i = 0; i < n; i++) {
      const s = new THREE.Sprite(cm);
      const sc = 1600 + Math.random() * 2600;
      s.scale.set(sc, sc * 0.55, 1);
      s.position.set((Math.random() - 0.5) * 44000, 2200 + Math.random() * 2600 + (this.map.base > 500 ? 900 : 0), (Math.random() - 0.5) * 44000);
      this.group.add(s); this.clouds.push(s);
    }
  }

  heightAt(x, z) {
    const m = this.map;
    const fx = (x + m.sizeX / 2) / this.cx, fz = (z + m.sizeZ / 2) / this.cz;
    if (fx < 0 || fz < 0 || fx >= this.nx || fz >= this.nz) return m.water ? -40 : m.base;
    const i = Math.floor(fx), j = Math.floor(fz);
    const tx = fx - i, tz = fz - j;
    const H = this.heights, w = this.nx + 1;
    const a = H[j * w + i], b = H[j * w + i + 1], c = H[(j + 1) * w + i], d = H[(j + 1) * w + i + 1];
    return a + (b - a) * tx + (c - a) * tz + (a - b - c + d) * tx * tz;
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
  outOfBounds(p, margin = 0) {
    return Math.abs(p.x) > this.map.sizeX / 2 - 1500 - margin || Math.abs(p.z) > this.map.sizeZ / 2 - 1500 - margin;
  }
  // image-based lighting: reflections of the actual sky on aircraft and water
  makeEnvironment(renderer) {
    const sc = new THREE.Scene();
    sc.add(new THREE.Mesh(this.sky.geometry, this.sky.material));
    const gnd = new THREE.Mesh(new THREE.SphereGeometry(37000, 16, 8, 0, Math.PI * 2, Math.PI / 2, Math.PI / 2), new THREE.MeshBasicMaterial({ color: new THREE.Color(this.map.baseColor).multiplyScalar(0.55), side: THREE.BackSide, fog: false }));
    sc.add(gnd);
    const sun = new THREE.Mesh(new THREE.SphereGeometry(2200, 12, 8), new THREE.MeshBasicMaterial({ color: new THREE.Color(this.tod.sun).multiplyScalar(40), fog: false }));
    sun.position.copy(this.sunDir).multiplyScalar(30000);
    sc.add(sun);
    const pm = new THREE.PMREMGenerator(renderer);
    this.envRT = pm.fromScene(sc, 0, 10, 60000);
    pm.dispose(); gnd.geometry.dispose(); sun.geometry.dispose();
    this.scene.environment = this.envRT.texture;
    this.scene.environmentIntensity = 1.15;
  }
  update(camPos, dt = 0) {
    if (this.sea && this.sea.material.normalMap) { const o = this.sea.material.normalMap.offset; o.x += dt * 0.012; o.y += dt * 0.007; }
    this.sky.position.copy(camPos);
    this.sun.position.copy(camPos).addScaledVector(this.sunDir, 30000);
  }
  dispose() {
    this.scene.remove(this.group);
    this.group.traverse((o) => {
      if (o.geometry) o.geometry.dispose();
      if (o.material && o.material !== undefined && !o.isSprite) o.material.dispose();
    });
    this.scene.fog = null; this.scene.environment = null;
    if (this.envRT) this.envRT.dispose();
  }
}
