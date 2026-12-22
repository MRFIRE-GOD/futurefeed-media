// futur.efeed engine v2 — shared scene, materials, characters, helpers. films/filmN/build.py concatenates this + sets.js + shots.js.
// Differences from the per-film common.js of film1–14: PIPE (gfx.js), GSAP motion (anim.js), characters with faces/elbows/hands, painted walls and floors.
import * as THREE from '/render/node_modules/three/build/three.module.js';
import { makePipe } from '/futurefeed-media/engine/gfx.js';
import { E, spring, antic, hit, shake, timeline } from '/futurefeed-media/engine/anim.js';

const W = 1080, H = 1920;
const canvas = document.getElementById('gl');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, preserveDrawingBuffer: true });
renderer.setPixelRatio(1); renderer.setSize(W, H, false);
renderer.outputColorSpace = THREE.SRGBColorSpace; renderer.localClippingEnabled = true; renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap;
const clampR = x => Math.max(0, Math.min(1, x));
const PIPE = makePipe(renderer, W, H);
const scene = new THREE.Scene();
const camera = new THREE.PerspectiveCamera(40, W / H, 0.08, 3000);

const amb = new THREE.AmbientLight(0xc8d0ff, 0.8); scene.add(amb);
const key = new THREE.DirectionalLight(0xffffff, 1.8); key.position.set(4, 10, 8); scene.add(key); scene.add(key.target); key.castShadow = true; key.shadow.mapSize.set(2048, 2048); Object.assign(key.shadow.camera, { left: -7, right: 7, top: 7, bottom: -7, near: 0.5, far: 40 }); key.shadow.bias = -0.002; key.shadow.normalBias = 0.03;
const rim = new THREE.DirectionalLight(0x9fc8ff, 0); rim.position.set(-5, 6, -6); scene.add(rim);
const redL = new THREE.PointLight(0xff2a2a, 0, 40, 1.2); redL.position.set(0, 6.5, -4); scene.add(redL);
const warmL = new THREE.PointLight(0xffb060, 0, 9, 1.3); warmL.position.set(1.3, 2.3, 2.3); scene.add(warmL);

const ramp = new THREE.DataTexture(new Uint8Array([...Array(64).keys()].flatMap(i => { const x = i / 63, st = (e, w) => { const q = clampR((x - e) / w); return q * q * (3 - 2 * q); }; const v = 78 + 70 * st(0.30, 0.05) + 62 * st(0.56, 0.05) + 45 * st(0.86, 0.06); return [v, v, v, 255]; })), 64, 1);
ramp.minFilter = ramp.magFilter = THREE.LinearFilter; ramp.needsUpdate = true;
// toon material with a soft rim so shapes separate from the background
function toon(c, extra = {}) { const m = new THREE.MeshToonMaterial({ color: c, gradientMap: ramp, ...extra });
  m.onBeforeCompile = sh => { sh.fragmentShader = sh.fragmentShader.replace('#include <opaque_fragment>', `{ float fr = pow(1.0 - clamp(dot(normalize(vViewPosition), normal), 0.0, 1.0), 3.2) * clamp(normal.y * 0.6 + 0.55, 0.0, 1.0); outgoingLight += fr * 0.30 * (diffuseColor.rgb * 0.7 + 0.3); }\n#include <opaque_fragment>`).replace('#include <dithering_fragment>', m.transparent ? '' : 'gl_FragColor.a = 0.4;'); };
  m.customProgramCacheKey = () => 'toonrim' + m.transparent; return m; }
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

// ---------- characters v2 ----------
// Same call as before: b = bean(color, { hair, skin, cap }), pose(b, { t, expr, talk, walk, armL:[x,z], armR:[x,z], lean, nod, turn, sway, bob, sweat })
// New: elL/elR (elbow bend, radians), look:[x,y] (-1..1 gaze), squash (+ tall / - flat), hands follow b.hands[0|1]; attach props to b.hands[side].
const SKIN = 0xf2c9a4, BR = 0.5;
const surfP = (ph, y, dr = 0) => { const r = (y > 0 ? Math.sqrt(Math.max(0.0001, BR * BR - y * y)) : BR) + dr; return [r * Math.sin(ph), y * (1 + dr * (y > 0 ? 1.6 : 0)), r * Math.cos(ph)]; };
function patch(ph0, y0, rp, ry, n = 2.6, dr = 0.004, seg = 28) { // rounded patch lying on the head/body surface
  const pos = [], idx = [], K = 10; pos.push(...surfP(ph0, y0, dr));
  for (let k = 1; k <= K; k++) for (let i = 0; i < seg; i++) { const a = i / seg * Math.PI * 2, c = Math.cos(a), s = Math.sin(a), q = k / K; pos.push(...surfP(ph0 + rp * q * Math.sign(c) * Math.pow(Math.abs(c), 2 / n), y0 + ry * q * Math.sign(s) * Math.pow(Math.abs(s), 2 / n), dr)); }
  for (let i = 0; i < seg; i++) idx.push(0, 1 + i, 1 + (i + 1) % seg);
  for (let k = 0; k < K - 1; k++) for (let i = 0; i < seg; i++) { const a = 1 + k * seg + i, b = 1 + k * seg + (i + 1) % seg; idx.push(a, a + seg, b, b, a + seg, b + seg); }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setAttribute('uv', new THREE.Float32BufferAttribute(new Float32Array(pos.length / 3 * 2), 2)); g.setIndex(idx); g.computeVertexNormals(); return g; }
const darker = (c, k) => new THREE.Color(c).multiplyScalar(k);
const G = { eye: new THREE.CircleGeometry(0.108, 28), iris: new THREE.CircleGeometry(0.066, 24), pup: new THREE.CircleGeometry(0.042, 20), gl: new THREE.CircleGeometry(0.019, 12), lid: new THREE.CircleGeometry(0.122, 28, 0, Math.PI), brow: new THREE.CapsuleGeometry(0.021, 0.125, 4, 8), up: new THREE.CapsuleGeometry(0.1, 0.17, 6, 12), lo: new THREE.CapsuleGeometry(0.092, 0.15, 6, 12), palm: new THREE.SphereGeometry(0.108, 16, 12), fin: new THREE.CapsuleGeometry(0.036, 0.055, 4, 8), foot: new THREE.SphereGeometry(0.15, 18, 12), nose: new THREE.SphereGeometry(0.042, 12, 10), cheek: new THREE.CircleGeometry(0.062, 20) };
const MOUTHN = 22; let beanN = 0;
function bean(bodyColor, o = {}) {
  const g = new THREE.Group(), id = beanN++, skin = o.skin ?? SKIN, SK = toon(skin), BM = toon(bodyColor);
  const torso = new THREE.Group(); g.add(torso);
  inked(new THREE.CapsuleGeometry(BR, 0.75, 16, 32), BM, 1.04, torso).position.y = 0.95;
  const head = new THREE.Group(); head.position.y = 1.325; torso.add(head);
  head.add(new THREE.Mesh(patch(0, 0.115, 0.9, 0.285, 2.9, 0.012), new THREE.MeshBasicMaterial({ color: darker(bodyColor, 0.42) }))); head.add(new THREE.Mesh(patch(0, 0.12, 0.86, 0.27, 2.9, 0.018), SK));
  const put = (m, ph, y, dr = 0.022) => { const p = surfP(ph, y, dr); m.position.set(...p); const yy = Math.max(0, y); m.lookAt(p[0] * 2, p[1] + yy * 0.9, p[2] * 2); head.add(m); return m; };
  const eyes = [];
  for (const sx of [-1, 1]) {
    const e = put(new THREE.Group(), sx * 0.31, 0.17, 0.024), ring = new THREE.Mesh(G.eye, flat(0x17131c)); ring.scale.setScalar(1.13); ring.position.z = -0.002; e.add(ring);
    const w = new THREE.Mesh(G.eye, flat(0xfffdf8)); e.add(w); const p = new THREE.Group(); p.position.z = 0.004; e.add(p);
    p.add(new THREE.Mesh(G.iris, flat(o.iris ?? [0x5a3a22, 0x2f6a8a, 0x3f6a3a, 0x4a3a6a][id % 4]))); const pu = new THREE.Mesh(G.pup, flat(0x0c0a10)); pu.position.z = 0.002; p.add(pu);
    const g1 = new THREE.Mesh(G.gl, flat(0xffffff)); g1.position.set(0.022, 0.026, 0.004); p.add(g1); const g2 = new THREE.Mesh(G.gl, flat(0xffffff)); g2.scale.setScalar(0.5); g2.position.set(-0.02, -0.024, 0.004); p.add(g2);
    const lid = new THREE.Mesh(G.lid, new THREE.MeshBasicMaterial({ color: darker(skin, 0.86) })); lid.position.z = 0.012; e.add(lid);
    const brow = put(new THREE.Group(), sx * 0.31, 0.325, 0.04), bm = new THREE.Mesh(G.brow, flat(o.hair ? darker(o.hair, 0.75) : 0x2a1d14)); bm.rotation.z = Math.PI / 2; brow.add(bm); const base = brow.quaternion.clone();
    const ch = put(new THREE.Mesh(G.cheek, new THREE.MeshBasicMaterial({ color: 0xff5a5a, transparent: true, opacity: 0.2, depthWrite: false })), sx * 0.56, 0.035, 0.022); ch.scale.set(1, 0.72, 1);
    eyes.push({ e, w, p, lid, brow, base, sx, by: brow.position.y, bp: brow.position.clone(), ch });
  }
  const nose = put(new THREE.Mesh(G.nose, toon(darker(skin, 0.9))), 0, 0.105, 0.02); nose.scale.set(1.1, 0.85, 0.8);
  // mouth: one deforming lip shape + teeth + tongue
  const mouth = put(new THREE.Group(), 0, -0.005, 0.026), mg = new THREE.BufferGeometry(); mg.setAttribute('position', new THREE.BufferAttribute(new Float32Array((MOUTHN * 2 + 1) * 3), 3)); const mi = [], n2 = MOUTHN * 2; for (let i = 0; i < n2; i++) mi.push(0, 1 + i, 1 + (i + 1) % n2); mg.setIndex(mi);
  const mM = new THREE.MeshBasicMaterial({ color: 0x4a1420, side: THREE.DoubleSide }), mm = new THREE.Mesh(mg, mM), lip = new THREE.Mesh(mg, flat(0x1a0d14, { side: THREE.DoubleSide })); lip.position.z = -0.003; mm.frustumCulled = lip.frustumCulled = false; mouth.add(lip, mm);
  const teeth = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), flat(0xfffaf0)); teeth.position.z = 0.003; mouth.add(teeth); const tongue = new THREE.Mesh(new THREE.CircleGeometry(0.5, 18), flat(0xe8606a)); tongue.position.z = 0.002; mouth.add(tongue);
  const sweat = put(new THREE.Mesh(new THREE.SphereGeometry(0.035, 10, 8), flat(0x9fd8ff)), 0.74, 0.3, 0.03); sweat.scale.set(1, 1.5, 0.6); sweat.visible = false;
  const tuft = [];
  if (o.hair && !o.cap) { const hm = toon(o.hair), h = inked(new THREE.SphereGeometry(0.44, 32, 20, 0, Math.PI * 2, 0, Math.PI / 2.3), hm, 1.035, head); h.position.y = 0.23; h.scale.set(1.13, 0.72, 1.11);
    const sty = id % 3, T = sty === 0 ? [[-0.26, 0.37, 0.4, 0.15], [-0.05, 0.4, 0.45, 0.17], [0.19, 0.38, 0.42, 0.14]] : sty === 1 ? [[0.22, 0.39, 0.4, 0.17], [0.0, 0.42, 0.43, 0.16], [-0.24, 0.4, 0.36, 0.12]] : [[-0.12, 0.55, 0.22, 0.15], [0.12, 0.57, 0.18, 0.16], [0, 0.42, 0.44, 0.15]];
    for (const [x, y, z, r] of T) { const f = inked(new THREE.SphereGeometry(r, 18, 12), hm, 1.07, head); f.position.set(x, y, z); f.scale.set(1.15, 0.62, 0.7); f.rotation.z = -x * 1.2; f.userData.r = f.rotation.z; tuft.push(f); } }
  if (o.cap) { const c = new THREE.Group(); c.position.set(0, 0.5, -0.04); c.rotation.x = -0.12; head.add(c);
    inked(new THREE.CylinderGeometry(0.5, 0.4, 0.22, 28), toon(o.cap), 1.05, c).position.y = 0.06; inked(new THREE.CylinderGeometry(0.41, 0.41, 0.1, 28), toon(0x1a1a1a), 1.05, c).position.y = -0.06;
    const brim = inked(new THREE.CylinderGeometry(0.28, 0.28, 0.03, 20, 1, false, -Math.PI / 2, Math.PI), toon(0x111111), 1.08, c); brim.position.set(0, -0.1, 0.3); brim.scale.set(1.2, 1, 0.9); }
  const arms = [], elbows = [], hands = [];
  for (const sx of [-1, 1]) {
    const piv = new THREE.Group(); piv.position.set(sx * 0.47, 1.08, 0); torso.add(piv); inked(G.up, BM, 1.1, piv).position.y = -0.12;
    const el = new THREE.Group(); el.position.y = -0.25; piv.add(el); inked(G.lo, BM, 1.1, el).position.y = -0.09;
    const cuff = inked(new THREE.CylinderGeometry(0.1, 0.104, 0.05, 16), toon(darker(bodyColor, 0.72)), 1.08, el); cuff.position.y = -0.2;
    const ha = new THREE.Group(); ha.position.y = -0.3; el.add(ha); const pm = inked(G.palm, SK, 1.1, ha); pm.scale.set(0.95, 1.05, 0.7);
    const fg = []; for (let i = 0; i < 3; i++) { const f = inked(G.fin, SK, 1.16, ha); f.position.set((i - 1) * 0.058, -0.115 + Math.abs(i - 1) * 0.014, 0.005); f.rotation.z = (i - 1) * 0.16; fg.push(f); }
    const th = inked(G.fin, SK, 1.16, ha); th.position.set(-sx * 0.1, -0.02, 0.035); th.rotation.z = -sx * 0.85; ha.userData.fg = fg;
    arms.push(piv); elbows.push(el); hands.push(ha);
  }
  const feet = [];
  for (const sx of [-1, 1]) { const f = inked(G.foot, toon(o.shoe ?? 0x24222c), 1.07, g); f.scale.set(1, 0.62, 1.5); f.position.set(sx * 0.2, 0.08, 0.08); feet.push(f); }
  return { g, torso, head, eyes, mouth, mg, teeth, tongue, nose, arms, elbows, hands, feet, sweat, tuft, id };
}
// expr -> [browLift, browTilt(+ worried / - angry), lidTop 0..1, lidLow, eyeScale, mouthW, mouthOpen, curve(+ smile), cheeks]
const EXPR = { calm: [0, 0.06, 0.12, 0, 1, 0.105, 0.012, 0.2, 0.16], happy: [0.03, 0.08, 0.05, 0.36, 1.02, 0.14, 0.045, 0.62, 0.42], focus: [-0.018, -0.2, 0.17, 0.12, 0.97, 0.085, 0.01, -0.06, 0.1], worry: [0.03, 0.42, 0.06, 0, 1.06, 0.095, 0.018, -0.42, 0.14],
  sad: [0.018, 0.5, 0.24, 0.08, 1, 0.095, 0.01, -0.6, 0.1], angry: [-0.04, -0.46, 0.26, 0.2, 1, 0.115, 0.03, -0.5, 0.3], shock: [0.075, 0.12, 0, 0, 1.24, 0.07, 0.1, 0, 0.1], smirk: [0.02, -0.1, 0.24, 0.1, 1, 0.11, 0.012, 0.45, 0.2] };
function mouthShape(b, w, open, curve) { const a = b.mg.attributes.position.array, th = 0.013; a[0] = 0; a[1] = curve * w * -0.22; a[2] = 0;
  for (let i = 0; i <= MOUTHN; i++) { const x = Math.cos(Math.PI * (1 - i / MOUTHN)), q = 1 - x * x, y0 = curve * w * 0.75 * (x * x - 0.45), up = y0 + q * open * 0.32 + th * Math.sqrt(Math.max(0, q)), lo = y0 - q * open * (1 + 0.25 * Math.max(0, curve)) - th * Math.sqrt(Math.max(0, q));
    if (i < MOUTHN) { a[3 + i * 3] = x * w; a[4 + i * 3] = up; } const j = MOUTHN + (MOUTHN - i); if (i > 0) { a[3 + j * 3] = x * w; a[4 + j * 3] = lo; } }
  b.mg.attributes.position.needsUpdate = true; const lipm = b.mouth.children[0]; lipm.scale.set(1.13, 1 + 0.03 / (open + 0.05), 1);
  b.teeth.visible = open > 0.035; b.teeth.scale.set(w * 1.05, Math.min(0.03, open * 0.34), 1); b.teeth.position.y = -curve * w * 0.31 + open * 0.17; b.tongue.visible = open > 0.05; b.tongue.scale.set(w * 1.0, open * 0.55, 1); b.tongue.position.y = -curve * w * 0.33 - open * 0.72; }
const blinkAt = (t, id) => { const per = 2.6 + (id % 5) * 0.33, x = (t + id * 0.77) % per; const q = Math.abs(x - 0.09) / 0.09; return q < 1 ? 1 - q * q : 0; };
function pose(b, o) {
  const t = o.t ?? 0, id = b.id, X = EXPR[o.expr ?? 'calm'] ?? EXPR.calm, talk = (o.talk ?? 0) > 0 && window.AMP && !o.noSync ? Math.min(1, 0.12 + 0.95 * (window.AMP[Math.round((window.NOW ?? 0) * 30)] ?? 0)) : o.talk ?? 0; // mouths follow the real voice level
  const s1 = Math.floor(t / 0.9 + id * 0.37), sac = k => (rnd(s1 * 3.1 + id * 7 + k) - 0.5), sq = E('power3.out', ((t / 0.9 + id * 0.37) % 1) / 0.12), pv = k => (rnd((s1 - 1) * 3.1 + id * 7 + k) - 0.5);
  const gx = o.look ? o.look[0] : lerp(pv(1), sac(1), sq) * 0.9, gy = o.look ? o.look[1] : lerp(pv(2), sac(2), sq) * 0.5, bk = Math.max(blinkAt(t + (o.blinkOff ?? 0), id), 0);
  for (const { e, p, lid, brow, base, sx, bp, ch } of b.eyes) { e.scale.set(X[4], X[4] * (1 - 0.1 * bk) * (1 - X[3] * 0.32), 1); p.position.set(gx * 0.034, gy * 0.034, 0.004); p.scale.setScalar(X[4] > 1.15 ? 0.78 : 1);
    const l = Math.max(bk, X[2]); lid.visible = l > 0.02; { const y = 0.112 - l * 0.224; lid.position.y = y; lid.scale.set(y >= 0 ? Math.sqrt(Math.max(0.01, 1 - (y / 0.112) ** 2)) * 0.95 : 0.95, (0.112 - y) / 0.122, 1); }
    brow.position.copy(bp); brow.position.y += X[0] + 0.012 * talk * Math.sin(t * 5 + sx); brow.quaternion.copy(base); brow.rotateZ(-sx * X[1]); ch.material.opacity = X[8]; }
  mouthShape(b, X[5] * (1 - 0.22 * talk), X[6] + talk * 0.075, X[7] * (1 - 0.35 * talk));
  b.sweat.visible = !!o.sweat; if (o.sweat) b.sweat.position.y = 0.28 - ((t * 0.25) % 0.35);
  const wk = o.walk, br = Math.sin(t * 2.1 + id); let aL = o.armL ?? [0.05, -0.2 - 0.03 * br], aR = o.armR ?? [0.05, 0.2 + 0.03 * br], sqz = o.squash ?? 0, eL = o.elL, eR = o.elR;
  if (wk != null) { const s = Math.sin(wk), c = Math.cos(wk), up = Math.abs(s);
    b.feet[0].position.set(-0.17, 0.08 + Math.max(0, c) * 0.15, 0.08 + s * 0.3); b.feet[1].position.set(0.17, 0.08 + Math.max(0, -c) * 0.15, 0.08 - s * 0.3); b.feet[0].rotation.x = -c * 0.45 * (c > 0 ? 1 : 0.3); b.feet[1].rotation.x = c * 0.45 * (c < 0 ? 1 : 0.3);
    b.torso.position.set(-c * 0.03, 0.015 + (1 - up) * 0.09, 0); b.torso.rotation.z = c * 0.055; b.torso.rotation.y = s * 0.12; sqz += (1 - up) * 0.045 - up * 0.03; if (!o.armL) { aL = [-s * 0.75, -0.16]; eL ??= 0.45 + 0.3 * s; } if (!o.armR) { aR = [s * 0.75, 0.16]; eR ??= 0.45 - 0.3 * s; }
  } else { b.feet[0].position.set(-0.2, 0.08, 0.08); b.feet[1].position.set(0.2, 0.08, 0.08); b.feet[0].rotation.x = b.feet[1].rotation.x = 0; b.torso.position.set(0, o.bob ?? 0, 0); b.torso.rotation.z = (o.sway ?? 0) + 0.012 * Math.sin(t * 1.1 + id); b.torso.rotation.y = 0; sqz += 0.008 * br; }
  b.torso.scale.set(1 - sqz * 0.5, 1 + sqz, 1 - sqz * 0.5); b.torso.rotation.x = (o.lean ?? 0) + (wk != null ? 0.07 : 0);
  b.arms[0].rotation.set(aL[0], 0, aL[1]); b.arms[1].rotation.set(aR[0], 0, aR[1]);
  const auto = a => Math.min(0.35, Math.max(0.1, -a * 0.16)); b.elbows[0].rotation.x = -(eL ?? auto(aL[0])); b.elbows[1].rotation.x = -(eR ?? auto(aR[0]));
  for (const h of b.hands) h.userData.fg.forEach((f, i) => { f.rotation.x = 0.18 + 0.12 * Math.sin(t * 2.3 + i * 0.7 + id); });
  b.head.position.z = 0.17 * Math.max(0, Math.sin((o.nod ?? 0) + 0.035 * talk)); // chin clears the body when nodding
  b.head.rotation.set((o.nod ?? 0) + talk * 0.035 * Math.sin(t * 6), (o.turn ?? 0) + (o.look ? 0 : gx * 0.05), (o.tilt ?? 0) + 0.02 * Math.sin(t * 0.9 + id * 2));
  b.tuft.forEach((f, i) => { f.rotation.z = f.userData.r + 0.05 * Math.sin(t * 3 + i + id) + (wk != null ? 0.1 * Math.cos(wk * 2 - 0.8) : 0); });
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

await Promise.all([document.fonts.load('700 40px "Space Grotesk"'), document.fonts.load('600 30px Inter'), document.fonts.load('500 20px "JetBrains Mono"')]);
const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
const box = (w, h, d, c, k = 1.02, parent) => inked(new THREE.BoxGeometry(w, h, d), toon(c), k, parent);
function rr(c, x, y, w, h, r) { c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); }
const plane = (w, h, mat, parent) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat); if (parent) parent.add(m); return m; };
const texMat = (T, extra = {}) => new THREE.MeshBasicMaterial({ map: T.t, toneMapped: false, ...extra });
function labelPlane(text, color, size, w, h, W, H, bg, border) { const L = canvasTex(w, h); const c = L.x;
  if (bg) { c.fillStyle = bg; rr(c, 6, 6, w - 12, h - 12, 26); c.fill(); c.lineWidth = 10; c.strokeStyle = border || '#07070c'; c.stroke(); }
  c.font = `700 ${size}px Space Grotesk, sans-serif`; c.textAlign = 'center'; c.textBaseline = 'middle';
  const lines = text.split('\n'); lines.forEach((ln, i) => { const y = h / 2 + (i - (lines.length - 1) / 2) * size * 1.05;
    c.lineWidth = 10; c.strokeStyle = '#07070c'; if (color !== '#111118') c.strokeText(ln, w / 2, y); c.fillStyle = color; c.fillText(ln, w / 2, y); });
  return new THREE.Mesh(new THREE.PlaneGeometry(W, H), new THREE.MeshBasicMaterial({ map: L.t, transparent: true, toneMapped: false })); }
const fmt = n => Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
// painted surfaces: soft gradient, brush noise and (floors) boards or tiles, so big planes never look flat
const PAINT = {};
function paintTex(kind) { if (PAINT[kind]) return PAINT[kind]; const T = canvasTex(1024, 1024), c = T.x; c.fillStyle = '#fff'; c.fillRect(0, 0, 1024, 1024);
  if (kind === 'wall') { const g = c.createLinearGradient(0, 0, 0, 1024); g.addColorStop(0, 'rgba(20,10,50,0.42)'); g.addColorStop(0.45, 'rgba(20,10,50,0.08)'); g.addColorStop(0.8, 'rgba(255,255,255,0)'); g.addColorStop(1, 'rgba(20,10,50,0.28)'); c.fillStyle = g; c.fillRect(0, 0, 1024, 1024); }
  if (kind === 'board') for (let i = 0; i < 12; i++) { const x = i * 85.3; c.fillStyle = `rgba(30,10,30,${0.03 + 0.13 * rnd(i)})`; c.fillRect(x, 0, 85.3, 1024); c.fillStyle = 'rgba(20,8,20,0.5)'; c.fillRect(x, 0, 3, 1024); const y = rnd(i + 40) * 1024; c.fillRect(x, y, 85.3, 3); for (let k = 0; k < 9; k++) { c.fillStyle = 'rgba(30,10,30,0.07)'; c.fillRect(x + 6 + rnd(i * 9 + k) * 74, 0, 2, 1024); } }
  if (kind === 'tile') for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) { c.fillStyle = `rgba(20,10,40,${0.02 + 0.09 * rnd(i * 8 + j)})`; c.fillRect(i * 128, j * 128, 128, 128); c.strokeStyle = 'rgba(20,10,40,0.35)'; c.lineWidth = 4; c.strokeRect(i * 128, j * 128, 128, 128); }
  for (let i = 0; i < 260; i++) { c.globalAlpha = 0.035; c.fillStyle = i % 2 ? '#1a1040' : '#ffffff'; c.beginPath(); c.ellipse(rnd(i) * 1024, rnd(i + 300) * 1024, 40 + rnd(i + 5) * 130, 8 + rnd(i + 9) * 34, kind === 'board' ? Math.PI / 2 : rnd(i) * 0.5, 0, 7); c.fill(); } c.globalAlpha = 1; T.t.wrapS = T.t.wrapT = THREE.RepeatWrapping; return PAINT[kind] = T; }
function mkFloor(parent, w, d, c, kind = 'board', size = 3) { const T = paintTex(kind).t.clone(); T.needsUpdate = true; T.repeat.set(w / size, d / size); const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d), toon(c, { map: T })); m.rotation.x = -Math.PI / 2; parent.add(m); return m; }
function mkWall(parent, w, h, x, y, z, ry, c) { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), toon(c, { map: paintTex('wall').t })); m.position.set(x, y, z); m.rotation.y = ry; parent.add(m); return m; }
// light shaft (additive cone/beam) and floating dust: cheap atmosphere for the empty upper half of the frame
const SHAFTS = []; // hidden in insert close-ups with look: { insert: 1 }
function shaft(parent, w, h, col = 0xffe2a8, op = 0.16) { const T = canvasTex(128, 256), im = T.x.createImageData(128, 256); for (let y = 0; y < 256; y++) for (let x = 0; x < 128; x++) { const e = Math.sin(x / 127 * Math.PI) ** 1.6 * (1 - y / 255) ** 1.2, i = (y * 128 + x) * 4; im.data[i] = im.data[i + 1] = im.data[i + 2] = 255; im.data[i + 3] = e * 255; } T.x.putImageData(im, 0, 0);
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: T.t, color: col, transparent: true, opacity: op, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, toneMapped: false })); parent.add(m); SHAFTS.push(m); return m; }
function dust(parent, n, box3, col = 0xfff0c8) { const g = new THREE.Group(); parent.add(g); const geo = new THREE.CircleGeometry(0.008, 8); for (let i = 0; i < n; i++) { const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: 0.5, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false })); g.add(m); }
  g.userData.upd = (t, cam) => g.children.forEach((m, i) => { m.position.set(box3[0] + ((rnd(i) + t * 0.012 * (rnd(i + 7) - 0.3) + 0.02 * Math.sin(t * 0.7 + i)) % 1 + 1) % 1 * (box3[3] - box3[0]), box3[1] + ((rnd(i + 50) + t * 0.018) % 1) * (box3[4] - box3[1]), box3[2] + rnd(i + 90) * (box3[5] - box3[2])); m.quaternion.copy(cam.quaternion); m.material.opacity = 0.25 + 0.35 * Math.sin(t * 1.5 + i * 2) ** 2; }); return g; }
function heart(c, x, y, s, col) { c.fillStyle = col; c.beginPath(); c.moveTo(x, y + s * 0.35); c.bezierCurveTo(x, y, x - s * 0.5, y - s * 0.1, x - s * 0.5, y + s * 0.3);
  c.bezierCurveTo(x - s * 0.5, y + s * 0.6, x, y + s * 0.8, x, y + s); c.bezierCurveTo(x, y + s * 0.8, x + s * 0.5, y + s * 0.6, x + s * 0.5, y + s * 0.3); c.bezierCurveTo(x + s * 0.5, y - s * 0.1, x, y, x, y + s * 0.35); c.fill(); }
const PHONEGEO = new THREE.BoxGeometry(0.13, 0.26, 0.025);
function phoneIn(b, side = 1, scr = 0x7ab8ff) { const p = new THREE.Group(); b.hands[side].add(p); p.position.set(0, -0.08, 0.07);
  p.add(new THREE.Mesh(PHONEGEO, toon(0x15151a))); const s = new THREE.Mesh(new THREE.PlaneGeometry(0.11, 0.22), flat(scr)); s.position.z = 0.016; p.add(s); p.scr = s; return p; }
function hood(b, c) { const h = inked(new THREE.SphereGeometry(0.56, 24, 16, Math.PI / 2 + 1.0, Math.PI * 2 - 2.0, 0, Math.PI / 1.7), toon(c), 1.03, b.head); h.position.set(0, 0.0, -0.1); h.children[0].material.side = THREE.DoubleSide; h.scale.set(1.08, 1.04, 1.0); return h; }
function glasses(b, col = 0x1b1b22) { const g = new THREE.Group(); // lookAt BEFORE adding to the head (three's lookAt works in world space)
  for (const sx of [-1, 1]) { const r = new THREE.Mesh(new THREE.TorusGeometry(0.142, 0.017, 10, 32), flat(col)), q = surfP(sx * 0.31, 0.17, 0.05); r.position.set(...q); r.lookAt(q[0] * 2, q[1] * 1.9, q[2] * 2); g.add(r); }
  const br = new THREE.Mesh(new THREE.CapsuleGeometry(0.015, 0.03, 4, 8), flat(col)); br.rotation.z = Math.PI / 2; br.position.set(0, 0.19, 0.535); g.add(br); b.head.add(g); return g; }
function badge(b, col = 0xffffff) { const m = new THREE.Mesh(new THREE.PlaneGeometry(0.16, 0.2), flat(col)); m.position.set(0.22, 1.05, 0.49); m.rotation.y = 0.35; b.torso.add(m); return m; }

// counter board (portrait)
const CB = canvasTex(640, 760); let cbKey = '';
function drawCB(top, n, bottom, col) { const key = top + n + bottom + col; if (key === cbKey) return; cbKey = key; const c = CB.x;
  c.fillStyle = '#0a0a0e'; rr(c, 4, 4, 632, 752, 40); c.fill(); c.strokeStyle = col; c.lineWidth = 16; rr(c, 10, 10, 620, 740, 36); c.stroke(); c.textAlign = 'center'; c.textBaseline = 'alphabetic';
  c.font = '700 68px Space Grotesk, sans-serif'; c.fillStyle = '#ffffff'; c.fillText(top, 320, 130);
  let fs = 200; c.font = `700 ${fs}px Space Grotesk, sans-serif`; while (c.measureText(n).width > 580) { fs -= 6; c.font = `700 ${fs}px Space Grotesk, sans-serif`; } c.fillStyle = col; c.fillText(n, 320, 420);
  c.font = '700 64px Space Grotesk, sans-serif'; c.fillStyle = '#b8b8c4'; bottom.split('\n').forEach((l, k) => c.fillText(l, 320, 570 + k * 76)); CB.t.needsUpdate = true; }
const CBM = texMat(CB);
function mkBoard(parent, w, h) { const g = new THREE.Group(); parent.add(g); box(w + 0.1, h + 0.1, 0.06, 0x07070c, 1.0, g); const m = plane(w, h, CBM, g); m.position.z = 0.06; return g; }


// air: one dust cloud that follows whatever the camera looks at. Call AIR(t, L) each frame (L = look target).
const AIRG = dust(scene, 46, [-2.2, -2.4, -2.2, 2.2, 2.6, 2.2]);
const AIR = (t, L, on = 1) => { AIRG.visible = on > 0; AIRG.position.set(...L); AIRG.userData.upd(t, camera); };
// the last line of every film's render(t): SHOOT(t, S, L, { look }). S = the film's shot table (needs .set), L = look target. Adds air, focus, whip-pan blur across set changes and renders.
let shReady = 0; // first frame: every painted mesh casts and receives real shadows. Opt out with mesh.userData.noShadow = true
const SHOOT = (t, S, L, look = {}) => {
  if (!shReady) { shReady = 1; key.shadow.radius = 4; key.shadow.normalBias = 0.03; scene.traverse(o => { if (o.isMesh && o.material?.isMeshToonMaterial && !o.userData.noShadow) { o.receiveShadow = true; o.castShadow = !o.material.transparent; } }); }
  const Q = window.SHOTS; let i = Q.findIndex(s => t < s.start + s.dur); if (i < 0) i = Q.length - 1; if (i < 0) i = 0; const s = Q[i], a = t - s.start, z = s.start + s.dur - t, set = S[s.shot].set, P0 = i && S[Q[i - 1].shot].set !== set, N0 = Q[i + 1] && S[Q[i + 1].shot].set !== set, D = 0.12;
  const w = (P0 && a < D && a >= 0 ? (1 - a / D) ** 2 : 0) + (N0 && z < D * 0.8 ? (1 - z / (D * 0.8)) ** 2 : 0), o = { aperture: 0.7, ...look, ...(S[s.shot].look || {}) };
  if (o.insert) { o.aperture = Math.min(o.aperture, 0.45); o.air = 0; } SHAFTS.forEach(m => { m.visible = !o.insert; });
  AIR(t, L, o.air ?? 1); PIPE.render(scene, camera, { t, cut: s.shot, focus: camera.position.distanceTo(new THREE.Vector3(...L)), whip: w * 0.16 * (i % 2 ? 1 : -1), ...o });
};
// pop-in that overshoots and settles. k = progress 0..1 (as before) -> back/elastic feel
const popIn = (m, k, base = 1) => { m.visible = k > 0; m.scale.setScalar(Math.max(0.001, base * (k >= 1 ? 1 : E('elastic.out(1, 0.55)', k * 0.92)))); };
