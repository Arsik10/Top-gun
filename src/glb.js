// Optional real 3D aircraft models.
// Drop .glb files into assets/models/ (see assets/models/README.md) and run `npm run models`.
// That writes www/models.js, which defines window.SKY_MODELS = { jetId: { b64, rotY, scale, tint } }.
// Any aircraft without a model keeps its built-in procedural shape.
import * as THREE from 'three';
import { GLTFLoader } from 'three/examples/jsm/loaders/GLTFLoader.js';

const templates = {};

function b64ToBuffer(b64) {
  const bin = atob(b64), out = new Uint8Array(bin.length);
  for (let i = 0; i < bin.length; i++) out[i] = bin.charCodeAt(i);
  return out.buffer;
}

export function loadModels(lengthFor) {
  const src = (typeof window !== 'undefined' && window.SKY_MODELS) || {};
  const loader = new GLTFLoader();
  const jobs = Object.entries(src).map(([id, def]) => new Promise((resolve) => {
    try {
      loader.parse(b64ToBuffer(def.b64), '', (gltf) => {
        const root = gltf.scene;
        if (def.rotY) root.rotation.y = (def.rotY * Math.PI) / 180;
        if (def.rotX) root.rotation.x = (def.rotX * Math.PI) / 180;
        root.updateMatrixWorld(true);
        // normalise: centre the model and scale its length (Z extent, nose toward -Z) to the game size
        const box = new THREE.Box3().setFromObject(root), size = box.getSize(new THREE.Vector3()), c = box.getCenter(new THREE.Vector3());
        const L = lengthFor(id) || 15;
        const k = (L / Math.max(size.z, 1e-6)) * (def.scale || 1);
        const holder = new THREE.Group();
        root.position.sub(c);
        holder.add(root);
        holder.scale.setScalar(k);
        root.traverse((o) => { if (o.isMesh) { o.frustumCulled = true; if (o.material) o.material.side = THREE.FrontSide; } });
        templates[id] = { holder, half: (size.z * k) / 2, width: size.x * k, tint: def.tint !== false && def.tint };
      }, () => resolve());
    } catch (e) { /* bad file: keep the procedural model */ }
    setTimeout(resolve, 8000);
    const iv = setInterval(() => { if (templates[id]) { clearInterval(iv); resolve(); } }, 30);
  }));
  return Promise.all(jobs);
}

export function hasModel(id) { return !!templates[id]; }

// returns a fresh instance, or null if there is no imported model for this aircraft
export function instanceModel(id, colors) {
  const t = templates[id];
  if (!t) return null;
  const inst = t.holder.clone(true);
  if (t.tint && colors) { // optional: repaint untextured models with the selected paint scheme
    inst.traverse((o) => {
      if (o.isMesh && o.material && !o.material.map) { o.material = o.material.clone(); o.material.color.setHex(colors[0]); }
    });
  }
  return { object: inst, half: t.half, width: t.width };
}
