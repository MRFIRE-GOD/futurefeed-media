// =====================================================================
// film17 — "This computer virus destroyed 1,000 machines in a secret bunker" (Stuxnet, 2009–2010)
// =====================================================================
const LIME = '#C6FF3D', REDC = '#ff3b50', GRN = '#5aff7a', AMB = '#ffb02e', CYAN = '#3de8ff';
const ADD = { transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false };
const glowMat = (c, k = 2.2) => { const m = new THREE.MeshBasicMaterial({ color: c, toneMapped: false }); m.color.multiplyScalar(k); return m; };
function stampTex(text, col, w = 900, h = 300) { const T = canvasTex(w, h), c = T.x; c.save(); c.translate(w / 2, h / 2); c.rotate(-0.08); c.strokeStyle = col; c.lineWidth = 22; rr(c, -w / 2 + 24, -h / 2 + 24, w - 48, h - 48, 30); c.stroke();
  let fs = h * 0.5; c.font = `700 ${fs}px Space Grotesk, sans-serif`; c.textAlign = 'center'; c.textBaseline = 'middle'; while (c.measureText(text).width > w - 110) { fs -= 6; c.font = `700 ${fs}px Space Grotesk, sans-serif`; } c.fillStyle = col; c.fillText(text, 0, 8); c.restore();
  c.globalCompositeOperation = 'destination-out'; for (let i = 0; i < 260; i++) { c.globalAlpha = 0.5 * rnd(i); c.fillRect(rnd(i + 3) * w, rnd(i + 7) * h, 3 + rnd(i) * 9, 2 + rnd(i + 1) * 5); } c.globalAlpha = 1; c.globalCompositeOperation = 'source-over'; T.t.needsUpdate = true; return T; }
const stamp = (text, col, W = 1.6) => { const T = stampTex(text, col); const m = new THREE.Mesh(new THREE.PlaneGeometry(W, W / 3), new THREE.MeshBasicMaterial({ map: T.t, transparent: true, toneMapped: false, depthWrite: false })); m.renderOrder = 5; return m; };
function boardMesh(parent, w, h, W, H, draw) { const T = canvasTex(W, H); draw(T.x, W, H); T.t.needsUpdate = true; const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: T.t, toneMapped: false, transparent: true })); parent.add(m); m.T = T; m.k = ''; m.redraw = (key, fn) => { if (m.k === key) return; m.k = key; T.x.clearRect(0, 0, W, H); fn(T.x, W, H); T.t.needsUpdate = true; }; return m; }
const card = (txt, fg, bg, bd, size, w, h, W) => labelPlane(txt, fg, size, w, h, W, W * h / w, bg, bd);
const pill = (c, x, y, w, h, fill, stroke) => { rr(c, x, y, w, h, Math.min(h / 2, 40)); if (fill) { c.fillStyle = fill; c.fill(); } if (stroke) { c.strokeStyle = stroke; c.lineWidth = 10; c.stroke(); } };
const TXT = (c, s, x, y, size, col, al = 'center', font = 'Space Grotesk', wt = 700) => { c.font = `${wt} ${size}px ${font}, sans-serif`; c.textAlign = al; c.textBaseline = 'middle'; c.lineWidth = Math.max(6, size * 0.12); c.strokeStyle = '#07070c'; c.strokeText(s, x, y); c.fillStyle = col; c.fillText(s, x, y); };

// ---------- the people (generic cartoon people, no likeness) ----------
const LOOK = {
  tech: i => bean([0xf2f2ee, 0xe8ecf2, 0xf0ece4][i % 3], { outfit: 'coat', accent: [0x3a6a9a, 0x2f7a5a, 0x8a4a3a][i % 3], skin: [0xd8a880, 0xc89a70, 0xf0c8a8][i % 3], hair: [0x15121a, 0x2a1a14, 0x3a2a1e][i % 3], hairStyle: ['short', 'curly', 'bun'][i % 3], beard: i % 3 === 0, headphones: 0xffc83d, pants: 0x3a3a44, id: 170 + i, lash: i % 3 === 2 }),
  op: () => bean(0x4a6a9a, { skin: 0xc89a70, hair: 0x1a1414, hairStyle: 'short', outfit: 'shirt', accent: 0xffffff, pants: 0x2a2f3a, shoe: 0x24222c, beard: true, iris: 0x3a2a1a, id: 181, build: 1.08, tall: 1.0 }),
  con: () => bean(0x2f8a6a, { skin: 0xd0a078, hair: 0x2a1a14, hairStyle: 'curly', outfit: 'tee', accent: 0xffffff, pants: 0x4a4f5e, shoe: 0xf2f0ea, id: 184, build: 1.0, tall: 1.02 }),
  ana: () => bean(0x5a5ad8, { skin: 0xf2d4bc, hair: 0xc8a060, hairStyle: 'swoop', outfit: 'hoodie', accent: 0xffc83d, pants: 0x24304a, shoe: 0xf2f0ea, glasses: true, iris: 0x2f6a8a, id: 186, build: 0.95, tall: 1.0 }),
  guard: () => bean(0x6a7448, { skin: 0xc89a70, hair: 0x15121a, outfit: 'shirt', accent: 0x3a3a2a, pants: 0x4a4a34, shoe: 0x24222c, cap: 0x4a5434, beard: true, id: 188, build: 1.1 }),
  you: () => bean(0xff7a3a, { skin: 0x8a5a3a, hair: 0x15121a, hairStyle: 'afro', outfit: 'hoodie', accent: 0xC6FF3D, pants: 0x24304a, shoe: 0xf2f0ea, headphones: true, iris: 0x3a2a1a, id: 190, build: 0.96, tall: 0.98 }),
};

// ---------- the worm: "the sleeper" (an original villain: black beetle-bot, one camera eye, glowing code on its back) ----------
function mkWorm(scale = 1) { const g = new THREE.Group(), body = new THREE.Group(); g.add(body); body.scale.setScalar(scale); const BK = toon(0x1d2030), BK2 = toon(0x2c3248);
  const sh = inked(new THREE.SphereGeometry(0.3, 28, 18), BK, 1.06, body); sh.scale.set(0.95, 0.62, 1.35); sh.position.y = 0.34;
  const hd = new THREE.Group(); hd.position.set(0, 0.38, 0.38); body.add(hd); inked(new THREE.SphereGeometry(0.18, 24, 16), BK2, 1.07, hd).scale.set(1.15, 0.95, 0.9);
  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.1, 0.025, 10, 28), toon(0x8a90a8)); ring.position.set(0, 0.02, 0.15); hd.add(ring);
  const irisM = glowMat(0xffb02e, 2.4), iris = new THREE.Mesh(new THREE.CircleGeometry(0.085, 28), irisM); iris.position.set(0, 0.02, 0.152); hd.add(iris);
  const pup = new THREE.Mesh(new THREE.CircleGeometry(0.035, 20), flat(0x07070c)); pup.position.set(0, 0.02, 0.155); hd.add(pup); const gl = new THREE.Mesh(new THREE.CircleGeometry(0.014, 10), flat(0xffffff)); gl.position.set(0.03, 0.055, 0.157); hd.add(gl);
  const lidT = new THREE.Mesh(new THREE.CircleGeometry(0.105, 28, 0, Math.PI), toon(0x1d2030, { side: THREE.DoubleSide })), lidB = lidT.clone(); lidB.rotation.z = Math.PI; lidT.position.set(0, 0.02, 0.159); lidB.position.set(0, 0.02, 0.159); hd.add(lidT, lidB);
  const eyeL = new THREE.PointLight(0xffb02e, 0, 2.5, 1.6); eyeL.position.set(0, 0.05, 0.35); hd.add(eyeL);
  for (const s of [-1, 1]) { const an = inked(new THREE.CylinderGeometry(0.008, 0.012, 0.24, 6), BK2, 1.2, hd); an.position.set(s * 0.08, 0.2, 0.02); an.rotation.z = -s * 0.5; const tip = new THREE.Mesh(new THREE.SphereGeometry(0.022, 8, 6), glowMat(0x5aff7a, 2)); tip.position.y = 0.12; an.add(tip); }
  const code = []; for (let i = 0; i < 4; i++) { const c = new THREE.Mesh(new THREE.TorusGeometry(0.2 - Math.abs(i - 1.5) * 0.03, 0.012, 6, 30, Math.PI), glowMat(0x5aff7a, 2.2)); c.rotation.set(0, Math.PI / 2, 0); c.position.set(0, 0.36, -0.22 + i * 0.13); c.scale.set(1, 0.62 * 1.04, 1); body.add(c); code.push(c); }
  const legs = []; for (let i = 0; i < 6; i++) { const s = i < 3 ? -1 : 1, k = i % 3, hip = new THREE.Group(); hip.position.set(s * 0.22, 0.3, -0.18 + k * 0.18); body.add(hip); const up = inked(new THREE.CylinderGeometry(0.018, 0.016, 0.22, 6), BK2, 1.2, hip); up.position.set(s * 0.1, 0.05, 0); up.rotation.z = -s * 1.1; const kn = new THREE.Group(); kn.position.set(s * 0.2, 0.09, 0); hip.add(kn); const lo = inked(new THREE.CylinderGeometry(0.016, 0.01, 0.3, 6), BK2, 1.2, kn); lo.position.set(s * 0.04, -0.14, 0); lo.rotation.z = s * 0.3; legs.push({ hip, s, k }); }
  g.body = body; g.hd = hd;
  g.upd = (t, o = {}) => { const col = { amber: 0xffb02e, red: 0xff2a3a, green: 0x5aff7a }[o.eye ?? 'amber']; irisM.color.set(col).multiplyScalar(2.4); eyeL.color.set(col); eyeL.intensity = (o.light ?? 3) * (o.open ?? 1);
    const op = clamp(o.open ?? 1); lidT.scale.y = lidB.scale.y = 1 - op; lidT.visible = lidB.visible = op < 0.98; pup.scale.setScalar(o.eye === 'red' ? 0.55 : 1);
    pup.position.x = 0.02 * (o.look?.[0] ?? 0); pup.position.y = 0.02 + 0.02 * (o.look?.[1] ?? 0); hd.rotation.set(-(o.look?.[1] ?? 0) * 0.3 + (o.nod ?? 0), (o.look?.[0] ?? 0) * 0.4, 0);
    code.forEach((c, i) => { c.material.color.set(o.eye === 'red' ? 0xff3b50 : 0x5aff7a).multiplyScalar(1.2 + 1.4 * (0.5 + 0.5 * Math.sin(t * 6 - i * 1.2))); });
    const w = o.walk; legs.forEach(({ hip, s, k }, i) => { const ph = w != null ? Math.sin(w + (i % 2 ? Math.PI : 0) + k * 0.6) : 0; hip.rotation.set(0, 0.35 * ph, (w != null ? 0.18 * Math.max(0, ph) : 0) * s); });
    body.position.y = (w != null ? 0.025 * Math.abs(Math.sin(w * 2)) : 0.01 * Math.sin(t * 2)) + (o.hop ?? 0); body.rotation.z = o.roll ?? 0; body.rotation.x = o.pitch ?? 0;
    const sq = o.squash ?? 0; body.scale.set(scale * (1 + sq * 0.5), scale * (1 - sq), scale * (1 + sq * 0.5)); };
  g.upd(0); return g; }

// ---------- a centrifuge (tall silver rotor casing on a stand, status light, spinning top disc with a marker) ----------
const CFG = { tube: new THREE.CylinderGeometry(0.13, 0.13, 1.75, 22), cap: new THREE.CylinderGeometry(0.15, 0.15, 0.12, 22), base: new THREE.BoxGeometry(0.42, 0.14, 0.42), disc: new THREE.CylinderGeometry(0.1, 0.1, 0.02, 20), mark: new THREE.BoxGeometry(0.17, 0.025, 0.03), band: new THREE.CylinderGeometry(0.135, 0.135, 0.05, 22), lamp: new THREE.SphereGeometry(0.035, 10, 8) };
const CFM = { tube: toon(0xc8d0dc), cap: toon(0x7a8496), base: toon(0x3a4250), band: toon(0x2a6ac8), mark: toon(0xff3b50) };
const LAMPM = { g: glowMat(0x5aff7a, 2.4), r: glowMat(0xff2a3a, 2.6), o: flat(0x2a2a30) };
function mkCF(parent) { const g = new THREE.Group(); parent.add(g); const rot = new THREE.Group(); g.add(rot); // rot pivots at the floor so it can wobble
  inked(CFG.base, CFM.base, 1.05, g).position.y = 0.07; const tb = inked(CFG.tube, CFM.tube, 1.04, rot); tb.position.y = 0.14 + 0.875; const cp = inked(CFG.cap, CFM.cap, 1.05, rot); cp.position.y = 1.95;
  for (const y of [0.55, 1.45]) { const b = new THREE.Mesh(CFG.band, CFM.band); b.position.y = y; rot.add(b); } const sp = new THREE.Group(); sp.position.y = 2.02; rot.add(sp); sp.add(new THREE.Mesh(CFG.disc, CFM.cap)); const mk = new THREE.Mesh(CFG.mark, CFM.mark); mk.position.set(0.05, 0.015, 0); sp.add(mk);
  const lamp = new THREE.Mesh(CFG.lamp, LAMPM.g); lamp.position.set(0, 0.9, 0.14); rot.add(lamp);
  g.rot = rot; g.sp = sp; g.lamp = lamp; g.tube = tb; return g; }

// ============================ HALL (underground centrifuge hall) ============================
const hall = mkSet('hall');
mkFloor(hall, 14, 24, 0x8a96a0, 'tile', 2.4).position.z = -4;
mkWall(hall, 14, 6, 0, 3, -13, 0, 0x34454f); mkWall(hall, 24, 6, -6.5, 3, -4, Math.PI / 2, 0x3a4c58); mkWall(hall, 24, 6, 6.5, 3, -4, -Math.PI / 2, 0x3a4c58);
{ const ceil = new THREE.Mesh(new THREE.PlaneGeometry(14, 24), toon(0x26323c)); ceil.rotation.x = Math.PI / 2; ceil.position.set(0, 5.2, -4); hall.add(ceil); }
for (const z of [-11.5, -8.5, -5.5, -2.5, 0.5]) for (const x of [-3.2, 0, 3.2]) { const l = new THREE.Mesh(new THREE.BoxGeometry(1.8, 0.06, 0.18), glowMat(0xe8f4ff, 1.8)); l.position.set(x, 5.12, z); hall.add(l); }
for (const x of [-6.4, 6.4]) for (let i = 0; i < 6; i++) { const c = box(0.5, 6, 0.5, 0x2a3640, 1.02, hall); c.position.set(x * 0.98, 3, -12 + i * 2.6); } // wall columns
const CFS = []; // rows of centrifuges: 5 rows deep (z), 9 across (x)
for (let r = 0; r < 5; r++) for (let k = 0; k < 9; k++) { const c = mkCF(hall); c.position.set((k - 4) * 0.72, 0, -1.2 - r * 2.0); c.r = r; c.k = k; CFS.push(c); }
for (let r = 0; r < 5; r++) { const p = inked(new THREE.CylinderGeometry(0.045, 0.045, 6.6, 10), toon(0xb8c0cc), 1.1, hall); p.rotation.z = Math.PI / 2; p.position.set(0, 2.28, -1.2 - r * 2.0); const p2 = p.clone(); p2.position.y = 2.42; p2.position.z += 0.08; hall.add(p2);
  for (let k = 0; k < 9; k++) { const v = inked(new THREE.CylinderGeometry(0.018, 0.018, 0.28, 6), toon(0xb8c0cc), 1.2, hall); v.position.set((k - 4) * 0.72, 2.16, -1.2 - r * 2.0); } }
const HALLWARN = []; for (const [x, z] of [[-5.6, -2], [5.6, -6], [-5.6, -10], [5.6, -1]]) { const g = new THREE.Group(); hall.add(g); g.position.set(x, 4.2, z); inked(new THREE.CylinderGeometry(0.14, 0.16, 0.12, 14), toon(0x2a2a30), 1.06, g); const d = new THREE.Mesh(new THREE.SphereGeometry(0.13, 16, 10, 0, 7, 0, Math.PI / 2), LAMPM.o); d.position.y = 0.06; g.add(d); g.dome = d; const bm = shaft(g, 0.6, 3.2, 0xff2a3a, 0.0); bm.position.set(0, -1.5, 0); g.beam = bm; HALLWARN.push(g); }
const hallRed = new THREE.PointLight(0xff2a3a, 0, 16, 1.2); hallRed.position.set(0, 4, -4); hall.add(hallRed);
const hallFill = new THREE.PointLight(0xffe0c0, 0, 14, 1.1); hallFill.position.set(0, 3.2, 2.5); hall.add(hallFill);
const SIGN1 = labelPlane('CASCADE HALL A', '#f5f5f7', 64, 768, 128, 2.4, 0.4, '#1a2a38', '#ffc83d'); SIGN1.position.set(0, 4.3, -12.95); hall.add(SIGN1);
const TECHS = [0, 1, 2].map(i => { const b = LOOK.tech(i); hall.add(b.g); return b; });
const CART = new THREE.Group(); hall.add(CART); box(0.7, 0.08, 1.4, 0x5a6470, 1.03, CART).position.y = 0.42; for (const [a, b2] of [[-0.3, -0.6], [0.3, -0.6], [-0.3, 0.6], [0.3, 0.6]]) { const w = inked(new THREE.CylinderGeometry(0.07, 0.07, 0.05, 12), toon(0x1a1a22), 1.1, CART); w.rotation.z = Math.PI / 2; w.position.set(a, 0.07, b2); } box(0.04, 0.34, 0.04, 0x5a6470, 1.05, CART).position.set(0, 0.25, 0);
const BROKEN = new THREE.Group(); CART.add(BROKEN); BROKEN.position.set(0, 0.6, 0); { const t1 = inked(new THREE.CylinderGeometry(0.13, 0.13, 0.75, 16, 1, true), toon(0xc8d0dc, { side: THREE.DoubleSide }), 1.05, BROKEN); t1.rotation.x = Math.PI / 2; t1.position.z = -0.32; const t2 = t1.clone(); t2.position.set(0.05, 0.06, 0.42); t2.rotation.set(Math.PI / 2, 0.25, 0.2); BROKEN.add(t2); }
const PILE = new THREE.Group(); hall.add(PILE); PILE.position.set(4.4, 0, -2.4); for (let i = 0; i < 26; i++) { const t1 = inked(new THREE.CylinderGeometry(0.13, 0.13, 0.6 + rnd(i) * 0.9, 14, 1, true), toon(i % 5 ? 0xc8d0dc : 0x8a94a8, { side: THREE.DoubleSide }), 1.06, PILE); t1.rotation.set(Math.PI / 2 + (rnd(i + 2) - 0.5) * 0.8, rnd(i + 4) * 3, (rnd(i + 6) - 0.5) * 0.5); t1.position.set((rnd(i + 8) - 0.5) * 1.5, 0.13 + Math.floor(i / 7) * 0.22 + rnd(i) * 0.05, (rnd(i + 9) - 0.5) * 1.6); }
const SHARDS = mkShards(hall, 34, [0xc8d0dc, 0x9aa4b8, 0x2a6ac8, 0x7a8496], 0.13, { up: 3.6, out: 2.8, y0: 1.2 });
const SPARKS = new THREE.Group(); hall.add(SPARKS); for (let i = 0; i < 30; i++) { const m = new THREE.Mesh(new THREE.BoxGeometry(0.012, 0.012, 0.12), glowMat(0xffd070, 3)); SPARKS.add(m); }
SPARKS.upd = (tb) => { SPARKS.visible = tb >= 0 && tb < 0.9; if (!SPARKS.visible) return; SPARKS.children.forEach((m, i) => { const a = rnd(i) * 6.283, v = 2.5 + rnd(i + 3) * 4, vy = 1 + rnd(i + 5) * 4; const x = Math.cos(a) * v * tb, y = 1.2 + vy * tb - 4.9 * tb * tb, z = Math.sin(a) * v * tb; m.position.set(x, y, z); m.lookAt(x + Math.cos(a) * v, y + vy - 9.8 * tb, z + Math.sin(a) * v); m.scale.z = 1 + v * 0.4; m.material.color.setRGB(3, 2 - tb * 1.5, 1 - tb); }); };
// the worm's hiding place in the hall: a grey controller cabinet by the wall (the PLC), with a cable to the rows
const PLC = new THREE.Group(); hall.add(PLC); PLC.position.set(-4.9, 0, 0.4); PLC.rotation.y = 0.9; box(0.9, 1.7, 0.5, 0x8a9098, 1.03, PLC).position.y = 0.85; { const dr = box(0.8, 1.5, 0.02, 0x9aa0a8, 1.04, PLC); dr.position.set(0, 0.9, 0.26); for (let i = 0; i < 6; i++) { const l = new THREE.Mesh(new THREE.CircleGeometry(0.025, 10), i % 2 ? LAMPM.g : glowMat(0xffc83d, 2)); l.position.set(-0.3 + i * 0.12, 1.45, 0.275); PLC.add(l); } const lb = labelPlane('CONTROLLER', '#111118', 44, 512, 96, 0.6, 0.11, '#f2f0ea', '#07070c'); lb.position.set(0, 1.62, 0.276); PLC.add(lb); }
const WORMH = mkWorm(0.55); PLC.add(WORMH); WORMH.position.set(0, 1.7, 0.05);
const CALC = boardMesh(hall, 0.9, 0.9, 512, 512, () => {}); CALC.visible = false; // the 13-day calendar card
const drawCal = (c, W, H, d) => { pill(c, 10, 10, W - 20, H - 20, '#f6f2e8', '#07070c'); c.fillStyle = '#ff3b50'; rr(c, 10, 10, W - 20, 120, 40); c.fill(); TXT(c, 'DAY', W / 2, 72, 70, '#ffffff'); TXT(c, String(d), W / 2, 300, 250, d >= 13 ? '#ff3b50' : '#111118'); };
const SCAN = boardMesh(hall, 1, 1.7778, 540, 960, () => {}); SCAN.visible = false; // the worm's-eye HUD (camera-locked with camCard)

// ============================ CONTROL ROOM (booth at the front of the hall, window behind the operator) ============================
const ctrl = mkSet('control');
mkFloor(ctrl, 7, 5, 0x3a3a46, 'tile', 1.2).position.set(0, 0.01, 4.8);
mkWall(ctrl, 7, 1.0, 0, 0.5, 2.5, 0, 0x2a3440); mkWall(ctrl, 7, 0.9, 0, 3.55, 2.5, 0, 0x2a3440); for (const x of [-3.0, -1.0, 1.0, 3.0]) box(0.12, 2.2, 0.12, 0x1a2028, 1.03, ctrl).position.set(x, 2.0, 2.5);
{ const gl = new THREE.Mesh(new THREE.PlaneGeometry(6.6, 2.1), new THREE.MeshBasicMaterial({ color: 0x9fd8ff, transparent: true, opacity: 0.07, depthWrite: false, toneMapped: false })); gl.position.set(0, 2.0, 2.5); ctrl.add(gl); }
mkWall(ctrl, 5, 4, -3.5, 2, 5, Math.PI / 2, 0x2e3a48); mkWall(ctrl, 5, 4, 3.5, 2, 5, -Math.PI / 2, 0x2e3a48); mkWall(ctrl, 7, 4, 0, 2, 7.4, Math.PI, 0x2e3a48);
const DESK = new THREE.Group(); ctrl.add(DESK); DESK.position.set(0, 0, 4.25); box(2.6, 0.06, 0.8, 0x4a4f5a, 1.03, DESK).position.y = 0.76; box(2.5, 0.72, 0.06, 0x30343e, 1.03, DESK).position.set(0, 0.38, 0.36);
const MUG = new THREE.Group(); DESK.add(MUG); MUG.position.set(-0.45, 0.79, -0.15); inked(new THREE.CylinderGeometry(0.05, 0.045, 0.11, 14), toon(0xf2f0ea), 1.08, MUG).position.y = 0.055; { const h = inked(new THREE.TorusGeometry(0.03, 0.009, 6, 12), toon(0xf2f0ea), 1.2, MUG); h.position.set(0.055, 0.06, 0); h.rotation.y = Math.PI / 2; }
// screens: a bank of four on the operator's left (angled to him AND to the camera), one big status screen on the right
const SCRS = []; for (let i = 0; i < 4; i++) { const g = new THREE.Group(); ctrl.add(g); g.position.set(0.82 + (i % 2) * 0.42, 1.06 + Math.floor(i / 2) * 0.5, 4.05 + (i % 2) * 0.3); g.rotation.y = -0.97; box(0.6, 0.46, 0.05, 0x15151a, 1.03, g).position.z = -0.03; const s = mkCRT(g, 0.54, 0.4, 480, 360, { curve: 0.01 }); s.position.z = 0.0; g.scr = s; SCRS.push(g); }
const BIGST = new THREE.Group(); ctrl.add(BIGST); BIGST.position.set(-1.0, 1.3, 4.1); BIGST.rotation.y = 0.97; box(0.98, 0.78, 0.06, 0x15151a, 1.03, BIGST).position.z = -0.035; const BIGS = mkCRT(BIGST, 0.9, 0.7, 640, 500, { curve: 0.01 }); BIGST.scr = BIGS;
const OP = LOOK.op(); ctrl.add(OP.g); mkChair(ctrl, 0, 3.55, 0, 0x2a2f3a);
const OPMUG = new THREE.Group(); OP.hands[1].add(OPMUG); OPMUG.position.set(0, -0.08, 0.06); inked(new THREE.CylinderGeometry(0.05, 0.045, 0.11, 14), toon(0xf2f0ea), 1.08, OPMUG);
const ctrlL = new THREE.PointLight(0x7affb0, 0, 4, 1.5); ctrlL.position.set(0.6, 1.4, 4.0); ctrl.add(ctrlL); const ctrlW = new THREE.PointLight(0xffd0a0, 0, 6, 1.3); ctrlW.position.set(0.6, 2.6, 5.6); ctrl.add(ctrlW);
const CLAMP = new THREE.Group(); ctrl.add(CLAMP); CLAMP.position.set(1.9, 2.4, 2.55); inked(new THREE.CylinderGeometry(0.1, 0.12, 0.08, 12), toon(0x2a2a30), 1.06, CLAMP).rotation.x = Math.PI / 2; const CLD = new THREE.Mesh(new THREE.SphereGeometry(0.09, 12, 8), LAMPM.o); CLD.position.z = 0.06; CLAMP.add(CLD);
// screen drawings
const CASC = (c, W, H, o = {}) => { c.fillStyle = '#04120a'; c.fillRect(0, 0, W, H); const g = o.bad ? '#ff3b50' : '#5aff7a'; c.font = `500 ${H * 0.085}px "JetBrains Mono"`; c.textAlign = 'left'; c.textBaseline = 'middle'; c.fillStyle = '#9adfb0'; c.fillText(o.title ?? 'CASCADE 1', W * 0.06, H * 0.1);
  const n = o.n ?? 6; for (let r = 0; r < 3; r++) for (let k = 0; k < n; k++) { const x = W * (0.12 + k * 0.76 / (n - 1)), y = H * (0.3 + r * 0.17), bad = o.badSet && o.badSet.has(r * n + k); c.fillStyle = bad ? '#ff3b50' : g; c.shadowColor = c.fillStyle; c.shadowBlur = 12; c.beginPath(); c.arc(x, y, H * 0.045, 0, 7); c.fill(); } c.shadowBlur = 0;
  c.font = `500 ${H * 0.078}px "JetBrains Mono"`; c.fillStyle = g; c.fillText(o.l1 ?? 'SPEED   63,000 RPM', W * 0.06, H * 0.8); c.fillText(o.l2 ?? 'STATUS  NORMAL', W * 0.06, H * 0.91); };
const STATUS = (c, W, H, o = {}) => { c.fillStyle = '#031408'; c.fillRect(0, 0, W, H); c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = '#5aff7a'; c.shadowColor = '#5aff7a'; c.shadowBlur = 24; c.font = `700 ${H * 0.13}px Space Grotesk`; c.fillText('ALL SYSTEMS', W / 2, H * 0.3); c.font = `700 ${H * 0.25}px Space Grotesk`; c.fillText('NORMAL', W / 2, H * 0.56);
  c.shadowBlur = 0; c.beginPath(); c.lineWidth = H * 0.035; c.strokeStyle = '#5aff7a'; c.moveTo(W * 0.38, H * 0.8); c.lineTo(W * 0.47, H * 0.89); c.lineTo(W * 0.63, H * 0.72); c.stroke(); if (o.loop) { c.fillStyle = 'rgba(255,59,80,0.9)'; c.font = `500 ${H * 0.06}px "JetBrains Mono"`; c.textAlign = 'right'; c.fillText('▶ LOOP 0:21', W * 0.96, H * 0.08); } };

// ============================ DESERT (outside the plant, dusk) ============================
const desert = mkSet('desert');
mkFloor(desert, 160, 160, 0xd8a868, 'tile', 8).position.z = -30;
for (let i = 0; i < 9; i++) { const h = inked(new THREE.SphereGeometry(1, 20, 12), toon([0xc08a58, 0xb07a4a, 0xc89a68][i % 3]), 1.01, desert); h.scale.set(14 + rnd(i) * 18, 4 + rnd(i + 1) * 6, 10 + rnd(i + 2) * 8); h.position.set(-60 + i * 15, -1, -48 - rnd(i + 3) * 20); }
const BUNK = new THREE.Group(); desert.add(BUNK); BUNK.position.set(0, 0, -12); // the entrance: a concrete portal into a mound, a ramp going down
{ const mound = inked(new THREE.SphereGeometry(1, 28, 14, 0, 7, 0, Math.PI / 2), toon(0xc89a68), 1.01, BUNK); mound.scale.set(9, 3.2, 7); mound.position.z = -5;
  box(5.2, 3.0, 2.2, 0x8a8a84, 1.02, BUNK).position.set(0, 1.5, -1.6); box(5.6, 0.4, 2.6, 0x7a7a74, 1.02, BUNK).position.set(0, 3.1, -1.6);
  const dk = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 2.3), toon(0x15161c)); dk.position.set(0, 1.15, -0.49); BUNK.add(dk);
  for (const s of [-1, 1]) { const w = box(0.4, 1.2, 9, 0x8a8a84, 1.02, BUNK); w.position.set(s * 1.9, 0.6, 3.5); } const rp = new THREE.Mesh(new THREE.PlaneGeometry(3.4, 9.2), toon(0x6a6a66)); rp.rotation.x = -Math.PI / 2 + 0.12; rp.position.set(0, 0.42, 3.6); BUNK.add(rp); }
const GATE = new THREE.Group(); desert.add(GATE); GATE.position.set(0, 0, -3.2); // sliding bar gate across the road
const GATEB = new THREE.Group(); GATE.add(GATEB); for (let i = 0; i < 11; i++) { const b = inked(new THREE.CylinderGeometry(0.035, 0.035, 2.2, 8), toon(0x3a3a40), 1.12, GATEB); b.position.set(-2 + i * 0.4, 1.1, 0); } for (const y of [0.25, 1.1, 2.0]) { const r = inked(new THREE.CylinderGeometry(0.04, 0.04, 4.2, 8), toon(0x3a3a40), 1.12, GATEB); r.rotation.z = Math.PI / 2; r.position.set(0, y, 0); }
for (const x of [-2.25, 2.25]) box(0.3, 2.6, 0.3, 0x5a5a58, 1.03, GATE).position.set(x, 1.3, 0);
const FENCE = new THREE.Group(); desert.add(FENCE); for (const s of [-1, 1]) for (let i = 0; i < 14; i++) { const p = inked(new THREE.CylinderGeometry(0.04, 0.04, 2.4, 6), toon(0x4a4a50), 1.15, FENCE); p.position.set(s * (2.6 + i * 2.2), 1.2, -3.2); } for (const s of [-1, 1]) for (const y of [0.6, 1.3, 2.0]) { const w = new THREE.Mesh(new THREE.CylinderGeometry(0.008, 0.008, 30, 4), flat(0x2a2a30)); w.rotation.z = Math.PI / 2; w.position.set(s * 17.4, y, -3.2); FENCE.add(w); }
const TOWER = new THREE.Group(); desert.add(TOWER); TOWER.position.set(-5.5, 0, -5.5); for (const [a, b2] of [[-0.8, -0.8], [0.8, -0.8], [-0.8, 0.8], [0.8, 0.8]]) inked(new THREE.CylinderGeometry(0.07, 0.09, 5, 8), toon(0x4a4a50), 1.1, TOWER).position.set(a, 2.5, b2); box(2.2, 1.4, 2.2, 0x8a8a84, 1.03, TOWER).position.y = 5.6; box(2.5, 0.2, 2.5, 0x5a5a58, 1.03, TOWER).position.y = 6.4; { const w = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 0.5), glowMat(0xffd090, 1.6)); w.position.set(0, 5.7, 1.11); TOWER.add(w); }
const SEARCH = shaft(TOWER, 1.6, 9, 0xfff0c8, 0.1); SEARCH.position.set(0, 5.6, 4);
const ROADL = []; for (const [x, z] of [[-2.8, 1], [2.8, -1.5], [-2.8, -8], [2.8, -9]]) { const g = new THREE.Group(); desert.add(g); g.position.set(x, 0, z); inked(new THREE.CylinderGeometry(0.05, 0.07, 3.4, 8), toon(0x2a2a30), 1.08, g).position.y = 1.7; const l = new THREE.Mesh(new THREE.SphereGeometry(0.16, 12, 8), glowMat(0xffc070, 2.4)); l.position.y = 3.45; g.add(l); const sh = shaft(g, 1.4, 3.2, 0xffd090, 0.06); sh.position.y = 1.7; ROADL.push(g); }
{ const rd = mkFloor(desert, 4.6, 60, 0x6a6460, 'tile', 2); rd.position.set(0, 0.01, 0); }
const GUARD = LOOK.guard(); desert.add(GUARD.g);
const desL = new THREE.PointLight(0xffc070, 0, 14, 1.2); desL.position.set(0, 3.5, -1); desert.add(desL);
const SUN = new THREE.Mesh(new THREE.CircleGeometry(9, 40), glowMat(0xffb060, 1.6)); SUN.position.set(40, 14, -150); desert.add(SUN);
const NOSIGN = card('NO INTERNET\nCONNECTION', '#ffffff', '#c8302e', '#07070c', 74, 640, 260, 1.5); NOSIGN.position.set(0, 2.75, -3.0); desert.add(NOSIGN);

// ============================ OFFICE (contractor's office / the antivirus office in Belarus) ============================
const office = mkSet('office');
mkFloor(office, 8, 7, 0x6a5040, 'board', 2).position.z = 0;
const OWALL = mkWall(office, 8, 3.4, 0, 1.7, -2.2, 0, 0xd8c8a8, [-1.4, 1.4, 2.6]); { const lo = mkWall(office, 2.8, 0.95, 0, 0.475, -2.19, 0, 0xd8c8a8); }
mkWall(office, 7, 3.4, -3.2, 1.7, 1.2, Math.PI / 2, 0xc8b898); mkWall(office, 7, 3.4, 3.2, 1.7, 1.2, -Math.PI / 2, 0xc8b898);
{ const sill = box(2.9, 0.1, 0.3, 0xf2f0ea, 1.03, office); sill.position.set(0, 0.95, -2.15); for (const x of [-1.42, 1.42]) box(0.08, 1.7, 0.18, 0xf2f0ea, 1.03, office).position.set(x, 1.75, -2.2); box(2.92, 0.08, 0.18, 0xf2f0ea, 1.03, office).position.set(0, 2.6, -2.2); box(0.06, 1.7, 0.1, 0xf2f0ea, 1.03, office).position.set(0, 1.75, -2.2); }
// the view outside: a painted backdrop that changes per place (desert town for the contractor, green summer trees for Belarus)
const VIEW = boardMesh(office, 6, 3.4, 1200, 680, () => {}); VIEW.position.set(0, 1.7, -3.4);
const drawView = (c, W, H, kind) => { const sky = c.createLinearGradient(0, 0, 0, H); if (kind === 'desert') { sky.addColorStop(0, '#5aa0e0'); sky.addColorStop(1, '#ffd8a0'); } else { sky.addColorStop(0, '#6ab0f0'); sky.addColorStop(1, '#e8f4ff'); } c.fillStyle = sky; c.fillRect(0, 0, W, H);
  if (kind === 'desert') { c.fillStyle = '#c89a68'; for (let i = 0; i < 6; i++) { c.beginPath(); c.ellipse(i * 240, H * 0.72, 260, 120, 0, 0, 7); c.fill(); } c.fillStyle = '#e8d0a8'; for (let i = 0; i < 9; i++) c.fillRect(60 + i * 130, H * 0.58 - rnd(i) * 120, 100, 400); c.fillStyle = '#5a7ab8'; for (let i = 0; i < 9; i++) for (let k = 0; k < 3; k++) c.fillRect(75 + i * 130, H * 0.62 - rnd(i) * 120 + k * 50, 24, 26); }
  else { c.fillStyle = '#7ab85a'; c.fillRect(0, H * 0.75, W, H); for (let i = 0; i < 9; i++) { c.fillStyle = '#5a3a22'; c.fillRect(70 + i * 140, H * 0.5, 20, H * 0.3); c.fillStyle = ['#3a8a3a', '#4a9a4a', '#2f7a3a'][i % 3]; c.beginPath(); c.arc(80 + i * 140, H * 0.42 - rnd(i) * 40, 90 + rnd(i + 1) * 30, 0, 7); c.fill(); } } };
const ODESK = new THREE.Group(); office.add(ODESK); ODESK.position.set(0, 0, -0.35); box(1.8, 0.06, 0.8, 0x8a6a4a, 1.03, ODESK).position.y = 0.76; for (const [a, b2] of [[-0.82, -0.34], [0.82, -0.34], [-0.82, 0.34], [0.82, 0.34]]) box(0.06, 0.74, 0.06, 0x5a4030, 1.06, ODESK).position.set(a, 0.37, b2);
// PC on the character's LEFT, screen turned toward him and the camera (LESSONS film16: plan desk shots from the side away from the monitor)
const OPC = new THREE.Group(); ODESK.add(OPC); OPC.position.set(0.55, 0.79, -0.15); OPC.rotation.y = -Math.PI / 2 + 0.3; box(0.62, 0.42, 0.05, 0x1a1a20, 1.03, OPC).position.set(0, 0.36, -0.03); box(0.06, 0.18, 0.06, 0x2a2a30, 1.05, OPC).position.set(0, 0.09, -0.05); const OSCR = mkCRT(OPC, 0.56, 0.36, 560, 360, { curve: 0.008 }); OSCR.position.set(0, 0.36, 0.0);
const TOWERPC = new THREE.Group(); office.add(TOWERPC); TOWERPC.position.set(1.5, 0, 0.35); TOWERPC.rotation.y = -0.9; box(0.22, 0.48, 0.48, 0xd8d8d0, 1.03, TOWERPC).position.y = 0.24; const PORT = new THREE.Mesh(new THREE.PlaneGeometry(0.06, 0.02), flat(0x111116)); PORT.position.set(0, 0.36, 0.242); TOWERPC.add(PORT); { const led = new THREE.Mesh(new THREE.CircleGeometry(0.008, 8), glowMat(0x5aff7a, 2)); led.position.set(0.06, 0.42, 0.242); TOWERPC.add(led); }
const OPHONE = new THREE.Group(); ODESK.add(OPHONE); OPHONE.position.set(-0.5, 0.79, -0.05); box(0.22, 0.06, 0.18, 0x2a2a30, 1.05, OPHONE).position.y = 0.03; const HAND = new THREE.Group(); OPHONE.add(HAND); box(0.24, 0.05, 0.06, 0x2a2a30, 1.06, HAND).position.y = 0.09;
const CON = LOOK.con(); office.add(CON.g); const ANA = LOOK.ana(); office.add(ANA.g); const OCH = mkChair(office, 0, -1.0, 0, 0x3a3a44);
const OWORM = mkWorm(0.12); office.add(OWORM);
const USB = new THREE.Group(); // a USB stick (shared: held by the contractor, big in the void, on the desk at the end)
{ box(0.05, 0.016, 0.12, 0x2a2f3a, 1.08, USB).position.z = 0; box(0.036, 0.011, 0.04, 0xc8ccd8, 1.1, USB).position.z = 0.078; const l = new THREE.Mesh(new THREE.PlaneGeometry(0.03, 0.06), glowMat(0x5aff7a, 1.6)); l.rotation.x = -Math.PI / 2; l.position.set(0, 0.0085, -0.01); USB.add(l); }
CON.hands[1].add(USB); USB.position.set(0, -0.08, 0.05); USB.rotation.x = -1.2;
const offL = new THREE.PointLight(0xfff0d8, 0, 7, 1.2); offL.position.set(0.5, 2.6, 1.4); office.add(offL); const scrLo = new THREE.PointLight(0x9fd8ff, 0, 2.5, 1.5); scrLo.position.set(0.3, 1.25, -0.45); office.add(scrLo);
const PLANT = new THREE.Group(); office.add(PLANT); PLANT.position.set(-1.9, 0, -1.6); inked(new THREE.CylinderGeometry(0.18, 0.14, 0.4, 14), toon(0xc86a3a), 1.05, PLANT).position.y = 0.2; for (let i = 0; i < 6; i++) { const l = inked(new THREE.SphereGeometry(0.18, 10, 8), toon(0x3a8a3a), 1.06, PLANT); l.position.set(Math.cos(i) * 0.15, 0.6 + rnd(i) * 0.4, Math.sin(i) * 0.15); }
const SHELF = new THREE.Group(); office.add(SHELF); SHELF.position.set(-2.4, 0, -1.9); box(1.1, 1.9, 0.35, 0x7a5a3a, 1.03, SHELF).position.y = 0.95; for (let r = 0; r < 4; r++) for (let k = 0; k < 6; k++) box(0.12, 0.3, 0.25, [0xc8302e, 0x2a6ac8, 0xffc83d, 0x3a8a3a, 0xf2f0ea][(r * 6 + k) % 5], 1.05, SHELF).position.set(-0.4 + k * 0.16, 0.3 + r * 0.45, 0.06);
// Belarus office exterior (far away in the same set): a small two-storey office building in summer
const EXT = new THREE.Group(); office.add(EXT); EXT.position.set(40, 0, 0);
{ mkFloor(EXT, 40, 40, 0x7ab85a, 'tile', 6); const st = mkFloor(EXT, 3.4, 40, 0x9a9a94, 'tile', 1); st.position.set(0, 0.01, 0); st.rotation.z = Math.PI / 2;
  box(7, 6, 5, 0xe8dcc0, 1.02, EXT).position.set(0, 3, -6); box(7.4, 0.3, 5.4, 0x8a5a3a, 1.02, EXT).position.set(0, 6.1, -6);
  for (let r = 0; r < 2; r++) for (let k = 0; k < 4; k++) { const w = new THREE.Mesh(new THREE.PlaneGeometry(1.0, 1.1), r === 0 && k === 1 ? glowMat(0xffe0a0, 1.5) : toon(0x6a9ac8)); w.position.set(-2.4 + k * 1.6, 1.8 + r * 2.4, -3.48); EXT.add(w); }
  const dr = new THREE.Mesh(new THREE.PlaneGeometry(1.1, 2.0), toon(0x5a3a2a)); dr.position.set(2.4, 1.0, -3.48); EXT.add(dr);
  const sg = card('ANTIVIRUS LAB', '#ffffff', '#2a4a8a', '#07070c', 70, 640, 140, 2.6); sg.position.set(0, 4.95, -3.46); EXT.add(sg);
  for (let i = 0; i < 7; i++) { const tr = new THREE.Group(); EXT.add(tr); tr.position.set((i % 2 ? 1 : -1) * (5 + rnd(i) * 4), 0, -10 + i * 3); inked(new THREE.CylinderGeometry(0.15, 0.2, 2.4, 8), toon(0x5a3a22), 1.06, tr).position.y = 1.2; const cr = inked(new THREE.SphereGeometry(1.4, 14, 10), toon([0x3a8a3a, 0x4a9a4a, 0x2f7a3a][i % 3]), 1.04, tr); cr.position.y = 3.2; } }

// ============================ VOID (inside the computers: the worm's world) ============================
const voidS = mkSet('void');
const GRIDT = (() => { const T = canvasTex(512, 512), c = T.x; c.fillStyle = '#060a1a'; c.fillRect(0, 0, 512, 512); c.strokeStyle = 'rgba(255,255,255,0.55)'; c.lineWidth = 3; for (let i = 0; i <= 8; i++) { c.beginPath(); c.moveTo(i * 64, 0); c.lineTo(i * 64, 512); c.stroke(); c.beginPath(); c.moveTo(0, i * 64); c.lineTo(512, i * 64); c.stroke(); } T.t.wrapS = T.t.wrapT = THREE.RepeatWrapping; T.t.repeat.set(60, 20); T.t.needsUpdate = true; return T; })();
const VFLOOR = new THREE.Mesh(new THREE.PlaneGeometry(240, 80), new THREE.MeshBasicMaterial({ map: GRIDT.t, toneMapped: false })); VFLOOR.rotation.x = -Math.PI / 2; VFLOOR.position.set(40, 0, -10); voidS.add(VFLOOR);
const BITS = new THREE.Group(); voidS.add(BITS); for (let i = 0; i < 160; i++) { const m = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.06, 0.06), glowMat(i % 3 ? 0x3de8ff : 0x5aff7a, 1.6)); m.position.set(-10 + rnd(i) * 90, 0.5 + rnd(i + 1) * 9, -14 + rnd(i + 2) * 12); BITS.add(m); }
const VW = mkWorm(1.0); voidS.add(VW); // the hero worm in the void
const VWS = []; for (let i = 0; i < 16; i++) { const w = mkWorm(0.55); voidS.add(w); VWS.push(w); } // copies (escape / spread)
// station 1 (x 0): the air gap — a mini bunker, the internet cloud, a cable that stops short
const AGAP = new THREE.Group(); voidS.add(AGAP); AGAP.position.set(0, 0, 0);
{ const bk = box(1.6, 0.9, 1.2, 0x8a8a84, 1.03, AGAP); bk.position.set(-0.9, 0.45, 0); const dr = new THREE.Mesh(new THREE.PlaneGeometry(0.6, 0.5), toon(0x15161c)); dr.position.set(-0.9, 0.3, 0.61); AGAP.add(dr); const bl = card('THE PLANT', '#ffffff', '#2a3440', '#07070c', 60, 512, 120, 1.2); bl.position.set(-0.9, 1.25, 0.2); AGAP.add(bl);
  const cl = new THREE.Group(); AGAP.add(cl); cl.position.set(0.9, 3.0, -0.5); for (let i = 0; i < 7; i++) { const s = inked(new THREE.SphereGeometry(0.35 + rnd(i) * 0.25, 16, 10), toon(0x3a6ab8), 1.05, cl); s.position.set((i - 3) * 0.33, Math.sin(i * 1.3) * 0.18, rnd(i + 3) * 0.2); } const il = card('INTERNET', '#ffffff', '#1a2a58', '#07070c', 62, 512, 120, 1.1); il.position.set(0, 0, 0.6); cl.add(il); AGAP.cloud = cl;
  const c1 = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([V3(-0.2, 0.7, 0), V3(0.2, 1.2, 0), V3(0.35, 1.7, -0.1)]), 20, 0.035, 8), toon(0x24222c)); AGAP.add(c1); const c2 = new THREE.Mesh(new THREE.TubeGeometry(new THREE.CatmullRomCurve3([V3(0.6, 2.35, -0.3), V3(0.75, 2.6, -0.4), V3(0.9, 2.75, -0.5)]), 20, 0.035, 8), toon(0x24222c)); AGAP.add(c2);
  const gap = card('AIR GAP', '#ffffff', '#c8302e', '#07070c', 70, 512, 140, 1.1); gap.position.set(1.4, 1.95, 0.1); AGAP.add(gap); AGAP.gap = gap; const X = stamp('✕', '#ff3b50', 0.9); X.position.set(0.47, 2.02, 0.05); AGAP.add(X); AGAP.x = X; }
// station 2 (x 12): the ride — a giant USB stick flying through the void, a bunker door at the end
const RIDE = new THREE.Group(); voidS.add(RIDE); RIDE.position.set(12, 0, 0);
const BIGUSB = USB.clone(); RIDE.add(BIGUSB); BIGUSB.scale.setScalar(14);
const BDOOR = new THREE.Group(); RIDE.add(BDOOR); BDOOR.position.set(0, 0, -9); box(4, 3.4, 0.6, 0x8a8a84, 1.02, BDOOR).position.y = 1.7; const BDL = box(1.2, 2.1, 0.12, 0x3a3a40, 1.04, BDOOR); BDL.position.set(-0.6, 1.05, 0.35); const BDR = box(1.2, 2.1, 0.12, 0x3a3a40, 1.04, BDOOR); BDR.position.set(0.6, 1.05, 0.35); { const s = card('NATANZ', '#ffffff', '#c8302e', '#07070c', 64, 512, 120, 1.4); s.position.set(0, 2.9, 0.32); BDOOR.add(s); const gl = new THREE.Mesh(new THREE.PlaneGeometry(2.2, 2.0), glowMat(0x5aff7a, 1.4)); gl.position.set(0, 1.05, 0.3); BDOOR.add(gl); }
// station 3 (x 24): the recorder — a CRT with normal readings, a reel-to-reel tape recorder, then the tape loop
const REC = new THREE.Group(); voidS.add(REC); REC.position.set(24, 0, 0);
const RCRT = mkTerminal(REC, 0xc8ccd0, 1.4, 1.05, false); RCRT.position.set(-0.9, 0.4, -0.6); RCRT.rotation.y = 0.25; box(1.6, 0.4, 1.2, 0x2a3040, 1.02, REC).position.set(-0.9, 0.2, -1.0);
const DECK = new THREE.Group(); REC.add(DECK); DECK.position.set(1.0, 0.0, 0.0); DECK.rotation.y = -0.35; box(1.5, 0.5, 0.9, 0x4a4a52, 1.03, DECK).position.y = 0.25; box(1.5, 1.2, 0.12, 0x5a5a62, 1.03, DECK).position.set(0, 1.1, -0.4);
const REELS = []; for (const x of [-0.38, 0.38]) { const r = new THREE.Group(); DECK.add(r); r.position.set(x, 1.15, -0.32); inked(new THREE.CylinderGeometry(0.3, 0.3, 0.04, 28), toon(0xc8ccd8), 1.05, r).rotation.x = Math.PI / 2; const hub = inked(new THREE.CylinderGeometry(0.12, 0.12, 0.06, 16), toon(0x2a2a30), 1.08, r); hub.rotation.x = Math.PI / 2; for (let k = 0; k < 3; k++) { const s = box(0.05, 0.22, 0.05, 0x1a1a22, 1.0, r); s.rotation.z = k * 2.09; s.position.z = 0.03; } REELS.push(r); }
const RECL = new THREE.Mesh(new THREE.CircleGeometry(0.05, 14), glowMat(0xff2a3a, 2.6)); RECL.position.set(0.55, 0.51, 0.2); RECL.rotation.x = -Math.PI / 2; DECK.add(RECL);
const RECB = boardMesh(REC, 1.6, 0.6, 640, 240, () => {}); RECB.position.set(0.25, 2.45, 0.0);
const LOOPG = new THREE.Group(); REC.add(LOOPG); LOOPG.position.set(0, 0, -4); // the loop: a big glowing tape band running round two reels, arrows into three screens
{ const curve = new THREE.CatmullRomCurve3([V3(-1.4, 2.2, 0), V3(0, 2.9, 0), V3(1.4, 2.2, 0), V3(0, 1.5, 0)], true); const band = new THREE.Mesh(new THREE.TubeGeometry(curve, 80, 0.05, 8, true), glowMat(0xff7a3a, 1.6)); LOOPG.add(band); LOOPG.curve = curve; LOOPG.ticks = []; for (let i = 0; i < 10; i++) { const s = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.1, 0.1), glowMat(0x5aff7a, 2.4)); LOOPG.add(s); LOOPG.ticks.push(s); } const lb = card('0:21 → 0:00 → 0:21', '#ffffff', '#2a1a10', '#ff7a3a', 64, 900, 140, 2.2); lb.position.set(0, 4.0, 0); LOOPG.add(lb); }
// station 4 (x 36): four holes in a shield wall + two stolen signature cards
const HOLES = new THREE.Group(); voidS.add(HOLES); HOLES.position.set(36, 0, 0);
const SHW = []; for (let i = 0; i < 4; i++) { const w = new THREE.Group(); HOLES.add(w); w.position.set(0, 0, -i * 2.2); const sh = new THREE.Shape(); sh.moveTo(-2.2, 0); sh.lineTo(2.2, 0); sh.lineTo(2.2, 3.2); sh.lineTo(-2.2, 3.2); sh.closePath(); const hl = new THREE.Path(); hl.absarc((i % 2 ? 0.6 : -0.6), 1.2, 0.55, 0, Math.PI * 2, true); sh.holes.push(hl);
  const m = new THREE.Mesh(new THREE.ShapeGeometry(sh, 28), new THREE.MeshBasicMaterial({ color: 0x2a5ab8, transparent: true, opacity: 0.55, side: THREE.DoubleSide, toneMapped: false, depthWrite: false })); w.add(m); const rim = new THREE.Mesh(new THREE.TorusGeometry(0.55, 0.04, 8, 40), glowMat(0xff3b50, 2.4)); rim.position.set(i % 2 ? 0.6 : -0.6, 1.2, 0.01); w.add(rim);
  const n = card(String(i + 1), '#ffffff', '#c8302e', '#07070c', 90, 160, 160, 0.42); n.position.set(i % 2 ? 0.6 : -0.6, 2.05, 0.02); w.add(n); SHW.push(w); }
const CERTS = new THREE.Group(); voidS.add(CERTS); CERTS.position.set(36, 0, 6);
const CERT = (name, i) => boardMesh(CERTS, 1.3, 0.95, 520, 380, (c, W, H) => { pill(c, 8, 8, W - 16, H - 16, '#f6f2e8', '#07070c'); TXT(c, 'DIGITAL', W / 2, 60, 44, '#5a5a6a'); TXT(c, 'SIGNATURE', W / 2, 108, 44, '#5a5a6a'); TXT(c, name, W / 2, 190, 60, '#111118'); c.strokeStyle = '#2a4a8a'; c.lineWidth = 6; c.beginPath(); c.moveTo(110, 290); c.bezierCurveTo(170, 230, 210, 330, 260, 280); c.bezierCurveTo(300, 240, 330, 320, 410, 270); c.stroke(); TXT(c, '✓ TRUSTED', W / 2, 335, 40, '#2f9a4a'); });
const CERTA = CERT('COMPANY A', 0), CERTB = CERT('COMPANY B', 1); CERTA.position.set(-0.75, 1.9, 0); CERTA.rotation.z = 0.06; CERTB.position.set(0.75, 1.6, 0.05); CERTB.rotation.z = -0.07;
const STOLEN = stamp('STOLEN', '#ff3b50', 1.9); STOLEN.position.set(0, 1.75, 0.2); CERTS.add(STOLEN);
// station 5 (x 48): escape — an exit door, a grid of computers that light up one after another
const ESC = new THREE.Group(); voidS.add(ESC); ESC.position.set(48, 0, 0);
const EXITD = new THREE.Group(); ESC.add(EXITD); EXITD.position.set(-1.5, 0, -1); box(1.6, 2.6, 0.3, 0x8a8a84, 1.03, EXITD).position.y = 1.3; const EXITO = new THREE.Mesh(new THREE.PlaneGeometry(1.0, 2.0), glowMat(0xffffff, 1.3)); EXITO.position.set(0, 1.0, 0.16); EXITD.add(EXITO); { const s = card('EXIT', '#ffffff', '#2f9a4a', '#07070c', 70, 300, 120, 0.7); s.position.set(0, 2.35, 0.17); EXITD.add(s); }
const PCS = []; for (let r = 0; r < 4; r++) for (let k = 0; k < 6; k++) { const g = new THREE.Group(); ESC.add(g); g.position.set(2 + k * 1.1, 0, -1 - r * 1.4); box(0.7, 0.5, 0.08, 0x2a2a30, 1.04, g).position.y = 0.6; box(0.1, 0.35, 0.1, 0x2a2a30, 1.06, g).position.y = 0.18; const s = new THREE.Mesh(new THREE.PlaneGeometry(0.6, 0.4), flat(0x0a1a2a)); s.position.set(0, 0.6, 0.045); g.add(s); g.s = s; PCS.push(g); }
// station 6 (x 60): the museum case ("first cyber weapon"), two shadow figures, the sealed folder
const MUSE = new THREE.Group(); voidS.add(MUSE); MUSE.position.set(60, 0, 0);
box(1.4, 1.0, 1.4, 0x2a2a34, 1.02, MUSE).position.y = 0.5; { const gl = new THREE.Mesh(new THREE.BoxGeometry(1.3, 1.3, 1.3), new THREE.MeshBasicMaterial({ color: 0xbfe8ff, transparent: true, opacity: 0.12, depthWrite: false, toneMapped: false })); gl.position.y = 1.65; MUSE.add(gl); const ed = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.BoxGeometry(1.3, 1.3, 1.3)), new THREE.LineBasicMaterial({ color: 0xdff4ff })); ed.position.y = 1.65; MUSE.add(ed); }
const MSPOT = shaft(MUSE, 1.8, 4.5, 0xfff0c8, 0.14); MSPOT.position.set(0, 3.2, 0); const MPLATE = card('THE FIRST\nCYBER WEAPON', '#ffffff', '#1a1a24', '#ffc83d', 70, 640, 220, 1.5); MPLATE.position.set(0, 3.1, 0.1); MUSE.add(MPLATE);
const SHADOWS = new THREE.Group(); voidS.add(SHADOWS); SHADOWS.position.set(60, 0, -6); const SH1 = bean(0x101018, { skin: 0x101018, hair: 0x101018, outfit: 'suit', accent: 0x101018, pants: 0x101018, shoe: 0x101018, id: 195 }), SH2 = bean(0x101018, { skin: 0x101018, hair: 0x101018, outfit: 'coat', accent: 0x101018, pants: 0x101018, shoe: 0x101018, id: 196, tall: 1.05 });
SHADOWS.add(SH1.g, SH2.g); SH1.eyes.forEach(e => e.e.visible = false); SH2.eyes.forEach(e => e.e.visible = false); SH1.mouth.visible = SH2.mouth.visible = false;
const BACKL = new THREE.Mesh(new THREE.CircleGeometry(2.2, 40), glowMat(0x3de8ff, 1.0)); BACKL.position.set(0, 1.6, -1.2); SHADOWS.add(BACKL);
const QM1 = card('?', '#ffffff', '#c8302e', '#07070c', 110, 160, 160, 0.42), QM2 = QM1.clone(); SHADOWS.add(QM1, QM2);
const REPORT = card('REPORTS:\nUS + ISRAEL', '#ffffff', '#1a1a24', '#ff3b50', 72, 640, 240, 1.7); REPORT.position.set(0, 3.3, 0.2); SHADOWS.add(REPORT);
const FOLDER = new THREE.Group(); voidS.add(FOLDER); FOLDER.position.set(66, 0, 0); { const f = boardMesh(FOLDER, 1.6, 1.15, 640, 460, (c, W, H) => { c.fillStyle = '#d8b878'; rr(c, 8, 40, W - 16, H - 48, 24); c.fill(); c.fillStyle = '#c8a868'; rr(c, 8, 8, 260, 80, 20); c.fill(); c.strokeStyle = '#07070c'; c.lineWidth = 8; rr(c, 8, 40, W - 16, H - 48, 24); c.stroke(); TXT(c, 'WHO BUILT IT?', W / 2, 150, 66, '#111118'); TXT(c, 'TOP SECRET', W / 2, 260, 52, '#8a2a20'); }); f.position.set(0, 1.8, 0); }
const NEVER = stamp('NEVER CONFIRMED', '#ff3b50', 1.8); NEVER.position.set(0, 1.62, 0.08); FOLDER.add(NEVER);
const voidL = new THREE.PointLight(0x9fe8ff, 0, 10, 1.2); voidS.add(voidL);

// ============================ GLOBE (it escapes: infections around the world) ============================
const globeS = mkSet('globe');
await landDots();
const GLOBE = new THREE.Group(); globeS.add(GLOBE); GLOBE.position.set(0, 1.9, 0);
const GMAP = dotMapTex([-180, 180], [-90, 90], 2048, 1024, { step: 12, col: '#2f5a9a', bg: '#06102a' });
const GBALL = new THREE.Mesh(new THREE.SphereGeometry(1.5, 96, 64), new THREE.MeshBasicMaterial({ map: GMAP.T.t, toneMapped: false })); GLOBE.add(GBALL);
{ const am = new THREE.ShaderMaterial({ uniforms: { col: { value: new THREE.Color(0x3de8ff) } }, transparent: true, depthWrite: false, blending: THREE.AdditiveBlending, side: THREE.BackSide, toneMapped: false, vertexShader: 'varying vec3 vN; varying vec3 vV; void main(){ vec4 mv = modelViewMatrix * vec4(position,1.0); vN = normalize(normalMatrix * normal); vV = normalize(-mv.xyz); gl_Position = projectionMatrix * mv; }', fragmentShader: 'uniform vec3 col; varying vec3 vN; varying vec3 vV; void main(){ float f = 1.0 - abs(dot(vN, vV)); float a = pow(f, 2.0) * smoothstep(1.0, 0.85, f); gl_FragColor = vec4(col * a, a); }' }); const at = new THREE.Mesh(new THREE.SphereGeometry(1.58, 64, 48), am); GLOBE.add(at); }
// infection points: weighted to where most were found (Iran first, then India, Indonesia...), random spots on land elsewhere; drawn into the globe texture
const HOTS = [[53, 32, 40], [78, 22, 14], [113, -1, 10], [69, 30, 4], [-95, 38, 3], [10, 50, 3], [105, 15, 4], [-50, -12, 2], [35, 0, 2], [100, 45, 3], [-70, -30, 1], [135, -25, 1]];
const INF = []; { let i = 0; for (const [lo, la, n] of HOTS) for (let k = 0; k < n * 6; k++) { let x, y, tries = 0; do { x = lo + (rnd(i * 7 + tries) - 0.5) * (n > 10 ? 18 : 26); y = la + (rnd(i * 11 + tries + 3) - 0.5) * (n > 10 ? 12 : 18); tries++; } while (!LANDD(x, y) && tries < 30); INF.push([x, y, (k / (n * 6)) * 0.7 + rnd(i) * 0.3 + (lo === 53 ? -0.3 : 0)]); i++; } INF.sort((a, b) => a[2] - b[2]); }
const drawGlobe = q => { const c = GMAP.T.x; c.putImageData(GMAP.base, 0, 0); const n = Math.floor(q * INF.length); for (let i = 0; i < n; i++) { const [lo, la] = INF[i], x = (lo + 180) / 360 * 2048, y = (90 - la) / 180 * 1024; c.fillStyle = 'rgba(255,59,80,0.35)'; c.beginPath(); c.arc(x, y, 14, 0, 7); c.fill(); c.fillStyle = '#ff5a6a'; c.beginPath(); c.arc(x, y, 6, 0, 7); c.fill(); } GMAP.T.t.needsUpdate = true; };
const GCOUNT = boardMesh(globeS, 2.6, 1.3, 780, 390, () => {}); GCOUNT.position.set(0, 4.15, 0.6);
const drawCount = (c, W, H, n, done) => { pill(c, 8, 8, W - 16, H - 16, 'rgba(8,10,22,0.94)', '#ff3b50'); TXT(c, n, W / 2, 140, 130, '#ff5a6a'); TXT(c, 'COMPUTERS', W / 2, 250, 60, '#ffffff'); TXT(c, done ? 'IN OVER 155 COUNTRIES' : ' ', W / 2, 325, 48, '#b8b8c4'); };
const GSTARS = new THREE.Points((() => { const g = new THREE.BufferGeometry(), p = []; for (let i = 0; i < 600; i++) { const a = rnd(i) * 6.28, e = Math.asin(rnd(i + 9) * 2 - 1), r = 30; p.push(Math.cos(a) * r * Math.cos(e), r * Math.sin(e), Math.sin(a) * r * Math.cos(e) - 10); } g.setAttribute('position', new THREE.Float32BufferAttribute(p, 3)); return g; })(), new THREE.PointsMaterial({ color: 0xffffff, size: 2, sizeAttenuation: false })); globeS.add(GSTARS);
const GW = mkWorm(0.5); globeS.add(GW);

// ============================ ROOM (the viewer's room, today, night) ============================
const room = mkSet('room');
mkFloor(room, 7, 6, 0x5a4a5a, 'board', 2);
mkWall(room, 7, 3.2, 0, 1.6, -1.6, 0, 0x3a3a6a); mkWall(room, 6, 3.2, -3, 1.6, 1.2, Math.PI / 2, 0x34346a); mkWall(room, 6, 3.2, 3, 1.6, 1.2, -Math.PI / 2, 0x34346a);
const RDESK = new THREE.Group(); room.add(RDESK); RDESK.position.set(0, 0, -0.55); box(1.6, 0.06, 0.7, 0xe8e0d0, 1.03, RDESK).position.y = 0.76; for (const [a, b2] of [[-0.74, -0.3], [0.74, -0.3], [-0.74, 0.3], [0.74, 0.3]]) box(0.05, 0.74, 0.05, 0x8a8a94, 1.06, RDESK).position.set(a, 0.37, b2);
const LAPTOP = new THREE.Group(); RDESK.add(LAPTOP); LAPTOP.position.set(0.45, 0.79, -0.1); LAPTOP.rotation.y = Math.PI - 0.7; box(0.42, 0.02, 0.3, 0x8a8a94, 1.05, LAPTOP).position.y = 0.01; { const lid = new THREE.Group(); LAPTOP.add(lid); lid.position.set(0, 0.02, -0.15); lid.rotation.x = -0.3; box(0.42, 0.29, 0.015, 0x8a8a94, 1.05, lid).position.y = 0.145; const s = new THREE.Mesh(new THREE.PlaneGeometry(0.38, 0.25), glowMat(0x6a8aff, 1.1)); s.position.set(0, 0.145, 0.009); lid.add(s); }
const RUSB = USB.clone(); room.add(RUSB); RUSB.scale.setScalar(1.6);
const YOU = LOOK.you(); room.add(YOU.g); mkChair(room, 0.0, -1.15, 0, 0x2a2a34);
const RPOST = boardMesh(room, 0.9, 1.2, 360, 480, (c, W, H) => { c.fillStyle = '#1a1030'; c.fillRect(0, 0, W, H); c.fillStyle = '#ff7a3a'; c.beginPath(); c.arc(W / 2, 190, 110, 0, 7); c.fill(); TXT(c, 'NEON', W / 2, 360, 64, '#C6FF3D'); TXT(c, 'NIGHTS', W / 2, 430, 50, '#ffffff'); }); RPOST.position.set(1.3, 1.9, -1.58);
const RLAMP = new THREE.PointLight(0xffb070, 0, 5, 1.4); RLAMP.position.set(0.8, 1.7, 0.3); room.add(RLAMP); const RLED = new THREE.Mesh(new THREE.BoxGeometry(6.8, 0.04, 0.04), glowMat(0xb04aff, 2.2)); RLED.position.set(0, 3.1, -1.56); room.add(RLED); const RLEDL = new THREE.PointLight(0xb04aff, 0, 6, 1.2); RLEDL.position.set(0, 2.8, -1.2); room.add(RLEDL);
const BYES = card('YES', '#111118', '#C6FF3D', '#07070c', 120, 400, 200, 0.8), BNO = card('NO', '#ffffff', '#ff3b50', '#07070c', 120, 400, 200, 0.8); room.add(BYES, BNO);
