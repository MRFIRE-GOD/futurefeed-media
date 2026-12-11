// futur.efeed story film #4 — "He stopped it for $10" (WannaCry kill switch, 12 May 2017).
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
// film4 — "He stopped it for $10" (WannaCry kill switch, 12 May 2017)
// =====================================================================
const box = (w, h, d, c, k = 1.02, parent) => inked(new THREE.BoxGeometry(w, h, d), toon(c), k, parent);
function screenTex(w, h) { const T = canvasTex(w, h); return T; }
function rr(c, x, y, w, h, r) { c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); }
const ADDR = 'iuqerfsodp9ifjaposdfjhgosurijfaewrwergwea.com';

// ---------- screen textures ----------
const NORM = screenTex(512, 320);
{ const c = NORM.x; c.fillStyle = '#e8f1f8'; c.fillRect(0, 0, 512, 320); c.fillStyle = '#2b6cb0'; c.fillRect(0, 0, 512, 46);
  c.fillStyle = '#fff'; c.font = '700 26px Space Grotesk, sans-serif'; c.fillText('PATIENT RECORDS', 18, 32);
  for (let i = 0; i < 7; i++) { c.fillStyle = i % 2 ? '#d5e2ee' : '#c4d6e6'; c.fillRect(18, 66 + i * 34, 476, 26); c.fillStyle = '#7a93ab'; c.fillRect(28, 75 + i * 34, 90 + (i * 37) % 120, 8); c.fillRect(260, 75 + i * 34, 60 + (i * 53) % 140, 8); }
  NORM.t.needsUpdate = true; }
const RANSOM = screenTex(1024, 640); let ransomKey = '';
function drawRansom(sec) {
  const s = Math.max(0, Math.floor(sec)); const key = '' + s; if (key === ransomKey) return; ransomKey = key;
  const c = RANSOM.x; const g = c.createLinearGradient(0, 0, 0, 640); g.addColorStop(0, '#c8141c'); g.addColorStop(1, '#7a0a10'); c.fillStyle = g; c.fillRect(0, 0, 1024, 640);
  // padlock
  c.save(); c.translate(190, 330); c.fillStyle = '#fff'; c.strokeStyle = '#fff'; c.lineWidth = 34; c.beginPath(); c.arc(0, -70, 78, Math.PI, 0); c.stroke();
  rr(c, -120, -70, 240, 190, 22); c.fill(); c.fillStyle = '#c8141c'; c.beginPath(); c.arc(0, 10, 26, 0, 7); c.fill(); c.fillRect(-11, 10, 22, 60); c.restore();
  c.fillStyle = '#fff'; c.font = '700 64px Space Grotesk, sans-serif'; c.fillText('YOUR FILES', 380, 150); c.fillText('ARE LOCKED', 380, 220);
  c.fillStyle = '#ffd23d'; c.font = '700 50px Space Grotesk, sans-serif'; c.fillText('Pay $300 in bitcoin', 380, 300);
  const fmt = (d) => { const r = Math.max(0, d * 86400 - s); const dd = Math.floor(r / 86400), hh = Math.floor(r % 86400 / 3600), mm = Math.floor(r % 3600 / 60), ss = Math.floor(r % 60); return `${dd}d ${String(hh).padStart(2, '0')}:${String(mm).padStart(2, '0')}:${String(ss).padStart(2, '0')}`; };
  c.fillStyle = 'rgba(0,0,0,0.35)'; rr(c, 370, 340, 610, 230, 18); c.fill();
  c.fillStyle = '#ffb0b0'; c.font = '600 30px Inter, sans-serif'; c.fillText('Price doubles in', 396, 386); c.fillText('Files deleted in', 396, 486);
  c.fillStyle = '#fff'; c.font = '700 52px Space Grotesk, sans-serif'; c.fillText(fmt(3), 396, 444); c.fillText(fmt(7), 396, 544);
  RANSOM.t.needsUpdate = true;
}
drawRansom(0);
const CODE = screenTex(640, 400); let codeKey = '';
function drawCode(scroll, hi) {
  const key = Math.floor(scroll * 4) + '|' + hi; if (key === codeKey) return; codeKey = key; const c = CODE.x;
  c.fillStyle = '#0b1016'; c.fillRect(0, 0, 640, 400); c.font = '500 19px JetBrains Mono, monospace';
  const off = (scroll * 4) % 1;
  for (let i = -1; i < 17; i++) { const n = i + Math.floor(scroll * 4); const y = 28 + (i - off + 0) * 24;
    c.fillStyle = '#3a4a5a'; c.fillText(String(100 + n), 10, y);
    c.fillStyle = ['#7fd3ff', '#c6ff3d', '#e0e0e0', '#ffb86b'][Math.floor(rnd(n) * 4)]; c.fillRect(64 + rnd(n + 3) * 40, y - 13, 80 + rnd(n + 5) * 380, 12); }
  if (hi > 0) { c.fillStyle = `rgba(198,255,61,${0.25 * hi})`; c.fillRect(0, 180, 640, 46); c.fillStyle = '#c6ff3d'; c.font = '700 15px JetBrains Mono, monospace'; c.fillText('connect("' + ADDR + '")', 14, 209); }
  CODE.t.needsUpdate = true;
}
const BUY = screenTex(640, 400); let buyKey = '';
function drawBuy(k) { // k: 0 typing -> 1 bought
  const key = Math.floor(k * 30); if (key === buyKey) return; buyKey = key; const c = BUY.x;
  c.fillStyle = '#f4f6fa'; c.fillRect(0, 0, 640, 400); c.fillStyle = '#1e2a3a'; c.fillRect(0, 0, 640, 54); c.fillStyle = '#fff'; c.font = '700 26px Space Grotesk, sans-serif'; c.fillText('Register a web address', 20, 36);
  c.fillStyle = '#fff'; c.strokeStyle = '#9aa8ba'; c.lineWidth = 3; rr(c, 20, 80, 600, 60, 10); c.fill(); c.stroke();
  const n = Math.floor(ADDR.length * clamp(k / 0.35)); c.fillStyle = '#111'; c.font = '500 15px JetBrains Mono, monospace'; c.fillText(ADDR.slice(0, n) + (k < 0.35 && Math.floor(k * 20) % 2 ? '|' : ''), 32, 116);
  if (k > 0.35) { c.fillStyle = '#18a058'; c.font = '700 30px Space Grotesk, sans-serif'; c.fillText('✓ AVAILABLE', 24, 190); c.fillStyle = '#111'; c.font = '700 64px Space Grotesk, sans-serif'; c.fillText('$10.69', 24, 270); }
  const bought = k > 0.7; c.fillStyle = bought ? '#18a058' : '#c6ff3d'; rr(c, 330, 205, 280, 90, 16); c.fill(); c.fillStyle = '#0b0b10'; c.font = '700 44px Space Grotesk, sans-serif'; c.textAlign = 'center'; c.fillText(bought ? 'BOUGHT ✓' : 'BUY', 470, 266); c.textAlign = 'left';
  BUY.t.needsUpdate = true;
}
const MAP = screenTex(640, 400); let mapKey = '';
const DOTS = []; for (let i = 0; i < 260; i++) { // land-ish blobs, no continent outlines: clustered points
  const cl = [[150, 120], [200, 230], [330, 110], [360, 200], [470, 140], [520, 270], [300, 290]][i % 7]; DOTS.push([cl[0] + (rnd(i) - 0.5) * 120, cl[1] + (rnd(i + 7) - 0.5) * 80, rnd(i + 11)]); }
function drawMap(k, stopped) {
  const key = Math.floor(k * 40) + '|' + stopped; if (key === mapKey) return; mapKey = key; const c = MAP.x;
  c.fillStyle = '#06121c'; c.fillRect(0, 0, 640, 400); c.strokeStyle = '#123247'; c.lineWidth = 1;
  for (let x = 0; x < 640; x += 40) { c.beginPath(); c.moveTo(x, 40); c.lineTo(x, 400); c.stroke(); } for (let y = 40; y < 400; y += 40) { c.beginPath(); c.moveTo(0, y); c.lineTo(640, y); c.stroke(); }
  c.fillStyle = '#c6ff3d'; c.font = '700 24px Space Grotesk, sans-serif'; c.fillText('INFECTION TRACKER', 16, 28); c.fillStyle = '#ff5050'; c.textAlign = 'right'; c.fillText(Math.floor(k * 9000 + 1000).toLocaleString('en-US') + ' hits', 624, 28); c.textAlign = 'left';
  DOTS.forEach(([x, y, r]) => { if (r > k) return; c.fillStyle = stopped ? '#ffd23d' : '#ff3b30'; c.beginPath(); c.arc(x, y, 4 + r * 3, 0, 7); c.fill(); });
  MAP.t.needsUpdate = true;
}
function monitor(parent, w, h, tex) { // returns {g, scr}
  const g = new THREE.Group(); parent.add(g);
  box(w + 0.08, h + 0.08, 0.06, 0x1b1d24, 1.03, g);
  const scr = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: tex.t, toneMapped: false })); scr.position.z = 0.035; g.add(scr);
  box(0.08, h * 0.5, 0.08, 0x1b1d24, 1.05, g).position.set(0, -h * 0.6, -0.06);
  box(w * 0.35, 0.03, 0.25, 0x1b1d24, 1.05, g).position.set(0, -h * 0.85, -0.02);
  return { g, scr };
}

// ---------- WARD (hospital interior) ----------
const ward = mkSet('ward');
{ const fl = new THREE.Mesh(new THREE.PlaneGeometry(40, 40), toon(0x2a3e40)); fl.rotation.x = -Math.PI / 2; ward.add(fl);
  const wall = new THREE.Mesh(new THREE.PlaneGeometry(40, 8), toon(0x1f3d44)); wall.position.set(0, 4, -7); ward.add(wall);
  const wall2 = new THREE.Mesh(new THREE.PlaneGeometry(40, 8), toon(0x1f3d44)); wall2.position.set(0, 4, 8); wall2.rotation.y = Math.PI; ward.add(wall2);
  const stripe = new THREE.Mesh(new THREE.PlaneGeometry(40, 0.25), flat(0x3aa0a0)); stripe.position.set(0, 1.1, -6.98); ward.add(stripe);
  const ceil = new THREE.Mesh(new THREE.PlaneGeometry(40, 16), toon(0x2a3a40)); ceil.rotation.x = Math.PI / 2; ceil.position.y = 4.2; ward.add(ceil);
  for (let i = -3; i <= 3; i++) for (const z of [-4, 0, 4]) { const p = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 0.5), flat(0xf4fbff)); p.rotation.x = Math.PI / 2; p.position.set(i * 3.2, 4.18, z); ward.add(p); }
  // beds along back wall
  for (let i = -3; i <= 3; i++) { const b = new THREE.Group(); b.position.set(i * 3.2, 0, -5.6); ward.add(b);
    box(1.2, 0.5, 2.2, 0xdfe6ea, 1.02, b).position.y = 0.55; box(1.1, 0.2, 1.8, 0x7fb6d8, 1.02, b).position.set(0, 0.86, 0.15);
    box(1.2, 1.0, 0.12, 0xb8c4cc, 1.02, b).position.set(0, 0.8, -1.1); const pil = box(0.8, 0.15, 0.4, 0xffffff, 1.03, b); pil.position.set(0, 0.88, -0.8);
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 2, 6), flat(0x9aa4ac)); pole.position.set(0.8, 1, -0.8); b.add(pole);
    const bag = box(0.18, 0.28, 0.06, 0xd8f0ff, 1.08, b); bag.position.set(0.8, 1.85, -0.8); }
}
const DESK_Z = 0, MON_Y = 1.17;
box(10.4, 0.08, 1.0, 0x8a9a9e, 1.01, ward).position.set(0, 0.8, DESK_Z);
box(10.4, 0.76, 0.06, 0x2f6f73, 1.01, ward).position.set(0, 0.4, DESK_Z + 0.48);
const WMON = []; const MON_X = [-4, -2, 0, 2, 4];
MON_X.forEach((x, i) => { const m = monitor(ward, 0.92, 0.57, NORM); m.g.position.set(x, MON_Y, DESK_Z - 0.18); WMON.push(m);
  const kb = box(0.6, 0.03, 0.2, 0x2a2c34, 1.05, ward); kb.position.set(x, 0.86, DESK_Z + 0.22); });
const NURSES = MON_X.map((x, i) => { const b = bean([0x3a9fb0, 0x5b6fd6, 0x3a9fb0, 0x7ab84a, 0x3a9fb0][i], { hair: [0x3a2a1c, 0xd9b26a, 0x1b1410, 0x6b4a2b, 0x8a3a1c][i], skin: [SKIN, 0xd9a882, 0x9a6a48, SKIN, 0xe8c4a8][i] }); ward.add(b.g);
  const st = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.1, 18), toon(0x23262e)); st.position.set(x + 0.45, 0.4, DESK_Z + 1.05); ward.add(st);
  return { b, x: x + 0.45 }; });
const DOC = bean(0xf4f4f4, { hair: 0x4a3a2a, skin: 0xc99a7a }); ward.add(DOC.g);
{ const steth = new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.02, 6, 20, Math.PI), flat(0x22222a)); steth.position.set(0, 1.18, 0.38); steth.rotation.z = Math.PI; DOC.torso.add(steth); }

// ---------- HOSPITAL EXTERIOR ----------
const hosp = mkSet('hospital');
const HWIN = [];
{ const gr = new THREE.Mesh(new THREE.PlaneGeometry(300, 300), toon(0x4a4e56)); gr.rotation.x = -Math.PI / 2; hosp.add(gr);
  const grass = new THREE.Mesh(new THREE.PlaneGeometry(300, 120), toon(0x4f8a4a)); grass.rotation.x = -Math.PI / 2; grass.position.set(0, 0.01, -80); hosp.add(grass);
  box(34, 13, 10, 0xd9d2c4, 1.005, hosp).position.set(0, 6.5, -12);
  box(12, 6, 10, 0xc9c2b4, 1.01, hosp).position.set(-23, 3, -12);
  for (let f = 0; f < 4; f++) for (let i = 0; i < 12; i++) { const w = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 1.4), flat(0x8fb8d8)); w.position.set(-14.3 + i * 2.6, 3 + f * 2.8, -6.94); hosp.add(w); HWIN.push(w); }
  const sign = label('HOSPITAL', '#ffffff', 92, 640, 128); sign.scale.set(12, 2.4, 1); sign.position.set(0, 14.4, -6.5); hosp.add(sign);
  // emergency canopy
  box(9, 0.4, 5, 0xe8e8e8, 1.02, hosp).position.set(9, 3.6, -4.5);
  for (const x of [5, 13]) box(0.3, 3.6, 0.3, 0x9aa0a8, 1.05, hosp).position.set(x, 1.8, -2.3);
  const er = new THREE.Mesh(new THREE.PlaneGeometry(6, 1.1), flat(0xd8241c)); er.position.set(9, 4.25, -1.98); hosp.add(er);
  const erL = label('EMERGENCY', '#ffffff', 80, 640, 128); erL.scale.set(5.6, 1.12, 1); erL.position.set(9, 4.25, -1.9); hosp.add(erL);
  const doors = new THREE.Mesh(new THREE.PlaneGeometry(4, 2.8), flat(0x9fd0e8)); doors.position.set(9, 1.4, -6.93); hosp.add(doors);
  for (let i = 0; i < 9; i++) { const tr = new THREE.Group(); tr.position.set(-30 + i * 8 + rnd(i) * 3, 0, 4 + rnd(i + 4) * 6); if (Math.abs(tr.position.x - 9) < 7) tr.position.z += 10; hosp.add(tr);
    box(0.4, 2.4, 0.4, 0x6a4a30, 1.05, tr).position.y = 1.2; const c = inked(new THREE.IcosahedronGeometry(1.6, 0), toon(0x3e7a3a), 1.04, tr); c.position.y = 3.4; }
}
const DIVERT = label('DIVERTING PATIENTS', '#ffd23d', 64, 900, 128); DIVERT.scale.set(5.0, 0.71, 1); DIVERT.position.set(9, 5.3, -1.9); hosp.add(DIVERT);
// ambulance (generic white van, no logos)
const AMB = new THREE.Group(); hosp.add(AMB);
{ box(2.3, 2.3, 4.6, 0xf6f6f2, 1.02, AMB).position.set(0, 1.55, -0.4); box(2.2, 1.5, 1.6, 0xf6f6f2, 1.03, AMB).position.set(0, 1.15, 2.6);
  const ws = new THREE.Mesh(new THREE.PlaneGeometry(1.9, 0.75), flat(0x22303c)); ws.position.set(0, 1.55, 3.42); ws.rotation.x = -0.25; AMB.add(ws);
  for (const sx of [-1, 1]) { const st = new THREE.Mesh(new THREE.PlaneGeometry(4.6, 0.3), flat(0x1aa04a)); st.position.set(sx * 1.17, 1.3, -0.4); st.rotation.y = sx * Math.PI / 2; AMB.add(st);
    const st2 = new THREE.Mesh(new THREE.PlaneGeometry(4.6, 0.18), flat(0xffd23d)); st2.position.set(sx * 1.17, 1.6, -0.4); st2.rotation.y = sx * Math.PI / 2; AMB.add(st2); }
  for (const [x, z] of [[-1, 2.4], [1, 2.4], [-1, -1.8], [1, -1.8]]) { const w = inked(new THREE.CylinderGeometry(0.42, 0.42, 0.3, 16), toon(0x18181c), 1.06, AMB); w.rotation.z = Math.PI / 2; w.position.set(x * 1.05, 0.42, z); }
}
const AMBL = [0, 1].map(i => { const m = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.22, 0.3), flat(0x2a6aff)); m.position.set(i ? 0.5 : -0.5, 2.82, 1.5); AMB.add(m); return m; });
const ambLight = new THREE.PointLight(0x3a7aff, 0, 14, 1.5); ambLight.position.set(0, 3.5, 1.5); AMB.add(ambLight);

// ---------- GLOBE (space) ----------
const globeSet = mkSet('globe');
const EARTH = new THREE.Group(); globeSet.add(EARTH);
{ EARTH.add(new THREE.Mesh(new THREE.SphereGeometry(5, 64, 40), toon(0x174a7a)));
  const o = new THREE.Mesh(new THREE.SphereGeometry(5, 64, 40), INK); o.scale.setScalar(1.015); EARTH.add(o);
  const gl = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.SphereGeometry(5.02, 24, 12)), new THREE.LineBasicMaterial({ color: 0x2a7ab0, transparent: true, opacity: 0.35 })); EARTH.add(gl);
  const atm = new THREE.Mesh(new THREE.SphereGeometry(5.5, 48, 32), new THREE.MeshBasicMaterial({ color: 0x3aa0ff, transparent: true, opacity: 0.12, side: THREE.BackSide })); EARTH.add(atm);
}
// cities (clustered "land" points) and infections, positions on the sphere
const CITY = [], INF = [];
const CL = [[0.9, 0.35], [0.2, 0.9], [-1.4, 0.7], [-1.6, 0.2], [2.0, 0.6], [2.4, 0.1], [-1.0, -0.4], [0.6, -0.1], [2.2, -0.5], [-0.9, -0.1]]; // [lon, lat] cluster centers
function sph(lon, lat, r) { return V3(r * Math.cos(lat) * Math.sin(lon), r * Math.sin(lat), r * Math.cos(lat) * Math.cos(lon)); }
const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
{ const cp = [], ip = [];
  for (let i = 0; i < 1500; i++) { const c = CL[i % CL.length]; const lon = c[0] + (rnd(i) - 0.5) * 0.9, lat = c[1] + (rnd(i + 5) - 0.5) * 0.6; cp.push(sph(lon, lat, 5.03)); }
  const g = new THREE.BufferGeometry().setFromPoints(cp); EARTH.add(new THREE.Points(g, new THREE.PointsMaterial({ color: 0xbfe6ff, size: 2.5, sizeAttenuation: false })));
  const origin = sph(0.15, 0.85, 5); // Europe-ish
  for (let i = 0; i < 420; i++) { const c = CL[(i * 3) % CL.length]; const lon = c[0] + (rnd(i + 40) - 0.5) * 0.9, lat = c[1] + (rnd(i + 45) - 0.5) * 0.6; const p = sph(lon, lat, 5.06);
    const m = new THREE.Mesh(new THREE.CircleGeometry(0.075, 10), flat(0xff3b30, { transparent: true })); m.position.copy(p); m.lookAt(p.clone().multiplyScalar(2)); EARTH.add(m);
    INF.push({ m, d: p.distanceTo(origin) / 10 + rnd(i + 90) * 0.35 }); }
}
const RING = new THREE.Mesh(new THREE.RingGeometry(5.3, 5.5, 64), flat(0xc6ff3d, { transparent: true, side: THREE.DoubleSide })); globeSet.add(RING);
const lbl150 = label('150 COUNTRIES', '#ff5040', 84, 768, 128); lbl150.scale.set(6.4, 1.07, 1); globeSet.add(lbl150);
const lblStop = label('NEW INFECTIONS: 0', '#c6ff3d', 84, 900, 128); lblStop.scale.set(8.4, 1.2, 1); globeSet.add(lblStop);

// ---------- NET (abstract cyber void) ----------
const net = mkSet('net');
{ const grid = new THREE.GridHelper(80, 80, 0x1a4a3a, 0x0f2a22); net.add(grid); }
const NPC = []; // 5 x 6 grid of small computers
for (let r = 0; r < 6; r++) for (let c = 0; c < 5; c++) { const g = new THREE.Group(); const x = (c - 2) * 2.2, z = -(r) * 2.4; g.position.set(x, 0, z); net.add(g);
  box(1.2, 0.08, 0.7, 0x2a2e38, 1.05, g).position.y = 0.04;
  const m = new THREE.Mesh(new THREE.PlaneGeometry(1.0, 0.62), flat(0x3dff8a)); m.position.set(0, 0.62, 0.02); g.add(m); box(1.1, 0.72, 0.06, 0x1b1d24, 1.04, g).position.set(0, 0.62, -0.02);
  NPC.push({ g, m, x, z, d: Math.hypot(c - 2, r - 0) + rnd(r * 5 + c) * 0.8, patched: (r * 5 + c) % 7 === 3 }); }
const LINKS = []; for (let i = 0; i < NPC.length; i++) for (let j = i + 1; j < NPC.length; j++) { const a = NPC[i], b = NPC[j]; if (Math.hypot(a.x - b.x, a.z - b.z) < 2.5) LINKS.push([a, b]); }
{ const pts = []; LINKS.forEach(([a, b]) => { pts.push(V3(a.x, 0.06, a.z), V3(b.x, 0.06, b.z)); }); net.add(new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(pts), new THREE.LineBasicMaterial({ color: 0x2a8a6a }))); }
const PACKETS = []; for (let i = 0; i < 24; i++) { const m = new THREE.Mesh(new THREE.SphereGeometry(0.11, 10, 8), flat(0xff3b30)); net.add(m); PACKETS.push(m); }
// the virus creature: red spiky ball with angry eyes
const VIR = new THREE.Group(); net.add(VIR);
const virBody = toon(0xe0241c); const virSpikeM = toon(0xff5a3a);
{ const b = inked(new THREE.IcosahedronGeometry(0.8, 2), virBody, 1.05, VIR);
  for (let i = 0; i < 26; i++) { const d = V3(rnd(i) - 0.5, rnd(i + 1) - 0.5, rnd(i + 2) - 0.5).normalize(); if (d.z > 0.55 && Math.abs(d.y) < 0.5) continue;
    const s = inked(new THREE.ConeGeometry(0.16, 0.5, 8), virSpikeM, 1.1, VIR); s.position.copy(d.clone().multiplyScalar(0.92)); s.quaternion.setFromUnitVectors(V3(0, 1, 0), d); s.userData.spike = true; }
}
const VEYES = [-1, 1].map(sx => { const w = new THREE.Mesh(new THREE.CircleGeometry(0.2, 20), flat(0xffffff)); w.position.set(sx * 0.27, 0.12, 0.79); VIR.add(w);
  const p = new THREE.Mesh(new THREE.CircleGeometry(0.09, 14), flat(0x111111)); p.position.set(sx * 0.25, 0.1, 0.8); VIR.add(p);
  const br = new THREE.Mesh(new THREE.PlaneGeometry(0.34, 0.07), flat(0x200606)); br.position.set(sx * 0.27, 0.36, 0.81); br.rotation.z = sx * 0.45; VIR.add(br); return { w, p, br }; });
const VMOUTH = new THREE.Mesh(new THREE.PlaneGeometry(0.4, 0.06), flat(0x200606)); VMOUTH.position.set(0, -0.22, 0.8); VIR.add(VMOUTH);
// Windows bug: a wall with a crack the virus squeezes through
const WALLG = new THREE.Group(); WALLG.position.set(0, 0, 6); net.add(WALLG);
{ for (let i = 0; i < 6; i++) for (let j = 0; j < 4; j++) { if (i === 2 && j === 0 || i === 3 && j === 0 || i === 2 && j === 1) continue; box(0.98, 0.58, 0.5, 0x4a7ab8, 1.03, WALLG).position.set((i - 2.5) * 1.0 + (j % 2) * 0.5, 0.3 + j * 0.6, 0); }
  const L = label('WINDOWS BUG', '#ffd23d', 76, 640, 128); L.scale.set(2.8, 0.56, 1); L.position.set(0.4, 3.0, 0.3); WALLG.add(L); }
// security fix package
const FIX = new THREE.Group(); net.add(FIX);
{ box(1.3, 1.3, 1.3, 0x18a058, 1.04, FIX); const r1 = new THREE.Mesh(new THREE.BoxGeometry(1.34, 0.18, 1.34), flat(0xc6ff3d)); FIX.add(r1); const r2 = new THREE.Mesh(new THREE.BoxGeometry(0.18, 1.34, 1.34), flat(0xc6ff3d)); FIX.add(r2);
  const L = label('SECURITY FIX', '#c6ff3d', 70, 640, 128); L.scale.set(3.4, 0.68, 1); L.position.set(0, 1.35, 0); FIX.add(L);
  const L2 = label('MARCH 2017', '#ffffff', 60, 512, 128); L2.scale.set(2.4, 0.6, 1); L2.position.set(0, 0.85, 0.9); FIX.add(L2); }
const LATER = label('UPDATE LATER', '#ff8a7a', 60, 640, 128); LATER.scale.set(2.6, 0.52, 1); net.add(LATER);
// the address sign
const AS = canvasTex(700, 520); let asKey = '';
function drawAddr(state) { if (state === asKey) return; asKey = state; const c = AS.x; c.clearRect(0, 0, 700, 520);
  const on = state === 'on'; c.fillStyle = on ? 'rgba(8,40,16,0.94)' : 'rgba(10,14,22,0.94)'; rr(c, 8, 8, 684, 504, 34); c.fill(); c.lineWidth = 10; c.strokeStyle = on ? '#3dff8a' : state === 'free' ? '#ff5a4a' : '#c6ff3d'; rr(c, 8, 8, 684, 504, 34); c.stroke();
  c.fillStyle = '#9fb0c0'; c.font = '600 30px Inter, sans-serif'; c.textAlign = 'center'; c.fillText('WEB ADDRESS', 350, 62);
  c.fillStyle = '#ffffff'; c.font = '500 44px JetBrains Mono, monospace'; ['iuqerfsodp9ifj', 'aposdfjhgosurij', 'faewrwergwea.com'].forEach((l, i) => c.fillText(l, 350, 132 + i * 56));
  c.font = '700 70px Space Grotesk, sans-serif'; const big = { free: ['NOBODY OWNS IT', '#ff5a4a'], price: ['ONLY $10', '#c6ff3d'], q: ['ARE YOU THERE?', '#ffd23d'], on: ['ONLINE \u2713', '#3dff8a'] }[state];
  c.fillStyle = big[1]; c.fillText(big[0], 350, 380);
  if (on) { c.font = '700 54px Space Grotesk, sans-serif'; c.fillStyle = '#ffffff'; c.fillText('VIRUS: STOP', 350, 460); }
  else if (state === 'q') { c.font = '600 40px Inter, sans-serif'; c.fillStyle = '#ffffff'; c.fillText('(asked by the virus)', 350, 455); }
  c.textAlign = 'left'; AS.t.needsUpdate = true; }
drawAddr('free');
const ADDRS = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 2.38), new THREE.MeshBasicMaterial({ map: AS.t, transparent: true, toneMapped: false, side: THREE.DoubleSide })); net.add(ADDRS);
const PING = new THREE.Mesh(new THREE.SphereGeometry(0.16, 12, 10), flat(0xffd23d)); net.add(PING);
const PINGLINE = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 1, 6), flat(0xffd23d, { transparent: true, opacity: 0.6 })); net.add(PINGLINE);
// the kill switch lever
const LEV = new THREE.Group(); LEV.position.set(30, 0, 0); net.add(LEV);
const LEVARM = new THREE.Group(); const LEVLAMP = new THREE.Mesh(new THREE.SphereGeometry(0.3, 16, 12), flat(0xff3b30));
{ box(2.6, 3.6, 0.5, 0x3a3e48, 1.03, LEV).position.set(0, 2.4, 0);
  for (let i = 0; i < 8; i++) { const s = new THREE.Mesh(new THREE.PlaneGeometry(0.3, 0.16), flat(i % 2 ? 0x111111 : 0xffd23d)); s.position.set(-1.05 + i * 0.3, 0.75, 0.26); LEV.add(s); const s2 = s.clone(); s2.position.y = 4.05; LEV.add(s2); }
  const plate = new THREE.Mesh(new THREE.PlaneGeometry(1.0, 2.2), flat(0x1a1c22)); plate.position.set(0, 2.4, 0.26); LEV.add(plate);
  LEVARM.position.set(0, 2.4, 0.3); LEV.add(LEVARM);
  const rod = inked(new THREE.CylinderGeometry(0.09, 0.09, 1.3, 10), toon(0xb8bec8), 1.1, LEVARM); rod.position.y = 0.65;
  const knob = inked(new THREE.SphereGeometry(0.26, 16, 12), toon(0xe0241c), 1.06, LEVARM); knob.position.y = 1.35;
  const on = label('ON', '#ff5a4a', 80, 256, 128); on.scale.set(1.0, 0.5, 1); on.position.set(0.95, 3.5, 0.4); LEV.add(on);
  const off = label('OFF', '#3dff8a', 80, 256, 128); off.scale.set(1.0, 0.5, 1); off.position.set(0.95, 1.3, 0.4); LEV.add(off);
  const ks = label('KILL SWITCH', '#ffffff', 84, 768, 128); ks.scale.set(4.2, 0.7, 1); ks.position.set(0, 5.0, 0.3); LEV.add(ks);
  LEVLAMP.position.set(-0.85, 3.7, 0.35); LEV.add(LEVLAMP); }
// one-in-three hospital trusts (infographic)
const TRUST = new THREE.Group(); TRUST.position.set(-30, 0, 0); net.add(TRUST);
const TBLD = [];
for (let i = 0; i < 9; i++) { const g = new THREE.Group(); g.position.set(((i % 3) - 1) * 2.4, 0, -Math.floor(i / 3) * 2.4); TRUST.add(g);
  const mat = toon(0xd9d2c4); inked(new THREE.BoxGeometry(1.6, 1.2, 1.2), mat, 1.04, g).position.y = 0.6;
  const cr = new THREE.Group(); cr.position.set(0, 1.55, 0); g.add(cr); const cm = flat(0xffffff); const a = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.16, 0.16), cm); const b = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.5, 0.16), cm); cr.add(a, b);
  TBLD.push({ g, mat, cm, hit: [0, 4, 8].includes(i) }); }
const lbl13 = label('1 IN 3 HIT', '#ff5040', 96, 640, 128); lbl13.scale.set(5, 1.0, 1); lbl13.position.set(0, 4.2, -1.5); TRUST.add(lbl13);

// ---------- BEDROOM ----------
const room = mkSet('room');
{ const fl = new THREE.Mesh(new THREE.PlaneGeometry(14, 14), toon(0x6a5040)); fl.rotation.x = -Math.PI / 2; room.add(fl);
  const back = new THREE.Mesh(new THREE.PlaneGeometry(14, 6), toon(0x26344e)); back.position.set(0, 3, -2.6); room.add(back);
  const left = new THREE.Mesh(new THREE.PlaneGeometry(14, 6), toon(0x2c3c58)); left.position.set(-3.6, 3, 2); left.rotation.y = Math.PI / 2; room.add(left);
  const right = new THREE.Mesh(new THREE.PlaneGeometry(14, 6), toon(0x2c3c58)); right.position.set(3.8, 3, 2); right.rotation.y = -Math.PI / 2; room.add(right);
  const front = new THREE.Mesh(new THREE.PlaneGeometry(14, 6), toon(0x26344e)); front.position.set(0, 3, 7.5); front.rotation.y = Math.PI; room.add(front);
  // window (left wall) with daylight sky + sea
  const win = canvasTex(256, 256); { const c = win.x; const g = c.createLinearGradient(0, 0, 0, 256); g.addColorStop(0, '#6aa6e6'); g.addColorStop(0.6, '#cde6f8'); g.addColorStop(0.62, '#2a6a9a'); g.addColorStop(1, '#1a4a72'); c.fillStyle = g; c.fillRect(0, 0, 256, 256);
    c.fillStyle = '#ffffff'; for (const [x, y, s] of [[60, 60, 30], [90, 50, 24], [180, 90, 26]]) { c.beginPath(); c.arc(x, y, s, 0, 7); c.fill(); } win.t.needsUpdate = true; }
  const w = new THREE.Mesh(new THREE.PlaneGeometry(2.2, 1.8), new THREE.MeshBasicMaterial({ map: win.t, toneMapped: false })); w.position.set(-3.58, 2.4, 1.0); w.rotation.y = Math.PI / 2; room.add(w);
  box(0.1, 1.96, 0.12, 0xf0f0f0, 1.05, room).position.set(-3.55, 2.4, 1.0); box(0.1, 0.1, 2.36, 0xf0f0f0, 1.05, room).position.set(-3.55, 2.4, 1.0);
  // posters
  [[-1.8, 3.2, 0xc6ff3d], [2.2, 3.3, 0xff5a8a]].forEach(([x, y, c], i) => { const p = new THREE.Mesh(new THREE.PlaneGeometry(1.0, 1.4), flat(c)); p.position.set(x, y, -2.58); room.add(p);
    const q = new THREE.Mesh(new THREE.PlaneGeometry(0.7, 0.7), flat(0x1a1c2a)); q.position.set(x, y + 0.15, -2.57); room.add(q); });
  // bed (right side)
  box(1.9, 0.55, 3.2, 0x3a3046, 1.02, room).position.set(2.7, 0.3, 2.6); box(1.8, 0.25, 2.6, 0x5a7ad8, 1.02, room).position.set(2.7, 0.65, 2.9); box(1.2, 0.2, 0.6, 0xf0f0f0, 1.04, room).position.set(2.7, 0.7, 1.3);
  // door (right wall)
  box(0.12, 2.6, 1.3, 0x8a6a4a, 1.03, room).position.set(3.74, 1.3, 5.6);
  // desk
  box(3.6, 0.1, 1.2, 0x2a2a30, 1.02, room).position.set(0, 0.95, -1.6);
  for (const x of [-1.7, 1.7]) box(0.1, 0.95, 1.1, 0x2a2a30, 1.04, room).position.set(x, 0.47, -1.6);
  const lamp = inked(new THREE.CylinderGeometry(0.05, 0.18, 0.1, 12), toon(0x1a1a1a), 1.1, room); lamp.position.set(1.55, 1.05, -1.9);
  const mug = inked(new THREE.CylinderGeometry(0.09, 0.08, 0.2, 12), toon(0xc6ff3d), 1.1, room); mug.position.set(-1.45, 1.1, -1.3);
}
const RMON = [CODE, BUY, MAP].map((tex, i) => { const m = monitor(room, 1.05, 0.66, tex); m.g.position.set((i - 1) * 1.15, 1.52, -1.85 + Math.abs(i - 1) * 0.12); m.g.rotation.y = -(i - 1) * 0.28; return m; });
const MOUSE = inked(new THREE.SphereGeometry(0.07, 12, 8), toon(0xe0e0e0), 1.1, room); MOUSE.scale.set(1, 0.5, 1.5); MOUSE.position.set(0.75, 1.03, -1.2);
box(0.9, 0.03, 0.3, 0x1b1d24, 1.05, room).position.set(-0.15, 1.02, -1.25);
const CHAIR = new THREE.Group(); room.add(CHAIR);
{ box(0.9, 0.12, 0.9, 0x18181c, 1.04, CHAIR).position.y = 0.55; box(0.9, 1.1, 0.12, 0x18181c, 1.04, CHAIR).position.set(0, 1.15, 0.45);
  const pl = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.5, 8), flat(0x444444)); pl.position.y = 0.28; CHAIR.add(pl); }
const HERO = bean(0x2f6b4a, { hair: 0x2a1a12, skin: 0xe8c4a8 }); room.add(HERO.g);
const screenGlow = new THREE.PointLight(0x9fd0ff, 0, 5, 1.5); screenGlow.position.set(0, 1.6, -1.0); room.add(screenGlow);

// ---------- STREET (seaside terrace) ----------
const street = mkSet('street');
{ const rd = new THREE.Mesh(new THREE.PlaneGeometry(200, 200), toon(0x4a4c52)); rd.rotation.x = -Math.PI / 2; street.add(rd);
  const pv = new THREE.Mesh(new THREE.PlaneGeometry(200, 3), toon(0x9a9890)); pv.rotation.x = -Math.PI / 2; pv.position.set(0, 0.02, -1.5); street.add(pv);
  const kerb = box(200, 0.15, 0.2, 0xb8b6ae, 1.0, street); kerb.position.set(0, 0.08, 0);
  const cols = [0xf2d8a0, 0x9fd0d8, 0xf0b0a0, 0xe8e8e0, 0xb8d89a, 0xf2c8e0];
  for (let i = 0; i < 9; i++) { const h = new THREE.Group(); h.position.set(-16 + i * 4.2, 0, -5); street.add(h);
    box(4.1, 5, 3, cols[i % 6], 1.01, h).position.y = 2.5;
    const roof = inked(new THREE.CylinderGeometry(2.4, 2.4, 4.15, 3), toon(0x5a4a4a), 1.02, h); roof.rotation.z = Math.PI / 2; roof.rotation.x = Math.PI / 6; roof.position.y = 5.6; roof.scale.set(1, 1, 0.75);
    const door = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 1.9), flat([0x2a4a8a, 0xc0302a, 0x1a6a4a][i % 3])); door.position.set(-0.9, 0.95, 1.52); h.add(door);
    for (const [x, y] of [[0.9, 1.4], [-0.9, 3.6], [0.9, 3.6]]) { const w = new THREE.Mesh(new THREE.PlaneGeometry(1.0, 1.0), flat(0xbfe0f0)); w.position.set(x, y, 1.52); h.add(w); }
    const ch = box(0.4, 1, 0.4, 0x8a5a4a, 1.05, h); ch.position.set(1.3, 6.4, 0); }
  for (let i = 0; i < 6; i++) { const g = new THREE.Mesh(new THREE.SphereGeometry(0.12, 8, 6), flat(0xffffff)); g.position.set(-10 + i * 5, 9 + rnd(i) * 2, -3); g.userData.gull = i; street.add(g); }
}
const WALKER = bean(0x2f6b4a, { hair: 0x2a1a12, skin: 0xe8c4a8 }); street.add(WALKER.g);

// ---------- shots ----------
const S = {
  ransom:    { set: 'ward', c0: [-2.75, 1.32, 1.25], c1: [-2.6, 1.3, 1.1], l0: [-1.7, 1.5, -0.2], l1: [-1.7, 1.5, -0.2], fov: 50 },
  globe:     { set: 'globe', orbit: { c: [0, 0, 0], r0: 23, r1: 20.5, a0: -0.6, a1: 0.1, h0: 4, h1: 2 }, fov: 44 },
  heroHook:  { set: 'room', c0: [0.45, 2.25, -2.45], c1: [0.2, 2.2, -2.3], l0: [0, 1.65, -0.3], l1: [0, 1.7, -0.3], fov: 64 },
  addrHook:  { set: 'net', c0: [16.2, 2.9, 8.5], c1: [15.3, 2.7, 6.6], l0: [15, 2.5, 0], l1: [15, 2.5, 0], fov: 46 },
  switchHook:{ set: 'net', c0: [32.8, 3.4, 9.0], c1: [31.2, 3.1, 7.6], l0: [30, 3.0, 0], l1: [30, 3.0, 0], fov: 46 },
  hospital:  { set: 'hospital', c0: [-8, 19, 34], c1: [-3, 4.5, 21], l0: [0, 9, -7], l1: [0, 6.5, -7], fov: 50 },
  ward:      { set: 'ward', c0: [-6.5, 2.6, 3.6], c1: [0.5, 2.3, 3.2], l0: [-4, 1.05, -0.2], l1: [2.5, 1.05, -0.2], fov: 52 },
  nurse:     { set: 'ward', c0: [3.2, 1.5, -2.7], c1: [3.15, 1.45, -2.2], l0: [2.45, 1.2, 1.05], l1: [2.45, 1.2, 1.05], fov: 44 },
  note:      { set: 'ward', c0: [-1.82, 1.2, 1.45], c1: [-1.85, 1.18, 0.95], l0: [-1.85, 1.2, -0.15], l1: [-1.86, 1.2, -0.15], fov: 50, hideNurse: 1 },
  timer:     { set: 'ward', c0: [-1.6, 1.0, 0.75], c1: [-1.8, 1.05, 0.62], l0: [-1.85, 1.05, -0.15], l1: [-1.85, 1.05, -0.15], fov: 46, hideNurse: 1 },
  staff:     { set: 'ward', c0: [1.0, 2.35, -3.9], c1: [0.9, 2.25, -3.4], l0: [0.7, 1.4, 1.3], l1: [0.7, 1.4, 1.3], fov: 52 },
  virus:     { set: 'net', c0: [1.4, 1.9, 7.6], c1: [0.4, 1.5, 6.0], l0: [0, 1.1, 3], l1: [0, 1.15, 3], fov: 44 },
  netWide:   { set: 'net', c0: [9, 10, 9], c1: [-5, 7.5, 6], l0: [0, 0, -5], l1: [0, 0, -6], fov: 52 },
  jump:      { set: 'net', c0: [3.4, 2.0, 12.0], c1: [2.8, 1.8, 10.8], l0: [0, 1.5, 6], l1: [0, 1.4, 5.4], fov: 50 },
  patch:     { set: 'net', c0: [3.6, 2.8, 7.8], c1: [2.4, 2.5, 6.8], l0: [0, 1.9, 0], l1: [0, 1.7, 0], fov: 48 },
  unpatched: { set: 'net', c0: [-7, 1.6, 4], c1: [-4, 2.4, 3], l0: [0, 0.4, -5], l1: [0, 0.4, -6], fov: 50 },
  trusts:    { set: 'net', orbit: { c: [-30, 1.0, -2.4], r0: 11.5, r1: 10.5, a0: -0.5, a1: 0.3, h0: 5.5, h1: 4.5 }, fov: 48 },
  erDoor:    { set: 'hospital', c0: [6.8, 3.0, 7.5], c1: [8.0, 3.8, 5.2], l0: [9, 4.4, -2], l1: [9, 4.7, -2], fov: 50 },
  ambulance: { set: 'hospital', c0: [1.5, 2.2, 11], c1: [3.5, 2.0, 9.5], l0: [9, 2.2, -1], l1: [11, 1.6, 2], fov: 50 },
  street:    { set: 'street', track: true, fov: 46 },
  doorIn:    { set: 'room', c0: [-2.6, 2.1, -0.2], c1: [-2.4, 1.95, 0.4], l0: [2.6, 1.5, 4.6], l1: [0.8, 1.4, 1.6], fov: 50 },
  sitDown:   { set: 'room', c0: [2.6, 2.3, 2.9], c1: [1.9, 2.1, 2.1], l0: [0, 1.4, -1.0], l1: [0, 1.5, -1.2], fov: 50 },
  screens:   { set: 'room', c0: [1.3, 3.1, 2.4], c1: [1.0, 2.95, 2.0], l0: [-0.5, 1.4, -1.85], l1: [-0.7, 1.4, -1.85], fov: 42 },
  codeZoom:  { set: 'room', c0: [-0.95, 1.56, -0.4], c1: [-1.05, 1.53, -1.0], l0: [-1.17, 1.52, -1.75], l1: [-1.17, 1.52, -1.75], fov: 52, hideHero: 1 },
  addr:      { set: 'net', c0: [14.2, 2.2, 8.2], c1: [14.8, 2.5, 6.6], l0: [15, 2.6, 0], l1: [15, 2.6, 0], fov: 46 },
  buy:       { set: 'room', c0: [0.05, 1.55, 0.1], c1: [0.0, 1.53, -0.3], l0: [0, 1.52, -1.85], l1: [0, 1.52, -1.85], fov: 56, hideHero: 1 },
  click:     { set: 'room', c0: [2.6, 1.9, 1.0], c1: [2.3, 1.85, 0.75], l0: [0.3, 1.4, -0.7], l1: [0.3, 1.45, -0.7], fov: 50 },
  trackMap:  { set: 'room', c0: [1.65, 1.58, 0.0], c1: [1.5, 1.55, -0.4], l0: [1.25, 1.52, -1.7], l1: [1.25, 1.52, -1.7], fov: 56, hideHero: 1 },
  check:     { set: 'net', c0: [19.5, 1.6, 9.5], c1: [18.5, 2.0, 8.5], l0: [14.8, 1.9, 1.8], l1: [14.8, 1.9, 1.8], fov: 50 },
  answer:    { set: 'net', c0: [16.2, 3.6, 8.4], c1: [15.6, 3.4, 7.4], l0: [15, 1.9, 0.8], l1: [15, 1.9, 0.8], fov: 50 },
  shutdown:  { set: 'net', c0: [15.6, 1.4, 7.4], c1: [15.2, 1.3, 6.6], l0: [15, 0.9, 3.5], l1: [15, 0.8, 3.5], fov: 44 },
  lever:     { set: 'net', c0: [27.4, 1.4, 8.4], c1: [28.6, 2.0, 7.2], l0: [30, 3.1, 0], l1: [30, 3.0, 0], fov: 48 },
  globeStop: { set: 'globe', orbit: { c: [0, 0, 0], r0: 19, r1: 22, a0: 0.4, a1: 0.9, h0: 1, h1: 3 }, fov: 44 },
  realize:   { set: 'room', c0: [-0.4, 2.25, -2.45], c1: [-0.15, 2.2, -2.4], l0: [0, 1.68, -0.3], l1: [0, 1.7, -0.3], fov: 62 },
  leanBack:  { set: 'room', c0: [1.2, 2.6, -2.4], c1: [1.0, 2.95, -2.45], l0: [0, 1.5, -0.3], l1: [0, 1.45, -0.3], fov: 66 },
  wardCalm:  { set: 'net', c0: [-3, 6.5, 8], c1: [3, 6.0, 7], l0: [0, 0, -5], l1: [0, 0, -5], fov: 50 },
  endNote:   { set: 'ward', c0: [-3.3, 1.45, 1.9], c1: [-2.75, 1.32, 1.25], l0: [-1.7, 1.45, -0.2], l1: [-1.7, 1.5, -0.2], fov: 50 },
};
function shotAt(t) {
  const sh = window.SHOTS; let cur = sh[sh.length - 1], idx = sh.length - 1;
  if (t < sh[0].start) return { name: sh[0].shot, p: 0, local: 0, s: sh[0], idx: 0 };
  for (let i = 0; i < sh.length; i++) { const s = sh[i]; if (t >= s.start && t < s.start + s.dur) { cur = s; idx = i; break; } }
  return { name: cur.shot, p: clamp((t - cur.start) / cur.dur), local: t - cur.start, s: cur, idx };
}
const tStart = n => { const s = window.SHOTS.find(x => x.shot === n); return s ? s.start : 0; };
const tDur = n => { const s = window.SHOTS.find(x => x.shot === n); return s ? s.dur : 1; };
const tEnd = n => tStart(n) + tDur(n);

function render(t) {
  const { name, p, local } = shotAt(t);
  const sh = S[name] || S.ward;
  for (const k in SETS) SETS[k].visible = k === sh.set;
  const pulse = 0.5 + 0.5 * Math.sin(t * 9);
  sky.visible = stars.visible = false; scene.fog = null; scene.background = new THREE.Color(0x000000); redL.intensity = 0; warmL.intensity = 0;
  amb.color.set(0xffffff); amb.intensity = 0.85; key.color.set(0xffffff); key.intensity = 1.5; key.position.set(4, 10, 8);
  // global story clocks
  const tLock0 = tStart('ward'), tLock1 = tEnd('nurse');
  const tStopped = tStart('globeStop') + tDur('globeStop') * 0.2;
  // ================= WARD =================
  if (sh.set === 'ward') {
    scene.background = new THREE.Color(0x10181c);
    amb.color.set(0xd8f0f0); amb.intensity = 0.7; key.color.set(0xf0f8ff); key.intensity = 1.0; key.position.set(-3, 8, 6);
    drawRansom(name === 'timer' ? 3 + local * 1 : t * 1);
    const pre = name === 'ward' || name === 'nurse';
    WMON.forEach((m, i) => { let red = true;
      if (name === 'ward') red = p > 0.15 + i * 0.16;
      if (name === 'nurse') red = i !== 3 || p > 0.35;
      m.scr.material.map = red ? RANSOM.t : NORM.t; });
    const anyRed = name !== 'ward' || p > 0.15;
    redL.color.set(0xff2a2a); redL.position.set(name === 'nurse' ? 2.4 : -1, 1.4, 0.6); redL.intensity = anyRed ? (name === 'nurse' ? (p > 0.35 ? 3 : 0) : 1.2) * (0.85 + 0.15 * pulse) : 0; redL.distance = 7;
    warmL.color.set(0xffb060); warmL.position.set(0, 3.5, 3); warmL.intensity = 2.5;
    NURSES.forEach(({ b, x }, i) => {
      b.g.visible = !(sh.hideNurse === 1 && i === 1) && !(name === 'ransom' || name === 'endNote') || (i !== 1 && i !== 0);
      b.g.position.set(x, -0.35, DESK_Z + 1.05); b.g.rotation.y = Math.PI; b.feet.forEach(f => f.visible = false);
      let o = { t, expr: 'focus', blinkOff: i * 0.6, armL: [-1.1 + Math.sin(t * 9 + i) * 0.1, -0.15], armR: [-1.1 + Math.cos(t * 11 + i) * 0.1, 0.15], lean: 0.1 };
      const mine = name === 'ward' ? p > 0.15 + (i) * 0.16 : true;
      if (name === 'ward' && mine) o = { t, expr: 'shock', blinkOff: i, armL: [-0.4, -0.3], armR: [-0.4, 0.3], lean: -0.15 };
      if (name === 'nurse' && i === 3) { const k = ease((p - 0.38) / 0.18); o = { t, expr: k > 0.2 ? 'shock' : 'focus', blinkOff: 0.3, armL: [-1.1 - 1.5 * k, -0.15 - 0.5 * k], armR: [-1.1 - 1.5 * k, 0.15 + 0.5 * k], lean: 0.1 - 0.35 * k, sweat: k > 0.6 };
        if (k < 0.05) { o.armL[0] += Math.sin(t * 14) * 0.15; o.armR[0] += Math.cos(t * 13) * 0.15; }
        b.g.position.z = DESK_Z + 1.05 + 0.4 * k; b.g.position.y = -0.35 + 0.35 * k; }
      if (name === 'staff') { const k = ease((p - 0.05 - i * 0.06) / 0.25); b.g.position.y = -0.35 + 0.35 * k; b.g.position.z = DESK_Z + 1.05 + 0.3 * k;
        o = { t, expr: i % 2 ? 'worry' : 'shock', blinkOff: i, armL: i === 2 ? [-2.7 * k, -0.6] : [-0.5 * k, -0.3], armR: i === 2 ? [-2.7 * k, 0.6] : i === 3 ? [-2.4 * k, 0.4] : [-0.5, 0.3], turn: Math.sin(t * 2 + i) * 0.2 * k, sweat: i === 1, talk: i === 0 ? 0.5 + 0.5 * Math.sin(t * 14) : 0 }; }
      if (name === 'ransom' || name === 'endNote') o = { t, expr: 'shock', blinkOff: i, armL: [-0.4, -0.3], armR: [-0.4, 0.3], lean: -0.1 };
      pose(b, o);
    });
    DOC.g.visible = name === 'staff' || name === 'ward';
    if (name === 'staff') { const x = lerp(3.5, -0.2, ease(p)); DOC.g.position.set(x, 0, DESK_Z + 2.6); DOC.g.rotation.y = -Math.PI / 2 + 0.6; pose(DOC, { t, expr: 'worry', walk: t * 12, talk: 0.5 + 0.5 * Math.sin(t * 12) }); }
    else { DOC.g.position.set(lerp(-7, -2, p), 0, DESK_Z + 2.4); DOC.g.rotation.y = Math.PI / 2; pose(DOC, { t, expr: 'worry', walk: t * 11 }); }
  }
  // ================= HOSPITAL EXTERIOR =================
  if (sh.set === 'hospital') {
    sky.visible = true; setSky(0x5a7aa8, 0x9ab8d8, 0xdce8f0); scene.fog = new THREE.Fog(0xc8d8e4, 60, 400);
    amb.intensity = 0.95; key.color.set(0xfff4e0); key.intensity = 1.6; key.position.set(30, 50, 40);
    HWIN.forEach((w, i) => { const red = name !== 'hospital' ? true : rnd(i + 3) < p * 1.3 - 0.1; w.material.color.set(red ? (Math.sin(t * 6 + i) > -0.3 ? 0xff3b30 : 0xb01818) : 0x8fb8d8); });
    DIVERT.visible = (name === 'ambulance' || name === 'erDoor') && Math.sin(t * 7) > -0.4;
    AMB.visible = true; const blink = Math.sin(t * 22) > 0;
    AMBL[0].material.color.set(blink ? 0x6aa0ff : 0x0a1a60); AMBL[1].material.color.set(!blink ? 0x6aa0ff : 0x0a1a60); ambLight.intensity = name !== 'hospital' ? 25 : 0;
    if (name === 'ambulance') { const k = ease(p); const a = k * 1.3; AMB.position.set(9 + Math.sin(a) * 6 * k, 0, -1 + k * 7); AMB.rotation.y = a; }
    else { AMB.position.set(9, 0, -1); AMB.rotation.y = 0.2; }
  }
  // ================= GLOBE =================
  if (sh.set === 'globe') {
    stars.visible = true; scene.background = new THREE.Color(0x02030a);
    amb.color.set(0x8aa8ff); amb.intensity = 0.7; key.color.set(0xffffff); key.intensity = 1.6; key.position.set(20, 15, 25);
    EARTH.rotation.y = -0.3 + t * 0.08;
    const spread = name === 'globe' ? 0.55 + p * 0.5 : 1.05;
    const stopK = name === 'globeStop' ? ease((p - 0.25) / 0.4) : 0;
    INF.forEach(({ m, d }, i) => { const on = d < spread; m.visible = on; if (!on) return; const age = spread - d;
      m.scale.setScalar(clamp(age * 12) * (1 + (stopK < 0.5 ? 0.3 * Math.sin(t * 8 + i) : 0)));
      m.material.color.set(new THREE.Color(0xff3b30).lerp(new THREE.Color(0xffe680), stopK)); });
    RING.visible = name === 'globeStop'; const rk = clamp((p - 0.2) / 0.6); RING.scale.setScalar(1 + rk * 0.6); RING.material.opacity = (1 - rk) * 0.9; RING.lookAt(camera.position);
    lbl150.visible = name === 'globe' && p > 0.15; lbl150.position.set(0, 5.6, 0);
    lblStop.visible = name === 'globeStop' && p > 0.3; lblStop.position.set(0, -7.0, 0);
  }
  // ================= NET =================
  if (sh.set === 'net') {
    scene.background = new THREE.Color(0x020806); scene.fog = new THREE.Fog(0x020806, 14, 55); amb.color.set(0xc8ffe0); amb.intensity = 0.9; key.intensity = 1.3;
    let spread = -1; // how far the infection has reached (grid distance units)
    if (name === 'netWide') spread = p * 6; if (name === 'unpatched') spread = 2 + p * 6; if (name === 'wardCalm') spread = 3.2;
    if (name === 'patch') spread = -1;
    NPC.forEach((c, i) => { let red = c.d < spread && !(c.patched && name !== 'netWide');
      if (name === 'patch') red = false;
      c.m.material.color.set(red ? (Math.sin(t * 10 + i) > -0.5 ? 0xff3b30 : 0xa01010) : (name === 'wardCalm' && c.d >= spread ? 0x3dff8a : 0x3dff8a));
      c.g.position.y = red && c.d > spread - 0.4 ? Math.sin(clamp((spread - c.d) / 0.4) * Math.PI) * 0.25 : 0; });
    // packets travel on links from infected to clean
    PACKETS.forEach((m, j) => { m.visible = false; if (!(name === 'netWide' || name === 'unpatched')) return; const L = LINKS[(j * 7) % LINKS.length]; let [a, b] = L; if (a.d > b.d) [a, b] = [b, a];
      if (!(a.d < spread)) return; const q = ((t * 1.6 + j * 0.37) % 1); m.visible = true; m.position.set(lerp(a.x, b.x, q), 0.25 + Math.sin(q * Math.PI) * 0.6, lerp(a.z, b.z, q)); });
    // virus creature
    VIR.visible = ['virus', 'jump', 'check', 'answer', 'shutdown', 'wardCalm', 'netWide'].includes(name);
    let vSleep = 0, vSquish = 1;
    VIR.rotation.set(0, 0, 0); VIR.scale.set(1, 1, 1);
    if (name === 'virus') { VIR.position.set(0, 1.1 + Math.abs(Math.sin(t * 5)) * 0.35, 3); VIR.rotation.y = Math.sin(t * 2) * 0.3; VIR.rotation.z = Math.sin(t * 5) * 0.1; }
    if (name === 'netWide') { const q = clamp(p * 1.1); VIR.position.set(lerp(0, 2.2, q), 0.9 + Math.abs(Math.sin(q * Math.PI * 4)) * 1.2, lerp(1, -9, q)); VIR.scale.setScalar(0.6); }
    if (name === 'jump') { const k = ease(p); VIR.position.set(0, 0.95 + Math.abs(Math.sin(k * Math.PI * 2)) * 0.4 * (1 - k), lerp(8.2, 4.4, k)); const sq = Math.exp(-Math.pow((VIR.position.z - 6) / 0.6, 2)); VIR.scale.set(1 - 0.35 * sq, 1 - 0.3 * sq, 1 + 0.4 * sq); VIR.position.y -= 0.25 * sq; VIR.rotation.x = 0.2; }
    if (name === 'check' || name === 'answer') { VIR.position.set(15, 1.0 + Math.abs(Math.sin(t * 4)) * 0.15, 3.5); VIR.rotation.x = -0.35; }
    if (name === 'shutdown') { const k = ease((p - 0.1) / 0.6); vSleep = k; VIR.position.set(15, 1.0 - 0.45 * k, 3.5); VIR.rotation.z = 0.3 * k; }
    if (name === 'wardCalm') { vSleep = 1; VIR.position.set(1.1, 0.6, -2.4); VIR.scale.setScalar(0.7); VIR.rotation.z = 0.3; }
    virBody.color.set(new THREE.Color(0xe0241c).lerp(new THREE.Color(0x5a5a60), vSleep)); virSpikeM.color.set(new THREE.Color(0xff5a3a).lerp(new THREE.Color(0x7a7a80), vSleep));
    VIR.children.forEach(c => { if (c.children[0] && c.children[0].geometry && c.children[0].geometry.type === 'ConeGeometry') c.scale.setScalar(1 - 0.45 * vSleep); });
    VEYES.forEach(({ w, p: pu, br }, i) => { const open = 1 - vSleep * 0.92; w.scale.set(1, open, 1); pu.scale.set(1, open, 1);
      pu.position.y = 0.1 + (name === 'check' || name === 'answer' ? 0.06 : 0); br.rotation.z = (i ? 1 : -1) * 0.45 * (1 - vSleep); });
    VMOUTH.scale.set(1 - 0.5 * vSleep, 1, 1);
    WALLG.visible = name === 'jump';
    FIX.visible = name === 'patch'; LATER.visible = name === 'patch' && p > 0.45;
    if (name === 'patch') { const k = ease(p / 0.5); FIX.position.set(0, lerp(3.4, 1.9, k) + (p > 0.5 ? Math.abs(Math.sin((p - 0.5) * 12)) * 0.4 * (1 - p) : 0), 0.9); FIX.rotation.y = t * 0.8; LATER.position.set(0, 1.25, 0.6); LATER.scale.set(2.6 * (1 + 0.04 * pulse), 0.52 * (1 + 0.04 * pulse), 1); }
    ADDRS.visible = ['addrHook', 'addr', 'check', 'answer', 'shutdown'].includes(name);
    ADDRS.position.set(15, 2.6, 0); ADDRS.rotation.set(0, 0, 0);
    drawAddr(name === 'addrHook' ? 'price' : name === 'addr' ? 'free' : name === 'check' ? 'q' : 'on');
    PING.visible = PINGLINE.visible = name === 'check' || name === 'answer';
    if (PING.visible) { const A = V3(15, 1.6, 3.2), B = V3(15, 2.0, 0.1); let q = name === 'check' ? clamp((p - 0.15) / 0.6) : 1 - clamp(p / 0.5);
      PING.position.copy(A.clone().lerp(B, q)); PING.material.color.set(name === 'answer' ? 0x3dff8a : 0xffd23d);
      const mid = A.clone().lerp(PING.position, 0.5); PINGLINE.position.copy(mid); PINGLINE.scale.set(1, Math.max(0.01, A.distanceTo(PING.position)), 1);
      PINGLINE.quaternion.setFromUnitVectors(V3(0, 1, 0), PING.position.clone().sub(A).normalize()); PINGLINE.material.color.set(name === 'answer' ? 0x3dff8a : 0xffd23d); }
    // lever
    const off = name === 'switchHook' ? ease((p - 0.3) / 0.25) : name === 'lever' ? ease((p - 0.35) / 0.2) : 0;
    LEVARM.rotation.x = lerp(0.6, Math.PI - 0.6, off);
    LEVLAMP.material.color.set(off > 0.5 ? 0x3dff8a : (pulse > 0.5 ? 0xff3b30 : 0x601010));
    if (name === 'switchHook' || name === 'lever') { redL.color.set(off > 0.5 ? 0x3dff8a : 0xff3b30); redL.position.set(30, 4, 2.5); redL.intensity = 5; redL.distance = 12; }
    // trust grid
    TBLD.forEach((b, i) => { const hit = b.hit && p > 0.2 + [0, 4, 8].indexOf(i) * 0.15; b.mat.color.set(hit ? (pulse > 0.4 ? 0xff3b30 : 0xb01818) : 0xd9d2c4); b.cm.color.set(hit ? 0xffffff : 0xd8241c); b.g.position.y = hit ? Math.abs(Math.sin(t * 8 + i)) * 0.08 : 0; });
    lbl13.visible = name === 'trusts' && p > 0.6;
  }
  // ================= ROOM =================
  if (sh.set === 'room') {
    scene.background = new THREE.Color(0x111622);
    amb.color.set(0xc8d4ff); amb.intensity = 0.6; key.color.set(0xfff0d8); key.intensity = 1.1; key.position.set(-8, 6, 3);
    warmL.color.set(0xffc880); warmL.position.set(1.6, 2.4, -1.4); warmL.intensity = 3; warmL.distance = 8;
    const sat = !['doorIn'].includes(name) && !(name === 'sitDown' && p < 0.55);
    screenGlow.intensity = sat ? 3.5 : 0.5;
    drawCode(t, name === 'codeZoom' ? clamp((p - 0.3) / 0.3) : name === 'screens' ? 0 : 1);
    drawBuy(name === 'buy' ? p * 0.75 : name === 'click' ? 0.6 + p * 0.4 : 1);
    drawMap(name === 'trackMap' ? 0.3 + p * 0.5 : name === 'realize' || name === 'leanBack' ? 0.85 : 0.2, name === 'realize' || name === 'leanBack');
    RMON.forEach((m, i) => { m.scr.material.color.set(sat || i === 0 ? 0xffffff : 0x222222); });
    CHAIR.position.set(0, 0, -0.25); CHAIR.rotation.y = 0;
    HERO.g.visible = !sh.hideHero; HERO.feet.forEach(f => f.visible = true);
    if (name === 'doorIn') { const k = ease(p); const P = lerp3([3.3, 0, 5.6], [0.6, 0, 0.6], k); HERO.g.position.set(...P); HERO.g.rotation.y = Math.atan2(0.6 - 3.3, 0.6 - 5.6) ;
      pose(HERO, { t, expr: 'happy', walk: t * 11, talk: 0 }); CHAIR.rotation.y = 0.6; }
    else if (name === 'sitDown') { const k = ease(p / 0.5), k2 = ease((p - 0.45) / 0.3); HERO.g.position.set(lerp(0.6, 0, k), lerp(0, 0.38, k2), lerp(0.6, -0.25, k)); HERO.g.rotation.y = lerp(-2.6, -Math.PI, k) ;
      if (k2 > 0.3) HERO.feet.forEach(f => f.visible = false); CHAIR.rotation.y = lerp(0.6, 0, k);
      pose(HERO, { t, expr: k2 > 0.5 ? 'focus' : 'happy', walk: k < 0.95 ? t * 11 : null, armL: k2 > 0.5 ? [-1.0, -0.15] : undefined, armR: k2 > 0.5 ? [-1.0, 0.15] : undefined }); }
    else { HERO.g.position.set(0, 0.38, -0.25); HERO.g.rotation.y = Math.PI; HERO.feet.forEach(f => f.visible = false);
      let o = { t, expr: 'focus', armL: [-1.1 + Math.sin(t * 10) * 0.12, -0.12], armR: [-1.1 + Math.cos(t * 12) * 0.12, 0.12], lean: 0.12 };
      if (name === 'heroHook') o = { t, expr: 'focus', armL: [-1.1 + Math.sin(t * 10) * 0.12, -0.12], armR: [-1.1 + Math.cos(t * 12) * 0.12, 0.12], lean: 0.08, nod: 0.12, turn: Math.sin(t * 1.5) * 0.08 };
      if (name === 'screens') o = { t, expr: 'focus', armL: [-1.1 + Math.sin(t * 10) * 0.12, -0.12], armR: [-1.1, 0.4], lean: 0.15, turn: 0.35, nod: 0.05 };
      if (name === 'click') { const c = Math.max(0, Math.sin(t * 9)) * (p > 0.5 ? 1 : 0); o = { t, expr: p > 0.55 ? 'happy' : 'focus', armL: [-1.0, -0.12], armR: [-1.25 + c * 0.12, 0.25], lean: 0.12, turn: 0.15, talk: 0 }; MOUSE.position.y = 1.03 - c * 0.01; }
      if (name === 'realize') { const k = ease((p - 0.15) / 0.3), g = ease((p - 0.6) / 0.25); o = { t, expr: g > 0.4 ? 'happy' : k > 0.2 ? 'shock' : 'focus', armL: [-1.0 - 1.6 * k, -0.15 - 0.4 * k], armR: [-1.0 - 1.6 * k, 0.15 + 0.4 * k], lean: 0.1 - 0.25 * k, talk: g * 0.6 }; }
      if (name === 'leanBack') { const k = ease(p / 0.5); o = { t, expr: 'happy', armL: [-2.9 * k - 0.2, -0.7 * k], armR: [-2.9 * k - 0.2, 0.7 * k], lean: -0.3 * k, nod: -0.15 * k, talk: 0 }; CHAIR.rotation.y = Math.sin(t * 1.2) * 0.25 * k; HERO.g.rotation.y = Math.PI + CHAIR.rotation.y; }
      pose(HERO, o); }
  }
  // ================= STREET =================
  if (sh.set === 'street') {
    sky.visible = true; setSky(0x3a78d0, 0x7ab4ec, 0xe0f0fa); scene.fog = new THREE.Fog(0xd0e4f2, 40, 300);
    amb.intensity = 1.0; key.color.set(0xfff0d8); key.intensity = 1.7; key.position.set(20, 30, 25);
    const k = p; const x = lerp(-11, -4.4, k); WALKER.g.position.set(x, 0.1, -1.6); WALKER.g.rotation.y = Math.PI / 2 + (k > 0.85 ? -ease((k - 0.85) / 0.15) * 1.3 : 0);
    pose(WALKER, { t, expr: 'happy', walk: t * 10.5, talk: 0 });
    street.children.forEach(c => { if (c.userData.gull != null) { const i = c.userData.gull; c.position.x = -12 + i * 5 + Math.sin(t * 0.7 + i) * 2; c.position.y = 9 + Math.sin(t * 3 + i) * 0.4; } });
  }
  // ----- camera -----
  const k = ease(p);
  if (sh.orbit) { const o = sh.orbit, a = lerp(o.a0, o.a1, k), r = lerp(o.r0, o.r1, k); camera.position.set(o.c[0] + Math.sin(a) * r, o.c[1] + lerp(o.h0, o.h1, k), o.c[2] + Math.cos(a) * r); camera.lookAt(...o.c); }
  else if (sh.track) { const wx = WALKER.g.position.x; camera.position.set(wx + 3.6 - p * 1.2, 1.9, 5.2); camera.lookAt(wx + 0.4, 1.6, -2.4); }
  else { camera.position.set(...lerp3(sh.c0, sh.c1, k)); camera.lookAt(...lerp3(sh.l0, sh.l1, k)); }
  const shakeAmt = ['nurse', 'switchHook', 'lever', 'staff'].includes(name) && p > 0.35 && p < 0.6 ? 0.02 : 0.003;
  camera.position.x += Math.sin(t * 1.7) * 0.01 + Math.sin(t * 37) * shakeAmt; camera.position.y += Math.sin(t * 2.3 + 1) * 0.01 + Math.cos(t * 41) * shakeAmt;
  camera.fov = sh.fov ?? 46; camera.updateProjectionMatrix();
  renderer.render(scene, camera);
}
window.FILM = { render };
Promise.all([document.fonts.load('700 40px "Space Grotesk"'), document.fonts.load('600 30px Inter'), document.fonts.load('500 20px "JetBrains Mono"')]).then(() => { ransomKey = ''; drawRansom(0); window.FILM_READY = true; });
