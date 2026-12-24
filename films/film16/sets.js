// =====================================================================
// film16 — "This Christmas card crashed IBM's worldwide network" (CHRISTMA EXEC, December 1987)
// =====================================================================
import * as topojson from '/render/node_modules/topojson-client/src/index.js';
const LIME = '#C6FF3D', REDC = '#ff3b50', GRN = '#5aff7a', GOLD = '#ffc83d', CYAN = '#3de8ff', PHOS = '#7dffa0';
const ADD = { transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false };
const glowMat = (c, k = 2.2) => { const m = new THREE.MeshBasicMaterial({ color: c, toneMapped: false }); m.color.multiplyScalar(k); return m; };
const bub = (txt, size = 80, w = 700, h = 200, W = 1.9, fg = '#111118', bg = '#ffffff', bd = '#07070c') => labelPlane(txt, fg, size, w, h, W, W * h / w, bg, bd);
function stampTex(text, col, w = 900, h = 300) { const T = canvasTex(w, h), c = T.x; c.save(); c.translate(w / 2, h / 2); c.rotate(-0.08); c.strokeStyle = col; c.lineWidth = 22; rr(c, -w / 2 + 24, -h / 2 + 24, w - 48, h - 48, 30); c.stroke();
  let fs = h * 0.5; c.font = `700 ${fs}px Space Grotesk, sans-serif`; c.textAlign = 'center'; c.textBaseline = 'middle'; while (c.measureText(text).width > w - 110) { fs -= 6; c.font = `700 ${fs}px Space Grotesk, sans-serif`; } c.fillStyle = col; c.fillText(text, 0, 8); c.restore();
  c.globalCompositeOperation = 'destination-out'; for (let i = 0; i < 260; i++) { c.globalAlpha = 0.5 * rnd(i); c.fillRect(rnd(i + 3) * w, rnd(i + 7) * h, 3 + rnd(i) * 9, 2 + rnd(i + 1) * 5); } c.globalAlpha = 1; c.globalCompositeOperation = 'source-over'; T.t.needsUpdate = true; return T; }
const stamp = (text, col, W = 1.6) => { const T = stampTex(text, col); const m = new THREE.Mesh(new THREE.PlaneGeometry(W, W / 3), new THREE.MeshBasicMaterial({ map: T.t, transparent: true, toneMapped: false })); m.renderOrder = 5; return m; };
function boardMesh(parent, w, h, W, H, draw) { const T = canvasTex(W, H); draw(T.x, W, H); T.t.needsUpdate = true; const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: T.t, toneMapped: false, transparent: true })); parent.add(m); return m; }

// ---------- the people ----------
const LOOK = {
  stu: () => bean(0xc8302e, { hair: 0x6a3a1e, hairStyle: 'bob', outfit: 'sweater', accent: 0x2f9a4a, pants: 0x2f3b5c, shoe: 0x3a2a22, glasses: true, iris: 0x3f6a3a, id: 61, build: 0.95, tall: 0.97 }),
  op: () => bean(0xe8ecf2, { skin: 0xd8a880, hair: 0x15121a, hairStyle: 'short', outfit: 'coat', accent: 0x3a5a8a, pants: 0x3a3a44, id: 62, build: 1.05, tall: 1.02 }),
  res: () => bean(0x5a7ab8, { hair: 0x8a6a4a, hairStyle: 'swoop', outfit: 'shirt', accent: 0xffc83d, pants: 0x3a3a44, glasses: true, beard: true, id: 63, build: 1.0, tall: 1.03 }),
  adm: () => bean(0x6a7a3a, { skin: 0xf0c8a8, hair: 0xb8b8c0, hairStyle: 'bald', outfit: 'sweater', accent: 0xffffff, pants: 0x4a3a30, beard: true, glasses: true, id: 64, build: 1.12, tall: 0.98 }),
  you: () => bean(0x2aa6a0, { skin: 0xb07850, hair: 0x15121a, hairStyle: 'curly', outfit: 'hoodie', accent: 0xC6FF3D, pants: 0x24304a, shoe: 0xf2f0ea, headphones: true, id: 65, build: 0.96, tall: 0.98 }),
};
const PERSON = (i, o = {}) => { const cols = [0xe2654a, 0x3f9a68, 0x8a58c8, 0xe0a83a, 0x3a8fe0, 0xd85a8a, 0x2aa6a0, 0x9a6a3a];
  return bean(o.col ?? cols[i % 8], { hair: [0x2a1a14, 0x8a4a22, 0x15121a, 0x5a3a1e, 0xc8a060][i % 5], skin: [0xf2dcc6, 0xd8a880, 0xb07850, 0xf0c8a8, 0x8a5a3a][i % 5], glasses: i % 5 === 3, beard: i % 7 === 4, id: i + 70, ...o }); };
const WORKER = i => PERSON(i + 20, { col: [0x3a5a9a, 0xe8e4dc, 0x6a7a9a, 0x2a3450, 0xd8d0c0, 0x4a6aa8][i % 6], outfit: ['shirt', 'suit', 'sweater', 'suit', 'shirt', 'dress'][i % 6], accent: [0xc8402e, 0x2a3a8a, 0xffffff, 0xc8a040][i % 4], lash: i % 6 === 5 });

// ---------- the Christmas card on a terminal screen ----------
const TREE = ['*', '***', '*****', '*******', '*********', '***********', '*************', '***************', '|||'];
// draws the text tree (lines 0..n appear), lights blink by time; style: 'green' 3279 colour terminal (black bg, phosphor text)
function drawTree(c, W, H, n, t, msg = 1, big = 1) { c.fillStyle = '#020a04'; c.fillRect(0, 0, W, H); const fs = Math.round(H * 0.062 * big); c.font = `500 ${fs}px "JetBrains Mono"`; c.textAlign = 'center'; c.textBaseline = 'middle';
  const y0 = H * (msg ? 0.1 : 0.16), cw = c.measureText('*').width;
  TREE.forEach((ln, i) => { if (i > n) return; const y = y0 + i * fs * 1.04; if (ln === '|||') { c.fillStyle = '#c88a4a'; c.fillText(ln, W / 2, y); return; }
    for (let k = 0; k < ln.length; k++) { const x = W / 2 + (k - (ln.length - 1) / 2) * cw, id = i * 31 + k; let col = '#3aff6a';
      if (i === 0) col = '#ffe24a'; else if (rnd(id) < 0.3) { const ph = Math.floor(t * 3 + rnd(id + 5) * 4) % 3; col = ph === 0 ? ['#ff3b50', '#ffe24a', '#4aa8ff', '#ff7ae0'][Math.floor(rnd(id + 2) * 4)] : ph === 1 ? '#145a24' : '#3aff6a'; }
      c.fillStyle = col; c.shadowColor = col; c.shadowBlur = 14; c.fillText('*', x, y); } });
  c.shadowBlur = 0; if (msg && n >= TREE.length - 1) { c.fillStyle = PHOS; c.font = `500 ${Math.round(fs * 0.62)}px "JetBrains Mono"`; c.fillText('A VERY HAPPY CHRISTMAS', W / 2, y0 + 9.6 * fs * 1.04); c.fillText('AND MY BEST WISHES FOR THE NEXT YEAR', W / 2, y0 + 10.45 * fs * 1.04); } }
const termText = (c, W, H, lines, o = {}) => { c.fillStyle = o.bg ?? '#020a04'; c.fillRect(0, 0, W, H); const fs = o.fs ?? Math.round(H * 0.075); c.font = `500 ${fs}px "JetBrains Mono"`; c.textAlign = o.align ?? 'left'; c.textBaseline = 'middle';
  lines.forEach((ln, i) => { const [txt, col] = Array.isArray(ln) ? ln : [ln, PHOS]; c.fillStyle = col; c.shadowColor = col; c.shadowBlur = 10; c.fillText(txt, o.align === 'center' ? W / 2 : W * 0.06, H * (o.y0 ?? 0.12) + i * fs * 1.3); }); c.shadowBlur = 0; };

// ---------- envelopes (the card travelling) ----------
const envT = (() => { const T = canvasTex(256, 160), c = T.x; c.fillStyle = '#f6f0e2'; c.fillRect(0, 0, 256, 160); c.strokeStyle = '#b8ab92'; c.lineWidth = 6; c.beginPath(); c.moveTo(4, 6); c.lineTo(128, 92); c.lineTo(252, 6); c.stroke(); c.strokeStyle = '#d8ccb4'; c.beginPath(); c.moveTo(4, 154); c.lineTo(100, 80); c.moveTo(252, 154); c.lineTo(156, 80); c.stroke();
  c.fillStyle = '#c8302e'; c.fillRect(176, 100, 60, 46); c.fillStyle = '#2f9a4a'; c.beginPath(); c.moveTo(206, 106); c.lineTo(226, 138); c.lineTo(186, 138); c.fill(); c.fillStyle = '#ffe24a'; c.fillRect(203, 104, 6, 6); c.strokeStyle = '#2a2a30'; c.lineWidth = 4; c.strokeRect(2, 2, 252, 156); T.t.needsUpdate = true; return T; })();
const ENVG = new THREE.BoxGeometry(0.3, 0.19, 0.012), ENVM = [toon(0xf0eadc), toon(0xf0eadc), toon(0xf0eadc), toon(0xf0eadc), toon(0xffffff, { map: envT.t }), toon(0xffffff, { map: envT.t })];
const ENVGLOW = (() => { const m = new THREE.MeshBasicMaterial({ map: envT.t, toneMapped: false }); m.color.setScalar(1.6); return [m, m, m, m, m, m]; })();
const mkEnv = (parent, glow = false) => { const m = new THREE.Mesh(ENVG, glow ? ENVGLOW : ENVM); parent.add(m); m.userData.noShadow = glow; return m; };

// small hand-tree with lights (town square, rooms)
function mkXTree(parent, h = 3, lights = 28) { const g = new THREE.Group(); parent.add(g); const G1 = toon(0x1f6a3a), G2 = toon(0x2a8a4a);
  inked(new THREE.CylinderGeometry(h * 0.04, h * 0.05, h * 0.16, 10), toon(0x5a3a22), 1.05, g).position.y = h * 0.08;
  for (let i = 0; i < 4; i++) { const r = h * (0.36 - i * 0.075), hh = h * 0.34; const cn = inked(new THREE.ConeGeometry(r, hh, 14), i % 2 ? G1 : G2, 1.03, g); cn.position.y = h * (0.3 + i * 0.17); const sn = new THREE.Mesh(new THREE.ConeGeometry(r * 0.98, hh * 0.25, 14, 1, true), toon(0xf4f8ff, { side: THREE.DoubleSide })); sn.position.y = h * (0.3 + i * 0.17) + hh * 0.38; g.add(sn); }
  const star = new THREE.Mesh(new THREE.OctahedronGeometry(h * 0.055), glowMat(0xffd84a, 2.5)); star.position.y = h * 1.0; g.add(star); g.star = star;
  g.bulbs = []; for (let i = 0; i < lights; i++) { const k = rnd(i * 3 + h), y = h * (0.22 + 0.72 * k), r = h * 0.36 * (1 - (y / h - 0.22) / 0.82) + 0.02, a = i * 2.39; const b = new THREE.Mesh(new THREE.SphereGeometry(h * 0.018, 8, 6), glowMat([0xff3b50, 0xffd84a, 0x4aa8ff, 0xff7ae0][i % 4], 2.4)); b.position.set(Math.sin(a) * r, y, Math.cos(a) * r); g.add(b); g.bulbs.push(b); }
  g.upd = t => g.bulbs.forEach((b, i) => { b.visible = Math.floor(t * 2.6 + rnd(i) * 3) % 3 !== 0; }); return g; }

// ============================ TOWN (snowy university town, night) ============================
const town = mkSet('town');
mkFloor(town, 60, 60, 0xdfe8f6, 'tile', 6);
{ const st = mkFloor(town, 4.2, 60, 0x8a90a8, 'tile', 0.6); st.position.y = 0.005; }
const prismGeo = (w, h, d) => { const sh = new THREE.Shape(); sh.moveTo(-w / 2, 0); sh.lineTo(w / 2, 0); sh.lineTo(0, h); sh.closePath(); const g = new THREE.ExtrudeGeometry(sh, { depth: d, bevelEnabled: false }); g.translate(0, 0, -d / 2); g.computeVertexNormals(); return g; };
const houseT = (col, seed) => { const T = canvasTex(512, 512), c = T.x; c.fillStyle = col; c.fillRect(0, 0, 512, 512); c.fillStyle = '#4a2a1c';
  for (const y of [8, 250, 496]) c.fillRect(0, y, 512, 16); for (const x of [8, 128, 256, 384, 488]) c.fillRect(x, 0, 16, 512); c.lineWidth = 12; c.strokeStyle = '#4a2a1c'; c.beginPath(); c.moveTo(16, 250); c.lineTo(128, 16); c.moveTo(384, 16); c.lineTo(496, 250); c.stroke(); T.t.needsUpdate = true; return T; };
const HOUSES = [];
function house(x, z, w, h, ry, col, seed) { const g = new THREE.Group(); town.add(g); g.position.set(x, 0, z); g.rotation.y = ry; const T = houseT(col, seed);
  inked(new THREE.BoxGeometry(w, h, w * 0.9), toon(0xffffff, { map: T.t }), 1.015, g).position.y = h / 2;
  const rh = w * 0.5, roof = inked(prismGeo(w * 1.12, rh, w * 1.0), toon(0x7a2e24), 1.02, g); roof.position.y = h;
  const ang = Math.atan2(rh, w * 0.56), sl = Math.hypot(rh, w * 0.56); for (const sd of [-1, 1]) { const sn = box(sl * 0.92, 0.08, w * 1.02, 0xf4f8ff, 1.0, g); sn.position.set(sd * w * 0.27, h + rh * 0.52, 0); sn.rotation.z = -sd * ang; }
  box(0.35, 1.0, 0.35, 0x6a3a2a, 1.04, g).position.set(w * 0.25, h + w * 0.55, 0);
  const wins = []; for (let r = 0; r < 2; r++) for (let q = 0; q < 2; q++) { const lit = rnd(seed * 7 + r * 2 + q) > 0.25; const m = new THREE.Mesh(new THREE.PlaneGeometry(w * 0.2, h * 0.2), lit ? glowMat(0xffb04a, 1.8) : toon(0x1a2238)); m.position.set((q - 0.5) * w * 0.48, h * (0.28 + r * 0.45), w * 0.452); g.add(m); wins.push(m); const fr = box(w * 0.24, 0.04, 0.05, 0x4a2a1c, 1.0, g); fr.position.set(m.position.x, m.position.y - h * 0.105, w * 0.46); }
  HOUSES.push(g); return g; }
[[-4.2, -2, 3.0, 4.2, Math.PI / 2, '#e8d8b8'], [-4.4, -6, 3.2, 5.0, Math.PI / 2, '#f0c8a0'], [-4.2, -10.5, 3.0, 4.4, Math.PI / 2, '#d8e0c8'], [-4.4, 2.5, 3.0, 4.6, Math.PI / 2, '#f4e0c8'], [-4.3, -15, 3.2, 5.2, Math.PI / 2, '#e8c8b8'],
 [4.2, -1.5, 3.0, 4.8, -Math.PI / 2, '#f0d0a8'], [4.4, -5.8, 3.2, 4.2, -Math.PI / 2, '#e0d4c0'], [4.2, -10, 3.0, 5.0, -Math.PI / 2, '#f4d8b8'], [4.3, 3, 3.0, 4.4, -Math.PI / 2, '#d8d0c0'], [4.4, -14.5, 3.2, 4.6, -Math.PI / 2, '#ecdcc4'],
 [0, -19, 6.0, 7.5, 0, '#e4dccc']].forEach((a, i) => house(a[0], a[2] === 6.0 ? a[1] : a[1], a[2], a[3], a[4], a[5], i + 1));
const TCLOCK = new THREE.Group(); town.add(TCLOCK); TCLOCK.position.set(0, 7.5, -16.2); { const f = new THREE.Mesh(new THREE.CircleGeometry(0.8, 32), glowMat(0xfff0c8, 1.3)); TCLOCK.add(f); const h1 = box(0.06, 0.55, 0.02, 0x1a1a22, 1, TCLOCK); h1.position.set(0, 0.25, 0.03); const h2 = box(0.05, 0.4, 0.02, 0x1a1a22, 1, TCLOCK); h2.position.set(0.17, -0.1, 0.03); h2.rotation.z = 2.2; }
const TTREE = mkXTree(town, 4.2, 46); TTREE.position.set(-1.2, 0, -8.5);
const LAMPS = []; for (const [x, z] of [[-1.9, 0.5], [1.9, -3.5], [-1.9, -7.5], [1.9, -11.5], [-1.9, 4.5]]) { const g = new THREE.Group(); town.add(g); g.position.set(x, 0, z); inked(new THREE.CylinderGeometry(0.05, 0.07, 3.2, 8), toon(0x1a1a22), 1.08, g).position.y = 1.6; const l = new THREE.Mesh(new THREE.SphereGeometry(0.17, 14, 10), glowMat(0xffc070, 2.6)); l.position.y = 3.25; g.add(l); box(0.4, 0.06, 0.4, 0x1a1a22, 1.05, g).position.y = 3.45; const sh = shaft(g, 1.6, 3.2, 0xffd090, 0.07); sh.position.set(0, 1.6, 0); LAMPS.push(g); }
const townL = new THREE.PointLight(0xffb060, 0, 14, 1.3); townL.position.set(-1.5, 3, 0.5); town.add(townL);
const townL2 = new THREE.PointLight(0xffb060, 0, 14, 1.3); townL2.position.set(1.5, 3, -4); town.add(townL2);
const SNOWT = mkSnow(town, 1100, [-7, 0, -18, 7, 10, 8], 0.06);
const STU = LOOK.stu(); town.add(STU.g); const BOOKS = new THREE.Group(); STU.hands[1].add(BOOKS); box(0.26, 0.06, 0.2, 0x2a4a8a, 1.05, BOOKS).position.set(0, -0.06, 0.08); box(0.25, 0.05, 0.19, 0xc8302e, 1.05, BOOKS).position.set(0, -0.005, 0.08); BOOKS.visible = false;
const SCARF = new THREE.Mesh(new THREE.TorusGeometry(0.1, 0.045, 10, 24), toon(0x2f9a4a)); SCARF.rotation.x = Math.PI / 2 + 0.3; SCARF.position.set(0, 1.215, 0.0); STU.torso.add(SCARF); SCARF.visible = false;
const TOWNFOLK = [0, 1, 2].map(i => { const b = PERSON(i + 1); town.add(b.g); return b; });

// ============================ DORM (the student's room) ============================
const dorm = mkSet('dorm');
mkFloor(dorm, 10, 10, 0x6a4a3a, 'board', 2.5);
mkWall(dorm, 10, 5, 0, 2.5, -1.6, 0, 0x3a5a6a); mkWall(dorm, 10, 5, -2.6, 2.5, 0, Math.PI / 2, 0x34505e); mkWall(dorm, 10, 5, 2.8, 2.5, 0, -Math.PI / 2, 0x34505e);
const DWIN = new THREE.Group(); dorm.add(DWIN); DWIN.position.set(-1.1, 1.85, -1.58);
{ const sky2 = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 1.3), new THREE.MeshBasicMaterial({ color: 0x1a2a5a, toneMapped: false })); DWIN.add(sky2); frame4(DWIN, 1.2, 1.3, 0.07, 0.1, toon(0xe8e0d0)); const mid = box(0.05, 1.3, 0.06, 0xe8e0d0, 1, DWIN); const mid2 = box(1.2, 0.05, 0.06, 0xe8e0d0, 1, DWIN);
  const sill = box(1.4, 0.06, 0.22, 0xe8e0d0, 1.02, DWIN); sill.position.set(0, -0.7, 0.08); for (let i = 0; i < 5; i++) { const r = box(0.18 + rnd(i) * 0.2, 0.5 + rnd(i + 3) * 0.4, 0.05, 0x0e1630, 1, DWIN); r.position.set(-0.5 + i * 0.25, -0.5, -0.05); } }
function frame4(parent, w, h, t, d, mat) { const g = new THREE.Group(); parent.add(g); const m = mat || toon(0x14161f);
  for (const s of [-1, 1]) { const a = new THREE.Mesh(new THREE.BoxGeometry(w + t * 2, t, d), m); a.position.y = s * (h / 2 + t / 2); g.add(a); const b = new THREE.Mesh(new THREE.BoxGeometry(t, h, d), m); b.position.x = s * (w / 2 + t / 2); g.add(b); } return g; }
const DSNOW = mkSnow(DWIN, 120, [-0.6, -0.65, -0.3, 0.6, 0.65, -0.1], 0.03);
const DDESK = new THREE.Group(); dorm.add(DDESK); DDESK.position.set(0, 0, 0.15);
box(1.7, 0.06, 0.75, 0x8a5a3a, 1.02, DDESK).position.y = 0.74; for (const x of [-0.8, 0.8]) box(0.06, 0.72, 0.68, 0x6a4028, 1.03, DDESK).position.set(x, 0.36, 0);
const DTERM = mkTerminal(DDESK, 0xd8d0bc, 0.38, 0.29); DTERM.position.set(0.5, 0.77, 0.0); DTERM.rotation.y = -Math.PI / 2 + 0.62;
const DLAMP = new THREE.Group(); DDESK.add(DLAMP); DLAMP.position.set(-0.72, 0.77, -0.12); inked(new THREE.CylinderGeometry(0.08, 0.1, 0.03, 16), toon(0x2a2a30), 1.06, DLAMP); inked(new THREE.CylinderGeometry(0.015, 0.015, 0.4, 8), toon(0x2a2a30), 1.1, DLAMP).position.y = 0.2; { const sh = inked(new THREE.ConeGeometry(0.12, 0.14, 16, 1, true), toon(0xc8302e, { side: THREE.DoubleSide }), 1.04, DLAMP); sh.position.set(0, 0.42, 0); const bl = new THREE.Mesh(new THREE.SphereGeometry(0.04, 10, 8), glowMat(0xffd8a0, 2.5)); bl.position.y = 0.37; DLAMP.add(bl); }
for (let i = 0; i < 4; i++) { const fd = box(0.09, 0.005, 0.09, [0x2a2a30, 0x3a5a9a, 0xc8302e, 0x2a2a30][i], 1.05, DDESK); fd.position.set(-0.35 + i * 0.03, 0.775 + i * 0.006, 0.22); fd.rotation.y = i * 0.3; }
{ const mug = inked(new THREE.CylinderGeometry(0.04, 0.04, 0.09, 14), toon(0xf2f0ea), 1.08, DDESK); mug.position.set(-0.55, 0.815, 0.18); const bk = box(0.22, 0.05, 0.3, 0x2a6a4a, 1.04, DDESK); bk.position.set(-0.3, 0.795, -0.2); bk.rotation.y = 0.2; const bk2 = box(0.2, 0.04, 0.28, 0xe0a83a, 1.04, DDESK); bk2.position.set(-0.3, 0.84, -0.2); }
// little Advent wreath with 4 candles (light sources)
const WREATH = new THREE.Group(); DDESK.add(WREATH); WREATH.position.set(-0.62, 0.77, 0.24); inked(new THREE.TorusGeometry(0.09, 0.03, 8, 20), toon(0x1f6a3a), 1.06, WREATH).rotation.x = Math.PI / 2; const FLAMES = [];
for (let i = 0; i < 4; i++) { const a = i * Math.PI / 2 + 0.4; const cd = inked(new THREE.CylinderGeometry(0.014, 0.014, 0.08, 8), toon(0xc8302e), 1.1, WREATH); cd.position.set(Math.cos(a) * 0.09, 0.05, Math.sin(a) * 0.09); const f = new THREE.Mesh(new THREE.SphereGeometry(0.012, 8, 6), glowMat(0xffb040, 3)); f.scale.y = 1.8; f.position.set(Math.cos(a) * 0.09, 0.105, Math.sin(a) * 0.09); WREATH.add(f); FLAMES.push(f); }
mkChair(dorm, 0, -0.4, 0, 0x3a4a6a);
const POSTER = boardMesh(dorm, 0.8, 1.05, 400, 525, (c, W, H) => { c.fillStyle = '#1a1a2a'; c.fillRect(0, 0, W, H); c.fillStyle = '#ffc83d'; c.font = '700 64px Space Grotesk'; c.textAlign = 'center'; c.fillText('ROCK', W / 2, 90); c.fillText('KONZERT', W / 2, 160); c.fillStyle = '#ff3b50'; c.beginPath(); c.arc(W / 2, 320, 110, 0, 7); c.fill(); c.fillStyle = '#1a1a2a'; c.beginPath(); c.arc(W / 2, 320, 40, 0, 7); c.fill(); c.fillStyle = '#b8b8c4'; c.font = '700 40px Space Grotesk'; c.fillText('DEZ 1987', W / 2, 490); });
POSTER.position.set(1.1, 2.0, -1.58); POSTER.material.color.setScalar(0.75);
const BED = new THREE.Group(); dorm.add(BED); BED.position.set(2.0, 0, -0.4); box(1.0, 0.35, 2.0, 0x5a3a2a, 1.02, BED).position.y = 0.17; box(0.95, 0.15, 1.95, 0x3a6aa8, 1.02, BED).position.y = 0.42; box(0.6, 0.12, 0.35, 0xf2f0ea, 1.03, BED).position.set(0, 0.55, -0.7);
const DCABLE = (() => { const curve = new THREE.CatmullRomCurve3([V3(0.5, 0.95, -0.25), V3(0.55, 0.8, -0.6), V3(0.7, 0.3, -1.0), V3(0.9, 0.05, -1.3), V3(1.3, 0.05, -1.5), V3(1.5, 0.45, -1.57)]); const m = new THREE.Mesh(new THREE.TubeGeometry(curve, 60, 0.018, 8), toon(0x24222c)); DDESK.add(m); m.curve = curve; const pulses = []; for (let i = 0; i < 6; i++) { const e = new THREE.Mesh(new THREE.BoxGeometry(0.14, 0.09, 0.012), ENVGLOW); e.userData.noShadow = true; DDESK.add(e); pulses.push(e); } m.pulses = pulses; const sock = box(0.12, 0.16, 0.03, 0xe8e0d0, 1.03, dorm); sock.position.set(1.65, 0.6, -1.58); return m; })();
const termL = new THREE.PointLight(0x60ff90, 0, 3, 1.4); termL.position.set(0.25, 1.05, 0.25); dorm.add(termL);
const lampL = new THREE.PointLight(0xffc890, 0, 6, 1.3); lampL.position.set(-0.7, 1.4, 0.4); dorm.add(lampL);
const dormFill = new THREE.PointLight(0xffd0a0, 0, 7, 1.3); dormFill.position.set(-0.6, 1.8, 2.2); dorm.add(dormFill);
const BLINK = new THREE.PointLight(0xff3b50, 0, 2.5, 1.5); BLINK.position.set(0.2, 1.1, 0.35); dorm.add(BLINK);
const LOCK = new THREE.Group(); dorm.add(LOCK); { inked(new THREE.BoxGeometry(0.24, 0.2, 0.08), toon(0xd8a838), 1.04, LOCK); const sh = inked(new THREE.TorusGeometry(0.075, 0.022, 10, 20, Math.PI), toon(0xb8bcc8), 1.08, LOCK); sh.position.y = 0.1; const kh = new THREE.Mesh(new THREE.CircleGeometry(0.025, 12), flat(0x1a1a22)); kh.position.set(0, -0.01, 0.042); LOCK.add(kh); }
const CHAIN = new THREE.Group(); dorm.add(CHAIN); for (let i = 0; i < 14; i++) { const l = inked(new THREE.TorusGeometry(0.035, 0.011, 8, 14), toon(0xb8bcc8), 1.1, CHAIN); l.position.set((i - 6.5) * 0.06, 0, 0); l.rotation.y = i % 2 ? Math.PI / 2 : 0; l.rotation.x = Math.PI / 2 * (i % 2); }
const ADMD = LOOK.adm(); dorm.add(ADMD.g); const STUD = LOOK.stu(); dorm.add(STUD.g);

// ============================ SCREEN (giant terminal for inserts) ============================
const scr = mkSet('screen');
mkFloor(scr, 20, 20, 0x14161f, 'tile', 2);
mkWall(scr, 20, 10, 0, 5, -3, 0, 0x101820);
const BIG = new THREE.Group(); scr.add(BIG); BIG.position.set(0, 0, 0);
box(4.0, 3.2, 2.6, 0xd8d0bc, 1.02, BIG).position.set(0, 2.3, -1.32); box(3.4, 2.7, 1.2, 0xc8c0aa, 1.02, BIG).position.set(0, 2.3, -3.0);
box(3.56, 2.74, 0.06, 0x2a2a30, 1.02, BIG).position.set(0, 2.42, 0.0);
const BIGS = mkCRT(BIG, 3.2, 2.4, 1280, 960, { curve: 0.04 }); BIGS.position.set(0, 2.42, 0.04);
{ const vent = boardMesh(BIG, 1.2, 0.18, 300, 45, (c, W, H) => { c.fillStyle = '#c8c0aa'; c.fillRect(0, 0, W, H); c.fillStyle = '#6a6458'; for (let i = 0; i < 14; i++) c.fillRect(8 + i * 21, 10, 12, 25); }); vent.position.set(1.2, 0.95, 0.005); vent.material = toon(0xffffff, { map: vent.material.map }); const led = new THREE.Mesh(new THREE.CircleGeometry(0.05, 12), glowMat(0x5aff7a, 2)); led.position.set(-1.6, 0.95, 0.01); BIG.add(led); }
const BKEY = new THREE.Group(); scr.add(BKEY); BKEY.position.set(0, 0.25, 1.4); box(4.4, 0.25, 1.5, 0xd8d0bc, 1.02, BKEY).rotation.x = 0.08;
const KEYS = []; for (let r = 0; r < 4; r++) for (let q = 0; q < 13; q++) { if (r === 2 && q > 10) continue; const k = box(0.27, 0.1, 0.26, 0xb8b0a0, 1.05, BKEY); k.position.set(-1.9 + q * 0.31, 0.17 - r * 0.02, -0.5 + r * 0.31); KEYS.push(k); }
const ENTER = box(0.58, 0.12, 0.27, 0x8a8478, 1.05, BKEY); ENTER.position.set(1.85, 0.16, 0.12);
const ENTLBL = labelPlane('ENTER', '#f5f5f7', 60, 256, 96, 0.4, 0.15); ENTLBL.rotation.x = -Math.PI / 2; ENTLBL.position.y = 0.065; ENTER.add(ENTLBL);
const SCRENV = []; for (let i = 0; i < 14; i++) SCRENV.push(mkEnv(scr, true));
const scrL = new THREE.PointLight(0x60ff90, 0, 9, 1.3); scrL.position.set(0, 2.4, 2.2); scr.add(scrL);
// 2000-era inbox (callback to film11)
const drawInbox = (c, W, H, q) => { c.fillStyle = '#d4d0c8'; c.fillRect(0, 0, W, H); c.fillStyle = '#0a246a'; c.fillRect(0, 0, W, 90); c.fillStyle = '#fff'; c.font = '700 54px Inter'; c.textAlign = 'left'; c.textBaseline = 'middle'; c.fillText('Inbox  ·  May 4, 2000', 30, 46);
  c.fillStyle = '#fff'; c.fillRect(20, 110, W - 40, H - 130); c.fillStyle = '#000'; c.font = '700 64px Inter'; c.fillText('Subject:', 50, 190); c.fillStyle = '#d0102a'; c.font = '700 96px Space Grotesk'; c.fillText('ILOVEYOU', 330, 192);
  c.fillStyle = '#333'; c.font = '600 50px Inter'; c.fillText('kindly check the attached', 50, 300); c.fillText('LOVELETTER coming from me.', 50, 365);
  c.fillStyle = '#eef'; c.fillRect(50, 430, W - 100, 120); c.strokeStyle = '#0a246a'; c.lineWidth = 4; c.strokeRect(50, 430, W - 100, 120); heart(c, 120, 455, 70, '#d0102a'); c.fillStyle = '#000'; c.font = '600 44px "JetBrains Mono"'; c.fillText('LOVE-LETTER-FOR-YOU.TXT.vbs', 190, 492);
  if (q > 0.5) { c.fillStyle = '#d0102a'; c.font = '700 70px Space Grotesk'; c.textAlign = 'center'; c.fillText('→ SENDS ITSELF TO EVERYONE', W / 2, 700); c.fillText('IN YOUR ADDRESS BOOK', W / 2, 790); } };

// ============================ FRIENDS (a dollhouse of rooms, 3 x 3) ============================
const frs = mkSet('friends');
const FROOMS = []; const RW = 2.4, RH = 2.1, RD = 2.0;
for (let r = 0; r < 3; r++) for (let q = 0; q < 3; q++) { const g = new THREE.Group(); frs.add(g); g.position.set((q - 1) * RW, r * RH, 0); const wc = [0x4a6a8a, 0x8a5a4a, 0x5a7a4a, 0x6a4a7a, 0x8a7a4a, 0x4a7a7a, 0x7a4a5a, 0x4a5a8a, 0x8a6a3a][r * 3 + q];
  const bw = new THREE.Mesh(new THREE.PlaneGeometry(RW, RH), toon(wc, { map: paintTex('wall').t })); bw.position.set(0, RH / 2, -RD / 2); g.add(bw);
  const fl = new THREE.Mesh(new THREE.PlaneGeometry(RW, RD), toon(0x6a4a3a, { map: paintTex('board').t })); fl.rotation.x = -Math.PI / 2; fl.position.set(0, 0.01, 0); g.add(fl);
  for (const s of [-1, 1]) { const sw2 = new THREE.Mesh(new THREE.PlaneGeometry(RD, RH), toon(darker(wc, 0.8))); sw2.position.set(s * RW / 2, RH / 2, 0); sw2.rotation.y = -s * Math.PI / 2; g.add(sw2); }
  const dk = box(1.0, 0.05, 0.5, 0x8a5a3a, 1.03, g); dk.position.set(0.15, 0.7, -0.35); const tm = mkTerminal(g, 0xd8d0bc, 0.3, 0.23, false); tm.position.set(0.45, 0.725, -0.4); tm.rotation.y = -0.75;
  const b = PERSON(r * 3 + q + 2); g.add(b.g); mkChair(g, -0.15, -0.2, 0, 0x3a4a6a); const wl = new THREE.Mesh(new THREE.PlaneGeometry(0.5, 0.6), glowMat(0x1a2a5a, 1)); wl.position.set(-0.7, 1.35, -RD / 2 + 0.01); g.add(wl);
  const pl = new THREE.PointLight(0xffd2a0, 0, 2.2, 1.5); pl.position.set(0.2, 1.1, -0.1); g.add(pl); FROOMS.push({ g, b, tm, pl, wl }); }
{ for (let r = 0; r <= 3; r++) { const s = box(RW * 3 + 0.2, 0.14, RD + 0.1, 0x2a2a34, 1.0, frs); s.position.set(0, r * RH - 0.07, 0); } for (let q = 0; q <= 3; q++) { const s = box(0.14, RH * 3, RD + 0.1, 0x2a2a34, 1.0, frs); s.position.set((q - 1.5) * RW, RH * 1.5, 0); }
  const sn = box(RW * 3 + 0.5, 0.25, RD + 0.4, 0xf4f8ff, 1.0, frs); sn.position.set(0, RH * 3 + 0.1, 0); const rf = inked(prismGeo(RW * 3 + 0.6, 1.5, RD + 0.4), toon(0x7a2e24), 1.02, frs); rf.position.set(0, RH * 3 + 0.2, 0); }
const FENV = []; for (let i = 0; i < 18; i++) FENV.push(mkEnv(frs, true));
const FSNOW = mkSnow(frs, 500, [-5, -0.5, 1.2, 5, 7.5, 4], 0.05);

// ============================ NET (dot map: Europe -> America) ============================
const net = mkSet('net');
const LAND = await (await fetch('/render/node_modules/world-atlas/land-110m.json')).json();
const LANDGEO = topojson.feature(LAND, LAND.objects.land);
const LM = document.createElement('canvas'); LM.width = 2048; LM.height = 1024;
{ const c = LM.getContext('2d'); c.fillStyle = '#000'; c.fillRect(0, 0, 2048, 1024); c.fillStyle = '#fff'; const P = ([lo, la]) => [(lo + 180) / 360 * 2048, (90 - la) / 180 * 1024];
  for (const f of LANDGEO.features) { const polys = f.geometry.type === 'Polygon' ? [f.geometry.coordinates] : f.geometry.coordinates; for (const poly of polys) { c.beginPath(); for (const ring of poly) { ring.forEach((pt, i) => { const [x, y] = P(pt); i ? c.lineTo(x, y) : c.moveTo(x, y); }); c.closePath(); } c.fill('evenodd'); } } }
const LMD = LM.getContext('2d').getImageData(0, 0, 2048, 1024).data;
const isLand = (lo, la) => { const x = Math.floor((lo + 180) / 360 * 2047), y = Math.floor((90 - la) / 180 * 1023); return LMD[(y * 2048 + x) * 4] > 128; };
const MAPLO = [-100, 35], MAPLA = [18, 68], MS = 0.16; // metres per degree
const mapXY = (lo, la) => [(lo - (MAPLO[0] + MAPLO[1]) / 2) * MS, -(la - (MAPLA[0] + MAPLA[1]) / 2) * MS * 1.25];
const MAPW = (MAPLO[1] - MAPLO[0]) * MS, MAPH = (MAPLA[1] - MAPLA[0]) * MS * 1.25;
const MAP = boardMesh(net, MAPW, MAPH, 2400, Math.round(2400 * MAPH / MAPW), (c, W, H) => { c.fillStyle = '#050b1c'; c.fillRect(0, 0, W, H); const st = 13;
  for (let y = st / 2; y < H; y += st) for (let x = st / 2; x < W; x += st) { const lo = MAPLO[0] + x / W * (MAPLO[1] - MAPLO[0]), la = MAPLA[1] - y / H * (MAPLA[1] - MAPLA[0]); if (isLand(lo, la)) { c.fillStyle = lo > -30 ? '#2f6aa8' : '#2a5a8a'; c.beginPath(); c.arc(x, y, 3.6, 0, 7); c.fill(); } }
  c.strokeStyle = 'rgba(61,232,255,0.07)'; c.lineWidth = 2; for (let lo = -100; lo <= 35; lo += 15) { const x = (lo - MAPLO[0]) / (MAPLO[1] - MAPLO[0]) * W; c.beginPath(); c.moveTo(x, 0); c.lineTo(x, H); c.stroke(); } });
MAP.rotation.x = -Math.PI / 2; MAP.material.transparent = false;
const CITY = { clausthal: [10.3, 51.8], berlin: [13.4, 52.5], paris: [2.35, 48.85], london: [-0.1, 51.5], rome: [12.5, 41.9], stockholm: [18.1, 59.3], madrid: [-3.7, 40.4], vienna: [16.4, 48.2], amsterdam: [4.9, 52.4], zurich: [8.5, 47.4], copenhagen: [12.6, 55.7], dublin: [-6.3, 53.3], oslo: [10.7, 59.9], prague: [14.4, 50.1], milan: [9.2, 45.5], helsinki: [24.9, 60.2], munich: [11.6, 48.1], hamburg: [10.0, 53.6], lisbon: [-9.1, 38.7], warsaw: [21.0, 52.2],
  newyork: [-74.0, 40.7], boston: [-71.1, 42.4], washington: [-77.0, 38.9], chicago: [-87.6, 41.9], pittsburgh: [-80.0, 40.4], armonk: [-73.7, 41.1], toronto: [-79.4, 43.7], atlanta: [-84.4, 33.7], raleigh: [-78.6, 35.8], ithaca: [-76.5, 42.4] };
const NODES = {}; for (const [k, ll] of Object.entries(CITY)) { const [x, z] = mapXY(...ll); const g = new THREE.Group(); net.add(g); g.position.set(x, 0, z); const col = k === 'clausthal' ? 0xff3b50 : 0x3de8ff;
  const tw = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.07, 0.3, 10), glowMat(col, 1.4)); tw.position.y = 0.15; g.add(tw); const rg = new THREE.Mesh(new THREE.RingGeometry(0.1, 0.14, 28), new THREE.MeshBasicMaterial({ color: col, ...ADD, opacity: 0.6, side: THREE.DoubleSide })); rg.rotation.x = -Math.PI / 2; rg.position.y = 0.02; g.add(rg); g.tw = tw; g.rg = rg; g.col = col; NODES[k] = g; }
// edges of the spreading tree: [from, to, startTime 0..1 within the spread clock, generation]
const EU = ['berlin', 'paris', 'london', 'rome', 'stockholm', 'madrid', 'vienna', 'amsterdam', 'zurich', 'copenhagen', 'dublin', 'oslo', 'prague', 'milan', 'helsinki', 'munich', 'hamburg', 'lisbon', 'warsaw'], US = ['newyork', 'boston', 'washington', 'chicago', 'pittsburgh', 'toronto', 'atlanta', 'raleigh', 'ithaca', 'armonk'];
const EDGES = []; { let front = ['clausthal'], t0 = 0; for (let gen = 0; gen < 4; gen++) { const nf = []; front.forEach((f, i) => { for (let k = 0; k < 3; k++) { const to = EU[Math.floor(rnd(gen * 37 + i * 7 + k * 3) * EU.length)]; EDGES.push([f, to, t0 + gen * 0.22 + rnd(i * 5 + k + gen) * 0.12, gen]); nf.push(to); } }); front = nf.slice(0, 9); } }
const ATL = []; for (let i = 0; i < 26; i++) ATL.push([EU[Math.floor(rnd(i + 200) * 6)], US[i % US.length], -0.25 + i * 0.03 + rnd(i + 300) * 0.04]);
const TRAILS = [], NENV = []; for (let i = 0; i < EDGES.length + ATL.length; i++) { const geoL = new THREE.BufferGeometry(); geoL.setAttribute('position', new THREE.BufferAttribute(new Float32Array(41 * 3), 3)); const ln = new THREE.Line(geoL, new THREE.LineBasicMaterial({ color: 0xC6FF3D, ...ADD, opacity: 1.0 })); ln.frustumCulled = false; net.add(ln); TRAILS.push(ln); const e = mkEnv(net, true); e.scale.setScalar(0.75); NENV.push(e); }
const arcP = (a, b, q, h) => { const A = NODES[a].position, B = NODES[b].position; return V3(lerp(A.x, B.x, q), 0.3 + h * Math.sin(q * Math.PI), lerp(A.z, B.z, q)); };
function drawArc(i, a, b, q, h) { const ln = TRAILS[i], arr = ln.geometry.attributes.position.array, e = NENV[i]; ln.visible = q > 0; e.visible = q > 0 && q < 1; if (q <= 0) return; const n = Math.max(2, Math.round(40 * Math.min(1, q))); for (let k = 0; k < 41; k++) { const p = arcP(a, b, Math.min(k, n - 1) / 40 * Math.min(1, q) * 40 / (n - 1 || 1) * (n - 1) / 40, h); arr[k * 3] = p.x; arr[k * 3 + 1] = p.y; arr[k * 3 + 2] = p.z; }
  ln.geometry.attributes.position.needsUpdate = true; if (e.visible) { const p = arcP(a, b, q, h), p2 = arcP(a, b, Math.min(1, q + 0.02), h); e.position.copy(p); e.lookAt(p2); e.rotateY(Math.PI / 2); } }
const DEC9 = boardMesh(net, 2.6, 1.3, 780, 390, (c, W, H) => { c.fillStyle = 'rgba(8,10,22,0.94)'; rr(c, 6, 6, W - 12, H - 12, 34); c.fill(); c.strokeStyle = '#ff3b50'; c.lineWidth = 12; rr(c, 12, 12, W - 24, H - 24, 30); c.stroke(); c.textAlign = 'center'; c.textBaseline = 'middle';
  c.fillStyle = '#fff'; c.font = '700 96px Space Grotesk'; c.fillText('DEC 9, 1987', W / 2, 120); c.fillStyle = '#ffc83d'; c.font = '700 64px Space Grotesk'; c.fillText('ABOUT 1 PM', W / 2, 210); c.fillStyle = '#ff3b50'; c.font = '700 58px Space Grotesk'; c.fillText('FIRST COPY SPOTTED', W / 2, 300); });
const ATLB = boardMesh(net, 2.4, 0.8, 720, 240, (c, W, H) => { c.fillStyle = 'rgba(8,10,22,0.94)'; rr(c, 6, 6, W - 12, H - 12, 30); c.fill(); c.strokeStyle = '#3de8ff'; c.lineWidth = 10; rr(c, 12, 12, W - 24, H - 24, 26); c.stroke(); c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = '#3de8ff'; c.font = '700 92px Space Grotesk'; c.fillText('→ AMERICA', W / 2, H / 2 + 4); });
const MAGN = new THREE.Group(); net.add(MAGN); { const r = inked(new THREE.TorusGeometry(0.42, 0.06, 12, 36), toon(0x2a2a34), 1.06, MAGN); const gl = new THREE.Mesh(new THREE.CircleGeometry(0.42, 32), new THREE.MeshBasicMaterial({ color: 0x9fd8ff, transparent: true, opacity: 0.18, toneMapped: false })); MAGN.add(gl); const hd = box(0.12, 0.6, 0.09, 0x8a5a3a, 1.06, MAGN); hd.position.set(0.32, -0.62, 0); hd.rotation.z = 0.55; }
const netL = new THREE.PointLight(0x3de8ff, 0, 30, 1.2); netL.position.set(0, 4, 2); net.add(netL);
// "same trick" split: two cards above the map's far side
const SAME = new THREE.Group(); net.add(SAME); SAME.position.set(0, 0, 40);
const CARD87 = boardMesh(SAME, 1.5, 1.6, 450, 480, (c, W, H) => { c.fillStyle = '#020a04'; rr(c, 4, 4, W - 8, H - 8, 30); c.fill(); c.strokeStyle = '#5aff7a'; c.lineWidth = 10; rr(c, 10, 10, W - 20, H - 20, 26); c.stroke(); const sub = document.createElement('canvas'); sub.width = 400; sub.height = 300; drawTree(sub.getContext('2d'), 400, 300, 9, 0.3, 0, 1.0); c.drawImage(sub, 25, 40); c.fillStyle = '#fff'; c.textAlign = 'center'; c.font = '700 84px Space Grotesk'; c.fillText('1987', W / 2, 420); });
const CARD00 = boardMesh(SAME, 1.5, 1.6, 450, 480, (c, W, H) => { c.fillStyle = '#1a0610'; rr(c, 4, 4, W - 8, H - 8, 30); c.fill(); c.strokeStyle = '#ff3b50'; c.lineWidth = 10; rr(c, 10, 10, W - 20, H - 20, 26); c.stroke(); heart(c, W / 2, 70, 230, '#ff3b50'); c.fillStyle = '#fff'; c.textAlign = 'center'; c.font = '700 54px Space Grotesk'; c.fillText('ILOVEYOU', W / 2, 345); c.font = '700 84px Space Grotesk'; c.fillText('2000', W / 2, 420); });
CARD87.position.set(-0.9, 2.3, 0); CARD00.position.set(0.9, 2.3, 0); const SAMESTAMP = stamp('SAME TRICK', '#C6FF3D', 2.4); SAME.add(SAMESTAMP); SAMESTAMP.position.set(0, 3.55, 0.1);
const BOOKL = labelPlane('ADDRESS BOOK', '#ffffff', 64, 620, 120, 1.7, 0.33, '#2a2a36', '#C6FF3D'); SAME.add(BOOKL); BOOKL.position.set(0, 0.85, 0.2);
const SENV = []; for (let i = 0; i < 10; i++) SENV.push(mkEnv(SAME, true));

// ============================ HQ (corporate tower, night, snow) ============================
const hq = mkSet('hq');
mkFloor(hq, 80, 80, 0xdce6f4, 'tile', 6); { const p = mkFloor(hq, 30, 12, 0x5a6078, 'tile', 1.5); p.position.set(0, 0.006, 10); }
const TOWER = new THREE.Group(); hq.add(TOWER); TOWER.position.set(0, 0, -6);
const TWIN = []; const towerT = canvasTex(1024, 2048); { const c = towerT.x; c.fillStyle = '#16233c'; c.fillRect(0, 0, 1024, 2048); for (let r = 0; r < 32; r++) for (let q = 0; q < 12; q++) { c.fillStyle = rnd(r * 12 + q) > 0.45 ? '#f4c070' : '#2a3a58'; c.fillRect(20 + q * 84, 20 + r * 63, 64, 40); } towerT.t.needsUpdate = true; }
inked(new THREE.BoxGeometry(10, 26, 8), [toon(0xffffff, { map: towerT.t }), toon(0xffffff, { map: towerT.t }), toon(0x2a3450), toon(0x2a3450), toon(0xffffff, { map: towerT.t }), toon(0xffffff, { map: towerT.t })], 1.008, TOWER).position.y = 13;
const TGRN = []; for (let r = 0; r < 12; r++) for (let q = 0; q < 9; q++) { const m = new THREE.Mesh(new THREE.PlaneGeometry(0.62, 0.42), glowMat(0x5aff7a, 1.8)); m.position.set(-4.2 + q * 1.05, 1.6 + r * 1.7, 4.02); TOWER.add(m); m.visible = false; m.k = rnd(r * 9 + q + 900); TGRN.push(m); }
box(10.6, 0.5, 8.6, 0x2a3450, 1.0, TOWER).position.y = 26.2; { const lb = box(6, 3, 0.3, 0x0e1424, 1.0, TOWER); lb.position.set(0, 1.5, 4.1); const lw = new THREE.Mesh(new THREE.PlaneGeometry(5.6, 2.6), glowMat(0xffd8a0, 1.2)); lw.position.set(0, 1.5, 4.27); TOWER.add(lw); }
for (const x of [-9, -6, 6, 9]) { const t = mkXTree(hq, 2.2, 0); t.position.set(x, 0, 2); }
const CARS = []; for (let i = 0; i < 4; i++) { const g = new THREE.Group(); hq.add(g); g.position.set(-6 + i * 4, 0, 9 + (i % 2) * 2.4); const col = [0x8a2a24, 0x3a5a8a, 0xd8d0c0, 0x2a4a3a][i]; box(1.8, 0.55, 4.0, col, 1.03, g).position.y = 0.45; box(1.6, 0.45, 2.0, darker(col, 0.8), 1.03, g).position.set(0, 0.95, -0.2); box(1.85, 0.08, 4.05, 0xf4f8ff, 1.0, g).position.y = 1.2; CARS.push(g); }
const HQENV = []; for (let i = 0; i < 60; i++) HQENV.push(mkEnv(hq, true));
const HQSNOW = mkSnow(hq, 900, [-14, 0, -6, 14, 30, 16], 0.12);
const hqL = new THREE.PointLight(0xffc070, 0, 30, 1.2); hqL.position.set(0, 4, 4); hq.add(hqL);

// ============================ FLOOR (the big office, 1987) ============================
const flo = mkSet('floor');
mkFloor(flo, 24, 24, 0x4a5a7a, 'tile', 1.2);
mkWall(flo, 24, 4.2, 0, 2.1, -5, 0, 0xc8c0a8); mkWall(flo, 24, 4.2, -6, 2.1, 0, Math.PI / 2, 0xbab29a); mkWall(flo, 24, 4.2, 6, 2.1, 0, -Math.PI / 2, 0xbab29a);
{ const ceil = new THREE.Mesh(new THREE.PlaneGeometry(24, 24), toon(0xd8d4c8)); ceil.rotation.x = Math.PI / 2; ceil.position.y = 4.2; flo.add(ceil); }
const FLUO = []; for (let r = 0; r < 4; r++) for (let q = 0; q < 3; q++) { const m = new THREE.Mesh(new THREE.PlaneGeometry(1.4, 0.4), glowMat(0xf4f8ff, 1.5)); m.rotation.x = Math.PI / 2; m.position.set(-3.5 + q * 3.5, 4.18, -4 + r * 2.6); flo.add(m); FLUO.push(m); }
// window wall on the right (snowy night city) for the researcher
const FWIN = new THREE.Group(); flo.add(FWIN); FWIN.position.set(5.96, 2.0, -1.5); FWIN.rotation.y = -Math.PI / 2;
{ const sk = boardMesh(FWIN, 3.6, 2.4, 720, 480, (c, W, H) => { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#0a1430'); g.addColorStop(1, '#2a3a6a'); c.fillStyle = g; c.fillRect(0, 0, W, H); for (let i = 0; i < 14; i++) { const x = i * 55, h = 120 + rnd(i) * 220; c.fillStyle = '#0c1226'; c.fillRect(x, H - h, 50, h); for (let k = 0; k < 18; k++) { if (rnd(i * 20 + k) > 0.5) { c.fillStyle = '#f4c070'; c.fillRect(x + 6 + (k % 3) * 14, H - h + 12 + Math.floor(k / 3) * 26, 8, 12); } } } }); sk.material.color.setScalar(0.9); frame4(FWIN, 3.6, 2.4, 0.1, 0.12, toon(0x3a3a44)); for (const x of [-0.6, 0.6]) box(0.06, 2.4, 0.08, 0x3a3a44, 1, FWIN).position.x = x * 2; }
const FWSNOW = mkSnow(FWIN, 160, [-1.8, -1.2, -0.25, 1.8, 1.2, -0.1], 0.04);
const DESKS = []; for (let r = 0; r < 3; r++) for (let q = 0; q < 4; q++) { const g = new THREE.Group(); flo.add(g); const x = -3.9 + q * 2.4 + (r % 2) * 0.3, z = -3.4 + r * 2.3; g.position.set(x, 0, z);
  box(1.3, 0.05, 0.7, 0x9a8a6a, 1.02, g).position.y = 0.74; box(1.3, 0.7, 0.04, 0x6a6a78, 1.02, g).position.set(0, 0.37, 0.33); box(1.5, 1.25, 0.05, 0x5a6a8a, 1.02, g).position.set(0, 0.62, -1.05);
  const tm = mkTerminal(g, [0xd8d0bc, 0xcac4b0, 0xd8d0bc][q % 3], 0.34, 0.26); tm.position.set(0.42, 0.77, -0.1); tm.rotation.y = -Math.PI / 2 + 0.6;
  for (let k = 0; k < 3; k++) { const p = box(0.21, 0.004, 0.29, 0xf8f6f0, 1.0, g); p.position.set(-0.35 + k * 0.03, 0.77 + k * 0.005, 0.1); p.rotation.y = 0.2 * k; }
  mkChair(g, -0.12, -0.55, 0, [0x3a4a6a, 0x5a3a2a, 0x3a4a6a][q % 3]); const b = WORKER(r * 4 + q); g.add(b.g); DESKS.push({ g, tm, b, r, q }); }
const PAPERS = []; for (let i = 0; i < 26; i++) { const p = new THREE.Mesh(new THREE.PlaneGeometry(0.21, 0.29), toon(0xf8f6f0, { side: THREE.DoubleSide })); flo.add(p); p.userData.noShadow = true; PAPERS.push(p); }
const BEACON = new THREE.Group(); flo.add(BEACON); BEACON.position.set(-1.0, 3.6, -4.7); { const b0 = box(0.2, 0.12, 0.2, 0x2a2a34, 1.05, BEACON); const dome = new THREE.Mesh(new THREE.SphereGeometry(0.16, 16, 10, 0, 7, 0, Math.PI / 2), glowMat(0xff2a2a, 2)); dome.position.y = 0.06; BEACON.add(dome); BEACON.dome = dome; }
const beamF = shaft(flo, 1.4, 6, 0xff3a3a, 0.0); beamF.position.set(-1.0, 3.6, -4.2); beamF.rotation.set(0, 0, Math.PI / 2);
const RES = LOOK.res(); flo.add(RES.g);
const QUOTE = bub('“THE WORLD\nJUST CHANGED.”', 92, 900, 330, 2.1, '#C6FF3D', '#0b0b10', '#C6FF3D'); flo.add(QUOTE);
const fluoL = new THREE.PointLight(0xf4f8ff, 0, 22, 1.0); fluoL.position.set(0, 3.8, 0); flo.add(fluoL);
const floRed = new THREE.PointLight(0xff2a2a, 0, 16, 1.2); floRed.position.set(-1, 3.2, -3.5); flo.add(floRed);
const winL = new THREE.PointLight(0x8ab0ff, 0, 7, 1.3); winL.position.set(4.6, 2.2, -1.5); flo.add(winL);

// ============================ MACHINE (mainframe hall) ============================
const mac = mkSet('machine');
mkFloor(mac, 24, 24, 0x9aa4b4, 'tile', 0.8);
mkWall(mac, 24, 5, 0, 2.5, -5, 0, 0x1e2a44); mkWall(mac, 24, 5, -6, 2.5, 0, Math.PI / 2, 0x1a2640); mkWall(mac, 24, 5, 6, 2.5, 0, -Math.PI / 2, 0x1a2640);
const CABS = []; const reelT = (() => { const T = canvasTex(128, 128), c = T.x; c.fillStyle = '#d8d8e0'; c.beginPath(); c.arc(64, 64, 62, 0, 7); c.fill(); c.fillStyle = '#3a2a24'; c.beginPath(); c.arc(64, 64, 46, 0, 7); c.fill(); c.fillStyle = '#d8d8e0'; c.beginPath(); c.arc(64, 64, 14, 0, 7); c.fill(); for (let i = 0; i < 3; i++) { c.save(); c.translate(64, 64); c.rotate(i * 2.09); c.fillStyle = '#9a9aa6'; c.fillRect(-6, 16, 12, 28); c.restore(); } T.t.needsUpdate = true; return T; })();
for (const side of [-1, 1]) for (let i = 0; i < 5; i++) { const g = new THREE.Group(); mac.add(g); g.position.set(side * 3.0, 0, -3.6 + i * 1.6); g.rotation.y = -side * Math.PI / 2; box(1.3, 2.2, 0.8, i % 2 ? 0x2a5aa8 : 0x3a6ab8, 1.02, g).position.y = 1.1; box(1.32, 0.25, 0.82, 0x1a2a4a, 1.02, g).position.y = 2.2;
  const lights = []; for (let k = 0; k < 10; k++) { const l = new THREE.Mesh(new THREE.CircleGeometry(0.025, 8), glowMat([0xff3b50, 0xffd84a, 0x5aff7a][k % 3], 2)); l.position.set(-0.5 + k * 0.11, 1.85, 0.41); g.add(l); lights.push(l); }
  const reels = []; if (i % 2 === 0) for (const x of [-0.3, 0.3]) { const r = new THREE.Mesh(new THREE.CircleGeometry(0.24, 28), toon(0xffffff, { map: reelT.t })); r.position.set(x, 1.3, 0.41); g.add(r); reels.push(r); const wnd = box(1.1, 0.7, 0.02, 0x14161f, 1.0, g); wnd.position.set(0, 1.3, 0.395); }
  CABS.push({ g, lights, reels, side, i }); }
// the mail queue: a big glass tube that fills with envelopes
const TUBE = new THREE.Group(); mac.add(TUBE); TUBE.position.set(0, 0, -3.2);
inked(new THREE.CylinderGeometry(0.85, 0.95, 0.4, 28), toon(0x3a3a44), 1.03, TUBE).position.y = 0.2; inked(new THREE.CylinderGeometry(0.95, 0.85, 0.4, 28), toon(0x3a3a44), 1.03, TUBE).position.y = 3.6;
const GLASS = new THREE.Mesh(new THREE.CylinderGeometry(0.78, 0.78, 3.0, 32, 1, true), new THREE.MeshBasicMaterial({ color: 0x9fd8ff, transparent: true, opacity: 0.16, side: THREE.DoubleSide, depthWrite: false, toneMapped: false })); GLASS.position.y = 1.9; TUBE.add(GLASS); GLASS.userData.noShadow = true;
for (let k = 0; k < 4; k++) { const rib = inked(new THREE.TorusGeometry(0.8, 0.03, 8, 32), toon(0x5a5a66), 1.08, TUBE); rib.rotation.x = Math.PI / 2; rib.position.y = 0.7 + k * 0.8; }
for (const s of [-1, 1]) { const p = inked(new THREE.CylinderGeometry(0.18, 0.18, 2.6, 14), toon(0x5a6a8a), 1.05, TUBE); p.rotation.z = Math.PI / 2; p.position.set(s * 2.0, 3.2, 0); }
const TENV = []; for (let i = 0; i < 90; i++) TENV.push(mkEnv(TUBE, false));
const BURST = []; for (let i = 0; i < 60; i++) BURST.push(mkEnv(mac, false));
const QLBL = labelPlane('MAIL QUEUE', '#ffffff', 70, 560, 120, 1.6, 0.34, '#1a1a24', '#3de8ff'); TUBE.add(QLBL); QLBL.position.set(0, 4.1, 0.6);
const GAUGE = new THREE.Group(); mac.add(GAUGE); GAUGE.position.set(1.5, 2.3, -3.0); { boardMesh(GAUGE, 0.9, 0.9, 300, 300, (c, W, H) => { c.fillStyle = '#f4f0e6'; c.beginPath(); c.arc(150, 150, 146, 0, 7); c.fill(); c.lineWidth = 26; c.strokeStyle = '#3aa84a'; c.beginPath(); c.arc(150, 150, 110, Math.PI * 0.8, Math.PI * 1.45); c.stroke(); c.strokeStyle = '#ffc83d'; c.beginPath(); c.arc(150, 150, 110, Math.PI * 1.45, Math.PI * 1.85); c.stroke(); c.strokeStyle = '#e0202a'; c.beginPath(); c.arc(150, 150, 110, Math.PI * 1.85, Math.PI * 2.2); c.stroke(); c.fillStyle = '#1a1a22'; c.font = '700 40px Space Grotesk'; c.textAlign = 'center'; c.fillText('LOAD', 150, 230); }); const rim2 = inked(new THREE.TorusGeometry(0.46, 0.04, 8, 32), toon(0x3a3a44), 1.06, GAUGE); }
const NEEDLE = new THREE.Group(); GAUGE.add(NEEDLE); NEEDLE.position.z = 0.03; box(0.03, 0.36, 0.02, 0x1a1a22, 1.0, NEEDLE).position.y = 0.17;
const DOWN = stamp('MAIL SYSTEM DOWN', '#ff2a3a', 2.6); mac.add(DOWN);
const SPARKS = mkFlames(mac, 30, 0xffa03a, 0xfff0c0);
const LEVER = new THREE.Group(); mac.add(LEVER); LEVER.position.set(-1.6, 1.3, -4.85); { box(0.7, 1.0, 0.2, 0x3a3a44, 1.03, LEVER); const ys = stamp('MAIN POWER', '#ffc83d', 0.62); ys.position.set(0, 0.62, 0.11); LEVER.add(ys); }
const ARM = new THREE.Group(); LEVER.add(ARM); ARM.position.set(0, 0, 0.14); { const a = box(0.07, 0.6, 0.07, 0xb8bcc8, 1.06, ARM); a.position.y = 0.3; const kn = inked(new THREE.SphereGeometry(0.09, 14, 10), toon(0xe0202a), 1.06, ARM); kn.position.y = 0.62; }
const OP = LOOK.op(); mac.add(OP.g);
const MOPS = [0, 1].map(i => { const b = WORKER(i + 6); mac.add(b.g); return b; });
const macL = new THREE.PointLight(0x9fc8ff, 0, 18, 1.1); macL.position.set(0, 4, 1); mac.add(macL);
const macRed = new THREE.PointLight(0xff2a2a, 0, 14, 1.2); macRed.position.set(0, 3.5, -1.5); mac.add(macRed);
const tubeL = new THREE.PointLight(0x9fd8ff, 0, 5, 1.4); tubeL.position.set(0, 2, -2); mac.add(tubeL);

// ============================ ADMIN (university computer centre) ============================
const adm = mkSet('admin');
mkFloor(adm, 12, 12, 0x7a5a42, 'board', 2); mkWall(adm, 12, 5, 0, 2.5, -2.2, 0, 0xe0c890); mkWall(adm, 12, 5, -3.5, 2.5, 0, Math.PI / 2, 0xd0b880); mkWall(adm, 12, 5, 3.5, 2.5, 0, -Math.PI / 2, 0xd0b880);
const AMAP = mkCRT(adm, 2.6, 1.7, 1040, 680, { curve: 0, bright: 1.0 }); AMAP.position.set(0, 2.25, -2.15); frame4(adm, 2.6, 1.7, 0.08, 0.1, toon(0x5a3a22)).position.set(0, 2.25, -2.12);
const ACROSS = []; // the map board of Europe/America where the trace lines converge on Clausthal
const drawAMap = q => AMAP.draw('m' + Math.round(q * 40), (c, W, H) => { c.fillStyle = '#e8e0c8'; c.fillRect(0, 0, W, H); const lo0 = -95, lo1 = 30, la0 = 25, la1 = 65, P = (lo, la) => [(lo - lo0) / (lo1 - lo0) * W, (la1 - la) / (la1 - la0) * H];
  for (let y = 6; y < H; y += 12) for (let x = 6; x < W; x += 12) { const lo = lo0 + x / W * (lo1 - lo0), la = la1 - y / H * (la1 - la0); if (isLand(lo, la)) { c.fillStyle = '#9a8a6a'; c.beginPath(); c.arc(x, y, 3.2, 0, 7); c.fill(); } }
  const [cx, cy] = P(...CITY.clausthal); c.lineWidth = 7; c.strokeStyle = '#d0202a'; [CITY.armonk, CITY.newyork, CITY.paris, CITY.stockholm, CITY.rome, CITY.london].forEach((ll, i) => { const [x, y] = P(...ll), k = clamp(q * 1.6 - i * 0.08); c.beginPath(); c.moveTo(x, y); c.quadraticCurveTo((x + cx) / 2, Math.min(y, cy) - 80, lerp(x, cx, k), lerp(y, cy, k) - 0 * k); c.stroke(); c.fillStyle = '#1a1a22'; c.beginPath(); c.arc(x, y, 9, 0, 7); c.fill(); });
  if (q > 0.6) { c.fillStyle = '#d0202a'; c.beginPath(); c.arc(cx, cy, 22 + 6 * Math.sin(q * 30), 0, 7); c.fill(); c.font = '700 58px Space Grotesk'; c.fillStyle = '#1a1a22'; c.textAlign = 'left'; c.fillText('CLAUSTHAL', cx + 30, cy - 30); } });
const PIN = new THREE.Group(); adm.add(PIN); { const h = inked(new THREE.SphereGeometry(0.09, 14, 10), toon(0xe0202a), 1.06, PIN); h.position.y = 0.3; const n = inked(new THREE.CylinderGeometry(0.012, 0.004, 0.3, 8), toon(0xb8bcc8), 1.1, PIN); n.position.y = 0.15; }
const ADESK = new THREE.Group(); adm.add(ADESK); ADESK.position.set(0.3, 0, 0.3); box(1.6, 0.06, 0.8, 0x6a4028, 1.02, ADESK).position.y = 0.74; for (const x of [-0.75, 0.75]) box(0.06, 0.72, 0.7, 0x4a2a18, 1.03, ADESK).position.set(x, 0.36, 0);
const PRINT = new THREE.Mesh(new THREE.PlaneGeometry(0.5, 0.7), toon(0xffffff, { map: (() => { const T = canvasTex(256, 360), c = T.x; c.fillStyle = '#f4f8f0'; c.fillRect(0, 0, 256, 360); for (let i = 0; i < 12; i++) { c.fillStyle = i % 2 ? '#d8ecd8' : '#f4f8f0'; c.fillRect(0, i * 30, 256, 30); } c.fillStyle = '#1a1a22'; c.font = '500 18px "JetBrains Mono"'; ['FROM DCZTU1', 'CHRISTMA EXEC', 'FROM DCZTU1', 'CHRISTMA EXEC', 'ORIGIN?', 'DCZTU1', 'DCZTU1', 'DCZTU1'].forEach((l, i) => c.fillText(l, 14, 26 + i * 40)); T.t.needsUpdate = true; return T.t; })() })); PRINT.rotation.x = -Math.PI / 2; PRINT.position.set(-0.3, 0.775, 0.05); ADESK.add(PRINT);
const ADM = LOOK.adm(); adm.add(ADM.g); const COLL = PERSON(9, { col: 0x3a5a9a, outfit: 'shirt' }); adm.add(COLL.g);
const admL = new THREE.PointLight(0xffd8a0, 0, 10, 1.2); admL.position.set(0.5, 3, 1.5); adm.add(admL);
const FOUND = stamp('FOUND', '#d0202a', 1.2); adm.add(FOUND);

// ============================ ROOM (modern teen bedroom, Christmas) ============================
const room = mkSet('room');
mkFloor(room, 10, 10, 0x5a4a6a, 'board', 2); mkWall(room, 10, 5, 0, 2.5, -1.8, 0, 0x3a3a6a); mkWall(room, 10, 5, -2.8, 2.5, 0, Math.PI / 2, 0x34346a); mkWall(room, 10, 5, 2.8, 2.5, 0, -Math.PI / 2, 0x34346a);
const LED = new THREE.Mesh(new THREE.BoxGeometry(5.6, 0.03, 0.03), glowMat(0xb04aff, 2.4)); LED.position.set(0, 3.2, -1.78); room.add(LED);
const RBED = new THREE.Group(); room.add(RBED); RBED.position.set(0.1, 0, -0.5); box(2.0, 0.42, 1.3, 0x3a3a48, 1.02, RBED).position.y = 0.21; box(1.95, 0.12, 1.25, 0xd85a8a, 1.02, RBED).position.y = 0.47; box(0.6, 0.16, 0.4, 0xf2f0ea, 1.03, RBED).position.set(-0.6, 0.6, -0.4);
const RTREE = mkXTree(room, 1.9, 34); RTREE.position.set(-1.9, 0, -1.1);
const RWIN = new THREE.Group(); room.add(RWIN); RWIN.position.set(1.4, 2.0, -1.78); { const s2 = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 1.1), glowMat(0x1a2a5a, 1)); RWIN.add(s2); frame4(RWIN, 1.2, 1.1, 0.06, 0.08, toon(0xf2f0ea)); }
const RSNOW = mkSnow(RWIN, 90, [-0.6, -0.55, 0.02, 0.6, 0.55, 0.05], 0.03);
const YOU = LOOK.you(); room.add(YOU.g); const YPH = phoneIn(YOU, 1, 0xffffff);
const PHS = mkCRT(room, 0.6, 1.1, 360, 660, { curve: 0, bright: 1.15 }); // big floating phone screen for the insert
const BYES = bub('YES', 140, 420, 230, 1.0, '#07070c', '#C6FF3D'), BNO = bub('NO', 140, 420, 230, 1.0, '#ffffff', '#ff3b50'); room.add(BYES, BNO);
const roomL = new THREE.PointLight(0xffc890, 0, 8, 1.3); roomL.position.set(1.2, 2.6, 1.6); room.add(roomL);
const roomP = new THREE.PointLight(0xb04aff, 0, 7, 1.3); roomP.position.set(0, 3, -1.2); room.add(roomP);
