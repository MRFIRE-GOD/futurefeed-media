// =====================================================================
// film8 — "A 17-year-old hacked Obama, Elon Musk and Apple" (Twitter hack, 15 July 2020)
// =====================================================================
await Promise.all([document.fonts.load('700 40px "Space Grotesk"'), document.fonts.load('600 30px Inter'), document.fonts.load('500 20px "JetBrains Mono"')]);
const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
const box = (w, h, d, c, k = 1.02, parent) => inked(new THREE.BoxGeometry(w, h, d), toon(c), k, parent);
function rr(c, x, y, w, h, r) { c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); }
const plane = (w, h, mat, parent) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat); if (parent) parent.add(m); return m; };
const texMat = (T, extra = {}) => new THREE.MeshBasicMaterial({ map: T.t, toneMapped: false, ...extra });
// depth-tested text plane (LESSONS film5: sprites with depthTest:false float over everything)
function labelPlane(text, color, size, w, h, W, H, bg, border) { const L = canvasTex(w, h); const c = L.x;
  if (bg) { c.fillStyle = bg; rr(c, 6, 6, w - 12, h - 12, 26); c.fill(); c.lineWidth = 10; c.strokeStyle = border || '#07070c'; c.stroke(); }
  c.font = `700 ${size}px Space Grotesk, sans-serif`; c.textAlign = 'center'; c.textBaseline = 'middle';
  const lines = text.split('\n'); lines.forEach((ln, i) => { const y = h / 2 + (i - (lines.length - 1) / 2) * size * 1.05;
    c.lineWidth = 10; c.strokeStyle = '#07070c'; c.strokeText(ln, w / 2, y); c.fillStyle = color; c.fillText(ln, w / 2, y); });
  return new THREE.Mesh(new THREE.PlaneGeometry(W, H), new THREE.MeshBasicMaterial({ map: L.t, transparent: true, toneMapped: false })); }
const fmt = n => Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');
function mkFloor(parent, w, d, c) { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, d), toon(c)); m.rotation.x = -Math.PI / 2; parent.add(m); return m; }
function mkWall(parent, w, h, x, y, z, ry, c) { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), toon(c)); m.position.set(x, y, z); m.rotation.y = ry; parent.add(m); return m; }

// ---------------- coins ----------------
const GOLD = 0xf5b316;
const COINF = canvasTex(256, 256);
function drawCoinFace() { const c = COINF.x; c.fillStyle = '#f5b316'; c.beginPath(); c.arc(128, 128, 128, 0, 7); c.fill(); c.fillStyle = '#ffd25a'; c.beginPath(); c.arc(128, 128, 104, 0, 7); c.fill();
  c.lineWidth = 8; c.strokeStyle = '#b97c08'; c.beginPath(); c.arc(128, 128, 104, 0, 7); c.stroke();
  c.fillStyle = '#b97c08'; c.fillRect(104, 40, 12, 176); c.fillRect(140, 40, 12, 176);
  c.font = '700 170px Space Grotesk, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = '#fff3c4'; c.lineWidth = 10; c.strokeStyle = '#b97c08'; c.strokeText('B', 134, 136); c.fillText('B', 134, 136); COINF.t.needsUpdate = true; }
drawCoinFace();
const COINFACE = new THREE.MeshToonMaterial({ map: COINF.t, gradientMap: ramp });
const COINSIDE = toon(0xd99a0c);
function coin(r = 0.3, parent) { const g = new THREE.Group(); const geo = new THREE.CylinderGeometry(r, r, r * 0.2, 28);
  g.add(new THREE.Mesh(geo, [COINSIDE, COINFACE, COINFACE])); const o = new THREE.Mesh(geo, INK); o.scale.setScalar(1.07); g.add(o); if (parent) parent.add(g); return g; }

// ---------------- account cards (plain text cards, no logos) ----------------
const ACC = [
  ['Barack Obama', '@BarackObama', '#2a6ad0', 'BO'], ['Elon Musk', '@elonmusk', '#5a5a6a', 'EM'], ['Apple', '@Apple', '#1b1b22', 'A'],
  ['Bill Gates', '@BillGates', '#2a8a6a', 'BG'], ['Joe Biden', '@JoeBiden', '#3a4aa0', 'JB'], ['Jeff Bezos', '@JeffBezos', '#c06a2a', 'JB'],
  ['Kanye West', '@kanyewest', '#7a3a8a', 'KW'], ['Uber', '@Uber', '#111111', 'U'], ['Kim Kardashian', '@KimKardashian', '#b04a6a', 'KK'],
];
const TWEET = ['I am giving back', 'to the community.', 'All Bitcoin sent', 'will be doubled.', 'You send $1,000,', 'I send you back', '$2,000.'];
function drawCard(T, a, mode) { const c = T.x, W = 512, H = 640; c.clearRect(0, 0, W, H);
  c.fillStyle = '#ffffff'; rr(c, 8, 8, W - 16, H - 16, 36); c.fill(); c.lineWidth = 12; c.strokeStyle = '#07070c'; c.stroke();
  c.fillStyle = a[2]; c.beginPath(); c.arc(92, 96, 58, 0, 7); c.fill(); c.fillStyle = '#fff'; c.font = '700 50px Space Grotesk, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(a[3], 92, 98);
  c.textAlign = 'left'; c.fillStyle = '#0d0d12'; let fs = 44; c.font = `700 ${fs}px Space Grotesk, sans-serif`; while (c.measureText(a[0]).width > 280) { fs -= 2; c.font = `700 ${fs}px Space Grotesk, sans-serif`; }
  c.fillText(a[0], 166, 80); const nw = c.measureText(a[0]).width;
  c.fillStyle = '#1d9bf0'; c.beginPath(); c.arc(166 + nw + 26, 78, 18, 0, 7); c.fill(); c.strokeStyle = '#fff'; c.lineWidth = 6; c.beginPath(); c.moveTo(166 + nw + 17, 78); c.lineTo(166 + nw + 24, 86); c.lineTo(166 + nw + 36, 70); c.stroke();
  c.fillStyle = '#6a6a78'; c.font = '600 30px Inter, sans-serif'; c.fillText(a[1], 166, 126);
  c.fillStyle = '#0d0d12'; c.font = '600 40px Inter, sans-serif'; TWEET.forEach((l, i) => { c.fillStyle = i >= 4 ? '#d0201a' : '#0d0d12'; c.font = (i >= 4 ? '700 46px Space Grotesk' : '600 38px Inter') + ', sans-serif'; c.fillText(l, 40, 210 + i * 56 + (i >= 4 ? 16 : 0)); });
  if (mode === 'hacked' || mode === 'locked') { c.save(); c.translate(W / 2, H / 2 + 30); c.rotate(-0.28);
    const col = mode === 'hacked' ? '#ff2a1a' : '#9a9aa6'; c.lineWidth = 16; c.strokeStyle = col; rr(c, -220, -70, 440, 140, 20); c.stroke(); c.fillStyle = mode === 'hacked' ? 'rgba(255,42,26,0.16)' : 'rgba(60,60,70,0.85)'; c.fill();
    c.fillStyle = mode === 'hacked' ? col : '#ffffff'; c.font = '700 104px Space Grotesk, sans-serif'; c.textAlign = 'center'; c.fillText(mode === 'hacked' ? 'HACKED' : 'LOCKED', 0, 8); c.restore(); }
  T.t.needsUpdate = true; }
const CARDT = ACC.map(a => ({ ok: (() => { const T = canvasTex(512, 640); drawCard(T, a, 'ok'); return T; })(), hacked: (() => { const T = canvasTex(512, 640); drawCard(T, a, 'hacked'); return T; })(), locked: (() => { const T = canvasTex(512, 640); drawCard(T, a, 'locked'); return T; })() }));
const CARDM = CARDT.map(T => ({ ok: texMat(T.ok, { transparent: true }), hacked: texMat(T.hacked, { transparent: true }), locked: texMat(T.locked, { transparent: true }) }));

// =========================== FEED (wall of famous accounts) ===========================
const FEED = mkSet('feed');
mkFloor(FEED, 60, 60, 0x0b1026);
{ const g = new THREE.GridHelper(60, 60, 0x1d9bf0, 0x1a2a5a); g.position.y = 0.01; g.material.transparent = true; g.material.opacity = 0.5; FEED.add(g); }
mkWall(FEED, 60, 40, 0, 20, -6, 0, 0x0a0f22);
const CARDS = []; // 5 columns x 8 rows, scrolling column
for (let col = 0; col < 5; col++) for (let row = 0; row < 8; row++) {
  const i = (col * 3 + row * 2) % ACC.length; const m = plane(1.18, 1.475, CARDM[i].ok, FEED);
  m.userData = { col, row, i, seed: rnd(col * 13 + row * 7) }; CARDS.push(m); }
const FBOARD = new THREE.Group(); FEED.add(FBOARD);
const FB = canvasTex(640, 760); let fbKey = '';
function drawFB(top, n, bottom, col) { const key = top + n + bottom; if (key === fbKey) return; fbKey = key; const c = FB.x;
  c.fillStyle = '#0a0a0e'; rr(c, 4, 4, 632, 752, 40); c.fill(); c.strokeStyle = col; c.lineWidth = 16; rr(c, 10, 10, 620, 740, 36); c.stroke(); c.textAlign = 'center';
  c.font = '700 70px Space Grotesk, sans-serif'; c.fillStyle = '#ffffff'; c.fillText(top, 320, 130);
  c.font = '700 300px Space Grotesk, sans-serif'; c.fillStyle = col; c.fillText(String(n), 320, 450);
  c.font = '700 64px Space Grotesk, sans-serif'; c.fillStyle = '#b8b8c4'; bottom.split('\n').forEach((l, k) => c.fillText(l, 320, 580 + k * 74)); c.textAlign = 'left'; FB.t.needsUpdate = true; }
drawFB('ACCOUNTS HIT', 130, 'IN ONE\nAFTERNOON', '#ff3b30');
const FBM = plane(1.8, 2.14, texMat(FB), FBOARD); FBM.position.z = 0.05;
box(1.9, 2.24, 0.06, 0x07070c, 1.0, FBOARD);
const QA = labelPlane('TOO MUCH?', '#ff3b30', 120, 900, 200, 2.6, 0.58, '#0a0a0e', '#ff3b30'); FEED.add(QA);
const QB = labelPlane('TOO LITTLE?', '#C6FF3D', 120, 900, 200, 2.6, 0.58, '#0a0a0e', '#C6FF3D'); FEED.add(QB);
const FLOCK = new THREE.PointLight(0x1d9bf0, 2.5, 14, 1.2); FLOCK.position.set(0, 3, 3); FEED.add(FLOCK);

// ---------------- teen (generic, no likeness) ----------------
function headset(b) { const g = new THREE.Group(); b.head.add(g);
  const band = inked(new THREE.TorusGeometry(0.53, 0.045, 8, 30, Math.PI), toon(0x1b1b22), 1.15, g); band.position.y = 0.02;
  for (const sx of [-1, 1]) { const cup = inked(new THREE.CylinderGeometry(0.15, 0.15, 0.12, 18), toon(0x1b1b22), 1.08, g); cup.rotation.z = Math.PI / 2; cup.position.set(sx * 0.52, 0.0, 0); }
  const arm = inked(new THREE.CylinderGeometry(0.02, 0.02, 0.42, 6), toon(0x1b1b22), 1.2, g); arm.position.set(-0.45, -0.2, 0.22); arm.rotation.set(0.9, 0, 0.5);
  const mic = new THREE.Mesh(new THREE.SphereGeometry(0.05, 10, 8), flat(0xC6FF3D)); mic.position.set(-0.3, -0.33, 0.42); g.add(mic); return g; }
function hood(b, c) { const h = inked(new THREE.SphereGeometry(0.56, 24, 16, Math.PI / 2 + 1.0, Math.PI * 2 - 2.0, 0, Math.PI / 1.7), toon(c), 1.03, b.head); h.position.set(0, 0.0, -0.1); h.children[0].material.side = THREE.DoubleSide; h.scale.set(1.08, 1.04, 1.0); return h; }
function glasses(b) { const g = new THREE.Group(); b.head.add(g);
  for (const sx of [-1, 1]) { const r = new THREE.Mesh(new THREE.TorusGeometry(0.125, 0.022, 8, 24), flat(0x1b1b22)); r.position.set(sx * 0.15, 0.19, 0.47); r.rotation.y = sx * 0.3; g.add(r); }
  const br = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.02, 0.02), flat(0x1b1b22)); br.position.set(0, 0.2, 0.5); g.add(br); return g; }
const PHONEGEO = new THREE.BoxGeometry(0.13, 0.26, 0.025);
function phoneIn(b, side = 1, scr = 0x7ab8ff) { const p = new THREE.Group(); b.arms[side].add(p); p.position.set(0, -0.6, 0.08);
  p.add(new THREE.Mesh(PHONEGEO, toon(0x15151a))); const s = new THREE.Mesh(new THREE.PlaneGeometry(0.11, 0.22), flat(scr)); s.position.z = 0.014; p.add(s); return p; }
const TEENC = 0x4a2a7a;
function mkTeen() { const b = bean(TEENC, { hair: 0x1a120c }); b.hood = hood(b, 0x3a1f62); b.hs = headset(b); return b; }

// =========================== TEEN ROOM (Tampa, night) ===========================
const ROOM = mkSet('teen');
mkFloor(ROOM, 12, 12, 0x2a2230);
mkWall(ROOM, 12, 5, 0, 2.5, -3.2, 0, 0x1c2440); mkWall(ROOM, 12, 5, -3.6, 2.5, 0, Math.PI / 2, 0x222b4a); mkWall(ROOM, 12, 5, 3.6, 2.5, 0, -Math.PI / 2, 0x222b4a);
const WINT = canvasTex(320, 400);
{ const c = WINT.x; const gr = c.createLinearGradient(0, 0, 0, 400); gr.addColorStop(0, '#0a0f2e'); gr.addColorStop(1, '#3a2a5a'); c.fillStyle = gr; c.fillRect(0, 0, 320, 400);
  c.fillStyle = '#fff6d0'; c.beginPath(); c.arc(240, 80, 34, 0, 7); c.fill(); c.fillStyle = '#fff'; for (let i = 0; i < 40; i++) c.fillRect(rnd(i) * 320, rnd(i + 50) * 220, 2, 2);
  c.fillStyle = '#0a0a14'; c.fillRect(0, 330, 320, 70); // palm trees
  for (const [x, h] of [[70, 250], [200, 200]]) { c.strokeStyle = '#0a0a14'; c.lineWidth = 12; c.beginPath(); c.moveTo(x, 400); c.quadraticCurveTo(x + 20, 400 - h / 2, x + 10, 400 - h); c.stroke();
    for (let k = 0; k < 7; k++) { const a = k / 7 * Math.PI * 2; c.lineWidth = 9; c.beginPath(); c.moveTo(x + 10, 400 - h); c.quadraticCurveTo(x + 10 + Math.cos(a) * 40, 400 - h - 30 + Math.sin(a) * 10, x + 10 + Math.cos(a) * 75, 400 - h + 20 + Math.abs(Math.sin(a)) * 20); c.stroke(); } }
  WINT.t.needsUpdate = true; }
const WIN = plane(1.8, 2.25, texMat(WINT), ROOM); WIN.position.set(1.6, 2.3, -3.18);
box(1.95, 0.08, 0.1, 0xd8d0c0, 1.05, ROOM).position.set(1.6, 1.15, -3.14); box(1.95, 0.08, 0.1, 0xd8d0c0, 1.05, ROOM).position.set(1.6, 3.45, -3.14); box(0.06, 2.25, 0.08, 0xd8d0c0, 1.05, ROOM).position.set(1.6, 2.3, -3.14);
// poster + bed + shelf
{ const P = canvasTex(256, 360); const c = P.x; c.fillStyle = '#C6FF3D'; c.fillRect(0, 0, 256, 360); c.fillStyle = '#111'; c.font = '700 64px Space Grotesk, sans-serif'; c.textAlign = 'center'; c.fillText('LVL', 128, 150); c.fillText('99', 128, 230); P.t.needsUpdate = true;
  const p = plane(0.9, 1.26, texMat(P), ROOM); p.position.set(-2.7, 2.5, -3.18); }
box(2.2, 0.5, 1.3, 0x2a3a6a, 1.02, ROOM).position.set(2.6, 0.25, -1.6);
// desk facing the camera (LESSONS film6/7: seated characters face the lens)
box(2.4, 0.08, 1.0, 0x3a2a24, 1.03, ROOM).position.set(0, 0.82, 0.2);
for (const [x, z] of [[-1.1, -0.2], [1.1, -0.2], [-1.1, 0.6], [1.1, 0.6]]) box(0.08, 0.8, 0.08, 0x2a1e1a, 1.05, ROOM).position.set(x, 0.41, z);
const MONT = canvasTex(320, 220); let monKey = '';
function drawMon(mode, t) { const key = mode + Math.floor(t * 4); if (key === monKey) return; monKey = key; const c = MONT.x; c.fillStyle = '#03101c'; c.fillRect(0, 0, 320, 220);
  c.font = '500 18px JetBrains Mono, monospace'; for (let i = 0; i < 9; i++) { c.fillStyle = i % 3 ? '#4ad0ff' : '#C6FF3D'; c.fillText('> ' + 'acct_' + ((i * 37 + Math.floor(t * 4) * 11) % 997) + ' ' + '#'.repeat(3 + (i * 5 + Math.floor(t * 4)) % 9), 12, 26 + i * 22); }
  MONT.t.needsUpdate = true; }
drawMon('code', 0);
const MONS = [];
for (const sx of [-1, 1]) { const g = new THREE.Group(); ROOM.add(g); g.position.set(sx * 0.85, 0.86, 0.05); g.rotation.y = sx * 0.55;
  box(0.06, 0.35, 0.06, 0x111111, 1.1, g).position.y = 0.17; box(0.86, 0.58, 0.05, 0x111116, 1.03, g).position.set(0, 0.62, 0);
  const s = plane(0.78, 0.5, texMat(MONT), g); s.position.set(0, 0.62, 0.03); MONS.push(g); }
box(0.6, 0.03, 0.2, 0x1b1b22, 1.08, ROOM).position.set(0, 0.88, 0.45);
const MONL = new THREE.PointLight(0x4ad0ff, 2.6, 5, 1.3); MONL.position.set(0, 1.6, 1.0); ROOM.add(MONL);
const RLAMP = new THREE.PointLight(0xffa060, 1.6, 6, 1.3); RLAMP.position.set(-2.4, 2.0, -1.5); ROOM.add(RLAMP);
const CHAIR = new THREE.Group(); ROOM.add(CHAIR); box(0.7, 0.1, 0.7, 0x1b1b22, 1.05, CHAIR).position.y = 0.48; box(0.7, 0.9, 0.1, 0x2a1b40, 1.05, CHAIR).position.set(0, 0.98, -0.36); CHAIR.position.set(0, 0, -0.55);
const TEEN = mkTeen(); ROOM.add(TEEN.g); const TPHONE = phoneIn(TEEN, 1, 0x4ad0ff);
// police: door on right wall + flashing light through window
const DOOR = new THREE.Group(); ROOM.add(DOOR); DOOR.position.set(3.55, 0, 1.6);
const DPIV = new THREE.Group(); DOOR.add(DPIV); DPIV.position.z = -0.6; box(0.08, 2.3, 1.2, 0x6a4a34, 1.02, DPIV).position.set(0, 1.15, 0.6);
const DLIGHT = new THREE.PointLight(0xfff0d0, 0, 6, 1.2); DLIGHT.position.set(3.0, 1.6, 1.6); ROOM.add(DLIGHT);
const COP = bean(0x1a2a5a, { cap: 0x1a2a5a }); ROOM.add(COP.g); // generic officer, no badge text
const COP2 = bean(0x1a2a5a, { cap: 0x1a2a5a }); ROOM.add(COP2.g);
const POLL = new THREE.PointLight(0xff2020, 0, 10, 1.1); POLL.position.set(1.6, 2.3, -2.5); ROOM.add(POLL);
const POLB = new THREE.PointLight(0x2050ff, 0, 10, 1.1); POLB.position.set(1.6, 2.3, -2.5); ROOM.add(POLB);
const BUB1 = labelPlane('HI! IT HELP DESK\nHERE', '#ffffff', 64, 720, 220, 1.45, 0.44, '#1d4bd0'); ROOM.add(BUB1);

// =========================== WORKER HOME (2020, working from home) ===========================
const HOME = mkSet('home');
mkFloor(HOME, 12, 12, 0x8a6a4a);
mkWall(HOME, 12, 5, 0, 2.5, -3, 0, 0xe8dcc6); mkWall(HOME, 12, 5, -3.4, 2.5, 0, Math.PI / 2, 0xd8ccb6);
{ const P = canvasTex(256, 200); const c = P.x; c.fillStyle = '#7ac0e8'; c.fillRect(0, 0, 256, 200); c.fillStyle = '#5a9a4a'; c.beginPath(); c.moveTo(0, 200); c.lineTo(90, 90); c.lineTo(170, 160); c.lineTo(256, 70); c.lineTo(256, 200); c.fill(); c.fillStyle = '#ffe070'; c.beginPath(); c.arc(60, 50, 22, 0, 7); c.fill(); P.t.needsUpdate = true;
  const p = plane(1.2, 0.94, texMat(P), HOME); p.position.set(-1.2, 2.3, -2.98); box(1.3, 1.04, 0.04, 0x3a2a1a, 1.0, HOME).position.set(-1.2, 2.3, -3.0); }
// plant + shelf
{ const pot = inked(new THREE.CylinderGeometry(0.22, 0.17, 0.4, 16), toon(0xc06a3a), 1.06, HOME); pot.position.set(1.9, 0.2, -2.3);
  for (let i = 0; i < 6; i++) { const l = inked(new THREE.SphereGeometry(0.2, 10, 8), toon(0x3a9a4a), 1.06, HOME); l.position.set(1.9 + Math.cos(i) * 0.18, 0.6 + (i % 3) * 0.18, -2.3 + Math.sin(i) * 0.18); l.scale.set(0.7, 1.4, 0.7); } }
box(1.6, 0.06, 0.35, 0x6a4a34, 1.05, HOME).position.set(1.2, 2.2, -2.8); for (let i = 0; i < 8; i++) box(0.12, 0.34 + rnd(i) * 0.12, 0.26, [0xc8141c, 0x2a6ad0, 0xe8c547, 0x3a9a5a][i % 4], 1.05, HOME).position.set(0.55 + i * 0.17, 2.42, -2.8);
// desk facing camera, laptop angled to her side
box(1.8, 0.07, 0.9, 0xd0b48a, 1.03, HOME).position.set(0, 0.8, 0.2);
for (const [x, z] of [[-0.82, -0.18], [0.82, -0.18], [-0.82, 0.58], [0.82, 0.58]]) box(0.06, 0.8, 0.06, 0x8a6a4a, 1.05, HOME).position.set(x, 0.4, z);
const LAP = new THREE.Group(); HOME.add(LAP); LAP.position.set(0.45, 0.84, 0.25); LAP.rotation.y = -0.75;
box(0.62, 0.025, 0.42, 0x9a9aa6, 1.05, LAP).position.set(0, 0.012, 0);
const LIDP = new THREE.Group(); LAP.add(LIDP); LIDP.position.set(0, 0.025, -0.2); LIDP.rotation.x = -0.25; box(0.62, 0.42, 0.02, 0x9a9aa6, 1.05, LIDP).position.set(0, 0.21, 0);
const LOGT = canvasTex(640, 440); let logKey = '';
function drawLogin(n, stamp, t) { const key = n + '' + stamp; if (key === logKey) return; logKey = key; const c = LOGT.x;
  c.fillStyle = '#eef2f8'; c.fillRect(0, 0, 640, 440); c.fillStyle = '#d8e0ec'; c.fillRect(0, 0, 640, 44); c.fillStyle = '#ffffff'; rr(c, 90, 8, 460, 28, 14); c.fill();
  c.fillStyle = '#5a6a7a'; c.font = '500 18px JetBrains Mono, monospace'; c.fillText('https://  vpn-login . . .', 110, 28);
  c.fillStyle = '#ffffff'; rr(c, 120, 64, 400, 350, 24); c.fill(); c.strokeStyle = '#c0c8d8'; c.lineWidth = 3; c.stroke();
  c.fillStyle = '#0d0d12'; c.font = '700 40px Space Grotesk, sans-serif'; c.textAlign = 'center'; c.fillText('VPN LOGIN', 320, 120);
  c.font = '600 20px Inter, sans-serif'; c.fillStyle = '#5a6a7a'; c.fillText('Twitter employees only', 320, 152); c.textAlign = 'left';
  c.fillStyle = '#5a6a7a'; c.fillText('Username', 160, 194); c.strokeStyle = '#a0a8b8'; rr(c, 160, 204, 320, 44, 10); c.stroke(); c.fillStyle = '#0d0d12'; c.font = '500 22px JetBrains Mono, monospace'; c.fillText(n > 0 ? 'j.smith' : '', 174, 234);
  c.fillStyle = '#5a6a7a'; c.font = '600 20px Inter, sans-serif'; c.fillText('Password', 160, 278); c.strokeStyle = '#a0a8b8'; rr(c, 160, 288, 320, 44, 10); c.stroke(); c.fillStyle = '#0d0d12'; c.font = '700 30px Inter, sans-serif'; c.fillText('•'.repeat(Math.max(0, Math.min(10, n - 1))), 174, 320);
  c.fillStyle = '#1d6bf0'; rr(c, 160, 350, 320, 46, 23); c.fill(); c.fillStyle = '#fff'; c.font = '700 24px Space Grotesk, sans-serif'; c.textAlign = 'center'; c.fillText('LOG IN', 320, 381);
  if (stamp > 0) { c.save(); c.translate(320, 240); c.rotate(-0.25); c.scale(stamp, stamp); c.lineWidth = 14; c.strokeStyle = '#ff2a1a'; rr(c, -190, -70, 380, 140, 18); c.stroke(); c.fillStyle = 'rgba(255,42,26,0.15)'; c.fill(); c.fillStyle = '#ff2a1a'; c.font = '700 120px Space Grotesk, sans-serif'; c.fillText('FAKE', 0, 44); c.restore(); }
  c.textAlign = 'left'; LOGT.t.needsUpdate = true; }
drawLogin(0, 0, 0);
const LSCR = plane(0.56, 0.385, texMat(LOGT), LIDP); LSCR.position.set(0, 0.21, 0.012);
const WORKER = bean(0x2a8a8a, { hair: 0x6a3a1a }); glasses(WORKER); HOME.add(WORKER.g); const WPHONE = phoneIn(WORKER, 0, 0x9ad0ff); // generic employee
const HCHAIR = new THREE.Group(); HOME.add(HCHAIR); box(0.7, 0.1, 0.7, 0x3a3a44, 1.05, HCHAIR).position.y = 0.48; box(0.7, 0.9, 0.1, 0x3a3a44, 1.05, HCHAIR).position.set(0, 0.98, -0.36); HCHAIR.position.set(0, 0, -0.55);
const HWARM = new THREE.PointLight(0xffd0a0, 1.6, 8, 1.2); HWARM.position.set(-1, 2.6, 1.5); HOME.add(HWARM);
const BUB2 = labelPlane('PROBLEM WITH\nYOUR VPN?', '#ffffff', 64, 720, 220, 1.45, 0.44, '#1d4bd0'); HOME.add(BUB2);
// big laptop screen insert (straight-on, like film5's inbox insert)
const BIGLOG = plane(3.2, 2.2, texMat(LOGT), HOME); BIGLOG.position.set(0, 1.6, 6.0);
const BIGBEZ = box(3.4, 2.4, 0.08, 0x2a2a30, 1.0, HOME); BIGBEZ.position.set(0, 1.6, 5.94);
const HAND = new THREE.Group(); HOME.add(HAND); for (let i = 0; i < 2; i++) { const h = inked(new THREE.SphereGeometry(0.22, 14, 10), toon(SKIN), 1.08, HAND); h.position.set(i ? 0.5 : -0.5, 0, 0); h.scale.set(1.2, 0.6, 1.4); }

// =========================== PLAZA (people see the tweets) ===========================
const PLAZA = mkSet('plaza');
mkFloor(PLAZA, 120, 120, 0x8a8a96);
{ const pv = new THREE.GridHelper(40, 20, 0x6a6a76, 0x7a7a86); pv.position.y = 0.01; PLAZA.add(pv); }
const BLD = [];
for (let i = 0; i < 16; i++) { const a = (i / 16) * Math.PI * 2, r = 22 + rnd(i) * 10, h = 8 + rnd(i + 3) * 26; const col = [0x4a6a9a, 0x6a5a8a, 0x3a5a7a, 0x8a6a5a][i % 4];
  const b = box(5 + rnd(i) * 4, h, 5 + rnd(i + 1) * 3, col, 1.01, PLAZA); b.position.set(Math.cos(a) * r, h / 2, Math.sin(a) * r - 6);
  const W = canvasTex(64, 128); W.x.fillStyle = '#' + new THREE.Color(col).getHexString(); W.x.fillRect(0, 0, 64, 128); W.x.fillStyle = '#ffe9a8'; for (let y = 0; y < 8; y++) for (let x = 0; x < 4; x++) if (rnd(i * 50 + y * 4 + x) > 0.45) W.x.fillRect(4 + x * 15, 4 + y * 16, 9, 10); W.t.needsUpdate = true;
  W.t.wrapS = W.t.wrapT = THREE.RepeatWrapping; W.t.repeat.set(1, Math.round(h / 8)); b.children[0].material = toon(0xffffff, { map: W.t }); }
// giant billboard (portrait) showing the tweet
const BILL = new THREE.Group(); PLAZA.add(BILL); BILL.position.set(0, 9, -14);
box(6.4, 8.2, 0.4, 0x1b1b22, 1.01, BILL); const BILLS = plane(6.0, 7.5, CARDM[1].ok, BILL); BILLS.position.z = 0.22;
const CROWD = [];
for (let i = 0; i < 14; i++) { const b = bean([0xd04a3a, 0x2a6ad0, 0xe8c547, 0x3a9a5a, 0x8a4ac0, 0xe07a2a, 0x2a2a30][i % 7], { hair: [0x1e1410, 0x6a3a1a, 0xc89040, 0x222222][i % 4] }); PLAZA.add(b.g);
  const ph = phoneIn(b, 1, 0x9ad0ff); b.ph = ph; b.home = [(rnd(i) - 0.5) * 9, 0, -2 - rnd(i + 9) * 9]; b.walkDir = rnd(i + 4) > 0.5 ? 1 : -1; b.wk = rnd(i + 2) > 0.55; CROWD.push(b); }
const PUSER = bean(0xe07a2a, { hair: 0x2a1a10 }); PLAZA.add(PUSER.g); const PUP = phoneIn(PUSER, 1, 0xffffff);
const PUSCR = plane(0.28, 0.35, CARDM[3].ok, PLAZA); // big readable phone screen for the close-up
const FLY = []; for (let i = 0; i < 24; i++) { const c0 = coin(0.12, PLAZA); c0.visible = false; FLY.push(c0); }

// =========================== WALLET (bitcoin counter) ===========================
const WAL = mkSet('wallet');
mkFloor(WAL, 40, 40, 0x1a1428);
mkWall(WAL, 40, 30, 0, 15, -6, 0, 0x201838);
const JAR = new THREE.Group(); WAL.add(JAR);
{ const g = new THREE.Mesh(new THREE.CylinderGeometry(1.3, 1.3, 2.6, 40, 1, true), new THREE.MeshToonMaterial({ color: 0x9ad8ff, gradientMap: ramp, transparent: true, opacity: 0.28, side: THREE.DoubleSide })); g.position.y = 1.3; JAR.add(g);
  inked(new THREE.CylinderGeometry(1.4, 1.4, 0.16, 40), toon(0x3a2f5a), 1.03, JAR).position.y = 0.08;
  const rim = inked(new THREE.TorusGeometry(1.3, 0.06, 8, 40), toon(0x9ad8ff), 1.1, JAR); rim.rotation.x = Math.PI / 2; rim.position.y = 2.6; }
const JFILL = new THREE.Group(); JAR.add(JFILL); // pile of coins (scaled by fill level)
{ const geo = new THREE.CylinderGeometry(0.22, 0.22, 0.05, 14); const N = 420; const m = new THREE.InstancedMesh(geo, toon(GOLD), N), ink = new THREE.InstancedMesh(geo, INK, N); const o = new THREE.Object3D();
  for (let i = 0; i < N; i++) { const r = Math.sqrt(rnd(i)) * 1.15, a = rnd(i * 3 + 1) * 6.283; o.position.set(Math.cos(a) * r, 0.16 + (i / N) * 2.2 + (rnd(i * 7) - 0.5) * 0.1, Math.sin(a) * r); o.rotation.set((rnd(i * 5) - 0.5) * 1.2, 0, (rnd(i * 13) - 0.5) * 1.2); o.scale.setScalar(1); o.updateMatrix(); m.setMatrixAt(i, o.matrix); o.scale.setScalar(1.12); o.updateMatrix(); ink.setMatrixAt(i, o.matrix); }
  JFILL.add(m); JFILL.add(ink); JFILL.userData = { m, ink, N }; }
const WCNT = canvasTex(640, 520); let wcKey = -1;
function drawWC(n) { n = Math.round(n / 50) * 50; if (n === wcKey) return; wcKey = n; const c = WCNT.x;
  c.fillStyle = '#0a0a0e'; rr(c, 4, 4, 632, 512, 40); c.fill(); c.strokeStyle = '#ffd23d'; c.lineWidth = 16; rr(c, 10, 10, 620, 500, 36); c.stroke(); c.textAlign = 'center';
  c.font = '700 62px Space Grotesk, sans-serif'; c.fillStyle = '#ffffff'; c.fillText('SCAM WALLET', 320, 112);
  c.font = '700 128px Space Grotesk, sans-serif'; c.fillStyle = '#ffd23d'; c.fillText('$' + fmt(n), 320, 295);
  c.font = '700 54px Space Grotesk, sans-serif'; c.fillStyle = '#b8b8c4'; c.fillText('IN BITCOIN', 320, 420); c.textAlign = 'left'; WCNT.t.needsUpdate = true; }
drawWC(117000);
const WBOARD = new THREE.Group(); WAL.add(WBOARD); WBOARD.position.set(0, 4.25, 0); plane(2.4, 1.95, texMat(WCNT), WBOARD).position.z = 0.06; box(2.5, 2.05, 0.06, 0x07070c, 1.0, WBOARD);
const DROP = []; for (let i = 0; i < 30; i++) { const c0 = coin(0.16, WAL); DROP.push(c0); }
const WGLOW = new THREE.PointLight(0xffc040, 2, 9, 1.2); WGLOW.position.set(0, 2.5, 2.5); WAL.add(WGLOW);

// =========================== INSIDE (behind the login: the admin tool) ===========================
const INS = mkSet('inside');
mkFloor(INS, 60, 60, 0x060a18);
{ const g = new THREE.GridHelper(60, 40, 0x1d9bf0, 0x10244a); g.position.y = 0.01; INS.add(g); }
const PILL = []; for (let i = 0; i < 10; i++) { const p = box(0.8, 9, 0.8, 0x0c1630, 1.02, INS); p.position.set((i % 2 ? 1 : -1) * (3.2 + (i % 3) * 0.6), 4.5, 2 - Math.floor(i / 2) * 4.5); PILL.push(p);
  const strip = plane(0.1, 8, flat(0x1d9bf0), INS); strip.position.set(p.position.x + (i % 2 ? -0.41 : 0.41), 4.5, p.position.z); strip.rotation.y = i % 2 ? -Math.PI / 2 : Math.PI / 2; }
// the door (login gate)
const GATE = new THREE.Group(); INS.add(GATE); GATE.position.set(0, 0, 0);
box(0.3, 3.4, 0.4, 0x2a3a6a, 1.03, GATE).position.set(-1.05, 1.7, 0); box(0.3, 3.4, 0.4, 0x2a3a6a, 1.03, GATE).position.set(1.05, 1.7, 0); box(2.4, 0.35, 0.4, 0x2a3a6a, 1.03, GATE).position.set(0, 3.5, 0);
const GL = new THREE.Group(); GATE.add(GL); GL.position.set(-0.9, 0, 0); box(0.9, 3.2, 0.12, 0x5a6a9a, 1.03, GL).position.set(0.45, 1.6, 0);
const GR = new THREE.Group(); GATE.add(GR); GR.position.set(0.9, 0, 0); box(0.9, 3.2, 0.12, 0x5a6a9a, 1.03, GR).position.set(-0.45, 1.6, 0);
const GSIGN = labelPlane('STAFF ONLY', '#ffd23d', 80, 640, 140, 1.9, 0.42, '#0a0a0e'); GSIGN.position.set(0, 3.98, 0.22); GATE.add(GSIGN);
const GLIGHT = plane(1.8, 3.2, new THREE.MeshBasicMaterial({ color: 0xbfe8ff, toneMapped: false }), GATE); GLIGHT.position.set(0, 1.6, -0.05);
const HACKERS = [mkTeen(), bean(0x2a2a30, { hair: 0x222222 }), bean(0x5a2a2a, { hair: 0x6a3a1a })]; HACKERS.forEach(h => INS.add(h.g));
// admin console (portrait panel)
const CONS = new THREE.Group(); INS.add(CONS); CONS.position.set(0, 0, -9);
const CONT = canvasTex(600, 760); let conKey = '';
function drawCon(idx, pressed) { const key = idx + '' + pressed; if (key === conKey) return; conKey = key; const c = CONT.x; const a = ACC[idx];
  c.fillStyle = '#0a1020'; rr(c, 4, 4, 592, 752, 36); c.fill(); c.strokeStyle = '#1d9bf0'; c.lineWidth = 14; rr(c, 10, 10, 580, 740, 32); c.stroke(); c.textAlign = 'center';
  c.font = '700 62px Space Grotesk, sans-serif'; c.fillStyle = '#ffffff'; c.fillText('ADMIN TOOL', 300, 100);
  c.font = '600 30px Inter, sans-serif'; c.fillStyle = '#7a8aa6'; c.fillText('ACCOUNT', 300, 180);
  c.font = '700 54px Space Grotesk, sans-serif'; c.fillStyle = '#4ad0ff'; c.fillText(a[1], 300, 250);
  c.font = '600 30px Inter, sans-serif'; c.fillStyle = '#7a8aa6'; c.fillText('EMAIL', 300, 330); c.font = '700 40px JetBrains Mono, monospace'; c.fillStyle = pressed ? '#ff3b30' : '#c8d0e0'; c.fillText(pressed ? 'hacker@...' : '••••••@...', 300, 385);
  c.fillStyle = pressed ? '#ff3b30' : '#C6FF3D'; rr(c, 90, 470, 420, 150, 75); c.fill(); c.lineWidth = 10; c.strokeStyle = '#07070c'; c.stroke();
  c.fillStyle = '#07070c'; c.font = '700 64px Space Grotesk, sans-serif'; c.fillText(pressed ? 'TAKEN!' : 'TAKE OVER', 300, 568);
  c.font = '600 30px Inter, sans-serif'; c.fillStyle = '#7a8aa6'; c.fillText('internal use only', 300, 700); c.textAlign = 'left'; CONT.t.needsUpdate = true; }
drawCon(1, false);
box(0.25, 1.3, 0.25, 0x2a3a6a, 1.05, CONS).position.set(0, 0.65, 0); const CONP = new THREE.Group(); CONS.add(CONP); CONP.position.set(0, 2.55, 0); CONP.rotation.x = -0.12;
box(2.0, 2.5, 0.1, 0x07070c, 1.0, CONP); plane(1.9, 2.4, texMat(CONT), CONP).position.z = 0.06;
const CFLY = []; for (let i = 0; i < 8; i++) { const m = plane(0.5, 0.62, CARDM[i % ACC.length].hacked, INS); m.visible = false; CFLY.push(m); }
const ILIGHT = new THREE.PointLight(0x4ad0ff, 2.5, 12, 1.2); ILIGHT.position.set(0, 3, -6); INS.add(ILIGHT);

// =========================== HQ (panic room + the empty security chief office) ===========================
const HQ = mkSet('hq');
mkFloor(HQ, 30, 30, 0x30343e);
mkWall(HQ, 30, 6, 0, 3, -4, 0, 0x1e2a3a);
const ALT = canvasTex(512, 384); let altKey = -1;
function drawAlert(on) { if (on === altKey) return; altKey = on; const c = ALT.x; c.fillStyle = on ? '#3a0606' : '#1a0404'; c.fillRect(0, 0, 512, 384); c.fillStyle = '#ff3b30'; c.textAlign = 'center';
  c.font = '700 70px Space Grotesk, sans-serif'; c.fillText('SECURITY', 256, 150); c.fillText('INCIDENT', 256, 230); c.font = '700 40px JetBrains Mono, monospace'; c.fillStyle = on ? '#ffffff' : '#ff9a90'; c.fillText('130 ACCOUNTS', 256, 320); c.textAlign = 'left'; ALT.t.needsUpdate = true; }
drawAlert(1);
const ALTS = []; for (let i = 0; i < 3; i++) { const s = plane(2.6, 1.95, texMat(ALT), HQ); s.position.set(-3 + i * 3, 3.1, -3.95); box(2.8, 2.15, 0.06, 0x07070c, 1.0, HQ).position.set(-3 + i * 3, 3.1, -3.99); ALTS.push(s); }
for (const x of [-2.2, 2.2]) { box(1.8, 0.07, 0.9, 0x8a8a96, 1.03, HQ).position.set(x, 0.78, -1.4); box(1.7, 0.72, 0.8, 0x4a4e5a, 1.0, HQ).position.set(x, 0.38, -1.4); }
const STAFF = [bean(0x3a6ad0, { hair: 0x222222 }), bean(0xc04a6a, { hair: 0x8a5a2a }), bean(0x2a8a5a, { hair: 0x3a2414 })]; STAFF.forEach(s => HQ.add(s.g)); glasses(STAFF[2]);
const HQRED = new THREE.PointLight(0xff2a2a, 0, 12, 1.3); HQRED.position.set(0, 4, -1); HQ.add(HQRED);
// empty CISO office at x = 14 (LOCAL coordinates inside HQ; LESSONS film7: don't add the offset twice)
const OFF = new THREE.Group(); HQ.add(OFF); OFF.position.set(14, 0, 0);
mkWall(OFF, 10, 6, 0, 3, -3.2, 0, 0x2a2f3a); mkWall(OFF, 10, 6, -3.2, 3, 0, Math.PI / 2, 0x262a34);
const OSIGN = labelPlane('SECURITY\nCHIEF', '#ffffff', 80, 640, 260, 1.9, 0.77, '#1a2030'); OSIGN.position.set(0, 3.3, -3.18); OFF.add(OSIGN);
const VAC = labelPlane('EMPTY FOR\n7 MONTHS', '#ff3b30', 84, 640, 260, 1.9, 0.77, '#0a0a0e', '#ff3b30'); VAC.position.set(0, 2.35, -3.15); OFF.add(VAC);
box(2.0, 0.07, 1.0, 0x6a4a34, 1.03, OFF).position.set(0, 0.8, -1.2); box(1.9, 0.75, 0.9, 0x4a3424, 1.0, OFF).position.set(0, 0.4, -1.2);
const ECHAIR = new THREE.Group(); OFF.add(ECHAIR); ECHAIR.position.set(-1.1, 0, -0.5);
box(0.75, 0.1, 0.7, 0x5a5a6e, 1.05, ECHAIR).position.y = 0.52; box(0.75, 1.0, 0.1, 0x5a5a6e, 1.05, ECHAIR).position.set(0, 1.05, 0.33);
inked(new THREE.CylinderGeometry(0.05, 0.05, 0.45, 8), toon(0x444450), 1.1, ECHAIR).position.y = 0.25; inked(new THREE.CylinderGeometry(0.35, 0.35, 0.04, 5), toon(0x444450), 1.1, ECHAIR).position.y = 0.03;
// cobwebs + dust + mug + nameplate
for (const [x, y, ry] of [[-3.15, 5.2, Math.PI / 2], [3.0, 5.2, -0.0]]) { const W = canvasTex(256, 256); const c = W.x; c.strokeStyle = 'rgba(230,230,240,0.8)'; c.lineWidth = 2; for (let k = 0; k < 9; k++) { const a = k / 8 * Math.PI / 2; c.beginPath(); c.moveTo(0, 0); c.lineTo(Math.cos(a) * 250, Math.sin(a) * 250); c.stroke(); }
  for (let r = 40; r < 250; r += 40) { c.beginPath(); c.arc(0, 0, r, 0, Math.PI / 2); c.stroke(); } W.t.needsUpdate = true; const m = plane(1.4, 1.4, texMat(W, { transparent: true, side: THREE.DoubleSide }), OFF); m.position.set(x + (ry ? 0.02 : -0.7), y - 0.7, ry ? -2.5 : -3.18); m.rotation.y = ry; if (!ry) m.rotation.z = -Math.PI / 2; }
inked(new THREE.CylinderGeometry(0.08, 0.07, 0.16, 12), toon(0xf0f0f0), 1.08, OFF).position.set(0.6, 0.92, -1.3);
const NAMEP = labelPlane('VACANT', '#b8b8c4', 70, 400, 110, 0.6, 0.165, '#2a2a36'); NAMEP.position.set(-0.4, 0.95, -0.69); NAMEP.rotation.x = -0.3; OFF.add(NAMEP);
const DUST = []; for (let i = 0; i < 30; i++) { const d = new THREE.Mesh(new THREE.SphereGeometry(0.018, 6, 4), new THREE.MeshBasicMaterial({ color: 0xfff0c0, transparent: true, opacity: 0.7 })); OFF.add(d); DUST.push(d); }
const TUMB = new THREE.Group(); OFF.add(TUMB); TUMB.scale.setScalar(0.7); for (let i = 0; i < 14; i++) { const r = inked(new THREE.TorusGeometry(0.3, 0.02, 6, 16), toon(0xd8b070), 1.1, TUMB); r.rotation.set(rnd(i) * 3, rnd(i + 3) * 3, 0); }
const OLIGHT = new THREE.PointLight(0xfff0d0, 3.2, 10, 1.1); OLIGHT.position.set(1.5, 3.5, 1); OFF.add(OLIGHT);

// =========================== COURT ===========================
const COURT = mkSet('court');
{ mkFloor(COURT, 14, 16, 0x4a2e1e); const w = mkWall(COURT, 14, 7, 0, 3.5, -5, 0, 0x3a2418);
  for (let i = -3; i <= 3; i++) box(0.3, 6, 0.2, 0x5a3a24, 1.03, COURT).position.set(i * 1.8, 3, -4.9);
  box(4.2, 1.7, 1.2, 0x6a4028, 1.02, COURT).position.set(0, 0.85, -3.4); box(4.4, 0.12, 1.4, 0x7a4a30, 1.03, COURT).position.set(0, 1.74, -3.4);
  box(1.8, 0.08, 0.9, 0x7a4a30, 1.03, COURT).position.set(-0.2, 0.85, 0.6); box(0.08, 0.85, 0.08, 0x5a3a24, 1.05, COURT).position.set(-0.95, 0.42, 0.6); box(0.08, 0.85, 0.08, 0x5a3a24, 1.05, COURT).position.set(0.55, 0.42, 0.6);
  const seal = new THREE.Mesh(new THREE.CircleGeometry(0.9, 32), toon(0xc8a040)); seal.position.set(0, 4.3, -4.85); COURT.add(seal); const s2 = new THREE.Mesh(new THREE.CircleGeometry(0.7, 32), toon(0x8a6a28)); s2.position.set(0, 4.3, -4.84); COURT.add(s2);
  for (let r = 0; r < 2; r++) box(5, 0.5, 0.5, 0x5a3a24, 1.03, COURT).position.set(0, 0.5, 3.2 + r * 1.6); }
const JUDGE = bean(0x18181e, { hair: 0xd0d0d0 }); COURT.add(JUDGE.g);
const GAVEL = new THREE.Group(); { const h = inked(new THREE.CylinderGeometry(0.035, 0.035, 0.5, 8), toon(0x6a4028), 1.15, GAVEL); h.rotation.z = Math.PI / 2; h.position.x = -0.25;
  const hd = inked(new THREE.CylinderGeometry(0.09, 0.09, 0.3, 12), toon(0x5a3018), 1.1, GAVEL); hd.position.x = -0.5; }
JUDGE.arms[1].add(GAVEL); GAVEL.position.set(0, -0.55, 0.05); GAVEL.rotation.y = Math.PI / 2;
const DEF = mkTeen(); COURT.add(DEF.g); DEF.hs.visible = false;
const VERD = [labelPlane('3 YEARS\nYOUTH PRISON', '#ff3b30', 96, 768, 300, 2.4, 0.94, '#101018'), labelPlane('+ 3 YEARS\nPROBATION', '#ffd23d', 96, 768, 300, 2.4, 0.94, '#101018')];
VERD.forEach(v => COURT.add(v));
const CLAMP = new THREE.PointLight(0xffc080, 1.5, 10, 1.2); CLAMP.position.set(0, 4, 1); COURT.add(CLAMP);
