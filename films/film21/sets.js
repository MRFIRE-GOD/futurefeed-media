// =====================================================================
// film21 — "The world spent $300 billion to fight two zeros" (Y2K, 1960s → 1 Jan 2000 → 2038)
// =====================================================================
const LIME = '#C6FF3D', REDC = '#ff3b50', GRN = '#5aff7a', AMB = '#ffb02e', CYAN = '#3de8ff', GOLD = '#ffc83a', VIO = '#b07aff';
const glowMat = (c, k = 2.2) => { const m = new THREE.MeshBasicMaterial({ color: c, toneMapped: false }); m.color.multiplyScalar(k); return m; };
function boardMesh(parent, w, h, W, H, draw) { const T = canvasTex(W, H); draw(T.x, W, H); T.t.needsUpdate = true; const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: T.t, toneMapped: false, transparent: true })); parent.add(m); m.T = T; m.k = ''; m.redraw = (key, fn) => { if (m.k === key) return; m.k = key; T.x.clearRect(0, 0, W, H); fn(T.x, W, H); T.t.needsUpdate = true; }; return m; }
// a painted (toon-lit, not glowing) card: posters, newspapers, receipts, magazines
function paperMesh(parent, w, h, W, H, draw) { const T = canvasTex(W, H); draw(T.x, W, H); T.t.needsUpdate = true; const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), toon(0xffffff, { map: T.t })); parent.add(m); m.T = T; m.k = ''; m.redraw = (key, fn) => { if (m.k === key) return; m.k = key; T.x.clearRect(0, 0, W, H); fn(T.x, W, H); T.t.needsUpdate = true; };
  const back = new THREE.Mesh(new THREE.PlaneGeometry(w, h), toon(0xe8e2d4)); back.rotation.y = Math.PI; back.position.z = -0.002; m.add(back); return m; }
const pill = (c, x, y, w, h, fill, stroke, lw = 10) => { rr(c, x, y, w, h, Math.min(h / 2, 40)); if (fill) { c.fillStyle = fill; c.fill(); } if (stroke) { c.strokeStyle = stroke; c.lineWidth = lw; c.stroke(); } };
const TXT = (c, s, x, y, size, col, al = 'center', font = 'Space Grotesk', wt = 700) => { c.font = `${wt} ${size}px ${font}, sans-serif`; c.textAlign = al; c.textBaseline = 'middle'; c.lineWidth = Math.max(6, size * 0.12); c.strokeStyle = '#07070c'; c.strokeText(s, x, y); c.fillStyle = col; c.fillText(s, x, y); };
const TXN = (c, s, x, y, size, col, al = 'center', wt = 700) => { c.font = `${wt} ${size}px Space Grotesk, sans-serif`; c.textAlign = al; c.textBaseline = 'middle'; c.fillStyle = col; c.fillText(s, x, y); };
const MONO = (c, s, x, y, size, col, al = 'left') => { c.font = `500 ${size}px "JetBrains Mono", monospace`; c.textAlign = al; c.textBaseline = 'middle'; c.fillStyle = col; c.fillText(s, x, y); };
function fitS(c, s, size, maxW) { c.font = `700 ${size}px Space Grotesk, sans-serif`; while (size > 20 && c.measureText(s).width > maxW) { size -= 4; c.font = `700 ${size}px Space Grotesk, sans-serif`; } return size; }
const cyl = (r0, r1, h, c, parent, seg = 20) => inked(new THREE.CylinderGeometry(r0, r1, h, seg), toon(c), 1.04, parent);
const ball = (r, c, parent) => inked(new THREE.SphereGeometry(r, 20, 14), toon(c), 1.05, parent);
const lamp = (r, c, k, parent) => { const m = new THREE.Mesh(new THREE.SphereGeometry(r, 16, 12), glowMat(c, k)); parent.add(m); return m; };
const strip = (w, parent, k = 1.4, c = 0xfff4e0) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, 0.05, 0.22), glowMat(c, k)); parent.add(m); return m; };
// a window texture for city towers (lit/unlit cells)
function towerTex(seed, cols = 10, rows = 30, lit = 0.5) { const T = canvasTex(256, 768), c = T.x; c.fillStyle = '#1a1f30'; c.fillRect(0, 0, 256, 768); const cw = 256 / cols, ch = 768 / rows;
  for (let i = 0; i < cols; i++) for (let j = 0; j < rows; j++) { const on = rnd(i * 31 + j * 7 + seed) < lit; c.fillStyle = on ? (rnd(i + j * 3 + seed) < 0.8 ? '#ffd890' : '#bfe4ff') : '#2a3248'; c.fillRect(i * cw + cw * 0.18, j * ch + ch * 0.2, cw * 0.64, ch * 0.6); } T.t.needsUpdate = true; return T; }
function tower(parent, w, h, d, x, z, col, seed, lit = 0.5) { const g = new THREE.Group(); parent.add(g); g.position.set(x, 0, z); const b = box(w, h, d, col, 1.01, g); b.position.y = h / 2;
  const T = towerTex(seed, Math.round(w * 1.2), Math.round(h * 1.1), lit); const m = new THREE.Mesh(new THREE.PlaneGeometry(w * 0.9, h * 0.94), new THREE.MeshBasicMaterial({ map: T.t, toneMapped: false })); m.position.set(0, h * 0.5, d / 2 + 0.02); m.material.color.setScalar(1.25); g.add(m); g.win = m; return g; }
const partyHat = (b, col, dot = 0xffffff) => { const h = new THREE.Group(); b.skull.add(h); h.position.set(0.03, 0.3, 0.0); h.rotation.z = -0.22; const cone = inked(new THREE.ConeGeometry(0.1, 0.26, 18), toon(col), 1.06, h); cone.position.y = 0.1; const pm = ball(0.035, dot, h); pm.position.y = 0.24; return h; };
const mug = (b, side = 1, col = 0xf2f0ea) => { const m = cyl(0.04, 0.035, 0.1, col, null, 12); b.hands[side].add(m); m.position.set(0, -0.07, 0.05); return m; };

// ---------- people (generic cartoon people, no likeness) ----------
const LOOK = {
  kid99: () => bean(0x2a6ad8, { skin: 0xf2c9a4, hair: 0x5a3a1e, hairStyle: 'spiky', outfit: 'hoodie', accent: 0xffd24a, pants: 0x3a4a7a, shoe: 0xf2f0ea, iris: 0x3a5a7a, id: 701, build: 0.96 }),
  p60: () => bean(0xf6f6f0, { skin: 0xf0c8a8, hair: 0x2a1e18, hairStyle: 'short', outfit: 'shirt', accent: 0x2a3a7a, pants: 0x4a4a54, shoe: 0x24222c, glasses: 0x1b1b22, iris: 0x4a3a2a, id: 703, build: 1.0, tall: 1.0 }),
  warner: () => bean(0x6a5a48, { skin: 0xe8c0a0, hair: 0x8a8a90, hairStyle: 'swoop', outfit: 'suit', accent: 0xc8452a, pants: 0x5a4a3a, shoe: 0x2a2220, glasses: 0x3a2a1a, iris: 0x4a6a8a, id: 705, build: 1.04, tall: 1.02 }),
  col60: i => bean([0xf6f6f0, 0xd8e4f4, 0x8a8f9c][i % 3], { id: 710 + i * 3, outfit: ['shirt', 'suit', 'shirt'][i % 3], pants: [0x3a3f4e, 0x4a4a54, 0x5a4a3a][i % 3], shoe: 0x24222c, hairStyle: ['short', 'swoop', 'bald'][i % 3], glasses: i === 1 ? 0x1a1a22 : undefined, accent: [0x2a3a7a, 0x8a2a2a, 0x2a5a3a][i % 3] }),
  boss99: () => bean(0xf2f0ea, { skin: 0xd8a47a, hair: 0x2a1e18, hairStyle: 'short', outfit: 'shirt', accent: 0xc8302a, pants: 0x2f3b5c, shoe: 0x24222c, iris: 0x3a2a1a, id: 721, build: 1.1, tall: 1.0 }),
  dev: () => bean(0x8a2a3a, { skin: 0xc8946a, hair: 0x15121a, hairStyle: 'curly', outfit: 'stripes', accent: 0x2a2a3a, pants: 0x3a4a6a, shoe: 0xf2f0ea, glasses: 0x1b1b22, iris: 0x3a2a1a, id: 723, build: 0.98 }),
  coder: i => bean([0x3a6a8a, 0xd8d0c0, 0x5a8a4a, 0x2a2f3c, 0xc8a050, 0x6a4a8a][i % 6], { id: 730 + i * 5, outfit: ['sweater', 'shirt', 'tee', 'shirt', 'sweater', 'tee'][i % 6], pants: [0x3a3f4e, 0x4a4a54, 0x2f3b5c][i % 3], shoe: 0x24222c, glasses: i % 3 === 1 ? 0x1a1a22 : undefined }),
  dad: () => bean(0x3a7a5a, { skin: 0xf2cfae, hair: 0x7a5a3a, hairStyle: 'short', outfit: 'sweater', accent: 0xf2f0ea, pants: 0x5a4a3a, shoe: 0x3a2a20, beard: true, iris: 0x4a6a8a, id: 741, build: 1.12, tall: 1.03 }),
  clerk: () => bean(0x1a5ad8, { skin: 0xe8b890, hair: 0xc8442a, hairStyle: 'bob', outfit: 'tee', accent: 0xffd24a, pants: 0x2a2f3a, shoe: 0xf2f0ea, iris: 0x3a6a4a, id: 743, build: 0.94 }),
  renter: () => bean(0x8a5a2a, { skin: 0xf0c8a8, hair: 0x3a2a1e, hairStyle: 'swoop', outfit: 'coat', accent: 0xe8d8b0, pants: 0x3a3a44, shoe: 0x24222c, iris: 0x4a3a2a, id: 745, build: 1.05, tall: 1.0 }),
  op: () => bean(0x3a4a3a, { skin: 0xb8865e, hair: 0x15121a, hairStyle: 'short', outfit: 'shirt', accent: 0x2a3a2a, pants: 0x3a4a3a, shoe: 0x18181c, iris: 0x3a2a1a, id: 747, build: 1.02 }),
  you: () => bean(0x6a3ad8, { skin: 0xe8b48a, hair: 0x15121a, hairStyle: 'bun', outfit: 'hoodie', accent: 0xC6FF3D, pants: 0x2a2f3a, shoe: 0xf2f0ea, iris: 0x3a2a1a, lash: true, id: 749, build: 0.94, tall: 0.98 }),
  crowd: i => bean([0xf6f6f0, 0x3a6ad8, 0xd86a8a, 0x2aa05a, 0xe8c050, 0x8a8f9c, 0xc8452a, 0x5a4a8a, 0x2a8a8a, 0xf2a03a][i % 10], { id: 760 + i * 3, outfit: ['coat', 'hoodie', 'sweater', 'coat', 'tee', 'coat', 'hoodie', 'sweater', 'coat', 'hoodie'][i % 10] }),
};

// =====================================================================
// SQUARE: New Year's Eve 1999, a giant countdown tower in a city square
// =====================================================================
const square = mkSet('square');
mkFloor(square, 70, 70, 0x2a2a3a, 'tile', 3.0);
const SKY1 = mkSkyline(square, { n: 70, x: [-45, 45], z: [-85, -32], h: [14, 48], seed: 21 });
const SKY2 = mkSkyline(square, { n: 46, x: [-40, 40], z: [16, 60], h: [12, 40], seed: 22 });
const SIDE = []; for (let i = 0; i < 6; i++) for (const s of [-1, 1]) SIDE.push(tower(square, 5 + rnd(i + s) * 3, 18 + rnd(i * 3 + s) * 22, 6, s * (11 + rnd(i * 7 + s) * 2), -4 - i * 7, [0x2a3048, 0x323a56, 0x262c40][i % 3], i * 9 + (s > 0 ? 3 : 0), 0.55));
// the countdown tower
const CT = new THREE.Group(); square.add(CT); CT.position.set(0, 0, -18);
box(6.2, 20, 5, 0x22283c, 1.01, CT).position.y = 10;
const CTW = new THREE.Mesh(new THREE.PlaneGeometry(5.6, 8), new THREE.MeshBasicMaterial({ map: towerTex(77, 7, 10, 0.6).t, toneMapped: false })); CTW.position.set(0, 16.6, 2.52); CTW.scale.y = 0.6; CTW.material.color.setScalar(1.1); CT.add(CTW);
box(5.9, 5.4, 0.3, 0x0a0a10, 1.01, CT).position.set(0, 9.6, 2.6);
const CDOWN = boardMesh(CT, 5.4, 3.3, 900, 550, () => {}); CDOWN.position.set(0, 10.6, 2.78);          // the big countdown number
const CDATE = mkFlap(CT, 5.4, 1.5, 8, { W: 1024, bright: 1.2 }); CDATE.position.set(0, 7.85, 2.78);   // the date board: 31.12.99
const MAST = cyl(0.12, 0.12, 7, 0x8a909c, CT, 10); MAST.position.set(0, 23.5, 0);
const BALL = new THREE.Group(); CT.add(BALL); { const core = new THREE.Mesh(new THREE.IcosahedronGeometry(1.1, 2), glowMat(0xe8f4ff, 1.8)); BALL.add(core); const facets = new THREE.Mesh(new THREE.IcosahedronGeometry(1.14, 1), new THREE.MeshBasicMaterial({ color: 0x8ab8ff, wireframe: true, toneMapped: false })); BALL.add(facets); BALL.core = core; }
const BALLL = new THREE.PointLight(0xd8e8ff, 0, 30, 1.2); BALL.add(BALLL);
const CTL = new THREE.PointLight(0xffe0b0, 0, 40, 1.0); CTL.position.set(0, 9.5, -12); square.add(CTL);
// the crowd
const CROWD = []; for (let r = 0; r < 4; r++) for (let k = 0; k < 6; k++) { const i = r * 6 + k; if (i === 8) continue; const b = LOOK.crowd(i); square.add(b.g); b.x = (k - 2.5) * 1.05 + (r % 2 ? 0.45 : 0) + (rnd(i) - 0.5) * 0.3; b.z = -2.2 - r * 1.15 + (rnd(i + 4) - 0.5) * 0.3; if (rnd(i + 9) < 0.55) partyHat(b, [0xff4a7a, 0xffd24a, 0x4ae8ff, 0xC6FF3D][i % 4]); CROWD.push(b); }
const KID = LOOK.kid99(); square.add(KID.g); partyHat(KID, 0xC6FF3D, 0xff4a7a);
const FW = mkFireworks(square, 12000);
const CONF = mkConfetti(square, 420, [-5, 0, -7, 5, 9, 1]);
const SQL = [0, 1, 2].map(i => { const L = new THREE.PointLight([0xff4a7a, 0x4ae8ff, 0xffd24a][i], 0, 16, 1.3); L.position.set(-4 + i * 4, 4, -1); square.add(L); return L; });
for (let i = 0; i < 8; i++) { const pole = cyl(0.06, 0.06, 4.2, 0x2a2a34, square, 8); pole.position.set((i % 2 ? 1 : -1) * 6.5, 2.1, 2 - Math.floor(i / 2) * 5); const hd = lamp(0.18, 0xffe2a8, 2.2, square); hd.position.set(pole.position.x, 4.25, pole.position.z); }

// =====================================================================
// LAB: a 1960s computer room (tape drives, blinking panels, a keypunch) + OFFICE71 (x = 30)
// =====================================================================
const lab = mkSet('lab');
mkFloor(lab, 18, 14, 0xd8d2c0, 'tile', 1.2); mkWall(lab, 18, 4.2, 0, 2.1, -4, 0, 0x4a7a86); mkWall(lab, 14, 4.2, -7, 2.1, 1, Math.PI / 2, 0x3e6a76); mkWall(lab, 14, 4.2, 7, 2.1, 1, -Math.PI / 2, 0x3e6a76);
for (let i = 0; i < 3; i++) strip(12, lab, 1.3).position.set(0, 4.1, -2.6 + i * 2.2);
const REELS = [], PANELS = [];
const PANLT = canvasTex(256, 256);
for (let i = 0; i < 6; i++) { const g = new THREE.Group(); lab.add(g); g.position.set(-4.2 + i * 1.25, 0, -3.45); box(1.05, 1.95, 0.75, 0xd8d4c4, 1.02, g).position.y = 0.975;
  if (i === 2 || i === 4) { box(0.9, 0.9, 0.03, 0x1a1a22, 1.02, g).position.set(0, 1.25, 0.38); const pm = new THREE.Mesh(new THREE.PlaneGeometry(0.84, 0.84), new THREE.MeshBasicMaterial({ map: PANLT.t, toneMapped: false })); pm.position.set(0, 1.25, 0.4); g.add(pm); PANELS.push(pm); continue; }
  box(0.9, 1.05, 0.03, 0x2a3a44, 1.02, g).position.set(0, 1.35, 0.38); const gl = new THREE.Mesh(new THREE.PlaneGeometry(0.86, 1.0), new THREE.MeshBasicMaterial({ color: 0x8ac8e8, transparent: true, opacity: 0.12, toneMapped: false })); gl.position.set(0, 1.35, 0.42); g.add(gl);
  for (const y of [1.62, 1.1]) { const r = new THREE.Group(); g.add(r); r.position.set(0, y, 0.41); const disc = cyl(0.21, 0.21, 0.03, 0x2a2a30, r, 28); disc.rotation.x = Math.PI / 2; const hub = cyl(0.06, 0.06, 0.04, 0xd8d8e0, r, 12); hub.rotation.x = Math.PI / 2; hub.position.z = 0.01; for (let k = 0; k < 3; k++) { const sp = box(0.05, 0.16, 0.01, 0xb8b8c0, 1.05, r); sp.rotation.z = k * 2.094; sp.position.z = 0.02; } REELS.push(r); }
  box(0.9, 0.22, 0.03, 0xb8b0a0, 1.02, g).position.set(0, 0.55, 0.38); }
// printer-console + keypunch desk (front left) and the programmer
const DESK60 = new THREE.Group(); lab.add(DESK60); DESK60.position.set(-0.9, 0, 0.3);
box(1.6, 0.06, 0.8, 0x8a6a4a, 1.03, DESK60).position.set(0, 0.74, 0); for (const [x, z] of [[-0.75, -0.35], [0.75, -0.35], [-0.75, 0.35], [0.75, 0.35]]) box(0.05, 0.74, 0.05, 0x5a4a3a, 1.06, DESK60).position.set(x, 0.37, z);
const KPUNCH = new THREE.Group(); DESK60.add(KPUNCH); KPUNCH.position.set(0.25, 0.77, 0.12); box(0.7, 0.2, 0.45, 0xd8d4c4, 1.04, KPUNCH).position.y = 0.1; box(0.6, 0.05, 0.22, 0x5a5a64, 1.05, KPUNCH).position.set(0, 0.21, 0.08);
const CSTACK = new THREE.Group(); DESK60.add(CSTACK); for (let i = 0; i < 14; i++) { const cd = box(0.19, 0.004, 0.085, i % 2 ? 0xe8dcb0 : 0xf0e4b8, 1.0, CSTACK); cd.position.set(-0.5 + (rnd(i) - 0.5) * 0.01, 0.775 + i * 0.005, 0.1); }
const P60 = LOOK.p60(); lab.add(P60.g); mkChair(DESK60, 0.15, -0.6, 0, 0x2a4a5a);
const CARD = paperMesh(lab, 0.75, 0.33, 900, 400, () => {}); CARD.visible = false;   // the punch card insert (drawn per frame)
const COLS60 = [LOOK.col60(0), LOOK.col60(1)]; COLS60.forEach(b => lab.add(b.g));
const LABPRICE = boardMesh(lab, 1.7, 0.7, 680, 280, (c, W, H) => { pill(c, 8, 8, W - 16, H - 16, '#14141a', '#ffc83a', 10); TXN(c, 'CORE MEMORY', W / 2, H * 0.32, 64, '#ffffff'); TXN(c, 'EVERY DIGIT COSTS $$$', W / 2, H * 0.68, 46, GOLD); }); LABPRICE.position.set(1.2, 2.95, -3.95);
const LABL = new THREE.PointLight(0xffe8c8, 0, 6, 1.4); LABL.position.set(-0.8, 2.2, 1.4); lab.add(LABL);
// 1971: a wood-panelled office (x = 30): the warning in a magazine
const O71 = new THREE.Group(); lab.add(O71); O71.position.set(30, 0, 0);
mkFloor(O71, 14, 12, 0x6a5040, 'board', 1.6); mkWall(O71, 14, 4, 0, 2, -3.5, 0, 0x8a6440); mkWall(O71, 12, 4, -6, 2, 1, Math.PI / 2, 0x7a5636);
for (let i = 0; i < 9; i++) box(0.04, 4, 0.04, 0x5a3e26, 1.0, O71).position.set(-6 + i * 1.5, 2, -3.46);
strip(6, O71, 1.2, 0xfff0d0).position.set(0, 3.9, -1);
const WIN71 = boardMesh(O71, 2.2, 1.5, 440, 300, (c, W, H) => { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#7ab4e8'); g.addColorStop(1, '#e8d8b0'); c.fillStyle = g; c.fillRect(0, 0, W, H); for (let i = 0; i < 10; i++) { const x = i * 46, h = 60 + rnd(i + 3) * 130; c.fillStyle = '#5a6a8a'; c.fillRect(x, H - h, 40, h); } c.fillStyle = '#3a2a1a'; c.fillRect(0, H / 2 - 4, W, 8); c.fillRect(W / 2 - 4, 0, 8, H); }); WIN71.position.set(2.6, 2.2, -3.44);
const WARN = LOOK.warner(); O71.add(WARN.g);
const MAG = paperMesh(O71, 0.34, 0.46, 340, 460, (c, W, H) => { c.fillStyle = '#f2ead8'; c.fillRect(0, 0, W, H); c.fillStyle = '#c8302a'; c.fillRect(0, 0, W, 70); TXN(c, 'COMPUTER JOURNAL', W / 2, 36, 30, '#ffffff'); TXN(c, '1971', W - 46, 100, 26, '#3a3a44');
  TXN(c, "WHAT'S", W / 2, 180, 68, '#14141a'); TXN(c, 'THE', W / 2, 250, 68, '#14141a'); TXN(c, 'DATE?', W / 2, 320, 76, '#c8302a'); c.fillStyle = '#c8c0b0'; for (let i = 0; i < 4; i++) c.fillRect(40, 380 + i * 18, W - 80, 8); });
WARN.hands[1].add(MAG); MAG.position.set(-0.08, -0.11, 0.12); MAG.rotation.set(-0.25, Math.PI - 0.2, Math.PI);
const COL71 = [LOOK.col60(1), LOOK.col60(2), LOOK.col60(0)]; COL71.forEach(b => O71.add(b.g)); const M71 = [mug(COL71[0]), mug(COL71[1])];
const O71L = new THREE.PointLight(0xffd8a8, 0, 7, 1.3); O71L.position.set(0.5, 2.6, 1.5); O71.add(O71L);

// =====================================================================
// VOID: inside the computer — a split-flap date, the machine that reads it, the dioramas of everything that runs on dates
// =====================================================================
const voidS = mkSet('void');
const GRIDT = canvasTex(512, 512); { const c = GRIDT.x; c.fillStyle = '#070a18'; c.fillRect(0, 0, 512, 512); c.strokeStyle = 'rgba(90,140,255,0.55)'; c.lineWidth = 3; for (let i = 0; i <= 8; i++) { c.beginPath(); c.moveTo(i * 64, 0); c.lineTo(i * 64, 512); c.stroke(); c.beginPath(); c.moveTo(0, i * 64); c.lineTo(512, i * 64); c.stroke(); } GRIDT.t.wrapS = GRIDT.t.wrapT = THREE.RepeatWrapping; GRIDT.t.repeat.set(16, 16); GRIDT.t.needsUpdate = true; }
const VFLOOR = new THREE.Mesh(new THREE.PlaneGeometry(80, 80), new THREE.MeshBasicMaterial({ map: GRIDT.t, toneMapped: false })); VFLOOR.rotation.x = -Math.PI / 2; voidS.add(VFLOOR); VFLOOR.material.color.setScalar(0.9);
const VBACK = new THREE.Mesh(new THREE.SphereGeometry(60, 32, 16), new THREE.MeshBasicMaterial({ color: 0x0a0e24, side: THREE.BackSide, toneMapped: false })); voidS.add(VBACK);
const VBITS = new THREE.Group(); voidS.add(VBITS); for (let i = 0; i < 70; i++) { const m = boardMesh(VBITS, 0.5, 0.5, 64, 64, (c, W, H) => { c.font = '500 52px JetBrains Mono, monospace'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = '#4a7aff'; c.fillText(rnd(i) < 0.5 ? '0' : '1', 32, 34); }); m.position.set((rnd(i) - 0.5) * 30, 1 + rnd(i + 3) * 12, -8 - rnd(i + 5) * 22); m.material.opacity = 0.5; m.material.depthWrite = false; }
// the date: a huge split-flap board on a stand
const VDATE = mkFlap(voidS, 3.0, 1.1, 4, { W: 1024, bright: 1.25 }); VDATE.position.set(0, 2.4, -2);
box(3.2, 1.3, 0.2, 0x14141c, 1.02, voidS).position.set(0, 2.4, -2.13); box(0.25, 1.5, 0.25, 0x2a2a34, 1.04, voidS).position.set(0, 0.75, -2.15);
const VTAG = boardMesh(voidS, 2.2, 0.7, 660, 210, () => {}); VTAG.visible = false; VTAG.material.depthTest = false; VTAG.renderOrder = 25;
// the machine that reads the date: a big friendly 1980s terminal with a face on its screen
const READER = mkTerminal(voidS, 0xd8d0bc, 0.9, 0.68, false); READER.position.set(1.35, 0.6, -0.6); READER.rotation.y = -0.45; READER.scale.setScalar(1.0);
{ const st = box(0.9, 0.6, 0.8, 0x2a2a34, 1.03, voidS); st.position.set(1.35, 0.3, -0.9); st.rotation.y = -0.45; }
const VREDL = new THREE.PointLight(0xff3040, 0, 20, 1.1); VREDL.position.set(0, 4, 1); voidS.add(VREDL);
const VL = new THREE.PointLight(0x7aa0ff, 0, 18, 1.2); VL.position.set(-2, 5, 3); voidS.add(VL);
// dioramas (x = 20..40): bank, power, air traffic, hospital — each on a floating slab
const DIO = new THREE.Group(); voidS.add(DIO); DIO.position.set(30, 0, 0);
const slab = (x, z, w = 2.6) => { const s = box(w, 0.25, w, 0x1e2440, 1.02, DIO); s.position.set(x, 0.6, z); return s; };
const DTAGS = [];
const dtag = (x, y, z) => { const m = boardMesh(DIO, 1.3, 0.5, 390, 150, (c, W, H) => { pill(c, 8, 8, W - 16, H - 16, 'rgba(30,4,8,0.92)', REDC, 9); TXT(c, 'YEAR: 1900', W / 2, H / 2 + 3, 70, '#ff5a6a'); }); m.position.set(x, y, z); m.visible = false; DTAGS.push(m); return m; };
// bank
slab(-4.5, 0); { const B = new THREE.Group(); DIO.add(B); B.position.set(-4.5, 0.72, 0); box(2.0, 0.2, 1.4, 0xe8e2d4, 1.03, B).position.y = 0.1; for (let i = 0; i < 4; i++) cyl(0.09, 0.09, 1.0, 0xf2eee4, B, 12).position.set(-0.75 + i * 0.5, 0.7, 0.5); box(2.1, 0.18, 1.5, 0xe8e2d4, 1.03, B).position.y = 1.29; const roof = inked(new THREE.ConeGeometry(1.3, 0.5, 4), toon(0xd8d0c0), 1.03, B); roof.position.y = 1.62; roof.rotation.y = Math.PI / 4; roof.scale.z = 0.62; box(1.7, 0.9, 1.1, 0xc8c0b0, 1.02, B).position.set(0, 0.7, -0.05);
  const sg = boardMesh(B, 1.0, 0.24, 400, 96, (c, W, H) => { TXN(c, 'BANK', W / 2, H / 2 + 4, 80, '#2a2a34'); }); sg.position.set(0, 1.29, 0.76); }
const ATM = boardMesh(DIO, 1.0, 0.62, 500, 310, () => {}); ATM.position.set(-4.5, 1.55, 1.05);
dtag(-4.5, 2.9, 0.4);
// power: a pylon + a house with a light bulb
slab(-1.5, -0.6); const PYL = mkPylon(DIO, 2.6); PYL.position.set(-2.0, 0.72, -0.9); { const hs = box(0.8, 0.6, 0.7, 0xe8c890, 1.03, DIO); hs.position.set(-0.9, 1.02, -0.2); const rf = inked(new THREE.ConeGeometry(0.62, 0.42, 4), toon(0xc8452a), 1.04, DIO); rf.position.set(-0.9, 1.53, -0.2); rf.rotation.y = Math.PI / 4; }
const HWIN = new THREE.Mesh(new THREE.PlaneGeometry(0.22, 0.2), glowMat(0xffd890, 1.8)); HWIN.position.set(-0.9, 1.05, 0.155); DIO.add(HWIN);
dtag(-1.5, 2.9, -0.4);
// air traffic: a control tower + a little plane circling
slab(1.5, 0.3); { const tw = cyl(0.2, 0.28, 1.6, 0xd8d8e0, DIO, 14); tw.position.set(1.4, 1.52, 0.3); const cab = cyl(0.42, 0.32, 0.36, 0x3a5a7a, DIO, 14); cab.position.set(1.4, 2.5, 0.3); const ct = cyl(0.46, 0.46, 0.06, 0xd8d8e0, DIO, 14); ct.position.set(1.4, 2.71, 0.3); }
const PLANE = new THREE.Group(); DIO.add(PLANE); { box(0.7, 0.12, 0.13, 0xf2f2f6, 1.06, PLANE); box(0.14, 0.03, 0.8, 0xf2f2f6, 1.08, PLANE).position.x = 0.05; box(0.1, 0.18, 0.03, 0xc8302a, 1.08, PLANE).position.set(-0.32, 0.1, 0); box(0.08, 0.02, 0.3, 0xf2f2f6, 1.08, PLANE).position.set(-0.32, 0.02, 0); }
const PLAMP = lamp(0.03, 0xff3020, 2.5, PLANE); PLAMP.position.set(0, -0.07, 0);
dtag(1.3, 2.95, 0.6);
// hospital: white block with an 'H' sign
slab(4.5, -0.3); { const hb = box(1.9, 1.3, 1.2, 0xf2f2f2, 1.03, DIO); hb.position.set(4.5, 1.37, -0.3); for (let r = 0; r < 2; r++) for (let k = 0; k < 4; k++) { const w = new THREE.Mesh(new THREE.PlaneGeometry(0.26, 0.2), glowMat(0xbfe4ff, 1.2)); w.position.set(3.9 + k * 0.4, 1.2 + r * 0.42, 0.305); DIO.add(w); } const hs = boardMesh(DIO, 0.44, 0.44, 200, 200, (c, W, H) => { pill(c, 8, 8, W - 16, H - 16, '#1a5ad8', '#ffffff', 10); TXN(c, 'H', W / 2, H / 2 + 6, 140, '#ffffff'); }); hs.position.set(4.5, 2.25, 0.32); }
dtag(4.5, 3.0, 0.0);
// act 3: the seconds counter (x = -30) in violet
const CNT = new THREE.Group(); voidS.add(CNT); CNT.position.set(-30, 0, 0);
const CNTB = boardMesh(CNT, 3.4, 2.0, 1020, 600, () => {}); CNTB.position.set(0, 2.9, -2.6);
box(3.6, 2.2, 0.2, 0x14101e, 1.02, CNT).position.set(0, 2.9, -2.75);
const CYEAR = mkFlap(CNT, 2.4, 0.9, 4, { W: 1024, bright: 1.25 }); CYEAR.position.set(0, 1.0, -1.3); box(2.6, 1.05, 0.2, 0x14101e, 1.02, CNT).position.set(0, 1.0, -1.42);
const CSH = mkShards(CNT, 34, [0x8a5aff, 0xff4a7a, 0xd8d0f8], 0.13, { y0: 2.9, up: 3.0, out: 3.2 }); CSH.position.set(0, 0, -2.2);
const CNTL = new THREE.PointLight(0xa070ff, 0, 18, 1.2); CNTL.position.set(0, 4, 2); CNT.add(CNTL);

// =====================================================================
// OFFICE: 1999, the Y2K war room (cubicles, beige CRTs, a split-flap DAYS LEFT board) — camera corridor down the middle (LESSONS film20)
// =====================================================================
const office = mkSet('office');
mkFloor(office, 24, 18, 0x4a5878, 'tile', 1.8); mkWall(office, 24, 4.2, 0, 2.1, -7, 0, 0xc8c0a8); mkWall(office, 18, 4.2, -9, 2.1, 1, Math.PI / 2, 0xb8b098); mkWall(office, 18, 4.2, 9, 2.1, 1, -Math.PI / 2, 0xb8b098);
for (let i = 0; i < 4; i++) for (const x of [-3.6, 3.6]) strip(3, office, 1.25).position.set(x, 4.15, -5 + i * 3);
const DAYS = mkFlap(office, 3.6, 1.0, 3, { W: 768, bright: 1.15 }); DAYS.position.set(0, 3.05, -6.92);
const DAYSL = boardMesh(office, 3.6, 0.5, 900, 125, (c, W, H) => { TXN(c, 'DAYS TO 2000', W / 2, H / 2 + 4, 92, '#14141a'); }); DAYSL.position.set(0, 2.25, -6.93); DAYSL.material.color.setScalar(0.75);
const BANNER = paperMesh(office, 4.6, 0.7, 920, 140, (c, W, H) => { c.fillStyle = '#ffd24a'; c.fillRect(0, 0, W, H); TXN(c, 'Y2K PROJECT · CHECK EVERY DATE', W / 2, H / 2 + 4, 50, '#14141a'); }); BANNER.position.set(0, 3.9, -6.9);
const OWIN = [-1, 1].map(s => { const w = boardMesh(office, 5, 2.2, 600, 264, (c, W, H) => { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#0a1030'); g.addColorStop(1, '#2a2a5a'); c.fillStyle = g; c.fillRect(0, 0, W, H); for (let i = 0; i < 22; i++) { const x = i * 28, h = 50 + rnd(i + s * 9) * 170; c.fillStyle = '#141a30'; c.fillRect(x, H - h, 26, h); for (let k = 0; k < h / 16; k++) if (rnd(i * 13 + k + s) < 0.5) { c.fillStyle = '#ffd890'; c.fillRect(x + 5 + 8 * (k % 2), H - h + 6 + k * 14, 5, 6); } } }); w.position.set(s * 8.97, 2.3, -2); w.rotation.y = -s * Math.PI / 2; return w; });
const CUBES = [], CODERS = [], OTERMS = [];
const CODET = canvasTex(320, 240);
for (let r = 0; r < 3; r++) for (const s of [-1, 1]) { const g = new THREE.Group(); office.add(g); g.position.set(s * 1.95, 0, -4.6 + r * 2.6); g.rotation.y = s > 0 ? -Math.PI / 2 : Math.PI / 2;
  box(1.8, 0.06, 0.7, 0xd8d0c0, 1.03, g).position.set(0, 0.74, 0.05); for (const [x, z] of [[-0.85, 0.35], [0.85, 0.35]]) box(0.05, 0.74, 0.05, 0x5a5a64, 1.06, g).position.set(x, 0.37, z); box(2.0, 1.35, 0.06, 0x7a7a94, 1.02, g).position.set(0, 0.67, -1.05); box(0.06, 1.35, 1.4, 0x7a7a94, 1.02, g).position.set(-1.0, 0.67, -0.35);
  const T = mkTerminal(g, 0xd8d0bc, 0.36, 0.27, true); T.position.set(0.55, 0.77, 0.05); T.rotation.y = Math.PI - 0.9; T.scale.setScalar(0.95); OTERMS.push(T);
  for (let k = 0; k < 3; k++) box(0.3, 0.05, 0.22, 0xf6f4ee, 1.04, g).position.set(-0.5, 0.795 + k * 0.05, 0.1);
  const b = LOOK.coder(r * 2 + (s > 0 ? 1 : 0)); g.add(b.g); mkChair(g, 0.0, -0.6, 0, 0x2a2a34); b.cube = g; CODERS.push(b); CUBES.push(g); }
mkWall(office, 24, 4.2, 0, 2.1, 7, Math.PI, 0xc8c0a8);
const BOSS99 = LOOK.boss99(); office.add(BOSS99.g); const PRINT = paperMesh(office, 0.3, 0.42, 300, 420, (c, W, H) => { c.fillStyle = '#f8f6ee'; c.fillRect(0, 0, W, H); for (let i = 0; i < 18; i++) { c.fillStyle = i % 5 === 2 ? '#c8302a' : '#5a5a64'; c.fillRect(24, 30 + i * 21, 60 + rnd(i) * 200, 9); } TXN(c, '19YY', W - 60, 60, 40, '#c8302a'); });
BOSS99.hands[1].add(PRINT); PRINT.position.set(0, -0.04, 0.12); PRINT.rotation.set(-0.3, Math.PI, 0);
const DEV = LOOK.dev(); office.add(DEV.g); const DEVMUG = mug(DEV, 0, 0xc8302a);
const DEVT = mkTerminal(office, 0xd8d0bc, 0.4, 0.3, true); const DEVDESK = new THREE.Group(); office.add(DEVDESK);
box(1.6, 0.06, 0.8, 0xd8d0c0, 1.03, DEVDESK).position.set(0, 0.74, 0); for (const [x, z] of [[-0.75, -0.35], [0.75, -0.35], [-0.75, 0.35], [0.75, 0.35]]) box(0.05, 0.74, 0.05, 0x6a6a74, 1.06, DEVDESK).position.set(x, 0.37, z);
DEVDESK.add(DEVT); DEVT.position.set(0.5, 0.77, 0.05); DEVT.rotation.y = Math.PI - 0.8; mkChair(DEVDESK, -0.1, -0.6, 0, 0x2a2a34);
const CUPS = []; for (let i = 0; i < 7; i++) { const c = cyl(0.04, 0.034, 0.1, [0xf2f0ea, 0xc8302a, 0xf2f0ea, 0x2a6ad8][i % 4], DEVDESK, 10); c.position.set(-0.55 + (i % 4) * 0.12, 0.82, -0.25 + Math.floor(i / 4) * 0.12); CUPS.push(c); c.position.z = 0.1 + Math.floor(i / 4) * 0.12; }
DEVDESK.position.set(0, 0, 40); // the morning-after desk lives at z = 40 (its own corner, with a sunrise window)
const SUNWIN = boardMesh(office, 3.6, 2.2, 540, 330, (c, W, H) => { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#5a7ad8'); g.addColorStop(0.6, '#ffb070'); g.addColorStop(1, '#ffe0a0'); c.fillStyle = g; c.fillRect(0, 0, W, H); c.fillStyle = '#ffe8b0'; c.beginPath(); c.arc(W * 0.62, H * 0.86, 60, 0, 7); c.fill(); for (let i = 0; i < 14; i++) { const x = i * 40, h = 40 + rnd(i + 30) * 110; c.fillStyle = '#3a3a5a'; c.fillRect(x, H - h, 36, h); } c.fillStyle = '#2a2a34'; c.fillRect(0, H / 2 - 5, W, 10); c.fillRect(W / 2 - 5, 0, 10, H); });
SUNWIN.position.set(0.4, 2.2, 38.2); mkWall(office, 8, 4.2, 0, 2.1, 38.1, 0, 0xc8c0a8); mkFloor(office, 8, 8, 0x4a5878, 'tile', 1.8).position.set(0, 0.002, 41);
const SUNL = new THREE.PointLight(0xffb070, 0, 9, 1.2); SUNL.position.set(0.5, 2.4, 38.9); office.add(SUNL);
const NEWS = paperMesh(office, 0.62, 0.42, 620, 420, (c, W, H) => { c.fillStyle = '#f2eee2'; c.fillRect(0, 0, W, H); TXN(c, 'THE DAILY TIMES', W / 2, 40, 40, '#14141a'); c.fillStyle = '#14141a'; c.fillRect(20, 66, W - 40, 4); TXN(c, 'JANUARY 2, 2000', W / 2, 92, 22, '#5a5a64');
  TXN(c, 'Y2K BUG:', W / 2, 160, 70, '#14141a'); TXN(c, 'A HOAX?', W / 2, 238, 84, '#c8302a'); c.fillStyle = '#b8b0a0'; for (let i = 0; i < 6; i++) { c.fillRect(30, 300 + i * 18, W / 2 - 50, 8); c.fillRect(W / 2 + 20, 300 + i * 18, W / 2 - 50, 8); } });
const OFFL = new THREE.PointLight(0xfff0dc, 0, 30, 0.8); OFFL.position.set(0, 3.6, -1); office.add(OFFL);
const MONEY = mkConfetti(office, 260, [-3, 0, -6, 3, 4.2, 2], [0x5aa86a, 0x4a9a5a, 0x6ab87a], [0.24, 0.11]);

// =====================================================================
// GLOBE: midnight travels around the world + the spy-satellite station (x = 40)
// =====================================================================
const globe = mkSet('globe');
const GL = new THREE.Group(); globe.add(GL);
const GSPH = new THREE.Mesh(new THREE.SphereGeometry(3, 64, 48), new THREE.MeshBasicMaterial({ color: 0xffffff, toneMapped: false })); GL.add(GSPH);
const ATMO = new THREE.Mesh(new THREE.SphereGeometry(3.14, 48, 32), new THREE.MeshBasicMaterial({ color: 0x3a7aff, transparent: true, opacity: 0.14, side: THREE.BackSide, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false })); GL.add(ATMO);
const ll3 = (lo, la, r = 3.02) => { const p = (90 - la) * Math.PI / 180, q = (lo + 180) * Math.PI / 180; return V3(-r * Math.sin(p) * Math.cos(q), r * Math.cos(p), r * Math.sin(p) * Math.sin(q)); };
// the midnight line: a glowing half-ring from pole to pole (rotated by longitude)
const MIDR = new THREE.Group(); GL.add(MIDR); { const m = new THREE.Mesh(new THREE.TorusGeometry(3.06, 0.022, 8, 96, Math.PI), glowMat(0xffd24a, 2.4)); m.rotation.z = Math.PI / 2; m.rotation.y = 0; MIDR.add(m); }
const NIGHT = new THREE.Mesh(new THREE.SphereGeometry(3.035, 48, 32, 0, Math.PI), new THREE.MeshBasicMaterial({ color: 0x000010, transparent: true, opacity: 0.45, depthWrite: false })); GL.add(NIGHT);
const PLACES = [['KIRIBATI', -157.4, 1.9], ['NEW ZEALAND', 174.8, -41.3], ['ASIA', 121.5, 25.0], ['EUROPE', 2.35, 48.85], ['AMERICA', -74, 40.7]];
const PINS = PLACES.map(([n, lo, la], i) => { const g = new THREE.Group(); GL.add(g); g.position.copy(ll3(lo, la, 3.03)); const d = new THREE.Mesh(new THREE.SphereGeometry(0.09, 14, 10), glowMat(0xC6FF3D, 2.4)); g.add(d); const r = new THREE.Mesh(new THREE.RingGeometry(0.13, 0.19, 32), glowMat(0xC6FF3D, 2)); r.lookAt(ll3(lo, la, 9)); g.add(r); g.ring = r; g.dot = d;
  const lb = boardMesh(GL, 1.2, 0.34, 600, 168, (c, W, H) => { pill(c, 8, 8, W - 16, H - 16, 'rgba(8,8,14,0.9)', LIME, 9); TXT(c, n, W / 2 - 34, H / 2 + 3, fitS(c, n, 70, W - 150), '#ffffff'); TXT(c, '✓', W - 60, H / 2 + 3, 72, LIME); }); lb.position.copy(ll3(lo, la, 3.4)); lb.material.depthTest = false; lb.renderOrder = 20; g.lb = lb; return g; });
const SAT = new THREE.Group(); GL.add(SAT); { box(0.36, 0.28, 0.28, 0xe8c050, 1.05, SAT); for (const s of [-1, 1]) { const p = box(0.7, 0.02, 0.3, 0x2a4a9a, 1.05, SAT); p.position.x = s * 0.56; } const dish = inked(new THREE.SphereGeometry(0.16, 16, 8, 0, 7, 0, 1.1), toon(0xf2f2f2, { side: THREE.DoubleSide }), 1.05, SAT); dish.rotation.x = Math.PI; dish.position.y = -0.2; }
const SATEYE = lamp(0.04, 0x3aff6a, 2.5, SAT); SATEYE.position.set(0, 0.02, 0.15);
const STN_LL = [-77.1, 38.7];
const BEAM = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.05, 1, 8, 1, true), new THREE.MeshBasicMaterial({ color: 0x3aff6a, transparent: true, opacity: 0.5, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false })); GL.add(BEAM);
const STNM = new THREE.Mesh(new THREE.SphereGeometry(0.07, 12, 8), glowMat(0x3aff6a, 2.4)); STNM.position.copy(ll3(...STN_LL)); GL.add(STNM);
const GBOARD = boardMesh(globe, 1, 0.5, 720, 360, () => {}); GBOARD.visible = false;
// the ground station control room (x = 40)
const STN = new THREE.Group(); globe.add(STN); STN.position.set(40, 0, 0);
mkFloor(STN, 12, 10, 0x2a3036, 'tile', 1.2); mkWall(STN, 12, 3.6, 0, 1.8, -2.6, 0, 0x34404a);
const SCRS = []; for (let i = 0; i < 3; i++) { const s = mkCRT(STN, 1.3, 0.95, 520, 380, { curve: 0.03, bright: 1.2 }); s.position.set(-1.5 + i * 1.5, 1.9, -2.5); box(1.42, 1.06, 0.14, 0x1a1e24, 1.02, STN).position.set(-1.5 + i * 1.5, 1.9, -2.6); SCRS.push(s); }
box(4.8, 0.85, 0.8, 0x4a5058, 1.02, STN).position.set(0, 0.42, -1.6); box(4.8, 0.06, 0.9, 0x2a2e34, 1.02, STN).position.set(0, 0.87, -1.55);
for (let i = 0; i < 24; i++) { const l = lamp(0.02, [0x3aff6a, 0xffb02e, 0x3de8ff][i % 3], 2.2, STN); l.position.set(-2.2 + (i % 12) * 0.4, 0.89, -1.8 + Math.floor(i / 12) * 0.2); l.blink = i; }
const OP = LOOK.op(); STN.add(OP.g); mkChair(STN, 0.2, -0.75, Math.PI, 0x2a2a30);
const STNL = new THREE.PointLight(0x9ac8ff, 0, 7, 1.3); STNL.position.set(0, 2.6, 0.5); STN.add(STNL);
const STNR = new THREE.PointLight(0xff3040, 0, 8, 1.2); STNR.position.set(0, 2.2, -1.2); STN.add(STNR);

// =====================================================================
// HOME: a 1999 garage turned into a bunker (water jugs, cans, flashlights, a TV with the countdown)
// =====================================================================
const home = mkSet('home');
mkFloor(home, 12, 10, 0x6a6a70, 'tile', 1.5); mkWall(home, 12, 3.4, 0, 1.7, -2.6, 0, 0x9a8a6a); mkWall(home, 10, 3.4, -4.2, 1.7, 1, Math.PI / 2, 0x8a7a5a);
for (let i = 0; i < 10; i++) box(0.04, 3.4, 0.04, 0x7a6a4a, 1.0, home).position.set(-4 + i * 0.9, 1.7, -2.56);
const SHELF = new THREE.Group(); home.add(SHELF); SHELF.position.set(-0.6, 0, -2.2);
for (let k = 0; k < 4; k++) box(3.0, 0.05, 0.55, 0x8a6a3a, 1.03, SHELF).position.set(0, 0.25 + k * 0.62, 0); for (const x of [-1.5, 1.5]) box(0.06, 2.3, 0.55, 0x6a4a2a, 1.03, SHELF).position.set(x, 1.15, 0);
const JUGS = []; for (let k = 0; k < 2; k++) for (let i = 0; i < 6; i++) { const j = inked(new THREE.CylinderGeometry(0.12, 0.13, 0.36, 14), toon(0x8ac8f0, { transparent: true, opacity: 0.85 }), 1.04, SHELF); j.position.set(-1.25 + i * 0.36, 0.46 + k * 0.62, 0); const cap = cyl(0.04, 0.04, 0.05, 0x2a6ad8, j, 8); cap.position.y = 0.2; JUGS.push(j); }
const CANS = []; for (let k = 2; k < 4; k++) for (let i = 0; i < 9; i++) { const cn = cyl(0.075, 0.075, 0.16, [0xc8302a, 0xe8c050, 0x2a8a4a][(i + k) % 3], SHELF, 14); cn.position.set(-1.3 + i * 0.32, 0.36 + k * 0.62, 0.05 * (i % 2)); CANS.push(cn); }
for (let i = 0; i < 4; i++) { const fl = cyl(0.04, 0.05, 0.28, 0x2a2a34, SHELF, 10); fl.rotation.z = Math.PI / 2; fl.position.set(-1.0 + i * 0.5, 2.14, 0.12); const lens = lamp(0.04, 0xfff0c0, 1.0, SHELF); lens.position.set(-0.86 + i * 0.5, 2.14, 0.12); }
const HTV = mkTerminal(home, 0x3a3a40, 0.7, 0.52, false); HTV.position.set(2.6, 0.72, -1.6); HTV.rotation.y = -0.5; { const st = box(1.0, 0.7, 0.6, 0x5a4a3a, 1.03, home); st.position.set(2.6, 0.35, -1.75); st.rotation.y = -0.5; }
const DAD = LOOK.dad(); home.add(DAD.g); const CARRY = inked(new THREE.CylinderGeometry(0.13, 0.14, 0.4, 14), toon(0x8ac8f0, { transparent: true, opacity: 0.85 }), 1.04, home);
const BOXES = []; for (let i = 0; i < 5; i++) { const b = box(0.55, 0.4, 0.45, 0xb8945a, 1.03, home); b.position.set(-3.2 + (i % 3) * 0.6, 0.2 + Math.floor(i / 3) * 0.4, -0.6 + (i % 2) * 0.1); b.rotation.y = rnd(i) * 0.3; BOXES.push(b); }
const BULB = lamp(0.09, 0xffe2a8, 2.6, home); BULB.position.set(0, 3.0, -0.4); const HOMEL = new THREE.PointLight(0xffd8a0, 0, 9, 1.2); HOMEL.position.set(0, 2.8, -0.2); home.add(HOMEL);

// =====================================================================
// STORE: a 1999 video rental store (VHS shelves, neon, a counter with a dot-matrix receipt printer)
// =====================================================================
const store = mkSet('store');
mkFloor(store, 14, 12, 0x3a3a6a, 'tile', 0.9); mkWall(store, 14, 3.6, 0, 1.8, -3, 0, 0x2a2a5a); mkWall(store, 12, 3.6, -5, 1.8, 1, Math.PI / 2, 0x34306a);
const VHSC = [0xc8302a, 0x2a6ad8, 0xe8c050, 0x2a8a4a, 0x8a3ad8, 0xf2f0ea, 0xff7a3a, 0x14141a];
for (let s = 0; s < 3; s++) { const g = new THREE.Group(); store.add(g); g.position.set(-3 + s * 2.2, 0, -2.6); box(2.0, 2.4, 0.4, 0x5a3a2a, 1.02, g).position.y = 1.2; for (let k = 0; k < 5; k++) for (let i = 0; i < 9; i++) { const v = box(0.11, 0.38, 0.22, VHSC[(i * 3 + k * 5 + s) % 8], 1.06, g); v.position.set(-0.85 + i * 0.21, 0.3 + k * 0.45, 0.22); v.rotation.z = (rnd(i + k * 9 + s) - 0.5) * 0.08; } }
const NEONV = boardMesh(store, 2.0, 0.55, 600, 165, (c, W, H) => { c.font = '700 120px Space Grotesk, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.shadowColor = '#ff4ad8'; c.shadowBlur = 24; c.lineWidth = 10; c.strokeStyle = '#ff7ae8'; c.strokeText('VIDEO', W / 2, H / 2 + 6); c.shadowBlur = 0; c.fillStyle = '#ffd8f8'; c.fillText('VIDEO', W / 2, H / 2 + 6); }); NEONV.position.set(2.8, 3.0, -2.95); NEONV.material.color.setScalar(1.5);
const NEONL = new THREE.PointLight(0xff4ad8, 0, 8, 1.3); NEONL.position.set(2.8, 2.6, -2.2); store.add(NEONL);
const COUNTER = new THREE.Group(); store.add(COUNTER); COUNTER.position.set(1.4, 0, 0); box(2.6, 1.05, 0.7, 0x2a5ad8, 1.02, COUNTER).position.y = 0.525; box(2.8, 0.06, 0.85, 0xe8e2d4, 1.03, COUNTER).position.y = 1.08;
const REG = new THREE.Group(); COUNTER.add(REG); REG.position.set(0.6, 1.11, 0); box(0.42, 0.18, 0.36, 0x2a2a30, 1.04, REG).position.y = 0.09; const REGS = boardMesh(REG, 0.3, 0.12, 300, 120, (c, W, H) => { c.fillStyle = '#0a1a0a'; c.fillRect(0, 0, W, H); MONO(c, '$91,250.00', W / 2, H / 2, 46, '#5aff7a', 'center'); }); REGS.position.set(0, 0.25, 0.05); REGS.rotation.x = -0.4; REGS.rotation.y = Math.PI;
const PRN = new THREE.Group(); COUNTER.add(PRN); PRN.position.set(-0.4, 1.11, 0.05); box(0.36, 0.14, 0.3, 0xd8d0bc, 1.04, PRN).position.y = 0.07; box(0.24, 0.02, 0.02, 0x14141a, 1.0, PRN).position.set(0, 0.145, 0.12);
const RECEIPT = paperMesh(store, 0.22, 1, 220, 1000, () => {}); RECEIPT.visible = false;
const TAPE = new THREE.Group(); { box(0.19, 0.025, 0.105, 0x14141a, 1.06, TAPE); const lab_ = paperMesh(TAPE, 0.16, 0.05, 160, 50, (c, W, H) => { c.fillStyle = '#f2f0ea'; c.fillRect(0, 0, W, H); TXN(c, 'RENTAL #4471', W / 2, H / 2 + 2, 22, '#14141a'); }); lab_.rotation.x = -Math.PI / 2; lab_.position.y = 0.014; }
const CLERK = LOOK.clerk(); store.add(CLERK.g); const RENTER = LOOK.renter(); store.add(RENTER.g); RENTER.hands[1].add(TAPE); TAPE.position.set(0, -0.06, 0.08);
const STOREL = new THREE.PointLight(0xfff0e0, 0, 10, 1.1); STOREL.position.set(0.5, 3.2, 1.5); store.add(STOREL);

// =====================================================================
// ROOM: today — a teen and the next deadline (a split-flap desk clock)
// =====================================================================
const room = mkSet('room');
mkFloor(room, 9, 8, 0x5a4a6a, 'board', 2.2); mkWall(room, 9, 4, 0, 2, -2.2, 0, 0x2a2a5a); mkWall(room, 8, 4, -3.2, 2, 0.8, Math.PI / 2, 0x33306a);
const RWIN = boardMesh(room, 2.0, 1.4, 400, 280, (c, W, H) => { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#0a0a30'); g.addColorStop(1, '#4a2a6a'); c.fillStyle = g; c.fillRect(0, 0, W, H); for (let i = 0; i < 14; i++) { const x = i * 30, h = 40 + rnd(i + 70) * 140; c.fillStyle = '#121430'; c.fillRect(x, H - h, 28, h); for (let k = 0; k < h / 14; k++) if (rnd(i * 7 + k) < 0.45) { c.fillStyle = '#ffd890'; c.fillRect(x + 6 + 10 * (k % 2), H - h + 5 + k * 12, 5, 5); } } }); RWIN.position.set(1.4, 2.1, -2.18);
{ const bed = box(2.0, 0.42, 1.4, 0x2a3a6a, 1.03, room); bed.position.set(-0.6, 0.21, -0.9); const bl = box(1.9, 0.12, 1.42, 0x6a3ad8, 1.03, room); bl.position.set(-0.55, 0.47, -0.9); box(0.5, 0.14, 0.9, 0xf2f0ea, 1.05, room).position.set(-1.4, 0.58, -0.9); }
const RDESK = new THREE.Group(); room.add(RDESK); RDESK.position.set(1.35, 0, -1.55); box(1.3, 0.05, 0.6, 0xe8e2d4, 1.03, RDESK).position.y = 0.74; for (const [x, z] of [[-0.6, -0.25], [0.6, -0.25], [-0.6, 0.25], [0.6, 0.25]]) box(0.04, 0.74, 0.04, 0x4a4a54, 1.06, RDESK).position.set(x, 0.37, z);
const RCLOCK = new THREE.Group(); RDESK.add(RCLOCK); RCLOCK.position.set(-0.05, 0.77, 0.0); box(0.62, 0.3, 0.2, 0x1a1a22, 1.04, RCLOCK).position.y = 0.15;
const RFLAP = mkFlap(RCLOCK, 0.56, 0.16, 8, { W: 1024, bright: 1.25 }); RFLAP.position.set(0, 0.2, 0.101); const RFLAP2 = mkFlap(RCLOCK, 0.56, 0.1, 8, { W: 1024, bright: 1.2 }); RFLAP2.position.set(0, 0.075, 0.101);
const LED = new THREE.Mesh(new THREE.BoxGeometry(8.5, 0.04, 0.04), glowMat(0x8a4aff, 2)); LED.position.set(0, 3.85, -2.15); room.add(LED);
const RLAMP = new THREE.PointLight(0xa070ff, 0, 7, 1.3); RLAMP.position.set(0.5, 3.2, -1.2); room.add(RLAMP); const DLAMP = new THREE.PointLight(0xffb060, 6, 4, 1.4); DLAMP.position.set(1.9, 1.3, -1.4); room.add(DLAMP); { const lb_ = lamp(0.06, 0xffc070, 2.2, room); lb_.position.set(1.85, 1.15, -1.6); cyl(0.015, 0.015, 0.4, 0x2a2a30, room, 6).position.set(1.85, 0.95, -1.6); }
const RCL = new THREE.PointLight(0xff4a5a, 0, 3, 1.5); RCL.position.set(1.3, 1.2, -1.0); room.add(RCL);
const YOU = LOOK.you(); room.add(YOU.g); const YPH = phoneIn(YOU, 1, 0xffffff);
const BHOAX = boardMesh(room, 0.56, 0.26, 336, 156, (c, W, H) => { pill(c, 8, 8, W - 16, H - 16, '#8a1420', '#07070c', 8); TXT(c, 'HOAX', W / 2, H / 2 + 3, 80, '#ffffff'); }), BSAVED = boardMesh(room, 0.7, 0.26, 420, 156, (c, W, H) => { pill(c, 8, 8, W - 16, H - 16, '#1a7a2a', '#07070c', 8); TXT(c, 'SAVED IT', W / 2, H / 2 + 3, 76, '#ffffff'); });

// camera-pinned HUD cards (live in the scene; shown per shot)
const HUDC = new THREE.Group(); scene.add(HUDC);
const HUD = boardMesh(HUDC, 1, 0.5, 800, 400, () => {}); HUD.visible = false;
const STAMP = boardMesh(HUDC, 1, 0.4, 700, 280, () => {}); STAMP.visible = false;
const PCARD = boardMesh(HUDC, 1, 0.444, 900, 400, () => {}); PCARD.visible = false; const RCARD = boardMesh(HUDC, 0.45, 1, 450, 1000, () => {}); RCARD.visible = false;
[HUD, STAMP, PCARD, RCARD, BHOAX, BSAVED].forEach(m => { m.material.depthTest = false; m.material.depthWrite = false; m.renderOrder = 30; });
