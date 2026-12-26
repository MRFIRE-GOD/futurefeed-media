// =====================================================================
// film18 — "One silent alarm turned off the lights for 50 million people" (Northeast blackout, 14 Aug 2003)
// =====================================================================
const LIME = '#C6FF3D', REDC = '#ff3b50', GRN = '#5aff7a', AMB = '#ffb02e', CYAN = '#3de8ff';
const glowMat = (c, k = 2.2) => { const m = new THREE.MeshBasicMaterial({ color: c, toneMapped: false }); m.color.multiplyScalar(k); return m; };
function boardMesh(parent, w, h, W, H, draw) { const T = canvasTex(W, H); draw(T.x, W, H); T.t.needsUpdate = true; const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: T.t, toneMapped: false, transparent: true })); parent.add(m); m.T = T; m.k = ''; m.redraw = (key, fn) => { if (m.k === key) return; m.k = key; T.x.clearRect(0, 0, W, H); fn(T.x, W, H); T.t.needsUpdate = true; }; return m; }
const card = (txt, fg, bg, bd, size, w, h, W) => labelPlane(txt, fg, size, w, h, W, W * h / w, bg, bd);
const pill = (c, x, y, w, h, fill, stroke, lw = 10) => { rr(c, x, y, w, h, Math.min(h / 2, 40)); if (fill) { c.fillStyle = fill; c.fill(); } if (stroke) { c.strokeStyle = stroke; c.lineWidth = lw; c.stroke(); } };
const TXT = (c, s, x, y, size, col, al = 'center', font = 'Space Grotesk', wt = 700) => { c.font = `${wt} ${size}px ${font}, sans-serif`; c.textAlign = al; c.textBaseline = 'middle'; c.lineWidth = Math.max(6, size * 0.12); c.strokeStyle = '#07070c'; c.strokeText(s, x, y); c.fillStyle = col; c.fillText(s, x, y); };
const MONO = (c, s, x, y, size, col, al = 'left') => { c.font = `500 ${size}px "JetBrains Mono", monospace`; c.textAlign = al; c.textBaseline = 'middle'; c.fillStyle = col; c.fillText(s, x, y); };

// ---------- people (generic cartoon people, no likeness) ----------
const LOOK = {
  op1: () => bean(0xe0a83a, { skin: 0xd8a878, hair: 0x4a3020, hairStyle: 'short', outfit: 'shirt', accent: 0x2a3a6a, pants: 0x3a3f4e, shoe: 0x24222c, glasses: true, iris: 0x3a5a7a, id: 201, build: 1.1, tall: 1.0 }),
  op2: () => bean(0x2a9a9a, { skin: 0x8a5a3a, hair: 0x15121a, hairStyle: 'bun', outfit: 'sweater', accent: 0xffffff, pants: 0x2a2f3a, shoe: 0x24222c, lash: true, iris: 0x3a2a1a, id: 203, build: 0.94, tall: 0.97 }),
  op3: () => bean(0x8ab4e0, { skin: 0xf0c8a8, hair: 0xb8b8c0, hairStyle: 'swoop', outfit: 'shirt', accent: 0x8a2a2a, pants: 0x4a4a54, shoe: 0x3a2a22, beard: true, iris: 0x4a6a3a, id: 205, build: 1.05, tall: 1.03 }),
  eng: () => bean(0x6a4ad8, { skin: 0xc89a70, hair: 0x2a1a14, hairStyle: 'curly', outfit: 'hoodie', accent: 0xffc83d, pants: 0x24304a, shoe: 0xf2f0ea, glasses: true, iris: 0x3a2a1a, id: 207, build: 0.98 }),
  you: () => bean(0xe8402e, { skin: 0xe0b090, hair: 0x2a1a10, hairStyle: 'spiky', outfit: 'hoodie', accent: 0xffffff, pants: 0x24304a, shoe: 0xf2f0ea, headphones: 0xC6FF3D, iris: 0x3a5a2a, id: 209, build: 0.96, tall: 0.98 }),
  crowd: i => bean([0x3a6ad8, 0xd84a4a, 0xf2f2ee, 0x4a9a5a, 0xe8b03a, 0x8a5ad8, 0x2a2f3a, 0xe87a3a][i % 8], { id: 230 + i * 3, outfit: ['suit', 'shirt', 'tee', 'dress', 'coat', 'tee', 'shirt', 'sweater'][i % 8] }),
};

// =====================================================================
// CITY (dusk + night): skyline that blacks out as a wave, a street, the bridge, the night sky
// =====================================================================
const city = mkSet('city');
mkFloor(city, 900, 900, 0x22252e, 'tile', 6);
const SKYL = mkSkyline(city, { n: 170, x: [-130, 130], z: [-420, -150], h: [22, 90], w: [8, 18], seed: 3, col: 0x1c2036 });
// water in front of the skyline (the hook looks across a river)
{ const wt = new THREE.Mesh(new THREE.PlaneGeometry(900, 130), toon(0x1a2a48)); wt.rotation.x = -Math.PI / 2; wt.position.set(0, 0.05, -70); city.add(wt); }
const RIVERG = new THREE.Mesh(new THREE.PlaneGeometry(260, 34), new THREE.MeshBasicMaterial({ color: 0xffb060, transparent: true, opacity: 0.0, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false })); RIVERG.rotation.x = -Math.PI / 2; RIVERG.position.set(0, 0.08, -110); RIVERG.scale.set(1.4, 3, 1); city.add(RIVERG);
// the near street (x = 200 group): facades with lit windows and shop signs
const STREET = new THREE.Group(); city.add(STREET); STREET.position.set(200, 0, 0);
mkFloor(STREET, 9, 80, 0x2a2a30, 'tile', 3).position.z = -25;
for (const s of [-1, 1]) { const sw = box(3, 0.16, 80, 0x6a6a72, 1.0, STREET); sw.position.set(s * 6, 0.08, -25); }
const NEAR = mkSkyline(STREET, { list: [[-10, -4, 6, 8, 16], [-10, -13, 6, 9, 24], [-10, -23, 6, 9, 13], [-10, -33, 6, 10, 30], [-10, -44, 6, 9, 20], [10, -3, 6, 8, 20], [10, -12, 6, 9, 14], [10, -22, 6, 9, 28], [10, -32, 6, 10, 18], [10, -43, 6, 9, 34]], col: 0x3a3340, seed: 7 });
const SIGNS = []; [['DELI', 0xff5a5a], ['PIZZA', 0xffc83d], ['OPEN 24H', 0x5af0ff], ['BOOKS', 0xb08aff], ['PHARMACY', 0x5aff7a], ['DINER', 0xff7ad8]].forEach(([t, c], i) => { const s = i % 2 ? 1 : -1, m = labelPlane(t, '#' + c.toString(16).padStart(6, '0'), 70, 512, 128, 2.2, 0.55, '#120e18', '#' + c.toString(16).padStart(6, '0')); m.position.set(s * 6.95, 3.1, -4 - Math.floor(i / 2) * 10 - (s > 0 ? 1 : 0)); m.rotation.y = -s * Math.PI / 2; STREET.add(m); SIGNS.push(m); });
const SLAMPS = []; for (let k = 0; k < 5; k++) for (const s of [-1, 1]) { const g = new THREE.Group(); STREET.add(g); g.position.set(s * 5.2, 0, -2 - k * 10 - (s > 0 ? 5 : 0)); box(0.12, 4.6, 0.12, 0x2a2a32, 1.1, g).position.y = 2.3; box(0.9, 0.1, 0.12, 0x2a2a32, 1.1, g).position.set(-s * 0.4, 4.6, 0); const b = new THREE.Mesh(new THREE.SphereGeometry(0.18, 10, 8), glowMat(0xffd090, 2.4)); b.position.set(-s * 0.8, 4.5, 0); g.add(b); SLAMPS.push(b); }
const STL = new THREE.PointLight(0xffc080, 0, 30, 1.2); STL.position.set(0, 5, -6); STREET.add(STL); const STL2 = new THREE.PointLight(0xffc080, 0, 30, 1.2); STL2.position.set(0, 5, -20); STREET.add(STL2);
// traffic light (3 lamps) + cars
const TLIGHT = new THREE.Group(); STREET.add(TLIGHT); TLIGHT.position.set(4.6, 0, -7); box(0.14, 3.4, 0.14, 0x2a2a32, 1.1, TLIGHT).position.y = 1.7; box(0.4, 1.1, 0.35, 0x1a1a1e, 1.05, TLIGHT).position.y = 3.7; const TLAMP = [0xff3020, 0xffc020, 0x30ff60].map((c, i) => { const m = new THREE.Mesh(new THREE.CircleGeometry(0.11, 14), glowMat(c, 2.2)); m.position.set(0, 4.0 - i * 0.32, 0.18); TLIGHT.add(m); m.c = c; return m; });
function mkCar(parent, col) { const g = new THREE.Group(); parent.add(g); box(1.8, 0.6, 4.2, col, 1.03, g).position.y = 0.55; box(1.6, 0.55, 2.2, col, 1.03, g).position.set(0, 1.1, -0.2); const gl = box(1.62, 0.42, 2.0, 0x26324a, 1.0, g); gl.position.set(0, 1.12, -0.2); for (const [x, z] of [[-0.85, 1.3], [0.85, 1.3], [-0.85, -1.3], [0.85, -1.3]]) { const w = inked(new THREE.CylinderGeometry(0.34, 0.34, 0.25, 14), toon(0x18181c), 1.08, g); w.rotation.z = Math.PI / 2; w.position.set(x, 0.34, z); }
  g.heads = [-0.55, 0.55].map(x => { const m = new THREE.Mesh(new THREE.CircleGeometry(0.13, 12), glowMat(0xfff0d0, 2.4)); m.position.set(x, 0.62, 2.12); g.add(m); return m; }); g.tails = [-0.6, 0.6].map(x => { const m = new THREE.Mesh(new THREE.PlaneGeometry(0.3, 0.12), glowMat(0xff2020, 2)); m.position.set(x, 0.65, -2.12); m.rotation.y = Math.PI; g.add(m); return m; }); return g; }
const CARS = [0xffc020, 0xd8d8e0, 0x3a5ab8, 0xffc020].map(c => mkCar(STREET, c));
const PEDS = [...Array(9).keys()].map(i => { const b = LOOK.crowd(i); STREET.add(b.g); return b; });
// the bridge (x = -300 group): deck, two towers, main cables + hangers, a walking crowd
const BRIDGE = new THREE.Group(); city.add(BRIDGE); BRIDGE.position.set(-300, 0, 0);
box(12, 0.6, 160, 0x5a5048, 1.01, BRIDGE).position.set(0, 7.7, -40); mkFloor(BRIDGE, 11, 160, 0x7a6a5a, 'board', 3).position.set(0, 8.02, -40);
for (const s of [-1, 1]) box(0.15, 1.0, 160, 0x4a4038, 1.02, BRIDGE).position.set(s * 5.7, 8.5, -40);
for (const zt of [-10, -90]) { const tw = new THREE.Group(); BRIDGE.add(tw); tw.position.z = zt; for (const s of [-1, 1]) box(2.2, 40, 2.6, 0x8a7a68, 1.015, tw).position.set(s * 6.2, 20, 0); box(14.6, 3, 2.6, 0x8a7a68, 1.015, tw).position.set(0, 37, 0); box(14.6, 2, 2.6, 0x8a7a68, 1.015, tw).position.set(0, 24, 0);
  for (const s of [-1, 1]) { const arch = box(1.6, 8, 0.4, 0x2a2420, 1.0, tw); arch.position.set(s * 2.6, 30, 1.32); } }
const BCAB = []; for (const s of [-1, 1]) { BCAB.push(mkWire(BRIDGE, V3(s * 6.2, 38, -10), V3(s * 6.2, 38, -90), 14, 0.22, 0x5a5048)); BCAB.push(mkWire(BRIDGE, V3(s * 6.2, 38, -10), V3(s * 6.2, 9, 40), 2, 0.22, 0x5a5048));
  for (let k = 1; k < 16; k++) { const u = k / 16, p = wireAt(V3(s * 6.2, 38, -10), V3(s * 6.2, 38, -90), 14, u); const h = p.y - 8.5, m = box(0.06, h, 0.06, 0x5a5048, 1.0, BRIDGE); m.position.set(s * 6.2, 8.5 + h / 2, p.z); } }
const BSKY = mkSkyline(BRIDGE, { n: 60, x: [-80, 80], z: [-330, -150], h: [16, 60], w: [6, 12], seed: 11 });
const WALKERS = [...Array(22).keys()].map(i => { const b = LOOK.crowd(i + 20); BRIDGE.add(b.g); return b; });
// night sky: a milky-way band far away (only when the city is dark)
const MILKY = (() => { const T = canvasTex(1024, 1024), c = T.x; c.fillStyle = '#000'; c.fillRect(0, 0, 1024, 1024); c.save(); c.translate(512, 512); c.rotate(-0.6); c.globalCompositeOperation = 'lighter';
  for (let i = 0; i < 2600; i++) { const x = (rnd(i) - 0.5) * 1400, y = (rnd(i + 0.5) + rnd(i + 0.7) + rnd(i + 0.9) - 1.5) * 120, a = 0.25 + 0.75 * rnd(i + 0.3) ** 3; c.fillStyle = `rgba(${200 + 55 * rnd(i + 2) | 0},${210 + 45 * rnd(i + 3) | 0},255,${a})`; c.beginPath(); c.arc(x, y, 0.6 + 1.8 * rnd(i + 0.1) ** 4, 0, 7); c.fill(); }
  for (let i = 0; i < 40; i++) { const g = c.createRadialGradient((rnd(i) - 0.5) * 1100, (rnd(i + 1) - 0.5) * 120, 0, (rnd(i) - 0.5) * 1100, (rnd(i + 1) - 0.5) * 120, 90 + 80 * rnd(i + 2)); g.addColorStop(0, `rgba(${170 + 60 * rnd(i + 4) | 0},150,255,0.10)`); g.addColorStop(1, 'rgba(0,0,0,0)'); c.fillStyle = g; c.fillRect(-700, -300, 1400, 600); }
  c.restore(); T.t.needsUpdate = true; const m = new THREE.Mesh(new THREE.PlaneGeometry(1600, 1600), new THREE.MeshBasicMaterial({ map: T.t, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false, fog: false })); m.userData.noShadow = true; scene.add(m); m.visible = false; return m; })();

// =====================================================================
// CONTROL ROOM: video wall of the grid, three desks facing the camera, wall clock, alarm panel, server corner
// =====================================================================
const control = mkSet('control');
mkFloor(control, 16, 12, 0x4a4f5e, 'tile', 2).position.z = 1;
mkWall(control, 16, 5, 0, 2.5, -4.2, 0, 0x2c3648); mkWall(control, 12, 5, -7.2, 2.5, 1, Math.PI / 2, 0x34405a); mkWall(control, 12, 5, 7.2, 2.5, 1, -Math.PI / 2, 0x34405a);
{ const c = new THREE.Mesh(new THREE.PlaneGeometry(16, 12), toon(0x20283a)); c.rotation.x = Math.PI / 2; c.position.set(0, 5, 1); control.add(c); }
// the video wall: the grid map (nodes + lines); state drawn per shot
const VWALL = (() => { const fr = box(7.6, 3.5, 0.2, 0x15181f, 1.01, control); fr.position.set(0, 2.55, -4.05); return boardMesh(control, 7.3, 3.2, 1460, 640, () => {}); })(); VWALL.position.set(0, 2.55, -3.93);
const GNODES = [[150, 420], [330, 300], [470, 470], [560, 210], [720, 380], [860, 230], [980, 470], [1110, 300], [1280, 170], [1300, 440], [620, 560], [400, 140]];
const GLINES = [[0, 1], [1, 2], [1, 3], [2, 4], [3, 4], [3, 5], [4, 6], [5, 7], [6, 7], [7, 8], [7, 9], [6, 9], [2, 10], [10, 6], [11, 3], [11, 1], [4, 5]];
const OHIO_LINES = [4, 5, 9]; // the lines that trip (index in GLINES): 3:05, then two more
function drawGrid(c, W, H, st) { // st: { off: [line idx], red: 0..1 overload, frozen, t, alarms: n, alarmTxt }
  c.fillStyle = '#06101c'; c.fillRect(0, 0, W, H); c.strokeStyle = 'rgba(80,140,200,0.12)'; c.lineWidth = 2; for (let x = 0; x < W; x += 40) { c.beginPath(); c.moveTo(x, 0); c.lineTo(x, H); c.stroke(); } for (let y = 0; y < H; y += 40) { c.beginPath(); c.moveTo(0, y); c.lineTo(W, y); c.stroke(); }
  GLINES.forEach(([a, b], i) => { const off = (st.off || []).includes(i), red = st.red && rnd(i + 3) < st.red; c.strokeStyle = off ? '#5a6070' : red ? '#ff3b50' : '#3dff8a'; c.lineWidth = off ? 6 : 10; c.setLineDash(off ? [14, 14] : []); c.beginPath(); c.moveTo(...GNODES[a]); c.lineTo(...GNODES[b]); c.stroke(); c.setLineDash([]);
    if (!off && !st.frozen) { const u = ((st.t || 0) * 0.5 + rnd(i)) % 1; c.fillStyle = red ? '#ffd0d0' : '#d8ffe8'; c.beginPath(); c.arc(lerp(GNODES[a][0], GNODES[b][0], u), lerp(GNODES[a][1], GNODES[b][1], u), 7, 0, 7); c.fill(); } });
  GNODES.forEach(([x, y], i) => { c.fillStyle = '#0b1a2a'; c.beginPath(); c.arc(x, y, 22, 0, 7); c.fill(); c.strokeStyle = st.red && rnd(i + 9) < st.red ? '#ff3b50' : '#3de8ff'; c.lineWidth = 7; c.stroke(); });
  pill(c, 174, 20, 420, 76, 'rgba(10,20,34,0.95)', '#2a4a6a', 5); TXT(c, 'POWER GRID', 384, 58, 44, '#f5f5f7');
  const al = st.alarmTxt ?? 'ALARMS: 0', alc = st.alarmCol ?? '#5aff7a'; pill(c, W - 620, 20, 446, 76, 'rgba(10,20,34,0.95)', alc, 5); TXT(c, al, W - 397, 58, 44, alc);
  if (st.frozen) { MONO(c, 'LAST UPDATE 2:14 PM', W - 600, 130, 26, 'rgba(180,190,210,0.7)'); } }
// three desks facing the camera (monitor at each operator's left, turned toward him and a front-left camera)
const DESKS = [-2.6, 0, 2.6].map((x, i) => { const g = new THREE.Group(); control.add(g); g.position.set(x, 0, -0.9); box(2.0, 0.07, 0.85, 0x8a8f9c, 1.03, g).position.y = 0.76; box(1.9, 0.68, 0.06, 0x5a5f6c, 1.03, g).position.set(0, 0.38, 0.38);
  const mon = new THREE.Group(); g.add(mon); mon.position.set(0.62, 0.79, -0.05); mon.rotation.y = -2.31; box(0.62, 0.44, 0.05, 0x22242c, 1.04, mon).position.y = 0.32; box(0.06, 0.12, 0.06, 0x22242c, 1.05, mon).position.y = 0.06;
  const scr = boardMesh(mon, 0.56, 0.38, 336, 228, (c, W, H) => drawGrid(c, W, H, {})); scr.position.set(0, 0.32, 0.03); g.scr = scr; mon.scr = scr; g.mon = mon;
  box(0.4, 0.02, 0.14, 0x2a2c34, 1.06, g).position.set(0.05, 0.8, -0.12); return g; });
// coffee mug + desk phone on OP1's desk
const MUG = (() => { const g = new THREE.Group(); DESKS[1].add(g); g.position.set(-0.55, 0.8, 0.0); inked(new THREE.CylinderGeometry(0.05, 0.045, 0.11, 14), toon(0xf2f0ea), 1.08, g).position.y = 0.055; return g; })();
const PHONE = (() => { const g = new THREE.Group(); DESKS[0].add(g); g.position.set(-0.5, 0.8, 0.05); g.rotation.y = 0.4; box(0.24, 0.07, 0.2, 0xb02a2a, 1.06, g).position.y = 0.035; const hs = new THREE.Group(); g.add(hs); hs.position.set(0, 0.09, 0); box(0.26, 0.05, 0.07, 0xb02a2a, 1.07, hs); g.hs = hs; const led = new THREE.Mesh(new THREE.CircleGeometry(0.012, 8), glowMat(0xff4030, 3)); led.rotation.x = -Math.PI / 2; led.position.set(0.08, 0.072, 0.07); g.add(led); g.led = led; return g; })();
const OPS = [LOOK.op2(), LOOK.op1(), LOOK.op3()]; OPS.forEach((b, i) => { control.add(b.g); mkChair(control, DESKS[i].position.x, DESKS[i].position.z - 0.62, 0, 0x2a2a34); });
// wall clock (analog + digital readout), over the video wall
const CLOCK = (() => { const g = new THREE.Group(); control.add(g); g.position.set(0, 4.55, -4.0); const face = boardMesh(g, 0.75, 0.75, 1024, 1024, () => {}); face.position.z = 0.05; inked(new THREE.CylinderGeometry(0.42, 0.42, 0.06, 32), toon(0x15181f), 1.04, g).rotation.x = Math.PI / 2; g.face = face; return g; })();
function drawClock(c, W, H, mins, flash = 0) { c.clearRect(0, 0, W, H); c.save(); c.scale(W / 400, H / 400); c.fillStyle = '#f5f2ea'; c.beginPath(); c.arc(200, 200, 190, 0, 7); c.fill(); c.strokeStyle = '#15181f'; c.lineWidth = 12; c.stroke();
  for (let i = 0; i < 12; i++) { const a = i / 12 * 6.283; c.lineWidth = i % 3 ? 6 : 12; c.beginPath(); c.moveTo(200 + Math.sin(a) * 150, 200 - Math.cos(a) * 150); c.lineTo(200 + Math.sin(a) * 175, 200 - Math.cos(a) * 175); c.stroke(); }
  const h = mins / 60, ha = (h % 12) / 12 * 6.283, ma = (mins % 60) / 60 * 6.283; c.lineCap = 'round'; c.lineWidth = 16; c.beginPath(); c.moveTo(200, 200); c.lineTo(200 + Math.sin(ha) * 95, 200 - Math.cos(ha) * 95); c.stroke(); c.lineWidth = 10; c.beginPath(); c.moveTo(200, 200); c.lineTo(200 + Math.sin(ma) * 145, 200 - Math.cos(ma) * 145); c.stroke();
  c.fillStyle = '#e8402e'; c.beginPath(); c.arc(200, 200, 14, 0, 7); c.fill(); const hh = Math.floor(mins / 60) % 12 || 12, mm = Math.floor(mins % 60); pill(c, 110, 262, 180, 62, flash > 0.5 ? '#e8402e' : '#15181f'); c.font = '700 44px Space Grotesk'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = '#fff'; c.fillText(`${hh}:${String(mm).padStart(2, '0')}`, 200, 294); c.restore(); }
// the alarm panel on the left wall: red beacon dome, speaker grille, small alarm list screen
const APANEL = (() => { const g = new THREE.Group(); control.add(g); g.position.set(-7.1, 2.1, -1.6); g.rotation.y = Math.PI / 2; box(1.3, 1.7, 0.16, 0x5a6070, 1.02, g);
  const dome = new THREE.Mesh(new THREE.SphereGeometry(0.17, 20, 12, 0, Math.PI * 2, 0, Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0x5a1010, toneMapped: false })); dome.position.set(0, 1.0, 0.0); dome.scale.set(1, 1.3, 1); g.add(dome); g.dome = dome; inked(new THREE.CylinderGeometry(0.2, 0.2, 0.08, 20), toon(0x2a2c34), 1.05, g).position.set(0, 0.93, 0);
  const grille = boardMesh(g, 0.5, 0.5, 200, 200, (c, W, H) => { c.fillStyle = '#2a2c34'; c.beginPath(); c.arc(100, 100, 96, 0, 7); c.fill(); c.fillStyle = '#101116'; for (let y = 20; y < 190; y += 18) for (let x = 20; x < 190; x += 18) if ((x - 100) ** 2 + (y - 100) ** 2 < 80 ** 2) { c.beginPath(); c.arc(x, y, 5, 0, 7); c.fill(); } }); grille.position.set(-0.32, 0.38, 0.09);
  const lcd = boardMesh(g, 0.56, 0.7, 280, 350, () => {}); lcd.position.set(0.3, -0.05, 0.09); g.lcd = lcd; const lab = labelPlane('ALARM', '#f5f5f7', 60, 320, 96, 0.55, 0.16, '#a01818', '#07070c'); lab.position.set(0, 0.72, 0.09); g.add(lab); return g; })();
function drawAlarmLCD(c, W, H, mode, t) { c.fillStyle = '#08140c'; c.fillRect(0, 0, W, H); MONO(c, 'ALARM LOG', 20, 30, 26, '#5aff7a');
  if (mode === 'run') { ['13:58 OK', '14:03 OK', '14:09 OK', '14:13 OK'].forEach((s, i) => MONO(c, s, 20, 80 + i * 44, 26, '#5aff7a')); }
  else { ['13:58 OK', '14:03 OK', '14:09 OK', '14:13 OK', '14:14 ...'].forEach((s, i) => MONO(c, s, 20, 80 + i * 44, 26, i === 4 ? '#ffb02e' : '#5aff7a')); c.save(); c.translate(W / 2, 300); c.rotate(mode === 'dead' ? 0 : t * 5); c.strokeStyle = '#ffb02e'; c.lineWidth = 8; c.beginPath(); c.arc(0, 0, 26, 0, 4.4); c.stroke(); c.restore(); if (mode === 'dead') MONO(c, 'NO RESPONSE', W / 2, 300, 28, REDC, 'center'); } }
// window wall (right): hot afternoon sun, view of pylons
const WIN = (() => { const g = new THREE.Group(); control.add(g); g.position.set(7.15, 2.4, 0.5); g.rotation.y = -Math.PI / 2; const v = boardMesh(g, 4.4, 2.2, 880, 440, (c, W, H) => { const s = c.createLinearGradient(0, 0, 0, H); s.addColorStop(0, '#6ab4f0'); s.addColorStop(1, '#fff0c8'); c.fillStyle = s; c.fillRect(0, 0, W, H); c.fillStyle = '#6aa84a'; c.fillRect(0, H * 0.72, W, H); c.fillStyle = '#3f8a3a'; for (let i = 0; i < 12; i++) { c.beginPath(); c.arc(i * 80 + 20, H * 0.72, 50 + rnd(i) * 30, 0, 7); c.fill(); } c.strokeStyle = '#5a606a'; c.lineWidth = 5; for (const x of [200, 520, 820]) { c.beginPath(); c.moveTo(x - 30, H * 0.75); c.lineTo(x, H * 0.25); c.lineTo(x + 30, H * 0.75); c.stroke(); c.beginPath(); c.moveTo(x - 50, H * 0.33); c.lineTo(x + 50, H * 0.33); c.stroke(); } c.strokeStyle = '#2a2a30'; c.lineWidth = 2; for (const y of [0.34, 0.36]) { c.beginPath(); c.moveTo(0, H * y + 20); c.quadraticCurveTo(360, H * y + 60, 520, H * y); c.quadraticCurveTo(680, H * y + 60, 880, H * y + 10); c.stroke(); } }); v.position.z = -0.02;
  for (const x of [-2.25, 0, 2.25]) box(0.1, 2.3, 0.12, 0xe8e4dc, 1.03, g).position.set(x, 0, 0); for (const y of [-1.12, 1.12]) box(4.6, 0.1, 0.12, 0xe8e4dc, 1.03, g).position.set(0, y, 0); return g; })();
const SUNSH = shaft(control, 3.0, 8, 0xffd8a0, 0.08); SUNSH.position.set(4.6, 2.6, 0.6); SUNSH.rotation.set(0, -1.2, 0.9);
const CFILL = new THREE.PointLight(0xffe0b0, 0, 16, 1.1); CFILL.position.set(0, 3.6, 2.6); control.add(CFILL); const WALLGL = new THREE.PointLight(0x3dff8a, 0, 8, 1.4); WALLGL.position.set(0, 2.4, -2.6); control.add(WALLGL);
// server corner: MAIN + BACKUP racks
const RACKS = [0, 1].map(i => { const g = new THREE.Group(); control.add(g); g.position.set(5.0 + i * 1.0, 0, -3.5); box(0.85, 2.1, 0.8, 0x22252e, 1.02, g).position.y = 1.05; const f = boardMesh(g, 0.72, 1.85, 144, 370, () => {}); f.position.set(0, 1.07, 0.41); g.f = f; const lab = labelPlane(i ? 'BACKUP' : 'MAIN', '#f5f5f7', 56, 320, 96, 0.7, 0.21, '#15181f', i ? '#ffb02e' : '#3de8ff'); lab.position.set(0, 2.3, 0.41); g.add(lab); return g; });
function drawRack(c, W, H, st, t) { c.fillStyle = '#101218'; c.fillRect(0, 0, W, H); for (let r = 0; r < 12; r++) { c.fillStyle = '#1a1d26'; c.fillRect(8, 8 + r * 30, W - 16, 24); for (let k = 0; k < 6; k++) { const on = st === 'ok' ? Math.sin(t * (7 + k) + r * 3 + k) > -0.2 : st === 'fail' ? (rnd(r * 7 + k) < 0.3 && Math.sin(t * 20 + r) > 0) : false; c.fillStyle = on ? (st === 'fail' ? '#ff3b50' : (k % 3 ? '#5aff7a' : '#3de8ff')) : '#2a2d36'; c.fillRect(16 + k * 20, 16 + r * 30, 10, 8); } } }
const RSHARDS = mkShards(control, 14, [0xffd070, 0x8a90a0], 0.04, { up: 2.2, out: 1.5, y0: 1.4 });
// night desk for the bug hunt (weeks): lamp + printouts + calendar
const NDESK = (() => { const g = new THREE.Group(); control.add(g); g.position.set(-4.6, 0, 2.2); g.rotation.y = 0.35; box(1.8, 0.07, 0.8, 0x6a5040, 1.03, g).position.y = 0.76; for (const [a, b2] of [[-0.82, -0.34], [0.82, -0.34], [-0.82, 0.34], [0.82, 0.34]]) box(0.06, 0.74, 0.06, 0x4a3a2a, 1.06, g).position.set(a, 0.37, b2);
  const mon = new THREE.Group(); g.add(mon); mon.position.set(-0.5, 0.79, -0.1); mon.rotation.y = 0.5; box(0.7, 0.5, 0.05, 0x22242c, 1.04, mon).position.y = 0.36; const sc = boardMesh(mon, 0.64, 0.44, 384, 264, () => {}); sc.position.set(0, 0.36, -0.03); sc.rotation.y = Math.PI; g.sc = sc;
  for (let i = 0; i < 6; i++) { const p = box(0.3, 0.012, 0.4, 0xf4f2ec, 1.0, g); p.position.set(0.45 + (rnd(i) - 0.5) * 0.1, 0.8 + i * 0.014, 0.05); p.rotation.y = (rnd(i + 3) - 0.5) * 0.4; }
  const cal = boardMesh(g, 0.4, 0.5, 240, 300, () => {}); cal.position.set(0.5, 1.75, -0.9); g.cal = cal; return g; })();
const NLAMP = new THREE.PointLight(0xffc070, 0, 6, 1.3); NLAMP.position.set(-4.0, 1.7, 2.6); control.add(NLAMP);
const ENG = LOOK.eng(); control.add(ENG.g); mkChair(control, -4.6 + Math.sin(0.35) * 0.0, 2.2 - 0.62, 0.35, 0x2a2a34);

// =====================================================================
// FIELD (Ohio, hot summer day): pylons in a row, sagging wires, overgrown trees, a power plant
// =====================================================================
const field = mkSet('field');
mkFloor(field, 1400, 1400, 0x6aa84a, 'board', 8);
const HILLS = []; for (let i = 0; i < 14; i++) { const h = inked(new THREE.SphereGeometry(1, 20, 12), toon([0x5a9a44, 0x4f8e3e, 0x67a64c][i % 3]), 1.004, field); h.scale.set(60 + rnd(i) * 70, 14 + rnd(i + 1) * 16, 50); h.position.set((rnd(i + 2) - 0.5) * 700, -4, -330 - rnd(i + 3) * 150); }
const PYLZ = [40, 0, -40, -80, -120, -160, -200, -240, -280]; const PYL = PYLZ.map((z, i) => { const p = mkPylon(field, 16); p.position.set(0, 0, z); return p; });
const tipW = (p, k) => p.localToWorld(p.tips[k].clone()); field.updateMatrixWorld(true);
const SPANS = []; for (let i = 0; i < PYL.length - 1; i++) for (let k = 0; k < 4; k++) { const a = tipW(PYL[i], k), b = tipW(PYL[i + 1], k); SPANS.push({ i, k, a, b, w: mkWire(field, a, b, 1.6, 0.045) }); }
// trees: overgrown ones right under the wires of span 1 (the 3:05 line), 3 and 5; the rest along the line
const TREES = []; for (let i = 0; i < 26; i++) { const z = 30 - i * 12 - rnd(i) * 6, side = i % 2 ? 1 : -1, x = side * (6 + rnd(i + 2) * 14); TREES.push(mkTree(field, 1.6 + rnd(i + 4) * 1.0, i)); TREES[i].position.set(x, 0, z); }
const BADTREES = [[1, 0, -20], [3, 1, -100], [5, 0, -180]].map(([si, k, z], j) => { const s = SPANS.find(q => q.i === si && q.k === k), p = wireAt(s.a, s.b, 1.6, 0.5); const t = mkTree(field, 1, 50 + j); t.updateMatrixWorld(true); const bb = new THREE.Box3().setFromObject(t); t.scale.setScalar((p.y - 1.0) / bb.max.y); t.position.set(p.x, 0, p.z); return { tree: t, span: s, top: p.y - 1.0 }; });
const ARC = mkArc(field, 0xc8e8ff); const ARC2 = mkArc(field, 0xc8e8ff);
const SMOKE = []; for (let i = 0; i < 10; i++) { const m = inked(new THREE.IcosahedronGeometry(0.5, 1), toon(0xe4e4e8), 1.06, field); m.visible = false; SMOKE.push(m); }
// power plant (x = -160): boiler house, chimney, two cooling towers with steam puffs; windows that go dark
const PLANT = new THREE.Group(); field.add(PLANT); PLANT.position.set(-160, 0, -160);
box(40, 18, 22, 0x8a5a48, 1.01, PLANT).position.set(0, 9, 0); box(22, 10, 18, 0x6a6a74, 1.01, PLANT).position.set(-26, 5, 4);
{ const ch = inked(new THREE.CylinderGeometry(2.2, 3.2, 62, 20), toon(0xd8d0c4), 1.02, PLANT); ch.position.set(12, 31, -4); for (const y of [52, 58]) { const r = inked(new THREE.CylinderGeometry(2.35, 2.35, 2, 20), toon(0xd04030), 1.02, PLANT); r.position.set(12, y, -4); } }
const CTOWERS = [[-40, -30], [-12, -40]].map(([x, z]) => { const pts = []; for (let i = 0; i <= 12; i++) { const y = i / 12; pts.push(new THREE.Vector2(12 * (0.62 + 0.45 * (2 * y - 1.25) ** 2), y * 38)); } const m = inked(new THREE.LatheGeometry(pts, 32), toon(0xa8acb4, { side: THREE.DoubleSide }), 1.01, PLANT); m.position.set(x, 0, z); return m; });
const STEAM = []; for (let t2 = 0; t2 < 2; t2++) for (let i = 0; i < 9; i++) { const m = inked(new THREE.IcosahedronGeometry(1, 1), toon(0xf4f4f6), 1.04, PLANT); m.userData.tw = t2; m.userData.i = i; STEAM.push(m); }
const PWIN = mkSkyline(PLANT, { list: [[0, 0, 40, 22, 18]], col: 0xb8b0a0, seed: 21 }); PWIN.children[0].children[0].visible = false; // only the window planes of the boiler house
const PLANTLAB = labelPlane('POWER PLANT', '#f5f5f7', 60, 512, 112, 9, 2.0, '#15181f', '#ffb02e'); PLANTLAB.position.set(0, 21, 11.2); PLANT.add(PLANTLAB);

// =====================================================================
// VOID: inside the alarm software (two processes grab the same data; the alarm program loops)
// =====================================================================
const voidS = mkSet('void');
const VFLOOR = (() => { const T = canvasTex(512, 512), c = T.x; c.fillStyle = '#060a1c'; c.fillRect(0, 0, 512, 512); c.strokeStyle = 'rgba(61,232,255,0.35)'; c.lineWidth = 3; for (let i = 0; i <= 512; i += 64) { c.beginPath(); c.moveTo(i, 0); c.lineTo(i, 512); c.stroke(); c.beginPath(); c.moveTo(0, i); c.lineTo(512, i); c.stroke(); } T.t.wrapS = T.t.wrapT = THREE.RepeatWrapping; T.t.repeat.set(40, 40); T.t.needsUpdate = true; const m = new THREE.Mesh(new THREE.PlaneGeometry(160, 160), new THREE.MeshBasicMaterial({ map: T.t, toneMapped: false })); m.rotation.x = -Math.PI / 2; voidS.add(m); return m; })();
const CODECOLS = []; for (let i = 0; i < 26; i++) { const m = boardMesh(voidS, 1.2, 9, 120, 900, (c, W, H) => { for (let y = 20; y < H; y += 30) { const s = ['if', 'lock', 'write', 'alarm', 'for', 'log', 'data', '0x3F', 'while', 'read', '}', 'push'][Math.floor(rnd(i * 50 + y) * 12)]; c.font = '500 22px "JetBrains Mono"'; c.fillStyle = `rgba(61,232,255,${0.25 + 0.6 * rnd(i + y)})`; c.fillText(s, 10 + rnd(y + i) * 40, y); } }); const a = i / 26 * 6.283, r = 9 + rnd(i) * 7; m.position.set(Math.sin(a) * r, 4.5, Math.cos(a) * r - 2); m.lookAt(0, 4.5, -2); CODECOLS.push(m); }
// the shared data block
const DATA = (() => { const g = new THREE.Group(); voidS.add(g); g.position.set(0, 1.0, -2); const T = canvasTex(256, 256), c = T.x; c.fillStyle = '#0a2a3a'; c.fillRect(0, 0, 256, 256); c.strokeStyle = '#3de8ff'; c.lineWidth = 14; c.strokeRect(8, 8, 240, 240); for (let y = 0; y < 6; y++) for (let x = 0; x < 6; x++) { c.fillStyle = rnd(x + y * 7) > 0.5 ? '#3de8ff' : '#1a5a7a'; c.fillRect(30 + x * 34, 30 + y * 34, 24, 24); } T.t.needsUpdate = true;
  g.cube = new THREE.Mesh(new THREE.BoxGeometry(0.8, 0.8, 0.8), new THREE.MeshBasicMaterial({ map: T.t, toneMapped: false })); g.add(g.cube); g.halves = [-1, 1].map(s => { const m = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.8, 0.8), new THREE.MeshBasicMaterial({ map: T.t, toneMapped: false, color: 0xff6070 })); m.visible = false; g.add(m); m.s = s; return m; });
  const lab = labelPlane('ALARM DATA', '#3de8ff', 58, 400, 96, 1.2, 0.29, '#06101c', '#3de8ff'); lab.position.set(0, 0.78, 0); g.add(lab); g.lab = lab; const ped = inked(new THREE.CylinderGeometry(0.6, 0.7, 0.55, 24), toon(0x1a2a48), 1.04, voidS); ped.position.set(0, 0.275, -2); return g; })();
// the two "processes": small original robots (ALARM = red siren head, LOGGER = blue visor); arms are simple tubes
function mkBot(col, head) { const g = new THREE.Group(), body = new THREE.Group(); g.add(body); body.position.y = 0.32;
  inked(new THREE.CylinderGeometry(0.26, 0.3, 0.5, 18), toon(col), 1.05, body).position.y = 0.25; const wl = inked(new THREE.TorusGeometry(0.17, 0.07, 10, 20), toon(0x22252e), 1.08, g); wl.rotation.y = Math.PI / 2; wl.position.y = 0.2; g.wheel = wl;
  const hd = new THREE.Group(); hd.position.y = 0.66; body.add(hd); inked(new THREE.SphereGeometry(0.24, 20, 14), toon(0xe8ecf2), 1.05, hd); const vis = new THREE.Mesh(new THREE.SphereGeometry(0.245, 20, 10, -0.9, 1.8, 1.1, 0.7), new THREE.MeshBasicMaterial({ color: 0x101420 })); hd.add(vis); vis.rotation.y = 0;
  const eyes = [-0.07, 0.07].map(x => { const e = new THREE.Mesh(new THREE.CircleGeometry(0.035, 12), glowMat(head === 'siren' ? 0xff6050 : 0x3de8ff, 2.4)); e.position.set(x, 0.0, 0.245); hd.add(e); return e; });
  let siren = null; if (head === 'siren') { siren = new THREE.Mesh(new THREE.SphereGeometry(0.11, 14, 10, 0, 6.283, 0, Math.PI / 2), new THREE.MeshBasicMaterial({ color: 0x601010, toneMapped: false })); siren.position.y = 0.22; siren.scale.y = 1.4; hd.add(siren); } else { const ant = box(0.02, 0.18, 0.02, 0x8a90a0, 1.1, hd); ant.position.y = 0.3; }
  const arms = [-1, 1].map(s => { const a = new THREE.Group(); a.position.set(s * 0.3, 0.38, 0); body.add(a); const m = inked(new THREE.CylinderGeometry(0.045, 0.045, 0.45, 8), toon(col), 1.12, a); m.position.y = -0.22; const hnd = inked(new THREE.SphereGeometry(0.07, 10, 8), toon(0xe8ecf2), 1.1, a); hnd.position.y = -0.46; return a; });
  g.upd = (o = {}) => { arms[0].rotation.set(o.aL ?? 0.15, 0, -(o.sL ?? 0.2)); arms[1].rotation.set(o.aR ?? 0.15, 0, o.sR ?? 0.2); hd.rotation.set(o.nod ?? 0, o.turn ?? 0, o.tilt ?? 0); body.rotation.z = o.lean ?? 0; body.position.y = 0.32 + (o.bob ?? 0); eyes.forEach(e => e.scale.setScalar(o.eye ?? 1)); if (siren) siren.material.color.setRGB(...(o.siren ? [3, 0.4, 0.3] : [0.38, 0.06, 0.06])); g.wheel.rotation.x = o.roll ?? 0; };
  g.upd(); voidS.add(g); return g; }
const BOTA = mkBot(0xd83a3a, 'siren'), BOTB = mkBot(0x3a6ad8, 'visor');
const ALAB = labelPlane('ALARM', '#ff6070', 60, 300, 90, 0.75, 0.22, '#06101c', '#ff6070'), BLAB = labelPlane('LOGGER', '#3de8ff', 60, 300, 90, 0.75, 0.22, '#06101c', '#3de8ff'); voidS.add(ALAB, BLAB);
// the endless loop: a glowing ring track with arrows
const LOOPR = (() => { const g = new THREE.Group(); voidS.add(g); g.position.set(14, 0.02, -2); const T = canvasTex(1024, 1024), c = T.x; c.strokeStyle = '#ffb02e'; c.lineWidth = 46; c.beginPath(); c.arc(512, 512, 420, 0, 7); c.stroke(); c.fillStyle = '#ffb02e'; for (let i = 0; i < 8; i++) { const a = i / 8 * 6.283; c.save(); c.translate(512 + Math.cos(a) * 420, 512 + Math.sin(a) * 420); c.rotate(a + Math.PI / 2 + Math.PI); c.beginPath(); c.moveTo(-40, -30); c.lineTo(0, 30); c.lineTo(40, -30); c.closePath(); c.fillStyle = '#07070c'; c.fill(); c.restore(); } T.t.needsUpdate = true;
  const m = new THREE.Mesh(new THREE.PlaneGeometry(4.6, 4.6), new THREE.MeshBasicMaterial({ map: T.t, transparent: true, toneMapped: false })); m.rotation.x = -Math.PI / 2; g.add(m); g.ring = m; const lab = labelPlane('STUCK IN A LOOP', '#ffb02e', 64, 640, 110, 2.6, 0.45, '#06101c', '#ffb02e'); lab.position.set(0, 2.5, -1.2); g.add(lab); g.lab = lab; return g; })();
const VBACK = new THREE.PointLight(0x3de8ff, 0, 20, 1.2); VBACK.position.set(0, 4, 2); voidS.add(VBACK);
// the cause card (two pedestals: a tree and the bug)
const CAUSE = (() => { const g = new THREE.Group(); voidS.add(g); g.position.set(-14, 0, -2); for (const x of [-0.85, 0.85]) inked(new THREE.CylinderGeometry(0.62, 0.7, 0.5, 24), toon(0x1a2a48), 1.04, g).position.set(x, 0.25, 0);
  const tr = mkTree(g, 0.42, 77); tr.position.set(-0.85, 0.5, 0); const bug = mkBot(0xd83a3a, 'siren'); voidS.remove(bug); g.add(bug); bug.position.set(0.85, 0.5, 0); bug.scale.setScalar(0.95); g.bug = bug; g.tree = tr;
  const plus = labelPlane('+', '#f5f5f7', 120, 160, 160, 0.5, 0.5); plus.position.set(0, 1.3, 0.2); g.add(plus); g.l1 = labelPlane('TREES', '#5aff7a', 64, 360, 100, 1.2, 0.33, '#06101c', '#5aff7a'); g.l1.position.set(-0.8, 3.05, 0.3); g.l1.scale.setScalar(0.8); g.l2 = labelPlane('1 TINY BUG', '#ff6070', 64, 440, 100, 1.45, 0.33, '#06101c', '#ff6070'); g.l2.position.set(0.8, 2.2, 0); g.l2.scale.setScalar(0.8); g.add(g.l1, g.l2); return g; })();

// =====================================================================
// MAP: dot map of the Great Lakes region, the grid as lines, cities that go dark
// =====================================================================
await landDots();
const mapS = mkSet('map');
const MLON = [-89, -69], MLAT = [37.5, 47.5], MW = 12, MH = 8.0;
const MBASE = dotMapTex(MLON, MLAT, 1500, 1000, { step: 13, col: '#26446e', bg: '#050b1c', lakes: true });
const MAPM = (() => { const T = canvasTex(1500, 1000); const m = new THREE.Mesh(new THREE.PlaneGeometry(MW, MH), new THREE.MeshBasicMaterial({ map: T.t, toneMapped: false })); m.rotation.x = -Math.PI / 2; mapS.add(m); m.T = T; m.k = ''; return m; })();
const CITY = { DETROIT: [-83.05, 42.33], CLEVELAND: [-81.69, 41.5], TORONTO: [-79.38, 43.65], 'NEW YORK': [-74.0, 40.71], OTTAWA: [-75.7, 45.42], BUFFALO: [-78.88, 42.89], ALBANY: [-73.75, 42.65], PITTSBURGH: [-80.0, 40.44], AKRON: [-81.52, 41.08], TOLEDO: [-83.55, 41.65], BOSTON: [-71.06, 42.36], PHILADELPHIA: [-75.17, 39.95] };
const OHIO0 = [-81.4, 41.25];
const mapXY = (lo, la) => { const [u, v] = MBASE.xy(lo, la); return [u * 1500, v * 1000]; };
const mapW = (lo, la, y = 0.02) => { const [u, v] = MBASE.xy(lo, la); return V3((u - 0.5) * MW, y, (v - 0.5) * MH); };
const MLINKS = [['DETROIT', 'TOLEDO'], ['TOLEDO', 'CLEVELAND'], ['CLEVELAND', 'AKRON'], ['AKRON', 'PITTSBURGH'], ['CLEVELAND', 'BUFFALO'], ['DETROIT', 'TORONTO'], ['TORONTO', 'BUFFALO'], ['BUFFALO', 'ALBANY'], ['ALBANY', 'NEW YORK'], ['PITTSBURGH', 'PHILADELPHIA'], ['PHILADELPHIA', 'NEW YORK'], ['TORONTO', 'OTTAWA'], ['OTTAWA', 'ALBANY'], ['ALBANY', 'BOSTON'], ['NEW YORK', 'BOSTON'], ['PITTSBURGH', 'BUFFALO']];
const DARKORDER = { AKRON: 0.0, CLEVELAND: 0.08, TOLEDO: 0.16, DETROIT: 0.24, PITTSBURGH: 0.5, TORONTO: 0.42, BUFFALO: 0.52, OTTAWA: 0.66, ALBANY: 0.72, 'NEW YORK': 0.82, BOSTON: 0.98, PHILADELPHIA: 2 };
function drawMap(q, t, show = {}) { // q: cascade 0..1 (cities go dark when q passes their DARKORDER), show: labels
  const c = MAPM.T.x; c.putImageData(MBASE.base, 0, 0);
  // the red overload wave from northeast Ohio
  if (q > 0) { const [ox, oy] = mapXY(...OHIO0), R = q * 1700; const g = c.createRadialGradient(ox, oy, Math.max(0, R - 160), ox, oy, R); g.addColorStop(0, 'rgba(255,59,80,0)'); g.addColorStop(0.7, 'rgba(255,59,80,0.35)'); g.addColorStop(1, 'rgba(255,59,80,0)'); c.fillStyle = g; c.fillRect(0, 0, 1500, 1000); }
  for (const [a, b] of MLINKS) { const da = q > DARKORDER[a], db = q > DARKORDER[b], A = mapXY(...CITY[a]), B = mapXY(...CITY[b]); c.lineWidth = 7; c.strokeStyle = da && db ? 'rgba(90,96,112,0.7)' : da || db ? '#ff3b50' : '#ffc83d'; c.beginPath(); c.moveTo(...A); c.lineTo(...B); c.stroke(); }
  for (const n in CITY) { const [x, y] = mapXY(...CITY[n]), dk = q > DARKORDER[n], fl = q > DARKORDER[n] - 0.05 && !dk ? 0.5 + 0.5 * Math.sin(t * 40) : 1, r = ['DETROIT', 'CLEVELAND', 'TORONTO', 'NEW YORK'].includes(n) ? 26 : 15;
    if (!dk) { const g = c.createRadialGradient(x, y, 0, x, y, r * 3.2); g.addColorStop(0, `rgba(255,210,110,${0.85 * fl})`); g.addColorStop(1, 'rgba(255,210,110,0)'); c.fillStyle = g; c.beginPath(); c.arc(x, y, r * 3.2, 0, 7); c.fill(); }
    c.fillStyle = dk ? '#2a2f3c' : '#fff4c8'; c.beginPath(); c.arc(x, y, r * 0.55, 0, 7); c.fill(); c.strokeStyle = '#07070c'; c.lineWidth = 4; c.stroke(); }
  const [ox, oy] = mapXY(...OHIO0); if (show.ohio) { c.strokeStyle = `rgba(255,59,80,${0.6 + 0.4 * Math.sin(t * 9)})`; c.lineWidth = 8; c.beginPath(); c.arc(ox, oy, 40 + 12 * Math.sin(t * 9), 0, 7); c.stroke(); }
  MAPM.T.t.needsUpdate = true; }
const MLABS = {}; for (const n of ['DETROIT', 'CLEVELAND', 'TORONTO', 'NEW YORK']) { const m = labelPlane(n, '#f5f5f7', 70, 520, 110, 1.7, 0.36, '#0b1220', '#ffc83d'); mapS.add(m); MLABS[n] = m; const p = mapW(...CITY[n], 0.5); m.position.copy(p); m.position.z -= 0.3; }
const OHLAB = labelPlane('OHIO', '#ff6070', 70, 300, 110, 1.0, 0.37, '#0b1220', '#ff6070'); mapS.add(OHLAB);

// =====================================================================
// SUBWAY: inside a car; the lights die, phones glow
// =====================================================================
const subway = mkSet('subway');
mkFloor(subway, 3.2, 18, 0x5a5a62, 'tile', 1);
for (const s of [-1, 1]) { mkWall(subway, 18, 2.4, s * 1.6, 1.2, 0, -s * Math.PI / 2, 0xb8bcc4); const seat = box(0.5, 0.42, 16, 0x3a6ab8, 1.02, subway); seat.position.set(s * 1.32, 0.21, 0); const back = box(0.1, 0.5, 16, 0x3a6ab8, 1.02, subway); back.position.set(s * 1.52, 0.6, 0); }
{ const c = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 18), toon(0xd8dce4)); c.rotation.x = Math.PI / 2; c.position.y = 2.4; subway.add(c); mkWall(subway, 3.2, 2.4, 0, 1.2, -8, 0, 0xa8acb4); }
const SWIN = []; for (let i = 0; i < 6; i++) for (const s of [-1, 1]) { const m = boardMesh(subway, 1.4, 0.65, 280, 130, (c, W, H) => { c.fillStyle = '#0a0a10'; c.fillRect(0, 0, W, H); }); m.position.set(s * 1.58, 1.45, -6.5 + i * 2.6); m.rotation.y = -s * Math.PI / 2; SWIN.push(m); }
const SLIGHTS = []; for (let i = 0; i < 6; i++) for (const s of [-1, 1]) { const m = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.05, 2.0), glowMat(0xf4f8ff, 2.0)); m.position.set(s * 0.8, 2.37, -6.5 + i * 2.6); subway.add(m); SLIGHTS.push(m); }
for (let i = 0; i < 6; i++) { const p = inked(new THREE.CylinderGeometry(0.025, 0.025, 2.4, 8), toon(0xd8dce4), 1.15, subway); p.position.set(0, 1.2, -6 + i * 2.6); }
const SUBL = new THREE.PointLight(0xf0f4ff, 0, 14, 1.2); SUBL.position.set(0, 2.1, -1); subway.add(SUBL); const SUBL2 = new THREE.PointLight(0xf0f4ff, 0, 14, 1.2); SUBL2.position.set(0, 2.1, -6); subway.add(SUBL2);
const RIDERS = [...Array(7).keys()].map(i => { const b = LOOK.crowd(i + 40); subway.add(b.g); b.ph = phoneIn(b, 1, 0xbfe0ff); return b; });

// =====================================================================
// ROOM: a teen's bedroom at night (the question)
// =====================================================================
const room = mkSet('room');
mkFloor(room, 7, 6, 0x4a3a4a, 'board', 2);
mkWall(room, 7, 3.2, 0, 1.6, -1.6, 0, 0x2a2a5a); mkWall(room, 6, 3.2, -3, 1.6, 1.2, Math.PI / 2, 0x26265a); mkWall(room, 6, 3.2, 3, 1.6, 1.2, -Math.PI / 2, 0x26265a);
const RWIN = boardMesh(room, 1.5, 1.2, 450, 360, (c, W, H) => { c.fillStyle = '#0a1030'; c.fillRect(0, 0, W, H); for (let i = 0; i < 60; i++) { c.fillStyle = `rgba(255,255,255,${rnd(i) * 0.8})`; c.fillRect(rnd(i + 1) * W, rnd(i + 2) * H * 0.6, 3, 3); } c.fillStyle = '#141a30'; for (let i = 0; i < 9; i++) { const h = 80 + rnd(i + 5) * 180; c.fillRect(i * 52, H - h, 46, h); c.fillStyle = 'rgba(255,200,120,0.8)'; for (let k = 0; k < 10; k++) if (rnd(i * 10 + k) > 0.5) c.fillRect(i * 52 + 8 + (k % 3) * 12, H - h + 10 + Math.floor(k / 3) * 22, 6, 9); c.fillStyle = '#141a30'; } });
RWIN.position.set(-1.3, 1.8, -1.58); for (const x of [-2.05, -0.55]) box(0.06, 1.3, 0.08, 0xe8e4dc, 1.04, room).position.set(x, 1.8, -1.56); for (const y of [1.18, 2.42]) box(1.56, 0.06, 0.08, 0xe8e4dc, 1.04, room).position.set(-1.3, y, -1.56);
const BED = (() => { const g = new THREE.Group(); room.add(g); g.position.set(0.6, 0, -0.6); box(2.0, 0.4, 1.3, 0x5a3a2a, 1.03, g).position.y = 0.2; box(1.95, 0.18, 1.25, 0xf2f0ea, 1.03, g).position.y = 0.48; box(1.4, 0.12, 1.27, 0x3a6ad8, 1.03, g).position.set(0.3, 0.6, 0); box(0.45, 0.14, 0.7, 0xf8f8f8, 1.05, g).position.set(-0.7, 0.64, 0); box(0.12, 0.9, 1.3, 0x5a3a2a, 1.03, g).position.set(-1.0, 0.45, 0); return g; })();
const SMOKED = (() => { const g = new THREE.Group(); room.add(g); g.position.set(0.3, 3.18, -0.2); inked(new THREE.CylinderGeometry(0.16, 0.18, 0.06, 20), toon(0xf2f0ea), 1.08, g); const led = new THREE.Mesh(new THREE.CircleGeometry(0.02, 10), glowMat(0x5aff7a, 3)); led.rotation.x = Math.PI / 2; led.position.y = -0.035; g.add(led); g.led = led; return g; })();
const RLAMP = new THREE.PointLight(0xffb070, 0, 6, 1.4); RLAMP.position.set(1.6, 1.4, 0.4); room.add(RLAMP); const RLED = new THREE.Mesh(new THREE.BoxGeometry(6.8, 0.04, 0.04), glowMat(0x3de8ff, 2.0)); RLED.position.set(0, 3.1, -1.56); room.add(RLED); const RLEDL = new THREE.PointLight(0x3de8ff, 0, 6, 1.2); RLEDL.position.set(0, 2.8, -1.2); room.add(RLEDL);
const YOU = LOOK.you(); room.add(YOU.g); const YPH = phoneIn(YOU, 1, 0xffffff);
const YCARD = boardMesh(room, 1, 1.4, 500, 700, () => {});
const BYES = card('YES', '#111118', '#C6FF3D', '#07070c', 120, 400, 200, 0.8), BNO = card('NO', '#ffffff', '#ff3b50', '#07070c', 120, 400, 200, 0.8); room.add(BYES, BNO); BYES.material.color.setScalar(0.72); BNO.material.color.setScalar(0.8);
