
// =====================================================================
// film4 — "He stopped it for $10" (WannaCry kill switch, 12 May 2017)
// =====================================================================
const box = (w, h, d, c, k = 1.02, parent) => inked(new THREE.BoxGeometry(w, h, d), toon(c), k, parent);
function screenTex(w, h) { const T = canvasTex(w, h); return T; }
function rr(c, x, y, w, h, r) { c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); }
const ADDR = 'iuqerfsodp9ifjaposdfjhgosurijfaewrwergwea.com';

// ---------- screen textures ----------
const NORM = screenTex(512, 320);
{ const c = NORM.x; c.fillStyle = '#e8f1f8'; c.fillRect(0, 0, 512, 320); c.fillStyle = '#2b6cb0'; c.fillRect(0, 0, 512, 46);
  c.fillStyle = '#fff'; c.font = '700 26px Space Grotesk, sans-serif'; c.fillText('PATIENT RECORDS', 18, 32);
  for (let i = 0; i < 7; i++) { c.fillStyle = i % 2 ? '#d5e2ee' : '#c4d6e6'; c.fillRect(18, 66 + i * 34, 476, 26); c.fillStyle = '#7a93ab'; c.fillRect(28, 75 + i * 34, 90 + (i * 37) % 120, 8); c.fillRect(260, 75 + i * 34, 60 + (i * 53) % 140, 8); }
  NORM.t.needsUpdate = true; }
const RANSOM = screenTex(1024, 640); let ransomKey = '';
function drawRansom(sec) {
  const s = Math.max(0, Math.floor(sec)); const key = '' + s; if (key === ransomKey) return; ransomKey = key;
  const c = RANSOM.x; const g = c.createLinearGradient(0, 0, 0, 640); g.addColorStop(0, '#c8141c'); g.addColorStop(1, '#7a0a10'); c.fillStyle = g; c.fillRect(0, 0, 1024, 640);
  // padlock
  c.save(); c.translate(190, 330); c.fillStyle = '#fff'; c.strokeStyle = '#fff'; c.lineWidth = 34; c.beginPath(); c.arc(0, -70, 78, Math.PI, 0); c.stroke();
  rr(c, -120, -70, 240, 190, 22); c.fill(); c.fillStyle = '#c8141c'; c.beginPath(); c.arc(0, 10, 26, 0, 7); c.fill(); c.fillRect(-11, 10, 22, 60); c.restore();
  c.fillStyle = '#fff'; c.font = '700 64px Space Grotesk, sans-serif'; c.fillText('YOUR FILES', 380, 150); c.fillText('ARE LOCKED', 380, 220);
  c.fillStyle = '#ffd23d'; c.font = '700 50px Space Grotesk, sans-serif'; c.fillText('Pay $300 in bitcoin', 380, 300);
  const fmt = (d) => { const r = Math.max(0, d * 86400 - s); const dd = Math.floor(r / 86400), hh = Math.floor(r % 86400 / 3600), mm = Math.floor(r % 3600 / 60), ss = Math.floor(r % 60); return `${dd}d ${String(hh).padStart(2, '0')}:${String(mm).padStart(2, '0')}:${String(ss).padStart(2, '0')}`; };
  c.fillStyle = 'rgba(0,0,0,0.35)'; rr(c, 370, 340, 610, 230, 18); c.fill();
  c.fillStyle = '#ffb0b0'; c.font = '600 30px Inter, sans-serif'; c.fillText('Price doubles in', 396, 386); c.fillText('Files deleted in', 396, 486);
  c.fillStyle = '#fff'; c.font = '700 52px Space Grotesk, sans-serif'; c.fillText(fmt(3), 396, 444); c.fillText(fmt(7), 396, 544);
  RANSOM.t.needsUpdate = true;
}
drawRansom(0);
const CODE = screenTex(640, 400); let codeKey = '';
function drawCode(scroll, hi) {
  const key = Math.floor(scroll * 4) + '|' + hi; if (key === codeKey) return; codeKey = key; const c = CODE.x;
  c.fillStyle = '#0b1016'; c.fillRect(0, 0, 640, 400); c.font = '500 19px JetBrains Mono, monospace';
  const off = (scroll * 4) % 1;
  for (let i = -1; i < 17; i++) { const n = i + Math.floor(scroll * 4); const y = 28 + (i - off + 0) * 24;
    c.fillStyle = '#3a4a5a'; c.fillText(String(100 + n), 10, y);
    c.fillStyle = ['#7fd3ff', '#c6ff3d', '#e0e0e0', '#ffb86b'][Math.floor(rnd(n) * 4)]; c.fillRect(64 + rnd(n + 3) * 40, y - 13, 80 + rnd(n + 5) * 380, 12); }
  if (hi > 0) { c.fillStyle = `rgba(198,255,61,${0.25 * hi})`; c.fillRect(0, 180, 640, 46); c.fillStyle = '#c6ff3d'; c.font = '700 15px JetBrains Mono, monospace'; c.fillText('connect("' + ADDR + '")', 14, 209); }
  CODE.t.needsUpdate = true;
}
const BUY = screenTex(640, 400); let buyKey = '';
function drawBuy(k) { // k: 0 typing -> 1 bought
  const key = Math.floor(k * 30); if (key === buyKey) return; buyKey = key; const c = BUY.x;
  c.fillStyle = '#f4f6fa'; c.fillRect(0, 0, 640, 400); c.fillStyle = '#1e2a3a'; c.fillRect(0, 0, 640, 54); c.fillStyle = '#fff'; c.font = '700 26px Space Grotesk, sans-serif'; c.fillText('Register a web address', 20, 36);
  c.fillStyle = '#fff'; c.strokeStyle = '#9aa8ba'; c.lineWidth = 3; rr(c, 20, 80, 600, 60, 10); c.fill(); c.stroke();
  const n = Math.floor(ADDR.length * clamp(k / 0.35)); c.fillStyle = '#111'; c.font = '500 15px JetBrains Mono, monospace'; c.fillText(ADDR.slice(0, n) + (k < 0.35 && Math.floor(k * 20) % 2 ? '|' : ''), 32, 116);
  if (k > 0.35) { c.fillStyle = '#18a058'; c.font = '700 30px Space Grotesk, sans-serif'; c.fillText('✓ AVAILABLE', 24, 190); c.fillStyle = '#111'; c.font = '700 64px Space Grotesk, sans-serif'; c.fillText('$10.69', 24, 270); }
  const bought = k > 0.7; c.fillStyle = bought ? '#18a058' : '#c6ff3d'; rr(c, 330, 205, 280, 90, 16); c.fill(); c.fillStyle = '#0b0b10'; c.font = '700 44px Space Grotesk, sans-serif'; c.textAlign = 'center'; c.fillText(bought ? 'BOUGHT ✓' : 'BUY', 470, 266); c.textAlign = 'left';
  BUY.t.needsUpdate = true;
}
const MAP = screenTex(640, 400); let mapKey = '';
const DOTS = []; for (let i = 0; i < 260; i++) { // land-ish blobs, no continent outlines: clustered points
  const cl = [[150, 120], [200, 230], [330, 110], [360, 200], [470, 140], [520, 270], [300, 290]][i % 7]; DOTS.push([cl[0] + (rnd(i) - 0.5) * 120, cl[1] + (rnd(i + 7) - 0.5) * 80, rnd(i + 11)]); }
function drawMap(k, stopped) {
  const key = Math.floor(k * 40) + '|' + stopped; if (key === mapKey) return; mapKey = key; const c = MAP.x;
  c.fillStyle = '#06121c'; c.fillRect(0, 0, 640, 400); c.strokeStyle = '#123247'; c.lineWidth = 1;
  for (let x = 0; x < 640; x += 40) { c.beginPath(); c.moveTo(x, 40); c.lineTo(x, 400); c.stroke(); } for (let y = 40; y < 400; y += 40) { c.beginPath(); c.moveTo(0, y); c.lineTo(640, y); c.stroke(); }
  c.fillStyle = '#c6ff3d'; c.font = '700 24px Space Grotesk, sans-serif'; c.fillText('INFECTION TRACKER', 16, 28); c.fillStyle = '#ff5050'; c.textAlign = 'right'; c.fillText(Math.floor(k * 9000 + 1000).toLocaleString('en-US') + ' hits', 624, 28); c.textAlign = 'left';
  DOTS.forEach(([x, y, r]) => { if (r > k) return; c.fillStyle = stopped ? '#ffd23d' : '#ff3b30'; c.beginPath(); c.arc(x, y, 4 + r * 3, 0, 7); c.fill(); });
  MAP.t.needsUpdate = true;
}
function monitor(parent, w, h, tex) { // returns {g, scr}
  const g = new THREE.Group(); parent.add(g);
  box(w + 0.08, h + 0.08, 0.06, 0x1b1d24, 1.03, g);
  const scr = new THREE.Mesh(new THREE.PlaneGeometry(w, h), new THREE.MeshBasicMaterial({ map: tex.t, toneMapped: false })); scr.position.z = 0.035; g.add(scr);
  box(0.08, h * 0.5, 0.08, 0x1b1d24, 1.05, g).position.set(0, -h * 0.6, -0.06);
  box(w * 0.35, 0.03, 0.25, 0x1b1d24, 1.05, g).position.set(0, -h * 0.85, -0.02);
  return { g, scr };
}

// ---------- WARD (hospital interior) ----------
const ward = mkSet('ward');
{ const fl = new THREE.Mesh(new THREE.PlaneGeometry(40, 40), toon(0x2a3e40)); fl.rotation.x = -Math.PI / 2; ward.add(fl);
  const wall = new THREE.Mesh(new THREE.PlaneGeometry(40, 8), toon(0x1f3d44)); wall.position.set(0, 4, -7); ward.add(wall);
  const wall2 = new THREE.Mesh(new THREE.PlaneGeometry(40, 8), toon(0x1f3d44)); wall2.position.set(0, 4, 8); wall2.rotation.y = Math.PI; ward.add(wall2);
  const stripe = new THREE.Mesh(new THREE.PlaneGeometry(40, 0.25), flat(0x3aa0a0)); stripe.position.set(0, 1.1, -6.98); ward.add(stripe);
  const ceil = new THREE.Mesh(new THREE.PlaneGeometry(40, 16), toon(0x2a3a40)); ceil.rotation.x = Math.PI / 2; ceil.position.y = 4.2; ward.add(ceil);
  for (let i = -3; i <= 3; i++) for (const z of [-4, 0, 4]) { const p = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 0.5), flat(0xf4fbff)); p.rotation.x = Math.PI / 2; p.position.set(i * 3.2, 4.18, z); ward.add(p); }
  // beds along back wall
  for (let i = -3; i <= 3; i++) { const b = new THREE.Group(); b.position.set(i * 3.2, 0, -5.6); ward.add(b);
    box(1.2, 0.5, 2.2, 0xdfe6ea, 1.02, b).position.y = 0.55; box(1.1, 0.2, 1.8, 0x7fb6d8, 1.02, b).position.set(0, 0.86, 0.15);
    box(1.2, 1.0, 0.12, 0xb8c4cc, 1.02, b).position.set(0, 0.8, -1.1); const pil = box(0.8, 0.15, 0.4, 0xffffff, 1.03, b); pil.position.set(0, 0.88, -0.8);
    const pole = new THREE.Mesh(new THREE.CylinderGeometry(0.025, 0.025, 2, 6), flat(0x9aa4ac)); pole.position.set(0.8, 1, -0.8); b.add(pole);
    const bag = box(0.18, 0.28, 0.06, 0xd8f0ff, 1.08, b); bag.position.set(0.8, 1.85, -0.8); }
}
const DESK_Z = 0, MON_Y = 1.17;
box(10.4, 0.08, 1.0, 0x8a9a9e, 1.01, ward).position.set(0, 0.8, DESK_Z);
box(10.4, 0.76, 0.06, 0x2f6f73, 1.01, ward).position.set(0, 0.4, DESK_Z + 0.48);
const WMON = []; const MON_X = [-4, -2, 0, 2, 4];
MON_X.forEach((x, i) => { const m = monitor(ward, 0.92, 0.57, NORM); m.g.position.set(x, MON_Y, DESK_Z - 0.18); WMON.push(m);
  const kb = box(0.6, 0.03, 0.2, 0x2a2c34, 1.05, ward); kb.position.set(x, 0.86, DESK_Z + 0.22); });
const NURSES = MON_X.map((x, i) => { const b = bean([0x3a9fb0, 0x5b6fd6, 0x3a9fb0, 0x7ab84a, 0x3a9fb0][i], { hair: [0x3a2a1c, 0xd9b26a, 0x1b1410, 0x6b4a2b, 0x8a3a1c][i], skin: [SKIN, 0xd9a882, 0x9a6a48, SKIN, 0xe8c4a8][i] }); ward.add(b.g);
  const st = new THREE.Mesh(new THREE.CylinderGeometry(0.42, 0.42, 0.1, 18), toon(0x23262e)); st.position.set(x + 0.45, 0.4, DESK_Z + 1.05); ward.add(st);
  return { b, x: x + 0.45 }; });
const DOC = bean(0xf4f4f4, { hair: 0x4a3a2a, skin: 0xc99a7a }); ward.add(DOC.g);
{ const steth = new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.02, 6, 20, Math.PI), flat(0x22222a)); steth.position.set(0, 1.18, 0.38); steth.rotation.z = Math.PI; DOC.torso.add(steth); }

// ---------- HOSPITAL EXTERIOR ----------
const hosp = mkSet('hospital');
const HWIN = [];
{ const gr = new THREE.Mesh(new THREE.PlaneGeometry(300, 300), toon(0x4a4e56)); gr.rotation.x = -Math.PI / 2; hosp.add(gr);
  const grass = new THREE.Mesh(new THREE.PlaneGeometry(300, 120), toon(0x4f8a4a)); grass.rotation.x = -Math.PI / 2; grass.position.set(0, 0.01, -80); hosp.add(grass);
  box(34, 13, 10, 0xd9d2c4, 1.005, hosp).position.set(0, 6.5, -12);
  box(12, 6, 10, 0xc9c2b4, 1.01, hosp).position.set(-23, 3, -12);
  for (let f = 0; f < 4; f++) for (let i = 0; i < 12; i++) { const w = new THREE.Mesh(new THREE.PlaneGeometry(1.6, 1.4), flat(0x8fb8d8)); w.position.set(-14.3 + i * 2.6, 3 + f * 2.8, -6.94); hosp.add(w); HWIN.push(w); }
  const sign = label('HOSPITAL', '#ffffff', 92, 640, 128); sign.scale.set(12, 2.4, 1); sign.position.set(0, 14.4, -6.5); hosp.add(sign);
  // emergency canopy
  box(9, 0.4, 5, 0xe8e8e8, 1.02, hosp).position.set(9, 3.6, -4.5);
  for (const x of [5, 13]) box(0.3, 3.6, 0.3, 0x9aa0a8, 1.05, hosp).position.set(x, 1.8, -2.3);
  const er = new THREE.Mesh(new THREE.PlaneGeometry(6, 1.1), flat(0xd8241c)); er.position.set(9, 4.25, -1.98); hosp.add(er);
  const erL = label('EMERGENCY', '#ffffff', 80, 640, 128); erL.scale.set(5.6, 1.12, 1); erL.position.set(9, 4.25, -1.9); hosp.add(erL);
  const doors = new THREE.Mesh(new THREE.PlaneGeometry(4, 2.8), flat(0x9fd0e8)); doors.position.set(9, 1.4, -6.93); hosp.add(doors);
  for (let i = 0; i < 9; i++) { const tr = new THREE.Group(); tr.position.set(-30 + i * 8 + rnd(i) * 3, 0, 4 + rnd(i + 4) * 6); if (Math.abs(tr.position.x - 9) < 7) tr.position.z += 10; hosp.add(tr);
    box(0.4, 2.4, 0.4, 0x6a4a30, 1.05, tr).position.y = 1.2; const c = inked(new THREE.IcosahedronGeometry(1.6, 0), toon(0x3e7a3a), 1.04, tr); c.position.y = 3.4; }
}
const DIVERT = label('DIVERTING PATIENTS', '#ffd23d', 64, 900, 128); DIVERT.scale.set(5.0, 0.71, 1); DIVERT.position.set(9, 5.3, -1.9); hosp.add(DIVERT);
// ambulance (generic white van, no logos)
const AMB = new THREE.Group(); hosp.add(AMB);
{ box(2.3, 2.3, 4.6, 0xf6f6f2, 1.02, AMB).position.set(0, 1.55, -0.4); box(2.2, 1.5, 1.6, 0xf6f6f2, 1.03, AMB).position.set(0, 1.15, 2.6);
  const ws = new THREE.Mesh(new THREE.PlaneGeometry(1.9, 0.75), flat(0x22303c)); ws.position.set(0, 1.55, 3.42); ws.rotation.x = -0.25; AMB.add(ws);
  for (const sx of [-1, 1]) { const st = new THREE.Mesh(new THREE.PlaneGeometry(4.6, 0.3), flat(0x1aa04a)); st.position.set(sx * 1.17, 1.3, -0.4); st.rotation.y = sx * Math.PI / 2; AMB.add(st);
    const st2 = new THREE.Mesh(new THREE.PlaneGeometry(4.6, 0.18), flat(0xffd23d)); st2.position.set(sx * 1.17, 1.6, -0.4); st2.rotation.y = sx * Math.PI / 2; AMB.add(st2); }
  for (const [x, z] of [[-1, 2.4], [1, 2.4], [-1, -1.8], [1, -1.8]]) { const w = inked(new THREE.CylinderGeometry(0.42, 0.42, 0.3, 16), toon(0x18181c), 1.06, AMB); w.rotation.z = Math.PI / 2; w.position.set(x * 1.05, 0.42, z); }
}
const AMBL = [0, 1].map(i => { const m = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.22, 0.3), flat(0x2a6aff)); m.position.set(i ? 0.5 : -0.5, 2.82, 1.5); AMB.add(m); return m; });
const ambLight = new THREE.PointLight(0x3a7aff, 0, 14, 1.5); ambLight.position.set(0, 3.5, 1.5); AMB.add(ambLight);

// ---------- GLOBE (space) ----------
const globeSet = mkSet('globe');
const EARTH = new THREE.Group(); globeSet.add(EARTH);
{ EARTH.add(new THREE.Mesh(new THREE.SphereGeometry(5, 64, 40), toon(0x174a7a)));
  const o = new THREE.Mesh(new THREE.SphereGeometry(5, 64, 40), INK); o.scale.setScalar(1.015); EARTH.add(o);
  const gl = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.SphereGeometry(5.02, 24, 12)), new THREE.LineBasicMaterial({ color: 0x2a7ab0, transparent: true, opacity: 0.35 })); EARTH.add(gl);
  const atm = new THREE.Mesh(new THREE.SphereGeometry(5.5, 48, 32), new THREE.MeshBasicMaterial({ color: 0x3aa0ff, transparent: true, opacity: 0.12, side: THREE.BackSide })); EARTH.add(atm);
}
// cities (clustered "land" points) and infections, positions on the sphere
const CITY = [], INF = [];
const CL = [[0.9, 0.35], [0.2, 0.9], [-1.4, 0.7], [-1.6, 0.2], [2.0, 0.6], [2.4, 0.1], [-1.0, -0.4], [0.6, -0.1], [2.2, -0.5], [-0.9, -0.1]]; // [lon, lat] cluster centers
function sph(lon, lat, r) { return V3(r * Math.cos(lat) * Math.sin(lon), r * Math.sin(lat), r * Math.cos(lat) * Math.cos(lon)); }
const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
{ const cp = [], ip = [];
  for (let i = 0; i < 1500; i++) { const c = CL[i % CL.length]; const lon = c[0] + (rnd(i) - 0.5) * 0.9, lat = c[1] + (rnd(i + 5) - 0.5) * 0.6; cp.push(sph(lon, lat, 5.03)); }
  const g = new THREE.BufferGeometry().setFromPoints(cp); EARTH.add(new THREE.Points(g, new THREE.PointsMaterial({ color: 0xbfe6ff, size: 2.5, sizeAttenuation: false })));
  const origin = sph(0.15, 0.85, 5); // Europe-ish
  for (let i = 0; i < 420; i++) { const c = CL[(i * 3) % CL.length]; const lon = c[0] + (rnd(i + 40) - 0.5) * 0.9, lat = c[1] + (rnd(i + 45) - 0.5) * 0.6; const p = sph(lon, lat, 5.06);
    const m = new THREE.Mesh(new THREE.CircleGeometry(0.075, 10), flat(0xff3b30, { transparent: true })); m.position.copy(p); m.lookAt(p.clone().multiplyScalar(2)); EARTH.add(m);
    INF.push({ m, d: p.distanceTo(origin) / 10 + rnd(i + 90) * 0.35 }); }
}
const RING = new THREE.Mesh(new THREE.RingGeometry(5.3, 5.5, 64), flat(0xc6ff3d, { transparent: true, side: THREE.DoubleSide })); globeSet.add(RING);
const lbl150 = label('150 COUNTRIES', '#ff5040', 84, 768, 128); lbl150.scale.set(6.4, 1.07, 1); globeSet.add(lbl150);
const lblStop = label('NEW INFECTIONS: 0', '#c6ff3d', 84, 900, 128); lblStop.scale.set(8.4, 1.2, 1); globeSet.add(lblStop);

// ---------- NET (abstract cyber void) ----------
const net = mkSet('net');
{ const grid = new THREE.GridHelper(80, 80, 0x1a4a3a, 0x0f2a22); net.add(grid); }
const NPC = []; // 5 x 6 grid of small computers
for (let r = 0; r < 6; r++) for (let c = 0; c < 5; c++) { const g = new THREE.Group(); const x = (c - 2) * 2.2, z = -(r) * 2.4; g.position.set(x, 0, z); net.add(g);
  box(1.2, 0.08, 0.7, 0x2a2e38, 1.05, g).position.y = 0.04;
  const m = new THREE.Mesh(new THREE.PlaneGeometry(1.0, 0.62), flat(0x3dff8a)); m.position.set(0, 0.62, 0.02); g.add(m); box(1.1, 0.72, 0.06, 0x1b1d24, 1.04, g).position.set(0, 0.62, -0.02);
  NPC.push({ g, m, x, z, d: Math.hypot(c - 2, r - 0) + rnd(r * 5 + c) * 0.8, patched: (r * 5 + c) % 7 === 3 }); }
const LINKS = []; for (let i = 0; i < NPC.length; i++) for (let j = i + 1; j < NPC.length; j++) { const a = NPC[i], b = NPC[j]; if (Math.hypot(a.x - b.x, a.z - b.z) < 2.5) LINKS.push([a, b]); }
{ const pts = []; LINKS.forEach(([a, b]) => { pts.push(V3(a.x, 0.06, a.z), V3(b.x, 0.06, b.z)); }); net.add(new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(pts), new THREE.LineBasicMaterial({ color: 0x2a8a6a }))); }
const PACKETS = []; for (let i = 0; i < 24; i++) { const m = new THREE.Mesh(new THREE.SphereGeometry(0.11, 10, 8), flat(0xff3b30)); net.add(m); PACKETS.push(m); }
// the virus creature: red spiky ball with angry eyes
const VIR = new THREE.Group(); net.add(VIR);
const virBody = toon(0xe0241c); const virSpikeM = toon(0xff5a3a);
{ const b = inked(new THREE.IcosahedronGeometry(0.8, 2), virBody, 1.05, VIR);
  for (let i = 0; i < 26; i++) { const d = V3(rnd(i) - 0.5, rnd(i + 1) - 0.5, rnd(i + 2) - 0.5).normalize(); if (d.z > 0.55 && Math.abs(d.y) < 0.5) continue;
    const s = inked(new THREE.ConeGeometry(0.16, 0.5, 8), virSpikeM, 1.1, VIR); s.position.copy(d.clone().multiplyScalar(0.92)); s.quaternion.setFromUnitVectors(V3(0, 1, 0), d); s.userData.spike = true; }
}
const VEYES = [-1, 1].map(sx => { const w = new THREE.Mesh(new THREE.CircleGeometry(0.2, 20), flat(0xffffff)); w.position.set(sx * 0.27, 0.12, 0.79); VIR.add(w);
  const p = new THREE.Mesh(new THREE.CircleGeometry(0.09, 14), flat(0x111111)); p.position.set(sx * 0.25, 0.1, 0.8); VIR.add(p);
  const br = new THREE.Mesh(new THREE.PlaneGeometry(0.34, 0.07), flat(0x200606)); br.position.set(sx * 0.27, 0.36, 0.81); br.rotation.z = sx * 0.45; VIR.add(br); return { w, p, br }; });
const VMOUTH = new THREE.Mesh(new THREE.PlaneGeometry(0.4, 0.06), flat(0x200606)); VMOUTH.position.set(0, -0.22, 0.8); VIR.add(VMOUTH);
// Windows bug: a wall with a crack the virus squeezes through
const WALLG = new THREE.Group(); WALLG.position.set(0, 0, 6); net.add(WALLG);
{ for (let i = 0; i < 6; i++) for (let j = 0; j < 4; j++) { if (i === 2 && j === 0 || i === 3 && j === 0 || i === 2 && j === 1) continue; box(0.98, 0.58, 0.5, 0x4a7ab8, 1.03, WALLG).position.set((i - 2.5) * 1.0 + (j % 2) * 0.5, 0.3 + j * 0.6, 0); }
  const L = label('WINDOWS BUG', '#ffd23d', 76, 640, 128); L.scale.set(2.8, 0.56, 1); L.position.set(0.4, 3.0, 0.3); WALLG.add(L); }
// security fix package
const FIX = new THREE.Group(); net.add(FIX);
{ box(1.3, 1.3, 1.3, 0x18a058, 1.04, FIX); const r1 = new THREE.Mesh(new THREE.BoxGeometry(1.34, 0.18, 1.34), flat(0xc6ff3d)); FIX.add(r1); const r2 = new THREE.Mesh(new THREE.BoxGeometry(0.18, 1.34, 1.34), flat(0xc6ff3d)); FIX.add(r2);
  const L = label('SECURITY FIX', '#c6ff3d', 70, 640, 128); L.scale.set(3.4, 0.68, 1); L.position.set(0, 1.35, 0); FIX.add(L);
  const L2 = label('MARCH 2017', '#ffffff', 60, 512, 128); L2.scale.set(2.4, 0.6, 1); L2.position.set(0, 0.85, 0.9); FIX.add(L2); }
const LATER = label('UPDATE LATER', '#ff8a7a', 60, 640, 128); LATER.scale.set(2.6, 0.52, 1); net.add(LATER);
// the address sign
const AS = canvasTex(700, 520); let asKey = '';
function drawAddr(state) { if (state === asKey) return; asKey = state; const c = AS.x; c.clearRect(0, 0, 700, 520);
  const on = state === 'on'; c.fillStyle = on ? 'rgba(8,40,16,0.94)' : 'rgba(10,14,22,0.94)'; rr(c, 8, 8, 684, 504, 34); c.fill(); c.lineWidth = 10; c.strokeStyle = on ? '#3dff8a' : state === 'free' ? '#ff5a4a' : '#c6ff3d'; rr(c, 8, 8, 684, 504, 34); c.stroke();
  c.fillStyle = '#9fb0c0'; c.font = '600 30px Inter, sans-serif'; c.textAlign = 'center'; c.fillText('WEB ADDRESS', 350, 62);
  c.fillStyle = '#ffffff'; c.font = '500 44px JetBrains Mono, monospace'; ['iuqerfsodp9ifj', 'aposdfjhgosurij', 'faewrwergwea.com'].forEach((l, i) => c.fillText(l, 350, 132 + i * 56));
  c.font = '700 70px Space Grotesk, sans-serif'; const big = { free: ['NOBODY OWNS IT', '#ff5a4a'], price: ['ONLY $10', '#c6ff3d'], q: ['ARE YOU THERE?', '#ffd23d'], on: ['ONLINE \u2713', '#3dff8a'] }[state];
  c.fillStyle = big[1]; c.fillText(big[0], 350, 380);
  if (on) { c.font = '700 54px Space Grotesk, sans-serif'; c.fillStyle = '#ffffff'; c.fillText('VIRUS: STOP', 350, 460); }
  else if (state === 'q') { c.font = '600 40px Inter, sans-serif'; c.fillStyle = '#ffffff'; c.fillText('(asked by the virus)', 350, 455); }
  c.textAlign = 'left'; AS.t.needsUpdate = true; }
drawAddr('free');
const ADDRS = new THREE.Mesh(new THREE.PlaneGeometry(3.2, 2.38), new THREE.MeshBasicMaterial({ map: AS.t, transparent: true, toneMapped: false, side: THREE.DoubleSide })); net.add(ADDRS);
const PING = new THREE.Mesh(new THREE.SphereGeometry(0.16, 12, 10), flat(0xffd23d)); net.add(PING);
const PINGLINE = new THREE.Mesh(new THREE.CylinderGeometry(0.03, 0.03, 1, 6), flat(0xffd23d, { transparent: true, opacity: 0.6 })); net.add(PINGLINE);
// the kill switch lever
const LEV = new THREE.Group(); LEV.position.set(30, 0, 0); net.add(LEV);
const LEVARM = new THREE.Group(); const LEVLAMP = new THREE.Mesh(new THREE.SphereGeometry(0.3, 16, 12), flat(0xff3b30));
{ box(2.6, 3.6, 0.5, 0x3a3e48, 1.03, LEV).position.set(0, 2.4, 0);
  for (let i = 0; i < 8; i++) { const s = new THREE.Mesh(new THREE.PlaneGeometry(0.3, 0.16), flat(i % 2 ? 0x111111 : 0xffd23d)); s.position.set(-1.05 + i * 0.3, 0.75, 0.26); LEV.add(s); const s2 = s.clone(); s2.position.y = 4.05; LEV.add(s2); }
  const plate = new THREE.Mesh(new THREE.PlaneGeometry(1.0, 2.2), flat(0x1a1c22)); plate.position.set(0, 2.4, 0.26); LEV.add(plate);
  LEVARM.position.set(0, 2.4, 0.3); LEV.add(LEVARM);
  const rod = inked(new THREE.CylinderGeometry(0.09, 0.09, 1.3, 10), toon(0xb8bec8), 1.1, LEVARM); rod.position.y = 0.65;
  const knob = inked(new THREE.SphereGeometry(0.26, 16, 12), toon(0xe0241c), 1.06, LEVARM); knob.position.y = 1.35;
  const on = label('ON', '#ff5a4a', 80, 256, 128); on.scale.set(1.0, 0.5, 1); on.position.set(0.95, 3.5, 0.4); LEV.add(on);
  const off = label('OFF', '#3dff8a', 80, 256, 128); off.scale.set(1.0, 0.5, 1); off.position.set(0.95, 1.3, 0.4); LEV.add(off);
  const ks = label('KILL SWITCH', '#ffffff', 84, 768, 128); ks.scale.set(4.2, 0.7, 1); ks.position.set(0, 5.0, 0.3); LEV.add(ks);
  LEVLAMP.position.set(-0.85, 3.7, 0.35); LEV.add(LEVLAMP); }
// one-in-three hospital trusts (infographic)
const TRUST = new THREE.Group(); TRUST.position.set(-30, 0, 0); net.add(TRUST);
const TBLD = [];
for (let i = 0; i < 9; i++) { const g = new THREE.Group(); g.position.set(((i % 3) - 1) * 2.4, 0, -Math.floor(i / 3) * 2.4); TRUST.add(g);
  const mat = toon(0xd9d2c4); inked(new THREE.BoxGeometry(1.6, 1.2, 1.2), mat, 1.04, g).position.y = 0.6;
  const cr = new THREE.Group(); cr.position.set(0, 1.55, 0); g.add(cr); const cm = flat(0xffffff); const a = new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.16, 0.16), cm); const b = new THREE.Mesh(new THREE.BoxGeometry(0.16, 0.5, 0.16), cm); cr.add(a, b);
  TBLD.push({ g, mat, cm, hit: [0, 4, 8].includes(i) }); }
const lbl13 = label('1 IN 3 HIT', '#ff5040', 96, 640, 128); lbl13.scale.set(5, 1.0, 1); lbl13.position.set(0, 4.2, -1.5); TRUST.add(lbl13);

// ---------- BEDROOM ----------
const room = mkSet('room');
{ const fl = new THREE.Mesh(new THREE.PlaneGeometry(14, 14), toon(0x6a5040)); fl.rotation.x = -Math.PI / 2; room.add(fl);
  const back = new THREE.Mesh(new THREE.PlaneGeometry(14, 6), toon(0x26344e)); back.position.set(0, 3, -2.6); room.add(back);
  const left = new THREE.Mesh(new THREE.PlaneGeometry(14, 6), toon(0x2c3c58)); left.position.set(-3.6, 3, 2); left.rotation.y = Math.PI / 2; room.add(left);
  const right = new THREE.Mesh(new THREE.PlaneGeometry(14, 6), toon(0x2c3c58)); right.position.set(3.8, 3, 2); right.rotation.y = -Math.PI / 2; room.add(right);
  const front = new THREE.Mesh(new THREE.PlaneGeometry(14, 6), toon(0x26344e)); front.position.set(0, 3, 7.5); front.rotation.y = Math.PI; room.add(front);
  // window (left wall) with daylight sky + sea
  const win = canvasTex(256, 256); { const c = win.x; const g = c.createLinearGradient(0, 0, 0, 256); g.addColorStop(0, '#6aa6e6'); g.addColorStop(0.6, '#cde6f8'); g.addColorStop(0.62, '#2a6a9a'); g.addColorStop(1, '#1a4a72'); c.fillStyle = g; c.fillRect(0, 0, 256, 256);
    c.fillStyle = '#ffffff'; for (const [x, y, s] of [[60, 60, 30], [90, 50, 24], [180, 90, 26]]) { c.beginPath(); c.arc(x, y, s, 0, 7); c.fill(); } win.t.needsUpdate = true; }
  const w = new THREE.Mesh(new THREE.PlaneGeometry(2.2, 1.8), new THREE.MeshBasicMaterial({ map: win.t, toneMapped: false })); w.position.set(-3.58, 2.4, 1.0); w.rotation.y = Math.PI / 2; room.add(w);
  box(0.1, 1.96, 0.12, 0xf0f0f0, 1.05, room).position.set(-3.55, 2.4, 1.0); box(0.1, 0.1, 2.36, 0xf0f0f0, 1.05, room).position.set(-3.55, 2.4, 1.0);
  // posters
  [[-1.8, 3.2, 0xc6ff3d], [2.2, 3.3, 0xff5a8a]].forEach(([x, y, c], i) => { const p = new THREE.Mesh(new THREE.PlaneGeometry(1.0, 1.4), flat(c)); p.position.set(x, y, -2.58); room.add(p);
    const q = new THREE.Mesh(new THREE.PlaneGeometry(0.7, 0.7), flat(0x1a1c2a)); q.position.set(x, y + 0.15, -2.57); room.add(q); });
  // bed (right side)
  box(1.9, 0.55, 3.2, 0x3a3046, 1.02, room).position.set(2.7, 0.3, 2.6); box(1.8, 0.25, 2.6, 0x5a7ad8, 1.02, room).position.set(2.7, 0.65, 2.9); box(1.2, 0.2, 0.6, 0xf0f0f0, 1.04, room).position.set(2.7, 0.7, 1.3);
  // door (right wall)
  box(0.12, 2.6, 1.3, 0x8a6a4a, 1.03, room).position.set(3.74, 1.3, 5.6);
  // desk
  box(3.6, 0.1, 1.2, 0x2a2a30, 1.02, room).position.set(0, 0.95, -1.6);
  for (const x of [-1.7, 1.7]) box(0.1, 0.95, 1.1, 0x2a2a30, 1.04, room).position.set(x, 0.47, -1.6);
  const lamp = inked(new THREE.CylinderGeometry(0.05, 0.18, 0.1, 12), toon(0x1a1a1a), 1.1, room); lamp.position.set(1.55, 1.05, -1.9);
  const mug = inked(new THREE.CylinderGeometry(0.09, 0.08, 0.2, 12), toon(0xc6ff3d), 1.1, room); mug.position.set(-1.45, 1.1, -1.3);
}
const RMON = [CODE, BUY, MAP].map((tex, i) => { const m = monitor(room, 1.05, 0.66, tex); m.g.position.set((i - 1) * 1.15, 1.52, -1.85 + Math.abs(i - 1) * 0.12); m.g.rotation.y = -(i - 1) * 0.28; return m; });
const MOUSE = inked(new THREE.SphereGeometry(0.07, 12, 8), toon(0xe0e0e0), 1.1, room); MOUSE.scale.set(1, 0.5, 1.5); MOUSE.position.set(0.75, 1.03, -1.2);
box(0.9, 0.03, 0.3, 0x1b1d24, 1.05, room).position.set(-0.15, 1.02, -1.25);
const CHAIR = new THREE.Group(); room.add(CHAIR);
{ box(0.9, 0.12, 0.9, 0x18181c, 1.04, CHAIR).position.y = 0.55; box(0.9, 1.1, 0.12, 0x18181c, 1.04, CHAIR).position.set(0, 1.15, 0.45);
  const pl = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 0.5, 8), flat(0x444444)); pl.position.y = 0.28; CHAIR.add(pl); }
const HERO = bean(0x2f6b4a, { hair: 0x2a1a12, skin: 0xe8c4a8 }); room.add(HERO.g);
const screenGlow = new THREE.PointLight(0x9fd0ff, 0, 5, 1.5); screenGlow.position.set(0, 1.6, -1.0); room.add(screenGlow);

// ---------- STREET (seaside terrace) ----------
const street = mkSet('street');
{ const rd = new THREE.Mesh(new THREE.PlaneGeometry(200, 200), toon(0x4a4c52)); rd.rotation.x = -Math.PI / 2; street.add(rd);
  const pv = new THREE.Mesh(new THREE.PlaneGeometry(200, 3), toon(0x9a9890)); pv.rotation.x = -Math.PI / 2; pv.position.set(0, 0.02, -1.5); street.add(pv);
  const kerb = box(200, 0.15, 0.2, 0xb8b6ae, 1.0, street); kerb.position.set(0, 0.08, 0);
  const cols = [0xf2d8a0, 0x9fd0d8, 0xf0b0a0, 0xe8e8e0, 0xb8d89a, 0xf2c8e0];
  for (let i = 0; i < 9; i++) { const h = new THREE.Group(); h.position.set(-16 + i * 4.2, 0, -5); street.add(h);
    box(4.1, 5, 3, cols[i % 6], 1.01, h).position.y = 2.5;
    const roof = inked(new THREE.CylinderGeometry(2.4, 2.4, 4.15, 3), toon(0x5a4a4a), 1.02, h); roof.rotation.z = Math.PI / 2; roof.rotation.x = Math.PI / 6; roof.position.y = 5.6; roof.scale.set(1, 1, 0.75);
    const door = new THREE.Mesh(new THREE.PlaneGeometry(0.9, 1.9), flat([0x2a4a8a, 0xc0302a, 0x1a6a4a][i % 3])); door.position.set(-0.9, 0.95, 1.52); h.add(door);
    for (const [x, y] of [[0.9, 1.4], [-0.9, 3.6], [0.9, 3.6]]) { const w = new THREE.Mesh(new THREE.PlaneGeometry(1.0, 1.0), flat(0xbfe0f0)); w.position.set(x, y, 1.52); h.add(w); }
    const ch = box(0.4, 1, 0.4, 0x8a5a4a, 1.05, h); ch.position.set(1.3, 6.4, 0); }
  for (let i = 0; i < 6; i++) { const g = new THREE.Mesh(new THREE.SphereGeometry(0.12, 8, 6), flat(0xffffff)); g.position.set(-10 + i * 5, 9 + rnd(i) * 2, -3); g.userData.gull = i; street.add(g); }
}
const WALKER = bean(0x2f6b4a, { hair: 0x2a1a12, skin: 0xe8c4a8 }); street.add(WALKER.g);
