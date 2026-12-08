// Finn — futur.efeed's cartoon presenter. Original design: a young tech guy in a
// lime hoodie with headphones around his neck. Cel-shaded with ink outlines.
// window.Feedy.render(t, o) draws one frame (o: amp, wave, point, x, y, scale).
import * as THREE from '/render/node_modules/three/build/three.module.js'; // served from /home/claude

const W = 1080, H = 1920;
const canvas = document.getElementById('gl');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, preserveDrawingBuffer: true });
renderer.setPixelRatio(1); renderer.setSize(W, H, false);
renderer.outputColorSpace = THREE.SRGBColorSpace;

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(28, W / H, 0.1, 100);
camera.position.set(0, 1.2, 19); camera.lookAt(0, 1.4, 0);

scene.add(new THREE.AmbientLight(0xffffff, 0.9));
const key = new THREE.DirectionalLight(0xffffff, 2.4); key.position.set(3, 4, 6); scene.add(key);

// 3-step toon ramp
const ramp = new THREE.DataTexture(new Uint8Array([90, 90, 90, 255, 170, 170, 170, 255, 255, 255, 255, 255]), 3, 1);
ramp.minFilter = ramp.magFilter = THREE.NearestFilter; ramp.needsUpdate = true;
const toon = c => new THREE.MeshToonMaterial({ color: c, gradientMap: ramp });
const INK = new THREE.MeshBasicMaterial({ color: 0x0b0b10, side: THREE.BackSide });
const flat = c => new THREE.MeshBasicMaterial({ color: c, toneMapped: false });

const SKIN = toon(0xc98a5e), HAIR = toon(0x1d1712), HOOD = toon(0xc6ff3d), HOODD = toon(0x9fd12a),
      PHONES = toon(0x23232b), WHITE = flat(0xffffff), PUPIL = flat(0x14110f), MOUTH = flat(0x3a1414), TONGUE = flat(0xe06a6a);

function inked(geo, mat, k = 1.04, parent) {
  const g = new THREE.Group();
  const m = new THREE.Mesh(geo, mat); g.add(m);
  const o = new THREE.Mesh(geo, INK); o.scale.setScalar(k); g.add(o);
  if (parent) parent.add(g); return g;
}

const char = new THREE.Group(); scene.add(char);

// torso (hoodie)
const torso = inked(new THREE.CapsuleGeometry(1.25, 1.3, 16, 32), HOOD, 1.035, char);
torso.scale.set(1.05, 1, 0.8); torso.position.y = -1.2;
const pocket = new THREE.Mesh(new THREE.CapsuleGeometry(0.28, 0.9, 8, 16), HOODD);
pocket.rotation.z = Math.PI / 2; pocket.position.set(0, -1.75, 1.0); char.add(pocket);
const hood = inked(new THREE.TorusGeometry(0.75, 0.28, 16, 32), HOODD, 1.04, char);
hood.position.set(0, 0.25, -0.35); hood.rotation.x = Math.PI / 2.4;
// strings
for (const sx of [-0.25, 0.25]) {
  const s = new THREE.Mesh(new THREE.CylinderGeometry(0.035, 0.035, 0.6, 8), flat(0xf5f5f7)); s.position.set(sx, -0.15, 1.0); char.add(s);
}
// neck
inked(new THREE.CylinderGeometry(0.33, 0.38, 0.5, 24), SKIN, 1.06, char).position.y = 0.45;
// headphones around neck: band in front of the collar, cups resting on the chest
const phones = new THREE.Group(); phones.position.set(0, 0.3, 0.1); char.add(phones);
inked(new THREE.TorusGeometry(0.6, 0.08, 12, 40, Math.PI), PHONES, 1.12, phones).rotation.set(Math.PI / 2 - 0.25, 0, 0);
for (const sx of [-1, 1]) {
  const cup = inked(new THREE.CylinderGeometry(0.27, 0.27, 0.2, 28), PHONES, 1.1, phones);
  cup.rotation.x = Math.PI / 2 - 0.35; cup.position.set(sx * 0.62, -0.32, 0.9);
  const ring = new THREE.Mesh(new THREE.CircleGeometry(0.14, 24), flat(0xc6ff3d));
  ring.rotation.x = -0.35; ring.position.set(sx * 0.62, -0.28, 1.02); phones.add(ring);
}

// head
const head = new THREE.Group(); head.position.y = 1.75; char.add(head);
inked(new THREE.SphereGeometry(1.15, 48, 32), SKIN, 1.03, head).scale.set(1, 1.08, 0.95);
for (const sx of [-1, 1]) inked(new THREE.SphereGeometry(0.22, 20, 16), SKIN, 1.08, head).position.set(sx * 1.12, -0.05, 0);
// hair: big rounded tuft + front swoop
const hair = new THREE.Group(); head.add(hair);
const hairBits = [[0, 0.75, -0.15, 1.05, 0.62, 1.02], [-0.55, 0.85, 0.35, 0.48, 0.38, 0.45], [0.05, 1.0, 0.5, 0.55, 0.4, 0.45], [0.6, 0.82, 0.3, 0.45, 0.36, 0.45], [0, 0.35, -0.55, 1.12, 0.9, 0.75]];
for (const [x, y, z, sx, sy, sz] of hairBits) {
  const h = inked(new THREE.SphereGeometry(1, 32, 24), HAIR, 1.04, hair); h.position.set(x, y, z); h.scale.set(sx, sy, sz);
}
// eyes
const eyes = [];
for (const sx of [-1, 1]) {
  const e = new THREE.Group(); e.position.set(sx * 0.42, 0.08, 0.98); head.add(e);
  const white = inked(new THREE.SphereGeometry(0.27, 24, 16), WHITE, 1.12, e); white.scale.set(0.85, 1.1, 0.45);
  const pupil = new THREE.Mesh(new THREE.SphereGeometry(0.15, 20, 16), PUPIL); pupil.scale.set(0.9, 1.1, 0.4); pupil.position.set(sx * -0.02, -0.02, 0.12); e.add(pupil);
  const shine = new THREE.Mesh(new THREE.SphereGeometry(0.05, 12, 8), WHITE); shine.position.set(0.05, 0.06, 0.2); e.add(shine);
  const brow = new THREE.Mesh(new THREE.CapsuleGeometry(0.05, 0.28, 6, 12), flat(0x1d1712));
  brow.rotation.z = Math.PI / 2 + sx * 0.12; brow.position.set(sx * 0.42, 0.48, 1.02); head.add(brow);
  eyes.push({ e, brow, sx });
}
// nose
inked(new THREE.SphereGeometry(0.11, 16, 12), SKIN, 1.15, head).position.set(0, -0.18, 1.1);
// mouth: dark rounded opening + tongue, scaled by amp; smile line when closed
const mouth = new THREE.Group(); mouth.position.set(0, -0.52, 1.0); head.add(mouth);
const mo = new THREE.Mesh(new THREE.SphereGeometry(0.22, 24, 16), MOUTH); mo.scale.set(1.1, 0.35, 0.3); mouth.add(mo);
const tg = new THREE.Mesh(new THREE.SphereGeometry(0.12, 16, 12), TONGUE); tg.scale.set(1.2, 0.5, 0.3); tg.position.set(0, -0.05, 0.04); mouth.add(tg);
const smile = new THREE.Mesh(new THREE.TorusGeometry(0.2, 0.035, 8, 24, Math.PI), flat(0x3a1414)); smile.rotation.z = Math.PI; smile.position.set(0, 0.05, 0.08); mouth.add(smile);

// arms (pivot at shoulder), sleeve + hand
function arm(sx) {
  const pivot = new THREE.Group(); pivot.position.set(sx * 1.25, -0.4, 0); char.add(pivot);
  const sleeve = inked(new THREE.CapsuleGeometry(0.3, 1.0, 8, 16), HOOD, 1.06, pivot); sleeve.position.y = -0.65;
  const hand = inked(new THREE.SphereGeometry(0.3, 20, 16), SKIN, 1.08, pivot); hand.position.y = -1.35;
  const thumb = inked(new THREE.CapsuleGeometry(0.08, 0.16, 6, 10), SKIN, 1.12, pivot); thumb.position.set(sx * -0.22, -1.25, 0.12); thumb.rotation.z = sx * 0.6;
  return pivot;
}
const armL = arm(-1), armR = arm(1);

function render(t, o = {}) {
  const amp = o.amp || 0, wave = o.wave || 0, point = o.point || 0;
  char.position.set(o.x ?? 0, (o.y ?? 0) + Math.sin(t * 1.6) * 0.04, 0);
  char.scale.setScalar(o.scale ?? 1);
  char.rotation.y = Math.sin(t * 0.7) * 0.1;
  head.rotation.z = Math.sin(t * 1.1) * 0.05 + amp * 0.05 * Math.sin(t * 7);
  head.rotation.x = -0.04 + Math.sin(t * 6.5) * 0.04 * amp;
  head.rotation.y = Math.sin(t * 0.8) * 0.08;
  const bp = (t % 3.4) / 3.4, blink = bp > 0.95 ? Math.max(0.08, Math.abs(bp - 0.975) / 0.025) : 1;
  for (const { e, brow, sx } of eyes) { e.scale.y = blink; brow.position.y = 0.48 + amp * 0.07 + wave * 0.06; }
  mo.scale.set(1.1 - amp * 0.2, 0.15 + amp * 1.0, 0.3); tg.visible = amp > 0.35; tg.position.y = -0.05 - amp * 0.08;
  smile.visible = amp < 0.15;
  // wave: arm up to the side, forearm wiggle
  armR.rotation.z = 0.18 + wave * (2.35 + Math.sin(t * 10) * 0.25) + point * 1.05;
  armR.rotation.x = -point * 0.5;
  armL.rotation.z = -0.18 - Math.sin(t * 1.4) * 0.05 - amp * 0.12 * Math.sin(t * 3);
  renderer.render(scene, camera);
}
window.Feedy = { render };
window.FEEDY_READY = true;
