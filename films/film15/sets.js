// =====================================================================
// film15 — "One tiny mistake lost a $125 million spacecraft" (Mars Climate Orbiter, 1998–1999)
// =====================================================================
const LIME = '#C6FF3D', REDC = '#ff3b50', CYAN = '#3de8ff', GOLD = '#ffc83d', ORNG = '#ff8a3a';
const ADD = { transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false };
const bub = (txt, size = 80, w = 700, h = 200, W = 1.9, fg = '#111118', bg = '#ffffff', bd = '#07070c') => labelPlane(txt, fg, size, w, h, W, W * h / w, bg, bd);
const glowMat = (c, k = 2.2) => { const m = new THREE.MeshBasicMaterial({ color: c, toneMapped: false }); m.color.multiplyScalar(k); return m; };
const LOOK = {
  eng: () => bean(0xe0782a, { hair: 0x5a3a1e, hairStyle: 'curly', outfit: 'sweater', accent: 0xffffff, pants: 0x2f3b5c, glasses: true, beard: true, id: 31, build: 1.05, tall: 1 }),
  nav: () => bean(0x3a7ad8, { skin: 0xe9b892, hair: 0x15121a, hairStyle: 'short', outfit: 'shirt', accent: 0xffc83d, pants: 0x3a3a44, headphones: true, id: 32, build: 0.96, tall: 1.02 }),
  spk: () => bean(0x2a3450, { hair: 0xb8b8c0, hairStyle: 'swoop', outfit: 'suit', accent: 0xc8402e, glasses: true, id: 40, build: 1.02, tall: 1 }),
  you: () => bean(0x7a4ad8, { hair: 0x2a1a14, hairStyle: 'spiky', outfit: 'hoodie', accent: 0xC6FF3D, pants: 0x24304a, shoe: 0xf2f0ea, id: 45, build: 0.96, tall: 0.98 }),
};
const PERSON = i => { const cols = [0xe2654a, 0x3f9a68, 0x8a58c8, 0xe0a83a, 0x3a8fe0, 0xd85a8a, 0x2aa6a0, 0x9a6a3a];
  return bean(cols[i % 8], { hair: [0x2a1a14, 0x8a4a22, 0x15121a, 0x5a3a1e, 0xc8a060][i % 5], skin: [0xf2dcc6, 0xd8a880, 0xb07850, 0xf0c8a8, 0x8a5a3a][i % 5], glasses: i % 5 === 3, beard: i % 7 === 4, id: i + 50 }); };
function frame4(parent, w, h, t, d, mat) { const g = new THREE.Group(); parent.add(g); const m = mat || toon(0x14161f);
  for (const s of [-1, 1]) { const a = new THREE.Mesh(new THREE.BoxGeometry(w + t * 2, t, d), m); a.position.y = s * (h / 2 + t / 2); g.add(a); const b = new THREE.Mesh(new THREE.BoxGeometry(t, h, d), m); b.position.x = s * (w / 2 + t / 2); g.add(b); } return g; }
// a screen whose canvas is redrawn by draw(key, fn) only when the key changes
function mkScreen(parent, w, h, W = 512, H = 512) { const T = canvasTex(W, H); const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: T.t, toneMapped: false })); parent.add(m); m.T = T; m.k = '';
  m.draw = (key, fn) => { if (key === m.k) return; m.k = key; fn(T.x, W, H); T.t.needsUpdate = true; }; return m; }
function stampTex(text, col, w = 900, h = 300) { const T = canvasTex(w, h), c = T.x; c.save(); c.translate(w / 2, h / 2); c.rotate(-0.08); c.strokeStyle = col; c.lineWidth = 22; rr(c, -w / 2 + 24, -h / 2 + 24, w - 48, h - 48, 30); c.stroke();
  let fs = h * 0.5; c.font = `700 ${fs}px Space Grotesk, sans-serif`; c.textAlign = 'center'; c.textBaseline = 'middle'; while (c.measureText(text).width > w - 110) { fs -= 6; c.font = `700 ${fs}px Space Grotesk, sans-serif`; } c.fillStyle = col; c.fillText(text, 0, 8); c.restore();
  c.globalCompositeOperation = 'destination-out'; for (let i = 0; i < 260; i++) { c.globalAlpha = 0.5 * rnd(i); c.fillRect(rnd(i + 3) * w, rnd(i + 7) * h, 3 + rnd(i) * 9, 2 + rnd(i + 1) * 5); } c.globalAlpha = 1; c.globalCompositeOperation = 'source-over'; T.t.needsUpdate = true; return T; }
const stamp = (text, col, W = 1.6) => { const T = stampTex(text, col); return new THREE.Mesh(new THREE.PlaneGeometry(W, W / 3), new THREE.MeshBasicMaterial({ map: T.t, transparent: true, toneMapped: false })); };

// ============================ THE SPACECRAFT ============================
const foilT = (() => { const T = canvasTex(512, 512), c = T.x; c.fillStyle = '#d8a838'; c.fillRect(0, 0, 512, 512);
  for (let i = 0; i < 220; i++) { const x = rnd(i) * 512, y = rnd(i + 50) * 512, s = 20 + rnd(i + 9) * 60; c.fillStyle = ['#f4d070', '#b8821e', '#e8bc4a', '#8a5a14'][i % 4]; c.globalAlpha = 0.55; c.beginPath(); c.moveTo(x, y); c.lineTo(x + s, y + s * (rnd(i + 3) - 0.5)); c.lineTo(x + s * (rnd(i + 4) - 0.3), y + s); c.fill(); }
  c.globalAlpha = 1; T.t.needsUpdate = true; return T.t; })();
const cellT = (() => { const T = canvasTex(512, 256), c = T.x; c.fillStyle = '#c8ccd8'; c.fillRect(0, 0, 512, 256); for (let i = 0; i < 8; i++) for (let j = 0; j < 4; j++) { const g = c.createLinearGradient(0, j * 64, 0, j * 64 + 60); g.addColorStop(0, '#2a4ab0'); g.addColorStop(1, '#14246a'); c.fillStyle = g; c.fillRect(i * 64 + 4, j * 64 + 4, 56, 56); c.strokeStyle = 'rgba(160,200,255,0.35)'; c.lineWidth = 2; c.beginPath(); c.moveTo(i * 64 + 4, j * 64 + 32); c.lineTo(i * 64 + 60, j * 64 + 32); c.stroke(); } T.t.needsUpdate = true; return T.t; })();
function mkCraft(parent) { const g = new THREE.Group(); parent.add(g); const R = new THREE.Group(); g.add(R); g.R = R;
  inked(new THREE.BoxGeometry(0.85, 0.95, 0.8), toon(0xffffff, { map: foilT }), 1.03, R);
  const top = box(0.9, 0.08, 0.85, 0xe8e8ee, 1.04, R); top.position.y = 0.5; const bot = box(0.9, 0.08, 0.85, 0x9a9aa6, 1.04, R); bot.position.y = -0.5;
  // ONE solar wing (the real craft had a single, lopsided array)
  const arm = inked(new THREE.CylinderGeometry(0.03, 0.03, 0.5, 10), toon(0xc8c8d0), 1.15, R); arm.rotation.z = Math.PI / 2; arm.position.set(0.66, 0.15, 0);
  const W = new THREE.Group(); R.add(W); W.position.set(0.9, 0.15, 0); g.wing = W;
  const pan = inked(new THREE.BoxGeometry(1.35, 0.035, 0.7), toon(0xffffff, { map: cellT }), 1.03, W); pan.position.x = 0.68;
  // high-gain dish
  const dish = new THREE.Group(); R.add(dish); dish.position.set(-0.15, 0.78, 0.1); dish.rotation.x = 0.5; g.dish = dish;
  inked(new THREE.CylinderGeometry(0.035, 0.035, 0.32, 8), toon(0xc8c8d0), 1.15, dish).position.y = -0.12;
  { const pts = []; for (let i = 0; i <= 10; i++) { const r = i / 10 * 0.42; pts.push(new THREE.Vector2(r, r * r * 0.9)); } const d = inked(new THREE.LatheGeometry(pts, 32), toon(0xf4f4f8, { side: THREE.DoubleSide }), 1.03, dish); d.position.y = 0.04; inked(new THREE.ConeGeometry(0.03, 0.2, 8), toon(0x9a9aa6), 1.1, dish).position.y = 0.16; }
  // main engine + 4 little thrusters
  const noz = inked(new THREE.CylinderGeometry(0.1, 0.2, 0.26, 20, 1, true), toon(0x3a3a44, { side: THREE.DoubleSide }), 1.04, R); noz.position.y = -0.67;
  g.main = mkFlames(R, 46, 0x6aa8ff, 0xf0f6ff); g.main.position.y = -0.8;
  g.thr = [[-0.42, 0.42], [0.42, 0.42], [-0.42, -0.42], [0.42, -0.42]].map(([x, z]) => { const n = inked(new THREE.ConeGeometry(0.05, 0.12, 10), toon(0x5a5a64), 1.1, R); n.position.set(x, -0.42, z); const f = mkFlames(R, 14, 0xbcd8ff, 0xffffff); f.position.set(x * 1.1, -0.52, z * 1.1); return f; });
  // re-entry plasma: a hot shell in front + a long trail
  g.plasma = mkFlames(g, 70, 0xff5a1a, 0xfff2c0); g.plasma.rotation.z = Math.PI / 2;  // trail points to +x (craft flies to -x)
  g.shield = new THREE.Mesh(new THREE.SphereGeometry(0.9, 24, 16), new THREE.MeshBasicMaterial({ color: 0xff7a2a, ...ADD, opacity: 0.0 })); g.add(g.shield); g.shield.userData.noShadow = true;
  // little "lb" tag on the foil for the tiny-mistake insert
  g.tag = labelPlane('lbf·s', '#ff3b50', 70, 300, 120, 0.22, 0.088, '#ffffff', '#07070c'); g.tag.position.set(0.12, -0.25, 0.411); R.add(g.tag);
  return g; }

// ============================ SPACE ============================
const space = mkSet('space');
const MARS = mkPlanet(space, 30, { base: 0xc0582e, dark: 0x6a2414, light: 0xe8945a, atmo: 0xff9a6a, glow: 1.3, seed: 3, ice: false });
const EARTH = new THREE.Group(); space.add(EARTH); { const e = new THREE.Mesh(new THREE.SphereGeometry(1, 32, 20), glowMat(0x4aa8ff, 1.4)); EARTH.add(e); const h = new THREE.Sprite(new THREE.SpriteMaterial({ map: FLAMETEX, color: 0x3a8aff, ...ADD, opacity: 0.6 })); h.scale.setScalar(4); EARTH.add(h); }
const CRAFT = mkCraft(space);
const SUNL = new THREE.Sprite(new THREE.SpriteMaterial({ map: FLAMETEX, color: 0xfff2d0, ...ADD, opacity: 1 })); space.add(SUNL); SUNL.material.color.multiplyScalar(2.5);
// trajectories around Mars: tubes on circles around Mars' centre (xy plane)
function arcTube(r, a0, a1, col, rad = 0.09, dash = false) { const pts = []; for (let i = 0; i <= 80; i++) { const a = lerp(a0, a1, i / 80); pts.push(new THREE.Vector3(Math.cos(a) * r, Math.sin(a) * r, 0)); }
  const g = new THREE.Group(); const c = new THREE.CatmullRomCurve3(pts); const segs = dash ? 26 : 1;
  for (let s = 0; s < segs; s++) { if (dash && s % 2) continue; const sub = new THREE.CatmullRomCurve3(pts.slice(Math.floor(s / segs * 80), Math.floor((s + 1) / segs * 80) + 1)); const m = new THREE.Mesh(new THREE.TubeGeometry(sub, 20, rad, 6), glowMat(col, 1.8)); m.userData.noShadow = true; g.add(m); } g.curve = c; return g; }
const ORB = new THREE.Group(); space.add(ORB);            // positioned on Mars' centre in the map shots
const RP = 38, RR = 32.6; const PLAN = arcTube(RP, 2.3, 0.65, 0xC6FF3D, 0.45, true); ORB.add(PLAN);
const REAL = arcTube(RR, 2.3, 0.65, 0xff3b50, 0.5); ORB.add(REAL);
const DOT = new THREE.Mesh(new THREE.SphereGeometry(0.32, 16, 12), glowMat(0xffffff, 2)); space.add(DOT); const DOTH = new THREE.Sprite(new THREE.SpriteMaterial({ map: FLAMETEX, color: 0xffd080, ...ADD, opacity: 0.9 })); DOTH.scale.setScalar(2.2); DOT.add(DOTH);
const L226 = labelPlane('PLANNED\n226 KM', LIME, 92, 620, 260, 3.4, 3.4 * 260 / 620, 'rgba(8,8,14,0.85)', LIME); space.add(L226);
const L57 = labelPlane('REAL\n57 KM', REDC, 100, 620, 260, 3.4, 3.4 * 260 / 620, 'rgba(8,8,14,0.85)', REDC); space.add(L57);
// drift lines near the craft (cruise): planned (lime, dashed) vs real (red)
const DRIFTP = new THREE.Group(); space.add(DRIFTP); const DRIFTR = new THREE.Group(); space.add(DRIFTR);
for (let i = 0; i < 30; i++) { const a = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.05, 0.05), glowMat(0xC6FF3D, 1.6)); a.position.set(-i * 1.0, 0, 0); DRIFTP.add(a); }
{ const pts = []; for (let i = 0; i <= 60; i++) { const x = -i * 0.5; pts.push(new THREE.Vector3(x, -0.012 * x * x, 0)); } const m = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), 60, 0.04, 6), glowMat(0xff3b50, 1.8)); DRIFTR.add(m); }
const MONTH = mkScreen(space, 2.4, 1.0, 600, 250); MONTH.material.transparent = true;
const drawMonth = n => MONTH.draw('m' + n, (c, W, H) => { c.clearRect(0, 0, W, H); c.fillStyle = 'rgba(8,8,14,0.85)'; rr(c, 6, 6, W - 12, H - 12, 30); c.fill(); c.strokeStyle = '#ff3b50'; c.lineWidth = 10; c.stroke(); c.textAlign = 'center'; c.textBaseline = 'middle'; c.font = '700 120px Space Grotesk'; c.fillStyle = '#fff'; c.fillText('MONTH ' + n, W / 2, H / 2 + 6); });
// radio rings from the dish towards Earth
const RINGS = Array.from({ length: 5 }, () => { const m = new THREE.Mesh(new THREE.TorusGeometry(1, 0.03, 6, 40), glowMat(0x3de8ff, 1.6)); m.material.transparent = true; space.add(m); return m; });
const SIGNAL = mkScreen(space, 2.8, 1.15, 640, 260); SIGNAL.material.transparent = true;
const drawSignal = (bars, lost) => SIGNAL.draw('s' + bars + lost, (c, W, H) => { c.clearRect(0, 0, W, H); c.fillStyle = 'rgba(8,8,14,0.86)'; rr(c, 6, 6, W - 12, H - 12, 30); c.fill(); c.strokeStyle = lost ? '#ff3b50' : '#3de8ff'; c.lineWidth = 10; c.stroke();
  c.font = '700 84px Space Grotesk'; c.textAlign = 'left'; c.textBaseline = 'middle'; c.fillStyle = lost ? '#ff3b50' : '#fff'; c.fillText(lost ? 'NO SIGNAL' : 'SIGNAL', 48, H / 2 + 4);
  if (!lost) for (let i = 0; i < 5; i++) { c.fillStyle = i < bars ? '#3de8ff' : 'rgba(255,255,255,0.15)'; c.fillRect(400 + i * 44, H / 2 + 50 - i * 22, 30, 30 + i * 22); } });
const SPACEDUST = Array.from({ length: 30 }, (_, i) => { const m = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.03, 0.04), toon(i % 2 ? 0xd8a838 : 0x9a9aa6)); space.add(m); m.visible = false; return m; });
const QMARK = labelPlane('?', '#ffffff', 200, 256, 256, 1.2, 1.2); space.add(QMARK);

// ============================ LAUNCH PAD (Florida, before dawn) ============================
const pad = mkSet('pad');
mkFloor(pad, 120, 120, 0x3a3a30, 'tile', 6);
{ const sea = new THREE.Mesh(new THREE.PlaneGeometry(400, 200), toon(0x1a3050)); sea.rotation.x = -Math.PI / 2; sea.position.set(0, 0.02, -160); pad.add(sea); }
const PADB = box(8, 1.2, 8, 0x6a6a70, 1.01, pad); PADB.position.y = 0.6;
const TOWER = new THREE.Group(); pad.add(TOWER); TOWER.position.set(-3.2, 0, -0.5);
for (let k = 0; k < 9; k++) { box(1.6, 0.12, 1.6, 0xc83a2a, 1.04, TOWER).position.y = 1.2 + k * 2.4; for (const [x, z] of [[-0.75, -0.75], [0.75, -0.75], [-0.75, 0.75], [0.75, 0.75]]) box(0.12, 2.4, 0.12, 0xc83a2a, 1.06, TOWER).position.set(x, 2.4 + k * 2.4, z); }
for (let k = 0; k < 6; k++) { const l = new THREE.Mesh(new THREE.SphereGeometry(0.12, 8, 6), glowMat(k % 2 ? 0xff3a2a : 0xfff0c0, 2.4)); l.position.set(-3.2 + 0.85, 3 + k * 3.4, 0.3); pad.add(l); }
const ROCKET = new THREE.Group(); pad.add(ROCKET);
{ const body = inked(new THREE.CylinderGeometry(0.62, 0.62, 18, 32), toon(0xf4f4f6), 1.02, ROCKET); body.position.y = 1.2 + 9;
  const stg = inked(new THREE.CylinderGeometry(0.64, 0.64, 0.5, 32), toon(0x2a3a6a), 1.03, ROCKET); stg.position.y = 1.2 + 12.5;
  const fair = inked(new THREE.CylinderGeometry(0.75, 0.62, 3.2, 32), toon(0xf4f4f6), 1.02, ROCKET); fair.position.y = 1.2 + 19.6; const nose = inked(new THREE.ConeGeometry(0.75, 2.2, 32), toon(0xf4f4f6), 1.02, ROCKET); nose.position.y = 1.2 + 22.3;
  for (let i = 0; i < 9; i++) { const a = i / 9 * Math.PI * 2; const b2 = inked(new THREE.CylinderGeometry(0.26, 0.26, 7, 16), toon(0xe8e8ee), 1.04, ROCKET); b2.position.set(Math.cos(a) * 0.88, 1.2 + 3.7, Math.sin(a) * 0.88); const c2 = inked(new THREE.ConeGeometry(0.26, 0.7, 16), toon(0xe8e8ee), 1.04, ROCKET); c2.position.set(Math.cos(a) * 0.88, 1.2 + 7.55, Math.sin(a) * 0.88); } }
const RFLAME = mkFlames(ROCKET, 90, 0xff7a2a, 0xfff6d0); RFLAME.position.y = 1.0;
const SMOKE = Array.from({ length: 40 }, (_, i) => { const m = new THREE.Mesh(new THREE.SphereGeometry(1, 12, 10), toon(i % 3 ? 0xd8d4d0 : 0xb8b4b0)); m.userData.noShadow = true; pad.add(m); return m; });
const padL = new THREE.PointLight(0xffb060, 0, 80, 1.2); padL.position.set(0, 3, 4); pad.add(padL);
const WATCH = Array.from({ length: 7 }, (_, i) => { const b = PERSON(i); pad.add(b.g); return b; });

// ============================ DENVER (Colorado office) ============================
const denver = mkSet('denver');
mkFloor(denver, 16, 14, 0x5a4a5e, 'tile', 2);
mkWall(denver, 16, 6, 0, 3, -2.6, 0, 0xd88a4a); mkWall(denver, 14, 6, -3.4, 3, 0, Math.PI / 2, 0xc07a40); mkWall(denver, 14, 6, 4.6, 3, 0, -Math.PI / 2, 0xc07a40);
const DWIN = new THREE.Group(); denver.add(DWIN); DWIN.position.set(-0.2, 2.45, -2.58);
{ const T = canvasTex(1024, 512), c = T.x; const gr = c.createLinearGradient(0, 0, 0, 512); gr.addColorStop(0, '#5aa0e8'); gr.addColorStop(1, '#cfe6ff'); c.fillStyle = gr; c.fillRect(0, 0, 1024, 512);
  const mtn = (base, col, snow, seed) => { c.fillStyle = col; c.beginPath(); c.moveTo(0, 512); const pk = []; for (let x = 0; x <= 1024; x += 64) { const y = base - rnd(x + seed) * 170; pk.push([x, y]); c.lineTo(x, y); } c.lineTo(1024, 512); c.fill();
    c.fillStyle = snow; for (let i = 1; i < pk.length - 1; i++) { const [x, y] = pk[i]; if (y < base - 90) { c.beginPath(); c.moveTo(x, y); c.lineTo(x - 26, y + 40); c.lineTo(x + 26, y + 40); c.fill(); } } };
  mtn(330, '#6a7aa8', '#ffffff', 3); mtn(420, '#3a5a6a', '#e8f0ff', 9); c.fillStyle = '#2a4a3a'; for (let i = 0; i < 60; i++) { const x = rnd(i) * 1024; c.beginPath(); c.moveTo(x, 470 - rnd(i + 1) * 40); c.lineTo(x - 14, 512); c.lineTo(x + 14, 512); c.fill(); } T.t.needsUpdate = true;
  plane(3.6, 1.8, texMat(T), DWIN).position.z = 0.01; frame4(DWIN, 3.6, 1.8, 0.09, 0.12, toon(0xf4efe6)); box(0.06, 1.8, 0.08, 0xf4efe6, 1.02, DWIN).position.z = 0.03; }
{ const m = shaft(denver, 2.6, 4.4, 0xfff0d0, 0.12); m.position.set(0.2, 2.0, -1.2); m.rotation.set(-0.6, 0.15, 0.4); }
const DDESK = new THREE.Group(); denver.add(DDESK); DDESK.position.set(0.2, 0, -0.6);
box(1.9, 0.07, 0.85, 0x8a5a34, 1.02, DDESK).position.y = 0.74; for (const [x, z] of [[-0.88, -0.36], [0.88, -0.36], [-0.88, 0.36], [0.88, 0.36]]) box(0.06, 0.72, 0.06, 0x5a3420, 1.04, DDESK).position.set(x, 0.36, z);
function mkCRT(parent) { const g = new THREE.Group(); parent.add(g); box(0.62, 0.52, 0.55, 0xe2dccb, 1.03, g).position.y = 0.26; const s = mkScreen(g, 0.5, 0.38, 512, 400); s.position.set(0, 0.28, 0.28); g.scr = s; box(0.5, 0.04, 0.2, 0xd2ccbb, 1.04, g).position.set(0, 0.02, 0.45); return g; }
const DCRT = mkCRT(DDESK); DCRT.position.set(-0.35, 0.78, -0.05);
const drawLbScreen = (q, hi) => DCRT.scr.draw('d' + Math.floor(q * 20) + hi, (c, W, H) => { c.fillStyle = '#0a1a10'; c.fillRect(0, 0, W, H); c.font = '500 38px "JetBrains Mono"'; c.textAlign = 'left';
  const L = ['THRUSTER LOG', 'FIRE 01  1.27 lbf·s', 'FIRE 02  1.31 lbf·s', 'FIRE 03  1.29 lbf·s', 'FIRE 04  1.30 lbf·s', 'FIRE 05  1.28 lbf·s']; const n = Math.ceil(q * L.length);
  L.slice(0, n).forEach((l, i) => { c.fillStyle = i ? '#7aff9a' : '#c8ffd0'; c.fillText(l, 26, 62 + i * 60); }); if (hi) { c.strokeStyle = '#ff3b50'; c.lineWidth = 8; c.beginPath(); c.ellipse(400, 110, 96, 40, 0, 0, 7); c.stroke(); } });
const PRINTER = new THREE.Group(); DDESK.add(PRINTER); PRINTER.position.set(0.5, 0.78, -0.05);
box(0.55, 0.22, 0.42, 0xd8d2c2, 1.03, PRINTER).position.y = 0.11; box(0.4, 0.03, 0.05, 0x2a2a30, 1.05, PRINTER).position.set(0, 0.2, 0.2);
const PAPER = mkScreen(PRINTER, 0.36, 0.5, 400, 560); PAPER.material = toon(0xffffff, { map: PAPER.T.t }); PAPER.position.set(0, 0.22, 0.24);
const drawPaperLb = () => PAPER.draw('p', (c, W, H) => { c.fillStyle = '#f8f4e8'; c.fillRect(0, 0, W, H); c.fillStyle = '#1b1b22'; c.font = '700 40px "JetBrains Mono"'; c.textAlign = 'center'; c.fillText('THRUSTER PUSH', W / 2, 70);
  c.font = '700 96px Space Grotesk'; c.fillText('1.3', W / 2, 220); c.font = '700 70px Space Grotesk'; c.fillStyle = '#d0202a'; c.fillText('POUNDS', W / 2, 320); c.fillStyle = '#9a9aa6'; for (let i = 0; i < 4; i++) c.fillRect(50, 380 + i * 38, 300 - (i % 2) * 80, 12); });
const LBSTAMP = stamp('POUNDS', '#e0202a', 0.4); DDESK.add(LBSTAMP);
const STAMPER = new THREE.Group(); DDESK.add(STAMPER); inked(new THREE.CylinderGeometry(0.06, 0.06, 0.12, 14), toon(0x8a5a34), 1.05, STAMPER).position.y = 0.12; inked(new THREE.CylinderGeometry(0.03, 0.03, 0.12, 10), toon(0x5a3420), 1.06, STAMPER).position.y = 0.24; box(0.28, 0.06, 0.12, 0x2a2a30, 1.04, STAMPER).position.y = 0.03;
mkChair(denver, -0.2, 0.05, Math.PI, 0x3a4a6a);
const ENG = LOOK.eng(); denver.add(ENG.g);
// meeting corner: table + 3 colleagues + a chart board
const MTABLE = new THREE.Group(); denver.add(MTABLE); MTABLE.position.set(2.7, 0, 0.6);
{ const t = inked(new THREE.CylinderGeometry(1.05, 1.05, 0.07, 40), toon(0x6a4430), 1.02, MTABLE); t.position.y = 0.74; inked(new THREE.CylinderGeometry(0.1, 0.25, 0.72, 16), toon(0x4a2a1a), 1.04, MTABLE).position.y = 0.36; for (let i = 0; i < 3; i++) { const p = box(0.22, 0.01, 0.3, 0xffffff, 1.0, MTABLE); p.position.set(Math.cos(i * 2) * 0.55, 0.785, Math.sin(i * 2) * 0.55); p.rotation.y = i; } }
const MEET = [0, 1, 2].map(i => { const b = PERSON(i + 3); denver.add(b.g); return b; });
const CHART = mkScreen(denver, 1.6, 1.1, 640, 440); CHART.position.set(2.7, 2.2, -2.55);
CHART.draw('c', (c, W, H) => { c.fillStyle = '#f4f0e6'; c.fillRect(0, 0, W, H); c.strokeStyle = '#1b1b22'; c.lineWidth = 6; c.strokeRect(6, 6, W - 12, H - 12); c.font = '700 44px Space Grotesk'; c.fillStyle = '#1b1b22'; c.textAlign = 'center'; c.fillText('PATH CHECK', W / 2, 60);
  c.setLineDash([22, 16]); c.strokeStyle = '#3a8a2a'; c.lineWidth = 9; c.beginPath(); c.moveTo(50, 130); c.lineTo(W - 50, 130); c.stroke(); c.setLineDash([]); c.strokeStyle = '#d0202a'; c.beginPath(); c.moveTo(50, 130); c.quadraticCurveTo(W / 2, 150, W - 50, 330); c.stroke();
  c.font = '700 170px Space Grotesk'; c.fillStyle = '#d0202a'; c.fillText('?', W / 2 + 120, 330); });
const NEVER = stamp('NEVER FIXED', '#ff2a3a', 2.0); denver.add(NEVER);
const denL = new THREE.PointLight(0xffe0b0, 0, 9, 1.3); denL.position.set(0.3, 2.6, 0.6); denver.add(denL);

// ============================ PASADENA (mission control, California) ============================
const pasa = mkSet('pasadena');
mkFloor(pasa, 18, 16, 0x1e2433, 'tile', 2);
mkWall(pasa, 18, 7, 0, 3.5, -3.2, 0, 0x1a2a40); mkWall(pasa, 16, 7, -4.2, 3.5, 0, Math.PI / 2, 0x1c2c44); mkWall(pasa, 16, 7, 4.2, 3.5, 0, -Math.PI / 2, 0x1c2c44);
const WALL = mkScreen(pasa, 4.6, 2.6, 1024, 580); WALL.position.set(0, 3.2, -3.15); frame4(pasa, 4.6, 2.6, 0.1, 0.12, toon(0x0a0a10)).position.set(0, 3.2, -3.12);
// wall screen: Mars, planned path (lime dashed) and real path (red); off = 0..1 drift amount; lost = flat line
const drawWall = (off, lost, q = 1) => WALL.draw('w' + Math.round(off * 40) + lost + Math.round(q * 30), (c, W, H) => { c.fillStyle = '#060a18'; c.fillRect(0, 0, W, H); c.strokeStyle = 'rgba(61,232,255,0.12)'; c.lineWidth = 2; for (let x = 0; x < W; x += 64) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, H); c.stroke(); } for (let y = 0; y < H; y += 64) { c.beginPath(); c.moveTo(0, y); c.lineTo(W, y); c.stroke(); }
  if (lost) { c.strokeStyle = '#ff3b50'; c.lineWidth = 8; c.beginPath(); c.moveTo(40, H / 2 + 60); for (let x = 40; x < W - 40; x += 8) c.lineTo(x, H / 2 + 60 + (x < W * q * 0.5 ? 70 * Math.sin(x * 0.12) * (rnd(x) - 0.5) : 0)); c.stroke(); c.font = '700 120px Space Grotesk'; c.fillStyle = '#ff3b50'; c.textAlign = 'center'; c.fillText('NO SIGNAL', W / 2, 190); return; }
  const g = c.createRadialGradient(W - 160, H + 260, 40, W - 160, H + 260, 520); g.addColorStop(0, '#e8945a'); g.addColorStop(0.75, '#a0401e'); g.addColorStop(0.8, '#ff9a6a'); g.addColorStop(0.86, 'rgba(255,154,106,0)'); c.fillStyle = g; c.beginPath(); c.arc(W - 160, H + 260, 560, 0, 7); c.fill();
  c.fillStyle = '#4aa8ff'; c.beginPath(); c.arc(90, 110, 22, 0, 7); c.fill();
  c.setLineDash([26, 18]); c.strokeStyle = LIME; c.lineWidth = 9; c.beginPath(); c.moveTo(90, 110); c.quadraticCurveTo(W * 0.55, 60, W - 200, H - 250); c.stroke(); c.setLineDash([]);
  c.strokeStyle = '#ff3b50'; c.lineWidth = 9; c.beginPath(); c.moveTo(90, 110); const ex = W - 200 + 40 * off, ey = H - 250 + 170 * off; c.quadraticCurveTo(W * 0.55, 60 + 130 * off, lerp(90, ex, q), lerp(110, ey, q * q)); c.stroke();
  c.fillStyle = '#fff'; c.beginPath(); c.arc(lerp(90, ex, q), lerp(110, ey, q * q), 12, 0, 7); c.fill(); });
function mkConsole(parent, x, z, ry) { const g = new THREE.Group(); parent.add(g); g.position.set(x, 0, z); g.rotation.y = ry; box(1.5, 0.75, 0.7, 0x2a3044, 1.02, g).position.y = 0.375; box(1.5, 0.05, 0.72, 0x3a4258, 1.03, g).position.y = 0.77;
  const s = mkScreen(g, 0.58, 0.42, 512, 380); s.position.set(-0.32, 1.1, -0.2); s.rotation.x = -0.12; box(0.64, 0.48, 0.08, 0x14161f, 1.03, g).position.set(-0.32, 1.1, -0.25); const s2 = mkScreen(g, 0.5, 0.36, 512, 380); s2.position.set(0.36, 1.08, -0.2); s2.rotation.x = -0.12; box(0.56, 0.42, 0.08, 0x14161f, 1.03, g).position.set(0.36, 1.08, -0.25);
  for (let i = 0; i < 10; i++) { const k = new THREE.Mesh(new THREE.BoxGeometry(0.05, 0.02, 0.05), glowMat([0xff3b50, 0x3de8ff, 0xC6FF3D, 0xffc83d][i % 4], 1.6)); k.position.set(-0.6 + i * 0.13, 0.8, 0.2); g.add(k); } g.s = s; g.s2 = s2; return g; }
const CONS = [[-1.1, 0.2, 0.1], [1.1, 0.2, -0.1], [-2.6, -1.2, 0.25], [0.0, -1.3, 0], [2.6, -1.2, -0.25]].map(([x, z, r]) => mkConsole(pasa, x, z, r));
const drawWave = (s, i, t, flat_) => s.draw('v' + Math.floor(t * 8) + flat_, (c, W, H) => { c.fillStyle = '#04121c'; c.fillRect(0, 0, W, H); c.strokeStyle = flat_ ? '#ff3b50' : ['#3de8ff', '#C6FF3D', '#ffc83d'][i % 3]; c.lineWidth = 7; c.beginPath(); for (let x = 0; x < W; x += 6) c.lineTo(x, H / 2 + (flat_ ? 0 : 70 * Math.sin(x * 0.03 + t * 6 + i) * Math.sin(x * 0.007 + i))); c.stroke(); c.fillStyle = 'rgba(255,255,255,0.5)'; for (let k = 0; k < 4; k++) c.fillRect(24, 24 + k * 30, 120 + rnd(i + k) * 160, 12); });
const NAVS = CONS[0].s; // the hero's own screen (inserts)
const drawNewton = q => NAVS.draw('n' + Math.floor(q * 20), (c, W, H) => { c.fillStyle = '#04121c'; c.fillRect(0, 0, W, H); c.textAlign = 'center'; c.font = '700 40px "JetBrains Mono"'; c.fillStyle = '#9fc8ff'; c.fillText('INCOMING PUSH', W / 2, 62);
  c.font = '700 120px Space Grotesk'; c.fillStyle = '#ffffff'; c.fillText('1.3', W / 2, 190); c.font = '700 54px Space Grotesk'; c.fillStyle = q > 0.35 ? LIME : '#2a4a3a'; c.fillText('READ AS', W / 2, 262); c.font = '700 80px Space Grotesk'; c.fillText('NEWTONS', W / 2, 345); });
const PALM = new THREE.Group(); pasa.add(PALM); PALM.position.set(-4.15, 2.6, -0.6); PALM.rotation.y = Math.PI / 2;
{ const T = canvasTex(512, 512), c = T.x; const gr = c.createLinearGradient(0, 0, 0, 512); gr.addColorStop(0, '#ff6a8a'); gr.addColorStop(0.6, '#ffb060'); gr.addColorStop(1, '#ffe0a0'); c.fillStyle = gr; c.fillRect(0, 0, 512, 512); c.fillStyle = '#ffe8b0'; c.beginPath(); c.arc(330, 380, 60, 0, 7); c.fill();
  c.fillStyle = '#2a1430'; for (const [x, h] of [[120, 300], [400, 360]]) { c.fillRect(x - 6, 512 - h, 12, h); for (let k = 0; k < 7; k++) { c.save(); c.translate(x, 512 - h); c.rotate(-1.4 + k * 0.45); c.beginPath(); c.ellipse(60, 0, 70, 12, 0, 0, 7); c.fill(); c.restore(); } } c.fillRect(0, 470, 512, 42); T.t.needsUpdate = true;
  plane(1.8, 1.8, texMat(T), PALM); frame4(PALM, 1.8, 1.8, 0.08, 0.1, toon(0x0a0a10)); }
const NAV = LOOK.nav(); pasa.add(NAV.g); mkChair(pasa, -1.1, 0.95, Math.PI + 0.1, 0x2a2a34);
const CREW = Array.from({ length: 4 }, (_, i) => { const b = PERSON(i + 10); pasa.add(b.g); return b; });
const CUP = new THREE.Group(); pasa.add(CUP); inked(new THREE.CylinderGeometry(0.045, 0.04, 0.11, 14), toon(0xffffff), 1.08, CUP).position.y = 0.055;
const PACKET = new THREE.Group(); pasa.add(PACKET); { const p = labelPlane('1.3 POUNDS', '#ffffff', 64, 520, 130, 0.9, 0.225, '#e0202a', '#07070c'); PACKET.add(p); const h = new THREE.Sprite(new THREE.SpriteMaterial({ map: FLAMETEX, color: 0xff5a5a, ...ADD, opacity: 0.6 })); h.scale.set(1.4, 0.6, 1); PACKET.add(h); }
const QBUB = bub('?', 160, 260, 260, 0.5); pasa.add(QBUB);
const pasL = new THREE.PointLight(0x7ac8ff, 0, 8, 1.3); pasL.position.set(-1.1, 1.8, 0.0); pasa.add(pasL);
const wallL = new THREE.PointLight(0x3de8ff, 0, 10, 1.3); wallL.position.set(0, 3, -1.8); pasa.add(wallL);

// ============================ VOID (the balance scale) ============================
const voidS = mkSet('void');
{ const fl = new THREE.Mesh(new THREE.CircleGeometry(5, 60), toon(0x3a1e6a)); fl.rotation.x = -Math.PI / 2; voidS.add(fl); const ring = new THREE.Mesh(new THREE.RingGeometry(4.9, 5.05, 60), glowMat(0xC6FF3D, 1.2)); ring.rotation.x = -Math.PI / 2; ring.position.y = 0.01; voidS.add(ring); }
const SCALE = new THREE.Group(); voidS.add(SCALE);
inked(new THREE.CylinderGeometry(0.5, 0.7, 0.3, 30), toon(0xe8c547), 1.03, SCALE).position.y = 0.15; inked(new THREE.CylinderGeometry(0.09, 0.12, 3.0, 16), toon(0xe8c547), 1.04, SCALE).position.y = 1.6;
const BEAM = new THREE.Group(); SCALE.add(BEAM); BEAM.position.y = 3.1; inked(new THREE.BoxGeometry(3.4, 0.14, 0.14), toon(0xf4d860), 1.04, BEAM); inked(new THREE.SphereGeometry(0.16, 16, 12), toon(0xe8c547), 1.05, BEAM);
const PANS = [-1, 1].map(s => { const hang = new THREE.Group(); BEAM.add(hang); hang.position.x = s * 1.6; const p = new THREE.Group(); SCALE.add(p);
  for (const a of [0, 2.1, 4.2]) { const c = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 1.25, 4), flat(0x2a2a30)); c.position.set(Math.cos(a) * 0.3, 0.6, Math.sin(a) * 0.3); c.rotation.z = Math.cos(a) * 0.24; c.rotation.x = -Math.sin(a) * 0.24; p.add(c); }
  inked(new THREE.CylinderGeometry(0.62, 0.5, 0.08, 30), toon(0xf4d860), 1.04, p); return { hang, p, s }; });
const WLB = new THREE.Group(); PANS[0].p.add(WLB); { inked(new THREE.CylinderGeometry(0.42, 0.48, 0.7, 6), toon(0x5a5a68), 1.04, WLB).position.y = 0.4; const h = inked(new THREE.TorusGeometry(0.14, 0.05, 8, 16), toon(0x5a5a68), 1.08, WLB); h.position.y = 0.86;  }
const WN = new THREE.Group(); PANS[1].p.add(WN); { inked(new THREE.CylinderGeometry(0.17, 0.2, 0.28, 6), toon(0x8a8a98), 1.06, WN).position.y = 0.18;  }
const LBL_LB = labelPlane('1 POUND', '#ffffff', 90, 520, 150, 1.3, 0.375, '#e0202a', '#07070c'); voidS.add(LBL_LB); const LBL_N = labelPlane('1 NEWTON', '#111118', 90, 560, 150, 1.3, 0.35, '#C6FF3D', '#07070c'); voidS.add(LBL_N);
const X445 = labelPlane('×4.45', LIME, 230, 900, 300, 3.0, 1.0, 'rgba(8,8,14,0.85)', LIME); voidS.add(X445);
const VSTARS = Array.from({ length: 60 }, (_, i) => { const m = new THREE.Mesh(new THREE.CircleGeometry(0.03 + rnd(i) * 0.03, 6), glowMat(i % 3 ? 0xffffff : 0xC6FF3D, 1.5)); voidS.add(m); return m; });
const SBEAN = PERSON(7); voidS.add(SBEAN.g);
const voidL = new THREE.PointLight(0xC6FF3D, 0, 12, 1.2); voidL.position.set(0, 5, 2); voidS.add(voidL);

// ============================ PRESS ROOM ============================
const press = mkSet('press');
mkFloor(press, 14, 12, 0x3a2e3e, 'board');
mkWall(press, 14, 6, 0, 3, -2.2, 0, 0x22325a);
for (let i = 0; i < 9; i++) { const f = box(0.9, 5.8, 0.1, i % 2 ? 0x2a3c6a : 0x24345e, 1.0, press); f.position.set(-4 + i * 1.0, 2.9, -2.1 - (i % 2) * 0.05); }
const POD = new THREE.Group(); press.add(POD); POD.position.set(0, 0, -0.6);
box(0.8, 1.1, 0.5, 0x6a4a30, 1.02, POD).position.y = 0.55; box(0.9, 0.06, 0.6, 0x8a5a34, 1.03, POD).position.set(0, 1.12, 0.05);
{ const m = inked(new THREE.CylinderGeometry(0.008, 0.008, 0.35, 6), toon(0x2a2a30), 1.2, POD); m.position.set(0, 1.3, 0.2); m.rotation.x = -0.5; inked(new THREE.SphereGeometry(0.035, 10, 8), toon(0x1a1a1e), 1.1, POD).position.set(0.08, 1.36, 0.28); }
{ const m = shaft(press, 2.4, 4.6, 0xffd8a0, 0.16); m.position.set(0, 3.4, -1.6); m.rotation.z = Math.PI; const lamp = new THREE.Mesh(new THREE.SphereGeometry(0.16, 12, 10), glowMat(0xffe0a0, 2.4)); lamp.position.set(0, 5.6, -1.6); press.add(lamp); for (let i = 0; i < 5; i++) { const st = new THREE.Mesh(new THREE.CircleGeometry(0.08, 5), glowMat(0xffffff, 1.6)); st.position.set(-1.2 + i * 0.6, 4.3 + 0.25 * Math.sin(i * 2), -2.05); press.add(st); } }
const SPK = LOOK.spk(); press.add(SPK.g);
const REPS = Array.from({ length: 6 }, (_, i) => { const b = PERSON(i + 20); press.add(b.g); return b; });
const FLASH = Array.from({ length: 4 }, () => { const m = new THREE.Sprite(new THREE.SpriteMaterial({ map: FLAMETEX, color: 0xffffff, ...ADD, opacity: 0 })); m.scale.setScalar(0.8); press.add(m); return m; });
const CLIP = new THREE.Group(); press.add(CLIP); { box(0.9, 1.2, 0.03, 0x8a5a2a, 1.03, CLIP); const s = mkScreen(CLIP, 0.8, 1.05, 480, 630); s.material = toon(0xffffff, { map: s.T.t }); s.position.z = 0.02; CLIP.s = s; box(0.36, 0.1, 0.05, 0xb8b8c0, 1.05, CLIP).position.set(0, 0.57, 0.03); }
const drawClip = q => CLIP.s.draw('c' + Math.floor(q * 12), (c, W, H) => { c.fillStyle = '#f8f4e8'; c.fillRect(0, 0, W, H); c.fillStyle = '#1b1b22'; c.font = '700 52px Space Grotesk'; c.textAlign = 'left'; c.fillText('CHECKLIST', 40, 80);
  const L = ['FUEL', 'ENGINE', 'RADIO', 'UNITS MATCH?']; L.forEach((l, i) => { const y = 140 + i * 85; c.strokeStyle = '#1b1b22'; c.lineWidth = 7; c.strokeRect(40, y - 44, 60, 60); c.font = '700 50px Space Grotesk'; c.fillStyle = i === 3 ? '#d0202a' : '#1b1b22'; c.fillText(l, 125, y);
    if (i < 3 && q > 0.1 + i * 0.12) { c.strokeStyle = '#2a8a3a'; c.lineWidth = 10; c.beginPath(); c.moveTo(48, y - 16); c.lineTo(66, y + 6); c.lineTo(96, y - 40); c.stroke(); } }); });
const NOBODY = stamp('NOBODY CAUGHT IT', '#ff2a3a', 0.9); CLIP.add(NOBODY); NOBODY.position.set(0, -0.36, 0.05);
const pressL = new THREE.SpotLight(0xfff0d0, 0, 16, 0.5, 0.5, 1); pressL.position.set(0, 5, 3); pressL.target.position.set(0, 1.4, -0.6); press.add(pressL); press.add(pressL.target);

// ============================ ROOM (you, today) ============================
const room = mkSet('room');
mkFloor(room, 12, 12, 0x8a6a8a, 'board');
mkWall(room, 12, 6, 0, 3, -2.0, 0, 0x3a6a8a); mkWall(room, 12, 6, -3.0, 3, 0, Math.PI / 2, 0x346280);
{ const bed = new THREE.Group(); room.add(bed); bed.position.set(-1.9, 0, -0.9); box(1.3, 0.4, 2.0, 0x5a3a2a, 1.02, bed).position.y = 0.2; box(1.25, 0.18, 1.95, 0xe8e0f0, 1.02, bed).position.y = 0.48; box(1.25, 0.12, 1.2, 0x7a4ad8, 1.03, bed).position.set(0, 0.6, 0.35); box(0.6, 0.16, 0.4, 0xffffff, 1.04, bed).position.set(0, 0.64, -0.7); }
{ const P = new THREE.Group(); room.add(P); P.position.set(1.0, 2.6, -1.98); const T = canvasTex(400, 560), c = T.x; c.fillStyle = '#0c0e24'; c.fillRect(0, 0, 400, 560); const g = c.createRadialGradient(200, 300, 10, 200, 300, 150); g.addColorStop(0, '#e8945a'); g.addColorStop(1, '#8a2e14'); c.fillStyle = g; c.beginPath(); c.arc(200, 300, 140, 0, 7); c.fill(); for (let i = 0; i < 50; i++) { c.fillStyle = '#fff'; c.fillRect(rnd(i) * 400, rnd(i + 9) * 560, 2, 2); } c.font = '700 64px Space Grotesk'; c.fillStyle = '#ffc83d'; c.textAlign = 'center'; c.fillText('MARS', 200, 520); T.t.needsUpdate = true; plane(0.9, 1.26, texMat(T), P); }
const FAIRY = Array.from({ length: 14 }, (_, i) => { const m = new THREE.Mesh(new THREE.SphereGeometry(0.04, 8, 6), glowMat(0xffd080, 2.2)); m.position.set(-2.6 + i * 0.4, 4.2 - 0.25 * Math.sin(i / 13 * Math.PI), -1.95); room.add(m); return m; });
const BSCALE = new THREE.Group(); room.add(BSCALE); BSCALE.position.set(0.3, 0, 0.3); box(0.5, 0.06, 0.5, 0xf4f4f6, 1.04, BSCALE).position.y = 0.03; const BDISP = mkScreen(BSCALE, 0.22, 0.08, 256, 96); BDISP.rotation.x = -Math.PI / 2; BDISP.rotation.z = Math.PI; BDISP.position.set(0, 0.062, 0.16);
const YOU = LOOK.you(); room.add(YOU.g);
const BMET = bub('METRIC', 96, 600, 180, 1.15, '#111118', '#C6FF3D'); room.add(BMET);
const BIMP = bub('IMPERIAL', 96, 640, 180, 1.2, '#ffffff', '#ff3b50'); room.add(BIMP);
const roomL = new THREE.PointLight(0xffc890, 0, 8, 1.3); roomL.position.set(1.2, 2.6, 1.6); room.add(roomL);
