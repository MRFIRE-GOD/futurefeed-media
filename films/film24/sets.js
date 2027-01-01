// =====================================================================
// film24 — "One tiny update crashed 8.5 million computers at once" (the CrowdStrike outage, 19 July 2024)
// =====================================================================
const LIME = '#C6FF3D', REDC = '#ff3b50', GRN = '#5aff7a', AMB = '#ffb02e', CYAN = '#3de8ff', GOLD = '#ffc83a', BLU = '#3a8cff';
const glowMat = (c, k = 2.2) => { const m = new THREE.MeshBasicMaterial({ color: c, toneMapped: false }); m.color.multiplyScalar(k); return m; };
function boardMesh(parent, w, h, W, H, draw) { const T = canvasTex(W, H); draw(T.x, W, H); T.t.needsUpdate = true; const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: T.t, toneMapped: false, transparent: true })); if (parent) parent.add(m); m.T = T; m.k = ''; m.redraw = (key, fn) => { if (m.k === key) return; m.k = key; T.x.clearRect(0, 0, W, H); fn(T.x, W, H); T.t.needsUpdate = true; }; return m; }
function paperMesh(parent, w, h, W, H, draw, back = 0xe8e2d4) { const T = canvasTex(W, H); draw(T.x, W, H); T.t.needsUpdate = true; const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), toon(0xffffff, { map: T.t })); parent.add(m); m.T = T; m.k = ''; m.redraw = (key, fn) => { if (m.k === key) return; m.k = key; T.x.clearRect(0, 0, W, H); fn(T.x, W, H); T.t.needsUpdate = true; };
  const b = new THREE.Mesh(new THREE.PlaneGeometry(w, h), toon(back)); b.rotation.y = Math.PI; b.position.z = -0.002; m.add(b); return m; }
const pill = (c, x, y, w, h, fill, stroke, lw = 10) => { rr(c, x, y, w, h, Math.min(h / 2, 40)); if (fill) { c.fillStyle = fill; c.fill(); } if (stroke) { c.strokeStyle = stroke; c.lineWidth = lw; c.stroke(); } };
const TXN = (c, s, x, y, size, col, al = 'center', wt = 700) => { c.font = `${wt} ${size}px Space Grotesk, sans-serif`; c.textAlign = al; c.textBaseline = 'middle'; c.fillStyle = col; c.fillText(s, x, y); };
const MONO = (c, s, x, y, size, col, al = 'left') => { c.font = `500 ${size}px "JetBrains Mono", monospace`; c.textAlign = al; c.textBaseline = 'middle'; c.fillStyle = col; c.fillText(s, x, y); };
function fitS(c, s, size, maxW) { c.font = `700 ${size}px Space Grotesk, sans-serif`; while (size > 20 && c.measureText(s).width > maxW) { size -= 4; c.font = `700 ${size}px Space Grotesk, sans-serif`; } return size; }
const cyl = (r0, r1, h, c, parent, seg = 20) => inked(new THREE.CylinderGeometry(r0, r1, h, seg), toon(c), 1.04, parent);
const ball = (r, c, parent) => inked(new THREE.SphereGeometry(r, 20, 14), toon(c), 1.05, parent);
const lamp = (r, c, k, parent) => { const m = new THREE.Mesh(new THREE.SphereGeometry(r, 16, 12), glowMat(c, k)); parent.add(m); return m; };
const strip = (w, parent, k = 1.4, c = 0xfff4e0) => { const m = new THREE.Mesh(new THREE.BoxGeometry(w, 0.05, 0.22), glowMat(c, k)); parent.add(m); return m; };
const mug = (parent, col = 0xf2f0ea) => { const g = new THREE.Group(); parent.add(g); cyl(0.045, 0.04, 0.11, col, g, 14).position.y = 0.055; const h = inked(new THREE.TorusGeometry(0.03, 0.009, 8, 16), toon(col), 1.1, g); h.position.set(0.05, 0.06, 0); return g; };
// a flat monitor on a stand; the screen wears a shared screen state (scrState) or its own board
function monitor(parent, w, h, col = 0x1a1a22, st = 'desk') { const g = new THREE.Group(); parent.add(g); box(w + 0.04, h + 0.04, 0.03, col, 1.02, g).position.set(0, h / 2 + 0.2, -0.016); const scr = new THREE.Mesh(new THREE.PlaneGeometry(w, h), SCRS[st].mat); scr.position.set(0, h / 2 + 0.2, 0.001); g.add(scr);
  box(0.05, 0.2, 0.04, col, 1.05, g).position.set(0, 0.1, -0.05); box(0.26, 0.02, 0.18, col, 1.05, g).position.set(0, 0.01, -0.03); g.scr = scr; g.set = s => { scr.material = SCRS[s].mat; }; return g; }
function laptop(parent, W = 640, H = 400, col = 0x8a8f9c) { const g = new THREE.Group(); parent.add(g); box(0.38, 0.02, 0.26, col, 1.04, g).position.y = 0.01; const lid = new THREE.Group(); lid.position.set(0, 0.02, -0.12); lid.rotation.x = -0.25; g.add(lid);
  box(0.38, 0.25, 0.012, col, 1.04, lid).position.set(0, 0.125, -0.006); const scr = boardMesh(lid, 0.35, 0.22, W, H, () => {}); scr.position.set(0, 0.125, 0.002); scr.material.transparent = false; g.scr = scr; g.lid = lid; return g; }
const desk = (parent, x, z, ry = 0, w = 1.5, col = 0xe8e4dc) => { const g = new THREE.Group(); parent.add(g); g.position.set(x, 0, z); g.rotation.y = ry; box(w, 0.05, 0.75, col, 1.03, g).position.set(0, 0.74, 0); for (const [a, b] of [[-w / 2 + 0.05, -0.32], [w / 2 - 0.05, -0.32], [-w / 2 + 0.05, 0.32], [w / 2 - 0.05, 0.32]]) box(0.045, 0.74, 0.045, 0x5a5e68, 1.06, g).position.set(a, 0.37, b); return g; };

// extra screen states for this film
scrState('safe', (c, W, H, t) => { c.fillStyle = '#000'; c.fillRect(0, 0, W, H); MONO(c, 'Safe Mode', 14, 18, 18, '#ffffff'); MONO(c, 'Safe Mode', W - 14, 18, 18, '#ffffff', 'right'); MONO(c, 'Safe Mode', 14, H - 16, 18, '#ffffff'); MONO(c, 'Safe Mode', W - 14, H - 16, 18, '#ffffff', 'right'); c.fillStyle = '#1a2a6a'; c.fillRect(W * 0.2, H * 0.3, W * 0.6, H * 0.4); MONO(c, 'Starting...', W / 2, H / 2, 22, '#ffffff', 'center'); }, 4);
scrState('fixed', (c, W, H, t) => { deskDraw(c, W, H, t, { a: '#2a8a5a', b: '#2a5a8a' }); c.fillStyle = '#5aff7a'; c.beginPath(); c.arc(W * 0.82, H * 0.2, H * 0.12, 0, 7); c.fill(); c.strokeStyle = '#04200a'; c.lineWidth = H * 0.03; c.beginPath(); c.moveTo(W * 0.77, H * 0.2); c.lineTo(W * 0.81, H * 0.26); c.lineTo(W * 0.88, H * 0.13); c.stroke(); }, 2);
scrState('air', (c, W, H, t) => { c.fillStyle = '#10142a'; c.fillRect(0, 0, W, H); TXN(c, 'FLIGHT  GATE  STATUS', W / 2, H * 0.12, H * 0.09, '#ffd24a'); for (let i = 0; i < 5; i++) { MONO(c, ['SYD 409', 'LHR 112', 'JFK 901', 'DEL 733', 'AMS 266'][i], 16, H * (0.3 + i * 0.15), H * 0.08, '#ffffff'); MONO(c, 'ON TIME', W - 16, H * (0.3 + i * 0.15), H * 0.08, '#5aff7a', 'right'); } }, 2);
scrState('bank', (c, W, H, t) => { c.fillStyle = '#0e3a2a'; c.fillRect(0, 0, W, H); TXN(c, 'WELCOME', W / 2, H * 0.3, H * 0.16, '#ffffff'); TXN(c, 'INSERT CARD', W / 2, H * 0.62, H * 0.1, '#C6FF3D'); }, 2);
scrState('news', (c, W, H, t) => { const g = c.createLinearGradient(0, 0, W, H); g.addColorStop(0, '#8a1a2a'); g.addColorStop(1, '#2a0a3a'); c.fillStyle = g; c.fillRect(0, 0, W, H); TXN(c, 'MORNING NEWS', W / 2, H * 0.4, H * 0.16, '#ffffff'); c.fillStyle = '#ffd24a'; c.fillRect(0, H * 0.78, W, H * 0.14); MONO(c, 'LIVE · 06:30', 12, H * 0.85, H * 0.08, '#1a0a0a'); }, 2);
scrState('offair', (c, W, H, t) => { for (let i = 0; i < 7; i++) { c.fillStyle = ['#c0c0c0', '#c0c000', '#00c0c0', '#00c000', '#c000c0', '#c00000', '#0000c0'][i]; c.fillRect(i * W / 7, 0, W / 7 + 1, H * 0.7); } c.fillStyle = '#101018'; c.fillRect(0, H * 0.7, W, H * 0.3); TXN(c, 'OFF AIR', W / 2, H * 0.85, H * 0.13, '#ffffff'); c.fillStyle = `rgba(255,255,255,${0.08 + 0.08 * Math.sin(t * 40)})`; for (let y = 0; y < H; y += 6) c.fillRect(0, y + (t * 90) % 6, W, 2); }, 12);
scrState('update', (c, W, H, t) => { c.fillStyle = '#12161f'; c.fillRect(0, 0, W, H); pill(c, W * 0.12, H * 0.18, W * 0.76, H * 0.64, '#1e2430', '#3a4458', 4); TXN(c, 'Update ready', W / 2, H * 0.32, H * 0.09, '#ffffff'); TXN(c, 'Install it now?', W / 2, H * 0.45, H * 0.065, '#B8B8C4', 'center', 600); pill(c, W * 0.2, H * 0.58, W * 0.27, H * 0.14, '#C6FF3D'); TXN(c, 'INSTALL', W * 0.335, H * 0.65, H * 0.06, '#0b0b10'); pill(c, W * 0.53, H * 0.58, W * 0.27, H * 0.14, null, '#8a90a0', 3); TXN(c, 'LATER', W * 0.665, H * 0.65, H * 0.06, '#ffffff'); }, 2, 480, 300);

// ---------- people (generic cartoon people, no likeness) ----------
const ENG = bean(0x2a5a66, { skin: 0xd8a878, hair: 0x1a1410, hairStyle: 'short', outfit: 'hoodie', pants: 0x2a2a34, shoe: 0xf2f0ea, glasses: 0x1b1b22, beard: 0x1a1410, iris: 0x3a2a1a, id: 2401, build: 1.05 });          // the engineer who ships the update (teal hoodie, beard)
const ITW = bean(0xe8762a, { skin: 0x8a5a3a, hair: 0x15121a, hairStyle: 'curly', outfit: 'shirt', accent: 0x2a3a6a, pants: 0x3a4a6a, shoe: 0x24222c, iris: 0x2a1a14, id: 2402, build: 1.0 });                              // the IT worker who fixes them by hand (orange shirt)
const AGENT = bean(0x2a3a6a, { skin: 0xf0c8a8, hair: 0x6a3a1e, hairStyle: 'bun', outfit: 'suit', accent: 0xd8402e, pants: 0x2a3a6a, shoe: 0x15151a, lash: true, iris: 0x2f6a8a, id: 2403, build: 0.95 });                 // airport desk agent
const NURSE = bean(0x3aa89a, { skin: 0xe8b890, hair: 0x2a1a14, hairStyle: 'bob', outfit: 'tee', pants: 0x3aa89a, shoe: 0xf2f0ea, lash: true, iris: 0x2a1a14, id: 2404, build: 0.95 });
const DISP = bean(0x5a3a7a, { skin: 0x6a4430, hair: 0x15121a, hairStyle: 'short', outfit: 'shirt', accent: 0xffffff, pants: 0x2a2a34, shoe: 0x15151a, headphones: 0x24242c, iris: 0x2a1a14, id: 2405, build: 1.1 });
const ANCHOR = bean(0x1c2a4a, { skin: 0xf0c8a8, hair: 0xc8a060, hairStyle: 'swoop', outfit: 'suit', accent: 0xc8402e, pants: 0x1c2a4a, shoe: 0x15151a, iris: 0x2f6a8a, id: 2406, build: 1.02 });
const HACK = faceless(bean(0x1a1a22, { skin: 0x15151c, hoodUp: true, outfit: 'hoodie', pants: 0x15151a, shoe: 0x15151a, id: 2407 }), 0xff3040);
const TEEN = bean(0x3a6a3a, { skin: 0xf2d0b4, hair: 0x8a5a2a, hairStyle: 'spiky', outfit: 'hoodie', pants: 0x2a2a34, shoe: 0xf2f0ea, iris: 0x3a6a2a, id: 2408, build: 0.98 });
const CROWD = [...Array(22)].map((_, i) => bean([0x3a5a8a, 0x8a3a3a, 0x3a7a5a, 0xc89a3a, 0x5a3a7a, 0x2a2a34, 0x7a7a84, 0xd86a4a][i % 8], { id: 2440 + i, skin: [0xf0c8a8, 0xd8a070, 0xa8704a, 0x6a4430, 0xe8b890][i % 5] }));
const LANY = box(0.07, 0.1, 0.01, 0xffffff, 1.05, ITW.torso); LANY.position.set(0, 0.92, 0.15);   // his ID badge

// the update: a glowing data cube with a shield label (the 'tiny file')
const shieldTex = (() => { const T = canvasTex(256, 256), c = T.x; c.fillStyle = '#0c1a2a'; c.fillRect(0, 0, 256, 256); c.fillStyle = '#3de8ff'; c.beginPath(); c.moveTo(128, 30); c.lineTo(210, 62); c.lineTo(200, 150); c.lineTo(128, 226); c.lineTo(56, 150); c.lineTo(46, 62); c.closePath(); c.fill(); c.strokeStyle = '#0c1a2a'; c.lineWidth = 16; c.beginPath(); c.moveTo(88, 128); c.lineTo(118, 160); c.lineTo(172, 96); c.stroke(); T.t.needsUpdate = true; return T; })();
function mkFile(parent, s = 1) { const g = new THREE.Group(); parent.add(g); const m = new THREE.Mesh(new THREE.BoxGeometry(0.3, 0.3, 0.3), new THREE.MeshBasicMaterial({ map: shieldTex.t, toneMapped: false })); m.material.color.setScalar(1.6); g.add(m); const e = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(0.31, 0.31, 0.31)), new THREE.LineBasicMaterial({ color: 0x07070c })); g.add(e); const L = new THREE.PointLight(0x3de8ff, 3, 3, 1.5); g.add(L); g.L = L; g.scale.setScalar(s); g.m = m; return g; }

// =====================================================================
// AIRPORT: a departures hall at dawn (flap board, check-in desk, ATM, travellers)
// =====================================================================
const airport = mkSet('airport');
mkFloor(airport, 30, 20, 0x9a9488, 'tile', 1.6);
mkWall(airport, 30, 9, 0, 4.5, -6.5, 0, 0x5a6478); mkWall(airport, 20, 9, -9, 4.5, 0, Math.PI / 2, 0x4a5466); mkWall(airport, 20, 9, 9, 4.5, 0, -Math.PI / 2, 0x4a5466);
// the window to the runway (dawn sky + a parked jet)
const AWIN = new THREE.Group(); airport.add(AWIN); AWIN.position.set(-5.5, 3.6, -6.45); { const T = canvasTex(1024, 512), c = T.x; const g = c.createLinearGradient(0, 0, 0, 512); g.addColorStop(0, '#2a3a7a'); g.addColorStop(0.6, '#e88a6a'); g.addColorStop(1, '#ffd0a0'); c.fillStyle = g; c.fillRect(0, 0, 1024, 512);
  c.fillStyle = '#2a2a3a'; c.fillRect(0, 420, 1024, 92); c.fillStyle = '#e8e8f0'; c.beginPath(); c.ellipse(560, 380, 330, 38, 0, 0, 7); c.fill(); c.beginPath(); c.moveTo(520, 380); c.lineTo(420, 470); c.lineTo(480, 470); c.lineTo(620, 385); c.fill(); c.beginPath(); c.moveTo(840, 370); c.lineTo(900, 260); c.lineTo(930, 260); c.lineTo(900, 375); c.fill(); c.fillStyle = '#3a6ac8'; c.fillRect(300, 372, 480, 8); T.t.needsUpdate = true;
  AWIN.add(new THREE.Mesh(new THREE.PlaneGeometry(8, 4), texMat(T))); for (let i = 0; i <= 4; i++) box(0.1, 4.1, 0.1, 0x2a2e3a, 1.02, AWIN).position.set(-4 + i * 2, 0, 0.05); box(8.1, 0.12, 0.12, 0x2a2e3a, 1.02, AWIN).position.set(0, 2, 0.05); box(8.1, 0.12, 0.12, 0x2a2e3a, 1.02, AWIN).position.set(0, -2, 0.05); }
// the flap board: 6 rows of 20 characters
const FBOARD = new THREE.Group(); airport.add(FBOARD); FBOARD.position.set(3.2, 4.6, -6.35); box(7.0, 3.4, 0.2, 0x15151a, 1.02, FBOARD).position.z = -0.1; { const hd = labelPlane('DEPARTURES', '#ffd24a', 110, 1024, 160, 3.2, 0.5); hd.position.set(-1.6, 1.38, 0.02); FBOARD.add(hd); }
const FROWS = [...Array(6)].map((_, i) => { const m = mkFlap(FBOARD, 6.6, 0.42, 20, { W: 1400, bg: '#0a0a0e' }); m.position.set(0, 0.85 - i * 0.48, 0.02); return m; });
const FLIGHTS = ['SYD 0940', 'LHR 1005', 'JFK 1020', 'DEL 1035', 'AMS 1050', 'HKG 1105'];
const rowTxt = (i, st) => (FLIGHTS[i] + '  ' + st).padEnd(20).slice(0, 20);
// check-in desk with an agent and a monitor
const ADESK = new THREE.Group(); airport.add(ADESK); ADESK.position.set(3.0, 0, -2.2); box(2.6, 1.1, 0.7, 0x3a4a6a, 1.02, ADESK).position.y = 0.55; box(2.7, 0.06, 0.8, 0xe8e4dc, 1.03, ADESK).position.y = 1.12; { const s = labelPlane('CHECK-IN', '#ffffff', 80, 512, 128, 1.0, 0.25, '#2a3a6a'); s.position.set(0, 0.42, 0.36); ADESK.add(s); }
const AMON = monitor(ADESK, 0.5, 0.32, 0x1a1a22, 'air'); AMON.position.set(-0.6, 1.15, -0.1); AMON.rotation.y = Math.PI / 2;   // in profile: the agent (x 3.0) and a camera front-right both see it
const APASS = new THREE.Group(); airport.add(APASS); { const p = paperMesh(APASS, 0.22, 0.09, 440, 180, (c, W, H) => { c.fillStyle = '#f4f0e4'; c.fillRect(0, 0, W, H); c.fillStyle = '#2a3a6a'; c.fillRect(0, 0, W, 34); TXN(c, 'BOARDING PASS', W / 2, 18, 24, '#ffffff'); c.strokeStyle = '#1a2a8a'; c.lineWidth = 4; c.lineCap = 'round'; c.beginPath(); for (let i = 0; i < 38; i++) { const x = 30 + i * 9, y = 80 + Math.sin(i * 1.7) * 10 + (i % 7 === 0 ? -8 : 0); i ? c.lineTo(x, y) : c.moveTo(x, y); } c.stroke(); c.beginPath(); for (let i = 0; i < 30; i++) { const x = 30 + i * 9, y = 135 + Math.sin(i * 2.3) * 9; i ? c.lineTo(x, y) : c.moveTo(x, y); } c.stroke(); }); }
APASS.position.set(3.15, 1.155, -1.95); APASS.children[0].rotation.x = -Math.PI / 2;
const APEN = new THREE.Group(); airport.add(APEN); { const p = cyl(0.008, 0.008, 0.16, 0x1a2a8a, APEN, 8); p.position.y = 0.08; const tip = cyl(0.0, 0.008, 0.02, 0x15151a, APEN, 8); tip.position.y = -0.0; tip.rotation.x = Math.PI; const hd = ball(0.04, 0xf0c8a8, APEN); hd.position.set(0, 0.11, 0.0); hd.scale.set(1, 0.8, 1.2); const sl = cyl(0.045, 0.05, 0.6, 0x2a3a6a, APEN, 12); sl.position.set(0.0, 0.42, -0.05); sl.rotation.x = -0.15; }
// an ATM on the left wall
const AATM = new THREE.Group(); airport.add(AATM); AATM.position.set(-7.2, 0, -3.5); AATM.rotation.y = 0.6; box(0.9, 1.7, 0.6, 0x3a5a4a, 1.02, AATM).position.y = 0.85; box(0.95, 0.3, 0.7, 0x2a3a34, 1.02, AATM).position.y = 1.8; { const s = labelPlane('CASH', '#ffffff', 80, 256, 96, 0.5, 0.18); s.position.set(0, 1.8, 0.36); AATM.add(s); }
const AATMS = new THREE.Mesh(new THREE.PlaneGeometry(0.5, 0.36), SCRS.bank.mat); AATMS.position.set(0, 1.3, 0.305); AATMS.rotation.x = -0.2; AATM.add(AATMS);
const ABAGS = [...Array(8)].map((_, i) => { const g = new THREE.Group(); airport.add(g); box(0.4, 0.55, 0.25, [0xc8402e, 0x2a6a9a, 0x3a3a44, 0xe8c048][i % 4], 1.04, g).position.y = 0.32; cyl(0.01, 0.01, 0.4, 0x8a8e98, g, 6).position.set(0, 0.8, -0.08); g.position.set(-4 + i * 1.3 + rnd(i) * 0.4, 0, 0.6 + rnd(i + 3) * 2.5); g.rotation.y = rnd(i + 9) * 3; return g; });
const ASEATS = []; for (let i = 0; i < 6; i++) { const c = mkChair(airport, -5.0 + i * 0.55, 1.6, Math.PI, 0x2a3a5a); ASEATS.push(c); } for (let i = 0; i < 6; i++) mkChair(airport, -5.0 + i * 0.55, 2.4, 0, 0x2a3a5a);
for (let i = 0; i < 4; i++) { const s = strip(3.5, airport, 1.5); s.position.set(-6 + i * 4, 8.8, -1); }
const AL = new THREE.PointLight(0xfff0e0, 10, 14, 1.3); AL.position.set(1, 6, 2); airport.add(AL);
const ASH = shaft(airport, 5, 9, 0xffd8b0, 0.1); ASH.position.set(-5, 4, -4.5); ASH.rotation.set(0, 0, -0.35);

// =====================================================================
// WALL: a dark void with a curved wall of monitors (the world's screens), the TV news desk at the side, the hacker who wasn't
// =====================================================================
const wall = mkSet('wall');
{ const f = mkFloor(wall, 60, 40, 0x0c0e16, 'tile', 2); }
const SWALL = mkScreenWall(wall, 11, 7, { w: 1.3, h: 0.78, gx: 0.12, gy: 0.12, y0: 0.55, R: 9 }); SWALL.position.set(0, 0, -6);
const SWL = new THREE.PointLight(0x5aa0ff, 12, 14, 1.3); SWL.position.set(0, 3, -3); wall.add(SWL);
const XMARK = new THREE.Group(); wall.add(XMARK);
// the news studio (x = 9)
const NEWS = new THREE.Group(); wall.add(NEWS); NEWS.position.set(9, 0, 0);
mkFloor(NEWS, 8, 7, 0x2a2030, 'board', 1.5); box(3.2, 0.95, 0.9, 0x8a2a3a, 1.02, NEWS).position.set(0, 0.48, -0.5); box(3.3, 0.06, 1.0, 0xe8e4dc, 1.03, NEWS).position.set(0, 0.98, -0.5);
const NSCR = new THREE.Mesh(new THREE.PlaneGeometry(4.6, 2.6), SCRS.news.mat); NSCR.position.set(0, 2.3, -2.6); NEWS.add(NSCR); box(4.8, 2.8, 0.1, 0x15151a, 1.02, NEWS).position.set(0, 2.3, -2.7);
const NCAM = new THREE.Group(); NEWS.add(NCAM); NCAM.position.set(-1.6, 0, 1.6); NCAM.rotation.y = 2.6; cyl(0.03, 0.03, 1.2, 0x2a2a30, NCAM, 8).position.y = 0.6; box(0.3, 0.25, 0.5, 0x2a2a30, 1.04, NCAM).position.y = 1.35; const NREC = lamp(0.025, 0xff2020, 2.5, NCAM); NREC.position.set(0.1, 1.5, 0.1);
mkChair(NEWS, 0, -1.2, 0, 0x2a2a30);
const NL = new THREE.PointLight(0xffe8d0, 8, 8, 1.4); NL.position.set(0, 3, 1.5); NEWS.add(NL);

// =====================================================================
// HQ: the security company at night (the engineer's desk, the SEND button, a wall clock, a window on the city)
// =====================================================================
const hq = mkSet('hq');
mkFloor(hq, 10, 9, 0x3a3e4a, 'tile', 1.0); mkWall(hq, 8, 3.2, 0, 1.6, -2.6, 0, 0x2a3048); mkWall(hq, 8, 3.2, -3.2, 1.6, 0.4, Math.PI / 2, 0x262c42); mkWall(hq, 8, 3.2, 3.2, 1.6, 0.4, -Math.PI / 2, 0x262c42);
const HWIN = new THREE.Group(); hq.add(HWIN); HWIN.position.set(0.9, 1.75, -2.58); { const T = canvasTex(1024, 512), c = T.x; const g = c.createLinearGradient(0, 0, 0, 512); g.addColorStop(0, '#050818'); g.addColorStop(1, '#1a2450'); c.fillStyle = g; c.fillRect(0, 0, 1024, 512); for (let i = 0; i < 22; i++) { const x = i * 48 + rnd(i) * 20, w = 36 + rnd(i + 3) * 30, h = 120 + rnd(i + 5) * 300; c.fillStyle = '#0c1026'; c.fillRect(x, 512 - h, w, h); for (let y = 512 - h + 10; y < 500; y += 18) for (let q = x + 5; q < x + w - 8; q += 12) if (rnd(q * 3 + y) < 0.35) { c.fillStyle = '#ffd48a'; c.fillRect(q, y, 6, 8); } } T.t.needsUpdate = true;
  HWIN.add(new THREE.Mesh(new THREE.PlaneGeometry(3.6, 1.8), texMat(T))); for (let i = 0; i <= 3; i++) box(0.06, 1.85, 0.06, 0x15151a, 1.02, HWIN).position.set(-1.8 + i * 1.2, 0, 0.03); }
const HDESK = desk(hq, 0, -0.8, 0, 1.8, 0x3a3a44);
const HMON = monitor(hq, 0.7, 0.42, 0x15151a, 'desk'); HMON.position.set(-0.62, 0.77, -0.75); HMON.rotation.y = 0.9;   // to his left, so the camera sees his face
const HMON2 = monitor(hq, 0.6, 0.36, 0x15151a, 'desk'); HMON2.position.set(0.7, 0.77, -0.95); HMON2.rotation.y = -0.7;
mkChair(hq, 0, -1.45, 0, 0x2a2a34);
// the big button: a base + a cap that presses down
const HBTN = new THREE.Group(); hq.add(HBTN); HBTN.position.set(0.15, 0.765, -0.55); cyl(0.1, 0.11, 0.04, 0x2a2a30, HBTN, 20).position.y = 0.02; const HCAP = new THREE.Mesh(new THREE.CylinderGeometry(0.075, 0.08, 0.05, 20), glowMat(0x5aff7a, 1.6)); HCAP.position.y = 0.06; HBTN.add(HCAP);
const HBTNL = labelPlane('SEND', '#ffffff', 80, 256, 96, 0.16, 0.06); HBTNL.rotation.x = -Math.PI / 2; HBTNL.position.set(0, 0.045, 0.14); HBTN.add(HBTNL);
const HFILE = mkFile(hq, 0.55); HFILE.visible = false;
// a wall clock (redrawn with the minutes that passed) + a status board on the wall
const HCLOCK = boardMesh(hq, 0.7, 0.7, 256, 256, () => {}); HCLOCK.position.set(-1.7, 2.25, -2.57);
const clockDraw = (c, W, H, mins) => { c.fillStyle = '#f2f0ea'; c.beginPath(); c.arc(128, 128, 120, 0, 7); c.fill(); c.lineWidth = 10; c.strokeStyle = '#15151a'; c.stroke(); for (let i = 0; i < 12; i++) { const a = i / 12 * 6.283; c.fillStyle = '#15151a'; c.fillRect(128 + Math.sin(a) * 100 - 4, 128 - Math.cos(a) * 100 - 4, 8, 8); }
  const h = (4 + mins / 60) / 12 * 6.283, m = ((9 + mins) % 60) / 60 * 6.283; c.lineCap = 'round'; c.lineWidth = 12; c.beginPath(); c.moveTo(128, 128); c.lineTo(128 + Math.sin(h) * 58, 128 - Math.cos(h) * 58); c.stroke(); c.lineWidth = 7; c.beginPath(); c.moveTo(128, 128); c.lineTo(128 + Math.sin(m) * 92, 128 - Math.cos(m) * 92); c.stroke(); c.fillStyle = '#d8402e'; c.beginPath(); c.arc(128, 128, 10, 0, 7); c.fill(); };
const HBOARD = boardMesh(hq, 1.9, 0.9, 760, 360, () => {}); HBOARD.position.set(1.9, 2.2, -2.57);
const HL = new THREE.PointLight(0x7ab8ff, 5, 5, 1.4); HL.position.set(-0.4, 1.4, -0.3); hq.add(HL);
const HML = new THREE.PointLight(0xffc878, 4, 5, 1.5); HML.position.set(0.8, 1.6, 0.5); hq.add(HML);
const HCASH = mkConfetti(hq, 260, [-2.5, 0, -2, 2.5, 3.2, 2], [0x5a9a5a, 0x7aba6a, 0x4a8a4a, 0x9ad08a], [0.16, 0.07]);
const HMUG = mug(hq, 0xc8402e); HMUG.position.set(-0.3, 0.77, -0.5);

// =====================================================================
// CORE: deep inside the computer (a shaft of light into a glowing core, the reader arm and the shelf of 20 slots)
// =====================================================================
const core = mkSet('core');
const coreGrid = (() => { const T = canvasTex(512, 512), c = T.x; c.fillStyle = '#05070f'; c.fillRect(0, 0, 512, 512); c.strokeStyle = '#1a3a6a'; c.lineWidth = 3; for (let i = 0; i <= 8; i++) { c.beginPath(); c.moveTo(i * 64, 0); c.lineTo(i * 64, 512); c.stroke(); c.beginPath(); c.moveTo(0, i * 64); c.lineTo(512, i * 64); c.stroke(); } c.fillStyle = '#2a6aff'; for (let i = 0; i < 30; i++) c.fillRect((rnd(i) * 8 | 0) * 64 - 3, (rnd(i + 5) * 8 | 0) * 64 - 3, 6, 6); T.t.wrapS = T.t.wrapT = THREE.RepeatWrapping; T.t.repeat.set(16, 16); T.t.needsUpdate = true; return T; })();
{ const f = new THREE.Mesh(new THREE.PlaneGeometry(60, 60), flat(0xffffff, { map: coreGrid.t })); f.rotation.x = -Math.PI / 2; f.material.color.setScalar(1.3); core.add(f); }
// the core of Windows: a tall glowing pillar in a ring, at z = -9
const CORE = new THREE.Group(); core.add(CORE); CORE.position.set(0, 0, -9);
const CPIL = new THREE.Mesh(new THREE.CylinderGeometry(1.1, 1.1, 14, 32, 1, true), new THREE.MeshBasicMaterial({ color: 0x3de8ff, toneMapped: false, transparent: true, opacity: 0.55, side: THREE.DoubleSide, blending: THREE.AdditiveBlending, depthWrite: false })); CPIL.position.y = 7; CORE.add(CPIL); CPIL.userData.noShadow = true;
const CIN = new THREE.Mesh(new THREE.CylinderGeometry(0.55, 0.55, 14, 24), glowMat(0x9af4ff, 1.8)); CIN.position.y = 7; CORE.add(CIN);
const CRINGS = [0, 1, 2, 3].map(i => { const r = inked(new THREE.TorusGeometry(1.9 + i * 0.05, 0.12, 10, 48), toon(0x2a3a5a), 1.05, CORE); r.rotation.x = Math.PI / 2; r.position.y = 0.6 + i * 2.2; return r; });
{ const l = labelPlane('THE CORE OF WINDOWS', '#9af4ff', 90, 1400, 160, 4.2, 0.48, 'rgba(4,8,20,0.92)', '#3de8ff'); l.position.set(0, 9.6, 1.8); CORE.add(l); CORE.lab = l; }
const CCL = new THREE.PointLight(0x3de8ff, 30, 20, 1.2); CCL.position.set(0, 3, -6.5); core.add(CCL);
// the tunnel the file rushes through (rings along -z, far behind the shelf, x = -14 lane)
const TUN = new THREE.Group(); core.add(TUN); TUN.position.set(-14, 2, 0); const TRINGS = [...Array(16)].map((_, i) => { const r = new THREE.Mesh(new THREE.TorusGeometry(1.6, 0.04, 8, 40), glowMat(new THREE.Color(i % 3 ? '#3a8cff' : '#3de8ff'), 1.6)); r.position.z = -i * 2.2; TUN.add(r); return r; });
const TFILE = mkFile(TUN, 1.0);
const TRAIN = mkCodeRain(TUN, 160, [-1.4, -1.4, -34, 1.4, 1.4, 2], 0x3a8cff, 0.12);
// the shelf: 20 numbered slots at z = 0 along x, the file's 21 data blocks above them, a pit past slot 20
const SLOTX = i => -5.0 + i * 0.5;   // i = 0..20: slot 1 at x -5.0 … slot 20 at 4.5; index 20 (the 21st value) at 5.0, past the end of the shelf, over the pit
const SHELF = new THREE.Group(); core.add(SHELF);
box(10.0, 0.5, 1.0, 0x1c2438, 1.02, SHELF).position.set(-0.25, 0.25, 0);   // x -5.25 .. 4.75
const SLOTL = [...Array(20)].map((_, i) => { const l = labelPlane(String(i + 1), '#9ab8ff', 90, 160, 128, 0.3, 0.24); l.position.set(SLOTX(i), 0.3, 0.51); SHELF.add(l); const fr = box(0.42, 0.08, 0.7, 0x2a3a5a, 1.05, SHELF); fr.position.set(SLOTX(i), 0.54, 0); return l; });
const PIT = new THREE.Mesh(new THREE.CircleGeometry(0.5, 32), new THREE.MeshBasicMaterial({ color: 0x000000 })); PIT.rotation.x = -Math.PI / 2; PIT.position.set(5.25, 0.012, 0); core.add(PIT); { const rg = new THREE.Mesh(new THREE.RingGeometry(0.5, 0.58, 40), glowMat(0xff3b50, 1.4)); rg.rotation.x = -Math.PI / 2; rg.position.set(5.25, 0.014, 0); core.add(rg); core.pitRing = rg; }
const BLOCKS = [...Array(21)].map((_, i) => { const m = inked(new THREE.BoxGeometry(0.34, 0.34, 0.34), toon(i === 20 ? 0xff8a3a : 0x3de8ff, { emissive: new THREE.Color(i === 20 ? 0x7a2a0a : 0x0a4a5a) }), 1.06, core); m.position.set(SLOTX(i), 0.78, 0); return m; });
const B21L = labelPlane('21', '#ffffff', 96, 160, 128, 0.3, 0.24); B21L.position.set(0, 0, 0.18); BLOCKS[20].add(B21L);
// the reader arm: a gantry rail above the shelf, a carriage, a piston and a claw
const RAIL = box(12, 0.12, 0.2, 0x3a4a6a, 1.03, core); RAIL.position.set(0.25, 2.6, -0.2);
const ARM = new THREE.Group(); core.add(ARM); ARM.position.set(-4.5, 2.6, -0.2); box(0.5, 0.3, 0.4, 0xe8c048, 1.04, ARM); const PIST = new THREE.Group(); ARM.add(PIST); cyl(0.05, 0.05, 1.0, 0x9aa0aa, PIST, 10).position.y = -0.5; const CLAW = new THREE.Group(); PIST.add(CLAW); CLAW.position.y = -1.05;
box(0.3, 0.1, 0.3, 0xe8c048, 1.05, CLAW); const FING = [-1, 1].map(s => { const f = new THREE.Group(); CLAW.add(f); f.position.x = s * 0.12; box(0.05, 0.3, 0.12, 0xd8b038, 1.08, f).position.y = -0.15; f.s = s; return f; });
const AEYE = new THREE.Mesh(new THREE.CircleGeometry(0.07, 16), glowMat(0x5aff7a, 2)); AEYE.position.set(0, 0, 0.205); ARM.add(AEYE);
const CSHARDS = mkShards(core, 26, [0x3de8ff, 0xff8a3a, 0x1c2438], 0.14, { up: 3.5, out: 2.6, y0: 0.8 }); CSHARDS.position.set(5.25, 0, 0);
const CRED = new THREE.PointLight(0xff2a2a, 0, 14, 1.2); CRED.position.set(4.5, 2.5, 1.5); core.add(CRED);
const CDUST = mkSnow(core, 200, [-8, 0, -14, 8, 10, 3], 0.04, 0x7ab8ff);

// =====================================================================
// GLOBE: the Earth as a dot map; a blue 'crash wave' crosses it with the morning (Australia first, then Europe)
// =====================================================================
const globe = mkSet('globe');
await landDots();
const GW = 1600, GH = 800, GST = 11; const GT = canvasTex(GW, GH);
const GDOTS = []; for (let py = GST / 2; py < GH; py += GST) for (let px = GST / 2; px < GW; px += GST) { const lo = -180 + px / GW * 360, la = 90 - py / GH * 180; if (LANDD(lo, la)) GDOTS.push([px, py, lo, la]); }
let gKey = ''; const globeDraw = (front, warm) => { const k = Math.round(front) + '' + !!warm; if (k === gKey) return; gKey = k; const c = GT.x; c.fillStyle = '#040a1a'; c.fillRect(0, 0, GW, GH);
  for (const [px, py, lo] of GDOTS) { const hit_ = lo > front; c.fillStyle = hit_ ? (lo - front < 8 ? (warm ? '#ffb86b' : '#9af4ff') : '#2a8cff') : '#2a4a5a'; c.beginPath(); c.arc(px, py, GST * (hit_ ? 0.42 : 0.34), 0, 7); c.fill(); } GT.t.needsUpdate = true; };
globeDraw(200);
const GBALL = new THREE.Mesh(new THREE.SphereGeometry(3, 96, 64), new THREE.MeshBasicMaterial({ map: GT.t, toneMapped: false })); GBALL.material.color.setScalar(1.25); globe.add(GBALL); GBALL.position.set(0, 3.2, 0);
const GATM = new THREE.Mesh(new THREE.SphereGeometry(3.12, 64, 48), new THREE.MeshBasicMaterial({ color: 0x2a6aff, transparent: true, opacity: 0.12, side: THREE.BackSide, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false })); GATM.position.copy(GBALL.position); globe.add(GATM);
const GSTARS = mkSnow(globe, 300, [-30, -10, -40, 30, 30, -20], 0.12, 0xffffff);
// lon/lat -> point on the (unrotated) ball: three's sphere UV puts lon -180 at +x going... computed so texture u = (lon+180)/360
const gPt = (lo, la, r = 3.02) => { const ph = (lo + 180) / 360 * Math.PI * 2, th = (90 - la) / 180 * Math.PI; return V3(-r * Math.cos(ph) * Math.sin(th), r * Math.cos(th), r * Math.sin(ph) * Math.sin(th)); };
const GPINS = [['SYDNEY', 151.2, -33.9, '#ffb02e'], ['LONDON', -0.1, 51.5, '#ff7ab8']].map(([n, lo, la, col]) => { const g = new THREE.Group(); GBALL.add(g); const p = gPt(lo, la); g.position.copy(p); g.quaternion.setFromUnitVectors(V3(0, 0, 1), p.clone().normalize()); const s = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.0, 0.3, 12), glowMat(new THREE.Color(col), 2)); s.rotation.x = -Math.PI / 2; s.position.z = 0.15; g.add(s); g.visible = false; g.lo = lo; g.n = n; g.col = col; return g; });

// =====================================================================
// OFFICE: an open office full of crashed PCs (rows of desks facing the aisles; the IT worker goes desk to desk)
// =====================================================================
const office = mkSet('office');
mkFloor(office, 16, 16, 0x6a7078, 'tile', 1.0); mkWall(office, 16, 3.4, 0, 1.7, -6, 0, 0xd8d0c0); mkWall(office, 16, 3.4, -6.5, 1.7, 0, Math.PI / 2, 0xc8c0b0); mkWall(office, 16, 3.4, 6.5, 1.7, 0, -Math.PI / 2, 0xc8c0b0);
const OWIN = new THREE.Group(); office.add(OWIN); OWIN.position.set(0, 1.9, -5.98); { const sk = new THREE.Mesh(new THREE.PlaneGeometry(10, 1.8), flat(0x9ad0f0)); OWIN.add(sk); OWIN.sky = sk; for (let i = 0; i < 14; i++) { const b = new THREE.Mesh(new THREE.PlaneGeometry(0.6, 0.4 + rnd(i) * 1.0), flat(0x6a8aa8)); b.position.set(-4.6 + i * 0.7, -0.9 + (0.2 + rnd(i) * 0.5), 0.005); OWIN.add(b); } for (let i = 0; i < 9; i++) box(0.06, 1.85, 0.06, 0xe8e8ec, 1.0, OWIN).position.set(-5 + i * 1.25, 0, 0.03); }
const OSTRIPS = [...Array(4)].map((_, i) => { const s = strip(5, office, 1.3); s.position.set(-4 + (i % 2) * 8, 3.3, -4 + Math.floor(i / 2) * 5); return s; });
const OROWZ = [-3.8, -1.3, 1.2], OCOLX = [-4.2, -2.1, 0.0, 2.1, 4.2];
const ODESKS = []; OROWZ.forEach((z, r) => OCOLX.forEach((x, q) => { const d = desk(office, x, z, 0, 1.6, 0xe8e4dc); const m = monitor(d, 0.56, 0.34, 0x1a1a22, 'blue'); m.position.set(0, 0.765, -0.15); const kb = box(0.42, 0.02, 0.14, 0x3a3a44, 1.05, d); kb.position.set(0, 0.77, 0.15); mkChair(office, x, z + 0.75, Math.PI, [0x2a3a5a, 0x5a2a3a, 0x2a5a4a][r]); ODESKS.push({ d, m, r, q, x, z }); }));
// the hero PC (row 3, middle) gets its own screen board for the safe-mode / delete inserts
const HERO = ODESKS.find(o => o.r === 2 && o.q === 2); const HEROB = boardMesh(null, 0.56, 0.34, 640, 390, () => {}); HEROB.material.transparent = false; HERO.m.add(HEROB); HEROB.position.copy(HERO.m.scr.position).add(V3(0, 0, 0.001)); HEROB.visible = false;
const OCHAIR = mkChair(office, 0.4, 2.05, 0.15, 0x2a3a5a); OCHAIR.visible = false;
const OMUGS = [...Array(6)].map((_, i) => { const m = mug(office, [0xf2f0ea, 0xc8402e, 0x3a6a9a][i % 3]); m.visible = false; return m; });
const OPACK = mkFile(office, 0.45); OPACK.m.material.color.setRGB(0.6, 2.0, 0.9); OPACK.L.color.set(0x5aff7a); OPACK.visible = false;
const OL = new THREE.PointLight(0xfff4e0, 8, 12, 1.3); OL.position.set(0, 3, 2); office.add(OL);
const OSH = shaft(office, 4, 5, 0xfff0d0, 0.08); OSH.position.set(2, 2.2, -4.5); OSH.rotation.z = -0.4;

// =====================================================================
// HOSP: a hospital corridor (operating room doors, a wall screen) + the 911 call centre at x = 8
// =====================================================================
const hosp = mkSet('hosp');
mkFloor(hosp, 24, 10, 0xb8c8c4, 'tile', 0.9); mkWall(hosp, 12, 3.2, 0, 1.6, -2.2, 0, 0xcfe8e0); mkWall(hosp, 8, 3.2, -4.5, 1.6, 1.0, Math.PI / 2, 0xbfd8d0);
const ORDOOR = new THREE.Group(); hosp.add(ORDOOR); ORDOOR.position.set(0.6, 0, -2.18); for (const s of [-1, 1]) { const d = box(0.78, 2.2, 0.06, 0x5aa89a, 1.02, ORDOOR); d.position.set(s * 0.4, 1.1, 0.03); const w = new THREE.Mesh(new THREE.PlaneGeometry(0.3, 0.3), flat(0x9ad0e8)); w.position.set(s * 0.4, 1.5, 0.065); ORDOOR.add(w); }
{ const s = labelPlane('OPERATING ROOM', '#ffffff', 80, 900, 128, 1.6, 0.23, '#2a6a62'); s.position.set(0, 2.5, 0.04); ORDOOR.add(s); }
const ORLIGHT = boardMesh(ORDOOR, 0.7, 0.2, 350, 100, () => {}); ORLIGHT.position.set(0, 2.78, 0.05);
const HSCR = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 0.55), SCRS.blue.mat); HSCR.position.set(-2.0, 1.75, -2.17); hosp.add(HSCR); box(0.96, 0.61, 0.05, 0x15151a, 1.02, hosp).position.set(-2.0, 1.75, -2.2);
const GURN = new THREE.Group(); hosp.add(GURN); GURN.position.set(2.4, 0, -1.2); GURN.rotation.y = 0.3; box(0.7, 0.1, 1.9, 0xe8e8ec, 1.03, GURN).position.y = 0.82; box(0.66, 0.08, 1.8, 0xf4f4f8, 1.03, GURN).position.y = 0.9; for (const [x, z] of [[-0.3, -0.85], [0.3, -0.85], [-0.3, 0.85], [0.3, 0.85]]) cyl(0.02, 0.02, 0.8, 0x9aa0aa, GURN, 6).position.set(x, 0.42, z);
const HSTR = []; for (let i = 0; i < 3; i++) { const s = strip(2.5, hosp, 1.6, 0xf0fff8); s.position.set(-2 + i * 2.5, 3.1, -0.6); }
const HPL = new THREE.PointLight(0xf0fff8, 8, 9, 1.3); HPL.position.set(0, 2.8, 1.2); hosp.add(HPL);
// 911 call centre
const C911 = new THREE.Group(); hosp.add(C911); C911.position.set(8, 0, 0); mkFloor(C911, 7, 7, 0x2a2a34, 'board', 1.2); mkWall(C911, 7, 3.2, 0, 1.6, -2.2, 0, 0x2a3046);
{ const s = labelPlane('911 EMERGENCY', '#ff6a6a', 90, 900, 140, 2.0, 0.3, '#1a0a10', '#ff3b50'); s.position.set(-0.6, 2.6, -2.17); C911.add(s); }
const CDESK = desk(C911, 0, -0.45, 0, 2.0, 0x3a3a44); mkChair(C911, 0, -1.15, 0, 0x2a2a34);   // he faces the camera; the screens hang on the wall behind him
const CMONS = [-1.35, 0, 1.35].map((x, i) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(1.15, 0.68), SCRS.desk.mat); m.position.set(x, 1.85, -2.16); C911.add(m); box(1.22, 0.75, 0.05, 0x15151a, 1.02, C911).position.set(x, 1.85, -2.19); return m; });
const CPH = [...Array(6)].map((_, i) => { const m = new THREE.Mesh(new THREE.SphereGeometry(0.025, 10, 8), glowMat(0xff3040, 2.2)); m.position.set(-0.55 + i * 0.07, 0.79, 0.2); CDESK.add(m); return m; });
{ const ph = box(0.34, 0.05, 0.2, 0x2a2a30, 1.05, CDESK); ph.position.set(-0.38, 0.78, 0.15); }
const CL911 = new THREE.PointLight(0x5a8aff, 6, 6, 1.4); CL911.position.set(0, 1.5, 0.3); C911.add(CL911);

// =====================================================================
// ROOM: his flat at night (couch, lamp, phone) + the desk where the viewer-stand-in gets the update prompt
// =====================================================================
const room = mkSet('room');
mkFloor(room, 9, 8, 0x5a4a40, 'board', 1.3); mkWall(room, 7, 3, 0, 1.5, -2.4, 0, 0x3a4a6a); mkWall(room, 7, 3, -3.2, 1.5, 0.6, Math.PI / 2, 0x344262); mkWall(room, 7, 3, 3.2, 1.5, 0.6, -Math.PI / 2, 0x344262);
const COUCH = new THREE.Group(); room.add(COUCH); COUCH.position.set(-0.9, 0, -1.4); box(2.2, 0.45, 0.9, 0x8a4a3a, 1.02, COUCH).position.y = 0.225; box(2.2, 0.6, 0.25, 0x7a3e30, 1.02, COUCH).position.set(0, 0.6, -0.35); for (const s of [-1, 1]) box(0.22, 0.6, 0.9, 0x7a3e30, 1.02, COUCH).position.set(s * 1.1, 0.35, 0);
const RLAMP = new THREE.Group(); room.add(RLAMP); RLAMP.position.set(-2.4, 0, -1.8); cyl(0.02, 0.02, 1.5, 0x2a2a30, RLAMP, 6).position.y = 0.75; { const sh = cyl(0.12, 0.2, 0.25, 0xe8c890, RLAMP, 16); sh.position.y = 1.55; }
const RLL = new THREE.PointLight(0xffc070, 7, 6, 1.5); RLL.position.set(-2.3, 1.5, -1.4); room.add(RLL);
const RPHONE = phoneIn(ITW, 1, 0x3a3a44); RPHONE.visible = false;
const RDESK = desk(room, 1.6, -1.7, 0, 1.3, 0x6a4a36); const RLAP = laptop(RDESK, 480, 300, 0x9aa0aa); RLAP.position.set(0, 0.77, 0.0); RLAP.scr.material = SCRS.update.mat; mkChair(room, 1.6, -1.1, Math.PI, 0x2a2a34);
const RLAPL = new THREE.PointLight(0xC6FF3D, 3, 3, 1.5); RLAPL.position.set(1.6, 1.2, -1.2); room.add(RLAPL);
const RPOST = paperMesh(room, 0.6, 0.85, 240, 340, (c, W, H) => { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#1a0a3a'); g.addColorStop(1, '#3de8ff'); c.fillStyle = g; c.fillRect(0, 0, W, H); TXN(c, 'NIGHT', W / 2, H * 0.2, 44, '#fff'); TXN(c, 'SHIFT', W / 2, H * 0.34, 44, '#C6FF3D'); }); RPOST.position.set(-0.6, 1.85, -2.38);
const RWINL = new THREE.PointLight(0x7a9aff, 3, 7, 1.4); RWINL.position.set(2.5, 2, 0.5); room.add(RWINL);
const RMUGS = [0, 1, 2].map(i => { const m = mug(room, [0xf2f0ea, 0xc8402e, 0x3a6a9a][i]); m.position.set(0.1 + i * 0.16, 0.45, -0.7); return m; });
{ const tb = box(0.9, 0.4, 0.5, 0x4a3226, 1.03, room); tb.position.set(0.3, 0.2, -0.65); RMUGS.forEach(m => m.position.y = 0.4); }
