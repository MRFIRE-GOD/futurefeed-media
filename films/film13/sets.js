// =====================================================================
// film13 — "Everyone on this video call is fake. Except him." (Hong Kong, January 2024)
// =====================================================================
const LIME = '#C6FF3D', REDC = '#ff3b50', CYAN = '#3de8ff', GOLD = '#ffc83d';
const ADD = { transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false };
const STONEGEO = new THREE.SphereGeometry(0.02, 8, 6), SWHITE = toon(0xffffff), SBLACK = toon(0x111111);
function mkHand(sleeve, cuff = 0xffffff, white = false) { const g = new THREE.Group(); // wrist at origin, fingers point to -y
  const sl = inked(new THREE.CylinderGeometry(0.075, 0.085, 0.5, 18), toon(sleeve), 1.05, g); sl.position.y = 0.27;
  inked(new THREE.CylinderGeometry(0.068, 0.068, 0.05, 18), toon(cuff), 1.05, g).position.y = 0.03;
  const palm = inked(new THREE.SphereGeometry(0.075, 18, 14), toon(SKIN), 1.06, g); palm.position.set(0, -0.07, 0); palm.scale.set(1.0, 1.05, 0.62);
  const fing = (x, z, len, rx, rz) => { const f = new THREE.Group(); f.position.set(x, -0.12, z); f.rotation.set(rx, 0, rz); g.add(f);
    inked(new THREE.CapsuleGeometry(0.019, len, 6, 10), toon(SKIN), 1.12, f).position.y = -len / 2 - 0.01; return f; };
  const idx = fing(-0.022, 0.012, 0.085, 0.1, 0.05), mid = fing(0.018, 0.0, 0.095, 0.05, -0.04);
  fing(0.048, -0.012, 0.03, 1.2, -0.2); fing(0.065, -0.02, 0.025, 1.3, -0.3);          // curled ring + pinky
  const th = fing(-0.07, 0.02, 0.05, 0.4, 0.9);                                         // thumb
  const st = new THREE.Mesh(STONEGEO, white ? SWHITE : SBLACK); st.scale.set(1.25, 0.55, 1.25); st.rotation.z = 1.3; st.position.set(0.0, -0.245, 0.012); g.add(st);
  g.stone = st; g.idx = idx; g.mid = mid; return g; }
// ---------- hair, headset, clothes ----------
function hairShell(b, c, long) { const h = inked(new THREE.SphereGeometry(0.55, 28, 18, Math.PI / 2 + 0.98, Math.PI * 2 - 1.96, 0, long ? Math.PI / 1.45 : Math.PI / 1.9), toon(c, { side: THREE.DoubleSide }), 1.03, b.head); h.position.set(0, 0.03, -0.03); h.scale.set(1.04, 1.05, 1.02);
  const top = inked(new THREE.SphereGeometry(0.47, 24, 14, 0, Math.PI * 2, 0, Math.PI / 2.7), toon(c), 1.03, b.head); top.position.set(0, 0.2, 0.0); top.scale.set(1.08, 0.78, 1.08); }
function bun(b, c) { const m = inked(new THREE.SphereGeometry(0.19, 16, 12), toon(c), 1.07, b.head); m.position.set(0, 0.66, -0.08); }
function headset(b, c = 0x22242e) { const t = new THREE.Mesh(new THREE.TorusGeometry(0.57, 0.035, 8, 32, Math.PI), toon(c)); t.position.y = 0.08; b.head.add(t);
  for (const sx of [-1, 1]) { const e = inked(new THREE.CylinderGeometry(0.13, 0.13, 0.1, 18), toon(c), 1.08, b.head); e.rotation.z = Math.PI / 2; e.position.set(sx * 0.55, 0.06, 0); const r = new THREE.Mesh(new THREE.CircleGeometry(0.06, 16), flat(0xC6FF3D)); r.position.set(sx * 0.612, 0.06, 0); r.rotation.y = sx * Math.PI / 2; b.head.add(r); }
  const mic = new THREE.Mesh(new THREE.CapsuleGeometry(0.018, 0.3, 4, 8), toon(c)); mic.position.set(-0.42, -0.14, 0.32); mic.rotation.set(0.9, 0, -0.5); b.head.add(mic); }
function suit(b, tie = 0x8a1c2a) { const s = new THREE.Mesh(new THREE.CircleGeometry(0.2, 3), flat(0xf4f4f4)); s.rotation.z = -Math.PI / 2; s.scale.set(1.25, 0.75, 1); s.position.set(0, 1.0, 0.507); b.torso.add(s);
  const tt = new THREE.Mesh(new THREE.PlaneGeometry(0.08, 0.3), flat(tie)); tt.position.set(0, 0.88, 0.512); b.torso.add(tt); return b; }
function collar(b, c) { for (const sx of [-1, 1]) { const m = new THREE.Mesh(new THREE.PlaneGeometry(0.21, 0.055), flat(c)); m.position.set(sx * 0.082, 1.0, 0.509); m.rotation.z = sx * 0.75; b.torso.add(m); } for (const y of [0.84, 0.72]) { const m = new THREE.Mesh(new THREE.CircleGeometry(0.02, 12), flat(c)); m.position.set(0, y, 0.508); b.torso.add(m); } }
const LOOK = {
  boss: () => { const b = bean(0x27304e, { hair: 0xb9bcc6 }); suit(b, 0xc02a3a); return b; },
  ann: () => { const b = bean(0xe2654a, { hair: 0x2a1a14 }); bun(b, 0x2a1a14); collar(b, 0xffe2d0); return b; },
  bo: () => { const b = bean(0x3f9a68, { hair: 0x8a4a22 }); glasses(b); collar(b, 0xd8f4e0); return b; },
  cleo: () => { const b = bean(0x8a58c8); hairShell(b, 0x15121a, true); collar(b, 0xe8d8ff); return b; },
  dan: () => { const b = bean(0xe0a83a, { hair: 0x141014 }); suit(b, 0x2a5a9a); return b; },
  him: () => { const b = bean(0x3a8fe0, { hair: 0x17110e }); collar(b, 0xffffff); headset(b); return b; },
  mom: () => { const b = bean(0xe87a9a); hairShell(b, 0x5a3220, false); bun(b, 0x5a3220); collar(b, 0xffffff); return b; },
  you: () => { const b = bean(0x3b3f52, { hair: 0x3a2414 }); hood(b, 0x4b5068); return b; },
  tech: () => { const b = bean(0x2aa6a0, { hair: 0x6a6a72 }); glasses(b); badge(b); return b; },
  thief: () => { const b = bean(0x1c1c28); hood(b, 0x15151f); return b; },
};
// ---------- deepfake character: a normal bean plus its red scan mesh, cut by a moving clip plane ----------
const WIREC = 0xff3b50;
function mkFake(kind, parent, cellPlanes = [], wire = WIREC) {
  const real = LOOK[kind](), holo = LOOK[kind](); parent.add(real.g); parent.add(holo.g);
  const kr = new THREE.Plane(V3(0, 1, 0), 100), kh = new THREE.Plane(V3(0, -1, 0), -100);
  const walk = (b, fn) => { const L = []; b.g.traverse(o => { if (o.isMesh) L.push(o); }); L.forEach(fn); };
  walk(real, m => { m.material = m.material.clone(); m.material.clippingPlanes = [...cellPlanes, kr]; m.material.clipShadows = true; });
  const wm = new THREE.MeshBasicMaterial({ color: wire, wireframe: true, toneMapped: false, clippingPlanes: [...cellPlanes, kh] });
  const dm = new THREE.MeshBasicMaterial({ color: 0x1c0610, toneMapped: false, clippingPlanes: [...cellPlanes, kh] });
  const em = new THREE.MeshBasicMaterial({ color: 0xffd0d4, toneMapped: false, side: THREE.DoubleSide, clippingPlanes: [...cellPlanes, kh] });
  walk(holo, m => { if (m.material === INK) { m.visible = false; return; } const g = m.geometry.type; if (g === 'CircleGeometry' || g === 'PlaneGeometry' || (g === 'TorusGeometry' && !m.material.isMeshToonMaterial)) { m.material = em; return; } m.material = dm; const w = new THREE.Mesh(m.geometry, wm); w.scale.setScalar(1.006); m.add(w); });
  holo.eyes.forEach(e => { e.p.material = dm; }); holo.mouth.material = em;
  const f = { real, holo, wm, noShadow: true,
    at(x, y, z, s, ry = 0) { for (const b of [real, holo]) { b.g.position.set(x, y, z); b.g.scale.setScalar(s); b.g.rotation.y = ry; } },
    pose(o) { pose(real, o); pose(holo, o); },
    scan(axis, v, flip = 1) { // real is kept on the + side of v (flip=1)
      if (axis === 'none') { real.g.visible = true; holo.g.visible = false; kr.set(V3(0, 1, 0), 100); return; }
      if (axis === 'all') { real.g.visible = false; holo.g.visible = true; kh.set(V3(0, 1, 0), 100); return; }
      real.g.visible = holo.g.visible = true; const n = axis === 'y' ? V3(0, flip, 0) : V3(flip, 0, 0); kr.set(n, -v * flip); kh.set(n.clone().negate(), v * flip); } };
  return f; }
// clip a normal bean to its video tile
function clipBean(b, planes) { b.g.traverse(o => { if (o.isMesh) { o.material = o.material.clone(); o.material.clippingPlanes = planes; o.material.clipShadows = true; } }); }
const scanBar = (parent, w, c = WIREC) => { const g = new THREE.Group(); parent.add(g); const a = plane(w, 0.03, new THREE.MeshBasicMaterial({ color: 0xffffff, toneMapped: false }), g); const b = plane(w, 0.32, new THREE.MeshBasicMaterial({ color: c, ...ADD, opacity: 0.4, side: THREE.DoubleSide }), g); a.position.z = 0.01; return g; };
function frame4(parent, w, h, t, d, mat) { const g = new THREE.Group(); parent.add(g); const m = mat || toon(0x14161f);
  for (const s of [-1, 1]) { const a = new THREE.Mesh(new THREE.BoxGeometry(w + t * 2, t, d), m); a.position.y = s * (h / 2 + t / 2); g.add(a); const b = new THREE.Mesh(new THREE.BoxGeometry(t, h, d), m); b.position.x = s * (w / 2 + t / 2); g.add(b); } g.mat = m; return g; }
// generic video tile: coloured backdrop with a few room props, coloured frame
function mkTile(parent, x, y, w, h, bg, deco) { const g = new THREE.Group(); parent.add(g); g.position.set(x, y, 0);
  const back = plane(w, h, toon(bg), g); back.position.z = -0.8;
  for (const s of [-1, 1]) { const m = new THREE.Mesh(new THREE.PlaneGeometry(0.8, h), toon(bg)); m.position.set(s * w / 2, 0, -0.4); m.rotation.y = -s * Math.PI / 2; g.add(m); const m2 = new THREE.Mesh(new THREE.PlaneGeometry(w, 0.8), toon(bg)); m2.position.set(0, s * h / 2, -0.4); m2.rotation.x = s * Math.PI / 2; g.add(m2); }
  const P = (pw, ph, c, px, py) => { const m = plane(pw, ph, flat(c), g); m.position.set(px, py, -0.78); return m; };
  if (deco === 'win') { P(w * 0.36, h * 0.5, 0xffd9a0, -w * 0.28, h * 0.16); P(0.03, h * 0.5, 0x2a2a36, -w * 0.28, h * 0.16).position.z = -0.77; }
  if (deco === 'shelf') { for (const k of [0, 1]) { P(w * 0.8, 0.03, 0x2a1a14, 0, h * (0.02 + k * 0.26)); for (let i = 0; i < 9; i++) if (rnd(i + k * 9) > 0.25) P(0.06, 0.13 + rnd(i) * 0.08, [0xf2c14e, 0x3a86c8, 0xe85d4a, 0xf0f0f0][(i + k) % 4], -w * 0.36 + i * w * 0.09, h * (0.02 + k * 0.26) + 0.1); } }
  if (deco === 'art') { P(0.34, 0.42, 0xf4f0e6, w * 0.3, h * 0.16); P(0.2, 0.2, 0xe85d4a, w * 0.3, h * 0.16).position.z = -0.77; }
  if (deco === 'plant') { for (let i = 0; i < 5; i++) { const l = P(0.09, 0.42, 0x2f8a52, w * 0.34 + (i - 2) * 0.06, 0.0); l.rotation.z = (2 - i) * 0.3; } }
  g.fr = frame4(g, w, h, 0.045, 0.12, new THREE.MeshBasicMaterial({ color: 0x20222e, toneMapped: false })); return g; }

// ============================ WALL (the group video call) ============================
const wall = mkSet('wall');
{ const f = mkFloor(wall, 40, 40, 0x171428); f.position.y = -0.02; }
const TW = 1.6, TH = 1.3;
const TILES = [['boss', -0.84, 3.52, 0x3a5a94, 'win'], ['ann', 0.84, 3.52, 0xf0b48a, 'art'], ['bo', -0.84, 2.14, 0xa8d8b8, 'plant'], ['him', 0.84, 2.14, 0x2d6a78, 'shelf'], ['cleo', -0.84, 0.76, 0xc8a8ec, 'shelf'], ['dan', 0.84, 0.76, 0x6a7ac0, 'win']]
  .map(([k, x, y, bg, d], i) => { const g = mkTile(wall, x, y, TW, TH, bg, d); const planes = [new THREE.Plane(V3(0, 1, 0), -(y - TH / 2)), new THREE.Plane(V3(1, 0, 0), -(x - TW / 2)), new THREE.Plane(V3(-1, 0, 0), x + TW / 2), new THREE.Plane(V3(0, -1, 0), y + TH / 2)];
    const T = { k, x, y, g, i }; if (k === 'him') { T.b = LOOK.him(); clipBean(T.b, planes); wall.add(T.b.g); } else T.f = mkFake(k, wall, planes);
    T.stamp = labelPlane(k === 'him' ? 'REAL' : 'FAKE', '#ffffff', 92, 340, 130, 0.72, 0.275, k === 'him' ? '#3f8f10' : '#d8152c', '#ffffff'); T.stamp.position.set(x + (k === 'him' ? 0.4 : -0.4), y - TH / 2 + 0.2, 0.14); T.stamp.rotation.z = k === 'him' ? -0.05 : 0.08; wall.add(T.stamp);
    T.tag = labelPlane(k === 'boss' ? 'CFO (UK)' : k === 'him' ? 'HIM' : 'COLLEAGUE', '#ffffff', 54, 380, 90, 0.62, 0.147, 'rgba(10,10,18,0.92)', '#0a0a12'); T.tag.position.set(x - 0.43, y - TH / 2 + 0.12, 0.1); wall.add(T.tag);
    T.bar = scanBar(wall, TW); return T; });
const HIMT = TILES[3];
// dark slab behind tiles + plywood back side with struts
const PLY = new THREE.Group(); wall.add(PLY);
{ for (const T of TILES) { const p = box(TW + 0.04, TH + 0.04, 0.05, 0xb98a56, 1.01, PLY); p.position.set(T.x, T.y, -0.9); for (const s of [-1, 1]) { const st = box(0.09, TH, 0.09, 0x8a6238, 1.02, PLY); st.position.set(T.x + s * 0.6, T.y, -0.98); } const cr = box(1.7, 0.08, 0.06, 0x8a6238, 1.02, PLY); cr.position.set(T.x, T.y, -1.0); cr.rotation.z = 0.65;
    const l = labelPlane('EMPTY', '#3a2412', 90, 420, 130, 0.9, 0.28); l.position.set(T.x, T.y + 0.42, -1.06); l.rotation.y = Math.PI; PLY.add(l); } }
const THIEF = LOOK.thief(); wall.add(THIEF.g);
const MACH = new THREE.Group(); wall.add(MACH); MACH.position.set(0.55, 0, -2.5);
box(1.3, 1.0, 0.8, 0x3a3f5a, 1.03, MACH).position.y = 0.5;
const REELS = [-0.32, 0.32].map(x => { const g = new THREE.Group(); MACH.add(g); g.position.set(x, 1.38, 0); inked(new THREE.CylinderGeometry(0.3, 0.3, 0.08, 28), toon(0xd8dae6), 1.05, g).rotation.x = Math.PI / 2; for (let i = 0; i < 3; i++) { const h = new THREE.Mesh(new THREE.CircleGeometry(0.075, 16), flat(0x15151f)); h.position.set(Math.cos(i * 2.094) * 0.16, Math.sin(i * 2.094) * 0.16, -0.05); h.rotation.y = Math.PI; g.add(h); } return g; });
const PLAYT = canvasTex(512, 512); { const c = PLAYT.x; c.fillStyle = '#d8152c'; c.beginPath(); c.arc(256, 256, 250, 0, 7); c.fill(); c.lineWidth = 18; c.strokeStyle = '#fff'; c.beginPath(); c.arc(256, 256, 236, 0, 7); c.stroke(); c.fillStyle = '#fff'; c.beginPath(); c.moveTo(190, 140); c.lineTo(190, 372); c.lineTo(390, 256); c.fill(); PLAYT.t.needsUpdate = true; }
const PLAYB = new THREE.Group(); MACH.add(PLAYB); PLAYB.position.set(0, 0.55, -0.44); { const cy = inked(new THREE.CylinderGeometry(0.33, 0.33, 0.1, 32), toon(0xa01020), 1.05, PLAYB); cy.rotation.x = Math.PI / 2; const m = plane(0.62, 0.62, new THREE.MeshBasicMaterial({ map: PLAYT.t, transparent: true, toneMapped: false }), PLAYB); m.position.z = -0.06; m.rotation.y = Math.PI; }
const RECL = labelPlane('PRE-RECORDED', '#ffffff', 84, 720, 150, 1.75, 0.365, '#d8152c', '#ffffff'); wall.add(RECL); RECL.rotation.y = Math.PI; RECL.position.set(0, 3.0, -1.9);
const backL = new THREE.PointLight(0xffb070, 0, 12, 1.2); backL.position.set(-0.5, 3.4, -4.6); wall.add(backL);

// ============================ STAGE (him in front of the giant boss) ============================
const stage = mkSet('stage');
mkFloor(stage, 40, 40, 0x1c1836);
const SW = 3.1, SH = 3.9, SY = 2.75;
{ const g = mkTile(stage, 0, SY, SW, SH, 0x3a5a94, 'win'); g.position.z = -2; stage.tile = g; }
const stPl = [new THREE.Plane(V3(0, 1, 0), -(SY - SH / 2)), new THREE.Plane(V3(1, 0, 0), SW / 2), new THREE.Plane(V3(-1, 0, 0), SW / 2), new THREE.Plane(V3(0, -1, 0), SY + SH / 2)];
const BIGBOSS = mkFake('boss', stage, stPl);
const stBar = scanBar(stage, SH); stBar.rotation.z = Math.PI / 2;
const SHIM = LOOK.him(); stage.add(SHIM.g);
{ const d = box(1.5, 0.07, 0.6, 0x7a4a2c, 1.02, stage); d.position.set(0.7, 0.62, 0.75); stage.desk = d; const l = box(0.12, 0.62, 0.4, 0x4a2c1a, 1.02, stage); l.position.set(0.1, 0.3, 0.75); }
const CASHTEX = canvasTex(256, 128); { const c = CASHTEX.x; c.fillStyle = '#58b368'; c.fillRect(0, 0, 256, 128); c.strokeStyle = '#1e5a30'; c.lineWidth = 12; c.strokeRect(10, 10, 236, 108); c.fillStyle = '#e6ffe0'; c.beginPath(); c.arc(128, 64, 36, 0, 7); c.fill(); c.fillStyle = '#1e5a30'; c.font = '700 60px Space Grotesk, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('$', 128, 68); CASHTEX.t.needsUpdate = true; }
const cashMat = new THREE.MeshBasicMaterial({ map: CASHTEX.t, toneMapped: false });
const CASHM = [toon(0x3f8f50), toon(0x3f8f50), cashMat, cashMat, cashMat, cashMat];
const mkCash = (parent, n, s = 1) => Array.from({ length: n }, () => { const m = new THREE.Mesh(new THREE.BoxGeometry(0.34 * s, 0.17 * s, 0.07 * s), CASHM); parent.add(m); return m; });
const SCASH = mkCash(stage, 26);
const S25 = labelPlane('$25,000,000', LIME, 118, 760, 170, 2.25, 0.5, 'rgba(8,8,14,0.94)', LIME); stage.add(S25);
const BUBS = { intro: labelPlane('INTRODUCE\nYOURSELF', '#111118', 92, 620, 260, 1.7, 0.71, '#ffffff', '#07070c'), order: labelPlane('SEND THE MONEY', '#ffffff', 80, 720, 160, 2.2, 0.49, '#d8152c', '#ffffff') };
Object.values(BUBS).forEach(b => stage.add(b)); // stroke is black; fine on white bubble

// ============================ OFFICE (Hong Kong) ============================
const office = mkSet('office');
mkFloor(office, 20, 20, 0x5a4a5e); 
mkWall(office, 3.2, 6, -3.1, 3, -2, 0, 0x2f6f78); mkWall(office, 3.2, 6, 3.1, 3, -2, 0, 0x2f6f78); mkWall(office, 3.1, 1.0, 0, 0.5, -2, 0, 0x2f6f78); mkWall(office, 3.1, 2.4, 0, 4.8, -2, 0, 0x2f6f78);
mkWall(office, 12, 6, -3.4, 3, 0, Math.PI / 2, 0x28606a); mkWall(office, 12, 6, 3.4, 3, 0, -Math.PI / 2, 0x28606a);
{ const fr = frame4(office, 3.0, 2.5, 0.08, 0.14, toon(0xe8dcc8)); fr.position.set(0, 2.3, -1.98); const m = box(0.06, 2.5, 0.08, 0xe8dcc8, 1.0, office); m.position.set(0, 2.3, -1.98); }
const SKYT = canvasTex(1024, 1024); { const c = SKYT.x; const gr = c.createLinearGradient(0, 0, 0, 1024); gr.addColorStop(0, '#5a3a8a'); gr.addColorStop(0.5, '#ff7a6a'); gr.addColorStop(1, '#ffc878'); c.fillStyle = gr; c.fillRect(0, 0, 1024, 1024); c.fillStyle = '#ffe9b0'; c.beginPath(); c.arc(700, 520, 80, 0, 7); c.fill();
  c.fillStyle = '#7a3f70'; c.beginPath(); c.moveTo(0, 760); c.quadraticCurveTo(250, 520, 480, 700); c.quadraticCurveTo(760, 500, 1024, 720); c.lineTo(1024, 1024); c.lineTo(0, 1024); c.fill();
  for (let i = 0; i < 26; i++) { const x = i * 42 - 20, h = 180 + rnd(i * 5) * 420, w = 38 + rnd(i) * 34; c.fillStyle = i % 2 ? '#2a2250' : '#3a2a60'; c.fillRect(x, 1024 - h, w, h); if (i % 5 === 0) c.fillRect(x + w / 2 - 3, 1024 - h - 70, 6, 70); c.fillStyle = '#ffd98a'; for (let y = 1024 - h + 14; y < 1010; y += 22) for (let k = 6; k < w - 8; k += 14) if (rnd(i * 77 + y * 3 + k) > 0.5) c.fillRect(x + k, y, 7, 10); } SKYT.t.needsUpdate = true; }
{ const p = plane(6.4, 6.4, texMat(SKYT), office); p.position.set(0.3, 2.4, -4.5); }
{ const d = box(2.4, 0.09, 0.8, 0xb0713c, 1.02, office); d.position.set(0, 0.7, 0.45); const f = box(2.2, 0.62, 0.06, 0x7a4a26, 1.02, office); f.position.set(0, 0.34, 0.6); }
const OHIM = LOOK.him(); office.add(OHIM.g);
const LAP = new THREE.Group(); office.add(LAP); LAP.position.set(0.55, 0.75, 0.42); LAP.rotation.y = -0.35; { box(0.62, 0.03, 0.42, 0xc8ccd8, 1.02, LAP).position.y = 0.015; const l = box(0.62, 0.42, 0.03, 0xd8dce6, 1.03, LAP); l.position.set(0, 0.22, 0.2); l.rotation.x = 0.2; const o = new THREE.Mesh(new THREE.CircleGeometry(0.05, 20), flat(0x8a90a0)); o.position.set(0, 0.23, 0.225); o.rotation.x = 0.2; LAP.add(o); }
{ const mug = inked(new THREE.CylinderGeometry(0.08, 0.07, 0.17, 18), toon(0xe85d4a), 1.06, office); mug.position.set(-0.85, 0.83, 0.45); const pl = new THREE.Group(); office.add(pl); pl.position.set(-1.75, 0, -1.1); inked(new THREE.CylinderGeometry(0.26, 0.2, 0.45, 18), toon(0xe8dcc8), 1.04, pl).position.y = 0.23; for (let i = 0; i < 9; i++) { const l = inked(new THREE.ConeGeometry(0.1, 1.1, 6), toon(0x3a9a5a), 1.06, pl); l.position.set(Math.cos(i * 0.7) * 0.22, 0.95, Math.sin(i * 0.7) * 0.22); l.rotation.set(Math.sin(i * 0.7) * 0.45, 0, -Math.cos(i * 0.7) * 0.45); } }
const BUBO = { mail: labelPlane('1 NEW MESSAGE', '#ffffff', 74, 640, 140, 1.5, 0.33, '#2a62d8', '#ffffff'), scam: labelPlane('SCAM?', '#ffffff', 120, 480, 190, 1.35, 0.53, '#d8152c', '#ffffff'), right: labelPlane('HE\'S RIGHT', '#C6FF3D', 100, 640, 170, 1.7, 0.45, '#0a0a12', '#C6FF3D'), ok: labelPlane('IT\'S REALLY THEM', '#ffffff', 74, 680, 140, 1.75, 0.36, '#3f8f10', '#ffffff') };
Object.values(BUBO).forEach(b => office.add(b));
// insert: the message on a big tablet screen (far corner of the office, x=20)
const MAIL = new THREE.Group(); office.add(MAIL); MAIL.position.set(20, 0, 0);
const MT = canvasTex(900, 1200); let mKey = '';
function drawMail(p) { const q = Math.floor(p * 30); if (mKey === q) return; mKey = q; const c = MT.x; c.fillStyle = '#f4f5fa'; c.fillRect(0, 0, 900, 1200); c.fillStyle = '#2a62d8'; c.fillRect(0, 0, 900, 170); c.fillStyle = '#fff'; c.font = '700 80px Space Grotesk, sans-serif'; c.textAlign = 'left'; c.textBaseline = 'middle'; c.fillText('Message', 60, 90);
  c.fillStyle = '#27304e'; c.beginPath(); c.arc(140, 310, 85, 0, 7); c.fill(); c.fillStyle = '#f2dcc6'; c.beginPath(); c.arc(140, 300, 48, 0, 7); c.fill(); c.fillStyle = '#b9bcc6'; c.beginPath(); c.arc(140, 285, 50, Math.PI, 0); c.fill();
  c.fillStyle = '#111118'; c.font = '700 78px Space Grotesk, sans-serif'; c.fillText('Finance chief', 260, 280); c.fillStyle = '#6a7080'; c.font = '600 56px Inter, sans-serif'; c.fillText('UK head office', 260, 360);
  c.strokeStyle = '#d0d4e0'; c.lineWidth = 5; c.beginPath(); c.moveTo(50, 450); c.lineTo(850, 450); c.stroke();
  const k = clamp((p - 0.15) / 0.12); c.save(); c.translate(450, 680); c.rotate(-0.06); c.scale(1.6 - 0.6 * k, 1.6 - 0.6 * k); c.globalAlpha = k; c.fillStyle = '#d8152c'; rr(c, -390, -170, 780, 340, 40); c.fill(); c.fillStyle = '#fff'; c.textAlign = 'center'; c.font = '700 150px Space Grotesk, sans-serif'; c.fillText('SECRET', 0, -65); c.font = '700 112px Space Grotesk, sans-serif'; c.fillText('PAYMENT', 0, 85); c.restore();
  c.fillStyle = '#c8ccd8'; for (let i = 0; i < 4; i++) { rr(c, 60, 940 + i * 62, [780, 700, 760, 420][i] * clamp((p - 0.3 - i * 0.08) / 0.1) + 1, 30, 14); c.fill(); } MT.t.needsUpdate = true; }
box(1.62, 2.12, 0.08, 0x15151f, 1.02, MAIL).position.set(0, 1.9, 0); { const s = plane(1.5, 2.0, texMat(MT), MAIL); s.position.set(0, 1.9, 0.06); const w = plane(9, 9, toon(0x28606a), MAIL); w.position.set(0, 2, -1.6); for (let i = 0; i < 7; i++) { const o = new THREE.Mesh(new THREE.CircleGeometry(0.2 + rnd(i) * 0.25, 24), new THREE.MeshBasicMaterial({ color: [0xffb060, 0xff7a6a, 0x7ad8ff][i % 3], transparent: true, opacity: 0.35, toneMapped: false })); o.position.set(rnd(i * 3) * 3.4 - 1.7, 0.4 + rnd(i * 7) * 3.6, -1.5); MAIL.add(o); } }
// insert: SEND key and a hand (x=-20)
const SENDG = new THREE.Group(); office.add(SENDG); SENDG.position.set(-20, 0, 0);
{ const f = box(1.8, 0.1, 2.4, 0x2a2e44, 1.0, SENDG); f.position.set(0, -0.05, 0); for (let r = 0; r < 7; r++) for (let k = 0; k < 7; k++) { if (Math.abs(k - 3) < 1.6 && r > 1 && r < 5) continue; const b = box(0.2, 0.06, 0.2, 0x454b6a, 1.05, SENDG); b.position.set((k - 3) * 0.24, 0.03, (r - 3) * 0.24); } }
const SENDK = new THREE.Group(); SENDG.add(SENDK); { box(0.66, 0.12, 0.62, 0x3f9a2a, 1.05, SENDK).position.y = 0.06; const l = labelPlane('SEND', '#ffffff', 130, 420, 300, 0.6, 0.43); l.rotation.x = -Math.PI / 2; l.position.y = 0.125; SENDK.add(l); }
const SHAND = mkHand(0x3a8fe0); SHAND.stone.visible = false; SHAND.scale.setScalar(1.9); SENDG.add(SHAND);

// ============================ CITY (Hong Kong harbour) ============================
const city = mkSet('city');
{ const w = mkFloor(city, 200, 200, 0x16305a); w.position.y = 0; }
const WINT = [0, 1, 2, 3].map(k => { const T = canvasTex(128, 512); const c = T.x; c.fillStyle = ['#1c2350', '#2a1f55', '#14304e', '#331f48'][k]; c.fillRect(0, 0, 128, 512); for (let y = 10; y < 500; y += 20) for (let x = 8; x < 120; x += 16) if (rnd(x * 7 + y * 13 + k * 31) > 0.45) { c.fillStyle = ['#ffd98a', '#8ae0ff', '#ffb0a0', '#fff2c8'][Math.floor(rnd(x + y * 3 + k) * 4)]; c.fillRect(x, y, 9, 11); } T.t.needsUpdate = true; return new THREE.MeshBasicMaterial({ map: T.t, toneMapped: false }); });
const NEON = [];
for (let i = 0; i < 46; i++) { const row = i % 3, h = 3 + rnd(i * 5) * 8 - row * -1.6, w = 1.0 + rnd(i) * 0.9; const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, 1.2), WINT[i % 4]); m.position.set((Math.floor(i / 3) - 7.5) * 1.75 + row * 0.6, h / 2 + 0.3, -9 - row * 2.6); city.add(m);
  if (i % 4 === 0) { const n = new THREE.Mesh(new THREE.BoxGeometry(0.12, h * 0.8, 0.08), flat([0xff3b8a, 0x3de8ff, 0xffc83d, 0x8aff5a][(i / 4) % 4])); n.position.set(m.position.x + w * 0.3, h / 2 + 0.4, m.position.z + 0.66); city.add(n); NEON.push(n); } if (i % 5 === 0) { const a = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.05, 1.6), flat(0xc0c8e0)); a.position.set(m.position.x, h + 1.0, m.position.z); city.add(a); } }
{ const b = box(40, 0.5, 1.5, 0x2a2446, 1.0, city); b.position.set(0, 0.1, -8); for (let i = 0; i < 5; i++) { const m = new THREE.Mesh(new THREE.ConeGeometry(7, 9 + rnd(i) * 5, 5), flat(0x2c1f52)); m.position.set((i - 2) * 8, 3, -24); city.add(m); } const mo = new THREE.Mesh(new THREE.CircleGeometry(1.5, 40), flat(0xfff0c8)); mo.position.set(3.6, 14, -30); city.add(mo); }
const REFL = Array.from({ length: 60 }, (_, i) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(0.5 + rnd(i) * 1.1, 0.05), new THREE.MeshBasicMaterial({ color: [0xffd98a, 0x3de8ff, 0xff3b8a, 0xffffff][i % 4], transparent: true, opacity: 0.6, toneMapped: false })); m.rotation.x = -Math.PI / 2; m.position.set(rnd(i * 3) * 12 - 6, 0.02, -7 + rnd(i * 5) * 9); city.add(m); return m; });
const BOAT = new THREE.Group(); city.add(BOAT); { const h = inked(new THREE.CylinderGeometry(0.42, 0.26, 2.4, 4, 1), toon(0x6a3a22), 1.05, BOAT); h.rotation.z = Math.PI / 2; h.position.y = 0.2; h.scale.z = 1.3; for (const [x, s] of [[-0.65, 0.8], [0.1, 1.15], [0.8, 0.7]]) { const sh = new THREE.Shape(); sh.moveTo(-0.32, 0); sh.quadraticCurveTo(-0.55, 0.8, -0.1, 1.7); sh.lineTo(0.34, 1.35); sh.quadraticCurveTo(0.5, 0.6, 0.36, 0); const g = inked(new THREE.ExtrudeGeometry(sh, { depth: 0.05, bevelEnabled: false }), toon(0xe0402e), 1.03, BOAT); g.scale.setScalar(s); g.position.set(x, 0.5, 0); for (let k = 1; k < 4; k++) { const r = new THREE.Mesh(new THREE.BoxGeometry(0.75 * s, 0.03, 0.08), toon(0x7a1c14)); r.position.set(x, 0.5 + k * 0.36 * s, 0.03); BOAT.add(r); } } }

// ============================ SHELLS (Sydney harbour, day) ============================
const shells = mkSet('shells');
{ const w = mkFloor(shells, 160, 160, 0x2a9ad0); w.position.y = -0.05; const p = box(9, 0.5, 4.4, 0xe0b894, 1.01, shells); p.position.set(0, 0.2, -5); const s = box(7.6, 0.35, 3.6, 0xc89a78, 1.01, shells); s.position.set(0, 0.6, -5); }
function shellGeo(L, H, Wd) { const N = 18, M = 10, pos = [], idx = []; for (const s of [-1, 1]) { const base = pos.length / 3; for (let i = 0; i <= N; i++) { const u = i / N; const P = [-L * 0.55 + L * 1.15 * Math.pow(u, 0.9), H * Math.sin(u * Math.PI / 2), 0], F = [L * 0.08 + L * 0.1 * u, 0, s * Wd]; const m = [(P[0] + F[0]) / 2 + 0.02, (P[1] + F[1]) / 2 + H * 0.13, s * Wd * 0.8]; for (let j = 0; j <= M; j++) { const v = j / M, a = (1 - v) * (1 - v), b = 2 * v * (1 - v), c = v * v; pos.push(P[0] * a + m[0] * b + F[0] * c, P[1] * a + m[1] * b + F[1] * c, P[2] * a + m[2] * b + F[2] * c); } } for (let i = 0; i < N; i++) for (let j = 0; j < M; j++) { const q = base + i * (M + 1) + j; idx.push(q, q + 1, q + M + 1, q + 1, q + M + 2, q + M + 1); } }
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pos, 3)); g.setIndex(idx); g.computeVertexNormals(); return g; }
const SHELLM = new THREE.MeshToonMaterial({ color: 0xfffaf0, gradientMap: ramp, side: THREE.DoubleSide });
for (const [x, z, s, f] of [[-2.0, -4.5, 1.0, 1], [-0.9, -4.5, 1.35, 1], [0.4, -4.5, 1.75, 1], [2.3, -4.5, 1.0, -1], [-1.2, -6.2, 1.2, 1], [0.1, -6.2, 1.6, 1], [1.5, -6.2, 2.05, 1]]) { const g = new THREE.Group(); shells.add(g); const G = shellGeo(1.5, 1.7, 0.75); g.add(new THREE.Mesh(G, SHELLM)); const gl = new THREE.Mesh(G, toon(0x6a4a3a, { side: THREE.DoubleSide })); gl.scale.set(0.9, 0.93, 0.9); g.add(gl); g.position.set(x, 0.75, z); g.scale.set(s * f, s, s); }
const SAILS = Array.from({ length: 4 }, (_, i) => { const g = new THREE.Group(); shells.add(g); inked(new THREE.BoxGeometry(0.7, 0.14, 0.22), toon(0xffffff), 1.06, g); const sh = new THREE.Shape(); sh.moveTo(-0.3, 0); sh.lineTo(0.05, 1.0); sh.lineTo(0.35, 0); const m = new THREE.Mesh(new THREE.ShapeGeometry(sh), flat([0xffe066, 0xff7a6a, 0xffffff, 0x9af0c8][i], { side: THREE.DoubleSide })); m.position.y = 0.1; g.add(m); return g; });
const CLOUDS = Array.from({ length: 5 }, (_, i) => { const g = new THREE.Group(); shells.add(g); for (let k = 0; k < 4; k++) { const m = new THREE.Mesh(new THREE.SphereGeometry(0.7 + rnd(i * 4 + k) * 0.5, 16, 12), flat(0xffffff)); m.position.set(k * 0.8 - 1.2, rnd(i + k) * 0.4, 0); g.add(m); } g.position.set((i - 2) * 5, 8.0 + rnd(i) * 3, -22); return g; });
const ENG = [0, 1].map(i => { const b = bean([0xff9a3a, 0x3f9a68][i], { hair: 0x2a1a14 }); const h = inked(new THREE.SphereGeometry(0.5, 24, 12, 0, Math.PI * 2, 0, Math.PI / 2), toon(0xffd23a), 1.04, b.head); h.position.y = 0.37; h.scale.set(1.08, 0.8, 1.12); const br = inked(new THREE.CylinderGeometry(0.62, 0.62, 0.05, 28), toon(0xffd23a), 1.03, b.head); br.position.set(0, 0.4, 0.06); shells.add(b.g); return b; });
const BLUET = canvasTex(512, 384); { const c = BLUET.x; c.fillStyle = '#1f5ab8'; c.fillRect(0, 0, 512, 384); c.strokeStyle = 'rgba(255,255,255,0.25)'; c.lineWidth = 2; for (let i = 0; i < 16; i++) { c.beginPath(); c.moveTo(i * 34, 0); c.lineTo(i * 34, 384); c.moveTo(0, i * 34); c.lineTo(512, i * 34); c.stroke(); } c.strokeStyle = '#fff'; c.lineWidth = 7; for (const [x, s] of [[90, 0.7], [190, 1], [300, 1.35]]) { c.beginPath(); c.moveTo(x, 300); c.quadraticCurveTo(x + 10 * s, 300 - 150 * s, x + 110 * s, 300 - 170 * s); c.quadraticCurveTo(x + 60 * s, 300 - 70 * s, x + 60 * s, 300); c.closePath(); c.stroke(); } BLUET.t.needsUpdate = true; }
const BLUE = new THREE.Group(); shells.add(BLUE); box(1.0, 0.75, 0.02, 0xffffff, 1.02, BLUE); plane(0.96, 0.71, texMat(BLUET), BLUE).position.z = 0.02;

// ============================ BANK (five accounts) ============================
const bank = mkSet('bank');
mkFloor(bank, 30, 30, 0x3a2a58); mkWall(bank, 30, 14, 0, 6, -2.6, 0, 0x4a3478);
for (let i = 0; i < 9; i++) { const p = box(0.18, 9, 0.1, 0x5c4390, 1.0, bank); p.position.set((i - 4) * 1.0, 4.4, -2.52); }
const VPOS = [[-0.95, 2.55], [0.95, 2.55], [0, 1.9], [-0.95, 1.2], [0.95, 1.2]];
const VAULTS = VPOS.map(([x, y], i) => { const g = new THREE.Group(); bank.add(g); g.position.set(x, y, -2.35); const c = inked(new THREE.CylinderGeometry(0.5, 0.5, 0.16, 36), toon(0xd8b04a), 1.05, g); c.rotation.x = Math.PI / 2; const c2 = inked(new THREE.CylinderGeometry(0.4, 0.4, 0.2, 36), toon(0x2a2446), 1.03, g); c2.rotation.x = Math.PI / 2; const l = labelPlane(String(i + 1), '#ffffff', 190, 256, 256, 0.55, 0.55); l.position.z = 0.13; g.add(l); g.ringM = c.children[0].material; return g; });
const BCASH = mkCash(bank, 45, 1.15); const BTHIEF = LOOK.thief(); bank.add(BTHIEF.g);
const BBOARD = mkBoard(bank, 2.3, 2.3 * 760 / 640 * 0.72); BBOARD.position.set(0, 4.15, -2.2);
const PILE = mkCash(bank, 40, 1.4); PILE.forEach((m, i) => { m.position.set((rnd(i) - 0.5) * 3.4, 0.08 + Math.floor(i / 14) * 0.12, -1.6 + rnd(i * 3) * 1.4); m.rotation.y = rnd(i * 7) * 3; m.rotation.x = Math.PI / 2; });

// ============================ HEAD OFFICE (UK) ============================
const head = mkSet('head');
mkFloor(head, 20, 20, 0x6a5a4a); mkWall(head, 3.0, 7, -3.0, 3.5, -2, 0, 0x8a4a4a); mkWall(head, 3.0, 7, 3.0, 3.5, -2, 0, 0x8a4a4a); mkWall(head, 3.0, 1.1, 0, 0.55, -2, 0, 0x8a4a4a); mkWall(head, 3.0, 3, 0, 5.1, -2, 0, 0x8a4a4a);
{ const fr = frame4(head, 3.0, 2.5, 0.09, 0.14, toon(0xf4ead8)); fr.position.set(0, 2.35, -1.98); for (const x of [-0.5, 0.5]) { const m = box(0.05, 2.5, 0.08, 0xf4ead8, 1.0, head); m.position.set(x, 2.35, -1.98); } const s = plane(12, 9, flat(0x9fb4c8), head); s.position.set(0, 3, -9);
  for (let i = 0; i < 9; i++) { const h = 1.6 + rnd(i * 3) * 1.6; const b = box(1.0, h, 0.5, [0xb0644a, 0xc88a5a, 0x9a5442][i % 3], 1.01, head); b.position.set((i - 4) * 1.02, h / 2 + 0.6, -6.5); const r = new THREE.Mesh(new THREE.ConeGeometry(0.72, 0.5, 4), toon(0x4a4a58)); r.rotation.y = Math.PI / 4; r.position.set((i - 4) * 1.02, h + 0.85, -6.5); head.add(r); for (let k = 0; k < 4; k++) { const w = plane(0.2, 0.3, flat(0xffe2a0), head); w.position.set((i - 4) * 1.02 + (k % 2 ? 0.22 : -0.22), 1.3 + Math.floor(k / 2) * 0.6, -6.22); } } }
const BUS = new THREE.Group(); head.add(BUS); { box(2.0, 1.15, 0.6, 0xd8202a, 1.03, BUS).position.y = 0.75; for (const y of [0.55, 1.05]) for (let i = 0; i < 5; i++) { const w = plane(0.3, 0.26, flat(0xcfe8ff), BUS); w.position.set(-0.76 + i * 0.38, y, 0.32); } for (const x of [-0.6, 0.6]) { const w = inked(new THREE.CylinderGeometry(0.18, 0.18, 0.1, 18), toon(0x15151a), 1.06, BUS); w.rotation.x = Math.PI / 2; w.position.set(x, 0.16, 0.3); } }
const RAIN = Array.from({ length: 70 }, (_, i) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(0.015, 0.28), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.55, toneMapped: false })); head.add(m); return m; });
{ const d = box(2.6, 0.1, 0.8, 0x5a2e1a, 1.02, head); d.position.set(0, 0.7, 0.5); const f = box(2.4, 0.64, 0.06, 0x3e1e10, 1.02, head); f.position.set(0, 0.33, 0.65); }
const RBOSS = LOOK.boss(); head.add(RBOSS.g); const HB = labelPlane('WHAT PAYMENT?', '#111118', 84, 700, 170, 1.9, 0.46, '#ffffff', '#07070c'); head.add(HB); phoneIn(RBOSS, 1);

// ============================ LAB (how the fake was made) ============================
const lab = mkSet('lab');
mkFloor(lab, 30, 30, 0x231a44); mkWall(lab, 30, 14, 0, 6, -4, 0, 0x2c2058);
for (let i = 0; i < 7; i++) { const g = plane(0.05, 9, new THREE.MeshBasicMaterial({ color: 0x5a48b0, transparent: true, opacity: 0.6, toneMapped: false }), lab); g.position.set((i - 3) * 1.3, 4, -3.95); }
const VIDT = ['#27304e', '#e2654a', '#3f9a68', '#8a58c8', '#e0a83a'].map((col, i) => { const T = canvasTex(400, 260); const c = T.x; c.fillStyle = ['#8ab8e8', '#ffd8b8', '#c8f0d4', '#e4d0ff', '#fff0c0'][i]; c.fillRect(0, 0, 400, 260); c.fillStyle = col; rr(c, 120, 130, 160, 200, 80); c.fill(); c.fillStyle = '#f2dcc6'; c.beginPath(); c.arc(200, 110, 66, 0, 7); c.fill(); c.fillStyle = ['#b9bcc6', '#2a1a14', '#8a4a22', '#15121a', '#141014'][i]; c.beginPath(); c.arc(200, 92, 70, Math.PI, 0); c.fill(); c.fillStyle = '#111'; for (const s of [-1, 1]) { c.beginPath(); c.arc(200 + s * 25, 115, 8, 0, 7); c.fill(); }
  c.fillStyle = 'rgba(20,24,40,0.95)'; rr(c, 14, 14, 92, 62, 16); c.fill(); c.fillStyle = '#fff'; c.beginPath(); c.moveTo(46, 28); c.lineTo(46, 62); c.lineTo(78, 45); c.fill(); c.fillStyle = 'rgba(0,0,0,0.35)'; c.fillRect(0, 238, 400, 22); c.fillStyle = '#d8152c'; c.fillRect(0, 238, 120 + i * 50, 22); c.strokeStyle = '#07070c'; c.lineWidth = 12; c.strokeRect(6, 6, 388, 248); T.t.needsUpdate = true; return new THREE.MeshBasicMaterial({ map: T.t, toneMapped: false, side: THREE.DoubleSide }); });
const CARDS = Array.from({ length: 22 }, (_, i) => plane(0.8, 0.52, VIDT[i % 5], lab));
const AIM = new THREE.Group(); lab.add(AIM); AIM.position.set(0, 0, -1.6); { box(2.1, 1.35, 1.1, 0x4a58c0, 1.03, AIM).position.y = 1.75; const f = inked(new THREE.CylinderGeometry(1.0, 0.45, 0.7, 32, 1, true), toon(0xffc83d, { side: THREE.DoubleSide }), 1.03, AIM); f.position.y = 2.8; const l = labelPlane('AI', '#C6FF3D', 210, 420, 260, 1.05, 0.65, '#0a0a14', '#C6FF3D'); l.position.set(0, 1.95, 0.6); AIM.add(l); const slot = box(1.5, 0.95, 1.0, 0x0c0a18, 1.02, AIM); slot.position.y = 0.6; for (const s of [-1, 1]) { const lg = box(0.3, 1.1, 1.1, 0x39459a, 1.03, AIM); lg.position.set(s * 0.9, 0.55, 0); } }
const AIDOTS = [-0.8, 0.8].map(x => { const m = new THREE.Mesh(new THREE.SphereGeometry(0.09, 14, 10), flat(0xff3b50)); m.position.set(x, 1.4, 0.58); AIM.add(m); return m; });
const BELT = box(1.5, 0.12, 6, 0x2a2a3a, 1.01, lab); BELT.position.set(0, 0.06, 1.2); const BELTL = Array.from({ length: 12 }, () => { const m = plane(1.4, 0.06, flat(0x55556a), lab); m.rotation.x = -Math.PI / 2; m.position.y = 0.13; return m; });
const OUTB = ['boss', 'ann', 'cleo'].map(k => mkFake(k, lab));

// ============================ WORKSHOP (the tech boss clones himself) ============================
const work = mkSet('work');
mkFloor(work, 20, 20, 0x8a6a4a); mkWall(work, 20, 10, 0, 5, -2.4, 0, 0xe09a50);
for (let i = 0; i < 3; i++) { const p = plane(0.8, 1.0, flat([0xffd9a0, 0xc8743a, 0xf4c078][i]), work); p.position.set(-2 + i * 2, 1.0 + 0.2 * i, -2.36); }
const TECH = LOOK.tech(); work.add(TECH.g); const CLONE = mkFake('tech', work); const cloneFr = frame4(work, 1.35, 2.15, 0.09, 0.16, flat(0x3de8ff)); cloneFr.position.set(0.72, 1.12, -0.35); { const b = plane(1.35, 2.15, flat(0x0e2436), work); b.position.set(0.72, 1.12, -0.95); }
const cBar = scanBar(work, 1.35, 0x3de8ff);
const TT = canvasTex(760, 300); let tKey = ''; function drawT(m) { const k = Math.floor(m * 60); if (k === tKey) return; tKey = k; const c = TT.x; c.fillStyle = '#0a0a12'; rr(c, 6, 6, 748, 288, 40); c.fill(); c.lineWidth = 14; c.strokeStyle = CYAN; c.stroke(); c.font = '700 190px Space Grotesk, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = m >= 45 ? LIME : '#fff'; c.fillText(m >= 45 ? '45 MIN' : `${String(Math.floor(m)).padStart(2, '0')}:${String(Math.floor(m * 60) % 60).padStart(2, '0')}`, 380, 160); TT.t.needsUpdate = true; }
const TBOARD = plane(2.3, 0.91, new THREE.MeshBasicMaterial({ map: TT.t, transparent: true, toneMapped: false }), work);

// ============================ HOME (you and your mom) ============================
const home = mkSet('home');
mkFloor(home, 20, 20, 0x5a3a6a); mkWall(home, 20, 10, 0, 5, -3.6, 0, 0x4a3f86);
const FAIRY = Array.from({ length: 22 }, (_, i) => { const m = new THREE.Mesh(new THREE.SphereGeometry(0.07, 10, 8), flat(0xffd98a)); m.position.set(-2.9 + i * 0.28, 5.0 - Math.abs(Math.sin(i * 0.45)) * 0.55, -3.4); home.add(m); return m; });
{ const w = plane(1.5, 1.8, flat(0x101a40), home); w.position.set(-1.9, 2.6, -3.55); frame4(home, 1.5, 1.8, 0.08, 0.1, toon(0xf0e4d0)).position.set(-1.9, 2.6, -3.5); const mo = new THREE.Mesh(new THREE.CircleGeometry(0.28, 28), flat(0xfff0c8)); mo.position.set(-1.8, 2.95, -3.53); home.add(mo); const po = plane(1.0, 1.4, flat(0xe85d7a), home); po.position.set(2.0, 2.7, -3.55); const p2 = new THREE.Mesh(new THREE.CircleGeometry(0.3, 5), flat(0xffd23a)); p2.position.set(2.0, 2.7, -3.53); home.add(p2); const bed = box(5, 0.6, 1.6, 0x7a5ad0, 1.02, home); bed.position.set(0, 0.3, -2.7); const pl = box(1.1, 0.35, 0.6, 0xf4f0ff, 1.05, home); pl.position.set(-1.6, 0.8, -2.9); }
const PW = 1.75, PH = 3.0, PY = 2.75;
const PHONE = mkTile(home, 0, PY, PW, PH, 0xffc890, 'art'); PHONE.position.z = -1; const PHBEZ = frame4(home, PW + 0.09, PH + 0.09, 0.13, 0.22, toon(0x12121a)); PHBEZ.position.set(0, PY, -1);
const phPl = [new THREE.Plane(V3(0, 1, 0), -(PY - PH / 2)), new THREE.Plane(V3(1, 0, 0), PW / 2), new THREE.Plane(V3(-1, 0, 0), PW / 2), new THREE.Plane(V3(0, -1, 0), PY + PH / 2)];
const MOM = mkFake('mom', home, phPl); const mBar = scanBar(home, PW);
const HBUB = { mom: labelPlane('MOM', '#ffffff', 84, 300, 130, 0.62, 0.27, '#0a0a14', '#ffffff'), ask: labelPlane('CAN YOU SEND\nME MONEY?', '#111118', 80, 640, 240, 1.6, 0.6, '#ffffff', '#07070c') }; HBUB.yes = labelPlane('YES', '#ffffff', 130, 360, 180, 0.95, 0.475, '#3f8f10', '#ffffff'); HBUB.no = labelPlane('NO', '#ffffff', 130, 360, 180, 0.95, 0.475, '#d8152c', '#ffffff');
Object.values(HBUB).forEach(b => home.add(b));
const YOU = LOOK.you(); home.add(YOU.g); phoneIn(YOU, 1); const youL = new THREE.PointLight(0x9fd8ff, 0, 5, 1.2); home.add(youL);

// ---------- shadows: every solid toon mesh casts and receives ----------
scene.traverse(o => { if (o.isMesh && o.material && o.material.isMeshToonMaterial) { o.castShadow = o.receiveShadow = true; } });
for (const T of TILES) T.g.traverse(o => { if (o.isMesh) o.castShadow = false; });
[stage.tile, PHONE].forEach(g => g.traverse(o => { if (o.isMesh) o.castShadow = false; }));
