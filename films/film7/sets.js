// =====================================================================
// film7 — "Two pizzas. Over one billion dollars." (Bitcoin Pizza Day, 22 May 2010)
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
{ const c = COINF.x; c.fillStyle = '#f5b316'; c.beginPath(); c.arc(128, 128, 128, 0, 7); c.fill(); c.fillStyle = '#ffd25a'; c.beginPath(); c.arc(128, 128, 104, 0, 7); c.fill();
  c.lineWidth = 8; c.strokeStyle = '#b97c08'; c.beginPath(); c.arc(128, 128, 104, 0, 7); c.stroke();
  c.fillStyle = '#b97c08'; c.fillRect(104, 40, 12, 176); c.fillRect(140, 40, 12, 176);
  c.font = '700 170px Space Grotesk, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = '#fff3c4'; c.lineWidth = 10; c.strokeStyle = '#b97c08'; c.strokeText('B', 134, 136); c.fillText('B', 134, 136); COINF.t.needsUpdate = true; }
const COINFACE = new THREE.MeshToonMaterial({ map: COINF.t, gradientMap: ramp });
const COINSIDE = toon(0xd99a0c);
function coin(r = 0.3, parent) { const g = new THREE.Group(); const geo = new THREE.CylinderGeometry(r, r, r * 0.2, 36);
  g.add(new THREE.Mesh(geo, [COINSIDE, COINFACE, COINFACE])); const o = new THREE.Mesh(geo, INK); o.scale.setScalar(1.07); g.add(o); if (parent) parent.add(g); return g; }
// instanced coin mound
function coinMound(parent, N, R, Hh, cx, cz, seed = 0) {
  const geo = new THREE.CylinderGeometry(0.28, 0.28, 0.06, 16);
  const m = new THREE.InstancedMesh(geo, toon(GOLD), N), ink = new THREE.InstancedMesh(geo, INK, N);
  const o = new THREE.Object3D();
  for (let i = 0; i < N; i++) { const r = Math.sqrt(rnd(i + seed)) * R, a = rnd(i * 3 + 1 + seed) * Math.PI * 2;
    const y = Hh * Math.pow(Math.max(0, 1 - r / R), 1.3) + (rnd(i * 7 + seed) - 0.5) * 0.12;
    o.position.set(cx + Math.cos(a) * r, Math.max(0.03, y), cz + Math.sin(a) * r); o.rotation.set((rnd(i * 5 + seed) - 0.5) * 1.4, rnd(i * 11) * 3, (rnd(i * 13 + seed) - 0.5) * 1.4); o.scale.setScalar(1); o.updateMatrix();
    m.setMatrixAt(i, o.matrix); o.scale.setScalar(1.12); o.updateMatrix(); ink.setMatrixAt(i, o.matrix); }
  parent.add(m); parent.add(ink); return m; }

// ---------------- pizza box ----------------
const LIDT = canvasTex(256, 256);
{ const c = LIDT.x; c.fillStyle = '#e9dcbc'; c.fillRect(0, 0, 256, 256); c.strokeStyle = '#c9b48a'; c.lineWidth = 6; c.strokeRect(14, 14, 228, 228);
  c.fillStyle = '#d23a2a'; c.font = '700 64px Space Grotesk, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('PIZZA', 128, 120); c.font = '700 30px Space Grotesk, sans-serif'; c.fillText('HOT & FRESH', 128, 178); LIDT.t.needsUpdate = true; }
function makePizza(parent, r = 0.4) { const g = new THREE.Group(); if (parent) parent.add(g);
  inked(new THREE.CylinderGeometry(r, r, 0.05, 32), toon(0xd9a050), 1.04, g);
  const ch = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.88, r * 0.88, 0.055, 32), toon(0xf7c548)); ch.position.y = 0.005; g.add(ch);
  for (let i = 0; i < 8; i++) { const a = i * 2.4 + 0.3, d = (i % 3 + 1) * r * 0.24; const p = new THREE.Mesh(new THREE.CylinderGeometry(r * 0.12, r * 0.12, 0.06, 14), toon(0xc0392b)); p.position.set(Math.cos(a) * d, 0.012, Math.sin(a) * d); g.add(p); }
  for (let i = 0; i < 6; i++) { const a = i * 1.05, d = r * 0.55; const p = new THREE.Mesh(new THREE.BoxGeometry(r * 0.12, 0.065, r * 0.05), toon(0x3f8a3a)); p.position.set(Math.cos(a) * d, 0.012, Math.sin(a) * d); p.rotation.y = a; g.add(p); }
  return g; }
function makeBox(parent) { const g = new THREE.Group(); if (parent) parent.add(g);
  box(0.9, 0.1, 0.9, 0xe9dcbc, 1.03, g).position.y = 0.05;
  const pz = makePizza(g, 0.4); pz.position.y = 0.11;
  const hinge = new THREE.Group(); hinge.position.set(0, 0.1, -0.45); g.add(hinge);
  const lid = box(0.9, 0.03, 0.9, 0xe9dcbc, 1.03, hinge); lid.position.z = 0.45;
  const top = plane(0.86, 0.86, texMat(LIDT), hinge); top.rotation.x = -Math.PI / 2; top.position.set(0, 0.017, 0.45);
  return { g, hinge, pz }; }
const STEAM = []; function steamSet(parent, n, x, y, z) { const arr = []; for (let i = 0; i < n; i++) { const s = new THREE.Mesh(new THREE.SphereGeometry(0.08, 10, 8), new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.35, depthWrite: false })); parent.add(s); arr.push({ s, x, y, z, i }); } return arr; }
function steamAnim(arr, t) { arr.forEach(({ s, x, y, z, i }) => { const u = (t * 0.5 + i / arr.length) % 1; s.position.set(x + Math.sin(t * 2 + i) * 0.12 + (rnd(i) - 0.5) * 0.4, y + u * 1.1, z + (rnd(i + 5) - 0.5) * 0.3); s.scale.setScalar(0.6 + u * 1.6); s.material.opacity = 0.32 * Math.sin(u * Math.PI); }); }

// ---------------- extra character bits ----------------
function glasses(b) { const g = new THREE.Group(); b.head.add(g);
  for (const sx of [-1, 1]) { const r = new THREE.Mesh(new THREE.TorusGeometry(0.125, 0.022, 8, 24), flat(0x1b1b22)); r.position.set(sx * 0.15, 0.19, 0.47); r.rotation.y = sx * 0.3; g.add(r); }
  const br = new THREE.Mesh(new THREE.BoxGeometry(0.08, 0.02, 0.02), flat(0x1b1b22)); br.position.set(0, 0.2, 0.5); g.add(br); return g; }
function longHair(b, c) { const h = inked(new THREE.SphereGeometry(0.5, 24, 16, 0, Math.PI * 2, 0, Math.PI / 1.7), toon(c), 1.03, b.head); h.position.set(0, 0.06, -0.06); h.scale.set(1.12, 1.0, 1.1);
  const back = inked(new THREE.CapsuleGeometry(0.36, 0.5, 6, 14), toon(c), 1.04, b.head); back.position.set(0, -0.25, -0.24); return back; }
const LASZLO = () => { const b = bean(0x2f8f5b, { hair: 0x5a3a22 }); glasses(b); return b; };   // generic programmer (no likeness)
const TEENB = () => bean(0xd04a3a, { hair: 0x1e1410 });                                       // generic 19-year-old (no likeness)

// =========================== VAULT (cover / reveal / question) ===========================
const VAULT = mkSet('vault');
mkFloor(VAULT, 40, 40, 0x1c1828);
mkWall(VAULT, 40, 16, 0, 8, -9, 0, 0x231b3c);
coinMound(VAULT, 1100, 5.2, 3.6, 0, -5.2, 0); coinMound(VAULT, 300, 2.6, 1.4, -3.8, -2.8, 50); coinMound(VAULT, 300, 2.6, 1.6, 3.9, -3.0, 90);
const PED = new THREE.Group(); VAULT.add(PED);
inked(new THREE.CylinderGeometry(0.75, 0.9, 1.0, 32), toon(0x3a2f5a), 1.03, PED).position.y = 0.5;
inked(new THREE.CylinderGeometry(1.25, 1.25, 0.1, 40), toon(0x5a4a8a), 1.03, PED).position.y = 1.05;
const VB1 = makeBox(PED), VB2 = makeBox(PED); VB1.g.position.set(-0.47, 1.1, 0.05); VB1.g.rotation.y = 0.18; VB2.g.position.set(0.5, 1.1, 0.0); VB2.g.rotation.y = -0.2;
const VSTEAM = steamSet(PED, 10, 0, 1.25, 0.1);
const GOLDL = new THREE.PointLight(0xffb84a, 3.0, 16, 1.2); GOLDL.position.set(0, 4.5, -1.5); VAULT.add(GOLDL);
const PEDL = new THREE.PointLight(0xffe2b0, 2.2, 6, 1.3); PEDL.position.set(0.3, 3.0, 1.8); VAULT.add(PEDL);
// price board (portrait-ish)
const PRICE = canvasTex(760, 520); let priceKey = '';
function drawPrice(n, top = '10,000 BTC') { const key = top + Math.round(n / 1e5); if (key === priceKey) return; priceKey = key; const c = PRICE.x;
  c.fillStyle = '#0c0a14'; c.fillRect(0, 0, 760, 520); c.strokeStyle = '#f5b316'; c.lineWidth = 14; rr(c, 8, 8, 744, 504, 36); c.stroke(); c.textAlign = 'center';
  c.font = '700 76px Space Grotesk, sans-serif'; c.fillStyle = '#ffffff'; c.fillText(top, 380, 112);
  c.font = '700 84px JetBrains Mono, monospace'; c.fillStyle = '#ffd23d'; c.fillText('$' + fmt(n), 380, 270);
  c.font = '700 62px Space Grotesk, sans-serif'; c.fillStyle = '#C6FF3D'; c.fillText(n > 1e9 ? '= 2 PIZZAS' : ' ', 380, 420); PRICE.t.needsUpdate = true; }
drawPrice(1262100000);
const PRICEB = plane(2.4, 1.64, texMat(PRICE), VAULT); PRICEB.position.set(0, 4.6, -2.6);
const RAIN = []; for (let i = 0; i < 40; i++) { const c = coin(0.22, VAULT); RAIN.push({ c, x: (rnd(i) - 0.5) * 5, z: -1.5 - rnd(i + 4) * 3, s: 0.6 + rnd(i + 9) * 0.8, ph: rnd(i + 2) }); }
const VLAS = LASZLO(); VAULT.add(VLAS.g);
const SLICE = new THREE.Group(); { const sh = new THREE.Shape(); sh.moveTo(0, 0); sh.lineTo(-0.16, 0.42); sh.quadraticCurveTo(0, 0.48, 0.16, 0.42); sh.lineTo(0, 0);
  const geo = new THREE.ExtrudeGeometry(sh, { depth: 0.04, bevelEnabled: false }); inked(geo, toon(0xf7c548), 1.05, SLICE);
  for (let i = 0; i < 3; i++) { const p = new THREE.Mesh(new THREE.CylinderGeometry(0.04, 0.04, 0.02, 12), toon(0xc0392b)); p.rotation.x = Math.PI / 2; p.position.set((i - 1) * 0.06, 0.2 + (i % 2) * 0.1, 0.045); SLICE.add(p); }
  const cr = inked(new THREE.CylinderGeometry(0.035, 0.035, 0.34, 10), toon(0xd9a050), 1.08, SLICE); cr.rotation.z = Math.PI / 2; cr.position.set(0, 0.44, 0.02); }
VAULT.add(SLICE);
const KEEPB = labelPlane('KEEP', '#ffd23d', 150, 512, 256, 1.6, 0.8, '#101018', '#f5b316'), EATB = labelPlane('EAT', '#ff6a4a', 150, 512, 256, 1.6, 0.8, '#101018', '#ff6a4a');
VAULT.add(KEEPB); VAULT.add(EATB);

// =========================== STREET (Florida, dusk) ===========================
const STREET = mkSet('street');
mkFloor(STREET, 300, 300, 0x5f8a45);
{ const rd = new THREE.Mesh(new THREE.PlaneGeometry(200, 5), toon(0x3a3a44)); rd.rotation.x = -Math.PI / 2; rd.position.set(0, 0.01, 6); STREET.add(rd);
  for (let i = -40; i < 40; i++) { const d = new THREE.Mesh(new THREE.PlaneGeometry(1.4, 0.15), flat(0xf0e0a0)); d.rotation.x = -Math.PI / 2; d.position.set(i * 3, 0.02, 6); STREET.add(d); }
  const sw = new THREE.Mesh(new THREE.PlaneGeometry(200, 1.6), toon(0xb8b0a0)); sw.rotation.x = -Math.PI / 2; sw.position.set(0, 0.015, 2.9); STREET.add(sw);
  const pathw = new THREE.Mesh(new THREE.PlaneGeometry(1.2, 2.2), toon(0xb8b0a0)); pathw.rotation.x = -Math.PI / 2; pathw.position.set(0, 0.016, 1.1); STREET.add(pathw); }
function palm(parent, x, z, h = 6, lean = 0.2) { const g = new THREE.Group(); g.position.set(x, 0, z); parent.add(g); let y = 0;
  for (let i = 0; i < 8; i++) { const s = inked(new THREE.CylinderGeometry(0.16 - i * 0.008, 0.19 - i * 0.008, h / 8, 10), toon(i % 2 ? 0x8a6a45 : 0x7a5a38), 1.06, g); s.position.set(Math.pow(i / 8, 2) * lean * h, y + h / 16, 0); y += h / 8; }
  const top = new THREE.Group(); top.position.set(lean * h * 0.8, h, 0); g.add(top);
  for (let i = 0; i < 7; i++) { const lf = inked(new THREE.SphereGeometry(0.5, 12, 8), toon(i % 2 ? 0x2f7a3a : 0x3c9446), 1.06, top); lf.scale.set(2.6, 0.18, 0.55); const a = i / 7 * Math.PI * 2; lf.position.set(Math.cos(a) * 1.1, -0.35, Math.sin(a) * 1.1); lf.rotation.set(0, -a, -0.45); }
  return top; }
const PALMS = [];
function house(parent, x, z, col, roof, w = 5, h = 2.8) { const g = new THREE.Group(); g.position.set(x, 0, z); parent.add(g);
  box(w, h, 4, col, 1.02, g).position.set(0, h / 2, -2);
  const rg = new THREE.CylinderGeometry(0.01, 3.2, 1.4, 4, 1); const r = inked(rg, toon(roof), 1.03, g); r.position.set(0, h + 0.7, -2); r.rotation.y = Math.PI / 4; r.scale.set(w / 4.4, 1, 1.0);
  const wins = []; for (const wx of [-1.5, 1.5]) { const wm = plane(1.0, 0.8, flat(0xffd27a), g); wm.position.set(wx, 1.6, 0.015); wins.push(wm); box(1.1, 0.08, 0.1, 0xffffff, 1.05, g).position.set(wx, 1.18, 0.03); }
  return { g, wins }; }
const HOME = house(STREET, 0, 0, 0xf1d9b5, 0x9a4a3a); // Laszlo's house (generic)
const DOORH = new THREE.Group(); DOORH.position.set(-0.45, 0, 0.03); HOME.g.add(DOORH); box(0.9, 1.95, 0.08, 0x2f5f8a, 1.03, DOORH).position.set(0.45, 0.98, 0);
{ const kn = new THREE.Mesh(new THREE.SphereGeometry(0.05, 8, 6), flat(0xe8c547)); kn.position.set(0.8, 1.0, 0.07); DOORH.add(kn); }
const DOORLIGHT = new THREE.PointLight(0xffc070, 0, 4, 1.4); DOORLIGHT.position.set(0, 1.3, 0.8); STREET.add(DOORLIGHT);
house(STREET, -8, -1, 0xbfe0e8, 0x4a6a8a); house(STREET, 8, -1, 0xf0c8d0, 0x7a4a6a); house(STREET, -16, -1, 0xe8e0a8, 0x8a5a3a); house(STREET, 16, -1, 0xc8e8c0, 0x4a7a5a);
house(STREET, -6, 14, 0xe0d0f0, 0x5a4a7a); house(STREET, 4, 14, 0xf8e0c0, 0x9a5a3a); house(STREET, 13, 14, 0xd0e8f8, 0x3a5a7a);
for (const [x, z, h, l] of [[-3.6, 1.2, 6.5, 0.18], [3.8, 1.6, 7.2, -0.15], [-11, 1.5, 6, 0.2], [11.5, 1.0, 6.8, 0.12], [-20, 1.2, 7, -0.1], [20, 1.2, 6.2, 0.2], [-2, 9.5, 6.5, 0.1], [9, 9.5, 7, -0.2], [-12, 9.5, 6.4, 0.15]]) PALMS.push(palm(STREET, x, z, h, l));
const LAMPS = []; for (const x of [-6, 6, -18, 18]) { box(0.1, 3.4, 0.1, 0x3a3a44, 1.1, STREET).position.set(x, 1.7, 3.6); const h = new THREE.Mesh(new THREE.SphereGeometry(0.2, 10, 8), flat(0xfff0b0)); h.position.set(x, 3.45, 3.6); STREET.add(h); }
// delivery car (generic, no logo)
function makeCar(col, sign) { const g = new THREE.Group();
  box(3.0, 0.7, 1.5, col, 1.03, g).position.y = 0.6; box(1.7, 0.6, 1.35, 0xdfe8f0, 1.03, g).position.set(-0.2, 1.2, 0);
  const wheels = []; for (const [x, z] of [[-1, 0.72], [1, 0.72], [-1, -0.72], [1, -0.72]]) { const w = inked(new THREE.CylinderGeometry(0.33, 0.33, 0.22, 16), toon(0x1b1b22), 1.06, g); w.rotation.x = Math.PI / 2; w.position.set(x, 0.33, z); wheels.push(w);
    const hub = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.06, 0.24), flat(0x8a8a96)); w.add(hub); }
  for (const z of [-0.5, 0.5]) { const hl = new THREE.Mesh(new THREE.SphereGeometry(0.12, 10, 8), flat(0xfff6c0)); hl.position.set(1.5, 0.65, z); g.add(hl); }
  if (sign) { box(0.9, 0.35, 0.2, 0xffffff, 1.06, g).position.set(-0.2, 1.68, 0); const s1 = labelPlane('PIZZA', '#d23a2a', 90, 512, 160, 0.84, 0.26); s1.position.set(-0.2, 1.68, 0.11); g.add(s1); const s2 = s1.clone(); s2.position.z = -0.11; s2.rotation.y = Math.PI; g.add(s2); }
  return { g, wheels }; }
const CAR = makeCar(0xd23a2a, true); STREET.add(CAR.g);
const DRIVER = bean(0xd23a2a, { cap: 0xd23a2a }); STREET.add(DRIVER.g); // delivery driver (generic)
const DBOX1 = makeBox(STREET), DBOX2 = makeBox(STREET);
const SLAS = LASZLO(); STREET.add(SLAS.g);
const PEDS = []; for (let i = 0; i < 3; i++) { const b = bean([0x4a7ad0, 0xe8a040, 0x9a5ad0][i], { hair: [0x2a1a10, 0xd8b060, 0x111111][i] }); STREET.add(b.g); PEDS.push(b); }
const CARS2 = []; for (let i = 0; i < 2; i++) { const c = makeCar([0x3a7ad0, 0xe8c547][i], false); STREET.add(c.g); CARS2.push(c); }

// =========================== OFFICE (Laszlo's room, 2010) + SHOP corner ===========================
const OFF = mkSet('office');
mkFloor(OFF, 14, 14, 0x6a4a34);
mkWall(OFF, 14, 5, 0, 2.5, -3, 0, 0x2e3e5e); mkWall(OFF, 14, 5, -3.6, 2.5, 0, Math.PI / 2, 0x34466a); mkWall(OFF, 14, 5, 3.6, 2.5, 0, -Math.PI / 2, 0x34466a);
{ const wn = canvasTex(256, 320); const c = wn.x; const gr = c.createLinearGradient(0, 0, 0, 320); gr.addColorStop(0, '#0d1a3a'); gr.addColorStop(1, '#5a3a6a'); c.fillStyle = gr; c.fillRect(0, 0, 256, 320);
  c.fillStyle = '#fff'; for (let i = 0; i < 40; i++) c.fillRect(rnd(i) * 256, rnd(i + 70) * 200, 2, 2); c.fillStyle = '#f4e8c0'; c.beginPath(); c.arc(190, 70, 22, 0, 7); c.fill();
  c.fillStyle = '#0a0f1e'; c.fillRect(60, 120, 12, 200); c.beginPath(); for (let i = 0; i < 7; i++) { const a = i / 7 * Math.PI * 2; c.ellipse(66 + Math.cos(a) * 34, 120 + Math.sin(a) * 12, 40, 8, a, 0, 7); } c.fill(); c.fillRect(0, 290, 256, 30); wn.t.needsUpdate = true;
  const wp = plane(1.5, 1.85, texMat(wn), OFF); wp.position.set(-1.7, 2.4, -2.98);
  box(1.66, 0.08, 0.1, 0xe8e0d0, 1.05, OFF).position.set(-1.7, 1.47, -2.95); box(1.66, 0.08, 0.1, 0xe8e0d0, 1.05, OFF).position.set(-1.7, 3.33, -2.95); box(0.06, 1.85, 0.08, 0xe8e0d0, 1.05, OFF).position.set(-1.7, 2.4, -2.95); }
// desk (faces the camera), Laszlo sits behind it
box(2.4, 0.08, 1.1, 0x9a6a40, 1.03, OFF).position.set(0, 0.85, 0);
for (const [x, z] of [[-1.1, 0.45], [1.1, 0.45], [-1.1, -0.45], [1.1, -0.45]]) box(0.08, 0.85, 0.08, 0x6a4026, 1.05, OFF).position.set(x, 0.42, z);
const MON = new THREE.Group(); MON.position.set(-0.75, 0.89, 0.05); MON.rotation.y = 0.75; OFF.add(MON); // monitor angled toward him (face stays visible)
box(0.95, 0.65, 0.07, 0x1b1b22, 1.04, MON).position.set(0, 0.55, 0); box(0.1, 0.25, 0.1, 0x2a2a30, 1.05, MON).position.set(0, 0.12, 0); box(0.4, 0.03, 0.3, 0x2a2a30, 1.05, MON).position.set(0, 0.01, 0);
const MSCR = canvasTex(512, 352);
const MONS = plane(0.86, 0.56, texMat(MSCR), MON); MONS.position.set(0, 0.55, -0.04); MONS.rotation.y = Math.PI;
box(0.75, 0.03, 0.25, 0x2a2a30, 1.05, OFF).position.set(0.05, 0.9, 0.2);
const OLAS = LASZLO(); OFF.add(OLAS.g);
box(0.7, 0.08, 0.7, 0x2a2a30, 1.05, OFF).position.set(0, 0.5, -0.95); box(0.7, 0.9, 0.08, 0x2a2a30, 1.05, OFF).position.set(0, 0.95, -1.3);
const SCRGLOW = new THREE.PointLight(0x7ab8ff, 1.2, 3.5, 1.5); SCRGLOW.position.set(-0.4, 1.5, -0.3); OFF.add(SCRGLOW);
const LAMPL = new THREE.PointLight(0xffb060, 2.4, 7, 1.3); LAMPL.position.set(1.3, 2.0, 0.4); OFF.add(LAMPL);
{ const lp = box(0.06, 0.5, 0.06, 0x2a2a30, 1.1, OFF); lp.position.set(1.0, 1.15, -0.2); const lh = inked(new THREE.ConeGeometry(0.2, 0.22, 16, 1, true), toon(0xe8c547, { side: THREE.DoubleSide }), 1.06, OFF); lh.position.set(1.0, 1.45, -0.1); }
const MUG = box(0.12, 0.16, 0.12, 0xf0f0f0, 1.08, OFF); MUG.position.set(0.7, 0.97, 0.25);
// PC tower with a window: glowing graphics card + spinning fans
const PC = new THREE.Group(); PC.position.set(1.65, 0, 0.6); PC.rotation.y = -0.35; OFF.add(PC);
box(0.55, 1.1, 1.0, 0x22222a, 1.03, PC).position.y = 0.55;
plane(0.02, 0.02, flat(0x000000), PC);
const PCWIN = plane(0.45, 0.85, new THREE.MeshBasicMaterial({ color: 0x0a0a14, toneMapped: false }), PC); PCWIN.position.set(0, 0.6, 0.505);
const GPU = new THREE.Group(); GPU.position.set(0, 0.5, 0.56); PC.add(GPU);
box(0.4, 0.18, 0.1, 0x3a3a48, 1.04, GPU); const GPUFANS = [];
for (const x of [-0.1, 0.1]) { const f = new THREE.Group(); f.position.set(x, 0, 0.06); GPU.add(f); const ring = new THREE.Mesh(new THREE.TorusGeometry(0.075, 0.01, 6, 20), flat(0x7ab8ff)); f.add(ring);
  for (let i = 0; i < 5; i++) { const bl = new THREE.Mesh(new THREE.BoxGeometry(0.065, 0.025, 0.005), flat(0x9a9aaa)); bl.position.x = 0.035; const pv = new THREE.Group(); pv.rotation.z = i * 1.256; pv.add(bl); bl.rotation.x = 0.4; f.add(pv); } GPUFANS.push(f); }
const GPULED = plane(0.36, 0.02, flat(0x7dff3a), GPU); GPULED.position.set(0, -0.075, 0.056);
const GPUGLOW = new THREE.PointLight(0x7dff3a, 0, 1.6, 1.5); GPUGLOW.position.set(0, 0.55, 0.8); PC.add(GPUGLOW);
const MINED = []; for (let i = 0; i < 8; i++) MINED.push(coin(0.06, PC));
// wall calendar (portrait, page flips)
const CAL = canvasTex(400, 520); let calKey = -1;
function drawCal(day) { if (day === calKey) return; calKey = day; const c = CAL.x; c.fillStyle = '#f8f4ea'; c.fillRect(0, 0, 400, 520); c.fillStyle = '#d23a2a'; c.fillRect(0, 0, 400, 130);
  c.textAlign = 'center'; c.fillStyle = '#fff'; c.font = '700 80px Space Grotesk, sans-serif'; c.fillText('MAY', 200, 98); c.fillStyle = '#1b1b22'; c.font = '700 260px Space Grotesk, sans-serif'; c.fillText(String(day), 200, 380);
  c.font = '700 44px Space Grotesk, sans-serif'; c.fillStyle = '#7a7a88'; c.fillText('2010', 200, 480); CAL.t.needsUpdate = true; }
drawCal(18);
const CALB = plane(0.8, 1.04, texMat(CAL), OFF); CALB.position.set(1.4, 2.35, -2.97);
const CALP = new THREE.Group(); CALP.position.set(1.4, 2.87, -2.96); OFF.add(CALP); const CALPAGE = plane(0.8, 1.04, new THREE.MeshBasicMaterial({ color: 0xf8f4ea, side: THREE.DoubleSide, toneMapped: false }), CALP); CALPAGE.position.y = -0.52;
// shop corner (x=20): counter, register, cashier
const SHOP = new THREE.Group(); SHOP.position.set(20, 0, 0); OFF.add(SHOP);
mkFloor(SHOP, 12, 12, 0xd8d0c0); mkWall(SHOP, 12, 5, 0, 2.5, -3, 0, 0x3a7a6a);
for (let i = 0; i < 4; i++) for (let j = 0; j < 3; j++) { box(1.4, 0.06, 0.4, 0x8a6a45, 1.04, SHOP).position.set(-2.4 + i * 1.6, 1.4 + j * 0.7, -2.75); for (let k = 0; k < 4; k++) box(0.22, 0.3 + rnd(i * 9 + j * 3 + k) * 0.2, 0.22, [0xd23a2a, 0xe8c547, 0x3a7ad0, 0x7dbf4a, 0xf0f0f0][(i + j + k) % 5], 1.05, SHOP).position.set(-2.9 + i * 1.6 + k * 0.32, 1.6 + j * 0.7, -2.72); }
box(3.2, 1.0, 0.9, 0xc85a3a, 1.03, SHOP).position.set(0, 0.5, 0); box(3.3, 0.06, 1.0, 0xe8e0d0, 1.04, SHOP).position.set(0, 1.03, 0);
box(0.6, 0.35, 0.45, 0x2a2a30, 1.04, SHOP).position.set(-0.8, 1.24, -0.1); const REGS = plane(0.45, 0.2, flat(0x7dff3a), SHOP); REGS.position.set(-0.8, 1.33, 0.13);
const SIGN = labelPlane('BITCOIN?\nNO.', '#ff3b30', 96, 512, 300, 0.95, 0.56, '#101018'); SIGN.position.set(0.5, 2.3, -0.3); SHOP.add(SIGN);

const CASHIER = bean(0x3a9a7a, { hair: 0xc87a3a }); SHOP.add(CASHIER.g);
const SHOPCOIN = coin(0.22, SHOP); const SHOPHAND = inked(new THREE.SphereGeometry(0.12, 12, 10), toon(SKIN), 1.1, SHOP);

// =========================== FORUM (cyber void) ===========================
const FORUM = mkSet('forum');
{ const g = new THREE.GridHelper(80, 80, 0x2a5a3a, 0x1a3a2a); FORUM.add(g); }
const FPART = []; for (let i = 0; i < 26; i++) { const c = coin(0.12 + rnd(i) * 0.1, FORUM); FPART.push({ c, x: (rnd(i + 1) - 0.5) * 12, y: rnd(i + 2) * 8, z: -3 - rnd(i + 3) * 8 }); }
function postTex(lines, meta, color = '#ffffff') { const T = canvasTex(720, 900); T.lines = lines; T.meta = meta; T.color = color; T.key = ''; return T; }
function drawPost(T, k, t) { const n = Math.floor(k * 200); const key = n + '_' + (Math.floor(t * 3) % 2); if (key === T.key) return; T.key = key; const c = T.x;
  c.fillStyle = '#10141f'; c.fillRect(0, 0, 720, 900); c.fillStyle = '#1e2a44'; c.fillRect(0, 0, 720, 120); c.strokeStyle = '#3a5a9a'; c.lineWidth = 12; rr(c, 6, 6, 708, 888, 30); c.stroke();
  c.textAlign = 'left'; c.fillStyle = '#9ab8ff'; c.font = '700 40px Space Grotesk, sans-serif'; c.fillText('BITCOIN FORUM', 40, 76);
  c.fillStyle = '#e8c547'; c.beginPath(); c.arc(80, 200, 42, 0, 7); c.fill(); c.fillStyle = '#1b1b22'; c.font = '700 46px Space Grotesk, sans-serif'; c.textAlign = 'center'; c.fillText('L', 80, 216);
  c.textAlign = 'left'; c.fillStyle = '#ffffff'; c.font = '700 44px Space Grotesk, sans-serif'; c.fillText('laszlo', 140, 196); c.fillStyle = '#9a9aa6'; c.font = '500 30px JetBrains Mono, monospace'; c.fillText(T.meta, 140, 238);
  let used = 0; c.font = '700 58px Space Grotesk, sans-serif';
  T.lines.forEach((ln, i) => { const show = ln[0].slice(0, Math.max(0, n - used)); used += ln[0].length; c.fillStyle = ln[1] || T.color; c.fillText(show, 44, 350 + i * 78); });
  if (Math.floor(t * 3) % 2 && n < used + 5) { c.fillStyle = '#C6FF3D'; c.fillRect(44, 350 + (T.lines.length) * 78 - 50, 26, 54); }
  T.t.needsUpdate = true; }
const POSTT = postTex([["I'll pay"], ['10,000 bitcoins', '#ffd23d'], ['for a couple'], ['of pizzas..', '#ff8a5a'], ['like maybe'], ['2 large ones']], 'May 18, 2010');
const POSTB = plane(3.0, 3.75, texMat(POSTT), FORUM); POSTB.position.set(0, 2.6, 0);
const REPT = postTex([['So nobody'], ['wants to buy'], ['me pizza?'], ['Is the bitcoin'], ['amount I\'m'], ['offering too low?', '#ff6a4a']], 'May 21, 2010');
const REPB = plane(3.0, 3.75, texMat(REPT), FORUM); REPB.position.set(9, 2.6, 0);
// giant coin + price tag
const BIGC = coin(0.95, FORUM); BIGC.position.set(-9, 3.2, 0);
const TAG = labelPlane('$0.004', '#ffd23d', 130, 640, 240, 2.2, 0.82, '#101018', '#f5b316'); TAG.position.set(-9, 1.75, 0.6); FORUM.add(TAG);
const LESS1 = labelPlane('LESS THAN\n1 CENT', '#ff3b30', 96, 640, 300, 2.0, 0.94, '#101018', '#ff3b30'); LESS1.position.set(-9, 4.45, 0.7); FORUM.add(LESS1);
// balance scale (swap)
const SCALE = new THREE.Group(); SCALE.position.set(18, 0, 0); FORUM.add(SCALE);
inked(new THREE.CylinderGeometry(0.12, 0.2, 3.0, 16), toon(0x8a8a9a), 1.05, SCALE).position.y = 1.5;
inked(new THREE.CylinderGeometry(0.7, 0.8, 0.2, 24), toon(0x5a5a6a), 1.04, SCALE).position.y = 0.1;
const BEAM = new THREE.Group(); BEAM.position.y = 3.0; SCALE.add(BEAM); box(2.7, 0.12, 0.16, 0xb0b0c0, 1.04, BEAM);
const PANS = []; for (const sx of [-1, 1]) { const h = new THREE.Group(); h.position.x = sx * 1.25; BEAM.add(h);
  const rope = new THREE.Mesh(new THREE.CylinderGeometry(0.015, 0.015, 1.2, 6), flat(0x9a9aaa)); rope.position.y = -0.6; h.add(rope);
  const pan = inked(new THREE.CylinderGeometry(0.62, 0.46, 0.12, 24), toon(0xb0b0c0), 1.04, h); pan.position.y = -1.25; PANS.push({ h, pan }); }
const PANCOINS = new THREE.Group(); PANS[0].h.add(PANCOINS); PANCOINS.position.y = -1.18;
for (let i = 0; i < 26; i++) { const c = coin(0.18, PANCOINS); const lv = Math.floor(i / 8); c.position.set((rnd(i) - 0.5) * 0.75 * (1 - lv * 0.25), 0.05 + lv * 0.13 + rnd(i + 3) * 0.04, (rnd(i + 7) - 0.5) * 0.6 * (1 - lv * 0.25)); c.rotation.set((rnd(i + 2) - 0.5) * 0.4, 0, (rnd(i + 4) - 0.5) * 0.4); }
const PB1 = makeBox(PANS[1].h), PB2 = makeBox(PANS[1].h); PB1.g.position.set(0, -1.18, 0); PB2.g.position.set(0.02, -1.04, 0.0); PB2.g.rotation.y = 0.2; PB1.g.scale.setScalar(0.72); PB2.g.scale.setScalar(0.72);
const L10K = labelPlane('10,000 BTC', '#ffd23d', 88, 640, 160, 1.4, 0.35, '#101018', '#f5b316'); L10K.position.set(-0.82, 3.45, 0.5); SCALE.add(L10K);
const L2P = labelPlane('2 PIZZAS', '#ff8a5a', 88, 640, 160, 1.4, 0.35, '#101018', '#ff8a5a'); L2P.position.set(0.82, 3.45, 0.5); SCALE.add(L2P);
const L41 = labelPlane('= $41', '#C6FF3D', 150, 640, 240, 2.1, 0.79, '#101018', '#C6FF3D'); L41.position.set(0, 4.35, 0.3); SCALE.add(L41);

// =========================== TEEN ROOM (California, sunny) ===========================
const TEEN = mkSet('teen');
mkFloor(TEEN, 14, 14, 0x9a7a5a);
mkWall(TEEN, 14, 5, 0, 2.5, -3, 0, 0xe8a070); mkWall(TEEN, 14, 5, -3.2, 2.5, 0, Math.PI / 2, 0xf0b080); mkWall(TEEN, 14, 5, 3.2, 2.5, 0, -Math.PI / 2, 0xf0b080);
{ const wn = canvasTex(320, 256); const c = wn.x; const gr = c.createLinearGradient(0, 0, 0, 256); gr.addColorStop(0, '#5ab0f0'); gr.addColorStop(1, '#ffd8a0'); c.fillStyle = gr; c.fillRect(0, 0, 320, 256);
  c.fillStyle = '#ffe070'; c.beginPath(); c.arc(240, 80, 34, 0, 7); c.fill(); c.fillStyle = '#4a7a4a'; c.fillRect(0, 210, 320, 46); c.fillStyle = '#3a2a1a'; c.fillRect(70, 90, 10, 130); c.fillStyle = '#2f7a3a';
  for (let i = 0; i < 7; i++) { const a = i / 7 * Math.PI * 2; c.beginPath(); c.ellipse(75 + Math.cos(a) * 30, 90 + Math.sin(a) * 10, 38, 9, a, 0, 7); c.fill(); } wn.t.needsUpdate = true;
  const wp = plane(1.9, 1.5, texMat(wn), TEEN); wp.position.set(0.6, 2.4, -2.98); box(2.0, 0.08, 0.1, 0xffffff, 1.05, TEEN).position.set(0.6, 1.62, -2.95); box(2.0, 0.08, 0.1, 0xffffff, 1.05, TEEN).position.set(0.6, 3.18, -2.95); }
for (const [x, y, c] of [[-1.9, 2.6, 0x3a7ad0], [-1.0, 2.9, 0xd23a2a], [2.4, 2.5, 0x7dbf4a]]) { const p = plane(0.6, 0.85, flat(c), TEEN); p.position.set(x, y, -2.97); const q = plane(0.42, 0.3, flat(0xffffff), TEEN); q.position.set(x, y + 0.15, -2.96); }
box(2.2, 0.45, 1.3, 0x4a5ad0, 1.02, TEEN).position.set(-0.6, 0.25, -1.6); box(0.9, 0.18, 0.5, 0xf0f0f0, 1.04, TEEN).position.set(-1.35, 0.55, -2.0);
const TBOY = TEENB(); TEEN.add(TBOY.g);
const PHONE = new THREE.Group(); TEEN.add(PHONE); box(0.16, 0.3, 0.025, 0x1b1b22, 1.06, PHONE); const PHS = plane(0.14, 0.26, flat(0x7ab8ff), PHONE); PHS.position.z = 0.014;
const SUNL = new THREE.PointLight(0xffd8a0, 2.4, 8, 1.2); SUNL.position.set(0.6, 2.5, -1.8); TEEN.add(SUNL);
// big phone insert (x=12): order screen
const ORD = canvasTex(400, 760); let ordKey = '';
function drawOrder(k) { const key = Math.round(k * 20); if (key === ordKey) return; ordKey = key; const c = ORD.x;
  c.fillStyle = '#f8f4ea'; c.fillRect(0, 0, 400, 760); c.fillStyle = '#d23a2a'; c.fillRect(0, 0, 400, 120); c.textAlign = 'center';
  c.fillStyle = '#fff'; c.font = '700 54px Space Grotesk, sans-serif'; c.fillText('ORDER', 200, 80);
  c.fillStyle = '#1b1b22'; c.font = '700 58px Space Grotesk, sans-serif'; c.fillText('2 LARGE', 200, 220); c.fillText('PIZZAS', 200, 290);
  c.font = '700 120px JetBrains Mono, monospace'; c.fillStyle = '#d23a2a'; c.fillText('$25', 200, 440);
  c.font = '700 34px Space Grotesk, sans-serif'; c.fillStyle = '#5a5a66'; c.fillText('DELIVER TO:', 200, 530); c.fillStyle = '#1b1b22'; c.font = '700 48px Space Grotesk, sans-serif'; c.fillText('FLORIDA', 200, 585);
  const done = k > 0.6; c.fillStyle = done ? '#2f9a4a' : '#2a6ad0'; rr(c, 50, 640, 300, 90, 45); c.fill(); c.fillStyle = '#fff'; c.font = '700 46px Space Grotesk, sans-serif'; c.fillText(done ? 'ORDERED!' : 'PAY', 200, 700); ORD.t.needsUpdate = true; }
drawOrder(0);
const BIGPH = new THREE.Group(); BIGPH.position.set(12, 1.6, 0); TEEN.add(BIGPH);
box(1.15, 2.1, 0.1, 0x1b1b22, 1.03, BIGPH); const BIGPHS = plane(1.0, 1.9, texMat(ORD), BIGPH); BIGPHS.position.z = 0.056;
const THUMB = inked(new THREE.SphereGeometry(0.16, 12, 10), toon(SKIN), 1.1, BIGPH); THUMB.scale.set(1, 1.6, 1);
const HANDP = inked(new THREE.SphereGeometry(0.34, 14, 12), toon(SKIN), 1.06, BIGPH); HANDP.position.set(0.15, -1.05, -0.1); HANDP.scale.set(1.8, 1.1, 0.8);
{ const bg = plane(12, 10, flat(0xe8a070), TEEN); bg.position.set(12, 2, -2); }

// =========================== CHART (price tower) ===========================
const CHART = mkSet('chart');
mkFloor(CHART, 400, 400, 0x0a0a16);
const CITY = []; for (let i = 0; i < 60; i++) { const a = rnd(i) * Math.PI * 2, r = 9 + rnd(i + 5) * 22, h = 2 + rnd(i + 9) * 9;
  const b = box(1.6 + rnd(i + 3) * 1.4, h, 1.6 + rnd(i + 4), 0x1a1a2e, 1.02, CHART); b.position.set(Math.cos(a) * r, h / 2, Math.sin(a) * r - 6);
  for (let j = 0; j < 4; j++) { const w = plane(0.25, 0.35, flat(rnd(i * 7 + j) > 0.4 ? 0xffd27a : 0x3a3a5a), CHART); w.position.set(Math.cos(a) * r + (rnd(i + j) - 0.5) * 0.8, 1 + rnd(i * 3 + j) * (h - 1.5), Math.sin(a) * r - 6 + 0.82 + rnd(i + 4) * 0.5); } }
const TOWER = inked(new THREE.CylinderGeometry(0.08, 0.08, 34, 8), flat(0xC6FF3D), 1.3, CHART); TOWER.position.set(0, 17, 0);
const LEVELS = [[0.6, '$0.004', '2010'], [7, '$1', '2011'], [15, '$1,000', '2013'], [27, '$126,000', 'OCT 2025']];
const LVL = LEVELS.map(([y, p, yr], i) => { const g = new THREE.Group(); g.position.y = y; CHART.add(g);
  const ring = new THREE.Mesh(new THREE.TorusGeometry(1.2, 0.06, 8, 40), flat(0x3a3a5a)); ring.rotation.x = Math.PI / 2; g.add(ring);
  const lb = labelPlane(p + '\n' + yr, i === 3 ? '#ffd23d' : '#ffffff', i === 3 ? 120 : 130, 760, 340, i === 3 ? 2.5 : 2.2, i === 3 ? 1.12 : 0.98, '#101018', '#3a3a5a'); lb.position.set(i % 2 ? -1.55 : 1.55, 0.6, 0.2); g.add(lb);
  return { g, ring, lb, y }; });
const ROCKET = new THREE.Group(); CHART.add(ROCKET); const RC = coin(0.75, ROCKET); RC.rotation.x = Math.PI / 2;
const FLAME = []; for (let i = 0; i < 3; i++) { const f = new THREE.Mesh(new THREE.ConeGeometry(0.35 - i * 0.09, 1.4 - i * 0.3, 12), flat([0xff6a2a, 0xffb02a, 0xfff2a0][i])); f.rotation.x = Math.PI; f.position.set(0, -1.3 + i * 0.12, 0.0); ROCKET.add(f); FLAME.push(f); }
const TRAIL = []; for (let i = 0; i < 24; i++) { const c = coin(0.12, CHART); TRAIL.push(c); }
const FIRE = []; for (let i = 0; i < 4; i++) { const g = new THREE.Group(); CHART.add(g); const parts = []; for (let j = 0; j < 18; j++) { const s = new THREE.Mesh(new THREE.SphereGeometry(0.09, 8, 6), flat([0xffd23d, 0xC6FF3D, 0xff6a4a, 0x7ab8ff][i])); g.add(s); parts.push(s); } FIRE.push({ g, parts }); }

// =========================== ROAD (road trip) ===========================
const ROAD = mkSet('road');
mkFloor(ROAD, 600, 600, 0xd9a066);
const ROADT = canvasTex(64, 512); { const c = ROADT.x; c.fillStyle = '#3a3a44'; c.fillRect(0, 0, 64, 512); c.fillStyle = '#f0e0a0'; c.fillRect(28, 0, 8, 256); ROADT.t.wrapS = ROADT.t.wrapT = THREE.RepeatWrapping; ROADT.t.repeat.set(1, 30); ROADT.t.needsUpdate = true; }
const RD = new THREE.Mesh(new THREE.PlaneGeometry(4.5, 400), new THREE.MeshToonMaterial({ map: ROADT.t, gradientMap: ramp })); RD.rotation.x = -Math.PI / 2; RD.rotation.z = Math.PI / 2; RD.position.y = 0.02; ROAD.add(RD);
const MESAS = []; for (let i = 0; i < 16; i++) { const r = 3 + rnd(i) * 5, h = 3 + rnd(i + 3) * 6; const m = inked(new THREE.CylinderGeometry(r * 0.8, r, h, 10), toon([0xb8563a, 0xc8703f, 0xa84a32][i % 3]), 1.02, ROAD); MESAS.push({ m, x: -150 + i * 20 + rnd(i + 1) * 8, z: -22 - rnd(i + 2) * 30, h }); }
const CACTI = []; for (let i = 0; i < 24; i++) { const g = new THREE.Group(); ROAD.add(g); inked(new THREE.CapsuleGeometry(0.22, 1.4, 6, 10), toon(0x3c8a46), 1.08, g).position.y = 0.9;
  const arm = inked(new THREE.CapsuleGeometry(0.13, 0.5, 6, 8), toon(0x3c8a46), 1.1, g); arm.position.set(0.32, 1.2, 0); CACTI.push({ g, x: -120 + i * 10 + rnd(i) * 5, z: (rnd(i + 8) > 0.5 ? 1 : -1) * (6.5 + rnd(i + 3) * 8) }); }
const SUN = new THREE.Mesh(new THREE.CircleGeometry(14, 40), flat(0xffd070)); SUN.position.set(40, 22, -200); ROAD.add(SUN);
const RCAR = new THREE.Group(); ROAD.add(RCAR);
box(3.4, 0.6, 1.7, 0x2fa8a0, 1.03, RCAR).position.y = 0.6; { const ws = new THREE.Mesh(new THREE.BoxGeometry(0.06, 0.4, 1.5), new THREE.MeshBasicMaterial({ color: 0xbfe8f8, transparent: true, opacity: 0.25, toneMapped: false })); ws.position.set(0.7, 1.1, 0); RCAR.add(ws); }
const RWHEELS = []; for (const [x, z] of [[-1.1, 0.8], [1.1, 0.8], [-1.1, -0.8], [1.1, -0.8]]) { const w = inked(new THREE.CylinderGeometry(0.36, 0.36, 0.22, 16), toon(0x1b1b22), 1.06, RCAR); w.rotation.x = Math.PI / 2; w.position.set(x, 0.36, z); RWHEELS.push(w); const hub = new THREE.Mesh(new THREE.BoxGeometry(0.44, 0.06, 0.24), flat(0x8a8a96)); w.add(hub); }
const RBOY = TEENB(); RCAR.add(RBOY.g); const RGF = bean(0x9a4ad0, {}); const GFHAIR = longHair(RGF, 0x3a2414); RCAR.add(RGF.g);
const BAGS = box(0.6, 0.4, 0.5, 0xe8c547, 1.05, RCAR); BAGS.position.set(-1.3, 1.05, 0.2); box(0.5, 0.35, 0.45, 0x8a4ad0, 1.05, RCAR).position.set(-1.35, 1.1, -0.35);
const DUST = []; for (let i = 0; i < 10; i++) { const s = new THREE.Mesh(new THREE.SphereGeometry(0.25, 8, 6), new THREE.MeshBasicMaterial({ color: 0xe8c090, transparent: true, opacity: 0.4, depthWrite: false })); ROAD.add(s); DUST.push(s); }
