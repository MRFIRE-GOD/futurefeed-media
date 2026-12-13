// =====================================================================
// film5 — "One server. $460 million. 45 minutes." (Knight Capital, 1 Aug 2012)
// =====================================================================
const V3 = (x, y, z) => new THREE.Vector3(x, y, z);
const box = (w, h, d, c, k = 1.02, parent) => inked(new THREE.BoxGeometry(w, h, d), toon(c), k, parent);
function rr(c, x, y, w, h, r) { c.beginPath(); c.moveTo(x + r, y); c.arcTo(x + w, y, x + w, y + h, r); c.arcTo(x + w, y + h, x, y + h, r); c.arcTo(x, y + h, x, y, r); c.arcTo(x, y, x + w, y, r); c.closePath(); }
const plane = (w, h, mat, parent) => { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), mat); if (parent) parent.add(m); return m; };
const texMat = (T, extra = {}) => new THREE.MeshBasicMaterial({ map: T.t, toneMapped: false, ...extra });
function tie(b, color) { const t = new THREE.Mesh(new THREE.PlaneGeometry(0.1, 0.34), flat(color)); t.position.set(0, 0.86, 0.51); b.torso.add(t);
  const c1 = new THREE.Mesh(new THREE.CircleGeometry(0.16, 3), flat(0xffffff)); c1.rotation.z = Math.PI; c1.position.set(0, 1.04, 0.505); b.torso.add(c1); }
function labelPlane(text, color, size, w, h, W, H) { const L = canvasTex(w, h); L.x.font = `700 ${size}px Space Grotesk, sans-serif`; L.x.textAlign = 'center'; L.x.textBaseline = 'middle';
  L.x.lineWidth = 8; L.x.strokeStyle = '#07070c'; L.x.strokeText(text, w / 2, h / 2); L.x.fillStyle = color; L.x.fillText(text, w / 2, h / 2);
  return new THREE.Mesh(new THREE.PlaneGeometry(W, H), new THREE.MeshBasicMaterial({ map: L.t, transparent: true, toneMapped: false })); }
const money = n => '$' + Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ',');

// ---------------- textures ----------------
const SYMS = ['ALPH', 'BRCK', 'CNDR', 'DYNX', 'EVRA', 'FLUX', 'GRVT', 'HALO', 'IONQ', 'JADE', 'KOVA', 'LUMN'];
const TICK = canvasTex(768, 520); let tickKey = '';
function drawTick(mode, t) { // mode: 'norm' | 'crash'
  const q = Math.floor(t * 4); const key = mode + q; if (key === tickKey) return; tickKey = key; const c = TICK.x;
  c.fillStyle = mode === 'crash' ? '#1a0508' : '#050c16'; c.fillRect(0, 0, 768, 520);
  for (let i = 0; i < 6; i++) { const x = 30, y = 66 + i * 70; const r = rnd(i * 7 + (mode === 'crash' ? q : Math.floor(q / 3)) * 13);
    const up = mode === 'crash' ? r < 0.1 : r > 0.4; const pct = ((mode === 'crash' ? 9 : 1.2) * r + 0.1).toFixed(1);
    c.font = '700 54px JetBrains Mono, monospace'; c.fillStyle = '#e8eef8'; c.fillText(SYMS[i + (mode === 'crash' ? 0 : 6)], x, y);
    c.fillStyle = '#9fb0c8'; c.fillText((20 + rnd(i) * 80).toFixed(2), x + 210, y);
    c.fillStyle = up ? '#3dff8a' : '#ff3b30'; c.fillText((up ? '▲' : '▼') + pct + '%', x + 470, y); }
  c.fillStyle = mode === 'crash' ? '#ff3b30' : '#c6ff3d'; c.fillRect(0, 462, 768, 58); c.fillStyle = '#07070c'; c.font = '700 40px JetBrains Mono, monospace';
  const msg = mode === 'crash' ? '  SELL  BUY  SELL  BUY  SELL  BUY  SELL  BUY  SELL  BUY  ' : '  MARKET OPEN  •  ALPH +0.4  BRCK -0.2  CNDR +1.1  DYNX +0.3  ';
  const off = (t * 220) % 700; c.fillText(msg + msg, -off, 505);
  TICK.t.needsUpdate = true; }
drawTick('norm', 0);
const CNT = canvasTex(1024, 560); let cntKey = '';
function drawCounter(v, sub, red = true) { const key = Math.round(v / 1e5) + sub + red; if (key === cntKey) return; cntKey = key; const c = CNT.x;
  c.fillStyle = '#0a0a0e'; c.fillRect(0, 0, 1024, 560); c.strokeStyle = red ? '#ff3b30' : '#c6ff3d'; c.lineWidth = 14; rr(c, 8, 8, 1008, 544, 30); c.stroke();
  c.textAlign = 'center'; c.font = '700 100px Space Grotesk, sans-serif'; c.fillStyle = '#ffffff'; c.fillText('LOSS', 512, 120);
  c.font = '700 112px JetBrains Mono, monospace'; c.fillStyle = red ? '#ff3b30' : '#c6ff3d'; c.fillText('-' + money(v), 512, 300);
  c.font = '700 66px Space Grotesk, sans-serif'; c.fillStyle = '#ffd23d'; c.fillText(sub, 512, 440); c.textAlign = 'left'; CNT.t.needsUpdate = true; }
drawCounter(460e6, 'IN 45 MINUTES');
const MON_G = canvasTex(256, 160), MON_R = canvasTex(256, 160);
for (const [T, up] of [[MON_G, true], [MON_R, false]]) { const c = T.x; c.fillStyle = '#08121e'; c.fillRect(0, 0, 256, 160); c.strokeStyle = up ? '#3dff8a' : '#ff3b30'; c.lineWidth = 6; c.beginPath();
  for (let i = 0; i <= 12; i++) { const y = up ? 130 - i * 8 + rnd(i) * 30 : 30 + i * 8 + rnd(i) * 26; i ? c.lineTo(10 + i * 19.5, y) : c.moveTo(10, y); } c.stroke();
  c.fillStyle = up ? '#3dff8a' : '#ff3b30'; c.font = '700 30px JetBrains Mono, monospace'; c.fillText(up ? '+0.8%' : '-9.4%', 140, 36); T.t.needsUpdate = true; }
const INBOX = canvasTex(640, 420); let inboxKey = -1;
function drawInbox(n) { n = Math.max(1, Math.min(97, Math.floor(n))); if (n === inboxKey) return; inboxKey = n; const c = INBOX.x;
  c.fillStyle = '#eef2f8'; c.fillRect(0, 0, 640, 420); c.fillStyle = '#25324a'; c.fillRect(0, 0, 640, 60);
  c.fillStyle = '#fff'; c.font = '700 30px Space Grotesk, sans-serif'; c.fillText('INBOX', 20, 41); c.fillStyle = '#ff3b30'; rr(c, 470, 12, 150, 38, 19); c.fill(); c.fillStyle = '#fff'; c.textAlign = 'center'; c.fillText(String(n), 545, 42); c.textAlign = 'left';
  for (let i = 0; i < 6; i++) { const y = 74 + i * 58; c.fillStyle = i % 2 ? '#ffffff' : '#f6f8fc'; c.fillRect(0, y, 640, 56); c.fillStyle = '#ff3b30'; c.beginPath(); c.arc(26, y + 28, 9, 0, 7); c.fill();
    c.fillStyle = '#111'; c.font = '700 24px Inter, sans-serif'; c.fillText('Power Peg disabled', 48, y + 25); c.fillStyle = '#6a7486'; c.font = '600 18px Inter, sans-serif'; c.fillText('automated alert • 8:' + String(1 + Math.max(0, n - i) % 59).padStart(2, '0') + ' AM', 48, y + 47); }
  INBOX.t.needsUpdate = true; }
drawInbox(97);
const CHART = canvasTex(600, 760); let chartKey = -1;
function drawChart(k) { const q = Math.round(k * 60); if (q === chartKey) return; chartKey = q; const c = CHART.x;
  c.fillStyle = '#0b1220'; c.fillRect(0, 0, 600, 760); c.strokeStyle = '#ffffff'; c.lineWidth = 8; rr(c, 4, 4, 592, 752, 30); c.stroke();
  c.fillStyle = '#ffffff'; c.font = '700 54px Space Grotesk, sans-serif'; c.textAlign = 'center'; c.fillText('SHARE PRICE', 300, 82);
  c.strokeStyle = '#2a3650'; c.lineWidth = 2; for (let i = 0; i < 6; i++) { c.beginPath(); c.moveTo(50, 150 + i * 100); c.lineTo(560, 150 + i * 100); c.stroke(); }
  const pts = [[60, 190], [120, 182], [170, 196], [215, 188], [250, 200], [300, 470], [350, 520], [400, 610], [460, 640], [540, 660]];
  const n = 1 + (pts.length - 1) * k; c.strokeStyle = '#ff3b30'; c.lineWidth = 12; c.lineJoin = 'round'; c.beginPath();
  for (let i = 0; i < Math.floor(n); i++) i ? c.lineTo(...pts[i]) : c.moveTo(...pts[i]);
  const f = n - Math.floor(n), j = Math.floor(n); if (j < pts.length && j > 0) c.lineTo(lerp(pts[j - 1][0], pts[j][0], f), lerp(pts[j - 1][1], pts[j][1], f)); c.stroke();
  if (k > 0.75) { c.fillStyle = '#ff3b30'; c.font = '700 96px Space Grotesk, sans-serif'; c.fillText('− HALF', 300, 400); }
  c.textAlign = 'left'; CHART.t.needsUpdate = true; }
drawChart(1);
const CLOCK = canvasTex(256, 256); let clockKey = '';
function drawClock(h, m) { const key = h + ':' + m.toFixed(2); if (key === clockKey) return; clockKey = key; const c = CLOCK.x;
  c.clearRect(0, 0, 256, 256); c.fillStyle = '#f6f1e2'; c.beginPath(); c.arc(128, 128, 120, 0, 7); c.fill(); c.lineWidth = 12; c.strokeStyle = '#2a2a30'; c.stroke();
  c.fillStyle = '#2a2a30'; for (let i = 0; i < 12; i++) { const a = i / 12 * Math.PI * 2; c.save(); c.translate(128 + Math.sin(a) * 98, 128 - Math.cos(a) * 98); c.rotate(a); c.fillRect(-4, -12, 8, 24); c.restore(); }
  const hand = (a, L, w) => { c.save(); c.translate(128, 128); c.rotate(a); c.fillRect(-w / 2, -L, w, L + 12); c.restore(); };
  c.fillStyle = '#1a1a20'; hand((h % 12 + m / 60) / 12 * Math.PI * 2, 60, 12); c.fillStyle = '#c8141c'; hand(m / 60 * Math.PI * 2, 92, 8);
  c.beginPath(); c.arc(128, 128, 10, 0, 7); c.fill(); CLOCK.t.needsUpdate = true; }
drawClock(9, 30);
// rack LED panels: state -> two blink frames
function ledTex(state, ph) { const T = canvasTex(64, 256); const c = T.x; c.fillStyle = '#0a0c10'; c.fillRect(0, 0, 64, 256);
  const col = { idle: ['#2a6aff', '#123070'], new: ['#3dff8a', '#14602e'], old: ['#ff3b30', '#5a1010'], off: ['#1a1c22', '#1a1c22'] }[state];
  for (let r = 0; r < 14; r++) for (let k = 0; k < 3; k++) { const on = rnd(r * 3 + k + ph * 57) > (state === 'old' ? 0.25 : 0.45); c.fillStyle = on ? col[0] : col[1]; c.fillRect(8 + k * 18, 8 + r * 17.5, 12, 9); }
  T.t.needsUpdate = true; return T; }
const LED = {}; for (const s of ['idle', 'new', 'old', 'off']) LED[s] = [ledTex(s, 0), ledTex(s, 1)].map(T => texMat(T));
function cubeTex(word, bg) { const T = canvasTex(128, 128); const c = T.x; c.fillStyle = bg; c.fillRect(0, 0, 128, 128); c.strokeStyle = '#07070c'; c.lineWidth = 10; c.strokeRect(0, 0, 128, 128);
  c.fillStyle = '#fff'; c.font = '700 40px Space Grotesk, sans-serif'; c.textAlign = 'center'; c.fillText(word, 64, 78); T.t.needsUpdate = true; return new THREE.MeshBasicMaterial({ map: T.t, toneMapped: false }); }
const BUYM = cubeTex('BUY', '#18a058'), SELLM = cubeTex('SELL', '#d0302a');

// ======================= TRADING FLOOR =======================
const floor = mkSet('floor');
{ const fl = plane(80, 80, toon(0x1e2636), floor); fl.rotation.x = -Math.PI / 2;
  const back = box(26, 12, 0.4, 0x15213a, 1.0, floor); back.position.set(0, 6, -9.2);
  for (const sx of [-1, 1]) { const w = box(0.4, 12, 22, 0x1a2842, 1.0, floor); w.position.set(sx * 9.5, 6, 1); }
  for (let i = 0; i < 5; i++) { const l = plane(14, 0.25, flat(0xdfe8ff), floor); l.rotation.x = Math.PI / 2; l.position.set(0, 9.5, -7 + i * 3.4); }
}
const TICKW = plane(7.4, 5.01, texMat(TICK), floor); TICKW.position.set(0, 3.7, -8.95);
box(7.8, 5.4, 0.2, 0x0a0a10, 1.0, floor).position.set(0, 3.7, -9.08);
const CNTW = plane(6.0, 3.28, texMat(CNT), floor); CNTW.position.set(0, 8.3, -8.95);
const DESKS = [];
const TRADERS = [];
[[-2.4, -5], [0, -5], [2.4, -5], [-2.3, -2], [0.1, -2], [2.5, -2], [-2.2, 1], [0, 1], [2.2, 1]].forEach(([x, z], i) => {
  const g = new THREE.Group(); g.position.set(x, 0, z); floor.add(g);
  box(2.0, 0.09, 1.0, 0x2c2f3a, 1.03, g).position.set(0, 0.76, 0.35);
  for (const sx of [-1, 1]) box(0.08, 0.76, 0.9, 0x2c2f3a, 1.05, g).position.set(sx * 0.94, 0.38, 0.35);
  const mons = [];
  for (const sx of [-1, 1]) { const m = new THREE.Group(); m.position.set(sx * 0.68, 1.12, 0.5); m.rotation.y = Math.PI + sx * 0.5; g.add(m);
    box(0.72, 0.46, 0.05, 0x14161c, 1.05, m); const s = plane(0.64, 0.4, texMat(MON_G), m); s.position.z = 0.03; mons.push(s);
    box(0.06, 0.3, 0.06, 0x14161c, 1.1, g).position.set(sx * 0.68, 0.9, 0.5); }
  const b = bean([0xf2f4f8, 0x9cc0ea, 0xf2f4f8, 0xe8b8c0, 0xf2f4f8, 0x9cc0ea, 0xb8e0c8, 0xf2f4f8, 0x9cc0ea][i], { hair: [0x2a1a12, 0x6b4a2b, 0x1b1410, 0xd9b26a, 0x3a2a1c, 0x8a3a1c, 0x1b1410, 0x4a3a2a, 0xb08a5a][i], skin: [SKIN, 0xc99a7a, 0x8a5a3a, SKIN, 0xe8c4a8, 0xd9a882, 0x9a6a48, SKIN, 0xe8c4a8][i] });
  tie(b, [0xc8141c, 0x1a2a6a, 0x2a2a30, 0x1a6a4a, 0x8a1a4a, 0xc8141c, 0x1a2a6a, 0x6a4a1a, 0x2a2a30][i]); g.add(b.g); b.g.position.set(0, -0.35, -0.25); b.feet.forEach(f => f.visible = false);
  DESKS.push({ g, mons, x, z }); TRADERS.push(b);
});
// office corner (x = -20): the warning emails nobody reads
const OFF = new THREE.Group(); OFF.position.set(-20, 0, 0); floor.add(OFF);
{ const w = box(10, 8, 0.3, 0x223a4a, 1.0, OFF); w.position.set(0, 4, -3);
  box(2.6, 0.1, 1.1, 0x5a4636, 1.03, OFF).position.set(-0.6, 0.8, -1.2); for (const sx of [-1, 1]) box(0.1, 0.8, 1.0, 0x5a4636, 1.05, OFF).position.set(-0.6 + sx * 1.2, 0.4, -1.2);
  const plant = inked(new THREE.SphereGeometry(0.45, 12, 10), toon(0x3a8a4a), 1.06, OFF); plant.position.set(2.8, 1.4, -2.2); box(0.5, 0.9, 0.5, 0xc8b8a0, 1.05, OFF).position.set(2.8, 0.45, -2.2);
  const cm = inked(new THREE.CylinderGeometry(0.4, 0.4, 0.05, 32), toon(0xf6f1e2), 1.08, OFF); cm.rotation.x = Math.PI / 2; cm.position.set(1.6, 3.6, -2.8);
}
const OCLK = plane(0.74, 0.74, new THREE.MeshBasicMaterial({ map: CLOCK.t, transparent: true, toneMapped: false }), OFF); OCLK.position.set(1.6, 3.6, -2.75);
const IMON = new THREE.Group(); IMON.position.set(-0.9, 1.45, -1.35); IMON.rotation.y = 0.18; OFF.add(IMON);
box(1.5, 1.0, 0.07, 0x14161c, 1.04, IMON); const INBOXS = plane(1.4, 0.92, texMat(INBOX), IMON); INBOXS.position.z = 0.04; box(0.08, 0.5, 0.08, 0x14161c, 1.1, OFF).position.set(-0.9, 1.0, -1.4);
const IGLOW = new THREE.PointLight(0xff4040, 0, 4, 1.5); IGLOW.position.set(-0.9, 1.5, -0.6); OFF.add(IGLOW);
const WORKER = bean(0xf2f4f8, { hair: 0x6b4a2b, skin: 0xe8c4a8 }); tie(WORKER, 0x1a2a6a); OFF.add(WORKER.g);
const MUG = inked(new THREE.CylinderGeometry(0.1, 0.09, 0.22, 12), toon(0xc6ff3d), 1.1, null);
WORKER.arms[1].add(MUG); MUG.position.set(0, -0.62, 0.08);
// the pile of unwanted trades (x = +20)
const PILE = new THREE.Group(); PILE.position.set(20, 0, -2); floor.add(PILE);
const PBOX = [];
{ let n = 0; for (let lay = 0; lay < 6; lay++) for (let i = 0; i < 9 - lay; i++) for (let j = 0; j < 2; j++) { if (n > 90) break;
    const m = new THREE.Mesh(new THREE.BoxGeometry(0.9, 0.9, 0.9), [BUYM, SELLM][(i + lay + j) % 2]); const x = (i - (8 - lay) / 2) * 0.95, y = 0.45 + lay * 0.92, z = (j - 0.5) * 0.95 - lay * 0.05;
    m.position.set(x, y, z); m.userData = { x, y, z, d: lay * 0.12 + rnd(n) * 0.3, r: rnd(n + 7) }; PILE.add(m); PBOX.push(m); n++; } }
const PILEL = label('$7 BILLION', '#ffffff', 96, 640, 128); PILEL.scale.set(5, 1.0, 1); PILEL.position.set(0, 7.0, 0); PILE.add(PILEL);
const PILEL2 = label('OF TRADES NOBODY WANTED', '#ffd23d', 50, 900, 100); PILEL2.scale.set(6.2, 0.69, 1); PILEL2.position.set(0, 6.1, 0); PILE.add(PILEL2);
const PCNT = plane(5, 2.73, texMat(CNT, { transparent: true }), PILE); PCNT.position.set(0, 7.0, 0.6);
const BOSS = bean(0x2a2e3a, { hair: 0x8a8a8a, skin: 0xd9a882 }); tie(BOSS, 0xc8141c); PILE.add(BOSS.g);
// price chart board (x = -40)
const CHB = new THREE.Group(); CHB.position.set(-40, 0, -2); floor.add(CHB);
box(5.0, 6.4, 0.2, 0x0a0a10, 1.02, CHB).position.set(0, 4.0, -0.15); const CHS = plane(4.8, 6.08, texMat(CHART), CHB); CHS.position.set(0, 4.0, 0);
const CHT = bean(0x9cc0ea, { hair: 0x1b1410, skin: 0x9a6a48 }); tie(CHT, 0x1a2a6a); CHB.add(CHT.g);
// flying cash
const BILLS = []; const billM = [toon(0x6ac46a, { side: THREE.DoubleSide }), toon(0x4aa85a, { side: THREE.DoubleSide })];
for (let i = 0; i < 70; i++) { const m = new THREE.Mesh(new THREE.PlaneGeometry(0.55, 0.26), billM[i % 2]); floor.add(m); m.userData = { a: rnd(i) * Math.PI * 2, s: 0.5 + rnd(i + 3), d: rnd(i + 5) }; BILLS.push(m); }

// ======================= SERVER ROOM =======================
const srv = mkSet('servers');
{ const fl = plane(30, 40, toon(0x262c36), srv); fl.rotation.x = -Math.PI / 2;
  const grid = new THREE.GridHelper(30, 50, 0x3a4250, 0x323844); grid.position.y = 0.01; srv.add(grid);
  for (const sx of [-1, 1]) { const w = box(0.3, 6, 30, 0x16303a, 1.0, srv); w.position.set(sx * 3.4, 3, -4); }
  box(8, 6, 0.3, 0x16303a, 1.0, srv).position.set(0, 3, -11);
  const ceil = box(8, 0.2, 30, 0x101820, 1.0, srv); ceil.position.set(0, 4.2, -4);
  for (let i = 0; i < 6; i++) { const l = plane(0.4, 2.2, flat(0xbfe6ff), srv); l.rotation.x = Math.PI / 2; l.position.set(0, 4.08, 1 - i * 2.4); }
}
const RACKS = [];
for (let i = 0; i < 8; i++) { const side = i % 2 ? 1 : -1, z = -1 - Math.floor(i / 2) * 2.3; const g = new THREE.Group(); g.position.set(side * 2.2, 0, z); srv.add(g);
  box(1.3, 2.8, 1.5, 0x3a4250, 1.02, g).position.y = 1.4;
  const face = new THREE.Group(); face.rotation.y = -side * Math.PI / 2; g.add(face);
  const leds = [0, 1].map(k => { const p = plane(0.5, 2.0, LED.idle[0], face); p.position.set(-0.32 + k * 0.62, 1.45, 0.66); return p; });
  const n = label(String(i + 1), '#ffffff', 100, 128, 128); n.scale.set(0.6, 0.6, 1); n.position.set(0, 3.2, 0); g.add(n);
  RACKS.push({ g, leds, side, z, n, state: 'idle' }); }
function setRack(i, state, t) { const r = RACKS[i]; r.state = state; const ph = Math.floor(t * 6 + i) % 2; r.leds.forEach((p, k) => p.material = LED[state][(ph + k) % 2]); }
const RACKL = new THREE.PointLight(0xff2a2a, 0, 6, 1.4); srv.add(RACKL);
const TECH = bean(0x3a5fa8, { hair: 0x2a1a12, skin: 0xe8c4a8 }); srv.add(TECH.g);
const LAPTOP = new THREE.Group(); TECH.torso.add(LAPTOP); LAPTOP.position.set(0, 0.9, 0.62);
{ box(0.6, 0.04, 0.42, 0x2a2a30, 1.08, LAPTOP); const s = box(0.6, 0.4, 0.03, 0x2a2a30, 1.08, LAPTOP); s.position.set(0, 0.2, -0.2); s.rotation.x = -0.25;
  const sc = plane(0.54, 0.34, flat(0x3dff8a), LAPTOP); sc.position.set(0, 0.2, -0.18); sc.rotation.x = -0.25; }
const LANYARD = new THREE.Mesh(new THREE.PlaneGeometry(0.12, 0.16), flat(0xffffff)); LANYARD.position.set(0, 0.7, 0.505); TECH.torso.add(LANYARD);
const ENGS = [0xf2f4f8, 0xd8603a, 0x6a4ab8].map((c, i) => { const b = bean(c, { hair: [0x1b1410, 0xd9b26a, 0x3a2a1c][i], skin: [0x9a6a48, SKIN, 0xd9a882][i] }); srv.add(b.g); return b; });
const PLUGS = [];
const NOTUPD = label('NOT UPDATED', '#ff5a4a', 70, 640, 128); NOTUPD.scale.set(2.4, 0.48, 1); srv.add(NOTUPD);
const NEWC = label('NEW CODE ✓', '#3dff8a', 70, 640, 128); NEWC.scale.set(2.2, 0.44, 1); srv.add(NEWC);

// ======================= INSIDE THE SERVER (code void) =======================
const vd = mkSet('void');
{ const grid = new THREE.GridHelper(120, 120, 0x5a2a9a, 0x2a1450); vd.add(grid);
  const fl = plane(120, 120, flat(0x0d0820), vd); fl.rotation.x = -Math.PI / 2; fl.position.y = -0.01; }
const GLYPH = [];
for (let i = 0; i < 60; i++) { const s = label(rnd(i) > 0.5 ? '1' : '0', ['#5a3aff', '#7a5aff', '#3dff8a'][i % 3], 90, 128, 128); s.material.opacity = 0.55; s.material.transparent = true; s.scale.set(0.5, 0.5, 1);
  s.userData = { x: (rnd(i + 1) - 0.5) * 24, y: rnd(i + 2) * 9, z: -rnd(i + 3) * 18 + 4, v: 0.2 + rnd(i + 4) * 0.4 }; vd.add(s); GLYPH.push(s); }
// crate
const CRATE = new THREE.Group(); vd.add(CRATE);
const PLANKS = [];
{ const wood = toon(0x9a7040), wood2 = toon(0x7a5630);
  const add = (w, h, d, x, y, z, m) => { const p = inked(new THREE.BoxGeometry(w, h, d), m, 1.03, CRATE); p.position.set(x, y, z); p.userData.home = [x, y, z]; PLANKS.push(p); return p; };
  for (let k = 0; k < 3; k++) { add(2.2, 0.34, 0.12, 0, 0.2 + k * 0.38, 0.8, k % 2 ? wood : wood2); add(2.2, 0.34, 0.12, 0, 0.2 + k * 0.38, -0.8, k % 2 ? wood2 : wood); add(0.12, 0.34, 1.6, -1.1, 0.2 + k * 0.38, 0, k % 2 ? wood : wood2); add(0.12, 0.34, 1.6, 1.1, 0.2 + k * 0.38, 0, k % 2 ? wood2 : wood); }
  const cob = new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints([V3(-1.1, 1.2, 0.86), V3(-0.5, 0.6, 0.86), V3(-1.1, 0.9, 0.86), V3(-0.7, 1.2, 0.86), V3(-0.8, 0.85, 0.86), V3(-0.6, 1.0, 0.86)]), new THREE.LineBasicMaterial({ color: 0xdddddd })); CRATE.add(cob); }
const CRL = labelPlane('OLD CODE • 2003', '#ffd23d', 64, 640, 110, 1.9, 0.33); CRL.position.set(0, 0.55, 0.87); CRATE.add(CRL);
// zombie code creature
const ZOM = new THREE.Group(); vd.add(ZOM);
const ZB = new THREE.Group(); ZOM.add(ZB);
const zskin = toon(0x86c94a);
inked(new THREE.BoxGeometry(1.3, 1.5, 1.0, 2, 2, 2), zskin, 1.05, ZB).position.y = 0.75;
{ const st = flat(0x1a2a10); for (let i = 0; i < 5; i++) { const s = plane(0.04, 0.18, st, ZB); s.position.set(-0.3 + i * 0.15, 0.48, 0.505); }
  const sl = plane(0.66, 0.035, st, ZB); sl.position.set(0, 0.48, 0.505);
  const patch = plane(0.3, 0.24, flat(0x5a8a30), ZB); patch.position.set(0.42, 1.2, 0.505); patch.rotation.z = 0.3;
  const tag = labelPlane('2003', '#e8ffd0', 80, 256, 100, 0.5, 0.2); tag.position.set(-0.3, 0.2, 0.506); ZB.add(tag); }
const ZEYES = [-1, 1].map(sx => { const ring = plane(0.44, 0.38, flat(0x4a6a2a), ZB); ring.position.set(sx * 0.3, 0.98, 0.503);
  const w = new THREE.Mesh(new THREE.CircleGeometry(sx > 0 ? 0.19 : 0.155, 20), flat(0xfffbe0)); w.position.set(sx * 0.3, 1.0, 0.51); ZB.add(w);
  const p = new THREE.Mesh(new THREE.CircleGeometry(0.075, 14), flat(0xff2a10)); p.position.set(sx * 0.3, 0.99, 0.515); ZB.add(p);
  const lid = plane(0.38, 0.06, flat(0x1a2a10), ZB); lid.position.set(sx * 0.3, 0.98, 0.52); return { w, p, lid, ring }; });
const ZARMS = [-1, 1].map(sx => { const piv = new THREE.Group(); piv.position.set(sx * 0.72, 0.62, 0); ZB.add(piv);
  inked(new THREE.BoxGeometry(0.24, 0.24, 0.9), zskin, 1.08, piv).position.z = 0.4; const h = inked(new THREE.BoxGeometry(0.3, 0.2, 0.25), toon(0x6aa83a), 1.08, piv); h.position.z = 0.9; return piv; });
const ZLEGS = [-1, 1].map(sx => { const l = inked(new THREE.BoxGeometry(0.34, 0.5, 0.4), toon(0x4a5a3a), 1.06, ZOM); l.position.set(sx * 0.32, -0.2, 0); return l; });
const ZGLOW = new THREE.PointLight(0x7aff4a, 0, 8, 1.5); ZGLOW.position.set(0, 1.5, 2); vd.add(ZGLOW);
const ZZZ = [0, 1, 2].map(i => { const s = label('Z', '#ffffff', 100, 128, 128); s.scale.set(0.4 + i * 0.12, 0.4 + i * 0.12, 1); vd.add(s); return s; });
// the flag switch + the "new code" bot
const SW = new THREE.Group(); SW.position.set(4.5, 0, -1.5); vd.add(SW);
const SWARM = new THREE.Group(); const SWLAMP = new THREE.Mesh(new THREE.SphereGeometry(0.22, 16, 12), flat(0x444444));
{ box(1.8, 2.6, 0.4, 0x3a3e48, 1.03, SW).position.set(0, 1.9, 0); const pl = plane(0.7, 1.6, flat(0x1a1c22), SW); pl.position.set(0, 1.9, 0.21);
  SWARM.position.set(0, 1.9, 0.25); SW.add(SWARM); inked(new THREE.CylinderGeometry(0.07, 0.07, 0.9, 10), toon(0xb8bec8), 1.1, SWARM).position.y = 0.45; inked(new THREE.SphereGeometry(0.18, 14, 10), toon(0x2a6aff), 1.06, SWARM).position.y = 0.95;
  const fl = label('THE OLD SWITCH', '#ffffff', 70, 640, 110); fl.scale.set(2.6, 0.45, 1); fl.position.set(0, 3.55, 0.3); SW.add(fl);
  SWLAMP.position.set(0.62, 3.0, 0.25); SW.add(SWLAMP); }
const WIRE = new THREE.Mesh(new THREE.CylinderGeometry(0.05, 0.05, 1, 8), flat(0x333344)); vd.add(WIRE);
{ const a = V3(4.5, 0.05, -1.3), b = V3(0.9, 0.05, -0.2); WIRE.position.copy(a.clone().add(b).multiplyScalar(0.5)); WIRE.scale.y = a.distanceTo(b); WIRE.quaternion.setFromUnitVectors(V3(0, 1, 0), b.clone().sub(a).normalize()); }
const BOT = new THREE.Group(); vd.add(BOT);
{ inked(new THREE.BoxGeometry(0.8, 0.8, 0.8), toon(0x2a8aff), 1.06, BOT).position.y = 0.55;
  for (const sx of [-1, 1]) { const e = new THREE.Mesh(new THREE.CircleGeometry(0.09, 14), flat(0xffffff)); e.position.set(sx * 0.17, 0.66, 0.41); BOT.add(e); const p = new THREE.Mesh(new THREE.CircleGeometry(0.045, 10), flat(0x111111)); p.position.set(sx * 0.17, 0.65, 0.415); BOT.add(p); }
  const an = inked(new THREE.SphereGeometry(0.07, 8, 6), toon(0xc6ff3d), 1.1, BOT); an.position.y = 1.15; const st = new THREE.Mesh(new THREE.CylinderGeometry(0.02, 0.02, 0.25, 6), flat(0x222222)); st.position.y = 1.02; BOT.add(st);
  const L = label('NEW CODE', '#7fd3ff', 64, 400, 100); L.scale.set(1.4, 0.35, 1); L.position.set(0, 1.45, 0); BOT.add(L); }
const BOTARM = new THREE.Group(); BOTARM.position.set(0.42, 0.6, 0); BOT.add(BOTARM); inked(new THREE.BoxGeometry(0.5, 0.12, 0.12), toon(0x2a8aff), 1.1, BOTARM).position.x = 0.25;
// order cubes
const ORD = []; for (let i = 0; i < 70; i++) { const m = new THREE.Mesh(new THREE.BoxGeometry(0.42, 0.42, 0.42), i % 2 ? BUYM : SELLM); m.userData = { a: (rnd(i) - 0.5) * 2.2, b: rnd(i + 1) * 1.2 + 0.2, s: rnd(i + 2), sp: 4 + rnd(i + 3) * 4 }; vd.add(m); ORD.push(m); }
// who's to blame? (x = 40)
const BL = new THREE.Group(); BL.position.set(40, 0, 0); vd.add(BL);
const BTECH = bean(0x3a5fa8, { hair: 0x2a1a12, skin: 0xe8c4a8 }); BL.add(BTECH.g);
{ const lan = new THREE.Mesh(new THREE.PlaneGeometry(0.12, 0.16), flat(0xffffff)); lan.position.set(0, 0.7, 0.505); BTECH.torso.add(lan);
  for (const x of [-1.6, 1.6]) { const p = inked(new THREE.CylinderGeometry(1.0, 1.1, 0.4, 28), toon(0x2a2e3a), 1.04, BL); p.position.set(x, 0.2, 0); }
  const HQ = new THREE.Group(); HQ.position.set(1.6, 0.4, 0); BL.add(HQ); box(1.6, 1.9, 1.0, 0x8aa0c0, 1.03, HQ).position.y = 0.95;
  for (let r = 0; r < 4; r++) for (let c = 0; c < 3; c++) { const w = plane(0.3, 0.25, flat(0xffe08a), HQ); w.position.set(-0.45 + c * 0.45, 0.4 + r * 0.42, 0.505); }
  const tl = label('THE TECHNICIAN?', '#c6ff3d', 70, 640, 110); tl.scale.set(2.3, 0.4, 1); tl.position.set(-1.6, 2.5, 0.5); BL.add(tl);
  const cl = label('THE COMPANY?', '#7fd3ff', 70, 640, 110); cl.scale.set(2.3, 0.4, 1); cl.position.set(1.6, 2.9, 0.5); BL.add(cl);
  const sub = label('no second check', '#ffffff', 50, 640, 100); sub.scale.set(2.0, 0.31, 1); sub.position.set(1.6, 2.5, 0.5); BL.add(sub); }
const SPOTS = [-1.6, 1.6].map(x => { const s = new THREE.SpotLight(0xfff0d0, 0, 12, 0.45, 0.5, 1); s.position.set(x, 7, 2.5); s.target.position.set(x, 0, 0); BL.add(s, s.target); return s; });

// ======================= STREET (the exchange building) =======================
const st = mkSet('street');
const CARS = [], PEDS = [];
{ const rd = plane(300, 300, toon(0x3e424a), st); rd.rotation.x = -Math.PI / 2;
  const sw = plane(300, 6, toon(0xa8a296), st); sw.rotation.x = -Math.PI / 2; sw.position.set(0, 0.02, -5);
  for (let i = -10; i < 10; i++) { const d = plane(1.6, 0.18, flat(0xe8e0b0), st); d.rotation.x = -Math.PI / 2; d.position.set(i * 4, 0.03, 4); }
  const B = new THREE.Group(); B.position.set(0, 0, -12); st.add(B); const stone = 0xe8e2d4;
  for (let k = 0; k < 4; k++) box(16 - k * 0.6, 0.3, 2.2 - k * 0.4, 0xd8d2c4, 1.0, B).position.set(0, 0.15 + k * 0.3, 4.2 - k * 0.2);
  box(15, 1.2, 6, 0xd8d2c4, 1.01, B).position.set(0, 0.6, 0);
  box(15, 9, 4, 0xcfc8b8, 1.0, B).position.set(0, 5.2, -1.5);
  for (let i = 0; i < 6; i++) { const c = inked(new THREE.CylinderGeometry(0.45, 0.5, 7.4, 20), toon(stone), 1.04, B); c.position.set(-6 + i * 2.4, 4.9, 2.2); }
  box(15.4, 1.0, 5.2, stone, 1.02, B).position.set(0, 9.1, 0.8);
  { const sh = new THREE.Shape(); sh.moveTo(-7.7, 0); sh.lineTo(7.7, 0); sh.lineTo(0, 2.6); sh.lineTo(-7.7, 0);
    const ped = inked(new THREE.ExtrudeGeometry(sh, { depth: 1.0, bevelEnabled: false }), toon(stone), 1.02, B); ped.position.set(0, 9.6, 2.4); }
  // big windows behind columns
  for (let i = 0; i < 5; i++) { const w = plane(1.2, 4.0, flat(0x2a3a50), B); w.position.set(-4.8 + i * 2.4, 4.4, 0.52); }
  const flagp = new THREE.Mesh(new THREE.CylinderGeometry(0.06, 0.06, 4, 6), flat(0xdddddd)); flagp.position.set(0, 13.4, 0.8); B.add(flagp);
  // trees + lamps along the sidewalk
  for (let i = 0; i < 8; i++) { const x = -18 + i * 5.2; if (Math.abs(x) < 8.5) continue; const tr = inked(new THREE.SphereGeometry(1.2, 14, 10), toon(0x3a8a4a), 1.05, st); tr.position.set(x, 3.2, -3.6); const tk = box(0.25, 2.4, 0.25, 0x5a4030, 1.1, st); tk.position.set(x, 1.2, -3.6); }
  for (const x of [-12, -24, 12, 24]) { const b = box(8, 14 + Math.abs(x) * 0.3, 6, [0x8a9ab0, 0xb0a08a, 0x9ab0a0, 0xa08a9a][(x / 12 + 2) | 0], 1.0, st); b.position.set(x * 1.05, 7, -14); }
}
const SCLK = plane(2.0, 2.0, new THREE.MeshBasicMaterial({ map: CLOCK.t, transparent: true, toneMapped: false }), st); SCLK.position.set(0, 10.6, -8.55);
const SOLD = new THREE.Group(); st.add(SOLD);
{ const T = canvasTex(1024, 400); const c = T.x; c.fillStyle = '#d0201a'; rr(c, 10, 10, 1004, 380, 40); c.fill(); c.lineWidth = 18; c.strokeStyle = '#ffffff'; rr(c, 30, 30, 964, 340, 30); c.stroke();
  c.fillStyle = '#fff'; c.textAlign = 'center'; c.font = '700 210px Space Grotesk, sans-serif'; c.fillText('SOLD', 512, 250); c.font = '700 60px Space Grotesk, sans-serif'; c.fillText('TO A RIVAL', 512, 340); T.t.needsUpdate = true;
  plane(9, 3.5, new THREE.MeshBasicMaterial({ map: T.t, transparent: true, toneMapped: false, side: THREE.DoubleSide }), SOLD); }
for (let i = 0; i < 4; i++) { const c = new THREE.Group(); st.add(c); box(3.2, 0.9, 1.5, [0xd0302a, 0x2a6aff, 0xf2c230, 0xf4f4f4][i], 1.03, c).position.y = 0.75; box(1.8, 0.7, 1.4, 0x1a2a3a, 1.04, c).position.set(-0.2, 1.5, 0);
  for (const [x, z] of [[-1, 0.75], [1, 0.75], [-1, -0.75], [1, -0.75]]) { const w = inked(new THREE.CylinderGeometry(0.33, 0.33, 0.2, 14), toon(0x111111), 1.08, c); w.rotation.x = Math.PI / 2; w.position.set(x, 0.33, z); }
  c.userData = { lane: i % 2 ? 2.2 : 5.8, dir: i % 2 ? 1 : -1, off: i * 13 }; CARS.push(c); }
for (let i = 0; i < 5; i++) { const b = bean([0x3a3e4a, 0xd8603a, 0x2a2e3a, 0x6a8ac0, 0x8a3a4a][i], { hair: [0x2a1a12, 0xd9b26a, 0x8a8a8a, 0x1b1410, 0x6b4a2b][i], skin: [SKIN, 0xe8c4a8, 0xd9a882, 0x8a5a3a, SKIN][i] }); st.add(b.g); b.userData = { z: -4.2 - (i % 3) * 0.8, dir: i % 2 ? 1 : -1, off: i * 7 }; PEDS.push(b); }
const INV = [0x2a2e3a, 0x1e2230, 0x3a3240].map((c, i) => { const b = bean(c, { hair: [0x8a8a8a, 0x2a1a12, 0xd9b26a][i], skin: [0xd9a882, SKIN, 0xe8c4a8][i] }); tie(b, [0xc6ff3d, 0xc8141c, 0x2a6aff][i]); st.add(b.g);
  const bc = box(0.5, 0.36, 0.12, 0x3a2a1a, 1.08, null); b.arms[1].add(bc); bc.position.set(0.05, -0.75, 0); return b; });
