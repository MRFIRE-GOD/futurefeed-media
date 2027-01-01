// futur.efeed engine v2 — shared scene, materials, characters, helpers. films/filmN/build.py concatenates this + sets.js + shots.js.
// Differences from the per-film common.js of film1–14: PIPE (gfx.js), GSAP motion (anim.js), people with legs, hands and clothes (source: engine/people.js text below), painted walls and floors.
import * as THREE from '/render/node_modules/three/build/three.module.js';
import { makePipe } from '/futurefeed-media/engine/gfx.js';
import { E, spring, antic, hit, shake, timeline, camK } from '/futurefeed-media/engine/anim.js';
import * as TOPO from '/render/node_modules/topojson-client/src/index.js';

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

// ---------- people (characters v3, 2026-12-22): small cartoon humans ----------
// b = bean(color, { ... })   color = the clothes. Options: skin, hair (colour), hairStyle ('short','swoop','curly','spiky','bob','long','bun','afro','bald'), outfit ('tee','sweater','stripes','hoodie','shirt','suit','coat','dress'),
//   pants, shoe, accent (tie / collar / print colour), glasses, beard, cap, hoodUp, headphones, lash, iris, build (0.85 slim .. 1.2 wide), tall (0.85 .. 1.1). Everything not given is varied by itself, so crowds never look cloned.
// pose(b, { t, expr, talk, walk, sit, armL:[x,z], armR:[x,z], elL, elR, look:[x,y], nod, turn, tilt, lean, twist, sway, bob, squash, sweat, kneel })  arms: x negative = forward/up, z = out to the side. el = elbow bend.
// ~1.85 m tall, feet at y 0, eyes at y 1.55, shoulders 1.13, hips 0.69. Props: b.hands[side] (held at 0,-0.06,0.05). sit: true puts them on a 0.45 m seat (mkChair).
const SKIN = 0xf2c9a4, HEAD = { x: 0.262, y: 0.3, z: 0.258 };
const darker = (c, k) => new THREE.Color(c).multiplyScalar(k);
const headP = (ph, y, dr = 0) => { const s = Math.sqrt(Math.max(0, 1 - (y / HEAD.y) ** 2)), q = y < 0 ? 1 - 0.24 * (-y / HEAD.y) ** 2 : 1 + 0.03 * Math.sin(y / HEAD.y * Math.PI), sn = Math.sin(ph), c = Math.cos(ph), x = HEAD.x * s * sn * q, z = HEAD.z * s * c * (y < 0 ? 1 - 0.1 * (-y / HEAD.y) ** 2 : 1);
  let nx = s * sn / HEAD.x, ny = y / HEAD.y / HEAD.y * 1.0, nz = s * c / HEAD.z; const l = Math.hypot(nx, ny, nz); return [x + nx / l * dr, y + ny / l * dr, z + nz / l * dr]; };
const surfP = headP; // old name
const GC = {}, geo = (k, f) => GC[k] ??= f();
const lathe = (pts, seg = 28) => new THREE.LatheGeometry(pts.map(p => new THREE.Vector2(p[0], p[1])), seg, Math.PI);     // u 0.5 = front
const limbGeo = (r0, r1, L) => geo(`l${r0},${r1},${L}`, () => { const p = []; for (let i = 0; i <= 5; i++) { const a = -Math.PI / 2 + i / 5 * Math.PI / 2; p.push([Math.max(0.0005, r1 * Math.cos(a)), -L / 2 + r1 * Math.sin(a)]); } for (let i = 1; i < 5; i++) { const k = i / 5; p.push([lerp(r1, r0, k) * (1 + 0.05 * Math.sin(k * Math.PI)), -L / 2 + L * k]); } for (let i = 0; i <= 5; i++) { const a = i / 5 * Math.PI / 2; p.push([Math.max(0.0005, r0 * Math.cos(a)), L / 2 + r0 * Math.sin(a)]); } return lathe(p, 16); });
const limb = (parent, mat, r0, r1, L, k = 1.15) => { const m = inked(limbGeo(r0, r1, L), mat, 1, parent); m.children[1].scale.set(k, 1 + 0.016 / (L + r0 + r1), k); m.position.y = -L / 2; return m; };
// a shell that lies on the head where f(|ph|, ph, y) says so (0..1) with thickness th(ph, y): hair, beard, hood. Elsewhere it hides inside the skull.
const shellGeo = (key, f, th, seg = 56) => geo('s' + key, () => { const g = new THREE.SphereGeometry(1, seg, Math.round(seg * 0.7)), a = g.attributes.position; for (let i = 0; i < a.count; i++) { const x = a.getX(i), y = clamp(a.getY(i), -0.9999, 0.9999) * HEAD.y, z = a.getZ(i), ph = Math.atan2(x, z), k = clamp(f(Math.abs(ph), ph, y)); a.setXYZ(i, ...headP(ph, y, lerp(-0.035, th(ph, y), k * k * (3 - 2 * k)))); } g.computeVertexNormals(); return g; });
const pw = (x, P) => { for (let i = 1; i < P.length; i++) if (x <= P[i][0]) { const k = clamp((x - P[i - 1][0]) / (P[i][0] - P[i - 1][0])); return lerp(P[i - 1][1], P[i][1], k * k * (3 - 2 * k)); } return P[P.length - 1][1]; };
const LINE = { std: [[0, 0.135], [0.75, 0.12], [1.15, 0.06], [1.32, -0.035], [1.5, -0.035], [1.62, 0.03], [1.8, 0.0], [2.2, -0.16], [Math.PI, -0.19]], long: [[0, 0.14], [0.55, 0.12], [0.95, 0.02], [1.2, -0.16], [1.5, -0.25], [Math.PI, -0.28]], bald: [[0, 0.4], [1.0, 0.35], [1.25, 0.03], [1.5, 0.02], [1.7, 0.05], [2.1, -0.02], [2.3, -0.15], [Math.PI, -0.18]] };
const nz3 = (ph, y, f) => Math.sqrt(1 - (y / 0.3) ** 2) * (Math.sin(ph * f + 1.3) * Math.sin(y * f * 4.1 + 0.7) + 0.6 * Math.sin(ph * f * 1.7 + 2.1) * Math.sin(y * f * 7 + 2));
const HAIR = {
  short: ['std', (ph, y) => 0.028 + 0.02 * Math.max(0, y / 0.3)], swoop: ['std', (ph, y) => 0.03 + 0.055 * Math.max(0, y / 0.3) * (0.7 + 0.5 * Math.cos(ph - 0.5) * Math.sqrt(1 - (y / 0.3) ** 2)) + 0.006 * nz3(ph, y, 5)], curly: ['std', (ph, y) => 0.05 + 0.03 * Math.max(0, y / 0.3) + 0.017 * nz3(ph, y, 7)], spiky: ['std', (ph, y) => 0.03 + 0.03 * Math.max(0, y / 0.3)],
  bob: ['long', (ph, y) => 0.045 + 0.03 * clamp(-y / 0.25)], long: ['long', (ph, y) => 0.04 + 0.012 * Math.max(0, y / 0.3)], bun: ['std', (ph, y) => 0.024 + 0.012 * Math.max(0, y / 0.3)], afro: ['std', (ph, y) => 0.115 + 0.012 * nz3(ph, y, 9)], bald: ['bald', () => 0.022] };
const HSTY = ['short', 'swoop', 'curly', 'spiky', 'bob', 'afro', 'swoop', 'long', 'short', 'bun'], OUTF = ['sweater', 'tee', 'hoodie', 'shirt', 'stripes', 'tee', 'hoodie'], PANT = [0x2f3b5c, 0x3a3a44, 0x6a5a44, 0x24304a, 0x4a4f5e, 0x5c3f36], SHOE = [0xf2f0ea, 0x24222c, 0xc8402e, 0x3a5a8a, 0xf2f0ea];
// torso: a lathe with a painted texture, so any clothing detail is crisp and never clips
const TPTS = new THREE.SplineCurve([[0.172, 0.655], [0.186, 0.7], [0.18, 0.79], [0.176, 0.87], [0.19, 0.98], [0.208, 1.07], [0.205, 1.135], [0.165, 1.185], [0.1, 1.222], [0.07, 1.25]].map(p => new THREE.Vector2(...p))).getSpacedPoints(30), TY = 0.95;
const vOf = y => { for (let i = 1; i < TPTS.length; i++) if (y <= TPTS[i].y) return (i - 1 + (y - TPTS[i - 1].y) / (TPTS[i].y - TPTS[i - 1].y)) / (TPTS.length - 1); return 1; };
const CL = {}; // clothes textures are shared
function clothes(kind, col, acc, id) { const print = kind === 'tee' ? id % 4 : 0, k = [kind, col, acc, print].join(); if (CL[k]) return CL[k]; const T = canvasTex(1024, 512), c = T.x, X = ph => 512 + ph / (2 * Math.PI) * 1024, Y = y => (1 - vOf(y)) * 512, hex = (q, m = 1) => '#' + darker(q, m).getHexString(), poly = (P, f, st, lw = 5) => { c.beginPath(); P.forEach(([a, b], i) => c[i ? 'lineTo' : 'moveTo'](X(a), Y(b))); if (f) { c.closePath(); c.fillStyle = f; c.fill(); } if (st) { c.strokeStyle = st; c.lineWidth = lw; c.lineJoin = c.lineCap = 'round'; c.stroke(); } }, dot = (a, b, r, f) => { c.fillStyle = f; c.beginPath(); c.arc(X(a), Y(b), r, 0, 7); c.fill(); }, band = (y0, y1, f) => { c.fillStyle = f; c.fillRect(0, Y(y1), 1024, Y(y0) - Y(y1)); };
  const base = hex(col), dk = hex(col, 0.62), dk2 = hex(col, 0.4), A = hex(acc); c.fillStyle = base; c.fillRect(0, 0, 1024, 512);
  if (kind === 'stripes') for (let y = 0.7; y < 1.16; y += 0.105) band(y, y + 0.05, A);
  if (kind === 'sweater' || kind === 'stripes' || kind === 'hoodie') { band(0.65, 0.705, dk); for (let i = 0; i < 64; i++) { c.fillStyle = dk2; c.globalAlpha = 0.4; c.fillRect(i * 16, Y(0.705), 3, 60); c.globalAlpha = 1; } }
  if (kind === 'sweater') { band(1.205, 1.26, dk); if (id % 2) { poly([[-0.9, 0.98], [-0.45, 1.04], [0, 0.98], [0.45, 1.04], [0.9, 0.98]], null, A, 12); } }
  if (kind === 'tee') { band(1.212, 1.26, dk); if (print === 1) { dot(0, 1.0, 46, A); dot(0, 1.0, 30, base); } if (print === 2) poly([[0.1, 1.1], [-0.28, 0.985], [-0.03, 0.985], [-0.12, 0.88], [0.28, 1.01], [0.03, 1.01]], A); if (print === 3) band(0.97, 1.04, A); }
  if (kind === 'hoodie') { poly([[-0.62, 0.72], [-0.62, 0.79], [-0.4, 0.86], [0.4, 0.86], [0.62, 0.79], [0.62, 0.72]], hex(col, 0.86), dk, 6); for (const s of [-1, 1]) { poly([[s * 0.16, 1.2], [s * 0.18, 1.03]], null, '#f5f5f0', 9); dot(s * 0.18, 1.02, 8, '#f5f5f0'); } band(1.2, 1.26, dk); }
  if (kind === 'shirt') { poly([[0, 1.2], [0, 0.66]], null, dk, 4); for (let y = 0.76; y < 1.13; y += 0.09) dot(0, y, 6, '#ffffff'); poly([[-0.12, 1.25], [-0.62, 1.2], [-0.36, 1.11], [0, 1.185]], hex(col, 1.25), dk2, 4); poly([[0.12, 1.25], [0.62, 1.2], [0.36, 1.11], [0, 1.185]], hex(col, 1.25), dk2, 4); poly([[0.35, 1.05], [0.35, 0.98], [0.5, 0.965], [0.65, 0.98], [0.65, 1.05]], null, dk, 4); }
  if (kind === 'suit') { poly([[-0.85, 1.26], [-0.55, 1.18], [0, 0.875], [0.55, 1.18], [0.85, 1.26]], '#f7f5ef'); poly([[-0.09, 1.19], [0.09, 1.19], [0.07, 1.15], [0.17, 0.95], [0, 0.89], [-0.17, 0.95], [-0.07, 1.15]], A, hex(acc, 0.5), 3); poly([[-0.1, 1.25], [-0.52, 1.215], [-0.3, 1.13], [0, 1.19]], '#ffffff', '#b8b8c0', 3); poly([[0.1, 1.25], [0.52, 1.215], [0.3, 1.13], [0, 1.19]], '#ffffff', '#b8b8c0', 3);
    for (const s of [-1, 1]) poly([[s * 0.86, 1.23], [s * 0.93, 1.08], [s * 0.7, 1.065], [s * 0.78, 1.03], [0, 0.862], [s * 0.6, 1.165]], hex(col, 1.18), dk2, 4); poly([[0, 0.86], [0.03, 0.655]], null, dk2, 5); for (const y of [0.83, 0.755]) dot(0.07, y, 8, dk2); poly([[0.62, 0.975], [0.95, 0.985]], null, dk2, 6); poly([[0.7, 0.985], [0.76, 1.012], [0.83, 0.987]], '#f7f5ef'); }
  if (kind === 'coat') { poly([[-0.75, 1.26], [-0.5, 1.18], [0, 0.93], [0.5, 1.18], [0.75, 1.26]], A); poly([[-0.1, 1.25], [-0.4, 1.2], [0, 1.09], [0.4, 1.2], [0.1, 1.25]], hex(acc, 1.35), hex(acc, 0.5), 3); for (const s of [-1, 1]) poly([[s * 0.8, 1.23], [s * 0.88, 1.07], [0, 0.915], [s * 0.55, 1.165]], '#ffffff', '#8f96a8', 4); poly([[0, 0.92], [0, 0.655]], null, '#8f96a8', 5); for (const y of [0.86, 0.77]) dot(0.08, y, 7, '#8f96a8'); poly([[0.45, 1.0], [0.45, 0.93], [0.78, 0.93], [0.78, 1.0]], null, '#8f96a8', 4); poly([[0.55, 1.03], [0.56, 0.96]], null, '#2a4a8a', 7); }
  if (kind === 'dress') { poly([[-0.1, 1.25], [-0.6, 1.2], [-0.42, 1.1], [0, 1.185]], A, dk2, 4); poly([[0.1, 1.25], [0.6, 1.2], [0.42, 1.1], [0, 1.185]], A, dk2, 4); for (const y of [1.09, 1.0, 0.91]) dot(0, y, 8, A); band(0.8, 0.835, dk2); }
  T.t.wrapS = THREE.RepeatWrapping; return CL[k] = T; }
const G = { eye: new THREE.CircleGeometry(0.108, 28), iris: new THREE.CircleGeometry(0.079, 24), pup: new THREE.CircleGeometry(0.049, 20), gl: new THREE.CircleGeometry(0.02, 12), lid: new THREE.CircleGeometry(0.122, 28, 0, Math.PI), brow: new THREE.CapsuleGeometry(0.02, 0.125, 4, 8), palm: new THREE.SphereGeometry(0.108, 16, 12), fin: new THREE.CapsuleGeometry(0.034, 0.07, 4, 8), ball: new THREE.SphereGeometry(1, 20, 14), cheek: new THREE.CircleGeometry(0.075, 20), lash: new THREE.CapsuleGeometry(0.011, 0.045, 3, 6) };
const MOUTHN = 22, FS = 0.62, LEG = [0.33, 0.3], HIPY = 0.685; let beanN = 0; const BEANS = []; // every person, so SHOOT can hide the ones too close to the lens (film16)
function bean(bodyColor, o = {}) {
  const g = new THREE.Group(), id = o.id ?? beanN; beanN++; const skin = o.skin ?? SKIN, SK = toon(skin), extra = !o.outfit, outfit = o.outfit ?? OUTF[id % OUTF.length], style = o.hairStyle ?? (o.cap || o.hoodUp ? 'short' : HSTY[id % HSTY.length]), hairC = o.hair ?? [0x2a1a14, 0x6a3a1e, 0x15121a, 0xc8a060][id % 4], acc = o.accent ?? [0xffffff, 0xffc83d, 0x3a4a8a, 0xff6a5a][id % 4];
  const rig = new THREE.Group(); g.add(rig); const wd = o.build ?? 0.94 + 0.16 * rnd(id + 0.5), tl = o.tall ?? 0.94 + 0.09 * rnd(id + 7.5); rig.scale.set(wd, tl, wd);
  const pantC = o.pants ?? (outfit === 'suit' ? darker(bodyColor, 0.85).getHex() : PANT[(id * 3 + 1) % PANT.length]), CM = toon(bodyColor), PM = toon(pantC), T = clothes(outfit, bodyColor, acc, id), skirt = outfit === 'dress';
  const hips = new THREE.Group(); hips.position.y = HIPY; rig.add(hips); const torso = new THREE.Group(); torso.position.y = -HIPY; hips.add(torso);
  const tg = geo('torso', () => { const q = lathe(TPTS.map(p => [p.x, p.y - TY]), 40); q.scale(1, 1, 0.74); q.computeVertexNormals(); return q; }), tm = inked(tg, toon(0xffffff, { map: T.t }), 1.045, torso); tm.position.y = TY;
  const pel = inked(G.ball, skirt ? CM : PM, 1.05, hips); pel.scale.set(0.178, 0.085, 0.134); pel.position.y = 0.005;
  if (skirt || outfit === 'coat') { const L = skirt ? 0.3 : 0.27, sk = inked(geo('sk' + skirt, () => { const q = lathe([[skirt ? 0.285 : 0.262, -L / 2], [skirt ? 0.25 : 0.235, -L / 6], [skirt ? 0.215 : 0.2, L / 6], [0.186, L / 2]], 36); q.scale(1, 1, 0.9); return q; }), toon(bodyColor, { side: THREE.DoubleSide }), 1.035, hips); sk.position.y = -L / 2 + 0.055; hips.userData.skirt = sk; if (!skirt) { const ln = new THREE.Mesh(new THREE.PlaneGeometry(0.008, L * 0.96), flat(0x8f96a8)); ln.position.set(0, -L / 2 + 0.05, 0.174); ln.rotation.x = -0.12; hips.add(ln); } }
  inked(limbGeo(0.066, 0.07, 0.1), SK, 1.08, torso).position.y = 1.265; const nsh = new THREE.Mesh(geo('nsh', () => new THREE.CylinderGeometry(0.0675, 0.069, 0.04, 20, 1, true)), new THREE.MeshBasicMaterial({ color: darker(skin, 0.55), transparent: true, opacity: 0.35 })); nsh.position.y = 1.285; torso.add(nsh);
  // ---- head: pivot at the top of the neck, face parts live in `skull`
  const head = new THREE.Group(); head.position.set(0, 1.285, 0.005); torso.add(head); const skull = new THREE.Group(); skull.position.set(0, 0.262, 0.012); head.add(skull);
  inked(shellGeo('skull', () => 1, () => 0), SK, 1.032, skull); for (const sx of [-1, 1]) { const e = inked(G.ball, SK, 1.14, skull); e.scale.set(0.03, 0.056, 0.042); e.position.set(sx * 0.262, -0.035, -0.01); e.rotation.z = -sx * 0.12; const i2 = new THREE.Mesh(G.ball, toon(darker(skin, 0.72))); i2.scale.set(0.5, 0.55, 0.5); i2.position.set(sx * 0.62, 0, 0.42); e.add(i2); }
  const put = (m, ph, y, dr = 0.012) => { const p = headP(ph, y, dr), q = headP(ph, y, dr + 0.3); m.position.set(...p); m.lookAt(...q); skull.add(m); return m; };
  const eyes = [];
  for (const sx of [-1, 1]) {
    const e = put(new THREE.Group(), sx * 0.385, -0.004, 0.013), ei = new THREE.Group(); ei.scale.setScalar(FS); e.add(ei); const ring = new THREE.Mesh(G.eye, flat(0x17131c)); ring.scale.setScalar(1.1); ring.position.z = -0.003; ei.add(ring);
    const w = new THREE.Mesh(G.eye, flat(0xfffdf8)); ei.add(w); const p = new THREE.Group(); p.position.z = 0.004; ei.add(p); p.add(new THREE.Mesh(G.iris, flat(o.iris ?? [0x5a3a22, 0x2f6a8a, 0x3f6a3a, 0x4a3a6a, 0x5a3a22][id % 5]))); const pu = new THREE.Mesh(G.pup, flat(0x0c0a10)); pu.position.z = 0.002; p.add(pu);
    const g1 = new THREE.Mesh(G.gl, flat(0xffffff)); g1.position.set(0.024, 0.028, 0.004); p.add(g1); const g2 = new THREE.Mesh(G.gl, flat(0xffffff)); g2.scale.setScalar(0.5); g2.position.set(-0.022, -0.026, 0.004); p.add(g2);
    const lid = new THREE.Mesh(G.lid, new THREE.MeshBasicMaterial({ color: darker(skin, 0.74) })); lid.position.z = 0.012; ei.add(lid); if (o.lash) for (let k = 0; k < 2; k++) { const l = new THREE.Mesh(G.lash, flat(0x17131c)), a = 0.42 + k * 0.4; l.position.set(sx * Math.cos(a) * 0.126, Math.sin(a) * 0.126, 0.006); l.rotation.z = sx * (a - Math.PI / 2); ei.add(l); }
    const brow = put(new THREE.Group(), sx * 0.39, 0.098, 0.02), bm = new THREE.Mesh(G.brow, flat(style === 'bald' || new THREE.Color(hairC).getHSL({}).l > 0.6 ? darker(hairC, 0.6) : darker(hairC, 0.7))); bm.rotation.z = Math.PI / 2; bm.scale.set(o.lash ? 0.75 : 1.05, 1, 1); const bi = new THREE.Group(); bi.scale.setScalar(FS); bi.add(bm); brow.add(bi);
    const ch = put(new THREE.Mesh(G.cheek, new THREE.MeshBasicMaterial({ color: 0xff5a5a, transparent: true, opacity: 0.2, depthWrite: false })), sx * 0.68, -0.09, 0.012); ch.scale.set(FS, FS * 0.7, 1);
    eyes.push({ e: ei, w, p, lid, brow, base: brow.quaternion.clone(), sx, by: brow.position.y, bp: brow.position.clone(), ch });
  }
  const nose = put(inked(G.ball, toon(darker(skin, 0.94)), 1.12), 0, -0.052, 0.012); nose.scale.set(0.029, 0.026, 0.028);
  const mouth = put(new THREE.Group(), 0, -0.138, 0.017); mouth.scale.setScalar(FS * 1.02); const mg = new THREE.BufferGeometry(); mg.setAttribute('position', new THREE.BufferAttribute(new Float32Array((MOUTHN * 2 + 1) * 3), 3)); const mi = [], n2 = MOUTHN * 2; for (let i = 0; i < n2; i++) mi.push(0, 1 + i, 1 + (i + 1) % n2); mg.setIndex(mi);
  const mm = new THREE.Mesh(mg, new THREE.MeshBasicMaterial({ color: 0x4a1420, side: THREE.DoubleSide })), lip = new THREE.Mesh(mg, flat(o.lash ? 0x8a2a38 : 0x1a0d14, { side: THREE.DoubleSide })); lip.position.z = -0.003; mm.frustumCulled = lip.frustumCulled = false; mouth.add(lip, mm);
  const teeth = new THREE.Mesh(new THREE.PlaneGeometry(1, 1), flat(0xfffaf0)); teeth.position.z = 0.003; mouth.add(teeth); const tongue = new THREE.Mesh(new THREE.CircleGeometry(0.5, 18), flat(0xe8606a)); tongue.position.z = 0.002; mouth.add(tongue);
  const sweat = put(new THREE.Mesh(new THREE.SphereGeometry(0.02, 10, 8), flat(0x9fd8ff)), 0.86, 0.1, 0.02); sweat.scale.set(1, 1.5, 0.6); sweat.visible = false; const swp = [0.86, 0.1];
  // ---- hair
  const HM = toon(hairC), tuft = [], hb = (x, y, z, sx, sy, sz, rz = 0, sway = 1) => { const f = inked(G.ball, HM, 1.07, skull); f.position.set(x, y, z); f.scale.set(sx, sy, sz); f.rotation.z = rz; f.userData.r = rz; f.userData.s = sway; tuft.push(f); return f; };
  if (!o.cap && !o.hoodUp) { const [ln, th] = HAIR[style]; inked(shellGeo(style, (a, ph, y) => Math.min((y - pw(a, LINE[ln])) / 0.035 + 0.5, ln === 'bald' ? (0.17 - y) / 0.04 + 0.5 : 9), th, 96), HM, 1.03, skull);
    if (style === 'swoop') { hb(-0.1, 0.235, 0.15, 0.13, 0.062, 0.1, 0.35); hb(0.05, 0.262, 0.145, 0.135, 0.066, 0.1, -0.05); hb(0.16, 0.21, 0.13, 0.085, 0.05, 0.08, -0.6); }
    if (style === 'spiky') for (let i = 0; i < 9; i++) { const ph = -1.2 + (i % 5) * 0.6, r = i < 5 ? 0.17 : 0.06, s = inked(geo('spk', () => new THREE.ConeGeometry(0.062, 0.17, 12)), HM, 1.1, skull); s.position.set(Math.sin(ph) * r, i < 5 ? 0.25 : 0.32, Math.cos(ph) * r - 0.01); s.rotation.set(Math.cos(ph) * (i < 5 ? 0.75 : 0.25), 0, -Math.sin(ph) * (i < 5 ? 0.75 : 0.3)); }
    if (style === 'bun') { hb(0, 0.36, -0.06, 0.105, 0.1, 0.105, 0, 0.3); hb(-0.13, 0.15, 0.17, 0.11, 0.05, 0.07, 0.7); hb(0.13, 0.15, 0.17, 0.11, 0.05, 0.07, -0.7); }
    if (style === 'long') { const bk = inked(geo('longh', () => { const q = lathe([[0.15, -0.26], [0.235, -0.22], [0.262, -0.05], [0.27, 0.1], [0.25, 0.22]], 32); q.scale(1, 1, 0.62); return q; }), toon(hairC, { side: THREE.DoubleSide }), 1.03, skull); bk.position.set(0, -0.2, -0.13); hb(-0.12, 0.17, 0.175, 0.12, 0.05, 0.07, 0.6); hb(0.12, 0.17, 0.175, 0.12, 0.05, 0.07, -0.6); }
    if (style === 'bob') { hb(-0.09, 0.165, 0.19, 0.12, 0.05, 0.065, 0.35); hb(0.08, 0.17, 0.19, 0.12, 0.05, 0.065, -0.25); } }
  if (o.beard) inked(shellGeo('beard', (a, ph, y) => Math.min((-0.075 - 0.06 * Math.max(0, 0.45 - a) / 0.45 - y) / 0.03 + 0.5 + (a > 1.0 ? (a - 1.0) * 2.2 : 0), (1.5 - a) / 0.1), () => 0.013, 96), HM, 1.02, skull);
  if (o.hoodUp) { inked(shellGeo('hood', (a, ph, y) => (Math.sqrt((a / 1.02) ** 2 + ((y + 0.01) / 0.235) ** 2) - 1) / 0.12 + 0.5, (ph, y) => 0.055 + 0.03 * Math.max(0, y / 0.3), 96), toon(o.hoodUp === true ? darker(bodyColor, 1.25) : o.hoodUp), 1.03, skull); hb(-0.04, 0.17, 0.215, 0.11, 0.045, 0.05, 0.3); hb(0.07, 0.175, 0.21, 0.09, 0.04, 0.05, -0.35); }
  if (o.cap) { const c = new THREE.Group(); c.position.set(0, 0.13, 0); c.rotation.x = -0.1; skull.add(c); inked(geo('capd', () => new THREE.SphereGeometry(0.285, 28, 14, 0, 7, 0, Math.PI / 2)), toon(o.cap), 1.04, c).scale.set(1, 0.72, 1); const br = inked(geo('capb', () => new THREE.CylinderGeometry(0.2, 0.2, 0.02, 24, 1, false, -Math.PI / 2, Math.PI)), toon(darker(o.cap, 0.6)), 1.06, c); br.position.set(0, 0.01, 0.2); br.scale.set(1.15, 1, 1.0); }
  // ---- arms, hands
  const short = outfit === 'tee' || outfit === 'dress', arms = [], elbows = [], hands = [];
  for (const sx of [-1, 1]) {
    const piv = new THREE.Group(); piv.position.set(sx * 0.196, 1.125, 0); torso.add(piv); if (short) { limb(piv, SK, 0.05, 0.045, 0.24, 1.16); const sl = inked(geo('slv', () => lathe([[0.074, -0.07], [0.073, -0.02], [0.068, 0.04], [0.05, 0.075], [0.001, 0.092]], 18)), toon(bodyColor, { side: THREE.DoubleSide }), 1.1, piv); sl.position.y = -0.02; } else limb(piv, CM, 0.068, 0.056, 0.24, 1.13);
    const el = new THREE.Group(); el.position.y = -0.24; piv.add(el); limb(el, short ? SK : CM, short ? 0.045 : 0.056, short ? 0.036 : 0.048, 0.2, 1.15); if (!short) { const cu = inked(geo('cuff', () => new THREE.CylinderGeometry(0.05, 0.053, 0.04, 16)), outfit === 'suit' ? toon(0xf7f5ef) : toon(darker(bodyColor, 0.7)), 1.1, el); cu.position.y = -0.215; } else if (id % 3 === 0) { const wt = inked(geo('wtch', () => new THREE.CylinderGeometry(0.041, 0.041, 0.03, 14)), toon(0x24222c), 1.12, el); wt.position.y = -0.19; }
    const ha = new THREE.Group(); ha.position.y = -0.262; el.add(ha); const hi = new THREE.Group(); hi.scale.setScalar(0.66); ha.add(hi); const pm = inked(G.palm, SK, 1.11, hi); pm.scale.set(0.82, 0.95, 0.52);
    const fg = []; for (let i = 0; i < 4; i++) { const f = new THREE.Group(); f.position.set((i - 1.5) * 0.047, -0.075 + Math.abs(i - 1.5) * 0.012, 0.004); f.rotation.z = (i - 1.5) * 0.11; hi.add(f); inked(G.fin, SK, 1.17, f).position.y = -0.052 * (i === 0 || i === 3 ? 0.8 : 1); fg.push(f); }
    const th = inked(G.fin, SK, 1.16, hi); th.position.set(-sx * 0.095, -0.015, 0.03); th.rotation.z = -sx * 0.8; th.scale.setScalar(1.05); ha.userData.fg = fg; arms.push(piv); elbows.push(el); hands.push(ha);
  }
  // ---- legs with knees and shoes
  const legs = [], feet = [], LM = skirt ? SK : PM, shC = o.shoe ?? (outfit === 'suit' || outfit === 'coat' ? 0x24222c : SHOE[id % SHOE.length]);
  for (const sx of [-1, 1]) { const hp = new THREE.Group(); hp.position.set(sx * 0.088, 0, 0); hips.add(hp); limb(hp, LM, skirt ? 0.062 : 0.088, skirt ? 0.05 : 0.068, LEG[0], 1.12); const kn = new THREE.Group(); kn.position.y = -LEG[0]; hp.add(kn); limb(kn, LM, skirt ? 0.05 : 0.068, skirt ? 0.036 : 0.058, LEG[1] - 0.02, 1.13);
    const ft = new THREE.Group(); ft.position.y = -LEG[1]; kn.add(ft); const s1 = inked(G.ball, toon(shC), 1.08, ft); s1.scale.set(0.062, 0.05, 0.115); s1.position.set(0, -0.016, 0.045); const s2 = inked(G.ball, toon(shC), 1.08, ft); s2.scale.set(0.054, 0.06, 0.062); s2.position.set(0, 0.004, -0.012); const so = inked(geo('sole', () => { const q = new THREE.CylinderGeometry(1, 1, 1, 24); return q; }), toon(shC === 0x24222c ? 0x100e14 : 0xffffff), 1.05, ft); so.scale.set(0.062, 0.022, 0.122); so.position.set(0, -0.052, 0.04);
    legs.push({ hp, kn, ft, sx }); feet.push(ft); }
  if (outfit === 'hoodie') { const hd = inked(geo('hdn', () => new THREE.TorusGeometry(0.1, 0.045, 12, 28)), toon(darker(bodyColor, 0.86)), 1.09, torso); hd.position.set(0, 1.205, -0.03); hd.rotation.x = Math.PI / 2 + 0.42; hd.scale.set(1.18, 1.12, 0.95); }
  const b = { g, rig, hips, torso, head, skull, eyes, mouth, mg, teeth, tongue, nose, arms, elbows, hands, legs, feet, sweat, swp, tuft, id, headP };
  if (o.headphones) { const hp = new THREE.Group(); torso.add(hp); hp.position.set(0, 1.19, 0.02); const bd = inked(geo('hpb', () => new THREE.TorusGeometry(0.125, 0.017, 10, 32, Math.PI)), toon(0x23232b), 1.16, hp); bd.rotation.set(-Math.PI / 2 - 0.25, 0, 0); for (const sx of [-1, 1]) { const cu = inked(geo('hpc', () => new THREE.CylinderGeometry(0.056, 0.056, 0.045, 24)), toon(0x23232b), 1.1, hp); cu.position.set(sx * 0.12, -0.035, 0.115); cu.rotation.set(Math.PI / 2 - 0.35, 0, -sx * 0.35); const r = new THREE.Mesh(geo('hpr', () => new THREE.CircleGeometry(0.03, 20)), flat(o.headphones === true ? 0xc6ff3d : o.headphones)); r.rotation.x = -Math.PI / 2; r.position.y = 0.0235; r.scale.setScalar(1); r.rotation.x = -Math.PI / 2; cu.add(r); } }
  if (o.glasses) glasses(b, o.glasses === true ? undefined : o.glasses);
  BEANS.push(b); return b;
}
// expr -> [browLift, browTilt(+ worried / - angry), lidTop 0..1, lidLow, eyeScale, mouthW, mouthOpen, curve(+ smile), cheeks]
const EXPR = { calm: [0, 0.06, 0.1, 0, 1, 0.105, 0.012, 0.25, 0.16], happy: [0.03, 0.08, 0.04, 0.32, 1.02, 0.14, 0.045, 0.62, 0.42], focus: [-0.018, -0.2, 0.17, 0.12, 0.97, 0.085, 0.01, -0.02, 0.1], worry: [0.03, 0.42, 0.06, 0, 1.06, 0.095, 0.018, -0.42, 0.14],
  sad: [0.018, 0.5, 0.24, 0.08, 1, 0.095, 0.01, -0.6, 0.1], angry: [-0.04, -0.46, 0.26, 0.2, 1, 0.115, 0.03, -0.5, 0.3], shock: [0.06, 0.12, 0, 0, 1.17, 0.07, 0.1, 0, 0.1], smirk: [0.02, -0.1, 0.24, 0.1, 1, 0.11, 0.012, 0.45, 0.2] };
function mouthShape(b, w, open, curve) { const a = b.mg.attributes.position.array, th = 0.013; a[0] = 0; a[1] = curve * w * -0.22; a[2] = 0;
  for (let i = 0; i <= MOUTHN; i++) { const x = Math.cos(Math.PI * (1 - i / MOUTHN)), q = 1 - x * x, y0 = curve * w * 0.75 * (x * x - 0.45), up = y0 + q * open * 0.32 + th * Math.sqrt(Math.max(0, q)), lo = y0 - q * open * (1 + 0.25 * Math.max(0, curve)) - th * Math.sqrt(Math.max(0, q));
    if (i < MOUTHN) { a[3 + i * 3] = x * w; a[4 + i * 3] = up; } const j = MOUTHN + (MOUTHN - i); if (i > 0) { a[3 + j * 3] = x * w; a[4 + j * 3] = lo; } }
  b.mg.attributes.position.needsUpdate = true; const lipm = b.mouth.children[0]; lipm.scale.set(1.13, 1 + 0.03 / (open + 0.05), 1);
  b.teeth.visible = open > 0.035; b.teeth.scale.set(w * 1.05, Math.min(0.03, open * 0.34), 1); b.teeth.position.y = -curve * w * 0.31 + open * 0.17; b.tongue.visible = open > 0.05; b.tongue.scale.set(w * 1.0, open * 0.55, 1); b.tongue.position.y = -curve * w * 0.33 - open * 0.72; }
const blinkAt = (t, id) => { const per = 2.6 + (id % 5) * 0.33, x = (t + id * 0.77) % per; const q = Math.abs(x - 0.09) / 0.09; return q < 1 ? 1 - q * q : 0; };
// two-bone leg: hip at height hy (local z 0), ankle target (y, z)
function legIK(L, hy, fy, fz, pitch) { const dy = hy - fy, d = clamp(Math.hypot(dy, fz), 0.12, LEG[0] + LEG[1] - 0.0008), a = Math.acos(clamp((LEG[0] ** 2 + d * d - LEG[1] ** 2) / (2 * LEG[0] * d), -1, 1)), k = Math.PI - Math.acos(clamp((LEG[0] ** 2 + LEG[1] ** 2 - d * d) / (2 * LEG[0] * LEG[1]), -1, 1)), th = -(Math.atan2(fz, dy) + a); L.hp.rotation.x = th; L.kn.rotation.x = k; L.ft.rotation.x = -(th + k) + pitch; }
function pose(b, o) {
  const t = o.t ?? 0, id = b.id, X = EXPR[o.expr ?? 'calm'] ?? EXPR.calm, talking = (o.talk ?? 0) > 0, talk = talking && window.AMP && !o.noSync ? Math.min(1, 0.12 + 0.95 * (window.AMP[Math.round((window.NOW ?? 0) * 30)] ?? 0)) : o.talk ?? 0; // mouths follow the real voice level
  const s1 = Math.floor(t / 0.9 + id * 0.37), sac = k => (rnd(s1 * 3.1 + id * 7 + k) - 0.5), sq = E('power3.out', ((t / 0.9 + id * 0.37) % 1) / 0.12), pv = k => (rnd((s1 - 1) * 3.1 + id * 7 + k) - 0.5);
  const gx = o.look ? o.look[0] : lerp(pv(1), sac(1), sq) * 0.9, gy = o.look ? o.look[1] : lerp(pv(2), sac(2), sq) * 0.5, bk = Math.max(blinkAt(t + (o.blinkOff ?? 0), id), 0);
  for (const { e, p, lid, brow, base, sx, bp, ch } of b.eyes) { e.scale.set(FS * X[4], FS * X[4] * (1 - 0.1 * bk) * (1 - X[3] * 0.3), 1); p.position.set(gx * 0.034, gy * 0.034, 0.004); p.scale.setScalar(X[4] > 1.12 ? 0.8 : 1);
    const l = Math.max(bk, X[2]), y = 0.112 - l * 0.224; lid.position.y = y; lid.scale.set(y >= 0 ? Math.sqrt(Math.max(0.01, 1 - (y / 0.112) ** 2)) * 0.95 : 0.95, (0.112 - y) / 0.122, 1); lid.visible = l > 0.02;
    brow.position.copy(bp); brow.position.y += (X[0] + 0.012 * talk * Math.sin(t * 5 + sx)) * FS; brow.quaternion.copy(base); brow.rotateZ(-sx * X[1]); ch.material.opacity = X[8] * 0.6; }
  mouthShape(b, X[5] * (1 - 0.22 * talk), X[6] + talk * 0.075, X[7] * (1 - 0.35 * talk));
  b.sweat.visible = !!o.sweat; if (o.sweat) { const q = headP(0.86, 0.13 - ((t * 0.16) % 0.24), 0.014); b.sweat.position.set(...q); }
  const wk = o.walk, br = Math.sin(t * 2.1 + id), wt = Math.sin(t * 0.8 + id * 1.7); let aL = o.armL, aR = o.armR, eL = o.elL, eR = o.elR, sqz = (o.squash ?? 0) + 0.006 * br, hy = HIPY + Math.min(0, o.bob ?? 0), hx = 0, lift = Math.max(0, o.bob ?? 0), lean = o.lean ?? 0, twist = o.twist ?? 0, roll = o.sway ?? 0;
  if (o.sit) { hy = 0.475; for (const L of b.legs) legIK(L, hy, 0.062, 0.29 + 0.03 * L.sx * Math.sin(id), 0); lean += 0.04; }
  else if (wk != null) { b.legs.forEach((L, i) => { const ph = ((wk / (2 * Math.PI) + (i ? 0.5 : 0)) % 1 + 1) % 1; let z, y = 0.062, pt = 0; if (ph < 0.55) { const k = ph / 0.55; z = lerp(0.2, -0.2, k); if (k > 0.72) { pt = (k - 0.72) / 0.28 * 0.65; y += pt * 0.07; } else if (k < 0.12) pt = -0.3 * (1 - k / 0.12); } else { const k = (ph - 0.55) / 0.45; z = lerp(-0.2, 0.2, ease(k)); y += 0.07 * (1 - k) * 0.65 + 0.085 * Math.sin(k * Math.PI); pt = lerp(0.65, -0.3, k); } L.foot = [y, z, pt]; });
    const c2 = Math.cos(wk * 2 - 0.5); hy = HIPY - 0.03 + 0.017 * c2 + Math.min(0, o.bob ?? 0); b.legs.forEach(L => legIK(L, hy, ...L.foot)); hx = 0.014 * Math.sin(wk); roll += 0.03 * Math.sin(wk); lean += 0.07; const s = Math.cos(wk + 0.2); twist += -0.12 * s; if (!aL) { aL = [-0.55 * -s, -0.1]; eL ??= 0.55 - 0.3 * -s * -1; } if (!aR) { aR = [0.55 * -s, 0.1]; eR ??= 0.55 + 0.3 * -s * -1; } }
  else { hx = 0.014 * wt; if (o.kneel) hy = lerp(HIPY, 0.42, o.kneel); b.legs.forEach(L => { legIK(L, hy, 0.062 - lift * 0.35 * 0, 0.012 * L.sx + (o.kneel ? 0.08 : 0), lift * 1.6); L.hp.rotation.z = L.sx * 0.05 + hx * -1.4; }); roll += hx * -0.8; }
  if (o.sit || wk != null) b.legs.forEach(L => { L.hp.rotation.z = o.sit ? L.sx * 0.12 : 0; });
  b.hips.position.set(hx, hy + lift, 0); const tq = b.torso; tq.rotation.set(0, 0, 0); b.hips.scale.set(1, 1, 1); if (b.hips.userData.skirt) b.hips.userData.skirt.rotation.x = o.sit ? -0.9 : wk != null ? 0.05 * Math.sin(wk * 2) : 0;
  // torso turns, leans and squashes around the hips
  const Tg = tq; Tg.scale.set(1 - sqz * 0.5, 1 + sqz, 1 - sqz * 0.5); Tg.rotation.set(lean, twist, roll, 'YXZ'); const off = new THREE.Vector3(0, -HIPY * (1 + sqz), 0).applyEuler(Tg.rotation); Tg.position.copy(off);
  if (talking && !aR) { aR = [-0.42 - 0.22 * Math.sin(t * 3.1 + id), 0.18 + 0.1 * Math.sin(t * 2.3)]; eR ??= 1.15 + 0.35 * Math.sin(t * 3.9 + id); } if (talking && !aL) { aL = [-0.25 - 0.18 * Math.sin(t * 2.7 + 1 + id), -0.16 - 0.08 * Math.sin(t * 1.9)]; eL ??= 0.95 + 0.35 * Math.sin(t * 3.3 + 2 + id); }
  aL ??= [0.02 + 0.03 * wt, -0.13 - 0.02 * br]; aR ??= [0.02 - 0.03 * wt, 0.13 + 0.02 * br]; b.arms[0].rotation.set(aL[0], 0, aL[1], 'XYZ'); b.arms[1].rotation.set(aR[0], 0, aR[1], 'XYZ');
  const auto = a => a < -1.7 ? 0.35 : a < -0.7 ? 0.62 : 0.16 + Math.max(0, -a) * 0.5; b.elbows[0].rotation.x = -(eL ?? auto(aL[0])); b.elbows[1].rotation.x = -(eR ?? auto(aR[0]));
  b.arms[0].position.y = b.arms[1].position.y = 1.125 + 0.004 * br + 0.02 * Math.max(0, X[0]) * 10 * 0.05;
  b.hands.forEach((h, k) => { const gr = (o.grip ?? [0, 0])[k] ?? 0; h.userData.fg.forEach((f, i) => { f.rotation.x = -(0.16 + 0.1 * Math.sin(t * 2.3 + i * 0.7 + id) + gr * 1.5) * (k ? 1 : 1); }); });
  if (o.pointR != null) b.hands[1].userData.fg.forEach((f, i) => { f.rotation.x = i === 0 ? 0 : -1.9 * o.pointR; }); // index finger (next to the thumb)
  b.head.rotation.set((o.nod ?? 0) + talk * 0.03 * Math.sin(t * 6), (o.turn ?? 0) + (o.look ? 0 : gx * 0.06), (o.tilt ?? 0) + 0.025 * Math.sin(t * 0.9 + id * 2) - roll * 0.6);
  b.tuft.forEach((f, i) => { f.rotation.z = f.userData.r + f.userData.s * (0.04 * Math.sin(t * 3 + i + id) + (wk != null ? 0.07 * Math.cos(wk * 2 - 0.8) : 0)); });
}
function mkChair(parent, x, z, ry, c = 0x5a3a22, back = true) { const g = new THREE.Group(); parent.add(g); g.position.set(x, 0, z); g.rotation.y = ry; box(0.42, 0.05, 0.42, c, 1.04, g).position.y = 0.385; if (back) box(0.4, 0.42, 0.04, c, 1.04, g).position.set(0, 0.72, -0.21); for (const [a, b2] of [[-0.17, -0.17], [0.17, -0.17], [-0.17, 0.17], [0.17, 0.17]]) box(0.035, 0.37, 0.035, darker(c, 0.75), 1.1, g).position.set(a, 0.185, b2); return g; }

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
function mkWall(parent, w, h, x, y, z, ry, c, hole) { // hole = [x0, x1, height]: a doorway, x measured from the wall's centre
  let G2 = new THREE.PlaneGeometry(w, h); if (hole) { const s = new THREE.Shape(), [a, b, q] = hole; [[-w / 2, -h / 2], [a, -h / 2], [a, q - h / 2], [b, q - h / 2], [b, -h / 2], [w / 2, -h / 2], [w / 2, h / 2], [-w / 2, h / 2]].forEach((p, i) => s[i ? 'lineTo' : 'moveTo'](...p)); G2 = new THREE.ShapeGeometry(s); const u = G2.attributes.uv; for (let i = 0; i < u.count; i++) u.setXY(i, u.getX(i) / w + 0.5, u.getY(i) / h + 0.5); }
  const m = new THREE.Mesh(G2, toon(c, { map: paintTex('wall').t })); m.position.set(x, y, z); m.rotation.y = ry; parent.add(m); return m; }
// light shaft (additive cone/beam) and floating dust: cheap atmosphere for the empty upper half of the frame
const SHAFTS = []; // hidden in insert close-ups with look: { insert: 1 }
function shaft(parent, w, h, col = 0xffe2a8, op = 0.16) { const T = canvasTex(128, 256), im = T.x.createImageData(128, 256); for (let y = 0; y < 256; y++) for (let x = 0; x < 128; x++) { const e = Math.sin(x / 127 * Math.PI) ** 1.6 * (1 - y / 255) ** 1.2, i = (y * 128 + x) * 4; im.data[i] = im.data[i + 1] = im.data[i + 2] = 255; im.data[i + 3] = e * 255; } T.x.putImageData(im, 0, 0);
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: T.t, color: col, transparent: true, opacity: op, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide, toneMapped: false })); parent.add(m); SHAFTS.push(m); return m; }
function dust(parent, n, box3, col = 0xfff0c8) { const g = new THREE.Group(); parent.add(g); const geo = new THREE.CircleGeometry(0.008, 8); for (let i = 0; i < n; i++) { const m = new THREE.Mesh(geo, new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: 0.5, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false })); g.add(m); }
  g.userData.upd = (t, cam) => g.children.forEach((m, i) => { m.position.set(box3[0] + ((rnd(i) + t * 0.012 * (rnd(i + 7) - 0.3) + 0.02 * Math.sin(t * 0.7 + i)) % 1 + 1) % 1 * (box3[3] - box3[0]), box3[1] + ((rnd(i + 50) + t * 0.018) % 1) * (box3[4] - box3[1]), box3[2] + rnd(i + 90) * (box3[5] - box3[2])); m.quaternion.copy(cam.quaternion); m.material.opacity = 0.25 + 0.35 * Math.sin(t * 1.5 + i * 2) ** 2; }); return g; }
function heart(c, x, y, s, col) { c.fillStyle = col; c.beginPath(); c.moveTo(x, y + s * 0.35); c.bezierCurveTo(x, y, x - s * 0.5, y - s * 0.1, x - s * 0.5, y + s * 0.3);
  c.bezierCurveTo(x - s * 0.5, y + s * 0.6, x, y + s * 0.8, x, y + s); c.bezierCurveTo(x, y + s * 0.8, x + s * 0.5, y + s * 0.6, x + s * 0.5, y + s * 0.3); c.bezierCurveTo(x + s * 0.5, y - s * 0.1, x, y, x, y + s * 0.35); c.fill(); }
function phoneIn(b, side = 1, scr = 0x7ab8ff) { const p = new THREE.Group(); b.hands[side].add(p); p.position.set(0, -0.075, 0.055); p.rotation.x = -0.65; // screen faces the owner when the forearm is raised
  p.add(new THREE.Mesh(geo('ph', () => new THREE.BoxGeometry(0.085, 0.17, 0.014)), toon(0x15151a))); const s = new THREE.Mesh(geo('phs', () => new THREE.PlaneGeometry(0.072, 0.15)), flat(scr)); s.position.z = 0.0075; p.add(s); const cm = new THREE.Mesh(geo('phc', () => new THREE.CircleGeometry(0.012, 12)), flat(0x8a8a9a)); cm.rotation.y = Math.PI; cm.position.set(0.022, 0.06, -0.0075); p.add(cm); p.scr = s; return p; }
function hood(b, c) { } // use bean(color, { hoodUp: true })
function glasses(b, col = 0x1b1b22) { const g = new THREE.Group();
  for (const sx of [-1, 1]) { const r = new THREE.Mesh(geo('gls', () => new THREE.TorusGeometry(0.083, 0.0095, 10, 32)), flat(col)); r.position.set(...headP(sx * 0.385, -0.004, 0.032)); r.lookAt(...headP(sx * 0.385, -0.004, 0.4)); g.add(r); const a = new THREE.Mesh(geo('gla', () => new THREE.CapsuleGeometry(0.008, 0.16, 4, 6)), flat(col)); { const h = new THREE.Group(); h.position.set(sx * 0.218, 0.006, 0.105); h.lookAt(sx * 0.272, 0.006, -0.02); a.rotation.x = Math.PI / 2; h.add(a); g.add(h); } }
  const br = new THREE.Mesh(geo('glb', () => new THREE.CapsuleGeometry(0.009, 0.02, 4, 8)), flat(col)); br.rotation.z = Math.PI / 2; br.position.set(0, 0.006, 0.292); g.add(br); b.skull.add(g); return g; }
function badge(b, col = 0xffffff) { const m = new THREE.Mesh(new THREE.PlaneGeometry(0.07, 0.09), flat(col)); m.position.set(0.09, 0.98, 0.142); m.rotation.y = 0.4; b.torso.add(m); return m; }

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
let shReady = 0; const STAGEW = new Set(); // first frame: every painted mesh casts and receives real shadows. Opt out with mesh.userData.noShadow = true
const SHOOTINIT = () => { shReady = 1; key.shadow.radius = 4; key.shadow.normalBias = 0.03; scene.traverse(o => { if (o.isMesh && o.material?.isMeshToonMaterial && !o.userData.noShadow) { o.receiveShadow = true; o.castShadow = !o.material.transparent; } }); };
const SHOOT = (t, S, L, look = {}) => {
  if (!shReady) SHOOTINIT();
  const Q = window.SHOTS; let i = Q.findIndex(s => t < s.start + s.dur); if (i < 0) i = Q.length - 1; if (i < 0) i = 0; const s = Q[i], a = t - s.start, z = s.start + s.dur - t, set = S[s.shot].set, P0 = i && S[Q[i - 1].shot].set !== set, N0 = Q[i + 1] && S[Q[i + 1].shot].set !== set, D = 0.12;
  const w = (P0 && a < D && a >= 0 ? (1 - a / D) ** 2 : 0) + (N0 && z < D * 0.8 ? (1 - z / (D * 0.8)) ** 2 : 0), o = { aperture: 0.7, ...look, ...(S[s.shot].look || {}) };
  if (o.insert) { o.aperture = Math.min(o.aperture, 0.45); o.air = 0; } SHAFTS.forEach(m => { m.visible = !o.insert; });
  // film16: a person whose chest is closer than look.near (default 1.15 m) to the lens becomes a giant blurred blob — hide them for this frame only (LESSONS film9/12/15)
  const hid = [], cp = camera.position, wp = new THREE.Vector3(); for (const b of BEANS) { if (!b.g.visible) continue; let v = true; for (let p_ = b.g.parent; p_; p_ = p_.parent) if (!p_.visible) { v = false; break; } if (!v) continue; b.torso.getWorldPosition(wp); wp.y += 1.0 * b.g.scale.y; if (wp.distanceTo(cp) < (o.near ?? 1.15)) { b.g.visible = false; hid.push(b); } }
  // film22: LESSONS film19-21 — people in an offset sub-stage were placed at world x three films in a row. Warn (once per shot + person) when a visible person is farther than look.warn (default 25 m) from the lens.
  for (const b of BEANS) { if (!b.g.visible) continue; let v = true; for (let p_ = b.g.parent; p_; p_ = p_.parent) if (!p_.visible) { v = false; break; } if (!v) continue; b.torso.getWorldPosition(wp); const dd = wp.distanceTo(cp), kk = s.shot + '/' + b.id; if (dd > (o.warn ?? 25) && !STAGEW.has(kk)) { STAGEW.add(kk); console.warn(`STAGE: person ${b.id} is ${dd.toFixed(1)} m from the camera in '${s.shot}' (local vs world coordinates?) at`, wp.x.toFixed(1), wp.y.toFixed(1), wp.z.toFixed(1)); } }
  camClear(s.shot, o);
  AIR(t, L, o.air ?? 1); PIPE.render(scene, camera, { t, cut: s.shot, focus: camera.position.distanceTo(new THREE.Vector3(...L)), whip: w * 0.16 * (i % 2 ? 1 : -1), ...o });
  hid.forEach(b => { b.g.visible = true; });
};
// pop-in that overshoots and settles. k = progress 0..1 (as before) -> back/elastic feel
const popIn = (m, k, base = 1) => { m.visible = k > 0; m.scale.setScalar(Math.max(0.001, base * (k >= 1 ? 1 : E('elastic.out(1, 0.55)', k * 0.92)))); };

// ---------- planets, atmospheres and flames (added in film15) ----------
// mkPlanet(parent, r, { base, dark, light, seed, ice }) -> group with .body (painted, toon-lit) and .atmo (fresnel rim glow). Atmosphere colour/strength: g.atmo.material.uniforms.col/.k
function planetTex(o) { const T = canvasTex(2048, 1024), c = T.x, s = o.seed ?? 1, base = new THREE.Color(o.base ?? 0xc8643a), dk = new THREE.Color(o.dark ?? 0x7a2e1c), lt = new THREE.Color(o.light ?? 0xe8a070), css = col => `rgb(${col.r * 255 | 0},${col.g * 255 | 0},${col.b * 255 | 0})`;
  c.fillStyle = css(base); c.fillRect(0, 0, 2048, 1024);
  for (let i = 0; i < 90; i++) { const x = rnd(i * 3 + s) * 2048, y = 150 + rnd(i * 5 + s) * 724, rx = 60 + rnd(i + s * 7) * 260, ry = 20 + rnd(i * 9 + s) * 90; c.globalAlpha = 0.12 + 0.25 * rnd(i + 40); c.fillStyle = css(i % 3 ? dk : lt); c.beginPath(); c.ellipse(x, y, rx, ry, (rnd(i + 2) - 0.5) * 0.8, 0, 7); c.fill(); }
  for (let i = 0; i < 160; i++) { const x = rnd(i * 11 + s) * 2048, y = 100 + rnd(i * 13 + s) * 824, r = 4 + rnd(i * 17 + s) ** 2.4 * 60; c.globalAlpha = 0.35; c.fillStyle = css(dk); c.beginPath(); c.arc(x, y, r, 0, 7); c.fill(); c.globalAlpha = 0.3; c.fillStyle = css(lt); c.beginPath(); c.arc(x - r * 0.18, y - r * 0.18, r * 0.78, 0, 7); c.fill(); }
  c.globalAlpha = 0.55; c.fillStyle = css(dk); for (let k = 0; k < 3; k++) { c.beginPath(); c.ellipse(1024 + k * 120, 470 + k * 18, 520 - k * 90, 14 + k * 4, 0.04, 0, 7); c.fill(); } // one long canyon
  if (o.ice !== false) { c.globalAlpha = 0.9; c.fillStyle = '#f4eee8'; c.fillRect(0, 0, 2048, 46); c.fillRect(0, 990, 2048, 34); for (let i = 0; i < 40; i++) { c.beginPath(); c.arc(rnd(i + s) * 2048, 46, 20 + rnd(i * 2) * 40, 0, 7); c.fill(); } }
  c.globalAlpha = 1; T.t.needsUpdate = true; return T; }
function mkPlanet(parent, r, o = {}) { const g = new THREE.Group(); parent.add(g); const T = planetTex(o);
  const body = new THREE.Mesh(new THREE.SphereGeometry(r, 96, 64), toon(0xffffff, { map: T.t })); body.userData.noShadow = true; g.add(body); g.body = body;
  const am = new THREE.ShaderMaterial({ uniforms: { col: { value: new THREE.Color(o.atmo ?? 0xff9a6a) }, k: { value: o.glow ?? 1.0 } }, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.BackSide, toneMapped: false,
    vertexShader: 'varying vec3 vN; varying vec3 vV; void main(){ vec4 mv = modelViewMatrix * vec4(position,1.0); vN = normalize(normalMatrix * normal); vV = normalize(-mv.xyz); gl_Position = projectionMatrix * mv; }',
    fragmentShader: 'uniform vec3 col; uniform float k; varying vec3 vN; varying vec3 vV; void main(){ float f = 1.0 - abs(dot(vN, vV)); float a = pow(f, 2.2) * smoothstep(1.0, 0.86, f) * k; gl_FragColor = vec4(col * a, a); }' });
  const atmo = new THREE.Mesh(new THREE.SphereGeometry(r * 1.045, 96, 64), am); atmo.userData.noShadow = true; g.add(atmo); g.atmo = atmo; return g; }
// mkFlames(parent, n, col): additive flame/plasma puffs along -y of the group. g.upd(t, power 0..1, length m, spread). Pure function of t, so frames render in any order.
const FLAMETEX = (() => { const T = canvasTex(128, 128), c = T.x, gr = c.createRadialGradient(64, 64, 0, 64, 64, 64); gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.35, 'rgba(255,255,255,0.55)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = gr; c.fillRect(0, 0, 128, 128); T.t.needsUpdate = true; return T.t; })();
function mkFlames(parent, n = 40, col = 0xff8a3a, hot = 0xfff0c0) { const g = new THREE.Group(); parent.add(g); const A = new THREE.Color(hot), B = new THREE.Color(col), D = new THREE.Color(0x401008);
  for (let i = 0; i < n; i++) { const m = new THREE.Sprite(new THREE.SpriteMaterial({ map: FLAMETEX, color: 0xffffff, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false })); m.userData.noShadow = true; g.add(m); }
  g.upd = (t, pw = 1, len = 2, spread = 0.25, size = 0.5) => { g.visible = pw > 0.01; g.children.forEach((m, i) => { const life = (t * (1.6 + rnd(i) * 1.2) + rnd(i + 9)) % 1, a = rnd(i + 3) * 6.283, r = spread * life * (0.4 + rnd(i + 5));
      m.position.set(Math.cos(a) * r + 0.03 * Math.sin(t * 40 + i), -life * len * (0.7 + 0.3 * pw), Math.sin(a) * r); m.scale.setScalar(size * (0.35 + life * 1.1) * (0.6 + 0.4 * pw));
      const c = life < 0.25 ? A.clone().lerp(B, life / 0.25) : B.clone().lerp(D, (life - 0.25) / 0.75); m.material.color.copy(c).multiplyScalar(2.2 * pw); m.material.opacity = (1 - life) * pw; }); }; return g; }

// ---------- CRT screens and snow (added in film16) ----------
// mkCRT(parent, w, h, W, H, { curve, tint }) -> mesh with .draw(key, (c, W, H) => {...}): redraws only when key changes, then adds scanlines, a phosphor vignette and a glass glare by itself.
// The screen is a light source (glows in the pipeline); .flick = 0..1 adds a rolling bar + brightness flicker (call m.upd(t) each frame).
function mkCRT(parent, w, h, W = 640, H = 480, o = {}) { const T = canvasTex(W, H), seg = 24, cv = o.curve ?? 0.06; const g2 = new THREE.PlaneGeometry(w, h, seg, seg), a = g2.attributes.position; for (let i = 0; i < a.count; i++) { const x = a.getX(i) / (w / 2), y = a.getY(i) / (h / 2); a.setZ(i, cv * Math.min(w, h) * (1 - 0.5 * (x * x + y * y))); } g2.computeVertexNormals();
  const mat = new THREE.MeshBasicMaterial({ map: T.t, toneMapped: false, color: new THREE.Color(1, 1, 1) }); const m = new THREE.Mesh(g2, mat); parent.add(m); m.T = T; m.k = ''; m.flick = 0; m.bright = o.bright ?? 1.25;
  m.draw = (key, fn) => { if (key === m.k) return; m.k = key; const c = T.x; c.save(); fn(c, W, H); c.restore();
    c.globalAlpha = 0.22; c.fillStyle = '#000'; for (let y = 0; y < H; y += 4) c.fillRect(0, y, W, 2); c.globalAlpha = 1;
    const v = c.createRadialGradient(W / 2, H / 2, Math.min(W, H) * 0.35, W / 2, H / 2, Math.max(W, H) * 0.72); v.addColorStop(0, 'rgba(0,0,0,0)'); v.addColorStop(1, 'rgba(0,0,0,0.6)'); c.fillStyle = v; c.fillRect(0, 0, W, H);
    const gl = c.createLinearGradient(0, 0, W * 0.6, H * 0.6); gl.addColorStop(0, 'rgba(255,255,255,0.10)'); gl.addColorStop(0.35, 'rgba(255,255,255,0.02)'); gl.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = gl; c.fillRect(0, 0, W, H); T.t.needsUpdate = true; };
  m.upd = t => { const f = m.flick; mat.color.setScalar(m.bright * (1 - f * (0.25 + 0.25 * Math.sin(t * 53)) - 0.03 * Math.sin(t * 120))); mat.map.offset.y = f > 0.5 ? (Math.sin(t * 31) > 0.7 ? 0.01 * Math.sin(t * 90) : 0) : 0; }; return m; }
// a CRT terminal box (case + recessed curved screen + keyboard). Returns group with .scr (the mkCRT) — screen faces +z.
function mkTerminal(parent, col = 0xd8d0bc, sw = 0.42, sh = 0.32, kb = true) { const g = new THREE.Group(); parent.add(g); const d = sw * 1.05;
  box(sw * 1.32, sh * 1.38, d, col, 1.03, g).position.set(0, sh * 0.69, -d / 2); box(sw * 1.1, sh * 1.12, d * 0.5, darker(col, 0.85), 1.03, g).position.set(0, sh * 0.69, -d - d * 0.2);
  const bez = box(sw * 1.12, sh * 1.14, 0.02, 0x2a2a30, 1.02, g); bez.position.set(0, sh * 0.72, 0.005); const scr = mkCRT(g, sw, sh, 640, 480); scr.position.set(0, sh * 0.72, 0.017); g.scr = scr;
  if (kb) { const k = box(sw * 1.25, 0.04, sw * 0.42, col, 1.04, g); k.position.set(0, 0.02, sw * 0.42); k.rotation.x = 0.06; for (let r = 0; r < 4; r++) for (let q = 0; q < 12; q++) { const ky = box(sw * 0.075, 0.016, sw * 0.07, r === 3 && q > 3 && q < 8 ? 0x8a8478 : 0xb8b0a0, 1.06, g); ky.position.set((q - 5.5) * sw * 0.095, 0.05 - r * 0.004, sw * 0.28 + r * sw * 0.085); if (r === 3 && q > 3 && q < 8) { ky.visible = q === 4; ky.scale.x = 4.2; ky.position.x = 0; } } }
  return g; }
// mkSnow(parent, n, [x0,y0,z0,x1,y1,z1]) -> Points; .upd(t) moves every flake as a pure function of t (sway + fall, wraps in the box)
function mkSnow(parent, n, b3, size = 0.035, col = 0xffffff) { const pos = new Float32Array(n * 3), gq = new THREE.BufferGeometry(); gq.setAttribute('position', new THREE.BufferAttribute(pos, 3));
  const sT = (() => { const T = canvasTex(64, 64), c = T.x, gr = c.createRadialGradient(32, 32, 0, 32, 32, 32); gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.5, 'rgba(255,255,255,0.8)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = gr; c.fillRect(0, 0, 64, 64); T.t.needsUpdate = true; return T.t; })();
  const p = new THREE.Points(gq, new THREE.PointsMaterial({ size, map: sT, color: col, transparent: true, depthWrite: false, toneMapped: false, sizeAttenuation: true })); p.userData.noShadow = true; p.frustumCulled = false; parent.add(p);
  p.upd = (t, wind = 0.15) => { for (let i = 0; i < n; i++) { const sp = 0.35 + rnd(i + 3) * 0.5, H = b3[4] - b3[1], y = b3[4] - (((rnd(i + 7) * H + t * sp) % H) + H) % H, ph = t * (0.8 + rnd(i) * 0.9) + i;
      pos[i * 3] = b3[0] + (((rnd(i) * (b3[3] - b3[0]) + t * wind + 0.12 * Math.sin(ph)) % (b3[3] - b3[0])) + (b3[3] - b3[0])) % (b3[3] - b3[0]); pos[i * 3 + 1] = y; pos[i * 3 + 2] = b3[2] + rnd(i + 11) * (b3[5] - b3[2]) + 0.08 * Math.cos(ph * 0.7); } gq.attributes.position.needsUpdate = true; }; return p; }

// ---------- debris, camera-locked cards, dot world map (added in film17) ----------
// mkShards(parent, n, cols, size, { up, out, y0, floor }) -> group of inked cel chunks. g.upd(tb, power): tb = seconds since the burst (< 0 hides them).
// Pure function of tb: ballistic arcs with gravity, spin, one damped bounce on the floor (group-local y = floor), then a short slide. Burst point = the group's origin + y0.
function mkShards(parent, n = 24, cols = [0xc8ccd8, 0x8a90a0], size = 0.12, o = {}) { const g = new THREE.Group(); parent.add(g); const geos = [new THREE.TetrahedronGeometry(1), new THREE.BoxGeometry(1, 0.32, 0.7), new THREE.DodecahedronGeometry(0.75), new THREE.CylinderGeometry(0.6, 0.6, 0.25, 7, 1, false, 0, 2.4)];
  for (let i = 0; i < n; i++) { const m = inked(geos[i % geos.length], toon(cols[i % cols.length], { side: THREE.DoubleSide }), 1.09, g); m.scale.setScalar(size * (0.45 + rnd(i + 0.3) * 0.9)); m.userData.base = m.scale.x; }
  const y0 = o.y0 ?? 1.0, fl = o.floor ?? 0, G9 = 9.8;
  g.upd = (tb, pw = 1) => { g.visible = tb >= 0; if (tb < 0) return; g.children.forEach((m, i) => { const a = rnd(i * 3 + 1) * 6.283, vy = (o.up ?? 3.0) * (0.35 + rnd(i + 5)) * pw, vh = (o.out ?? 2.4) * (0.3 + rnd(i + 9)) * pw, h0 = y0 - fl + (rnd(i + 2) - 0.5) * 0.3;
      const tf = (vy + Math.sqrt(vy * vy + 2 * G9 * h0)) / G9; let y, d, sp; if (tb < tf) { y = h0 + vy * tb - G9 / 2 * tb * tb; d = vh * tb; sp = tb; } else { const t2 = tb - tf, vb = 0.28 * (G9 * tf - vy); y = Math.max(0, vb * t2 - G9 / 2 * t2 * t2); d = vh * tf + vh * 0.35 * (1 - Math.exp(-t2 * 3)) / 3; sp = tf + 0.3 * (1 - Math.exp(-t2 * 3)); }
      m.position.set(Math.cos(a) * d, fl + y + m.userData.base * 0.3, Math.sin(a) * d); m.rotation.set(sp * (4 + rnd(i) * 9), sp * (3 + rnd(i + 1) * 7), sp * (2 + rnd(i + 4) * 6)); }); }; g.visible = false; return g; }
// camCard(mesh, d, x, y, w): keep a 1-unit-wide card fixed in front of the camera: d metres out, x/y = -1..1 of the half frame, w = fraction of the frame width.
// Call AFTER the camera is placed (position + lookAt) for this frame. Fixes "floating UI cards slide out of push-in shots" (LESSONS film16).
function camCard(m, d = 1.2, x = 0, y = 0, w = 0.6) { camera.updateMatrixWorld(); const h = Math.tan(camera.fov * Math.PI / 360) * d; m.position.set(x * h * camera.aspect, y * h, -d).applyMatrix4(camera.matrixWorld); m.quaternion.copy(camera.quaternion); m.scale.setScalar(w * 2 * h * camera.aspect); m.visible = true; return m; }
// dot world map: await landDots() once, then dotMapTex(lon:[a,b], lat:[a,b], W, H, { step, col, bg }) -> { T, xy(lon, lat) -> [u, v] in 0..1 } (the canvas texture of land as round dots)
let LANDD = null;
async function landDots() { if (LANDD) return LANDD; const L = await (await fetch('/render/node_modules/world-atlas/land-110m.json')).json(), F = TOPO.feature(L, L.objects.land), c = document.createElement('canvas'); c.width = 2048; c.height = 1024; const x = c.getContext('2d'); x.fillStyle = '#fff';
  const pt = ([lo, la]) => [(lo + 180) / 360 * 2048, (90 - la) / 180 * 1024]; for (const f of F.features) { const polys = f.geometry.type === 'Polygon' ? [f.geometry.coordinates] : f.geometry.coordinates; for (const P of polys) { x.beginPath(); for (const ring of P) ring.forEach((q, i) => { const [a, b] = pt(q); i ? x.lineTo(a, b) : x.moveTo(a, b); }); x.fill('evenodd'); } }
  const D = x.getImageData(0, 0, 2048, 1024).data; LANDD = (lo, la) => D[(Math.round((90 - la) / 180 * 1023) * 2048 + Math.round((lo + 180) / 360 * 2047)) * 4] > 128; return LANDD; }
function dotMapTex(lon, lat, W, H, o = {}) { const T = canvasTex(W, H), c = T.x, st = o.step ?? 14; c.fillStyle = o.bg ?? '#050b1c'; c.fillRect(0, 0, W, H); const xy = (lo, la) => [(lo - lon[0]) / (lon[1] - lon[0]), (lat[1] - la) / (lat[1] - lat[0])];
  c.fillStyle = o.col ?? '#2a4a7a'; for (let py = st / 2; py < H; py += st) for (let px = st / 2; px < W; px += st) { const lo = lon[0] + px / W * (lon[1] - lon[0]), la = lat[1] - py / H * (lat[1] - lat[0]); if (LANDD(lo, la) && !(o.lakes && inLake(lo, la))) { c.beginPath(); c.arc(px, py, st * 0.36, 0, 7); c.fill(); } }
  T.t.needsUpdate = true; return { T, xy, base: c.getImageData(0, 0, W, H) }; }

// ---------- film18: cities that black out, power lines, trees, electric arcs, Great Lakes on dot maps ----------
// Great Lakes (lon, lat) so dotMapTex(..., { lakes: true }) leaves them as water (world-atlas land has no lakes)
const LAKES = [
  [[-92.1, 46.7], [-90, 46.6], [-87.5, 46.5], [-85, 46.5], [-84.6, 46.9], [-85, 47.8], [-86.5, 48.7], [-88.5, 48.4], [-89.6, 48.0], [-91, 47.4]],
  [[-87.8, 41.7], [-87.0, 41.7], [-86.4, 42.4], [-86.2, 43.5], [-86.5, 44.5], [-85.6, 45.2], [-85.0, 45.8], [-86.0, 45.9], [-87.0, 45.5], [-87.6, 44.6], [-87.9, 43.2], [-87.8, 42.4]],
  [[-84.6, 45.9], [-83.5, 46.1], [-81.7, 46.0], [-80.5, 45.9], [-80.0, 45.0], [-80.5, 44.5], [-81.3, 44.9], [-81.7, 44.3], [-81.7, 43.2], [-82.4, 43.0], [-82.6, 43.6], [-83.4, 43.9], [-83.3, 44.7], [-84.0, 45.3], [-84.6, 45.7]],
  [[-83.5, 41.7], [-82.5, 41.4], [-81.6, 41.5], [-80.5, 41.9], [-79.8, 42.2], [-79.0, 42.6], [-78.9, 42.9], [-79.8, 42.8], [-80.8, 42.6], [-81.9, 42.3], [-82.8, 42.0], [-83.4, 42.0]],
  [[-79.8, 43.3], [-79.2, 43.2], [-78.0, 43.35], [-76.8, 43.3], [-76.2, 43.5], [-76.3, 44.1], [-77.2, 43.9], [-78.5, 43.9], [-79.4, 43.7]]];
function inLake(lo, la) { for (const P of LAKES) { let ins = false; for (let i = 0, j = P.length - 1; i < P.length; j = i++) { const [xi, yi] = P[i], [xj, yj] = P[j]; if ((yi > la) !== (yj > la) && lo < (xj - xi) * (la - yi) / (yj - yi) + xi) ins = !ins; } if (ins) return true; } return false; }
// lit-window texture shared by every building (warm office lights, ~20% dark windows)
const WINTEX = (() => { const T = canvasTex(256, 512), c = T.x; c.fillStyle = '#000'; c.fillRect(0, 0, 256, 512);
  for (let y = 0; y < 16; y++) for (let x = 0; x < 8; x++) { if (rnd(x * 31 + y * 7 + 3) < 0.22) continue; const a = 0.55 + 0.45 * rnd(x + y * 13); c.fillStyle = `rgba(255,${(196 + 50 * rnd(x * 3 + y)) | 0},${(120 + 90 * rnd(y * 5 + x)) | 0},${a})`; c.fillRect(x * 32 + 7, y * 32 + 8, 18, 18); }
  T.t.wrapS = T.t.wrapT = THREE.RepeatWrapping; T.t.needsUpdate = true; return T.t; })();
// mkSkyline(parent, { n, x:[a,b], z:[a,b], h:[a,b], w:[a,b], col, seed, keep(x,z), list:[[x,z,w,d,h],...] }) -> group; g.upd(lit(x, z) -> 0..1, t): windows (and the red roof beacons) dim per building, so a blackout can sweep across a city as a wave
function mkSkyline(parent, o = {}) { const g = new THREE.Group(); parent.add(g); const n = o.n ?? 90, sd = o.seed ?? 1, R = (i, a, b) => a + (b - a) * rnd(i * 7.31 + sd * 13.7), items = [];
  const LS = o.list; for (let i = 0; i < (LS ? LS.length : n * 3) && (LS || items.length < n); i++) { const x = LS ? LS[i][0] : R(i, ...(o.x ?? [-40, 40])), z = LS ? LS[i][1] : R(i + 0.5, ...(o.z ?? [-80, -10])); if (o.keep && !o.keep(x, z)) continue;
    const w = LS ? LS[i][2] : R(i + 0.2, ...(o.w ?? [3, 7])), d = LS ? LS[i][3] : w * R(i + 0.9, 0.7, 1.2), h = LS ? LS[i][4] : R(i + 0.3, ...(o.h ?? [8, 40])) * (1 + 0.8 * rnd(i + 0.77) ** 6), b = new THREE.Group(); g.add(b); b.position.set(x, 0, z);
    inked(new THREE.BoxGeometry(w, h, d), toon(o.col ?? [0x2a3048, 0x323a56, 0x262c40][i % 3]), 1.012, b).position.y = h / 2;
    const mats = []; for (const [fw, rx, px, pz] of [[w, 0, 0, d / 2 + 0.03], [d, Math.PI / 2, w / 2 + 0.03, 0], [d, -Math.PI / 2, -w / 2 - 0.03, 0]]) { const T = WINTEX.clone(); T.repeat.set(fw / 9, h / 18); T.offset.set(rnd(i + rx) , rnd(i * 3 + rx)); T.needsUpdate = true; const m = new THREE.MeshBasicMaterial({ map: T, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false }); const pl = new THREE.Mesh(new THREE.PlaneGeometry(fw * 0.92, h * 0.94), m); pl.rotation.y = rx; pl.position.set(px, h / 2, pz); b.add(pl); mats.push(m); }
    if (rnd(i + 0.31) < 0.25 && h > 20) { inked(new THREE.BoxGeometry(w * 0.4, 2, d * 0.4), toon(0x1c2032), 1.03, b).position.y = h + 1; const bl = new THREE.Mesh(new THREE.SphereGeometry(0.35, 10, 8), new THREE.MeshBasicMaterial({ color: 0xff3020, toneMapped: false })); bl.position.y = h + 2.4; b.add(bl); mats.push(bl.material); bl.material.userData.beacon = 1; }
    items.push({ x, z, h, mats, ph: rnd(i + 0.11) * 6.28 }); }
  g.items = items; g.upd = (lit, t = 0) => { for (const it of items) { const k = clamp(lit(it.x, it.z)), fl = k > 0.02 && k < 0.98 ? 0.6 + 0.4 * Math.sin(t * 50 + it.ph * 9) : 1; for (const m of it.mats) { if (m.userData.beacon) m.color.setRGB(3 * k * (Math.sin(t * 3 + it.ph) > 0.2), 0.3 * k, 0.2 * k); else m.color.setScalar(1.7 * k * fl); } } };
  return g; }
// mkPylon(parent, h): a lattice steel tower with two cross-arms; .tips = 6 local attach points (3 per side) for wires
function mkPylon(parent, h = 14, col = 0x8a909c) { const g = new THREE.Group(); parent.add(g); const M = toon(col), b0 = h * 0.16, b1 = h * 0.035;
  const strut = (a, b, r = 0.07) => { const d = b.clone().sub(a), m = inked(new THREE.CylinderGeometry(r, r, d.length(), 6), M, 1.25, g); m.position.copy(a).add(b).multiplyScalar(0.5); m.quaternion.setFromUnitVectors(V3(0, 1, 0), d.normalize()); return m; };
  const P = (y, s) => [[-s, y, -s], [s, y, -s], [s, y, s], [-s, y, s]].map(q => V3(...q)); const lv = [0, 0.3, 0.55, 0.75, 1].map(f => P(h * f, lerp(b0, b1, Math.sqrt(f))));
  for (let k = 0; k < 4; k++) for (let j = 0; j < 4; j++) { strut(lv[k][j], lv[k + 1][j], 0.09); strut(lv[k][j], lv[k + 1][(j + 1) % 4], 0.04); strut(lv[k + 1][j], lv[k + 1][(j + 1) % 4], 0.04); }
  g.tips = []; for (const [y, L] of [[h * 0.72, h * 0.42], [h * 0.92, h * 0.3]]) { strut(V3(-L, y, 0), V3(L, y, 0), 0.08); strut(V3(-L, y, 0), V3(0, y + h * 0.08, 0), 0.04); strut(V3(L, y, 0), V3(0, y + h * 0.08, 0), 0.04);
    for (const s of [-1, 1]) { const ins = inked(new THREE.CylinderGeometry(0.09, 0.09, 0.9, 8), toon(0x6ab0a0), 1.15, g); ins.position.set(s * L * 0.92, y - 0.45, 0); g.tips.push(V3(s * L * 0.92, y - 0.9, 0)); } }
  return g; }
// sagging wire between two world points (parabola close to a catenary); .set(a, b, sag) rebuilds only when it changes; wireAt(a, b, sag, u) gives the point at u (0..1)
const wireAt = (a, b, sag, u) => V3(lerp(a.x, b.x, u), lerp(a.y, b.y, u) - 4 * sag * u * (1 - u), lerp(a.z, b.z, u));
function mkWire(parent, a, b, sag = 1, r = 0.035, col = 0x1c1e26) { const m = new THREE.Mesh(new THREE.BufferGeometry(), new THREE.MeshBasicMaterial({ color: col })); parent.add(m); m.k = '';
  m.set = (a2, b2, s2) => { const k = [a2.x, a2.y, a2.z, b2.x, b2.y, b2.z, s2.toFixed(3)].join(); if (k === m.k) return m; m.k = k; m.geometry.dispose(); const pts = []; for (let i = 0; i <= 28; i++) pts.push(wireAt(a2, b2, s2, i / 28)); m.geometry = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 56, r, 5); return m; };
  m.userData.noShadow = true; return m.set(a, b, sag); }
// mkTree(parent, s, seed): a cel-shaded leafy tree (trunk + inked foliage blobs); .sway(t, k) moves the crown
function mkTree(parent, s = 1, seed = 1, cols = [0x3f8a3a, 0x4f9e42, 0x2f7434]) { const g = new THREE.Group(); parent.add(g); g.scale.setScalar(s);
  const tr = inked(new THREE.CylinderGeometry(0.16, 0.26, 2.4, 8), toon(0x6a4a30), 1.06, g); tr.position.y = 1.2; const crown = new THREE.Group(); crown.position.y = 2.2; g.add(crown); g.crown = crown;
  for (let i = 0; i < 6; i++) { const r = 0.85 + 0.55 * rnd(seed * 9 + i), m = inked(new THREE.IcosahedronGeometry(r, 1), toon(cols[i % cols.length], { flatShading: true }), 1.05, crown); m.position.set((rnd(seed + i * 3) - 0.5) * 1.8, 0.6 + rnd(seed + i * 5) * 1.6, (rnd(seed + i * 7) - 0.5) * 1.4); }
  g.sway = (t, k = 1) => { crown.rotation.z = 0.03 * k * Math.sin(t * 1.3 + seed); crown.rotation.x = 0.02 * k * Math.sin(t * 1.7 + seed * 2); }; return g; }
// mkArc(parent, col): a jagged electric arc between two world points, re-jagged 30 times a second (pure function of t); .upd(t, A, B, k, wd) k = strength 0..1 (0 hides it), wd = thickness (raise it for far shots)
function mkArc(parent, col = 0xbfe4ff, n = 14) { const g = new THREE.Group(); parent.add(g); const seg = [], unit = new THREE.CylinderGeometry(1, 1, 1, 5); unit.translate(0, 0.5, 0);
  for (let i = 0; i < n * 2; i++) { const core = i < n, m = new THREE.Mesh(unit, new THREE.MeshBasicMaterial({ color: core ? 0xffffff : col, transparent: true, opacity: core ? 1 : 0.35, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false })); m.userData.noShadow = true; g.add(m); seg.push(m); }
  g.light = new THREE.PointLight(col, 0, 18, 1.4); g.add(g.light);
  g.ball = (() => { const T = canvasTex(128, 128), x = T.x, gr = x.createRadialGradient(64, 64, 0, 64, 64, 64); gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.25, 'rgba(220,240,255,0.8)'); gr.addColorStop(1, 'rgba(120,180,255,0)'); x.fillStyle = gr; x.fillRect(0, 0, 128, 128); T.t.needsUpdate = true; const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: T.t, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false, transparent: true })); s.userData.noShadow = true; g.add(s); return s; })(); // contact flash at B
  g.upd = (t, A, B, k = 1, wd = 1) => { g.visible = k > 0.01; if (!g.visible) { g.light.intensity = 0; return; } const f = Math.floor(t * 30), L = A.distanceTo(B), pts = [A.clone()];
    for (let i = 1; i < n; i++) { const u = i / n, p = A.clone().lerp(B, u), j = L * 0.13 * Math.sin(u * Math.PI); p.x += (rnd(f * 37 + i) - 0.5) * j; p.y += (rnd(f * 53 + i * 3) - 0.5) * j; p.z += (rnd(f * 71 + i * 5) - 0.5) * j; pts.push(p); } pts.push(B.clone());
    for (let i = 0; i < n; i++) for (const [m, r] of [[seg[i], 0.025], [seg[i + n], 0.09]]) { const d = pts[i + 1].clone().sub(pts[i]); m.position.copy(pts[i]); m.quaternion.setFromUnitVectors(V3(0, 1, 0), d.clone().normalize()); m.scale.set(r * wd * (0.6 + 0.6 * k), d.length(), r * wd * (0.6 + 0.6 * k)); m.material.opacity = (m === seg[i] ? 1 : 0.35) * k; }
    g.light.position.copy(A).lerp(B, 0.5); g.light.intensity = 40 * k * (0.7 + 0.3 * rnd(f)); g.ball.position.copy(B); g.ball.scale.setScalar(0.5 * wd * k * (0.8 + 0.4 * rnd(f + 9))); };
  return g; }

// ---------- craters, blown dust, 7-segment displays (added in film19) ----------
// mkCraters(parent, { size, seg, n, seed, craters: [[x, z, r, depth]], col, rim, rocks, rockAt: [[x, z, spread, n, maxSize]] }) -> one painted cratered ground (bowls darker, rims lighter, gentle rolling noise) + inked boulders.
//   g.hAt(x, z) = ground height there (stand people, landers, footpads and low cameras on it). Works for the Moon, deserts, a bomb-cratered field.
function mkCraters(parent, o = {}) {
  const g = new THREE.Group(); parent.add(g); const size = o.size ?? 200, sg = o.seg ?? 220, seed = o.seed ?? 1, list = [...(o.craters ?? [])];
  for (let i = 0; i < (o.n ?? 60); i++) list.push([(rnd(i * 3 + seed) - 0.5) * size * 0.95, (rnd(i * 7 + seed) - 0.5) * size * 0.95, 0.6 + rnd(i * 11 + seed) ** 3 * size * 0.07, 0.25 + 0.25 * rnd(i + seed)]);
  const prof = (d, r, dep) => { const u = d / r; return u < 1 ? dep * r * 0.35 * (u * u - 1) + 0.12 * r * dep * u ** 6 : 0.12 * r * dep * Math.exp(-(((u - 1) / 0.4) ** 2)); };
  const hAt = (x, z) => { let h = 0.35 * Math.sin(x * 0.045 + seed) * Math.cos(z * 0.06 + seed * 2) + 0.12 * Math.sin(x * 0.21 + z * 0.17); for (const [cx, cz, r, dep] of list) { const d = Math.hypot(x - cx, z - cz); if (d < r * 2) h += prof(d, r, dep); } return h; };
  const geo2 = new THREE.PlaneGeometry(size, size, sg, sg); geo2.rotateX(-Math.PI / 2); const P = geo2.attributes.position, col = new Float32Array(P.count * 3), base = new THREE.Color(o.col ?? 0xa8a6a2), rimC = new THREE.Color(o.rim ?? 0xd8d4cc), lowC = base.clone().multiplyScalar(0.62), c = new THREE.Color();
  for (let i = 0; i < P.count; i++) { const x = P.getX(i), z = P.getZ(i), h = hAt(x, z); P.setY(i, h); c.copy(base).lerp(h < 0 ? lowC : rimC, clamp(Math.abs(h) * 0.6)); c.multiplyScalar(0.94 + 0.12 * rnd(i * 0.37 + seed)); col.set([c.r, c.g, c.b], i * 3); }
  geo2.setAttribute('color', new THREE.BufferAttribute(col, 3)); geo2.computeVertexNormals(); const m = new THREE.Mesh(geo2, toon(0xffffff, { vertexColors: true })); g.add(m); g.ground = m;
  const rk = geo('rock', () => new THREE.IcosahedronGeometry(1, 0)), RM = toon(o.rockCol ?? 0x8e8a84); g.rocks = [];
  const rock = (x, z, s, i) => { const r = inked(rk, RM, 1.06, g); r.scale.set(s * (0.8 + 0.5 * rnd(i)), s * (0.55 + 0.4 * rnd(i + 1)), s * (0.8 + 0.5 * rnd(i + 2))); r.rotation.set(rnd(i + 3) * 3, rnd(i + 4) * 3, rnd(i + 5) * 3); r.position.set(x, hAt(x, z) + s * 0.25, z); g.rocks.push(r); return r; };
  for (let i = 0; i < (o.rocks ?? 80); i++) rock((rnd(i * 13 + seed) - 0.5) * size * 0.9, (rnd(i * 17 + seed) - 0.5) * size * 0.9, 0.08 + rnd(i * 19 + seed) ** 4 * 0.9, i * 7 + seed);
  (o.rockAt ?? []).forEach(([x, z, sp, n, mx], k) => { for (let i = 0; i < n; i++) { const a = rnd(i * 5 + k * 31) * 6.283, d = Math.sqrt(rnd(i * 9 + k * 17)) * sp; rock(x + Math.cos(a) * d, z + Math.sin(a) * d, 0.15 + rnd(i * 3 + k) ** 2 * (mx ?? 1.4), i * 11 + k * 101); } });
  g.hAt = hAt; g.list = list; return g; }
// mkBlowDust(parent, n, col): a flat sheet of dust blown outward from the group's origin (rocket landing, helicopter, explosion shock). g.upd(t, power 0..1, radius m). Pure function of t.
function mkBlowDust(parent, n = 70, col = 0xc8c4bc) { const g = new THREE.Group(); parent.add(g);
  for (let i = 0; i < n; i++) { const m = new THREE.Sprite(new THREE.SpriteMaterial({ map: FLAMETEX, color: col, transparent: true, depthWrite: false })); m.userData.noShadow = true; g.add(m); }
  g.upd = (t, pw = 1, R = 6) => { g.visible = pw > 0.01; g.children.forEach((m, i) => { const life = (t * (0.9 + rnd(i) * 0.9) + rnd(i + 9)) % 1, a = rnd(i + 3) * 6.283 + 0.3 * Math.sin(t + i), r = (0.3 + life * R) * (0.7 + 0.3 * pw);
    m.position.set(Math.cos(a) * r, 0.05 + life * 0.35 * (0.5 + rnd(i + 2)), Math.sin(a) * r); m.scale.set(0.5 + life * 2.2, (0.25 + life * 0.7) * (0.6 + 0.4 * rnd(i + 4)), 1); m.material.opacity = Math.sin(Math.PI * Math.min(1, life * 1.4)) * 0.55 * pw; }); }; return g; }
// seg7(ctx, '1202', x, y, h, col, ghost): glowing 7-segment digits (calculators, clocks, cockpit displays) with unlit segments ghosted. x = left edge, y = top. Returns the width drawn. Also draws '-', ' ' and ':'.
const SEG7 = { 0: 'abcdef', 1: 'bc', 2: 'abged', 3: 'abgcd', 4: 'fgbc', 5: 'afgcd', 6: 'afgedc', 7: 'abc', 8: 'abcdefg', 9: 'abcdfg', '-': 'g', ' ': '', '+': 'g', E: 'afged', r: 'eg', o: 'cdeg', P: 'abfge', A: 'abcefg' };
function seg7(c, txt, x, y, h, col = '#7dff6a', ghost = 'rgba(125,255,106,0.08)') { const w = h * 0.52, t = h * 0.12, sk = h * 0.09, gap = t * 0.18;
  const S = { a: [[0, 0], [1, 0]], b: [[1, 0], [1, 0.5]], c: [[1, 0.5], [1, 1]], d: [[0, 1], [1, 1]], e: [[0, 0.5], [0, 1]], f: [[0, 0], [0, 0.5]], g: [[0, 0.5], [1, 0.5]] }, X = (u, v, x0) => [x0 + u * w + (1 - v) * sk, y + v * h];
  let cx = x; for (const ch of String(txt)) { if (ch === ':') { c.fillStyle = col; for (const v of [0.3, 0.72]) { c.beginPath(); c.arc(...X(0.15, v, cx), t * 0.55, 0, 7); c.fill(); } cx += w * 0.55; continue; }
    const on = SEG7[ch] ?? ''; for (const k in S) { const [[u0, v0], [u1, v1]] = S[k], [ax, ay] = X(u0, v0, cx), [bx, by] = X(u1, v1, cx), dx = bx - ax, dy = by - ay, L = Math.hypot(dx, dy), nx = -dy / L * t / 2, ny = dx / L * t / 2, ex = dx / L * gap, ey = dy / L * gap;
      c.beginPath(); c.moveTo(ax + ex, ay + ey); c.lineTo(ax + ex * 3 + nx, ay + ey * 3 + ny); c.lineTo(bx - ex * 3 + nx, by - ey * 3 + ny); c.lineTo(bx - ex, by - ey); c.lineTo(bx - ex * 3 - nx, by - ey * 3 - ny); c.lineTo(ax + ex * 3 - nx, ay + ey * 3 - ny); c.closePath(); c.fillStyle = on.includes(k) ? col : ghost; c.fill(); }
    cx += w * 1.42; } return cx - x; }

// ---------- film20: coins (instanced, inked), coin heaps that drain, coin flights, trading-card art, camera flashes ----------
// mkCoins(parent, n, r, { col, face }) -> InstancedMesh of inked gold coins (rim + embossed ₿ face). Up to n coins drawn per frame:
//   c.put(i, x, y, z, rx, ry, rz, s)  place coin i (group-local), c.done(count) uploads the first `count`. Rims/ink follow by themselves.
//   coinHeap(i, R, H, seed) -> [x, y, z, rx, ry, rz]: coin i of a round heap (cone, radius R, height H): fill a heap by placing 0..k.
//   coinFly(u, A, B, h) -> [x, y, z]: point at u (0..1) on an arc from A to B with apex h above the higher end (gravity-like). All pure functions of time.
const COINFACE = {};
function coinFaceTex(col = '#f2c230', sym = '₿') { const k = col + sym; if (COINFACE[k]) return COINFACE[k]; const T = canvasTex(256, 256), c = T.x; c.fillStyle = col; c.fillRect(0, 0, 256, 256);
  const g = c.createRadialGradient(100, 90, 10, 128, 128, 140); g.addColorStop(0, 'rgba(255,255,230,0.55)'); g.addColorStop(1, 'rgba(120,60,0,0.25)'); c.fillStyle = g; c.fillRect(0, 0, 256, 256);
  c.strokeStyle = 'rgba(110,60,0,0.85)'; c.lineWidth = 12; c.beginPath(); c.arc(128, 128, 104, 0, 7); c.stroke(); c.lineWidth = 4; c.beginPath(); c.arc(128, 128, 88, 0, 7); c.stroke();
  c.font = '700 150px Space Grotesk, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = 'rgba(110,55,0,0.9)'; c.fillText(sym, 134, 140); c.fillStyle = '#fff2b0'; c.fillText(sym, 128, 134); T.t.needsUpdate = true; return COINFACE[k] = T; }
function mkCoins(parent, n, r = 0.05, o = {}) { const gq = new THREE.CylinderGeometry(r, r, r * 0.22, 28, 1), face = toon(0xffffff, { map: coinFaceTex(o.face ?? '#f2c230', o.sym ?? '₿').t }), side = toon(o.col ?? 0xd99a1e);
  const m = new THREE.InstancedMesh(gq, [side, face, face], n), ink = new THREE.InstancedMesh(gq, INK, n); ink.userData.noShadow = true; m.frustumCulled = ink.frustumCulled = false; const g = new THREE.Group(); g.add(m, ink); parent.add(g);
  const M4 = new THREE.Matrix4(), Q = new THREE.Quaternion(), Eu = new THREE.Euler(), P3 = new THREE.Vector3(), S3 = new THREE.Vector3(); m.count = ink.count = 0;
  g.put = (i, x, y, z, rx = 0, ry = 0, rz = 0, s = 1) => { Q.setFromEuler(Eu.set(rx, ry, rz)); M4.compose(P3.set(x, y, z), Q, S3.set(s, s, s)); m.setMatrixAt(i, M4); M4.compose(P3, Q, S3.set(s * 1.12, s * 1.5, s * 1.12)); ink.setMatrixAt(i, M4); };
  g.done = k => { m.count = ink.count = Math.min(n, Math.max(0, k)); m.instanceMatrix.needsUpdate = ink.instanceMatrix.needsUpdate = true; }; g.mesh = m; g.r = r; g.n = n; return g; }
function coinHeap(i, R, H, seed = 1) { const u = rnd(i * 1.7 + seed), a = rnd(i * 3.1 + seed * 5) * 6.2832, rr2 = R * Math.sqrt(u), y = H * Math.max(0, 1 - rr2 / R) ** 1.25 * (0.6 + 0.4 * rnd(i + seed * 9)) + 0.01;
  return [Math.cos(a) * rr2, y, Math.sin(a) * rr2, (rnd(i + 11) - 0.5) * 1.1, rnd(i + 13) * 6.28, (rnd(i + 17) - 0.5) * 1.1]; }
const coinFly = (u, A, B, h = 0.6) => { const top = Math.max(A[1], B[1]) + h, k = clamp(u); const y = k < 0.5 ? lerp(A[1], top, Math.sin(k * Math.PI)) : lerp(B[1], top, Math.sin(k * Math.PI)); return [lerp(A[0], B[0], k), y, lerp(A[2], B[2], k)]; };
// tradingCardTex(i): an invented fantasy trading card (frame colour, cost gems, painted creature, name bar, rules box) — no real card art or logos
function tradingCardTex(i) { const T = canvasTex(256, 356), c = T.x, H6 = ['#c8452a', '#2a6ad8', '#2aa05a', '#e8c048', '#6a3a9a', '#3a3a44'], fr = H6[i % 6], NM = ['EMBER WYRM', 'TIDE ORACLE', 'MOSS GIANT', 'SUN KNIGHT', 'VOID MOTH', 'IRON GOLEM', 'STORM FOX', 'GLASS OWL'];
  c.fillStyle = '#15151a'; rr(c, 0, 0, 256, 356, 18); c.fill(); c.fillStyle = fr; rr(c, 10, 10, 236, 336, 12); c.fill(); c.fillStyle = 'rgba(255,255,255,0.85)'; rr(c, 20, 20, 216, 34, 6); c.fill();
  c.font = '700 19px Space Grotesk, sans-serif'; c.fillStyle = '#15151a'; c.textBaseline = 'middle'; c.fillText(NM[i % NM.length], 28, 38); for (let k = 0; k < 1 + i % 3; k++) { c.fillStyle = H6[(i + k + 2) % 6]; c.beginPath(); c.arc(222 - k * 20, 37, 8, 0, 7); c.fill(); c.strokeStyle = '#15151a'; c.lineWidth = 2; c.stroke(); }
  const sk = c.createLinearGradient(0, 60, 0, 200); sk.addColorStop(0, H6[(i + 1) % 6]); sk.addColorStop(1, '#f4e8c8'); c.fillStyle = sk; c.fillRect(20, 62, 216, 140); c.fillStyle = 'rgba(20,10,30,0.75)'; c.beginPath(); c.ellipse(128, 150 + 8 * rnd(i), 46 + 20 * rnd(i + 1), 34, 0, 0, 7); c.fill();
  c.beginPath(); c.ellipse(128 + 30 * (rnd(i + 2) - 0.5), 110, 22, 20, 0, 0, 7); c.fill(); c.fillStyle = '#ffd84a'; c.beginPath(); c.arc(122 + 30 * (rnd(i + 2) - 0.5), 106, 4, 0, 7); c.fill(); c.strokeStyle = '#15151a'; c.lineWidth = 3; c.strokeRect(20, 62, 216, 140);
  c.fillStyle = 'rgba(255,255,255,0.88)'; rr(c, 20, 212, 216, 118, 6); c.fill(); c.fillStyle = 'rgba(20,20,30,0.45)'; for (let k = 0; k < 5; k++) c.fillRect(30, 230 + k * 18, 150 + 40 * rnd(i * 5 + k), 7); T.t.needsUpdate = true; return T; }
// flashes(parent, n): camera flash bursts (additive star sprites + a white point light). g.upd(t, rate, seed) fires them at pseudo-random moments as a pure function of t; returns 0..1 = how much is flashing (drive a screen-white pulse)
function mkFlashes(parent, pts) { const g = new THREE.Group(); parent.add(g); const T = canvasTex(128, 128), c = T.x, gr = c.createRadialGradient(64, 64, 0, 64, 64, 64); gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.15, 'rgba(230,240,255,0.9)'); gr.addColorStop(1, 'rgba(200,220,255,0)'); c.fillStyle = gr; c.fillRect(0, 0, 128, 128); c.fillStyle = 'rgba(255,255,255,0.8)'; c.fillRect(0, 62, 128, 4); c.fillRect(62, 0, 4, 128); T.t.needsUpdate = true;
  const L = new THREE.PointLight(0xe8f0ff, 0, 14, 1.4); g.add(L); const S2 = pts.map(p => { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: T.t, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false })); s.position.set(...p); g.add(s); return s; });
  g.upd = (t, rate = 3, seed = 1) => { let tot = 0, best = -1, bv = 0; S2.forEach((s, i) => { const per = 1 / rate * (0.7 + rnd(i + seed) * 0.9), ph = ((t + rnd(i * 7 + seed) * 5) % per) / per, v = ph < 0.09 ? Math.exp(-ph / 0.09 * 3) * (rnd(Math.floor((t + rnd(i * 7 + seed) * 5) / per) + i) > 0.35 ? 1 : 0) : 0; s.material.opacity = v; s.scale.setScalar(0.25 + 0.9 * v); s.visible = v > 0.01; tot += v; if (v > bv) { bv = v; best = i; } });
    if (best >= 0) { L.position.copy(S2[best].position); } L.intensity = 40 * bv; return Math.min(1, tot); }; return g; }

// ---------- fireworks, split-flap boards (added in film21) ----------
// fwPlan(a, b, rate, seed, box): a deterministic list of shells between times a and b (rate per second). Each shell: { t (launch), tb (burst), x, y, z, col, n, r }.
// The same plan exists in engine/sound.py (fwplan) so launch whistles and bursts land on the picture.
const FWCOLS = [0xffd24a, 0xff4a7a, 0x4ae8ff, 0xC6FF3D, 0xffffff, 0xb07aff, 0xff8a3a];
function fwPlan(a, b, rate, seed = 1, bx = [-12, 12, 14, 24, -30, -18]) { const out = []; for (let i = 0; a + i / rate < b; i++) { const t = a + (i + 0.6 * rnd(i * 3.1 + seed)) / rate, R = k => rnd(i * 7.7 + seed * 3.3 + k);
    out.push({ t, tb: t + 0.7 + 0.2 * R(1), x: lerp(bx[0], bx[1], R(2)), y: lerp(bx[2], bx[3], R(3)), z: lerp(bx[4], bx[5], R(4)), col: FWCOLS[Math.floor(R(5) * FWCOLS.length)], n: 70 + Math.floor(R(6) * 50), r: 4 + 3 * R(7), ring: R(8) < 0.3 }); } return out; }
// mkFireworks(parent, cap): one additive point cloud. .upd(t, plan, scale) draws rockets (rising sparks) and bursts (stars with gravity, drag, glitter and 3-step trails).
// Pure function of t (frames render in any order). Returns { flash: 0..1 brightness of the newest burst, pos, col } for a light / white pulse.
function mkFireworks(parent, cap = 9000) { const pos = new Float32Array(cap * 3), col = new Float32Array(cap * 3), gq = new THREE.BufferGeometry(); gq.setAttribute('position', new THREE.BufferAttribute(pos, 3)); gq.setAttribute('color', new THREE.BufferAttribute(col, 3));
  const T = canvasTex(64, 64), c = T.x, gr = c.createRadialGradient(32, 32, 0, 32, 32, 32); gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.25, 'rgba(255,255,255,0.85)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = gr; c.fillRect(0, 0, 64, 64); T.t.needsUpdate = true;
  const m = new THREE.Points(gq, new THREE.PointsMaterial({ size: 0.5, map: T.t, vertexColors: true, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false, sizeAttenuation: true })); m.frustumCulled = false; m.userData.noShadow = true; parent.add(m);
  const L = new THREE.PointLight(0xffffff, 0, 80, 1.2); parent.add(L); const cc = new THREE.Color(); m.light = L;
  m.upd = (t, plan, sc = 1) => { let k = 0, best = { flash: 0, pos: null, col: 0xffffff }; const put = (x, y, z, r, g, b) => { if (k >= cap) return; pos[k * 3] = x; pos[k * 3 + 1] = y; pos[k * 3 + 2] = z; col[k * 3] = r; col[k * 3 + 1] = g; col[k * 3 + 2] = b; k++; };
    for (const s of plan) { const a = t - s.t; if (a < 0 || a > (s.tb - s.t) + 3.2) continue; cc.set(s.col);
      if (t < s.tb) { const u = a / (s.tb - s.t), y = s.y * (1 - (1 - u) ** 2); for (let j = 0; j < 6; j++) { const yj = Math.max(0, y - j * 0.35), f = (1 - j / 6) * 1.6; put(s.x + 0.05 * Math.sin(a * 40 + j), yj, s.z, 1.6 * f, 1.3 * f, 0.8 * f); } continue; }
      const b = t - s.tb, fade = Math.max(0, 1 - b / 2.6) ** 1.6, fl = Math.exp(-b * 5); if (fl * 1.2 > best.flash) best = { flash: Math.min(1, fl * 1.2), pos: [s.x, s.y, s.z], col: s.col };
      for (let i = 0; i < s.n; i++) { const R = q => rnd(i * 13.1 + s.t * 7.3 + q), th = R(1) * 6.283, ph = s.ring ? Math.PI / 2 + (R(2) - 0.5) * 0.15 : Math.acos(2 * R(2) - 1), v = s.r * (0.75 + 0.25 * R(3)) * sc, dx = Math.sin(ph) * Math.cos(th), dy = Math.cos(ph), dz = Math.sin(ph) * Math.sin(th);
        const tw = R(4) < 0.35 ? (Math.sin(t * 40 + i) > 0 ? 1.4 : 0.3) : 1;
        for (let j = 0; j < 3; j++) { const bj = Math.max(0, b - j * 0.06), d = (1 - Math.exp(-bj * 1.6)) / 1.6 * v, gy = -0.5 * 3.2 * bj * bj * sc, w = fade * (1 - j * 0.33) * tw * (j ? 0.7 : 1.5) * (1 + 2.5 * fl);
          put(s.x + dx * d, s.y + dy * d + gy, s.z + dz * d, cc.r * w + 0.4 * fl, cc.g * w + 0.4 * fl, cc.b * w + 0.4 * fl); } } }
    for (let i = k; i < cap; i++) { pos[i * 3 + 1] = -999; } gq.attributes.position.needsUpdate = gq.attributes.color.needsUpdate = true; gq.setDrawRange(0, Math.max(1, k)); m.material.size = 0.85 * sc;
    if (best.pos) { L.position.set(...best.pos); L.color.set(best.col); L.intensity = 220 * best.flash * sc; } else L.intensity = 0; return best; };
  return m; }
// split-flap (airport/train) board. flapDraw paints one board onto a 2D canvas: cur/prev strings, k = flip progress 0..1 (top half of the old card falls over the new one).
// mkFlap(parent, w, h, n, o) -> board mesh; .show(cur, prev, k, col) redraws only when the quantized state changes. Use per-cell delays for a cascade: pass k as a function (i) => 0..1.
function flapDraw(c, W, H, n, cur, prev, kf, o = {}) { const pad = Math.min(W * 0.03, H * 0.08), gap = Math.min(W * 0.012, H * 0.06), cw = (W - 2 * pad - gap * (n - 1)) / n, ch = H - 2 * pad, fg = o.fg ?? '#f5f5f7';
  c.fillStyle = o.bg ?? '#101014'; c.fillRect(0, 0, W, H);
  for (let i = 0; i < n; i++) { const x = pad + i * (cw + gap), y = pad, a = (cur[i] ?? ' '), b = (prev[i] ?? ' '), k = typeof kf === 'function' ? clamp(kf(i)) : clamp(kf), col = (o.cols && o.cols[i]) || fg;
    const card = (ch_, part, sy = 1) => { c.save(); const top = part === 'top'; c.beginPath(); if (top) c.rect(x, y + ch / 2 - ch / 2 * sy, cw, ch / 2 * sy); else c.rect(x, y + ch / 2, cw, ch / 2 * sy); c.clip();
      c.fillStyle = top ? '#24242c' : '#1c1c22'; rr(c, x, y, cw, ch, cw * 0.08); c.fill(); c.translate(x + cw / 2, y + ch / 2); c.scale(1, sy); c.font = `700 ${ch * 0.82}px Space Grotesk, sans-serif`; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = col; c.fillText(ch_, 0, ch * 0.04 / sy * (top ? 1 : 1)); c.restore(); };
    if (k >= 1 || a === b) { card(a, 'top'); card(a, 'bottom'); }
    else if (k < 0.5) { card(a, 'top'); card(b, 'bottom'); card(b, 'top', 1 - k * 2); c.fillStyle = `rgba(0,0,0,${0.5 * k * 2})`; c.fillRect(x, y + ch / 2, cw, ch / 2); }
    else { card(a, 'top'); card(b, 'bottom'); card(a, 'bottom', (k - 0.5) * 2); }
    c.fillStyle = '#050507'; c.fillRect(x, y + ch / 2 - ch * 0.012, cw, ch * 0.024); c.fillStyle = '#3a3a44'; c.fillRect(x - gap * 0.3, y + ch / 2 - ch * 0.03, gap * 0.6, ch * 0.06); c.fillRect(x + cw - gap * 0.3, y + ch / 2 - ch * 0.03, gap * 0.6, ch * 0.06); } }
function mkFlap(parent, w, h, n, o = {}) { const W = o.W ?? 1024, H = Math.round(W * h / w), T = canvasTex(W, H); const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: T.t, toneMapped: false })); m.material.color.setScalar(o.bright ?? 1.15); parent.add(m); m.k = '';
  m.show = (cur, prev, kf, o2 = {}) => { const ks = typeof kf === 'function' ? [...Array(n).keys()].map(i => Math.round(clamp(kf(i)) * 16)).join() : Math.round(clamp(kf) * 16); const key = cur + '|' + prev + '|' + ks + JSON.stringify(o2.cols ?? ''); if (key === m.k) return m; m.k = key;
    flapDraw(T.x, W, H, n, cur, prev, typeof kf === 'function' ? i => Math.round(clamp(kf(i)) * 16) / 16 : Math.round(clamp(kf) * 16) / 16, { ...o, ...o2 }); T.t.needsUpdate = true; return m; };
  return m; }
// mkConfetti(parent, n, box[x0,y0,z0,x1,y1,z1], cols, size): instanced paper pieces that flutter down. .upd(t, t0, amount 0..1): pieces start falling at t0 (pure function of t).
// Use for party confetti, falling bank notes (green cols, bigger size), paper storms.
function mkConfetti(parent, n = 300, b3 = [-4, 0, -4, 4, 6, 4], cols = [0xffd24a, 0xff4a7a, 0x4ae8ff, 0xC6FF3D, 0xffffff], size = [0.06, 0.035]) { const m = new THREE.InstancedMesh(new THREE.PlaneGeometry(size[0], size[1]), toon(0xffffff, { side: THREE.DoubleSide }), n); m.userData.noShadow = true; m.frustumCulled = false; parent.add(m);
  const cc = new THREE.Color(); for (let i = 0; i < n; i++) m.setColorAt(i, cc.set(cols[i % cols.length])); const o = new THREE.Object3D();
  m.upd = (t, t0 = 0, amt = 1) => { const H = b3[4] - b3[1]; let k = 0; for (let i = 0; i < n; i++) { if (rnd(i + 0.4) > amt) continue; const a = t - t0 - rnd(i + 2) * 1.2; if (a < 0) continue; const sp = 0.55 + rnd(i + 3) * 0.5, y = b3[4] - a * sp; if (y < b3[1]) { o.position.set(lerp(b3[0], b3[3], rnd(i + 5)), b3[1] + 0.005, lerp(b3[2], b3[5], rnd(i + 6))); o.rotation.set(-Math.PI / 2, 0, rnd(i) * 6); } else {
      const fl = a * (2 + rnd(i + 7) * 3); o.position.set(lerp(b3[0], b3[3], rnd(i + 5)) + 0.25 * Math.sin(fl + i), y, lerp(b3[2], b3[5], rnd(i + 6)) + 0.2 * Math.cos(fl * 0.8 + i)); o.rotation.set(fl * 1.3 + i, fl * 0.7, fl * 0.4 + i * 2); }
    o.scale.setScalar(1); o.updateMatrix(); m.setMatrixAt(k, o.matrix); m.setColorAt(k, cc.set(cols[i % cols.length])); k++; } m.count = k; m.instanceMatrix.needsUpdate = true; if (m.instanceColor) m.instanceColor.needsUpdate = true; }; m.count = 0; return m; }

// ---------- faceless figures, server racks, keys, code rain (added in film22) ----------
// faceless(b): an online identity nobody has seen — hides eyes, brows, nose, mouth and cheeks and paints the face as a dark void (use with bean(..., { hoodUp: true, skin: 0x15151c })).
// Optional eyes: faceless(b, 0xff3040) adds two small glowing slits that can be dimmed with b.voidEyes.material.color.
function faceless(b, eyeCol) { b.eyes.forEach(e => { e.e.parent.visible = false; e.brow.visible = false; e.ch.visible = false; }); b.nose.visible = false; b.mouth.visible = false;
  const sk = b.skull.children[0]; if (sk?.children?.[0]) sk.children[0].material = toon(0x0d0d13);
  if (eyeCol != null) { const g = new THREE.Group(); b.skull.add(g); const mat = new THREE.MeshBasicMaterial({ color: eyeCol, toneMapped: false }); mat.color.multiplyScalar(2.2); for (const sx of [-1, 1]) { const m = new THREE.Mesh(new THREE.CircleGeometry(0.03, 16), mat); m.scale.set(1.5, 0.45, 1); const p = b.headP(sx * 0.36, 0.0, 0.016), q = b.headP(sx * 0.36, 0.0, 0.3); m.position.set(...p); m.lookAt(...q); g.add(m); } b.voidEyes = { group: g, material: mat }; }
  b.faceless = true; return b; }
// mkRack(parent, h, seed): a 19-inch server rack (inked case, mesh door, rows of blinking LEDs). All racks share 4 animated LED textures — call racksUpd(t) once per frame.
// rack.led.color tints its LEDs (green/blue = fine, red = infected), rack.glow is a soft front light strip.
const RACKT = []; let RACKK = -1;
function rackTex(i) { if (!RACKT[i]) { const T = canvasTex(64, 256); T.t.magFilter = THREE.NearestFilter; RACKT[i] = T; } return RACKT[i]; }
function racksUpd(t, rate = 7) { const k = Math.floor(t * rate); if (k === RACKK) return; RACKK = k; RACKT.forEach((T, i) => { if (!T) return; const c = T.x; c.fillStyle = '#05070c'; c.fillRect(0, 0, 64, 256);
  for (let r = 0; r < 24; r++) { c.fillStyle = '#141824'; c.fillRect(3, 4 + r * 10.5, 58, 8); for (let q = 0; q < 6; q++) { const on = rnd(i * 97 + r * 13 + q * 3.1 + Math.floor((k + r * (q + 1)) / (1 + (q % 3)))) < (q < 2 ? 0.75 : 0.35); c.fillStyle = on ? (q === 5 ? '#ffd24a' : '#ffffff') : '#1e2433'; c.fillRect(8 + q * 8, 6 + r * 10.5, 4, 4); } } T.t.needsUpdate = true; }); }
function mkRack(parent, h = 2.0, seed = 0, col = 0x1c2030) { const g = new THREE.Group(); parent.add(g); const w = 0.6, d = 0.9; box(w, h, d, col, 1.02, g).position.y = h / 2;
  const T = rackTex(seed % 4), led = new THREE.MeshBasicMaterial({ map: T.t, toneMapped: false, color: new THREE.Color(0.5, 1.6, 1.2) }); const m = new THREE.Mesh(new THREE.PlaneGeometry(w * 0.82, h * 0.88), led); m.position.set(0, h / 2, d / 2 + 0.012); g.add(m);
  const top = box(w * 1.02, 0.05, d * 1.02, darker(col, 0.7), 1.02, g); top.position.y = h + 0.02; g.led = led.color; g.ledMesh = m; return g; }
// mkKey(parent, s, col): a chunky cartoon key (ring bow, shaft, two teeth), inked. Glows if col is passed as a glow material via o.glow.
function mkKey(parent, s = 1, col = 0xffc83a, o = {}) { const g = new THREE.Group(); parent.add(g); const M = o.glow ? (() => { const m = new THREE.MeshBasicMaterial({ color: col, toneMapped: false }); m.color.multiplyScalar(o.glow); return m; })() : toon(col);
  const bow = inked(new THREE.TorusGeometry(0.16, 0.055, 14, 32), M, 1.08, g); bow.position.y = 0.0; const sh = inked(new THREE.CylinderGeometry(0.04, 0.04, 0.62, 14), M, 1.1, g); sh.position.y = -0.47;
  const t1 = inked(new THREE.BoxGeometry(0.15, 0.06, 0.06), M, 1.1, g); t1.position.set(0.08, -0.68, 0); const t2 = inked(new THREE.BoxGeometry(0.1, 0.05, 0.06), M, 1.1, g); t2.position.set(0.06, -0.56, 0); const cl = inked(new THREE.CylinderGeometry(0.07, 0.07, 0.05, 16), M, 1.1, g); cl.position.y = -0.18;
  g.scale.setScalar(s); g.mat = M; return g; }
// mkCodeRain(parent, n, box, col): falling columns of glowing code glyphs (instanced planes, one shared glyph atlas). .upd(t, speed) is a pure function of t.
function mkCodeRain(parent, n = 220, b3 = [-3, 0, -3, 3, 5, 3], col = 0x5aff7a, size = 0.09) { const T = canvasTex(512, 512), c = T.x, G9 = '01{}<>=;()xzif#&*/$%ABCDEF'; c.font = '500 52px "JetBrains Mono", monospace'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = '#fff'; for (let i = 0; i < 64; i++) c.fillText(G9[i % G9.length], (i % 8) * 64 + 32, Math.floor(i / 8) * 64 + 34); T.t.needsUpdate = true;
  const geo = new THREE.PlaneGeometry(size, size); const uv = geo.attributes.uv; const m = new THREE.InstancedMesh(geo, new THREE.MeshBasicMaterial({ map: T.t, color: col, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false, side: THREE.DoubleSide }), n);
  m.material.onBeforeCompile = sh => { sh.vertexShader = sh.vertexShader.replace('#include <uv_vertex>', '#include <uv_vertex>\n#ifdef USE_MAP\n vMapUv = (uv + vec2(mod(float(gl_InstanceID) * 7.0 + floor(instanceMatrix[3][1] * 6.0), 8.0), floor(mod(float(gl_InstanceID) * 3.0 + floor(instanceMatrix[3][1] * 4.0), 8.0)))) / 8.0;\n#endif'); };
  m.userData.noShadow = true; m.frustumCulled = false; parent.add(m); const o = new THREE.Object3D(), cc = new THREE.Color();
  m.upd = (t, sp = 1, face) => { const H = b3[4] - b3[1]; for (let i = 0; i < n; i++) { const col_ = Math.floor(rnd(i + 0.5) * 24), sp_ = (0.8 + rnd(col_ + 2) * 1.4) * sp, y = b3[4] - ((((rnd(i + 3) * H + t * sp_) % H) + H) % H);
      o.position.set(lerp(b3[0], b3[3], rnd(col_ + 7)), y, lerp(b3[2], b3[5], rnd(col_ + 9))); if (face) o.quaternion.copy(face); else o.rotation.set(0, 0, 0); o.scale.setScalar(0.7 + rnd(i) * 0.6); o.updateMatrix(); m.setMatrixAt(i, o.matrix); const fade = 0.25 + 0.75 * rnd(i + Math.floor(t * 8)); m.setColorAt(i, cc.setScalar(fade)); }
    m.instanceMatrix.needsUpdate = true; if (m.instanceColor) m.instanceColor.needsUpdate = true; }; return m; }

// ---------- film23 (Kevin Mitnick): phones, a city bus, cell bars, signal rings, a direction-finding antenna, camera-clearance check ----------
// a coiled phone cord between two world-space points (rebuilt only when the ends move): mkCord(parent, col).set(A, B, sag)
function mkCord(parent, col = 0x1c1c22, r = 0.009) { const m = new THREE.Mesh(new THREE.BufferGeometry(), new THREE.MeshBasicMaterial({ color: col })); m.userData.noShadow = true; parent.add(m); m.k = '';
  m.set = (A, B, sag = 0.25, coils = 34) => { const k = [A.x, A.y, A.z, B.x, B.y, B.z].map(v => v.toFixed(3)).join() + sag; if (k === m.k) return; m.k = k; const inv = new THREE.Matrix4().copy(parent.matrixWorld).invert(), a = A.clone().applyMatrix4(inv), b = B.clone().applyMatrix4(inv), pts = [];
    const d = b.clone().sub(a), side = new THREE.Vector3(0, 1, 0).cross(d).normalize(); if (side.lengthSq() < 0.01) side.set(1, 0, 0); const up = d.clone().cross(side).normalize();
    for (let i = 0; i <= coils * 6; i++) { const u = i / (coils * 6), p = a.clone().lerp(b, u); p.y -= sag * 4 * u * (1 - u); const ph = u * coils * Math.PI * 2, rr2 = 0.018 * Math.min(1, u * 12, (1 - u) * 12); p.addScaledVector(side, Math.cos(ph) * rr2).addScaledVector(up, Math.sin(ph) * rr2); pts.push(p); }
    m.geometry.dispose(); m.geometry = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), coils * 6, r, 5, false); }; return m; }
// a handset (receiver): earpiece + mouthpiece + handle. Pivot at the middle of the handle, earpiece toward +y.
function mkHandset(parent, col = 0x26262e) { const g = new THREE.Group(); parent.add(g); box(0.045, 0.17, 0.04, col, 1.06, g); for (const s of [-1, 1]) { const c = inked(new THREE.CylinderGeometry(0.038, 0.034, 0.05, 16), toon(col), 1.06, g); c.rotation.x = Math.PI / 2; c.position.set(0, s * 0.095, 0.03); }
  g.end = new THREE.Object3D(); g.end.position.set(0, -0.11, 0.0); g.add(g.end); return g; }
// mkPayphone(parent, col): a wall payphone (housing, chrome keypad, coin slot, PHONE plate, handset in its cradle). .handset (move it freely, it is a child of the phone), .cordTo() keeps the coiled cord attached, .keys[12]
function mkPayphone(parent, col = 0x3a5a9a) { const g = new THREE.Group(); parent.add(g); box(0.3, 0.62, 0.16, col, 1.03, g).position.set(0, 0, 0.08); box(0.26, 0.2, 0.03, 0xb8bcc8, 1.04, g).position.set(0, 0.05, 0.17);
  const T = canvasTex(256, 64); T.x.fillStyle = '#e8e4d8'; T.x.fillRect(0, 0, 256, 64); T.x.font = '700 40px Space Grotesk'; T.x.textAlign = 'center'; T.x.textBaseline = 'middle'; T.x.fillStyle = '#1a2a5a'; T.x.fillText('PHONE', 128, 34); T.t.needsUpdate = true;
  const pl = new THREE.Mesh(new THREE.PlaneGeometry(0.24, 0.06), toon(0xffffff, { map: T.t })); pl.position.set(0, 0.26, 0.162); g.add(pl); g.keys = [];
  for (let r = 0; r < 4; r++) for (let q = 0; q < 3; q++) { const k = box(0.045, 0.032, 0.014, 0xe8e8ee, 1.08, g); k.position.set(-0.06 + q * 0.06, 0.11 - r * 0.045, 0.19); g.keys.push(k); }
  box(0.08, 0.012, 0.02, 0x15151a, 1.0, g).position.set(0.07, -0.12, 0.165); box(0.12, 0.06, 0.06, darker(col, 0.8), 1.04, g).position.set(0, -0.24, 0.19);
  const cr = box(0.05, 0.26, 0.05, darker(col, 0.7), 1.05, g); cr.position.set(-0.19, 0.02, 0.12); g.handset = mkHandset(g, 0x1c1c22); g.handset.position.set(-0.19, 0.02, 0.19); g.home = g.handset.position.clone();
  g.cord = mkCord(parent); g.cordTo = (sag = 0.2) => { g.updateWorldMatrix(true, true); const A = new THREE.Vector3(-0.19, -0.13, 0.13).applyMatrix4(g.matrixWorld), B = new THREE.Vector3(); g.handset.end.getWorldPosition(B); g.cord.set(A, B, sag); }; return g; }
// mkDeskPhone(parent, col): an 80s push-button desk phone. Same .handset / .cordTo() / .keys as the payphone.
function mkDeskPhone(parent, col = 0xd8ccb0) { const g = new THREE.Group(); parent.add(g); const b = inked(new THREE.CylinderGeometry(0.1, 0.13, 0.08, 4, 1), toon(col), 1.04, g); b.rotation.y = Math.PI / 4; b.scale.set(1.2, 1, 1); b.position.y = 0.04; g.keys = [];
  for (let r = 0; r < 4; r++) for (let q = 0; q < 3; q++) { const k = box(0.026, 0.012, 0.022, 0xf4f0e6, 1.08, g); k.position.set(-0.035 + q * 0.035, 0.085, 0.06 - r * 0.03 + 0.02); g.keys.push(k); }
  g.handset = mkHandset(g, col); g.handset.rotation.set(-Math.PI / 2, 0, Math.PI / 2); g.handset.position.set(0, 0.115, -0.07); g.home = g.handset.position.clone(); g.homeR = g.handset.rotation.clone();
  g.cord = mkCord(parent, darker(col, 0.8)); g.cordTo = (sag = 0.12) => { g.updateWorldMatrix(true, true); const A = new THREE.Vector3(-0.14, 0.03, 0.0).applyMatrix4(g.matrixWorld), B = new THREE.Vector3(); g.handset.end.getWorldPosition(B); g.cord.set(A, B, sag); }; return g; }
// mkBus(parent, col, sign): a 1970s city bus along +x (front at +x). .wheels (spin with .roll(metres)), .door (slide 0..1 with .open(k)), .sign
function mkBus(parent, col = 0xf2c230, sign = 'LINE 5') { const g = new THREE.Group(); parent.add(g); const L = 9.0, Hh = 2.6, Wd = 2.4;
  box(L, Hh - 0.5, Wd, col, 1.01, g).position.set(0, 0.55 + (Hh - 0.5) / 2, 0); box(L * 0.98, 0.18, Wd * 0.96, 0xeeeee6, 1.01, g).position.set(0, Hh + 0.1, 0); box(L, 0.22, Wd + 0.02, 0x2a2a30, 1.01, g).position.set(0, 0.62, 0);
  const T = canvasTex(1024, 128), c = T.x; c.fillStyle = '#1a2230'; c.fillRect(0, 0, 1024, 128); for (let i = 0; i < 9; i++) { const gr = c.createLinearGradient(0, 0, 0, 128); gr.addColorStop(0, '#9ac8e8'); gr.addColorStop(1, '#3a6a8a'); c.fillStyle = gr; c.fillRect(14 + i * 112, 10, 96, 108); c.fillStyle = 'rgba(255,255,255,0.35)'; c.beginPath(); c.moveTo(24 + i * 112, 14); c.lineTo(60 + i * 112, 14); c.lineTo(30 + i * 112, 112); c.lineTo(20 + i * 112, 112); c.fill(); } T.t.needsUpdate = true;
  for (const s of [-1, 1]) { const w = new THREE.Mesh(new THREE.PlaneGeometry(L * 0.9, 0.85), texMat(T)); w.position.set(-0.2, 2.0, s * (Wd / 2 + 0.012)); w.rotation.y = s > 0 ? 0 : Math.PI; g.add(w); const st = new THREE.Mesh(new THREE.PlaneGeometry(L, 0.12), flat(0xc8402e)); st.position.set(0, 1.3, s * (Wd / 2 + 0.012)); st.rotation.y = w.rotation.y; g.add(st); }
  const ws = new THREE.Mesh(new THREE.PlaneGeometry(Wd * 0.86, 1.1), texMat(T, { color: 0xbbccdd })); ws.position.set(L / 2 + 0.012, 1.95, 0); ws.rotation.y = Math.PI / 2; g.add(ws);
  const S = canvasTex(512, 96); S.x.fillStyle = '#0c0c10'; S.x.fillRect(0, 0, 512, 96); S.x.font = '700 64px "JetBrains Mono"'; S.x.textAlign = 'center'; S.x.textBaseline = 'middle'; S.x.fillStyle = '#ffb02e'; S.x.fillText(sign, 256, 50); S.t.needsUpdate = true;
  g.sign = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 0.3), texMat(S)); g.sign.position.set(L / 2 + 0.014, 2.72, 0); g.sign.rotation.y = Math.PI / 2; g.add(g.sign);
  for (const s of [-1, 1]) { const hl = new THREE.Mesh(new THREE.CircleGeometry(0.16, 16), flat(0xfff2c8)); hl.material.color.multiplyScalar(1.6); hl.position.set(L / 2 + 0.013, 0.95, s * 0.85); hl.rotation.y = Math.PI / 2; g.add(hl); }
  g.wheels = []; for (const x of [-L * 0.32, L * 0.33]) for (const s of [-1, 1]) { const w = new THREE.Group(); w.position.set(x, 0.5, s * (Wd / 2 - 0.15)); g.add(w); const ty = inked(new THREE.CylinderGeometry(0.5, 0.5, 0.32, 22), toon(0x1c1c20), 1.04, w); ty.rotation.x = Math.PI / 2; const hub = new THREE.Mesh(new THREE.CircleGeometry(0.24, 10), toon(0xb8bcc8)); hub.position.z = s * 0.165; hub.rotation.y = s > 0 ? 0 : Math.PI; w.add(hub); g.wheels.push(w); }
  g.door = box(0.9, 1.7, 0.04, darker(col, 0.85), 1.02, g); g.door.position.set(L / 2 - 1.0, 1.5, Wd / 2 + 0.03); g.roll = m => g.wheels.forEach(w => { w.rotation.z = -m / 0.5; }); g.open = k => { g.door.position.x = L / 2 - 1.0 - 0.95 * k; }; g.len = L; return g; }
// mkBars(parent, w, h, n, col): a wall of steel bars (cell front / cell door). Returns the group; .door is the swinging part (last 1/3 of the bars) with its hinge at its left edge.
function mkBars(parent, w = 3, h = 2.6, n = 13, col = 0x5a606c) { const g = new THREE.Group(); parent.add(g); const M = toon(col), nd = Math.round(n / 3); g.door = new THREE.Group(); g.door.position.set(w / 2 - w * nd / n, 0, 0); g.add(g.door);
  for (let i = 0; i < n; i++) { const x = -w / 2 + (i + 0.5) * w / n, par = i >= n - nd ? g.door : g, b = inked(new THREE.CylinderGeometry(0.022, 0.022, h, 10), M, 1.18, par); b.position.set(par === g ? x : x - g.door.position.x, h / 2, 0); }
  for (const y of [0.06, h * 0.45, h - 0.06]) { const a = inked(new THREE.BoxGeometry(w * (n - nd) / n, 0.05, 0.06), M, 1.06, g); a.position.set(-w / 2 + w * (n - nd) / n / 2, y, 0); const d = inked(new THREE.BoxGeometry(w * nd / n, 0.05, 0.06), M, 1.06, g.door); d.position.set(w * nd / n / 2, y, 0); }
  const lk = box(0.12, 0.18, 0.1, 0x3a3e48, 1.05, g.door); lk.position.set(w * nd / n - 0.12, h * 0.45, 0.04); return g; }
// mkRings(parent, col, n): expanding rings that face the camera (a whistle, a radio signal, a scanner ping). Pure function of time: .upd(t, rate, maxR, life, k) — rate rings/s, k = strength 0..1
function mkRings(parent, col = 0x7ae8ff, n = 6) { const g = new THREE.Group(); parent.add(g); g.list = []; for (let i = 0; i < n; i++) { const m = new THREE.Mesh(new THREE.RingGeometry(0.9, 1.0, 48), new THREE.MeshBasicMaterial({ color: col, transparent: true, opacity: 0, toneMapped: false, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.DoubleSide })); m.material.color.multiplyScalar(1.8); m.userData.noShadow = true; g.add(m); g.list.push(m); }
  g.upd = (t, rate = 2, maxR = 1, life = 1.2, k = 1) => { g.list.forEach((m, i) => { const ph = t * rate - i, age = (((ph % n) + n) % n) / rate; const on = age < life && t * rate >= i; m.visible = on && k > 0; if (!m.visible) return; const u = age / life; m.scale.setScalar(Math.max(0.001, maxR * (0.15 + 0.85 * u))); m.material.opacity = k * 0.55 * (1 - u) * Math.min(1, u * 8); }); if (camera) g.quaternion.copy(camera.quaternion); }; return g; }
// mkYagi(parent): a hand-held direction-finding antenna (boom + elements + handle + a small signal-meter box with a needle, .needle.rotation.z)
function mkYagi(parent, col = 0xc8ccd8) { const g = new THREE.Group(); parent.add(g); const bm = inked(new THREE.CylinderGeometry(0.012, 0.012, 0.8, 8), toon(col), 1.2, g); bm.rotation.x = Math.PI / 2; bm.position.z = 0.3;
  [0.0, 0.18, 0.34, 0.5, 0.66].forEach((z, i) => { const e = inked(new THREE.CylinderGeometry(0.007, 0.007, 0.42 - i * 0.04, 6), toon(col), 1.25, g); e.rotation.z = Math.PI / 2; e.position.z = z; });
  box(0.04, 0.16, 0.04, 0x24242c, 1.06, g).position.set(0, -0.08, -0.02); const mt = box(0.12, 0.08, 0.05, 0x2a2a32, 1.05, g); mt.position.set(0, 0.06, -0.05); const fc = new THREE.Mesh(new THREE.PlaneGeometry(0.09, 0.055), flat(0xf2ead0)); fc.position.set(0, 0.06, -0.077); fc.rotation.y = Math.PI; g.add(fc);
  g.needle = new THREE.Mesh(new THREE.PlaneGeometry(0.004, 0.045), flat(0xd0202a)); g.needle.geometry.translate(0, 0.022, 0); g.needle.position.set(0, 0.04, -0.079); g.needle.rotation.y = Math.PI; g.add(g.needle); return g; }

// film23 engine: LESSONS film22 — "a camera exactly on a wall plane renders black; keep cameras >= 0.2 m inside the walls". When window.CAMCHECK is set (build.py stills), SHOOT casts 14 short rays around the lens
// and warns (once per shot) when a painted surface is closer than look.clear (default 0.12 m), or when the camera sits inside a closed box (rays hit back faces).
const CAMRC = new THREE.Raycaster(), CAMW = new Set(), CAMDIRS = [[1, 0, 0], [-1, 0, 0], [0, 1, 0], [0, -1, 0], [0, 0, 1], [0, 0, -1], [1, 1, 1], [-1, 1, 1], [1, -1, 1], [-1, -1, 1], [1, 1, -1], [-1, 1, -1], [1, -1, -1], [-1, -1, -1]].map(v => new THREE.Vector3(...v).normalize());
function camClear(shot, look = {}) { if (!window.CAMCHECK || CAMW.has(shot)) return; const lim = look.clear ?? 0.12, objs = []; scene.traverse(o => { if (o.isMesh && o.visible && o.material && (o.material.isMeshToonMaterial) ) { let v = true; for (let p_ = o.parent; p_; p_ = p_.parent) if (!p_.visible) { v = false; break; } if (v) objs.push(o); } });
  let near = 9, inside = null; CAMRC.far = 0.6; for (const d of CAMDIRS) { CAMRC.set(camera.position, d); const h = CAMRC.intersectObjects(objs, false)[0]; if (h && h.distance < near) near = h.distance; }
  const lp_ = new THREE.Vector3(); for (const o of objs) { const gt = o.geometry.type; if (!/Box|Cylinder|Sphere/.test(gt)) continue; if (!o.geometry.boundingBox) o.geometry.computeBoundingBox(); lp_.copy(camera.position); o.worldToLocal(lp_); if (o.geometry.boundingBox.containsPoint(lp_)) { inside = o; break; } }
  for (const o of objs) { if (inside || o.geometry.type !== 'PlaneGeometry' || o.material.side !== THREE.FrontSide) continue; const pr = o.geometry.parameters; if (pr.width < 1.5 || pr.height < 1.5) continue; lp_.copy(camera.position); o.worldToLocal(lp_); if (lp_.z < 0 && lp_.z > -0.6 && Math.abs(lp_.x) < pr.width / 2 && Math.abs(lp_.y) < pr.height / 2) inside = { geometry: { type: 'wall (behind it)' } }; }
  if (near < lim || inside) { CAMW.add(shot); console.warn(`CAMERA: '${shot}' lens is ${near.toFixed(2)} m from a surface${inside ? ' and INSIDE a ' + inside.geometry.type : ''} at`, camera.position.toArray().map(v => v.toFixed(2)).join(', ')); } }

// ---------- film24 (the CrowdStrike outage): shared animated screen states + walls of monitors ----------
// scrState(name, draw(c, W, H, t), rate, W, H) registers ONE canvas texture per screen state ('blue', 'boot', 'desk', ...) that every monitor in the film can wear
// (mesh.material = scrState(name)); scrUpd(t) redraws each state at its own rate (pure function of t). 8.5 million crashing screens for the price of four textures.
const SCRS = {};
function scrState(name, draw, rate = 8, W = 320, H = 200) { if (SCRS[name]) return SCRS[name].mat; const T = canvasTex(W, H); const mat = new THREE.MeshBasicMaterial({ map: T.t, toneMapped: false }); mat.color.setScalar(1.2); SCRS[name] = { T, mat, draw: draw ?? (() => {}), rate, k: null, W, H }; return mat; }
function scrUpd(t) { for (const n in SCRS) { const s = SCRS[n], k = Math.floor(t * s.rate); if (k === s.k) continue; s.k = k; const c = s.T.x; c.save(); c.clearRect(0, 0, s.W, s.H); s.draw(c, s.W, s.H, k / s.rate); c.restore(); s.T.t.needsUpdate = true; } }
// bsodDraw: a generic crash screen (blue, a big frown, two lines, a fake QR block, a percent counter that climbs with t). o.pct overrides the counter, o.col the blue.
function bsodDraw(c, W, H, t, o = {}) { c.fillStyle = o.col ?? '#0a6fd8'; c.fillRect(0, 0, W, H); const s = H / 200; c.fillStyle = '#ffffff'; c.textAlign = 'left'; c.textBaseline = 'top';
  c.font = `600 ${62 * s}px Inter, sans-serif`; c.fillText(':(', W * 0.09, H * 0.1); c.font = `600 ${13 * s}px Inter, sans-serif`; c.fillText('Your PC ran into a problem and needs', W * 0.09, H * 0.5); c.fillText('to restart. We are collecting info.', W * 0.09, H * 0.5 + 16 * s);
  const p = o.pct ?? Math.min(100, Math.floor((t * 9 + (o.seed ?? 0) * 17) % 100)); c.font = `600 ${13 * s}px Inter, sans-serif`; c.fillText(p + '% complete', W * 0.09, H * 0.5 + 40 * s);
  c.fillStyle = '#ffffff'; const q = 34 * s, qx = W * 0.09, qy = H * 0.78; c.fillRect(qx, qy, q, q); c.fillStyle = o.col ?? '#0a6fd8'; for (let i = 0; i < 25; i++) if (rnd(i + 3) < 0.5) c.fillRect(qx + (i % 5) * q / 5, qy + Math.floor(i / 5) * q / 5, q / 5, q / 5);
  c.fillStyle = 'rgba(255,255,255,0.8)'; c.font = `600 ${8 * s}px Inter, sans-serif`; c.fillText('Stop code: PAGE_FAULT_IN_NONPAGED_AREA', qx + q + 8 * s, qy + 4 * s); }
// bootDraw: black screen with a ring of spinning dots (a computer restarting)
function bootDraw(c, W, H, t) { c.fillStyle = '#04060a'; c.fillRect(0, 0, W, H); const r = H * 0.1; for (let i = 0; i < 6; i++) { const a = t * 7 - i * 0.42; c.globalAlpha = 1 - i * 0.14; c.fillStyle = '#ffffff'; c.beginPath(); c.arc(W / 2 + Math.cos(a) * r, H * 0.58 + Math.sin(a) * r, H * 0.018, 0, 7); c.fill(); } c.globalAlpha = 1; c.fillStyle = '#9aa0b0'; c.font = `600 ${H * 0.065}px Inter, sans-serif`; c.textAlign = 'center'; c.fillText('Restarting', W / 2, H * 0.84); }
// deskDraw: an ordinary working desktop (wallpaper + two app windows + task bar) — the 'before' state
function deskDraw(c, W, H, t, o = {}) { const g = c.createLinearGradient(0, 0, W, H); g.addColorStop(0, o.a ?? '#2a6a8a'); g.addColorStop(1, o.b ?? '#8a4a8a'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  c.fillStyle = 'rgba(245,245,250,0.92)'; c.fillRect(W * 0.08, H * 0.1, W * 0.5, H * 0.55); c.fillRect(W * 0.45, H * 0.3, W * 0.45, H * 0.45); c.fillStyle = 'rgba(40,60,90,0.5)'; for (let i = 0; i < 5; i++) c.fillRect(W * 0.11, H * (0.2 + i * 0.08), W * (0.3 + 0.1 * rnd(i)), H * 0.03);
  c.fillStyle = '#5a9ad8'; c.fillRect(W * 0.48, H * 0.36, W * 0.38 * (0.5 + 0.5 * Math.sin(t)), H * 0.05); c.fillStyle = 'rgba(10,12,20,0.85)'; c.fillRect(0, H * 0.9, W, H * 0.1); }
['blue', 'boot', 'desk'].forEach((n, i) => scrState(n, [bsodDraw, bootDraw, deskDraw][i], i === 1 ? 24 : 6));
// mkScreenWall(parent, cols, rows, { w, h, gx, gy, y0, R (curve radius, 0 = flat), col }) -> group; g.screens = [{ g, scr, i, j }]; g.upd(fn(i, j) -> state name | null = off)
function mkScreenWall(parent, cols, rows, o = {}) { const g = new THREE.Group(); parent.add(g); const w = o.w ?? 1.2, h = o.h ?? 0.72, gx = o.gx ?? 0.1, gy = o.gy ?? 0.1, R = o.R ?? 0; g.screens = [];
  for (let j = 0; j < rows; j++) for (let i = 0; i < cols; i++) { const m = new THREE.Group(); g.add(m); const u = (i - (cols - 1) / 2) * (w + gx); if (R) { const a = u / R; m.position.set(R * Math.sin(a), (o.y0 ?? 0.5) + j * (h + gy), R * (1 - Math.cos(a))); m.rotation.y = -a; } else m.position.set(u, (o.y0 ?? 0.5) + j * (h + gy), 0);
    box(w + 0.06, h + 0.06, 0.08, o.col ?? 0x15161c, 1.02, m).position.z = -0.04; const s = new THREE.Mesh(new THREE.PlaneGeometry(w, h), SCRS.desk.mat); s.position.z = 0.002; m.add(s); g.screens.push({ g: m, scr: s, i, j }); }
  g.upd = fn => { for (const s of g.screens) { const st = fn(s.i, s.j); s.scr.visible = !!st; if (st && SCRS[st]) s.scr.material = SCRS[st].mat; } }; return g; }
