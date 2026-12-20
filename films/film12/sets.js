// =====================================================================
// film12 — "This AI move made the world champion walk out" (AlphaGo vs Lee Sedol, March 2016)
// =====================================================================
const SUIT = 0x1d2336, OPSHIRT = 0x3f78b8, CYAN = '#3de8ff', GOLD = '#ffc83d';
// ---------- Go helpers ----------
const CELL = 0.05, BTOP = 0.885;               // 3D goban: 19 lines, 5 cm apart, top surface height
const M37 = [13, 4], M78 = [9, 8];
const STONES = []; { const used = new Set([M37.join(), M78.join()]); const centers = [[3, 3], [15, 3], [3, 15], [15, 15], [9, 3], [3, 9], [15, 10], [9, 15], [10, 9]];
  let i = 0; while (STONES.length < 96 && i < 3000) { const c = centers[i % centers.length]; const g = () => (rnd(i * 3.3 + STONES.length) + rnd(i * 7.1) + rnd(i * 1.9) - 1.5) * 4.2;
    const x = Math.round(c[0] + g()), y = Math.round(c[1] + g() * 0.9); i++;
    if (x < 0 || y < 0 || x > 18 || y > 18 || used.has(x + ',' + y) || Math.abs(x - M78[0]) + Math.abs(y - M78[1]) < 2) continue; used.add(x + ',' + y); STONES.push([x, y, STONES.length % 2]); } }
function drawGo(c, x0, y0, S, n, hi = []) { // n = number of STONES shown; hi = [[col,row,color(0 black/1 white), ringCol]]
  c.fillStyle = '#dcab5c'; c.fillRect(x0, y0, S, S); const m = S / 20, st = m;
  c.strokeStyle = '#2a1a08'; c.lineWidth = Math.max(1.5, S / 420);
  for (let i = 0; i < 19; i++) { c.beginPath(); c.moveTo(x0 + m + i * st, y0 + m); c.lineTo(x0 + m + i * st, y0 + m + 18 * st); c.stroke(); c.beginPath(); c.moveTo(x0 + m, y0 + m + i * st); c.lineTo(x0 + m + 18 * st, y0 + m + i * st); c.stroke(); }
  c.fillStyle = '#2a1a08'; for (const a of [3, 9, 15]) for (const b of [3, 9, 15]) { c.beginPath(); c.arc(x0 + m + a * st, y0 + m + b * st, S / 170, 0, 7); c.fill(); }
  const stone = (cx, cy, col) => { const X = x0 + m + cx * st, Y = y0 + m + cy * st; c.fillStyle = col ? '#f4f4ee' : '#15151a'; c.beginPath(); c.arc(X, Y, st * 0.46, 0, 7); c.fill(); c.strokeStyle = '#07070c'; c.lineWidth = S / 300; c.stroke();
    c.fillStyle = col ? 'rgba(255,255,255,0.9)' : 'rgba(255,255,255,0.18)'; c.beginPath(); c.arc(X - st * 0.14, Y - st * 0.14, st * 0.13, 0, 7); c.fill(); };
  for (let k = 0; k < Math.min(n, STONES.length); k++) stone(...STONES[k]);
  for (const [cx, cy, col, ring] of hi) { stone(cx, cy, col); if (ring) { const X = x0 + m + cx * st, Y = y0 + m + cy * st; c.strokeStyle = ring; c.lineWidth = S / 80; c.beginPath(); c.arc(X, Y, st * 0.85, 0, 7); c.stroke(); } }
}
const GTOP = canvasTex(1024, 1024); { const c = GTOP.x; c.fillStyle = '#dcab5c'; c.fillRect(0, 0, 1024, 1024); drawGo(c, 0, 0, 1024, 0); GTOP.t.needsUpdate = true; }
const STONEGEO = new THREE.SphereGeometry(0.022, 20, 12);
const SBLACK = toon(0x1a1a20), SWHITE = toon(0xf4f4ee);
function mkGoban(parent, withStones = true) { const g = new THREE.Group(); parent.add(g);
  box(1.0, 0.12, 1.0, 0xc8904a, 1.02, g).position.y = BTOP - 0.06;
  const top = plane(0.98, 0.98, new THREE.MeshToonMaterial({ map: GTOP.t, gradientMap: ramp }), g); top.rotation.x = -Math.PI / 2; top.position.y = BTOP + 0.001;
  g.stones = []; if (withStones) STONES.forEach(([x, y, col]) => { const s = new THREE.Mesh(STONEGEO, col ? SWHITE : SBLACK); s.scale.y = 0.45; s.position.set((x - 9) * CELL, BTOP + 0.01, (y - 9) * CELL); g.add(s); g.stones.push(s); });
  return g; }
const ADD = { transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, toneMapped: false };
function mkSpecial(parent, col, white, at) { // special stone + glow ring + light beam
  const g = new THREE.Group(); parent.add(g); g.position.set((at[0] - 9) * CELL, BTOP + 0.01, (at[1] - 9) * CELL);
  const s = new THREE.Mesh(STONEGEO, white ? SWHITE : SBLACK); s.scale.y = 0.45; g.add(s); g.stone = s;
  const ring = new THREE.Mesh(new THREE.RingGeometry(0.03, 0.045, 32), new THREE.MeshBasicMaterial({ color: col, ...ADD, side: THREE.DoubleSide })); ring.rotation.x = -Math.PI / 2; ring.position.y = 0.004; g.add(ring); g.ring = ring;
  const beam = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.035, 3, 16, 1, true), new THREE.MeshBasicMaterial({ color: col, ...ADD, opacity: 0.55, side: THREE.DoubleSide })); beam.position.y = 1.5; g.add(beam); g.beam = beam;
  const L = new THREE.PointLight(col, 0, 3, 1.5); L.position.y = 0.15; g.add(L); g.light = L; return g; }
// ---------- hand with fingers (fix from film11's lessons: close-up actions need a real hand) ----------
function mkHand(sleeve, cuff = 0xffffff, white = false) { const g = new THREE.Group(); // wrist at origin, fingers point to -y
  const sl = inked(new THREE.CylinderGeometry(0.075, 0.085, 0.5, 18), toon(sleeve), 1.05, g); sl.position.y = 0.27;
  inked(new THREE.CylinderGeometry(0.068, 0.068, 0.05, 18), toon(cuff), 1.05, g).position.y = 0.03;
  const palm = inked(new THREE.SphereGeometry(0.075, 18, 14), toon(SKIN), 1.06, g); palm.position.set(0, -0.07, 0); palm.scale.set(1.0, 1.05, 0.62);
  const fing = (x, z, len, rx, rz) => { const f = new THREE.Group(); f.position.set(x, -0.12, z); f.rotation.set(rx, 0, rz); g.add(f);
    inked(new THREE.CapsuleGeometry(0.019, len, 6, 10), toon(SKIN), 1.12, f).position.y = -len / 2 - 0.01; return f; };
  const idx = fing(-0.022, 0.012, 0.085, 0.1, 0.05), mid = fing(0.018, 0.0, 0.095, 0.05, -0.04);
  fing(0.048, -0.012, 0.03, 1.2, -0.2); fing(0.065, -0.02, 0.025, 1.3, -0.3);          // curled ring + pinky
  const th = fing(-0.07, 0.02, 0.05, 0.4, 0.9);                                         // thumb
  const st = new THREE.Mesh(STONEGEO, white ? SWHITE : SBLACK); st.scale.set(1.25, 0.55, 1.25); st.rotation.z = 1.3; st.position.set(0.0, -0.245, 0.012); g.add(st);
  g.stone = st; g.idx = idx; g.mid = mid; return g; }
// ---------- AI orb: an original character (dark sphere, screen eye, orbit ring) ----------
const EYE = canvasTex(512, 512); let eyeKey = '';
function drawEye(mood, t) { const key = mood + (mood === 'glitch' ? Math.floor(t * 12) : Math.floor(t * 6) % 40); if (key === eyeKey) return; eyeKey = key; const c = EYE.x;
  c.fillStyle = '#04101c'; c.fillRect(0, 0, 512, 512); const red = mood === 'glitch', col = red ? '#ff3344' : mood === 'gold' ? GOLD : CYAN;
  c.strokeStyle = col; c.fillStyle = col; c.lineWidth = 18;
  if (mood === 'calm' || mood === 'gold') { const b = (t % 3.1) > 2.95 ? 0.15 : 1; c.save(); c.translate(256, 256); c.scale(1, b); c.beginPath(); c.arc(0, 0, 120, 0, 7); c.stroke(); c.beginPath(); c.arc(0, 0, 54, 0, 7); c.fill(); c.restore(); }
  else if (mood === 'think') { c.beginPath(); c.arc(256, 256, 120, t * 5, t * 5 + 4.2); c.stroke(); c.beginPath(); c.arc(256, 256, 70, -t * 7, -t * 7 + 3.5); c.stroke(); for (let i = 0; i < 3; i++) { c.globalAlpha = 0.4 + 0.6 * ((Math.floor(t * 4) + i) % 3 === 0); c.beginPath(); c.arc(196 + i * 60, 420, 16, 0, 7); c.fill(); } c.globalAlpha = 1; }
  else if (mood === 'wide') { c.beginPath(); c.arc(256, 256, 160, 0, 7); c.stroke(); c.beginPath(); c.arc(256, 256, 30, 0, 7); c.fill(); }
  else if (red) { for (let i = 0; i < 14; i++) { const y = rnd(i + Math.floor(t * 12) * 5) * 512; c.fillStyle = i % 2 ? '#ff3344' : '#ff9aa4'; c.fillRect(rnd(i * 3 + Math.floor(t * 12)) * 200 - 60, y, 300 + rnd(i) * 300, 10 + rnd(i * 9) * 26); }
    c.lineWidth = 22; c.strokeStyle = '#ff3344'; c.beginPath(); c.moveTo(150, 170); c.lineTo(230, 250); c.moveTo(230, 170); c.lineTo(150, 250); c.moveTo(282, 170); c.lineTo(362, 250); c.moveTo(362, 170); c.lineTo(282, 250); c.stroke();
    c.beginPath(); c.moveTo(160, 360); for (let x = 0; x <= 8; x++) c.lineTo(160 + x * 24, 360 + (x % 2 ? -26 : 26)); c.stroke(); }
  EYE.t.needsUpdate = true; }
function mkOrb(parent) { const g = new THREE.Group(); parent.add(g);
  inked(new THREE.SphereGeometry(0.55, 40, 28), toon(0x1c2c4c), 1.04, g);
  const face = new THREE.Mesh(new THREE.SphereGeometry(0.556, 40, 28, Math.PI / 2 - 0.62, 1.24, Math.PI / 2 - 0.62, 1.24), new THREE.MeshBasicMaterial({ map: EYE.t, toneMapped: false })); g.add(face);
  const rimG = new THREE.Group(); g.add(rimG);
  const ring = new THREE.Mesh(new THREE.TorusGeometry(0.82, 0.035, 10, 64), new THREE.MeshBasicMaterial({ color: 0x3de8ff, toneMapped: false })); rimG.add(ring); rimG.rotation.x = 1.25;
  for (let i = 0; i < 3; i++) { const d = new THREE.Mesh(new THREE.SphereGeometry(0.06, 12, 8), new THREE.MeshBasicMaterial({ color: 0x3de8ff, toneMapped: false })); d.position.set(Math.cos(i * 2.1) * 0.82, Math.sin(i * 2.1) * 0.82, 0); ring.add(d); }
  const L = new THREE.PointLight(0x3de8ff, 6, 6, 1.4); L.position.set(0, 0, 0.9); g.add(L);
  g.ring = ring; g.rimG = rimG; g.light = L; return g; }
function orbMood(o, mood, t) { drawEye(mood, t); const red = mood === 'glitch', col = red ? 0xff3344 : mood === 'gold' ? 0xffc83d : 0x3de8ff;
  o.ring.material.color.set(col); o.ring.children.forEach(d => d.material.color.set(col)); o.light.color.set(col);
  o.ring.rotation.z = t * (mood === 'think' ? 2.4 : 0.6); o.rimG.rotation.x = 1.25 + (red ? Math.sin(t * 17) * 0.35 : Math.sin(t * 0.8) * 0.08);
  o.position.y = o.baseY + Math.sin(t * 1.6) * 0.05 + (red ? Math.sin(t * 31) * 0.03 : 0); if (red) o.position.x = o.baseX + Math.sin(t * 43) * 0.03; else o.position.x = o.baseX; }
// ---------- characters ----------
function suit(b, tie = 0x8a1c2a) { const s = new THREE.Mesh(new THREE.CircleGeometry(0.2, 3), flat(0xf4f4f4)); s.rotation.z = -Math.PI / 2; s.scale.set(1.25, 0.75, 1); s.position.set(0, 1.12, 0.497); b.torso.add(s);
  const tt = new THREE.Mesh(new THREE.PlaneGeometry(0.075, 0.3), flat(tie)); tt.position.set(0, 1.0, 0.502); b.torso.add(tt); return b; }
const mkLee = () => suit(bean(SUIT, { hair: 0x17110e }));
function mkOperator() { const b = bean(OPSHIRT, { hair: 0x1a1410 }); glasses(b); return b; }
const CROWDC = [0xd0504a, 0x4a8a5a, 0xe0a040, 0x6a5aa0, 0x3a7ab0, 0xb06a8a, 0x5a5a66, 0xd07a3a, 0x2e8a8a, 0x8a6a4a];
const HAIRC = [0x1a1410, 0x2a1a10, 0x101014, 0x3a2414, 0x15110e];

// ---------- shared screens ----------
const HSCR = canvasTex(1024, 768); let hsKey = '';            // hall big screen 4:3
function drawHall(mode, n, hi) { const key = mode + n + JSON.stringify(hi); if (key === hsKey) return; hsKey = key; const c = HSCR.x;
  c.fillStyle = '#0a0e1a'; c.fillRect(0, 0, 1024, 768);
  if (mode === 'board') { drawGo(c, 160, 40, 704, n, hi); }
  else { c.textAlign = 'center'; c.textBaseline = 'middle'; c.font = '700 84px Space Grotesk, sans-serif'; c.fillStyle = '#fff'; c.fillText('HUMAN', 270, 200); c.fillStyle = CYAN; c.fillText('AI', 760, 200);
    c.font = '700 300px Space Grotesk, sans-serif'; c.fillStyle = '#fff'; c.fillText(mode[0], 270, 470); c.fillStyle = '#556'; c.fillText(':', 512, 450); c.fillStyle = CYAN; c.fillText(mode[1], 760, 470); }
  HSCR.t.needsUpdate = true; }
function scoreCanvas(c, W, H, h, a, title, sub) { c.fillStyle = '#0a0a12'; rr(c, 4, 4, W - 8, H - 8, 40); c.fill(); c.strokeStyle = '#2a2a36'; c.lineWidth = 14; rr(c, 10, 10, W - 20, H - 20, 36); c.stroke();
  c.textAlign = 'center'; c.textBaseline = 'middle'; c.font = '700 64px Space Grotesk, sans-serif'; c.fillStyle = '#b8b8c4'; c.fillText(title, W / 2, 100);
  c.font = '700 70px Space Grotesk, sans-serif'; c.fillStyle = '#fff'; c.fillText('HUMAN', W / 2, 220); c.font = '700 210px Space Grotesk, sans-serif'; c.fillStyle = GOLD; c.fillText(h, W / 2, 380);
  c.font = '700 70px Space Grotesk, sans-serif'; c.fillStyle = CYAN; c.fillText('AI', W / 2, 540); c.font = '700 210px Space Grotesk, sans-serif'; c.fillText(a, W / 2, 700);
  if (sub) { c.font = '700 60px Space Grotesk, sans-serif'; c.fillStyle = '#fff'; c.fillText(sub, W / 2, H - 90); } }

// ============================ HALL (match room) ============================
const hall = mkSet('hall');
mkFloor(hall, 30, 30, 0x2a2030);
const stage = box(5.2, 0.12, 3.6, 0x3a2a3a, 1.0, hall); stage.position.set(0, -0.06, -0.3);
mkWall(hall, 30, 12, 0, 6, -4.8, 0, 0x18203a);
for (const x of [-3.6, -1.2, 1.2, 3.6]) { const p = box(1.8, 5, 0.05, 0x22305a, 1.0, hall); p.position.set(x, 3.2, -4.75); }
for (let i = 0; i < 2; i++) mkWall(hall, 30, 12, i ? 6.5 : -6.5, 6, 0, i ? -Math.PI / 2 : Math.PI / 2, 0x1a2240);
const HSCREEN = new THREE.Group(); hall.add(HSCREEN); HSCREEN.position.set(0, 3.25, -4.6);
box(3.3, 2.5, 0.12, 0x07070c, 1.0, HSCREEN); plane(3.2, 2.4, texMat(HSCR), HSCREEN).position.z = 0.1;
const TABLE = new THREE.Group(); hall.add(TABLE);
box(2.6, 0.08, 1.3, 0x5a3a24, 1.02, TABLE).position.y = 0.72; box(2.4, 0.6, 1.1, 0x2e1e14, 1.0, TABLE).position.y = 0.38;
const GOBAN = mkGoban(hall);
const S37 = mkSpecial(hall, 0x3de8ff, false, M37), S78 = mkSpecial(hall, 0xffc83d, true, M78);
const LEE = mkLee(); hall.add(LEE.g);
const OP = mkOperator(); hall.add(OP.g);
const CHAIRS = [-1, 1].map(sx => { const c = new THREE.Group(); hall.add(c); box(0.8, 0.1, 0.7, 0x6a1e2a, 1.03, c).position.y = 0.42; box(0.8, 1.0, 0.12, 0x6a1e2a, 1.03, c).position.set(0, 0.95, -0.33); c.position.set(sx * 1.45, 0, 0.05); c.rotation.y = -sx * Math.PI / 2 + sx * 0.35; return c; });
// operator's monitor (shows the AI's move)
const OPM = canvasTex(512, 384); { const c = OPM.x; c.fillStyle = '#0a0e1a'; c.fillRect(0, 0, 512, 384); drawGo(c, 70, 12, 360, 60, [[...M37, 0, CYAN]]); OPM.t.needsUpdate = true; }
const OPMON = new THREE.Group(); hall.add(OPMON); OPMON.position.set(1.05, 0.76, 0.48); OPMON.rotation.y = -0.9;
box(0.05, 0.25, 0.05, 0x222, 1.0, OPMON).position.y = 0.12; box(0.56, 0.42, 0.04, 0x15151a, 1.03, OPMON).position.y = 0.45; plane(0.52, 0.38, texMat(OPM), OPMON).position.set(0, 0.45, 0.032);
// game clock (digital) — counts the minutes he is away / thinking
const GCLK = canvasTex(512, 256); let gcKey = '';
function drawClock(sec, col = '#ff5a5a') { const key = Math.floor(sec) + col; if (key === gcKey) return; gcKey = key; const c = GCLK.x; c.fillStyle = '#101014'; c.fillRect(0, 0, 512, 256);
  c.fillStyle = '#05070a'; rr(c, 24, 24, 464, 208, 24); c.fill(); c.font = '700 150px JetBrains Mono, monospace'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = col;
  const m = Math.floor(sec / 60), s = Math.floor(sec % 60); c.fillText(`${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`, 256, 136); GCLK.t.needsUpdate = true; }
const CLOCK = new THREE.Group(); hall.add(CLOCK); CLOCK.position.set(-0.4, 0.76, 0.48); CLOCK.rotation.y = 0.3;
box(0.42, 0.2, 0.14, 0x2a2a30, 1.04, CLOCK).position.y = 0.1; const clkFace = plane(0.36, 0.17, texMat(GCLK), CLOCK); clkFace.position.set(0, 0.11, 0.075); clkFace.rotation.x = -0.25;
// score stand behind the table
const SCB = canvasTex(640, 900); let scbKey = '';
function drawScore(h, a, sub = '') { const key = h + a + sub; if (key === scbKey) return; scbKey = key; scoreCanvas(SCB.x, 640, 900, h, a, 'SCORE', sub); SCB.t.needsUpdate = true; }
const SCORE = new THREE.Group(); hall.add(SCORE); SCORE.position.set(-2.0, 0, -0.9); SCORE.rotation.y = 0.35;
box(0.06, 1.8, 0.06, 0x333340, 1.0, SCORE).position.y = 0.9; box(1.12, 1.56, 0.06, 0x07070c, 1.0, SCORE).position.y = 2.25; plane(1.06, 1.5, texMat(SCB), SCORE).position.set(0, 2.25, 0.07);
// press photographers (foreground, kept > 2 m from lens by the shot list)
const PHOTOGS = []; for (let i = 0; i < 4; i++) { const b = bean(CROWDC[i + 2], { hair: HAIRC[i] }); hall.add(b.g); const cam = box(0.26, 0.18, 0.2, 0x111116, 1.05, b.arms[1]); cam.position.set(0, -0.6, 0.12); PHOTOGS.push(b); }
const EXIT = labelPlane('EXIT', '#5aff8a', 70, 256, 110, 0.6, 0.26, '#0a1a10', '#5aff8a'); EXIT.position.set(-4.4, 2.6, -4.7); hall.add(EXIT); EXIT.visible = false;
const DOOR = box(1.3, 2.4, 0.08, 0x2a1a14, 1.02, hall); DOOR.position.set(-4.4, 1.2, -4.74);
const hallSpot = new THREE.SpotLight(0xffe0b0, 0, 14, 0.5, 0.5, 1.2); hallSpot.position.set(0, 6, 1.5); hallSpot.target.position.set(0, 0.8, 0); hall.add(hallSpot, hallSpot.target);
// hands for inserts
const OPHAND = mkHand(OPSHIRT, 0xf4f4f4, false); hall.add(OPHAND);
const LEEHAND = mkHand(SUIT, 0xf4f4f4, true); hall.add(LEEHAND);
// sparks for move 78
const SPARKS = []; for (let i = 0; i < 26; i++) { const m = new THREE.Mesh(new THREE.OctahedronGeometry(0.006 + rnd(i) * 0.007), new THREE.MeshBasicMaterial({ color: i % 3 ? 0xffd860 : 0xffffff, toneMapped: false })); hall.add(m); SPARKS.push(m); }

// ============================ STREET (Seoul at night) ============================
const street = mkSet('street');
mkFloor(street, 60, 60, 0x24242c);
const walk = mkFloor(street, 60, 6, 0x3a3a46); walk.position.set(0, 0.01, -1.5);
const BBT = canvasTex(640, 900); let bbKey = '';
function drawBB(mode) { if (mode === bbKey) return; bbKey = mode; const c = BBT.x; c.fillStyle = '#0a0a14'; c.fillRect(0, 0, 640, 900);
  c.fillStyle = '#ff2a3a'; rr(c, 30, 30, 170, 70, 14); c.fill(); c.fillStyle = '#fff'; c.font = '700 52px Space Grotesk, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText('LIVE', 115, 67);
  if (mode === 'live') { c.font = '700 100px Space Grotesk, sans-serif'; c.fillStyle = GOLD; c.fillText('HUMAN', 320, 200); c.fillStyle = '#fff'; c.font = '700 60px Space Grotesk, sans-serif'; c.fillText('vs', 320, 280); c.font = '700 120px Space Grotesk, sans-serif'; c.fillStyle = CYAN; c.fillText('AI', 320, 370); drawGo(c, 90, 450, 460, 50); }
  else scoreCanvas(c, 640, 900, mode[0], mode[1], mode.length > 2 ? 'FINAL' : 'GAME ' + (+mode[0] + +mode[1]), mode.length > 2 ? 'AI WINS THE MATCH' : 'AI WINS');
  BBT.t.needsUpdate = true; }
const BLD = []; for (let i = 0; i < 9; i++) { const w = 3 + rnd(i) * 2.5, h = 8 + rnd(i + 5) * 14; const b = box(w, h, 4, [0x1e2238, 0x262a44, 0x1a2a34][i % 3], 1.0, street); b.position.set(-14 + i * 3.6, h / 2, -12 - rnd(i * 2) * 3); BLD.push(b);
  const wt = canvasTex(128, 256); const c = wt.x; c.fillStyle = '#0a0c18'; c.fillRect(0, 0, 128, 256); for (let y = 0; y < 16; y++) for (let x = 0; x < 6; x++) if (rnd(i * 99 + y * 7 + x) > 0.45) { c.fillStyle = rnd(y + x * 3 + i) > 0.6 ? '#ffd890' : '#90c8ff'; c.fillRect(8 + x * 20, 8 + y * 15, 12, 9); }
  wt.t.needsUpdate = true; const f = plane(w - 0.3, h - 0.6, texMat(wt), street); f.position.set(b.position.x, h / 2, b.position.z + 2.02); }
for (let i = 0; i < 7; i++) { const w = 3 + rnd(i + 40) * 2, h = 7 + rnd(i + 45) * 10; const b = box(w, h, 4, [0x262a44, 0x1e2238][i % 2], 1.0, street); b.position.set(-11 + i * 3.7, h / 2, 9 + rnd(i) * 2);
  const wt = canvasTex(128, 256); const c = wt.x; c.fillStyle = '#0a0c18'; c.fillRect(0, 0, 128, 256); for (let y = 0; y < 16; y++) for (let x = 0; x < 6; x++) if (rnd(i * 77 + y * 5 + x) > 0.45) { c.fillStyle = rnd(y + x * 5 + i) > 0.5 ? '#ffd890' : '#ff8ac0'; c.fillRect(8 + x * 20, 8 + y * 15, 12, 9); }
  wt.t.needsUpdate = true; const f = plane(w - 0.3, h - 0.6, texMat(wt), street); f.rotation.y = Math.PI; f.position.set(b.position.x, h / 2, b.position.z - 2.02); }
const BB = new THREE.Group(); street.add(BB); BB.position.set(-2.3, 3.6, -3.2); BB.rotation.y = 0.75;
box(2.5, 3.4, 0.2, 0x07070c, 1.0, BB); plane(2.36, 3.3, texMat(BBT), BB).position.z = 0.11; box(0.2, 2.0, 0.2, 0x2a2a34, 1.0, BB).position.set(0, -2.6, -0.1);
const bbLight = new THREE.PointLight(0x7ad8ff, 20, 10, 1.3); bbLight.position.set(-1.2, 3.2, -1.6); street.add(bbLight);
const CROWD = []; for (let i = 0; i < 11; i++) { const b = bean(CROWDC[i % 10], { hair: HAIRC[i % 5] }); street.add(b.g); phoneIn(b, 1, 0x9ad8ff); CROWD.push(b);
  b.g.position.set(-0.4 + (i % 4) * 0.85 + (Math.floor(i / 4) % 2) * 0.4, 0, -0.6 - Math.floor(i / 4) * 1.1 + rnd(i) * 0.3); b.g.scale.setScalar(0.92 + rnd(i * 4) * 0.12); }
const CARS = []; for (let i = 0; i < 3; i++) { const c = new THREE.Group(); street.add(c); box(1.9, 0.5, 0.9, [0xd04040, 0xe0e0e0, 0x3a6ad0][i], 1.03, c).position.y = 0.4; box(1.1, 0.4, 0.8, 0x2a3a50, 1.03, c).position.set(-0.1, 0.85, 0);
  for (const x of [-0.6, 0.6]) for (const z of [-0.45, 0.45]) { const w = inked(new THREE.CylinderGeometry(0.17, 0.17, 0.1, 14), toon(0x111111), 1.05, c); w.rotation.x = Math.PI / 2; w.position.set(x, 0.17, z); }
  const hl = new THREE.Mesh(new THREE.SphereGeometry(0.07, 8, 6), flat(0xfff2c0)); hl.position.set(0.95, 0.45, 0.3); c.add(hl); CARS.push(c); }
const NEON = []; for (let i = 0; i < 5; i++) { const n = new THREE.Mesh(new THREE.BoxGeometry(0.08, 1.6, 0.08), flat([0xff3d7f, 0x3de8ff, 0xc6ff3d, 0xffc83d, 0xff3d7f][i])); n.position.set(2.2 + i * 1.3, 2.4 + rnd(i) * 1.5, -6.5); street.add(n); NEON.push(n); }

// ============================ COSMOS ============================
const cosmos = mkSet('cosmos');
const BIGB = canvasTex(1024, 1024); { const c = BIGB.x; drawGo(c, 0, 0, 1024, 90); BIGB.t.needsUpdate = true; }
const COSB = plane(3.2, 3.2, texMat(BIGB), cosmos); COSB.rotation.x = -Math.PI / 2 + 0.35; COSB.position.set(0, 0, -0.5);
const COSLEE = mkLee(); cosmos.add(COSLEE.g); COSLEE.g.scale.setScalar(0.22);
const RISE = []; for (let i = 0; i < 70; i++) { const m = new THREE.Mesh(new THREE.SphereGeometry(0.035, 10, 8), new THREE.MeshBasicMaterial({ color: i % 2 ? 0xffffff : 0x9ad8ff, toneMapped: false })); cosmos.add(m); RISE.push(m); }
const POS1 = labelPlane('10¹⁷⁰', '#C6FF3D', 210, 1024, 300, 2.4, 0.7); cosmos.add(POS1); POS1.position.set(0, 3.15, -1.2);
const POS2 = labelPlane('POSSIBLE POSITIONS', '#ffffff', 84, 1024, 130, 2.3, 0.29); cosmos.add(POS2); POS2.position.set(0, 2.62, -1.2);
const POS3 = labelPlane('MORE THAN ATOMS\nIN THE UNIVERSE', '#b8b8c4', 70, 1024, 200, 2.2, 0.43); cosmos.add(POS3); POS3.position.set(0, 2.15, -1.2);

// ============================ STUDIO (commentary) ============================
const studio = mkSet('studio');
mkFloor(studio, 20, 20, 0x1c1c2a); mkWall(studio, 20, 10, 0, 5, -2.6, 0, 0x14243e);
for (let i = 0; i < 6; i++) { const s = box(0.08, 4, 0.05, 0x3de8ff, 1.0, studio); s.children[0].material = flat(0x2a6aa8); s.position.set(-3.5 + i * 1.4, 2.5, -2.55); }
const DEMO = canvasTex(1024, 1024); let demoKey = -1;
function drawDemo(k) { const key = Math.round(k * 10); if (key === demoKey) return; demoKey = key; const c = DEMO.x; drawGo(c, 0, 0, 1024, 70, k > 0.05 ? [[...M37, 0, k > 0.5 ? CYAN : null]] : []); DEMO.t.needsUpdate = true; }
const DEMOB = new THREE.Group(); studio.add(DEMOB); DEMOB.position.set(0, 1.85, -1.9);
box(2.1, 2.1, 0.1, 0x07070c, 1.0, DEMOB); plane(2.0, 2.0, texMat(DEMO), DEMOB).position.z = 0.07;
const COMS = [0x6a3a7a, 0x2e6a52].map((c, i) => { const b = bean(c, { hair: HAIRC[i + 1] }); if (i) glasses(b); studio.add(b.g); return b; });
const QB = labelPlane('A MISTAKE?', '#ffffff', 76, 600, 170, 1.5, 0.43, '#c0303a', '#07070c'); studio.add(QB);
const BIGSTONE = new THREE.Mesh(new THREE.SphereGeometry(0.05, 18, 12), SBLACK); BIGSTONE.scale.z = 0.4; studio.add(BIGSTONE);

// ============================ CORRIDOR (hotel) ============================
const corr = mkSet('corridor');
mkFloor(corr, 3.4, 40, 0x3a2430).position.z = -10;
const runner = mkFloor(corr, 1.3, 40, 0x7a2a34); runner.position.set(0, 0.005, -10);
for (const sx of [-1, 1]) { const w = mkWall(corr, 40, 3.2, sx * 1.7, 1.6, -10, -sx * Math.PI / 2, 0x3a3048); }
const ceil = new THREE.Mesh(new THREE.PlaneGeometry(3.4, 40), toon(0x2a2434)); ceil.rotation.x = Math.PI / 2; ceil.position.set(0, 3.2, -10); corr.add(ceil);
for (let i = 0; i < 6; i++) { for (const sx of [-1, 1]) { const d = box(0.05, 2.2, 1.0, 0x5a3a2a, 1.02, corr); d.position.set(sx * 1.68, 1.1, -2 - i * 3.2 - (sx > 0 ? 1.6 : 0));
    const sc = new THREE.Mesh(new THREE.SphereGeometry(0.1, 10, 8), flat(0xffe0a0)); sc.position.set(sx * 1.6, 2.2, -0.4 - i * 3.2 - (sx > 0 ? 1.6 : 0)); corr.add(sc); } }
const CL = [0, 1, 2].map(i => { const l = new THREE.PointLight(0xffc880, 6, 7, 1.2); l.position.set(0, 2.6, -1 - i * 4); corr.add(l); return l; });
const WINT = canvasTex(256, 256); { const c = WINT.x; const g = c.createLinearGradient(0, 0, 0, 256); g.addColorStop(0, '#0a1030'); g.addColorStop(1, '#2a2a5a'); c.fillStyle = g; c.fillRect(0, 0, 256, 256);
  for (let i = 0; i < 14; i++) { c.fillStyle = '#141a34'; const h = 60 + rnd(i) * 140; c.fillRect(i * 19, 256 - h, 17, h); for (let k = 0; k < 10; k++) if (rnd(i * 13 + k) > 0.5) { c.fillStyle = '#ffd890'; c.fillRect(i * 19 + 4, 256 - h + 8 + k * 12, 4, 4); } } WINT.t.needsUpdate = true; }
plane(3.4, 3.2, texMat(WINT), corr).position.set(0, 1.6, -26);
const CLEE = mkLee(); corr.add(CLEE.g);

// ============================ MIND (inside the AI) ============================
const mind = mkSet('mind');
const NODES = []; const nodeGeo = new THREE.SphereGeometry(0.05, 8, 6);
for (let i = 0; i < 140; i++) { const a = rnd(i) * Math.PI * 2, e = (rnd(i + 50) - 0.5) * 2.4, r = 3.2 + rnd(i + 90) * 4; const m = new THREE.Mesh(nodeGeo, new THREE.MeshBasicMaterial({ color: 0x3de8ff, toneMapped: false, transparent: true }));
  m.position.set(Math.cos(a) * r, 1.8 + e * 2.2, Math.sin(a) * r - 3); mind.add(m); NODES.push(m); }
{ const pts = []; NODES.forEach((n, i) => { NODES.forEach((m, j) => { if (j > i && n.position.distanceTo(m.position) < 1.9) pts.push(n.position.x, n.position.y, n.position.z, m.position.x, m.position.y, m.position.z); }); });
  const g = new THREE.BufferGeometry(); g.setAttribute('position', new THREE.Float32BufferAttribute(pts, 3)); var NET = new THREE.LineSegments(g, new THREE.LineBasicMaterial({ color: 0x1e6a8a, transparent: true, opacity: 0.7, toneMapped: false })); mind.add(NET); }
const ORB = mkOrb(mind);
const DOT = canvasTex(640, 900); let dotKey = '';
function drawDots(title, col, k) { const key = title + col + Math.round(k * 20); if (key === dotKey) return; dotKey = key; const c = DOT.x;
  c.fillStyle = '#0a0a12'; rr(c, 4, 4, 632, 892, 40); c.fill(); c.strokeStyle = col; c.lineWidth = 14; rr(c, 10, 10, 620, 880, 36); c.stroke();
  c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = '#fff'; c.font = '700 64px Space Grotesk, sans-serif'; title.split('\n').forEach((l, i) => c.fillText(l, 320, 80 + i * 70));
  c.font = '700 120px Space Grotesk, sans-serif'; c.fillStyle = col; c.fillText('1 IN 10,000', 320, title.includes('\n') ? 250 : 190);
  const x0 = 70, y0 = title.includes('\n') ? 330 : 280, S = 500, n = 100, st = S / n; c.fillStyle = '#3a3a4a';
  const shown = Math.floor(clamp(k * 1.6) * n);
  c.fillStyle = '#6a6a84'; for (let y = 0; y < shown; y++) for (let x = 0; x < n; x++) c.fillRect(x0 + x * st, y0 + y * st, st * 0.72, st * 0.72);
  if (k > 0.5) { const X = x0 + 63 * st, Y = y0 + 41 * st; c.fillStyle = col; c.beginPath(); c.arc(X, Y, 14, 0, 7); c.fill(); c.strokeStyle = col; c.lineWidth = 6; c.beginPath(); c.arc(X, Y, 30 + 8 * Math.sin(k * 30), 0, 7); c.stroke(); }
  DOT.t.needsUpdate = true; }
const DOTB = new THREE.Group(); mind.add(DOTB); box(1.46, 2.04, 0.06, 0x07070c, 1.0, DOTB); plane(1.4, 1.97, texMat(DOT), DOTB).position.z = 0.07;
const WINB = canvasTex(640, 900); let winKey = '';
function drawWin(k) { const key = Math.round(k * 30); if (key === winKey) return; winKey = key; const c = WINB.x;
  c.fillStyle = '#0a0a12'; rr(c, 4, 4, 632, 892, 40); c.fill(); c.strokeStyle = '#ff3344'; c.lineWidth = 14; rr(c, 10, 10, 620, 880, 36); c.stroke();
  c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillStyle = '#fff'; c.font = '700 64px Space Grotesk, sans-serif'; c.fillText('AI WIN CHANCE', 320, 90);
  const v = k < 0.2 ? 0.7 : lerp(0.7, 0.12, ease((k - 0.2) / 0.6)); const top = 820 - v * 620;
  c.fillStyle = '#1a1a24'; c.fillRect(200, 200, 240, 620); c.fillStyle = v > 0.5 ? CYAN : '#ff3344'; c.fillRect(200, top, 240, 820 - top);
  c.font = '700 110px Space Grotesk, sans-serif'; c.fillStyle = '#fff'; c.lineWidth = 12; c.strokeStyle = '#07070c'; const txt = k < 0.2 ? '70%' : k < 0.85 ? Math.round(v * 100) + '%' : '???'; c.strokeText(txt, 320, Math.min(top - 70, 720)); c.fillText(txt, 320, Math.min(top - 70, 720));
  WINB.t.needsUpdate = true; }
const WINBD = new THREE.Group(); mind.add(WINBD); box(1.46, 2.04, 0.06, 0x07070c, 1.0, WINBD); plane(1.4, 1.97, texMat(WINB), WINBD).position.z = 0.07;
const FLOAT = []; for (let i = 0; i < 18; i++) { const s = new THREE.Mesh(new THREE.SphereGeometry(0.07, 14, 10), i % 2 ? SWHITE : SBLACK); s.scale.y = 0.45; mind.add(s); FLOAT.push(s); }
// duel (question shot): Lee at a board across from the orb
const DUEL = new THREE.Group(); mind.add(DUEL);
const dfl = new THREE.Mesh(new THREE.CircleGeometry(2.6, 48), toon(0x141a2a)); dfl.rotation.x = -Math.PI / 2; DUEL.add(dfl);
const DT = box(1.5, 0.08, 1.1, 0x5a3a24, 1.02, DUEL); DT.position.y = 0.72; box(1.3, 0.6, 0.9, 0x2e1e14, 1.0, DUEL).position.y = 0.38;
const DGOB = mkGoban(DUEL); const D37 = mkSpecial(DUEL, 0x3de8ff, false, M37), D78 = mkSpecial(DUEL, 0xffc83d, true, M78); D37.beam.visible = D78.beam.visible = false;
const DLEE = mkLee(); DUEL.add(DLEE.g);
const duelSpot = new THREE.SpotLight(0xfff0d8, 0, 12, 0.6, 0.5, 1.2); duelSpot.position.set(0, 6, 2); duelSpot.target.position.set(0, 0.8, 0); mind.add(duelSpot, duelSpot.target);

// ============================ PRESS ROOM ============================
const press = mkSet('press');
mkFloor(press, 30, 30, 0x2a2a34); mkWall(press, 30, 10, 0, 5, -2.2, 0, 0x1b2a4a);
const BACKT = canvasTex(512, 512); { const c = BACKT.x; c.fillStyle = '#1e3260'; c.fillRect(0, 0, 512, 512); c.strokeStyle = '#2a4a80'; c.lineWidth = 6; for (let i = 0; i < 8; i++) for (let j = 0; j < 8; j++) { c.beginPath(); c.arc(32 + i * 64, 32 + j * 64, 12, 0, 7); c.stroke(); } BACKT.t.needsUpdate = true; }
const back = plane(5.5, 3.6, texMat(BACKT), press); back.position.set(0, 2.0, -2.15);
const PT = new THREE.Group(); press.add(PT); PT.position.set(0, 0, -0.9);
box(2.8, 0.08, 0.9, 0xf0f0f0, 1.02, PT).position.y = 0.74; box(2.8, 0.7, 0.05, 0x1b2a4a, 1.0, PT).position.set(0, 0.38, 0.44);
const MICS = []; for (let i = 0; i < 5; i++) { const m = new THREE.Group(); PT.add(m); m.scale.setScalar(0.6); m.position.set(-0.35 + i * 0.17, 0.78, 0.15 + (i % 2) * 0.05); m.rotation.x = -0.5 + (i - 2) * 0.05; m.rotation.z = (i - 2) * 0.18;
  box(0.025, 0.35, 0.025, 0x1a1a1a, 1.0, m).position.y = 0.17; const hd = inked(new THREE.SphereGeometry(0.05, 10, 8), toon([0xd04040, 0x3a6ad0, 0xe0e0e0, 0x40a060, 0xe0a040][i]), 1.08, m); hd.position.y = 0.37; MICS.push(m); }
const PLEE = mkLee(); press.add(PLEE.g);
const REPS = []; for (let i = 0; i < 9; i++) { const b = bean(CROWDC[(i + 3) % 10], { hair: HAIRC[i % 5] }); press.add(b.g); const cam = box(0.26, 0.18, 0.2, 0x111116, 1.05, b.arms[i % 2]); cam.position.set(0, -0.6, 0.12); REPS.push(b); }
const BUB = {}; for (const [k, txt, w, h] of [['five', '5 – 0', 1.2, 0.6], ['priceless', 'PRICELESS', 1.6, 0.5], ['quote', 'THERE IS AN ENTITY\nTHAT CANNOT\nBE DEFEATED', 1.7, 0.95]]) {
  const b = labelPlane(txt, k === 'quote' ? '#ffffff' : k === 'five' ? '#C6FF3D' : GOLD, k === 'quote' ? 64 : k === 'five' ? 150 : 100, 700, k === 'quote' ? 400 : 260, w, h, '#16161e', '#ffffff'); press.add(b); BUB[k] = b; }
const pressSpot = new THREE.SpotLight(0xfff0d8, 0, 10, 0.45, 0.6, 1.2); pressSpot.position.set(0, 5, 1.5); pressSpot.target.position.set(0, 1.0, -1.3); press.add(pressSpot, pressSpot.target);
const flashL = new THREE.PointLight(0xffffff, 0, 8, 1.5); flashL.position.set(0, 2, 1.5); press.add(flashL);
