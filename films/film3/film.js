// futur.efeed story film #3 — "One number blew up this rocket" (Ariane 5 flight 501, 4 June 1996).
// Seven sets share the origin; only the active set is visible. window.FILM.render(t) draws one frame.
import * as THREE from '/render/node_modules/three/build/three.module.js';

const W = 1080, H = 1920;
const canvas = document.getElementById('gl');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, preserveDrawingBuffer: true });
renderer.setPixelRatio(1); renderer.setSize(W, H, false);
renderer.outputColorSpace = THREE.SRGBColorSpace;
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(40, W / H, 0.05, 3000);

const amb = new THREE.AmbientLight(0xc8d0ff, 0.8); scene.add(amb);
const key = new THREE.DirectionalLight(0xffffff, 1.8); key.position.set(4, 10, 8); scene.add(key);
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

// =====================================================================
// film3 — "One number blew up this rocket" (Ariane 5 flight 501, 4 June 1996)
// =====================================================================
function addHeadset(b) {
  const band = new THREE.Mesh(new THREE.TorusGeometry(0.47, 0.035, 8, 30, Math.PI), flat(0x1b1b22)); band.position.y = 0.12; band.rotation.y = Math.PI / 2; b.head.add(band);
  for (const sx of [-1, 1]) { const cup = inked(new THREE.CylinderGeometry(0.12, 0.12, 0.08, 14), toon(0x22222a), 1.1, b.head); cup.rotation.z = Math.PI / 2; cup.position.set(sx * 0.49, 0.05, 0); }
  const mic = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.42, 6), flat(0x1b1b22)); mic.rotation.z = 1.25; mic.rotation.y = 0.5; mic.position.set(-0.34, -0.16, 0.24); b.head.add(mic);
  const tip = new THREE.Mesh(new THREE.SphereGeometry(0.045, 8, 6), flat(0x333340)); tip.position.set(-0.16, -0.24, 0.42); b.head.add(tip);
}
// ---------- particle pools (deterministic: positions are recomputed each frame) ----------
function softTex(stops) { const T = canvasTex(128, 128); const g = T.x.createRadialGradient(64, 64, 0, 64, 64, 64); stops.forEach(([o, c]) => g.addColorStop(o, c)); T.x.fillStyle = g; T.x.fillRect(0, 0, 128, 128); T.t.needsUpdate = true; return T.t; }
const SMOKE_T = softTex([[0, 'rgba(255,255,255,1)'], [0.45, 'rgba(255,255,255,0.85)'], [0.75, 'rgba(255,255,255,0.3)'], [1, 'rgba(255,255,255,0)']]);
const FIRE_T = softTex([[0, 'rgba(255,255,235,1)'], [0.25, 'rgba(255,220,120,1)'], [0.55, 'rgba(255,120,30,0.6)'], [1, 'rgba(255,60,0,0)']]);
function pool(tex, additive, n) {
  const P = { list: [], i: 0 };
  for (let k = 0; k < n; k++) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, transparent: true, depthWrite: false, toneMapped: false, fog: false, blending: additive ? THREE.AdditiveBlending : THREE.NormalBlending })); s.visible = false; scene.add(s); P.list.push(s); }
  return P;
}
const SMOKE = pool(SMOKE_T, false, 420), FIRE = pool(FIRE_T, true, 220);
function emit(P, x, y, z, size, color, op) { if (P.i >= P.list.length) return; const s = P.list[P.i++]; s.visible = true; s.position.set(x, y, z); s.scale.set(size, size, 1); s.material.color.set(color); s.material.opacity = op; }
function resetPools() { for (const P of [SMOKE, FIRE]) { P.list.forEach(s => s.visible = false); P.i = 0; } }

// ---------- rockets (generic, no logos) ----------
const WHITE = 0xf3f2ec, DARK = 0x2c2d33;
function flame(parent, r, h) {
  const g = new THREE.Group(); parent.add(g);
  const o = new THREE.Mesh(new THREE.ConeGeometry(r, h, 20, 1, true), new THREE.MeshBasicMaterial({ color: 0xff8a20, transparent: true, opacity: 0.85, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false }));
  o.rotation.x = Math.PI; o.position.y = -h / 2; g.add(o);
  const i = new THREE.Mesh(new THREE.ConeGeometry(r * 0.55, h * 0.6, 16, 1, true), new THREE.MeshBasicMaterial({ color: 0xfff2c0, transparent: true, opacity: 0.95, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false }));
  i.rotation.x = Math.PI; i.position.y = -h * 0.3; g.add(i);
  return g;
}
function makeA5() {
  const g = new THREE.Group();
  const core = new THREE.Group(); g.add(core);
  inked(new THREE.CylinderGeometry(1.35, 1.35, 19, 36), toon(WHITE), 1.02, core).position.y = 10.5;
  inked(new THREE.CylinderGeometry(1.36, 1.5, 1.0, 36), toon(DARK), 1.02, core).position.y = 0.5;
  for (const y of [6, 19.9]) { const b = new THREE.Mesh(new THREE.CylinderGeometry(1.375, 1.375, 0.3, 36), toon(DARK)); b.position.y = y; core.add(b); }
  inked(new THREE.CylinderGeometry(1.5, 1.5, 4.4, 36), toon(WHITE), 1.02, core).position.y = 22.2;
  const nose = inked(new THREE.SphereGeometry(1.5, 36, 18, 0, Math.PI * 2, 0, Math.PI / 2), toon(WHITE), 1.02, core); nose.position.y = 24.4; nose.scale.y = 1.9;
  const vul = new THREE.Group(); vul.position.y = 0; core.add(vul);
  inked(new THREE.ConeGeometry(0.85, 1.6, 24, 1, true), toon(0x4a4a52, { side: THREE.DoubleSide }), 1.04, vul).position.y = -0.6;
  const vf = flame(vul, 0.8, 7); vf.position.y = -1.4;
  const boosters = [], bNoz = [], bFl = [];
  for (const sx of [-1, 1]) {
    const bg = new THREE.Group(); bg.position.x = sx * 2.35; g.add(bg);
    inked(new THREE.CylinderGeometry(0.82, 0.82, 15, 28), toon(0xe8e6de), 1.03, bg).position.y = 8.5;
    inked(new THREE.ConeGeometry(0.82, 2.4, 28), toon(0xe8e6de), 1.03, bg).position.y = 17.2;
    const band = new THREE.Mesh(new THREE.CylinderGeometry(0.835, 0.835, 1.2, 28), toon(DARK)); band.position.y = 1.6; bg.add(band);
    for (const y of [3, 14.5]) { const st = inked(new THREE.BoxGeometry(0.9, 0.18, 0.18), toon(DARK), 1.05, bg); st.position.set(-sx * 0.95, y, 0); }
    const nz = new THREE.Group(); nz.position.y = 1.0; bg.add(nz);
    inked(new THREE.ConeGeometry(0.72, 1.5, 24, 1, true), toon(0x4a4a52, { side: THREE.DoubleSide }), 1.05, nz).position.y = -0.55;
    const f = flame(nz, 0.75, 9); f.position.y = -1.3;
    boosters.push(bg); bNoz.push(nz); bFl.push(f);
  }
  return { g, core, vul, boosters, bNoz, flames: [vf, ...bFl] };
}
function makeA4() {
  const g = new THREE.Group();
  inked(new THREE.CylinderGeometry(0.9, 0.9, 22, 28), toon(WHITE), 1.03, g).position.y = 11.5;
  inked(new THREE.CylinderGeometry(1.05, 1.05, 3.6, 28), toon(WHITE), 1.03, g).position.y = 24.3;
  const n = inked(new THREE.SphereGeometry(1.05, 28, 14, 0, Math.PI * 2, 0, Math.PI / 2), toon(WHITE), 1.03, g); n.position.y = 26.1; n.scale.y = 1.8;
  for (const y of [8, 17]) { const b = new THREE.Mesh(new THREE.CylinderGeometry(0.915, 0.915, 0.3, 28), toon(DARK)); b.position.y = y; g.add(b); }
  for (let k = 0; k < 4; k++) { const a = k * Math.PI / 2 + Math.PI / 4; const s = new THREE.Group(); s.position.set(Math.cos(a) * 1.35, 0, Math.sin(a) * 1.35); g.add(s);
    inked(new THREE.CylinderGeometry(0.42, 0.42, 8, 18), toon(0xd8d6ce), 1.05, s).position.y = 5; inked(new THREE.ConeGeometry(0.42, 1.2, 18), toon(0xd8d6ce), 1.05, s).position.y = 9.6; }
  return g;
}
const R5 = makeA5(); scene.add(R5.g);

// =============== SET A: launch pad in the jungle ===============
const pad = mkSet('pad');
{ const gr = new THREE.Mesh(new THREE.PlaneGeometry(1600, 1600), toon(0x3f7a3a)); gr.rotation.x = -Math.PI / 2; pad.add(gr);
  const conc = new THREE.Mesh(new THREE.PlaneGeometry(46, 46), toon(0xa9a9a2)); conc.rotation.x = -Math.PI / 2; conc.position.y = 0.03; pad.add(conc);
  for (let i = -3; i <= 3; i++) { const l = new THREE.Mesh(new THREE.PlaneGeometry(0.15, 46), flat(0x8d8d86)); l.rotation.x = -Math.PI / 2; l.position.set(i * 6.5, 0.04, 0); pad.add(l); }
  const trench = new THREE.Mesh(new THREE.PlaneGeometry(6, 30), flat(0x2a2a2a)); trench.rotation.x = -Math.PI / 2; trench.position.set(0, 0.05, 15); pad.add(trench);
  const table = inked(new THREE.BoxGeometry(9, 1.6, 8), toon(0x4c4f58), 1.01, pad); table.position.y = 0.8;
  for (const [x, z] of [[-11, -11], [11, -11], [-11, 11], [11, 11]]) { // lightning masts
    const m = inked(new THREE.CylinderGeometry(0.22, 0.45, 44, 8), toon(0xd5d6da), 1.08, pad); m.position.set(x, 22, z);
    const tp = inked(new THREE.ConeGeometry(0.22, 3, 8), toon(0xd5d6da), 1.08, pad); tp.position.set(x, 45.5, z);
    const rl = new THREE.Mesh(new THREE.SphereGeometry(0.3, 8, 6), flat(0xff3020)); rl.position.set(x, 44, z); pad.add(rl); }
  const sea = new THREE.Mesh(new THREE.PlaneGeometry(3000, 900), toon(0x2f74b5)); sea.rotation.x = -Math.PI / 2; sea.position.set(0, 0.2, -1000); pad.add(sea);
}
const jungle = [];
for (let i = 0; i < 420; i++) {
  const a = rnd(i) * Math.PI * 2, r = 34 + Math.pow(rnd(i + 5), 0.7) * 260; const x = Math.cos(a) * r, z = Math.sin(a) * r;
  if (z < -520) continue;
  const tr = new THREE.Group(); tr.position.set(x, 0, z); const s = 1.2 + rnd(i + 11) * 1.8; tr.scale.setScalar(s); pad.add(tr);
  if (rnd(i + 3) < 0.25) { // palm
    const tk = inked(new THREE.CylinderGeometry(0.18, 0.28, 6, 6), toon(0x7a5a3a), 1.1, tr); tk.position.y = 3; tk.rotation.z = (rnd(i) - 0.5) * 0.3;
    for (let k = 0; k < 6; k++) { const lf = inked(new THREE.ConeGeometry(0.5, 3.6, 4), toon(0x2f8a3a), 1.05, tr); lf.position.set(Math.cos(k) * 1.3, 5.8, Math.sin(k) * 1.3); lf.rotation.set(Math.sin(k) * 1.6, 0, -Math.cos(k) * 1.6); }
  } else {
    const cols = [0x2f6a34, 0x3b7d3a, 0x285d2e, 0x4a8a3c];
    for (let k = 0; k < 3; k++) { const b = inked(new THREE.SphereGeometry(2.0 + rnd(i * 3 + k), 12, 9), toon(cols[(i + k) % 4]), 1.04, tr); b.position.set((rnd(i * 7 + k) - 0.5) * 3, 2.6 + rnd(i * 5 + k) * 1.8, (rnd(i * 9 + k) - 0.5) * 3); }
  }
  jungle.push(tr);
}
const cloudPuffs = [];
function cloudBank(parent, n, y, spread, seed, sc = 1) {
  for (let i = 0; i < n; i++) { const cl = new THREE.Group(); cl.position.set((rnd(i + seed) - 0.5) * spread, y + rnd(i + seed + 1) * 10, (rnd(i + seed + 2) - 0.5) * spread); parent.add(cl);
    for (let k = 0; k < 5; k++) { const p = new THREE.Mesh(new THREE.SphereGeometry((4 + rnd(i * 7 + k + seed) * 5) * sc, 12, 9), toon(0xffffff)); p.position.set((rnd(i * 3 + k) - 0.5) * 14 * sc, rnd(i * 5 + k) * 2 * sc, (rnd(i * 11 + k) - 0.5) * 10 * sc); p.scale.y = 0.55; cl.add(p); }
    cloudPuffs.push(cl); }
}
cloudBank(pad, 26, 120, 1400, 300, 3);

// =============== SET B: the sky (ascent, veer, explosion) ===============
const skySet = mkSet('sky');
cloudBank(skySet, 60, -140, 1400, 500, 2.2);
{ const gr = new THREE.Mesh(new THREE.PlaneGeometry(6000, 6000), toon(0x356f3a)); gr.rotation.x = -Math.PI / 2; gr.position.y = -900; skySet.add(gr);
  const sea = new THREE.Mesh(new THREE.PlaneGeometry(6000, 3000), toon(0x2a6db0)); sea.rotation.x = -Math.PI / 2; sea.position.set(0, -899, -2500); skySet.add(sea); }
const BALLS = [];
for (let i = 0; i < 64; i++) { const fire = i < 28; const mat = fire ? flat(0xffb030) : toon(0x6a6462); const g = inked(new THREE.SphereGeometry(1, 16, 12), mat, fire ? 1.0 : 1.04, skySet); if (fire) g.children[1].visible = false; g.visible = false; BALLS.push({ g, mat, fire }); }
const DEBRIS = [];
for (let i = 0; i < 34; i++) { const big = i < 6; const m = inked(big ? new THREE.CylinderGeometry(0.6, 0.6, 2 + rnd(i) * 2, 12, 1, true, 0, 2) : new THREE.BoxGeometry(0.5 + rnd(i) * 0.8, 0.3, 0.4 + rnd(i + 1) * 0.6), toon(i % 3 ? WHITE : DARK, { side: THREE.DoubleSide }), 1.06, skySet);
  DEBRIS.push({ m, d: new THREE.Vector3(rnd(i + 40) - 0.5, rnd(i + 41) * 0.9 - 0.2, rnd(i + 42) - 0.5).normalize(), v: 14 + rnd(i + 43) * 22, spin: (rnd(i + 44) - 0.5) * 8 }); }

// =============== SET C: mission control ===============
const ctl = mkSet('control');
{ const fl = new THREE.Mesh(new THREE.PlaneGeometry(24, 22), toon(0x2a3346)); fl.rotation.x = -Math.PI / 2; ctl.add(fl);
  const wm = toon(0x1d2433);
  const bw = new THREE.Mesh(new THREE.PlaneGeometry(24, 10), wm); bw.position.set(0, 5, -5); ctl.add(bw);
  for (const sx of [-1, 1]) { const sw = new THREE.Mesh(new THREE.PlaneGeometry(22, 10), wm); sw.position.set(sx * 11, 5, 5); sw.rotation.y = -sx * Math.PI / 2; ctl.add(sw);
    for (let k = 0; k < 5; k++) { const p = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 3.2), flat(0x24304a)); p.position.set(sx * 10.95, 3.6, -2 + k * 3.2); p.rotation.y = -sx * Math.PI / 2; ctl.add(p);
      const li = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 0.08), flat(0x5ab0ff)); li.position.set(sx * 10.94, 5.0, -2 + k * 3.2); li.rotation.y = -sx * Math.PI / 2; ctl.add(li); } }
  const fw = new THREE.Mesh(new THREE.PlaneGeometry(24, 10), wm); fw.position.set(0, 5, 15); fw.rotation.y = Math.PI; ctl.add(fw);
  const ceil = new THREE.Mesh(new THREE.PlaneGeometry(24, 22), toon(0x121722)); ceil.rotation.x = Math.PI / 2; ceil.position.y = 9; ctl.add(ceil);
  for (let k = 0; k < 4; k++) { const l = new THREE.Mesh(new THREE.PlaneGeometry(16, 0.3), flat(0xdfe8ff)); l.rotation.x = Math.PI / 2; l.position.set(0, 8.95, -2 + k * 4); ctl.add(l); }
}
const CS = canvasTex(1280, 720);
let csKey = '';
function drawCtlScreen(mode, k, sec) {
  const key = mode + Math.round(k * 50) + Math.floor(sec) + (Math.sin(sec * 8) > 0); if (key === csKey) return; csKey = key; const c = CS.x;
  c.fillStyle = mode === 'lost' ? '#2a0606' : '#06101f'; c.fillRect(0, 0, 1280, 720);
  c.strokeStyle = mode === 'lost' ? '#5a1010' : '#13284a'; c.lineWidth = 2; for (let x = 0; x < 1280; x += 80) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, 720); c.stroke(); } for (let y = 0; y < 720; y += 80) { c.beginPath(); c.moveTo(0, y); c.lineTo(1280, y); c.stroke(); }
  c.textAlign = 'center'; c.font = '700 64px Space Grotesk, sans-serif';
  if (mode === 'count') { c.fillStyle = '#c6ff3d'; c.fillText('COUNTDOWN', 640, 140); c.font = '700 300px Space Grotesk, sans-serif'; c.fillStyle = '#ffffff'; c.fillText(String(Math.max(1, 3 - Math.floor(k * 3))), 640, 500); }
  else if (mode === 'nominal' || mode === 'veer') {
    c.lineWidth = 10; c.strokeStyle = '#5ab0ff'; c.beginPath(); c.moveTo(140, 640); c.quadraticCurveTo(300, 200, 1150, 120); c.stroke();
    const prog = clamp(k); const px = lerp(140, 700, prog), py = lerp(640, 270, Math.sqrt(prog));
    c.lineWidth = 12; c.strokeStyle = mode === 'veer' ? '#ff3b30' : '#c6ff3d'; c.beginPath(); c.moveTo(140, 640); c.lineTo(px, py);
    if (mode === 'veer') c.lineTo(px + 260, py + 200); c.stroke();
    c.fillStyle = '#ffffff'; c.font = '700 70px Space Grotesk, sans-serif'; c.textAlign = 'left'; c.fillText('T+ ' + String(Math.floor(sec)).padStart(2, '0') + ' s', 60, 100);
    c.textAlign = 'right'; c.fillStyle = mode === 'veer' ? '#ff5a4a' : '#3dff8a'; c.fillText(mode === 'veer' ? 'OFF COURSE' : 'NOMINAL', 1230, 100);
  } else if (mode === 'lost') { const on = Math.sin(sec * 8) > 0; c.fillStyle = on ? '#ff3b30' : '#a01810'; c.font = '700 170px Space Grotesk, sans-serif'; c.fillText('SIGNAL', 640, 330); c.fillText('LOST', 640, 500); }
  CS.t.needsUpdate = true;
}
const ctlScreen = new THREE.Mesh(new THREE.PlaneGeometry(12.8, 7.2), new THREE.MeshBasicMaterial({ map: CS.t, toneMapped: false })); ctlScreen.position.set(0, 4.6, -4.9); ctl.add(ctlScreen);
inked(new THREE.BoxGeometry(13.2, 7.6, 0.1), toon(0x0b0d12), 1.0, ctl).position.set(0, 4.6, -4.98);
const MON = canvasTex(256, 160);
{ const c = MON.x; c.fillStyle = '#071226'; c.fillRect(0, 0, 256, 160); c.strokeStyle = '#5ab0ff'; c.lineWidth = 4; c.beginPath(); for (let x = 0; x < 256; x += 8) c.lineTo(x, 90 + Math.sin(x * 0.07) * 30); c.stroke(); c.fillStyle = '#3dff8a'; for (let i = 0; i < 4; i++) c.fillRect(12, 12 + i * 12, 60 + rnd(i) * 100, 6); MON.t.needsUpdate = true; }
const MONR = canvasTex(256, 160); { const c = MONR.x; c.fillStyle = '#3a0808'; c.fillRect(0, 0, 256, 160); c.fillStyle = '#ff3b30'; c.font = '700 54px Space Grotesk, sans-serif'; c.textAlign = 'center'; c.fillText('ERROR', 128, 100); MONR.t.needsUpdate = true; }
const monMeshes = [];
const engineers = [];
const ROWS = [[1.2, 0], [4.6, 0.45], [8.0, 0.9]];
ROWS.forEach(([z, h], r) => {
  const tier = inked(new THREE.BoxGeometry(20, h + 0.02, 3.4), toon(0x323c52), 1.0, ctl); tier.position.set(0, h / 2, z + 0.6);
  const desk = inked(new THREE.BoxGeometry(14, 0.95, 0.9), toon(0x56607a), 1.01, ctl); desk.position.set(0, h + 0.47, z - 0.5);
  for (let k = 0; k < 5; k++) { const x = -5.6 + k * 2.8;
    const mon = inked(new THREE.BoxGeometry(1.0, 0.5, 0.1), toon(0x1c2130), 1.03, ctl); mon.position.set(x, h + 1.2, z - 0.75); mon.rotation.x = -0.35;
    const sc = new THREE.Mesh(new THREE.PlaneGeometry(0.92, 0.42), new THREE.MeshBasicMaterial({ map: MON.t, toneMapped: false })); sc.position.set(x, h + 1.21, z - 0.69); sc.rotation.x = -0.35; ctl.add(sc); monMeshes.push(sc);
    if ((k + r) % 2 === 0 || (r === 0 && k === 3)) { const shirt = [0xe9eef5, 0x9cc3e8, 0xf2e6c8, 0xc9d6a8][(k + r) % 4];
      const e = bean(shirt, { hair: [0x2b2118, 0x6b4a2b, 0x1a1a1a, 0xb08a50][(k * 3 + r) % 4], skin: [0xf2dcc6, 0xd9a882, 0x9a6a48, 0xf0cfb0][(k + r * 2) % 4] }); addHeadset(e);
      e.g.position.set(x, h, z + 0.35); e.g.rotation.y = Math.PI; ctl.add(e.g); engineers.push({ b: e, x, z: z + 0.35, h, r, k }); }
  }
});
const director = bean(0x2d3d5c, { hair: 0x3a2a1c }); addHeadset(director); ctl.add(director.g);

// =============== SET D: inside the rocket (equipment bay with the two guidance computers) ===============
const bay = mkSet('bay');
{ const shell = new THREE.Mesh(new THREE.CylinderGeometry(4, 4, 12, 40, 1, true), toon(0x9aa0ac, { side: THREE.BackSide })); shell.position.y = 3; bay.add(shell);
  for (let k = 0; k < 6; k++) { const rg = new THREE.Mesh(new THREE.TorusGeometry(3.95, 0.07, 6, 48), toon(0x7d8594)); rg.rotation.x = Math.PI / 2; rg.position.y = -2 + k * 2; bay.add(rg); }
  for (let k = 0; k < 16; k++) { const a = k / 16 * Math.PI * 2; const st = new THREE.Mesh(new THREE.BoxGeometry(0.12, 12, 0.12), toon(0x8a92a0)); st.position.set(Math.cos(a) * 3.92, 3, Math.sin(a) * 3.92); bay.add(st); }
  const deck = new THREE.Mesh(new THREE.CircleGeometry(4, 40), toon(0x6c7482)); deck.rotation.x = -Math.PI / 2; deck.position.y = 0; bay.add(deck);
  const shelf = inked(new THREE.BoxGeometry(4.6, 0.15, 1.6), toon(0x59606e), 1.02, bay); shelf.position.set(0, 2.0, -2.6);
  const pipes = [[-2.5, 0x3a6ad0], [-2.2, 0xd0a03a], [2.3, 0x3a3f4a]]; pipes.forEach(([x, c]) => { const p = new THREE.Mesh(new THREE.CylinderGeometry(0.07, 0.07, 12, 8), toon(c)); p.position.set(x, 3, -3.2); bay.add(p); });
}
const SRI = [];
const SRIT = [canvasTex(320, 200), canvasTex(320, 200)];
[['BACKUP', -1.2], ['ACTIVE', 1.2]].forEach(([nm, x], i) => {
  const g = new THREE.Group(); g.position.set(x, 2.08, -2.6); bay.add(g);
  inked(new THREE.BoxGeometry(1.8, 1.25, 1.1), toon(0x3a4150), 1.03, g).position.y = 0.62;
  const sc = new THREE.Mesh(new THREE.PlaneGeometry(1.4, 0.82), new THREE.MeshBasicMaterial({ map: SRIT[i].t, toneMapped: false })); sc.position.set(0, 0.72, 0.56); g.add(sc);
  const leds = []; for (let k = 0; k < 5; k++) { const l = new THREE.Mesh(new THREE.CircleGeometry(0.045, 10), flat(0x3dff8a)); l.position.set(-0.5 + k * 0.25, 0.16, 0.56); g.add(l); leds.push(l); }
  const lb = label(nm, '#c6ff3d', 70); lb.scale.set(1.2, 0.3, 1); lb.position.set(0, 1.45, 0.5); g.add(lb);
  const cable = new THREE.Mesh(new THREE.TorusGeometry(0.9, 0.05, 6, 20, Math.PI), toon(0x222222)); cable.position.set(-x * 0.5, -0.4, 0.2); cable.rotation.z = Math.PI; g.add(cable);
  SRI.push({ g, leds, lb });
});
const FC = new THREE.Group(); FC.position.set(0, 0, -1.2); bay.add(FC); // main flight computer below
inked(new THREE.BoxGeometry(1.6, 1.1, 1.0), toon(0x2f3542), 1.03, FC).position.y = 0.55;
const FCT = canvasTex(320, 200);
{ const s = new THREE.Mesh(new THREE.PlaneGeometry(1.25, 0.7), new THREE.MeshBasicMaterial({ map: FCT.t, toneMapped: false })); s.position.set(0, 0.62, 0.51); FC.add(s); }
const fcLabel = label('FLIGHT COMPUTER', '#ffffff', 52, 640, 128); fcLabel.scale.set(1.8, 0.36, 1); fcLabel.position.set(0, 1.35, 0.3); FC.add(fcLabel);
const keySRI = ['', '', ''];
function drawSRI(i, mode, v) {
  const T = i === 2 ? FCT : SRIT[i]; const key = mode + Math.floor(v); if (key === keySRI[i]) return; keySRI[i] = key; const c = T.x;
  c.fillStyle = mode === 'err' ? '#3a0606' : mode === 'garbage' ? '#1a0a0a' : '#061a10'; c.fillRect(0, 0, 320, 200);
  c.textAlign = 'center';
  if (mode === 'ok') { c.fillStyle = '#3dff8a'; c.font = '600 26px Inter, sans-serif'; c.fillText('SIDEWAYS SPEED', 160, 52); c.font = '700 76px Space Grotesk, sans-serif'; c.fillText(Math.floor(v).toLocaleString('en-US'), 160, 140); }
  else if (mode === 'err') { c.fillStyle = '#ff3b30'; c.font = '700 72px Space Grotesk, sans-serif'; c.fillText('ERROR', 160, 100); c.font = '600 26px Inter, sans-serif'; c.fillText('OVERFLOW', 160, 150); }
  else if (mode === 'garbage') { c.font = '700 30px monospace'; c.fillStyle = '#ff6b5e'; c.textAlign = 'left'; for (let r = 0; r < 5; r++) { let s = ''; for (let q = 0; q < 12; q++) s += '0123456789ABCDEF'[Math.floor(rnd(r * 13 + q + Math.floor(v) * 7) * 16)]; c.fillText(s, 26, 40 + r * 36); } }
  else if (mode === 'fc') { c.fillStyle = '#5ab0ff'; c.font = '700 44px Space Grotesk, sans-serif'; c.fillText('ON COURSE', 160, 115); }
  T.t.needsUpdate = true;
}
// data stream (garbage) particles drawn as small red cubes
const STREAM = []; for (let i = 0; i < 40; i++) { const m = new THREE.Mesh(new THREE.BoxGeometry(0.09, 0.09, 0.09), flat(i % 2 ? 0xff3b30 : 0xffb0a0)); bay.add(m); STREAM.push(m); }
// satellites in the fairing (separate set: same idea of a cylinder interior)
const fair = mkSet('fairing');
{ const shell = new THREE.Mesh(new THREE.CylinderGeometry(4.5, 4.5, 12, 40, 1, true), toon(0xe9eaee, { side: THREE.BackSide })); shell.position.y = 4; fair.add(shell);
  for (let k = 0; k < 6; k++) { const rg = new THREE.Mesh(new THREE.TorusGeometry(4.45, 0.06, 6, 48), toon(0xa0a6b4)); rg.rotation.x = Math.PI / 2; rg.position.y = -2 + k * 2.2; fair.add(rg); } }
const SATS = [];
for (let i = 0; i < 4; i++) { const g = new THREE.Group(); const lvl = Math.floor(i / 2), sx = i % 2 ? 1 : -1; g.position.set(sx * 1.6, 1 + lvl * 2.6, -0.3 * lvl); fair.add(g);
  inked(new THREE.CylinderGeometry(1.25, 1.25, 1.1, 24), toon(0x2b3a6a), 1.03, g).position.y = 0;
  const gold = new THREE.Mesh(new THREE.CylinderGeometry(1.26, 1.26, 0.25, 24), toon(0xe0b040)); gold.position.y = 0.6; g.add(gold);
  for (let k = 0; k < 2; k++) { const boom = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 1.4, 6), toon(0xcccccc)); boom.position.set(0, 1.3, 0); boom.rotation.z = k ? 0.5 : -0.5; g.add(boom); }
  for (let k = 0; k < 12; k++) { const cell = new THREE.Mesh(new THREE.PlaneGeometry(0.42, 0.5), flat(0x3a5ad0)); const a = k / 12 * Math.PI * 2; cell.position.set(Math.sin(a) * 1.265, 0, Math.cos(a) * 1.265); cell.rotation.y = a; g.add(cell); }
  SATS.push(g); }

// =============== SET E: the data void (64-bit -> 16-bit box) ===============
const data = mkSet('data');
{ const grid = new THREE.GridHelper(200, 100, 0x2a5a20, 0x173012); grid.position.y = -4; data.add(grid); }
const CELL = 0.5;
const BIG = []; // 64 cells (8x8)
for (let i = 0; i < 64; i++) { const m = inked(new THREE.BoxGeometry(CELL * 0.86, CELL * 0.86, CELL * 0.86), new THREE.MeshBasicMaterial({ color: 0x3dff8a, toneMapped: false }), 1.08, data); BIG.push({ m, bit: rnd(i + 9) > 0.5 }); }
const boxG = new THREE.Group(); boxG.position.set(0, 0, 0); data.add(boxG);
const boxW = 4 * CELL * 1.05 + 0.3;
const boxMesh = new THREE.Mesh(new THREE.BoxGeometry(boxW, boxW, CELL + 0.3), new THREE.MeshBasicMaterial({ color: 0x5ab0ff, transparent: true, opacity: 0.12, depthWrite: false })); boxG.add(boxMesh);
const boxEdges = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(boxW, boxW, CELL + 0.3)), new THREE.LineBasicMaterial({ color: 0x9fd0ff })); boxG.add(boxEdges);
const NUM = canvasTex(1024, 256); let numKey = '';
function drawNum(txt, col, sub) { const key = txt + col + sub; if (key === numKey) return; numKey = key; const c = NUM.x; c.clearRect(0, 0, 1024, 256);
  c.textAlign = 'center'; c.font = '700 190px Space Grotesk, sans-serif'; c.lineWidth = 18; c.strokeStyle = '#07070c'; c.strokeText(txt, 512, 180); c.fillStyle = col; c.fillText(txt, 512, 180);
  NUM.t.needsUpdate = true; }
const numSprite = new THREE.Sprite(new THREE.SpriteMaterial({ map: NUM.t, transparent: true, depthTest: false, toneMapped: false })); numSprite.renderOrder = 12; numSprite.scale.set(6, 1.5, 1); data.add(numSprite);
const lbl64 = label('64-BIT', '#3dff8a', 90); lbl64.scale.set(3.2, 0.8, 1); data.add(lbl64);
const lbl16 = label('16-BIT BOX', '#9fd0ff', 74); lbl16.scale.set(3.2, 0.8, 1); data.add(lbl16);
const lblMax = label('MAX 32,767', '#ffd23d', 76); lblMax.scale.set(3.4, 0.85, 1); data.add(lblMax);
const lblErr = label('ERROR', '#ff3b30', 110); lblErr.scale.set(5, 1.25, 1); data.add(lblErr);
// speed race: two vertical bars
const race = new THREE.Group(); data.add(race);
const bars = [0x9fd0ff, 0xc6ff3d].map((c, i) => { const m = new THREE.Mesh(new THREE.BoxGeometry(1.3, 1, 1.3), new THREE.MeshBasicMaterial({ color: c, toneMapped: false })); m.position.x = i ? 1.3 : -1.3; race.add(m);
  const e = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(1.3, 1, 1.3)), new THREE.LineBasicMaterial({ color: 0x07070c })); m.add(e); return m; });
const rl4 = label('ARIANE 4', '#9fd0ff', 72); rl4.scale.set(2.6, 0.65, 1); race.add(rl4);
const rl5 = label('ARIANE 5', '#c6ff3d', 72); rl5.scale.set(2.6, 0.65, 1); race.add(rl5);
const rlx = label('5× FASTER', '#ffd23d', 84); rlx.scale.set(3.6, 0.9, 1); race.add(rlx);
const DUST = new THREE.Points(new THREE.BufferGeometry().setAttribute('position', new THREE.Float32BufferAttribute(Array.from({ length: 900 }, (_, i) => (rnd(i) - 0.5) * 40), 3)), new THREE.PointsMaterial({ color: 0x3dff8a, size: 3, sizeAttenuation: false, transparent: true, opacity: 0.6 })); data.add(DUST);

// =============== SET F: assembly hangar (Ariane 4 -> Ariane 5) ===============
const hangar = mkSet('hangar');
{ const f = new THREE.Mesh(new THREE.PlaneGeometry(60, 60), toon(0x8a8d94)); f.rotation.x = -Math.PI / 2; hangar.add(f);
  for (let i = -5; i <= 5; i++) { const l = new THREE.Mesh(new THREE.PlaneGeometry(0.12, 60), flat(0xd8b23a)); l.rotation.x = -Math.PI / 2; l.position.set(i * 5, 0.01, 0); hangar.add(l); }
  const wm = toon(0x5d6470); const bw = new THREE.Mesh(new THREE.PlaneGeometry(60, 40), wm); bw.position.set(0, 20, -12); hangar.add(bw);
  for (const sx of [-1, 1]) { const s = new THREE.Mesh(new THREE.PlaneGeometry(60, 40), wm); s.position.set(sx * 16, 20, 0); s.rotation.y = -sx * Math.PI / 2; hangar.add(s); }
  for (let k = 0; k < 8; k++) { const b = inked(new THREE.BoxGeometry(0.5, 40, 0.5), toon(0x3d434e), 1.02, hangar); b.position.set(-14 + k * 4, 20, -11.7); }
  for (let k = 0; k < 6; k++) { const l = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 0.5), flat(0xfff4d8)); l.position.set(-10 + k * 4, 31, -11.6); hangar.add(l); }
}
const A4 = makeA4(); A4.position.set(-5, 0, -4); A4.scale.setScalar(0.85); hangar.add(A4);
const A5h = makeA5(); A5h.g.position.set(5, 0, -4); A5h.g.scale.setScalar(0.85); A5h.flames.forEach(f => f.visible = false); hangar.add(A5h.g);
const hl4 = label('OLD: ARIANE 4', '#9fd0ff', 64, 640, 128); hl4.scale.set(6.5, 1.3, 1); hl4.position.set(-5, 26.5, -3); hangar.add(hl4);
const hl5 = label('NEW: ARIANE 5', '#c6ff3d', 64, 640, 128); hl5.scale.set(6.5, 1.3, 1); hl5.position.set(5, 26.5, -3); hangar.add(hl5);
const chip = new THREE.Group(); hangar.add(chip);
inked(new THREE.BoxGeometry(1.6, 0.3, 1.6), toon(0x1c1f26), 1.06, chip);
{ const top = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 1.2), flat(0xc6ff3d)); top.rotation.x = -Math.PI / 2; top.position.y = 0.16; chip.add(top);
  for (let k = 0; k < 6; k++) for (const s of [-1, 1]) { const p = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.06, 0.3), flat(0xd8d8d8)); p.position.set(-0.6 + k * 0.24, -0.05, s * 0.92); chip.add(p); } }
const chipLbl = label('OLD CODE', '#c6ff3d', 80); chipLbl.scale.set(3.2, 0.8, 1); chipLbl.position.y = 1.3; chip.add(chipLbl);
const tech = bean(0xf0f0f0, { hair: 0x6b4a2b, skin: 0xd9a882 }); hangar.add(tech.g);
const clip = inked(new THREE.BoxGeometry(0.5, 0.65, 0.04), toon(0x8a5a2a), 1.1, tech.arms[0]); clip.position.set(0, -0.6, 0.18);

// =============== SET G: the swamp (debris) ===============
const swamp = mkSet('swamp');
{ const w = new THREE.Mesh(new THREE.PlaneGeometry(800, 800), toon(0x2e4a3a)); w.rotation.x = -Math.PI / 2; swamp.add(w);
  for (let i = 0; i < 120; i++) { const a = rnd(i + 900) * Math.PI * 2, r = 12 + rnd(i + 901) * 120; const x = Math.cos(a) * r, z = Math.sin(a) * r - 20; if (z > -3 && Math.abs(x) < 15) continue;
    const t = new THREE.Group(); t.position.set(x, 0, z); t.scale.setScalar(1 + rnd(i + 902)); swamp.add(t);
    for (let k = 0; k < 5; k++) { const rt = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.1, 2.2, 5), toon(0x4a3a2a)); const aa = k / 5 * Math.PI * 2; rt.position.set(Math.cos(aa) * 0.6, 0.9, Math.sin(aa) * 0.6); rt.rotation.set(Math.sin(aa) * 0.5, 0, -Math.cos(aa) * 0.5); t.add(rt); }
    inked(new THREE.CylinderGeometry(0.15, 0.2, 2.5, 6), toon(0x4a3a2a), 1.1, t).position.y = 2.6;
    for (let k = 0; k < 3; k++) { const c = inked(new THREE.SphereGeometry(1.5 + rnd(i * 3 + k) * 0.8, 10, 8), toon([0x2a5a2e, 0x356a34, 0x24502a][k]), 1.05, t); c.position.set((rnd(i + k) - 0.5) * 2, 4 + rnd(i * 2 + k), (rnd(i * 4 + k) - 0.5) * 2); } }
}
const WRECK = [];
[[0, 0, 0, 1.6], [-4, 0, -6, 1.0], [5, 0, -9, 1.2], [-2, 0, -16, 0.9]].forEach(([x, y, z, s], i) => {
  const g = new THREE.Group(); g.position.set(x, y, z); g.rotation.set(0.3 + i * 0.2, i * 1.3, 0.5); g.scale.setScalar(s); swamp.add(g);
  inked(new THREE.CylinderGeometry(1.3, 1.3, 3.5, 24, 1, true, 0, 3.6), toon(WHITE, { side: THREE.DoubleSide }), 1.04, g);
  const b = new THREE.Mesh(new THREE.CylinderGeometry(1.32, 1.32, 0.4, 24, 1, true, 0, 3.6), toon(DARK, { side: THREE.DoubleSide })); b.position.y = 1.2; g.add(b);
  WRECK.push({ x, z, s });
});

// ---------- shots ----------
const PADY = 1.6;
const S = {
  blast:     { set: 'sky', c0: [-24, 3, 44], c1: [-36, 7, 66], l0: [0, 14, 0], l1: [0, 12, 0], fov: 50 },
  debrisFall:{ set: 'sky', c0: [40, 22, 70], c1: [36, 12, 64], l0: [0, 8, 0], l1: [0, -4, 0], fov: 52 },
  stunned:   { set: 'control', c0: [-1.6, 2.3, -1.4], c1: [-0.9, 2.2, -0.9], l0: [0, 1.6, 2.5], l1: [0.2, 1.7, 2.5], fov: 50 },
  lostScreen:{ set: 'control', c0: [2.4, 2.4, 3.4], c1: [1.2, 2.9, 1.8], l0: [0, 4.2, -4.9], l1: [0, 4.5, -4.9], fov: 50 },
  number:    { set: 'data', orbit: { c: [0, 1.2, 0], r0: 10, r1: 7.5, a0: -0.5, a1: 0.4, h0: -0.6, h1: 0.4 }, fov: 48 },
  diveIn:    { set: 'sky', c0: [12, 13, 26], c1: [1.9, 12.5, 2.4], l0: [0, 12, 0], l1: [0, 12, 0], fov: 46 },
  jungle:    { set: 'pad', c0: [70, 46, 150], c1: [32, 24, 78], l0: [0, 14, 0], l1: [0, 14, 0], fov: 50 },
  pad:       { set: 'pad', c0: [10, 1.0, 15], c1: [7, 0.9, 11.5], l0: [0, 16, 0], l1: [0, 19, 0], fov: 56 },
  padCrane:  { set: 'pad', c0: [6, 4, 10], c1: [5, 28, 12], l0: [0, 8, 0], l1: [0, 26, 0], fov: 48 },
  sats:      { set: 'fairing', c0: [0.8, 1.6, 4.3], c1: [-0.6, 3.4, 4.1], l0: [0, 1.6, 0], l1: [0, 2.6, -0.3], fov: 58 },
  control:   { set: 'control', c0: [-6, 6.5, 13.5], c1: [5, 5.8, 12.5], l0: [0, 3.4, -3], l1: [0, 3.6, -3], fov: 54 },
  engineer:  { set: 'control', c0: [-4.1, 2.15, -1.8], c1: [-4.4, 2.05, -1.35], l0: [-5.6, 1.65, 1.55], l1: [-5.6, 1.65, 1.55], fov: 42 },
  ignite:    { set: 'pad', c0: [9, 2.6, 14], c1: [7.5, 2.2, 12], l0: [0, 2.5, 0], l1: [0, 3, 0], fov: 52 },
  liftoff:   { set: 'pad', c0: [34, 3, 60], c1: [30, 4, 56], l0: [0, 14, 0], l1: [0, 34, 0], fov: 48 },
  cheer:     { set: 'control', c0: [0.5, 3.4, -3.8], c1: [0, 3.1, -3.1], l0: [0, 1.6, 4], l1: [0, 1.7, 4], fov: 54 },
  climb:     { set: 'sky', c0: [12, -8, 24], c1: [9, 4, 20], l0: [0, 10, 0], l1: [0, 12, 0], fov: 50 },
  bay:       { set: 'bay', c0: [0.6, 1.0, 3.6], c1: [0, 2.7, 2.9], l0: [0, 1.6, -2.6], l1: [0, 2.6, -2.6], fov: 58 },
  screen:    { set: 'bay', c0: [1.7, 3.0, -0.5], c1: [1.3, 2.85, -1.1], l0: [1.2, 2.8, -2.04], l1: [1.2, 2.8, -2.04], fov: 40 },
  race:      { set: 'data', c0: [4, -2.5, 13], c1: [2.5, 3, 14], l0: [0, -1.2, 0], l1: [0, 2.5, 0], fov: 54 },
  speedo:    { set: 'bay', c0: [2.6, 3.5, -0.8], c1: [1.9, 3.1, -1.25], l0: [1.2, 2.8, -2.04], l1: [1.2, 2.8, -2.04], fov: 38 },
  bits:      { set: 'data', orbit: { c: [0, 0.3, 0], r0: 7.5, r1: 6.4, a0: 0.5, a1: -0.25, h0: 1.2, h1: 0.4 }, fov: 48 },
  box:       { set: 'data', c0: [-2, 1.2, 7.5], c1: [0, 0.6, 6.2], l0: [0, 0.2, 0], l1: [0, 0.2, 0], fov: 48 },
  limit:     { set: 'data', c0: [2.5, 1.6, 9.5], c1: [1.2, 1.2, 8.2], l0: [0, 1.4, 0], l1: [0, 1.4, 0], fov: 50 },
  grow:      { set: 'data', c0: [-1.5, 0.8, 8.4], c1: [-0.6, 0.9, 7.4], l0: [0, 1.4, 0], l1: [0, 1.4, 0], fov: 52 },
  overflow:  { set: 'data', c0: [0, 1, 5.5], c1: [0, 1.6, 8.5], l0: [0, 0.8, 0], l1: [0, 1.0, 0], fov: 50 },
  crash:     { set: 'bay', c0: [1.3, 2.85, 0.4], c1: [1.25, 2.8, -0.95], l0: [1.2, 2.75, -2.04], l1: [1.2, 2.75, -2.04], fov: 42 },
  backup:    { set: 'bay', c0: [0.4, 3.1, 0.8], c1: [-0.9, 2.9, -0.2], l0: [-1.0, 2.75, -2.04], l1: [-1.2, 2.75, -2.04], fov: 46 },
  same:      { set: 'bay', c0: [0, 3.4, 1.8], c1: [0, 3.0, 0.9], l0: [0, 2.6, -2.6], l1: [0, 2.6, -2.6], fov: 48 },
  worried:   { set: 'control', c0: [1.1, 0.9, -0.1], c1: [0.8, 1.0, -0.4], l0: [0.3, 1.75, -3.1], l1: [0.3, 1.8, -3.1], fov: 46 },
  garbage:   { set: 'bay', c0: [2.6, 2.3, 1.7], c1: [2.0, 1.8, 1.0], l0: [0.6, 1.4, -1.6], l1: [0.4, 1.2, -1.4], fov: 50 },
  nozzle:    { set: 'sky', c0: [7, -4, 7], c1: [5.5, -2.5, 5.5], l0: [1.2, 0.5, 0], l1: [1.0, 0.5, 0], fov: 50 },
  veer:      { set: 'sky', c0: [34, 2, 46], c1: [30, 6, 42], l0: [0, 8, 0], l1: [-6, 6, 0], fov: 50 },
  breakup:   { set: 'sky', c0: [26, 8, 38], c1: [22, 9, 34], l0: [-4, 8, 0], l1: [-4, 7, 0], fov: 52 },
  boom2:     { set: 'sky', c0: [36, 4, 62], c1: [44, 10, 76], l0: [-4, 8, 0], l1: [-4, 6, 0], fov: 52 },
  hangar:    { set: 'hangar', c0: [0, 2, 22], c1: [0, 15, 26], l0: [0, 6, -4], l1: [0, 17, -4], fov: 56 },
  chip:      { set: 'hangar', chipCam: true, fov: 50 },
  facepalm:  { set: 'hangar', c0: [0.9, 0.9, 5.4], c1: [1.1, 1.05, 4.8], l0: [1.5, 1.75, 2], l1: [1.5, 1.8, 2], fov: 44 },
  swamp:     { set: 'swamp', c0: [7, 2.8, 22], c1: [3.5, 2.0, 15], l0: [0, 2.5, -4], l1: [0, 2.5, -5], fov: 50 },
  padEmpty:  { set: 'pad', c0: [16, 3, 24], c1: [11, 2.6, 17], l0: [0, 4, 0], l1: [0, 4.5, 0], fov: 50 },
  outro:     { set: 'pad', c0: [0, 6, 34], c1: [0, 44, 70], l0: [0, 6, 0], l1: [0, 40, -220], fov: 50 },
};
const ORDER = {}; (window.SHOTS || []).forEach((s, i) => { if (!(s.shot in ORDER)) ORDER[s.shot] = i; });
function shotAt(t) {
  const sh = window.SHOTS; let cur = sh[sh.length - 1], idx = sh.length - 1;
  if (t < sh[0].start) return { name: sh[0].shot, p: 0, local: 0, s: sh[0], idx: 0 };
  for (let i = 0; i < sh.length; i++) { const s = sh[i]; if (t >= s.start && t < s.start + s.dur) { cur = s; idx = i; break; } }
  return { name: cur.shot, p: clamp((t - cur.start) / cur.dur), local: t - cur.start, s: cur, idx };
}
const tStart = n => { const s = window.SHOTS.find(x => x.shot === n); return s ? s.start : 0; };
const tDur = n => { const s = window.SHOTS.find(x => x.shot === n); return s ? s.dur : 1; };
const V3 = (x, y, z) => new THREE.Vector3(x, y, z);

function explosion(age, cx, cy, cz, R = 13) {
  if (age < 0) return;
  const grow = 1 - Math.exp(-age * 3.0);
  BALLS.forEach((B, i) => { const d = V3(rnd(i + 1) - 0.5, rnd(i + 2) - 0.35, rnd(i + 3) - 0.5).normalize();
    let r, s;
    if (B.fire) { r = R * grow * (0.05 + 0.55 * rnd(i + 4)); s = R * 0.26 * (0.6 + rnd(i + 5)) * (0.5 + Math.min(age, 1) * 0.6) * clamp(1.7 - age * 0.45);
      B.mat.color.set([0xfff3b0, 0xffb030, 0xff6a1a, 0xffd060][i % 4]); }
    else { r = R * grow * (0.35 + 0.75 * rnd(i + 4)); s = R * 0.28 * (0.7 + rnd(i + 5)) * (0.35 + Math.min(age, 2) * 0.3) * clamp((age - 0.08) * 5);
      B.mat.color.set(new THREE.Color(0x4a4442).lerp(new THREE.Color(0xa8a29c), clamp(age / 4 + rnd(i) * 0.3))); }
    B.g.visible = s > 0.05; B.g.position.set(cx + d.x * r, cy + d.y * r + age * 1.2, cz + d.z * r - (B.fire ? -1 : 1.5)); B.g.scale.setScalar(Math.max(0.01, s)); });
  for (let i = 0; i < 10; i++) emit(FIRE, cx + (rnd(i) - 0.5) * R * 0.6, cy + (rnd(i + 1) - 0.5) * R * 0.5, cz + 3, R * 0.9 * (0.6 + rnd(i + 2)), 0xff9a40, 0.35 * clamp(1.6 - age * 0.5) * (0.8 + 0.2 * Math.sin(age * 25 + i)));
  DEBRIS.forEach((D, i) => { const p = (a) => V3(cx + D.d.x * D.v * a, cy + D.d.y * D.v * a - 4.5 * a * a, cz + D.d.z * D.v * a);
    D.m.visible = true; D.m.position.copy(p(age)); D.m.rotation.set(D.spin * age, D.spin * 0.7 * age, 0);
    for (let j = 1; j <= 6; j++) { const a = age - j * 0.09; if (a <= 0) break; const q = p(a); emit(SMOKE, q.x, q.y, q.z, 0.8 + j * 0.35 + a * 0.5, 0xd8d2c8, 0.7 - j * 0.09); }
    emit(FIRE, D.m.position.x, D.m.position.y, D.m.position.z, 1.6 * clamp(2 - age * 0.5), 0xffc070, 0.9); });
}
// rocket exhaust trail behind the flying rocket: tilt(age) gives the pitch history
function trail(tilt, t, speed = 22, n = 70) {
  let pos = V3(0, -1.5, 0); const step = 1.6, ph = (t * speed) % step;
  for (let j = 0; j < n; j++) { const a = tilt(t - j * 0.07); const dir = V3(-Math.sin(a), Math.cos(a), 0); pos = pos.clone().addScaledVector(dir, -(j === 0 ? ph : step));
    const s = 2.2 + j * 0.28; emit(SMOKE, pos.x + (rnd(j) - 0.5) * 0.6, pos.y, pos.z + (rnd(j + 3) - 0.5) * 0.6, s, 0xf4f1ea, clamp(1 - j / n) * 0.95); }
}
function flames(on, t) { R5.flames.forEach((f, i) => { f.visible = on > 0; f.scale.set(1, on * (0.9 + 0.15 * Math.sin(t * 40 + i)), 1); }); }

function render(t) {
  const { name, p, local, idx } = shotAt(t);
  const sh = S[name] || S.pad;
  for (const k in SETS) SETS[k].visible = k === sh.set;
  resetPools();
  const pulse = 0.5 + 0.5 * Math.sin(t * 9);
  sky.visible = stars.visible = false; scene.fog = null; redL.intensity = 0; warmL.intensity = 0;
  R5.g.visible = false; R5.g.position.set(0, 0, 0); R5.g.rotation.set(0, 0, 0); R5.core.rotation.set(0, 0, 0); R5.core.position.set(0, 0, 0);
  R5.boosters.forEach((b, i) => { b.position.set(i ? 2.35 : -2.35, 0, 0); b.rotation.set(0, 0, 0); }); R5.bNoz.forEach(n => n.rotation.set(0, 0, 0)); R5.vul.rotation.set(0, 0, 0); flames(0, t);
  DEBRIS.forEach(D => D.m.visible = false); BALLS.forEach(B => B.g.visible = false);
  const dusk = name === 'padEmpty' || name === 'outro';
  // ----- set looks -----
  if (sh.set === 'pad') {
    sky.visible = true;
    if (dusk) { setSky(0x2a2a6a, 0xc0607a, 0xffb060); scene.fog = new THREE.Fog(0xd89070, 120, 900); amb.color.set(0xffd0c0); amb.intensity = 0.75; key.color.set(0xffa060); key.intensity = 1.6; key.position.set(-30, 12, -60); }
    else { setSky(0x2a64c8, 0x6aa6e6, 0xd6ecf8); scene.fog = new THREE.Fog(0xbcd8ee, 150, 1100); amb.color.set(0xffffff); amb.intensity = 0.95; key.color.set(0xfff0d8); key.intensity = 1.9; key.position.set(30, 50, 40); }
    R5.g.visible = !dusk; R5.g.position.set(0, PADY, 0);
    if (name === 'ignite') { const k = ease(p / 0.35); flames(k, t); R5.g.position.y = PADY + ease((p - 0.75) / 0.25) * 0.6;
      for (let i = 0; i < 90; i++) { const a = local - 0.08 - i * 0.022; if (a < 0) continue; const dir = rnd(i) * Math.PI * 2; const r = 3 + a * (9 + rnd(i + 1) * 8);
        emit(SMOKE, Math.cos(dir) * r, 0.6 + a * (0.6 + rnd(i + 2) * 1.2), Math.sin(dir) * r * 0.7 - 2, 2.5 + a * 3, 0xf2eee6, 0.8 * clamp(1.3 - a * 0.4)); } }
    if (name === 'liftoff') { flames(1, t); const h = 1.5 * local * local + 1.5 * local; R5.g.position.y = PADY + 0.6 + h;
      for (let i = 0; i < 150; i++) { const a = local + tDur('ignite') - 0.08 - i * 0.03; if (a < 0) continue; const dir = rnd(i) * Math.PI * 2; const r = 4 + a * (8 + rnd(i + 1) * 7);
        emit(SMOKE, Math.cos(dir) * r, 1 + a * (1.4 + rnd(i + 2) * 2), Math.sin(dir) * r * 0.7, 4 + a * 4.5, 0xf2eee6, clamp(1.2 - a * 0.2)); }
      for (let j = 0; j < 40; j++) { const y = PADY + 0.6 + h - 2 - j * 1.2; if (y < 2) break; emit(SMOKE, (rnd(j) - 0.5) * 0.8, y, 0, 2.4 + j * 0.15, 0xf6f3ec, 0.9); } }
    if (dusk) { for (let i = 0; i < 40; i++) { const a = (t * 0.6 + rnd(i) * 20) % 20; emit(SMOKE, (rnd(i + 1) - 0.5) * 40 + a * 1.5, 1 + a * 0.6, (rnd(i + 2) - 0.5) * 30, 8 + a, 0x9a8a88, 0.2 * clamp(1 - a / 20)); } }
  } else if (sh.set === 'sky') {
    sky.visible = true; setSky(0x1a48a8, 0x4f8ee0, 0xcde6f8); scene.fog = new THREE.Fog(0xbcd6ee, 200, 1800);
    amb.color.set(0xffffff); amb.intensity = 0.95; key.color.set(0xfff0d8); key.intensity = 2.0; key.position.set(40, 60, 50);
    cloudPuffs.forEach((c, i) => { if (c.parent === skySet) c.position.y = -140 + rnd(i + 501) * 10 - ((t * 30) % 200) + 100; });
    const boomN = name === 'blast' || name === 'debrisFall' || name === 'boom2';
    if (name === 'blast' || name === 'debrisFall') { const age = name === 'blast' ? 0.45 + local * 0.8 : 0.45 + tDur('blast') * 0.8 + local * 0.8; explosion(age, 0, 8, 0);
      // the two boosters fly off trailing smoke (classic image)
      for (const sx of [-1, 1]) { for (let j = 0; j < 30; j++) { const a = age - j * 0.06; if (a < 0) break; emit(SMOKE, sx * (2 + a * 9), 8 + a * 7 - a * a * 1.2, -a * 2, 1.8 + j * 0.25, 0xf4f1ea, 0.85 - j * 0.025); } } }
    else if (name === 'boom2') { const age = local * 0.85 + 0.05; explosion(age, -4, 7, 0, 15); }
    else {
      R5.g.visible = true; flames(1, t);
      let tilt = () => 0;
      if (name === 'climb' || name === 'diveIn') tilt = (x) => -0.08 * Math.sin(x * 0.3);
      if (name === 'nozzle') { const k = ease(p / 0.55); R5.bNoz[0].rotation.z = -0.45 * k; R5.bNoz[1].rotation.z = -0.45 * k; R5.vul.rotation.z = -0.2 * k; }
      const T0 = tStart('veer');
      if (name === 'veer') tilt = (x) => 1.15 * ease((x - T0) / tDur('veer'));
      if (name === 'breakup') tilt = () => 1.15;
      const a = tilt(t); R5.g.rotation.z = a; R5.g.position.set(-Math.sin(a) * 0, 0, 0);
      if (name === 'veer') { R5.g.position.x = -8 * ease(p) ; R5.bNoz.forEach(n => n.rotation.z = -0.45); }
      if (name === 'breakup') { R5.g.position.x = -8; const k = ease(p / 0.7);
        R5.boosters[0].position.set(-2.35 - k * 6, -k * 2, k * 2); R5.boosters[0].rotation.z = k * 0.9; R5.boosters[1].position.set(2.35 + k * 5, k * 3, -k * 2); R5.boosters[1].rotation.z = -k * 1.2;
        R5.core.rotation.z = k * 0.5; R5.core.position.y = -k * 1;
        if (p > 0.55) explosion((p - 0.55) * tDur('breakup'), -8 - Math.sin(1.15) * 9, 3, 0, 8); }
      if (name !== 'nozzle') { const off = R5.g.position.x; const tt = (x) => tilt(x); let pos = V3(off, 0, 0); const step = 1.6, ph = (t * 22) % step;
        for (let j = 0; j < 80; j++) { const aa = tt(t - j * 0.07); const dir = V3(-Math.sin(aa), Math.cos(aa), 0); pos = pos.clone().addScaledVector(dir, -(j === 0 ? ph + 1.5 : step));
          if (name === 'veer') pos.x += 0.1 * ease(p);
          emit(SMOKE, pos.x + (rnd(j) - 0.5) * 0.6, pos.y, pos.z + (rnd(j + 3) - 0.5) * 0.6, 2.4 + j * 0.3, 0xf4f1ea, clamp(1 - j / 80) * 0.95); } }
      else { for (let j = 0; j < 30; j++) for (const sx of [-1, 0, 1]) emit(SMOKE, sx * 2.35 - (sx ? 0.45 * j * 0.3 * Math.sign(1) : 0), -3 - j * 1.4, (rnd(j + sx) - 0.5), 1.5 + j * 0.35, 0xf4f1ea, clamp(1 - j / 30) * 0.9); }
    }
  } else if (sh.set === 'control') {
    scene.background = new THREE.Color(0x0a0e18);
    const lost = ['stunned', 'lostScreen', 'worried'].includes(name);
    amb.color.set(lost ? 0xc8b8d8 : 0xd8e0ff); amb.intensity = lost ? 0.6 : 0.85; key.color.set(0xffe2c0); key.intensity = 1.3; key.position.set(4, 8, 10);
    warmL.position.set(0, 3, 3); warmL.intensity = 10; if (lost) { redL.position.set(0, 4, -3); redL.intensity = 14 + 18 * pulse; }
    const mode = name === 'control' || name === 'engineer' ? 'count' : name === 'cheer' ? 'nominal' : name === 'worried' ? 'veer' : 'lost';
    drawCtlScreen(mode, name === 'control' ? p * 0.33 : name === 'engineer' ? 0.34 + p * 0.33 : p * 0.15, name === 'cheer' ? 1 + local : t);
    monMeshes.forEach((m, i) => m.material.map = lost && i % 3 !== 1 ? MONR.t : MON.t);
  } else if (sh.set === 'bay') {
    scene.background = new THREE.Color(0x0a0c10); amb.color.set(0xdfe6ff); amb.intensity = 0.8; key.color.set(0xffffff); key.intensity = 1.2; key.position.set(2, 6, 6);
    warmL.position.set(0, 3, 0); warmL.intensity = ['crash', 'backup', 'same', 'garbage'].includes(name) ? 1 : 6;
    const err = ['crash', 'backup', 'same', 'garbage'].includes(name);
    const crashK = name === 'crash' ? p > 0.35 : err;
    if (crashK) { redL.position.set(0, 3.5, -1); redL.intensity = 6 + 8 * pulse; }
    const speedV = name === 'screen' ? 12000 + p * 6000 : name === 'speedo' ? 22000 + p * 9000 : 9000;
    drawSRI(1, crashK ? 'err' : 'ok', name === 'crash' ? 32000 + p * 2400 : speedV);
    drawSRI(0, err || name === 'speedo' && false ? 'err' : 'ok', speedV);
    drawSRI(2, name === 'garbage' ? 'garbage' : 'fc', name === 'garbage' ? t * 12 : 0);
    SRI.forEach((S_, i) => S_.leds.forEach((l, k) => l.material.color.set((i === 1 ? crashK : err) ? (pulse > 0.5 && k === 0 ? 0xff3b30 : 0x301010) : (Math.sin(t * 7 + k * 2 + i) > 0 ? 0x3dff8a : 0x1a6a3a))));
    STREAM.forEach((m, i) => { m.visible = name === 'garbage'; if (!m.visible) return; const a = ((t * 0.8 + i / STREAM.length) % 1);
      const P0 = V3(1.2, 2.1, -2.1), P1 = V3(0.9, 0.6, -0.1), P2 = V3(0, 0.9, -0.65); const q = P0.clone().multiplyScalar((1 - a) * (1 - a)).add(P1.clone().multiplyScalar(2 * a * (1 - a))).add(P2.clone().multiplyScalar(a * a));
      m.position.set(q.x + (rnd(i) - 0.5) * 0.15, q.y + (rnd(i + 1) - 0.5) * 0.15, q.z); m.rotation.set(t * 3 + i, t * 2, 0); });
  } else if (sh.set === 'fairing') {
    scene.background = new THREE.Color(0x0a0c10); amb.color.set(0xffffff); amb.intensity = 0.9; key.color.set(0xfff0e0); key.intensity = 1.4; key.position.set(3, 8, 6);
    warmL.position.set(0, 3, 2); warmL.intensity = 8;
  } else if (sh.set === 'data') {
    scene.background = new THREE.Color(0x020604); scene.fog = new THREE.Fog(0x020604, 12, 60); amb.intensity = 1;
    DUST.rotation.y = t * 0.05;
    const showBits = ['bits', 'box', 'number'].includes(name), showBox = ['box', 'limit', 'grow', 'overflow'].includes(name);
    race.visible = name === 'race'; boxG.visible = showBox && !(name === 'overflow' && p > 0.12);
    lbl64.visible = name === 'bits'; lbl64.position.set(0, 3.0, 0); lbl16.visible = name === 'box'; lbl16.position.set(0, -2.0, 0);
    lblMax.visible = name === 'limit' || name === 'grow'; lblMax.position.set(0, 2.5, 0.4); lblErr.visible = name === 'overflow' && p > 0.12; lblErr.position.set(0, 2.6, 0); lblErr.scale.set(5 * (1 + 0.05 * pulse), 1.25 * (1 + 0.05 * pulse), 1);
    numSprite.visible = ['number', 'limit', 'grow'].includes(name); numSprite.position.set(0, name === 'number' ? 2.9 : 3.6, 0.5);
    if (name === 'number') drawNum('32,767', '#c6ff3d');
    if (name === 'limit') drawNum(Math.floor(lerp(30500, 32767, ease(p / 0.8))).toLocaleString('en-US'), p > 0.8 ? '#ffd23d' : '#ffffff');
    if (name === 'grow') { const v = Math.floor(lerp(32767, 64000, ease(p))); drawNum(v.toLocaleString('en-US'), v > 32767 ? '#ff3b30' : '#ffd23d'); }
    boxG.position.set(name === 'grow' ? (Math.sin(t * 60) * 0.04 * p) : 0, 0.6, 0); boxEdges.material.color.set(name === 'grow' ? (pulse > 0.5 ? 0xff3b30 : 0xffd23d) : 0x9fd0ff);
    BIG.forEach((B, i) => { const gx = i % 8, gy = Math.floor(i / 8); const G = V3((gx - 3.5) * CELL * 1.1, 0.6 + (3.5 - gy) * CELL * 1.1, 0);
      const bx = i % 4, by = Math.floor(i / 4) % 4; const inBox = i < 16; const Bp = V3((bx - 1.5) * CELL * 1.05, 0.6 + (1.5 - by) * CELL * 1.05, 0);
      let pos = G, sc = 1, col = B.bit ? 0x3dff8a : 0x0f3a1c, vis = showBits || showBox;
      if (name === 'number') { pos = G.clone().add(V3(0, -1.0, -1)); sc = 0.8; col = B.bit && Math.sin(t * 5 + i) > 0 ? 0x3dff8a : 0x0f3a1c; }
      if (name === 'bits') col = (B.bit !== (Math.sin(t * 3 + i * 1.7) > 0.7)) ? 0x3dff8a : 0x0f3a1c;
      if (name === 'box') { const k = ease((p - 0.1 - (i % 16) * 0.012) / 0.5);
        if (inBox) pos = G.clone().lerp(Bp, k); else { const jam = V3(Math.sign(G.x || 1) * (boxW / 2 + 0.35 + rnd(i) * 0.9), G.y * 0.6 + 0.3, 0.3 + rnd(i + 1) * 0.6); pos = G.clone().lerp(jam, k); pos.x += Math.sin(t * 20 + i) * 0.03 * k; }
        if (!inBox && k > 0.6) col = 0xff6b5e; }
      if (name === 'limit' || name === 'grow') { if (!inBox) vis = false; else { pos = Bp; col = name === 'grow' && p > 0.3 ? 0xff3b30 : (Math.sin(t * 6 + i) > 0 ? 0x3dff8a : 0x7aff9f); if (name === 'grow') pos = Bp.clone().add(V3((rnd(i) - 0.5) * 0.06 * p, (rnd(i + 1) - 0.5) * 0.06 * p, 0)); } }
      if (name === 'overflow') { if (!inBox) vis = false; else { const a = Math.max(0, local - tDur('overflow') * 0.12); const d = V3(rnd(i + 30) - 0.5, rnd(i + 31) - 0.3, rnd(i + 32) * 0.8).normalize(); pos = Bp.clone().addScaledVector(d, a * 9); pos.y -= a * a * 3; col = 0xff3b30; B.m.rotation.set(a * 6, a * 4, 0); } }
      else B.m.rotation.set(0, 0, 0);
      B.m.visible = vis; B.m.position.copy(pos); B.m.scale.setScalar(sc); B.m.children[0].material.color.set(col); });
    if (name === 'race') { const k = ease(p / 0.85); const h4 = 0.5 + k * 1.4, h5 = 0.5 + k * 7;
      bars[0].scale.y = h4; bars[0].position.y = -3.5 + h4 / 2; bars[1].scale.y = h5; bars[1].position.y = -3.5 + h5 / 2;
      rl4.position.set(-1.3, -4.3, 0.8); rl5.position.set(1.3, -4.3, 0.8); rlx.visible = p > 0.55; rlx.position.set(0, -3.5 + h5 + 1.0, 0.8); }
    if (name === 'overflow' && p < 0.12) { /* white flash handled in html */ }
  } else if (sh.set === 'hangar') {
    scene.background = new THREE.Color(0x30343c); amb.color.set(0xfff4e8); amb.intensity = 0.95; key.color.set(0xfff0dc); key.intensity = 1.5; key.position.set(6, 20, 14);
  } else if (sh.set === 'swamp') {
    sky.visible = true; setSky(0x232a5a, 0xb0607a, 0xffa860); scene.fog = new THREE.Fog(0xc08070, 30, 220);
    amb.color.set(0xffd0c0); amb.intensity = 0.75; key.color.set(0xff9a60); key.intensity = 1.6; key.position.set(-40, 15, -60);
    WRECK.forEach((w, i) => { for (let j = 0; j < 26; j++) { const a = ((t * 0.5 + j / 26 + rnd(i) ) % 1); emit(SMOKE, w.x + Math.sin(a * 4 + i) * 0.8 + a * 3, 0.8 + a * 16, w.z, (1.5 + a * 6) * w.s, 0x5a5250, 0.8 * (1 - a)); }
      emit(FIRE, w.x, 0.6, w.z + 0.4, 2.2 * w.s * (0.85 + 0.15 * pulse), 0xffa040, 0.85); });
  }
  if (sh.set !== 'pad' && sh.set !== 'sky' && sh.set !== 'swamp' && sh.set !== 'data') scene.fog = null;
  // ----- characters -----
  engineers.forEach(({ b, x, z, h, r, k }, j) => {
    b.g.position.set(x, h, z); b.g.rotation.y = Math.PI;
    let o = { t, expr: 'focus', blinkOff: j * 0.7, armL: [-1.0 + Math.sin(t * 6 + j) * 0.12, -0.2], armR: [-1.0 + Math.cos(t * 7 + j) * 0.12, 0.2], lean: 0.12 };
    if (name === 'cheer') { const up = ease((p - 0.1 - j * 0.03) / 0.3); o = { t, expr: 'happy', blinkOff: j, armL: [0, -2.6 * up], armR: [0, 2.6 * up], bob: Math.abs(Math.sin(t * 9 + j)) * 0.12 * up, talk: 0.6 };
      b.g.rotation.y = Math.PI + Math.sin(t * 3 + j) * 0.25 * up; }
    if (name === 'stunned' || name === 'lostScreen') { o = { t, expr: 'shock', blinkOff: j, armL: j % 2 ? [-2.7, -0.6] : [-0.3, -0.3], armR: j % 2 ? [-2.7, 0.6] : [-0.3, 0.3], lean: -0.05 };
      }
    if (name === 'worried') o = { t, expr: 'worry', blinkOff: j, lean: 0.05 };
    if (name === 'engineer' && r === 0 && k === 0) { o.expr = 'focus'; o.talk = 0.5 + 0.5 * Math.sin(t * 15) * Math.sin(t * 4); o.armR = [-2.0, -0.3]; o.turn = Math.sin(t * 1.3) * 0.15; }
    pose(b, o);
  });
  director.g.visible = sh.set === 'control';
  director.g.position.set(0.3, 0, -3.1); director.g.rotation.y = name === 'worried' ? 0.15 : Math.PI * 0.15;
  pose(director, name === 'worried' ? { t, expr: 'worry', armR: [-2.5, -0.55], nod: 0.15, sweat: true, blinkOff: 0.4 } : name === 'cheer' ? { t, expr: 'happy', armL: [0, -2.5], armR: [0, 2.5], talk: 0.8 } : name === 'stunned' || name === 'lostScreen' ? { t, expr: 'shock', armL: [-2.7, -0.6], armR: [-2.7, 0.6] } : { t, expr: 'focus', talk: 0.5 + 0.5 * Math.sin(t * 13), armR: [-1.2, 0.3] });
  // hangar: chip flies from Ariane 4 to Ariane 5; tech engineer
  chip.visible = name === 'chip' || name === 'hangar';
  { const k = name === 'chip' ? ease(p / 0.85) : 0; chip.position.set(lerp(-5, 5, k), 12 + Math.sin(k * Math.PI) * 4 + 0.15 * Math.sin(t * 4), -1.6); chip.rotation.set(0.5, t * 1.5, 0); }
  tech.g.visible = sh.set === 'hangar'; tech.g.position.set(1.5, 0, 2); tech.g.rotation.y = name === 'facepalm' ? 0.1 : -0.4;
  if (name === 'facepalm') { const k = ease((p - 0.15) / 0.3); pose(tech, { t, expr: 'worry', armR: [-2.75 * k, 0.6 * k], armL: [-0.9 - 1.8 * k, -0.15 - 0.45 * k], nod: 0.12 * k, sweat: k > 0.5, blinkOff: 0.2 }); }
  else if (name === 'chip') pose(tech, { t, expr: 'shock', turn: -0.3, armL: [-0.9, -0.15] });
  else pose(tech, { t, expr: 'focus', armL: [-0.9, -0.15], armR: [-0.4, 0.2], turn: Math.sin(t) * 0.2 });
  // ----- camera -----
  const k = ease(p);
  if (sh.orbit) { const o = sh.orbit, a = lerp(o.a0, o.a1, k), r = lerp(o.r0, o.r1, k); camera.position.set(o.c[0] + Math.sin(a) * r, o.c[1] + lerp(o.h0, o.h1, k), o.c[2] + Math.cos(a) * r); camera.lookAt(...o.c); }
  else if (sh.chipCam) { camera.position.set(chip.position.x * 0.7, chip.position.y + 1.2, 9); camera.lookAt(chip.position.x * 0.9, chip.position.y - 0.4, -2); }
  else { camera.position.set(...lerp3(sh.c0, sh.c1, name === 'diveIn' ? Math.pow(p, 2.2) : k)); camera.lookAt(...lerp3(sh.l0, sh.l1, k)); }
  const big = sh.set === 'sky' || sh.set === 'pad' ? 6 : 1;
  const shakeAmt = (['blast', 'boom2', 'breakup', 'crash', 'overflow', 'grow', 'ignite', 'liftoff'].includes(name) ? 0.03 : 0.007) * big;
  camera.position.x += Math.sin(t * 1.7) * 0.006 * big + Math.sin(t * 37) * shakeAmt * 0.5; camera.position.y += Math.sin(t * 2.3 + 1) * 0.006 * big + Math.cos(t * 41) * shakeAmt * 0.5;
  camera.fov = sh.fov ?? 46; camera.updateProjectionMatrix();
  renderer.render(scene, camera);
}
window.FILM = { render };
Promise.all([document.fonts.load('700 40px "Space Grotesk"'), document.fonts.load('600 30px Inter')]).then(() => { window.FILM_READY = true; });
