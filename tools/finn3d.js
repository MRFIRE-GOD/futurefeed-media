// Finn in his 3D studio — futur.efeed's cartoon presenter inside a cel-shaded room.
// Finn — Original design: a young tech guy in a
// lime hoodie with headphones around his neck. Cel-shaded with ink outlines.
// window.Feedy.render(t, o) draws one frame (o: amp, wave, point, x, y, scale).
import * as THREE from '/render/node_modules/three/build/three.module.js'; // served from /home/claude

const W = 1080, H = 1920;
const canvas = document.getElementById('gl');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: true, preserveDrawingBuffer: true });
renderer.setPixelRatio(1); renderer.setSize(W, H, false);
renderer.outputColorSpace = THREE.SRGBColorSpace;

const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(45, W / H, 0.1, 200);
camera.position.set(0, 1.5, 11); camera.lookAt(0, 3.2, 0);
scene.background = new THREE.Color(0x0e0e16);

scene.add(new THREE.AmbientLight(0xffffff, 0.9));
const key = new THREE.DirectionalLight(0xffffff, 2.4); key.position.set(3, 4, 6); scene.add(key);
const neonLight = new THREE.PointLight(0xc6ff3d, 25, 14, 1.6); neonLight.position.set(2.6, 6, -4.5); scene.add(neonLight);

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


// legs + shoes
for (const sx of [-1, 1]) {
  const leg = inked(new THREE.CapsuleGeometry(0.38, 1.5, 8, 16), toon(0x2b3550), 1.05, char); leg.position.set(sx * 0.5, -3.55, 0);
  const shoe = inked(new THREE.CapsuleGeometry(0.33, 0.45, 8, 16), toon(0xf5f5f7), 1.07, char);
  shoe.rotation.x = Math.PI / 2; shoe.position.set(sx * 0.5, -4.55, 0.25);
  const sole = new THREE.Mesh(new THREE.BoxGeometry(0.62, 0.1, 1.0), flat(0xc6ff3d)); sole.position.set(sx * 0.5, -4.82, 0.25); char.add(sole);
}

// ---- the studio ----
const world = new THREE.Group(); scene.add(world);
const FLOOR_Y = -4.88;
function box(w, h, d, mat, x, y, z, k = 1.02) { const b = inked(new THREE.BoxGeometry(w, h, d), mat, k, world); b.position.set(x, y, z); return b; }
const floor = new THREE.Mesh(new THREE.PlaneGeometry(40, 30), toon(0x6b4a33)); floor.rotation.x = -Math.PI / 2; floor.position.y = FLOOR_Y; world.add(floor);
for (let i = -10; i <= 10; i++) { const l = new THREE.Mesh(new THREE.PlaneGeometry(0.04, 30), flat(0x4e3524)); l.rotation.x = -Math.PI / 2; l.position.set(i * 1.1, FLOOR_Y + 0.01, 0); world.add(l); }
const rug = new THREE.Mesh(new THREE.CircleGeometry(3.4, 48), toon(0x2a2f45)); rug.rotation.x = -Math.PI / 2; rug.position.set(0, FLOOR_Y + 0.02, 0.5); world.add(rug);
const rugRing = new THREE.Mesh(new THREE.RingGeometry(2.9, 3.1, 48), flat(0xc6ff3d)); rugRing.rotation.x = -Math.PI / 2; rugRing.position.set(0, FLOOR_Y + 0.03, 0.5); world.add(rugRing);
const backWall = new THREE.Mesh(new THREE.PlaneGeometry(40, 24), toon(0x262b44)); backWall.position.set(0, 7, -6); world.add(backWall);
const sideWall = new THREE.Mesh(new THREE.PlaneGeometry(30, 24), toon(0x1f2338)); sideWall.rotation.y = Math.PI / 2; sideWall.position.set(-9, 7, 6); world.add(sideWall);
const sideWall2 = sideWall.clone(); sideWall2.rotation.y = -Math.PI / 2; sideWall2.position.x = 9; world.add(sideWall2);
// window with night city
const win = new THREE.Group(); win.position.set(-4.2, 4.2, -5.95); world.add(win);
const sky = new THREE.Mesh(new THREE.PlaneGeometry(5, 4.2), flat(0x101a3a)); win.add(sky);
const rnd = (i) => { const x = Math.sin(i * 127.1) * 43758.5453; return x - Math.floor(x); };
for (let i = 0; i < 9; i++) {
  const bh = 1 + rnd(i) * 2.4, bw = 0.45 + rnd(i + 9) * 0.3;
  const b = new THREE.Mesh(new THREE.PlaneGeometry(bw, bh), flat(0x1b2550)); b.position.set(-2.3 + i * 0.55, -2.1 + bh / 2, 0.01); win.add(b);
  for (let j = 0; j < 6; j++) if (rnd(i * 7 + j) > 0.45 && j * 0.32 < bh - 0.3) { const w = new THREE.Mesh(new THREE.PlaneGeometry(0.1, 0.12), flat(rnd(i + j) > 0.7 ? 0xc6ff3d : 0xffd27a)); w.position.set(b.position.x + (rnd(j + i * 3) - 0.5) * bw * 0.5, -1.9 + j * 0.32, 0.02); win.add(w); }
}
const moon = new THREE.Mesh(new THREE.CircleGeometry(0.35, 24), flat(0xf3f0d8)); moon.position.set(1.6, 1.4, 0.01); win.add(moon);
for (const [w, h, x, y] of [[5.3, 0.2, 0, 2.2], [5.3, 0.2, 0, -2.2], [0.2, 4.6, -2.6, 0], [0.2, 4.6, 2.6, 0], [0.12, 4.4, 0, 0]]) { const f = new THREE.Mesh(new THREE.BoxGeometry(w, h, 0.2), toon(0xe9e9f0)); f.position.set(x, y, 0.05); win.add(f); }
// neon sign: f.
const neon = new THREE.Group(); neon.position.set(2.6, 6.6, -5.9); world.add(neon);
const NEON = flat(0xc6ff3d);
const fStem = new THREE.Mesh(new THREE.CapsuleGeometry(0.12, 1.6, 6, 12), NEON); neon.add(fStem);
const fBar = new THREE.Mesh(new THREE.CapsuleGeometry(0.12, 0.7, 6, 12), NEON); fBar.rotation.z = Math.PI / 2; fBar.position.set(0.1, 0.25, 0); neon.add(fBar);
const fTop = new THREE.Mesh(new THREE.TorusGeometry(0.38, 0.12, 8, 24, Math.PI * 0.9), NEON); fTop.position.set(0.38, 0.92, 0); fTop.rotation.z = 0.15; neon.add(fTop);
const fDot = new THREE.Mesh(new THREE.SphereGeometry(0.2, 16, 12), NEON); fDot.position.set(0.75, -0.85, 0); neon.add(fDot);
const halo = new THREE.Mesh(new THREE.CircleGeometry(1.9, 40), new THREE.MeshBasicMaterial({ color: 0xc6ff3d, transparent: true, opacity: 0.08 })); halo.position.z = -0.02; neon.add(halo);
// desk + laptop + mug + lamp
box(5.2, 0.25, 2.2, toon(0xe9e9f0), 4.6, -1.6, -4.4);
for (const x of [2.3, 6.9]) box(0.22, 3.1, 1.9, toon(0x3a3f55), x, -3.3, -4.4);
const lap = new THREE.Group(); lap.position.set(4.3, -1.45, -4.2); world.add(lap);
const base = inked(new THREE.BoxGeometry(1.8, 0.08, 1.2), toon(0x9a9aa6), 1.04, lap);
const lid = inked(new THREE.BoxGeometry(1.8, 1.15, 0.07), toon(0x9a9aa6), 1.04, lap); lid.position.set(0, 0.6, -0.6); lid.rotation.x = -0.25;
const scr = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 0.95), flat(0x0b0b10)); scr.position.set(0, 0.62, -0.55); scr.rotation.x = -0.25; lap.add(scr);
for (let i = 0; i < 4; i++) { const ln = new THREE.Mesh(new THREE.PlaneGeometry(0.4 + rnd(i) * 0.8, 0.07), flat(i === 0 ? 0xc6ff3d : 0x8a8aa0)); ln.position.set(-0.7 + (0.2 + rnd(i) * 0.4) , 0.95 - i * 0.17, -0.5 + i * 0.044); ln.rotation.x = -0.25; ln.position.x = -0.65 + ln.geometry.parameters.width / 2; lap.add(ln); }
const mug = inked(new THREE.CylinderGeometry(0.22, 0.2, 0.45, 20), toon(0xc6ff3d), 1.08, world); mug.position.set(6.0, -1.25, -4.0);
const lampPole = inked(new THREE.CylinderGeometry(0.05, 0.05, 1.4, 8), toon(0x23232b), 1.1, world); lampPole.position.set(6.5, -0.8, -4.9);
const lampHead = inked(new THREE.ConeGeometry(0.4, 0.5, 20, 1, true), toon(0x23232b), 1.06, world); lampHead.position.set(6.3, -0.05, -4.7); lampHead.rotation.z = 0.6;
// shelf with books + plant
box(3.6, 0.15, 0.9, toon(0xe9e9f0), -5.4, 1.4, -5.5);
const bookCols = [0xc6ff3d, 0xff7a59, 0x5aa9ff, 0xf5f5f7, 0x9b7bff, 0xffd166];
for (let i = 0; i < 7; i++) { const h = 0.7 + rnd(i + 30) * 0.4; box(0.28, h, 0.7, toon(bookCols[i % 6]), -6.8 + i * 0.33, 1.48 + h / 2, -5.45, 1.05); }
const pot = inked(new THREE.CylinderGeometry(0.55, 0.42, 0.9, 20), toon(0xd9773a), 1.05, world); pot.position.set(-6.2, FLOOR_Y + 0.45, -3.6);
for (let i = 0; i < 6; i++) { const lf = inked(new THREE.SphereGeometry(0.5, 16, 12), toon(0x3f9a4a), 1.05, world); lf.scale.set(0.45, 1.2, 0.3); const a = i / 6 * Math.PI * 2; lf.position.set(-6.2 + Math.cos(a) * 0.35, FLOOR_Y + 1.6 + rnd(i) * 0.4, -3.6 + Math.sin(a) * 0.35); lf.rotation.z = Math.cos(a) * 0.5; lf.rotation.x = Math.sin(a) * 0.5; }
// beanbag
const bean = inked(new THREE.SphereGeometry(1.2, 24, 16), toon(0x5a4fd6), 1.04, world); bean.scale.set(1.2, 0.65, 1.1); bean.position.set(-4.6, FLOOR_Y + 0.7, -1.2);
// floating lime particles
const motes = []; for (let i = 0; i < 24; i++) { const m = new THREE.Mesh(new THREE.SphereGeometry(0.05, 8, 6), new THREE.MeshBasicMaterial({ color: 0xc6ff3d, transparent: true, opacity: 0.6 })); m.userData = { x: (rnd(i) - 0.5) * 14, y: rnd(i + 50) * 10 - 3, z: -5 + rnd(i + 80) * 7, s: 0.2 + rnd(i + 3) * 0.4 }; world.add(m); motes.push(m); }

// camera shots: [camera position, look target]
const SHOTS = {
  close:  [[-0.7, 1.6, 9.5], [0, 3.9, 0]],
  medium: [[0.9, 1.0, 13.0], [0, 3.9, 0]],
  wide:   [[1.5, 0.2, 21.0], [0, 4.6, -1]],
  desk:   [[-1.5, 0.6, 14.0], [1.6, 4.2, -1.5]],
};
function setShot(name, p) {
  const [cp, tg] = SHOTS[name] || SHOTS.medium;
  const k = 1 - 0.07 * p;   // slow push-in through the scene
  camera.position.set(tg[0] + (cp[0] - tg[0]) * k + Math.sin(p * 1.2) * 0.25, tg[1] + (cp[1] - tg[1]) * k, tg[2] + (cp[2] - tg[2]) * k);
  camera.lookAt(tg[0], tg[1], tg[2]);
}

function render(t, o = {}) {
  const amp = o.amp || 0, wave = o.wave || 0, point = o.point || 0;
  char.position.set(o.x ?? 0, (o.y ?? 0) + Math.abs(Math.sin(t * 1.6)) * 0.03, 0);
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
  setShot(o.shot || 'medium', o.shotP || 0);
  for (const m of motes) { const u = m.userData; m.position.set(u.x + Math.sin(t * u.s + u.z) * 0.4, u.y + ((t * u.s * 0.6) % 10), u.z); }
  halo.material.opacity = 0.07 + Math.sin(t * 3) * 0.02;
  renderer.render(scene, camera);
}
window.Feedy = { render };
window.FEEDY_READY = true;
