// =====================================================================
// film20 — "850,000 bitcoins vanished from a site built for trading game cards" (Mt. Gox, 2007–2024)
// =====================================================================
const LIME = '#C6FF3D', REDC = '#ff3b50', GRN = '#5aff7a', AMB = '#ffb02e', CYAN = '#3de8ff', GOLD = '#ffc83a';
const glowMat = (c, k = 2.2) => { const m = new THREE.MeshBasicMaterial({ color: c, toneMapped: false }); m.color.multiplyScalar(k); return m; };
function boardMesh(parent, w, h, W, H, draw) { const T = canvasTex(W, H); draw(T.x, W, H); T.t.needsUpdate = true; const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: T.t, toneMapped: false, transparent: true })); parent.add(m); m.T = T; m.k = ''; m.redraw = (key, fn) => { if (m.k === key) return; m.k = key; T.x.clearRect(0, 0, W, H); fn(T.x, W, H); T.t.needsUpdate = true; }; return m; }
const pill = (c, x, y, w, h, fill, stroke, lw = 10) => { rr(c, x, y, w, h, Math.min(h / 2, 40)); if (fill) { c.fillStyle = fill; c.fill(); } if (stroke) { c.strokeStyle = stroke; c.lineWidth = lw; c.stroke(); } };
const TXT = (c, s, x, y, size, col, al = 'center', font = 'Space Grotesk', wt = 700) => { c.font = `${wt} ${size}px ${font}, sans-serif`; c.textAlign = al; c.textBaseline = 'middle'; c.lineWidth = Math.max(6, size * 0.12); c.strokeStyle = '#07070c'; c.strokeText(s, x, y); c.fillStyle = col; c.fillText(s, x, y); };
const TXN = (c, s, x, y, size, col, al = 'center', wt = 700) => { c.font = `${wt} ${size}px Space Grotesk, sans-serif`; c.textAlign = al; c.textBaseline = 'middle'; c.fillStyle = col; c.fillText(s, x, y); }; // no outline (for light screens)
const MONO = (c, s, x, y, size, col, al = 'left') => { c.font = `500 ${size}px "JetBrains Mono", monospace`; c.textAlign = al; c.textBaseline = 'middle'; c.fillStyle = col; c.fillText(s, x, y); };
// thick marker handwriting (cardboard sign): Space Grotesk with a per-letter wobble
function MARKER(c, s, x, y, size, col = '#111114', seed = 1) { c.font = `700 ${size}px Space Grotesk, sans-serif`; c.textBaseline = 'middle'; c.textAlign = 'left'; const wd = c.measureText(s).width; let cx = x - wd / 2; [...s].forEach((ch, i) => { c.save(); c.translate(cx, y + (rnd(i + seed) - 0.5) * size * 0.1); c.rotate((rnd(i * 3 + seed) - 0.5) * 0.14); c.fillStyle = col; c.fillText(ch, 0, 0); c.restore(); cx += c.measureText(ch).width; }); }
const cyl = (r0, r1, h, c, parent, seg = 20) => inked(new THREE.CylinderGeometry(r0, r1, h, seg), toon(c), 1.04, parent);
const ball = (r, c, parent) => inked(new THREE.SphereGeometry(r, 20, 14), toon(c), 1.05, parent);
const lamp = (r, c, k, parent) => { const m = new THREE.Mesh(new THREE.SphereGeometry(r, 16, 12), glowMat(c, k)); parent.add(m); return m; };
// a window texture for city towers (lit/unlit cells)
function towerTex(seed, cols = 10, rows = 30, lit = 0.45, warm = true) { const T = canvasTex(256, 768), c = T.x; c.fillStyle = '#1a1f30'; c.fillRect(0, 0, 256, 768); const cw = 256 / cols, ch = 768 / rows;
  for (let i = 0; i < cols; i++) for (let j = 0; j < rows; j++) { const on = rnd(i * 31 + j * 7 + seed) < lit; c.fillStyle = on ? (rnd(i + j * 3 + seed) < 0.8 ? (warm ? '#ffd890' : '#bfe4ff') : '#ffffff') : '#2a3248'; c.fillRect(i * cw + cw * 0.18, j * ch + ch * 0.2, cw * 0.64, ch * 0.6); } T.t.needsUpdate = true; return T; }
function tower(parent, w, h, d, x, z, col, seed, lit = 0.45, warm = true) { const g = new THREE.Group(); parent.add(g); g.position.set(x, 0, z); const b = box(w, h, d, col, 1.01, g); b.position.y = h / 2;
  const T = towerTex(seed, Math.round(w * 1.2), Math.round(h * 1.1), lit, warm); const m = new THREE.Mesh(new THREE.PlaneGeometry(w * 0.9, h * 0.94), new THREE.MeshBasicMaterial({ map: T.t, toneMapped: false })); m.position.set(0, h * 0.5, d / 2 + 0.02); m.material.color.setScalar(1.3); g.add(m); g.win = m; return g; }

// ---------- people (generic cartoon people, no likeness) ----------
const LOOK = {
  founder: () => bean(0x2a6ad8, { skin: 0xf2c9a4, hair: 0x5a3a1e, hairStyle: 'curly', outfit: 'tee', accent: 0xC6FF3D, pants: 0x3a3f4e, shoe: 0xf2f0ea, glasses: 0x1b1b22, iris: 0x3a5a7a, id: 401, build: 0.96, tall: 1.0 }),
  boss: () => bean(0xe8742a, { skin: 0xf0c8a8, hair: 0x2a1e18, hairStyle: 'swoop', outfit: 'tee', accent: 0xfff2dc, pants: 0x2f3b5c, shoe: 0x24222c, beard: true, iris: 0x4a3a2a, id: 403, build: 1.08, tall: 0.97 }),
  bossSuit: () => bean(0x2a2f3c, { skin: 0xf0c8a8, hair: 0x2a1e18, hairStyle: 'swoop', outfit: 'suit', accent: 0xe8742a, pants: 0x2a2f3c, shoe: 0x18181c, beard: true, iris: 0x4a3a2a, id: 403, build: 1.08, tall: 0.97 }),
  pro: () => bean(0x2f3a52, { skin: 0xf2cfae, hair: 0x7a5a3a, hairStyle: 'short', outfit: 'coat', accent: 0xc8452a, pants: 0x3a3430, shoe: 0x2a2220, cap: 0xc8452a, beard: true, iris: 0x4a6a8a, id: 405, build: 1.0, tall: 1.02 }),
  you: () => bean(0x6a3ad8, { skin: 0xc8946a, hair: 0x15121a, hairStyle: 'afro', outfit: 'hoodie', accent: 0xC6FF3D, pants: 0x2a2f3a, shoe: 0xf2f0ea, iris: 0x3a2a1a, id: 407, build: 0.96, tall: 0.98 }),
  hacker: () => bean(0x1e1a2e, { skin: 0x8a7a8a, hair: 0x15121a, hairStyle: 'short', outfit: 'hoodie', hoodUp: true, accent: 0x6a3ad8, pants: 0x1a1a22, shoe: 0x15151a, iris: 0x8a4aff, id: 409, build: 1.0 }),
  crowd: i => bean([0xf6f6f0, 0x3a6ad8, 0xd86a8a, 0x2aa05a, 0xe8c050, 0x8a8f9c, 0xc8452a, 0x5a4a8a][i % 8], { id: 430 + i * 3 }),
  worker: i => bean([0xf6f6f0, 0xd8e4f4, 0x2a2f3c, 0xe8e8e2, 0x3a4a6a, 0xf4f0f4][i % 6], { id: 460 + i * 5, outfit: ['shirt', 'tee', 'suit', 'shirt', 'hoodie', 'sweater'][i % 6], pants: [0x3a3f4e, 0x4a4a54, 0x2f3b5c][i % 3], shoe: 0x24222c, glasses: i % 3 === 1 ? 0x1a1a22 : undefined }),
  press: i => bean([0x3a3f4e, 0x5a4a3a, 0x2a3a5a, 0x6a6a72, 0x4a2a2a][i % 5], { id: 500 + i * 7, outfit: ['coat', 'suit', 'sweater', 'shirt', 'coat'][i % 5] }),
};
// a big press camera on the shoulder / in hand
function proCam(b, side = 1, sc = 1) { const g = new THREE.Group(); b.hands[side].add(g); g.position.set(0, -0.02, 0.12); g.scale.setScalar(sc); box(0.16, 0.14, 0.26, 0x2a2a30, 1.05, g); const l = cyl(0.045, 0.05, 0.12, 0x15151a, g); l.rotation.x = Math.PI / 2; l.position.z = 0.18; box(0.07, 0.04, 0.05, 0xe8e8e8, 1.05, g).position.set(0, 0.1, 0.06); return g; }
function umbrella(b, col) { const g = new THREE.Group(); b.hands[1].add(g); g.position.set(0, 0.02, 0.03); const st = cyl(0.008, 0.008, 1.0, 0x2a2a30, g, 6); st.position.y = 0.5; const can = inked(new THREE.ConeGeometry(0.62, 0.28, 10, 1, true), toon(col, { side: THREE.DoubleSide }), 1.03, g); can.position.y = 1.08; return g; }

// =====================================================================
// TOKYO: snowy night street, the exchange's office door, the man with the sign
// =====================================================================
const tokyo = mkSet('tokyo');
mkFloor(tokyo, 90, 70, 0xc4cede, 'tile', 2.2).position.z = -10;
{ const road = plane(90, 9, new THREE.MeshBasicMaterial({ color: 0x2a2e3a }), tokyo); road.rotation.x = -Math.PI / 2; road.position.set(0, 0.012, 9.5); road.material = toon(0x3a4050, { map: paintTex('tile').t });
  for (let i = 0; i < 14; i++) { const st = plane(1.4, 0.18, toon(0xe8ecf4), tokyo); st.rotation.x = -Math.PI / 2; st.position.set(-26 + i * 4, 0.02, 9.5); } }
const HQ = tower(tokyo, 16, 42, 10, 0, -8.2, 0x343c52, 20, 0.5, false);
box(4.2, 0.25, 1.6, 0x23283a, 1.03, tokyo).position.set(0, 3.0, -2.4);                                // canopy over the door
const DOORG = new THREE.Mesh(new THREE.PlaneGeometry(3.0, 2.7), new THREE.MeshBasicMaterial({ color: 0x8ab0d8, toneMapped: false })); DOORG.material.color.multiplyScalar(0.55); DOORG.position.set(0, 1.35, -3.16); tokyo.add(DOORG);
for (const x of [-1.55, 0, 1.55]) box(0.1, 2.8, 0.12, 0x1a1e28, 1.03, tokyo).position.set(x, 1.4, -3.12); box(3.2, 0.12, 0.12, 0x1a1e28, 1.03, tokyo).position.set(0, 2.76, -3.12);
const PLAQUE = boardMesh(tokyo, 1.2, 0.36, 400, 120, (c, W, H) => { c.fillStyle = '#0e1018'; rr(c, 4, 4, W - 8, H - 8, 10); c.fill(); c.strokeStyle = '#c8ccd8'; c.lineWidth = 4; c.stroke(); TXN(c, 'MT. GOX', W / 2, H / 2 + 2, 70, '#e8ecf4'); }); PLAQUE.position.set(2.45, 2.0, -3.1); PLAQUE.material.color.setScalar(0.9);
const NB1 = tower(tokyo, 10, 26, 10, -14, -8.5, 0x2a3046, 21, 0.4), NB2 = tower(tokyo, 12, 34, 10, 15.5, -9, 0x2c2a40, 22, 0.42), NB3 = tower(tokyo, 9, 50, 9, -30, -14, 0x262a3c, 23, 0.5), NB4 = tower(tokyo, 11, 44, 9, 31, -15, 0x2a2e44, 24, 0.5);
const NEON = [[-9.0, 7.5, -3.4, 0.9, 6.5, 0xff4a9a], [9.6, 9, -3.9, 1.0, 8, 0x3de8ff], [-9.0, 15.5, -3.4, 0.9, 4.5, 0xffd84a], [21, 14, -3.9, 1.0, 9, 0xff7a3a]].map(([x, y, z, w, h, c]) => { const g = new THREE.Group(); tokyo.add(g); g.position.set(x, y, z);
  box(w + 0.15, h + 0.15, 0.25, 0x15151a, 1.02, g); const T = canvasTex(64, 448), q = T.x; q.fillStyle = '#000'; q.fillRect(0, 0, 64, 448); q.fillStyle = '#fff'; for (let k = 0; k < 5; k++) { const y0 = 20 + k * 86; q.fillRect(14, y0, 36, 8); q.fillRect(28, y0, 8, 60); q.fillRect(14 + 22 * (k % 2), y0 + 30, 22, 8); q.fillRect(14, y0 + 56, 36, 8); } T.t.needsUpdate = true;
  const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: T.t, color: c, toneMapped: false, transparent: true, blending: THREE.AdditiveBlending })); m.material.color.multiplyScalar(2.2); m.position.z = 0.14; g.add(m); g.m = m; return g; });
const VEND = new THREE.Group(); tokyo.add(VEND); VEND.position.set(-4.6, 0, -2.6); box(0.95, 1.85, 0.75, 0xd8dce8, 1.03, VEND).position.y = 0.93; { const p = boardMesh(VEND, 0.78, 1.0, 156, 200, (c, W, H) => { c.fillStyle = '#e8f4ff'; c.fillRect(0, 0, W, H); for (let r = 0; r < 4; r++) for (let k = 0; k < 4; k++) { c.fillStyle = ['#c8452a', '#2a6ad8', '#2aa05a', '#e8c048'][(r + k) % 4]; rr(c, 10 + k * 36, 12 + r * 46, 26, 34, 6); c.fill(); } }); p.position.set(0, 1.25, 0.38); p.material.color.setScalar(1.4); }
const VENDL = new THREE.PointLight(0xc8e4ff, 0, 5, 1.5); VENDL.position.set(-4.6, 1.3, -1.6); tokyo.add(VENDL);
const STL = []; for (const x of [-6.2, 6.4]) { const g = new THREE.Group(); tokyo.add(g); g.position.set(x, 0, 2.4); cyl(0.07, 0.09, 5.2, 0x2a2e38, g, 10).position.y = 2.6; const arm = box(0.9, 0.08, 0.08, 0x2a2e38, 1.04, g); arm.position.set(-Math.sign(x) * 0.4, 5.15, 0); lamp(0.2, 0xffd8a0, 2.4, g).position.set(-Math.sign(x) * 0.85, 5.0, 0);
  const sh = shaft(g, 3.4, 5.0, 0xffe2b0, 0.07); sh.position.set(-Math.sign(x) * 0.85, 2.5, 0); const L = new THREE.PointLight(0xffd0a0, 0, 12, 1.4); L.position.set(-Math.sign(x) * 0.85, 4.6, 0); g.add(L); STL.push(L); }
for (let i = 0; i < 16; i++) { const s = ball(0.5 + rnd(i) * 0.4, 0xf4f8ff, tokyo); s.scale.set(1.6, 0.32, 1); s.position.set(-8 + i * 1.05 + (i > 6 && i < 10 ? 99 : 0), 0.02, -2.95 + rnd(i + 4) * 0.3); }
const SNOW = mkSnow(tokyo, 1800, [-9, 0, -3.5, 9, 9, 11], 0.05);
const SNOWFAR = mkSnow(tokyo, 900, [-24, 0, -6, 24, 26, -3.4], 0.16);
const PRO = LOOK.pro(); tokyo.add(PRO.g);
// the cardboard sign: front texture + plain cardboard back (LESSONS film14: never show mirrored text)
function signTex(W = 600, H = 440) { const T = canvasTex(W, H), c = T.x; c.fillStyle = '#b8925e'; c.fillRect(0, 0, W, H); for (let i = 0; i < 40; i++) { c.fillStyle = `rgba(90,60,20,${0.05 + 0.06 * rnd(i)})`; c.fillRect(0, rnd(i + 3) * H, W, 2 + rnd(i) * 4); }
  c.strokeStyle = 'rgba(80,50,20,0.5)'; c.lineWidth = 6; c.strokeRect(8, 8, W - 16, H - 16); MARKER(c, 'MTGOX', W / 2, 96, 80, '#141418', 3); MARKER(c, 'WHERE IS', W / 2, 212, 84, '#141418', 5); MARKER(c, 'OUR MONEY?', W / 2, 326, 76, '#b01822', 9); T.t.needsUpdate = true; return T; }
const SIGNT = signTex();
function mkSign(parent) { const g = new THREE.Group(); parent.add(g); const f = new THREE.Mesh(new THREE.PlaneGeometry(0.8, 0.587), toon(0xffffff, { map: SIGNT.t })); f.position.z = 0.006; g.add(f); const bk = box(0.8, 0.587, 0.01, 0x9a7a4a, 1.0, g); bk.position.z = -0.002; f.material.emissive = new THREE.Color(0x2a2018); return g; }
const SIGN = mkSign(tokyo), SIGNG = mkSign(tokyo);                 // SIGN: held; SIGNG: lying in the snow (ten years)
const REP = [LOOK.press(0), LOOK.press(1), LOOK.press(2)]; REP.forEach(b => tokyo.add(b.g)); const RCAM = proCam(REP[0], 1); const RCAM2 = proCam(REP[1], 1);
const WALK = [LOOK.crowd(0), LOOK.crowd(3), LOOK.crowd(5)]; WALK.forEach(b => tokyo.add(b.g)); const UMB = [umbrella(WALK[0], 0x2a6ad8), umbrella(WALK[1], 0xe8e8f0), umbrella(WALK[2], 0xc8452a)];
const BOSS1 = LOOK.boss(); tokyo.add(BOSS1.g); { const bag = box(0.34, 0.26, 0.09, 0x3a2a22, 1.05); BOSS1.hands[0].add(bag); bag.position.set(0, -0.18, 0.02); }
const TFL = new THREE.PointLight(0xffe0c0, 0, 7, 1.4); tokyo.add(TFL);   // warm face fill for the man in the snow

// =====================================================================
// VAULT: the "hot wallet" as a round vault with a mountain of coins and a secret leak
// =====================================================================
const vault = mkSet('vault');
mkFloor(vault, 30, 30, 0x2a3046, 'tile', 2);
{ const w = new THREE.Mesh(new THREE.CylinderGeometry(9, 9, 9, 48, 1, true), toon(0x1e2640, { map: paintTex('wall').t, side: THREE.BackSide })); w.position.y = 4.5; vault.add(w);
  for (let i = 0; i < 24; i++) { const a = i / 24 * Math.PI * 2, r2 = box(0.35, 9, 0.35, 0x2c3654, 1.02, vault); r2.position.set(Math.cos(a) * 8.8, 4.5, Math.sin(a) * 8.8); }
  for (const y of [0.06, 3.2, 6.4]) { const ring = new THREE.Mesh(new THREE.TorusGeometry(8.6, 0.05, 6, 96), glowMat(0x3de8ff, 1.2)); ring.rotation.x = Math.PI / 2; ring.position.y = y; vault.add(ring); } }
const PLAT = cyl(3.3, 3.5, 0.34, 0x56607a, vault, 48); PLAT.position.y = 0.17;
const PRING = new THREE.Mesh(new THREE.TorusGeometry(3.42, 0.04, 6, 96), glowMat(0xffc83a, 1.4)); PRING.rotation.x = Math.PI / 2; PRING.position.y = 0.35; vault.add(PRING);
// the big round vault door in the back wall, closed: the coins are "safe"
const VDOOR = new THREE.Group(); vault.add(VDOOR); VDOOR.position.set(0, 3.4, -8.4); { const d = cyl(2.6, 2.6, 0.5, 0x8a94aa, VDOOR, 48); d.rotation.x = Math.PI / 2; const d2 = cyl(2.0, 2.0, 0.56, 0x6a7488, VDOOR, 48); d2.rotation.x = Math.PI / 2; const hub = cyl(0.42, 0.42, 0.7, 0xb8c0d0, VDOOR, 24); hub.rotation.x = Math.PI / 2;
  for (let i = 0; i < 6; i++) { const s = box(0.14, 1.7, 0.12, 0xc8ccd8, 1.04, VDOOR); s.rotation.z = i / 6 * Math.PI; s.position.z = 0.36; } for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2, bolt = cyl(0.12, 0.12, 0.4, 0xd8dce8, VDOOR, 10); bolt.rotation.x = Math.PI / 2; bolt.position.set(Math.cos(a) * 2.3, Math.sin(a) * 2.3, 0.2); } }
const VSIGN = boardMesh(vault, 4.4, 0.9, 880, 180, (c, W, H) => { pill(c, 10, 10, W - 20, H - 20, '#0a0c14', LIME, 10); TXT(c, 'HOT WALLET', W / 2, H / 2 + 4, 110, LIME); }); VSIGN.position.set(0, 7.1, -8.3); VSIGN.material.color.setScalar(0.75);
const HEAPN = 2400, HEAP = mkCoins(vault, HEAPN, 0.12), HEAPC = [...Array(HEAPN).keys()].map(i => coinHeap(i, 1, 1, 20));
HEAP.position.y = 0.34;
// heap drawn for fill f (1 = full): radius and height shrink, fewer coins (pure function)
function drawHeap(f, spin = 0) { const R = 2.9 * (0.25 + 0.75 * Math.sqrt(f)), H = 2.6 * Math.pow(f, 0.75), n = Math.floor(HEAPN * Math.min(1, f * 1.05)); for (let i = 0; i < n; i++) { const q = HEAPC[i]; HEAP.put(i, q[0] * R, q[1] * H + 0.02, q[2] * R, q[3], q[4] + spin, q[5]); } HEAP.done(n); }
// the leak: a dark crack in the platform's back edge, glowing red; coins slide off the heap into it
const LEAKP = [0.6, 0.36, -2.9];
const LEAK = new THREE.Group(); vault.add(LEAK); LEAK.position.set(...LEAKP); { const h = new THREE.Mesh(new THREE.CircleGeometry(0.34, 20), new THREE.MeshBasicMaterial({ color: 0x050308 })); h.rotation.x = -Math.PI / 2; h.position.y = 0.005; h.scale.set(1.4, 0.7, 1); LEAK.add(h);
  const rim2 = new THREE.Mesh(new THREE.RingGeometry(0.34, 0.42, 24), glowMat(0xff2a3a, 1.6)); rim2.rotation.x = -Math.PI / 2; rim2.position.y = 0.006; rim2.scale.set(1.4, 0.7, 1); LEAK.add(rim2); LEAK.rim = rim2; }
const LEAKL = new THREE.PointLight(0xff3040, 0, 4, 1.6); LEAKL.position.set(LEAKP[0], 0.6, LEAKP[2]); vault.add(LEAKL);
const STREAMN = 70, STREAM = mkCoins(vault, STREAMN, 0.12);
function drawStream(t, rate, f, on = 1) { if (!on) { STREAM.done(0); return; } const R = 2.9 * (0.25 + 0.75 * Math.sqrt(f)), H = 2.6 * Math.pow(f, 0.75); let k = 0;
  for (let j = 0; j < STREAMN; j++) { const u = ((t * rate / STREAMN + j / STREAMN) % 1); if (rnd(j + 3) > on) continue; const a0 = -Math.PI / 2 + (rnd(j) - 0.5) * 1.4, A = [Math.cos(a0) * R * 0.35, 0.34 + H * 0.55, Math.sin(a0) * R * 0.35], B = [LEAKP[0], LEAKP[1] - 0.25, LEAKP[2]];
    const P = u < 0.85 ? coinFly(u / 0.85, A, [B[0], B[1] + 0.3, B[2]], 0.05) : [B[0], B[1] + 0.3 - (u - 0.85) / 0.15 * 0.6, B[2]]; STREAM.put(k++, P[0], P[1], P[2], u * 9 + j, u * 4, j); } STREAM.done(k); }
const GOLDL = new THREE.PointLight(0xffc860, 0, 14, 1.3); GOLDL.position.set(0, 4.5, 1.5); vault.add(GOLDL);
const VREDL = new THREE.PointLight(0xff2a2a, 0, 22, 1.2); VREDL.position.set(0, 7.5, 0); vault.add(VREDL);
const VALARM = [-1, 1].map(s => { const g = new THREE.Group(); vault.add(g); g.position.set(s * 5.2, 6.6, -6.6); cyl(0.3, 0.36, 0.25, 0x2a2a30, g, 16); const d = lamp(0.28, 0xff2a2a, 2.5, g); d.position.y = 0.2; g.d = d; return g; });
// the old wallet: a dusty old safe in the corner (found in March 2014)
const OLDW = new THREE.Group(); vault.add(OLDW); OLDW.position.set(-4.6, 0, -4.4); OLDW.rotation.y = 0.55;
box(1.3, 0.95, 1.0, 0x6a5a48, 1.03, OLDW).position.y = 0.475; { const dial = cyl(0.16, 0.16, 0.06, 0xb8a888, OLDW, 20); dial.rotation.x = Math.PI / 2; dial.position.set(0.3, 0.68, 0.52); box(0.28, 0.06, 0.05, 0x8a7a5a, 1.06, OLDW).position.set(-0.3, 0.68, 0.52);
  for (let i = 0; i < 18; i++) { const dd = ball(0.05 + rnd(i) * 0.06, 0x9a9488, OLDW); dd.scale.y = 0.3; dd.position.set((rnd(i + 2) - 0.5) * 1.2, 0.96, (rnd(i + 5) - 0.5) * 0.9); } }
const OLDLID = new THREE.Group(); OLDW.add(OLDLID); OLDLID.position.set(0, 0.95, -0.5); { const l = box(1.32, 0.14, 1.02, 0x7a6a54, 1.03, OLDLID); l.position.set(0, 0.07, 0.5); }
const OLDTAG = boardMesh(OLDW, 0.9, 0.3, 360, 120, (c, W, H) => { c.fillStyle = '#e8dcc0'; rr(c, 4, 4, W - 8, H - 8, 8); c.fill(); c.strokeStyle = '#5a4a3a'; c.lineWidth = 4; c.stroke(); TXN(c, 'OLD WALLET · 2011', W / 2, H / 2 + 2, 40, '#3a2a1a'); }); OLDTAG.position.set(0, 0.25, 0.512); OLDTAG.scale.setScalar(0.85); OLDTAG.material.color.setScalar(0.85);
const OLDC = mkCoins(OLDW, 320, 0.09); const OLDCC = [...Array(320).keys()].map(i => coinHeap(i, 0.5, 0.55, 33)); const OLDL = new THREE.PointLight(0xffd070, 0, 6, 1.4); OLDL.position.set(0, 1.6, 0.3); OLDW.add(OLDL);
const OLDGLOW = shaft(OLDW, 1.6, 3.2, 0xffd890, 0.0); OLDGLOW.position.set(0, 2.5, 0); OLDGLOW.rotation.x = Math.PI;
const VDUST = dust(vault, 60, [-6, 0.3, -6, 6, 6, 4], 0xffe8b0);

// =====================================================================
// DORM: 2007, a programmer's bedroom, trading cards everywhere
// =====================================================================
const dorm = mkSet('dorm');
mkFloor(dorm, 10, 9, 0x8a6a4a, 'board', 2.4);
mkWall(dorm, 10, 4.2, 0, 2.1, -3.2, 0, 0x3e4a7a); mkWall(dorm, 9, 4.2, -4.0, 2.1, 0.5, Math.PI / 2, 0x4a3e6a); mkWall(dorm, 9, 4.2, 4.0, 2.1, 0.5, -Math.PI / 2, 0x3e4a7a);
const DWIN = new THREE.Group(); dorm.add(DWIN); DWIN.position.set(1.9, 2.0, -3.18); { const sky2 = boardMesh(DWIN, 1.7, 1.3, 340, 260, (c, W, H) => { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#0a1030'); g.addColorStop(1, '#2a2a6a'); c.fillStyle = g; c.fillRect(0, 0, W, H); for (let i = 0; i < 40; i++) { c.fillStyle = '#fff'; c.fillRect(rnd(i) * W, rnd(i + 9) * H * 0.7, 2, 2); } c.fillStyle = '#f4f0d8'; c.beginPath(); c.arc(W * 0.72, H * 0.3, 24, 0, 7); c.fill(); c.fillStyle = '#141a30'; for (let i = 0; i < 9; i++) c.fillRect(i * 40, H - 40 - rnd(i) * 70, 36, 120); }); sky2.material.color.setScalar(0.9);
  for (const [w, h, x, y] of [[1.85, 0.08, 0, 0.68], [1.85, 0.08, 0, -0.68], [0.08, 1.4, -0.9, 0], [0.08, 1.4, 0.9, 0], [0.06, 1.4, 0, 0]]) box(w, h, 0.08, 0xe8e4dc, 1.03, DWIN).position.set(x, y, 0.02); }
const DESK = new THREE.Group(); dorm.add(DESK); DESK.position.set(0, 0, 0.55);
box(1.9, 0.06, 0.8, 0x6a4a32, 1.03, DESK).position.y = 0.75; for (const [x, z] of [[-0.88, -0.35], [0.88, -0.35], [-0.88, 0.35], [0.88, 0.35]]) box(0.05, 0.75, 0.05, 0x4a3222, 1.06, DESK).position.set(x, 0.375, z);
// a 2007 flat monitor at the programmer's left-front, turned to him (camera from his front-right sees his face lit by it)
const MON = new THREE.Group(); DESK.add(MON); MON.position.set(-0.42, 0.78, 0.12); MON.rotation.y = Math.PI - 0.35;
box(0.66, 0.46, 0.05, 0x1a1a20, 1.03, MON).position.y = 0.38; box(0.06, 0.15, 0.06, 0x2a2a30, 1.05, MON).position.y = 0.08; box(0.26, 0.02, 0.18, 0x2a2a30, 1.05, MON).position.y = 0.01;
const MSCR = mkCRT(MON, 0.6, 0.4, 720, 480, { curve: 0.0, bright: 1.15 }); MSCR.position.set(0, 0.38, 0.027);
const KB = box(0.46, 0.025, 0.15, 0x2a2a30, 1.05, DESK); KB.position.set(-0.05, 0.79, -0.1); const CAN = cyl(0.033, 0.033, 0.12, 0xc8452a, DESK, 12); CAN.position.set(0.55, 0.84, 0.1);
const DLAMP = new THREE.Group(); DESK.add(DLAMP); DLAMP.position.set(0.75, 0.78, 0.25); cyl(0.08, 0.1, 0.03, 0x2a2a30, DLAMP, 12); const la = cyl(0.015, 0.015, 0.45, 0x2a2a30, DLAMP, 6); la.position.y = 0.22; const lh = inked(new THREE.ConeGeometry(0.1, 0.14, 14, 1, true), toon(0x3a6ad8, { side: THREE.DoubleSide }), 1.05, DLAMP); lh.position.set(-0.05, 0.45, 0); lh.rotation.z = -0.6; lamp(0.035, 0xffe0a0, 2.5, DLAMP).position.set(-0.08, 0.41, 0);
const DLL = new THREE.PointLight(0xffd8a0, 0, 4, 1.5); DLL.position.set(0.6, 1.25, 0.6); dorm.add(DLL);
const MONL = new THREE.PointLight(0x9ac8ff, 0, 3, 1.6); dorm.add(MONL);
// card stacks on the desk + posters
const CARDT = [...Array(8).keys()].map(i => tradingCardTex(i)); const CARDBACK = (() => { const T = canvasTex(128, 178), c = T.x; c.fillStyle = '#3a1a12'; rr(c, 0, 0, 128, 178, 10); c.fill(); c.strokeStyle = '#c89a4a'; c.lineWidth = 6; rr(c, 10, 10, 108, 158, 8); c.stroke(); c.fillStyle = '#c89a4a'; c.beginPath(); c.ellipse(64, 89, 30, 42, 0, 0, 7); c.fill(); c.fillStyle = '#3a1a12'; c.beginPath(); c.ellipse(64, 89, 18, 28, 0, 0, 7); c.fill(); T.t.needsUpdate = true; return T; })();
function mkCard(parent, i, s = 1) { const g = new THREE.Group(); parent.add(g); const f = new THREE.Mesh(geo('cardf', () => new THREE.PlaneGeometry(0.126, 0.176)), toon(0xffffff, { map: CARDT[i % 8].t })); f.position.z = 0.0015; g.add(f); const b2 = new THREE.Mesh(geo('cardf', () => new THREE.PlaneGeometry(0.126, 0.176)), toon(0xffffff, { map: CARDBACK.t })); b2.rotation.y = Math.PI; b2.position.z = -0.0015; g.add(b2); g.scale.setScalar(s); return g; }
for (let k = 0; k < 4; k++) { const st = new THREE.Group(); DESK.add(st); st.position.set(0.15 + k * 0.17, 0.785, 0.22 - (k % 2) * 0.12); for (let j = 0; j < 4 + k; j++) { const cd = mkCard(st, k + j); cd.rotation.x = -Math.PI / 2; cd.rotation.z = (rnd(j + k * 9) - 0.5) * 0.3; cd.position.y = j * 0.004; } }
for (const [x, i] of [[-2.6, 2], [-1.4, 5], [3.2, 0]]) { const p = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 1.26), toon(0xffffff, { map: CARDT[i].t })); p.position.set(x, 2.35, -3.17); dorm.add(p); }
{ const bed = box(2.2, 0.45, 1.3, 0x3a4a8a, 1.03, dorm); bed.position.set(-2.8, 0.225, 1.8); const bl = box(2.0, 0.12, 1.32, 0x6a8ad8, 1.03, dorm); bl.position.set(-2.7, 0.5, 1.8); const pil = box(0.5, 0.14, 0.9, 0xf2f0ea, 1.05, dorm); pil.position.set(-3.6, 0.6, 1.8); }
{ const sh2 = new THREE.Group(); dorm.add(sh2); sh2.position.set(-3.85, 0, -1.6); sh2.rotation.y = Math.PI / 2; for (const y of [0.4, 1.0, 1.6, 2.2]) box(1.6, 0.04, 0.35, 0x6a4a32, 1.03, sh2).position.y = y; for (let i = 0; i < 18; i++) box(0.07, 0.36, 0.28, [0xc8452a, 0x2a6ad8, 0x2aa05a, 0xe8c048, 0x3a3a44][i % 5], 1.05, sh2).position.set(-0.7 + (i % 9) * 0.16, 0.6 + Math.floor(i / 9) * 0.6 + 0.18, 0); }
const FOUNDER = LOOK.founder(); dorm.add(FOUNDER.g); const FCHAIR = mkChair(dorm, 0, -0.12, 0, 0x2a2a30);
// cards that fly out of the screen (website -> cards)
const FLY = [...Array(34).keys()].map(i => mkCard(dorm, i, 1.6));
const BKEY = new THREE.Group(); dorm.add(BKEY); { const r = new THREE.Mesh(new THREE.TorusGeometry(0.09, 0.03, 10, 24), toon(0xffc83a)); BKEY.add(r); const sh3 = box(0.26, 0.04, 0.03, 0xffc83a, 1.05, BKEY); sh3.position.x = 0.2; box(0.04, 0.08, 0.03, 0xffc83a, 1.05, BKEY).position.set(0.3, -0.05, 0); const kt = boardMesh(BKEY, 0.24, 0.1, 240, 100, (c, W, H) => { c.fillStyle = '#fff'; rr(c, 4, 4, W - 8, H - 8, 12); c.fill(); TXN(c, 'MT.GOX', W / 2, H / 2 + 2, 52, '#15151a'); }); kt.position.set(0, -0.16, 0.02); kt.material.side = THREE.DoubleSide; }
const BIGCOIN = mkCoins(dorm, 1, 0.22); const BCL = new THREE.PointLight(0xffc860, 0, 4, 1.4); dorm.add(BCL);

// =====================================================================
// OFFICE: the Tokyo exchange floor (2011–2014) + server room + hacker's room
// =====================================================================
const office = mkSet('office');
mkFloor(office, 26, 18, 0x6a7088, 'tile', 2.4);
mkWall(office, 26, 6, 0, 3, -7, 0, 0xc8ccd8); mkWall(office, 18, 6, -11, 3, 2, Math.PI / 2, 0xb8bccc); mkWall(office, 18, 6, 11, 3, 2, -Math.PI / 2, 0xb8bccc);
const NIGHTW = [-1, 1].map(s => { const w = boardMesh(office, 7, 3.2, 700, 320, (c, W, H) => { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#0a1030'); g.addColorStop(1, '#3a2a5a'); c.fillStyle = g; c.fillRect(0, 0, W, H); for (let i = 0; i < 26; i++) { const x = i * 28, h = 60 + rnd(i + s * 9) * 200; c.fillStyle = '#141a30'; c.fillRect(x, H - h, 26, h); for (let k = 0; k < h / 16; k++) if (rnd(i * 13 + k + s) < 0.5) { c.fillStyle = '#ffd890'; c.fillRect(x + 5 + 8 * (k % 2), H - h + 6 + k * 14, 5, 6); } } }); w.position.set(s * 10.98, 3.2, -1); w.rotation.y = -s * Math.PI / 2; w.material.color.setScalar(0.95); return w; });
// the big wall screen: live trades
const WALLS = mkCRT(office, 8, 3.4, 1000, 425, { curve: 0.0, bright: 1.2 }); WALLS.position.set(0, 3.6, -6.88);
box(8.3, 3.7, 0.12, 0x15151a, 1.02, office).position.set(0, 3.6, -7.0);
function chartDraw(c, W, H, t, mode, big) { const bg = mode === 'red' ? '#1a0608' : '#060d10'; c.fillStyle = bg; c.fillRect(0, 0, W, H); c.strokeStyle = mode === 'red' ? 'rgba(255,80,90,0.2)' : 'rgba(90,255,122,0.12)'; c.lineWidth = 2; for (let x = 0; x < W; x += W / 12) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, H); c.stroke(); } for (let y = 0; y < H; y += H / 6) { c.beginPath(); c.moveTo(0, y); c.lineTo(W, y); c.stroke(); }
  const n = 30, cw = W / n; let v = 0.7; for (let i = 0; i < n; i++) { const q = Math.floor(t * 2) + i, up = mode === 'red' ? rnd(q) > 0.75 : rnd(q) > 0.3, h = (0.04 + 0.1 * rnd(q + 1)) * H; v += (up ? -1 : 1) * h / H * 0.55; v = clamp(v, 0.25, 0.85); if (mode !== 'red') v = Math.min(v, 0.85 - i / n * 0.5); else v = Math.max(v, 0.3 + i / n * 0.4);
    c.fillStyle = up ? '#3aff6a' : '#ff4a5a'; c.fillRect(i * cw + cw * 0.2, v * H, cw * 0.6, h); c.fillRect(i * cw + cw * 0.47, v * H - h * 0.4, cw * 0.06, h * 1.8); }
  if (big) { TXN(c, mode === 'red' ? 'WITHDRAWALS STOPPED' : 'BITCOIN TRADES', W / 2, H * 0.14, H * 0.11, mode === 'red' ? '#ff6a6a' : '#e8fff0'); if (mode !== 'red') TXN(c, '▲ ' + fmt(48000 + Math.floor(t * 937) % 9000) + ' / HOUR', W / 2, H * 0.88, H * 0.085, '#3aff6a'); } }
const DESKS = [], WORKERS = [], MONS = [];
const CHART = canvasTex(320, 200); // shared by every small monitor
for (let r = 0; r < 3; r++) for (let k = 0; k < 3; k++) { const g = new THREE.Group(); office.add(g); const x = (k - 1) * 3.6, z = -3.6 + r * 2.7; g.position.set(x, 0, z); box(1.8, 0.06, 0.8, 0xe8e4dc, 1.03, g).position.set(0, 0.74, 0.45); box(1.7, 0.7, 0.05, 0xb8bcc8, 1.03, g).position.set(0, 0.37, 0.8);
  const m = new THREE.Group(); g.add(m); m.position.set(-0.45, 0.77, 0.62); m.rotation.y = Math.PI - 0.3; box(0.5, 0.32, 0.04, 0x1a1a20, 1.03, m).position.y = 0.26; box(0.05, 0.1, 0.05, 0x2a2a30, 1.05, m).position.y = 0.05; const s = new THREE.Mesh(new THREE.PlaneGeometry(0.46, 0.28), new THREE.MeshBasicMaterial({ map: CHART.t, toneMapped: false })); s.position.set(0, 0.26, 0.022); s.material.color.setScalar(1.2); m.add(s); MONS.push(s);
  const b = LOOK.worker(r * 3 + k); g.add(b.g); mkChair(g, 0, 0.05, 0, 0x2a2a30); DESKS.push(g); WORKERS.push(b); }
const BOSS = LOOK.boss(); office.add(BOSS.g); const MUG = cyl(0.04, 0.035, 0.1, 0xf2f0ea, null, 12); BOSS.hands[1].add(MUG); MUG.position.set(0, -0.07, 0.05);
const BOSSMON = boardMesh(office, 1, 0.62, 640, 400, () => {}); BOSSMON.visible = false;   // camera-pinned screen inserts in the office
for (let i = 0; i < 4; i++) { const st = new THREE.Mesh(new THREE.BoxGeometry(0.25, 0.06, 14), glowMat(0xfff4e0, 1.3)); st.position.set(-5.4 + i * 3.6, 5.8, 1); office.add(st); }
const OFFL = new THREE.PointLight(0xfff0dc, 0, 40, 0.7); OFFL.position.set(0, 5.5, 1); office.add(OFFL);
const OREDL = new THREE.PointLight(0xff3040, 0, 30, 1.1); OREDL.position.set(0, 4.5, -4); office.add(OREDL);
// server room (x = 40)
const SRV = new THREE.Group(); office.add(SRV); SRV.position.set(40, 0, 0);
mkFloor(SRV, 16, 16, 0x2a3040, 'tile', 1.2); mkWall(SRV, 16, 5, 0, 2.5, -5, 0, 0x2a3048);
const LEDT = canvasTex(64, 256); { const c = LEDT.x; c.fillStyle = '#0a0c12'; c.fillRect(0, 0, 64, 256); for (let y = 0; y < 32; y++) { c.fillStyle = '#1a2030'; c.fillRect(4, y * 8 + 1, 56, 6); for (let x = 0; x < 4; x++) if (rnd(y * 4 + x) < 0.6) { c.fillStyle = ['#3aff6a', '#3de8ff', '#ffb02e'][(x + y) % 3]; c.fillRect(40 + x * 5, y * 8 + 3, 3, 2); } } LEDT.t.needsUpdate = true; }
const RACKS = []; for (let side = -1; side <= 1; side += 2) for (let i = 0; i < 5; i++) { const g = new THREE.Group(); SRV.add(g); g.position.set(side * 1.3, 0, -3.6 + i * 1.3); g.rotation.y = -side * Math.PI / 2; box(0.7, 2.2, 1.1, 0x1a1e28, 1.02, g).position.y = 1.1; const f = new THREE.Mesh(new THREE.PlaneGeometry(0.62, 2.0), new THREE.MeshBasicMaterial({ map: LEDT.t, toneMapped: false })); f.position.set(0, 1.1, 0.56); f.material.color.setScalar(1.4); g.add(f); RACKS.push(f); }
// the wallet server at the end of the aisle: a rack with a golden coin panel
const WSRV = new THREE.Group(); SRV.add(WSRV); WSRV.position.set(0, 0, -4.4); box(1.1, 2.4, 0.9, 0x22283a, 1.02, WSRV).position.y = 1.2;
const WSRVP = boardMesh(WSRV, 0.95, 1.2, 380, 480, (c, W, H) => { c.fillStyle = '#0a0c12'; c.fillRect(0, 0, W, H); TXN(c, 'WALLET', W / 2, 60, 56, '#ffe8a0'); TXN(c, 'SERVER', W / 2, 118, 56, '#ffe8a0'); c.fillStyle = '#f2c230'; c.beginPath(); c.arc(W / 2, 290, 110, 0, 7); c.fill(); c.strokeStyle = '#8a5a10'; c.lineWidth = 10; c.stroke(); TXN(c, '₿', W / 2 + 4, 300, 150, '#8a5a10'); }); WSRVP.position.set(0, 1.45, 0.46); WSRVP.material.color.setScalar(1.15);
const WSRVL = new THREE.PointLight(0xffc860, 0, 4, 1.5); WSRVL.position.set(0, 1.6, -3.4); SRV.add(WSRVL);
// the intrusion: a glowing purple data pulse that travels along a floor cable into the wallet server
const CABLEP = [[0.0, 0.03, 6], [0.2, 0.03, 2.5], [0.15, 0.03, -1], [0.0, 0.03, -3.6], [0, 0.6, -3.95]].map(p => V3(...p)); const CABC = new THREE.CatmullRomCurve3(CABLEP);
const CABLE = new THREE.Mesh(new THREE.TubeGeometry(CABC, 80, 0.035, 8), toon(0x2a2a34)); SRV.add(CABLE);
const PULSE = [...Array(6).keys()].map(i => { const m = new THREE.Mesh(new THREE.SphereGeometry(0.07, 12, 8), glowMat(0xb04aff, 2.6)); SRV.add(m); return m; });
const SRVL = new THREE.PointLight(0xb04aff, 0, 5, 1.5); SRV.add(SRVL);
// the hacker's room (x = 70): one hooded figure, a laptop, purple light, a wall of code
const LAIR = new THREE.Group(); office.add(LAIR); LAIR.position.set(70, 0, 0);
mkFloor(LAIR, 10, 10, 0x1a1a24, 'board', 1.5); mkWall(LAIR, 10, 5, 0, 2.5, -2.6, 0, 0x1e1a2a);
box(1.4, 0.05, 0.7, 0x2a2430, 1.03, LAIR).position.set(0, 0.74, 0.35); for (const [x, z] of [[-0.65, 0.05], [0.65, 0.05], [-0.65, 0.65], [0.65, 0.65]]) box(0.04, 0.74, 0.04, 0x1a1620, 1.06, LAIR).position.set(x, 0.37, z);
const LAP = new THREE.Group(); LAIR.add(LAP); LAP.position.set(0.12, 0.77, 0.45); LAP.rotation.y = Math.PI + 0.25; box(0.36, 0.015, 0.25, 0x2a2a30, 1.05, LAP).position.z = 0.0; const LAPS = new THREE.Group(); LAP.add(LAPS); LAPS.position.z = 0.125; LAPS.rotation.x = 0.25; box(0.36, 0.24, 0.012, 0x2a2a30, 1.05, LAPS).position.set(0, 0.12, 0);
const LAPSCR = boardMesh(LAPS, 0.33, 0.21, 330, 210, () => {}); LAPSCR.position.set(0, 0.12, -0.008); LAPSCR.rotation.y = Math.PI; LAPSCR.material.color.setScalar(1.3);
const CODEW = boardMesh(LAIR, 4.4, 2.4, 880, 480, () => {}); CODEW.position.set(0, 2.3, -2.55); CODEW.material.color.setScalar(0.6);
const HACK = LOOK.hacker(); LAIR.add(HACK.g); mkChair(LAIR, 0, -0.12, 0, 0x2a2430);
const LAIRL = new THREE.PointLight(0xa04aff, 0, 4, 1.4); LAIRL.position.set(0.1, 1.15, 0.55); LAIR.add(LAIRL);
const LCOIN = mkCoins(LAIR, 40, 0.05);

// =====================================================================
// GLOBE: 7 of 10 bitcoin trades on Earth flow into Tokyo  + PHONES stage (x = 40)
// =====================================================================
const globe = mkSet('globe');
const GL = new THREE.Group(); globe.add(GL); GL.position.set(0, 0, 0);
let GTEX = null; const GSPH = new THREE.Mesh(new THREE.SphereGeometry(3, 64, 48), new THREE.MeshBasicMaterial({ color: 0xffffff, toneMapped: false })); GL.add(GSPH);
const ATM = new THREE.Mesh(new THREE.SphereGeometry(3.12, 48, 32), new THREE.MeshBasicMaterial({ color: 0x3a7aff, transparent: true, opacity: 0.12, side: THREE.BackSide, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false })); GL.add(ATM);
const ll3 = (lo, la, r = 3.02) => { const p = (90 - la) * Math.PI / 180, q = (lo + 180) * Math.PI / 180; return V3(-r * Math.sin(p) * Math.cos(q), r * Math.cos(p), r * Math.sin(p) * Math.sin(q)); };
const TOKYO_LL = [139.7, 35.7], CITIES = [[-0.1, 51.5], [-74, 40.7], [-122.4, 37.8], [13.4, 52.5], [151.2, -33.9], [-46.6, -23.5], [77.2, 28.6], [-99.1, 19.4], [2.35, 48.85], [126.98, 37.57]];
const ARCS = CITIES.map(([lo, la], i) => { const A = ll3(lo, la), B = ll3(...TOKYO_LL), M = A.clone().add(B).multiplyScalar(0.5); M.setLength(3.02 + A.distanceTo(B) * 0.42); const cv = new THREE.QuadraticBezierCurve3(A, M, B);
  const m = new THREE.Mesh(new THREE.TubeGeometry(cv, 64, 0.016, 6), glowMat(i % 3 ? 0xffc83a : 0xC6FF3D, 1.8)); GL.add(m); m.cv = cv; const d = new THREE.Mesh(new THREE.SphereGeometry(0.05, 10, 8), glowMat(0xffffff, 2)); d.position.copy(A); GL.add(d); return m; });
const TKM = new THREE.Mesh(new THREE.SphereGeometry(0.11, 16, 12), glowMat(0xff4a5a, 2.6)); TKM.position.copy(ll3(...TOKYO_LL)); GL.add(TKM);
const TKR = new THREE.Mesh(new THREE.RingGeometry(0.14, 0.2, 32), glowMat(0xff4a5a, 2.2)); TKR.position.copy(ll3(...TOKYO_LL, 3.03)); TKR.lookAt(0, 0, 0); GL.add(TKR);
const GCOIN = mkCoins(GL, 60, 0.07);
const GBOARD = boardMesh(globe, 1, 0.5, 720, 360, () => {}); GBOARD.visible = false;
// phones stage: three people in pools of light, looking at their phones
const PH = new THREE.Group(); globe.add(PH); PH.position.set(40, 0, 0);
mkFloor(PH, 20, 14, 0x1a1e2e, 'tile', 2); mkWall(PH, 20, 7, 0, 3.5, -4, 0, 0x161a2a);
const PHP = [[-1.5, 0.2], [0, -0.5], [1.5, 0.3]].map(([x, z], i) => { const b = [LOOK.crowd(1), LOOK.crowd(2), LOOK.crowd(6)][i]; PH.add(b.g); b.ph = phoneIn(b, 1, 0xffffff); const sp = shaft(PH, 1.6, 4.5, 0xdce8ff, 0.08); sp.position.set(x, 2.25, z); const L = new THREE.PointLight(0xe0e8ff, 0, 5, 1.5); L.position.set(x, 3.5, z + 0.6); PH.add(L); b.L = L; b.x = x; b.z = z; return b; });
const PCARD = boardMesh(globe, 1, 0.62, 640, 400, () => {}); PCARD.visible = false;
const RAIN = mkCoins(PH, 160, 0.07);

// =====================================================================
// PLANE: a night flight London -> Tokyo, window seat
// =====================================================================
const plane2 = mkSet('plane');
{ const shell = new THREE.Mesh(new THREE.CylinderGeometry(2.1, 2.1, 16, 40, 1, true, -Math.PI / 2 - 1.2, 2.4 + Math.PI), toon(0xd8d4cc, { side: THREE.BackSide })); shell.rotation.x = Math.PI / 2; shell.position.set(0, 1.25, 0); plane2.add(shell);
  mkFloor(plane2, 3.6, 16, 0x3a3e5a, 'tile', 0.8).position.y = 0.0; const bin = box(0.8, 0.4, 16, 0xe8e4dc, 1.02, plane2); bin.position.set(-1.25, 2.35, 0); const bin2 = box(0.8, 0.4, 16, 0xe8e4dc, 1.02, plane2); bin2.position.set(1.25, 2.35, 0); }
const PSEATS = []; for (let i = 0; i < 7; i++) for (const x of [-1.25, -0.72, 0.72, 1.25]) { const g = new THREE.Group(); plane2.add(g); g.position.set(x, 0, -5 + i * 1.0); box(0.5, 0.12, 0.5, 0x2a4a8a, 1.04, g).position.y = 0.46; const bk = box(0.5, 0.75, 0.12, 0x2a4a8a, 1.04, g); bk.position.set(0, 0.88, -0.24); bk.rotation.x = -0.12; box(0.3, 0.14, 0.08, 0xe8e4dc, 1.05, g).position.set(0, 1.3, -0.28); PSEATS.push(g); }
const PWIN = []; for (let i = 0; i < 7; i++) for (const s of [-1, 1]) { const w = boardMesh(plane2, 0.28, 0.4, 112, 160, (c, W, H) => { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#05081a'); g.addColorStop(1, '#1a2a5a'); c.fillStyle = g; rr(c, 0, 0, W, H, 40); c.fill(); for (let k = 0; k < 8; k++) { c.fillStyle = '#fff'; c.fillRect(rnd(i * 9 + k) * W, rnd(k + i) * H * 0.6, 2, 2); } }); w.position.set(s * 1.86, 1.25, -5.1 + i * 1.0); w.rotation.y = -s * Math.PI / 2; w.material.color.setScalar(0.9); PWIN.push(w); }
PSEATS.forEach(g => { if (g.position.x < 0 && g.position.z > -1.6) g.visible = false; });
const PAX = LOOK.pro(); plane2.add(PAX.g); const PSIGN = mkSign(plane2);
const OTHERS = [LOOK.crowd(7), LOOK.crowd(4), LOOK.crowd(9)]; OTHERS.forEach(b => plane2.add(b.g));
const READL = new THREE.PointLight(0xffe0b0, 0, 3, 1.5); plane2.add(READL); const READS = shaft(plane2, 0.7, 1.1, 0xfff0c8, 0.12);
const FLIGHT = boardMesh(plane2, 1, 0.42, 720, 300, () => {}); FLIGHT.visible = false;
const CLOUDS = boardMesh(plane2, 0.27, 0.39, 112, 160, () => {});

// =====================================================================
// PRESS: the boss bows to the cameras (28 Feb 2014)
// =====================================================================
const press = mkSet('press');
mkFloor(press, 24, 20, 0x4a4a5a, 'tile', 2); mkWall(press, 24, 7, 0, 3.5, -3.2, 0, 0x2a3a6a);
{ const tbl = box(4.2, 0.08, 0.9, 0xf2f0ea, 1.03, press); tbl.position.set(0, 0.76, -1.2); const cloth = box(4.2, 0.72, 0.04, 0xf2f0ea, 1.03, press); cloth.position.set(0, 0.38, -0.76);
  for (const x of [-1.3, 0, 1.3]) { const mic = cyl(0.012, 0.012, 0.32, 0x2a2a30, press, 6); mic.position.set(x + 0.15, 0.95, -1.0); mic.rotation.x = 0.5; ball(0.03, 0x15151a, press).position.set(x + 0.15, 1.08, -0.92); cyl(0.03, 0.03, 0.2, 0xd8ecff, press, 10).position.set(x - 0.3, 0.9, -1.1); } }
for (let i = 0; i < 7; i++) { const st = box(0.12, 7, 0.1, 0x223260, 1.02, press); st.position.set(-9 + i * 3, 3.5, -3.12); }
for (let i = 0; i < 5; i++) { const pn = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 2.6), glowMat(0x3a5aa8, 0.9)); pn.position.set(-4 + i * 2, 3.0, -3.1); press.add(pn); }
const PSTRIP = new THREE.Mesh(new THREE.BoxGeometry(12, 0.05, 0.05), glowMat(0xffffff, 1.4)); PSTRIP.position.set(0, 4.6, -3.05); press.add(PSTRIP);
const BOSSP = LOOK.bossSuit(); press.add(BOSSP.g); const LAWY = [LOOK.worker(2), LOOK.worker(4)]; LAWY.forEach(b => press.add(b.g)); mkChair(press, -1.3, -1.7, 0, 0x2a2a30); mkChair(press, 1.3, -1.7, 0, 0x2a2a30);
const REPS = [...Array(12).keys()].map(i => { const b = LOOK.press(i + 3); press.add(b.g); b.cam = proCam(b, 1, 1.8); b.x = (i % 6 - 2.5) * 0.95 + (Math.floor(i / 6) ? 0.45 : 0); b.z = 2.0 + Math.floor(i / 6) * 1.1; return b; });
const FLASH = mkFlashes(press, REPS.map(b => [b.x, 1.75, b.z - 0.25]));
const PRSL = new THREE.PointLight(0xffffff, 0, 12, 1.2); PRSL.position.set(0, 3.2, 1.5); press.add(PRSL);
const LOSS = boardMesh(press, 1, 0.75, 720, 540, () => {}); LOSS.visible = false;

// =====================================================================
// ROOM: today — would you leave your money on an exchange?
// =====================================================================
const room = mkSet('room');
mkFloor(room, 9, 8, 0x5a4a6a, 'board', 2.2); mkWall(room, 9, 4, 0, 2, -2.2, 0, 0x2a2a5a); mkWall(room, 8, 4, -3.2, 2, 0.8, Math.PI / 2, 0x33306a);
const RWIN = boardMesh(room, 2.0, 1.4, 400, 280, (c, W, H) => { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#0a0a30'); g.addColorStop(1, '#4a2a6a'); c.fillStyle = g; c.fillRect(0, 0, W, H); for (let i = 0; i < 14; i++) { const x = i * 30, h = 40 + rnd(i + 70) * 140; c.fillStyle = '#121430'; c.fillRect(x, H - h, 28, h); for (let k = 0; k < h / 14; k++) if (rnd(i * 7 + k) < 0.45) { c.fillStyle = '#ffd890'; c.fillRect(x + 6 + 10 * (k % 2), H - h + 5 + k * 12, 5, 5); } } }); RWIN.position.set(1.4, 2.1, -2.18);
{ const bed = box(2.0, 0.42, 1.4, 0x2a3a6a, 1.03, room); bed.position.set(-0.4, 0.21, -0.9); const bl = box(1.9, 0.12, 1.42, 0x6a3ad8, 1.03, room); bl.position.set(-0.35, 0.47, -0.9); box(0.5, 0.14, 0.9, 0xf2f0ea, 1.05, room).position.set(-1.2, 0.58, -0.9); }
const LED = new THREE.Mesh(new THREE.BoxGeometry(8.5, 0.04, 0.04), glowMat(0x8a4aff, 2)); LED.position.set(0, 3.85, -2.15); room.add(LED);
const RLAMP = new THREE.PointLight(0xa070ff, 0, 7, 1.3); RLAMP.position.set(0.5, 3.2, -1.2); room.add(RLAMP);
const YOU = LOOK.you(); room.add(YOU.g); const YPH = phoneIn(YOU, 1, 0xffffff);
const YSCR = boardMesh(room, 1, 1, 300, 620, () => {}); YSCR.visible = false;
const BYES = boardMesh(room, 0.5, 0.26, 300, 156, (c, W, H) => { pill(c, 8, 8, W - 16, H - 16, '#1a7a2a', '#07070c', 8); TXT(c, 'YES', W / 2, H / 2 + 3, 86, '#ffffff'); }), BNO = boardMesh(room, 0.5, 0.26, 300, 156, (c, W, H) => { pill(c, 8, 8, W - 16, H - 16, '#8a1420', '#07070c', 8); TXT(c, 'NO', W / 2, H / 2 + 3, 86, '#ffffff'); });

// camera-pinned HUD cards (live in the scene; shown per shot)
const HUDC = new THREE.Group(); scene.add(HUDC);
const HUD = boardMesh(HUDC, 1, 0.5, 800, 400, () => {}); HUD.visible = false;
const STAMP = boardMesh(HUDC, 1, 0.4, 700, 280, () => {}); STAMP.visible = false;

[HUD, STAMP, BOSSMON, PCARD, FLIGHT, YSCR].forEach(m => { m.material.depthTest = false; m.material.depthWrite = false; m.renderOrder = 30; });
