// futur.efeed story film #2 — "The night a computer said: nuclear attack" (Stanislav Petrov, 26 Sep 1983).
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

// =============== SET 1: control room (the bunker) ===============
const ctl = mkSet('control');
{
  const fl = new THREE.Mesh(new THREE.PlaneGeometry(26, 22), toon(0x2b3140)); fl.rotation.x = -Math.PI / 2; ctl.add(fl);
  for (let i = -6; i <= 6; i++) { const l = new THREE.Mesh(new THREE.PlaneGeometry(0.04, 22), flat(0x3a4256)); l.rotation.x = -Math.PI / 2; l.position.set(i * 2, 0.005, 0); ctl.add(l); }
  const wallM = toon(0x1f2533);
  const bw = new THREE.Mesh(new THREE.PlaneGeometry(26, 9), wallM); bw.position.set(0, 4.5, -9); ctl.add(bw);
  for (const sx of [-1, 1]) { const sw = new THREE.Mesh(new THREE.PlaneGeometry(22, 9), wallM); sw.position.set(sx * 12, 4.5, 0); sw.rotation.y = -sx * Math.PI / 2; ctl.add(sw); }
  const fw = new THREE.Mesh(new THREE.PlaneGeometry(26, 9), wallM); fw.position.set(0, 4.5, 11); fw.rotation.y = Math.PI; ctl.add(fw);
  const ceil = new THREE.Mesh(new THREE.PlaneGeometry(26, 22), toon(0x151a24)); ceil.rotation.x = Math.PI / 2; ceil.position.y = 8.4; ctl.add(ceil);
  for (let i = 0; i < 4; i++) { const beam = inked(new THREE.BoxGeometry(26, 0.4, 0.5), toon(0x2a3142), 1.01, ctl); beam.position.set(0, 8.2, -7 + i * 5); }
  // raised platform for the duty officer
  const plat = inked(new THREE.BoxGeometry(6, 0.4, 3.6), toon(0x3a4152), 1.01, ctl); plat.position.set(0, 0.2, 3.2);
}
// wall map + banner
const MAP = canvasTex(1024, 640);
const mapMesh = new THREE.Mesh(new THREE.PlaneGeometry(10, 6.25), new THREE.MeshBasicMaterial({ map: MAP.t, toneMapped: false })); mapMesh.position.set(0, 4.25, -8.88); ctl.add(mapMesh);
inked(new THREE.BoxGeometry(10.4, 6.6, 0.1), toon(0x10131b), 1.0, ctl).position.set(0, 4.25, -9.0);
const BAN = canvasTex(1024, 160);
const banMesh = new THREE.Mesh(new THREE.PlaneGeometry(9, 1.41), new THREE.MeshBasicMaterial({ map: BAN.t, toneMapped: false })); banMesh.position.set(0, 7.95, -8.88); banMesh.scale.setScalar(0.8); ctl.add(banMesh);
const USA_PTS = [[60, 330], [150, 285], [290, 280], [400, 320], [420, 400], [380, 470], [300, 520], [200, 530], [130, 490], [80, 420]];
const RUS_PTS = [[600, 200], [680, 140], [800, 120], [920, 140], [995, 200], [980, 290], [900, 340], [780, 360], [690, 350], [630, 300]];
const EUR_PTS = [[480, 290], [550, 260], [600, 310], [580, 380], [520, 400], [470, 350]];
const launchPts = [[240, 390], [290, 420], [190, 430], [320, 360], [250, 470]];
const TGT = [[760, 250], [820, 230], [880, 280], [700, 280], [800, 310]];
let mapKey = '';
function blob(c, pts, fill) { c.beginPath(); pts.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)); c.closePath(); c.fillStyle = fill; c.fill(); c.lineWidth = 4; c.strokeStyle = '#6f88b8'; c.stroke(); }
function arc(c, a, b, prog, col, w = 6) {
  const cx = (a[0] + b[0]) / 2, cy = Math.min(a[1], b[1]) - 220; c.strokeStyle = col; c.lineWidth = w; c.beginPath();
  const N = 40, n = Math.round(N * prog); let px = a[0], py = a[1]; c.moveTo(px, py);
  for (let i = 1; i <= n; i++) { const k = i / N; px = (1 - k) * (1 - k) * a[0] + 2 * (1 - k) * k * cx + k * k * b[0]; py = (1 - k) * (1 - k) * a[1] + 2 * (1 - k) * k * cy + k * k * b[1]; c.lineTo(px, py); }
  c.stroke(); c.fillStyle = '#fff'; c.beginPath(); c.arc(px, py, w * 1.4, 0, 7); c.fill();
}
// mode: 'calm' | 'arcs' (n, prog) | 'hundreds' (k) | 'clear' (k)
function drawMap(mode, n = 0, prog = 0, k = 0, blinkOn = true) {
  const key = [mode, n, Math.round(prog * 40), Math.round(k * 30), blinkOn].join(); if (key === mapKey) return; mapKey = key;
  const c = MAP.x; c.fillStyle = '#0a1a33'; c.fillRect(0, 0, 1024, 640);
  c.strokeStyle = '#163156'; c.lineWidth = 2; for (let x = 0; x < 1024; x += 64) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, 640); c.stroke(); } for (let y = 0; y < 640; y += 64) { c.beginPath(); c.moveTo(0, y); c.lineTo(1024, y); c.stroke(); }
  blob(c, USA_PTS, '#1d3d6e'); blob(c, RUS_PTS, '#1d3d6e'); blob(c, EUR_PTS, '#1d3d6e');
  c.font = '700 40px Space Grotesk, sans-serif'; c.textAlign = 'center'; c.fillStyle = '#9fb7e8'; c.fillText('USA', 250, 505); c.fillText('USSR', 810, 320);
  if (mode === 'arcs') {
    for (let i = 0; i < n; i++) { const p = clamp(prog - i * 0.04); arc(c, launchPts[i], TGT[i], Math.max(0.05, p), '#ff3b30'); if (blinkOn) { c.fillStyle = '#ff3b30'; c.beginPath(); c.arc(launchPts[i][0], launchPts[i][1], 14, 0, 7); c.fill(); } }
    c.font = '700 46px Space Grotesk, sans-serif'; c.fillStyle = '#ff6b5e'; c.textAlign = 'center'; c.font = '700 64px Space Grotesk, sans-serif'; c.fillText('MISSILES: ' + n, 512, 90);
  } else if (mode === 'hundreds') {
    if (k < 0.55) { const m = Math.round(lerp(5, 300, ease(k / 0.35)));
      for (let i = 0; i < m; i++) { const a = [100 + rnd(i) * 280, 320 + rnd(i + 7) * 180], b = [630 + rnd(i + 3) * 330, 170 + rnd(i + 9) * 160]; arc(c, a, b, 0.5 + rnd(i + 1) * 0.5, 'rgba(255,80,60,0.55)', 2); }
      c.font = '700 54px Space Grotesk, sans-serif'; c.fillStyle = '#ff6b5e'; c.textAlign = 'center'; c.fillText('REAL ATTACK: HUNDREDS', 512, 90);
    } else {
      for (let i = 0; i < 5; i++) arc(c, launchPts[i], TGT[i], 0.7, '#ff3b30');
      c.font = '700 60px Space Grotesk, sans-serif'; c.fillStyle = '#c6ff3d'; c.textAlign = 'center'; c.fillText('THIS ALERT: ONLY 5', 512, 90);
    }
  } else if (mode === 'clear') {
    for (let i = 0; i < 5; i++) { c.globalAlpha = 1 - k; arc(c, launchPts[i], TGT[i], 0.9, '#ff3b30'); } c.globalAlpha = 1;
    if (k > 0.5) { c.font = '700 60px Space Grotesk, sans-serif'; c.fillStyle = '#c6ff3d'; c.textAlign = 'center'; c.fillText('NO MISSILES', 512, 90); }
  }
  MAP.t.needsUpdate = true;
}
let banKey = '';
function drawBanner(text, col, sub) {
  const key = text + col + sub; if (key === banKey) return; banKey = key; const c = BAN.x;
  c.fillStyle = col === 'red' ? '#d0140f' : col === 'lime' ? '#1d2a08' : '#151a24'; c.fillRect(0, 0, 1024, 160);
  c.strokeStyle = col === 'red' ? '#ffd0c8' : col === 'lime' ? '#c6ff3d' : '#3a4256'; c.lineWidth = 8; c.strokeRect(6, 6, 1012, 148);
  c.fillStyle = col === 'red' ? '#ffffff' : col === 'lime' ? '#c6ff3d' : '#6f7a90'; c.textAlign = 'center';
  c.font = `700 ${sub ? 92 : 104}px Space Grotesk, sans-serif`; c.fillText(text, 512, sub ? 98 : 118);
  if (sub) { c.font = '600 30px Inter, sans-serif'; c.fillText(sub, 512, 140); }
  BAN.t.needsUpdate = true;
}
// consoles + crew
const SCR = canvasTex(256, 160);
{ const c = SCR.x; c.fillStyle = '#06140c'; c.fillRect(0, 0, 256, 160); c.fillStyle = '#3dff8a'; for (let i = 0; i < 9; i++) c.fillRect(14, 12 + i * 16, 40 + rnd(i) * 180, 7); SCR.t.needsUpdate = true; }
const RAD = canvasTex(512, 512);
let radKey = '';
function drawRadar(a, msg) { const key = Math.round(a * 60) + msg; if (key === radKey) return; radKey = key; const c = RAD.x;
  c.fillStyle = '#031208'; c.fillRect(0, 0, 512, 512); c.strokeStyle = '#1f7a45'; c.lineWidth = 3;
  for (const r of [70, 140, 210]) { c.beginPath(); c.arc(256, 236, r, 0, 7); c.stroke(); } c.beginPath(); c.moveTo(46, 236); c.lineTo(466, 236); c.moveTo(256, 26); c.lineTo(256, 446); c.stroke();
  const g = c.createConicGradient ? c.createConicGradient(a - 0.8, 256, 236) : null;
  if (g) { g.addColorStop(0, 'rgba(61,255,138,0)'); g.addColorStop(0.12, 'rgba(61,255,138,0.5)'); g.addColorStop(0.125, 'rgba(61,255,138,0)'); c.fillStyle = g; c.beginPath(); c.arc(256, 236, 212, 0, 7); c.fill(); }
  c.strokeStyle = '#3dff8a'; c.lineWidth = 5; c.beginPath(); c.moveTo(256, 236); c.lineTo(256 + Math.cos(a) * 212, 236 + Math.sin(a) * 212); c.stroke();
  c.fillStyle = '#3dff8a'; c.font = '700 46px Space Grotesk, sans-serif'; c.textAlign = 'center'; c.fillText(msg, 256, 496); RAD.t.needsUpdate = true; }
const crew = [];
const CONSOLES = [[-7, -5], [-3, -5], [3, -5], [7, -5], [-6, -1.8], [-1.2, -1.8], [1.4, -1.8], [6, -1.8]];
const RADAR_IDX = 4;
CONSOLES.forEach(([x, z], i) => {
  const desk = inked(new THREE.BoxGeometry(2.6, 1.0, 1.0), toon(0x4a5266), 1.02, ctl); desk.position.set(x, 0.5, z);
  const mon = inked(new THREE.BoxGeometry(1.3, 0.85, 0.25), toon(0x262c3a), 1.03, ctl); mon.position.set(x, 1.45, z - 0.2); mon.rotation.x = -0.12;
  const sc = new THREE.Mesh(new THREE.PlaneGeometry(1.15, 0.72), new THREE.MeshBasicMaterial({ map: i === RADAR_IDX ? RAD.t : SCR.t, toneMapped: false }));
  sc.position.set(x, 1.46, z - 0.06); sc.rotation.x = -0.12; ctl.add(sc);
  for (let k = 0; k < 4; k++) { const b = new THREE.Mesh(new THREE.CircleGeometry(0.05, 10), flat([0xff4040, 0x3dff8a, 0xffc040, 0x3d9bff][k])); b.rotation.x = -Math.PI / 2; b.position.set(x - 0.6 + k * 0.4, 1.005, z + 0.3); ctl.add(b); }
  if (i !== RADAR_IDX && i % 2 === 0 || i === 7 || i === 5) {
    const c = bean([0x55684a, 0x4f6045, 0x5c6f50][i % 3], { hair: rnd(i) > 0.5 ? 0x2b2118 : 0x6b4a2b, collar: 0 });
    c.g.position.set(x + 0.3, 0.0, z + 1.15); c.g.rotation.y = Math.PI; ctl.add(c.g); crew.push({ b: c, i, x: x + 0.3, z: z + 1.15 });
  }
});
// duty officer desk
const desk = inked(new THREE.BoxGeometry(3.2, 0.9, 1.2), toon(0x5a4636), 1.02, ctl); desk.position.set(0, 0.85, 2.25);
const dmon = inked(new THREE.BoxGeometry(0.9, 0.6, 0.15), toon(0x262c3a), 1.04, ctl); dmon.position.set(1.05, 1.65, 2.05);
{ const s = new THREE.Mesh(new THREE.PlaneGeometry(0.8, 0.5), new THREE.MeshBasicMaterial({ map: SCR.t, toneMapped: false })); s.position.set(1.05, 1.65, 2.13); ctl.add(s); }
const lamp = new THREE.Group(); lamp.position.set(1.35, 1.3, 2.5); ctl.add(lamp);
inked(new THREE.CylinderGeometry(0.03, 0.03, 0.5, 8), toon(0x222222), 1.2, lamp).position.y = 0.25;
inked(new THREE.ConeGeometry(0.18, 0.2, 16, 1, true), toon(0x2f5d3a, { side: THREE.DoubleSide }), 1.05, lamp).position.set(0, 0.55, 0);
const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.07, 10, 8), flat(0xffd08a)); bulb.position.set(0, 0.47, 0); lamp.add(bulb);
// red phone
const phone = new THREE.Group(); phone.position.set(-0.85, 1.3, 2.35); ctl.add(phone);
inked(new THREE.BoxGeometry(0.42, 0.14, 0.32), toon(0xc0201a), 1.06, phone).position.y = 0.07;
const dial = new THREE.Mesh(new THREE.CylinderGeometry(0.09, 0.09, 0.02, 16), toon(0xeeeeee)); dial.position.set(0, 0.15, 0.06); phone.add(dial);
const handset = new THREE.Group(); ctl.add(handset);
inked(new THREE.CapsuleGeometry(0.05, 0.34, 6, 10), toon(0xc0201a), 1.1, handset).rotation.z = Math.PI / 2;
for (const sx of [-1, 1]) inked(new THREE.SphereGeometry(0.075, 10, 8), toon(0xc0201a), 1.1, handset).position.x = sx * 0.2;
const HS_REST = new THREE.Vector3(-0.85, 1.52, 2.33);
// mug
const mug = inked(new THREE.CylinderGeometry(0.07, 0.065, 0.16, 12), toon(0xe8e4d8), 1.1, ctl); mug.position.set(0.4, 1.38, 2.5);
// wall clock (left wall)
const CLK = canvasTex(256, 256);
let clkKey = '';
function drawClock(min) { const key = Math.round(min * 20); if (key === clkKey) return; clkKey = key; const c = CLK.x;
  c.fillStyle = '#f1ece0'; c.beginPath(); c.arc(128, 128, 124, 0, 7); c.fill(); c.lineWidth = 10; c.strokeStyle = '#1a1a1a'; c.stroke();
  for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; c.lineWidth = i % 3 ? 4 : 9; c.beginPath(); c.moveTo(128 + Math.sin(a) * 100, 128 - Math.cos(a) * 100); c.lineTo(128 + Math.sin(a) * 114, 128 - Math.cos(a) * 114); c.stroke(); }
  const hand = (a, l, w, col) => { c.strokeStyle = col; c.lineWidth = w; c.lineCap = 'round'; c.beginPath(); c.moveTo(128, 128); c.lineTo(128 + Math.sin(a) * l, 128 - Math.cos(a) * l); c.stroke(); };
  hand((min / 60) / 12 * Math.PI * 2, 60, 12, '#1a1a1a'); hand((min / 60) * Math.PI * 2, 92, 8, '#1a1a1a'); hand(min * Math.PI * 2, 100, 3, '#d0140f');
  CLK.t.needsUpdate = true; }
const clock = new THREE.Mesh(new THREE.CircleGeometry(0.9, 40), new THREE.MeshBasicMaterial({ map: CLK.t })); clock.position.set(-11.93, 5, 0); clock.rotation.y = Math.PI / 2; ctl.add(clock);
{ const rim = inked(new THREE.TorusGeometry(0.92, 0.07, 8, 40), toon(0x1a1a1a), 1.0, ctl); rim.position.set(-11.92, 5, 0); rim.rotation.y = Math.PI / 2; }
// siren units: one big on the back wall + ceiling ones
const sirens = [];
function siren(x, y, z, ry, s = 1) {
  const g = new THREE.Group(); g.position.set(x, y, z); g.rotation.y = ry; g.scale.setScalar(s); ctl.add(g);
  inked(new THREE.BoxGeometry(0.5, 0.25, 0.4), toon(0x2a2a2a), 1.05, g).position.y = -0.2;
  const dome = new THREE.Mesh(new THREE.SphereGeometry(0.3, 20, 12, 0, Math.PI * 2, 0, Math.PI / 2), flat(0xff2a1a, { transparent: true, opacity: 0.95 })); g.add(dome);
  const rot = new THREE.Group(); g.add(rot);
  const beamMat = new THREE.MeshBasicMaterial({ color: 0xff3020, transparent: true, opacity: 0.22, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide });
  for (const sx of [-1, 1]) { const b = new THREE.Mesh(new THREE.ConeGeometry(1.2, 6, 20, 1, true), beamMat); b.rotation.z = sx * Math.PI / 2; b.position.x = sx * 3.0; b.position.y = 0.1; rot.add(b); }
  sirens.push({ g, dome, rot, beamMat }); return g;
}
siren(-6, 6.4, -8.6, 0, 1.3); siren(6, 6.4, -8.6, 0, 1.3); siren(-11.5, 6.8, 5, Math.PI / 2); siren(11.5, 6.8, -2, -Math.PI / 2);

// characters in the bunker
const petrov = bean(0x5d6f52, { hair: 0x3a2a1c, collar: 0 }); scene.add(petrov.g);
const boss = bean(0x3f4d38, { cap: 0x3f4d38, medals: true, collar: 0 }); ctl.add(boss.g); boss.g.visible = false;

// =============== SET 2: winter forest + bunker entrance ===============
const forest = mkSet('forest');
const snowGround = new THREE.Mesh(new THREE.PlaneGeometry(400, 400), toon(0xb8c8e6)); snowGround.rotation.x = -Math.PI / 2; forest.add(snowGround);
{ const mound = inked(new THREE.SphereGeometry(7, 32, 16, 0, Math.PI * 2, 0, Math.PI / 2), toon(0xcdd9ef), 1.01, forest); mound.scale.set(1.2, 0.55, 1); mound.position.z = -3;
  const ent = inked(new THREE.BoxGeometry(5, 3.4, 3), toon(0x6c7383), 1.02, forest); ent.position.set(0, 1.7, 1.2);
  const roof = inked(new THREE.BoxGeometry(5.6, 0.4, 3.6), toon(0xdfe8f7), 1.02, forest); roof.position.set(0, 3.55, 1.2); }
const doorGlow = new THREE.Mesh(new THREE.PlaneGeometry(1.8, 2.5), flat(0xffc070)); doorGlow.position.set(0, 1.25, 2.705); forest.add(doorGlow);
const doorL = inked(new THREE.BoxGeometry(0.9, 2.5, 0.12), toon(0x3d4452), 1.03, forest); doorL.position.set(-0.45, 1.25, 2.78);
const doorR = inked(new THREE.BoxGeometry(0.9, 2.5, 0.12), toon(0x3d4452), 1.03, forest); doorR.position.set(0.45, 1.25, 2.78);
const doorLamp = new THREE.Mesh(new THREE.SphereGeometry(0.18, 12, 8), flat(0xffd08a)); doorLamp.position.set(0, 2.9, 2.85); forest.add(doorLamp);
const lampCone = new THREE.Mesh(new THREE.ConeGeometry(2.2, 3, 24, 1, true), new THREE.MeshBasicMaterial({ color: 0xffc070, transparent: true, opacity: 0.12, blending: THREE.AdditiveBlending, depthWrite: false })); lampCone.position.set(0, 1.4, 3.3); forest.add(lampCone);
const mast = new THREE.Group(); mast.position.set(-7, 0, -6); forest.add(mast);
for (let i = 0; i < 3; i++) { const l = inked(new THREE.CylinderGeometry(0.08, 0.08, 18, 6), toon(0x707a8c), 1.2, mast); l.position.set(Math.cos(i * 2.1) * 0.6, 9, Math.sin(i * 2.1) * 0.6); }
for (let k = 0; k < 6; k++) { const r = inked(new THREE.TorusGeometry(0.62, 0.05, 6, 3), toon(0x707a8c), 1.1, mast); r.position.y = 2 + k * 3; r.rotation.x = Math.PI / 2; }
const dish = inked(new THREE.SphereGeometry(1.6, 20, 10, 0, Math.PI * 2, 0, 0.9), toon(0xdfe4ee, { side: THREE.DoubleSide }), 1.02, mast); dish.position.set(0, 16, 0.8); dish.rotation.x = 1.2;
const mastLight = new THREE.Mesh(new THREE.SphereGeometry(0.3, 10, 8), flat(0xff3020)); mastLight.position.y = 18.3; mast.add(mastLight);
const trees = [];
for (let i = 0; i < 170; i++) {
  const a = rnd(i) * Math.PI * 2, r = 9 + rnd(i + 5) * 70; const x = Math.cos(a) * r, z = Math.sin(a) * r - 10;
  if (Math.abs(x) < 4 && z > 0) continue; if (x > -4 && x < 22 && z > -3 && z < 40) continue;
  const tr = new THREE.Group(); tr.position.set(x, 0, z); const s = 0.8 + rnd(i + 11) * 0.9; tr.scale.setScalar(s); forest.add(tr);
  inked(new THREE.CylinderGeometry(0.2, 0.25, 1.4, 6), toon(0x4a3426), 1.1, tr).position.y = 0.7;
  for (let k = 0; k < 3; k++) { const c = inked(new THREE.ConeGeometry(1.9 - k * 0.5, 2.4, 8), toon(k === 2 ? 0xe8f0fb : 0x1f4a3c), 1.05, tr); c.position.y = 2 + k * 1.3; }
  trees.push(tr);
}
const snowGeo = new THREE.BufferGeometry(); const snp = [];
for (let i = 0; i < 1500; i++) snp.push((rnd(i) - 0.5) * 60, rnd(i + 3) * 30, (rnd(i + 6) - 0.5) * 60 + 5);
snowGeo.setAttribute('position', new THREE.Float32BufferAttribute(snp, 3));
const snow = new THREE.Points(snowGeo, new THREE.PointsMaterial({ color: 0xffffff, size: 5, sizeAttenuation: false, transparent: true, opacity: 0.85 })); forest.add(snow);
const sunrise = new THREE.Mesh(new THREE.CircleGeometry(40, 40), new THREE.MeshBasicMaterial({ color: 0xffb070, fog: false, toneMapped: false })); sunrise.position.set(0, -10, -900); forest.add(sunrise);

// =============== SET 3: space (Earth + satellite) ===============
const space = mkSet('space');
const EARTH = canvasTex(2048, 1024);
{ const c = EARTH.x; c.fillStyle = '#1d5fa8'; c.fillRect(0, 0, 2048, 1024);
  const LL = (lon, lat) => [(lon + 180) / 360 * 2048, (90 - lat) / 180 * 1024];
  const land = (pts, col) => { c.beginPath(); pts.forEach(([lo, la], i) => { const [x, y] = LL(lo, la); i ? c.lineTo(x, y) : c.moveTo(x, y); }); c.closePath(); c.fillStyle = col; c.fill(); };
  const G = '#4f9a4a';
  land([[-165, 65], [-140, 70], [-100, 72], [-70, 65], [-55, 52], [-75, 40], [-80, 27], [-97, 18], [-105, 22], [-118, 33], [-125, 48], [-150, 60]], G);
  land([[-80, 10], [-50, 0], [-35, -8], [-40, -22], [-58, -38], [-70, -52], [-75, -20], [-80, -2]], G);
  land([[-10, 36], [0, 50], [-8, 58], [10, 62], [30, 70], [60, 72], [100, 76], [140, 72], [175, 66], [160, 58], [140, 50], [130, 40], [120, 25], [105, 12], [90, 20], [75, 10], [60, 25], [45, 30], [30, 35], [15, 38]], G);
  land([[-17, 15], [10, 35], [32, 30], [50, 12], [40, -15], [30, -33], [18, -34], [10, -5], [-5, 5]], '#9a8a4a');
  land([[115, -20], [140, -12], [153, -27], [145, -38], [118, -34]], '#9a8a4a');
  land([[-50, 60], [-20, 70], [-30, 82], [-60, 80]], '#e8f0fb');
  c.fillStyle = '#eef4ff'; c.fillRect(0, 0, 2048, 40); c.fillRect(0, 984, 2048, 40); EARTH.t.needsUpdate = true; }
const earth = new THREE.Mesh(new THREE.SphereGeometry(50, 96, 64), toon(0xffffff, { map: EARTH.t })); space.add(earth);
const CLD = canvasTex(1024, 512);
{ const c = CLD.x; c.clearRect(0, 0, 1024, 512); for (let i = 0; i < 260; i++) { c.fillStyle = `rgba(255,255,255,${0.25 + rnd(i) * 0.5})`; const x = rnd(i + 1) * 1024, y = 40 + rnd(i + 2) * 432; c.beginPath(); c.ellipse(x, y, 10 + rnd(i + 3) * 40, 5 + rnd(i + 4) * 12, 0, 0, 7); c.fill(); } CLD.t.needsUpdate = true; }
const clouds = new THREE.Mesh(new THREE.SphereGeometry(50.6, 96, 64), new THREE.MeshToonMaterial({ map: CLD.t, transparent: true, gradientMap: ramp, depthWrite: false })); space.add(clouds);
const atmo = new THREE.Mesh(new THREE.SphereGeometry(53, 64, 32), new THREE.MeshBasicMaterial({ color: 0x5aa9ff, transparent: true, opacity: 0.12, side: THREE.BackSide, blending: THREE.AdditiveBlending })); space.add(atmo);
const pins = [];
function pinAt(lon, lat, col, txt) { const phi = (lon + 180) / 360 * Math.PI * 2, th = (90 - lat) / 180 * Math.PI, r = 50.3;
  const p = new THREE.Vector3(-r * Math.cos(phi) * Math.sin(th), r * Math.cos(th), r * Math.sin(phi) * Math.sin(th));
  const g = new THREE.Mesh(new THREE.SphereGeometry(2.2, 16, 12), flat(col, { transparent: true, opacity: 0.85 })); g.position.copy(p); earth.add(g);
  const l = label(txt, '#' + col.toString(16).padStart(6, '0'), 80); l.scale.set(26, 6.5, 1); l.position.copy(p.clone().multiplyScalar(1.22)); earth.add(l); pins.push({ g, l }); }
pinAt(-100, 42, 0x5aa9ff, 'USA'); pinAt(50, 58, 0xff5a4a, 'USSR');
const sat = new THREE.Group(); space.add(sat); const SATP = new THREE.Vector3(0, 32, 50); sat.position.copy(SATP); sat.lookAt(0, 0, 0);
inked(new THREE.BoxGeometry(1.2, 1.2, 1.8), toon(0xd8a640), 1.04, sat);
for (const sx of [-1, 1]) { const pn = inked(new THREE.BoxGeometry(3.4, 0.05, 1.2), toon(0x2a4aa8), 1.05, sat); pn.position.x = sx * 2.4;
  for (let k = 0; k < 4; k++) { const ln = new THREE.Mesh(new THREE.PlaneGeometry(0.03, 1.15), flat(0x9fc0ff)); ln.rotation.x = -Math.PI / 2; ln.position.set(sx * (1.0 + k * 0.75), 0.03, 0); sat.add(ln); } }
const scope = inked(new THREE.CylinderGeometry(0.35, 0.45, 1.2, 16), toon(0x9aa0aa), 1.06, sat); scope.rotation.x = Math.PI / 2; scope.position.z = 1.4;
const lens = new THREE.Mesh(new THREE.CircleGeometry(0.33, 20), flat(0x3dffb0)); lens.position.z = 2.02; sat.add(lens);
const sensor = new THREE.Mesh(new THREE.ConeGeometry(9, 56, 32, 1, true), new THREE.MeshBasicMaterial({ color: 0xc6ff3d, transparent: true, opacity: 0.07, blending: THREE.AdditiveBlending, depthWrite: false, side: THREE.DoubleSide }));
sensor.rotation.x = -Math.PI / 2; sensor.position.z = 30; sat.add(sensor);
const SUN_DIR = new THREE.Vector3(-0.55, 0.35, -0.76).normalize();
const sunTex = canvasTex(256, 256); { const g = sunTex.x.createRadialGradient(128, 128, 0, 128, 128, 128); g.addColorStop(0, 'rgba(255,255,240,1)'); g.addColorStop(0.18, 'rgba(255,240,200,1)'); g.addColorStop(0.4, 'rgba(255,190,90,0.35)'); g.addColorStop(1, 'rgba(255,150,50,0)'); sunTex.x.fillStyle = g; sunTex.x.fillRect(0, 0, 256, 256); sunTex.t.needsUpdate = true; }
const sun = new THREE.Sprite(new THREE.SpriteMaterial({ map: sunTex.t, blending: THREE.AdditiveBlending, depthWrite: false, fog: false, toneMapped: false })); sun.scale.set(260, 260, 1); sun.position.copy(SATP.clone().addScaledVector(SUN_DIR, 700)); space.add(sun);

// =============== SET 4: cloud tops (the glint) ===============
const cloudSet = mkSet('clouds');
const sea = new THREE.Mesh(new THREE.PlaneGeometry(2000, 2000), toon(0x123a6e)); sea.rotation.x = -Math.PI / 2; sea.position.y = -25; cloudSet.add(sea);
const puffMat = toon(0xf4f7ff);
const glints = [];
for (let i = 0; i < 70; i++) {
  const cx = (rnd(i) - 0.5) * 260, cz = (rnd(i + 1) - 0.5) * 260 - 40; if (Math.hypot(cx, cz) < 6) continue;
  const cl = new THREE.Group(); cl.position.set(cx, -2 + rnd(i + 2) * 3, cz); cloudSet.add(cl);
  for (let k = 0; k < 6; k++) { const p = new THREE.Mesh(new THREE.SphereGeometry(2.5 + rnd(i * 7 + k) * 3, 14, 10), puffMat); p.position.set((rnd(i * 3 + k) - 0.5) * 9, rnd(i * 5 + k) * 1.5, (rnd(i * 11 + k) - 0.5) * 7); p.scale.y = 0.55; cl.add(p); }
}
{ const cl = new THREE.Group(); cl.position.set(0, 0, 0); cloudSet.add(cl);
  for (let k = 0; k < 9; k++) { const p = new THREE.Mesh(new THREE.SphereGeometry(3 + rnd(k + 50) * 2.5, 16, 12), puffMat); p.position.set((rnd(k + 60) - 0.5) * 10, rnd(k + 70) * 1.6, (rnd(k + 80) - 0.5) * 8); p.scale.y = 0.6; cl.add(p); } }
const glintTex = canvasTex(128, 128); { const g = glintTex.x.createRadialGradient(64, 64, 0, 64, 64, 64); g.addColorStop(0, 'rgba(255,255,255,1)'); g.addColorStop(0.25, 'rgba(255,240,190,0.9)'); g.addColorStop(1, 'rgba(255,200,120,0)'); glintTex.x.fillStyle = g; glintTex.x.fillRect(0, 0, 128, 128);
  glintTex.x.fillStyle = 'rgba(255,255,255,0.9)'; glintTex.x.fillRect(0, 61, 128, 6); glintTex.x.fillRect(61, 0, 6, 128); glintTex.t.needsUpdate = true; }
for (let i = 0; i < 6; i++) { const s = new THREE.Sprite(new THREE.SpriteMaterial({ map: glintTex.t, blending: THREE.AdditiveBlending, depthWrite: false, depthTest: false, toneMapped: false }));
  s.position.set(i === 0 ? 0 : (rnd(i + 20) - 0.5) * 40, i === 0 ? 2.4 : 1 + rnd(i) * 2, i === 0 ? 0 : (rnd(i + 30) - 0.5) * 30 - 8); cloudSet.add(s); glints.push(s); }
const tgt = new THREE.Group(); tgt.position.set(0, 2.6, 0); cloudSet.add(tgt);
{ const m = new THREE.Mesh(new THREE.RingGeometry(2.6, 3.0, 4, 1), flat(0xff3b30, { side: THREE.DoubleSide, depthTest: false })); m.rotation.z = Math.PI / 4; m.renderOrder = 9; tgt.add(m); }
const tgtLabel = label('MISSILE?', '#ff5a4a', 88); tgtLabel.scale.set(8, 2, 1); tgtLabel.position.set(0, 4.6, 0); tgt.add(tgtLabel);
const lowSun = new THREE.Sprite(new THREE.SpriteMaterial({ map: sunTex.t, blending: THREE.AdditiveBlending, depthWrite: false, fog: false, toneMapped: false })); lowSun.scale.set(500, 500, 1); lowSun.position.set(-60, 60, -900); cloudSet.add(lowSun);

// =============== SET 5: war room (top commanders) ===============
const war = mkSet('war');
{ const f = new THREE.Mesh(new THREE.PlaneGeometry(30, 30), toon(0x4a2e22)); f.rotation.x = -Math.PI / 2; war.add(f);
  const w = new THREE.Mesh(new THREE.PlaneGeometry(30, 10), toon(0x3a3328)); w.position.set(0, 5, -6); war.add(w);
  for (const sx of [-1, 1]) { const s = new THREE.Mesh(new THREE.PlaneGeometry(30, 10), toon(0x3a3328)); s.position.set(sx * 12, 5, 0); s.rotation.y = -sx * Math.PI / 2; war.add(s); }
  const rug = new THREE.Mesh(new THREE.PlaneGeometry(14, 6), toon(0x7a2420)); rug.rotation.x = -Math.PI / 2; rug.position.y = 0.01; war.add(rug);
  const tb = inked(new THREE.BoxGeometry(10, 0.2, 2.6), toon(0x6a4630), 1.01, war); tb.position.y = 1.05;
  const cloth = new THREE.Mesh(new THREE.PlaneGeometry(9.6, 2.2), toon(0x2f5a3a)); cloth.rotation.x = -Math.PI / 2; cloth.position.y = 1.16; war.add(cloth);
  for (const [x, z] of [[-4.6, -1.1], [4.6, -1.1], [-4.6, 1.1], [4.6, 1.1]]) inked(new THREE.BoxGeometry(0.2, 1.0, 0.2), toon(0x4a3020), 1.1, war).position.set(x, 0.5, z);
  for (let i = 0; i < 3; i++) { const l = new THREE.Mesh(new THREE.CylinderGeometry(0.6, 0.9, 0.4, 16, 1, true), toon(0xe8c547, { side: THREE.DoubleSide })); l.position.set(-3.5 + i * 3.5, 4.2, 0); war.add(l);
    const b = new THREE.Mesh(new THREE.SphereGeometry(0.2, 10, 8), flat(0xfff0c0)); b.position.set(-3.5 + i * 3.5, 4.05, 0); war.add(b);
    const cord = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 4, 4), flat(0x111111)); cord.position.set(-3.5 + i * 3.5, 6.4, 0); war.add(cord); } }
const WSC = canvasTex(1024, 512);
let wscKey = '';
function drawWarScreen(sec) { const key = Math.floor(sec); if (key === wscKey) return; wscKey = key; const c = WSC.x;
  c.fillStyle = '#1a0606'; c.fillRect(0, 0, 1024, 512); c.strokeStyle = '#ff3b30'; c.lineWidth = 10; c.strokeRect(10, 10, 1004, 492);
  c.fillStyle = '#ff5a4a'; c.font = '700 96px Space Grotesk, sans-serif'; c.textAlign = 'center'; c.fillText('INCOMING?', 512, 170);
  c.fillStyle = '#ffffff'; c.font = '700 150px Space Grotesk, sans-serif'; const s = Math.max(0, sec); c.fillText(`${String(Math.floor(s / 60)).padStart(2, '0')}:${String(Math.floor(s % 60)).padStart(2, '0')}`, 512, 350);
  c.fillStyle = '#ff9a8f'; c.font = '600 44px Inter, sans-serif'; c.fillText('MINUTES TO DECIDE', 512, 440); WSC.t.needsUpdate = true; }
{ const m = new THREE.Mesh(new THREE.PlaneGeometry(8, 4), new THREE.MeshBasicMaterial({ map: WSC.t, toneMapped: false })); m.position.set(0, 4.2, -5.95); war.add(m);
  inked(new THREE.BoxGeometry(8.4, 4.4, 0.1), toon(0x111111), 1.0, war).position.set(0, 4.2, -6.0); }
const generals = [];
for (let i = 0; i < 6; i++) { const side = i < 3 ? -1 : 1; const x = -3.2 + (i % 3) * 3.2;
  const gnl = bean([0x3f4d38, 0x4a5a40, 0x36432f][i % 3], { cap: 0x3f4d38, medals: true, collar: 0, hair: 0x9a9a9a }); gnl.g.position.set(x, 0, side * 2.1); gnl.g.rotation.y = side < 0 ? 0 : Math.PI; war.add(gnl.g); generals.push(gnl);
  inked(new THREE.BoxGeometry(0.9, 1.4, 0.2), toon(0x5a2a20), 1.04, war).position.set(x, 0.9, side * 2.75); }

// =============== SET 6: corridor ===============
const cor = mkSet('corridor');
{ const f = new THREE.Mesh(new THREE.PlaneGeometry(3.4, 60), toon(0x3a4152)); f.rotation.x = -Math.PI / 2; f.position.z = -25; cor.add(f);
  const stripe = new THREE.Mesh(new THREE.PlaneGeometry(0.12, 60), flat(0xc6a23d)); stripe.rotation.x = -Math.PI / 2; stripe.position.set(0, 0.01, -25); cor.add(stripe);
  for (const sx of [-1, 1]) { const w = new THREE.Mesh(new THREE.PlaneGeometry(60, 3.4), toon(0x56614f)); w.position.set(sx * 1.7, 1.7, -25); w.rotation.y = -sx * Math.PI / 2; cor.add(w);
    const lo = new THREE.Mesh(new THREE.PlaneGeometry(60, 1.0), toon(0x3a4236)); lo.position.set(sx * 1.69, 0.5, -25); lo.rotation.y = -sx * Math.PI / 2; cor.add(lo);
    for (let k = 0; k < 8; k++) { const d = inked(new THREE.BoxGeometry(0.1, 2.3, 1.1), toon(0x2d3340), 1.02, cor); d.position.set(sx * 1.66, 1.15, -4 - k * 7 - (sx > 0 ? 3 : 0)); } }
  const c = new THREE.Mesh(new THREE.PlaneGeometry(3.4, 60), toon(0x2a2f38)); c.rotation.x = Math.PI / 2; c.position.set(0, 3.4, -25); cor.add(c);
  for (let k = 0; k < 15; k++) { const l = new THREE.Mesh(new THREE.PlaneGeometry(1.4, 0.4), flat(0xfff1c8)); l.rotation.x = Math.PI / 2; l.position.set(0, 3.38, 2 - k * 4); cor.add(l); } }

// =============== SET 7: newspaper on a table ===============
const paperSet = mkSet('paper');
{ const tb = new THREE.Mesh(new THREE.PlaneGeometry(8, 8), toon(0x6b4a33)); tb.rotation.x = -Math.PI / 2; paperSet.add(tb);
  for (let i = 0; i < 12; i++) { const l = new THREE.Mesh(new THREE.PlaneGeometry(8, 0.02), flat(0x5a3d29)); l.rotation.x = -Math.PI / 2; l.position.set(0, 0.002, -4 + i * 0.7); paperSet.add(l); } }
const NEWS = canvasTex(768, 1024);
{ const c = NEWS.x; c.fillStyle = '#efe9da'; c.fillRect(0, 0, 768, 1024); c.fillStyle = '#1a1a1a'; c.textAlign = 'center';
  c.font = '700 64px Space Grotesk, sans-serif'; c.fillText('THE WORLD DAILY', 384, 90); c.fillRect(40, 112, 688, 5); c.font = '600 28px Inter, sans-serif'; c.fillText('1998', 384, 150); c.fillRect(40, 168, 688, 3);
  c.font = '700 78px Space Grotesk, sans-serif'; c.fillText('THE NIGHT THE', 384, 270); c.fillText('WORLD ALMOST', 384, 355); c.fillText('ENDED', 384, 440);
  c.font = '600 32px Inter, sans-serif'; c.fillStyle = '#444'; c.fillText('Secret 1983 false alarm revealed', 384, 500);
  c.fillStyle = '#b9b1a0'; c.fillRect(60, 540, 300, 260); c.fillStyle = '#7d7565'; c.beginPath(); c.ellipse(210, 640, 60, 70, 0, 0, 7); c.fill(); c.fillRect(140, 700, 140, 100);
  c.fillStyle = '#555'; for (let i = 0; i < 16; i++) { c.fillRect(400, 545 + i * 26, 300 - (i % 4) * 20, 10); } for (let i = 0; i < 7; i++) c.fillRect(60, 830 + i * 26, 640 - (i % 3) * 40, 10);
  NEWS.t.needsUpdate = true; }
const news = new THREE.Mesh(new THREE.PlaneGeometry(1.5, 2.0), toon(0xffffff, { map: NEWS.t })); news.rotation.x = -Math.PI / 2; news.rotation.z = 0.12; news.position.y = 0.01; paperSet.add(news);
const cup = inked(new THREE.CylinderGeometry(0.18, 0.16, 0.36, 16), toon(0xe8e4d8), 1.06, paperSet); cup.position.set(1.05, 0.18, -0.5);
const coffee = new THREE.Mesh(new THREE.CircleGeometry(0.16, 16), flat(0x3a2414)); coffee.rotation.x = -Math.PI / 2; coffee.position.set(1.05, 0.355, -0.5); paperSet.add(coffee);

// ---------- shots ----------
// set, camera c0->c1, look l0->l1 (eased), optional fov / orbit / follow
const PH = [0, 1.825, 3.1]; // petrov head (seated)
const S = {
  launch:   { set: 'control', c0: [0.5, 2.4, 5.2], c1: [0, 4.4, -1.8], l0: [0, 7.3, -8.9], l1: [0, 6.6, -8.9], fov: 46 },
  siren:    { set: 'control', c0: [-3.5, 5.0, -5.2], c1: [-4.1, 5.6, -6.2], l0: [-6, 6.3, -8.6], l1: [-5.8, 6.3, -8.6], fov: 44 },
  face:     { set: 'control', c0: [0.5, 2.1, -0.2], c1: [0.25, 2.0, 0.35], l0: [0, 1.75, 3.1], l1: [0, 1.8, 3.1], fov: 38 },
  orbitP:   { set: 'control', orbit: { c: [0, 1.75, 3.1], r0: 3.4, r1: 2.6, a0: -1.25, a1: 0.5, h0: 2.6, h1: 2.0 }, fov: 42 },
  craneRoom:{ set: 'control', c0: [3, 2.0, 8.8], c1: [0, 7.6, 9.6], l0: [0, 2.2, 0], l1: [0, 3.2, -5], fov: 50 },
  globe:    { set: 'space', c0: [40, 150, 120], c1: [0, 140, 100], l0: [0, 8, 0], l1: [0, 10, 0], fov: 45 },
  forest:   { set: 'forest', c0: [14, 3.2, 30], c1: [5, 2.6, 16], l0: [0, 3, 0], l1: [0, 2.5, 0], fov: 46 },
  bunkerDoor:{ set: 'forest', c0: [1.5, 2.2, 10], c1: [0.2, 1.8, 5.2], l0: [0, 1.8, 2], l1: [0, 1.6, 2], fov: 42 },
  satellite:{ set: 'space', c0: [6, 42, 43], c1: [3, 41, 45.5], l0: [0, 32, 50], l1: [0, 31.5, 50], fov: 44 },
  walkIn:   { set: 'control', c0: [5.5, 2.1, 1.0], c1: [3.0, 2.2, 0.2], follow: true, fov: 44 },
  flash:    { set: 'control', c0: [0.5, 2.5, 5.2], c1: [-1.4, 4.2, -2.4], l0: [0, 4.8, -8.9], l1: [-1.6, 4.6, -8.9], fov: 48 },
  mapArcs:  { set: 'control', c0: [-2.6, 4.2, -2.6], c1: [2.3, 4.6, -2.9], l0: [-2.6, 4.0, -8.9], l1: [2.3, 4.8, -8.9], fov: 50 },
  crew:     { set: 'control', c0: [-0.7, 2.2, 2.0], c1: [1.1, 2.2, 2.0], l0: [-0.9, 1.5, -0.65], l1: [1.7, 1.5, -0.65], fov: 46 },
  phoneRing:{ set: 'control', c0: [-0.1, 2.1, 1.0], c1: [-0.35, 1.9, 1.3], l0: [-0.85, 1.4, 2.35], l1: [-0.85, 1.45, 2.4], fov: 40 },
  warRoom:  { set: 'war', c0: [-8, 2.6, 6.5], c1: [-3.5, 2.4, 5.6], l0: [1, 2.3, -2], l1: [1.5, 2.8, -4], fov: 50 },
  warClose: { set: 'war', c0: [0.9, 2.5, 0.9], c1: [0.4, 2.35, 0.4], l0: [0, 1.9, -2.1], l1: [0, 1.95, -2.1], fov: 42 },
  think:    { set: 'control', c0: [-1.1, 2.05, 0.0], c1: [-0.7, 2.0, 0.35], l0: PH, l1: PH, fov: 38 },
  hundreds: { set: 'control', c0: [0, 4.8, 5.0], c1: [0, 4.6, 2.8], l0: [0, 4.4, -8.9], l1: [0, 4.4, -8.9], fov: 52 },
  radar:    { set: 'control', c0: [-6.1, 2.0, -0.7], c1: [-6.0, 1.75, -1.2], l0: [-6, 1.45, -1.9], l1: [-6, 1.45, -1.9], fov: 38 },
  grabPhone:{ set: 'control', c0: [-1.9, 2.3, 0.8], c1: [-1.5, 2.2, 1.1], l0: [-0.6, 1.55, 2.8], l1: [-0.3, 1.75, 3.0], fov: 42 },
  speak:    { set: 'control', c0: [0.9, 2.05, 0.1], c1: [0.5, 1.98, 0.55], l0: PH, l1: PH, fov: 38 },
  clock:    { set: 'control', c0: [-9.2, 5.2, 0.9], c1: [-9.9, 5.0, 0.4], l0: [-11.9, 5, 0], l1: [-11.9, 5, 0], fov: 42 },
  sweat:    { set: 'control', c0: [0.15, 1.95, 0.75], c1: [0.08, 1.9, 1.05], l0: PH, l1: PH, fov: 36 },
  crewWait: { set: 'control', c0: [-3.5, 2.1, 2.4], c1: [3.5, 2.3, 2.2], l0: [-1.9, 2.8, -8.9], l1: [2.5, 3.0, -8.9], fov: 50 },
  nothing:  { set: 'control', c0: [0, 5.0, 8.5], c1: [0, 3.8, 5.2], l0: [0, 4.2, -8.9], l1: [0, 4.0, -8.9], fov: 52 },
  dawn:     { set: 'forest', c0: [7, 2, 15], c1: [13, 13, 26], l0: [0, 3, 0], l1: [0, 6, -20], fov: 50 },
  satSun:   { set: 'space', satSun: true, fov: 46 },
  glint:    { set: 'clouds', c0: [14, 24, 42], c1: [4, 12, 20], l0: [0, 2, 0], l1: [0, 2.5, 0], fov: 44 },
  scold:    { set: 'control', c0: [0.6, 2.0, 7.6], c1: [0.3, 2.0, 6.6], l0: [0.2, 1.6, 3.3], l1: [0.2, 1.6, 3.3], fov: 42 },
  corridor: { set: 'corridor', c0: [0.5, 2.0, 4.0], c1: [0.3, 1.9, 0.5], follow: true, fov: 50 },
  paper:    { set: 'paper', c0: [0.5, 2.6, 1.8], c1: [0.1, 1.4, 0.6], l0: [0, 0, -0.1], l1: [0, 0, 0], fov: 40 },
  window:   { set: 'control', c0: [0.9, 2.2, -0.6], c1: [0.35, 2.0, 0.4], l0: PH, l1: PH, fov: 38 },
  outro:    { set: 'forest', c0: [0, 3, 14], c1: [0, 22, 36], l0: [0, 3, 0], l1: [0, 14, -40], fov: 50 },
};
const ALARM = new Set(['launch', 'siren', 'face', 'orbitP', 'craneRoom', 'flash', 'mapArcs', 'crew', 'phoneRing', 'think', 'hundreds', 'radar', 'grabPhone', 'speak', 'clock', 'sweat', 'crewWait', 'nothing']);
const ORDER = {}; (window.SHOTS || []).forEach((s, i) => { if (!(s.shot in ORDER)) ORDER[s.shot] = i; });
function shotAt(t) {
  const sh = window.SHOTS; let cur = sh[sh.length - 1], idx = sh.length - 1;
  if (t < sh[0].start) return { name: sh[0].shot, p: 0, local: 0, s: sh[0], idx: 0 };
  for (let i = 0; i < sh.length; i++) { const s = sh[i]; if (t >= s.start && t < s.start + s.dur) { cur = s; idx = i; break; } }
  return { name: cur.shot, p: clamp((t - cur.start) / cur.dur), local: t - cur.start, s: cur, idx };
}
const tStart = n => { const s = window.SHOTS.find(x => x.shot === n); return s ? s.start : 0; };
const tDur = n => { const s = window.SHOTS.find(x => x.shot === n); return s ? s.dur : 1; };

function render(t) {
  const { name, p, local, idx } = shotAt(t);
  const sh = S[name] || S.face;
  for (const k in SETS) SETS[k].visible = k === sh.set;
  const alarm = ALARM.has(name) && !(name === 'flash' && p < 0.18) && !(name === 'nothing' && p > 0.3);
  const pulse = 0.5 + 0.5 * Math.sin(t * 9);
  // ----- set looks -----
  sky.visible = stars.visible = false; scene.fog = null; redL.intensity = 0; warmL.intensity = 0;
  if (sh.set === 'control') {
    scene.background = new THREE.Color(0x0c0f18);
    amb.color.set(alarm ? 0xb0b8e8 : 0xd8def8); amb.intensity = alarm ? 0.55 + 0.15 * pulse : 0.95;
    key.color.set(0xfff1dc); key.intensity = alarm ? 0.9 : 1.6; key.position.set(3, 9, 10);
    redL.intensity = alarm ? 35 + 55 * pulse : 0; warmL.intensity = 9;
  } else if (sh.set === 'forest') {
    const dawnK = name === 'dawn' ? ease(p * 1.2) : 0;
    sky.visible = true; stars.visible = dawnK < 0.8; stars.material.opacity = 1 - dawnK;
    setSky(dawnK > 0.5 ? 0x2a3a6e : 0x050a1e, dawnK > 0.5 ? 0x7a5a8e : 0x12204a, dawnK > 0.5 ? 0xffa060 : 0x2a3a6a);
    scene.fog = new THREE.Fog(dawnK > 0.5 ? 0x9a7a8e : 0x1a2650, 25, 140);
    amb.color.set(dawnK > 0.5 ? 0xffd8c0 : 0x8fa4e8); amb.intensity = 0.75 + dawnK * 0.4;
    key.color.set(dawnK > 0.5 ? 0xffb080 : 0xbfd0ff); key.intensity = 1.2 + dawnK; key.position.set(-6, 8, dawnK > 0.5 ? -10 : 6);
    sunrise.position.y = -12 + dawnK * 40; sunrise.visible = name === 'dawn';
    const sp = snowGeo.attributes.position; for (let i = 0; i < sp.count; i++) { const y = snp[i * 3 + 1] - t * (1.2 + rnd(i) * 1.5); sp.setY(i, ((y % 30) + 30) % 30); } sp.needsUpdate = true;
    mastLight.material.color.set(Math.sin(t * 4) > 0 ? 0xff3020 : 0x401010);
    const open = name === 'bunkerDoor' ? ease((p - 0.35) / 0.5) : 0; doorL.position.x = -0.45 - open * 0.85; doorR.position.x = 0.45 + open * 0.85;
  } else if (sh.set === 'space') {
    scene.background = new THREE.Color(0x000004); stars.visible = true; stars.material.opacity = 1;
    amb.color.set(0x8090c0); amb.intensity = 0.35; key.color.set(0xfff4e0); key.intensity = 2.6; key.position.copy(SUN_DIR).multiplyScalar(100);
    earth.rotation.y = 0.9 + t * 0.03; clouds.rotation.y = earth.rotation.y + t * 0.01;
    pins.forEach(({ g, l }, i) => { const on = name === 'globe' ? ease((p - 0.15 - i * 0.2) / 0.2) : 0; g.visible = l.visible = on > 0; g.scale.setScalar(0.4 + on * 0.6 + 0.15 * Math.sin(t * 6)); l.material.opacity = on; });
    if (name === 'globe') earth.rotation.x = 0; sensor.visible = name === 'satSun'; sensor.material.opacity = 0.05 + 0.05 * pulse;
    sat.position.copy(SATP).add(new THREE.Vector3(Math.sin(t * 0.3) * 0.3, 0, -t * 0.05)); sat.lookAt(0, 0, 0);
  } else if (sh.set === 'clouds') {
    sky.visible = true; setSky(0x050a1e, 0x1a3a7a, 0xffb070); scene.fog = new THREE.Fog(0x6a7ab0, 60, 420);
    amb.color.set(0xc0c8ff); amb.intensity = 0.7; key.color.set(0xffd0a0); key.intensity = 2.0; key.position.set(-60, 30, -200);
    glints.forEach((g, i) => { const f = i === 0 ? 0.7 + 0.3 * pulse : clamp(Math.sin(t * 3 + i * 2.1)); const s = (i === 0 ? 6 : 3) * (0.6 + f * 0.6); g.scale.set(s, s, 1); g.material.opacity = f; });
    const tk = ease((p - 0.35) / 0.25); tgt.visible = tk > 0; tgt.scale.setScalar(lerp(3, 1, tk)); tgt.children[0].material.opacity = tk; tgt.lookAt(camera.position); tgtLabel.material.opacity = tk;
  } else if (sh.set === 'war') {
    scene.background = new THREE.Color(0x15120e); amb.color.set(0xffe0c0); amb.intensity = 0.85; key.color.set(0xffd8a0); key.intensity = 1.6; key.position.set(2, 10, 6);
    redL.intensity = 30 + 30 * pulse; redL.position.set(0, 4, -3);
    drawWarScreen(14 * 60 - (t - tStart('warRoom')) * 1);
  } else if (sh.set === 'corridor') {
    scene.background = new THREE.Color(0x0c0f14); amb.color.set(0xe0e4f0); amb.intensity = 0.9; key.color.set(0xfff1dc); key.intensity = 1.1; key.position.set(0, 10, 4);
  } else if (sh.set === 'paper') {
    scene.background = new THREE.Color(0x2a1d14); amb.color.set(0xffe8d0); amb.intensity = 0.9; key.color.set(0xffd8a8); key.intensity = 1.8; key.position.set(-3, 8, 4);
  }
  if (sh.set !== 'war') redL.position.set(0, 6.5, -4);
  // ----- bunker props -----
  sirens.forEach((s, i) => { s.rot.rotation.y = t * 5 + i; s.beamMat.opacity = alarm ? 0.22 : 0; s.dome.material.color.set(alarm ? (pulse > 0.5 ? 0xff3a20 : 0xc01810) : 0x501410); });
  // map + banner state
  const tL = tStart('flash') + tDur('flash') * 0.18; // the in-story launch moment
  const blinkOn = Math.sin(t * 10) > -0.3;
  const coldOpen = idx < (ORDER.globe ?? 99);
  if (coldOpen) { drawMap('arcs', 1, clamp(0.25 + t * 0.03), 0, blinkOn); drawBanner('LAUNCH', blinkOn || t < 0.3 ? 'red' : 'dark', 'HIGH RELIABILITY'); }
  else if (name === 'walkIn' || (name === 'flash' && p < 0.18)) { drawMap('calm'); drawBanner('STANDBY', 'dark', ''); }
  else if (name === 'flash') { drawMap('arcs', 1, clamp((t - tL) * 0.06 + 0.2), 0, blinkOn); drawBanner('LAUNCH', blinkOn ? 'red' : 'dark', 'HIGH RELIABILITY'); }
  else if (name === 'mapArcs') { const n = p < 0.4 ? 1 : Math.min(5, 1 + Math.floor((p - 0.4) / 0.11) + 1); drawMap('arcs', n, clamp((t - tL) * 0.06 + 0.2), 0, blinkOn); drawBanner(n > 1 ? 'MISSILE ATTACK' : 'LAUNCH', blinkOn ? 'red' : 'dark', n > 1 ? '' : 'HIGH RELIABILITY'); }
  else if (name === 'hundreds') { drawMap('hundreds', 0, 0, p); drawBanner('MISSILE ATTACK', blinkOn ? 'red' : 'dark', ''); }
  else if (name === 'nothing') { drawMap('clear', 0, 0, ease(p / 0.5)); drawBanner(p < 0.3 ? 'MISSILE ATTACK' : 'FALSE ALARM', p < 0.3 ? 'red' : 'lime', ''); }
  else if (['scold', 'window'].includes(name)) { drawMap('calm'); drawBanner('STANDBY', 'dark', ''); }
  else { drawMap('arcs', 5, clamp((t - tL) * 0.06 + 0.2), 0, blinkOn); drawBanner('MISSILE ATTACK', blinkOn ? 'red' : 'dark', ''); }
  drawRadar(t * 2.2, alarm || name === 'radar' ? 'NO TARGETS' : 'CLEAR');
  drawClock(name === 'clock' ? 15 + p * 18 : name === 'nothing' ? 38 + p * 2 : name === 'crewWait' ? 30 + p * 8 : name === 'sweat' ? 25 + p * 4 : 15 + Math.max(0, t - tL) / 60);
  // ----- petrov -----
  petrov.g.visible = sh.set === 'control' || sh.set === 'corridor';
  let P = { t, expr: alarm ? 'focus' : 'calm', blinkOff: 0.3 };
  petrov.g.position.set(0, 0.5, 3.1); petrov.g.rotation.set(0, Math.PI, 0);
  let holding = name === 'speak' || name === 'clock' || name === 'sweat';
  if (['launch', 'siren', 'face'].includes(name)) { P.expr = 'shock'; P.lean = 0.12; P.armL = [-0.4, -0.5]; P.armR = [-0.4, 0.5]; }
  else if (name === 'orbitP') { P.expr = 'worry'; P.turn = Math.sin(t * 1.4) * 0.3; }
  else if (name === 'craneRoom') { P.expr = 'shock'; P.lean = 0.1; }
  else if (name === 'walkIn') { // walks in with his mug
    const k = clamp(local / (tDur('walkIn') * 0.85)); petrov.g.position.set(lerp(4.5, 0.4, k), lerp(0, 0.5, ease((k - 0.75) / 0.25)), lerp(6.0, 3.1, k)); petrov.g.rotation.y = Math.atan2(-4.1, -2.9) + (k > 0.8 ? (Math.PI - Math.atan2(-4.1, -2.9)) * ease((k - 0.8) / 0.2) : 0);
    P.walk = k < 0.95 ? local * 9 : null; P.expr = 'calm'; P.armR = [-1.1, 0.2];
  }
  else if (name === 'flash') { P.expr = p > 0.25 ? 'shock' : 'calm'; P.lean = p > 0.25 ? 0.15 : 0; }
  else if (name === 'crew' || name === 'mapArcs') { P.expr = 'shock'; P.armL = [-0.6, -0.4]; P.armR = [-0.6, 0.4]; }
  else if (name === 'think') { P.expr = 'focus'; P.armR = [-2.2, -0.35]; P.nod = 0.08; P.turn = -0.15 + p * 0.3; }
  else if (name === 'phoneRing') { P.expr = 'worry'; }
  else if (name === 'grabPhone') { P.expr = 'focus'; P.armR = lerp3([0, 0.18, 0], [-2.2, -0.3, 0], ease(p / 0.6)).slice(0, 2); holding = p > 0.35; }
  else if (name === 'speak') { P.expr = 'focus'; P.talk = 0.5 + 0.5 * Math.sin(t * 17) * Math.sin(t * 5.3); P.armR = [-2.2, -0.3]; }
  else if (name === 'clock' || name === 'sweat') { P.expr = 'worry'; P.sweat = true; P.armR = [-2.2, -0.3]; P.bob = Math.sin(t * 8) * 0.006; }
  else if (name === 'crewWait') { P.expr = 'worry'; P.sweat = true; }
  else if (name === 'nothing') { P.expr = p > 0.35 ? 'happy' : 'worry'; P.lean = p > 0.35 ? -0.15 : 0; P.armL = p > 0.4 ? [0, -0.9] : undefined; P.armR = p > 0.4 ? [0, 0.9] : undefined; }
  else if (name === 'scold') { petrov.g.position.set(-0.7, 0.4, 3.6); petrov.g.rotation.y = 0.9; P.expr = 'sad'; P.nod = 0.25; }
  else if (name === 'corridor') { const k = local; petrov.g.position.set(0.1, 0, -k * 1.7); petrov.g.rotation.y = Math.PI; P.walk = local * 8; P.expr = 'sad'; }
  else if (name === 'window') { P.expr = 'calm'; P.turn = 0; P.nod = -0.05; }
  pose(petrov, P);
  // handset: on cradle, lifted to his ear, or back
  if (holding) { petrov.g.updateMatrixWorld(true); const ear = new THREE.Vector3(-0.45, 1.45 + petrov.torso.position.y, 0.15).applyMatrix4(petrov.g.matrixWorld);
    const k = name === 'grabPhone' ? ease((p - 0.35) / 0.45) : 1; handset.position.lerpVectors(HS_REST, ear, k); handset.rotation.set(0, 0, k * 1.2); }
  else { handset.position.copy(HS_REST); handset.rotation.set(0, 0, 0); if (name === 'phoneRing') { handset.position.y += Math.abs(Math.sin(t * 40)) * 0.03 * (Math.sin(t * 6) > 0 ? 1 : 0); phone.rotation.z = Math.sin(t * 50) * 0.04 * (Math.sin(t * 6) > 0 ? 1 : 0); } }
  mug.visible = name !== 'walkIn';
  // boss (scold)
  boss.g.visible = name === 'scold';
  if (boss.g.visible) { boss.g.position.set(0.9, 0.4, 3.2); boss.g.rotation.y = -1.6; pose(boss, { t, expr: 'angry', talk: 0.5 + 0.5 * Math.sin(t * 15), armR: [-2.3 + Math.sin(t * 12) * 0.25, 0.2], lean: 0.08 }); }
  // crew
  crew.forEach(({ b, i, x, z }, j) => {
    b.g.position.set(x, 0, z); let r = Math.PI, e = alarm ? 'focus' : 'calm', aL, aR, lean = 0, bob = 0;
    if (name === 'crew') { const k = ease((p - j * 0.08) / 0.4); r = Math.PI - k * Math.PI * (0.85 + 0.1 * (j % 2)); e = 'shock'; if (j === 1) { b.g.position.y = k * 0.0; aL = [0, -1.0 * k]; aR = [0, 1.0 * k]; } }
    else if (name === 'crewWait') { e = 'worry'; r = Math.PI + Math.sin(t * 0.7 + j) * 0.05; }
    else if (name === 'nothing' && p > 0.35) { e = 'happy'; aL = [0, -2.6]; aR = [0, 2.6]; bob = Math.abs(Math.sin(t * 8 + j)) * 0.15; r = Math.PI * 0.2 + j * 0.3; }
    else if (alarm) { e = 'shock'; aL = [-0.9 + Math.sin(t * 12 + j) * 0.2, -0.2]; aR = [-0.9 + Math.cos(t * 11 + j) * 0.2, 0.2]; lean = 0.15; }
    else { aL = [-0.9 + Math.sin(t * 6 + j) * 0.15, -0.2]; aR = [-0.9 + Math.cos(t * 7 + j) * 0.15, 0.2]; }
    b.g.rotation.y = r; pose(b, { t, expr: e, armL: aL, armR: aR, lean, bob, blinkOff: j * 0.7 });
  });
  // generals
  generals.forEach((g, i) => { const tap = i === 1; pose(g, { t, expr: i % 2 ? 'worry' : 'focus', blinkOff: i, turn: Math.sin(t * 0.8 + i) * 0.25,
    armL: tap ? [-1.6, -0.6] : [-0.5, -0.2], armR: tap ? [-1.4 + Math.sin(t * 10) * 0.15, 0.7] : [-0.5, 0.2], talk: i === 4 ? 0.5 + 0.5 * Math.sin(t * 14) : 0 }); });
  // ----- camera -----
  const k = ease(p);
  if (sh.orbit) { const o = sh.orbit, a = lerp(o.a0, o.a1, k), r = lerp(o.r0, o.r1, k); camera.position.set(o.c[0] + Math.sin(a) * r, lerp(o.h0, o.h1, k), o.c[2] - Math.cos(a) * r); camera.lookAt(...o.c); }
  else if (sh.satSun) { const back = SATP.clone().addScaledVector(SUN_DIR, -lerp(9, 6.5, k)).add(new THREE.Vector3(lerp(1.5, -1, k), 2.4, 0)); camera.position.copy(back); camera.lookAt(SATP.clone().addScaledVector(SUN_DIR, 10)); }
  else { const cp = lerp3(sh.c0, sh.c1, k); camera.position.set(...cp);
    if (sh.follow) { petrov.g.updateMatrixWorld(true); const hp = new THREE.Vector3(0, 1.4, 0).applyMatrix4(petrov.g.matrixWorld); camera.lookAt(hp); }
    else camera.lookAt(...lerp3(sh.l0, sh.l1, k)); }
  // handheld drift + alarm shake
  const shake = (alarm ? 0.012 : 0.006) * (sh.set === 'space' ? 10 : sh.set === 'clouds' || sh.set === 'forest' ? 4 : 1);
  camera.position.x += Math.sin(t * 1.7) * shake + Math.sin(t * 4.3) * shake * 0.4; camera.position.y += Math.sin(t * 2.3 + 1) * shake;
  if (name === 'flash' && p > 0.18 && p < 0.35) { camera.position.x += Math.sin(t * 70) * 0.04; camera.position.y += Math.cos(t * 63) * 0.04; }
  camera.fov = sh.fov ?? 42; camera.updateProjectionMatrix();
  renderer.render(scene, camera);
}
window.FILM = { render, MAP };
Promise.all([document.fonts.load('700 40px "Space Grotesk"'), document.fonts.load('600 30px Inter')]).then(() => { window.FILM_READY = true; });
