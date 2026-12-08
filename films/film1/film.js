// futur.efeed story film #1 — "The day a machine beat the champion" (Deep Blue, 1997).
// Two cel-shaded sets: a night city (around x=500) and the match hall (around the origin).
// window.FILM.render(t) draws one frame; window.SHOTS / window.WORDS are injected.
import * as THREE from '/render/node_modules/three/build/three.module.js';

const W = 1080, H = 1920;
const canvas = document.getElementById('gl');
const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, preserveDrawingBuffer: true });
renderer.setPixelRatio(1); renderer.setSize(W, H, false);
renderer.outputColorSpace = THREE.SRGBColorSpace;
const scene = new THREE.Scene(); scene.background = new THREE.Color(0x0a0d1c);
scene.fog = new THREE.Fog(0x0a0d1c, 60, 420);
const camera = new THREE.PerspectiveCamera(42, W / H, 0.1, 1200);

const amb = new THREE.AmbientLight(0xbfc8ff, 0.75); scene.add(amb);
const key = new THREE.DirectionalLight(0xffffff, 2.0); key.position.set(4, 10, 8); scene.add(key);

const ramp = new THREE.DataTexture(new Uint8Array([80, 80, 80, 255, 165, 165, 165, 255, 255, 255, 255, 255]), 3, 1);
ramp.minFilter = ramp.magFilter = THREE.NearestFilter; ramp.needsUpdate = true;
const toon = (c, extra = {}) => new THREE.MeshToonMaterial({ color: c, gradientMap: ramp, ...extra });
const flat = c => new THREE.MeshBasicMaterial({ color: c, toneMapped: false });
const INK = new THREE.MeshBasicMaterial({ color: 0x07070c, side: THREE.BackSide });
function inked(geo, mat, k, parent) {
  const g = new THREE.Group(); g.add(new THREE.Mesh(geo, mat));
  const o = new THREE.Mesh(geo, INK); o.scale.setScalar(k); g.add(o); if (parent) parent.add(g); return g;
}
const rnd = i => { const x = Math.sin(i * 127.1 + 3.7) * 43758.5453; return x - Math.floor(x); };
const ease = x => x < 0 ? 0 : x > 1 ? 1 : x * x * (3 - 2 * x);
const lerp = (a, b, k) => a + (b - a) * k;
const lerp3 = (a, b, k) => [lerp(a[0], b[0], k), lerp(a[1], b[1], k), lerp(a[2], b[2], k)];

// ---------- bean characters ----------
function bean(bodyColor, o = {}) {
  const g = new THREE.Group();
  const body = inked(new THREE.CapsuleGeometry(0.5, 0.75, 12, 24), toon(bodyColor), 1.05, g); body.position.y = 0.9;
  const face = new THREE.Group(); face.position.set(0, 1.33, 0.52); g.add(face);
  const skinPatch = new THREE.Mesh(new THREE.CircleGeometry(0.36, 32), toon(o.skin ?? 0xf4e8dc)); skinPatch.position.z = -0.02; face.add(skinPatch);
  const eyes = [];
  for (const sx of [-1, 1]) {
    const w = new THREE.Mesh(new THREE.CircleGeometry(0.1, 20), flat(0xffffff)); w.position.set(sx * 0.13, 0.05, 0.01); face.add(w);
    const p = new THREE.Mesh(new THREE.CircleGeometry(0.05, 16), flat(0x111111)); p.position.set(sx * 0.13, 0.04, 0.02); face.add(p);
    const brow = new THREE.Mesh(new THREE.PlaneGeometry(0.14, 0.03), flat(0x2a1d14)); brow.position.set(sx * 0.13, 0.19, 0.02); brow.rotation.z = sx * -0.1; face.add(brow);
    eyes.push({ w, p, brow, sx });
  }
  const mouth = new THREE.Mesh(new THREE.CircleGeometry(0.06, 20), flat(0x3a1414)); mouth.scale.set(1.3, 0.35, 1); mouth.position.set(0, -0.14, 0.02); face.add(mouth);
  if (o.hair) { const h = inked(new THREE.SphereGeometry(0.42, 24, 16, 0, Math.PI * 2, 0, Math.PI / 2.4), toon(o.hair), 1.04, g); h.position.y = 1.5; h.scale.set(1.12, 0.7, 1.08); }
  if (o.tie) { const t = new THREE.Mesh(new THREE.PlaneGeometry(0.1, 0.42), flat(o.tie)); t.position.set(0, 0.82, 0.51); g.add(t);
    const c = new THREE.Mesh(new THREE.CircleGeometry(0.17, 3), flat(0xf5f5f5)); c.rotation.z = Math.PI; c.position.set(0, 1.0, 0.505); g.add(c); }
  const arms = [];
  for (const sx of [-1, 1]) {
    const piv = new THREE.Group(); piv.position.set(sx * 0.5, 1.0, 0); g.add(piv);
    const a = inked(new THREE.CapsuleGeometry(0.1, 0.35, 6, 10), toon(bodyColor), 1.12, piv); a.position.y = -0.25;
    const hnd = inked(new THREE.SphereGeometry(0.11, 12, 10), toon(o.skin ?? 0xf4e8dc), 1.12, piv); hnd.position.y = -0.48;
    piv.rotation.z = sx * 0.25; arms.push(piv);
  }
  return { g, face, eyes, mouth, arms };
}
function setExpr(b, e, t, talk = 0) {
  const bp = (t % 3.1) / 3.1, blink = bp > 0.95 ? 0.1 : 1;
  for (const { w, p, brow, sx } of b.eyes) {
    const big = e === 'shock' ? 1.35 : 1; w.scale.set(big, big * blink, 1); p.scale.set(e === 'shock' ? 0.8 : 1, blink, 1);
    brow.position.y = e === 'shock' ? 0.27 : e === 'sad' ? 0.2 : 0.19; brow.rotation.z = sx * (e === 'sad' ? 0.35 : e === 'focus' ? 0.25 : -0.1);
  }
  if (e === 'shock') b.mouth.scale.set(0.9, 1.1, 1);
  else if (e === 'sad') b.mouth.scale.set(1.3, 0.25, 1);
  else b.mouth.scale.set(1.3, 0.35 + talk * 0.8, 1);
}

// ---------- the city (around x = 500) ----------
const CX = 500;
const city = new THREE.Group(); city.position.x = CX; scene.add(city);
const winCanvas = document.createElement('canvas'); winCanvas.width = 64; winCanvas.height = 128;
{ const c = winCanvas.getContext('2d'); c.fillStyle = '#1a2246'; c.fillRect(0, 0, 64, 128);
  for (let y = 0; y < 16; y++) for (let x = 0; x < 4; x++) { c.fillStyle = rnd(x * 31 + y * 7) > 0.55 ? (rnd(x + y * 13) > 0.85 ? '#c6ff3d' : '#ffd27a') : '#0f1530'; c.fillRect(4 + x * 15, 3 + y * 8, 8, 5); } }
const winTex = new THREE.CanvasTexture(winCanvas); winTex.wrapS = winTex.wrapT = THREE.RepeatWrapping; winTex.magFilter = THREE.NearestFilter;
const bMat = new THREE.MeshBasicMaterial({ map: winTex });
const ground = new THREE.Mesh(new THREE.PlaneGeometry(900, 900), toon(0x0d1124)); ground.rotation.x = -Math.PI / 2; city.add(ground);
const blds = [];
for (let i = 0; i < 260; i++) {
  const gx = (i % 20) - 10, gz = Math.floor(i / 20) - 8; if (Math.abs(gx) < 1 && Math.abs(gz) < 1) continue;
  const h = 8 + rnd(i) * 34 * (1 - Math.min(1, Math.hypot(gx, gz) / 16)) + rnd(i + 5) * 6;
  const w = 6 + rnd(i + 9) * 5, d = 6 + rnd(i + 17) * 5;
  const geo = new THREE.BoxGeometry(w, h, d); const uv = geo.attributes.uv;
  for (let k = 0; k < uv.count; k++) uv.setXY(k, uv.getX(k) * w / 12, uv.getY(k) * h / 12);
  const m = new THREE.Mesh(geo, bMat); m.position.set(gx * 14 + (rnd(i + 2) - 0.5) * 3, h / 2, gz * 14 + (rnd(i + 3) - 0.5) * 3); city.add(m); blds.push(m);
}
// the tower with the lit 35th floor
const tower = new THREE.Group(); city.add(tower);
{ const geo = new THREE.BoxGeometry(10, 48, 10); const uv = geo.attributes.uv; for (let k = 0; k < uv.count; k++) uv.setXY(k, uv.getX(k) * 10 / 12, uv.getY(k) * 48 / 12);
  const m = new THREE.Mesh(geo, bMat); m.position.y = 24; tower.add(m);
  const band = new THREE.Mesh(new THREE.BoxGeometry(10.3, 1.4, 10.3), flat(0xc6ff3d)); band.position.y = 35; tower.add(band);
  const top = new THREE.Mesh(new THREE.ConeGeometry(2, 6, 4), toon(0x2a3360)); top.position.y = 51; top.rotation.y = Math.PI / 4; tower.add(top); }
const starGeo = new THREE.BufferGeometry(); const sp = [];
for (let i = 0; i < 600; i++) { const a = rnd(i) * Math.PI * 2, e = 0.15 + rnd(i + 99) * 1.2; sp.push(CX + Math.cos(a) * 380 * Math.cos(e), 380 * Math.sin(e), Math.sin(a) * 380 * Math.cos(e)); }
starGeo.setAttribute('position', new THREE.Float32BufferAttribute(sp, 3));
scene.add(new THREE.Points(starGeo, new THREE.PointsMaterial({ color: 0xffffff, size: 1.6, sizeAttenuation: false, fog: false })));
const moon = new THREE.Mesh(new THREE.CircleGeometry(14, 32), new THREE.MeshBasicMaterial({ color: 0xf3f0d8, fog: false })); moon.position.set(CX + 120, 150, -320); scene.add(moon);

// ---------- the match hall (around the origin) ----------
const hall = new THREE.Group(); scene.add(hall);
const hfloor = new THREE.Mesh(new THREE.PlaneGeometry(40, 40), toon(0x2a2340)); hfloor.rotation.x = -Math.PI / 2; hall.add(hfloor);
const stage = inked(new THREE.CylinderGeometry(4.2, 4.4, 0.3, 48), toon(0x3b335c), 1.01, hall); stage.position.y = 0.15;
const backWall = new THREE.Mesh(new THREE.PlaneGeometry(40, 16), toon(0x1c1830)); backWall.position.set(0, 8, -7.8); hall.add(backWall);
// scoreboard
const sbCanvas = document.createElement('canvas'); sbCanvas.width = 1024; sbCanvas.height = 400;
const sbTex = new THREE.CanvasTexture(sbCanvas); sbTex.colorSpace = THREE.SRGBColorSpace;
let sbLast = '';
function drawScore(a, b, sub) {
  const k = a + b + sub; if (k === sbLast) return; sbLast = k;
  const c = sbCanvas.getContext('2d'); c.fillStyle = '#0b0b10'; c.fillRect(0, 0, 1024, 400);
  c.strokeStyle = '#c6ff3d'; c.lineWidth = 10; c.strokeRect(10, 10, 1004, 380);
  c.textAlign = 'center'; c.fillStyle = '#9a9aa6'; c.font = '700 44px Space Grotesk, sans-serif';
  c.fillText('KASPAROV', 260, 105); c.fillText('DEEP BLUE', 764, 105);
  c.fillStyle = '#f5f5f7'; c.font = '700 170px Space Grotesk, sans-serif'; c.fillText(a, 260, 285); c.fillStyle = '#c6ff3d'; c.fillText(b, 764, 285);
  c.fillStyle = '#f5f5f7'; c.font = '700 120px Space Grotesk, sans-serif'; c.fillText(':', 512, 270);
  c.fillStyle = '#9a9aa6'; c.font = '600 38px Inter, sans-serif'; c.fillText(sub, 512, 360); sbTex.needsUpdate = true;
}
const sb = new THREE.Mesh(new THREE.PlaneGeometry(6.4, 2.5), new THREE.MeshBasicMaterial({ map: sbTex, toneMapped: false })); sb.position.set(0, 7.2, -7.7); hall.add(sb);
// glass wall + server room behind (z < -8)
const glass = new THREE.Mesh(new THREE.PlaneGeometry(14, 4.6), new THREE.MeshBasicMaterial({ color: 0x5aa9ff, transparent: true, opacity: 0.08 })); glass.position.set(0, 2.3, -7.75); hall.add(glass);
backWall.scale.set(1, 1, 1); backWall.position.y = 10.3; backWall.scale.y = 0.72;  // leave the glass gap at the bottom
const srvRoom = new THREE.Group(); hall.add(srvRoom);
const srvFloor = new THREE.Mesh(new THREE.PlaneGeometry(30, 14), toon(0x141a2e)); srvFloor.rotation.x = -Math.PI / 2; srvFloor.position.set(0, 0.01, -15); srvRoom.add(srvFloor);
const leds = [];
for (let r = 0; r < 2; r++) for (let i = 0; i < 9; i++) {
  const x = -10 + i * 2.5, z = r === 0 ? -10.5 : -15.5;
  const cab = inked(new THREE.BoxGeometry(2.0, 4.2, 1.4), toon(0x1d2236), 1.02, srvRoom); cab.position.set(x, 2.1, z);
  const fz = r === 0 ? z - 0.71 : z + 0.71, rot = r === 0 ? Math.PI : 0;
  for (let k = 0; k < 7; k++) {
    const led = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 0.08), flat(rnd(i * 7 + k + r * 50) > 0.6 ? 0xc6ff3d : 0x3d7bff));
    led.position.set(x, 0.8 + k * 0.48, fz); led.rotation.y = rot; srvRoom.add(led); leds.push({ m: led, c: led.material.color.clone(), i: r * 9 + i, k, ph: rnd(i * 13 + k + r) * 6 });
  }
}
const srvSign = document.createElement('canvas'); srvSign.width = 512; srvSign.height = 96;
{ const c = srvSign.getContext('2d'); c.fillStyle = '#0b0b10'; c.fillRect(0, 0, 512, 96); c.fillStyle = '#5aa9ff'; c.font = '700 64px Space Grotesk, sans-serif'; c.textAlign = 'center'; c.fillText('DEEP BLUE', 256, 72); }
const srvSignTex = new THREE.CanvasTexture(srvSign); srvSignTex.colorSpace = THREE.SRGBColorSpace;
const sign = new THREE.Mesh(new THREE.PlaneGeometry(4, 0.75), new THREE.MeshBasicMaterial({ map: srvSignTex, toneMapped: false })); sign.position.set(0, 5.0, -13); srvRoom.add(sign);
// table, chessboard, pieces
const table = inked(new THREE.BoxGeometry(2.6, 0.12, 1.8), toon(0x6b4a33), 1.02, hall); table.position.y = 1.15;
for (const [x, z] of [[-1.1, -0.7], [1.1, -0.7], [-1.1, 0.7], [1.1, 0.7]]) inked(new THREE.CylinderGeometry(0.06, 0.06, 0.85, 8), toon(0x3a2a1e), 1.1, hall).position.set(x, 0.72, z);
const board = new THREE.Group(); board.position.set(0, 1.23, 0); hall.add(board);
const SQ = 0.16;
for (let r = 0; r < 8; r++) for (let f = 0; f < 8; f++) {
  const s = new THREE.Mesh(new THREE.BoxGeometry(SQ, 0.03, SQ), toon((r + f) % 2 ? 0x8a5a3a : 0xf1d9b5)); s.position.set((f - 3.5) * SQ, 0, (r - 3.5) * SQ); board.add(s);
}
const pieceProfile = { p: [[0, 0], [0.05, 0], [0.05, 0.02], [0.03, 0.05], [0.022, 0.09], [0.04, 0.11], [0, 0.13]],
  k: [[0, 0], [0.06, 0], [0.06, 0.02], [0.035, 0.06], [0.03, 0.16], [0.05, 0.18], [0.03, 0.2], [0, 0.24]],
  q: [[0, 0], [0.06, 0], [0.06, 0.02], [0.035, 0.06], [0.028, 0.15], [0.05, 0.17], [0.035, 0.2], [0, 0.22]],
  r: [[0, 0], [0.055, 0], [0.055, 0.02], [0.04, 0.05], [0.04, 0.11], [0.055, 0.12], [0.055, 0.15], [0, 0.15]] };
const pieces = {};
function piece(type, white, f, r, id) {
  const pts = pieceProfile[type].map(([x, y]) => new THREE.Vector2(x, y));
  const m = inked(new THREE.LatheGeometry(pts, 16), toon(white ? 0xf5f0e6 : 0x22222a), 1.08, board);
  m.position.set((f - 3.5) * SQ, 0.015, (r - 3.5) * SQ); if (id) pieces[id] = m; return m;
}
// champion plays black from the +z side? keep it simple: white near the machine (-z), black near the champion (+z)
const back = ['r', 'p', 'p', 'q', 'k', 'p', 'p', 'r'];
for (let f = 0; f < 8; f++) { piece(back[f], true, f, 0, 'w' + f); piece('p', true, f, 1, f === 4 ? 'wp4' : null); piece('p', false, f, 6, f === 2 ? 'bp2' : null); piece(back[f], false, f, 7, 'b' + f); }
// the machine's side: monitor + operator
const monCanvas = document.createElement('canvas'); monCanvas.width = 512; monCanvas.height = 320;
const monTex = new THREE.CanvasTexture(monCanvas); monTex.colorSpace = THREE.SRGBColorSpace; let monLast = '';
function drawMon(text) { if (text === monLast) return; monLast = text; const c = monCanvas.getContext('2d'); c.fillStyle = '#0b1230'; c.fillRect(0, 0, 512, 320);
  c.fillStyle = '#5aa9ff'; c.font = '700 54px Space Grotesk, sans-serif'; c.textAlign = 'center'; c.fillText('DEEP BLUE', 256, 90);
  c.fillStyle = text === 'WIN' ? '#c6ff3d' : '#f5f5f7'; c.font = '700 ' + (text.length > 6 ? 44 : 90) + 'px Space Grotesk, sans-serif'; c.fillText(text, 256, 220); monTex.needsUpdate = true; }
const mon = new THREE.Group(); mon.position.set(-1.0, 1.25, -0.75); mon.rotation.y = 0.5; hall.add(mon);
inked(new THREE.BoxGeometry(0.9, 0.62, 0.06), toon(0x23232b), 1.04, mon).position.y = 0.45;
const monScr = new THREE.Mesh(new THREE.PlaneGeometry(0.82, 0.52), new THREE.MeshBasicMaterial({ map: monTex, toneMapped: false })); monScr.position.set(0, 0.45, 0.035); mon.add(monScr);
const operator = bean(0x3d6bff, { hair: 0x2b2118 }); operator.g.position.set(-0.5, 0.3, -1.45); hall.add(operator.g);
// the champion (generic cartoon bean in a dark suit)
const champ = bean(0x1f2440, { hair: 0x17110c, tie: 0xb3261e }); hall.add(champ.g);
const CHAMP_SEAT = [0, 0.3, 1.35]; champ.g.rotation.y = Math.PI;  // faces the board (-z)
// chairs
for (const z of [1.45, -1.55]) inked(new THREE.BoxGeometry(0.9, 0.1, 0.8), toon(0x2b2b38), 1.03, hall).position.set(0, 0.75, z);
// audience on the left, facing the stage
const crowd = []; const cols = [0xff7a59, 0x5aa9ff, 0xf5f5f7, 0x9b7bff, 0xffd166, 0x5cc28a, 0xe86fa8];
for (let row = 0; row < 3; row++) for (let i = 0; i < 7; i++) {
  const b = bean(cols[(i + row * 2) % cols.length], { hair: rnd(i + row * 9) > 0.4 ? 0x2b2118 : 0x8a5a2b });
  b.g.position.set(-7 - row * 1.6, row * 0.35, -4.5 + i * 1.5); b.g.rotation.y = Math.PI / 2; b.g.scale.setScalar(0.95); hall.add(b.g); crowd.push(b);
  const seat = inked(new THREE.BoxGeometry(1.0, 0.2 + row * 0.35, 1.1), toon(0x2b2b38), 1.02, hall); seat.position.set(-7 - row * 1.6, (0.2 + row * 0.35) / 2 - 0.0, -4.5 + i * 1.5);
}
const flashes = []; for (let i = 0; i < 6; i++) { const f = new THREE.Mesh(new THREE.CircleGeometry(0.45, 16), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0, toneMapped: false })); hall.add(f); flashes.push(f); }
const spot = new THREE.Mesh(new THREE.CircleGeometry(3.4, 48), new THREE.MeshBasicMaterial({ color: 0xfff6d8, transparent: true, opacity: 0.08 })); spot.rotation.x = -Math.PI / 2; spot.position.y = 0.32; hall.add(spot);

// ---------- shots ----------
// each: camera from/to and look from/to (eased over the shot)
const S = {
  city:    { c0: [CX - 30, 75, 150], c1: [CX - 6, 38, 34], l0: [CX, 30, 0], l1: [CX, 35, 0] },
  servers: { c0: [-11, 2.4, -13], c1: [-3, 2.2, -13], l0: [0, 2.0, -13], l1: [8, 2.2, -13] },
  champ:   { c0: [2.9, 2.3, -3.6], c1: [1.7, 2.2, -2.6], l0: [0, 1.6, 1.2], l1: [0, 1.7, 1.3] },
  board:   { c0: [0.5, 2.3, 1.1], c1: [0.3, 2.05, 0.8], l0: [0, 1.25, 0.05], l1: [0, 1.25, 0.05] },
  face:    { c0: [1.3, 2.3, -1.9], c1: [1.0, 2.2, -1.4], l0: [0, 1.6, 1.35], l1: [0, 1.65, 1.35] },
  score:   { c0: [0, 6.0, 8.5], c1: [0, 6.8, 5.0], l0: [0, 7.0, -7.7], l1: [0, 7.2, -7.7] },
  standup: { c0: [5.0, 2.4, -5.5], c1: [7.0, 2.4, -4.2], l0: [0.4, 1.4, 1.2], l1: [3.6, 1.3, 1.7] },
  win:     { c0: [5, 6.5, 11], c1: [3.5, 5.0, 8.5], l0: [-4, 2.0, -1.5], l1: [-3.5, 2.4, -2] },
  lights:  { c0: [-4, 2.6, -13], c1: [-9, 3.0, -13], l0: [4, 2.2, -13], l1: [4, 2.0, -13] },
  outro:   { c0: [CX - 8, 40, 36], c1: [CX - 60, 95, 190], l0: [CX, 35, 0], l1: [CX, 28, 0] },
};
function shotAt(t) {
  const sh = window.SHOTS; let cur = sh[sh.length - 1];
  for (const s of sh) if (t >= s.start && t < s.start + s.dur) { cur = s; break; }
  return { name: cur.shot, p: Math.min(1, Math.max(0, (t - cur.start) / cur.dur)), local: t - cur.start, s: cur };
}
function place(c, p) { const k = ease(p); const cp = lerp3(c.c0, c.c1, k), lp = lerp3(c.l0, c.l1, k); camera.position.set(...cp); camera.lookAt(...lp); }

function render(t) {
  const { name, p, local } = shotAt(t);
  const amp = window.AMP[Math.min(window.AMP.length - 1, Math.floor(t * 30))] || 0;
  // champion pose
  let cp = [...CHAMP_SEAT], expr = 'focus', handsUp = 0;
  const shotsBefore = n => window.SHOTS.findIndex(s => s.shot === n);
  const idx = window.SHOTS.findIndex(s => s.shot === name);
  if (name === 'board' && p > 0.55) { expr = 'shock'; handsUp = ease((p - 0.55) / 0.1); }
  if (name === 'score') expr = 'focus';
  if (name === 'standup') { const up = ease((local - 2.2) / 0.8); cp[1] = 0.3 + up * 0.35; const walk = ease((local - 3.0) / 2.2); cp[0] = walk * 4.5; cp[2] = 1.35 + walk * 0.4; expr = 'sad'; champ.g.rotation.y = Math.PI - up * Math.PI * 0.5; }
  else if (idx > shotsBefore('standup')) { cp = [99, 0, 99]; }
  else champ.g.rotation.y = Math.PI;
  champ.g.position.set(cp[0], cp[1] + (name === 'standup' && local > 3 ? Math.abs(Math.sin(local * 7)) * 0.06 : 0), cp[2]);
  setExpr(champ, expr, t);
  champ.arms[0].rotation.z = -0.25 - handsUp * 2.6; champ.arms[1].rotation.z = 0.25 + handsUp * 2.6;
  champ.g.rotation.z = name === 'champ' ? Math.sin(t * 1.2) * 0.03 : 0;
  // operator + crowd idle
  setExpr(operator, 'focus', t + 1.3); operator.g.position.y = 0.3 + Math.abs(Math.sin(t * 1.3)) * 0.01;
  crowd.forEach((b, i) => {
    const cheer = name === 'win' ? Math.max(0, Math.sin(t * 8 + i)) * 0.15 : 0;
    b.g.position.y = Math.floor(i / 7) * 0.35 + cheer; setExpr(b, name === 'win' || name === 'standup' ? 'shock' : 'focus', t + i * 0.37);
    b.arms[0].rotation.z = -0.25 - (name === 'win' ? 2.2 : 0); b.arms[1].rotation.z = 0.25 + (name === 'win' ? 2.2 : 0);
  });
  flashes.forEach((f, i) => { const on = name === 'win' && rnd(Math.floor(t * 6) * 7 + i) > 0.6; f.material.opacity = on ? 0.9 : 0;
    f.position.set(-7 - (i % 3) * 1.6 + 0.6, 1.9 + (i % 3) * 0.35, -4 + (i * 1.9) % 9); f.lookAt(camera.position); });
  // pieces: game moves during the board shot
  if (pieces.wp4) { const m1 = ease((local - 0.8) / 0.6) * (name === 'board' ? 1 : idx > shotsBefore('board') ? 1 : 0); pieces.wp4.position.z = (1 - 3.5) * SQ + m1 * 2 * SQ; pieces.wp4.position.y = 0.015 + Math.sin(m1 * Math.PI) * 0.12; }
  if (pieces.bp2) { const m2 = ease((local - 2.2) / 0.6) * (name === 'board' ? 1 : idx > shotsBefore('board') ? 1 : 0); pieces.bp2.position.z = (6 - 3.5) * SQ - m2 * 2 * SQ; pieces.bp2.position.y = 0.015 + Math.sin(m2 * Math.PI) * 0.12; }
  if (pieces.b4) { const fall = name === 'standup' ? ease((local - 1.6) / 0.5) : idx > shotsBefore('standup') ? 1 : 0; pieces.b4.rotation.z = fall * Math.PI / 2; pieces.b4.position.y = 0.015 + fall * 0.04; }
  // scoreboard + monitor
  if (name === 'champ' || name === 'servers' || name === 'city') drawScore('0', '0', 'GAME 1 · MAY 3, 1997');
  else if (name === 'board') drawScore(p < 0.4 ? '1' : '1', p < 0.4 ? '0' : '1', p < 0.4 ? 'AFTER GAME 1' : 'AFTER GAME 2');
  else if (name === 'score') drawScore('2½', '2½', 'AFTER GAME 5 · ONE GAME LEFT');
  else if (name === 'standup') drawScore('2½', '2½', 'GAME 6 · MAY 11, 1997');
  else drawScore('2½', '3½', 'FINAL · DEEP BLUE WINS');
  drawMon(['win', 'lights', 'outro'].includes(name) ? 'WIN' : name === 'standup' && local > 2.2 ? 'RESIGNS' : 'THINKING');
  // server leds: blink; switch off one cabinet at a time in the lights shot
  for (const l of leds) {
    let on = 0.55 + 0.45 * Math.sin(t * 6 + l.ph);
    if (name === 'lights') { const offAt = 0.15 + (17 - l.i) / 18 * 0.75; if (p > offAt) on = 0; }
    if (name === 'outro') on = 0;
    l.m.material.color.copy(l.c).multiplyScalar(on);
  }
  amb.intensity = name === 'lights' ? 0.75 - 0.45 * ease((p - 0.4) / 0.6) : 0.75;
  // camera
  if (name === 'board') place(p < 0.55 ? S.board : S.face, p < 0.55 ? p / 0.55 : (p - 0.55) / 0.45);
  else place(S[name] || S.champ, p);
  if (name === 'standup') camera.lookAt(champ.g.position.x * 0.85, 1.4, champ.g.position.z);
  renderer.render(scene, camera);
}
window.FILM = { render };
window.FILM_READY = true;
