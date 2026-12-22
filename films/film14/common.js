// futur.efeed story film #13 — "Everyone on this video call is fake" (deepfake video call, Hong Kong, January 2024).
// Seven sets share the origin; only the active set is visible. window.FILM.render(t) draws one frame.
import * as THREE from '/render/node_modules/three/build/three.module.js';

const W = 1080, H = 1920;
const canvas = document.getElementById('gl');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, preserveDrawingBuffer: true });
renderer.setPixelRatio(1); renderer.setSize(W, H, false);
renderer.outputColorSpace = THREE.SRGBColorSpace; renderer.localClippingEnabled = true; renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap;
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(40, W / H, 0.05, 3000);

const amb = new THREE.AmbientLight(0xc8d0ff, 0.8); scene.add(amb);
const key = new THREE.DirectionalLight(0xffffff, 1.8); key.position.set(4, 10, 8); scene.add(key); scene.add(key.target); key.castShadow = true; key.shadow.mapSize.set(2048, 2048); Object.assign(key.shadow.camera, { left: -7, right: 7, top: 7, bottom: -7, near: 0.5, far: 40 }); key.shadow.bias = -0.002; key.shadow.normalBias = 0.03;
const rim = new THREE.DirectionalLight(0x9fc8ff, 0); rim.position.set(-5, 6, -6); scene.add(rim);
const redL = new THREE.PointLight(0xff2a2a, 0, 40, 1.2); redL.position.set(0, 6.5, -4); scene.add(redL);
const warmL = new THREE.PointLight(0xffb060, 0, 9, 1.3); warmL.position.set(1.3, 2.3, 2.3); scene.add(warmL);

const ramp = new THREE.DataTexture(new Uint8Array([90, 90, 90, 255, 170, 170, 170, 255, 255, 255, 255, 255]), 3, 1);
ramp.minFilter = ramp.magFilter = THREE.NearestFilter; ramp.needsUpdate = true;
const toon = (c, extra = {}) => new THREE.MeshToonMaterial({ color: c, gradientMap: ramp, ...extra });
const flat = (c, extra = {}) => new THREE.MeshBasicMaterial({ color: c, toneMapped: false, ...extra });
const INK = new THREE.MeshBasicMaterial({ color: 0x07070c, side: THREE.BackSide });
function inked(geo, mat, k, parent) {
  const g = new THREE.Group(); g.add(new THREE.Mesh(geo, mat));
  const o = new THREE.Mesh(geo, INK); o.scale.setScalar(k); g.add(o); if (parent) parent.add(g); return g;
}
const rnd = i => { const x = Math.sin(i * 127.1 + 3.7) * 43758.5453; return x - Math.floor(x); };
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const ease = x => { x = clamp(x); return x * x * (3 - 2 * x); };
const lerp = (a, b, k) => a + (b - a) * k;
const lerp3 = (a, b, k) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k), lerp(a[2], b[2], k)];
function canvasTex(w, h) { const c = document.createElement('canvas'); c.width = w; c.height = h; const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; return { c, x: c.getContext('2d'), t }; }
function label(text, color, size = 64, w = 512, h = 128) {
  const L = canvasTex(w, h); L.x.font = `700 ${size}px Space Grotesk, sans-serif`; L.x.textAlign = 'center'; L.x.textBaseline = 'middle';
  L.x.lineWidth = 10; L.x.strokeStyle = '#07070c'; L.x.strokeText(text, w / 2, h / 2); L.x.fillStyle = color; L.x.fillText(text, w / 2, h / 2);
  const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: L.t, transparent: true, depthTest: false, toneMapped: false })); s.renderOrder = 10; return s;
}

// ---------- bean characters (curved faces, feet, walk cycle) ----------
const SKIN = 0xf2dcc6;
function bean(bodyColor, o = {}) {
  const g = new THREE.Group();
  const torso = new THREE.Group(); g.add(torso);
  inked(new THREE.CapsuleGeometry(0.5, 0.75, 12, 24), toon(bodyColor), 1.05, torso).position.y = 0.95;
  const head = new THREE.Group(); head.position.y = 1.325; torso.add(head);
  const R = 0.506;
  const cap = new THREE.Mesh(new THREE.SphereGeometry(R + 0.003, 40, 24, Math.PI / 2 - 0.95, 1.9, 0.45, 1.13), toon(o.skin ?? SKIN)); head.add(cap);
  const put = (m, th, ph, dr = 0) => { const r = R + 0.004 + dr; const phi = Math.PI / 2 + ph;
    m.position.set(-r * Math.cos(phi) * Math.sin(th), r * Math.cos(th), r * Math.sin(phi) * Math.sin(th)); m.lookAt(m.position.clone().multiplyScalar(2)); head.add(m); return m; };
  const eyes = [];
  for (const sx of [-1, 1]) {
    const w = put(new THREE.Mesh(new THREE.CircleGeometry(0.1, 24), flat(0xffffff)), 1.2, sx * 0.3);
    const p = put(new THREE.Mesh(new THREE.CircleGeometry(0.052, 18), flat(0x111111)), 1.21, sx * 0.29, 0.006);
    const brow = put(new THREE.Mesh(new THREE.PlaneGeometry(0.15, 0.035), flat(0x2a1d14)), 0.93, sx * 0.3, 0.008);
    eyes.push({ w, p, brow, sx, by: brow.position.y });
  }
  const mouth = put(new THREE.Mesh(new THREE.CircleGeometry(0.065, 20), flat(0x3a1414)), 1.47, 0, 0.006);
  const sweat = put(new THREE.Mesh(new THREE.SphereGeometry(0.035, 10, 8), flat(0x9fd8ff)), 1.0, -0.62, 0.01); sweat.scale.set(1, 1.5, 0.6); sweat.visible = false;
  if (o.hair && !o.cap) { const h = inked(new THREE.SphereGeometry(0.44, 24, 16, 0, Math.PI * 2, 0, Math.PI / 2.4), toon(o.hair), 1.04, head); h.position.y = 0.23; h.scale.set(1.1, 0.68, 1.08); }
  if (o.cap) { // generic peaked officer cap, no insignia
    const c = new THREE.Group(); c.position.set(0, 0.5, -0.04); c.rotation.x = -0.12; head.add(c);
    inked(new THREE.CylinderGeometry(0.5, 0.4, 0.22, 28), toon(o.cap), 1.05, c).position.y = 0.06;
    inked(new THREE.CylinderGeometry(0.41, 0.41, 0.1, 28), toon(0x1a1a1a), 1.05, c).position.y = -0.06;
    const brim = inked(new THREE.CylinderGeometry(0.28, 0.28, 0.03, 20, 1, false, -Math.PI / 2, Math.PI), toon(0x111111), 1.08, c); brim.position.set(0, -0.1, 0.3); brim.scale.set(1.2, 1, 0.9);
  }
  if (o.collar === 1) { const c = new THREE.Mesh(new THREE.CircleGeometry(0.2, 3), flat(o.collar)); c.rotation.z = Math.PI; c.position.set(0, 1.0, 0.505); torso.add(c);
    const tie = new THREE.Mesh(new THREE.PlaneGeometry(0.09, 0.36), flat(0x1b1b22)); tie.position.set(0, 0.84, 0.508); torso.add(tie); }
  if (o.medals) for (let i = 0; i < 3; i++) { const m = new THREE.Mesh(new THREE.PlaneGeometry(0.09, 0.05), flat([0xd94040, 0xe8c547, 0x4a8bd9][i])); m.position.set(-0.22 + i * 0.1, 1.08, 0.49); m.rotation.y = -0.3; torso.add(m); }
  const arms = [];
  for (const sx of [-1, 1]) {
    const piv = new THREE.Group(); piv.position.set(sx * 0.5, 1.08, 0); torso.add(piv);
    inked(new THREE.CapsuleGeometry(0.1, 0.38, 6, 10), toon(bodyColor), 1.12, piv).position.y = -0.26;
    const hnd = inked(new THREE.SphereGeometry(0.115, 12, 10), toon(o.skin ?? SKIN), 1.12, piv); hnd.position.y = -0.52;
    arms.push(piv);
  }
  const feet = [];
  for (const sx of [-1, 1]) { const f = inked(new THREE.SphereGeometry(0.15, 14, 10), toon(0x1c1c22), 1.08, g); f.scale.set(1, 0.6, 1.5); f.position.set(sx * 0.2, 0.07, 0.06); feet.push(f); }
  return { g, torso, head, eyes, mouth, arms, feet, sweat };
}
// pose: expr, talk(0..1), walk (phase or null), armL/armR [x, z] rotations, lean, t
function pose(b, o) {
  const t = o.t ?? 0, e = o.expr ?? 'calm';
  const bp = ((t + (o.blinkOff ?? 0)) % 3.3) / 3.3, blink = bp > 0.95 ? 0.12 : 1;
  for (const { w, p, brow, sx, by } of b.eyes) {
    const big = e === 'shock' ? 1.35 : e === 'happy' ? 0.9 : 1;
    w.scale.set(big, big * blink * (e === 'happy' ? 0.6 : 1), 1); p.scale.set(e === 'shock' ? 0.75 : 1, blink, 1);
    brow.position.y = by + (e === 'shock' ? 0.07 : e === 'worry' ? 0.03 : e === 'angry' ? -0.02 : 0);
    brow.rotation.z = sx * (e === 'worry' || e === 'sad' ? 0.35 : e === 'angry' || e === 'focus' ? -0.35 : -0.08);
  }
  const talk = o.talk ?? 0;
  if (e === 'shock') b.mouth.scale.set(0.9, 1.15, 1);
  else if (e === 'happy') b.mouth.scale.set(1.6, 0.7 + talk * 0.4, 1);
  else if (e === 'sad' || e === 'worry') b.mouth.scale.set(1.2, 0.22 + talk * 0.7, 1);
  else b.mouth.scale.set(1.3, 0.3 + talk * 0.85, 1);
  b.sweat.visible = !!o.sweat; if (o.sweat) b.sweat.position.y = 0.18 - ((t * 0.25) % 0.35);
  const wk = o.walk;
  let aL = o.armL ?? [0, -0.18], aR = o.armR ?? [0, 0.18];
  if (wk != null) {
    const s = Math.sin(wk), c = Math.cos(wk);
    b.feet[0].position.set(-0.2, 0.07 + Math.max(0, c) * 0.1, 0.06 + s * 0.24);
    b.feet[1].position.set(0.2, 0.07 + Math.max(0, -c) * 0.1, 0.06 - s * 0.24);
    b.torso.position.y = Math.abs(Math.sin(wk)) * 0.06; b.torso.rotation.z = Math.sin(wk) * 0.05;
    if (!o.armL) aL = [-s * 0.6, -0.15]; if (!o.armR) aR = [s * 0.6, 0.15];
  } else { b.feet[0].position.set(-0.2, 0.07, 0.06); b.feet[1].position.set(0.2, 0.07, 0.06); b.torso.position.y = (o.bob ?? 0); b.torso.rotation.z = o.sway ?? 0; }
  b.torso.rotation.x = o.lean ?? 0;
  b.arms[0].rotation.set(aL[0], 0, aL[1]); b.arms[1].rotation.set(aR[0], 0, aR[1]);
  b.head.rotation.set(o.nod ?? 0, o.turn ?? 0, 0);
}
// ---------- shared sky dome + stars ----------
const skyGeo = new THREE.SphereGeometry(1500, 32, 16);
const skyCols = new Float32Array(skyGeo.attributes.position.count * 3); skyGeo.setAttribute('color', new THREE.BufferAttribute(skyCols, 3));
const sky = new THREE.Mesh(skyGeo, new THREE.MeshBasicMaterial({ vertexColors: true, side: THREE.BackSide, fog: false, depthWrite: false })); scene.add(sky);
let skyKey = '';
function setSky(top, mid, hor) {
  const k = [top, mid, hor].join(); if (k === skyKey) return; skyKey = k;
  const a = new THREE.Color(top), m = new THREE.Color(mid), b = new THREE.Color(hor), c = new THREE.Color(), p = skyGeo.attributes.position;
  for (let i = 0; i < p.count; i++) { const y = p.getY(i) / 1500; if (y > 0.25) c.copy(m).lerp(a, clamp((y - 0.25) / 0.6)); else c.copy(b).lerp(m, clamp((y + 0.05) / 0.3)); skyCols.set([c.r, c.g, c.b], i * 3); }
  skyGeo.attributes.color.needsUpdate = true;
}
const starGeo = new THREE.BufferGeometry(); const sp = [];
for (let i = 0; i < 1400; i++) { const a = rnd(i) * Math.PI * 2, e = Math.asin(rnd(i + 99) * 2 - 1); sp.push(Math.cos(a) * 1300 * Math.cos(e), 1300 * Math.sin(e), Math.sin(a) * 1300 * Math.cos(e)); }
starGeo.setAttribute('position', new THREE.Float32BufferAttribute(sp, 3));
const stars = new THREE.Points(starGeo, new THREE.PointsMaterial({ color: 0xffffff, size: 2.2, sizeAttenuation: false, fog: false, transparent: true })); scene.add(stars);

const SETS = {};
const mkSet = n => { const g = new THREE.Group(); scene.add(g); SETS[n] = g; return g; };

