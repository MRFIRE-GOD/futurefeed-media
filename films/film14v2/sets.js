// =====================================================================
// film14 — "She asked her boss to leave, so she could talk to a computer" (ELIZA, MIT, 1960s)
// =====================================================================
const LIME = '#C6FF3D', REDC = '#ff3b50', CYAN = '#3de8ff', GOLD = '#ffc83d';
const ADD = { transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false };
function mkHand(sleeve, cuff = 0xffffff) { const g = new THREE.Group(); // wrist at origin, fingers point to -y
  const sl = inked(new THREE.CylinderGeometry(0.075, 0.085, 0.5, 18), toon(sleeve), 1.05, g); sl.position.y = 0.27;
  inked(new THREE.CylinderGeometry(0.068, 0.068, 0.05, 18), toon(cuff), 1.05, g).position.y = 0.03;
  const palm = inked(new THREE.SphereGeometry(0.075, 18, 14), toon(SKIN), 1.06, g); palm.position.set(0, -0.07, 0); palm.scale.set(1.0, 1.05, 0.62);
  const fing = (x, z, len, rx, rz) => { const f = new THREE.Group(); f.position.set(x, -0.12, z); f.rotation.set(rx, 0, rz); g.add(f);
    inked(new THREE.CapsuleGeometry(0.019, len, 6, 10), toon(SKIN), 1.12, f).position.y = -len / 2 - 0.01; return f; };
  const idx = fing(-0.03, 0.012, 0.09, 0.3, 0.05), mid = fing(0.005, 0.0, 0.1, 0.35, -0.0), ring_ = fing(0.04, -0.005, 0.09, 0.4, -0.05); fing(0.07, -0.012, 0.07, 0.45, -0.12);
  fing(-0.07, 0.02, 0.05, 0.4, 0.9); g.idx = idx; g.mid = mid; g.ring = ring_; return g; }
function hairShell(b, c, long) { const h = inked(new THREE.SphereGeometry(0.55, 28, 18, Math.PI / 2 + 0.98, Math.PI * 2 - 1.96, 0, long ? Math.PI / 1.45 : Math.PI / 1.9), toon(c, { side: THREE.DoubleSide }), 1.03, b.head); h.position.set(0, 0.03, -0.03); h.scale.set(1.04, 1.05, 1.02);
  const top = inked(new THREE.SphereGeometry(0.47, 24, 14, 0, Math.PI * 2, 0, Math.PI / 2.7), toon(c), 1.03, b.head); top.position.set(0, 0.2, 0.0); top.scale.set(1.08, 0.78, 1.08); }
function bun(b, c) { const m = inked(new THREE.SphereGeometry(0.21, 16, 12), toon(c), 1.07, b.head); m.position.set(0, 0.62, -0.12); }
function suit(b, tie = 0x8a1c2a) { const s = new THREE.Mesh(new THREE.CircleGeometry(0.2, 3), flat(0xf4f4f4)); s.rotation.z = -Math.PI / 2; s.scale.set(1.25, 0.75, 1); s.position.set(0, 1.0, 0.507); b.torso.add(s);
  const tt = new THREE.Mesh(new THREE.PlaneGeometry(0.08, 0.3), flat(tie)); tt.position.set(0, 0.88, 0.512); b.torso.add(tt); return b; }
function collar(b, c) { for (const sx of [-1, 1]) { const m = new THREE.Mesh(new THREE.PlaneGeometry(0.21, 0.055), flat(c)); m.position.set(sx * 0.082, 1.0, 0.509); m.rotation.z = sx * 0.75; b.torso.add(m); } for (const y of [0.84, 0.72]) { const m = new THREE.Mesh(new THREE.CircleGeometry(0.02, 12), flat(c)); m.position.set(0, y, 0.508); b.torso.add(m); } }
function coat(b) { for (const sx of [-1, 1]) { const m = new THREE.Mesh(new THREE.PlaneGeometry(0.06, 0.62), flat(0xc8ccd8)); m.position.set(sx * 0.1, 0.75, 0.507); m.rotation.z = sx * 0.12; b.torso.add(m); } const p = new THREE.Mesh(new THREE.PlaneGeometry(0.14, 0.1), flat(0xc8ccd8)); p.position.set(0.25, 0.95, 0.47); p.rotation.y = 0.45; b.torso.add(p); }
function clipboard(b, side = 1) { const g = new THREE.Group(); b.arms[side].add(g); g.position.set(0, -0.56, 0.12); g.rotation.x = -0.6; box(0.26, 0.34, 0.02, 0x8a5a2a, 1.04, g); const p = plane(0.22, 0.28, flat(0xffffff), g); p.position.z = 0.012; for (let i = 0; i < 4; i++) { const l = plane(0.16, 0.015, flat(0x5a6070), g); l.position.set(0, 0.08 - i * 0.05, 0.014); } return g; }
const LOOK = {
  jw: () => { const b = bean(0x4a5060, { hair: 0x2a2018 }); suit(b, 0x2a4a8a); glasses(b); return b; },
  jwOld: () => { const b = bean(0x4a5060, { hair: 0xd8d8de }); suit(b, 0x2a4a8a); glasses(b); return b; },
  sec: () => { const b = bean(0xd8607a); hairShell(b, 0x6a3a1e, false); bun(b, 0x6a3a1e); collar(b, 0xffffff); return b; },
  doc: i => { const b = bean(0xf4f4f6, { hair: [0x2a2018, 0x9a9aa2, 0x5a3a1e][i] }); coat(b); if (i !== 1) glasses(b); collar(b, 0x2a4a8a); return b; },
  you: () => { const b = bean(0x3b3f52, { hair: 0x3a2414 }); hood(b, 0x4b5068); return b; },
};
const PERSON = i => { const cols = [0xe2654a, 0x3f9a68, 0x8a58c8, 0xe0a83a, 0x3a8fe0, 0xd85a8a, 0x2aa6a0, 0x9a6a3a];
  const b = bean(cols[i % 8], { hair: [0x2a1a14, 0x8a4a22, 0x15121a, 0x5a3a1e, 0xc8a060][i % 5], skin: [0xf2dcc6, 0xd8a880, 0xb07850, 0xf0c8a8, 0x8a5a3a][i % 5] }); if (i % 3 === 1) collar(b, 0xffffff); if (i % 4 === 2) glasses(b); return b; };

function frame4(parent, w, h, t, d, mat) { const g = new THREE.Group(); parent.add(g); const m = mat || toon(0x14161f);
  for (const s of [-1, 1]) { const a = new THREE.Mesh(new THREE.BoxGeometry(w + t * 2, t, d), m); a.position.y = s * (h / 2 + t / 2); g.add(a); const b = new THREE.Mesh(new THREE.BoxGeometry(t, h, d), m); b.position.x = s * (w / 2 + t / 2); g.add(b); } g.mat = m; return g; }
// ---------- teletype terminal with a paper sheet that carries the conversation ----------
const PAPW = 512, PAPH = 1024;
function mkTeletype(parent) { const g = new THREE.Group(); parent.add(g);
  box(0.78, 0.2, 0.6, 0xd8cdb2, 1.03, g).position.set(0, 0.1, 0);
  const top = box(0.78, 0.18, 0.3, 0xcfc3a6, 1.03, g); top.position.set(0, 0.28, -0.14);
  for (let r = 0; r < 4; r++) for (let k = 0; k < 10; k++) { const m = inked(new THREE.CylinderGeometry(0.022, 0.024, 0.03, 10), toon(r === 3 && k > 2 && k < 7 ? 0x3a3a44 : 0x2a2a30), 1.1, g); m.position.set(-0.29 + k * 0.064 + (r % 2) * 0.02, 0.215 + r * 0.01, 0.22 - r * 0.06); }
  const plat = inked(new THREE.CylinderGeometry(0.05, 0.05, 0.62, 20), toon(0x1c1c22), 1.05, g); plat.rotation.z = Math.PI / 2; plat.position.set(0, 0.4, -0.2);
  const T = canvasTex(PAPW, PAPH); const pm = toon(0xffffff, { map: T.t });
  const P = new THREE.Group(); g.add(P); P.position.set(0, 0.42, -0.24); P.rotation.x = -0.12;
  const sheet = new THREE.Mesh(new THREE.PlaneGeometry(0.5, 1.0), pm); sheet.position.y = 0.5; P.add(sheet); const back = new THREE.Mesh(new THREE.PlaneGeometry(0.5, 1.0), toon(0xe8e0c8)); back.rotation.y = Math.PI; back.position.set(0, 0.5, -0.002); sheet.add(back); back.position.set(0, 0, -0.002);
  const head = box(0.06, 0.06, 0.05, 0x8a8a94, 1.06, g); head.position.set(0, 0.42, -0.14);
  return { g, T, sheet, head, key: '' }; }
// lines: [{who:'u'|'e'|'x', s:text}], last line typed up to fraction q
function drawPaper(tt, lines, q = 1) { const k = JSON.stringify(lines) + Math.floor(q * 40); if (k === tt.key) return; tt.key = k; const c = tt.T.x;
  c.fillStyle = '#f6f0dc'; c.fillRect(0, 0, PAPW, PAPH); c.strokeStyle = 'rgba(120,150,190,0.28)'; c.lineWidth = 2; for (let y = 40; y < PAPH; y += 64) { c.beginPath(); c.moveTo(0, y); c.lineTo(PAPW, y); c.stroke(); }
  for (const y of [70, 512, 950]) { c.fillStyle = '#ddd4b8'; c.beginPath(); c.arc(22, y, 9, 0, 7); c.fill(); c.beginPath(); c.arc(PAPW - 22, y, 9, 0, 7); c.fill(); }
  // newest line at the bottom (by the platen), older lines scroll up
  const rows = []; lines.forEach((L, i) => { const last = i === lines.length - 1; let s = L.s; if (last) s = s.slice(0, Math.round(s.length * q)); wrap(L.s).forEach((ln, j, A) => { const done = wrap(L.s).slice(0, j).join(' ').length + (j ? 1 : 0); const vis = last ? s.slice(done, done + ln.length) : ln; rows.push({ who: L.who, t: vis }); }); rows.push(null); });
  rows.pop(); let y = PAPH - 70; c.textAlign = 'left'; c.textBaseline = 'alphabetic';
  for (let i = rows.length - 1; i >= 0; i--) { const R = rows[i]; if (R) { if (R.who === 'x') { c.fillStyle = '#1b1b22'; for (let k = 0; k < 6; k++) c.fillRect(46 + k * 70, y - 30, 52 + rnd(k + y) * 10, 26); } else { c.font = R.who === 'e' ? '700 50px "JetBrains Mono", monospace' : '500 46px "JetBrains Mono", monospace'; c.fillStyle = R.who === 'e' ? '#1d4fb8' : '#1b1b22'; c.fillText(R.t, 40, y); } } y -= R ? 64 : 40; }
  tt.T.t.needsUpdate = true; }
function wrap(s) { const w = s.split(' '), out = []; let cur = ''; for (const x of w) { if ((cur + ' ' + x).trim().length > 14) { if (cur) out.push(cur); cur = x; } else cur = (cur + ' ' + x).trim(); } if (cur) out.push(cur); return out; }

// ---------- speech bubble / board helpers ----------
const bub = (txt, size = 80, w = 700, h = 200, W = 1.9, fg = '#111118', bg = '#ffffff', bd = '#07070c') => labelPlane(txt, fg, size, w, h, W, W * h / w, bg, bd);
// ELIZA's face (friendly screen face), drawn on a canvas
function mkElizaFace(parent, R = 0.62) { const T = canvasTex(512, 512); const g = new THREE.Group(); parent.add(g);
  const m = new THREE.Mesh(new THREE.CircleGeometry(R, 48), new THREE.MeshBasicMaterial({ map: T.t, toneMapped: false })); g.add(m);
  const rimM = inked(new THREE.TorusGeometry(R + 0.03, 0.05, 10, 48), toon(0xd8cdb2), 1.0, g);
  g.draw = (mood, t) => { const k = mood + Math.floor(t * 8); if (g.k === k) return; g.k = k; const c = T.x; c.fillStyle = mood === 'blank' ? '#0b1a20' : '#0d2a33'; c.fillRect(0, 0, 512, 512);
    c.strokeStyle = 'rgba(61,232,255,0.12)'; c.lineWidth = 3; for (let y = 0; y < 512; y += 12) { c.beginPath(); c.moveTo(0, y); c.lineTo(512, y); c.stroke(); }
    c.fillStyle = CYAN; c.strokeStyle = CYAN; c.lineWidth = 22; c.lineCap = 'round'; const bl = (t % 3.1) > 2.95;
    if (mood === 'blank') { c.font = '700 70px "JetBrains Mono"'; c.textAlign = 'center'; c.fillText('IF "I AM"', 256, 230); c.fillText('THEN ...', 256, 320); }
    else { for (const s of [-1, 1]) { if (bl) { c.beginPath(); c.moveTo(256 + s * 90 - 34, 210); c.lineTo(256 + s * 90 + 34, 210); c.stroke(); } else { c.beginPath(); c.ellipse(256 + s * 90, 205, 30, mood === 'wide' ? 52 : 42, 0, 0, 7); c.fill(); } }
      c.beginPath(); if (mood === 'talk') c.ellipse(256, 340, 60, 22 + 18 * Math.abs(Math.sin(t * 12)), 0, 0, 7); else c.arc(256, 300, 100, 0.25 * Math.PI, 0.75 * Math.PI); mood === 'talk' ? c.fill() : c.stroke(); }
    T.t.needsUpdate = true; };
  return g; }

// ============================ OFFICE (the secretary's terminal room) ============================
const office = mkSet('office');
mkFloor(office, 14, 12, 0x6a4430);
mkWall(office, 14, 6, 0, 3, -2.4, 0, 0x24484a); mkWall(office, 12, 6, -3.2, 3, 0, Math.PI / 2, 0x1f3e40);
{ const rug = new THREE.Mesh(new THREE.CircleGeometry(1.8, 40), toon(0x8a2a34)); rug.rotation.x = -Math.PI / 2; rug.position.set(0, 0.01, 0.4); rug.scale.y = 0.7; office.add(rug); }
const OWIN = new THREE.Group(); office.add(OWIN); OWIN.position.set(-1.55, 2.3, -2.38);
{ const T = canvasTex(256, 384); const c = T.x; const gr = c.createLinearGradient(0, 0, 0, 384); gr.addColorStop(0, '#0e1240'); gr.addColorStop(1, '#3a2a6a'); c.fillStyle = gr; c.fillRect(0, 0, 256, 384); c.fillStyle = '#fff6d0'; c.beginPath(); c.arc(170, 90, 34, 0, 7); c.fill(); for (let i = 0; i < 40; i++) { c.fillStyle = '#fff'; c.fillRect(rnd(i) * 256, rnd(i + 7) * 250, 2, 2); } c.fillStyle = '#141432'; for (let i = 0; i < 7; i++) c.fillRect(i * 38, 300 - rnd(i) * 80, 34, 200); T.t.needsUpdate = true;
  plane(1.2, 1.7, texMat(T), OWIN).position.z = 0.01; frame4(OWIN, 1.2, 1.7, 0.07, 0.1, toon(0xe8e0cc)); const m = new THREE.Mesh(new THREE.BoxGeometry(0.05, 1.7, 0.06), toon(0xe8e0cc)); OWIN.add(m); }
{ const m = shaft(office, 2.0, 4.6, 0x9db4ff, 0.2); m.position.set(-0.75, 1.55, -1.2); m.rotation.set(-0.5, 0.25, 0.62); const l = shaft(office, 2.6, 3.4, 0xffd9a0, 0.13); l.position.set(-0.2, 2.3, 0.2);
  const cord = new THREE.Mesh(new THREE.CylinderGeometry(0.012, 0.012, 2, 6), flat(0x101014)); cord.position.set(-0.2, 5.0, 0.1); office.add(cord); const sh = inked(new THREE.CylinderGeometry(0.1, 0.42, 0.3, 28, 1, true), toon(0xd8a040, { side: THREE.DoubleSide }), 1.04, office); sh.position.set(-0.2, 3.95, 0.1); const bulb = new THREE.Mesh(new THREE.SphereGeometry(0.12, 16, 12), new THREE.MeshBasicMaterial({ color: 0xffe0a0, toneMapped: false })); bulb.material.color.multiplyScalar(2.2); bulb.position.set(-0.2, 3.82, 0.1); office.add(bulb); }
// door (right side of the back wall), pivots open
const DOOR = new THREE.Group(); office.add(DOOR); DOOR.position.set(1.0, 0, -2.36);
frame4(DOOR, 1.1, 2.3, 0.09, 0.16, toon(0xe8e0cc)).position.set(0.55, 1.15, 0);
{ const dark = plane(1.1, 2.3, flat(0x0c0a14), DOOR); dark.position.set(0.55, 1.15, -0.05); }
const DPIV = new THREE.Group(); DOOR.add(DPIV); DPIV.position.set(1.1, 0, 0.0);
{ const d = box(1.06, 2.26, 0.06, 0x8a5a34, 1.02, DPIV); d.position.set(-0.53, 1.13, 0); const k = inked(new THREE.SphereGeometry(0.05, 12, 10), toon(0xe8c547), 1.1, DPIV); k.position.set(-0.95, 1.05, 0.06);
  const pl = labelPlane('PROF.', '#111118', 70, 300, 110, 0.34, 0.125, '#e8c547', '#07070c'); pl.position.set(-0.53, 1.7, 0.035); DPIV.add(pl); }
const hallL = new THREE.PointLight(0xffd0a0, 0, 6, 1.3); hallL.position.set(1.55, 1.6, -3.0); office.add(hallL);
// wall clock + shelf
const OCLK = new THREE.Group(); office.add(OCLK); OCLK.position.set(-0.2, 3.25, -2.37); { const f = inked(new THREE.CylinderGeometry(0.28, 0.28, 0.06, 32), toon(0xf4f0e6), 1.08, OCLK); f.rotation.x = Math.PI / 2; }
const OHAND = [0.2, 0.14].map((L, i) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(0.025, L), flat(0x111118)); m.geometry.translate(0, L / 2, 0); m.position.z = 0.04 + i * 0.002; OCLK.add(m); return m; });
{ const sh = new THREE.Group(); office.add(sh); sh.position.set(-3.15, 1.6, -0.6); sh.rotation.y = Math.PI / 2; for (let k = 0; k < 3; k++) { box(1.6, 0.04, 0.3, 0x5a3a22, 1.02, sh).position.set(0, k * 0.45, 0); for (let i = 0; i < 9; i++) if (rnd(i + k * 9) > 0.2) box(0.08, 0.26 + rnd(i) * 0.1, 0.22, [0xc8402e, 0x2e6ab0, 0xe8c547, 0x3f8a52][(i + k) % 4], 1.04, sh).position.set(-0.7 + i * 0.17, k * 0.45 + 0.16, 0); } }
// desk + terminal
const DESK = new THREE.Group(); office.add(DESK); DESK.position.set(-0.3, 0, 0.1);
box(1.7, 0.07, 0.85, 0x7a4a2a, 1.02, DESK).position.y = 0.74; for (const [x, z] of [[-0.78, -0.36], [0.78, -0.36], [-0.78, 0.36], [0.78, 0.36]]) box(0.06, 0.72, 0.06, 0x5a3420, 1.04, DESK).position.set(x, 0.36, z);
const TTY = mkTeletype(DESK); TTY.g.position.set(-0.5, 0.78, 0.05); TTY.g.rotation.y = 1.95;
const MUG = new THREE.Group(); DESK.add(MUG); MUG.position.set(0.55, 0.78, 0.3); inked(new THREE.CylinderGeometry(0.06, 0.055, 0.13, 16), toon(0xe8e0cc), 1.08, MUG).position.y = 0.065;
const LAMP = new THREE.Group(); DESK.add(LAMP); LAMP.position.set(0.75, 0.78, -0.25); { box(0.2, 0.03, 0.2, 0x1e3a3a, 1.05, LAMP); const a = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 0.5, 8), toon(0x1e3a3a)); a.position.y = 0.25; LAMP.add(a); const sh = inked(new THREE.ConeGeometry(0.16, 0.2, 20, 1, true), toon(0x2a6a5a, { side: THREE.DoubleSide }), 1.04, LAMP); sh.position.set(-0.06, 0.52, 0.04); sh.rotation.z = 0.5; }
const lampL = new THREE.PointLight(0xffc080, 0, 6, 1.2); lampL.position.set(0.3, 1.7, 0.6); office.add(lampL);
const SEC = LOOK.sec(); office.add(SEC.g);
const JW = LOOK.jw(); office.add(JW.g);
const OBUB = { leave: bub('WOULD YOU MIND\nLEAVING THE ROOM,\nPLEASE?', 76, 760, 330, 1.95), hm: bub('HM?', 110, 360, 200, 0.75), knew: bub('IT\'S JUST\nA TRICK', 92, 560, 290, 1.25, '#111118', LIME), dots: bub('...', 120, 360, 180, 0.7) };
for (const k in OBUB) office.add(OBUB[k]);
// typing hand insert (POV): sits right in front of the keyboard
const UHAND = mkHand(0x3b3f52, 0x4b5068); office.add(UHAND); UHAND.visible = false;

// ============================ CAMPUS (MIT-ish domed building, night, snow) ============================
const campus = mkSet('campus');
mkFloor(campus, 80, 80, 0xdfe6f2);
const DOME = new THREE.Group(); campus.add(DOME); DOME.position.set(0, 0, -16);
{ box(16, 0.8, 5, 0xd8d4c8, 1.01, DOME).position.set(0, 0.4, 0); box(16, 7, 3, 0xcfcabc, 1.01, DOME).position.set(0, 4.3, -1.2);
  for (let i = 0; i < 10; i++) { const c = inked(new THREE.CylinderGeometry(0.32, 0.36, 6.2, 18), toon(0xf0ece0), 1.03, DOME); c.position.set(-5.4 + i * 1.2, 3.9, 1.0); }
  const pd = box(14, 1.2, 1.2, 0xe6e2d6, 1.02, DOME); pd.position.set(0, 7.6, 0.6); const tri = new THREE.Shape(); tri.moveTo(-7, 0); tri.lineTo(7, 0); tri.lineTo(0, 2.0); const tg = inked(new THREE.ExtrudeGeometry(tri, { depth: 1.0, bevelEnabled: false }), toon(0xeeeadf), 1.02, DOME); tg.position.set(0, 8.2, 0.1);
  const drum = inked(new THREE.CylinderGeometry(3.4, 3.6, 2.4, 40), toon(0xd8d4c8), 1.02, DOME); drum.position.set(0, 9.6, -1.4); const dm = inked(new THREE.SphereGeometry(3.6, 40, 20, 0, Math.PI * 2, 0, Math.PI / 2), toon(0xc8ccd6), 1.02, DOME); dm.position.set(0, 10.8, -1.4);
  for (let i = 0; i < 9; i++) { const w = plane(0.5, 1.4, flat(rnd(i) > 0.35 ? 0xffd98a : 0x2a2a44), DOME); w.position.set(-4.8 + i * 1.2, 3.9, 0.31 - 0.0 + 0.0); w.position.z = 0.32 - 1.2 + 1.5 + 0.01; } }
const CTREES = Array.from({ length: 8 }, (_, i) => { const g = new THREE.Group(); campus.add(g); const s = i % 2 ? -1 : 1; g.position.set(s * (4.5 + rnd(i) * 3), 0, -3 - i * 1.6); inked(new THREE.CylinderGeometry(0.12, 0.16, 1.4, 8), toon(0x3a2a20), 1.05, g).position.y = 0.7; for (let k = 0; k < 3; k++) { const c = inked(new THREE.ConeGeometry(1.0 - k * 0.25, 1.2, 12), toon(0x1f4a3a), 1.04, g); c.position.y = 1.5 + k * 0.6; const sn = new THREE.Mesh(new THREE.ConeGeometry(0.75 - k * 0.22, 0.4, 12), toon(0xffffff)); sn.position.y = 1.85 + k * 0.6; g.add(sn); } return g; });
const CLAMPS = [-2.2, 2.2].flatMap(x => [-2, -7].map(z => { const g = new THREE.Group(); campus.add(g); g.position.set(x, 0, z); inked(new THREE.CylinderGeometry(0.05, 0.07, 2.6, 8), toon(0x15151a), 1.1, g).position.y = 1.3; const b = new THREE.Mesh(new THREE.SphereGeometry(0.17, 14, 10), flat(0xffe2a0)); b.position.y = 2.7; g.add(b); const gl = new THREE.Mesh(new THREE.SphereGeometry(0.5, 14, 10), new THREE.MeshBasicMaterial({ color: 0xffc070, ...ADD, opacity: 0.25 })); gl.position.y = 2.7; g.add(gl); return g; }));
const campL = new THREE.PointLight(0xffc880, 0, 30, 1.0); campL.position.set(0, 3, -4); campus.add(campL);
const SNOW = Array.from({ length: 160 }, (_, i) => { const m = new THREE.Mesh(new THREE.CircleGeometry(0.025 + rnd(i) * 0.02, 6), flat(0xffffff)); campus.add(m); return m; });
const WALKERS = [0, 1, 2].map(i => { const b = PERSON(i + 3); campus.add(b.g); return b; });
const CJW = LOOK.jw(); campus.add(CJW.g);

// ============================ LAB (1960s machine room) ============================
const lab = mkSet('lab');
mkFloor(lab, 14, 30, 0x2a3040); mkWall(lab, 14, 6, 0, 3, -6, 0, 0x1c2232);
{ const tiles = new THREE.Group(); lab.add(tiles); for (let i = -6; i <= 6; i++) { const l = plane(0.02, 30, flat(0x3a4256), tiles); l.rotation.x = -Math.PI / 2; l.position.set(i * 0.9, 0.012, 0); } }
const REELS = [];
const CABS = [];
for (const sx of [-1, 1]) for (let i = 0; i < 6; i++) { const g = new THREE.Group(); lab.add(g); g.position.set(sx * 1.85, 0, 1.5 - i * 1.25); g.rotation.y = -sx * Math.PI / 2; CABS.push(g);
  box(1.1, 2.1, 0.7, i % 2 ? 0x7a8aa8 : 0x6a7898, 1.02, g).position.y = 1.05; const pnl = plane(0.9, 0.7, flat(0x1c2030), g); pnl.position.set(0, 1.55, 0.36);
  if (i % 2 === 0) for (const y of [1.6, 0.95]) for (const x of [-0.24, 0.24]) { const r = new THREE.Group(); g.add(r); r.position.set(x, y, 0.37); const d = new THREE.Mesh(new THREE.CircleGeometry(0.19, 24), flat(0xd8dae6)); r.add(d); for (let k = 0; k < 3; k++) { const h = new THREE.Mesh(new THREE.CircleGeometry(0.045, 12), flat(0x2a2e3a)); h.position.set(Math.cos(k * 2.09) * 0.1, Math.sin(k * 2.09) * 0.1, 0.002); r.add(h); } REELS.push(r); }
  else { const L = []; for (let a = 0; a < 6; a++) for (let b = 0; b < 4; b++) { const m = new THREE.Mesh(new THREE.CircleGeometry(0.03, 10), flat(0xffb030)); m.position.set(-0.3 + a * 0.12, 1.4 + b * 0.1, 0.37); g.add(m); L.push(m); } g.leds = L; } }
const CONSOLE = new THREE.Group(); lab.add(CONSOLE); CONSOLE.position.set(0, 0, -4.2);
{ box(2.6, 0.95, 0.8, 0x8a98b4, 1.02, CONSOLE).position.y = 0.48; const t = box(2.6, 0.6, 0.12, 0x6a7898, 1.02, CONSOLE); t.position.set(0, 1.25, -0.34); t.rotation.x = -0.3; for (let i = 0; i < 16; i++) { const m = new THREE.Mesh(new THREE.CircleGeometry(0.035, 10), flat(i % 3 ? 0xff5a3a : 0xffe08a)); m.position.set(-1.0 + i * 0.13, 1.3, -0.26); m.rotation.x = -0.3; CONSOLE.add(m); } }
const LTTY = mkTeletype(lab); LTTY.g.position.set(0.95, 0.0, -1.9); LTTY.g.scale.setScalar(1); { const st = box(0.85, 0.8, 0.65, 0x5a6478, 1.02, lab); st.position.set(0.95, 0.4, -1.9); } LTTY.g.position.y = 0.8; LTTY.g.rotation.y = Math.PI - 0.4;
const LJW = LOOK.jw(); lab.add(LJW.g); const LSEC = LOOK.sec(); lab.add(LSEC.g);
const LMUG = new THREE.Group(); LSEC.arms[0].add(LMUG); LMUG.position.set(0, -0.6, 0.08); inked(new THREE.CylinderGeometry(0.06, 0.055, 0.13, 16), toon(0xe8e0cc), 1.08, LMUG);
const ELIZAL = labelPlane('ELIZA', LIME, 150, 600, 200, 1.6, 0.53, 'rgba(8,8,14,0.92)', LIME); lab.add(ELIZAL);
const CAL = new THREE.Group(); lab.add(CAL); CAL.position.set(-0.2, 2.9, -5.9); const CALT = canvasTex(400, 480); const CALM = texMat(CALT); box(1.25, 1.5, 0.05, 0x07070c, 1.0, CAL); plane(1.2, 1.44, CALM, CAL).position.z = 0.04; let calKey = '';
function drawCal(m) { if (calKey === m) return; calKey = m; const c = CALT.x; c.fillStyle = '#f4f0e6'; c.fillRect(0, 0, 400, 480); c.fillStyle = '#d8152c'; c.fillRect(0, 0, 400, 130); c.fillStyle = '#fff'; c.font = '700 84px Space Grotesk'; c.textAlign = 'center'; c.fillText(m, 200, 98); c.fillStyle = '#3a3a44'; for (let r = 0; r < 5; r++) for (let k = 0; k < 7; k++) c.fillRect(30 + k * 50, 170 + r * 58, 34, 34); CALT.t.needsUpdate = true; }
const labL = new THREE.PointLight(0xffc890, 0, 10, 1.2); labL.position.set(0.3, 2.4, -1.0); lab.add(labL);

// ============================ VOID (inside ELIZA) ============================
const voidS = mkSet('void');
const VSTARS = Array.from({ length: 90 }, (_, i) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(0.03, 0.4 + rnd(i) * 1.2), new THREE.MeshBasicMaterial({ color: [0x3de8ff, 0x8a58ff, 0xffffff][i % 3], ...ADD, opacity: 0.5 })); voidS.add(m); return m; });
const VFLOOR = new THREE.Mesh(new THREE.CircleGeometry(6, 60), new THREE.MeshBasicMaterial({ color: 0x1a1240, toneMapped: false })); VFLOOR.rotation.x = -Math.PI / 2; voidS.add(VFLOOR);
{ for (let i = 1; i < 6; i++) { const r = new THREE.Mesh(new THREE.RingGeometry(i - 0.015, i + 0.015, 64), new THREE.MeshBasicMaterial({ color: 0x3de8ff, ...ADD, opacity: 0.25 })); r.rotation.x = -Math.PI / 2; r.position.y = 0.01; voidS.add(r); } }
const MASK = new THREE.Group(); voidS.add(MASK); MASK.position.set(0, 2.55, 0);
const FACE = mkElizaFace(MASK, 0.8); { const bk = new THREE.Mesh(new THREE.CircleGeometry(0.84, 48), toon(0x3a3a46)); bk.rotation.y = Math.PI; bk.position.z = -0.03; MASK.add(bk); }
const STICK = inked(new THREE.CylinderGeometry(0.04, 0.04, 1.2, 10), toon(0x8a5a34), 1.1, voidS); STICK.position.set(0, 1.3, -0.15);
const MACH = new THREE.Group(); voidS.add(MACH); MACH.position.set(0, 0, -1.0);
{ box(1.1, 0.9, 0.8, 0x5a6478, 1.03, MACH).position.y = 0.45; const crank = new THREE.Group(); MACH.add(crank); MACH.crank = crank; crank.position.set(0.62, 0.55, 0); const a = box(0.05, 0.3, 0.05, 0x2a2a30, 1.1, crank); a.position.y = 0.15; const h = inked(new THREE.CylinderGeometry(0.04, 0.04, 0.16, 8), toon(0xc8402e), 1.1, crank); h.rotation.z = Math.PI / 2; h.position.set(0.08, 0.3, 0); }
const GEARS = [[-0.25, 0.55, 0.22, 0xe8c547], [0.15, 0.4, 0.16, 0xc8a040], [0.25, 0.7, 0.12, 0xe8c547]].map(([x, y, r, c]) => { const g = new THREE.Group(); MACH.add(g); g.position.set(x, y, -0.42); const m = inked(new THREE.CylinderGeometry(r, r, 0.05, 12), toon(c), 1.05, g); m.rotation.x = Math.PI / 2; for (let k = 0; k < 8; k++) { const tth = box(0.05, r * 0.5, 0.05, c, 1.05, g); const a = k * Math.PI / 4; tth.position.set(Math.cos(a) * r, Math.sin(a) * r, 0); tth.rotation.z = a - Math.PI / 2; } g.r = r; return g; });
const RULE = labelPlane('I AM ____\n↓\nHOW LONG HAVE\nYOU BEEN ____?', '#111118', 64, 600, 420, 1.3, 0.91, '#f6f0dc', '#07070c'); voidS.add(RULE); RULE.rotation.y = Math.PI;
const NOTH = labelPlane('UNDERSTANDS:\nNOTHING', '#ffffff', 84, 640, 260, 1.6, 0.65, '#d8152c', '#ffffff'); voidS.add(NOTH);
// word tiles
const tile = (w, col = '#111118', bg = '#f6f0dc') => { const n = w.length; const W = Math.max(0.5, 0.17 * n + 0.22); const m = labelPlane(w, col, 96, Math.round(W * 300), 170, W, 0.56, bg, '#07070c'); voidS.add(m); m.W = W; return m; };
const TW_IN = ['I', 'AM', 'SAD'].map(w => tile(w));
const TW_OUT = ['HOW', 'LONG', 'HAVE', 'YOU', 'BEEN', 'SAD', '?'].map(w => tile(w, w === 'SAD' ? '#111118' : '#1d4fb8'));
const SPOT = new THREE.Mesh(new THREE.ConeGeometry(0.75, 3.2, 32, 1, true), new THREE.MeshBasicMaterial({ color: 0xC6FF3D, ...ADD, opacity: 0.18, side: THREE.DoubleSide })); voidS.add(SPOT);
const CLAW = new THREE.Group(); voidS.add(CLAW); { inked(new THREE.CylinderGeometry(0.03, 0.03, 3, 8), toon(0x8a98b4), 1.1, CLAW).position.y = 1.5; box(0.4, 0.1, 0.12, 0x5a6478, 1.05, CLAW); for (const s of [-1, 1]) { const f = box(0.05, 0.3, 0.06, 0x5a6478, 1.08, CLAW); f.position.set(s * 0.2, -0.15, 0); f.rotation.z = s * 0.25; } }
const voidL = new THREE.PointLight(0x3de8ff, 0, 10, 1.2); voidL.position.set(0, 3, 2); voidS.add(voidL);

// ============================ CLINIC (psychiatrists' big idea) ============================
const clinic = mkSet('clinic');
mkFloor(clinic, 30, 30, 0xe8e4dc); mkWall(clinic, 30, 8, 0, 4, -3, 0, 0x3a7a8a);
const DOCS = [0, 1, 2].map(i => { const b = LOOK.doc(i); clinic.add(b.g); clipboard(b, i === 1 ? 0 : 1); return b; });
const CBOARD = new THREE.Group(); clinic.add(CBOARD); CBOARD.position.set(0, 3.45, -2.85);
{ box(2.5, 2.2, 0.08, 0x07070c, 1.0, CBOARD); const m = labelPlane('A COMPUTER COULD\nHANDLE\nSEVERAL HUNDRED\nPATIENTS\nAN HOUR', '#ffffff', 66, 700, 620, 2.42, 2.14, '#14303a', '#C6FF3D'); m.position.z = 0.06; CBOARD.add(m); }
const JOURNAL = labelPlane('MEDICAL JOURNAL\n· 1966 ·', '#111118', 60, 560, 220, 1.05, 0.41, '#f6f0dc', '#07070c'); clinic.add(JOURNAL);
const QUEUE = Array.from({ length: 14 }, (_, i) => { const b = PERSON(i); clinic.add(b.g); return b; });
const BOOTHS = Array.from({ length: 5 }, (_, i) => { const g = new THREE.Group(); clinic.add(g); g.position.set(-2.4 + i * 1.2, 0, -1.8); box(0.9, 0.75, 0.6, 0x8a6a4a, 1.03, g).position.y = 0.37; const t = mkTeletype(g); t.g.position.y = 0.75; t.g.scale.setScalar(0.85); t.sheet.visible = false; return g; });
const HEARTT = canvasTex(128, 128); heart(HEARTT.x, 64, 18, 96, '#ff4a7a'); HEARTT.t.needsUpdate = true;
const HEARTS = Array.from({ length: 14 }, () => plane(0.24, 0.24, new THREE.MeshBasicMaterial({ map: HEARTT.t, transparent: true, toneMapped: false, depthWrite: false }), clinic));
const CLK = new THREE.Group(); clinic.add(CLK); CLK.position.set(2.2, 3.9, -2.9); { const f = inked(new THREE.CylinderGeometry(0.42, 0.42, 0.06, 32), toon(0xf4f0e6), 1.06, CLK); f.rotation.x = Math.PI / 2; }
const CLKH = [0.3, 0.22].map((L, i) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(0.03, L), flat(0x111118)); m.geometry.translate(0, L / 2, 0); m.position.z = 0.05 + i * 0.002; CLK.add(m); return m; });

// ============================ STUDY (Weizenbaum horrified, writes it down) ============================
const study = mkSet('study');
mkFloor(study, 14, 14, 0x3a2a24); mkWall(study, 14, 7, 0, 3.5, -2.2, 0, 0x2a1c30);
const SDESK = new THREE.Group(); study.add(SDESK); box(1.6, 0.07, 0.8, 0x5a3420, 1.02, SDESK).position.y = 0.74; box(1.5, 0.7, 0.7, 0x4a2a18, 1.02, SDESK).position.y = 0.36;
const PAGES = Array.from({ length: 8 }, (_, i) => { const m = plane(0.3, 0.4, toon(0xf6f0dc), SDESK); m.rotation.x = -Math.PI / 2; m.position.set(-0.55 + rnd(i) * 1.1, 0.79 + i * 0.002, -0.2 + rnd(i * 3) * 0.4); m.rotation.z = rnd(i * 5) - 0.5; return m; });
const SJW = LOOK.jw(); study.add(SJW.g);
const QUOTE = new THREE.Group(); study.add(QUOTE); QUOTE.position.set(0, 3.35, -2.1);
{ box(2.3, 2.5, 0.06, 0x07070c, 1.0, QUOTE); const m = labelPlane('“POWERFUL\nDELUSIONAL\nTHINKING\nIN QUITE\nNORMAL PEOPLE”', '#ffffff', 74, 680, 740, 2.22, 2.42, '#1a0e24', '#ff3b50'); m.position.z = 0.05; QUOTE.add(m); }
const BOOK = new THREE.Group(); study.add(BOOK); { const c = box(0.36, 0.5, 0.06, 0xc8402e, 1.04, BOOK); const l = labelPlane('COMPUTER\nPOWER AND\nHUMAN\nREASON\n1976', '#ffffff', 48, 300, 420, 0.31, 0.43); l.position.z = 0.035; BOOK.add(l); }
const studyL = new THREE.PointLight(0xffb060, 0, 7, 1.2); studyL.position.set(0.6, 1.5, 0.9); study.add(studyL);
const NORMALS = Array.from({ length: 5 }, (_, i) => { const b = PERSON(i + 2); study.add(b.g); return b; });


// ============================ STAGE (warning the world; years pass) ============================
const stage = mkSet('stage');
mkFloor(stage, 30, 30, 0x1a1420); { const p = box(6, 0.4, 3, 0x5a2a30, 1.02, stage); p.position.set(0, 0.2, -1); }
mkWall(stage, 30, 10, 0, 5, -3, 0, 0x2a1030);
const CURT = Array.from({ length: 12 }, (_, i) => { const m = inked(new THREE.CylinderGeometry(0.28, 0.28, 7, 12), toon(0x8a1c2a), 1.02, stage); m.position.set(-3.3 + i * 0.6, 3.5, -2.8); return m; });
const LECT = new THREE.Group(); stage.add(LECT); LECT.position.set(0.55, 0.4, 0); { box(0.6, 1.05, 0.45, 0x6a4430, 1.03, LECT).position.y = 0.53; const t = box(0.7, 0.06, 0.5, 0x7a4a2a, 1.03, LECT); t.position.set(0, 1.08, 0.02); t.rotation.x = 0.25; const mic = inked(new THREE.CylinderGeometry(0.015, 0.015, 0.4, 6), toon(0x15151a), 1.1, LECT); mic.position.set(-0.15, 1.3, 0.1); mic.rotation.x = 0.4; }
const PJW = LOOK.jw(); stage.add(PJW.g); const PJWO = LOOK.jwOld(); stage.add(PJWO.g);
const AUD = Array.from({ length: 12 }, (_, i) => { const b = PERSON(i + 1); stage.add(b.g); return b; });
const WARN = labelPlane('WARNING:\nAI', '#ffffff', 120, 600, 360, 1.5, 0.9, '#d8152c', '#ffffff'); stage.add(WARN);
const YR = canvasTex(640, 300); const YRM = texMat(YR); const YEAR = new THREE.Group(); stage.add(YEAR); { box(1.95, 0.95, 0.06, 0x07070c, 1.0, YEAR); plane(1.9, 0.89, YRM, YEAR).position.z = 0.04; } let yrKey = '';
function drawYear(y) { if (yrKey === y) return; yrKey = y; const c = YR.x; c.fillStyle = '#0a0a0e'; c.fillRect(0, 0, 640, 300); c.strokeStyle = GOLD; c.lineWidth = 12; c.strokeRect(8, 8, 624, 284); c.fillStyle = GOLD; c.font = '700 190px Space Grotesk'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(y, 320, 160); YR.t.needsUpdate = true; }
const spotS = new THREE.SpotLight(0xfff0d0, 0, 20, 0.45, 0.4, 1); spotS.position.set(0.5, 7, 3); spotS.target.position.set(0.5, 1, 0); stage.add(spotS); stage.add(spotS.target);
const SBEAM = new THREE.Mesh(new THREE.ConeGeometry(1.4, 7, 32, 1, true), new THREE.MeshBasicMaterial({ color: 0xfff0d0, ...ADD, opacity: 0.08, side: THREE.DoubleSide })); SBEAM.position.set(0.5, 4, 1); SBEAM.rotation.x = 0.35; stage.add(SBEAM);

// ============================ TODAY (city crowd with phones + counter) ============================
const today = mkSet('today');
mkFloor(today, 60, 60, 0x2a2a3a);
const BLD = Array.from({ length: 14 }, (_, i) => { const h = 6 + rnd(i) * 10, w = 2.2 + rnd(i + 3) * 1.5; const g = new THREE.Group(); today.add(g); const s = i % 2 ? -1 : 1; g.position.set(s * (4.2 + rnd(i * 2) * 2), 0, -4 - Math.floor(i / 2) * 3.2); const T = canvasTex(128, 512); const c = T.x; c.fillStyle = ['#1c2350', '#2a1f55', '#14304e'][i % 3]; c.fillRect(0, 0, 128, 512); for (let y = 10; y < 500; y += 22) for (let x = 8; x < 120; x += 18) if (rnd(x * 7 + y * 13 + i * 31) > 0.45) { c.fillStyle = ['#ffd98a', '#8ae0ff', '#ffb0a0'][Math.floor(rnd(x + y + i) * 3)]; c.fillRect(x, y, 10, 12); } T.t.needsUpdate = true; const m = new THREE.Mesh(new THREE.BoxGeometry(w, h, w), new THREE.MeshBasicMaterial({ map: T.t, toneMapped: false })); m.position.y = h / 2; g.add(m); return g; });
const CROWD = Array.from({ length: 16 }, (_, i) => { const b = PERSON(i); today.add(b.g); b.ph = phoneIn(b, 1, 0x3de8ff); return b; });
const CHATB = Array.from({ length: 16 }, (_, i) => { const m = bub(['HI!', 'HELP ME', 'I FEEL...', 'THANKS!', 'WHY?', '♥'][i % 6], 90, 420, 200, 0.6, '#111118', ['#ffffff', '#c8f0ff', '#e6ffd0'][i % 3]); today.add(m); return m; });
const TBOARD = mkBoard(today, 2.4, 2.4 * 760 / 640); TBOARD.position.set(0, 4.6, -3.0);

// ============================ ARCHIVE (code found, runs again) ============================
const archive = mkSet('archive');
mkFloor(archive, 20, 30, 0x4a4a52); mkWall(archive, 20, 8, 0, 4, -4, 0, 0x2c3240);
const SHELVES = [];
for (const sx of [-1, 1]) for (let i = 0; i < 4; i++) { const g = new THREE.Group(); archive.add(g); g.position.set(sx * 1.9, 0, 1 - i * 1.7); g.rotation.y = -sx * Math.PI / 2; SHELVES.push(g); for (let k = 0; k < 5; k++) { box(1.5, 0.04, 0.5, 0x6a7080, 1.02, g).position.y = 0.05 + k * 0.6; if (k < 4) for (let j = 0; j < 3; j++) box(0.42, 0.34, 0.42, 0xc8a878, 1.03, g).position.set(-0.5 + j * 0.5, 0.25 + k * 0.6, 0); } for (const x of [-0.75, 0.75]) box(0.05, 2.5, 0.5, 0x5a6070, 1.02, g).position.set(x, 1.25, 0); }
const ABOX = new THREE.Group(); archive.add(ABOX); ABOX.position.set(0, 0.8, 0);
{ const t = box(1.2, 0.75, 0.8, 0x4a3a2a, 1.02, archive); t.position.set(0, 0.37, 0); box(0.62, 0.36, 0.44, 0xc8a878, 1.03, ABOX).position.y = 0.18; const l = labelPlane('WEIZENBAUM\nPAPERS', '#111118', 54, 400, 170, 0.5, 0.21, '#f6f0dc', '#07070c'); l.position.set(0, 0.2, 0.225); ABOX.add(l); }
const LID = new THREE.Group(); ABOX.add(LID); LID.position.set(0, 0.36, -0.22); box(0.65, 0.06, 0.47, 0xb89868, 1.03, LID).position.z = 0.22;
const PRINT = new THREE.Group(); ABOX.add(PRINT); const PRT = canvasTex(400, 600); { const c = PRT.x; c.fillStyle = '#f2ecd6'; c.fillRect(0, 0, 400, 600); c.fillStyle = '#2a2a33'; c.font = '500 26px "JetBrains Mono"'; const code = ['R* ELIZA', 'START', 'W\'R  KEYWORD', 'T\'O  READ', 'LIST.(INPUT)', 'TESTS', 'MATCH ...', 'W\'R  RANK', 'TXTPRT.', 'VECTOR', 'END']; code.forEach((s, i) => c.fillText(s, 26, 50 + i * 48)); PRT.t.needsUpdate = true;
  const m = plane(0.42, 0.62, new THREE.MeshToonMaterial({ map: PRT.t, gradientMap: ramp, side: THREE.DoubleSide }), PRINT); }
const GLOW = new THREE.Mesh(new THREE.CircleGeometry(0.6, 32), new THREE.MeshBasicMaterial({ color: 0xffe0a0, ...ADD, opacity: 0.5 })); ABOX.add(GLOW); GLOW.rotation.x = -Math.PI / 2; GLOW.position.y = 0.37;
const FOUND = labelPlane('FOUND · 2021', '#111118', 96, 640, 170, 1.4, 0.37, LIME, '#07070c'); archive.add(FOUND);
const LAPT = new THREE.Group(); archive.add(LAPT); { box(0.9, 0.04, 0.6, 0x9aa0ae, 1.02, LAPT).position.y = 0.02; const sc = new THREE.Group(); LAPT.add(sc); sc.position.set(0, 0.02, -0.29); sc.rotation.x = -0.25; box(0.9, 0.62, 0.03, 0x9aa0ae, 1.02, sc).position.y = 0.31; LAPT.scr = sc; }
const TERM = canvasTex(640, 440); const TERMM = texMat(TERM); { const m = plane(0.84, 0.56, TERMM, LAPT.scr); m.position.set(0, 0.31, 0.02); } let termKey = '';
function drawTerm(q) { const k = Math.floor(q * 40); if (termKey === k) return; termKey = k; const c = TERM.x; c.fillStyle = '#05140a'; c.fillRect(0, 0, 640, 440); c.font = '500 40px "JetBrains Mono"'; c.fillStyle = '#5aff7a';
  const L = ['> RUN ELIZA', 'EMULATED 1960s', 'COMPUTER... OK', '', 'TELL ME MORE.']; let n = Math.round(q * L.join('').length); L.forEach((s, i) => { const v = s.slice(0, Math.max(0, n)); n -= s.length; c.fillText(v, 30, 70 + i * 70); }); if (Math.floor(q * 20) % 2) c.fillRect(30, 400, 24, 8); TERM.t.needsUpdate = true; }
const RAGAIN = labelPlane('RUNNING AGAIN\n· 2024 ·', '#111118', 84, 640, 260, 1.5, 0.61, LIME, '#07070c'); archive.add(RAGAIN);
const archL = new THREE.PointLight(0xffd8a0, 0, 8, 1.2); archL.position.set(0, 2.2, 1); archive.add(archL);
const AHAND = [mkHand(0x2aa6a0), mkHand(0x2aa6a0)]; AHAND.forEach(h => archive.add(h));

// ============================ ROOM (you, today) ============================
const room = mkSet('room');
mkFloor(room, 12, 12, 0x2a2440); mkWall(room, 12, 6, 0, 3, -2, 0, 0x2a2a5a); mkWall(room, 12, 6, -2.6, 3, 0, Math.PI / 2, 0x24244e);
const BED = new THREE.Group(); room.add(BED); { box(2.2, 0.45, 1.4, 0x3a3a6a, 1.02, BED).position.y = 0.22; box(2.2, 0.15, 1.4, 0x8a8ad8, 1.02, BED).position.y = 0.5; box(0.6, 0.18, 0.9, 0xf4f0e6, 1.04, BED).position.set(-0.75, 0.66, 0); }
BED.position.set(0, 0, -0.9);
const FAIRY = Array.from({ length: 18 }, (_, i) => { const m = new THREE.Mesh(new THREE.SphereGeometry(0.045, 8, 6), flat(0xffc070)); m.position.set(-2.4 + i * 0.28, 3.2 + 0.18 * Math.sin(i * 0.9), -1.95); room.add(m); return m; });
const POST = [[-1.4, 2.2, 0xe2654a], [1.5, 2.4, 0x3f9a68]].map(([x, y, c]) => { const m = plane(0.7, 0.95, flat(c), room); m.position.set(x, y, -1.98); return m; });
const YOU = LOOK.you(); room.add(YOU.g); const YPH = phoneIn(YOU, 1, 0x3de8ff);
const RBUB = { ai: bub('WHAT\'S ON\nYOUR MIND?', 80, 620, 280, 1.35, '#ffffff', '#1d4fb8', '#ffffff'), yes: bub('YES', 120, 380, 200, 0.82, '#111118', LIME), no: bub('NO', 120, 380, 200, 0.82, '#ffffff', '#d8152c', '#ffffff') };
for (const k in RBUB) room.add(RBUB[k]);
const youL = new THREE.PointLight(0x7ae8ff, 0, 5, 1.3); room.add(youL);
const roomWarm = new THREE.PointLight(0xffb070, 0, 9, 1.3); roomWarm.position.set(-1.6, 2.6, 0.5); room.add(roomWarm);

scene.traverse(o => { const m = o.material; if (m && m.blending === THREE.AdditiveBlending && !SHAFTS.includes(o) && o.parent !== AIRG) m.color.multiplyScalar(0.35); }); // cones made for the old renderer are too strong in linear light
