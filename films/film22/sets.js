// =====================================================================
// film22 — "Half a second saved millions of computers from a hacker" (the XZ Utils backdoor, 2021–2024)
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
// a white theatre mask with dark eye holes (the fake accounts)
function mask(parent, col = 0xf2f0ea) { const g = new THREE.Group(); parent.add(g); const m = inked(new THREE.SphereGeometry(0.2, 22, 16, 0, Math.PI * 2, 0, Math.PI / 1.8), toon(col, { side: THREE.DoubleSide }), 1.05, g); m.rotation.x = Math.PI / 2; m.scale.set(0.9, 1, 1.25);
  for (const sx of [-1, 1]) { const e = new THREE.Mesh(new THREE.CircleGeometry(0.035, 16), flat(0x07070c)); e.scale.set(1.3, 0.7, 1); e.position.set(sx * 0.07, 0.04, 0.2); e.rotation.z = sx * 0.25; g.add(e); }
  const mo = new THREE.Mesh(new THREE.CircleGeometry(0.03, 16, 0, Math.PI), flat(0x07070c)); mo.position.set(0, -0.08, 0.205); mo.rotation.z = Math.PI; mo.scale.set(1.4, 0.6, 1); g.add(mo); return g; }
// an envelope (a patch / an email): white box with a red seal
function envelope(parent, col = 0xfbf8f0, seal = 0xff4a5a) { const g = new THREE.Group(); parent.add(g); box(0.2, 0.13, 0.012, col, 1.06, g); const f = new THREE.Mesh(new THREE.BufferGeometry().setFromPoints([new THREE.Vector3(-0.1, 0.065, 0.008), new THREE.Vector3(0.1, 0.065, 0.008), new THREE.Vector3(0, -0.005, 0.008)]), flat(0xd8d2c4, { side: THREE.DoubleSide })); g.add(f);
  const s = new THREE.Mesh(new THREE.CircleGeometry(0.018, 14), flat(seal)); s.position.set(0, 0.0, 0.009); g.add(s); return g; }
// a key ring with two small keys (the project's keys)
function keyRing(parent) { const g = new THREE.Group(); parent.add(g); inked(new THREE.TorusGeometry(0.035, 0.006, 8, 20), toon(0xc8ccd8), 1.15, g); const k1 = mkKey(g, 0.16, 0xffc83a); k1.position.set(0.01, -0.03, 0); k1.rotation.z = 0.3; const k2 = mkKey(g, 0.14, 0xc8ccd8); k2.position.set(-0.01, -0.03, 0.01); k2.rotation.z = -0.35; return g; }

// ---------- people (generic cartoon people, no likeness) ----------
const LOOK = {
  andres: () => bean(0x2f6a5a, { skin: 0xf0c8a8, hair: 0x3a2a1e, hairStyle: 'curly', outfit: 'sweater', accent: 0xf2f0ea, pants: 0x2f3b5c, shoe: 0x24222c, iris: 0x3a5a7a, id: 801, build: 1.0, tall: 1.0 }),
  lasse: () => bean(0x3d6b6b, { skin: 0xf2d0b4, hair: 0x7a5a3a, hairStyle: 'swoop', outfit: 'sweater', accent: 0xe8d8b0, pants: 0x4a4a54, shoe: 0x3a2a20, glasses: 0x3a2a1a, beard: true, iris: 0x4a6a8a, id: 803, build: 1.06, tall: 1.0 }),
  hood: () => faceless(bean(0x1c1c24, { hoodUp: 0x24242e, skin: 0x17171e, outfit: 'hoodie', accent: 0x1c1c24, pants: 0x15151a, shoe: 0x101014, id: 805, build: 1.0, tall: 1.03 }), 0xff3048),
  you: () => bean(0xe0562a, { skin: 0x8a5a3a, hair: 0x15121a, hairStyle: 'afro', outfit: 'hoodie', accent: 0xC6FF3D, pants: 0x2a2f3a, shoe: 0xf2f0ea, iris: 0x3a2a1a, id: 807, build: 0.96, tall: 0.98 }),
};
const ANDRES = LOOK.andres(), LASSE = LOOK.lasse(), HOOD = LOOK.hood(), YOU = LOOK.you();

// =====================================================================
// HOME: Andres at his desk at night (monitor on the left of him, so the camera sees his face from the right)
// =====================================================================
const home = mkSet('home');
mkFloor(home, 9, 9, 0x5a4a3e, 'board', 1.6); mkWall(home, 9, 3.2, 0, 1.6, -2.2, 0, 0x2c3a52); mkWall(home, 9, 3.2, -3.0, 1.6, 0, Math.PI / 2, 0x34445e); mkWall(home, 9, 3.2, 3.2, 1.6, 0, -Math.PI / 2, 0x34445e);
// big night window with a city outside
const HWIN = new THREE.Group(); home.add(HWIN); HWIN.position.set(0.9, 1.7, -2.18);
{ const T = canvasTex(512, 384), c = T.x; const g = c.createLinearGradient(0, 0, 0, 384); g.addColorStop(0, '#0a1030'); g.addColorStop(1, '#2a2050'); c.fillStyle = g; c.fillRect(0, 0, 512, 384);
  for (let i = 0; i < 22; i++) { const x = i * 24 + rnd(i) * 10, h = 120 + rnd(i + 3) * 200; c.fillStyle = '#151a30'; c.fillRect(x, 384 - h, 22, h); for (let j = 0; j < h / 14; j++) for (let k = 0; k < 2; k++) if (rnd(i * 7 + j * 3 + k) < 0.4) { c.fillStyle = rnd(i + j) < 0.8 ? '#ffd890' : '#bfe4ff'; c.fillRect(x + 4 + k * 9, 384 - h + 6 + j * 14, 5, 6); } }
  c.fillStyle = '#f4f0d8'; c.beginPath(); c.arc(420, 70, 26, 0, 7); c.fill(); T.t.needsUpdate = true;
  const m = new THREE.Mesh(new THREE.PlaneGeometry(2.4, 1.5), texMat(T)); m.material.color.setScalar(0.9); HWIN.add(m);
  for (const [w, h, x, y] of [[2.56, 0.08, 0, 0.79], [2.56, 0.08, 0, -0.79], [0.08, 1.66, -1.24, 0], [0.08, 1.66, 1.24, 0], [0.05, 1.5, 0, 0], [2.4, 0.05, 0, 0.1]]) box(w, h, 0.08, 0x1a1a22, 1.02, HWIN).position.set(x, y, 0.04); }
const HRAIN = mkSnow(home, 160, [-0.3, 0.95, -2.3, 2.1, 2.45, -2.25], 0.018, 0x9ab8ff);
// desk: monitor faces +z, Andres sits in front of it facing -z
const HDESK = new THREE.Group(); home.add(HDESK); HDESK.position.set(0, 0, -1.1);
box(1.9, 0.06, 0.8, 0x6a4a32, 1.03, HDESK).position.set(0, 0.74, 0); for (const [x, z] of [[-0.9, -0.35], [0.9, -0.35], [-0.9, 0.35], [0.9, 0.35]]) box(0.05, 0.74, 0.05, 0x3a2a20, 1.06, HDESK).position.set(x, 0.37, z);
const HMON = monitor(HDESK, 1.0, 0.56, 1280, 716); HMON.position.set(-0.5, 1.2, -0.15); HMON.rotation.y = 0.38;
const HMON2 = monitor(HDESK, 0.5, 0.32, 640, 400); HMON2.position.set(-1.0, 1.05, 0.15); HMON2.rotation.y = 0.75;
{ const kb = box(0.5, 0.025, 0.16, 0x2a2a32, 1.05, HDESK); kb.position.set(-0.1, 0.785, 0.15); for (let r = 0; r < 3; r++) for (let q = 0; q < 12; q++) box(0.032, 0.012, 0.03, 0x4a4a56, 1.08, HDESK).position.set(-0.1 + (q - 5.5) * 0.038, 0.802, 0.1 + r * 0.04); }
const HMUG = mug(HDESK, 0xd84a2a); HMUG.position.set(0.45, 0.77, 0.15);
const HLAMP = new THREE.Group(); HDESK.add(HLAMP); HLAMP.position.set(0.75, 0.77, -0.15); cyl(0.09, 0.1, 0.03, 0x2a2a30, HLAMP).position.y = 0.015; const hla = cyl(0.015, 0.015, 0.42, 0x2a2a30, HLAMP, 8); hla.position.set(-0.05, 0.22, 0); hla.rotation.z = 0.25;
const hsh = cyl(0.05, 0.11, 0.12, 0x2a2a30, HLAMP); hsh.position.set(-0.13, 0.42, 0.02); hsh.rotation.z = 0.7; const hbulb = lamp(0.035, 0xffd8a0, 2.6, HLAMP); hbulb.position.set(-0.17, 0.38, 0.02);
const HLAMPL = new THREE.PointLight(0xffc080, 0, 5, 1.4); HLAMPL.position.set(0.55, 1.15, -1.1); home.add(HLAMPL);
const HSCRL = new THREE.PointLight(0x7ab8ff, 0, 4, 1.3); HSCRL.position.set(-0.15, 1.2, -0.6); home.add(HSCRL);
mkChair(home, 0.0, -0.25, Math.PI, 0x2a3a4a);
// shelf + plant + poster for depth
{ const sh = new THREE.Group(); home.add(sh); sh.position.set(-2.95, 0, -1.2); sh.rotation.y = Math.PI / 2; box(1.2, 1.8, 0.35, 0x5a4232, 1.02, sh).position.y = 0.9; for (let r = 0; r < 4; r++) for (let k = 0; k < 6; k++) { const bk = box(0.08 + rnd(r * 9 + k) * 0.05, 0.28, 0.25, [0xc8452a, 0x2a6ad8, 0xe8c050, 0x2aa05a, 0xf2f0ea][(r + k) % 5], 1.04, sh); bk.position.set(-0.45 + k * 0.17, 0.3 + r * 0.42, 0.06); } }
{ const pl = new THREE.Group(); home.add(pl); pl.position.set(2.5, 0, -1.6); cyl(0.2, 0.16, 0.4, 0xc8a080, pl).position.y = 0.2; for (let i = 0; i < 7; i++) { const lf = ball(0.18, 0x3a8a4a, pl); lf.scale.set(0.5, 1.4, 0.3); lf.position.set(Math.sin(i * 0.9) * 0.15, 0.7 + rnd(i) * 0.2, Math.cos(i * 0.9) * 0.15); lf.rotation.set(Math.cos(i * 0.9) * 0.5, 0, -Math.sin(i * 0.9) * 0.5); } }
home.add(ANDRES.g);
const HMAIL = envelope(home, 0xfbf8f0, 0xff4a5a); HMAIL.visible = false;   // the warning email that flies off

// =====================================================================
// STACK: the internet as a tower of software blocks over a sea of server racks; the tiny xz brick holds up LOGIN
// =====================================================================
const stack = mkSet('stack');
mkFloor(stack, 140, 140, 0x0e1424, 'tile', 2.0);
const RACKS = []; for (let r = 0; r < 7; r++) for (let i = -9; i <= 9; i++) { if (r < 2 && Math.abs(i) < 3) continue; const g = mkRack(stack, 2.0 + (rnd(r * 31 + i) < 0.3 ? 0.4 : 0), (r * 19 + i + 40) % 4); g.position.set(i * 1.5 + (r % 2) * 0.4, 0, -6 - r * 3.4); RACKS.push(g); }
for (let r = 0; r < 4; r++) for (const s of [-1, 1]) for (let i = 0; i < 6; i++) { const g = mkRack(stack, 2.0, (r + i) % 4); g.position.set(s * (7 + r * 2.4), 0, 6 - i * 1.6); g.rotation.y = -s * Math.PI / 2; RACKS.push(g); }
const TOWER = new THREE.Group(); stack.add(TOWER); TOWER.position.set(0, 0, -1.2);
const BLK = [];   // [x, yBottom, w, h, d, colour, label]
[[0, 0, 4.6, 1.0, 2.4, 0x2a3a5a, 'LINUX'], [-1.3, 1.0, 1.8, 0.32, 2.0, 0x3a4a6a, ''], [0.2, 1.32, 3.6, 0.8, 1.9, 0x5a3a8a, 'LOGIN'], [-0.9, 2.12, 1.6, 1.1, 1.7, 0x2a7a6a, 'BANKS'], [0.95, 2.12, 1.9, 0.7, 1.7, 0x3a5aa8, 'CLOUD'],
 [1.3, 2.82, 0.7, 0.4, 1.2, 0x6a6a80, ''], [0.35, 3.22, 2.7, 0.85, 1.6, 0xb8572a, 'WEBSITES'], [-0.1, 4.07, 1.9, 0.75, 1.4, 0x2a8ac8, 'APPS'], [0.25, 4.82, 1.3, 0.6, 1.2, 0xc8a030, 'GAMES'], [-0.05, 5.42, 0.8, 0.5, 1.0, 0x8a3a6a, 'CHATS']].forEach(([x, y, w, h, d, c, lb], i) => {
  const g = new THREE.Group(); TOWER.add(g); g.position.set(x, y + h / 2, 0); box(w, h, d, c, 1.015, g); if (lb) { const L = paperMesh(g, Math.min(w * 0.8, 2.2), Math.min(h * 0.55, 0.45), 512, 112, (c2, W, H) => { c2.fillStyle = '#' + new THREE.Color(c).getHexString(); c2.fillRect(0, 0, W, H); TXN(c2, lb, W / 2, H / 2 + 4, fitS(c2, lb, 84, W * 0.92), '#f5f5f7'); }); L.position.z = d / 2 + 0.006; } BLK.push(g); });
// the tiny xz brick (bottom right), with a little door on its front face
const XZ = new THREE.Group(); TOWER.add(XZ); XZ.position.set(1.66, 1.0 + 0.16, 0.55); box(0.34, 0.32, 0.5, 0xffc83a, 1.03, XZ);
{ const L = paperMesh(XZ, 0.26, 0.13, 128, 64, (c, W, H) => { c.fillStyle = '#ffc83a'; c.fillRect(0, 0, W, H); TXN(c, 'xz', W / 2, H / 2 + 2, 56, '#14141a'); }); L.position.set(0, 0.07, 0.252); }
const XZIN = new THREE.Mesh(new THREE.PlaneGeometry(0.1, 0.12), glowMat(0xff2030, 2.4)); XZIN.position.set(0.0, -0.08, 0.2505); XZ.add(XZIN);
const XZDOOR = new THREE.Group(); XZ.add(XZDOOR); XZDOOR.position.set(-0.05, -0.08, 0.256); { const d = box(0.1, 0.12, 0.008, 0x8a5a1a, 1.08, XZDOOR); d.position.x = 0.05; const kn = ball(0.008, 0x2a2a30, XZDOOR); kn.position.set(0.085, 0, 0.008); }
const XZL = new THREE.PointLight(0xff2a3a, 0, 2.5, 1.5); XZL.position.set(1.66, 1.1, -0.2); TOWER.add(XZL);
const XZSPOT = shaft(stack, 1.0, 5.5, 0xffe2a8, 0.1); XZSPOT.position.set(1.66, 3.75, -0.65);
const XZRING = new THREE.Mesh(new THREE.RingGeometry(0.3, 0.36, 40), glowMat(0xffc83a, 1.8)); XZRING.rotation.x = -Math.PI / 2; XZRING.position.set(1.66, 1.01, -0.65); stack.add(XZRING);
// the giant golden key (hook + loop) and the hand reaching for it
const BIGKEY = mkKey(stack, 1.9, 0xffc83a, { glow: 0.95 }); BIGKEY.position.set(0.7, 3.5, 2.0);
const KEYL = new THREE.PointLight(0xffc060, 0, 9, 1.2); stack.add(KEYL);
const KEYHALO = new THREE.Mesh(new THREE.RingGeometry(0.9, 0.95, 64), glowMat(0xffc83a, 0.8)); stack.add(KEYHALO);
const STKL = new THREE.PointLight(0x6a8aff, 0, 30, 1.1); STKL.position.set(0, 7, 3); stack.add(STKL);
const REDWASH = new THREE.PointLight(0xff2030, 0, 30, 1.0); REDWASH.position.set(0, 3, -8); stack.add(REDWASH);
// the crane hook that pulls the bad brick out (ripout)
const CRANE = new THREE.Group(); stack.add(CRANE); { const cb = cyl(0.025, 0.025, 8, 0x8a909c, CRANE, 8); cb.position.y = 4; const hk = inked(new THREE.TorusGeometry(0.1, 0.03, 8, 20, Math.PI * 1.4), toon(0xffc83a), 1.1, CRANE); hk.rotation.z = Math.PI * 0.9; } CRANE.visible = false;
const PROP = new THREE.Group(); stack.add(PROP); box(0.34, 0.32, 0.5, 0x5aff7a, 1.03, PROP); PROP.visible = false;   // the clean replacement brick that slides in

// =====================================================================
// ATTIC: the volunteer's little room (2021) — desk faces the camera, doorway on the right
// =====================================================================
const attic = mkSet('attic');
mkFloor(attic, 7, 7, 0x8a6a4a, 'board', 1.4); mkWall(attic, 7, 2.6, 0, 1.3, -2.4, 0, 0x6a5a7a); mkWall(attic, 7, 2.6, -2.6, 1.3, 0, Math.PI / 2, 0x5e5070); mkWall(attic, 7, 2.6, 2.6, 1.3, 0, -Math.PI / 2, 0x5e5070, [0.2, 1.25, 2.1]);
{ const r1 = new THREE.Mesh(new THREE.PlaneGeometry(7, 2.6), toon(0x4a3e58, { side: THREE.DoubleSide, map: paintTex('wall').t })); r1.position.set(0, 3.0, -1.4); r1.rotation.x = 0.85; attic.add(r1); for (let i = 0; i < 4; i++) { const bm = box(0.14, 0.14, 2.7, 0x5a3e2a, 1.03, attic); bm.position.set(-2.2 + i * 1.45, 3.0, -1.4); bm.rotation.x = 0.85; } }
// round night window behind him (patches fly in here)
const AWIN = new THREE.Group(); attic.add(AWIN); AWIN.position.set(-1.25, 1.55, -2.38);
{ const T = canvasTex(256, 256), c = T.x; c.fillStyle = '#0c1438'; c.fillRect(0, 0, 256, 256); for (let i = 0; i < 40; i++) { c.fillStyle = '#ffffff'; c.globalAlpha = 0.3 + rnd(i) * 0.7; c.fillRect(rnd(i + 1) * 256, rnd(i + 2) * 256, 2, 2); } c.globalAlpha = 1; c.fillStyle = '#f4f0d8'; c.beginPath(); c.arc(170, 80, 24, 0, 7); c.fill(); T.t.needsUpdate = true;
  const m = new THREE.Mesh(new THREE.CircleGeometry(0.45, 40), texMat(T)); AWIN.add(m); const fr = inked(new THREE.TorusGeometry(0.47, 0.04, 10, 40), toon(0x3a2a20), 1.06, AWIN); box(0.9, 0.035, 0.03, 0x3a2a20, 1.05, AWIN); box(0.035, 0.9, 0.03, 0x3a2a20, 1.05, AWIN); }
const ADESK = new THREE.Group(); attic.add(ADESK); ADESK.position.set(0, 0, -0.9);
box(1.5, 0.06, 0.75, 0x7a4a2a, 1.03, ADESK).position.y = 0.74; for (const [x, z] of [[-0.7, -0.32], [0.7, -0.32], [-0.7, 0.32], [0.7, 0.32]]) box(0.05, 0.74, 0.05, 0x4a2a1a, 1.06, ADESK).position.set(x, 0.37, z);
const ALAP = laptop(ADESK); ALAP.position.set(0.0, 0.77, 0.0); ALAP.rotation.y = Math.PI;  // screen faces him (-z)
const AMUG = mug(ADESK, 0x3a6ad8); AMUG.position.set(0.5, 0.77, 0.1);
const ALAMP = new THREE.Group(); ADESK.add(ALAMP); ALAMP.position.set(-0.55, 0.77, -0.1); cyl(0.08, 0.09, 0.03, 0x2a5a3a, ALAMP).position.y = 0.015; cyl(0.012, 0.012, 0.36, 0x2a5a3a, ALAMP, 8).position.y = 0.2; const ash = cyl(0.06, 0.14, 0.13, 0x2a8a5a, ALAMP); ash.position.y = 0.42; lamp(0.04, 0xffe0a0, 2.6, ALAMP).position.y = 0.37;
const ALAMPL = new THREE.PointLight(0xffc888, 0, 5, 1.3); ALAMPL.position.set(-0.55, 1.2, -0.9); attic.add(ALAMPL);
const APILE = []; for (let i = 0; i < 14; i++) { const e = envelope(ADESK); e.position.set(0.48 + (rnd(i) - 0.5) * 0.06, 0.775 + i * 0.014, -0.2 + (rnd(i + 3) - 0.5) * 0.05); e.rotation.set(-Math.PI / 2, 0, (rnd(i + 7) - 0.5) * 0.6); e.visible = false; APILE.push(e); }
const AFLY = []; for (let i = 0; i < 6; i++) { const e = envelope(attic); e.visible = false; AFLY.push(e); }
mkChair(attic, 0, -1.5, 0, 0x5a3a2a);
{ const bs = new THREE.Group(); attic.add(bs); bs.position.set(1.7, 0, -2.15); box(1.1, 1.5, 0.35, 0x5a3e2a, 1.02, bs).position.y = 0.75; for (let r = 0; r < 3; r++) for (let k = 0; k < 6; k++) box(0.08 + rnd(r * 5 + k) * 0.06, 0.3, 0.26, [0x8a2a2a, 0x2a5a8a, 0xc8a050, 0x3a7a4a][(r + k) % 4], 1.04, bs).position.set(-0.42 + k * 0.16, 0.28 + r * 0.46, 0.05); }
const ACAT = new THREE.Group(); attic.add(ACAT); ACAT.position.set(-1.6, 0, -1.6); { const bd = ball(0.18, 0xe8a050, ACAT); bd.scale.set(1.3, 0.8, 0.9); bd.position.y = 0.14; const hd = ball(0.1, 0xe8a050, ACAT); hd.position.set(0.2, 0.22, 0); for (const s of [-1, 1]) { const ear = inked(new THREE.ConeGeometry(0.035, 0.07, 8), toon(0xe8a050), 1.1, hd); ear.position.set(0.0, 0.09, s * 0.05); } }
attic.add(LASSE.g);
// red pushy message cards (the other accounts)
const PUSHC = []; ['"Patches spend years here."', '"No closer to being merged."', '"Progress will not happen"', '"You need a new maintainer"', '"Not a surprise."'].forEach((s, i) => { const m = boardMesh(attic, 0.9, 0.24, 640, 170, (c, W, H) => { pill(c, 8, 8, W - 16, H - 16, 'rgba(40,6,12,0.95)', REDC, 8); TXN(c, s, W / 2, H / 2 + 4, fitS(c, s, 52, W - 60), '#ffd8dc'); }); m.visible = false; m.material.depthTest = false; m.renderOrder = 20; PUSHC.push(m); });
const AKEYS = keyRing(attic); AKEYS.visible = false;

// =====================================================================
// LAIR: the faceless identity, three screens, a wall of masks with account names
// =====================================================================
const lair = mkSet('lair');
mkFloor(lair, 8, 8, 0x1a1622, 'tile', 0.8); mkWall(lair, 8, 3.2, 0, 1.6, -2.2, 0, 0x231c30); mkWall(lair, 8, 3.2, -2.8, 1.6, 0, Math.PI / 2, 0x1e182a); mkWall(lair, 8, 3.2, 2.8, 1.6, 0, -Math.PI / 2, 0x1e182a);
const LDESK = new THREE.Group(); lair.add(LDESK); LDESK.position.set(0.4, 0, -0.5);
box(1.8, 0.06, 0.7, 0x2a2a34, 1.03, LDESK).position.y = 0.74; for (const [x, z] of [[-0.85, -0.3], [0.85, -0.3], [-0.85, 0.3], [0.85, 0.3]]) box(0.05, 0.74, 0.05, 0x15151a, 1.06, LDESK).position.set(x, 0.37, z);
const LMONS = [-0.62, 0, 0.62].map((x, i) => { const m = monitor(LDESK, 0.55, 0.34, 700, 432); m.position.set(x, 1.12, -0.18); m.rotation.y = -x * 0.45; return m; });
const LSCRL = new THREE.PointLight(0xff3048, 0, 5, 1.3); LSCRL.position.set(0.4, 1.3, 0.2); lair.add(LSCRL);
mkChair(LDESK, 0, 0.5, Math.PI, 0x15151a);
const MASKS = []; const MASKN = ['JIA TAN', 'JIGAR KUMAR', 'DENNIS ENS', 'KRYGORIN4545', 'MISOEATER91'];
MASKN.forEach((n, i) => { const g = new THREE.Group(); lair.add(g); const x = -1.9 + i * 0.95, y = 2.15 + (i % 2) * 0.25; g.position.set(x, y, -2.12); const m = mask(g, i === 0 ? 0xfff0e8 : 0xe8e8f0); m.position.z = 0.02;
  const tg = boardMesh(g, 0.8, 0.16, 512, 102, (c, W, H) => { pill(c, 6, 6, W - 12, H - 12, 'rgba(10,8,16,0.95)', i === 0 ? LIME : REDC, 6); TXN(c, '@' + n.toLowerCase().replace(/ /g, ''), W / 2, H / 2 + 3, fitS(c, '@' + n, 56, W - 40), '#f5f5f7'); }); tg.position.set(0, -0.36, 0.03);
  const sp = new THREE.SpotLight(0xff4060, 0, 3, 0.5, 0.6, 1.2); sp.position.set(x, y + 0.9, -1.4); sp.target.position.set(x, y, -2.12); lair.add(sp); lair.add(sp.target); g.sp = sp; g.mk = m; g.tag = tg; MASKS.push(g); });
lair.add(HOOD.g);
const LKEYS = keyRing(lair); LKEYS.visible = false;
const PILE = new THREE.Group(); lair.add(PILE); { const p = ball(0.3, 0x1c1c24, PILE); p.scale.set(1.3, 0.25, 1.0); p.position.y = 0.06; const h2 = ball(0.15, 0x24242e, PILE); h2.scale.set(1.2, 0.4, 1); h2.position.set(0.18, 0.1, 0.08); } PILE.visible = false;
const VSH = mkShards(lair, 40, [0x1c1c24, 0x2a1830, 0xff3048], 0.07, { up: 2.6, out: 1.4, y0: 1.2, floor: 0 }); VSH.position.set(0.4, 0, 0.0);

// =====================================================================
// VAULT: inside the code — shelves of TEST crates, the secret round door; DIG: a shaft of falling code (x = 40)
// =====================================================================
const vault = mkSet('vault');
mkFloor(vault, 40, 40, 0x1a1e28, 'tile', 1.0);
const CRATES = []; const SHELVES = [];
for (let r = 0; r < 6; r++) for (const s of [-1, 1]) { const g = new THREE.Group(); vault.add(g); g.position.set(s * 1.4, 0, 1.0 - r * 2.6); g.rotation.y = -s * Math.PI / 2; SHELVES.push(g);
  for (const y of [0.05, 0.75, 1.45, 2.15]) box(2.2, 0.05, 0.7, 0x4a5060, 1.03, g).position.set(0, y, 0); for (const x of [-1.08, 1.08]) for (const z of [-0.32, 0.32]) box(0.05, 2.6, 0.05, 0x3a4050, 1.06, g).position.set(x, 1.3, z);
  for (const y of [0.08, 0.78, 1.48]) for (let k = 0; k < 4; k++) { if (r === 1 && s === -1 && k === 1 && y === 0.78) continue; if (rnd(r * 17 + k + y * 9 + s) < 0.15) continue; const c = new THREE.Group(); g.add(c); c.position.set(-0.8 + k * 0.53, y + 0.2, 0.0); box(0.46, 0.38, 0.5, [0x7a8090, 0x8a8f9c, 0x6a7080][(k + r) % 3], 1.03, c);
    const L = paperMesh(c, 0.34, 0.12, 256, 90, (c2, W, H) => { c2.fillStyle = '#e8e4d8'; c2.fillRect(0, 0, W, H); MONO(c2, 'TEST ' + (100 + r * 37 + k * 11), W / 2, H / 2 + 2, 40, '#2a2a34', 'center'); }); L.position.set(0, 0.06, 0.252); CRATES.push(c); } }
const VSTRIPS = []; for (let r = 0; r < 6; r++) { const m = strip(2.2, vault, 1.2, 0xd8e8ff); m.position.set(0, 3.2, 1.0 - r * 2.6); VSTRIPS.push(m); }
// the bad crate (looks like the others, glows red inside)
const BADC = new THREE.Group(); vault.add(BADC); box(0.46, 0.38, 0.5, 0x7a8090, 1.03, BADC); { const L = paperMesh(BADC, 0.34, 0.12, 256, 90, (c2, W, H) => { c2.fillStyle = '#e8e4d8'; c2.fillRect(0, 0, W, H); MONO(c2, 'TEST 5.6', W / 2, H / 2 + 2, 40, '#2a2a34', 'center'); }); L.position.set(0, 0.06, 0.252); }
const BADGLOW = new THREE.Mesh(new THREE.PlaneGeometry(0.44, 0.03), glowMat(0xff2030, 2.6)); BADGLOW.position.set(0, 0.2, 0.252); BADC.add(BADGLOW); const BADL = new THREE.PointLight(0xff2a3a, 0, 2.2, 1.5); BADC.add(BADL); BADL.position.set(0, 0.3, 0.4);
// the secret round door at the end of the aisle
const VDOOR = new THREE.Group(); vault.add(VDOOR); VDOOR.position.set(0, 1.6, -15.2);
mkWall(vault, 10, 5, 0, 2.5, -15.6, 0, 0x262a36);
{ const ring = cyl(1.5, 1.5, 0.3, 0x5a6070, VDOOR, 48); ring.rotation.x = Math.PI / 2; const face = cyl(1.3, 1.3, 0.36, 0x8a909c, VDOOR, 48); face.rotation.x = Math.PI / 2; for (let i = 0; i < 8; i++) { const b = ball(0.07, 0x5a6070, VDOOR); b.position.set(Math.cos(i * Math.PI / 4) * 1.4, Math.sin(i * Math.PI / 4) * 1.4, 0.18); }
  const wh = new THREE.Group(); VDOOR.add(wh); wh.position.z = 0.2; VDOOR.wheel = wh; const hub = cyl(0.18, 0.18, 0.1, 0x3a3f4e, wh, 24); hub.rotation.x = Math.PI / 2; for (let i = 0; i < 3; i++) { const sp = box(1.3, 0.07, 0.07, 0x3a3f4e, 1.06, wh); sp.rotation.z = i * Math.PI / 3; } }
const KEYHOLE = new THREE.Group(); VDOOR.add(KEYHOLE); KEYHOLE.position.set(0, -0.75, 0.2); { const c = new THREE.Mesh(new THREE.CircleGeometry(0.07, 24), glowMat(0xffc83a, 2.4)); KEYHOLE.add(c); const s = new THREE.Mesh(new THREE.PlaneGeometry(0.06, 0.16), glowMat(0xffc83a, 2.4)); s.position.y = -0.09; KEYHOLE.add(s); }
const VDL = new THREE.PointLight(0xffc060, 0, 6, 1.3); VDL.position.set(0, 1.0, -13.8); vault.add(VDL);
const VKEY = mkKey(vault, 0.38, 0xffc83a, { glow: 1.6 }); VKEY.visible = false;
const VREDL = new THREE.PointLight(0xff2030, 0, 12, 1.2); VREDL.position.set(0, 2.5, -4); vault.add(VREDL);
const DIGX = 40; const RAIN = mkCodeRain(vault, 1400, [DIGX - 2.2, -30, -2.2, DIGX + 2.2, 4, 2.2], 0x5aff7a, 0.2);
const RAINR = mkCodeRain(vault, 200, [DIGX - 1.6, -30, -1.6, DIGX + 1.6, 4, 1.6], 0xff3048, 0.22);
const DIGBRICK = new THREE.Group(); vault.add(DIGBRICK); DIGBRICK.position.set(DIGX, -26, 0); box(1.0, 0.9, 1.4, 0xffc83a, 1.03, DIGBRICK); { const L = paperMesh(DIGBRICK, 0.8, 0.4, 256, 128, (c, W, H) => { c.fillStyle = '#ffc83a'; c.fillRect(0, 0, W, H); TXN(c, 'xz', W / 2, H / 2 + 4, 110, '#14141a'); }); L.position.set(0, 0.0, 0.705); L.rotation.y = 0; }
const DIGL = new THREE.PointLight(0xffc060, 0, 10, 1.2); DIGL.position.set(DIGX, -23, 1.5); vault.add(DIGL);

// =====================================================================
// ROOM: today — a teen's bedroom, a laptop with the login timer
// =====================================================================
const room = mkSet('room');
mkFloor(room, 7, 7, 0x4a3a5a, 'board', 1.4); mkWall(room, 7, 3, 0, 1.5, -2.0, 0, 0x2a2a5a); mkWall(room, 7, 3, -2.6, 1.5, 0, Math.PI / 2, 0x26265a); mkWall(room, 7, 3, 2.6, 1.5, 0, -Math.PI / 2, 0x26265a);
const RLED = new THREE.Mesh(new THREE.BoxGeometry(5.2, 0.03, 0.03), glowMat(0xb07aff, 2.4)); RLED.position.set(0, 2.9, -1.95); room.add(RLED);
const RLEDL = new THREE.PointLight(0xb07aff, 0, 6, 1.2); RLEDL.position.set(0, 2.6, -1.4); room.add(RLEDL);
const RDESK = new THREE.Group(); room.add(RDESK); RDESK.position.set(0.3, 0, -1.45); box(1.5, 0.06, 0.65, 0xf2f0ea, 1.03, RDESK).position.y = 0.74; for (const [x, z] of [[-0.7, -0.28], [0.7, -0.28], [-0.7, 0.28], [0.7, 0.28]]) box(0.05, 0.74, 0.05, 0xc8c8d0, 1.06, RDESK).position.set(x, 0.37, z);
const RLAP = laptop(RDESK, 640, 400, 0x3a3a44); RLAP.position.set(-0.1, 0.77, 0.0);
const RMUG = mug(RDESK, 0xC6FF3D); RMUG.position.set(0.5, 0.77, 0.05);
mkChair(room, 0.2, -0.6, Math.PI, 0x2a2a34);
{ const bed = new THREE.Group(); room.add(bed); bed.position.set(-1.7, 0, -0.6); box(1.3, 0.45, 2.1, 0x3a3a6a, 1.02, bed).position.y = 0.225; box(1.25, 0.15, 1.6, 0xd86a8a, 1.03, bed).position.set(0, 0.5, 0.2); box(0.7, 0.16, 0.4, 0xf2f0ea, 1.05, bed).position.set(0, 0.55, -0.75); }
{ const pst = paperMesh(room, 0.7, 0.95, 280, 380, (c, W, H) => { const g = c.createLinearGradient(0, 0, 0, H); g.addColorStop(0, '#3a1a6a'); g.addColorStop(1, '#d84a6a'); c.fillStyle = g; c.fillRect(0, 0, W, H); c.fillStyle = '#ffd24a'; c.beginPath(); c.arc(W / 2, H * 0.42, 70, 0, 7); c.fill(); TXN(c, 'GAME ON', W / 2, H * 0.82, 56, '#ffffff'); }); pst.position.set(-0.9, 1.75, -1.98); }
{ const pst = paperMesh(room, 0.6, 0.8, 240, 320, (c, W, H) => { c.fillStyle = '#0a2a3a'; c.fillRect(0, 0, W, H); for (let i = 0; i < 6; i++) { c.fillStyle = ['#3de8ff', '#C6FF3D', '#ff4a7a'][i % 3]; c.fillRect(30 + i * 30, H - 60 - i * 30, 20, 40 + i * 30); } TXN(c, 'LEVEL UP', W / 2, 50, 40, '#ffffff'); }); pst.position.set(1.35, 1.7, -1.98); }
room.add(YOU.g);
const BYES = labelPlane('YES', '#07070c', 120, 360, 170, 0.5, 0.236, '#C6FF3D', '#07070c'); room.add(BYES); BYES.visible = false;
const BNO = labelPlane('NO', '#ffffff', 120, 360, 170, 0.5, 0.236, '#ff3b50', '#07070c'); room.add(BNO); BNO.visible = false;

// =====================================================================
// HUD cards (pinned to the camera with camCard)
// =====================================================================
const HUD = boardMesh(scene, 1, 0.5, 1000, 500, () => {}); HUD.visible = false; HUD.material.depthTest = false; HUD.renderOrder = 30;
const HUD2 = boardMesh(scene, 1, 0.5, 1000, 500, () => {}); HUD2.visible = false; HUD2.material.depthTest = false; HUD2.renderOrder = 31;
const SCR = boardMesh(scene, 1, 0.56, 1280, 716, () => {}); SCR.visible = false; SCR.material.depthTest = false; SCR.renderOrder = 29;
const STAMP = boardMesh(scene, 1, 0.3, 1000, 300, () => {}); STAMP.visible = false; STAMP.material.depthTest = false; STAMP.renderOrder = 40;
