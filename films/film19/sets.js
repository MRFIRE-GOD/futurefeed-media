// =====================================================================
// film19 — "The Moon landing almost failed because of one computer alarm" (Apollo 11, 20 July 1969)
// =====================================================================
const LIME = '#C6FF3D', REDC = '#ff3b50', GRN = '#5aff7a', AMB = '#ffb02e', CYAN = '#3de8ff';
const glowMat = (c, k = 2.2) => { const m = new THREE.MeshBasicMaterial({ color: c, toneMapped: false }); m.color.multiplyScalar(k); return m; };
function boardMesh(parent, w, h, W, H, draw) { const T = canvasTex(W, H); draw(T.x, W, H); T.t.needsUpdate = true; const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: T.t, toneMapped: false, transparent: true })); parent.add(m); m.T = T; m.k = ''; m.redraw = (key, fn) => { if (m.k === key) return; m.k = key; T.x.clearRect(0, 0, W, H); fn(T.x, W, H); T.t.needsUpdate = true; }; return m; }
const card = (txt, fg, bg, bd, size, w, h, W) => labelPlane(txt, fg, size, w, h, W, W * h / w, bg, bd);
const pill = (c, x, y, w, h, fill, stroke, lw = 10) => { rr(c, x, y, w, h, Math.min(h / 2, 40)); if (fill) { c.fillStyle = fill; c.fill(); } if (stroke) { c.strokeStyle = stroke; c.lineWidth = lw; c.stroke(); } };
const TXT = (c, s, x, y, size, col, al = 'center', font = 'Space Grotesk', wt = 700) => { c.font = `${wt} ${size}px ${font}, sans-serif`; c.textAlign = al; c.textBaseline = 'middle'; c.lineWidth = Math.max(6, size * 0.12); c.strokeStyle = '#07070c'; c.strokeText(s, x, y); c.fillStyle = col; c.fillText(s, x, y); };
const MONO = (c, s, x, y, size, col, al = 'left') => { c.font = `500 ${size}px "JetBrains Mono", monospace`; c.textAlign = al; c.textBaseline = 'middle'; c.fillStyle = col; c.fillText(s, x, y); };
// handwriting: Inter with a per-letter wobble, blue ballpoint
function HAND(c, s, x, y, size, col = '#1d2f8a', seed = 1) { c.font = `600 ${size}px Inter, sans-serif`; c.textBaseline = 'middle'; c.fillStyle = col; let cx = x; [...s].forEach((ch, i) => { c.save(); c.translate(cx, y + (rnd(i + seed) - 0.5) * size * 0.12); c.rotate((rnd(i * 3 + seed) - 0.5) * 0.12 - 0.03); c.fillText(ch, 0, 0); c.restore(); cx += c.measureText(ch).width * (0.98 + 0.06 * rnd(i + seed * 7)); }); return cx; }
// a wall with polygon holes (windows): holes = [[[x, y], ...], ...] in wall-local metres from the centre
function holeWall(parent, w, h, holes, c, tex = true) { const s = new THREE.Shape([[-w / 2, -h / 2], [w / 2, -h / 2], [w / 2, h / 2], [-w / 2, h / 2]].map(p => new THREE.Vector2(...p)));
  holes.forEach(P => s.holes.push(new THREE.Path(P.map(p => new THREE.Vector2(...p))))); const G2 = new THREE.ShapeGeometry(s); const u = G2.attributes.uv; for (let i = 0; i < u.count; i++) u.setXY(i, u.getX(i) / w + 0.5, u.getY(i) / h + 0.5);
  const m = new THREE.Mesh(G2, toon(c, tex ? { map: paintTex('wall').t, side: THREE.DoubleSide } : { side: THREE.DoubleSide })); parent.add(m); return m; }

// ---------- people (generic cartoon people, no likeness) ----------
const LOOK = {
  cdr: () => bean(0xeeece6, { skin: 0xf0c8a8, hair: 0x6a4a2a, hairStyle: 'short', outfit: 'sweater', accent: 0x3a6ad8, pants: 0xe4e2dc, shoe: 0xd8d6ce, iris: 0x3a6a9a, id: 301, build: 1.02, tall: 1.0 }),
  lmp: () => bean(0xeeece6, { skin: 0xe8bc98, hair: 0x2a1e18, hairStyle: 'short', outfit: 'sweater', accent: 0xC6FF3D, pants: 0xe4e2dc, shoe: 0xd8d6ce, iris: 0x4a3a2a, id: 303, build: 1.05, tall: 0.98 }),
  bales: () => bean(0xf6f6f0, { skin: 0xf0c8a4, hair: 0x5a3a1e, hairStyle: 'swoop', outfit: 'suit', accent: 0x1a2a5a, pants: 0x3a3f4e, shoe: 0x24222c, headphones: 0x2a2a30, iris: 0x4a6a8a, id: 311, build: 0.96, tall: 1.0 }),
  garman: () => bean(0xbcd4f0, { skin: 0xe8c09a, hair: 0x1a1410, hairStyle: 'short', outfit: 'shirt', accent: 0x2a3a5a, pants: 0x4a4a54, shoe: 0x24222c, glasses: 0x111116, headphones: 0x2a2a30, iris: 0x3a2a1a, id: 313, build: 0.92, tall: 0.97 }),
  coach: () => bean(0x8a8f9c, { skin: 0xd8a878, hair: 0x9a9aa2, hairStyle: 'bald', outfit: 'suit', accent: 0x8a2a2a, pants: 0x5a5f6c, shoe: 0x24222c, glasses: 0x2a2a30, beard: true, id: 315, build: 1.12 }),
  ham: () => bean(0x2f5fb8, { skin: 0xf2cfae, hair: 0x5a3a20, hairStyle: 'long', outfit: 'dress', accent: 0xf4f0e6, shoe: 0x24222c, glasses: 0x1a1a22, lash: true, iris: 0x4a3a2a, id: 317, build: 0.9, tall: 0.97 }),
  you: () => bean(0x3a4ad8, { skin: 0xc8946a, hair: 0x15121a, hairStyle: 'curly', outfit: 'hoodie', accent: 0xC6FF3D, pants: 0x2a2f3a, shoe: 0xf2f0ea, headphones: 0xC6FF3D, iris: 0x3a2a1a, id: 319, build: 0.96, tall: 0.98 }),
  ctrl: i => bean([0xf6f6f0, 0xd8e4f4, 0xf2ead8, 0xe8e8e2, 0xc8d8c4, 0xf4f0f4][i % 6], { id: 330 + i * 3, outfit: ['shirt', 'suit', 'shirt', 'shirt', 'suit', 'shirt'][i % 6], hairStyle: ['short', 'swoop', 'short', 'bald', 'short', 'spiky'][i % 6], headphones: 0x2a2a30, pants: [0x3a3f4e, 0x4a4a54, 0x2f3b5c][i % 3], shoe: 0x24222c, glasses: i % 3 === 1 ? 0x1a1a22 : undefined }),
  weaver: i => bean([0xd86a8a, 0x6aa8d8, 0xe8c050][i % 3], { id: 360 + i * 5, outfit: 'dress', hairStyle: ['bob', 'bun', 'long'][i % 3], hair: [0x3a2414, 0x8a6a4a, 0x1a1410][i % 3], accent: 0xf4f0e6, lash: true, shoe: 0x3a2a22 }),
};
// a clear bubble helmet + neck ring (worn in the lander)
function helmet(b) { const g = new THREE.Group(); b.skull.add(g); g.position.set(0, 0.0, 0.02);
  const bub = new THREE.Mesh(new THREE.SphereGeometry(0.4, 40, 28), new THREE.MeshBasicMaterial({ color: 0xd8ecff, transparent: true, opacity: 0.07, depthWrite: false })); bub.userData.noShadow = true; g.add(bub);
  const gl = new THREE.Mesh(new THREE.SphereGeometry(0.405, 24, 16, 0.6, 0.55, 0.45, 0.42), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.22, depthWrite: false, side: THREE.DoubleSide })); gl.userData.noShadow = true; g.add(gl);
  const ring = inked(new THREE.TorusGeometry(0.25, 0.05, 10, 32), toon(0x9aa4b4), 1.06, b.torso); ring.rotation.x = Math.PI / 2; ring.position.set(0, 1.27, 0.0); b.hel = g; return g; }

// =====================================================================
// MOON: cratered ground, the lander, Earth in a black sky
// =====================================================================
const moon = mkSet('moon');
const LAND = [10, -38]; // where the lander touches down; the boulder crater is at the origin
const CR = mkCraters(moon, { size: 700, seg: 320, n: 150, seed: 19, craters: [[0, 0, 16, 0.55], [-70, -95, 30, 0.35], [75, 55, 12, 0.42], [34, -80, 8, 0.5], [-30, 60, 10, 0.45]], rocks: 240, rockAt: [[0, 0, 27, 110, 1.9], [-8, 14, 8, 30, 1.2]] });
CR.rocks.forEach(r => { if (Math.hypot(r.position.x - LAND[0], r.position.z - LAND[1]) < 9) r.visible = false; });
const GH = (x, z) => CR.hAt(x, z);
const EARTH = mkPlanet(moon, 110, { base: 0x2f6fd8, dark: 0x3f8a4a, light: 0xf4f6fa, seed: 3, atmo: 0x6ab8ff, glow: 1.4 }); EARTH.position.set(-420, 520, -1500);
// the lander: gold-foil descent stage on four legs, faceted grey cabin with two triangular windows, engine bell + flame, dust under it
function mkLM(parent) { const g = new THREE.Group(); parent.add(g); const gold = 0xd8a43a, gold2 = 0xb8822a, grey = 0xc8c8cc, dk = 0x2a2a30;
  const ds = inked(new THREE.CylinderGeometry(2.1, 2.1, 1.6, 8), toon(gold), 1.03, g); ds.position.y = 2.1; ds.rotation.y = Math.PI / 8;
  for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2; const p = box(1.5, 1.1, 0.1, i % 2 ? gold2 : 0x2a2a30, 1.03, g); p.position.set(Math.sin(a) * 1.98, 2.1, Math.cos(a) * 1.98); p.rotation.y = a; }
  g.pads = []; for (let i = 0; i < 4; i++) { const a = Math.PI / 4 + i * Math.PI / 2, ox = Math.sin(a), oz = Math.cos(a);
    const top = V3(ox * 1.9, 2.5, oz * 1.9), pad = V3(ox * 4.2, 0.18, oz * 4.2); const st = inked(new THREE.CylinderGeometry(0.1, 0.1, 1, 10), toon(0xcfcfd4), 1.12, g); st.position.copy(top).lerp(pad, 0.5); st.quaternion.setFromUnitVectors(V3(0, 1, 0), pad.clone().sub(top).normalize()); st.scale.y = top.distanceTo(pad);
    for (const s of [-1, 1]) { const b0 = V3(ox * 1.9 + oz * s * 1.1, 1.5, oz * 1.9 - ox * s * 1.1), b1 = top.clone().lerp(pad, 0.62); const s2 = inked(new THREE.CylinderGeometry(0.05, 0.05, 1, 8), toon(0xa8a8b0), 1.15, g); s2.position.copy(b0).lerp(b1, 0.5); s2.quaternion.setFromUnitVectors(V3(0, 1, 0), b1.clone().sub(b0).normalize()); s2.scale.y = b0.distanceTo(b1); }
    const pd = inked(new THREE.CylinderGeometry(0.48, 0.38, 0.16, 18), toon(0xd8d8dc), 1.06, g); pd.position.copy(pad); g.pads.push(pd);
    const probe = inked(new THREE.CylinderGeometry(0.015, 0.015, 1.5, 6), toon(0x8a8a90), 1.3, g); probe.position.set(pad.x, -0.55, pad.z); if (i === 2) probe.visible = false; }
  const bell = inked(new THREE.CylinderGeometry(0.45, 0.8, 1.0, 22, 1, true), toon(0x3a3a40, { side: THREE.DoubleSide }), 1.04, g); bell.position.y = 0.95;
  const fl = mkFlames(g, 46, 0xff9a4a, 0xfff2d0); fl.position.y = 0.5; g.flame = fl; const fll = new THREE.PointLight(0xffa860, 0, 30, 1.4); fll.position.y = 0.2; g.add(fll); g.fl = fll;
  // cabin
  const asc = new THREE.Group(); g.add(asc); asc.position.y = 2.9; box(2.9, 2.1, 2.3, grey, 1.03, asc).position.set(0, 1.05, 0.15); box(2.2, 1.6, 1.0, 0xd8d8dc, 1.03, asc).position.set(0, 1.25, -1.3);
  const fr = box(1.8, 1.0, 0.12, dk, 1.04, asc); fr.position.set(0, 1.55, -1.85); box(0.85, 0.85, 0.1, 0x8a8a92, 1.04, asc).position.set(0, 0.7, -1.86);
  for (const s of [-1, 1]) { const tri = new THREE.Mesh(new THREE.ShapeGeometry(new THREE.Shape([new THREE.Vector2(0, 0), new THREE.Vector2(s * 0.62, 0), new THREE.Vector2(s * 0.08, 0.62)])), flat(0x40506a)); tri.position.set(s * 0.12, 1.25, -1.93); tri.rotation.y = Math.PI; asc.add(tri); }
  box(3.1, 0.3, 1.2, dk, 1.03, asc).position.set(0, 0.1, 0.9); inked(new THREE.CylinderGeometry(0.42, 0.42, 0.4, 16), toon(0xb8b8be), 1.05, asc).position.set(0, 2.3, 0.2);
  for (const [x, z] of [[-1.6, -1.2], [1.6, -1.2], [-1.6, 1.4], [1.6, 1.4]]) { const q = new THREE.Group(); asc.add(q); q.position.set(x, 1.9, z); box(0.3, 0.3, 0.3, 0x9a9aa2, 1.06, q); for (let k = 0; k < 4; k++) { const c = inked(new THREE.ConeGeometry(0.07, 0.22, 8), toon(0x5a5a60), 1.1, q); const a = k * Math.PI / 2; c.position.set(Math.sin(a) * 0.24, 0, Math.cos(a) * 0.24); c.rotation.set(Math.cos(a) * Math.PI / 2, 0, -Math.sin(a) * Math.PI / 2); } }
  const ant = new THREE.Group(); asc.add(ant); ant.position.set(1.2, 2.5, 0.9); inked(new THREE.CylinderGeometry(0.03, 0.03, 0.9, 6), toon(0x9a9aa2), 1.2, ant).position.y = 0.45; const dish = inked(new THREE.SphereGeometry(0.42, 18, 8, 0, 6.283, 0, 1.0), toon(0xe8e8ec, { side: THREE.DoubleSide }), 1.04, ant); dish.position.y = 1.05; dish.rotation.x = 0.8;
  const dust = mkBlowDust(parent, 80, 0xc4c0b8); g.dust = dust; return g; }
const LM = mkLM(moon);
// a window frame that rides in front of the camera for the point-of-view shot out of the lander
const WINF = (() => { const s = new THREE.Shape([[-3, -3], [3, -3], [3, 3], [-3, 3]].map(p => new THREE.Vector2(...p))); s.holes.push(new THREE.Path([[-0.62, -0.42], [0.66, -0.42], [-0.5, 0.62]].map(p => new THREE.Vector2(...p))));
  const m = new THREE.Mesh(new THREE.ShapeGeometry(s), toon(0x30343c, { side: THREE.DoubleSide })); const g = new THREE.Group(); g.add(m); const rimm = new THREE.Mesh(new THREE.TorusGeometry(1, 0.012, 6, 3), flat(0x7a808a)); g.add(rimm); rimm.visible = false; moon.add(g); g.visible = false; return g; })();
const MOONHUD = boardMesh(moon, 1, 0.42, 600, 252, () => {}); MOONHUD.visible = false;

// =====================================================================
// COCKPIT: inside the lander. Two men standing, a centre pedestal with the computer keyboard (DSKY), alarm lamps, two triangle windows
// =====================================================================
const cock = mkSet('cock');
mkFloor(cock, 4, 4, 0x4a4e56, 'tile', 1);
holeWall(cock, 3.2, 2.8, [[[-1.15, 0.05], [-0.12, 0.05], [-0.25, 0.95]], [[1.15, 0.05], [0.12, 0.05], [0.25, 0.95]]], 0x3c424a).position.set(0, 1.4, -1.6);
for (const s of [-1, 1]) mkWall(cock, 3.6, 2.8, s * 1.55, 1.4, 0.2, -s * Math.PI / 2, 0x353b44); mkWall(cock, 3.2, 2.8, 0, 1.4, 2.0, Math.PI, 0x30353d);
{ const c = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 3.8), toon(0x2a2e36)); c.rotation.x = Math.PI / 2; c.position.set(0, 2.8, 0.2); cock.add(c); }
// the Moon seen through the windows (a painted backdrop; sunlit ground is bright)
const OUTV = boardMesh(cock, 7, 3.2, 1400, 640, (c, W, H) => { c.fillStyle = '#000'; c.fillRect(0, 0, W, H); for (let i = 0; i < 120; i++) { c.fillStyle = `rgba(255,255,255,${0.2 + 0.6 * rnd(i)})`; c.fillRect(rnd(i + 1) * W, rnd(i + 2) * H * 0.5, 2, 2); }
  const g = c.createLinearGradient(0, H * 0.48, 0, H); g.addColorStop(0, '#8a8680'); g.addColorStop(1, '#d8d2c8'); c.fillStyle = g; c.beginPath(); c.moveTo(0, H * 0.52); for (let x = 0; x <= W; x += 20) c.lineTo(x, H * 0.5 + 10 * Math.sin(x * 0.01) + 6 * Math.sin(x * 0.037)); c.lineTo(W, H); c.lineTo(0, H); c.fill();
  for (let i = 0; i < 70; i++) { const x = rnd(i * 3) * W, y = H * 0.56 + rnd(i * 5) ** 0.7 * H * 0.42, r = (4 + rnd(i * 7) * 30) * (y / H); c.fillStyle = 'rgba(60,56,52,0.55)'; c.beginPath(); c.ellipse(x, y, r * 2, r * 0.6, 0, 0, 7); c.fill(); c.fillStyle = 'rgba(255,250,240,0.35)'; c.beginPath(); c.ellipse(x + r * 0.4, y - r * 0.15, r * 1.5, r * 0.35, 0, 0, 7); c.fill(); } });
OUTV.position.set(0, 1.9, -4.2); OUTV.material.color.setScalar(0.85);
// front console under the windows: switch panels, two MASTER ALARM lamps, the fuel gauge
const PANELT = (() => { const T = canvasTex(1024, 512), c = T.x; c.fillStyle = '#5a6068'; c.fillRect(0, 0, 1024, 512); for (let r = 0; r < 6; r++) for (let k = 0; k < 20; k++) { const x = 30 + k * 49, y = 40 + r * 78; c.fillStyle = '#2a2e34'; c.fillRect(x, y, 30, 18); c.fillStyle = '#d8dce0'; c.fillRect(x + 12, y - 12, 6, 22); if (rnd(r * 20 + k) < 0.25) { c.fillStyle = '#1a1a1e'; c.beginPath(); c.arc(x + 15, y + 40, 16, 0, 7); c.fill(); c.strokeStyle = '#c8ccd0'; c.lineWidth = 3; c.stroke(); } }
  c.font = '600 14px Inter'; c.fillStyle = '#e8ecf0'; for (let i = 0; i < 40; i++) c.fillText(['RCS', 'ENG', 'PWR', 'TEMP', 'LTG', 'ON', 'OFF', 'AUTO'][i % 8], 24 + (i % 20) * 49, 30 + Math.floor(i / 20) * 230); T.t.needsUpdate = true; return T; })();
const CONS = new THREE.Group(); cock.add(CONS); { const m = inked(new THREE.BoxGeometry(3.0, 1.15, 0.6), toon(0xffffff, { map: PANELT.t }), 1.01, CONS); m.position.set(0, 0.6, -1.25); const tp = inked(new THREE.BoxGeometry(3.0, 0.08, 0.7), toon(0x3a3e46), 1.02, CONS); tp.position.set(0, 1.2, -1.2); }
for (const s of [-1, 1]) { const sp = inked(new THREE.BoxGeometry(0.06, 1.3, 1.4), toon(0xffffff, { map: PANELT.t }), 1.02, cock); sp.position.set(s * 1.5, 1.6, -0.6); }
const MALARM = [-1, 1].map(s => { const m = boardMesh(cock, 0.34, 0.18, 340, 180, (c, W, H) => { c.fillStyle = '#3a0a0c'; c.fillRect(0, 0, W, H); c.strokeStyle = '#111'; c.lineWidth = 12; c.strokeRect(0, 0, W, H); TXT(c, 'MASTER', W / 2, H * 0.34, 58, '#ffb0b0'); TXT(c, 'ALARM', W / 2, H * 0.72, 58, '#ffb0b0'); }); m.position.set(s * 0.72, 1.36, -0.92); m.rotation.x = -0.35; return m; });
const ALAMP = new THREE.PointLight(0xff2a2a, 0, 6, 1.3); ALAMP.position.set(0, 1.5, -0.6); cock.add(ALAMP);
const FUELG = boardMesh(cock, 0.34, 0.3, 400, 352, () => {}); FUELG.position.set(1.05, 1.42, -0.9); FUELG.rotation.x = -0.35; FUELG.rotation.y = -0.25;
// the centre pedestal between the two men: the DSKY on top (tilted up toward them), ABORT buttons, the hand controller
const PED = new THREE.Group(); cock.add(PED); PED.position.set(0, 0, 0.0); box(0.5, 1.0, 0.42, 0x4a4e56, 1.03, PED).position.y = 0.5;
const DSKYG = new THREE.Group(); PED.add(DSKYG); DSKYG.position.set(0, 1.08, 0.0); DSKYG.rotation.x = -0.75; box(0.46, 0.5, 0.08, 0x2a2c30, 1.04, DSKYG).position.set(0, 0, -0.02);
const DSKY = boardMesh(DSKYG, 0.42, 0.46, 420, 460, () => {}); DSKY.position.z = 0.025;
function drawDSKY(c, W, H, st) { // st: { code, alarm (0..1 lamp), prog, verb, noun, r2, r3 }
  c.fillStyle = '#1a1c20'; c.fillRect(0, 0, W, H); const lamps = [['UPLINK', 0], ['TEMP', 0], ['PROG', st.alarm], ['RESTART', st.restart ?? 0], ['KEY REL', 0], ['OPR ERR', 0]];
  lamps.forEach(([n, on], i) => { const x = 14 + (i % 2) * 96, y = 16 + Math.floor(i / 2) * 50; c.fillStyle = on > 0.5 ? (n === 'PROG' || n === 'RESTART' ? '#ffb02e' : '#ffe8a0') : '#3a3a34'; rr(c, x, y, 88, 40, 6); c.fill(); c.font = '700 17px Inter'; c.textAlign = 'center'; c.fillStyle = on > 0.5 ? '#1a1000' : '#6a6a60'; c.fillText(n, x + 44, y + 21); });
  c.fillStyle = '#0c0e0c'; rr(c, 218, 12, 190, 150, 8); c.fill(); c.font = '700 15px Inter'; c.fillStyle = '#7dff6a'; c.textAlign = 'left'; c.fillText('PROG', 330, 26); c.fillText('VERB', 232, 82); c.fillText('NOUN', 330, 82); seg7(c, st.prog ?? '63', 330, 34, 38); seg7(c, st.verb ?? '05', 232, 92, 38); seg7(c, st.noun ?? '09', 330, 92, 38);
  c.fillStyle = '#0c0e0c'; rr(c, 14, 172, 394, 200, 8); c.fill(); const big = st.code; if (big) seg7(c, big, 70, 182, 96, st.alarm > 0.5 ? '#9dff8a' : '#7dff6a'); else seg7(c, '+01234', 30, 192, 70);
  seg7(c, st.r2 ?? '+00214', 64, 292, 34); seg7(c, st.r3 ?? '-00058', 64, 334, 34);
  for (let r = 0; r < 2; r++) for (let k = 0; k < 7; k++) { c.fillStyle = '#c8c4b8'; rr(c, 14 + k * 57, 384 + r * 38, 50, 32, 5); c.fill(); c.fillStyle = '#2a2a2a'; c.font = '700 14px Inter'; c.textAlign = 'center'; c.fillText(['VERB', '+', '7', '8', '9', 'CLR', 'ENTR', 'NOUN', '-', '4', '5', '6', 'PRO', 'RSET'][r * 7 + k], 39 + k * 57, 401 + r * 38); } }
const ABORTB = boardMesh(PED, 0.4, 0.16, 400, 160, (c, W, H) => { c.fillStyle = '#3a3e46'; c.fillRect(0, 0, W, H); for (const [x, n, col] of [[100, 'ABORT', '#2fae4a'], [300, 'ABORT\nSTAGE', '#d83a2e']]) { c.fillStyle = '#111'; rr(c, x - 80, 14, 160, 132, 14); c.fill(); for (let k = 0; k < 6; k++) { c.fillStyle = k % 2 ? '#e8c020' : '#111'; c.save(); c.beginPath(); rr(c, x - 80, 14, 160, 132, 14); c.clip(); c.fillRect(x - 80 + k * 30 - 20, 14, 14, 132); c.restore(); } c.fillStyle = col; rr(c, x - 58, 34, 116, 92, 10); c.fill(); n.split('\n').forEach((l, i, a) => TXT(c, l, x, 80 + (i - (a.length - 1) / 2) * 30, 28, '#ffffff')); } });
ABORTB.position.set(0, 0.84, 0.215); ABORTB.rotation.x = -0.2;
const HCTRL = new THREE.Group(); PED.add(HCTRL); HCTRL.position.set(-0.56, 0.95, 0.22); box(0.32, 0.05, 0.08, 0x3a3e46, 1.08, PED).position.set(-0.4, 0.95, 0.22); inked(new THREE.CylinderGeometry(0.03, 0.03, 0.22, 8), toon(0x2a2a2e), 1.1, HCTRL).position.y = 0.11; const HGRIP = inked(new THREE.CapsuleGeometry(0.045, 0.12, 4, 8), toon(0x1a1a1e), 1.08, HCTRL); HGRIP.position.y = 0.26;
const CDR = LOOK.cdr(), LMP = LOOK.lmp(); cock.add(CDR.g, LMP.g); helmet(CDR); helmet(LMP);
const COCKL = new THREE.PointLight(0xbfd8ff, 0, 7, 1.2); COCKL.position.set(0, 2.2, -1.2); cock.add(COCKL); const COCKW = new THREE.PointLight(0xffd8a8, 0, 4, 1.4); COCKW.position.set(0, 1.3, 0.5); cock.add(COCKW);

// =====================================================================
// MISSION CONTROL (Houston): four tiers of consoles facing three big screens; the back room at x = 50
// =====================================================================
const mocr = mkSet('mocr');
mkFloor(mocr, 26, 20, 0x3a3f4a, 'tile', 2).position.z = 0;
mkWall(mocr, 26, 8, 0, 4, -9.5, 0, 0x4a524e); mkWall(mocr, 20, 8, -12, 4, 0, Math.PI / 2, 0x525a54); mkWall(mocr, 20, 8, 12, 4, 0, -Math.PI / 2, 0x525a54); mkWall(mocr, 26, 8, 0, 4, 9.5, Math.PI, 0x464d4a);
{ const c = new THREE.Mesh(new THREE.PlaneGeometry(26, 20), toon(0x2a2e34)); c.rotation.x = Math.PI / 2; c.position.set(0, 7.2, 0); mocr.add(c); for (let i = 0; i < 6; i++) { const l = new THREE.Mesh(new THREE.PlaneGeometry(20, 0.25), glowMat(0xfff0d8, 1.6)); l.rotation.x = Math.PI / 2; l.position.set(0, 7.15, -8 + i * 3.2); mocr.add(l); } }
const BIGS = [[-7.2, 3.6, 4.2, 3.0], [0, 4.0, 7.2, 4.0], [7.2, 3.6, 4.2, 3.0]].map(([x, y, w, h], i) => { const fr = box(w + 0.3, h + 0.3, 0.2, 0x15181c, 1.01, mocr); fr.position.set(x, y, -9.35); const m = boardMesh(mocr, w, h, Math.round(w * 200), Math.round(h * 200), () => {}); m.position.set(x, y, -9.22); return m; });
const SCRL = new THREE.PointLight(0x9ab8ff, 0, 18, 1.2); SCRL.position.set(0, 4, -7.5); mocr.add(SCRL);
function drawMap(c, W, H, st) { // st: { sim, alarm (0..1), t, big (text), bigCol, u (lander progress 0..1) }
  c.fillStyle = st.sim ? '#0a1424' : '#06101a'; c.fillRect(0, 0, W, H); const g = c.createRadialGradient(W * 0.5, H * 1.6, H * 0.2, W * 0.5, H * 1.6, H * 1.25); g.addColorStop(0, '#9a968e'); g.addColorStop(0.9, '#6a665e'); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(0, 0, W, H);
  for (let i = 0; i < 40; i++) { c.strokeStyle = 'rgba(30,28,26,0.4)'; c.lineWidth = 3; c.beginPath(); c.arc(rnd(i) * W, H * 0.55 + rnd(i + 3) * H * 0.45, 6 + rnd(i + 5) * 30, 0, 7); c.stroke(); }
  c.setLineDash([16, 12]); c.strokeStyle = LIME; c.lineWidth = 6; c.beginPath(); c.moveTo(W * 0.08, H * 0.2); c.quadraticCurveTo(W * 0.6, H * 0.18, W * 0.82, H * 0.74); c.stroke(); c.setLineDash([]);
  const u = st.u ?? 0.5, px = (1 - u) ** 2 * W * 0.08 + 2 * (1 - u) * u * W * 0.6 + u * u * W * 0.82, py = (1 - u) ** 2 * H * 0.2 + 2 * (1 - u) * u * H * 0.18 + u * u * H * 0.74; c.fillStyle = '#fff'; c.beginPath(); c.moveTo(px, py - 22); c.lineTo(px + 18, py + 14); c.lineTo(px - 18, py + 14); c.fill(); c.strokeStyle = '#07070c'; c.lineWidth = 4; c.stroke();
  TXT(c, st.sim ? 'SIMULATION' : 'LUNAR MODULE DESCENT', W / 2, 60, 52, st.sim ? AMB : '#f5f5f7');
  if (st.big) { const k = st.alarm ?? 1; c.fillStyle = `rgba(8,6,10,${0.85 * Math.min(1, k * 2)})`; rr(c, W * 0.18, H * 0.34, W * 0.64, H * 0.34, 30); c.fill(); c.strokeStyle = st.bigCol ?? REDC; c.lineWidth = 12; c.stroke(); TXT(c, st.big, W / 2, H * 0.51, st.bigSize ?? 170, st.bigCol ?? REDC); } }
function drawData(c, W, H, st) { c.fillStyle = '#07120c'; c.fillRect(0, 0, W, H); const rows = ['ALT', 'VEL', 'H-DOT', 'FUEL', 'TIME', 'PITCH', 'ROLL'];
  rows.forEach((r, i) => { MONO(c, r, 40, 60 + i * 74, 40, '#5aff7a'); MONO(c, st.vals ? st.vals[i] : String(1000 + Math.floor(rnd(i + Math.floor((st.t ?? 0) * 4)) * 8000)), W - 40, 60 + i * 74, 40, i === 3 && st.fuelRed ? '#ff5a5a' : '#c8ffd0', 'right'); }); }
// consoles: 4 tiers; each desk has its screen turned to its controller (who faces the big screens)
const TIER = [-5, -1.8, 1.4, 4.6], TIERY = [0, 0.35, 0.7, 1.05], CONSOLE_SCR = [];
const CSCRT = [0, 1, 2].map(k => { const T = canvasTex(256, 192), c = T.x; c.fillStyle = '#06140a'; c.fillRect(0, 0, 256, 192); for (let i = 0; i < 9; i++) { c.fillStyle = k === 2 && i % 3 === 0 ? '#ffb02e' : '#5aff7a'; c.fillRect(14, 14 + i * 19, 40 + rnd(i * 7 + k) * 180, 8); } T.t.needsUpdate = true; return T; });
TIER.forEach((z, r) => { if (r) { const pl = box(24, TIERY[r], 3.2, 0x3a3f4a, 1.0, mocr); pl.position.set(0, TIERY[r] / 2, z + 0.4); }
  for (let k = 0; k < 9; k++) { const x = -8 + k * 2.0, g = new THREE.Group(); mocr.add(g); g.position.set(x, TIERY[r], z); box(1.9, 0.75, 0.8, 0x8a9488, 1.02, g).position.set(0, 0.375, 0); const up = box(1.9, 0.34, 0.45, 0x7a8478, 1.02, g); up.position.set(0, 0.9, -0.17); up.rotation.x = -0.15;
    const s = new THREE.Mesh(new THREE.PlaneGeometry(0.62, 0.42), texMat(CSCRT[(k + r) % 3])); s.position.set(-0.3, 0.9, 0.06); s.rotation.x = -0.15; s.scale.set(1, 0.62, 1); g.add(s); const s2 = s.clone(); s2.position.x = 0.4; g.add(s2); CONSOLE_SCR.push(s, s2); } });
const CTRL = [...Array(16).keys()].map(i => { const b = LOOK.ctrl(i); mocr.add(b.g); return b; });
const SEATS = [[-6, 0], [-4, 0], [2, 0], [4, 0], [6, 0], [-6, 1], [-2, 1], [2, 1], [6, 1], [-4, 2], [-2, 2], [4, 2], [6, 2], [-6, 3], [0, 3], [4, 3]];
CTRL.forEach((b, i) => { const [x, r] = SEATS[i]; mkChair(mocr, x + 0.1 * rnd(i), TIER[r] + 0.85, Math.PI, 0x2a2e34).position.y = TIERY[r]; });
const BALES = LOOK.bales(), CAP = LOOK.ctrl(20), FD = LOOK.coach(); mocr.add(BALES.g, CAP.g, FD.g); mkChair(mocr, 0, TIER[0] + 0.85, Math.PI, 0x2a2e34); mkChair(mocr, -2, TIER[1] + 0.85, Math.PI, 0x2a2e34).position.y = TIERY[1];
const PAPERS = mkShards(mocr, 40, [0xf4f2ea, 0xffffff, 0xe8e4d8], 0.22, { up: 7, out: 5, y0: 2.4 }); PAPERS.position.set(0, 0, -1.2); PAPERS.traverse(o => { if (o.isMesh) { o.material = new THREE.MeshBasicMaterial({ color: 0xf2f0e8, side: THREE.DoubleSide }); o.scale.y *= 0.08; } });
// back room (x = 50): small, darker, one long console; Garman's handwritten alarm list under plastic on the desk
const BR = new THREE.Group(); mocr.add(BR); BR.position.set(50, 0, 0);
mkFloor(BR, 10, 8, 0x464a52, 'tile', 2); mkWall(BR, 10, 4, 0, 2, -3, 0, 0x3a4440); mkWall(BR, 8, 4, -5, 2, 1, Math.PI / 2, 0x404a46); mkWall(BR, 8, 4, 5, 2, 1, -Math.PI / 2, 0x404a46);
{ const c = new THREE.Mesh(new THREE.PlaneGeometry(10, 8), toon(0x2a2e34)); c.rotation.x = Math.PI / 2; c.position.set(0, 3.6, 1); BR.add(c); const l = new THREE.Mesh(new THREE.PlaneGeometry(6, 0.25), glowMat(0xfff0d8, 1.6)); l.rotation.x = Math.PI / 2; l.position.set(0, 3.55, 0); BR.add(l); }
for (let k = 0; k < 3; k++) { const g = new THREE.Group(); BR.add(g); g.position.set(-2.2 + k * 2.2, 0, -1.0); box(2.1, 0.75, 0.9, 0x8a9488, 1.02, g).position.set(0, 0.375, 0); const up = box(2.1, 0.34, 0.45, 0x7a8478, 1.02, g); up.position.set(0, 0.92, -0.25); const s = new THREE.Mesh(new THREE.PlaneGeometry(0.7, 0.28), texMat(CSCRT[k])); s.position.set(0.5, 0.93, -0.02); g.add(s); }
const LISTP = boardMesh(BR, 0.42, 0.56, 600, 800, () => {}); LISTP.rotation.x = -Math.PI / 2; LISTP.position.set(-0.35, 0.765, -0.85);
function drawList(c, W, H, st) { c.fillStyle = '#f6eba0'; c.fillRect(0, 0, W, H); c.strokeStyle = 'rgba(80,120,200,0.45)'; c.lineWidth = 2; for (let y = 120; y < H; y += 56) { c.beginPath(); c.moveTo(0, y); c.lineTo(W, y); c.stroke(); } c.strokeStyle = 'rgba(220,60,60,0.5)'; c.beginPath(); c.moveTo(70, 0); c.lineTo(70, H); c.stroke();
  HAND(c, 'PROGRAM ALARMS', 90, 70, 44, '#1d2f8a', 3); const L = [['1105', 'DOWNLINK TOO FAST', 'GO'], ['1201', 'OVERFLOW - NO CORE SETS', 'GO?'], ['1202', 'EXECUTIVE OVERFLOW', 'GO'], ['1203', 'WAITLIST OVERFLOW', 'ABORT'], ['1206', 'BUSY - 2ND JOB', 'GO'], ['1210', 'TWO PROGRAMS', 'ABORT'], ['1302', 'SQRT OF NEG', 'ABORT'], ['1406', 'BAD GUIDANCE', 'ABORT'], ['1520', 'V37 REQUEST', 'GO'], ['20430', 'NAV FAIL', 'ABORT'], ['21501', 'IMU', 'ABORT'], ['31104', 'DELAY', 'GO']];
  L.forEach(([a, b, d], i) => { const y = 148 + i * 56; HAND(c, a, 86, y, 34, '#1d2f8a', i * 5 + 1); HAND(c, b, 210, y, 24, '#1d2f8a', i * 7 + 2); HAND(c, d, W - 110, y, 30, d === 'GO' || d === 'GO?' ? '#1a7a2a' : '#b02020', i * 3 + 4); });
  if (st.hi) { c.strokeStyle = `rgba(230,40,40,${st.hi})`; c.lineWidth = 7; c.beginPath(); c.ellipse(W / 2, 148 + 2 * 56, W * 0.47, 32, -0.02, 0, 7 * Math.min(1, st.hi * 1.2)); c.stroke(); }
  c.fillStyle = 'rgba(255,255,255,0.07)'; c.fillRect(0, 0, W, H); c.fillStyle = 'rgba(255,255,255,0.18)'; c.beginPath(); c.moveTo(W * 0.6, 0); c.lineTo(W * 0.78, 0); c.lineTo(W * 0.3, H); c.lineTo(W * 0.12, H); c.fill(); }
const GAR = LOOK.garman(), BRX = [LOOK.ctrl(22), LOOK.ctrl(24)]; BR.add(GAR.g, ...BRX.map(b => b.g)); mkChair(BR, -0.2, -0.1, Math.PI, 0x2a2e34); mkChair(BR, 2.2, -0.1, Math.PI, 0x2a2e34); mkChair(BR, -2.4, -0.1, Math.PI, 0x2a2e34);
const BRL = new THREE.PointLight(0xffe0b0, 0, 6, 1.3); BRL.position.set(-0.3, 2.2, 0.4); BR.add(BRL);

// =====================================================================
// INSIDE THE COMPUTER: seven job slots on a shelf, the radar pipe pouring junk, the giant phone
// =====================================================================
const vd = mkSet('void');
const GRIDT = (() => { const T = canvasTex(512, 512), c = T.x; c.fillStyle = '#06061a'; c.fillRect(0, 0, 512, 512); c.strokeStyle = 'rgba(120,110,255,0.55)'; c.lineWidth = 3; for (let i = 0; i <= 8; i++) { c.beginPath(); c.moveTo(i * 64, 0); c.lineTo(i * 64, 512); c.stroke(); c.beginPath(); c.moveTo(0, i * 64); c.lineTo(512, i * 64); c.stroke(); } T.t.wrapS = T.t.wrapT = THREE.RepeatWrapping; T.t.repeat.set(30, 30); T.t.needsUpdate = true; return T; })();
{ const f = new THREE.Mesh(new THREE.PlaneGeometry(120, 120), texMat(GRIDT)); f.rotation.x = -Math.PI / 2; vd.add(f); }
const SHELF = new THREE.Group(); vd.add(SHELF); SHELF.position.set(0, 0, -2);
box(5.0, 0.18, 0.9, 0x2a2a44, 1.02, SHELF).position.set(0, 0.95, 0); box(5.0, 0.18, 0.9, 0x2a2a44, 1.02, SHELF).position.set(0, 1.75, 0); for (let k = 0; k <= 7; k++) box(0.08, 0.8, 0.9, 0x2a2a44, 1.04, SHELF).position.set(-2.45 + k * 0.7, 1.35, 0); box(5.0, 0.8, 0.06, 0x1a1a2c, 1.0, SHELF).position.set(0, 1.35, -0.42); for (const s of [-1, 1]) box(0.16, 1.9, 0.9, 0x2a2a44, 1.02, SHELF).position.set(s * 2.55, 0.95, 0);
const SLOTX = k => -2.1 + k * 0.7; const SLOTLED = [...Array(7).keys()].map(k => { const m = new THREE.Mesh(new THREE.CircleGeometry(0.05, 12), glowMat(0x5aff7a, 2)); m.position.set(SLOTX(k), 0.93, 0.46); SHELF.add(m); return m; });
const SHELFSIGN = boardMesh(SHELF, 4.2, 0.7, 1200, 200, () => {}); SHELFSIGN.position.set(0, 2.35, 0.1);
function jobBox(txt, col, bg) { const g = new THREE.Group(); SHELF.add(g); box(0.5, 0.5, 0.5, bg, 1.04, g); const f = labelPlane(txt, col, txt.length > 5 ? 58 : 70, 320, 140, 0.48, 0.21, '#0a0a12', col); f.position.z = 0.26; g.add(f); g.visible = false; return g; }
const GOOD = [['STEER', LIME, 0x3a4a1a], ['LAND', CYAN, 0x1a3a4a], ['DISPLAY', AMB, 0x4a3a1a]].map(a => jobBox(...a));
const JUNK = [...Array(8).keys()].map(i => jobBox(i % 2 ? 'RADAR' : '???', '#ff8a8a', 0x5a1a22));
const RPIPE = new THREE.Group(); vd.add(RPIPE); RPIPE.position.set(-1.9, 3.1, -1.6); RPIPE.rotation.z = -0.35; { const p = inked(new THREE.CylinderGeometry(0.42, 0.42, 3.2, 24, 1, true), toon(0x8a5a2a, { side: THREE.DoubleSide }), 1.04, RPIPE); p.position.set(0, 1.6, 0); const rim2 = inked(new THREE.TorusGeometry(0.44, 0.07, 10, 28), toon(0xb87a3a), 1.06, RPIPE); rim2.rotation.x = Math.PI / 2; rim2.position.set(0, 0.02, 0);
  const lb = card('RADAR', '#ffffff', '#5a1a22', REDC, 84, 420, 150, 1.1); lb.position.set(0.0, 1.2, 0.5); lb.rotation.z = 0.35; RPIPE.add(lb); }
const VFLASH = new THREE.PointLight(0xffffff, 0, 14, 1.2); VFLASH.position.set(0, 3, 1); vd.add(VFLASH); const VL = new THREE.PointLight(0x8a7aff, 0, 14, 1.2); VL.position.set(0, 4, 2); vd.add(VL);
// the giant phone (x = 14) and the computer's whole memory as a tiny cube beside it
const PHONE = new THREE.Group(); vd.add(PHONE); PHONE.position.set(14, 0, -2); { const b2 = inked(new THREE.BoxGeometry(1.9, 3.9, 0.18), toon(0x15151a), 1.02, PHONE); b2.position.y = 2.0; }
const PHS = boardMesh(PHONE, 1.72, 3.66, 520, 1100, (c, W, H) => { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#050814'); g.addColorStop(1, '#141a2a'); c.fillStyle = g; c.fillRect(0, 0, W, H); for (let i = 0; i < 80; i++) { c.fillStyle = `rgba(255,255,255,${rnd(i) * 0.8})`; c.fillRect(rnd(i + 1) * W, rnd(i + 2) * H * 0.6, 3, 3); }
  const m = c.createRadialGradient(W * 0.42, H * 0.32, 10, W / 2, H * 0.36, W * 0.36); m.addColorStop(0, '#f4f0e6'); m.addColorStop(1, '#8a8478'); c.fillStyle = m; c.beginPath(); c.arc(W / 2, H * 0.36, W * 0.34, 0, 7); c.fill(); for (let i = 0; i < 14; i++) { c.fillStyle = 'rgba(80,76,70,0.35)'; c.beginPath(); c.arc(W / 2 + (rnd(i) - 0.5) * W * 0.5, H * 0.36 + (rnd(i + 4) - 0.5) * W * 0.5, 6 + rnd(i + 8) * 26, 0, 7); c.fill(); }
  pill(c, 30, H * 0.66, W - 60, 230, 'rgba(8,8,16,0.85)', LIME, 8); TXT(c, '1 PHOTO', W / 2, H * 0.66 + 70, 72, '#ffffff'); TXT(c, '≈ 3,000 KB', W / 2, H * 0.66 + 160, 84, LIME); });
PHS.position.set(0, 2.0, 0.1); PHS.material.color.setScalar(1.1);
const CHIP = new THREE.Group(); vd.add(CHIP); CHIP.position.set(12.0, 0, -0.9); box(0.22, 0.22, 0.22, 0x7a6aff, 1.08, CHIP).position.y = 0.11; const CHIPL = card('ALL ITS MEMORY\n≈ 76 KB', '#ffffff', '#141428', '#7a6aff', 50, 520, 220, 0.62); CHIPL.position.set(0, 0.62, 0); CHIP.add(CHIPL);
const VHUD = boardMesh(vd, 1, 0.5, 600, 300, () => {}); VHUD.visible = false;

// =====================================================================
// THE WEAVING FLOOR (1960s, Massachusetts): women thread wire through tiny rings — the programs, by hand; the MIT office at x = -30
// =====================================================================
const wv = mkSet('weave');
mkFloor(wv, 30, 16, 0x8a6a4a, 'board', 2); mkWall(wv, 30, 5, 0, 2.5, -4, 0, 0xd8ccb0); mkWall(wv, 16, 5, -9, 2.5, 2, Math.PI / 2, 0xcfc2a4); mkWall(wv, 16, 5, 9, 2.5, 2, -Math.PI / 2, 0xcfc2a4);
for (let k = 0; k < 4; k++) { const m = new THREE.Mesh(new THREE.BoxGeometry(2.4, 0.08, 0.2), glowMat(0xfff4dc, 2.0)); m.position.set(-4.5 + k * 3, 3.6, -0.5); wv.add(m); const ln = inked(new THREE.CylinderGeometry(0.01, 0.01, 1.4, 4), toon(0x3a3a3a), 1.3, wv); ln.position.set(-4.5 + k * 3, 4.3, -0.5); }
const WVL = new THREE.PointLight(0xfff0d0, 0, 10, 1.2); WVL.position.set(0, 3.2, 0.5); wv.add(WVL);
for (let i = 0; i < 3; i++) { const w = mkWall(wv, 1.6, 1.4, -5 + i * 5, 2.8, -3.98, 0, 0xffffff); w.material = glowMat(0xd8e8ff, 1.3); }
// weaving frames: a slanted board with a grid of tiny rings (cores) and wires
const COREG = new THREE.TorusGeometry(0.018, 0.007, 6, 12), COREM = toon(0x3a3a40);
function mkLoom(parent, x, z) { const g = new THREE.Group(); parent.add(g); g.position.set(x, 0, z); box(1.5, 0.06, 0.8, 0x6a4a2a, 1.03, g).position.y = 0.76; for (const [a, b2] of [[-0.68, -0.34], [0.68, -0.34], [-0.68, 0.34], [0.68, 0.34]]) box(0.05, 0.74, 0.05, 0x4a3420, 1.1, g).position.set(a, 0.37, b2);
  const fr = new THREE.Group(); g.add(fr); fr.position.set(0, 1.05, -0.15); fr.rotation.x = -0.55; box(1.2, 0.7, 0.04, 0xc8b890, 1.03, fr); g.frame = fr;
  const cores = new THREE.InstancedMesh(COREG, COREM, 14 * 8), d = new THREE.Object3D(); let n = 0; for (let r = 0; r < 8; r++) for (let k = 0; k < 14; k++) { d.position.set(-0.52 + k * 0.08, -0.28 + r * 0.08, 0.04); d.rotation.set(0, 0.6, 0.3); d.updateMatrix(); cores.setMatrixAt(n++, d.matrix); } fr.add(cores);
  for (let r = 0; r < 8; r++) { const wr = new THREE.Mesh(new THREE.CylinderGeometry(0.0025, 0.0025, 1.14, 4), flat(0xd88a3a)); wr.rotation.z = Math.PI / 2; wr.position.set(0, -0.28 + r * 0.08, 0.045); fr.add(wr); }
  for (let k = 0; k < 14; k++) { const wr = new THREE.Mesh(new THREE.CylinderGeometry(0.002, 0.002, 0.64, 4), flat(0xc0c8d0)); wr.position.set(-0.52 + k * 0.08, 0, 0.05); fr.add(wr); } return g; }
const LOOMS = [-4.5, 0, 4.5].map(x => mkLoom(wv, x, -1.6));
const WEAVERS = LOOMS.map((l, i) => { const b = LOOK.weaver(i); wv.add(b.g); mkChair(wv, l.position.x, -0.85, Math.PI, 0x6a4a2a); return b; });
const NEEDLE = new THREE.Group(); WEAVERS[1].hands[1].add(NEEDLE); NEEDLE.position.set(0, -0.08, 0.06); { const n2 = new THREE.Mesh(new THREE.CylinderGeometry(0.004, 0.006, 0.34, 6), glowMat(0xe8f0ff, 1.2)); n2.rotation.x = Math.PI / 2; n2.position.z = 0.12; NEEDLE.add(n2); }
const THREAD = mkWire(wv, V3(0, 1, -1.6), V3(0.2, 1.1, -1.6), 0.05, 0.003, 0xd88a3a);
// the MIT software office (x = -30): desk with listings, chalkboard with the restart rule
const MIT = new THREE.Group(); wv.add(MIT); MIT.position.set(-30, 0, 0);
mkFloor(MIT, 10, 8, 0x6a5a4a, 'board', 2); mkWall(MIT, 10, 4.5, 0, 2.25, -3, 0, 0x9aa898); mkWall(MIT, 8, 4.5, -4.5, 2.25, 1, Math.PI / 2, 0x8a9888);
const CHALK = boardMesh(MIT, 2.7, 1.35, 1440, 720, () => {}); CHALK.position.set(0.6, 2.3, -2.95); { const fr2 = box(2.9, 1.55, 0.06, 0x6a4a2a, 1.02, MIT); fr2.position.set(0.6, 2.3, -3.0); }
function drawChalk(c, W, H, k) { c.fillStyle = '#1e3a2c'; c.fillRect(0, 0, W, H); for (let i = 0; i < 40; i++) { c.fillStyle = 'rgba(255,255,255,0.03)'; c.fillRect(rnd(i) * W, rnd(i + 1) * H, 200, 30); }
  const ln = [['TOO MUCH WORK?', '#f4f4ee', 92], ['→ RESTART', '#ffe08a', 104], ['KEEP: STEER · LAND · DISPLAY', '#c8ffa0', 74], ['DROP THE REST', '#ffb0b0', 74]];
  ln.forEach(([s, col, sz], i) => { if (k > i * 0.22) { c.globalAlpha = Math.min(1, (k - i * 0.22) / 0.15); HAND(c, s, 110, 120 + i * 160, sz, col, i * 9 + 2); c.globalAlpha = 1; } }); }
const DESKM = new THREE.Group(); MIT.add(DESKM); DESKM.position.set(-2.4, 0, -1.3); box(1.8, 0.06, 0.9, 0x8a6a4a, 1.03, DESKM).position.y = 0.76; box(1.7, 0.7, 0.05, 0x6a4a2a, 1.03, DESKM).position.set(0, 0.38, -0.4);
for (let i = 0; i < 4; i++) { const st = box(0.42, 0.18 + i * 0.12, 0.32, 0xf4f2ea, 1.03, DESKM); st.position.set(-0.6 + i * 0.4, 0.79 + (0.18 + i * 0.12) / 2, 0.05); for (let k = 0; k < 4; k++) { const l = new THREE.Mesh(new THREE.PlaneGeometry(0.4, 0.004), flat(0x9aa0b0)); l.position.set(-0.6 + i * 0.4, 0.8 + k * 0.045, 0.215); DESKM.add(l); } }
const HAM = LOOK.ham(); MIT.add(HAM.g); const HAMX = [LOOK.ctrl(26)]; MIT.add(HAMX[0].g);
const MITL = new THREE.PointLight(0xffe8c0, 0, 9, 1.3); MITL.position.set(0.5, 3.2, 0.5); MIT.add(MITL);

// =====================================================================
// ROOM (today): a teen's bedroom at night, the Moon in the window
// =====================================================================
const room = mkSet('room');
mkFloor(room, 7, 6, 0x4a3a4a, 'board', 2); mkWall(room, 7, 3.2, 0, 1.6, -1.6, 0, 0x2a2a5a); mkWall(room, 6, 3.2, -3, 1.6, 1.2, Math.PI / 2, 0x26265a); mkWall(room, 6, 3.2, 3, 1.6, 1.2, -Math.PI / 2, 0x26265a);
const RWIN = boardMesh(room, 1.6, 1.3, 480, 390, (c, W, H) => { c.fillStyle = '#0a1030'; c.fillRect(0, 0, W, H); for (let i = 0; i < 60; i++) { c.fillStyle = `rgba(255,255,255,${rnd(i) * 0.8})`; c.fillRect(rnd(i + 1) * W, rnd(i + 2) * H, 3, 3); }
  const m = c.createRadialGradient(W * 0.66, H * 0.34, 4, W * 0.68, H * 0.36, 62); m.addColorStop(0, '#fffdf2'); m.addColorStop(1, '#c8c2b4'); c.fillStyle = m; c.beginPath(); c.arc(W * 0.68, H * 0.36, 60, 0, 7); c.fill(); c.strokeStyle = '#2a2a4a'; c.lineWidth = 14; c.strokeRect(0, 0, W, H); c.beginPath(); c.moveTo(W / 2, 0); c.lineTo(W / 2, H); c.stroke(); });
RWIN.position.set(-1.3, 1.85, -1.58);
const POSTER = boardMesh(room, 0.8, 1.1, 400, 550, (c, W, H) => { c.fillStyle = '#101018'; c.fillRect(0, 0, W, H); c.fillStyle = '#c8c4b8'; c.beginPath(); c.arc(W / 2, H * 0.42, 130, 0, 7); c.fill(); c.fillStyle = 'rgba(80,76,70,0.5)'; for (let i = 0; i < 10; i++) { c.beginPath(); c.arc(W / 2 + (rnd(i) - 0.5) * 180, H * 0.42 + (rnd(i + 3) - 0.5) * 180, 8 + rnd(i + 6) * 20, 0, 7); c.fill(); } TXT(c, 'JULY 20', W / 2, H * 0.82, 64, '#f5f5f7'); TXT(c, '1969', W / 2, H * 0.93, 54, LIME); });
POSTER.position.set(1.3, 1.9, -1.58); POSTER.material.color.setScalar(0.75);
{ const bed = box(2.0, 0.45, 1.3, 0x5a4a8a, 1.02, room); bed.position.set(0.6, 0.22, -0.8); const pl = box(0.6, 0.15, 0.4, 0xe8e8f0, 1.04, room); pl.position.set(-0.2, 0.52, -1.25); }
const RLAMP = new THREE.PointLight(0xffb070, 0, 6, 1.4); RLAMP.position.set(1.6, 1.4, 0.4); room.add(RLAMP); const RLED = new THREE.Mesh(new THREE.BoxGeometry(6.8, 0.04, 0.04), glowMat(0x9a6aff, 2.0)); RLED.position.set(0, 3.1, -1.56); room.add(RLED); const RLEDL = new THREE.PointLight(0x9a6aff, 0, 6, 1.2); RLEDL.position.set(0, 2.8, -1.2); room.add(RLEDL);
const YOU = LOOK.you(); room.add(YOU.g); const YPH = phoneIn(YOU, 1, 0xffffff); const YSCR = boardMesh(room, 1, 1, 300, 620, () => {}); YSCR.visible = false;
const BYES = card('YES', '#111118', '#C6FF3D', '#07070c', 120, 400, 200, 0.8), BNO = card('NO', '#ffffff', '#ff3b50', '#07070c', 120, 400, 200, 0.8); room.add(BYES, BNO); BYES.material.color.setScalar(0.72); BNO.material.color.setScalar(0.8);
