// =====================================================================
// film23 — "They said this hacker could start a nuclear war by whistling" (Kevin Mitnick, 1975–2011)
// =====================================================================
const LIME = '#C6FF3D', REDC = '#ff3b50', GRN = '#5aff7a', AMB = '#ffb02e', CYAN = '#3de8ff', GOLD = '#ffc83a', VIO = '#b07aff';
const glowMat = (c, k = 2.2) => { const m = new THREE.MeshBasicMaterial({ color: c, toneMapped: false }); m.color.multiplyScalar(k); return m; };
function boardMesh(parent, w, h, W, H, draw) { const T = canvasTex(W, H); draw(T.x, W, H); T.t.needsUpdate = true; const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: T.t, toneMapped: false, transparent: true })); if (parent) parent.add(m); m.T = T; m.k = ''; m.redraw = (key, fn) => { if (m.k === key) return; m.k = key; T.x.clearRect(0, 0, W, H); fn(T.x, W, H); T.t.needsUpdate = true; }; return m; }
function paperMesh(parent, w, h, W, H, draw, back = 0xe8e2d4) { const T = canvasTex(W, H); draw(T.x, W, H); T.t.needsUpdate = true; const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), toon(0xffffff, { map: T.t })); parent.add(m); m.T = T; m.k = ''; m.redraw = (key, fn) => { if (m.k === key) return; m.k = key; T.x.clearRect(0, 0, W, H); fn(T.x, W, H); T.t.needsUpdate = true; };
  const b = new THREE.Mesh(new THREE.PlaneGeometry(w, h), toon(back)); b.rotation.y = Math.PI; b.position.z = -0.002; m.add(b); return m; }
const pill = (c, x, y, w, h, fill, stroke, lw = 10) => { rr(c, x, y, w, h, Math.min(h / 2, 40)); if (fill) { c.fillStyle = fill; c.fill(); } if (stroke) { c.strokeStyle = stroke; c.lineWidth = lw; c.stroke(); } };
const TXT = (c, s, x, y, size, col, al = 'center', font = 'Space Grotesk', wt = 700) => { c.font = `${wt} ${size}px ${font}, sans-serif`; c.textAlign = al; c.textBaseline = 'middle'; c.lineWidth = Math.max(6, size * 0.12); c.strokeStyle = '#07070c'; c.strokeText(s, x, y); c.fillStyle = col; c.fillText(s, x, y); };
const TXN = (c, s, x, y, size, col, al = 'center', wt = 700) => { c.font = `${wt} ${size}px Space Grotesk, sans-serif`; c.textAlign = al; c.textBaseline = 'middle'; c.fillStyle = col; c.fillText(s, x, y); };
const MONO = (c, s, x, y, size, col, al = 'left') => { c.font = `500 ${size}px "JetBrains Mono", monospace`; c.textAlign = al; c.textBaseline = 'middle'; c.fillStyle = col; c.fillText(s, x, y); };
function fitS(c, s, size, maxW) { c.font = `700 ${size}px Space Grotesk, sans-serif`; while (size > 20 && c.measureText(s).width > maxW) { size -= 4; c.font = `700 ${size}px Space Grotesk, sans-serif`; } return size; }
const cyl = (r0, r1, h, c, parent, seg = 20) => inked(new THREE.CylinderGeometry(r0, r1, h, seg), toon(c), 1.04, parent);
const ball = (r, c, parent) => inked(new THREE.SphereGeometry(r, 20, 14), toon(c), 1.05, parent);
const lamp = (r, c, k, parent) => { const m = new THREE.Mesh(new THREE.SphereGeometry(r, 16, 12), glowMat(c, k)); parent.add(m); return m; };
const strip = (w, parent, k = 1.4, c = 0xfff4e0) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, 0.05, 0.22), glowMat(c, k)); parent.add(m); return m; };
const mug = (parent, col = 0xf2f0ea) => { const g = new THREE.Group(); parent.add(g); cyl(0.045, 0.04, 0.11, col, g, 14).position.y = 0.055; const h = inked(new THREE.TorusGeometry(0.03, 0.009, 8, 16), toon(col), 1.1, g); h.position.set(0.05, 0.06, 0); return g; };
// a flat modern monitor: thin inked case on a stand + a glowing screen board (W x H canvas)
function monitor(parent, w, h, W, H, col = 0x1a1a22) { const g = new THREE.Group(); parent.add(g); box(w + 0.04, h + 0.04, 0.03, col, 1.02, g).position.set(0, 0, -0.016); const scr = boardMesh(g, w, h, W, H, () => {}); scr.position.z = 0.001; scr.material.transparent = false;
  const st = box(0.05, 0.3, 0.04, col, 1.05, g); st.position.set(0, -h / 2 - 0.13, -0.05); box(0.26, 0.02, 0.18, col, 1.05, g).position.set(0, -h / 2 - 0.28, -0.03); g.scr = scr; return g; }
// a laptop: base + open lid with a glowing screen facing +z of the lid
function laptop(parent, W = 640, H = 400, col = 0x8a8f9c) { const g = new THREE.Group(); parent.add(g); box(0.38, 0.02, 0.26, col, 1.04, g).position.y = 0.01; const lid = new THREE.Group(); lid.position.set(0, 0.02, -0.12); lid.rotation.x = -0.25; g.add(lid);
  box(0.38, 0.25, 0.012, col, 1.04, lid).position.set(0, 0.125, -0.006); const scr = boardMesh(lid, 0.35, 0.22, W, H, () => {}); scr.position.set(0, 0.125, 0.002); scr.material.transparent = false; g.scr = scr; g.lid = lid; return g; }

const ORNG = '#ff8a2a', NAVY = 0x1c2a4a;
// ---------- people (generic cartoon people, no likeness) ----------
const KHAIR = 0x4a3222, KSKIN = 0xf0c8a8;
const KEVIN = bean(0x4a6a9a, { skin: KSKIN, hair: KHAIR, hairStyle: 'short', outfit: 'shirt', accent: 0xe8e8f0, pants: 0x2f3b5c, shoe: 0x24222c, glasses: 0x1b1b22, iris: 0x5a3a22, id: 901, build: 1.05, tall: 1.0 });
const KCELL = bean(0xe8762a, { skin: KSKIN, hair: KHAIR, hairStyle: 'short', outfit: 'tee', pants: 0xe8762a, shoe: 0xf2f0ea, glasses: 0x1b1b22, iris: 0x5a3a22, id: 902, build: 1.05, tall: 1.0 });
const KSUIT = bean(0x2c3040, { skin: KSKIN, hair: KHAIR, hairStyle: 'short', outfit: 'suit', accent: 0x8a2a2a, pants: 0x2c3040, shoe: 0x24222c, glasses: 0x1b1b22, iris: 0x5a3a22, id: 903, build: 1.08, tall: 1.0 });
const KOLD = bean(0x1c1c24, { skin: KSKIN, hair: 0x8a8682, hairStyle: 'short', outfit: 'suit', accent: 0xC6FF3D, pants: 0x1c1c24, shoe: 0x24222c, glasses: 0x1b1b22, iris: 0x5a3a22, id: 904, build: 1.1, tall: 1.0 });
const KID = bean(0xd8402e, { skin: KSKIN, hair: KHAIR, hairStyle: 'swoop', outfit: 'stripes', accent: 0xf2f0ea, pants: 0x3a5a8a, shoe: 0xf2f0ea, iris: 0x5a3a22, id: 905, build: 0.95, tall: 0.96 });
const TEEN = bean(0xc8962a, { skin: KSKIN, hair: KHAIR, hairStyle: 'swoop', outfit: 'sweater', accent: 0x6a3a1e, pants: 0x3a3a44, shoe: 0x24222c, glasses: 0x1b1b22, iris: 0x5a3a22, id: 906, build: 1.0, tall: 0.98 });
const EXPERT = bean(0x2f5a4a, { skin: 0xe8c09a, hair: 0x15121a, hairStyle: 'short', outfit: 'sweater', accent: 0xd8c8a0, pants: 0x3a3a44, shoe: 0x5a3a22, iris: 0x2a1a14, id: 907, build: 0.98, tall: 1.0 });
const DRIVER = bean(0x8aaed0, { skin: 0x8a5a3a, hair: 0x15121a, outfit: 'shirt', accent: 0x2a3a6a, cap: 0x2a3a6a, pants: 0x2a3a6a, shoe: 0x24222c, iris: 0x2a1a14, id: 908, build: 1.18, tall: 1.02 });
const WORKER = bean(0xd86a8a, { skin: 0xf2d0b4, hair: 0x8a5a2a, hairStyle: 'bob', outfit: 'shirt', accent: 0xffffff, pants: 0x3a3a54, shoe: 0x24222c, lash: true, iris: 0x2f6a8a, id: 909, build: 0.95, tall: 0.97 });
const JUDGE = bean(0x15151a, { skin: 0xe0b090, hair: 0xd8d8d8, hairStyle: 'bald', outfit: 'coat', accent: 0x15151a, pants: 0x15151a, glasses: 0x8a7a5a, id: 910, build: 1.12, tall: 1.0 });
const fbiTex = (() => { const T = canvasTex(256, 128); T.x.font = '700 92px Space Grotesk'; T.x.textAlign = 'center'; T.x.textBaseline = 'middle'; T.x.fillStyle = '#ffd24a'; T.x.fillText('FBI', 128, 68); T.t.needsUpdate = true; return T; })();
const AGENTS = [0, 1, 2].map(i => { const b = bean(NAVY, { skin: [0xf0c8a8, 0x6a4a32, 0xe8b890][i], hair: [0x2a1a14, 0x15121a, 0x6a3a1e][i], hairStyle: ['short', 'short', 'bun'][i], outfit: 'shirt', accent: 0x2a3a5a, pants: 0x2a2f3a, shoe: 0x15151a, lash: i === 2, id: 911 + i, build: 1.08 - i * 0.06 });
  const m = new THREE.Mesh(new THREE.PlaneGeometry(0.26, 0.13), new THREE.MeshBasicMaterial({ map: fbiTex.t, transparent: true })); m.position.set(0, 1.02, -0.165); m.rotation.y = Math.PI; b.torso.add(m);
  const fl = new THREE.Group(); b.hands[1].add(fl); fl.position.set(0, -0.08, 0.05); cyl(0.025, 0.03, 0.2, 0x2a2a30, fl, 10).rotation.x = Math.PI / 2; const lens = new THREE.Mesh(new THREE.CircleGeometry(0.028, 14), glowMat(0xfff2d0, 2.5)); lens.position.z = 0.102; fl.add(lens);
  const beam = shaft(fl, 0.5, 2.4, 0xfff0d0, 0.09); beam.rotation.x = Math.PI / 2; beam.position.set(0, 0, 1.3); b.flash = fl; return b; });
const CROWD = [...Array(26)].map((_, i) => bean([0x3a5a8a, 0x8a3a3a, 0x3a7a5a, 0xc89a3a, 0x5a3a7a, 0x2a2a34, 0x7a7a84, 0xd86a4a][i % 8], { id: 940 + i, skin: [0xf0c8a8, 0xd8a070, 0xa8704a, 0x6a4430, 0xe8b890][i % 5] }));
// ---------- props ----------
// the ticket punch: two handles hinged at a jaw. .close(k) 0 open .. 1 squeezed
function mkPunch(parent) { const g = new THREE.Group(); parent.add(g); const A = new THREE.Group(), B = new THREE.Group(); g.add(A, B);
  box(0.035, 0.012, 0.16, 0xb8bcc8, 1.1, A).position.set(0, 0.006, -0.06); box(0.035, 0.012, 0.16, 0xb8bcc8, 1.1, B).position.set(0, -0.006, -0.06); box(0.03, 0.02, 0.07, 0x8a2a2a, 1.1, A).position.set(0, 0.012, -0.12); box(0.03, 0.02, 0.07, 0x8a2a2a, 1.1, B).position.set(0, -0.012, -0.12);
  cyl(0.012, 0.012, 0.05, 0x6a6e78, g, 10).rotation.z = Math.PI / 2; box(0.03, 0.03, 0.04, 0x9a9ea8, 1.1, A).position.set(0, 0.012, 0.03); g.close = k => { A.rotation.x = -0.32 * (1 - k); B.rotation.x = 0.32 * (1 - k); }; g.close(0); return g; }
const slipTex = (holes = 0) => { const T = canvasTex(400, 180), c = T.x; c.fillStyle = '#f4ecd2'; c.fillRect(0, 0, 400, 180); c.fillStyle = '#c8402e'; c.fillRect(0, 0, 400, 38); c.font = '700 28px Space Grotesk'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = '#fff'; c.fillText('TRANSFER', 200, 20);
  c.font = '500 18px "JetBrains Mono"'; c.fillStyle = '#4a3a2a'; for (let i = 0; i < 12; i++) { c.strokeStyle = '#8a7a5a'; c.lineWidth = 2; c.strokeRect(14 + i * 31, 56, 26, 30); c.fillText(String(i + 1), 27 + i * 31, 71); } ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'].forEach((d, i) => { c.strokeRect(14 + i * 54, 104, 48, 30); c.fillText(d, 38 + i * 54, 119); });
  c.fillStyle = '#6a5a3a'; c.fillText('VALID 2 HRS · ONE RIDE', 200, 160); c.fillStyle = '#1a1410'; for (let i = 0; i < holes; i++) { c.beginPath(); c.arc(27 + (i * 5 % 12) * 31, 71, 9, 0, 7); c.fill(); } T.t.needsUpdate = true; return T; };
const SLIPT = [slipTex(0), slipTex(1)];
const mkSlip = (parent, k = 0) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(0.2, 0.09), toon(0xffffff, { map: SLIPT[k].t, side: THREE.DoubleSide })); parent.add(m); return m; };
// a 1990 brick cell phone with an antenna
function mkBrick(parent, col = 0x24242c) { const g = new THREE.Group(); parent.add(g); box(0.065, 0.2, 0.04, col, 1.06, g); cyl(0.006, 0.006, 0.1, 0x15151a, g, 6).position.set(0.022, 0.15, 0); const s = new THREE.Mesh(new THREE.PlaneGeometry(0.045, 0.03), glowMat(0x7aff9a, 1.6)); s.position.set(0, 0.06, 0.021); g.add(s); g.scr = s;
  for (let r = 0; r < 4; r++) for (let q = 0; q < 3; q++) box(0.012, 0.01, 0.006, 0xb8bcc8, 1.1, g).position.set(-0.016 + q * 0.016, 0.0 - r * 0.018, 0.022); return g; }
const duffel = parent => { const g = new THREE.Group(); parent.add(g); const b = cyl(0.13, 0.13, 0.5, 0x3a4a3a, g, 16); b.rotation.z = Math.PI / 2; const h = inked(new THREE.TorusGeometry(0.08, 0.012, 8, 16, Math.PI), toon(0x1a1a1a), 1.1, g); h.position.y = 0.12; return g; };

// =====================================================================
// CELL: solitary confinement (bars at the front, the camera looks in from outside)
// =====================================================================
const cell = mkSet('cell');
mkFloor(cell, 8, 8, 0x5a5e62, 'tile', 0.9); mkWall(cell, 3.4, 3.2, 0, 1.6, -1.6, 0, 0x3a4a50); mkWall(cell, 3.4, 3.2, -1.6, 1.6, 0, Math.PI / 2, 0x34444a); mkWall(cell, 3.4, 3.2, 1.6, 1.6, 0, -Math.PI / 2, 0x34444a);
mkWall(cell, 8, 3.4, 0, 1.7, 1.75, Math.PI, 0x2a3236); // corridor wall behind the camera (seen in reverse shots)
const CBARS = mkBars(cell, 3.2, 3.6, 15, 0x6a707c); CBARS.position.set(0, -0.75, 1.35);
const CBUNK = new THREE.Group(); cell.add(CBUNK); CBUNK.position.set(-1.12, 0, -0.35); box(0.78, 0.1, 1.9, 0x6a6e76, 1.03, CBUNK).position.y = 0.33; box(0.7, 0.08, 1.8, 0xc8c4b8, 1.03, CBUNK).position.y = 0.41; for (const z of [-0.85, 0.85]) box(0.06, 0.3, 0.06, 0x4a4e56, 1.06, CBUNK).position.set(0.3, 0.15, z);
box(0.42, 0.1, 0.24, 0xe8e4d8, 1.05, CBUNK).position.set(0, 0.5, -0.75);
const CSINK = box(0.4, 0.5, 0.35, 0x9aa0aa, 1.03, cell); CSINK.position.set(1.3, 0.25, -1.3);
const CWIN = new THREE.Group(); cell.add(CWIN); CWIN.position.set(0.55, 2.45, -1.585); { const m = new THREE.Mesh(new THREE.PlaneGeometry(0.62, 0.38), glowMat(0xbfe0ff, 1.5)); CWIN.add(m); for (let i = 0; i < 5; i++) cyl(0.012, 0.012, 0.38, 0x2a2e36, CWIN, 6).position.set(-0.24 + i * 0.12, 0, 0.02); }
const CSHAFT = shaft(cell, 0.9, 3.6, 0xcfe4ff, 0.14); CSHAFT.position.set(0.35, 1.45, -0.6); CSHAFT.rotation.set(-0.55, 0, 0.2);
// tally marks on the wall (years locked up): redrawn by count
const CTALLY = paperMesh(cell, 1.2, 0.8, 600, 400, () => {}, 0x3a4a50); CTALLY.position.set(0.2, 1.55, -1.585); CTALLY.material.transparent = true;
const tallyDraw = (c, W, H, n) => { c.clearRect(0, 0, W, H); c.strokeStyle = 'rgba(235,235,225,0.85)'; c.lineWidth = 7; c.lineCap = 'round'; for (let i = 0; i < n; i++) { const g5 = Math.floor(i / 5), k = i % 5, gx = 30 + (g5 % 6) * 95, gy = 40 + Math.floor(g5 / 6) * 88;
  c.beginPath(); if (k < 4) { c.moveTo(gx + k * 16, gy + Math.sin(i) * 3); c.lineTo(gx + k * 16 + 2, gy + 62); } else { c.moveTo(gx - 6, gy + 50); c.lineTo(gx + 64, gy + 10); } c.stroke(); } };
const CBULB = lamp(0.07, 0xfff0c8, 2.4, cell); CBULB.position.set(0, 3.05, 0); { const cg = inked(new THREE.CylinderGeometry(0.1, 0.1, 0.16, 8, 1, true), toon(0x2a2e36, { wireframe: true }), 1.0, cell); cg.position.set(0, 3.03, 0); }
const CBL = new THREE.PointLight(0xfff0d0, 4, 7, 1.6); CBL.position.set(0, 2.8, 0.2); cell.add(CBL);
const CWL = new THREE.PointLight(0xbfe0ff, 3, 6, 1.4); CWL.position.set(0.5, 2.2, -1.2); cell.add(CWL);
// corridor floor + a corridor lamp outside the bars
mkFloor(cell, 8, 3, 0x4a4e52, 'tile', 0.9).position.z = 3.0;

// =====================================================================
// NIGHT: a street corner with a payphone, a motel sign and a street lamp (hook + life on the run)
// =====================================================================
const night = mkSet('night');
mkFloor(night, 14, 4, 0x55555e, 'tile', 1.2).position.z = 0.6; { const r = mkFloor(night, 30, 12, 0x1c1c24, 'board', 6); r.position.z = 8.5; }
const brickTex = (() => { const T = canvasTex(512, 512), c = T.x; c.fillStyle = '#3a1c18'; c.fillRect(0, 0, 512, 512); for (let y = 0; y < 16; y++) for (let x = 0; x < 9; x++) { const ox = (y % 2) * 28; c.fillStyle = `hsl(${8 + rnd(x + y * 9) * 10}, ${40 + rnd(x * 3 + y) * 15}%, ${30 + rnd(x * 7 + y * 3) * 12}%)`; c.fillRect(x * 58 - ox + 3, y * 32 + 3, 52, 26); } T.t.wrapS = T.t.wrapT = THREE.RepeatWrapping; T.t.repeat.set(5, 2); T.t.needsUpdate = true; return T; })();
{ const w = new THREE.Mesh(new THREE.PlaneGeometry(14, 5), toon(0xffffff, { map: brickTex.t })); w.position.set(0, 2.5, -1.4); night.add(w); }
const NPHONE = mkPayphone(night, 0x2a4a8a); NPHONE.position.set(0.35, 1.25, -1.4);
box(0.7, 1.0, 0.05, 0x8a8e98, 1.02, night).position.set(0.35, 1.45, -1.38); // the steel back plate
const NLAMP = new THREE.Group(); night.add(NLAMP); NLAMP.position.set(-1.7, 0, 0.4); cyl(0.05, 0.07, 4.2, 0x2a2e36, NLAMP, 10).position.y = 2.1; { const arm = box(0.9, 0.06, 0.06, 0x2a2e36, 1.05, NLAMP); arm.position.set(0.42, 4.15, 0); const hd = box(0.4, 0.12, 0.22, 0x2a2e36, 1.05, NLAMP); hd.position.set(0.8, 4.1, 0); const gl = new THREE.Mesh(new THREE.PlaneGeometry(0.34, 0.16), glowMat(0xffd890, 2.6)); gl.rotation.x = Math.PI / 2; gl.position.set(0.8, 4.03, 0); NLAMP.add(gl); }
const NSH = shaft(night, 2.4, 4.2, 0xffd890, 0.12); NSH.position.set(-0.9, 2.0, 0.4);
const NLL = new THREE.PointLight(0xffc878, 18, 9, 1.4); NLL.position.set(-0.9, 3.8, 0.6); night.add(NLL);
const NSIGN = boardMesh(night, 1.9, 0.85, 760, 340, (c, W, H) => { pill(c, 10, 10, W - 20, H - 20, '#140810', '#ff3b8a', 12); c.font = '700 150px Space Grotesk'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.shadowColor = '#ff3b8a'; c.shadowBlur = 30; c.fillStyle = '#ff7ab8'; c.fillText('MOTEL', W / 2, H * 0.42); c.font = '700 60px Space Grotesk'; c.fillStyle = '#7affd8'; c.shadowColor = '#3dffc0'; c.fillText('VACANCY', W / 2, H * 0.8); });
NSIGN.position.set(1.9, 3.2, -1.33); NSIGN.material.color.setScalar(1.5);
const NSL = new THREE.PointLight(0xff4aa0, 6, 6, 1.4); NSL.position.set(1.9, 3.0, -0.6); night.add(NSL);
const NCAN = cyl(0.25, 0.22, 0.8, 0x3a4a3a, night, 14); NCAN.position.set(2.6, 0.4, -0.9);
const NRAIN = mkSnow(night, 260, [-5, 0, -1.2, 5, 6, 4], 0.02, 0x9ab8ff);
const NRINGS = mkRings(night, 0xC6FF3D, 6);
const NBRICK = mkBrick(night); NBRICK.visible = false; const NCLONES = [mkBrick(night, 0x3a2a4a), mkBrick(night, 0x2a3a4a)]; NCLONES.forEach(g => { g.visible = false; g.scr.material.color.setRGB(2.4, 0.6, 2.4); });
const NBAG = duffel(night); NBAG.visible = false;
for (let i = 0; i < 3; i++) { const car = new THREE.Group(); night.add(car); car.position.set(-6 + i * 6.5, 0, 6 + i * 1.5); box(3.6, 0.7, 1.6, [0x6a2a2a, 0x2a4a6a, 0x4a4a52][i], 1.02, car).position.y = 0.55; box(2.0, 0.55, 1.45, 0x1a1e28, 1.02, car).position.set(-0.2, 1.15, 0); for (const x of [-1.2, 1.2]) for (const z of [-0.8, 0.8]) { const w = cyl(0.3, 0.3, 0.2, 0x15151a, car, 14); w.rotation.x = Math.PI / 2; w.position.set(x, 0.3, z); } const tl = new THREE.Mesh(new THREE.PlaneGeometry(0.2, 0.1), glowMat(0xff2a2a, 2)); tl.position.set(-1.81, 0.7, 0.55); tl.rotation.y = -Math.PI / 2; car.add(tl); }

// =====================================================================
// STREET: Los Angeles in the 1970s, golden hour (the bus, the depot, the dumpster)
// =====================================================================
const street = mkSet('street');
{ const r = mkFloor(street, 60, 8, 0x3a3a40, 'board', 8); r.position.z = 3.2; const sw = mkFloor(street, 60, 3.2, 0xb8aa98, 'tile', 1.4); sw.position.set(0, 0.012, -0.6); box(60, 0.14, 0.2, 0x9a8e7e, 1.0, street).position.set(0, 0.07, 0.98);
  for (let i = 0; i < 12; i++) { const m = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 0.12), flat(0xe8d070)); m.rotation.x = -Math.PI / 2; m.position.set(-27 + i * 5, 0.01, 4.6); street.add(m); } }
const shopFront = (x, w, h, col, name, awn) => { const g = new THREE.Group(); street.add(g); g.position.set(x, 0, -2.2); box(w, h, 2.0, col, 1.01, g).position.set(0, h / 2, -1.0);
  const sg = labelPlane(name, '#fff4d8', 92, 1024, 180, Math.min(w * 0.86, 3.6), 0.62, '#2a1a14', '#e8b04a'); sg.position.set(0, h - 0.6, 0.02); g.add(sg);
  for (const sx of [-1, 1]) { const wdw = new THREE.Mesh(new THREE.PlaneGeometry(w * 0.3, 1.4), flat(0x3a5a7a)); wdw.material.color.setRGB(0.35, 0.55, 0.7); wdw.position.set(sx * w * 0.27, 1.35, 0.015); g.add(wdw); }
  box(0.9, 2.1, 0.05, darker(col, 0.6), 1.02, g).position.set(0, 1.05, 0.02); if (awn) { const a = box(w * 0.9, 0.08, 1.0, awn, 1.02, g); a.position.set(0, h - 1.15, 0.45); a.rotation.x = 0.25; } return g; };
shopFront(-9.2, 5.2, 4.4, 0xd8b88a, 'DINER', 0xc8402e); const DEPOT = shopFront(-3.4, 6.0, 5.0, 0x8aa0b0, 'BUS DEPOT', 0x2a4a7a); shopFront(3.4, 5.6, 3.8, 0xe8c8a0, 'MARKET', 0x3a8a5a); shopFront(9.2, 5.0, 4.6, 0xc89a7a, 'RECORDS', 0x6a3a8a);
// the ticket window at the depot
const TKW = new THREE.Group(); DEPOT.add(TKW); TKW.position.set(1.6, 0, 0.02); box(1.4, 0.95, 0.5, 0x6a4a32, 1.03, TKW).position.set(0, 0.48, 0.25); { const s = labelPlane('TICKETS', '#ffd24a', 80, 512, 128, 1.1, 0.28, '#1a1410'); s.position.set(0, 2.25, 0.01); TKW.add(s); const gl = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 0.9), flat(0x2a3a4a)); gl.material.color.setRGB(0.3, 0.42, 0.5); gl.position.set(0, 1.5, 0.005); TKW.add(gl); }
const palm = (x, z, h = 7, s = 1) => { const g = new THREE.Group(); street.add(g); g.position.set(x, 0, z); for (let i = 0; i < 9; i++) { const sg = cyl(0.13 - i * 0.005, 0.15 - i * 0.005, h / 9 + 0.02, 0x8a6a4a, g, 10); sg.position.set(Math.sin(i * 0.3) * 0.08 * i, (i + 0.5) * h / 9, 0); sg.rotation.z = -0.04 * i; }
  const top = new THREE.Group(); top.position.set(0.55, h, 0); g.add(top); for (let i = 0; i < 8; i++) { const lf = inked(new THREE.ConeGeometry(0.22, 2.2, 4, 1), toon(i % 2 ? 0x3f7a3a : 0x4f8e42, { flatShading: true }), 1.05, top); lf.geometry; lf.rotation.set(0, i * 0.785, 1.95); lf.position.set(Math.cos(i * 0.785) * 0.7, -0.25, -Math.sin(i * 0.785) * 0.7); lf.scale.set(1, 1, 0.25); } g.top = top; g.scale.setScalar(s); return g; };
const PALMS = [palm(-12.5, -2.0), palm(-6.2, -2.0, 7.5), palm(0.4, -1.5, 6.5), palm(6.4, -1.6, 8), palm(12.6, -2.0, 7)];
const SSTOP = new THREE.Group(); street.add(SSTOP); SSTOP.position.set(1.3, 0, 0.5); cyl(0.035, 0.035, 2.6, 0x8a8e98, SSTOP, 8).position.y = 1.3; { const s = labelPlane('BUS\nSTOP', '#ffffff', 70, 256, 256, 0.5, 0.5, '#2a4a8a', '#ffffff'); s.position.set(0, 2.55, 0.04); SSTOP.add(s); const s2 = s.clone(); s2.rotation.y = Math.PI; s2.position.z = -0.04; SSTOP.add(s2); }
const BENCH = box(1.6, 0.08, 0.45, 0x8a6a4a, 1.04, street); BENCH.position.set(2.6, 0.45, -0.3); for (const x of [-0.7, 0.7]) box(0.06, 0.45, 0.4, 0x3a3a40, 1.05, street).position.set(2.6 + x, 0.22, -0.3);
const BUS = mkBus(street, 0xf2c230, 'LINE 5'); BUS.rotation.y = Math.PI; BUS.position.set(3.5, 0, 2.15);
const DUMP = new THREE.Group(); street.add(DUMP); DUMP.position.set(-6.6, 0, -1.25); box(1.8, 1.1, 1.0, 0x2f6a3a, 1.02, DUMP).position.y = 0.7; for (const x of [-0.75, 0.75]) cyl(0.08, 0.08, 0.1, 0x15151a, DUMP, 10).position.set(x, 0.08, 0.4);
const DLID = new THREE.Group(); DUMP.add(DLID); DLID.position.set(0, 1.25, -0.5); box(1.84, 0.06, 1.04, 0x245a2e, 1.02, DLID).position.set(0, 0, 0.52); DLID.rotation.x = -1.9;
{ const s = labelPlane('DEPOT', '#ffffff', 60, 256, 96, 0.6, 0.22); s.position.set(0, 0.75, 0.505); DUMP.add(s); }
const DSLIPS = [...Array(14)].map((_, i) => { const m = mkSlip(street, 0); m.visible = false; return m; }); const SLIPHAND = mkSlip(KID.hands[0], 0); SLIPHAND.position.set(0, -0.1, 0.06); SLIPHAND.rotation.set(-0.3, 0, 0.1); SLIPHAND.visible = false;
const PUNCH = mkPunch(KID.hands[1]); PUNCH.position.set(0, -0.08, 0.06); PUNCH.rotation.set(-0.4, 0, 0); PUNCH.visible = false;
const SSUN = lamp(1.6, 0xffd890, 2.0, street); SSUN.position.set(-30, 9, -40);
const SCARS = [0, 1].map(i => { const car = new THREE.Group(); street.add(car); box(4.2, 0.7, 1.8, [0x8a3a2a, 0x3a6a8a][i], 1.02, car).position.y = 0.55; box(2.2, 0.55, 1.6, 0x2a3a4a, 1.02, car).position.set(-0.2, 1.15, 0); for (const x of [-1.4, 1.4]) for (const z of [-0.85, 0.85]) { const w = cyl(0.32, 0.32, 0.2, 0x15151a, car, 14); w.rotation.x = Math.PI / 2; w.position.set(x, 0.32, z); } return car; });
const SWALK = [0, 1, 2].map(i => CROWD[i]);
const SPUFF = [...Array(8)].map(() => { const m = ball(0.18, 0x9a9aa4, street); m.visible = false; return m; });

// =====================================================================
// HOME: his 1980s room (desk facing the camera, terminal at his left, desk phone at his right, window on the right wall)
// =====================================================================
const home = mkSet('home');
mkFloor(home, 7, 7, 0x6a4a36, 'board', 1.4); mkWall(home, 5.0, 3.0, 0, 1.5, -2.0, 0, 0x3a5a6a); mkWall(home, 5.0, 3.0, -2.4, 1.5, 0.3, Math.PI / 2, 0x46607a); mkWall(home, 5.0, 3.0, 2.3, 1.5, 0.3, -Math.PI / 2, 0x46607a, [-0.4, 0.9, 2.3]);
const poster = (parent, x, y, z, ry, w, h, draw) => { const p = paperMesh(parent, w, h, Math.round(w * 400), Math.round(h * 400), draw); p.position.set(x, y, z); p.rotation.y = ry; return p; };
poster(home, -1.1, 1.85, -1.98, 0, 0.7, 1.0, (c, W, H) => { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#1a0a3a'); g.addColorStop(1, '#ff4a8a'); c.fillStyle = g; c.fillRect(0, 0, W, H); c.strokeStyle = '#3de8ff'; c.lineWidth = 3; for (let i = 0; i < 9; i++) { c.beginPath(); c.moveTo(0, H * 0.62 + i * i * 4); c.lineTo(W, H * 0.62 + i * i * 4); c.stroke(); } c.fillStyle = '#ffd24a'; c.beginPath(); c.arc(W / 2, H * 0.5, W * 0.25, Math.PI, 0); c.fill(); TXN(c, 'NEON NIGHTS', W / 2, H * 0.12, W * 0.12, '#fff'); });
poster(home, 1.05, 1.95, -1.98, 0, 0.6, 0.8, (c, W, H) => { c.fillStyle = '#0a0a18'; c.fillRect(0, 0, W, H); for (let i = 0; i < 60; i++) { c.fillStyle = '#fff'; c.fillRect(rnd(i) * W, rnd(i + 9) * H, 2, 2); } c.fillStyle = '#c8643a'; c.beginPath(); c.arc(W * 0.5, H * 0.55, W * 0.28, 0, 7); c.fill(); TXN(c, 'SPACE', W / 2, H * 0.12, W * 0.14, '#ffd24a'); });
const HDESK = new THREE.Group(); home.add(HDESK); HDESK.position.set(0, 0, -0.75);
box(1.7, 0.06, 0.75, 0x7a5236, 1.03, HDESK).position.set(0, 0.74, 0); for (const [x, z] of [[-0.8, -0.32], [0.8, -0.32], [-0.8, 0.32], [0.8, 0.32]]) box(0.05, 0.74, 0.05, 0x3a2a20, 1.06, HDESK).position.set(x, 0.37, z);
const HTERM = mkTerminal(HDESK, 0xd8d0bc, 0.34, 0.26); HTERM.position.set(-0.52, 0.77, -0.05); HTERM.rotation.y = 2.0;
const HPHONE = mkDeskPhone(HDESK, 0xc8402e); HPHONE.position.set(0.45, 0.77, 0.05); HPHONE.rotation.y = -2.6;
const HLAMPL = new THREE.PointLight(0xffc878, 6, 5, 1.5); HLAMPL.position.set(0.7, 1.5, -0.6); home.add(HLAMPL); { const lp = new THREE.Group(); HDESK.add(lp); lp.position.set(0.75, 0.77, -0.25); cyl(0.08, 0.1, 0.03, 0x2a2a30, lp, 12); cyl(0.012, 0.012, 0.42, 0x2a2a30, lp, 6).position.y = 0.21; const sh = cyl(0.05, 0.12, 0.13, 0x2a6a5a, lp, 14); sh.position.y = 0.45; const b = lamp(0.035, 0xfff0c8, 2.4, lp); b.position.y = 0.4; }
const HCHAIR = mkChair(home, 0, -1.25, 0, 0x3a3a44);
const HWIN = new THREE.Group(); home.add(HWIN); HWIN.position.set(2.29, 1.65, 0.55); HWIN.rotation.y = -Math.PI / 2; { const sky = new THREE.Mesh(new THREE.PlaneGeometry(1.4, 1.3), flat(0x0a1430)); sky.position.z = -0.25; HWIN.add(sky); }
const HBLINDS = []; for (let i = 0; i < 10; i++) { const s = box(1.32, 0.012, 0.09, 0xe8e0cc, 1.02, HWIN); s.position.set(0, 0.58 - i * 0.125, 0.05); HBLINDS.push(s); }
const HSIREN = new THREE.PointLight(0xff2a3a, 0, 6, 1.2); HSIREN.position.set(3.0, 1.6, 0.6); home.add(HSIREN);
const HBED = box(1.0, 0.45, 1.9, 0x3a5a8a, 1.02, home); HBED.position.set(1.65, 0.22, -0.85);
const HCURT = new THREE.Group(); HWIN.add(HCURT); { for (let i = 0; i < 4; i++) { const c = box(0.18, 1.6, 0.03, 0x8a3a3a, 1.04, HCURT); c.position.set(-0.75 + (i % 2) * 0.12, -0.05, 0.12); } }
const HBRICK = mkBrick(home); HBRICK.visible = false;

// =====================================================================
// CORP: a company office in daylight (the worker answers the phone; sticky note on her monitor)
// =====================================================================
const corp = mkSet('corp');
mkFloor(corp, 8, 7, 0x6a7078, 'tile', 0.8); mkWall(corp, 6.0, 3.0, 0, 1.5, -2.0, 0, 0xd8d0c0); mkWall(corp, 6, 3, -2.6, 1.5, 0.5, Math.PI / 2, 0xc8c0b0);
const CWINS = new THREE.Group(); corp.add(CWINS); CWINS.position.set(0.3, 1.75, -1.98); { const sk = new THREE.Mesh(new THREE.PlaneGeometry(3.4, 1.6), flat(0x9ad0f0)); CWINS.add(sk); for (let i = 0; i < 9; i++) { const b = new THREE.Mesh(new THREE.PlaneGeometry(0.3, 0.4 + rnd(i) * 0.9), flat(0x6a8aa8)); b.position.set(-1.5 + i * 0.37, -0.8 + (0.2 + rnd(i) * 0.45), 0.005); CWINS.add(b); } for (let i = 0; i < 12; i++) box(3.4, 0.015, 0.06, 0xf2f0ea, 1.0, CWINS).position.set(0, 0.78 - i * 0.135, 0.04); }
const ODESK = new THREE.Group(); corp.add(ODESK); ODESK.position.set(0, 0, -0.55);
box(1.6, 0.06, 0.75, 0xe8e4dc, 1.03, ODESK).position.set(0, 0.74, 0); box(1.55, 0.7, 0.04, 0x9aa0aa, 1.02, ODESK).position.set(0, 0.38, 0.34);
const OMON = mkTerminal(ODESK, 0xe8e0d0, 0.36, 0.27, false); OMON.position.set(-0.48, 0.77, -0.08); OMON.rotation.y = 2.0;
const OSTICK = paperMesh(OMON, 0.1, 0.1, 128, 128, (c, W, H) => { c.fillStyle = '#ffe85a'; c.fillRect(0, 0, W, H); c.font = '700 22px Space Grotesk'; c.textAlign = 'center'; c.fillStyle = '#2a2a6a'; c.fillText('PASS:', 64, 40); c.fillText('••••••', 64, 80); }, 0xffe85a); OSTICK.position.set(0.25, 0.42, 0.03); OSTICK.rotation.z = -0.15;
const OPHONE = mkDeskPhone(ODESK, 0xe8e0d0); OPHONE.position.set(0.48, 0.77, 0.05); OPHONE.rotation.y = -2.6;
mkChair(corp, 0, -1.05, 0, 0x2a3a5a);
const OPLANT = new THREE.Group(); corp.add(OPLANT); OPLANT.position.set(1.7, 0, -1.4); cyl(0.2, 0.16, 0.4, 0xc8643a, OPLANT, 14).position.y = 0.2; for (let i = 0; i < 7; i++) { const l = inked(new THREE.ConeGeometry(0.08, 0.7, 5), toon(0x3f8a3a, { flatShading: true }), 1.06, OPLANT); l.position.set(Math.sin(i * 0.9) * 0.1, 0.7, Math.cos(i * 0.9) * 0.1); l.rotation.set(Math.cos(i * 0.9) * 0.5, 0, -Math.sin(i * 0.9) * 0.5); }
const OCAB = box(0.5, 1.3, 0.6, 0x8a909a, 1.02, corp); OCAB.position.set(-1.9, 0.65, -1.5);
const OCUBE = box(2.2, 1.4, 0.05, 0x5a6a8a, 1.02, corp); OCUBE.position.set(-2.0, 0.7, 0.6);
const OL = new THREE.PointLight(0xfff4e0, 6, 7, 1.4); OL.position.set(0.2, 2.6, 0.6); corp.add(OL);
const OBUB = boardMesh(null, 1, 1, 10, 10, () => {});

// =====================================================================
// NET: inside the networks (three company towers in a dark void, data packets flowing to his laptop)
// =====================================================================
const net = mkSet('net');
const gridTex = (() => { const T = canvasTex(512, 512), c = T.x; c.fillStyle = '#04060e'; c.fillRect(0, 0, 512, 512); c.strokeStyle = '#1a4a6a'; c.lineWidth = 3; for (let i = 0; i <= 8; i++) { c.beginPath(); c.moveTo(i * 64, 0); c.lineTo(i * 64, 512); c.stroke(); c.beginPath(); c.moveTo(0, i * 64); c.lineTo(512, i * 64); c.stroke(); } T.t.wrapS = T.t.wrapT = THREE.RepeatWrapping; T.t.repeat.set(20, 20); T.t.needsUpdate = true; return T; })();
{ const f = new THREE.Mesh(new THREE.PlaneGeometry(80, 80), flat(0xffffff, { map: gridTex.t })); f.rotation.x = -Math.PI / 2; f.material.color.setScalar(1.4); net.add(f); }
const towerTex = (col, seed) => { const T = canvasTex(256, 768), c = T.x; c.fillStyle = '#060a14'; c.fillRect(0, 0, 256, 768); c.font = '500 22px "JetBrains Mono"'; for (let y = 0; y < 40; y++) for (let x = 0; x < 9; x++) if (rnd(x + y * 9 + seed) < 0.55) { c.fillStyle = rnd(x * 3 + y + seed) < 0.12 ? '#ffffff' : col; c.fillText(rnd(x + y + seed * 3) < 0.5 ? '1' : '0', 14 + x * 26, 22 + y * 19); } T.t.needsUpdate = true; return T; };
const TOWERS = [['MOTOROLA', '#3de8ff', -2.4, 0], ['NOKIA', '#C6FF3D', 0, 1], ['SUN', '#ffb02e', 2.4, 2]].map(([n, col, x, s]) => { const g = new THREE.Group(); net.add(g); g.position.set(x, 0, -6 - (s === 1 ? 1 : 0)); const h = 6.5 + s * 0.6;
  box(1.4, h, 1.4, 0x0c1220, 1.02, g).position.y = h / 2; const T = towerTex(col, s * 50); for (let k = 0; k < 4; k++) { const f = new THREE.Mesh(new THREE.PlaneGeometry(1.3, h - 0.3), texMat(T)); f.material.color.setScalar(1.6); f.rotation.y = k * Math.PI / 2; f.position.set(Math.sin(k * Math.PI / 2) * 0.71, h / 2, Math.cos(k * Math.PI / 2) * 0.71); g.add(f); }
  const lb = labelPlane(n, col, 110, 1024, 180, 2.4, 0.42, 'rgba(4,8,16,0.92)', col); lb.position.set(0, h + 0.5, 0.2); g.add(lb); g.lb = lb; const L = new THREE.PointLight(new THREE.Color(col), 6, 8, 1.4); L.position.set(0, 2, 1.5); g.add(L); g.h = h; g.col = col; return g; });
box(0.6, 0.5, 0.42, 0x2a2e3a, 1.03, net).position.set(0, 0.25, 0.3); box(0.5, 0.45, 0.45, 0x2a2e3a, 1.03, net).position.set(0, 0.225, 0.95); const NLAP = laptop(net, 640, 400, 0x5a5e68); NLAP.position.set(0, 0.5, 0.35); NLAP.rotation.y = 0;
const NLAPL = new THREE.PointLight(0x7ae8ff, 5, 4, 1.4); NLAPL.position.set(0, 0.6, 0.0); net.add(NLAPL);
// data packets: three streams of glowing dots from each tower to the laptop (pure function of time)
const PKN = 240, pkPos = new Float32Array(PKN * 3), pkCol = new Float32Array(PKN * 3); const pkG = new THREE.BufferGeometry(); pkG.setAttribute('position', new THREE.BufferAttribute(pkPos, 3)); pkG.setAttribute('color', new THREE.BufferAttribute(pkCol, 3));
const PK = new THREE.Points(pkG, new THREE.PointsMaterial({ size: 0.09, vertexColors: true, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, toneMapped: false, sizeAttenuation: true, map: (() => { const T = canvasTex(64, 64), c = T.x, gr = c.createRadialGradient(32, 32, 0, 32, 32, 32); gr.addColorStop(0, '#fff'); gr.addColorStop(0.4, 'rgba(255,255,255,0.8)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); c.fillStyle = gr; c.fillRect(0, 0, 64, 64); T.t.needsUpdate = true; return T.t; })() }));
PK.frustumCulled = false; PK.userData.noShadow = true; net.add(PK);
const pkUpd = (t, k = 1) => { const cc = new THREE.Color(); for (let i = 0; i < PKN; i++) { const tw = TOWERS[i % 3], u = ((rnd(i) + t * (0.35 + 0.2 * rnd(i + 4))) % 1), A = new THREE.Vector3(tw.position.x, tw.h * (0.35 + 0.5 * rnd(i + 7)), tw.position.z + 0.75), B = new THREE.Vector3(0, 0.25, 0.25), m = A.clone().lerp(B, u);
  m.y += Math.sin(u * Math.PI) * 1.2; m.x += 0.15 * Math.sin(u * 9 + i); pkPos.set([m.x, m.y, m.z], i * 3); cc.set(tw.col).multiplyScalar(1.8 * k * Math.min(1, u * 6, (1 - u) * 8)); pkCol.set([cc.r, cc.g, cc.b], i * 3); } pkG.attributes.position.needsUpdate = true; pkG.attributes.color.needsUpdate = true; };
const NRAIN2 = mkCodeRain(net, 200, [-8, 0, -14, 8, 12, -4], 0x3de8ff, 0.14);

// =====================================================================
// MAP: a dot map of the United States on the floor of a dark room (the trace to Raleigh)
// =====================================================================
const map = mkSet('map');
await landDots();
const USM = dotMapTex([-126, -66], [24, 50], 1800, 780, { step: 12, col: '#2a5a8a', bg: '#040814', lakes: true });
const MAPW = 7.2, MAPH = MAPW * 780 / 1800; const MAPM = new THREE.Mesh(new THREE.PlaneGeometry(MAPW, MAPH), texMat(USM.T)); MAPM.rotation.x = -Math.PI / 2; MAPM.material.color.setScalar(1.5); map.add(MAPM);
const MXY = (lo, la) => { const [u, v] = USM.xy(lo, la); return new THREE.Vector3((u - 0.5) * MAPW, 0.02, (v - 0.5) * MAPH); };
const PSJ = MXY(-121.9, 37.3), PSD = MXY(-117.2, 32.7), PRAL = MXY(-78.64, 35.78);
const pin = (p, col) => { const g = new THREE.Group(); map.add(g); g.position.copy(p); const c = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.0, 0.25, 12), glowMat(new THREE.Color(col), 2)); c.position.y = 0.14; g.add(c); const r = new THREE.Mesh(new THREE.RingGeometry(0.08, 0.11, 28), glowMat(new THREE.Color(col), 1.8)); r.rotation.x = -Math.PI / 2; r.position.y = 0.01; g.add(r); return g; };
const PIN1 = pin(PSJ, '#C6FF3D'), PIN2 = pin(PRAL, '#ff3b50');
const MLAB = [['SAN JOSE', PSJ, LIME], ['RALEIGH, NC', PRAL, REDC]].map(([n, p, col]) => { const l = labelPlane(n, col, 96, 900, 170, 1.5, 0.28, 'rgba(4,8,20,0.9)', col); l.position.set(p.x, 0.5, p.z - 0.3); map.add(l); return l; });
const MARC = new THREE.Mesh(new THREE.BufferGeometry(), new THREE.MeshBasicMaterial({ color: 0xC6FF3D, toneMapped: false })); MARC.material.color.multiplyScalar(2); map.add(MARC); let marcK = -1;
const arcAt = u => { const p = PSJ.clone().lerp(PRAL, u); p.y = 0.03 + Math.sin(u * Math.PI) * 1.4; return p; };
const arcUpd = k => { const kk = Math.round(k * 60); if (kk === marcK) return; marcK = kk; MARC.visible = kk > 0; if (!kk) return; const pts = []; for (let i = 0; i <= kk; i++) pts.push(arcAt(i / 60)); MARC.geometry.dispose(); MARC.geometry = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts.length > 1 ? pts : [pts[0], pts[0].clone().add(V3(0, 0.001, 0))]), Math.max(2, kk * 2), 0.025, 6, false); };
const MRINGS = mkRings(map, 0xff3b50, 6); MRINGS.position.copy(PRAL).add(V3(0, 0.05, 0));
const MHEAD = lamp(0.06, 0xffffff, 2.5, map);

// =====================================================================
// XMAS: the security expert's living room, Christmas Day (tree, presents, his computer)
// =====================================================================
const xmas = mkSet('xmas');
mkFloor(xmas, 8, 7, 0x7a5236, 'board', 1.3); mkWall(xmas, 6, 3, 0, 1.5, -2.0, 0, 0x6a3a3a); mkWall(xmas, 6, 3, -2.6, 1.5, 0.5, Math.PI / 2, 0x5a3434); mkWall(xmas, 6, 3, 2.6, 1.5, 0.5, -Math.PI / 2, 0x5a3434);
const XWIN = new THREE.Group(); xmas.add(XWIN); XWIN.position.set(0.9, 1.75, -1.98); { const T = canvasTex(512, 384), c = T.x; const g = c.createLinearGradient(0, 0, 0, 384); g.addColorStop(0, '#0a1030'); g.addColorStop(1, '#2a3a6a'); c.fillStyle = g; c.fillRect(0, 0, 512, 384); c.fillStyle = '#0a0a14'; for (let i = 0; i < 3; i++) { const x = 90 + i * 160; c.fillRect(x, 160, 10, 224); for (let k = 0; k < 7; k++) { c.beginPath(); c.ellipse(x + 5 + Math.cos(k) * 40, 160 + Math.sin(k) * 14, 48, 9, k * 0.9, 0, 7); c.fill(); } } c.fillStyle = '#f4f0d8'; c.beginPath(); c.arc(440, 70, 24, 0, 7); c.fill(); T.t.needsUpdate = true; XWIN.add(new THREE.Mesh(new THREE.PlaneGeometry(1.6, 1.2), texMat(T)));
  for (const [w, h, x, y] of [[1.72, 0.07, 0, 0.63], [1.72, 0.07, 0, -0.63], [0.07, 1.3, -0.83, 0], [0.07, 1.3, 0.83, 0], [0.05, 1.2, 0, 0]]) box(w, h, 0.07, 0xf2f0ea, 1.02, XWIN).position.set(x, y, 0.035); }
const XTREE = new THREE.Group(); xmas.add(XTREE); XTREE.position.set(-1.45, 0, -1.2); cyl(0.07, 0.09, 0.4, 0x5a3a22, XTREE, 8).position.y = 0.2; [[0.75, 0.9, 0.85], [0.6, 0.8, 1.4], [0.45, 0.7, 1.9], [0.28, 0.55, 2.35]].forEach(([r, h, y]) => { const c = inked(new THREE.ConeGeometry(r, h, 10), toon(0x2f7a3a, { flatShading: true }), 1.04, XTREE); c.position.y = y; });
const XLIGHTS = []; for (let i = 0; i < 34; i++) { const y = 0.55 + i * 0.058, r = 0.72 * (1 - (y - 0.4) / 2.4) + 0.04, a = i * 2.4; const m = new THREE.Mesh(new THREE.SphereGeometry(0.03, 8, 6), glowMat(new THREE.Color(['#ff3b50', '#ffd24a', '#3de8ff', '#C6FF3D', '#ff7ab8'][i % 5]), 2.2)); m.position.set(Math.cos(a) * r, y, Math.sin(a) * r); XTREE.add(m); XLIGHTS.push(m); }
{ const st = lamp(0.09, 0xffe070, 2.6, XTREE); st.position.y = 2.68; } const XTL = new THREE.PointLight(0xffc070, 5, 5, 1.4); XTL.position.set(-1.2, 1.5, -0.6); xmas.add(XTL);
const XGIFTS = [[-0.9, -0.75, 0xc8402e], [-1.9, -0.7, 0x3a6a9a], [-1.3, -0.5, 0xe8c048]].map(([x, z, c], i) => { const g = box(0.35 + i * 0.06, 0.28 + i * 0.05, 0.3, c, 1.04, xmas); g.position.set(x, 0.15 + i * 0.025, z); box(0.06, 0.3 + i * 0.05, 0.32, 0xf2f0ea, 1.04, xmas).position.set(x, 0.15 + i * 0.025, z); return g; });
const XDESK = new THREE.Group(); xmas.add(XDESK); XDESK.position.set(0.85, 0, -0.55); box(1.5, 0.06, 0.7, 0x4a3226, 1.03, XDESK).position.set(0, 0.74, 0); for (const [x, z] of [[-0.7, -0.3], [0.7, -0.3], [-0.7, 0.3], [0.7, 0.3]]) box(0.05, 0.74, 0.05, 0x2a2018, 1.06, XDESK).position.set(x, 0.37, z);
const XTERM = mkTerminal(XDESK, 0xe0dccc, 0.4, 0.3); XTERM.position.set(-0.45, 0.77, -0.05); XTERM.rotation.y = 1.7;
mkChair(xmas, 0.85, -1.05, 0, 0x2a2a30);
const XMUG = mug(xmas, 0xf2f0ea); XMUG.scale.setScalar(1.3);
const XSCRL = new THREE.PointLight(0x7ae8ff, 4, 4, 1.4); XSCRL.position.set(0.6, 1.3, -0.2); xmas.add(XSCRL);
const XSOCKS = [0, 1].map(i => { const s = box(0.14, 0.3, 0.05, i ? 0xf2f0ea : 0xc8402e, 1.05, xmas); s.position.set(-2.57, 1.4, -0.4 + i * 0.4); s.rotation.y = Math.PI / 2; return s; });

// =====================================================================
// RALEIGH: an apartment complex at night (outside walkway, door 202 with a real room behind it, the tracking van)
// =====================================================================
const ral = mkSet('raleigh');
mkFloor(ral, 40, 30, 0x2a2a32, 'board', 6).position.z = 6;
const RW = 14, RFL = 2.9; // building along x, front at z = -3
const winTex = (lit, seed) => { const T = canvasTex(1024, 256), c = T.x; c.fillStyle = '#6a5a52'; c.fillRect(0, 0, 1024, 256); for (let i = 0; i < 8; i++) { const x = 20 + i * 126; if (i % 2 === 0) { c.fillStyle = '#3a2a24'; c.fillRect(x + 10, 40, 60, 210); c.fillStyle = '#d8c090'; c.font = '700 22px Space Grotesk'; c.fillText(String(100 + seed * 100 + i / 2 + 1 | 0), x + 22, 30); } else { const on = rnd(i + seed * 7) < lit; c.fillStyle = on ? '#ffd48a' : '#1a1e2a'; c.fillRect(x, 60, 100, 110); c.fillStyle = 'rgba(0,0,0,0.35)'; c.fillRect(x + 48, 60, 4, 110); } } T.t.needsUpdate = true; return T; };
{ const g1 = new THREE.Mesh(new THREE.PlaneGeometry(RW, RFL), toon(0xffffff, { map: winTex(0.6, 1).t })); g1.position.set(0, RFL / 2, -3.0); ral.add(g1); }
const RUP = mkWall(ral, RW, RFL, 0, RFL + RFL / 2, -3.0, 0, 0x6a5a52, [-0.45, 0.45, 2.1]); // upper front wall with a doorway for 202 at x = 0
{ const T = winTex(0.5, 2); const m = new THREE.Mesh(new THREE.PlaneGeometry(RW / 2 - 0.5, RFL * 0.75), toon(0xffffff, { map: T.t })); m.position.set(-RW / 4 - 0.25, RFL + RFL * 0.42, -2.995); ral.add(m); const m2 = m.clone(); m2.position.x = RW / 4 + 0.25; ral.add(m2); }
box(RW, 0.5, 2.2, 0x5a4a42, 1.01, ral).position.set(0, RFL * 2 + 0.25, -4.0); box(RW + 0.4, 0.18, 2.6, 0x2a2228, 1.01, ral).position.set(0, RFL * 2 + 0.55, -3.8);
const RWALK = box(RW, 0.14, 1.3, 0x7a7068, 1.01, ral); RWALK.position.set(0, RFL - 0.07, -2.35); for (let i = 0; i <= 14; i++) cyl(0.025, 0.025, 1.0, 0x2a2a30, ral, 6).position.set(-RW / 2 + i, RFL + 0.5, -1.72); box(RW, 0.05, 0.06, 0x2a2a30, 1.05, ral).position.set(0, RFL + 1.0, -1.72);
for (const x of [-5, 0, 5]) box(0.2, RFL, 0.2, 0x4a4040, 1.03, ral).position.set(x + 0.6, RFL / 2, -1.75);
const RSTAIR = new THREE.Group(); ral.add(RSTAIR); RSTAIR.position.set(RW / 2 + 0.6, 0, -2.35); for (let i = 0; i < 14; i++) box(1.0, 0.1, 0.32, 0x7a7068, 1.03, RSTAIR).position.set(0, (i + 1) * RFL / 14, 3.0 - i * 0.3);
// apartment 202: a small room behind the doorway (desk + glowing monitor + boxes)
const R202 = new THREE.Group(); ral.add(R202); R202.position.set(0, RFL, -3.0); mkFloor(R202, 3, 3, 0x4a4040, 'board', 1).position.z = -1.5; mkWall(R202, 3, 2.6, 0, 1.3, -3.0, 0, 0x3a4a5a); mkWall(R202, 3, 2.6, -1.5, 1.3, -1.5, Math.PI / 2, 0x34424e); mkWall(R202, 3, 2.6, 1.5, 1.3, -1.5, -Math.PI / 2, 0x34424e);
{ const d = box(1.2, 0.06, 0.6, 0x4a3226, 1.03, R202); d.position.set(0.6, 0.74, -2.5); const mon = mkTerminal(R202, 0x2a2a30, 0.34, 0.26, false); mon.position.set(0.6, 0.77, -2.6); R202.mon = mon; for (let i = 0; i < 3; i++) box(0.4, 0.3, 0.35, 0xb89a6a, 1.04, R202).position.set(-0.9, 0.15 + i * 0.3, -2.4 + (i % 2) * 0.05); }
const R202L = new THREE.PointLight(0x7ab8ff, 6, 5, 1.4); R202L.position.set(0.3, 1.4, -1.6); R202.add(R202L);
const RDOOR = new THREE.Group(); ral.add(RDOOR); RDOOR.position.set(-0.45, RFL, -3.0); box(0.9, 2.1, 0.05, 0x8a3a2a, 1.02, RDOOR).position.set(0.45, 1.05, 0.0); { const n = labelPlane('202', '#f2e8c8', 90, 256, 128, 0.26, 0.13); n.position.set(0.45, 1.65, 0.03); RDOOR.add(n); const kn = ball(0.035, 0xd8b04a, RDOOR); kn.position.set(0.78, 1.0, 0.05); }
const RLAMP = new THREE.Group(); ral.add(RLAMP); RLAMP.position.set(-4.5, 0, 2.5); cyl(0.05, 0.07, 5, 0x2a2e36, RLAMP, 10).position.y = 2.5; { const h = lamp(0.18, 0xffd890, 2.2, RLAMP); h.position.y = 5.05; }
const RLL = new THREE.PointLight(0xffc070, 14, 12, 1.4); RLL.position.set(-4.5, 4.8, 2.5); ral.add(RLL);
const RWL = new THREE.PointLight(0xffc890, 4, 6, 1.4); RWL.position.set(0, RFL + 1.9, -2.2); ral.add(RWL); { const bulb = lamp(0.06, 0xfff0c8, 2.4, ral); bulb.position.set(0.7, RFL + 2.3, -2.95); }
const VAN = new THREE.Group(); ral.add(VAN); VAN.position.set(2.8, 0, 3.0); VAN.rotation.y = -0.35; box(4.2, 1.7, 1.9, 0xe8e8ec, 1.02, VAN).position.y = 1.25; box(1.2, 1.0, 1.85, 0xd8d8dc, 1.02, VAN).position.set(2.4, 0.9, 0); for (const x of [-1.4, 1.6]) for (const z of [-0.9, 0.9]) { const w = cyl(0.34, 0.34, 0.22, 0x15151a, VAN, 14); w.rotation.x = Math.PI / 2; w.position.set(x, 0.34, z); }
{ const ws = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 0.6), flat(0x1a2a3a)); ws.position.set(3.01, 1.2, 0); ws.rotation.y = Math.PI / 2; VAN.add(ws); const dr = new THREE.Mesh(new THREE.PlaneGeometry(1.3, 1.4), flat(0x101418)); dr.position.set(-0.2, 1.15, 0.955); VAN.add(dr); const VL = new THREE.PointLight(0x7aff9a, 3, 3, 1.4); VL.position.set(-0.2, 1.3, 0.5); VAN.add(VL); VAN.vl = VL;
  const ant = new THREE.Group(); VAN.add(ant); ant.position.set(-0.8, 2.1, 0); cyl(0.02, 0.02, 0.6, 0x9aa0aa, ant, 6).position.y = 0.3; for (let i = 0; i < 4; i++) { const e = cyl(0.01, 0.01, 0.5 - i * 0.06, 0x9aa0aa, ant, 6); e.rotation.z = Math.PI / 2; e.position.set(0, 0.6, -0.25 + i * 0.16); } VAN.ant = ant; }
const RYAGI = mkYagi(EXPERT.hands[1]); RYAGI.position.set(0, -0.08, 0.06); RYAGI.visible = false;
const RRINGS = mkRings(ral, 0xC6FF3D, 6), RRINGS2 = mkRings(ral, 0x7ae8ff, 5);
const RTREES = [mkTree(ral, 1.3, 3), mkTree(ral, 1.1, 7), mkTree(ral, 1.4, 11)]; RTREES[0].position.set(-8, 0, -1); RTREES[1].position.set(8.4, 0, 0.5); RTREES[2].position.set(-6.5, 0, 6);
const RCARS = [0, 1].map(i => { const car = new THREE.Group(); ral.add(car); car.position.set(-2.5 + i * 7.6, 0, 0.4); box(3.8, 0.7, 1.7, [0x3a3a4a, 0x6a2a2a][i], 1.02, car).position.y = 0.55; box(2.0, 0.55, 1.5, 0x1a1e28, 1.02, car).position.set(-0.2, 1.15, 0); for (const x of [-1.3, 1.3]) for (const z of [-0.85, 0.85]) { const w = cyl(0.3, 0.3, 0.2, 0x15151a, car, 14); w.rotation.x = Math.PI / 2; w.position.set(x, 0.3, z); } return car; });
const RHEAD = new THREE.Group(); EXPERT.skull.add(RHEAD); RHEAD.position.set(0, 0.05, 0); { const bd = inked(new THREE.TorusGeometry(0.29, 0.018, 8, 26, Math.PI), toon(0x23232b), 1.15, RHEAD); bd.rotation.z = 0; bd.position.y = 0.02; for (const sx of [-1, 1]) { const c = cyl(0.07, 0.07, 0.06, 0x23232b, RHEAD, 16); c.rotation.z = Math.PI / 2; c.position.set(sx * 0.29, -0.04, 0); } } RHEAD.visible = false;

// =====================================================================
// COURT: a courtroom (judge's bench, the defence table, the gallery)
// =====================================================================
const court = mkSet('court');
mkFloor(court, 10, 10, 0x6a4a32, 'board', 1.2); mkWall(court, 8, 4, 0, 2, -3.8, 0, 0x7a5236); mkWall(court, 10, 4, -3.4, 2, 0, Math.PI / 2, 0x6a4630); mkWall(court, 10, 4, 3.4, 2, 0, -Math.PI / 2, 0x6a4630);
for (let i = 0; i < 6; i++) box(1.1, 3.4, 0.05, 0x8a5e3e, 1.02, court).position.set(-3 + i * 1.2, 1.9, -3.76);
const CBENCH = box(3.2, 1.3, 0.9, 0x5a3a24, 1.02, court); CBENCH.position.set(0, 0.65, -2.9); box(3.4, 0.08, 1.0, 0x3a2416, 1.03, court).position.set(0, 1.34, -2.9); const CPLAT = box(3.0, 0.5, 1.2, 0x4a3020, 1.02, court); CPLAT.position.set(0, 0.25, -3.25);
{ const s = paperMesh(court, 1.0, 1.0, 400, 400, (c, W, H) => { c.fillStyle = '#c8a050'; c.beginPath(); c.arc(W / 2, H / 2, W * 0.46, 0, 7); c.fill(); c.strokeStyle = '#6a4a1a'; c.lineWidth = 14; c.stroke(); c.fillStyle = '#6a4a1a'; c.fillRect(W / 2 - 6, H * 0.25, 12, H * 0.5); c.fillRect(W * 0.28, H * 0.32, W * 0.44, 10); c.beginPath(); c.arc(W * 0.3, H * 0.5, 40, 0, Math.PI); c.fill(); c.beginPath(); c.arc(W * 0.7, H * 0.5, 40, 0, Math.PI); c.fill(); }, 0x7a5236); s.position.set(0, 2.9, -3.74); }
const CTABLE = box(2.0, 0.06, 0.8, 0x6a4430, 1.03, court); CTABLE.position.set(-0.6, 0.74, -0.9); for (const [x, z] of [[-0.9, -0.35], [0.9, -0.35], [-0.9, 0.35], [0.9, 0.35]]) box(0.05, 0.74, 0.05, 0x3a2416, 1.06, court).position.set(-0.6 + x, 0.37, -0.9 + z);
mkChair(court, -0.9, -0.35, Math.PI, 0x3a2416); mkChair(court, 0.3, -0.35, Math.PI, 0x3a2416);
const CRAIL = new THREE.Group(); court.add(CRAIL); CRAIL.position.set(0, 0, 0.5); box(6.4, 0.08, 0.08, 0x5a3a24, 1.04, CRAIL).position.y = 0.95; for (let i = 0; i < 17; i++) cyl(0.02, 0.025, 0.9, 0x5a3a24, CRAIL, 6).position.set(-3.2 + i * 0.4, 0.45, 0);
const CPEWS = [1.3, 2.4].map(z => { const g = new THREE.Group(); court.add(g); g.position.set(0, 0, z); box(6, 0.08, 0.5, 0x5a3a24, 1.03, g).position.y = 0.45; box(6, 0.6, 0.06, 0x5a3a24, 1.03, g).position.set(0, 0.75, 0.25); return g; });
const CWLS = [-2, 0.5].map(x => { const s = shaft(court, 1.4, 4.5, 0xffe2a8, 0.1); s.position.set(x, 2.2, -1.5); s.rotation.set(0.3, 0, -0.5); return s; });
const CGAVEL = new THREE.Group(); court.add(CGAVEL); cyl(0.04, 0.04, 0.16, 0x3a2416, CGAVEL, 10).rotation.z = Math.PI / 2; cyl(0.012, 0.012, 0.25, 0x5a3a24, CGAVEL, 6).position.set(0, -0.12, 0);

// =====================================================================
// STAGE: a security conference years later (stage, big screen, audience with YES/NO cards)
// =====================================================================
const stage = mkSet('stage');
mkFloor(stage, 20, 20, 0x1c1c26, 'board', 2).position.z = 3; mkWall(stage, 16, 8, 0, 4, -4.5, 0, 0x14141c);
const SPLAT = box(8, 0.6, 3.2, 0x2a2a34, 1.01, stage); SPLAT.position.set(0, 0.3, -2.8); box(8, 0.05, 0.05, 0xC6FF3D, 1.0, stage).position.set(0, 0.6, -1.2);
const SSCR = boardMesh(stage, 6.4, 3.6, 1280, 720, () => {}); SSCR.position.set(0, 3.2, -4.3); SSCR.material.transparent = false; box(6.6, 3.8, 0.1, 0x0a0a10, 1.01, stage).position.set(0, 3.2, -4.4);
const SPOD = new THREE.Group(); stage.add(SPOD); SPOD.position.set(1.3, 0.6, -2.2); box(0.6, 1.1, 0.45, 0x2a2a34, 1.03, SPOD).position.y = 0.55; const SLAP = laptop(SPOD, 640, 400, 0x9aa0aa); SLAP.position.set(0, 1.11, 0); SLAP.rotation.y = Math.PI + 0.4;
const SSPOT = shaft(stage, 2.6, 6.0, 0xfff0d0, 0.13); SSPOT.position.set(0, 3.4, -2.0); SSPOT.rotation.z = 0.12;
const SSPL = new THREE.SpotLight(0xfff0e0, 60, 14, 0.42, 0.5, 1.2); SSPL.position.set(-1, 7, 1); SSPL.target.position.set(0, 0.8, -2.2); stage.add(SSPL, SSPL.target);
const SSCRL = new THREE.PointLight(0x5aff7a, 0, 8, 1.4); SSCRL.position.set(0, 2.6, -2.5); stage.add(SSCRL);
const SEATS = []; for (let r = 0; r < 4; r++) for (let q = 0; q < 6; q++) SEATS.push([-2.75 + q * 1.1 + (r % 2) * 0.3, 0.6 + r * 1.25]);
SEATS.forEach(([x, z]) => mkChair(stage, x, z, Math.PI, 0x2a2a34));
const SCARDS = CROWD.slice(0, 24).map((b, i) => { const yes = rnd(i * 3.3) < 0.58, T = labelPlane(yes ? 'YES' : 'NO', yes ? '#0a2a10' : '#2a0a10', 120, 360, 200, 0.42, 0.24, yes ? '#C6FF3D' : '#ff6a7a', '#07070c'); b.hands[1].add(T); T.position.set(0, 0.25, 0.15); T.rotation.set(0, 0, 0); T.visible = false; T.yes = yes; return T; });
const SCONF = mkConfetti(stage, 260, [-4, 0.6, -1, 4, 6, 5]);
